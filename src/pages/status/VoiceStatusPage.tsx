// The voice nodes (notsobot.voice) that play music, from `GET /platforms/discord/info/voice`: enabled ones, and disabled ones while they
// still have players. Their urls and why one couldn't be reached stay on the owner page

import { InfoTip } from '@/components/ui/Tooltip';
import { useI18n } from '@/i18n';
import type { InfoVoiceNode } from '@/lib/api';
import { useInfoVoiceQuery } from '@/lib/api/queries';
import { cn, formatMemory, formatNumber, formatUptime } from '@/lib/utils';

import { pollState } from './pollState';
import { StatTile } from './statusUi';


type NodeStatus = 'online' | 'draining' | 'offline';

// labels are `voice_status.<status>`, hints `voice_status.<status>_hint`
const NODE_STATUS_STYLES: Record<NodeStatus, {dot: string, text: string}> = {
  online: {dot: 'bg-success', text: 'text-success-text'},
  draining: {dot: 'bg-warning', text: 'text-warning-text'},
  offline: {dot: 'bg-danger', text: 'text-danger-text'},
};

function nodeStatus(node: InfoVoiceNode): NodeStatus {
  return (!node.stats) ? 'offline' : (node.enabled) ? 'online' : 'draining';
}


export function VoiceStatusPage() {
  const { t, rich } = useI18n();
  const { data, isPending, isError } = useInfoVoiceQuery();
  const nodes = data?.nodes ?? [];

  const totals = data ? nodes.reduce((total, node) => {
    total[nodeStatus(node)] += 1;
    if (node.stats) {
      total.effects_paused += node.stats.effects_paused ?? 0;
      total.effects_playing += node.stats.effects_playing ?? 0;
      total.paused += node.stats.paused;
      total.players += node.stats.players;
      total.playing += node.stats.playing;
    }
    return total;
  }, {effects_paused: 0, effects_playing: 0, online: 0, draining: 0, offline: 0, paused: 0, players: 0, playing: 0}) : null;

  return (
    <div data-state={pollState({hasData: !!data, isPending, isError})}>
      <section aria-labelledby='voice-stats-heading' className='card mb-6 p-4 sm:p-6'>
        <h2 id='voice-stats-heading' className='text-2xl font-semibold text-white'>{t('status.voice_nodes')}</h2>
        <p role='status' className='mt-1 flex min-h-6 items-center gap-2 text-sm text-muted'>
          {(totals && !isError && nodes.length > 0) ? <>
            <span aria-hidden className={cn('size-2 shrink-0 rounded-full', totals.online === nodes.length ? 'bg-success' : totals.online ? 'bg-warning' : 'bg-danger')}/>
            <span>{rich('voice_status.capacity', {group: text => <span className='inline-block'>{text}</span>}, {
              accepting: formatNumber(totals.online), draining: formatNumber(totals.draining), offline: formatNumber(totals.offline),
            })}</span>
          </> : t(isPending ? 'common.loading' : isError ? data ? 'status.stale' : 'voice_status.unavailable' : 'voice_status.none')}
        </p>
        <div className='mt-5 grid grid-cols-2 gap-4 border-t border-line-strong pt-4 sm:grid-cols-4'>
          <StatTile label={t('voice_status.players')} value={totals ? formatNumber(totals.players) : null}/>
          {(['playing', 'paused'] as const).map(key => <div key={key}>
            <StatTile label={t(`voice_status.${key}`)} value={totals ? formatNumber(totals[key]) : null}/>
            {!!totals?.[`effects_${key}`] && <small className='text-xs text-muted'>{t('voice_status.effects_count', {count: formatNumber(totals[`effects_${key}`])})}</small>}
          </div>)}
          <StatTile label={t('voice_status.idle')} value={totals ? formatNumber(totals.players - totals.playing - totals.paused) : null}/>
        </div>
      </section>

      <section aria-labelledby='voice-nodes-heading' className='@container'>
        <h2 id='voice-nodes-heading' className='mb-3 text-xl font-semibold text-white'>{t('voice_status.node_details')}</h2>
        {(nodes.length) ? (
          <ul className='grid gap-3 @xl:grid-cols-2 @4xl:grid-cols-3'>
            {nodes.map((node) => <NodeCard key={node.id} node={node}/>)}
          </ul>
        ) : (data) ? (
          <p className='py-6 text-center text-muted'>{t('voice_status.none')}</p>
        ) : (isPending) ? (
          <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-3' aria-hidden>
            {Array.from({length: 3}, (_, i) => <div key={i} className='h-44 animate-pulse rounded-lg bg-deep'/>)}
          </div>
        ) : (
          <p className='py-6 text-center text-muted'>{t('voice_status.unavailable')}</p>
        )}
      </section>
    </div>
  );
}


function NodeCard({ node }: {node: InfoVoiceNode}) {
  const { t } = useI18n();
  const { stats } = node;
  const status = nodeStatus(node);
  const style = NODE_STATUS_STYLES[status];
  // the load average over its cores, past 1 it's queueing work
  const load = (stats) ? Math.round(stats.cpu * 100) : 0;

  return (
    <li className={cn('card flex min-w-0 flex-col p-4', (status === 'offline') && 'border-danger/60')} data-node-id={node.id} data-status={status}>
      <div className='flex items-center justify-between gap-3'>
        <span className='flex min-w-0 items-center gap-2'>
          <span className={cn('size-2.5 shrink-0 rounded-full', style.dot)}/>
          <span className='truncate font-semibold text-white'>{node.name}</span>
        </span>
        <span className={cn('shrink-0 text-xs font-medium', style.text)}>{t(`voice_status.${status}`)}</span>
      </div>
      <p className='mt-0.5 pl-4.5 text-xs text-subtle'>{t(`voice_status.${status}_hint`)}</p>

      {(stats) ? (
        <>
          <PlayerCounts className='mt-4' counts={stats}/>

          <div className='mt-4'>
            <div className='mb-1 flex justify-between text-xs text-muted tabular-nums'>
              <span>CPU</span>
              <span className={cn(100 <= load ? 'text-danger-text' : 75 <= load ? 'text-warning-text' : null)}>{load}%</span>
            </div>
            <div className='h-1.5 overflow-hidden rounded-full bg-surface-3'>
              <div
                className={cn('h-full rounded-full', 100 <= load ? 'bg-danger' : 75 <= load ? 'bg-warning' : 'bg-success')}
                style={{width: `${Math.min(load, 100)}%`}}
              />
            </div>
          </div>

          {/* the version is last, so it's what a narrow card cuts off: the ⓘ has it in full (a `title` never shows on touch) */}
          <p className='mt-auto flex items-center gap-1 pt-3 text-xs text-subtle tabular-nums'>
            <span className='truncate'>
              {formatMemory(stats.memory)}
              {(node.latency !== null) ? <>{' • '}{formatNumber(node.latency)} ms</> : null}
              {' • '}{t('voice_status.up', {uptime: formatUptime(stats.uptime)})}
              {' • '}v{stats.version}
            </span>
            <InfoTip text={t('voice_status.version', {version: stats.version})}/>
          </p>
        </>
      ) : (
        <p className='mt-4 text-sm text-muted'>{t('voice_status.not_responding')}</p>
      )}
    </li>
  );
}


type Counts = Pick<NonNullable<InfoVoiceNode['stats']>, 'effects_paused' | 'effects_playing' | 'paused' | 'players' | 'playing'>;

// A node's players and their activity.
function PlayerCounts({ counts, className }: {counts: Counts, className?: string}) {
  const { t } = useI18n();
  return (
    <div className={cn('rounded-md bg-deep px-2 pt-2.5 pb-2 text-center', className)}>
      <dl className='flex flex-col-reverse items-center'>
        <dt className='text-xs text-muted'>{t('voice_status.players')}</dt>
        <dd className='text-2xl font-semibold text-white tabular-nums'>{formatNumber(counts.players)}</dd>
      </dl>
      <dl className='mt-2.5 grid grid-cols-3 divide-x divide-line-strong border-t border-line-strong pt-1'>
        <Count label={t('voice_status.playing')} value={counts.playing} effects={counts.effects_playing}/>
        <Count label={t('voice_status.paused')} value={counts.paused} effects={counts.effects_paused}/>
        {/* in a voice channel with nothing playing or paused */}
        <Count label={t('voice_status.idle')} value={counts.players - counts.playing - counts.paused}/>
      </dl>
    </div>
  );
}


function Count({ label, value, effects = 0 }: {
  label: string,
  value: number,
  effects?: number,
}) {
  const { t } = useI18n();
  return (
    // top to bottom: how many of them have live effects (right aligned on a line of its own that's always there, so it
    // can't run into a long number and showing up never moves anything), the number and its label. the ⓘ spells the
    // short "fx" out on hover, focus or a tap, and is what a screen reader gets
    <div className='flex flex-col-reverse items-center px-1'>
      <dt className='text-[11px] text-muted'>{label}</dt>
      <dd className='font-semibold text-white tabular-nums'>{formatNumber(value)}</dd>
      <dd
        className='flex h-3.5 max-w-full items-center gap-1 self-end pr-0.5 text-[11px] leading-3.5 text-subtle tabular-nums'
        aria-hidden={(!effects) || undefined}
      >
        {(effects) ? (
          <>
            <span aria-hidden className='truncate'>{t('voice_status.effects_short', {count: formatNumber(effects)})}</span>
            <InfoTip text={t('voice_status.effects_count', {count: formatNumber(effects)})}/>
          </>
        ) : null}
      </dd>
    </div>
  );
}
