import { ChevronRight } from 'lucide-react';
import { Link, NavLink, Outlet, useMatch } from 'react-router';

import { PlatformMark } from '@/components/ui/PlatformMark';
import { Routes } from '@/config';
import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';


export function StatusLayout() {
  const { t } = useI18n();
  const overview = useMatch(Routes.STATUS);
  const telegram = useMatch(Routes.STATUS_TELEGRAM);
  const platform = telegram ? 'telegram' : 'discord';
  return (
    <div className='container-page py-5 sm:py-8'>
      {!overview && <header className='mb-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-1'>
        <h1 className='flex items-center gap-2.5 text-base font-semibold text-white'>
          <Link to={Routes.STATUS} className='inline-flex min-h-11 items-center text-muted hover:text-white'>{t('status.service_status')}</Link>
          <ChevronRight aria-hidden className='size-4 text-subtle'/>
          <span aria-hidden><PlatformMark platform={platform}/></span>{t(`platform.${platform}`)}
        </h1>
        {!telegram && <nav aria-label={t('page.STATUS_DISCORD')} className='inline-flex rounded-lg bg-deep p-1'>
          {([[Routes.STATUS_DISCORD, 'status.nav_shards'], [Routes.STATUS_DISCORD_VOICE, 'status.nav_voice']] as const).map(([path, label]) =>
            <NavLink key={path} end to={path} className={({isActive}) => cn('inline-flex min-h-11 items-center rounded-md px-4 text-sm font-medium',
              isActive ? 'bg-surface-3 text-white' : 'text-muted hover:text-white')}>{t(label)}</NavLink>
          )}
        </nav>}
      </header>}
      <Outlet/>
    </div>
  );
}

export function StatTile({ label, value, className = 'text-white' }: {label: string, value: string | null, className?: string}) {
  return (
    <dl className='min-w-0'>
      <dt className='text-sm text-muted'>{label}</dt>
      <dd className={cn('mt-1 text-xl font-semibold tabular-nums sm:text-2xl', className)}>
        {value ?? '—'}
      </dd>
    </dl>
  );
}
