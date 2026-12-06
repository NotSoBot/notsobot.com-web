// What the paid and background parts of the bot do, recorded since 2026-12-05: NotSoAI generations and the credits
// spent (`ai`), code runs, rq job failures and yt-dlp downloads (`jobs`), and server warnings, timed bans and reminders,
// whose rows are deleted once done (`tools`).

import type { AdminAIStats, AdminJobStats, AdminToolStats } from '@/lib/api';
import { useAdminStatsQuery } from '@/lib/api/dashboardQueries';
import { formatNumber, formatUptime } from '@/lib/utils';

import { compact, DailyBars, dayLabel, Metric, MetricGrid, percent, plural, RankedList, STAT_COLORS, StatsSection, SubHeading } from './statsUi';


function took(ms: number): string {
  return (ms < 1000) ? `${formatNumber(ms)} ms` : `${formatNumber(Math.round(ms / 100) / 10)} s`;
}

// seconds as `45s`, `12m`, `5h 12m`, `3d 4h`
function span(seconds: number): string {
  return (Math.abs(seconds) < 60) ? `${Math.round(seconds)}s` : formatUptime(seconds * 1000);
}

const RECORDED_SINCE = 'Recorded since December 5, 2026.';


const AI_RESULT_LABELS: Record<string, string> = {
  cancelled: 'Cancelled',
  error: 'Answered, failed after',
  max_tokens: 'Ran out of tokens',
  ok: 'Went through',
  provider_error: 'Provider error',
  refusal: 'Refused',
};

const REPAIR_LABELS: Record<string, string> = {
  failed: 'Repair failed, first reply kept',
  improved: 'Repaired',
  not_needed: 'Passed the checks',
  worse: 'Repair was worse, first reply kept',
};

const CREDIT_REASON_LABELS: Record<string, string> = {
  ai: 'NotSoAI',
  mediascript_tts: 'Mediascript TTS',
  music: 'Music generation',
  sfx: 'Sound effects',
  tts: 'TTS',
  voice_reply: 'Voice replies',
};

function creditReasonLabel(reason: string): string {
  if (reason.startsWith('tabletop_')) {
    return `Tabletop: ${reason.slice('tabletop_'.length).replace(/_/g, ' ')}`;
  }
  return CREDIT_REASON_LABELS[reason] ?? (reason || 'Unknown');
}


export function AISection({ days }: {days: number}) {
  const query = useAdminStatsQuery<AdminAIStats>('ai', days);
  return (
    <StatsSection id='ai' title='NotSoAI and credits' accent={STAT_COLORS.primary} query={query} description={RECORDED_SINCE}>
      {({ generations, credits }) => {
        const failed = generations.count - generations.ok;
        const cached = generations.tokens.cache_read + generations.tokens.cache_write;
        const input = generations.tokens.input + cached;
        return (
          <>
            <MetricGrid>
              <Metric
                label='Generations'
                value={compact(generations.count)}
                detail={`${plural(generations.users, 'user')} • ${formatNumber(generations.voice)} voice`}
              />
              <Metric
                label='Failed'
                value={formatNumber(failed)}
                detail={`${percent(failed, generations.count)} of them`}
                tone={(failed && generations.count && failed / generations.count > 0.1) ? 'warning' : undefined}
              />
              <Metric
                label='Latency'
                value={took(generations.latency_p50)}
                detail={`p95 ${took(generations.latency_p95)}`}
                title='How long the model took on the generations that went through, the middle one and the 95th percentile'
              />
              <Metric
                label='Credits spent'
                value={compact(credits.spent)}
                detail='spends less refunds'
                color={STAT_COLORS.secondary}
              />
            </MetricGrid>
            <p className='mt-2 px-3 text-xs text-muted tabular-nums'>
              {compact(input)} tokens in ({percent(generations.tokens.cache_read, input)} cache reads) • {compact(generations.tokens.output)} out
              {(generations.tokens.reasoning) ? ` (${compact(generations.tokens.reasoning)} reasoning)` : ''}
              {' • '}{plural(generations.with_errors, 'reply', 'replies')} went through with check errors
            </p>

            <div className='mt-4 grid gap-4 lg:grid-cols-2'>
              <section>
                <SubHeading>Generations</SubHeading>
                <DailyBars
                  items={generations.series}
                  series={[{label: 'Went through', color: STAT_COLORS.primary, value: (item) => item.ok}]}
                  below={{label: 'Failed', color: STAT_COLORS.bad, value: (item) => item.failed}}
                  describe={(item) => `${dayLabel(item.date)}: ${formatNumber(item.ok)} went through, ${formatNumber(item.failed)} failed`}
                />
              </section>
              <section>
                <SubHeading>Credits spent</SubHeading>
                <DailyBars
                  items={credits.series}
                  series={[{label: 'Spent', color: STAT_COLORS.secondary, value: (item) => Math.max(0, item.spent)}]}
                  describe={(item) => `${dayLabel(item.date)}: ${plural(item.spent, 'credit')} spent`}
                />
              </section>
            </div>

            <div className='mt-6 grid gap-6 lg:grid-cols-2'>
              <section>
                <SubHeading>By model</SubHeading>
                <RankedList
                  empty='No generations in this window.'
                  items={generations.models.map((item) => ({
                    key: item.model,
                    label: item.model,
                    value: item.count,
                    display: compact(item.count),
                    detail: `${percent(item.ok, item.count)} went through • ${compact(item.tokens_input)} in, ${compact(item.tokens_output)} out • p95 ${took(item.latency_p95)}`,
                  }))}
                />
              </section>
              <section>
                <SubHeading>How they ended</SubHeading>
                <RankedList
                  empty='No generations in this window.'
                  items={generations.results.map((item) => ({
                    key: `${item.result}:${item.error}`,
                    label: AI_RESULT_LABELS[item.result] ?? item.result,
                    value: item.count,
                    display: compact(item.count),
                    detail: [item.error, plural(item.users, 'user')].filter(Boolean).join(' • '),
                  }))}
                />
              </section>
              <section>
                <SubHeading>Checks and repairs</SubHeading>
                <RankedList
                  empty='No generations went through in this window.'
                  items={generations.repairs.map((item) => ({
                    key: item.outcome,
                    label: REPAIR_LABELS[item.outcome] ?? (item.outcome || 'Unknown'),
                    value: item.count,
                    display: compact(item.count),
                  }))}
                />
              </section>
              <section>
                <SubHeading>Credits by what paid for</SubHeading>
                <RankedList
                  empty='No credits spent in this window.'
                  items={credits.reasons.map((item) => ({
                    key: item.reason,
                    label: creditReasonLabel(item.reason),
                    value: Math.max(0, item.spent),
                    display: compact(item.spent),
                    detail: [
                      plural(item.count, 'spend'),
                      (item.users) ? plural(item.users, 'user') : '',
                      (item.servers) ? plural(item.servers, 'server') : '',
                      (item.denied) ? `${formatNumber(item.denied)} refused` : '',
                    ].filter(Boolean).join(' • '),
                  }))}
                />
                {(credits.parts.length) ? (
                  <ul className='mt-2 space-y-1 px-3 text-xs text-muted tabular-nums'>
                    {credits.parts.map((part) => (
                      <li key={part.scope}>
                        <span className='text-subtle'>{(part.scope === 'server') ? 'Server pools' : (part.scope === 'user') ? 'User pools' : part.scope}:</span>
                        {' '}{compact(part.week)} weekly • {compact(part.rollover)} rollover • {compact(part.refill)} refills
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            </div>
          </>
        );
      }}
    </StatsSection>
  );
}


export function JobsSection({ days }: {days: number}) {
  const query = useAdminStatsQuery<AdminJobStats>('jobs', days);
  return (
    <StatsSection
      id='jobs'
      title='Jobs and code'
      accent={STAT_COLORS.neutral}
      query={query}
      description={`${RECORDED_SINCE} Job and yt-dlp counts are rolled up from Prometheus every hour.`}
    >
      {({ code, jobs, ytdlp }) => {
        const codeFailed = code.timeout + code.failed;
        const jobRuns = jobs.series.reduce((sum, item) => sum + item.runs, 0);
        const jobFailures = jobs.series.reduce((sum, item) => sum + item.failures, 0);
        const jobErrors = jobs.series.reduce((sum, item) => sum + item.errors, 0);
        return (
          <>
            <MetricGrid>
              <Metric label='Code runs' value={compact(code.count)} detail={`${plural(code.users, 'user')} • p95 ${took(code.took_p95)}`}/>
              <Metric
                label='Code runs that failed'
                value={formatNumber(codeFailed)}
                detail={`${formatNumber(code.timeout)} timed out • ${formatNumber(code.oom)} out of memory`}
                title='Timed out, or notsocode never answered. Out of memory counts runs the kernel killed, whatever their result'
                tone={(codeFailed && code.count && codeFailed / code.count > 0.1) ? 'warning' : undefined}
              />
              <Metric label='Jobs ran' value={compact(jobRuns)} detail='on the rq workers'/>
              <Metric
                label='Jobs that failed'
                value={formatNumber(jobFailures)}
                detail={`${percent(jobFailures, jobRuns)} • ${compact(jobErrors)} api errors`}
                tone={(jobFailures) ? 'danger' : undefined}
                title='Failed: crashed, killed or stopped. Api errors are jobs that ended with an error code (timeouts too)'
              />
            </MetricGrid>

            <div className='mt-4 grid gap-4 lg:grid-cols-2'>
              <section>
                <SubHeading>Code runs</SubHeading>
                <DailyBars
                  items={code.series}
                  series={[{label: 'Ran', color: STAT_COLORS.primary, value: (item) => item.ran}]}
                  below={{label: 'Failed', color: STAT_COLORS.bad, value: (item) => item.failed}}
                  describe={(item) => `${dayLabel(item.date)}: ${formatNumber(item.ran)} ran, ${formatNumber(item.failed)} failed`}
                />
              </section>
              <section>
                <SubHeading>Job failures</SubHeading>
                <DailyBars
                  items={jobs.series}
                  series={[
                    {label: 'Failed', color: STAT_COLORS.bad, value: (item) => item.failures},
                    {label: 'Api errors', color: STAT_COLORS.neutral, value: (item) => item.errors},
                  ]}
                  describe={(item) => `${dayLabel(item.date)}: ${compact(item.runs)} ran, ${formatNumber(item.failures)} failed, ${formatNumber(item.errors)} api errors`}
                />
              </section>
            </div>

            <div className='mt-6 grid gap-6 lg:grid-cols-2'>
              <section>
                <SubHeading>Code runs by language</SubHeading>
                <RankedList
                  empty='No code runs in this window.'
                  items={code.languages.map((item) => ({
                    key: item.language,
                    label: item.language || 'Unknown',
                    value: item.count,
                    display: compact(item.count),
                    detail: [
                      `${percent(item.ok, item.count)} exit 0`,
                      (item.timeout) ? `${formatNumber(item.timeout)} timed out` : '',
                      (item.oom) ? `${formatNumber(item.oom)} out of memory` : '',
                      `p95 ${took(item.took_p95)}`,
                    ].filter(Boolean).join(' • '),
                  }))}
                />
              </section>
              <section>
                <SubHeading>Job functions that failed</SubHeading>
                <RankedList
                  empty='No job failures in this window.'
                  items={jobs.functions.map((item) => ({
                    key: item.function,
                    label: item.function,
                    value: item.failures + item.errors,
                    display: formatNumber(item.failures + item.errors),
                    detail: `${formatNumber(item.failures)} failed • ${formatNumber(item.errors)} api errors • of ${compact(item.runs)} (${percent(item.failures + item.errors, item.runs)})`,
                  }))}
                />
              </section>
              <section>
                <SubHeading>Why jobs failed</SubHeading>
                <RankedList
                  empty='No job failures in this window.'
                  items={jobs.reasons.map((item) => ({
                    key: `${item.kind}:${item.reason}`,
                    label: item.reason || 'Unknown',
                    value: item.count,
                    display: formatNumber(item.count),
                    detail: (item.kind === 'failure') ? 'crashed or killed' : 'api error',
                  }))}
                />
              </section>
              <section>
                <SubHeading>yt-dlp extractors</SubHeading>
                <RankedList
                  empty='No yt-dlp downloads in this window.'
                  items={ytdlp.extractors.map((item) => ({
                    key: item.extractor,
                    label: item.extractor,
                    value: item.count,
                    display: compact(item.count),
                    detail: `${percent(item.ok, item.count)} ok`,
                  }))}
                />
                {(ytdlp.outcomes.length) ? (
                  <p className='mt-2 px-3 text-xs text-muted tabular-nums'>
                    {ytdlp.outcomes.map((item) => `${compact(item.count)} ${item.outcome.replace(/_/g, ' ')}`).join(' • ')}
                  </p>
                ) : null}
              </section>
              {(ytdlp.sites.length) ? (
                <section>
                  <SubHeading>Generic downloads by site</SubHeading>
                  <RankedList
                    items={ytdlp.sites.map((item) => ({
                      key: item.host,
                      label: item.host,
                      value: item.count,
                      display: compact(item.count),
                      detail: `${percent(item.ok, item.count)} ok`,
                    }))}
                  />
                </section>
              ) : null}
            </div>
          </>
        );
      }}
    </StatsSection>
  );
}


const WARNING_SOURCE_LABELS: Record<string, string> = {
  automod: 'Auto-warn: AutoMod',
  blocked_command: 'Auto-warn: blocked command',
  decoy: 'Auto-warn: decoy channel',
  manual: 'Moderators',
  mentions: 'Auto-warn: mentions',
};

const WARNING_DELETE_LABELS: Record<string, string> = {
  clear: 'Cleared',
  expire: 'Expired',
  remove: 'Removed',
};


export function ToolsSection({ days }: {days: number}) {
  const query = useAdminStatsQuery<AdminToolStats>('tools', days);
  return (
    <StatsSection id='tools' title='Warnings, bans and reminders' accent={STAT_COLORS.secondary} query={query} description={RECORDED_SINCE}>
      {({ warnings, timed_bans: bans, reminders }) => {
        const created = warnings.items.filter((item) => item.kind === 'create');
        const deleted = warnings.items.filter((item) => item.kind !== 'create');
        return (
          <>
            <MetricGrid>
              <Metric
                label='Warnings given'
                value={formatNumber(warnings.created)}
                detail={`${formatNumber(warnings.deleted)} deleted`}
                title='Server warnings made and deleted (removed, cleared or expired) in the window'
              />
              <Metric
                label='Timed bans'
                value={formatNumber(bans.created)}
                detail={`${plural(bans.servers, 'server')} • usually ${span(bans.duration_p50)}`}
                title='Timed bans made, on how many servers, and the middle length they were set for'
              />
              <Metric
                label='Reminders set'
                value={formatNumber(reminders.created)}
                detail={`${plural(reminders.users, 'user')} • ${formatNumber(reminders.created_dm)} in DMs`}
              />
              <Metric
                label='Reminders delivered'
                value={formatNumber(reminders.sent)}
                detail={`p95 ${span(Math.max(0, reminders.late_p95))} late`}
                title='Reminders the scheduler sent, and how late the 95th percentile was'
                tone={(reminders.late_p95 > 300) ? 'warning' : undefined}
              />
            </MetricGrid>

            <div className='mt-4 grid gap-4 lg:grid-cols-2'>
              <section>
                <SubHeading>Warnings</SubHeading>
                <DailyBars
                  items={warnings.series}
                  series={[{label: 'Given', color: STAT_COLORS.secondary, value: (item) => item.created}]}
                  below={{label: 'Deleted', color: STAT_COLORS.neutral, value: (item) => item.deleted}}
                  describe={(item) => `${dayLabel(item.date)}: ${formatNumber(item.created)} given, ${formatNumber(item.deleted)} deleted`}
                />
              </section>
              <section>
                <SubHeading>Reminders</SubHeading>
                <DailyBars
                  items={reminders.series}
                  series={[
                    {label: 'Set', color: STAT_COLORS.primary, value: (item) => item.created},
                    {label: 'Delivered', color: STAT_COLORS.secondary, value: (item) => item.sent},
                  ]}
                  describe={(item) => `${dayLabel(item.date)}: ${formatNumber(item.created)} set, ${formatNumber(item.sent)} delivered`}
                />
              </section>
            </div>

            <div className='mt-6 grid gap-6 lg:grid-cols-2'>
              <section>
                <SubHeading>Warnings by source</SubHeading>
                <RankedList
                  empty='No warnings given in this window.'
                  items={created.map((item) => ({
                    key: item.source,
                    label: WARNING_SOURCE_LABELS[item.source] ?? (item.source || 'Unknown (older bot)'),
                    value: item.count,
                    display: formatNumber(item.count),
                    detail: `${plural(item.servers, 'server')} • weight ${formatNumber(item.weight)}`,
                  }))}
                />
              </section>
              <section>
                <SubHeading>Warnings deleted</SubHeading>
                <RankedList
                  empty='No warnings deleted in this window.'
                  items={deleted.map((item) => ({
                    key: `${item.kind}:${item.source}`,
                    label: WARNING_DELETE_LABELS[item.kind] ?? item.kind,
                    value: item.count,
                    display: formatNumber(item.count),
                    detail: `${(item.kind === 'expire') ? 'ran out' : `from the ${item.source || 'bot'}`} • ${plural(item.servers, 'server')}`,
                  }))}
                />
              </section>
              <section>
                <SubHeading>Timed bans</SubHeading>
                <p className='text-sm text-muted tabular-nums'>
                  {formatNumber(bans.created)} made • {formatNumber(bans.replaced)} replaced by a new ban • {formatNumber(bans.lifted)} ran out
                  • {formatNumber(bans.removed)} removed early
                </p>
                <p className='mt-1 text-xs text-subtle tabular-nums'>
                  Lifted up to {span(Math.max(0, bans.late_p95))} after they ran out (p95).
                </p>
              </section>
              <section>
                <SubHeading>Reminders deleted</SubHeading>
                <p className='mb-2 text-sm text-muted tabular-nums'>
                  {plural(reminders.deleted, 'reminder')} taken back before they were due • usually set {span(reminders.ahead_p50)} ahead
                </p>
                <RankedList
                  empty='No reminders deleted in this window.'
                  items={reminders.deleted_by.map((item) => ({
                    key: item.source,
                    label: (item.source === 'moderator') ? 'By server moderators' : (item.source === 'dashboard') ? 'On the dashboard' : 'With the bot',
                    value: item.count,
                    display: formatNumber(item.count),
                  }))}
                />
              </section>
            </div>
          </>
        );
      }}
    </StatsSection>
  );
}
