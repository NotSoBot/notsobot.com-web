// Shared from notsospace.com-web/src/friends via scripts/sync-friends.mjs.
import {useEffect, useId, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {ArrowUpRight, Check, ChevronRight, Clock3, Fish, Gamepad2, Search, Send, X} from 'lucide-react';
import {Avatar, gameUrl, ShareLink, SocialDialog, type Social} from './Friends';
import {chatCopy, type GameChoice, type History, type Message, type PlayChoices, type PlayInvite, type Reply} from './chat';
import './play.css';

const en={
  together:'Play together', again:'Play again', fish:'Fish together', invitation:'Game invite',
  current:'Current room', room:'New locked room', server:'Public fishing server', search:'Search games',
  send:'Send invite', group:'Invite group', accepted:'Accepted', declined:'Declined', pending:'Pending',
  expired:'Invite expired', cancelled:'Invite withdrawn', withdraw:'Withdraw', view:'View invite',
  minutes:'min left', noGames:'No games available. Check your visibility and game access.',
  failed:'Couldn’t send. Check the room and try again.', gone:'This room is full or unavailable.',
  note:'Invites last 5 minutes. Seats are first come, first served.', live:'Join my room',
  handoff:'Open in a new tab with the same account. Accepting alone won’t switch games.',
};
const es:typeof en={
  together:'Jugar juntos',again:'Volver a jugar',fish:'Pescar juntos',invitation:'Invitación a jugar',
  current:'Sala actual',room:'Nueva sala con clave',server:'Servidor público de pesca',search:'Buscar juegos',
  send:'Enviar invitación',group:'Invitar al grupo',accepted:'Aceptada',declined:'Rechazada',pending:'Pendiente',
  expired:'Invitación caducada',cancelled:'Invitación retirada',withdraw:'Retirar',view:'Ver invitación',
  minutes:'min restantes',noGames:'No hay juegos disponibles. Revisa tu visibilidad y acceso.',
  failed:'No se pudo enviar. Revisa la sala e inténtalo de nuevo.',gone:'La sala está llena o no está disponible.',
  note:'La invitación dura 5 minutos. No se reservan plazas.',live:'Únete a mi sala',
  handoff:'Abre el juego en otra pestaña con la misma cuenta. Aceptar no cambia tu partida.',
};
const pt:typeof en={
  together:'Jogar juntos',again:'Jogar de novo',fish:'Pescar juntos',invitation:'Convite para jogar',
  current:'Sala atual',room:'Nova sala com senha',server:'Servidor público de pesca',search:'Buscar jogos',
  send:'Enviar convite',group:'Convidar grupo',accepted:'Aceito',declined:'Recusado',pending:'Pendente',
  expired:'Convite expirado',cancelled:'Convite retirado',withdraw:'Retirar',view:'Ver convite',
  minutes:'min restantes',noGames:'Nenhum jogo disponível. Confira sua visibilidade e acesso.',
  failed:'Não foi possível enviar. Confira a sala e tente de novo.',gone:'Sala cheia ou indisponível.',
  note:'O convite dura 5 minutos. As vagas são por ordem de chegada.',live:'Entre na minha sala',
  handoff:'Abra em outra aba com a mesma conta. Aceitar não troca seu jogo.',
};
export const playText=(language:string)=>language==='es'?es:language==='pt'?pt:en;
export type PlayPanel={game?:string}|{message:string};
type Props={s:Social; view:History; name:string; close:()=>void; changed:(id?:string)=>void};

function useMinutes(until:number) {
  const [now,setNow]=useState(Date.now);
  useEffect(()=>{
    const left=until-Date.now();
    if(left<=0){if(now<until)setNow(Date.now());return;}
    const timer=window.setTimeout(()=>setNow(Date.now()),(left-1)%60000+1);
    return ()=>window.clearTimeout(timer);
  },[now,until]);
  return Math.max(0,Math.ceil((until-now)/60000));
}

function Emblem({game}:{game:string}) {
  const Icon=game==='fishing'?Fish:Gamepad2;
  return <span className="play-emblem"><Icon size={24}/></span>;
}

export function InviteCard({s,play,show}:{s:Social;play:PlayInvite;show:()=>void}) {
  const t=playText(s.language);
  const left=useMinutes(play.until);
  const replies=Object.values(play.answers);
  const count=(reply:Reply)=>replies.filter(v=>v===reply).length;
  const status=play.cancelled?t.cancelled:!left?t.expired:null;
  return <button type="button" className="play-card" onClick={show} aria-haspopup="dialog">
    <span className="play-heading"><Emblem game={play.game}/>
      <span><small>{play.live?t.live:t.invitation}</small><b>{play.name}</b></span>
      <ChevronRight size={18}/>
    </span>
    <span className="play-totals">{(['accepted','pending','declined'] as const).map(key=>
      <span key={key} data-reply={key}><b>{count(key)}</b> {t[key]}</span>)}</span>
    <span className="play-link">{status??t.view}{!status&&<small><Clock3 size={14}/>{left} {t.minutes}</small>}</span>
  </button>;
}

function Picker({s,view,name,game,changed}:Props & {game?:string}) {
  const t=playText(s.language);
  const [choices,setChoices]=useState<PlayChoices>();
  const [selected,select]=useState<GameChoice>();
  const [query,search]=useState('');
  const [busy,setBusy]=useState(false);
  const [loadFailed,setLoadFailed]=useState(false);
  const [sendFailed,setSendFailed]=useState(false);
  const [attempt,retry]=useState(0);
  const nonces=useRef(new Map<string,string>());
  const inFlight=useRef(false);
  const mounted=useRef(false);
  useEffect(()=>{mounted.current=true;return ()=>{mounted.current=false;};},[]);
  useEffect(()=>{
    const controller=new AbortController();
    const signal=controller.signal;
    setLoadFailed(false);
    s.chat.games(signal).then(options=>{
      if(signal.aborted)return;
      setChoices(options);
      const current=options.current??undefined;
      const fresh=options.games.find(c=>c.game===game);
      const useCurrent=current?.game===game&&(game==='fishing'||!fresh);
      select(!game||useCurrent?current:fresh);
    }).catch(()=>{if(!signal.aborted)setLoadFailed(true);});
    return ()=>controller.abort();
  },[s.chat,game,attempt]);
  const options=choices?[...(choices.current?[choices.current]:[]),...choices.games]:[];
  const list=options.filter(choice=>choice.name.toLowerCase().includes(query.trim().toLowerCase()));
  if(game)list.sort((a,b)=>Number(b.game===game)-Number(a.game===game));
  const description=(choice:GameChoice)=>choice.version?t.current:choice.game==='fishing'?t.server:t.room;
  async function send(){
    if(!selected||inFlight.current)return;
    inFlight.current=true;
    setBusy(true);setSendFailed(false);
    const key=selected.version??selected.game;
    const nonce=nonces.current.get(key)??crypto.randomUUID();
    nonces.current.set(key,nonce);
    try {
      const result=await s.chat.update({action:'invite_game',thread:view.id,membership:view.membership,
        game:selected.game,version:selected.version,nonce});
      if (!result.id) throw Error('Missing invitation');
      if(mounted.current)changed(result.id);
    } catch {if(mounted.current)setSendFailed(true);}
    finally {inFlight.current=false;if(mounted.current)setBusy(false);}
  }
  const bodyState=busy?'sending':sendFailed?'send-error':!choices?(loadFailed?'load-error':'loading'):'ready';
  return <div className="play-body" data-state={bodyState}>
    <div className="play-target"><Send size={16}/><b>{name}</b></div>
    <label className="nsf-search"><Search size={17}/><input type="search" aria-label={t.search} placeholder={t.search}
      value={query} onChange={event=>{search(event.target.value);select(undefined);setSendFailed(false);}}/></label>
    <div className="play-list">
      {!choices?loadFailed?<button className="nsf-action" onClick={()=>retry(v=>v+1)}>{s.t.retry}</button>:
        <p role="status">{s.t.loading}</p>:!options.length?<p>{t.noGames}</p>:!list.length?<p>{s.t.none}</p>:
        list.map(choice=><button type="button" key={choice.version??choice.game} aria-pressed={selected===choice}
          disabled={busy} onClick={()=>{select(choice);setSendFailed(false);}}>
          <Emblem game={choice.game}/><span><b>{choice.name}</b><small>{description(choice)}</small></span>
          {selected===choice&&<Check size={20}/>}
        </button>)}
    </div>
    <div className="play-foot">
      <p role={sendFailed?'alert':'status'}>{sendFailed?t.failed:t.note}</p>
      <button type="button" className="nsf-action primary" disabled={busy||!selected} onClick={send}>
        <Send size={17}/><span>{view.title?t.group:t.send}{selected&&' · '+selected.name}</span>
      </button>
    </div>
  </div>;
}

function Responses({s,view,changed,close,message,play}:Props & {message:Message;play:PlayInvite}) {
  const t=playText(s.language);
  const left=useMinutes(play.until);
  const me=s.data!.me;
  const own=message.user_id===me;
  const [busy,setBusy]=useState(false);
  const [openState,setOpenState]=useState<'idle'|'loading'|'ready'|'error'>('idle');
  const [actionFailed,setActionFailed]=useState(false);
  const [url,setUrl]=useState('');
  const [attempt,retry]=useState(0);
  const inFlight=useRef(false);
  const mounted=useRef(false);
  useEffect(()=>{mounted.current=true;return ()=>{mounted.current=false;};},[]);
  const status=play.cancelled?t.cancelled:!left?t.expired:'';
  const pending=play.answers[me]==='pending';
  const open=!status&&(own?!play.live:play.answers[me]==='accepted');
  const members=view.members.filter(person=>play.answers[person.id]);
  useEffect(()=>{
    if(!open){setOpenState('idle');return;}
    let active=true;
    setOpenState('loading');
    s.chat.update({action:'open_game',thread:view.id,message:message.id}).then(result=>{
      if(!active)return;
      if(result.code&&result.game===play.game){setUrl(gameUrl(result.game,result.code,s.language));setOpenState('ready');}
      else if(s.mock)setOpenState('ready');
      else setOpenState('error');
    }).catch(()=>{if(active)setOpenState('error');});
    return ()=>{active=false;};
  },[open,attempt,view.id,message.id,play.game,s.chat,s.language,s.mock]);
  async function respond(reply?:Exclude<Reply,'pending'>) {
    if(inFlight.current)return;
    inFlight.current=true;
    setBusy(true);setActionFailed(false);
    try {
      await s.chat.update({action:reply?'answer_game':'cancel_game',reply,thread:view.id,message:message.id});
      if(mounted.current)changed();
    } catch {if(mounted.current)setActionFailed(true);}
    finally {inFlight.current=false;if(mounted.current)setBusy(false);}
  }
  const failed=openState==='error'||actionFailed;
  const bodyState=busy?'busy':status?'closed':openState==='loading'?'opening':failed?'error':'ready';
  return <div className="play-body" data-state={bodyState}>
    <div className="play-heading"><Emblem game={play.game}/><span>
      <b>{play.name}</b><small>{play.live?t.current:play.game==='fishing'?t.server:t.room}</small>
    </span>{!status&&<small><Clock3 size={14}/>{left} {t.minutes}</small>}</div>
    <div className="play-list">
      {members.map(person=><div key={person.id} className="play-person">
        <Avatar person={person}/><b>{person.id===me?chatCopy(s.language).you:person.name}</b>
        <span data-reply={play.answers[person.id]}>{t[play.answers[person.id]]}</span>
      </div>)}
    </div>
    <div className="play-foot">
      <p role={failed?'alert':'status'}>{status||(actionFailed?t.failed:openState==='error'?t.gone:openState==='loading'?s.t.loading:open?t.handoff:t.note)}</p>
      <div className="play-buttons">
        {status||(!own&&!pending&&!open)?<button className="nsf-action" onClick={close}>{s.t.close}</button>:<>
          {own&&<button className="nsf-action" disabled={busy} onClick={()=>respond()}>{t.withdraw}</button>}
          {pending&&<>
            <button className="nsf-action" disabled={busy} onClick={()=>respond('declined')}>{s.t.decline}</button>
            <button className="nsf-action primary" disabled={busy} onClick={()=>respond('accepted')}>{s.t.accept}</button>
          </>}
          {open&&!own&&<button className="nsf-action" onClick={close}>{s.t.close}</button>}
          {open&&(url?<ShareLink s={s} url={url}>{s.t.open}<ArrowUpRight size={16}/></ShareLink>:
            <button type="button" disabled={openState!=='error'} aria-busy={openState==='loading'} className="nsf-action primary" onClick={()=>retry(n=>n+1)}>
              {openState==='error'?s.t.retry:openState==='loading'?s.t.loading:s.t.open}<ArrowUpRight size={16}/></button>)}
        </>}
      </div>
    </div>
  </div>;
}

export function PlayTogether({panel,...props}:Props & {panel:PlayPanel}) {
  const id=useId();
  const {view,s,close}=props;
  const t=playText(s.language);
  const item='message' in panel?view.messages.find(m=>m.id===panel.message):undefined;
  const title='message' in panel?t.invitation:panel.game==='fishing'?t.fish:panel.game?t.again:t.together;
  const missingId='message' in panel && !item?.play ? panel.message : undefined;
  const [attempt,retry]=useState(0);
  const [timedOut,setTimedOut]=useState(false);
  useEffect(()=>{
    setTimedOut(false);
    if(!missingId)return;
    const timer=window.setTimeout(()=>setTimedOut(true),6000);
    return ()=>window.clearTimeout(timer);
  },[missingId,attempt]);
  return createPortal(<SocialDialog titleId={id} close={close} className="play-dialog">
    <div className="nsf play-sheet" data-modal="true" data-app={s.app}>
      <div className="play-bar"><h2 id={id}>{title}</h2>
        <button type="button" className="nsf-icon" aria-label={s.t.close} onClick={close}><X size={21}/></button>
      </div>
      {'message' in panel?item?.play?<Responses {...props} message={item} play={item.play}/>:timedOut?
        <div role="alert" className="nsf-empty"><p>{s.t.error}</p><button type="button" className="nsf-action" onClick={()=>{retry(n=>n+1);props.changed();}}>{s.t.retry}</button></div>:
        <p role="status">{s.t.loading}</p>:
        <Picker {...props} game={panel.game}/>}
    </div>
  </SocialDialog>,document.body);
}
