// Shared from notsospace.com-web/src/friends via scripts/sync-friends.mjs.
import {useEffect, useId, useRef, useState, type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import {Check, ChevronRight, Heart, Search, Send, Share2, Trophy, UsersRound, Waves, X} from 'lucide-react';
import {Avatar, SocialDialog, useSocial, type Person, type Social} from './Friends';
import {useShowProfile} from './FriendProfile';
import {chatCopy, type CatchMoment, type Message} from './chat';
import {momentCopy, trait} from './momentCopy';
import './moments.css';

// A lightweight illustration using the catalog palette and markings, including outside the game.
function FishArt({card:c}:{card:CatchMoment}) {
  const id=useId();
  const special=specialSilhouette(c);
  const depth=c.shape==='round'?1.25:c.shape==='eel'?0.55:c.shape==='flat'?0.78:1;
  const striped=/stripe|bar|band|tiger/.test(c.pattern);
  return <svg className="moment-fish" viewBox="0 0 240 96" aria-hidden="true">
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor={c.accent}/><stop offset=".4" stopColor={c.primary}/><stop offset="1" stopColor="#f3fff8"/>
      </linearGradient>
    </defs>
    <g fill="none" stroke="#e6fffd" strokeOpacity=".65">
      <circle cx="18" cy="28" r="4"/><circle cx="30" cy="14" r="2"/><circle cx="10" cy="43" r="1.6"/>
      <circle cx="186" cy="77" r="2.5"/><circle cx="197" cy="70" r="1.6"/>
    </g>
    {special??<g transform={`translate(0 49) scale(1 ${depth}) rotate(-3 120 0)`} fill={c.accent} stroke={c.accent} strokeLinejoin="round">
      <path d={c.shape==='shark'?'M75 -19 Q93 -38 124 -44 Q113 -29 134 -16Z':
        'M79 -19 Q100 -42 150 -26 L143 -24 L158 -14 L123 -13 M118 18 Q134 32 152 31 L140 14'}/>
      <path d="M161 0 Q188 -6 224 -32 Q224 -12 206 0 Q220 11 227 28 Q196 21 161 0Z"/>
      <path d="M177 0 L216 -23 M182 0 L215 19" stroke="#fff" opacity=".48" fill="none"/>
      <path fill={`url(#${id})`} d="M23 -2 Q64 -43 137 -18 Q165 -6 183 -4 L183 4 Q155 7 135 16 Q65 41 23 3 L31 1Z"/>
      {striped?[0,1,2,3].map(i=><path key={i} transform={`translate(${83+i*20} ${i*1.6})`}
        d="M0 -20 Q4 -7 15 9 L12 -20Z" stroke="none"/>):
        !['solid','bicolor'].includes(c.pattern)&&<path d="M81 -12h1 M102 -6h1 M121 -13h1 M134 -1h1 M154 0h1 M95 6h1 M113 10h1" strokeWidth="7" strokeLinecap="round"/>}
      <path d="M66 -13 Q80 2 63 15 M76 5 Q99 4 116 24 Q91 24 76 5" fill="none" stroke="#073f55" strokeOpacity=".5" strokeWidth="1.6"/>
      <path d="M76 5 Q99 4 116 24 Q91 24 76 5" opacity=".92"/>
      <path d="M66 -17 Q103 -25 140 -13" stroke="white" strokeWidth="2" opacity=".66" fill="none"/>
      <circle cx="48" cy="-5" r="6.4" fill="#072236" stroke="white" strokeWidth="2"/>
      <circle cx="46" cy="-7" r="1.9" fill="white" stroke="none"/>
    </g>}
  </svg>;
}

// Some rod catches don't have the usual fin and tail silhouette.
function specialSilhouette(c:CatchMoment) {
  switch(c.species) {
    case 'fish_snapping_turtle': return <g fill={c.accent}>
      <path d="M65 41Q29 26 25 49Q30 55 65 56 M85 57L55 83Q73 85 101 63 M140 57L170 79L182 75L159 56 M165 51L221 65L161 62"/>
      <path d="M50 57Q106 -39 180 56Q137 86 50 57" fill={c.primary} stroke={c.accent} strokeWidth="3"/>
      <path d="M78 54L88 30L115 25L134 38L126 55L96 61Z" opacity=".45"/>
      <circle cx="38" cy="43" r="4" fill="#112a36" stroke="white"/>
    </g>;
    case 'fish_abyssal_squid': return <g fill={c.accent}>
      <path d="M161 47Q178 16 214 19L222 49L212 76Q180 79 161 47"/>
      {[0,1,2,3,4].map(i=><path key={i} d={`M103 47 Q66 ${i*24-2} ${13+i%2*20} ${20+i*14}`}
        fill="none" stroke={c.accent} strokeWidth="5" strokeLinecap="round"/>)}
      <path d="M84 46Q92 8 222 48Q82 91 84 46" fill={c.primary}/>
      <circle cx="101" cy="48" r="7" fill="#112a36" stroke="white" strokeWidth="3"/>
    </g>;
    case 'fish_freshwater_stingray': return <g fill={c.primary}>
      <path d="M127 48Q175 65 224 40" fill="none" stroke={c.accent} strokeWidth="4" strokeLinecap="round"/>
      <path d="M34 48Q72 9 107 6Q122 31 154 48Q122 64 107 90Q72 87 34 48" stroke={c.accent} strokeWidth="3"/>
      <path d="M81 32h1 M96 20h1 M108 40h1 M89 48h1 M108 56h1 M81 64h1 M96 76h1" stroke={c.accent} strokeWidth="6" strokeLinecap="round"/>
      <path d="M57 41h1 M57 55h1" stroke="#112a36" strokeWidth="7" strokeLinecap="round"/>
    </g>;
    default:return null;
  }
}

function Card({card:c,language}:{card:CatchMoment; language:string}) {
  const t=momentCopy(language);
  const format=new Intl.NumberFormat(language,{maximumFractionDigits:3});
  return <span className="moment-card">
    <span className="moment-brand"><b><Waves size={16}/>NotSoFish</b>
      {c.record&&<span><Trophy size={13}/>{t.best}</span>}
    </span>
    <FishArt card={c}/>
    <span className="moment-caption"><b>{c.name}</b><span>{trait(t,c.rarity)}</span></span>
    <span className="moment-stats">
      <span>{t.weight}<b>{c.grams>=1000?format.format(c.grams/1000)+' kg':format.format(c.grams)+' g'}</b></span>
      <span>{t.length}<b>{format.format(c.estimated_mm/10)} cm</b></span>
    </span>
  </span>;
}

function Sheet({s,title,close,detail=false,children}:{s:Social; title:string; close:()=>void; detail?:boolean; children:ReactNode}) {
  const id=useId();
  return createPortal(<SocialDialog titleId={id} close={close}
    className={'nsf-moment-dialog'+(detail?' moment-detail':'')}>
    <div className="nsf nsf-moment" data-modal="true" data-app={s.app}>
      <div className="moment-head"><h2 id={id}>{title}</h2>
        <button type="button" data-modal-close className="nsf-icon" aria-label={s.t.close} onClick={close}><X size={21}/></button>
      </div>
      {children}
    </div>
  </SocialDialog>,document.body);
}

export function MomentMessage({s,card,hearts,own,sender,busy,heart}:{
  s:Social; card:CatchMoment; hearts:Message['hearts']; own:boolean; sender?:Person; busy:boolean; heart:()=>void;
}) {
  const [open,setOpen]=useState(false);
  const profile=useShowProfile();
  const t=momentCopy(s.language);
  const incoming=sender?.offer&&!sender.offer.sent&&sender.offer.game==='fishing'&&sender.offer.until>Date.now();
  const action=sender?.online&&sender.game==='fishing'&&!sender.join_request&&
    (incoming||sender.join?.game==='fishing'?s.t.join:sender.ask?.game==='fishing'?s.t.ask:null);
  const likes=<><Heart aria-hidden size={17} fill={hearts?.mine?'currentColor':'none'}/>{hearts?.count??0}</>;
  return <>
    <button type="button" className="moment-open" title={t.details} aria-haspopup="dialog" onClick={()=>setOpen(true)}>
      <Card card={card} language={s.language}/>
    </button>
    {own?<span className="moment-heart" aria-label={t.heart}>{likes}</span>:
      <button type="button" className="moment-heart" aria-label={t.heart+' · '+(hearts?.count??0)} title={t.heart} aria-pressed={!!hearts?.mine}
        disabled={busy} onClick={heart}>{likes}</button>}
    {open&&<Sheet s={s} title={t.details} close={()=>setOpen(false)} detail>
      <Card card={card} language={s.language}/>
      <div className="moment-traits">
        <span>{t.grade}<b>{trait(t,card.grade)}</b></span>
        <span>{t.variant}<b>{trait(t,card.variant)}</b></span>
      </div>
      {action&&sender&&profile&&<button type="button" className="nsf-action moment-go"
        onClick={()=>{setOpen(false);profile(sender.id);}}>
        <span>{sender.name}</span>{action}<ChevronRight size={16}/>
      </button>}
    </Sheet>}
  </>;
}

export function ShareCatch({catchId,demoCatch}:{catchId:string;demoCatch?:CatchMoment}) {
  const s=useSocial();
  const [open,setOpen]=useState(false);
  if(!s||(!s.mock&&!/^\d{1,19}$/.test(catchId)))return null;
  const title=momentCopy(s.language).share;
  return <>
    <button type="button" className="grid size-11 shrink-0 place-items-center text-[#246c5b]" title={title}
      aria-label={title} aria-haspopup="dialog" onClick={()=>setOpen(true)}><Share2 size={19}/></button>
    {open&&<Picker key={catchId} s={s} catchId={catchId} demoCatch={s.mock?demoCatch:undefined} close={()=>setOpen(false)}/>}
  </>;
}

function Picker({s,catchId,demoCatch,close}:{s:Social;catchId:string;demoCatch?:CatchMoment;close:()=>void}) {
  const t=momentCopy(s.language), chat=chatCopy(s.language);
  const [card,setCard]=useState<CatchMoment>();
  const [attempt,retry]=useState(0);
  const [failed,setFailed]=useState(false);
  const [busy,setBusy]=useState(false);
  const [sent,setSent]=useState('');
  const [search,filter]=useState('');
  const [selected,choose]=useState('');
  const nonces=useRef(new Map<string,string>());
  const sending=useRef(false);
  useEffect(()=>{
    let active=true;
    setFailed(false);
    s.chat.update({action:'preview_catch',catch_id:catchId},demoCatch).then(result=>{
      if(active&&result.catch)setCard(result.catch);
      else if(active)setFailed(true);
    }).catch(()=>{if(active)setFailed(true);});
    return ()=>{active=false;};
  },[s.chat,catchId,attempt,demoCatch]);

  const targets=[
    ...(s.data?.chats??[]).filter(g=>!g.pending&&g.title&&!g.peer)
      .map(g=>({key:'group-'+g.id, id:g.id, name:g.title!, friend:null})),
    ...(s.data?.people??[]).filter(p=>p.state==='friend').map(p=>({key:'dm-'+p.id,id:p.id,name:p.name,friend:p})),
  ];
  const target=targets.find(row=>row.key===selected);
  const matching=targets.filter(row=>(row.name+' '+(row.friend?.handle??'')).toLowerCase().includes(search.trim().toLowerCase()));
  async function send() {
    if(!target||!card||sending.current||sent)return;
    sending.current=true;
    setBusy(true);setFailed(false);
    try {
      const nonce=nonces.current.get(target.key)??crypto.randomUUID();
      nonces.current.set(target.key,nonce);
      const thread=target.friend?(await s.chat.update({action:'direct',id:target.id})).thread:target.id;
      if(!thread)throw Error();
      await s.chat.update({action:'share_catch',thread,catch_id:catchId,nonce},demoCatch);
      setSent(target.name);
      s.refresh();
    }catch{setFailed(true);}
    finally{sending.current=false;setBusy(false);}
  }

  return <Sheet s={s} title={t.share} close={()=>{if(!sending.current)close();}}>
    {card?<Card card={card} language={s.language}/>:<div className="moment-wait" role="status">
      {failed?<>{t.error}<button type="button" className="nsf-action" onClick={()=>retry(n=>n+1)}>{chat.retry}</button></>:t.loading}
    </div>}
    <label className="nsf-search"><Search size={17}/>
      <input value={search} disabled={busy||!!sent} aria-label={t.search} placeholder={t.search}
        onChange={e=>filter(e.target.value)}/>
    </label>
    <div className="moment-list">
      {matching.map(({friend,name,key})=><button type="button" key={key} disabled={busy||!!sent} aria-pressed={key===selected}
        onClick={()=>{choose(key);if(card)setFailed(false);}}>
        {friend?<Avatar person={friend}/>:<span className="nsf-avatar"><UsersRound size={19}/></span>}
        <span>{name}{friend?.handle&&<small> @{friend.handle}</small>}</span>
        {key===selected?<Check size={19}/>:friend?null:<small>{chat.groups}</small>}
      </button>)}
      {!matching.length&&<p>{s.failed?chat.error:!s.data?s.t.loading:targets.length?t.none:chat.emptyList}</p>}
    </div>
    <div className="moment-foot">
      <div role="status">{sent?<><Check size={15}/>{t.sent} <b>{sent}</b></>:target?<>{t.to} <b>{target.name}{target.friend?.handle&&' @'+target.friend.handle}</b></>:t.choose}</div>
      {card&&failed&&<span role="alert">{t.failed}</span>}
      <button type="button" className="nsf-action" disabled={busy||!!sent} onClick={close}>{s.t.cancel}</button>
      <button type="button" className="nsf-action moment-go" disabled={!sent&&(!target||!card||busy)}
        onClick={sent?close:send}>{sent?<Check size={16}/>:<Send size={16}/>}{sent?t.done:failed&&card?chat.retry:t.send}</button>
    </div>
  </Sheet>;
}
