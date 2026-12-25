// Shared from notsospace.com-web/src/friends via scripts/sync-friends.mjs.
import {useCallback, useEffect, useRef, useState} from 'react';
import {Bell, BellOff, MessagesSquare, UsersRound, Volume2, X} from 'lucide-react';
import type {Request, Snapshot} from './Friends';

const endpoint = '/space/me/friends';
const tones = {chime: [659, 988], drop: [880, 587], bell: [1047, 1319, 1568], off: []};
type Tone = keyof typeof tones;
export type Preferences = {dnd: boolean; sound: Tone; volume: number};
export const defaults: Preferences = {dnd:false, sound:'chime', volume:45};
const en = {
  settings:'Friends settings', heading:'Notifications', quiet:'Do Not Disturb',
  hint:'Silence sounds and pop-ups on all sites. Badges stay on. Friends see Do Not Disturb unless you’re invisible.',
  sound:'Sound', volume:'Volume', preview:'Preview sound', chime:'Chime', drop:'Droplet', bell:'Bell', off:'Off',
  finder:'Group request update', online:'is online', message:'New message', group:'New group invitation', request:'New friend request', invite:'New game invitation', ask:'New request to join your game',
};
const es: typeof en = {
  settings:'Ajustes de amigos', heading:'Notificaciones', quiet:'No molestar',
  hint:'Silencia sonidos y avisos en todos los sitios. Los contadores siguen visibles. Tus amigos ven No molestar salvo en modo invisible.',
  sound:'Sonido', volume:'Volumen', preview:'Probar sonido', chime:'Timbre', drop:'Gota', bell:'Campana', off:'Desactivado',
  finder:'Novedades de tu grupo', online:'está en línea', message:'Nuevo mensaje', group:'Invitación a un grupo', request:'Solicitud de amistad', invite:'Invitación a jugar', ask:'Solicitud para entrar a tu partida',
};
const pt: typeof en = {
  settings:'Configurações de amigos', heading:'Notificações', quiet:'Não perturbe',
  hint:'Silencia sons e avisos em todos os sites. Os contadores continuam visíveis. Seus amigos veem Não perturbe, exceto no modo invisível.',
  sound:'Som', volume:'Volume', preview:'Testar som', chime:'Sino suave', drop:'Gota', bell:'Campainha', off:'Desligado',
  finder:'Atualização de grupo', online:'está online', message:'Nova mensagem', group:'Convite para grupo', request:'Pedido de amizade', invite:'Convite para jogar', ask:'Pedido para entrar no seu jogo',
};
export const notificationCopy = (lang: string) => lang==='es' ? es : lang==='pt' ? pt : en;

// Audio is unlocked by a user gesture. No downloaded files, permissions or persistent playback.
let audio: AudioContext | undefined;
let audioUsers = 0;
function retainAudio() {
  audioUsers++;
}
function releaseAudio() {
  audioUsers = Math.max(0, audioUsers - 1);
  if (audioUsers === 0 && audio) {
    void audio.close().catch(()=>{});
    audio = undefined;
  }
}
function unlock() {
  try {
    if (typeof AudioContext==='undefined') return;
    audio ??= new AudioContext();
    if (audio.state==='suspended') void audio.resume().catch(()=>{});
  } catch { /* Text alerts and badges work without audio. */ }
}
export function playTone(sound: Tone, volume: number) {
  const ctx = audio;
  if (!ctx || ctx.state==='closed' || sound==='off' || !volume || !tones[sound]) return;
  tones[sound].forEach((frequency, i) => {
    const start = ctx.currentTime + i * .095;
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(.12 * volume/100, start+.012);
    gain.gain.exponentialRampToValueAtTime(.0001, start+.32);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start+.34);
  });
}

type Kind = 'finder'|'online'|'ask'|'invite'|'group'|'request'|'message';
type Notice = {key:string; kind:Kind; name?:string; peer?:string; thread?:string};
export function notices(data: Snapshot) {
  const list: Notice[] = [];
  for (const item of data.groups??[]) {
    if (item.until>Date.now()) list.push({key:item.key,kind:'finder'});
  }
  for (const p of data.people) {
    if (p.state==='friend' && p.online && p.notify && p.arrival) {
      list.push({key:p.arrival,kind:'online',peer:p.id,name:p.nickname||p.name});
    }
    if (p.state==='incoming' && p.request_id) list.push({key:'request-'+p.request_id, kind:'request'});
    if (p.join_request && !p.join_request.sent && p.join_request.until>Date.now()) {
      list.push({key:'ask-'+p.join_request.id,kind:'ask'});
    }
    if (p.offer && !p.offer.sent && p.offer.until>Date.now()) list.push({key:'invite-'+p.offer.id,kind:'invite'});
  }
  for (const chat of data.chats??[]) {
    if (!chat.muted && chat.notice && (chat.pending || chat.unread>0))
      list.push({key:chat.notice,kind:chat.pending?'group':'message',thread:chat.id});
  }
  return list;
}

function reading(item: Notice) {
  return item.kind==='message' && document.hasFocus() && !document.hidden &&
    !!document.querySelector('.msg-log[data-thread="'+item.thread+'"]');
}

// One outstanding authenticated wait per site. The cursor belongs to the snapshot, never
// advance it before a successful refetch. Timeouts and reconnects cannot skip a change.
export function watchChanges(request: Request, cursor: string, refresh: () => void) {
  let stopped = false;
  let timer: number | undefined;
  let controller: AbortController | undefined;
  let failures = 0;
  const paused = () => document.hidden || (typeof navigator !== 'undefined' && navigator.onLine === false);
  const pause = () => {
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timer = undefined;
    }
    controller?.abort();
    controller = undefined;
  };
  const schedule = (delay: number) => {
    if (stopped || paused() || timer !== undefined) return;
    timer = window.setTimeout(() => {
      timer = undefined;
      void wait();
    }, delay);
  };
  async function wait() {
    if (stopped || paused()) return;
    const current = new AbortController();
    controller = current;
    const {signal} = current;
    try {
      const result = await request<{cursor:string}>(endpoint+'/updates?since='+encodeURIComponent(cursor),
        {signal, timeout:26000});
      if (stopped || signal.aborted) return;
      controller = undefined;
      if (typeof result?.cursor!=='string') throw Error('Missing social cursor');
      failures=0;
      if (cursor!==result.cursor) {
        refresh();
        return;
      }
      schedule(150);
    } catch {
      if (stopped || signal.aborted) return;
      controller = undefined;
      schedule(Math.min(15000,1000*2**failures++));
    }
  }
  const sync = () => {
    if (stopped) return;
    if (paused()) {
      pause();
    } else if (!controller && timer === undefined) {
      failures = 0;
      schedule(150);
    }
  };
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('online', sync);
  window.addEventListener('offline', sync);
  // Coalesce busy threads. Subscribe after the delay because the server checks for missed events.
  schedule(500);
  return () => {
    stopped = true;
    pause();
    document.removeEventListener('visibilitychange', sync);
    window.removeEventListener('online', sync);
    window.removeEventListener('offline', sync);
  };
}

export function useNotifications(request: Request, account: string | null | undefined, data?: Snapshot) {
  const [notice, setNotice] = useState<Notice>();
  const last = useRef<Set<string> | undefined>(undefined);
  const current = useRef(data);
  const dismiss = useCallback(()=>setNotice(undefined), []);
  const pending = useRef(new Map<string, Notice>());
  const queueAlert=useRef<()=>void>(()=>{});
  useEffect(()=>{
    last.current=undefined;
    pending.current.clear();
    dismiss();
    if (!account) return;
    retainAudio();
    let active = true;
    let timer: number | undefined;
    const schedule = () => {
      if (timer!==undefined || !pending.current.size) return;
      // A focused tab gets first choice. Redis arbitrates between different origins and devices.
      const muted = current.current?.settings.sound==='off' || current.current?.settings.volume===0;
      const delay = document.hidden ? 1400 : document.hasFocus() ? 120 : 550;
      timer=window.setTimeout(async()=>{
        timer=undefined;
        const batch = [...pending.current.values()].slice(0,20);
        for(const item of batch) pending.current.delete(item.key);
        schedule();
        if (!batch.length || !active || !current.current || current.current.settings.dnd) return;
        if (document.hidden && (audio?.state!=='running' || muted)) return;
        const keys=batch.map(n=>n.key);
        try {
          const result=await request<Partial<Preferences> & {key?:string}>(endpoint+'/notify',{method:'POST',body:{keys}});
          const item=batch.find(n=>n.key===result.key);
          const latest=current.current;
          if (!active || !item || !latest || latest.settings.dnd || reading(item) ||
              !notices(latest).some(n=>n.key===item.key)) return;
          if (!document.hidden && !document.querySelector('dialog[open], [role="dialog"], .fish-hud, [data-game-stage]'))
            setNotice(item);
          if (result.sound && result.volume) playTone(result.sound, result.volume);
        } catch { /* Never fall back to a local sound when ownership is uncertain. */ }
      }, delay + (!muted && audio?.state!=='running' ? 600 : 0));
    };
    const queue = pending.current;
    queueAlert.current = schedule;
    const enableSound=()=>{
      const prefs=current.current?.settings;
      if (!prefs?.dnd && prefs?.sound!=='off' && prefs?.volume!==0) unlock();
    };
    document.addEventListener('pointerdown',enableSound,true);
    document.addEventListener('keydown',enableSound,true);
    return ()=>{
      active=false;
      queue.clear();
      window.clearTimeout(timer);
      document.removeEventListener('pointerdown',enableSound,true);
      document.removeEventListener('keydown',enableSound,true);
      releaseAudio();
    };
  },[request,account,dismiss]);
  useEffect(()=>{
    const previousData=current.current;
    current.current=data;
    const previous=last.current;
    const items=data?notices(data):[];
    last.current=data?new Set(items.map(item=>item.key)):undefined;
    // Unmuting must not replay messages delivered while this conversation was muted.
    for (const thread of data?.chats??[]) {
      if (thread.muted && thread.notice) last.current?.add(thread.notice);
    }
    if (notice && (data?.settings.dnd || !items.some(item=>item.key===notice.key))) dismiss();
    if (!previous || !data || data.settings.dnd) {
      pending.current.clear();
      return;
    }
    for (const item of items) {
      if (previous.has(item.key) || reading(item)) continue;
      if (item.kind==='online') {
        // A presence heartbeat can resume while a gateway still shows the player in game.
        const before=previousData?.people.find(p=>p.id===item.peer);
        if (!before?.notify || before.online) continue;
      }
      pending.current.set(item.key,item);
    }
    queueAlert.current();
  },[data,dismiss,notice]);
  useEffect(()=>{
    if (!notice) return;
    const timer=window.setTimeout(dismiss,5000);
    return ()=>window.clearTimeout(timer);
  },[notice,dismiss]);
  return {notice,dismiss};
}

export function Alert({notice, language, open, dismiss, close}: {notice:Notice; language:string;
    open:()=>void; dismiss:()=>void; close:string}) {
  const chat=notice.kind==='message'||notice.kind==='group';
  const Icon=chat?MessagesSquare:UsersRound;
  return <div role="status" className="nsf-alert">
    <button type="button" onClick={open}>
      <Icon size={19} aria-hidden/>{notice.name&&<bdi>{notice.name}</bdi>}{notificationCopy(language)[notice.kind]}
    </button>
    <button type="button" onClick={dismiss} aria-label={close}><X size={18} aria-hidden/></button>
  </div>;
}

export function NotificationSettings({language,settings,busy,save}: {language:string; settings:Preferences;
    busy:boolean; save:(fields:Partial<Preferences>)=>void}) {
  const t=notificationCopy(language);
  const {dnd,sound,volume}=settings;
  const [level, setLevel]=useState(volume);
  useEffect(()=>{if (!busy) setLevel(volume);},[volume,busy]);
  const commitVolume = (next: number) => {
    if (volume !== next) save({volume: next});
  };
  const Icon=dnd?BellOff:Bell;
  return <div className="nsf-notifications" data-state={dnd?'dnd':sound==='off'?'muted':'active'}>
    <h3><Icon size={19} aria-hidden/>{t.heading}</h3>
    <label className="nsf-quiet"><input type="checkbox" checked={dnd} disabled={busy}
      onChange={e=>save({dnd:e.target.checked})}/>{t.quiet}</label>
    <p>{t.hint}</p>
    <div className="nsf-sounds">
      <label>{t.sound}<select value={sound} disabled={busy}
        onChange={e=>save({sound:e.target.value as Tone})}>
        {(Object.keys(tones) as Tone[]).map(id=><option key={id} value={id}>{t[id]}</option>)}
      </select></label>
      <button type="button" className="nsf-icon" aria-label={t.preview} title={t.preview}
        disabled={sound==='off'||!level} onClick={()=>{unlock();playTone(sound,level);}}>
        <Volume2 size={20} aria-hidden/>
      </button>
    </div>
    <label className="nsf-level">{t.volume}
      <input type="range" min="0" max="100" step="5" disabled={busy||sound==='off'} value={level}
        onChange={e=>setLevel(e.target.valueAsNumber)}
        onPointerUp={e=>commitVolume(e.currentTarget.valueAsNumber)}
        onPointerCancel={e=>commitVolume(e.currentTarget.valueAsNumber)}
        onBlur={e=>commitVolume(e.currentTarget.valueAsNumber)}
        onLostPointerCapture={e=>commitVolume(e.currentTarget.valueAsNumber)}
        onKeyUp={e=>commitVolume(e.currentTarget.valueAsNumber)}/>
      <span>{level}%</span>
    </label>
  </div>;
}
