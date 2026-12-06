import bingoIcon from '@/assets/game-icons/bingo.svg';
import blackjackIcon from '@/assets/game-icons/blackjack.svg';
import bowlingIcon from '@/assets/game-icons/bowling.svg';
import cornholeIcon from '@/assets/game-icons/cornhole.svg';
import checkersIcon from '@/assets/game-icons/checkers.svg';
import chessIcon from '@/assets/game-icons/chess.svg';
import cupTossIcon from '@/assets/game-icons/cup-toss.svg';
import dartsIcon from '@/assets/game-icons/darts.svg';
import dominoesIcon from '@/assets/game-icons/dominoes.svg';
import dropFourIcon from '@/assets/game-icons/drop-four.svg';
import flagGuesserIcon from '@/assets/game-icons/flag-guesser.svg';
import letterTrailIcon from '@/assets/game-icons/letter-trail.svg';
import mancalaIcon from '@/assets/game-icons/mancala.svg';
import okeyIcon from '@/assets/game-icons/okey.svg';
import pokerIcon from '@/assets/game-icons/poker.svg';
import poolIcon from '@/assets/game-icons/pool.svg';
import retroIcon from '@/assets/game-icons/retro.svg';
import reversiIcon from '@/assets/game-icons/reversi.svg';
import seaBattleIcon from '@/assets/game-icons/sea-battle.svg';
import ticTacToeIcon from '@/assets/game-icons/tic-tac-toe.svg';
import wallMazeIcon from '@/assets/game-icons/wall-maze.svg';
import martialGridIcon from '@/assets/game-icons/martial-grid.svg';

import type { GameKind } from './protocol';
import { ROOM_GAMES } from './roomGames';


// Curated squircle icons copied from notsogames.com-web for the Activity home's Games stage and live Join rows.
const GAME_ICON_MAP: Partial<Record<GameKind, string>> = {
  flag_guesser: flagGuesserIcon,
  letter_trail: letterTrailIcon,
  drop_four: dropFourIcon,
  mancala: mancalaIcon,
  checkers: checkersIcon,
  chess: chessIcon,
  dominoes: dominoesIcon,
  okey: okeyIcon,
  cup_toss: cupTossIcon,
  sea_battle: seaBattleIcon,
  pool: poolIcon,
  poker: pokerIcon,
  darts: dartsIcon,
  bowling: bowlingIcon,
  cornhole: cornholeIcon,
  bingo: bingoIcon,
  blackjack: blackjackIcon,
  tic_tac_toe: ticTacToeIcon,
  reversi: reversiIcon,
  martial_grid: martialGridIcon,
  wall_maze: wallMazeIcon,
  retro: retroIcon,
};

export interface ShowcaseGameIcon {
  id: GameKind,
  icon: string,
}

// Nine visually distinct games representing party, word, tabletop, card, and retro genres in the Games tray.
export const SHOWCASE_GAMES: ReadonlyArray<ShowcaseGameIcon> = [
  {id: 'flag_guesser', icon: flagGuesserIcon},
  {id: 'letter_trail', icon: letterTrailIcon},
  {id: 'drop_four', icon: dropFourIcon},
  {id: 'poker', icon: pokerIcon},
  {id: 'pool', icon: poolIcon},
  {id: 'chess', icon: chessIcon},
  {id: 'dominoes', icon: dominoesIcon},
  {id: 'cup_toss', icon: cupTossIcon},
  {id: 'retro', icon: retroIcon},
];

export const MORE_ROOM_GAMES_COUNT = Math.max(0, ROOM_GAMES.length - SHOWCASE_GAMES.length);

export function gameIconOf(id: GameKind | null | undefined): string | null {
  if (!id) {
    return null;
  }
  return GAME_ICON_MAP[id] ?? null;
}
