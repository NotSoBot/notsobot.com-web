import { Sparkles } from 'lucide-react';
import { useId, useState } from 'react';

import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/Modal';
import { NotSoPremiumIcon } from '@/components/ui/PremiumBadge';
import { Spinner } from '@/components/ui/Spinner';
import { Urls } from '@/config';
import { useI18n } from '@/i18n';
import { DiscordSkus, type PurchaseHold } from '@/lib/api/types';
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
  notice,
  onPurchase,
  onOpenExternal,
  onClose,
}: {
  notice?: PurchaseHold | null,
  onPurchase: (skuId: string) => Promise<'purchased' | 'cancelled' | 'unavailable'>,
  onOpenExternal: (url: string) => void,
  onClose: () => void,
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
      setStatus({tone: 'neutral', text: t('premium.billing.partial')});
    } finally {
      setPendingSku(null);
    }
  };

  return (
    <Modal contained anchor='top' labelledBy={titleId} onClose={onClose} className='max-w-lg'>
      <div data-activity-premium-modal='' className='flex min-h-0 flex-col'>
        <ModalHeader className='max-sm:pt-4 max-sm:pb-3'>
          <h2 id={titleId} className='flex items-center gap-2 pr-9 font-display text-lg font-semibold text-white'>
            <Sparkles aria-hidden className='size-4 shrink-0 text-warning-text'/>
            <span>{t('activity.premium.title')}</span>
          </h2>
          <p
            role={notice || status ? 'status' : undefined}
            className={cn('mt-1 min-h-12 text-xs min-[420px]:min-h-8', notice ? 'text-fg' : status?.tone === 'success' ? 'text-success-text' : 'text-muted')}
          >
            {notice ? t(`premium.billing.${notice}`) : status?.text ?? t('activity.premium.description')}
          </p>
        </ModalHeader>

        <ModalBody className='max-sm:px-3 max-sm:py-3'>
          <ul className='flex flex-col gap-2.5'>
            {ACTIVITY_PREMIUM_TIERS.map((tier) => {
              const busy = pendingSku === tier.sku;
              const disabled = pendingSku !== null || notice === 'owned';
              const highlight = tier.id === 'max';
              return (
                <li
                  key={tier.sku}
                  className={cn(
                    'flex items-center justify-between gap-2 rounded-xl border bg-surface p-2.5 sm:gap-3 sm:p-3.5',
                    (highlight) ? 'border-warning/45' : 'border-line-strong',
                  )}
                >
                  <div className='min-w-0 flex-1'>
                    <div className='flex items-center gap-2'>
                      <NotSoPremiumIcon tier={tier.id} className='size-4 shrink-0'/>
                      <span className='font-semibold text-white max-sm:text-sm'>{tier.name}</span>
                    </div>
                    <p className='mt-0.5 text-xs text-muted'>{t(tier.taglineKey)}</p>
                  </div>
                  <button
                    type='button'
                    disabled={disabled}
                    onClick={() => void buy(tier)}
                    className={cn('btn btn-sm min-h-11 min-w-[5.25rem] sm:min-w-[6.75rem] shrink-0 whitespace-nowrap', (highlight) ? 'btn-primary' : 'btn-secondary')}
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
        </ModalBody>

        <ModalFooter className='max-sm:py-2'>
          <footer className='flex justify-end'>
            <button type='button' onClick={onClose} className='btn btn-secondary btn-sm min-h-11'>
              {t('ui.close')}
            </button>
          </footer>
        </ModalFooter>
      </div>
    </Modal>
  );
}
