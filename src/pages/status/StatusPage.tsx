import { ChevronDown, Crosshair, HardDrive, Layers, RefreshCw, Server } from 'lucide-react';
import { memo, useEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { useSearchParams } from 'react-router';

import { SearchInput } from '@/components/ui/SearchInput';
import { InfoTip } from '@/components/ui/Tooltip';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { usePersistentState } from '@/hooks/usePersistentState';
import { translate, useI18n, type TranslationKey } from '@/i18n';
import { ShardStatuses, type InfoDiscord, type InfoDiscordCluster, type InfoDiscordShard, type ShardStatus } from '@/lib/api';
import { useInfoDiscordQuery } from '@/lib/api/queries';
import { COUNTER_GROUPS, COUNTERS, FEATURED_COUNTERS, formatCompact, sumCounts, type Counter, type ShardCounts } from '@/lib/shardCounts';
import { cn, formatMemory, formatNumber, shardIdForGuild } from '@/lib/utils';

import { pollState } from './pollState';
import { StatTile, StatusSwitcher } from './statusUi';


// a cluster that hasn't reported in this long is considered dead
const CLUSTER_DEAD_AFTER = 45 * 1000;

type DisplayStatus = ShardStatus | 'DEAD';

const STATUS_STYLES: Record<DisplayStatus, {label: TranslationKey, className: string}> = {
  [ShardStatuses.READY]: {label: 'status.ready', className: 'bg-shard-ready'},
  [ShardStatuses.RESUMING]: {label: 'status.resuming', className: 'bg-shard-resuming'},
  [ShardStatuses.IDENTIFYING]: {label: 'status.identifying', className: 'bg-shard-identifying'},
  [ShardStatuses.CONNECTING]: {label: 'status.connecting', className: 'bg-shard-connecting'},
  [ShardStatuses.OPEN]: {label: 'status.open', className: 'bg-shard-open'},
  [ShardStatuses.CLOSED]: {label: 'status.closed', className: 'bg-shard-closed'},
  DEAD: {label: 'status.dead', className: 'bg-shard-dead'},
};

const LEGEND_ORDER: Array<DisplayStatus> = ['READY', 'RESUMING', 'IDENTIFYING', 'CONNECTING', 'OPEN', 'CLOSED', 'DEAD'];


// how often the page re-checks the clock for dead clusters
const NOW_TICK = 5 * 1000;

function useNow(interval: number): number {
  const [ now, setNow ] = useState(Date.now);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), interval);
    return () => window.clearInterval(timer);
  }, [interval]);
  return now;
}


// the newest report in a response, null when it has none to go by
function newestReport(data: InfoDiscord): number | null {
  let newest: number | null = null;
  for (const cluster of data.clusters) {
    const time = Date.parse(cluster.last_refresh);
    if (Number.isFinite(time) && (newest === null || newest < time)) {
      newest = time;
    }
  }
  return newest;
}

// when a response is from: the api's own clock (`timestamp`), or the newest report in it for an api that doesn't send
// one yet. null when it has neither
function responseTime(data: InfoDiscord): number | null {
  const time = (data.timestamp) ? Date.parse(data.timestamp) : NaN;
  return (Number.isFinite(time)) ? time : newestReport(data);
}

// The time the page judges reports against (dead clusters, the verdict, the healthy count, "reported 5s ago"). Not the
// visitor's clock, a wrong one called every cluster dead or none: it's the api's clock in the response, plus how
// long this browser has been looking at that same one. The second part is only a difference of the visitor's clock,
// and it's what still lets every cluster go dead while requests fail. The api's clock keeps moving when every
// cluster stops reporting at once, so a page opened during that reads it right away; going by the newest report
// (an api without `timestamp`) reads "normal" until this browser has watched it not move for CLUSTER_DEAD_AFTER.
// A response without a usable time falls back to the visitor's clock
function useReportClock(data: InfoDiscord | undefined): number {
  // ticks on its own: react-query doesn't re-render for failed polls or identical data, so going by renders
  // would never mark a cluster dead during an outage
  const now = useNow(NOW_TICK);
  const time = useMemo(() => (data) ? responseTime(data) : null, [data]);
  // when this browser first saw that response's time
  const [ seen, setSeen ] = useState<{time: number, at: number} | null>(null);
  useEffect(() => {
    if (time !== null) {
      setSeen({time, at: Date.now()});
    }
  }, [time]);
  if (time === null) {
    return now;
  }
  // `now` is up to a tick behind `seen.at`, hence the max
  return time + ((seen?.time === time) ? Math.max(0, now - seen.at) : 0);
}


function isClusterDead(cluster: InfoDiscordCluster, now: number): boolean {
  return CLUSTER_DEAD_AFTER <= now - Date.parse(cluster.last_refresh);
}

function displayStatus(shard: InfoDiscordShard, dead: boolean): DisplayStatus {
  return (dead) ? 'DEAD' : (shard.status in STATUS_STYLES) ? shard.status : 'DEAD';
}


// `healthyShards` are the ready ones in a cluster that still reports: a cluster that went quiet keeps the (ready)
// statuses it last sent, so going by those alone would call an outage normal. The "Healthy shards" tile and the
// page's verdict both go by it, so they can't disagree
function computeTotals(data: InfoDiscord, now: number) {
  const totals = {guilds: 0, healthyShards: 0, ram: 0, users: 0};
  for (const cluster of data.clusters) {
    const dead = isClusterDead(cluster, now);
    totals.ram += cluster.ram_usage;
    for (const shard of cluster.shards) {
      totals.guilds += shard.counts.guilds;
      totals.users += shard.counts.users;
      if (!dead && shard.status === ShardStatuses.READY) {
        totals.healthyShards += 1;
      }
    }
  }
  return totals;
}


export function StatusPage() {
  const { t } = useI18n();
  const [ searchParams, setSearchParams ] = useSearchParams();
  const lookupInput = searchParams.get('lookup') || '';
  const { data, isPending, isError } = useInfoDiscordQuery();

  const now = useReportClock(data);
  const totals = useMemo(() => (data) ? computeTotals(data, now) : null, [data, now]);
  const allCounts = useMemo(() => (data) ? sumCounts(data.clusters.flatMap((cluster) => cluster.shards)) : null, [data]);
  // tailwind's `sm` breakpoint
  const wide = useMediaQuery('(min-width: 40rem)');

  // the page's one-line answer: every shard discord expects is healthy. none while loading or when the last request
  // failed, the numbers could be old then
  const healthy = (data && totals && !isError) ? (!!data.shard_count && data.shard_count <= totals.healthyShards) : null;

  const lookup = useMemo(() => (data) ? parseLookup(lookupInput, data) : null, [lookupInput, data]);
  const target = (data && lookup) ? resolveLookup(lookup, data) : null;

  const setLookupInput = (value: string) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      if (value) {
        next.set('lookup', value);
      } else {
        next.delete('lookup');
      }
      return next;
    }, {replace: true, preventScrollReset: true});
  };

  return (
    <div
      className='container-page py-8'
      data-state={pollState({hasData: !!data, isPending, isError})}
      data-verdict={(healthy === null) ? undefined : (healthy) ? 'normal' : 'degraded'}
    >
      <h1 className='sr-only'>{t('page.STATUS')}</h1>
      <StatusSwitcher/>

      {/* always there, at the line's height, so the search box doesn't move down when the answer arrives */}
      <p role='status' className='mb-6 flex min-h-7 items-center justify-center gap-2 text-center text-lg font-medium text-white'>
        {(healthy !== null) ? (
          <>
            <span aria-hidden className={cn('size-2.5 shrink-0 rounded-full', (healthy) ? 'bg-success' : 'bg-warning')}/>
            {t((healthy) ? 'status.verdict_normal' : 'status.verdict_degraded')}
          </>
        ) : null}
      </p>

      <div className='mb-8'>
        <SearchInput
          size='lg'
          value={lookupInput}
          onValueChange={setLookupInput}
          // the full one doesn't fit at phone width
          placeholder={t((wide) ? 'status.find_placeholder' : 'status.find_placeholder_short')}
          aria-label={t('status.find_label')}
          aria-describedby='lookup-hint'
        />
        {(!lookupInput) ? (
          <p id='lookup-hint' className='mt-2 text-xs text-subtle'>
            {t('status.find_hint')}
          </p>
        ) : (lookup?.kind === 'invalid') ? (
          <p id='lookup-hint' className='mt-2 text-sm text-danger-text'>{lookup.message}</p>
        ) : (lookup && !target) ? (
          <p id='lookup-hint' className='mt-2 text-sm text-warning-text'>{t('status.lookup_not_reported')}</p>
        ) : null}

        {(target && data) ? <LookupResult lookup={target.lookup} cluster={target.cluster} shard={target.shard} now={now}/> : null}
      </div>

      {(isError && data) ? (
        <div className='mb-6 rounded-lg border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-warning-text'>
          {t('status.stale')}
        </div>
      ) : null}

      <section aria-labelledby='stats-heading' className='card mb-8 p-6'>
        <h2 id='stats-heading' className='mb-6 text-center text-2xl text-white'>{t('status.bot_stats')}</h2>
        <div className='grid grid-cols-2 gap-4 lg:grid-cols-4'>
          <StatTile label={t('status.healthy_shards')} className='text-success-text' value={(data && totals) ? `${formatNumber(totals.healthyShards)}/${formatNumber(data.shard_count)}` : null}/>
          <StatTile label={t('status.total_ram')} value={totals ? formatMemory(totals.ram, 2) : null}/>
          <StatTile label={t('status.total_guilds')} value={totals ? formatNumber(totals.guilds) : null}/>
          <StatTile label={t('status.total_users')} value={totals ? formatNumber(totals.users) : null}/>
        </div>
        <AllTotals counts={allCounts}/>
      </section>

      <section aria-labelledby='shards-heading' className='card p-6'>
        <h2 id='shards-heading' className='mb-2 text-center text-2xl text-white'>{t('status.shard_status')}</h2>
        <ul aria-label={t('status.colors')} className='mb-2 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs text-subtle'>
          {LEGEND_ORDER.map((key) => (
            <li key={key} className='flex items-center gap-1.5'>
              <span className={cn('size-2 rounded-full opacity-90', STATUS_STYLES[key].className)}/>
              {t(STATUS_STYLES[key].label)}
            </li>
          ))}
        </ul>
        <p className='mb-5 text-center text-xs text-subtle'>{t('status.legend_note')}</p>
        {(data) ? (
          <ShardGrid data={data} now={now} highlightShardId={target?.shard?.shard_id ?? null} highlightClusterId={target?.cluster.cluster_id ?? null}/>
        ) : (isPending) ? (
          <div className='flex flex-wrap justify-center gap-2' aria-hidden>
            {Array.from({length: 40}, (_, i) => <div key={i} className='h-16 w-60 animate-pulse rounded bg-deep'/>)}
          </div>
        ) : (
          <p className='py-6 text-center text-muted'>{t('status.unavailable')}</p>
        )}
      </section>
    </div>
  );
}


interface HoveredShard {
  shardId: number,
  rect: DOMRect,
}


// One shared hover card for the whole grid (1,280+ shards) instead of one per cell.
// Only the shard id is stored, so the card shows live numbers as the page polls.
function ShardGrid({ data, now, highlightShardId, highlightClusterId }: {
  data: InfoDiscord,
  now: number,
  highlightShardId: number | null,
  highlightClusterId: number | null,
}) {
  const [ hovered, setHovered ] = useState<HoveredShard | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  // touch has no real hover, so taps toggle the card instead
  const lastPointerType = useRef('mouse');

  // the anchor rect goes stale once the page moves
  useEffect(() => {
    if (!hovered) {
      return;
    }
    const clear = () => setHovered(null);
    // a tap outside the grid closes a tapped-open card
    const onDocumentPointerDown = (event: PointerEvent) => {
      if (!gridRef.current?.contains(event.target as Node)) {
        clear();
      }
    };
    window.addEventListener('scroll', clear, {passive: true});
    window.addEventListener('resize', clear);
    document.addEventListener('pointerdown', onDocumentPointerDown);
    return () => {
      window.removeEventListener('scroll', clear);
      window.removeEventListener('resize', clear);
      document.removeEventListener('pointerdown', onDocumentPointerDown);
    };
  }, [hovered]);

  const onPointerOver = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') {
      return;
    }
    const cell = (event.target as HTMLElement).closest<HTMLElement>('[data-shard-id]');
    if (cell) {
      const shardId = Number(cell.dataset.shardId);
      if (hovered?.shardId !== shardId) {
        setHovered({shardId, rect: cell.getBoundingClientRect()});
      }
    }
  };

  const onPointerLeave = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') {
      setHovered(null);
    }
  };

  const onClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (lastPointerType.current === 'mouse') {
      return;
    }
    const cell = (event.target as HTMLElement).closest<HTMLElement>('[data-shard-id]');
    const shardId = (cell) ? Number(cell.dataset.shardId) : null;
    if (cell && shardId !== null && hovered?.shardId !== shardId) {
      setHovered({shardId, rect: cell.getBoundingClientRect()});
    } else {
      setHovered(null);
    }
  };

  let hoveredShard: InfoDiscordShard | undefined;
  let hoveredCluster: InfoDiscordCluster | undefined;
  if (hovered) {
    for (const cluster of data.clusters) {
      hoveredShard = cluster.shards.find((shard) => shard.shard_id === hovered.shardId);
      if (hoveredShard) {
        hoveredCluster = cluster;
        break;
      }
    }
  }

  return (
    <>
      <div
        ref={gridRef}
        className='flex flex-wrap justify-center gap-2'
        onPointerDown={(event) => { lastPointerType.current = event.pointerType; }}
        onPointerOver={onPointerOver}
        onPointerLeave={onPointerLeave}
        onClick={onClick}
      >
        {data.clusters.map((cluster) => (
          <ClusterBlock
            key={cluster.cluster_id}
            cluster={cluster}
            dead={isClusterDead(cluster, now)}
            highlightShardId={highlightShardId}
            targeted={cluster.cluster_id === highlightClusterId}
            // only the cluster with the hovered shard hears about it, so the others skip rendering
            hoveredShardId={(hovered && cluster === hoveredCluster) ? hovered.shardId : null}
          />
        ))}
      </div>
      {(hovered && hoveredShard && hoveredCluster) ? (
        <ShardHoverCard rect={hovered.rect} shard={hoveredShard} cluster={hoveredCluster} dead={isClusterDead(hoveredCluster, now)}/>
      ) : null}
    </>
  );
}


// memo: the grid renders again for every hover, clock tick and poll, which change a few of its 160 clusters at most.
// The pointer handlers are on the grid itself, so a cluster only gets data: its own part of the response (the same
// object between polls while nothing in it changed, react-query keeps those) and plain values
const ClusterBlock = memo(function ClusterBlock({ cluster, dead, highlightShardId, hoveredShardId = null, targeted = false, anchor = true }: {
  cluster: InfoDiscordCluster,
  dead: boolean,
  highlightShardId: number | null,
  hoveredShardId?: number | null,
  targeted?: boolean,
  // the grid copy is the scroll target for "Show in grid"; the lookup card's copy isn't
  anchor?: boolean,
}) {
  const { t } = useI18n();
  const healthy = cluster.shards.filter((shard) => shard.status === ShardStatuses.READY).length;
  const total = cluster.shards.length;

  return (
    <div
      id={(anchor) ? clusterAnchorId(cluster.cluster_id) : undefined}
      className={cn(
        'scroll-mt-24 rounded-md bg-deep p-2 transition-shadow',
        dead && 'ring-1 ring-danger',
        targeted && 'ring-2 ring-brand',
      )}
    >
      <div className='mb-1.5 flex items-baseline justify-between gap-3 px-0.5 text-[11px]'>
        <span className={cn('font-semibold', dead ? 'text-danger-text' : 'text-white')}>{t('status.cluster', {id: cluster.cluster_id})}</span>
        <span className='text-muted tabular-nums'>
          {(dead) ? (
            <span className='font-medium text-danger-text'>{t('status.not_responding')}</span>
          ) : (
            <>
              <span className={(healthy === total) ? 'text-success-text' : 'text-warning-text'}>{healthy}/{total}</span>
              {' • '}{formatMemory(cluster.ram_usage, 2)}
            </>
          )}
        </span>
      </div>
      <ul className='flex gap-0.5'>
        {cluster.shards.map((shard) => {
          const shown = displayStatus(shard, dead);
          const status = STATUS_STYLES[shown];
          const highlighted = shard.shard_id === highlightShardId;
          const hovered = shard.shard_id === hoveredShardId;
          return (
            <li
              key={shard.shard_id}
              data-shard-id={shard.shard_id}
              data-status={shown}
              aria-label={t('status.shard_label', {id: shard.shard_id, status: t(status.label)})}
              className={cn(
                'flex size-7 cursor-default items-center justify-center rounded text-[9px] font-medium text-white tabular-nums transition-transform [text-shadow:0_1px_1px_rgb(0_0_0/0.5)]',
                status.className,
                highlighted && 'z-10 scale-110 ring-2 ring-brand',
                hovered && !highlighted && 'z-10 scale-110 ring-2 ring-white/80',
              )}
            >
              {shard.shard_id}
            </li>
          );
        })}
      </ul>
    </div>
  );
});


const HOVER_CARD_WIDTH = 240;

function ShardHoverCard({ rect, shard, cluster, dead }: {
  rect: DOMRect,
  shard: InfoDiscordShard,
  cluster: InfoDiscordCluster,
  dead: boolean,
}) {
  const { t } = useI18n();
  const status = STATUS_STYLES[displayStatus(shard, dead)];

  // centered over the cell, kept inside the viewport, flipped below when there's no room above
  const half = HOVER_CARD_WIDTH / 2;
  const left = Math.min(Math.max(rect.left + rect.width / 2, half + 8), window.innerWidth - half - 8);
  const above = 260 < rect.top;
  const top = (above) ? rect.top - 8 : rect.bottom + 8;

  return (
    <div
      role='tooltip'
      style={{left, top, width: HOVER_CARD_WIDTH}}
      className={cn(
        'pointer-events-none fixed z-50 -translate-x-1/2 rounded-lg border border-line-strong bg-surface p-3 text-sm shadow-2xl shadow-black/50',
        above && '-translate-y-full',
      )}
    >
      <div className='mb-2 flex items-center justify-between gap-2'>
        <span className='font-semibold text-white'>{t('status.shard', {id: shard.shard_id})}</span>
        <span className='flex items-center gap-1.5 text-xs text-muted'>
          <span className={cn('size-2.5 rounded-sm', status.className)}/>
          {t(status.label)}
        </span>
      </div>
      <div className='mb-2 text-xs text-subtle'>
        {t('status.cluster', {id: cluster.cluster_id})} • {formatMemory(cluster.ram_usage, 2)}
      </div>
      <dl className='grid grid-cols-2 gap-x-3 gap-y-1 border-t border-line pt-2'>
        {FEATURED_COUNTERS.map((counter) => (
          <div key={counter.key} className='contents'>
            <dt className='text-muted'>{t(`counter.${counter.key}`)}</dt>
            <dd className='text-right text-white tabular-nums'>{formatNumber(shard.counts[counter.key])}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}


function clusterAnchorId(clusterId: number): string {
  return `cluster-${clusterId}`;
}


type Lookup =
  | {kind: 'invalid', message: string}
  | {kind: 'guild', guildId: string, shardId: number}
  | {kind: 'shard', shardId: number}
  | {kind: 'cluster', clusterId: number};


function parseLookup(input: string, data: InfoDiscord): Lookup | null {
  const value = input.trim();
  if (!value) {
    return null;
  }

  // discord.com/channels/<guild>/<channel> links
  const fromLink = value.match(/discord(?:app)?\.com\/channels\/(\d{15,21})/i);
  const guildId = fromLink?.[1] ?? (/^\d{15,21}$/.test(value) ? value : null);
  if (guildId) {
    const shardId = shardIdForGuild(guildId, data.shard_count);
    return (shardId === null) ? {kind: 'invalid', message: translate('status.lookup_help')} : {kind: 'guild', guildId, shardId};
  }

  const cluster = value.match(/^(?:c|cluster)\s*#?\s*(\d+)$/i);
  if (cluster) {
    const clusterId = Number(cluster[1]);
    const last = data.clusters.length - 1;
    return (data.clusters.some((x) => x.cluster_id === clusterId))
      ? {kind: 'cluster', clusterId}
      : {kind: 'invalid', message: translate('status.no_cluster', {id: clusterId, last})};
  }

  // "shard 12", "s12", "#12", or just a small number
  const shard = value.match(/^(?:s|shard)?\s*#?\s*(\d{1,6})$/i);
  if (shard) {
    const shardId = Number(shard[1]);
    return (shardId < data.shard_count)
      ? {kind: 'shard', shardId}
      : {kind: 'invalid', message: translate('status.no_shard', {id: shardId, last: data.shard_count - 1})};
  }

  return {kind: 'invalid', message: translate('status.lookup_help')};
}


function resolveLookup(lookup: Lookup, data: InfoDiscord) {
  if (lookup.kind === 'invalid') {
    return null;
  }
  for (const cluster of data.clusters) {
    if (lookup.kind === 'cluster') {
      if (cluster.cluster_id === lookup.clusterId) {
        return {lookup, cluster, shard: null};
      }
      continue;
    }
    const shard = cluster.shards.find((x) => x.shard_id === lookup.shardId);
    if (shard) {
      return {lookup, cluster, shard};
    }
  }
  return null;
}


function formatAge(milliseconds: number): string {
  const seconds = Math.max(0, Math.round(milliseconds / 1000));
  if (seconds < 60) {
    return translate('status.seconds_ago', {count: seconds});
  }
  const minutes = Math.round(seconds / 60);
  return (minutes < 60) ? translate('status.minutes_ago', {count: minutes}) : translate('status.hours_ago', {count: Math.round(minutes / 60)});
}


function LookupResult({ lookup, cluster, shard, now }: {
  lookup: Exclude<Lookup, {kind: 'invalid'}>,
  cluster: InfoDiscordCluster,
  shard: InfoDiscordShard | null,
  now: number,
}) {
  const { t, rich } = useI18n();
  const dead = isClusterDead(cluster, now);
  const healthy = cluster.shards.filter((x) => x.status === ShardStatuses.READY).length;
  const total = cluster.shards.length;
  const shardIds = cluster.shards.map((x) => x.shard_id);
  const firstShard = Math.min(...shardIds);
  const lastShard = Math.max(...shardIds);

  // with a shard: that shard's counts; cluster only: the cluster's totals
  const counts = (shard) ? shard.counts : sumCounts(cluster.shards);
  const [ showAll, setShowAll ] = usePersistentState('status:lookup-show-all', false);

  const shardStatus = (shard) ? STATUS_STYLES[displayStatus(shard, dead)] : null;

  // Jump straight there (smooth scrolling is unreliable in background/embedded views),
  // then pulse the cluster so the eye lands on it.
  const jumpToCluster = () => {
    const element = document.getElementById(clusterAnchorId(cluster.cluster_id));
    if (!element) {
      return;
    }
    element.scrollIntoView({block: 'center'});
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      element.animate([
        {boxShadow: '0 0 0 0 rgb(88 101 242 / 0)'},
        {boxShadow: '0 0 0 8px rgb(88 101 242 / 0.55)'},
        {boxShadow: '0 0 0 0 rgb(88 101 242 / 0)'},
      ], {duration: 900, iterations: 2, easing: 'ease-out'});
    }
  };

  return (
    <section aria-live='polite' className='mt-4 animate-fade-in rounded-lg border border-brand/30 bg-brand/10 p-5'>
      <div className='flex flex-col gap-4 md:flex-row md:items-start md:justify-between'>
        <div className='min-w-0'>
          {(lookup.kind === 'guild') ? (
            <p className='mb-1 truncate font-mono text-xs text-subtle'>{t('status.server', {id: lookup.guildId})}</p>
          ) : null}
          <h2 className='flex flex-wrap items-center gap-x-3 gap-y-1 text-2xl text-white'>
            {(shard) ? (
              <>
                <span>{t('status.shard', {id: shard.shard_id})}</span>
                <span className='text-muted'>{t('status.on')}</span>
                <span>{t('status.cluster', {id: cluster.cluster_id})}</span>
              </>
            ) : (
              <span>{t('status.cluster', {id: cluster.cluster_id})}</span>
            )}
            {(shardStatus) ? (
              <span className='flex items-center gap-1.5 rounded-full bg-deep px-2.5 py-0.5 text-sm text-fg'>
                <span className={cn('size-2 rounded-full', shardStatus.className)}/>
                {t(shardStatus.label)}
              </span>
            ) : null}
          </h2>

          <ul className='mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted'>
            <ResultFact icon={Server}>
              {(dead) ? (
                <span className='font-medium text-danger-text'>{t('status.cluster_not_responding')}</span>
              ) : (
                rich('status.shards_ready', {b: (chunk) => <span className={(healthy === total) ? 'text-success-text' : 'text-warning-text'}>{chunk}</span>}, {healthy, total})
              )}
            </ResultFact>
            <ResultFact icon={Layers}>{t('status.shard_range', {first: firstShard, last: lastShard})}</ResultFact>
            <ResultFact icon={HardDrive}>{t('status.ram', {ram: formatMemory(cluster.ram_usage, 2)})}</ResultFact>
            <ResultFact icon={RefreshCw}>{t('status.reported', {age: formatAge(now - Date.parse(cluster.last_refresh))})}</ResultFact>
          </ul>
        </div>

        <button type='button' onClick={jumpToCluster} className='btn btn-secondary shrink-0 self-start'>
          <Crosshair className='size-4'/>
          {t('status.show_in_grid')}
        </button>
      </div>

      <div className='mt-5 grid gap-5 lg:grid-cols-[auto_1fr] lg:items-start'>
        <div className='flex justify-center lg:justify-start'>
          <ClusterBlock cluster={cluster} dead={dead} highlightShardId={shard?.shard_id ?? null} anchor={false}/>
        </div>

        <div>
          <div className='mb-2 flex items-center justify-between gap-3'>
            <h3 className='section-label'>{(shard) ? t('status.shard', {id: shard.shard_id}) : t('status.cluster_totals', {id: cluster.cluster_id})}</h3>
            <button
              type='button'
              aria-expanded={showAll}
              onClick={() => setShowAll((value) => !value)}
              className='flex cursor-pointer items-center gap-1 text-xs text-muted transition-colors hover:text-white'
            >
              {showAll ? t('common.show_less') : t('status.show_all', {count: COUNTERS.length})}
              <ChevronDown className={cn('size-3.5 transition-transform', showAll && 'rotate-180')}/>
            </button>
          </div>
          {(showAll) ? (
            <CounterGroups counts={counts} variant='result'/>
          ) : (
            <dl className='grid grid-cols-2 gap-2 sm:grid-cols-3'>
              {FEATURED_COUNTERS.map((counter) => <CounterTile key={counter.key} counter={counter} value={counts[counter.key]} variant='result'/>)}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}


function ResultFact({ icon: Icon, children }: {icon: typeof Server, children: ReactNode}) {
  return (
    <li className='flex items-center gap-1.5'>
      <Icon className='size-4 text-subtle'/>
      <span>{children}</span>
    </li>
  );
}


// Every counter, grouped. Used for the global totals and the expanded lookup card.
function CounterGroups({ counts, variant }: {counts: ShardCounts, variant: 'panel' | 'result'}) {
  const { t } = useI18n();
  // the next level down from what it sits under: the stats section's h2, or the lookup card's h3
  const Heading = (variant === 'panel') ? 'h3' : 'h4';
  return (
    <div className='space-y-4'>
      {COUNTER_GROUPS.map((group) => (
        <div key={group}>
          <Heading className='mb-2 text-xs text-subtle'>{t(`counter_group.${group}`)}</Heading>
          <dl className={cn('grid grid-cols-2 gap-2', (variant === 'panel') ? 'sm:grid-cols-3 lg:grid-cols-6' : 'sm:grid-cols-3')}>
            {COUNTERS.filter((counter) => counter.group === group).map((counter) => (
              <CounterTile key={counter.key} counter={counter} value={counts[counter.key]} variant={variant}/>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}


function CounterTile({ counter, value, variant }: {counter: Counter, value: number, variant: 'panel' | 'result'}) {
  const { t } = useI18n();
  return (
    <div className='min-w-0 rounded-md bg-deep px-3 py-2'>
      <dt className='flex items-center gap-1 text-xs text-muted'>
        <span className='truncate'>{t(`counter.${counter.key}`)}</span>
        {/* what the number measures, and the exact one (the totals are shortened). an ⓘ since `title` never shows on touch */}
        <InfoTip text={`${formatNumber(value)} — ${t(`counter.${counter.key}.note`)}`}/>
      </dt>
      <dd className={cn('font-semibold text-white tabular-nums', (variant === 'panel') ? 'text-base' : 'text-lg')}>
        {(variant === 'panel') ? formatCompact(value) : formatNumber(value)}
      </dd>
    </div>
  );
}


function AllTotals({ counts }: {counts: ShardCounts | null}) {
  const { t } = useI18n();
  const [ open, setOpen ] = usePersistentState('status:totals-open', false);

  return (
    <div className='mt-4 border-t border-line pt-3'>
      <button
        type='button'
        aria-expanded={open}
        disabled={!counts}
        onClick={() => setOpen((value) => !value)}
        className='mx-auto flex cursor-pointer items-center gap-1.5 text-sm text-muted transition-colors hover:text-white disabled:cursor-default disabled:opacity-50'
      >
        {open ? t('status.hide_totals') : t('status.show_totals', {count: COUNTERS.length})}
        <ChevronDown className={cn('size-4 transition-transform', open && 'rotate-180')}/>
      </button>
      {(open && counts) ? (
        <div className='mt-4 animate-fade-in'>
          <CounterGroups counts={counts} variant='panel'/>
          <p className='mt-3 text-center text-xs text-subtle'>
            {t('status.totals_note')}
          </p>
        </div>
      ) : null}
    </div>
  );
}
