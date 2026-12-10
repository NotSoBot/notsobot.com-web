import { useState } from 'react';

import { PlatformMark } from '@/components/ui/PlatformMark';
import { Segmented } from '@/components/ui/Segmented';
import { useI18n, type TranslationKey } from '@/i18n';
import { CommandTypes, type UserGuild } from '@/lib/api';
import { errorMessage, useGuildCommandStatsQuery, useGuildScope } from '@/lib/api/dashboardQueries';
import { formatNumber } from '@/lib/utils';

import { compact, DailyBars, dayLabel, Metric, MetricGrid, RankedList, STAT_COLORS, SubHeading } from '../admin/stats/statsUi';
import { COMMAND_TYPE_LABELS } from '../commands/commandLabels';
import { InlineError, Panel, Skeleton } from '../ui';
import { useReadOnlyMessage } from './guildMeta';


// labels are `scommands.range.<value>`
const RANGE_OPTIONS = ['7', '30', '90'] as const;

// the prefix to write prefixed commands with: the oldest custom one (the api's order is arbitrary), else the default `.`
function displayPrefix(guild: UserGuild): string {
  const oldest = [...guild.prefixes].sort((a, b) => Date.parse(a.added) - Date.parse(b.added))[0];
  return oldest?.prefix ?? '.';
}


// Commands run in the server over the last 7, 30 or 90 days: how many, by how many members, a bar per day and the most
// used. Counts only, never who ran what. Needs Manage Server (any staff in the admin panel, there's nothing to change), like
// the owner stats page's commands section for one server
export function GuildCommandsSection({ guild }: {guild: UserGuild}) {
  const { t, plural } = useI18n();
  const staff = useGuildScope() === 'admin';
  const visible = guild.editable.settings || staff;
  const readOnlyMessage = useReadOnlyMessage();
  const [ days, setDays ] = useState('30');
  const query = useGuildCommandStatsQuery(guild.id, Number(days), visible);
  const data = query.data;
  // how a command is written here: with the server's prefix, `/` for slash commands, a right-click menu's name as is
  const prefix = displayPrefix(guild);
  const prefixFor = (type: number) => {
    switch (type) {
      case CommandTypes.PREFIXED: return prefix;
      case CommandTypes.APPLICATION_SLASH: return '/';
      case CommandTypes.MENTION: return '@NotSoBot ';
    }
    return '';
  };

  return (
    <Panel
      title={t('scommands.title')}
      description={t('scommands.description')}
      readOnly={(visible) ? undefined : readOnlyMessage('settings')}
    >
      {(!visible) ? (
        <p className='text-sm text-muted'>{t('scommands.managers_only')}</p>
      ) : (
        <div className='space-y-4'>
          <Segmented label={t('scommands.range')} value={days} options={RANGE_OPTIONS.map((value) => ({value, label: t(`scommands.range.${value}` as TranslationKey)}))} onChange={setDays}/>
          {(query.isError) ? (
            <InlineError onRetry={() => void query.refetch()} retrying={query.isRefetching}>{errorMessage(query.error, t('scommands.load_error'))}</InlineError>
          ) : (!data) ? (
            <div aria-busy='true' className='space-y-3'>
              <Skeleton className='h-16 w-full'/>
              <Skeleton className='h-40 w-full bg-surface-2'/>
            </div>
          ) : (
            <>
              <MetricGrid>
                <Metric label={t('scommands.run')} value={compact(data.count)} detail={t('scommands.per_day', {count: formatNumber(Math.round(data.count / data.days))})}/>
                <Metric label={t('scommands.members')} value={compact(data.users)} detail={t('scommands.ran_one')}/>
              </MetricGrid>
              <DailyBars
                items={data.series}
                format={compact}
                series={[{label: t('scommands.series'), color: STAT_COLORS.primary, value: (item) => item.count}]}
                describe={(item) => plural('scommands.day', item.count, {day: dayLabel(item.date)})}
              />
              <section>
                <SubHeading>{t('scommands.top')}</SubHeading>
                <RankedList
                  empty={t('scommands.empty')}
                  items={data.top.map((item) => {
                    const itemPlatform = item.platform;
                    const itemPrefix = (itemPlatform === 'telegram') ? '/' : prefixFor(item.command_type);
                    const typeLabel = (itemPlatform === 'telegram')
                      ? t('commands.platform_telegram')
                      : (COMMAND_TYPE_LABELS[item.command_type] ?? t('scommands.type', {type: item.command_type}));
                    return {
                      key: `${item.command_id}.${itemPlatform ?? 'discord'}.${item.command_type}`,
                      label: (
                        <span className='inline-flex items-center gap-1.5 font-mono text-[13px]'>
                          {(itemPlatform) ? <PlatformMark platform={itemPlatform} ring='ring-surface'/> : null}
                          {(item.name) ? `${itemPrefix}${item.name}` : item.command_id}
                        </span>
                      ),
                      value: item.count,
                      display: compact(item.count),
                      detail: `${typeLabel} • ${plural('scommands.members', item.users)}`,
                    };
                  })}
                />
              </section>
            </>
          )}
        </div>
      )}
    </Panel>
  );
}
