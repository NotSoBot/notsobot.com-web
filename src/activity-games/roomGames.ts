import type { TranslationKey } from '@/i18n';


// THE ROOM GAMES BOTH HALVES OF THE ACTIVITY KNOW. notsobot.com-web/src/activity-games/roomGames.ts and
// notsogames.com-web/src/activity-games/roomGames.ts are the same file: change both.
//
// The shell (notsobot.com-web) has no games catalog, so it reads this one: the start screen's Join rows name the game
// someone's in ("Playing Drop Four") and skip a game that isn't here, and Settings' "Show tips again" clears every
// game's How to play card (./howTo). The games half's catalog (notsogames.com-web's ./catalog: icons, guides, seats) has
// an entry for each of these, in this order, with the same title, and no other (its ./roomGames.test.ts holds it to
// that, plus Retro's rooms, which its catalog keeps apart as `RETRO_ROOM_GAME`: they're made from a game in Retro's
// library, not New room). A new room game is one entry here, in both repos, and its title's string in notsobot.com-web
// too. The solo games (Hold the Line, Loose Ends, Lily Pads, Twin Stacks) have no rooms: nobody is ever `playing` one,
// so they aren't here
export const ROOM_GAMES = [
  {id: 'flag_guesser', title: 'games.flag.title'},
  {id: 'letter_trail', title: 'games.letters.title'},
  {id: 'drop_four', title: 'games.drop.title'},
  {id: 'mancala', title: 'games.mancala.title'},
  {id: 'spill', title: 'games.spill.title'},
  {id: 'durak', title: 'games.durak.title'},
  {id: 'wild_eights', title: 'games.eights.title'},
  {id: 'clear_ground', title: 'games.ground.title'},
  {id: 'checkers', title: 'games.checkers.title'},
  {id: 'chess', title: 'games.chess.title'},
  {id: 'dominoes', title: 'games.dominoes.title'},
  {id: 'okey', title: 'games.okey.title'},
  {id: 'cup_toss', title: 'games.cups.title'},
  {id: 'dots_boxes', title: 'games.dots.title'},
  {id: 'sea_battle', title: 'games.sea.title'},
  {id: 'pool', title: 'games.pool.title'},
  {id: 'poker', title: 'games.poker.title'},
  {id: 'darts', title: 'games.darts.title'},
  {id: 'archery', title: 'games.archery.title'},
  {id: 'backwater', title: 'games.backwater.title'},
  {id: 'mahjong_hk', title: 'games.mahjongHk.title'},
  {id: 'riichi', title: 'games.riichi.title'},
  {id: 'rummage', title: 'games.rummage.title'},
  {id: 'word_duel', title: 'games.wordDuel.title'},
  {id: 'hangman', title: 'games.hangman.title'},
  {id: 'lentil_sort', title: 'games.lentilSort.title'},
  {id: 'scratch_offs', title: 'games.scratchOffs.title'},
  {id: 'squish_stack', title: 'games.squishStack.title'},
  {id: 'dice_box', title: 'games.diceBox.title'},
  {id: 'star_cluster_ball', title: 'games.starClusterBall.title'},
  {id: 'bowling', title: 'games.bowling.title'},
  {id: 'blackjack', title: 'games.blackjack.title'},
  {id: 'tic_tac_toe', title: 'games.ticTacToe.title'},
  {id: 'reversi', title: 'games.reversi.title'},
  {id: 'martial_grid', title: 'games.martialGrid.title'},
  {id: 'wall_maze', title: 'games.wallMaze.title'},
  {id: 'cornhole', title: 'games.cornhole.title'},
  {id: 'bingo', title: 'games.bingo.title'},
  {id: 'retro', title: 'games.retro.title'},
] as const satisfies ReadonlyArray<{id: string, title: TranslationKey}>;

// a room game's id (the api's `game`)
export type RoomGameId = typeof ROOM_GAMES[number]['id'];
