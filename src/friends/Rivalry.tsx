// Shared from notsospace.com-web/src/friends.
import {useEffect,useRef,useState} from 'react';
import {Flame,Swords} from 'lucide-react';
import type {Person,Social} from './Friends';
import {classifyRivalryError,type History,type RivalryLoadState,type RivalryMoment} from './chat';
import {PlayTogether,type PlayPanel} from './PlayTogether';
import {SocialPanel} from './SocialPanel';
import {ShareMoment} from './CatchMoment';
import {socialCopy} from './socialCopy';

type Match={game:string;name:string;outcome:'win'|'loss'|'tie';score:number|null;day:string};
type Stats=Pick<RivalryMoment,'wins'|'losses'|'draws'|'current'|'longest'> & {
  their_current:number;their_longest:number;history:Match[];
};
export type Records={total:Stats;games:(Stats & {game:string;name:string})[]};

export function Rivalry({s,person,close}:{s:Social;person:Person;close:()=>void}) {
  const {language,request,mock,t}=s;
  const copy=socialCopy(language);
  const [loadState,save]=useState<RivalryLoadState<Records>>({status:'loading'});
  const [game,select]=useState('all');
  const [attempt,retry]=useState(0);
  const [play,setPlay]=useState<{view:History;panel:PlayPanel}>();
  const [busy,wait]=useState(false);
  const [error,fail]=useState('');
  const busyRef=useRef(false);
  const playSeqRef=useRef(0);
  const mounted=useRef(false);
  useEffect(()=>{mounted.current=true;return ()=>{mounted.current=false;playSeqRef.current++;};},[]);
  useEffect(()=>{
    const controller=new AbortController(), {signal}=controller;
    save({status:'loading'});
    const load=mock?import('./mock').then(m=>m.sampleRecords()):
      request<Records>('/space/me/friends/rivalry/'+encodeURIComponent(person.id),{signal});
    load.then(data=>{if(!signal.aborted)save({status:'ready',data});})
      .catch(err=>{if(!signal.aborted)save({status:classifyRivalryError(err)});});
    return ()=>controller.abort();
  },[request,mock,person.id,attempt]);
  const records=loadState.status==='ready'?loadState.data:undefined;
  const stats=records?.games.find(row=>row.game===game)??records?.total;
  const latest=stats?.history[0];
  const name=person.nickname||person.name;
  async function challenge() {
    if(busyRef.current||!latest)return;
    const seq=++playSeqRef.current;
    busyRef.current=true;
    wait(true);fail('');
    try {
      const {thread}=await s.chat.update({action:'direct',id:person.id});
      if(!thread)throw Error('No conversation');
      const view=await s.chat.history(thread);
      if(!mounted.current||playSeqRef.current!==seq)return;
      setPlay({view,panel:{game:latest.game}});
      s.refresh();
    }catch{if(mounted.current&&playSeqRef.current===seq)fail(t.failed);}
    finally{busyRef.current=false;if(mounted.current)wait(false);}
  }
  async function changed(id?:string){
    if(!play)return;
    const seq=++playSeqRef.current;
    const threadId=play.view.id;
    s.refresh();
    if(!id){setPlay(undefined);return;}
    setPlay(active=>active&&{...active,panel:{message:id}});
    try {
      const view=await s.chat.history(threadId);
      if(mounted.current&&playSeqRef.current===seq)setPlay(active=>active&&{view,panel:{message:id}});
    }catch{if(mounted.current&&playSeqRef.current===seq){setPlay(undefined);fail(t.failed);}}
  }
  const tools=latest&&<div className="nsf-rivalry-tools">
    <div><Swords size={18}/><strong>{name}</strong></div>
    <select aria-label={copy.compare} value={game} onChange={e=>select(e.target.value)}>
      <option value="all">{t.all}</option>
      {records?.games.map(r=><option key={r.game} value={r.game}>{r.name}</option>)}
    </select>
  </div>;
  const footer=latest&&stats&&<>
    <ShareMoment className="nsf-action" label={copy.share} source={{kind:'rivalry',opponent:person.id,game}}
      demo={{kind:'rivalry',name:latest.name,game:latest.game,overall:game==='all',wins:stats.wins,losses:stats.losses,
        draws:stats.draws,current:stats.current,longest:stats.longest}}/>
    <button type="button" className="nsf-action primary" disabled={busy} onClick={()=>void challenge()}>
      <Swords size={18}/>{copy.challenge}</button>
  </>;
  const date=new Intl.DateTimeFormat(language,{month:'short',day:'numeric',timeZone:'UTC'});
  const panelState=busy?'busy':loadState.status==='ready'&&(!stats||!latest)?'empty':loadState.status;
  return <SocialPanel s={s} title={copy.record} close={close} tools={tools} footer={footer} error={error} state={panelState}>
    {loadState.status==='loading'?<p role="status">{t.loading}</p>:
    loadState.status==='private'?<div className="nsf-empty"><p>{copy.private}</p></div>:
    loadState.status==='error'?<div className="nsf-empty"><p>{t.failed}</p>
      <button type="button" className="nsf-action" onClick={()=>retry(x=>x+1)}>{t.retry}</button></div>:
    !stats||!latest?<div className="nsf-empty"><Swords size={32}/>{copy.empty}</div>:<>
      <div className="nsf-score">
        <strong>{copy.you}</strong><span>{copy.draws}</span><strong title={name}>{name}</strong>
        <b>{stats.wins}</b><b>{stats.draws}</b><b>{stats.losses}</b>
        <div className="nsf-record-bar" aria-hidden>
          <i style={{flex:stats.wins}}/><i style={{flex:stats.draws}}/><i style={{flex:stats.losses}}/>
        </div>
        <strong>{stats.current}</strong><span><Flame size={15}/>{copy.current}</span><strong>{stats.their_current}</strong>
        <strong>{stats.longest}</strong><span>{copy.best}</span><strong>{stats.their_longest}</strong>
      </div>
      <h3 className="nsf-history-title">{copy.recent}</h3>
      <div className="nsf-history">
        {stats.history.map((row,i)=><div key={i}>
          <time dateTime={row.day} title={row.day}>{date.format(new Date(row.day))}</time>
          <strong>{row.name}</strong>
          {row.score!==null&&<span title={copy.score}>{row.score.toLocaleString(language)}</span>}
          <b data-outcome={row.outcome}>{copy[row.outcome]}</b>
        </div>)}
      </div>
      {play&&<PlayTogether s={s} name={name} {...play} changed={changed} close={()=>{playSeqRef.current++;setPlay(undefined);}}/>}
    </>}
  </SocialPanel>;
}
