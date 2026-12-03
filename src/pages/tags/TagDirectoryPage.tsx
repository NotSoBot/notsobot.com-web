import { Search, TriangleAlert } from 'lucide-react';
import { useCallback, useEffect, useId, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router';

import { stripMarkdown } from '@/components/ui/Markdown';
import { Modal } from '@/components/ui/Modal';
import { PageHero } from '@/components/ui/PageHero';
import { PremiumBadge } from '@/components/ui/PremiumBadge';
import { SearchInput } from '@/components/ui/SearchInput';
import { Spinner } from '@/components/ui/Spinner';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { Routes } from '@/config';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useI18n, type TranslationKey } from '@/i18n';
import {
  TagDirectoryCategories,
  TagDirectorySortByFilters,
  TagDirectoryVerificationStates,
  type TagDirectoryItem,
  type TagDirectorySortBy,
} from '@/lib/api';
import { useTagDirectoryQuery } from '@/lib/api/queries';
import { cn, formatDate } from '@/lib/utils';

import { AssetThumbnail } from './AssetThumbnail';
import { preloadTagDetail, TagDetailModal } from './TagDetailModal';
import { AddTagButton, CategoryBadge, categoryOptionFromParam, NsfwBadge, TAG_DIRECTORY_CATEGORY_OPTIONS, tagDirectoryItemPath, VerificationBadge } from './tagDirectory';


// the windows the recent-uses sorts count over, a card then shows `tags.directory.recent_<period>`
type RecentPeriod = 'week' | 'month' | 'year';

// URL value -> API value; defaults are left out of the URL
const SORT_OPTIONS: Array<{param: string, label: TranslationKey, value: TagDirectorySortBy, period?: RecentPeriod}> = [
  {param: 'uses', label: 'tags.directory.sort.uses', value: TagDirectorySortByFilters.USES},
  {param: 'uses-week', label: 'tags.directory.sort.uses_week', value: TagDirectorySortByFilters.USES_WEEK, period: 'week'},
  {param: 'uses-month', label: 'tags.directory.sort.uses_month', value: TagDirectorySortByFilters.USES_MONTH, period: 'month'},
  {param: 'uses-year', label: 'tags.directory.sort.uses_year', value: TagDirectorySortByFilters.USES_YEAR, period: 'year'},
  {param: 'servers', label: 'tags.directory.sort.servers', value: TagDirectorySortByFilters.SERVERS},
  {param: 'verified', label: 'tags.directory.sort.verified', value: TagDirectorySortByFilters.VERIFIED},
  {param: 'newest', label: 'tags.directory.sort.newest', value: TagDirectorySortByFilters.NEWEST},
  {param: 'oldest', label: 'tags.directory.sort.oldest', value: TagDirectorySortByFilters.OLDEST},
  {param: 'name', label: 'tags.directory.sort.name', value: TagDirectorySortByFilters.NAME},
];

// verified comes first; the rest are deliberately tucked away so people have to go looking for them
const STATUS_OPTIONS: Array<{param: string, label: TranslationKey, value: number | null}> = [
  {param: 'verified', label: 'tags.directory.status.verified', value: TagDirectoryVerificationStates.VERIFIED},
  {param: 'all', label: 'tags.directory.status.all', value: null},
  {param: 'pending', label: 'tags.directory.status.pending', value: TagDirectoryVerificationStates.PENDING_VERIFICATION},
  {param: 'unverified', label: 'tags.directory.status.unverified', value: TagDirectoryVerificationStates.NOT_VERIFIED},
];

const DEFAULT_SORT = 'uses';
const DEFAULT_STATUS = 'verified';

// what "Clear filters" resets. Not the sort: it isn't counted as a filter, so clearing leaves the chosen order alone
const FILTER_PARAMS = ['q', 'category', 'status', 'nsfw'];

function findOption<T extends {param: string}>(options: Array<T>, param: string | null, defaultParam: string): T {
  return options.find((option) => option.param === param) ?? options.find((option) => option.param === defaultParam)!;
}


export function TagDirectoryPage() {
  const { t, plural } = useI18n();
  const searchHintId = useId();
  const [ searchParams, setSearchParams ] = useSearchParams();
  const query = searchParams.get('q') || '';
  // the API does the searching, so don't hit it on every keystroke
  const debouncedQuery = useDebouncedValue(query.trim(), 300);
  const sort = findOption(SORT_OPTIONS, searchParams.get('sort'), DEFAULT_SORT);
  const status = findOption(STATUS_OPTIONS, searchParams.get('status'), DEFAULT_STATUS);
  // no `category` param (or an unknown one) is every category
  const category = categoryOptionFromParam(searchParams.get('category'));
  // NSFW tags are hidden unless asked for
  const showNsfw = searchParams.get('nsfw') === 'show';
  const [ nsfwNoticeOpen, setNsfwNoticeOpen ] = useState(false);
  const isFiltered = !!debouncedQuery || !!category || status.param !== DEFAULT_STATUS || showNsfw;

  const { data, isPending, isError, isPlaceholderData, fetchNextPage, hasNextPage, isFetchingNextPage, isFetchNextPageError, refetch } = useTagDirectoryQuery({
    query: debouncedQuery,
    category: category?.value ?? null,
    sortBy: sort.value,
    verified: status.value,
    nsfw: (showNsfw) ? null : false,
  });

  const items = useMemo(() => data?.pages.flatMap((page) => page.items) ?? [], [data]);
  const count = data?.pages[0]?.count ?? 0;

  // `/tags/directory/:tagId` is a child route, so this page stays mounted (search, loaded pages,
  // scroll position) and the tag opens as a modal on top of it.
  const { tagId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const openedHere = (location.state as {fromDirectory?: boolean} | null)?.fromDirectory === true;

  const openTag = useCallback((id: string) => {
    navigate({pathname: tagDirectoryItemPath(id), search: location.search}, {
      preventScrollReset: true,
      // stepping between tags replaces, so Back still closes the modal in one go
      replace: !!tagId,
      state: {fromDirectory: openedHere || !tagId},
    });
  }, [navigate, location.search, tagId, openedHere]);

  const closeTag = useCallback(() => {
    if (openedHere) {
      navigate(-1);
    } else {
      // arrived on a shared /tags/directory/:id link; there's no directory entry to go back to
      navigate({pathname: Routes.TAG_DIRECTORY, search: location.search}, {replace: true, preventScrollReset: true});
    }
  }, [navigate, openedHere, location.search]);

  const tagIndex = (tagId) ? items.findIndex((item) => item.id === tagId) : -1;

  // What a tag's modal shows isn't part of this page's code (see TagDetailModal.tsx). It's fetched once the list is up
  // and the browser has a moment, so it's there before anyone opens a tag; the cards ask for it too, for whoever is
  // quicker than that. Safari has no `requestIdleCallback`
  const listed = !!items.length;
  useEffect(() => {
    if (!listed) {
      return;
    }
    if (typeof window.requestIdleCallback === 'function') {
      const handle = window.requestIdleCallback(() => preloadTagDetail(), {timeout: 3000});
      return () => window.cancelIdleCallback(handle);
    }
    const timer = window.setTimeout(preloadTagDetail, 1000);
    return () => window.clearTimeout(timer);
  }, [listed]);

  const updateParams = (updates: Record<string, string | null>) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      for (const [key, value] of Object.entries(updates)) {
        if (value) {
          next.set(key, value);
        } else {
          next.delete(key);
        }
      }
      return next;
    }, {replace: true, preventScrollReset: true});
  };

  // defaults stay out of the URL so the plain directory link is the default view
  const setOption = (key: string, defaultParam: string, param: string) => {
    updateParams({[key]: (param === defaultParam) ? null : param});
  };

  const clearFilters = () => {
    updateParams(Object.fromEntries(FILTER_PARAMS.map((key) => [key, null])));
  };

  return (
    <>
      <PageHero
        title={t('page.TAG_DIRECTORY')}
        description={(
          <>
            {t('tags.directory.description')}
            {(data && !isFiltered) ? ` ${plural('tags.directory.available', count)}` : null}
          </>
        )}
      >
        <SearchInput
          size='lg'
          value={query}
          onValueChange={(value) => updateParams({q: value})}
          placeholder={t('tags.directory.search_placeholder')}
          aria-label={t('tags.directory.search_label')}
          aria-describedby={searchHintId}
        />
        {/* what it searches, kept out of the placeholder: phones cut that off mid-word */}
        <p id={searchHintId} className='mt-1.5 hidden text-xs text-subtle sm:block'>{t('tags.directory.search_hint')}</p>

        <CategoryFilter value={category?.param ?? null} onChange={(param) => updateParams({category: param})}/>

        <div className='mt-4 flex flex-wrap items-center gap-x-4 gap-y-2'>
          <label className='flex items-center gap-2 text-sm text-muted'>
            {t('tags.directory.sort_by')}
            <select
              className='input w-auto'
              value={sort.param}
              onChange={(event) => setOption('sort', DEFAULT_SORT, event.target.value)}
            >
              {SORT_OPTIONS.map((option) => <option key={option.param} value={option.param}>{t(option.label)}</option>)}
            </select>
          </label>
          {/* kept low-key on purpose, unreviewed tags shouldn't be one click away */}
          <label className='flex items-center gap-1 text-xs text-subtle sm:ml-auto'>
            {t('tags.directory.showing')}
            <select
              className='input w-auto py-1 pl-2 pr-8 text-xs text-muted'
              value={status.param}
              onChange={(event) => setOption('status', DEFAULT_STATUS, event.target.value)}
            >
              {STATUS_OPTIONS.map((option) => <option key={option.param} value={option.param}>{t(option.label)}</option>)}
            </select>
          </label>
          <label className='flex cursor-pointer items-center gap-1.5 text-xs text-subtle hover:text-muted'>
            <input
              type='checkbox'
              className='size-3.5 cursor-pointer accent-brand'
              checked={showNsfw}
              onChange={(event) => {
                updateParams({nsfw: (event.target.checked) ? 'show' : null});
                if (event.target.checked) {
                  setNsfwNoticeOpen(true);
                }
              }}
            />
            {t('tags.directory.show_nsfw')}
          </label>
        </div>

        {(status.value !== TagDirectoryVerificationStates.VERIFIED) ? (
          <p role='alert' className='mt-4 flex gap-2 rounded-md border border-warning/30 bg-warning/10 px-3 py-2 text-sm text-fg'>
            <TriangleAlert aria-hidden className='mt-0.5 size-4 shrink-0 text-warning-text'/>
            <span>{t('tags.directory.unverified_warning')}</span>
          </p>
        ) : null}

        {(isFiltered && data) ? (
          <div className='mt-3 flex items-center gap-3 text-sm text-muted'>
            <span>{plural('tags.directory.found', count)}</span>
            <button type='button' className='cursor-pointer text-brand-text hover:underline' onClick={clearFilters}>
              {t('commands.clear_filters')}
            </button>
          </div>
        ) : null}
      </PageHero>

      {/* `data-state` is the list's: loading, error (nothing to show), empty or ready */}
      <div className='container-page py-8' data-state={(isPending) ? 'loading' : (isError && !items.length) ? 'error' : (!items.length) ? 'empty' : 'ready'}>
        {(isPending) ? (
          <TagGridSkeleton/>
        ) : (isError && !items.length) ? (
          <div className='card flex flex-col items-center gap-3 p-12 text-center'>
            <p className='text-muted'>{t('tags.directory.load_error')}</p>
            <button type='button' className='btn btn-secondary' onClick={() => refetch()}>{t('common.retry')}</button>
          </div>
        ) : (!items.length) ? (
          <div className='card p-12 text-center'>
            <Search className='mx-auto mb-4 size-16 text-subtle'/>
            <h2 className='mb-2 text-xl text-white'>{t('tags.directory.empty_title')}</h2>
            <p className='text-muted'>{t('tags.directory.empty_description')}</p>
          </div>
        ) : (
          <>
            <ul className={cn('grid gap-4 transition-opacity md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4', isPlaceholderData && 'opacity-60')}>
              {items.map((item) => <TagCard key={item.id} item={item} search={location.search} period={sort.period}/>)}
            </ul>

            {/* a failed page keeps the ones already loaded and says so here, the button retries it. While the old
                results stand in for new filters (`isPlaceholderData`) there's no next page of the new ones to load yet */}
            {(hasNextPage) ? (
              <div className='mt-8 flex flex-col items-center gap-2' data-state={(isFetchingNextPage) ? 'loading' : (isFetchNextPageError) ? 'error' : 'idle'}>
                <button type='button' className='btn btn-secondary' disabled={isFetchingNextPage || isPlaceholderData} onClick={() => fetchNextPage()}>
                  {isFetchingNextPage ? <Spinner className='size-4'/> : null}
                  {t(isFetchingNextPage ? 'common.loading' : (isFetchNextPageError) ? 'common.retry' : 'common.load_more')}
                </button>
                {(isFetchNextPageError && !isFetchingNextPage) ? <p role='alert' className='text-sm text-danger-text'>{t('tags.directory.load_error')}</p> : null}
              </div>
            ) : null}
          </>
        )}

        {(tagId) ? (
          <TagDetailModal
            tagId={tagId}
            initialItem={(tagIndex !== -1) ? items[tagIndex] : undefined}
            previousId={(0 < tagIndex) ? items[tagIndex - 1].id : null}
            nextId={(tagIndex !== -1 && tagIndex + 1 < items.length) ? items[tagIndex + 1].id : null}
            onNavigate={openTag}
            onClose={closeTag}
          />
        ) : null}

        {(nsfwNoticeOpen) ? <NsfwNoticeDialog onClose={() => setNsfwNoticeOpen(false)}/> : null}
      </div>
    </>
  );
}


function TagCard({ item, search, period }: {item: TagDirectoryItem, search: string, period?: RecentPeriod}) {
  const { t, plural } = useI18n();
  const { tag } = item;
  // a video cover plays while a mouse is over the card (touch screens just show its first frame)
  const [ hovered, setHovered ] = useState(false);
  return (
    <li
      data-tag-id={item.id}
      className='group relative flex flex-col rounded-lg border border-line bg-surface transition-colors hover:border-subtle/50'
      onPointerEnter={(event) => {
        preloadTagDetail();
        if (event.pointerType === 'mouse') {
          setHovered(true);
        }
      }}
      onPointerLeave={() => setHovered(false)}
      // about to be opened: a pointer over the card, the keyboard on its link or button, a finger on it
      onFocus={preloadTagDetail}
      onTouchStart={preloadTagDetail}
    >
      <div className='flex flex-1 flex-col p-4'>
        <div className='mb-3 flex items-start gap-3'>
          <AssetThumbnail assets={item.assets} thumbnail={item.thumbnail} nsfw={tag.nsfw} playing={hovered}/>
          <div className='min-w-0 flex-1'>
            <div className='mb-1 flex items-center gap-2'>
              <h2 className='truncate text-lg font-medium text-white transition-colors group-hover:text-brand-text'>
                {/* stretched link: the whole card is clickable without nesting the Add button inside a link */}
                <Link
                  to={{pathname: tagDirectoryItemPath(item.id), search}}
                  state={{fromDirectory: true}}
                  preventScrollReset
                  className='after:absolute after:inset-0 after:rounded-lg'
                >
                  {/* above the stretched link's overlay, or the full name would show as a tooltip all over the card */}
                  <span title={tag.name} className='relative z-10'>{tag.name}</span>
                </Link>
              </h2>
              {(tag.nsfw) ? <NsfwBadge/> : null}
            </div>
            {(item.title) ? <p className='mb-2 text-sm text-muted'>{item.title}</p> : null}
          </div>
          <div className='flex shrink-0 flex-col items-end gap-1.5'>
            <VerificationBadge verified={item.verified} hideUnverified/>
            {(item.category !== TagDirectoryCategories.OTHER) ? <CategoryBadge category={item.category}/> : null}
          </div>
        </div>

        {(item.description) ? <p className='mb-3 line-clamp-2 text-sm text-muted'>{stripMarkdown(item.description)}</p> : null}

        {/* wraps rather than squeezing: with a recent-uses count and the date's label the line can be too long for a narrow card */}
        <div className='mt-auto mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-subtle'>
          <div className='flex items-center gap-3'>
            {(period && item.recent_uses !== undefined) ? <span className='text-fg'>{plural(`tags.directory.recent_${period}`, item.recent_uses)}</span> : null}
            <span>{plural('tags.directory.uses', tag.uses)}</span>
            <span>{plural('tags.directory.servers', item.server_count)}</span>
          </div>
          <span>{t('tags.detail.listed')} {formatDate(item.created)}</span>
        </div>

        <div className='flex items-center justify-between border-t border-line pt-3'>
          <div className='flex min-w-0 items-center gap-2'>
            <UserAvatar user={tag.user} size={32} loading='lazy' className='size-6 rounded-full bg-surface-3'/>
            <span className='truncate text-sm text-muted'>{tag.user.username}</span>
            <PremiumBadge tier={tag.user.premium_tier} variant='mark'/>
          </div>
          <AddTagButton tag={tag} verified={item.verified}/>
        </div>
      </div>
    </li>
  );
}


// "All" plus one pill per category; scrolls sideways on small screens instead of wrapping into a tall block.
// Filled like the inputs around them, the page's header band is the cards' color
function CategoryFilter({ value, onChange }: {value: string | null, onChange: (param: string | null) => void}) {
  const { t } = useI18n();
  const options = [{param: null, label: 'common.all' as const}, ...TAG_DIRECTORY_CATEGORY_OPTIONS];
  return (
    <div role='group' aria-label={t('tags.directory.category')} className='-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0'>
      {options.map((option) => {
        const selected = option.param === value;
        return (
          <button
            key={option.param ?? 'all'}
            type='button'
            aria-pressed={selected}
            onClick={() => onChange(option.param)}
            className={cn(
              'shrink-0 cursor-pointer rounded-full border px-3 py-1 text-sm transition-colors',
              (selected) ? 'border-brand bg-brand font-medium text-brand-ink' : 'border-line bg-deep text-muted hover:border-subtle/50 hover:text-white',
            )}
          >
            {t(option.label)}
          </button>
        );
      })}
    </div>
  );
}


// Discord doesn't allow NSFW tags anymore, so showing them is only for browsing until that changes
function NsfwNoticeDialog({ onClose }: {onClose: () => void}) {
  const { t } = useI18n();
  const titleId = useId();
  return (
    <Modal labelledBy={titleId} onClose={onClose} className='max-w-md'>
      <div className='p-5 sm:p-6'>
        <h2 id={titleId} className='pr-10 text-lg font-semibold text-white'>{t('tags.directory.nsfw_title')}</h2>
        <p className='mt-2 text-sm text-muted'>{t('tags.directory.nsfw_description')}</p>
        <div className='mt-6 flex justify-end'>
          <button type='button' className='btn btn-primary' onClick={onClose}>{t('tags.directory.got_it')}</button>
        </div>
      </div>
    </Modal>
  );
}


function TagGridSkeleton() {
  return (
    <ul className='grid gap-4 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4' aria-hidden>
      {Array.from({length: 9}, (_, i) => (
        <li key={i} className='card h-44 animate-pulse p-4'>
          <div className='h-5 w-32 rounded bg-surface-3'/>
          <div className='mt-3 h-3 w-48 rounded bg-surface-2'/>
        </li>
      ))}
    </ul>
  );
}
