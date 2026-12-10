// the site's pages: src/router.tsx renders each, src/seo.ts gives each its metadata (`PAGES`)
export const PAGE_ROUTES = Object.freeze({
  HOME: '/',
  AUTH_LOGIN: '/auth/login',
  AUTH_LOGIN_CALLBACK: '/auth/login/callback',
  AUTH_VERIFY_EMAIL: '/auth/verify-email',
  AUTH_RESET_PASSWORD: '/auth/reset-password',
  // notsogames.com's and notsostudio.com's "Sign in with Discord" (src/auth/handoff.ts): logs in here if needed, then
  // hands a one-time code back to the site that asked
  AUTH_HANDOFF: '/auth/handoff',
  AUTH_REDIRECT: '/auth/redirect',
  CHANGELOG: '/changelog',
  COMMANDS: '/commands',
  // a command's drawer over the list. the default variant has no `:commandType`, see commandPath() in src/pages/commands
  COMMAND: '/commands/:commandId',
  COMMAND_TYPE: '/commands/:commandId/:commandType',
  DASHBOARD: '/dashboard',
  DASHBOARD_AI_MEMORY: '/dashboard/ai-memory',
  DASHBOARD_CHARACTERS: '/dashboard/characters',
  DASHBOARD_CHARACTER: '/dashboard/characters/:characterId',
  DASHBOARD_APPLICATIONS: '/dashboard/applications',
  DASHBOARD_COMMANDS: '/dashboard/commands',
  DASHBOARD_TAGS: '/dashboard/tags',
  DASHBOARD_TAG: '/dashboard/tags/:tagId',
  DASHBOARD_TAG_EDIT: '/dashboard/tags/:tagId/edit',
  DASHBOARD_COMMUNITIES: '/dashboard/communities',
  DASHBOARD_COMMUNITY: '/dashboard/communities/:communityId',
  DASHBOARD_SECURITY: '/dashboard/security',
  DASHBOARD_SETTINGS: '/dashboard/settings',
  DASHBOARD_PREMIUM: '/dashboard/premium',
  DASHBOARD_FILES: '/dashboard/files',
  DASHBOARD_FONTS: '/dashboard/fonts',
  DASHBOARD_REMINDERS: '/dashboard/reminders',
  DASHBOARD_REPORTS: '/dashboard/reports',
  DASHBOARD_REPORT: '/dashboard/reports/:itemId',
  DASHBOARD_VOICES: '/dashboard/voices',
  DASHBOARD_ADMIN_APPLICATIONS: '/dashboard/admin/applications',
  DASHBOARD_ADMIN_APPLICATION: '/dashboard/admin/applications/:itemId',
  DASHBOARD_ADMIN_TAGS: '/dashboard/admin/tags',
  DASHBOARD_ADMIN_TAG_DIRECTORY: '/dashboard/admin/tags/directory',
  DASHBOARD_ADMIN_TAG_DIRECTORY_ITEM: '/dashboard/admin/tags/directory/:itemId',
  // after the directory's: `/dashboard/admin/tags/directory` matches this one too, and the worker takes the first match
  DASHBOARD_ADMIN_TAG: '/dashboard/admin/tags/:itemId',
  DASHBOARD_ADMIN_USERS: '/dashboard/admin/users',
  DASHBOARD_ADMIN_USER: '/dashboard/admin/users/:itemId',
  DASHBOARD_ADMIN_FLAGS: '/dashboard/admin/flags',
  DASHBOARD_ADMIN_FLAG: '/dashboard/admin/flags/:itemId',
  DASHBOARD_ADMIN_REPORTS: '/dashboard/admin/reports',
  DASHBOARD_ADMIN_REPORT: '/dashboard/admin/reports/:itemId',
  DASHBOARD_ADMIN_COMMUNITIES: '/dashboard/admin/communities',
  DASHBOARD_ADMIN_COMMUNITY: '/dashboard/admin/communities/:itemId',
  DASHBOARD_ADMIN_VOICES: '/dashboard/admin/voices',
  // bot owners only
  DASHBOARD_OWNER_API_ACCESS: '/dashboard/owner/api-access',
  DASHBOARD_OWNER_CREDITS: '/dashboard/owner/credits',
  DASHBOARD_OWNER_ENTITLEMENTS: '/dashboard/owner/entitlements',
  DASHBOARD_OWNER_IDENTITIES: '/dashboard/owner/identities',
  DASHBOARD_OWNER_STATS: '/dashboard/owner/stats',
  DASHBOARD_OWNER_VOICE_NODES: '/dashboard/owner/voice-nodes',
  FAQ: '/faq',
  FOXBOT: '/foxbot',
  // the guides' index (src/content/guides has their content). The guides themselves are on notsogames.com (the games')
  // and notsostudio.com (the media editor's)
  GUIDES: '/guides',
  INVITE: '/invite',
  LEGAL_PRIVACY: '/legal/privacy',
  CHARACTER_SHOWCASE: '/characters/:characterId',
  LEGAL_TERMS_OF_SERVICE: '/legal/tos',
  PREMIUM: '/premium',
  STATUS: '/status',
  STATUS_DISCORD: '/status/discord',
  STATUS_DISCORD_VOICE: '/status/discord/voice',
  STATUS_TELEGRAM: '/status/telegram',
  TAG_DIRECTORY: '/tags/directory',
  TAG_DOCS: '/docs/tags',
  TAG_SANDBOX: '/tags/sandbox',
  TAG_DIRECTORY_ITEM: '/tags/directory/:tagId',
  SUPPORT: '/support',
  SUPPORT_INVITE: '/support/invite',
});

// Pages that moved to notsostudio.com (domain-split-plan.md decision 2): the worker answers them, and every other path
// under `/editor`, `/docs/mediascript` and `/guides/media-editor`, with a 301 there. Nothing here renders them, they
// aren't pages (worker/pages.test.ts checks no page takes them)
export const MOVED_TO_STUDIO_ROUTES = Object.freeze({
  EDITOR: '/editor',
  EDITOR_HUB: '/editor/hub',
  EDITOR_HUB_ITEM: '/editor/hub/:templateCode',
  EDITOR_DOCUMENT: '/editor/:documentId',
  EDITOR_TEMPLATE: '/editor/template/:templateCode',
  GUIDE_MEDIA_EDITOR: '/guides/media-editor',
});

export const Routes = PAGE_ROUTES;


// a community's pages under DASHBOARD_COMMUNITY (`/dashboard/communities/:communityId/<tab>`, Home is the community's own url). here so
// the worker knows them too, or a refresh on one would be served as a 404. src/pages/dashboard/servers/guildMeta.tsx
// checks its tabs against this list
export const DASHBOARD_COMMUNITY_TABS = Object.freeze([
  'ai',
  'campaigns',
  'commands',
  'credits',
  'data',
  'fonts',
  'notsoai',
  'platforms',
  'reminders',
  'settings',
  'tags',
  'voices',
  'discord/loggers',
  'discord/moderation',
  'discord/music',
  'discord/reports',
  'discord/rules',
  'discord/warnings',
] as const);
export const DASHBOARD_SERVER_TABS = DASHBOARD_COMMUNITY_TABS;


// `/tags/directory/:tagId?add=true` opens that tag's add dialog (logging in first), it's the "Add to Server" button on
// a tag link's discord embed (worker/index.ts)
export const TAG_ADD_PARAM = 'add';
export const TAG_ADD_VALUE = 'true';
