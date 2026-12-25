import { ArrowUpRight, Bot, ChevronDown, Fish, Gamepad2, PanelsTopLeft, Users } from 'lucide-react';
import { useEffect, useRef } from 'react';

import { languagePath, useI18n } from '@/i18n';
import { SiteIds, siteOrigin, type SiteId } from '@/sites';


// Keep this picker identical across the five independently deployed sites.
export const CHANGELOG_SITES = {
  [SiteIds.NOTSOBOT]: {name: 'NotSoBot', icon: Bot},
  [SiteIds.STUDIO]: {name: 'NotSoStudio', icon: PanelsTopLeft},
  [SiteIds.GAMES]: {name: 'NotSoGames', icon: Gamepad2},
  [SiteIds.FISH]: {name: 'NotSoFish', icon: Fish},
  [SiteIds.SPACE]: {name: 'NotSoSpace', icon: Users},
};

export function ChangelogSites({ current }: {current: SiteId}) {
  const { language, t } = useI18n();
  const picker = useRef<HTMLDetailsElement>(null);
  const { name, icon: Icon } = CHANGELOG_SITES[current];
  const label = t('changelog.switch_label');

  useEffect(() => {
    const closeOutside = (event: Event) => {
      const menu = picker.current;
      if (menu?.open && !menu.contains(event.target as Node)) menu.open = false;
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, []);

  return (
    <nav aria-label={label} className='relative z-20 ml-auto shrink-0'>
      <details ref={picker} className='group/sites' onKeyDown={(event) => {
        if (event.key === 'Escape' && event.currentTarget.open) {
          event.currentTarget.open = false;
          event.currentTarget.querySelector('summary')?.focus();
        }
      }}>
        <summary aria-label={`${label} · ${name}`} className='flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg border border-line-strong bg-surface px-3 text-sm font-semibold text-white transition-colors hover:bg-surface-2 [&::-webkit-details-marker]:hidden'>
          <Icon aria-hidden className='size-4 text-brand-text max-[359px]:hidden'/>
          <span aria-current='page'>{name}</span>
          <ChevronDown aria-hidden className='ml-1 size-4 text-muted group-open/sites:rotate-180'/>
        </summary>
        <div className='absolute right-0 top-full mt-2 w-48 rounded-xl border border-line-strong bg-surface p-1.5 shadow-xl'>
          {Object.values(SiteIds).filter((site) => site !== current).map((site) => {
            const { name, icon: SiteIcon } = CHANGELOG_SITES[site];
            return (
              <a key={site} href={siteOrigin(site) + languagePath(language, '/changelog')}
                className='flex min-h-11 items-center gap-2.5 rounded-md px-3 text-sm text-fg hover:bg-surface-2 hover:text-white'>
                <SiteIcon aria-hidden className='size-4 text-brand-text'/>
                {name}
                <ArrowUpRight aria-hidden className='ml-auto size-3.5 text-muted'/>
              </a>
            );
          })}
        </div>
      </details>
    </nav>
  );
}
