import { ChevronsUpDown, Check, LayoutGrid, Search } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation, useNavigate } from 'react-router';

import { PlatformMarkStack } from '@/components/ui/PlatformMark';
import { communityPlatforms } from '@/components/ui/CommunityIcon';
import { Routes } from '@/config';
import { useI18n } from '@/i18n';
import type { UserGuild, UserGuildSummary } from '@/lib/api';
import { useMeGuildsQuery, useMeSettingsQuery } from '@/lib/api/dashboardQueries';
import { cn } from '@/lib/utils';

import { GuildIcon } from './GuildIcon';
import { dashboardServerPath, switchTargetTab, tabFromPathname } from './guildMeta';


// more than this and the list gets a search field
const SEARCH_FROM = 8;


// The open community, and the way to another one without going back to the list: its own name and role on the button, the
// listbox of every community under it (the pinned ones first). Choosing one keeps you on the page you're on when the other has
// it too (Music needs a Discord server), its Home when not.
export function CommunitySwitcher({ guild }: {guild: Pick<UserGuild, 'id' | 'name' | 'icon' | 'icon_url' | 'discord_guild_id' | 'platforms' | 'owner' | 'editable'>}) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const communities = useMeGuildsQuery();
  const settings = useMeSettingsQuery();
  const [ open, setOpen ] = useState(false);
  const [ query, setQuery ] = useState('');
  const [ rect, setRect ] = useState<DOMRect | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const pinned = settings.data?.dashboard_pinned_communities ?? settings.data?.dashboard_pinned_guilds ?? [];
  const ordered = useMemo(() => {
    const all = (communities.data ?? []).slice().sort((a, b) => a.name.localeCompare(b.name));
    const pins = pinned.map((id) => all.find((item) => item.id === id)).filter((item): item is UserGuildSummary => !!item);
    return [...pins, ...all.filter((item) => !pinned.includes(item.id))];
  }, [communities.data, pinned]);
  const shown = useMemo(() => {
    const search = query.trim().toLowerCase();
    return (search) ? ordered.filter((item) => item.name.toLowerCase().includes(search) || item.id === search) : ordered;
  }, [ordered, query]);

  const close = (returnFocus: boolean) => {
    setOpen(false);
    setQuery('');
    if (returnFocus) {
      buttonRef.current?.focus();
    }
  };

  // not `useDismiss`: the list is in a portal, so it isn't inside the element that hook watches
  useEffect(() => {
    if (!open) {
      return;
    }
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!popoverRef.current?.contains(target) && !buttonRef.current?.contains(target)) {
        close(false);
      }
    };
    const onViewport = () => close(false);
    const onScroll = (event: Event) => {
      if (popoverRef.current?.contains(event.target as Node)) {
        return;
      }
      close(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', onViewport);
    window.addEventListener('scroll', onScroll, {capture: true, passive: true});
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onViewport);
      window.removeEventListener('scroll', onScroll, {capture: true});
    };
  }, [open]);

  // focus goes to the open community's option (or the search field) when the list opens
  useEffect(() => {
    if (!open) {
      return;
    }
    const root = popoverRef.current;
    const target = root?.querySelector<HTMLElement>('[role="option"][aria-selected="true"]') ?? root?.querySelector<HTMLElement>('input, [role="option"], a[href]');
    target?.focus();
  }, [open]);

  const toggle = () => {
    if (open) {
      close(true);
      return;
    }
    setRect(buttonRef.current?.getBoundingClientRect() ?? null);
    setOpen(true);
  };

  const choose = (target: UserGuildSummary) => {
    close(false);
    if (target.id !== guild.id) {
      const tab = switchTargetTab(tabFromPathname(pathname, guild.id), communityPlatforms(target));
      navigate(dashboardServerPath(target.id, tab));
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      close(true);
      return;
    }
    if (event.key === 'Tab') {
      const stops = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('input, [role="option"], a[href]'));
      const index = stops.indexOf(document.activeElement as HTMLElement);
      const leavingStart = event.shiftKey && index <= 0;
      const leavingEnd = !event.shiftKey && (index === -1 || index >= stops.length - 1);
      if (leavingStart || leavingEnd) {
        close(false);
      }
      return;
    }
    const step = (event.key === 'ArrowDown') ? 1 : (event.key === 'ArrowUp') ? -1 : 0;
    if (!step) {
      return;
    }
    event.preventDefault();
    const stops = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('input, [role="option"], a[href]'));
    const index = stops.indexOf(document.activeElement as HTMLElement);
    stops[Math.min(Math.max(index + step, 0), stops.length - 1)]?.focus();
  };

  const width = Math.max(rect?.width ?? 0, 288);
  const left = Math.min(rect?.left ?? 0, window.innerWidth - width - 8);

  return (
    <>
      <button
        ref={buttonRef}
        type='button'
        aria-haspopup='listbox'
        aria-expanded={open}
        onClick={toggle}
        className='flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-line-strong px-3 py-1.5 text-left text-sm text-fg transition-colors hover:bg-surface-2 lg:w-full lg:gap-3 lg:bg-surface-2 lg:hover:border-subtle/50'
      >
        <GuildIcon guild={guild} size={64} className='hidden size-9 shrink-0 text-xs lg:flex'/>
        <span className='hidden min-w-0 flex-1 lg:block'>
          <span className='block truncate text-sm font-semibold text-white' title={guild.name}>{guild.name}</span>
          <span className='mt-0.5 flex items-center gap-1.5 text-xs text-subtle'>
            <PlatformMarkStack platforms={communityPlatforms(guild)} ring='ring-surface-2'/>
            <span className='truncate'>{t((guild.owner) ? 'dash.role.owner' : (Object.values(guild.editable).some(Boolean)) ? 'dash.role.manager' : 'dash.role.member')}</span>
          </span>
        </span>
        <span className='lg:sr-only'>{t('switcher.label')}</span>
        <ChevronsUpDown aria-hidden className='size-4 shrink-0 text-muted'/>
      </button>
      {(open && rect) ? createPortal(
        <div
          ref={popoverRef}
          onKeyDown={onKeyDown}
          onBlur={(event) => {
            const next = event.relatedTarget as Node | null;
            if (next && !popoverRef.current?.contains(next) && !buttonRef.current?.contains(next)) {
              close(false);
            }
          }}
          style={{top: rect.bottom + 4, left, width}}
          className='fixed z-50 flex max-h-[min(26rem,calc(100dvh-8rem))] flex-col overflow-hidden rounded-lg border border-line-strong bg-surface shadow-[0_12px_32px_rgba(0,0,0,0.5)]'
        >
          {(ordered.length > SEARCH_FROM) ? (
            <div className='relative border-b border-line-strong p-2'>
              <Search aria-hidden className='pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-subtle'/>
              <input
                type='search'
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t('servers.search_placeholder')}
                aria-label={t('servers.search_label')}
                className='input pl-9'
              />
            </div>
          ) : null}
          {(shown.length) ? (
            <div role='listbox' aria-label={t('switcher.label')} className='min-h-0 flex-1 overflow-y-auto p-1'>
              {shown.map((item) => (
                <button
                  key={item.id}
                  type='button'
                  role='option'
                  aria-selected={item.id === guild.id}
                  onClick={() => choose(item)}
                  className={cn(
                    'flex w-full cursor-pointer items-center gap-2.5 rounded-md px-2 py-2 text-left text-sm max-lg:min-h-11',
                    (item.id === guild.id) ? 'bg-surface-3 text-white' : 'text-fg hover:bg-surface-2 hover:text-white',
                  )}
                >
                  <GuildIcon guild={item} size={64} className='size-7 shrink-0 text-[10px]'/>
                  <span className='min-w-0 flex-1 truncate'>{item.name}</span>
                  <PlatformMarkStack platforms={communityPlatforms(item)} ring={(item.id === guild.id) ? 'ring-surface-3' : 'ring-surface'}/>
                  {(item.id === guild.id) ? <Check aria-hidden className='size-4 shrink-0 text-brand-text'/> : null}
                </button>
              ))}
            </div>
          ) : (
            <div role='status' className='px-3 py-4 text-center text-sm text-muted'>{t('servers.empty_search')}</div>
          )}
          <Link
            to={Routes.DASHBOARD_COMMUNITIES}
            onClick={() => close(false)}
            className='flex items-center gap-2 border-t border-line-strong px-3 py-2.5 text-sm text-muted transition-colors hover:bg-surface-2 hover:text-white max-lg:min-h-11'
          >
            <LayoutGrid aria-hidden className='size-4'/>
            {t('switcher.all')}
          </Link>
        </div>,
        document.body,
      ) : null}
    </>
  );
}
