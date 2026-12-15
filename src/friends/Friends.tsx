// Shared from notsospace.com-web/src/friends via scripts/sync-friends.mjs.
import { useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, createContext, type ReactNode } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy, Fish, Gamepad2, MessageCircle, MessagesSquare, MoreHorizontal, Search, Send, Settings2, UserRoundPlus, UsersRound, X } from 'lucide-react';
import { labels, products, type Labels } from './copy';
import {chatCopy, notifications, type Thread, type ChatApi} from './chat';
import {Messages} from './Messages';
import {friendStatus, IDLE_SECONDS, PresencePicker, trackPresence, type PresenceSettings, type Status} from './presence';
import {Alert, defaults, NotificationSettings, notificationCopy, useNotifications, watchChanges, type Preferences} from './notifications';
import './friends.css';
import {FriendAvatar, ProfileProvider} from './FriendProfile';

type App = keyof typeof products;
type Destination = {messages: boolean; thread?: string; initialTab?: Tab};
export type Request = <T>(path: string, options?: {method?: 'POST'; body?: unknown; signal?: AbortSignal; timeout?: number}) => Promise<T>;
type Settings = Preferences & PresenceSettings & {visible: boolean; joinable: boolean; join_requests: boolean; requests: boolean; discord_match: boolean};
export type Target = {game: string; version: string; players: number; seats: number};
type Identity = {id: string; name: string; avatar?: string; handle?: string | null};
export type Person = Identity & {
  profile?: string | null;
  status?: Exclude<Status,'invisible'>; custom_status?: string;
  request_id?: string; state: 'incoming' | 'outgoing' | 'friend'; online?: boolean; app?: App; game?: string;
  ask?: Pick<Target,'game'|'version'>;
  join_request?: {game:string;id:string;sent:boolean;until:number};
  join?: Target; invite?: Target; offer?: Target & {id: string; sent: boolean; until: number};
};
export type Snapshot = {auto_idle?: boolean; cursor?: string; chats?: Thread[]; me: string; profile: string | null; settings: Settings; people: Person[]};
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
  useEffect(()=>{currentAccount.current=account;},[account]);
  const refresh = useCallback(async () => {
    if (!account || currentAccount.current !== account) return;
    const current = ++generation.current;
    try {
      if (mock) {
        const {demo} = await import('./mock');
        if (generation.current === current) setData(prev=>prev ?? demo(app));
      } else {
        const snapshot = await request<Snapshot>(base);
        if (generation.current === current) setData(snapshot);
      }
      if (generation.current === current) setFailed(false);
    } catch {
      if (generation.current === current) {setFailed(true);setData(undefined);}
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
    const deadline=data.people.reduce((at,p)=>Math.min(at,p.join_request?.until??Infinity,p.offer?.until??Infinity),Infinity);
    if (!Number.isFinite(deadline)) return;
    const timer=window.setTimeout(()=>{
      const now=Date.now();
      setData(current=>current && {...current,people:current.people.map(p=>{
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
        history: async (id, cursor) => (await local()).history(id, cursor),
        update: async (command, demoCatch) => (await local()).update(command, demoCatch),
      };
    }
    return {
      history: (id, cursor = {}) => {
        const query = new URLSearchParams(cursor).toString();
        return request(base+'/chat/'+encodeURIComponent(id)+(query?'?'+query:''));
      },
      update: command => request(base+'/chat', {method:'POST', body:command}),
    };
  }, [app, account, mock, request]);

  const act: Social['act'] = async (action,fields) => {
    if (mock) {
      const {update} = await import('./mock');
      setData(previous=>previous && update(previous,action,fields));
      return {};
    }
    const result = await request<Result>(base,{method:'POST',body:{...fields,action}});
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
        : {messages:false, initialTab:notice.kind==='request'?'requests':'invites'})}/>}
    {account && open && <FriendsDialog {...open} close={()=>setOpen(false)}/>}
  </Context.Provider>;
}

function requestsAndInvites(data?: Snapshot) {
  return data?.people.filter(p=>p.state==='incoming'||(p.offer&&!p.offer.sent&&p.offer.until>Date.now())||
    (p.join_request&&!p.join_request.sent&&p.join_request.until>Date.now())).length ?? 0;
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
  if (!s?.data || id===s.data.me) return null;
  const row=s.data.people.find(p=>p.id===id);
  const action=row?.state==='incoming'?'accept':row?.state==='outgoing'?'cancel':'request';
  return <button type="button" className="btn btn-secondary min-h-11" disabled={busy} onClick={async()=>{
    if (row?.state==='friend') return s.open();
    setBusy(true);
    try {await s.act(action,{id,identifier:id});setError(false);}
    catch {setError(true);}
    finally {setBusy(false);}
  }}><UsersRound size={16}/>{error?s.t.failed:row?.state==='friend'?s.t.title:action==='request'?s.t.add:s.t[action]}</button>;
}

function FriendsDialog({close,...destination}:Destination & {close:()=>void}) {
  return <SocialDialog close={close} titleId="nsf-title"><FriendsView close={close} {...destination}/></SocialDialog>;
}

export function SocialDialog({close, titleId, className='', children}: {
  close:()=>void; titleId:string; className?:string; children:ReactNode;
}) {
  const ref=useRef<HTMLDialogElement>(null);
  useLayoutEffect(()=>{
    const dialog=ref.current!;
    const opener=document.activeElement;
    dialog.showModal();
    const stop=(event:KeyboardEvent)=>{
      if(event.key==='Escape') {event.preventDefault();close();}
      event.stopPropagation();
    };
    dialog.addEventListener('keydown',stop);
    return ()=>{
      dialog.removeEventListener('keydown',stop);
      dialog.close();
      if(opener instanceof HTMLElement && opener.isConnected) opener.focus({preventScroll:true});
    };
  },[]);
  return <dialog className={'nsf-dialog '+className} ref={ref} aria-labelledby={titleId} onCancel={close}
    onClick={event=>{if(event.target===ref.current)close();}}>
    {children}
  </dialog>;
}

const tabs=['all','online','requests','invites'] as const;
type Tab=typeof tabs[number];
type Panel='add'|'settings'|'list';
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
  const [broken,setBroken]=useState(false);
  return <span className="nsf-avatar" style={{backgroundColor:'hsl('+Array.from(p.name).reduce((h,c)=>(h*31+c.charCodeAt(0))%360,0)+' 28% 32%)'}}>
    {p.avatar&&!broken?<img alt="" src={p.avatar} onError={()=>setBroken(true)}/>:p.name.slice(0,1).toUpperCase()}
    {p.online!==undefined&&<i className="nsf-dot" data-status={p.online?p.status??'online':'offline'} aria-hidden/>}
  </span>;
}

export function FriendsView({close,messages=false,thread,initialTab='all'}:Partial<Destination> & {close?:()=>void}) {
  const s=useContext(Context)!;
  const {data,t}=s;
  const [conversation, setConversation] = useState<{peer?: string} | undefined>(messages?{}:undefined);
  const copy = chatCopy(s.language);
  const unread = notifications(data?.chats);
  const [tab,setTab]=useState<Tab>(initialTab);
  const [panel,setPanel]=useState<Panel>('list');
  const [query,setQuery]=useState('');
  const [identifier,setIdentifier]=useState('');
  const [feedback,say]=useState('');
  const [busy,setBusy]=useState(false);
  const [removing,setRemoving]=useState('');
  const [matches,setMatches]=useState<Identity[]>();
  const [copied,setCopied]=useState(false);
  const [launch,setLaunch]=useState<{url?:string;target:Target;name:string}>();
  const list=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    if (!feedback) return;
    const timer=window.setTimeout(()=>say(''),4000);
    return ()=>window.clearTimeout(timer);
  },[feedback]);
  function show(next:Panel, nextTab=tab) {
    setTab(nextTab);setPanel(next);setQuery('');setRemoving('');say('');setLaunch(undefined);
    if(list.current)list.current.scrollTop=0;
  }
  async function send(action:string,fields:Record<string,unknown>,person?:Person) {
    if(busy)return;
    setBusy(true);say('');
    try {
      const result=await s.act(action,fields);
      if(action==='join'||action==='play'){
        const target=action==='join'?person!.join!:person!.offer!;
        setLaunch({name:person!.name,target,url:result.code&&result.game?gameUrl(result.game,result.code,s.language):undefined});
      }
      if(action==='request'){setIdentifier('');show('list','requests');say(t.added);}
      if(action==='invite'||action==='accept_ask')say(t.sent);
      if(action==='settings' && !('dnd' in fields || 'sound' in fields || 'volume' in fields))say(t.saved);
      setRemoving('');
    }catch{
      say(action==='ask'||action.endsWith('_ask')?t.askFailed:['invite','join','play'].includes(action)?t.moved:t.failed);
      s.refresh();
    }finally{setBusy(false);}
  }
  async function sync() {
    if (!s.discord || busy) return;
    setBusy(true);setMatches(undefined);
    try {
      const ids=await s.discord();
      const found=await s.request<{matches:Identity[]}>(base+'/discord',{method:'POST',body:{ids}});
      setMatches(found.matches);
    }catch(e){say((e as Error | undefined)?.message==='restart'?t.restart:t.sdk);}
    finally{setBusy(false);}
  }
  const people=data?.people??[];
  const suggestions=matches?.filter(p=>!people.some(person=>person.id===p.id));
  const friends=people.filter(p=>p.state==='friend').sort((a,b)=>Number(!!b.online)-Number(!!a.online)||a.name.localeCompare(b.name));
  const groups={all:friends,online:friends.filter(p=>p.online),requests:people.filter(p=>p.state!=='friend'),
    invites:friends.filter(p=>(p.offer && p.offer.until>Date.now())||(p.join_request && p.join_request.until>Date.now()))};
  const rows=groups[tab].filter(p=>(p.name+' @'+(p.handle??'')+' '+p.id).toLowerCase().includes(query.toLowerCase().trim()));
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
        try {await navigator.clipboard.writeText(profile);setCopied(true);window.setTimeout(()=>setCopied(false),2000);}
        catch{say(profile);}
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
  const options=([['visible',t.visible],['joinable',t.joinable],['join_requests',t.allowAsk],['requests',t.allow],['discord_match',t.match]] as const);
  const privacy=<div className="nsf-privacy">
    {data&&<NotificationSettings language={s.language} settings={{...defaults,...data.settings}} busy={busy}
      save={fields=>void send('settings',fields)}/>}
    <h3><Settings2 size={19}/>{t.settings}</h3>
    <p>{t.notice} {t.inviteOnly}</p>
    {data&&options.map(([key,name])=><label key={key}>
      <input type="checkbox" checked={data.settings[key]} disabled={busy||((key==='joinable'||key==='join_requests')&&!data.settings.visible)}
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
    const Who = writable ? 'button' : 'div';
    return <li key={p.id} className="nsf-person" data-ask={pending||p.ask?true:undefined}>
      {p.state==='friend'?<FriendAvatar person={p}/>:<Avatar person={p}/>}
      <Who className={'nsf-who'+(writable?' nsf-write':'')} {...(writable ? {
        type:'button' as const, 'aria-label':[copy.message,p.name,summary??friendStatus(s,p,title),p.custom_status].filter(Boolean).join(' · '), onClick:()=>setConversation({peer:p.id}),
      } : {})}>
        <span><strong>{p.name}</strong>{writable&&<MessageCircle size={15}/>}</span>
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
          removing===p.id?<><button type="button" className="nsf-action" onClick={()=>setRemoving('')}>{t.cancel}</button>
            {button('remove',t.remove)}</>:<>
            {p.offer&&!p.offer.sent?button('play',t.join,true):<>
              {p.offer?.sent?button('withdraw',t.withdraw):(!pending||pending.sent)&&p.invite&&button('invite',t.invite)}
              {pending||p.ask?<JoinRequestButtons person={p} t={t} busy={busy} run={act}/>:p.join&&button('join',t.join,true)}
            </>}
            <button type="button" className="nsf-icon" title={t.remove} aria-label={t.more+' · '+p.name}
              onClick={()=>setRemoving(p.id)}><MoreHorizontal size={20}/></button>
          </>}
      </div>
    </li>;
  }
  if (conversation && data) return <Messages s={s} data={data} peer={conversation.peer} thread={thread} close={close}
    back={()=>messages&&close?close():setConversation(undefined)}/>;
  return <ProfileProvider s={s} message={peer=>setConversation({peer})}>
  <section className="nsf" data-app={s.app} data-panel={panel} data-modal={!!close}>
    <header><h2 id={close ? 'nsf-title' : undefined}>{t.title}</h2>
      <span className="nsf-online"><i/>{groups.online.length} {t.online.toLowerCase()}</span>
      <div className="nsf-top">
        <button type="button" className="nsf-icon" aria-label={panel==='add'?t.back:t.add} title={panel==='add'?t.back:t.add} aria-pressed={panel==='add'}
          onClick={()=>show(panel==='add'?'list':'add')}>{panel==='add'?<ArrowLeft size={20}/>:<UserRoundPlus size={20}/>} </button>
        <button type="button" className="nsf-icon" aria-label={panel==='settings'?t.back:notificationCopy(s.language).settings} title={panel==='settings'?t.back:notificationCopy(s.language).settings} aria-pressed={panel==='settings'}
          onClick={()=>show(panel==='settings'?'list':'settings')}>{panel==='settings'?<ArrowLeft size={20}/>:<Settings2 size={20}/>} </button>
        <button type="button" className="nsf-icon nsf-messages" aria-label={copy.inbox} title={copy.inbox}
          onClick={()=>setConversation({})}><MessagesSquare size={21}/>{unread>0&&<b className="nsf-badge">{unread}</b>}</button>
        {close&&<button type="button" className="nsf-icon" aria-label={t.close} onClick={close}><X size={21}/></button>}
      </div>
    </header>
    <div className="nsf-content" ref={list}>
      {s.failed?<div className="nsf-empty">{t.error}<button type="button" className="nsf-action" onClick={s.refresh}>{t.retry}</button></div>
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
            <div className="nsf-tabs">{tabs.map(key=><button type="button" key={key} aria-pressed={tab===key}
              onClick={()=>show('list',key)}>{t[key]}<b data-empty={!groups[key].length}>{groups[key].length || ''}</b></button>)}</div>
            <label className="nsf-search"><Search size={17}/><input type="search" placeholder={t.search} aria-label={t.search}
              value={query} onChange={event=>setQuery(event.target.value)}/></label>
            {rows.length?<ul>{rows.map(renderRow)}</ul>:<div className="nsf-empty"><UsersRound size={36}/>{query?t.none:empty[tab]}</div>}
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
