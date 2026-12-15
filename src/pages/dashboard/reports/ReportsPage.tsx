// The reports the user sent (with the bot's report commands or the website's report forms) and where they stand. Here they
// can talk with staff (only ever "NotSoAdmin" to them) about one and reopen it, even after it was resolved or dismissed.
// Laid out like the admin reports page: one line per report, and a click opens it in a modal like the admin one.
// `content` is whatever the user typed, so it's only ever rendered as plain text.

import { ExternalLink, MessageSquareWarning, MessagesSquare, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { useSearchParams } from 'react-router';

import logo from '@/assets/logos/NotSoLogo.svg';
import { useAuth } from '@/auth';
import { Chip } from '@/components/ui/Chip';
import { CopyableValue, selectAllScope } from '@/components/ui/CopyableValue';
import { CopyButton } from '@/components/ui/CopyButton';
import { DETAIL_LIST_STACKED, DetailList } from '@/components/ui/DetailList';
import { DetailModalHeader, DetailModalStrip } from '@/components/ui/DetailModal';
import { FiltersButton } from '@/components/ui/FiltersButton';
import { AdminModalFooter, AdminTagModal, LinkedItemModal, useOpenListItem } from '@/components/ui/ItemModal';
import { Pagination } from '@/components/ui/Pagination';
import { SearchInput } from '@/components/ui/SearchInput';
import { Spinner } from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';
import { ExactDate } from '@/components/ui/Tooltip';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { useSearchParamState, useStepBackFromEmptyPage } from '@/hooks/useSearchParamState';
import { translate, useI18n, type TranslationKey } from '@/i18n';
import { ReportStatuses, ReportTypes, type MeReport, type MeReportsSortBy } from '@/lib/api';
import { Routes } from '@/config';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import {
  ME_REPORTS_PAGE_SIZE,
  errorMessage,
  useMeGuildsQuery,
  useMeReportMessagesQuery,
  useMeReportQuery,
  useMeReportsQuery,
  usePostMeReportMessageMutation,
  useReopenMeReportMutation,
} from '@/lib/api/dashboardQueries';
import { cn, formatDate, formatDateTime, formatNumber, toDate } from '@/lib/utils';

import { Segmented } from '@/components/ui/Segmented';

import { listView } from '../files/listView';
import { DashboardHeader, EmptyState, ErrorPanel, Skeleton } from '../ui';
import { REPORT_STATUSES, REPORT_TARGET_LABELS, reportJumpUrl, reportStatusInfo, reportTypeInfo } from './reportLabels';
import { REPORT_STAFF_NAME, ReportThread } from './ReportThread';
import { BanAppealsTab } from './BanAppealsTab';
import { ServerReportsTab } from './ServerReportsTab';
import { useReplyGuard } from './useReplyGuard';


function parseStatus(value: string | null): number | null {
  if (value === null || value === '' || Number.isNaN(Number(value))) {
    return null;
  }
  return Number(value);
}

// the last reply is from staff, so it's the user's turn
function staffReplied(report: MeReport): boolean {
  return report.last_reply?.author === 'staff';
}



// who sent the last reply, told apart at a glance: staff's is brand coloured with the bot's logo (their turn to read it),
// the user's own is grey with their avatar (waiting on staff). Nothing before anyone's replied
function LastReplyChip({ report, className }: {report: MeReport, className?: string}) {
  const { user } = useAuth();
  const { t } = useI18n();
  if (!report.last_reply) {
    return null;
  }
  if (report.last_reply.author === 'staff') {
    return (
      <Chip tone='brand' className={cn('gap-1', className)} title={t('reports.staff_replied_title')}>
        <img src={logo} alt='' className='size-3.5'/>
        {t('reports.staff_replied', {staff: REPORT_STAFF_NAME})}
      </Chip>
    );
  }
  return (
    <Chip className={cn('gap-1', className)} title={t('reports.you_replied_title', {staff: REPORT_STAFF_NAME})}>
      {(user) ? <UserAvatar user={user} size={32} className='size-3.5 rounded-full bg-surface-3'/> : null}
      {t('reports.you_replied')}
    </Chip>
  );
}

// `updated` (the default) is the newest reply or status change, so reports with something new come first
const SORTS: Array<{value: MeReportsSortBy, label: TranslationKey}> = [
  {value: 'updated', label: 'reports.sort.updated'},
  {value: 'newest', label: 'reports.sort.newest'},
  {value: 'oldest', label: 'reports.sort.oldest'},
];

// when it last changed, the same as the api's `updated` sort
function reportUpdated(report: MeReport): MeReport['created'] {
  const { created, last_activity: lastActivity } = report;
  return (lastActivity && toDate(created).getTime() < toDate(lastActivity).getTime()) ? lastActivity : created;
}

const TITLE_ID = 'report-modal-title';


const TABS: Array<{value: string, label: TranslationKey}> = [
  {value: 'bot', label: 'reports.tab.bot'},
  {value: 'servers', label: 'reports.tab.servers'},
  {value: 'appeals', label: 'appeals.tab'},
];

// Bot (the reports to the NotSoBot developers, the default) and Servers (the reports to servers' moderators), each with
// its own search and filters, so switching clears them
export function ReportsPage() {
  const { t, rich } = useI18n();
  const [ searchParams, setSearchParams ] = useSearchParams();
  const active = searchParams.get('tab');
  const tab = active === 'appeals' || active === 'servers' ? active : 'bot';
  const markup = {code: (chunk: string) => <code className='text-fg'>{chunk}</code>, b: (chunk: string) => <span className='text-fg'>{chunk}</span>};
  return (
    <>
      <DashboardHeader
        title={t('page.DASHBOARD_REPORTS')}
        description={tab === 'appeals' ? t('appeals.description') : rich((tab === 'servers') ? 'reports.description_servers' : 'reports.description', markup)}
      />
      <div className='mb-4 [&_button]:max-sm:px-2'>
        <Segmented label={t('reports.sent_to')} value={tab} options={TABS.map((option) => ({value: option.value, label: t(option.label)}))} onChange={(value) => setSearchParams((value === 'bot') ? {} : {tab: value}, {replace: true})}/>
      </div>
      {tab === 'appeals' ? <BanAppealsTab/> : (tab === 'servers') ? <ServerReportsTab/> : <BotReportsTab/>}
    </>
  );
}


// the list, with the open report (`/dashboard/reports/<id>`, so it can be linked) in a modal over it
function BotReportsTab() {
  const { t, rich } = useI18n();
  const { searchParams, page, update, setPage } = useSearchParamState();
  const status = parseStatus(searchParams.get('status'));
  const sortBy = SORTS.find((sort) => sort.value === searchParams.get('sort'))?.value ?? 'updated';
  const query = searchParams.get('q') || '';
  const debouncedQuery = useDebouncedValue(query.trim(), 300);
  // the panel starts closed like the admin pages', the button counts the ones not on their default. The sort isn't one
  // of them: it never hides a report, so it sits next to the search where it's always in sight
  const [ filtersOpen, setFiltersOpen ] = useState(false);
  const activeFilters = [status !== null].filter(Boolean).length;
  const filtered = !!debouncedQuery || status !== null;

  const { data, isPending, isError, error, isPlaceholderData, isFetching, isRefetching, refetch } = useMeReportsQuery({query: debouncedQuery, status, sortBy, page});
  const items = data?.items ?? [];
  const { openId, openItem: listedItem, previousId, nextId, open, close } = useOpenListItem(items, (report) => report.id, Routes.DASHBOARD_REPORTS);
  // a link to a report that isn't on this page
  const linked = useMeReportQuery(openId, !listedItem);
  const openItem = listedItem ?? linked.data ?? null;
  const steppingBack = useStepBackFromEmptyPage({page, setPage, data, isPlaceholderData, pageSize: ME_REPORTS_PAGE_SIZE});
  const listState = listView({pending: isPending, steppingBack, failed: isError, count: items.length});
  const pagination = {
    page,
    count: data?.count ?? 0,
    pageSize: ME_REPORTS_PAGE_SIZE,
    onChange: setPage,
    fetching: isFetching && isPlaceholderData,
  };

  // a reply typed into the open report but not sent: closing the modal or stepping to another report would drop it, so
  // those ask first
  const guard = useReplyGuard({openId, open, close});

  return (
    <>
      {/* the search, the sort (under it until there's room beside it), then the filters panel's button */}
      <div className='mb-4 flex flex-wrap gap-2'>
        <SearchInput
          className='min-w-0 flex-1'
          value={query}
          onValueChange={(value) => update({q: value})}
          placeholder={t('reports.search_placeholder')}
          aria-label={t('reports.search_label')}
        />
        <label className='flex items-center gap-2 text-sm text-muted max-md:order-last max-md:basis-full'>
          {t('reports.sort')}
          <select className='input h-12 rounded-lg bg-surface-3 md:w-44' value={sortBy} onChange={(event) => update({sort: (event.target.value === 'updated') ? null : event.target.value})}>
            {SORTS.map((sort) => <option key={sort.value} value={sort.value}>{t(sort.label)}</option>)}
          </select>
        </label>
        <FiltersButton open={filtersOpen} onToggle={() => setFiltersOpen((value) => !value)} active={activeFilters} controls='report-filters'/>
      </div>

      <div id='report-filters' hidden={!filtersOpen} className='card mb-4 grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4'>
        <label className='text-sm'>
          <span className='mb-1 block text-subtle'>{t('reports.status')}</span>
          <select className='input' value={(status === null) ? '' : String(status)} onChange={(event) => update({status: event.target.value})}>
            <option value=''>{t('reports.any')}</option>
            {REPORT_STATUSES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
        </label>
      </div>

      <div data-state={listState}>
        {(listState === 'loading') ? (
          <ListSkeleton/>
        ) : (listState === 'error') ? (
          <ErrorPanel title={t('reports.load_error')} message={errorMessage(error)} onRetry={() => refetch()} retrying={isRefetching}/>
        ) : (listState === 'empty') ? (
          <EmptyState
            icon={<MessageSquareWarning className='size-10'/>}
            title={(debouncedQuery) ? t('reports.empty_search') : (status === null) ? t('reports.empty') : t('reports.empty_status', {status: reportStatusInfo(status).label.toLowerCase()})}
          >
            {(debouncedQuery) ? t('reports.empty_search_description') : (!filtered) ? (
              rich('reports.empty_description', {code: (chunk) => <code className='text-fg'>{chunk}</code>, b: (chunk) => <span className='text-fg'>{chunk}</span>})
            ) : null}
          </EmptyState>
        ) : (
          <>
            {(pagination.count > ME_REPORTS_PAGE_SIZE) ? <Pagination {...pagination} className='mt-0 mb-4'/> : null}
            <ul className={cn('dashboard-records transition-opacity', isPlaceholderData && 'opacity-60')}>
              {items.map((report) => <ReportRow key={report.id} report={report} showUpdated={sortBy === 'updated'} onOpen={open}/>)}
            </ul>
            {(pagination.count > ME_REPORTS_PAGE_SIZE) ? <Pagination {...pagination}/> : null}
          </>
        )}
      </div>

      {(openItem) ? (
        <AdminTagModal labelledBy={TITLE_ID} previousId={previousId} nextId={nextId} onNavigate={guard.open} onClose={guard.close} footer={false} stickyClose>
          <ReportDetails key={openItem.id} report={openItem} navigation={{previousId, nextId, onNavigate: guard.open}} onDraftChange={guard.onDraftChange}/>
        </AdminTagModal>
      ) : (openId) ? (
        <LinkedItemModal noun={t('reports.noun')} notFoundMessage={t('reports.not_found')} query={linked} onClose={close}/>
      ) : null}

      {guard.dialog}
    </>
  );
}


// one line per report like the admin list, a click opens it in the modal where the conversation is.
// Plain content only inside (no buttons, links or focusable dates), since the whole row is a button.
// The type and id in the top left with who replied last under them, the status in the top right with the date under it,
// and what they wrote across the bottom.
// `showUpdated`: the date is when it last changed (sorted by that), otherwise when it was sent
function ReportRow({ report, showUpdated, onOpen }: {report: MeReport, showUpdated: boolean, onOpen: (id: string) => void}) {
  const { t, plural } = useI18n();
  const status = reportStatusInfo(report.status);
  const type = reportTypeInfo(report.type);
  const replied = staffReplied(report);
  const updated = reportUpdated(report);
  const edited = showUpdated && updated !== report.created;
  return (
    <li className='group/row relative'>
      <button
        type='button'
        className={cn('grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-4 py-3 text-left first:rounded-t-[inherit] last:rounded-b-[inherit] hover:bg-surface-2 sm:gap-x-4 sm:px-5', report.unread && 'bg-brand/10 hover:bg-brand/15')}
        onClick={() => onOpen(report.id)}
      >
        {/* what it is and its id (a width to start from so rows line up, a longer label in another language grows it) */}
        <span className='col-start-1 row-start-1 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1'>
          {report.unread && <span title={t('reports.unread_title')} className='rounded bg-brand-text px-2 py-0.5 text-xs font-bold text-brand-ink'>{t('overview.unread_update')}</span>}
          <Chip tone={type.tone} className='min-w-16 shrink-0 justify-center'>{type.label}</Chip>
          <span className='min-w-0 truncate font-mono text-sm leading-5 text-white'>#{report.id}</span>
        </span>
        {/* who replied last, under the type. What it's about (ids) is in the modal */}
        <span className='col-start-1 row-start-2 flex min-h-5 min-w-0 items-center'>
          <LastReplyChip report={report} className='min-w-0'/>
        </span>
        {/* what they wrote, across the bottom in a code box like the modal's */}
        <span className='col-span-2 row-start-3 flex min-w-0 items-center gap-2 text-sm text-muted'>
          {(report.replies) ? (
            <span
              className={cn('inline-flex shrink-0 items-center gap-1 text-xs', (replied) ? 'font-medium text-brand-text' : 'text-subtle')}
              title={(replied) ? t('reports.staff_replied_title') : plural('reports.replies', report.replies)}
            >
              <MessagesSquare aria-hidden className='size-3.5'/>
              {report.replies}
            </span>
          ) : null}
          <span className='min-w-0 flex-1 truncate rounded-md border border-line bg-deep px-2.5 py-1 font-mono text-xs text-fg'>{report.content}</span>
        </span>
        {/* the status in the top right, when it was sent under it */}
        <Chip tone={status.tone} className='col-start-2 row-start-1 min-w-20 justify-center justify-self-end'>{status.label}</Chip>
        {/* the day alone on phones: with the time, this column left no room for the id and the reply chip beside it */}
        <span className='col-start-2 row-start-2 justify-self-end text-xs whitespace-nowrap text-subtle sm:hidden'>
          {(edited) ? t('reports.updated', {date: formatDate(updated)}) : formatDate(report.created)}
        </span>
        <span className='col-start-2 row-start-2 hidden justify-self-end text-xs whitespace-nowrap text-subtle sm:inline'>
          {(edited) ? t('reports.updated', {date: formatDateTime(updated)}) : formatDateTime(report.created)}
        </span>
      </button>
    </li>
  );
}


// the admin modal's layout without the staff parts (notes, who reviewed it): the header, what it's about in a strip under
// it, where it was sent, what they wrote and the conversation. `navigation` is the modal's Previous / Next, Reopen goes
// between them once it's closed
function ReportDetails({ report, navigation, onDraftChange }: {
  report: MeReport,
  navigation: {previousId: string | null, nextId: string | null, onNavigate: (id: string) => void},
  // whether there's a reply typed but not sent, see `ReportThread`
  onDraftChange: (unsent: boolean) => void,
}) {
  const { t, rich } = useI18n();
  const toast = useToast();
  // only for server names (where it was sent, and the server a server report is about): an id shows alone when it isn't
  // one of theirs, or the list can't load
  const guilds = useMeGuildsQuery().data;
  const guildName = guilds?.find((guild) => guild.id === report.guild_id)?.name;
  const targetName = (report.type === ReportTypes.SERVER) ? guilds?.find((guild) => guild.id === report.target_id)?.name : undefined;
  const reopen = useReopenMeReportMutation(report.id);
  const status = reportStatusInfo(report.status);
  const type = reportTypeInfo(report.type);
  const closed = report.status !== ReportStatuses.OPEN;
  const isMessageReport = report.type === ReportTypes.MESSAGE;
  const jumpUrl = reportJumpUrl(report);

  return (
    <div>
      <DetailModalHeader
        titleId={TITLE_ID}
        leading={<Chip tone={type.tone} className='min-w-16 shrink-0 justify-center'>{type.label}</Chip>}
        title={<><span className='sr-only'>{t('reports.report_sr')}</span>#{report.id}</>}
        mono
        meta={<ExactDate value={report.created} format={formatDateTime}/>}
        states={(report.last_reply) ? <LastReplyChip report={report}/> : null}
        status={<Chip tone={status.tone} className='min-w-20 justify-center'>{status.label}</Chip>}
      />

      {/* what it's about, bugs aren't about anything. A message report is about one of the bot's replies, so its target is
          whoever used the command */}
      {(report.type !== ReportTypes.BUG) ? (
        <DetailModalStrip className='grid grid-cols-[max-content_minmax(0,1fr)] items-center gap-x-3'>
          <span className='text-xs text-subtle'>{(isMessageReport) ? t('reports.command_by') : t('reports.reported', {target: REPORT_TARGET_LABELS[report.type] ?? t('reports.target')})}</span>
          <div className='flex min-h-8 min-w-0 flex-wrap items-center gap-x-2'>
            {(targetName) ? <span className='min-w-0 truncate text-sm text-fg'>{targetName}</span> : null}
            {(report.target_id) ? <CopyableValue value={report.target_id} truncate={0}/> : <span className='text-sm text-subtle'>{t('reports.not_given')}</span>}
          </div>
        </DetailModalStrip>
      ) : null}

      <div className='px-4 pt-4 pb-5 sm:px-6'>
        {/* side by side once there's room, stacked on phones with one label column (subgrid) so the values line up */}
        <div className='grid grid-cols-[max-content_minmax(0,1fr)] gap-x-4 gap-y-4 sm:grid-cols-2'>
          {/* where the report command was used, or where the reported message is for message reports */}
          <DetailList
            className={DETAIL_LIST_STACKED}
            items={[
              [t('reports.server'), (report.type === ReportTypes.ROOM_CHAT) ? '—' : (report.guild_id) ? (
                <span className='inline-flex max-w-full flex-wrap items-center gap-x-2'>
                  {(guildName) ? <span className='min-w-0 break-words'>{guildName}</span> : null}
                  <CopyableValue value={report.guild_id} truncate={0}/>
                </span>
              ) : <span className='text-subtle'>{t((isMessageReport) ? 'reports.none_in_dms' : 'reports.none_sent_dms')}</span>],
              [t('reports.channel'), (report.channel_id) ? <CopyableValue value={report.channel_id} truncate={0}/> : '—'],
              [t((isMessageReport) ? 'reports.reported_message' : 'reports.message'), (report.message_id) ? (
                <span className='inline-flex flex-wrap items-center gap-x-2'>
                  <CopyableValue value={report.message_id} truncate={0}/>
                  {(jumpUrl) ? (
                    <a href={jumpUrl} target='_blank' rel='noopener noreferrer' className='inline-flex items-center gap-1 text-xs text-code hover:underline'>
                      {t('reports.open_discord')}
                      <ExternalLink aria-hidden className='size-3'/>
                    </a>
                  ) : null}
                </span>
              ) : '—'],
            ]}
          />
          <DetailList
            className={DETAIL_LIST_STACKED}
            items={[
              // phones only, the title's can be cut off there
              [t('reports.report'), <CopyableValue value={report.id} truncate={0}/>, 'sm:hidden'],
              [t('reports.replies'), (report.replies) ? (
                <span>
                  {formatNumber(report.replies)}
                  {(report.last_reply) ? (
                    <span className='text-subtle'>
                      {rich((report.last_reply.author === 'staff') ? 'reports.last_from_staff' : 'reports.last_from_you', {
                        date: () => <ExactDate value={report.last_reply!.created} format={formatDateTime}/>,
                      }, {staff: REPORT_STAFF_NAME})}
                    </span>
                  ) : null}
                </span>
              ) : t('reports.none')],
              [t('reports.reviewed'), (report.reviewed_at) ? <ExactDate value={report.reviewed_at} format={formatDateTime}/> : <span className='text-subtle'>{t('reports.not_yet')}</span>],
            ]}
          />
        </div>

        <div className='mt-4'>
          <div className='mb-1 flex min-h-8 items-center justify-between gap-2'>
            <h3 className='section-label'>{t('reports.report')}</h3>
            <CopyButton value={report.content} label={t('common.copy')}/>
          </div>
          <p className='rounded-md border border-line bg-deep px-3 py-2 font-mono text-sm whitespace-pre-wrap break-words text-fg focus:border-line-strong focus:outline-none' {...selectAllScope}>{report.content}</p>
        </div>

        <div className='mt-4'>
          <div className='mb-1 flex min-h-8 items-center'>
            <h3 className='section-label'>{t('reports.conversation', {staff: REPORT_STAFF_NAME})}</h3>
          </div>
          <ReportConversation report={report} onDraftChange={onDraftChange}/>
        </div>
      </div>

      <AdminModalFooter {...navigation}>
        {(closed) ? (
          <button
            type='button'
            className='btn min-w-0 flex-1 border border-warning/40 bg-warning/15 px-2 text-warning-text hover:bg-warning/25 sm:flex-none sm:px-3'
            disabled={reopen.isPending}
            // not per-call callbacks: stepping to the next report unmounts this one, and they'd never run
            onClick={() => reopen.mutateAsync().then(
              () => toast(translate('reports.reopened', {id: report.id})),
              (error) => toast(errorMessage(error), 'error'),
            )}
          >
            {(reopen.isPending) ? <Spinner className='size-4'/> : <RotateCcw aria-hidden className='hidden size-4 shrink-0 sm:block'/>}
            <span className='truncate'>{t('reports.reopen')}</span>
          </button>
        ) : null}
      </AdminModalFooter>
    </div>
  );
}


// works whatever the status is; replying alone doesn't reopen it, that's the footer's Reopen
function ReportConversation({ report, onDraftChange }: {report: MeReport, onDraftChange: (unsent: boolean) => void}) {
  const { rich } = useI18n();
  const toast = useToast();
  const { user } = useAuth();
  const messages = useMeReportMessagesQuery(report.id);
  const send = usePostMeReportMessageMutation(report.id);
  return (
    <ReportThread
      viewer='reporter'
      reporter={user}
      messages={messages.data?.items}
      loading={messages.isPending}
      error={messages.error}
      onRetry={() => messages.refetch()}
      onSend={(content) => send.mutateAsync(content).catch((error) => {
        toast(errorMessage(error), 'error');
        throw error;
      })}
      sending={send.isPending}
      onDraftChange={onDraftChange}
      notice={(report.status !== ReportStatuses.OPEN) ? (
        rich('reports.closed_notice', {b: (chunk) => <span className='text-fg'>{chunk}</span>}, {status: reportStatusInfo(report.status).label.toLowerCase()})
      ) : undefined}
    />
  );
}


function ListSkeleton() {
  return (
    <ul aria-hidden className='dashboard-records'>
      {Array.from({length: 4}, (_, i) => (
        <li key={i} className='grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-2 px-4 py-3 sm:gap-x-4 sm:px-5'>
          <Skeleton className='h-5 w-32'/>
          <Skeleton className='h-5 w-20 bg-surface-2'/>
          <Skeleton className='h-3 w-40 bg-surface-2'/>
          <Skeleton className='h-3 w-24 bg-surface-2'/>
          <Skeleton className='col-span-2 h-6 bg-surface-2'/>
        </li>
      ))}
    </ul>
  );
}
