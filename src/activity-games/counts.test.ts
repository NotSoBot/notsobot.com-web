import { act } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import type { RoomEvent, RoomMember } from '@/editor/room';
import { renderHook, unmountAll } from '@/test/renderHook';

import { gameInfo } from './catalog';
import { countEditing, countPlaying, editingMembers, joinTargetKey, joinTargets, otherMembers, playingMembers, useActivityPresence, useGameAccess, useJoinTargets, usePlayingCount, type ActivityFeed } from './counts';
import { ROOM_GAMES } from './roomGames';


function member(user_id: string, fields: Partial<RoomMember> = {}): RoomMember {
  return {user_id, username: `user${user_id}`, avatar_url: null, ...fields};
}


describe('joinTargets', () => {
  it('lists the others in a lobby or a game room, never you', () => {
    const targets = joinTargets([
      member('1', {editing: 'lobby1'}),
      member('2', {playing: {room_id: 'room1', game: 'letter_trail'}}),
      member('3', {screen: 'editor'}),
      member('4', {screen: null}),
      member('9', {editing: 'lobby2'}),
    ], '9');
    expect(targets.map(joinTargetKey)).toEqual(['editor:lobby1', 'room:room1']);
    expect(targets[1]).toMatchObject({kind: 'room', roomId: 'room1', game: 'letter_trail'});
  });

  it('lists a room once, the busiest first', () => {
    const targets = joinTargets([
      member('1', {editing: 'lobby1'}),
      member('2', {playing: {room_id: 'room1', game: 'flag_guesser'}}),
      member('3', {playing: {room_id: 'room1', game: 'flag_guesser'}}),
    ], null);
    expect(targets.map(joinTargetKey)).toEqual(['room:room1', 'editor:lobby1']);
    expect(targets[0].member.user_id).toBe('2');
  });

  it('lists someone in any room game the games half has, Drop Four, Mancala and Spill too', () => {
    const members = ROOM_GAMES.map((game, index) => member(String(index + 1), {playing: {room_id: `room${index}`, game: game.id}}));
    const games = joinTargets(members, null).map((target) => (target.kind === 'room') ? target.game : null);
    expect(games).toEqual(ROOM_GAMES.map((game) => game.id));
    expect(games).toEqual(expect.arrayContaining(['drop_four', 'mancala', 'spill']));
    // each row names its own game ("Playing Drop Four"), never the fallback's
    for (const game of ROOM_GAMES) {
      expect(gameInfo(game.id).title).toBe(game.title);
    }
  });

  it('skips a game this client has never heard of', () => {
    expect(joinTargets([member('1', {playing: {room_id: 'room1', game: 'not_a_real_game'}})], null)).toEqual([]);
  });

  it('puts the room of whose Join it was first, with their row', () => {
    const members = [
      member('1', {editing: 'lobby1'}),
      member('2', {editing: 'lobby1'}),
      member('3', {playing: {room_id: 'room1', game: 'letter_trail'}}),
      member('4', {playing: {room_id: 'room2', game: 'flag_guesser'}}),
      member('5', {playing: {room_id: 'room2', game: 'flag_guesser'}}),
    ];
    // the quietest room goes first
    expect(joinTargets(members, null, '3').map(joinTargetKey)).toEqual(['room:room1', 'editor:lobby1', 'room:room2']);
    // someone else in their room was listed before them: the row is theirs
    const [ target ] = joinTargets(members, null, '2');
    expect(joinTargetKey(target)).toBe('editor:lobby1');
    expect(target.member.user_id).toBe('2');
  });

  it('keeps the usual order when whose Join it was is in no room, or is you', () => {
    const members = [
      member('1', {editing: 'lobby1'}),
      member('2', {playing: {room_id: 'room1', game: 'letter_trail'}}),
      member('3', {playing: {room_id: 'room1', game: 'letter_trail'}}),
      member('4', {screen: 'games'}),
    ];
    const usual = joinTargets(members, null).map(joinTargetKey);
    expect(joinTargets(members, null, '4').map(joinTargetKey)).toEqual(usual);
    expect(joinTargets(members, null, '9').map(joinTargetKey)).toEqual(usual);
    expect(joinTargets(members, '1', '1').map(joinTargetKey)).toEqual(['room:room1']);
  });

  it('takes the lobby when a member is in both (two tabs)', () => {
    const [ target ] = joinTargets([member('1', {editing: 'lobby1', playing: {room_id: 'room1', game: 'letter_trail'}})], null);
    expect(joinTargetKey(target)).toBe('editor:lobby1');
  });

  it('shows fishing rooms only with independent fishing access', () => {
    const members = [member('1', {playing: {room_id: 'fish1', game: 'fishing'}}) as unknown as RoomMember];
    expect(joinTargets(members, null, null, false)).toEqual([]);
    expect(joinTargets(members, null, null, true)).toMatchObject([{kind: 'room', roomId: 'fish1', game: 'fishing'}]);
  });
});



describe('countEditing and countPlaying', () => {
  const members = [
    member('1', {screen: 'editor'}),
    member('2', {editing: 'lobby1'}),
    member('3', {screen: 'games'}),
    member('4', {playing: {room_id: 'room1', game: 'letter_trail'}}),
    // on the start screen or the settings: neither
    member('5', {screen: null}),
    member('6'),
  ];

  it('counts whoever is starting or in an edit', () => {
    expect(countEditing(members)).toBe(2);
  });

  it('counts whoever is anywhere in the games, solo games and the Games tab too', () => {
    expect(countPlaying(members)).toBe(2);
  });

  it('splits editing, playing, and other Activity members cleanly', () => {
    expect(editingMembers(members).map((m) => m.user_id)).toEqual(['1', '2']);
    expect(playingMembers(members).map((m) => m.user_id)).toEqual(['3', '4']);
    expect(otherMembers(members, '3').map((m) => m.user_id)).toEqual(['1', '2', '4', '5', '6']);
  });
});

describe('useActivityPresence', () => {
  afterEach(() => {
    unmountAll();
  });

  it('starts unready when empty and tracks editing, playing, and others over socket events', () => {
    const feed = new FakeFeed();
    feed.you = '9';
    const { result } = renderHook(() => useActivityPresence(feed));
    expect(result.current).toEqual({ready: false, editing: [], playing: [], fishing: [], others: []});
    feed.emit({
      t: 'ready',
      user_id: '9',
      socket_id: 's',
      lobbies: [],
      members: [
        member('1', {editing: 'lobby1'}),
        member('2', {playing: {room_id: 'room1', game: 'chess'}}),
        member('3', {playing: {room_id: 'fish1', game: 'fishing'}}) as unknown as RoomMember,
        member('9', {screen: null}),
      ],
    });
    expect(result.current.ready).toBe(true);
    expect(result.current.editing.map((m) => m.user_id)).toEqual(['1']);
    expect(result.current.playing.map((m) => m.user_id)).toEqual(['2', '3']);
    expect(result.current.fishing.map((m) => m.user_id)).toEqual(['3']);
    expect(result.current.others.map((m) => m.user_id)).toEqual(['1', '2', '3']);
  });
});


// ---- usePlayingCount, on real React ----

class FakeFeed implements ActivityFeed {
  members: Array<RoomMember> = [];
  you: string | null = null;
  readonly listeners = new Set<(event: RoomEvent) => void>();
  subscribe(listener: (event: RoomEvent) => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
  emit(event: RoomEvent) {
    act(() => {
      for (const listener of this.listeners) {
        listener(event);
      }
    });
  }
}

describe('useGameAccess', () => {
  afterEach(unmountAll);

  it('keeps Realm Table and fishing independent and lets owners open both', () => {
    const feed = Object.assign(new FakeFeed(), {fishAccess: false, realmTableBeta: false});
    const { result, rerender } = renderHook((owner: boolean) => [
      useGameAccess(feed, 'fishAccess', owner),
      useGameAccess(feed, 'realmTableBeta', owner),
    ], {initialProps: false, strict: true});
    expect(result.current).toEqual([false, false]);
    feed.realmTableBeta = true;
    feed.emit({t: 'realm_table_access', realm_table_beta: true});
    expect(result.current).toEqual([false, true]);
    feed.fishAccess = true;
    feed.emit({t: 'fish_access', fish_access: true});
    expect(result.current).toEqual([true, true]);
    feed.realmTableBeta = false;
    feed.emit({t: 'realm_table_access', realm_table_beta: false});
    expect(result.current).toEqual([true, false]);
    rerender(true);
    expect(result.current).toEqual([true, true]);
  });

  it('updates the launcher and existing fishing rooms together without waiting for a new roster', () => {
    const feed = Object.assign(new FakeFeed(), {fishAccess: false, realmTableBeta: false});
    feed.members = [member('1', {playing: {game: 'fishing', room_id: 'cove'}})];
    const { result, rerender } = renderHook((owner: boolean) => {
      const allowed = useGameAccess(feed, 'fishAccess', owner);
      const rooms = useJoinTargets(feed, null, allowed);
      return {allowed, rooms: rooms.map(joinTargetKey)};
    }, {initialProps: false, strict: true});
    expect(result.current).toEqual({allowed: false, rooms: []});
    for (const allowed of [true, false]) {
      feed.fishAccess = allowed;
      feed.emit({t: 'fish_access', fish_access: allowed});
      expect(result.current).toEqual({allowed, rooms: allowed ? ['room:cove'] : []});
    }
    rerender(true);
    expect(result.current).toEqual({allowed: true, rooms: ['room:cove']});
  });
});

describe('usePlayingCount', () => {
  afterEach(() => {
    unmountAll();
  });

  it('is unknown until the socket says who is in, then follows it', () => {
    const feed = new FakeFeed();
    const { result } = renderHook(() => usePlayingCount(feed));
    expect(result.current).toBeNull();
    feed.emit({t: 'ready', user_id: '9', socket_id: 's', lobbies: [], members: [member('1', {screen: 'games'}), member('2')]});
    expect(result.current).toBe(1);
    feed.emit({t: 'members', members: [member('1', {screen: 'games'}), member('2', {screen: 'games'})]});
    expect(result.current).toBe(2);
    feed.emit({t: 'members', members: [member('1', {screen: 'editor'})]});
    expect(result.current).toBe(0);
  });

  it('starts from the members the socket already has', () => {
    const feed = new FakeFeed();
    feed.members = [member('1', {playing: {room_id: 'room1', game: 'flag_guesser'}})];
    const { result } = renderHook(() => usePlayingCount(feed), {strict: true});
    expect(result.current).toBe(1);
  });

  it('stops listening once unmounted', () => {
    const feed = new FakeFeed();
    const { unmount } = renderHook(() => usePlayingCount(feed));
    unmount();
    expect(feed.listeners.size).toBe(0);
  });
});
