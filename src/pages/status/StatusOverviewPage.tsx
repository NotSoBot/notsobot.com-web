import { ArrowRight, CircleCheck, CircleDashed, CircleAlert } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link, Navigate, useLocation, useSearchParams } from 'react-router';

import { DiscordLogo } from '@/components/ui/DiscordLogo';
import { TelegramLogo } from '@/components/ui/TelegramLogo';
import { Routes } from '@/config';
import { useI18n } from '@/i18n';
import { ShardStatuses } from '@/lib/api';
import { useInfoDiscordQuery, useInfoTelegramQuery, useInfoVoiceQuery } from '@/lib/api/queries';
import { cn, displayLocale, formatNumber, formatUptime } from '@/lib/utils';

import { isClusterDead, useReportClock } from './discordHealth';
import { StatTile } from './statusUi';


export function StatusOverviewPage() {
  const [params] = useSearchParams();
  const {search, hash} = useLocation();
  if (params.has('lookup')) return <Navigate replace to={{pathname: Routes.STATUS_DISCORD, search, hash}}/>;
  return <PlatformOverview/>;
}

type Health = 'healthy' | 'warning' | 'unknown';

function combinedHealth(...states: Health[]): Health {
  if (states.includes('warning')) return 'warning';
  return states.includes('unknown') ? 'unknown' : 'healthy';
}

function PlatformOverview() {
  const { t } = useI18n();
  const discord = useInfoDiscordQuery();
  const voice = useInfoVoiceQuery();
  const telegram = useInfoTelegramQuery();
  const now = useReportClock(discord.data);
  const total = discord.data?.shard_count;
  let ready = 0;
  let guilds = 0;
  for (const cluster of discord.data?.clusters ?? []) {
    const dead = isClusterDead(cluster, now);
    for (const shard of cluster.shards) {
      if (!dead && shard.status === ShardStatuses.READY) ready++;
      guilds += shard.counts.guilds;
    }
  }
  const nodes = voice.data?.nodes;
  const online = nodes?.filter(node => node.enabled && node.stats).length;
  const report = telegram.data?.report;
  const botState = report?.stale ? 'silent' : report?.state;
  const shardsHealth: Health = total === undefined || discord.isError ? 'unknown' : total && ready >= total ? 'healthy' : 'warning';
  const voiceHealth: Health = !nodes || voice.isError ? 'unknown' : nodes.length && online === nodes.length ? 'healthy' : 'warning';
  const botHealth: Health = !botState || telegram.isError ? 'unknown' : ['polling', 'processing'].includes(botState) ? 'healthy' : 'warning';
  const discordHealth = combinedHealth(shardsHealth, voiceHealth);
  const health = combinedHealth(discordHealth, botHealth);
  const warning = health === 'warning';
  const healthy = health === 'healthy';
  const loading = discord.isPending || voice.isPending || telegram.isPending;
  const Icon = warning ? CircleAlert : healthy ? CircleCheck : CircleDashed;

  function serviceNote(query: {isError: boolean, isPending: boolean, data?: unknown}, label: string) {
    if (query.isError) return t(query.data ? 'status.last_known' : 'status.no_data');
    return query.isPending ? t('common.loading') : label;
  }

  function discordNote() {
    if (shardsHealth === 'warning') return t('status.degraded');
    if (voiceHealth === 'warning') return t('status.voice_capacity', {online: formatNumber(online ?? 0), total: formatNumber(nodes?.length ?? 0)});
    if (shardsHealth === 'unknown') return serviceNote(discord, t('status.no_data'));
    if (voiceHealth === 'unknown') return serviceNote(voice, t('status.no_data'));
    return t('status.discord_healthy');
  }

  return <div className='mx-auto max-w-5xl'>
    <header className='mb-6 flex items-center gap-4 sm:my-6 sm:mb-9 sm:gap-5'>
      <span aria-hidden className={cn('grid size-14 shrink-0 place-items-center rounded-full border sm:size-18',
        warning ? 'border-warning/35 bg-warning/10 text-warning-text' : healthy ? 'border-success/40 bg-success/10 text-success-text' : 'border-line-strong bg-surface-2 text-muted')}>
        <Icon strokeWidth={1.6} className='size-7 sm:size-9'/>
      </span>
      <div>
        <h1 className='text-3xl font-semibold tracking-tight text-white sm:text-5xl'>{t('status.service_status')}</h1>
        <p role='status' className='mt-1 text-sm text-muted sm:text-base'>
          {t(warning ? 'status.some_issues' : healthy ? 'status.all_healthy' : loading ? 'common.loading' : 'status.partial')}
        </p>
      </div>
    </header>
    <div className='grid auto-rows-fr gap-4 md:grid-cols-2'>
      <PlatformPanel platform='discord' path={Routes.STATUS_DISCORD} health={discordHealth} note={discordNote()}
        detail={<DetailLink path={Routes.STATUS_DISCORD_VOICE} label={t('status.nav_voice')} value={serviceNote(voice,
          t('status.accepting', {online: formatNumber(online ?? 0), total: formatNumber(nodes?.length ?? 0)}))}/>}>
        <StatTile label={t('status.healthy_shards')} value={total === undefined ? null : `${formatNumber(ready)}/${formatNumber(total)}`}/>
        <StatTile label={t('status.servers')} value={discord.data ? formatNumber(guilds) : null}/>
      </PlatformPanel>
      <PlatformPanel platform='telegram' path={Routes.STATUS_TELEGRAM} health={botHealth} note={serviceNote(telegram, t(`telegram_status.${botState ?? 'none'}`))}
        detail={<DetailLink path={Routes.STATUS_TELEGRAM} label={t('status.report_time')} value={report
          ? new Date(report.reported_at).toLocaleTimeString(displayLocale(), {timeStyle: 'medium'})
          : serviceNote(telegram, t('status.no_data'))}/>}>
        <StatTile label={t('telegram_status.uptime')} value={report ? formatUptime(report.uptime_ms) : null}/>
        <StatTile label={t('telegram_status.updates')} value={report ? formatNumber(report.updates) : null}/>
      </PlatformPanel>
    </div>
  </div>;
}

function PlatformPanel({platform, path, health, note, detail, children}: {
  platform: 'discord' | 'telegram', path: string, health: Health, note: string, detail: ReactNode, children: ReactNode,
}) {
  const { t } = useI18n();
  return <section aria-labelledby={`${platform}-heading`} className='flex min-w-0 flex-col rounded-xl border border-line-strong bg-surface p-5 sm:p-6'>
    <h2 id={`${platform}-heading`} className='text-2xl font-semibold tracking-tight text-white'>
      <Link to={path} className='group flex min-h-11 items-center gap-3 rounded-sm'>
        {platform === 'discord'
          ? <span className='grid size-10 shrink-0 place-items-center rounded-full bg-blurple'><DiscordLogo className='h-5 w-auto'/></span>
          : <TelegramLogo className='size-10 shrink-0 text-telegram'/>}
        {t(`platform.${platform}`)}
        <ArrowRight aria-hidden className='ml-auto size-5 shrink-0 text-muted group-hover:text-white'/>
      </Link>
    </h2>
    <p className='mb-5 mt-3 flex items-center gap-2 text-sm text-muted'>
      <span aria-hidden className={cn('size-2 shrink-0 rounded-full', health === 'healthy' ? 'bg-success' : health === 'warning' ? 'bg-warning' : 'bg-subtle')}/>
      {note}
    </p>
    <div className='grid flex-1 grid-cols-2 items-start gap-3 border-t border-line-strong pt-4 [&_dl]:flex [&_dl]:flex-col-reverse [&_dt]:mt-1 [&_dd]:mt-0 [&_dd]:break-words'>{children}</div>
    {detail}
  </section>;
}

function DetailLink({path, label, value}: {path: string, label: string, value: string}) {
  return <Link to={path} className='mt-4 flex min-h-11 items-center gap-2 rounded-md bg-surface-2 px-3 py-2 text-sm hover:bg-surface-3'>
    <span className='font-semibold text-fg'>{label}</span>
    <span className='ml-auto text-right text-muted tabular-nums'>{value}</span>
    <ArrowRight aria-hidden className='size-4 shrink-0 text-muted'/>
  </Link>;
}
