// Discord Activity launches recorded since 2026-12-05 (`GET /admin/stats/activity-launches`): proxy-header sign-in vs.
// OAuth consent fallback rate, step timings (`p50`/`p95`), platforms/OS, and launch failures.

import type { ActivityLaunchTimingKey, AdminActivityLaunchStats } from '@/lib/api';
import { useAdminStatsQuery } from '@/lib/api/dashboardQueries';
import { formatNumber } from '@/lib/utils';

import { compact, DailyBars, dayLabel, Metric, MetricGrid, percent, plural, RankedList, STAT_COLORS, StatsSection, SubHeading } from './statsUi';


function took(ms: number): string {
  return (ms < 1000) ? `${formatNumber(ms)} ms` : `${formatNumber(Math.round(ms / 100) / 10)} s`;
}

const RECORDED_SINCE = 'Recorded since December 5, 2026.';

const TIMING_STEPS: ReadonlyArray<{key: Exclude<ActivityLaunchTimingKey, 'total'>, label: string}> = [
  {key: 'splash', label: 'Bundle (splash)'},
  {key: 'sdk', label: 'SDK setup'},
  {key: 'ready', label: 'Discord ready'},
  {key: 'signin', label: 'Proxy sign-in'},
  {key: 'authorize', label: 'OAuth consent'},
  {key: 'login', label: 'Code login'},
  {key: 'authenticate', label: 'SDK authenticate'},
  {key: 'context', label: 'Activity context'},
];

const PATH_LABELS: Record<string, string> = {
  signin: 'Proxy headers',
  authorize: 'Consent screen fallback',
  '': 'Stopped before sign-in',
};

const PLATFORM_LABELS: Record<string, string> = {
  desktop: 'Desktop',
  mobile: 'Mobile',
  '': 'Unknown',
};

const OS_LABELS: Record<string, string> = {
  windows: 'Windows',
  ios: 'iOS',
  android: 'Android',
  mac: 'macOS',
  linux: 'Linux',
  other: 'Other',
};


export function ActivitySectionContent({ data }: {data: AdminActivityLaunchStats}) {
  const signins = data.paths
    .filter((item) => item.path === 'signin' || item.path === 'authorize')
    .reduce((sum, item) => sum + item.count, 0);
  const desktop = data.timings_by_platform.find((item) => item.platform === 'desktop');
  const mobile = data.timings_by_platform.find((item) => item.platform === 'mobile');
  const fallbackShareDenominator = signins || data.launches;

  const timingItems = TIMING_STEPS
    .map(({ key, label }) => {
      const value = data.timings[key];
      if (!value || (!value.p50 && !value.p95)) {
        return null;
      }
      const platformParts = [
        (desktop && desktop[key].p95) ? `desktop p95 ${took(desktop[key].p95)}` : '',
        (mobile && mobile[key].p95) ? `mobile p95 ${took(mobile[key].p95)}` : '',
      ].filter(Boolean);
      return {
        key,
        label,
        value: value.p95,
        display: `p50 ${took(value.p50)}`,
        detail: [`p95 ${took(value.p95)}`, ...platformParts].join(' • '),
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <>
      <MetricGrid>
        <Metric
          label='Launches'
          value={compact(data.launches)}
          detail={`${plural(data.users, 'user')} • ${formatNumber(data.restored)} restored`}
        />
        <Metric
          label='Consent fallback'
          value={percent(data.consent_fallbacks, fallbackShareDenominator)}
          detail={`${formatNumber(data.consent_fallbacks)} used OAuth`}
          tone={(data.consent_fallback_rate > 0.1) ? 'warning' : undefined}
          title='Launches that fell back to Discord’s OAuth consent screen instead of signing in from X-Discord-Proxy-Payload. A spike means proxy header verification is failing.'
        />
        <Metric
          label='Time to open'
          value={took(data.timings.total.p50)}
          detail={`p95 ${took(data.timings.total.p95)} • bundle p50 ${took(data.timings.splash.p50)}`}
          title='From page start to the first screen on launches that opened, and how long the bundle took before React mounted'
        />
        <Metric
          label='Failed'
          value={formatNumber(data.failed)}
          detail={`${percent(data.failed, data.launches)} of launches`}
          tone={(data.failed && data.launches && data.failed / data.launches > 0.05) ? 'warning' : undefined}
        />
      </MetricGrid>

      <div className='mt-4'>
        <DailyBars
          items={data.series}
          series={[{label: 'Opened', color: STAT_COLORS.primary, value: (item) => item.ok}]}
          below={{label: 'Failed', color: STAT_COLORS.bad, value: (item) => item.failed}}
          describe={(item) => `${dayLabel(item.date)}: ${formatNumber(item.ok)} opened, ${formatNumber(item.failed)} failed`}
        />
      </div>

      <div className='mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2'>
        <section className='min-w-0'>
          <SubHeading>Step timings</SubHeading>
          <RankedList empty='No timings recorded in this window.' items={timingItems}/>
        </section>

        <section className='min-w-0'>
          <SubHeading>Sign-in paths</SubHeading>
          <RankedList
            empty='No launches in this window.'
            items={data.paths.map((item) => ({
              key: item.path || 'none',
              label: PATH_LABELS[item.path] ?? item.path,
              value: item.count,
              display: compact(item.count),
              detail: `${percent(item.count, data.launches)} of launches • ${percent(item.ok, item.count)} opened`,
            }))}
          />
        </section>

        <section className='min-w-0'>
          <SubHeading
            actions={(desktop || mobile) ? (
              <span className='text-xs font-normal text-subtle tabular-nums'>
                {[
                  (desktop) ? `Desktop p50 ${took(desktop.total.p50)}` : '',
                  (mobile) ? `Mobile p50 ${took(mobile.total.p50)}` : '',
                ].filter(Boolean).join(' • ')}
              </span>
            ) : undefined}
          >
            Platforms and OS
          </SubHeading>
          <RankedList
            empty='No platforms recorded in this window.'
            items={data.platforms.map((item) => ({
              key: `${item.platform}:${item.os}`,
              label: `${PLATFORM_LABELS[item.platform] ?? item.platform} · ${OS_LABELS[item.os] ?? item.os}`,
              value: item.count,
              display: compact(item.count),
              detail: `${percent(item.ok, item.count)} opened`,
            }))}
          />
        </section>

        <section className='min-w-0'>
          <SubHeading>Where launches failed</SubHeading>
          <RankedList
            empty='No failed launches in this window.'
            items={data.failures.map((item) => ({
              key: `${item.failed_step}:${item.failure}`,
              label: <span className='font-mono text-[13px]'>{item.failed_step || 'unknown'}: {item.failure || 'unknown'}</span>,
              value: item.count,
              display: formatNumber(item.count),
              detail: percent(item.count, data.failed),
            }))}
          />
        </section>
      </div>
    </>
  );
}


export function ActivitySection({ days }: {days: number}) {
  const query = useAdminStatsQuery<AdminActivityLaunchStats>('activity-launches', days);
  return (
    <StatsSection id='activity' title='Activity launches' accent={STAT_COLORS.secondary} query={query} description={RECORDED_SINCE}>
      {(data) => <ActivitySectionContent data={data}/>}
    </StatsSection>
  );
}
