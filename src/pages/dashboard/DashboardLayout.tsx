import { AlarmClock, ArrowLeft, AudioLines, Bell, ChevronDown, Blocks, Brain, ChevronRight, ChevronsUpDown, ChartColumn, Coins, Files, Fingerprint, Flag, Inbox, KeyRound, LayoutDashboard, MessageSquareWarning, RadioTower, Server, Settings, Shield, ShieldCheck, SquareTerminal, Swords, Tags, Type, type LucideIcon, Users } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useMatch, useNavigate } from 'react-router';

import { isOwner, isStaff, useAuth } from '@/auth';
import { BlockedNotice } from '@/components/ui/BlockedNotice';
import { NotSoPremiumNavIcon, PremiumBadge, premiumTierFromUser } from '@/components/ui/PremiumBadge';
import { StaffWarningsNotice } from '@/components/ui/StaffWarningsNotice';
import { ToastProvider } from '@/components/ui/Toast';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { Routes } from '@/config';
import { maybeTranslate, useI18n } from '@/i18n';
import { useMeGuildQuery, useMeReportsUnreadQuery } from '@/lib/api/dashboardQueries';
import { cn, formatNumber } from '@/lib/utils';

import { CHARACTER_VAULT_PUBLIC } from './characters/access';
import { premiumLabel } from './premium';
import { communityPlatforms } from '@/components/ui/CommunityIcon';
import { PlatformMarkStack } from '@/components/ui/PlatformMark';
import { useCanScrollDown } from '@/hooks/useCanScrollRight';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { CommunitySwitcher } from './servers/CommunitySwitcher';
import { CommunityTabs } from './servers/CommunityTabs';
import { dashboardServerPath, sortedTabs, useServerTabGroups } from './servers/guildMeta';


interface Section {
  to: string,
  // a translation key, or plain English on the staff pages
  label: string,
  icon: LucideIcon,
  end?: boolean,
  // shown indented under this one, its own option in the phone menu
  children?: ReadonlyArray<Section>,
}

// The Discord Activity uses category colors for its personal settings tabs.
type PersonalSection = Section & {color: string};

// the account (export/delete your data is at the bottom of Settings). Shown with Overview first and the rest alphabetical
// in the language on screen (`sortedByLabel`), this is the English order
export const DASHBOARD_SECTIONS: ReadonlyArray<PersonalSection> = [
  {to: Routes.DASHBOARD, label: 'dash.nav.overview', icon: LayoutDashboard, color: '#cfb172', end: true},
  {to: Routes.DASHBOARD_APPLICATIONS, label: 'dash.nav.applications', icon: Blocks, color: '#3ba55c'},
  {to: Routes.DASHBOARD_COMMANDS, label: 'dash.nav.commands', icon: SquareTerminal, color: '#cfb172'},
  {to: Routes.DASHBOARD_PREMIUM, label: 'dash.nav.premium', icon: NotSoPremiumNavIcon, color: '#f0b232'},
  {to: Routes.DASHBOARD_COMMUNITIES, label: 'dash.nav.servers', icon: Server, color: '#faa81a'},
  {to: Routes.DASHBOARD_SECURITY, label: 'dash.nav.security', icon: Shield, color: '#eb459e'},
  {to: Routes.DASHBOARD_SETTINGS, label: 'dash.nav.settings', icon: Settings, color: '#00b0f4'},
];

// things the user made with the bot, alphabetical in the language on screen too
export const CONTENT_SECTIONS: ReadonlyArray<PersonalSection> = [
  {to: Routes.DASHBOARD_AI_MEMORY, label: 'dash.nav.ai_memory', icon: Brain, color: '#eb459e'},
  ...(CHARACTER_VAULT_PUBLIC ? [{to: Routes.DASHBOARD_CHARACTERS, label: 'dash.nav.characters', icon: Swords, color: '#cfb172'}] : []),
  {to: Routes.DASHBOARD_FILES, label: 'dash.nav.files', icon: Files, color: '#00b0f4'},
  {to: Routes.DASHBOARD_FONTS, label: 'dash.nav.fonts', icon: Type, color: '#3ba55d'},
  {to: Routes.DASHBOARD_REMINDERS, label: 'dash.nav.reminders', icon: AlarmClock, color: '#faa81a'},
  {to: Routes.DASHBOARD_REPORTS, label: 'dash.nav.reports', icon: MessageSquareWarning, color: '#ed4245'},
  {to: Routes.DASHBOARD_TAGS, label: 'dash.nav.tags', icon: Tags, color: '#3ba55c'},
  {to: Routes.DASHBOARD_VOICES, label: 'dash.nav.voices', icon: AudioLines, color: '#eb459e'},
];

// only shown to NotSoBot staff, owners and moderators (the routes are guarded by <RequireStaff/> too); alphabetical
export const ADMIN_SECTIONS: ReadonlyArray<Section> = [
  {to: Routes.DASHBOARD_ADMIN_APPLICATIONS, label: 'Applications', icon: Blocks},
  {to: Routes.DASHBOARD_ADMIN_COMMUNITIES, label: 'Communities', icon: Server},
  {to: Routes.DASHBOARD_ADMIN_FLAGS, label: 'Content Flags', icon: Flag},
  {to: Routes.DASHBOARD_ADMIN_REPORTS, label: 'Reports', icon: Inbox},
  {
    to: Routes.DASHBOARD_ADMIN_TAGS,
    label: 'Tags',
    icon: Tags,
    end: true,
    children: [{to: Routes.DASHBOARD_ADMIN_TAG_DIRECTORY, label: 'Tag Directory', icon: ShieldCheck}],
  },
  {to: Routes.DASHBOARD_ADMIN_USERS, label: 'Users', icon: Users},
  {to: Routes.DASHBOARD_ADMIN_VOICES, label: 'Voices', icon: AudioLines},
];

// only shown to NotSoBot owners, not moderators (the routes are guarded by <RequireStaff owner/> too); alphabetical
export const OWNER_SECTIONS: ReadonlyArray<Section> = [
  {to: Routes.DASHBOARD_OWNER_API_ACCESS, label: 'API Access', icon: KeyRound},
  ...(!CHARACTER_VAULT_PUBLIC ? [{to: Routes.DASHBOARD_CHARACTERS, label: 'Character Vault (Beta)', icon: Swords}] : []),
  {to: Routes.DASHBOARD_OWNER_CREDITS, label: 'Credits', icon: Coins},
  {to: Routes.DASHBOARD_OWNER_ENTITLEMENTS, label: 'Entitlements', icon: NotSoPremiumNavIcon},
  {to: Routes.DASHBOARD_OWNER_IDENTITIES, label: 'Identities', icon: Fingerprint},
  {to: Routes.DASHBOARD_OWNER_STATS, label: 'Stats', icon: ChartColumn},
  {to: Routes.DASHBOARD_OWNER_VOICE_NODES, label: 'Voice Nodes', icon: RadioTower},
];

// Alphabetical by the translated label like the Overview page's tiles and a server's pages, Overview stays first. The
// staff groups are plain English and keep the order they're written in
export function sortedByLabel<T extends Section>(sections: ReadonlyArray<T>): Array<T> {
  return [...sections].sort((a, b) => {
    return Number(b.to === Routes.DASHBOARD) - Number(a.to === Routes.DASHBOARD) || maybeTranslate(a.label).localeCompare(maybeTranslate(b.label));
  });
}


export function DashboardLayout() {
  const { user } = useAuth();
  const { t } = useI18n();
  // reports with something from staff they haven't seen, as a badge on Reports
  const unreadReports = useMeReportsUnreadQuery();
  const contentBadges = {[Routes.DASHBOARD_REPORTS]: unreadReports.data?.count ?? 0};
  // inside one of your communities the sidebar is that community's pages instead, so there's only ever one menu
  const serverMatch = useMatch({path: Routes.DASHBOARD_COMMUNITY, end: false});
  const activeCommunityId = serverMatch?.params.communityId;

  return (
    <ToastProvider>
      <div className='container-page py-6 sm:py-8'>
        {(user?.blocked) ? <BlockedNotice user={user} className='mb-6'/> : null}
        <StaffWarningsNotice className='mb-6'/>
        <div className='grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8'>
          {/* sticky, so on desktop it scrolls on its own once it's taller than the window; otherwise its bottom (the admin
              links) could only be reached by scrolling the page all the way down */}
          <aside
            aria-label={t('dash.label')}
            className={cn(
              'lg:sticky lg:top-20 lg:-mr-2 lg:max-h-[calc(100dvh-5.5rem)] lg:self-start lg:pr-2 lg:pb-2',
              // a community's own sidebar keeps its last group (Settings) in view and scrolls the pages above it instead
              (activeCommunityId) ? 'lg:flex lg:flex-col lg:overflow-hidden' : 'lg:overflow-y-auto lg:[scrollbar-width:thin]',
            )}
          >
            {(activeCommunityId) ? (
              <ServerSidebar guildId={activeCommunityId}/>
            ) : (
              <>
                {(user) ? (
                  <div className='mb-4 hidden items-center gap-3 px-1 lg:flex'>
                    <span className='relative inline-flex shrink-0'>
                      <UserAvatar user={user} size={64} className='size-10 rounded-full bg-surface-3'/>
                      {(() => {
                        const linked: Array<'discord' | 'telegram'> = [];
                        if (user.linked_accounts?.discord || user.discord_id) {
                          linked.push('discord');
                        }
                        if (user.linked_accounts?.telegram) {
                          linked.push('telegram');
                        }
                        return (linked.length) ? <PlatformMarkStack platforms={linked} className='absolute -right-1.5 -bottom-1' ring='ring-bg'/> : null;
                      })()}
                    </span>
                    <div className='min-w-0'>
                      <div className='truncate font-semibold text-white'>{user.username}</div>
                      {(() => {
                        const tier = premiumTierFromUser(user);
                        return (tier) ? (
                          <PremiumBadge tier={tier} className='mt-0.5 max-w-full'/>
                        ) : (
                          <div className='truncate text-xs text-subtle'>{premiumLabel(user.premium_type)}</div>
                        );
                      })()}
                    </div>
                  </div>
                ) : null}
                <SectionMenu
                  groups={[
                    {label: 'dash.group.dashboard', sections: sortedByLabel(DASHBOARD_SECTIONS)},
                    {label: 'dash.group.content', sections: sortedByLabel(CONTENT_SECTIONS), badges: contentBadges},
                    ...((isStaff(user)) ? [{label: 'Admin', sections: ADMIN_SECTIONS}] : []),
                    ...((isOwner(user)) ? [{label: 'Owner', sections: OWNER_SECTIONS}] : []),
                  ]}
                />
              </>
            )}
          </aside>

          <div className='min-w-0'>
            <Outlet/>
          </div>
        </div>
      </div>
    </ToastProvider>
  );
}


// One of your communities' pages in its groups. On a computer the open community is a switcher on top, its pages scroll
// under it and the last group (Settings among them) stays in view at the bottom; on a phone the pages are the groups' rows
// (`CommunityTabs`). The community's name and icon come from the page's own query (it's the same one, so it's only fetched once)
function ServerSidebar({ guildId }: {guildId: string}) {
  const { t } = useI18n();
  const { data: guild } = useMeGuildQuery(guildId);
  const { pathname, search } = useLocation();
  const narrow = useMediaQuery('(max-width: 1023px)');
  const musicView = new URLSearchParams(search).get('view');
  const foldNavigation = narrow && pathname.endsWith('/discord/music')
    && (musicView === 'tabletop' || (!musicView && guild && !guild.editable.music));
  const tabGroups = useServerTabGroups((guild) ? communityPlatforms(guild) : undefined);
  const groups = tabGroups.map((group) => ({
    id: group.id,
    label: t(`server_tab.group.${group.id}`),
    // Home first, the beta page last, the rest alphabetical in the language on screen
    sections: sortedTabs(group.tabs, (id) => t(`server_tab.${id}`)).map((tab) => ({
      id: tab.id,
      to: dashboardServerPath(guildId, tab.id),
      label: t(`server_tab.${tab.id}`),
      icon: tab.icon,
      // Home is the community's own url, every other page is under it
      end: tab.id === 'home',
    })),
  }));
  const footer = groups.filter((group) => group.id === 'community');
  const upper = groups.filter((group) => group.id !== 'community');
  const upperRef = useRef<HTMLDivElement>(null);
  const canScrollUpper = useCanScrollDown(upperRef, `${guildId}:${upper.length}`);
  const list = (group: typeof groups[number], first: boolean) => (
    <nav
      key={group.id}
      aria-label={t('dash.sections', {group: group.label})}
      className={cn(!first && 'mt-2')}
    >
      <h2 className='section-label mb-0.5 px-1'>{group.label}</h2>
      <SectionList sections={group.sections} compact/>
    </nav>
  );
  const navigation = (
    <>
      <div className='flex min-w-0 items-center justify-between gap-2 lg:block'>
        <Link to={Routes.DASHBOARD_COMMUNITIES} className='inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-white lg:mb-1.5 lg:min-h-0 lg:px-1'>
          <ArrowLeft aria-hidden className='size-4 shrink-0'/>
          {t('dash.all_servers')}
        </Link>
        {guild ? <CommunitySwitcher guild={guild}/> : <div aria-hidden className='h-11 w-32 rounded-md bg-surface-2 lg:w-full'/>}
      </div>
      <CommunityTabs guildId={guildId} groups={groups}/>
    </>
  );
  return (
    <div className='flex min-h-0 flex-col lg:flex-1'>
      {foldNavigation ? (
        <details>
          <summary className='cursor-pointer py-2 text-sm text-muted hover:text-fg'>
            <h1 className='inline font-semibold text-fg'>{guild?.name}</h1> · {t('tabletop.community_nav')}
          </summary>
          {navigation}
        </details>
      ) : navigation}
      <div className='relative mt-2 hidden min-h-0 flex-1 lg:flex lg:flex-col'>
        <div ref={upperRef} className='min-h-0 flex-1 overflow-y-auto pr-1 [scrollbar-width:thin]'>
          {upper.map((group, i) => list(group, i === 0))}
        </div>
        {(canScrollUpper) ? <div aria-hidden className='pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-bg to-transparent'/> : null}
      </div>
      {(footer.length) ? (
        <div className='mt-2 hidden shrink-0 border-t border-line-strong pt-2 lg:block'>
          {footer.map((group) => list(group, true))}
        </div>
      ) : null}
    </div>
  );
}


interface SectionGroup {
  // a translation key, or plain English on the staff pages
  label: string,
  sections: ReadonlyArray<Section>,
  // counts by section path, see `SectionList`
  badges?: Record<string, number>,
}

// A sidebar's sections in their groups: a list per group on desktop, one menu on phones (`SectionSelect`) instead of a
// row of buttons per group
function SectionMenu({ groups }: {groups: ReadonlyArray<SectionGroup>}) {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, '');
  const options = groups.map((group) => ({
    ...group,
    sections: group.sections.flatMap((section) => [section, ...(section.children ?? [])]).map((section) => ({
      ...section,
      group: group.label,
      badge: group.badges?.[section.to] ?? 0,
    })),
  }));
  const all = options.flatMap((group) => group.sections);
  // Longest match keeps a detail route in its section and distinguishes the tag directory from all tags.
  const current = all.filter((section) => path === section.to || path.startsWith(`${section.to}/`))
    .sort((a, b) => b.to.length - a.to.length)[0];
  const elsewhereCount = all.reduce((sum, section) => sum + (section !== current ? section.badge : 0), 0);
  const staffGroups = groups.some((group) => group.label === 'Admin');

  return (
    <>
      <SectionSelect groups={options} current={current} elsewhereCount={elsewhereCount}/>
      <div className='hidden space-y-1 lg:block'>
        {groups.map((group) => (
          <DesktopSectionGroup key={group.label} group={group} active={current?.group === group.label} initiallyOpen={!staffGroups}/>
        ))}
      </div>
    </>
  );
}


// Open the current group on entry and on cross-group navigation. Other groups keep the state the user chose.
function DesktopSectionGroup({ group, active, initiallyOpen }: {group: SectionGroup, active: boolean, initiallyOpen: boolean}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(active || initiallyOpen);
  const listId = useId();
  const unread = Object.values(group.badges ?? {}).reduce((total, count) => total + count, 0);
  const label = maybeTranslate(group.label);
  useEffect(() => {
    if (active) {
      setOpen(true);
    }
  }, [active]);

  return (
    <nav aria-label={t('dash.sections', {group: label})} className='border-b border-line-strong/60 pb-1 last:border-b-0'>
      <h2>
        <button
          type='button'
          aria-controls={listId}
          aria-expanded={open}
          className={cn('flex min-h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-md px-3 text-sm font-semibold hover:bg-surface-2', active ? 'text-fg' : 'text-muted')}
          onClick={() => setOpen(!open)}
        >
          {label}
          {unread > 0 && !open && <span className='ml-auto inline-flex items-center rounded-full bg-brand-text px-2 text-xs leading-5 font-bold text-brand-ink'>{t('dash.new_count', {count: formatNumber(unread)})}</span>}
          <ChevronDown aria-hidden className={cn('size-4 shrink-0 text-subtle', !open && '-rotate-90')}/>
        </button>
      </h2>
      <div hidden={!open} id={listId} className='pb-1'>
        <SectionList sections={group.sections} badges={group.badges}/>
      </div>
    </nav>
  );
}


type MenuOption = Section & {group: string, badge: number};

// A native grouped picker on phones and tablets. The closed face identifies the scope as well as the page.
function SectionSelect({ groups, current, elsewhereCount }: {
  groups: ReadonlyArray<{label: string, sections: ReadonlyArray<MenuOption>}>,
  current?: MenuOption,
  elsewhereCount: number,
}) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const elsewhere = elsewhereCount > 0 && current?.group !== 'Admin' && current?.group !== 'Owner';

  return (
    <div className='relative rounded-lg focus-within:outline-2 focus-within:outline-brand lg:hidden'>
      <div aria-hidden className='flex min-h-11 items-center gap-2 rounded-lg border border-line-strong bg-surface px-3 text-sm text-white'>
        {current && <span className='shrink-0 text-muted'>{maybeTranslate(current.group)}</span>}
        {current && <ChevronRight aria-hidden className='size-3.5 shrink-0 text-subtle'/>}
        {current && <current.icon className='size-4 shrink-0 text-brand-text'/>}
        <span className='min-w-0 flex-1 truncate'>{(current) ? maybeTranslate(current.label) : t('dash.choose_page')}</span>
        {(current?.badge) ? (
          <span className='min-w-5 rounded-full bg-brand-text px-1.5 text-center text-xs leading-5 font-bold text-brand-ink tabular-nums'>{formatNumber(current.badge)}</span>
        ) : null}
        {(elsewhere) ? (
          <span className='inline-flex items-center gap-1 rounded-full bg-brand-text px-2 py-0.5 text-xs font-bold text-brand-ink tabular-nums'>
            <Bell aria-hidden className='size-3'/>
            {formatNumber(elsewhereCount)}
          </span>
        ) : null}
        <ChevronsUpDown className='size-4 shrink-0 text-muted'/>
      </div>
      <select
        aria-label={t((elsewhere) ? 'dash.page_updates' : 'dash.page')}
        className='absolute inset-0 size-full cursor-pointer opacity-0'
        value={current?.to ?? ''}
        onChange={(event) => navigate(event.target.value)}
      >
        {(current) ? null : <option value='' disabled>{t('dash.choose_page')}</option>}
        {groups.map((group) => (
          <optgroup key={group.label} label={maybeTranslate(group.label)}>
            {group.sections.map((section) => (
              <option key={section.to} value={section.to}>
                {maybeTranslate(section.label)}{(section.badge) ? t('dash.new_count', {count: formatNumber(section.badge)}) : ''}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </div>
  );
}


// A group's links, desktop only (phones get `SectionSelect`). `badges`: counts by section path, shown on the right of the
// link when there's any
function SectionList({ sections, badges, compact = false }: {sections: ReadonlyArray<Section>, badges?: Record<string, number>, compact?: boolean}) {
  const { t } = useI18n();
  const { pathname } = useLocation();
  // a section with pages nested under it only steps back for those: its own item urls (`/tags/<id>` under Tags, beside
  // `/tags/directory`) still light it up
  const underChild = (section: Section) => !!section.children?.some((child) => pathname === child.to || pathname.startsWith(`${child.to}/`));
  return (
    <ul className='flex flex-col gap-0.5'>
      {sections.flatMap((section): Array<Section & {nested?: boolean, last?: boolean}> => [
        section,
        ...(section.children ?? []).map((child, i, children) => ({...child, nested: true, last: i === children.length - 1})),
      ]).map((section) => (
        <li key={section.to} className={cn((section.nested) && 'relative pl-8')}>
          {/* a tree line: an elbow from the parent's icon into this link, plus a stem on to the next child */}
          {(section.nested) ? (
            <>
              <span aria-hidden className='pointer-events-none absolute -top-2.5 left-5 h-[30px] w-2.5 rounded-bl-md border-b border-l border-subtle/70'/>
              {(!section.last) ? (
                <span aria-hidden className='pointer-events-none absolute top-5 -bottom-0.5 left-5 border-l border-subtle/70'/>
              ) : null}
            </>
          ) : null}
          <NavLink
            to={section.to}
            end={(section.children) ? section.end && underChild(section) : section.end}
            className={({ isActive }) => cn(
              'group flex items-center gap-2.5 rounded-md border border-transparent px-3 text-sm whitespace-nowrap transition-colors',
              compact ? 'py-1' : 'py-2',
              (isActive) ? 'border-brand/45 bg-surface-3 font-semibold text-white' : 'text-muted hover:bg-surface-2 hover:text-white',
            )}
          >
            <section.icon aria-hidden className='size-4 shrink-0 text-muted transition-colors group-hover:text-white group-aria-[current=page]:text-brand-text'/>
            {maybeTranslate(section.label)}
            {(badges?.[section.to]) ? (
              <span className='ml-auto min-w-5 rounded-full bg-brand-text px-1.5 text-center text-xs leading-5 font-bold text-brand-ink tabular-nums'>
                {formatNumber(badges[section.to])}
                <span className='sr-only'>{t('dash.with_updates')}</span>
              </span>
            ) : null}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}
