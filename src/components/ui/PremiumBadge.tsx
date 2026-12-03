import type { LucideProps } from 'lucide-react';
import { forwardRef, type SVGProps } from 'react';

import { useI18n, type TranslationKey } from '@/i18n';
import { UserFlags, type PremiumTier } from '@/lib/api/types';
import { cn } from '@/lib/utils';


export type { PremiumTier };

const TIER_KEYS: Readonly<Record<PremiumTier, {full: TranslationKey, short: TranslationKey}>> = {
  premium: {full: 'premium_type.premium', short: 'premium_type.short_premium'},
  plus: {full: 'premium_type.plus', short: 'premium_type.short_plus'},
  max: {full: 'premium_type.max', short: 'premium_type.short_max'},
};

export const PREMIUM_PILL_STYLES: Readonly<Record<PremiumTier, string>> = {
  premium: 'border border-line-strong bg-surface-3 text-fg',
  plus: 'border border-code/35 bg-code/15 text-code',
  max: 'border border-warning/35 bg-warning/15 text-warning-text',
};

export const PREMIUM_MARK_STYLES: Readonly<Record<PremiumTier, string>> = {
  premium: 'text-fg',
  plus: 'text-code',
  max: 'text-warning-text',
};

type Facet = readonly [points: string, fill: string];

const STAR_FACETS: Readonly<Record<PremiumTier, ReadonlyArray<Facet>>> = {
  premium: [
    ['64,64 49.2,49.2 64.0,4.0', '#ffffff'],
    ['64,64 64.0,4.0 78.8,49.2', '#e8eaf2'],
    ['64,64 78.8,49.2 124.0,64.0', '#ffffff'],
    ['64,64 124.0,64.0 78.8,78.8', '#aeb2c2'],
    ['64,64 78.8,78.8 64.0,124.0', '#ffffff'],
    ['64,64 64.0,124.0 49.2,78.8', '#e8eaf2'],
    ['64,64 49.2,78.8 4.0,64.0', '#ffffff'],
    ['64,64 4.0,64.0 49.2,49.2', '#aeb2c2'],
  ],
  plus: [
    ['64,64 56.3,45.5 64.0,4.0', '#d8f3ff'],
    ['64,64 64.0,4.0 71.7,45.5', '#62bdf0'],
    ['64,64 71.7,45.5 93.7,34.3', '#d8f3ff'],
    ['64,64 93.7,34.3 82.5,56.3', '#2378ab'],
    ['64,64 82.5,56.3 124.0,64.0', '#d8f3ff'],
    ['64,64 124.0,64.0 82.5,71.7', '#62bdf0'],
    ['64,64 82.5,71.7 93.7,93.7', '#d8f3ff'],
    ['64,64 93.7,93.7 71.7,82.5', '#2378ab'],
    ['64,64 71.7,82.5 64.0,124.0', '#d8f3ff'],
    ['64,64 64.0,124.0 56.3,82.5', '#62bdf0'],
    ['64,64 56.3,82.5 34.3,93.7', '#d8f3ff'],
    ['64,64 34.3,93.7 45.5,71.7', '#2378ab'],
    ['64,64 45.5,71.7 4.0,64.0', '#d8f3ff'],
    ['64,64 4.0,64.0 45.5,56.3', '#62bdf0'],
    ['64,64 45.5,56.3 34.3,34.3', '#d8f3ff'],
    ['64,64 34.3,34.3 56.3,45.5', '#2378ab'],
  ],
  max: [
    ['64,64 55.6,43.7 64.0,4.0', '#fff6c4'],
    ['64,64 64.0,4.0 72.4,43.7', '#ffd447'],
    ['64,64 72.4,43.7 95.8,32.2', '#fff6c4'],
    ['64,64 95.8,32.2 84.3,55.6', '#e08b0b'],
    ['64,64 84.3,55.6 124.0,64.0', '#fff6c4'],
    ['64,64 124.0,64.0 84.3,72.4', '#ffd447'],
    ['64,64 84.3,72.4 95.8,95.8', '#fff6c4'],
    ['64,64 95.8,95.8 72.4,84.3', '#e08b0b'],
    ['64,64 72.4,84.3 64.0,124.0', '#fff6c4'],
    ['64,64 64.0,124.0 55.6,84.3', '#ffd447'],
    ['64,64 55.6,84.3 32.2,95.8', '#fff6c4'],
    ['64,64 32.2,95.8 43.7,72.4', '#e08b0b'],
    ['64,64 43.7,72.4 4.0,64.0', '#fff6c4'],
    ['64,64 4.0,64.0 43.7,55.6', '#ffd447'],
    ['64,64 43.7,55.6 32.2,32.2', '#fff6c4'],
    ['64,64 32.2,32.2 55.6,43.7', '#e08b0b'],
  ],
};


/**
 * Borderless 2-tone Beveled Polaris Star emblem for `NotSoPremium` tiers (`premium` Pewter 4-pt, `plus` Sapphire Sky
 * 8-pt, `max` Radiant Gold 8-pt Solar Core). Uses flat polygon fills with zero `<defs>` IDs for SSR/list safety.
 */
export function NotSoPremiumIcon({ tier = 'max', className, ...props }: Omit<SVGProps<SVGSVGElement>, 'viewBox'> & {
  tier?: PremiumTier,
}) {
  return (
    <svg viewBox='0 0 128 128' fill='none' aria-hidden className={cn('shrink-0', className)} {...props}>
      {STAR_FACETS[tier].map(([points, fill], index) => (
        <polygon key={index} points={points} fill={fill}/>
      ))}
      {(tier === 'max') ? (
        <>
          <circle cx='64' cy='64' r='22' fill='#141417'/>
          <polygon points='64,49 79,64 64,79 49,64' fill='#ffffff'/>
        </>
      ) : null}
    </svg>
  );
}


/** Monochrome `currentColor` Polaris star icon compatible with Lucide nav/section slots (`DashboardLayout`, `FaqPage`). */
export const NotSoPremiumNavIcon = forwardRef<SVGSVGElement, LucideProps>(function NotSoPremiumNavIcon(
  { className, size = 24, ...props },
  ref,
) {
  return (
    <svg
      ref={ref}
      viewBox='0 0 128 128'
      width={size}
      height={size}
      fill='none'
      aria-hidden
      className={cn('shrink-0', className)}
      {...props}
    >
      <polygon points='64,64 49.2,49.2 64.0,4.0' fill='currentColor'/>
      <polygon points='64,64 64.0,4.0 78.8,49.2' fill='currentColor' fillOpacity='0.78'/>
      <polygon points='64,64 78.8,49.2 124.0,64.0' fill='currentColor'/>
      <polygon points='64,64 124.0,64.0 78.8,78.8' fill='currentColor' fillOpacity='0.52'/>
      <polygon points='64,64 78.8,78.8 64.0,124.0' fill='currentColor'/>
      <polygon points='64,64 64.0,124.0 49.2,78.8' fill='currentColor' fillOpacity='0.78'/>
      <polygon points='64,64 49.2,78.8 4.0,64.0' fill='currentColor'/>
      <polygon points='64,64 4.0,64.0 49.2,49.2' fill='currentColor' fillOpacity='0.52'/>
    </svg>
  );
});


/** Maps `User.premium_type` / `User.flags` (`UserFlags.OWNER`) to a NotSoPremium tier for display badges. */
export function premiumTierFromUser(
  user?: {premium_type?: number | null, flags?: number, premium_tier?: PremiumTier | null, premium_badge_hidden?: boolean} | null,
  options: {publicOnly?: boolean} = {},
): PremiumTier | null {
  if (!user) {
    return null;
  }
  if (options.publicOnly && user.premium_badge_hidden) {
    return null;
  }
  if ((user.flags ?? 0) & UserFlags.OWNER || user.premium_type === 1 || user.premium_type === 4) {
    return 'max';
  }
  if (user.premium_type === 3) {
    return 'plus';
  }
  if (user.premium_type === 2) {
    return 'premium';
  }
  return user.premium_tier ?? null;
}


export function premiumTierTranslationKey(tier: PremiumTier, short = false): TranslationKey {
  return (short) ? TIER_KEYS[tier].short : TIER_KEYS[tier].full;
}


/**
 * Compact `NotSoPremium` badge (`pill` for headers/menus/cards, `mark` for tight user rows/chips so names never
 * truncate).
 */
export function PremiumBadge({ tier, variant = 'pill', short = false, className }: {
  tier?: PremiumTier | null,
  variant?: 'pill' | 'mark',
  short?: boolean,
  className?: string,
}) {
  const { t } = useI18n();
  if (!tier) {
    return null;
  }
  const fullLabel = t(TIER_KEYS[tier].full);
  if (variant === 'mark') {
    return (
      <span title={fullLabel} className={cn('inline-flex shrink-0 items-center justify-center', PREMIUM_MARK_STYLES[tier], className)}>
        <NotSoPremiumIcon tier={tier} className='size-3.5'/>
        <span className='sr-only'>{fullLabel}</span>
      </span>
    );
  }
  const label = (short) ? t(TIER_KEYS[tier].short) : fullLabel;
  return (
    <span title={fullLabel} className={cn('inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-xs leading-tight font-semibold', PREMIUM_PILL_STYLES[tier], className)}>
      <NotSoPremiumIcon tier={tier} className='size-3.5'/>
      {label}
    </span>
  );
}
