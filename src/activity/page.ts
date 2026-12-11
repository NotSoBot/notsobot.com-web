import type { FishLaunch, FishSavedPage, GamesLaunch, GamesSavedPage, StudioLaunch, StudioLobbyMode, StudioSavedPage } from '@/activity/shell';

import type { Phase } from './phase';


// Saves and restores which screen the Discord Activity is on across Discord pop-outs, pop-backs, and quick reloads.
// Discord destroys the Activity iframe and mounts a new one on `<client_id>.discordsays.com` when popped out, wiping
// all in-memory state. Matching by `instanceId` covers reloads and shared-channel pop-outs; a short same-channel
// fallback covers solo pop-outs where Discord allocates a fresh `instanceId` for the same channel.

export const ACTIVITY_PAGE_STORAGE_KEY = 'nsb.activity.page';
export const SAME_INSTANCE_TTL_MS = 10 * 60 * 1000;
export const SAME_CHANNEL_FALLBACK_TTL_MS = 45 * 1000;
export const ACTIVITY_PAGE_HEARTBEAT_MS = 20 * 1000;
export const MAX_STORED_SCOPES = 6;
const FUTURE_SKEW_TOLERANCE_MS = 60 * 1000;
const LEAVE_PATH = '/leave';

export type SavedActivityPage =
  | {kind: 'choice'}
  | {kind: 'server_settings', guildId: string, path?: string}
  | {kind: 'user_settings', path?: string}
  | {kind: 'games_frame', page: GamesSavedPage}
  // the studio half's page (`reportStudioPage`), handed back to it as its launch
  | {kind: 'studio_frame', page: StudioSavedPage}
  // the fishing half's page (`reportFishPage`), handed back to it as its launch
  | {kind: 'fish_frame', page: FishSavedPage};

export interface ActivityPageScope {
  instanceId: string,
  channelId: string | null,
  guildId: string | null,
  appChannel: boolean,
}

export interface ActivityLaunchStamp {
  customId: string | null,
  launchStoredAt: number | null,
}

interface StoredActivityPageEntry {
  scope: ActivityPageScope,
  stamp: ActivityLaunchStamp,
  page: SavedActivityPage,
  savedAt: number,
}

export type ActivityPageStorage = Pick<Storage, 'getItem' | 'setItem'>;

function defaultStorage(): ActivityPageStorage | null {
  try {
    return (typeof window !== 'undefined') ? window.localStorage : null;
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}

function isLobbyMode(value: unknown): value is StudioLobbyMode {
  return value === 'solo' || value === 'public' || value === 'password';
}

function matchesPathSegment(path: string, prefix: string): boolean {
  if (!path.startsWith(prefix)) {
    return false;
  }
  const next = path.charAt(prefix.length);
  return next === '' || next === '/' || next === '?';
}

export function validateServerSettingsPath(guildId: string, path: string | undefined): string | undefined {
  if (!isNonEmptyString(guildId) || typeof path !== 'string' || !path || path === LEAVE_PATH) {
    return undefined;
  }
  return matchesPathSegment(path, `/dashboard/communities/${guildId}`) ? path : undefined;
}

export function validateUserSettingsPath(path: string | undefined): string | undefined {
  if (typeof path !== 'string' || !path || path === LEAVE_PATH) {
    return undefined;
  }
  if (!matchesPathSegment(path, '/dashboard')) {
    return undefined;
  }
  if (
    matchesPathSegment(path, '/dashboard/premium')
    || matchesPathSegment(path, '/dashboard/communities')
    || matchesPathSegment(path, '/dashboard/servers')
  ) {
    return undefined;
  }
  return path;
}

function isGamesRoomsPage(value: unknown): boolean {
  return isRecord(value) && value.screen === 'rooms'
    && (value.game === undefined || isNonEmptyString(value.game))
    && (value.backTo === undefined || value.backTo === 'activity');
}

function isValidGamesSavedPage(value: unknown): value is GamesSavedPage {
  if (!isRecord(value) || typeof value.screen !== 'string') {
    return false;
  }
  switch (value.screen) {
    case 'tab':
      return true;
    case 'rooms':
      return isGamesRoomsPage(value);
    case 'room':
      return (
        isNonEmptyString(value.roomId)
        && (value.watch === undefined || typeof value.watch === 'boolean')
        && (value.backTo === undefined || value.backTo === 'activity' || value.backTo === 'games' || isGamesRoomsPage(value.backTo))
        && (value.game === undefined || isNonEmptyString(value.game))
      );
    case 'carry':
      return (
        isRecord(value.carry)
        && (value.carry.difficulty === 'easy' || value.carry.difficulty === 'medium' || value.carry.difficulty === 'hard')
        && typeof value.carry.has_flag === 'boolean'
      );
    case 'linux':
      return value.sessionId === undefined || isNonEmptyString(value.sessionId);
    case 'screen':
      return isNonEmptyString(value.kind);
    default:
      return false;
  }
}

function isValidStudioSavedPage(value: unknown): value is StudioSavedPage {
  if (!isRecord(value) || typeof value.screen !== 'string') {
    return false;
  }
  switch (value.screen) {
    case 'lobbies':
      return true;
    case 'start':
      return isLobbyMode(value.mode) && (value.backTo === undefined || value.backTo === 'activity');
    case 'editor':
      return isNonEmptyString(value.documentId) && typeof value.solo === 'boolean' && (value.backTo === undefined || value.backTo === 'activity');
    default:
      return false;
  }
}

function isValidFishSavedPage(value: unknown): value is FishSavedPage {
  if (!isRecord(value) || typeof value.screen !== 'string') {
    return false;
  }
  switch (value.screen) {
    case 'cove':
      return true;
    case 'room':
      return isNonEmptyString(value.roomId) && (value.invitedOnly === undefined || typeof value.invitedOnly === 'boolean');
    default:
      return false;
  }
}

function isValidSavedActivityPage(value: unknown): value is SavedActivityPage {
  if (!isRecord(value) || typeof value.kind !== 'string') {
    return false;
  }
  switch (value.kind) {
    case 'choice':
      return true;
    case 'server_settings':
      return (
        isNonEmptyString(value.guildId)
        && (value.path === undefined || (typeof value.path === 'string' && validateServerSettingsPath(value.guildId, value.path) !== undefined))
      );
    case 'user_settings':
      return value.path === undefined || (typeof value.path === 'string' && validateUserSettingsPath(value.path) !== undefined);
    case 'games_frame':
      return isValidGamesSavedPage(value.page);
    case 'studio_frame':
      return isValidStudioSavedPage(value.page);
    case 'fish_frame':
      return isValidFishSavedPage(value.page);
    default:
      return false;
  }
}

function isValidScope(value: unknown): value is ActivityPageScope {
  if (!isRecord(value) || !isNonEmptyString(value.instanceId)) {
    return false;
  }
  return (
    (value.channelId === null || typeof value.channelId === 'string')
    && (value.guildId === null || typeof value.guildId === 'string')
    && typeof value.appChannel === 'boolean'
  );
}

function isValidStamp(value: unknown): value is ActivityLaunchStamp {
  if (!isRecord(value)) {
    return false;
  }
  return (
    (value.customId === null || typeof value.customId === 'string')
    && (value.launchStoredAt === null || (typeof value.launchStoredAt === 'number' && Number.isFinite(value.launchStoredAt)))
  );
}

function isValidStoredEntry(value: unknown, now: number): value is StoredActivityPageEntry {
  if (!isRecord(value)) {
    return false;
  }
  if (typeof value.savedAt !== 'number' || !Number.isFinite(value.savedAt)) {
    return false;
  }
  const ageMs = now - value.savedAt;
  if (ageMs < -FUTURE_SKEW_TOLERANCE_MS || ageMs > SAME_INSTANCE_TTL_MS) {
    return false;
  }
  return isValidScope(value.scope) && isValidStamp(value.stamp) && isValidSavedActivityPage(value.page);
}

function sameChannelScope(a: ActivityPageScope, b: ActivityPageScope): boolean {
  return (
    a.channelId !== null
    && a.channelId.length > 0
    && a.channelId === b.channelId
    && a.guildId === b.guildId
    && a.appChannel === b.appChannel
  );
}

function readEntries(storage: ActivityPageStorage | null, now: number): Array<StoredActivityPageEntry> {
  if (!storage) {
    return [];
  }
  try {
    const raw = storage.getItem(ACTIVITY_PAGE_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter((entry): entry is StoredActivityPageEntry => isValidStoredEntry(entry, now));
  } catch {
    return [];
  }
}

export function launchStampOf(
  customId: string | null | undefined,
  launch: Record<string, unknown> | null | undefined,
): ActivityLaunchStamp {
  const normalizedCustomId = (typeof customId === 'string' && customId.trim().length > 0) ? customId.trim() : null;
  const rawStoredAt = launch?.stored_at;
  const launchStoredAt = (typeof rawStoredAt === 'number' && Number.isFinite(rawStoredAt)) ? rawStoredAt : null;
  return {customId: normalizedCustomId, launchStoredAt};
}

export function initialGamesPageOf(launch: GamesLaunch): GamesSavedPage {
  switch (launch.screen) {
    case 'tab':
    case 'play':
      return {screen: 'tab'};
    case 'rooms':
      return {screen: 'rooms', game: launch.game, backTo: launch.backTo};
    case 'room':
      return {screen: 'room', roomId: launch.roomId, backTo: launch.backTo};
    case 'carry':
      return {screen: 'carry', carry: launch.carry};
    case 'solo':
      return {screen: 'screen', kind: launch.game};
    case 'linux':
      return {screen: 'linux', sessionId: launch.sessionId};
    case 'restore':
      return launch.page;
  }
}

// the studio half's page as of its launch, until it reports its own (`reportStudioPage`): the room list's, the start
// screen's (a launch on media or a template is a new edit for everyone), the editor's. Never a notice or a template's
// questions, only the screen
export function initialStudioPageOf(launch: StudioLaunch): StudioSavedPage {
  switch (launch.screen) {
    case 'lobbies':
      return {screen: 'lobbies'};
    case 'start':
      return {screen: 'start', mode: launch.mode, backTo: launch.backTo};
    case 'editor':
      return {screen: 'editor', documentId: launch.documentId, solo: launch.solo, backTo: launch.backTo};
    case 'template':
    case 'media':
      return {screen: 'start', mode: 'public'};
  }
}

export function initialFishPageOf(launch: FishLaunch): FishSavedPage {
  switch (launch.screen) {
    case 'cove':
      return {screen: 'cove'};
    case 'room':
      return {screen: 'room', roomId: launch.roomId, ...(launch.invitedOnly ? {invitedOnly: true} : {})};
  }
}

export function savedPageOfPhase(
  phase: Phase,
  extras: {gamesPage?: GamesSavedPage | null, studioPage?: StudioSavedPage | null, fishPage?: FishSavedPage | null, settingsPath?: string | null} = {},
): SavedActivityPage | null {
  switch (phase.kind) {
    case 'loading':
    case 'failed':
      return null;
    case 'choice':
      return {kind: 'choice'};
    case 'server_settings': {
      const path = validateServerSettingsPath(phase.guildId, extras.settingsPath ?? phase.initialPath);
      return (path) ? {kind: 'server_settings', guildId: phase.guildId, path} : {kind: 'server_settings', guildId: phase.guildId};
    }
    case 'user_settings': {
      const path = validateUserSettingsPath(extras.settingsPath ?? phase.initialPath);
      return (path) ? {kind: 'user_settings', path} : {kind: 'user_settings'};
    }
    case 'games_frame':
      return {kind: 'games_frame', page: extras.gamesPage ?? initialGamesPageOf(phase.launch)};
    case 'studio_frame':
      return {kind: 'studio_frame', page: extras.studioPage ?? initialStudioPageOf(phase.launch)};
    case 'fish_frame':
      return {kind: 'fish_frame', page: extras.fishPage ?? initialFishPageOf(phase.launch)};
  }
}

// A saved page as the screen it reopens (after a pop-out or a reload). A server's settings only in that server (or
// the server whose voice channel they're currently connected to), the halves' pages handed back to them as their launch:
// an editor room the socket isn't in is the studio half's to enter (and to say why not)
export function phaseOfSavedPage(saved: SavedActivityPage, guildId: string | null, voiceGuildId: string | null = null): Phase | null {
  switch (saved.kind) {
    case 'choice':
      return {kind: 'choice'};
    case 'server_settings': {
      const matchesLaunch = Boolean(guildId && saved.guildId === guildId);
      const matchesVoice = Boolean(voiceGuildId && saved.guildId === voiceGuildId);
      if (!matchesLaunch && !matchesVoice) {
        return null;
      }
      return {kind: 'server_settings', guildId: saved.guildId, initialPath: validateServerSettingsPath(saved.guildId, saved.path)};
    }
    case 'user_settings':
      return {kind: 'user_settings', initialPath: validateUserSettingsPath(saved.path)};
    case 'games_frame':
      return {kind: 'games_frame', launch: {screen: 'restore', page: saved.page}};
    case 'studio_frame':
      return {kind: 'studio_frame', launch: saved.page};
    case 'fish_frame':
      return {kind: 'fish_frame', launch: saved.page};
  }
}

export function saveActivityPage(
  input: {scope: ActivityPageScope, stamp: ActivityLaunchStamp, page: SavedActivityPage},
  now: number = Date.now(),
  storage: ActivityPageStorage | null = defaultStorage(),
): void {
  if (!storage || !isNonEmptyString(input.scope.instanceId) || !isValidSavedActivityPage(input.page)) {
    return;
  }
  const existing = readEntries(storage, now).filter(
    (entry) => entry.scope.instanceId !== input.scope.instanceId && !sameChannelScope(entry.scope, input.scope),
  );
  const next: Array<StoredActivityPageEntry> = [
    {scope: input.scope, stamp: input.stamp, page: input.page, savedAt: now},
    ...existing,
  ].slice(0, MAX_STORED_SCOPES);
  try {
    storage.setItem(ACTIVITY_PAGE_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // storage full or disabled
  }
}

export function loadRestorableActivityPage(
  input: {scope: ActivityPageScope, stamp: ActivityLaunchStamp, hasPendingJoin: boolean},
  bootAt: number = Date.now(),
  storage: ActivityPageStorage | null = defaultStorage(),
): {page: SavedActivityPage, matchedBy: 'instance' | 'channel', ageMs: number} | null {
  if (input.hasPendingJoin || !storage || !isNonEmptyString(input.scope.instanceId)) {
    return null;
  }
  const entries = readEntries(storage, bootAt);
  let matched: StoredActivityPageEntry | null = null;
  let matchedBy: 'instance' | 'channel' = 'instance';

  const byInstance = entries
    .filter((entry) => entry.scope.instanceId === input.scope.instanceId)
    .sort((a, b) => b.savedAt - a.savedAt);
  if (byInstance.length > 0) {
    matched = byInstance[0];
    matchedBy = 'instance';
  } else if (input.scope.channelId !== null) {
    const byChannel = entries
      .filter((entry) => {
        if (!sameChannelScope(entry.scope, input.scope)) {
          return false;
        }
        const ageMs = bootAt - entry.savedAt;
        return ageMs >= -FUTURE_SKEW_TOLERANCE_MS && ageMs <= SAME_CHANNEL_FALLBACK_TTL_MS;
      })
      .sort((a, b) => b.savedAt - a.savedAt);
    if (byChannel.length > 0) {
      matched = byChannel[0];
      matchedBy = 'channel';
    }
  }

  if (!matched) {
    return null;
  }
  if (input.stamp.customId !== null && input.stamp.customId !== matched.stamp.customId) {
    return null;
  }
  if (
    input.stamp.launchStoredAt !== null
    && (matched.stamp.launchStoredAt === null || input.stamp.launchStoredAt > matched.stamp.launchStoredAt)
  ) {
    return null;
  }
  return {
    page: matched.page,
    matchedBy,
    ageMs: bootAt - matched.savedAt,
  };
}
