import { ArrowUpRight, Gamepad2 } from 'lucide-react';
import { memo, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Link, NavigationType, useLocation, useNavigationType, useSearchParams } from 'react-router';

import { FiltersButton } from '@/components/ui/FiltersButton';
import { Markdown } from '@/components/ui/Markdown';
import { PageHero } from '@/components/ui/PageHero';
import { SearchInput } from '@/components/ui/SearchInput';
import { Segmented } from '@/components/ui/Segmented';
import { Routes } from '@/config';
import { CHANGELOG, type ChangeKind, type ChangelogDay } from '@/content/changelog';
import { DEFAULT_LANGUAGE, languagePath, useI18n, type TranslationKey } from '@/i18n';
import { cn, decodeHash, displayLocale } from '@/lib/utils';
import { SiteIds, siteOrigin } from '@/sites';


type KindFilter = ChangeKind | 'all';

const KIND_ORDER: Array<ChangeKind> = ['new', 'improved', 'fixed', 'removed'];

const FILTER_OPTIONS: Array<{value: KindFilter, label: TranslationKey}> = [
  {value: 'all', label: 'common.all'},
  ...KIND_ORDER.map((kind) => ({value: kind, label: `changelog.kind.${kind}` as const})),
];

const KIND_CLASSES: Record<ChangeKind, string> = {
  new: 'bg-brand/15 text-brand-text',
  improved: 'bg-success/15 text-success-text',
  fixed: 'bg-warning/15 text-warning-text',
  removed: 'bg-danger/15 text-danger-text',
};

// the dates are calendar days, so format them in UTC to keep them from shifting a day in western timezones
function dayFormats(locale: string) {
  return {
    day: new Intl.DateTimeFormat(locale, {month: 'short', day: 'numeric', timeZone: 'UTC'}),
    weekday: new Intl.DateTimeFormat(locale, {weekday: 'long', timeZone: 'UTC'}),
    year: new Intl.DateTimeFormat(locale, {year: 'numeric', timeZone: 'UTC'}),
    fullDay: new Intl.DateTimeFormat(locale, {month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'}),
  };
}

function parseDay(date: string): Date {
  return new Date(`${date}T00:00:00Z`);
}

// `?kind=` and `?until=`, anything that isn't one of the choices is the default
function kindFromParam(value: string | null): KindFilter {
  return KIND_ORDER.find((kind) => kind === value) ?? 'all';
}

function untilFromParam(value: string | null): string {
  return (value && CHANGELOG.some((day) => day.date === value)) ? value : '';
}


export function ChangelogPage() {
  const { t, plural, rich, language } = useI18n();
  // English keeps its US dates (Oct 17), other languages use their own
  const formats = useMemo(() => dayFormats((language === DEFAULT_LANGUAGE) ? 'en-US' : displayLocale()), [language]);
  const location = useLocation();
  // the search and filters are in the url (`?q=`, `?kind=`, `?until=`) like the docs' search, so a reload or a shared
  // link keeps them. They're state as well: the router changes the url in a transition, and an input driven by one
  // drops keystrokes on a page this long
  const [ searchParams, setSearchParams ] = useSearchParams();
  const urlFilter = kindFromParam(searchParams.get('kind'));
  const urlUntil = untilFromParam(searchParams.get('until'));
  const urlQuery = searchParams.get('q') || '';
  const [ filter, setFilterValue ] = useState<KindFilter>(urlFilter);
  // only show that day and older ones, '' shows every day
  const [ until, setUntilValue ] = useState(urlUntil);
  const [ query, setQueryText ] = useState(urlQuery);
  const setParam = (name: string, value: string) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      if (value) {
        next.set(name, value);
      } else {
        next.delete(name);
      }
      return next;
    }, {replace: true, preventScrollReset: true});
  };
  const setFilter = (value: KindFilter) => {
    setFilterValue(value);
    setParam('kind', (value === 'all') ? '' : value);
  };
  const setUntil = (value: string) => {
    setUntilValue(value);
    setParam('until', value);
  };
  const setQuery = (value: string) => {
    setQueryText(value);
    setParam('q', value);
  };
  // those replace the entry, so any other kind of navigation (a link to the changelog, back/forward) is the url
  // changing under them
  const navigationType = useNavigationType();
  useEffect(() => {
    if (navigationType !== NavigationType.Replace) {
      setFilterValue(urlFilter);
      setUntilValue(urlUntil);
      setQueryText(urlQuery);
    }
  }, [location.key, navigationType, urlFilter, urlUntil, urlQuery]);
  const [ filtersOpen, setFiltersOpen ] = useState(false);
  // the list follows the input a moment later, so typing isn't held up by filtering and rendering every day
  const shownQuery = useDeferredValue(query).trim();
  const needle = shownQuery.toLowerCase();

  // within a day, new things first, then improvements, fixes and removals
  const days = useMemo(() => {
    // YYYY-MM-DD compares in date order as a string
    return CHANGELOG.filter((day) => !until || day.date <= until).map((day) => {
      // a search matching the day's title keeps all of that day's changes
      const titleMatches = !needle || day.title.toLowerCase().includes(needle);
      return {
        ...day,
        items: day.items
          .filter((item) => filter === 'all' || item.kind === filter)
          .filter((item) => titleMatches || item.text.toLowerCase().includes(needle))
          .sort((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind)),
      };
    }).filter((day) => day.items.length);
  }, [filter, until, needle]);

  const matchCount = days.reduce((count, day) => count + day.items.length, 0);
  const activeFilters = Number(filter !== 'all') + Number(!!until);
  const gamesChangelogUrl = `${siteOrigin(SiteIds.GAMES)}${languagePath(language, '/changelog')}`;

  // `/changelog#2026-10-17` jumps to that day
  useEffect(() => {
    const id = decodeHash(location.hash);
    if (id) {
      document.getElementById(id)?.scrollIntoView({block: 'start'});
    }
  }, [location.hash]);

  return (
    <>
      <PageHero
        title={t('page.CHANGELOG')}
        description={(
          <>
            {t('changelog.description')}
            {(language === DEFAULT_LANGUAGE) ? null : <> {t('changelog.english_only')}</>}
          </>
        )}
        descriptionClassName='mb-3 sm:mb-6'
        aside={(
          <nav
            aria-label={t('changelog.switch_label')}
            className='mb-5 inline-flex shrink-0 items-center gap-1 self-start rounded-lg border border-line bg-deep p-1 sm:mb-6 sm:self-end'
          >
            <span
              aria-current='page'
              className='inline-flex items-center gap-1.5 rounded-md bg-surface-3 px-3 py-1.5 text-sm font-medium whitespace-nowrap text-white shadow-sm'
            >
              NotSoBot
            </span>
            <a
              href={gamesChangelogUrl}
              className='inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap text-muted transition-colors hover:bg-surface-2 hover:text-white'
            >
              <Gamepad2 aria-hidden className='size-3.5 text-brand-text'/>
              <span>NotSoGames</span>
              <ArrowUpRight aria-hidden className='size-3.5'/>
            </a>
          </nav>
        )}
      >
        <div className='flex max-w-2xl gap-2'>
          <SearchInput
            className='min-w-0 flex-1'
            value={query}
            onValueChange={setQuery}
            placeholder={t('changelog.search_placeholder')}
            aria-label={t('changelog.search_label')}
          />
          <FiltersButton open={filtersOpen} onToggle={() => setFiltersOpen((value) => !value)} active={activeFilters} controls='changelog-filters'/>
        </div>
        <div id='changelog-filters' hidden={!filtersOpen} className='mt-3 max-w-2xl rounded-lg border border-line bg-deep/60 p-4'>
          <div className='flex flex-wrap items-center gap-3'>
            <div className='-mx-4 max-w-[calc(100%+2rem)] overflow-x-auto px-4 sm:mx-0 sm:max-w-full sm:px-0'>
              <div className='w-max'>
                <Segmented label={t('changelog.show_changes')} value={filter} options={FILTER_OPTIONS.map((option) => ({value: option.value, label: t(option.label)}))} onChange={(value) => setFilter(value as KindFilter)}/>
              </div>
            </div>
            <label className='flex items-center gap-2 text-sm text-muted'>
              {t('changelog.up_to')}
              <select value={until} onChange={(event) => setUntil(event.target.value)} className='input w-auto py-2.5'>
                <option value=''>{t('changelog.all_dates')}</option>
                {CHANGELOG.map((day) => (
                  <option key={day.date} value={day.date}>{formats.fullDay.format(parseDay(day.date))}</option>
                ))}
              </select>
            </label>
          </div>
        </div>
        {(needle) ? (
          <p className='mt-3 text-sm text-muted' aria-live='polite'>
            {plural('changelog.results', matchCount, {query: shownQuery})}
          </p>
        ) : null}
      </PageHero>

      <div className='container-page py-10'>
        <ol className='space-y-10'>
          {days.map((day) => <DayEntry key={day.date} day={day} formats={formats}/>)}
        </ol>

        {(!days.length) ? (
          <div className='card p-10 text-center'>
            <p className='mb-1 text-lg text-white'>{t('changelog.empty_title')}</p>
            <p className='text-muted'>{t('changelog.empty_description')}</p>
          </div>
        ) : null}

        <aside className='mt-12 flex flex-col items-start justify-between gap-4 rounded-lg border border-brand/30 bg-brand/5 p-6 sm:flex-row sm:items-center'>
          <div>
            <h2 className='mb-1 text-lg font-semibold text-white'>{t('changelog.idea_title')}</h2>
            <p className='text-sm text-muted'>{rich('changelog.idea_description', {code: (chunk) => <code className='rounded bg-deep px-1.5 py-0.5 font-mono text-[0.85em] text-code'>{chunk}</code>})}</p>
          </div>
          <div className='flex flex-wrap gap-2'>
            <a href={Routes.SUPPORT} className='btn btn-discord'>{t('faq.join_support')}</a>
            <Link to={Routes.COMMANDS} className='btn btn-secondary'>{t('faq.browse_commands')}</Link>
            <a href={gamesChangelogUrl} className='btn btn-secondary'>
              <span>{t('changelog.other_site_cta')}</span>
              <ArrowUpRight aria-hidden className='size-3.5'/>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}


// One day's changes. `days` is rebuilt for every search and filter, but most days come out of it with the same changes
// they had, and those skip rendering (and parsing their Markdown again): the comparison goes by what the day shows
const DayEntry = memo(function DayEntry({ day, formats }: {day: ChangelogDay, formats: ReturnType<typeof dayFormats>}) {
  const { t, plural } = useI18n();
  const date = parseDay(day.date);
  const counts = KIND_ORDER.map((kind) => ({
    kind,
    count: day.items.reduce((sum, item) => sum + Number(item.kind === kind), 0),
  })).filter((entry) => entry.count > 0);

  return (
    <li id={day.date} className='grid scroll-mt-24 grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-[172px_minmax(0,1fr)] md:gap-8'>
      <div className='md:sticky md:top-24 md:self-start md:pt-5'>
        <a href={`#${day.date}`} className='group inline-flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 md:flex-col md:gap-0.5'>
          <time dateTime={day.date} className='text-lg font-semibold text-white tabular-nums transition-colors group-hover:text-brand-text'>{formats.day.format(date)}</time>
          <span className='text-sm text-muted tabular-nums'>{formats.weekday.format(date)}, {formats.year.format(date)}</span>
          <span className='text-xs text-subtle tabular-nums md:mt-1'>{plural('changelog.day_changes', day.items.length)}</span>
        </a>
      </div>
      <article className='rounded-xl border border-line-strong/80 bg-surface p-5 sm:p-6'>
        <header className='mb-5 border-b border-line pb-4'>
          <h2 className='text-xl leading-snug font-semibold text-white'>{day.title}</h2>
          <div className='mt-2.5 flex flex-wrap items-center gap-2'>
            {counts.map(({ kind, count }) => (
              <span
                key={kind}
                className={cn('inline-flex items-center rounded px-2 py-0.5 text-xs font-semibold tabular-nums', KIND_CLASSES[kind])}
              >
                {count} {t(`changelog.kind.${kind}`)}
              </span>
            ))}
          </div>
        </header>
        <ul className='space-y-3.5'>
          {day.items.map((item, i) => (
            <li key={i} className='flex flex-col gap-1.5 sm:flex-row sm:gap-3'>
              <span className={cn('h-fit w-fit shrink-0 rounded px-2 py-0.5 text-xs font-semibold sm:mt-0.5 sm:w-20 sm:text-center', KIND_CLASSES[item.kind])}>
                {t(`changelog.kind.${item.kind}`)}
              </span>
              <Markdown text={item.text} className='leading-relaxed text-fg'/>
            </li>
          ))}
        </ul>
      </article>
    </li>
  );
}, (previous, next) => {
  return previous.formats === next.formats
    && previous.day.date === next.day.date
    && previous.day.title === next.day.title
    && previous.day.items.length === next.day.items.length
    && previous.day.items.every((item, index) => item === next.day.items[index]);
});
