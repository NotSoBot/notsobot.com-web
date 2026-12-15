// Shared from notsospace.com-web/src/friends via scripts/sync-friends.mjs.
import {useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode} from 'react';
import {ArrowLeft, ArrowDown, BellOff, Check, ChevronRight, Flag, MessageCircle, MessagesSquare,
  Search, Send, Settings2, UsersRound, X} from 'lucide-react';
import {Avatar, type Person, type Snapshot, type Social} from './Friends';
import {chatCopy, type Command, type History, type Message, type Thread} from './chat';
import {products} from './copy';
import './chat.css';

type Context = {s: Social; data: Snapshot; close?: () => void};
type Props = Context & {peer?: string; back: () => void};
type Selection = {peer: string} | {thread: string} | 'new';
type Draft = {text: string; nonce?: string};

function Icon({label, action, children}: {label:string; action:()=>void; children:ReactNode}) {
  return <button type="button" className="nsf-icon" onClick={action} title={label} aria-label={label}>{children}</button>;
}

export function Messages({s, data, peer, back, close}: Props) {
  const t = chatCopy(s.language);
  const [selection, select] = useState<Selection | null>(peer ? {peer} : null);
  const [query, search] = useState('');
  const drafts = useRef(new Map<string, Draft>());
  const container = useRef<HTMLElement>(null);
  useLayoutEffect(()=>{
    const viewport=window.visualViewport;
    const box=container.current?.closest<HTMLElement>('.nsf-dialog')??container.current;
    if(!viewport||!box) return;
    // Mobile browsers can leave the layout viewport behind the on-screen keyboard.
    const fit=()=>{
      box.style.setProperty('--msg-height', viewport.height+'px');
      box.style.setProperty('--msg-top', viewport.offsetTop+'px');
    };
    fit();
    viewport.addEventListener('resize',fit);
    viewport.addEventListener('scroll',fit);
    return ()=>{
      viewport.removeEventListener('resize',fit);
      viewport.removeEventListener('scroll',fit);
      box.style.removeProperty('--msg-height');
      box.style.removeProperty('--msg-top');
    };
  },[]);
  const threads = data.chats ?? [];
  const contacts = data.people.filter(p=>p.state==='friend');
  const chosen = selection && selection!=='new' ? selection : null;
  const active = chosen && threads.find(row=>'peer' in chosen ? row.peer===chosen.peer : row.id===chosen.thread);
  const target = chosen && 'peer' in chosen ? contacts.find(p=>p.id===chosen.peer) : undefined;
  const matches = (name:string) => name.toLowerCase().includes(query.trim().toLowerCase());
  const groups = threads.filter(row=>row.title && matches(row.title));
  const direct = contacts.map(person=>({person, row:threads.find(row=>row.peer===person.id)}))
    .filter(({person})=>matches(person.name+' '+(person.handle??'')))
    .sort((a,b)=>(b.row?.latest??0)-(a.row?.latest??0) || Number(!!b.person.online)-Number(!!a.person.online) ||
      a.person.name.localeCompare(b.person.name));

  function item(row?:Thread, person?:Person) {
    const name = person?.name ?? row!.title!;
    const owner = contacts.find(p=>p.id===row?.owner);
    const status = row?.pending ? (owner?.name??'')+' '+t.invited : person ?
      (person.online ? (person.app ? products[person.app] : s.t.online) : s.t.offline) : t.groups;
    return <button key={person?'p'+person.id:'g'+row!.id} className="msg-contact" type="button"
      aria-pressed={person ? target?.id===person.id : active?.id===row?.id}
      onClick={()=>select(person?{peer:person.id}:{thread:row!.id})}>
      {person ? <Avatar person={{...person, online:!!person.online}}/> : <span className="msg-group"><UsersRound size={20}/></span>}
      <span className="msg-name"><strong>{name}</strong><small data-live={!!person?.online}>{status}</small></span>
      {row?.muted && <BellOff size={16} aria-label={t.muted}/>}
      {row?.pending ? <ChevronRight size={18}/> : !!row?.unread && <b className="msg-unread">{row.unread}</b>}
    </button>;
  }

  const clear = () => select(null);
  const entered = (id:string) => select({thread:id});
  return <section ref={container} className="nsf msg" data-panel="messages" data-modal={!!close} data-app={s.app}>
    <h2 id={close ? 'nsf-title' : undefined} className="msg-sr">{t.inbox}</h2>
    <div className="msg-layout" data-active={!!selection}>
      <div className="msg-list">
        <div className="msg-bar">
          <Icon label={s.t.back} action={back}><ArrowLeft size={20}/></Icon>
          <h3>{t.inbox}</h3>
          {close && <Icon label={s.t.close} action={close}><X size={21}/></Icon>}
        </div>
        <label className="nsf-search"><Search size={17}/><input type="search" placeholder={t.search} aria-label={t.search}
          value={query} onChange={e=>search(e.target.value)}/></label>
        <div className="msg-scroll">
          {groups.length>0 && <><h4>{t.groups}</h4>{groups.map(row=>item(row))}</>}
          {direct.length>0 && <><h4>{t.direct}</h4>{direct.map(({row,person})=>item(row,person))}</>}
          {!direct.length&&!groups.length && <p className="nsf-empty">{query?s.t.none:t.emptyList}</p>}
        </div>
        <button type="button" className="msg-new nsf-action" onClick={()=>select('new')}><UsersRound size={18}/>{t.newGroup}</button>
      </div>
      {!selection ? <div className="msg-welcome"><MessagesSquare size={40}/><h3>{t.inbox}</h3><p>{t.welcome}</p></div> :
        selection==='new' || active?.pending ? <GroupForm key={active?.id??'new'} s={s} data={data} close={close}
          invite={active||undefined} back={clear} enter={entered}/> :
        <Conversation key={target?'p'+target.id:active?.id??'missing'} s={s} data={data} close={close} back={clear}
          target={target} row={active||undefined} drafts={drafts.current}/>}
    </div>
  </section>;
}

function GroupForm({s, data, close, invite, back, enter}: Context & {
  invite?:Thread; back:()=>void; enter:(id:string)=>void;
}) {
  const t = chatCopy(s.language);
  const [title, setTitle] = useState('');
  const [ids, setIds] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const contacts = data.people.filter(p=>p.state==='friend');
  const inviter = contacts.find(p=>p.id===invite?.owner);
  async function submit(decline=false) {
    if (busy) return;
    setBusy(true);
    try {
      const result = await s.chat.update(invite ? {action:decline?'leave':'accept',thread:invite.id} :
        {action:'create', title:title.trim(), ids});
      await s.refresh();
      if (decline) back();
      else enter(invite?.id??result.thread!);
    } catch { setFailed(true); }
    finally { setBusy(false); }
  }
  return <form className="msg-room" onSubmit={e=>{e.preventDefault();void submit();}}>
    <div className="msg-bar">
      <Icon label={s.t.back} action={back}><ArrowLeft size={20}/></Icon>
      <h3>{invite?.title??t.newGroup}</h3>
      {close&&<Icon label={s.t.close} action={close}><X size={21}/></Icon>}
    </div>
    {invite ? <div className="msg-welcome"><UsersRound size={38}/><h3>{inviter?.name} {t.invited}</h3>
      <p>{t.joinNote}</p></div> : <div className="msg-scroll msg-form">
      <input aria-label={t.title} placeholder={t.title} value={title} onChange={e=>setTitle(e.target.value)} maxLength={48} required/>
      <p>{contacts.length?t.choose:t.emptyList}</p>
      {contacts.map(p=><label key={p.id} className="msg-check"><Avatar person={p}/><strong>{p.name}</strong>
        <input type="checkbox" checked={ids.includes(p.id)} disabled={ids.length===7&&!ids.includes(p.id)}
          onChange={e=>setIds(e.target.checked?[...ids,p.id]:ids.filter(id=>id!==p.id))}/></label>)}
    </div>}
    {failed&&<p className="msg-error" role="alert">{t.error}</p>}
    <div className="msg-foot">
      {invite && <button type="button" className="nsf-action" disabled={busy} onClick={()=>void submit(true)}>{s.t.decline}</button>}
      <button type="submit" className="nsf-action primary" disabled={busy||(!invite&&(!title.trim()||!ids.length))}>
        <Check size={18}/>{invite?s.t.accept:t.create}</button>
    </div>
  </form>;
}

function day(at:number, language:string, t:ReturnType<typeof chatCopy>) {
  const date = new Date(at);
  const now = new Date();
  if (now.toDateString()===date.toDateString()) return t.today;
  now.setDate(now.getDate()-1);
  if (now.toDateString()===date.toDateString()) return t.ago;
  return date.toLocaleDateString(language, {day:'numeric', month:'short'});
}

function Conversation({s, data, close, target, row, back, drafts}: Context & {
  target?:Person; row?:Thread; back:()=>void; drafts:Map<string,Draft>;
}) {
  const t = chatCopy(s.language);
  const [thread, setThread] = useState(row?.id);
  const [view, setView] = useState<History>();
  const [busy, setBusy] = useState(false);
  const [details, setDetails] = useState(false);
  const [error, setError] = useState('');
  const [failed, setFailed] = useState(false);
  useEffect(()=>{
    if(!error) return;
    const timer=window.setTimeout(()=>setError(''),4500);
    return ()=>window.clearTimeout(timer);
  }, [error]);
  const [confirm, ask] = useState<{cmd:Command; title:string; note?:string}>();
  const [text, write] = useState(drafts.get(row?.id??'')?.text??'');
  const input = useRef<HTMLInputElement>(null);
  const messages = useRef<HTMLDivElement>(null);
  const last = useRef('');
  const reading = useRef('');
  const membership = useRef('');
  const roster = useRef<string[]>([]);
  const bottom = useRef(true);
  const [jump, setJump] = useState(false);
  const live = useRef(true);
  const [revision, reload] = useState(0);
  const name = target?.name??row?.title??t.inbox;
  const forbidden = !target&&!row;
  const refresh = s.refresh;

  useEffect(()=>{
    live.current=true;
    return ()=>{live.current=false;};
  },[]);
  useEffect(()=>{
    if (thread || !target) return;
    let cancelled=false;
    s.chat.update({action:'direct', id:target.id}).then(result=>{
      if (cancelled) return;
      setThread(result.thread);
      if (result.thread) write(drafts.get(result.thread)?.text??'');
      void refresh();
    }).catch(()=>{if(!cancelled) setFailed(true);});
    return ()=>{cancelled=true;};
  }, [target?.id, thread, s.chat, refresh, revision]);

  const read = useCallback(async ()=>{
    const id=last.current;
    if (!thread || !id || !bottom.current || details || confirm || document.hidden || !document.hasFocus() || reading.current===id) return;
    reading.current=id;
    try {
      await s.chat.update({action:'read', thread, message:id});
      if (live.current) void refresh();
    } catch {reading.current='';}
  }, [s.chat, thread, details, confirm, refresh]);

  useEffect(()=>{
    if (!thread || forbidden) return;
    let cancelled=false, loading=false;
    async function load() {
      if (document.hidden || loading) return;
      loading=true;
      try {
        let history = await s.chat.history(thread!, last.current?{after:last.current}:undefined);
        if (cancelled) return;
        const changed = membership.current!=='' && membership.current!==history.membership;
        const participants = history.members.filter(m=>!m.pending).map(m=>m.id);
        const removed = roster.current.some(id=>!participants.includes(id));
        if (changed || removed) {
          // A new membership starts with an empty transcript. A block can also hide older messages.
          setView(undefined);
          last.current=reading.current='';
          bottom.current=true;
          if (changed) {
            drafts.delete(thread!);
            write('');
            ask(undefined);
          }
          history = await s.chat.history(thread!);
          if (cancelled) return;
        }
        membership.current=history.membership;
        roster.current=history.members.filter(m=>!m.pending).map(m=>m.id);
        const next = history.messages.at(-1)?.id;
        if (next) last.current=next;
        setView(old=>{
          if (!old || changed || removed) return history;
          const now = Date.now();
          const kept = old.messages.filter(message=>now-message.at<30*86400_000);
          const ids = new Set(kept.map(message=>message.id));
          const lines = [...kept, ...history.messages.filter(message=>!ids.has(message.id))];
          const trim = bottom.current && lines.length>200;
          return {...history, more:old.more||trim, messages:trim?lines.slice(-200):lines};
        });
        setFailed(false);
        if (!bottom.current && next) setJump(true);
        if (!next) void read();
      } catch {
        if (!cancelled) {setFailed(true);setView(undefined);last.current='';}
      } finally {loading=false;}
    }
    void load();
    const timer=window.setInterval(load, 2500);
    document.addEventListener('visibilitychange',load);
    window.addEventListener('focus',load);
    return ()=>{
      cancelled=true;
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange',load);
      window.removeEventListener('focus',load);
    };
  },[thread, s.chat, revision, forbidden, read, drafts]);

  useLayoutEffect(()=>{
    const pane=messages.current;
    if (pane&&bottom.current) {
      pane.scrollTop=pane.scrollHeight;
      void read();
    }
  },[view,read]);
  async function earlier() {
    if (busy || !thread || !view?.messages.length) return;
    setBusy(true);
    try {
      const history=await s.chat.history(thread,{before:view.messages[0].id});
      const pane=messages.current;
      const height=pane?.scrollHeight??0;
      bottom.current=false;
      setView(old=>old&&old.membership===history.membership?{...old,more:history.more,messages:[...history.messages,...old.messages]}:old);
      requestAnimationFrame(()=>{if (pane) pane.scrollTop+=pane.scrollHeight-height;});
    } catch {setError(t.error);}
    finally {setBusy(false);}
  }
  async function send() {
    if (!thread || busy || !text.trim()) return;
    const nonce=drafts.get(thread)?.nonce??crypto.randomUUID();
    drafts.set(thread,{text,nonce});
    setBusy(true); setError('');
    try {
      await s.chat.update({action:'send', thread, text, nonce});
      drafts.delete(thread);
      if (!live.current) return;
      write('');bottom.current=true;setJump(false);
      reload(n=>n+1);
    } catch {setError(t.failed);}
    finally {setBusy(false);input.current?.focus({preventScroll:true});}
  }
  async function update(cmd:Command) {
    if (busy) return;
    setBusy(true); setError('');
    try {
      await s.chat.update({...cmd,thread});
      ask(undefined);
      if(cmd.action==='block'||cmd.action==='leave') {
        drafts.delete(thread!);
        back();
      } else {
        if (cmd.action==='report') setError(t.reported);
        reload(n=>n+1);
      }
      void refresh();
    } catch {ask(undefined);setError(t.error);}
    finally {setBusy(false);}
  }
  function scrollEnd() {
    const pane=messages.current;
    if (!pane) return;
    bottom.current=pane.scrollHeight-pane.scrollTop-pane.clientHeight<20;
    if (bottom.current) {setJump(false);void read();}
  }
  const byId = new Map(view?.members.map(member=>[member.id,member]));
  const people = view?.members.filter(m=>m.id!==data.me)??[];
  const ready = !forbidden && !failed && view;
  const group = !!row?.title;
  const waiting = group && !people.some(m=>!m.pending);
  const block = (person:typeof people[number])=>ask({title:t.block+' · '+person.name, note:t.blockNote, cmd:{action:'block',id:person.id}});
  function bubble(m:Message, i:number, all:Message[]) {
    const own=m.user_id===data.me;
    const author=byId.get(m.user_id);
    const date=day(m.at,s.language,t);
    const divider=i===0||day(all[i-1].at,s.language,t)!==date;
    return <div key={m.id}>
      {divider&&<div className="msg-date">{date}</div>}
      <div className="msg-line" data-self={own}>
        {!own && <Avatar person={author??{id:m.user_id,name:t.former}}/>}
        <div className="msg-bubble">
          {group&&!own&&<strong>{author?.name??t.former}</strong>}
          <span>{m.text}</span>
          <time dateTime={new Date(m.at).toISOString()}>{new Date(m.at).toLocaleTimeString(s.language,{hour:'2-digit',minute:'2-digit'})}</time>
        </div>
        {!own&&<Icon label={t.report} action={()=>ask({title:t.report,note:t.reportNote,cmd:{action:'report',message:m.id}})}>
          <Flag size={15}/></Icon>}
      </div>
    </div>;
  }
  return <div className="msg-room">
    <div className="msg-bar">
      <Icon label={s.t.back} action={()=>{if(confirm)ask(undefined);else if(details)setDetails(false);else back();}}><ArrowLeft size={20}/></Icon>
      {target?<Avatar person={{...target,online:!!target.online}}/>:<span className="msg-group"><UsersRound size={20}/></span>}
      <div className="msg-name"><strong>{name}</strong><small data-live={!!target?.online}>
        {target ? target.online ? s.t.online : s.t.offline : t.groups+' · '+(view?.members.filter(m=>!m.pending).length??0)}
      </small></div>
      <Icon label={t.details} action={()=>{setDetails(!details);ask(undefined);setError('');}}>
        {details?<MessageCircle size={20}/>:<Settings2 size={20}/>}</Icon>
      {close&&<Icon label={s.t.close} action={close}><X size={21}/></Icon>}
    </div>
    {!ready ? <div className="msg-welcome"><p>{failed||forbidden?t.unavailable:s.t.loading}</p>
      {failed&&!forbidden&&<button className="nsf-action" onClick={()=>reload(n=>n+1)}>{t.retry}</button>}</div> :
    confirm ? <div className="msg-welcome"><h3>{confirm.title}</h3><p>{confirm.note}</p>
      <div className="msg-pair"><button className="nsf-action" onClick={()=>ask(undefined)}>{s.t.cancel}</button>
        <button className="nsf-action primary" disabled={busy} onClick={()=>void update(confirm.cmd)}>{t.confirm}</button></div></div> :
    details ? <div className="msg-scroll msg-form">
      <label className="msg-check">{t.mute}<input type="checkbox" checked={ready.muted} disabled={busy}
        onChange={e=>void update({action:'mute',muted:e.target.checked})}/></label>
      <h4>{t.members}</h4>
      {people.map(m=><div key={m.id} className="msg-check"><Avatar person={m}/>
        <span className="msg-name"><strong>{m.name}</strong>{m.pending&&<small>{t.pending}</small>}</span>
        {ready.owner ? <button className="nsf-action" onClick={()=>ask({title:s.t.remove+' · '+m.name,cmd:{action:'remove',id:m.id}})}>{s.t.confirm}</button>
          : <button className="nsf-action" onClick={()=>block(m)}>{t.block}</button>}
      </div>)}
      {ready.owner&&ready.members.length<8&&<><h4>{t.add}</h4>
        {data.people.filter(p=>p.state==='friend'&&!byId.has(p.id)).map(p=><div className="msg-check" key={p.id}>
          <strong>{p.name}</strong><button disabled={busy} className="nsf-action"
            onClick={()=>void update({action:'invite',id:p.id})}>{s.t.invite}</button></div>)}</>}
      {group&&<button type="button" className="nsf-action msg-danger"
        onClick={()=>ask({title:ready.owner?t.end:t.leave,note:ready.owner?t.endNote:undefined,cmd:{action:'leave'}})}>
        {ready.owner?t.end:t.leave}</button>}
      <p>{t.note}</p>
    </div> :
    <>
      <div className="msg-scroll msg-log" ref={messages} onScroll={scrollEnd} role="log" aria-label={name}>
        {ready.more&&<button type="button" className="nsf-action msg-older" disabled={busy} onClick={earlier}>{t.older}</button>}
        {ready.messages.length ? ready.messages.map(bubble) :
          <div className="msg-welcome"><MessageCircle size={34}/><h3>{waiting?t.waiting:t.empty}</h3><p>{t.note}</p></div>}
      </div>
      {jump&&<button className="msg-jump nsf-action" onClick={()=>{if(messages.current) messages.current.scrollTop=messages.current.scrollHeight;scrollEnd();}}>
        <ArrowDown size={16}/>{t.newMessages}</button>}
      <form className="msg-foot" onSubmit={e=>{e.preventDefault();void send();}}>
        <input ref={input} type="text" aria-label={t.message+' · '+name} placeholder={t.placeholder} autoComplete="off"
          readOnly={busy} maxLength={200} value={text} onChange={e=>{write(e.target.value);setError('');
            if(thread) drafts.set(thread,{text:e.target.value});}}/>
        <button type="submit" aria-label={t.send} className="nsf-action primary" disabled={busy||!text.trim()||waiting}><Send size={19}/></button>
      </form>
    </>}
    {error&&<p className="msg-error" role="status">{error}</p>}
  </div>;
}
