// Shared from notsospace.com-web/src/friends via scripts/sync-friends.mjs.
import {Swords} from 'lucide-react';
import {Rivalry} from './Rivalry';
import {socialCopy} from './socialCopy';
import {createContext, useContext, useEffect, useId, useRef, useState, type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import {
  ArrowLeft, ArrowUpRight, Ban, Bell, Star, Check, ChevronRight, Crown, Dices, Fish, Flag, Flame, GalleryHorizontalEnd,
  Gamepad2, LockKeyhole, MessageCircle, MoreHorizontal, Orbit, Send, ShieldCheck, Trophy, UserRoundMinus, X,
} from 'lucide-react';
import {Avatar, friendAction, gameName, gameUrl, JoinRequestButtons, ShareLink, SocialDialog, type AskAction, type Person, type Social} from './Friends';
import {friendStatus} from './presence';
import {chatCopy} from './chat';
import {products} from './copy';
import {profileCopy} from './profileCopy';
import {awardNames} from './awardNames';
import './profile.css';

type Details = {profile:string|null; badges:string[]; mutual_ids:string[]};
type Page = 'card'|'options'|'remove'|'block'|'report_profile'|'mutual'|'join';
type Props = {s:Social; person:Person; close:()=>void; message:()=>void};
const ProfileContext=createContext<{show:(id:string)=>void; label:string} | null>(null);

export function useShowProfile() {return useContext(ProfileContext)?.show;}

export function ProfileProvider({s,message,children}: {s:Social;message:(peer:string)=>void;children:ReactNode}) {
  const [id,show]=useState('');
  const person=s.data?.people.find(p=>p.id===id && p.state==='friend');
  useEffect(()=>{if (!person) show('');},[person]);
  return <ProfileContext.Provider value={{show,label:profileCopy(s.language).title}}>
    {children}
    {person && createPortal(<Profile key={person.id} s={s} person={person} close={()=>show('')}
      message={()=>{show('');message(person.id);}}/>,document.body)}
  </ProfileContext.Provider>;
}

export function FriendAvatar({person,compact=false}: {person:Person; compact?:boolean}) {
  const {label,show}=useContext(ProfileContext)!;
  return <button type="button" className="nsf-face" aria-label={label+' · '+person.name} aria-haspopup="dialog"
    title={label} onClick={()=>show(person.id)}>
    <Avatar person={{...person,online:compact?undefined:!!person.online}}/>
  </button>;
}

function useProfile({request,mock}:Social,{id,profile}:Person) {
  const [revision,refresh]=useState(0);
  const [entry,setEntry]=useState<{id:string; result:Details|null}>();
  const result = (entry?.id === id) ? entry.result : undefined;
  useEffect(()=>{
    if (profile===null) return;
    const controller=new AbortController();
    const {signal}=controller;
    async function load() {
      try {
        const details=mock ? (await import('./mock')).demoProfile(id) :
          await request<Details>('/space/me/friends/profile/'+encodeURIComponent(id),{signal});
        if (!signal.aborted) setEntry({id, result:details});
      } catch {
        if (!signal.aborted) setEntry(prev=>(prev?.id===id && prev.result!==null && prev.result!==undefined)?prev:{id, result:null});
      }
    }
    void load();
    const onVisible=()=>{if(!document.hidden)refresh(n=>n+1);};
    document.addEventListener('visibilitychange',onVisible);
    return ()=>{controller.abort();document.removeEventListener('visibilitychange',onVisible);};
  },[request,mock,id,profile,revision]);
  return {result:profile===null?{profile:null,mutual_ids:[],badges:[]}:result, retry:()=>{setEntry(undefined);refresh(n=>n+1);}};
}

const icons:Record<string,typeof Trophy>={
  'pin.vault_crest':ShieldCheck, 'pin.lucky_die':Dices, 'suite.curator':GalleryHorizontalEnd,
  'suite.renaissance':Orbit, career_wins:Crown, win_streak:Flame,
};
function Award({id,language}:{id:string;language:string}) {
  const Icon=icons[id]??Trophy;
  const name=awardNames[id]?.[language==='es'?1:language==='pt'?2:0]??gameName(id.split('.').pop()!);
  return <li><span><Icon size={22} aria-hidden/></span>{name}</li>;
}

function Profile({s,person:p,message,close}:Props) {
  const {t,language}=s;
  const copy=profileCopy(language), chat=chatCopy(language);
  const titleId=useId();
  const [rivalry,compare]=useState(false);
  const [page,setPage]=useState<Page>('card');
  const [reason,setReason]=useState('profile');
  const [favorite,setFavorite]=useState(!!p.favorite);
  const [notify,setNotify]=useState(!!p.notify);
  const [nickname,setNickname]=useState(p.nickname??'');
  const [note,setNote]=useState('');
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [reported,setReported]=useState(false);
  const [launch,setLaunch]=useState<{name:string;url?:string}>();
  const busyRef=useRef(false);
  const mounted=useRef(false);
  useEffect(()=>{mounted.current=true;return ()=>{mounted.current=false;};},[]);
  const {result,retry}=useProfile(s,p);
  const mutual=s.data?.people.filter(f=>f.state==='friend' && f.profile!==null && result?.mutual_ids.includes(f.id))??[];
  const profile=result?.profile;
  const activity=p.online && (p.game?gameName(p.game):p.app?products[p.app]:null);
  const incoming=p.offer && !p.offer.sent ? p.offer : undefined;
  const pending=p.join_request;
  const invite=!incoming && (!pending||pending.sent) && (p.offer?.sent?'withdraw':p.invite?'invite':null);
  const answering=pending&&!pending.sent;
  const messageButton=<button className={answering?'nsf-action':'nsf-action primary'} type="button" onClick={message}>
    <MessageCircle size={17}/>{chat.message}</button>;
  const join=incoming?'play':p.join&&!pending?'join':null;
  const heading={card:copy.title,options:t.more,remove:t.remove,block:chat.block,report_profile:copy.report,
    mutual:copy.mutual,join:t.join}[page];
  function go(next:Page) {setError('');compare(false);setPage(next);}
  async function run(action:AskAction|'preferences'|'remove'|'block'|'report_profile'|'join'|'play'|'withdraw'|'invite') {
    if (busyRef.current) return;
    busyRef.current=true;
    setBusy(true);setError('');
    try {
      const fields=action==='preferences'?{id:p.id,favorite,notify,nickname:nickname.trim()}:
        action==='report_profile'?{id:p.id,reason,details:note.trim()}:
        action==='remove'||action==='block'?{id:p.id}:friendAction(p,action);
      const response=await s.act(action,fields);
      if (!mounted.current) return;
      if (action==='preferences') go('card');
      if (action==='block'||action==='remove') close();
      if (action==='report_profile') {setReported(true);setNote('');go('options');}
      if (action==='play'||action==='join') {
        const game=action==='play'?p.offer!.game:p.join!.game;
        setLaunch({name:gameName(game),url:response.code && response.game?
          gameUrl(response.game,response.code,language):undefined});
        go('join');
      }
    } catch {
      if (!mounted.current) return;
      setError(action==='ask'||action.endsWith('_ask')?t.askFailed:['join','play','invite'].includes(action)?t.moved:copy.failed);
      s.refresh();
    } finally {busyRef.current=false;if(mounted.current)setBusy(false);}
  }
  const isCard=page==='card';
  const isReport=page==='report_profile';
  const confirming=isReport || page==='remove' || page==='block';
  const back=()=>go(confirming?'options':'card');
  const more=()=>{
    setFavorite(!!p.favorite);setNotify(!!p.notify);setNickname(p.nickname??'');go('options');
  };
  return <SocialDialog close={()=>{if(!busyRef.current)close();}} titleId={titleId} className="nsf-profile-dialog">
    <section className="nsf nsf-profile" data-modal="true" data-app={s.app} data-state={busy?'busy':error?'error':rivalry?'rivalry':page}>
      <div className="nsf-profile-bar">
        <button className="nsf-icon" type="button" disabled={busy} aria-label={isCard?t.more:t.back} onClick={isCard?more:back}>
          {isCard?<MoreHorizontal size={21}/>:<ArrowLeft size={20}/>}
        </button>
        <h2 id={titleId}>{heading}</h2>
        <button className="nsf-icon" type="button" disabled={busy} aria-label={t.close} onClick={close}><X size={20}/></button>
      </div>
      <div className="nsf-identity">
        <Avatar person={{...p,online:!!p.online}}/>
        <div>
          <h3 title={p.name} dir="auto">{p.favorite&&<Star className="nsf-star" size={16} aria-label={copy.favorite}/>}{p.name}</h3>
          {p.nickname&&<small dir="auto">{p.nickname}</small>}
          {p.handle && p.profile!==null && result?.profile!==null && <small>@{p.handle}</small>}
          <p data-status={p.online?p.status??'online':'offline'}><strong>{friendStatus(s,p)}</strong>
            {activity&&p.profile!==null&&<span>{p.game && (p.game==='fishing'?<Fish size={16}/>:<Gamepad2 size={16}/>)}{activity}</span>}
          </p>
        </div>
      </div>
      {isCard && <>
        {(p.offer||pending||p.ask)&&<p className="nsf-profile-offer" role="status">
          {p.offer?(p.offer.sent?t.sent:t.received)+' · '+gameName(p.offer.game):
            pending?(pending.sent?t.asked:t.asking+' · '+gameName(pending.game)):t.byInvite}
        </p>}
        {p.online&&p.custom_status&&<p className="nsf-profile-note" dir="auto">{p.custom_status}</p>}
        <div className="nsf-profile-actions">
          {answering&&messageButton}
          {join&&<button className="nsf-action" type="button" data-action={join} disabled={busy} onClick={()=>void run(join)}>
            <Gamepad2 size={18}/>{t.join}</button>}
          <JoinRequestButtons person={p} t={t} busy={busy} run={run}/>
          {invite&&<button className="nsf-action" type="button" data-action={invite} title={t[invite]+' · '+gameName((p.offer??p.invite)!.game)} disabled={busy||!!pending} onClick={()=>void run(invite)}>
            {invite==='invite'?<Send size={16}/>:<X size={16}/>}{t[invite]}</button>}
          {!answering&&messageButton}
        </div>
      </>}
      {error&&<p className="nsf-profile-error" role="alert">{error}</p>}
      <div key={page} className="nsf-profile-body">
        {isCard && (result===undefined?<p role="status">{t.loading}</p>:result===null?
          <div className="nsf-profile-empty"><p>{copy.error}</p><button type="button" className="nsf-action" onClick={retry}>{t.retry}</button></div>:
          !profile?<div className="nsf-profile-empty"><LockKeyhole size={26}/><p>{copy.private}</p></div>:
          <>
            <button type="button" className="nsf-action nsf-rivalry-open" aria-haspopup="dialog" onClick={()=>compare(true)}>
              <Swords size={18}/>{socialCopy(language).rivalry}<ChevronRight size={18}/>
            </button>
            {rivalry&&<Rivalry s={s} person={p} close={()=>compare(false)}/>}
            <h4>{copy.badges}</h4>
            {result.badges.length?<ul className="nsf-awards">{result.badges.map(id=><Award key={id} id={id} language={language}/>)}</ul>:<p>{copy.empty}</p>}
            <h4>{copy.mutual} <b>{mutual.length}</b></h4>
            {mutual.length?<button type="button" className="nsf-mutual" onClick={()=>go('mutual')}>
              {mutual.slice(0,3).map(f=><Avatar key={f.id} person={{...f,online:undefined}}/>)}
              <span>{mutual.slice(0,3).map(f=>f.name).join(', ')}{mutual.length>3?' +'+(mutual.length-3):''}</span>
              <ChevronRight size={18}/>
            </button>:<p>{copy.none}</p>}
          </>)}
        {page==='mutual' && <ul className="nsf-mutual-list">{mutual.map(f=><li key={f.id}>
          <FriendAvatar person={f}/><strong>{f.name}</strong></li>)}</ul>}
        {page==='options' && <div className="nsf-private">
          <label><Star size={18} className={favorite?'nsf-star':''}/>{copy.favorite}
            <input type="checkbox" checked={favorite} onChange={e=>setFavorite(e.target.checked)}/></label>
          <label><Bell size={18}/>{copy.notify}
            <input type="checkbox" checked={notify} onChange={e=>setNotify(e.target.checked)}/></label>
          <label>{copy.nickname}<input type="text" dir="auto" maxLength={32} placeholder={p.name}
            value={nickname} onChange={e=>setNickname(e.target.value)}/></label>
        </div>}
        {page==='options' && <div className="nsf-profile-options">
          <button type="button" onClick={()=>go('remove')}><UserRoundMinus size={19}/>{t.remove}<ChevronRight size={17}/></button>
          <button type="button" onClick={()=>go('block')}><Ban size={19}/>{chat.block}<ChevronRight size={17}/></button>
          <button type="button" disabled={reported} onClick={()=>go('report_profile')}><Flag size={19}/>{copy.report}<ChevronRight size={17}/></button>
          {reported&&<p role="status"><Check size={16}/>{copy.reported}</p>}
        </div>}
        {isReport&&<div className="nsf-profile-report">
          <label>{copy.reason}<select value={reason} onChange={e=>setReason(e.target.value)}>
            {(['profile','harassment','spam','other'] as const).map(key=><option key={key} value={key}>{copy[key]}</option>)}
          </select></label>
          <label>{copy.details}{reason==='other'?' *':''}<textarea maxLength={500} value={note} required={reason==='other'}
            onChange={e=>setNote(e.target.value)}/></label>
        </div>}
        {page==='remove'&&<p>{copy.remove}</p>}
        {page==='block'&&<p>{chat.blockNote}</p>}
        {page==='join'&&launch&&<div className="nsf-profile-empty">
          <Gamepad2 size={30}/><h3>{launch.name}</h3><p>{launch.url?t.handoff:s.mock?copy.preview:t.moved}</p>
        </div>}
      </div>
      {isCard&&profile&&<div className="nsf-profile-foot">
        <ShareLink s={s} url={'https://notsospace.com'+(['es','pt'].includes(language)?'/'+language:'')+profile}>
          {copy.full}<ArrowUpRight size={17}/></ShareLink></div>}
      {page==='join'&&launch?.url&&<div className="nsf-profile-foot">
        <ShareLink s={s} url={launch.url}>{t.open}<ArrowUpRight size={18}/></ShareLink></div>}
      {page==='options'&&<div className="nsf-profile-foot">
        <button type="button" className="nsf-action" disabled={busy} onClick={back}>{t.cancel}</button>
        <button type="button" className="nsf-action primary" disabled={busy} onClick={()=>void run('preferences')}>{copy.save}</button>
      </div>}
      {confirming&&<div className="nsf-profile-foot">
        <button autoFocus type="button" className="nsf-action" disabled={busy} onClick={back}>{t.cancel}</button>
        <button type="button" className={'nsf-action '+(isReport?'primary':'danger')} data-action={page}
          disabled={busy||(isReport&&reason==='other'&&!note.trim())} onClick={()=>void run(page)}>
          {isReport?copy.submit:page==='block'?chat.block:t.remove}</button>
      </div>}
    </section>
  </SocialDialog>;
}
