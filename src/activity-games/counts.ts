import { useEffect, useState } from 'react';

import type { EditorRoom, RoomMember } from '@/editor/room';

import { GAMES } from './catalog';
import type { GameKind } from './protocol';


// What's going on in this server's Activity (or this dm's), for the start screen: how many people are editing media and
// how many are in the games (their client says where they are, the room's `members` carry it), and who's in a room to
// join. Live: members come over the socket


export type ActivityFeed = Pick<EditorRoom, 'subscribe' | 'members' | 'you'>;

// someone else here who's in a room the start screen can take you to: a lobby they're editing, or a game room
export type JoinTarget =
  | {kind: 'editor', member: RoomMember, documentId: string}
  | {kind: 'room', member: RoomMember, roomId: string, game: GameKind};

// people editing media: starting an edit or in one (a lobby they're in counts too)
export function countEditing(members: Array<RoomMember>): number {
  return members.filter((member) => member.screen === 'editor' || Boolean(member.editing)).length;
}

// people in the games: anywhere in the games half (the Games tab, a solo game, a room list) or in a game room
export function countPlaying(members: Array<RoomMember>): number {
  return members.filter((member) => member.screen === 'games' || Boolean(member.playing)).length;
}


// `count` of the members here, live, null until the socket's said who's in
function useMemberCount(room: ActivityFeed, count: (members: Array<RoomMember>) => number): number | null {
  const [ value, setValue ] = useState<number | null>(() => (room.members.length) ? count(room.members) : null);
  useEffect(() => {
    if (room.members.length) {
      setValue(count(room.members));
    }
    return room.subscribe((event) => {
      if (event.t === 'ready' || event.t === 'members') {
        setValue(count(event.members));
      }
    });
  }, [room, count]);
  return value;
}

// people editing media here (the start screen's Edit card)
export function useEditingCount(room: ActivityFeed): number | null {
  return useMemberCount(room, countEditing);
}

// people in the games here (the start screen's Games card)
export function usePlayingCount(room: ActivityFeed): number | null {
  return useMemberCount(room, countPlaying);
}


// how many people the start screen offers to join, the busiest rooms first
export const JOIN_TARGETS_SHOWN = 3;

// The others here who are in a room (`members`, the api's: `editing` a lobby, `playing` a game room), each once. Ones in
// the same room as someone already listed are left out, the busier rooms go first, a game they can't open (a newer
// client's) is skipped. `first`: whose launch message they pressed Join on (the entry point's, its launch's
// `joined_user_id`), their room goes first and its row is theirs
export function joinTargets(members: Array<RoomMember>, you: string | null, first: string | null = null): Array<JoinTarget> {
  const counts = new Map<string, number>();
  const targets: Array<JoinTarget> = [];
  let firstKey: string | null = null;
  for (const member of members) {
    if (member.user_id === you) {
      continue;
    }
    const playing = member.playing;
    const known = (playing) ? GAMES.find((game) => game.id === playing.game) : undefined;
    const target: JoinTarget | null = (member.editing) ? {kind: 'editor', member, documentId: member.editing}
      : (playing && known) ? {kind: 'room', member, roomId: playing.room_id, game: known.id} : null;
    if (!target) {
      continue;
    }
    const key = joinTargetKey(target);
    const seen = counts.get(key) ?? 0;
    counts.set(key, seen + 1);
    if (member.user_id === first && firstKey === null) {
      firstKey = key;
      if (seen) {
        // someone else in their room was listed before them: the row shows them instead
        const index = targets.findIndex((listed) => joinTargetKey(listed) === key);
        targets[index] = target;
      }
    }
    if (!seen) {
      targets.push(target);
    }
  }
  // stable: the same count keeps the socket's order
  return targets.sort((a, b) => {
    const aKey = joinTargetKey(a);
    const bKey = joinTargetKey(b);
    if (aKey === firstKey || bKey === firstKey) {
      return (aKey === firstKey) ? -1 : 1;
    }
    return (counts.get(bKey) ?? 0) - (counts.get(aKey) ?? 0);
  });
}

export function joinTargetKey(target: JoinTarget): string {
  return (target.kind === 'editor') ? `editor:${target.documentId}` : `room:${target.roomId}`;
}

// `joinTargets`, live, empty until the socket's said who's in
export function useJoinTargets(room: ActivityFeed, first: string | null = null): Array<JoinTarget> {
  const [ targets, setTargets ] = useState<Array<JoinTarget>>(() => joinTargets(room.members, room.you, first));
  useEffect(() => {
    setTargets(joinTargets(room.members, room.you, first));
    return room.subscribe((event) => {
      if (event.t === 'ready' || event.t === 'members') {
        setTargets(joinTargets(event.members, room.you, first));
      }
    });
  }, [room, first]);
  return targets;
}

