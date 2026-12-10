import { AlertTriangle } from 'lucide-react';
import { Outlet, useMatch, useParams, type RouteObject } from 'react-router';

import { tokenStorage } from '@/auth/tokenStorage';
import { Routes } from '@/config';
import { PremiumBadge } from '@/components/ui/PremiumBadge';
import { useI18n } from '@/i18n';
import { ApiErrorCodes, ApiRequestError, type CommunityPlatform, type UserGuild } from '@/lib/api';
import { errorMessage, useMeGuildQuery } from '@/lib/api/dashboardQueries';
import { queryKeys } from '@/lib/api/queries';
import { GuildIcon } from '@/pages/dashboard/servers/GuildIcon';
import { communityPlatforms } from '@/components/ui/CommunityIcon';
import { dashboardServerPath, sortedTabs, useServerTabGroups, type ServerTab } from '@/pages/dashboard/servers/guildMeta';
import { HomeQueries, ServerNotices, YourStuffLinks, type ServerOutletContext } from '@/pages/dashboard/servers/ServerPage';
import { SERVER_TAB_ROUTES } from '@/pages/dashboard/servers/tabs/routes';
import { useDirtyGroups, type SettingsGroup } from '@/pages/dashboard/servers/useDirtyGroups';
import { PanelSkeleton, Skeleton, UnsavedChangesGuard } from '@/pages/dashboard/ui';

import { useActivitySettingsHost, type ActivitySettingsScreenProps } from '../settings/context';
import { serverFrameView, type SettingsFrameView } from '../settings/frameState';
import { createSettingsRouter, settingsQueryClient, SettingsFrame, SettingsScreen, SettingsTabStrip, SettingsTitle } from '../settings/SettingsScreen';


// The server's dashboard pages inside the Discord Activity (the mode choice's Server settings), loaded only when it's
// opened (src/activity/ActivityShell.tsx imports it): the dashboard's own tab pages under a memory router
// (../settings/SettingsScreen), its server layout swapped for one that fits Discord's window


export function ServerSettingsScreen({ guildId, guild, initialTab = 'music', initialMusicView, initialPath: givenInitialPath, ...host }: {
  guildId: string,
  // the mode choice's lookup, so the first page doesn't wait on the same request again
  guild?: UserGuild | null,
  initialTab?: ServerTab,
  initialMusicView?: 'queue' | 'tabletop' | 'library',
  initialPath?: string,
} & ActivitySettingsScreenProps) {
  const initialPath = givenInitialPath ?? ((initialTab === 'music' && initialMusicView && initialMusicView !== 'queue')
    ? `${dashboardServerPath(guildId, initialTab)}?view=${initialMusicView}`
    : dashboardServerPath(guildId, initialTab));
  return (
    <SettingsScreen
      {...host}
      createRouter={() => {
        const key = queryKeys.meGuild(tokenStorage.get(), guildId);
        if (guild && !settingsQueryClient.getQueryData(key)) {
          settingsQueryClient.setQueryData(key, guild);
        }
        return createSettingsRouter('server_settings', {
          // the dashboard's server subtree (`/dashboard/communities/:communityId/<tab>`, the same tab routes), opening on Music.
          // Its Settings tab is the Activity's own (./ActivityServerSettingsPage)
          path: Routes.DASHBOARD_COMMUNITY,
          element: <SettingsLayout/>,
          children: SERVER_TAB_ROUTES.map((route): RouteObject => {
            if (route.path === 'settings') {
              return {path: 'settings', lazy: async () => ({Component: (await import('./ActivityServerSettingsPage')).ActivityServerSettingsPage})};
            }
            return route;
          }),
        }, initialPath);
      }}
    />
  );
}


// the dashboard's `ServerPage` for the Activity: the server's name, its pages as a strip of tabs, then the open page.
// Leaving a page (or the screen) with unsaved settings asks first
function SettingsLayout() {
  const { t } = useI18n();
  const { siteUrl } = useActivitySettingsHost();
  const { communityId = '', guildId: legacyGuildId = '' } = useParams();
  const guildId = communityId || legacyGuildId;
  const { data: guild, isPending, error, refetch, isRefetching } = useMeGuildQuery(guildId);
  const { setter, any } = useDirtyGroups<SettingsGroup>();
  const home = !!useMatch({path: Routes.DASHBOARD_COMMUNITY, end: true});
  const view = serverFrameView({loaded: Boolean(guild), pending: isPending, notFound: isNotFound(error)});

  return (
    <SettingsFrame screen='server_settings' view={view} dashboardUrl={`${siteUrl}${dashboardServerPath(guildId)}`}>
      {(home && (guild || isPending)) ? <HomeQueries guildId={guildId}/> : null}
      {(guild) ? (
        // keyed by the server like the dashboard's, nothing of one server's carries over onto another
        <SettingsBody key={guild.id} guild={guild} home={home} setDirty={setter}/>
      ) : (isPending) ? (
        <div aria-busy='true' className='space-y-4'>
          <h1 className='sr-only'>{t('server.loading')}</h1>
          <div className='flex items-center gap-3'>
            <Skeleton className='size-10 rounded-xl'/>
            <Skeleton className='h-7 w-48'/>
          </div>
          <Skeleton className='h-9 w-full rounded-full bg-surface-2'/>
          <PanelSkeleton rows={3}/>
        </div>
      ) : (
        <SettingsLoadError view={view} error={error} onRetry={() => refetch()} retrying={isRefetching}/>
      )}
      <UnsavedChangesGuard when={any}/>
    </SettingsFrame>
  );
}


function SettingsBody({ guild, home, setDirty }: {guild: UserGuild, home: boolean, setDirty: ServerOutletContext['setDirty']}) {
  const { t } = useI18n();
  return (
    <>
      <SettingsTitle
        media={<GuildIcon guild={guild} size={40} className='size-10 rounded-xl text-xs'/>}
        title={guild.name}
        badge={<PremiumBadge tier={guild.premium_tier} short/>}
        subtitle={t('activity.server.title')}
        heading
      />
      <TabStrip guildId={guild.id} platforms={communityPlatforms(guild)}/>
      {/* the site's lists filtered to this server, opened in the browser */}
      {(home) ? <YourStuffLinks guildId={guild.id}/> : null}
      <div className='space-y-4'>
        {/* like the dashboard on a phone: what's view only is listed on Home, each panel still says when it's locked */}
        <ServerNotices guild={guild} viewOnlyClassName={(home) ? undefined : 'max-sm:hidden'}/>
        <Outlet context={{guild, setDirty} satisfies ServerOutletContext}/>
      </div>
    </>
  );
}


// Every one of the server's pages, grouped like the dashboard's sidebar (alphabetical in the language on screen, Home
// first)
function TabStrip({ guildId, platforms }: {guildId: string, platforms: ReadonlyArray<CommunityPlatform>}) {
  const { t } = useI18n();
  const tabGroups = useServerTabGroups(platforms);
  return (
    <SettingsTabStrip
      label={t('activity.server.pages')}
      groups={tabGroups.map((group) => sortedTabs(group.tabs, (id) => t(`server_tab.${id}`)).map(({ id, icon, color }) => ({
        id,
        to: dashboardServerPath(guildId, id),
        label: t(`server_tab.${id}`),
        icon,
        color,
        // Home is the server's own url, every other page is under it
        end: id === 'home',
      })))}
    />
  );
}


function isNotFound(error: Error | null): boolean {
  return error instanceof ApiRequestError && (error.status === 404 || error.code === ApiErrorCodes.UNKNOWN_SERVER);
}


// the server didn't load. The dashboard's own error can offer to log in again, which would take the iframe to Discord's
// login page: the Activity signs in by itself, so it's Retry (or the full dashboard's link above)
function SettingsLoadError({ view, error, onRetry, retrying }: {view: SettingsFrameView, error: Error | null, onRetry: () => void, retrying: boolean}) {
  const { t } = useI18n();
  const notFound = view.failure === 'not_found';
  return (
    <div className='card px-6 py-12 text-center'>
      <AlertTriangle aria-hidden className='mx-auto mb-4 size-12 text-danger-text'/>
      <h1 className='mb-3 text-xl font-semibold text-white'>{t((notFound) ? 'server.not_found' : 'server.load_error')}</h1>
      <p className='mb-6 text-muted'>{(notFound) ? t('server.not_found_description') : errorMessage(error)}</p>
      {(notFound) ? null : <button type='button' className='btn btn-secondary' disabled={retrying} onClick={onRetry}>{t('common.retry')}</button>}
    </div>
  );
}
