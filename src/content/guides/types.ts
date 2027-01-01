// The guides' shape, shared by notsobot.com/guides and notsogames.com/guides (src/pages/guides, src/games/pages) and the
// Activity's "How to play" sheet. Plain data,
// no React or browser code, so the worker's render and the Activity bundle can both take it in.
//
// Text in blocks and quick rules uses a tiny inline markup (rendered by src/components/guides/GuideBlocks.tsx):
//   `code`, **bold**, [label](/path) for a site page, [label](guide:<slug>) for another guide (the Activity's sheet
//   opens that guide instead of following a link).
// Each language is a whole book (en.ts, es.ts, pt.ts), so a guide or section missing in one is a type error.


export const GUIDE_SLUGS = ['speed', 'slap-stack', 'gate-rush', 'stump', 'snap-ring', 'tippy-tower', 'briscola', 'sueca', 'tute', 'twenty-nine', 'tarneeb', 'belote', 'skat', 'trix', 'roundnet', 'sudoku', 'air-hockey', 'four-square', 'tetherball', 'die-toss', 'hanafuda', 'bridge', 'go', 'backgammon', 'flag-guesser', 'letter-trail', 'drop-four', 'mancala', 'spill', 'durak', 'crazy-eights', 'dominoes', 'okey', 'clear-ground', 'checkers', 'chess', 'cup-toss', 'dots-and-boxes', 'sea-battle', 'darts', 'star-cluster-ball', 'bowling', 'cornhole', 'lawn-darts', 'bocce', 'kubb', 'bingo', 'pool', 'poker', 'blackjack', 'archery', 'backwater', 'mahjong', 'riichi', 'rummage', 'word-duel', 'press-run', 'hangman', 'lentil-sort', 'scratch-offs', 'squish-stack', 'dice-box', 'hold-the-line', 'loose-ends', 'lantern-siege', 'zen-fabric-lab', 'twin-stacks', 'tower-of-power', 'pull-through', 'head-count', 'pond-patrol', 'tide-clash', 'realm-table', 'tic-tac-toe', 'reversi', 'martial-grid', 'wall-maze', 'chute-sort', 'cinch', 'peg-solitaire', 'patience', 'president', 'big-two', 'tien-len', 'dou-dizhu', 'whist', 'truco', 'rummy', 'chinchon', 'canasta', 'buraco', 'spades', 'hearts', 'euchre', 'chinese-checkers', 'chinese-chess', 'four-field-kono', 'sungka', 'go-fish', 'cheat', 'palace', 'scopa', 'spoons', 'cribbage', 'war', 'old-maid', 'pai-gow', 'teen-patti', 'baccarat', 'andar-bahar', 'letter-heap', 'crossings', 'game-points', 'retro', 'linux', 'media-editor'] as const;
export type GuideSlug = typeof GUIDE_SLUGS[number];

// where each guide's page is (notsogames-plan.md, domain-split-plan.md): the games' on notsogames.com, the media
// editor's on notsostudio.com. Both sites put a guide at `/guides/<slug>`, notsobot.com's guides index links out to them
export const GAME_GUIDE_SLUGS = ['speed', 'slap-stack', 'gate-rush', 'stump', 'snap-ring', 'tippy-tower', 'briscola', 'sueca', 'tute', 'twenty-nine', 'tarneeb', 'belote', 'skat', 'trix', 'roundnet', 'sudoku', 'air-hockey', 'four-square', 'tetherball', 'die-toss', 'hanafuda', 'bridge', 'go', 'backgammon', 'flag-guesser', 'letter-trail', 'drop-four', 'mancala', 'spill', 'durak', 'crazy-eights', 'dominoes', 'okey', 'clear-ground', 'checkers', 'chess', 'cup-toss', 'dots-and-boxes', 'sea-battle', 'darts', 'star-cluster-ball', 'bowling', 'cornhole', 'lawn-darts', 'bocce', 'kubb', 'bingo', 'pool', 'poker', 'blackjack', 'archery', 'backwater', 'mahjong', 'riichi', 'rummage', 'word-duel', 'press-run', 'hangman', 'lentil-sort', 'scratch-offs', 'squish-stack', 'dice-box', 'hold-the-line', 'loose-ends', 'lantern-siege', 'zen-fabric-lab', 'twin-stacks', 'tower-of-power', 'pull-through', 'head-count', 'pond-patrol', 'tide-clash', 'realm-table', 'tic-tac-toe', 'reversi', 'martial-grid', 'wall-maze', 'chute-sort', 'cinch', 'peg-solitaire', 'patience', 'president', 'big-two', 'tien-len', 'dou-dizhu', 'whist', 'truco', 'rummy', 'chinchon', 'canasta', 'buraco', 'spades', 'hearts', 'euchre', 'chinese-checkers', 'chinese-chess', 'four-field-kono', 'sungka', 'go-fish', 'cheat', 'palace', 'scopa', 'spoons', 'cribbage', 'war', 'old-maid', 'pai-gow', 'teen-patti', 'baccarat', 'andar-bahar', 'letter-heap', 'crossings', 'game-points', 'retro', 'linux'] as const satisfies ReadonlyArray<GuideSlug>;
export type GameGuideSlug = typeof GAME_GUIDE_SLUGS[number];
export const SITE_GUIDE_SLUGS = ['media-editor'] as const satisfies ReadonlyArray<GuideSlug>;
export type SiteGuideSlug = typeof SITE_GUIDE_SLUGS[number];

export function isGameGuide(slug: GuideSlug): slug is GameGuideSlug {
  return (GAME_GUIDE_SLUGS as ReadonlyArray<string>).includes(slug);
}

// Guides for a game behind an owners-only switch while playtested
export const PRERELEASE_GUIDE_SLUGS = ['realm-table'] as const satisfies ReadonlyArray<GuideSlug>;

// `slugs` as a list shows them: without the prerelease guides unless `open`
export function listedGuides<Slug extends GuideSlug>(slugs: ReadonlyArray<Slug>, open: boolean): Array<Slug> {
  return (open) ? [...slugs] : slugs.filter((slug) => !(PRERELEASE_GUIDE_SLUGS as ReadonlyArray<GuideSlug>).includes(slug));
}

// games with a card on the index but no guide yet (none right now, the next one goes here)
export const UPCOMING_GUIDE_SLUGS = [] as const;
export type UpcomingGuideSlug = typeof UPCOMING_GUIDE_SLUGS[number];

// a guide's section ids, the same in every language: they're the sections' anchors (`/guides/flag-guesser#scoring`)
// and what the Activity's sheet can open a guide on
export interface GuideSectionIds {
  'speed': import('./wave2/schema').Wave2GuideSectionIds['speed'],
  'slap-stack': import('./wave2/schema').Wave2GuideSectionIds['slap-stack'],
  'gate-rush': import('./wave2/schema').Wave2GuideSectionIds['gate-rush'],
  'stump': import('./wave2/schema').Wave2GuideSectionIds['stump'],
  'snap-ring': import('./wave2/schema').Wave2GuideSectionIds['snap-ring'],
  'tippy-tower': import('./wave2/schema').Wave2GuideSectionIds['tippy-tower'],
  'briscola': import('./wave2/schema').Wave2GuideSectionIds['briscola'],
  'sueca': import('./wave2/schema').Wave2GuideSectionIds['sueca'],
  'tute': import('./wave2/schema').Wave2GuideSectionIds['tute'],
  'twenty-nine': import('./wave2/schema').Wave2GuideSectionIds['twenty-nine'],
  'tarneeb': import('./wave2/schema').Wave2GuideSectionIds['tarneeb'],
  'belote': import('./wave2/schema').Wave2GuideSectionIds['belote'],
  'skat': import('./wave2/schema').Wave2GuideSectionIds['skat'],
  'trix': import('./wave2/schema').Wave2GuideSectionIds['trix'],
  'four-square': 'court-and-queue' | 'serving-and-volleys' | 'kings-rules' | 'formats',
  'tetherball': 'serving' | 'striking' | 'wraps-and-fouls',
  'die-toss': 'tossing' | 'catching' | 'scoring' | 'doubles',
  hanafuda: import('./wave2/schema').Wave2GuideSectionIds['hanafuda'],
  bridge: import('./wave2/schema').Wave2GuideSectionIds['bridge'],
  'go': import('./wave2/schema').Wave2GuideSectionIds['go'],
  'air-hockey': import('./wave2/schema').Wave2GuideSectionIds['air-hockey'],
  'roundnet': import('./wave2/schema').Wave2GuideSectionIds['roundnet'],
  'backgammon': import('./wave2/schema').Wave2GuideSectionIds['backgammon'],
  'flag-guesser': 'starting' | 'solo' | 'rooms' | 'room-chat' | 'host' | 'settings' | 'scoring' | 'hints' | 'watching' | 'invites' | 'chat' | 'keys',
  'letter-trail': 'starting' | 'playing' | 'scoring' | 'only-you' | 'bonus' | 'settings' | 'solo' | 'rooms' | 'keys',
  'drop-four': 'starting' | 'playing' | 'winning' | 'clock' | 'settings' | 'solo' | 'rooms' | 'keys',
  'mancala': 'starting' | 'playing' | 'kalah' | 'oware' | 'relay' | 'mangala' | 'winning' | 'clock' | 'settings' | 'solo' | 'rooms' | 'keys',
  'spill': 'starting' | 'playing' | 'colours' | 'winning' | 'clock' | 'settings' | 'solo' | 'bots' | 'rooms' | 'keys',
  'durak': 'starting' | 'playing' | 'beating' | 'throwing' | 'transfer' | 'ending' | 'clock' | 'settings' | 'solo' | 'bots' | 'rooms' | 'keys',
  'crazy-eights': 'starting' | 'playing' | 'eights' | 'drawing' | 'actions' | 'last-card' | 'ending' | 'race' | 'teams' | 'clock' | 'settings' | 'solo' | 'bots' | 'rooms' | 'keys',
  'dominoes': 'starting' | 'playing' | 'ends' | 'drawing' | 'fives' | 'ending' | 'race' | 'teams' | 'pips' | 'clock' | 'settings' | 'solo' | 'bots' | 'rooms' | 'keys',
  'okey': 'starting' | 'tiles' | 'okey' | 'playing' | 'finishing' | 'indicator' | 'ending' | 'countdown' | 'helper' | 'thrown' | 'clock' | 'settings' | 'solo' | 'bots' | 'rooms' | 'keys',
  'clear-ground': 'starting' | 'digging' | 'pegs' | 'keys' | 'no-guess' | 'solo' | 'race' | 'settings' | 'rooms',
  'sudoku': 'starting' | 'playing' | 'notes-and-hints' | 'difficulties' | 'leaderboards' | 'race' | 'settings' | 'rooms' | 'keys',
  'checkers': 'starting' | 'playing' | 'capturing' | 'kings' | 'rules' | 'ending' | 'draws' | 'clock' | 'daily' | 'solo' | 'settings' | 'rooms' | 'keys',
  'chess': 'starting' | 'playing' | 'special' | 'chess960' | 'clocks' | 'ending' | 'draws' | 'solo' | 'settings' | 'rooms' | 'keys',
  'cup-toss': 'starting' | 'throwing' | 'cups' | 'balls-back' | 'rerack' | 'redemption' | 'overtime' | 'house-rules' | 'clock' | 'solo' | 'settings' | 'rooms' | 'keys',
  'dots-and-boxes': 'starting' | 'playing' | 'boxes' | 'chains' | 'winning' | 'clock' | 'settings' | 'solo' | 'bots' | 'rooms' | 'keys',
  'sea-battle': 'starting' | 'placing' | 'firing' | 'sinking' | 'salvo' | 'winning' | 'clock' | 'settings' | 'solo' | 'bots' | 'rooms' | 'keys',
  'darts': 'starting' | 'throwing' | '501-and-301' | 'cricket' | 'clock' | 'legs' | 'checkout' | 'clock-timer' | 'solo' | 'settings' | 'rooms' | 'keys',
  'star-cluster-ball': 'starting' | 'rolling' | 'scoring' | 'perched' | 'economy' | 'halves' | 'clock' | 'solo' | 'settings' | 'rooms' | 'keys',
  'bowling': 'starting' | 'rolling' | 'scoring' | 'oil' | 'bumpers' | 'pace' | 'rolloff' | 'clock' | 'solo' | 'settings' | 'rooms' | 'keys',
  'bingo': 'starting' | 'variants' | 'patterns' | 'draft' | 'daubing' | 'claiming' | 'speed' | 'voice' | 'house-rules' | 'solo' | 'daily' | 'rooms' | 'keys',
  'cornhole': 'starting' | 'pitch' | 'bag-sides' | 'scoring' | 'doubles' | 'controls' | 'wind' | 'clock' | 'solo' | 'rooms',
  'lawn-darts': 'starting' | 'throwing' | 'modes' | 'scoring' | 'doubles' | 'controls' | 'wind' | 'clock' | 'solo' | 'rooms',
  'bocce': 'starting' | 'pallino' | 'shots' | 'scoring' | 'measure' | 'doubles' | 'controls' | 'clock' | 'solo' | 'rooms',
  'kubb': 'starting' | 'pieces' | 'turn-order' | 'inkast' | 'king' | 'doubles' | 'controls' | 'wind' | 'clock' | 'solo' | 'rooms',
  'pool': 'starting' | 'shooting' | 'spin' | 'eight-ball' | 'nine-ball' | 'fouls' | 'aim-guide' | 'doubles' | 'races' | 'clock' | 'solo' | 'settings' | 'rooms' | 'keys',
  'poker': 'starting' | 'hands' | 'variants' | 'betting' | 'helper' | 'controls' | 'solo' | 'settings' | 'rooms',
  'blackjack': 'starting' | 'variants' | 'formats' | 'side-bets' | 'controls' | 'solo' | 'settings' | 'rooms',
  'archery': 'starting' | 'shooting' | 'wind' | 'scoring' | 'shootoff' | 'controls' | 'solo' | 'settings' | 'rooms',
  'backwater': 'starting' | 'valley' | 'window' | 'building' | 'high-water' | 'crews' | 'settings' | 'rooms' | 'keys',
  'mahjong': 'starting' | 'tiles' | 'playing' | 'claims' | 'winning' | 'faan' | 'flowers' | 'helper' | 'settings' | 'solo' | 'rooms' | 'keys',
  'riichi': 'starting' | 'tiles' | 'playing' | 'riichi' | 'yaku' | 'furiten' | 'dora' | 'scoring' | 'helper' | 'settings' | 'solo' | 'rooms' | 'keys',
  'rummage': 'starting' | 'modes' | 'clues' | 'controls' | 'hints' | 'solo' | 'settings' | 'rooms',
  'word-duel': 'starting' | 'modes' | 'clues' | 'hard-mode' | 'controls' | 'solo' | 'settings' | 'rooms',
  'press-run': 'starting' | 'typing' | 'modes' | 'accents' | 'solo' | 'settings' | 'rooms' | 'keys',
  'hangman': 'starting' | 'modes' | 'guessing' | 'scoring' | 'controls' | 'solo' | 'settings' | 'rooms',
  'lentil-sort': 'starting' | 'controls' | 'modes' | 'solo' | 'rooms',
  'scratch-offs': 'starting' | 'tools' | 'cards' | 'modes' | 'rooms' | 'keys',
  'squish-stack': 'starting' | 'controls' | 'scoring' | 'twists' | 'powerups' | 'attacks' | 'modes' | 'rooms',
  'dice-box': 'starting' | 'modes' | 'shaker' | 'formulas' | 'rooms' | 'challenge' | 'keys',
  'hold-the-line': 'starting' | 'slates' | 'drawing' | 'go' | 'bolts' | 'hearts' | 'dangers' | 'hazards' | 'stars' | 'progress' | 'keys',
  'loose-ends': 'starting' | 'threads' | 'crossing' | 'buttonholes' | 'keys' | 'stars' | 'hints' | 'boards' | 'daily' | 'progress',
  'lantern-siege': 'starting' | 'campaign' | 'duels' | 'controls',
  'zen-fabric-lab': 'starting' | 'materials' | 'tools' | 'lab' | 'unveil' | 'weight' | 'together' | 'controls',
  'twin-stacks': 'starting' | 'free' | 'matching' | 'tiles' | 'helpers' | 'keys' | 'levels' | 'progress',
  'tower-of-power': 'starting' | 'stalks' | 'stops' | 'par' | 'helpers' | 'keys' | 'progress',
  'pull-through': 'starting' | 'pins' | 'elements' | 'sliders' | 'stars' | 'keys' | 'progress',
  'head-count': 'starting' | 'steering' | 'gates' | 'hazards' | 'finish' | 'stars' | 'progress' | 'keys',
  'pond-patrol': 'starting' | 'shooting' | 'gates' | 'waves' | 'shop' | 'stars' | 'progress' | 'keys',
  'tide-clash': 'starting' | 'combat' | 'drafting' | 'arenas' | 'controls',
  'realm-table': 'starting' | 'playing' | 'editing' | 'scanning' | 'coop' | 'keys',
  'tic-tac-toe': 'starting' | 'classic' | 'nested' | 'ultimate' | 'settings' | 'rooms' | 'keys',
  'reversi': 'starting' | 'playing' | 'corners' | 'passing' | 'settings' | 'rooms' | 'keys',
  'martial-grid': 'starting' | 'stances' | 'winning' | 'passing' | 'settings' | 'rooms' | 'keys',
  'wall-maze': 'starting' | 'moving' | 'walls' | 'settings' | 'rooms' | 'keys',
  'chute-sort': 'starting' | 'sliding' | 'pockets' | 'presets' | 'daily' | 'keys',
  'cinch': 'starting' | 'drawing' | 'obstacles' | 'modes' | 'stars' | 'keys' | 'progress',
  'president': 'starting' | 'playing' | 'exchange' | 'revolution' | 'helper' | 'keys' | 'settings' | 'rooms',
  'big-two': 'starting' | 'playing' | 'five-card' | 'scoring' | 'helper' | 'keys' | 'settings' | 'rooms',
  'tien-len': 'starting' | 'playing' | 'chops' | 'instant' | 'scoring' | 'helper' | 'keys' | 'settings' | 'rooms',
  'dou-dizhu': 'starting' | 'auction' | 'playing' | 'combos' | 'bombs' | 'scoring' | 'helper' | 'keys' | 'settings' | 'rooms',
  'whist': 'starting' | 'playing' | 'scoring' | 'winning' | 'keys' | 'settings' | 'rooms',
  'truco': 'starting' | 'playing' | 'argentino' | 'pica-pica' | 'envido' | 'paulista' | 'eleven' | 'mineiro' | 'keys' | 'settings' | 'solo' | 'rooms',
  'rummy': 'starting' | 'melds' | 'gin' | 'five-hundred' | 'indian' | 'helper' | 'keys' | 'clock' | 'settings' | 'solo' | 'rooms',
  'chinchon': 'starting' | 'melds' | 'playing' | 'closing' | 'scoring' | 'chinchon' | 'jokers' | 'keys' | 'settings' | 'solo' | 'rooms',
  'canasta': 'starting' | 'melds' | 'first-meld' | 'pile' | 'threes' | 'going-out' | 'scoring' | 'keys' | 'settings' | 'solo' | 'rooms',
  'buraco': 'starting' | 'runs' | 'pile' | 'morto' | 'going-out' | 'scoring' | 'keys' | 'settings' | 'solo' | 'rooms',
  'peg-solitaire': 'starting' | 'boards' | 'sweeps' | 'goals' | 'help' | 'daily' | 'keys',
  'patience': 'starting' | 'klondike' | 'spider' | 'freecell' | 'help' | 'records' | 'daily' | 'keys',
'spades': 'starting' | 'bidding' | 'playing' | 'scoring' | 'call-break' | 'winning' | 'keys' | 'settings' | 'solo' | 'rooms',
  'hearts': 'starting' | 'passing' | 'playing' | 'scoring' | 'winning' | 'keys' | 'settings' | 'solo' | 'rooms',
  'euchre': 'starting' | 'trump' | 'ranks' | 'playing' | 'scoring' | 'winning' | 'keys' | 'settings' | 'solo' | 'rooms',
  'chinese-checkers': 'starting' | 'playing' | 'rules' | 'winning' | 'clock' | 'daily' | 'solo' | 'settings' | 'rooms' | 'keys',
  'chinese-chess': 'starting' | 'pieces' | 'reveal' | 'ending' | 'draws' | 'clock' | 'solo' | 'settings' | 'rooms' | 'keys',
  'four-field-kono': 'starting' | 'playing' | 'winning' | 'draws' | 'clock' | 'daily' | 'solo' | 'settings' | 'rooms' | 'keys',
  'sungka': 'starting' | 'opening' | 'playing' | 'burnt-holes' | 'winning' | 'clock' | 'solo' | 'settings' | 'rooms' | 'keys',
'go-fish': 'starting' | 'asking' | 'books' | 'winning' | 'keys' | 'settings' | 'solo' | 'rooms',
  'cheat': 'starting' | 'claiming' | 'doubting' | 'going-out' | 'keys' | 'settings' | 'solo' | 'rooms',
  'palace': 'starting' | 'playing' | 'specials' | 'pickup' | 'table' | 'keys' | 'settings' | 'solo' | 'rooms',
  'scopa': 'starting' | 'scopa' | 'escoba' | 'scoring' | 'keys' | 'settings' | 'solo' | 'rooms',
  'spoons': 'starting' | 'passing' | 'grabbing' | 'formats' | 'keys' | 'settings' | 'solo' | 'rooms',
  'cribbage': 'starting' | 'throw' | 'pegging' | 'show' | 'winning' | 'keys' | 'settings' | 'solo' | 'rooms',
'war': 'starting' | 'playing' | 'war' | 'ending' | 'controls' | 'solo' | 'settings' | 'rooms',
  'old-maid': 'starting' | 'playing' | 'bluffing' | 'ending' | 'controls' | 'solo' | 'settings' | 'rooms',
  'pai-gow': 'starting' | 'tiles' | 'cards' | 'formats' | 'helper' | 'controls' | 'solo' | 'settings' | 'rooms',
  'teen-patti': 'starting' | 'playing' | 'hands' | 'show' | 'variants' | 'controls' | 'solo' | 'settings' | 'rooms',
  'baccarat': 'starting' | 'bets' | 'dealing' | 'formats' | 'controls' | 'solo' | 'settings' | 'rooms',
  'andar-bahar': 'starting' | 'bets' | 'dealing' | 'formats' | 'controls' | 'solo' | 'settings' | 'rooms',
'letter-heap': 'starting' | 'playing' | 'draw-and-out' | 'trading' | 'scoring' | 'settings' | 'solo' | 'rooms' | 'word-list' | 'keys',
  'crossings': 'starting' | 'playing' | 'tiles-and-bonuses' | 'scoring' | 'swapping-and-passing' | 'clock' | 'settings' | 'solo' | 'rooms' | 'word-list' | 'keys',
  'game-points': 'earning' | 'daily-limit' | 'commands' | 'activity',
  'retro': 'starting' | 'loading' | 'your-games' | 'controls' | 'touch' | 'menu' | 'saves' | 'together' | 'storage' | 'sound' | 'source',
  'linux': 'starting' | 'desktop' | 'apps' | 'terminals' | 'files' | 'screen' | 'saving' | 'network' | 'sharing' | 'settings' | 'requirements' | 'source',
  'media-editor': 'opening' | 'start-screen' | 'who' | 'together' | 'watch-only' | 'managing' | 'invites' | 'templates' | 'posting' | 'premium',
}


export interface OkeyHandExample {
  title: string,
  caption: string,
  // indicator tile id (e.g. 'R7a'): the okey face is derived via okeyOf(indicator)
  indicator: string,
  // wooden rack shelves, each an array of tile groups (e.g. runs, sets, or pairs)
  rows: ReadonlyArray<ReadonlyArray<ReadonlyArray<string>>>,
  // optional 15th tile thrown onto the centre to finish
  finish?: string,
}

export type GuideBlock =
  // a short paragraph
  | {kind: 'text', text: string}
  // things to do in order, numbered
  | {kind: 'steps', items: ReadonlyArray<string>}
  // a bulleted list
  | {kind: 'list', items: ReadonlyArray<string>}
  // label and value rows, for settings and point values
  | {kind: 'facts', items: ReadonlyArray<{label: string, value: string}>}
  // visual example shots of Okey winning hands
  | {kind: 'okey-hands', items: ReadonlyArray<OkeyHandExample>}
  // a small callout beside the text
  | {kind: 'tip', text: string};

export interface GuideSection<Id extends string = string> {
  id: Id,
  title: string,
  blocks: ReadonlyArray<GuideBlock>,
}

export interface Guide<Slug extends GuideSlug = GuideSlug> {
  title: string,
  // one line, for the index's cards and the sheet's list
  summary: string,
  // the short version at the top, a handful of one-line rules. What a compact sheet shows first
  quick: ReadonlyArray<string>,
  sections: ReadonlyArray<GuideSection<GuideSectionIds[Slug]>>,
}

// a game whose room picks a rule set (its settings' `rules`, the api's ids, the same in every language): the lobby's How
// to play card shows the room's set's own steps, each set's written for someone who's never played
export interface GuideRuleSetIds {
  'mancala': 'relay' | 'kalah' | 'oware' | 'mangala',
  'checkers': 'american' | 'flying' | 'international',
  'pool': '8ball' | '9ball',
  'rummy': 'gin' | '500' | 'indian',
  'truco': 'argentino' | 'paulista' | 'mineiro',
}

// what a game with rule sets adds to its guide: each set's lobby steps, instead of the `quick` rules the catalog picks
export type GuideRuleSets<Slug extends GuideSlug> = Slug extends keyof GuideRuleSetIds
  ? {ruleSets: {readonly [Id in GuideRuleSetIds[Slug]]: ReadonlyArray<string>}}
  : unknown;

export interface UpcomingGuide {
  title: string,
  summary: string,
}

export interface GuideBook {
  // how to open the Activity at all, on the index page
  opening: GuideSection<'opening'>,
  guides: {readonly [Slug in GuideSlug]: Guide<Slug> & GuideRuleSets<Slug>},
  upcoming: {readonly [Slug in UpcomingGuideSlug]: UpcomingGuide},
}


// a `guide:<slug>` or `guide:<slug>#<section>` link in the inline markup, null for any other link
export function parseGuideLink(href: string): {slug: GuideSlug, section: string | null} | null {
  if (!href.startsWith('guide:')) {
    return null;
  }
  const [ slug, section ] = href.slice('guide:'.length).split('#');
  if (!(GUIDE_SLUGS as ReadonlyArray<string>).includes(slug)) {
    return null;
  }
  return {slug: slug as GuideSlug, section: section || null};
}
