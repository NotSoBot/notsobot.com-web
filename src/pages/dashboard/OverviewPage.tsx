import { ChevronDown, ChevronRight, MessagesSquare, Settings } from 'lucide-react';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router';

import { isOwner, isStaff, useAuth } from '@/auth';
import { NotSoPremiumIcon, NotSoPremiumNavIcon, premiumTierFromUser, premiumTierTranslationKey } from '@/components/ui/PremiumBadge';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { Routes } from '@/config';
import { activeLanguage, maybeTranslate, translate, useI18n } from '@/i18n';
import {
  isDiscordGrantError,
  isScopeMismatch,
  useMeApplicationsQuery,
  useMeCommandsQuery,
  useMeFilesQuery,
  useMeGuildListingQuery,
  useMeLLMMemoriesQuery,
  useMeRemindersQuery,
  useMeReportsQuery,
  useMeReportsUnreadQuery,
  useMeSettingsQuery,
  useMeTagsQuery,
  useMeVoicesQuery,
  useSavedFontsQuery,
} from '@/lib/api/dashboardQueries';
import { useMeCharactersQuery } from '@/lib/api/characters';
import { UserFlags } from '@/lib/api';
import { userDisplayTag } from '@/lib/discord';
import { cn, formatDate, formatMemory, formatNumber, toDate } from '@/lib/utils';

import { characterVaultOpenTo } from './characters/access';
import { ADMIN_SECTIONS, CONTENT_SECTIONS, OWNER_SECTIONS, sortedByLabel } from './DashboardLayout';
import { OverviewStaffQueue } from './OverviewStaffQueue';
import { premiumLabel } from './premium';
import { Skeleton } from './ui';


type DashboardSection = (typeof ADMIN_SECTIONS)[number];

// the sidebar's groups, including nested destinations like Tag Directory, alphabetical
function sortedSections(sections: ReadonlyArray<DashboardSection>): Array<DashboardSection> {
  return sortedByLabel(sections.flatMap((section) => [section, ...(section.children ?? [])]));
}

// `in 20m`, `in 5h`, then the date once it's more than two days off
function formatUpcoming(value: string): string {
  const minutes = Math.max(1, Math.round((toDate(value).getTime() - Date.now()) / 60000));
  if (minutes < 60) {
    return translate('overview.in_minutes', {count: minutes});
  }
  const hours = Math.round(minutes / 60);
  return (hours < 48) ? translate('overview.in_hours', {count: hours}) : translate('overview.on_date', {date: formatDate(value)});
}

// Counts share their detail with the corresponding library page.
interface ContentStat {
  // null while loading, undefined when it couldn't load
  count: number | null | undefined,
  detail?: ReactNode,
}

// the language's name for the user card's settings (`ja` is Japanese, or japonés on the Spanish site), the code when
// the browser doesn't know it
function languageName(locale: string): string {
  try {
    return new Intl.DisplayNames([activeLanguage()], {type: 'language'}).of(locale) ?? locale;
  } catch {
    return locale;
  }
}

// `Asia/Tokyo` is Tokyo
function timezoneCity(timezone: string): string {
  return timezone.split('/').pop()!.replace(/_/g, ' ');
}

// a query's count for its tile, null while loading and undefined when it failed (a failed refetch keeps the count it had)
function countOf(query: {isPending: boolean}, count: number | undefined): number | null | undefined {
  return (count !== undefined) ? count : (query.isPending) ? null : undefined;
}


export function OverviewPage() {
  const [ accountOpen, setAccountOpen ] = useState(false);
  const { user } = useAuth();
  const { t, rich } = useI18n();
  const guilds = useMeGuildListingQuery();
  const applications = useMeApplicationsQuery();
  const settings = useMeSettingsQuery();
  // the history page's unfiltered first page, so opening it after this is instant
  const commands = useMeCommandsQuery({guildId: null, channelId: null, commandId: null, commandType: null, result: null, page: 0});
  // the same query as the sidebar's badge
  const unreadReports = useMeReportsUnreadQuery().data?.count;
  // the content tiles, from the same queries as those pages' default views so opening one after is instant
  const memories = useMeLLMMemoriesQuery();
  const files = useMeFilesQuery({query: '', sortBy: 'newest', temporary: null, page: 0});
  const reminders = useMeRemindersQuery();
  const reports = useMeReportsQuery({query: '', status: null, sortBy: 'updated', page: 0});
  const tags = useMeTagsQuery('', 'newest');
  const voices = useMeVoicesQuery();
  const fonts = useSavedFontsQuery(null);
  const characters = useMeCharactersQuery(characterVaultOpenTo(user));

  if (!user) {
    return null;
  }

  // most accounts have no API access: "0 • No API access" is noise for them, so the stat is only there for those who can
  // make applications or have some (the sidebar keeps its link either way). Until the query answers (or when it fails)
  // that's the session's API access flag, so the tile is in the grid from the start instead of pushing the others over
  const apiAccess = isOwner(user) || (user.flags & UserFlags.API_ACCESS) === UserFlags.API_ACCESS;
  const showApplications = (applications.data) ? (applications.data.can_create || 0 < applications.data.count) : apiAccess;
  const manageable = guilds.data?.guilds.filter((guild) => guild.can_manage).length ?? 0;

  const now = Date.now();
  const nextReminder = reminders.data?.items
    .map((reminder) => reminder.timestamp_start)
    .filter((value): value is string => !!value && now < toDate(value).getTime())
    .sort((a, b) => toDate(a).getTime() - toDate(b).getTime())[0];
  const globalMemories = memories.data?.items.filter((memory) => !memory.community_id).length ?? 0;
  const newestVoice = [...(voices.data?.items ?? [])].sort((a, b) => toDate(b.created).getTime() - toDate(a.created).getTime())[0];
  const contentStats: Record<string, ContentStat> = {
    [Routes.DASHBOARD_AI_MEMORY]: {
      count: countOf(memories, memories.data?.items.length),
      detail: (memories.data) ? `${t('overview.memories', {used: formatNumber(globalMemories), limit: formatNumber(memories.data.limits.global)})}${(globalMemories < memories.data.items.length) ? t('overview.memories_servers', {count: formatNumber(memories.data.items.length - globalMemories)}) : ''}` : undefined,
    },
    [Routes.DASHBOARD_FILES]: {
      count: countOf(files, files.data?.total.count),
      detail: (files.data) ? ((files.data.total.count) ? t('overview.stored', {size: formatMemory(files.data.total.size, 1)}) : t('overview.nothing_uploaded')) : undefined,
    },
    [Routes.DASHBOARD_FONTS]: {
      count: countOf(fonts, fonts.data?.items.length),
      detail: (fonts.data) ? ((fonts.data.items.length) ? t('overview.fonts', {used: formatNumber(fonts.data.items.length), limit: formatNumber(fonts.data.limit)}) : t('overview.no_fonts')) : undefined,
    },
    [Routes.DASHBOARD_REMINDERS]: {
      count: countOf(reminders, reminders.data?.count),
      detail: (reminders.data) ? ((nextReminder) ? t('overview.next', {when: formatUpcoming(nextReminder)}) : t((reminders.data.count) ? 'overview.none_coming' : 'overview.none_set')) : undefined,
    },
    [Routes.DASHBOARD_REPORTS]: {
      count: countOf(reports, reports.data?.count),
      detail: unreadReports === 0 && reports.data ? t(reports.data.count ? 'overview.caught_up' : 'overview.none_sent') : undefined,
    },
    [Routes.DASHBOARD_TAGS]: {
      count: countOf(tags, tags.data?.count),
      detail: (tags.data) ? ((tags.data.items[0]) ? rich('overview.newest', {b: (chunk) => <span className='text-muted'>{chunk}</span>}, {name: tags.data.items[0].name}) : t('overview.no_tags')) : undefined,
    },
    [Routes.DASHBOARD_VOICES]: {
      count: countOf(voices, voices.data?.count),
      detail: (voices.data) ? ((newestVoice) ? rich('overview.newest', {b: (chunk) => <span className='text-muted'>{chunk}</span>}, {name: newestVoice.name}) : t('overview.no_voices')) : undefined,
    },
    [Routes.DASHBOARD_CHARACTERS]: {
      count: countOf(characters, characters.data?.items.length),
      detail: (characters.data) ? ((characters.data.items[0]) ? rich('overview.newest', {b: (chunk) => <span className='text-muted'>{chunk}</span>}, {name: characters.data.items[0].name}) : t('overview.no_characters')) : undefined,
    },
  };

  // a user cached from before the api returned it has no field at all
  const accentColor = (typeof user.accent_color === 'number') ? `#${user.accent_color.toString(16).padStart(6, '0')}` : null;

  const premiumTier = premiumTierFromUser(user);
  const tierLabel = (premiumTier) ? t(premiumTierTranslationKey(premiumTier)) : premiumLabel(user.premium_type);

  return (
    <div className='space-y-6'>
      <header className='flex flex-wrap items-center gap-x-4 gap-y-2'>
        <span className='shrink-0 rounded-full border-2 border-line-strong p-0.5' style={accentColor ? {borderColor: accentColor} : undefined}>
          <UserAvatar user={user} size={128} className='size-12 rounded-full sm:size-14'/>
        </span>
        <div className='min-w-0 flex-1'>
          <h1 title={userDisplayTag(user)} className='truncate text-2xl font-semibold text-white sm:text-3xl'>{userDisplayTag(user)}</h1>
          <p className='truncate font-mono text-xs text-subtle'>{user.id}</p>
        </div>
        <button type='button' aria-expanded={accountOpen} aria-controls='overview-account-links' onClick={() => setAccountOpen(!accountOpen)}
          className='inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md px-2 text-sm text-muted hover:bg-surface-2 hover:text-white max-[380px]:border max-[380px]:border-line-strong sm:hidden'>
          <span className='max-[380px]:sr-only'>{t('overview.account_details')}</span>
          <ChevronDown aria-hidden className={cn('size-4', accountOpen && 'rotate-180')}/>
        </button>
        <div id='overview-account-links' className={cn('max-w-full flex-wrap items-center gap-x-4 max-sm:basis-full sm:flex', accountOpen ? 'flex' : 'hidden')}>
          <Link to={Routes.DASHBOARD_PREMIUM} title={t('overview.premium_title')} className='inline-flex min-h-11 items-center gap-1.5 rounded text-sm text-muted hover:text-white'>
            {(premiumTier) ? <NotSoPremiumIcon tier={premiumTier} className='size-4'/> : <NotSoPremiumNavIcon className='size-4'/>}
            {tierLabel}
          </Link>
          <Link to={Routes.DASHBOARD_SETTINGS} title={t('overview.settings_title')} className='inline-flex min-h-11 min-w-0 max-w-full items-center gap-1.5 rounded text-sm text-muted hover:text-white'>
            <Settings aria-hidden className='size-4 shrink-0'/>
            {(settings.isPending) ? <Skeleton className='h-4 w-28'/> : (settings.data) ? (
              <span className='truncate'>
                {(settings.data.locale) ? languageName(settings.data.locale) : t('overview.auto_language')}
                <span className='text-subtle'> · </span>
                {(settings.data.timezone) ? timezoneCity(settings.data.timezone) : 'UTC'}
              </span>
            ) : t('dash.nav.settings')}
          </Link>
        </div>
      </header>

      {isStaff(user) && <OverviewStaffQueue/>}

      <section aria-labelledby='overview-dashboard'>
        <h2 id='overview-dashboard' className='sr-only'>{t('dash.group.dashboard')}</h2>
        <div className='rounded-lg border border-line-strong/65'>
          {!!unreadReports && <ReportUpdatesNotice count={unreadReports}/>}
          <div className={cn('grid divide-y divide-line-strong/60 sm:divide-x sm:divide-y-0', showApplications ? 'sm:grid-cols-3' : 'sm:grid-cols-2')}>
            {(showApplications) ? (
              <Stat
                label={t('overview.applications')}
                to={Routes.DASHBOARD_APPLICATIONS}
                value={(applications.data) ? formatNumber(applications.data.count) : (applications.isPending) ? null : '—'}
                detail={(!applications.data) ? undefined : (applications.data.can_create) ? t('overview.can_make', {limit: formatNumber(applications.data.limit)}) : t('overview.no_api')}
              />
            ) : null}
            <Stat
              label={t('overview.commands')}
              to={Routes.DASHBOARD_COMMANDS}
              value={(commands.data) ? formatNumber(commands.data.total) : (commands.isPending) ? null : '—'}
              detail={(commands.data?.first_used) ? t('overview.since', {date: formatDate(commands.data.first_used)}) : undefined}
            />
            <Stat
              label={t('overview.servers')}
              to={Routes.DASHBOARD_COMMUNITIES}
              value={(guilds.data) ? formatNumber(guilds.data.guilds.length) : (guilds.isPending) ? null : '—'}
              detail={
                (guilds.data?.complete === false || isScopeMismatch(guilds.error)) ? t('overview.allow_servers')
                  : (isDiscordGrantError(guilds.error)) ? t('overview.relogin')
                  : (guilds.data) ? t('overview.can_manage', {count: formatNumber(manageable)}) : undefined
              }
            />
          </div>
        </div>
      </section>

      <section aria-labelledby='overview-content'>
        <h2 id='overview-content' className='mb-2 text-lg font-semibold text-white'>{t('dash.group.content')}</h2>
        <ul className='grid gap-px overflow-hidden rounded-lg border border-line-strong bg-line-strong sm:grid-cols-2'>
          {sortedByLabel(CONTENT_SECTIONS).map((section) => (
            <li key={section.to} className='sm:last:odd:col-span-2'>
              <ContentRow section={section} stat={contentStats[section.to] ?? {count: undefined}}/>
            </li>
          ))}
        </ul>
      </section>

      {isStaff(user) && (
        <div className='grid items-start gap-6 sm:grid-cols-2'>
          <StaffLinks id='overview-admin' title='Admin' sections={ADMIN_SECTIONS}/>
          {isOwner(user) && <StaffLinks id='overview-owner' title='Owner' sections={OWNER_SECTIONS}/>}
        </div>
      )}
    </div>
  );
}


function ContentRow({ section, stat: {count, detail} }: {section: (typeof CONTENT_SECTIONS)[number], stat: ContentStat}) {
  return (
    <Link
      to={section.to}
      style={{'--category': section.color} as CSSProperties}
      className='group flex h-full min-h-16 items-center gap-3 bg-surface px-4 py-2.5 hover:bg-surface-2 focus-visible:-outline-offset-2'
    >
      <section.icon aria-hidden className='size-4.5 shrink-0 text-[color-mix(in_srgb,var(--category)_45%,var(--color-muted))]'/>
      <span className='grid min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-2'>
        <span className='min-w-[2ch] text-right text-lg leading-tight font-semibold text-white tabular-nums'>
          {(count === null) ? <Skeleton className='inline-block h-5 w-5'/> : (count === undefined) ? '—' : formatNumber(count)}
        </span>
        <span className='text-sm font-medium text-fg'>{maybeTranslate(section.label)}</span>
        {(count === null) ? <Skeleton className='col-start-2 mt-1 h-4 w-24'/> : detail && <span className='col-start-2 mt-0.5 text-sm break-words text-muted'>{detail}</span>}
      </span>
      <ChevronRight aria-hidden className='size-4 shrink-0 text-subtle group-hover:text-white'/>
    </Link>
  );
}


function StaffLinks({ id, title, sections }: {id: string, title: string, sections: ReadonlyArray<DashboardSection>}) {
  return (
    <details aria-labelledby={id} className='group/shortcuts border-t border-line-strong/65'>
      <summary id={id} className='flex min-h-11 cursor-pointer list-none items-center justify-between rounded-sm text-sm font-medium text-muted hover:text-white [&::-webkit-details-marker]:hidden'>
        {title}<ChevronDown aria-hidden className='size-4 group-open/shortcuts:rotate-180'/>
      </summary>
      <ul className='divide-y divide-line-strong/60 border-y border-line-strong/60'>
        {sortedSections(sections).map((section) => (
          <li key={section.to}>
            <Link to={section.to} className='flex min-h-11 items-center gap-3 py-2 text-sm text-fg hover:bg-surface-2 hover:text-white'>
              <section.icon aria-hidden className='size-4 shrink-0 text-muted'/>
              {section.label}
              <ChevronRight aria-hidden className='ml-auto size-4 shrink-0 text-subtle'/>
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}


// only while staff sent something on a report they haven't opened yet
function ReportUpdatesNotice({ count }: {count: number}) {
  const { plural } = useI18n();
  return (
    <Link to={Routes.DASHBOARD_REPORTS} className='group flex min-h-11 items-center gap-2.5 rounded-t-lg border-b border-line-strong/65 bg-surface px-4 py-2 text-sm font-medium text-fg hover:bg-surface-2'>
      <MessagesSquare aria-hidden className='size-4 shrink-0 text-brand-text'/>
      {plural('overview.personal_updates', count)}
      <ChevronRight aria-hidden className='ml-auto size-4 shrink-0 text-subtle group-hover:text-fg'/>
    </Link>
  );
}


function Stat({ label, value, detail, to }: {label: string, value: ReactNode | null, detail?: string, to: string}) {
  return (
    <Link to={to} className='flex min-h-11 min-w-0 flex-wrap items-baseline gap-x-2 self-stretch px-4 py-2.5 hover:bg-surface-2 sm:block'>
      <span className='text-sm text-muted'>{label}</span>
      <span className='text-lg font-semibold text-fg tabular-nums sm:ml-2'>
        {(value === null) ? <Skeleton className='inline-block h-5 w-6'/> : value}
      </span>
      {(detail) ? <span className='ml-auto text-xs text-muted sm:ml-0 sm:block'>{detail}</span> : null}
    </Link>
  );
}
