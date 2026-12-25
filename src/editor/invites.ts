// Room invites (activity-plan.md "Room invites"): a code that opens the Activity straight into one room, an editor
// lobby or a flag game room. Anyone in the room makes one (`POST /activity/invites`), it lasts 24 hours and stands in
// for a password room's password. It reaches people as a Discord share link (`custom_id: 'invite:<code>'`, read back
// from `sdk.customId`), the bot's post in the channel (its Join launches with surface `invite` and `invite_code`), or a
// direct socket invite (`INVITE_SEND` -> `INVITE_RECEIVED` on `activity:user:<id>`)
import { pathId, type EditorApiError, type EditorRequest } from './api';
import type { RoomEvent, RoomMember, RoomStatus } from './room';


// `linux`: someone's shared Linux (notsogames.com-web src/activity-games/linux), made by its host only, its `room_id`
// the session's id
export type RoomInviteKind = 'editor' | 'game' | 'linux';

// a new invite: `expires_at` 24 hours on
export interface RoomInvite {
  code: string,
  expires_at: string | number,
}

// what a redeemed invite opens. For a game the redeemer is now allowed into a password room, for the editor the
// socket's `editing` op takes the code instead of the password
export interface RedeemedInvite {
  kind: RoomInviteKind,
  // the lobby's document id, the game id or the Linux session's id
  room_id: string,
  game?: string | null,
  name: string | null,
  inviter: {user_id: string, username: string, avatar_url: string | null},
  locked: boolean,
  watch_only: boolean,
}

// a direct invite delivered over `INVITE_RECEIVED` (`activity:user:<id>`)
export interface ReceivedDirectInvite {
  code: string,
  kind: RoomInviteKind,
  room_id: string,
  name: string | null,
  game: string | null,
  game_name: string | null,
  locked: boolean,
  watch_only: boolean,
  inviter: {user_id: string, username: string, avatar_url: string | null},
  expires_at: number,
}

export interface DirectInviteMember {
  user_id: string,
  username: string,
  avatar_url: string | null,
  premium_tier?: string | null,
  inRoom: boolean,
}

export class DirectInviteError extends Error {
  readonly code: number | null;

  constructor(message: string, code: number | null = null) {
    super(message);
    this.name = 'DirectInviteError';
    this.code = code;
  }
}

export interface DirectInviter {
  scopeKind: 'server' | 'chat',
  members: () => Array<DirectInviteMember>,
  subscribe: (listener: () => void) => () => void,
  send: (targetUserId: string) => Promise<void>,
}

export const DIRECT_INVITE_COOLDOWN_MS = 30_000;

// a shared invite link's `custom_id` (`invite:<code>`)
export const INVITE_CUSTOM_ID = 'invite:';


// an invite code from a link or a launch (`secrets.token_urlsafe(9)`: 12 url-safe characters), anything else is ignored
export function inviteCodeOf(value: unknown): string | null {
  return (typeof value === 'string' && /^[\w-]{6,32}$/.test(value)) ? value : null;
}

// A room's Join on someone's Discord profile: their line's `secrets.join` is an invite to the room, written like a
// link's `custom_id`. Discord hands it to whoever pressed Join (its `ACTIVITY_JOIN` event, after launching the Activity
// for them, discord-webarchive `handleActivityJoin`), who redeems it like a link's
export function joinSecretOf(code: string): string {
  return `${INVITE_CUSTOM_ID}${code}`;
}

// the invite code in a Join's secret, null for anything else
export function joinSecretCode(secret: unknown): string | null {
  return (typeof secret === 'string' && secret.startsWith(INVITE_CUSTOM_ID)) ? inviteCodeOf(secret.slice(INVITE_CUSTOM_ID.length)) : null;
}


export function createInvitesApi(request: EditorRequest) {
  return {
    // by someone in that room right now (10/min)
    create: (instanceId: string, kind: RoomInviteKind, roomId: string) => request<RoomInvite>('/activity/invites', {
      method: 'POST',
      body: {instance_id: instanceId, kind, room_id: roomId},
    }),
    // refused: unknown or expired (10047), the room gone (10043 / 10046), removed from it (50062), another server's (403)
    redeem: (code: string, instanceId: string) => request<RedeemedInvite>(`/activity/invites/${pathId(code)}/redeem`, {
      method: 'POST',
      body: {instance_id: instanceId},
    }),
    quickLink: (code: string, instanceId: string, accessToken: string, locale?: string) => request<{link_id: string, custom_id: string}>(
      `/activity/invites/${pathId(code)}/quick-link`,
      {
        method: 'POST',
        body: {instance_id: instanceId, access_token: accessToken, locale},
      },
    ),
    // "Post in chat": the bot posts their own invite's card in the activity's channel with a Join button (10/min),
    // `posted: false` with why when it can't (dm, private, permissions, discord, too_big)
    post: (code: string, instanceId: string, locale?: string) => request<{posted: boolean, reason?: string}>(
      `/activity/invites/${pathId(code)}/post`,
      {method: 'POST', body: {instance_id: instanceId, locale}, timeout: 60 * 1000},
    ),
  };
}


export interface DirectInviteSocketRoom {
  readonly you: string | null,
  readonly members: ReadonlyArray<RoomMember>,
  subscribe: (listener: (event: RoomEvent) => void) => () => void,
  onStatus?: (listener: (status: RoomStatus) => void) => () => void,
  sendMessage: (message: Record<string, unknown>) => boolean,
}

let directOpSeq = 0;

export function createRoomDirectInviter(
  room: DirectInviteSocketRoom,
  options: {
    kind: RoomInviteKind,
    roomId: string,
    scopeKind: 'server' | 'chat',
    isMemberInRoom?: (userId: string) => boolean,
  },
): DirectInviter {
  const readMembers = (): Array<DirectInviteMember> => {
    const byId = new Map<string, DirectInviteMember>();
    for (const entry of room.members) {
      if (!entry.user_id || entry.user_id === room.you) {
        continue;
      }
      const inThisRoom = Boolean(
        (options.kind === 'game' && entry.playing?.room_id === options.roomId)
        || (options.kind === 'editor' && entry.editing === options.roomId)
        || options.isMemberInRoom?.(entry.user_id),
      );
      const prev = byId.get(entry.user_id);
      if (prev) {
        if (inThisRoom) {
          prev.inRoom = true;
        }
        continue;
      }
      byId.set(entry.user_id, {
        user_id: entry.user_id,
        username: entry.username,
        avatar_url: entry.avatar_url,
        premium_tier: entry.premium_tier,
        inRoom: inThisRoom,
      });
    }
    return [...byId.values()];
  };

  return {
    scopeKind: options.scopeKind,
    members: readMembers,
    subscribe: (listener) => room.subscribe((event) => {
      if (event.t === 'members' || event.t === 'ready') {
        listener();
      }
    }),
    send: (targetUserId: string) => new Promise<void>((resolve, reject) => {
      const opId = `din${Date.now().toString(36)}${(++directOpSeq).toString(36)}`;
      let settled = false;
      let unsubscribeStatus = () => {};
      const cleanup = () => {
        globalThis.clearTimeout(timer);
        unsubscribe();
        unsubscribeStatus();
      };
      const timer = globalThis.setTimeout(() => {
        if (!settled) {
          settled = true;
          cleanup();
          reject(new DirectInviteError(''));
        }
      }, 10_000);
      const unsubscribe = room.subscribe((event) => {
        if (settled) {
          return;
        }
        if (event.t === 'invite_sent' && event.op_id === opId) {
          settled = true;
          cleanup();
          resolve();
        } else if (event.t === 'error' && event.op_id === opId) {
          settled = true;
          cleanup();
          reject(new DirectInviteError(event.message || '', event.code ?? null));
        }
      });
      unsubscribeStatus = room.onStatus?.((status) => {
        if (!settled && status !== 'open') {
          settled = true;
          cleanup();
          reject(new DirectInviteError(''));
        }
      }) ?? (() => {});
      const sent = room.sendMessage({
        op: 'invite_send',
        op_id: opId,
        kind: options.kind,
        room_id: options.roomId,
        target_user_id: targetUserId,
      });
      if (!sent && !settled) {
        settled = true;
        cleanup();
        reject(new DirectInviteError(''));
      }
    }),
  };
}


// what Discord's share sheet did: sent in a chat, the link copied, or closed
export type InviteShareResult = 'sent' | 'copied' | 'none';


// One room's Invite dialog, bound to that room by the host (the Activity, or a dev mock)
export interface RoomInviter {
  kind: RoomInviteKind,
  // a new invite to this room
  create: () => Promise<RoomInvite>,
  // Discord's share sheet: a link that launches the Activity on the invite. notsogames.com's: the system share sheet or
  // the link copied (`notso.games/join/<code>`, ../sites.ts shareOrigin)
  shareLink: (code: string) => Promise<InviteShareResult>,
  // the bot posts it in the activity's channel with a Join button, `posted: false` with why when it can't. None on
  // notsogames.com, there's no channel
  post?: (code: string) => Promise<{posted: boolean, reason?: string}>,
  // the invite's own link, shown in the dialog with Copy (notsogames.com's room page). `share`: whether the system's
  // share sheet is offered too (a phone's), else the link and Copy are all there is: asked each time the dialog opens
  // (a tablet's keyboard or mouse can come and go while a room's open)
  link?: {of: (code: string) => string, share: () => boolean},
  // direct invites to other people currently open in the Activity in this server or chat (omitted on the website and for
  // non-creators of a password-locked room)
  direct?: DirectInviter,
  openDiscordInvite?: () => Promise<boolean>,
  isDiscordInviteAvailable?: () => boolean,
  errorOf: (error: unknown) => EditorApiError | null,
}
