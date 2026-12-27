import { courtGuidesEN } from './courts';
// The English guides, the source the other languages follow (es.ts, pt.ts, same section ids). Facts here are checked
// against the code as of 2026-11-26, keep them in step when a rule changes:
// - Flag Guesser in the Activity: notsobot.api `utilities/tools/activity_games/flag.py` (points, hints, settings,
//   rooms and their limits) and `countries.py` (difficulty tiers, typo matching)
// - Flag Guesser in chat: notsobot.ts `src/utils/formatter/commands/game.flag.ts`
// - Letter Trail: notsobot.api `utilities/tools/activity_games/letter_trail.py` (scoring, boards, settings) and
//   word-game-plan.md's "Build contract" (written before the api was, check it once it lands)
// - game points: notsobot.api `utilities/tools/game_points.py` (the daily cap, weeks), notsobot.ts `/games points` and
//   `/games leaderboard`
// - the editor: notsobot.api `utilities/tools/editor/` (rooms, templates, hub) and the editor's own strings
// - Retro: notsogames.com-web `src/activity-games/retro/` (gameFile.ts `RETRO_SYSTEMS` is the one place the guide lists
//   the consoles, controls.ts the default keys, storage.ts what's kept where) and notsogames.retro's player (touch
//   controls, gamepads). rom-loader-plan.md's "The one rule": never name a commercial game, never suggest we provide
//   games, and keep "only play games you have the right to use"
// - Hold the Line: notsogames.com-web `src/activity-games/holdline/` (engine.ts hearts, hazards, bolts and stars,
//   levels.ts the 12 levels, progress.ts what opens a level, HoldTheLine.tsx the keys)
// - Loose Ends: notsogames.com-web `src/activity-games/looseends/` (board.ts threads, cuts, hints and stars,
//   generate.ts sizes, levels.ts and difficulty.ts the ramp: easy to hard up to LEVELS_TO_HARD, hard after, the Daily
//   medium-hard; progress.ts). The guide never says how many pairs a level has

import {Backgammon} from '@/i18n/locales/en/backgammon';
import {AIR_HOCKEY_GUIDE} from './wave2/air-hockey';
import {ROUNDNET_GUIDE} from './wave2/roundnet';
import {backgammonGuide} from './wave2/backgammon';
import {Baduk} from '@/i18n/locales/en/baduk';
import {badukGuide} from './wave2/go';
import { speedGuide } from './wave2/speed';
import { slapStackGuide } from './wave2/slap-stack';
import { gateRushGuide } from './wave2/gate-rush';
import { stumpGuide } from './wave2/stump';
import { snapRingGuide } from './wave2/snapRing';
import { tippyTowerGuide } from './wave2/tippyTower';
import { briscolaGuide } from './wave2/briscola';
import { suecaGuide } from './wave2/sueca';
import { tuteGuide } from './wave2/tute';
import { twentyNineGuide } from './wave2/twenty-nine';
import { tarneebGuide } from './wave2/tarneeb';
import { beloteGuide } from './wave2/belote';
import { skatGuide } from './wave2/skat';
import { trixGuide } from './wave2/trix';
import {bridgeGuide} from './wave2/bridge';
import {hanafudaGuide} from './wave2/hanafuda';
import type { GuideBook } from './types';


export const GUIDES_ENGLISH: GuideBook = {
  opening: {
    id: 'opening',
    title: 'Opening the Activity',
    blocks: [
      {kind: 'text', text: 'NotSoBot’s Discord Activity has Studio Editor (NotSoStudio) and the games. It opens right inside a channel, and everyone there can join.'},
      {kind: 'list', items: [
        'Use `/games play` to go straight to the games, or `/editor` for Studio Editor.',
        'Or press **Mess Around** on NotSoBot in Discord’s app launcher, then pick **Studio Editor** or **Games**.',
        'Someone already in it? Press **Join** on the message NotSoBot posts in the channel.',
      ]},
      {kind: 'tip', text: 'Each game and Studio Editor has a question mark button that opens its guide right in the Activity.'},
    ],
  },

  guides: {
    ...courtGuidesEN,
    hanafuda: hanafudaGuide.en,
    'speed': speedGuide.en,
    'slap-stack': slapStackGuide.en,
    'gate-rush': gateRushGuide.en,
    'stump': stumpGuide.en,
    'snap-ring': snapRingGuide.en,
    'tippy-tower': tippyTowerGuide.en,
    'briscola': briscolaGuide.en,
    'sueca': suecaGuide.en,
    'tute': tuteGuide.en,
    'twenty-nine': twentyNineGuide.en,
    'tarneeb': tarneebGuide.en,
    'belote': beloteGuide.en,
    'skat': skatGuide.en,
    'trix': trixGuide.en,
    bridge: bridgeGuide.en,
    'go': badukGuide(Baduk),
    'air-hockey': AIR_HOCKEY_GUIDE.en,
    'roundnet': ROUNDNET_GUIDE.en,
    'backgammon': backgammonGuide(Backgammon),
    'flag-guesser': {
      title: 'Flag Guesser',
      summary: 'Name the country behind each flag before time runs out, together in the Activity or in chat.',
      quick: [
        'Everyone gets the same flag. Name the country before time runs out.',
        'Play in a room with others, or press **Play solo** for a game just for you.',
        'A flag is worth 3 points, 2 after the first hint and 1 after the second.',
        'The first to get it gets +1, and 3 or more in a row adds +1 more.',
        'Typing: guess as often as you like. Four choices: one try per flag.',
        'Small typos still count, and a close guess tells you to check the spelling.',
        'Your score goes to your [game points](guide:game-points) when the game ends.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a game',
          blocks: [
            {kind: 'text', text: 'Flag Guesser is played in rooms in NotSoBot’s Discord Activity. There’s also a quicker version in chat, one flag at a time.'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**.',
              'On the Games tab, pick **Flag Guesser**.',
              'Press **Play** or **Watch** on a room, use **Quick play**, make your own with **New room**, or press **Play solo** to play alone.',
              'Wait in the lobby for others, then the host presses **Start game**. A 3-second countdown (3, 2, 1) comes before the first flag, and nothing can be answered until it ends.',
            ]},
            {kind: 'text', text: 'Alone in your lobby? It offers **Invite friends**: share a link or post an invite in the channel. Or just start, a game works with one player.'},
            {kind: 'text', text: 'NotSoBot usually posts a message in the channel too, with a **Join** button, so others can jump in.'},
            {kind: 'tip', text: 'Playing `/games flag-guesser` in chat? Its **Open in Activity** button opens a room that carries on the same game: the flag that was up comes first, with the same difficulty, typed answers and a minute a flag. Scores start from zero. The round in chat ends there, and its message says who took the flag.'},
          ],
        },
        {
          id: 'solo',
          title: 'Playing solo',
          blocks: [
            {kind: 'text', text: '**Play solo** in the room list starts a game just for you. Nobody else sees the room or can come in.'},
            {kind: 'list', items: [
              'It starts right away, with the settings you last played alone with on this device. The first time, it uses the default settings.',
              'There’s no countdown: the first flag shows as soon as the room opens.',
              'At the end, **Play again** starts another game with the same settings. **Change settings** takes you to the lobby to change them first.',
              'A solo game has no watchers, invites or room settings. Starting a new one closes the last one.',
              'Your points count toward your total like any other game.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms',
          blocks: [
            {kind: 'text', text: 'Every game is played in a room. The room list has two tabs, each showing how many rooms it has:'},
            {kind: 'list', items: [
              '**This server**: rooms made in your server, the same in every channel’s Activity. In a DM, the rooms made in that DM.',
              '**Global**: rooms listed in every server’s Activity. People from other servers see your Discord name and avatar, and you see theirs.',
            ]},
            {kind: 'text', text: 'Search rooms by name, pick a game, and sort them by **Filling up**, **Playing now** or **Newest**.'},
            {kind: 'text', text: '**Quick play** joins the lobby with the most players in the tab you’re on. When there’s none, it joins the game in progress with the most players, and you play from the round that’s on. It skips rooms with a password, watch-only rooms, full rooms, rooms you were removed from and solo games. When there’s nothing to join, it makes a new room for you. With every game shown, it asks which game first.'},
            {kind: 'text', text: 'When you make a room with **New room**, you pick:'},
            {kind: 'list', items: [
              'A name. Leave it empty and it’s called after you.',
              '**Who can find it**: **This server** or **Global**. It starts on the tab you’re on. The creator can switch it later in **Room settings**, but only while the room is waiting to start.',
              '**Everyone** or **Password**. With a password, only people who know it can play or watch.',
              '**Watch-only**: anyone who joins from then on only watches. You and whoever’s already playing keep playing.',
            ]},
            {kind: 'tip', text: 'You can have 2 rooms open in a server and 1 global room at a time, and a server has room for 20. Solo games don’t count. A room leaves the list as soon as everyone has left, and closes a minute later.'},
          ],
        },
        {
          id: 'room-chat',
          title: 'Room chat',
          blocks: [
            {kind: 'text', text: 'Open **Chat** in the lobby, during a game or on the final scores. Guests can read. Sign in to send a quick phrase or type up to 200 characters. Everyone in the room can read what you send, including spectators.'},
            {kind: 'text', text: 'Keep it friendly and keep private information out of chat. Typed messages are checked before delivery. Strong language is masked in global rooms. The host can limit sending to players or turn chat off, mute a sender or remove a message.'},
            {kind: 'text', text: 'Use **Report** on a message to send it to the NotSoBot team with up to 20 nearby messages. The room keeps only its last 50 messages and deletes them when it closes. Copies kept with reports or child-safety flags remain available for review.'},
          ],
        },
        {
          id: 'host',
          title: 'The host and the creator',
          blocks: [
            {kind: 'list', items: [
              'The **host** picks the settings, starts the game and can end it early. The room’s creator hosts while they’re playing. Otherwise it’s the first person in, and it passes on when the host leaves.',
              'The **creator** can rename the room, change its password, turn watch-only on or off, remove people and close the room.',
              'In a server room, the server’s moderators can remove people and close it too. Global rooms are moderated by their creator and NotSoBot staff, not by server moderators.',
              'Someone who was removed can’t come back into that room. Closing a room ends its game and sends everyone back to the room list.',
              'They can be removed during a game too, from the scores or the People button.',
            ]},
            {kind: 'tip', text: 'Ending a game early takes everyone back to the lobby. The points people scored so far still go to their totals.'},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes these, before a game starts or after one ends.'},
            {kind: 'facts', items: [
              {label: 'Answer by', value: '**Typing** (the default): type the country’s name. **Four choices**: pick one of four names, one try per flag.'},
              {label: 'Difficulty', value: '**Easy** (the default): well-known flags that don’t look alike, with choices from anywhere. **Medium**: countries most people have heard of, with choices from the same region. **Hard**: small countries, territories and lookalike flags, with the lookalikes as choices. Each level has its own flags.'},
              {label: 'Flags', value: '5 to 20 a game, 10 by default.'},
              {label: 'Seconds each', value: '10 to 60 a flag, 20 by default.'},
            ]},
            {kind: 'tip', text: 'With four choices, the wrong answers usually come from the same part of the world, so they look alike.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Scoring',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Before any hint', value: '3 points'},
              {label: 'After the region hint', value: '2 points'},
              {label: 'After the letters hint', value: '1 point'},
              {label: 'First one to get it', value: '+1'},
              {label: '3 or more in a row', value: '+1 for each flag'},
            ]},
            {kind: 'text', text: 'A streak counts the flags you get one after another. Miss one and it starts over.'},
            {kind: 'text', text: 'A flag ends early once everyone playing has answered. Then the answer shows for a few seconds, with who got it. After the last flag come the final scores, and how many points your game added to your total.'},
          ],
        },
        {
          id: 'hints',
          title: 'Hints and close guesses',
          blocks: [
            {kind: 'list', items: [
              'A third of the way through the time, the **region** shows, like Europe or South America.',
              'Two thirds of the way through, the **letters** show: the first letter of each word and how long it is, like `F _ _ _ _ _`.',
              'Each hint takes a point off what the flag is worth.',
            ]},
            {kind: 'text', text: 'When typing, small typos still count. A guess that’s just a bit further off says it’s close, so check the spelling. A typo that’s as close to another country doesn’t count. Wrong guesses cost nothing.'},
            {kind: 'text', text: 'Country names in English, Spanish and Portuguese all count, whatever language you play in.'},
          ],
        },
        {
          id: 'watching',
          title: 'Watching',
          blocks: [
            {kind: 'list', items: [
              'Watchers see the whole game live, but don’t answer. Press **Watch** on a room, or **Watch instead** between games.',
              'A watcher can press **Join in** to play from the flag that’s up, unless the room is watch-only or full.',
              'Joining a full room (32 players) makes you a watcher. **Join in** shows up as soon as a seat opens.',
              'Watchers aren’t waited on, so a flag still ends early once every player has answered.',
            ]},
          ],
        },
        {
          id: 'invites',
          title: 'Invites',
          blocks: [
            {kind: 'text', text: 'Anyone in a room can press **Invite**. **Share link** sends it through Discord, and **Post in this channel** posts it with a Join button. The invite opens the Activity straight into the room.'},
            {kind: 'list', items: [
              'It gets people into a password room without the password.',
              'People removed from the room stay out.',
              'It lasts 24 hours. A global room’s invite works from any server, a server room’s only in that server.',
            ]},
          ],
        },
        {
          id: 'chat',
          title: 'Flag Guesser in chat',
          blocks: [
            {kind: 'text', text: 'Use `/games flag-guesser` in a channel, with a difficulty if you like (Easy by default).'},
            {kind: 'list', items: [
              'One flag per message. Name it in chat, or press **Guess** and type it in the box.',
              'You have 60 seconds, in three steps of 20: the region shows after 20 seconds and the letters after 40.',
              'It’s worth 3 points, then 2, then 1. The same person getting 3 or more in a row gets +1 each time. Someone else getting one, a skip or running out of time starts the streak over.',
              'One flag runs in a channel at a time. Whoever started it can press **Skip**.',
              'When it’s done, anyone can press **Play Again** for the next flag, for 15 minutes. Scores carry on through Play Again.',
              'Each flag you name adds its points to your total right away.',
            ]},
            {kind: 'tip', text: 'Want rounds with friends instead? **Open in Activity** takes the game into a room.'},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'When you type the answer, write the country and press **Enter**. With four choices, press **1** to **4**, or move with the arrow keys and press **Enter** or **Space**.'},
              {label: 'Gamepad', value: 'This game has no gamepad controls yet.'},
            ]},
          ],
        },
      ],
    },

    'letter-trail': {
      title: 'Letter Trail',
      summary: 'Spell words through touching letters on a grid everyone plays at once. Words nobody else finds get extra points.',
      quick: [
        'Everyone in the room plays the same grid of letters at the same time.',
        'Drag through letters that touch, diagonals too, to spell a word. Each tile once per word.',
        'Words need 3 letters at least. Longer words score a lot more.',
        'One tile is marked ×2: a word through it counts double.',
        'A word nobody else in the room found gets 2 more points at the end of the round.',
        'You see how many words everyone has, never which ones.',
        'Your score goes to your [game points](guide:game-points) when the game ends, a quarter of it rounded up.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a game',
          blocks: [
            {kind: 'text', text: 'Letter Trail is played in rooms in NotSoBot’s Discord Activity, like [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**.',
              'On the Games tab, pick **Letter Trail**.',
              'Press **Play** or **Watch** on a room, use **Quick play**, make your own with **New room**, or press **Play solo** to play alone.',
              'Wait in the lobby for others, then the host presses **Start game**. With more than one player, a 3-second countdown comes first and the letters show when it ends.',
            ]},
            {kind: 'text', text: 'Words are English for now, whatever language you use the Activity in.'},
          ],
        },
        {
          id: 'playing',
          title: 'Spelling words',
          blocks: [
            {kind: 'list', items: [
              '**Drag:** put your finger (or mouse) on the first letter and slide through the rest. Letting go sends the word. Slide back onto the letter before to undo a step.',
              '**Tap:** tap letters one by one, each touching the last. Tap the last letter again, or press **Send**, to send it. Tapping a letter that doesn’t touch the last one (or one already in the word) starts a new word from it, and the line over the grid says so. Tap anywhere off the grid to start over.',
              '**Keyboard:** type a word and the grid lights a way to spell it, if there is one. **Enter** sends it, **Backspace** takes a letter off and **Esc** clears it.',
            ]},
            {kind: 'text', text: 'Letters touch side by side and corner to corner. Each tile can only be used once in a word. The **Qu** tile is two letters, Q and U together.'},
            {kind: 'text', text: 'A word that counts flashes green and goes to your list, newest first. A word that doesn’t shakes and says why: too short, not in the word list, letters that don’t touch, or one you already have. Wrong words cost nothing.'},
            {kind: 'tip', text: 'While a round runs, everyone sees how many words each player has, but never which ones. Those show at the end of the round.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Scoring',
          blocks: [
            {kind: 'facts', items: [
              {label: '3 letters', value: '1 point'},
              {label: '4 letters', value: '2 points'},
              {label: '5 letters', value: '4 points'},
              {label: '6 letters', value: '6 points'},
              {label: '7 letters', value: '9 points'},
              {label: '8 letters or more', value: '12 points'},
            ]},
            {kind: 'text', text: 'Your score for a round is all your words added up, with the ×2 tile and the only you points below. Your game score is your rounds added up.'},
          ],
        },
        {
          id: 'only-you',
          title: 'Only you',
          blocks: [
            {kind: 'text', text: 'When a round ends, every word that only you found in the room gets **2 more points**. A word someone else found too counts normally. So the word nobody else spotted is worth hunting for, even a short one.'},
            {kind: 'text', text: 'The end of the round shows your words first, then everyone else’s best three (press **+ more** under a player for the rest), with the **only you** ones marked, plus the longest words on the board (4 letters or more) that nobody found. Tap a word to see where it was on the grid, which stays in view while you scroll.'},
            {kind: 'text', text: 'When the game ends, the final scores show each player’s best word under their place, the game’s longest word and who found it, which of your words nobody else found, and the longest word nobody found all game. Solo, your best word leads, set in tiles, with every word you found under your score, then your longest when it’s a different one and the longest one you missed.'},
            {kind: 'tip', text: 'In a solo game there’s nobody to beat to a word, so there are no only you points.'},
          ],
        },
        {
          id: 'bonus',
          title: 'The ×2 tile',
          blocks: [
            {kind: 'text', text: 'Every board has one tile marked **×2**. Any word that goes through it counts double, and your list marks it with ×2. It’s never the Qu tile.'},
            {kind: 'text', text: 'The tile doubles the word first, then the 2 only you points are added. A 5-letter word through the ×2 tile that only you found is 4 × 2 + 2 = 10 points.'},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes these, before a game starts or after one ends.'},
            {kind: 'facts', items: [
              {label: 'Grid', value: '**4×4** (the default) or **5×5**. A bigger grid has more words, and longer ones.'},
              {label: 'Time a round', value: '60 (the default), 80 or 120 seconds.'},
              {label: 'Rounds', value: '1 to 5 a game, 1 by default.'},
            ]},
            {kind: 'text', text: 'Boards are picked to have plenty of words: usually 30 or more on a 4×4 and 60 or more on a 5×5.'},
            {kind: 'text', text: 'After a round, its words show for 15 seconds before the next one (10 when you played it alone). The host can press **Next round** to go on sooner.'},
          ],
        },
        {
          id: 'solo',
          title: 'Playing solo',
          blocks: [
            {kind: 'text', text: '**Play solo** in the room list starts a game just for you. Nobody else sees the room or can come in.'},
            {kind: 'list', items: [
              'It starts right away, with no countdown, and with the settings you last played Letter Trail alone with on this device.',
              'At the end, **Play again** starts another game with the same settings. **Change settings** takes you to the lobby first.',
              'Your points count toward your total like any other game.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, watching and points',
          blocks: [
            {kind: 'text', text: 'Rooms work the same as Flag Guesser’s: this server’s or global ones, a password or watch-only, the host and the creator, removing people and invites. See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for the details.'},
            {kind: 'list', items: [
              'Watchers see the grid and everyone’s word counts live, and every player’s words at the end of each round.',
              'When the game ends, a quarter of your score (rounded up) goes to your [game points](guide:game-points): a game of 50 adds 13. Each game counts up to 300 points a day.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'Type a word and the grid lights up its path. **Enter** sends it, **Backspace** takes a letter off and **Escape** clears it.'},
              {label: 'Gamepad', value: 'This game has no gamepad controls yet.'},
            ]},
          ],
        },
      ],
    },

    'drop-four': {
      title: 'Drop Four',
      summary: 'Two players take turns dropping discs into a board. Four in a line wins.',
      quick: [
        'Two players take turns dropping a disc into a column. It falls to the lowest empty well.',
        'Four of your discs in a line wins: across, up and down, or diagonally.',
        'A full board with no line is a tie.',
        'Each turn has a clock. Run out of time twice in a row and you lose the match.',
        'Play solo against NotSoBot on Easy, Normal or Hard.',
        'A win adds 12 to your [game points](guide:game-points), a tie 6, a loss 3. Games against NotSoBot add none.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Drop Four is played in rooms in NotSoBot’s Discord Activity and on notsogames.com, like [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**.',
              'On the Games tab, pick **Drop Four**.',
              'Press **Play** on a room with one player waiting, use **Quick play**, make your own with **New room**, or press **Play solo** to play NotSoBot.',
              'Once two players are in the room, the host presses **Start game**. Anyone else who comes in watches.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Dropping discs',
          blocks: [
            {kind: 'text', text: 'On your turn, tap anywhere in a column (or click it) and your disc falls to the lowest empty well in it. With a mouse, your disc waits above the column you point at. On a keyboard, **Left** and **Right** move between columns and **Enter** drops.'},
            {kind: 'text', text: 'Your disc is shown on your name at the top: cream with a ring, or red-brown with a dot. Whose turn it is lights up there, with their clock under it.'},
            {kind: 'tip', text: '**Give up**, the flag at the top of the screen (on a phone, in the ⋮ menu; on a gamepad, **Start**), ends the match as a loss for you. It asks first, in a box with **Keep playing**.'},
          ],
        },
        {
          id: 'winning',
          title: 'Winning',
          blocks: [
            {kind: 'list', items: [
              'Four of your discs in a straight line wins: across, up and down, or diagonally. The board marks the line.',
              'When the board fills up with no line, it’s a tie.',
              'Running out of time twice in a row, leaving for more than 15 seconds, or giving up loses the match.',
            ]},
            {kind: 'text', text: 'In **Play again**, the player who lost moves first.'},
          ],
        },
        {
          id: 'clock',
          title: 'The turn clock',
          blocks: [
            {kind: 'text', text: 'Each turn has a clock, 30 seconds by default. When it runs out, a disc drops for you in the middle-most column that has room. That’s a warning: a second time in a row and you lose the match. Dropping a disc yourself clears it.'},
            {kind: 'text', text: 'A room can turn the clock off, but global rooms always play with one: with **None** set, they use 30 seconds.'},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes these, before a match starts or after one ends.'},
            {kind: 'facts', items: [
              {label: 'Board', value: '**7×6** (the default), **8×7** or **9×7** columns by rows.'},
              {label: 'Line', value: '**Four** in a row, or **Five** on the 9×7 board.'},
              {label: 'Turn clock', value: 'None, 15, 30 (the default) or 60 seconds.'},
              {label: 'NotSoBot', value: 'In **Play solo** only, instead of the turn clock: **Easy**, **Normal** (the default) or **Hard**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Playing NotSoBot',
          blocks: [
            {kind: 'text', text: '**Play solo** in the room list, with Drop Four picked, starts a match against NotSoBot right away. It runs in your browser: no room, no turn clock, and it keeps working on a slow connection.'},
            {kind: 'list', items: [
              '**Easy** looks a couple of moves ahead and sometimes plays at random. **Normal** always takes a win and blocks yours. **Hard** thinks much further ahead.',
              'Matches against NotSoBot don’t add to your game points, your win record or your Drop Four stats. Your wins against each level are counted on the device you play on.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, watching and points',
          blocks: [
            {kind: 'text', text: 'Rooms work the same as Flag Guesser’s: this server’s or global ones, a password or watch-only, the host and the creator, removing people and invites. See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for the details.'},
            {kind: 'list', items: [
              'A room has two seats. Everyone else watches the match live.',
              'When the match ends, a win adds **12** to your [game points](guide:game-points), a tie **6** and a loss **3**. A match that ends in fewer than 8 moves adds none, but still counts in your record. So does a match against a guest (someone playing without signing in): no points for either player, and the signed-in player’s record still counts it.',
              'If the room’s creator or a moderator removes a player mid-match, the other player wins, and nobody gets points for it. The removed player gets no record for it either. You can’t remove your own opponent: give up or close the room instead.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: '**Left** and **Right** move between columns, **Home** and **End** jump to the first and last, and **Enter** or **Space** drops your disc.'},
              {label: 'Gamepad', value: '**Start** is **Give up**, which asks first. Nothing else is on the gamepad yet.'},
            ]},
          ],
        },
      ],
    },
    'mancala': {
      title: 'Mancala',
      summary: 'Two players sow seeds around a board of pits. The most seeds in your store wins. Four rule sets: Relay (the default), Kalah, Oware and Mangala.',
      quick: [
        'On your turn, pick one of your six pits. Its seeds are sown one per pit, counter-clockwise round the board.',
        'Relay, the default: if your last seed lands on other seeds, that’s a pickup. You take them all and keep sowing.',
        'Relay and Kalah: your store counts as you sow. A last seed in your store means you go again; in an empty pit of yours, it captures the seeds across from it.',
        'Oware: stores only hold captures. A last seed that makes 2 or 3 on their row takes them, and the 2s and 3s just before it.',
        'Hold a pit to see where its seeds go and what the last one does, then let go to sow. The most seeds in your store at the end wins.',
        'Each turn has a clock. Run out of time twice in a row and you lose the match.',
        'Play solo against NotSoBot on Easy, Normal or Hard.',
        'A win adds 12 to your [game points](guide:game-points), a tie 6, a loss 3. Games against NotSoBot add none.',
      ],
      ruleSets: {
        relay: [
          'You each have a row of six small pits, and a store: the long pit at the end of your row. Whoever ends with the most seeds in their store wins.',
          'On your turn, pick one of your pits and sow its seeds: drop them one at a time into the next pits, counter-clockwise, into your store too but never theirs.',
          'If your last seed lands in a pit that already has seeds, on either row, that’s a pickup: you take every seed there and keep sowing from the next pit. Pickups can chain.',
          'Last seed in your store: you get an extra turn. In an empty pit of yours, across from seeds: you capture them all into your store. In an empty pit of theirs: your turn ends.',
          'When either row runs out of seeds, the seeds left on the other go to its own store, and the match ends.',
        ],
        kalah: [
          'You each have a row of six small pits, and a store: the long pit at the end of your row. Whoever ends with the most seeds in their store wins.',
          'On your turn, pick one of your pits and sow its seeds: drop them one at a time into the next pits, counter-clockwise, into your store too but never theirs.',
          'If your last seed lands in your store, you get an extra turn.',
          'If it lands in an empty pit of yours and the pit across has seeds, you capture: both go into your store.',
          'When either row runs out of seeds, the seeds left on the other go to its own store, and the match ends.',
        ],
        oware: [
          'You each have a row of six small pits, and a store at the end of it that only holds the seeds you capture. Whoever captures the most wins.',
          'On your turn, pick one of your pits and sow its seeds: drop them one at a time into the next pits, counter-clockwise, skipping both stores.',
          'If your last seed lands on their row and makes 2 or 3 there, you capture them, along with any 2s and 3s in the pits just before it on their row.',
          'Never leave them with nothing: a capture of their whole row takes nothing, and if their row is empty you have to sow into it.',
          'More than half of all the seeds wins at once. The match also ends when their empty row can’t be reached, or after 60 moves with no capture: each side then keeps the seeds on its own row.',
        ],
        mangala: [
          'You each have a row of six small pits, and a store: the long pit at the end of your row. Whoever ends with the most seeds in their store wins.',
          'On your turn, pick one of your pits. Put one seed back in that pit, then drop the rest one at a time into the next pits, counter-clockwise, into your store too but never theirs. A pit with one seed moves it to the next pit.',
          'Last seed in your store: you get an extra turn. On their row, making that pit’s count even: you take that pit into your store.',
          'Last seed in an empty pit of yours, across from seeds: both go into your store.',
          'When either row runs out, the player whose row is empty takes every seed left on the other row, and the match ends.',
        ],
      },
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Mancala is played in rooms in NotSoBot’s Discord Activity and on notsogames.com, like [Drop Four](guide:drop-four).'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**.',
              'On the Games tab, pick **Mancala**.',
              'Press **Play** on a room with one player waiting, use **Quick play**, make your own with **New room**, or press **Play solo** to play NotSoBot.',
              'Once two players are in the room, the host picks the rules and presses **Start game**. Anyone else who comes in watches.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Sowing',
          blocks: [
            {kind: 'text', text: 'The board has a row of six pits for each player and a store at each end. Your row is the one nearest you, and your store is at its end: on the right, or at the top when the board stands up on a phone.'},
            {kind: 'text', text: 'On your turn, pick one of your pits that has seeds. All of them are picked up and dropped one per pit, counter-clockwise: along your row, into your store, then along the other row. Every pit and store shows how many seeds it holds.'},
            {kind: 'text', text: 'Press and hold a pit to see the **sowing trail**: the path the seeds take, the pit where the last one lands, and a badge that counts Relay’s pickups and says when you go again or capture. Let go on the same pit to sow it, or slide off to change your mind. With a mouse, pointing at a pit shows it too. On a keyboard, the arrow keys move between your pits and **Enter** sows.'},
            {kind: 'tip', text: '**Give up**, the flag at the top of the screen (on a phone, in the ⋮ menu; on a gamepad, **Start**), ends the match as a loss for you. It asks first, in a box with **Keep playing**.'},
          ],
        },
        {
          id: 'relay',
          title: 'Relay',
          blocks: [
            {kind: 'text', text: 'Relay is the default. You sow into your own store, but skip the other player’s. When your last seed lands in a pit that already had seeds (on either row), that’s a **pickup**: you take them all and keep sowing from the next pit. One move can have several pickups, and the trail counts them.'},
            {kind: 'list', items: [
              'Ending in your store: you go again.',
              'Ending in an empty pit of yours, with seeds in the pit across from it: both go into your store.',
              'Ending in an empty pit of theirs: your turn is over.',
              'When either row is empty, every seed left goes to the store on its own side, and the match is over.',
            ]},
          ],
        },
        {
          id: 'kalah',
          title: 'Kalah',
          blocks: [
            {kind: 'list', items: [
              'You sow into your own store, but skip the other player’s.',
              'Last seed in your store: you go again.',
              'Last seed in an empty pit of yours, with seeds in the pit across from it: both go into your store.',
              'When either row is empty, every seed left goes to the store on its own side, and the match is over.',
            ]},
          ],
        },
        {
          id: 'oware',
          title: 'Oware',
          blocks: [
            {kind: 'list', items: [
              'Sowing skips both stores: they only hold what you capture. A pit with 12 or more seeds skips itself as it laps the board.',
              'If your last seed lands on the other row and makes 2 or 3, you take them. The pits just before it on their row go too, as long as each holds 2 or 3.',
              'A capture that would take every seed on their row takes nothing instead (the seeds stay where they were sown).',
              'If their row is empty, you have to sow a pit that reaches it. If none can, the match ends and you keep the seeds on your row.',
              'More than half of all the seeds wins at once. With no capture for 60 moves, each side keeps its own row and the match ends.',
              'There are no extra turns in Oware.',
            ]},
          ],
        },
        {
          id: 'mangala',
          title: 'Mangala',
          blocks: [
            {kind: 'text', text: 'Mangala is the Turkish game. You sow into your own store and skip the other player’s, as in Kalah, but the first seed always goes back into the pit you picked (a pit with one seed moves it on to the next pit instead).'},
            {kind: 'list', items: [
              'Ending in your store: you go again.',
              'Ending on their row and making that pit’s count even (2, 4, 6…): that pit goes into your store.',
              'Ending in an empty pit of yours, with seeds in the pit across from it: both go into your store.',
              'When either row is empty, the player whose row ran out takes every seed left on the other row, and the match is over. A full row is a risk near the end.',
            ]},
          ],
        },
        {
          id: 'winning',
          title: 'Winning',
          blocks: [
            {kind: 'list', items: [
              'When the match ends, the player with more seeds in their store wins, and the board says by how many. Equal stores are a tie.',
              'Running out of time twice in a row, leaving for more than 15 seconds, or giving up loses the match.',
            ]},
            {kind: 'text', text: 'In **Play again**, the player who lost moves first.'},
          ],
        },
        {
          id: 'clock',
          title: 'The turn clock',
          blocks: [
            {kind: 'text', text: 'Each turn has a clock, 30 seconds by default. When it runs out, a pit is sown for you: one that goes again if there is one, else the one that adds the most to your store. That’s a warning: a second time in a row and you lose the match. Sowing yourself clears it.'},
            {kind: 'text', text: 'A room can turn the clock off, but global rooms always play with one: with **None** set, they use 30 seconds.'},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes these, before a match starts or after one ends.'},
            {kind: 'facts', items: [
              {label: 'Rules', value: '**Relay** (the default), **Kalah**, **Oware** or **Mangala**.'},
              {label: 'Seeds per pit', value: '3, 4 (the default), 5 or 6 at the start.'},
              {label: 'Starting seeds', value: '**Even** (the default): every pit starts with the same number. **Random**: the same seeds spread unevenly, at least one a pit, and both rows get the same spread, so neither side starts ahead.'},
              {label: 'Sowing trail', value: '**Show** (the default) or **Hide**. Hidden, holding a pit shows nothing: you count for yourself.'},
              {label: 'Turn clock', value: 'None, 15, 30 (the default) or 60 seconds.'},
              {label: 'NotSoBot', value: 'In **Play solo** only, instead of the turn clock: **Easy**, **Normal** (the default) or **Hard**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Playing NotSoBot',
          blocks: [
            {kind: 'text', text: '**Play solo** in the room list, with Mancala picked, starts a match against NotSoBot right away, with any of the four rule sets. It runs in your browser: no room, no turn clock, and it keeps working on a slow connection.'},
            {kind: 'list', items: [
              '**Easy** looks a move or two ahead and sometimes plays at random. **Normal** plans a few moves ahead. **Hard** plans much further, extra turns included.',
              'Matches against NotSoBot don’t add to your game points, your win record or your Mancala stats. Your wins against each level, for each rule set, are saved to your account when you’re signed in.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, watching and points',
          blocks: [
            {kind: 'text', text: 'Rooms work the same as Flag Guesser’s: this server’s or global ones, a password or watch-only, the host and the creator, removing people and invites. See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for the details.'},
            {kind: 'list', items: [
              'A room has two seats. Everyone else watches the match live.',
              'When the match ends, a win adds **12** to your [game points](guide:game-points), a tie **6** and a loss **3**. A match that ends in fewer than 8 moves adds none, but still counts in your record. So does a match against a guest (someone playing without signing in): no points for either player, and the signed-in player’s record still counts it.',
              'If the room’s creator or a moderator removes a player mid-match, the other player wins, and nobody gets points for it. You can’t remove your own opponent: give up or close the room instead.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'The arrow keys move between your pits, **Home** and **End** jump to the first and last one you can sow, and **Enter** or **Space** sows.'},
              {label: 'Gamepad', value: 'The d-pad or left stick moves between your pits and **A** sows. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },
    'spill': {
      title: 'Spill',
      summary: 'Two to four players pick colours to flood the board from their corners. Most tiles wins.',
      quick: [
        'Everyone starts in a corner. On your turn, pick a colour: your whole area takes it and grabs every tile of that colour touching it.',
        'Nobody can pick a colour a player holds right now, yours included. Holding the colour someone needs blocks them.',
        'Every colour has its own mark (circle, triangle, square, diamond, star, plus), so the board reads by shape too.',
        'The match ends once nobody can catch the leader. Most tiles wins.',
        'Two to four seats. The host can fill free ones with NotSoBots, or play solo against one to three.',
        'With two players a win adds 12 to your [game points](guide:game-points), a tie 6, a loss 3. With three or four, 12 for first down to 3 for last.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Spill is played in rooms in NotSoBot’s Discord Activity and on notsogames.com, like [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**.',
              'On the Games tab, pick **Spill**.',
              'Press **Play** on a room with players waiting, use **Quick play**, make your own with **New room**, or press **Play solo** to play NotSoBot.',
              'With two to four seats filled, the host presses **Start game**: people, or people and [NotSoBots](guide:spill#bots). Everyone in the room then gets a seat; anyone who comes in after watches.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Picking colours',
          blocks: [
            {kind: 'text', text: 'Each seat starts on one tile in a corner of the board (on the diamond board, on its four tips). On your turn, tap one of the six colours under the board. Your whole area changes to it, and every tile of that colour touching your area joins it.'},
            {kind: 'text', text: 'Each colour button says how many tiles it would take. Point at one (or press and hold it) and those tiles lift on the board before you choose.'},
            {kind: 'tip', text: 'Your area is outlined in your seat’s colour, with your seat’s number on your starting corner. The number is on your name at the top too, since your area’s colour changes every turn.'},
          ],
        },
        {
          id: 'colours',
          title: 'Taken colours',
          blocks: [
            {kind: 'list', items: [
              'You can’t pick your own colour or any colour another player holds right now. Taken colours show who holds them.',
              'That’s the blocking part: if the player next to you needs a colour, holding it keeps it from them.',
              'Every colour has a mark, so you can play by shape: a circle, a triangle, a square, a diamond, a star and a plus.',
            ]},
          ],
        },
        {
          id: 'winning',
          title: 'Winning',
          blocks: [
            {kind: 'list', items: [
              'The match ends when the leader holds more tiles than anyone else could still reach, or when nothing is left to take. Most tiles wins; the others are placed by their tiles.',
              'Running out of time twice in a row, leaving for more than 15 seconds, or giving up puts you out. With two players that loses the match. With three or four, an **Easy** NotSoBot takes over your seat and plays your area on for the others ([NotSoBot seats](guide:spill#bots)). You still count as out: the first player out places last.',
              'The last player still in wins.',
            ]},
            {kind: 'text', text: 'In **Play again**, the player who placed last moves first.'},
          ],
        },
        {
          id: 'clock',
          title: 'The turn clock',
          blocks: [
            {kind: 'text', text: 'Each turn has a clock, 30 seconds by default. When it runs out, the colour that takes the most tiles is picked for you. That’s a warning: a second time in a row and you’re out. Picking a colour yourself clears it.'},
            {kind: 'text', text: 'A room can turn the clock off, but global rooms always play with one: with **None** set, they use 30 seconds. A player whose area is walled in, with nothing left it could ever take, is skipped.'},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes these, before a match starts or after one ends.'},
            {kind: 'facts', items: [
              {label: 'Board', value: '**6×6**, **8×8** (the default) or **10×10**.'},
              {label: 'Shape', value: '**Square** (the default), **Diamond** (the corners cut off) or **Holes** (gaps in the board, the same from every corner).'},
              {label: 'Turn clock', value: 'None, 15, 30 (the default) or 60 seconds.'},
              {label: 'NotSoBots', value: 'In **Play solo**, instead of the turn clock: one to three, on **Easy**, **Normal** (the default) or **Hard**. In a room, the host adds them in the lobby ([NotSoBot seats](guide:spill#bots)).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Playing NotSoBot',
          blocks: [
            {kind: 'text', text: '**Play solo** in the room list, with Spill picked, starts a match against one to three NotSoBots right away. It runs in your browser: no room and no turn clock.'},
            {kind: 'list', items: [
              '**Easy** grabs what looks big and often misses the best colour. **Normal** always takes the colour that grabs the most. **Hard** looks a few moves ahead and holds the colours you want.',
              'Matches against NotSoBot don’t add to your game points, your win record or your Spill stats. Your wins at each table size and level are saved to your account when you’re signed in.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'NotSoBot seats in rooms',
          blocks: [
            {kind: 'text', text: 'A room’s free seats can be filled with NotSoBots, so three friends can play a four-seat match, or one player can start without waiting. In the lobby, the host picks **Easy** or **Normal** and presses **Add NotSoBot**. The button on a NotSoBot’s row takes it out again.'},
            {kind: 'list', items: [
              'Room NotSoBots play on the server, in the room, where everyone sees them. Each takes its turn in under a second, has no turn clock and never goes out.',
              'Someone joining a lobby with every seat taken takes the newest NotSoBot’s place. Nobody joins during a match.',
              'NotSoBots never score: no points, no record and no stats. Players are placed against each other only, so two people with two NotSoBots play for a two-player match’s points (**12**, **6** or **3**). On your own with NotSoBots, the match adds no points and counts as a solo game in your record.',
              'Room NotSoBots play **Easy** or **Normal**. **Hard** is only in **Play solo**, in your browser.',
              'When someone goes out mid-match (leaves, runs out of time twice, gives up or is removed) and the match goes on, an **Easy** NotSoBot takes over their seat and keeps playing their area, so their colour doesn’t stay taken for the rest of the match. Their seat shows NotSoBot, playing for them. They still count as out, placed and scored exactly as before, and the NotSoBot never scores.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, watching and points',
          blocks: [
            {kind: 'text', text: 'Rooms work the same as Flag Guesser’s: this server’s or global ones, a password or watch-only, the host and the creator, removing people and invites. See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for the details.'},
            {kind: 'list', items: [
              'A room has up to four seats. Everyone else watches the match live.',
              'With two players, a win adds **12** to your [game points](guide:game-points), a tie **6** and a loss **3**. With three, **12**, **8** and **3** by place; with four, **12**, **9**, **6** and **3**. Players tied for a place share the better one, and a match where everyone ties gives **6** each. A match that ends in fewer than 8 moves adds none, but still counts in your record. So does a match with a guest in any seat (someone playing without signing in): nobody gets points, and the signed-in players’ records still count it.',
              'If the room’s creator or a moderator removes a player mid-match, that player is out, and nobody gets points for the match. You can’t remove a player you’re playing against: give up or close the room instead.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: '**Left** and **Right** walk the colours, **Home** and **End** jump to the first and last, and **Enter** or **Space** picks one.'},
              {label: 'Gamepad', value: 'The d-pad or left stick walks the colours and **A** picks one. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },
    'durak': {
      title: 'Durak',
      summary: 'Two to six players attack and defend with cards. Get rid of yours; the last one holding cards is the fool.',
      quick: [
        'One suit is trump: its card lies across the stock. Everyone holds six cards and draws back up to six after each bout.',
        'The attacker plays a card at the next player. The defender beats it with a higher card of the same suit, or with any trump.',
        'Others can throw in more cards of a rank already on the table. The defender beats every one, or takes them all into their hand.',
        'Lift a card to see what it can do: the cards it beats light up. Tap one of them, or tap the lifted card again when there’s only one.',
        'Once the stock is empty, players with no cards left are out safe. The last one still holding cards is the fool and wears the cap.',
        'Two to six seats. The host can fill free ones with NotSoBots, or play solo against one to five.',
        'Not being the fool scores: 12 [game points](guide:game-points) for going out first, down to 3 for the fool.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Durak is played in rooms in NotSoBot’s Discord Activity and on notsogames.com, like [Spill](guide:spill).'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**.',
              'On the Games tab, pick **Durak**.',
              'Press **Play** on a room with players waiting, use **Quick play**, make your own with **New room**, or press **Play solo** to play NotSoBots.',
              'With two to six seats filled, the host presses **Start game**: people, or people and [NotSoBots](guide:durak#bots). Everyone in the room then gets a seat; anyone who comes in after watches.',
            ]},
            {kind: 'text', text: 'The deck has 36 cards, sixes up to aces. Everyone gets six, and the next card is turned face up across the stock: its suit is **trump** for the whole match. It’s the last card drawn. The player with the lowest trump attacks first.'},
          ],
        },
        {
          id: 'playing',
          title: 'Attacking and defending',
          blocks: [
            {kind: 'text', text: 'Each bout has an attacker and a defender, the next player round the table. The attacker plays any card face up. The defender has to beat it, or take it.'},
            {kind: 'list', items: [
              'Your opponents sit along the top, each with how many cards they hold and their part in the bout in words: **Attacking**, **Defending**, **Throwing in**, **Taking** or **Out safe**. The one the table is waiting on is lit, with their clock under them.',
              'The bout sits in the middle of the table, each attack card with the card that beat it laid over it, up to six pairs.',
              'Your hand is the row of cards at the bottom. Only the cards you can play right now stand up; the rest dim and sit lower.',
            ]},
          ],
        },
        {
          id: 'beating',
          title: 'Beating a card',
          blocks: [
            {kind: 'list', items: [
              'Ranks run from 6, the lowest, through 7, 8, 9, 10, Jack, Queen and King up to Ace, the highest. Trumps beat everything else.',
              'A card beats a lower card of the same suit: a nine of hearts beats a seven of hearts.',
              'A trump beats any card that isn’t a trump. A trump only beats a lower trump.',
              'Trump cards in your hand carry a small amber tab on their corner suit.',
            ]},
            {kind: 'steps', items: [
              'Tap a card in your hand to lift it. Every attack card it beats is outlined in your colour.',
              'Tap the attack card you want to beat. If your card beats only one, tapping your lifted card again plays it there.',
              'You can also drag a card onto the attack card.',
            ]},
            {kind: 'tip', text: 'With a keyboard: Tab to your hand, the arrow keys move along it, Enter lifts a card and Enter again plays it. When it beats more than one, the second Enter moves to the ringed cards. **T** takes and **D** is Done.'},
            {kind: 'text', text: 'If you can’t or don’t want to beat everything, press **Take**. Every card on the table goes into your hand once the others have had their chance to pile on more, and you miss your turn to attack.'},
          ],
        },
        {
          id: 'throwing',
          title: 'Throwing in',
          blocks: [
            {kind: 'text', text: 'While a bout is open, other players can throw in more cards, as long as each one’s rank is already on the table (an attack card or a card that beat one). The defender has to beat those too.'},
            {kind: 'list', items: [
              'A bout holds at most six attack cards, and never more than the defender held when it began. The very first bout of a match holds at most five.',
              'When every card is beaten, a window of about 10 seconds opens and a thin line drains under the buttons. Throw in, or press **Done** if you have nothing to add; your seat then reads **Passed**. When nothing in your hand fits, Done is pressed for you after a moment: turn off **Skip throw-ins I can’t make** in the Activity’s settings to press it yourself. Each card played starts the window again. When everyone is done or the line runs out, the bout is beaten off: its cards are out of play, and the defender attacks next.',
              'When the defender takes, the same window lets everyone pile on more cards of those ranks before they go into the defender’s hand. The player after the defender attacks next.',
              'With **Who throws in** set to **Neighbours only**, only the attacker and the player after the defender can throw in.',
            ]},
            {kind: 'text', text: 'After each bout everyone draws back up to six from the stock: the attacker first, then the others who threw in, the defender last.'},
          ],
        },
        {
          id: 'transfer',
          title: 'Sending it on',
          blocks: [
            {kind: 'text', text: 'With **Send it on** turned on, a defender who hasn’t beaten anything yet can add a card of the same rank as the attack cards instead. The attack moves on to the next player, who now defends against all of them. They can send it on again the same way.'},
            {kind: 'list', items: [
              'Lift a card of that rank and press **Send it on**, or tap the dashed space after the last pair.',
              'You can only send it on if the next player holds at least as many cards as the attack will have.',
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Going out and the fool',
          blocks: [
            {kind: 'list', items: [
              'Once the stock is empty, a player with no cards left is **out safe**. Players go out in order: the first one out is marked **Out first**, then second, third and so on, and the final places list everyone by place.',
              'The match ends when at most one player still holds cards. That player is the **fool**: their last cards turn face up and the paper cap drops onto their seat.',
              'If the last players run out of cards on the same play, nobody is the fool: it’s a draw.',
              'The fool keeps wearing the cap into the next match. In **Play again** the fool defends first: the player before them attacks.',
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'The turn clock',
          blocks: [
            {kind: 'text', text: 'The attacker’s lead and the defender’s answer each have a clock, 30 seconds by default. When the attacker’s runs out, their lowest card that isn’t a trump is played for them; when the defender’s runs out, they take. A second time in a row puts you out. Throw-in windows have their own short line and never put anyone out.'},
            {kind: 'text', text: 'A room can turn the clock off, but global rooms always play with one: with **None** set, they use 30 seconds.'},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes these, before a match starts or after one ends.'},
            {kind: 'facts', items: [
              {label: 'Send it on', value: '**Off** (the default) or **On** ([sending it on](guide:durak#transfer)).'},
              {label: 'Who throws in', value: '**Everyone** (the default) or **Neighbours only**: the attacker and the player after the defender.'},
              {label: 'Turn clock', value: 'None, 15, 30 (the default) or 60 seconds.'},
              {label: 'NotSoBots', value: 'In **Play solo**, instead of the turn clock: one to five, on **Easy**, **Normal** (the default) or **Hard**. In a room, the host adds them in the lobby ([NotSoBot seats](guide:durak#bots)).'},
            ]},
            {kind: 'tip', text: 'Prefer every suit in its own colour? Turn on **Four-colour suits** in the Activity’s settings: diamonds turn blue and clubs green. Every suit keeps its shape either way.'},
          ],
        },
        {
          id: 'solo',
          title: 'Playing NotSoBot',
          blocks: [
            {kind: 'text', text: '**Play solo** in the room list, with Durak picked, starts a match against one to five NotSoBots right away. It runs in your browser: no room and no turn clock.'},
            {kind: 'list', items: [
              '**Easy** plays low cards and sometimes takes when it didn’t need to. **Normal** beats with the cheapest card, saves its trumps and throws in low cards. **Hard** also counts the cards that are gone and looks ahead once the stock runs out.',
              'Once you’re out safe, the NotSoBots play on until one of them is the fool. If you give up, a NotSoBot plays your hand to the end, shown as **NotSoBot (your hand)**. **Skip to the end** plays the rest at once.',
              'A match you leave unfinished is kept on this device. Open **Play solo** with the same settings and press **Continue your match** to pick it up, or **New match** to deal again.',
              'Matches against NotSoBot don’t add to your game points, your record or your Durak stats. Every match you’re not the fool and didn’t give up counts as a win, saved per table size and level to your account when you’re signed in.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'NotSoBot seats in rooms',
          blocks: [
            {kind: 'text', text: 'A room’s free seats can be filled with NotSoBots. In the lobby, the host picks **Easy** or **Normal** and presses **Add NotSoBot**; the button on a NotSoBot’s row takes it out again.'},
            {kind: 'list', items: [
              'Room NotSoBots play on the server. They act in under a second, throw in during windows like anyone, have no clock and never go out.',
              'Someone joining a lobby with every seat taken takes the newest NotSoBot’s place. Nobody joins during a match.',
              'NotSoBots never score. Players are placed against each other only; on your own with NotSoBots, the match adds no points and counts as a solo game in your record.',
              'When someone goes out mid-match and the match goes on, an **Easy** NotSoBot plays their hand on, shown with their name: **NotSoBot (mochi’s hand)**. They still count as out.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, watching and points',
          blocks: [
            {kind: 'text', text: 'Rooms work the same as Flag Guesser’s: this server’s or global ones, a password or watch-only, the host and the creator, removing people and invites. See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for the details.'},
            {kind: 'list', items: [
              'A room has up to six seats. Everyone else watches the match live, without seeing anyone’s hand.',
              'With two players, not being the fool adds **12** to your [game points](guide:game-points) and the fool gets **3**; a draw gives **6** each. With three or more, places run from **12** for going out first down to **3** for the fool. A match that ends in fewer than 8 moves adds none, but still counts in your record.',
              'Your Durak record counts your places, the times you were the fool, went out first, beat off a bout as the defender and sent it on, and your longest run of matches without the cap.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: '**Tab** reaches your hand and the arrow keys walk it. **Enter** or **Space** lifts a card and a second press plays it; when it beats more than one card, that press moves to the ringed cards. **Escape** puts a lifted card back. **T** takes and **D** is Done.'},
              {label: 'Gamepad', value: '**Start** is **Give up**, which asks first. Nothing else is on the gamepad yet.'},
            ]},
          ],
        },
      ],
    },
    'crazy-eights': {
      title: 'Crazy Eights',
      summary: 'Two to six players, or two teams, race to get rid of their cards. Match the colour or the card on top; a Crazy 8 changes the colour.',
      quick: [
        'Match the top card of the discard by its colour, or by its number or action. The cards that fit stand up in your hand.',
        'A **Crazy 8** fits on anything: play it and name the colour the next player has to match. The **Crazy 8 +4** does the same, and the next player draws four.',
        'Nothing fits? Draw. By default you draw until a card fits, then play it or pass.',
        '**Skip** skips the next player, **Turn around** turns play the other way and **Draw two** makes the next player draw two. With stacking, they can pass the cards on with a +2 or a +4 of their own.',
        'Playing down to one card, turn on **Last card**. Forget it and anyone can press **Catch!** within three seconds: you draw two.',
        'The first one out wins. Two to six seats, and teams with four or six. The host can fill free seats with NotSoBots, or play solo against one to five.',
        'Places score [game points](guide:game-points): 12 for first place, down to 3 for the last.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Crazy Eights is played in rooms in NotSoBot’s Discord Activity and on notsogames.com, like [Durak](guide:durak).'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**.',
              'On the Games tab, pick **Crazy Eights**.',
              'Press **Play** on a room with players waiting, use **Quick play**, make your own with **New room**, or press **Play solo** to play NotSoBots.',
              'With two to six seats filled, the host presses **Start game**: people, or people and [NotSoBots](guide:crazy-eights#bots). Everyone in the room then gets a seat; anyone who comes in after watches.',
            ]},
            {kind: 'text', text: 'It’s played with its own deck of 104 cards in four colours, each with its own shape so you never need to tell the colours apart: **red** has a circle, **yellow** a triangle, **blue** a diamond and **green** a square.'},
            {kind: 'facts', items: [
              {label: 'Numbers', value: '1 to 9 in every colour, two of each.'},
              {label: 'Actions', value: '**Skip**, **Turn around** and **Draw two** (marked +2) in every colour, two of each.'},
              {label: 'Wilds', value: 'Four **Crazy 8s** and four **Crazy 8 +4s**, with no colour of their own.'},
            ]},
            {kind: 'text', text: 'Everyone gets seven cards. The next coloured card is turned face up to start the discard (a wild turned up goes back under the stock), and the rest is the stock. An action card turned up at the start does nothing: its colour is the one to match.'},
          ],
        },
        {
          id: 'playing',
          title: 'Your turn',
          blocks: [
            {kind: 'text', text: 'On your turn, play one card that matches the top of the discard: the same colour, or the same number or action. A red 7 fits on any red card or any 7; a blue Skip fits on any blue card or any Skip.'},
            {kind: 'list', items: [
              'Your opponents sit along the top with how many cards they hold. The one the table is waiting on is lit, with their clock under them.',
              'In the middle of the table is the stock on the left and the discard’s last few cards fanned out, the top one whole. Beside it, a round well shows the colour to match: its shape on its colour, with its name.',
              'A ring around the discard shows which way play goes. When it’s turned around, its arrows point the other way.',
              'Your hand is the row of cards at the bottom, sorted by colour. Only the cards that fit stand up; the rest dim and sit lower.',
            ]},
            {kind: 'steps', items: [
              'Tap a card to lift it.',
              'Tap it again to play it. You can also drag it onto the discard.',
            ]},
            {kind: 'tip', text: 'With a keyboard: Tab to your hand, the arrow keys move along it, Enter lifts a card and Enter again plays it. **D** draws, **P** passes, **L** is Last card and **C** catches. A gamepad works too: the d-pad or stick moves, **A** presses, **B** goes back, and up and down move between your hand and the buttons. **Start** is **Give up**, which asks first.'},
          ],
        },
        {
          id: 'eights',
          title: 'Crazy 8s, the wilds',
          blocks: [
            {kind: 'text', text: 'The wilds have no colour, and fit on anything at any time (under a draw, only a +4 can [stack](guide:crazy-eights#actions)).'},
            {kind: 'facts', items: [
              {label: 'Crazy 8', value: 'Play it and name the colour the next player has to match.'},
              {label: 'Crazy 8 +4', value: 'Name a colour too, and the next player draws four and misses their turn. You can play it whenever you like, even holding the colour on top.'},
            ]},
            {kind: 'text', text: 'When you play one, four big colour keys open over the table, each with its shape and name: pick the colour. Press **1** to **4**, or use the arrow keys and Enter; **Back** (or Escape) puts the card back in your hand.'},
            {kind: 'text', text: 'The well beside the discard then shows the colour you named, ringed so nobody misses it, and your seat says which colour you named.'},
          ],
        },
        {
          id: 'drawing',
          title: 'Drawing',
          blocks: [
            {kind: 'text', text: 'If nothing fits, or you’d rather keep your cards, press **Draw** or tap the stock.'},
            {kind: 'list', items: [
              'With **Drawing** set to **Until one fits** (the default), you keep drawing until you get a card that fits. With **Draw one**, you draw a single card.',
              'Only the last card you drew can be played after a draw: it stands up, marked as just drawn. Play it, or press **Pass** to keep it and end your turn.',
              'When the stock runs out, the discard (all but its top card) is shuffled into a new stock. If there’s nothing left to draw at all, **Pass** is your move.',
            ]},
          ],
        },
        {
          id: 'actions',
          title: 'Action cards and stacking',
          blocks: [
            {kind: 'text', text: 'The action cards do more than match. Each has its own mark in the middle and in its corner:'},
            {kind: 'facts', items: [
              {label: 'Skip', value: 'The next player misses their turn. With two players, you play again.'},
              {label: 'Turn around', value: 'Play goes the other way round the table. With two players, you play again.'},
              {label: 'Draw two (+2)', value: 'The next player draws two and misses their turn.'},
            ]},
            {kind: 'text', text: 'Cards owed show on the discard as a count, **+2**, **+6** and so on, with which card can still stack on it.'},
            {kind: 'list', items: [
              'With **Stacking** on (the default), the player who owes can pass the total on: a +2 on a +2, or a Crazy 8 +4 on either. The next player then owes it all, and can stack again.',
              'A +2 never goes on a +4: once a +4 is on top, only another +4 stacks.',
              'Otherwise, or with **Stacking** off, the only move is **Draw**, which takes all the cards owed and ends your turn.',
            ]},
          ],
        },
        {
          id: 'last-card',
          title: 'Last card and Catch!',
          blocks: [
            {kind: 'text', text: 'With **Last card** on (the default), you have to say it whenever a play leaves you with one card.'},
            {kind: 'list', items: [
              'When you hold two cards on your turn, a **Last card** switch sits over your hand. Turn it on before you play.',
              'Forget, and a **Catch!** button pops up on your seat for everyone else for three seconds. The first one to press it makes you draw two.',
              'Quick enough? Press **Last card!** yourself while the button is up, and you’re safe.',
              'With team play, your partners can’t catch you.',
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Going out and places',
          blocks: [
            {kind: 'list', items: [
              'The first player to play their last card wins the hand. The last card can be anything, a wild or an action card too; its effect doesn’t matter any more (a wild still names a colour).',
              'Everyone else places by the points left in their hand: a number is its value, a Skip, Turn around or Draw two 20, and a Crazy 8 or Crazy 8 +4 50. Fewer is better, and the same points share a place.',
              'If nobody can play and there’s nothing left to draw, the hand is blocked and the fewest points wins.',
              'At the end, everyone’s cards left turn face up with their points.',
            ]},
          ],
        },
        {
          id: 'race',
          title: 'Race to 100',
          blocks: [
            {kind: 'text', text: 'With **Match** set to **Race**, hands repeat. After each one, everyone but the winner adds the points left in their hand to their total, and the table shows the hand for a few seconds before the next deal. Each player’s total is on their seat.'},
            {kind: 'text', text: 'Once someone’s total reaches **100** (or **200**), the match ends: the lowest total wins, and the others place by theirs.'},
          ],
        },
        {
          id: 'teams',
          title: 'Team play',
          blocks: [
            {kind: 'text', text: 'With **Teams** on and four or six players, it’s two against two or three against three. Partners sit every other seat, so a Skip or a +2 always lands on the other team first.'},
            {kind: 'list', items: [
              'Each team has a colour and a mark: the **Star team** (cyan) and the **Moon team** (purple), never one of the deck’s colour shapes. Every seat is tinted in its team’s colour with its mark over the top, your partners’ seats say **Partner**, and your own seat shows your team.',
              'A line under the table names both teams: your team first, then **vs** and the other team (with three a side on a phone: **You + 2 partners vs 3 opponents**).',
              'Your team wins the hand the moment any of you goes out. Hands stay hidden from partners too.',
              'In a race, a team’s points are added together.',
              'The winning team shares first place and the other team second, so points score as in a two-player match.',
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'The turn clock',
          blocks: [
            {kind: 'text', text: 'Each turn has a clock, 30 seconds by default. When it runs out, you draw (when cards are owed, all of them); after a draw, you pass. It never plays a card for you. A second time in a row puts you out, and NotSoBot plays your hand on.'},
            {kind: 'text', text: 'A room can turn the clock off, but global rooms always play with one: with **None** set, they use 30 seconds.'},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes these, before a match starts or after one ends.'},
            {kind: 'facts', items: [
              {label: 'Drawing', value: '**Until one fits** (the default) or **Draw one** ([drawing](guide:crazy-eights#drawing)).'},
              {label: 'Stacking', value: '**On** (the default) or **Off**: a +2 or a +4 is always drawn ([stacking](guide:crazy-eights#actions)).'},
              {label: 'Last card', value: '**On** (the default) or **Off**: nobody has to say anything.'},
              {label: 'Teams', value: '**Off** (the default) or **On**, with four or six players ([team play](guide:crazy-eights#teams)).'},
              {label: 'Match', value: '**One hand** (the default) or **Race**, to **100** or **200** points ([race](guide:crazy-eights#race)).'},
              {label: 'Turn clock', value: 'None, 15, 30 (the default) or 60 seconds.'},
              {label: 'NotSoBots', value: 'In **Play solo**, instead of the turn clock: one to five, on **Easy**, **Normal** (the default) or **Hard**. In a room, the host adds them in the lobby ([NotSoBot seats](guide:crazy-eights#bots)).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Playing NotSoBot',
          blocks: [
            {kind: 'text', text: '**Play solo** in the room list, with Crazy Eights picked, starts a match against one to five NotSoBots right away, with any of the house rules. It runs in your browser: no room and no turn clock.'},
            {kind: 'list', items: [
              '**Easy** plays any card that fits, sometimes draws when it didn’t need to and forgets Last card now and then. **Normal** keeps its biggest colour going, saves its Crazy 8s and aims Skips, +2s and +4s at whoever is closest to going out. **Hard** also counts the cards gone, names a colour the next player drew on and keeps a +2 or a +4 back to stack.',
              'With three or five NotSoBots, turn on **Teams** to play with the NotSoBots two and four seats along as your partners.',
              'NotSoBots catch a forgotten Last card: Easy only sometimes and slowly, Normal and Hard every time and fast. They always say it themselves on Normal and Hard; on Easy you can catch them.',
              'A match you leave unfinished is kept on this device. Open **Play solo** with the same settings and press **Continue your match** to pick it up, or **New match** to deal again. **Give up** ends the match.',
              'Matches against NotSoBot don’t add to your game points, your record or your Crazy Eights stats. Every match you or your team finish first in counts as a win, saved per table size and level to your account when you’re signed in.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'NotSoBot seats in rooms',
          blocks: [
            {kind: 'text', text: 'A room’s free seats can be filled with NotSoBots. In the lobby, the host picks **Easy** or **Normal** and presses **Add NotSoBot**; the button on a NotSoBot’s row takes it out again.'},
            {kind: 'list', items: [
              'Room NotSoBots play on the server. They play in under a second, have no clock, never go out, and catch a forgotten Last card like anyone.',
              'Someone joining a lobby with every seat taken takes the newest NotSoBot’s place. Nobody joins during a match.',
              'NotSoBots never score. On your own with NotSoBots, or with only NotSoBots on the other team, the match adds no points and counts as a solo game in your record.',
              'When someone goes out mid-match and the match goes on, an **Easy** NotSoBot plays their hand on, shown with their name: **NotSoBot (mochi’s hand)**. They still count as out.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, watching and points',
          blocks: [
            {kind: 'text', text: 'Rooms work the same as Flag Guesser’s: this server’s or global ones, a password or watch-only, the host and the creator, removing people and invites. See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for the details.'},
            {kind: 'list', items: [
              'A room has up to six seats. Everyone else watches the match live, without seeing anyone’s hand.',
              'With two players or teams, first place adds **12** to your [game points](guide:game-points) and second **3**. With three or more, places run from **12** for first down to **3** for the last. A match that ends in fewer than 8 moves adds none, but still counts in your record.',
              'Your Crazy Eights record counts your places, the hands you won, the Crazy 8s and +4s you played, the cards your +2s, +4s and catches made others draw, your Last card catches, your team wins and the times a partner went out for you.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: '**Tab** reaches your hand and the arrow keys walk it. **Enter** or **Space** lifts a card and a second press plays it; **Escape** puts it back. **D** draws, **P** passes, **L** is Last card and **C** catches. To pick a colour, press **1** to **4**, or use the arrow keys and Enter.'},
              {label: 'Gamepad', value: 'The d-pad or left stick moves, **A** presses and **B** goes back. Up and down move between your hand and the buttons. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },
    'dominoes': {
      title: 'Dominoes',
      summary: 'Two to four players, or two against two, lay a line of tiles. Match an open end, draw or pass when nothing fits, and be the first out.',
      quick: [
        'Match an open end of the line: a tile fits when one of its halves shows the same pips as that end. The tiles that fit stand up in your hand.',
        'Tap a tile to lift it, then tap it again to play it. If it fits both ends, tap the lit end you want.',
        'Nothing fits? **Draw** from the boneyard until something does. In **Block** there’s no drawing: you **Pass**.',
        'In **All Fives**, a play that makes the open ends add up to 5, 10, 15 or more scores it.',
        'The first one out wins the hand and scores the pips left in the other hands. If nobody can play, the fewest pips wins.',
        'Two to four seats, and two against two with four. The host can fill free seats with NotSoBots, or play solo against one to three.',
        'Places score [game points](guide:game-points): 12 for first place, down to 3 for the last.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Dominoes is played in rooms in NotSoBot’s Discord Activity and on notsogames.com, like [Crazy Eights](guide:crazy-eights).'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**.',
              'On the Games tab, pick **Dominoes**.',
              'Press **Play** on a room with players waiting, use **Quick play**, make your own with **New room**, or press **Play solo** to play NotSoBots.',
              'With two to four seats filled, the host presses **Start game**: people, or people and [NotSoBots](guide:dominoes#bots). Everyone in the room then gets a seat; anyone who comes in after watches.',
            ]},
            {kind: 'text', text: 'It’s played with a double-six set: 28 tiles, each with two halves showing blank to six pips. With two players everyone gets seven tiles, with three or four five each (seven each in **Block**). The rest stay face down in the boneyard.'},
          ],
        },
        {
          id: 'playing',
          title: 'Your turn',
          blocks: [
            {kind: 'text', text: 'The first hand starts with the highest double: whoever holds it has to lead it (with no doubles anywhere, the heaviest tile leads). After that, the line has two open ends, and on your turn you add one tile to either of them.'},
            {kind: 'list', items: [
              'Your opponents sit along the top with how many tiles they hold. The one the table is waiting on is lit, with their clock under them.',
              'The line runs across the middle of the table, bending at its edges, and shrinks to fit as it grows so you always see all of it. Doubles lie across it.',
              'Each open end has a well cut into the table showing the pips it needs, as dots and as a number. The last tile played is ringed in its player’s colour.',
              'Your hand is the row of tiles at the bottom. Only the tiles that fit stand up; the rest dim and sit lower.',
            ]},
            {kind: 'steps', items: [
              'Tap a tile to lift it.',
              'Tap it again to play it, or tap the lit end of the line it goes on.',
            ]},
            {kind: 'tip', text: 'With a keyboard: Tab to your hand, the arrow keys move along it, Enter or Space lifts a tile and Enter again plays it. Escape puts a lifted tile back, **D** draws and **P** passes. A gamepad works too: the d-pad or stick moves, **A** presses, **B** goes back, and up and down move between your hand and the buttons. **Start** is **Give up**, which asks first.'},
          ],
        },
        {
          id: 'ends',
          title: 'Both ends',
          blocks: [
            {kind: 'text', text: 'Some tiles fit both ends. When you lift one, both wells light up with an arrow on them, and **Left** and **Right** buttons appear above your hand with the pips each end needs. Tap the end you want, or press its button (the arrow keys and Enter work on them too).'},
            {kind: 'text', text: 'If both ends show the same pips, it doesn’t matter which one you pick: tapping the tile again plays it on the left.'},
          ],
        },
        {
          id: 'drawing',
          title: 'Drawing and passing',
          blocks: [
            {kind: 'list', items: [
              'In **Draw** (the default) and **All Fives**, if nothing fits press **Draw** or tap the boneyard. You draw one tile at a time until something fits; your turn and your clock stay with you. Tiles you just drew are marked in your hand.',
              'In **Block** there’s no boneyard to draw from. If nothing fits, you press **Pass**.',
              'Once the boneyard is empty, **Pass** is the move in every game.',
              'A player who passed shows **Passed** on their seat until they play again, so everyone knows which pips they’re missing.',
            ]},
          ],
        },
        {
          id: 'fives',
          title: 'All Fives',
          blocks: [
            {kind: 'text', text: 'In **All Fives**, every play is a chance to score: add up the pips on the two open ends, and if the total is 5, 10, 15 or any other multiple of 5, it’s yours. A double on an end counts both its halves, and the first tile counts whole on its own.'},
            {kind: 'list', items: [
              'The table shows the open ends’ total beside the boneyard, so you can see what the next play needs.',
              'A scoring play shows its points rising off the end it went on, and on the player’s seat.',
              'At the end of each hand the winner also scores the pips left in the other hands, rounded to the nearest 5.',
              'All Fives is always a race, to **100** or **150**. A scoring play that reaches the target ends the match at once.',
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Going out and places',
          blocks: [
            {kind: 'list', items: [
              'The first player to play their last tile wins the hand.',
              'If nobody can play and there’s nothing left to draw, the hand is blocked: the player holding the fewest pips wins it. If the fewest pips are shared, the hand is drawn and nobody scores.',
              'The winner scores the pips left in every other hand (a partner’s don’t count).',
              'In **One hand**, everyone else places by the pips left in their hand: fewer is better, and the same pips share a place.',
              'At the end, every hand turns face up with its pips.',
            ]},
          ],
        },
        {
          id: 'race',
          title: 'Races',
          blocks: [
            {kind: 'text', text: 'With **Match** set to **To 100** or **To 150**, hands repeat. After each one the table shows every hand face up, the pips left, what the winner scored and everyone’s total for a few seconds, then deals again. Each player’s score is on their seat.'},
            {kind: 'text', text: 'The winner of a hand leads the next one with any tile. After a drawn hand, the next player along leads. The first to reach the target wins the match, and the others place by their totals.'},
          ],
        },
        {
          id: 'teams',
          title: 'Team play',
          blocks: [
            {kind: 'text', text: 'With **Teams** on and four players, it’s two against two. Partners sit across from each other, so turns go back and forth between the teams.'},
            {kind: 'list', items: [
              'Each team has a colour and a mark: the **Circle team** and the **Triangle team**. The mark sits on every seat and every total, so you can tell them apart without the colour. Tiles never take a team’s colour.',
              'Your team wins the hand when either of you goes out. In a blocked hand, the team with the fewest pips together wins.',
              'Scores are kept per team, and only the other team’s pips count.',
              'The winning team shares first place and the other team second, so points score as in a two-player match.',
            ]},
          ],
        },
        {
          id: 'pips',
          title: 'The pip counter',
          blocks: [
            {kind: 'text', text: 'With **Pip counter** on (the default), a strip of seven small faces, blank to six, sits beside the boneyard. Under each is how many halves showing that pip you haven’t seen yet: not on the line and not in your hand.'},
            {kind: 'text', text: 'A face that drops to 0 dims: nobody can hold that pip any more, so an end showing it can’t be matched by anyone. Use it to block an end, or to keep one open for yourself.'},
          ],
        },
        {
          id: 'clock',
          title: 'The turn clock',
          blocks: [
            {kind: 'text', text: 'Each turn has a clock, 30 seconds by default. When it runs out with nothing that fits, it draws for you until something does or the boneyard is empty, then plays or passes. With something that fits, it plays your heaviest tile. A second time in a row puts you out, and NotSoBot plays your hand on.'},
            {kind: 'text', text: 'A room can turn the clock off, but global rooms always play with one: with **None** set, they use 30 seconds.'},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes these, before a match starts or after one ends.'},
            {kind: 'facts', items: [
              {label: 'Game', value: '**Draw** (the default), **Block** or **All Fives** ([drawing](guide:dominoes#drawing), [All Fives](guide:dominoes#fives)).'},
              {label: 'Match', value: '**One hand** (the default) or a race **To 100** or **To 150** ([races](guide:dominoes#race)). All Fives always races.'},
              {label: 'Teams', value: '**Off** (the default) or **On**, with four players ([team play](guide:dominoes#teams)).'},
              {label: 'Pip counter', value: '**On** (the default) or **Off** ([the pip counter](guide:dominoes#pips)).'},
              {label: 'Turn clock', value: 'None, 15, 30 (the default) or 60 seconds.'},
              {label: 'NotSoBots', value: 'In **Play solo**, instead of the turn clock: one to three, on **Easy**, **Normal** (the default) or **Hard**. In a room, the host adds them in the lobby ([NotSoBot seats](guide:dominoes#bots)).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Playing NotSoBot',
          blocks: [
            {kind: 'text', text: '**Play solo** in the room list, with Dominoes picked, starts a match against one to three NotSoBots right away, in any game and match length. It runs in your browser: no room and no turn clock.'},
            {kind: 'list', items: [
              '**Easy** plays any tile that fits. **Normal** goes for an All Fives score first, then keeps the ends it holds most of and plays its heaviest tiles first. **Hard** also counts the tiles gone, remembers who passed or drew on which pips, leaves ends the next player can’t follow and keeps ends open for its partner.',
              'With three NotSoBots, turn on **Teams** to play with the NotSoBot across from you as your partner.',
              'A race plays hand after hand as in a room, with every hand face up for a few seconds between them.',
              'A match you leave unfinished is kept on this device. Open **Play solo** with the same settings and press **Continue your match** to pick it up, or **New match** to deal again. **Give up** ends the match.',
              'Matches against NotSoBot don’t add to your game points, your record or your Dominoes stats. Every match you or your team finish first in counts as a win, saved per table size and level to your account when you’re signed in.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'NotSoBot seats in rooms',
          blocks: [
            {kind: 'text', text: 'A room’s free seats can be filled with NotSoBots. In the lobby, the host picks **Easy** or **Normal** and presses **Add NotSoBot**; the button on a NotSoBot’s row takes it out again.'},
            {kind: 'list', items: [
              '**Easy** plays any tile that fits. **Normal** goes for an All Fives score first, then keeps the ends it holds most of.',
              'Room NotSoBots play on the server. They play in under a second, have no clock and never go out.',
              'Someone joining a lobby with every seat taken takes the newest NotSoBot’s place. Nobody joins during a match.',
              'NotSoBots never score. On your own with NotSoBots, or with only NotSoBots on the other team, the match adds no points and counts as a solo game in your record.',
              'When someone goes out mid-match with three or four seats, an **Easy** NotSoBot plays their hand on, shown with their name: **NotSoBot (mochi’s hand)**. They still count as out.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, watching and points',
          blocks: [
            {kind: 'text', text: 'Rooms work the same as Flag Guesser’s: this server’s or global ones, a password or watch-only, the host and the creator, removing people and invites. See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for the details.'},
            {kind: 'list', items: [
              'A room has up to four seats. Everyone else watches the match live, without seeing anyone’s hand.',
              'With two players or teams, first place adds **12** to your [game points](guide:game-points) and second **3**. With three or four, places run from **12** for first down to **3** for the last. A match with fewer than 6 tiles played adds none, but still counts in your record.',
              'Your Dominoes record counts your places, the hands you won, the times you went out, the blocked hands you won, your All Fives points and best scoring play, and your team wins.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: '**Left** and **Right** walk your hand. **Enter** or **Space** lifts a tile and a second press plays it; when it fits both ends, choose the end with Left and Right, then Enter. **Escape** puts a lifted tile back. **D** draws and **P** passes.'},
              {label: 'Gamepad', value: 'The d-pad or left stick moves, **A** presses and **B** goes back. Up and down move between your hand and the buttons. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },
    'okey': {
      title: 'Okey',
      summary: 'Two to four players draw and throw tiles, arranging their rack into runs and sets. Group all fourteen and finish by throwing the last tile onto the centre.',
      quick: [
        'Each turn, draw one tile (the top of the centre stock, or the tile the player before you just threw), then throw one onto your own pile.',
        'Arrange your rack into **runs** (three or more of one colour in a row) and **sets** (three or four of one number, every colour different).',
        'The **okey** is wild: it’s the tile one above the face-up **indicator**, in the same colour. The **false joker** counts as the okey’s own tile.',
        'When the fourteen tiles left after you draw all group, throw the fifteenth onto the centre to **finish**. **Seven pairs** finish too.',
        'Drag a tile, or tap it and then a slot, to move it on your rack. **Tidy** lays the rack out by groups for you.',
        'Two to four seats. The host can fill free seats with NotSoBots, or play solo against one to three.',
        'Places score [game points](guide:game-points): 12 for first place, down to 3 for the last.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Okey is played in rooms in NotSoBot’s Discord Activity and on notsogames.com, like [Crazy Eights](guide:crazy-eights). It’s the classic Turkish tile game.'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**.',
              'On the Games tab, pick **Okey**.',
              'Press **Play** on a room with players waiting, use **Quick play**, make your own with **New room**, or press **Play solo** to play NotSoBots.',
              'With two to four seats filled, the host presses **Start game**: people, or people and [NotSoBots](guide:okey#bots). Okey plays best with four, so a lobby of two or three offers to fill the rest with NotSoBots. Anyone who comes in after the start watches.',
            ]},
          ],
        },
        {
          id: 'tiles',
          title: 'The tiles',
          blocks: [
            {kind: 'text', text: 'There are 106 tiles: the numbers 1 to 13 in four colours, two of each, and two false jokers. Every colour also has its own shape under the number, so you can tell them apart without the colour:'},
            {kind: 'list', items: [
              '**Red** with a circle, **yellow** with a triangle, **blue** with a diamond and **black** with a square.',
              'The **okey** keeps its own number and colour, and wears an amber rim with a small amber tab in its top corner showing an asterisk. That tab is how you spot the wild tiles on your rack.',
              'A **false joker** (sahte okey) is the stone with an asterisk in a ring instead of a number. Under it sits a small chip in the colour and number of the okey: that’s the tile it counts as.',
            ]},
            {kind: 'text', text: 'At the start of each hand, one tile is turned face up in the centre as the **indicator** (gösterge). It’s out of play for the whole hand. The player who starts gets fifteen tiles, everyone else fourteen, and the rest stay face down as the centre stock.'},
          ],
        },
        {
          id: 'okey',
          title: 'The okey',
          blocks: [
            {kind: 'text', text: 'The okey is the tile one number above the indicator, in the indicator’s colour: with a red 7 face up, the red 8s are the okey. After a 13 comes the 1. Both copies of the okey are wild, and the table shows which tile it is beside the indicator.'},
            {kind: 'list', items: [
              'A wild okey can stand in for any tile in a run, a set or a pair.',
              'The false jokers aren’t wild: each one counts as the okey’s own tile (a red 8 in the example), so it fits wherever that tile would.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Your turn',
          blocks: [
            {kind: 'text', text: 'The player who starts throws a tile first, since they have fifteen. After that, every turn has two steps on one clock: draw, then throw. Turns go round from you to the player on your right.'},
            {kind: 'list', items: [
              'Your opponents sit along the top with how many tiles they hold. The player you take from is on the left, the one who takes your tiles on the right, and the one the table is waiting on is lit with their clock under them.',
              'The centre shows the stock face down with its count, and the indicator face up beside it with the okey named under them.',
              'The pile on the left of the table is the one you can take from. Your own pile, on the right, is where you throw. The other players’ piles show their top tile on their seat.',
            ]},
            {kind: 'steps', items: [
              'Draw: press **Draw** or tap the stock to take the top of the centre, or press **Take** or tap the left pile to take the tile just thrown to you. The tile you drew waits in the **New tile** slot above your rack.',
              'Arrange: move tiles around your rack as much as you like, the new one included. You can do this on anyone’s turn.',
              'Throw: double-tap a tile, drag it onto your pile, or lift it and press **Throw** (or tap your pile). A single tap on the rack only lifts or moves a tile, so you can rearrange freely.',
            ]},
            {kind: 'tip', text: 'With a keyboard: Tab to your rack, the arrow keys move along its shelves, and Enter or Space lifts a tile and drops it in the slot you move to. Escape puts a lifted tile back. **D** draws from the centre, **L** takes the left tile, **T** throws the lifted tile, **F** finishes with it and **S** shows the indicator. A gamepad works too: the d-pad or stick moves, **A** presses and **B** puts a tile back. **Start** is **Give up**, which asks first.'},
          ],
        },
        {
          id: 'finishing',
          title: 'Runs, sets and finishing',
          blocks: [
            {kind: 'list', items: [
              'A **run** is three or more tiles of one colour in a row, like blue 3, 4, 5. A run can end 12, 13, 1, but nothing follows that 1.',
              'A **set** is three or four tiles of the same number, every one a different colour.',
              'With **Seven pairs** on (the default), seven pairs of identical tiles also finish. An okey pairs with anything.',
            ]},
            {kind: 'text', text: 'Once you’ve drawn and the other fourteen all fit into runs and sets (or seven pairs), throw the fifteenth onto the centre: drag it onto the stock, or lift it and press **Finish**. The table checks your rack; if the fourteen don’t all group yet it simply says so, and you carry on with nothing lost. Finishing by throwing an okey is an **okey finish**.'},
            {kind: 'okey-hands', items: [
              {
                title: 'Runs and sets',
                caption: 'Two runs (blue 3–4–5 and black 5–6–7–8), a 12–13–1 wrap run in red, and a set of four 9s. All fourteen tiles group, with yellow 2 left over to finish.',
                indicator: 'R7a',
                rows: [
                  [['B3a', 'B4a', 'B5a'], ['Y9a', 'R9a', 'K9a', 'B9a']],
                  [['R12a', 'R13a', 'R1a'], ['K5a', 'K6a', 'K7a', 'K8a']],
                ],
                finish: 'Y2a',
              },
              {
                title: 'Wild okey and false joker',
                caption: 'With red 7 as the indicator, red 8 is the wild okey: here **red 8** stands in for black 5, while the **false joker** fills red 8’s own spot in red 6–7–8–9.',
                indicator: 'R7a',
                rows: [
                  [['R6a', 'R7b', 'Xa', 'R9b'], ['K4a', 'R8a', 'K6a']],
                  [['B11a', 'Y11a', 'K11a'], ['Y1a', 'Y2a', 'Y3a', 'Y4a']],
                ],
                finish: 'B10a',
              },
              {
                title: 'Seven pairs',
                caption: 'Seven matching pairs also finish (blue 1 is the okey after a blue 13 indicator, so it pairs with yellow 9). Worth double in Countdown.',
                indicator: 'B13a',
                rows: [
                  [['R4a', 'R4b'], ['Y7a', 'Y7b'], ['K10a', 'K10b'], ['B6a', 'B6b']],
                  [['R12a', 'R12b'], ['K2a', 'K2b'], ['Y9a', 'B1a']],
                ],
                finish: 'K8a',
              },
              {
                title: 'Okey finish',
                caption: 'When the fourteen tiles already group on their own, throwing the wild **okey** (black 13) onto the centre scores an okey finish — double in Countdown.',
                indicator: 'K12a',
                rows: [
                  [['R1a', 'R2a', 'R3a', 'R4a'], ['B8a', 'Y8a', 'K8a']],
                  [['Y10a', 'Y11a', 'Y12a', 'Y13a'], ['B5a', 'R5a', 'K5a']],
                ],
                finish: 'K13a',
              },
            ]},
            {kind: 'text', text: 'If the stock runs out and nobody has finished, the hand ends in a draw.'},
          ],
        },
        {
          id: 'indicator',
          title: 'Showing the indicator',
          blocks: [
            {kind: 'text', text: 'If you hold the indicator’s twin (the other copy of the face-up tile), you can show it on your first turn of the hand, before you throw. Press **Show indicator**. Your seat says you showed it for the rest of the hand. In **Countdown** it costs every other player a point.'},
          ],
        },
        {
          id: 'ending',
          title: 'Winning and places',
          blocks: [
            {kind: 'list', items: [
              'In **One hand** (the default), whoever finishes wins. Everyone else places by how many of their tiles were in groups: more is better, and the same count shares a place.',
              'If the stock runs out, everyone shares first place.',
              'At the end, every rack turns face up, laid out by its best groups.',
            ]},
          ],
        },
        {
          id: 'countdown',
          title: 'Countdown',
          blocks: [
            {kind: 'text', text: 'With **Match** set to **Countdown**, everyone starts with 20 points (or 10) and hands repeat. Each player’s points are on their seat.'},
            {kind: 'list', items: [
              'A finish costs every other player 2 points. Finishing with the okey or with seven pairs costs them 4, and both together 8.',
              'Showing the indicator costs every other player 1 point at once.',
              'After each hand the table shows every rack face up, what each player lost and their points for a few seconds, then deals again with the next player starting.',
              'When someone reaches 0, the match ends: the most points wins, and the others place by their points.',
            ]},
          ],
        },
        {
          id: 'helper',
          title: 'The group helper and Tidy',
          blocks: [
            {kind: 'text', text: 'With **Group helper** on (the default), every whole run, set or pair lying side by side on your rack gets a green line under it the moment it forms. **Tidy** lays your whole rack out by its best grouping, with the loose tiles at the end; press **Undo tidy** to put it back the way you had it.'},
            {kind: 'text', text: 'It only shows; it never plays for you. A room can turn it off, and then there are no lines and no Tidy, and **Finish** can be tried with any tile.'},
            {kind: 'text', text: 'Your rack’s order is kept on this device for the hand, so it stays where you left it if you reload.'},
          ],
        },
        {
          id: 'thrown',
          title: 'Thrown tiles',
          blocks: [
            {kind: 'text', text: 'Normally only the top tile of each pile shows, so remembering what’s been thrown is part of the game. With **Thrown tiles** on, every pile opens: tap a pile on a seat, or the count beside a pile on the table, to see everything thrown on it, oldest first. Only the top tile can ever be taken.'},
          ],
        },
        {
          id: 'clock',
          title: 'The turn clock',
          blocks: [
            {kind: 'text', text: 'Drawing and throwing share one clock, 30 seconds by default. When it runs out, it draws from the centre for you and throws the tile you need least (never an okey). A second time in a row puts you out: with three or four players NotSoBot plays your rack on, with two the match ends.'},
            {kind: 'text', text: 'A room can turn the clock off, but global rooms always play with one: with **None** or 15 seconds set, they use 30.'},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes these, before a match starts or after one ends.'},
            {kind: 'facts', items: [
              {label: 'Match', value: '**One hand** (the default) or **Countdown** from **20** or **10** points ([Countdown](guide:okey#countdown)).'},
              {label: 'Seven pairs', value: '**On** (the default) or **Off** ([finishing](guide:okey#finishing)).'},
              {label: 'Group helper', value: '**On** (the default) or **Off** ([the group helper](guide:okey#helper)).'},
              {label: 'Thrown tiles', value: '**Off** (the default) or **On** ([thrown tiles](guide:okey#thrown)).'},
              {label: 'Turn clock', value: 'None, 15, 30 (the default) or 60 seconds.'},
              {label: 'NotSoBots', value: 'In **Play solo**, instead of the turn clock: one to three, on **Easy**, **Normal** (the default) or **Hard**. In a room, the host adds them in the lobby ([NotSoBot seats](guide:okey#bots)).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Playing NotSoBot',
          blocks: [
            {kind: 'text', text: '**Play solo** in the room list, with Okey picked, starts a match against one to three NotSoBots right away, with any of the room settings. It runs in your browser: no room and no turn clock.'},
            {kind: 'list', items: [
              '**Easy** draws from the centre unless the thrown tile completes a group, and throws a loose tile at random. **Normal** takes the thrown tile when it helps, throws its least useful tile, avoids handing the next player what they’re collecting and finishes the moment it can. **Hard** also counts the tiles gone to judge which gaps can still fill, goes for seven pairs when they’re there and throws safer tiles. Every level shows the indicator when it can.',
              'NotSoBots take a moment over each step, so you can follow every draw and throw. In **Countdown**, the next hand is dealt a few seconds after one ends.',
              'A match you leave unfinished is kept on this device, with your rack as you arranged it. Open **Play solo** with the same settings and press **Continue your match** to pick it up, or **New match** to deal again. **Give up** ends the match.',
              'Matches against NotSoBot don’t add to your game points, your record or your Okey stats. Every match you finish first in (a shared first too) counts as a win, saved per table size and level to your account when you’re signed in.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'NotSoBot seats in rooms',
          blocks: [
            {kind: 'text', text: 'A room’s free seats can be filled with NotSoBots. In the lobby, the host picks **Easy** or **Normal** and presses **Add NotSoBot**, or with two or three seated, fills every free seat at once; the button on a NotSoBot’s row takes it out again.'},
            {kind: 'list', items: [
              '**Easy** draws from the centre unless the thrown tile completes a group, and throws a loose tile at random. **Normal** takes the thrown tile when it helps, throws its least useful tile, avoids handing the next player what they’re collecting, shows the indicator and finishes the moment it can.',
              'Room NotSoBots play on the server. They play in under a second, have no clock and never go out.',
              'Someone joining a lobby with every seat taken takes the newest NotSoBot’s place. Nobody joins during a match.',
              'NotSoBots never score. On your own with NotSoBots, the match adds no points and counts as a solo game in your record.',
              'When someone goes out mid-match with three or four seats, an **Easy** NotSoBot plays their rack on, shown with their name: **NotSoBot (mochi’s hand)**. They still count as out.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, watching and points',
          blocks: [
            {kind: 'text', text: 'Rooms work the same as Flag Guesser’s: this server’s or global ones, a password or watch-only, the host and the creator, removing people and invites. See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for the details.'},
            {kind: 'list', items: [
              'A room has up to four seats. Everyone else watches the match live, without seeing anyone’s rack.',
              'With two players, first place adds **12** to your [game points](guide:game-points) and second **3**. With three or four, places run from **12** for first down to **3** for the last. A match with fewer than 8 draws and throws adds none, but still counts in your record.',
              'Your Okey record counts your places, the hands you finished, your okey finishes and seven pairs finishes, the times you showed the indicator and your fastest finish in turns.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'The arrow keys walk the shelves of your rack, and **Home** and **End** jump to a shelf’s ends. **Enter** or **Space** lifts a tile and drops it in the slot you move to; **Escape** puts it back. **D** draws from the centre, **L** takes the left tile, **T** throws the lifted tile, **F** finishes with it and **S** shows the indicator.'},
              {label: 'Gamepad', value: 'The d-pad or left stick moves, **A** presses and **B** puts a tile back. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },
    'sudoku': {
      title: 'Sudoku',
      summary: 'Fill a 9×9 grid so every row, column, and 3×3 box holds 1–9. Play Daily, climb Speed Leaderboards across 5 difficulties, or race friends live.',
      quick: [
        'Each row, column, and 3×3 block must contain the digits **1–9** once each.',
        'Every puzzle is uniquely solvable by logic — use **Notes** to mark candidates and let peer placements auto-prune them.',
        'Pick **Daily** (same UTC Medium puzzle for everyone) or choose **Easy, Medium, Hard, Expert, or Master** for verified Speed Leaderboards.',
        'In multiplayer rooms, everyone races the same 9×9 puzzle at once. Each wrong digit adds **+10 s** instead of knocking you out.',
        'Once you finish a race puzzle early, click any rival’s progress bar to **spectate** their board live.',
      ],
      sections: [
        {id: 'starting', title: 'Starting', blocks: [{kind: 'text', text: 'Open **Sudoku** from the Games tab on notsogames.com or in Discord’s Activity, then click **Play solo** (including **Daily** and **Speed Leaderboards**) or join/create a race room.'}]},
        {id: 'playing', title: 'Playing', blocks: [{kind: 'text', text: 'Pick a number **1–9** from the bar (or tap an existing number on the board), then click or tap any empty cell to place it. Conflicts highlight automatically.'}]},
        {id: 'notes-and-hints', title: 'Notes & Hints', blocks: [{kind: 'text', text: 'Long-press or right-click any cell to toggle a pencil **Note** for your active number—even in Fill mode—or switch the **Fill | Notes** toggle (press **N**). Placing a final number clears matching peer notes automatically.'}]},
        {id: 'difficulties', title: 'Difficulties', blocks: [{kind: 'text', text: '**Easy** and **Medium** yield to Singles; **Hard** adds Locked Candidates & Pairs; **Expert** requires Triples, X-Wing, or XY-Wing; **Master** demands deep forcing chains.'}]},
        {id: 'leaderboards', title: 'Speed Leaderboards', blocks: [{kind: 'text', text: 'Signed-in solo runs receive a single-use server ticket and verify solve moves atomically against human speed floors to post top-25 **Daily**, **This week**, and **All time** rankings.'}]},
        {id: 'race', title: 'Multiplayer Race', blocks: [{kind: 'text', text: 'Up to 32 racers (and optional Easy/Normal/Hard NotSoBots) solve the exact same 9×9 puzzle simultaneously. Wrong digits add **+10 s**; fastest solve wins.'}]},
        {id: 'settings', title: 'Room Settings', blocks: [{kind: 'text', text: 'Hosts pick **Difficulty** (`Easy`–`Master`), **Boards** (`1`, `3`, or `5`), and **Time limit** (`Standard` or private `Unlimited`).'}]},
        {id: 'rooms', title: 'Rooms & Points', blocks: [{kind: 'text', text: 'Multi-racer rooms add clearing and placement bonuses to your global [game points](guide:game-points).'}]},
        {id: 'keys', title: 'Keyboard & Controller', blocks: [{kind: 'text', text: 'Pick **1–9**, move with **Arrows / WASD**, press **Enter / Space** to place, **M / F** (or **Shift+Enter**) to toggle a note, **N** for Fill/Notes, **Z** to undo, **Backspace / 0** to erase, **H** for a hint, and **P** to pause.'}]},
      ],
    },
    'clear-ground': {
      title: 'Minesweeper',
      summary: 'Dig a field without hitting a mine. Every board is solvable by logic alone. Race friends, or play the Daily.',
      quick: [
        'A number says how many mines touch that cell, counting all eight cells around it. Dig every cell without a mine to clear the field.',
        'Tap to dig. Hold, right-click or switch to **Flag** to put a flag on a cell you’ve worked out is a mine.',
        'Tap a number whose flags are all in place to dig every other cell around it at once.',
        'In a race everyone digs the same board from a shared safe opening (or separate boards from each player’s first dig). A mine costs 10 seconds and you keep going. The fastest clear wins.',
        'Every board can be cleared by logic from its first dig to its last cell: there’s never a 50/50 guess.',
        'In race rooms, clearing a board adds points to your [game points](guide:game-points), more for a bigger field and for every player you beat.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting',
          blocks: [
            {kind: 'text', text: 'Minesweeper is played in NotSoBot’s Discord Activity and on notsogames.com, on your own or in race rooms.'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**.',
              'On the Games tab, pick **Minesweeper**.',
              'Press **Play solo** for a board of your own or today’s Daily, or **Quick play**, **New room** or a room’s **Play** to race other people.',
            ]},
          ],
        },
        {
          id: 'digging',
          title: 'Digging and the numbers',
          blocks: [
            {kind: 'text', text: 'The field starts covered in turf. Digging a cell lifts the turf and shows the ground under it: either a number, or nothing when no mine touches it. A cell with nothing around it digs its neighbours too, so one dig can open a whole patch.'},
            {kind: 'text', text: 'A number counts the mines in the eight cells around it, corners included. Use what the numbers say together: a 1 next to a single hidden cell means that cell is a mine, and a number whose mines are all flagged means its other cells are safe.'},
            {kind: 'tip', text: 'In solo (and on **Separate** race boards), your first dig always opens up ground. On **Shared** race boards, that opening is already dug for everyone.'},
          ],
        },
        {
          id: 'pegs',
          title: 'Flags',
          blocks: [
            {kind: 'list', items: [
              'Hold a cell, right-click it, or switch the bottom switch from **Dig** to **Flag** and tap it, to put a flag on it. Do it again to take the flag off.',
              'The count at the top is the mines left minus your flags.',
              'Tap a number with as many flags around it as its number and every other hidden cell around it is dug. If a flag was wrong, that dig hits a mine.',
              'Flags are optional. Clearing a board without any is counted.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'The arrows move the cursor, **Enter** or **Space** digs (or taps a number), **M** or **F** flags.'},
              {label: 'Gamepad', value: 'The d-pad or left stick moves, **A** digs, **X** flags, **Y** switches between Dig and Flag.'},
            ]},
          ],
        },
        {
          id: 'no-guess',
          title: 'Never a guess',
          blocks: [
            {kind: 'text', text: 'Every board in Minesweeper is checked before you see it: from its start, there is always at least one cell the numbers (and the count of mines left) prove safe, all the way to the last cell. You never have to pick between two cells on luck.'},
            {kind: 'text', text: 'So a mine is always a misread, never bad luck. Sometimes the proof needs the count of mines left, near the end of a board.'},
          ],
        },
        {
          id: 'solo',
          title: 'Playing solo and the Daily',
          blocks: [
            {kind: 'text', text: '**Play solo** in the room list, with Minesweeper picked, asks which board: a field size (**Medium** first) or the **Daily**. It runs in your browser.'},
            {kind: 'facts', items: [
              {label: 'Small', value: '9×9, 10 mines.'},
              {label: 'Medium', value: '16×16, 40 mines.'},
              {label: 'Tall', value: '12×20, 40 mines, made for phones.'},
              {label: 'Large', value: '30×16, 99 mines. On a tall screen it’s turned on its side.'},
              {label: 'Daily', value: 'One Medium board a day, the same for everyone, its first patch already dug. It changes at midnight UTC.'},
            ]},
            {kind: 'list', items: [
              'Hitting a mine ends the board. **Try again** plays the same board from the start.',
              'A board you leave unfinished is kept on this device: open the same size again and press **Continue**.',
              'Your boards cleared, your best time per size and each Daily’s time are saved to your account when you’re signed in. Solo boards add no game points.',
            ]},
          ],
        },
        {
          id: 'race',
          title: 'Race rooms',
          blocks: [
            {kind: 'text', text: 'In a race room, everyone starts at the same moment on the exact same **Shared** board with a safe opening already dug. The host can switch **Board** to **Separate** so each player gets their own board laid out around their first dig.'},
            {kind: 'list', items: [
              'Hitting a mine adds **10 seconds** to your time and shows the mine. You keep digging.',
              'A board ends when everyone has cleared it or its **Standard** time runs out: 2 minutes for Small, 5 for Medium and Tall, 10 for Large. With **Unlimited** time (server rooms only), there is no countdown clock and racers idle for 3 minutes stop being waited for.',
              'Once you clear your board, tap any racer at the top to watch their live board and flags. Watchers see live boards on **Separate** boards, and progress only during a **Shared** board.',
              'Places go by time with the penalties in. Players who didn’t finish are placed by how much they dug. After each board, tap any result row to inspect that player’s board, mines and wrong flags.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes these, before a game starts or after one ends.'},
            {kind: 'facts', items: [
              {label: 'Field', value: '**Small**, **Medium** (the default), **Tall** or **Large**.'},
              {label: 'Boards', value: '**1** (the default), **3** or **5** boards a game.'},
              {label: 'Board', value: '**Shared** (the default, one board and opening for everyone) or **Separate** (each player’s own board from their first dig).'},
              {label: 'Time limit', value: '**Standard** (the default per-size cap) or **Unlimited** (no countdown clock; not offered in global rooms).'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, NotSoBot and points',
          blocks: [
            {kind: 'text', text: 'Rooms work the same as Flag Guesser’s: this server’s or global ones, a password or watch-only, the host and the creator, removing people and invites. See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for the details.'},
            {kind: 'list', items: [
              'The host can add up to three NotSoBots (**Easy** or **Normal**) to race. Each digs at a steady pace on its own path, and Easy hits a mine now and then. NotSoBots never score.',
              'Clearing a board scores **2** on Small, **4** on Medium or Tall and **8** on Large, plus **2** for every player who placed below you. That score goes to your [game points](guide:game-points) when at least two people played.',
              'Your Minesweeper record counts the boards you cleared, your best time per size and the boards you cleared without a flag.',
            ]},
          ],
        },
      ],
    },
    'checkers': {
      title: 'Checkers',
      summary: 'Two players move pieces diagonally and jump the other side’s. Take them all, or leave them no move. American 8×8, Flying kings or International 10×10, plus a Daily puzzle.',
      quick: [
        'Two players take turns moving one piece one square diagonally forward, from well to well only.',
        'Jump an opposing piece next to yours, onto the empty square past it, to take it. When you can take, you must, and a jump keeps going while it can.',
        'A piece that reaches the far row becomes a king (it gets a crown): kings move and jump backward too.',
        'Take every piece the other side has, or leave it with no move, to win.',
        'Draws: offered and accepted, the same position three times, or a long stretch with no capture and no piece but kings moving.',
        'Play solo against NotSoBot on Easy, Normal or Hard, or solve the Daily puzzle.',
        'A win adds 12 to your [game points](guide:game-points), a draw 6, a loss 3. Games against NotSoBot add none.',
      ],
      ruleSets: {
        american: [
          'The board is 8×8, and pieces only ever stand in its wells (every other square). You each start with 12 pieces; whoever moves first plays cream.',
          'On your turn, move one piece one square diagonally forward. Tap it, then tap where it goes.',
          'If an opposing piece is next to yours with an empty square past it, jump it to take it. Taking is a must: the pieces that can take get a white ring.',
          'After a jump, if the same piece can jump again, it keeps going. Any line of jumps is fine, it doesn’t have to be the longest.',
          'Reach the far row and your piece is crowned a king: it moves and jumps one square in any diagonal direction. Take all their pieces or leave them stuck to win.',
        ],
        flying: [
          'American checkers on the 8×8 board, with one twist: kings fly.',
          'Pieces move one square diagonally forward, take by jumping, and must take when they can. A jump keeps going while it can.',
          'A piece reaching the far row is crowned and its move ends there.',
          'A king slides any distance along a diagonal, and takes a piece at any distance: it lands on any empty square past it.',
          'Pieces taken in a jump stay on the board until the move ends: you can’t jump one twice, and they block the way. Take all their pieces or leave them stuck to win.',
        ],
        international: [
          'The board is 10×10, and you each start with 20 pieces. Whoever moves first plays cream.',
          'Pieces move one square diagonally forward, but they take forward and backward.',
          'You must take when you can, and you must play the jump that takes the most pieces. Pieces taken stay on the board until the move ends.',
          'A piece is crowned only when its move ends on the far row. Kings fly: they slide any distance and take at a distance.',
          'Take all their pieces or leave them stuck to win.',
        ],
      },
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Checkers is played in rooms in NotSoBot’s Discord Activity and on notsogames.com, like [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**.',
              'On the Games tab, pick **Checkers**.',
              'Press **Play** on a room with one player waiting, use **Quick play**, make your own with **New room**, or press **Play solo** to play NotSoBot or the Daily puzzle.',
              'Once two players are in the room (or the host adds a NotSoBot), the host presses **Start game**. Anyone else who comes in watches.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Moving',
          blocks: [
            {kind: 'text', text: 'Your side is always at the bottom of the board. On your turn, tap one of your pieces: it lifts, and the squares it can go to show a dot (a step) or a ring (a jump). Tap one to move there. You can also drag a piece to its square.'},
            {kind: 'text', text: 'On a keyboard or a gamepad, the arrow keys (or the d-pad) move between the wells, **Enter** or **Space** (or **A**) picks a piece and puts it down, and **Escape** (or **B**) puts it back.'},
            {kind: 'text', text: 'Your pieces are shown on your name at the top, with how many you have left: cream with a ring, or red-brown with a dot. Whoever moves first plays cream.'},
            {kind: 'tip', text: '**Give up**, the flag at the top of the screen (on a phone, in the ⋮ menu; on a gamepad, **Start**), ends the match as a loss for you. It asks first, in a box with **Keep playing**.'},
          ],
        },
        {
          id: 'capturing',
          title: 'Taking pieces',
          blocks: [
            {kind: 'text', text: 'When an opposing piece is diagonally next to one of yours and the square past it is empty, you can jump it and take it off the board.'},
            {kind: 'list', items: [
              'Taking is a must. When you can take, only the pieces that can are ringed in white, and the line under the board says so.',
              'A jump keeps going while the same piece can jump again: tap each landing in turn, or drop the piece straight where its jumps end. A cross marks every piece it will take.',
              'In American and Flying kings, any line of jumps is fine. In International, you must play the one that takes the most.',
            ]},
          ],
        },
        {
          id: 'kings',
          title: 'Kings',
          blocks: [
            {kind: 'text', text: 'A piece that reaches the row at the far side is crowned: it shows a crown and sits on a second piece. Kings move and jump in every diagonal direction.'},
            {kind: 'list', items: [
              '**American:** a king moves one square at a time and jumps a piece right next to it.',
              '**Flying kings** and **International:** a king slides any distance along an open diagonal, and takes a piece at any distance, landing on any empty square past it.',
              'On 8×8, a piece that’s crowned in the middle of a jump stops there. On 10×10, it’s crowned only if its move ends on the far row.',
            ]},
          ],
        },
        {
          id: 'rules',
          title: 'The three rule sets',
          blocks: [
            {kind: 'facts', items: [
              {label: 'American', value: 'The default. 8×8, 12 pieces each, pieces take forward only, kings move one square, any line of jumps.'},
              {label: 'Flying kings', value: 'Our twist on American: everything the same, but kings fly and take at a distance.'},
              {label: 'International', value: '10×10, 20 pieces each, pieces take backward too, flying kings, and the jump that takes the most is a must.'},
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Winning',
          blocks: [
            {kind: 'list', items: [
              'Take every piece the other side has, or leave it with no legal move on its turn, and you win.',
              'Running out of time twice in a row, leaving for more than 15 seconds, or giving up loses the match.',
            ]},
            {kind: 'text', text: 'In **Play again**, the same two play again and the other one moves first.'},
          ],
        },
        {
          id: 'draws',
          title: 'Draws',
          blocks: [
            {kind: 'list', items: [
              '**Offer a draw** under the board. The other player sees **Accept** and **Decline**; making a move declines it too. You can offer once every 10 of your own moves.',
              'The same position, with the same player to move, for the third time is a draw.',
              'On 8×8, 40 moves each with no piece taken and no uncrowned piece moved is a draw. On 10×10, 25 moves each of kings only.',
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'The turn clock',
          blocks: [
            {kind: 'text', text: 'Each turn has a clock, 60 seconds by default (a long jump needs a look). When it runs out, a move is played for you, one that loses the least. That’s a warning: a second time in a row and you lose the match. Moving yourself clears it.'},
            {kind: 'text', text: 'A room can turn the clock off, but global rooms always play with one: with **None** set, they use 30 seconds.'},
          ],
        },
        {
          id: 'daily',
          title: 'The Daily puzzle',
          blocks: [
            {kind: 'text', text: 'Every day there’s a new position, the same for everyone (it changes at midnight UTC): find the win. Open it from **Play solo** with Checkers picked, under **Daily puzzle**.'},
            {kind: 'list', items: [
              'You’re at the bottom and it’s your move. Win within the moves it says: take every piece or leave the other side stuck.',
              'Only one first move wins. A move that doesn’t win in time says “Not that one” and goes back; it counts as a wrong try. After three, you can ask for the first move’s piece.',
              'The other side always plays its best defence. After the first move, any move that still wins in time counts.',
              'Your solved days and tries are kept with your NotSoBot wins, on your account when you’re signed in.',
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Playing NotSoBot',
          blocks: [
            {kind: 'text', text: '**Play solo** in the room list, with Checkers picked, starts a match against NotSoBot right away, with any of the three rule sets. It runs in your browser: no room, no turn clock.'},
            {kind: 'list', items: [
              '**Easy** looks a couple of moves ahead and sometimes plays at random. **Normal** looks further. **Hard** thinks as far ahead as it can in a moment.',
              'A match you leave unfinished is kept on that device: open Play solo with the same settings and **Continue** it.',
              'Matches against NotSoBot don’t add to your game points or your record. Your wins against each level and rule set are kept, on your account when you’re signed in.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes these, before a match starts or after one ends.'},
            {kind: 'facts', items: [
              {label: 'Rules', value: '**American** (the default), **Flying kings** or **International**.'},
              {label: 'Turn clock', value: 'None, 15, 30 or 60 (the default) seconds.'},
              {label: 'NotSoBot', value: 'In **Play solo** only, instead of the turn clock: **Easy**, **Normal** (the default) or **Hard**.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, watching and points',
          blocks: [
            {kind: 'text', text: 'Rooms work the same as Flag Guesser’s: this server’s or global ones, a password or watch-only, the host and the creator, removing people and invites. See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for the details.'},
            {kind: 'list', items: [
              'A room has two seats. Everyone else watches the match live.',
              'The host can fill the empty seat with a NotSoBot (Easy or Normal). A match against one adds no points.',
              'A win adds 12 to your [game points](guide:game-points), a draw 6 and a loss 3. A match that ends in under 10 moves adds none, but still counts in your record.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'The arrow keys move between squares, **Enter** or **Space** picks up a piece and puts it down, and **Escape** puts it back.'},
              {label: 'Gamepad', value: 'The d-pad moves between squares, **A** picks up a piece and puts it down, and **B** puts it back. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },
    'chess': {
      title: 'Chess',
      summary: 'Two players trade moves on 64 squares to trap the enemy king. Standard Chess or Chess960 with Bullet, Blitz, Rapid and Classical Fischer clocks, plus Play solo vs NotSoBot.',
      quick: [
        'White moves first, then players alternate moving one piece (or castling king and rook together).',
        'Attacking the opposing king puts it in check — you must immediately get out of check, and a move may never leave your own king in check.',
        'Checkmate (king in check with no legal escape) wins immediately.',
        'Special moves: castling (including king-onto-rook in Chess960), en passant pawn captures, and pawn promotion on the far rank.',
        'Draws: stalemate, threefold repetition, 50-move rule, insufficient material, timeout against insufficient mating material, or agreed draw offer.',
        'Choose Bullet, Blitz, Rapid (default 10 | 5), Classical, or Untimed clocks, or play solo against NotSoBot on Easy, Normal or Hard.',
        'A win adds 12 to your [game points](guide:game-points), a draw 6, a loss 3. Games under 10 plies or against NotSoBot add none.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Chess is played in rooms in NotSoBot’s Discord Activity and on notsogames.com, like [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**.',
              'On the Games tab, pick **Chess**.',
              'Press **Play** on an open room, use **Quick play**, make your own with **New room**, or press **Play solo** to challenge NotSoBot right in your browser.',
              'Once two players are in the room (or the host adds a NotSoBot), the host presses **Start game**. Anyone else who joins watches live.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Moving & controls',
          blocks: [
            {kind: 'text', text: 'Your pieces sit at the bottom of the board (flipped automatically when you play Black). Tap or drag a piece to see its legal destinations, then drop or tap a destination to move.'},
            {kind: 'text', text: 'With a keyboard or gamepad, arrow keys or the d-pad move between squares, **Enter** / **Space** (or **A**) picks up a piece and puts it down, and **Escape** (or **B**) cancels.'},
            {kind: 'text', text: 'Material advantage and captured pieces appear next to each player’s name chip, and the scrollable move strip shows standard algebraic notation (`e4`, `Nf3`, `O-O`).'},
          ],
        },
        {
          id: 'special',
          title: 'Castling, en passant & promotion',
          blocks: [
            {kind: 'list', items: [
              '**Castling:** neither king nor chosen rook may have moved, squares between must be clear, and the king cannot start in check, pass through check, or land in check.',
              '**En passant:** when a pawn advances two squares past an adjacent enemy pawn, that enemy pawn may capture it behind it on the very next turn.',
              '**Promotion:** when a pawn reaches the far rank (8th for White, 1st for Black), an inline picker lets you promote to Queen, Rook, Bishop, or Knight.',
            ]},
          ],
        },
        {
          id: 'chess960',
          title: 'Chess960 (Fischer Random)',
          blocks: [
            {kind: 'text', text: 'Pick **Chess960** in room settings to start from one of 960 mirrored Scharnagl back-rank positions: bishops on opposite colours, the king placed between the two rooks, and pawns on ranks 2 and 7.'},
            {kind: 'text', text: 'To castle in Chess960, tap or drag your king directly onto the rook you want to castle with (or onto the king’s target square when unambiguous). The king always ends on `c` (queenside) or `g` (kingside) with the rook on `d` or `f`.'},
          ],
        },
        {
          id: 'clocks',
          title: 'Time controls & Fischer increment',
          blocks: [
            {kind: 'text', text: 'Each player has their own chess clock in minutes plus seconds added back after each move (**10 | 5 Rapid** by default). If a player disconnects in a room, the active clock pauses while their grace window is open.'},
            {kind: 'facts', items: [
              {label: 'Bullet', value: '`1 | 0`, `1 | 1`, `2 | 1`'},
              {label: 'Blitz', value: '`3 | 0`, `3 | 2`, `5 | 0`, `5 | 3`'},
              {label: 'Rapid', value: '`10 | 0`, `10 | 5` (default), `15 | 10`'},
              {label: 'Classical', value: '`30 | 0`, `30 | 20`'},
              {label: 'Untimed', value: 'Allowed in private server rooms; global rooms fall back to `10 | 5` Rapid.'},
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Winning & flagging',
          blocks: [
            {kind: 'list', items: [
              '**Checkmate** wins immediately.',
              '**Running out of time (flag):** you lose if your clock hits 0:00 — unless your opponent does not have enough material to ever checkmate you (a lone king, king + knight, or king + bishop), which scores a draw instead.',
              'Resigning or leaving for longer than the grace window loses the match. **Play again** swaps White and Black.',
            ]},
          ],
        },
        {
          id: 'draws',
          title: 'Draws',
          blocks: [
            {kind: 'list', items: [
              '**Agreement:** tap **Offer a draw** (up to once every 10 of your own moves). Playing a move declines an incoming offer.',
              '**Stalemate:** no legal moves left while not in check.',
              '**Threefold repetition:** the exact same position, side to move, castling rights, and legal en passant occurs three times.',
              '**Fifty-move rule:** 50 moves per side (100 plies) without a pawn move or capture.',
              '**Insufficient material:** K vs K, K+N vs K, K+B vs K, or K+B vs K+B on matching square colours.',
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Playing NotSoBot',
          blocks: [
            {kind: 'text', text: '**Play solo** launches a local match in your browser against NotSoBot (**Easy**, **Normal**, or **Hard**) in Standard Chess or Chess960, playing White, Black, or alternating. You can even **Undo** moves or close and **Continue** later.'},
            {kind: 'text', text: 'Solo matches add no game points, but your wins per variant and difficulty level are saved to your account.'},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes room settings in the lobby or after a match ends.'},
            {kind: 'facts', items: [
              {label: 'Variant', value: '**Standard** (default) or **Chess960**.'},
              {label: 'Time control', value: 'Bullet (`1|0`–`2|1`), Blitz (`3|0`–`5|3`), Rapid (`10|0`, `10|5` default, `15|10`), Classical (`30|0`, `30|20`), or **Untimed** (private rooms only).'},
              {label: 'NotSoBot', value: 'In **Play solo**: **Easy**, **Normal** (default), or **Hard**, and White / Black / Random side.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, watching & points',
          blocks: [
            {kind: 'text', text: 'Rooms work the same as Flag Guesser’s: server or global, password or watch-only, host controls and invites. See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for details.'},
            {kind: 'list', items: [
              'Each room has two player seats; additional visitors watch live.',
              'The host can fill an empty seat with a NotSoBot (Easy or Normal); games against a NotSoBot add no game points.',
              'A win adds 12 to your [game points](guide:game-points), a draw 6, and a loss 3. Matches under 10 plies add no points but still count in your stats.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'The arrow keys move between squares, **Enter** or **Space** picks up a piece and puts it down, and **Escape** cancels. When a pawn promotes, **Up** and **Down** choose the piece.'},
              {label: 'Gamepad', value: 'The d-pad or left stick moves between squares, **A** picks up a piece and puts it down, and **B** cancels. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },
    'cup-toss': {
      title: 'Cup Toss',
      summary: 'Two players take turns tossing a ball down the table into the other side’s red cups. Sink every one of theirs before they sink yours.',
      quick: [
        'Two players take turns throwing a ball down the table at the other side’s red cups, two throws a turn.',
        'Pull back from the ball and let go, or flick it toward the cups: pick the one you like in Settings or beside the table. A ball that lands in a cup takes that cup away.',
        'Sink both throws of a turn and you get **balls back**: two more throws, for as long as you keep sinking both.',
        'Once a match, at the start of your turn or of a balls-back pair, with 6, 4, 3 or 2 cups left to aim at, **Rerack** gathers them into a tight shape.',
        'Two house rules a room (or Play solo) can turn on: **Bounce shots take two**, and **Islands**: call a cup no other cup touches, sink it, and take a second cup.',
        'Sink their last cup and they get **redemption**: they throw until they miss. If they clear yours too, it’s **overtime** with three cups each; if not, you win.',
        'Play solo against NotSoBot on Easy, Normal or Hard, right in your browser.',
        'A win adds 12 to your [game points](guide:game-points), a tie 6, a loss 3. Games against NotSoBot add none.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Cup Toss is played in rooms in NotSoBot’s Discord Activity and on notsogames.com, like [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**.',
              'On the Games tab, pick **Cup Toss**.',
              'Press **Play** on a room with one player waiting, use **Quick play**, make your own with **New room**, or press **Play solo** to play NotSoBot.',
              'Once two players are in the room (or the host adds a NotSoBot), the host presses **Start game**. Anyone else who comes in watches.',
            ]},
            {kind: 'text', text: 'The table is drawn in 3D, so it needs a browser or device with WebGL turned on.'},
          ],
        },
        {
          id: 'throwing',
          title: 'Throwing',
          blocks: [
            {kind: 'text', text: 'On your throw you look down the table from your end, the ball resting near the bottom. There are two ways to throw; pick one under **Throw** in the Activity’s **Settings**, or with the switch under the table.'},
            {kind: 'facts', items: [
              {label: 'Flick', value: 'The default. Swipe toward the cups: the ball follows your finger. The swipe’s angle aims, and a faster swipe throws harder.'},
              {label: 'Pull back', value: 'Press on or near the ball, pull back away from the cups, and let go. The angle you pull at aims (pull down and left to throw right), the length of the pull is the power.'},
            ]},
            {kind: 'text', text: 'On a keyboard, **Left** and **Right** aim, hold **Space** or **Enter** to charge (the power rises, then falls back) and let go to throw. On a gamepad, the left stick aims, hold **A** to charge and let go to throw.'},
            {kind: 'text', text: 'A short meter beside the ball shows the power and a tick on the table shows the aim, but there’s no line showing where it will land: every throw has a little wobble, a harder one more.'},
            {kind: 'tip', text: '**Give up**, the flag at the top of the screen (on a phone, in the ⋮ menu; on a gamepad, **Start**), ends the match as a loss for you. It asks first, in a box with **Keep playing**.'},
          ],
        },
        {
          id: 'cups',
          title: 'Cups and misses',
          blocks: [
            {kind: 'text', text: 'Each side has a rack of red cups at the far end of the table, 10 in rows of 4, 3, 2 and 1 (or 6 in rows of 3, 2 and 1), the point toward the middle. You throw at the other side’s rack; when they throw, the view turns round to their end and you watch their ball come at yours.'},
            {kind: 'list', items: [
              'A ball that drops into a cup sinks it: the cup is taken away for the rest of the match. The gaps stay where they are.',
              'A ball that bounces off a rim, rolls off the table, stops on it, or drops into your own cups is a miss.',
              'Your name at the top shows how many cups you have left, with a small picture of your rack.',
            ]},
          ],
        },
        {
          id: 'balls-back',
          title: 'Balls back',
          blocks: [
            {kind: 'text', text: 'A turn is two throws. Sink both and you get the balls back: two more throws, straight away. It keeps going for as long as you sink both of every pair. The two balls between the names show which throw of the two you’re on.'},
          ],
        },
        {
          id: 'rerack',
          title: 'Rerack',
          blocks: [
            {kind: 'text', text: 'Once a match each, at the start of your turn or of a balls-back pair (not during redemption), you can ask for a rerack: the cups left in the rack you throw at move into a tight shape at the back, so there are no gaps to fall through.'},
            {kind: 'list', items: [
              'With 10 cups, a rerack is there at 6, 4, 3 or 2 cups left; with 6 cups, at 4, 3 or 2.',
              'The cups go into a triangle (6 and 3), a diamond (4) or a line pointing at you (2).',
              'Press **Rerack** under the table, **R** on a keyboard, or **Y** on a gamepad. When you can’t, the button says why.',
            ]},
          ],
        },
        {
          id: 'redemption',
          title: 'Redemption',
          blocks: [
            {kind: 'text', text: 'Sinking the other side’s last cup doesn’t win straight away. They get their redemption: they throw, again and again, until they miss.'},
            {kind: 'list', items: [
              'If they miss before clearing your cups, you win.',
              'If they sink every cup you have left, the match goes to overtime.',
            ]},
          ],
        },
        {
          id: 'overtime',
          title: 'Overtime and winning',
          blocks: [
            {kind: 'text', text: 'In overtime both racks start again with three cups each, in a triangle. The side that was redeemed throws first, and it plays the same way: two throws a turn, balls back, and redemption at the end. Overtime can happen again.'},
            {kind: 'list', items: [
              'Clear the other rack (and survive their redemption) to win.',
              'Running out of time twice in a row, leaving for more than 15 seconds, or giving up loses the match.',
            ]},
            {kind: 'text', text: 'In **Play again**, the same two play again and whoever lost throws first.'},
          ],
        },
        {
          id: 'house-rules',
          title: 'House rules',
          blocks: [
            {kind: 'text', text: 'Two optional rules, both off unless the room’s settings (or Play solo’s) turn them on. A bonus cup is the thrower’s pick, from the cups they throw at.'},
            {kind: 'list', items: [
              '**Bounce shots take two.** A ball that bounces on the table and then drops in takes its cup and one more.',
              '**Islands.** A cup no other standing cup touches is an island. Once a match, before a throw, press **Island** (**I** on a keyboard, **X** on a gamepad) and choose it. Sink that cup and you take a second one; sink a different cup and it counts as usual. **Take back** undoes the call before you throw.',
              'To pick a cup, tap it (the cups you can choose are lit), or use **Left** and **Right** with **Enter**, or the stick and **A** on a gamepad. If your time runs out, the loosest cup at the back is taken for you.',
              'When the extra cup would be the last one standing, it’s taken straight away.',
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'The throw clock',
          blocks: [
            {kind: 'text', text: 'Each throw has a clock, 15 seconds by default. When it runs out, a weak lob that misses is thrown for you. That’s a warning: a second time in a row and you lose the match. Throwing yourself clears it.'},
            {kind: 'text', text: 'A room can turn the clock off, but global rooms always play with one: with **None** set, they use 30 seconds. While a player is reconnecting, their clock waits.'},
          ],
        },
        {
          id: 'solo',
          title: 'Playing NotSoBot',
          blocks: [
            {kind: 'text', text: '**Play solo** in the room list, with Cup Toss picked, starts a match against NotSoBot right away, with 10 or 6 cups. It runs in your browser: no room, no throw clock. You throw first in your first match; after that, whoever lost does.'},
            {kind: 'list', items: [
              '**Easy** throws at any cup and often misses, and never reracks. **Normal** aims at the front cup and reracks once 4 or fewer are left. **Hard** aims where the cups stand closest together, so a near miss can still drop in, and sinks more than half its throws.',
              'Its throws have the same wobble as yours: the same table, the same ball.',
              'A match you leave unfinished is kept on that device: open Play solo with the same settings and **Continue** it.',
              'Matches against NotSoBot don’t add to your game points or your record. Your wins against each level and rack size are kept, on your account when you’re signed in.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes these, before a match starts or after one ends.'},
            {kind: 'facts', items: [
              {label: 'Cups', value: '**10** (the default) or **6** a side.'},
              {label: 'Throw clock', value: 'None, 15 (the default), 30 or 60 seconds a throw.'},
              {label: 'NotSoBot', value: 'In **Play solo** only, instead of the throw clock: **Easy**, **Normal** (the default) or **Hard**.'},
            ]},
            {kind: 'text', text: 'Pull back or Flick is your own setting, not the room’s: each player throws their own way.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, watching and points',
          blocks: [
            {kind: 'text', text: 'Rooms work the same as Flag Guesser’s: this server’s or global ones, a password or watch-only, the host and the creator, removing people and invites. See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for the details.'},
            {kind: 'list', items: [
              'A room has two seats. Everyone else watches the match live, from behind whoever is throwing.',
              'The host can fill the empty seat with a NotSoBot (Easy or Normal). A match against one adds no points.',
              'A win adds 12 to your [game points](guide:game-points), a tie 6 and a loss 3. A match that ends in under 12 throws adds none, but still counts in your record.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: '**Left** and **Right** (or **A** and **D**) aim. Hold **Space** or **Enter** to charge and let go to throw; **Escape** cancels the charge. **R** is Rerack and **I** calls Island. When picking a cup, Left and Right move between cups and Enter or Space chooses.'},
              {label: 'Gamepad', value: 'The left stick or d-pad aims. Hold **A** to charge and let go to throw. **Y** is Rerack and **X** calls Island. When picking a cup, the stick moves, **A** chooses and **B** stops. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },
    'dots-and-boxes': {
      title: 'Dots & Boxes',
      summary: 'Two to four players take turns drawing lines between pegs. Close a box to keep it and draw again. Most boxes wins.',
      quick: [
        'On your turn, draw one line between two pegs next to each other, across or down: tap between them.',
        'Draw the fourth side of a box and it’s yours, stamped with your seat’s number, and you draw again. One line can close two boxes at once.',
        'There’s no passing. Late in the match every line hands someone boxes, so give away the shortest chain you can.',
        'When every line is drawn, most boxes wins.',
        'Two to four seats. The host can fill free ones with NotSoBots, or play solo against one to three.',
        'With two players a win adds 12 to your [game points](guide:game-points), a tie 6, a loss 3. With three or four, 12 for first down to 3 for last.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Dots & Boxes is played in rooms in NotSoBot’s Discord Activity and on notsogames.com, like [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**.',
              'On the Games tab, pick **Dots & Boxes**.',
              'Press **Play** on a room with players waiting, use **Quick play**, make your own with **New room**, or press **Play solo** to play NotSoBot.',
              'With two to four seats filled, the host presses **Start game**: people, or people and [NotSoBots](guide:dots-and-boxes#bots). Everyone in the room then gets a seat; anyone who comes in after watches.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Drawing lines',
          blocks: [
            {kind: 'text', text: 'The board is a square of pegs. On your turn, tap anywhere between two pegs that sit next to each other, across or down, and a line is set in your seat’s colour. Point at a gap (or press and hold it) and the line shows faintly first; a box it would close is tinted too.'},
            {kind: 'text', text: 'On a keyboard, the arrow keys move between the gaps, **Enter** or **Space** draws, and **Home** jumps to a box you can close. A gamepad works the same: the d-pad or stick moves, **A** draws. **Start** is **Give up**, which asks first.'},
            {kind: 'tip', text: 'Every seat has a colour and a number. The number is on your name at the top and stamped in each box you close, so the board reads without the colours.'},
          ],
        },
        {
          id: 'boxes',
          title: 'Closing boxes',
          blocks: [
            {kind: 'list', items: [
              'The line that draws a box’s fourth side closes it: the box is yours, whoever drew its other three.',
              'Closing a box means you draw again, straight away. Close another and you go again, as long as you keep closing.',
              'A line between two boxes that each have three sides closes both at once.',
              'A line that closes nothing ends your turn.',
            ]},
          ],
        },
        {
          id: 'chains',
          title: 'Chains',
          blocks: [
            {kind: 'text', text: 'Early on, draw lines that don’t give a box a third side. Sooner or later there are none left, and every line hands the next player something: a chain of boxes they can close one after another.'},
            {kind: 'list', items: [
              'When you have to give boxes away, give the shortest chain.',
              'When you take a long chain, you can leave its last two boxes for the other player with one line down the middle. They take two, then have to open the next chain for you.',
              'There’s no passing, so the player who controls the last long chains usually wins.',
            ]},
          ],
        },
        {
          id: 'winning',
          title: 'Winning',
          blocks: [
            {kind: 'list', items: [
              'The match ends when every line is drawn. Most boxes wins; the others are placed by their boxes, and a tie shares the place.',
              'Running out of time twice in a row, leaving for more than 15 seconds, or giving up puts you out. With two players that loses the match. With three or four, your boxes stay on the board, the others play on, and you place last.',
              'The last player still in wins.',
            ]},
            {kind: 'text', text: 'In **Play again**, the player who placed last draws first.'},
          ],
        },
        {
          id: 'clock',
          title: 'The turn clock',
          blocks: [
            {kind: 'text', text: 'Each line has a clock, 15 seconds by default. When it runs out, a safe line is drawn for you, one that gives nobody a box if there is one. That’s a warning: a second time in a row and you’re out. Drawing a line yourself clears it.'},
            {kind: 'text', text: 'A room can turn the clock off, but global rooms always play with one: with **None** set, they use 30 seconds.'},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes these, before a match starts or after one ends.'},
            {kind: 'facts', items: [
              {label: 'Board', value: '**3×3**, **4×4** (the default), **5×5** or **6×6** boxes. With three or four players, 5×5 or 6×6 gives everyone more lines.'},
              {label: 'Turn clock', value: 'None, 15 (the default), 30 or 60 seconds a line.'},
              {label: 'NotSoBots', value: 'In **Play solo**, instead of the turn clock: one to three, on **Easy**, **Normal** (the default) or **Hard**. In a room, the host adds them in the lobby ([NotSoBot seats](guide:dots-and-boxes#bots)).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Playing NotSoBot',
          blocks: [
            {kind: 'text', text: '**Play solo** in the room list, with Dots & Boxes picked, starts a match against one to three NotSoBots right away. It runs in your browser: no room and no turn clock.'},
            {kind: 'list', items: [
              '**Easy** takes most boxes it sees and otherwise draws anywhere safe. **Normal** takes every box, gives away the shortest chain and counts chains. **Hard** also keeps control at the end by leaving you the last two boxes of a chain, and searches the endgame exactly.',
              'Matches against NotSoBot don’t add to your game points, your win record or your Dots & Boxes stats. Your wins at each level are saved to your account when you’re signed in.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'NotSoBot seats in rooms',
          blocks: [
            {kind: 'text', text: 'A room’s free seats can be filled with NotSoBots, so two friends can play a three-seat match, or one player can start without waiting. In the lobby, the host picks **Easy** or **Normal** and presses **Add NotSoBot**. The button on a NotSoBot’s row takes it out again.'},
            {kind: 'list', items: [
              'Room NotSoBots play on the server, in the room, where everyone sees them. Each line takes about a second, a little less for the next box in a chain, so you can follow it. They have no turn clock and never go out.',
              'Someone joining a lobby with every seat taken takes the newest NotSoBot’s place. Nobody joins during a match.',
              'NotSoBots never score: no points, no record and no stats. Players are placed against each other only. On your own with NotSoBots, the match adds no points and counts as a solo game in your record.',
              'Room NotSoBots play **Easy** or **Normal**. **Hard** is only in **Play solo**, in your browser.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, watching and points',
          blocks: [
            {kind: 'text', text: 'Rooms work the same as Flag Guesser’s: this server’s or global ones, a password or watch-only, the host and the creator, removing people and invites. See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for the details.'},
            {kind: 'list', items: [
              'A room has up to four seats. Everyone else watches the match live.',
              'With two players, a win adds **12** to your [game points](guide:game-points), a tie **6** and a loss **3**. With three, **12**, **8** and **3** by place; with four, **12**, **9**, **6** and **3**. Players tied for a place share the better one, and a match where everyone ties gives **6** each. A match with under half the board’s lines drawn adds none, but still counts in your record. So does a match with a guest in any seat (someone playing without signing in): nobody gets points, and the signed-in players’ records still count it.',
              'If the room’s creator or a moderator removes a player mid-match, that player is out, and nobody gets points for the match. You can’t remove a player you’re playing against: give up or close the room instead.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'The arrow keys move between the gaps, **Enter** or **Space** draws a line, and **Home** jumps to a box you can close.'},
              {label: 'Gamepad', value: 'The d-pad or left stick moves between the gaps and **A** draws. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },
    'sea-battle': {
      title: 'Sea Battle',
      summary: 'Two players hide ten ships each, then take turns firing into each other’s waters. A hit fires again. Sink the whole fleet first.',
      quick: [
        'First, lay out your ten ships: one of 4 squares, two of 3, three of 2 and four singles. They run straight across or down and never touch, not even at a corner. **Shuffle** places them for you.',
        'Then take turns firing at a square in the other player’s waters. An open ring is a miss, an amber mark with a cross a hit.',
        'A hit lets you fire again; a miss passes the turn.',
        'Hit every square of a ship and it sinks: it turns dark, and the water around it is marked, because no other ship can be there.',
        'Sink all ten of their ships first to win. In a **Salvo** room, each turn fires one shot for every ship you still have afloat.',
        'A win adds 12 to your [game points](guide:game-points), a tie 6, a loss 3.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Sea Battle is played in rooms in NotSoBot’s Discord Activity and on notsogames.com, like [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**.',
              'On the Games tab, pick **Sea Battle**.',
              'Press **Play** on a room with someone waiting, use **Quick play**, make your own with **New room**, or press **Play solo** to play NotSoBot.',
              'With both seats filled (a person or a [NotSoBot](guide:sea-battle#bots)), the host presses **Start game**. Anyone else in the room watches.',
            ]},
          ],
        },
        {
          id: 'placing',
          title: 'Laying out your fleet',
          blocks: [
            {kind: 'text', text: 'Both players place at the same time. Your waters are the big grid, ten squares by ten, with A to J across the top and 1 to 10 down the side. Your ships wait in a tray under it.'},
            {kind: 'list', items: [
              'The fleet is always the same ten: one ship of 4 squares, two of 3, three of 2 and four singles.',
              'Drag a ship from the tray onto your waters, or tap it and then tap a square. Drag a placed ship to move it, and tap it to turn it between across and down.',
              'Ships can’t touch each other, not even at a corner. A spot that would touch or overlap another ship shows a red halo and won’t take the ship.',
              '**Shuffle** lays out the whole fleet at random, **Clear** sends every ship back to the tray.',
              'Press **Ready** once all ten are placed. The other player’s seat says **Placing** or **Ready**, and the battle starts as soon as both are ready.',
            ]},
            {kind: 'tip', text: 'With a turn clock, placing has a clock too: 60 seconds. When it runs out, anyone without a fleet gets a shuffled one and the battle starts.'},
          ],
        },
        {
          id: 'firing',
          title: 'Firing',
          blocks: [
            {kind: 'text', text: 'On your turn, the big grid shows the other player’s waters. Tap a square to fire at it. Your own fleet is the small grid under it; tap it to look at it big until the turn changes. On the other player’s turn, the big grid switches to your fleet so you can watch their shots land. On a wide screen, both grids sit side by side.'},
            {kind: 'list', items: [
              'An open white ring is a miss: nothing there.',
              'An amber disc with a dark cross is a hit.',
              'A hit lets you fire again, straight away. A miss passes the turn.',
              'The last shot keeps a white outline on its square.',
              'You can’t fire at a square that’s already known.',
            ]},
            {kind: 'text', text: 'On a keyboard, the arrow keys move the aim, **Enter** or **Space** fires, and **Tab** moves between the grids. A gamepad works the same: the d-pad or stick aims, **A** fires, **LB** and **RB** swap the grids. While placing, **R** or **Y** turns a ship and **S** or **X** shuffles. **Start** is **Give up**, which asks first.'},
          ],
        },
        {
          id: 'sinking',
          title: 'Sinking ships',
          blocks: [
            {kind: 'list', items: [
              'When every square of a ship has been hit, it sinks. It shows as one dark scorched bar, so you can see its size.',
              'The squares around a sunk ship are marked as open water (a small dot), since ships never touch. No need to fire there.',
              'Their fleet’s tally beside the small grid shows which sizes are still afloat.',
            ]},
          ],
        },
        {
          id: 'salvo',
          title: 'Salvo rooms',
          blocks: [
            {kind: 'text', text: 'In a room set to **Salvo**, each turn fires one shot for every ship you still have afloat (never more than the squares left to fire at). Tap that many squares (each gets a number, tap again to take it back), then press **Fire**, or **F** on a keyboard, **X** on a gamepad.'},
            {kind: 'list', items: [
              'All the shots land together. Ships sunk by them sink after the whole salvo.',
              'The turn always passes, hit or miss.',
              'As your ships sink, your salvos shrink.',
            ]},
          ],
        },
        {
          id: 'winning',
          title: 'Winning',
          blocks: [
            {kind: 'list', items: [
              'The first player to sink all ten of the other’s ships wins.',
              'Running out of time twice in a row, leaving for more than 15 seconds, or giving up loses the match.',
            ]},
            {kind: 'text', text: 'At the end both fleets are shown, with the ships nobody found. In **Play again**, whoever lost fires first.'},
          ],
        },
        {
          id: 'clock',
          title: 'The turn clock',
          blocks: [
            {kind: 'text', text: 'Each turn has a clock, 30 seconds by default, and a hit starts a fresh one. When it runs out, a shot is fired for you at a random square (a whole salvo in a Salvo room). That’s a warning: a second time in a row and you lose. Firing yourself clears it.'},
            {kind: 'text', text: 'A room can turn the clock off, but global rooms always play with one: with **None** set, they use 30 seconds.'},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes these, before a match starts or after one ends.'},
            {kind: 'facts', items: [
              {label: 'Shots', value: '**Classic** (the default): one shot a turn, and a hit fires again. **Salvo**: one shot for every ship you have afloat, and the turn always passes.'},
              {label: 'Turn clock', value: 'None, 15, 30 (the default) or 60 seconds a turn.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Playing NotSoBot',
          blocks: [
            {kind: 'text', text: '**Play solo** in the room list, with Sea Battle picked, starts a match against NotSoBot right away, Classic or Salvo. It runs in your browser: no room and no turn clock.'},
            {kind: 'list', items: [
              '**Easy** fires at random until it hits, then finishes that ship. **Normal** also fires in a checkerboard by the smallest ship left and skips squares a ship can’t be in. **Hard** works out where every ship that’s left could still be and fires at the likeliest square.',
              'Matches against NotSoBot don’t add to your game points, your win record or your Sea Battle stats. Your wins at each level are saved to your account when you’re signed in.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'NotSoBot in rooms',
          blocks: [
            {kind: 'text', text: 'A room’s free seat can be filled with NotSoBot, so you can start without waiting. In the lobby, the host picks **Easy** or **Normal** and presses **Add NotSoBot**. The button on its row takes it out again.'},
            {kind: 'list', items: [
              'Room NotSoBots play on the server, where everyone sees them. Each shot takes about a second. They have no turn clock.',
              'Someone joining a lobby with both seats taken takes NotSoBot’s place. Nobody joins during a match.',
              'A match against a NotSoBot adds no points and counts as a solo game in your record. **Hard** is only in **Play solo**, in your browser.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, watching and points',
          blocks: [
            {kind: 'text', text: 'Rooms work the same as Flag Guesser’s: this server’s or global ones, a password or watch-only, the host and the creator, removing people and invites. See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for the details.'},
            {kind: 'list', items: [
              'A room has two seats. Everyone else watches the match live: both players’ waters and every shot, but never a ship that hasn’t been sunk.',
              'A win adds **12** to your [game points](guide:game-points), a tie **6** and a loss **3**. A match with under 20 shots fired in all adds none, but still counts in your record. So does a match with a guest in either seat (someone playing without signing in).',
              'If the room’s creator or a moderator removes a player mid-match, that player loses, and nobody gets points for the match.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'The arrow keys aim, **Enter** or **Space** fires and **Tab** moves between the grids. In a Salvo room, **F** fires the salvo. While placing, Enter or Space picks up a ship and drops it, **R** turns it, **S** shuffles and **Escape** puts a held ship back.'},
              {label: 'Gamepad', value: 'The d-pad or left stick aims and **A** fires. On a narrow screen, **LB** and **RB** swap the grids. In a Salvo room, **X** fires the salvo. While placing, **Y** turns a ship and **X** shuffles. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },
    'darts': {
      title: 'Darts',
      summary: 'Two players trade three-dart visits on a 3D bristle board. Count down from 501 or 301 on a double, close Cricket marks, or race Around the Clock.',
      quick: [
        'Each turn gives you a visit of three darts, thrown one after another.',
        'Throw either with **Flick** (swipe up toward the board; angle aims sideways and swipe speed controls height and power) or **Aim** (press on the board to steady the reticle, drag to adjust, and release). Switch styles under the board or in Settings.',
        '**501** (the default) and **301** count down to zero. You must finish on a **double** ring or the **inner bull** (50). Going below zero, to 1, or to 0 without a double is a **bust** that resets your visit.',
        '**Cricket** races to close **20, 19, 18, 17, 16, 15 and Bull** (three marks each: treble counts 3, double 2, outer bull 1, inner bull 2) while scoring extra points on numbers your opponent has not closed yet.',
        '**Clock** goes from **1** through **20** in order and finishes on the **bull**.',
        'A win adds 12 to your [game points](guide:game-points), a tie 6, a loss 3 (at least 12 scored darts in a match against another person).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Darts is played in rooms in NotSoBot’s Discord Activity and on notsogames.com, like [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or open NotSoBot from Discord’s app launcher and choose **Games**.',
              'Select **Darts** on the Games tab.',
              'Join an open seat, press **Quick play**, or start your own room with **New room**.',
              'Once two seats are filled (with a person or a NotSoBot), the host presses **Start game**. Anyone else entering watches.',
            ]},
            {kind: 'text', text: 'The board and dart flights render in 3D, so Darts needs WebGL turned on in your browser or device.'},
          ],
        },
        {
          id: 'throwing',
          title: 'Throwing',
          blocks: [
            {kind: 'text', text: 'Every visit gives you **three darts**. Each dart settles into the bristle before the next one is ready; striking a wire can kick a dart off the board for zero points.'},
            {kind: 'facts', items: [
              {label: 'Flick (default)', value: 'Swipe upward toward the board. Your swipe angle aims left or right, and your swipe speed sets elevation and velocity.'},
              {label: 'Aim', value: 'Press on the board to bring up the sight, hold steady to let your hand settle, drag onto the segment you want, and let go to release.'},
            ]},
            {kind: 'text', text: 'Switch between **Flick** and **Aim** anytime with the control under the board or in **Settings**. The keys for each are under [Keyboard and gamepad](guide:darts#keys).'},
            {kind: 'tip', text: '**Give up** (the flag button, or **Start** on a controller) concedes the match after confirmation.'},
          ],
        },
        {
          id: '501-and-301',
          title: '501 & 301',
          blocks: [
            {kind: 'text', text: 'Both players start at **501** (or **301**) and subtract every scored dart until they reach **0** exactly.'},
            {kind: 'list', items: [
              '**Double out:** the final dart that brings your score to 0 must land in a **double** outer ring or the **inner bull** (50).',
              '**Bust:** if a dart drops your score below 0, leaves **1** (since no double scores 1), or hits 0 without a double/inner bull, the entire three-dart visit is voided and your score returns to where the visit began.',
              '**Double in (optional):** when turned on in **301** or **501**, your throws do not start counting until you hit a double or inner bull.',
            ]},
          ],
        },
        {
          id: 'cricket',
          title: 'Cricket',
          blocks: [
            {kind: 'text', text: 'Cricket uses only numbers **15 through 20** plus the **bull**. Hit a number to earn marks toward closing it:'},
            {kind: 'list', items: [
              'A **single** adds 1 mark, a **double** adds 2 marks, and a **treble** adds 3 marks (closing the number in one dart). **Outer bull** adds 1 mark; **inner bull** adds 2.',
              '**3 marks** closes a number for you (`/` → `×` → `⊗` on the strip above the board).',
              'Once you close a number, further hits on it score points (**20**, **19**, ..., **25** for bull) as long as your opponent still has fewer than 3 marks on that number.',
              'You win the leg when all seven targets are closed by you and your Cricket points are at least equal to your opponent’s.',
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'Around the Clock',
          blocks: [
            {kind: 'text', text: 'Hit numbers **1 through 20** in strict numerical order, then finish on the **bull** (outer or inner bull both win).'},
            {kind: 'list', items: [
              'With **Doubles & trebles skip ahead** enabled (the default), hitting a double on your active number moves you forward **2** steps, and a treble moves you forward **3**.',
              'Skips never jump past the bull — you still need to hit the bull itself to finish.',
            ]},
          ],
        },
        {
          id: 'legs',
          title: 'Legs & match length',
          blocks: [
            {kind: 'text', text: 'Matches can be **1 leg**, **Best of 3** (first to 2), or **Best of 5** (first to 3). Whoever loses a leg throws first at the start of the next leg.'},
          ],
        },
        {
          id: 'checkout',
          title: 'Checkout hint',
          blocks: [
            {kind: 'text', text: 'When **Checkout hint** is turned on in **501** or **301** (and you are already opened if Double in is enabled), suggested finishes from **2 to 170** appear beside your visit strip so you can see the standard finish path for your remaining score and darts in hand.'},
          ],
        },
        {
          id: 'clock-timer',
          title: 'Turn clock',
          blocks: [
            {kind: 'text', text: 'Hosts can set **15s** (default), **30s**, **60s**, or **None** per throw (global rooms use at least **30s**). Letting the clock hit zero releases an automatic stray lob off the board; timing out twice in a row loses the match.'},
          ],
        },
        {
          id: 'solo',
          title: 'Playing NotSoBot',
          blocks: [
            {kind: 'text', text: 'Tap **Play solo** on Darts to practice against NotSoBot offline in your browser at **Easy** (~35 three-dart average), **Normal** (~55), or **Hard** (~75). Rooms also let you add Easy or Normal NotSoBots.'},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Rules', value: '501 (default), 301, Cricket, or Clock.'},
              {label: 'Match length', value: '1 leg (default), Best of 3, or Best of 5.'},
              {label: 'Double in', value: 'Off by default (available in 501 and 301).'},
              {label: 'Doubles & trebles skip ahead', value: 'On by default (available in Clock).'},
              {label: 'Turn clock', value: 'None, 15s (default), 30s, or 60s.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [
            {kind: 'text', text: 'Win: **12**, tie: **6**, loss: **3** [game points](guide:game-points) when the match reaches at least **12 scored darts** against another human player. Games against NotSoBots or solo matches do not award points.'},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'With **Flick**, **Left** and **Right** (or **A** and **D**) aim; hold **Space** or **Enter** to build power and let go to throw. With **Aim**, the arrow keys (or **WASD**) move the sight; hold Space or Enter to steady it and let go to throw. **Escape** cancels either.'},
              {label: 'Gamepad', value: 'The left stick or d-pad aims (up and down too with **Aim**). Hold **A** and let go to throw. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },
    'star-cluster-ball': {
      title: 'Star Cluster Ball',
      summary: 'Two players roll spheres uphill along a 5° tilted wooden slab into three seven-pocket cradles. Pot beside seated balls for 2× Adjacent or thread a single empty gap for 3× Gap.',
      quick: [
        'Roll uphill from your split launch lane with **Sling** (pull back behind your ball and release) or **Flick** (swipe upward). Press **Top** or `V` anytime to check pocket gaps from overhead.',
        'Three cradles sit uphill worth **1**, **2**, and **3** base points (`7` pockets each). An empty cradle pays **1× Breaker**; landing right beside a seated ball pays **2× Adjacent**; filling a 1-slot gap between two balls pays **3× Gap**.',
        'Score a **Breaker**, **2× Adjacent**, or **3× Gap** — or nudge a ball into a cradle — and you **keep rolling**. An **Isolated 1×** into a non-empty row or a miss ends your turn.',
        'A ball resting on the wood without rolling back is **perched**: your own perched ball gives you another roll, while freeing an opponent’s perched ball awards them any pot it drops into.',
        'In **2 halves** (default), both players swap launch lanes and ball colors at halftime. Ties trigger a alternating sudden-death **shootout**.',
        'A win adds 12 to your [game points](guide:game-points), a tie 6, a loss 3 (at least 8 scored rolls against another person).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Star Cluster Ball is played in rooms in NotSoBot’s Discord Activity and on notsogames.com, like [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or open NotSoBot from Discord’s app launcher and choose **Games**.',
              'Select **Star Cluster Ball** on the Games tab.',
              'Join an open seat, press **Quick play**, or start your own room with **New room**.',
              'Once two seats are filled (with a person or a NotSoBot), the host presses **Start game**. Anyone else entering watches.',
            ]},
            {kind: 'text', text: 'Both players share one inclined 5° wooden table divided at the foul line into a **left** launch lane and a **right** launch lane.'},
          ],
        },
        {
          id: 'rolling',
          title: 'Rolling & aiming',
          blocks: [
            {kind: 'text', text: 'Slide horizontally anywhere along your lane to choose your starting position, then release your ball uphill. Gravity pulls too-soft shots back down the ramp; hard bank shots ricochet off side cushions and metal dividers.'},
            {kind: 'facts', items: [
              {label: 'Sling (default)', value: 'Press behind the ball, pull downward to build power and angle your aim along the lane, then release to roll.'},
              {label: 'Flick', value: 'Swipe upward toward the cradles; your swipe angle sets the path and swipe speed sets power.'},
              {label: 'Top view (V)', value: 'Tap the view toggle under the score strip (or press V) to tilt down over the 21 pockets when eyeing tight gaps.'},
            ]},
            {kind: 'text', text: 'On a keyboard, `←` / `→` shift your lane position, **Q** / **E** turn the angle, and you hold **Space** to charge and let go to roll. Switch between **Sling** and **Flick** anytime below the board or in Settings.'},
            {kind: 'tip', text: 'Hosts can set the **Aim guide** to **Short line** (default), **Full arc** (previews the gravity curve), or **Off**.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Cradles & cluster bonuses',
          blocks: [
            {kind: 'text', text: 'All three arched cradles hold **7 pockets** stacked uphill at values **1**, **2**, and **3**. Both players share every ball seated on the table — opponents’ balls create 2× and 3× patterns for you too.'},
            {kind: 'list', items: [
              '**Breaker (1× base):** potting into a completely empty cradle scores 1× tier points and gives you **another roll**.',
              '**Adjacent (2× base):** potting directly next to one seated ball scores **2×** tier points (`2`, `4`, or `6`) and **continues your turn**.',
              '**Gap (3× base):** threading the open slot between two seated balls scores **3×** tier points (`3`, `6`, or `9`) and **continues your turn**.',
              '**Isolated (1× base):** potting at least two empty pockets away in a cradle that already has a ball scores 1× tier points and **ends your turn**.',
              '**Miss:** balls that roll off back down the table score nothing and **end your turn** (returning to the return box in Classic mode).',
            ]},
            {kind: 'tip', text: 'Openings that will trigger **2×** or **3×** glow in color inside their empty pockets as soon as it is your roll.'},
          ],
        },
        {
          id: 'perched',
          title: 'Perched balls',
          blocks: [
            {kind: 'text', text: 'A ball that comes to rest stalled on the sloped wood outside a pocket becomes **perched**.'},
            {kind: 'list', items: [
              'If your newly rolled ball stops **perched** without dropping in, your **turn continues** so you can bank it home or nudge your setup.',
              'Hitting an **opponent’s perched ball** into a pocket scores the pot for **the owner of that perched ball** — so be careful not to feed an opponent a free 2× or 3×!',
              'Knocking your own perched ball cleanly into a pocket scores normally for you and keeps your streak alive.',
            ]},
          ],
        },
        {
          id: 'economy',
          title: 'Ball supply & the Bell',
          blocks: [
            {kind: 'facts', items: [
              {label: '12-ball rack (default)', value: 'Each player receives a fixed rack of 12 balls per half. Once all 24 balls are rolled (or all 21 pockets fill), the half ends.'},
              {label: 'Classic + Bell', value: 'Both players share a 12-ball return pool at the bottom of the ramp. Missed rolls return to the supply, and potting the final ball rings the Bell to end the half immediately.'},
            ]},
          ],
        },
        {
          id: 'halves',
          title: 'Halves & tiebreaks',
          blocks: [
            {kind: 'text', text: 'A standard match runs **2 halves** (or **1 half** for a quick sprint). After Half 1 finishes, both cradles clear and players swap left/right launch lanes and ball colors so neither side keeps a bank-angle advantage.'},
            {kind: 'text', text: 'If the match score is tied at the end of the final half, play enters a sudden-death **shootout** where players alternate single rolls until one outscores the other on a round.'},
          ],
        },
        {
          id: 'clock',
          title: 'Turn clock',
          blocks: [
            {kind: 'text', text: 'Hosts can pick **None**, **15s**, **30s** (default), or **60s** per roll (global rooms enforce at least 30s). Letting the timer run out fires an automatic straight roll; timing out twice in a row forfeits the match.'},
          ],
        },
        {
          id: 'solo',
          title: 'Playing NotSoBot',
          blocks: [
            {kind: 'text', text: 'Tap **Play solo** on Star Cluster Ball to play offline in your browser against NotSoBot at **Easy**, **Normal**, or **Hard**. Rooms also let hosts fill the empty seat with an Easy or Normal NotSoBot.'},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Match length', value: '2 halves (default, with halftime lane swap) or 1 half.'},
              {label: 'Ball supply', value: '12-ball rack (default) or Classic + Bell.'},
              {label: 'Aim guide', value: 'Short line (default), Full arc, or Off.'},
              {label: 'Turn clock', value: 'None, 15s, 30s (default), or 60s.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [
            {kind: 'text', text: 'Win: **12**, tie: **6**, loss: **3** [game points](guide:game-points) when at least **8 rolls** have been played against another human player. Global rooms against NotSoBots adjust points by difficulty; server bot games and offline solo add none.'},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: '**Left** and **Right** (or **A** and **D**) move you along your lane, and **Q** and **E** turn the angle. Hold **Space** or **Enter** to charge and let go to roll. **V** switches the camera.'},
              {label: 'Gamepad', value: 'The left stick or d-pad moves you along your lane, and the right stick or **LB** and **RB** turn the angle. Hold **A** to charge and let go to roll. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },
    'bowling': {
      title: 'Bowling',
      summary: 'Roll down 39 maple boards through real oil patterns. Play 2 to 4 players in turns or simultaneous frames with optional bumpers, or bowl solo practice to 300.',
      quick: [
        'Choose **Flick** (swipe up to bowl) or **Aim & Meter** (line up your board, set hook, and hold & release the power swing). Press `V` or tap **Pin deck** anytime to inspect tough leaves up close.',
        'Read the **oil pattern**: **House** helps pull wide shots back into the pocket, **Flat** demands steady accuracy, and **Dry** makes your ball hook sharply across the boards.',
        'Knock all 10 pins on ball 1 for a **Strike (`X`)** (adds your next two rolls as bonus) or clear the rack on ball 2 for a **Spare (`/`)** (adds your next roll). Frame 10 grants up to **3 balls** on a strike or spare.',
        'Hosts can play classic **Turns** or **Simultaneous** pace where everyone bowls each frame concurrently, plus optional **Bumpers** (great for relaxed games — bumpers award `0` online points).',
        'Ties after the final frame go straight to a 1-ball **sudden-death roll-off**. Play offline **Solo Practice** (300 chase) or vs 1–3 NotSoBots.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Bowling is played in rooms for 2 to 4 seats (human players or NotSoBots) in NotSoBot’s Discord Activity and on notsogames.com.'},
            {kind: 'steps', items: [
              'Open **Games** in NotSoBot or visit **Rooms** on notsogames.com and pick **Bowling**.',
              'Join an open seat, press **Quick play**, or create a table with **New room**.',
              'With 2–4 seats filled, the host clicks **Start game**. Additional visitors join as spectators.',
            ]},
            {kind: 'text', text: 'Tap **Play solo** to enter Solo Practice on a private lane (0 opponents, chase 300) or bowl offline against 1 to 3 NotSoBots.'},
          ],
        },
        {
          id: 'rolling',
          title: 'Rolling & aiming controls',
          blocks: [
            {kind: 'text', text: 'Adjust your starting board along the foul line and roll across the 39 maple boards toward the range arrows and pins.'},
            {kind: 'facts', items: [
              {label: 'Flick (default)', value: 'Drag horizontally to line up on the foul line, then swipe upward cleanly toward the pocket; your swipe speed sets throw speed and lateral flick imparts hook.'},
              {label: 'Aim & Meter', value: 'Fine-tune your starting line and hook with sliders or arrow keys, then hold **Hold & Roll** (or Space) and release near the peak of the swing meter.'},
              {label: 'Pin deck view (V)', value: 'Tap **Pin deck** (or press V) to jump closer to the remaining pins before shooting a split or corner spare.'},
            ]},
            {kind: 'text', text: 'Switch between **Flick** and **Aim & Meter** anytime below the lane controls or in Settings.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Scoring & splits',
          blocks: [
            {kind: 'list', items: [
              '**Strike (`X`):** All 10 pins on the first ball of a frame. Scores 10 plus your next two balls.',
              '**Spare (`/`):** Clearing all remaining pins on the second ball. Scores 10 plus your next single ball.',
              '**Split (`○`):** Leaving non-adjacent pins standing with the headpin down (e.g. `7–10` or `4–10`). Picking it up tracks as a split conversion.',
              '**10th Frame (or 5th):** Getting a strike earns two bonus balls; getting a spare earns one bonus ball, up to a max score of **300** (or **150** in 5-frame matches).',
            ]},
          ],
        },
        {
          id: 'oil',
          title: 'Oil patterns',
          blocks: [
            {kind: 'text', text: 'Lanes hold a distinct coat of oil over the front 40 boards and transition toward bare dry maple near the deck:'},
            {kind: 'facts', items: [
              {label: 'House (default)', value: 'Heavier oil down the middle and dry outside boards create natural bounce-back toward the 1–3 (or 1–2) pocket.'},
              {label: 'Flat', value: 'Uniform oil across the lane — misses outside won’t hook back automatically, rewarding clean releases.'},
              {label: 'Dry', value: 'Minimal oil layer all the way down, giving early high-friction hook even on moderate spin.'},
            ]},
          ],
        },
        {
          id: 'bumpers',
          title: 'Bumpers',
          blocks: [
            {kind: 'text', text: 'Turning **Bumpers** on raises brass rails down both gutters so stray rolls rebound back into play instead of dropping into the gutter. Because bumpers prevent zero-pin gutter misses, matches with bumpers enabled award **0 online game points**.'},
          ],
        },
        {
          id: 'pace',
          title: 'Turns vs Simultaneous pace',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Turns (default)', value: 'Classic order: Seat 1 completes a frame on the shared lane, then Seat 2, and so on.'},
              {label: 'Simultaneous', value: 'Every bowler plays the active frame concurrently without waiting for others between shots; the match advances when everyone finishes the frame (or the frame timer expires).'},
            ]},
          ],
        },
        {
          id: 'rolloff',
          title: 'Sudden-death roll-off',
          blocks: [
            {kind: 'text', text: 'If top seats finish tied after regulation frames in a multiplayer or vs-bot match, tied players enter a **1-ball roll-off** on a fresh full rack (up to 5 rounds). Highest single roll wins.'},
          ],
        },
        {
          id: 'clock',
          title: 'Turn clock',
          blocks: [
            {kind: 'text', text: 'Hosts choose **None**, **20s**, **30s** (default), or **45s** (global rooms enforce a timer). Letting the clock expire submits an automatic zero-pin gutter roll.'},
          ],
        },
        {
          id: 'solo',
          title: 'Solo Practice & NotSoBots',
          blocks: [
            {kind: 'text', text: 'Tap **Play solo** and choose **Solo (0)** opponents to bowl alone on a private lane and track your personal best game, or add **1 to 3 NotSoBots** at **Easy** (~100 avg), **Normal** (~155 avg), or **Hard** (~205 avg).'},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Match length', value: '10 frames (default, max 300) or 5 frames (max 150).'},
              {label: 'Frame pace', value: 'Turns (default) or Simultaneous.'},
              {label: 'Oil pattern', value: 'House (default), Flat, or Dry.'},
              {label: 'Bumpers', value: 'Off (default) or Bumpers on (0 game points).'},
              {label: 'Aim guide', value: 'Short (default), Curve (shows predicted oil hook path), or Off.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [
            {kind: 'text', text: 'Standard room matches without bumpers award [game points](guide:game-points) by finishing place once at least **4 scored rolls** are played. Matches with **Bumpers** enabled or played offline solo award `0` points.'},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: '**Left** and **Right** (or **A** and **D**) move your starting board, **Up** and **Down** change the angle, and **Q** and **E** change the spin. Hold **Space** or **Enter** to charge and let go to roll. **V** switches the pin deck view.'},
              {label: 'Gamepad', value: 'The left stick or d-pad moves your starting board, the right stick changes the angle, and **LB** and **RB** change the spin. Hold **A** to charge and let go to roll. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },
    'cornhole': {
      title: 'Cornhole',
      summary: 'Toss dual-sided Slick & Stick bags across a 27-foot pitch. Play 1v1 Singles or 2v2 Doubles to 21 with cancellation scoring, Bust-21, and shifting frame wind.',
      quick: [
        'Each side throws **4 bags** per frame, alternating throws. The side with **honors** throws first; honors carry over if a frame ties.',
        'Flip between **Slick** (low-friction canvas that slides up the deck and pushes blockers) and **Stick** (grippy suede that stops dead on landing) before every throw.',
        'Score **3 pts** for a bag in the hole (even pushed in later) and **1 pt** for a bag staying on the board without touching the ground.',
        'Under **Cancellation scoring**, only the higher-scoring side adds the net difference (`|A - B|`). Enable **Bust-21** to reset overshoots back to `15` (or `11` in 15-pt matches).',
        'Play **Flick** (swipe straight up) or **Aim & Meter** (fine aim + loft + swing power bar). Press `V` or tap **Board** anytime to inspect blockers around the hole.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Cornhole supports **1v1 Singles** (2 seats) and **2v2 Doubles** (4 seats, partners seated opposite on seats 1 & 3 vs 2 & 4).'},
            {kind: 'steps', items: [
              'Open **Games** in NotSoBot or visit **Rooms** on notsogames.com and pick **Cornhole**.',
              'Join an open seat, add NotSoBots, or press **Quick play** to jump into a table.',
              'Choose target score (**21** or **15**), **Cancellation** vs **Straight** scoring, **Bust-21**, **Wind**, and **2v2 Doubles**, then click **Start game**.',
            ]},
            {kind: 'text', text: 'Tap **Play solo** to play **Vs NotSoBot** (1v1 or 2v2 Doubles) or **Solo Practice** to chase your best Points Per Round (PPR).'},
          ],
        },
        {
          id: 'pitch',
          title: 'Pitch & equipment',
          blocks: [
            {kind: 'text', text: 'Regulation ACL/ACO boards sit **27 ft** apart front-to-front on a `2×4 ft` sloped oak deck (`10°` pitch) with a **6 in** hole centered `9 in` down from the back edge. Stepping across the foul line or grounding a bag before it climbs the board scores **0** (ground fouls are cleared off the deck right away).'},
          ],
        },
        {
          id: 'bag-sides',
          title: 'Slick vs Stick bag sides',
          blocks: [
            {kind: 'text', text: 'With **Slick & Stick bags** enabled, tap the fabric toggle (or press `Tab` / `Q`) before throwing:'},
            {kind: 'facts', items: [
              {label: 'Slick', value: 'Tight-weave canvas (low friction). Slides cleanly into the hole and pushes resting blocker bags up the deck.'},
              {label: 'Stick', value: 'Brushed suede (high friction). Sticks where it touches down so you can drop defensive blockers right in front of the cup.'},
            ]},
          ],
        },
        {
          id: 'scoring',
          title: 'Cancellation scoring & Bust-21',
          blocks: [
            {kind: 'list', items: [
              '**Bag in the hole (`3 pts`):** Falls through the cup cleanly (**Airmail**), slides in on momentum (**Slide**), or gets pushed in by a later bag (**Push-in**).',
              '**Bag on the board (`1 pt`):** Finishes the frame resting on the deck without touching the turf first.',
              '**Cancellation (default):** Both teams add up their raw frame totals and **only the higher team adds `High - Low`**; ties award `0` net points.',
              '**Bust-21:** When enabled, exceeding the target (`21` or `15`) resets that side back to **15** (or **11**). Otherwise reaching or passing the target wins the match.',
            ]},
          ],
        },
        {
          id: 'doubles',
          title: '2v2 Doubles',
          blocks: [
            {kind: 'text', text: 'With **2v2 Doubles** turned on and **4 seats** filled, seats `1 & 3` form the Scarlet team and seats `2 & 4` form Indigo. Opposite ends throw each frame on odd vs even frames, sharing one team score and alternating honors cleanly.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Flick (default)', value: 'Swipe straight up from anywhere on the pitch — swipe direction sets horizontal aim and loft, and swipe speed sets power.'},
              {label: 'Aim & Meter', value: 'Use arrow buttons or `A`/`D` and `W`/`S` to line up your aim, step laterally with Step Left/Right (`Q`/`E`), then hold **Throw** (or Space) and release inside the power meter.'},
              {label: 'Board view (V)', value: 'Toggle **Pitcher / Board** view (or press `V`) anytime to judge blockers around the hole.'},
            ]},
          ],
        },
        {
          id: 'wind',
          title: 'Wind',
          blocks: [
            {kind: 'text', text: 'Hosts can set wind to **Off**, **Calm** (default gentle shifts), or **Breezy** (stronger gusts). Watch the wind ribbon in the HUD — wind stays constant across all 8 throws within a single frame and updates cleanly between frames.'},
          ],
        },
        {
          id: 'clock',
          title: 'Turn clock',
          blocks: [
            {kind: 'text', text: 'Hosts pick **None**, **20s**, **30s** (default), or **45s** per throw (global rooms enforce a timer). Expiring the timer automatically throws an off-target foul bag.'},
          ],
        },
        {
          id: 'solo',
          title: 'Solo Practice & NotSoBots',
          blocks: [
            {kind: 'text', text: 'Choose **Vs NotSoBot** (1v1 or 2v2 Doubles against Easy, Normal, or Hard bots) or **Solo Practice** to throw uninterrupted 4-bag frames and track your best PPR and wins.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [
            {kind: 'text', text: 'Room matches against human players or global NotSoBots award [game points](guide:game-points) by finishing place once at least **4 scored throws** are played.'},
          ],
        },
      ],
    },
    'lawn-darts': {
      title: 'Lawn Darts',
      summary: 'Lob weighted soft-tip darts with four fins into flat staked target rings across backyard turf. Play Classic cancellation to 21 or 5/7-frame Bullseye in 1v1 or 2v2 Doubles.',
      quick: [
        'Sides alternate throws from behind the foul line. In **Classic** mode each side throws **2 darts** per frame; in **Bullseye** mode each side throws **3 darts**.',
        'Darts lobbed high plant softly and stick upright in the turf; shallow flat throws skid along the grass and can deflect off planted darts.',
        'Classic scores **3 pts** for landing inside the ring (`+5` optional Bullseye bonus inside the center ring) and **1 pt** if neither side rings and yours is closest within `3.5 m`.',
        'Enable **Bust-21** in Classic to reset overshoots back to `15` (or `10` in a 15-pt match). Press `V` or tap **Ring View** anytime to inspect the landing zone.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Lawn Darts supports **1v1 Singles** (2 seats) and **2v2 Doubles** (4 seats, partners seated opposite on seats 1 & 3 vs 2 & 4).'},
            {kind: 'steps', items: [
              'Open **Games** in NotSoBot or visit **Rooms** on notsogames.com and pick **Lawn Darts**.',
              'Join a free seat, add NotSoBots, or press **Quick play**.',
              'Choose **Classic** (target **21** or **15**) or **Bullseye** (**5** or **7** frames), optional **Bust-21**, **Wind**, and **2v2 Doubles**, then press **Start game**.',
            ]},
          ],
        },
        {
          id: 'throwing',
          title: 'Throwing soft-tip darts',
          blocks: [
            {kind: 'text', text: 'Weighted soft-tip darts carry a rounded front bulb and four rear fins. Higher lofts descend steeply and plant vertically inside the rings; flatter fast throws skid forward on impact.'},
          ],
        },
        {
          id: 'modes',
          title: 'Classic vs Bullseye',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Classic (default)', value: '2 darts per side each frame with cancellation scoring toward 21 or 15.'},
              {label: 'Bullseye', value: '3 darts per side over 5 or 7 fixed frames with concentric 5 / 3 / 1 scoring; ties go to sudden-death extra frames.'},
            ]},
          ],
        },
        {
          id: 'scoring',
          title: 'Rings, cancellation & Bust-21',
          blocks: [
            {kind: 'list', items: [
              '**Classic Ringers (`3 pts`, or `5 pts` with Bullseye Bonus):** Landing cleanly inside the staked ring scores 3 pts (5 in the center target with the house rule on).',
              '**Closest (`1 pt`):** When no dart is ringed, the single closest dart within `3.5 m` scores 1 pt.',
              '**Cancellation & Bust-21:** Classic nets the difference `High - Low` per frame. Bust-21 drops scores over target back to `15` (or `10` in a 15-pt game).',
            ]},
          ],
        },
        {
          id: 'doubles',
          title: '2v2 Doubles',
          blocks: [
            {kind: 'text', text: 'With **2v2 Doubles** enabled and **4 seats** filled, seats `1 & 3` team up against `2 & 4` alternating frames cleanly across ends.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Flick (default)', value: 'Drag laterally to aim inside the box, then swipe up smoothly — speed sets distance and vertical steepness sets loft.'},
              {label: 'Aim & Meter', value: 'Use arrow buttons or `A`/`D`/`W`/`S` to adjust line and arc, `Q`/`E` to step sideways, then hold **Throw** (`Space`/`Enter`) and release on the bar.'},
              {label: 'Ring View (V)', value: 'Toggle **Pitcher / Ring View** (`V`) anytime to check planted darts around the ring.'},
            ]},
          ],
        },
        {
          id: 'wind',
          title: 'Wind',
          blocks: [
            {kind: 'text', text: 'Wind can be **Off**, **Calm** (default gentle frame breeze), or **Breezy**. Crosswinds and headwinds shift between frames and stay fixed for all throws in a frame.'},
          ],
        },
        {
          id: 'clock',
          title: 'Turn clock',
          blocks: [
            {kind: 'text', text: 'Hosts pick **None**, **20s**, **30s**, or **45s** per throw (global rooms require a clock). Expiring the timer auto-throws a wide miss.'},
          ],
        },
        {
          id: 'solo',
          title: 'Solo Practice & NotSoBots',
          blocks: [
            {kind: 'text', text: 'Play **Vs NotSoBot** (1v1 or 2v2 Doubles on Easy, Normal, or Hard) or **Solo Practice** to chase your best score and win streak.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [
            {kind: 'text', text: 'Room matches against human players or global NotSoBots award [game points](guide:game-points) by finishing place once at least **4 scored throws** are played.'},
          ],
        },
      ],
    },
    'bocce': {
      title: 'Bocce',
      summary: 'Roll Punto draws and loft high Volo spocks across crushed-shell gravel with oak bank boards. Toss the Pallino, measure the cluster, and race to 12 or 16.',
      quick: [
        'Each frame begins with the **honors** side tossing the small yellow **Pallino** past the centerline into the valid zone.',
        'Roll **Punto** draws (`Roll`) to hug the Pallino, or switch to **Volo spock** (`Spock`, `Q`/`E`) to loft through the air and blast rival balls away.',
        'Whoever is **Out** (further from the Pallino) keeps throwing until they take **In** or run out of balls.',
        'At frame end, only the **In** side scores **1 pt per ball** closer than the opponent’s nearest ball (plus `+1` each if **Kiss Bonus** is active).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Bocce supports **1v1 Singles** (2 seats, 4 balls each) and **2v2 Doubles** (4 seats, partners on seats 1 & 3 vs 2 & 4 with 2 balls per player).'},
            {kind: 'steps', items: [
              'Open **Games** in NotSoBot or **Rooms** on notsogames.com and choose **Bocce**.',
              'Pick **Target** (**12** or **16**), **Court** (**Standard 18 m** or **Compact 12 m**), optional **Kiss bonus**, and **2v2 Doubles**, then press **Start game**.',
            ]},
          ],
        },
        {
          id: 'pallino',
          title: 'Tossing the Pallino',
          blocks: [
            {kind: 'text', text: 'The side with frame honors gets **2 attempts** to land the Pallino past the centerline without hitting the backboard. Two faults auto-place the Pallino centered cleanly so play continues.'},
          ],
        },
        {
          id: 'shots',
          title: 'Punto Roll vs Volo Spock',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Roll (Punto)', value: 'Low smooth roll across crushed-shell gravel with optional subtle curve and clean oak-rail bank rebounds.'},
              {label: 'Spock (Volo)', value: 'Higher-arcing power throw designed to strike and scatter rival balls or knock the Pallino into a new pocket.'},
            ]},
          ],
        },
        {
          id: 'scoring',
          title: 'In / Out turn order & scoring',
          blocks: [
            {kind: 'text', text: 'After both sides have thrown at least one ball, the side whose closest ball is furthest from the Pallino (**Out**) must throw until they move closer (**In**) or empty their rack. Only the **In** side scores each ball closer than the rival’s best (`+1` extra per touching ball when **Kiss bonus** is enabled). Knocks sending the Pallino out of bounds void the frame.'},
          ],
        },
        {
          id: 'measure',
          title: 'Measure view',
          blocks: [
            {kind: 'text', text: 'Press **Measure** (or `M`) anytime during your turn to swing overhead into a live millimeter caliper view showing exact distances from every ball to the Pallino.'},
          ],
        },
        {
          id: 'doubles',
          title: '2v2 Doubles',
          blocks: [
            {kind: 'text', text: 'In **2v2 Doubles**, partners alternate throwing opposite halves and share the team’s 4 bocce balls per frame (2 balls per player).'},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Flick (default)', value: 'Swipe straight up across the court — aim line sets direction and swipe speed controls roll or lob power.'},
              {label: 'Aim & Meter', value: 'Fine-tune aim and curve with buttons or `A`/`D`/`W`/`S`, switch **Roll / Spock** (`Q`/`E`), then hold **Throw** (`Space`/`Enter`) and release on the bar.'},
              {label: 'Measure (M)', value: 'Tap **Measure** (`M`) anytime to switch to the overhead distance overlay.'},
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'Turn clock',
          blocks: [
            {kind: 'text', text: 'Hosts pick **None**, **20s**, **30s**, or **45s** per shot (global rooms enforce a timer).'},
          ],
        },
        {
          id: 'solo',
          title: 'Solo Practice & NotSoBots',
          blocks: [
            {kind: 'text', text: 'Challenge **NotSoBot** in 1v1 or 2v2 Doubles or play **Solo Practice** frames against varied Pallino spots.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [
            {kind: 'text', text: 'Room matches against humans or global NotSoBots award [game points](guide:game-points) by finishing place after at least **4 rolled balls**.'},
          ],
        },
      ],
    },
    'kubb': {
      title: 'Kubb (Viking Chess)',
      summary: 'Fling cylindrical birch batons across the grass to fell rival field kubbs and baseline kubbs, toss knocked kubbs back via Inkast, advance your throwing line, and topple the crowned King.',
      quick: [
        'Each side starts with **5 baseline kubbs** on its own baseline plus the central **4-peak crowned King**.',
        'On your turn, knock **all field kubbs** in the opposing half **before** hitting baseline kubbs — hitting a baseline early stands it back up (**Field-First rule**).',
        'Before your opponent throws, any kubbs you toppled must be tossed into your half (**Inkast**): you get 2 tries to land inside before they place a **Penalty kubb**.',
        'Stand knocked kubbs up where they landed to create a temporary **Advantage throwing line** closer to the centerline whenever field kubbs survive.',
        'Only after clearing every enemy field and baseline kubb may you throw your remaining batons at the **King** — toppling the King early forfeits the match immediately.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Kubb ("Viking Chess") plays **1v1 Singles** (2 seats) or **2v2 Doubles** (4 seats, partners on seats 1 & 3 vs 2 & 4).'},
            {kind: 'steps', items: [
              'Open **Games** in NotSoBot or **Rooms** on notsogames.com and select **Kubb**.',
              'Choose **Pitch size** (**Standard 5×8 m** or **Short 4×6 m**), **Inkast rule** (**Classic toss** or **Quick spot**), **2-4-6 opening**, **Wind**, and **2v2 Doubles**, then press **Start game**.',
            ]},
          ],
        },
        {
          id: 'pieces',
          title: 'Wooden pieces & pitch',
          blocks: [
            {kind: 'text', text: 'Played with natural birch square-prism kubbs with routed neck grooves (`5` per baseline), six cylindrical wooden batons, boundary corner stakes, and a taller square-prism **King** with a routed waist groove and **4-peak V-cut crown** on the centerline.'},
          ],
        },
        {
          id: 'turn-order',
          title: 'Batons, Field-First & Advantage Line',
          blocks: [
            {kind: 'list', items: [
              '**2-4-6 opening (default):** Turn 1 throws `2` batons, Turn 2 throws `4`, and every later turn throws all `6` batons (disable for 6 from turn 1).',
              '**Field-First:** Any standing **field kubbs** in the enemy half must be felled before their **baseline kubbs** count; knocking a baseline kubb prematurely immediately restores it.',
              '**Advantage line:** If standing field kubbs remain on your side when your turn starts, you step forward to throw from the closest standing field kubb line instead of your baseline.',
            ]},
          ],
        },
        {
          id: 'inkast',
          title: 'Inkast & Penalty Kubbs',
          blocks: [
            {kind: 'text', text: 'With **Classic Inkast**, the active team tosses every kubb knocked down by the opponent back across the centerline (`2` attempts each). In **Quick spot** mode, tap the overhead **Pitch Map** (`M`) to place them directly. Failing both Inkast attempts lets the opponent place a **Penalty kubb** anywhere on their attacking half (minimum half-baton clearance from stakes and the King).'},
          ],
        },
        {
          id: 'king',
          title: 'Felling the King',
          blocks: [
            {kind: 'text', text: 'Once an attacking team has toppled every opposing field and baseline kubb with batons still in hand, they throw at the **King** in the middle of the pitch to win the match. Striking down the King while any opposing kubb still stands results in an **instant loss**.'},
          ],
        },
        {
          id: 'doubles',
          title: '2v2 Doubles',
          blocks: [
            {kind: 'text', text: 'With **2v2 Doubles** and **4 seats**, teammates on seats `1 & 3` vs `2 & 4` alternate throwing from their side each turn.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Flick / Meter', value: 'Swipe up to fling an underhand tumbling baton (vertical flick distance controls range), or switch to **Meter** for keyboard (`A`/`D`/`W`/`S`, `Space`/`Enter`) precision.'},
              {label: 'Step left / right (Q / E)', value: 'Strafe laterally along your active throwing line to line up double-kubb hits.'},
              {label: 'View (V) & Pitch Map (M)', value: 'Press `V` to switch **Thrower / Field** view or `M` to open the tactical top-down **Pitch Map**.'},
            ]},
          ],
        },
        {
          id: 'wind',
          title: 'Wind',
          blocks: [
            {kind: 'text', text: 'Choose **Off**, **Calm** (default gentle shifts), or **Breezy**. Wind updates once per turn — watch the HUD wind ribbon before releasing high Inkast or King shots.'},
          ],
        },
        {
          id: 'clock',
          title: 'Turn clock',
          blocks: [
            {kind: 'text', text: 'Hosts pick **None**, **20s**, **30s**, or **45s** per throw/inkast (global rooms enforce a timer).'},
          ],
        },
        {
          id: 'solo',
          title: 'Playing NotSoBot',
          blocks: [
            {kind: 'text', text: 'Open **Play solo** to play 1v1 or 2v2 Doubles against Easy, Normal, or Hard NotSoBots directly in your browser.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [
            {kind: 'text', text: 'Room matches against humans or global NotSoBots award [game points](guide:game-points) by finishing place after at least **4 scored throws**.'},
          ],
        },
      ],
    },
    'bingo': {
      title: 'Bingo',
      summary: 'Everyone plays their own cards against one caller. Daub the numbers as they are drawn and call BINGO first: 75-ball cards with a pattern to complete, or 90-ball tickets with lines and a full house.',
      quick: [
        'A caller draws numbered balls from the blower one at a time. **Tap a number on your cards** when it is called to daub it. Called numbers stay marked on the rail so you can check.',
        'Complete the round\'s pattern on any card, then press **BINGO!** The first valid call opens a short claim window that anyone else who finished in time can join.',
        'A round win is worth **3 points** in 75-ball. In 90-ball, one line is worth **1**, two lines **2** and a full house **3**.',
        'Calling BINGO on a card that is not finished is a **false call**: with the lock on, that card sits out the next **3 balls**.',
        'Play up to **4 cards** at once. Choose how many before the match in the lobby, and swipe or tap between them in the round.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a game',
          blocks: [
            {kind: 'steps', items: [
              'Open **Games** in NotSoBot or visit **Rooms** on notsogames.com and pick **Bingo**.',
              'Choose **75-ball** or **90-ball**, the **Pattern** mode, the number of **Rounds** and the **Call speed**, then press **Start game**.',
              'Pick how many cards you want (**1 to 4**). Everyone chooses their own count, and NotSoBots fill the hall.',
            ]},
            {kind: 'text', text: 'Rooms hold up to **32 players**. Tap **Play solo** to play a hall of NotSoBots in your browser or the **Daily Card**.'},
          ],
        },
        {
          id: 'variants',
          title: '75-ball and 90-ball',
          blocks: [
            {kind: 'facts', items: [
              {label: '75-ball', value: 'A 5×5 card under B-I-N-G-O (B 1-15, I 16-30, N 31-45, G 46-60, O 61-75). The centre square is free. The round names a pattern and the first card to complete it wins.'},
              {label: '90-ball', value: 'A 3×9 ticket with 15 numbers and blanks, one number range per column. The round plays three prizes in order: **one line**, **two lines**, then **full house**. Play carries on after each prize until the full house is won.'},
            ]},
          ],
        },
        {
          id: 'patterns',
          title: 'Patterns (75-ball)',
          blocks: [
            {kind: 'list', items: [
              '**Line:** any row, column or diagonal.',
              '**Four Corners:** the four corner squares.',
              '**X:** both diagonals.',
              '**Frame:** the 16 squares around the edge.',
              '**Postage Stamp:** any 2×2 block in a corner.',
              '**Blackout:** every square on the card.',
            ]},
            {kind: 'text', text: 'The free centre always counts as daubed. The small counter on each card shows how many squares are still **to go** for the current pattern.'},
          ],
        },
        {
          id: 'draft',
          title: 'Pattern Draft',
          blocks: [
            {kind: 'text', text: 'With **Pattern Draft** on (the default), round 1 plays a **line**. After that, **the player who claimed first in a round picks the next round\'s pattern** from a short list during the reveal, and cannot repeat the pattern just played. If the picker runs out of the 10 seconds, the next pattern in the rotation is used instead.'},
            {kind: 'text', text: '**Rotating** plays Line, Four Corners, X, Frame, Postage Stamp and Blackout in that order, then starts over. **Fixed** plays one pattern every round, chosen under **House rules**.'},
          ],
        },
        {
          id: 'daubing',
          title: 'Daubing',
          blocks: [
            {kind: 'text', text: 'Tap (or press `Enter` on) a square whose number has been called to daub it. A square that has **not** been called will not take a daub. You can daub late as long as the number has been called, but the round will not wait for you.'},
            {kind: 'text', text: 'With **Auto-daub** (a house rule, off by default) every called number is daubed for you on every card, so only the BINGO call is up to you.'},
          ],
        },
        {
          id: 'claiming',
          title: 'Calling BINGO',
          blocks: [
            {kind: 'text', text: 'Press **BINGO!** on a card that completes the pattern. The first valid call opens a **claim window** that lasts until the next ball is due. Any other card that was complete at that ball joins the same win, and every winner scores the full points.'},
            {kind: 'text', text: 'A call is checked against the balls called when the window opened, so a number called after that cannot rescue it. If **False call lock** is on, a call on an unfinished card locks that card for the next 3 balls. Your other cards keep playing.'},
          ],
        },
        {
          id: 'speed',
          title: 'Call speed',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Relaxed', value: 'A ball every 6 seconds.'},
              {label: 'Normal', value: 'A ball every 4 seconds.'},
              {label: 'Quick', value: 'A ball every 2.5 seconds.'},
            ]},
            {kind: 'text', text: 'If nobody claims by the last ball, the round ends 15 seconds later with no winner.'},
          ],
        },
        {
          id: 'voice',
          title: 'Voice calls',
          blocks: [
            {kind: 'text', text: 'Each ball is called out loud in your language (English, Spanish or Portuguese). Turn it off with **Sound > Voice calls** in Settings. The balls still show on the rail and the called board.'},
          ],
        },
        {
          id: 'house-rules',
          title: 'House rules',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Fixed pattern', value: 'The pattern played every round when Pattern is **Fixed**.'},
              {label: 'Auto-daub', value: 'Called numbers are daubed for you on every card. Off by default.'},
              {label: 'False call lock', value: 'A false BINGO locks that card for 3 balls. On by default.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {kind: 'text', text: 'Choose **Bingo hall** to play 5 to 20 NotSoBots of mixed skill with the same rules and settings as a room, or the **Daily Card**. NotSoBots daub at their own speed, miss the odd number on Easy, and call BINGO the moment they finish.'},
          ],
        },
        {
          id: 'daily',
          title: 'Daily Card',
          blocks: [
            {kind: 'text', text: 'Every UTC day brings one **75-ball blackout** card, the same for everyone, at Normal speed. Daub all 24 numbers in as **few balls** as you can. Your best, your daub accuracy and your daily streak are saved to your account.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [
            {kind: 'text', text: 'Room matches award [game points](guide:game-points) by your final score. Bingo\'s records track rounds won, blackouts, full houses, your fastest BINGO and your daub accuracy.'},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'The arrow keys move over your card and **Space** or **Enter** daubs the square. **Tab** and **Shift+Tab** go to the next and previous card. **B** calls BINGO! and **C** opens the called board.'},
              {label: 'Gamepad', value: 'The d-pad or left stick moves over your card and **A** daubs. **B** or **Y** calls BINGO!, **X** opens the called board, and **LB** and **RB** go to the previous and next card.'},
            ]},
          ],
        },
      ],
    },
    'pool': {
      title: 'Pool',
      summary: 'Two players, or two teams of two, take turns at a pool table seen from above. Pot your group and then the 8 in the pocket you call, or play 9-ball and pot the 9.',
      quick: [
        'Two players (or two teams of two) take turns at the table. Your turn goes on while you pot a ball of yours on a legal shot.',
        'Drag on the cloth to aim the cue. Then pull the cue back from the cue ball and let go, or drag the power bar beside the table: pick one in Settings or under the table.',
        'Tap the small cue ball under the table to put spin on your shot: high to follow through, low to draw back, to one side for side spin.',
        '**8-ball** (the default): the first ball you pot after the break makes you **solids** (1-7) or **stripes** (9-15). Pot all of yours, then call a pocket and pot the 8 in it.',
        '**9-ball**: always hit the lowest-numbered ball on the table first. Pot the 9 on a legal shot to win.',
        'A foul (the cue ball potted, no ball hit, the wrong ball hit first, nothing reaching a cushion) gives the other side **ball in hand**: in 8-ball they put the cue ball anywhere behind the head string (a room or solo setting can allow anywhere on the table), in 9-ball anywhere on the table.',
        'A win adds 12 to your [game points](guide:game-points), a tie 6, a loss 3. Games against NotSoBot add none.',
      ],
      ruleSets: {
        '8ball': [
          'You (or your team) and the other side take turns at the table: the white cue ball and 15 numbered balls. Your turn goes on while you pot one of yours.',
          'Drag on the cloth to aim the cue, then pull it back from the cue ball and let go (or drag the power bar). Your shot must hit one of your own balls first.',
          'After the break the table is open: the first ball you pot makes you **solids** (1-7, all one colour) or **stripes** (9-15, a band of colour), and the other side gets the rest.',
          'Potting the cue ball, hitting nothing, or hitting one of theirs first is a foul: they get **ball in hand** and put the cue ball behind the head string (or anywhere, if the match’s Ball in hand setting says so).',
          'Pot all of yours, then call a pocket and pot the black 8 in it to win. The 8 too early, in another pocket, or with the cue ball following it in loses.',
        ],
        '9ball': [
          'You (or your team) and the other side take turns at the table: the white cue ball and balls 1 to 9. Your turn goes on while you pot any ball on a legal shot.',
          'Drag on the cloth to aim the cue, then pull it back from the cue ball and let go (or drag the power bar).',
          'The cue ball must hit the lowest-numbered ball on the table first. Anything that drops after that counts, wherever it goes.',
          'Potting the cue ball, hitting nothing, or hitting another ball first is a foul: the other side gets **ball in hand**. Three fouls in a row lose the rack.',
          'Pot the 9 on a legal shot, even on the break, to win.',
        ],
      },
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Pool is played in rooms in NotSoBot’s Discord Activity and on notsogames.com, like [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` in a channel, or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**.',
              'On the Games tab, pick **Pool**.',
              'Press **Play** on a room with a seat free, use **Quick play**, or make your own with **New room**.',
              'Once two players are in the room (four with **Doubles**), or the host has filled the empty seats with NotSoBots, the host presses **Start game**. Anyone else who comes in watches.',
            ]},
            {kind: 'text', text: 'You see the whole table from straight above, rails and pockets too: lying across the screen when it’s wide, running up it on a phone with the end you break from at the bottom. It’s drawn in 3D, so it needs a browser or device with WebGL turned on.'},
          ],
        },
        {
          id: 'shooting',
          title: 'Shooting',
          blocks: [
            {kind: 'text', text: 'On your shot the cue lies behind the cue ball. Drag anywhere on the cloth to swing it round: it points from the cue ball toward your finger. For fine aim, hold **Shift**, or drag a second finger while the first is down.'},
            {kind: 'text', text: 'Then the power, two ways; pick one under **Shot** in the Activity’s **Settings**, or with the switch under the table.'},
            {kind: 'facts', items: [
              {label: 'Pull back', value: 'The default. Press on the cue, drag it back away from the cue ball and let go: the further back, the harder the shot. Bring it back up to the ball to put it down without shooting.'},
              {label: 'Power bar', value: 'Drag down the bar beside the table and let go: the further down, the harder the shot.'},
            ]},
            {kind: 'text', text: 'On a keyboard, **Left** and **Right** aim (finely with **Shift**), hold **Space** or **Enter** to charge (the power rises, then falls back) and let go to shoot. On a gamepad, the left stick aims and the right stick aims finely; hold **A** to charge and let go to shoot, and **B** goes back.'},
            {kind: 'text', text: 'Every shot has a little wobble, more on a hard one, so a perfect line isn’t a sure pot.'},
            {kind: 'tip', text: '**Give up**, the flag at the top of the screen (on a phone, in the ⋮ menu; on a gamepad, **Start**), ends the match as a loss for you. It asks first, in a box with **Keep playing**.'},
          ],
        },
        {
          id: 'spin',
          title: 'Spin',
          blocks: [
            {kind: 'text', text: 'The small cue ball under the table is where your cue’s tip will hit it. Tap a point on it, or drag the dot, before you shoot; the middle is no spin.'},
            {kind: 'list', items: [
              'High: **follow**. The cue ball rolls on after it hits a ball.',
              'Low: **draw**. The cue ball comes back toward you.',
              'Left or right: **side spin**. It changes the angle the cue ball takes off a cushion.',
              'Spin goes back to the middle after every shot.',
              'On a keyboard, **S** turns the arrows to spin (press it again to aim); on a gamepad, **X**.',
            ]},
          ],
        },
        {
          id: 'eight-ball',
          title: '8-ball',
          blocks: [
            {kind: 'text', text: '8-ball is the default rule set. The 15 balls start in a triangle at the far end, the black 8 in its middle. The break is from behind the line across the near end (the head string): place the cue ball there, then shoot.'},
            {kind: 'list', items: [
              '**A legal break** pots a ball or sends at least four balls to a cushion. If it doesn’t, the other side picks: **Rerack** and break themselves, or **Play on** from where the balls lie.',
              'The 8 potted on the break: the balls are racked again and the same side breaks.',
              '**Open table:** after the break, the first ball potted on a legal shot picks your group, **solids** (1-7, all one colour) or **stripes** (9-15, a band of colour), and the other side gets the rest. Balls potted on the break don’t pick.',
              'Your turn goes on while you pot one of your own. On an open table, any ball but the 8 may be hit first.',
              'Under your name are your group’s balls still on the table. Once they’re all down, the 8 is yours.',
              'Only the 8 is called: every other ball counts wherever it drops.',
            ]},
            {kind: 'text', text: 'To shoot at the 8, first **call a pocket**: tap one of the six pockets (on a keyboard press **1** to **6**; on a gamepad, **Y** goes round them). Pot the 8 there to win the rack.'},
            {kind: 'text', text: 'Potting the 8 before your group is cleared, in another pocket than the one you called, or with the cue ball going down too, loses the rack.'},
          ],
        },
        {
          id: 'nine-ball',
          title: '9-ball',
          blocks: [
            {kind: 'text', text: 'With **Rules** set to **9-ball**, only balls 1 to 9 are on the table, in a diamond with the 1 at the front and the 9 in the middle.'},
            {kind: 'list', items: [
              'The cue ball must hit the **lowest-numbered ball** on the table first. The balls left show under the names, lowest first.',
              'Any ball potted on a legal shot keeps your turn, wherever it went: nothing is called.',
              'Pot the **9** on a legal shot to win the rack, on the break too, and even when another ball knocks it in.',
              'Three fouls in a row lose the rack. Your fouls in a row show beside your name.',
              'A 9 potted on a foul comes back to its spot at the far end.',
            ]},
          ],
        },
        {
          id: 'fouls',
          title: 'Fouls and ball in hand',
          blocks: [
            {kind: 'text', text: 'These are fouls, in both rule sets:'},
            {kind: 'list', items: [
              'The cue ball goes into a pocket (a scratch).',
              'The cue ball hits no ball.',
              'The first ball it hits isn’t one you may hit: one of the other side’s, the 8 before your group is cleared, or in 9-ball any but the lowest.',
              'Nothing is potted and no ball reaches a cushion after the cue ball hits one.',
              'The shot clock runs out.',
            ]},
            {kind: 'text', text: 'After a foul the other side has **ball in hand**: they put the cue ball down where it doesn’t touch another ball: in 8-ball behind the head string, the same line as the break, unless the **Ball in hand** house rule is set to Anywhere; in 9-ball anywhere on the table. Drag the cue ball where you want it; it shows faded where it can’t go, and the shot controls come back once it’s down. On a keyboard, **P** turns the arrows to moving it.'},
            {kind: 'text', text: 'Balls potted on a foul stay down, except that the 8 loses the rack, and in 9-ball the 9 comes back to its spot.'},
          ],
        },
        {
          id: 'aim-guide',
          title: 'The aim guide',
          blocks: [
            {kind: 'text', text: 'The room’s **Aim guide** setting picks how much help everyone gets while aiming. Everyone at the table and anyone watching sees the shooter’s guide live. It only ever shows what the cue ball hits first, never the whole shot, and aiming at a ball you may not hit first shortens the line in the warning colour with no ghost ball.'},
            {kind: 'facts', items: [
              {label: 'Full', value: 'The default. A line from the cue ball to the first ball or cushion it would hit, a ghost ball where they’d meet, and short lines for where that ball and the cue ball head after.'},
              {label: 'Short', value: 'The line and the ghost ball only.'},
              {label: 'Off', value: 'Just the cue.'},
            ]},
          ],
        },
        {
          id: 'doubles',
          title: 'Doubles',
          blocks: [
            {kind: 'text', text: 'With **Doubles** on and four seated, it’s two against two. Teams go by seat, every other one: the **Star team** and the **Moon team**, each with its mark beside its players’ names.'},
            {kind: 'list', items: [
              'Teammates take turns at the table by innings: an inning lasts while the team keeps potting, and the team’s next inning goes to the other partner. The table goes round first Star, first Moon, second Star, second Moon.',
              'The group, fouls in a row and ball in hand are the team’s.',
              'Empty seats can be NotSoBots. A match only adds points when there are people on both teams.',
            ]},
          ],
        },
        {
          id: 'races',
          title: 'Races',
          blocks: [
            {kind: 'text', text: 'With **Race to** set to 2 or 3, a match is several racks: the first side to win that many wins the match. The break takes turns, and between racks the table shows how the last one ended for a few seconds. Racks won show beside the names.'},
          ],
        },
        {
          id: 'clock',
          title: 'The shot clock',
          blocks: [
            {kind: 'text', text: 'Each shot has a clock, 45 seconds by default. When it runs out, it’s a foul: the other side gets ball in hand. That’s a warning: a second time in a row and you lose the match (in Doubles, NotSoBot takes over your seat instead). Shooting yourself clears it.'},
            {kind: 'text', text: 'A room can turn the clock off, but global rooms always play with one. While a player is reconnecting, their clock waits.'},
          ],
        },
        {
          id: 'solo',
          title: 'Playing NotSoBot',
          blocks: [
            {kind: 'text', text: '**Play solo** in the room list, with Pool picked, starts a match against NotSoBot right away: 8-ball or 9-ball, a single rack or a race to 2 or 3, and **Doubles** if you like (you and a NotSoBot partner against two NotSoBots). It runs in your browser: no room, no shot clock, and **House rules** for the aim guide (Off is the Hard way) and 8-ball’s ball in hand. You break in your first match; after that, the side that lost does.'},
            {kind: 'list', items: [
              '**Easy** pots about a third of what it goes for. **Normal** pots about half and plays for its next shot. **Hard** pots three in four, tries banks off a rail, places the cue ball for its next shot, and plays a safety when nothing’s on.',
              'Its shots run on the same table as yours, with the same rules: fouls give you ball in hand.',
              'A match you leave unfinished is kept on that device: open Play solo with the same settings and **Continue** it.',
              'Matches against NotSoBot don’t add to your game points or your record. Your wins against each level and rule set are kept, on your account when you’re signed in. Giving up counts as a loss.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes these, before a match starts or after one ends.'},
            {kind: 'facts', items: [
              {label: 'Rules', value: '**8-ball** (the default) or **9-ball**.'},
              {label: 'Race to', value: '**1** rack (the default), **2** or **3**.'},
              {label: 'Shot clock', value: 'None, 30, 45 (the default) or 60 seconds a shot.'},
              {label: 'Aim guide', value: '**Full** (the default), **Short** or **Off**.'},
              {label: 'Ball in hand', value: '8-ball only. **Behind the line** (the default) or **Anywhere**: where the cue ball goes after a foul. 9-ball is always anywhere.'},
              {label: 'Doubles', value: 'Off by default. Two against two; it needs four seated.'},
            ]},
            {kind: 'text', text: 'Pull back or Power bar is your own setting, not the room’s: each player shoots their own way.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, watching and points',
          blocks: [
            {kind: 'text', text: 'Rooms work the same as Flag Guesser’s: this server’s or global ones, a password or watch-only, the host and the creator, removing people and invites. See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for the details.'},
            {kind: 'list', items: [
              'A room has two seats, or four with Doubles. Everyone else watches the match live.',
              'The host can fill empty seats with NotSoBots (Easy or Normal). They never get points.',
              'A win adds **12** to your [game points](guide:game-points), a tie **6** and a loss **3**. A match that ends in under 6 shots in all adds none, but still counts in your record. So does a match with people on only one side, or with a guest in a seat (someone playing without signing in).',
              'Leaving for more than 15 seconds, or giving up, loses the match. If the room’s creator or a moderator removes a player mid-match, that player loses, and nobody gets points for the match.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: '**Left** and **Right** aim, finely with **Shift**. Hold **Space** or **Enter** to charge and let go to shoot; **Escape** cancels. **S** opens spin, where the arrows move the cue tip and Space or Enter goes back. **P** moves the ball in hand: the arrows move it and Space or Enter puts it down. To call a pocket, press **1** to **6**, or **Up** and **Down**.'},
              {label: 'Gamepad', value: 'The left stick or d-pad aims, and the right stick aims finely. Hold **A** to charge and let go to shoot; **B** cancels. **X** opens spin and **Y** picks the next pocket when calling. With ball in hand, **B** starts moving it and **A** puts it down. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },
    'mahjong': {
      title: 'Mahjong',
      summary: 'Classic 4-player Hong Kong Mahjong — draw, claim Chow/Pung/Kong, and build hands meeting the table’s minimum faan.',
      quick: [
        'Four seats play across an **East round** or a **Full** 4-wind match. Dealer receives **14 tiles**, the other three receive **13**.',
        'Any drawn Flower (`1f`–`4f`) or Season (`5f`–`8f`) is laid aside automatically and replaced from the back of the wall.',
        'Make **4 melds + 1 pair** (Chow = run of three in one suit, Pung = three matching tiles, Kong = four of a kind), or **Seven pairs** (if enabled) / **Thirteen orphans**.',
        'When someone discards, anyone may call **Win** (`W`), **Pung** (`P`), or **Kong** (`K`). Only the next player clockwise may call **Chow** (`C`).',
        'A winning hand needs at least the room’s **minimum faan** (default **3 faan**, capped at **10** or **13**).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a table',
          blocks: [
            {kind: 'text', text: 'Hong Kong Mahjong always seats **4 players** (humans and/or NotSoBots). Fill empty seats with NotSoBots or invite friends, then press **Start**.'},
          ],
        },
        {
          id: 'tiles',
          title: 'The 144 tiles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Suits (108)', value: 'Characters (`1m`–`9m`), Dots (`1p`–`9p`), and Bamboo (`1s`–`9s`), four copies of each.'},
              {label: 'Winds (16)', value: 'East, South, West, North (`1z`–`4z`), four copies of each.'},
              {label: 'Dragons (12)', value: 'White, Green, Red (`5z`–`7z`), four copies of each.'},
              {label: 'Bonus (8)', value: 'Four Flowers (`1f`–`4f`) and four Seasons (`5f`–`8f`), auto-replaced with a fresh draw.'},
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Turns and discards',
          blocks: [
            {kind: 'steps', items: [
              'Your turn starts by automatically drawing a tile from the live wall (14 tiles in hand + open melds).',
              'If you complete a winning hand, press **Win** (`W`) for self-draw (*Zi Mo*), declare a concealed/added **Kong** (`K`), or pick any tile to **Discard**.',
              'Discards land in your pond in order; each other seat briefly gets a claim window.',
            ]},
          ],
        },
        {
          id: 'claims',
          title: 'Claims and priority',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Win (Sek Wu)', value: 'Highest priority; claims the discard to win the hand (head-bump goes to the nearest claimant in turn order).'},
              {label: 'Pung / Kong', value: 'May be claimed from any opponent when holding 2 or 3 matching tiles.'},
              {label: 'Chow (Seung)', value: 'May only be claimed by the player to the discarder’s right (next in turn order).'},
              {label: 'Robbing the Kong', value: 'When a player upgrades an exposed Pung into a Kong, any player who can win on that tile may claim it.'},
            ]},
          ],
        },
        {
          id: 'winning',
          title: 'Minimum faan and winning',
          blocks: [
            {kind: 'text', text: 'Your complete hand must meet or exceed the room’s **minimum faan** (`1` or `3`). Chicken hands (`0 faan`) are only playable if the room has `min_faan` set to `0`—standard tables require **3 faan** or **1 faan**.'},
          ],
        },
        {
          id: 'faan',
          title: 'Common faan values',
          blocks: [
            {kind: 'facts', items: [
              {label: '1 faan', value: 'Common hand (*Ping Wu*), Self-draw (*Zi Mo*), Concealed hand, Dragon pung, Seat wind, Prevailing wind, Own flower/season, No bonus.'},
              {label: '2 faan', value: 'All flowers or all seasons (if matching own bonus counts stack).'},
              {label: '3 faan', value: 'All Pungs (*Deoi Deoi Wu*), Mixed one suit (*Wan Jat Sik*).'},
              {label: '4–7 faan', value: 'Seven pairs (4, when enabled), Small three dragons (5), Pure one suit (*Cing Jat Sik*, 7).'},
              {label: 'Limit hands (cap)', value: 'Great three dragons, Small/Great four winds, All honours, All terminals, Thirteen orphans, Nine gates, Four concealed pungs, All kongs, Heavenly/Earthly hand.'},
            ]},
          ],
        },
        {
          id: 'flowers',
          title: 'Flowers and Seasons',
          blocks: [
            {kind: 'text', text: 'Seat numbers match wind order (**East = 1**, **South = 2**, **West = 3**, **North = 4**). Drawing your matching Flower or Season scores **+1 faan** each; holding zero bonus tiles also awards **+1 faan**.'},
          ],
        },
        {
          id: 'helper',
          title: 'Wait helper and Auto-pass',
          blocks: [
            {kind: 'text', text: 'When enabled, the **Wait helper** shows which tiles complete your hand, how many remain unseen, and their total faan (marking waits that only meet minimum faan on self-draw). You can also toggle **Auto-pass** to skip Chows or all non-winning calls automatically.'},
          ],
        },
        {
          id: 'settings',
          title: 'Room settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Match length', value: 'East round (default) or Full (4 prevailing winds).'},
              {label: 'Minimum faan', value: '1 or 3 faan (default).'},
              {label: 'Faan cap', value: '10 faan (default) or 13 faan limit.'},
              {label: 'Seven pairs', value: 'Off (default) or On (4 faan).'},
              {label: 'Wait helper', value: 'On (default) or Off.'},
              {label: 'Timers', value: 'Claim window (4s / 6s / 10s) and Turn clock (None / 15s / 30s / 60s).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {kind: 'text', text: 'Play a full 4-seat Hong Kong Mahjong table locally in your browser against three NotSoBots (**Easy**, **Normal**, or **Hard**) with automatic local save and resume.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms and game points',
          blocks: [
            {kind: 'text', text: 'All rooms seat 4 players (bots can fill open seats). Game points award **12 / 9 / 6 / 3** by finishing place when at least two human players sit at the table.'},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: '**Left** and **Right** move along your hand. **Enter** or **Space** picks a tile and a second press discards it; **Escape** lets it go. When a call is offered, **W** wins, **K** is Kong, **P** is Pung, **C** is Chow, and **Space** or **Escape** passes. On your turn, **W** wins on your own draw and **K** declares a Kong.'},
              {label: 'Gamepad', value: 'On your turn, the d-pad or left stick moves, **A** presses and **B** goes back. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },
    'riichi': {
      title: 'Riichi Mahjong',
      summary: 'Authentic 4-player Japanese Riichi Mahjong with Red Fives, furiten tracking, dora/ura-dora, han/fu scoring, and Coach mode.',
      quick: [
        'Four seats start at **25,000 points** and play across an **East (`Tonpuusen`)** or **South (`Hanchan`)** match. Uses **136 tiles** (no flowers or seasons).',
        'Every winning hand needs at least **1 Yaku** (Dora and Red Fives add han once you have a Yaku). Calling **Chi**/**Pon**/**open Kan** opens your hand and locks you out of closed-only Yaku.',
        'Declare **Riichi** when closed and in tenpai by betting **1,000 points**: it grants **+1 han**, unlocks **Ura-dora**, and locks your hand until you win or draw.',
        'Watch out for **Furiten**: you cannot win by **Ron** if any of your waits sits in your own discards or if you skipped a winning discard.',
        'Use **Rules & waits** (or **Coach** in friend/solo rooms) and the in-game **Yaku** reference sheet to learn waits, yaku, and safe discards.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a table',
          blocks: [
            {kind: 'text', text: 'Riichi Mahjong seats **4 players** (humans and/or NotSoBots), each starting with **25,000 points**. Fill open seats with NotSoBots or invite friends, then press **Start**.'},
          ],
        },
        {
          id: 'tiles',
          title: 'The 136 tiles and Red Fives',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Suits (108)', value: 'Characters (`1m`–`9m`), Dots (`1p`–`9p`), and Bamboo (`1s`–`9s`), four copies each.'},
              {label: 'Red Fives (Aka Dora)', value: 'By default one `5m`, `5p`, and `5s` is a Red Five (`+1 han` dora when used). Can be disabled in settings.'},
              {label: 'Winds & Dragons (28)', value: 'East, South, West, North (`1z`–`4z`) and White, Green, Red Dragons (`5z`–`7z`), four copies each.'},
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Turns, calls, and Kuikae',
          blocks: [
            {kind: 'steps', items: [
              'Draw automatically from the live wall (the last **14 tiles** form the dead wall for Dora and Kan replacements).',
              'Build 4 melds + 1 pair, **Seven Pairs** (`Chiitoitsu`), or **Thirteen Orphans** (`Kokushi Musou`).',
              'Claim **Ron** (`R`), **Pon** (`P`), or **open Kan** (`K`) from anyone; call **Chi** (`C`) only from the player to your left.',
              'Swap-calling (**Kuikae**) is disallowed: after calling **Chi** or **Pon**, you cannot immediately discard that exact tile or the opposite sequence end.',
            ]},
          ],
        },
        {
          id: 'riichi',
          title: 'Declaring Riichi and Ippatsu',
          blocks: [
            {kind: 'text', text: 'With a **closed hand** (`Kan_closed` stays closed), at least **1,000 points**, and **4+ live wall tiles** remaining, arm **Riichi** before discarding into **tenpai**. Your Riichi stick sits in the center pot until the next winner collects it.'},
            {kind: 'list', items: [
              '**Ippatsu (`+1 han`):** Win before your next discard without any player making a call in between.',
              '**Double Riichi (`2 han`):** Declare Riichi on your very first uninterrupted discard.',
            ]},
          ],
        },
        {
          id: 'yaku',
          title: 'Yaku requirement',
          blocks: [
            {kind: 'text', text: 'Unlike some casual rulesets, a Riichi hand **must contain at least 1 Yaku** to win by Ron or Tsumo. Open the **Yaku** sheet button above the table any time to browse all 42 Yaku and their closed/open han values.'},
          ],
        },
        {
          id: 'furiten',
          title: 'Furiten rules',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Discard Furiten', value: 'Any of your current waits is already in your own discard pond — **Tsumo only**.'},
              {label: 'Temporary Furiten', value: 'You passed a winning discard (or a tile went unclaimed) — Ron stays blocked until your next discard.'},
              {label: 'Riichi Furiten', value: 'Passing a winning tile after declaring Riichi puts you in permanent furiten for the rest of that hand (**Tsumo only**).'},
            ]},
          ],
        },
        {
          id: 'dora',
          title: 'Dora and Ura-dora',
          blocks: [
            {kind: 'text', text: 'The tile next in cycle after each revealed Dora indicator in the center awards **+1 han** each (new indicators flip on Kans). Winning under Riichi reveals matching **Ura-dora** indicators underneath.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Han, Fu, Limits, and special draws',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Limits', value: 'Mangan (`2,000` base), Haneman (`3,000`), Baiman (`4,000`), Sanbaiman (`6,000`), Kazoe / Yakuman (`8,000`).'},
              {label: 'Honba counters', value: 'Dealer wins or draws add Honba sticks worth **+300 pts** per counter to the next win.'},
              {label: 'Nagashi Mangan', value: 'At exhaustive draw, if all your discards were terminals/honours and none were called, you score Mangan (when enabled).'},
              {label: 'Abortive draws', value: 'Supports **Nine Terminals** (`Kyuushu Kyuuhai`), **Four Winds**, **Four Riichis**, **Four Kans**, and **Triple Ron**.'},
            ]},
          ],
        },
        {
          id: 'helper',
          title: 'Rules helper and Coach mode',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Rules & waits', value: 'Highlights tenpai discards, live unseen wait counts, Yaku warnings, furiten banners, and clickable glossary chips (allowed in global rooms).'},
              {label: 'Coach mode', value: 'Adds shanten/ukeire efficiency picks, discard danger badges (`Safe`, `Suji`, `One-chance`, `Risky`), and deal-in recaps (private rooms & solo).'},
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Room settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Length & Red Fives', value: '**East** (default) or **South** (`Hanchan`); **3 Red Fives** (default) or None.'},
              {label: 'House toggles', value: '**Open Tanyao** (On), **Double Yakuman** (Off), and **Nagashi Mangan** (On).'},
              {label: 'Pace & Help', value: 'Quick (`5s+20s`), Normal (`10s+40s`), Relaxed (`20s+90s`), or No timer (private only). Global rooms cap help at **Rules & waits**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {kind: 'text', text: 'Play a full 4-seat Riichi Mahjong table in your browser against three NotSoBots (**Easy**, **Normal**, or **Hard**) with Coach mode available and automatic local save and resume.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms and game points',
          blocks: [
            {kind: 'text', text: 'All rooms seat 4 players (bots can fill empty seats). Game points award **12 / 9 / 6 / 3** by finishing place when at least two human players sit at the table.'},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: '**Left** and **Right** move along your hand. **Enter** or **Space** picks a tile and a second press discards it; **Escape** lets it go. When a call is offered, **R** is Ron, **K** is Kan, **P** is Pon, **C** is Chi, and **Space** or **Escape** passes. On your turn, **T** is Tsumo, **R** turns Riichi on or off and **K** is Kan.'},
              {label: 'Gamepad', value: 'On your turn, the d-pad or left stick moves, **A** presses and **B** goes back. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },
    'rummage': {
      title: 'Rummage',
      summary: 'Spot hidden objects tucked across cluttered illustrated dioramas before everyone else. Play Race, Scramble, Free Play, or today’s UTC Daily.',
      quick: [
        'Each round hides **6 to 14 target objects** among decoys across one of five illustrated scenes (**Desk**, **Attic**, **Kitchen**, **Beach**, or **Space**).',
        'In **Race** mode, everyone searches the same seeded layout on their own clock; fastest clear and first-finder bonuses win.',
        'In **Scramble** mode, everyone shares one board: the first player to tap each object claims its points, and a wrong tap locks you out for **1.5 seconds**.',
        'Zoom in (`1×–2.6×`) with pinch, scroll wheel, or `+/-`, and drag around furniture props to check corners.',
        'Misses in Race add **3 seconds**, and your single **Hint** adds **15 seconds**. Clearing rooms adds to your [game points](guide:game-points).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting',
          blocks: [
            {kind: 'text', text: 'Rummage runs in NotSoBot’s Discord Activity and on notsogames.com — solo against the clock, in today’s shared **UTC Daily**, or in multiplayer rooms.'},
            {kind: 'steps', items: [
              'Pick **Rummage** from the Games catalog.',
              'Choose **Play solo** for today’s UTC Daily or a custom diorama, or start a room to play **Race** or **Scramble** with others.',
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Race vs Scramble',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Race (default)', value: 'Everyone searches an identical seeded diorama independently. First to tap a target earns a first-finder bonus; final places rank by clear time + penalties.'},
              {label: 'Scramble', value: 'One shared board with live claims: tapping an item claims it for everyone and awards points (plus streak bonus). Wrong taps lock you out for 1.5 s.'},
            ]},
          ],
        },
        {
          id: 'clues',
          title: 'Clue styles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Silhouettes', value: 'The clue bar displays clean dark outlines of each object to spot.'},
              {label: 'Names', value: 'Shows the written name of every target object.'},
              {label: 'Themed prompts', value: 'Every target satisfies an unambiguous prompt such as color groups, categories, or the odd one out.'},
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Zoom, pan, and controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Pointer & touch', value: 'Tap or click to claim an object. Pinch or scroll wheel to zoom in up to `2.6×`, and drag when zoomed to pan around furniture.'},
              {label: 'Keyboard', value: 'Arrow keys move the brass loupe reticle, `Enter`/`Space` taps, `H` triggers a hint, `+`/`-`/`0` zoom.'},
              {label: 'Gamepad', value: 'Left stick steers the reticle, **A** taps, **Y** requests a hint, **LB/RB** zooms.'},
            ]},
          ],
        },
        {
          id: 'hints',
          title: 'Hints and penalties',
          blocks: [
            {kind: 'list', items: [
              'In **Race** and **Solo**, each wrong tap adds **3 seconds** to your time.',
              'Each round allows **1 Hint**, glowing a warm search ring around an unfound target at a cost of **15 seconds**.',
              'In **Scramble**, hints are disabled and a wrong tap triggers a **1.5-second** miss lockout instead.',
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Solo and UTC Daily',
          blocks: [
            {kind: 'text', text: '**UTC Daily** rotates scene, clue style, and size every midnight UTC on the same seed for everyone. Best clear times and Daily streaks save to your account when signed in.'},
          ],
        },
        {
          id: 'settings',
          title: 'Room settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Mode & Clues', value: '**Race** or **Scramble**; **Silhouettes**, **Names**, or **Themed**.'},
              {label: 'Scene & Size', value: '**Random** or fixed diorama; **Quick** (6), **Standard** (10), or **Crowded** (14) targets.'},
              {label: 'Rounds & Bots', value: '**1**, **3**, or **5** scenes per match. Up to 3 NotSoBots (**Easy** or **Normal**) can fill seats cleanly without taking points.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Scoring and points',
          blocks: [
            {kind: 'text', text: 'In Race, points reward clearing the scene, beating other players, and claiming first-finder bonuses. In Scramble, each claim adds points and finishing first overall adds a win bonus toward your [game points](guide:game-points).'},
          ],
        },
      ],
    },
    'word-duel': {
      title: 'Word Duel',
      summary: 'Race to crack the 5-letter word in 6 guesses. Compete on one shared word in Duel, chain words in Sprint, or play today’s UTC Daily.',
      quick: [
        'Each 5-letter guess highlights exact matches in **green** (with a corner diamond) and misplaced letters in **amber** (with a hollow ring).',
        'In **Duel**, everyone plays the same hidden 5-letter word at once across **1, 3, or 5 rounds**; fewer guesses and faster solves win bonus points.',
        'In **Sprint**, race through a shared sequence of words before the **90–180 s** clock reaches zero.',
        'Opponents see only your live colored mark pattern — never your guessed letters.',
        'Turn on **Hard mode** to lock green letters in place and require reusing revealed amber letters.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting',
          blocks: [
            {kind: 'text', text: 'Word Duel runs in NotSoBot’s Discord Activity and on notsogames.com — solo in the **UTC Daily**, against NotSoBot, or in rooms of up to 32 players.'},
            {kind: 'steps', items: [
              'Pick **Word Duel** from the Games catalog.',
              'Choose **Play solo** for today’s UTC Daily, a match **vs NotSoBot**, or **Sprint**, or create a multiplayer room.',
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Duel vs Sprint',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Duel (default)', value: 'Everyone guesses the same hidden 5-letter word in up to 6 tries. Unused guesses earn extra points, and 1st/2nd fastest solves receive speed bonuses.'},
              {label: 'Sprint', value: 'One nonstop round against a shared word queue. Solving a word scores points immediately and advances you to the next word until the clock runs out.'},
            ]},
          ],
        },
        {
          id: 'clues',
          title: 'Reading the clues',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Green tile + corner diamond', value: 'Right letter in the exact spot.'},
              {label: 'Amber tile + corner ring', value: 'Letter is in the word, but in a different column.'},
              {label: 'Muted slate tile', value: 'Letter does not appear in the target word (or no extra copies remain).'},
            ]},
            {kind: 'tip', text: 'Live opponent cards display only their tile colors and corner marks so nobody can copy letters mid-round.'},
          ],
        },
        {
          id: 'hard-mode',
          title: 'Hard mode',
          blocks: [
            {kind: 'text', text: 'With **Hard mode** enabled, every revealed **green** letter must stay in that exact column and any **amber** letter must appear in at least its revealed count in all subsequent guesses.'},
          ],
        },
        {
          id: 'controls',
          title: 'Keyboard & controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard & touch', value: 'Type `A–Z`, press `Enter` to submit, and press `Backspace` to erase — or tap keys on the on-screen keyboard.'},
              {label: 'Controller', value: 'Left stick / D-pad moves across the on-screen keyboard, **A** presses a key, **X** deletes, and **Y** submits.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Solo, bots & UTC Daily',
          blocks: [
            {kind: 'text', text: 'Solo lets you solve today’s seeded **UTC Daily** puzzle (with a shareable emoji grid and tracked streak), race **1 to 3 NotSoBot** opponents (**Easy**, **Normal**, or **Hard**), or run **Sprint** solo in your browser.'},
          ],
        },
        {
          id: 'settings',
          title: 'Room settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Mode', value: '**Duel** (1, 3, or 5 rounds) or **Sprint** (1 nonstop round).'},
              {label: 'Round clock & Hard mode', value: '**90 s**, **120 s**, or **180 s** per round; **Hard mode** Off or On.'},
              {label: 'Bots', value: 'Up to 3 NotSoBots (**Easy** or **Normal**) can fill seats cleanly without taking points.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Scoring and points',
          blocks: [
            {kind: 'text', text: 'Duel rewards solving cleanly with fewer guesses (`8 − guesses` plus first/second speed bonuses). Sprint awards points per solved word. Finishing matches in rooms awards [game points](guide:game-points).'},
          ],
        },
      ],
    },
    'press-run': {
      title: 'Press Run',
      summary: 'A typing race on the print shop floor. Everyone sets the same passage, and the fastest clean copy goes to press first.',
      quick: [
        'Everyone gets the same passage, shown during the **3, 2, 1** so you can read ahead.',
        'Type it on the proof. Your lane on the track fills as you set each letter.',
        'In **Clean Copy** a typo stops you until you type the right letter. In **Rough Draft** it stays and costs **1 second**.',
        'Once someone is across the line, the rest have **15 seconds** to finish.',
        'Accents are optional unless the host turns on **Exact accents**. Opening `¿` and `¡` fill in on their own.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting',
          blocks: [
            {kind: 'text', text: 'Press Run is a race for 1 to 8 racers. Pick **Press Run** from the Games tab, then make a room or choose **Play solo**.'},
            {kind: 'steps', items: [
              'The host picks a mode, a text and a length in the lobby, and can add NotSoBot pacers.',
              'Everyone taps **Ready**, and the host starts the race.',
              'The passage appears with a **3, 2, 1** countdown. Type from the first letter when it says go.',
            ]},
          ],
        },
        {
          id: 'typing',
          title: 'Typing and the track',
          blocks: [
            {kind: 'facts', items: [
              {label: 'The proof', value: 'The passage on card paper. Letters you set turn dark, the brass caret shows the next one, and the proof scrolls a line at a time.'},
              {label: 'The track', value: 'One lane for each racer. Each lane fills with type as its racer goes, so you can see who is ahead.'},
              {label: 'Speed', value: 'Words a minute, with a word counted as **5 characters** in every language. Accuracy is the share of keys that were right.'},
              {label: 'Backspace', value: 'Takes one letter back. Pasting is turned off.'},
            ]},
            {kind: 'tip', text: 'On a phone the keyboard takes about half the screen. The track shrinks and the proof keeps your line in view.'},
          ],
        },
        {
          id: 'modes',
          title: 'Modes',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Clean Copy (default)', value: 'A typo stops your caret until you type the right letter. First across the line wins.'},
              {label: 'Rough Draft', value: 'Typos stay on the line. Each one left in adds **1 second** to your time, and under **85%** accuracy you take no place.'},
              {label: 'Knockout', value: 'Clean Copy rules over a series. The last racer in each race is out, until one is left.'},
              {label: 'Misprint', value: 'Some words come out of the press wrong: reversed, in capitals, smudged or with a letter doubled. Type them as they look.'},
            ]},
            {kind: 'text', text: '**Sudden death** (Clean Copy, Knockout and Misprint): your first typo ends your run.'},
          ],
        },
        {
          id: 'accents',
          title: 'Accents and languages',
          blocks: [
            {kind: 'text', text: 'Passages come in English, Spanish and Portuguese, and the whole room types the same language. A plain letter counts for an accented one (`a` for `á`) unless the host turns on **Exact accents**. The opening `¿` and `¡` fill in by themselves.'},
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Practice', value: 'Race up to 3 NotSoBot pacers (**Easy**, **Normal** or **Hard**) in any mode, as often as you like.'},
              {label: 'Daily Edition', value: 'One passage a day (UTC) for everyone in each language. Your first run of the day counts on its board.'},
              {label: 'Ghost Run', value: 'Race your own best run on a passage, or a run from today’s board, drawn beside you as a ghost.'},
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Room settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Text', value: '**Passage** (short original passages with punctuation) or **Word sprint** (common words, no punctuation).'},
              {label: 'Length', value: '**Short** (about 30 words), **Medium** (about 60) or **Long** (about 100).'},
              {label: 'Races', value: '1, 3 or 5 races in a series. Knockout always runs one race fewer than there are racers.'},
              {label: 'Language', value: 'English, Spanish or Portuguese. A new room starts in its maker’s language.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Scoring and points',
          blocks: [
            {kind: 'text', text: 'Each race pays by place: **10, 7, 5, 4, 3, 2, 1**. The race clock is the server’s, and a run faster than any person could type does not count. A race with two or more people earns [game points](guide:game-points).'},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'Type the passage as it’s written. **Backspace** takes a letter back. Pasting is turned off.'},
              {label: 'Gamepad', value: 'This game is played on a keyboard and has no gamepad controls.'},
            ]},
          ],
        },
      ],
    },
    'hangman': {
      title: 'Hangman',
      summary: 'Crack the hidden word before the classic chalk figure is drawn. Race simultaneously, take turns setting custom words, or share one chalkboard in turns.',
      quick: [
        'Each wrong letter adds one stroke to the chalk figure (**head, torso, left arm, right arm, left leg, right leg** — or hat and scarf with **8 tries**).',
        'Correct letters fill every matching slot automatically; **Solve full word** lets you submit the whole answer at once.',
        'Solving cleanly when **2 or more unique letters** are still hidden earns the **+15 Bold Solve** bonus; a wrong full-word guess costs **1 mistake**.',
        'Play **Race** simultaneously, **Rotating Setter** (enter a custom word + optional clue), or **Shared Turns** with your room.',
        'Category chips appear when enabled by the room, with optional NotSoBot players and browser solo modes.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting',
          blocks: [
            {kind: 'text', text: 'Hangman runs in NotSoBot’s Discord Activity and on notsogames.com — solo in **Endless Streak**, **UTC Daily**, **vs NotSoBot**, or **Pass & Play**, or in rooms of **1 to 16 players**.'},
            {kind: 'steps', items: [
              'Pick **Hangman** from the Games catalog.',
              'Choose **Play solo** for browser modes or create/join a multiplayer room.',
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Game modes',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Simultaneous Race (default)', value: 'Everyone guesses the same hidden word independently on a shared clock (**60–120 s**). Fewer mistakes and faster solves earn higher scores.'},
              {label: 'Rotating Setter', value: 'A different player each round has **25 s** to enter a custom word (**3–24 characters**, at least **3 letters**, optional spaces or hyphens) and an optional **32-char clue**. Everyone else races to crack it!'},
              {label: 'Shared Chalkboard Turns', value: 'Players take **15 s turns** guessing one letter at a time on a single shared board. Correct hits score **+10** per newly revealed tile.'},
            ]},
          ],
        },
        {
          id: 'guessing',
          title: 'Letter guesses & Bold Solve',
          blocks: [
            {kind: 'text', text: 'Tap or type `A–Z` to test a single letter. When **2 or more unique letters** are still hidden, use **Solve word** to guess the full answer in one shot for a **+15 Bold Solve** bonus — if wrong, it costs **1 mistake**.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Scoring',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Race & Setter', value: 'Base **100 pts** for solving, **+15** per unused mistake, **+15** Bold Solve, and **+25/+10** for 1st/2nd fastest finish (or **+5** per revealed unique letter, up to **30**, if unsolved). Setters earn **+25** per stumped player plus **+5** per wrong guess caused (capped at **160**).'},
              {label: 'Shared Turns', value: '**+10** per newly revealed tile plus a **+50** finisher bonus (**+15** extra if **>= 2** unique hidden letters remained).'},
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Keyboard & controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard & touch', value: 'Press `A–Z` to guess a letter immediately, click **Solve word** to type the whole answer (`Enter` submits, `Esc` cancels), or tap keys on the QWERTY board.'},
              {label: 'Controller', value: 'D-pad / stick moves across keys, **A** guesses, **Y** toggles Solve word.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Solo modes & UTC Daily',
          blocks: [
            {kind: 'text', text: 'Browser solo includes **Endless Streak** (with a tracked personal best), **UTC Daily Word** (once per UTC day with shareable chalk summary), **vs NotSoBot** (1–3 bots), and local **2P Pass & Play** where one player sets a secret word for another.'},
          ],
        },
        {
          id: 'settings',
          title: 'Room settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Mode, rounds & clock', value: '**Race**, **Setter**, or **Turns** across **3, 5, or 7 rounds** (**60, 90, or 120 s** per round).'},
              {label: 'Word pool & tries', value: 'Pick any of **9 categories** (`Animals` through `Phrases` or `Any`), **Easy / Medium / Hard**, **6 or 8 max mistakes**, and optional category chip.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Points & invites',
          blocks: [
            {kind: 'text', text: 'Finishing public or server rooms converts match scores into [game points](guide:game-points). You can also fill open Race or Turns seats with NotSoBot bots.'},
          ],
        },
      ],
    },
    'lentil-sort': {
      title: 'Lentil Sort',
      summary: 'Separate mixed orange lentils and white rice with twin bamboo chopsticks in Co-op shared boards, Versus races, or solo Zen and Timed runs.',
      quick: [
        'Push orange lentils into the left tray and white rice into the right tray without mixing either side.',
        'On desktop, click and drag to sweep with the chopsticks, hold Shift or right-drag to switch between Scoop and Poke, and scroll to adjust stick gap.',
        'On touchscreens, drag with one finger using Scoop/Poke or pinch with two fingers to grip and carry grains directly between trays.',
        'Choose Co-op Shared Table to sort one pile together live, or Versus Race to sprint seeded piles against friends.',
        'Purity tracks how clean each tray is; hit **100%** sorted at full purity to clear the board.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a game',
          blocks: [
            {kind: 'text', text: 'Open a Lentil Sort room on notsogames.com or in Discord with `/games play`, join an open room, or click **Play solo** to jump straight onto a mat.'},
            {kind: 'steps', items: [
              'Choose **Co-op** (one shared board for 1–4 players) or **Versus** (head-to-head race on identical seeded piles).',
              'Pick a pile size (**Small**, **Classic**, **Large**, or **Giant**) in the lobby.',
              'Sort every orange lentil left and every grain of white rice right.',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Chopstick controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Desktop drag', value: 'Drag with the mouse to sweep grains; hold **Right-click** or **Shift** for Precision Poke; use the mouse wheel to widen or narrow the chopsticks.'},
              {label: 'One-finger touch', value: 'Drag anywhere on the mat in **Scoop** or **Poke** mode, or switch the gap preset (`Narrow`, `Mid`, `Wide`) on the bottom pill.'},
              {label: 'Two-finger touch', value: 'Place two fingers on the mat to control both chopstick tips directly: pinch to grab clusters and release to drop them in a tray.'},
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Co-op & Versus rooms',
          blocks: [
            {kind: 'list', items: [
              '**Co-op Shared Table:** Up to 4 players share a single mat live and see each other’s bamboo chopsticks pushing grains across the board.',
              '**Versus Race:** Each player gets an identical seeded board. Reach **100%** sorted first with clean trays to win the race.',
              '**Watching:** Anyone joining after seats fill or choosing Watch sees every chopstick and tray updating live.',
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Solo Zen & Timed',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Zen', value: 'Sort at your own pace with a rising stopwatch and shuffle anytime.'},
              {label: 'Timed', value: 'Clear the pile before the countdown expires.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Points and invites',
          blocks: [
            {kind: 'text', text: 'Lentil Sort is relaxed table play with no game points staked. Send a room invite link or invite your server channel straight from the lobby.'},
          ],
        },
      ],
    },
    'scratch-offs': {
      title: 'Scratch Offs',
      summary: 'Scratch holographic lottery and NotSoBot/Pip parody tickets on a cutting mat with coins, keys, and a metal scratcher stylus — solo or on a Live Scratch Table.',
      quick: [
        'Pick a tool from the dock (**Fingernail**, **Penny**, **Quarter**, **House Key**, **Metal Stylus**, **Squeegee**, **Brass Roller**, **Micro-Buffer**, or **Gold Medallion**) and drag to scratch.',
        'Scratch the barcode strip at the bottom of the ticket clear: **Scan (S)** only works once it’s uncovered. **Reveal Rest (R)** uncovers it too.',
        'Once the barcode is clear, press **Scan (S)** to validate the ticket and bank your winnings.',
        'Lighter tools need 2–3 passes on thick $20–$100 foil; the **House Key** and every tool after it cut much faster.',
        'Press **B** to brush curled foil shavings off the mat, or open the **Kiosk (K)** in solo play to buy tickets and switch between **Bankroll** and **Zen**, **Arcade** and **Realistic** odds, mats, and the **Daily Ticket**.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a scratch',
          blocks: [
            {kind: 'text', text: 'Open a Scratch Offs table on notsogames.com or in Discord with `/games play`, join an open table, or click **Play solo** to jump straight onto the cutting mat.'},
            {kind: 'steps', items: [
              'In **Bankroll** mode, start with **$30** play cash, buy tickets in the Kiosk, and spend winnings on tools and mats. If you scan with under **$1** left, the free **Change Jar** adds **$10**.',
              'In **Zen Free Play**, all 8 cards, 9 tools, and 5 tabletop mats are unlocked right away and there is no cash to track.',
              'Scratch the ticket, then scratch the barcode strip at the bottom clear (or press **R** to reveal the rest). **Scan (S)** only works once the barcode is uncovered; until then the button is disabled and **S** shows “Scratch the barcode first”.',
              'Press **Scan (S)** to validate the ticket and bank any win.',
            ]},
          ],
        },
        {
          id: 'tools',
          title: 'Tools, mats and shortcuts',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Free tools', value: 'Fingernail and Penny are unlocked from the start.'},
              {label: 'Bankroll unlocks', value: 'Quarter $20, House Key $40, Metal Stylus $60, Squeegee $150, Brass Roller $350, Micro-Buffer $750, Gold Medallion $1,500. Zen and table play have every tool open.'},
              {label: 'Mats', value: 'Green Cutting Mat is free; Bodega Counter $50, Emerald Felt $150, Walnut Desk $350, Obsidian Slate $750 in Bankroll mode.'},
              {label: 'Dust & Barcode', value: 'Brush shavings off with **B** anytime. Rough tools (especially the House Key) scrubbed hard across the barcode can trigger a playful scuff warning; the ticket stays scannable and you never lose a real win.'},
              {label: 'Keys', value: '**1–9** pick tools in dock order, **B** brush, **S** scan, **R** reveal rest, **N** next ticket, **K** Kiosk (solo only). The arrow keys move the scratch cursor, and holding **Space** while you move scratches; a gamepad stick plus A or RT works too.'},
            ]},
          ],
        },
        {
          id: 'cards',
          title: 'Ticket types & odds',
          blocks: [
            {kind: 'list', items: [
              '**$1 Lucky Pennies:** Classic Match 3.',
              '**$2 Pip’s Lily Luck:** Beat Pip’s roll across 6 rows or reveal a Crown.',
              '**$5 Cashword Classic & Mega Bingo:** Full 9×9 crossword and dual 5×5 caller Bingo.',
              '**$10 NotSoBot 10X Glitch, $20 Holiday Bonus 200X, $50 Vault Breaker, $100 Black Diamond VIP:** Multiplier tickets with top prizes of $5,000, $25,000, $50,000, and $100,000.',
              '**Arcade vs. Realistic Odds:** Arcade (~46% hit rate) is the default; Realistic (~26% hit rate, lower payout) is one toggle away. In solo play the toggle is in the Kiosk; at a table the host sets it.',
              '**Daily Ticket:** Free in the Kiosk. The card changes every UTC day and always uses Arcade odds. Your first scan each day pays out; replays that day are practice and pay $0.',
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Live Scratch Table & Pack Battle',
          blocks: [
            {kind: 'list', items: [
              '**Live Scratch Table (Co-op):** Up to 6 seated players (plus unlimited watchers) share one cutting mat live, with reactions and an optional **Host Spotlight** where only the host scratches.',
              '**Pack Battle (5x):** Each player works through a 5-ticket pack of the table’s card and races on total winnings and best hit, with standings shown at the table.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Play cash & invites',
          blocks: [
            {kind: 'text', text: 'Scratch Offs uses pure in-game play money with zero real-money wagering and zero global game points. Use the invite button on the table sheet to bring friends in.'},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'The arrow keys move the scratch cursor, and holding **Space** while you move scratches. **1** to **9** pick a tool. **B** brushes the dust off, **S** scans the barcode, **R** reveals the rest, **N** is the next ticket and **K** opens the Kiosk.'},
              {label: 'Gamepad', value: 'The left stick moves the scratch cursor, and holding **A** or **RT** scratches. **X** reveals the rest, and **Y** scans the ticket and then moves to the next one.'},
            ]},
          ],
        },
      ],
    },
    'squish-stack': {
      title: 'Squish Stack',
      summary: 'Aim a brass sling, merge equal drops and keep your stack below the red line. Play alone or race with up to eight players.',
      quick: [
        'Tap one of the three brass pods. Pull anywhere in the pit in the direction opposite your shot, then release. The dotted path shows where the drop will go.',
        'Two matching drops become one worth twice as much. A little ring marks a fresh drop. Only bold numbers score.',
        'Merge to charge two power slots. Use a power by tapping it or pressing **F** or **G**. The game menu explains each one.',
        'Three seconds over the red line ends your run. Merge to reset the countdown.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Getting started',
          blocks: [
            {kind: 'text', text: 'Try **Classic** solo for an endless run. The **Daily Challenge** gives everyone the same starting sequence until midnight UTC. Your progress and records are separate for each twist and power setting.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Touch or mouse', value: 'Pull farther to shoot harder. Return to the start of a drag to cancel. Prefer aiming at a target? Choose **Direct aim** in the menu and drag toward the gap instead.'},
              {label: 'Keyboard', value: 'Use **1–3** or **Q/E** for pods, **Left/Right** for angle, **Up/Down** for force and **Space** or **Enter** to fire. **J** jolts, **F/G** or **Z/X** use powers, **C** cycles rivals and **R** opens the solo restart prompt.'},
              {label: 'Controller', value: 'Aim and adjust force with the left stick or D-pad. **LB/RB** change pods, **A** fires, **X/B** use powers, **Y** jolts and **LT** cycles rivals.'},
              {label: 'Stickers', value: 'Tap the smile button or drag from it to a sticker. Press **T** then **4–9** on a keyboard. Select a rival to send it their way. Solo stickers stay on your own screen.'},
            ]},
          ],
        },
        {
          id: 'scoring',
          title: 'Merges and scoring',
          blocks: [
            {kind: 'text', text: 'Touching equal numbers fuse. Two fresh 4s create a bold 8 worth eight points. Merging another fresh 8 into it makes a 16 worth sixteen points. Chains charge powers faster.'},
          ],
        },
        {
          id: 'twists',
          title: 'Physics twists',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Classic', value: 'Pure soft-body merges under steady gravity.'},
              {label: 'Jolt', value: 'Six merges fill the gauge. Tap the lightning bolt to send the stack upward. Wait ten seconds before another jolt.'},
              {label: 'Gravity Flip', value: 'Every 8 shots, gravity pulls sideways for a moment after a warning.'},
            ]},
          ],
        },
        {
          id: 'powerups',
          title: 'Earning and using powers',
          blocks: [
            {kind: 'text', text: 'Each merge earns 1 charge point. A new highest merge adds 2. A second merge within 1.4 seconds adds 2 more, and each later merge in the chain adds 3. **Standard** costs 8 points per power with a four-second cooldown. **Chaos** costs 5 with a 2.5-second cooldown. Choose **Off** for a plain run.'},
            {kind: 'facts', items: [
              {label: 'Wild Gel', value: 'Your next shot doubles a drop on contact. The limit starts at 64 and rises to 512.'},
              {label: 'Pin Pop', value: 'Pierce one fresh drop, merged drop up to 8 or lump of sludge. Your score is safe.'},
              {label: 'Magnet Pulse', value: 'Pull matching drops together for 4 seconds.'},
              {label: 'Shrink Ray', value: 'Shrink the stack for 4.5 seconds. Drops slowly grow back.'},
              {label: 'Anvil Coat', value: 'Make the selected shot heavier so it pushes deeper into the pile.'},
              {label: 'Smart Catalyst', value: 'Copy the highest exposed number up to 64 into the selected pod.'},
            ]},
          ],
        },
        {
          id: 'attacks',
          title: 'Attacks and defense',
          blocks: [
            {kind: 'text', text: 'Aim at the leader, the rival in the most danger or a random rival. Tap a pit to lock on. An incoming warning gives you at least two seconds to make a ×2 chain or use a ward. A rival who just took a hit gets a break, so a shot can go to another player. If nobody is available you keep your power.'},
            {kind: 'facts', items: [
              {label: 'Gel Ward', value: 'Block one attack within 12 seconds. Chaos reflects a direct hit.'},
              {label: 'Sludge Drop', value: 'Drop two lumps on one rival. Two nearby merges or one pin clear each lump.'},
              {label: 'Swell', value: 'Inflate up to two large drops in a rival’s pit for 7 seconds.'},
              {label: 'Blind Rail', value: 'Hide a rival’s rail for 6 seconds or 3 shots.'},
              {label: 'Hyper-Bounce', value: 'Add extra bounce to one pit for 6 seconds.'},
              {label: 'Resin Jam', value: 'Lock one rival pod for 7 seconds.'},
              {label: 'Quake Wave', value: 'Shake every rival’s pit sideways and up.'},
              {label: 'Sidewind', value: 'Tilt gravity in all rival pits for 2 seconds after a warning.'},
              {label: 'Sludge Rain', value: 'Rain sludge into every rival pit and increase gravity for 4 seconds.'},
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Room modes',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Blitz', value: 'Score the most before the clock runs out.'},
              {label: 'Survival', value: 'Be the last player with a pit still in play.'},
              {label: 'Target Race', value: 'Be first to merge the chosen number.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms and invites',
          blocks: [
            {kind: 'text', text: 'Invite friends from the lobby. Everyone starts with the same rail. Watch the little pits to plan your next move. Squish Stack uses personal records and awards no global Game Points.'},
          ],
        },
      ],
    },
    'dice-box': {
      title: 'Dice Box',
      summary: 'Roll tactile 3D polyhedral dice (d4–d20, d100, and brass d2 coin) straight on the felt, by preset or formula, or inside a shaken cup with private peek for 1–16 players.',
      quick: [
        'Tap dice in the bottom palette (**d4**, **d6**, **d8**, **d10**, **d12**, **d20**, **d100**, or **Coin**) to build your hand, tap any chip in the hand strip to remove one, or open **Presets** for `2d20kh1+5`, `4d6dl1`, or **Deathroll**.',
        'Tap **Roll** (`Space`) or tap the felt directly to roll — or drag across the felt to scoop dice and flick them with wrist spin.',
        'Tap any rolled die on the tray, tap its result chip in the top readout, or press **1–9** to **Keep** it locked on the brass rail while rerolling the rest.',
        'Switch from **Tray** to **Cup** (`C`) to shake your cup or lidded box, then **Roll Out** or **Roll Hidden** upside down.',
        'When your cup is hidden, press and hold **Hold to Peek (`P`)** to tilt a private `22°` crack beneath the lip that only you see, then tap **Reveal (`L`)** to unveil to the table.',
        'Host **Shared Tray** (Free, Pass Turn, or Host Only) or **Table Cups** rooms for **1–16** seated players plus unlimited watchers.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Getting started & dice palette',
          blocks: [
            {kind: 'text', text: 'Open **Play solo** to roll anytime with customizable tray surfaces, dice finishes, and pipped or numbered `d6` faces (**Style**), or create a multiplayer room for **1–16 seated players**.'},
            {kind: 'facts', items: [
              {label: 'Full polyhedral set', value: 'Includes d4, d6 (pips or numbers in Style), d8, d10 (`0–9`), percentile d100 (`00–90`), d12, d20 (with `6.`/`9.` underbars), and hammered brass Coin (`d2`).'},
              {label: 'Keep Rail', value: 'Tap any settled die on the felt, tap a result chip in the top readout, or press `1–9` to lock it for your next reroll (`Unlock` clears all locks).'},
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Tray mode: tap, drag & flick',
          blocks: [
            {kind: 'list', items: [
              '**Tap or Roll (`Space`):** Press **Roll** or tap the felt to launch your unlocked dice along a clean entry arc.',
              '**Drag & Flick:** Drag anywhere across the tray to scoop unlocked dice into an orbiting mid-air cluster, swirl for spin, and release to throw with swipe velocity.',
            ]},
          ],
        },
        {
          id: 'shaker',
          title: 'Cup mode, roll hidden & private peek',
          blocks: [
            {kind: 'list', items: [
              '**Shaker Vessels:** Choose between **Leather Cup**, **Walnut Cup**, **Smoked Acrylic**, and **Lidded Shaker Box** in **Style**.',
              '**Shake & Roll Out:** Drag the cup, tap **Shake**, or enable phone **Motion**, then tap **Roll Out** (or **Pour**) onto the felt.',
              '**Roll Hidden & Hold to Peek (`P` / `L`):** Tap **Roll Hidden** to slam the inverted cup over your roll without revealing it to opponents. Hold **Hold to Peek (`P`)** to tilt the lip privately on your screen only, then tap **Reveal (`L`)** (or host **Reveal All**) to show the table.',
            ]},
          ],
        },
        {
          id: 'formulas',
          title: 'Presets, formulas & Deathroll',
          blocks: [
            {kind: 'text', text: 'Open **Presets** for one-tap rolls like **Advantage** (`2d20kh1`), **Disadvantage** (`2d20kl1`), **Ability Score** (`4d6dl1`), **Fireball** (`8d6`), **Percentile** (`d%`), **Deathroll** countdown chains, or any custom expression.'},
          ],
        },
        {
          id: 'rooms',
          title: '1–16 player tables & rooms',
          blocks: [
            {kind: 'list', items: [
              '**Shared Tray:** Up to 16 seats share one 3D tray under **Free Roll**, **Pass Turn**, or **Host Only**.',
              '**Table Cups:** All 1–16 seated players hold independent private cups simultaneously — tap any seat crest chip in the top strip to inspect their cup, peeking indicator, or revealed dice. Unscored fun with zero Game Points wagering.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: '**Space** rolls, or lifts the cup when it’s down. **1** to **9** keep that die. **C** switches between the tray and the cup, holding **P** peeks and **L** reveals. **R** clears the tray.'},
              {label: 'Gamepad', value: 'This game has no gamepad controls yet.'},
            ]},
          ],
        },
      ],
    },
    'poker': {
      title: 'Poker',
      summary: 'Five classic variants — Texas Hold’em, Short Deck, Omaha, Five Card Draw, and Seven Card Stud — for 2 to 6 players on one table.',
      quick: [
        'Every player starts with **2,000 table chips**. Chips belong to this match only — never a currency, never carried between matches.',
        'Pick from five variants: **Texas Hold’em**, **Short Deck** (6–A), **Omaha** (use exactly two of your four hole cards), **Five Card Draw**, or **Seven Card Stud**.',
        'Choose **No-limit**, **Pot-limit**, or **Fixed-limit** betting, and play **Knockout** (rising blinds until one player holds all chips) or a fixed **Hand count** (10, 20, or 30 hands).',
        'On your turn, **Fold**, **Check / Call**, or **Bet / Raise** with quick pot presets (`Min`, `½ pot`, `¾ pot`, `Pot`, `All-in`) or the slider. Side pots split automatically.',
        'When the room allows it, the **Hand helper** shows your best made hand and drawing outs right under your cards (toggle it any time).',
        'Win by fold? Tap any hole card during the hand break to flash one or both cards to the table.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a table',
          blocks: [
            {kind: 'text', text: 'Poker seats **2 to 6 players** in a room (people or NotSoBots). Everyone begins with **2,000 table chips**. Table chips never leave the match and never touch points or credits.'},
            {kind: 'steps', items: [
              'Open a Poker room on notsogames.com or in Discord with `/games play`, or pick **Play solo** to play against 1–5 NotSoBots in your browser.',
              'In the lobby, the host picks the **Variant**, **Betting** limit, **Match format**, **Hand helper**, **Showdown** rule, and **Turn clock**.',
              'Seat at least 2 players (or add NotSoBots to free seats) and press **Start**.',
            ]},
          ],
        },
        {
          id: 'hands',
          title: 'Hand rankings',
          blocks: [
            {kind: 'text', text: 'Standard five-card poker hands from highest to lowest:'},
            {kind: 'facts', items: [
              {label: 'Royal flush', value: 'A-K-Q-J-10 of the same suit.'},
              {label: 'Straight flush', value: 'Five consecutive cards of the same suit.'},
              {label: 'Four of a kind', value: 'Four cards of the same rank plus one kicker.'},
              {label: 'Full house', value: 'Three of a kind plus a pair.'},
              {label: 'Flush', value: 'Any five cards of the same suit.'},
              {label: 'Straight', value: 'Five consecutive cards of mixed suits (A-2-3-4-5 is the lowest).'},
              {label: 'Three of a kind', value: 'Three cards of the same rank.'},
              {label: 'Two pair', value: 'Two different pairs plus one kicker.'},
              {label: 'Pair', value: 'Two cards of the same rank.'},
              {label: 'High card', value: 'Highest single card when no other hand is made.'},
            ]},
            {kind: 'tip', text: 'In **Short Deck** (36 cards, 6–A), a **Flush beats a Full house**, Three of a kind beats a Straight, and **A-6-7-8-9** counts as the lowest straight.'},
          ],
        },
        {
          id: 'variants',
          title: 'The five variants',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Texas Hold’em', value: 'Two private hole cards and five shared community cards (Flop 3, Turn 1, River 1). Make the best five-card hand from any combination.'},
              {label: 'Short Deck (6+)', value: 'Played with a 36-card deck (2s through 5s removed). Everyone posts an ante and the Dealer button posts the blind. Flush beats Full house.'},
              {label: 'Omaha', value: 'Four private hole cards and five shared community cards. You **must** use exactly **two** hole cards and **three** board cards.'},
              {label: 'Five Card Draw', value: 'No shared board. Each player gets five private cards, bets, then swaps 0 to 5 cards on the Draw street before a final betting round.'},
              {label: 'Seven Card Stud', value: 'No shared board. Everyone posts an ante; cards are dealt across 3rd to 7th street (three face down, four face up). Lowest up card posts the bring-in on 3rd street; highest showing board acts first on 4th–7th.'},
            ]},
          ],
        },
        {
          id: 'betting',
          title: 'Betting, blinds, and side pots',
          blocks: [
            {kind: 'facts', items: [
              {label: 'No-limit', value: 'Bet or raise any legal size up to your entire stack (all-in).'},
              {label: 'Pot-limit', value: 'Maximum bet or raise is the size of the current pot (including your call). Default for Omaha.'},
              {label: 'Fixed-limit', value: 'Fixed small bets on early streets and big bets (2×) on later streets, capped at four bets per street. Default for Seven Card Stud.'},
            ]},
            {kind: 'list', items: [
              '**Knockout:** blinds and antes step up every 1 or 2 orbits until one player holds all the chips.',
              '**Hand count:** play 10, 20, or 30 hands at fixed blinds; the biggest stack at the end wins.',
              '**Side pots:** when a short stack goes all-in, the table splits the main pot and any side pots automatically. Each pot displays its own chip stack and eligible total in the centre well.',
              '**All-in run-out:** when betting closes with two or more players all-in, live hole cards flip up and the remaining board cards step out one by one.',
            ]},
          ],
        },
        {
          id: 'helper',
          title: 'Hand helper and Show a card',
          blocks: [
            {kind: 'text', text: '**Hand helper** sits quietly beneath your hole cards, naming your current made hand (plus your drawing outs and, in Omaha, marking the two hole cards currently used). Rooms enable it by default; the host can turn it off for the whole table, and any player can hide or show it individually with the **Helper** button.'},
            {kind: 'text', text: '**Show a card:** if everyone folds to your bet, you win the pot without showing. During the brief hand break, tap any of your hole cards to flash a single card — or press **Show cards** to reveal your hand to the table.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Touch / mouse', value: 'Tap **Fold**, **Check / Call**, or **Bet / Raise**. Opening Bet/Raise reveals pot presets (`Min`, `½ pot`, `¾ pot`, `Pot`, `All-in`), a 1-BB slider, and a direct number box inside the fixed control bar. In Draw, tap cards to lift them for swap.'},
              {label: 'Keyboard', value: '`F` Fold, `C` Check/Call, `R` open/close Bet or Raise. Inside the raise drawer: `1`–`5` pick presets, `Left`/`Right` step by 1 BB (`Shift` for 5 BB), `Enter` confirm, `Esc` cancel. In Draw: arrows move across cards, `Space` marks/unmarks, `Enter` swaps.'},
              {label: 'Gamepad', value: 'D-pad or stick moves between the action bar, presets, and cards; `A` selects or confirms; `B` cancels.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {kind: 'text', text: '**Play solo** runs a full 2–6 player table in your browser against 1–5 NotSoBots (**Easy**, **Normal**, or **Hard**) with no turn clock and no game points. Unfinished matches save automatically on your device so you can continue where you left off. Solo wins are recorded per table size and bot level.'},
          ],
        },
        {
          id: 'settings',
          title: 'Room settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Variant', value: 'Texas Hold’em (default), Short Deck, Omaha, Five Card Draw, Seven Card Stud.'},
              {label: 'Betting', value: 'No-limit, Pot-limit, or Fixed-limit (updates to each variant’s classic default when you switch variants).'},
              {label: 'Match format', value: 'Knockout (blinds rise every 1 or 2 orbits) or Hand count (10, 20, or 30 hands).'},
              {label: 'Hand helper', value: 'Allowed (default) or Off for the whole table.'},
              {label: 'Showdown', value: 'Show all (default) or Muck losers.'},
              {label: 'Turn clock', value: '15s, 30s (default), 60s, or None (global rooms always use a clock).'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms and game points',
          blocks: [
            {kind: 'list', items: [
              'A Poker room seats **2 to 6 players**; extra visitors watch live without seeing hidden hole cards.',
              'The host can fill open seats with NotSoBots (Easy or Normal). Matches with only one human player earn no game points.',
              'Game points follow your finishing place (up to **12** for 1st, **3** for last, scaled between for 3–6 seats). Leaving for more than 15 seconds or timing out twice in a row folds/forfeits your seat.',
            ]},
          ],
        },
      ],
    },
    'blackjack': {
      title: 'Blackjack',
      summary: 'Six Las Vegas floor game types — Classic Vegas 21, Free House 21, Twin Swap 21, No-Tens 21, Face-Up 21, and Raise-Up 21 — with optional side bets for 1–6 seats.',
      quick: [
        'Everyone starts with **1,000 table chips** (min bet **10**, max **500**, step **10**). Chips stay at the table for that match only.',
        'Pick from **six Las Vegas game types**: Classic Vegas 21, Free House 21 (free doubles/splits + Dealer 22 push), Twin Swap 21, No-Tens 21 (48-card Spanish deck), Face-Up 21, or Raise-Up 21.',
        'Open the **Side** tray during betting to add **Perfect Pairs**, **21+3**, **Royal 20**, **Dealer Bust**, or the table’s variant bonus.',
        'Use **Hit**, **Stand**, **Double**, **Split**, or **Surrender / Rescue** depending on the table rules; toggle the **Coach** pill for live basic strategy suggestions.',
        'Play solo against the House (**Endless Shoe** with 1–3 boxes and Hi-Lo counter) or share **Chip Race**, **Tournament Knockout**, or **Rotating Banker** tables.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a table',
          blocks: [
            {kind: 'text', text: 'Blackjack seats **1 to 6 players** per table (or play offline in **Play solo**). Everyone starts with **1,000 table chips** and wagers **10–500** per hand in steps of 10.'},
            {kind: 'steps', items: [
              'Open a Blackjack room or pick **Play solo** to play vs the House (1–3 boxes) or 1–5 NotSoBots.',
              'Pick one of the **six game types**, the **table format**, shoe deck count (`1`, `2`, or `6`), `S17` or `H17` dealer rule, and **Side bets**.',
              'Place your wager (and optional side bets) before pressing **Deal**.',
            ]},
          ],
        },
        {
          id: 'variants',
          title: 'Six Las Vegas game types',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Classic Vegas 21', value: '3:2 Blackjack payout, double any 2 cards, double after split (DAS), split up to 4 hands, 2:1 insurance vs Ace, and late surrender.'},
              {label: 'Free House 21', value: 'Free Double on hard 9/10/11 and Free Split on any pair except 10s (marked with gold `FREE` lammers). Dealer busting on **22** pushes all live non-blackjack hands; natural Blackjack pays 3:2.'},
              {label: 'Twin Swap 21', value: 'Every seat plays **two equal-bet boxes** and can swap the top card between hands once after the deal before playing. 1:1 Blackjack; Dealer 22 pushes.'},
              {label: 'No-Tens 21', value: 'Played with 48-card Spanish decks (10-spot cards removed; J/Q/K stay). Player 21 **always beats** dealer 21, double on any number of cards, use **Double Rescue** to surrender a doubled hand, resplit Aces, and score **5/6/7-card 21**, **6-7-8**, and **7-7-7** bonus payouts.'},
              {label: 'Face-Up 21', value: 'Both dealer cards start **face up**. Blackjack pays 1:1, dealer wins non-blackjack ties, split once (2 hands max), no insurance or surrender.'},
              {label: 'Raise-Up 21', value: '48-card decks. Dealer’s upcard is dealt first so you can **Raise** up to 100% of your base bet before player cards arrive. Double or surrender on any number of cards, and **5:2 insurance**.'},
            ]},
          ],
        },
        {
          id: 'formats',
          title: 'Three multiplayer formats',
          blocks: [
            {kind: 'list', items: [
              '**Chip Race:** fixed shoe length (`10`, `15`, or `20` hands) against the House. Most chips at the end wins.',
              '**Tournament Knockout:** requires 2–6 seats. Every 4th hand is a knockout checkpoint eliminating the shortest stack, with sequential clockwise betting from the button and 1× **Secret Bet** per match.',
              '**Rotating Banker:** requires 2–6 seats. Seats rotate acting as **Banker/Dealer** each hand, settling against other players up to the Banker’s chip stack.',
            ]},
          ],
        },
        {
          id: 'side-bets',
          title: 'Side bets',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Perfect Pairs', value: 'Scores on your first two cards: Mixed Pair **5:1**, Colored Pair **10:1**, Perfect Pair **25:1**.'},
              {label: '21 + 3', value: 'Your first two cards plus dealer’s upcard form Flush (**5:1**), Straight (**10:1**), Three of a Kind (**30:1**), Straight Flush (**40:1**), or Suited Trips (**100:1**).'},
              {label: 'Royal 20', value: 'Scores 20 on the first two cards from **4:1** (unsuited 20) up to **200:1** (Suited Q♥+Q♥) and **1000:1** with dealer Blackjack.'},
              {label: 'Dealer Bust', value: 'Pays based on how many cards it takes the dealer to bust: **2:1** (3 cards) up to **250:1** (8+ cards).'},
              {label: 'Variant Bonus', value: '**Free House 21** Pot of Gold counts earned `FREE` lammers (3:1 to 1000:1); **Twin Swap 21** Super Match pays on pairs/trips/quads across your four starting cards; **No-Tens / Raise-Up 21** pays Match the Dealer (4:1 unsuited / 9:1 suited per match).'},
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Mouse / touch', value: 'Tap chips (`+10`, `+50`, `+100`, `+500`), open **Side** for optional bets, or press **Deal**. During play, tap **Hit**, **Stand**, **Double**, **Split**, or **Surrender / Rescue**.'},
              {label: 'Keyboard', value: 'In betting: `Enter` deals, `R` repeats last wager, `C` resets to minimum. During play: `H` Hit, `S` Stand, `D` Double, `P` Split, `U` Surrender / Rescue.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {kind: 'text', text: '**Play solo** lets you play **Endless Shoe** against the House (1–3 boxes, free chip refill below 10 chips, and an optional **Hi-Lo Running / True Count** pill in the HUD) or run full **Chip Race**, **Tournament Knockout**, or **Rotating Banker** matches against 1–5 NotSoBots (**Easy**, **Normal**, **Hard**).'},
          ],
        },
        {
          id: 'settings',
          title: 'Room settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Game type', value: 'Classic Vegas 21, Free House 21, Twin Swap 21, No-Tens 21, Face-Up 21, Raise-Up 21.'},
              {label: 'Format', value: 'Chip Race (`10`/`15`/`20` hands), Tournament Knockout, or Rotating Banker.'},
              {label: 'Decks & S17/H17', value: '`1`, `2`, or `6` decks (Classic) and Dealer Stand or Hit on soft 17.'},
              {label: 'Side bets & Coach', value: 'Toggle casino side bets and per-player Strategy Coach independently.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms and game points',
          blocks: [
            {kind: 'list', items: [
              'Rooms seat **1 to 6 players** in Chip Race, or **2 to 6** in Knockout and Rotating Banker. Visitors can watch live.',
              'Only **2–6 human** tables award [Game points](guide:game-points) based on finishing place (up to **12** for 1st, **3** for last). Solo tables, guest rooms, and 1-human tables award 0 points.',
            ]},
          ],
        },
      ],
    },
    'archery': {
      title: 'Archery',
      summary: 'Simultaneous 3D range duels over a 18 m to 50 m distance ladder with shared wind, figure-eight sway and closest-to-centre shoot-offs.',
      quick: [
        'Both archers shoot each end’s **3 arrows** at the same time — no waiting for alternating turns. Your opponent’s arrows land live on your target.',
        '**Press and hold** on the range to draw, **drag** to place your sight through the figure-eight sway, and **release** to shoot (release outside the boss or press `Esc` to cancel).',
        'Hold past **1.2 s** for full steady draw; past **4.5 s** fatigue adds shake. Quick snaps under-draw and drop short.',
        'Read the **wind pill** and fluttering pennant flag at the target: every end has a base breeze plus a slight per-arrow gust.',
        'Default matches climb the **Distance ladder** (`18 → 30 → 50 m` in 3 ends, `18 → 25 → 30 → 40 → 50 m` in 5 ends).',
        'Tied after the last end goes straight to a 1-arrow closest-to-centre **Shoot-off** (up to 5 rounds).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a duel',
          blocks: [
            {kind: 'text', text: 'Archery is a **2-seat simultaneous duel**. You and your opponent step onto the shooting line together each end and fire the same 3-arrow schedule under identical wind conditions.'},
            {kind: 'steps', items: [
              'Open an Archery room on notsogames.com or in Discord with `/games play`, or choose **Play solo** against a NotSoBot (**Easy**, **Normal**, or **Hard**) in your browser.',
              'In the lobby, pick **Ends** (`3` or `5`), **Distance** (`Ladder`, `18 m`, `30 m`, or `50 m`), and **End clock**.',
              'Seat a second player or NotSoBot and press **Start**.',
            ]},
          ],
        },
        {
          id: 'shooting',
          title: 'Drawing, swaying and releasing',
          blocks: [
            {kind: 'list', items: [
              '**Draw curve:** holding from `0` to `1.2 s` pulls up to full draw power (`60% → 100%` velocity). Releasing early causes arrows to drop short.',
              '**Sweet window (`1.2–4.5 s`):** full draw with gentle, predictable figure-eight sight sway.',
              '**Fatigue (`4.5 s+`):** sway widens rapidly until the clock forces release at `8 s`.',
              '**Line cutters:** arrows whose shaft radius (`4.5 mm`) touches the boundary of an inner ring score the **higher** ring.',
            ]},
          ],
        },
        {
          id: 'wind',
          title: 'Reading wind and distance',
          blocks: [
            {kind: 'text', text: 'Gravity drop scales with distance and under-draw, though your sight automatically zeroes cleanly for full draw at the active distance. **Crosswind** drifts arrows in proportion to flight time — barely felt at `18 m`, unmistakable at `50 m`.'},
            {kind: 'tip', text: 'Notice both archers in an end experience the **exact same base wind speed and direction** plus small indexed gusts for arrows 1, 2 and 3. Watch the target’s pennant flag and wind arrow badge before drawing.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Target rings and X-rings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'X / 10 (inner gold)', value: '10 points (`X` marks shots inside the inner half of the 10-ring for tie-break flair).'},
              {label: '9 (outer gold)', value: '9 points.'},
              {label: '8 / 7 (crimson)', value: '8 and 7 points.'},
              {label: '6 / 5 (slate blue)', value: '6 and 5 points.'},
              {label: '4 / 3 (dark outer)', value: '4 and 3 points.'},
              {label: '2 / 1 (cream outer)', value: '2 and 1 points; hitting off-face scores 0 (Miss).'},
            ]},
          ],
        },
        {
          id: 'shootoff',
          title: 'Closest-to-centre shoot-offs',
          blocks: [
            {kind: 'text', text: 'If totals are level after all regulation ends, both archers shoot **1 arrow simultaneously** at `50 m` (or the fixed match distance). The arrow physically closest to the target centre wins immediately — unless an exact tie forces up to 5 shoot-off rounds before declaring a draw.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Mouse / touch', value: 'Press and hold anywhere on the range to draw, drag to steer the reticle against sway and wind, release on target to loose the arrow. Drag off-boss and release to cancel and re-draw.'},
              {label: 'Keyboard', value: 'Hold `Space` to draw, `Arrow keys` or `WASD` to aim (`Shift` for fine precision), release `Space` to shoot, or press `Esc` to cancel draw.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {kind: 'text', text: '**Play solo** lets you practice 3-end or 5-end matches against NotSoBot (**Easy** ~6.5 avg, **Normal** ~8.0 avg, **Hard** ~9.0 avg) in your browser with no end clock and no game points. Solo wins are saved per distance setting and bot level.'},
          ],
        },
        {
          id: 'settings',
          title: 'Room settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Match length', value: '3 ends (default, 9 arrows each) or 5 ends (15 arrows each).'},
              {label: 'Distance', value: 'Ladder (default: `18→30→50 m` or `18→25→30→40→50 m`), or fixed `18 m`, `30 m`, or `50 m`.'},
              {label: 'End clock', value: 'None, `30s`, `45s` (default), or `60s`. Global rooms replace None with `45s`.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms and game points',
          blocks: [
            {kind: 'list', items: [
              'An Archery room seats **2 players**; extra visitors watch live from behind the shooting line.',
              'The host can fill the open seat with a NotSoBot (**Easy** or **Normal**). Matches with a NotSoBot or fewer than **6 arrows** shot earn 0 game points.',
              'Two-person matches award standard table [game points](guide:game-points): **12** for a win, **6** for a tie, **3** for a loss. Two timed-out ends in a row forfeit the match.',
            ]},
          ],
        },
      ],
    },
    'backwater': {
      title: 'Backwater',
      summary: 'Reclaim a winding river valley by trading marsh goods in a shared window, raising Stilts and Lodges, and building against the tide.',
      quick: [
        'Place **2 Stilts** and **2 Boardwalks** on junctions and paths to claim your opening goods (**Reed**, **Peat**, **Fish**, and **Salt**).',
        'Every round rolls **2d6**: matching **wooden posts** produce goods for adjacent Stilts (1) and Lodges (2). Any total **above 9** triggers a **Squall** that drops half of large hands.',
        'All sides trade together in one **Trade Window** — post offers, take deals, or swap at the **Dock** whose rates shift with what players spend.',
        'The active roller then builds **Boardwalks**, **Stilts**, **Lodges**, or claims shared **Contracts** toward the Prosperity goal (**8 / 10 / 12**).',
        'Two **winding rivers** act as free sailing waterways wherever connected to your network.',
        'Switch to **High Water** mode to defend the rising flood gauge cooperatively via the **Levee** — highest total donation wins if you hold **18 rounds**.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Setup snake and opening produce',
          blocks: [
            {kind: 'text', text: 'Each match generates a 24-hex marshland valley with height contours, two winding tributaries, and wooden marker posts.'},
            {kind: 'steps', items: [
              'In turn order and then back again (`A → B → C → C → B → A`), each side places a **Stilt** at an open junction and an adjacent **Boardwalk**.',
              'No two buildings may ever share adjacent corners.',
              'Your second Stilt immediately grants 1 good from each bordering parcel before Round 1 begins.',
            ]},
          ],
        },
        {
          id: 'valley',
          title: 'The valley, rivers, and squalls',
          blocks: [
            {kind: 'list', items: [
              '**Four marsh goods:** ReedBeds yield `Reed`, Peat Bogs yield `Peat`, Tide Shallows yield `Fish`, and Salt Pans yield `Salt`. The central Flood Mound has no post.',
              '**Winding rivers:** Any river edge connected to your network carries you outward for free without building a Boardwalk.',
              '**Squall (`roll > 9`):** No goods are gathered; every side holding more than `9` goods discards `floor(max / 2)`.',
            ]},
          ],
        },
        {
          id: 'window',
          title: 'Shared Trade Window and Dock',
          blocks: [
            {kind: 'text', text: 'After the roll, everyone enters a live **Trade Window** at once (20–45 s, closing early once all active sides tap **Ready**).'},
            {kind: 'list', items: [
              '**Offers:** Post up to `3` open offers (holding those goods until taken, withdrawn, or expired). Anyone else may **Take**, **Counter**, or mark **Interested**.',
              '**Dynamic Dock:** Swap with the harbor anytime (`3:1`, `4:1`, or `5:1`). Heavy selling makes a good’s Dock rate worse while goods rarely traded drop to `3:1`.',
              '**Tags:** Advertise up to `2` quick tags (such as `Needs Salt`) so rivals know what to offer.',
            ]},
          ],
        },
        {
          id: 'building',
          title: 'Building pieces and Contracts',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Boardwalk (`1 Reed · 1 Peat`)', value: 'Extends your network along any non-river edge.'},
              {label: 'Stilt (`1 Reed · 1 Peat · 1 Fish`)', value: 'Worth **1 Prosperity**. Must connect to your Boardwalk/river network and respect spacing.'},
              {label: 'Lodge (`2 Peat · 2 Salt`)', value: 'Upgrades one of your Stilts to **2 Prosperity** and doubles neighboring harvest.'},
              {label: 'Contracts (`3 face-up`)', value: 'Shipping crates and milestone goals awarding **1–3 Prosperity** from a shared 14-card market.'},
            ]},
          ],
        },
        {
          id: 'high-water',
          title: 'High Water mode',
          blocks: [
            {kind: 'text', text: 'In **High Water**, tidewaters rise by `+2` every round (plus `+2` on Squalls) toward a **24 Breach**! Every `6` steps on the gauge floods the lowest dry elevations (`H1`, `H2`, `H3`), halting production there and washing out marsh-level buildings unless dredged (`1 Peat · 1 Reed`).'},
            {kind: 'tip', text: 'Donate goods into the **Levee** during the Trade Window or your Build turn to drop the gauge (`-1` per good) and earn credit toward the **Levee win** if the valley survives all `18` rounds!'},
          ],
        },
        {
          id: 'crews',
          title: '2v2 Crews and solo tables',
          blocks: [
            {kind: 'list', items: [
              'Enable **Crews** in lobby settings to pair two players (or a NotSoBot partner) on each side of the table (`4–8` seats).',
              'In Crews, either teammate can propose placements, builds, or Contract claims; your partner gets **4 seconds** to **Agree** or **No**, while private team **Pings** and quick signals coordinate strategy.',
              'Want a quick solo game? Open **Play solo** against 1–3 NotSoBots right in your browser.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Room settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Mode & Target', value: '**Prosperity** (`8`, `10`, or `12` VP) or **High Water** (18-round tide survival).'},
              {label: 'Timers', value: '**Trade Window** (`20s`, `30s`, `45s`) and **Build Turn** (`15s`, `20s`, `30s`).'},
              {label: 'Crews', value: 'Off (`2–4` solo sides) or **2v2 Crews** (`2` players per side).'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms and game points',
          blocks: [
            {kind: 'list', items: [
              'Backwater seats **2–4 sides** (up to **8 players** with Crews enabled).',
              'Multi-seat matches without NotSoBots earn rank-scaled [game points](guide:game-points) once 8+ moves are played.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'The arrow keys step through the highlighted spots and **Enter** or **Space** picks one. **Escape** cancels a build or puts the tool down. **R** is Ready and **E** ends your turn.'},
              {label: 'Gamepad', value: '**Start** is **Give up**, which asks first. Nothing else is on the gamepad yet.'},
            ]},
          ],
        },
      ],
    },
    'hold-the-line': {
      title: 'Hold the Line',
      summary: 'Draw a line to keep Pip the frog safe from bees, bombs, boulders, icicles, sunbeams and lava until the clock runs out.',
      quick: [
        'Draw a line on the board, then press **Go**. Pip has to last until the clock runs out.',
        'Your line uses the ink chalked along the top of the slate, and the star halfway along is half. **Undo** takes the line back, ink and all, to draw another; after Go it’s **Restart**.',
        'After Go your line falls. A line on a bolt swings from it, and one with a bolt at each end stays put.',
        'Pip has 3 hearts. A bee sting or a moment in a sunbeam costs 1, and a bomb costs 2 unless something solid is in the way.',
        'Spikes, mines, icicles, lava, a rolling boulder or falling off the board end the try right away.',
        'Stars: one for lasting, one for losing no hearts, one for using half the ink or less.',
        'Get a star on a level to open the next one. There are 64, in five slates.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a level',
          blocks: [
            {kind: 'text', text: 'Hold the Line is a puzzle you play on your own. There are no rooms, and it doesn’t add to your [game points](guide:game-points).'},
            {kind: 'list', items: [
              '**On notsogames.com:** open **Hold the Line** from Games, or go to `notsogames.com/games/hold-the-line`.',
              '**In the Activity:** use `/games play` (or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**), then pick **Hold the Line** on the Games tab.',
            ]},
            {kind: 'text', text: 'Pick a level. There are 64, each made by hand. A level opens once you have a star on the one before it. When a level brings in something new, a tip above the board says what it does.'},
          ],
        },
        {
          id: 'slates',
          title: 'Slates',
          blocks: [
            {kind: 'text', text: 'The levels come in five slates, and each slate brings in something new. A slate opens when you reach its first level, by getting a star on the last level of the slate before.'},
            {kind: 'facts', items: [
              {label: 'First chalk', value: 'Levels 1 to 12: bees, bombs, boulders, bolts, lava, mines and crates.'},
              {label: 'Gusts', value: 'Levels 13 to 25: fans.'},
              {label: 'Cold snap', value: 'Levels 26 to 38: icicles and ice.'},
              {label: 'Sunbeam', value: 'Levels 39 to 51: magnifiers and their hot beams.'},
              {label: 'Giving way', value: 'Levels 52 to 64: cracked ground, then everything at once.'},
            ]},
          ],
        },
        {
          id: 'drawing',
          title: 'Drawing your line',
          blocks: [
            {kind: 'list', items: [
              'Press on the board and drag to draw a line, with a mouse, a finger or a pen. Let go to finish it.',
              'You get one line a try, as long as the ink lasts. The chalk mark along the top of the slate shows what’s left, and the star halfway along is half the ink.',
              'A line can’t go through the ground or Pip. It stops against whatever is in the way, and a press on something solid starts the line where you drag off it.',
              'You can draw over lava, but a line touching it burns away once you press Go.',
              '**Undo** takes the line back and gives its ink back, so you can draw another. Once you press Go, the same button is **Restart**, which starts the level over.',
            ]},
            {kind: 'tip', text: 'On a keyboard, **Space** or **Enter** is Go, **Z** is Undo and **R** is Restart.'},
          ],
        },
        {
          id: 'go',
          title: 'Pressing Go',
          blocks: [
            {kind: 'text', text: 'Nothing moves while you draw. **Go** starts the clock in the top right corner, and everything comes to life:'},
            {kind: 'list', items: [
              'Your line turns solid and falls, unless a bolt holds it.',
              'Bees pour out of their hive and fly straight at Pip.',
              'Each bomb counts down the number on it, then blows up.',
              'Boulders roll, some drop in from the top after a moment, and crates and loose mines tumble.',
              'Fans blow, icicles drop, sunbeams shine and cracked ground gives way, some of them only after a moment.',
            ]},
            {kind: 'text', text: 'Pip makes it by still having a heart when the clock reaches zero. After Go your line is set: to change it, press **Restart**, or **Try again** once the try is over.'},
          ],
        },
        {
          id: 'bolts',
          title: 'Bolts',
          blocks: [
            {kind: 'text', text: 'Some levels have bolts, small screws in the board.'},
            {kind: 'list', items: [
              'Start or end a line close to a bolt and it snaps onto it.',
              'A line on one bolt swings around it but doesn’t fall.',
              'A line with a bolt at each end is held at both, so it stays put: a bridge or a wall that doesn’t move.',
            ]},
          ],
        },
        {
          id: 'hearts',
          title: 'Hearts',
          blocks: [
            {kind: 'text', text: 'Pip starts every try with 3 hearts, in the top left corner. Lose them all and the try is over.'},
            {kind: 'facts', items: [
              {label: 'Bee sting', value: '1 heart. Pip flashes for a moment after a hit and can’t be stung again until it stops.'},
              {label: 'Bomb blast', value: '2 hearts, unless something solid is between the bomb and Pip, like a line. The dashed ring around a bomb shows how far it reaches.'},
              {label: 'Sunbeam', value: '1 heart for every moment Pip is in a magnifier’s beam. Like a sting, Pip flashes after each one.'},
              {label: 'A hard knock', value: '1 heart, when a crate, a bomb, a chunk of ground or your line lands on Pip fast.'},
            ]},
            {kind: 'text', text: 'A blast also pushes everything near it away, Pip too, just less from behind a line.'},
          ],
        },
        {
          id: 'dangers',
          title: 'What ends a try',
          blocks: [
            {kind: 'text', text: 'These end the try straight away, however many hearts Pip has left:'},
            {kind: 'list', items: [
              'Touching spikes, or a spiked mine (they’re sharp on every side).',
              'Falling into lava.',
              'An icicle, falling or still hanging.',
              'A rolling boulder. One that has stopped next to Pip is just a rock.',
              'Falling off the bottom of the board.',
            ]},
            {kind: 'tip', text: 'Lava can help too: bees that fly into it are gone, boulders, crates and mines sink, icicles melt, and a bomb that falls in goes off on the spot.'},
          ],
        },
        {
          id: 'hazards',
          title: 'Wind, ice, sunbeams and cracked ground',
          blocks: [
            {kind: 'text', text: 'The later slates bring these in, one at a time:'},
            {kind: 'list', items: [
              '**Fans** blow everything in their stream: Pip, bees, boulders and your line too. Wind stops at a line, so whatever’s behind it is out of the wind. Some fans only blow for a while.',
              '**Icicles** hang still until a moment after Go, then drop. One that touches Pip ends the try, but a line under it stops it and it shatters. While they hang they’re solid, so lines stop against them.',
              '**Ice** is ground with no grip. Your line and Pip slide on it.',
              '**Magnifiers** shine a hot beam, chalked in while you draw. Every moment Pip is in it costs a heart, bees in it burn up, bombs go off and icicles melt. A line in the beam casts shade, but it heats up and after a second or two in all it burns away. Some beams swing back and forth.',
              '**Cracked ground** holds while you draw, then gives way a moment after Go and falls. It shakes just before. A line between two bolts stays up when the ground under it goes.',
            ]},
          ],
        },
        {
          id: 'stars',
          title: 'Stars',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Lasted', value: 'Pip still has a heart when the clock runs out.'},
              {label: 'No hearts lost', value: 'Pip finishes with all 3 hearts.'},
              {label: 'Half the ink or less', value: 'Your line used half the level’s ink or less: it’s the star halfway along your ink.'},
            ]},
            {kind: 'text', text: 'Your best stars on each level are kept, and the level list shows your total. One star is enough to open the next level, so you can come back for the others later.'},
          ],
        },
        {
          id: 'progress',
          title: 'Where your progress is kept',
          blocks: [
            {kind: 'list', items: [
              '**Signed in:** your stars are kept on your account, so they follow you to other devices and between notsogames.com and the Activity. In the Activity you’re always signed in.',
              '**Not signed in:** they’re kept in this browser. Sign in on it later and they move onto your account.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: '**Space** or **Enter** is Go, **Z** is Undo, **R** is Restart and **Escape** goes back to the trail. On the trail, the arrow keys walk the stops, **Home** and **End** jump to its ends, and **Page Up** and **Page Down** change slate.'},
              {label: 'Gamepad', value: 'This game has no gamepad controls yet.'},
            ]},
          ],
        },
      ],
    },

    'loose-ends': {
      title: 'Loose Ends',
      summary: 'Join each pair of matching buttons with thread and cover every square. Endless boards, and a new Daily puzzle every day.',
      quick: [
        'Drag from a button to the other button just like it (same colour, same shape) to stitch them together.',
        'Threads go up, down, left and right, one square at a time, and never cross, except through a buttonhole.',
        'From 7×7, buttonholes let two threads cross, each going straight through.',
        'A puzzle is done when every pair is joined and every square has a thread through it.',
        'Drawing over a thread cuts it. Pull back before you let go and it comes back.',
        'Boards go from 5×5 to 9×9, each with endless levels that get harder as you go, plus an 8×8 Daily puzzle.',
        'Stars: one for solving, one for no hints, one for drawing each thread in one go.',
        '**Undo** takes back your last thread. The arrow keys and **Enter**, or a gamepad, play too.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a puzzle',
          blocks: [
            {kind: 'text', text: 'Loose Ends is a puzzle you play on your own. There are no rooms, and it doesn’t add to your [game points](guide:game-points).'},
            {kind: 'list', items: [
              '**On notsogames.com:** open **Loose Ends** from Games, or go to `notsogames.com/games/loose-ends`.',
              '**In the Activity:** use `/games play` (or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**), then pick **Loose Ends** on the Games tab.',
            ]},
            {kind: 'text', text: 'Then play the **Daily puzzle**, or pick a board size under **Boards** and press **Play** for its next level.'},
          ],
        },
        {
          id: 'threads',
          title: 'Stitching threads',
          blocks: [
            {kind: 'list', items: [
              'Press on a button and drag to the other button of the same colour. The thread follows you square by square: up, down, left or right, never diagonally.',
              'A thread can’t go through a button of another colour, and it stops once it reaches its pair.',
              'Drag back along a thread to make it shorter.',
              'Press on a thread to carry on from that square. Drag from one of its buttons to draw it over from there, or just tap the button to clear it.',
              '**Undo** takes back your last thread (or hint), and any thread it cut comes back with it.',
            ]},
            {kind: 'text', text: 'The puzzle is solved when every pair is joined and every square has a thread through it. Most boards can be solved more than one way, and any of them counts. The text above the board shows how many pairs are joined and how much is covered.'},
            {kind: 'tip', text: 'A button doesn’t cover its own square until its thread leaves it.'},
          ],
        },
        {
          id: 'crossing',
          title: 'When threads meet',
          blocks: [
            {kind: 'text', text: 'Threads never cross (except through a buttonhole, below). Drag one over another and the other is cut back to just before the spot you crossed.'},
            {kind: 'text', text: 'Changed your mind? Pull back before you let go and the cut thread comes back. Once you let go, the cut stays, but **Undo** brings it back.'},
            {kind: 'text', text: 'If a thread won’t go somewhere, the text above the board says why: that square is another thread’s button, the thread is already joined, or the thread tried to turn in a buttonhole.'},
          ],
        },
        {
          id: 'buttonholes',
          title: 'Buttonholes',
          blocks: [
            {kind: 'text', text: 'From **7×7** up, and in the Daily puzzle, some squares are buttonholes: a bound eyelet in the square. The first level of 7×7 shows one on its own.'},
            {kind: 'text', text: 'Two threads can pass through a buttonhole, one left to right and one top to bottom; the one going across lies over the other. A thread goes straight through: it can’t turn, start or end in a buttonhole. One thread through it is enough to cover the square.'},
            {kind: 'tip', text: 'A thread drawn through a buttonhole only cuts a thread going the same way through it.'},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'The arrows move the cursor. **Enter** or **Space** picks up the thread or button under it, the arrows draw, and **Enter** puts it down. **Escape** drops what you’re drawing and brings back what it cut. **Z** is Undo.'},
              {label: 'Gamepad', value: 'The d-pad or left stick moves, **A** picks up and puts down, **B** drops what you’re drawing, **X** is Undo, **Y** is Hint and **Back** is Restart. With nothing held, **B** moves to the buttons at the top.'},
            ]},
          ],
        },
        {
          id: 'stars',
          title: 'Stars',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Solved', value: 'Every pair joined and every square covered.'},
              {label: 'No hints', value: 'Solved without pressing **Hint**.'},
              {label: 'Each thread in one go', value: 'Draw a thread, then move on to the next. Fixing the one you just drew is fine, but going back to one you already left costs this star. Threads a hint laid down don’t count, so you need to draw at least one yourself.'},
            ]},
            {kind: 'text', text: '**Restart** asks once, then clears the board and gives you a fresh go at all three. It can’t be undone. Your best stars on each level are kept.'},
          ],
        },
        {
          id: 'hints',
          title: 'Hints',
          blocks: [
            {kind: 'text', text: '**Hint** lays down one thread from the puzzle’s own answer, for the first pair that isn’t joined yet. Threads in its way are cut back, and since most boards have more than one answer, it may not match the one you’re building. Use as many as you need: any hint costs the no hints star for that try. The first **Hint** of a try asks first: press it again to use it. A thread a hint laid down has a small tack stitched on it.'},
          ],
        },
        {
          id: 'boards',
          title: 'Boards and levels',
          blocks: [
            {kind: 'list', items: [
              'There are five board sizes, from 5×5 to 9×9.',
              'Each size has its own levels, and they never run out. Its card starts on the level after the highest one you’ve solved; use ‹ and › to go back to any level you’ve solved and play it again for more stars. Your best stars on each level are kept, and your place doesn’t move back.',
              'Every size starts easy, with lots of short threads, and gets harder up to about level 40. Harder boards have fewer, longer threads and fewer moves you’re forced into.',
              'After level 40, every level stays hard, each in its own way.',
              'There’s no time limit and no limit on moves, restarts or hints. A hint only costs the No hints star.',
              'Every level is the same puzzle for everyone who plays it.',
              'When you solve one, **Next level** takes you straight to the next.',
            ]},
          ],
        },
        {
          id: 'daily',
          title: 'The Daily puzzle',
          blocks: [
            {kind: 'list', items: [
              'Every day there’s one 8×8 puzzle, medium-hard, with buttonholes, and the same for everyone.',
              'A new one comes at midnight UTC.',
              'Once you solve it, your stars show beside it, and **Play again** lets you go for more.',
              '**Copy result** copies the date and your stars (never the answer) to paste anywhere. **Next** opens the next unsolved level of the board size you played last.',
            ]},
          ],
        },
        {
          id: 'progress',
          title: 'Where your progress is kept',
          blocks: [
            {kind: 'list', items: [
              '**Signed in:** your levels, stars and Dailies are kept on your account, so they follow you to other devices and between notsogames.com and the Activity. In the Activity you’re always signed in.',
              '**Not signed in:** they’re kept in this browser. Sign in on it later and they move onto your account.',
              '**A puzzle left part-way** stays as it was in this browser: open the same level or Daily again and your threads are back.',
            ]},
          ],
        },
      ],
    },

    'lantern-siege': {
      title: 'Lantern Siege',
      summary: 'Outnumbered? Turn adjacent shadows, then keep your beacon lit through the reply.',
      quick: [
        'Pick a piece. **Grow** one hex to leave a copy, or **Leap** two and leave a gap.',
        'All opponents touching the landing change sides. Tap again to confirm.',
        'In the campaign, hold the brass rings through the counterattack.',
        'In a duel, each side opens once. More pieces across two rounds wins.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Find a safe landing',
          blocks: [
            {kind: 'text', text: 'Select one of your pieces, then an empty hex. A **plus** adds a neighbor. A **broken arc** jumps exactly two steps, even around a corner or over another piece. Only the landing turns enemies. The new allies never start a second wave.'},
            {kind: 'text', text: 'Check the outlines and the projected counts. Can the opponent land in the gap you leave? Tap another tile to compare before committing.'},
          ],
        },
        {
          id: 'campaign',
          title: 'Keep the beacon lit',
          blocks: [
            {kind: 'text', text: 'The **Campaign** spans 30 battles in five regions. You start with one keeper. Land on a brass ring or turn the shadow guarding it. Hold the required number of beacons at the same time after the reply. The last battle needs five. Turning every shadow also wins.'},
            {kind: 'text', text: 'You can **leap over a gap**, but neither side can land there. **Violet spires** block jumps. For a diagonal leap, one of the two paths must be clear of spires. Look for the broken arc to see where a leap is possible.'},
            {kind: 'text', text: '**Cracked stones** fall away when a piece leaps off them. Grow to keep the stone. Both sides can jump across the new gap. A piece that changes sides stays on its stone.'},
            {kind: 'text', text: 'A blocked side passes. Your pass costs a move and their pass counts as a reply. If you run out of moves or the board fills, check the beacons after the reply. Lose your last keeper and the battle ends. **Undo** takes back both moves. **Battles** lets you replay any fight and see your best counts.'},
          ],
        },
        {
          id: 'duels',
          title: 'Duel scoring',
          blocks: [
            {kind: 'text', text: 'Three pieces each, no beacons. A full board scores one per piece. Taking the last enemy scores **19 to 0**. Swap the opener for a fresh board. Add both rounds. Equal totals draw. In rooms, giving up ends the entire match.'},
            {kind: 'text', text: 'After six leaps in a row between both players, the next move must grow. Grow resets the count. If you cannot make a legal move, you pass automatically.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'text', text: 'Tap a small tile once to zoom in, drag to pan and use the zoom button to reset. Select a landing twice or press **Move**. Use arrows or the D-pad to move focus, Enter, Space or A to select and confirm, and Escape or B to go back. In the campaign, X undoes and Y opens Battles.'},
          ],
        },
      ],
    },
    'zen-fabric-lab': {
      title: 'Zen Fabric Lab',
      summary: 'Stretch six fabrics, uncover gold, or find out which thread will drop the brass weight.',
      quick: [
        '**Zen Lab** lets you pinch, tear and repair six fabrics. Choose **Modes** to try a challenge.',
        'Uncover at least 90% of the gold in a puzzle. Pin the red stitches to stop a tear before it reaches them.',
        'In **Unveil race**, finish three matching sheets first. In **Shared loom**, work on one cloth together.',
        'In **Don’t Drop the Weight**, tear 12 threads and wait two seconds. If the weight drops on your turn, you lose.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Pick a way to play',
          blocks: [
            {kind: 'text', text: 'Open **Zen Fabric Lab** from Games on the website or in the Activity. Choose **Play solo** for the untimed studio, the campaign, today’s sheet or a game against NotSoBot. Start a room to play with friends.'},
          ],
        },
        {
          id: 'unveil',
          title: 'Precision Unveil and daily sheets',
          blocks: [
            {kind: 'text', text: 'Pull gently with **Pinch** or choose **Peek** to see through the cloth. A full pull tears it. **Snag** opens a shorter vertical run. Watch the highlighted path before you cut.'},
            {kind: 'text', text: 'Put a pin directly on the red stitching. It stops a run in that column and the two beside it. Cross a red stitch and you have to undo or retry. On ripstop, the woven bars also stop tears.'},
            {kind: 'text', text: 'Clear 90% to pass. For three stars, keep 95% of your cuts inside the gold, stay within the pull count and save at least one pin. Try 24 sheets across four chapters. A new daily sheet arrives at midnight UTC. Share your result without showing the pattern.'},
            {kind: 'text', text: 'Aim with the arrow keys or the d-pad, then use Enter or A. Use 1 to 5 to select tools, X to cycle and P or Y to peek. On touch screens, tap to aim, adjust with the arrows and press **Apply**.'},
          ],
        },
        {
          id: 'weight',
          title: 'Don’t Drop the Weight',
          blocks: [
            {kind: 'text', text: 'Two to eight players take turns. Pull or snag until the ring fills. Leave enough threads between the brass weight and the rim to support it. During the two-second pause, frayed ends can still split. Running out of time also counts as a drop.'},
            {kind: 'text', text: 'In **Escalate**, a new marble lands every fourth turn, up to four weights. Cut a gold ring to halve your quota. The last successful player wins a single drop. In elimination, each drop removes a player until one remains.'},
          ],
        },
        {
          id: 'together',
          title: 'Work together or race',
          blocks: [
            {kind: 'text', text: 'Up to six people can share a loom. Pull, pin, slice and stitch the same fabric. A material change clears it for everyone. The host can tune it or turn on the spotlight to demonstrate while others watch and react.'},
            {kind: 'text', text: 'In a race, up to eight people get identical patterns. Each player has their own cloth. Watch the sheet count, gold revealed and stars above the loom. A torn red stitch resets only your current sheet when you retry.'},
          ],
        },
        {
          id: 'materials',
          title: 'Fabric weaves',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Silk Organza', value: 'Gossamer sheer plain-weave with delicate grazing sheen that thins smoothly when pulled and zips into tapered vertical runs.'},
              {label: 'Duchesse Satin', value: 'Luminous 4-harness diagonal satin lustre with soft drapes and clean straight-grain splits.'},
              {label: 'Ribbed Jersey Knit', value: 'Interlocking ribbed knit wales that lift into deep elastic cones with punchy snap-back.'},
              {label: 'Herringbone Twill', value: 'Tailored alternating chevron twill with high structural bias hold.'},
              {label: 'Slubbed Linen', value: 'Organic flax cross-weave featuring irregular natural warp and weft slub yarns.'},
              {label: 'Technical Ripstop', value: 'Translucent nylon taffeta with reinforced 8×8 double-stitched grid seams that arrest ladders cleanly.'},
            ]},
          ],
        },
        {
          id: 'tools',
          title: 'Tools',
          blocks: [
            {kind: 'list', items: [
              '**Pinch (`1`):** Drag outward to lift a smooth 3D cone and ramp Tension from 0% to 100%. Release early to snap back intact, or pull past 100% to tear continuously. Hold `Shift` and click to set a 2-hand anchor point.',
              '**Snag (`2`):** Seed a delicate vertical run cleanly anywhere on the surface.',
              '**Ripper (`3`):** Drag across the fabric for continuous oriented slits that truly part flaps.',
              '**Pin (`4`):** Tap to tack, or drag a fold in 3D before releasing; tap an existing pin to release it.',
              '**Stitch (`5`):** Drag across an open tear to physically cinch it closed with gold cross-stitches.',
              '**Steam (`6`):** Brush warm steam over stretched or creased cloth to relax plastic fold memory back to rest.',
              '**Undo (`Z`) & Fresh (`R`):** Step back up to twelve actions or mount a fresh swatch at any time.',
            ]},
          ],
        },
        {
          id: 'lab',
          title: 'Atelier tuning',
          blocks: [
            {kind: 'text', text: 'Press **Tune** (`L`) to open the tuning drawer and adjust **Yarn Weight**, **Elasticity**, **Ladder Tendency**, **Pre-Tension**, **Gravity**, **Breeze Source**, **Grip Radius**, **Studio Breeze**, **Grazing Light**, **Brass Weight**, and **Stress Map** in real time. Drag the 3D wind tell-tale dial (or slide **Breeze Source**) to aim incoming air currents.'},
            {kind: 'text', text: 'Drop the 3D **Brass Weight** (`W`) to indent a weighted pocket into intact cloth (or watch it drop right through an open slice), and toggle **Stress Map** (`H`) to inspect live grain tension contours.'},
            {kind: 'text', text: 'Switch 3D mounts between **Tension Loom**, **Tambour Hoop**, and **Pleated Drape**, or swap backing plates between **Alabaster Linen**, **Petrol Slate**, **Drafting Mat**, and **Smoked Walnut**.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controls & shortcuts',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Tools & actions', value: '`1–6` switch tools · `[` / `]` or `Shift + Scroll` cycle grip radius · `W` brass weight · `H` stress map · `Z` / `Ctrl+Z` undo · `Shift+Z` / `Ctrl+Y` redo · `R` fresh swatch · `L` tuning drawer · `C` / `0` reset camera · `Esc` close or release 2nd hand.'},
              {label: '3D Camera', value: 'Drag the studio background (or right-drag / Alt+drag) to orbit gently, double-click background to recenter, and scroll/pinch to zoom.'},
            ]},
          ],
        },
      ],
    },

    'twin-stacks': {
      title: 'Twin Stacks',
      summary: 'Mahjong solitaire: take matching pairs of free tiles off the stacks until the board is empty. Every deal can be cleared.',
      quick: [
        'Take the tiles off in matching pairs until none are left.',
        'You can only take a **free** tile: nothing on top of it, and its left or right side open.',
        'Pairs are two identical tiles. Any flower goes with any flower, and any season with any season.',
        'Tap a free tile to pick it up, then tap its match. Tap it again to put it down.',
        '**Undo** as often as you like. **Hint** shows a pair that keeps the board clearable.',
        'Three levels for every layout: **Calm**, **Normal** and **Tricky**. Every deal can be cleared.',
        'The arrow keys and **Enter**, or a gamepad, play too.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a game',
          blocks: [
            {kind: 'text', text: 'Twin Stacks is Mahjong solitaire, a tile-matching game you play on your own. You don’t need to know Mahjong: it only uses the tiles. There are no rooms, and it doesn’t add to your [game points](guide:game-points).'},
            {kind: 'list', items: [
              '**On notsogames.com:** open **Twin Stacks** from Games, or go to `notsogames.com/games/twin-stacks`.',
              '**In the Activity:** use `/games play` (or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**), then pick **Twin Stacks** on the Games tab.',
            ]},
            {kind: 'text', text: 'Then pick a layout and a level and press **Play**. New to it? Start with the smallest layout on **Calm**.'},
          ],
        },
        {
          id: 'free',
          title: 'Free tiles',
          blocks: [
            {kind: 'text', text: 'The tiles are piled up in stacks, a few layers high. A tile is **free** when both of these are true:'},
            {kind: 'list', items: [
              'Nothing is on top of it, not even partly.',
              'Its left side or its right side is open: no tile right next to it on that side, in the same layer.',
            ]},
            {kind: 'text', text: 'Only free tiles can be taken. Tiles in the middle of a row wait until the tiles at one of its ends are gone, and a tile under a stack waits until the stack above it is cleared.'},
            {kind: 'text', text: 'Tap a tile that isn’t free and it gives a little shake, the tiles in its way are outlined, and the line above the board says why: **Covered**, or **Both sides closed**.'},
            {kind: 'tip', text: 'Tiles that can be seen but aren’t free yet are dimmed a little, so the free ones stand out. You can turn that off in the settings.'},
          ],
        },
        {
          id: 'matching',
          title: 'Making pairs',
          blocks: [
            {kind: 'steps', items: [
              'Tap a free tile to pick it up. Its free matches get an outline.',
              'Tap one of them: the two come off the board together.',
              'Changed your mind? Tap the picked tile again (or press **Escape**) to put it down.',
            ]},
            {kind: 'text', text: 'A pair is two tiles with the same face: two 5 of Dots, two East winds, two red dragons. The only exceptions are the **flowers** and the **seasons**: there’s one of each, and any flower pairs with any other flower, any season with any other season.'},
            {kind: 'text', text: 'Clear every tile off the board and you’ve won. You see your time, the hints and undos you used, and **New best** when it’s your quickest yet.'},
          ],
        },
        {
          id: 'tiles',
          title: 'The tiles',
          blocks: [
            {kind: 'text', text: 'There are four of every tile except the flowers and seasons. Each one has its number in a corner, so you don’t need to read the Chinese characters.'},
            {kind: 'facts', items: [
              {label: 'Dots', value: 'Circles, 1 to 9.'},
              {label: 'Bamboo', value: 'Sticks, 1 to 9.'},
              {label: 'Characters', value: 'A number with the character 萬 under it, 1 to 9.'},
              {label: 'Winds', value: 'East, South, West and North.'},
              {label: 'Dragons', value: 'Red, green and white.'},
              {label: 'Flowers and seasons', value: 'Four of each, one tile apiece. Only in the biggest layout, where any flower pairs with any flower and any season with any season.'},
            ]},
          ],
        },
        {
          id: 'helpers',
          title: 'Undo, Hint and starting over',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Undo', value: 'Puts your last pair back. Use it as often as you like, all the way back to the start. It’s how you fix a pair you took too soon.'},
              {label: 'Hint', value: 'Outlines a free pair that still leaves the board clearable. It never tells you the board is lost.'},
              {label: 'Restart', value: 'The same deal from the start. It asks first.'},
              {label: 'New deal', value: 'A new board on the same layout and level.'},
            ]},
            {kind: 'text', text: 'Run out of free pairs and you’re stuck. That isn’t a loss: **Undo** a few pairs and try another way, **Restart**, or take a **New deal**.'},
            {kind: 'tip', text: 'Clear a board without any hints or undos and it counts as a clean clear.'},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'The arrows move between the tiles you can see. **Tab** and **Shift+Tab** jump between free tiles (only to the matches once one is picked up). **Enter** or **Space** picks up a tile or makes the pair. **Escape** puts it down, then goes back. **Z** or **Backspace** is Undo, **H** is Hint.'},
              {label: 'Gamepad', value: 'The d-pad or left stick moves, **RB** and **LB** jump between free tiles, **A** picks up or pairs, **B** puts down then goes back, **X** is Undo, **Y** is Hint and **Back** (or **Select**) is Restart, which asks first.'},
            ]},
          ],
        },
        {
          id: 'levels',
          title: 'Layouts and levels',
          blocks: [
            {kind: 'list', items: [
              'There are six layouts, from **Sprout** (72 tiles) to **Full Bloom** (all 144, the only one with flowers and seasons).',
              'Each layout has three levels. **Calm** deals leave you lots of ways through, **Normal** ones fewer, and **Tricky** ones only a few, so a pair taken too soon matters more.',
              'Every deal is built so it can be cleared: it’s never down to luck. If you’re stuck, a different order would have worked, and **Undo** can take you back to it.',
              'There’s no time limit and no limit on undos, hints or new deals.',
            ]},
          ],
        },
        {
          id: 'progress',
          title: 'Where your progress is kept',
          blocks: [
            {kind: 'list', items: [
              '**Signed in:** your clears and best times on each layout and level are kept on your account, so they follow you to other devices and between notsogames.com and the Activity. In the Activity you’re always signed in.',
              '**Not signed in:** they’re kept in this browser. Sign in on it later and they move onto your account.',
              '**A board left part-way** stays in this browser, one for each layout and level: **Continue** picks it up where you left it.',
            ]},
          ],
        },
      ],
    },

    'tower-of-power': {
      title: 'Tower of Power',
      summary: 'Leap from Pip’s home keep into enemy tower rooms, defeat weaker monsters to absorb their power, collapse floors behind you and clear every monster.',
      quick: [
        'Tap **any unlocked room** on any floor of any enemy tower — Pip leaps straight into it.',
        'Defeat monsters strictly **weaker** than Pip’s current power (green numbers) to absorb their strength. Attacking a stronger monster (red number) fails the level.',
        'When Pip leaps out of an enemy room, that vacated floor collapses and the upper floors drop down.',
        'Pick up **potions (`+n`)**, **swords (`×m`)** and **keys** to unlock barred rooms, and watch out for **poisons (`−n`)** and **cursed chests (`÷d`)**.',
        'Clear all monsters (`💀 x0`) to finish the stage — you don’t need to touch leftover hazards.',
        'Tap the **lightbulb** at the bottom of the island for a solver-backed hint.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a raid',
          blocks: [
            {kind: 'text', text: 'Tower of Power is a solo tower-conquest puzzle you play on your own. There are no rooms, and it doesn’t add to your [game points](guide:game-points).'},
            {kind: 'list', items: [
              '**On notsogames.com:** open **Tower of Power** from Games, or go to `notsogames.com/games/tower-of-power`.',
              '**In the Activity:** open **Games** and pick **Tower of Power** under **On your own**.',
            ]},
          ],
        },
        {
          id: 'stalks',
          title: 'Towers and collapsing floors',
          blocks: [
            {kind: 'text', text: 'Pip starts inside the 1-floor home keep on the left (blue flag). One or two enemy towers stand to the right (red flags), three from chapter 4 and four in chapter 6. When the towers don’t all fit, drag the scene, scroll, or use the arrows at its edges to look across them.'},
            {kind: 'text', text: 'You can leap directly into **any unlocked room on any floor** — bottom, middle or top. Pip stays in that room until your next move, and whenever Pip leaps out of a conquered enemy room, that floor shatters and the floors above drop down.'},
          ],
        },
        {
          id: 'stops',
          title: 'Monsters, items and locks',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Monsters', value: 'Green numbers are weaker than Pip and safe to defeat (their power adds to yours). Red numbers are too strong and trigger **BLOCKED**.'},
              {label: 'Potions (+n)', value: 'Add `n` directly to Pip’s power.'},
              {label: 'Swords (×m)', value: 'Multiply Pip’s power by `m`. Save them until after you’ve stacked smaller wins and potions.'},
              {label: 'Poisons (−n)', value: 'Subtract `n` from Pip’s power — skip them unless you have to.'},
              {label: 'Cursed chests (÷d)', value: 'Divide Pip’s power by `d` (rounded down). Some cursed chests also hold a gold key.'},
              {label: 'Keys & barred rooms', value: 'Grab a gold key to open an iron-barred room on another floor.'},
            ]},
          ],
        },
        {
          id: 'par',
          title: 'Winning and stars',
          blocks: [
            {kind: 'text', text: 'The stage clears the moment **all monsters are defeated (`💀 x0`)**. Every level is checked by an exact solver.'},
            {kind: 'facts', items: [
              {label: '3 stars', value: 'Clear at the maximum possible power without using Hint.'},
              {label: '2 stars', value: 'Clear without Hint (or reach max power after taking a hint).'},
              {label: '1 star', value: 'Clear below max power after taking a hint.'},
            ]},
          ],
        },
        {
          id: 'helpers',
          title: 'Hint and Pause',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Hint (lightbulb)', value: 'Frames the optimal next room with yellow corner brackets.'},
              {label: 'Pause (||)', value: 'Restart the current level or jump back to any stage you’ve unlocked.'},
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Arrow keys (D-pad)', value: 'Move the room bracket across towers and floors.'},
              {label: 'Enter / Space (A)', value: 'Leap into the selected room.'},
              {label: 'H (Y)', value: 'Highlight the optimal next room.'},
              {label: 'R (Select) / Esc', value: 'Restart the level or toggle Pause.'},
            ]},
          ],
        },
        {
          id: 'progress',
          title: 'Your progress',
          blocks: [
            {kind: 'text', text: 'Your highest stage and best stars per level save in this browser and sync to your account whenever you’re signed in.'},
          ],
        },
      ],
    },

    'head-count': {
      title: 'Head Count',
      summary: 'Steer Pip’s froglet pack down a woodland stream, pick or straddle math gates, dodge river hazards and reach the finish with a crowd.',
      quick: [
        'Drag left and right across the stream (or use **Left/Right** or **A/D**, or a gamepad stick) to steer your pack.',
        'Green/blue gates (**`+n`**, **`×m`**) grow your pack; red gates (**`−n`**, **`÷d`**) shrink it.',
        'A wide pack **straddling** two gates splits proportionally so each side takes its own gate’s math.',
        'Stay inside **narrow bridges** and dodge **waterwheel saws**, **swinging logs**, **snapping turtles** and **red rival packs**.',
        'Climb the **waterfall stairs** or defeat the **river boss** at the end to clear the stage and earn up to 3 stars.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a run',
          blocks: [
            {kind: 'text', text: 'Head Count is a solo stream runner across 5 chapters (50 stages). There are no rooms, and it doesn’t add to your [game points](guide:game-points).'},
            {kind: 'list', items: [
              '**On notsogames.com:** open **Head Count** from Games, or go to `notsogames.com/games/head-count`.',
              '**In the Activity:** open **Games** and pick **Head Count** under **On your own**.',
            ]},
          ],
        },
        {
          id: 'steering',
          title: 'Steering the pack',
          blocks: [
            {kind: 'text', text: 'Drag horizontally anywhere on the stream, tap toward a lane, use **ArrowLeft/ArrowRight** or **A/D**, or steer with a gamepad left stick / D-pad.'},
            {kind: 'text', text: 'Press **R** (or **Y** / **Select** on a gamepad) to restart immediately, or **Esc** to return to the trail.'},
          ],
        },
        {
          id: 'gates',
          title: 'Math gates and straddling',
          blocks: [
            {kind: 'text', text: 'If 85% or more of your froglets pass cleanly through one side of a gate pair, the whole pack takes that gate. If your wide pack **straddles** the center, it splits proportionally so each half gets its own side’s math.'},
            {kind: 'facts', items: [
              {label: '+n / ×m gates', value: 'Add `n` froglets or multiply your pack by `m`.'},
              {label: '−n / ÷d gates', value: 'Subtract `n` froglets or divide your pack by `d` (rounded down). Reaching 0 ends the run.'},
              {label: 'Sliding gates', value: 'Later chapters add moving bonus gates that drift back and forth across the stream.'},
            ]},
          ],
        },
        {
          id: 'hazards',
          title: 'River hazards and rivals',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Red rival packs', value: 'Clash 1-for-1 when they meet your pack. Steer into smaller packs only when you outnumber them.'},
              {label: 'Narrow bridges', value: 'Stone piers narrow the channel; outer froglets hanging past the plank deck splash off.'},
              {label: 'Saws & swinging logs', value: 'Waterwheel saws and anchored timber hammers sweep across lanes and trim anyone they clip.'},
              {label: 'Snapping turtles', value: 'Patrol across the current in later gorges — weave around their shells.'},
            ]},
          ],
        },
        {
          id: 'finish',
          title: 'Stairs and river bosses',
          blocks: [
            {kind: 'text', text: 'Normal stages finish at a **waterfall stair cascade** (`×1` to `×5`), where your pack charges up tiers together. Every 5th and 10th stage ends in a pool guarded by a **Crawdad**, **Snapper**, or **King Crab** boss that clashes against your pack until its HP hits 0.'},
          ],
        },
        {
          id: 'stars',
          title: 'Stars',
          blocks: [
            {kind: 'text', text: 'Every stage is verified winnable at 3 stars. Your surviving froglet count at the finish determines 1, 2 or 3 stars.'},
          ],
        },
        {
          id: 'progress',
          title: 'Your progress',
          blocks: [
            {kind: 'text', text: 'Your highest stage and best stars per level save in this browser and sync to your account whenever you’re signed in.'},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: '**Left** and **Right** (or **A** and **D**) steer, and the first press starts the run. **R** replays the level and **Escape** goes back to the trail.'},
              {label: 'Gamepad', value: 'The left stick or d-pad steers and starts the run. **Y** or **Select** replays the level.'},
            ]},
          ],
        },
      ],
    },

    'pond-patrol': {
      title: 'Pond Patrol',
      summary: 'Lead Pip’s froglet squad down a patrol stream, fire water pellets into reed gates without cracking them, smash jars for shells, and defeat river bosses.',
      quick: [
        'Your froglets auto-spit water pellets straight ahead; drag left/right (or use **Left/Right**, **A/D**, or a gamepad stick) to steer and aim.',
        'Shooting a **reed gate** raises its bonus up toward its red striped cap—pushing past the cap **cracks** it back to its starting value.',
        'Upgrade gates boost squad size (`+n`, `×m`), spit rate (`SPD`), pellet power (`PWR`), or spitter weapon (`Twin`, `Bubble`, `Geyser`).',
        'Repel **crawler**, **skitter**, **shellback**, and **stag beetle** waves, and smash **driftwood** and **clay jars** for **shells**.',
        'Spend shells in the **Shell Shop** between runs for permanent upgrades, and defeat the **river boss** at the end of each stage.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a patrol',
          blocks: [
            {kind: 'text', text: 'Pond Patrol is a solo shoot-the-gate runner across 5 chapters (50 stages). There are no rooms, and it doesn’t add to your [game points](guide:game-points).'},
            {kind: 'list', items: [
              '**On notsogames.com:** open **Pond Patrol** from Games, or go to `notsogames.com/games/pond-patrol`.',
              '**In the Activity:** open **Games** and pick **Pond Patrol** under **On your own**.',
            ]},
          ],
        },
        {
          id: 'shooting',
          title: 'Steering and auto-spitting',
          blocks: [
            {kind: 'text', text: 'Your squad marches forward and fires water pellets straight ahead automatically. Drag horizontally across the stream, use **ArrowLeft/ArrowRight** or **A/D**, or steer with a gamepad stick / D-pad to aim your stream.'},
            {kind: 'text', text: 'Press **R** (or **Y** / **Select** on a gamepad) to restart immediately, or **Esc** to return to the trail.'},
          ],
        },
        {
          id: 'gates',
          title: 'Cracking gates and spitter tiers',
          blocks: [
            {kind: 'text', text: 'Every reed gate starts at a base value (often negative) and charges up with each pellet hit. Watch the charge bar and red striped danger zone: feeding one shot past the cap cracks the gate right back to its starting value.'},
            {kind: 'facts', items: [
              {label: 'Squad & Multiplier gates', value: 'Add froglets (`+n`) or multiply your squad (`×m`) when you pass through.'},
              {label: 'SPD & PWR gates', value: 'Boost firing cadence or pellet damage for the rest of the run.'},
              {label: 'Weapon gates', value: 'Upgrade from `PEBBLE` to `TWIN` (dual stream), `BUBBLE` (splash AoE), and `GEYSER` (piercing bolts).'},
            ]},
          ],
        },
        {
          id: 'waves',
          title: 'Beetle waves, props, and bosses',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Beetle horde', value: 'Crawlers march steadily, skitters weave side to side, armored shellbacks soak fire, and horned stag beetles drop bonus shells.'},
              {label: 'Driftwood & clay jars', value: 'Smash props in the stream to collect shells—even if a run ends early, collected shells stay with you.'},
              {label: 'River bosses', value: 'Snapclaw, Brambleback, Mudjaw, Ironhorn, and The Claw guard each stage’s finish. Steer with their sweep to bring their HP to 0.'},
            ]},
          ],
        },
        {
          id: 'shop',
          title: 'The Shell Shop',
          blocks: [
            {kind: 'text', text: 'Open the **Shell Shop** from the trail to spend shells on **Extra Froglets**, **Rapid Spit**, **Heavy Drops**, and **Crack Sight** (which shows the exact shots remaining before a gate cracks). All 50 stages are verified clearable at 3 stars with zero upgrades, so upgrades are a fun boost rather than a requirement.'},
          ],
        },
        {
          id: 'stars',
          title: 'Stars',
          blocks: [
            {kind: 'text', text: 'Defeating the stage boss clears the run; your surviving froglet count determines 1, 2, or 3 stars.'},
          ],
        },
        {
          id: 'progress',
          title: 'Your progress',
          blocks: [
            {kind: 'text', text: 'Your highest stage, best stars, lifetime shells, and Shell Shop upgrades save in this browser and sync to your account whenever you’re signed in.'},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: '**Left** and **Right** (or **A** and **D**) steer and aim; shooting is automatic. **Space**, **Enter** or the first steer starts the run. **R** replays the level and **Escape** goes back to the trail.'},
              {label: 'Gamepad', value: 'The left stick or d-pad steers and starts the run. **Y** or **Select** replays the level. In the Shell Shop the d-pad moves, **A** buys and **B** closes it.'},
            ]},
          ],
        },
      ],
    },

    'tide-clash': {
      title: 'Tide Clash',
      summary: '2–4 player descending abyssal arena battle: morph across asymmetric deep-sea species, deflect shots with Siphon Surge, slam rivals into trench walls, and swim into live Feeding Frenzy pods online or locally.',
      quick: [
        'Battle in **1v1 Dive**, **3–4p Frenzy**, **2v2 Pods**, **Online Trench Rooms**, or **Abyss Gauntlet** (with Apex Leviathan bosses every 3rd wave).',
        'Trigger **Siphon Surge** (`Right-Click`, `Shift`, `E`, `LT/B`, or the touch Surge button) to fire a directional hydro-jet shockcone that whips shots back, blasts foes into walls, and activates siphon organs.',
        'Between clashes, vents release **4–6 floating Bio-Specimens** right in the arena—trailing swimmers swim up and chomp living organs (up to **Double-Chomp** in deep clashes) to graft onto their critter.',
        'Every clash sinks deeper through four ocean zones across 16 sculpted trench arenas until superheated **Trench Boil** plumes rise from the abyssal floor after 22 seconds.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a dive',
          blocks: [
            {kind: 'text', text: 'Tide Clash supports 1–4 players locally, **2–4p Online Trench Rooms**, or solo runs with AI bots (your solo wins, Gauntlet best wave, and discovered Bio-Codex sync to your account; rooms do not add to [game points](guide:game-points)). You spawn inside the playable **Sunlit Shallows** reef: swim into any **Species Alcove** to morph critter live, open **Online** to host or join a 2–4p room, or hold in the central **Dive Trench Vortex** / click **Dive Trench**.'},
            {kind: 'list', items: [
              '**On notsogames.com:** open **Tide Clash** from Games, or go to `notsogames.com/games/tide-clash`.',
              '**In the Activity:** open **Games** and pick **Tide Clash** under **On your own**.',
            ]},
          ],
        },
        {
          id: 'combat',
          title: 'Species, Siphon Surge & Wall-Slams',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Four Asymmetric Species', value: '**Lantern Angler** tugs hit prey toward close-range jaws; **Mantis Snapper** fires sonic Cavitation Punches and deals dash-ram damage; **Phantom Jelly** glides fastest with 2 Fin-Kick Dashes and chilling twin orbs; **Crown Urchin** sprays 3-spine fans and deals contact thorns.'},
              {label: 'Siphon Surge', value: 'A `75°` hydro-jet shockcone along your aim (`Right-Click` / `Shift` / `E` / `LT`) that whips enemy shots back (`1.3×` speed), shoves swimmers & reef relics, and fires any grafted siphon organs.'},
              {label: 'Wall-Slams', value: 'Knocking an enemy at high speed into solid reef rock or a Giant Clam slams them for heavy bonus impact damage.'},
            ]},
          ],
        },
        {
          id: 'drafting',
          title: 'Live Feeding Frenzy & Bio-Codex',
          blocks: [
            {kind: 'text', text: 'Between clashes, the open feeding basin releases **4–6 floating Bio-Specimens** (`Jaws`, `Siphon`, `Shell`, `Nerve`) inside sculpted scallop-shell cards (`1–6`, gamepad `LB/RB` + `X`, or click/tap)—including electric arcs, comb-jelly prism rays, pilot remoras, ink clouds, sargassum snares, urchin sea-mines, and leviathan dread-scutes. Hadal depths, comeback deficits, and Gauntlet Apex waves trigger **Double Feeding (Pick 2)**. Open **Bio-Codex** or press `Tab` anytime to browse all 40 specimens and inspect live organ anatomy.'},
          ],
        },
        {
          id: 'arenas',
          title: 'Descending Trench, Apex Bosses & Thermal Boil',
          blocks: [
            {kind: 'text', text: 'Matches descend across 16 sculpted polygonal arenas spanning **Sunlit Shallows** coral atolls, **Twilight Kelp** shipwreck ribs, **Thermal Vents** magma chimneys, and **Hadal Abyss** leviathan spines. In **Abyss Gauntlet**, every 3rd wave unleashes an armored **Apex Boss** (**Dread Matriarch**, **Mantis Emperor**, **Abyssal Sovereign**). After 22 seconds, superheated **Trench Boil** vents surge up from the floor.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'KB + Mouse', value: '`WASD` 360° swim, `Space` Fin-Kick Dash, Mouse aim, `Left-Click` fire, `Right-Click / Shift / E` Siphon Surge.'},
              {label: 'Split KB (P2)', value: '`Arrows` 360° swim, `M` Fin-Kick Dash, `K` fire, `L` Siphon Surge.'},
              {label: 'Gamepads (1–4)', value: 'Left stick 360° swim, `A` Fin-Kick Dash, Right stick aim, `RT/X` fire, `LT/B` Siphon Surge, `LB/RB` + `X` pick pod, `Start` pause.'},
              {label: 'Mobile Touch', value: 'Left thumbstick 360° swim, Right thumbstick aim & fire, dedicated **Dash** and **Surge** buttons, tap scallop cards to chomp.'},
            ]},
          ],
        },
      ],
    },

    'pull-through': {
      title: 'Pull Through',
      summary: 'Pull pins and slide two-way locks in the right order to cool hot mud into basalt bridges, collect shiny pebbles, outsmart Bog Pikes, and keep Pip safe.',
      quick: [
        'Tap or drag a brass pull pin in the direction of its handle to retract it.',
        'Drop pond water onto glowing hot mud to harden it into solid porous basalt stepping stones.',
        'Keep lava away from shiny golden pebbles—molten mud vaporizes pebbles on contact.',
        'Slide blue two-way locks back and forth between stops to split flows or close a second gate.',
        'Clear the chamber without hints within par pulls to earn all 3 stars.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a puzzle',
          blocks: [
            {kind: 'text', text: 'Pull Through is a solo physics puzzle across 3 chapters (30 chambers: Sunken Vaults, Sliding Locks, and Deep Cisterns). There are no rooms, and it doesn’t add to your [game points](guide:game-points).'},
            {kind: 'list', items: [
              '**On notsogames.com:** open **Pull Through** from Games, or go to `notsogames.com/games/pull-through`.',
              '**In the Activity:** open **Games** and pick **Pull Through** under **On your own**.',
            ]},
          ],
        },
        {
          id: 'pins',
          title: 'Pulling pins and chamber goals',
          blocks: [
            {kind: 'text', text: 'Tap or swipe a brass pin to pull it clear of the chamber. Depending on the chamber, you win by collecting golden pebbles at Pip, clearing all Bog Pikes, or keeping both Pip and a trapped froglet friend safe until hazards settle.'},
          ],
        },
        {
          id: 'elements',
          title: 'Water, hot mud, boulders, and pikes',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Water + hot mud', value: 'Drops cool molten mud into solid porous basalt stones—more falling water seeps right through top basalt to cool deeper pockets.'},
              {label: 'Lava hazards', value: 'Hot mud ends the try if it reaches Pip or a friend, and vaporizes golden pebbles.'},
              {label: 'Boulders & Bog Pikes', value: 'Heavy stone boulders tumble down slopes to crush Bog Pikes; don’t let a Bog Pike drop onto Pip.'},
            ]},
          ],
        },
        {
          id: 'sliders',
          title: 'Two-way sliding locks',
          blocks: [
            {kind: 'text', text: 'Starting in Chapter 2, blue two-way slider pins toggle cleanly between two stone stops instead of disappearing. Pull once to open one path, let the first payload clear, then slide it back to seal or divert the next.'},
          ],
        },
        {
          id: 'stars',
          title: 'Stars and hints',
          blocks: [
            {kind: 'text', text: 'Beat a chamber within its par pull count with no hints for 3 stars. Exceeding par or revealing the next pin with **Hint** caps the clear at 2 stars (or 1 star if both happen).'},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Arrow keys', value: 'Cycle through remaining active pins.'},
              {label: 'Enter or Space', value: 'Pull or slide the selected pin.'},
              {label: 'H / R / Esc', value: 'Highlight hint pin, restart chamber, or dismiss overlay / return to trail.'},
            ]},
          ],
        },
        {
          id: 'progress',
          title: 'Your progress',
          blocks: [
            {kind: 'text', text: 'Your cleared chambers and best star ratings save locally and sync to your account when you sign in.'},
          ],
        },
      ],
    },

    'game-points': {
      title: 'Game points',
      summary: 'One points total for every NotSoBot game, with server and global leaderboards.',
      quick: [
        'Points from every NotSoBot game add up to one total.',
        'Flag Guesser’s count one for one: a flag worth 3 adds 3. Letter Trail adds a quarter of its score, rounded up.',
        'Each game counts up to 300 points a day.',
        'In chat they count when you answer, in the Activity when the game ends.',
        '`/games points` shows your total, `/games leaderboard` the top players.',
      ],
      sections: [
        {
          id: 'earning',
          title: 'Earning points',
          blocks: [
            {kind: 'text', text: 'Every game adds to the same total. [Flag Guesser](guide:flag-guesser)’s points count one for one. [Letter Trail](guide:letter-trail) scores run higher for the same time played, so a quarter of its score counts, rounded up: a game of 50 adds 13. A [Drop Four](guide:drop-four) win adds 12, a tie 6 and a loss 3.'},
            {kind: 'list', items: [
              '**In chat:** each flag you name in `/games flag-guesser` counts right away.',
              '**In the Activity:** your score counts when the game ends: after the last flag or round, when the host ends it early, or a minute after everyone has left (closed the Activity, lost their connection) if nobody comes back. Everyone with points gets them, even someone removed partway through.',
              'Points from a server count toward that server’s board. Points from a global room or a DM only count toward the global board.',
            ]},
            {kind: 'tip', text: 'A game’s final scores in the Activity say how many points it added to your total.'},
          ],
        },
        {
          id: 'daily-limit',
          title: 'The daily limit',
          blocks: [
            {kind: 'text', text: 'Each game counts up to 300 points per person a day. The day starts at midnight UTC. Past the limit, the rest isn’t counted. In the Activity, the final scores say when the daily limit was reached.'},
            {kind: 'text', text: 'That’s about 100 flags at full points, or Letter Trail games adding up to a score of 1,200: plenty to play a lot, while keeping the boards fair.'},
          ],
        },
        {
          id: 'commands',
          title: 'Checking points in chat',
          blocks: [
            {kind: 'facts', items: [
              {label: '`/games points`', value: 'Someone’s total, their points per game, this week’s points, their rank in the server and worldwide, and their record in each room game (wins, losses, ties, games left, win streak and best stats; Spill’s by place: 1st, 2nd, 3rd and 4th). Leave out the user to see your own.'},
              {label: '`/games leaderboard`', value: 'The top 10. Pick **where**: Server (the default) or Global, and the **period**: All time (the default) or This week. Your own place shows under it when you’re not in the top 10.'},
            ]},
            {kind: 'text', text: 'In a DM, the server board shows the global one instead. Weeks start on Monday at midnight UTC.'},
          ],
        },
        {
          id: 'activity',
          title: 'Points in the Activity',
          blocks: [
            {kind: 'list', items: [
              '**Your points** sits at the top of the Games tab: your total, this week’s points and your rank in the server (your global rank in a DM).',
              'The **Leaderboard** under the games shows the server’s top players (everyone’s in a DM), for this week or all time.',
            ]},
          ],
        },
      ],
    },

    'retro': {
      title: 'Retro',
      summary: 'Play classic console games from your own files, alone or together, on notsogames.com or in the Activity.',
      quick: [
        'Choose or drop a game file of your own, or a .zip with one inside, and it starts.',
        'Games you load stay in **Your games** on this device for next time.',
        'Arrow keys move, X is A, Z is B and Enter is Start. Esc opens the menu.',
        'Gamepads work too, and touch screens get buttons on screen.',
        'The menu has 4 save state slots, your controls and the sound.',
        '**Play together** on a game makes a room: versus for 2 to 4 players on NES and SNES, or a crowd of up to 12 sharing the controllers on any console. Everyone brings their own copy of the same file.',
        'Your game files never leave your device. Nothing is uploaded.',
        'Only play games you have the right to use.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Opening Retro',
          blocks: [
            {kind: 'text', text: 'Retro plays games from files you already have, right in your browser. Play on your own, or play together in one of your servers. It doesn’t add to your game points.'},
            {kind: 'list', items: [
              '**On notsogames.com:** open **Retro** from Games, or go to `notsogames.com/games/retro`.',
              '**In the Activity:** use `/games play` (or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**), then pick **Retro** on the Games tab.',
            ]},
            {kind: 'tip', text: 'Retro doesn’t come with any games, you bring your own. Only play games you have the right to use.'},
          ],
        },
        {
          id: 'loading',
          title: 'Loading a game',
          blocks: [
            {kind: 'steps', items: [
              'Press **Choose a game file**, or drop a file on the box under it.',
              'The game starts right away, and is added to **Your games**.',
            ]},
            {kind: 'text', text: 'Retro plays NES, SNES, Game Boy, Game Boy Color and Game Boy Advance games.'},
            {kind: 'list', items: [
              'It reads the file itself to tell which console it’s for, so the name doesn’t matter.',
              'A .zip works too. With one game inside it starts; with several, they’re all added to **Your games** to pick from. You can also choose or drop several files at once.',
              'A file that isn’t a game Retro plays is turned away, with a line saying why.',
            ]},
          ],
        },
        {
          id: 'your-games',
          title: 'Your games',
          blocks: [
            {kind: 'list', items: [
              'Every game you load shows in **Your games**, with its console and size. Press one to play it again.',
              'It keeps the file’s own name. The same file loaded twice is one game, whatever it’s called.',
              '**Remove** (the bin beside a game) deletes it and all its saves from this device.',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'text', text: 'With a keyboard, these are the keys to start with:'},
            {kind: 'facts', items: [
              {label: 'Move', value: 'Arrow keys'},
              {label: 'A and B', value: '**X** and **Z**'},
              {label: 'Start', value: '**Enter**'},
              {label: 'Select', value: '**Right Shift** or **Backspace**'},
              {label: 'Menu', value: '**Esc**'},
            ]},
            {kind: 'text', text: 'Consoles with more buttons, like L and R or X and Y, have keys for those too. The menu’s **Controls** lists every button the game’s console has, with its keys.'},
            {kind: 'text', text: 'To change a key, open the menu, press **Change** beside a button, then press the new key. If another button had that key, it moves over. **Default keys** puts them all back. Esc can’t be changed: it always opens the menu. Your keys are kept on this device, for every game.'},
            {kind: 'text', text: '**Gamepads** work too: connect one and press a button. Retro goes by where the buttons sit, so the bottom face button is B and the right one is A, with X and Y on the top and left ones for consoles that have them. The d-pad or left stick moves, the shoulder buttons are L and R, Start or Menu is Start, and Back or View is Select. Only keyboard keys can be changed.'},
          ],
        },
        {
          id: 'touch',
          title: 'Touch controls',
          blocks: [
            {kind: 'text', text: 'On a touch screen, a d-pad and buttons show under the game.'},
            {kind: 'list', items: [
              'Press between two arrows on the d-pad to go diagonally.',
              'Slide from one button to another without lifting your finger.',
              'Extra buttons, like L and R, only show when the game’s console has them.',
              'Hold your phone sideways and the controls move to the sides of the screen.',
            ]},
            {kind: 'text', text: 'In the menu, **Touch controls** is **Auto** (only on touch screens, the default), **On** or **Off**.'},
          ],
        },
        {
          id: 'menu',
          title: 'The pause menu',
          blocks: [
            {kind: 'text', text: 'Press **Esc**, or the menu button at the top right, to pause. The game waits until you press **Resume**.'},
            {kind: 'list', items: [
              '**Save states:** save and load your 4 slots.',
              '**Controls:** your keys, gamepad buttons and touch controls.',
              '**Game saves:** export and import the game’s own save, on notsogames.com.',
              '**Sound:** **Mute** and **Volume**, kept on this device.',
              '**Restart game:** starts over. Anything since the game last saved is lost, your save states stay.',
            ]},
            {kind: 'tip', text: 'The X at the top left closes the game and takes you back to Your games. Retro keeps your place, and the game’s own save, so the next time you open it you can **Continue** where you left off or **Start over**. It only asks first if your place couldn’t be kept (for example, the device is full). On notsogames.com the browser’s back button does the same.'},
          ],
        },
        {
          id: 'saves',
          title: 'Save states and game saves',
          blocks: [
            {kind: 'text', text: 'Retro keeps three kinds of saves, all on this device:'},
            {kind: 'facts', items: [
              {label: 'Save states', value: 'A snapshot of the game as it is right now, made from the menu. Each game has 4 slots, each with a picture of the screen and when it was saved. **Save** fills a slot (replacing what was in it), **Load** takes you back to it.'},
              {label: 'Game saves', value: 'The saves the game makes itself, for games that can save. Retro keeps them on its own whenever the game saves, and they’re there the next time you start the game.'},
              {label: 'Where you left off', value: 'Retro also keeps the game as it was when you closed it, switched away, or every 30 seconds while you play. It isn’t one of your 4 slots. When you open the game again, **Continue** takes you back there and **Start over** opens the game from its own last save. If the game saved by itself after that point, Retro says so and suggests **Start over**.'},
            ]},
            {kind: 'text', text: 'On notsogames.com, **Export save** downloads the game’s own save as a .sav file, and **Import save** loads one: the game restarts with it, and it replaces the one kept here. The Activity has no export or import.'},
          ],
        },
        {
          id: 'together',
          title: 'Playing together',
          blocks: [
            {kind: 'text', text: 'Any game in Retro can be played together in one of your servers, each player from their own copy of the same game file. Nobody’s file is ever uploaded or sent to the others.'},
            {kind: 'steps', items: [
              'In **Your games**, press **Play together** on a game. Retro makes a room in your server. On notsogames.com, pick the server first.',
              'Invite people to the room. Each of them presses **Load your copy** and picks their file. Retro checks it on their device: it has to be exactly the same file as yours. Watchers need the file too.',
              'Pick the **Mode** and how many **Controllers** the room has.',
              'When everyone shows **Ready**, start the game.',
            ]},
            {kind: 'facts', items: [
              {label: 'Versus', value: 'NES and SNES games. Each player has a controller of their own: 2 to 4 on the NES, 2 on the SNES. They go to players in the order they joined, and everyone else watches.'},
              {label: 'Crowd', value: 'Any console. Up to 12 players team up, one team on each controller (1 to 4 on the NES, 1 or 2 on the SNES, 1 on the others). It can start with just you, and people can join in mid-game.'},
            ]},
            {kind: 'text', text: 'In a crowd, **How each team presses** decides what a team’s controller does:'},
            {kind: 'facts', items: [
              {label: 'Vote', value: 'A button presses when enough of the team holds it. **Votes needed** sets how much, from 10% to 100%. Bars under the game show how much of your team holds each button, with a line where it presses.'},
              {label: 'Split', value: 'The buttons are shared out, so each player has some of them, like the d-pad or A. Yours are shown under the game.'},
              {label: 'Anarchy', value: 'Anyone’s press counts. Bars under the game show what your team is pressing.'},
              {label: 'Pass the controller', value: 'One player on each team has the controller, and only their presses count. They press **Pass** to hand it to a teammate. The host can pass any team’s controller, and **Take it back** on their own team.'},
            ]},
            {kind: 'list', items: [
              'Game Boy, Game Boy Color and Game Boy Advance games have one controller, so their rooms are always a crowd. Pass the controller turns them into a couch game.',
              'Everyone plays the same game at the same moment. In versus, if someone’s connection is slow, the game shows **Waiting for** them; in a crowd it shows **Waiting for the game**. If two copies drift apart, it shows **Fixing a desync…** and puts everyone back on the host’s game.',
              'In versus, **Leave** stops your controller for the others and the game goes on without you. In a crowd your team plays on. The host can end the game from the room’s menu.',
              'Rooms are made in a server, not as global rooms. Playing together doesn’t add to your game points.',
            ]},
            {kind: 'tip', text: 'Everyone needs the right to use the game they play. Retro never shares the file, so each player brings their own copy.'},
          ],
        },
        {
          id: 'storage',
          title: 'Where it’s kept',
          blocks: [
            {kind: 'text', text: 'Your games, saves, save states and settings are kept in this browser on this device. They’re never uploaded, so nobody sees them, us included.'},
            {kind: 'text', text: 'When you play together, your moves and, to fix a desync, the host’s save state go to the other players through our servers. They aren’t kept, and the game file itself never goes.'},
            {kind: 'list', items: [
              'notsogames.com and the Activity each keep their own. A game loaded in one isn’t in the other.',
              'Saves made in the Activity stay in Discord on that device. They can’t be moved to notsogames.com yet.',
              'Another device or browser starts empty.',
              'A private window keeps your games and saves only until the page is closed, and clearing the site’s data deletes it all. Retro says so when this browser isn’t keeping anything.',
            ]},
            {kind: 'tip', text: 'Want a copy of your progress? On notsogames.com, export the game’s save and keep the file.'},
          ],
        },
        {
          id: 'sound',
          title: 'Sound',
          blocks: [
            {kind: 'text', text: 'Some phones and browsers only play sound after you touch the page. If a game starts quiet, tap it once.'},
            {kind: 'text', text: '**Mute** and **Volume** are in the menu, under **Sound**.'},
          ],
        },
        {
          id: 'source',
          title: 'Emulators and source',
          blocks: [
            {kind: 'text', text: 'Retro runs open-source emulators in your browser. **Emulators and source**, at the bottom of Retro, lists them with their licences.'},
            {kind: 'text', text: 'The player’s source, with every change we made to the emulators, is on [GitHub](https://github.com/NotSoLLC/notsogames.retro).'},
          ],
        },
      ],
    },

    'linux': {
      title: 'Linux',
      summary: 'A real Linux computer that runs on your device, with a desktop, terminals, apps and a screen.',
      quick: [
        'Linux is Alpine Linux on a real Linux kernel, running in your browser on your own device.',
        'The first start downloads a few MB. Bars show how far it’s got.',
        '**All apps**, the first button on the dock, opens Python, Node.js, editors, games and more.',
        'Terminals run anything installed: type its name.',
        'Turn on **Keep my changes** and your files stay on this device for next time.',
        'There’s no internet inside Linux unless you give it your own Wisp server.',
        'In the Activity you can share your Linux with the server.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Opening Linux',
          blocks: [
            {kind: 'text', text: 'Linux is a real computer running in your browser: Alpine Linux on unkernel, the Linux kernel compiled to WebAssembly. It runs on your device, not on our servers, so what you do in it stays with you.'},
            {kind: 'list', items: [
              '**On notsogames.com:** open **Linux** from Games, or go to `notsogames.com/apps/linux`.',
              '**In the Activity:** use `/games play` (or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**), then pick **Linux** on the Games tab.',
            ]},
            {kind: 'text', text: 'The first start downloads the kernel and the system’s first few MB. Three bars show it: the kernel, the system files, then starting up. After that, it starts in a moment.'},
          ],
        },
        {
          id: 'desktop',
          title: 'The desktop',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Top bar', value: 'The app in front on the left. On the right, the network and storage icons (press one to open its settings), the clock, and the power menu with **Restart** and **Power off**.'},
              {label: 'Dock', value: 'At the bottom: **All apps** first, then Terminal, Screen, System, Settings and, in the Activity, People. A dot shows which have a window open.'},
              {label: 'Windows', value: 'Drag one by its title bar, resize it from the bottom right corner, and minimize, maximize or close it with the buttons on its title bar. Double-click a title bar to maximize it.'},
            ]},
            {kind: 'text', text: 'On a phone, one window fills the screen at a time. The dock switches between them.'},
            {kind: 'text', text: '**System** shows how long Linux has been up, its memory and disk, and the startup log.'},
          ],
        },
        {
          id: 'apps',
          title: 'Apps',
          blocks: [
            {kind: 'text', text: 'Press **All apps** on the dock, then an app, or type to search and press Enter. Each app opens in a terminal of its own, and the terminal stays when the app ends.'},
            {kind: 'facts', items: [
              {label: 'Code', value: 'Python, Node.js, Lua, SQLite, and a C compiler (`gcc` and `make`)'},
              {label: 'Tools', value: 'Vim, Nano, Micro, Processes (`htop`), Disk usage (`ncdu`), tmux, Calculator (`bc`)'},
              {label: 'Media', value: 'ffmpeg and ImageMagick'},
              {label: 'Play', value: 'Glimmer, NetHack, Digital rain, Steam train, Fortune, Big letters'},
            ]},
            {kind: 'text', text: 'Programs are only downloaded when they run, so the first start of a big one can take a moment. Anything installed also runs from a terminal: type its name, like `python3` or `git`.'},
          ],
        },
        {
          id: 'terminals',
          title: 'Terminals',
          blocks: [
            {kind: 'text', text: 'Each terminal is a shell of its own. Press **Terminal** on the dock to bring one forward, or the **+** on a terminal’s title bar to open another, up to 6.'},
            {kind: 'text', text: 'Closing a terminal’s window ends its shell, and typing `exit` closes the window.'},
          ],
        },
        {
          id: 'files',
          title: 'Files',
          blocks: [
            {kind: 'text', text: '**Files** on the dock shows Linux’s folders, starting at your home. Click a folder to open it, and a file to pick it.'},
            {kind: 'list', items: [
              '**Upload** (or drop files on the window) copies files from your device into the folder you’re in, up to 64 MB each.',
              '**Download** saves a file to your device. A folder downloads as one `.tar.gz`.',
              'Open a text file to change it in the **Editor** (Ctrl+S saves), or a picture to look at it. **New file** makes an empty one and opens it.',
              '**Terminal here** opens a terminal already in that folder.',
              'With the keyboard: arrows to move, Enter to open, Backspace to go up, F2 to rename, Delete to delete.',
            ]},
          ],
        },
        {
          id: 'screen',
          title: 'The screen',
          blocks: [
            {kind: 'text', text: 'Some programs draw pictures instead of text, like **Glimmer**. The **Screen** window opens by itself when one starts drawing.'},
            {kind: 'list', items: [
              'While the Screen is in front, your keyboard and mouse go to the program on it.',
              'Some browsers only play sound after you touch the page: click the screen once if it starts quiet. **Mute** is on the Screen’s bar.',
            ]},
          ],
        },
        {
          id: 'saving',
          title: 'Keeping your files',
          blocks: [
            {kind: 'text', text: 'With **Keep my changes** on (Settings, **Storage**), your files and anything you change stay in this browser on this device, for next time. With it off, Linux starts fresh every time.'},
            {kind: 'list', items: [
              'Nothing is uploaded: your files never leave your device, and nobody sees them, us included.',
              'notsogames.com and the Activity each keep their own. Another device or browser starts fresh.',
              'Clearing the site’s data, or a private window closing, deletes them.',
              '**Start over** in Settings erases everything you saved and starts from a fresh system.',
            ]},
          ],
        },
        {
          id: 'network',
          title: 'The internet',
          blocks: [
            {kind: 'text', text: 'Linux has no internet. Everything in **All apps** works without it.'},
            {kind: 'text', text: 'To get online, paste the address of a Wisp server you run or trust in Settings, **Network** (a `wss://` address). Linux tests it before using it, and it’s used from the next restart. The address stays in your browser: we never see it or your traffic.'},
            {kind: 'tip', text: 'Discord doesn’t let Activities connect to other servers, so a Wisp server only works on notsogames.com.'},
          ],
        },
        {
          id: 'sharing',
          title: 'Sharing with the server',
          blocks: [
            {kind: 'text', text: 'In the Activity, open **People** on the dock and press **Start sharing**. Anyone in the server’s Activities can then join from their own People, see your terminals and screen, and type in them. Everything happens on your Linux.'},
            {kind: 'list', items: [
              '**Only I can type** lets the others watch and point without typing.',
              '**Remove** sends someone out, and **Stop sharing** ends it for everyone.',
              'Joining someone else’s puts your own Linux away until you leave.',
              '**Invite** (while sharing) sends a link or posts in the channel. People you invite can join even with **Let new people join** off.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Machine', value: 'Memory, **Speed boost** (turn it off if a program acts strangely) and extra kernel options. Used from the next restart.'},
              {label: 'Storage', value: '**Keep my changes** and **Start over**.'},
              {label: 'Network', value: 'Your own Wisp server.'},
              {label: 'Desktop', value: 'The wallpaper and the terminals’ text size. These change straight away.'},
              {label: 'About', value: 'What Linux runs, and its licences and source.'},
            ]},
            {kind: 'text', text: 'When a change needs a restart, the bottom of Settings says so, with a **Restart** button.'},
          ],
        },
        {
          id: 'requirements',
          title: 'What it needs',
          blocks: [
            {kind: 'text', text: 'Linux needs a recent browser: Chrome or Edge 137 or newer, Firefox 153 or newer, or Safari 27 or newer. It works in Discord on desktop and iPhone. On a device that can’t run it, Linux says what’s missing.'},
          ],
        },
        {
          id: 'source',
          title: 'Licences and source',
          blocks: [
            {kind: 'text', text: 'Linux and the apps in it are free software. Settings, **About**, has **Licences and source**: what Linux runs, each part’s licence, and where its complete source is, and how to get a copy.'},
          ],
        },
      ],
    },

    'realm-table': {
      title: 'Realm Table',
      summary: 'Take a practice turn, join friends or prepare a 5E adventure. You can start with a ready hero and bring your own sheet later.',
      quick: [
        'New here? Choose **Try one turn**. Follow the gold path, aim at the goblin and roll with Ser Rowan.',
        'Got an invite? Open the link or choose **Join table**. **Play solo** starts a temporary dungeon run.',
        'Hosting? Choose **Run a game** to practice as GM, prepare a map or open a saved campaign.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Practice and your library',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Player practice', value: 'Move to the footprints, choose the goblin and roll. The dice are examples. A hit or a miss spends your action. Pass to Orin to finish. Choose **Try without hints** for another turn with the goblin on the opposite side. Pick your own route. A miss still counts.'},
              {label: 'GM practice', value: 'Place the party, switch to the player view and reveal the entrance. Compare views to see why the private key note stays hidden.'},
              {label: 'Return later', value: 'Leave either lesson at any time. **Resume practice** picks up on this device. At a table, open **More** and choose **Guided practice**. Your hero and campaign stay unchanged.'},
            ]},
            {kind: 'text', text: 'Open **Library** and choose **Import sheet**. Use a filled or text PDF, a Realm Table JSON export, or labeled text. Review the fields left out, correct the rest and choose whether to include private notes before saving a new hero.'},
            {kind: 'tip', text: 'Use **Export** for character JSON or a campaign summary. Check the synopsis before sharing a summary. **GM backup** is a private archive with full maps, hidden pieces and character stats. Personal sheets stay separate.'},
            {kind: 'text', text: 'Before replacing a saved floor, choose **Save floor copy**. In **Library**, a GM can use **Restore floor** with that file or a GM backup up to 32 MB. Pick one floor and review the map. It opens as a new private draft without pieces, notes, stair links or revealed areas.'},
          ],
        },
        {
          id: 'playing',
          title: 'Take a turn',
          blocks: [
            {kind: 'steps', items: [
              'Tap an open square to move, or choose **Move** for legal destinations. **Undo move** is available before you attack.',
              'Tap a foe or choose **Attack** and select a target. Tap the target name to change weapons, spells or targets. Check distance, cover and the cost.',
              'Choose **Roll attack** or **Cast spell** when ready. If the path is blocked or your target is too far away, cancel and move closer.',
              'Open **More** for your **Sheet**, spells and other actions. **Roll dice** opens **Log**, where you can enter a roll from a paper sheet.',
              'Choose **End Turn** to pass to the next character.',
            ]},
            {kind: 'tip', text: 'Your GM may call for **Advantage** or **Disadvantage**. Choose it before rolling. Public rolls appear in **Log**.'},
          ],
        },
        {
          id: 'editing',
          title: 'Prepare a table',
          blocks: [
            {kind: 'steps', items: [
              'Choose **Run a game**, then **New campaign**. Pick the community that will save the campaign, a starting map and a name. **More options** lets you add a synopsis or a hero.',
              'Choose **Save and prepare**. Preparing a map leaves combat off and does not count a session. Wait for **Saved** before leaving.',
              'In **Edit Map**, use **Select** to pick a piece or **Import map** to bring in a picture. Add **Walls & Doors**, then use **Fog of War** to reveal just the entrance.',
              'Choose **More** to open **Map tools**. Use **Draw and write** for notes, **Lighting** to change the mood and **Stairs** to link floors. Keep secrets in GM-only notes.',
              'Check **Player view** before showing the party. Choose **Done** to leave the editor.',
            ]},
            {kind: 'tip', text: 'No community? **Open sandbox** gives you a temporary table. Choose **Keep map** to download the current floor or save it as a new private draft in a campaign you run. Keep each floor separately. Pieces, notes and stair links stay behind.'},
          ],
        },
        {
          id: 'scanning',
          title: 'Turn a picture into a map',
          blocks: [
            {kind: 'steps', items: [
              '**Pick** a map image, a supported Universal VTT file or the sample. Import inside a campaign to save floors together.',
              '**Check** each floor. Align the grid with the printed squares, inspect the amber walls and blue doors and try walking from the green marker. Correct any blocked passages.',
              'Use **Grid only** to skip automatic walls or **Picture** for a reference image without tactical movement.',
              '**Place** the map as a private draft. Reveal the starting area and check the player view. In a campaign or live room, choose **Show players** only when the map is ready.',
            ]},
            {kind: 'text', text: 'If only some floors save, **Retry** finishes the import and stair links. **Keep saved floors** lets you leave with the floors already saved.'},
            {kind: 'tip', text: '**Remove secrets from the original image first.** Players receive the whole picture, including what lies under fog. Add private clues as GM notes instead.'},
          ],
        },
        {
          id: 'coop',
          title: 'Invite the party',
          blocks: [
            {kind: 'steps', items: [
              'Rooms linked to a saved campaign are invite-only. Open the right floor, choose **Invite party** and send the link privately with **Invite**. Anyone with the link can forward it.',
              'Players can use a ready hero or choose a Vault hero in **Party**. A paper sheet and manual dice work too.',
              'The GM chooses **Start table** when everyone is ready. This is when the campaign counts a session. Use **Start combat** separately when the encounter begins.',
            ]},
            {kind: 'text', text: 'To join an open **Dungeon Delve**, choose **Join table**, then **Find a table**. Pick a room with a free seat.'},
            {kind: 'text', text: 'Joining late? Choose **Take a seat**. When the GM asks for a check, choose **Roll check** once. Use **Take the stairs** on a linked square outside combat to move the group. Choose **Rejoin table** to return to a live room.'},
            {kind: 'text', text: 'If a room save fails, use **Retry save**. When another edit was saved first, use **Download floor record** before leaving. Keep this private record for comparison. It cannot restore the floor. Reopen the campaign for its newest save.'},
            {kind: 'tip', text: 'Use **Resume table** to prepare for next time. A temporary solo run or sandbox closes when you leave.'},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'On the board', value: 'Move the cursor with the arrow keys, press `Enter` to choose a square and `Esc` to return to the controls.'},
              {label: 'GM shortcuts', value: '`E` switches between play and map editing. Hold `V` for the player view. Undo an edit with `Ctrl+Z` or `Cmd+Z` on Mac.'},
              {label: 'Gamepad', value: 'Use the D-pad to move focus, **A** to choose and **B** to go back. As GM, press **Y** to switch editing modes.'},
            ]},
          ],
        },
      ],
    },
    'tic-tac-toe': {
      title: 'Tic-Tac-Toe',
      summary: 'Three ways to line up three: Classic best-of series with an optional Vanish rule, Nested 3-size stacking cups, and Ultimate 9×9 meta-grids.',
      quick: [
        'Take turns placing X and O on your turn.',
        'Classic plays best of 1, 3, or 5 rounds; turning on **Vanish** drops your oldest mark on every fourth move.',
        'Nested stacks Small, Medium, and Large cups—uncovering an opponent line loses immediately.',
        'Ultimate sends your opponent to the mini-board matching the cell you picked.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a game',
          blocks: [{kind: 'text', text: 'Open a Tic-Tac-Toe room for two players, challenge NotSoBot, or play local Pass & Play.'}],
        },
        {
          id: 'classic',
          title: 'Classic & Vanish',
          blocks: [{kind: 'text', text: 'First to 3 in a row wins the sub-round. In **Vanish**, each player keeps at most 3 marks on the board—the oldest fades when your 4th lands.'}],
        },
        {
          id: 'nested',
          title: 'Nested cups',
          blocks: [{kind: 'text', text: 'Place a piece from your S · M · L reserve or slide an exposed piece onto an empty square or smaller cup. Never lift a piece that uncovers a complete opponent line.'}],
        },
        {
          id: 'ultimate',
          title: 'Ultimate 9×9',
          blocks: [{kind: 'text', text: 'Win mini-boards to claim squares on the macro 3×3 grid. Landing on a closed mini-board frees your opponent to pick any open mini-board.'}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Modes', value: 'Classic, Nested, Ultimate'}, {label: 'Series', value: 'Best of 1, 3, or 5 (Ultimate plays Best of 1)'}]}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'Scored matches require at least 8 total moves in series/Ultimate or 5 in Best of 1.'}],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'The arrow keys move between cells, **Home** and **End** jump to the first and last, and **Enter** or **Space** plays the cell. **Escape** lets go of a picked piece in Nested, and leaves the small board in Ultimate.'},
              {label: 'Gamepad', value: 'The d-pad or left stick moves between cells and **A** places your mark. In Nested, down from the board reaches your cups, where left and right choose a size and **A** takes it. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },

    'reversi': {
      title: 'Reversi',
      summary: 'Trap enemy discs between your own along straight or diagonal lines to flip them in 8×8 or 6×6.',
      quick: [
        'Place a disc so at least one line of opponent discs sits directly between your new disc and another of your discs.',
        'Every bracketed disc in all eight directions flips to your colour.',
        'If you have no legal move, your turn passes automatically.',
        'Most discs when neither player can move wins.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [{kind: 'text', text: 'Pick 8×8 (classic) or 6×6 (quick). Dark always moves first.'}],
        },
        {
          id: 'playing',
          title: 'Sandwiching & flips',
          blocks: [{kind: 'text', text: 'Legal squares show a centered pip guide. Flipping in multiple rays at once swings control dramatically.'}],
        },
        {
          id: 'corners',
          title: 'Corners & edges',
          blocks: [{kind: 'text', text: 'Corners can never be flipped once claimed—avoid feeding the adjacent diagonal X-squares.'}],
        },
        {
          id: 'passing',
          title: 'Automatic passing',
          blocks: [{kind: 'text', text: 'Whenever a player has zero valid moves, the board notifies the table and keeps play moving.'}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Board sizes', value: '8×8 or 6×6'}, {label: 'Turn clock', value: '15s default, 30s, 60s, or off in server rooms'}]}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'Scored matches need at least 14 moves on 8×8 or 10 on 6×6.'}],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'The arrow keys move between squares and **Enter** or **Space** places a disc.'},
              {label: 'Gamepad', value: 'The d-pad or left stick moves between squares and **A** places your disc. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },

    'president': {
      title: 'President',
      summary: 'Shed your hand in sets of one rank that climb. First out is president next hand; last out is the intern.',
      quick: [
        'The 3 of clubs leads the first hand: play a single, a pair, three or four of one rank.',
        'Follow with the same number of cards of a higher rank, or pass. After a pass you can still play when the turn comes round again.',
        'When everyone else passes in a row, the cards clear and the last player leads anything.',
        'Places pay points each hand: one for every seat you finish ahead of. Most points after the last hand wins.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [{kind: 'text', text: 'Three to six play; NotSoBot seats fill the table. Every card is dealt, so some seats hold one more. The 2 is the highest rank, then ace down to 3.'}],
        },
        {
          id: 'playing',
          title: 'Playing a trick',
          blocks: [{kind: 'steps', items: ['Select the cards you want in your hand (tap or drag across), then press Play.', 'Beat the table with as many cards of a higher rank, or pass. A pass is not final: if someone plays after you, the turn comes round to you again.', 'A trick ends when everyone else still holding cards has passed in a row since the last play. Its last player leads the next one; if they just went out, the next seat with cards leads.']}],
        },
        {
          id: 'exchange',
          title: 'Titles and the exchange',
          blocks: [
            {kind: 'text', text: 'From the second hand the order out gives titles: President, Vice president, Citizen, Clerk and Intern. Before play the intern gives the president their two highest cards and the president gives back any two; with four or more seats the clerk and vice president swap one card the same way. The intern leads.'},
            {kind: 'tip', text: 'Titles carry into a rematch, so its first hand starts with an exchange too.'},
          ],
        },
        {
          id: 'revolution',
          title: 'Revolution (house rule)',
          blocks: [{kind: 'text', text: 'With Revolution on, playing four of a kind turns the ranks upside down: 3 beats 4 and 2 is lowest. Another four of a kind turns them back; the next hand starts the right way up.'}],
        },
        {
          id: 'helper',
          title: 'The play helper',
          blocks: [{kind: 'text', text: 'The row over your hand steps through the plays you can make now, cheapest first. Stepping selects a play; it never plays it. The line above the table says why a selection can\'t go.'}],
        },
        {
          id: 'keys',
          title: 'Keys and gamepad',
          blocks: [{kind: 'facts', items: [{label: 'Arrows', value: 'Move along your hand, up and down between its rows'}, {label: 'Space or A', value: 'Select or unselect a card'}, {label: 'Enter or X', value: 'Play the selection'}, {label: 'P or Y', value: 'Pass'}, {label: '[ and ] or LB and RB', value: 'Previous and next play'}, {label: 'S or Select', value: 'Sort by rank or by combination'}, {label: 'Escape or B', value: 'Clear the selection'}]}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Hands', value: '3, 5 (default) or 7'}, {label: 'Turn clock', value: '30s default, 15s, 60s, or off in server rooms. A turn that runs out passes, or leads your lowest card'}, {label: 'Revolution', value: 'Off by default'}, {label: 'A pass is final', value: 'Off by default. On, a player who passes sits out the rest of the trick'}]}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'Places pay game points by the match\'s final totals. NotSoBot never earns points for people.'}],
        },
      ],
    },

    'big-two': {
      title: 'Big Two',
      summary: 'Climb with singles, pairs, threes and five-card hands. Every card you hold when someone goes out is a penalty.',
      quick: [
        'The 3 of diamonds leads and must be in the first play.',
        'Beat the table with the same kind of play, higher. Five-card hands beat lower five-card hands.',
        'Suits break ties: diamonds, clubs, hearts, spades (highest). The 2 is the top rank.',
        'The hand ends when someone goes out; everyone else takes a penalty point per card left. Lowest total wins.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [{kind: 'text', text: 'Two to four play; NotSoBot seats fill the table. Everyone gets 13 cards; with fewer than four seats the rest stay undealt and unseen. If the 3 of diamonds wasn\'t dealt, the lowest card dealt leads instead. Later hands are led by the last hand\'s winner.'}],
        },
        {
          id: 'playing',
          title: 'Playing a trick',
          blocks: [{kind: 'steps', items: ['Lead a single, a pair, three of a kind or a five-card hand.', 'Follow with the same kind and number of cards that beats it, or pass. If someone plays after you, you can play again when the turn comes round.', 'When everyone else passes in a row, the last player leads anything.']}],
        },
        {
          id: 'five-card',
          title: 'Five-card hands',
          blocks: [
            {kind: 'list', items: ['Straight: five ranks in a row, 3-4-5-6-7 up to 10-J-Q-K-A. No straight holds a 2.', 'Flush: five of one suit, compared by suit first (spades highest), then by the top card and down the cards.', 'Full house: three of a kind and a pair, compared by the three.', 'Four of a kind plus any card, compared by the four.', 'Straight flush: compared by the top card, then its suit.']},
            {kind: 'text', text: 'Each kind beats every kind above it in this list.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Penalties',
          blocks: [{kind: 'facts', items: [{label: '1 to 9 cards left', value: 'One point each'}, {label: '10 to 12 cards left', value: 'Two points each'}, {label: '13 cards left', value: 'Three points each'}]}],
        },
        {
          id: 'helper',
          title: 'The play helper',
          blocks: [{kind: 'text', text: 'The row over your hand steps through the plays you can make now, cheapest first. Stepping selects a play; it never plays it. The line above the table says why a selection can\'t go.'}],
        },
        {
          id: 'keys',
          title: 'Keys and gamepad',
          blocks: [{kind: 'facts', items: [{label: 'Arrows', value: 'Move along your hand, up and down between its rows'}, {label: 'Space or A', value: 'Select or unselect a card'}, {label: 'Enter or X', value: 'Play the selection'}, {label: 'P or Y', value: 'Pass'}, {label: '[ and ] or LB and RB', value: 'Previous and next play'}, {label: 'S or Select', value: 'Sort by rank or by combination'}, {label: 'Escape or B', value: 'Clear the selection'}]}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Hands', value: '1 (default), 3 or 5'}, {label: 'Turn clock', value: '30s default, 15s, 60s, or off in server rooms. A turn that runs out passes, or leads your lowest card'}, {label: 'A pass is final', value: 'Off by default. On, a player who passes sits out the rest of the trick'}]}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'One hand places seats by fewest cards left; more hands by the lowest penalty total. Places pay game points; NotSoBot never earns points for people.'}],
        },
      ],
    },

    'whist': {
      title: 'Whist',
      summary: 'The classic partnership trick game: the dealer\'s last card names trump, and every trick past six scores.',
      quick: [
        'Four play in two teams; partners sit across from each other.',
        'The dealer\'s last card is turned face up: its suit is trump for the hand.',
        'Follow the suit that was led if you can. Otherwise play anything, a trump to win it.',
        'Your team scores a point for every trick past six. First team to 5 points wins.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [{kind: 'text', text: 'Whist needs four seats: Start fills the empty ones with NotSoBots. Seats across from each other are partners, marked with the same star or moon. Everyone gets 13 cards. The dealer\'s last card shows in the trump well until the dealer plays it.'}],
        },
        {
          id: 'playing',
          title: 'Playing a trick',
          blocks: [{kind: 'steps', items: ['The player on the dealer\'s left leads any card.', 'Each player in turn follows the suit led if they can, otherwise plays any card.', 'The highest trump wins the trick, or the highest card of the suit led if no trump was played.', 'The trick\'s winner leads the next one.']}],
        },
        {
          id: 'scoring',
          title: 'Scoring',
          blocks: [{kind: 'text', text: 'After 13 tricks, each team counts its tricks. The first six are the book and score nothing; each trick past six is one point. The scores show between hands, then the next player deals.'}],
        },
        {
          id: 'winning',
          title: 'Winning',
          blocks: [{kind: 'text', text: 'The first team to reach the target (5, or 7) wins the game. In a best of three, the scores reset after each game and two games win the match.'}],
        },
        {
          id: 'keys',
          title: 'Keys and gamepad',
          blocks: [{kind: 'facts', items: [{label: 'Arrows', value: 'Move along your hand, up and down between its rows'}, {label: 'Enter, Space or A', value: 'Lift a card, then play it'}, {label: 'L or Y', value: 'Hold to see the last trick'}]}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Play to', value: '5 (default) or 7 points'}, {label: 'Match', value: 'One game (default) or best of three, in House rules'}, {label: 'Turn clock', value: '30s default, 15s, 60s, or off in server rooms. A turn that runs out plays your lowest legal card'}]}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'Places pay game points as a two-team match. A team of NotSoBots never earns points for people.'}],
        },
      ],
    },

    'truco': {
      title: 'Truco',
      summary: 'Three cards and a chance to bluff. Play Argentino, Paulista or Mineiro, with up to six players in Argentino.',
      quick: [
        'Play head to head, in pairs or, in Argentino, in two trios.',
        'Everyone gets three cards. There is no following suit: play any card on your turn, and take two of the three tricks to win the hand.',
        'Raise the hand\'s stakes on your turn with Truco, or fold to keep what you have hidden.',
        'Argentino has Envido. Paulista turns a vira to choose the manilhas. Mineiro uses four fixed manilhas.',
        'Play solo against NotSoBot on Easy, Normal or Hard.',
        'Places pay [game points](guide:game-points) as a head-to-head or two-team match. NotSoBots never earn points for people.',
      ],
      ruleSets: {
        argentino: [
          'Three Spanish cards each. Play any card: there is no following suit, and two of three tricks win the hand.',
          'Highest cards: 1♠, 1♣, 7♠, 7♦, then 3s, 2s, 1♥/1♦, 12s, 11s, 10s, 7♥/7♣, 6s, 5s, 4s.',
          'On your first turn, open Envido for extra points on your best two cards of one suit (10, 11 and 12 count 0, plus 20 for a pair).',
          'Call Truco on your turn to raise the hand to 2, Retruco to 3, Vale cuatro to 4. Answer Quiero, No quiero or raise back.',
          'Argentino goes to 30 or 15. With six players, alternate team hands and pica-pica once a team has 5 points, until the final five.',
        ],
        paulista: [
          'Three French cards each, and one vira turned face up. The rank right above the vira is the four manilhas (♣ > ♥ > ♠ > ♦).',
          'Other cards rank from 3 (high) down through 2, A, K, J, Q, 7, 6, 5, 4.',
          'There is no envido. Two of three tricks win the hand.',
          'Call Truco on your turn to raise the hand to 3, Seis to 6, Nove to 9, Doze to 12. Answer Aceitar, Correr or raise back.',
          'First side to 12 points wins the game. At 11 points, look at your cards and pick Jogar for 3 or Correr for 1.',
        ],
        mineiro: [
          'The highest cards are 4♣ > 7♥ > A♠ > 7♦, in that order. There is no vira. Other cards rank 3 > 2 > A > K > J > Q > 7 > 6 > 5 > 4.',
          'Hands start at 2. Raise to 4 with Truco, then 6 with Seis, 10 with Dez and 12 with Doze.',
          'With the eight-point rule on, raise to 4, 8 or 12. Aceitar accepts. Correr gives the other team the previous value.',
          'At 10 points, partners can see each other’s cards. Choose Jogar to play for 4 or Correr to concede 2. No raises.',
          'At 10 each, choose a face-down position. The card turns up when played. No signals or raises. First to 12 wins.',
        ],
      },
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [{kind: 'text', text: 'Invite friends or add NotSoBots before starting a room. Play one on one, in two pairs with partners opposite, or in two alternating trios with Argentino rules. Everyone gets three cards from a deck of 40. You can lead or follow with any suit.'}],
        },
        {
          id: 'playing',
          title: 'Playing a hand',
          blocks: [{kind: 'steps', items: ['The player after the dealer (mano) leads any card, and play goes round.', 'Each trick goes to the highest card. If both sides tie for the top card, the trick is tied (parda).', 'Win two tricks to take the hand. If the first trick ties, the second decides; if a later trick ties, the winner of the first trick takes the hand.', 'If all three tricks tie, the team that led the hand wins in Argentino. Neither side scores in Paulista or Mineiro.']}],
        },
        {
          id: 'argentino',
          title: 'Truco Argentino',
          blocks: [{kind: 'list', items: ['Spanish cards rank top to bottom: **1♠ > 1♣ > 7♠ > 7♦ > 3s > 2s > 1♥/1♦ > 12s > 11s > 10s > 7♥/7♣ > 6s > 5s > 4s**.', 'A plain hand is worth 1 point. On your turn, call **Truco** (2), then the other side answers **Quiero**, **No quiero** (gives up the hand for the current points), or raises with **Retruco** (3) and **Vale cuatro** (4).', 'The side that raised cannot raise again until the other side calls back. Calling **Mazo** on your turn folds the hand at its current value.', 'First side to reach 30 points (or 15) wins the match.']}],
        },
        {
          id: 'pica-pica',
          title: 'Six players and pica-pica',
          blocks: [{kind: 'list', items: ['In six-player Argentino, the two teams sit in alternating seats. Play all six together in a **redonda**.', 'When the leading score is 5–24 in a game to 30, or 5–9 in a game to 15, play **pica-pica** on the next deal, then alternate with redondas. Play only redondas in the final five points.', 'Use a single deal for three duels. The first player after the dealer faces the player opposite, then the next two pairs take turns. Only the two playing can act, and signals are off.', 'Each duel adds points directly to the team score. An accepted **Falta envido** is worth 6 in total. The game ends as soon as either side reaches the target.']}],
        },
        {
          id: 'envido',
          title: 'Envido and Flor',
          blocks: [{kind: 'list', items: ['In Argentino, before playing a card on the first trick and before Truco is answered, you can open **Envido** (2), **Real envido** (3) or **Falta envido** (the points the leader still needs to win).', 'Your envido count is your best two cards of the same suit added plus 20 (10, 11 and 12 count 0), or your highest single card if all three suits differ. Ties go to the player nearest mano.', 'If Truco was just called before any envido, the answering side may call envido first: the envido settles before the Truco continues.', 'With **Flor** turned on in House rules, three cards of one suit score 3 points (or 6 if both sides hold a flor) in place of envido.', 'With **Contraflor** on, two sides holding flor can play for 4 or raise to 6 (**T**). **Al resto** (**R**) bets the points the leader needs to win. Refusing gives up 3 on flor, 4 on a raise or 6 if the last raise followed contraflor.']}],
        },
        {
          id: 'paulista',
          title: 'Truco Paulista',
          blocks: [{kind: 'list', items: ['Uses 40 French cards ranked **3 > 2 > A > K > J > Q > 7 > 6 > 5 > 4**, plus the **vira** turned in the table well each hand.', 'The rank immediately above the vira (wrapping 3 to 4) becomes the four **manilhas**, ordered by suit: **clubs (♣) > hearts (♥) > spades (♠) > diamonds (♦)**.', 'Raises jump by threes: **Truco** (3), **Seis** (6), **Nove** (9) and **Doze** (12), answered with **Aceitar** or **Correr**. There is no envido.', 'Games play to 12 points, either one game or best of three.']}],
        },
        {
          id: 'eleven',
          title: 'Mão de onze',
          blocks: [{kind: 'text', text: 'In Paulista, when one side reaches 11 points, that side looks at its cards before play begins and picks **Jogar** (play the hand for 3 points) or **Correr** (give the other side 1 point). When both sides reach 11 together, the hand plays for 1 point with no truco calls. With **Blind mão de ferro** on, each card stays hidden from everyone until played.'}, {kind: 'text', text: 'If face-down plays are enabled, from the second trick lift a card and press the crossed eye (**C**). It loses to every face-up card and stays hidden. This option is off during a blind hand.'}],
        },
        {
          id: 'mineiro',
          title: 'Truco Mineiro',
          blocks: [{kind: 'list', items: ['The highest cards are **4♣ > 7♥ > A♠ > 7♦**, in that order. There is no vira. Other cards rank **3 > 2 > A > K > J > Q > 7 > 6 > 5 > 4**.', 'Hands start at 2. Raise to 4 with **Truco**, then 6 with **Seis**, 10 with **Dez** and 12 with **Doze**.', 'With the eight-point rule on, raise to 4, 8 or 12. **Aceitar** accepts. **Correr** gives the other team the previous value.', 'At 10 points, partners can see each other’s cards. Choose **Jogar** to play for 4 or **Correr** to concede 2. No raises.', 'At 10 each, choose a face-down position. The card turns up when played. No signals or raises. First to 12 wins.']}],
        },
        {
          id: 'keys',
          title: 'Keys and gamepad',
          blocks: [{kind: 'facts', items: [{label: 'Arrows or D-pad', value: 'Move along your hand and across the call bar'}, {label: 'Enter, Space or A', value: 'Lift a card, then play it'}, {label: 'T', value: 'Call Truco or raise'}, {label: 'Q', value: 'Quiero or Aceitar'}, {label: 'N', value: 'No quiero, Correr or Mazo'}, {label: 'E, then 1, 2 or 3', value: 'Open Envido calls (E or Esc goes back)'}, {label: 'F', value: 'Sing Flor (when on)'}, {label: 'L or Y', value: 'Hold to see the last trick'}, {label: 'R', value: 'Raise Contraflor to the rest'}, {label: 'S, then 1–4', value: 'Signal your teammates'}, {label: 'C', value: 'Play the selected card face down when allowed'}]}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Rule set', value: 'Argentino, Paulista or Mineiro'}, {label: 'Points to win', value: '30 or 15 in Argentino. Brazilian games go to 12, as a single game or best of three.'}, {label: 'House rules', value: 'Argentino offers Flor and Contraflor. Paulista can use blind hands at 11 each. Mineiro offers the eight-point raise. Both Brazilian versions allow optional face-down plays from the second trick.'}, {label: 'Team signals', value: 'Once per hand, on your turn, tap the hand or press S, then choose 1 to 4 to tell your teammates you have the best card, a three, a seven or nothing.'}, {label: 'Turn clock', value: '30 seconds by default. Choose 15, 60 or no clock in server rooms.'}]}],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [{kind: 'text', text: 'Choose Easy, Normal or Hard and play against NotSoBots. Pick two, four or six seats for Argentino, or two or four for Paulista and Mineiro. Solo wins are saved. Solo games have no clock and award no game points.'}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'Places pay [game points](guide:game-points) as a head-to-head or two-team match. NotSoBots never earn points for people.'}],
        },
      ],
    },

    'dou-dizhu': {
      title: 'Dou Dizhu',
      summary: 'Three players, one landlord against two farmers: bid for three extra cards, then race to shed your hand.',
      quick: [
        'Each player bids once, 1, 2 or 3, or passes. The highest bidder is the landlord and takes the three kitty cards, shown to everyone.',
        'The landlord leads. Beat the table with the same kind and size of play, higher, or pass.',
        'A bomb (four of a kind) beats anything but a higher bomb or the rocket. The rocket (both jokers) beats everything.',
        'The landlord wins by going out first; the farmers win together when either of them does.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [{kind: 'text', text: 'Exactly three play; NotSoBot seats fill the table. The deck is 54 cards with two jokers. Everyone gets 17 cards and three stay face down as the kitty. Cards rank from 3 (low) up to ace, then 2, the small joker and the big joker. Suits never matter.'}],
        },
        {
          id: 'auction',
          title: 'The auction',
          blocks: [{kind: 'steps', items: ['The first bidder changes every deal. Going round once, each player bids 1, 2 or 3, higher than the bid before, or passes.', 'A bid of 3 ends the auction at once. Otherwise the highest bid wins it.', 'The winner is the landlord: the kitty turns face up and joins their hand, 20 cards against 17 and 17.', 'If all three pass, the cards are dealt again. After three deals thrown in, the first bidder becomes the landlord at 1.']}],
        },
        {
          id: 'playing',
          title: 'Playing a trick',
          blocks: [{kind: 'steps', items: ['The landlord leads any combination.', 'In turn, each player beats it with the same kind and the same number of cards, higher, or passes. A pass is not final: you may play when the turn comes back.', 'When the other two pass in a row, the last player to play leads anything.', 'The deal ends the moment someone plays their last card.']}],
        },
        {
          id: 'combos',
          title: 'Combinations',
          blocks: [{kind: 'list', items: ['Single card, pair, three of a kind.', 'Three with one card, or three with a pair. The three decides the rank.', 'Run of five or more single cards; three or more pairs in a row. No 2s or jokers in a run.', 'Airplane: two or more threes in a row, alone, with one single card each, or with one pair each.', 'Four with two single cards, or four with two pairs. Not a bomb.']}],
        },
        {
          id: 'bombs',
          title: 'Bombs and the rocket',
          blocks: [{kind: 'text', text: 'Four of a kind is a bomb: it beats any play that is not a bomb, and a higher bomb beats a lower one. Both jokers together are the rocket, which beats everything. Every bomb and the rocket double the deal.'}],
        },
        {
          id: 'scoring',
          title: 'Scoring',
          blocks: [{kind: 'list', items: ['The deal is worth the winning bid, doubled by each bomb and by the rocket.', 'Spring: the landlord goes out and neither farmer played a card. The deal doubles.', 'Anti-spring: a farmer goes out and the landlord played only their first lead. The deal doubles.', 'If the landlord wins they score twice the deal and each farmer loses it once. If the farmers win, each scores it once and the landlord loses it twice.', 'The highest total after the last deal wins.']}],
        },
        {
          id: 'helper',
          title: 'The play helper',
          blocks: [{kind: 'text', text: 'The row over your hand steps through the plays you can make now. Tap one or two cards first and it steps only through the plays that hold those ranks, biggest first, so an airplane with its wings takes a couple of taps. Stepping selects a play; it never plays it. The line above the table says why a selection can\'t go.'}],
        },
        {
          id: 'keys',
          title: 'Keys and gamepad',
          blocks: [{kind: 'facts', items: [{label: 'Arrows', value: 'Move along your hand, up and down between its rows'}, {label: 'Space or A', value: 'Select or unselect a card'}, {label: 'Enter or X', value: 'Play the selection'}, {label: 'P or Y', value: 'Pass'}, {label: '[ and ] or LB and RB', value: 'Previous and next play'}, {label: 'S or Select', value: 'Sort by rank or by combination'}, {label: 'Escape or B', value: 'Clear the selection'}, {label: '1, 2 or 3', value: 'Bid in the auction (P passes)'}]}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Deals', value: '3, 6 (default) or 9'}, {label: 'Turn clock', value: '30s default, 15s, 60s, or off in server rooms. A turn that runs out passes, or leads your lowest card'}]}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'Places pay game points by the match\'s final totals. NotSoBot never earns points for people.'}],
        },
      ],
    },

    'tien-len': {
      title: 'Tiến Lên',
      summary: 'The Vietnamese climbing game: singles, sets, runs and pairs in a row, with chops that cut down a 2.',
      quick: [
        'The 3 of spades leads and must be in the first play.',
        'Beat the table with the same kind and length of play, higher. The top card decides, rank first, then suit.',
        'Suits from low to high: spades, clubs, diamonds, hearts. The 2 is the top rank and never sits in a run.',
        'Chops beat 2s: three pairs in a row or four of a kind beat a single 2; four pairs in a row beat a pair of 2s.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [{kind: 'text', text: 'Two to four play; NotSoBot seats fill the table. Everyone gets 13 cards. If the 3 of spades wasn\'t dealt, the lowest card dealt leads instead. Later hands are led by the last hand\'s winner.'}],
        },
        {
          id: 'playing',
          title: 'Playing a trick',
          blocks: [{kind: 'steps', items: ['Lead a single, a pair, three or four of a kind, a run of three or more ranks, or three or more pairs in a row.', 'Follow with the same kind and length that beats it, or pass. A pass lasts until the trick ends.', 'When everyone else passes, the last player leads anything.']}],
        },
        {
          id: 'chops',
          title: 'Chops',
          blocks: [{kind: 'list', items: ['Three pairs in a row beat a single 2.', 'Four of a kind beats a single 2, or three pairs in a row.', 'Four pairs in a row beat a single 2, a pair of 2s, four of a kind, three pairs in a row, or lower four pairs in a row.']}],
        },
        {
          id: 'instant',
          title: 'Instant wins',
          blocks: [{kind: 'text', text: 'With Instant wins on, a deal of four 2s, a dragon (one card of every rank from 3 to ace) or six pairs wins the hand at once: its holder places first and everyone else ties behind.'}],
        },
        {
          id: 'scoring',
          title: 'Scoring',
          blocks: [{kind: 'text', text: 'Each hand pays places: one point for every seat you finish ahead of. Most points after the last hand wins.'}],
        },
        {
          id: 'helper',
          title: 'The play helper',
          blocks: [{kind: 'text', text: 'The row over your hand steps through the plays you can make now, cheapest first. Stepping selects a play; it never plays it. The line above the table says why a selection can\'t go.'}],
        },
        {
          id: 'keys',
          title: 'Keys and gamepad',
          blocks: [{kind: 'facts', items: [{label: 'Arrows', value: 'Move along your hand, up and down between its rows'}, {label: 'Space or A', value: 'Select or unselect a card'}, {label: 'Enter or X', value: 'Play the selection'}, {label: 'P or Y', value: 'Pass'}, {label: '[ and ] or LB and RB', value: 'Previous and next play'}, {label: 'S or Select', value: 'Sort by rank or by combination'}, {label: 'Escape or B', value: 'Clear the selection'}]}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Hands', value: '1, 3 (default) or 5'}, {label: 'Turn clock', value: '30s default, 15s, 60s, or off in server rooms. A turn that runs out passes, or leads your lowest card'}, {label: 'Instant wins', value: 'On by default'}]}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'Places pay game points by the match\'s final totals. NotSoBot never earns points for people.'}],
        },
      ],
    },

    'martial-grid': {
      title: '5×5 Martial Grid',
      summary: 'Tactical 5×5 arena duel with a 5-card rotating Stance pool: capture the enemy Master or step onto their Shrine.',
      quick: [
        'Each match deals 5 of 16 Stance cards: 2 per player and 1 neutral swap card.',
        'Pick one of your 2 Stance cards and move any of your pieces by one of its relative jumps.',
        'After moving, the card you played trades places with the neutral swap card.',
        'Win by capturing the opponent **Master** or landing your Master on their **Shrine**.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Setup & first turn',
          blocks: [{kind: 'text', text: 'Both sides start with 1 Master on their back-center Shrine flanked by 4 Students. The corner stamp on the center swap card decides who moves first.'}],
        },
        {
          id: 'stances',
          title: 'Reading & cycling Stances',
          blocks: [{kind: 'text', text: 'Every Stance mini-grid shows your piece at center and valid offsets relative to facing forward. Your used card passes into the swap slot, then rotates into your opponent’s hand next turn.'}],
        },
        {
          id: 'winning',
          title: 'Way of Stone & Way of the Shrine',
          blocks: [{kind: 'text', text: 'Land any piece on the rival Master, or move your Master onto the opponent’s glowing brass Shrine.'}],
        },
        {
          id: 'passing',
          title: 'Forced passes & repetition',
          blocks: [{kind: 'text', text: 'You may pass (trading a card) only when neither card has a legal move. Repeating the exact same board and card state three times draws.'}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Turn clock', value: '30s default (15s / 60s / off)'}]}],
        },
        {
          id: 'rooms',
          title: 'Rooms & bots',
          blocks: [{kind: 'text', text: 'Supports room matches, NotSoBot AI in three difficulties, and Pass & Play.'}],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'The arrow keys move between squares, **Enter** or **Space** picks a piece, a square or a stance card, and **Escape** lets the piece go.'},
              {label: 'Gamepad', value: 'The d-pad or left stick moves between squares and **A** picks a piece, then the square it goes to. Down from the board reaches your stance cards, where left and right choose one and **A** takes it. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },

    'wall-maze': {
      title: 'Wall Maze',
      summary: 'Race your pawn to the opposite row while carving horizontal and vertical walls—without ever sealing either path.',
      quick: [
        'On your turn, either **move your pawn** one step or **place a wall** (up to 10 in 9×9, 6 in 7×7).',
        'Jump straight over an adjacent opponent pawn, or step diagonally to either side when a wall blocks behind them.',
        'Walls span two squares horizontally or vertically and cannot overlap or cross.',
        'You can never place a wall that cuts off the last open path to either goal row.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Race to the far row',
          blocks: [{kind: 'text', text: 'Both pawns start at the center of opposite edges facing their far goal row.'}],
        },
        {
          id: 'moving',
          title: 'Steps, jumps & flanks',
          blocks: [{kind: 'text', text: 'Select **Move** to see every legal destination. Facing an adjacent rival lets you vault right over them.'}],
        },
        {
          id: 'walls',
          title: 'Placing & previewing walls',
          blocks: [{kind: 'text', text: 'Switch to **Place Wall**, toggle **H / V**, tap any intersection to preview a ghost wall (red if it blocks a path), then press **Confirm Wall**.'}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Board sizes', value: '9×9 (10 walls each) or 7×7 Quick (6 walls each)'}]}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'Matches need at least 6 total moves to score.'}],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'The arrow keys step your pawn, or move the wall while you’re placing one. **W** switches between moving and placing a wall, **R** turns the wall, **Enter** confirms it and **Escape** goes back to moving.'},
              {label: 'Gamepad', value: '**X** switches between moving and placing a wall, **Y** turns the wall, **A** confirms it and **B** goes back to moving. **Start** is **Give up**, which asks first.'},
            ]},
          ],
        },
      ],
    },

    'chute-sort': {
      title: 'Chute Sort',
      summary: 'Slide matching ivory tile runs across angled chutes, park key pieces in holding pockets, uncover hidden ? tiles, and beat Par.',
      quick: [
        'Slide a chute’s top contiguous matching run onto a matching top tile or an empty chute.',
        'Lower tiles start face-down as `?` and reveal automatically once uncovered.',
        'Park up to one exposed top tile in each open **Pocket** above the tray.',
        'Fill a chute completely with one revealed kind to lock it in.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Sorting the tray',
          blocks: [{kind: 'text', text: 'Every puzzle deals a verified solvable board. Tap a source chute or pocket, then tap its destination.'}],
        },
        {
          id: 'sliding',
          title: 'Runs & face-down tiles',
          blocks: [{kind: 'text', text: 'Moving clears as many matching face-up tiles from the top of the chute as fit in the destination.'}],
        },
        {
          id: 'pockets',
          title: 'Holding pockets & Undo',
          blocks: [{kind: 'text', text: 'Pockets hold a single tile out of the way. Use **Undo** freely or press **Hint** for a solver-backed step.'}],
        },
        {
          id: 'presets',
          title: 'Presets & Par stars',
          blocks: [{kind: 'facts', items: [{label: 'Quick', value: '7×8 chutes, 6 kinds, 2 pockets'}, {label: 'Classic', value: '10×12 chutes, 9 kinds, 2 pockets'}, {label: 'Tight', value: '10×12 chutes, 9 kinds, 1 pocket'}]}],
        },
        {
          id: 'daily',
          title: 'Daily challenge',
          blocks: [{kind: 'text', text: 'A shared deterministic Classic puzzle rotates every UTC midnight with streak & star tracking.'}],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: '**1** to **9** and **0** pick a chute or move to it, and **P** is the pocket. The arrow keys move the cursor and **Enter** or **Space** acts. **Z** or **Backspace** undoes, **H** is a hint, **R** restarts and **Escape** clears what you picked.'},
              {label: 'Gamepad', value: 'This game has no gamepad controls yet.'},
            ]},
          ],
        },
      ],
    },

    'cinch': {
      title: 'Cinch',
      summary: 'Draw a woven loop from the brass capstan around every sea-glass marble while weaving clear of iron stakes, brass pulleys, sunken wells, burr mines, and spring latches.',
      quick: [
        'Drag from the brass capstan around every marble, then return to the reel or press **Cinch**.',
        'Keep forged-iron square stakes **outside** your loop—enclosing one snags the tightening cord dead taut.',
        'Route around the outside of smooth brass pulleys to bend the pull away from sunken wells.',
        'Lift your finger mid-board to pause and resume from the cord tip, or drag backward along your path to spool back.',
        'Finish with zero hints and within the cord-length **Par** mark for all 3 stars.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a board',
          blocks: [
            {kind: 'text', text: 'Cinch is a physics lasso puzzle you play on your own. It does not award [game points](guide:game-points).'},
            {kind: 'list', items: [
              '**On notsogames.com:** open **Cinch** from Games, or go to `notsogames.com/games/cinch`.',
              '**In the Activity:** open **Games** and pick **Cinch** under **On your own**.',
            ]},
          ],
        },
        {
          id: 'drawing',
          title: 'Drawing and reeling',
          blocks: [
            {kind: 'list', items: [
              'Press on the brass capstan (or anywhere on the slab) and drag to pay out cord around the marbles.',
              'Lifting your finger mid-board pauses safely so you can continue from the cord tip, spool back, or press **Cinch** to close straight to the reel.',
              'If a try snags or hits a hazard, the board holds the final impact position and **Redraw** keeps a faint chalk ghost of your previous loop.',
            ]},
          ],
        },
        {
          id: 'obstacles',
          title: 'Stakes, pulleys, wells, mines, and latches',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Iron square stakes', value: 'High-friction posts that lock the cord dead taut if trapped inside your loop.'},
              {label: 'Brass pulleys', value: 'Low-friction rollers; passing outside a pulley redirects the reeling pull around wells or corners.'},
              {label: 'Sunken wells & burr mines', value: 'Wells swallow any marble rolled over their rim; spiked mines end the try on cord or marble contact.'},
              {label: 'Heavy agates & choke gates', value: 'Larger banded agates carry more mass and require single-file routing through narrow stone gates.'},
              {label: 'Spring tension latches', value: 'Brass spring posts linked to sliding stone shutters—bearing cord tension inward against the post holds the shutter open.'},
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Chapters, Workshop, and Daily Loop',
          blocks: [
            {kind: 'text', text: 'Work through 48 handcrafted boards across 4 chapters, play solver-verified endless deals in **Lab** (**Quick**, **Classic**, **Tangled**), or tackle the shared **Daily Loop** rotating every UTC midnight.'},
          ],
        },
        {
          id: 'stars',
          title: 'Stars and hints',
          blocks: [
            {kind: 'facts', items: [
              {label: '1 star', value: 'Reel every target marble cleanly into the capstan.'},
              {label: '2 stars', value: 'Solve without pressing **Hint** (twice to confirm), or exceed cord Par while using a hint.'},
              {label: '3 stars', value: 'Solve with zero hints and closed cord length at or below the brass Par mark.'},
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Keyboard and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Keyboard', value: 'Arrow keys steer the cord cursor from the capstan (**Shift** for fine steps). **Backspace** or **Z** spools back / redraws, **Space** or **Enter** closes & cinches (or advances), **H** asks for a hint, **R** restarts fresh, and **Escape** returns to boards.'},
              {label: 'Gamepad', value: 'Left stick or D-pad steers the cord cursor, **A** cinches or advances, **B** spools back / redraws, **X** asks for a hint, and **Y** restarts.'},
            ]},
          ],
        },
        {
          id: 'progress',
          title: 'Where your progress is kept',
          blocks: [
            {kind: 'text', text: 'Signed-in players sync trail clears, best stars, workshop tightness records, and Daily streaks across notsogames.com and the Activity; guests keep progress in this browser.'},
          ],
        },
      ],
    },

    'peg-solitaire': {
      title: 'Peg Solitaire',
      summary: 'Jump pegs over each other and take them off the board until one is left, on the 15-hole triangle or the 33-hole cross.',
      quick: [
        'Jump a peg over a neighbouring peg, in a straight line, into the empty hole right behind it.',
        'The jumped peg comes off. The run ends when no jump is left.',
        'One peg left is a solve.',
        'Several jumps in a row by the same peg make one **sweep**. Par counts sweeps.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Jumping',
          blocks: [{kind: 'text', text: 'Pick a peg, then jump it over a neighbouring peg in a straight line into the empty hole right behind it. The jumped peg comes off the board. When no jump is left, the run ends: one peg left is a solve. **Undo** is unlimited.'}],
        },
        {
          id: 'boards',
          title: 'The two boards',
          blocks: [
            {kind: 'facts', items: [{label: 'Triangle', value: '15 holes in rows of 1 to 5, jumps in six directions'}, {label: 'Cross', value: '33 holes, jumps in four directions, starts with the centre empty'}]},
            {kind: 'text', text: 'Every start on the triangle can be solved. The three inner starts can only finish in one hole each, and never in their own.'},
          ],
        },
        {
          id: 'sweeps',
          title: 'Sweeps & par',
          blocks: [
            {kind: 'text', text: 'A sweep is several jumps in a row by the same peg, and par counts sweeps. On the triangle, the fewest sweeps depend on the hole that starts empty:'},
            {kind: 'facts', items: [{label: 'Middle of a side', value: '9 sweeps'}, {label: 'Corner or beside a corner', value: '10 sweeps'}, {label: 'One of the inner three', value: '11 sweeps'}]},
          ],
        },
        {
          id: 'goals',
          title: 'Goals',
          blocks: [{kind: 'facts', items: [{label: 'Solve', value: 'One peg left, from each start'}, {label: 'Call the hole', value: 'Finish in the hole it names'}, {label: 'Home again', value: 'Finish in the hole that started empty'}, {label: 'Gridlock', value: 'Leave as many pegs stuck as you can: 8 from a corner, 10 from an inner start'}, {label: 'In par', value: 'Reach the goal within par'}]}],
        },
        {
          id: 'help',
          title: 'Stars, the lamp & hints',
          blocks: [
            {kind: 'list', items: ['One star for reaching the goal.', 'One for no hints, with the lamp off.', 'One for finishing in par.']},
            {kind: 'text', text: 'The **Assist** switch turns on the lamp, which shows whether the run can still reach its goal. With it on, a run earns at most two stars. **Hint** shows a jump that keeps the goal alive, and costs the no-hints star.'},
          ],
        },
        {
          id: 'daily',
          title: 'Daily goal',
          blocks: [{kind: 'text', text: 'A new Daily goal every UTC day, the same for everyone.'}],
        },
        {
          id: 'keys',
          title: 'Keys',
          blocks: [{kind: 'facts', items: [{label: 'Arrows', value: 'Move over the holes'}, {label: 'Enter or Space', value: 'Pick a peg, then jump'}, {label: 'Esc', value: 'Put the peg down'}, {label: 'Z', value: 'Undo'}, {label: 'H', value: 'Hint'}, {label: 'R', value: 'Restart'}]}],
        },
      ],
    },

    'patience': {
      title: 'Patience',
      summary: 'Three solitaire games on one table: Klondike, Spider and FreeCell. Every deal is checked winnable by our solver before you get it.',
      quick: [
        'Pick a game, its setting and how hard, then **Play**.',
        'Tap a card to lift it and the cards on it. Every place it can go gets a dashed outline: tap one to move there.',
        'Tap the lifted card again to send it to its best place: a foundation first, else the only place it fits.',
        '**Undo** is unlimited. **Hint** never looks at face-down cards.',
        'Get every card home to win.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Picking a game',
          blocks: [
            {kind: 'facts', items: [{label: 'Klondike', value: 'Seven columns, a stock to draw from. Draw 1 or Draw 3'}, {label: 'Spider', value: 'Two decks, ten columns, eight runs to complete. 1, 2 or 4 suits'}, {label: 'FreeCell', value: 'Every card open from the start, with 4, 3 or 2 free cells'}]},
            {kind: 'text', text: 'Klondike and Spider deals come in three bands: **Calm**, **Normal** and **Tricky**. Every one can be won; the band says how often a player who cannot see the face-down cards still wins it. Where a setting\'s deals do not spread over the bands, it has one pool instead.'},
          ],
        },
        {
          id: 'klondike',
          title: 'Klondike',
          blocks: [
            {kind: 'text', text: 'Open deal shows all 28 cards in the columns and the order of the stock. You still move only descending runs in alternating colours. Draw 1 and Draw 3 each keep separate Open deal records. The Daily uses the usual deal.'},
            {kind: 'list', items: ['Build columns down in alternating colours: a red 6 on a black 7.', 'Any open run in order moves together. A face-down card left on top turns over by itself.', 'Only a king, or a run headed by a king, goes into an empty column.', 'Tap the stock to turn 1 or 3 cards onto the waste. Only the top of the waste plays. An empty stock turns the waste back over, as often as you like.', 'Build the four foundations up by suit, ace to king. A foundation\'s top card may come back down.']}],
        },
        {
          id: 'spider',
          title: 'Spider',
          blocks: [{kind: 'list', items: ['Any card goes on a card one rank higher, whatever its suit.', 'Only a run of one suit, in order, moves together. An empty column takes any card or run.', 'Tap the stock to deal one card onto every column. You can\'t deal while a column is empty.', 'A full king-to-ace run of one suit leaves the table by itself. Complete all eight to win.', 'On a narrow phone, use the side arrows to choose a column. The up and down arrows change how many cards you lift. Tap Lift, choose a marked column, then tap Place. Return to the original column to cancel.']}],
        },
        {
          id: 'freecell',
          title: 'FreeCell',
          blocks: [{kind: 'list', items: ['Build columns down in alternating colours. An empty column takes any card.', 'A free cell holds one card.', 'A run moves as one move when there is room to move it card by card through the free cells and empty columns.']}],
        },
        {
          id: 'help',
          title: 'Safe sends, hints & Finish',
          blocks: [
            {kind: 'text', text: '**Safe sends** (on by default, in More) move a card to its foundation by itself once nothing left in play could need it. They never count as moves.'},
            {kind: 'text', text: '**Hint** outlines a good move, or says to draw or deal. **Finish** plays the rest for you once it is only foundation moves. In FreeCell the **lamp** (in More) says whether the deal can still be won; with it on, a win is not clean.'},
          ],
        },
        {
          id: 'records',
          title: 'Records',
          blocks: [{kind: 'text', text: 'Each game, setting and band keeps its wins, best time, fewest moves, clean wins (no hint, no undo) and best streak. Moves count each move, draw and deal you make; time starts on your first move.'}],
        },
        {
          id: 'daily',
          title: 'Daily deal',
          blocks: [{kind: 'text', text: 'One deal a day, the same for everyone, the game changing by the day of the week. It turns over at midnight UTC.'}],
        },
        {
          id: 'keys',
          title: 'Keys',
          blocks: [{kind: 'facts', items: [{label: 'Arrows', value: 'Move over the piles'}, {label: 'Enter or Space', value: 'Lift, then drop on a marked place'}, {label: 'Esc', value: 'Put back'}, {label: 'Z', value: 'Undo'}, {label: 'H', value: 'Hint'}, {label: 'D', value: 'Draw or deal'}, {label: 'F', value: 'Finish'}]}],
        },
      ],
    },

    'rummy': {
      title: 'Rummy',
      summary: 'Draw, discard and build sets and runs. Three rule sets: Gin (the default), Rummy 500 and Indian Rummy.',
      quick: [
        'Melds are sets (three or four of a rank) and runs (three or more in a row of one suit).',
        'On your turn, draw from the stock or the pile, then discard one card.',
        'Gin: knock when your loose cards add up to 10 or less, or go gin with none. 500: lay melds on the table and score them. Indian: declare with two runs, one of them pure.',
        'Each step of a turn has a clock. When it runs out the move is made for you.',
        'Play solo against NotSoBots on Easy, Normal or Hard.',
        'Places pay [game points](guide:game-points): one for every seat you finish ahead of. NotSoBots never earn points for people.',
      ],
      ruleSets: {
        gin: [
          'Two players, ten cards each. Build sets (three or four of a rank) and runs (three or more in a row of one suit). Aces are low.',
          'The first upcard is offered: take it or pass. Then each turn, draw from the stock or take the top of the pile, and discard one card.',
          'Cards not in a meld are deadwood: number cards count their value, face cards 10, aces 1.',
          'With 10 or less deadwood, knock: the other player lays off what fits your melds, and the lower deadwood scores the difference. No deadwood at all is gin, worth 25 more.',
          'Knock and get beaten on deadwood and it is an undercut: they score 25 more. First to the target wins.',
        ],
        '500': [
          'Two to four players. Build sets and runs and lay them on the table during your turn. Aces go low or high, never both.',
          'Draw from the stock, or take any card in the spread pile along with every card on top of it. The deepest card you take must be played at once.',
          'Lay down melds and add single cards to anyone\'s melds, then discard. Playing your last card ends the hand.',
          'You score what you laid down: aces 15, number cards their face value, tens and faces 10. Cards still in hand count against you.',
          'The first to the target wins.',
        ],
        indian: [
          'Two to six players, thirteen cards each, two decks with jokers. A card turned up at the deal is the cut joker: every card of its rank is wild.',
          'Each turn, draw from the stock or the pile and discard one card.',
          'To declare, arrange all thirteen into melds with at least two runs. One run must be pure, with no wild in it.',
          'Once someone declares, everyone else counts their loose cards, up to 80. A low count is good.',
          'Drop a bad hand on your turn for a fixed count instead. In a pool, reach the limit and you are out. The last one in wins.',
        ],
      },
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [{kind: 'text', text: 'The host picks the rule set in the lobby: Gin for two, Rummy 500 for two to six, Indian Rummy for two to six. Start fills empty seats with NotSoBots. Everyone is dealt a hand, one card goes face up to start the pile, and the rest is the stock.'}],
        },
        {
          id: 'melds',
          title: 'Sets and runs',
          blocks: [
            {kind: 'list', items: ['A **set** is three or four cards of one rank, every suit different.', 'A **run** is three or more cards in a row in one suit, like 4, 5, 6 of hearts.', 'Gin plays aces low only. 500 and Indian let an ace sit below the 2 or above the king, never both in one run.']},
            {kind: 'tip', text: 'With the meld helper on, cards that already make a meld are underlined in their meld\'s colour. Tidy sorts them into their groups.'},
          ],
        },
        {
          id: 'gin',
          title: 'Gin',
          blocks: [
            {kind: 'steps', items: ['The first upcard is offered to the player who did not deal, then the dealer. Take it or pass.', 'Each turn, draw from the stock or take the top of the pile, then discard. You cannot throw back the card you just took from the pile.', 'With deadwood at or under the knock limit, pick a card and press Knock: it goes face down and your hand is shown.', 'The other player lays off any cards that fit your melds. Lower deadwood scores the difference.']},
            {kind: 'facts', items: [{label: 'Deadwood', value: 'Aces 1, number cards their value, tens and faces 10'}, {label: 'Gin', value: 'No deadwood: 25 bonus, and no laying off'}, {label: 'Big gin', value: 'All eleven melded after your draw, if the host turns it on: 31 bonus'}, {label: 'Undercut', value: 'The knocker\'s deadwood is not lower: the other player scores the difference plus 25'}, {label: 'Dead hand', value: 'Only two cards left in the stock: nobody scores'}]},
          ],
        },
        {
          id: 'five-hundred',
          title: 'Rummy 500',
          blocks: [
            {kind: 'text', text: 'With five or six players the game uses two decks. Optional jokers add two per deck at 15 points each. A run takes the lowest sequence that fits and each joker keeps its place.'},
            {kind: 'text', text: 'With **Dig preview**, tap a buried card to see which cards you can play with it. Tap again or press **Take** to draw.'},
            {kind: 'text', text: 'With **Rummy!** enabled, anyone except the discarder can call before the next draw. Press **R** to take the first playable cards in the pile. They go down automatically as a meld or lay-off, using no cards from your hand. Finish your turn and play continues from you.'},
            {kind: 'steps', items: ['Draw from the stock, or tap a card in the spread pile to take it and everything above it.', 'The deepest card you took must go into a meld or onto a meld right away.', 'Pick three or more cards and press Meld, or pick one card and press Lay off to add it to a meld on the table.', 'Discard to end your turn. Playing your last card, by melding or discarding, ends the hand.']},
            {kind: 'facts', items: [{label: 'Aces', value: '15, or 1 at the low end of a run'}, {label: '2 to 9', value: 'Their face value'}, {label: '10, J, Q, K', value: '10 each'}, {label: 'Score', value: 'Cards you laid down, minus the cards left in your hand'}, {label: 'Empty stock', value: 'Take from the pile, or end the hand there'}]},
          ],
        },
        {
          id: 'indian',
          title: 'Indian Rummy',
          blocks: [
            {kind: 'text', text: 'Two decks and two printed jokers. After the deal a card is cut from the stock: its rank is wild for this hand, in every suit. If the cut card is a printed joker, aces are wild. Printed jokers are always wild.'},
            {kind: 'steps', items: ['Draw, then discard. When your hand is ready, pick the card to finish with and press Declare.', 'Your other thirteen cards must make melds with at least two runs, one of them pure (no wild standing in). A declare that does not work is refused, so nothing is lost.', 'Everyone else counts their loose cards at their best arrangement, up to 80. The declarer counts 0.']},
            {kind: 'facts', items: [{label: 'Count', value: 'Aces and faces 10, number cards their value, wilds 0'}, {label: 'Drop', value: 'Before your first draw 20, after it 40 (Pool 201: 25 and 50)'}, {label: 'Pool 101 / 201', value: 'Reach the limit and you are out. The last one in wins'}, {label: 'One deal', value: 'A single hand: the lowest count wins'}]},
          ],
        },
        {
          id: 'helper',
          title: 'Meld helper',
          blocks: [{kind: 'text', text: 'On by default. It underlines your melds, shows your deadwood or count as you play, and adds Tidy, which sorts your hand into its melds. The host can turn it off in House rules for a harder game.'}],
        },
        {
          id: 'keys',
          title: 'Keys and gamepad',
          blocks: [{kind: 'facts', items: [{label: 'Arrows', value: 'Move along your hand'}, {label: 'Space or A', value: 'Pick a card, or pick more for a meld'}, {label: 'Enter', value: 'The lit button: draw, discard, knock and the rest'}, {label: 'Esc', value: 'Clear the picked cards'}, {label: 'T', value: 'Tidy your hand'}]}],
        },
        {
          id: 'clock',
          title: 'Turn clock',
          blocks: [{kind: 'text', text: 'Every step of a turn runs on the clock. When it runs out the upcard is passed, a card is drawn from the stock, or the card that helps you least is discarded. The clock never knocks, declares or drops for you.'}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Rule set', value: 'Gin (default), Rummy 500 or Indian Rummy'}, {label: 'Match', value: 'Gin: 100 (default), 50 or one hand. 500: 500 (default), 250 or one hand. Indian: Pool 101 (default), Pool 201 or one deal'}, {label: 'Knock at', value: 'Gin: 10 or less (default), or the first upcard\'s value'}, {label: 'Big gin', value: 'Gin, off by default, in House rules'}, {label: 'Meld helper', value: 'On by default, in House rules'}, {label: 'Turn clock', value: '30s default, 15s, 60s, or off in server rooms'}]}],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [{kind: 'text', text: 'Play any rule set in your browser against NotSoBots on Easy, Normal or Hard, with the seats the rule set allows. Hard plays Gin more carefully, watching what you take and throw. Solo matches have no clock and earn no points, but your wins are kept.'}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'Places pay [game points](guide:game-points): one for every seat you finish ahead of. NotSoBots never earn points for people.'}],
        },
      ],
    },

    'chinchon': {
      title: 'Chinchón',
      summary: 'Spanish rummy with 40 or 48 cards. Close with few points loose, stay under 100, or win at once with a Chinchón.',
      quick: [
        'Seven cards each from a Spanish deck. Melds are sets of three or four of a rank and runs of three or more in one suit.',
        'On your turn, draw from the stock or the pile, then discard.',
        'Close when your hand allows it: everyone else lays off what fits and counts what is left. All seven melded scores minus 10.',
        'Over 100 and you are out. The last one in wins. All seven in one run of one suit is a Chinchón and wins the match.',
        'Play solo against NotSoBots on Easy, Normal or Hard.',
        'Places pay [game points](guide:game-points): one for every seat you finish ahead of. NotSoBots never earn points for people.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [{kind: 'text', text: 'Two to four players. Start fills empty seats with NotSoBots. The standard Spanish deck has 40 cards. Choose 48 cards in House rules to add the 8 and 9 of each suit. Everyone gets seven cards, one card starts the pile face up, and the rest is the stock.'}],
        },
        {
          id: 'melds',
          title: 'Sets and runs',
          blocks: [{kind: 'list', items: ['A **set** is three or four cards of one rank.', 'A **run** is three or more cards in a row in one suit. The order is 1 to 7 (1 to 9 with 48 cards), then sota, caballo and rey.', 'Runs never wrap: the rey is never followed by the 1.']}],
        },
        {
          id: 'playing',
          title: 'Your turn',
          blocks: [{kind: 'steps', items: ['Draw from the stock or take the top card of the pile.', 'Discard one card, or close if your hand allows it.', 'When the stock runs out, the pile is turned over to make a new one, keeping its top card.']}],
        },
        {
          id: 'closing',
          title: 'Closing',
          blocks: [
            {kind: 'text', text: 'After your draw, pick a card and press Close when your hand allows it. That card goes face down and your melds are shown. Everyone else lays off any cards that fit your melds, then counts what is left in hand.'},
            {kind: 'facts', items: [{label: 'One card under 5', value: 'Everything melded but at most one card, worth 4 or less. The usual rule in Spain, and the default for rooms made in Spanish'}, {label: 'Points loose', value: 'Your loose cards add up to the limit or less (5, or 3), however many there are. The default in other languages'}]},
            {kind: 'tip', text: 'The host picks the close rule in House rules. The chip by the stock shows the one in play.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Scoring',
          blocks: [{kind: 'facts', items: [{label: '1 to 9', value: 'Their face value'}, {label: 'Sota, caballo, rey', value: '10, 11 and 12'}, {label: 'Closer', value: 'Their loose cards, or minus 10 with all seven melded'}, {label: 'Out', value: 'Over 100 points. The last one in wins'}]}],
        },
        {
          id: 'chinchon',
          title: 'Chinchón',
          blocks: [{kind: 'text', text: 'Close with all seven cards in one run of one suit, with no joker, and that is a Chinchón: you win the match on the spot, whatever the scores.'}],
        },
        {
          id: 'jokers',
          title: 'Jokers',
          blocks: [{kind: 'text', text: 'Off by default. With jokers on, two join the deck. A joker stands in for any card in a meld, but one caught loose in your hand counts 50.'}],
        },
        {
          id: 'keys',
          title: 'Keys and gamepad',
          blocks: [{kind: 'facts', items: [{label: 'Arrows', value: 'Move along your hand'}, {label: 'Space or A', value: 'Pick a card'}, {label: 'Enter', value: 'The lit button: draw, discard or close'}, {label: 'Esc', value: 'Clear the picked card'}, {label: 'T', value: 'Tidy your hand'}]}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Turn clock', value: '30s default, 15s, 60s, or off in server rooms'}, {label: 'Close rule', value: 'One card under 5, or points loose. A new room starts on its maker\'s language: one card in Spanish, points otherwise'}, {label: 'Close at', value: 'Points rule only: 5 or less (default), or 3 or less, in House rules'}, {label: 'Jokers', value: 'Off by default, in House rules'}, {label: 'Cards', value: 'Spanish suits (default) or French suits. Only the drawing changes'}, {label: 'Meld helper', value: 'On by default, in House rules'}]}],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [{kind: 'text', text: 'Play in your browser against one to three NotSoBots on Easy, Normal or Hard. Solo matches have no clock and earn no points, but your wins are kept.'}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'Places pay [game points](guide:game-points): one for every seat you finish ahead of. NotSoBots never earn points for people.'}],
        },
      ],
    },

    'canasta': {
      title: 'Canasta',
      summary: 'Two decks, wild twos and jokers. Build melds of seven, fight over the pile, and reach the target before the other side.',
      quick: [
        'Play head to head, three for themselves or four in pairs. Start fills empty seats with NotSoBots.',
        'On your turn, draw from the stock or take the whole pile, meld if you like, then discard one card.',
        'A meld is three or more cards of one rank. Twos and jokers are wild. Seven or more cards make a canasta.',
        'Your side needs a canasta before anyone on it can go out. With two players you need two.',
        'First side to 2,500 wins. Play solo against NotSoBots on Easy, Normal or Hard.',
        'Places pay [game points](guide:game-points): one for every seat you finish ahead of. Partners share a place. NotSoBots never earn points for people.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [{kind: 'text', text: 'Canasta uses 108 cards: two decks and four jokers. With four players everyone gets 11 cards and partners sit across from each other. With three players each gets 13 cards and keeps a separate score. With two, each gets 15. Both versions draw two cards from the stock per turn. One card starts the pile face up.'}],
        },
        {
          id: 'melds',
          title: 'Melds and canastas',
          blocks: [{kind: 'list', items: ['A **meld** is three or more cards of one rank, from fours up to aces. Suits do not matter.', '**Twos and jokers are wild.** A meld needs at least two natural cards and holds at most three wilds.', 'Your side has one meld per rank. More cards of that rank join it, from you or your partner.', 'Seven or more cards is a **canasta**: clean with no wilds (a ring by its count), mixed with any (a dot).']}, {kind: 'tip', text: 'Your hand is stacked by rank. Tap a stack to pick one card from it, and again to pick another. Meld lays down everything you picked, one meld per rank. Tap one of your melds on the table to add the picked cards to it.'}],
        },
        {
          id: 'first-meld',
          title: 'Your first meld',
          blocks: [{kind: 'text', text: 'The first time your side melds in a hand, the cards you lay in that one move must add up to a minimum that grows with your score.'}, {kind: 'facts', items: [{label: 'Score below 0', value: '15 points'}, {label: '0 to 1,495', value: '50 points'}, {label: '1,500 to 2,995', value: '90 points'}, {label: '3,000 or more', value: '120 points'}]}],
        },
        {
          id: 'pile',
          title: 'Taking the pile',
          blocks: [{kind: 'list', items: ['You may take the whole pile if you can meld its top card right away: with two natural cards of that rank from your hand, or with one natural and a wild, or onto a meld of that rank your side already has.', 'The pile is **frozen** when it holds a wild or a red three, and for your side until you have melded. A frozen pile takes two natural cards of the top rank from your hand.', 'A wild or a black three on top blocks the pile for the next player.']}, {kind: 'tip', text: 'Tap the pile to take it. With nothing picked, the game uses your natural cards of that rank. Pick other ranks first to lay them down in the same move when your first meld needs more points.'}],
        },
        {
          id: 'threes',
          title: 'Red and black threes',
          blocks: [{kind: 'list', items: ['**Red threes** go face up on the table as soon as you get one, and you draw a replacement. Each scores 100 for your side, all four 800. They count against you if your side never melds.', '**Black threes** block the pile when discarded. They can only be melded by the player going out, three or four together with no wilds.']}],
        },
        {
          id: 'going-out',
          title: 'Going out',
          blocks: [{kind: 'text', text: 'You go out by playing your last card, by melding it or discarding it. Your side needs a canasta first, or two canastas in a two-player match. You may never drop to one card or none without that. Going out scores 100, or 200 if you lay your whole hand in one turn having put nothing down before, with a canasta among it.'}, {kind: 'text', text: 'When the stock runs out, the player on turn takes the pile or ends the hand. If the top card fits a meld of theirs and the pile is not frozen, they must take it.'}],
        },
        {
          id: 'scoring',
          title: 'Scoring',
          blocks: [{kind: 'facts', items: [{label: 'Joker', value: '50'}, {label: 'Two, ace', value: '20'}, {label: 'King to eight', value: '10'}, {label: 'Seven to four, black three', value: '5'}, {label: 'Clean canasta', value: '500'}, {label: 'Mixed canasta', value: '300'}, {label: 'Going out', value: '100, or 200 concealed'}, {label: 'Red three', value: '100 each, 800 for all four'}]}, {kind: 'text', text: 'A hand scores your melds and bonuses less the cards left in your side\'s hands.'}],
        },
        {
          id: 'keys',
          title: 'Keys and gamepad',
          blocks: [{kind: 'facts', items: [{label: 'Arrows', value: 'Move along your hand'}, {label: 'Space or A', value: 'Pick a card from the stack'}, {label: 'Enter', value: 'The lit button: draw, take, meld or discard'}, {label: 'M, D', value: 'Meld, discard'}, {label: 'Esc', value: 'Put the picked cards back'}]}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Match', value: 'To 2,500 (default), to 5,000, or one hand'}, {label: 'Pile points', value: 'Show the combined value of the discards beside the card count.'}, {label: 'Ask to go out', value: 'In pairs, after drawing, select the melds that leave at most one discard. Tap the question or press A. Yes plays your finish for you. No means you must keep a card after discarding.'}, {label: 'Turn clock', value: '60s default, 15s, 30s, or off in server rooms'}]}],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [{kind: 'text', text: 'Play in your browser against a NotSoBot, or with four seats and a NotSoBot as your partner, on Easy, Normal or Hard. Solo matches have no clock and earn no points, but your wins are kept.'}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'Places pay [game points](guide:game-points): one for every seat you finish ahead of. Partners share a place. NotSoBots never earn points for people.'}],
        },
      ],
    },

    'buraco': {
      title: 'Buraco',
      summary: 'Brazil\'s rummy for pairs. Lay runs by suit, empty your hand to pick up the morto, and close a clean canastra to go out.',
      quick: [
        'Two players head to head, or four as two sides. Start fills empty seats with NotSoBots.',
        'On your turn, draw from the stock or take the whole pile, lay down runs if you like, then discard one card. The pile is yours only when its top card goes straight into a run.',
        'A run is three or more cards in a row in one suit. Twos are wild, one per run. Seven or more is a canastra.',
        'Empty your hand and you pick up your side\'s morto, a spare hand of eleven cards.',
        'Go out with your morto taken and a clean canastra down. First side to 1,500 wins.',
        'Places pay [game points](guide:game-points): one for every seat you finish ahead of. Partners share a place. NotSoBots never earn points for people.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [{kind: 'text', text: 'Buraco uses 104 cards: two decks with no jokers. Everyone gets 11 cards. Two more hands of 11, the mortos, wait face down beside the stock. The pile starts empty. In open play, tap the eye or press P to inspect the discards, newest first.'}],
        },
        {
          id: 'runs',
          title: 'Runs and canastras',
          blocks: [{kind: 'list', items: ['A **run** is three or more cards in a row in one suit. Sets of one rank are optional in House rules.', 'The ace sits low before the two or high after the king, and a full run can hold one at each end.', '**Twos are wild**, at most one in a run. The two of the run\'s own suit can also sit in its natural place under the three.', 'Seven or more cards is a **canastra**: clean with no wild (a ring by its count), dirty with one (a dot). A dirty run turns clean if the card its two stood for arrives and the two is of the same suit.']}, {kind: 'tip', text: 'Pick the cards in your hand and press Meld to lay a new run. Tap one of your runs on the table to add the picked cards to it.'}],
        },
        {
          id: 'pile',
          title: 'Taking the pile',
          blocks: [{kind: 'text', text: 'Instead of drawing, you may take the whole pile into your hand, but only when you meld the top card at once. Use your hand and the pile to make a new meld, or add to one your side has on the table. A wild on top must start a new meld.'}, {kind: 'list', items: ['Take pile is off, and the line above your hand says why, when you cannot meld the top card.', 'After you take the pile its top card is picked for you. It has to go down before you meld anything else or discard.', 'If your time runs out first, the card is melded for you.']}],
        },
        {
          id: 'morto',
          title: 'The morto',
          blocks: [{kind: 'list', items: ['The first player on a side to play their last card takes one morto. Each side takes only one.', 'Empty your hand by melding and you pick it up at once and keep playing.', 'Empty it by discarding and you play from the morto on your next turn.', 'If the stock runs out while a morto is waiting, that morto becomes the new stock.']}],
        },
        {
          id: 'going-out',
          title: 'Going out',
          blocks: [{kind: 'text', text: 'You go out by playing your last card once your side has taken its morto and has a clean canastra on the table. Until then you may never drop to one card or none unless a morto is waiting for you. The hand also ends when the stock and the mortos are gone.'}],
        },
        {
          id: 'scoring',
          title: 'Scoring',
          blocks: [{kind: 'facts', items: [{label: 'Ace', value: '15'}, {label: 'Two, king to eight', value: '10'}, {label: 'Seven to three', value: '5'}, {label: 'Clean canastra', value: '200'}, {label: 'Dirty canastra', value: '100'}, {label: 'Clean run of 13 or 14', value: '500 or 1,000'}, {label: 'Going out', value: '100'}, {label: 'Morto never taken', value: 'Minus 100'}]}, {kind: 'text', text: 'A hand scores your runs and bonuses less the cards left in your side\'s hands.'}],
        },
        {
          id: 'keys',
          title: 'Keys and gamepad',
          blocks: [{kind: 'facts', items: [{label: 'Arrows', value: 'Move along your hand'}, {label: 'Space or A', value: 'Pick a card'}, {label: 'Enter', value: 'The lit button: draw, take, meld or discard'}, {label: 'M, D', value: 'Meld, discard'}, {label: 'Esc', value: 'Put the picked cards back'}]}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Match', value: 'To 1,500 (default) or to 3,000'}, {label: 'Closed pile', value: 'Only the top card is visible. Sets start on, and either type of canastra lets you go out. You can change both rules.'}, {label: 'Sets', value: 'Meld three or more of one rank with up to one wild. A canastra of twos earns 1,000 points.'}, {label: '75-point opening', value: 'From halfway to the target, select your first melds together. Their cards must total at least 75 points.'}, {label: 'Turn clock', value: '60s default, 15s, 30s, or off in server rooms'}, {label: 'Clean canastra to go out', value: 'On by default. Off, any canastra will do, in House rules'}, {label: 'Jokers', value: 'Off by default. On, four jokers join as wilds, in House rules'}]}],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [{kind: 'text', text: 'Play in your browser against a NotSoBot, or with four seats and a NotSoBot as your partner, on Easy, Normal or Hard. Solo matches have no clock and earn no points, but your wins are kept.'}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'Places pay [game points](guide:game-points): one for every seat you finish ahead of. Partners share a place. NotSoBots never earn points for people.'}],
        },
      ],
    },

    'spades': {
      title: 'Spades',
      summary: 'Bid the tricks your team will take, spades always trump. Make your contract, risk a Nil, watch your bags—or play Call Break solo.',
      quick: [
        'Four players in two teams across the table; spades are always trump.',
        'Each player bids 1 to 13 tricks (or Nil for 0). Partners\' bids add together into the team contract.',
        'Follow the led suit if you can; spades cannot be led until a spade is played, unless you hold only spades.',
        'Make your contract for 10 points per bid trick plus 1 per overtrick (bag). First team to 300 wins; Call Break plays everyone for themselves.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a game',
          blocks: [{kind: 'text', text: 'Spades sits four players: Start fills empty seats with NotSoBots. In Partners, opposite seats play together (marked with the same star or moon). All 52 cards are dealt out, 13 each, ranked from **2** (low) to **A** (high), with spades always trump.'}],
        },
        {
          id: 'bidding',
          title: 'Bidding',
          blocks: [{kind: 'text', text: 'Bidding starts left of the dealer and goes round once. Choose **1** to **13** tricks, or **Nil** (**0**) when Nil is enabled in Partners (your hand shows a rough count of sure tricks). Non-Nil partner bids combine into the team contract; a Nil bid is scored on its own.'}],
        },
        {
          id: 'playing',
          title: 'Playing a trick',
          blocks: [{kind: 'steps', items: ['Left of the dealer leads any non-spade card—unless they hold only spades.', 'In turn, follow the led suit if you can; otherwise play any card, including a spade to trump.', 'Spades cannot be led until spades are broken (a spade has been played on a trick), unless the leader holds only spades.', 'The highest spade wins the trick, or the highest card of the led suit. The winner leads next.']}],
        },
        {
          id: 'scoring',
          title: 'Scoring (Partners)',
          blocks: [{kind: 'list', items: ['**Making your contract:** Score **10 points** per bid trick plus **1 point** per overtrick (**bag**).', '**Set (falling short):** Lose **10 points** per bid trick.', '**Nil (0):** Score **+100** if the Nil bidder takes no tricks, or **-100** if they take one or more. Tricks taken by a Nil bidder do not help their partner\'s bid and still count as bags.', '**Bags:** When **Bags** is on, every 10 bags accumulated deducts **100 points** and subtracts 10 from your bag count.']}],
        },
        {
          id: 'call-break',
          title: 'Call Break',
          blocks: [{kind: 'text', text: "Bidding and play run clockwise. The player to the dealer’s left bids first and leads the opening trick."}, {kind: 'list', items: ['Switch **Game** to **Call Break** for a four-player solo game with no partners over **5** (default) or **10** hands.', 'Spades are always trump and can be led at any time. Each player bids **1** to **8**.', '**Must win if you can:** If you can beat the current best card of the led suit (with no spade played), you must do so. If void in the led suit, you must play a spade (beating any spade on the trick if able).', 'Making your bid scores **bid + 0.1** per overtrick; falling short scores **-bid**.']}],
        },
        {
          id: 'winning',
          title: 'Winning',
          blocks: [{kind: 'text', text: 'In Partners, the first team to **300** (or **500**) wins; dropping to **-200** or lower loses immediately. If both teams reach the target on the same hand, the higher score wins (ties play another hand). In Call Break, the highest total after all hands wins.'}],
        },
        {
          id: 'keys',
          title: 'Keys & controller',
          blocks: [{kind: 'facts', items: [{label: 'Up / Down', value: 'Adjust your bid (N bids Nil in Partners; Enter confirms)'}, {label: 'Arrows or D-pad', value: 'Move along your hand, up and down between rows'}, {label: 'Enter, Space or A', value: 'Lift a card, then play it (Escape or B puts it back)'}, {label: 'L', value: 'Hold to view the last trick'}, {label: 'Start', value: 'Give up'}]}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Game', value: 'Partners (default) or Call Break'}, {label: 'Play to', value: 'Partners: 300 (default) or 500 points'}, {label: 'Hands', value: 'Call Break: 5 (default) or 10 hands'}, {label: 'House rules (Partners)', value: 'Nil on by default; Bags on by default'}, {label: 'Turn clock', value: '30 s default, 15 s, 60 s, or off in server rooms. Timed-out bids use NotSoBot\'s sure-trick count; timed-out plays play your lowest legal card'}]}],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [{kind: 'text', text: 'Play against three NotSoBots (**Easy**, **Normal**, or **Hard**) in your browser under Partners or Call Break, with no turn clock and no game points. Resigning lets an Easy NotSoBot play out your hand and lets you skip to the end; your wins are kept per level.'}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'Partners pays [game points](guide:game-points) as a two-team match; Call Break pays per seat from 1st to 4th. Matches under 8 played cards add none, and NotSoBot never earns points for people.'}],
        },
      ],
    },

    'hearts': {
      title: 'Hearts',
      summary: 'Pass three cards, dodge every heart and the queen of spades, or take all 26 points to shoot the moon. Lowest score wins.',
      quick: [
        'Four players, every seat for itself. Every heart counts 1 penalty point and the queen of spades counts 13.',
        'Before play, pass three cards (left, right, across, then no pass on every fourth hand).',
        'The 2 of clubs leads trick one. No hearts or the queen of spades on the first trick, and hearts cannot be led until broken.',
        'When someone reaches 100 points, the lowest score wins—unless you take all 26 points in a hand to shoot the moon.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a game',
          blocks: [{kind: 'text', text: 'Hearts sits four players, each playing for themselves: Start fills empty seats with NotSoBots. All 52 cards are dealt out, 13 each, ranked from **2** (low) to **A** (high), with no trump suit.'}],
        },
        {
          id: 'passing',
          title: 'Passing',
          blocks: [{kind: 'text', text: 'Before tricks begin, everyone chooses three cards simultaneously: hand 1 passes **left**, hand 2 **right**, hand 3 **across**, and hand 4 has **no pass** (repeating each cycle). Cards passed to you stay marked until the first trick is taken.'}],
        },
        {
          id: 'playing',
          title: 'Playing a trick',
          blocks: [{kind: 'steps', items: ['Whoever holds the **2♣** leads it to start the first trick.', 'On trick one, nobody may play a heart or the **Q♠** unless they hold only penalty cards.', 'Follow the led suit if you can; otherwise play any card.', 'Hearts cannot be led until a heart has been played on an earlier trick (broken), unless you hold only hearts. **Q♠** may be led any time.', 'The highest card of the led suit wins the trick and leads next.']}],
        },
        {
          id: 'scoring',
          title: 'Scoring & shooting the moon',
          blocks: [{kind: 'list', items: ['Each **heart** taken adds **1 point**; the **queen of spades (Q♠)** adds **13 points** (26 total per hand).', '**Shooting the moon:** Taking all 26 points in a single hand avoids scoring them—by default every other player takes **26 points** instead, or with **26 off yours** in House rules, **26** is subtracted from your total.']}],
        },
        {
          id: 'winning',
          title: 'Winning',
          blocks: [{kind: 'text', text: 'The match ends once any player reaches the target (**100** default, or **50**). The lowest total score wins; if first place is tied, another hand is played.'}],
        },
        {
          id: 'keys',
          title: 'Keys & controller',
          blocks: [{kind: 'facts', items: [{label: 'Passing', value: 'Arrows move along your hand; Space, Enter or A picks three cards (Escape or B clears); Enter passes'}, {label: 'Arrows or D-pad', value: 'Move along your hand, up and down between rows'}, {label: 'Enter, Space or A', value: 'Lift a card, then play it (Escape or B puts it back)'}, {label: 'L', value: 'Hold to view the last trick'}, {label: 'Start', value: 'Give up'}]}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Ends at', value: '100 (default) or 50 points'}, {label: 'Shooting the moon', value: 'Others take 26 (default) or 26 off yours, in House rules'}, {label: 'Turn clock', value: '30 s default, 15 s, 60 s, or off in server rooms. Timed-out passes send NotSoBot\'s three cards; timed-out plays play your lowest legal card'}]}],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [{kind: 'text', text: 'Play against three NotSoBots (**Easy**, **Normal**, or **Hard**) in your browser with no turn clock and no game points. Resigning lets an Easy NotSoBot finish the hand and lets you skip to the end; your wins are kept per level.'}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'Places pay [game points](guide:game-points) per seat from 1st (lowest score) to 4th. Matches under 8 played cards add none, and NotSoBot never earns points for people.'}],
        },
      ],
    },

    'euchre': {
      title: 'Euchre',
      summary: 'Twenty-four cards, two bowers on top of trump. Order up the turned card, go alone, take three of five tricks.',
      quick: [
        'Four players in two teams across, using 24 cards (9 through A) dealt five each with one kitty card turned face up.',
        'Bid to make trump: order up the turned suit in round one (dealer picks it up and discards), or name another suit in round two.',
        'The Jack of trump (right bower) and the other Jack of the same colour (left bower) are the two highest trumps.',
        'Take 3–4 tricks for 1 point, all 5 for 2 (4 if alone), or lose and give defenders 2. First team to 10 wins.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a game',
          blocks: [{kind: 'text', text: 'Euchre sits four players: Start fills empty seats with NotSoBots. Opposite seats are partners, marked with the same star or moon. Only the **9, 10, J, Q, K, A** of each suit (24 cards) are used: five cards are dealt to each seat, leaving four in the kitty with the top card turned face up.'}],
        },
        {
          id: 'trump',
          title: 'Making trump',
          blocks: [{kind: 'steps', items: ['Round 1 (starting left of the dealer): **Order up** the turned card\'s suit as trump, or **Pass**. If ordered up, the dealer adds the turned card to their hand and discards any card face down—unless their partner ordered up **Alone**, in which case the dealer sits out.', 'Round 2 (if all pass Round 1, the turned card goes face down): name any of the other three suits as trump, or **Pass**.', 'With **Stick the dealer** on (default), if the first three pass in Round 2, the dealer must name a suit. With it off, four passes redeal with the next dealer.', 'You can tick **Alone** when ordering or naming trump to play without your partner for double sweep points.']}],
        },
        {
          id: 'ranks',
          title: 'Card ranks & bowers',
          blocks: [{kind: 'list', items: ['**Trump suit (high to low):** **Right bower** (Jack of trump) > **Left bower** (other Jack of the same colour: **♠↔♣** or **♥↔♦**) > **A > K > Q > 10 > 9**.', '**Left bower suit rule:** The Left bower counts as a **trump**, not its printed suit, both when following suit and when winning tricks.', '**Other suits:** **A > K > Q > J > 10 > 9**.']}],
        },
        {
          id: 'playing',
          title: 'Playing a trick',
          blocks: [{kind: 'text', text: 'The player left of the dealer leads first (skipping a partner who is sitting out **Alone**). Follow the led suit if able (remembering the Left bower is trump), or play any card. The highest trump wins, or the highest card of the led suit; the winner leads the next of the five tricks.'}],
        },
        {
          id: 'scoring',
          title: 'Scoring',
          blocks: [{kind: 'list', items: ['**Made (3 or 4 tricks):** Makers score **1 point**.', '**March (all 5 tricks):** Makers score **2 points**, or **4 points** if playing **Alone**.', '**Euchred (fewer than 3 tricks):** Defenders score **2 points**.']}],
        },
        {
          id: 'winning',
          title: 'Winning',
          blocks: [{kind: 'text', text: 'The first team to **10** (or **5**) points wins. The deal passes clockwise after each hand.'}],
        },
        {
          id: 'keys',
          title: 'Keys & controller',
          blocks: [{kind: 'facts', items: [{label: 'Making trump', value: '1–4 pick suits (1 ♠, 2 ♥, 3 ♦, 4 ♣), G toggles Alone, P passes'}, {label: 'Arrows or D-pad', value: 'Move along your hand, up and down between rows'}, {label: 'Enter, Space or A', value: 'Select a discard, or lift and play a card (Escape or B puts it back)'}, {label: 'L', value: 'Hold to view the last trick'}, {label: 'Start', value: 'Give up'}]}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Play to', value: '10 (default) or 5 points'}, {label: 'Stick the dealer', value: 'On by default, in House rules'}, {label: 'Turn clock', value: '30 s default, 15 s, 60 s, or off in server rooms. Timed-out calls pass (or pick NotSoBot\'s suit if stuck); timed-out plays play your lowest legal card'}]}],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [{kind: 'text', text: 'Play against three NotSoBots (**Easy**, **Normal**, or **Hard**) in your browser with no turn clock and no game points. Resigning lets an Easy NotSoBot finish the hand and lets you skip to the end; your wins are kept per level.'}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'Places pay [game points](guide:game-points) as a two-team match. Matches under 8 played cards add none, and a team of NotSoBots never earns points for people.'}],
        },
      ],
    },

    'chinese-checkers': {
      title: 'Chinese Checkers',
      summary: 'Race your pegs across the six-point star. Step one hole, or hop over any peg and keep hopping. First to fill the point across wins.',
      quick: [
        'Two to six players start in a point of the six-point star and race to fill the point directly across.',
        'On your turn, move one peg either one step to an empty adjacent hole or through a chain of hops.',
        'A hop jumps over an adjacent peg of any colour into the empty hole right behind it. Keep hopping as long as you can, and stop wherever you like.',
        'Nothing is captured, and you cannot finish a move inside another player\'s home point. First to fill their target point wins.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a game',
          blocks: [{kind: 'text', text: 'Chinese Checkers plays **2 to 6** players around the star (**Full star**: 121 holes, 10 pegs each; **Small star**: 73 holes, 6 pegs each). Your home point is always drawn at the bottom and your target at the top. Each seat has its own colour and peg mark, and the host can fill empty seats with **Easy** or **Normal** NotSoBots.'}],
        },
        {
          id: 'playing',
          title: 'Moving & hopping',
          blocks: [{kind: 'steps', items: ['Pick one of your pegs to see every hole it can reach.', 'Either **step** one hole into an adjacent empty hole, or **hop** over an adjacent peg (any colour) into the empty hole straight beyond it.', 'Chain as many hops as you like without visiting any hole twice, and stop after any hop. Nothing is ever captured.', 'On small touchscreens, a first tap zooms into the star; finish your move or tap **Whole board** to zoom back out.']}],
        },
        {
          id: 'rules',
          title: 'House rules',
          blocks: [{kind: 'list', items: ['**No parking:** A peg may pass through another player\'s home point mid-chain, but never stop inside it (unless it is your own target).', '**Blocked target:** Once every hole of your target is occupied and at least one of your pegs is inside, any opponent\'s pegs that have sat there for **3** of their own turns count toward filling it.', '**Must leave home:** After **30** turns, each peg still left in your own home adds a **10**-point distance penalty if the match stalls.']}],
        },
        {
          id: 'winning',
          title: 'Winning & stalls',
          blocks: [{kind: 'text', text: 'The first player to fill their target point wins. With three or more players, the rest play on for places until one human (or only NotSoBots) remains. If all active players reach **150** turns, no legal moves remain, or the 25-minute match cap runs out, remaining seats are placed by total distance left to their target (plus any home penalty).'}],
        },
        {
          id: 'clock',
          title: 'Turn clock',
          blocks: [{kind: 'text', text: 'Private rooms default to **30 s** per turn (or **None**, **15 s**, **60 s**; global rooms use **30 s** if set to None). Running out of time plays NotSoBot\'s move; two timeouts in a row forfeits.'}],
        },
        {
          id: 'daily',
          title: 'Daily puzzle',
          blocks: [{kind: 'text', text: 'A new shared puzzle opens daily at midnight UTC on the full star: get all 10 pegs into the top point in as few moves as you can vs **Par**, hopping over grey blocker pegs (they never move). **Undo** (moves still count) and **Start over** are always available, and your streak and best count are saved.'}],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [{kind: 'text', text: 'Play in your browser with **2 to 6** players against **Easy**, **Normal**, or **Hard** NotSoBots on the Full or Small star. Solo matches have no turn clock and no game points; first-place finishes are saved per difficulty.'}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Board', value: 'Full star (121 holes, 10 pegs — default) or Small star (73 holes, 6 pegs)'}, {label: 'Turn clock', value: '30 s default, None, 15 s, or 60 s'}, {label: 'Solo options', value: 'Players (2–6) and NotSoBot (Easy, Normal, Hard)'}]}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'Places pay [game points](guide:game-points) from 12 for 1st down to 3 for last (6 on a full tie). Matches under 8 moves add none, and NotSoBot never earns points for people.'}],
        },
        {
          id: 'keys',
          title: 'Keys & controller',
          blocks: [{kind: 'facts', items: [{label: 'Arrows or D-pad', value: 'Step between movable pegs and reachable holes (Down past the bottom leaves the board)'}, {label: 'Enter, Space or A', value: 'Pick a peg and move to the highlighted hole'}, {label: 'Escape or B', value: 'Cancel your picked peg'}, {label: 'Start', value: 'Give up'}]}],
        },
      ],
    },

    'chinese-chess': {
      title: 'Chinese Chess',
      summary: 'Generals, Chariots and Cannons on nine files and a central river. Checkmate wins, stalemate wins, and Reveal hides every piece but the Generals.',
      quick: [
        'Pieces sit on the line intersections of a 9×10 board divided by a river. Red moves first.',
        'Keep your General and two Advisors inside the 3×3 palace, and never let the two Generals face each other on an open file.',
        'Checkmate wins, and leaving your opponent with no legal move (stalemate) wins too.',
        'Play Standard (all face up) or Reveal (every piece except the Generals starts face down and flips after its first move).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a game',
          blocks: [{kind: 'text', text: 'Chinese Chess (Xiangqi) pits two players across **9 files** and **10 ranks**, split by a central **river** and anchored by a **3×3 diagonal palace** on each back edge. Red moves first. Beside the board you can flip the view, switch locally between **Symbols** and **Characters**, track material and captures, and follow moves in **WXF notation** (like **H2+3**).'}],
        },
        {
          id: 'pieces',
          title: 'Pieces & moves',
          blocks: [{kind: 'list', items: ['**General:** Moves 1 point orthogonally inside the palace. The two Generals may never face each other along an open file.', '**Advisor:** Moves 1 point diagonally inside the palace.', '**Elephant:** Moves 2 points diagonally, cannot jump a piece on the midpoint, and never crosses the river.', '**Horse:** Moves 1 point orthogonally then 1 diagonally outward; blocked by any piece sitting on that first orthogonal step.', '**Chariot:** Moves any distance orthogonally along a file or rank.', '**Cannon:** Moves any distance orthogonally, and captures by jumping over **exactly one** piece onto an enemy piece beyond it.', '**Soldier:** Steps 1 point forward; once across the river, may also step 1 point sideways (never backward).']}],
        },
        {
          id: 'reveal',
          title: 'Reveal (Jieqi)',
          blocks: [{kind: 'text', text: 'In **Reveal**, every piece except the Generals starts face down, shuffled onto each side\'s 15 starting intersections. A face-down piece moves according to the starting point it occupies, then flips face up as its true piece. Once revealed, **Advisors** may leave the palace and **Elephants** may cross the river. Captured face-down pieces stay hidden from your opponent until the match ends.'}],
        },
        {
          id: 'ending',
          title: 'Checkmate, stalemate & perpetual check',
          blocks: [{kind: 'list', items: ['**Checkmate** wins, and **stalemate** (leaving your opponent with no legal move) also wins.', '**Perpetual check:** Repeating a position a third time where one side gave check on every move in the cycle loses the game for the checking side.', '**Time out:** Running out of time loses—unless the opponent has no pieces left that can give check (a draw).']}],
        },
        {
          id: 'draws',
          title: 'Draws',
          blocks: [{kind: 'text', text: 'A match ends in a draw on **threefold repetition** (without one-sided perpetual check), **60 moves** by each side with no capture, or **insufficient material** when neither side has any piece able to give check.'}],
        },
        {
          id: 'clock',
          title: 'Time control',
          blocks: [{kind: 'text', text: 'Server rooms offer Bullet (**1|0**, **1|1**, **2|1**), Blitz (**3|0**, **3|2**, **5|0**, **5|3**), Rapid (**10|0**, **10|5**, **15|10** default), Classical (**30|0**, **30|20**), or **Untimed** in private rooms (global rooms use **15|10**). Clocks pause if an opponent leaves.'}],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [{kind: 'text', text: 'Play in your browser against NotSoBot (**Easy**, **Normal**, or **Hard**) as **Red**, **Black**, or **Random** in either Standard or Reveal, with **Undo** and saved unfinished matches (**Continue**), no clock, and no game points.'}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Variant', value: 'Standard (default) or Reveal'}, {label: 'Time control', value: '15|10 default, Bullet/Blitz/Rapid/Classical presets, or Untimed in private rooms'}, {label: 'Piece faces', value: 'Symbols (default) or Characters, saved on your screen'}]}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'A win adds **12** [game points](guide:game-points), a draw **6**, and a loss **3**; matches under **10** moves add none. The host can invite a friend or add an Easy or Normal NotSoBot.'}],
        },
        {
          id: 'keys',
          title: 'Keys & controller',
          blocks: [{kind: 'facts', items: [{label: 'Arrows or D-pad', value: 'Move across the 9×10 intersections (Down past the bottom leaves the board)'}, {label: 'Enter, Space or A', value: 'Pick a piece and move to the highlighted intersection'}, {label: 'Escape or B', value: 'Cancel your picked piece'}, {label: 'Start', value: 'Give up'}]}],
        },
      ],
    },

    'four-field-kono': {
      title: 'Four Field Kono',
      summary: 'Sixteen intersections, eight pieces each, a full board. Jump over your own piece to take theirs, and leave them one piece or no move.',
      quick: [
        'All 16 points of the 4×4 grid start filled: eight Bone pieces at the bottom, eight Clay pieces at the top. Bone moves first.',
        'Step one point orthogonally (up, down, left, or right) along a line onto an empty point—never diagonally.',
        'Capture by jumping in a straight orthogonal line over an adjacent piece of your own onto an opponent\'s piece directly behind it.',
        'Capturing is never forced. Win when your opponent has one piece left or no legal move.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a game',
          blocks: [{kind: 'text', text: 'Two players meet on a **4×4 grid** of 16 intersections. **Bone** (bottom two rows) moves first against **Clay** (top two rows). Because all 16 points start occupied, the opening move is always a capture.'}],
        },
        {
          id: 'playing',
          title: 'Stepping & capturing',
          blocks: [{kind: 'list', items: ['**Step:** Move one piece orthogonally (up, down, left, or right) onto an adjacent empty point. Diagonal moves are never allowed.', '**Capture:** Jump orthogonally over one of your own adjacent pieces onto an opponent\'s piece directly behind it, removing their piece from the board.', 'Only one jump is made per turn (no chains), and capturing is never forced. **Capture marks** (on by default) show a small ring on pieces that can capture this turn.']}],
        },
        {
          id: 'winning',
          title: 'Winning & matches',
          blocks: [{kind: 'text', text: 'You win a game when your opponent is left with **1 piece** or has **no legal move** on their turn. In **Match of three**, the first player to win **2 games** takes the match (first mover swaps every game, capped at 5 games).'}],
        },
        {
          id: 'draws',
          title: 'Count out & repetition',
          blocks: [{kind: 'list', items: ['**Count out:** After the set number of turns each (**20** by default, or **12** / **30**) with no capture, the player with **more pieces** wins; equal pieces is a **draw**.', '**Repetition:** Reaching the exact same position with the same side to move **3 times** since the last capture also ends the game by piece count (most wins, equal draws).']}],
        },
        {
          id: 'clock',
          title: 'Turn clock',
          blocks: [{kind: 'text', text: 'Private rooms default to **60 s** per turn (or **None**, **15 s**, **30 s**; global rooms use **60 s** if set to None). Timing out plays your safest legal move; two timeouts in a row loses.'}],
        },
        {
          id: 'daily',
          title: 'Daily puzzle',
          blocks: [{kind: 'text', text: 'A daily UTC puzzle sets out a 4×4 endgame: playing **Bone** at the bottom, win within the stated move count. Exactly one first move works; wrong moves revert and tally as wrong tries (after three misses, **Show the piece** unlocks). Solved days and streaks are saved.'}],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [{kind: 'text', text: 'Play against NotSoBot (**Easy**, **Normal**, or **Hard**) in your browser as **One game** or **Match of three** (Count out fixed at 20), with no turn clock and no game points; wins are kept per level.'}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Match', value: 'One game (default) or Match of three'}, {label: 'Turn clock', value: '60 s default, None, 15 s, or 30 s'}, {label: 'Count out', value: '20 turns (default), 12 turns, or 30 turns, in House rules'}, {label: 'Capture marks', value: 'On (default) or Off, in House rules'}]}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'A win adds **12** [game points](guide:game-points), a draw **6**, and a loss **3**. Matches under **6** moves add none, and a Match of three pays once. The host can add an Easy or Normal NotSoBot.'}],
        },
        {
          id: 'keys',
          title: 'Keys & controller',
          blocks: [{kind: 'facts', items: [{label: 'Arrows or D-pad', value: 'Move across the 16 points (Down past the bottom leaves the board)'}, {label: 'Enter, Space or A', value: 'Pick a piece and move to the highlighted point'}, {label: 'Escape or B', value: 'Cancel your picked piece'}, {label: 'Start', value: 'Give up'}]}],
        },
      ],
    },

    'sungka': {
      title: 'Sungka',
      summary: 'Clockwise relay sowing along seven-hole rows, a simultaneous blind opening, and Burnt holes across up to five games.',
      quick: [
        'Each player has seven holes and a head (large end bowl) on their left; every hole starts with seven shells.',
        'Pick one of your holes and sow clockwise one shell per hole, dropping into your own head and skipping your opponent\'s head.',
        'If your last shell lands in an occupied hole, pick up all its shells and keep sowing. If it lands in your head, go again.',
        'If your last shell lands in an empty hole on your side opposite shells, capture both into your head. Most shells in your head wins.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a game',
          blocks: [{kind: 'text', text: 'Two players face each other across a wooden sungkaan with **7 holes** per side and a **head** on each player\'s **left**. Every hole starts with **7 shells** (**98** in play), or an uneven mirrored spread with **Mixed start** enabled.'}],
        },
        {
          id: 'opening',
          title: 'Blind opening',
          blocks: [{kind: 'text', text: 'With **Blind opening** on (default), both players pick their first hole at the same time without seeing the other\'s choice. Once both lock in, seat 0\'s opening sows first, followed by seat 1\'s (or an automatic pick if the first sow emptied seat 1\'s chosen hole). Turn it off to alternate from move one.'}],
        },
        {
          id: 'playing',
          title: 'Sowing, relay & captures',
          blocks: [{kind: 'steps', items: ['Pick any non-empty hole on your row and sow **clockwise**, one shell per hole, into your own head and skipping your opponent\'s head (and any burnt holes).', '**Relay:** If your last shell lands in a hole that already holds shells (on either row), pick up all shells there and keep sowing from the next hole.', '**Extra turn:** If your last shell lands in your own head, go again.', '**Capture:** If your last shell lands in an empty hole on your side and the hole directly across holds shells, take that shell and all opposite shells into your head.', 'If your row has no shells when your turn begins, you pass and your opponent moves again. Holding or focusing a hole previews the **Sowing trail** when enabled.']}],
        },
        {
          id: 'burnt-holes',
          title: 'Burnt holes match',
          blocks: [{kind: 'text', text: 'With **Match** set to **Burnt holes**, after each game both players refill their holes **7 shells** at a time from their head, starting next to the head. Any hole you cannot fill with 7 shells is **burnt** for the rest of the match and skipped by both sides (extra shells stay in the head). The previous game\'s loser moves first (or starter swaps on a tie). The match ends after up to **5 games**, or sooner if one side cannot fill a single hole.'}],
        },
        {
          id: 'winning',
          title: 'Winning',
          blocks: [{kind: 'text', text: 'A single game ends when all holes are empty (or at **400** moves, when remaining shells sweep into their own side\'s head). Whoever has more shells in their head wins (**49–49** ties in a single game). In Burnt holes, the bigger head at the end of the match wins.'}],
        },
        {
          id: 'clock',
          title: 'Turn clock',
          blocks: [{kind: 'text', text: 'Private rooms default to **30 s** per turn (or **None**, **15 s**, **60 s**; global rooms use **30 s** if set to None). Timing out sows automatically; two timeouts in a row forfeits.'}],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [{kind: 'text', text: 'Play in your browser against NotSoBot (**Easy**, **Normal**, or **Hard**) in One game or Burnt holes with no turn clock and no game points; wins and best captures/chains are saved locally.'}],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [{kind: 'facts', items: [{label: 'Match', value: 'One game (default) or Burnt holes (up to 5 games)'}, {label: 'House rules', value: 'Blind opening (On by default), Mixed start (Off by default), Sowing trail (On by default)'}, {label: 'Turn clock', value: '30 s default, None, 15 s, or 60 s'}]}],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [{kind: 'text', text: 'A win adds **12** [game points](guide:game-points), a tie **6**, and a loss **3**; matches under **8** moves add none. The host can add an Easy or Normal NotSoBot.'}],
        },
        {
          id: 'keys',
          title: 'Keys & controller',
          blocks: [{kind: 'facts', items: [{label: 'Arrows or D-pad', value: 'Step along your open holes (Home and End jump to the first or last)'}, {label: 'Enter, Space or A', value: 'Sow the focused hole'}, {label: 'Start', value: 'Give up'}]}],
        },
      ],
    },

    'go-fish': {
      title: 'Go Fish',
      summary: 'Ask other seats for ranks you hold, draw from the pond on a miss, and lay down books of four to win.',
      quick: [
        'Deal 7 cards each with 2–3 players, or 5 each with 4–6; starting four-of-a-kinds drop as books right away.',
        'Pick a player with cards and ask for a rank you hold: take all their matching cards and ask again.',
        'If they have none, draw 1 from the pond; match the rank you asked for to keep going, or pass left.',
        'Empty hands draw 1 from the pond; the match ends at 13 books and the most books wins.',
        'Play solo vs 1–5 NotSoBots on Easy, Normal, or Hard, or in rooms for game points.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Setup',
          blocks: [
            {
              kind: 'text',
              text: '2 to 6 players share a 52-card deck. With 2 or 3 players each seat gets 7 cards; with 4 to 6 players each gets 5. The rest go face down in the pond.',
            },
            {
              kind: 'text',
              text: 'Any four of a rank dealt at the start drop face up as a book right away. Open seats in a room can be filled with NotSoBots.',
            },
          ],
        },
        {
          id: 'asking',
          title: 'Asking and fishing',
          blocks: [
            {
              kind: 'steps',
              items: [
                'Pick a seat that still holds cards and a rank you hold at least one card of, then press Ask.',
                'If that seat has any of that rank, they hand them all over and you ask again.',
                'If they have none (go fish), press Draw to take 1 card from the pond.',
                'If your draw matches the rank you asked for, it is shown to the table and you ask again; otherwise the turn passes left (an empty pond on a miss passes right away).',
              ],
            },
            {
              kind: 'text',
              text: 'If your turn starts with an empty hand or nobody else holding cards, you draw 1 from the pond and keep going—unless the pond is empty too, which finishes your match with the books you already made.',
            },
          ],
        },
        {
          id: 'books',
          title: 'Books and big catches',
          blocks: [
            {
              kind: 'list',
              items: [
                'Book: all 4 cards of a rank leave your hand and lay down face up automatically.',
                'Big catch: holding 1 card of a rank and taking all 3 missing cards in a single ask awards a big catch (marked with a star).',
              ],
            },
          ],
        },
        {
          id: 'winning',
          title: 'Winning',
          blocks: [
            {
              kind: 'text',
              text: 'The match ends once all 13 books are on the table, or when only NotSoBots remain in play. The most books wins; ties break on the most big catches, and seats level on both share the place.',
            },
          ],
        },
        {
          id: 'keys',
          title: 'Keys and gamepad',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Pick seat', value: 'Up / Down arrows (Left / Right while focused on a seat)'},
                {label: 'Pick rank', value: 'Left / Right arrows across your hand'},
                {label: 'Ask or draw', value: 'Enter, Space, or gamepad A'},
                {label: 'Gamepad', value: 'D-pad or left stick to step seats and cards, A to confirm, Start to give up'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Turn clock', value: '20s by default, or 30s / None in server rooms (global rooms always use a clock). Timeouts draw when required, or ask the seat with the most cards for the rank you hold most of; two in a row put you out.'},
                {label: 'Ask record', value: 'House rule, off by default. Turn it on to show everyone the last 6 asks.'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {
              kind: 'text',
              text: 'Runs in your browser against 1 to 5 NotSoBots (2 by default) on Easy, Normal, or Hard, with Ask record selectable and no turn clock. Easy forgets half of what it sees and asks at random; Normal remembers every ask and shown card; Hard tracks probabilities for every rank in every hand. Once you finish or give up, Skip to the end jumps to the results. Solo games do not add game points.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [
            {
              kind: 'text',
              text: 'Seats 2 to 6 players. Final places pay [game points](guide:game-points) by books made (12 for 1st down to 3 for last in 3–6 player games; 12 for a win, 6 for a tie, 3 for a loss in 2-player games). Matches with fewer than 8 moves add no points, and bots never earn points for people.',
            },
          ],
        },
      ],
    },

    'cheat': {
      title: 'Cheat',
      summary: 'Lay 1 to 4 cards face down, claim the next rank in order, and catch bluffs—or get away with your own.',
      quick: [
        'Deal all 52 cards to 3–6 players; claims step A through K and wrap back to A.',
        'Play 1 to 4 cards face down and claim them as that turn\'s rank, true or bluff.',
        'Others get 4 seconds to Doubt: wrong cards hand the pile to the claimer; all matching hands it to the doubter.',
        'Empty your hand after an undoubted claim or true doubt to go out (by default play continues down to 2 seats).',
        'Play solo vs 2–5 NotSoBots on Easy, Normal, or Hard, or in rooms for game points.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Deal and rank order',
          blocks: [
            {
              kind: 'text',
              text: '3 to 6 players share a 52-card deck dealt one card at a time until it runs out (some seats hold one extra card). Above 14 cards, your hand stacks by rank so everything stays in view.',
            },
            {
              kind: 'text',
              text: 'Every claim follows the rank wheel in order: A, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K, then A again.',
            },
          ],
        },
        {
          id: 'claiming',
          title: 'Playing and claiming',
          blocks: [
            {
              kind: 'steps',
              items: [
                'Select 1 to 4 cards from your hand and press Claim.',
                'They go face down onto the pile as that turn\'s required rank—there is no passing.',
                'Your cards can all match the rank or be any bluff.',
              ],
            },
          ],
        },
        {
          id: 'doubting',
          title: 'Doubt window and Your count',
          blocks: [
            {
              kind: 'text',
              text: 'Every claim opens a 4-second window where every other seat still holding cards can press Doubt or Let it go. The window ends on the first Doubt, once everyone lets it go, or when the 4 seconds expire.',
            },
            {
              kind: 'list',
              items: [
                'Wrong card (lie): the claimer takes the whole pile.',
                'All match (truth): the doubter takes the whole pile.',
                'Next turn: the next seat left still holding cards claims the next rank.',
              ],
            },
            {
              kind: 'tip',
              text: 'With Your count on, the doubt window shows how many of the claimed rank you can account for (in hand, placed in the pile, or seen in earlier doubts) and flags "That\'s more than 4" when a claim cannot be true.',
            },
          ],
        },
        {
          id: 'going-out',
          title: 'Going out and places',
          blocks: [
            {
              kind: 'text',
              text: 'Emptying your hand when the doubt window closes undoubted—or after a true claim is doubted—takes you out of the match.',
            },
            {
              kind: 'text',
              text: 'By default, Play on for places keeps the table running until only 2 seats hold cards, then ranks them by fewest cards left. Turn it off so the first player out ends the match at once and everyone else places by fewest cards left.',
            },
          ],
        },
        {
          id: 'keys',
          title: 'Keys and gamepad',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Move hand', value: 'Left / Right arrows (Up / Down between rows)'},
                {label: 'Select cards', value: 'Space or gamepad A (1 to 4 cards)'},
                {label: 'Claim', value: 'Enter or gamepad X'},
                {label: 'Doubt / Let it go', value: 'D or gamepad RT to doubt; P or Y to let it go'},
                {label: 'Clear / Give up', value: 'Esc or B clears selection; Start gives up'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Turn clock', value: '30s by default, or 15s / 60s / None in server rooms (the 4s doubt window never times anyone out). Claim timeouts play 1 card of the target rank or your lowest card; two in a row put you out.'},
                {label: 'Play on for places', value: 'House rule, on by default. Keeps going until 2 seats hold cards instead of stopping at the first winner.'},
                {label: 'Your count', value: 'House rule, on by default. Shows seen cards of the claimed rank during the doubt window.'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {
              kind: 'text',
              text: 'Runs in your browser against 2 to 5 NotSoBots (3 by default) on Easy, Normal, or Hard, with Play on for places toggleable and Your count on. Easy doubts occasionally and bluffs at random; Normal counts seen cards to catch impossible claims and risky last plays; Hard also tracks who was caught lying. Solo games do not add game points.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [
            {
              kind: 'text',
              text: 'Seats 3 to 6 players. Final places pay [game points](guide:game-points) (12 for 1st down to 3 for last; matches with fewer than 8 moves add none).',
            },
          ],
        },
      ],
    },

    'palace': {
      title: 'Palace',
      summary: 'Climb the pile, reset on 2s, burn on 10s or four of a kind, and clear your hand, face-up, and face-down cards.',
      quick: [
        'Each player gets 3 face-down, 3 face-up on top, and 3 in hand, with 30 seconds to swap hand and face-up cards.',
        'Play one or more cards of one rank equal to or higher than the pile, drawing back to 3 while the stock lasts.',
        '2s reset the pile; 10s or four of a kind in a row burn the pile and give you another turn.',
        'If you cannot play, pick up the pile—unless the same pile was already picked up in the last 4 pickups, which burns it.',
        'Play through your face-up cards and then flip face-down cards one by one to empty your seat first.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Deal and swap',
          blocks: [
            {
              kind: 'text',
              text: '2 to 5 players share a 52-card deck. Everyone receives 3 face-down cards, 3 face-up cards laid on top of them, and 3 cards in hand; the rest form the stock.',
            },
            {
              kind: 'steps',
              items: [
                'During the 30-second swap phase, everyone trades freely: pick a hand card and a face-up card to swap them (save 2s, 10s, and high cards face up).',
                'Press Ready when finished. Once all seats are ready or 30 seconds pass, the lowest plain card in hand leads (3 up to A, then 2, then 10; ties break Clubs, Diamonds, Hearts, Spades).',
              ],
            },
          ],
        },
        {
          id: 'playing',
          title: 'Playing and drawing',
          blocks: [
            {
              kind: 'text',
              text: 'Plain cards rank from 3 low up to Ace high; 2s and 10s are special. On your turn, play one or more cards of the same rank at or above the pile\'s top card (or anything onto an empty pile or a 2).',
            },
            {
              kind: 'text',
              text: 'Whenever you play from your hand while the stock still has cards, you draw back up to 3. Tap the pile anytime to peek at its top 5 cards.',
            },
          ],
        },
        {
          id: 'specials',
          title: 'Special cards and burns',
          blocks: [
            {
              kind: 'list',
              items: [
                '2 (Reset): plays on anything and resets the pile so any card can follow.',
                '10 (Burn): plays on anything, burns the pile out of the game, and gives you another turn.',
                'Four of a kind: four cards of the same rank in a row on top of the pile—by one player or across turns—burn the pile, and whoever played the fourth card goes again.',
              ],
            },
          ],
        },
        {
          id: 'pickup',
          title: 'Picking up and anti-stall burn',
          blocks: [
            {
              kind: 'text',
              text: 'If nothing in your active zone can go on the pile, press Pick up to take the entire pile into your hand and pass the turn.',
            },
            {
              kind: 'tip',
              text: 'Anti-stall burn rule: if a pile of 2 or more cards has the exact same cards as one of the last 4 piles picked up, it burns out of play instead of going into a hand, and the turn passes (on a failed face-down flip, you still take the flipped card).',
            },
          ],
        },
        {
          id: 'table',
          title: 'Table cards and winning',
          blocks: [
            {
              kind: 'text',
              text: 'Once the stock and your hand are empty, play from your 3 face-up cards (still one or more of a rank). If you ever have to pick up the pile, clear your hand again before returning to your table cards.',
            },
            {
              kind: 'text',
              text: 'With face-up cards gone, turn over your 3 face-down cards one at a time from left to right using Turn over. If the flipped card fits, it plays (including 2s and 10s); if not, you pick up the card and pile. The first player to clear all three zones wins, and the match plays down to the last seat with cards.',
            },
          ],
        },
        {
          id: 'keys',
          title: 'Keys and gamepad',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Move cards', value: 'Left / Right arrows'},
                {label: 'Select cards', value: 'Space or gamepad A (one rank at a time, or 1 hand card during Swap)'},
                {label: 'Play / Ready / Flip', value: 'Enter or gamepad X'},
                {label: 'Pick up', value: 'P or gamepad Y'},
                {label: 'Clear / Give up', value: 'Esc or B clears selection; Start gives up'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Turn clock', value: '30s by default, or 15s / 60s / None in server rooms (Swap is always 30s). Timeouts play your lowest legal set (2 before 10) or pick up / flip; two in a row put you out.'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {
              kind: 'text',
              text: 'Runs in your browser against 1 to 4 NotSoBots (2 by default) on Easy, Normal, or Hard with no turn clock. Easy readies at once and plays random legal sets; Normal saves 2s, 10s, and high cards face up and plays lowest plain sets first; Hard also pushes high plain sets when opponents get close to going out. Solo games do not add game points.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [
            {
              kind: 'text',
              text: 'Seats 2 to 5 players. Final places pay [game points](guide:game-points) (12 for 1st down to 3 for last in 3–5 player games; 12 for a win and 3 for a loss in 2-player games; fewer than 8 moves add none).',
            },
          ],
        },
      ],
    },

    'scopa': {
      title: 'Scopa',
      summary: 'Capture cards from the table by matching values (Scopa) or summing to 15 (Escoba), score sweeps, and win majorities.',
      quick: [
        'Uses a 40-card Spanish deck (1–7, Sota 8, Caballo 9, Rey 10) for 2 or 3 players, 3 cards each and 4 on the table.',
        'In Scopa, capture 1 card of the same value or cards summing to yours (single match is mandatory when possible).',
        'In Escoba (default in Spanish and Portuguese), capture cards that sum to 15 with the card you play.',
        'Emptying the table scores a sweep (except on the hand\'s last play); leftover table cards go to the last capturer.',
        'Reach the target (11 in Scopa, 15 in Escoba) first with the lone high total to win.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Deck and deal',
          blocks: [
            {
              kind: 'text',
              text: '2 or 3 players use a 40-card Spanish deck across four suits: coins, cups, swords, and clubs. Cards 1–7 count at face value; Sota is 8, Caballo is 9, and Rey is 10. The 7 of coins is the Settebello.',
            },
            {
              kind: 'text',
              text: 'Deal 3 cards to each seat and 4 face up on the table. Players take turns playing 1 card; once all 3 are played, deal 3 more each until the stock runs out (6 deals for 2 players, 4 for 3). Leftover table cards after the final card go to the last player who captured, never as a sweep.',
            },
          ],
        },
        {
          id: 'scopa',
          title: 'Italian Scopa rules',
          blocks: [
            {
              kind: 'text',
              text: 'Default when rooms are created in English. Play to 11 points (or 21).',
            },
            {
              kind: 'list',
              items: [
                'Capturing: take 1 table card matching your card\'s value, or multiple cards whose values add up to yours.',
                'Mandatory take: if a capture exists you must take it, and if a single card matches your rank you must take a single match instead of a sum.',
                'Scopa (sweep): clearing the last card off the table scores 1 point immediately, except on the final play of the hand (or an Ace sweep).',
                'Optional house rules: Kings redeal (on by default—reshuffles if 3 or 4 kings land on the initial table) and Aces sweep (off by default—an Ace takes the whole table without scoring a scopa).',
              ],
            },
          ],
        },
        {
          id: 'escoba',
          title: 'Spanish & Portuguese Escoba rules',
          blocks: [
            {
              kind: 'text',
              text: 'Default when rooms are created in Spanish or Portuguese. Play to 15 points (or 21 / 31).',
            },
            {
              kind: 'list',
              items: [
                'Dealer opening: if the initial 4 table cards sum to 15 (or 30), the dealer sweeps them at once for 1 escoba (or 2).',
                'Capturing: take any set of table cards that add up to 15 together with the card you play.',
                'Laying down: if you cannot make 15—or choose not to unless Must take is enabled—lay your card onto the table.',
                'Escoba (sweep): clearing the table scores 1 point immediately, except on the hand\'s final play.',
              ],
            },
          ],
        },
        {
          id: 'scoring',
          title: 'Hand scoring and winning',
          blocks: [
            {
              kind: 'text',
              text: 'At the end of each hand, majority categories award 1 point only to a sole leader (0 on a tie):',
            },
            {
              kind: 'facts',
              items: [
                {label: 'Sweeps', value: '1 point for each scopa or escoba scored during the hand.'},
                {label: 'Cards', value: '1 point for the most captured cards.'},
                {label: 'Coins', value: '1 point for the most coin-suit cards.'},
                {label: 'Seven of coins', value: '1 point for capturing the 7 of coins (Settebello).'},
                {label: 'Primiera (Scopa)', value: '1 point for the highest total from your best card in all 4 suits (7=21, 6=18, A=16, 5=15, 4=14, 3=13, 2=12, 8/9/10=10; missing any suit cannot win).'},
                {label: 'Sevens (Escoba)', value: '1 point for the most captured 7s.'},
              ],
            },
            {
              kind: 'text',
              text: 'After a hand finishes, whoever reaches the target score with the lone highest total wins; ties at or above the target play another hand.',
            },
          ],
        },
        {
          id: 'keys',
          title: 'Keys and gamepad',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Walk hand', value: 'Left / Right arrows'},
                {label: 'Lift or play', value: 'Enter, Space, or gamepad A'},
                {label: 'Choose capture', value: 'When multiple captures exist, Up opens the choice band, Left / Right preview each option, Enter / Space / A plays it, and Down / Esc / B returns to your hand'},
                {label: 'Give up', value: 'Start opens Give up'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Rules', value: 'Scopa (EN default) or Escoba (ES / PT default).'},
                {label: 'Play to', value: '11 (default) or 21 in Scopa; 15 (default), 21, or 31 in Escoba.'},
                {label: 'Turn clock', value: '30s by default, or 15s / 60s / None in server rooms. Timeouts play a Normal bot move; two in a row put you out.'},
                {label: 'House rules', value: 'Pile counts (on by default, toggles live pile counters), plus Aces sweep (off) and Kings redeal (on) in Scopa, or Must take (off) in Escoba.'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {
              kind: 'text',
              text: 'Runs in your browser against 1 or 2 NotSoBots (1 by default) on Easy, Normal, or Hard with all rules and house toggles available and no clock. Easy takes random big captures; Normal weighs coins, sevens, Settebello, Primiera, and sweep risk; Hard simulates deals of unseen cards. In 3-seat solo, Skip to the end finishes if you give up. Solo games do not add game points.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [
            {
              kind: 'text',
              text: 'Seats 2 or 3 players. Final places pay [game points](guide:game-points) (12 for 1st, 7 for 2nd, 3 for 3rd in 3-player games; 12 for a win and 3 for a loss in 2-player games; fewer than 8 moves add none).',
            },
          ],
        },
      ],
    },

    'spoons': {
      title: 'Spoons',
      summary: 'Pass cards rapidly with no turns, collect four of a kind, and grab a spoon before the tray empties.',
      quick: [
        'Everyone plays at once with 4 cards each and 1 fewer spoon than players on the table.',
        'The dealer draws from the deck and everyone passes 1 card at a time around the circle toward the discard pile.',
        'Hold four of a kind to grab a spoon first, then everyone else races for the remaining spoons.',
        'A fumbled grab freezes your hands for 1.5s, and holding up the table triggers the stall limit.',
        'Play Knockout (no spoon eliminates you) or 5-strike / 3-strike formats solo vs NotSoBots or in rooms.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Simultaneous setup',
          blocks: [
            {
              kind: 'text',
              text: '3 to 8 players share a 52-card deck in real time with no turns. Each seat starts with 4 cards, and 1 fewer spoon than players sits in the middle.',
            },
          ],
        },
        {
          id: 'passing',
          title: 'Drawing and passing',
          blocks: [
            {
              kind: 'steps',
              items: [
                'The dealer draws from the deck into a temporary 5th slot and passes 1 card to the next seat clockwise.',
                'Every other seat picks up from the pass pile fed by the player before them, then passes 1 card onward; the last seat passes to the discard pile, which the dealer reshuffles when the deck empties.',
                'Auto pick-up (on by default on your device) pulls incoming cards into your hand automatically unless you already hold four of a kind.',
              ],
            },
            {
              kind: 'text',
              text: 'Stall limit (5s by default, or 3s): if you hold 5 cards, sit as dealer able to draw, or let 3 waiting cards stack up (2 in Turbo), your stall bar fills and passes a card you hold least of without breaking your biggest rank.',
            },
          ],
        },
        {
          id: 'grabbing',
          title: 'Grabbing and fumbles',
          blocks: [
            {
              kind: 'text',
              text: 'Once you hold four of a kind, press Grab to take the first spoon. As soon as anyone grabs, the race opens for everyone else regardless of their hand. If 120 seconds pass with no opener, the race opens on its own (8 seconds with zero grabs voids the hand).',
            },
            {
              kind: 'tip',
              text: 'Grabbing without four of a kind before the race opens is a fumbled grab: your hands freeze for 1.5 seconds (and in strike formats with Freeze and strike enabled, it also adds a strike).',
            },
          ],
        },
        {
          id: 'formats',
          title: 'Formats and winning',
          blocks: [
            {
              kind: 'list',
              items: [
                'Knockout (default): whoever misses a spoon is eliminated; the next hand deals 1 fewer player and 1 fewer spoon until one winner remains.',
                '5 strikes / 3 strikes: everyone stays in every hand; missing a spoon adds 1 strike. Once any seat reaches 5 (or 3) strikes, the seat with the fewest strikes wins.',
              ],
            },
          ],
        },
        {
          id: 'keys',
          title: 'Keys and gamepad',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Pass card', value: 'Keys 1–5 pass that slot; Left / Right + Enter passes focused card'},
                {label: 'Pick up / Draw', value: 'D, Up arrow, or gamepad Y'},
                {label: 'Grab spoon', value: 'Space or gamepad X (gamepad A grabs when ready, or activates the focused button)'},
                {label: 'Give up', value: 'Start opens Give up'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Format', value: 'Knockout (default), 5 strikes, or 3 strikes.'},
                {label: 'Pace', value: 'Classic (default, up to 3 waiting cards) or Turbo (2 waiting cards and faster bots).'},
                {label: 'Fumbled grab', value: 'Freeze (default, 1.5s lock) or Freeze and strike (adds a strike in 5-strike / 3-strike formats).'},
                {label: 'Stall limit', value: '5s (default) or 3s before auto-passing.'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {
              kind: 'text',
              text: 'Runs in your browser against 2 to 7 NotSoBots (3 by default) on Easy, Normal, or Hard with every format and house rule available. Solo games do not add game points.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [
            {
              kind: 'text',
              text: 'Seats 3 to 8 players. Final places pay [game points](guide:game-points) (12 for 1st down to 3 for last; matches with fewer than 8 moves add none).',
            },
          ],
        },
      ],
    },

    'cribbage': {
      title: 'Cribbage',
      summary: 'Throw two cards to the crib, peg to 31 for points on the board, and count hands and the crib to reach 121 first.',
      quick: [
        'Two players each get 6 cards and throw 2 face down into the dealer\'s crib before turning the starter card.',
        'Take turns pegging cards up to 31, scoring 15s, 31s, pairs, runs, and a Go point for the last card before a reset.',
        'Score hands and the crib with the starter for fifteens, pairs, runs, flushes, and nobs.',
        'First peg to reach 121 (or 61) wins on the spot, even mid-pegging or mid-show.',
        'Play solo vs NotSoBot on Easy, Normal, or Hard, or in 2-player rooms for game points.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Deal and card values',
          blocks: [
            {
              kind: 'text',
              text: '2 players share a 52-card deck with Ace low up to King high. Each seat is dealt 6 cards, and the deal alternates every hand.',
            },
          ],
        },
        {
          id: 'throw',
          title: 'The throw and starter',
          blocks: [
            {
              kind: 'steps',
              items: [
                'Each player picks 2 cards and presses Send to crib, leaving 4 cards in hand.',
                'The crib is an extra 4-card hand scored by the dealer at the end of the hand.',
                'A starter card is cut from the deck; if it is a Jack, the dealer pegs 2 points right away (heels).',
              ],
            },
          ],
        },
        {
          id: 'pegging',
          title: 'Pegging to 31',
          blocks: [
            {
              kind: 'text',
              text: 'The non-dealer leads. Players take turns laying 1 card onto the running count (Ace = 1, 2–10 = face value, J/Q/K = 10) without going over 31:',
            },
            {
              kind: 'facts',
              items: [
                {label: '15 or 31', value: '2 points for landing the count on exactly 15 or 31.'},
                {label: 'Pairs', value: '2 points for a pair, 6 for three of a kind, 12 for four of a kind played consecutively in that count.'},
                {label: 'Runs', value: '1 point per card for 3 or more consecutive ranks in the last cards played (any order).'},
                {label: 'Go / Last card', value: 'If no card fits at or under 31, you call Go (sent automatically). The last player to lay a card before a reset pegs 1 (2 on 31), and the count resets to 0 led by the other player. The very last card of pegging pegs 1 unless it hits 31.'},
              ],
            },
          ],
        },
        {
          id: 'show',
          title: 'The show',
          blocks: [
            {
              kind: 'text',
              text: 'All hands are counted automatically with the starter in fixed order: non-dealer\'s hand first, then dealer\'s hand, then the dealer\'s crib.',
            },
            {
              kind: 'facts',
              items: [
                {label: 'Fifteens', value: '2 points for every card combination summing to 15.'},
                {label: 'Pairs', value: '2 points per pair (6 for three of a kind, 12 for four of a kind).'},
                {label: 'Runs', value: '1 point per card in the longest run of 3 or more, multiplied by duplicate ranks.'},
                {label: 'Flush', value: '4 points for all 4 hand cards of the same suit, or 5 with the starter (the crib only scores a 5-card flush).'},
                {label: 'Nobs', value: '1 point for holding the Jack matching the starter\'s suit.'},
              ],
            },
            {
              kind: 'text',
              text: 'The count sheet stays up for 15 seconds or until both players press Next hand.',
            },
          ],
        },
        {
          id: 'winning',
          title: 'Winning and skunks',
          blocks: [
            {
              kind: 'text',
              text: 'The first peg into the game hole (121 by default, or 61) wins on the spot—even mid-pegging or before the dealer\'s hand or crib is counted.',
            },
            {
              kind: 'text',
              text: 'Finishing with the loser under 91 in a 121-point game (or under 31 in a 61-point game) is a skunk; under 61 in a 121-point game is a double skunk. Both award the same game points.',
            },
          ],
        },
        {
          id: 'keys',
          title: 'Keys and gamepad',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Walk hand', value: 'Left / Right arrows'},
                {label: 'Throw selection', value: 'Space or gamepad A selects your 2 crib cards'},
                {label: 'Play / Action', value: 'Enter or gamepad A plays a card in pegging, or presses Send to crib / Go / Next hand'},
                {label: 'Give up', value: 'Start opens Give up'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Play to', value: '121 points (default) or 61 points.'},
                {label: 'Turn clock', value: '30s by default, or 15s / 60s / None in server rooms. Timeouts pick a Normal bot play; two in a row lose the match (a forced Go never counts as a timeout).'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {
              kind: 'text',
              text: 'Runs in your browser against NotSoBot on Easy, Normal, or Hard to 121 or 61 with no clock. Easy throws a fair pair and pegs legally at random; Normal picks the best average discard and pegs carefully; Hard simulates pegging across unseen hands. Solo games do not add game points.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms & points',
          blocks: [
            {
              kind: 'text',
              text: '2-player rooms. A win adds 12 [game points](guide:game-points) and a loss adds 3 (matches with fewer than 8 plays add none).',
            },
          ],
        },
      ],
    },

    'war': {
      title: 'War',
      summary: 'Hold three cards, pick one in secret, and the higher rank takes both. Remember what they won — it comes back.',
      quick: [
        'Each player starts with 26 cards face down and holds a hand of **3 cards** drawn from their pile.',
        'Both players pick one card face down (who picks first alternates each pick); both flip together and the higher rank (2–A, suits ignored) takes both under their pile.',
        'Cards you win go under your pile face up for a moment, so both players know them when they return to your hand.',
        'A tie is **War**: both draw back up to 3, lay up to **3 cards** face down on the table, and pick again until someone takes the pot.',
        'Run out of cards to pick and you lose; hit the **Match length** (`60`, `100`, or `150` picks) and most cards wins.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'War is a two-player card duel played in rooms in NotSoBot’s Discord Activity and on notsogames.com.'},
            {kind: 'steps', items: [
              'Open a War room with `/games play` (or on notsogames.com), or press **Play solo** to face NotSoBot in your browser.',
              'Each player gets **26 cards** from a shuffled 52-card deck as a face-down pile and draws **3 cards** into their hand.',
              'Who picks first swaps every pick; a rematch starts with the player who lost (or the first seat again after a tie).',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Picking and known cards',
          blocks: [
            {kind: 'list', items: [
              '**Secret pick:** the first player chooses a card face down; it stays hidden until the second player picks theirs, so both picks resolve as if played together.',
              '**Comparing:** ranks run from **2** (lowest) up to **Ace** (highest). Suits never count. The higher card wins both cards and tucks them at the bottom of the winner’s pile, then each player draws back up to 3.',
              '**Known cards:** cards taken in a pick are shown briefly before going under the winner’s pile, so when they are redrawn they sit face up in your opponent’s hand row for both players to track.',
            ]},
          ],
        },
        {
          id: 'war',
          title: 'War on a tie',
          blocks: [
            {kind: 'text', text: 'When both picks share the same rank, **War** begins:'},
            {kind: 'steps', items: [
              'Both tied cards remain in the pot on the table.',
              'Each player draws back up to 3 cards from their pile, then lays up to **3 cards** face down from their pile as stakes.',
              'Both pick again from their hand. The winner takes everything on the table; another tie stacks another war on top.',
            ]},
            {kind: 'tip', text: 'If a player runs out of cards to pick during a war, everything on the table goes to the player still holding cards.'},
          ],
        },
        {
          id: 'ending',
          title: 'Winning and the turn clock',
          blocks: [
            {kind: 'list', items: [
              '**Out of cards:** a player with no card left in hand to pick loses (both running out together in a war is a tie).',
              '**Match length:** once **60**, **100** (default), or **150** picks have been turned, whoever holds more total cards (hand + pile + table stakes) wins; equal counts tie.',
              '**Turn clock:** if your clock runs out, your **lowest card** is played automatically. Timing out twice in a row, leaving for more than 15 seconds, or pressing **Give up** forfeits the match.',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Touch / mouse', value: 'Tap a card in your hand to lift it, then tap it again or press **Play**.'},
              {label: 'Keyboard', value: '**Left** / **Right** walk your hand; **Enter** or **Space** lifts a card and plays the lifted card.'},
              {label: 'Gamepad', value: 'D-pad or stick moves across your hand and action bar; **A** lifts or plays; **B** cancels; **Start** opens **Give up**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {kind: 'text', text: '**Play solo** runs in your browser against NotSoBot with no turn clock and no game points:'},
            {kind: 'list', items: [
              '**Easy:** picks any card at random.',
              '**Normal** (default): plays its lowest card that beats the highest card it knows you hold (treating unseen cards as a 9), or its lowest card when none can; plays its highest card in a war.',
              '**Hard:** tracks every card it has seen and mixes its picks so you can’t read it.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Room settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Turn clock', value: 'None, **10s** (default), or 20s. Global rooms always use a clock (30s if set to None).'},
              {label: 'Match length', value: '60, **100** (default), or 150 picks (under **House rules**).'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms and game points',
          blocks: [
            {kind: 'list', items: [
              'War seats **2 players** (or 1 person and a NotSoBot in **Easy** or **Normal**); extra visitors watch live without seeing hidden hands.',
              'A win adds **12** to your [game points](guide:game-points), a tie **6**, and a loss **3**. Matches under 8 moves, guest matches, and solo matches against NotSoBot alone add none.',
            ]},
          ],
        },
      ],
    },

    'old-maid': {
      title: 'Old Maid',
      summary: 'Draw from the next fan, pair off your cards, lean a card to bluff, and don’t be left holding the odd queen.',
      quick: [
        'One queen (`Q♣`) is left out of the 52-card deck. All 51 cards are dealt and matching ranks drop automatically as pairs.',
        'On your turn, draw one face-down card from the next player’s fan — if it pairs with your hand both drop; otherwise it tucks into a hidden spot in your fan.',
        'In or out of turn, **Lean** one card forward (everyone sees its position, never its face), swap cards, or **Shuffle your fan** to bluff.',
        'Empty your hand to go **safe**; the last player left holding the **odd queen** loses.',
        'Seats **2 to 6 players** in rooms or **Play solo** against 1–5 NotSoBots (**Easy**, **Normal**, or **Hard**).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Old Maid seats **2 to 6 players** (people or NotSoBots) and plays with a 51-card deck — standard 52 minus the Queen of Clubs (`Q♣`), leaving three Queens so one can never pair.'},
            {kind: 'steps', items: [
              'Open an Old Maid room with `/games play` (or on notsogames.com), or pick **Play solo** against 1–5 NotSoBots.',
              'All 51 cards are dealt around the table and initial pairs of the same rank (suits don’t matter) drop face up automatically.',
              'Any seat dealt only pairs starts **safe** and play begins with the next seat holding cards.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Drawing and pairing',
          blocks: [
            {kind: 'list', items: [
              'On your turn, the next seat still holding cards is highlighted in your colour and their face-down fan sits in the middle.',
              'Pick a card from their fan and press **Draw**. If its rank matches one in your hand, both cards drop face up as a pair.',
              'If it doesn’t pair, it slips into your fan at a hidden random slot nobody else sees.',
            ]},
          ],
        },
        {
          id: 'bluffing',
          title: 'Leaning and arranging your fan',
          blocks: [
            {kind: 'text', text: 'Your own fan is what the player before you draws from, so its order and your lean are your bluff. While you hold cards (up to **6 times** between draws, in or out of turn):'},
            {kind: 'list', items: [
              '**Lean / Lower:** lift a card in your hand and press **Lean** to push it forward in your fan for everyone to see (its position only, never its face). Press **Lower** to pull it back.',
              '**Swap:** tap one card in your hand, then another, to swap their places.',
              '**Shuffle:** press **Shuffle your fan** to randomize your fan order.',
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Going safe and ending',
          blocks: [
            {kind: 'list', items: [
              '**Safe:** as soon as a player has 0 cards, they’re safe and placed in order (1st safe, 2nd safe, etc.).',
              '**Ending:** the match ends when one player is left with the **odd queen** (they place last), when only NotSoBot seats still hold cards in a room, or after **300 draws** (remaining holders place by fewest cards).',
              '**Turn clock:** timing out draws a card for you automatically. Two timeouts in a row puts you out (in 3+ seat matches, an **Easy** NotSoBot plays your fan on).',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Touch / mouse', value: 'Tap a card in the next player’s fan, then tap it again or press **Draw**. Tap two cards in your own fan to swap, or lift one and press **Lean** / **Lower** or **Shuffle your fan**.'},
              {label: 'Keyboard', value: '**Left** / **Right** step through the fan you draw from (or your own fan once focused); **Up** focuses the rival’s fan, **Down** focuses yours; **Enter** / **Space** picks/draws or lifts/swaps; **L** leans/lowers; **S** shuffles.'},
              {label: 'Gamepad', value: 'D-pad or stick moves between rows and cards; **A** picks, draws, lifts, or swaps; **B** cancels; **Start** opens **Give up**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {kind: 'text', text: '**Play solo** lets you play against **1 to 5 NotSoBots** (**3** by default) with no turn clock and no game points:'},
            {kind: 'list', items: [
              '**Easy:** draws at random, takes your leaned card half the time, and never leans.',
              '**Normal** (default): ignores your lean and leans its own cards (often its queen, sometimes a bluff).',
              '**Hard:** usually avoids the card you lean (unless it already holds a queen) and always leans a card when holding 2 or more.',
            ]},
            {kind: 'tip', text: 'Once you’re safe (or give up) in Play solo, press **Skip to the end** to let the NotSoBots finish immediately.'},
          ],
        },
        {
          id: 'settings',
          title: 'Room settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Turn clock', value: 'None, **20s** (default), or 30s. Global rooms always use a clock (30s if set to None).'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms and game points',
          blocks: [
            {kind: 'list', items: [
              'Rooms seat **2 to 6 players** (filled with **Easy** or **Normal** NotSoBots if desired); extra visitors watch live without seeing hidden fans.',
              '[Game points](guide:game-points) follow finishing place (up to **12** for 1st safe down to **3** for last). NotSoBots never earn points for people; Play solo and matches under 8 moves add none.',
            ]},
          ],
        },
      ],
    },

    'pai-gow': {
      title: 'Pai Gow',
      summary: 'Split Chinese dominoes (Tiles) or seven cards with a joker (Cards) into a low hand and a high hand to beat the bank.',
      quick: [
        'Everyone starts with **1,000 table chips** (bet **10–500** in steps of 10). Chips stay in this match only — never a currency, never touching game points or credits.',
        'Pick **Tiles** (4 Chinese dominoes split 2 Low / 2 High) or **Cards** (7 cards with a Joker split 2 Low / 5 High; High must rank at least as high as Low).',
        'Compare **Low vs Low** and **High vs High** against the Bank: win both to win **1:1**, win one each to **push**, lose both to lose.',
        'Exact ties (**copies**) go to the Bank; in **Tiles**, **0 points against 0 points** also goes to the Bank.',
        'Play **Chip Race** (10, 15, or 20 hands vs the House, 1–6 seats) or **Rotating Banker** (2–6 seats), or **Play solo** with 0–3 NotSoBots.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a table',
          blocks: [
            {kind: 'text', text: 'Pai Gow seats **1 to 6 players** in Chip Race, or **2 to 6** in Rotating Banker. Everyone starts with **1,000 table chips** and wagers **10–500** per hand (in steps of 10). Table chips never carry over and never touch points or credits.'},
            {kind: 'steps', items: [
              'Open a Pai Gow room with `/games play` (or on notsogames.com), or pick **Play solo** against the House with 0–3 NotSoBots.',
              'Place your bet during the betting window, then receive **4 tiles** (Tiles) or **7 cards** (Cards) and split them into **Low** and **High**.',
              'Press **Set** (or **House Way** when the Split helper is on). Win both hands against the bank to win **1:1** with no commission; win one each to **push**.',
            ]},
          ],
        },
        {
          id: 'tiles',
          title: 'Tiles variant (32 dominoes)',
          blocks: [
            {kind: 'text', text: 'Each player gets **4 Chinese dominoes** and splits them into two 2-tile hands. The stronger pair is always **High** (if your Low tray is stronger, **Set** swaps them automatically).'},
            {kind: 'facts', items: [
              {label: '1. Pairs (highest)', value: '**Gee Joon** (`1-2` + `2-4`, top pair), then **Heaven** (`6-6`), **Earth** (`1-1`), **Man** (`4-4`), **Goose** (`1-3`), **Flower** (`5-5`), **Long** (`3-3`), **Board** (`2-2`), **Hatchet** (`5-6`), **Partition** (`4-6`), **Long Leg** (`1-6`), **Big Head** (`1-5`), then **Mixed 9s** (`3-6`/`4-5`), **8s** (`2-6`/`3-5`), **7s** (`2-5`/`3-4`), **5s** (`1-4`/`2-3`).'},
              {label: '2. Wong & Gong', value: '**Wong** (`6-6` or `1-1` with any 9-pip tile `3-6`/`4-5`) outranks **Gong** (`6-6` or `1-1` with any 8-pip tile `2-6`/`3-5`/`4-4`).'},
              {label: '3. Points (0–9)', value: 'Sum the pips of both tiles and keep only the **last digit** (`9` best, `0` worst). **Gee Joon** tiles (`1-2` and `2-4`) count as **3 or 6**, whichever gives the higher total. Tied points break by the single highest-ranking tile.'},
              {label: 'Copies & 0–0', value: 'Exact ties (copies) go to the **Bank**. Any **0 against 0** also goes to the Bank.'},
            ]},
            {kind: 'tip', text: 'Press the **`#` Tile ranks** button in the bottom-right corner to show each paired tile’s rank number (`1` Heaven to `11` Big Head).'},
          ],
        },
        {
          id: 'cards',
          title: 'Cards variant (52 + Joker)',
          blocks: [
            {kind: 'text', text: 'Played with a 53-card deck (**52 cards plus 1 Joker**). Each player receives **7 cards** and lifts **2 cards** into the **Low** hand, leaving **5 cards** in **High**. Your High hand must rank **at least as high** as your Low hand.'},
            {kind: 'list', items: [
              '**Five-card High hand:** follows standard [Poker hand rankings](guide:poker#hands), topped by **Five Aces** (four Aces + Joker) above a Royal Flush. `A-2-3-4-5` is the lowest straight.',
              '**Two-card Low hand:** Pair (Aces high) or High card.',
              '**The Joker:** acts as a bug — it completes a **straight**, **flush**, **straight flush**, or **royal flush**, and otherwise counts as an **Ace** (including in your 2-card Low hand).',
              '**Copies:** exact ties on either hand go to the **Bank**.',
            ]},
          ],
        },
        {
          id: 'formats',
          title: 'Chip Race and Rotating Banker',
          blocks: [
            {kind: 'list', items: [
              '**Chip Race** (default, 1–6 seats): everyone plays against the **House**, which always splits by the **House Way**. Highest stack after **10**, **15**, or **20** hands wins.',
              '**Rotating Banker** (2–6 seats): the bank rotates one seat clockwise each hand. The banker doesn’t bet, sets their own split, and pays or collects from the table (bets cap to what the bank can cover, and payouts settle proportionally if short).',
            ]},
          ],
        },
        {
          id: 'helper',
          title: 'Split helper and House Way',
          blocks: [
            {kind: 'text', text: 'With **Split helper** turned on (default), each tray labels your current hand name and the **House Way** button sets your pieces the exact way the House would split them. Hosts can turn **Split helper** off so everyone reads and sets by hand.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Betting', value: 'Tap chips (`+10`, `+50`, `+100`, `+500`), **Clear** (`C`), **2×** (`R`), and **Bet** (`Enter`).'},
              {label: 'Setting (touch / mouse)', value: 'In **Tiles**, tap a tile in one tray then a tile in the other to swap them. In **Cards**, tap two cards to lift them into Low. Press **Set** or **House Way**.'},
              {label: 'Keyboard', value: '**Left** / **Right** move across pieces; **Enter** / **Space** picks or lifts; **H** sets **House Way**; **S** presses **Set**; **Enter** on reveal advances solo to the next hand.'},
              {label: 'Gamepad', value: 'D-pad or stick moves across pieces and rows; **A** picks/confirms; **Y** sets **House Way**; **X** presses **Set**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {kind: 'text', text: '**Play solo** plays **Chip Race** against the House in your browser with **0 to 3 NotSoBot seats** (**2** default) and no turn clock or game points:'},
            {kind: 'list', items: [
              '**Easy:** bets small (20) and sometimes picks the second-best split.',
              '**Normal** (default): bets 50 and splits the House Way.',
              '**Hard:** tests splits against sampled House Way hands and sizes bets to catch the leader.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Room settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Play with', value: '**Tiles** (default) or **Cards**.'},
              {label: 'Format', value: '**Chip Race** (default) or **Rotating Banker**.'},
              {label: 'Hands', value: '**10** (default), 15, or 20 hands.'},
              {label: 'Split helper', value: '**On** (default) or Off (under **House rules**).'},
              {label: 'Clock', value: '**Standard** (default: 15s bet, 40s tiles, 60s cards) or **Relaxed** (2× longer). Timing out bets the minimum or sets the House Way.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms and game points',
          blocks: [
            {kind: 'list', items: [
              'Rooms seat **1 to 6 players** in Chip Race or **2 to 6** in Rotating Banker; extra visitors watch live without seeing hidden hands.',
              '[Game points](guide:game-points) follow finishing place at tables with **2 or more humans** (up to **12** for 1st, **3** for last). Matches under **3 hands**, fewer than 8 scored moves, 1-human rooms, and Play solo earn none.',
            ]},
          ],
        },
      ],
    },

    'teen-patti': {
      title: 'Teen Patti',
      summary: 'Three cards each. Play blind or look, put in chips, call a sideshow or show, and take the pot.',
      quick: [
        'Everyone starts with **1,000 table chips**, posts the **10-chip boot**, and gets **3 cards face down**. Table chips stay in this match only — never touching points or credits.',
        'Play **Blind** (`1×–2×` current stake) or **Look** to play **Seen** (`Chaal`, `2×–4×` stake). Looking is free and keeps your turn, but doubles what you put in.',
        'On your turn, put in chips, **Pack** to fold, call a **Show** (2 active players left), or ask the previous seen player for a private **Sideshow** (3+ left, both seen).',
        'Best hand wins (**Trail** > **Pure sequence** > **Sequence** > **Colour** > **Pair** > **High card**), or lowest wins in **Muflis**.',
        'Play **Hands** (`10`, `20`, or `30`) or **Knockout** (boot doubles every 2 orbits up to 160) in 2–6 seat rooms or **Play solo** against 1–5 NotSoBots.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a table',
          blocks: [
            {kind: 'text', text: 'Teen Patti seats **2 to 6 players** (people or NotSoBots). Everyone begins with **1,000 table chips**; table chips belong to the current match only and never carry over or touch points or credits.'},
            {kind: 'steps', items: [
              'Open a Teen Patti room with `/games play` (or on notsogames.com), or pick **Play solo** against 1–5 NotSoBots.',
              'Each hand, every player with chips posts the **boot** (`10` chips at the start) and receives **3 cards face down**.',
              'The Dealer button rotates clockwise each hand; action starts to the dealer’s left with the **stake** equal to the boot.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Blind, Chaal, and side pots',
          blocks: [
            {kind: 'list', items: [
              '**Look:** tap your face-down cards or press **Look** on your turn (free, final, keeps your turn). When **Hand helper** is on, it names your hand and shows what percent of all 22,100 hands it beats.',
              '**Blind:** put in **1× to 2×** the current stake (in steps of the boot). The stake updates to what you put in.',
              '**Chaal (seen):** put in **2× to 4×** the current stake (in steps of 2× the boot). The stake updates to half of what you put in.',
              '**Pack:** drop out of the current hand.',
              '**All in & side pots:** if your stack can’t cover the minimum, you go **All in** with what you have. Side pots layer automatically so blind players’ smaller bets never shut them out of pots they’re live for.',
            ]},
          ],
        },
        {
          id: 'hands',
          title: 'Three-card hand rankings',
          blocks: [
            {kind: 'text', text: 'From highest to lowest (suits never break ties):'},
            {kind: 'facts', items: [
              {label: 'Trail', value: 'Three of a kind (`A-A-A` highest).'},
              {label: 'Pure sequence', value: 'Three consecutive cards of the same suit. **`A-K-Q` is highest, then `A-2-3`**, then `K-Q-J` down to `4-3-2`.'},
              {label: 'Sequence', value: 'Three consecutive cards of mixed suits (`A-K-Q` > `A-2-3` > `K-Q-J` … > `4-3-2`).'},
              {label: 'Colour', value: 'Any three cards of the same suit, compared top card down.'},
              {label: 'Pair', value: 'Two cards of the same rank plus one kicker.'},
              {label: 'High card', value: 'Highest single card down when no other hand is made.'},
            ]},
            {kind: 'tip', text: 'With **Muflis** turned on, the ranking flips completely upside down: the **lowest** hand wins!'},
          ],
        },
        {
          id: 'show',
          title: 'Show, Sideshow, and Pot cap',
          blocks: [
            {kind: 'list', items: [
              '**Show:** when only **2 active players** remain (and neither is all in), either can pay **1×** stake (Blind) or **2×** stake (Seen) to open both hands. The better hand takes the pot — on an **exact tie**, the player who asked for the Show loses.',
              '**Sideshow:** with **3 or more** active players, a **Seen** player can put in the minimum **Chaal** (`2×` stake) and ask the nearest active **Seen** player before them for a private compare. They can **Accept** or **Refuse**: if accepted, only the two see each other’s cards and the worse hand **packs** (ties lose to the asker).',
              '**Pot cap:** once the pot hits **32×**, **64×** (default), or **128×** the boot, all remaining players show automatically (exact ties split the pot).',
            ]},
          ],
        },
        {
          id: 'variants',
          title: 'Formats and Muflis',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Hands (default)', value: 'Play **10**, **20** (default), or **30** hands at a fixed 10-chip boot; most chips at the end wins.'},
              {label: 'Knockout', value: 'Play until one player holds all the chips. The boot doubles every **2 orbits** of the table up to `160`.'},
              {label: 'Muflis', value: 'House rule toggle (**Off** by default). When **On**, the lowest three-card hand wins shows and sideshows.'},
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Touch / mouse', value: 'Tap your cards or **Look**; step chips with `-`/`+` and tap **Blind**, **Chaal**, or **All in**; tap **Pack**, **Show**, or **Sideshow** (or **Accept** / **Refuse**).'},
              {label: 'Keyboard', value: '**Left** / **Right** move across **Pack**, amount, and **Blind / Chaal**; **Up** / **Down** step chips; **Enter** / **Space** puts in (or accepts a sideshow); **L** or **Y** **Look**; **S** or **X** **Show / Sideshow** (or **Accept**); **Esc** or **B** **Pack** (press twice to confirm) or **Refuse**.'},
              {label: 'Gamepad', value: 'D-pad or stick moves between controls; **A** confirms; **Y** **Look**; **X** **Show / Sideshow / Accept**; **B** **Pack / Refuse**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {kind: 'text', text: '**Play solo** seats you against **1 to 5 NotSoBots** (**3** default) with no turn clock and no game points:'},
            {kind: 'list', items: [
              '**Easy:** looks right away, packs weak hands easily, and rarely asks for a show.',
              '**Normal** (default): mixes brief blind runs, bets by hand strength, and bluffs occasionally.',
              '**Hard:** weighs hand strength against the table and mixes bluffs so it’s hard to read.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Room settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Format & Hands', value: '**Hands** (default: 10, **20**, or 30) or **Knockout**.'},
              {label: 'Pot cap', value: '32×, **64×** (default), or 128× the boot (under **House rules**).'},
              {label: 'Muflis & Hand helper', value: 'Muflis **Off** (default) or On; Hand helper **On** (default) or Off.'},
              {label: 'Turn clock', value: '15s, **20s** (default), or 30s. Timing out packs (or refuses a sideshow); two timeouts in a row hands your seat to an Easy NotSoBot.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms and game points',
          blocks: [
            {kind: 'list', items: [
              'Rooms seat **2 to 6 players** (filled with **Easy** or **Normal** NotSoBots if desired); extra visitors watch live without seeing hidden cards.',
              '[Game points](guide:game-points) follow finishing place (up to **12** for 1st down to **3** for last). Matches under **3 hands**, fewer than 8 scored moves, 1-human tables, and Play solo earn none.',
            ]},
          ],
        },
      ],
    },

    'baccarat': {
      title: 'Baccarat',
      summary: 'Back Player, Bank, or Tie and watch two hands race to nine. Hold the biggest Player bet and the call on 5 is yours.',
      quick: [
        'Everyone starts with **1,000 table chips** (bet **20–500** in steps of 20). Chips stay at the table for that match only — never touching points or credits.',
        'Back one spot each hand: **Player** (**1:1**), **Bank** (**19:20**), or **Tie** (**8:1**, returning Player and Bank bets).',
        'Aces count **1**, 2–9 their number, 10/J/Q/K **0** — keeping only the last digit. Closest to **9** wins; **8 or 9** on the first two cards is a **natural** and both stand.',
        'Player draws on **0–4** and stands on **6–7**. On **5**, the seat with the biggest **Player** bet chooses **Draw** or **Stand** with all four cards visible; Bank then follows its fixed table.',
        'Play **Chip Race** (10, 15, or 20 hands vs the House, 1–6 seats) or **Rotating Banker** (2–6 seats), or **Play solo** with 0–3 NotSoBots.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a table',
          blocks: [
            {kind: 'text', text: 'Baccarat seats **1 to 6 players** in Chip Race, or **2 to 6** in Rotating Banker. Everyone starts with **1,000 table chips** and wagers **20–500** per hand in steps of 20. Table chips never carry over or touch game points or credits.'},
            {kind: 'steps', items: [
              'Open a Baccarat room with `/games play` (or on notsogames.com), or pick **Play solo** against the House with 0–3 NotSoBots.',
              'Select **Player**, **Tie**, or **Bank**, build your wager on the bet dock, and press **Bet**.',
              'Two cards are dealt to Player and two to Bank from a freshly shuffled **6-deck shoe**.',
            ]},
          ],
        },
        {
          id: 'bets',
          title: 'Spots and payouts',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Player', value: 'Pays **1:1** (even money). Returned on a Tie.'},
              {label: 'Bank', value: 'Pays **19:20** (even money minus 5% commission, rounded down to whole chips). Returned on a Tie.'},
              {label: 'Tie', value: 'Pays **8:1** when Player and Bank finish on the same total.'},
            ]},
          ],
        },
        {
          id: 'dealing',
          title: 'Card totals and the call on 5',
          blocks: [
            {kind: 'text', text: 'Aces count **1**, 2–9 count face value, and 10s and face cards count **0**. Totals drop the tens digit (`14` becomes `4`).'},
            {kind: 'list', items: [
              '**Natural (8 or 9):** if either initial two-card hand totals **8 or 9**, both hands stand immediately.',
              '**Player hand:** draws a third card on **0–4** and stands on **6–7**. On **5**, the seat holding the **biggest Player bet** (lowest seat breaks ties) chooses **Draw** or **Stand** with all four cards showing (`8s` standard / `16s` relaxed). If nobody backed Player or time runs out, it draws automatically.',
              '**Bank hand:** if Player stood, Bank draws on **0–5** and stands on **6–7**. If Player drew a third card (`P3`), Bank draws on **0–2** always, on **3** unless `P3` is `8`, on **4** when `P3` is `2–7`, on **5** when `P3` is `4–7`, on **6** when `P3` is `6–7`, and stands on **7**.',
            ]},
          ],
        },
        {
          id: 'formats',
          title: 'Chip Race and Rotating Banker',
          blocks: [
            {kind: 'list', items: [
              '**Chip Race** (default, 1–6 seats): everyone backs spots against the **House** over **10**, **15**, or **20** hands; most chips wins.',
              '**Rotating Banker** (2–6 seats): the bank rotates one seat clockwise each hand. The banker doesn’t bet and settles wins and losses against their own stack (table bets cap to what the bank can cover, and payouts scale proportionally if short).',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Touch / mouse', value: 'Pick **Player**, **Tie**, or **Bank**, tap chips (`+20`, `+40`, `+100`, `+500`), **Clear**, **2×**, and **Bet**. On a 5 call, tap **Draw** or **Stand**.'},
              {label: 'Keyboard', value: '**Left** / **Right** pick the side; **Up** / **Down** step chips; **C** clears; **R** doubles (`2×`); **Enter** bets (and advances solo to **Next hand**). On a 5 call: **D** draws, **S** stands.'},
              {label: 'Gamepad', value: 'D-pad or stick selects sides and dock buttons; **A** presses focused button; **X** clears (betting) or **Draw** (on 5 call); **Y** doubles (betting) or **Stand** (on 5 call); **Start** opens **Give up**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {kind: 'text', text: '**Play solo** plays **Chip Race** against the House in your browser with **0 to 3 NotSoBot seats** (**2** default) and no clock or game points:'},
            {kind: 'list', items: [
              '**Easy:** backs any spot including Tie with small bets (20) and flips a coin on 5.',
              '**Normal** (default): backs Bank with flat bets (40) and always draws on 5.',
              '**Hard:** backs Player to hold the call on 5, decides Draw or Stand from the visible cards, and sizes late bets to win the chip race.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Room settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Format', value: '**Chip Race** (default) or **Rotating Banker**.'},
              {label: 'Hands', value: '**10** (default), 15, or 20 hands.'},
              {label: 'Clock', value: '**Standard** (default: 15s to bet, 8s on 5) or **Relaxed** (2× longer), under **House rules**. Timing out bets the minimum on your last side, or draws on 5.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms and game points',
          blocks: [
            {kind: 'list', items: [
              'Rooms seat **1 to 6 players** in Chip Race or **2 to 6** in Rotating Banker; extra visitors watch live.',
              '[Game points](guide:game-points) follow finishing place at tables with **2 or more humans** (up to **12** for 1st, **3** for last). Matches under **3 hands**, fewer than 8 scored moves, 1-human rooms, and Play solo earn none.',
            ]},
          ],
        },
      ],
    },

    'andar-bahar': {
      title: 'Andar Bahar',
      summary: 'One card turns face up as the joker. Back Andar or Bahar, then cards deal alternately until its rank lands.',
      quick: [
        'Everyone starts with **1,000 table chips** (bet **10–500** in steps of 10). Chips stay at the table for that match only — never touching points or credits.',
        'A single card from a shuffled 52-card deck turns face up in the middle as the **joker** (only its rank matters).',
        'Back **Andar** or **Bahar**: a black joker (`♠`/`♣`) deals the first card to **Andar**, a red joker (`♥`/`♦`) to **Bahar**.',
        'Cards deal alternately one side at a time until a card of the joker’s rank lands — that side wins (**9:10** on the first-card side, **1:1** on the other).',
        'Play **Chip Race** (10, 15, or 20 hands vs the House, 1–6 seats) or **Rotating Banker** (2–6 seats), or **Play solo** with 0–3 NotSoBots.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a table',
          blocks: [
            {kind: 'text', text: 'Andar Bahar seats **1 to 6 players** in Chip Race, or **2 to 6** in Rotating Banker. Everyone starts with **1,000 table chips** and wagers **10–500** per hand in steps of 10. Table chips never carry over or touch game points or credits.'},
            {kind: 'steps', items: [
              'Open an Andar Bahar room with `/games play` (or on notsogames.com), or pick **Play solo** against the House with 0–3 NotSoBots.',
              'See the **joker** turned up in the centre (and which side has the **First card** tag), pick **Andar** or **Bahar**, and press **Bet**.',
              'Watch the cards alternate between Andar and Bahar until a matching rank lands.',
            ]},
          ],
        },
        {
          id: 'bets',
          title: 'First card and payouts',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Black joker (♠ / ♣)', value: 'The first card goes to **Andar**.'},
              {label: 'Red joker (♥ / ♦)', value: 'The first card goes to **Bahar**.'},
              {label: 'First-card side', value: 'Wins slightly more often (~51.5%), so it pays **9:10** (rounded down to whole chips).'},
              {label: 'Other side', value: 'Pays **1:1** (even money).'},
            ]},
          ],
        },
        {
          id: 'dealing',
          title: 'The deal',
          blocks: [
            {kind: 'text', text: 'From a freshly shuffled **52-card deck**, the top card is placed in the centre as the joker. Once all bets are in, cards are dealt one at a time starting on the **First card** side and alternating left and right until a card with the **same rank** as the joker is dealt. Suits don’t matter; whichever side receives that matching card wins immediately.'},
          ],
        },
        {
          id: 'formats',
          title: 'Chip Race and Rotating Banker',
          blocks: [
            {kind: 'list', items: [
              '**Chip Race** (default, 1–6 seats): everyone backs a side against the **House** over **10**, **15**, or **20** hands; most chips wins.',
              '**Rotating Banker** (2–6 seats): the bank rotates one seat clockwise each hand. The banker doesn’t bet and pays or collects against their stack (table bets cap to what the bank can cover, and payouts scale proportionally if short).',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Touch / mouse', value: 'Pick **Andar** or **Bahar**, tap chips (`+10`, `+50`, `+100`, `+500`), **Clear**, **2×**, and **Bet**.'},
              {label: 'Keyboard', value: '**Left** / **Right** pick **Andar** or **Bahar**; **Up** / **Down** step chips; **C** clears; **R** doubles (`2×`); **Enter** bets (and advances solo to **Next hand**).'},
              {label: 'Gamepad', value: 'D-pad or stick picks sides and dock buttons; **A** presses focused button; **X** clears; **Y** doubles; **Start** opens **Give up**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Play solo',
          blocks: [
            {kind: 'text', text: '**Play solo** plays **Chip Race** against the House in your browser with **0 to 3 NotSoBot seats** (**2** default) and no clock or game points:'},
            {kind: 'list', items: [
              '**Easy:** backs either side with small bets (20).',
              '**Normal** (default): backs the side dealt first with flat bets (30).',
              '**Hard:** backs the side dealt first and sizes late bets to win the chip race.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Room settings',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Format', value: '**Chip Race** (default) or **Rotating Banker**.'},
              {label: 'Hands', value: '**10** (default), 15, or 20 hands.'},
              {label: 'Clock', value: '**Standard** (default: 15s to bet) or **Relaxed** (30s to bet), under **House rules**. Timing out bets the minimum on your last side.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms and game points',
          blocks: [
            {kind: 'list', items: [
              'Rooms seat **1 to 6 players** in Chip Race or **2 to 6** in Rotating Banker; extra visitors watch live.',
              '[Game points](guide:game-points) follow finishing place at tables with **2 or more humans** (up to **12** for 1st, **3** for last). Matches under **3 hands**, fewer than 8 scored moves, 1-human rooms, and Play solo earn none.',
            ]},
          ],
        },
      ],
    },

    'letter-heap': {
      title: 'Letter Heap',
      summary: 'Race to build your own crossword grid from a shared heap of tiles. Use every tile to Draw, and be the first valid Out when the heap runs low.',
      quick: [
        'Everyone starts with the same count of tiles (**12**, **16**, or **20**) and builds their own private **31×31** crossword.',
        'Every horizontal or vertical line of **2 or more letters** must be a valid English word, with all tiles joined into one connected piece.',
        'When every tile is placed, press **Draw** so everyone in the round takes one more tile from the heap. Stuck? **Trade** 1 tile back for 3.',
        'Once the heap holds fewer tiles than active players, **Draw** becomes **Out** — the first valid grid wins the round. Wrong calls rest the button for **5 seconds**.',
        'Rivals see only how many tiles you have left and a letterless silhouette of your grid.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a game',
          blocks: [
            {kind: 'text', text: 'Letter Heap is a word race for **2 to 8 players** in NotSoBot’s Discord Activity and on notsogames.com (no NotSoBot seats), plus a solo timed run.'},
            {kind: 'steps', items: [
              'Open **Letter Heap** and join a room, or create one and invite others.',
              'The host picks starting tiles, rounds, letter mode, and word marks, then presses **Start game**.',
              'A 3-second countdown runs before the first tiles appear (solo runs start right away).',
            ]},
            {kind: 'text', text: 'Words are English for now, whatever language you use the Activity in.'},
          ],
        },
        {
          id: 'playing',
          title: 'Building your grid',
          blocks: [
            {kind: 'text', text: 'Each player builds on a private **31×31** field. Your grid is auto-saved as you go and kept locally between saves if you reload.'},
            {kind: 'list', items: [
              '**One connected piece:** every tile you hold must sit on the grid, touching side-by-side (not diagonally) with no loose single tiles and no split islands.',
              '**Valid words:** every horizontal or vertical run of **2 or more letters** must be in the English word list.',
              '**Blank tiles (`?`):** about 2 per 100 tiles are blanks. A blank can be played as any letter `A–Z`.',
              '**Word marks:** with **Word marks** on (the default), any run that isn’t a word shows a wavy underline as you build. With it off, you get no live hints until a wrong call.',
            ]},
            {kind: 'tip', text: 'The rivals strip shows each opponent’s face, how many tiles are still off their grid, and a letterless silhouette of their layout — never their letters.'},
          ],
        },
        {
          id: 'draw-and-out',
          title: 'Draw, Out and wrong calls',
          blocks: [
            {kind: 'text', text: 'The heap starts with **12 tiles per player** beyond the starting deal.'},
            {kind: 'facts', items: [
              {label: 'Draw', value: 'Place every tile from your ledge into one valid connected crossword, then press **Draw**. Everyone still in the round receives one new tile.'},
              {label: 'Out', value: 'When the heap has fewer tiles than active players, **Draw** turns into **Out**. The first player to call **Out** with a valid grid wins the round immediately.'},
              {label: 'Wrong call (5 s rest)', value: 'Calling **Draw** or **Out** with a loose tile, split pieces, or an invalid word puts a **5-second rest** on your Draw/Out button and tells rivals you made a wrong call. Calling while tiles remain on your ledge warns you locally with no rest.'},
              {label: 'Round timer', value: 'Each round has a **15-minute** cap. If time runs out before anyone goes Out, nobody wins the round.'},
            ]},
          ],
        },
        {
          id: 'trading',
          title: 'Trading tiles',
          blocks: [
            {kind: 'text', text: 'Stuck with an awkward letter? Press **Trade**, then tap any tile on your ledge or grid (or select a tile first and press **Trade**) to return **1 tile** and draw **3 new tiles**.'},
            {kind: 'list', items: [
              '**Anytime in the round:** you can Trade even during a 5-second rest after a wrong call.',
              '**3-tile minimum:** Trade stays open as long as at least **3 tiles** remain in the trade pile (in **Same** mode) or the heap (in **Mixed** mode).',
              '**Same vs Mixed:** in **Same**, trades use a separate shuffled trade pile so the shared draw sequence stays untouched (though your hand drifts from others once you trade). In **Mixed**, trades pull from and return into the main heap.',
            ]},
          ],
        },
        {
          id: 'scoring',
          title: 'Scoring, reveal and achievements',
          blocks: [
            {kind: 'text', text: 'At the end of a round, everyone’s grid is revealed side by side for **12 seconds** (the host can press **Next round** or **Final results** sooner). The reveal highlights the winner’s Out time, each player’s longest word, and **Only you** words that nobody else in the round built.'},
            {kind: 'facts', items: [
              {label: '1st (Out)', value: '**125** points'},
              {label: '2nd–8th place', value: '**60**, **40**, **30**, **20**, **15**, **10**, **5** points (ranked by fewest tiles left off the grid; ties share a place; players who left score **0**)'},
              {label: 'Game points', value: 'In rounds with 2 or more signed-in players from round 1 (not paused, not solo), your total score divided by **15** rounded up (`ceil(score / 15)`) goes to your [game points](guide:game-points), up to 300 a day.'},
            ]},
            {kind: 'list', items: [
              '**Out of the Heap:** call your first Out.',
              '**Clean Call:** go Out in a round without making a wrong call.',
              '**Eight and Up:** end a round with a word of 8 or more letters on your grid.',
              '**Best of Eight:** win a round with 8 players in it.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes these, before a game starts or between games.'},
            {kind: 'facts', items: [
              {label: 'Tiles to start', value: '**12**, **16** (default), or **20** tiles dealt to each player.'},
              {label: 'Rounds', value: '**1**, **3** (default), or **5** rounds. Round scores add up across the match.'},
              {label: 'Letters', value: '**Same** (default): everyone gets the same starting letters and draws the same next tile. **Mixed**: everyone draws different tiles from one shared heap.'},
              {label: 'Word marks', value: '**On** (default): wavy underline under non-words as you build. **Off**: no live word marks.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Playing solo (timed run)',
          blocks: [
            {kind: 'text', text: 'Press **Play solo** in the lobby’s How to play card to start a **1-round timed run** for yourself using the room’s **Tiles to start**, **Letters**, and **Word marks** settings.'},
            {kind: 'list', items: [
              'There is no countdown and no rivals strip — a live timer tracks how fast you go Out.',
              'Solo runs award **0 game points**, but your **Fastest Out** time and **Longest word** still count toward your personal stats (paused runs don’t count for Fastest Out).',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, watching and leaving',
          blocks: [
            {kind: 'text', text: 'Rooms share the usual controls (server or global, passwords, watch-only, invites, host and moderation). See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for the details.'},
            {kind: 'list', items: [
              'Watchers see everyone’s tile counts and grid silhouettes live, and full grids at the reveal.',
              'If a player disconnects for more than **15 seconds** or is removed mid-round, their tiles are returned to the trade pile (**Same**) or heap (**Mixed**) and they sit out until the next round.',
            ]},
          ],
        },
        {
          id: 'word-list',
          title: 'Word list and credits',
          blocks: [
            {kind: 'text', text: 'Letter Heap’s English word list (**2 to 15 letters**, `A–Z`) is built from the Public Domain **ENABLE** master word list (`WORD.LST`), compiled by **Alan Beale** and maintained by **M. Cooper**, combined with our common English word list.'},
            {kind: 'text', text: 'We also include a small set of expected short words (`ew`, `ok`, `qi`, `za`, `qis`, `zas`) and apply a blocklist to filter out slurs and offensive terms.'},
          ],
        },
        {
          id: 'keys',
          title: 'Controls, zoom and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Tap or drag', value: 'Tap a tile on your ledge then a square (or tap a placed tile to lift and move it, or tap back to the ledge). You can also **drag** tiles freely between the ledge and grid cells.'},
              {label: 'Zoom & Fit', value: 'Touch screens open zoomed in on the center cursor. Pinch to zoom, drag empty space to pan, tap **Whole board** to zoom out, or press **Fit** to frame all placed tiles.'},
              {label: 'Keyboard', value: 'Arrow keys move the cursor; type `A–Z` to place matching tiles from your ledge; **Space** flips across/down; `?` arms a blank tile (or pick from the popup); **Backspace** takes back the last tile; **Esc** drops a picked tile or recalls all tiles; **Enter** calls **Draw** / **Out**.'},
              {label: 'Gamepad', value: 'D-pad / left stick moves the cursor; **A** opens/steps your ledge and places; **X** flips direction; **B** drops or takes back the last tile; **Y** shuffles your ledge; **RB / R1** calls **Draw** / **Out**.'},
            ]},
          ],
        },
      ],
    },

    'crossings': {
      title: 'Crossings',
      summary: 'Take turns placing letter tiles on one shared crossword board. Hit bonus squares, use all 7 tiles for +40, and finish with the highest score.',
      quick: [
        'For **2 to 4 players** (or bots) on a shared **11×11** (**60 tiles**) or **15×15** (**100 tiles**) board.',
        'On your turn, place **1 to 7 tiles** in one row or column touching existing tiles (the first play covers the **centre diamond**). Every line of **2+ letters** formed must be a valid English word.',
        'Bonus squares (**Letter x2/x3**, **Word x2/x3**) only count on the turn you cover them. Playing all **7 tiles** in one turn adds **+40 points**.',
        'Stuck? **Swap** 1–7 tiles while **7+ tiles** remain in the bag, or **Pass**.',
        'When the bag empties and someone plays their last tile, they gain everyone else’s leftover tile points; highest score wins.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [
            {kind: 'text', text: 'Crossings seats **2 to 4 players** on one shared board in NotSoBot’s Discord Activity and on notsogames.com.'},
            {kind: 'steps', items: [
              'Open **Crossings** and join a room, or press **Play solo** in the lobby to play offline against NotSoBot.',
              'In a room, the host can tap free seats to add **NotSoBot** (**Easy** or **Normal**) or invite friends, adjust settings, and press **Start game**.',
              'Watchers can also take over a NotSoBot seat mid-match (that seat plays casually for 0 game points and no W/L record).',
            ]},
            {kind: 'text', text: 'Words are English for now, whatever language you play in.'},
          ],
        },
        {
          id: 'playing',
          title: 'Placing tiles and Strict mode',
          blocks: [
            {kind: 'list', items: [
              '**One line, connected:** lay **1 to 7 tiles** from your rack in a single row or column with no empty gaps between them (tiles already on the board bridge gaps). The first play must cover the **centre diamond** and be at least 2 letters; every later play must connect orthogonally to a tile on the board.',
              '**Live preview:** as you place tiles, the status bar previews every word formed, its score, any **+40** seven-tile bonus, and the total. You can even lay tiles ahead during someone else’s turn (if they take one of your cells, your tile returns to your rack).',
              '**Strict off (default):** non-words show a wavy underline in the preview, and submitting an invalid word returns your tiles with no penalty so you can try again.',
              '**Strict on (House rule):** the preview hides word-list validity; submitting a play with an invalid word **loses your turn** (recorded as a strike).',
            ]},
          ],
        },
        {
          id: 'tiles-and-bonuses',
          title: 'Tile values and bonus squares',
          blocks: [
            {kind: 'text', text: 'Each board uses a seeded bag with **60 tiles** (1 blank) on **11×11** or **100 tiles** (2 blanks) on **15×15**. Blank tiles (`?`) play as any letter `A–Z` and are worth **0 points** everywhere.'},
            {kind: 'facts', items: [
              {label: '1 point', value: '`A`, `E`, `I`, `N`, `R`, `S`, `T`'},
              {label: '2 points', value: '`C`, `D`, `L`, `O`, `U`'},
              {label: '3 points', value: '`G`, `H`, `M`, `P`'},
              {label: '4 points', value: '`B`, `F`, `Y`'},
              {label: '5 points', value: '`K`, `V`, `W`'},
              {label: '7 / 9 / 10 points', value: '`Z` (7), `X` (9), `J` & `Q` (10)'},
            ]},
            {kind: 'text', text: 'Bonus squares apply **only on the turn you cover them** with a new tile (for every word formed through that square; multiple word bonuses multiply together). The **centre diamond** is a plain start square with no multiplier.'},
            {kind: 'facts', items: [
              {label: 'Letter x2 (1 dot)', value: 'Doubles that tile’s value.'},
              {label: 'Letter x3 (3 dots)', value: 'Triples that tile’s value.'},
              {label: 'Word x2 (1 ring)', value: 'Doubles the entire word’s score.'},
              {label: 'Word x3 (2 rings)', value: 'Triples the entire word’s score.'},
              {label: 'Fresh vs House layout', value: '**Fresh** (default) generates a new symmetrical bonus layout each match (`11×11`: 4 Word x3, 8 Word x2, 8 Letter x3, 12 Letter x2; `15×15`: 8 Word x3, 12 Word x2, 12 Letter x3, 20 Letter x2). **House** uses the same fixed layout every match.'},
            ]},
          ],
        },
        {
          id: 'scoring',
          title: 'Scoring and ending the match',
          blocks: [
            {kind: 'text', text: 'Each word you create or extend scores the sum of its tiles (including any letter/word multipliers on newly covered squares), plus **+40 points** if you place all **7 tiles** in one turn. After playing, your rack refills back to 7 while tiles remain in the bag.'},
            {kind: 'list', items: [
              '**Going Out:** when the bag is empty and a player places their last tile, the match ends immediately. That player **gains** the total point value of all tiles left on every other active player’s rack, and each opponent **loses** the value of their own remaining tiles.',
              '**Stalled match:** if scoreless turns in a row (passes, timeouts, and Strict strikes) reach **2 × active seats** (two full rounds with no play or swap), the match ends and every active player **loses** the value of the tiles left on their rack.',
              '**Match cap:** matches have a **60-minute** limit; reaching it ends the match on current scores.',
            ]},
            {kind: 'text', text: 'Highest final score wins (ties share first place). In a **Play again** rematch, the last-place player moves first.'},
          ],
        },
        {
          id: 'swapping-and-passing',
          title: 'Swapping and passing',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Swap', value: 'Choose **1 to 7 tiles** from your rack to return to the bag and draw as many back, ending your turn. Available only while the bag holds **7 or more tiles**. Swaps reset the scoreless-turn stall counter.'},
              {label: 'Pass', value: 'Score 0 and keep your rack. The dialog warns how close the table is to the **2 × active seats** consecutive scoreless-turn limit.'},
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'The turn clock',
          blocks: [
            {kind: 'text', text: 'Each turn has a clock (**2 minutes** by default). Running out of time automatically **passes** your turn. Running out **twice in a row** forfeits your seat.'},
            {kind: 'list', items: [
              'In a **2-player** match, forfeiting (timeout, leaving >15 s, or giving up) ends the match right away.',
              'In a **3- or 4-player** match, the forfeited player’s tiles go back into the bag and the remaining players continue.',
              'Global rooms always play with a clock: setting **None** runs at **1 minute** per turn instead. Disconnecting briefly pauses your turn clock (up to 30 s per turn / 60 s per match, with a 15 s leave grace).',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Settings',
          blocks: [
            {kind: 'text', text: 'Only the host changes room settings before a match starts or after one ends.'},
            {kind: 'facts', items: [
              {label: 'Board', value: '**11 × 11** (default, ~60 tiles) or **15 × 15** (~100 tiles).'},
              {label: 'Bonus squares', value: '**Fresh** (default, newly generated each match) or **House** (fixed layout).'},
              {label: 'Turn clock', value: '**None**, **1 min**, **2 min** (default), **3 min**, or **5 min** (global rooms enforce at least 1 min).'},
              {label: 'Strict (House rules)', value: '**Off** (default) or **On** (invalid words lose your turn).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Playing solo vs NotSoBot',
          blocks: [
            {kind: 'text', text: 'Press **Play solo** in the lobby to play offline in your browser against **1, 2, or 3 NotSoBot** opponents with no turn clock and no game points.'},
            {kind: 'facts', items: [
              {label: 'Easy', value: 'Plays common words (plus 2-letter words) at 75%–90% of the top available score.'},
              {label: 'Normal (default)', value: 'Plays the highest-scoring common or 2-letter word.'},
              {label: 'Hard (solo only)', value: 'Knows the full word list and balances rack leave (keeping blanks and `S` tiles, avoiding lone `Q`s, duplicates, and vowel/consonant imbalance).'},
            ]},
            {kind: 'text', text: 'Unfinished solo matches save locally after every move — reopening **Play solo** with the same settings offers **Continue** or **New match**. Your solo record is tracked per board size and bot difficulty.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, points and achievements',
          blocks: [
            {kind: 'text', text: 'Rooms work like other table games (server or global, passwords, watch-only, invites, host and moderation). See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for the details.'},
            {kind: 'facts', items: [
              {label: 'Game points', value: '1st place adds **12** to your [game points](guide:game-points), last **3**, and places between scale linearly (**6** for a tie). Requires at least **2 human players** and **6+ plays** in the match; matches against bots only, with guests, or decided by removal award **0**. Daily cap: 300/day.'},
              {label: 'Achievements', value: '**First Crossing** (win a scored 6+ play match vs another player), **All Seven** (play all 7 tiles in one turn), **Fifty in One** (50+ points in one play), **Four-Way Crossing** (win a scored 4-human match).'},
            ]},
          ],
        },
        {
          id: 'word-list',
          title: 'Word list and credits',
          blocks: [
            {kind: 'text', text: 'Crossings’ English word list (**2 to 15 letters**, `A–Z`) is built from the Public Domain **ENABLE** master word list (`WORD.LST`), compiled by **Alan Beale** and maintained by **M. Cooper**, combined with our common English word list.'},
            {kind: 'text', text: 'We also include a small set of expected short words (`ew`, `ok`, `qi`, `za`, `qis`, `zas`) and apply a blocklist to filter out slurs and offensive terms.'},
          ],
        },
        {
          id: 'keys',
          title: 'Controls, zoom and gamepad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Tap or drag', value: 'Tap a tile on your rack then a square (tap a placed tile to return it), or **drag** tiles between rack and board. Use **Shuffle** to mix your rack, or **Recall** to pull all laid tiles back.'},
              {label: 'Zoom', value: 'On phones, the first tap zooms in on that spot. Pinch to zoom, drag empty space to pan, or tap **Whole board** to zoom out (it also zooms out automatically after your play).'},
              {label: 'Keyboard', value: 'Arrow keys move the cursor; type `A–Z` to place matching tiles; **Space** flips across/down; `?` arms a blank tile; **Backspace** takes back the last tile; **Esc** drops a pick or recalls all laid tiles; **Enter** plays.'},
              {label: 'Gamepad', value: 'D-pad / left stick moves the cursor; **A** opens/steps your rack and places; **X** flips direction; **B** drops or takes back the last tile; **Y** shuffles your rack; **RB / R1** submits **Play**; **Start** opens **Give up**.'},
            ]},
          ],
        },
      ],
    },

    'media-editor': {
      title: 'Studio Editor',
      summary: 'Edit pictures, GIFs, videos and sounds right in Discord, on your own or together in a room.',
      quick: [
        'Open it with `/editor`, with **Edit Media** or **Edit Avatar**, or from Mess Around in Discord’s app launcher.',
        'Pick **Just me** to edit alone, or **Everyone** or **Password** to start a room.',
        'Up to 10 people edit a room together and see each other’s cursors.',
        'A step someone is adjusting is theirs until they let go.',
        'Render full quality when you’re done, then post it in the channel.',
        'Save your effects as a template, or try one from the Template Hub.',
      ],
      sections: [
        {
          id: 'opening',
          title: 'Opening the editor',
          blocks: [
            {kind: 'list', items: [
              '`/editor` opens it in the channel. Attach a file or a link and it opens on that media. Without one, it opens on the editor’s rooms.',
              '**Edit Media** on a message (in its Apps menu) opens the editor on that message’s picture, GIF, video or sound. **Edit Avatar** on a person does the same with their avatar.',
              'Press **Mess Around** on NotSoBot in Discord’s app launcher, then pick **Edit media**.',
              '`/editor template:` with a template’s link or code opens with that template ready to go.',
            ]},
            {kind: 'text', text: 'NotSoBot usually posts a message in the channel too, with a **Join** button, so others can come edit with you.'},
            {kind: 'tip', text: 'The editor is on the web too, at [notsostudio.com/editor](https://notsostudio.com/editor). Templates work in both.'},
          ],
        },
        {
          id: 'start-screen',
          title: 'The start screen',
          blocks: [
            {kind: 'text', text: 'From Mess Around, the Activity first asks what you want to do: **Edit media** or **Games**. Each one shows how many people are editing or how many games are being played right now, and you can switch any time. If people are in an editor lobby or a game room, **Jump in with someone** lists them with a **Join** button that takes you straight to their room. If you pressed **Join** on someone\'s Mess Around message, that person is listed first.'},
            {kind: 'text', text: 'To start an edit, pick a file (upload it, drop it in or paste a link), one of your recent edits, or start from **Or make one**: a blank canvas, a QR code or one of the bot’s text templates. Images, GIFs, videos and audio up to 10 minutes long all work.'},
          ],
        },
        {
          id: 'who',
          title: 'Just me, Everyone or Password',
          blocks: [
            {kind: 'text', text: 'Before you start, pick who the edit is for:'},
            {kind: 'facts', items: [
              {label: 'Just me', value: 'Your own edit. Nobody else in the Activity sees it.'},
              {label: 'Everyone', value: 'A new room anyone in the Activity can join, up to 10 people at a time.'},
              {label: 'Password', value: 'A new room only people with the password can join. It needs at least 4 characters.'},
            ]},
            {kind: 'text', text: 'A room can have a name, and can be watch-only. In a server, every channel’s Activity shares the same rooms. A room stays until it’s closed or goes a week without edits.'},
            {kind: 'tip', text: '**Fork** copies the media and its effects, as they are now, into a new room or your own edit. Nothing changes in the original.'},
          ],
        },
        {
          id: 'together',
          title: 'Editing together',
          blocks: [
            {kind: 'list', items: [
              'Up to 10 people can be in a room at once, watchers included.',
              'Everyone sees every change live, on the same preview.',
              '**Live cursors:** colored arrows with names show where others are pointing, on the preview, on effect tiles and on steps.',
              '**Step locks:** while someone adjusts a step, it’s theirs until they let go, and others see who’s adjusting it.',
              'A render pauses editing for everyone until it’s done.',
              'The header shows who’s in the room. Tap it for the full list.',
            ]},
            {kind: 'text', text: 'The room list lets you search rooms, people or effects, and filter by visibility, media type, rooms with space or your own.'},
          ],
        },
        {
          id: 'watch-only',
          title: 'Watch-only rooms',
          blocks: [
            {kind: 'text', text: 'In a watch-only room, only the creator changes things. Everyone else watches live, and can **Fork** their own copy to edit. Pick it when making a room, or turn it on or off in **Room settings**.'},
            {kind: 'text', text: 'Watchers can still render, copy the MediaScript and save a template.'},
          ],
        },
        {
          id: 'managing',
          title: 'Managing a room',
          blocks: [
            {kind: 'list', items: [
              'The creator can rename the room, change its password and turn watch-only on or off in **Room settings**. People already in stay in.',
              'The creator and the server’s moderators can remove people, and close or delete the room.',
              '**Close** sends everyone back to the room list and nobody can join again, but the creator keeps the edit. **Delete** removes the edit for everyone.',
              'Someone removed from a room can’t join it again.',
            ]},
          ],
        },
        {
          id: 'invites',
          title: 'Invites',
          blocks: [
            {kind: 'text', text: 'In a room, press **Invite**. **Share link** sends it through Discord, and **Post in this channel** posts it with a Join button. It opens the Activity straight into the room.'},
            {kind: 'list', items: [
              'It gets people into a password room without the password.',
              'People removed from the room stay out.',
              'It lasts 24 hours.',
            ]},
          ],
        },
        {
          id: 'templates',
          title: 'Templates',
          blocks: [
            {kind: 'list', items: [
              '**Save as template** saves your effects, never your media, as a link anyone can use on their own file. Add a password to keep it to people who know it.',
              '**Ask people for…** picks settings people fill in when they use it, like their own caption.',
              '**Templates** in the header loads one of yours onto the media you have open. Undo brings back what you had.',
              '**Share in chat** posts a card with the template’s effects, an example and a button to try it.',
              'The **Template Hub** has templates people published. Open **Browse templates** on the start screen, or [notsostudio.com/editor/hub](https://notsostudio.com/editor/hub). **Try it** starts an edit with one.',
              'To publish one of yours, press **Publish** in your template list. Its text, drawings and a sample render are checked first. Templates with a password can’t be published.',
            ]},
          ],
        },
        {
          id: 'posting',
          title: 'Rendering and posting',
          blocks: [
            {kind: 'steps', items: [
              'Press **Render full quality**. It runs on the original file. Pick a format, or leave it on Automatic.',
              'When it’s ready, **Share to channel** posts it with who made it, its effects and a button to edit it.',
              'Where NotSoBot can’t post (like a DM, or a channel you can’t send files in), Discord’s own share opens instead.',
            ]},
            {kind: 'tip', text: '**MediaScript** in the header copies your effects as a tag, or as lines for a script of your own.'},
          ],
        },
        {
          id: 'premium',
          title: 'What Premium changes',
          blocks: [
            {kind: 'text', text: 'Editing, rooms, invites and templates are free. [Premium](/premium) raises a few limits:'},
            {kind: 'facts', items: [
              {label: 'Render length', value: 'Up to 1,080 frames on Free, 2,160 with Premium.'},
              {label: 'Server Premium', value: 'Renders in a server’s rooms use the server’s Premium too.'},
              {label: 'Saved templates', value: '15 on Free, 200 with Premium.'},
              {label: 'On the hub', value: '5 published at once on Free, 50 with Premium.'},
            ]},
          ],
        },
      ],
    },
  },

  upcoming: {},
};
