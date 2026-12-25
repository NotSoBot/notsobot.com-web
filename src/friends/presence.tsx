// Shared from notsospace.com-web/src/friends via scripts/sync-friends.mjs.
import {useEffect, useRef, useState, type ReactNode} from 'react';
import {Check, ChevronDown, X} from 'lucide-react';
import type {Person, Snapshot, Social} from './Friends';
import {notificationCopy} from './notifications';

export const IDLE_SECONDS=300;
const options = ['online','idle','dnd','invisible'] as const;
export type Status = typeof options[number];
export type PresenceSettings = {manual_idle?: boolean; custom_status?: string};
const en = {
  my:'My status', edit:'Set your status', idle:'Idle', auto:'Idle (automatic)',
  onlineHint:'Switch to Idle after 5 minutes of inactivity.',
  idleHint:'Stay idle until you change your status.',
  dndHint:'Silence sounds and pop-ups on all five sites.',
  invisibleHint:'Appear offline and hide your game and status.',
  custom:'Custom status', prompt:'What are you up to?', clear:'Clear text', save:'Save',
  friends:'Only friends can see your status.', hidden:'Hidden while invisible.',
  error:'Couldn’t save your status. Try again.',
};
const es: typeof en = {
  my:'Mi estado', edit:'Cambiar estado', idle:'Ausente', auto:'Ausente (automático)',
  onlineHint:'Pasas a ausente tras 5 minutos de inactividad.',
  idleHint:'Sigues ausente hasta que lo cambies.',
  dndHint:'Silencia sonidos y avisos en los cinco sitios.',
  invisibleHint:'Apareces sin conexión. Se ocultan tu juego y estado.',
  custom:'Estado personalizado', prompt:'¿Qué estás haciendo?', clear:'Borrar texto', save:'Guardar',
  friends:'Solo tus amigos ven tu estado.', hidden:'Oculto en modo invisible.',
  error:'No se pudo guardar tu estado. Inténtalo de nuevo.',
};
const pt: typeof en = {
  my:'Meu status', edit:'Alterar status', idle:'Ausente', auto:'Ausente (automático)',
  onlineHint:'Muda para ausente após 5 minutos sem atividade.',
  idleHint:'Permaneça ausente até mudar seu status.',
  dndHint:'Silencia sons e avisos nos cinco sites.',
  invisibleHint:'Apareça offline e oculte seu jogo e status.',
  custom:'Status personalizado', prompt:'O que você está fazendo?', clear:'Limpar texto', save:'Salvar',
  friends:'Só seus amigos veem seu status.', hidden:'Oculto no modo invisível.',
  error:'Não foi possível salvar o status. Tente novamente.',
};
const copy = (lang:string) => lang==='es' ? es : lang==='pt' ? pt : en;

function statusLabel(s:Social, status:Status) {
  if (status==='idle') return copy(s.language).idle;
  if (status==='dnd') return notificationCopy(s.language).quiet;
  return status==='invisible' ? s.t.hidden : s.t.online;
}

export function friendStatus(s:Social, person:Person, activity?:string) {
  if (!person.online) return s.t.offline;
  const mode=person.status??'online';
  const label=statusLabel(s,mode);
  if (!activity) return label;
  return mode==='online' ? activity : label+' · '+activity;
}

// Only send the age of the most recent interaction, never the event or its contents.
// A heartbeat is sufficient while active. The first interaction after idle wakes all sites.
export function trackPresence(send:(inactiveSeconds:number)=>void, refresh:()=>void) {
  let last=Date.now();
  const age=()=>Math.max(0,Math.min(IDLE_SECONDS,Math.floor((Date.now()-last)/1000)));
  const pulse=()=>{if (!document.hidden) send(age());};
  const input=()=>{
    if (document.hidden) return;
    const wake=age()===IDLE_SECONDS;
    last=Date.now();
    if (wake) send(0);
  };
  const focus=()=>{last=Date.now();pulse();};
  // Align the last heartbeat with the idle boundary, without resetting a timer on every pointer move.
  let timer: number | undefined;
  const stopTimer = () => {
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timer = undefined;
    }
  };
  const schedule = () => {
    stopTimer();
    if (document.hidden) return;
    const remaining = last + IDLE_SECONDS * 1000 - Date.now();
    const delay = remaining > 0 ? Math.min(20_000, remaining + 1000) : 20_000;
    timer = window.setTimeout(() => {
      timer = undefined;
      if (!document.hidden) {
        pulse();
        refresh();
        schedule();
      }
    }, delay);
  };
  const recover=()=>{
    if (document.hidden) {
      stopTimer();
      return;
    }
    pulse();
    refresh();
    schedule();
  };
  const events=['pointerdown','pointermove','keydown','wheel','touchstart'];
  for (const event of events) document.addEventListener(event,input,{capture:true,passive:true});
  window.addEventListener('focus',focus);
  document.addEventListener('visibilitychange',recover);
  window.addEventListener('online',recover);
  pulse();
  refresh();
  schedule();
  return ()=>{
    for (const event of events) document.removeEventListener(event,input,true);
    window.removeEventListener('focus',focus);
    document.removeEventListener('visibilitychange',recover);
    window.removeEventListener('online',recover);
    stopTimer();
  };
}

export function PresencePicker({s,data,children}:{s:Social;data:Snapshot;children:ReactNode}) {
  const [open,setOpen]=useState(false);
  const [busy,setBusy]=useState(false);
  const [draft,setDraft]=useState<string>();
  const [error,setError]=useState(false);
  const busyRef=useRef(false);
  const mounted=useRef(false);
  useEffect(()=>{mounted.current=true;return ()=>{mounted.current=false;};},[]);
  const t=copy(s.language);
  const {visible,dnd,manual_idle,custom_status=''}=data.settings;
  const selected:Status=!visible?'invisible':dnd?'dnd':manual_idle?'idle':'online';
  const auto=selected==='online' && data.auto_idle;
  const current=auto?t.auto:statusLabel(s,selected);
  const hints={online:t.onlineHint,idle:t.idleHint,dnd:t.dndHint,invisible:t.invisibleHint};
  const value=draft??custom_status;
  async function save(fields:{status:Status}|{custom_status:string}) {
    if (busyRef.current) return;
    busyRef.current=true;
    setBusy(true);
    setError(false);
    try {
      await s.act('settings',fields);
      if (mounted.current && 'custom_status' in fields) setDraft(undefined);
    } catch {if(mounted.current)setError(true);}
    finally {busyRef.current=false;if(mounted.current)setBusy(false);}
  }
  return <>
    <button type="button" className="nsf-presence" data-state={open?'editing':auto?'auto-idle':selected} aria-expanded={open}
      onClick={()=>{
        setOpen(was=>{
          if (was) setDraft(undefined);
          return !was;
        });
        setError(false);
      }}>
      <i className="nsf-dot" data-status={auto?'idle':selected} aria-hidden/>
      <strong>{open?t.my:current}</strong>
      <span dir="auto">{open?current:custom_status||t.edit}</span>
      <ChevronDown size={18} aria-hidden/>
    </button>
    {open ? <div className="nsf-status-editor" data-state={busy?'busy':error?'error':selected}>
      <div className="nsf-status-options" role="group" aria-label={t.my}>
        {options.map(mode=><button type="button" key={mode} data-mode={mode} aria-pressed={mode===selected}
          disabled={busy} onClick={()=>{if (mode!==selected) void save({status:mode});}}>
          <i className="nsf-dot" data-status={mode} aria-hidden/>
          <span><strong>{statusLabel(s,mode)}</strong><small>{hints[mode]}</small></span>
          <Check size={18} aria-hidden/>
        </button>)}
      </div>
      <form className="nsf-custom" onSubmit={e=>{
        e.preventDefault();
        if (value.trim()!==custom_status) void save({custom_status:value.trim()});
      }}>
        <label><span>{t.custom}</span>
          <input type="text" dir="auto" maxLength={60} placeholder={t.prompt} autoComplete="off" value={value}
            disabled={busy} onChange={e=>{setDraft(e.target.value);setError(false);}}/>
        </label>
        {value&&<button type="button" className="nsf-icon" aria-label={t.clear} disabled={busy}
          onClick={()=>{setDraft('');setError(false);}}><X size={16}/></button>}
        <button className="nsf-action primary" disabled={busy || value.trim()===custom_status}>{t.save}</button>
        <small role="status" data-error={error}>{error?t.error:visible?t.friends:t.hidden}</small>
        <small className="nsf-counter">{value.length}/60</small>
      </form>
    </div> : children}
  </>;
}
