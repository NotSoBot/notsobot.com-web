import { activityLog, summarize } from './activityLog';
import { alphaActivity, GatewayRecovery } from './gatewayRecovery';
import { decodeFrame, encodeFrame, refusedCommand } from './frames';
import type { EditorDocument, EditorLobby, EditorStep } from './types';


// The Activity's shared room (activity-plan.md "Rooms protocol"): one websocket per activity instance, every stack
// change is an op the api applies in order and sends back to everyone as the whole document. Edits from here are
// shown at once (optimistic), the api's document replaces them when it arrives.
// The same socket carries the flag game (activity-plan.md "One Activity socket"): its `game_*` ops go out through
// `sendMessage`, its `game.*` messages come back through `onGame` (src/activity-games/connection.ts reads them)

export interface RoomMember {
  user_id: string,
  discord_id?: string | null,
  username: string,
  avatar_url: string | null,
  premium_tier?: 'premium' | 'plus' | 'max' | null,
  // the lobby (group document) they're editing, null when they're only in the activity
  editing?: string | null,
  // the part of the activity they're on, as their client said (`setScreen`), null on the start screen
  screen?: RoomScreen | null,
  // the game room they're in (playing or watching), the api's own: the start screen's "Join <name>" goes there. Null
  // outside one and in a solo room. `game` is a `GameKind` (activity-games/protocol.ts)
  playing?: RoomMemberPlaying | null,
}

export interface RoomMemberPlaying {
  room_id: string,
  game: string,
}

// where in the Activity someone is, for the start screen's counts
export type RoomScreen = 'editor' | 'games';

// people editing the group's document at once (the api's `ROOM_MAX_EDITORS`, it enforces it)
export const ROOM_MAX_EDITORS = 10;
// how long joining the group edit waits for the room before going ahead (saves over http still check the cap)
const EDITING_WAIT = 8000;
// the api's lobby lock codes (`EDITOR_LOBBY_LOCKED`, `EDITOR_LOBBY_PASSWORD_INVALID`)
const UNKNOWN_EDITOR_DOCUMENT = 10043;
const EDITOR_LOBBY_LOCKED = 50060;
const EDITOR_LOBBY_PASSWORD_INVALID = 50061;
const EDITOR_LOBBY_KICKED = 50062;
// how long a kick or close waits for the api's answer
const MODERATE_WAIT = 8000;

// Where someone's pointer is, for the others in their lobby: over the preview (0-1 across the media), over an effect
// tile (its picker tab, the tile, 0-1 across it) or over a step. Never saved
export type RoomCursor =
  | {at: 'preview', x: number, y: number}
  | {at: 'picker', tab: string, effect: string | null, x?: number, y?: number}
  | {at: 'step', step_id: string};

// how often a moving pointer goes out (the last position always does)
const CURSOR_INTERVAL = 66;

export type EditingResult = {result: 'ok' | 'full' | 'locked' | 'wrong' | 'kicked' | 'gone' | 'timeout', message?: string};

// a kick or close: done, or why not
export type ModerationResult = {ok: true} | {ok: false, message: string};

export type RoomOp =
  | {op: 'add', step: EditorStep, index?: number}
  | {op: 'remove', step_id: string}
  | {op: 'move', step_id: string, to: number}
  | {op: 'set_param', step_id: string, name: string, value: unknown}
  | {op: 'set_params', step_id: string, values: Record<string, unknown>}
  | {op: 'toggle', step_id: string, hidden: boolean}
  | {op: 'replace', steps: Array<EditorStep>};

export type RoomEvent =
  | {t: 'ready', user_id: string, socket_id: string, lobbies: Array<EditorLobby>, members: Array<RoomMember>, moderator?: boolean, fish_access?: boolean, realm_table_beta?: boolean}
  | {t: 'fish_access', fish_access: boolean}
  | {t: 'realm_table_access', realm_table_beta: boolean}
  // `change`: what kind of change it was, a stack op's name (`add`) or an http edit's (`patch`)
  | {t: 'document', document: EditorDocument, by: string | null, change: string | null, op_id: string | null}
  | {t: 'error', op_id: string | null, code: number, message: string, index?: number}
  | {t: 'lock', step_id: string, user_id: string}
  | {t: 'unlock', step_id: string, user_id: string}
  | {t: 'members', members: Array<RoomMember>}
  // the answer to `editing`: the lobby they're in now, `full` when it had no room, `error` a lock's code (password)
  // `locks`: the steps held in the lobby just joined, who holds each (step locks are a lobby's own, a leave's answer
  // has none)
  | {t: 'editing', document_id: string | null, full?: boolean, error?: number, message?: string, locks?: Record<string, string>}
  // a lobby this socket isn't in changed its stack (the document itself only goes to the lobby's editors): the list
  // asks again. It can also name the lobby being joined, for a change that came while the join was on its way
  | {t: 'lobby_edited', document_id: string, version: number, by: string | null}
  | {t: 'render', user_id: string, status: 'started' | 'done' | 'failed', url?: string, document_id?: string | null}
  // another editor's pointer in this lobby (the api sends only the lobby's, never your own), null when it left
  | {t: 'cursor', user_id: string, document_id: string, cursor: RoomCursor | null}
  // you were removed from a room (its creator or a server moderator), the api already took you out of it
  | {t: 'kicked', document_id: string, by: string | null}
  // a room was closed, everyone in it is out of it
  | {t: 'lobby_closed', document_id: string, by: string | null}
  // a room was deleted (its creator or a server moderator, `by` null when its creator was banned), everyone in it is out
  | {t: 'lobby_deleted', document_id: string, by: string | null}
  // the answer to your own `kick` / `close_lobby` / `delete_lobby`
  | {t: 'moderated', command: 'KICK' | 'CLOSE_LOBBY' | 'DELETE_LOBBY' | 'ROOM_SETTINGS', document_id: string, user_id?: string, error?: number, message?: string}
  // a room's creator renamed it or changed its password (who's in it stays in)
  | {t: 'lobby_updated', document_id: string, name: string | null, locked: boolean, watch_only?: boolean}
  // a game room changed (made, closed, renamed, its phase or who's in it), the list refetches. `scope`: this activity's
  // rooms or the global ones (every Activity hears those)
  | {t: 'rooms_changed', scope: 'server' | 'global'}
  | {t: 'invite_received', code: string, kind: 'editor' | 'game' | 'linux', room_id: string, name: string | null, game: string | null, game_name: string | null, locked: boolean, watch_only: boolean, inviter: {user_id: string, username: string, avatar_url: string | null}, expires_at: number}
  | {t: 'invite_sent', op_id: string | null, kind: 'editor' | 'game' | 'linux', room_id: string, target_user_id: string, expires_at: number}
  // live music & D&D tabletop mixer events pushed over the Activity socket
  | {t: 'music_state', community_id?: string, guild_id?: string, channel_id?: string, mode?: string}
  | {t: 'music_tabletop', community_id?: string, guild_id?: string, mode?: string, active_scene_id?: string | null}
  | {t: 'music_sfx', community_id?: string, guild_id?: string, asset_id?: string, source?: string, name?: string, trigger_id?: string, user_id?: string, username?: string, stopped?: boolean}
  // `now`: the api's clock in ms
  | {t: 'pong', now: number};

// a flag game message (`game.state`, `game.ready`, ...), for the one game this socket is in
export interface RoomGameMessage {
  t: string,
  room_id?: string | null,
  now?: number,
  [key: string]: unknown,
}

export type RoomStatus = 'connecting' | 'open' | 'closed' | 'denied';

const PING_INTERVAL = 20 * 1000;
// the api answers a ping within moments. One still unanswered after this long, with nothing else heard from the api
// since it went out, means the socket is dead though nothing closed it (a phone that changed networks): it's given up
// on like a close, the usual reconnect follows
const PONG_TIMEOUT = 30 * 1000;
// how long a new socket has to open, say hello and be answered `ready` (the api gives its own lookups 20s), given up on
// the same way
const CONNECT_TIMEOUT = 30 * 1000;
// `lastClose`'s code for a socket given up on from here: what the browser says of one that went without a close
const CLOSE_ABNORMAL = 1006;
// the api doesn't say when a soft lock runs out (10s after its last renewal), it's dropped here then
const LOCK_EXPIRY = 10 * 1000;
const RECONNECT_DELAYS = [500, 1000, 2000, 5000, 10000];
// close codes that won't get better by trying again (bad token, not in the activity, unknown instance). 4029 (too many
// messages) reconnects like any other close, with the backoff
const FATAL_CLOSE_CODES = new Set([4001, 4003, 4004]);

// what the connection log (./activityLog) leaves out: every few seconds or every edit, nothing a hang turns on
// shared Linux's relays and cursors (notsogames.com-web src/activity-games/linux/share.ts) are its terminal output, typing
// and screen frames, many a second: never in the owners' log
const UNLOGGED_SENDS = new Set(['ping', 'cursor', 'lock', 'unlock', 'add', 'remove', 'move', 'set_param', 'set_params', 'toggle', 'replace', 'screen', 'music_subscribe', 'linux_send', 'linux_cursor']);
const UNLOGGED_EVENTS = new Set(['pong', 'cursor', 'lock', 'unlock', 'document', 'members', 'lobby_edited', 'render', 'linux.data', 'linux.cursor']);

// the socket's last close, until it's open again
export interface RoomClose {
  code: number,
  reason: string,
  at: number,
}


let opCounter = 0;
function newOpId(): string {
  opCounter += 1;
  return `${Date.now().toString(36)}${opCounter.toString(36)}`.slice(0, 32);
}


// Every listener is told, in the order they were added. From a copy, so one that adds a listener while it runs doesn't
// have it told this time (one taken off meanwhile still isn't told). One that throws doesn't stop the rest, or what
// called this (a status change in the middle of a reconnect)
function tell<Args extends Array<unknown>>(listeners: Set<(...args: Args) => void>, ...args: Args): void {
  for (const listener of [...listeners]) {
    if (!listeners.has(listener)) {
      continue;
    }
    try {
      listener(...args);
    } catch (error) {
      console.error('[editor room] a listener failed', error);
    }
  }
}


export interface EditorRoomOptions {
  // more for the `hello` (never its `op` or `token`)
  hello?: Record<string, unknown>,
  // the socket's `ready` as the Activity's, null for one that can't be read (ignored, the connect timeout gives up on it)
  readReady?: (message: Record<string, unknown>) => Extract<RoomEvent, {t: 'ready'}> | null,
}


export class EditorRoom {
  readonly recovery = new GatewayRecovery();
  status: RoomStatus = 'connecting';
  you: string | null = null;
  // the open socket's own id (`ready`'s), null while there's none: a render names it (the api's `socket_id`), only that
  // socket may then say how it ended. A reconnect is another socket, a render started before it can't be ended from it
  socketId: string | null = null;
  members: Array<RoomMember> = [];
  locks: Record<string, string> = {};
  // why the socket last closed, null while it's open (a 4029 with `too many sockets open` is NotSoBot open in more
  // windows or devices than the api lets one person have)
  lastClose: RoomClose | null = null;

  private socket: WebSocket | null = null;
  private listeners = new Set<(event: RoomEvent) => void>();
  private statusListeners = new Set<(status: RoomStatus) => void>();
  private gameListeners = new Set<(message: RoomGameMessage) => void>();
  private pongListeners = new Set<(now: number, roundTrip: number) => void>();
  private wakeListeners = new Set<(sleptMs: number) => void>();
  // when each unanswered ping went out, oldest first (pongs come back in order). By `performance.now()`, like
  // `heardAt`: a clock that only goes forward, the wall clock can be set back or jump
  private pingsSent: Array<number> = [];
  private pingTimer: number | null = null;
  // when this socket last delivered anything: it was alive then, whatever became of a ping's pong
  private heardAt = 0;
  // runs out when the oldest unanswered ping has waited PONG_TIMEOUT with nothing heard since
  private pongTimer: number | null = null;
  // runs out when a new socket hasn't been answered `ready` within CONNECT_TIMEOUT
  private connectTimer: number | null = null;
  private lockTimers = new Map<string, number>();
  private reconnectTimer: number | null = null;
  private hiddenAt: number | null = null;
  private visibilityHandler: (() => void) | null = null;
  // the pointer waiting to go out, and when the last one did
  private cursorTimer: number | null = null;
  private cursorNext: {cursor: RoomCursor | null} | null = null;
  private cursorSentAt = 0;
  private cursorLast = 'null';
  private attempt = 0;
  private stopped = false;
  // the lobby it's editing (and its password or invite), asked for again after every reconnect (a new socket starts
  // outside)
  private wantEditing: {documentId: string, password?: string, invite?: string} | null = null;
  // what this socket last said it's on, said again on every new socket
  private screen: RoomScreen | null = null;
  // additional server whose live music/tabletop events this socket subscribes to (when voice is in another server)
  private musicGuildId: string | null = null;
  // joins waiting for the api's answer, with the lobby each asked for
  // (`cancel`: its wait is over without an answer, `close()`)
  private editingWaiters: Array<{documentId: string, finish: (result: EditingResult) => void, cancel: () => void}> = [];
  // the lobby its ops change, what `sendOp` sends them to
  editingDocument: string | null = null;
  // a moderator of the server the activity is in: closes anyone's room and removes anyone from one
  moderator = false;
  // Independent access, seeded by the launch context and refreshed by this user's socket.
  fishAccess = false;
  realmTableBeta = false;
  private moderationWaiters = new Map<string, (result: ModerationResult) => void>();

  // `options`: notsogames.com's games socket (src/games/play/transport.ts) says more in its `hello` (the page's language)
  // and answers it with its own `ready`, which `readReady` reads as this one's. `token`: a function for one that can
  // change while it runs (the Activity signs in again when its token is dropped, ./hosts/activityToken): every `hello`
  // sends the one held then, a reconnect with the dropped one was turned away for good (4001)
  constructor(private readonly url: string, private readonly token: string | (() => string | null), private readonly options: EditorRoomOptions = {}) {}

  get isOpen(): boolean {
    return this.status === 'open' && this.socket?.readyState === WebSocket.OPEN;
  }

  connect(): void {
    this.stopped = false;
    this.attachVisibility();
    this.open();
  }

  // reconnecting now instead of after the wait it's in (a Try again button), nothing when it's open or connecting
  reconnectNow(): void {
    if (this.stopped || this.reconnectTimer === null) {
      return;
    }
    window.clearTimeout(this.reconnectTimer);
    this.reconnectTimer = null;
    activityLog.add('socket', 'reconnecting now (asked)');
    this.open();
  }

  close(): void {
    this.stopped = true;
    this.recovery.clear();
    this.detachVisibility();
    this.clearTimers();
    // a join still waiting for its answer: its wait went on running after this, and "went ahead" on a closed room
    // (`editingDocument` set, its caller told it joined). Nothing answers it now
    for (const waiter of this.editingWaiters) {
      waiter.cancel();
    }
    this.editingWaiters = [];
    // a kick, close or settings change still waiting: it didn't happen as far as this can tell
    for (const waiter of [...this.moderationWaiters.values()]) {
      waiter({ok: false, message: 'Not connected, try again in a moment'});
    }
    this.moderationWaiters.clear();
    this.socket?.close(1000);
    this.socket = null;
    this.socketId = null;
    this.locks = {};
    // said like every other change: the socket's own close event isn't heard anymore (it's no longer `this.socket`),
    // so `status` used to stay 'open' or 'connecting' for good and nothing listening was told. A room the api turned
    // away for good stays `denied`
    if (this.status !== 'closed' && this.status !== 'denied') {
      this.setStatus('closed');
    }
  }

  subscribe(listener: (event: RoomEvent) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  // every status change: 'open' comes with each `ready`, so a non-open status then 'open' is a reconnect
  onStatus(listener: (status: RoomStatus) => void): () => void {
    this.statusListeners.add(listener);
    return () => this.statusListeners.delete(listener);
  }

  // the flag game's `game.*` messages (they never reach `subscribe`)
  onGame(listener: (message: RoomGameMessage) => void): () => void {
    this.gameListeners.add(listener);
    return () => this.gameListeners.delete(listener);
  }

  // where in the Activity they are now (the start screen is null): everyone's start screen counts it
  setScreen(screen: RoomScreen | null): void {
    if (screen === this.screen) {
      return;
    }
    this.screen = screen;
    if (this.isOpen) {
      this.send({op: 'screen', screen});
    }
  }

  setMusicGuild(communityId: string | null): void {
    if (communityId === this.musicGuildId) {
      return;
    }
    this.musicGuildId = communityId;
    if (this.isOpen) {
      this.send({op: 'music_subscribe', community_id: communityId});
    }
  }

  // a pong with the api's clock, and the round trip of the ping it answers
  onPong(listener: (now: number, roundTrip: number) => void): () => void {
    this.pongListeners.add(listener);
    return () => this.pongListeners.delete(listener);
  }

  // fired when the browser tab returns from being hidden/asleep (`sleptMs` by wall clock)
  onWake(listener: (sleptMs: number) => void): () => void {
    this.wakeListeners.add(listener);
    return () => this.wakeListeners.delete(listener);
  }

  private attachVisibility(): void {
    if (typeof document === 'undefined' || this.visibilityHandler) {
      return;
    }
    this.hiddenAt = (document.visibilityState === 'hidden') ? Date.now() : null;
    this.visibilityHandler = () => {
      if (document.visibilityState === 'hidden') {
        this.hiddenAt = Date.now();
        return;
      }
      if (document.visibilityState !== 'visible') {
        return;
      }
      const sleptMs = (this.hiddenAt !== null) ? Math.max(0, Date.now() - this.hiddenAt) : 0;
      this.hiddenAt = null;
      if (!this.stopped) {
        if (this.reconnectTimer !== null) {
          this.reconnectNow();
        } else if (this.isOpen) {
          if (sleptMs >= PONG_TIMEOUT) {
            this.pingsSent = [];
            this.heardAt = performance.now();
            if (this.pongTimer !== null) {
              window.clearTimeout(this.pongTimer);
              this.pongTimer = null;
            }
            this.ping();
          } else if (sleptMs > 0) {
            this.ping();
          }
        }
      }
      if (sleptMs > 0) {
        tell(this.wakeListeners, sleptMs);
      }
    };
    document.addEventListener('visibilitychange', this.visibilityHandler);
  }

  private detachVisibility(): void {
    if (this.visibilityHandler && typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.visibilityHandler);
    }
    this.visibilityHandler = null;
    this.hiddenAt = null;
  }

  // anything else for the api (the game's ops), false when it's not open: nothing is queued
  sendMessage(message: Record<string, unknown>): boolean {
    return this.send(message);
  }

  // a ping now (besides the one every PING_INTERVAL), for a fresh clock sample
  ping(): void {
    if (this.send({op: 'ping'})) {
      this.pingsSent.push(performance.now());
      this.watchPong();
    }
  }

  // The wait for the oldest unanswered ping's pong, none when every ping was answered. Counted from that ping or from
  // the last thing the socket delivered, whichever is later: the api can leave a ping unanswered (over its message
  // limit) on a socket that's fine, and anything it sends says so
  private watchPong(): void {
    if (this.pongTimer !== null) {
      window.clearTimeout(this.pongTimer);
      this.pongTimer = null;
    }
    const oldest = this.pingsSent[0];
    if (oldest === undefined) {
      return;
    }
    this.pongTimer = window.setTimeout(() => {
      this.pongTimer = null;
      if (performance.now() - Math.max(oldest, this.heardAt) < PONG_TIMEOUT) {
        // heard from while this waited (`heardAt` moved on): the wait starts over from then
        this.watchPong();
        return;
      }
      this.giveUpSocket('no pong');
    }, Math.max(0, Math.max(oldest, this.heardAt) + PONG_TIMEOUT - performance.now()));
  }

  // a stack op, its `op_id` comes back on the document (or error) it caused
  sendOp(op: RoomOp, documentId?: string): string {
    const opId = newOpId();
    // the lobby it's for, the api refuses ops on any other
    this.send({...op, op_id: opId, document_id: documentId ?? this.editingDocument});
    return opId;
  }

  lock(stepId: string): void {
    this.send({op: 'lock', step_id: stepId});
  }

  unlock(stepId: string): void {
    this.send({op: 'unlock', step_id: stepId});
  }

  // join a lobby (its password for a locked one, or an invite to it that they redeemed) or, null, leave it: 'full' at
  // `ROOM_MAX_EDITORS`, 'locked'/'wrong' for a missing or wrong password. Before the room's open it's sent once it is,
  // and given up on after EDITING_WAIT (going ahead, the api still checks saves)
  setEditing(documentId: string | null, password?: string, invite?: string): Promise<EditingResult> {
    // the api hides their pointer when they change lobby
    this.cursorLast = 'null';
    if (documentId === null) {
      this.wantEditing = null;
      this.editingDocument = null;
      this.send({op: 'editing', document_id: null});
      return Promise.resolve({result: 'ok'});
    }
    this.wantEditing = {documentId, password, invite};
    return new Promise((resolve) => {
      let done = false;
      const waiter = {documentId, finish: (result: EditingResult) => {
        if (!done) {
          done = true;
          window.clearTimeout(timer);
          this.editingWaiters = this.editingWaiters.filter((item) => item !== waiter);
          // only the lobby they still want: an earlier join's timeout going ahead after a later join was answered
          // used to put this back on the earlier one, and every change in the later one was sent to the wrong lobby
          if (result.result === 'ok' && this.wantEditing?.documentId === documentId) {
            this.editingDocument = documentId;
          }
          resolve(result);
        }
      }, cancel: () => {
        done = true;
        window.clearTimeout(timer);
      }};
      const timer = window.setTimeout(() => {
        waiter.finish((password !== undefined || invite !== undefined) ? {result: 'timeout'} : {result: 'ok'});
      }, EDITING_WAIT);
      this.editingWaiters.push(waiter);
      this.send({op: 'editing', document_id: documentId, password, invite});
    });
  }

  // who's editing that lobby now, one per person
  editorsOf(documentId: string | null): Array<RoomMember> {
    return (documentId) ? this.members.filter((member) => member.editing === documentId) : [];
  }

  // their pointer, for the others in the lobby they're editing: at most every CURSOR_INTERVAL, the latest one wins
  sendCursor(cursor: RoomCursor | null): void {
    if (!this.editingDocument || !this.isOpen) {
      return;
    }
    this.cursorNext = {cursor};
    if (this.cursorTimer !== null) {
      return;
    }
    const wait = Math.max(0, this.cursorSentAt + CURSOR_INTERVAL - Date.now());
    this.cursorTimer = window.setTimeout(() => {
      this.cursorTimer = null;
      const next = this.cursorNext;
      this.cursorNext = null;
      if (!next) {
        return;
      }
      const text = JSON.stringify(next.cursor);
      // the same spot again (a pointer resting) isn't news
      if (text === this.cursorLast) {
        return;
      }
      this.cursorLast = text;
      this.cursorSentAt = Date.now();
      this.send({op: 'cursor', cursor: next.cursor});
    }, wait);
  }

  // remove someone from a room and keep them out of it (the room's creator or a server moderator)
  kick(documentId: string, userId: string): Promise<ModerationResult> {
    return this.moderate(`kick:${documentId}:${userId}`, {op: 'kick', document_id: documentId, user_id: userId});
  }

  // end a room, everyone in it goes back to the room list (the room's creator or a server moderator)
  closeLobby(documentId: string): Promise<ModerationResult> {
    return this.moderate(`close_lobby:${documentId}:`, {op: 'close_lobby', document_id: documentId});
  }

  // delete a room outright, everyone in it goes back to the room list and its edit is gone (the room's creator or a
  // server moderator)
  deleteLobby(documentId: string): Promise<ModerationResult> {
    return this.moderate(`delete_lobby:${documentId}:`, {op: 'delete_lobby', document_id: documentId});
  }

  // its creator's name and visibility for it: public, or a password room (no password keeps the one it has)
  updateRoomSettings(documentId: string, settings: {name: string, mode: 'public' | 'password', password?: string, watchOnly?: boolean}): Promise<ModerationResult> {
    return this.moderate(`room_settings:${documentId}:`, {
      op: 'room_settings',
      document_id: documentId,
      name: settings.name.trim() || null,
      mode: settings.mode,
      password: settings.password || undefined,
      watch_only: Boolean(settings.watchOnly),
    });
  }

  private moderate(key: string, message: Record<string, unknown>): Promise<ModerationResult> {
    if (!this.isOpen) {
      return Promise.resolve({ok: false, message: 'Not connected, try again in a moment'});
    }
    return new Promise((resolve) => {
      const timer = window.setTimeout(() => {
        this.moderationWaiters.delete(key);
        resolve({ok: false, message: 'No answer, try again'});
      }, MODERATE_WAIT);
      this.moderationWaiters.get(key)?.({ok: false, message: 'Tried again'});
      this.moderationWaiters.set(key, (result) => {
        window.clearTimeout(timer);
        resolve(result);
      });
      this.send(message);
    });
  }

  // how this socket's own render of the lobby's document ended. That it started is the api's to tell the room (when
  // it takes the render), and it only passes on an end from whoever has one running
  render(status: 'done' | 'failed', url?: string): void {
    this.send({op: 'render', status, url});
  }

  private send(message: Record<string, unknown>): boolean {
    // nothing is queued while it's not open: the editor saves over http meanwhile (`isOpen`), an op sent later would
    // apply the same change twice
    const op = (typeof message.op === 'string') ? message.op : '?';
    if (this.isOpen) {
      this.socket!.send(JSON.stringify(encodeFrame(message)));
      if (!UNLOGGED_SENDS.has(op)) {
        activityLog.add('socket', `→ ${summarize(message)}`);
      }
      return true;
    }
    if (!UNLOGGED_SENDS.has(op)) {
      activityLog.add('socket', `→ ${op} not sent, socket ${this.status}`);
    }
    return false;
  }

  private setStatus(status: RoomStatus): void {
    this.status = status;
    tell(this.statusListeners, status);
  }

  private clearTimers(): void {
    this.recovery.disconnect();
    for (const timer of this.lockTimers.values()) {
      window.clearTimeout(timer);
    }
    this.lockTimers.clear();
    if (this.pingTimer !== null) {
      window.clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    if (this.pongTimer !== null) {
      window.clearTimeout(this.pongTimer);
      this.pongTimer = null;
    }
    if (this.connectTimer !== null) {
      window.clearTimeout(this.connectTimer);
      this.connectTimer = null;
    }
    if (this.reconnectTimer !== null) {
      window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.cursorTimer !== null) {
      window.clearTimeout(this.cursorTimer);
      this.cursorTimer = null;
    }
    this.cursorNext = null;
    // a new socket starts without a cursor showing
    this.cursorLast = 'null';
    // pongs to the old socket's pings won't come
    this.pingsSent = [];
  }

  private open(): void {
    // a socket still there, or a wait to reconnect (a second `connect()`): the old socket used to stay open with
    // nothing listening to it, and the wait later opened another one over this one. A reconnect gets here with
    // neither (`socketGone` cleared them)
    const previous = this.socket;
    if (previous || this.reconnectTimer !== null) {
      this.clearTimers();
      this.socket = null;
      this.socketId = null;
      this.locks = {};
      previous?.close(1000);
    }
    this.setStatus('connecting');
    activityLog.add('socket', `connecting${(this.attempt) ? ` (attempt ${this.attempt + 1})` : ''}`);
    const socket = new WebSocket(this.url);
    this.socket = socket;
    // (a network that swallows the handshake leaves a socket connecting for minutes, with nothing to say so)
    if (this.connectTimer !== null) {
      window.clearTimeout(this.connectTimer);
    }
    this.connectTimer = window.setTimeout(() => {
      this.connectTimer = null;
      this.giveUpSocket('not ready in time');
    }, CONNECT_TIMEOUT);
    socket.addEventListener('open', () => {
      if (this.socket !== socket) return;
      const activity = alphaActivity(this.url);
      if (activity && socket.url !== this.url) return this.giveUpSocket('gateway address changed');
      // a socket can't carry an authorization header, the token is the first message
      const token = (typeof this.token === 'function') ? this.token() : this.token;
      const hello = activity ? {...this.options.hello, capabilities: ['resume_v1', 'presence_v1']} : this.options.hello;
      socket.send(JSON.stringify(encodeFrame(this.recovery.identify(token, hello))));
      activityLog.add('socket', 'open, → hello (token not logged), waiting for ready');
    });
    socket.addEventListener('error', () => {
      if (this.socket === socket) {
        activityLog.add('socket', 'socket error (the close after it has the code)');
      }
    });
    socket.addEventListener('message', (message) => {
      // a socket that was closed or given up on can still deliver what was already on its way: not this room's anymore
      if (this.socket !== socket) {
        return;
      }
      this.heardAt = performance.now();
      const raw = typeof message.data === 'string' ? message.data : '';
      if (!raw || raw.length > 4 * 1024 * 1024) {
        return;
      }
      let event: RoomEvent | RoomGameMessage;
      try {
        const decoded = decodeFrame(JSON.parse(raw));
        if (!decoded) {
          return;
        }
        if (decoded.t === 'friends_invalidate') {
          if (typeof decoded.cursor === 'string') this.recovery.invalidate(decoded.cursor);
          return;
        }
        event = decoded as RoomEvent | RoomGameMessage;
      } catch {
        return;
      }
      if (typeof event?.t === 'string' && !UNLOGGED_EVENTS.has(event.t) && event.t !== 'ready') {
        activityLog.add('socket', `← ${event.t} ${summarize(event as Record<string, unknown>)}`.trimEnd());
      }
      if (typeof event?.t === 'string' && event.t.startsWith('game.')) {
        tell(this.gameListeners, event as RoomGameMessage);
        return;
      }
      if (event?.t === 'ready') {
        const message = event as unknown as Record<string, unknown>;
        if (this.options.readReady) {
          const ready = this.options.readReady(message);
          if (!ready) return;
          event = ready;
        }
        this.recovery.ready(message);
      }
      this.handle(event as RoomEvent);
    });
    socket.addEventListener('close', (close) => {
      if (this.socket !== socket) {
        return;
      }
      this.socketGone(close.code, close.reason, close.wasClean);
    });
  }

  // The socket never said it closed but it's dead (no pong, or never `ready`): from here on it's as if it had. It's
  // closed for the api's sake, whatever it still says or delivers is ignored (it's no longer `this.socket`)
  private giveUpSocket(why: string): void {
    const socket = this.socket;
    if (!socket) {
      return;
    }
    activityLog.add('socket', `${why}, giving up on this socket`);
    this.socketGone(CLOSE_ABNORMAL, why, false);
    socket.close();
  }

  // the socket closed (or was given up on, `giveUpSocket`): its timers and state go, and unless it was turned away for
  // good the next try is set up
  private socketGone(code: number, reason: string, clean: boolean): void {
    this.clearTimers();
    this.socket = null;
    this.socketId = null;
    // who holds which step can't be heard of while it's down (and their expiry timers just went): none are shown as
    // held until `editing`'s answer on the next socket says which are
    this.locks = {};
    this.lastClose = {code, reason, at: Date.now()};
    activityLog.add('socket', `closed code=${code}${(reason) ? ` reason="${reason}"` : ''}${(clean) ? '' : ' (not clean)'}`);
    // (never after `close()`: that takes the socket and every timer that gets here with it, and says `closed` itself)
    if (FATAL_CLOSE_CODES.has(code) || this.recovery.replaced(code)) {
      this.recovery.clear();
      activityLog.add('socket', 'that code is fatal, not reconnecting');
      this.setStatus('denied');
      return;
    }
    // up to half as long again, a different amount for everyone: after the api restarts every Activity's socket
    // closed at the same moment, and with the same waits they all came back at the same moments too
    const delay = RECONNECT_DELAYS[Math.min(this.attempt, RECONNECT_DELAYS.length - 1)] * (1 + Math.random() / 2);
    activityLog.add('socket', `reconnecting in ${Math.round(delay)}ms`);
    // set before the status goes out, its listeners read it (a game's joining screen offers Try again)
    this.reconnectTimer = window.setTimeout(() => {
      this.reconnectTimer = null;
      this.open();
    }, delay);
    this.setStatus('closed');
    this.attempt += 1;
  }

  // someone holds a step, for LOCK_EXPIRY from now
  private takeLock(stepId: string, userId: string): void {
    this.locks = {...this.locks, [stepId]: userId};
    const previous = this.lockTimers.get(stepId);
    if (previous !== undefined) {
      window.clearTimeout(previous);
    }
    this.lockTimers.set(stepId, window.setTimeout(() => {
      this.lockTimers.delete(stepId);
      this.handle({t: 'unlock', step_id: stepId, user_id: userId});
    }, LOCK_EXPIRY));
  }

  private handle(event: RoomEvent): void {
    if ((event.t === 'ready' || event.t === 'fish_access') && typeof event.fish_access === 'boolean') {
      this.fishAccess = event.fish_access;
    }
    if ((event.t === 'ready' || event.t === 'realm_table_access') && typeof event.realm_table_beta === 'boolean') {
      this.realmTableBeta = event.realm_table_beta;
    }
    switch (event.t) {
      case 'ready': {
        activityLog.add('socket', `← ready user_id=${event.user_id} moderator=${Boolean(event.moderator)} members=${event.members.length}`);
        if (this.connectTimer !== null) {
          window.clearTimeout(this.connectTimer);
          this.connectTimer = null;
        }
        this.attempt = 0;
        this.lastClose = null;
        this.you = event.user_id;
        this.socketId = event.socket_id;
        this.moderator = Boolean(event.moderator);
        this.members = event.members;
        // a new socket is in no lobby: the lobby's step locks come with `editing`'s answer
        this.locks = {};
        this.setStatus('open');
        // (a second `ready` on the same socket would start a second one beside the first)
        if (this.pingTimer !== null) {
          window.clearInterval(this.pingTimer);
        }
        this.pingTimer = window.setInterval(() => this.ping(), PING_INTERVAL);
        if (this.screen !== null) {
          this.send({op: 'screen', screen: this.screen});
        }
        if (this.musicGuildId !== null) {
          this.send({op: 'music_subscribe', community_id: this.musicGuildId});
        }
        if (this.wantEditing) {
          this.send({op: 'editing', document_id: this.wantEditing.documentId, password: this.wantEditing.password, invite: this.wantEditing.invite});
        }
        break;
      }
      case 'fish_access':
      case 'realm_table_access':
        break;
      case 'members': {
        this.members = event.members;
        break;
      }
      case 'pong': {
        // Pongs come back in order, so it's taken for the oldest unanswered ping's (the round trip a game's clock goes
        // by. When the api skipped that one's pong this is a later ping's and the round trip comes out a ping too
        // long, that once: too long is the safe way round, a game keeps its closest sample). Any other ping still
        // waiting went out before this pong came and has been overtaken by it: left in the list, one skipped pong made
        // every later round trip a ping late, and the stale entry at the head closed a healthy socket the next time
        // one was skipped
        const sentAt = this.pingsSent.shift();
        this.pingsSent = [];
        this.watchPong();
        if (sentAt !== undefined) {
          tell(this.pongListeners, event.now, performance.now() - sentAt);
        }
        break;
      }
      case 'kicked':
      case 'lobby_closed':
      case 'lobby_deleted': {
        // the api took this socket out of it already
        if (event.document_id === this.editingDocument) {
          this.wantEditing = null;
          this.editingDocument = null;
        }
        break;
      }
      case 'moderated': {
        // (the waiter's key names the command as it was sent, `kick`)
        const key = `${refusedCommand(event)}:${event.document_id}:${event.user_id ?? ''}`;
        const waiter = this.moderationWaiters.get(key);
        this.moderationWaiters.delete(key);
        waiter?.((event.error !== undefined) ? {ok: false, message: event.message || 'That didn’t work'} : {ok: true});
        break;
      }
      case 'editing': {
        const result: EditingResult = (event.full) ? {result: 'full'}
          : (event.error === EDITOR_LOBBY_LOCKED) ? {result: 'locked', message: event.message}
          : (event.error === EDITOR_LOBBY_PASSWORD_INVALID) ? {result: 'wrong', message: event.message}
          : (event.error === EDITOR_LOBBY_KICKED) ? {result: 'kicked', message: event.message}
          : (event.error !== undefined) ? {result: 'gone', message: event.message}
          : {result: 'ok'};
        if (result.result !== 'ok') {
          this.wantEditing = null;
          this.editingDocument = null;
          // a refusal doesn't say which lobby it's for: every join still waiting
          for (const waiter of [...this.editingWaiters]) {
            waiter.finish(result);
          }
          break;
        }
        // the steps held in the lobby it's in now, none outside one
        for (const timer of this.lockTimers.values()) {
          window.clearTimeout(timer);
        }
        this.lockTimers.clear();
        this.locks = {};
        // each lasts LOCK_EXPIRY from here unless it's renewed, like one taken while watching
        for (const [ stepId, userId ] of Object.entries(event.locks ?? {})) {
          this.takeLock(stepId, userId);
        }
        // "you're in <lobby>" answers the joins that asked for that lobby. The answer to a leave (no lobby) answers
        // none: it used to let a join sent right after Back through as joined, before its own refusal (full, a
        // password) came
        for (const waiter of [...this.editingWaiters]) {
          if (event.document_id !== null && waiter.documentId === String(event.document_id)) {
            waiter.finish(result);
          }
        }
        break;
      }
      case 'lock': {
        // a take or a renewal (or, for a lock we asked for, who holds it instead)
        this.takeLock(event.step_id, event.user_id);
        break;
      }
      case 'unlock': {
        if (this.locks[event.step_id] === event.user_id) {
          const { [event.step_id]: _, ...rest } = this.locks;
          this.locks = rest;
          const timer = this.lockTimers.get(event.step_id);
          if (timer !== undefined) {
            window.clearTimeout(timer);
            this.lockTimers.delete(event.step_id);
          }
        }
        break;
      }
      case 'error':
        if (event.code === UNKNOWN_EDITOR_DOCUMENT || event.code === EDITOR_LOBBY_KICKED) {
          this.wantEditing = null;
          this.editingDocument = null;
        }
        break;
      case 'document':
      case 'lobby_edited':
      case 'lobby_updated':
      case 'render':
      case 'cursor':
      case 'rooms_changed':
      case 'invite_received':
      case 'invite_sent':
      case 'music_state':
      case 'music_tabletop':
      case 'music_sfx':
        // nothing the room itself keeps, its listeners read them
        break;
      default:
        // Every `RoomEvent` is named above: a new one doesn't compile until it's given a case here. Only checked when
        // it's built: a message this build doesn't know (a newer api's) still goes on to the listeners as it is
        event satisfies never;
        break;
    }
    tell(this.listeners, event);
  }
}
