import { useMemo, useState } from 'react';

import { ModeChoice } from '@/activity-games/ModeChoice';
import type { ActivityFeed } from '@/activity-games/counts';
import type { RoomMember } from '@/editor/room';


// Dev-only interactive mock host for `/activity?mockChoice=1` (`&empty=1`, `&dm=1`, `&notice=1`, `&count=1|2|3`).
export function ActivityChoiceMockApp() {
  const params = new URLSearchParams(window.location.search);
  const empty = params.get('empty') === '1';
  const dm = params.get('dm') === '1';
  const hasNotice = params.get('notice') === '1';
  const count = Number(params.get('count') ?? (empty ? 0 : 2));
  const [ clicked, setClicked ] = useState<string | null>(null);

  const feed = useMemo<ActivityFeed>(() => {
    const baseMembers: Array<RoomMember> = [
      {user_id: 'mock-100', username: 'you', avatar_url: null, screen: null},
      {user_id: 'mock-201', username: 'mochi', avatar_url: null, screen: 'games', playing: {room_id: 'room-letter', game: 'letter_trail'}},
      {user_id: 'mock-202', username: 'beebo', avatar_url: null, screen: 'editor', editing: 'doc-1'},
      {user_id: 'mock-203', username: 'ferret', avatar_url: null, screen: 'games', playing: {room_id: 'room-chess', game: 'chess'}},
      {user_id: 'mock-204', username: 'quill', avatar_url: null, screen: 'editor'},
    ];
    const activeMembers: Array<RoomMember> = (empty)
      ? [baseMembers[0]]
      : (count === 1)
        ? [baseMembers[0], baseMembers[1], baseMembers[4]]
        : (count >= 3)
          ? baseMembers
          : [baseMembers[0], baseMembers[1], baseMembers[2], baseMembers[4]];
    return {
      you: 'mock-100',
      members: activeMembers,
      subscribe: () => () => undefined,
    };
  }, [empty, count]);

  return (
    <div className='contents'>
      <ModeChoice
        room={feed}
        lobbyCount={(empty) ? 0 : 2}
        notice={(hasNotice) ? 'That room has already closed.' : null}
        onEdit={() => setClicked('edit')}
        onGame={() => setClicked('games')}
        onRooms={{
          editor: () => setClicked('editor-rooms'),
          games: () => setClicked('game-rooms'),
        }}
        onJoin={async (target) => {
          await new Promise((resolve) => window.setTimeout(resolve, 350));
          setClicked(`join:${target.member.username}`);
        }}
        onYourSettings={() => setClicked('your-settings')}
        server={(dm) ? null : {guild: {id: '1100000000000000001', name: 'NotSoServer', icon: null}, onOpen: () => setClicked('server-settings')}}
      />
      {(clicked) ? (
        <div role='status' className='fixed right-3 bottom-3 rounded-lg border border-line-strong bg-surface-2 px-3 py-1.5 text-xs text-fg shadow-lg'>
          mock action: {clicked}
        </div>
      ) : null}
    </div>
  );
}
