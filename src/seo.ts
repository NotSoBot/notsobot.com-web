// Every page's title and description, used by both the client (<title>, via src/router.tsx's route handles) and the
// worker (the html served to crawlers and embeds, which don't run javascript). Keep this file free of browser or
// vite-only code (import.meta.env, DOM, React) so worker/index.ts can import it.

import { PAGE_ROUTES } from './routes';


export interface PageMeta {
  // shown as "<title> · NotSoBot", or just "NotSoBot" when left out
  title?: string,
  description: string,
  // only pages marked true are indexed by search engines and listed in /sitemap.xml
  index?: boolean,
}


export const SITE_NAME = 'NotSoBot';

const DASHBOARD_DESCRIPTION = 'Manage your NotSoBot tags, servers and settings.';
const ADMIN_DESCRIPTION = 'NotSoBot staff tools.';

// keyed by the pages' routes (PAGE_ROUTES), so adding a page without its metadata is a type error
export const PAGES: Readonly<Record<keyof typeof PAGE_ROUTES, PageMeta>> = Object.freeze({
  HOME: {
    description: 'NotSoBot is a Discord bot for media manipulation. Distort, deep fry, caption and convert images, gifs, videos and audio, plus search and server tools.',
    index: true,
  },
  AUTH_LOGIN: {title: 'Log In', description: 'Log in to manage your NotSoBot tags, servers and settings.'},
  AUTH_LOGIN_CALLBACK: {title: 'Log In', description: 'Finishing your Discord login.'},
  AUTH_VERIFY_EMAIL: {title: 'Verify Email', description: 'Verify your NotSoBot recovery email address.'},
  AUTH_RESET_PASSWORD: {title: 'Reset Password', description: 'Set a new password for your NotSoBot account.'},
  AUTH_HANDOFF: {title: 'Sign In', description: 'Signing you in to NotSoGames or NotSoStudio with your NotSoBot login.'},
  AUTH_REDIRECT: {description: 'Thanks for adding NotSoBot to your server.'},
  CHANGELOG: {
    title: 'Changelog',
    description: 'What\'s new in NotSoBot: new commands, improvements and fixes, day by day.',
    index: true,
  },
  COMMANDS: {
    title: 'Commands',
    description: 'Browse every NotSoBot command by category, ranked by how often they\'re used this week, with prefix, slash and context menu usage.',
    index: true,
  },
  COMMAND: {title: 'Commands', description: 'A NotSoBot command: what it does, how to use it and how often it\'s used.'},
  COMMAND_TYPE: {title: 'Commands', description: 'A NotSoBot command: what it does, how to use it and how often it\'s used.'},
  DASHBOARD: {title: 'Dashboard', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_APPLICATIONS: {title: 'Applications', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_TAGS: {title: 'Your Tags', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_TAG: {title: 'Tag', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_TAG_EDIT: {title: 'Edit Tag', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_COMMUNITIES: {title: 'Servers', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_COMMUNITY: {title: 'Server', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_SECURITY: {title: 'Security', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_SETTINGS: {title: 'Settings', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_PREMIUM: {title: 'Premium', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_COMMANDS: {title: 'Command History', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_FILES: {title: 'Your Files', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_FONTS: {title: 'Your Fonts', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_AI_MEMORY: {title: 'AI Memory', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_REMINDERS: {title: 'Your Reminders', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_REPORTS: {title: 'Your Reports', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_REPORT: {title: 'Report', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_VOICES: {title: 'Your Voices', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_CHARACTERS: {title: 'Character Vault', description: DASHBOARD_DESCRIPTION},
  DASHBOARD_CHARACTER: {title: 'Character Sheet', description: DASHBOARD_DESCRIPTION},
  CHARACTER_SHOWCASE: {title: 'Character Showcase', description: 'View a 5e SRD character sheet forged on NotSoBot.'},
  DASHBOARD_ADMIN_APPLICATIONS: {title: 'Applications', description: ADMIN_DESCRIPTION},
  DASHBOARD_ADMIN_APPLICATION: {title: 'Application', description: ADMIN_DESCRIPTION},
  DASHBOARD_ADMIN_TAGS: {title: 'Tags', description: ADMIN_DESCRIPTION},
  DASHBOARD_ADMIN_TAG_DIRECTORY: {title: 'Tag Directory', description: ADMIN_DESCRIPTION},
  DASHBOARD_ADMIN_TAG_DIRECTORY_ITEM: {title: 'Directory Tag', description: ADMIN_DESCRIPTION},
  // keep after the directory's two: the worker tests these in order, and `/dashboard/admin/tags/directory` matches it too
  DASHBOARD_ADMIN_TAG: {title: 'Tag', description: ADMIN_DESCRIPTION},
  DASHBOARD_ADMIN_USERS: {title: 'Users', description: ADMIN_DESCRIPTION},
  DASHBOARD_ADMIN_USER: {title: 'User', description: ADMIN_DESCRIPTION},
  DASHBOARD_ADMIN_FLAGS: {title: 'Content Flags', description: ADMIN_DESCRIPTION},
  DASHBOARD_ADMIN_FLAG: {title: 'Content Flag', description: ADMIN_DESCRIPTION},
  DASHBOARD_ADMIN_REPORTS: {title: 'Reports', description: ADMIN_DESCRIPTION},
  DASHBOARD_ADMIN_REPORT: {title: 'Report', description: ADMIN_DESCRIPTION},
  DASHBOARD_ADMIN_COMMUNITIES: {title: 'Communities', description: ADMIN_DESCRIPTION},
  DASHBOARD_ADMIN_COMMUNITY: {title: 'Server', description: ADMIN_DESCRIPTION},
  DASHBOARD_ADMIN_VOICES: {title: 'Voices', description: ADMIN_DESCRIPTION},
  DASHBOARD_OWNER_API_ACCESS: {title: 'API Access', description: ADMIN_DESCRIPTION},
  DASHBOARD_OWNER_CREDITS: {title: 'Credits', description: ADMIN_DESCRIPTION},
  DASHBOARD_OWNER_ENTITLEMENTS: {title: 'Entitlements', description: ADMIN_DESCRIPTION},
  DASHBOARD_OWNER_IDENTITIES: {title: 'Identities', description: ADMIN_DESCRIPTION},
  DASHBOARD_OWNER_STATS: {title: 'Stats', description: ADMIN_DESCRIPTION},
  DASHBOARD_OWNER_VOICE_NODES: {title: 'Voice Nodes', description: ADMIN_DESCRIPTION},
  FAQ: {
    title: 'FAQ',
    description: 'Answers to common NotSoBot questions: adding the bot, running commands, changing the prefix, limiting it to certain channels, premium and your data.',
    index: true,
  },
  FOXBOT: {title: 'Foxbot', description: 'Foxbot on Discord.'},
  GUIDES: {
    title: 'Guides',
    description: 'How to open NotSoBot\'s Discord Activity. The Studio Editor guide is on notsostudio.com and the game guides are on notsogames.com.',
    index: true,
  },
  INVITE: {title: 'Invite', description: 'Add NotSoBot to your Discord server.'},
  LEGAL_PRIVACY: {title: 'Privacy Policy', description: 'How NotSoBot collects, uses and stores your data.', index: true},
  LEGAL_TERMS_OF_SERVICE: {title: 'Terms of Service', description: 'The terms for using NotSoBot and notsobot.com.', index: true},
  PREMIUM: {
    title: 'Premium',
    description: 'What NotSoPremium, Plus and Max unlock: bigger files, longer time limits, custom commands, premium servers, more cloned voices and NotSoAI.',
    index: true,
  },
  STATUS: {title: 'Status', description: 'Live status and quick stats for NotSoBot on Discord and Telegram.', index: true},
  STATUS_DISCORD: {title: 'Discord Status', description: 'Live NotSoBot shard and cluster health on Discord.', index: true},
  STATUS_DISCORD_VOICE: {title: 'Voice Status', description: 'Live health of the NotSoBot voice nodes that play music.', index: true},
  STATUS_TELEGRAM: {title: 'Telegram Status', description: 'Connection status and activity of NotSoBot on Telegram.', index: true},
  TAG_DIRECTORY: {
    title: 'Tag Directory',
    description: 'Search community-made NotSoBot tags: custom commands you can use in any server.',
    index: true,
  },
  TAG_DIRECTORY_ITEM: {title: 'Tag Directory', description: 'A community-made NotSoBot tag.'},
  TAG_DOCS: {
    title: 'Tag Scripting',
    description: 'Learn to write your own NotSoBot tags: the TagScript syntax and every function.',
    index: true,
  },
  TAG_SANDBOX: {
    title: 'TagScript Sandbox',
    description: 'Write, test, and debug NotSoBot TagScript tags live in your browser with simulated Discord previews, embeds, components, and storage.',
    index: true,
  },
  SUPPORT: {title: 'Support', description: 'Join the NotSoBot support server on Discord.'},
  SUPPORT_INVITE: {title: 'Support', description: 'Join the NotSoBot support server on Discord.'},
});

// paths src/router.tsx only redirects from, and the page each one lands on
export const PAGE_ALIASES: Readonly<Record<string, keyof typeof PAGE_ROUTES>> = Object.freeze({
  '/docs': 'TAG_DOCS',
  '/sandbox': 'TAG_SANDBOX',
  '/status/voice': 'STATUS_DISCORD_VOICE',
  '/privacy': 'LEGAL_PRIVACY',
  '/terms': 'LEGAL_TERMS_OF_SERVICE',
  '/dashboard/admin': 'DASHBOARD_ADMIN_TAGS',
  '/dashboard/servers': 'DASHBOARD_COMMUNITIES',
  '/dashboard/admin/servers': 'DASHBOARD_ADMIN_COMMUNITIES',
});

export const NOT_FOUND_PAGE: PageMeta = {title: 'Not Found', description: 'We couldn\'t find that page.'};


export type PageKey = keyof typeof PAGE_ROUTES;

// a language's descriptions, by page. pages left out (the staff ones) keep their English description
export type PageDescriptions = Readonly<Partial<Record<PageKey | 'NOT_FOUND', string>>>;


export function pageTitle(page: PageMeta | undefined): string {
  return (page?.title) ? `${page.title} · ${SITE_NAME}` : SITE_NAME;
}
