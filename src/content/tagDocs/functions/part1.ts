import type { TagDocFunction } from '../types';


// written against notsobot.ts/src/utils/tags/index.ts (AI through COMPONENTS_ON_TIMEOUT)
export const TAG_DOC_FUNCTIONS_PART1: Array<TagDocFunction> = [
  {
    id: 'AI',
    names: ['ai'],
    category: 'ai',
    summary: 'Asks NotSoBot\'s AI a question and outputs its answer.',
    description: [
      'Sends the text to the AI and adds the generated reply to the output. The text can be wrapped in a code block, which gets stripped before sending.',
      'You can give the AI media by putting `load URL` (or `load URL filename`) lines at the very top of the prompt. Files you created earlier in the tag with {attach} can be referenced as `FILE_1`, `FILE_2`, etc. Using `FILE_1` moves that file into the AI request (it will no longer be sent with the message); use `FILE_1_COPY` to keep it.',
      'The personality comes from {settings:AI_PERSONALITY|...} if set, otherwise your user or server AI personality. The model can be picked with {settings:AI_MODEL|...}.',
    ].join('\n\n'),
    syntax: '{ai:prompt}',
    args: [
      {name: 'prompt', description: 'What to ask. Optional `load URL [filename]` lines may come first.'},
    ],
    examples: [
      {code: '{ai:write a haiku about {arg}}', result: 'A haiku about the first argument, written by the AI.'},
      {code: '{ai:load {lastattachment}\ndescribe this image in one sentence}', result: 'A one sentence description of the last image in the channel.'},
    ],
    notes: [
      'Counts against the AI execution limit (1 per run by default) and the network request limit.',
      'The prompt is capped at 12,000 characters (including a short internal header with the AI execution count).',
      'An empty prompt outputs nothing.',
      'When used inside a tag, the reply is added as plain text. When the script comes from the AI itself, the reply is parsed as tagscript first (and counts as coming from NotSoAI for {isfromai}, but the NotSoAI-only functions are left as plain text in it, since its prompt can have anyone\'s text in it).',
      'Using a `FILE_N` that does not exist throws an error.',
    ],
  },
  {
    id: 'AI_KNOWLEDGE_ADD',
    names: ['ai.knowledge.add'],
    category: 'ai',
    summary: 'Teaches NotSoAI a fact about the current server. Only NotSoAI can use this, for members with Manage Server.',
    description: 'The fact is shown to NotSoAI in every future prompt from anyone in the server, numbered by position. Outputs `true` when added, or `false` if the server already had that fact (compared case-insensitively).',
    syntax: '{ai.knowledge.add:fact}',
    args: [
      {name: 'fact', description: 'The fact, like the server\'s rules or what a channel is for. Cut to 1000 characters.'},
    ],
    examples: [
      {code: '{ai.knowledge.add:Memes go in #shitposting, not #general}', result: 'true'},
    ],
    notes: [
      'Only NotSoAI can use this. In a user\'s tag (or a tag NotSoAI calls with {tag}) the function is left as plain text. It is also left as plain text when run from a button or menu NotSoAI made, since someone else could press it. When NotSoAI\'s prompt had someone else\'s text in it (another person\'s message it replied to, a link, a file that isn\'t the user\'s own upload, or the `url` option, earlier in the conversation too), or in code that only exists while running, like an `{ai}` reply or what `{eval}` and `{evalsilent}` run, it first asks the person with Allow and Cancel buttons (up to 3 times per message) and is left as plain text if they cancel or don\'t answer within a minute.',
      'Needs the Manage Server permission, and only works in a server. Throws an error otherwise.',
      'This permanently changes what NotSoAI knows about the server for everyone in it, not just this run. It can also be changed from the dashboard.',
      'The `ai.knowledge.*` functions can change the server\'s knowledge at most 3 times per message; another change throws an error.',
      'Counts against the network request limit.',
      'An empty fact outputs nothing.',
      'Throws an error if the server already has 10 facts, the facts would be over 1000 characters together, or the fact looks like a password, token or key.',
    ],
  },
  {
    id: 'AI_KNOWLEDGE_DELETE',
    names: ['ai.knowledge.delete'],
    category: 'ai',
    summary: 'Removes one of NotSoAI\'s facts about the current server, by its position. Only NotSoAI can use this, for members with Manage Server.',
    description: 'The position is the fact\'s number in the server\'s facts NotSoAI is shown in its prompt, starting at 1. Outputs `true` when removed.',
    syntax: '{ai.knowledge.delete:position}',
    args: [
      {name: 'position', description: 'The fact\'s number, starting at 1.'},
    ],
    examples: [
      {code: '{ai.knowledge.delete:2}', result: 'true'},
    ],
    notes: [
      'Only NotSoAI can use this. In a user\'s tag (or a tag NotSoAI calls with {tag}) the function is left as plain text. It is also left as plain text when run from a button or menu NotSoAI made, since someone else could press it. When NotSoAI\'s prompt had someone else\'s text in it (another person\'s message it replied to, a link, a file that isn\'t the user\'s own upload, or the `url` option, earlier in the conversation too), or in code that only exists while running, like an `{ai}` reply or what `{eval}` and `{evalsilent}` run, it first asks the person with Allow and Cancel buttons (up to 3 times per message) and is left as plain text if they cancel or don\'t answer within a minute.',
      'Needs the Manage Server permission, and only works in a server. Throws an error otherwise.',
      'This permanently changes what NotSoAI knows about the server for everyone in it, not just this run. It can also be changed from the dashboard.',
      'The `ai.knowledge.*` functions can change the server\'s knowledge at most 3 times per message; another change throws an error.',
      'Counts against the network request limit.',
      'An empty argument outputs nothing.',
      'Throws an error if the position is not a positive number or there is no fact at that position.',
      'Positions stay the ones NotSoAI saw in its prompt for the whole reply, so `{ai.knowledge.delete:1}{ai.knowledge.delete:2}` removes the first two facts. A fact that was already removed throws an error.',
      'Asks the person to confirm with Allow and Cancel buttons first, even when nobody else\'s text was in the prompt. It is left as plain text if they cancel or don\'t answer within a minute.',
    ],
  },
  {
    id: 'AI_KNOWLEDGE_EDIT',
    names: ['ai.knowledge.edit'],
    category: 'ai',
    summary: 'Replaces one of NotSoAI\'s facts about the current server, by its position. Only NotSoAI can use this, for members with Manage Server.',
    description: 'The position is the fact\'s number in the server\'s facts NotSoAI is shown in its prompt, starting at 1. Outputs `true` when replaced.',
    syntax: '{ai.knowledge.edit:position|fact}',
    args: [
      {name: 'position', description: 'The fact\'s number, starting at 1.'},
      {name: 'fact', description: 'The new fact. Cut to 1000 characters.'},
    ],
    examples: [
      {code: '{ai.knowledge.edit:1|Movie night is on Fridays now}', result: 'true'},
    ],
    notes: [
      'Only NotSoAI can use this. In a user\'s tag (or a tag NotSoAI calls with {tag}) the function is left as plain text. It is also left as plain text when run from a button or menu NotSoAI made, since someone else could press it. When NotSoAI\'s prompt had someone else\'s text in it (another person\'s message it replied to, a link, a file that isn\'t the user\'s own upload, or the `url` option, earlier in the conversation too), or in code that only exists while running, like an `{ai}` reply or what `{eval}` and `{evalsilent}` run, it first asks the person with Allow and Cancel buttons (up to 3 times per message) and is left as plain text if they cancel or don\'t answer within a minute.',
      'Needs the Manage Server permission, and only works in a server. Throws an error otherwise.',
      'This permanently changes what NotSoAI knows about the server for everyone in it, not just this run. It can also be changed from the dashboard.',
      'The `ai.knowledge.*` functions can change the server\'s knowledge at most 3 times per message; another change throws an error.',
      'Counts against the network request limit.',
      'Outputs nothing if the position or the fact is empty.',
      'Throws an error if the position is not a positive number, there is no fact at that position, or the facts would be over 1000 characters together.',
      'Positions stay the ones NotSoAI saw in its prompt for the whole reply, so after `{ai.knowledge.delete:1}`, `{ai.knowledge.edit:2|…}` still changes the fact that was second. A fact that was already removed throws an error.',
    ],
  },
  {
    id: 'AI_LISTEN_STOP',
    names: ['ai.listen.stop'],
    category: 'ai',
    summary: 'Ends the `ai listen` voice conversation in the current server. Only NotSoAI can use this.',
    description: 'NotSoAI uses it when the person it\'s listening to says goodbye or asks it to stop listening. It stops listening straight away, but what it\'s already saying still plays, so a spoken goodbye finishes. Outputs `true` when it stopped, or `false` when it wasn\'t listening in this server.',
    syntax: '{ai.listen.stop}',
    examples: [
      {code: '{ai.listen.stop}', result: 'true'},
    ],
    notes: [
      'Only NotSoAI can use this. In a user\'s tag (or a tag NotSoAI calls with {tag}) the function is left as plain text. It is also left as plain text when run from a button or menu NotSoAI made, since someone else could press it. When NotSoAI\'s prompt had someone else\'s text in it (another person\'s message it replied to, a link, a file that isn\'t the user\'s own upload, or the `url` option, earlier in the conversation too), or in code that only exists while running, like an `{ai}` reply or what `{eval}` and `{evalsilent}` run, it first asks the person with Allow and Cancel buttons (up to 3 times per message) and is left as plain text if they cancel or don\'t answer within a minute.',
      'Only the person NotSoAI is listening to, or a DJ (Manage Server, the DJ role, or Manage Channel on the bot\'s voice channel), can stop it. Throws an error for anyone else.',
      'Outputs `false` outside a server.',
      'Typing `ai listen stop` ends it too, and also cuts off what NotSoAI is saying.',
    ],
  },
  {
    id: 'AI_MEMORY_ADD',
    names: ['ai.memory.add'],
    category: 'ai',
    summary: 'Saves a fact about the person using NotSoAI to its memory. Only NotSoAI can use this.',
    description: 'The fact is shown to NotSoAI in every future prompt from that person. By default it is remembered everywhere; pass `server` to only remember it in the current server. Outputs `true` when saved, or `false` if NotSoAI already remembered that fact (compared case-insensitively).',
    syntax: '{ai.memory.add:fact|server?}',
    args: [
      {name: 'fact', description: 'The fact to remember. Cut to 200 characters.'},
      {name: 'server', description: '`server` to only remember it in this server. Ignored in DMs, where it is remembered everywhere.', optional: true},
    ],
    examples: [
      {code: '{ai.memory.add:Prefers to be called Sam}', result: 'true'},
      {code: '{ai.memory.add:Is a moderator here|server}', result: 'true (only remembered in this server)'},
    ],
    notes: [
      'Only NotSoAI can use this. In a user\'s tag (or a tag NotSoAI calls with {tag}) the function is left as plain text. It is also left as plain text when run from a button or menu NotSoAI made, since someone else could press it. When NotSoAI\'s prompt had someone else\'s text in it (another person\'s message it replied to, a link, a file that isn\'t the user\'s own upload, or the `url` option, earlier in the conversation too), or in code that only exists while running, like an `{ai}` reply or what `{eval}` and `{evalsilent}` run, it first asks the person with Allow and Cancel buttons (up to 3 times per message) and is left as plain text if they cancel or don\'t answer within a minute.',
      'This permanently changes NotSoAI\'s memory of the person who asked it, not just this run.',
      'The `ai.memory.*` functions can change the memory at most 3 times per message; another change throws an error. An add only counts when it saves something new.',
      'Counts against the network request limit.',
      'An empty fact outputs nothing.',
      'Throws an error if the person turned off NotSoAI\'s memory, already has 25 global memories (or 15 for this server, with `server`), or the fact looks like a password, token or key.',
    ],
  },
  {
    id: 'AI_MEMORY_CLEAR',
    names: ['ai.memory.clear'],
    category: 'ai',
    summary: 'Forgets everything NotSoAI remembers about the person using it. Only NotSoAI can use this.',
    description: 'Deletes all of the person\'s memories, including the ones saved for other servers. Outputs how many memories were forgotten.',
    syntax: '{ai.memory.clear}',
    examples: [
      {code: '{ai.memory.clear}', result: '4'},
    ],
    notes: [
      'Only NotSoAI can use this. In a user\'s tag (or a tag NotSoAI calls with {tag}) the function is left as plain text. It is also left as plain text when run from a button or menu NotSoAI made, since someone else could press it. When NotSoAI\'s prompt had someone else\'s text in it (another person\'s message it replied to, a link, a file that isn\'t the user\'s own upload, or the `url` option, earlier in the conversation too), or in code that only exists while running, like an `{ai}` reply or what `{eval}` and `{evalsilent}` run, it first asks the person with Allow and Cancel buttons (up to 3 times per message) and is left as plain text if they cancel or don\'t answer within a minute.',
      'This permanently changes NotSoAI\'s memory of the person who asked it, not just this run.',
      'The `ai.memory.*` functions can change the memory at most 3 times per message; another change throws an error. A clear only counts when something was forgotten.',
      'Counts against the network request limit.',
      'Asks the person to confirm with Allow and Cancel buttons first, even when nobody else\'s text was in the prompt. It is left as plain text if they cancel or don\'t answer within a minute.',
    ],
  },
  {
    id: 'AI_MEMORY_DELETE',
    names: ['ai.memory.delete'],
    category: 'ai',
    summary: 'Forgets one of NotSoAI\'s memories about the person using it, by its position. Only NotSoAI can use this.',
    description: 'The position is the memory\'s number in the list of memories NotSoAI is shown in its prompt, starting at 1. Outputs `true` when deleted.',
    syntax: '{ai.memory.delete:position}',
    args: [
      {name: 'position', description: 'The memory\'s number, starting at 1.'},
    ],
    examples: [
      {code: '{ai.memory.delete:2}', result: 'true'},
    ],
    notes: [
      'Only NotSoAI can use this. In a user\'s tag (or a tag NotSoAI calls with {tag}) the function is left as plain text. It is also left as plain text when run from a button or menu NotSoAI made, since someone else could press it. When NotSoAI\'s prompt had someone else\'s text in it (another person\'s message it replied to, a link, a file that isn\'t the user\'s own upload, or the `url` option, earlier in the conversation too), or in code that only exists while running, like an `{ai}` reply or what `{eval}` and `{evalsilent}` run, it first asks the person with Allow and Cancel buttons (up to 3 times per message) and is left as plain text if they cancel or don\'t answer within a minute.',
      'This permanently changes NotSoAI\'s memory of the person who asked it, not just this run.',
      'The `ai.memory.*` functions can change the memory at most 3 times per message; another change throws an error.',
      'Counts against the network request limit.',
      'An empty argument outputs nothing.',
      'Throws an error if the position is not a positive number or there is no memory at that position.',
    ],
  },
  {
    id: 'AI_MEMORY_EDIT',
    names: ['ai.memory.edit'],
    category: 'ai',
    summary: 'Replaces one of NotSoAI\'s memories about the person using it, by its position. Only NotSoAI can use this.',
    description: 'The position is the memory\'s number in the list of memories NotSoAI is shown in its prompt, starting at 1. Outputs `true` when replaced.',
    syntax: '{ai.memory.edit:position|fact}',
    args: [
      {name: 'position', description: 'The memory\'s number, starting at 1.'},
      {name: 'fact', description: 'The new fact. Cut to 200 characters.'},
    ],
    examples: [
      {code: '{ai.memory.edit:1|Prefers to be called Alex now}', result: 'true'},
    ],
    notes: [
      'Only NotSoAI can use this. In a user\'s tag (or a tag NotSoAI calls with {tag}) the function is left as plain text. It is also left as plain text when run from a button or menu NotSoAI made, since someone else could press it. When NotSoAI\'s prompt had someone else\'s text in it (another person\'s message it replied to, a link, a file that isn\'t the user\'s own upload, or the `url` option, earlier in the conversation too), or in code that only exists while running, like an `{ai}` reply or what `{eval}` and `{evalsilent}` run, it first asks the person with Allow and Cancel buttons (up to 3 times per message) and is left as plain text if they cancel or don\'t answer within a minute.',
      'This permanently changes NotSoAI\'s memory of the person who asked it, not just this run.',
      'The `ai.memory.*` functions can change the memory at most 3 times per message; another change throws an error.',
      'Counts against the network request limit.',
      'Outputs nothing if the position or the fact is empty.',
      'Throws an error if the position is not a positive number or there is no memory at that position.',
    ],
  },
  {
    id: 'API_AUDIO_IDENTIFY',
    names: ['api.audio.identify'],
    category: 'search',
    summary: 'Identifies the song playing in an audio or video and outputs the matches as JSON.',
    description: 'Outputs an array of matches, the best one first. Each has `title`, `artists` (names), `album`, `cover_url`, `duration`, `timestamp` (where in the song your clip matched), `score` (confidence out of 100), `genres`, `label`, `release_date` and `urls` with its `apple_music`, `deezer`, `musicbrainz`, `spotify` and `youtube` links (`null` when it isn\'t on one). With no argument, the last audio or video in the chat is used.',
    syntax: '{api.audio.identify[:url]}',
    args: [
      {name: 'url', description: 'An audio or video url. Defaults to the last audio or video in the chat.', optional: true},
    ],
    examples: [
      {code: '{traversejson:[0].title|{api.audio.identify}}', result: 'The name of the song in the last audio or video.'},
      {code: '{traversejson:[0].urls.spotify|{api.audio.identify:https://example.com/clip.mp4}}', result: 'The song\'s Spotify link.'},
    ],
    notes: [
      'Counts against the network request limit twice, once to find the media and once to identify it. Identifying the same media again in one run reuses the cached result.',
      '`duration` and `timestamp` are in milliseconds.',
      'Outputs `[]` if no song was recognized, and throws an error if no audio or video can be found.',
    ],
  },
  {
    id: 'API_CREATE_REMINDER',
    names: ['api.create.reminder'],
    category: 'network',
    summary: 'Creates a reminder for the user and outputs it as JSON. Only NotSoAI can use this.',
    description: 'The time is parsed the same way the reminder command parses it (things like "in 5 minutes" or "tomorrow at 4pm"). If no text is given, any leftover words from the time text are used instead. Outputs an object like `{"id": string, "position": number, "content": string, "timestamp_start": string, ...}`.',
    syntax: '{api.create.reminder:time[|text]}',
    args: [
      {name: 'time', description: 'A natural-language time, e.g. `in 2 hours` or `next friday at 4pm do laundry`.'},
      {name: 'text', description: 'The reminder text. Defaults to the non-time words from `time`. Everything after the first `|` is used.', optional: true},
    ],
    examples: [
      {code: '{api.create.reminder:in 2 hours|drink water}', result: 'Creates the reminder and outputs its JSON.'},
    ],
    notes: [
      'Only NotSoAI can use this. In a user\'s tag (or a tag NotSoAI calls with {tag}) the function is left as plain text. It is also left as plain text when run from a button or menu NotSoAI made, since someone else could press it. When NotSoAI\'s prompt had someone else\'s text in it (another person\'s message it replied to, a link, a file that isn\'t the user\'s own upload, or the `url` option, earlier in the conversation too), or in code that only exists while running, like an `{ai}` reply or what `{eval}` and `{evalsilent}` run, it first asks the person with Allow and Cancel buttons (up to 3 times per message) and is left as plain text if they cancel or don\'t answer within a minute.',
      'Counts against the API manipulation limit (1 per run by default) and the network request limit.',
      'Throws an error if no time can be found in `time`.',
      'An empty argument outputs nothing.',
    ],
  },
  {
    id: 'API_CREATE_REPORT',
    names: ['api.create.report'],
    category: 'network',
    summary: 'Sends a bug report or feedback to the NotSoBot staff. Only NotSoAI can use this.',
    description: 'Sends a bug report from the person who asked NotSoAI, like `report bug`, and outputs the report\'s ID. Staff answer it in the person\'s reports on the dashboard.',
    syntax: '{api.create.report:text}',
    args: [
      {name: 'text', description: 'What went wrong, up to 2000 characters.'},
    ],
    examples: [
      {code: '{api.create.report:.caption cuts off the last line on tall images}', result: '1234567890123456789'},
    ],
    notes: [
      'Only NotSoAI can use this. In a user\'s tag (or a tag NotSoAI calls with {tag}) the function is left as plain text. It is also left as plain text when run from a button or menu NotSoAI made, since someone else could press it. When NotSoAI\'s prompt had someone else\'s text in it (another person\'s message it replied to, a link, a file that isn\'t the user\'s own upload, or the `url` option, earlier in the conversation too), or in code that only exists while running, like an `{ai}` reply or what `{eval}` and `{evalsilent}` run, it first asks the person with Allow and Cancel buttons (up to 3 times per message) and is left as plain text if they cancel or don\'t answer within a minute.',
      'Only bug reports and feedback. Reports about a person, server, message or tag still go through the `report` commands.',
      'NotSoAI can send one report per message.',
      'Counts against the network request limit.',
      'An empty text outputs nothing.',
    ],
  },
  {
    id: 'API_DELETE_REMINDER',
    names: ['api.delete.reminder'],
    category: 'network',
    summary: 'Deletes one of the user\'s reminders by its position. Only NotSoAI can use this.',
    description: 'The position is the `position` field from {api.fetch.reminders}. Outputs `true` when deleted.',
    syntax: '{api.delete.reminder:position}',
    args: [
      {name: 'position', description: 'The reminder\'s position number.'},
    ],
    examples: [
      {code: '{api.delete.reminder:1}', result: '`true`'},
    ],
    notes: [
      'Only NotSoAI can use this. In a user\'s tag (or a tag NotSoAI calls with {tag}) the function is left as plain text. It is also left as plain text when run from a button or menu NotSoAI made, since someone else could press it. When NotSoAI\'s prompt had someone else\'s text in it (another person\'s message it replied to, a link, a file that isn\'t the user\'s own upload, or the `url` option, earlier in the conversation too), or in code that only exists while running, like an `{ai}` reply or what `{eval}` and `{evalsilent}` run, it first asks the person with Allow and Cancel buttons (up to 3 times per message) and is left as plain text if they cancel or don\'t answer within a minute.',
      'Counts against the API manipulation limit (1 per run by default) and the network request limit.',
      'Throws an error if the position is not a positive number or no reminder exists there.',
      'An empty argument outputs nothing.',
    ],
  },
  {
    id: 'API_EDIT_REMINDER',
    names: ['api.edit.reminder'],
    category: 'network',
    summary: 'Changes the time and/or text of one of the user\'s reminders. Only NotSoAI can use this.',
    description: 'The position is the `position` field from {api.fetch.reminders}. Leave `time` empty to keep the current time, and leave out `text` to keep the current text. Outputs the edited reminder as JSON.',
    syntax: '{api.edit.reminder:position|time[|text]}',
    args: [
      {name: 'position', description: 'The reminder\'s position number.'},
      {name: 'time', description: 'A new natural-language time, or empty to keep the current one.'},
      {name: 'text', description: 'The new reminder text. Everything after the second `|` is used.', optional: true},
    ],
    examples: [
      {code: '{api.edit.reminder:1|tomorrow at 9am}', result: 'Moves reminder 1 to tomorrow at 9am and outputs its JSON.'},
      {code: '{api.edit.reminder:2||buy milk}', result: 'Changes reminder 2\'s text and outputs its JSON.'},
    ],
    notes: [
      'Only NotSoAI can use this. In a user\'s tag (or a tag NotSoAI calls with {tag}) the function is left as plain text. It is also left as plain text when run from a button or menu NotSoAI made, since someone else could press it. When NotSoAI\'s prompt had someone else\'s text in it (another person\'s message it replied to, a link, a file that isn\'t the user\'s own upload, or the `url` option, earlier in the conversation too), or in code that only exists while running, like an `{ai}` reply or what `{eval}` and `{evalsilent}` run, it first asks the person with Allow and Cancel buttons (up to 3 times per message) and is left as plain text if they cancel or don\'t answer within a minute.',
      'Counts against the API manipulation limit (1 per run by default) and the network request limit.',
      'Throws an error if the position is not a positive number, no reminder exists there, or the new time is in the past.',
    ],
  },
  {
    id: 'API_FETCH_COMMANDS',
    names: ['api.fetch.commands'],
    category: 'network',
    summary: 'Outputs the user\'s last few commands in this channel as JSON. Only NotSoAI can use this.',
    description: 'Outputs an object like `{"commands": [...]}` with the person\'s last 5 commands in the current channel, newest first. Each one has `command` (the command\'s ID), `timestamp`, `input` (the message they typed, the first 200 characters, `null` for slash commands) and `output` with the reply\'s `text` (the first 200 characters) and `files` (its attachment and embed image or video URLs). `output` is `null` when the reply was deleted.',
    syntax: '{api.fetch.commands}',
    examples: [
      {code: '{traversejson:commands[0].output.files[0]|{api.fetch.commands}}', result: 'The first file of the user\'s last command\'s reply.'},
    ],
    notes: [
      'Only NotSoAI can use this. In a user\'s tag (or a tag NotSoAI calls with {tag}) the function is left as plain text. It is also left as plain text when run from a button or menu NotSoAI made, since someone else could press it. When NotSoAI\'s prompt had someone else\'s text in it (another person\'s message it replied to, a link, a file that isn\'t the user\'s own upload, or the `url` option, earlier in the conversation too), or in code that only exists while running, like an `{ai}` reply or what `{eval}` and `{evalsilent}` run, it first asks the person with Allow and Cancel buttons (up to 3 times per message) and is left as plain text if they cancel or don\'t answer within a minute.',
      'Counts against the network request limit once, and once more for each message that isn\'t cached.',
    ],
  },
  {
    id: 'API_FETCH_MUSIC',
    names: ['api.fetch.music'],
    category: 'network',
    summary: 'Outputs what\'s playing in the server and the queue as JSON. Only NotSoAI can use this.',
    description: 'Outputs an object with `playing`, `paused`, `channel_id` (the voice channel, `null` when not in one), `loop`, `dj_only`, `current` (what\'s playing, `null` if nothing), `queue` (the next 10) and `queue_count`. Each track has `title`, `artist`, `duration` (milliseconds), `url`, `queued_by` (a user ID) and `position` (the number `music queue` shows, 1 is what\'s playing).',
    syntax: '{api.fetch.music}',
    examples: [
      {code: '{traversejson:current.title|{api.fetch.music}}', result: 'The title of the song that\'s playing.'},
    ],
    notes: [
      'Only NotSoAI can use this. In a user\'s tag (or a tag NotSoAI calls with {tag}) the function is left as plain text. It is also left as plain text when run from a button or menu NotSoAI made, since someone else could press it. When NotSoAI\'s prompt had someone else\'s text in it (another person\'s message it replied to, a link, a file that isn\'t the user\'s own upload, or the `url` option, earlier in the conversation too), or in code that only exists while running, like an `{ai}` reply or what `{eval}` and `{evalsilent}` run, it first asks the person with Allow and Cancel buttons (up to 3 times per message) and is left as plain text if they cancel or don\'t answer within a minute.',
      'Only works in a server.',
      'Counts against the network request limit.',
    ],
  },
  {
    id: 'API_FETCH_REMINDERS',
    names: ['api.fetch.reminders'],
    category: 'network',
    summary: 'Outputs the user\'s reminders as JSON. Only NotSoAI can use this.',
    description: 'Outputs an object like `{"count": number, "reminders": [...]}` with the same reminder fields as {api.create.reminder}. Only reminders in the current server are listed unless `global` is passed.',
    syntax: '{api.fetch.reminders[:global]}',
    args: [
      {name: 'global', description: 'Pass `global` to list reminders from every server.', optional: true},
    ],
    examples: [
      {code: '{traversejson:count|{api.fetch.reminders}}', result: 'How many reminders the user has in this server.'},
    ],
    notes: [
      'Only NotSoAI can use this. In a user\'s tag (or a tag NotSoAI calls with {tag}) the function is left as plain text. It is also left as plain text when run from a button or menu NotSoAI made, since someone else could press it. When NotSoAI\'s prompt had someone else\'s text in it (another person\'s message it replied to, a link, a file that isn\'t the user\'s own upload, or the `url` option, earlier in the conversation too), or in code that only exists while running, like an `{ai}` reply or what `{eval}` and `{evalsilent}` run, it first asks the person with Allow and Cancel buttons (up to 3 times per message) and is left as plain text if they cancel or don\'t answer within a minute.',
      'Counts against the network request limit.',
    ],
  },
  {
    id: 'API_FETCH_TAGS',
    names: ['api.fetch.tags'],
    category: 'tags',
    summary: 'Outputs the user\'s own tags in this server as JSON. Only NotSoAI can use this.',
    description: 'Outputs an object like `{"count": number, "tags": [...]}` with their newest 50 tags in the current server (or DM). Each tag has `name`, `uses`, `locked`, `alias_of` (the tag an alias points to, or `null`) and `content`, the first 100 characters of it (empty for an alias). `count` is every tag they have here.',
    syntax: '{api.fetch.tags}',
    examples: [
      {code: '{traversejson:count|{api.fetch.tags}}', result: 'How many tags the user has in this server.'},
    ],
    notes: [
      'Only NotSoAI can use this. In a user\'s tag (or a tag NotSoAI calls with {tag}) the function is left as plain text. It is also left as plain text when run from a button or menu NotSoAI made, since someone else could press it. When NotSoAI\'s prompt had someone else\'s text in it (another person\'s message it replied to, a link, a file that isn\'t the user\'s own upload, or the `url` option, earlier in the conversation too), or in code that only exists while running, like an `{ai}` reply or what `{eval}` and `{evalsilent}` run, it first asks the person with Allow and Cancel buttons (up to 3 times per message) and is left as plain text if they cancel or don\'t answer within a minute.',
      'Counts against the network request limit.',
    ],
  },
  {
    id: 'API_INFO_INVITE',
    names: ['api.info.invite'],
    category: 'search',
    summary: 'Looks up a Discord invite and outputs its server and channel as JSON.',
    description: 'Outputs an object with `code`, `url`, `member_count`, `online_count`, `expires_at` (ISO date, `null` if it never expires), `inviter` (`id` and `username`), `channel` (`id`, `name`, `type`) and `guild` with the server\'s `id`, `name`, `description`, `created_at`, `features`, `verification_level`, `vanity_url_code`, `icon_url`, `banner_url` and `splash_url`.',
    syntax: '{api.info.invite:code}',
    args: [
      {name: 'code', description: 'The invite code, or an invite link like `discord.gg/code` or `discord.com/invite/code`.'},
    ],
    examples: [
      {code: '{traversejson:guild.name|{api.info.invite:9Ukuw9V}}', result: 'The name of the server the invite is for.'},
      {code: '{traversejson:member_count|{api.info.invite:https://discord.gg/9Ukuw9V}}', result: 'How many members that server has.'},
    ],
    notes: [
      'Counts against the network request limit. Looking up the same code again in one run reuses the cached result.',
      'Throws an error if the invite does not exist or has expired.',
      'Anything that is not an invite code or link outputs nothing.',
    ],
  },
  {
    id: 'API_SEARCH_DUCKDUCKGO_IMAGES',
    names: ['api.search.duckduckgo.images'],
    category: 'search',
    summary: 'Searches DuckDuckGo Images and outputs the raw results as JSON.',
    description: 'Outputs an object like `{"amount": number, "results": [...]}` where each result has fields such as `header`, `footer`, `url`, `image.url`, `image.width`, `image.height` and `thumbnail.url`. Pair it with {traversejson} or {set} to pick out what you need.',
    syntax: '{api.search.duckduckgo.images:query}',
    args: [
      {name: 'query', description: 'The search query (only the first 1024 characters are used).'},
    ],
    examples: [
      {code: '{traversejson:results[0].image.url|{api.search.duckduckgo.images:cute cats}}', result: 'The URL of the first image result.'},
      {code: '{traversejson:amount|{api.search.duckduckgo.images:sunsets}}', result: 'How many results were found.'},
    ],
    notes: [
      'Counts against the network request limit. Repeating the same query in one run reuses the cached result without counting again.',
      'SafeSearch is enabled unless the channel allows NSFW content.',
      'An empty query outputs nothing.',
    ],
  },
  {
    id: 'API_SEARCH_IMAGES',
    names: ['api.search.images'],
    category: 'search',
    summary: 'Searches images with your search provider and outputs the results as JSON.',
    description: 'Outputs an object like `{"provider": "GOOGLE", "results": [...]}` with up to 10 results, each with `image` (the image URL), `title` and `url` (the page it\'s on). The same fields whichever provider is used.',
    syntax: '{api.search.images:query}',
    args: [
      {name: 'query', description: 'The search query (only the first 1024 characters are used).'},
    ],
    examples: [
      {code: '{traversejson:results[0].image|{api.search.images:cute cats}}', result: 'The URL of the first image result.'},
      {code: '{traversejson:provider|{api.search.images:sunsets}}', result: 'Which search engine was used, like `BING`.'},
    ],
    notes: [
      'Uses the image search provider of the person running the tag (`/settings set search-provider`), then the server\'s, then Google.',
      'Counts against the network request limit. Repeating the same query in one run (here or in {search.images}) reuses the cached result without counting again.',
      'SafeSearch is enabled unless the channel allows NSFW content.',
      'An empty query outputs nothing.',
    ],
  },
  {
    id: 'API_SEARCH_IMGUR',
    names: ['api.search.imgur'],
    category: 'search',
    summary: 'Searches Imgur and outputs the raw results as JSON.',
    description: 'Outputs an object like `{"amount": number, "results": [...]}` where each result has `id`, `url`, `thumbnail`, `type`, `views`, `likes`, `dislikes` and `points`.',
    syntax: '{api.search.imgur:query}',
    args: [
      {name: 'query', description: 'The search query (only the first 1024 characters are used).'},
    ],
    examples: [
      {code: '{traversejson:results[0].url|{api.search.imgur:funny dogs}}', result: 'The URL of the first Imgur result.'},
    ],
    notes: [
      'Counts against the network request limit. Repeating the same query in one run reuses the cached result without counting again.',
      'An empty query outputs nothing.',
    ],
  },
  {
    id: 'API_SEARCH_REDDIT',
    names: ['api.search.reddit'],
    category: 'search',
    summary: 'Searches Reddit posts and outputs the results as JSON.',
    description: 'Outputs an object like `{"results": [...]}` where each post has `title`, `author`, `subreddit`, `url` (the post\'s link), `score`, `num_comments`, `created_utc` (unix seconds), `selftext` (cut to 1000 characters), `is_video` and `over_18`.',
    syntax: '{api.search.reddit:query|subreddit?}',
    args: [
      {name: 'query', description: 'The search query (only the first 1024 characters are used).'},
      {name: 'subreddit', description: 'Optional. Only search inside this subreddit, with or without `r/` (up to 20 characters).', optional: true},
    ],
    examples: [
      {code: '{traversejson:results[0].title|{api.search.reddit:best pizza}}', result: 'The title of the top post.'},
      {code: '{traversejson:results[0].url|{api.search.reddit:new update|discordapp}}', result: 'The link to the top post in r/discordapp.'},
    ],
    notes: [
      'Counts against the network request limit. Repeating the same search in one run reuses the cached result without counting again.',
      'NSFW posts are left out unless the channel allows NSFW content.',
      'Image and video links are not included, link to the post instead.',
      'An empty query outputs nothing.',
    ],
  },
  {
    id: 'API_SEARCH_STEAM',
    names: ['api.search.steam'],
    category: 'search',
    summary: 'Searches Steam Community for users and outputs the results as JSON.',
    description: 'Outputs an object like `{"count": number, "results": [...]}`, where `count` is the total number of matches. Each result has `username`, `url`, `avatar_url`, `real_name`, `country`, `country_flag_url`, `custom_url`, `past_names`, `steam_id` and `steam_id_64`. It finds accounts, not games.',
    syntax: '{api.search.steam:query}',
    args: [
      {name: 'query', description: 'The name to search for (only the first 1024 characters are used).'},
    ],
    examples: [
      {code: '{traversejson:results[0].url|{api.search.steam:NotSoSuper}}', result: 'The profile link of the best match.'},
    ],
    notes: [
      'Counts against the network request limit. Repeating the same search in one run reuses the cached result without counting again.',
      'An empty query outputs nothing.',
    ],
  },
  {
    id: 'API_SEARCH_TAGS',
    names: ['api.search.tags'],
    category: 'search',
    summary: 'Searches the public Tag Directory and outputs the results as JSON.',
    description: 'Outputs an object like `{"count": number, "tags": [...]}` with up to 10 directory tags matching the query by title, description or name. Each one has `id`, `name`, `title`, `description` (the first 200 characters), `category`, `uses`, `servers` and `verified`. Run one with `tag <id>`.',
    syntax: '{api.search.tags:query}',
    args: [
      {name: 'query', description: 'What to search for.'},
    ],
    examples: [
      {code: '{traversejson:tags[0].id|{api.search.tags:8ball}}', result: 'The ID of the best match for "8ball".'},
    ],
    notes: [
      'NSFW tags only show up in NSFW channels.',
      'The same query only counts against the network request limit once per run.',
      'An empty query outputs nothing.',
    ],
  },
  {
    id: 'API_SEARCH_URBAN',
    names: ['api.search.urban'],
    category: 'search',
    summary: 'Looks up Urban Dictionary definitions of a word and outputs them as JSON.',
    description: 'Outputs an array of definitions, the top one first. Each has `word`, `definition`, `example`, `author`, `thumbs_up`, `thumbs_down`, `written_on`, `permalink`, `defid` and `sound_urls`. Words in `[brackets]` are links to other definitions.',
    syntax: '{api.search.urban:term?}',
    args: [
      {name: 'term', description: 'Optional. The word to define (only the first 1024 characters are used). Leave it empty for random definitions.', optional: true},
    ],
    examples: [
      {code: '{traversejson:[0].definition|{api.search.urban:yeet}}', result: 'The top definition of "yeet".'},
      {code: '{traversejson:[0].word|{api.search.urban}}', result: 'A random word from Urban Dictionary.'},
    ],
    notes: [
      'Counts against the network request limit. Repeating the same term in one run reuses the cached result without counting again, random definitions are never cached.',
      'Outputs `[]` if nothing was found.',
    ],
  },
  {
    id: 'API_SEARCH_WEB',
    names: ['api.search.web'],
    category: 'search',
    summary: 'Searches the web with your search provider and outputs the results as JSON.',
    description: 'Outputs an object like `{"provider": "DUCK_DUCK_GO", "results": [...]}` with up to 10 results, each with `title`, `url` and `description`. The same fields whichever provider is used.',
    syntax: '{api.search.web:query}',
    args: [
      {name: 'query', description: 'The search query (only the first 1024 characters are used).'},
    ],
    examples: [
      {code: '{traversejson:results[0].url|{api.search.web:notsobot}}', result: 'The URL of the first result.'},
      {code: '{traversejson:results[0].description|{api.search.web:weather in tokyo}}', result: 'The first result\'s snippet.'},
    ],
    notes: [
      'Uses the web search provider of the person running the tag (`/settings set search-provider`), then the server\'s, then DuckDuckGo.',
      'Counts against the network request limit. Repeating the same query in one run (here or in {search.web}) reuses the cached result without counting again.',
      'SafeSearch is enabled unless the channel allows NSFW content.',
      'An empty query outputs nothing.',
    ],
  },
  {
    id: 'API_SEARCH_WIKIHOW',
    names: ['api.search.wikihow'],
    category: 'search',
    summary: 'Searches wikiHow articles, or gets a random one with its steps, as JSON.',
    description: 'With a query, outputs an array of articles that have `title`, `url`, `views`, `updated`, `thumbnail` and `badge`. Without a query, outputs one random article with `title`, `description`, `url`, `rating` and `methods`, where each method has a `title` and its `steps` (`text`, `image`, `url`).',
    syntax: '{api.search.wikihow:query?}',
    args: [
      {name: 'query', description: 'Optional. The search query (only the first 1024 characters are used). Leave it empty for a random article.', optional: true},
    ],
    examples: [
      {code: '{traversejson:[0].url|{api.search.wikihow:tie a tie}}', result: 'The link to the best matching article.'},
      {code: '{traversejson:methods[0].steps[0].text|{api.search.wikihow}}', result: 'The first step of a random article.'},
    ],
    notes: [
      'Counts against the network request limit. Repeating the same query in one run reuses the cached result without counting again, a random article is never cached.',
    ],
  },
  {
    id: 'API_SEARCH_WOLFRAM_ALPHA',
    names: ['api.search.wolframalpha'],
    category: 'search',
    summary: 'Asks WolframAlpha a question and outputs its answer as JSON.',
    description: 'Outputs an object like `{"fields": [...], "images": [...], "url": string}`. Each field is one of WolframAlpha\'s answer sections, with a `name` and a text `value`. The first is usually `Input interpretation` and the second `Result`. `images` are the rendered sections, and `url` links to the full answer.',
    syntax: '{api.search.wolframalpha:query}',
    args: [
      {name: 'query', description: 'The question, math or conversion (only the first 1024 characters are used).'},
    ],
    examples: [
      {code: '{traversejson:fields[1].value|{api.search.wolframalpha:5 miles in km}}', result: 'The converted distance.'},
      {code: '{traversejson:fields[1].value|{api.search.wolframalpha:integrate x^2}}', result: 'The integral, as text.'},
    ],
    notes: [
      'Counts against the network request limit. Repeating the same query in one run reuses the cached result without counting again.',
      '`fields` and `images` are empty if WolframAlpha didn\'t understand the query.',
      'An empty query outputs nothing.',
    ],
  },
  {
    id: 'API_UTILITIES_EXIF',
    names: ['api.utilities.exif'],
    category: 'media',
    summary: 'Reads an image, audio or video\'s metadata and outputs it as JSON.',
    description: 'Outputs an object like `{"metadata": {...}, "channels": {...}, "exif": [...]}`. `metadata` has the `mimetype`, `width`, `height`, `size` (bytes), `duration` and `frames`. `channels` has the `image`, `video` and `audio` streams with their codecs, bitrates, frame rates and sample rates (an animated image\'s frame `delay`s, `loop` and gif `comment` too). `exif` is the photo\'s EXIF fields, each with a `name`, `value` and `description`. With no argument, the last media in the chat is used.',
    syntax: '{api.utilities.exif[:url]}',
    args: [
      {name: 'url', description: 'A media url, user, or emoji. Defaults to the last media in the chat.', optional: true},
    ],
    examples: [
      {code: '{traversejson:metadata.mimetype|{api.utilities.exif}}', result: 'The type of the last media, like `image/png`.'},
      {code: '{traversejson:channels.video[0].frames_per_second|{api.utilities.exif}}', result: 'The frame rate of the last video.'},
    ],
    notes: [
      'Counts against the network request limit twice, once to find the media and once to read it. Reading the same media again in one run reuses the cached result.',
      'Durations and frame delays are in milliseconds.',
      'Throws an error if no media can be found.',
    ],
  },
  {
    id: 'API_UTILITIES_LOCATIONS',
    names: ['api.utilities.locations'],
    category: 'search',
    summary: 'Looks up places matching a query and outputs the results as JSON.',
    description: 'Outputs an object like `{"count": number, "results": [...]}`. Each result has `name`, `name_official`, `latitude`, `longitude`, `urls` and an `address` object (`full`, `city`, `state`, `country`, `country_code`, `zipcode`, and more).',
    syntax: '{api.utilities.locations:query}',
    args: [
      {name: 'query', description: 'The place to look up (only the first 1024 characters are used).'},
    ],
    examples: [
      {code: '{traversejson:results[0].address.full|{api.utilities.locations:eiffel tower}}', result: 'The full address of the best match.'},
    ],
    notes: [
      'Counts against the network request limit. Repeating the same query in one run reuses the cached result without counting again.',
      'An empty query outputs nothing.',
    ],
  },
  {
    id: 'API_UTILITIES_QR_CREATE',
    names: ['api.utilities.qr.create'],
    category: 'network',
    summary: 'Attaches a QR code image of some text.',
    description: 'Adds the QR code as a file attachment on the tag\'s output.',
    syntax: '{api.utilities.qr.create:text}',
    args: [
      {name: 'text', description: 'The text or url to encode.'},
    ],
    examples: [
      {code: '{api.utilities.qr.create:https://notsobot.com}', result: 'Attaches a QR code that opens the NotSoBot site.'},
    ],
    notes: [
      'Counts against the attachment limit and the network request limit.',
      'An empty argument outputs nothing.',
    ],
  },
  {
    id: 'API_UTILITIES_QR_SCAN',
    names: ['api.utilities.qr.scan'],
    category: 'network',
    summary: 'Scans an image for QR codes and outputs the results as JSON.',
    description: 'Outputs an object like `{"results": [{"data": string, "type": string}]}`. With no argument, the last image in the chat is used.',
    syntax: '{api.utilities.qr.scan[:url]}',
    args: [
      {name: 'url', description: 'An image url, user, or emoji. Defaults to the last image in the chat.', optional: true},
    ],
    examples: [
      {code: '{traversejson:results[0].data|{api.utilities.qr.scan}}', result: 'The contents of the first QR code found.'},
    ],
    notes: [
      'Counts against the network request limit.',
      'Throws an error if no image can be found.',
    ],
  },
  {
    id: 'API_UTILITIES_SCREENSHOT',
    names: ['api.utilities.screenshot'],
    category: 'network',
    summary: 'Attaches a screenshot of a website.',
    description: 'Adds the screenshot as a file attachment on the tag\'s output. NSFW sites are blocked unless the channel is marked NSFW.',
    syntax: '{api.utilities.screenshot:url[|browser]}',
    args: [
      {name: 'url', description: 'The website to screenshot.'},
      {name: 'browser', description: '`chrome` (default) or `firefox` (case-insensitive). Firefox can get past more bot checks but has no WebGL. Only treated as the browser if the last `|` part is one of these; otherwise it stays part of the url.', optional: true},
    ],
    examples: [
      {code: '{api.utilities.screenshot:https://notsobot.com}', result: 'Attaches a screenshot of the NotSoBot site.'},
      {code: '{api.utilities.screenshot:https://notsobot.com|firefox}', result: 'The same, taken with Firefox.'},
    ],
    notes: [
      'Counts against the attachment limit and the network request limit.',
      'An empty argument outputs nothing.',
    ],
  },
  {
    id: 'API_UTILITIES_WEATHER',
    names: ['api.utilities.weather'],
    category: 'search',
    summary: 'Gets the weather for a location and outputs the raw data as JSON.',
    description: 'Outputs an object with `location` (same shape as a {api.utilities.locations} result), `timezone`, `thumbnail` and `weather`. `weather.current` includes `temperature`, `feels_like`, `humidity`, `wind`, `conditions` and more, and `weather.daily` holds the forecast, one entry per day. Each day\'s `rain` is the expected rain amount in millimeters (0 when none). All times, such as `timestamp`, `sunrise` and `sunset`, are Unix timestamps in seconds.',
    syntax: '{api.utilities.weather:query[|units]}',
    args: [
      {name: 'query', description: 'The location (only the first 1024 characters are used).'},
      {name: 'units', description: '`metric` or `imperial` (case-insensitive). Only treated as units if the last `|` part is one of these; otherwise it stays part of the query.', optional: true},
    ],
    examples: [
      {code: '{traversejson:weather.current.temperature|{api.utilities.weather:London|metric}}', result: 'The current temperature in London in Celsius.'},
      {code: '{traversejson:weather.current.conditions[0].title|{api.utilities.weather:New York}}', result: 'Something like "Clouds".'},
    ],
    notes: [
      'Counts against the network request limit. Repeating the same query with the same units in one run reuses the cached result without counting again.',
      'An empty argument outputs nothing.',
    ],
  },
  {
    id: 'ARG',
    names: ['arg'],
    category: 'arguments',
    summary: 'Outputs a single argument passed to the tag.',
    description: 'Arguments are the text after the tag name, split on spaces. Words wrapped in quotes count as one argument, so `"hello world"` is a single argument (without the quotes).',
    syntax: '{arg[:index]}',
    args: [
      {name: 'index', description: 'Zero-based argument index, defaults to 0. Negative numbers count from the end (-1 is the last argument).', optional: true},
    ],
    examples: [
      {code: '{arg}', result: 'With `.t mytag apple banana`, outputs "apple".'},
      {code: '{arg:1}', result: 'With `.t mytag apple banana`, outputs "banana".'},
      {code: '{arg:-1}', result: 'The last argument.'},
    ],
    notes: [
      'If the index is out of range, nothing is output.',
      'If the index is not a number, the function is left as-is in the output.',
    ],
  },
  {
    id: 'ARG_SAFE',
    names: ['argsafe'],
    category: 'arguments',
    summary: 'Like {arg}, but escapes any `|` in the argument so it can be safely passed into other functions.',
    description: 'Every unescaped `|` becomes `\\|`, so a user typing a pipe will not accidentally split the arguments of the function you feed it into.',
    syntax: '{argsafe[:index]}',
    args: [
      {name: 'index', description: 'Zero-based argument index, defaults to 0. Negative numbers count from the end.', optional: true},
    ],
    examples: [
      {code: '{set:word|{argsafe}}', result: 'Stores the first argument in a variable, even if it contains `|`.'},
    ],
    notes: [
      'If the index is out of range, nothing is output.',
      'If the index is not a number, the function is left as-is in the output.',
    ],
  },
  {
    id: 'ARGS',
    names: ['args'],
    category: 'arguments',
    summary: 'Outputs all of the tag\'s arguments, or a range of them.',
    description: 'With no argument it outputs the raw argument text exactly as typed. With a range, it takes a slice of the parsed argument list and joins it with single spaces.',
    syntax: '{args[:start[|end]]}',
    args: [
      {name: 'start', description: 'Zero-based index to start from, defaults to 0. Negative numbers count from the end.', optional: true},
      {name: 'end', description: 'Index to stop before (exclusive), defaults to the number of arguments. Negative numbers count from the end.', optional: true},
    ],
    examples: [
      {code: '{args}', result: 'With `.t mytag one two three`, outputs "one two three".'},
      {code: '{args:1}', result: 'Everything except the first argument: "two three".'},
      {code: '{args:0|-1}', result: 'Everything except the last argument: "one two".'},
    ],
    notes: [
      'If `start` is not a number, the function is left as-is in the output.',
      'When a range is used, quoted arguments lose their quotes and spacing is normalised to single spaces.',
    ],
  },
  {
    id: 'ARGS_LEN',
    names: ['argslen'],
    category: 'arguments',
    summary: 'Outputs how many arguments were passed to the tag.',
    syntax: '{argslen}',
    examples: [
      {code: '{argslen}', result: 'With `.t mytag one "two three"`, outputs "2".'},
      {code: '{if:{argslen}|=|0|then:Give me something!|else:You said {args}}', result: 'Prompts the user when no arguments are given.'},
    ],
    notes: [
      'Quoted text counts as one argument.',
    ],
  },
  {
    id: 'ARGS_SAFE',
    names: ['argssafe'],
    category: 'arguments',
    summary: 'Like {args}, but escapes any `|` so the text can be safely passed into other functions.',
    syntax: '{argssafe[:start[|end]]}',
    args: [
      {name: 'start', description: 'Zero-based index to start from, defaults to 0. Negative numbers count from the end.', optional: true},
      {name: 'end', description: 'Index to stop before (exclusive), defaults to the number of arguments. Negative numbers count from the end.', optional: true},
    ],
    examples: [
      {code: '{set:input|{argssafe}}', result: 'Stores all the arguments in a variable, even if they contain `|`.'},
      {code: '{argssafe:1}', result: 'Every argument after the first, with pipes escaped.'},
    ],
    notes: [
      'If `start` is not a number, the function is left as-is in the output.',
    ],
  },
  {
    id: 'ATTACHMENT',
    names: ['attachment', 'attach', 'file'],
    category: 'media',
    summary: 'Downloads a URL and attaches it as a file to the tag\'s message.',
    description: 'Besides normal URLs, you can pass a user mention or ID (attaches their avatar) or an emoji (custom or unicode). URLs without `http(s)://` get `https://` added.\n\nAttached files can later be referenced in {ai} and code functions as `FILE_1`, `FILE_2`, etc.',
    syntax: '{attach:url[|filename[|description]]}',
    args: [
      {name: 'url', description: 'The URL, user, or emoji to download.'},
      {name: 'filename', description: 'Name to give the file. Defaults to the name from the download.', optional: true},
      {name: 'description', description: 'Alt text for the file. Everything after the second `|` is used.', optional: true},
    ],
    examples: [
      {code: '{attach:https://cdn.nsb.gg/assets/samples/b1.png}', result: 'Sends b1.png along with the message.'},
      {code: '{attach:{avatar}|me.png|My avatar}', result: 'Attaches your avatar as me.png with alt text.'},
    ],
    notes: [
      'Counts against the network request limit. Attaching the same URL again in one run reuses the download without counting again.',
      'Up to 10 attachments per run by default; going over throws an error. If attachments are disabled for this run, the function is left as-is.',
      'Each file must fit within the upload size limit of the server/channel, or an error is thrown.',
      'Downloads use SafeSearch-style filtering unless the channel allows NSFW content.',
      'An invalid URL throws an error.',
    ],
  },
  {
    id: 'ATTACHMENT_LAST',
    names: ['last_attachment', 'lastattachment', 'lattachment', 'lattach'],
    category: 'media',
    summary: 'Outputs the URL of the most recent image.',
    description: 'Looks for an image in the triggering message first, then the message it replies to, then recent messages in the channel. For slash commands, an attached file is used.',
    syntax: '{lastattachment}',
    examples: [
      {code: '{lastattachment}', result: 'Something like "https://cdn.discordapp.com/attachments/.../image.png".'},
      {code: '{attach:{lastattachment}|again.png}', result: 'Re-uploads the last image as again.png.'},
    ],
    notes: [
      'Always counts against the network request limit.',
      'Outputs nothing if no image is found. Any argument is ignored.',
    ],
  },
  {
    id: 'ATTACHMENT_SPOILER',
    names: ['attachmentspoiler', 'attachspoiler', 'filespoiler'],
    category: 'media',
    summary: 'Same as {attach}, but the file is marked as a spoiler.',
    syntax: '{attachspoiler:url[|filename[|description]]}',
    args: [
      {name: 'url', description: 'The URL, user, or emoji to download.'},
      {name: 'filename', description: 'Name to give the file. Defaults to the name from the download.', optional: true},
      {name: 'description', description: 'Alt text for the file.', optional: true},
    ],
    examples: [
      {code: '{attachspoiler:https://cdn.nsb.gg/assets/samples/face.png}', result: 'Sends the image hidden behind a spoiler.'},
    ],
    notes: [
      'Shares all limits and behaviour with {attach}.',
    ],
  },
  {
    id: 'ATTACHMENT_TEXT',
    names: ['attachmenttext', 'attachtext', 'filetext'],
    category: 'media',
    summary: 'Attaches the given text as a .txt file.',
    description: 'The first file is named `content.txt`; if other files are already attached, it becomes `content.2.txt`, `content.3.txt`, etc. The whole argument is used as the file content, including any `|`.',
    syntax: '{attachtext:text}',
    args: [
      {name: 'text', description: 'The content of the text file.'},
    ],
    examples: [
      {code: '{attachtext:{args}}', result: 'Sends the arguments as content.txt.'},
    ],
    notes: [
      'Does not use a network request.',
      'Counts toward the attachment limit (10 per run by default). If attachments are disabled for this run, the function is left as-is.',
      'The text must fit within the upload size limit, or an error is thrown.',
    ],
  },
  {
    id: 'ATTACHMENT_VOICE',
    names: ['attachmentvoice', 'attachvoice', 'filevoice'],
    category: 'media',
    summary: 'Downloads audio or video from a URL and attaches it as a Discord voice message.',
    description: 'The audio is extracted and converted to OGG with a waveform, so it shows up like a voice message.',
    syntax: '{attachvoice:url[|filename]}',
    args: [
      {name: 'url', description: 'URL of the audio or video to use.'},
      {name: 'filename', description: 'Name to give the file. Everything after the first `|` is used.', optional: true},
    ],
    examples: [
      {code: '{attachvoice:https://cdn.nsb.gg/assets/samples/voice.mp3}', result: 'Sends voice.mp3 as a voice message.'},
    ],
    notes: [
      'Always counts against the network request limit (not cached).',
      'Counts toward the attachment limit (10 per run by default). If attachments are disabled for this run, the function is left as-is.',
      'The result must fit within the upload size limit, or an error is thrown.',
    ],
  },
  {
    id: 'AVATAR',
    names: ['avatar'],
    category: 'user',
    summary: 'Outputs a user\'s avatar URL (1024px).',
    syntax: '{avatar[:user]}',
    args: [
      {name: 'user', description: 'A mention, ID, or name to look up. Defaults to whoever used the tag.', optional: true},
    ],
    examples: [
      {code: '{avatar}', result: 'Your avatar URL.'},
      {code: '{avatar:439205512425504771}', result: 'The avatar URL of that user.'},
      {code: '{attach:{avatar:{arg}}}', result: 'Attaches the avatar of the user named in the first argument.'},
    ],
    notes: [
      'Looking up a user counts against the network request limit; using it with no argument does not.',
      'Outputs nothing if the user cannot be found.',
    ],
  },
  {
    id: 'CHANNEL',
    names: ['channel'],
    category: 'server',
    summary: 'Outputs a channel\'s name.',
    syntax: '{channel[:channel]}',
    args: [
      {name: 'channel', description: 'A channel mention, ID, or name in this server. Defaults to the current channel.', optional: true},
    ],
    examples: [
      {code: '{channel}', result: 'Something like "general".'},
      {code: '{channel:560595518129045504}', result: 'The name of that channel.'},
    ],
    notes: [
      'In DMs (with no argument), outputs "Direct Message".',
      'Only channels from the current server are found. Names are matched case-insensitively (starts-with first, then contains).',
      'Outputs nothing if no channel is found.',
    ],
  },
  {
    id: 'CHANNEL_ID',
    names: ['channelid'],
    category: 'server',
    summary: 'Outputs a channel\'s ID.',
    syntax: '{channelid[:channel]}',
    args: [
      {name: 'channel', description: 'A channel mention, ID, or name in this server. Defaults to the current channel.', optional: true},
    ],
    examples: [
      {code: '{channelid}', result: 'The current channel\'s ID, e.g. "560595518129045504".'},
      {code: '{channelid:general}', result: 'The ID of the first channel matching "general".'},
    ],
    notes: [
      'Only channels from the current server are found. Names are matched case-insensitively.',
      'Outputs nothing if no channel is found.',
    ],
  },
  {
    id: 'CHANNEL_MENTION',
    names: ['channelmention'],
    category: 'server',
    summary: 'Outputs a clickable mention of a channel.',
    syntax: '{channelmention[:channel]}',
    args: [
      {name: 'channel', description: 'A channel mention, ID, or name in this server. Defaults to the current channel.', optional: true},
    ],
    examples: [
      {code: '{channelmention}', result: 'A mention of the current channel, like <#560595518129045504>.'},
      {code: 'Please read {channelmention:rules}!', result: 'Mentions the rules channel.'},
    ],
    notes: [
      'Only channels from the current server are found. Names are matched case-insensitively.',
      'Outputs nothing if no channel is found.',
    ],
  },
  {
    id: 'CHANNEL_RANDOM',
    names: ['randchannel'],
    category: 'rng',
    summary: 'Outputs the name of a random channel in the server.',
    syntax: '{randchannel}',
    examples: [
      {code: 'Go hang out in #{randchannel}!', result: 'Something like "Go hang out in #memes!".'},
    ],
    notes: [
      'Picks from every channel the bot knows about in the server, which can include categories and voice channels.',
      'In DMs, outputs "Direct Message".',
    ],
  },
  {
    id: 'COMPONENT_JSON',
    names: ['componentjson'],
    category: 'output',
    summary: 'Adds a message component (buttons, select menus, containers, etc.) from JSON.',
    description: 'The argument is a Discord component object in JSON, optionally wrapped in a code block. Tagscript inside it is parsed first, then the JSON is read and added to the message. Supported types include action rows, buttons, select menus, containers, sections, text displays, thumbnails, media galleries, files and separators.\n\nButtons need a `label` or a `url` (a URL makes it a link button), and can have a `run` string of tagscript to execute when pressed.',
    syntax: '{componentjson:json}',
    args: [
      {name: 'json', description: 'A single component object as JSON.'},
    ],
    examples: [
      {code: '{componentjson:{"type": 1, "components": [{"type": 2, "label": "Click me", "run": "You clicked it!"}]}}', result: 'Adds an action row with one button.'},
      {code: '{componentjson:{"type": 2, "label": "Docs", "url": "https://notsobot.com"}}', result: 'Adds a link button.'},
    ],
    notes: [
      'Invalid JSON, or JSON that is not an object, throws an error.',
      '{newline} inside a JSON string becomes a real line break.',
      'Up to 5 action rows or 25 loose buttons per message, and you cannot mix action rows with loose buttons.',
      'Action rows hold 1–5 components; containers hold 1–40.',
      'Use type 24 at the top level or in a container for 1–10 expandable items. Give each a `label`, a nonempty `components` list and optionally `"expanded": true`. Expandable items cannot nest.',
      'Place a type 25 menu in an action row or as a section accessory. Divide up to eight type 26 actions into `groups`. On paginated tags, use only links in the menu.',
      'A button or menu action with `run` can open a color picker. Set `"color_picker": true` or use `"color_picker": {"default": 6970061}` for an initial RGB value from 0 to 16777215. Read the selected hex color with `{traversejson:0|{get:__values}}` inside the script.',
      'Buttons and select menu options take an `emoji`: one unicode emoji, or a custom emoji as `{"id": "...", "name": "..."}`. A button can have just an emoji.',
      'NotSoAI\'s replies can use `ai` instead of `run`: pressing the button (or picking from the select menu, `{values}` is what was picked) sends that text to NotSoAI as your next message in the conversation. `ai_input` on a button opens a text box and sends what you type. Only the person who asked can press them, a press turns off the message\'s other components unless `"once": false`, and they work for ten minutes. Tags can\'t use them.',
    ],
  },
  {
    id: 'COMPONENTS_ON_TIMEOUT',
    names: ['componentsontimeout'],
    category: 'output',
    summary: 'Sets tagscript that runs when the message\'s components expire.',
    description: 'The argument is stored as-is (it is not parsed right away) and is run once the components time out.',
    syntax: '{componentsontimeout:tagscript}',
    args: [
      {name: 'tagscript', description: 'The tagscript to run on timeout.'},
    ],
    examples: [
      {code: '{componentsontimeout:Too slow! The buttons expired.}', result: 'Shows that text once the buttons stop working.'},
    ],
    notes: [
      'Only one timeout script is kept; using this again replaces the previous one.',
      'An empty argument leaves the function as-is in the output.',
    ],
  },
];
