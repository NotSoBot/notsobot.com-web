import type { StudioLaunch } from '@/activity/shell';
import { EditorErrorCodes } from '@/editor/api';
import { INVITE_CUSTOM_ID, inviteCodeOf, type RoomInviteKind } from '@/editor/invites';


// How the bot launched the Activity, the api's `launch.surface` (each person's own launch): Discord's app launcher or
// Mess Around button (`entry_point`) and the Join on its launch message (`entry_point_join`), Edit Media / Edit Avatar, `/editor` (`command`) and the Join on its launch message
// (`join`), a shared template's post (`template_post`), `/games` (`games`) and the Join on its message (`games_join`),
// the Join on a room invite's post (`invite`, with `invite_code`), Open in Activity on the in-chat Flag Guesser
// (`flag_guesser`), and Play on a game's result the bot posted (`game_post`, with `game`: Share in Hold the Line)
export type ActivityLaunchSurface = 'entry_point' | 'entry_point_join' | 'edit_media' | 'edit_avatar' | 'command' | 'join' | 'template_post' | 'games' | 'games_join' | 'invite' | 'flag_guesser' | 'game_post';

// the first screen after sign-in: a new edit, the Games tab (`games`), Flag Guesser's rooms, the editor's rooms or the
// mode choice
export type ActivityLaunchScreen = 'start' | 'games' | 'flag_guesser' | 'editor' | 'choice';


// Something launched on (media or a template) is a new edit. `/games` opens on the game rooms, the editor's own launches
// on the editor's rooms (an Edit Media/Avatar or template launch whose media or template is gone too), and the app
// launcher, no launch or a surface this build doesn't know on the mode choice. Both room lists go back to the choice
export function launchScreen(surface: string | null, launchedOn: boolean): ActivityLaunchScreen {
  if (launchedOn) {
    return 'start';
  }
  switch (surface as ActivityLaunchSurface | null) {
    case 'games':
    case 'games_join':
    // a game result's Play, straight into its game when the launch says which (launchSharedGame), else the Games tab
    case 'game_post':
      return 'games';
    case 'flag_guesser':
      return 'flag_guesser';
    case 'command':
    case 'join':
    case 'edit_media':
    case 'edit_avatar':
    case 'template_post':
      return 'editor';
    // the app launcher's button and its message's Join pick for themselves. an invite launch is redeemed first
    // (launchInviteCode, inviteScreen), one without its code opens on the choice
    case 'entry_point':
    case 'entry_point_join':
    case 'invite':
    default:
      return 'choice';
  }
}


// the games a result can be posted of and opened into (notsobot.api `SharedGame`), the games half's `GamesLaunch`
// `solo` screen
export type SharedGame =
  | 'hold_line'
  | 'loose_ends'
  | 'lily_pads'
  | 'mahjong_solitaire'
  | 'pecking_order'
  | 'pull_through'
  | 'head_count'
  | 'pond_patrol'
  | 'chute_sort'
  | 'peg_solitaire';
const SHARED_GAMES: ReadonlyArray<SharedGame> = [
  'hold_line',
  'loose_ends',
  'lily_pads',
  'mahjong_solitaire',
  'pecking_order',
  'pull_through',
  'head_count',
  'pond_patrol',
  'chute_sort',
  'peg_solitaire',
];

// the game a result's Play opens in (`game_post` with `game`, only while it's their own fresh launch: the api leaves
// it out otherwise), none for any other launch or a game this build doesn't know
export function launchSharedGame(launch: Record<string, unknown> | null | undefined): SharedGame | null {
  if (launch?.surface !== 'game_post') {
    return null;
  }
  return SHARED_GAMES.find((game) => game === launch.game) ?? null;
}


// the room invite they launched on: a shared invite link (Discord's `custom_id`, `invite:<code>`), or the Join on the
// bot's invite post (surface `invite` with `invite_code`). The link wins, it's what they just opened
export function launchInviteCode(customId: string | null | undefined, launch: Record<string, unknown> | null): string | null {
  if (customId?.startsWith(INVITE_CUSTOM_ID)) {
    return inviteCodeOf(customId.slice(INVITE_CUSTOM_ID.length));
  }
  return (launch?.surface === 'invite') ? inviteCodeOf(launch.invite_code) : null;
}


// a game's link's `custom_id` (`play:<id>`, the game's kind: never a room, an invite is how a link gets into one): the Play in Discord on notsogames.com's Discord cards
// (notsogames.com-web src/games/play/linkEmbed.ts), a `discord.com/activities/<app>?custom_id=play:<id>` link
export const PLAY_CUSTOM_ID = 'play:';

// the game a link named, handed to the games half as it is (`GamesLaunch` `game`: it knows its games, this shell
// doesn't), none for any other launch or an id that can't be one
export function launchLinkedGame(customId: string | null | undefined): string | null {
  const game = (customId?.startsWith(PLAY_CUSTOM_ID)) ? customId.slice(PLAY_CUSTOM_ID.length) : null;
  return (game && /^[a-z][a-z_]{0,31}$/.test(game)) ? game : null;
}


// a promotional link's `custom_id` (`promo:<slug>`)
export const PROMO_CUSTOM_ID = 'promo:';

export function launchPromoCode(customId: string | null | undefined): string | null {
  const raw = (customId?.startsWith(PROMO_CUSTOM_ID)) ? customId.slice(PROMO_CUSTOM_ID.length).trim().toLowerCase() : null;
  return (raw && /^[a-z0-9][a-z0-9_-]{0,47}$/.test(raw)) ? raw : null;
}


// a shared template link's `custom_id` (`template:<code>`)
export const TEMPLATE_CUSTOM_ID = 'template:';

// the template they launched on: a template link someone shared in chat (its `custom_id`), or `/editor template:` (the
// bot's launch, `template_code`). The link wins, it's what they just clicked; the launch the bot noted for them can be
// an older one. A link whose code isn't one leaves the launch's
export function launchTemplateCode(customId: string | null | undefined, launch: Record<string, unknown> | null): string | null {
  const shared = (customId?.startsWith(TEMPLATE_CUSTOM_ID)) ? customId.slice(TEMPLATE_CUSTOM_ID.length) : null;
  if (shared && /^[A-Za-z]{1,12}$/.test(shared)) {
    return shared;
  }
  return (typeof launch?.template_code === 'string' && launch.template_code) ? launch.template_code : null;
}


// The studio half's launch for a new edit launched on something (`launchScreen`'s `start`): Edit Media / Edit Avatar's
// media (with `/editor template:`'s code when the launch had both), a template on its own, nothing (a new edit for
// everyone). The shell doesn't fetch the template: the studio half does, and opens its room list when it's gone
export function studioStartLaunch(mediaUrl: string | null, surface: string | null, templateCode: string | null): StudioLaunch {
  if (mediaUrl) {
    return (templateCode) ? {screen: 'media', url: mediaUrl, surface, template: templateCode} : {screen: 'media', url: mediaUrl, surface};
  }
  if (templateCode) {
    return {screen: 'template', code: templateCode};
  }
  return {screen: 'start', mode: 'public'};
}


// the mode choice's Edit: the studio half's room list when a room is running right now, otherwise a new edit for
// everyone, with a way straight back to Activity home
export function studioEditLaunch(hasLobbies: boolean): StudioLaunch {
  return (hasLobbies) ? {screen: 'lobbies'} : {screen: 'start', mode: 'public', backTo: 'activity'};
}


// where an invite lands:the room's kind once it's redeemed (the editor's room, entered with it, or the game). A
// refused one lands on that kind's room list when the error says which (its room is gone), the mode choice otherwise
// (unknown or expired, removed from it, another server's), the api's message as the notice either way
export function inviteScreen(kind: RoomInviteKind | null, errorCode: number | null = null): ActivityLaunchScreen {
  if (kind === 'editor' || errorCode === EditorErrorCodes.UNKNOWN_EDITOR_DOCUMENT) {
    return 'editor';
  }
  // a Linux session that ended answers the game rooms' code too: the games half's rooms, saying why
  if (kind === 'game' || kind === 'linux' || errorCode === EditorErrorCodes.UNKNOWN_ACTIVITY_GAME_ROOM) {
    return 'games';
  }
  return 'choice';
}


// The in-chat Flag Guesser they pressed Open in Activity on (the api's `launch.flag_game`): its difficulty, and whether
// a flag was still up there, handed to the games half as its launch (src/activity/shell.ts `GamesLaunch` `carry`). The
// flag itself is only an image from the api, its code (the answer) never comes here
export interface CarriedFlagGame {
  difficulty: 'easy' | 'medium' | 'hard',
  has_flag: boolean,
}

export function carriedFlagGameOf(launch: Record<string, unknown> | null | undefined): CarriedFlagGame | null {
  const value = launch?.flag_game;
  if (!value || typeof value !== 'object') {
    return null;
  }
  const { difficulty, has_flag } = value as Record<string, unknown>;
  if (difficulty !== 'easy' && difficulty !== 'medium' && difficulty !== 'hard') {
    return null;
  }
  return {difficulty, has_flag: has_flag === true};
}
