// Shared from notsospace.com-web/src/friends.
import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Check,Clock3,Fish,Gamepad2,Plus,UsersRound,X} from 'lucide-react';
import {Avatar,gameUrl,ShareLink,type Identity,type Social} from './Friends';
import {SocialPanel} from './SocialPanel';
import {socialCopy} from './socialCopy';
import {profileCopy} from './profileCopy';

type Activity='casual'|'collect'|'charter'|'learn'|'competitive';
type Ticket={id:string;status:'pending'|'approved'|'declined';until:number};
type Post={id:string;host:Identity;game:string;name:string;activity:Activity;spots:number;until:number};
type Listing=Post & {mode:'crew'|'room';ticket:Ticket|null};
type Opportunity=Pick<Post,'game'|'name'|'spots'> & {version:string;activities:Activity[]};
export type Directory={
  current:Opportunity|null;
  mine:(Post & {requests:(Ticket & {player:Identity})[]})|null;
  listings:Listing[];
};
export type GroupCommand={action:string;listing?:string;host?:string;ticket?:string;guest?:string;version?:string;activity?:Activity;spots?:number};
const endpoint='/space/me/friends/groups';
const minutes=(until:number,now:number)=>Math.max(1,Math.ceil((until-now)/60000))+' min';

export function GroupFinder({s,close}:{s:Social;close:()=>void}) {
  const {request,mock,t,language,app}=s, copy=socialCopy(language);
  const [data,setData]=useState<Directory>();
  const [filter,setFilter]=useState('all');
  const [now,tick]=useState(Date.now);
  const [editing,edit]=useState<Opportunity>();
  const [activity,select]=useState<Activity>('casual');
  const [spots,seats]=useState(1);
  const [attempt,reload]=useState(0);
  const [busy,wait]=useState(false);
  const [error,fail]=useState<{kind:'load'|'action';message:string}|null>(null);
  const [launch,setLaunch]=useState<{id:string;url?:string;crew?:boolean;until:number}>();
  const busyRef=useRef(false);
  const loadErrorRef=useRef(t.error);
  loadErrorRef.current=t.error;
  const mounted=useRef(false);
  useEffect(()=>{mounted.current=true;return ()=>{mounted.current=false;};},[]);
  useEffect(()=>{
    let controller:AbortController|undefined;
    function load(){
      if(busyRef.current)return;
      controller?.abort();
      controller=new AbortController();
      const {signal}=controller;
      if(mock){
        void import('./mock').then(({sampleGroups})=>{if(!signal.aborted){const demo=sampleGroups(app);tick(Date.now());setData(old=>old??demo);}});
      }else{
        void request<Directory>(endpoint,{signal}).then(result=>{
          if(!signal.aborted){tick(Date.now());setData(result);fail(prev=>prev?.kind==='load'?null:prev);}
        }).catch(()=>{if(!signal.aborted){fail({kind:'load',message:loadErrorRef.current});}});
      }
    }
    let timer: number | undefined;
    const stopTimer = () => {
      if (timer !== undefined) {
        window.clearInterval(timer);
        timer = undefined;
      }
    };
    const startTimer = () => {
      stopTimer();
      if (document.hidden) return;
      timer = window.setInterval(() => {
        if (!document.hidden) {
          tick(Date.now());
          load();
        }
      }, 15000);
    };
    const onVis = () => {
      if (document.hidden) {
        stopTimer();
      } else {
        tick(Date.now());
        load();
        startTimer();
      }
    };
    load();
    startTimer();
    document.addEventListener('visibilitychange', onVis);
    return ()=>{controller?.abort();stopTimer();document.removeEventListener('visibilitychange', onVis);};
  },[request,mock,app,attempt,s.data?.cursor]);
  const mine=data?.mine&&data.mine.until>now?data.mine:null;
  const current=data?.current;
  const rows=data?.listings.filter(r=>r.until>now&&(filter==='all'||(filter==='fish')===(r.game==='fishing')))??[];
  const tickets=mine?.requests.filter(r=>r.until>now)??[];
  const stale=!current||current.version!==editing?.version||spots>current.spots;
  async function act(body:GroupCommand,listing?:Listing) {
    if(busyRef.current||!data)return;
    busyRef.current=true;
    wait(true);fail(null);setLaunch(undefined);
    let succeeded=false;
    try {
      if(mock){
        const {changeGroups}=await import('./mock');
        if(!mounted.current)return;
        setData(changeGroups(data,body));
        if(body.action==='open'&&listing)setLaunch({id:listing.id,crew:listing.mode==='crew',until:listing.until});
      }else{
        const result=await request<{code?:string;game?:string;crew?:boolean}>(endpoint,{method:'POST',body});
        if(!mounted.current)return;
        if(body.action==='open'&&listing)setLaunch({id:listing.id,crew:result.crew,until:listing.ticket!.until,
          url:result.game&&result.code?gameUrl(result.game,result.code,language):undefined});
        s.refresh();
      }
      succeeded=true;
      tick(Date.now());edit(undefined);
    } catch {if(mounted.current)fail({kind:'action',message:copy.unavailable});}
    finally {busyRef.current=false;if(mounted.current)wait(false);}
    if(succeeded&&!mock&&mounted.current)reload(n=>n+1);
  }
  function summary(row:Post,deadline=row.until) {
    return <div className="nsf-group-info">
      <b>{row.game==='fishing'?<Fish size={17}/>:<Gamepad2 size={17}/>}{row.name}</b>
      <span>{copy[row.activity]}</span>
      <span title={copy.spots} aria-label={copy.spots+' '+row.spots}><UsersRound size={15}/>{row.spots}</span>
      <span title={copy.remaining}><Clock3 size={14}/>{minutes(deadline,now)}</span>
    </div>;
  }
  function controls(row:Listing){
    const ticket=row.ticket&&row.ticket.until>now?row.ticket:null;
    const command={listing:row.id,host:row.host.id,ticket:ticket?.id};
    if(ticket?.status==='declined')return <span className="nsf-group-status">{copy.declined}</span>;
    if(!ticket)return <button className="nsf-action" type="button" disabled={busy||!row.spots}
      onClick={()=>void act({...command,action:'request'})}>{t.ask}</button>;
    const ready=ticket.status==='approved';
    return <div className="nsf-group-actions" data-ready={ready}>
      <button type="button" className="nsf-icon" disabled={busy} aria-label={t.cancel+' · '+row.host.name}
        onClick={()=>void act({...command,action:'cancel'})}><X size={18}/></button>
      {ready?launch?.id===row.id&&launch.until>now&&launch.url?<ShareLink s={s} url={launch.url}>{t.open}<ArrowUpRight size={16}/></ShareLink>:
        <button type="button" className="nsf-action primary" disabled={busy} onClick={()=>void act({...command,action:'open'},row)}>
          {row.mode==='crew'?copy.crew:t.join}</button>:<span className="nsf-group-status">{copy.pending}</span>}
    </div>;
  }
  const tools=!editing&&<div className="nsf-filters">
    {['all','fish','games'].map((k,i)=><button type="button" key={k} aria-pressed={filter===k}
      onClick={()=>setFilter(k)}>{[t.all,'NotSoFish','NotSoGames'][i]}</button>)}
  </div>;
  const footer=editing?<><button type="button" className="nsf-action" disabled={busy} onClick={()=>{edit(undefined);fail(null);}}>{t.cancel}</button>
    <button type="button" className="nsf-action primary" disabled={busy||stale} onClick={()=>void act({
      action:'publish',version:editing.version,activity,spots})}>{copy.publish}</button></>:
    mine?<button type="button" className="nsf-action" disabled={busy} onClick={()=>void act({action:'close',listing:mine.id})}>{copy.end}</button>:
    current?<button type="button" className="nsf-action primary" disabled={busy} onClick={()=>{
      select(current.activities[0]);seats(1);edit(current);fail(null);
    }}><Plus size={18}/>{copy.post}</button>:data?<p>{copy.hint}</p>:null;
  const panelState=data?(editing?'editing':busy?'busy':'ready'):error?.kind==='load'?'error':'loading';
  return <SocialPanel s={s} close={close} title={copy.title} tools={tools} state={panelState} error={error?.message||(editing&&stale?copy.unavailable:'')} footer={footer}>
    {!data?error?.kind==='load'?<button type="button" className="nsf-action" onClick={()=>reload(n=>n+1)}>{t.retry}</button>:<p role="status">{t.loading}</p>:
      editing?<div className="nsf-panel-fields">
        <h3>{editing.name}</h3><p>{copy.note}</p>
        <label>{copy.activity}<select value={activity} onChange={e=>select(e.target.value as Activity)}>
          {editing.activities.map(k=><option value={k} key={k}>{copy[k]}</option>)}</select></label>
        <label>{copy.spots}<select value={spots} onChange={e=>seats(Number(e.target.value))}>
          {Array.from({length:editing.spots},(_,i)=><option key={i}>{i+1}</option>)}</select></label>
      </div>:<>
        {launch&&launch.until>now&&!launch.url&&<p className="nsf-group-status" role="status">{launch.crew?copy.crewSent:profileCopy(language).preview}</p>}
        {mine&&<div className="nsf-mine">
          <h3>{copy.mine}</h3>{summary(mine)}
          {tickets.length>0&&<h4>{copy.requests}</h4>}
          {tickets.map(r=>{
            const answer=(action:string)=>void act({action,listing:mine.id,guest:r.player.id,ticket:r.id});
            return <div className="nsf-group-row" key={r.id}>
              <Avatar person={r.player}/><div className="nsf-group-name"><strong>{r.player.name}</strong><small>{minutes(r.until,now)}</small></div>
              {r.status==='approved'?<span className="nsf-group-status"><Check size={16}/>{copy.approved}</span>:
                <div className="nsf-group-actions">
                  <button className="nsf-icon" type="button" disabled={busy} aria-label={t.decline+' · '+r.player.name}
                    onClick={()=>answer('decline')}><X size={18}/></button>
                  <button className="nsf-action primary" type="button" disabled={busy||!mine.spots} onClick={()=>answer('approve')}>{t.accept}</button>
                </div>}
            </div>;
          })}
        </div>}
        {rows.map(row=><div className="nsf-group-row" key={row.id}>
          <Avatar person={row.host}/>
          <div className="nsf-group-name"><strong>{row.host.name}{row.ticket?.status==='approved'&&<span className="nsf-approved"> · {copy.approved}</span>}</strong>{summary(row,row.ticket?.until??row.until)}</div>
          {controls(row)}
          {row.ticket?.status==='approved'&&row.game==='fishing'&&row.mode==='room'&&
            <p className="nsf-handoff-note">{copy.handoff}</p>}
        </div>)}
        {!rows.length&&!mine&&<div className="nsf-empty"><UsersRound size={30}/>{copy.none}</div>}
      </>}
  </SocialPanel>;
}
