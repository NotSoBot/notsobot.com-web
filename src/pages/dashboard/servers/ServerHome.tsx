import { ChevronRight, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';

import { Chip } from '@/components/ui/Chip';
import { PLATFORM_LABEL, PlatformMark } from '@/components/ui/PlatformMark';

import { useI18n } from '@/i18n';
import { ReportStatuses, type UserGuild } from '@/lib/api';
import {
  DEFAULT_GUILD_REMINDERS_FILTERS,
  useGuildCommandStatsQuery,
  useGuildCreditsQuery,
  useGuildLLMKnowledgeQuery,
  useGuildRemindersQuery,
  useGuildReportsQuery,
  useGuildScope,
  useGuildTagsQuery,
  useGuildVoicesQuery,
  useGuildWarningsQuery,
  useSavedFontsQuery,
} from '@/lib/api/dashboardQueries';
import { cn, formatDate, formatNumber, notsoSnowflakeTimestamp } from '@/lib/utils';

import { LOCALE_CHOICES, TIMEZONE_CHOICES } from '../settings/settingsChoices';
import { communityPlaces } from './CommunityPlaces';
import { dashboardServerPath, isModerationHidden, SERVER_TAB_GROUPS, type ServerTab } from './guildMeta';


type HomeGroup = (typeof SERVER_TAB_GROUPS)[number]['id'];

// the sidebar's groups, Discord's moderation moved up: its open reports and active warnings are what's waiting on someone
const HOME_GROUPS: ReadonlyArray<HomeGroup> = ['overview', 'discord', 'features', 'community'];


// The server's Home page: a count or a value for each of its other pages, each opening it, in a card per group of the
// sidebar (under the same names). Command stats are only for Manage Server, warnings and reports for moderators, the same
// people who can see those pages (the queries are shared with them, the commands page opens on the same 30 days). In the
// admin server modal (`onOpen`) staff see all of them but the reminders, and each opens the modal's tab instead.
export function ServerHome({ guild, onOpen }: {guild: UserGuild, onOpen?: (tab: ServerTab) => void}) {
  const { t } = useI18n();
  const staff = useGuildScope() === 'admin';
  const places = communityPlaces(guild);
  // The detail omits Discord's settings when the viewer reaches the community only via Telegram.
  const hasDiscord = places.some((place) => place.platform === 'discord') && Array.isArray(guild.rules);
  const moderator = hasDiscord && (guild.editable.moderation || staff);
  const manager = guild.editable.settings || staff;
  // a member without Manage Server or Timeout Members gets the rules and loggers empty, no count for them
  const seesModeration = !isModerationHidden(guild);
  // reminders are people's private notes, staff only get a count of them
  const reminderCount = guild.editable.reminders && !staff;
  const commands = useGuildCommandStatsQuery(guild.id, 30, manager);
  const knowledge = useGuildLLMKnowledgeQuery(guild.id);
  const tags = useGuildTagsQuery(guild.id, '');
  const voices = useGuildVoicesQuery(guild.id);
  const fonts = useSavedFontsQuery(guild.id);
  const credits = useGuildCreditsQuery(guild.id);
  const reminders = useGuildRemindersQuery(guild.id, DEFAULT_GUILD_REMINDERS_FILTERS, reminderCount);
  const warnings = useGuildWarningsQuery(guild.id, {page: 0, query: ''}, moderator);
  const reports = useGuildReportsQuery(guild.id, {awaitingReply: null, page: 0, query: '', queue: false, status: ReportStatuses.OPEN, type: null}, moderator);

  const created = guild.created_at ?? notsoSnowflakeTimestamp(guild.id);
  const blockRules = hasDiscord ? guild.rules.filter((rule) => !rule.value.allow).length : 0;
  const allowRules = hasDiscord ? guild.rules.length - blockRules : 0;
  const language = LOCALE_CHOICES.find((choice) => choice.value === guild.locale)?.label ?? t('shome.auto');
  const timezone = TIMEZONE_CHOICES.find((choice) => choice.value === guild.timezone)?.label ?? guild.timezone ?? 'UTC';
  // still loading is "…", a count that failed to load is "—" instead of loading forever
  const count = (value: number | undefined, failed = false) => (value !== undefined) ? formatNumber(value) : (failed) ? '—' : '…';
  const open = (tab: ServerTab) => (onOpen) ? {onClick: () => onOpen(tab)} : {to: dashboardServerPath(guild.id, tab)};

  // what's waiting on someone, only there when something is
  const openReports = (moderator && hasDiscord) ? reports.data?.count ?? 0 : 0;
  const activeWarnings = (moderator && hasDiscord) ? warnings.data?.active ?? 0 : 0;

  // a card's rows, the ones this person can't see left out (a card with none isn't shown)
  const rows: Record<HomeGroup, Array<ReactNode>> = {
    overview: [
      (created) ? <HomeRow key='created' label={t('shome.created')} value={formatDate(created)}/> : null,
      (manager) ? <HomeRow key='commands' label={t('shome.commands')} value={count(commands.data?.count, commands.isError)} {...open('commands')}/> : null,
      (manager) ? <HomeRow key='members' label={t('shome.members')} value={count(commands.data?.users, commands.isError)} {...open('commands')}/> : null,
      (manager) ? (
        <HomeRow
          key='top'
          label={t('shome.top')}
          value={(commands.data) ? (commands.data.top[0]?.name ?? commands.data.top[0]?.command_id ?? t('shome.none_yet')) : count(undefined, commands.isError)}
          {...open('commands')}
        />
      ) : null,
    ],
    // only a community on Discord has these
    discord: (!hasDiscord) ? [] : [
      (!openReports && moderator) ? <HomeRow key='reports' label={t('shome.reports')} value={count(reports.data?.count, reports.isError)} tone='text-danger-text' {...open('reports')}/> : null,
      (!activeWarnings && moderator) ? <HomeRow key='warnings' label={t('shome.warnings')} value={count(warnings.data?.active, warnings.isError)} tone='text-warning-text' {...open('warnings')}/> : null,
      (seesModeration) ? <HomeRow key='block' label={t('shome.block_rules')} value={count(blockRules)} {...open('rules')}/> : null,
      (seesModeration) ? <HomeRow key='allow' label={t('shome.allow_rules')} value={count(allowRules)} {...open('rules')}/> : null,
      <HomeRow key='prefixes' label={t('shome.prefixes')} value={count(guild.prefixes.length)} {...open('settings')}/>,
      (seesModeration) ? <HomeRow key='loggers' label={t('shome.loggers')} value={count(guild.loggers.length)} {...open('settings')}/> : null,
    ],
    features: [
      <HomeRow key='personality' label={t('shome.personality')} value={t((guild.settings.ml_llm_personality) ? 'shome.custom' : 'shome.default')} {...open('notsoai')}/>,
      <HomeRow key='knowledge' label={t('shome.knowledge')} value={count(knowledge.data?.items.length, knowledge.isError)} {...open('notsoai')}/>,
      <HomeRow key='tags' label={t('shome.tags')} value={count(tags.data?.pages[0]?.count, tags.isError)} {...open('tags')}/>,
      <HomeRow key='voices' label={t('shome.voices')} value={count(voices.data?.count, voices.isError)} {...open('voices')}/>,
      <HomeRow key='fonts' label={t('shome.fonts')} value={count(fonts.data?.items.length, fonts.isError)} {...open('fonts')}/>,
      (reminderCount) ? <HomeRow key='reminders' label={t('shome.reminders')} value={count(reminders.data?.count, reminders.isError)} {...open('reminders')}/> : null,
    ],
    community: [
      <HomeRow key='language' label={t('shome.language')} value={language} {...open('settings')}/>,
      <HomeRow key='timezone' label={t('shome.timezone')} value={timezone} {...open('settings')}/>,
      // not one total: NotSoAI's week and the voices' week can't pay for each other, only what was given is shared
      <HomeRow key='credits_ai' label={t('shome.credits_ai')} value={(credits.data) ? formatNumber(credits.data.balance.weekly_left) : count(undefined, credits.isError)} {...open('credits')}/>,
      <HomeRow key='credits_voices' label={t('shome.credits_voices')} value={(credits.data) ? formatNumber(credits.data.voices.weekly_left) : count(undefined, credits.isError)} {...open('credits')}/>,
      <HomeRow key='credits_given' label={t('shome.credits_given')} value={(credits.data) ? formatNumber(Math.max(0, credits.data.balance.refill_left)) : count(undefined, credits.isError)} {...open('credits')}/>,
    ],
  };

  const botMissing = places.filter((place) => !place.bot_present);

  return (
    <section aria-label={t('shome.title')} className='space-y-3'>
      {(openReports || activeWarnings || botMissing.length) ? (
        <section aria-label={t('shome.attention')} className='rounded-lg border border-warning/40 bg-warning/10 p-3'>
          <h2 className='flex items-center gap-2 text-sm font-semibold text-white'>
            <TriangleAlert aria-hidden className='size-4 text-warning-text'/>
            {t('shome.attention')}
          </h2>
          <ul className='mt-2 flex flex-wrap gap-2'>
            {(openReports) ? <li><AttentionItem label={t('shome.reports')} value={formatNumber(openReports)} {...open('reports')}/></li> : null}
            {(activeWarnings) ? <li><AttentionItem label={t('shome.warnings')} value={formatNumber(activeWarnings)} {...open('warnings')}/></li> : null}
            {botMissing.map((place) => (
              <li key={`${place.platform}:${place.id}`}>
                <AttentionItem
                  mark={<PlatformMark platform={place.platform} ring='ring-surface-2'/>}
                  label={t('shome.bot_missing', {name: place.name})}
                  {...open('platforms')}
                />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {(() => {
        const groupCards = HOME_GROUPS
          .map((group) => ({group, shown: rows[group].filter(Boolean)}))
          .filter((entry) => entry.shown.length > 0);
        const oddGroupCount = groupCards.length % 2 === 1;
        return (
          <div className='grid items-start gap-3 sm:grid-cols-2'>
            {(botMissing.length > 0) ? (
              <section className='card min-w-0 overflow-hidden sm:col-span-2'>
                <h2 className='border-b border-line-strong bg-surface-2 px-3 py-2 text-sm font-semibold text-fg'>{t('shome.places')}</h2>
                <ul className='divide-y divide-line'>
                  {places.map((place) => (
                    <li key={`${place.platform}:${place.id}`} className='flex flex-wrap items-center gap-x-3 gap-y-1 px-3 py-2 text-sm'>
                      <PlatformMark platform={place.platform}/>
                      <span className='min-w-0 flex-1 truncate font-medium text-white'>{place.name}</span>
                      <span className='text-muted'>{t((place.role === 'owner') ? 'dash.role.owner' : (place.role === 'manager') ? 'dash.role.manager' : 'dash.role.member')}</span>
                      {(place.bot_present) ? (
                        <Chip tone='success'>{t('shome.connected')}</Chip>
                      ) : (
                        <Chip tone='warning' title={t('shome.bot_missing', {name: place.name})}>{t('shome.bot_missing_short', {platform: t(PLATFORM_LABEL[place.platform])})}</Chip>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            {groupCards.map(({ group, shown }, index) => {
              const spanBoth = oddGroupCount && index === groupCards.length - 1;
              return (
                <section
                  key={group}
                  className={cn(
                    'card min-w-0 overflow-hidden',
                    spanBoth && 'sm:col-span-2',
                  )}
                >
                  <h2 className='border-b border-line-strong bg-surface-2 px-3 py-2 text-sm font-semibold text-fg'>{t((group === 'discord') ? 'shome.group_discord' : `server_tab.group.${group}`)}</h2>
                  <ul className={cn('divide-y divide-line', spanBoth && 'sm:grid sm:grid-cols-2 sm:divide-y-0 sm:[&>*:nth-child(odd):not(:last-child)]:border-r sm:[&>*:nth-child(odd)]:border-line sm:[&>*]:border-b sm:[&>*]:border-line')}>{shown}</ul>
                </section>
              );
            })}
          </div>
        );
      })()}
    </section>
  );
}


// one thing that needs someone, with how many when it's a count (the mark and the words say what it's about, not a color)
function AttentionItem({ label, value, mark, to, onClick }: {label: string, value?: string, mark?: ReactNode, to?: string, onClick?: () => void}) {
  const className = 'inline-flex min-h-9 items-center gap-2 rounded-md border border-line-strong bg-surface-2 px-3 py-1.5 text-sm text-fg transition-colors hover:border-subtle/50 hover:text-white';
  const content = (
    <>
      {mark}
      <span>{label}</span>
      {(value) ? <span className='font-semibold text-warning-text tabular-nums'>{value}</span> : null}
      <ChevronRight aria-hidden className='size-3.5 text-subtle'/>
    </>
  );
  return (onClick) ? <button type='button' className={cn(className, 'cursor-pointer')} onClick={onClick}>{content}</button> : <Link to={to ?? '#'} className={className}>{content}</Link>;
}


// one line of a card: what it is, then its count or value. With somewhere to go the whole line opens it
function HomeRow({ label, value, tone = 'text-white', to, onClick }: {
  label: string,
  value: string,
  tone?: string,
  to?: string,
  onClick?: () => void,
}) {
  const className = 'flex w-full items-baseline justify-between gap-3 px-3 py-2 text-left text-sm';
  const interactive = 'group/row cursor-pointer transition-colors hover:bg-surface-2';
  const content = (
    <>
      <span className='min-w-0 text-fg'>{label}</span>
      <span className={cn('min-w-0 flex-1 text-right font-bold break-words tabular-nums', (value === '0') ? 'text-subtle' : tone)}>{value}</span>
      {(to || onClick) ? <ChevronRight aria-hidden className='size-3.5 shrink-0 self-center text-subtle transition-colors group-hover/row:text-white'/> : null}
    </>
  );
  return (
    <li>
      {(onClick) ? (
        <button type='button' className={cn(className, interactive)} onClick={onClick}>{content}</button>
      ) : (to) ? (
        <Link to={to} className={cn(className, interactive)}>{content}</Link>
      ) : (
        <div className={className}>{content}</div>
      )}
    </li>
  );
}
