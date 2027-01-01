// FAQ content. Answers use a tiny markup that FaqPage renders:
//   `code`, [label](url or /path), blank line = new paragraph, lines starting with "- " = list.
// Facts here are checked against notsobot.ts (prefixes, permissions, settings) as of the category rework.
// The limits section mirrors notsobot.api's `utilities/constants/limits.py` (where they're enforced), keep them in sync.
// Other languages are faq.<language>.ts, keyed by these ids; keep them in step when an answer changes.

import { queryOptions } from '@tanstack/react-query';

import { Languages, type Language } from '@/i18n/languages';


export type FaqSectionId = 'start' | 'commands' | 'server' | 'limits' | 'premium' | 'privacy';

export interface FaqSection {
  id: FaqSectionId,
  title: string,
  description: string,
}

export interface FaqQuestion {
  id: string,
  section: FaqSectionId,
  question: string,
  answer: string,
}


export const FAQ_SECTIONS: Array<FaqSection> = [
  {id: 'start', title: 'Getting Started', description: 'Adding the bot and running your first command.'},
  {id: 'commands', title: 'Commands & Media', description: 'Images, videos, downloads and file limits.'},
  {id: 'server', title: 'Server Setup', description: 'Prefixes, permissions, restrictions and logging.'},
  {id: 'limits', title: 'Limits', description: 'How many tags, reminders and server settings you can have.'},
  {id: 'premium', title: 'Premium & AI', description: 'NotSoPremium tiers and NotSoAI.'},
  {id: 'privacy', title: 'Privacy & Support', description: 'Your data and where to get help.'},
];


export const FAQ_QUESTIONS: Array<FaqQuestion> = [
  // getting started
  {
    id: 'add-to-server',
    section: 'start',
    question: 'How do I add NotSoBot to my server?',
    answer: 'Use the [Add to Discord](/invite?src=faq) button and pick your server. You need the **Manage Server** permission in that server to add bots.\n\nOnce it joins, type `/` in any channel to browse its slash commands, or try `@NotSoBot help`.',
  },
  {
    id: 'use-without-server',
    section: 'start',
    question: 'Can I use NotSoBot without adding it to a server?',
    answer: 'Yes. You can add NotSoBot to your Discord account instead of a server. Its slash commands and right-click menu commands (like **Download** or **OCR** on a message) then work in DMs and in servers that allow external apps.\n\nPrefix commands like `.magik` only work in servers the bot has been added to and in your DMs with NotSoBot.',
  },
  {
    id: 'how-to-run-commands',
    section: 'start',
    question: 'How do I run a command?',
    answer: 'There are three ways:\n\n- Use slash commands by typing `/` and picking one\n- Mention the bot, like `@NotSoBot magik`\n- Type the prefix and the command name, like `.magik` (the default prefix is `.`). Prefix commands end on January 1, 2027, since Discord requires bots to use slash commands; the other two ways keep working\n\nThe [command list](/commands) shows every command, its usage and examples.',
  },
  {
    id: 'telegram-commands',
    section: 'start',
    question: 'Which Telegram commands can I use?',
    answer: 'Open `/help` to browse command groups or try `/help audio`. Existing shortcuts work too. Use `/rooms` to browse games and `/merge` to request a Discord community merge. Both owners must approve.\n\nReply to a voice message with `/transcribe -file srt` for a transcript and timed subtitles. Use `/autosubtitle -from ja` to caption Japanese speech or `/p1280` to remix a photo or video.\n\nRun a tag with `/tag show hello Alice` or browse with `/tag list`. Set a reminder with `/remind 10m stretch`. In private, use `/stars` to see available offers for your linked account.\n\nTry `/wiki Saturn` or `/search wikipedia Saturn` to look up an article. Tap a section to see its facts in the same message.\n\nSearch with `/image` or `/youtube`. Use the arrows to browse, tap **#** to jump to a page or tap the title to open the source. Reply to a photo with `/caption Hello` or `/edit brighten the sky`. Use `/select` to reuse media and `/select clear` to clear it. Without an input or reply, the bot tries your selection, then compatible media from the last 15 minutes in this topic.\n\nIn groups, open `/moderation` for admin tools or `/warnings` to read warnings. Use `/wordcloud` for recent messages the bot has seen in this topic. Reply to media with `/eyes` to choose an effect or `/overlay` to browse flags and stickers.',
  },
  {
    id: 'not-responding',
    section: 'start',
    question: 'The bot isn\'t responding to my commands. What\'s wrong?',
    answer: 'Usually it\'s one of these:\n\n- **Missing permissions.** NotSoBot needs View Channel, Send Messages, Embed Links, Attach Files and Read Message History in that channel. Run `/help-permissions-check` to find out what\'s missing.\n- **A different prefix.** The server may have set a custom prefix, which replaces `.`. Mention the bot (`@NotSoBot prefixes`) to see which ones are active.\n- **The channel, your role or the command is restricted.** Server admins can limit where and by whom the bot is used (see [Server Setup](#section-server)).',
  },

  // commands & media
  {
    id: 'image-input',
    section: 'commands',
    question: 'How do I use an image command on a specific picture?',
    answer: 'Image and video commands take their input from, in order of preference:\n\n- A file attached to your message\n- A message you\'re replying to\n- A URL, a custom emoji, or a user (for their avatar), like `.magik @someone`\n\nSlash commands can\'t reply to a message, so for those right-click (or long-press) it and choose **Apps → Select Message**. For 5 minutes, commands you run without media, and `/fake` or `/fake-post` commands without input, use that message, in any server or DM, even ones without NotSoBot. Use `^` in text commands (or `message: ^`) to pull its text or quote it alongside new text. Choose it again on the same message to clear it.\n\nIf you don\'t give it anything, NotSoBot uses the most recent image or video in the channel.',
  },
  {
    id: 'chain-effects',
    section: 'commands',
    question: 'Can I apply several effects at once?',
    answer: 'Yes, with `/media-aiv pipe` (or `.pipe`). Separate the commands with semicolons, for example `/media-aiv pipe commands:flip; flop` or `.pipe flip; flop`. Up to 10 commands can be chained, or 5 when one of them has to run on its own, and each one runs on the result of the one before it.\n\nTry `.pipe dither -size 3; ribbedglass -s 40` on an image or video. On Telegram, use `/pipe` with the same steps. To keep the original file quality, put `-document` before the first step.',
  },
  {
    id: 'download-videos',
    section: 'commands',
    question: 'How do I download a video from TikTok or Instagram?',
    answer: 'Use `/download` with the link, or right-click (or long-press) a message containing a link and choose **Apps → Download**. The prefix form is `.download <url>`.\n\nTo change the default video quality for your downloads, use `/settings set download-quality`.',
  },
  {
    id: 'files-as-links',
    section: 'commands',
    question: 'Why did I get a link instead of a file?',
    answer: 'When a result is bigger than Discord lets the bot upload, NotSoBot hosts it on [nsb.gg](https://nsb.gg) and sends you a link instead. Those links are temporary: they last 14 days, or up to 28 days with NotSoPremium.\n\nYou can control when this happens with `/settings set file-upload-threshold` and `/settings set file-upload-type`.',
  },
  {
    id: 'undo',
    section: 'commands',
    question: 'How do I delete the bot\'s response to my command?',
    answer: 'Run `/undo` in the same channel to remove the bot\'s responses to your last command, or `/undo amount:5` for your last five. The prefix form is `.undo` (or `.undo 5`).',
  },
  {
    id: 'nsfw',
    section: 'commands',
    question: 'Why was my result blocked, or why can\'t I use NSFW commands?',
    answer: 'NotSoBot scans the media it produces in every channel, age-restricted channels and DMs included, and blocks anything that may be NSFW. Searches always use SafeSearch.\n\nNSFW-specific commands were removed, so marking a channel as age-restricted no longer changes this. If you think a result was blocked by mistake, tell us in the [support server](/support).',
  },

  // server setup
  {
    id: 'ban-appeals',
    section: 'server',
    question: 'How do I appeal a Discord server ban?',
    answer: 'If the server accepts appeals, open Dashboard → Reports → Appeals or use `/bot appeal server:<server ID>`. Allow DMs from NotSoBot and reply to the prompt in Discord. Use Reply again for follow-ups. Server administrators can enable appeals in Settings → Ban appeals and select a staff-only channel. Moderators with Ban Members can use `/moderation appeal` in the appeal thread.',
  },
  {
    id: 'change-prefix',
    section: 'server',
    question: 'How do I change the bot\'s prefix?',
    answer: 'Use `/server prefixes add` to add one, `/server prefixes replace` to swap all of them for a single new one, and `/server prefixes remove` to remove one. These need the **Manage Server** permission. The prefix forms are `.prefixes add <prefix>`, `.prefixes replace <prefix>` and `.prefixes remove <prefix>`.\n\nOnce a server has custom prefixes, the default `.` stops working there. `/server prefixes list` and `@NotSoBot prefixes` both show what\'s active.\n\nEvery prefix, custom ones included, stops working on January 1, 2027, since Discord requires bots to use slash commands. Slash commands and mentioning the bot keep working after that.',
  },
  {
    id: 'restrict-channels',
    section: 'server',
    question: 'How do I limit NotSoBot to certain channels, roles or users?',
    answer: 'Use rules, with `/server-rules` (or `.rules`). Rules covering every command need **Administrator**:\n\n- `/server-rules add action:Block target:everything` then `/server-rules add action:Allow target:everything channels:#bot-commands`: the bot only responds in #bot-commands. With a prefix: `.rules block everything` then `.rules allow everything -channels bot-commands`\n- `/server-rules add action:Block target:everything channels:#general roles:@Muted`: the bot ignores #general and the Muted role. With a prefix: `.rules block everything -channels general -roles Muted`\n\nThe most specific rule wins: a user beats a role, a role beats a channel, and a channel beats the whole server. Run `/server-rules list` (or `.rules`) to see them all, or `/server-rules check` (or `.rules check <command>`) to see which rule decides.',
  },
  {
    id: 'disable-command',
    section: 'server',
    question: 'How do I turn off a specific command or category?',
    answer: 'Use `/server-rules add` with the action set to Block and the command or category as its target, for example `/server-rules add action:Block target:magik` or `/server-rules add action:Block target:category:fun`. Fill in `channels` to only turn it off in certain channels, and `message` to tell people where to go instead. This needs the **Manage Server** permission.\n\nThe prefix form is `.rules block <command or category>`, for example `.rules block magik` or `.rules block category:fun`, with `-channels` and `-message` for the same options: `.rules block fun -channels general -message Fun commands go in #bots`.',
  },
  {
    id: 'loggers',
    section: 'server',
    question: 'Can NotSoBot log what happens in my server?',
    answer: 'Yes. Set up loggers for bans, channels, members, messages, roles, users, voice, moderation (warnings), reports and the decoy channel, for example `/server loggers add type:Messages channel:#message-logs` (or `.loggers add messages -channel message-logs`). Run `/server loggers list` (or `.loggers`) to see what\'s currently being logged and where.',
  },
  {
    id: 'language',
    section: 'server',
    question: 'Can NotSoBot reply in my language?',
    answer: 'Yes, it\'s available in 33 languages. Use `/settings set locale` to pick yours, or `/server set locale` to set the server\'s default.',
  },

  // limits
  {
    id: 'limit-tags',
    section: 'limits',
    question: 'How many tags can I make?',
    answer: 'You can own up to **100,000** tags in total, and up to **10,000** of them in one server. A server can hold up to **500,000** tags from all of its members, and up to **300** of them can be custom commands.\n\nEach tag can also store up to **5** variables and **1** blob (256 KB at most) per scope: global, server, channel and user.',
  },
  {
    id: 'limit-reminders',
    section: 'limits',
    question: 'How many reminders can I have?',
    answer: 'Up to **300** at once, and up to **100** of those in one server.\n\nYou can only set **10** reminders for about the same time (within a minute of each other), and **5** in one server.',
  },
  {
    id: 'limit-server',
    section: 'limits',
    question: 'What are the limits for server settings?',
    answer: '- **Prefixes:** 10\n- **Rules:** 500\n- **Loggers:** 3 of each type (2 message loggers and 2 user loggers), 25 in all\n- **Custom commands:** 300\n- **Warnings:** 100 active ones per member, and up to 10 members in one `warn`\n- **Warning actions:** 10 steps\n- **Auto-warn rules:** 20\n- **Timed bans:** 200 waiting to be lifted',
  },
  {
    id: 'limit-renders',
    section: 'limits',
    question: 'Are there daily or hourly limits on video renders and running code?',
    answer: 'Yes. Any command, project render, MediaScript, or NotSoStudio full export that produces a video format (like MP4 or WebM) and code commands share rolling **24-hour** and **1-hour** allowances per account:\n\n- **Free:** **40 video renders/day** (**15/hr**) and **10 min/day** of code (**5 min/hr**)\n- **Paid premium server:** **50 video renders/day** (**15/hr**) and **15 min/day** of code (**5 min/hr**) for members without personal premium\n- **NotSoPremium / Plus / Max:** up to **800 video renders/day** (**200/hr**) and **4h 10m/day** of code (**1h 20m/hr**)\n\nStill images, animated GIFs and WebPs, audio, Studio previews, and `/download` do not count toward video renders. Short code runs of **3 seconds or under** are free and don’t count toward code runtime, and up to **2** code runs can execute at once. Allowances recover continuously as older uses pass the 1-hour and 24-hour marks. See the [Premium page](/premium) for every tier.',
  },
  {
    id: 'limit-premium',
    section: 'limits',
    question: 'Does premium raise these limits?',
    answer: 'The tag, reminder and server-setting limits above are the same for everyone. NotSoPremium raises media, video render and code limits (file size, command timeouts, daily/hourly video render and code allowances, animated frames and saved fonts), NotSoStudio caps (projects, templates, hub publishes and template storage), and NotSoGames perks (NotSoTickets multipliers and weekly stipends, 15% shop discount and Subscriber Vault cosmetics). Servers with a premium server slot also get a bigger music queue. The [Premium page](/premium) lists them for every tier.',
  },

  // premium & ai
  {
    id: 'premium',
    section: 'premium',
    question: 'What is NotSoPremium?',
    answer: 'NotSoPremium is an optional subscription. Choose monthly or annual billing on the web. You can also subscribe monthly from the Store on NotSoBot’s Discord profile.\n\n- **NotSoPremium**: bigger files, more time for every command and your own custom commands\n- **NotSoPremium Plus**: everything above, plus 2 premium server slots, more cloned voices and NotSoCredits every week for NotSoAI\n- **NotSoPremium Max**: everything above, with twice the NotSoCredits, and the ones you don\'t use roll over\n\nWith **NotSoPremium Plus** or **Max** you can give up to 2 servers (or group DMs) your premium with `/settings premium-servers add` or from the dashboard\'s Premium page, so some premium commands work there for everyone. Owning a server doesn\'t give it premium by itself.\n\nThe [Premium page](/premium) compares every tier side by side.',
  },
  {
    id: 'notsoai',
    section: 'premium',
    question: 'How do I talk to NotSoAI?',
    answer: 'Mention the bot with a message, or reply to one of its messages, and NotSoAI will answer. It runs on NotSoCredits: **NotSoPremium Plus** and **Max** come with some every week (Max gets twice as many), a server gets some from each Max premium server slot on it, and anyone can buy a credit pack in the store to use it without subscribing (or give some to a server with `/settings credits give`). See the [Premium page](/premium) for how far they go. You can set its personality with `/settings set ai-personality`.',
  },

  // privacy & support
  {
    id: 'data',
    section: 'privacy',
    question: 'What data does NotSoBot store about me?',
    answer: 'Your basic Discord profile (ID, username, avatar), the settings you choose, tags you create, and records of which commands you use. The [Privacy Policy](/legal/privacy) has the details.',
  },
  {
    id: 'delete-data',
    section: 'privacy',
    question: 'How do I get my data deleted?',
    answer: 'Log in to the [dashboard](/dashboard/settings#your-data) and use **Delete my data** at the bottom of your settings. You can also email [privacy@notsocompany.com](mailto:privacy@notsocompany.com) from an address you can verify, and include your Discord user ID.',
  },
  {
    id: 'support',
    section: 'privacy',
    question: 'Where do I report a bug or get more help?',
    answer: 'Join the [support server](/support) and ask there. Include the command you ran and what happened, and a screenshot if you can.',
  },
  {
    id: 'created',
    section: 'privacy',
    question: 'When was NotSoBot created?',
    answer: 'April 16, 2016.',
  },
];


// a language's text for every section and question, by id (whatever's missing stays in English)
export interface FaqTranslation {
  sections: Record<FaqSectionId, Omit<FaqSection, 'id'>>,
  questions: Partial<Record<string, Pick<FaqQuestion, 'question' | 'answer'>>>,
}

// English ships with the page, every other language is its own chunk (a language without one is a type error)
const LOADERS: Readonly<Record<Exclude<Language, typeof Languages.ENGLISH>, () => Promise<FaqTranslation>>> = Object.freeze({
  [Languages.SPANISH]: async () => (await import('./faq.es')).FAQ_SPANISH,
  [Languages.PORTUGUESE]: async () => (await import('./faq.pt')).FAQ_PORTUGUESE,
});

export async function loadFaqTranslation(language: Language): Promise<FaqTranslation | null> {
  return (language === Languages.ENGLISH) ? null : LOADERS[language]();
}

// FaqPage's query, also loaded before a page the worker rendered is hydrated (src/lib/pagePreload.ts)
export function faqTranslationQuery(language: Language) {
  return queryOptions({
    queryKey: ['faq-translation', language],
    queryFn: () => loadFaqTranslation(language),
    staleTime: Infinity,
    gcTime: Infinity,
    retry: 1,
  });
}

// null is English
export function localizedFaq(translation: FaqTranslation | null): {sections: Array<FaqSection>, questions: Array<FaqQuestion>} {
  if (!translation) {
    return {sections: FAQ_SECTIONS, questions: FAQ_QUESTIONS};
  }
  return {
    sections: FAQ_SECTIONS.map((section) => ({...section, ...translation.sections[section.id]})),
    questions: FAQ_QUESTIONS.map((question) => ({...question, ...translation.questions[question.id]})),
  };
}


// plain text for searching (markup stripped)
export function faqSearchText(question: FaqQuestion): string {
  return `${question.question} ${question.answer}`
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*]/g, '')
    .toLowerCase();
}
