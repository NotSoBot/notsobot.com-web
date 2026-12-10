import { MessageSquare, User } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { Link, useLocation } from 'react-router';

import { PlatformMarkStack } from '@/components/ui/PlatformMark';
import { NotSoPremiumIcon, PREMIUM_PILL_STYLES, type PremiumTier } from '@/components/ui/PremiumBadge';

import { useI18n } from '@/i18n';
import { CommandTypes, type CommandPremium, type CommandType } from '@/lib/api';
import { cn, formatCompact, formatNumber } from '@/lib/utils';

import {
  categoryMeta,
  commandPath,
  OPENED_FROM_LIST,
  premiumMeta,
  TYPE_LABELS,
  variantPlatform,
  variantPrefix,
  type Entry,
  type StatsState,
} from './commandMeta';


// cards read their accent from `--cat`
export function categoryStyle(category: string): CSSProperties {
  return {'--cat': categoryMeta(category).color} as CSSProperties;
}


export function CommandName({
  type,
  name,
  platform = 'discord',
  className,
}: {
  type: CommandType,
  name: string,
  platform?: 'discord' | 'telegram',
  className?: string,
}) {
  const Icon = (platform === 'discord' && type === CommandTypes.APPLICATION_MENU_USER)
    ? User
    : (platform === 'discord' && type === CommandTypes.APPLICATION_MENU_MESSAGE)
      ? MessageSquare
      : null;
  const prefix = variantPrefix({platform, type});
  return (
    <span className={cn('inline-flex min-w-0 items-center gap-1.5 font-mono', className)}>
      {(Icon) ? <Icon aria-hidden className='size-4 shrink-0 text-muted'/> : null}
      {/* the full name on hover, long ones are cut off */}
      <span className='truncate' title={`${prefix}${name}`}>{(Icon) ? null : <span className='text-subtle'>{prefix}</span>}{name}</span>
    </span>
  );
}


// The card's name, plus a readable "also .name" pill when a command has a differently named/prefixed sibling.
function EntryName({ entry, className }: {entry: Entry, className?: string}) {
  const { t } = useI18n();
  const activePlatform = variantPlatform(entry.metadata);
  const other = entry.variants.find((variant) =>
    variant.metadata !== entry.metadata && variantPlatform(variant.metadata) === activePlatform,
  )?.metadata;
  const otherText = (other) ? `${variantPrefix(other)}${other.name || '…'}` : '';
  const otherLabel = (other) ? `${t(TYPE_LABELS[other.type])}: ${otherText}` : '';
  return (
    <span className='flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1'>
      <CommandName platform={activePlatform} type={entry.metadata.type} name={entry.metadata.name} className={className}/>
      {(other) ? (
        <span title={otherLabel} className='max-w-[11rem] shrink-0 truncate rounded bg-surface-3 px-1.5 py-0.5 font-mono text-xs text-muted'>
          <span aria-hidden>{t('commands.also_variant', {name: otherText})}</span>
          <span className='sr-only'>{otherLabel}</span>
        </span>
      ) : null}
    </span>
  );
}


export function commandPremiumTier(premium: CommandPremium): PremiumTier {
  return (premium === 'premium') ? 'premium' : 'plus';
}


export function PremiumBadge({ premium, className }: {premium?: CommandPremium | null, className?: string}) {
  const { t } = useI18n();
  if (!premium) {
    return null;
  }
  const meta = premiumMeta(premium);
  const tier = commandPremiumTier(premium);
  return (
    <span
      title={t(meta.label)}
      className={cn(
        'inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 text-xs font-medium whitespace-nowrap',
        PREMIUM_PILL_STYLES[tier],
        className,
      )}
    >
      <NotSoPremiumIcon tier={tier} className='size-3.5'/>
      {t(meta.badge)}
    </span>
  );
}


export function CategoryBadge({ category, className }: {category: string, className?: string}) {
  const { t } = useI18n();
  if (!category) {
    return null;
  }
  const meta = categoryMeta(category);
  const Icon = meta.icon;
  return (
    <span
      style={categoryStyle(category)}
      className={cn(
        'inline-flex shrink-0 items-center gap-1 rounded px-2 py-0.5 text-xs font-medium whitespace-nowrap',
        'bg-[color-mix(in_srgb,var(--cat)_16%,transparent)] text-[color-mix(in_srgb,var(--cat)_55%,white)]',
        className,
      )}
    >
      <Icon aria-hidden className='size-3'/>
      {t(meta.label)}
    </span>
  );
}


// `stats` is the usage request: a placeholder while it loads and nothing when it failed, "no uses" is only said once
// the numbers are in
function UsesLabel({ entry, stats = 'ready' }: {entry: Entry, stats?: StatsState}) {
  const { t } = useI18n();
  if (stats === 'failed') {
    return null;
  }
  if (stats === 'pending') {
    return <span aria-hidden className='h-3 w-12 animate-pulse rounded bg-surface-3'/>;
  }
  if (!entry.uses) {
    return <span className='text-xs text-subtle'>{t('commands.no_uses')}</span>;
  }
  return (
    <span
      title={t('commands.uses_title', {uses: formatNumber(entry.uses), rank: entry.rank})}
      className='inline-flex items-center text-xs text-muted tabular-nums'
    >
      {formatCompact(entry.uses)}<span className='text-subtle'>{t('commands.per_week')}</span>
    </span>
  );
}


// A card is a link to its command's page, so it can be opened in a new tab or copied. A plain click opens the drawer
// in place: no scroll reset, filters kept in the query string, and a history entry of its own so the browser's Back
// closes the drawer instead of leaving the page
function CardLink({ entry, className, children }: {entry: Entry, className?: string, children: ReactNode}) {
  const { search } = useLocation();
  return (
    <Link
      to={{
        pathname: commandPath(entry.command, {platform: variantPlatform(entry.metadata), type: entry.metadata.type}),
        search,
      }}
      state={OPENED_FROM_LIST}
      preventScrollReset
      style={categoryStyle(entry.category)}
      className={className}
    >
      {children}
    </Link>
  );
}


export function CommandCard({ entry, stats, showPlatforms = false }: {entry: Entry, stats?: StatsState, showPlatforms?: boolean}) {
  const { t } = useI18n();
  const { metadata } = entry;
  const activePlatform = variantPlatform(metadata);
  const showPlatformMarks = showPlatforms && (entry.platforms.includes('telegram') || entry.platforms.length > 1);
  return (
    <li>
      <CardLink
        entry={entry}
        className={cn(
          'group flex h-full w-full cursor-pointer flex-col rounded-lg border border-line bg-surface p-4 text-left transition-colors',
          'hover:border-line-strong hover:bg-surface-2',
        )}
      >
        <div className='flex items-start justify-between gap-2'>
          <EntryName entry={entry} className='text-base font-semibold text-white'/>
          <CategoryBadge category={entry.category} className='mt-0.5'/>
        </div>
        <p className='mt-1.5 mb-3 line-clamp-2 text-sm text-muted'>{metadata.description || t('commands.no_description')}</p>
        <div className='mt-auto flex items-center justify-between gap-2'>
          <div className='flex min-w-0 items-center gap-1.5'>
            {(showPlatformMarks) ? <PlatformMarkStack platforms={entry.platforms} ring='ring-surface'/> : null}
            <PremiumBadge premium={metadata.premium}/>
            {(activePlatform === 'telegram') ? (
              <span className='rounded bg-surface-3 px-1.5 py-0.5 text-xs text-muted'>
                {t(`commands.scope.${metadata.scope ?? 'all'}`)}
              </span>
            ) : (metadata.dmable) ? (
              <span title={t('commands.dms')} className='rounded bg-success/15 px-1.5 py-0.5 text-xs font-medium text-success-text'>
                <span aria-hidden>{t('commands.dm_badge')}</span>
                <span className='sr-only'>{t('commands.dms')}</span>
              </span>
            ) : null}
          </div>
          <UsesLabel entry={entry} stats={stats}/>
        </div>
      </CardLink>
    </li>
  );
}


export function TrendingCard({ entry, max }: {entry: Entry, max: number}) {
  const { t } = useI18n();
  return (
    <li>
      <CardLink
        entry={entry}
        className='group flex h-[4.25rem] w-full cursor-pointer flex-col justify-between rounded-lg border border-line bg-surface px-3 py-2.5 text-left transition-colors hover:border-line-strong hover:bg-surface-2'
      >
        <div className='flex items-center gap-2'>
          <span className='shrink-0 text-xs font-semibold text-subtle tabular-nums'>#{entry.rank}</span>
          <CommandName
            platform={variantPlatform(entry.metadata)}
            type={entry.metadata.type}
            name={entry.metadata.name}
            className='min-w-0 flex-1 text-sm font-semibold text-white'
          />
          <span className='shrink-0 text-xs text-muted tabular-nums'>
            {formatCompact(entry.uses)}{t('commands.per_week')}
          </span>
        </div>
        <div className='h-1 overflow-hidden rounded-full bg-deep'>
          <div className='h-full rounded-full bg-subtle/60' style={{width: `${Math.max(4, (entry.uses / max) * 100)}%`}}/>
        </div>
      </CardLink>
    </li>
  );
}
