import { Ban, ChevronRight, Users } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';

import { SearchInput } from '@/components/ui/SearchInput';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { Routes } from '@/config';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useSearchParamState, useStepBackFromEmptyPage } from '@/hooks/useSearchParamState';
import type { AdminUserEntry, AdminUsersSortBy } from '@/lib/api';
import { ADMIN_PAGE_SIZE, errorMessage, useAdminUsersQuery } from '@/lib/api/dashboardQueries';
import { userDisplayTag } from '@/lib/discord';
import { queryFlag } from '@/lib/queryBoolean';
import { cn, formatDateTime } from '@/lib/utils';

import { DashboardHeader, EmptyState, ErrorPanel, Skeleton } from '../ui';
import { AdminFilters, adminUserPath, BLOCKED_FILTERS, Chip, FiltersButton, DirectoryCounts, DirectoryList, FLAGGED_WITHIN, Pagination } from './adminUi';
import { useOpenListItem } from './AdminTagModal';
import { AdminUserModal, userChips } from './AdminUserModal';


const SORTS: Array<{value: AdminUsersSortBy, label: string}> = [
  {value: 'flags', label: 'Most flagged'},
  {value: 'confirmed', label: 'Most confirmed'},
  {value: 'pending', label: 'Most pending'},
  {value: 'reported', label: 'Most reported'},
  {value: 'last_flagged', label: 'Last flagged'},
  {value: 'blocked', label: 'Recently blocked'},
  {value: 'newest', label: 'Newest'},
  {value: 'oldest', label: 'Oldest'},
  {value: 'username', label: 'Username'},
];


export function AdminUsersPage() {
  const { searchParams, page, update, setPage } = useSearchParamState();
  const sortBy = SORTS.find((sort) => sort.value === searchParams.get('sort'))?.value ?? 'flags';
  const onlyFlagged = queryFlag(searchParams.get('flagged'));
  const flaggedWithin = FLAGGED_WITHIN.find((item) => item.value === searchParams.get('within')) ?? FLAGGED_WITHIN[0];
  const blocked = BLOCKED_FILTERS.find((item) => item.value === searchParams.get('blocked')) ?? BLOCKED_FILTERS[0];
  const query = searchParams.get('q') || '';
  const debouncedQuery = useDebouncedValue(query.trim(), 300);
  const [ filtersOpen, setFiltersOpen ] = useState(false);
  // the ones in the collapsible panel set to something other than their default
  const activeFilters = [ flaggedWithin.hours, onlyFlagged, blocked.blocked !== null, sortBy !== 'flags' ].filter(Boolean).length;

  const { data, isPending, isError, error, isPlaceholderData, isFetching, isRefetching, refetch } = useAdminUsersQuery({
    query: debouncedQuery,
    sortBy,
    onlyFlagged,
    flaggedWithin: flaggedWithin.hours,
    blocked: blocked.blocked,
    page,
  });
  const items = data?.items ?? [];
  // `/dashboard/admin/users/<id>` opens the user over the list, ← / → step through this page's users
  const { openId, openItem: listedItem, previousId, nextId, open, close } = useOpenListItem(items, (entry) => entry.user.id, Routes.DASHBOARD_ADMIN_USERS);
  // one that left the page (blocked under "Not blocked") is fetched by id like a link, `listedItem` is then only the
  // last copy seen, shown until that arrives
  const inList = items.some((entry) => entry.user.id === openId);
  const steppingBack = useStepBackFromEmptyPage({page, setPage, data, isPlaceholderData, pageSize: ADMIN_PAGE_SIZE});
  const pagination = {
    page,
    count: data?.count ?? 0,
    pageSize: ADMIN_PAGE_SIZE,
    onChange: setPage,
    fetching: isFetching && isPlaceholderData,
  };

  return (
    <>
      <DashboardHeader title='Users' description='Look up a user’s content flags and moderation history.'/>

      <div className='mb-4 flex gap-2'>
        <SearchInput
          className='min-w-0 flex-1'
          value={query}
          onValueChange={(value) => update({q: value})}
          placeholder='Search by username, NotSoBot id, or Discord id...'
          aria-label='Search users'
        />
        <FiltersButton open={filtersOpen} onToggle={() => setFiltersOpen((value) => !value)} active={activeFilters} controls='admin-user-filters'/>
      </div>

      {/* hidden until asked for, like the content flags page's: one labelled select each */}
      <AdminFilters id='admin-user-filters' open={filtersOpen}>
        <label className='text-sm'>
          <span className='mb-1 block text-subtle'>Last flagged</span>
          <select className='input' value={flaggedWithin.value} onChange={(event) => update({within: (event.target.value === 'any') ? null : event.target.value})}>
            {FLAGGED_WITHIN.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
        </label>
        <label className='text-sm'>
          <span className='mb-1 block text-subtle'>Content flags</span>
          <select className='input' value={(onlyFlagged) ? 'true' : ''} onChange={(event) => update({flagged: event.target.value || null})}>
            <option value=''>Anyone</option>
            <option value='true'>Only flagged users</option>
          </select>
        </label>
        <label className='text-sm'>
          <span className='mb-1 block text-subtle'>Blocked</span>
          <select className='input' value={blocked.value} onChange={(event) => update({blocked: (event.target.value === 'any') ? null : event.target.value})}>
            {BLOCKED_FILTERS.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
        </label>
        <label className='text-sm'>
          <span className='mb-1 block text-subtle'>Sort</span>
          <select className='input' value={sortBy} onChange={(event) => update({sort: (event.target.value === 'flags') ? null : event.target.value})}>
            {SORTS.map((sort) => <option key={sort.value} value={sort.value}>{sort.label}</option>)}
          </select>
        </label>
      </AdminFilters>

      {(isPending || steppingBack) ? (
        <TableSkeleton/>
      ) : (isError && !items.length) ? (
        <ErrorPanel title='Couldn’t load users' message={errorMessage(error)} onRetry={() => refetch()} retrying={isRefetching}/>
      ) : (!items.length) ? (
        <EmptyState icon={<Users className='size-10'/>} title='No users found'>
          {(debouncedQuery || onlyFlagged || flaggedWithin.hours || blocked.blocked !== null) ? 'Try a different search or filter.' : null}
        </EmptyState>
      ) : (
        <>
          <Pagination {...pagination} className='mt-0 mb-4'/>
          <DirectoryList title='User' columns={COUNTS} refreshing={isPlaceholderData}>
            {items.map((entry) => <UserRow key={entry.user.id} entry={entry} onOpen={open}/>)}
          </DirectoryList>
          <Pagination {...pagination}/>
        </>
      )}

      {/* a linked user that isn't on this page is fetched by id */}
      {(openId) ? (
        <AdminUserModal
          userId={openId}
          entry={(inList) ? listedItem : null}
          fallback={listedItem}
          navigation={{previousId, nextId, onNavigate: open}}
          onClose={close}
        />
      ) : null}
    </>
  );
}



// One line per user, like the server rows: who they are, their roles and whether they're blocked, then a few counts to
// spot busy or troublesome users without opening each one (under the name on phones).
function UserRow({ entry, onOpen }: {entry: AdminUserEntry, onOpen: (userId: string) => void}) {
  const { user } = entry;
  return (
    <li>
      <Link
        to={adminUserPath(user.id)}
        onClick={(event) => {
          // a plain click opens it over the list (keeping the filters), new tabs and copied links still get the url
          if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
            event.preventDefault();
            onOpen(user.id);
          }
        }}
        className={cn(
          'grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-4 py-3 hover:bg-surface-2 @2xl:flex @2xl:px-5',
          user.blocked && 'bg-danger/[0.07]',
        )}
      >
        <UserAvatar user={user} size={80} className='size-10 shrink-0 rounded-full bg-surface-3'/>
        <div className='min-w-0 flex-1'>
          <div className='truncate font-semibold text-white' title={userDisplayTag(user)}>{userDisplayTag(user)}</div>
          <div className='truncate font-mono text-xs text-subtle'>
            {user.id}
            {(user.discord_id && user.discord_id !== user.id) ? ` • Discord ${user.discord_id}` : ''}
            {(user.telegram_id) ? ` • TG ${user.telegram_id}` : ''}
          </div>
        </div>
        <div className='col-span-full row-start-2 flex min-w-0 flex-wrap gap-1.5 empty:hidden @2xl:max-w-36 @2xl:justify-end'>
          {(user.blocked) ? (
            <Chip tone='danger' title={[user.blocked_reason || 'No reason given', (user.blocked_until) ? `Until ${formatDateTime(user.blocked_until)}` : null].filter(Boolean).join('\n')}>
              <Ban aria-hidden className='mr-1 size-3'/>
              Blocked
            </Chip>
          ) : null}
          {userChips(user)}
        </div>
        <UserCounts entry={entry}/>
        <ChevronRight aria-hidden className='col-start-3 row-start-1 size-4 shrink-0 text-subtle'/>
      </Link>
    </li>
  );
}


// a user row's counts, like the server rows': commands they've run, the scanner's hard flags, the flags still waiting on
// staff, and reports about them
const COUNTS = [
  {label: 'Commands', hint: 'commands run', value: (entry: AdminUserEntry) => entry.commands},
  {label: 'Flagged', hint: 'hard flags', value: (entry: AdminUserEntry) => entry.content_flags.flagged},
  {label: 'To review', hint: 'flags awaiting review', value: (entry: AdminUserEntry) => entry.content_flags.pending, attention: true},
  {label: 'Reports', hint: 'reports about this user', value: (entry: AdminUserEntry) => entry.reports},
];

function UserCounts({ entry }: {entry: AdminUserEntry}) {
  return <DirectoryCounts items={COUNTS.map((column) => ({...column, value: column.value(entry)}))}/>;
}


function TableSkeleton() {
  return (
    <div aria-hidden className='dashboard-records'>
      {Array.from({length: 8}, (_, i) => (
        <div key={i} className='flex items-center gap-3 px-4 py-3'>
          <Skeleton className='size-8 rounded-full'/>
          <div className='flex-1'>
            <Skeleton className='h-4 w-32'/>
            <Skeleton className='mt-1.5 h-3 w-40 bg-surface-2'/>
          </div>
          <Skeleton className='hidden h-4 w-48 bg-surface-2 sm:block'/>
          <Skeleton className='h-3 w-24 bg-surface-2'/>
        </div>
      ))}
    </div>
  );
}
