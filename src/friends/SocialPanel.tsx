// Shared from notsospace.com-web/src/friends.
import {useEffect,useId,useRef,useState,type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import {Ban, Check, EyeOff, Flag, X} from 'lucide-react';
import {SocialDialog, type Identity, type Social} from './Friends';
import {profileCopy} from './profileCopy';
import {socialCopy} from './socialCopy';
import {chatCopy} from './chat';

export function SocialPanel({s,title,close,children,footer,tools,error,state,compact=false}:{
  s:Social; title:string; close:()=>void; children:ReactNode; footer?:ReactNode; tools?:ReactNode; error?:string; state?:string; compact?:boolean;
}) {
  const id=useId();
  return createPortal(<SocialDialog close={close} titleId={id} className={compact?'nsf-compact':''}>
    <div className="nsf nsf-panel" data-app={s.app} data-modal="true" data-state={state}>
      <div className="nsf-panel-bar"><h2 id={id}>{title}</h2>
        <button type="button" className="nsf-icon" aria-label={s.t.close} onClick={close}><X size={21}/></button>
      </div>
      {tools}
      <div className="nsf-panel-body">{children}</div>
      {error&&<p className="nsf-panel-error" role="alert">{error}</p>}
      {footer&&<div className="nsf-panel-foot">{footer}</div>}
    </div>
  </SocialDialog>,document.body);
}

export function RecentOptions({s,person,hide,close}:{s:Social;person:Identity;hide:()=>void;close:()=>void}) {
  const [page,setPage]=useState<'block'|'report'|'options'>('options');
  const [reported,setReported]=useState(false);
  const [reason,setReason]=useState('harassment');
  const [details,setDetails]=useState('');
  const [error,fail]=useState('');
  const [busy,setBusy]=useState(false);
  const busyRef=useRef(false);
  const mounted=useRef(false);
  useEffect(()=>{mounted.current=true;return ()=>{mounted.current=false;};},[]);
  const t=socialCopy(s.language), chat=chatCopy(s.language), copy=profileCopy(s.language);
  async function act(action:'dismiss'|'block'|'report') {
    if (busyRef.current) return;
    busyRef.current=true;
    fail('');setBusy(true);
    try {
      const body={id:person.id,action,...(action==='report'?{reason,details}:{})};
      if(!s.mock) await s.request('/space/me/friends/recent',{method:'POST',body});
      if(!mounted.current) return;
      if(action==='report'){setReported(true);setPage('options');}
      else {hide();close();s.refresh();}
    } catch {if(mounted.current)fail(copy.failed);}
    finally {busyRef.current=false;if(mounted.current)setBusy(false);}
  }
  return <SocialPanel s={s} close={()=>{if(!busyRef.current)close();}} title={person.name} compact error={error} state={busy?'busy':error?'error':page}
    footer={page!=='options'&&<>
      <button type="button" autoFocus className="nsf-action" disabled={busy} onClick={()=>{fail('');setPage('options');}}>{s.t.cancel}</button>
      <button type="button" className={page==='report'?'nsf-action primary':'nsf-action danger'} disabled={busy||(page==='report'&&reason==='other'&&!details.trim())}
        onClick={()=>void act(page)}>{page==='report'?copy.submit:chat.block}</button>
    </>}>
    {page==='options'?<div className="nsf-panel-fields">
      <button type="button" className="nsf-action" disabled={busy} onClick={()=>void act('dismiss')}><EyeOff size={18}/>{t.dismiss}</button>
      <button type="button" className="nsf-action" disabled={busy} onClick={()=>setPage('block')}><Ban size={18}/>{chat.block}</button>
      <button type="button" className="nsf-action" disabled={busy||reported} onClick={()=>setPage('report')}>
        {reported?<><Check size={18}/><span role="status">{copy.reported}</span></>:<><Flag size={18}/>{t.report}</>}
      </button>
    </div>:page==='block'?<p>{chat.blockNote}</p>:<div className="nsf-panel-fields">
      <label>{copy.reason}<select value={reason} onChange={e=>setReason(e.target.value)}>
        {(['harassment','spam','profile','other'] as const).map(k=><option key={k} value={k}>{copy[k]}</option>)}
      </select></label>
      <label>{copy.details}{reason==='other'?' *':''}<textarea maxLength={500} value={details} required={reason==='other'}
        onChange={e=>setDetails(e.target.value)}/></label>
    </div>}
  </SocialPanel>;
}
