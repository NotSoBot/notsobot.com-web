import type { DiscordSDK } from '@discord/embedded-app-sdk';
import { useEffect, useMemo, useRef, useState } from 'react';

import { ModeChoice } from '@/activity-games/ModeChoice';
import { useGameAccess } from '@/activity-games/counts';
import { FishFrame, StudioFrame } from '@/activity/ActivityShell';
import { DirectInviteToastHost } from '@/activity/DirectInviteToastHost';
import { createFishContract } from '@/activity/fishContract';
import { KeptFrame, useKeptFrame } from '@/activity/keptFrame';
import { studioEditLaunch } from '@/activity/launch';
import type { Phase } from '@/activity/phase';
import { ACTIVITY_SHELL_VERSION, type ActivityShell } from '@/activity/shell';
import { createStudioContract } from '@/activity/studioContract';
import { EditorRoom, type RoomMember } from '@/editor/room';


// Dev mocks only: `/activity?mockShell=1` is the shell's mode choice with a fake `window.__nsbActivityShell` (no
// Discord, no socket: the room never connects), and the real `StudioFrame`. Edit (and Editor rooms) goes to the
// `studio_frame` phase the way the shell does (`studioEditLaunch`); the frame loads `/studio/`, which the dev server
// only serves with `VITE_DEV_STUDIO_HALF_PROXY` set (vite.config.ts): without it the frame shows what's there, the
// shell's own "missing mapping" page. `&lobbies=1`: a room is running, Edit opens the room list
const MEMBERS: Array<RoomMember> = [
  {user_id: 'mock-100', username: 'you', avatar_url: null, screen: null},
  {user_id: 'mock-202', username: 'beebo', avatar_url: null, screen: 'editor', editing: 'doc-1'},
  {user_id: 'mock-204', username: 'quill', avatar_url: null, screen: 'editor'},
];

export function ActivityShellMockApp() {
  const params = new URLSearchParams(window.location.search);
  const hasLobbies = params.get('lobbies') === '1';
  const owner = params.get('owner') === '1';
  const initialFishAccess = params.get('fishAccess') === '1';
  const initialTableAccess = params.get('realmTableBeta') === '1';
  const mockInvite = params.get('mockInvite') === '1';
  const inRoom = params.get('inRoom') === '1';
  const [ phase, setPhase ] = useState<Phase>({kind: 'choice'});
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const [ studioFrame ] = useState(() => new KeptFrame(5 * 60 * 1000));
  const [ fishFrame ] = useState(() => new KeptFrame(5 * 60 * 1000));
  const onStudio = phase.kind === 'studio_frame';
  const onFish = phase.kind === 'fish_frame';
  const studioMounted = useKeptFrame(studioFrame, onStudio);
  const fishMounted = useKeptFrame(fishFrame, onFish);
  const [ log, setLog ] = useState<Array<string>>([]);

  const room = useMemo(() => {
    const fake = new EditorRoom('ws://127.0.0.1:9/mock', () => 'mock-token');
    fake.fishAccess = initialFishAccess;
    fake.realmTableBeta = initialTableAccess;
    const members: Array<RoomMember> = MEMBERS.map((entry) => (
      (entry.user_id === 'mock-100' && inRoom)
        ? {...entry, screen: 'games', playing: {room_id: 'pool-room-1', game: 'pool'}}
        : entry
    ));
    Object.assign(fake, {you: 'mock-100', members});
    return fake;
  }, [inRoom, initialFishAccess, initialTableAccess]);
  const fishAccess = useGameAccess(room, 'fishAccess', owner);
  const realmTableAccess = useGameAccess(room, 'realmTableBeta', owner);

  useEffect(() => {
    if (!mockInvite) {
      return;
    }
    const emit = (event: Record<string, unknown>) => {
      const listeners = (room as unknown as {listeners: Set<(ev: unknown) => void>}).listeners;
      for (const fn of listeners) {
        fn(event);
      }
    };
    const timer = window.setTimeout(() => {
      emit({
        t: 'invite_received',
        code: 'mockDirect01',
        kind: 'game',
        room_id: 'room-chess-1',
        name: 'Friday Club',
        game: 'chess',
        game_name: 'Chess',
        locked: true,
        watch_only: false,
        inviter: {user_id: 'mock-202', username: 'beebo', avatar_url: null},
        expires_at: Date.now() + 24 * 60 * 60 * 1000,
      });
      emit({
        t: 'invite_received',
        code: 'mockDirect02',
        kind: 'game',
        room_id: 'room-ground-2',
        name: 'Dev field',
        game: 'clear_ground',
        game_name: 'Minesweeper',
        locked: false,
        watch_only: false,
        inviter: {user_id: 'mock-204', username: 'quill', avatar_url: null},
        expires_at: Date.now() + 24 * 60 * 60 * 1000,
      });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [mockInvite, room]);

  useEffect(() => {
    const note = (text: string) => setLog((current) => [...current.slice(-5), text]);
    const sdk = {
      instanceId: 'mock-instance',
      platform: 'desktop',
      commands: {},
      subscribe: async () => undefined,
      unsubscribe: async () => undefined,
    } as unknown as DiscordSDK;
    const taken = new WeakSet<Phase>();
    const studio = createStudioContract({
      phase: () => phaseRef.current,
      taken,
      setPhase,
      savePage: (page) => note(`reportStudioPage ${JSON.stringify(page)}`),
      sdk,
      lobbies: () => [],
    });
    const fish = createFishContract({
      phase: () => phaseRef.current,
      taken,
      setPhase,
      savePage: (page) => note(`reportFishPage ${JSON.stringify(page)}`),
    });
    const shell: ActivityShell = {
      version: ACTIVITY_SHELL_VERSION,
      sdk,
      instanceId: 'mock-instance',
      guildId: '1100000000000000001',
      owner,
      get realmTableBeta() { return room.realmTableBeta; },
      get fishAccess() { return owner || room.fishAccess; },
      locales: null,
      token: () => 'mock-token',
      room,
      withSdkAuth: (command) => command(),
      openExternal: (url) => window.open(url, '_blank', 'noopener'),
      setPresence: ({ activity }) => note(`setPresence ${JSON.stringify(activity)?.slice(0, 80)}`),
      takeLaunch: () => null,
      back: (notice) => setPhase({kind: 'choice', notice}),
      onShown: (listener) => {
        const bucket = (phaseRef.current.kind === 'fish_frame') ? fishFrame.shownListeners : studioFrame.shownListeners;
        bucket.add(listener);
        return () => {
          bucket.delete(listener);
        };
      },
      ...studio.contract,
      ...fish.contract,
      takeStudioLaunch: () => {
        const launch = studio.contract.takeStudioLaunch();
        note(`takeStudioLaunch ${JSON.stringify(launch)}`);
        return launch;
      },
    };
    window.__nsbActivityShell = shell;
    return () => {
      studio.clear();
      fish.clear();
      delete window.__nsbActivityShell;
    };
  }, [room, studioFrame, fishFrame, owner]);

  return (
    <div className='contents' data-state={phase.kind}>
      {(phase.kind === 'choice') ? (
        <ModeChoice
          room={room}
          notice={phase.notice}
          lobbyCount={(hasLobbies) ? 1 : 0}
          onEdit={() => setPhase({kind: 'studio_frame', launch: studioEditLaunch(hasLobbies)})}
          onGame={() => setLog((current) => [...current.slice(-5), 'games (not in this mock)'])}
          onRealmTable={realmTableAccess ? () => setLog((current) => [...current.slice(-5), 'open realm_table']) : undefined}
          onFish={(fishAccess) ? () => setPhase({kind: 'fish_frame', launch: {screen: 'cove'}}) : undefined}
          onRooms={{
            editor: () => setPhase({kind: 'studio_frame', launch: {screen: 'lobbies'}}),
            games: () => setLog((current) => [...current.slice(-5), 'game rooms (not in this mock)']),
          }}
        />
      ) : null}
      {(studioMounted) ? <StudioFrame shown={onStudio} frameRef={() => undefined}/> : null}
      {(fishMounted) ? <FishFrame shown={onFish} frameRef={() => undefined}/> : null}
      <DirectInviteToastHost
        room={room}
        lobbies={[]}
        onJoinInvite={(code) => setLog((current) => [...current.slice(-5), `joinInvite ${code}`])}
      />
      {(log.length) ? (
        <div role='status' data-mock-log className='pointer-events-none fixed right-3 bottom-3 z-50 max-w-[90vw] rounded-lg border border-line-strong bg-surface-2/95 px-3 py-1.5 font-mono text-[11px] text-fg shadow-lg'>
          {log.map((line, index) => <div key={index} className='truncate'>{line}</div>)}
        </div>
      ) : null}
    </div>
  );
}
