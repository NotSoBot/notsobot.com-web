// Shared from notsospace.com-web/src/friends. Development fixtures only.
import type {Directory,GroupCommand} from './GroupFinder';
import type {Records} from './Rivalry';
import {defaults} from './notifications';
import type {Snapshot, Person, Target} from './Friends';
import type {Achievement, CatchMoment, ChatApi, History, Message, Thread} from './chat';
export const recentPlayers = [
  {id:'41',encounters:4,name:'Cleo',handle:'cleocasts',app:'fish',game:'NotSoFish',days_ago:0},
  {id:'42',encounters:3,name:'Atlas',handle:'atlas',app:'games',game:'Chess',days_ago:0},
  {id:'43',encounters:2,name:'Sage',handle:'sage',app:'games',game:'Bowling',days_ago:1},
  {id:'44',encounters:1,name:'Sunny',handle:'sunny',app:'fish',game:'NotSoFish',days_ago:2},
  {id:'45',encounters:1,name:'Theo',handle:null,app:'games',game:'Pool',days_ago:4},
] as const;
export function demo(app: string): Snapshot {
  const cove = {game:'fishing', version:'demo-fish', players:8, seats:256};
  const chess = {game:'chess', version:'demo-chess', players:1, seats:2};
  const people: Person[] = [
    {id:'20', name:'Marina', handle:'marina', online:true, status:'online', custom_status:'Fishing by the lighthouse', app:'fish', game:'fishing', join:cove, state:'friend'},
    {id:'21', name:'Quill', handle:'quill', online:true, status:'idle', app:'games', game:'chess', join:chess, state:'friend',
      offer:{...chess, id:'test', sent:false, until:Date.now()+300000}},
    {id:'22', name:'Mochi', handle:'mochi', online:true, status:'dnd', app:'space', state:'friend',
      invite:app==='fish'?cove:chess,
      join_request:{game:app==='fish'?'fishing':'chess', id:'demo-ask', sent:false, until:Date.now()+120000}},
    {id:'23', name:'Juniper', handle:'juniper', state:'friend', online:true, app:'fish', game:'fishing',
      ask:{game:'fishing', version:'juniper-cove'}},
    {id:'24', name:'Reed', handle:null, state:'friend'},
    {id:'25', name:'Finn', handle:'finn', state:'incoming'},
    {id:'26', name:'Indigo', handle:'indigo', state:'outgoing'},
  ];
  for (const p of people) if (p.state==='friend') p.profile=p.id==='24'?null:'/@'+p.handle;
  if (app === 'games' || app === 'fish') for (const person of people) {
    if (person.app !== app && person.state === 'friend') person.invite = app === 'fish' ? cove : chess;
  }
  return {me:'0', chats:sampleThreads(), profile:'/@angler', people, settings:{...defaults,visible:true, joinable:false, join_requests:true, requests:true, recent_visible:true, discord_match:false}};
}
export function demoProfile(id:string) {
  const person=demo('space').people.find(p=>p.id===id);
  return {profile:person?.profile??null, mutual_ids:id==='20'||id==='23'?['21','22']:[],
    badges:id==='20'||id==='23'?['pin.vault_crest','suite.curator','career_wins']:[]};
}
export function update(s: Snapshot, action: string, data: Record<string, unknown>) {
  const next = structuredClone(s);
  const row = next.people.find(p=>p.id===data.id);
  if (row) {
    if (action==='preferences' && row.state==='friend') {
      Object.assign(row,{nickname:data.nickname, favorite:data.favorite, notify:data.notify});
    }
    if (action === 'accept') row.state='friend';
    if (['decline','remove','cancel','block'].includes(action)) next.people=next.people.filter(p=>p!==row);
    if (action==='ask' && row.ask) {
      row.join_request={game:row.ask.game,id:'local-ask',sent:true,until:Date.now()+120000};
      delete row.ask;
    }
    if (action==='cancel_ask'||action==='decline_ask'||action==='accept_ask') delete row.join_request;
    if (action==='invite'||action==='accept_ask') {
      row.offer={...row.invite as Target, sent:true, id:'demo', until:Date.now()+300000};
      delete row.ask;
    }
    if (action==='withdraw'||action==='dismiss') delete row.offer;
  }
  if (action==='request') {
    const player=recentPlayers.find(p=>p.id===data.identifier);
    next.people.push({id:player?.id??String(data.id??Date.now()),name:player?.name??String(data.identifier),
      handle:player?.handle,state:'outgoing'});
  }
  if (action==='settings') {
    const {status,...rest}=data;
    Object.assign(next.settings,rest);
    if (rest.join_requests===false||rest.visible===false||status==='invisible') {
      for (const p of next.people) if (!p.join_request?.sent) delete p.join_request;
    }
    if (status) {
      next.settings.visible=status!=='invisible';
      if (next.settings.visible) {
        next.settings.manual_idle=status==='idle';
        next.settings.dnd=status==='dnd';
      }
    }
  }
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

const koi:CatchMoment={species:'fish_ghost_koi',name:'Ghost Koi',rarity:'epic',grams:11250,
  estimated_mm:909,record:true,grade:'perfect',variant:'normal',shape:'sleek',pattern:'biolum',
  primary:'#d8ebe8',accent:'#7ce3d2'};
const discovery:Achievement={kind:'discovery',species:koi.species,name:koi.name,rarity:koi.rarity,
  pattern:koi.pattern,shape:koi.shape,primary:koi.primary,accent:koi.accent,day:'2026-12-15'};
const match:Achievement={kind:'match',game:'chess',name:'Chess',outcome:'win',place:1,players:2,score:null,streak:4};
const milestone:Achievement={kind:'skill',skill:'fishing',level:15,icon:10,
  names:{en:'Fishing',es:'Pesca',pt:'Pesca'},titles:{en:'Fly fishing',es:'Pesca con mosca',pt:'Pesca com mosca'}};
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
      {...message('20','NotSoFish · Ghost Koi',0),catch:koi,hearts:{count:0,mine:false}},
    ],
    '102':[
      message('22','Who’s around for the sunset trip?',18),
      message('0','Count me in!',15),
      message('21','I’m finishing a game of chess. Five minutes?',6),
      message('20','Meet at the pier in Stillwater Cove.',2),
      {...message('20','NotSoFish · Ghost Koi',1),moment:discovery,hearts:{count:0,mine:false}},
      {...message('20','NotSoFish · Fly fishing',0),moment:milestone,hearts:{count:0,mine:false}},
      {...message('21','NotSoGames · Chess · Victory',0),moment:match,hearts:{count:0,mine:false}},
      {...message('20','NotSoFish',0),play:{game:'fishing',name:'NotSoFish',live:true,until:Date.now()+300000,
        cancelled:false,answers:{'0':'pending','21':'accepted','22':'declined'}}},
    ],
  };
  const games=[{game:'fishing',name:'NotSoFish'},{game:'chess',name:'Chess'},{game:'bowling',name:'Bowling'},
    {game:'drop_four',name:'Drop Four'},{game:'pool',name:'Pool'},{game:'poker',name:'Poker'}];
  const current={...games[app==='fish'?0:1],version:'demo-room'};
  return {
    async games() {return {games:app==='fish'?games.slice(1):games,current};},
    async history(id, cursor) {
      const thread=threads.find(t=>t.id===id)!;
      const history:History={id, membership:id, muted:thread.muted, owner:thread.owner==='0', title:thread.title, more:false,
        members:[{id:'0',name:'You',pending:false},...initial.people.filter(p=>roster[id]?.includes(p.id)).map(p=>
          ({...p,pending:invited.has(id+'-'+p.id)}))],
        messages:(messages[id]??[]).filter(m=>!cursor?.after || Number(m.id)>Number(cursor.after))};
      if(cursor?.moments) history.reactions=Object.fromEntries((messages[id]??[])
        .filter(m=>m.hearts&&cursor.moments!.split(',').includes(m.id)).map(m=>[m.id,m.hearts!]));
      if(cursor?.moments) history.plays=Object.fromEntries((messages[id]??[])
        .filter(m=>m.play&&cursor.moments!.split(',').includes(m.id)).map(m=>[m.id,m.play!]));
      return structuredClone(history);
    },
    async update(cmd, demo) {
      const demoCatch=demo&&!('grams' in demo)?undefined:demo;
      const achievement=demo&&!('grams' in demo)?demo:
        cmd.reference?.kind==='match'?match:cmd.reference?.kind==='skill'?milestone:discovery;
      if(cmd.action==='preview_catch')return {catch:demoCatch??koi};
      if(cmd.action==='preview_moment')return {moment:achievement};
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
      if (cmd.action==='invite_game') {
        const choice=cmd.version?current:games.find(g=>g.game===cmd.game)!;
        const item=message('0',choice.name,0);
        item.play={...choice,live:!!cmd.version,until:Date.now()+300000,cancelled:false,
          answers:Object.fromEntries(roster[id].filter(uid=>!invited.has(id+'-'+uid)).map(uid=>[uid,'pending']))};
        (messages[id]??=[]).push(item);
        return {id:item.id};
      }
      if (cmd.action==='answer_game'||cmd.action==='open_game'||cmd.action==='cancel_game') {
        const play=messages[id].find(m=>m.id===cmd.message)?.play;
        if (!play||play.cancelled||play.until<=Date.now()) throw Error('Expired');
        if(cmd.action==='cancel_game')play.cancelled=true;
        if(cmd.action==='answer_game')play.answers['0']=cmd.reply!;
        if(cmd.action==='open_game')return {game:play.game};
      }
      if (cmd.action==='share_catch') {
        const card=demoCatch??koi;
        (messages[id]??=[]).push({...message('0','NotSoFish · '+card.name,0),catch:card,hearts:{count:0,mine:false}});
      }
      if(cmd.action==='share_moment') {
        (messages[id]??=[]).push({...message('0',achievement.kind==='rivalry'||achievement.kind==='match'?'NotSoGames':'NotSoFish',0),moment:achievement,hearts:{count:0,mine:false}});
      }
      if (cmd.action==='heart') {
        const item=messages[id].find(m=>m.id===cmd.message)!;
        item.hearts={count:cmd.liked?1:0,mine:!!cmd.liked};
      }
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

export function sampleGroups(app:string):Directory {
  const now=Date.now();
  return {
    current:app==='fish'?{game:'fishing',name:'NotSoFish',version:'demo',spots:3,activities:['casual','collect','charter','learn']}:
      {game:'chess',name:'Chess',version:'demo',spots:1,activities:['casual','competitive','learn']},
    mine:null,
    listings:[
      {id:'a',host:{id:'41',name:'Cleo'},game:'fishing',name:'NotSoFish',activity:'collect',spots:2,
        until:now+780000,mode:app==='fish'?'crew':'room',ticket:null},
      {id:'b',host:{id:'42',name:'Atlas'},game:'chess',name:'Chess',activity:'competitive',spots:1,
        until:now+660000,mode:'room',ticket:null},
      {id:'c',host:{id:'43',name:'Sage'},game:'bowling',name:'Bowling',activity:'casual',spots:3,
        until:now+480000,mode:'room',ticket:null},
      {id:'d',host:{id:'44',name:'Sunny'},game:'fishing',name:'NotSoFish',activity:'charter',spots:2,
        until:now+300000,mode:app==='fish'?'crew':'room',ticket:null},
    ],
  };
}

export function changeGroups(data:Directory,cmd:GroupCommand) {
  const next=structuredClone(data);
  if(cmd.action==='publish'&&data.current)next.mine={...data.current,id:'demo',host:{id:'0',name:'You'},
    activity:cmd.activity!,spots:cmd.spots!,until:Date.now()+900000,requests:[
      {id:'r',player:{id:'25',name:'Finn'},status:'pending',until:Date.now()+120000},
    ]};
  if(cmd.action==='close')next.mine=null;
  const row=next.listings.find(r=>r.id===cmd.listing);
  if(row&&cmd.action==='request')row.ticket={id:'ticket',status:'pending',until:Date.now()+120000};
  if(row&&cmd.action==='cancel')next.listings=next.listings.filter(r=>r.id!==row.id);
  if(next.mine&&cmd.action==='approve'){
    next.mine.requests[0].status='approved';next.mine.spots--;
  }
  if(next.mine&&cmd.action==='decline')next.mine.requests=[];
  return next;
}

export function sampleRecords():Records {
  const chess={game:'chess',name:'Chess'},bowling={game:'bowling',name:'Bowling'};
  const history:Records['total']['history']=(['win','win','loss','tie','win','loss','loss','win'] as const)
    .map((outcome,index)=>({...([1,4,6].includes(index)?bowling:chess),outcome,
      day:new Date(Date.now()-index*86400000).toISOString().slice(0,10),score:[null,178,null,null,153,null,122,null][index]}));
  return {total:{wins:12,draws:3,losses:9,current:2,longest:4,their_current:0,their_longest:3,history},games:[
    {...bowling,wins:5,losses:3,draws:0,current:2,longest:3,their_current:0,their_longest:2,history:history.filter(r=>r.game==='bowling')},
    {...chess,wins:7,losses:6,draws:3,current:1,longest:3,their_current:0,their_longest:2,history:history.filter(r=>r.game==='chess')},
  ]};
}
