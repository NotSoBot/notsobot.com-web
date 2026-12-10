import { ArrowRight, ChevronDown, Crosshair, HardDrive, Layers, RefreshCw, Server } from 'lucide-react';
import { memo, useEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router';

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
import { isClusterDead, useReportClock } from './discordHealth';
import { StatTile } from './statusUi';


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


function displayStatus(shard: InfoDiscordShard, dead: boolean): DisplayStatus {
  return (dead) ? 'DEAD' : (shard.status in STATUS_STYLES) ? shard.status : 'DEAD';
}


type ShardIncident =
  | {kind: 'shard', id: number, status: DisplayStatus}
  | {kind: 'cluster', id: number}
  | {kind: 'missing', id: number, last: number};

// Use the same clock for the ready count, incident summary and grid. A silent cluster's last READY is not current.
function computeTotals(data: InfoDiscord, now: number) {
  const totals = {guilds: 0, healthyShards: 0, ram: 0, users: 0};
  const incidents: ShardIncident[] = [];
  const reported = new Set<number>();
  for (const cluster of data.clusters) {
    const dead = isClusterDead(cluster, now);
    if (dead) incidents.push({kind: 'cluster', id: cluster.cluster_id});
    totals.ram += cluster.ram_usage;
    for (const shard of cluster.shards) {
      reported.add(shard.shard_id);
      totals.guilds += shard.counts.guilds;
      totals.users += shard.counts.users;
      if (!dead && shard.status === ShardStatuses.READY) {
        totals.healthyShards += 1;
      } else if (!dead) {
        incidents.push({kind: 'shard', id: shard.shard_id, status: displayStatus(shard, false)});
      }
    }
  }
  // A silent cluster still has a last report. Only never-reported IDs belong in the missing ranges.
  if (reported.size < data.shard_count) {
    let next = 0;
    for (const id of [...reported].sort((a, b) => a - b)) {
      if (next < id) incidents.push({kind: 'missing', id: next, last: id - 1});
      next = id + 1;
    }
    if (next < data.shard_count) incidents.push({kind: 'missing', id: next, last: data.shard_count - 1});
  }
  return {...totals, incidents};
}

function IncidentSummary({incidents}: {incidents: ShardIncident[]}) {
  const { t } = useI18n();
  const [params] = useSearchParams();
  const item = (incident: ShardIncident) => {
    const {kind, id} = incident;
    if (kind === 'missing') {
      const range = id === incident.last ? t('status.shard', {id}) : t('status.shard_range', {first: id, last: incident.last});
      return <span>{t('status.missing_report', {range})}</span>;
    }
    const search = new URLSearchParams(params);
    search.set('lookup', `${kind} ${id}`);
    const label = kind === 'cluster' ? t('status.silent_cluster', {id}) : t('status.shard_label', {id, status: t(STATUS_STYLES[incident.status].label)});
    return <Link to={{search: search.toString(), hash: '#lookup-result'}} className='inline-flex min-h-10 items-center gap-2 font-medium text-fg underline decoration-subtle underline-offset-4 hover:text-white'>
      {label}<ArrowRight aria-hidden className='size-4 shrink-0'/>
    </Link>;
  };
  return (
    <div className='mt-2 space-y-1 text-sm text-fg'>
      {item(incidents[0])}
      {incidents.length > 1 && <details>
        <summary className='w-fit cursor-pointer py-2.5 text-muted hover:text-white'>{t('status.more_incidents', {count: formatNumber(incidents.length - 1)})}</summary>
        <ul className='mt-1 max-h-60 space-y-1 overflow-y-auto'>
          {incidents.slice(1).map(incident => <li key={`${incident.kind}-${incident.id}`}>{item(incident)}</li>)}
        </ul>
      </details>}
    </div>
  );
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
      data-state={pollState({hasData: !!data, isPending, isError})}
      data-verdict={(healthy === null) ? undefined : (healthy) ? 'normal' : 'degraded'}
    >
      <section aria-labelledby='stats-heading' className='card mb-6 p-4 sm:p-6'>
        <h2 id='stats-heading' className='text-2xl font-semibold text-white'>{t('status.shards')}</h2>
        <p role='status' className='mt-1 flex min-h-6 items-center gap-2 text-sm text-muted'>
          {(healthy !== null) ? (
            <>
              <span aria-hidden className={cn('size-2 shrink-0 rounded-full', healthy ? 'bg-success' : 'bg-warning')}/>
              {t(healthy ? 'status.verdict_normal' : 'status.verdict_degraded')}
            </>
          ) : t(isPending ? 'common.loading' : data ? 'status.stale' : 'status.unavailable')}
        </p>
        {healthy === false && totals && totals.incidents.length > 0 && <IncidentSummary incidents={totals.incidents}/>}
        <div className='mt-5 grid grid-cols-2 gap-4 border-t border-line-strong pt-4 sm:grid-cols-4'>
          <StatTile label={t('status.healthy_shards')} className={healthy === null ? 'text-muted' : healthy ? 'text-success-text' : 'text-warning-text'} value={(data && totals) ? `${formatNumber(totals.healthyShards)}/${formatNumber(data.shard_count)}` : null}/>
          <StatTile label={t('status.total_ram')} value={totals ? formatMemory(totals.ram, 2) : null}/>
          <StatTile label={t('status.total_guilds')} value={totals ? formatNumber(totals.guilds) : null}/>
          <StatTile label={t('status.total_users')} value={totals ? formatNumber(totals.users) : null}/>
        </div>
        <AllTotals counts={allCounts}/>
      </section>

      <section aria-labelledby='shards-heading' className='card p-4 sm:p-6'>
        <h2 id='shards-heading' className='mb-4 text-xl font-semibold text-white'>{t('status.shard_status')}</h2>
        <div className={cn((data || isPending) && 'mb-5')}>
          <SearchInput
            className='[&_input:not(:focus)]:border-field-border'
            value={lookupInput}
            onValueChange={setLookupInput}
            placeholder={t(wide ? 'status.find_placeholder' : 'status.find_placeholder_short')}
            aria-label={t('status.find_label')}
            aria-describedby={target ? undefined : 'lookup-hint'}
          />
          {(!lookupInput.trim()) ? (
            <p id='lookup-hint' className='mt-2 text-xs text-subtle'>{t('status.find_hint')}</p>
          ) : !data ? (
            <p id='lookup-hint' role='status' className='mt-2 text-sm text-muted'>{t('status.lookup_waiting')}</p>
          ) : (lookup?.kind === 'invalid') ? (
            <p id='lookup-hint' className='mt-2 text-sm text-danger-text'>{lookup.message}</p>
          ) : (lookup && !target) ? (
            <p id='lookup-hint' className='mt-2 text-sm text-warning-text'>{t('status.lookup_not_reported')}</p>
          ) : null}
          {(target && data) ? <LookupResult lookup={target.lookup} cluster={target.cluster} shard={target.shard} now={now}/> : null}
        </div>

        {!!data?.clusters.length && <>
          <ul aria-label={t('status.colors')} className='mb-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted'>
            {LEGEND_ORDER.map((key) => (
              <li key={key} className='flex items-center gap-1.5'>
                <span className={cn('size-2 rounded-full opacity-90', STATUS_STYLES[key].className)}/>
                {t(STATUS_STYLES[key].label)}
              </li>
            ))}
          </ul>
          <p className='mb-4 text-xs text-subtle'>{t('status.legend_note')}</p>
        </>}
        {(data) ? (
          <ShardGrid data={data} now={now} highlightShardId={target?.shard?.shard_id ?? null} highlightClusterId={target?.cluster.cluster_id ?? null}/>
        ) : (isPending) ? (
          <div className='flex flex-wrap justify-center gap-2' aria-hidden>
            {Array.from({length: 40}, (_, i) => <div key={i} className='h-16 w-60 animate-pulse rounded bg-deep'/>)}
          </div>
        ) : null}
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
        className='flex flex-wrap gap-2'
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
      <ul className='flex flex-wrap gap-0.5'>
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
                'flex size-7 cursor-default items-center justify-center rounded text-[10px] font-semibold tabular-nums transition-transform',
                shown === 'READY' ? 'bg-shard-ready/15 text-success-text' : `${status.className} text-black underline underline-offset-2`,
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
  const location = useLocation();
  const resultRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (location.hash === '#lookup-result') resultRef.current?.focus();
  }, [location.key, location.hash]);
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
    <section id='lookup-result' ref={resultRef} tabIndex={-1} aria-labelledby='lookup-heading' aria-live='polite' className='mt-4 scroll-mt-24 animate-fade-in rounded-lg border border-brand/30 bg-brand/10 p-5'>
      <div className='flex flex-col gap-4 md:flex-row md:items-start md:justify-between'>
        <div className='min-w-0'>
          {(lookup.kind === 'guild') ? (
            <p className='mb-1 truncate font-mono text-xs text-subtle'>{t('status.server', {id: lookup.guildId})}</p>
          ) : null}
          <h2 id='lookup-heading' className='flex flex-wrap items-center gap-x-3 gap-y-1 text-2xl text-white'>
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
            {total > 0 && <ResultFact icon={Layers}>{t('status.shard_range', {first: firstShard, last: lastShard})}</ResultFact>}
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
        className='flex cursor-pointer items-center gap-1.5 text-sm text-muted transition-colors hover:text-white disabled:cursor-default disabled:opacity-50'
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
