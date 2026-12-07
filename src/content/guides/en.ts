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
            {kind: 'text', text: 'On your turn, tap anywhere in a column (or click it) and your disc falls to the lowest empty well in it. With a mouse, your disc waits above the column you point at. On a keyboard, **Tab** moves between columns and **Enter** drops.'},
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
      ],
    },
    'clear-ground': {
      title: 'Minesweeper',
      summary: 'Dig a field without hitting a mine. Every board is solvable by logic alone. Race friends, or play the Daily.',
      quick: [
        'A number says how many mines touch that cell, counting all eight cells around it. Dig every cell without a mine to clear the field.',
        'Tap to dig. Hold, right-click or switch to **Flag** to put a flag on a cell you’ve worked out is a mine.',
        'Tap a number whose flags are all in place to dig every other cell around it at once.',
        'In a race everyone digs a board of the same size, laid around their own first dig. A mine costs 10 seconds and you keep going. The fastest clear wins.',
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
            {kind: 'tip', text: 'Your first dig always opens up ground, in solo and in race rooms: your board is laid out around it.'},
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
            {kind: 'text', text: 'In a race room, everyone starts at the same moment on a board of the same size and mine count. Nothing is dug for you: your board is laid out around your first dig, so it always opens up ground and clears by logic from there. Each player digs their own board; you see how far along the others are, never their board.'},
            {kind: 'list', items: [
              'Hitting a mine adds **10 seconds** to your time and shows the mine. You keep digging.',
              'A board ends when everyone has cleared it or its time runs out: 2 minutes for Small, 5 for Medium and Tall, 10 for Large.',
              'Places go by time with the penalties in. Players who didn’t finish are placed by how much they dug.',
              'After each board, the reveal shows where every mine on your board was.',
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
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms, NotSoBot and points',
          blocks: [
            {kind: 'text', text: 'Rooms work the same as Flag Guesser’s: this server’s or global ones, a password or watch-only, the host and the creator, removing people and invites. See [Flag Guesser’s rooms](guide:flag-guesser#rooms) for the details.'},
            {kind: 'list', items: [
              'The host can add up to three NotSoBots (**Easy** or **Normal**) to race. Each digs its own board at a steady pace, and Easy hits a mine now and then. NotSoBots never score.',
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
            {kind: 'text', text: 'Switch between **Flick** and **Aim** anytime with the control under the board or in **Settings**. On a keyboard, arrow keys nudge aim and holding **Space** steadies and releases the dart.'},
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
            {kind: 'text', text: 'On a keyboard, `←` / `→` shift your lane position, `↑` / `↓` adjust angle or press **Space** to release. Switch between **Sling** and **Flick** anytime below the board or in Settings.'},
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
            {kind: 'text', text: 'The room’s **Aim guide** setting picks how much help everyone gets while aiming. It only ever shows what the cue ball hits first, never the whole shot.'},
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
              {label: 'Keys', value: '**1–9** pick tools in dock order, **B** brush, **S** scan, **R** reveal rest, **N** next ticket, **K** Kiosk (solo only). **WASD** or the arrow keys move the scratch cursor and **Space** scratches; a gamepad stick plus A or RT works too.'},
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
      ],
    },
    'squish-stack': {
      title: 'Squish Stack',
      summary: 'Fling and merge squishy pressurized gel blobs inside a glass pit — solo in Classic or Daily, or live against up to 8 players.',
      quick: [
        'Three **launch slots** hold upcoming gel blobs (`1`, `2`, `4`, `8`). Drag downward from a slot to stretch the brass sling and fling into the pit, or press **1–3** and **Space** on keyboard.',
        'Touching blobs of the **same tier** squish together and merge into the next power of two, freeing space and triggering chain reactions.',
        '**Bold Rule scoring:** newly dropped blobs wear hollow numerals and add `0` to your score until their first merge snaps them to bold solid ink.',
        'Choose between **Classic**, **Jolt** (charges an upward bounce pulse), and **Gravity Flip** (briefly flips gravity every 12 shots).',
        'Keep stacked gel below the red **danger line** — holding above it for 3 seconds overflows the pit.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Getting started',
          blocks: [
            {kind: 'text', text: 'Pick **Play solo** for endless **Classic** or today’s **Daily Challenge**, or host a room for up to 8 players in **Blitz**, **Survival**, or **Target Race**.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controls & three-slot rail',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Drag & release', value: 'Pull back from any active slot on the top brass rail to aim trajectory and launch speed.'},
              {label: 'Keyboard aim', value: 'Press **1**, **2**, or **3** to pick a slot, **Left/Right** or **Up/Down** arrows to steer and adjust power, and **Space** to release.'},
              {label: 'Three-slot choices', value: 'Each slot has its own short cooldown after launching, letting you pick whichever tier best fits the gap below.'},
            ]},
          ],
        },
        {
          id: 'scoring',
          title: 'Merging & the Bold Rule',
          blocks: [
            {kind: 'list', items: [
              '**Soft-body merges:** When two equal-tier blobs press together, they weld into the next tier (`1 → 2 → 4 → 8 → …`) and launch nearby neighbors.',
              '**Chain multiplier:** Rapid consecutive merges increment the active chain badge (`×2`, `×3`, …) and award chain bonus points.',
              '**Bold Rule:** Raw spawned blobs stay hollow-outlined (`0` points) until merged into solid bold ink, so dumping unmerged filler never pads a score.',
            ]},
          ],
        },
        {
          id: 'twists',
          title: 'Physics twists',
          blocks: [
            {kind: 'list', items: [
              '**Classic:** Steady downward gravity and clean soft-body packing.',
              '**Jolt:** Every merge charges the **Jolt** gauge; trigger it to pulse the pit floor upward and rescue stalled pairs.',
              '**Gravity Flip:** Every 12 shots a warning timer counts down, then briefly inverts gravity to lift heavy bottom blobs and spark cascades.',
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Solo & room modes',
          blocks: [
            {kind: 'list', items: [
              '**Classic (Solo):** Auto-saves mid-run locally and syncs personal bests per twist.',
              '**Daily Challenge (Solo):** Fixed UTC seeded bag with a spoiler-free share summary card.',
              '**Blitz / Survival / Target Race (1–8p):** Shared-seed multiplayer matches with live rival mini-pits.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Rooms & invites',
          blocks: [
            {kind: 'text', text: 'Squish Stack focuses on fast shared-seed races and personal bests with zero global Game Points wagering. Host a table and send a room invite straight from the lobby.'},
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

    'zen-fabric-lab': {
      title: 'Zen Fabric Lab',
      summary: 'Stretch, snag, pin, stitch, and tear six realistic woven textiles mounted on an architectural 3D studio loom.',
      quick: [
        'Pinch and pull anywhere on the 3D fabric drape to lift a smooth catenary cone and watch the Tension meter climb toward 100%.',
        'Release before 100% and the elastic fabric snaps smoothly back intact; pull past 100% to pop a curved tear with feathery vertical ladders.',
        'Drag the studio background to orbit gently around the loom, or scroll to zoom.',
        'Use **Snag** to seed a starter run, **Ripper** for oriented slits, **Pin** to lock folds in 3D, **Stitch** to baste tears with gold thread, and **Steam** (`6`) to relax plastic creases back into shape.',
        'Open **Tune** (`L`) to swap between mounts and dyes, cycle **Grip Radius** (`[` / `]` or `Shift + Scroll`), drop the interactive 3D **Brass Weight** (`W`), or inspect live grain load with **Stress Map** (`H`).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Opening the studio',
          blocks: [
            {kind: 'text', text: 'Zen Fabric Lab is a free-play 3D textile studio you open on your own with zero timers or point pressure.'},
            {kind: 'list', items: [
              '**On notsogames.com:** open **Zen Fabric Lab** from Games, or visit `notsogames.com/games/zen-fabric-lab`.',
              '**In the Activity:** pick **Zen Fabric Lab** from the **On your own** shelf on the Games tab.',
            ]},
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
      ],
    },

    'tide-clash': {
      title: 'Tide Clash',
      summary: '2–4 player descending abyssal arena battle: morph across asymmetric deep-sea species, deflect shots with Siphon Surge, slam rivals into trench walls, and swim into live Feeding Frenzy pods.',
      quick: [
        'Battle in **1v1 Dive**, **3–4p Frenzy**, **2v2 Pods**, or **Abyss Gauntlet** against bots or local friends.',
        'Trigger **Siphon Surge** (`Right-Click`, `Shift`, or `E`) to fire a directional hydro-jet shockcone that whips shots back, blasts foes into walls, and activates siphon organs.',
        'Between clashes, vents release **4 floating Bio-Specimens** right in the arena—trailing swimmers swim up and chomp the living organ to graft onto their critter.',
        'Every clash sinks deeper through four ocean zones until superheated **Trench Boil** plumes rise from the abyssal floor after 22 seconds.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a dive',
          blocks: [
            {kind: 'text', text: 'Tide Clash runs locally for 1–4 players (with up to 3 AI bots) and does not add to your [game points](guide:game-points). You spawn inside the playable **Sunlit Shallows** reef: swim into any **Species Alcove** to morph critter live, then hold in the central **Dive Trench Vortex** or click **Dive Trench**.'},
            {kind: 'list', items: [
              '**On notsogames.com:** open **Tide Clash** from **Owners only**, or go to `notsogames.com/games/tide-clash`.',
              '**In the Activity:** open **Games** and pick **Tide Clash** under **Owners only**.',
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
            {kind: 'text', text: 'Between clashes, the open feeding basin releases **4 floating Bio-Specimens** (`Jaws`, `Siphon`, `Shell`, `Nerve`), each paired with instant-read stat cards (`1–4` or click) and bioluminescent capsule plaques—including electric arcs, pilot remoras, ink clouds, urchin sea-mines, and siren lures. Trailing swimmers swim onto a pod (`Dash`/`Fire`), click its card, or press `1–4` to graft that organ onto their critter, or trigger the **Vent Valve** (`R` / shoot) to flush for fresh specimens. Open **Bio-Codex** or press `Tab` anytime to browse all 36 specimens and inspect live organ anatomy.'},
          ],
        },
        {
          id: 'arenas',
          title: 'Descending Trench & Thermal Boil',
          blocks: [
            {kind: 'text', text: 'Matches descend across 12 physics arenas spanning **Sunlit Shallows** living coral reefs, **Twilight Kelp** canopies, **Thermal Vents** pillow-basalt shelves, and **Hadal Abyss** leviathan ribs, featuring buoyant pearl clams, nautilus shells, vent geodes, driftwood balance beams, ship anchors, hydro geysers, clam crushers, coral columns, and Abyss Drop undertow. After 22 seconds, superheated **Trench Boil** vents surge up from the floor.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controls',
          blocks: [
            {kind: 'facts', items: [
              {label: 'KB + Mouse', value: '`WASD` 360° swim, `Space` Fin-Kick Dash, Mouse aim, `Left-Click` fire, `Right-Click / Shift / E` Siphon Surge.'},
              {label: 'Split KB (P2)', value: '`Arrows` 360° swim, `M` Fin-Kick Dash, `K` fire, `L` Siphon Surge.'},
              {label: 'Gamepads (1–4)', value: 'Left stick 360° swim, `A` Fin-Kick Dash, Right stick aim, `RT/X` fire, `LT/B` Siphon Surge.'},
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
            {kind: 'text', text: 'The player’s source, with every change we made to the emulators, is on [GitHub](https://github.com/NotSoBot/notsogames.retro).'},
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
      summary: 'A 5E-compatible tabletop: run a campaign table from your Discord server, bring a Character Vault hero, or drop into a solo Dungeon Delve. Prepare maps with the scanner and play together in co-op.',
      quick: [
        '**Solo Dungeon Delve** and the **GM Sandbox** are for this sitting only. A **campaign table** belongs to a Discord server and saves itself.',
        'Heroes come from your **Character Vault** on notsobot.com. Make a campaign in the hub or on the server\'s **Campaigns** page, then load its table.',
        'The GM works in **Play** (the live table) or **Edit Map** (walls, fog, lighting, importing maps). Press `E` to switch.',
        'In co-op the GM hosts a room and shares the invite link; players sit with a **Vault hero** from the Party tab.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting out',
          blocks: [
            {kind: 'text', text: 'The **Realm Hub** is where you begin. It lists the campaigns you play on your servers and the heroes in your Character Vault. Realm Table uses the 5E-compatible SRD 5.2 rules.'},
            {kind: 'facts', items: [
              {label: 'Solo Dungeon Delve', value: 'A four-stage dungeon run with a ready-made hero and no GM. Nothing is saved, so it is the quickest way to learn the controls.'},
              {label: 'GM Sandbox', value: 'An empty table you run yourself, with every GM tool. Nothing is saved either, so import a map and try things freely.'},
              {label: 'Campaign table', value: 'A table that belongs to a campaign on one of your Discord servers. Its GM loads it from the hub, and every change saves automatically a moment after you make it.'},
            ]},
            {kind: 'steps', items: [
              'Make a hero in the **Character Vault** on [notsobot.com](https://notsobot.com), or press **New Hero** in the hub.',
              'Make a campaign with **New Campaign** in the hub, or from the **Campaigns** page of your server\'s dashboard. Pick a starter and a server.',
              'Bring a hero to the campaign from its card, then the GM presses **Load Table**.',
            ]},
            {kind: 'tip', text: 'The **Start Here** card on the hub gives you three ways in: Play Solo Delve, Open a Campaign, or Import Your Own Map. You can dismiss it once you know your way around.'},
          ],
        },
        {
          id: 'playing',
          title: 'Playing a turn',
          blocks: [
            {kind: 'steps', items: [
              'Select your hero\'s token, or open the **Table** drawer\'s **Sheet** tab to see your abilities, spells and slots.',
              'Click a lit square to move. Your remaining movement shows in the dock.',
              'Click an enemy to attack with the weapon you picked, or choose a spell and click a target or a spot for an area. The hint line above the dock says what your next click will do.',
              'Use your **Action** and **Bonus** action once each per turn. **End Turn** passes to the next in initiative.',
            ]},
            {kind: 'list', items: [
              '**Advantage and disadvantage:** the **Std / Adv / Dis** switch in the dock sets how your next d20 roll is made. Pick **Adv** or **Dis** when the GM calls for it.',
              '**Cover:** hover a target to see if a wall or a creature gives it half or three-quarters cover, which raises its AC.',
              '**Rolls:** public rolls show to everyone, and the GM can roll blind. The **Log** tab keeps every roll and message.',
              '**Rest:** the dock has a **Short Rest** button for when the GM calls one.',
            ]},
            {kind: 'text', text: 'A GM runs monsters from the **GM** tab of the Table drawer, in Play as well as in Edit Map: **Spawn** tokens, roll a **Batch AoE** or a **Squad Attack**, **Pause Tokens**, switch **Side Phases**, or **Show Everyone** the map.'},
          ],
        },
        {
          id: 'editing',
          title: 'Editing the map',
          blocks: [
            {kind: 'text', text: 'Only the GM can switch from **Play** to **Edit Map**, with the switch in the top bar or the `E` key. The combat bar gives way to the **Map Prep dock**, and an **Editing Map** pill shows at the top. In a co-op room the players see that the GM is preparing the map, and the turn clock waits. Press **Done Editing** or `E` to go back.'},
            {kind: 'facts', items: [
              {label: 'Select', value: 'Click a token to move it. Nothing else on the map changes.'},
              {label: 'Walls & Doors', value: 'Click or drag along grid edges to add or remove walls, and click an edge again to make it a door. This paints on the flat 2D map, so the board switches to 2D while the tool is in hand.'},
              {label: 'Draw / Notes', value: 'Sketch and add labels. Choose whether the party or only you sees each mark.'},
              {label: 'Fog of War', value: 'Paint to reveal or hide squares, or reveal or reset the whole map.'},
              {label: 'Lighting & Theme', value: 'Pick Torchlit, Day, Dusk or Night, move the clock, or swap the ground for a themed map.'},
              {label: 'Preview as Player', value: 'See the table the way the players do. Hold `V` for a quick look.'},
              {label: 'Undo', value: '`Ctrl+Z` takes back your last map change.'},
            ]},
            {kind: 'list', items: [
              '**Freezing tokens:** **Pause Tokens** in the GM tab locks every token in place so nobody wanders off while you edit or explain.',
              '**View as Player:** in the ⋯ menu, to check what the party can and cannot see.',
              '**Saving:** a campaign table says **Changes save automatically**. Solo Delve and the sandbox say they are not saved.',
            ]},
            {kind: 'tip', text: '`Esc` drops the tool in your hand, and the arrow keys move between the dock\'s tools, so you can prepare a map without the mouse.'},
          ],
        },
        {
          id: 'scanning',
          title: 'Importing and scanning a map',
          blocks: [
            {kind: 'text', text: 'In Edit Map, press **Import / Scan Map**. The importer takes three steps: **Upload or pick** an image, **Check your map**, then **Place on table**.'},
            {kind: 'steps', items: [
              'Drop an image (PNG, JPG or WebP), paste an image link, or try the sample tavern. The free scan starts as soon as the image loads.',
              'Choose the **map type**. A **Playable grid map** gets squares, walls and doors for tokens and movement. A **Reference / world map** is a picture to look at and draw on, with no grid.',
              'Check that the squares line up with the picture. If the scan is a little off, use **Snap 1 Square** and drag from one corner of a printed square to the opposite corner, and the whole grid is re-measured from it.',
              'Name the map, choose whether to reveal all the fog, let players draw, or show everyone now, then place it.',
            ]},
            {kind: 'list', items: [
              '**Multi-floor sheets:** when a picture holds several floors, the importer finds them and shows a chip for each, plus **Whole sheet**. Pick one floor to import it by itself.',
              '**Grid warning:** if the grid looks like it counts half squares or merges two, the importer says so and offers the size it read.',
              '**Smart Scan (beta):** for beta testers, it reads room names, landmarks and off-limits areas, and can place labels on the map and mark zones for the GM only.',
            ]},
            {kind: 'tip', text: 'Clean maps with clear grid lines scan best. A photo or a map with no grid works too: choose Reference map, or use Snap 1 Square on a printed square.'},
          ],
        },
        {
          id: 'coop',
          title: 'Playing together',
          blocks: [
            {kind: 'text', text: 'Press **Co-op** in the top bar (or **Host Co-op Room** when you start a table) to open a room, and send the **Invite** link to your party. Players join from the link, or from the room list in the same panel.'},
            {kind: 'steps', items: [
              'The host opens a table and chooses **Host Co-op Room** (or **Host Co-op Delve** for a delve).',
              'Press **Invite** in the room and share the link.',
              'Each player opens the **Table** drawer, goes to the **Party** tab, and picks one of their Vault heroes under **Play a Vault Hero**, then presses **Seat**. The table builds the seat from the hero\'s real sheet.',
              'The GM presses **Start Table**. The top bar shows how many are seated.',
            ]},
            {kind: 'facts', items: [
              {label: 'Drawing', value: 'The GM chooses whether players can draw on the map. Players\' marks go to the party, and the GM can also draw marks only they see.'},
              {label: 'Map edits', value: 'Only the GM edits the map, walls and fog. Players see a small notice while the GM is in Edit Map.'},
              {label: 'Rolls and log', value: 'Everyone sees public rolls in the **Log**. Whispers go to the GM only.'},
            ]},
            {kind: 'tip', text: 'A room table is for this sitting. To keep a table between sessions, run it as a campaign table from the hub, which saves for you.'},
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
      ],
    },

    'president': {
      title: 'President',
      summary: 'Shed your hand in sets of one rank that climb. First out is president next hand; last out is the intern.',
      quick: [
        'The 3 of clubs leads the first hand: play a single, a pair, three or four of one rank.',
        'Follow with the same number of cards of a higher rank, or pass. A pass lasts until the trick ends.',
        'When everyone else passes, the cards clear and the last player leads anything.',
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
          blocks: [{kind: 'steps', items: ['Select the cards you want in your hand (tap or drag across), then press Play.', 'Beat the table with as many cards of a higher rank, or pass.', 'A trick ends when everyone still holding cards has passed. Its last player leads the next one; if they just went out, the next seat with cards leads.']}],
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
          blocks: [{kind: 'facts', items: [{label: 'Hands', value: '3, 5 (default) or 7'}, {label: 'Turn clock', value: '30s default, 15s, 60s, or off in server rooms. A turn that runs out passes, or leads your lowest card'}, {label: 'Revolution', value: 'Off by default'}]}],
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
          blocks: [{kind: 'steps', items: ['Lead a single, a pair, three of a kind or a five-card hand.', 'Follow with the same kind and number of cards that beats it, or pass. A pass lasts until the trick ends.', 'When everyone else passes, the last player leads anything.']}],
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
          blocks: [{kind: 'facts', items: [{label: 'Hands', value: '1 (default), 3 or 5'}, {label: 'Turn clock', value: '30s default, 15s, 60s, or off in server rooms. A turn that runs out passes, or leads your lowest card'}]}],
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
            {kind: 'facts', items: [{label: 'Klondike', value: 'Seven columns, a stock to draw from. Draw 1 or Draw 3'}, {label: 'Spider', value: 'Two decks, ten columns, eight runs to complete. 1 or 2 suits'}, {label: 'FreeCell', value: 'Every card open from the start, with 4, 3 or 2 free cells'}]},
            {kind: 'text', text: 'Klondike and Spider deals come in three bands: **Calm**, **Normal** and **Tricky**. Every one can be won; the band says how often a player who cannot see the face-down cards still wins it. Where a setting\'s deals do not spread over the bands, it has one pool instead.'},
          ],
        },
        {
          id: 'klondike',
          title: 'Klondike',
          blocks: [{kind: 'list', items: ['Build columns down in alternating colours: a red 6 on a black 7.', 'Any open run in order moves together. A face-down card left on top turns over by itself.', 'Only a king, or a run headed by a king, goes into an empty column.', 'Tap the stock to turn 1 or 3 cards onto the waste. Only the top of the waste plays. An empty stock turns the waste back over, as often as you like.', 'Build the four foundations up by suit, ace to king. A foundation\'s top card may come back down.']}],
        },
        {
          id: 'spider',
          title: 'Spider',
          blocks: [{kind: 'list', items: ['Any card goes on a card one rank higher, whatever its suit.', 'Only a run of one suit, in order, moves together. An empty column takes any card or run.', 'Tap the stock to deal one card onto every column. You can\'t deal while a column is empty.', 'A full king-to-ace run of one suit leaves the table by itself. Complete all eight to win.']}],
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
          blocks: [{kind: 'text', text: 'The host picks the rule set in the lobby: Gin for two, Rummy 500 for two to four, Indian Rummy for two to six. Start fills empty seats with NotSoBots. Everyone is dealt a hand, one card goes face up to start the pile, and the rest is the stock.'}],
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
      summary: 'The Spanish rummy with forty cards. Close with few points loose, stay under 100, or win at once with a Chinchón.',
      quick: [
        'Seven cards each from a forty-card Spanish deck. Melds are sets of three or four of a rank and runs of three or more in one suit.',
        'On your turn, draw from the stock or the pile, then discard.',
        'With 5 points or less loose, close: everyone else lays off what fits and counts what is left. All seven melded scores minus 10.',
        'Over 100 and you are out. The last one in wins. All seven in one run of one suit is a Chinchón and wins the match.',
        'Play solo against NotSoBots on Easy, Normal or Hard.',
        'Places pay [game points](guide:game-points): one for every seat you finish ahead of. NotSoBots never earn points for people.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a match',
          blocks: [{kind: 'text', text: 'Two to four players. Start fills empty seats with NotSoBots. The deck is the Spanish forty: 1 to 7, then sota, caballo and rey in four suits. Everyone gets seven cards, one card starts the pile face up, and the rest is the stock.'}],
        },
        {
          id: 'melds',
          title: 'Sets and runs',
          blocks: [{kind: 'list', items: ['A **set** is three or four cards of one rank.', 'A **run** is three or more cards in a row in one suit. The order is 1 to 7, then sota, caballo, rey.', 'Runs never wrap: the rey is never followed by the 1.']}],
        },
        {
          id: 'playing',
          title: 'Your turn',
          blocks: [{kind: 'steps', items: ['Draw from the stock or take the top card of the pile.', 'Discard one card, or close if your hand allows it.', 'When the stock runs out, the pile is turned over to make a new one, keeping its top card.']}],
        },
        {
          id: 'closing',
          title: 'Closing',
          blocks: [{kind: 'text', text: 'With the close limit or less loose after your draw (5 by default), pick a card and press Close. That card goes face down and your melds are shown. Everyone else lays off any cards that fit your melds, then counts what is left in hand.'}],
        },
        {
          id: 'scoring',
          title: 'Scoring',
          blocks: [{kind: 'facts', items: [{label: '1 to 7', value: 'Their face value'}, {label: 'Sota, caballo, rey', value: '10, 11 and 12'}, {label: 'Closer', value: 'Their loose cards, or minus 10 with all seven melded'}, {label: 'Out', value: 'Over 100 points. The last one in wins'}]}],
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
          blocks: [{kind: 'facts', items: [{label: 'Turn clock', value: '30s default, 15s, 60s, or off in server rooms'}, {label: 'Close at', value: '5 or less (default), or 3 or less, in House rules'}, {label: 'Jokers', value: 'Off by default, in House rules'}, {label: 'Cards', value: 'Spanish suits (default) or French suits. Only the drawing changes'}, {label: 'Meld helper', value: 'On by default, in House rules'}]}],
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
              {label: 'Saved templates', value: '50 on Free, 200 with Premium.'},
              {label: 'On the hub', value: '10 published at once on Free, 50 with Premium.'},
            ]},
          ],
        },
      ],
    },
  },

  upcoming: {},
};
