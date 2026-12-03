import type { translate } from '@/i18n';

import type { Phase } from './activityPhase';
import type { PipRoom, PipStatus } from './pip';


// What their Discord profile says while they're in the Activity (the sdk's `setActivity`, Discord's "rich presence"):
// under "Playing NotSoBot", which screen they're on, and in an edit or a game what's going on in it. Built from the
// phase and from what the screen on show already says about itself for the small window (./pip), so the editor
// doesn't publish anything new for it. The games half (notsogames.com's, in an iframe) says its own through the shell
// (src/activity/shell.ts `setPresence`), this one stays quiet meanwhile.
// Sent without an OAuth scope: Discord's client takes `SET_ACTIVITY` with the scope an Activity's frame has from the
// start (`RPC_EMBEDDED_APP_SCOPE`), but then looks the frame up and only finds it in some places (a server voice channel
// in its app), answering 5012 everywhere else. Its docs' `rpc.activities.write` is the opt-in on top (./profileStatus).
// Everyone who can see their profile reads it: a room's name is there only when anyone could find and join it, a
// password room says it's private, a solo one that it's solo. Never a file name


// 0 = "Playing", 2 = "Listening to", 3 = "Watching", 5 = "Competing in"
export type PresenceActivityType = 0 | 2 | 3 | 5;
// Discord StatusDisplayTypes: 0 = NAME ("NotSoBot"), 1 = STATE, 2 = DETAILS
export type StatusDisplayType = 0 | 1 | 2;

export interface PresenceAssets {
  large_image?: string,
  large_text?: string,
  small_image?: string,
  small_text?: string,
}

// the activity as the sdk takes it, only what's used here
export interface PresenceActivity {
  type: PresenceActivityType,
  status_display_type?: StatusDisplayType,
  details: string,
  state?: string,
  assets?: PresenceAssets,
  timestamps?: {start: number, end?: number},
  // `id`: a joinable room's (the games half's, with `secrets`)
  party?: {id?: string, size: [number, number]},
  // `join`: an invite to the room (../invites.ts `joinSecretOf`), what Discord's Join on the profile hands back
  secrets?: {join: string},
}

export type PresenceActivityInput = Omit<PresenceActivity, 'timestamps'> & {
  timestamps?: {start: number, end?: number},
};

// the api's seats (`ROOM_MAX_EDITORS` in ../room.ts): a party shows as "(3 of 10)" next to the state
export const PRESENCE_EDITOR_SEATS = 10;

type Translate = typeof translate;

// between the parts of a state line, as the bot's info displays join theirs
const SEPARATOR = ' • ';


// after the game's or the editor's name: the room's own name when it's open to anyone, otherwise only what kind of
// room it is. Null for an unnamed open room
export function roomLabel(room: PipRoom, t: Translate): string | null {
  if (room.solo) {
    return t('editor.presence.solo');
  }
  if (room.locked) {
    return t('editor.presence.private_room');
  }
  // one line on the profile (the api keeps names to 40 characters already)
  const name = room.name?.replace(/\s+/g, ' ').trim();
  return (name) ? name : null;
}

// the first line, Discord takes 2..128 characters
function presenceText(value: string | null | undefined, fallback: string): string {
  const cleaned = value?.replace(/\s+/g, ' ').trim().slice(0, 128);
  return (cleaned && cleaned.length >= 2) ? cleaned : fallback;
}

function presenceImageUrl(value: string | null | undefined): string | null {
  const cleaned = value?.trim();
  return (cleaned && /^https?:\/\//i.test(cleaned) && cleaned.length <= 300) ? cleaned : null;
}

// the first line, Discord takes up to 128 characters
function detailsOf(title: string, room: PipRoom, t: Translate): string {
  return [ title, roomLabel(room, t) ].filter(Boolean).join(SEPARATOR).slice(0, 128);
}

// what the timer counts from (`PresenceSender.update`): a room from when they entered it, even when it's renamed;
// anywhere else from when the first line changed
export function presenceSession(phase: Phase, activity: PresenceActivityInput): string {
  switch (phase.kind) {
    case 'editor':
      return `editor:${phase.documentId}`;
    case 'server_settings':
      return (activity.type === 2) ? `music:${activity.details}` : `details:${activity.details}`;
    default:
      return `details:${activity.details}`;
  }
}


// what the profile says on a screen, `null` for the ones that say nothing (starting up, failed: whatever Discord shows
// by itself stays; the games half: it says its own)
export function presenceOf(phase: Phase, status: PipStatus, t: Translate): PresenceActivityInput | null {
  // the editor says what's in it once it's loaded (the joining screen before that has no status)
  if (status?.kind === 'editor' && phase.kind === 'editor') {
    return {
      type: (status.watching) ? 3 : 0,
      ...((status.watching) ? {status_display_type: 2 as const} : {}),
      details: detailsOf(t('editor.title'), status.room, t),
      state: t((status.watching) ? 'editor.presence.watching_edit' : 'editor.presence.editing'),
      // only once someone else is in it: "(1 of 10)" alone in a lobby reads as an empty room
      ...((1 < status.people) ? {party: {size: [status.people, PRESENCE_EDITOR_SEATS]}} : {}),
    };
  }
  if (status?.kind === 'music' && phase.kind === 'server_settings') {
    if (status.mode === 'tabletop') {
      return {
        type: 2,
        ...((status.title) ? {status_display_type: 2 as const} : {}),
        details: (status.title) ? presenceText(status.title, t('editor.presence.tabletop_mixer')) : t('editor.presence.tabletop_mixer'),
        state: t((status.title) ? 'editor.presence.tabletop_mixer' : 'editor.presence.tabletop_mixing'),
      };
    }
    if (status.title) {
      const details = presenceText(status.title, t('editor.presence.music_player'));
      const image = presenceImageUrl(status.thumbnail);
      const state = (status.paused)
        ? (status.artist ? presenceText(`${status.artist}${SEPARATOR}${t('editor.presence.paused')}`, t('editor.presence.paused')) : t('editor.presence.paused'))
        : (status.artist ? presenceText(status.artist, t('editor.presence.music_player')) : t('editor.presence.music_player'));
      return {
        type: 2,
        status_display_type: 2,
        details,
        state,
        ...((image) ? {assets: {large_image: image, large_text: details}} : {}),
        ...((!status.paused && status.timestamps) ? {timestamps: status.timestamps} : {}),
      };
    }
    return {
      type: 2,
      details: t('editor.presence.music_player'),
      state: t('editor.presence.music_idle'),
    };
  }
  switch (phase.kind) {
    case 'loading':
    case 'failed':
    case 'games_frame':
      return null;
    case 'choice':
      return {type: 0, details: t('editor.presence.main_menu'), state: t('editor.presence.choosing')};
    case 'server_settings':
      return {type: 0, details: t('editor.presence.settings'), state: t('editor.presence.server_settings')};
    case 'user_settings':
      return {type: 0, details: t('editor.presence.settings'), state: t('editor.presence.personal_settings')};
    case 'lobbies':
    case 'start':
      return {type: 0, details: t('editor.title'), state: t('editor.presence.starting_edit')};
    case 'editor':
      return {type: 0, details: t('editor.title'), state: t('editor.presence.opening_edit')};
  }
}


// Discord's client takes a handful of presence updates a window and drops the rest, so at most one goes out every
// `MIN_GAP` ms and only the newest of the ones asked for meanwhile, and the same one twice is sent once.
// The timer next to it (`timestamps.start`) counts from when its session last changed (`presenceSession`, the first
// line when none is given): how long they've been in this room, not since the Activity opened
export const PRESENCE_MIN_GAP = 4 * 1000;

export class PresenceSender {
  private sentKey: string | null = null;
  private pending: PresenceActivityInput | null = null;
  // the newest line asked for, for `resend`
  private latest: PresenceActivityInput | null = null;
  private lastSentAt = -Infinity;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private session: string | null = null;
  private startedAt = 0;
  private closed = false;

  constructor(
    private readonly send: (activity: PresenceActivity) => Promise<unknown>,
    private readonly now: () => number = Date.now,
  ) {}

  update(activity: PresenceActivityInput | null, session: string | null = activity?.details ?? null): void {
    if (this.closed || !activity) {
      return;
    }
    if (session !== this.session) {
      this.session = session;
      this.startedAt = this.now();
    }
    this.pending = activity;
    this.latest = activity;
    this.flush();
  }

  // the newest line once more, even one already sent (Discord took it without showing it, or turned it away): after
  // the profile line's permission came through (./profileStatus). Same timer, same gap
  resend(): void {
    if (this.closed || !this.latest) {
      return;
    }
    this.sentKey = null;
    this.pending = this.pending ?? this.latest;
    this.flush();
  }

  close(): void {
    this.closed = true;
    this.pending = null;
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  private flush(): void {
    if (this.timer !== null || !this.pending) {
      return;
    }
    const activity: PresenceActivity = {
      ...this.pending,
      timestamps: this.pending.timestamps ?? {start: this.startedAt},
    };
    const key = JSON.stringify(activity);
    if (key === this.sentKey) {
      this.pending = null;
      return;
    }
    const wait = this.lastSentAt + PRESENCE_MIN_GAP - this.now();
    if (0 < wait) {
      this.timer = setTimeout(() => {
        this.timer = null;
        this.flush();
      }, wait);
      return;
    }
    this.pending = null;
    this.sentKey = key;
    this.lastSentAt = this.now();
    // a profile line isn't worth a failure on screen: the next change tries again
    this.send(activity).catch((error) => {
      console.warn('[editor activity] setActivity failed', error);
      if (this.sentKey === key) {
        this.sentKey = null;
      }
    });
  }
}
