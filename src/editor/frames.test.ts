import { describe, expect, it } from 'vitest';

import { decodeFrame, encodeFrame, eventName, refusedCommand } from './frames';


describe('encodeFrame', () => {
  it('sends hello as IDENTIFY and ping as a HEARTBEAT', () => {
    expect(encodeFrame({op: 'hello', token: 't', locale: 'es'})).toEqual({op: 2, d: {token: 't', locale: 'es'}});
    expect(encodeFrame({op: 'ping'})).toEqual({op: 1, d: null});
  });

  it('sends everything else as a COMMAND', () => {
    expect(encodeFrame({op: 'game_join', game_id: 'g', watch: true})).toEqual({op: 3, t: 'GAME_JOIN', d: {game_id: 'g', watch: true}});
    expect(encodeFrame({op: 'set_param', step_id: 's', name: 'n', value: 1, op_id: 'o'})).toEqual({op: 3, t: 'SET_PARAM', d: {step_id: 's', name: 'n', value: 1, op_id: 'o'}});
  });
});


describe('decodeFrame', () => {
  it('reads an EVENT by its internal name', () => {
    expect(decodeFrame({op: 0, t: 'GAME_READY', d: {game_id: 'g', user_id: '1'}})).toEqual({t: 'game.ready', game_id: 'g', user_id: '1'});
    expect(decodeFrame({op: 0, t: 'LINUX_SESSIONS_CHANGED', d: {}})).toEqual({t: 'linux.sessions_changed'});
    expect(decodeFrame({op: 0, t: 'LOBBY_EDITED', d: {document_id: 'd'}})).toEqual({t: 'lobby_edited', document_id: 'd'});
    expect(decodeFrame({op: 0, t: 'ROOMS_CHANGED', d: {scope: 'global'}})).toEqual({t: 'rooms_changed', scope: 'global'});
  });

  it('reads HEARTBEAT_ACK as a pong', () => {
    expect(decodeFrame({op: 11, d: {now: 5}})).toEqual({t: 'pong', now: 5});
  });

  it('keeps the name over a field called t', () => {
    expect(decodeFrame({op: 0, t: 'GAME_STATE', d: {t: 'x'}})).toEqual({t: 'game.state'});
  });

  it("ignores what isn't an event", () => {
    for (const frame of [null, [], 'x', {t: 'READY', d: {}}, {op: 0, d: {}}, {op: 0, t: '', d: {}}, {op: 3, t: 'GAME_JOIN', d: {}}, {op: 2, d: {}}]) {
      expect(decodeFrame(frame)).toBeNull();
    }
  });
});


describe('names', () => {
  it('turns event names back into internal ones', () => {
    expect(eventName('GAME_GROUND_PROGRESS')).toBe('game.ground_progress');
    expect(eventName('READY')).toBe('ready');
  });

  it("reads a refusal's command", () => {
    expect(refusedCommand({command: 'GAME_DIVE_DIG'})).toBe('game_dive_dig');
    expect(refusedCommand({command: 'KICK'})).toBe('kick');
    expect(refusedCommand({})).toBeNull();
  });
});
