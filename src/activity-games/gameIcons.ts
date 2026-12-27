import roundnetIcon from '@/assets/game-icons/roundnet.svg';
import sudokuIcon from '@/assets/game-icons/sudoku.svg';
import airhockeyIcon from '@/assets/game-icons/air_hockey.svg';
import bingoIcon from '@/assets/game-icons/bingo.svg';
import foursquareIcon from '@/assets/game-icons/four_square.svg';
import tetherballIcon from '@/assets/game-icons/tetherball.svg';
import dietossIcon from '@/assets/game-icons/die_toss.svg';
import hanafudaIcon from '@/assets/game-icons/hanafuda.svg';
import badukIcon from '@/assets/game-icons/baduk.svg';
import bridgeIcon from '@/assets/game-icons/bridge.svg';
import backgammonIcon from '@/assets/game-icons/backgammon.svg';
import blackjackIcon from '@/assets/game-icons/blackjack.svg';
import bowlingIcon from '@/assets/game-icons/bowling.svg';
import cornholeIcon from '@/assets/game-icons/cornhole.svg';
import lawnDartsIcon from '@/assets/game-icons/lawn-darts.svg';
import bocceIcon from '@/assets/game-icons/bocce.svg';
import kubbIcon from '@/assets/game-icons/kubb.svg';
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
import lanternSiegeIcon from '@/assets/game-icons/lantern-siege.svg';
import reversiIcon from '@/assets/game-icons/reversi.svg';
import seaBattleIcon from '@/assets/game-icons/sea-battle.svg';
import ticTacToeIcon from '@/assets/game-icons/tic-tac-toe.svg';
import wallMazeIcon from '@/assets/game-icons/wall-maze.svg';
import martialGridIcon from '@/assets/game-icons/martial-grid.svg';
import presidentIcon from '@/assets/game-icons/president.svg';
import bigTwoIcon from '@/assets/game-icons/big-two.svg';
import tienLenIcon from '@/assets/game-icons/tien-len.svg';
import douDizhuIcon from '@/assets/game-icons/dou-dizhu.svg';
import rummyIcon from '@/assets/game-icons/rummy.svg';
import chinchonIcon from '@/assets/game-icons/chinchon.svg';
import pressRunIcon from '@/assets/game-icons/press-run.svg';
import whistIcon from '@/assets/game-icons/whist.svg';
import spadesIcon from '@/assets/game-icons/spades.svg';
import heartsIcon from '@/assets/game-icons/hearts.svg';
import euchreIcon from '@/assets/game-icons/euchre.svg';
import trucoIcon from '@/assets/game-icons/truco.svg';
import starHopIcon from '@/assets/game-icons/star-hop.svg';
import xiangqiIcon from '@/assets/game-icons/xiangqi.svg';
import konoIcon from '@/assets/game-icons/kono.svg';
import sungkaIcon from '@/assets/game-icons/sungka.svg';
import goFishIcon from '@/assets/game-icons/go-fish.svg';
import cheatIcon from '@/assets/game-icons/cheat.svg';
import palaceIcon from '@/assets/game-icons/palace.svg';
import scopaIcon from '@/assets/game-icons/scopa.svg';
import spoonsIcon from '@/assets/game-icons/spoons.svg';
import warIcon from '@/assets/game-icons/war.svg';
import oldMaidIcon from '@/assets/game-icons/old-maid.svg';
import cribbageIcon from '@/assets/game-icons/cribbage.svg';
import paiGowIcon from '@/assets/game-icons/pai-gow.svg';
import teenPattiIcon from '@/assets/game-icons/teen-patti.svg';
import baccaratIcon from '@/assets/game-icons/baccarat.svg';
import andarBaharIcon from '@/assets/game-icons/andar-bahar.svg';
import letterHeapIcon from '@/assets/game-icons/letter-heap.svg';
import crossingsIcon from '@/assets/game-icons/crossings.svg';
import snapRingIcon from '@/assets/game-icons/snap-ring.svg';
import tippyTowerIcon from '@/assets/game-icons/tippy-tower.svg';
import fishingIcon from '@/assets/game-icons/fishing.svg';

import type { GameKind } from './protocol';
import { ROOM_GAMES } from './roomGames';

export { fishingIcon };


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
  lawn_darts: lawnDartsIcon,
  bocce: bocceIcon,
  kubb: kubbIcon,
  bingo: bingoIcon,
  blackjack: blackjackIcon,
  tic_tac_toe: ticTacToeIcon,
  lantern_siege: lanternSiegeIcon,
  reversi: reversiIcon,
  four_square: foursquareIcon,
  tetherball: tetherballIcon,
  die_toss: dietossIcon,
  hanafuda: hanafudaIcon,
  air_hockey: airhockeyIcon,
  roundnet: roundnetIcon,
  sudoku: sudokuIcon,
  baduk: badukIcon,
  bridge: bridgeIcon,
  backgammon: backgammonIcon,
  martial_grid: martialGridIcon,
  wall_maze: wallMazeIcon,
  president: presidentIcon,
  big_two: bigTwoIcon,
  tien_len: tienLenIcon,
  dou_dizhu: douDizhuIcon,
  rummy: rummyIcon,
  chinchon: chinchonIcon,
  press_run: pressRunIcon,
  whist: whistIcon,
  spades: spadesIcon,
  hearts: heartsIcon,
  euchre: euchreIcon,
  truco: trucoIcon,
  star_hop: starHopIcon,
  xiangqi: xiangqiIcon,
  kono: konoIcon,
  sungka: sungkaIcon,
  go_fish: goFishIcon,
  cheat: cheatIcon,
  palace: palaceIcon,
  scopa: scopaIcon,
  spoons: spoonsIcon,
  war: warIcon,
  old_maid: oldMaidIcon,
  cribbage: cribbageIcon,
  pai_gow: paiGowIcon,
  teen_patti: teenPattiIcon,
  baccarat: baccaratIcon,
  andar_bahar: andarBaharIcon,
  letter_heap: letterHeapIcon,
  crossings: crossingsIcon,
  snap_ring: snapRingIcon,
  tippy_tower: tippyTowerIcon,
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

export function gameIconOf(id: GameKind | 'fishing' | null | undefined): string | null {
  if (!id) {
    return null;
  }
  if (id === 'fishing') {
    return fishingIcon;
  }
  return GAME_ICON_MAP[id] ?? null;
}
