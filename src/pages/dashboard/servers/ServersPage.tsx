import { ChevronRight, Pin, PinOff, Plus, Search, Server, ServerCog, KeyRound } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router';

import { useAuth } from '@/auth';
import { BotInviteLink } from '@/components/BotInviteLink';
import { communityPlatforms, CommunityIcon } from '@/components/ui/CommunityIcon';
import { PLATFORM_LABEL, PlatformMark } from '@/components/ui/PlatformMark';
import { PremiumBadge } from '@/components/ui/PremiumBadge';
import { SearchInput } from '@/components/ui/SearchInput';
import { Segmented } from '@/components/ui/Segmented';
import { useToast } from '@/components/ui/Toast';
import { useSearchParamState } from '@/hooks/useSearchParamState';
import { translate, useI18n, type TranslationKey } from '@/i18n';
import type { CommunityPlace, CommunityPlatform, UserGuildSummary } from '@/lib/api';
import {
  errorMessage,
  isDiscordGrantError,
  isScopeMismatch,
  useMeGuildListingQuery,
  useMeSettingsQuery,
  usePatchMeSettingsMutation,
} from '@/lib/api/dashboardQueries';
import { cn } from '@/lib/utils';

import { DashboardHeader, EmptyState, ErrorPanel, Skeleton } from '../ui';
import { GuildIcon } from './GuildIcon';
import { JoinSuggestion } from './JoinSuggestion';
import { dashboardServerPath } from './guildMeta';


// two columns in the dashboard's content column (a card is wide enough for a name to wrap on two lines instead of being
// cut off), three once there's room for them
const COMMUNITY_GRID = 'grid grid-cols-[repeat(auto-fill,minmax(min(100%,22rem),1fr))] gap-3';

// the page's sections, in order. A pinned community is only in Pinned, the rest go by what you can do there. Last are the
// servers they can manage that NotSoBot isn't in (the listing's `addable`)
const SECTIONS: Array<{key: SectionKey, title: TranslationKey}> = [
  {key: 'pinned', title: 'servers.section.pinned'},
  {key: 'owned', title: 'servers.section.owned'},
  {key: 'manage', title: 'servers.section.manage'},
  {key: 'member', title: 'servers.section.member'},
  {key: 'addable', title: 'servers.section.addable'},
];
type SectionKey = 'pinned' | 'owned' | 'manage' | 'member' | 'addable';

function sectionOf(guild: UserGuildSummary, pinned: Set<string>): SectionKey {
  if (pinned.has(guild.id)) {
    return 'pinned';
  }
  return (guild.owner) ? 'owned' : (guild.can_manage) ? 'manage' : 'member';
}

function byName(guilds: Array<UserGuildSummary> | undefined): Array<UserGuildSummary> {
  return (guilds ?? []).slice().sort((a, b) => a.name.localeCompare(b.name));
}


const MAX_PINNED = 100;

const PLATFORM_FILTERS = ['all', 'discord', 'telegram'] as const;
type PlatformFilter = (typeof PLATFORM_FILTERS)[number];

export function ServersPage() {
  const { t } = useI18n();
  const toast = useToast();
  const { data: listing, isPending, isError, error, refetch, isRefetching } = useMeGuildListingQuery();
  const data = listing?.communities ?? listing?.guilds;
  // on the account (user settings), so every device has them, in the order they were pinned. A community you've left just
  // stops showing up. The settings save optimistically, so a pin moves right away and moves back if it fails
  const settings = useMeSettingsQuery();
  const patchSettings = usePatchMeSettingsMutation();
  const pinnedIds = useMemo(
    () => settings.data?.dashboard_pinned_communities ?? settings.data?.dashboard_pinned_guilds ?? [],
    [settings.data],
  );
  const pinned = useMemo(() => new Set(pinnedIds), [pinnedIds]);
  const savePins = (ids: Array<string>) => {
    // mutateAsync, not mutate's per-call onError: that only runs for the latest call, so pin A failing after pin B was
    // clicked never said so. The cache is put right by the hook either way
    patchSettings.mutateAsync({dashboard_pinned_communities: ids.slice(0, MAX_PINNED)}).catch((saveError: unknown) => {
      toast(errorMessage(saveError, translate('servers.pin_error')), 'error');
    });
  };
  const togglePin = (guildId: string) => {
    savePins((pinned.has(guildId)) ? pinnedIds.filter((id) => id !== guildId) : [...pinnedIds, guildId]);
  };

  // alphabetical within each section, pinned ones in the order they were pinned
  const guilds = useMemo(() => byName(data), [data]);
  const addable = useMemo(() => byName(listing?.addable), [listing?.addable]);

  // `?q=` filters by name (or an exact id), `?platform=` by where the community is. Both are kept in the url so they're still
  // there coming back from a community
  const { searchParams, update } = useSearchParamState();
  const query = searchParams.get('q') || '';
  // the filter is only there once there's something to tell apart: a community on more than one platform, or on a second one
  const platformsSeen = useMemo(() => new Set(guilds.flatMap(communityPlatforms)), [guilds]);
  const filterShown = platformsSeen.size > 1;
  const platformParam = searchParams.get('platform');
  const platform: PlatformFilter = (filterShown && PLATFORM_FILTERS.includes(platformParam as PlatformFilter)) ? platformParam as PlatformFilter : 'all';
  const [ shown, shownAddable ] = useMemo(() => {
    const search = query.trim().toLowerCase();
    const matches = (guild: UserGuildSummary) => guild.name.toLowerCase().includes(search) || guild.id === search;
    const onPlatform = (guild: UserGuildSummary) => platform === 'all' || communityPlatforms(guild).includes(platform);
    const found = guilds.filter((guild) => onPlatform(guild) && (!search || matches(guild)));
    // the servers NotSoBot isn't in yet are Discord's, they're not on a Telegram list
    const foundAddable = (platform === 'telegram') ? [] : (search) ? addable.filter(matches) : addable;
    return [found, foundAddable];
  }, [guilds, addable, query, platform]);
  const telegramAddUrl = (platform === 'discord') ? null : listing?.telegram_add_url ?? null;
  const sections = useMemo(() => {
    return SECTIONS.map((section) => {
      const items = (section.key === 'addable') ? shownAddable : shown.filter((guild) => sectionOf(guild, pinned) === section.key);
      if (section.key === 'pinned') {
        items.sort((a, b) => pinnedIds.indexOf(a.id) - pinnedIds.indexOf(b.id));
      }
      return {...section, items};
    }).filter((section) => section.items.length || (section.key === 'addable' && telegramAddUrl && !query.trim()));
  }, [shown, shownAddable, pinned, pinnedIds, telegramAddUrl, query]);

  return (
    <>
      <DashboardHeader
        title={t('dash.nav.servers')}
        description={t('servers.description')}
      />

      {(listing && !listing.complete) ? <MissingServersNotice className='mb-4'/> : null}

      {(isPending) ? (
        <ServerGridSkeleton/>
      ) : (isScopeMismatch(error)) ? (
        <ScopeMismatchCard/>
      ) : (isDiscordGrantError(error)) ? (
        <ScopeMismatchCard reason='grant'/>
      ) : (isError) ? (
        <ErrorPanel title={t('servers.load_error')} message={errorMessage(error)} onRetry={() => refetch()} retrying={isRefetching}/>
      ) : (!guilds.length && !addable.length) ? (
        <EmptyState icon={<Server className='size-10'/>} title={t('servers.empty')}>
          <BotInviteLink source='dash-servers' className='mt-3 inline-flex btn btn-discord'>{t('servers.add')}</BotInviteLink>
        </EmptyState>
      ) : (
        <>
          <div className='mb-4 flex flex-col items-start gap-3 sm:flex-row sm:items-center'>
            <SearchInput
              className='w-full min-w-0 sm:flex-1'
              value={query}
              onValueChange={(value) => update({q: value})}
              placeholder={t('servers.search_placeholder')}
              aria-label={t('servers.search_label')}
            />
            {(filterShown) ? (
              <Segmented
                label={t('servers.filter_label')}
                value={platform}
                options={PLATFORM_FILTERS.map((value) => ({value, label: (value === 'all') ? t('servers.filter_all') : t(PLATFORM_LABEL[value])}))}
                onChange={(value) => update({platform: (value === 'all') ? '' : value})}
              />
            ) : null}
          </div>
          <JoinSuggestion communities={guilds}/>
          {(shown.length || shownAddable.length || telegramAddUrl) ? (
            <div className='space-y-6'>
              {sections.map((section) => {
                const showTelegramAdd = section.key === 'addable' && !!telegramAddUrl && !query.trim();
                const count = section.items.length + Number(showTelegramAdd);
                return (
                  <section key={section.key} aria-labelledby={`servers-${section.key}`}>
                    <h2 id={`servers-${section.key}`} className='section-label mb-2'>
                      {t(section.title)} <span className='text-subtle'>({count})</span>
                    </h2>
                    <ul className={COMMUNITY_GRID}>
                      {section.items.map((guild) => (section.key === 'addable') ? (
                        <AddServerCard key={guild.id} guild={guild}/>
                      ) : (
                        <ServerCard key={guild.id} guild={guild} pinned={pinned.has(guild.id)} onTogglePin={() => togglePin(guild.id)}/>
                      ))}
                      {(showTelegramAdd) ? <AddTelegramCard url={telegramAddUrl}/> : null}
                    </ul>
                  </section>
                );
              })}
            </div>
          ) : (
            <EmptyState icon={<Search className='size-10'/>} title={t('servers.empty_search')}>{t('servers.empty_search_description')}</EmptyState>
          )}
        </>
      )}
    </>
  );
}


// what you are in a community. On one platform it's just the role; on several the role goes with the platforms it's on
// ("Owner · Discord + Telegram"), or with each one when it differs ("Owner on Discord · Can manage on Telegram")
export function roleLine(guild: Pick<UserGuildSummary, 'owner' | 'can_manage' | 'platforms'>): string {
  const roleLabel = (role: CommunityPlace['role']) => translate((role === 'owner') ? 'dash.role.owner' : (role === 'manager') ? 'dash.role.manager' : 'dash.role.member');
  const places = guild.platforms ?? [];
  if (places.length < 2) {
    return translate((guild.owner) ? 'dash.role.owner' : (guild.can_manage) ? 'dash.role.manager' : 'dash.role.member');
  }
  const name = (platform: CommunityPlatform) => translate(PLATFORM_LABEL[platform]);
  if (places.every((place) => place.role === places[0].role)) {
    return translate('servers.role_all', {role: roleLabel(places[0].role), platforms: places.map((place) => name(place.platform)).join(' + ')});
  }
  return places.map((place) => translate('servers.role_on', {role: roleLabel(place.role), platform: name(place.platform)})).join(' · ');
}


// The whole card is the link (stretched over it by the name's `after`); the pin is a sibling above it, a button can't go inside
// a link. It's always there on a touch screen, on hover or focus with a pointer, and stays once pinned. It's 44px to
// press and draws 28
function ServerCard({ guild, pinned, onTogglePin }: {guild: UserGuildSummary, pinned: boolean, onTogglePin: () => void}) {
  const { t } = useI18n();
  const PinIcon = (pinned) ? PinOff : Pin;
  return (
    <li className='group/server card card-hover relative flex items-center gap-3 p-4 pr-2 focus-within:border-line-strong'>
      <CommunityIcon community={guild} size={48} className='size-12 text-sm'/>
      <div className='min-w-0 flex-1'>
        <Link
          to={dashboardServerPath(guild.id)}
          className='line-clamp-2 font-medium break-words text-white after:absolute after:inset-0 after:rounded-lg'
          title={guild.name}
        >
          {guild.name}
        </Link>
        <div className='mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-subtle'>
          <span>{roleLine(guild)}</span>
          <PremiumBadge tier={guild.premium_tier} short/>
        </div>
      </div>
      <button
        type='button'
        className={cn(
          'relative z-10 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full focus-visible:opacity-100',
          (pinned) ? 'text-brand-text' : 'text-subtle hover:text-white [@media(hover:hover)]:opacity-45 [@media(hover:hover)]:hover:opacity-100 [@media(hover:hover)]:focus-visible:opacity-100',
        )}
        aria-pressed={pinned}
        aria-label={t((pinned) ? 'servers.unpin_label' : 'servers.pin_label', {name: guild.name})}
        title={t((pinned) ? 'servers.unpin' : 'servers.pin')}
        onClick={onTogglePin}
      >
        <span className='flex size-7 items-center justify-center rounded-full border border-line-strong bg-surface-2'>
          <PinIcon aria-hidden className='size-3.5'/>
        </span>
      </button>
      <ChevronRight aria-hidden className='mr-1 size-4 shrink-0 text-subtle transition-colors group-hover/server:text-white'/>
    </li>
  );
}


// a server they can manage that NotSoBot isn't in, the whole card is the invite with that server picked. Dashed: it's not
// one of theirs yet
function AddServerCard({ guild }: {guild: UserGuildSummary}) {
  const { t } = useI18n();
  return (
    <li>
      <BotInviteLink
        guildId={guild.discord_guild_id ?? guild.id}
        source='dash-server'
        className='group card card-hover flex h-full items-center gap-3 border-dashed border-line-strong bg-transparent p-4 hover:border-subtle'
        aria-label={t('servers.add_to_label', {name: guild.name})}
      >
        <span className='relative inline-flex shrink-0'>
          <GuildIcon guild={guild} size={48} className='size-12 text-sm'/>
          <PlatformMark platform='discord' className='absolute -right-1.5 -bottom-1.5' ring='ring-bg'/>
        </span>
        <div className='min-w-0 flex-1'>
          <span className='line-clamp-2 font-medium break-words text-white' title={guild.name}>{guild.name}</span>
          <div className='mt-0.5 text-xs text-subtle'>{t((guild.owner) ? 'dash.role.owner' : 'dash.role.manager')}</div>
        </div>
        <span className='inline-flex shrink-0 items-center gap-1.5 rounded-md bg-surface-3 px-2.5 py-1.5 text-xs font-semibold text-fg transition-colors group-hover:bg-cta group-hover:text-cta-ink'>
          <Plus aria-hidden className='size-3.5'/>
          {t('servers.add_to')}
        </span>
      </BotInviteLink>
    </li>
  );
}


// Telegram has no list of the chats someone is in, so adding the bot starts there: Telegram's own picker for the group
function AddTelegramCard({ url }: {url: string}) {
  const { t } = useI18n();
  return (
    <li>
      <a
        href={url}
        target='_blank'
        rel='noopener noreferrer'
        className='group card card-hover flex h-full items-center gap-3 border-dashed border-line-strong bg-transparent p-4 hover:border-subtle'
        aria-label={t('servers.add_telegram_label')}
      >
        <span className='flex size-12 shrink-0 items-center justify-center rounded-2xl border border-dashed border-line-strong'>
          <PlatformMark platform='telegram' className='size-7' ring='ring-transparent'/>
        </span>
        <div className='min-w-0 flex-1'>
          <span className='font-medium text-white'>{t('servers.add_telegram')}</span>
          <div className='mt-0.5 text-xs text-subtle'>{t('servers.add_telegram_hint')}</div>
        </div>
        <span className='inline-flex shrink-0 items-center gap-1.5 rounded-md bg-surface-3 px-2.5 py-1.5 text-xs font-semibold text-fg transition-colors group-hover:bg-telegram group-hover:text-cta-ink'>
          <Plus aria-hidden className='size-3.5'/>
          {t('servers.add_telegram_button')}
        </span>
      </a>
    </li>
  );
}


// the list without the `guilds` scope is only the servers NotSoBot has seen them in, this asks for it to show them all.
// `compact` is one line, for pickers inside dialogs
export function MissingServersNotice({ className, compact = false }: {className?: string, compact?: boolean}) {
  const { login } = useAuth();
  const { t } = useI18n();
  const allow = () => login('servers-missing', undefined, {scopes: ['guilds']});
  if (compact) {
    return (
      <p className={cn('text-xs text-subtle', className)}>
        {t('servers.missing_title')}{' '}
        <button type='button' className='cursor-pointer text-brand-text hover:underline' onClick={allow}>
          {t('servers.missing_button')}
        </button>
      </p>
    );
  }
  return (
    <div role='status' className={cn('flex flex-col gap-3 rounded-md border border-brand/40 bg-brand/10 px-4 py-3 text-sm sm:flex-row sm:items-center', className)}>
      <ServerCog aria-hidden className='hidden size-5 shrink-0 text-brand-text sm:block'/>
      <div className='min-w-0 flex-1'>
        <p className='font-semibold text-white'>{t('servers.missing_title')}</p>
        <p className='mt-0.5 text-muted'>{t('servers.missing_description')}</p>
      </div>
      <button type='button' className='btn btn-sm btn-discord shrink-0' onClick={allow}>{t('servers.missing_button')}</button>
    </div>
  );
}


// `scope`: the login didn't ask for the `guilds` scope (it's only asked for once someone wants their server list);
// `grant`: Discord revoked/expired the login. Either way it logs in again asking for it
export function ScopeMismatchCard({ reason = 'scope' }: {reason?: 'scope' | 'grant'}) {
  const { login } = useAuth();
  const { t } = useI18n();
  return (
    <div className='card flex flex-col items-center gap-4 p-8 text-center sm:p-10'>
      <span className='flex size-12 items-center justify-center rounded-full bg-surface-3'>
        <KeyRound aria-hidden className='size-6 text-fg'/>
      </span>
      <div className='max-w-md'>
        <h2 className='text-lg font-semibold text-white'>{t((reason === 'grant') ? 'servers.grant_title' : 'servers.scope_title')}</h2>
        <p className='mt-1.5 text-sm text-muted'>
          {t((reason === 'grant') ? 'servers.grant_description' : 'servers.scope_description')}
        </p>
      </div>
      <button type='button' className='btn btn-discord' onClick={() => login('servers-scope', undefined, {scopes: ['guilds']})}>
        {t((reason === 'grant') ? 'servers.relogin' : 'servers.allow')}
      </button>
    </div>
  );
}


function ServerGridSkeleton() {
  return (
    <ul aria-hidden className={COMMUNITY_GRID}>
      {Array.from({length: 6}, (_, i) => (
        <li key={i} className='card flex items-center gap-3 p-4'>
          <Skeleton className='size-12 rounded-2xl'/>
          <div className='flex-1'>
            <Skeleton className='h-4 w-28'/>
            <Skeleton className='mt-2 h-3 w-16 bg-surface-2'/>
          </div>
          <Skeleton className='h-7 w-16 bg-surface-2'/>
        </li>
      ))}
    </ul>
  );
}
