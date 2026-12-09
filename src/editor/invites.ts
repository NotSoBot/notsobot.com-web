// Room invites (activity-plan.md "Room invites"): a code that opens the Activity straight into one room, an editor
// lobby or a flag game room. Anyone in the room makes one (`POST /activity/invites`), it lasts 24 hours and stands in
// for a password room's password. It reaches people as a Discord share link (`custom_id: 'invite:<code>'`, read back
// from `sdk.customId`) or the bot's post in the channel (its Join launches with surface `invite` and `invite_code`)
import { pathId, type EditorApiError, type EditorRequest } from './api';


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
  openDiscordInvite?: () => Promise<boolean>,
  isDiscordInviteAvailable?: () => boolean,
  errorOf: (error: unknown) => EditorApiError | null,
}
