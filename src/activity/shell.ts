import type { DiscordSDK } from '@discord/embedded-app-sdk';

import type { EditorRoom, RoomEvent } from '@/editor/room';


// THE CONTRACT BETWEEN THE THREE REPOS. notsobot.com-web/src/activity/shell.ts, notsogames.com-web/src/activity/shell.ts
// and notsostudio.com-web/src/activity/shell.ts are the same file: change all three, bump `ACTIVITY_SHELL_VERSION` for
// anything that isn't only an addition.
//
// The Discord Activity is one page that talks to Discord, notsobot.com's `/` (the shell: the mode choice, the
// settings), with two halves in iframes of it: the games half at `/games/` (notsogames.com's `/activity`, through the
// URL mapping `/games` → `notsogames.com/activity`) and the studio half at `/studio/` (notsostudio.com's `/activity`,
// through `/studio` → `notsostudio.com/activity`: the editor's room list, its start screen and the editor). Every
// mapping is the same `<app>.discordsays.com` origin, so the halves use the shell's objects directly instead of a
// Discord handshake of their own: Discord ignores a second page in the frame (notsogames-split-plan.md step 0, the
// nested test) and the api allows 3 sockets a person (`ROOM_MAX_USER_SOCKETS`), so they also share the shell's one
// socket.
//
// The shell puts it on `window.__nsbActivityShell` once it's signed in; each half reads `window.parent`'s.

export const ACTIVITY_SHELL_VERSION = 1;
// the games half's path in the Activity (the URL mapping's prefix), with the shell's query after it
export const GAMES_HALF_PATH = '/games/';
// the studio half's path in the Activity (the URL mapping `/studio`), with the shell's query after it (the studio half
// reads Discord's `surface` from it: an App Channel's frame shares a render through `shareContent`)
export const STUDIO_HALF_PATH = '/studio/';
// the fishing half's path in the Activity (the URL mapping `/fish` -> notsofish.com/activity)
export const FISH_HALF_PATH = '/fish/';

export interface PromoLaunchNotice {
  status: 'claimed' | 'already_claimed' | 'expired' | 'invalid',
  slug: string,
  tickets: number,
  items: ReadonlyArray<string>,
}

export type GamesRoomsPage = {screen: 'rooms', game?: string, backTo?: 'activity'};
export type GamesRoomBack = 'activity' | 'games' | GamesRoomsPage;

// a page inside the games half that can be saved and restored across Discord pop-outs / reloads
export type GamesSavedPage =
  | {screen: 'tab'}
  | GamesRoomsPage
  | {screen: 'room', roomId: string, watch?: boolean, game?: string, backTo?: GamesRoomBack}
  | {screen: 'carry', carry: {difficulty: 'easy' | 'medium' | 'hard', has_flag: boolean}}
  | {screen: 'linux', sessionId?: string}
  | {screen: 'screen', kind: string};

// what the games half opens on, the shell worked it out from the launch (activityLaunch) and hands it over once
export type GamesLaunch =
  // the Games tab
  | {screen: 'tab', promo?: PromoLaunchNotice}
  // a game's room list (`notice`: why they're there, an invite that couldn't be opened)
  | (GamesRoomsPage & {notice?: string})
  // a room, from an invite the shell already redeemed (it's the shell's: an editor invite stays there)
  | {screen: 'room', roomId: string, backTo?: 'activity'}
  // Open in Activity on the in-chat Flag Guesser: offers a room continuing it (`carry` is FlagCarry's)
  | {screen: 'carry', carry: {difficulty: 'easy' | 'medium' | 'hard', has_flag: boolean}}
  // a game played alone, straight in: Play on a game's result the bot posted (`game`: activityLaunch's `SharedGame`).
  // A games half that doesn't know it opens on the Games tab
  | {screen: 'solo', game: string}
  // someone's shared Linux, from their invite the shell already redeemed: Linux opens and joins that session. A games
  // half that doesn't know it opens on the Games tab
  | {screen: 'linux', sessionId: string}
  // a game by its kind from a link (`custom_id` `play:<kind>`, notsogames.com's Discord cards): a room game's rooms, a
  // game played alone straight in, `all` (or a game this build doesn't have, or one not open to everyone) the Games tab
  | {screen: 'play', game: string}
  // a saved page restored after Discord popped the Activity out or reloaded its frame
  | {screen: 'restore', page: GamesSavedPage};

// who a new edit is for (the studio half's start screen): just me, everyone in the Activity, everyone with the password
export type StudioLobbyMode = 'solo' | 'public' | 'password';

// a page inside the studio half that can be saved and restored across Discord pop-outs / reloads (`reportStudioPage`).
// Each is also a `StudioLaunch`. Direct entries from Activity home return there. Other edits return to the room list.
export type StudioSavedPage =
  | {screen: 'lobbies'}
  | {screen: 'start', mode: StudioLobbyMode, backTo?: 'activity'}
  | {screen: 'editor', documentId: string, solo: boolean, backTo?: 'activity'};

// what the studio half opens on, the shell worked it out from the launch (activityLaunch) and hands it over once
export type StudioLaunch =
  // the editor's room list (`notice`: why they're there: an invite that couldn't be opened, a room they couldn't get into)
  | {screen: 'lobbies', notice?: string}
  // a new edit, for `mode`
  | {screen: 'start', mode: StudioLobbyMode, backTo?: 'activity'}
  // an edit. `solo: false` is a room (a lobby): the shell has entered it already when it was an invite or the mode
  // choice's Join; when the socket isn't in it (a restored page), the studio half enters it and lands on the room list
  // with why when that's refused. `fill`: made from a template just now, its questions are asked
  | {screen: 'editor', documentId: string, solo: boolean, fill?: boolean, backTo?: 'activity'}
  // a template launched on (a shared template link's `custom_id` `template:<code>`, `/editor template:`): the start screen
  // with its steps on whatever's picked. One that's gone opens the room list, as a launch whose template is gone always did
  | {screen: 'template', code: string}
  // Edit Media / Edit Avatar's media (the api's `launch.media_url`), suggested on the start screen. `surface`: the
  // launch's (`edit_media`, `edit_avatar`: the dialog's wording). `template`: `/editor template:`'s code when the launch
  // had both
  | {screen: 'media', url: string, surface: string | null, template?: string};

// a page inside the fishing half saved and restored across Discord pop-outs / reloads
export type FishSavedPage =
  | {screen: 'cove'}
  | {screen: 'room', roomId: string, invitedOnly?: boolean};

// what the fishing half opens on, handed over once by the shell
export type FishLaunch =
  | {screen: 'cove'}
  | {screen: 'room', roomId: string, invitedOnly?: boolean};

// Discord's `SHARE_CONTENT` (an App Channel's share dialog, the render attached: notsobot.com-web's shareContent.ts): its
// answer comes back as a window message to the shell's page, so the shell sends it and the studio half calls this
export interface ShellShareContentAttachment {
  // base64, without a `data:` prefix
  data: string,
  filename: string,
  content_type: string,
}

export interface ShellShareContentArgs {
  content: string,
  custom_id?: string,
  attachments?: Array<ShellShareContentAttachment>,
  preview_title?: string,
  preview_subtitle?: string,
}

export interface ShellShareContentResult {
  success: boolean,
  didCopyLink: boolean,
  didSendMessage: boolean,
}

// a running group edit as the room list shows it (the socket's `ready` lists them)
export type ShellLobby = Extract<RoomEvent, {t: 'ready'}>['lobbies'][number];

// the Discord profile line (`setActivity`'s activity) and what its timer counts from
export interface ShellPresence {
  activity: Record<string, unknown> | null,
  session: string | null,
}

// Discord's permission for that line (the `rpc.activities.write` scope). Without it Discord only takes the line in
// some places (a server voice channel in the app) and answers 5012 everywhere else; with it the line shows everywhere.
// The shell keeps asking without it as before; this is only the opt-in on top
export interface ProfileStatusSnapshot {
  // their pick, saved on their NotSoBot account (cached on this device): `ask` (nothing yet: asked once, when a game
  // room is joined while the line's turned away), `on`, `off` (closed or denied Discord's screen, or turned it off:
  // never asked by itself again)
  choice: 'ask' | 'on' | 'off',
  // what the last line sent came to: `refused` is Discord turning it away for want of the permission
  sends: 'unknown' | 'working' | 'refused',
  // this launch's connection has the permission
  granted: boolean,
  // Discord's screen is up (or the sign-in after it is on its way)
  asking: boolean,
}

// what asking came to. `reopen`: this launch's connection already signed in without it, and Discord takes one sign-in
// a connection, so it's the next launch's. `failed`: something other than their answer (the api, the network)
export type ProfileStatusAsk = 'granted' | 'declined' | 'reopen' | 'failed';

export interface ProfileStatus {
  // the same object until something changes
  snapshot: () => ProfileStatusSnapshot,
  subscribe: (listener: () => void) => () => void,
  // a game room was entered: Discord's screen if the line's turned away and they haven't been asked yet
  joined: () => void,
  // the settings' switch
  turnOn: () => Promise<ProfileStatusAsk>,
  turnOff: () => void,
}

export type ActivityThermalState = 'nominal' | 'fair' | 'serious' | 'critical';
export type ActivityScreenOrientation = 'portrait' | 'landscape';
export type ActivityOrientationLock = 'unlocked' | 'portrait' | 'landscape';

export interface ActivityOrientationLockOptions {
  lockState: ActivityOrientationLock,
  pipLockState?: ActivityOrientationLock | null,
  gridLockState?: ActivityOrientationLock | null,
}

export interface ActivitySignal<T> {
  snapshot: () => T,
  subscribe: (listener: () => void) => () => void,
}

export interface DiscordEnvState {
  baseTheme: 'dark' | 'darker' | 'midnight' | 'light',
  customTheme: {
    classNames: ReadonlyArray<string>,
    variables: Readonly<Record<string, string>>,
  } | null,
  uiDensity: string,
  messageDisplayCompact: boolean,
  fontScale: number,
  reducedMotion: boolean,
  highContrast: boolean,
  forcedColors: boolean,
  underlineLinks: boolean,
  formFactor: string,
  hidePersonalInformation: boolean,
}

export interface DiscordContext {
  surface: {
    type: number,
    channel_id?: string,
    guild_id?: string,
  },
  launch: {
    custom_id?: string,
    referrer_id?: string,
    interaction_id?: string,
  },
  platform: string,
}

export interface ActivityVoiceParticipant {
  user_id: string,
  discord_id?: string | null,
  username: string,
  global_name: string | null,
  avatar: string | null,
  mute: boolean,
  deaf: boolean,
  self_mute: boolean,
  self_deaf: boolean,
  self_video: boolean,
}

export interface ActivityVoiceSessionState {
  active: boolean,
  sessionId: string | null,
  channelId: string | null,
  participants: ReadonlyArray<ActivityVoiceParticipant>,
  speakingUserIds: ReadonlyArray<string>,
  spatialAvailable: boolean,
}

export interface ActivityShell {
  version: typeof ACTIVITY_SHELL_VERSION,
  // Discord's: the shell's one connection. Commands that may need the consent screen go through `withSdkAuth`
  sdk: DiscordSDK,
  instanceId: string,
  // the server (null in a dm or a group dm)
  guildId: string | null,
  // the NotSoBot community (null in a dm or a group dm)
  communityId?: string | null,
  // a NotSoBot owner (connection logs, owner tools)
  owner: boolean,
  // Ephemeral Realm Table beta allowlist (`activity:games:beta:realm_table`) or owner. Optional: added within version 1
  realmTableBeta?: boolean,
  // Independent Stillwater Cove play, separate from owner tools and one-room invitations.
  fishAccess?: boolean,
  // the Activity context's `locales` (`GET /activity/<instance>`): the games half settles its language from them the
  // same way the shell did (editor/activityLanguage `applyActivityLocales`)
  locales: unknown,
  // the api token the shell signed in with (also in localStorage, `tokenStorage`)
  token: () => string | null,
  // the Activity's one socket: the editor's rooms and the games ride on it
  room: EditorRoom,
  // runs a Discord command, once more after Discord's consent screen when it was turned away for want of it
  withSdkAuth: <T>(command: () => Promise<T>) => Promise<T>,
  // whether the Discord SDK has already completed OAuth `authenticate` on this connection (without prompting)
  isSdkAuthenticated?: () => boolean,
  // authorizes & authenticates the Discord SDK if needed and returns the Discord bearer token (for Quick Links / media share)
  ensureAccessToken?: () => Promise<string>,
  // Optional, only for applications approved for Discord relationship access.
  findDiscordFriends?: () => Promise<string[]>,
  // a link out of the Activity (Discord's own "leaving Discord" prompt)
  openExternal: (url: string) => void,
  // the Discord profile line while the games half is on screen (the shell's own stops meanwhile)
  setPresence: (presence: ShellPresence) => void,
  // what to open on, once (later calls answer null): the launch the shell sent it here for
  takeLaunch: () => GamesLaunch | null,
  // back to the shell's mode choice, once the games half has unmounted its screens (left its room, let go of the socket's
  // listeners). Its frame stays loaded, hidden, for a few minutes: see `onShown`
  back: (notice?: string) => void,
  // the frame kept after `back` is on screen again: the games half renders its screens again (a new `takeLaunch`), its
  // page is still loaded. A frame not shown again in time is taken out of the page (`pagehide`). Optional: added within
  // version 1
  onShown?: (listener: () => void) => () => void,
  // a new launch while the games half is on screen (a Join pressed on someone's Discord profile, ../editor/invites.ts
  // `joinSecretOf`): it goes there now, leaving whatever room it's in. Optional: added within version 1
  onLaunch?: (listener: (launch: GamesLaunch) => void) => () => void,
  // the shell's own owners' log (its startup, the Discord SDK's traffic, every profile line it sent and Discord's
  // answer), shown beside the games half's in its Connection logs. Optional: added within version 1
  log?: () => ReadonlyArray<{at: number, source: string, text: string}>,
  // the profile line's permission (above). Optional: added within version 1
  profileStatus?: ProfileStatus,
  // Discord's layout mode (FOCUSED=0, PIP=1, GRID=2). Optional: added within version 1
  layoutMode?: ActivitySignal<number | null>,
  // mobile thermal state (THERMAL_STATE_UPDATE). Optional: added within version 1
  thermalState?: ActivitySignal<ActivityThermalState>,
  // screen orientation (ORIENTATION_UPDATE) and orientation lock control (setOrientationLockState). Optional: added within version 1
  orientation?: ActivitySignal<ActivityScreenOrientation | null> & {
    setLock: (lock: ActivityOrientationLockOptions) => void,
  },
  // hardware acceleration status from encourageHardwareAcceleration(). Optional: added within version 1
  hardwareAcceleration?: ActivitySignal<boolean | null>,
  // Discord client environment preferences (DISCORD_ENV_UPDATE). Optional: added within version 1
  discordEnv?: ActivitySignal<DiscordEnvState | null>,
  // Canonical surface & launch attribution from Discord's GET_CONTEXT RPC. Optional: added within version 1
  discordContext?: ActivitySignal<DiscordContext | null>,
  // Live voice channel participants & speaking state for Frame-backed voice sessions. Optional: added within version 1
  voiceSession?: ActivitySignal<ActivityVoiceSessionState>,
  // Native Discord user popout/profile/context-menu triggers (zero OAuth, Frame-backed). Optional: added within version 1
  openUserPopout?: (userId: string, point: {x: number, y: number}) => Promise<boolean>,
  openUserProfile?: (userId: string) => Promise<boolean>,
  openUserContextMenu?: (userId: string, point: {x: number, y: number}) => Promise<boolean>,
  // Native Discord invite modal (called only when `isSdkAuthenticated()` is true). Optional: added within version 1
  openInviteDialog?: () => Promise<boolean>,
  // Native Discord image picker/upload (prompts OAuth on demand via `withSdkAuth`). Optional: added within version 1
  initiateImageUpload?: () => Promise<string | null>,
  // Direct Discord In-App Purchase modal (`START_PURCHASE`) and shell tier picker. Optional: added within version 1
  startPurchase?: (skuId: string) => Promise<'purchased' | 'cancelled' | 'unavailable'>,
  openPremiumPicker?: (source?: string) => void,
  // the games half's current page, saved for restoring after a Discord pop-out / reload. Optional: added within version 1
  reportPage?: (page: GamesSavedPage) => void,

  // THE STUDIO HALF'S (all optional: added within version 1, the games half never reads them). `back`, `onShown`,
  // `setPresence`, `log`, `layoutMode` above are the studio half's too while its frame is the one on screen; it never
  // reads `takeLaunch`, `onLaunch` or `reportPage`
  // what to open on, once (later calls answer null): the launch the shell sent it here for. A shell without it: the
  // studio half opens on the room list
  takeStudioLaunch?: () => StudioLaunch | null,
  // a new launch while the studio half is on screen (a profile Join to an editor room the shell already entered, a
  // room invite that couldn't be opened): it goes there now, leaving the room it's in when it's another
  onStudioLaunch?: (listener: (launch: StudioLaunch) => void) => () => void,
  // the studio half's current page, saved for restoring after a Discord pop-out / reload (handed back through
  // `takeStudioLaunch`). Only taken while the studio half is on screen
  reportStudioPage?: (page: StudioSavedPage) => void,
  // Discord's `SHARE_CONTENT` from the shell's page (above). Rejects when Discord refused it (not an App Channel's frame,
  // a file over their upload limit): the render's share goes on to its next way. A shell without it: that way's skipped
  shareContent?: (args: ShellShareContentArgs) => Promise<ShellShareContentResult>,
  // the room list as the socket last said (its `ready`, less the rooms closed or deleted since), what the studio half's
  // room list shows while it asks for the current one. A shell without it: the room list starts empty and asking
  lobbies?: () => ReadonlyArray<ShellLobby>,

  // THE FISHING HALF'S (optional: added within version 1 for notsofish.com/activity at `/fish/`)
  takeFishLaunch?: () => FishLaunch | null,
  onFishLaunch?: (listener: (launch: FishLaunch) => void) => () => void,
  reportFishPage?: (page: FishSavedPage) => void,
}

declare global {
  interface Window {
    __nsbActivityShell?: ActivityShell,
  }
}

// a half's side (games or studio): the parent's shell, when it's the version this was built for
export function parentShell(): ActivityShell | null {
  try {
    if (window.parent === window) {
      return null;
    }
    const shell = window.parent.__nsbActivityShell;
    return (shell?.version === ACTIVITY_SHELL_VERSION) ? shell : null;
  } catch {
    // not same-origin: opened somewhere it shouldn't be
    return null;
  }
}

// any page's: the shell's own page has it on its window, a half reads its parent's
export function currentShell(): ActivityShell | null {
  if (typeof window === 'undefined') {
    return null;
  }
  return window.__nsbActivityShell ?? parentShell();
}
