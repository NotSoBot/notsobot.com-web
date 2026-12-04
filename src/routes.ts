export const Routes = Object.freeze({
  HOME: '/',
  AUTH_LOGIN: '/auth/login',
  AUTH_LOGIN_CALLBACK: '/auth/login/callback',
  // notsogames.com's "Sign in with Discord" (src/sites.ts): logs in here if needed, then hands a one-time code back to it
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
  DASHBOARD_SERVERS: '/dashboard/servers',
  DASHBOARD_SERVER: '/dashboard/servers/:guildId',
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
  DASHBOARD_ADMIN_SERVERS: '/dashboard/admin/servers',
  DASHBOARD_ADMIN_SERVER: '/dashboard/admin/servers/:itemId',
  DASHBOARD_ADMIN_VOICES: '/dashboard/admin/voices',
  // bot owners only
  DASHBOARD_OWNER_API_ACCESS: '/dashboard/owner/api-access',
  DASHBOARD_OWNER_CREDITS: '/dashboard/owner/credits',
  DASHBOARD_OWNER_ENTITLEMENTS: '/dashboard/owner/entitlements',
  DASHBOARD_OWNER_IDENTITIES: '/dashboard/owner/identities',
  DASHBOARD_OWNER_STATS: '/dashboard/owner/stats',
  DASHBOARD_OWNER_VOICE_NODES: '/dashboard/owner/voice-nodes',
  // the media editor, behind login. a document's id in the path so a reload keeps it
  EDITOR: '/editor',
  // the template hub, public: published templates anyone can browse (a template's details open over the list). Before
  // EDITOR_DOCUMENT, whose `:documentId` would match `hub` too (the worker takes the first match)
  EDITOR_HUB: '/editor/hub',
  EDITOR_HUB_ITEM: '/editor/hub/:templateCode',
  EDITOR_DOCUMENT: '/editor/:documentId',
  // a shared template's link, the start screen with it applied to whatever's picked
  EDITOR_TEMPLATE: '/editor/template/:templateCode',
  FAQ: '/faq',
  FOXBOT: '/foxbot',
  // how-to guides, one page each (src/content/guides has their content). The games' are on notsogames.com (src/games)
  GUIDES: '/guides',
  GUIDE_MEDIA_EDITOR: '/guides/media-editor',
  INVITE: '/invite',
  LEGAL_PRIVACY: '/legal/privacy',
  CHARACTER_SHOWCASE: '/characters/:characterId',
  LEGAL_TERMS_OF_SERVICE: '/legal/tos',
  PREMIUM: '/premium',
  STATUS: '/status',
  STATUS_VOICE: '/status/voice',
  TAG_DIRECTORY: '/tags/directory',
  TAG_DOCS: '/docs/tags',
  TAG_DOCS_MEDIASCRIPT: '/docs/mediascript',
  TAG_DIRECTORY_ITEM: '/tags/directory/:tagId',
  SUPPORT: '/support',
  SUPPORT_INVITE: '/support/invite',
});


// a server's pages under DASHBOARD_SERVER (`/dashboard/servers/:guildId/<tab>`, Home is the server's own url). here so
// the worker knows them too, or a refresh on one would be served as a 404. src/pages/dashboard/servers/guildMeta.tsx
// checks its tabs against this list
export const DASHBOARD_SERVER_TABS = Object.freeze([
  'campaigns', 'commands', 'credits', 'fonts', 'music', 'notsoai', 'reminders', 'reports', 'rules', 'settings', 'tags', 'voices', 'warnings',
] as const);


// `/tags/directory/:tagId?add=true` opens that tag's add dialog (logging in first), it's the "Add to Server" button on
// a tag link's discord embed (worker/index.ts)
export const TAG_ADD_PARAM = 'add';
export const TAG_ADD_VALUE = 'true';
