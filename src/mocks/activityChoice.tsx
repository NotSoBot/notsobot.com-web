import { useEffect, useMemo, useState } from 'react';

import { ActivityPremiumModal } from '@/activity/ActivityPremiumModal';
import { ACTIVITY_SHELL_VERSION, type ActivityShell } from '@/activity/shell';
import { ModeChoice, type VoiceMusicProps } from '@/activity-games/ModeChoice';
import type { ActivityFeed } from '@/activity-games/counts';
import type { VoiceMusicQuickAction } from '@/activity-games/voiceMusic';
import type { RoomMember } from '@/editor/room';
import { setLocalVoiceSession } from '@/lib/activityVoice';
import type { GuildMusic, GuildMusicQueueItem } from '@/lib/api/types';


const MOCK_TRACKS: Array<GuildMusicQueueItem> = [
  {
    batch_id: null,
    batch_name: null,
    created: Date.now() - 120_000,
    guild_id: '1100000000000000001',
    id: '1400000000000000001',
    position: 0,
    source: 'opus',
    status: 'playing',
    track: {
      album: 'Melodrama',
      artist: 'Lorde',
      duration: 228_000,
      isrc: null,
      thumbnail: null,
      title: 'Green Light',
      url: null,
    },
    url: 'https://open.spotify.com/track/6ie2Bw3xLj2JcGowOlcMhb',
    user_id: 'mock-201',
  },
  {
    batch_id: null,
    batch_name: null,
    created: Date.now() - 90_000,
    guild_id: '1100000000000000001',
    id: '1400000000000000002',
    position: 1,
    source: 'opus',
    status: 'queued',
    track: {
      album: 'Pure Heroine',
      artist: 'Lorde',
      duration: 190_000,
      isrc: null,
      thumbnail: null,
      title: 'Royals',
      url: null,
    },
    url: 'https://open.spotify.com/track/2dLLR6qlu5UJ5gk0dKz0h3',
    user_id: 'mock-202',
  },
  {
    batch_id: null,
    batch_name: null,
    created: Date.now() - 60_000,
    guild_id: '1100000000000000001',
    id: '1400000000000000003',
    position: 2,
    source: 'opus',
    status: 'queued',
    track: {
      album: null,
      artist: 'Lorde',
      duration: 211_000,
      isrc: null,
      thumbnail: null,
      title: 'Ribs',
      url: null,
    },
    url: 'https://open.spotify.com/track/2MvvoeRt8NcOXWESkxWn3g',
    user_id: 'mock-203',
  },
];

function createMockGuildMusic(mode: string): GuildMusic {
  const idle = mode === 'idle';
  const paused = mode === 'paused' || mode === 'tabletop';
  const tabletop = mode === 'tabletop';
  return {
    crossfade: 0,
    current: (idle) ? null : MOCK_TRACKS[0],
    dj_only: true,
    dj_role_id: null,
    fair_queue: false,
    held_position: null,
    loop: 'off',
    max_duration: null,
    no_duplicates: false,
    pause_alone: true,
    pause_timeout: 180,
    premium: true,
    queue: (idle) ? [] : MOCK_TRACKS.slice(1),
    queue_limit: 1000,
    sound: {effects: (tabletop) ? [] : ['bassboost', 'nightcore'], tempo: 100, volume: 100},
    session: (idle) ? null : {
      channel_id: '1100000000000000001',
      effects: (tabletop) ? [] : ['bassboost', 'nightcore'],
      finished: false,
      guild_id: '1100000000000000001',
      mode: (tabletop) ? 'tabletop' : 'music',
      node_id: null,
      paused,
      paused_alone: false,
      position: 64_000,
      speed: (tabletop) ? 1 : 1.25,
      stay: true,
      tempo: 100,
      volume: 100,
    },
    stay: true,
    vote_pause: true,
    vote_resume: true,
    vote_skip: true,
  };
}

// Dev-only interactive mock host for `/activity?mockChoice=1`
// (`&empty=1`, `&dm=1`, `&crossServer=1`, `&notice=1`, `&count=1|2|3`, `&voice=1|idle|paused|tabletop|readonly|loading`, `&premium=1` with optional `&owned=1`).
export function ActivityChoiceMockApp() {
  const params = new URLSearchParams(window.location.search);
  const empty = params.get('empty') === '1';
  const dm = params.get('dm') === '1';
  const crossServer = params.get('crossServer') === '1';
  const hasNotice = params.get('notice') === '1';
  const voiceMode = params.get('voice');
  const count = Number(params.get('count') ?? (empty ? 0 : 2));
  const [ clicked, setClicked ] = useState<string | null>(null);
  const [ owned, setOwned ] = useState(false);
  const [ premiumOpen, setPremiumOpen ] = useState(() => params.get('premium') === '1');
  const [ mockMusic, setMockMusic ] = useState<GuildMusic>(() => createMockGuildMusic(voiceMode ?? '1'));
  const [ fetchedAt, setFetchedAt ] = useState(() => Date.now());
  const [ busyAction, setBusyAction ] = useState<VoiceMusicQuickAction | null>(null);

  useEffect(() => {
    setLocalVoiceSession({
      active: true,
      sessionId: 'mock-voice-session',
      channelId: '1100000000000000001',
      participants: [
        {user_id: 'mock-100', username: 'you', global_name: 'you', avatar: null, mute: false, deaf: false, self_mute: false, self_deaf: false, self_video: false},
        {user_id: 'mock-201', username: 'mochi', global_name: 'mochi', avatar: null, mute: false, deaf: false, self_mute: false, self_deaf: false, self_video: false},
        {user_id: 'mock-202', username: 'beebo', global_name: 'beebo', avatar: null, mute: false, deaf: false, self_mute: true, self_deaf: false, self_video: false},
      ],
      speakingUserIds: ['mock-201'],
      spatialAvailable: false,
    });
    const shell = {
      version: ACTIVITY_SHELL_VERSION,
      instanceId: 'mock-instance',
      openExternal: (url: string) => setClicked(`external:${url}`),
      openPremiumPicker: () => setPremiumOpen(true),
      openUserPopout: async (userId: string) => {
        setClicked(`popout:${userId}`);
        return true;
      },
      openUserProfile: async (userId: string) => {
        setClicked(`profile:${userId}`);
        return true;
      },
      openUserContextMenu: async (userId: string) => {
        setClicked(`context:${userId}`);
        return true;
      },
    } as unknown as ActivityShell;
    window.__nsbActivityShell = shell;
    return () => {
      setLocalVoiceSession(null);
      delete window.__nsbActivityShell;
    };
  }, []);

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

  const voiceMusic: VoiceMusicProps | null = (voiceMode) ? {
    channelName: 'Tavern Voice',
    guildName: (crossServer) ? 'Campaign Server' : 'NotSoServer',
    crossServer: dm || crossServer,
    music: (voiceMode === 'loading') ? null : mockMusic,
    loading: voiceMode === 'loading',
    fetchedAt,
    busyAction,
    error: null,
    editable: voiceMode !== 'readonly',
    onControl: async (action) => {
      setBusyAction(action);
      await new Promise((resolve) => window.setTimeout(resolve, 250));
      setMockMusic((prev) => {
        if (!prev.session) {
          return prev;
        }
        if (action === 'pause' || action === 'resume') {
          return {
            ...prev,
            session: {...prev.session, paused: action === 'pause'},
          };
        }
        const [ next, ...rest ] = prev.queue;
        return {
          ...prev,
          current: next ?? null,
          queue: rest.map((item, idx) => ({...item, position: idx + 1})),
          session: (next) ? {...prev.session, paused: false, position: 0} : null,
        };
      });
      setFetchedAt(Date.now());
      setBusyAction(null);
      setClicked(`music:${action}`);
    },
    onOpen: () => setClicked('voice-music-open'),
    onOpenTabletop: () => setClicked('voice-tabletop-open'),
  } : null;

  return (
    <div className='contents'>
      <ModeChoice
        room={feed}
        lobbyCount={(empty) ? 0 : 2}
        notice={(hasNotice) ? 'That room has already closed.' : null}
        onEdit={() => setClicked('edit')}
        onGame={() => setClicked('games')}
        onFish={params.get('fishAccess') === '1' ? () => setClicked('fish') : undefined}
        onRealmTable={params.get('realmTableBeta') === '1' ? () => setClicked('realm_table') : undefined}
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
        voiceMusic={voiceMusic}
      />
      {(premiumOpen) ? (
        <ActivityPremiumModal
          notice={owned ? 'owned' : null}
          onPurchase={async (skuId) => {
            await new Promise((resolve) => window.setTimeout(resolve, 200));
            if (params.get('owned') === '1') {
              setOwned(true);
              return 'cancelled';
            }
            setClicked(`purchase:${skuId}`);
            return 'purchased';
          }}
          onOpenExternal={(url) => setClicked(`external:${url}`)}
          onClose={() => setPremiumOpen(false)}
        />
      ) : null}
      {(clicked) ? (
        <div role='status' className='fixed right-3 bottom-3 rounded-lg border border-line-strong bg-surface-2 px-3 py-1.5 text-xs text-fg shadow-lg'>
          mock action: {clicked}
        </div>
      ) : null}
    </div>
  );
}
