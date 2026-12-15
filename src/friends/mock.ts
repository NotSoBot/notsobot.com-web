// Shared from notsospace.com-web/src/friends. Development fixtures only.
import type {Snapshot, Person, Target} from './Friends';
import type {ChatApi, History, Message, Thread} from './chat';
export function demo(app: string): Snapshot {
  const cove = {game:'fishing', version:'demo-fish', players:8, seats:256};
  const chess = {game:'chess', version:'demo-chess', players:1, seats:2};
  const people: Person[] = [
    {id:'20', name:'Marina', handle:'marina', online:true, app:'fish', game:'fishing', join:cove, state:'friend'},
    {id:'21', name:'Quill', handle:'quill', online:true, app:'games', game:'chess', join:chess, state:'friend',
      offer:{...chess, id:'test', sent:false, until:Date.now()+300000}},
    {id:'22', name:'Mochi', handle:'mochi', online:true, app:'space', state:'friend'},
    {id:'23', name:'Juniper', handle:'juniper', state:'friend'},
    {id:'24', name:'Reed', handle:'reed', state:'friend'},
    {id:'25', name:'Finn', handle:'finn', state:'incoming'},
    {id:'26', name:'Indigo', handle:'indigo', state:'outgoing'},
  ];
  if (app === 'games' || app === 'fish') for (const person of people) {
    if (person.app !== app && person.state === 'friend') person.invite = app === 'fish' ? cove : chess;
  }
  return {me:'0', chats:sampleThreads(), profile:'/@angler', people, settings:{visible:true, joinable:false, requests:true, discord_match:false}};
}
export function update(s: Snapshot, action: string, data: Record<string, unknown>) {
  const next = structuredClone(s);
  const row = next.people.find(p=>p.id===data.id);
  if (row) {
    if (action === 'accept') row.state='friend';
    if (['decline','remove','cancel'].includes(action)) next.people=next.people.filter(p=>p!==row);
    if (action==='invite') row.offer={...row.invite as Target, sent:true, id:'demo', until:Date.now()+300000};
    if (action==='withdraw'||action==='dismiss') delete row.offer;
  }
  if (action==='request') next.people.push({id:String(data.id??Date.now()), name:String(data.identifier), state:'outgoing'});
  if (action==='settings') Object.assign(next.settings,data);
  return next;
}

function sampleThreads(): Thread[] {
  const now=Date.now();
  return [
    {id:'101', title:null, owner:null, peer:'20', pending:false, muted:false, unread:2, latest:now-60000},
    {id:'102', title:'Dock regulars', owner:'0', peer:null, pending:false, muted:false, unread:0, latest:now-80000},
    {id:'103', title:'Weekend chess', owner:'21', peer:null, pending:true, muted:false, unread:0, latest:null},
  ];
}

export function demoChat(app: string, apply: (mutate:(s:Snapshot)=>Snapshot)=>void): ChatApi {
  const initial=demo(app);
  let threads=initial.chats!;
  const roster: Record<string, string[]> = {'101':['20'],'102':['20','21','22'], '103':['21']};
  const invited = new Set<string>();
  let seq = 400;
  const message = (user_id:string, text:string, minutes:number):Message =>
    ({user_id,text,at:Date.now()-minutes*60000,id:String(seq++)});
  const messages: Record<string, Message[]> = {
    '101':[
      message('20','Still up for fishing after chess?',14),
      message('0','Just finished. Where are you?',12),
      message('20','Stillwater Cove, by the old pier.',9),
      message('0','I’ll grab my rod. Save me a spot!',7),
      message('20','You got it. The tide just turned.',4),
      message('20','Quill’s coming too 🎣',1),
    ],
    '102':[
      message('22','Who’s around for the sunset trip?',18),
      message('0','Count me in!',15),
      message('21','I’m finishing a game of chess. Five minutes?',6),
      message('20','Meet at the pier in Stillwater Cove.',2),
    ],
  };
  return {
    async history(id, cursor) {
      const thread=threads.find(t=>t.id===id)!;
      const history:History={id, membership:id, muted:thread.muted, owner:thread.owner==='0', title:thread.title, more:false,
        members:[{id:'0',name:'You',pending:false},...initial.people.filter(p=>roster[id]?.includes(p.id)).map(p=>
          ({...p,pending:invited.has(id+'-'+p.id)}))],
        messages:(messages[id]??[]).filter(m=>!cursor?.after || Number(m.id)>Number(cursor.after))};
      return structuredClone(history);
    },
    async update(cmd) {
      let row=threads.find(t=>t.id===cmd.thread);
      if (cmd.action==='direct') row=threads.find(t=>t.peer===cmd.id);
      if (!row && (cmd.action==='create'||cmd.action==='direct')) {
        row={id:String(seq++), title:cmd.title??null, peer:cmd.id??null, owner:cmd.title?'0':null,
          pending:false, muted:false, unread:0, latest:null};
        roster[row.id]=cmd.ids??[cmd.id!];
        for(const id of cmd.ids??[]) invited.add(row.id+'-'+id);
        threads.unshift(row);
      }
      if (!row) throw Error('Unknown conversation');
      const id=row.id;
      if (cmd.action==='send') (messages[id]??=[]).push(message('0',cmd.text!,0));
      if (cmd.action==='read') row.unread=0;
      if (cmd.action==='mute') row.muted=!!cmd.muted;
      if (cmd.action==='accept') row.pending=false;
      if (cmd.action==='leave') threads=threads.filter(t=>t.id!==id);
      if (cmd.action==='block') threads=threads.filter(t=>t.peer!==cmd.id&&t.owner!==cmd.id);
      if (cmd.action==='remove'||cmd.action==='block') roster[id]=roster[id].filter(uid=>uid!==cmd.id);
      if (cmd.action==='invite') {roster[id].push(cmd.id!);invited.add(id+'-'+cmd.id);}
      apply(prev=>({...prev,chats:structuredClone(threads),
        people:cmd.action==='block'?prev.people.filter(p=>p.id!==cmd.id):prev.people}));
      return {thread:id};
    },
  };
}
