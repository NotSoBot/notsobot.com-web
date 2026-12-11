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
  {id: 'lawn_darts', title: 'games.lawnDarts.title'},
  {id: 'bocce', title: 'games.bocce.title'},
  {id: 'kubb', title: 'games.kubb.title'},
  {id: 'bingo', title: 'games.bingo.title'},
  {id: 'president', title: 'games.president.title'},
  {id: 'big_two', title: 'games.bigTwo.title'},
  {id: 'tien_len', title: 'games.tienLen.title'},
  {id: 'dou_dizhu', title: 'games.douDizhu.title'},
  {id: 'rummy', title: 'rummy.title'},
  {id: 'chinchon', title: 'chinchon.title'},
  {id: 'press_run', title: 'pressRun.title'},
  {id: 'whist', title: 'games.whist.title'},
  {id: 'spades', title: 'games.spades.title'},
  {id: 'hearts', title: 'games.hearts.title'},
  {id: 'euchre', title: 'games.euchre.title'},
  {id: 'truco', title: 'games.truco.title'},
  {id: 'star_hop', title: 'starHop.title'},
  {id: 'xiangqi', title: 'xiangqi.title'},
  {id: 'kono', title: 'kono.title'},
  {id: 'sungka', title: 'games.sungka.title'},
  {id: 'go_fish', title: 'games.goFish.title'},
  {id: 'cheat', title: 'games.cheat.title'},
  {id: 'palace', title: 'games.palace.title'},
  {id: 'scopa', title: 'games.scopa.title'},
  {id: 'spoons', title: 'spoons.title'},
  {id: 'war', title: 'games.war.title'},
  {id: 'old_maid', title: 'games.oldMaid.title'},
  {id: 'cribbage', title: 'games.cribbage.title'},
  {id: 'pai_gow', title: 'paigow.title'},
  {id: 'teen_patti', title: 'games.teenPatti.title'},
  {id: 'baccarat', title: 'baccarat.title'},
  {id: 'andar_bahar', title: 'andarbahar.title'},
  {id: 'letter_heap', title: 'letterHeap.title'},
  {id: 'crossings', title: 'crossings.title'},
  {id: 'retro', title: 'games.retro.title'},
  // Close Enough's rooms (owners only for now, like Retro's: catalog.ts `IMAGINE_ROOM_GAME`). Its name isn't final: one
  // string, `imagine.title`, which notsobot.com-web needs too when this line goes there
  {id: 'imagine', title: 'imagine.title'},
  // Cue Cards' rooms (owners only for now: catalog.ts `CUE_CARDS_ROOM_GAME`). Its name isn't final: one string,
  // `cuecards.title`, which notsobot.com-web needs too when this line goes there
  {id: 'cue_cards', title: 'cuecards.title'},
  // remaining owners-only trick games (catalog.ts)
  {id: 'briscola', title: 'games.briscola.title'},
  {id: 'sueca', title: 'games.sueca.title'},
  {id: 'tute', title: 'games.tute.title'},
  {id: 'twenty_nine', title: 'games.twentyNine.title'},
  {id: 'belote', title: 'games.belote.title'},
  {id: 'skat', title: 'games.skat.title'},
  {id: 'tarneeb', title: 'games.tarneeb.title'},
  {id: 'trix', title: 'games.trix.title'},
  // Stump's rooms (owners only for now: catalog.ts `STUMP_ROOM_GAME`)
  {id: 'stump', title: 'stump.title'},
  // Speed's rooms (owners only for now: catalog.ts `SPEED_ROOM_GAME`)
  {id: 'speed', title: 'speed.title'},
  // Slap Stack's rooms (owners only for now: catalog.ts `SLAP_STACK_ROOM_GAME`)
  {id: 'slap_stack', title: 'slapstack.title'},
  // Gate Rush's rooms (owners only for now: catalog.ts `GATE_RUSH_ROOM_GAME`)
  {id: 'gate_rush', title: 'gateRush.title'},
  // Canasta's and Buraco's rooms (owners only for now: catalog.ts `CANASTA_ROOM_GAME`, `BURACO_ROOM_GAME`)
  {id: 'canasta', title: 'canasta.title'},
  {id: 'buraco', title: 'buraco.title'},
  {id: 'air_hockey', title: 'rs.air_hockey'},
  {id: 'roundnet', title: 'rs.roundnet'},
  {id: 'four_square', title: 'court.four_square'},
  {id: 'tetherball', title: 'court.tetherball'},
  {id: 'die_toss', title: 'court.die_toss'},
  {id: 'baduk', title: 'baduk.title'},
  {id: 'hanafuda', title: 'hanafuda.title'},
  {id: 'bridge', title: 'bridge.title'},
  {id: 'backgammon', title: 'backgammon.title'},
] as const satisfies ReadonlyArray<{id: string, title: TranslationKey}>;

// a room game's id (the api's `game`)
export type RoomGameId = typeof ROOM_GAMES[number]['id'];
