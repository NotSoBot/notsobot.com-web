import { GAMES } from './catalog';


// The games' How to play cards are notsogames.com-web's (its src/activity-games/howTo.ts): whether a game's lobby shows
// its card is remembered per viewer, in local storage, under these keys. The shell's settings sheet (./ActivitySettings,
// shared with notsogames.com-web) clears them with "Show tips again"

const PLAYED_STORAGE_KEY = 'nsb.activity.game_played.';
const CARD_STORAGE_KEY = 'nsb.activity.lobby_rules.';


// Settings' "Show tips again": every game's card starts open again, as if never played. Every room game the games half
// has (./catalog, from ./roomGames)
export function forgetPlayedGames(): void {
  try {
    for (const info of GAMES) {
      window.localStorage.removeItem(`${PLAYED_STORAGE_KEY}${info.id}`);
      window.localStorage.removeItem(`${CARD_STORAGE_KEY}${info.id}`);
    }
  } catch {
    // nothing was stored
  }
}
