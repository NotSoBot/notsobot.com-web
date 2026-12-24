// Shared from notsospace.com-web/src/friends via scripts/sync-friends.mjs.
import {socialCopy} from './socialCopy';
import {useEffect, useId, useRef, useState, type ReactNode, type RefObject} from 'react';
import {createPortal} from 'react-dom';
import {Award, BookOpen, Check, ChevronRight, Flame, Gamepad2, Handshake, Heart, Search, Send, Share2, Sparkles, Swords, Trophy, UsersRound, Waves, X} from 'lucide-react';
import {Avatar, SocialDialog, useSocial, type Person, type Social} from './Friends';
import {useShowProfile} from './FriendProfile';
import {chatCopy, type CatchMoment, type MatchMoment, type Message, type Moment, type MomentReference, type SpeciesArt} from './chat';
import {momentCopy, trait} from './momentCopy';
import './moments.css';
import {playText} from './PlayTogether';

// A lightweight illustration using the catalog palette and markings, including outside the game.
function FishArt({card:c}:{card:SpeciesArt}) {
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
function specialSilhouette(c:SpeciesArt) {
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

function MatchCard({card,language}:{card:MatchMoment;language:string}) {
  const t=momentCopy(language);
  const Mark=card.outcome==='win'?Trophy:card.outcome==='tie'?Handshake:Swords;
  const seconds=(ms:number)=>(ms/1000).toLocaleString(language,{maximumFractionDigits:3})+' s';
  const best=card.previous_score!==undefined;
  const streak=card.outcome==='win'&&card.streak&&card.streak>=2?card.streak:null;
  return <span className="moment-card moment-match" data-outcome={card.outcome}>
    <span className="moment-brand"><b><Gamepad2 size={17}/>NotSoGames</b>
      {streak&&<span className="moment-run"><Flame size={15}/>{t.streak} · {streak}</span>}
    </span>
    <span className="moment-result">
      <span aria-hidden className="moment-emblem"><Mark size={34} strokeWidth={1.8}/></span>
      <span><b className={card.tournament?'moment-champion':undefined}>{card.tournament?t.champion:t[card.outcome]}</b>{card.name}</span>
    </span>
    <span className="moment-stats">
      {card.score!==null&&<span>{best?t.record:t.score}<b>{card.score.toLocaleString(language)}</b>
        {best&&<small>{t.before} {card.previous_score!.toLocaleString(language)}</small>}</span>}
      {card.place!==null&&<span>{t.place}<b>{card.place}{card.score!==null&&' / '+card.players}</b></span>}
      {(card.place===null||card.score===null)&&<span>{t.players}<b>{card.players}</b></span>}
      {card.time_ms!=null&&card.previous_ms!=null&&<span className="moment-fastest">{t.fastest}
        <b>{seconds(card.time_ms)}</b><small>{t.before} {seconds(card.previous_ms)}</small></span>}
    </span>
  </span>;
}

function Card({card:c,language}:{card:Moment; language:string}) {
  const t=momentCopy(language);
  if(c.kind==='rivalry'){
    const copy=socialCopy(language);
    return <span className="moment-card moment-match" data-outcome="tie">
      <span className="moment-brand"><b><Gamepad2 size={17}/>NotSoGames</b>
        <span className="moment-run"><Flame size={15}/>{copy.best} · {c.longest}</span>
      </span>
      <span className="moment-result">
        <span aria-hidden className="moment-emblem"><Swords size={34} strokeWidth={1.8}/></span>
        <span><b className="moment-champion">{copy.record}</b>{c.overall?copy.rivalry:c.name}</span>
      </span>
      <span className="moment-stats"><span>{copy.wins}<b>{c.wins}</b></span>
        <span>{copy.losses}<b>{c.losses}</b></span><span>{copy.draws}<b>{c.draws}</b></span></span>
    </span>;
  }
  if(c.kind==='match')return <MatchCard card={c} language={language}/>;
  const brand=<b><Waves size={16}/>NotSoFish</b>;
  if(c.kind==='skill') {
    const name=c.names[language]??c.names.en, title=c.titles[language]??c.titles.en;
    const position=(c.icon%10)*100/9+'% '+Math.floor(c.icon/10)*100/6+'%';
    return <span className="moment-card moment-skill">
      <span className="moment-brand">{brand}<span><Award size={15}/>{c.level===99?t.master:t.skillTitle}</span></span>
      <span className="moment-fish moment-medal" aria-hidden><i style={{backgroundPosition:position}}/></span>
      <span className="moment-caption"><b>{title}</b></span>
      <span className="moment-stats"><span>{t.skill}<b>{name}</b></span><span>{t.level}<b>{c.level}</b></span></span>
    </span>;
  }
  const entry=c.kind==='discovery'||c.first_entry;
  const rare=entry&&['rare','epic','mythic'].includes(c.rarity);
  const label=rare?t.discovery:t.first;
  const format=new Intl.NumberFormat(language,{maximumFractionDigits:3});
  return <span className={'moment-card'+(rare?' moment-rare':'')+(c.kind==='discovery'?' moment-entry':'')}>
    <span className="moment-brand">{brand}
      {c.kind==='discovery'?<span>{rare?<Sparkles size={14}/>:<BookOpen size={14}/>}{label}</span>:
        c.record&&<span><Trophy size={13}/>{t.best}</span>}
    </span>
    <FishArt card={c}/>
    <span className="moment-caption"><b>{c.name}</b><span>{c.kind==='discovery'?'Fishdex':trait(t,c.rarity)}</span></span>
    {c.kind==='discovery'?<span className="moment-stats">
      <span>{t.rarity}<b>{trait(t,c.rarity)}</b></span>
      <span>{t.discovered}<b>{new Date(c.day+'T00:00:00Z').toLocaleDateString(language,{dateStyle:'medium',timeZone:'UTC'})}</b></span>
    </span>:<>
      {(entry||c.rare_pattern)&&<span className="moment-awards">
        {entry&&<span><BookOpen size={13}/>{label}</span>}
        {c.rare_pattern&&<span><Sparkles size={13}/>{t.pattern} · {c.rare_pattern}</span>}
      </span>}
      <span className="moment-stats">
        <span>{t.weight}<b>{c.grams>=1000?format.format(c.grams/1000)+' kg':format.format(c.grams)+' g'}</b></span>
        <span>{t.length}<b>{format.format(c.estimated_mm/10)} cm</b></span>
      </span>
    </>}
  </span>;
}

function Sheet({s,title,close,detail=false,state,children,pickerRef}:{
  s:Social; title:string; close:()=>void; detail?:boolean; state?:string; children:ReactNode; pickerRef?:RefObject<HTMLDivElement|null>;
}) {
  const id=useId();
  return createPortal(<SocialDialog titleId={id} close={close}
    className={'nsf-moment-dialog'+(detail?' moment-detail':'')}>
    <div className="nsf nsf-moment" data-modal="true" data-app={s.app} data-state={state} ref={pickerRef}
      data-pad-trap={pickerRef?'':undefined} onKeyDownCapture={pickerRef?e=>{
        if(!e.key.startsWith('Arrow')||e.target instanceof HTMLInputElement&&['ArrowLeft','ArrowRight'].includes(e.key))return;
        const buttons=Array.from(e.currentTarget.querySelectorAll<HTMLElement>('button:enabled,input:enabled'));
        const step=e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:1;
        const next=buttons[buttons.indexOf(e.target as HTMLElement)+step];
        if(next){e.preventDefault();next.focus();}
      }:undefined}>
      <div className="moment-head"><h2 id={id}>{title}</h2>
        <button type="button" data-modal-close data-pad-start className="nsf-icon" aria-label={s.t.close} onClick={close}><X size={21}/></button>
      </div>
      {children}
    </div>
  </SocialDialog>,document.body);
}

export function MomentMessage({s,card,hearts,own,sender,busy,heart,play}:{
  s:Social; card:Moment; hearts:Message['hearts']; own:boolean; sender?:Person; busy:boolean; heart:()=>void; play:()=>void;
}) {
  const [open,setOpen]=useState(false);
  const profile=useShowProfile();
  const t=momentCopy(s.language);
  const title=card.kind==='rivalry'?socialCopy(s.language).record:card.kind==='match'?t.matchTitle:card.kind==='skill'?t.skillTitle:card.kind==='discovery'?t.dexTitle:t.details;
  const like=card.kind?t.like:t.heart;
  const game=card.kind==='rivalry'||card.kind==='match'?card.game:'fishing';
  const copy=playText(s.language);
  const label=game==='fishing'?copy.fish:copy.again;
  const incoming=sender?.offer&&!sender.offer.sent&&sender.offer.game===game&&sender.offer.until>Date.now();
  const action=sender?.online&&sender.game===game&&!sender.join_request&&
    (incoming||sender.join?.game===game?s.t.join:sender.ask?.game===game?s.t.ask:null);
  const likes=<><Heart aria-hidden size={17} fill={hearts?.mine?'currentColor':'none'}/>{hearts?.count??0}</>;
  return <>
    <button type="button" className="moment-open" title={title} aria-haspopup="dialog" onClick={()=>setOpen(true)}>
      <Card card={card} language={s.language}/>
    </button>
    {own?<span className="moment-heart" aria-label={like}>{likes}</span>:
      <button type="button" className="moment-heart" aria-label={like+' · '+(hearts?.count??0)} title={like} aria-pressed={!!hearts?.mine}
        disabled={busy} onClick={heart}>{likes}</button>}
    <button type="button" className="play-again" onClick={play} aria-haspopup="dialog">{label}</button>
    {open&&<Sheet s={s} title={title} close={()=>setOpen(false)} detail>
      <Card card={card} language={s.language}/>
      {(!card.kind||card.kind==='catch')&&<div className="moment-traits">
        <span>{t.grade}<b>{trait(t,card.grade)}</b></span>
        <span>{t.variant}<b>{trait(t,card.variant)}</b></span>
      </div>}
      <button type="button" className="nsf-action play-rematch" onClick={()=>{setOpen(false);play();}}>
        <Gamepad2 size={17}/>{label}</button>
      {action&&sender&&profile&&<button type="button" className="nsf-action moment-go"
        onClick={()=>{setOpen(false);profile(sender.id);}}>
        <span>{sender.name}</span>{action}<ChevronRight size={16}/>
      </button>}
    </Sheet>}
  </>;
}

type Source = {kind:'catch'; catch_id:string} | MomentReference;
export function ShareCatch({catchId,demoCatch}:{catchId:string;demoCatch?:CatchMoment}) {
  return <ShareMoment source={{kind:'catch',catch_id:catchId}} demo={demoCatch}
    className="grid size-11 shrink-0 place-items-center text-[#246c5b]"/>;
}

export function ShareMoment({source,demo,className,label,pickerRef}:{
  source:Source;demo?:Moment;className:string;label?:ReactNode;pickerRef?:RefObject<HTMLDivElement|null>;
}) {
  const s=useSocial();
  const [open,setOpen]=useState(false);
  if(!s||(!s.mock&&source.kind==='catch'&&!/^\d{1,19}$/.test(source.catch_id)))return null;
  const t=momentCopy(s.language);
  const title=source.kind==='rivalry'?socialCopy(s.language).share:source.kind==='match'?t.shareMatch:source.kind==='discovery'?t.shareDiscovery:source.kind==='skill'?t.shareSkill:t.share;
  return <>
    <button type="button" className={className} title={title} data-share={source.kind}
      aria-label={title} aria-haspopup="dialog" onClick={()=>setOpen(true)}><Share2 size={19}/>{label}</button>
    {open&&<Picker key={JSON.stringify(source)} pickerRef={pickerRef} s={s} source={source} title={title}
      demo={s.mock?demo:undefined} close={()=>setOpen(false)}/>}
  </>;
}

function Picker({s,source,title,demo,close,pickerRef}:{
  s:Social;source:Source;title:string;demo?:Moment;close:()=>void;pickerRef?:RefObject<HTMLDivElement|null>;
}) {
  const t=momentCopy(s.language), chat=chatCopy(s.language);
  const [card,setCard]=useState<Moment>();
  // The game redraws frequently. Keep the reference stable for this open preview.
  const [request]=useState(()=>source.kind==='catch'?{catch_id:source.catch_id}:{reference:source});
  const [fixture]=useState(demo);
  const isCatch=source.kind==='catch';
  const [attempt,retry]=useState(0);
  const [loadFailed,setLoadFailed]=useState(false);
  const [sendFailed,setSendFailed]=useState(false);
  const [busy,setBusy]=useState(false);
  const [sent,setSent]=useState('');
  const [search,filter]=useState('');
  const [selected,choose]=useState('');
  const nonces=useRef(new Map<string,string>());
  const sending=useRef(false);
  const mounted=useRef(false);
  useEffect(()=>{mounted.current=true;return ()=>{mounted.current=false;};},[]);
  useEffect(()=>{
    let active=true;
    setLoadFailed(false);
    s.chat.update({action:isCatch?'preview_catch':'preview_moment',...request},fixture).then(result=>{
      const preview=result.catch??result.moment;
      if(active&&preview)setCard(preview);
      else if(active)setLoadFailed(true);
    }).catch(()=>{if(active)setLoadFailed(true);});
    return ()=>{active=false;};
  },[s.chat,isCatch,request,attempt,fixture]);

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
    setBusy(true);setSendFailed(false);
    try {
      const nonce=nonces.current.get(target.key)??crypto.randomUUID();
      nonces.current.set(target.key,nonce);
      const thread=target.friend?(await s.chat.update({action:'direct',id:target.id})).thread:target.id;
      if(!thread)throw Error();
      await s.chat.update({action:isCatch?'share_catch':'share_moment',thread,...request,nonce},fixture);
      if(!mounted.current)return;
      setSent(target.name);
      s.refresh();
    }catch{if(mounted.current)setSendFailed(true);}
    finally{sending.current=false;if(mounted.current)setBusy(false);}
  }

  const sheetState=sent?'sent':busy?'sending':sendFailed?'send-error':loadFailed?'load-error':card?'ready':'loading';
  return <Sheet s={s} pickerRef={pickerRef} title={title} state={sheetState} close={()=>{if(!sending.current)close();}}>
    {card?<Card card={card} language={s.language}/>:<div className="moment-wait" role="status">
      {loadFailed?<>{isCatch?t.error:t.unavailable}<button type="button" className="nsf-action" onClick={()=>retry(n=>n+1)}>{chat.retry}</button></>:isCatch?t.loading:t.check}
    </div>}
    <label className="nsf-search"><Search size={17}/>
      <input value={search} disabled={busy||!!sent} aria-label={t.search} placeholder={t.search}
        onChange={e=>filter(e.target.value)}/>
    </label>
    <div className="moment-list">
      {matching.map(({friend,name,key})=><button type="button" key={key} disabled={busy||!!sent} aria-pressed={key===selected}
        onClick={()=>{choose(key);setSendFailed(false);}}>
        {friend?<Avatar person={friend}/>:<span className="nsf-avatar"><UsersRound size={19}/></span>}
        <span>{name}{friend?.handle&&<small> @{friend.handle}</small>}</span>
        {key===selected?<Check size={19}/>:friend?null:<small>{chat.groups}</small>}
      </button>)}
      {!matching.length&&<p>{s.failed?chat.error:!s.data?s.t.loading:targets.length?t.none:chat.emptyList}</p>}
    </div>
    <div className="moment-foot">
      <div role="status">{sent?<><Check size={15}/>{t.sent} <b>{sent}</b></>:target?<>{t.to} <b>{target.name}{target.friend?.handle&&' @'+target.friend.handle}</b></>:t.choose}</div>
      {card&&sendFailed&&<span role="alert">{isCatch?t.failed:t.sendFailed}</span>}
      <button type="button" className="nsf-action" disabled={busy||!!sent} onClick={close}>{s.t.cancel}</button>
      <button type="button" className="nsf-action moment-go" disabled={!sent&&(!target||!card||busy)}
        onClick={sent?close:send}>{sent?<Check size={16}/>:<Send size={16}/>}{sent?t.done:sendFailed&&card?chat.retry:t.send}</button>
    </div>
  </Sheet>;
}
