// @vitest-environment-options {"url":"https://123.discordsays.com/studio/"}
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { alphaActivity } from './gatewayRecovery';
import { EditorRoom } from './room';

const proxy = 'wss://123.discordsays.com/.proxy/gateway';
const session = {session_id: 'a'.repeat(24), generation: 1};
const hello = {instance_id: 'instance-1'};
const capabilities = ['resume_v1', 'presence_v1'];
const ready = {user_id: '1', socket_id: 'socket-1', lobbies: [], members: [], capabilities, ...session, resumed: false};

class Socket extends EventTarget {
  static OPEN = 1;
  static all: Socket[] = [];
  readyState = 0;
  sent: {op: number, t?: string, d: Record<string, unknown>}[] = [];

  constructor(public url: string) { super(); Socket.all.push(this); }
  open() { this.readyState = 1; this.dispatchEvent(new Event('open')); }
  send(text: string) { this.sent.push(JSON.parse(text)); }
  event(t: string, d: object) {
    this.dispatchEvent(new MessageEvent('message', {data: JSON.stringify({op: 0, t, d})}));
  }
  close() { this.readyState = 3; }
  drop(code = 1006) { this.close(); this.dispatchEvent(new CloseEvent('close', {code})); }
}

let room: EditorRoom;
let token: string;

function connect() {
  room = new EditorRoom(proxy, () => token, {hello});
  room.connect();
  return Socket.all[0];
}
function reconnect(current: Socket) {
  current.drop();
  vi.advanceTimersByTime(2000);
  const next = Socket.all.at(-1)!;
  expect(next).not.toBe(current);
  expect(next.url).toBe(proxy);
  next.open();
  return next;
}

beforeEach(() => {
  token = 'login';
  vi.useFakeTimers();
  vi.stubEnv('VITE_GATEWAY_ALPHA', '1');
  vi.stubGlobal('WebSocket', Socket);
  vi.stubGlobal('fetch', vi.fn());
  Socket.all = [];
});
afterEach(() => {
  room?.close();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('Discord shell and Studio collaboration', () => {
  it('keeps the original instance handshake and reconnect behavior by default', () => {
    vi.stubEnv('VITE_GATEWAY_ALPHA', '0');
    const first = connect();
    first.open();
    first.event('READY', ready);
    first.drop(4010);
    vi.advanceTimersByTime(1000);
    const next = Socket.all.at(-1)!;
    next.open();
    expect(next).not.toBe(first);
    expect(next.sent).toEqual([{op: 2, d: {...hello, token}}]);
  });

  it('recovers on the same proxy, refreshes the socket and reclaims the document without replaying edits', async () => {
    const first = connect();
    first.open();
    expect(first.sent).toEqual([{op: 2, d: {...hello, token, capabilities}}]);
    first.event('READY', {...ready, resume_gateway_url: 'wss://elsewhere.invalid/'});
    room.setScreen('editor');
    const editing = room.setEditing('document');
    first.event('EDITING', {document_id: 'document', locks: {step: '1'}});
    await expect(editing).resolves.toMatchObject({result: 'ok'});
    room.sendOp({op: 'remove', step_id: 'step'});
    expect(first.sent.at(-1)?.t).toBe('REMOVE');
    first.event('FRIENDS_INVALIDATE', {cursor: 'c'.repeat(24)});
    const second = reconnect(first);
    expect(second.sent).toEqual([{op: 2, d: {...hello, token, capabilities, resume: session, friends_cursor: 'c'.repeat(24)}}]);
    first.event('READY', {...ready, generation: 99});
    second.event('READY', {...ready, socket_id: 'socket-2', resumed: true, generation: 2});
    expect(room.socketId).toBe('socket-2');
    expect(room.locks).toEqual({});
    expect(second.sent.slice(1)).toEqual([
      {op: 3, t: 'SCREEN', d: {screen: 'editor'}},
      {op: 3, t: 'EDITING', d: {document_id: 'document'}},
    ]);
    const third = reconnect(second);
    expect(third.sent[0].d.resume).toEqual({...session, generation: 2});
    third.event('READY', {...ready, capabilities: []});
    expect(reconnect(third).sent).toEqual([{op: 2, d: {...hello, token, capabilities}}]);
    expect(fetch).not.toHaveBeenCalled();
  });

  it('drops hints and social subscriptions on a changed token', () => {
    const first = connect();
    first.open();
    first.event('READY', ready);
    expect(room.recovery.presenceFor(token)).toBe(true);
    first.event('FRIENDS_INVALIDATE', {cursor: 'c'.repeat(24)});
    token = 'renewed';
    expect(room.recovery.presenceFor(token)).toBe(false);
    expect(reconnect(first).sent).toEqual([{op: 2, d: {...hello, token, capabilities}}]);
  });

  it('stops the displaced socket without contesting the new session', () => {
    const first = connect();
    first.open();
    first.event('READY', ready);
    first.drop(4010);
    vi.advanceTimersByTime(60_000);
    expect(room.status).toBe('denied');
    expect(Socket.all).toHaveLength(1);
  });

  it('will not redirect a proxy login or open another region', () => {
    for (const url of [proxy + '/', proxy + '?id=1', proxy.replace('123', '543'), 'wss://gateway.nsb.gg/']) {
      expect(alphaActivity(url)).toBe(false);
    }
    const first = connect();
    first.url = 'wss://unlisted.invalid/';
    first.open();
    expect(first.sent).toEqual([]);
    expect(first.readyState).toBe(3);
  });

  it.each([{generation: 0}, {generation: 1.1}, {session_id: 'invalid'}, {resumed: 'yes'}, {capabilities: []}])(
    'will not replay malformed or unnegotiated state %o', fields => {
      const first = connect();
      first.open();
      first.event('READY', {...ready, ...fields});
      expect(reconnect(first).sent[0].d.resume).toBeUndefined();
    });
});
