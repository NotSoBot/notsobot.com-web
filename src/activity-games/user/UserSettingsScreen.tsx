import { AlertTriangle } from 'lucide-react';
import { Outlet, type RouteObject } from 'react-router';

import { useAuth } from '@/auth';
import { BlockedNotice } from '@/components/ui/BlockedNotice';
import { PremiumBadge, premiumTierFromUser } from '@/components/ui/PremiumBadge';
import { StaffWarningsNotice } from '@/components/ui/StaffWarningsNotice';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { Routes } from '@/config';
import { maybeTranslate, useI18n } from '@/i18n';
import { CONTENT_SECTIONS, DASHBOARD_SECTIONS, sortedByLabel } from '@/pages/dashboard/DashboardLayout';
import { PanelSkeleton, Skeleton } from '@/pages/dashboard/ui';
import { DASHBOARD_USER_ROUTES } from '@/pages/dashboard/userRoutes';

import { useActivitySettingsHost, type ActivitySettingsScreenProps } from '../settings/context';
import { userFrameView } from '../settings/frameState';
import { createSettingsRouter, SettingsFrame, SettingsScreen, SettingsTabStrip, SettingsTitle, type SettingsTab } from '../settings/SettingsScreen';


// Your own dashboard pages inside the Discord Activity (the mode choice's Your settings), loaded only when it's opened
// (src/activity/ActivityShell.tsx imports it): the dashboard's pages under a memory router (../settings/SettingsScreen),
// opening on Settings. Left out: Premium, which sells something (its tab and every link to it open the site's in the
// browser), and Servers, which is the mode choice's Server settings here. Settings is the Activity's own
// (./ActivityUserSettingsPage), without the data export and delete


export function UserSettingsScreen({ initialPath, ...host }: ActivitySettingsScreenProps & {initialPath?: string}) {
  return (
    <SettingsScreen
      {...host}
      createRouter={() => createSettingsRouter('user_settings', {
        path: Routes.DASHBOARD,
        element: <UserSettingsLayout/>,
        children: DASHBOARD_USER_ROUTES.flatMap((route): Array<RouteObject> => {
          if (route.path === Routes.DASHBOARD_PREMIUM || route.path === Routes.DASHBOARD_SECURITY) {
            return [];
          }
          if (route.path === Routes.DASHBOARD_SETTINGS) {
            return [{path: route.path, handle: route.handle, lazy: async () => ({Component: (await import('./ActivityUserSettingsPage')).ActivityUserSettingsPage})}];
          }
          return [route];
        }),
      }, initialPath ?? Routes.DASHBOARD_SETTINGS)}
    />
  );
}


// the dashboard's `DashboardLayout` for the Activity: who's signed in, the pages as a strip of tabs, then the open page.
// The pages have their own headings and ask before leaving unsaved edits themselves. They expect a user (the site's sit
// behind `RequireAuth`, Overview is blank without one): until there is one it's a skeleton, and a session that couldn't
// be checked says so with its way out instead of an empty page
function UserSettingsLayout() {
  const { t } = useI18n();
  const { siteUrl } = useActivitySettingsHost();
  const { user, status, retry } = useAuth();
  const view = userFrameView(status, Boolean(user));
  return (
    <SettingsFrame screen='user_settings' view={view} dashboardUrl={`${siteUrl}${Routes.DASHBOARD}`}>
      {(user) ? (
        <SettingsTitle
          media={<UserAvatar user={user} size={64} className='size-10 shrink-0 rounded-full bg-surface-3'/>}
          title={user.username}
          badge={<PremiumBadge tier={premiumTierFromUser(user)} short/>}
          subtitle={t('activity.user.title')}
          heading={false}
        />
      ) : (status === 'loading') ? (
        <div aria-hidden className='flex items-center gap-3'>
          <Skeleton className='size-10 rounded-full'/>
          <Skeleton className='h-7 w-40'/>
        </div>
      ) : null}
      {(user?.blocked) ? <BlockedNotice user={user}/> : null}
      <StaffWarningsNotice/>
      <SettingsTabStrip label={t('activity.user.pages')} groups={userTabs(siteUrl)}/>
      <div className='min-w-0'>
        {(user) ? <Outlet/> : (view.failure) ? (
          <div className='card px-6 py-12 text-center'>
            <AlertTriangle aria-hidden className='mx-auto mb-4 size-12 text-danger-text'/>
            <h1 className='mb-3 text-xl font-semibold text-white'>{t('ui.session_error.title')}</h1>
            <p className='mb-6 text-muted'>{t('ui.session_error.description')}</p>
            {/* turned away: the Activity signs in again when it starts over. Otherwise asking again is enough */}
            {(view.failure === 'signed_out') ? (
              <button type='button' className='btn btn-secondary' onClick={() => window.location.reload()}>{t('common.reload')}</button>
            ) : (
              <button type='button' className='btn btn-secondary' onClick={retry}>{t('common.retry')}</button>
            )}
          </div>
        ) : (
          <div aria-busy='true'><PanelSkeleton rows={3}/></div>
        )}
      </div>
    </SettingsFrame>
  );
}


// the dashboard sidebar's two groups in its order (Overview first, the rest alphabetical in the language on screen).
// Premium opens the site's page in the browser
function userTabs(siteUrl: string): Array<Array<SettingsTab>> {
  return [ DASHBOARD_SECTIONS, CONTENT_SECTIONS ].map((sections) => sortedByLabel(sections)
    .filter((section) => section.to !== Routes.DASHBOARD_COMMUNITIES)
    .map((section) => {
      const external = section.to === Routes.DASHBOARD_PREMIUM || section.to === Routes.DASHBOARD_SECURITY;
      return {
        id: section.to,
        to: (external) ? `${siteUrl}${section.to}` : section.to,
        label: maybeTranslate(section.label),
        icon: section.icon,
        color: section.color,
        end: section.end,
        external,
      };
    }));
}
