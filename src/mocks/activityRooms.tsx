import { useMemo, useRef, useState } from 'react';

import deepfryPreview from '@/assets/logos/effects/deepfry.webp';
import rgbSplitPreview from '@/assets/logos/effects/rgb-split.webp';
import vaporwavePreview from '@/assets/logos/effects/vaporwave.webp';
import { GuideLinksProvider, HowToPlayButton } from '@/components/guides/GuideSheet';
import { GUIDE_SLUGS } from '@/content/guides';
import { createEditorApi, type EditorHost } from '@/editor/api';
import { EditorApp } from '@/editor/components/EditorApp';
import { LobbyList } from '@/editor/components/LobbyList';
import { LobbyPeople } from '@/editor/components/LobbyPeople';
import { CloseRoomDialog, LeaveRoomDialog, RoomSettingsDialog } from '@/editor/components/RoomModeration';
import { RoomInviteButton } from '@/editor/components/RoomInvite';
import type { RoomInviter } from '@/editor/invites';
import type { EditingResult, EditorRoom, ModerationResult, RoomEvent, RoomMember } from '@/editor/room';
import type { EditorCatalogue, EditorLobby } from '@/editor/types';
import { installDashboardMocks } from '@/mocks/dashboard';
import sampleImage from '@/mocks/dashboard/command-media/b1.png';
import sampleVideo from '@/mocks/dashboard/command-media/media.aiv.manipulation.adhd.mp4';
import catalogueJson from '@/mocks/dashboard/editorCatalogue.json';


// Dev-only interactive mock host for `/activity?mockRooms=1`:
// - `&empty=1`: empty room browser
// - `&error=1`: initial fetch failure with working Retry
// - `&notice=1`: warning notice banner at top
// - `&mod=1`: server moderator permissions across all rooms
// - `&view=controls`: renders the live EditorApp in a watch-only or owner group room + dialog triggers
// - `&watch=1` (with `&view=controls`): watch-only viewer mode
export function ActivityRoomsMockApp() {
  const params = new URLSearchParams(window.location.search);
  const empty = params.get('empty') === '1';
  const startError = params.get('error') === '1';
  const hasNotice = params.get('notice') === '1';
  const mod = params.get('mod') === '1';
  const viewControls = params.get('view') === 'controls';
  const watchMode = params.get('watch') === '1';

  const [ failFetch, setFailFetch ] = useState(startError);
  const failFetchRef = useRef(startError);
  failFetchRef.current = failFetch;
  const [ statusBanner, setStatusBanner ] = useState<string | null>(null);
  const [ dialog, setDialog ] = useState<'settings' | 'close' | 'leave' | null>(null);
  const [ deletedIds, setDeletedIds ] = useState<ReadonlySet<string>>(() => new Set());

  const mockCatalogue = useMemo(() => catalogueJson as unknown as EditorCatalogue, []);

  const { initialLobbies, members } = useMemo(() => {
    const baseMembers: Array<RoomMember> = [
      {user_id: 'mock-100', username: 'you', avatar_url: null, screen: 'editor', editing: (viewControls) ? '1900000000000000001' : null},
      {user_id: 'mock-201', username: 'mochi', avatar_url: null, screen: 'editor', editing: 'room-1'},
      {user_id: 'mock-202', username: 'beebo', avatar_url: null, screen: 'editor', editing: 'room-1'},
      {user_id: 'mock-203', username: 'ferret', avatar_url: null, screen: 'editor', editing: 'room-1'},
      {user_id: 'mock-204', username: 'quill', avatar_url: null, screen: 'editor', editing: 'room-2'},
      {user_id: 'mock-205', username: 'sorrel', avatar_url: null, screen: 'editor', editing: 'room-2'},
      ...Array.from({length: 10}, (_, index) => ({
        user_id: `mock-3${index}`,
        username: `pixel${index + 1}`,
        avatar_url: null,
        screen: 'editor' as const,
        editing: 'room-3',
      })),
      {user_id: 'mock-206', username: 'pebble', avatar_url: null, screen: 'editor', editing: 'room-5'},
      {user_id: 'mock-207', username: 'tangerine', avatar_url: null, screen: 'editor', editing: 'room-6'},
    ];

    const lobbies: Array<EditorLobby> = (empty) ? [] : [
      {
        id: 'room-1',
        name: 'Deep fried Friday',
        filename: 'b1.png',
        creator: {user_id: 'mock-201', username: 'mochi', avatar_url: null},
        kind: 'image',
        steps: ['deepfry', 'text', 'magik', 'vaporwave', 'rgb_split'],
        editors: baseMembers.filter((member) => member.editing === 'room-1'),
        limit: 10,
        locked: false,
        watch_only: false,
        preview: {url: deepfryPreview, width: 512, height: 512, framecount: 1, fps: 0, duration: 0, mimetype: 'image/webp'},
        user_id: 'mock-201',
        created: Date.now() - 1000 * 60 * 4,
      },
      {
        id: 'room-2',
        name: 'ADHD chaos loop',
        filename: 'adhd.mp4',
        creator: {user_id: 'mock-100', username: 'you', avatar_url: null},
        kind: 'video',
        steps: ['vaporwave', 'speed'],
        editors: baseMembers.filter((member) => member.editing === 'room-2'),
        limit: 10,
        locked: false,
        watch_only: true,
        preview: {url: sampleVideo, width: 512, height: 800, framecount: 90, fps: 15, duration: 6, mimetype: 'video/mp4'},
        user_id: 'mock-100',
        created: Date.now() - 1000 * 60 * 9,
      },
      {
        id: 'room-3',
        name: 'Packed banner squad',
        filename: 'banner.png',
        creator: {user_id: 'mock-30', username: 'pixel1', avatar_url: null},
        kind: 'image',
        steps: ['rgb_split'],
        editors: baseMembers.filter((member) => member.editing === 'room-3'),
        limit: 10,
        locked: false,
        watch_only: false,
        preview: {url: rgbSplitPreview, width: 512, height: 512, framecount: 1, fps: 0, duration: 0, mimetype: 'image/webp'},
        user_id: 'mock-30',
        created: Date.now() - 1000 * 60 * 14,
      },
      {
        id: 'room-4',
        name: 'Late night vocals',
        filename: 'vocoder_demo.m4a',
        creator: {user_id: 'mock-202', username: 'beebo', avatar_url: null},
        kind: 'audio',
        steps: [],
        editors: [],
        limit: 10,
        locked: false,
        watch_only: false,
        preview: null,
        user_id: 'mock-202',
        created: Date.now() - 1000 * 60 * 22,
      },
      {
        id: 'room-5',
        name: 'Secret meme lab',
        filename: null,
        creator: {user_id: 'mock-206', username: 'pebble', avatar_url: null},
        kind: 'image',
        steps: [],
        editors: baseMembers.filter((member) => member.editing === 'room-5'),
        limit: 10,
        locked: true,
        watch_only: true,
        preview: null,
        user_id: 'mock-206',
        created: Date.now() - 1000 * 60 * 30,
      },
      {
        id: 'room-6',
        name: 'My locked stash',
        filename: 'vapor_card.webp',
        creator: {user_id: 'mock-100', username: 'you', avatar_url: null},
        kind: 'image',
        steps: ['vaporwave', 'caption'],
        editors: baseMembers.filter((member) => member.editing === 'room-6'),
        limit: 10,
        locked: true,
        watch_only: false,
        preview: {url: vaporwavePreview, width: 512, height: 512, framecount: 1, fps: 0, duration: 0, mimetype: 'image/webp'},
        user_id: 'mock-100',
        created: Date.now() - 1000 * 60 * 42,
      },
    ];

    return {initialLobbies: lobbies, members: baseMembers};
  }, [empty, viewControls]);

  const activeLobbies = useMemo(
    () => initialLobbies.filter((lobby) => !deletedIds.has(lobby.id)),
    [initialLobbies, deletedIds],
  );

  const mockRoom = useMemo(() => {
    const listeners = new Set<(event: RoomEvent) => void>();
    const fakeRoom = {
      status: 'open' as const,
      you: (watchMode) ? 'mock-999' : 'mock-100',
      socketId: 'mock-socket-1',
      members,
      locks: {},
      lastClose: null,
      moderator: mod,
      isOpen: true,
      editingDocument: (viewControls) ? '1900000000000000001' : null,
      subscribe: (listener: (event: RoomEvent) => void) => {
        listeners.add(listener);
        return () => listeners.delete(listener);
      },
      onStatus: () => () => undefined,
      onGame: () => () => undefined,
      onPong: () => () => undefined,
      setScreen: () => undefined,
      sendMessage: () => true,
      ping: () => undefined,
      sendOp: () => 'op-1',
      lock: () => undefined,
      unlock: () => undefined,
      setEditing: async () => ({result: 'ok'} as EditingResult),
      editorsOf: (documentId: string | null) => (documentId) ? members.filter((member) => member.editing === documentId) : [],
      sendCursor: () => undefined,
      kick: async (_documentId: string, userId: string): Promise<ModerationResult> => {
        setStatusBanner(`kicked:${userId}`);
        return {ok: true};
      },
      closeLobby: async (documentId: string): Promise<ModerationResult> => {
        setDeletedIds((prev) => new Set([...prev, documentId]));
        for (const listener of listeners) {
          listener({t: 'lobby_closed', document_id: documentId, by: 'mock-100'});
        }
        setStatusBanner(`closed:${documentId}`);
        return {ok: true};
      },
      deleteLobby: async (documentId: string): Promise<ModerationResult> => {
        setDeletedIds((prev) => new Set([...prev, documentId]));
        for (const listener of listeners) {
          listener({t: 'lobby_deleted', document_id: documentId, by: 'mock-100'});
        }
        setStatusBanner(`deleted:${documentId}`);
        return {ok: true};
      },
      updateRoomSettings: async (_documentId: string, settings: {name: string, mode: 'public' | 'password', password?: string, watchOnly?: boolean}): Promise<ModerationResult> => {
        setStatusBanner(`saved-settings:${settings.name || '(untitled)'}:${settings.mode}:watch=${Boolean(settings.watchOnly)}`);
        return {ok: true};
      },
      render: () => undefined,
    };
    return fakeRoom as unknown as EditorRoom;
  }, [members, mod, viewControls, watchMode]);

  const mockHost = useMemo<EditorHost>(() => {
    installDashboardMocks();
    const realApi = createEditorApi(async <T, >(path: string) => {
      if (path.startsWith('/editor/activity/')) {
        if (failFetchRef.current) {
          throw new Error('Mock network offline');
        }
        return {
          instance_id: 'mock-instance',
          guild_id: '1100000000000000001',
          channel_id: '2200000000000000001',
          users: ['mock-100', 'mock-201'],
          launch: null,
          lobbies: activeLobbies,
          owner: true,
          locales: {setting: null, server_setting: null, server_discord: null},
        } as T;
      }
      if (path === '/editor/effects') {
        return mockCatalogue as T;
      }
      if (path.startsWith('/editor/documents/1900000000000000001')) {
        return {
          id: '1900000000000000001',
          user_id: (watchMode) ? 'mock-201' : 'mock-100',
          steps: [{id: 'sample1', effect: 'deepfry', hidden: false, params: {scale: 25, keep_transparency: true}}],
          version: 1,
          catalogue_version: 1,
          proxy: {url: sampleImage, width: 512, height: 512, framecount: 1, fps: 0, duration: 0, mimetype: 'image/png'},
          proxy_status: 'ready',
          source: {id: '19000000000000000010', filename: 'b1.png', urls: {cdn: sampleImage, vanity: sampleImage}},
          source_meta: {kind: 'image', width: 512, height: 512, framecount: 1, fps: 0, duration: 0, mimetype: 'image/png'},
          render_formats: ['image/png', 'image/webp', 'image/gif'],
          activity_instance_id: 'mock-instance',
          guild_id: '1100000000000000001',
          locked: true,
          watch_only: watchMode,
          lobby_name: 'Deep fried Friday',
          is_owner: !watchMode,
          can_edit: !watchMode,
          created: Date.now() - 1000 * 60 * 10,
          updated: new Date().toISOString(),
          expires_at: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        } as T;
      }
      throw new Error(`Unhandled mock request: ${path}`);
    });

    const inviter = (documentId: string): RoomInviter => ({
      kind: 'editor',
      create: async () => ({code: `mock-${documentId}`, expires_at: Date.now() + 86_400_000}),
      shareLink: async () => 'copied',
      post: async () => ({posted: true}),
      errorOf: () => null,
    });

    return {
      api: realApi,
      errorOf: (error) => (error instanceof Error ? {status: 500, code: null, message: error.message, body: null} : null),
      onLeave: () => setStatusBanner('left-editor'),
      leaveLabel: 'editor.session.lobbies',
      room: mockRoom,
      premiumUrl: 'https://notsobot.com/premium',
      templateUrl: (code) => `https://notsobot.com/editor/template/${code}`,
      fullscreen: true,
      fork: async () => {
        setStatusBanner('forked-room');
      },
      inviter,
    };
  }, [activeLobbies, mockCatalogue, mockRoom, watchMode]);

  const controlsEditors = useMemo(() => members.slice(0, 4), [members]);

  return (
    <GuideLinksProvider openExternal={(url) => window.open(url, '_blank', 'noopener')} slugs={GUIDE_SLUGS}>
      {(viewControls) ? (
        <div className='flex min-h-[var(--editor-height,100dvh)] flex-col bg-bg'>
          <div className='flex flex-wrap items-center justify-between gap-2 border-b border-line-strong bg-surface px-4 py-2 text-xs'>
            <div className='flex flex-wrap items-center gap-2'>
              <span className='font-semibold text-white'>Mock room controls:</span>
              <button type='button' className='btn btn-secondary btn-sm' onClick={() => setDialog('settings')}>Room settings</button>
              <button type='button' className='btn btn-secondary btn-sm' onClick={() => setDialog('close')}>Close room</button>
              <button type='button' className='btn btn-secondary btn-sm' onClick={() => setDialog('leave')}>Leave room</button>
            </div>
            <div className='flex items-center gap-2'>
              <LobbyPeople
                editors={controlsEditors}
                room={mockRoom}
                documentId='1900000000000000001'
                ownerId='mock-100'
                roomName='Deep fried Friday'
                lobbyName='Deep fried Friday'
                locked
                watchOnly={watchMode}
              />
              <RoomInviteButton inviter={mockHost.inviter!('1900000000000000001')}/>
            </div>
          </div>
          <EditorApp host={mockHost} documentId='1900000000000000001' catalogue={mockCatalogue}/>
          {(dialog === 'settings') ? (
            <RoomSettingsDialog room={mockRoom} documentId='1900000000000000001' name='Deep fried Friday' locked watchOnly={watchMode} onClose={() => setDialog(null)}/>
          ) : (dialog === 'close') ? (
            <CloseRoomDialog room={mockRoom} documentId='1900000000000000001' name='Deep fried Friday' onClose={() => setDialog(null)}/>
          ) : (dialog === 'leave') ? (
            <LeaveRoomDialog room={mockRoom} documentId='1900000000000000001' name='Deep fried Friday' onLeave={() => { setDialog(null); setStatusBanner('left-open'); }} onClose={() => setDialog(null)}/>
          ) : null}
        </div>
      ) : (
        <LobbyList
          host={mockHost}
          room={mockRoom}
          instanceId='mock-instance'
          initial={(failFetch) ? [] : activeLobbies}
          notice={(hasNotice) ? 'You lost your spot in that room, it filled up while you were reconnecting.' : null}
          onBack={{label: 'Back', run: () => setStatusBanner('back-to-choice')}}
          headerAside={<HowToPlayButton guide='media-editor' markUnseen className='-mr-2'/>}
          onNew={() => setStatusBanner('start-new-room')}
          onSolo={() => setStatusBanner('start-solo')}
          onJoin={async (documentId, password) => {
            await new Promise((resolve) => window.setTimeout(resolve, 200));
            if (documentId === 'room-5' && !password) {
              return {result: 'locked'};
            }
            if (documentId === 'room-5' && password !== '1234') {
              return {result: 'wrong'};
            }
            setStatusBanner(`joined:${documentId}`);
            return {result: 'ok'};
          }}
        />
      )}
      {(failFetch) ? (
        <button
          type='button'
          onClick={() => setFailFetch(false)}
          className='fixed bottom-3 left-3 z-40 rounded-lg border border-line-strong bg-surface-2 px-3 py-1.5 text-xs text-fg shadow-lg'
        >
          Mock: recover network (then press Retry)
        </button>
      ) : null}
      {(statusBanner) ? (
        <div role='status' className='fixed right-3 bottom-3 z-40 rounded-lg border border-line-strong bg-surface-2 px-3 py-1.5 text-xs text-fg shadow-lg'>
          mock action: {statusBanner}
        </div>
      ) : null}
    </GuideLinksProvider>
  );
}
