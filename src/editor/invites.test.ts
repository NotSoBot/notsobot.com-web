import { describe, expect, it } from 'vitest';

import type { EditorRequest } from './api';
import { createInvitesApi, createRoomDirectInviter, DirectInviteError, joinSecretCode, joinSecretOf } from './invites';
import type { RoomEvent, RoomMember } from './room';


describe('createInvitesApi', () => {
  it('posts an invite in chat on the invites’ own route, its code in the path', async () => {
    const calls: Array<{path: string, options: unknown}> = [];
    const request = (async (path: string, options?: unknown) => {
      calls.push({path, options});
      return {posted: false, reason: 'permissions'};
    }) as EditorRequest;
    expect(await createInvitesApi(request).post('abc-DEF_12', 'i-1', 'es')).toEqual({posted: false, reason: 'permissions'});
    expect(calls).toEqual([{
      path: '/activity/invites/abc-DEF_12/post',
      options: {method: 'POST', body: {instance_id: 'i-1', locale: 'es'}, timeout: 60 * 1000},
    }]);
  });
});


describe('profile Join secrets', () => {
  it('round-trips an invite code', () => {
    expect(joinSecretOf('abcDEF-12_34')).toBe('invite:abcDEF-12_34');
    expect(joinSecretCode(joinSecretOf('abcDEF-12_34'))).toBe('abcDEF-12_34');
  });

  it('ignores anything that is not an invite', () => {
    expect(joinSecretCode('template:abc')).toBeNull();
    expect(joinSecretCode('invite:no spaces allowed')).toBeNull();
    expect(joinSecretCode('invite:')).toBeNull();
    expect(joinSecretCode(undefined)).toBeNull();
    expect(joinSecretCode(42)).toBeNull();
  });
});


describe('createRoomDirectInviter', () => {
  function fakeSocketRoom(members: Array<RoomMember>) {
    const listeners = new Set<(event: RoomEvent) => void>();
    const sent: Array<Record<string, unknown>> = [];
    return {
      you: '100',
      members,
      sent,
      emit(event: RoomEvent) {
        for (const fn of [...listeners]) {
          fn(event);
        }
      },
      subscribe(listener: (event: RoomEvent) => void) {
        listeners.add(listener);
        return () => {
          listeners.delete(listener);
        };
      },
      sendMessage(message: Record<string, unknown>) {
        sent.push(message);
        return true;
      },
    };
  }

  it('deduplicates multi-socket members, excludes yourself, and marks who is already in the room', () => {
    const room = fakeSocketRoom([
      {user_id: '100', username: 'you', avatar_url: null},
      {user_id: '200', username: 'mochi', avatar_url: null, playing: null},
      {user_id: '200', username: 'mochi', avatar_url: null, playing: {room_id: 'room-1', game: 'pool'}},
      {user_id: '300', username: 'beebo', avatar_url: null, playing: {room_id: 'other', game: 'chess'}},
    ]);
    const direct = createRoomDirectInviter(room, {kind: 'game', roomId: 'room-1', scopeKind: 'server'});
    expect(direct.members()).toEqual([
      {user_id: '200', username: 'mochi', avatar_url: null, premium_tier: undefined, inRoom: true},
      {user_id: '300', username: 'beebo', avatar_url: null, premium_tier: undefined, inRoom: false},
    ]);
  });

  it('sends invite_send with op_id and resolves on invite_sent or rejects on matching error', async () => {
    const room = fakeSocketRoom([{user_id: '300', username: 'beebo', avatar_url: null}]);
    const direct = createRoomDirectInviter(room, {kind: 'game', roomId: 'room-1', scopeKind: 'chat'});
    const pendingOk = direct.send('300');
    expect(room.sent).toHaveLength(1);
    const opId1 = room.sent[0].op_id as string;
    expect(room.sent[0]).toEqual({op: 'invite_send', op_id: opId1, kind: 'game', room_id: 'room-1', target_user_id: '300'});
    room.emit({t: 'invite_sent', op_id: opId1, kind: 'game', room_id: 'room-1', target_user_id: '300', expires_at: 12345});
    await expect(pendingOk).resolves.toBeUndefined();

    const pendingErr = direct.send('300');
    const opId2 = room.sent[1].op_id as string;
    room.emit({t: 'error', op_id: opId2, code: 30010, message: 'Slow down'});
    await expect(pendingErr).rejects.toEqual(new DirectInviteError('Slow down', 30010));
  });
});
