import type { LucideIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router';

import { useCanScrollRight } from '@/hooks/useCanScrollRight';
import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';

import { tabFromPathname, type ServerTab } from './guildMeta';


export interface CommunityTabGroup {
  id: string,
  label: string,
  sections: ReadonlyArray<{id: ServerTab, to: string, label: string, icon: LucideIcon, end?: boolean}>,
}

// A community's pages on a phone or a tablet: the groups in one row and the open group's pages in the one under it, both
// visible and scrolling sideways (the native menu it replaces hid all of them behind one button). Choosing a group only shows
// its pages, they're links. Both rows keep their height whatever is in them, so nothing under them moves.
export function CommunityTabs({ guildId, groups }: {guildId: string, groups: ReadonlyArray<CommunityTabGroup>}) {
  const { t } = useI18n();
  const { pathname } = useLocation();
  const active = tabFromPathname(pathname, guildId);
  const activeGroup = (groups.find((group) => group.sections.some((section) => section.id === active)) ?? groups[0])?.id;
  const [ selected, setSelected ] = useState(activeGroup);
  // the open page's group is the one shown, also after going there some other way (a link on the page, the switcher)
  useEffect(() => setSelected(activeGroup), [activeGroup]);
  const group = groups.find((item) => item.id === selected) ?? groups[0];
  const groupsRef = useRef<HTMLDivElement>(null);
  const pagesRef = useRef<HTMLElement>(null);
  const canScrollGroups = useCanScrollRight(groupsRef, groups.length);
  useEffect(() => {
    const strip = pagesRef.current;
    const current = strip?.querySelector('[aria-current="page"]');
    if (strip && current) {
      const tab = current.getBoundingClientRect();
      strip.scrollLeft += tab.left - strip.getBoundingClientRect().left + (tab.width - strip.clientWidth) / 2;
    }
  }, [active, selected]);

  if (!group) {
    return null;
  }
  return (
    <div className='mt-3 space-y-2 lg:hidden'>
      <div className='relative'>
        <div ref={groupsRef} role='group' aria-label={t('dash.page')} className='flex gap-1 overflow-x-auto [scrollbar-width:none] sm:gap-1.5'>
          {groups.map((item) => (
            <button
              key={item.id}
              type='button'
              aria-pressed={item.id === group.id}
              onClick={() => setSelected(item.id)}
              className={cn(
                'min-h-11 shrink-0 cursor-pointer rounded-md px-2.5 text-sm font-medium whitespace-nowrap transition-colors sm:px-3.5',
                (item.id === group.id) ? 'bg-surface-3 text-white' : 'text-muted hover:bg-surface-2 hover:text-white',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        {(canScrollGroups) ? <div aria-hidden className='pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-bg to-transparent'/> : null}
      </div>
      <nav ref={pagesRef} aria-label={group.label} className='flex h-11 snap-x gap-1.5 overflow-x-auto [scrollbar-width:none]'>
        {group.sections.map((section) => (
          <NavLink
            key={section.to}
            to={section.to}
            end={section.end}
            className={() => cn(
              'flex min-h-11 shrink-0 snap-start items-center gap-2 rounded-md border px-3 text-sm whitespace-nowrap transition-colors',
              (section.id === active) ? 'border-brand/70 bg-surface-3 text-white' : 'border-line-strong bg-surface-2 text-muted hover:text-white',
            )}
            aria-current={(section.id === active) ? 'page' : undefined}
          >
            <section.icon aria-hidden className='size-4 shrink-0'/>
            {section.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
