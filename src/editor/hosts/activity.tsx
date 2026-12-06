import { Common, DiscordSDK, Platform, RPCErrorCodes, patchUrlMappings } from '@discord/embedded-app-sdk';
import { Component, Suspense, useCallback, useEffect, useReducer, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';

import { ModeChoice } from '@/activity-games/ModeChoice';
import { ActivityLoading, loadingMountedAt, useLoadingHandoff } from '@/activity/ActivityLoading';
import { stageOfStep } from '@/activity/loadingStage';
import { emitActivityMusicEvent, useActivityVoiceMusic } from '@/activity-games/voiceMusic';
import {
  ACTIVITY_SHELL_VERSION,
  GAMES_HALF_PATH,
  type ActivityOrientationLockOptions,
  type ActivityScreenOrientation,
  type ActivitySignal,
  type ActivityThermalState,
  type GamesLaunch,
  type GamesSavedPage,
} from '@/activity/shell';
import { tokenStorage } from '@/auth/tokenStorage';
import { GuideLinksProvider, HowToPlayButton } from '@/components/guides/GuideSheet';
import { GUIDE_SLUGS } from '@/content/guides';
import { FullPageMessage } from '@/components/ui/FullPageMessage';
import { Spinner } from '@/components/ui/Spinner';
import { anySignal, timeoutSignal } from '@/lib/abort';
import {
  normalizeScreenOrientation,
  normalizeThermalState,
  setLocalHardwareAcceleration,
  setLocalOrientation,
  setLocalThermalState,
  subscribeSdkLayoutMode,
  toSdkOrientationLock,
} from '@/lib/activityHardware';
import { translate, useI18n } from '@/i18n';
import type { UserGuild } from '@/lib/api/types';
import { cn } from '@/lib/utils';

import { createEditorApi, EditorErrorCodes, pathId, type EditorApiError, type EditorHost, type EditorRequest, type RoomSettings } from '../api';
import { EditorApp } from '../components/EditorApp';
import { activityLanguage, applyActivityLocales } from '../activityLanguage';
import { activityLog, isOwnerDevice, rememberOwnerDevice } from '../activityLog';
import { ActivityLogCorner } from '../components/ActivityLogButton';
import { INVITE_CUSTOM_ID, joinSecretCode, type RoomInviteKind, type RoomInviter } from '../invites';
import { ConnectionNotice } from '../components/ConnectionNotice';
import { LobbyList } from '../components/LobbyList';
import { StartScreen } from '../components/StartScreen';
import { EditorRoom, type EditingResult, type RoomMember } from '../room';
import { localizedSiteUrl } from '../siteLinks';
import { PipView, useCompactLayout, usePipStatus, type LayoutSubscriber } from './pip';
import { PresenceSender, presenceOf, presenceSession, type PresenceActivityInput } from './presence';
import { ActivityToken } from './activityToken';
import { PROFILE_STATUS_SCOPE, ProfileStatusController, profileStatusChoice } from './profileStatus';
import { traceIncoming, traceOutgoing, traceStart } from './sdkTrace';
import { renderAttachment, shareContent } from './shareContent';
import { nsbPageUrl } from '../nsbLinks';
import { StartupLog } from '../components/StartupLog';
import type { EditorActivityVoiceChannel, EditorDocument, EditorLobby, EditorTemplate } from '../types';
import { useCatalogue } from '../useCatalogue';
import { carriedFlagGameOf, inviteScreen, launchInviteCode, launchLinkedGame, launchPromoCode, launchScreen, launchSharedGame, launchTemplateCode, TEMPLATE_CUSTOM_ID, type ActivityLaunchScreen, type CarriedFlagGame, type SharedGame } from './activityLaunch';
import {
  ACTIVITY_PAGE_HEARTBEAT_MS,
  initialGamesPageOf,
  launchStampOf,
  loadRestorableActivityPage,
  saveActivityPage,
  savedPageOfPhase,
  validateServerSettingsPath,
  validateUserSettingsPath,
  type ActivityLaunchStamp,
  type ActivityPageScope,
  type SavedActivityPage,
} from './activityPage';
import { isSamePhase, nextPhase, PHASE_SCREENS, type Phase, type Step } from './activityPhase';
import { LaunchRecorder, launchMetricsBody, launchOs, sendLaunchMetrics } from './launchMetrics';


// The media editor as a Discord Activity (activity.html). Discord loads it through its proxy with the url mapping
// `/` → `<site>/activity`, so the page can only reach the outside through other mappings: `/api` → notsobot.api and
// `/cdn-nsb-gg` → cdn.nsb.gg (both set in the developer portal). Flow:
// sdk ready → `POST /auth/activity` with no code (our user token from who Discord's proxy signed onto the request, no
// consent screen; kept in memory: storage inside Discord's iframe can't be relied on) → the instance's launch context
// and lobbies → its room. If that sign-in fails: authorize (a code) → `POST /auth/activity {code}` → sdk authenticate,
// as before. Otherwise the sdk is only `authenticate`d once a command needs it (`ensureSdkAuth` below).
// A channel's activity has any number of group edits ("lobbies", up to MAX_INSTANCE_LOBBIES), each up to
// ROOM_MAX_EDITORS editors and optionally locked with a password, plus solo edits nobody else sees


// requests through Discord's proxy, the `/api` url mapping. The site's api client is set to it too (src/activity.tsx),
// for the Server and Your settings' dashboard pages
export const API_BASE = '/.proxy/api';
const URL_MAPPINGS = [{prefix: '/cdn-nsb-gg', target: 'cdn.nsb.gg'}];
const SITE_URL = 'https://notsobot.com';

const PREMIUM_URL = `${SITE_URL}/premium`;
// only who they are (Discord's "Access your username, avatar and banner"): the api checks the instance and the server
// with the bot's token, nothing needs their server list. Plus their profile line's permission once they've turned it
// on (./profileStatus): the api's code exchange only checks `identify` is among what was granted
const SCOPES: Array<'identify'> = ['identify'];
const STATUS_SCOPES: Array<'identify' | typeof PROFILE_STATUS_SCOPE> = [...SCOPES, PROFILE_STATUS_SCOPE];

// how long the games half's frame stays loaded, hidden, after they leave it (`GamesFrame`)
const GAMES_FRAME_KEEP = 5 * 60 * 1000;


// The server's dashboard pages (the mode choice's Server settings) and your own (Your settings), only downloaded when
// they're opened. A chunk that didn't load says so with a way back instead of taking the whole Activity down
const loadServerSettings = async () => (await import('@/activity-games/server/ServerSettingsScreen')).ServerSettingsScreen;
const loadUserSettings = async () => (await import('@/activity-games/user/UserSettingsScreen')).UserSettingsScreen;

// a screen's download. `lazy` kept one that failed for as long as the Activity ran, every reopen showing the failure
// again without asking
type LoadedScreen<T> =
  | {status: 'loading'}
  | {status: 'ready', Screen: T}
  | {status: 'failed'};

// Downloads a screen when it's opened and shows it (`children`): asked for again every time it's opened, and on Retry
function SettingsLoader<T>({ name, load, onBack, children }: {
  // for the console
  name: string,
  load: () => Promise<T>,
  onBack: () => void,
  children: (Screen: T) => ReactNode,
}) {
  const { t } = useI18n();
  const [ loaded, setLoaded ] = useState<LoadedScreen<T>>({status: 'loading'});
  const [ attempt, setAttempt ] = useState(0);
  useEffect(() => {
    let alive = true;
    load().then((Screen) => {
      if (alive) {
        setLoaded({status: 'ready', Screen});
      }
    }).catch((error) => {
      console.warn(`[editor activity] ${name} failed to load`, error);
      if (alive) {
        setLoaded({status: 'failed'});
      }
    });
    return () => {
      alive = false;
    };
  }, [load, name, attempt]);

  switch (loaded.status) {
    case 'loading':
      return <FullPageMessage><Spinner/></FullPageMessage>;
    case 'failed':
      return (
        <FullPageMessage title={t('route_error.chunk')}>
          <div className='flex flex-wrap items-center justify-center gap-2'>
            <button
              type='button'
              className='btn btn-secondary'
              onClick={() => {
                setLoaded({status: 'loading'});
                setAttempt((value) => value + 1);
              }}
            >
              {t('common.retry')}
            </button>
            <button type='button' className='btn btn-secondary' onClick={onBack}>{t('games.choice.back')}</button>
          </div>
        </FullPageMessage>
      );
    case 'ready':
      // anything in them that suspends has the same spinner to fall back on
      return (
        <Suspense fallback={<FullPageMessage><Spinner/></FullPageMessage>}>
          {children(loaded.Screen)}
        </Suspense>
      );
  }
}


class ActivityRequestError extends Error {
  constructor(readonly status: number, readonly body: Record<string, unknown> | null) {
    super(String(body?.message || `Request failed with status ${status}`));
  }

  get code(): number | null {
    return (typeof this.body?.code === 'number') ? this.body.code : null;
  }
}


function activityErrorOf(error: unknown): EditorApiError | null {
  if (error instanceof ActivityRequestError) {
    return {status: error.status, code: error.code, message: error.message, body: error.body};
  }
  return null;
}

const MAX_VALIDATION_DETAIL_LENGTH = 200;

function formatValidationErrors(errors: unknown): string | null {
  if (!errors || typeof errors !== 'object' || Array.isArray(errors)) {
    return null;
  }
  const parts: Array<string> = [];
  const visit = (node: Record<string, unknown>, path: string, depth: number) => {
    if (depth > 6) {
      return;
    }
    const fieldErrors = node._errors;
    if (Array.isArray(fieldErrors)) {
      for (const item of fieldErrors) {
        if (item && typeof item === 'object' && !Array.isArray(item)) {
          const message = (item as Record<string, unknown>).message;
          if (typeof message === 'string' && message.trim()) {
            parts.push((path) ? `${path}: ${message.trim()}` : message.trim());
          }
        }
      }
    }
    for (const [ key, child ] of Object.entries(node)) {
      if (key === '_errors' || !child || typeof child !== 'object' || Array.isArray(child)) {
        continue;
      }
      visit(child as Record<string, unknown>, (path) ? `${path}.${key}` : key, depth + 1);
    }
  };
  visit(errors as Record<string, unknown>, '', 0);
  if (!parts.length) {
    return null;
  }
  const joined = parts.join('; ');
  return (joined.length > MAX_VALIDATION_DETAIL_LENGTH)
    ? `${joined.slice(0, MAX_VALIDATION_DETAIL_LENGTH - 3)}...`
    : joined;
}


function createActivityRequest(getToken: () => string | null): EditorRequest {
  return async <T, >(path: string, options: Parameters<EditorRequest>[1] = {}): Promise<T> => {
    const url = new URL(API_BASE + path, window.location.origin);
    for (const [ key, value ] of Object.entries(options.query ?? {})) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    }
    const headers = new Headers(options.headers);
    headers.set('accept', 'application/json');
    const token = getToken();
    if (token) {
      // the api takes a prefix-less authorization as a user token
      headers.set('authorization', token);
    }
    let body: BodyInit | undefined;
    if (options.body instanceof FormData) {
      body = options.body;
    } else if (options.body !== undefined) {
      headers.set('content-type', 'application/json');
      body = JSON.stringify(options.body);
    }
    const timeout = timeoutSignal(options.timeout ?? 15 * 1000);
    const response = await fetch(url, {
      method: options.method ?? 'GET',
      headers,
      body,
      signal: (options.signal) ? anySignal([options.signal, timeout]) : timeout,
      keepalive: options.keepalive,
    });
    if (!response.ok) {
      let data: Record<string, unknown> | null = null;
      try {
        data = await response.json();
      } catch {
        // not json (the proxy's own error page)
      }
      throw new ActivityRequestError(response.status, data);
    }
    if (response.status === 204) {
      return undefined as T;
    }
    return await response.json() as T;
  };
}


// the app's id: the activity runs on `<client_id>.discordsays.com`, so the beta and main apps share one build
function clientIdFromHost(): string | null {
  const match = window.location.hostname.match(/^(\d+)\.discordsays\.com$/);
  return match?.[1] ?? import.meta.env.VITE_DISCORD_CLIENT_ID ?? null;
}


// `POST /auth/activity`: `access_token` (Discord's, for the sdk's `authenticate` and the share upload) only with a code
interface ActivityLogin {
  token: string,
  access_token?: string,
}

// what Discord's rpc answers a command the sdk isn't `authenticate`d for ("Not authenticated or invalid scope"), or
// one whose token it no longer takes
const SDK_AUTH_ERRORS: ReadonlySet<number> = new Set([RPCErrorCodes.INVALID_PERMISSIONS, RPCErrorCodes.INVALID_TOKEN]);

function isSdkAuthError(error: unknown): boolean {
  const code = (error as {code?: unknown} | null)?.code;
  return typeof code === 'number' && SDK_AUTH_ERRORS.has(code);
}

// `failed`'s `data-failure` is its message without this (`not_in_discord`, `failed`, `not_ready`, `denied`)
const FAILURE_PREFIX = 'editor.activity.';

// how long Discord's handshake gets, the sdk's `ready` waits for good
const READY_WAIT = 20 * 1000;

function readyWithin(sdk: DiscordSDK, ms: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error('timed out')), ms);
    sdk.ready().then(() => {
      window.clearTimeout(timer);
      resolve();
    }, (error) => {
      window.clearTimeout(timer);
      reject(error);
    });
  });
}

// thrown in a startup whose effect was cleaned up (in dev, StrictMode's first run): it stops where it is, quietly
const CANCELLED = Symbol('cancelled');

const HW_ACCEL_WAIT = 1500;

function createSignalStore<T>(initial: T): {
  signal: ActivitySignal<T>,
  set: (value: T) => void,
  clear: () => void,
} {
  let current = initial;
  const listeners = new Set<() => void>();
  return {
    signal: {
      snapshot: () => current,
      subscribe: (listener) => {
        listeners.add(listener);
        return () => {
          listeners.delete(listener);
        };
      },
    },
    set: (value) => {
      if (Object.is(current, value)) {
        return;
      }
      current = value;
      for (const listener of [...listeners]) {
        listener();
      }
    },
    clear: () => listeners.clear(),
  };
}


// what startup set up, for the screens
interface ActivitySetup {
  instanceId: string,
  // the server it's running in, null in a dm (and an App Channel outside one)
  guildId: string | null,
  // the voice channel this Activity runs in (or the user is connected to in this server), null outside voice
  voiceChannel: EditorActivityVoiceChannel | null,
  // the Activity's one socket: the editor's rooms and the flag game
  room: EditorRoom,
  // the group's host (the room) and a solo document's (no room: its edits must never reach a lobby's)
  group: EditorHost,
  solo: EditorHost,
  // the lobby list as of the socket's last `ready` (startup's until then), without the ones closed or deleted since
  lobbies: Array<EditorLobby>,
  // whether a room is running right now, as far as the socket has said: the choice's Edit opens the room list then
  hasLobbies: () => boolean,
  // what they launched on: Edit Media's media (filled in on the start screen) and a template
  mediaUrl: string | null,
  // how it was launched (`edit_media`, `edit_avatar`, `games`, ... see ./activityLaunch)
  surface: string | null,
  // the entry point's Join: whose launch message it was on (the api only says while the launch is fresh), the choice's
  // "Jump in with someone" lists them first
  joinedUserId: string | null,
  template: EditorTemplate | null,
  // into a lobby, if there's room in it (`ROOM_MAX_EDITORS`) and the password's right (or with a redeemed invite to it).
  // `from`: the phase that asked (the one on screen when it's left out). Somewhere else by the time it's answered and
  // they aren't moved, and their spot in it is let go
  enterLobby: (documentId: string, password?: string, fill?: boolean, invite?: string, from?: Phase) => Promise<EditingResult>,
  // a NotSoBot owner, who sees the connection logs (../components/ActivityLogButton)
  owner: boolean,
  // a room's Invite dialog (../invites.ts)
  inviter: (kind: RoomInviteKind, roomId: string) => RoomInviter,
}


function ActivityEditor({ host, documentId, fill = false }: {host: EditorHost, documentId: string, fill?: boolean}) {
  const { t } = useI18n();
  const { catalogue, error, retry } = useCatalogue(host);
  // the effect catalogue, before the editor's own root (../components/EditorApp) can say anything: the same states
  if (error) {
    return (
      <div data-state='failed' data-failure='catalogue' className='contents'>
        <FullPageMessage title={t('editor.catalogue_error')}>
          <div className='flex flex-wrap items-center justify-center gap-2'>
            <button type='button' className='btn btn-secondary' onClick={retry}>{t('common.retry')}</button>
            {/* out of the edit (a room's spot is let go) rather than only trying again */}
            {(host.onLeave) ? <button type='button' className='btn btn-secondary' onClick={host.onLeave}>{t(host.leaveLabel ?? 'editor.back')}</button> : null}
          </div>
        </FullPageMessage>
      </div>
    );
  }
  if (!catalogue) {
    return <div data-state='loading' className='contents'><FullPageMessage><Spinner/></FullPageMessage></div>;
  }
  return <EditorApp key={documentId} host={host} documentId={documentId} catalogue={catalogue} askInputs={fill}/>;
}


// Discord's client loads an App Channel as a "frame" with `surface=1` (EmbeddedSurfaceType.APP_CHANNEL) and the channel
// in the query, and `instance_id` set to the placeholder `example-cl-instance` rather than left out (the docs say it's
// empty, the client says otherwise, read from discord-webarchive 2026-11-26). A voice channel Activity's url has no
// `surface`, so that's what tells them apart, never `sdk.instanceId`
const APP_CHANNEL_SURFACE = '1';

function isAppChannelFrame(): boolean {
  return new URLSearchParams(window.location.search).get('surface') === APP_CHANNEL_SURFACE;
}


// a first screen (./activityLaunch) as a phase, with why they're there (an invite that couldn't be opened)
function screenPhase(screen: ActivityLaunchScreen, notice?: string): Phase {
  switch (screen) {
    case 'start':
      return {kind: 'start', mode: 'public'};
    case 'games':
      // `/games` opens the games half on its Games tab, a game invite that couldn't be opened on its rooms (with why)
      return {kind: 'games_frame', launch: (notice) ? {screen: 'rooms', notice} : {screen: 'tab'}};
    case 'flag_guesser':
      // Open in Activity on the in-chat Flag Guesser: straight to its rooms
      return {kind: 'games_frame', launch: {screen: 'rooms', game: 'flag_guesser', notice}};
    case 'editor':
      return {kind: 'lobbies', notice};
    case 'choice':
      return {kind: 'choice', notice};
  }
}


// The first screen after sign-in, from how they launched it (./activityLaunch): something launched on (media or a
// template) is a new edit, `/games` the game rooms, `/editor` (and its Join) the editor's rooms even with none running
// yet (its New button is right there), the app launcher the mode choice, Open in Activity on the in-chat Flag Guesser a
// room continuing it (`carry`, the room list without one), Play on a game's result straight into that game (`game`). A
// room invite is opened before this (see below)
function firstPhase(launch: {surface: string | null, launchedOn: boolean, carry: CarriedFlagGame | null, game: SharedGame | null}): Phase {
  const screen = launchScreen(launch.surface, launch.launchedOn);
  if (screen === 'games' && launch.game) {
    return {kind: 'games_frame', launch: {screen: 'solo', game: launch.game}};
  }
  // Open in Activity on the in-chat game the bot knew about: a room continuing it, offered before the room list
  if (screen === 'flag_guesser' && launch.carry) {
    return {kind: 'games_frame', launch: {screen: 'carry', carry: launch.carry}};
  }
  return screenPhase(screen);
}


// Something threw while a screen was rendering: React takes the whole tree down, which inside Discord is a blank frame
// with nothing to press. This says so instead, with Reload
class ActivityErrorBoundary extends Component<{children: ReactNode}, {crashed: boolean}> {
  state = {crashed: false};

  static getDerivedStateFromError(): {crashed: boolean} {
    return {crashed: true};
  }

  componentDidCatch(error: unknown): void {
    console.error('[editor activity] a screen failed to render', error);
  }

  render(): ReactNode {
    return (this.state.crashed) ? <ActivityCrashed/> : this.props.children;
  }
}

function ActivityCrashed() {
  const { t } = useI18n();
  return (
    <div className='contents' data-state='crashed'>
      <FullPageMessage title={t('route_error.title')}>
        <button type='button' className='btn btn-secondary' onClick={() => window.location.reload()}>{t('common.reload')}</button>
      </FullPageMessage>
      {(isOwnerDevice()) ? <ActivityLogCorner/> : null}
    </div>
  );
}


export function ActivityApp() {
  return <ActivityErrorBoundary><ActivityScreens/></ActivityErrorBoundary>;
}


function ActivityScreens() {
  const { t } = useI18n();
  const [ phase, changePhase ] = useReducer(nextPhase, {kind: 'loading', step: 'sdk'});
  // to another screen. `from`: the phase that asked for it, when it comes later than the press (see `PhaseChange`)
  const setPhase = useCallback((to: Phase, from?: Phase) => changePhase({to, from}), []);
  // the phase as of the last render, for the room's listener (set up once at startup) and for what's answered later
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const pageMetaRef = useRef<{scope: ActivityPageScope, stamp: ActivityLaunchStamp} | null>(null);
  const gamesPageRef = useRef<GamesSavedPage | null>(null);
  const lastGamesPhaseRef = useRef<Phase | null>(null);
  const settingsPathRef = useRef<string | null>(null);
  const lastSettingsPhaseRef = useRef<Phase | null>(null);
  if (phase.kind === 'games_frame') {
    if (lastGamesPhaseRef.current !== phase) {
      lastGamesPhaseRef.current = phase;
      gamesPageRef.current = initialGamesPageOf(phase.launch);
    }
  } else {
    lastGamesPhaseRef.current = null;
    gamesPageRef.current = null;
  }
  if (phase.kind === 'server_settings' || phase.kind === 'user_settings') {
    if (lastSettingsPhaseRef.current !== phase) {
      lastSettingsPhaseRef.current = phase;
      settingsPathRef.current = phase.initialPath ?? null;
    }
  } else {
    lastSettingsPhaseRef.current = null;
    settingsPathRef.current = null;
  }
  const persistCurrentPage = useCallback(() => {
    const meta = pageMetaRef.current;
    if (!meta) {
      return;
    }
    const saved = savedPageOfPhase(phaseRef.current, {
      gamesPage: gamesPageRef.current,
      settingsPath: settingsPathRef.current,
    });
    if (saved) {
      saveActivityPage({...meta, page: saved});
    }
  }, []);
  const [ setup, setSetup ] = useState<ActivitySetup | null>(null);
  // the loading frame fading out over the first screen
  const handoff = useLoadingHandoff(phase.kind === 'loading');
  // refs and state, not memos: the startup effect below runs again if one of these is ever made anew
  // the api token (./activityToken): set at sign-in, in `tokenStorage` too, signed in again when the site's api client
  // drops it
  const [ token ] = useState(() => new ActivityToken({
    store: tokenStorage,
    signIn: async () => (await createActivityRequest(() => null)<ActivityLogin>('/auth/activity', {method: 'POST', body: {locale: navigator.language || undefined}})).token,
    log: (text) => activityLog.add('startup', text),
  }));
  const [ api ] = useState(() => createEditorApi(createActivityRequest(token.get)));
  // a renewal on its way: the settings screens keep what they show meanwhile
  const renewing = useSyncExternalStore(token.subscribeRenewing, token.isRenewing);
  // discord's layout mode once the sdk can be asked, and whether that (or the window's size) makes it the compact view
  const [ layoutSubscriber, setLayoutSubscriber ] = useState<LayoutSubscriber | null>(null);
  const compact = useCompactLayout(layoutSubscriber);
  // their Discord profile's line (./presence), once the sdk's ready
  const [ presence, setPresence ] = useState<PresenceSender | null>(null);
  // where they are, said over the socket for everyone's start screen counts
  const roomScreen = PHASE_SCREENS[phase.kind];
  useEffect(() => {
    setup?.room.setScreen(roomScreen);
  }, [setup, roomScreen]);
  // The games half's frame (`GamesFrame`): in the page while it's on screen and kept there, hidden, for GAMES_FRAME_KEEP
  // after they leave it. Coming back meanwhile shows the same frame at once, its page told to render its screens again
  // (src/activity/shell.ts `onShown`). `frame`: whether it's on screen, kept or gone, as of the last change
  const onGames = phase.kind === 'games_frame';
  const [ frameKept, setFrameKept ] = useState(false);
  const frame = useRef<'gone' | 'shown' | 'kept'>('gone');
  // the games half's page listening for `onShown`, let go with the frame
  const [ shownListeners ] = useState(() => new Set<() => void>());
  useEffect(() => {
    if (onGames) {
      if (frame.current === 'kept') {
        for (const listener of [...shownListeners]) {
          try {
            listener();
          } catch (error) {
            console.warn('[editor activity] games half failed to show again', error);
          }
        }
      }
      frame.current = 'shown';
      setFrameKept(true);
      return;
    }
    if (frame.current !== 'shown') {
      return;
    }
    frame.current = 'kept';
    const timer = window.setTimeout(() => {
      frame.current = 'gone';
      shownListeners.clear();
      setFrameKept(false);
    }, GAMES_FRAME_KEEP);
    return () => window.clearTimeout(timer);
  }, [onGames, shownListeners]);
  // the server as they see it on the dashboard: `activityGuild` lets any guild member open the server's Music panel
  // from a voice channel, while `settingsGuild` keeps the mode choice's footer `Server settings` button gated to
  // servers where they have at least one editable permission (`PRODUCT.md`). Asked once after startup, non-blocking
  const setupGuildId = setup?.guildId ?? null;
  const setupVoiceChannel = setup?.voiceChannel ?? null;
  const [ activityGuild, setActivityGuild ] = useState<UserGuild | null>(null);
  useEffect(() => {
    if (!setupGuildId) {
      setActivityGuild(null);
      return;
    }
    let alive = true;
    createActivityRequest(token.get)<UserGuild>(`/users/@me/guilds/${pathId(setupGuildId)}`).then((guild) => {
      if (alive) {
        setActivityGuild(guild);
      }
    }).catch((error) => console.warn('[editor activity] server lookup failed', error));
    return () => {
      alive = false;
    };
  }, [setupGuildId, token]);
  const settingsGuild = (activityGuild && Object.values(activityGuild.editable).some(Boolean)) ? activityGuild : null;
  const voiceMusic = useActivityVoiceMusic({
    enabled: phase.kind === 'choice' && Boolean(setupVoiceChannel) && Boolean(activityGuild),
    guildId: activityGuild?.id ?? null,
    request: createActivityRequest(token.get),
  });

  useEffect(() => {
    if (!setup) {
      return;
    }
    persistCurrentPage();
  }, [setup, phase, persistCurrentPage]);

  useEffect(() => {
    if (!setup) {
      return;
    }
    const timer = window.setInterval(persistCurrentPage, ACTIVITY_PAGE_HEARTBEAT_MS);
    const onUnload = () => persistCurrentPage();
    window.addEventListener('pagehide', onUnload);
    window.addEventListener('beforeunload', onUnload);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('pagehide', onUnload);
      window.removeEventListener('beforeunload', onUnload);
    };
  }, [setup, persistCurrentPage]);

  useEffect(() => {
    const bootAt = Date.now();
    // looked up when used, not as of startup: the language can switch once the context says (../activityLanguage)
    const t = translate;
    let alive = true;
    let room: EditorRoom | null = null;
    let presence: PresenceSender | null = null;
    let profileStatus: ProfileStatusController | null = null;
    // the SDK trace (./sdkTrace), stopped once startup is through
    let stopTrace = () => {};
    // a profile Join's invite (below): kept until the first screen when it comes before, opened at once after
    let pendingJoin: string | null = null;
    let onJoin: ((code: string) => void) | null = null;
    let stopJoin = () => {};
    // the games half's listeners for a new launch while it's on screen (src/activity/shell.ts `onLaunch`)
    const launchListeners = new Set<(launch: GamesLaunch) => void>();
    const layoutModeStore = createSignalStore<number | null>(null);
    const thermalStore = createSignalStore<ActivityThermalState>('nominal');
    const orientationStore = createSignalStore<ActivityScreenOrientation | null>(null);
    const hwAccelStore = createSignalStore<boolean | null>(null);
    let stopHardwareEvents = () => {};
    let applyOrientationLock: (lock: ActivityOrientationLockOptions) => void = () => {};
    // when each step began and ended (./launchMetrics), page start = 0; the owners' log gets each step's time
    const recorder = new LaunchRecorder((done, ms) => activityLog.add('startup', `step ${done} took ${ms} ms`));
    let sdkPlatform: string | null = null;
    let launchSurface: string | null = null;
    let restored = false;
    // the launch's one summary to the api: the first screen or the failure, whichever comes first. Nothing in the dev mocks
    // or outside Discord (no api to ask there)
    const report = (failure: string | null) => {
      if (recorder.finished) {
        return;
      }
      recorder.finish(performance.now(), failure !== null);
      if (import.meta.env.VITE_DASHBOARD_MOCKS === 'true' || failure === 'not_in_discord') {
        return;
      }
      const body = launchMetricsBody({
        recorder,
        failure,
        platform: sdkPlatform,
        os: launchOs(),
        surface: launchSurface,
        splashMs: loadingMountedAt(),
        restored,
        shellVersion: ACTIVITY_SHELL_VERSION,
      });
      activityLog.add('startup', `launch ${body.outcome} in ${body.total_ms} ms (${body.path ?? 'no sign-in'})`);
      sendLaunchMetrics(createActivityRequest(token.get), body);
    };
    const fail = (message: Extract<Phase, {kind: 'failed'}>['message'], detail?: string, tag?: string) => {
      if (alive) {
        report(`${message.slice(FAILURE_PREFIX.length)}${(tag) ? `:${tag}` : ''}`);
        setPhase({kind: 'failed', message, detail});
      }
    };
    // (the cast: `enter` sets it from inside a function, the compiler would take it for 'sdk' everywhere else)
    let step = 'sdk' as Step;
    // nothing more from a run whose effect was cleaned up: no second sign-in, and no socket nobody would ever close
    const live = () => {
      if (!alive) {
        throw CANCELLED;
      }
    };
    // on to a step, the loading screen says which (after startup the phase isn't loading and nothing changes)
    const enter = (next: Step) => {
      live();
      step = next;
      recorder.enter(next, performance.now());
      changePhase({step: next});
    };

    (async () => {
      const clientId = clientIdFromHost();
      let sdk: DiscordSDK;
      // the SDK's traffic into the owners' log until startup is through (./sdkTrace), the failure screen shows it to
      // owners. A start that fails keeps tracing: Discord's late answers are what's wanted then
      traceStart(document.referrer);
      stopTrace = traceIncoming();
      try {
        if (!clientId) {
          throw new Error('no client id');
        }
        // throws without the `frame_id` query Discord adds, the page was opened outside Discord
        sdk = new DiscordSDK(clientId);
        traceOutgoing(sdk);
        sdkPlatform = sdk.platform;
      } catch (error) {
        activityLog.add('startup', `no SDK: ${String((error as Error)?.message ?? error)}`);
        return fail('editor.activity.not_in_discord');
      }

      try {
        enter('ready');
        // a handshake Discord never answers used to leave the loading screen up for good
        const readyStarted = performance.now();
        try {
          await readyWithin(sdk, READY_WAIT);
          activityLog.add('startup', `ready after ${Math.round(performance.now() - readyStarted)} ms`);
        } catch (error) {
          activityLog.add('startup', `ready failed after ${Math.round(performance.now() - readyStarted)} ms: ${String((error as Error)?.message ?? error)}`);
          throw error;
        }
        live();
        // A room's Join pressed on someone's profile (their line's `secrets.join`, ../invites.ts `joinSecretOf`): Discord
        // launches this for whoever pressed it (in the host's App Channel or voice channel, else their own App Channel or a
        // standalone launch), waits for this subscription and hands it the secret (discord-webarchive 2026-11-29,
        // `handleActivityJoin`; the embedded scope every Activity has on connect is enough). Subscribed before sign-in to
        // be there in time: one before the first screen is what opens, a later one goes there at once (`onJoin`)
        const joinSdk = sdk;
        const joinHandler = (event: {secret?: unknown}) => {
          const code = joinSecretCode(event?.secret);
          activityLog.add('sdk', `← ACTIVITY_JOIN ${(code) ? 'room invite' : 'unknown secret'}`);
          if (!code) {
            return;
          }
          if (onJoin) {
            onJoin(code);
          } else {
            pendingJoin = code;
          }
        };
        joinSdk.subscribe('ACTIVITY_JOIN', joinHandler).catch((error: unknown) => {
          activityLog.add('sdk', `ACTIVITY_JOIN subscribe failed: ${String((error as Error)?.message ?? error)}`);
        });
        stopJoin = () => {
          joinSdk.unsubscribe('ACTIVITY_JOIN', joinHandler).catch(() => undefined);
        };
        // Hardware acceleration prompt: Discord recommends calling this immediately after `ready()` so desktop users
        // restart before playing, while mobile/unresponsive clients never hang startup past HW_ACCEL_WAIT.
        if (typeof sdk.commands.encourageHardwareAcceleration === 'function') {
          const hwPromise = sdk.commands.encourageHardwareAcceleration()
            .then(({ enabled }) => {
              if (!alive) {
                return;
              }
              activityLog.add('sdk', `← ENCOURAGE_HW_ACCELERATION enabled=${String(enabled)}`);
              hwAccelStore.set(enabled);
              setLocalHardwareAcceleration(enabled);
            })
            .catch((error: unknown) => {
              activityLog.add('sdk', `ENCOURAGE_HW_ACCELERATION skipped: ${String((error as Error)?.message ?? error)}`);
            });
          await Promise.race([
            hwPromise,
            new Promise<void>((resolve) => window.setTimeout(resolve, HW_ACCEL_WAIT)),
          ]);
          live();
        }

        // Default orientation lock: focused mode unlocked, PIP & Grid locked to landscape for clean cards.
        const orientationSdk = sdk;
        let lastLockKey: string | null = null;
        applyOrientationLock = (lock: ActivityOrientationLockOptions) => {
          if (!alive || typeof orientationSdk.commands.setOrientationLockState !== 'function') {
            return;
          }
          const pipLock = (lock.pipLockState === undefined)
            ? Common.OrientationLockStateTypeObject.LANDSCAPE
            : (lock.pipLockState === null ? null : toSdkOrientationLock(lock.pipLockState));
          const gridLock = (lock.gridLockState === undefined)
            ? Common.OrientationLockStateTypeObject.LANDSCAPE
            : (lock.gridLockState === null ? null : toSdkOrientationLock(lock.gridLockState));
          const lockState = toSdkOrientationLock(lock.lockState);
          const lockKey = `${lockState}:${String(pipLock)}:${String(gridLock)}`;
          if (lockKey === lastLockKey) {
            return;
          }
          lastLockKey = lockKey;
          orientationSdk.commands.setOrientationLockState({
            lock_state: lockState,
            picture_in_picture_lock_state: pipLock,
            grid_lock_state: gridLock,
          }).then(() => {
            activityLog.add('sdk', `← SET_ORIENTATION_LOCK_STATE ${lockKey}`);
          }).catch((error: unknown) => {
            if (lastLockKey === lockKey) {
              lastLockKey = null;
            }
            activityLog.add('sdk', `SET_ORIENTATION_LOCK_STATE skipped: ${String((error as Error)?.message ?? error)}`);
          });
        };
        applyOrientationLock({lockState: 'unlocked', pipLockState: 'landscape', gridLockState: 'landscape'});

        const eventSdk = sdk;
        const thermalHandler = (event: {thermal_state?: unknown}) => {
          const next = normalizeThermalState(event?.thermal_state);
          activityLog.add('sdk', `← THERMAL_STATE_UPDATE ${next} (${String(event?.thermal_state)})`);
          thermalStore.set(next);
          setLocalThermalState(next);
        };
        const orientationHandler = (event: {screen_orientation?: unknown}) => {
          const next = normalizeScreenOrientation(event?.screen_orientation);
          activityLog.add('sdk', `← ORIENTATION_UPDATE ${next ?? 'unknown'} (${String(event?.screen_orientation)})`);
          orientationStore.set(next);
          setLocalOrientation(next);
        };
        const stopLayoutMode = subscribeSdkLayoutMode(eventSdk, (mode) => {
          layoutModeStore.set(mode);
        });
        eventSdk.subscribe('THERMAL_STATE_UPDATE', thermalHandler).catch((error: unknown) => {
          activityLog.add('sdk', `THERMAL_STATE_UPDATE subscribe skipped: ${String((error as Error)?.message ?? error)}`);
        });
        eventSdk.subscribe('ORIENTATION_UPDATE', orientationHandler).catch((error: unknown) => {
          activityLog.add('sdk', `ORIENTATION_UPDATE subscribe skipped: ${String((error as Error)?.message ?? error)}`);
        });
        stopHardwareEvents = () => {
          stopLayoutMode();
          eventSdk.unsubscribe('THERMAL_STATE_UPDATE', thermalHandler).catch(() => undefined);
          eventSdk.unsubscribe('ORIENTATION_UPDATE', orientationHandler).catch(() => undefined);
        };

        // media urls from the api (previews, tiles, renders) are cdn.nsb.gg's, the iframe can only load them through
        // the `/cdn-nsb-gg` mapping. this rewrites them as they're set on img/video elements too
        patchUrlMappings(URL_MAPPINGS, {patchSrcAttributes: true});

        const login = createActivityRequest(() => null);
        // `authorize` (the consent screen the first time, `prompt: 'none'` skips it after that) + the code exchange +
        // `authenticate`, once: what startup always did before the header sign-in, now only when that sign-in fails or
        // something needs an authenticated sdk (Discord's access token for the share upload, a command answering
        // "not authenticated"). One that fails is forgotten, the next try asks again
        // Discord takes one sign-in a connection: whichever comes first (with the profile line's scope or without) is
        // the launch's, and a second `authorize` or `authenticate` answers "Already authenticated" (discord-webarchive)
        let sdkAuth: Promise<Required<ActivityLogin> & {scopes: ReadonlyArray<string>}> | null = null;
        // what it was authenticated with, once it was
        let sdkScopes: ReadonlyArray<string> | null = null;
        // their profile line's permission (./profileStatus, src/activity/shell.ts `profileStatus`): asks with
        // `ensureSdkAuth(true)` and sends the line again (`presence`, made below) once it's there
        const status = new ProfileStatusController({
          authorize: async () => (await ensureSdkAuth(true)).scopes,
          authenticated: () => sdkScopes,
          resend: () => presence?.resend(),
          save: (choice) => {
            if (!token.get()) {
              return;
            }
            return createActivityRequest(token.get)('/users/@me/settings', {
              method: 'PATCH',
              body: {activity_profile_status: choice === 'on'},
            });
          },
          log: (text) => activityLog.add('sdk', text),
          storage: (() => {
            try {
              return window.localStorage;
            } catch {
              return null;
            }
          })(),
        });
        profileStatus = status;
        // `startup`: the fallback sign-in at launch. Only a refusal there turns the profile line's choice off (a Share's
        // sign-in cancelled is about sharing, not the profile line)
        const ensureSdkAuth = (withProfileStatus: boolean = false, startup: boolean = false): Promise<Required<ActivityLogin> & {scopes: ReadonlyArray<string>}> => {
          if (!sdkAuth) {
            const pending = (async () => {
              enter('authorize');
              const withStatusScope = withProfileStatus || status.wanted;
              const { code } = await sdk.commands.authorize({
                client_id: clientId,
                response_type: 'code',
                state: '',
                // no screen when everything asked for was granted before (Discord's modal accepts by itself then)
                prompt: 'none',
                scope: (withStatusScope) ? STATUS_SCOPES : SCOPES,
              }).catch((error: unknown) => {
                // closed or denied with the profile line's permission on it: the next one asks without it
                if (withStatusScope && startup) {
                  status.noteSignInRefused(error);
                }
                throw error;
              });
              enter('login');
              const auth = await login<ActivityLogin>('/auth/activity', {method: 'POST', body: {code}});
              if (!auth.access_token) {
                throw new Error('no access token');
              }
              enter('authenticate');
              const { scopes } = await sdk.commands.authenticate({access_token: auth.access_token});
              const granted = scopes.filter((scope): scope is Exclude<typeof scope, -1> => scope !== -1);
              sdkScopes = granted;
              status.noteAuthenticated(granted);
              return {token: auth.token, access_token: auth.access_token, scopes: granted};
            })();
            sdkAuth = pending;
            pending.catch(() => {
              if (sdkAuth === pending) {
                sdkAuth = null;
              }
            });
          }
          return sdkAuth;
        };
        // a command that may need an authenticated sdk: Discord doesn't say which do, so it runs as is first and once
        // more after `ensureSdkAuth` only when it's turned away for that (the consent screen comes with the feature,
        // never at launch)
        const withSdkAuth = async <T, >(command: () => Promise<T>): Promise<T> => {
          try {
            return await command();
          } catch (error) {
            if (!isSdkAuthError(error)) {
              throw error;
            }
            await ensureSdkAuth();
            return await command();
          }
        };

        // who Discord's proxy signed onto the request (activity-plan.md "Sign-in from the proxy headers"), with their
        // language for the api's own text. Turned away (unsigned, expired, Proxy Authentication off) → the old
        // `authorize` sign-in. No answer at all, or a block, is the startup's failure
        enter('signin');
        let signedIn: string;
        try {
          ({ token: signedIn } = await login<ActivityLogin>('/auth/activity', {method: 'POST', body: {locale: navigator.language || undefined}}));
        } catch (error) {
          if (!(error instanceof ActivityRequestError) || error.body?.error === 'blocked') {
            throw error;
          }
          console.warn('[editor activity] header sign-in refused, authorizing instead', error.status, error.code);
          ({ token: signedIn } = await ensureSdkAuth(false, true));
        }
        live();
        // also in `tokenStorage`: the site's api client and `useAuth` read it from there, for the settings' dashboard
        // pages. Every launch signs in again, so whatever an earlier one left in storage is replaced here
        token.set(signedIn);
        // shown small when they tab out (the corner window or a call's grid): the compact view (./pip)
        const layoutSdk = sdk;
        setLayoutSubscriber(() => (listener: (layoutMode: number) => void) => {
          const currentMode = layoutModeStore.signal.snapshot();
          if (currentMode !== null) {
            listener(currentMode);
          }
          return layoutModeStore.signal.subscribe(() => {
            const nextMode = layoutModeStore.signal.snapshot();
            if (nextMode !== null) {
              listener(nextMode);
            }
          });
        });
        // the profile's line: what's on screen from here on, sent without `authenticate` (./presence; the permission
        // that makes Discord show it everywhere is the opt-in in ./profileStatus)
        // every send and Discord's answer in the owners' log: a profile line that never shows says nothing otherwise
        presence = new PresenceSender(async (activity) => {
          // never the join secret itself (an invite anyone holding it can redeem), only that there is one
          activityLog.add('sdk', `→ SET_ACTIVITY type=${activity.type}${(activity.status_display_type !== undefined) ? ` display=${activity.status_display_type}` : ''} details=${activity.details} state=${activity.state ?? '(none)'}${(activity.party) ? ` party=${activity.party.size.join('/')}` : ''}${(activity.assets?.large_image) ? ' image' : ''}${(activity.secrets?.join) ? ' joinable' : ''}`);
          try {
            const answer = await layoutSdk.commands.setActivity({activity: activity as Parameters<typeof layoutSdk.commands.setActivity>[0]['activity']});
            activityLog.add('sdk', `← SET_ACTIVITY ok ${JSON.stringify(answer ?? null).slice(0, 160)}`);
            status.noteSend();
            return answer;
          } catch (error) {
            const raw = error as {code?: unknown, message?: unknown} | null;
            activityLog.add('sdk', `← SET_ACTIVITY failed code=${String(raw?.code ?? '?')} ${String(raw?.message ?? error).slice(0, 200)}`);
            // turned away for want of the permission: what offers it (a game room's join, or by itself once turned on)
            status.noteSend(error ?? new Error('failed'));
            throw error;
          }
        });
        setPresence(presence);

        enter('context');
        // an App Channel has no instance (every viewer has their own session): the api works out the channel from what
        // Discord's proxy signs onto the request, and its stand-in id is used like an instance's
        const attribution = {referrerId: sdk.referrerId, customId: sdk.customId};
        const context = (isAppChannelFrame()) ? await api.appChannel(attribution) : await api.activity(sdk.instanceId, attribution);
        // before the socket: one made by a run that's over would stay connected, nothing closes it
        live();
        const instanceId = context.instance_id;
        // their NotSoBot setting and the server's: the Activity switches to it a moment later when it's not the start's
        void applyActivityLocales(context.locales);
        if (context.profile_status !== undefined) {
          status.sync(profileStatusChoice(context.profile_status));
        }
        activityLog.add('startup', `context ok, instance ${instanceId}, launch ${String(context.launch?.surface ?? 'none')}`);
        launchSurface = (typeof context.launch?.surface === 'string') ? context.launch.surface : null;

        // the Activity's one socket (activity-plan.md "One Activity socket"): the editor's rooms and the flag game
        room = new EditorRoom(`${(window.location.protocol === 'https:') ? 'wss:' : 'ws:'}//${window.location.host}${API_BASE}/activity/${pathId(instanceId)}/socket`, token.get);
        room.onStatus((status) => {
          if (status === 'denied') {
            fail('editor.activity.denied');
          }
        });
        room.connect();

        const baseHost: EditorHost = {
          api,
          errorOf: activityErrorOf,
          premiumUrl: PREMIUM_URL,
          templateUrl: (code) => `${SITE_URL}/editor/template/${code}`,
          // Discord's share dialog: a link in chat that launches the activity on the template (`custom_id`, read back
          // from `sdk.customId` below). The message is ours, the link's preview is Discord's
          shareTemplateInChat: true,
          // the bot posts its card (name, effects, an example, Try it) where they could post it themselves, otherwise
          // Discord's share dialog: a link that opens the activity on it (`custom_id`, read back from `sdk.customId`
          // below), its message only text over the app's card
          shareTemplate: async (template, exampleUrl) => {
            const result = await api.activityPost(instanceId, {
              kind: 'template',
              template_code: template.code,
              url: exampleUrl || undefined,
              locale: activityLanguage().language,
            }).catch(() => null);
            if (result?.posted) {
              return 'posted';
            }
            await withSdkAuth(() => sdk.commands.shareLink({
              // a locked one's password is never in it
              message: (template.locked)
                ? t('editor.template.share_message_locked', {name: template.name, url: `${SITE_URL}/editor/template/${template.code}`})
                : t('editor.template.share_message', {name: template.name, url: `${SITE_URL}/editor/template/${template.code}`}),
              custom_id: `${TEMPLATE_CUSTOM_ID}${template.code}`,
            }));
            return 'dialog';
          },
          fullscreen: true,
          // Share to channel, each way tried in turn:
          // 1. the bot posts it (the file, who made it, its effects, an Edit button) where they could post it themselves
          // 2. an App Channel: Discord's share dialog (`SHARE_CONTENT`), they send it with the file attached
          // 3. desktop: Discord's media dialog. It only takes Discord cdn urls, so the api first puts the render on
          //    Discord's temporary attachment storage with their Discord token (a header sign-in asks for one here).
          //    That url only ever goes to the dialog, never into a message
          // 4. a phone: Discord has nothing that shares a file, its nsb.gg page opens in their browser (`?share=true`,
          //    ready to share the file itself), with why the bot couldn't post
          share: async (url, filename, documentId, mimetype) => {
            const result = await api.activityPost(instanceId, {kind: 'render', url, filename, document_id: documentId, locale: activityLanguage().language}).catch(() => null);
            if (result?.posted) {
              return {kind: 'posted'};
            }
            const reason = result?.reason ?? null;
            activityLog.add('sdk', `bot post refused (${reason ?? 'request failed'})`);

            if (isAppChannelFrame()) {
              const attachment = await renderAttachment(url, filename, mimetype).catch(() => null);
              if (attachment !== null) {
                try {
                  const shared = await shareContent(sdk, {
                    content: t('editor.render.share_message'),
                    attachments: [attachment],
                    preview_title: filename,
                  });
                  activityLog.add('sdk', `SHARE_CONTENT sent=${shared.didSendMessage}`);
                  return (shared.didSendMessage) ? {kind: 'sent'} : {kind: 'closed'};
                } catch (error) {
                  // refused (over their upload limit, not a frame after all): the next way
                  activityLog.add('sdk', `SHARE_CONTENT refused: ${(error instanceof Error) ? error.message : String(error)}`);
                }
              }
            }

            if (sdk.platform !== Platform.MOBILE) {
              const { access_token } = await ensureSdkAuth();
              const uploaded = await api.shareAttachment(url, access_token, filename);
              await withSdkAuth(() => sdk.commands.openShareMomentDialog({mediaUrl: uploaded.url}));
              return {kind: 'dialog'};
            }

            const page = nsbPageUrl(url, {share: 'true'});
            if (page === null) {
              throw new Error(t('editor.render.share_failed'));
            }
            await withSdkAuth(() => sdk.commands.openExternalLink({url: page}));
            return {kind: 'opened', reason};
          },
          // every link out of the Activity (guides, settings, premium) lands here: the site's pages open in the
          // Activity's language, looked up when opened (../siteLinks)
          openExternal: (link) => {
            const url = localizedSiteUrl(link, activityLanguage().language);
            withSdkAuth(() => sdk.commands.openExternalLink({url})).catch((error) => console.warn('[editor activity] openExternalLink failed', error));
          },
        };
        // back to the lobby list, their spot in a lobby is someone else's to take now
        const leave = () => {
          void room?.setEditing(null);
          setPhase({kind: 'lobbies'});
        };
        // The rooms running now, as far as the socket has said: the list as of its last `ready` (the context's until
        // then) and any that someone's been seen in or that changed since (a new room has no message of its own). For
        // the choice's Edit, which used to go by the list as of startup
        let lobbyIds = new Set(context.lobbies.map((lobby) => lobby.id));
        const sawEditors = (members: Array<RoomMember>) => {
          for (const member of members) {
            if (member.editing) {
              lobbyIds.add(member.editing);
            }
          }
        };
        // joins on their way. The socket is in one lobby at a time and a later join moves it, so only the latest
        // one's answer says where they are
        let joins = 0;
        // `fill`: they just made it from a template, its questions are asked. `invite`: a redeemed invite to it, in place
        // of a password room's password. `from`: the phase that asked
        const enterLobby = async (documentId: string, password?: string, fill: boolean = false, invite?: string, from: Phase = phaseRef.current): Promise<EditingResult> => {
          const join = ++joins;
          const result = await room!.setEditing(documentId, password, invite);
          if (!alive || join !== joins || result.result !== 'ok') {
            return result;
          }
          lobbyIds.add(documentId);
          if (isSamePhase(from, phaseRef.current)) {
            setPhase({kind: 'editor', documentId, solo: false, fill}, from);
          } else {
            // they went somewhere else while it was on its way (Back during a reconnect, into a game, the Activity
            // failed): they aren't pulled out of there into the edit, and the spot it took is someone else's to take
            void room!.setEditing(null);
          }
          return result;
        };
        // Fork: this media and its steps as a new room (its own name and password) or their own edit, then into it.
        // A new room's maker never needs its password
        const fork = async (document: EditorDocument, settings: RoomSettings) => {
          // the edit that asked for it
          const from = phaseRef.current;
          const solo = settings.mode === 'solo';
          const saved = await api.forkDocument(document.id, {
            activityInstanceId: (solo) ? undefined : instanceId,
            lobbyPassword: (settings.mode === 'password') ? settings.password : undefined,
            lobbyName: (!solo && settings.name.trim()) ? settings.name.trim() : undefined,
            lobbyWatchOnly: !solo && Boolean(settings.watchOnly),
          });
          // out of that edit by the time the copy's ready (removed from it, it was closed): it's made, and they stay
          // where they are. Nothing of the socket's is touched, they may be in another room by now
          if (!isSamePhase(from, phaseRef.current)) {
            return;
          }
          if (solo) {
            // their spot in the room they forked from is someone else's to take now
            void room?.setEditing(null);
            setPhase({kind: 'editor', documentId: saved.id, solo: true}, from);
            return;
          }
          const { result, message } = await enterLobby(saved.id, undefined, false, undefined, from);
          if (result !== 'ok') {
            // like above: a room its maker couldn't get into would stay in the list
            await api.deleteDocument(saved.id).catch(() => undefined);
            throw new Error(message || t('editor.session.failed'));
          }
        };
        // a room's Invite (activity-plan.md "Room invites"): made by someone in it, sent through Discord's share sheet (a
        // link that launches the Activity with `custom_id` `invite:<code>`, read back below) or the bot's post with a Join
        const inviter = (kind: RoomInviteKind, roomId: string): RoomInviter => ({
          kind,
          create: () => api.invites.create(instanceId, kind, roomId),
          shareLink: async (code) => {
            const message = (kind === 'game') ? t('editor.invite.share_message_game') : t('editor.invite.share_message_editor');
            let linkId: string | null = null;
            try {
              const { access_token } = await ensureSdkAuth();
              const quick = await api.invites.quickLink(code, instanceId, access_token, activityLanguage().language);
              linkId = quick.link_id;
            } catch {
              linkId = null;
            }
            const shared = await withSdkAuth(() => sdk.commands.shareLink(
              (linkId) ? {message, link_id: linkId} : {message, custom_id: `${INVITE_CUSTOM_ID}${code}`},
            ));
            return (shared.didSendMessage) ? 'sent' : (shared.didCopyLink) ? 'copied' : 'none';
          },
          post: (code) => api.activityPost(instanceId, {kind: 'invite', invite_code: code, locale: activityLanguage().language}),
          errorOf: activityErrorOf,
        });
        const leaveLabel = 'editor.session.lobbies' as const;
        const groupHost: EditorHost = {...baseHost, room, fork, onLeave: leave, leaveLabel, inviter: (documentId) => inviter('editor', documentId)};
        const soloHost: EditorHost = {...baseHost, fork, onLeave: leave, leaveLabel};

        const mediaUrl = (typeof context.launch?.media_url === 'string') ? context.launch.media_url : null;
        // a template link someone shared in chat (`shareLink`'s custom id), or `/editor template:` (the bot's launch):
        // its steps go on whatever's picked on the start screen. one that's gone just leaves it off
        const templateCode = launchTemplateCode(sdk.customId, context.launch);
        const template = (templateCode) ? await api.template(templateCode).catch(() => null) : null;

        // whoever the socket already said is editing (its `ready` can come before this is listening)
        sawEditors(room.members);
        room.subscribe((event) => {
          if (!alive) {
            return;
          }
          // the rooms running now (see `lobbyIds`), and the list the room list starts from
          if (event.t === 'ready') {
            lobbyIds = new Set(event.lobbies.map((lobby) => lobby.id));
            sawEditors(event.members);
            setSetup((current) => (current) ? {...current, lobbies: event.lobbies} : current);
          } else if (event.t === 'members') {
            sawEditors(event.members);
          } else if (event.t === 'lobby_edited' || event.t === 'lobby_updated') {
            lobbyIds.add(event.document_id);
          } else if (event.t === 'lobby_closed' || event.t === 'lobby_deleted') {
            lobbyIds.delete(event.document_id);
            setSetup((current) => (current) ? {...current, lobbies: current.lobbies.filter((lobby) => lobby.id !== event.document_id)} : current);
          } else if (event.t === 'music_state' || event.t === 'music_tabletop' || event.t === 'music_sfx') {
            emitActivityMusicEvent(event);
          }
          // out of their room: removed from it, it was closed, or a reconnect found it full (or its password changed).
          // back to the list, saying why
          const current = phaseRef.current;
          if (current.kind !== 'editor' || current.solo) {
            return;
          }
          if (event.t === 'kicked' && event.document_id === current.documentId) {
            setPhase({kind: 'lobbies', notice: t('editor.session.kicked')}, current);
          } else if (event.t === 'lobby_closed' && event.document_id === current.documentId) {
            setPhase({kind: 'lobbies', notice: (event.by === room!.you) ? t('editor.session.closed_by_you') : t('editor.session.closed')}, current);
          } else if (event.t === 'lobby_deleted' && event.document_id === current.documentId) {
            setPhase({kind: 'lobbies', notice: (event.by === room!.you) ? t('editor.session.deleted_by_you') : t('editor.session.deleted')}, current);
          } else if (event.t === 'editing' && !event.document_id && (event.full || event.error !== undefined)) {
            setPhase({kind: 'lobbies', notice: (event.full) ? t('editor.session.lost_spot') : (event.message || t('editor.session.lost_spot'))}, current);
          }
        });

        // a room invite they launched on (a shared link or the Join on its post): redeemed, then straight into its room.
        // One that can't be opened lands on its kind's room list (the choice when that's unknown), saying why
        const openInvite = async (code: string): Promise<Phase> => {
          try {
            const target = await api.invites.redeem(code, instanceId);
            if (target.kind === 'game') {
              // into the games half, straight to its room: a password room now lets them in, a watch-only one makes
              // them a watcher
              return {kind: 'games_frame', launch: {screen: 'room', roomId: target.room_id}};
            }
            if (target.kind === 'linux') {
              // into the games half's Linux, which joins the host's session: the invite lets them in past joins the
              // host turned away
              return {kind: 'games_frame', launch: {screen: 'linux', sessionId: target.room_id}};
            }
            if (target.kind === 'editor') {
              const { result, message } = await enterLobby(target.room_id, undefined, false, code);
              return (result === 'ok') ? {kind: 'editor', documentId: target.room_id, solo: false}
                : screenPhase(inviteScreen('editor'), message || t('editor.session.failed'));
            }
            return screenPhase('choice', t('editor.invite.open_failed'));
          } catch (error) {
            const apiError = activityErrorOf(error);
            console.warn('[editor activity] invite failed', error);
            return screenPhase(inviteScreen(null, apiError?.code ?? null), apiError?.message || t('editor.invite.open_failed'));
          }
        };

        if (!alive) {
          return;
        }
        const surface = (typeof context.launch?.surface === 'string') ? context.launch.surface : null;
        const joinedUserId = (typeof context.launch?.joined_user_id === 'string') ? context.launch.joined_user_id : null;
        const voiceChannel = (context.voice_channel && typeof context.voice_channel.id === 'string') ? context.voice_channel : null;
        setSetup({instanceId, guildId: context.guild_id, voiceChannel, room, group: groupHost, solo: soloHost, lobbies: context.lobbies, hasLobbies: () => lobbyIds.size > 0, mediaUrl, surface, joinedUserId, template, enterLobby, inviter, owner: context.owner});
        // The games half's way into this page (src/activity/shell.ts, the contract with notsogames.com-web): it lives in
        // an iframe at /games/ and uses this page's SDK, socket and token instead of a handshake of its own (Discord
        // ignores a second page in the frame). Set before the first screen, which may be the games half already
        const shellSdk = sdk;
        const shellRoom = room;
        const taken = new WeakSet<Phase>();
        window.__nsbActivityShell = {
          version: ACTIVITY_SHELL_VERSION,
          sdk: shellSdk,
          instanceId,
          guildId: context.guild_id ?? null,
          owner: context.owner,
          realmTableBeta: Boolean(context.realm_table_beta),
          locales: context.locales,
          token: token.get,
          room: shellRoom,
          withSdkAuth,
          ensureAccessToken: async () => (await ensureSdkAuth()).access_token,
          openExternal: (url) => {
            withSdkAuth(() => shellSdk.commands.openExternalLink({url})).catch((error) => console.warn('[editor activity] openExternalLink failed', error));
          },
          // this page's own profile line stops while the games half is on (PresenceSync isn't mounted then). Its frame kept
          // hidden after they left it says nothing: anything late from it would replace this page's line
          setPresence: ({ activity, session }) => {
            if (phaseRef.current.kind !== 'games_frame') {
              return;
            }
            // no session: the sender's own default (the first line), `null` would keep one timer forever
            presence?.update(activity as PresenceActivityInput | null, session ?? undefined);
          },
          // the games half's launch, once per time it's opened
          takeLaunch: () => {
            const current = phaseRef.current;
            if (current.kind !== 'games_frame' || taken.has(current)) {
              return null;
            }
            taken.add(current);
            return current.launch;
          },
          // the games half has already unmounted its screens (left its room, let go of the socket's listeners). Its frame
          // stays loaded, hidden, for GAMES_FRAME_KEEP
          back: (notice) => setPhase({kind: 'choice', notice}),
          // the kept frame shown again (above)
          onShown: (listener) => {
            shownListeners.add(listener);
            return () => {
              shownListeners.delete(listener);
            };
          },
          log: () => activityLog.getSnapshot(),
          // the games half's room joins and both halves' settings switch
          profileStatus: status,
          // a profile Join while the games half is on screen (`onJoin` below)
          onLaunch: (listener) => {
            launchListeners.add(listener);
            return () => {
              launchListeners.delete(listener);
            };
          },
          layoutMode: layoutModeStore.signal,
          thermalState: thermalStore.signal,
          orientation: {
            ...orientationStore.signal,
            setLock: (lock) => applyOrientationLock(lock),
          },
          hardwareAcceleration: hwAccelStore.signal,
          reportPage: (page) => {
            if (phaseRef.current.kind !== 'games_frame') {
              return;
            }
            gamesPageRef.current = page;
            persistCurrentPage();
          },
        };

        // a profile Join after the first screen: its invite opened like a launch's. Into a game room with the games half
        // on screen, the half is told (it reads its launch only when it opens); anything else is a screen change
        onJoin = (code) => {
          void openInvite(code).then((next) => {
            if (!alive) {
              return;
            }
            if (next.kind === 'games_frame' && phaseRef.current.kind === 'games_frame' && 0 < launchListeners.size) {
              taken.add(next);
              setPhase(next);
              for (const listener of [...launchListeners]) {
                listener(next.launch);
              }
              return;
            }
            setPhase(next);
          });
        };

        const scope: ActivityPageScope = {
          instanceId,
          channelId: sdk.channelId ?? null,
          guildId: context.guild_id ?? sdk.guildId ?? null,
          appChannel: isAppChannelFrame(),
        };
        const stamp = launchStampOf(sdk.customId, context.launch);
        pageMetaRef.current = {scope, stamp};

        const restoreSavedPage = async (saved: SavedActivityPage): Promise<Phase | null> => {
          switch (saved.kind) {
            case 'choice':
              return {kind: 'choice'};
            case 'lobbies':
              return {kind: 'lobbies'};
            case 'start':
              return {kind: 'start', mode: saved.mode};
            case 'editor': {
              if (saved.solo) {
                return {kind: 'editor', documentId: saved.documentId, solo: true};
              }
              const { result, message } = await enterLobby(saved.documentId);
              return (result === 'ok')
                ? {kind: 'editor', documentId: saved.documentId, solo: false}
                : {kind: 'lobbies', notice: message || t('editor.session.failed')};
            }
            case 'server_settings': {
              if (!context.guild_id || saved.guildId !== context.guild_id) {
                return null;
              }
              return {
                kind: 'server_settings',
                guildId: context.guild_id,
                initialPath: validateServerSettingsPath(context.guild_id, saved.path),
              };
            }
            case 'user_settings':
              return {
                kind: 'user_settings',
                initialPath: validateUserSettingsPath(saved.path),
              };
            case 'games_frame':
              return {kind: 'games_frame', launch: {screen: 'restore', page: saved.page}};
          }
        };

        const hasPendingJoin = Boolean(pendingJoin);
        const restorable = loadRestorableActivityPage({scope, stamp, hasPendingJoin}, bootAt);
        const restoredPhase = (restorable) ? await restoreSavedPage(restorable.page) : null;
        restored = Boolean(restorable && restoredPhase);
        if (restorable && restoredPhase) {
          activityLog.add('startup', `restored page ${restoredPhase.kind} (${restorable.matchedBy}, ${Math.max(0, Math.round(restorable.ageMs / 1000))}s old)`);
        }

        // one that came while signing in is what opens, over the launch's own
        const inviteCode = pendingJoin ?? launchInviteCode(sdk.customId, context.launch);
        pendingJoin = null;
        // a game's link (notsogames.com's Discord card) opens that game, it's what they just clicked
        const linkedGame = launchLinkedGame(sdk.customId);
        const promoCode = launchPromoCode(sdk.customId);
        const first = restoredPhase
          ?? ((inviteCode) ? await openInvite(inviteCode)
            : (linkedGame) ? {kind: 'games_frame' as const, launch: {screen: 'play' as const, game: linkedGame}}
            : (promoCode) ? {
              kind: 'games_frame' as const,
              launch: {
                screen: 'tab' as const,
                promo: context.promo ?? {status: 'invalid' as const, slug: promoCode, tickets: 0, items: []},
              },
            }
            : firstPhase({surface, launchedOn: Boolean(mediaUrl || template), carry: carriedFlagGameOf(context.launch), game: launchSharedGame(context.launch)}));
        if (alive) {
          report(null);
          setPhase(first);
        }
        // the failure screen's log for the next start that fails before sign-in, and the trace's done
        rememberOwnerDevice(context.owner);
        stopTrace();
      } catch (error) {
        // a run that's over has nothing to say, whatever it stopped on
        if (error === CANCELLED || !alive) {
          return;
        }
        const apiError = activityErrorOf(error);
        // the api's status/code/message, or the sdk's own error (its `code` and `message`)
        const raw = error as {code?: unknown, message?: unknown} | null;
        const detail = (apiError)
          ? `${step}: ${apiError.status}${(apiError.code !== null) ? ` (${apiError.code})` : ''} ${apiError.message}`
          : `${step}: ${(raw && raw.code !== undefined) ? `(${String(raw.code)}) ` : ''}${String(raw?.message ?? error)}`;
        console.error('[editor activity] startup failed', step, error);
        const validationDetail = formatValidationErrors(apiError?.body?.errors);
        activityLog.add('startup', (validationDetail) ? `failed ${detail} [${validationDetail}]` : `failed ${detail}`);
        // what the summary says went wrong: the api's status, or the sdk's error code
        const tag = (apiError) ? String(apiError.status) : String(raw?.code ?? 'error');
        if (apiError?.status === 403 && step === 'context') {
          // owner-only while it rolls out (and a user who left the activity)
          return fail('editor.activity.not_ready', detail, tag);
        }
        if (apiError?.code === EditorErrorCodes.UNKNOWN_ACTIVITY_INSTANCE) {
          return fail('editor.activity.denied', detail, tag);
        }
        return fail('editor.activity.failed', detail, tag);
      }
    })();

    return () => {
      alive = false;
      token.stop();
      stopTrace();
      stopJoin();
      stopHardwareEvents();
      setLocalThermalState('nominal');
      setLocalOrientation(null);
      setLocalHardwareAcceleration(null);
      layoutModeStore.clear();
      thermalStore.clear();
      orientationStore.clear();
      hwAccelStore.clear();
      onJoin = null;
      pageMetaRef.current = null;
      launchListeners.clear();
      delete window.__nsbActivityShell;
      room?.close();
      presence?.close();
      profileStatus?.close();
    };
  }, [api, token, phaseRef, setPhase, shownListeners, persistCurrentPage]);

  // The screens' root is `display: contents` (no box of its own, the layout is what it was) and says the phase:
  // `data-state`, with `data-step` while it's starting and `data-failure` when it couldn't
  if (phase.kind === 'loading') {
    return (
      <div className='contents' data-state={phase.kind} data-step={phase.step}>
        <ActivityLoading stage={stageOfStep(phase.step)} consent={phase.step === 'authorize'}/>
        {/* before sign-in it can't ask the api who's there: the device's last sign-in (../activityLog) */}
        {(isOwnerDevice()) ? <ActivityLogCorner/> : null}
      </div>
    );
  }
  if (phase.kind === 'failed') {
    return (
      <div className='contents' data-state={phase.kind} data-failure={phase.message.slice(FAILURE_PREFIX.length)}>
        {/* the loading frame's own layout: the mark where it was, the message in the words' place. Starting over is the
            way out of a launch that failed and of a socket that was turned away (outside Discord there's nothing to
            start over) */}
        <ActivityLoading
          stage='opening'
          failure={{
            message: t(phase.message),
            detail: phase.detail,
            retryLabel: t('common.try_again'),
            onRetry: (phase.message === 'editor.activity.failed' || phase.message === 'editor.activity.denied') ? () => window.location.reload() : undefined,
          }}
          // owners' devices only: what startup and the SDK did
          below={<StartupLog/>}
        />
        {(isOwnerDevice()) ? <ActivityLogCorner/> : null}
      </div>
    );
  }
  if (!setup) {
    return (
      <div className='contents' data-state={phase.kind}>
        <ActivityLoading stage='opening'/>
        {(isOwnerDevice()) ? <ActivityLogCorner/> : null}
      </div>
    );
  }
  // the launch's media went into an edit: its dialog doesn't come back with the next new one
  const launchMediaUsed = () => setSetup((current) => (current?.mediaUrl) ? {...current, mediaUrl: null} : current);
  const openExternal = setup.group.openExternal ?? ((url: string) => window.open(url, '_blank', 'noopener'));
  const screen = (() => {
    switch (phase.kind) {
      case 'choice':
        return (
          <ModeChoice
            room={setup.room}
            notice={phase.notice}
            // the running lobbies when there are any right now, otherwise a new edit
            onEdit={() => setPhase((setup.hasLobbies()) ? {kind: 'lobbies'} : {kind: 'start', mode: 'public'})}
            onGame={() => setPhase({kind: 'games_frame', launch: {screen: 'tab'}})}
            // the room lists themselves, even with nothing running (each has its own New)
            onRooms={{
              editor: () => setPhase({kind: 'lobbies'}),
              games: () => setPhase({kind: 'games_frame', launch: {screen: 'rooms'}}),
            }}
            first={setup.joinedUserId}
            lobbyCount={setup.lobbies.length}
            // someone's room here: a game room opens like it does from its list (a password one closes back to that
            // game's rooms saying so), a lobby is joined like from the lobby list and lands on it when that's refused
            onJoin={async (target) => {
              if (target.kind === 'room') {
                setPhase({kind: 'games_frame', launch: {screen: 'room', roomId: target.roomId}}, phase);
                return;
              }
              const { result, message } = await setup.enterLobby(target.documentId, undefined, false, undefined, phase);
              if (result !== 'ok' && isSamePhase(phase, phaseRef.current)) {
                setPhase({kind: 'lobbies', notice: message || t('editor.session.failed')}, phase);
              }
            }}
            onYourSettings={() => setPhase({kind: 'user_settings'})}
            server={(settingsGuild) ? {guild: settingsGuild, onOpen: () => setPhase({kind: 'server_settings', guildId: settingsGuild.id})} : null}
            voiceMusic={(setupVoiceChannel && activityGuild) ? {
              channelName: setupVoiceChannel.name,
              guildName: activityGuild.name,
              music: voiceMusic.music,
              loading: voiceMusic.loading,
              fetchedAt: voiceMusic.fetchedAt,
              busyAction: voiceMusic.busyAction,
              error: voiceMusic.error,
              editable: activityGuild.editable.music,
              onControl: voiceMusic.control,
              onOpen: () => setPhase({kind: 'server_settings', guildId: activityGuild.id, initialTab: 'music'}),
              onOpenTabletop: () => setPhase({kind: 'server_settings', guildId: activityGuild.id, initialTab: 'music', initialMusicView: 'tabletop'}),
            } : null}
          />
        );
      case 'server_settings':
        return (
          <SettingsLoader key='server' name='server settings' load={loadServerSettings} onBack={() => setPhase({kind: 'choice'})}>
            {(ServerSettingsScreen) => (
              <ServerSettingsScreen
                guildId={phase.guildId}
                guild={(activityGuild?.id === phase.guildId) ? activityGuild : null}
                initialTab={phase.initialTab}
                initialMusicView={phase.initialMusicView}
                initialPath={phase.initialPath}
                siteUrl={SITE_URL}
                openExternal={openExternal}
                onBack={() => setPhase({kind: 'choice'})}
                onPathChange={(path) => {
                  settingsPathRef.current = path;
                  persistCurrentPage();
                }}
                renewing={renewing}
              />
            )}
          </SettingsLoader>
        );
      case 'user_settings':
        return (
          <SettingsLoader key='user' name='your settings' load={loadUserSettings} onBack={() => setPhase({kind: 'choice'})}>
            {(UserSettingsScreen) => (
              <UserSettingsScreen
                initialPath={phase.initialPath}
                siteUrl={SITE_URL}
                openExternal={openExternal}
                onBack={() => setPhase({kind: 'choice'})}
                onPathChange={(path) => {
                  settingsPathRef.current = path;
                  persistCurrentPage();
                }}
                renewing={renewing}
              />
            )}
          </SettingsLoader>
        );
      case 'games_frame':
        // the games half's frame, below: it stays in the page a while after they leave it
        return null;
      case 'lobbies':
        return (
          <LobbyList
            host={setup.group}
            room={setup.room}
            instanceId={setup.instanceId}
            initial={setup.lobbies}
            notice={phase.notice}
            onJoin={setup.enterLobby}
            onNew={() => setPhase({kind: 'start', mode: 'public'})}
            onSolo={() => setPhase({kind: 'start', mode: 'solo'})}
            onBack={{label: t('games.choice.back'), run: () => setPhase({kind: 'choice'})}}
            headerAside={<HowToPlayButton guide='media-editor' markUnseen className='-mr-2'/>}
          />
        );
      case 'start':
        return (
          // one screen whoever the edit is for: what's picked on it (a hub template, an unlocked template's password)
          // stays when that changes, and nothing can be changed while an upload is on its way
          <StartScreen
            host={(phase.mode === 'solo') ? setup.solo : setup.group}
            activityInstanceId={setup.instanceId}
            template={setup.template}
            suggestedUrl={setup.mediaUrl}
            launchSurface={setup.surface}
            onSuggestedDismiss={() => setSetup((current) => (current) ? {...current, mediaUrl: null} : current)}
            onBack={{label: t('editor.session.lobbies'), run: () => setPhase({kind: 'lobbies'})}}
            headerAside={<HowToPlayButton guide='media-editor' markUnseen className='-mr-2'/>}
            mode={{value: phase.mode, onChange: (mode) => setPhase({kind: 'start', mode})}}
            // their own new lobby (its maker never needs its password)
            onOpen={async (document, opened) => {
              // an upload that lands after the start screen is gone (the Activity failed meanwhile) opens nothing
              const from = phaseRef.current;
              if (from.kind !== 'start') {
                return;
              }
              // the launch's template, or one tried from the start screen's hub panel
              const fill = Boolean((setup.template || opened?.template) && 'steps' in document && document.steps.some((step) => step.inputs));
              if (phase.mode === 'solo') {
                setPhase({kind: 'editor', documentId: document.id, solo: true, fill}, from);
                launchMediaUsed();
                return;
              }
              const { result, message } = await setup.enterLobby(document.id, undefined, fill, undefined, from);
              // after the answer: the launch's dialog is what's showing "Starting…" until then
              launchMediaUsed();
              if (result !== 'ok') {
                setPhase({kind: 'lobbies', notice: message || t('editor.session.failed')}, from);
              }
            }}
          />
        );
      case 'editor':
        return <ActivityEditor host={(phase.solo) ? setup.solo : setup.group} documentId={phase.documentId} fill={phase.fill}/>;
      default:
        // a phase without a screen doesn't compile (it used to render nothing)
        return phase satisfies never;
    }
  })();
  return (
    // `data-layout`: `compact` while Discord shows it small (the corner window, a call's tile): ./pip's PipView is up,
    // or on the games half its own
    <div className='contents' data-state={phase.kind} data-layout={(compact) ? 'compact' : 'full'}>
      {/* every guide in the How to play sheets' switcher, Retro's too: it's out for everyone (notsogames.com-web's
          src/activity-games/retro/access.ts), like the games half's sheets list it */}
      <GuideLinksProvider openExternal={setup.group.openExternal} slugs={GUIDE_SLUGS}>
        {screen}
        {(onGames || frameKept) ? <GamesFrame key='games-frame' shown={onGames}/> : null}
        {/* the socket's gone and coming back: said on every screen but the games half's, which says it itself. Always
            mounted, so it knows the socket was open before whichever screen they're on now. The games half also says
            its own Discord profile line and small view, so this page's stay off while it's on */}
        <ConnectionNotice room={setup.room} muted={phase.kind === 'games_frame'}/>
        {(presence && phase.kind !== 'games_frame') ? <PresenceSync sender={presence} phase={phase}/> : null}
        {(compact && phase.kind !== 'games_frame') ? <PipView phase={phase}/> : null}
        {/* the owners' connection logs on every screen; the games half has its own corner button, with these beside it */}
        {(setup.owner && phase.kind !== 'games_frame') ? <ActivityLogCorner/> : null}
        {/* the loading frame, fading out over the first screen */}
        {(handoff === 'leaving') ? <ActivityLoading stage='opening' leaving/> : null}
      </GuideLinksProvider>
    </div>
  );
}


// how often a loading games frame is checked for its first screen, and how long after its page loaded it's shown
// anyway (a script that never ran leaves it empty: better blank than a spinner for good)
const FRAME_CHECK_INTERVAL = 100;
const FRAME_SHOW_ANYWAY = 10 * 1000;

// The games half: notsogames.com's, through the URL mapping /games → notsogames.com/activity, with Discord's query (the
// instance, the platform). It finds this page's SDK and socket on window.parent (src/activity/shell.ts). Until its page
// has drawn something (its `#root` has children: its first screen, or its own failure) the frame is invisible over a
// spinner, instead of its blank page. `shown`: on screen, otherwise kept loaded and hidden (`hidden`), saying nothing
// (the games half unmounted its screens on Back). `data-frame`: `loading`, `ready`
function GamesFrame({ shown }: {shown: boolean}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [ ready, setReady ] = useState(false);
  const [ loaded, setLoaded ] = useState(false);
  // the loading frame over it until its first screen is drawn, then fading out
  const handoff = useLoadingHandoff(!ready);
  useEffect(() => {
    if (ready) {
      return;
    }
    const check = window.setInterval(() => {
      // same origin inside Discord (every mapping is the app's discordsays.com); null for another origin, the load
      // fallback covers that
      if (frame.current?.contentDocument?.getElementById('root')?.childElementCount) {
        setReady(true);
      }
    }, FRAME_CHECK_INTERVAL);
    const anyway = (loaded) ? window.setTimeout(() => setReady(true), FRAME_SHOW_ANYWAY) : null;
    return () => {
      window.clearInterval(check);
      if (anyway !== null) {
        window.clearTimeout(anyway);
      }
    };
  }, [ready, loaded]);
  return (
    <div hidden={!shown} data-frame={(ready) ? 'ready' : 'loading'} className='relative h-[var(--editor-height,100dvh)] w-full overflow-hidden'>
      {(handoff === 'gone') ? null : <ActivityLoading stage='opening' inFrame leaving={handoff === 'leaving'}/>}
      <iframe
        ref={frame}
        title='NotSoGames'
        src={`${GAMES_HALF_PATH}${window.location.search}`}
        // what this frame has, handed down (an iframe can only pass on what it's allowed itself)
        allow='autoplay; gamepad'
        onLoad={() => {
          setLoaded(true);
          // another origin (a dev setup): nothing to check, its load is all there is
          if (!frame.current?.contentDocument) {
            setReady(true);
          }
        }}
        className={cn('relative block size-full border-0 bg-bg', (ready) ? null : 'invisible')}
      />
    </div>
  );
}


// Keeps their Discord profile's line (./presence) on what's on screen. Its own component: the small window's status
// changes with every score and preview, and only this needs to render again for it
function PresenceSync({ sender, phase }: {sender: PresenceSender, phase: Phase}) {
  const { t } = useI18n();
  const activity = presenceOf(phase, usePipStatus(), t);
  const session = (activity) ? presenceSession(phase, activity) : null;
  const key = JSON.stringify([ activity, session ]);
  useEffect(() => {
    sender.update(activity, session);
    // the activity it says, not the object (a new one every render)
  }, [sender, key]);
  return null;
}
