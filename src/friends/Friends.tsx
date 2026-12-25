// Shared from notsospace.com-web/src/friends via scripts/sync-friends.mjs.
import { useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, createContext, type ReactNode } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy, Fish, Gamepad2, History, MessageCircle, MessagesSquare, MoreHorizontal, Search, Send, Star, Settings2, UserRoundPlus, UsersRound, X } from 'lucide-react';
import { labels, products, type Labels } from './copy';
import {chatCopy, copyFriendLink, notifications, type AsyncLoadState, type Thread, type ChatApi} from './chat';
import {Messages} from './Messages';
import {friendStatus, IDLE_SECONDS, PresencePicker, trackPresence, type PresenceSettings, type Status} from './presence';
import {Alert, defaults, NotificationSettings, notificationCopy, useNotifications, watchChanges, type Preferences} from './notifications';
import './friends.css';
import './social.css';
import {GroupFinder} from './GroupFinder';
import {RecentOptions} from './SocialPanel';
import {profileCopy} from './profileCopy';
import {socialCopy} from './socialCopy';
import {FriendAvatar, ProfileProvider} from './FriendProfile';

type App = keyof typeof products;
type Destination = {messages: boolean; thread?: string; initialTab?: Tab; initialGroups?:boolean};
export type Request = <T>(path: string, options?: {method?: 'POST'; body?: unknown; signal?: AbortSignal; timeout?: number}) => Promise<T>;
type Settings = Preferences & PresenceSettings & {visible: boolean; joinable: boolean; join_requests: boolean; requests: boolean; recent_visible?:boolean; discord_match: boolean};
export type Target = {game: string; version: string; players: number; seats: number};
export type Identity = {id: string; name: string; avatar?: string; handle?: string | null};
export type Person = Identity & {
  profile?: string | null; favorite?: boolean; nickname?: string; notify?: boolean; arrival?: string;
  status?: Exclude<Status,'invisible'>; custom_status?: string;
  request_id?: string; state: 'incoming' | 'outgoing' | 'friend'; online?: boolean; app?: App; game?: string;
  ask?: Pick<Target,'game'|'version'>;
  join_request?: {game:string;id:string;sent:boolean;until:number};
  join?: Target; invite?: Target; offer?: Target & {id: string; sent: boolean; until: number};
};
export type Snapshot = {groups?:{key:string;until:number}[]; auto_idle?: boolean; cursor?: string; chats?: Thread[]; me: string; profile: string | null; settings: Settings; people: Person[]};
type Host = {app: App; request: Request; language: string; mock?: boolean; openExternal?: (url: string)=>void;
  discord?: () => Promise<string[]>};
type Result = {code?: string; game?: string};
export type Social = Host & {chat: ChatApi; t: Labels; data?: Snapshot; failed: boolean; refresh: () => void;
  act: (action: string, fields: Record<string,unknown>) => Promise<Result>; open: (messages?: boolean) => void};
const Context = createContext<Social | null>(null);
export function useSocial() {return useContext(Context);}
const base = '/space/me/friends';
const site = 'https://notsospace.com';

export function FriendsProvider({children, account, ...host}: Host & {children: ReactNode; account?: string | null}) {
  const {app, mock, request, language} = host;
  // Reset only social state when the session changes. Leave the game mounted.
  const [owner, setOwner] = useState(account);
  const [data,setData] = useState<Snapshot>();
  const [failed,setFailed] = useState(false);
  const [open,setOpen] = useState<Destination|false>(false);
  if (account !== owner) {
    setOwner(account);
    setOpen(false);
    setData(undefined);
    setFailed(false);
  }
  const {notice,dismiss} = useNotifications(request, account, data);
  const generation = useRef(0);
  const currentAccount = useRef(account);
  currentAccount.current = account;
  const refresh = useCallback(async () => {
    if (!account || currentAccount.current !== account) return;
    const current = ++generation.current;
    try {
      if (mock) {
        const {demo} = await import('./mock');
        if (generation.current === current && currentAccount.current === account) setData(prev=>prev ?? demo(app));
      } else {
        const snapshot = await request<Snapshot>(base);
        if (generation.current === current && currentAccount.current === account) setData(snapshot);
      }
      if (generation.current === current && currentAccount.current === account) setFailed(false);
    } catch {
      if (generation.current === current && currentAccount.current === account) setFailed(true);
    }
  }, [account, app, mock, request]);

  useEffect(() => {
    if (!account) return;
    const stop=trackPresence(inactive_s=>{
      if (mock) {
        const idle=inactive_s===IDLE_SECONDS;
        setData(prev=>prev&&!!prev.auto_idle!==idle ? {...prev,auto_idle:idle} : prev);
      } else {
        void request(base+'/pulse',{method:'POST',body:{app,focused:document.hasFocus(),inactive_s}}).catch(()=>{});
      }
    },refresh);
    return () => {generation.current++;stop();};
  },[account, app, mock, refresh, request]);

  useEffect(()=>{
    if (!account || mock || !data?.cursor) return;
    return watchChanges(request, data.cursor, refresh);
  },[account, mock, data?.cursor, refresh, request]);

  // Hide expired actions even if a tab missed the next refresh or an update signal.
  useEffect(()=>{
    if (!data) return;
    const deadline=data.people.reduce((at,p)=>Math.min(at,p.join_request?.until??Infinity,p.offer?.until??Infinity),Math.min(Infinity,...(data.groups??[]).map(g=>g.until)));
    if (!Number.isFinite(deadline)) return;
    const timer=window.setTimeout(()=>{
      const now=Date.now();
      setData(current=>current && {...current,groups:current.groups?.filter(g=>g.until>now),people:current.people.map(p=>{
        if (!p.join_request && !p.offer) return p;
        return {...p,join_request:p.join_request && p.join_request.until>now?p.join_request:undefined,
          offer:p.offer && p.offer.until>now?p.offer:undefined};
      })});
    },Math.max(0,deadline-Date.now()));
    return ()=>window.clearTimeout(timer);
  },[data]);

  const chat = useMemo<ChatApi>(() => {
    if (mock) {
      let api: Promise<ChatApi> | undefined;
      const local = () => api ??= import('./mock').then(({demoChat}) =>
        demoChat(app, apply => setData(previous => previous && apply(previous))));
      return {
        games: async signal => (await local()).games(signal),
        history: async (id, cursor) => (await local()).history(id, cursor),
        update: async (command, demo) => (await local()).update(command, demo),
      };
    }
    return {
      games: signal => request(base+'/play', {signal}),
      history: (id, cursor = {}) => {
        const query = new URLSearchParams(cursor).toString();
        return request(base+'/chat/'+encodeURIComponent(id)+(query?'?'+query:''));
      },
      update: command => request(base+(command.action==='invite_game'?'/play':'/chat'), {method:'POST', body:command}),
    };
  }, [app, account, mock, request]);

  const act: Social['act'] = async (action,fields) => {
    const gen = generation.current;
    const acct = account;
    if (mock) {
      const {update} = await import('./mock');
      if (generation.current !== gen || currentAccount.current !== acct) return {};
      setData(previous=>previous && update(previous,action,fields));
      return {};
    }
    const result = await request<Result>(base,{method:'POST',body:{...fields,action}});
    if (generation.current !== gen || currentAccount.current !== acct) return result;
    await refresh();
    return result;
  };
  function show(destination: Destination) {
    dismiss();
    setOpen(destination);
    void refresh();
  }
  return <Context.Provider value={!account ? null : {...host, chat, t:labels(language), data, failed, act, refresh,
    open:(messages=false)=>show({messages})}}>
    {children}
    {account && notice && !open && !data?.settings.dnd && <Alert notice={notice} language={language}
      dismiss={dismiss} close={labels(language).close} open={()=>show(notice.thread
        ? {messages:true, thread:notice.thread}
        : notice.kind==='finder'?{messages:false,initialGroups:true}: {messages:false, initialTab:notice.kind==='online'?'online':notice.kind==='request'?'requests':'invites'})}/>}
    {account && open && <FriendsDialog {...open} close={()=>setOpen(false)}/>}
  </Context.Provider>;
}

function requestsAndInvites(data?: Snapshot) {
  return (data?.groups?.length??0) + (data?.people.filter(p=>p.state==='incoming'||(p.offer&&!p.offer.sent&&p.offer.until>Date.now())||
    (p.join_request&&!p.join_request.sent&&p.join_request.until>Date.now())).length ?? 0);
}

export function FriendsButton({messages=false, separate=false}:{messages?:boolean; separate?:boolean}) {
  const s=useContext(Context);
  if (!s) return null;
  const copy=chatCopy(s.language);
  const label=messages ? (separate ? copy.inbox : copy.friendsChat) : s.t.title;
  const count=(messages ? 0 : requestsAndInvites(s.data)) + (messages || !separate ? notifications(s.data?.chats) : 0);
  const Icon=messages ? MessagesSquare : UsersRound;
  return <button type="button" className="nsf-launch" title={label} aria-label={count ? `${label} (${count})` : label}
    aria-haspopup="dialog" onClick={()=>s.open(messages)}>
    <Icon size={20} aria-hidden/>{count>0&&<b className="nsf-badge" aria-hidden>{count}</b>}
  </button>;
}

export function FriendsControls() {
  return <><FriendsButton separate/><FriendsButton separate messages/></>;
}

export function ProfileFriendButton({id}: {id:string}) {
  const s=useContext(Context);
  const [error,setError]=useState(false);
  const [busy,setBusy]=useState(false);
  const inFlight=useRef(false);
  const mounted=useRef(false);
  useEffect(()=>{mounted.current=true;return ()=>{mounted.current=false;};},[]);
  if (!s?.data || id===s.data.me) return null;
  const row=s.data.people.find(p=>p.id===id);
  const action=row?.state==='incoming'?'accept':row?.state==='outgoing'?'cancel':'request';
  return <button type="button" className="btn btn-secondary min-h-11" disabled={busy} onClick={async()=>{
    if (row?.state==='friend') return s.open();
    if (inFlight.current) return;
    inFlight.current=true;
    setBusy(true);
    try {await s.act(action,{id,identifier:id});if(mounted.current)setError(false);}
    catch {if(mounted.current)setError(true);}
    finally {inFlight.current=false;if(mounted.current)setBusy(false);}
  }}><UsersRound size={16}/>{error?s.t.failed:row?.state==='friend'?s.t.title:action==='request'?s.t.add:s.t[action]}</button>;
}

function FriendsDialog({close,...destination}:Destination & {close:()=>void}) {
  return <SocialDialog close={close} titleId="nsf-title"><FriendsView close={close} {...destination}/></SocialDialog>;
}

export function SocialDialog({close, titleId, className='', children}: {
  close:()=>void; titleId:string; className?:string; children:ReactNode;
}) {
  const ref=useRef<HTMLDialogElement>(null);
  const closeRef=useRef(close);
  closeRef.current=close;
  useLayoutEffect(()=>{
    const dialog=ref.current!;
    const opener=document.activeElement;
    dialog.showModal();
    const stop=(event:KeyboardEvent)=>{
      if(event.key==='Escape' && !event.defaultPrevented) {event.preventDefault();closeRef.current();}
      event.stopPropagation();
    };
    dialog.addEventListener('keydown',stop);
    return ()=>{
      dialog.removeEventListener('keydown',stop);
      dialog.close();
      if(opener instanceof HTMLElement && opener.isConnected) opener.focus({preventScroll:true});
    };
  },[]);
  return <dialog className={'nsf-dialog '+className} ref={ref} aria-labelledby={titleId}
    onCancel={event=>{event.preventDefault();closeRef.current();}}
    onClick={event=>{if(event.target===ref.current)closeRef.current();}}>
    {children}
  </dialog>;
}

const tabs=['all','online','requests','invites'] as const;
type Tab=typeof tabs[number];
type Panel='add'|'settings'|'list';
type FriendsSubView='list'|'recent'|'finder'|'add'|'settings';
export type AskAction='ask'|'accept_ask'|'decline_ask'|'cancel_ask';
export function JoinRequestButtons({person:p,t,busy,run}: {
  person:Person;t:Labels;busy:boolean;run:(action:AskAction)=>void;
}) {
  const button=(action:AskAction,label:string,primary=false)=>
    <button type="button" className={'nsf-action'+(primary?' primary':'')} disabled={busy}
      data-action={action} onClick={()=>run(action)}>{label}</button>;
  if (p.join_request) return p.join_request.sent ? button('cancel_ask',t.cancel) :
    <>{button('decline_ask',t.decline)}{button('accept_ask',t.accept,true)}</>;
  return p.ask ? button('ask',t.ask) : null;
}

export function friendAction(p:Person, action:string) {
  if (action==='ask') return {id:p.id,version:p.ask?.version};
  if (action.endsWith('_ask')) return {id:p.id,request:p.join_request?.id};
  return {id:p.id,offer:p.offer?.id,version:action==='invite'?p.invite?.version:p.join?.version};
}
export const gameName=(game:string)=>game==='fishing'?'NotSoFish':game.replace(/_/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
const gameIcon=(game:string)=>game==='fishing'?<Fish size={17}/>:<Gamepad2 size={17}/>;
export const gameUrl=(game:string,code:string,lang:string)=>'https://'+(game==='fishing'?'notsofish':'notsogames')+'.com'+
  (['es','pt'].includes(lang)?'/'+lang:'')+'/join/'+encodeURIComponent(code);

export function ShareLink({s,url,children}:{s:Social;url:string;children:ReactNode}) {
  return <a className="nsf-action" href={url} rel="noopener noreferrer" target="_blank"
    onClick={event=>{if(s.openExternal){event.preventDefault();s.openExternal(url);}}}>{children}</a>;
}

export function Avatar({person:p}: {person:Identity & Pick<Person,'online'|'status'>}) {
  const [failedUrl,setFailedUrl]=useState<string|null>(null);
  const broken = Boolean(p.avatar && failedUrl === p.avatar);
  return <span className="nsf-avatar" style={{backgroundColor:'hsl('+Array.from(p.name).reduce((h,c)=>(h*31+c.charCodeAt(0))%360,0)+' 28% 32%)'}}>
    {p.avatar&&!broken?<img alt="" src={p.avatar} onError={()=>setFailedUrl(p.avatar??null)}/>:p.name.slice(0,1).toUpperCase()}
    {p.online!==undefined&&<i className="nsf-dot" data-status={p.online?p.status??'online':'offline'} aria-hidden/>}
  </span>;
}

type RecentPlayer = Identity & {app:'fish'|'games'; game:string; days_ago:number; encounters:number};

function RecentPlayers({s,query}:{s:Social;query:string}) {
  const {t,mock,request,data,language}=s;
  const social=socialCopy(language);
  const [options,setOptions]=useState<RecentPlayer>();
  const [hidden,hide]=useState<string[]>([]);
  const [state,setState]=useState<AsyncLoadState<readonly RecentPlayer[]>>({status:'loading'});
  const [attempt,retry]=useState(0);
  const [sending,setSending]=useState('');
  const [sent,setSent]=useState<string[]>([]);
  const [error,setError]=useState('');
  const inFlight=useRef(false);
  const mounted=useRef(false);
  useEffect(()=>{mounted.current=true;return ()=>{mounted.current=false;};},[]);
  useEffect(()=>{
    const controller=new AbortController();
    const {signal}=controller;
    async function load() {
      setState({status:'loading'});
      try {
        const rows=mock?(await import('./mock')).recentPlayers:
          (await request<{players:RecentPlayer[]}>(base+'/recent',{signal})).players;
        if (!signal.aborted) setState({status:'ready',data:rows});
      } catch {
        if (!signal.aborted) setState({status:'error'});
      }
    }
    void load();
    return ()=>controller.abort();
  },[mock,request,attempt]);

  async function add(id:string) {
    if (inFlight.current) return;
    inFlight.current=true;
    setError('');
    setSending(id);
    try {
      await s.act('request',{identifier:id});
      if (mounted.current) setSent(ids=>[...ids,id]);
    } catch {
      if (mounted.current) {setError(id);s.refresh();}
    } finally {inFlight.current=false;if(mounted.current)setSending('');}
  }

  if (state.status==='error') return <div className="nsf-empty" data-state="error" role="alert">{t.recentError}
    <button type="button" className="nsf-action" onClick={()=>retry(n=>n+1)}>{t.retry}</button></div>;
  if (state.status==='loading') return <p className="nsf-empty" data-state="loading" role="status">{t.loading}</p>;
  const players=state.data;
  const needle=query.trim().toLowerCase();
  const days=new Intl.RelativeTimeFormat(language,{numeric:'always'});
  const rows=players.filter(p=>{
    if (hidden.includes(p.id)||data?.people.some(person=>person.id===p.id && person.state!=='outgoing')) return false;
    return [p.name, '@'+(p.handle??''), p.game, products[p.app]].join(' ').toLowerCase().includes(needle);
  });
  return <div className="nsf-recent" data-state="ready">
    {options&&<RecentOptions s={s} person={options} hide={()=>hide(list=>[...list,options.id])} close={()=>setOptions(undefined)}/>}
    <div className="nsf-recent-title"><h3>{t.recentPlayers}</h3><small>{t.week}</small></div>
    {rows.length?<ul>{rows.map(p=>{
      const pending=sent.includes(p.id)||data?.people.some(person=>person.id===p.id && person.state==='outgoing');
      return <li className="nsf-person" key={p.id}>
        <Avatar person={p}/>
        <div className="nsf-who">
          <div className="nsf-recent-name">
            <strong>{p.name}</strong>
            {p.handle&&<span>@{p.handle}</span>}
          </div>
          <small>{p.app==='fish'?<Fish size={16} aria-hidden/>:<Gamepad2 size={16} aria-label="NotSoGames"/>}
            <span>{p.game}<span className="nsf-age">{p.days_ago?days.format(-p.days_ago,'day'):t.today} · <span
              className="nsf-times" title={social.encounters} aria-label={social.encounters+' '+p.encounters}>×{p.encounters}</span>
            </span></span>
          </small>
        </div>
        <div className="nsf-recent-actions">
          <button type="button" className="nsf-icon" disabled={pending||!!sending} aria-label={t.more+' · '+p.name}
            onClick={()=>setOptions(p)}><MoreHorizontal size={20}/></button>
          <button type="button" className="nsf-action" aria-label={(pending?t.pending:t.send)+' · '+p.name}
          aria-busy={sending===p.id} disabled={!!sending||pending} data-sent={pending} onClick={()=>void add(p.id)}>
          {pending?<Check size={17}/>:<UserRoundPlus size={17}/>}
          <span aria-live="polite">{pending?t.requestSent:t.addPlayer}</span>
          </button>
        </div>
        {error===p.id&&<p role="alert">{t.failed}</p>}
      </li>;
    })}</ul>:<div className="nsf-empty"><History size={32}/>{needle?t.noPlayers:t.noRecent}</div>}
  </div>;
}

export function FriendsView({close,messages=false,thread,initialGroups=false,initialTab='all'}:Partial<Destination> & {close?:()=>void}) {
  const s=useContext(Context)!;
  const {data,t}=s;
  const [conversation, setConversation] = useState<{peer?: string} | undefined>(messages?{}:undefined);
  const copy = chatCopy(s.language);
  const unread = notifications(data?.chats);
  const [tab,setTab]=useState<Tab>(initialTab);
  const [subView,setSubView]=useState<FriendsSubView>(initialGroups?'finder':'list');
  const finder=subView==='finder';
  const recent=subView==='recent';
  const panel:Panel=(subView==='add'||subView==='settings')?subView:'list';
  const search=recent?t.searchPlayers:t.search;
  const [query,setQuery]=useState('');
  const [identifier,setIdentifier]=useState('');
  const [feedback,say]=useState('');
  const [busy,setBusy]=useState(false);
  const [removing,setRemoving]=useState('');
  const [matches,setMatches]=useState<Identity[]>();
  const [copied,setCopied]=useState(false);
  const [launch,setLaunch]=useState<{url?:string;target:Target;name:string}>();
  const list=useRef<HTMLDivElement>(null);
  const inFlight=useRef(false);
  const copiedTimer=useRef<number|undefined>(undefined);
  const copySeq=useRef(0);
  const mounted=useRef(false);
  useEffect(()=>{
    mounted.current=true;
    return ()=>{mounted.current=false;window.clearTimeout(copiedTimer.current);};
  },[]);

  useEffect(()=>{
    if (!feedback) return;
    const timer=window.setTimeout(()=>say(''),4000);
    return ()=>window.clearTimeout(timer);
  },[feedback]);
  function show(next:FriendsSubView, nextTab=tab) {
    setTab(nextTab);setSubView(next);setQuery('');setRemoving('');say('');setLaunch(undefined);
    if(list.current)list.current.scrollTop=0;
  }
  async function send(action:string,fields:Record<string,unknown>,person?:Person) {
    if(inFlight.current)return;
    inFlight.current=true;
    setBusy(true);say('');
    try {
      const result=await s.act(action,fields);
      if(!mounted.current)return;
      if(action==='join'||action==='play'){
        const target=action==='join'?person!.join!:person!.offer!;
        setLaunch({name:person!.name,target,url:result.code&&result.game?gameUrl(result.game,result.code,s.language):undefined});
      }
      if(action==='request'){setIdentifier('');show('list','requests');say(t.added);}
      if(action==='invite'||action==='accept_ask')say(t.sent);
      if(action==='settings' && !('dnd' in fields || 'sound' in fields || 'volume' in fields))say(t.saved);
      setRemoving('');
    }catch{
      if(!mounted.current)return;
      say(action==='ask'||action.endsWith('_ask')?t.askFailed:['invite','join','play'].includes(action)?t.moved:t.failed);
      s.refresh();
    }finally{inFlight.current=false;if(mounted.current)setBusy(false);}
  }
  async function sync() {
    if (!s.discord || inFlight.current) return;
    inFlight.current=true;
    setBusy(true);setMatches(undefined);
    try {
      const ids=await s.discord();
      const found=await s.request<{matches:Identity[]}>(base+'/discord',{method:'POST',body:{ids}});
      if(mounted.current)setMatches(found.matches);
    }catch(e){if(mounted.current)say((e as Error | undefined)?.message==='restart'?t.restart:t.sdk);}
    finally{inFlight.current=false;if(mounted.current)setBusy(false);}
  }
  const people=data?.people??[];
  const suggestions=matches?.filter(p=>!people.some(person=>person.id===p.id));
  const friends=people.filter(p=>p.state==='friend').sort((a,b)=>Number(!!b.favorite)-Number(!!a.favorite)||
    Number(!!b.online)-Number(!!a.online)||(a.nickname||a.name).localeCompare(b.nickname||b.name));
  const groups={all:friends,online:friends.filter(p=>p.online),requests:people.filter(p=>p.state!=='friend'),
    invites:friends.filter(p=>(p.offer && p.offer.until>Date.now())||(p.join_request && p.join_request.until>Date.now()))};
  const rows=groups[tab].filter(p=>((p.nickname??'')+' '+p.name+' @'+(p.handle??'')+' '+p.id).toLowerCase().includes(query.toLowerCase().trim()));
  const empty={all:t.empty,online:t.emptyOnline,requests:t.emptyRequests,invites:t.emptyInvites};
  const profile=data?.profile?site+data.profile:null;
  const telegram=profile?'https://t.me/share/url?'+new URLSearchParams({url:profile,text:t.share}):'';

  const add=<div className="nsf-add">
    <h3><UserRoundPlus size={19}/>{t.add}</h3>
    <form onSubmit={e=>{e.preventDefault();if(identifier.trim())void send('request',{identifier:identifier.trim()});}}>
      <input value={identifier} onChange={e=>setIdentifier(e.target.value)} maxLength={64}
        autoCapitalize="off" autoComplete="off" aria-label={t.handle} placeholder={t.handle}/>
      <button className="nsf-action primary" disabled={!identifier.trim()||busy}>{t.send}<Send size={16}/></button>
    </form>
    {profile&&<>
      <h3>{t.link}</h3><p>{t.info}</p>
      <button type="button" className="nsf-action" onClick={async()=>{
        const id=++copySeq.current;
        const worked=await copyFriendLink(profile);
        if(id!==copySeq.current||!mounted.current)return;
        if(worked){
          window.clearTimeout(copiedTimer.current);
          setCopied(true);
          copiedTimer.current=window.setTimeout(()=>{if(mounted.current)setCopied(false);},2000);
        }else{
          say(profile);
        }
      }}>{copied?<Check size={17}/>:<Copy size={17}/>}{copied?t.copied:t.copy}</button>
      <ShareLink s={s} url={telegram}><Send size={17}/>{t.telegram}<ArrowUpRight size={16}/></ShareLink>
    </>}
    <h3>Discord</h3>
    {data&&<label className="nsf-match">
      <input type="checkbox" checked={data.settings.discord_match} disabled={busy}
        onChange={e=>void send('settings',{discord_match:e.target.checked})}/>{t.match}</label>}
    <p>{s.discord?t.consent:t.lookup}</p>
    {s.discord&&<>
      <button type="button" disabled={busy} onClick={sync} className="nsf-action">{t.sync}</button>
      {suggestions&&<><h3>{suggestions.length?t.matched:t.none}</h3>
        {suggestions.map(p=><button key={p.id} type="button" disabled={busy} className="nsf-action"
          onClick={()=>void send('request',{identifier:p.id})}>{p.name} · {t.add}</button>)}</>}
    </>}
  </div>;
  const options=([['visible',t.visible],['joinable',t.joinable],['join_requests',t.allowAsk],
    ['requests',t.allow],['recent_visible',socialCopy(s.language).visible],['discord_match',t.match]] as const);
  const privacy=<div className="nsf-privacy">
    {data&&<NotificationSettings language={s.language} settings={{...defaults,...data.settings}} busy={busy}
      save={fields=>void send('settings',fields)}/>}
    <h3><Settings2 size={19}/>{t.settings}</h3>
    <p>{t.notice} {t.inviteOnly}</p>
    {data&&options.map(([key,name])=><label key={key}>
      <input type="checkbox" checked={data.settings[key]??true} disabled={busy||((key==='joinable'||key==='join_requests')&&!data.settings.visible)}
        onChange={e=>void send('settings',{[key]:e.target.checked})}/>{name}</label>)}
  </div>;

  function renderRow(p:Person) {
    const offer=tab==='invites'?p.offer:undefined;
    const pending=p.join_request;
    const summary=pending && (pending.sent?t.asked:t.asking)+' · '+gameName(pending.game);
    const act=(action:string)=>void send(action,friendAction(p,action),p);
    const button=(action:string,label:string,primary=false)=><button type="button" disabled={busy||(action==='invite'&&!!pending)}
      data-action={action} className={'nsf-action'+(primary?' primary':'')} onClick={()=>act(action)}>{label}</button>;
    const title=p.game?gameName(p.game):p.app?products[p.app]:'';
    const writable = p.state==='friend' && !offer && !(pending&&tab==='invites');
    if (writable && removing===p.id) return <li key={p.id} className="nsf-person nsf-remove">
      <p role="alert"><strong>{p.name}</strong> · {profileCopy(s.language).remove}</p>
      <div className="nsf-buttons">
        <button type="button" autoFocus className="nsf-action" disabled={busy} onClick={()=>setRemoving('')}>{t.cancel}</button>
        <button type="button" className="nsf-action danger" data-action="remove" disabled={busy} onClick={()=>act('remove')}>{t.remove}</button>
      </div>
    </li>;
    const Who = writable ? 'button' : 'div';
    return <li key={p.id} className="nsf-person" data-ask={pending||p.ask?true:undefined}>
      {p.state==='friend'?<FriendAvatar person={p}/>:<Avatar person={p}/>}
      <Who className={'nsf-who'+(writable?' nsf-write':'')} {...(writable ? {
        type:'button' as const, 'aria-label':[copy.message,p.nickname,p.name,summary??friendStatus(s,p,title),p.custom_status].filter(Boolean).join(' · '), onClick:()=>setConversation({peer:p.id}),
      } : {})}>
        <span>{p.favorite&&<Star className="nsf-star" size={14}/>}<strong>{p.nickname||p.name}</strong>{writable&&<MessageCircle size={15}/>}</span>
        {p.nickname&&<small dir="auto">{p.name}{p.handle?' · @'+p.handle:''}</small>}
        {p.state!=='friend'&&<small>{p.handle?'@'+p.handle:p.id}</small>}
        <small data-live={!!p.online} data-status={p.status} data-pending={!!pending&&tab==='invites'}>{pending&&tab==='invites'?<>{summary} · {Math.ceil((pending.until-Date.now())/60000)} {t.minute}</>:offer?<>{gameIcon(offer.game)}{gameName(offer.game)} · {offer.sent?t.sent:t.received} · {Math.ceil((offer.until-Date.now())/60000)} {t.minute}</>:
          p.state==='outgoing'?t.pending:p.state==='incoming'?t.incoming:!p.online?t.offline:
          <>{p.game&&gameIcon(p.game)}{friendStatus(s,p,title)}{p.join?' · '+p.join.players+'/'+p.join.seats:''}</>}</small>
        {writable&&(pending||p.ask)&&<small data-pending="true">{pending?(pending.sent?t.asked:summary):t.byInvite}</small>}
        {writable&&p.online&&p.custom_status&&<small className="nsf-note" dir="auto">{p.custom_status}</small>}
      </Who>
      <div className="nsf-buttons">
        {pending&&tab==='invites'?<JoinRequestButtons person={p} t={t} busy={busy} run={act}/>:
          offer?offer.sent?button('withdraw',t.withdraw):<>{button('dismiss',t.decline)}{button('play',t.join,true)}</>:
          p.state==='outgoing'?button('cancel',t.cancel):p.state==='incoming'?<>{button('decline',t.decline)}{button('accept',t.accept,true)}</>:
          <>
            <button type="button" className="nsf-icon" title={t.remove} aria-label={t.more+' · '+p.name}
              onClick={()=>setRemoving(p.id)}><MoreHorizontal size={20}/></button>
            {p.offer&&!p.offer.sent?button('play',t.join,true):<>
              {p.offer?.sent?button('withdraw',t.withdraw):(!pending||pending.sent)&&p.invite&&button('invite',t.invite)}
              {pending||p.ask?<JoinRequestButtons person={p} t={t} busy={busy} run={act}/>:p.join&&button('join',t.join,true)}
            </>}
          </>}
      </div>
    </li>;
  }
  if (conversation && data) return <Messages s={s} data={data} peer={conversation.peer} thread={thread} close={close}
    back={()=>messages&&close?close():setConversation(undefined)}/>;
  const viewState=s.failed?'error':!data?'loading':launch?'launch':subView;
  return <ProfileProvider s={s} message={peer=>setConversation({peer})}>
  <section className="nsf" data-app={s.app} data-panel={panel} data-state={viewState} data-modal={!!close}>
    <header><h2 id={close ? 'nsf-title' : undefined}>{t.title}</h2>
      <span className="nsf-online"><i/>{groups.online.length} {t.online.toLowerCase()}</span>
      <div className="nsf-top">
        <button type="button" className="nsf-icon nsf-messages" aria-label={copy.inbox} title={copy.inbox}
          onClick={()=>setConversation({})}><MessagesSquare size={21}/>{unread>0&&<b className="nsf-badge">{unread}</b>}</button>
        <button type="button" className="nsf-icon nsf-add-toggle" aria-label={panel==='add'?t.back:t.add} title={panel==='add'?t.back:t.add} aria-pressed={panel==='add'}
          onClick={()=>show(panel==='add'?'list':'add')}>{panel==='add'?<ArrowLeft size={20}/>:<UserRoundPlus size={20}/>} </button>
        <button type="button" className="nsf-icon" aria-label={panel==='settings'?t.back:notificationCopy(s.language).settings} title={panel==='settings'?t.back:notificationCopy(s.language).settings} aria-pressed={panel==='settings'}
          onClick={()=>show(panel==='settings'?'list':'settings')}>{panel==='settings'?<ArrowLeft size={20}/>:<Settings2 size={20}/>} </button>
        {close&&<button type="button" className="nsf-icon" aria-label={t.close} onClick={close}><X size={21}/></button>}
      </div>
    </header>
    <div className="nsf-content" ref={list}>
      {s.failed&&data&&<div role="alert" className="nsf-empty">{t.error}<button type="button" className="nsf-action" onClick={s.refresh}>{t.retry}</button></div>}
      {s.failed&&!data?<div className="nsf-empty">{t.error}<button type="button" className="nsf-action" onClick={s.refresh}>{t.retry}</button></div>
      :!data?<p role="status" className="nsf-empty">{t.loading}</p>
      :launch?<div className="nsf-preview">
        <button type="button" className="nsf-action" onClick={()=>setLaunch(undefined)}><ArrowLeft size={18}/>{t.back}</button>
        <h3>{gameIcon(launch.target.game)}{gameName(launch.target.game)}</h3>
        <p>{launch.name} · {launch.target.players}/{launch.target.seats} {t.seats}</p>
        <p>{t.handoff}</p>
        {launch.url?<ShareLink s={s} url={launch.url}>{t.open}<ArrowUpRight size={18}/></ShareLink>:
          <p role="status">{s.mock?'Local preview · '+t.open:t.moved}</p>}
      </div>:<>
        <div className="nsf-main">
          <PresencePicker s={s} data={data}>
            <div className="nsf-tabs">{tabs.map(key=><button type="button" key={key} aria-pressed={!recent&&tab===key}
              onClick={()=>show('list',key)}>{t[key]}<b data-empty={!groups[key].length}>{groups[key].length || ''}</b></button>)}</div>
            <div className="nsf-find">
              <label className="nsf-search"><Search size={17}/><input type="search" placeholder={search} aria-label={search}
                value={query} onChange={event=>setQuery(event.target.value)}/></label>
              <button type="button" className="nsf-action" aria-label={t.recentPlayers} aria-pressed={recent}
                onClick={()=>show(recent?'list':'recent')}><History size={17}/>{t.recent}</button>
              <button type="button" className="nsf-action nsf-groups-open" onClick={()=>show('finder')}>
                <UsersRound size={17}/>{socialCopy(s.language).find}
                {!!data.groups?.length&&<b className="nsf-badge">{data.groups.length}</b>}
              </button>
            </div>
            {finder&&<GroupFinder s={s} close={()=>setSubView('list')}/>}
            {recent?<RecentPlayers key={data.me} s={s} query={query}/>:
              rows.length?<ul>{rows.map(renderRow)}</ul>:<div className="nsf-empty"><UsersRound size={36}/>{query?t.none:empty[tab]}</div>}
          </PresencePicker>
        </div>
        <aside className="nsf-side">
          {panel==='settings'?privacy:add}
        </aside>
      </>}
    </div>
    {feedback&&<div className="nsf-feedback" role="status">{feedback}</div>}
  </section>
  </ProfileProvider>;
}
