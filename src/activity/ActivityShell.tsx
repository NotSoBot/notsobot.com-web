import { Common, DiscordSDK, RPCErrorCodes, patchUrlMappings } from '@discord/embedded-app-sdk';
import { Component, Suspense, useCallback, useEffect, useReducer, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';

import { ModeChoice } from '@/activity-games/ModeChoice';
import { useGameAccess } from '@/activity-games/counts';
import { ActivityLoading, loadingMountedAt, useLoadingHandoff } from '@/activity/ActivityLoading';
import { stageOfStep } from '@/activity/loadingStage';
import { emitActivityMusicEvent, useActivityVoiceMusic } from '@/activity-games/voiceMusic';
import {
  ACTIVITY_SHELL_VERSION,
  FISH_HALF_PATH,
  GAMES_HALF_PATH,
  STUDIO_HALF_PATH,
  type ActivityOrientationLockOptions,
  type ActivityScreenOrientation,
  type ActivitySignal,
  type ActivityThermalState,
  type ActivityVoiceSessionState,
  type DiscordContext,
  type DiscordEnvState,
  type FishSavedPage,
  type GamesLaunch,
  type GamesSavedPage,
  type StudioLaunch,
  type StudioSavedPage,
} from '@/activity/shell';
import { ActivityPremiumModal } from './ActivityPremiumModal';
import { checkActivityPurchase, notifyActivityPurchase } from './activityPurchase';
import { sendRawCommand, subscribeRawEvent } from './rawRpc';
import { createVoiceSessionController, INITIAL_VOICE_SESSION_STATE } from './voiceSession';
import { normalizeDiscordEnv, setLocalDiscordEnv } from '@/lib/discordEnv';
import { setLocalVoiceSession } from '@/lib/activityVoice';
import type { PurchaseHold } from '@/lib/api/types';
import { tokenStorage } from '@/auth/tokenStorage';
import { GuideLinksProvider } from '@/components/guides/GuideSheet';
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

import { createEditorApi, EditorErrorCodes, pathId, type EditorApiError, type EditorRequest } from '@/editor/api';
import { activityLanguage, applyActivityLocales } from '@/editor/activityLanguage';
import { activityLog, isOwnerDevice, rememberOwnerDevice } from '@/editor/activityLog';
import { ActivityLogCorner } from '@/editor/components/ActivityLogButton';
import { joinSecretCode } from '@/editor/invites';
import { ConnectionNotice } from '@/editor/components/ConnectionNotice';
import { EditorRoom, type EditingResult, type RoomMember } from '@/editor/room';
import { localizedSiteUrl } from '@/editor/siteLinks';
import { PipView, useCompactLayout, usePipStatus, type LayoutSubscriber } from './pip';
import { PresenceSender, presenceOf, presenceSession, type PresenceActivityInput } from './presence';
import { ActivityToken } from './activityToken';
import { PROFILE_STATUS_SCOPE, ProfileStatusController, profileStatusChoice } from './profileStatus';
import { traceIncoming, traceOutgoing, traceStart } from './sdkTrace';
import { DirectInviteToastHost } from './DirectInviteToastHost';
import { createFishContract } from './fishContract';
import { createStudioContract } from './studioContract';
import { StartupLog } from '@/editor/components/StartupLog';
import type { EditorActivityVoiceChannel, EditorLobby } from '@/editor/types';
import { carriedFlagGameOf, inviteScreen, launchInviteCode, launchLinkedGame, launchPromoCode, launchScreen, launchSharedGame, launchTemplateCode, studioEditLaunch, studioStartLaunch, type ActivityLaunchScreen, type CarriedFlagGame, type SharedGame } from './launch';
import { frameOf, KeptFrame, useKeptFrame } from './keptFrame';
import {
  ACTIVITY_PAGE_HEARTBEAT_MS,
  initialFishPageOf,
  initialGamesPageOf,
  initialStudioPageOf,
  launchStampOf,
  loadRestorableActivityPage,
  phaseOfSavedPage,
  saveActivityPage,
  savedPageOfPhase,
  type ActivityLaunchStamp,
  type ActivityPageScope,
} from './page';
import { isSamePhase, nextPhase, PHASE_SCREENS, type Phase, type Step } from './phase';
import { LaunchRecorder, launchMetricsBody, launchOs, sendLaunchMetrics } from './launchMetrics';


// The Discord Activity's shell (activity.html, ./shell.ts): the mode choice, the server's and your settings, and the
// launch routing. The games and the media editor are its two halves, each in an iframe of this page (`GamesFrame` at
// /games/, `StudioFrame` at /studio/), working through this page's Discord SDK, socket and token. Discord loads it
// through its proxy with the url mapping `/` → `<site>/activity`, so the page can only reach the outside through other
// mappings: `/api` → notsoapi's bot surface, `/studio-api` → studio, `/gateway` → gateway.nsb.gg and `/cdn-nsb-gg` →
// cdn.nsb.gg (all set in the developer portal). Flow:
// sdk ready → `POST /auth/activity` with no code (our user token from who Discord's proxy signed onto the request, no
// consent screen; kept in memory: storage inside Discord's iframe can't be relied on) → the instance's launch context
// → the first screen. If that sign-in fails: authorize (a code) → `POST /auth/activity {code}` → sdk authenticate, as
// before. Otherwise the sdk is only `authenticate`d once a command needs it (`ensureSdkAuth` below)


// requests through Discord's proxy, the `/api` url mapping. The site's api client is set to it too (src/activity.tsx),
// for the Server and Your settings' dashboard pages
export const API_BASE = '/.proxy/api';
// the api's studio surface (src/config.ts `studioApiBase`: the settings' files, fonts and jobs), the `/studio-api`
// mapping (src/activity.tsx sets the site's api client to it)
export const STUDIO_API_BASE = '/.proxy/studio-api';
// the Activity's one socket on gateway.nsb.gg (domain-split-plan.md decisions 1 and 18), the `/gateway` url mapping
export const GATEWAY_BASE = '/.proxy/gateway';
const URL_MAPPINGS = [{prefix: '/cdn-nsb-gg', target: 'cdn.nsb.gg'}];
const SITE_URL = 'https://notsobot.com';
// only who they are (Discord's "Access your username, avatar and banner"): the api checks the instance and the server
// with the bot's token, nothing needs their server list. Plus their profile line's permission once they've turned it
// on (./profileStatus): the api's code exchange only checks `identify` is among what was granted
const SCOPES: Array<'identify'> = ['identify'];
const STATUS_SCOPES: Array<'identify' | typeof PROFILE_STATUS_SCOPE> = [...SCOPES, PROFILE_STATUS_SCOPE];

// how long a half's frame stays loaded, hidden, after they leave it (`GamesFrame`, `StudioFrame`, ./keptFrame)
const FRAME_KEEP = 5 * 60 * 1000;
const VOICE_RECHECK_COOLDOWN_MS = 4 * 1000;
const VOICE_RECHECK_INTERVAL_MS = 15 * 1000;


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
  // the NotSoBot community it's running in, null in a dm (and an App Channel outside one)
  communityId: string | null,
  // the server it's running in, null in a dm (and an App Channel outside one)
  guildId: string | null,
  // the voice channel this Activity runs in (or the user is connected to in this server), null outside voice
  voiceChannel: EditorActivityVoiceChannel | null,
  // the Activity's one socket: the editor's rooms and the games ride on it
  room: EditorRoom,
  // the lobby list as of the socket's last `ready` (startup's until then), without the ones closed or deleted since
  lobbies: Array<EditorLobby>,
  // whether a room is running right now, as far as the socket has said: the choice's Edit opens the room list then
  hasLobbies: () => boolean,
  // the entry point's Join: whose launch message it was on (the api only says while the launch is fresh), the choice's
  // "Jump in with someone" lists them first
  joinedUserId: string | null,
  // into an editor room for the studio half (the mode choice's Join, an invite), its answer: `null` when they went
  // somewhere else meanwhile (their spot in it is let go) or a later join replaced it. `invite`: a redeemed invite to
  // it, in place of a password room's password. `from`: the phase that asked (the one on screen when it's left out)
  enterRoom: (documentId: string, invite?: string, from?: Phase) => Promise<EditingResult | null>,
  // a NotSoBot owner, who sees the connection logs (@/editor/components/ActivityLogButton)
  owner: boolean,
  // a link out of the Activity: Discord's "leaving Discord" prompt, the site's pages in the Activity's language
  openExternal: (url: string) => void,
  startPurchase: (skuId: string) => Promise<'purchased' | 'cancelled' | 'unavailable'>,
}


// Discord's client loads an App Channel as a "frame" with `surface=1` (EmbeddedSurfaceType.APP_CHANNEL) and the channel
// in the query, and `instance_id` set to the placeholder `example-cl-instance` rather than left out (the docs say it's
// empty, the client says otherwise, read from discord-webarchive 2026-11-26). A voice channel Activity's url has no
// `surface`, so that's what tells them apart, never `sdk.instanceId`
const APP_CHANNEL_SURFACE = '1';

function isAppChannelFrame(context?: DiscordContext | null): boolean {
  if (context?.surface && typeof context.surface.type === 'number') {
    return context.surface.type === Number(APP_CHANNEL_SURFACE);
  }
  return new URLSearchParams(window.location.search).get('surface') === APP_CHANNEL_SURFACE;
}


// the studio half on its room list, with why they're there (an invite that couldn't be opened, a room refused)
function studioLobbies(notice?: string): Phase {
  return {kind: 'studio_frame', launch: (notice) ? {screen: 'lobbies', notice} : {screen: 'lobbies'}};
}

function joinedStudioRoom(documentId: string, result: EditingResult, from: Phase): Phase {
  if (result.result !== 'ok') {
    return studioLobbies(result.message || translate('editor.session.failed'));
  }
  return {kind: 'studio_frame', launch: {screen: 'editor', documentId, solo: false, backTo: (from.kind === 'choice') ? 'activity' : undefined}};
}

// a first screen (./launch) as a phase, with why they're there (an invite that couldn't be opened). `start`: what a new
// edit was launched on (`studioStartLaunch`)
function screenPhase(screen: ActivityLaunchScreen, notice?: string, start: StudioLaunch = {screen: 'start', mode: 'public'}): Phase {
  switch (screen) {
    case 'start':
      return {kind: 'studio_frame', launch: start};
    case 'games':
      // `/games` opens the games half on its Games tab, a game invite that couldn't be opened on its rooms (with why)
      return {kind: 'games_frame', launch: (notice) ? {screen: 'rooms', notice} : {screen: 'tab'}};
    case 'flag_guesser':
      // Open in Activity on the in-chat Flag Guesser: straight to its rooms
      return {kind: 'games_frame', launch: {screen: 'rooms', game: 'flag_guesser', notice}};
    case 'editor':
      return studioLobbies(notice);
    case 'choice':
      return {kind: 'choice', notice};
  }
}


// The first screen after sign-in, from how they launched it (./launch): something launched on (media or a template) is a
// new edit in the studio half (`start`), `/games` the game rooms, `/editor` (and its Join) the editor's rooms even with
// none running yet (its New button is right there), the app launcher the mode choice, Open in Activity on the in-chat
// Flag Guesser a room continuing it (`carry`, the room list without one), Play on a game's result straight into that
// game (`game`). A room invite is opened before this (see below)
function firstPhase(launch: {surface: string | null, start: StudioLaunch | null, carry: CarriedFlagGame | null, game: SharedGame | null}): Phase {
  const screen = launchScreen(launch.surface, launch.start !== null);
  if (screen === 'games' && launch.game) {
    return {kind: 'games_frame', launch: {screen: 'solo', game: launch.game}};
  }
  // Open in Activity on the in-chat game the bot knew about: a room continuing it, offered before the room list
  if (screen === 'flag_guesser' && launch.carry) {
    return {kind: 'games_frame', launch: {screen: 'carry', carry: launch.carry}};
  }
  return screenPhase(screen, undefined, launch.start ?? undefined);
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
  // the studio half's page the same way: as of its launch until it reports one (`reportStudioPage`)
  const studioPageRef = useRef<StudioSavedPage | null>(null);
  const lastStudioPhaseRef = useRef<Phase | null>(null);
  const fishPageRef = useRef<FishSavedPage | null>(null);
  const lastFishPhaseRef = useRef<Phase | null>(null);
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
  if (phase.kind === 'studio_frame') {
    if (lastStudioPhaseRef.current !== phase) {
      lastStudioPhaseRef.current = phase;
      studioPageRef.current = initialStudioPageOf(phase.launch);
    }
  } else {
    lastStudioPhaseRef.current = null;
    studioPageRef.current = null;
  }
  if (phase.kind === 'fish_frame') {
    if (lastFishPhaseRef.current !== phase) {
      lastFishPhaseRef.current = phase;
      fishPageRef.current = initialFishPageOf(phase.launch);
    }
  } else {
    lastFishPhaseRef.current = null;
    fishPageRef.current = null;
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
      studioPage: studioPageRef.current,
      fishPage: fishPageRef.current,
      settingsPath: settingsPathRef.current,
    });
    if (saved) {
      saveActivityPage({...meta, page: saved});
    }
  }, []);
  const [ setup, setSetup ] = useState<ActivitySetup | null>(null);
  const fishAccess = useGameAccess(setup?.room, 'fishAccess', setup?.owner);
  const realmTableAccess = useGameAccess(setup?.room, 'realmTableBeta', setup?.owner);
  const [ premiumPickerOpen, setPremiumPickerOpen ] = useState(false);
  const [ purchaseNotice, setPurchaseNotice ] = useState<PurchaseHold | null>(null);
  useEffect(() => {
    if (!purchaseNotice || premiumPickerOpen) return;
    const timer = window.setTimeout(() => setPurchaseNotice(null), 6500);
    return () => window.clearTimeout(timer);
  }, [premiumPickerOpen, purchaseNotice]);
  const joinInviteRef = useRef<((code: string) => void) | null>(null);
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
  // where they are, said over the socket for everyone's start screen counts. The studio half says its own while it's on
  // screen (an edit or the start screen is editing, its room list neither): the shell says nothing over it
  const roomScreen = PHASE_SCREENS[phase.kind];
  const onStudio = phase.kind === 'studio_frame';
  useEffect(() => {
    if (!onStudio) {
      setup?.room.setScreen(roomScreen);
    }
  }, [setup, roomScreen, onStudio]);
  // The halves' frames (`GamesFrame`, `StudioFrame`, `FishFrame`): each in the page while it's on screen and kept there,
  // hidden, for FRAME_KEEP after they leave it (./keptFrame). Coming back meanwhile shows the same frame at once
  const onGames = phase.kind === 'games_frame';
  const onFish = phase.kind === 'fish_frame';
  const [ frames ] = useState(() => ({games: new KeptFrame(FRAME_KEEP), studio: new KeptFrame(FRAME_KEEP), fish: new KeptFrame(FRAME_KEEP)}));
  const gamesMounted = useKeptFrame(frames.games, onGames);
  const studioMounted = useKeptFrame(frames.studio, onStudio);
  const fishMounted = useKeptFrame(frames.fish, onFish);
  // the frames' elements, to tell which half's page called the shell (./keptFrame `frameOf`)
  const frameElements = useRef<{games: HTMLIFrameElement | null, studio: HTMLIFrameElement | null, fish: HTMLIFrameElement | null}>({games: null, studio: null, fish: null});
  const gamesFrameRef = useCallback((element: HTMLIFrameElement | null) => {
    frameElements.current.games = element;
  }, []);
  const studioFrameRef = useCallback((element: HTMLIFrameElement | null) => {
    frameElements.current.studio = element;
  }, []);
  const fishFrameRef = useCallback((element: HTMLIFrameElement | null) => {
    frameElements.current.fish = element;
  }, []);
  // the server as they see it on the dashboard: `activityGuild` lets any guild member open the launch server's
  // `Server settings` when editable, while `voiceGuild` resolves the voice channel's server (which may differ from the
  // launch server — e.g. DMs, Group DMs, or another server). Asked non-blocking right after startup.
  const setupGuildId = setup?.guildId ?? null;
  const setupCommunityId = setup?.communityId ?? null;
  const setupVoiceChannel = setup?.voiceChannel ?? null;
  const voiceGuildId = setupVoiceChannel?.guild_id ?? setupGuildId;
  const voiceCommunityId = setupVoiceChannel?.community_id ?? ((!setupVoiceChannel || setupVoiceChannel.guild_id === setupGuildId) ? setupCommunityId : null);
  const [ activityGuild, setActivityGuild ] = useState<UserGuild | null>(null);
  const [ voiceGuild, setVoiceGuild ] = useState<UserGuild | null>(null);
  const lastVoiceCheckAtRef = useRef(0);
  const voiceCheckingRef = useRef(false);
  useEffect(() => {
    if (!setupCommunityId) {
      setActivityGuild(null);
      return;
    }
    let alive = true;
    createActivityRequest(token.get)<UserGuild>(`/users/@me/communities/${pathId(setupCommunityId)}`).then((guild) => {
      if (alive) {
        setActivityGuild(guild);
      }
    }).catch((error) => console.warn('[editor activity] server lookup failed', error));
    return () => {
      alive = false;
    };
  }, [setupCommunityId, token]);
  useEffect(() => {
    if (!voiceCommunityId || voiceCommunityId === setupCommunityId) {
      setVoiceGuild(null);
      return;
    }
    let alive = true;
    createActivityRequest(token.get)<UserGuild>(`/users/@me/communities/${pathId(voiceCommunityId)}`).then((guild) => {
      if (alive) {
        setVoiceGuild(guild);
      }
    }).catch((error) => console.warn('[editor activity] voice server lookup failed', error));
    return () => {
      alive = false;
    };
  }, [voiceCommunityId, setupCommunityId, token]);
  useEffect(() => {
    if (!setup) {
      return;
    }
    const dynamicMusicCommunity = (voiceCommunityId && voiceCommunityId !== setupCommunityId) ? voiceCommunityId : null;
    setup.room.setMusicGuild(dynamicMusicCommunity);
  }, [setup, voiceCommunityId, setupCommunityId]);
  useEffect(() => {
    if (!setup || phase.kind !== 'choice') {
      return;
    }
    let alive = true;
    let activeController: AbortController | null = null;
    const recheckVoice = (force: boolean) => {
      if (!alive || voiceCheckingRef.current) {
        return;
      }
      if (!force && Date.now() - lastVoiceCheckAtRef.current < VOICE_RECHECK_COOLDOWN_MS) {
        return;
      }
      voiceCheckingRef.current = true;
      const controller = new AbortController();
      activeController = controller;
      api.activityVoice(setup.instanceId, controller.signal).then(({ voice_channel }) => {
        if (!alive || controller.signal.aborted) {
          return;
        }
        lastVoiceCheckAtRef.current = Date.now();
        const next = (voice_channel && typeof voice_channel.id === 'string') ? voice_channel : null;
        setSetup((current) => {
          if (!current) {
            return current;
          }
          const prev = current.voiceChannel;
          if (
            (prev?.id ?? null) === (next?.id ?? null)
            && (prev?.name ?? null) === (next?.name ?? null)
            && (prev?.guild_id ?? null) === (next?.guild_id ?? null)
            && (prev?.community_id ?? null) === (next?.community_id ?? null)
          ) {
            return current;
          }
          return {...current, voiceChannel: next};
        });
      }).catch((error) => {
        if (!controller.signal.aborted) {
          console.warn('[editor activity] voice channel recheck failed', error);
        }
      }).finally(() => {
        if (activeController === controller) {
          activeController = null;
        }
        voiceCheckingRef.current = false;
      });
    };
    recheckVoice(false);
    const onFocus = () => recheckVoice(false);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        recheckVoice(false);
      }
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);
    const interval = window.setInterval(() => {
      if (document.visibilityState !== 'hidden') {
        recheckVoice(false);
      }
    }, VOICE_RECHECK_INTERVAL_MS);
    return () => {
      alive = false;
      activeController?.abort();
      voiceCheckingRef.current = false;
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
      window.clearInterval(interval);
    };
  }, [setup, phase.kind, api]);
  const settingsGuild = (activityGuild && Object.values(activityGuild.editable).some(Boolean)) ? activityGuild : null;
  const activeVoiceGuild = (!setupVoiceChannel || !voiceCommunityId)
    ? null
    : (voiceCommunityId === setupCommunityId)
      ? activityGuild
      : (voiceGuild?.id === voiceCommunityId ? voiceGuild : null);
  const voiceMusic = useActivityVoiceMusic({
    enabled: phase.kind === 'choice' && Boolean(setupVoiceChannel) && Boolean(voiceCommunityId),
    communityId: voiceCommunityId,
    discordGuildId: voiceGuildId,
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
    // the games half's listeners for a new launch while it's on screen (./shell.ts `onLaunch`)
    const launchListeners = new Set<(launch: GamesLaunch) => void>();
    // the studio and fishing halves' contracts, once startup has the SDK and the socket
    let studio: ReturnType<typeof createStudioContract> | null = null;
    let fish: ReturnType<typeof createFishContract> | null = null;
    const layoutModeStore = createSignalStore<number | null>(null);
    const thermalStore = createSignalStore<ActivityThermalState>('nominal');
    const orientationStore = createSignalStore<ActivityScreenOrientation | null>(null);
    const hwAccelStore = createSignalStore<boolean | null>(null);
    const discordEnvStore = createSignalStore<DiscordEnvState | null>(null);
    const discordContextStore = createSignalStore<DiscordContext | null>(null);
    const voiceSessionStore = createSignalStore<ActivityVoiceSessionState>(INITIAL_VOICE_SESSION_STATE);
    let stopHardwareEvents = () => {};
    let stopEnvEvents = () => {};
    let stopVoiceSession = () => {};
    let stopEntitlementEvents = () => {};
    const purchaseRefreshTimers: Array<number> = [];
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
        // A room's Join pressed on someone's profile (their line's `secrets.join`, @/editor/invites.ts `joinSecretOf`): Discord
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

        // Mobile audio session hint: use `'ambient'` so game SFX/music mix with ongoing phone music (Spotify, Apple Music)
        // instead of pausing or ducking it. Web/desktop clients ignore/reject this cleanly.
        // TODO(audio-session): consider switching to 'playback' during unmuted Studio video preview and restoring 'ambient' on stop.
        if (sdk.platform === 'mobile') {
          void sendRawCommand<{success?: boolean}>(sdk, 'SET_AUDIO_SESSION_TYPE', {type: 'ambient'}, 2000)
            .then((res) => activityLog.add('sdk', `← SET_AUDIO_SESSION_TYPE ambient success=${String(res?.success ?? true)}`))
            .catch((error: unknown) => activityLog.add('sdk', `SET_AUDIO_SESSION_TYPE skipped: ${String((error as Error)?.message ?? error)}`));
        }

        // Discord client accessibility & Streamer Mode environment updates (zero OAuth, `RPC_EMBEDDED_APP_SCOPE`).
        stopEnvEvents = subscribeRawEvent(sdk, 'DISCORD_ENV_UPDATE', undefined, (raw) => {
          const next = normalizeDiscordEnv(raw);
          if (!alive || !next) {
            return;
          }
          discordEnvStore.set(next);
          setLocalDiscordEnv(next);
        });

        // Canonical embedded surface & launch attribution (`GET_CONTEXT`, zero OAuth). Raced with a short timeout so older
        // clients never delay startup.
        const contextPromise = (typeof window !== 'undefined')
          ? sendRawCommand<DiscordContext>(sdk, 'GET_CONTEXT', undefined, 1500)
              .then((ctx) => {
                if (!alive || !ctx || typeof ctx !== 'object') {
                  return null;
                }
                discordContextStore.set(ctx);
                if (typeof ctx.platform === 'string' && ctx.platform) {
                  sdkPlatform = ctx.platform;
                }
                activityLog.add('sdk', `← GET_CONTEXT surface=${String(ctx.surface?.type)} platform=${String(ctx.platform ?? '')}`);
                return ctx;
              })
              .catch((error: unknown) => {
                activityLog.add('sdk', `GET_CONTEXT skipped: ${String((error as Error)?.message ?? error)}`);
                return null;
              })
          : Promise.resolve(null);
        const resolvedContext = await Promise.race([
          contextPromise,
          new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 1500)),
        ]);
        live();

        // Frame-backed voice session (participants & speaking rings, zero OAuth). Gracefully no-ops outside voice or classic launches.
        const voiceController = createVoiceSessionController(
          sdk,
          (state) => {
            if (!alive) {
              return;
            }
            voiceSessionStore.set(state);
            setLocalVoiceSession(state);
          },
          (text) => activityLog.add('sdk', text),
        );
        void voiceController.start();
        const onVoiceVisibility = () => {
          if (document.visibilityState === 'visible') {
            void voiceController.reprobeIfInactive();
          }
        };
        document.addEventListener('visibilitychange', onVoiceVisibility);
        stopVoiceSession = () => {
          document.removeEventListener('visibilitychange', onVoiceVisibility);
          voiceController.stop();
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
        const ensureSdkAuth = (withProfileStatus: boolean = false, startup: boolean = false, withFriends = false): Promise<Required<ActivityLogin> & {scopes: ReadonlyArray<string>}> => {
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
                scope: [...(withStatusScope ? STATUS_SCOPES : SCOPES), ...(withFriends ? ['relationships.read' as const] : [])],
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
              if (typeof sdk.subscribe === 'function') {
                const onEntitlement = () => triggerPurchaseRefresh();
                sdk.subscribe('ENTITLEMENT_CREATE', onEntitlement)
                  .then(() => {
                    stopEntitlementEvents = () => {
                      sdk.unsubscribe('ENTITLEMENT_CREATE', onEntitlement).catch(() => undefined);
                    };
                  })
                  .catch(() => undefined);
              }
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
        const triggerPurchaseRefresh = () => {
          notifyActivityPurchase();
          const timer = window.setTimeout(() => {
            if (alive) {
              notifyActivityPurchase();
            }
          }, 2500);
          purchaseRefreshTimers.push(timer);
        };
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
        let signedProxy = false;
        try {
          ({ token: signedIn } = await login<ActivityLogin>('/auth/activity', {method: 'POST', body: {locale: navigator.language || undefined}}));
          signedProxy = true;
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
        const effectiveCustomId = resolvedContext?.launch?.custom_id ?? sdk.customId;
        const effectiveReferrerId = resolvedContext?.launch?.referrer_id ?? sdk.referrerId;
        const appChannelFrame = isAppChannelFrame(resolvedContext);
        const attribution = {referrerId: effectiveReferrerId, customId: effectiveCustomId};
        const context = (appChannelFrame) ? await api.appChannel(attribution) : await api.activity(sdk.instanceId, attribution);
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

        // the Activity's one socket on gateway.nsb.gg (domain-split-plan.md decisions 1 and 18): `IDENTIFY` carries
        // `instance_id` so the root socket routes it to `ActivitySocket`
        room = new EditorRoom(
          `${(window.location.protocol === 'https:') ? 'wss:' : 'ws:'}//${window.location.host}${GATEWAY_BASE}`,
          token.get,
          {hello: {instance_id: instanceId}},
        );
        room.fishAccess = Boolean(context.fish_access);
        room.realmTableBeta = Boolean(context.realm_table_beta);
        room.onStatus((status) => {
          if (status === 'denied') {
            fail('editor.activity.denied');
          }
        });
        room.connect();

        // every link out of the Activity (guides, settings, premium) lands here: the site's pages open in the
        // Activity's language, looked up when opened (@/editor/siteLinks)
        const linkSdk = sdk;
        const openExternal = (link: string) => {
          const url = localizedSiteUrl(link, activityLanguage().language);
          withSdkAuth(() => linkSdk.commands.openExternalLink({url})).catch((error) => console.warn('[editor activity] openExternalLink failed', error));
        };
        const startPurchase = async (skuId: string): Promise<'purchased' | 'cancelled' | 'unavailable'> => {
          // A failed check is distinct from a missing SDK. Falling back to the store would bypass the check.
          setPurchaseNotice(null);
          const reason = await checkActivityPurchase(createActivityRequest(token.get), skuId);
          if (reason) {
            triggerPurchaseRefresh();
            setPurchaseNotice(reason);
            return 'cancelled';
          }
          if (typeof linkSdk.commands.startPurchase !== 'function') {
            return 'unavailable';
          }
          try {
            activityLog.add('sdk', `→ START_PURCHASE sku=${skuId}`);
            const entitlements = await linkSdk.commands.startPurchase({sku_id: skuId});
            activityLog.add('sdk', `← START_PURCHASE ok count=${String(Array.isArray(entitlements) ? entitlements.length : 0)}`);
            if (Array.isArray(entitlements) && entitlements.length > 0) {
              triggerPurchaseRefresh();
              return 'purchased';
            }
            return 'cancelled';
          } catch (error: unknown) {
            const raw = error as {code?: unknown, message?: unknown} | null;
            const code = typeof raw?.code === 'number' ? raw.code : null;
            const msg = String(raw?.message ?? error);
            activityLog.add('sdk', `← START_PURCHASE failed code=${String(code ?? '?')} ${msg.slice(0, 160)}`);
            if (code === 1002 || /cancel|abort|dismiss/i.test(msg)) {
              return 'cancelled';
            }
            return 'unavailable';
          }
        };
        // The rooms running now, as far as the socket has said: the list as of its last `ready` (the context's until
        // then) and any that someone's been seen in or that changed since (a new room has no message of its own). For
        // the choice's Edit, which used to go by the list as of startup
        let lobbyIds = new Set(context.lobbies.map((lobby) => lobby.id));
        // the room list itself, for the studio half while it asks for the current one (./shell.ts `lobbies`)
        let lobbyList: Array<EditorLobby> = context.lobbies;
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
        // into an editor room before the studio half opens on it (the half can't hand over an invite): the mode
        // choice's Join, a room invite. Somewhere else by the time it's answered (Back during a reconnect, into a game,
        // the Activity failed), they aren't pulled out of there, and the spot it took is someone else's to take
        const enterRoom = async (documentId: string, invite?: string, from: Phase = phaseRef.current): Promise<EditingResult | null> => {
          const join = ++joins;
          const result = await room!.setEditing(documentId, undefined, invite);
          if (!alive || join !== joins) {
            return null;
          }
          if (result.result === 'ok') {
            lobbyIds.add(documentId);
            if (!isSamePhase(from, phaseRef.current)) {
              void room!.setEditing(null);
              return null;
            }
          }
          return result;
        };
        const mediaUrl = (typeof context.launch?.media_url === 'string') ? context.launch.media_url : null;
        // a template link someone shared in chat (`shareLink`'s custom id), or `/editor template:` (the bot's launch):
        // the studio half fetches it and puts its steps on whatever's picked on the start screen
        const templateCode = launchTemplateCode(effectiveCustomId, context.launch);

        // whoever the socket already said is editing (its `ready` can come before this is listening)
        sawEditors(room.members);
        // the rooms running now (see `lobbyIds`) and the list the room list starts from. Being moved out of a room
        // (removed, closed, a reconnect found it full) is the studio half's to say
        room.subscribe((event) => {
          if (!alive) {
            return;
          }
          if (event.t === 'ready') {
            lobbyIds = new Set(event.lobbies.map((lobby) => lobby.id));
            lobbyList = event.lobbies;
            sawEditors(event.members);
            setSetup((current) => (current) ? {...current, lobbies: event.lobbies} : current);
          } else if (event.t === 'members') {
            sawEditors(event.members);
          } else if (event.t === 'lobby_edited' || event.t === 'lobby_updated') {
            lobbyIds.add(event.document_id);
          } else if (event.t === 'lobby_closed' || event.t === 'lobby_deleted') {
            lobbyIds.delete(event.document_id);
            lobbyList = lobbyList.filter((lobby) => lobby.id !== event.document_id);
            setSetup((current) => (current) ? {...current, lobbies: current.lobbies.filter((lobby) => lobby.id !== event.document_id)} : current);
          } else if (event.t === 'music_state' || event.t === 'music_tabletop' || event.t === 'music_sfx') {
            emitActivityMusicEvent(event);
          }
        });

        const shellRoom = room;
        const hasFishAccess = () => context.owner || shellRoom.fishAccess;

        // a room invite they launched on (a shared link or the Join on its post): redeemed, then straight into its room.
        // One that can't be opened lands on its kind's room list (the choice when that's unknown), saying why. `null`:
        // an editor room's answer came after they went somewhere else
        const openInvite = async (code: string): Promise<Phase | null> => {
          const from = phaseRef.current;
          try {
            const target = await api.invites.redeem(code, instanceId);
            if (target.kind === 'game') {
              // The invitation covers just this room unless the player already has independent access.
              if (target.game === 'fishing') {
                return {kind: 'fish_frame', launch: {screen: 'room', roomId: target.room_id, invitedOnly: !hasFishAccess()}};
              }
              // into the games half, straight to its room: a password room now lets them in, a watch-only one makes
              // them a watcher
              return {kind: 'games_frame', launch: {screen: 'room', roomId: target.room_id, backTo: (from.kind === 'choice') ? 'activity' : undefined}};
            }
            if (target.kind === 'linux') {
              // into the games half's Linux, which joins the host's session: the invite lets them in past joins the
              // host turned away
              return {kind: 'games_frame', launch: {screen: 'linux', sessionId: target.room_id}};
            }
            if (target.kind === 'editor') {
              // into the room with the invite first (a password room lets them in with it), then the studio half
              // opens on the edit
              const result = await enterRoom(target.room_id, code, from);
              return (result) ? joinedStudioRoom(target.room_id, result, from) : null;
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
        lastVoiceCheckAtRef.current = Date.now();
        setSetup({instanceId, communityId: context.community_id ?? null, guildId: context.guild_id, voiceChannel, room, lobbies: context.lobbies, hasLobbies: () => lobbyIds.size > 0, joinedUserId, enterRoom, owner: context.owner, openExternal, startPurchase});
        // The halves' way into this page (./shell.ts, the contract with notsogames.com-web and notsostudio.com-web): each
        // lives in an iframe (/games/, /studio/) and uses this page's SDK, socket and token instead of a handshake of its
        // own (Discord ignores a second page in the frame). Set before the first screen, which may be a half already
        const shellSdk = sdk;
        const taken = new WeakSet<Phase>();
        // something a half sent (its profile line) while its own frame is the one on screen: never from the other
        // half's frame kept hidden (a page that's loading, not yet told apart, counts as the one on screen)
        const isFrameOnScreen = (value: unknown): boolean => {
          const kind = phaseRef.current.kind;
          if (kind !== 'games_frame' && kind !== 'studio_frame' && kind !== 'fish_frame') {
            return false;
          }
          const from = frameOf(value, frameElements.current);
          const expected = (kind === 'studio_frame') ? 'studio' : (kind === 'fish_frame') ? 'fish' : 'games';
          return from === null || from === expected;
        };
        studio = createStudioContract({
          phase: () => phaseRef.current,
          taken,
          setPhase: (next) => setPhase(next),
          savePage: (page) => {
            studioPageRef.current = page;
            persistCurrentPage();
          },
          sdk: shellSdk,
          lobbies: () => lobbyList,
        });
        fish = createFishContract({
          phase: () => phaseRef.current,
          taken,
          setPhase: (next) => setPhase(next),
          savePage: (page) => {
            fishPageRef.current = page;
            persistCurrentPage();
          },
        });
        const translatePoint = (point: {x: number, y: number}): {x: number, y: number} => {
          const kind = phaseRef.current.kind;
          const iframe = (kind === 'games_frame') ? frameElements.current.games
            : (kind === 'studio_frame') ? frameElements.current.studio
            : (kind === 'fish_frame') ? frameElements.current.fish
            : null;
          const rect = iframe?.getBoundingClientRect();
          const x = Math.round(point.x + (rect?.left ?? 0));
          const y = Math.round(point.y + (rect?.top ?? 0));
          return {
            x: Math.max(0, Math.min(65_535, x)),
            y: Math.max(0, Math.min(65_535, y)),
          };
        };
        const openUserProfile = async (userId: string): Promise<boolean> => {
          if (!/^\d{17,20}$/.test(userId)) {
            return false;
          }
          try {
            const res = await sendRawCommand<{opened?: boolean}>(shellSdk, 'OPEN_USER_PROFILE', {user_id: userId}, 3000);
            return res?.opened === true;
          } catch (error) {
            activityLog.add('sdk', `OPEN_USER_PROFILE skipped: ${String((error as Error)?.message ?? error)}`);
            return false;
          }
        };
        const openUserPopout = async (userId: string, point: {x: number, y: number}): Promise<boolean> => {
          if (!/^\d{17,20}$/.test(userId)) {
            return false;
          }
          const coords = translatePoint(point);
          try {
            const res = await sendRawCommand<{opened?: boolean}>(shellSdk, 'OPEN_USER_POPOUT', {user_id: userId, ...coords}, 3000);
            if (res?.opened === true) {
              return true;
            }
          } catch (error) {
            activityLog.add('sdk', `OPEN_USER_POPOUT fallback: ${String((error as Error)?.message ?? error)}`);
          }
          return openUserProfile(userId);
        };
        const openUserContextMenu = async (userId: string, point: {x: number, y: number}): Promise<boolean> => {
          if (!/^\d{17,20}$/.test(userId)) {
            return false;
          }
          const coords = translatePoint(point);
          try {
            const res = await sendRawCommand<{opened?: boolean}>(shellSdk, 'OPEN_CONTEXT_MENU', {type: 'user', id: userId, ...coords}, 3000);
            return res?.opened === true;
          } catch (error) {
            activityLog.add('sdk', `OPEN_CONTEXT_MENU skipped: ${String((error as Error)?.message ?? error)}`);
            return false;
          }
        };
        const openInviteDialog = async (): Promise<boolean> => {
          if (sdkScopes === null || typeof shellSdk.commands.openInviteDialog !== 'function') {
            return false;
          }
          try {
            await shellSdk.commands.openInviteDialog();
            return true;
          } catch (error) {
            activityLog.add('sdk', `OPEN_INVITE_DIALOG failed: ${String((error as Error)?.message ?? error)}`);
            return false;
          }
        };
        const initiateImageUpload = async (): Promise<string | null> => {
          if (typeof shellSdk.commands.initiateImageUpload !== 'function') {
            return null;
          }
          try {
            const result = await withSdkAuth(() => shellSdk.commands.initiateImageUpload());
            return (typeof result?.image_url === 'string' && result.image_url) ? result.image_url : null;
          } catch (error) {
            activityLog.add('sdk', `INITIATE_IMAGE_UPLOAD skipped: ${String((error as Error)?.message ?? error)}`);
            return null;
          }
        };

        window.__nsbActivityShell = {
          version: ACTIVITY_SHELL_VERSION,
          sdk: shellSdk,
          instanceId,
          guildId: context.guild_id ?? null,
          communityId: context.community_id ?? null,
          owner: context.owner,
          get fishAccess() { return hasFishAccess(); },
          get realmTableBeta() { return shellRoom.realmTableBeta; },
          locales: context.locales,
          token: token.get,
          room: shellRoom,
          withSdkAuth,
          isSdkAuthenticated: () => sdkScopes !== null,
          ensureAccessToken: async () => (await ensureSdkAuth()).access_token,
          ...(signedProxy && import.meta.env.VITE_DISCORD_FRIENDS_ENABLED === 'true' ? {
            findDiscordFriends: async () => {
              // Discord accepts one authentication per connection. Never widen the startup request.
              const auth = await ensureSdkAuth(false, false, true);
              if (!auth.scopes.includes('relationships.read')) throw new Error('restart');
              const result = await shellSdk.commands.getRelationships();
              return result.relationships.filter(r => r.type === 1 && !r.user.bot).map(r => r.user.id);
            },
          } : {}),
          openExternal: (url) => {
            withSdkAuth(() => shellSdk.commands.openExternalLink({url})).catch((error) => console.warn('[editor activity] openExternalLink failed', error));
          },
          // this page's own profile line stops while a half is on (PresenceSync isn't mounted then). A frame kept hidden
          // after they left it says nothing: anything late from it would replace this page's line
          setPresence: (line) => {
            const { activity, session } = line;
            if (!isFrameOnScreen(line)) {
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
          // the half has already unmounted its screens (left its room, let go of the socket's listeners). Its frame stays
          // loaded, hidden, for FRAME_KEEP
          back: (notice) => setPhase({kind: 'choice', notice}),
          // the kept frame shown again (above): each half's listener goes with its own frame, told apart by the page it
          // came from (a page still loading, not yet told apart: the frame on screen)
          onShown: (listener) => {
            const activeKind = (phaseRef.current.kind === 'studio_frame') ? 'studio'
              : (phaseRef.current.kind === 'fish_frame') ? 'fish'
              : 'games';
            const kind = frameOf(listener, frameElements.current) ?? activeKind;
            const listeners = frames[kind].shownListeners;
            listeners.add(listener);
            return () => {
              listeners.delete(listener);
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
          discordEnv: discordEnvStore.signal,
          discordContext: discordContextStore.signal,
          voiceSession: voiceSessionStore.signal,
          openUserPopout,
          openUserProfile,
          openUserContextMenu,
          openInviteDialog,
          initiateImageUpload,
          startPurchase,
          openPremiumPicker: () => setPremiumPickerOpen(true),
          reportPage: (page) => {
            if (phaseRef.current.kind !== 'games_frame') {
              return;
            }
            gamesPageRef.current = page;
            persistCurrentPage();
          },
          // the studio & fishing halves' contracts
          ...studio.contract,
          ...fish.contract,
        };

        // a profile Join after the first screen: its invite opened like a launch's. Into a room with its half on screen,
        // the half is told (it reads its launch only when it opens); anything else is a screen change, the half's frame
        // taking the launch when it's shown
        onJoin = (code) => {
          void openInvite(code).then((next) => {
            if (!alive || !next) {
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
            if (studio?.deliver(next)) {
              return;
            }
            if (fish?.deliver(next)) {
              return;
            }
            setPhase(next);
          });
        };
        joinInviteRef.current = onJoin;

        const scope: ActivityPageScope = {
          instanceId,
          channelId: resolvedContext?.surface?.channel_id ?? sdk.channelId ?? null,
          guildId: context.guild_id ?? resolvedContext?.surface?.guild_id ?? sdk.guildId ?? null,
          appChannel: appChannelFrame,
        };
        const stamp = launchStampOf(effectiveCustomId, context.launch);
        pageMetaRef.current = {scope, stamp};

        const hasPendingJoin = Boolean(pendingJoin);
        const restorable = loadRestorableActivityPage({scope, stamp, hasPendingJoin}, bootAt);
        const voiceCommunityId = voiceChannel?.community_id ?? ((voiceChannel?.guild_id && voiceChannel.guild_id === context.guild_id) ? (context.community_id ?? null) : null);
        const restoredPhase = (restorable) ? phaseOfSavedPage(restorable.page, context.community_id ?? null, voiceCommunityId) : null;
        restored = Boolean(restorable && restoredPhase);
        if (restorable && restoredPhase) {
          activityLog.add('startup', `restored page ${restoredPhase.kind} (${restorable.matchedBy}, ${Math.max(0, Math.round(restorable.ageMs / 1000))}s old)`);
        }

        // one that came while signing in is what opens, over the launch's own
        const inviteCode = pendingJoin ?? launchInviteCode(effectiveCustomId, context.launch);
        pendingJoin = null;
        // a game's link (notsogames.com's Discord card) opens that game, it's what they just clicked
        const linkedGame = launchLinkedGame(effectiveCustomId);
        const promoCode = launchPromoCode(effectiveCustomId);
        // an editor invite whose answer came late can't be: nothing's on screen before the first screen
        const first = restoredPhase
          ?? ((inviteCode) ? ((await openInvite(inviteCode)) ?? {kind: 'choice' as const})
            : (linkedGame) ? {kind: 'games_frame' as const, launch: {screen: 'play' as const, game: linkedGame}}
            : (promoCode) ? {
              kind: 'games_frame' as const,
              launch: {
                screen: 'tab' as const,
                promo: context.promo ?? {status: 'invalid' as const, slug: promoCode, tickets: 0, items: []},
              },
            }
            : firstPhase({
              surface,
              start: (mediaUrl || templateCode) ? studioStartLaunch(mediaUrl, surface, templateCode) : null,
              carry: carriedFlagGameOf(context.launch),
              game: launchSharedGame(context.launch),
            }));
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
      stopEnvEvents();
      stopVoiceSession();
      stopEntitlementEvents();
      for (const timer of purchaseRefreshTimers) {
        window.clearTimeout(timer);
      }
      setLocalThermalState('nominal');
      setLocalOrientation(null);
      setLocalHardwareAcceleration(null);
      setLocalDiscordEnv(null);
      setLocalVoiceSession(null);
      layoutModeStore.clear();
      thermalStore.clear();
      orientationStore.clear();
      hwAccelStore.clear();
      discordEnvStore.clear();
      discordContextStore.clear();
      voiceSessionStore.clear();
      onJoin = null;
      joinInviteRef.current = null;
      pageMetaRef.current = null;
      launchListeners.clear();
      studio?.clear();
      fish?.clear();
      delete window.__nsbActivityShell;
      room?.close();
      presence?.close();
      profileStatus?.close();
    };
  }, [api, token, phaseRef, setPhase, frames, persistCurrentPage]);

  // The screens' root is `display: contents` (no box of its own, the layout is what it was) and says the phase:
  // `data-state`, with `data-step` while it's starting and `data-failure` when it couldn't
  if (phase.kind === 'loading') {
    return (
      <div className='contents' data-state={phase.kind} data-step={phase.step}>
        <ActivityLoading stage={stageOfStep(phase.step)} consent={phase.step === 'authorize'}/>
        {/* before sign-in it can't ask the api who's there: the device's last sign-in (@/editor/activityLog) */}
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
  const openExternal = setup.openExternal;
  // a half's frame is the one on screen: it says the profile line, the small view, the connection and its own logs
  const onHalf = onGames || onStudio || onFish;
  const screen = (() => {
    switch (phase.kind) {
      case 'choice':
        return (
          <ModeChoice
            room={setup.room}
            notice={phase.notice}
            // the studio half: the running lobbies when there are any right now, otherwise a new edit
            onEdit={() => setPhase({kind: 'studio_frame', launch: studioEditLaunch(setup.hasLobbies())})}
            onGame={() => setPhase({kind: 'games_frame', launch: {screen: 'tab'}})}
            onRealmTable={realmTableAccess ? () => setPhase({kind: 'games_frame', launch: {screen: 'solo', game: 'realm_table'}}) : undefined}
            onFish={fishAccess ? () => setPhase({kind: 'fish_frame', launch: {screen: 'cove'}}) : undefined}
            // the room lists themselves, even with nothing running (each has its own New)
            onRooms={{
              editor: () => setPhase(studioLobbies()),
              games: () => setPhase({kind: 'games_frame', launch: {screen: 'rooms', backTo: 'activity'}}),
            }}
            first={setup.joinedUserId}
            lobbyCount={setup.lobbies.length}
            // someone's room here: a game room opens like it does from its list (a password one closes back to that
            // game's rooms saying so), a lobby is entered here and the studio half opens on it, or on its room list
            // saying why when that's refused
            onJoin={async (target) => {
              if (target.kind === 'room') {
                if (target.game === 'fishing') {
                  setPhase({kind: 'fish_frame', launch: {screen: 'room', roomId: target.roomId, invitedOnly: !fishAccess}}, phase);
                  return;
                }
                setPhase({kind: 'games_frame', launch: {screen: 'room', roomId: target.roomId, backTo: 'activity'}}, phase);
                return;
              }
              const result = await setup.enterRoom(target.documentId, undefined, phase);
              if (!result) {
                return;
              }
              setPhase(joinedStudioRoom(target.documentId, result, phase), phase);
            }}
            onYourSettings={() => setPhase({kind: 'user_settings'})}
            server={(settingsGuild) ? {guild: settingsGuild, onOpen: () => setPhase({kind: 'server_settings', guildId: settingsGuild.id})} : null}
            voiceMusic={(setupVoiceChannel && activeVoiceGuild) ? {
              channelName: setupVoiceChannel.name,
              guildName: activeVoiceGuild.name,
              crossServer: activeVoiceGuild.id !== setupCommunityId,
              music: voiceMusic.music,
              loading: voiceMusic.loading,
              fetchedAt: voiceMusic.fetchedAt,
              busyAction: voiceMusic.busyAction,
              error: voiceMusic.error,
              editable: activeVoiceGuild.editable.music,
              onControl: voiceMusic.control,
              onOpen: () => setPhase({kind: 'server_settings', guildId: activeVoiceGuild.id, initialTab: 'music'}),
              onOpenTabletop: () => setPhase({kind: 'server_settings', guildId: activeVoiceGuild.id, initialTab: 'music', initialMusicView: 'tabletop'}),
            } : null}
          />
        );
      case 'server_settings':
        return (
          <SettingsLoader key='server' name='server settings' load={loadServerSettings} onBack={() => setPhase({kind: 'choice'})}>
            {(ServerSettingsScreen) => (
              <ServerSettingsScreen
                guildId={phase.guildId}
                guild={(activityGuild?.id === phase.guildId) ? activityGuild : (voiceGuild?.id === phase.guildId) ? voiceGuild : null}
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
      case 'studio_frame':
      case 'fish_frame':
        // the half's frame, below: it stays in the page a while after they leave it
        return null;
      default:
        // a phase without a screen doesn't compile (it used to render nothing)
        return phase satisfies never;
    }
  })();
  return (
    // `data-layout`: `compact` while Discord shows it small (the corner window, a call's tile): ./pip's PipView is up,
    // or on a half its own
    <div className='contents' data-state={phase.kind} data-layout={(compact) ? 'compact' : 'full'}>
      {/* every guide in the How to play sheets' switcher, Retro's too: it's out for everyone (notsogames.com-web's
          src/activity-games/retro/access.ts), like the games half's sheets list it */}
      <GuideLinksProvider openExternal={openExternal} slugs={GUIDE_SLUGS}>
        {screen}
        {(gamesMounted) ? <GamesFrame key='games-frame' shown={onGames} frameRef={gamesFrameRef}/> : null}
        {(studioMounted) ? <StudioFrame key='studio-frame' shown={onStudio} frameRef={studioFrameRef}/> : null}
        {(fishMounted) ? <FishFrame key='fish-frame' shown={onFish} frameRef={fishFrameRef}/> : null}
        {/* the socket's gone and coming back: said on every screen but the halves', which say it themselves. Always
            mounted, so it knows the socket was open before whichever screen they're on now. The halves also say their
            own Discord profile line and small view, so this page's stay off while one is on */}
        <ConnectionNotice room={setup.room} muted={onHalf}/>
        <DirectInviteToastHost
          room={setup.room}
          lobbies={setup.lobbies}
          linuxSessionId={() => (phaseRef.current.kind === 'games_frame' && gamesPageRef.current?.screen === 'linux') ? (gamesPageRef.current.sessionId ?? null) : null}
          onJoinInvite={(code) => joinInviteRef.current?.(code)}
        />
        {(presence && !onHalf) ? <PresenceSync sender={presence} phase={phase}/> : null}
        {(compact && !onHalf) ? <PipView phase={phase}/> : null}
        {(premiumPickerOpen) ? (
          <ActivityPremiumModal
            notice={purchaseNotice}
            onPurchase={setup.startPurchase}
            onOpenExternal={openExternal}
            onClose={() => {setPremiumPickerOpen(false); setPurchaseNotice(null);}}
          />
        ) : null}
        {purchaseNotice && !premiumPickerOpen ? (
          <div className='pointer-events-none fixed inset-x-4 top-3 z-[60] mx-auto max-w-md rounded-lg border border-line-strong bg-surface px-4 py-3 text-center text-sm text-fg shadow-lg' role='status'>
            {t(`premium.billing.${purchaseNotice}`)}
          </div>
        ) : null}
        {/* the owners' connection logs on every screen; each half has its own corner button */}
        {(setup.owner && !onHalf) ? <ActivityLogCorner/> : null}
        {/* the loading frame, fading out over the first screen */}
        {(handoff === 'leaving') ? <ActivityLoading stage='opening' leaving/> : null}
      </GuideLinksProvider>
    </div>
  );
}


// how often a loading half's frame is checked for its first screen, and how long after its page loaded it's shown
// anyway (a script that never ran leaves it empty: better blank than a spinner for good)
const FRAME_CHECK_INTERVAL = 100;
const FRAME_SHOW_ANYWAY = 10 * 1000;

interface HalfFrameProps {
  // on screen, otherwise kept loaded and hidden (`hidden`), saying nothing (the half unmounted its screens on Back)
  shown: boolean,
  // the iframe element, for telling which half's page called the shell (./keptFrame `frameOf`)
  frameRef: (element: HTMLIFrameElement | null) => void,
}

// A half (./shell.ts): its page through its URL mapping with Discord's query (the instance, the platform, an App
// Channel's `surface`). It finds this page's SDK and socket on window.parent. Until its page has drawn something (its
// `#root` has children: its first screen, or its own failure) the frame is invisible over the loading frame, instead of
// its blank page. `data-frame`: `loading`, `ready`
function HalfFrame({ shown, frameRef, half, title, src, allow }: HalfFrameProps & {half: 'games' | 'studio' | 'fish', title: string, src: string, allow: string}) {
  const frame = useRef<HTMLIFrameElement | null>(null);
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
    <div hidden={!shown} data-frame={(ready) ? 'ready' : 'loading'} data-half={half} className='relative h-[var(--editor-height,100dvh)] w-full overflow-hidden'>
      {(handoff === 'gone') ? null : <ActivityLoading stage='opening' inFrame leaving={handoff === 'leaving'}/>}
      <iframe
        ref={(element) => {
          frame.current = element;
          frameRef(element);
        }}
        title={title}
        src={src}
        // what this frame has, handed down (an iframe can only pass on what it's allowed itself)
        allow={allow}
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

// The games half: notsogames.com's, through the URL mapping /games → notsogames.com/activity
function GamesFrame(props: HalfFrameProps) {
  return <HalfFrame {...props} half='games' title='NotSoGames' src={`${GAMES_HALF_PATH}${window.location.search}`} allow='autoplay; gamepad'/>;
}

// The studio half (the editor's room list, its start screen and the editor): notsostudio.com's, through the URL mapping
// /studio → notsostudio.com/activity. Copy link and pasting a file need the clipboard
export function StudioFrame(props: HalfFrameProps) {
  return <HalfFrame {...props} half='studio' title='NotSoStudio' src={`${STUDIO_HALF_PATH}${window.location.search}`} allow='autoplay; clipboard-write; clipboard-read'/>;
}

// The fishing half (Stillwater Cove): notsofish.com's, through the URL mapping /fish → notsofish.com/activity
export function FishFrame(props: HalfFrameProps) {
  return <HalfFrame {...props} half='fish' title='NotSoFish' src={`${FISH_HALF_PATH}${window.location.search}`} allow='autoplay; gamepad; clipboard-write; pointer-lock'/>;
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
