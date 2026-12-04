import type { GamesLaunch, GamesSavedPage } from '@/activity/shell';

import type { LobbyMode } from '../components/RoomSettings';
import type { Phase } from './activityPhase';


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
  | {kind: 'lobbies'}
  | {kind: 'start', mode: LobbyMode}
  | {kind: 'editor', documentId: string, solo: boolean}
  | {kind: 'server_settings', guildId: string, path?: string}
  | {kind: 'user_settings', path?: string}
  | {kind: 'games_frame', page: GamesSavedPage};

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

function isLobbyMode(value: unknown): value is LobbyMode {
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
  return matchesPathSegment(path, `/dashboard/servers/${guildId}`) ? path : undefined;
}

export function validateUserSettingsPath(path: string | undefined): string | undefined {
  if (typeof path !== 'string' || !path || path === LEAVE_PATH) {
    return undefined;
  }
  if (!matchesPathSegment(path, '/dashboard')) {
    return undefined;
  }
  if (matchesPathSegment(path, '/dashboard/premium') || matchesPathSegment(path, '/dashboard/servers')) {
    return undefined;
  }
  return path;
}

function isValidGamesSavedPage(value: unknown): value is GamesSavedPage {
  if (!isRecord(value) || typeof value.screen !== 'string') {
    return false;
  }
  switch (value.screen) {
    case 'tab':
      return true;
    case 'rooms':
      return value.game === undefined || isNonEmptyString(value.game);
    case 'room':
      return (
        isNonEmptyString(value.roomId)
        && (value.watch === undefined || typeof value.watch === 'boolean')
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

function isValidSavedActivityPage(value: unknown): value is SavedActivityPage {
  if (!isRecord(value) || typeof value.kind !== 'string') {
    return false;
  }
  switch (value.kind) {
    case 'choice':
    case 'lobbies':
      return true;
    case 'start':
      return isLobbyMode(value.mode);
    case 'editor':
      return isNonEmptyString(value.documentId) && typeof value.solo === 'boolean';
    case 'server_settings':
      return (
        isNonEmptyString(value.guildId)
        && (value.path === undefined || (typeof value.path === 'string' && validateServerSettingsPath(value.guildId, value.path) !== undefined))
      );
    case 'user_settings':
      return value.path === undefined || (typeof value.path === 'string' && validateUserSettingsPath(value.path) !== undefined);
    case 'games_frame':
      return isValidGamesSavedPage(value.page);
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
      return (launch.game) ? {screen: 'rooms', game: launch.game} : {screen: 'rooms'};
    case 'room':
      return {screen: 'room', roomId: launch.roomId};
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

export function savedPageOfPhase(
  phase: Phase,
  extras: {gamesPage?: GamesSavedPage | null, settingsPath?: string | null} = {},
): SavedActivityPage | null {
  switch (phase.kind) {
    case 'loading':
    case 'failed':
      return null;
    case 'choice':
      return {kind: 'choice'};
    case 'lobbies':
      return {kind: 'lobbies'};
    case 'start':
      return {kind: 'start', mode: phase.mode};
    case 'editor':
      return {kind: 'editor', documentId: phase.documentId, solo: phase.solo};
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
