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
      {kind: 'text', text: 'NotSoBot’s Discord Activity has the media editor and the games. It opens right inside a channel, and everyone there can join.'},
      {kind: 'list', items: [
        'Use `/games play` to go straight to the games, or `/editor` for the media editor.',
        'Or press **Mess Around** on NotSoBot in Discord’s app launcher, then pick **Edit media** or **Games**.',
        'Someone already in it? Press **Join** on the message NotSoBot posts in the channel.',
      ]},
      {kind: 'tip', text: 'Each game and the media editor has a question mark button that opens its guide right in the Activity.'},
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
            {kind: 'text', text: '**Quick play** joins the lobby with the most players in the tab you’re on. When there’s none, it joins the game in progress with the most players, and you play from the round that’s on. It skips rooms with a password, watch-only rooms, full rooms, rooms you were removed from and solo games. When there’s nothing to join, it makes a new room for you.'},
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
              '**Tap:** tap letters one by one, each touching the last. Tap the last letter again, or press **Send**, to send it. Tap anywhere off the grid to start over.',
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
            {kind: 'text', text: 'The end of the round shows everyone’s words side by side, with the **only you** ones marked, plus the longest words on the board that nobody found. Tap a word to see where it was on the grid.'},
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
            {kind: 'text', text: 'Your disc is shown on your name at the top: blurple with a ring, or amber with a dot. Whose turn it is lights up there, with their clock under it.'},
            {kind: 'tip', text: '**Give up** under the board ends the match as a loss for you. It asks once more first.'},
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
      summary: 'Two players sow seeds around a board of pits. The most seeds in your store wins. Three rule sets: Kalah, Oware and Relay.',
      quick: [
        'On your turn, pick one of your six pits. Its seeds are sown one per pit, counter-clockwise round the board.',
        'Kalah and Relay: your store counts as you sow. A last seed in your store means you go again; in an empty pit of yours, it captures the seeds across from it.',
        'Oware: stores only hold captures. A last seed that makes 2 or 3 on their row takes them, and the 2s and 3s just before it.',
        'Hold a pit to see where its seeds go and what the last one does, then let go to sow. The most seeds in your store at the end wins.',
        'Each turn has a clock. Run out of time twice in a row and you lose the match.',
        'Play solo against NotSoBot on Easy, Normal or Hard.',
        'A win adds 12 to your [game points](guide:game-points), a tie 6, a loss 3. Games against NotSoBot add none.',
      ],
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
            {kind: 'text', text: 'Press and hold a pit to see the **sowing trail**: the path the seeds take, the pit where the last one lands, and a badge when it goes again or captures. Let go on the same pit to sow it, or slide off to change your mind. With a mouse, pointing at a pit shows it too. On a keyboard, the arrow keys move between your pits and **Enter** sows.'},
            {kind: 'tip', text: '**Give up** under the board ends the match as a loss for you. It asks once more first.'},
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
          id: 'relay',
          title: 'Relay',
          blocks: [
            {kind: 'text', text: 'Relay sows like Kalah, with one twist: when your last seed lands in a pit that already had seeds (on either row), you pick them all up and keep sowing from the next pit. The trail counts these laps.'},
            {kind: 'list', items: [
              'Ending in your store: you go again.',
              'Ending in an empty pit of yours: Kalah’s capture of the pit across.',
              'Ending in an empty pit of theirs: your turn is over.',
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
              {label: 'Rules', value: '**Kalah** (the default), **Oware** or **Relay**.'},
              {label: 'Seeds per pit', value: '3, 4 (the default), 5 or 6 at the start.'},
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
            {kind: 'text', text: '**Play solo** in the room list, with Mancala picked, starts a match against NotSoBot right away, with any of the three rule sets. It runs in your browser: no room, no turn clock, and it keeps working on a slow connection.'},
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
    'hold-the-line': {
      title: 'Hold the Line',
      summary: 'Draw a line to keep Pip the frog safe from bees, bombs, boulders, spikes and lava until the clock runs out.',
      quick: [
        'Draw a line on the board, then press **Go**. Pip has to last until the clock runs out.',
        'Your line uses the ink chalked along the top of the slate, and the star halfway along is half. **Undo** takes the line back, ink and all, to draw another; after Go it’s **Restart**.',
        'After Go your line falls. A line on a bolt swings from it, and one with a bolt at each end stays put.',
        'Pip has 3 hearts. A bee sting costs 1, and a bomb costs 2 unless something solid is in the way.',
        'Spikes, mines, lava, a rolling boulder or falling off the board end the try right away.',
        'Stars: one for lasting, one for losing no hearts, one for using half the ink or less.',
        'Get a star on a level to open the next one. There are 12.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a level',
          blocks: [
            {kind: 'text', text: 'Hold the Line is a puzzle you play on your own. There are no rooms, and it doesn’t add to your [game points](guide:game-points).'},
            {kind: 'list', items: [
              '**On notsogames.com:** open **Hold the Line** on the home page, or go to `notsogames.com/hold-the-line`.',
              '**In the Activity:** use `/games play` (or press **Mess Around** on NotSoBot in Discord’s app launcher and pick **Games**), then pick **Hold the Line** on the Games tab.',
            ]},
            {kind: 'text', text: 'Pick a level. There are 12, each made by hand. A level opens once you have a star on the one before it. When a level brings in something new, a tip above the board says what it does.'},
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
              {label: 'A hard knock', value: '1 heart, when a crate, a bomb or your line lands on Pip fast.'},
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
              'A rolling boulder. One that has stopped next to Pip is just a rock.',
              'Falling off the bottom of the board.',
            ]},
            {kind: 'tip', text: 'Lava can help too: bees that fly into it are gone, boulders, crates and mines sink, and a bomb that falls in goes off on the spot.'},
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
        'Drag from a button to the other button of the same colour to stitch them together.',
        'Threads go up, down, left and right, one square at a time, and never cross.',
        'A puzzle is done when every pair is joined and every square has a thread through it.',
        'Drawing over a thread cuts it. Pull back before you let go and it comes back.',
        'Boards go from 5×5 to 9×9, each with endless levels that get harder as you go, plus an 8×8 Daily puzzle.',
        'Stars: one for solving, one for no hints, one for drawing each thread in one go.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Starting a puzzle',
          blocks: [
            {kind: 'text', text: 'Loose Ends is a puzzle you play on your own. There are no rooms, and it doesn’t add to your [game points](guide:game-points).'},
            {kind: 'list', items: [
              '**On notsogames.com:** open **Loose Ends** on the home page, or go to `notsogames.com/loose-ends`.',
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
            ]},
            {kind: 'text', text: 'The puzzle is solved when every pair is joined and every square has a thread through it. Most boards can be solved more than one way, and any of them counts. The text above the board shows how many pairs are joined and how much is covered.'},
            {kind: 'tip', text: 'A button doesn’t cover its own square until its thread leaves it.'},
          ],
        },
        {
          id: 'crossing',
          title: 'When threads meet',
          blocks: [
            {kind: 'text', text: 'Threads never cross. Drag one over another and the other is cut back to just before the spot you crossed.'},
            {kind: 'text', text: 'Changed your mind? Pull back before you let go and the cut thread comes back. Once you let go, the cut stays.'},
          ],
        },
        {
          id: 'stars',
          title: 'Stars',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Solved', value: 'Every pair joined and every square covered.'},
              {label: 'No hints', value: 'Solved without pressing **Hint**.'},
              {label: 'Each thread in one go', value: 'Draw a thread, then move on to the next. Fixing the one you just drew is fine, but going back to one you already left costs this star.'},
            ]},
            {kind: 'text', text: '**Restart** clears the board and gives you a fresh go at all three. Your best stars on each level are kept.'},
          ],
        },
        {
          id: 'hints',
          title: 'Hints',
          blocks: [
            {kind: 'text', text: '**Hint** lays down one thread from the puzzle’s own answer, for the first pair that isn’t joined yet. Threads in its way are cut back, and since most boards have more than one answer, it may not match the one you’re building. Use as many as you need: any hint costs the no hints star for that try. The first **Hint** of a try asks first: press it again to use it.'},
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
              'Every day there’s one 8×8 puzzle, medium-hard and the same for everyone.',
              'A new one comes at midnight UTC.',
              'Once you solve it, your stars show beside it, and **Play again** lets you go for more.',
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
            ]},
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
      summary: 'Play classic console games from your own files, on your own, on notsogames.com or in the Activity.',
      quick: [
        'Choose or drop a game file of your own, or a .zip with one inside, and it starts.',
        'Games you load stay in **Your games** on this device for next time.',
        'Arrow keys move, X is A, Z is B and Enter is Start. Esc opens the menu.',
        'Gamepads work too, and touch screens get buttons on screen.',
        'The menu has 4 save state slots, your controls and the sound.',
        'Your games and saves never leave your device. Nothing is uploaded.',
        'Only play games you have the right to use.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Opening Retro',
          blocks: [
            {kind: 'text', text: 'Retro plays games from files you already have, right in your browser. It’s just you and the game: there are no rooms, and it doesn’t add to your game points.'},
            {kind: 'list', items: [
              '**On notsogames.com:** open **Retro** on the home page, or go to `notsogames.com/retro`.',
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
          id: 'storage',
          title: 'Where it’s kept',
          blocks: [
            {kind: 'text', text: 'Your games, saves, save states and settings are kept in this browser on this device. They’re never uploaded, so nobody sees them, us included.'},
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
              '**On notsogames.com:** open **Linux** on the home page, or go to `notsogames.com/linux`.',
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

    'media-editor': {
      title: 'Media editor',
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
            {kind: 'tip', text: 'The editor is on the web too, at [notsobot.com/editor](/editor). Templates work in both.'},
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
              'The **Template Hub** has templates people published. Open **Browse templates** on the start screen, or [notsobot.com/editor/hub](/editor/hub). **Try it** starts an edit with one.',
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
