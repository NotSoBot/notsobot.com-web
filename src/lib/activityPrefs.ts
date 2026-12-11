import { useSyncExternalStore } from 'react';


// The Activity's own settings (its settings sheet, src/activity-games/ActivitySettings.tsx), per viewer in local
// storage. Storage that throws keeps the defaults, and a change still holds for the visit. The language isn't one: it
// follows the bot's (src/editor/activityLanguage.ts)

// the lobby's How to play card: open until they've finished a game of it then folded (their own fold wins), open every
// time, or not shown at all
export type LobbyRulesPref = 'until_played' | 'always' | 'never';

export interface ActivityPrefs {
  lobbyRules: LobbyRulesPref,
  // the dot on a How to play button whose guide they haven't opened
  guideDots: boolean,
  showChat: boolean,
  chatPreviews: boolean,
  showReactions: boolean,
  reactionSounds: boolean,
  // animations and transitions off, as with the system's reduce motion (which always applies too)
  lessMotion: boolean,
  // the card games' four-colour suits (diamonds blue, clubs green), off by default
  fourColourSuits: boolean,
  // Durak's "Skip throw-ins I can't make": a throw-in window you hold nothing for is Done by itself after a moment, on
  // by default
  autoDone: boolean,
  backgammonAutoRoll: boolean,
  backgammonAutoForced: boolean,
  // the games' sounds (notsogames.com-web src/lib/gameSound.ts), on by default
  sound: boolean,
  // every game's volume, 0-100 (the default 100: the full mix): the synthesized table sounds and Retro's emulator alike
  volume: number,
  // Bingo's spoken ball calls (the pre-rendered en/es/pt clips), on by default and only ever heard with Sound on
  voice: boolean,
  // background music in games and room lobbies (notsogames.com-web src/lib/gameMusic.ts), on by default
  music: boolean,
  // background music volume, 0-100 (default 35: sits gently under game sounds and voice chat)
  musicVolume: number,
  // haptic vibration for game moves, hits and your turn (Vibration API), on by default
  vibration: boolean,
  // Cup Toss' throw: pull back from the ball and let go, or flick toward the cups (the default flick)
  cupTossThrowStyle: CupTossThrowPref,
  // Pool's power: pull the cue back from the ball and let go, or drag the power bar beside the table (the default pull)
  poolShot: PoolShotPref,
  // Darts' throw: flick up toward the board, or aim sight and release (the default flick)
  dartsThrowStyle: DartsThrowPref,
  // Darts' x01 checkout route helper pill (on by default)
  dartsCheckoutHint: boolean,
  // Star Cluster Ball's roll: pull back sling or flick up (the default sling)
  starClusterBallRollStyle: StarClusterBallRollPref,
  // Bowling's roll: flick up or aim & meter (the default flick)
  bowlingRollStyle: BowlingRollPref,
  // Cornhole's throw: flick up or aim & meter (the default flick)
  cornholeThrowStyle: CornholeThrowPref,
  // When to show connection stats (ping) in games: only when slow, always, or off (the default high)
  connectionStats: ConnectionStatsPref,
  // Ping threshold (ms) for `connectionStats: 'high'`, 50-500 (default 150)
  connectionPingThreshold: number,
  // Preferred player color & icon in game lobbies (used as join hints, persisted for guests too)
  playerColor: string | null,
  playerIcon: string | null,
}

export type CupTossThrowPref = 'pull' | 'flick';
export type PoolShotPref = 'pull' | 'bar';
export type DartsThrowPref = 'flick' | 'aim';
export type StarClusterBallRollPref = 'sling' | 'flick';
export type BowlingRollPref = 'flick' | 'meter';
export type CornholeThrowPref = 'flick' | 'meter';
export type ConnectionStatsPref = 'high' | 'always' | 'off';

export const CONNECTION_PING_THRESHOLD_MIN = 50;
export const CONNECTION_PING_THRESHOLD_MAX = 500;
export const CONNECTION_PING_THRESHOLD_STEP = 25;
export const CONNECTION_PING_THRESHOLD_DEFAULT = 150;
export const MUSIC_VOLUME_DEFAULT = 35;

const STORAGE_KEY = 'nsb.activity.prefs';

export const DEFAULT_ACTIVITY_PREFS: ActivityPrefs = {
  showChat: true, chatPreviews: true, showReactions: true, reactionSounds: true,
  lobbyRules: 'until_played', guideDots: true, lessMotion: false, fourColourSuits: false, autoDone: true, backgammonAutoRoll: false, backgammonAutoForced: true, sound: true, volume: 100, voice: true, music: true, musicVolume: MUSIC_VOLUME_DEFAULT, vibration: true, cupTossThrowStyle: 'flick', poolShot: 'pull', dartsThrowStyle: 'flick', dartsCheckoutHint: true, starClusterBallRollStyle: 'sling', bowlingRollStyle: 'flick', cornholeThrowStyle: 'flick', connectionStats: 'high', connectionPingThreshold: CONNECTION_PING_THRESHOLD_DEFAULT, playerColor: null, playerIcon: null,
};

const LOBBY_RULES: ReadonlyArray<LobbyRulesPref> = ['until_played', 'always', 'never'];
const CUP_TOSS_THROWS: ReadonlyArray<CupTossThrowPref> = ['flick', 'pull'];
const POOL_SHOTS: ReadonlyArray<PoolShotPref> = ['pull', 'bar'];
const DARTS_THROWS: ReadonlyArray<DartsThrowPref> = ['flick', 'aim'];
const SCB_ROLLS: ReadonlyArray<StarClusterBallRollPref> = ['sling', 'flick'];
const BOWLING_ROLLS: ReadonlyArray<BowlingRollPref> = ['flick', 'meter'];
const CORNHOLE_THROWS: ReadonlyArray<CornholeThrowPref> = ['flick', 'meter'];
const CONNECTION_STATS: ReadonlyArray<ConnectionStatsPref> = ['high', 'always', 'off'];
const PLAYER_COLORS: ReadonlyArray<string> = ['bone', 'clay', 'rose', 'cyan', 'lime', 'lavender', 'teal', 'cobalt', 'amber', 'emerald', 'coral', 'slate', 'seat_ink.obsidian', 'seat_ink.jade', 'seat_ink.gilded', 'seat_ink.prismatic'];
const PLAYER_ICONS: ReadonlyArray<string> = ['ring', 'dot', 'diamond', 'triangle', 'hex', 'star', 'shield', 'crown', 'cross', 'bolt', 'moon', 'clover', 'flame', 'heart', 'spade', 'paw', 'player_icon.comet', 'player_icon.skull', 'player_icon.laurel', 'player_icon.trophy'];


// what's saved, null when storage can't be read at all (a value that isn't ours reads as the defaults)
function readStored(): ActivityPrefs | null {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
  let stored: Partial<Record<keyof ActivityPrefs, unknown>> = {};
  try {
    const parsed: unknown = (raw) ? JSON.parse(raw) : null;
    if (parsed && typeof parsed === 'object') {
      stored = parsed as Partial<Record<keyof ActivityPrefs, unknown>>;
    }
  } catch {
    // not json: the defaults
  }
  return {
    lobbyRules: (LOBBY_RULES.includes(stored.lobbyRules as LobbyRulesPref)) ? stored.lobbyRules as LobbyRulesPref : DEFAULT_ACTIVITY_PREFS.lobbyRules,
    guideDots: (typeof stored.guideDots === 'boolean') ? stored.guideDots : DEFAULT_ACTIVITY_PREFS.guideDots,
    showChat: stored.showChat !== false,
    chatPreviews: stored.chatPreviews !== false,
    showReactions: stored.showReactions !== false,
    reactionSounds: stored.reactionSounds !== false,
    lessMotion: (typeof stored.lessMotion === 'boolean') ? stored.lessMotion : DEFAULT_ACTIVITY_PREFS.lessMotion,
    fourColourSuits: (typeof stored.fourColourSuits === 'boolean') ? stored.fourColourSuits : DEFAULT_ACTIVITY_PREFS.fourColourSuits,
    backgammonAutoRoll: stored.backgammonAutoRoll === true,
    backgammonAutoForced: stored.backgammonAutoForced !== false,
    autoDone: (typeof stored.autoDone === 'boolean') ? stored.autoDone : DEFAULT_ACTIVITY_PREFS.autoDone,
    sound: (typeof stored.sound === 'boolean') ? stored.sound : DEFAULT_ACTIVITY_PREFS.sound,
    volume: (typeof stored.volume === 'number' && Number.isFinite(stored.volume)) ? Math.max(0, Math.min(100, Math.round(stored.volume))) : DEFAULT_ACTIVITY_PREFS.volume,
    voice: (typeof stored.voice === 'boolean') ? stored.voice : DEFAULT_ACTIVITY_PREFS.voice,
    music: (typeof stored.music === 'boolean') ? stored.music : DEFAULT_ACTIVITY_PREFS.music,
    musicVolume: (typeof stored.musicVolume === 'number' && Number.isFinite(stored.musicVolume)) ? Math.max(0, Math.min(100, Math.round(stored.musicVolume))) : DEFAULT_ACTIVITY_PREFS.musicVolume,
    vibration: (typeof stored.vibration === 'boolean') ? stored.vibration : DEFAULT_ACTIVITY_PREFS.vibration,
    cupTossThrowStyle: (CUP_TOSS_THROWS.includes(stored.cupTossThrowStyle as CupTossThrowPref)) ? stored.cupTossThrowStyle as CupTossThrowPref : DEFAULT_ACTIVITY_PREFS.cupTossThrowStyle,
    poolShot: (POOL_SHOTS.includes(stored.poolShot as PoolShotPref)) ? stored.poolShot as PoolShotPref : DEFAULT_ACTIVITY_PREFS.poolShot,
    dartsThrowStyle: (DARTS_THROWS.includes(stored.dartsThrowStyle as DartsThrowPref)) ? stored.dartsThrowStyle as DartsThrowPref : DEFAULT_ACTIVITY_PREFS.dartsThrowStyle,
    dartsCheckoutHint: (typeof stored.dartsCheckoutHint === 'boolean') ? stored.dartsCheckoutHint : DEFAULT_ACTIVITY_PREFS.dartsCheckoutHint,
    starClusterBallRollStyle: (SCB_ROLLS.includes(stored.starClusterBallRollStyle as StarClusterBallRollPref)) ? stored.starClusterBallRollStyle as StarClusterBallRollPref : DEFAULT_ACTIVITY_PREFS.starClusterBallRollStyle,
    bowlingRollStyle: (BOWLING_ROLLS.includes(stored.bowlingRollStyle as BowlingRollPref)) ? stored.bowlingRollStyle as BowlingRollPref : DEFAULT_ACTIVITY_PREFS.bowlingRollStyle,
    cornholeThrowStyle: (CORNHOLE_THROWS.includes(stored.cornholeThrowStyle as CornholeThrowPref)) ? stored.cornholeThrowStyle as CornholeThrowPref : DEFAULT_ACTIVITY_PREFS.cornholeThrowStyle,
    connectionStats: (CONNECTION_STATS.includes(stored.connectionStats as ConnectionStatsPref)) ? stored.connectionStats as ConnectionStatsPref : DEFAULT_ACTIVITY_PREFS.connectionStats,
    connectionPingThreshold: (typeof stored.connectionPingThreshold === 'number' && Number.isFinite(stored.connectionPingThreshold))
      ? Math.max(CONNECTION_PING_THRESHOLD_MIN, Math.min(CONNECTION_PING_THRESHOLD_MAX, Math.round(stored.connectionPingThreshold)))
      : DEFAULT_ACTIVITY_PREFS.connectionPingThreshold,
    playerColor: (typeof stored.playerColor === 'string' && PLAYER_COLORS.includes(stored.playerColor)) ? stored.playerColor : DEFAULT_ACTIVITY_PREFS.playerColor,
    playerIcon: (typeof stored.playerIcon === 'string' && PLAYER_ICONS.includes(stored.playerIcon)) ? stored.playerIcon : DEFAULT_ACTIVITY_PREFS.playerIcon,
  };
}

// one object until a change, useSyncExternalStore compares snapshots by identity
let current: ActivityPrefs | null = null;
const listeners = new Set<() => void>();

export function activityPrefs(): ActivityPrefs {
  if (!current) {
    current = (typeof window === 'undefined') ? DEFAULT_ACTIVITY_PREFS : (readStored() ?? DEFAULT_ACTIVITY_PREFS);
  }
  return current;
}

// A change goes onto what's saved now, not what this page read first: the games half's page (notsogames.com-web,
// same origin under the Activity's proxy) writes the same key, and a stale copy here would put back what it changed. Storage that can't be read, or
// that refused this page's last write, keeps this page's own copy (it has changes storage doesn't)
let unsaved = false;

export function setActivityPrefs(changes: Partial<ActivityPrefs>): void {
  current = {...(((unsaved) ? null : readStored()) ?? activityPrefs()), ...changes};
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    unsaved = false;
  } catch {
    // this visit only
    unsaved = true;
  }
  applyActivityMotion();
  listeners.forEach((listener) => listener());
}

// the other half's page changed them (the browser tells every other page on this origin): read again, re-render, and
// its Less motion applies here too
function onStorage(event: StorageEvent): void {
  if (event.key !== STORAGE_KEY && event.key !== null) {
    return;
  }
  // what the other page saved wins over a change of this one's storage never took
  unsaved = false;
  current = null;
  applyActivityMotion();
  listeners.forEach((listener) => listener());
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', onStorage);
}

// also for code outside React (the sound engine's level, Retro's player)
export function subscribeActivityPrefs(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useActivityPrefs(): ActivityPrefs {
  return useSyncExternalStore(subscribeActivityPrefs, activityPrefs, () => DEFAULT_ACTIVITY_PREFS);
}


// Less motion as `<html data-motion="reduce">`: index.css stops animations and transitions under it like it does for
// the system setting, and prefersReducedMotion (./motion) says yes for the ones started from code
export function applyActivityMotion(): void {
  if (typeof document === 'undefined') {
    return;
  }
  const { thermal, discordReducedMotion } = document.documentElement.dataset;
  if (activityPrefs().lessMotion || thermal === 'serious' || thermal === 'critical' || discordReducedMotion === 'true') {
    document.documentElement.dataset.motion = 'reduce';
  } else {
    delete document.documentElement.dataset.motion;
  }
}
