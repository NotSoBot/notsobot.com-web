import type { TranslationKey } from '@/i18n';

import type { GameKind } from './protocol';


// The Activity's games as the start screen's Join rows name them ("Playing Flag Guesser"). The games' own catalog (icons,
// guides, the Games tab) is notsogames.com-web's src/activity-games/catalog.ts
export interface GameInfo {
  id: GameKind,
  title: TranslationKey,
}

export const GAMES: ReadonlyArray<GameInfo> = [
  {id: 'flag_guesser', title: 'games.flag.title'},
  {id: 'letter_trail', title: 'games.letters.title'},
];

// a room from an api that doesn't say its game is Flag Guesser's
export function gameInfo(id: GameKind | null | undefined): GameInfo {
  return GAMES.find((game) => game.id === id) ?? GAMES[0];
}
