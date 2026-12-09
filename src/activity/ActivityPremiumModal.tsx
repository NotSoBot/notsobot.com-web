import { ExternalLink, Sparkles } from 'lucide-react';
import { useId, useState } from 'react';

import { Modal } from '@/components/ui/Modal';
import { NotSoPremiumIcon } from '@/components/ui/PremiumBadge';
import { Spinner } from '@/components/ui/Spinner';
import { Urls } from '@/config';
import { useI18n } from '@/i18n';
import { DiscordSkus } from '@/lib/api/types';
import { cn } from '@/lib/utils';


// Compact Discord In-App Purchase tier picker for NotSoActivity (`START_PURCHASE` requires only `RPC_EMBEDDED_APP_SCOPE`,
// zero OAuth). Falls back to opening Discord's Store link externally if native checkout is unavailable (e.g. beta app ID).
//
// TODO(iap): Fetch localized SKU pricing via `sdk.commands.getSkus()` when `isSdkAuthenticated()` is true, and add
// NotSoGames-specific ticket/cosmetic SKUs here once created in the Developer Portal.

export interface ActivityPremiumTierOption {
  id: 'premium' | 'plus' | 'max',
  name: string,
  sku: string,
  taglineKey: 'premium.premium.tagline' | 'premium.plus.tagline' | 'premium.max.tagline',
}

export const ACTIVITY_PREMIUM_TIERS: ReadonlyArray<ActivityPremiumTierOption> = [
  {id: 'premium', name: 'NotSoPremium', sku: DiscordSkus.USER_NOTSOPREMIUM, taglineKey: 'premium.premium.tagline'},
  {id: 'plus', name: 'NotSoPremium Plus', sku: DiscordSkus.USER_NOTSOPREMIUM_PLUS, taglineKey: 'premium.plus.tagline'},
  {id: 'max', name: 'NotSoPremium Max', sku: DiscordSkus.USER_NOTSOPREMIUM_MAX, taglineKey: 'premium.max.tagline'},
];

export function ActivityPremiumModal({
  onPurchase,
  onOpenExternal,
  onClose,
  siteUrl,
}: {
  onPurchase: (skuId: string) => Promise<'purchased' | 'cancelled' | 'unavailable'>,
  onOpenExternal: (url: string) => void,
  onClose: () => void,
  siteUrl: string,
}) {
  const { t } = useI18n();
  const titleId = useId();
  const [ pendingSku, setPendingSku ] = useState<string | null>(null);
  const [ status, setStatus ] = useState<{tone: 'success' | 'neutral', text: string} | null>(null);

  const buy = async (tier: ActivityPremiumTierOption) => {
    if (pendingSku) {
      return;
    }
    setPendingSku(tier.sku);
    setStatus(null);
    try {
      const outcome = await onPurchase(tier.sku);
      if (outcome === 'purchased') {
        setStatus({tone: 'success', text: t('activity.premium.purchased', {tier: tier.name})});
      } else if (outcome === 'unavailable') {
        // Native checkout unavailable on this client/app build: fall back to Discord's Store listing.
        onOpenExternal(`${Urls.DISCORD_STORE}/${tier.sku}`);
      }
    } catch {
      onOpenExternal(`${Urls.DISCORD_STORE}/${tier.sku}`);
    } finally {
      setPendingSku(null);
    }
  };

  return (
    <Modal anchor='top' labelledBy={titleId} onClose={onClose} className='max-w-lg'>
      <div data-activity-premium-modal='' className='flex max-h-[85dvh] flex-col overflow-hidden'>
        <header className='shrink-0 border-b border-line px-5 pt-5 pb-3.5 pr-12 sm:px-6'>
          <h2 id={titleId} className='flex items-center gap-2 font-display text-lg font-semibold text-white'>
            <Sparkles aria-hidden className='size-4 shrink-0 text-warning-text'/>
            <span>{t('activity.premium.title')}</span>
          </h2>
          <p className='mt-1 text-sm text-muted'>{t('activity.premium.description')}</p>
        </header>

        <div className='min-h-0 flex-1 overflow-y-auto px-5 py-4 sm:px-6'>
          <ul className='flex flex-col gap-2.5'>
            {ACTIVITY_PREMIUM_TIERS.map((tier) => {
              const busy = pendingSku === tier.sku;
              const disabled = pendingSku !== null;
              const highlight = tier.id === 'max';
              return (
                <li
                  key={tier.sku}
                  className={cn(
                    'flex items-center justify-between gap-3 rounded-xl border bg-surface p-3.5',
                    (highlight) ? 'border-warning/45' : 'border-line-strong',
                  )}
                >
                  <div className='min-w-0 flex-1'>
                    <div className='flex items-center gap-2'>
                      <NotSoPremiumIcon tier={tier.id} className='size-4 shrink-0'/>
                      <span className='truncate font-semibold text-white'>{tier.name}</span>
                    </div>
                    <p className='mt-0.5 line-clamp-2 text-xs text-muted'>{t(tier.taglineKey)}</p>
                  </div>
                  <button
                    type='button'
                    disabled={disabled}
                    onClick={() => void buy(tier)}
                    className={cn('btn btn-sm min-h-10 min-w-[6.75rem] shrink-0 whitespace-nowrap', (highlight) ? 'btn-primary' : 'btn-secondary')}
                  >
                    {(busy) ? (
                      <Spinner className={cn('size-4', (highlight) && 'border-cta-ink/35 border-t-cta-ink')}/>
                    ) : (
                      <span>{t('activity.premium.choose')}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
          {(status) ? (
            <p role='status' className='mt-3 rounded-lg border border-success/40 bg-success/10 px-3 py-2 text-xs font-medium text-success-text'>
              {status.text}
            </p>
          ) : null}
        </div>

        <footer className='flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-line bg-surface/60 px-5 py-3.5 sm:px-6'>
          <button
            type='button'
            onClick={() => onOpenExternal(`${siteUrl}/premium`)}
            className='inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-brand-text hover:text-white'
          >
            <span>{t('activity.premium.compare')}</span>
            <ExternalLink aria-hidden className='size-3.5'/>
          </button>
          <button type='button' onClick={onClose} className='btn btn-secondary btn-sm min-h-10'>
            {t('ui.close')}
          </button>
        </footer>
      </div>
    </Modal>
  );
}
