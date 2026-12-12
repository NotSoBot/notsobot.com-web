import { createBrowserRouter, Navigate, useLocation, type HydrationState, type RouteObject } from 'react-router';

import { RequireAuth, RequireStaff } from '@/auth';
import { BotInviteRedirect, ExternalRedirect } from '@/components/ExternalRedirect';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Routes, Urls } from '@/config';
import { loadGuides } from '@/content/guides/load';
import { loadTagDocs } from '@/content/tagDocs/load';
import { activeLanguage, loadDashboardText } from '@/i18n';
import { ApiEndpoints, apiUrl } from '@/lib/api';
import { loadMatchedRouteModules } from '@/lib/routeModules';
import { BotAddedRedirectPage } from '@/pages/auth/BotAddedRedirectPage';
import { LoginCallbackPage } from '@/pages/auth/LoginCallbackPage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { RouteErrorPage } from '@/pages/RouteErrorPage';
import { AdminUserPeek } from '@/pages/dashboard/admin/AdminUserPeek';
import { SERVER_TAB_ROUTES } from '@/pages/dashboard/servers/tabs/routes';
import { DASHBOARD_USER_ROUTES } from '@/pages/dashboard/userRoutes';
import { NOT_FOUND_PAGE, PAGES, type PageMeta } from '@/seo';


// `handle.title` is rendered into <title> by SiteLayout. the same metadata is what the worker serves to crawlers
export type RouteHandle = PageMeta;

function LegacyVoiceRedirect() {
  const {search, hash} = useLocation();
  return <Navigate replace to={{pathname: Routes.STATUS_DISCORD_VOICE, search, hash}}/>;
}


// the browser's router (`createRouter` below), and whether it took over from another one: a language switch
let active: ReturnType<typeof createBrowserRouter> | null = null;
let swapped = false;

// The docs' content is a chunk per language (src/content/tagDocs/load.ts). Their route loads it, so a navigation
// waits for it like it does for a page's code: opening the docs from another page doesn't show their spinner first.
// The exception is a router made for a language switch, which shows nothing until its first load is done: that one
// doesn't wait, the page mounts and shows its own spinner while the docs load (TagDocsPage). Nothing is loaded here in
// the worker (the routes load before it sets the language it renders in) or for a page it rendered (the router takes
// its state as loaded): src/lib/pagePreload.ts loads the docs for both
function tagDocsLoader() {
  return contentLoader(() => loadTagDocs(activeLanguage()));
}

// the same for the guides (src/content/guides/load.ts), a chunk per language
const guidesLoader = contentLoader(() => loadGuides(activeLanguage()));

function contentLoader(load: () => Promise<unknown>) {
  return async (): Promise<null> => {
    if (typeof window === 'undefined') {
      return null;
    }
    const content = load();
    if (swapped && !active?.state.initialized) {
      // the page's query asks again and reports it
      content.catch(() => undefined);
    } else {
      await content;
    }
    return null;
  };
}


// the worker renders some pages from these same routes (src/entry-server.tsx)
export const routes: Array<RouteObject> = [
  {
    element: <SiteLayout/>,
    errorElement: <RouteErrorPage/>,
    HydrateFallback: () => null,
    // only the home page ships with the site, every other page is fetched when someone opens it
    children: [
      {index: true, element: <HomePage/>},
      {
        path: Routes.COMMANDS,
        lazy: async () => ({Component: (await import('@/pages/commands/CommandsPage')).CommandsPage}),
        handle: PAGES.COMMANDS,
        // the command is a drawer over the list, so the list stays mounted underneath
        children: [
          {index: true},
          {path: ':commandId', handle: PAGES.COMMAND},
          {path: ':commandId/:commandType', handle: PAGES.COMMAND_TYPE},
        ],
      },
      {path: Routes.CHANGELOG, lazy: async () => ({Component: (await import('@/pages/ChangelogPage')).ChangelogPage}), handle: PAGES.CHANGELOG},
      {path: Routes.FAQ, lazy: async () => ({Component: (await import('@/pages/FaqPage')).FaqPage}), handle: PAGES.FAQ},
      {path: Routes.PREMIUM, lazy: async () => ({Component: (await import('@/pages/PremiumPage')).PremiumPage}), handle: PAGES.PREMIUM},
      {
        lazy: async () => ({Component: (await import('@/pages/status/statusUi')).StatusLayout}),
        children: [
          {path: Routes.STATUS, lazy: async () => ({Component: (await import('@/pages/status/StatusOverviewPage')).StatusOverviewPage}), handle: PAGES.STATUS},
          {path: Routes.STATUS_DISCORD, lazy: async () => ({Component: (await import('@/pages/status/StatusPage')).StatusPage}), handle: PAGES.STATUS_DISCORD},
          {path: Routes.STATUS_DISCORD_VOICE, lazy: async () => ({Component: (await import('@/pages/status/VoiceStatusPage')).VoiceStatusPage}), handle: PAGES.STATUS_DISCORD_VOICE},
          {path: Routes.STATUS_TELEGRAM, lazy: async () => ({Component: (await import('@/pages/status/TelegramStatusPage')).TelegramStatusPage}), handle: PAGES.STATUS_TELEGRAM},
          {path: '/status/voice', element: <LegacyVoiceRedirect/>},
        ],
      },
      {
        path: Routes.TAG_DIRECTORY,
        lazy: async () => ({Component: (await import('@/pages/tags/TagDirectoryPage')).TagDirectoryPage}),
        handle: PAGES.TAG_DIRECTORY,
        // the tag is a modal over the directory, so the directory stays mounted underneath
        children: [{index: true}, {path: ':tagId', handle: PAGES.TAG_DIRECTORY_ITEM}],
      },
      {
        path: Routes.TAG_SANDBOX,
        lazy: async () => ({Component: (await import('@/pages/tags/sandbox/TagSandboxPage')).TagSandboxPage}),
        handle: PAGES.TAG_SANDBOX,
      },
      {path: '/sandbox', element: <Navigate to={Routes.TAG_SANDBOX} replace/>},
      // the docs content is large, so it's only fetched when someone opens it, and only for the language opened (see
      // `tagDocsLoader`). MediaScript's docs are on notsostudio.com (the worker 301s the old `/docs/mediascript`)
      {
        lazy: async () => ({Component: (await import('@/pages/docs/TagDocsPage')).TagDocsPage}),
        children: [
          // the page renders it, the route renders nothing itself (null keeps the router from warning). its content
          // never changes while it stays matched, so typing in the search doesn't run its loader
          {path: Routes.TAG_DOCS, element: null, handle: PAGES.TAG_DOCS, loader: tagDocsLoader(), shouldRevalidate: () => false},
        ],
      },
      {path: '/docs', element: <Navigate to={Routes.TAG_DOCS} replace/>},
      // the guides' index, its content a chunk per language loaded before it shows like the docs. The guides themselves
      // are on notsostudio.com (the media editor's, the worker 301s the old `/guides/media-editor`) and notsogames.com
      {path: Routes.GUIDES, lazy: async () => ({Component: (await import('@/pages/guides/GuidesPage')).GuidesPage}), handle: PAGES.GUIDES, loader: guidesLoader, shouldRevalidate: () => false},
      {path: Routes.CHARACTER_SHOWCASE, lazy: async () => ({Component: (await import('@/pages/characters/CharacterShowcasePage')).CharacterShowcasePage}), handle: PAGES.CHARACTER_SHOWCASE},
      {path: Routes.LEGAL_PRIVACY, lazy: async () => ({Component: (await import('@/pages/legal/PrivacyPage')).PrivacyPage}), handle: PAGES.LEGAL_PRIVACY},
      {path: Routes.LEGAL_TERMS_OF_SERVICE, lazy: async () => ({Component: (await import('@/pages/legal/TermsPage')).TermsPage}), handle: PAGES.LEGAL_TERMS_OF_SERVICE},

      // Space sign-in and existing recovery links
      {path: Routes.AUTH_LOGIN, element: <LoginPage/>, handle: PAGES.AUTH_LOGIN},
      {path: '/auth/callback', lazy: async () => ({Component: (await import('@/pages/auth/SpaceCallbackPage')).SpaceCallbackPage}), handle: PAGES.AUTH_LOGIN_CALLBACK},
      {path: Routes.AUTH_LOGIN_CALLBACK, element: <LoginCallbackPage/>, handle: PAGES.AUTH_LOGIN_CALLBACK},
      {path: Routes.AUTH_VERIFY_EMAIL, lazy: async () => ({Component: (await import('@/pages/auth/VerifyEmailPage')).VerifyEmailPage}), handle: PAGES.AUTH_VERIFY_EMAIL},
      {path: Routes.AUTH_RESET_PASSWORD, lazy: async () => ({Component: (await import('@/pages/auth/ResetPasswordPage')).ResetPasswordPage}), handle: PAGES.AUTH_RESET_PASSWORD},
      // Legacy product handoffs forward to Space.
      {path: Routes.AUTH_HANDOFF, lazy: async () => ({Component: (await import('@/pages/auth/HandoffPage')).HandoffPage}), handle: PAGES.AUTH_HANDOFF},
      {path: Routes.AUTH_REDIRECT, element: <BotAddedRedirectPage/>},

      // short legal paths (used by the new design)
      {path: '/privacy', element: <Navigate to={Routes.LEGAL_PRIVACY} replace/>},
      {path: '/terms', element: <Navigate to={Routes.LEGAL_TERMS_OF_SERVICE} replace/>},

      // vanity redirects
      {path: Routes.INVITE, element: <BotInviteRedirect/>},
      {path: Routes.SUPPORT, element: <ExternalRedirect to={apiUrl(ApiEndpoints.HELP_DISCORD_SERVER)} label='redirect.support'/>},
      {path: Routes.SUPPORT_INVITE, element: <ExternalRedirect to={apiUrl(ApiEndpoints.HELP_DISCORD_SERVER)} label='redirect.support'/>},
      {path: Routes.FOXBOT, element: <ExternalRedirect to={Urls.FOXBOT}/>},

      // authenticated pages (the dashboard is code-split: only fetched when someone opens it)
      {
        element: <RequireAuth/>,
        children: [
          {
            path: Routes.DASHBOARD,
            // the dashboard's own strings come with it, every page under it renders after both are in
            lazy: async () => {
              const [ layout ] = await Promise.all([ import('@/pages/dashboard/DashboardLayout'), loadDashboardText() ]);
              return {Component: layout.DashboardLayout};
            },
            handle: PAGES.DASHBOARD,
            children: [
              // your own pages, shared with the Discord Activity's Your settings
              ...DASHBOARD_USER_ROUTES,
              {path: Routes.DASHBOARD_COMMUNITIES, lazy: async () => ({Component: (await import('@/pages/dashboard/servers/ServersPage')).ServersPage}), handle: PAGES.DASHBOARD_COMMUNITIES},
              {path: '/dashboard/servers', element: <Navigate to={Routes.DASHBOARD_COMMUNITIES} replace/>},
              // a community's pages share the community it loads (Home is the community's own url), each is its own module so
              // opening one doesn't download the rest
              {
                path: Routes.DASHBOARD_COMMUNITY,
                lazy: async () => ({Component: (await import('@/pages/dashboard/servers/ServerPage')).ServerPage}),
                handle: PAGES.DASHBOARD_COMMUNITY,
                children: SERVER_TAB_ROUTES,
              },
              // NotSoBot staff only (owners and moderators). `AdminUserPeek` opens a linked user over whichever page it's on
              {
                element: <RequireStaff><AdminUserPeek/></RequireStaff>,
                children: [
                  {path: '/dashboard/admin', element: <Navigate to={Routes.DASHBOARD_ADMIN_TAGS} replace/>},
                  {path: `${Routes.DASHBOARD_ADMIN_APPLICATIONS}/:itemId?`, lazy: async () => ({Component: (await import('@/pages/dashboard/admin/AdminApplicationsPage')).AdminApplicationsPage}), handle: PAGES.DASHBOARD_ADMIN_APPLICATIONS},
                  // `/dashboard/admin/tags/directory` still goes to the directory below, a static segment outranks `:itemId`
                  {path: `${Routes.DASHBOARD_ADMIN_TAGS}/:itemId?`, lazy: async () => ({Component: (await import('@/pages/dashboard/admin/AdminAllTagsPage')).AdminAllTagsPage}), handle: PAGES.DASHBOARD_ADMIN_TAGS},
                  {path: `${Routes.DASHBOARD_ADMIN_TAG_DIRECTORY}/:itemId?`, lazy: async () => ({Component: (await import('@/pages/dashboard/admin/AdminTagsPage')).AdminTagsPage}), handle: PAGES.DASHBOARD_ADMIN_TAG_DIRECTORY},
                  {path: `${Routes.DASHBOARD_ADMIN_USERS}/:itemId?`, lazy: async () => ({Component: (await import('@/pages/dashboard/admin/AdminUsersPage')).AdminUsersPage}), handle: PAGES.DASHBOARD_ADMIN_USERS},
                  {path: `${Routes.DASHBOARD_ADMIN_FLAGS}/:itemId?`, lazy: async () => ({Component: (await import('@/pages/dashboard/admin/AdminContentFlagsPage')).AdminContentFlagsPage}), handle: PAGES.DASHBOARD_ADMIN_FLAGS},
                  {path: `${Routes.DASHBOARD_ADMIN_REPORTS}/:itemId?`, lazy: async () => ({Component: (await import('@/pages/dashboard/admin/AdminReportsPage')).AdminReportsPage}), handle: PAGES.DASHBOARD_ADMIN_REPORTS},
                  {path: `${Routes.DASHBOARD_ADMIN_COMMUNITIES}/:itemId?`, lazy: async () => ({Component: (await import('@/pages/dashboard/admin/AdminServersPage')).AdminServersPage}), handle: PAGES.DASHBOARD_ADMIN_COMMUNITIES},
                  {path: '/dashboard/admin/servers', element: <Navigate to={Routes.DASHBOARD_ADMIN_COMMUNITIES} replace/>},
                  {path: Routes.DASHBOARD_ADMIN_VOICES, lazy: async () => ({Component: (await import('@/pages/dashboard/admin/AdminVoicesPage')).AdminVoicesPage}), handle: PAGES.DASHBOARD_ADMIN_VOICES},
                ],
              },
              // NotSoBot owners only: everyone's purchase history, who can make API applications, the download identities, api-wide stats and the music nodes
              {
                element: <RequireStaff owner><AdminUserPeek/></RequireStaff>,
                children: [
                  {path: Routes.DASHBOARD_OWNER_API_ACCESS, lazy: async () => ({Component: (await import('@/pages/dashboard/admin/OwnerApiAccessPage')).OwnerApiAccessPage}), handle: PAGES.DASHBOARD_OWNER_API_ACCESS},
                  {path: Routes.DASHBOARD_OWNER_CREDITS, lazy: async () => ({Component: (await import('@/pages/dashboard/admin/OwnerCreditsPage')).OwnerCreditsPage}), handle: PAGES.DASHBOARD_OWNER_CREDITS},
                  {path: Routes.DASHBOARD_OWNER_ENTITLEMENTS, lazy: async () => ({Component: (await import('@/pages/dashboard/admin/AdminEntitlementsPage')).AdminEntitlementsPage}), handle: PAGES.DASHBOARD_OWNER_ENTITLEMENTS},
                  {path: Routes.DASHBOARD_OWNER_IDENTITIES, lazy: async () => ({Component: (await import('@/pages/dashboard/admin/OwnerIdentitiesPage')).OwnerIdentitiesPage}), handle: PAGES.DASHBOARD_OWNER_IDENTITIES},
                  {path: Routes.DASHBOARD_OWNER_STATS, lazy: async () => ({Component: (await import('@/pages/dashboard/admin/OwnerStatsPage')).OwnerStatsPage}), handle: PAGES.DASHBOARD_OWNER_STATS},
                  {path: Routes.DASHBOARD_OWNER_VOICE_NODES, lazy: async () => ({Component: (await import('@/pages/dashboard/admin/OwnerVoiceNodesPage')).OwnerVoiceNodesPage}), handle: PAGES.DASHBOARD_OWNER_VOICE_NODES},
                ],
              },
            ],
          },
        ],
      },

      {path: '*', element: <NotFoundPage/>, handle: NOT_FOUND_PAGE},
    ],
  },
];


// the <script type="application/json"> after #root with the router's state, on pages the worker rendered
export const HYDRATION_DATA_ID = 'router-hydration';


// one per language, `basename` is its url prefix ('' for English). src/i18n/I18nProvider.tsx swaps them.
// `hydrationData` is the worker's, for the router that takes over a page it rendered
export function createRouter(basename: string, hydrationData?: HydrationState) {
  swapped = Boolean(active);
  // cleared first, the new router's first load can start (and reach `tagDocsLoader`) before it's returned
  active = null;
  active = createBrowserRouter(routes, {basename: basename || undefined, hydrationData});
  return active;
}


// A page the worker rendered hydrates with its lazy route modules already loaded, or the router would render the
// HydrateFallback (nothing) over the server's markup until they arrive. Gives back the matched routes' handles
export function loadRouteModules(basename: string): Promise<Array<unknown>> {
  return loadMatchedRouteModules(routes, basename);
}
