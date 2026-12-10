import type { RouteObject } from 'react-router';


// A community's pages under DASHBOARD_COMMUNITY (Home is the community's own url), each its own module so opening one doesn't
// download the rest. The site's router (src/router.tsx) and the Discord Activity's community settings
// (src/activity-games/server) both mount them, under their own layout that provides `useServer()`'s context
export const SERVER_TAB_ROUTES: Array<RouteObject> = [
  {index: true, lazy: async () => ({Component: (await import('./ServerHomePage')).ServerHomePage})},
  {path: 'ai', lazy: async () => ({Component: (await import('./ServerNotSoAIPage')).ServerNotSoAIPage})},
  {path: 'campaigns', lazy: async () => ({Component: (await import('./ServerCampaignsPage')).ServerCampaignsPage})},
  {path: 'commands', lazy: async () => ({Component: (await import('./ServerCommandsPage')).ServerCommandsPage})},
  {path: 'data', lazy: async () => ({Component: (await import('./ServerSettingsPage')).ServerSettingsPage})},
  {path: 'discord/loggers', lazy: async () => ({Component: (await import('./ServerSettingsPage')).ServerSettingsPage})},
  {path: 'discord/moderation', lazy: async () => ({Component: (await import('./ServerWarningsPage')).ServerWarningsPage})},
  {path: 'discord/music', lazy: async () => ({Component: (await import('./ServerMusicPage')).ServerMusicPage})},
  {path: 'music', lazy: async () => ({Component: (await import('./ServerMusicPage')).ServerMusicPage})},
  {path: 'notsoai', lazy: async () => ({Component: (await import('./ServerNotSoAIPage')).ServerNotSoAIPage})},
  {path: 'platforms', lazy: async () => ({Component: (await import('./ServerPlatformsPage')).ServerPlatformsPage})},
  {path: 'reminders', lazy: async () => ({Component: (await import('./ServerRemindersPage')).ServerRemindersPage})},
  {path: 'tags', lazy: async () => ({Component: (await import('./ServerTagsPage')).ServerTagsPage})},
  {path: 'voices', lazy: async () => ({Component: (await import('./ServerVoicesPage')).ServerVoicesPage})},
  {path: 'fonts', lazy: async () => ({Component: (await import('./ServerFontsPage')).ServerFontsPage})},
  {path: 'discord/reports', lazy: async () => ({Component: (await import('./ServerReportsPage')).ServerReportsPage})},
  {path: 'reports', lazy: async () => ({Component: (await import('./ServerReportsPage')).ServerReportsPage})},
  {path: 'discord/rules', lazy: async () => ({Component: (await import('./ServerRulesPage')).ServerRulesPage})},
  {path: 'rules', lazy: async () => ({Component: (await import('./ServerRulesPage')).ServerRulesPage})},
  {path: 'discord/warnings', lazy: async () => ({Component: (await import('./ServerWarningsPage')).ServerWarningsPage})},
  {path: 'warnings', lazy: async () => ({Component: (await import('./ServerWarningsPage')).ServerWarningsPage})},
  {path: 'credits', lazy: async () => ({Component: (await import('./ServerCreditsPage')).ServerCreditsPage})},
  {path: 'settings', lazy: async () => ({Component: (await import('./ServerSettingsPage')).ServerSettingsPage})},
];
