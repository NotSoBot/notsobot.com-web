// Every entitlement: Discord premium subscriptions and the manual grants made from the Users page. Read only,
// premium is changed from the Users page (owners) or on Discord.

import { useState } from 'react';

import { NotSoPremiumNavIcon } from '@/components/ui/PremiumBadge';
import { SearchInput } from '@/components/ui/SearchInput';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useSearchParamState, useStepBackFromEmptyPage } from '@/hooks/useSearchParamState';
import { EntitlementProviders, type AdminEntitlement } from '@/lib/api';
import { ADMIN_PAGE_SIZE, errorMessage, useAdminEntitlementsQuery } from '@/lib/api/dashboardQueries';
import { parseQueryBoolean } from '@/lib/queryBoolean';
import { cn, toDate } from '@/lib/utils';

import { ENTITLEMENT_PROVIDERS, ENTITLEMENT_TIERS, entitlementProviderLabel, entitlementStatus, entitlementTierLabel } from '../premium';
import { DashboardHeader, EmptyState, ErrorPanel, Skeleton } from '../ui';
import { ADMIN_RECORD_CARDS, AdminFilters, adminUserPath, Chip, CopyableValue, ExactDate, FilterButton, FiltersButton, Pagination, UserCell } from './adminUi';


function parseNumber(value: string | null): number | null {
  if (value === null || value === '' || Number.isNaN(Number(value))) {
    return null;
  }
  return Number(value);
}


export function AdminEntitlementsPage() {
  const { searchParams, page, update, setPage } = useSearchParamState();
  const userId = searchParams.get('user_id') || '';
  const provider = searchParams.get('provider') || null;
  const premiumType = parseNumber(searchParams.get('premium_type'));
  const active = parseQueryBoolean(searchParams.get('active'));
  const debouncedUserId = useDebouncedValue(userId.trim(), 300);
  // the api only takes an id here, so anything else isn't sent
  const validUserId = /^\d{1,20}$/.test(debouncedUserId) ? debouncedUserId : '';

  const { data, isPending, isError, error, isPlaceholderData, isFetching, isRefetching, refetch } = useAdminEntitlementsQuery({
    userId: validUserId,
    provider,
    premiumType,
    active,
    page,
  });

  const items = data?.items ?? [];
  const steppingBack = useStepBackFromEmptyPage({page, setPage, data, isPlaceholderData, pageSize: ADMIN_PAGE_SIZE});
  const pagination = {
    page,
    count: data?.count ?? 0,
    pageSize: ADMIN_PAGE_SIZE,
    onChange: setPage,
    fetching: isFetching && isPlaceholderData,
  };
  const [filtersOpen, setFiltersOpen] = useState(false);
  const activeFilters = [provider, premiumType !== null, active !== null].filter(Boolean).length;
  const filtered = !!(validUserId || provider || premiumType !== null || active !== null);
  const filterUser = (id: string) => update({user_id: id});

  return (
    <>
      <DashboardHeader
        title='Entitlements'
        description='Discord subscriptions and premium granted from the Users page.'
      />

      <div className='mb-4 flex gap-2'>
        <SearchInput
          className='min-w-0 flex-1'
          value={userId}
          onValueChange={(value) => update({user_id: value})}
          placeholder='Filter by NotSoBot or Discord user id...'
          aria-label='Filter by user id'
        />
        <FiltersButton open={filtersOpen} onToggle={() => setFiltersOpen(!filtersOpen)} active={activeFilters} controls='entitlement-filters'/>
      </div>
      {(debouncedUserId && !validUserId) ? <p className='mb-4 text-xs text-warning-text'>Enter a user id (numbers only).</p> : null}
      <AdminFilters id='entitlement-filters' open={filtersOpen} className='sm:grid-cols-3'>
        <label className='text-sm'>
          <span className='mb-1 block text-subtle'>Status</span>
          <select
            className='input'
            value={(active === null) ? '' : String(active)}
            onChange={(event) => update({active: event.target.value})}
          >
            <option value=''>Any</option>
            <option value='true'>Active</option>
            <option value='false'>Inactive</option>
          </select>
        </label>
        <label className='text-sm'>
          <span className='mb-1 block text-subtle'>Tier</span>
          <select
            className='input'
            value={(premiumType === null) ? '' : String(premiumType)}
            onChange={(event) => update({premium_type: event.target.value})}
          >
            <option value=''>Any</option>
            {ENTITLEMENT_TIERS.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
        </label>
        <label className='text-sm'>
          <span className='mb-1 block text-subtle'>Source</span>
          <select className='input' value={provider ?? ''} onChange={(event) => update({provider: event.target.value})}>
            <option value=''>Any</option>
            {ENTITLEMENT_PROVIDERS.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
        </label>
      </AdminFilters>

      {(isPending || steppingBack) ? (
        <TableSkeleton/>
      ) : (isError && !items.length) ? (
        <ErrorPanel title='Couldn’t load entitlements' message={errorMessage(error)} onRetry={() => refetch()} retrying={isRefetching}/>
      ) : (!items.length) ? (
        <EmptyState icon={<NotSoPremiumNavIcon className='size-10'/>} title='No entitlements found'>
          {(filtered) ? 'Try different filters.' : null}
        </EmptyState>
      ) : (
        <div className='@container/results'>
          <Pagination {...pagination} className='mt-0 mb-4'/>
          {/* phones: one stacked row per entitlement like the Users and Servers lists, the table is wider than the screen
              and left the source, the dates and the id off it */}
          <ul className={cn(ADMIN_RECORD_CARDS, '@min-[860px]/results:hidden', isPlaceholderData && 'opacity-60')}>
            {items.map((entitlement) => <EntitlementCard key={entitlement.id} entitlement={entitlement} onFilterUser={filterUser}/>)}
          </ul>
          <div className={cn('card hidden overflow-x-auto transition-opacity @min-[860px]/results:block', isPlaceholderData && 'opacity-60')}>
            <table className='w-full min-w-[860px] text-left text-sm'>
              <thead className='dashboard-table-head'>
                <tr>
                  <th scope='col' className='px-4 py-2.5 font-medium'>User</th>
                  <th scope='col' className='px-4 py-2.5 font-medium'>Tier</th>
                  <th scope='col' className='px-4 py-2.5 font-medium'>Source</th>
                  <th scope='col' className='px-4 py-2.5 font-medium'>Starts</th>
                  <th scope='col' className='px-4 py-2.5 font-medium'>Ends</th>
                  <th scope='col' className='px-4 py-2.5 font-medium'>ID</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-line'>
                {items.map((entitlement) => {
                  const status = entitlementStatus(entitlement);
                  const started = entitlement.starts_at ?? entitlement.created_at;
                  return (
                    <tr key={entitlement.id} className='align-middle hover:bg-surface-2'>
                      <td className='px-4 py-3'>
                        <EntitlementOwner entitlement={entitlement} onFilterUser={filterUser}/>
                      </td>
                      <td className='px-4 py-3'>
                        <div className='font-medium whitespace-nowrap text-white'>{entitlementTierLabel(entitlement)}</div>
                        {(entitlement.premium_type === null) ? <div className='font-mono text-xs text-subtle' title='SKU'>{entitlement.sku_id}</div> : null}
                        <div className='mt-1'><Chip tone={status.tone}>{status.label}</Chip></div>
                      </td>
                      <td className='px-4 py-3'>
                        <Chip tone={(entitlement.provider === EntitlementProviders.MANUAL) ? 'brand' : 'neutral'}>
                          {entitlementProviderLabel(entitlement.provider)}
                        </Chip>
                        {(entitlement.granted_by) ? (
                          <div className='mt-1 text-xs text-subtle'>
                            by <CopyableValue value={entitlement.granted_by} truncate={0}/>
                          </div>
                        ) : (entitlement.external_id) ? (
                          <div className='mt-1' title='Discord entitlement ID'>
                            <CopyableValue value={entitlement.external_id} truncate={0}/>
                          </div>
                        ) : null}
                      </td>
                      <td className='px-4 py-3 whitespace-nowrap text-muted'>
                        {(started !== null) ? <ExactDate value={started}/> : '—'}
                      </td>
                      <td className='px-4 py-3 whitespace-nowrap text-muted'>
                        {(entitlement.ends_at !== null) ? <ExactDate value={entitlement.ends_at}/> : 'Never'}
                      </td>
                      <td className='px-4 py-3'>
                        <CopyableValue value={entitlement.id} truncate={0}/>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Pagination {...pagination}/>
        </div>
      )}
    </>
  );
}


type EntitlementProps = {
  entitlement: AdminEntitlement,
  onFilterUser: (userId: string) => void,
};

// whose it is: the user, or the server's id for one that only has a server
function EntitlementOwner({ entitlement, onFilterUser }: EntitlementProps) {
  const { user } = entitlement;
  if (user) {
    return (
      // the name opens the user, the funnel narrows the list to them (like Voices and Reports)
      <div className='flex min-w-0 items-center gap-1'>
        <div className='min-w-0'><UserCell user={user} to={adminUserPath(user.id)}/></div>
        <FilterButton label='Show only this user’s entitlements' onClick={() => onFilterUser(user.id)}/>
      </div>
    );
  }
  if (entitlement.community_id) {
    return (
      <div className='text-xs text-muted'>
        Server
        <CopyableValue value={entitlement.community_id} truncate={0} className='mt-0.5'/>
      </div>
    );
  }
  return <UserCell user={null}/>;
}


// The same entitlement below sm, stacked: whose it is, the tier and its state, where it came from, then its dates and id
function EntitlementCard({ entitlement, onFilterUser }: EntitlementProps) {
  const status = entitlementStatus(entitlement);
  const started = entitlement.starts_at ?? entitlement.created_at;
  // there's no column heading here, so the dates say which they are, in the tense they're in
  const now = Date.now();
  const isStarted = started !== null && toDate(started).getTime() <= now;
  const isEnded = entitlement.ends_at !== null && toDate(entitlement.ends_at).getTime() < now;
  return (
    <li className='px-4 py-3 text-sm'>
      <EntitlementOwner entitlement={entitlement} onFilterUser={onFilterUser}/>
      <div className='mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1'>
        <span className='font-medium text-white'>{entitlementTierLabel(entitlement)}</span>
        <Chip tone={status.tone}>{status.label}</Chip>
        {(entitlement.premium_type === null) ? <span className='font-mono text-xs text-subtle' title='SKU'>{entitlement.sku_id}</span> : null}
      </div>
      <div className='mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-subtle'>
        <Chip tone={(entitlement.provider === EntitlementProviders.MANUAL) ? 'brand' : 'neutral'}>
          {entitlementProviderLabel(entitlement.provider)}
        </Chip>
        {(entitlement.granted_by) ? (
          <span className='inline-flex min-w-0 items-center gap-1'>
            by <CopyableValue value={entitlement.granted_by} truncate={0}/>
          </span>
        ) : (entitlement.external_id) ? (
          <span className='inline-flex min-w-0' title='Discord entitlement ID'>
            <CopyableValue value={entitlement.external_id} truncate={0}/>
          </span>
        ) : null}
      </div>
      <div className='mt-2 text-xs text-subtle'>
        {(started !== null) ? <>{(isStarted) ? 'Started' : 'Starts'} <ExactDate value={started}/> • </> : null}
        {(entitlement.ends_at !== null) ? <>{(isEnded) ? 'Ended' : 'Ends'} <ExactDate value={entitlement.ends_at}/></> : 'Never ends'}
      </div>
      <CopyableValue value={entitlement.id} truncate={0} className='mt-1 max-w-full'/>
    </li>
  );
}


function TableSkeleton() {
  return (
    <div aria-hidden className='dashboard-records'>
      {Array.from({length: 6}, (_, i) => (
        <div key={i} className='flex items-center gap-3 px-4 py-3'>
          <Skeleton className='size-8 rounded-full'/>
          <div className='flex-1'>
            <Skeleton className='h-4 w-36'/>
            <Skeleton className='mt-1.5 h-3 w-24 bg-surface-2'/>
          </div>
          <Skeleton className='h-4 w-24 bg-surface-2'/>
          <Skeleton className='h-4 w-28 bg-surface-2'/>
          <Skeleton className='h-4 w-28 bg-surface-2'/>
        </div>
      ))}
    </div>
  );
}
