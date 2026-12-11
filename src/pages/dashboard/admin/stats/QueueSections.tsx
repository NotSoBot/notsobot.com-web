// What's waiting on staff (each tile opens that queue), and how much of everything users have made.

import { ChevronRight } from 'lucide-react';
import { useId, type ReactNode } from 'react';
import { Link } from 'react-router';

import { InfoTip } from '@/components/ui/Tooltip';
import { Routes } from '@/config';
import type { AdminContentStats, AdminModerationStats } from '@/lib/api';
import { useAdminStatsQuery } from '@/lib/api/dashboardQueries';
import { cn, formatExactDateTime, formatNumber, toDate } from '@/lib/utils';

import { compact, Metric, plural, RankedList, StatsSection, SubHeading } from './statsUi';


// how long the oldest item has been waiting, roughly
function waiting(value: string | null): string | null {
  if (!value) {
    return null;
  }
  const hours = Math.max(0, (Date.now() - toDate(value).getTime()) / 3600000);
  if (hours < 1) {
    return 'oldest under an hour';
  }
  return (hours < 48) ? `oldest ${Math.floor(hours)}h` : `oldest ${Math.floor(hours / 24)} days`;
}

function joinDetails(...parts: Array<string | null | false>): string | undefined {
  return parts.filter(Boolean).join(' • ') || undefined;
}

function oldestTitle(label: string, value: string | null): string | undefined {
  return (value) ? `${label}, the oldest since ${formatExactDateTime(value)}` : undefined;
}


interface QueueCountProps {
  label: string,
  count: number,
  detail?: string | null,
  title?: string,
  to: string,
}

// The queue name and total lead each group. Related filters stay directly below their queue.
function QueueCount({ label, count, detail, title, to, primary = false }: QueueCountProps & {primary?: boolean}) {
  const countId = useId();
  const detailId = useId();
  return (
    <div className={cn('relative flex items-center gap-2 rounded-md px-2 hover:bg-surface-2', primary ? 'min-h-16 bg-surface-2/50 py-2' : 'min-h-11 py-1')}>
      <span id={countId} className={cn('min-w-8 shrink-0 text-center font-bold tabular-nums', primary ? 'text-3xl tracking-tight' : 'text-lg',
        count === 0 ? 'text-subtle' : primary ? 'text-white' : 'rounded bg-brand-text px-1 text-brand-ink')}>
        {formatNumber(count)}
      </span>
      <div className='min-w-0 flex-1'>
        <span className={cn('flex items-center gap-1 text-sm', primary ? 'font-bold text-white' : 'font-medium text-fg')}>
          <Link to={to} aria-describedby={detail ? `${countId} ${detailId}` : countId} className='after:absolute after:inset-0 after:rounded-md focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-brand'>
            {label}
          </Link>
          {title && <InfoTip text={title} className='relative z-10'/>}
        </span>
        {detail && <span id={detailId} className={cn('block text-xs', primary && count ? 'text-warning-text' : 'text-muted')}>{detail}</span>}
      </div>
      <ChevronRight aria-hidden className='size-3.5 shrink-0 text-subtle'/>
    </div>
  );
}


function QueueGroup({ children, ...queue }: QueueCountProps & {children: ReactNode}) {
  return (
    <li className='min-w-0 @2xl:row-span-2 @2xl:grid @2xl:grid-rows-subgrid @2xl:gap-y-0'>
      <QueueCount {...queue} primary/>
      <div className='self-start divide-y divide-line-strong/60'>{children}</div>
    </li>
  );
}


export function ModerationSection({ days }: {days: number}) {
  const query = useAdminStatsQuery<AdminModerationStats>('moderation', days);
  return (
    <StatsSection id='moderation' title='Moderation' query={query}>
      {({ content_flags: flags, reports, directory, days: windowDays }) => (
        <>
          <div className='@container'>
            <ul className='grid gap-3 @2xl:grid-cols-3'>
              <QueueGroup
                label='Content flags to review'
                count={flags.pending}
                detail={waiting(flags.oldest_pending_at)}
                title={oldestTitle('Pending flags, blocked users’ left out', flags.oldest_pending_at)}
                to={Routes.DASHBOARD_ADMIN_FLAGS}
              >
                <QueueCount
                  label='Flagged for human review'
                  count={flags.needs_human_review}
                  detail='Among pending flags'
                  title='Pending flags the scanner wasn’t sure about'
                  to={`${Routes.DASHBOARD_ADMIN_FLAGS}?needs_human_review=true`}
                />
                <QueueCount
                  label='Marked unsure'
                  count={flags.unsure}
                  detail={waiting(flags.oldest_unsure_at)}
                  title={oldestTitle('Flags a reviewer marked unsure and left for someone else, blocked users’ left out', flags.oldest_unsure_at) ??
                    'Flags a reviewer marked unsure and left for someone else'}
                  to={`${Routes.DASHBOARD_ADMIN_FLAGS}?status=4`}
                />
              </QueueGroup>
              <QueueGroup
                label='Open reports'
                count={reports.open}
                detail={waiting(reports.oldest_open_at)}
                title={oldestTitle('Open reports', reports.oldest_open_at)}
                to={Routes.DASHBOARD_ADMIN_REPORTS}
              >
                <QueueCount
                  label='Awaiting a reply'
                  count={reports.awaiting_reply}
                  detail='Reporter replied last'
                  title='Reports whose last reply is from the reporter, whatever their status'
                  to={`${Routes.DASHBOARD_ADMIN_REPORTS}?status=all&awaiting_reply=true`}
                />
              </QueueGroup>
              <QueueGroup
                label='Listings awaiting verification'
                count={directory.pending}
                detail={waiting(directory.oldest_pending_at)}
                title={oldestTitle('Listings waiting for verification', directory.oldest_pending_at)}
                to={`${Routes.DASHBOARD_ADMIN_TAG_DIRECTORY}?status=pending`}
              >
                <QueueCount
                  label='Listing change requests'
                  count={directory.edit_requests}
                  detail={waiting(directory.oldest_edit_request_at)}
                  title={oldestTitle('Changes owners asked for on verified listings', directory.oldest_edit_request_at)}
                  to={`${Routes.DASHBOARD_ADMIN_TAG_DIRECTORY}?status=changes`}
                />
              </QueueGroup>
            </ul>
          </div>
          <p className='mt-3 text-sm text-muted tabular-nums'>
            Last {plural(windowDays, 'day')} · {plural(flags.created, 'new flag')} · {formatNumber(flags.reviewed)} reviewed · {plural(reports.created, 'new report')}
          </p>
          <AutoReviewLine review={flags.auto_review}/>
        </>
      )}
    </StatsSection>
  );
}


// the model review in the window, and how often staff changed what it decided (the number that says whether its
// `high` bar is safe)
function AutoReviewLine({ review }: {review: AdminModerationStats['content_flags']['auto_review']}) {
  const decided = review.applied + review.overturned;
  if (!decided && !review.escalated) {
    return null;
  }
  const rate = (decided) ? `${((review.overturned / decided) * 100).toFixed(1)}%` : null;
  return (
    <p className='mt-1 text-sm text-muted tabular-nums'>
      {joinDetails(
        `Haiku decided ${formatNumber(decided)}`,
        (decided) ? `${formatNumber(review.overturned)} changed by staff (${rate})` : null,
        (review.overturned_dismissals) ? `${formatNumber(review.overturned_dismissals)} of them wrong dismissals` : null,
        (review.escalated) ? `${formatNumber(review.escalated)} escalated to unsure` : null,
      )}
    </p>
  );
}


export function ContentSection({ days }: {days: number}) {
  const query = useAdminStatsQuery<AdminContentStats>('content', days);
  return (
    <StatsSection id='content' title='Content' query={query} description='Everything users have made.'>
      {({ tags, reminders, voices, ai_memories: memories, applications, days: windowDays }) => {
        const added = (count: number) => (count) ? `+${formatNumber(count)} in ${plural(windowDays, 'day')}` : null;
        return (
          <>
            <div className='grid grid-cols-2 gap-2 lg:grid-cols-3'>
              <Metric label='Tags' value={compact(tags.total)} detail={joinDetails(plural(tags.users, 'owner'), added(tags.new))} to={Routes.DASHBOARD_ADMIN_TAGS}/>
              <Metric
                label='Tag directory'
                value={formatNumber(tags.directory.verified)}
                detail={joinDetails('verified', `${formatNumber(tags.directory.pending)} pending`, `${formatNumber(tags.directory.unverified)} unverified`)}
                to={Routes.DASHBOARD_ADMIN_TAG_DIRECTORY}
              />
              <Metric
                label='Reminders'
                value={compact(reminders.total)}
                detail={joinDetails(`${formatNumber(reminders.next_day)} in the next day`, plural(reminders.users, 'user'))}
              />
              <Metric label='Cloned voices' value={formatNumber(voices.total)} detail={joinDetails(plural(voices.users, 'user'), added(voices.new))} to={Routes.DASHBOARD_ADMIN_VOICES}/>
              <Metric label='AI memories' value={compact(memories.total)} detail={joinDetails(plural(memories.users, 'user'), added(memories.new))}/>
              <Metric
                label='API applications'
                value={formatNumber(applications.total)}
                detail={joinDetails(plural(applications.users, 'owner'), (applications.disabled) ? `${formatNumber(applications.disabled)} disabled` : null)}
                to={Routes.DASHBOARD_ADMIN_APPLICATIONS}
              />
            </div>

            <section className='mt-6'>
              <SubHeading>Where tags live</SubHeading>
              <RankedList items={[
                {key: 'personal', label: 'Personal', value: tags.personal, display: compact(tags.personal), detail: 'on their owner, usable anywhere'},
                {key: 'server', label: 'Servers', value: tags.server, display: compact(tags.server)},
                {key: 'dm', label: 'DMs', value: tags.dm, display: compact(tags.dm), detail: 'group DMs and the bot’s DMs'},
              ]}/>
              <p className='mt-2 text-xs text-subtle tabular-nums'>
                Of them {plural(tags.aliases, 'alias', 'aliases')}, {plural(tags.commands, 'custom command')} and {formatNumber(tags.nsfw)} NSFW.
              </p>
            </section>
          </>
        );
      }}
    </StatsSection>
  );
}
