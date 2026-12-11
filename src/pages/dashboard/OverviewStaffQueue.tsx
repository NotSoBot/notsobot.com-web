import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router';

import { Routes } from '@/config';
import { useI18n } from '@/i18n';
import { useAdminQueueCounts } from '@/lib/api/dashboardQueries';
import { cn, formatNumber } from '@/lib/utils';

export function OverviewStaffQueue() {
  const { t, plural } = useI18n();
  const { reports, flags, listings } = useAdminQueueCounts();
  const queues = [
    {query: reports, label: 'overview.queue_reports', to: `${Routes.DASHBOARD_ADMIN_REPORTS}?status=all&awaiting_reply=true`},
    {query: flags, label: 'overview.queue_flags', to: Routes.DASHBOARD_ADMIN_FLAGS},
    {query: listings, label: 'overview.queue_listings', to: `${Routes.DASHBOARD_ADMIN_TAG_DIRECTORY}?status=pending`},
  ] as const;
  const visible = queues.filter(({ query }) => query.isError || query.data !== 0);

  return (
    <section aria-labelledby='overview-staff-queue'>
      <h2 id='overview-staff-queue' className='mb-2 text-lg font-semibold text-white'>{t('overview.staff_queue')}</h2>
      {visible.length ? (
        <ul className='grid gap-px overflow-hidden rounded-lg border border-line-strong bg-line-strong sm:auto-cols-fr sm:grid-flow-col'>
          {visible.map(({ query, label, to }) => (
            <li key={to} className='min-w-0'>
              <Link to={to} className='group flex h-full min-h-12 items-center gap-2.5 bg-surface px-4 py-2 text-sm text-fg hover:bg-surface-2 focus-visible:-outline-offset-2 sm:min-h-14'>
                <span className={cn('min-w-[2ch] shrink-0 text-right text-xl font-semibold tabular-nums', query.isError ? 'text-subtle' : 'text-brand-text')}>
                  {query.isError ? <span aria-hidden>—</span> : query.isPending ? (
                    <>
                      <span aria-hidden className='inline-block h-4 w-[2ch] rounded bg-surface-3 align-middle motion-safe:animate-pulse'/>
                      <span className='sr-only'>{t('common.loading')}</span>
                    </>
                  ) : formatNumber(query.data)}
                </span>
                <span>
                  {plural(label, query.data ?? 2)}
                  {query.isError && <span className='block text-xs text-muted'>{t('overview.count_unavailable')}</span>}
                </span>
                <ChevronRight aria-hidden className='ml-auto size-4 shrink-0 text-subtle group-hover:text-fg'/>
              </Link>
            </li>
          ))}
        </ul>
      ) : <p className='text-sm text-muted'>{t('overview.queue_clear')}</p>}
    </section>
  );
}
