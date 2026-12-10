import { CreditCard, ExternalLink, Server } from 'lucide-react';
import { useEffect, useId, useMemo, useState, type KeyboardEvent, type ReactNode } from 'react';

import notSoMark from '@/assets/logos/NotSoMark.svg';
import { DialogError } from '@/components/ui/DialogError';
import { DiscordLogo } from '@/components/ui/DiscordLogo';
import { Modal } from '@/components/ui/Modal';
import { NotSoPremiumIcon, type PremiumTier } from '@/components/ui/PremiumBadge';
import { Spinner } from '@/components/ui/Spinner';
import { Urls } from '@/config';
import { useI18n } from '@/i18n';
import type { BillingCheckoutRequest } from '@/lib/api';
import { cn } from '@/lib/utils';


export type CheckoutProviderId = 'stripe' | 'discord';

export type CheckoutItemVisual =
  | {kind: 'tier', tier: PremiumTier}
  | {kind: 'community_slot'}
  | {kind: 'credits'};

export interface CheckoutIntent {
  key: string,
  title: string,
  subtitle?: string,
  visual: CheckoutItemVisual,
  priceLabel: string,
  billingDetail: string,
  stripeRequest: Omit<BillingCheckoutRequest, 'return_url' | 'provider'>,
  stripeTrackItem: string,
  stripeTrackPlace: string,
  discord?: {
    sku: string,
    trackItem: string,
    trackPlace: string,
    note?: string,
  },
}

interface PaymentMethodOption {
  id: CheckoutProviderId,
  label: string,
  description: string,
  badge?: string,
  icon: ReactNode,
  iconClassName: string,
}


const TIER_EMBLEM_STYLES: Readonly<Record<PremiumTier, string>> = {
  premium: 'border-line-strong/80 bg-gradient-to-b from-surface-3 to-surface-2',
  plus: 'border-code/40 bg-gradient-to-b from-code/20 to-code/5',
  max: 'border-warning/45 bg-gradient-to-b from-warning/20 to-warning/5',
};


function CheckoutItemArt({ visual }: {visual: CheckoutItemVisual}) {
  if (visual.kind === 'tier') {
    return (
      <span
        data-checkout-visual={`tier-${visual.tier}`}
        aria-hidden
        className={cn(
          'relative flex size-11 shrink-0 items-center justify-center rounded-xl border',
          TIER_EMBLEM_STYLES[visual.tier],
        )}
      >
        <NotSoPremiumIcon tier={visual.tier} className='size-7'/>
      </span>
    );
  }
  if (visual.kind === 'community_slot') {
    return (
      <span
        data-checkout-visual='community-slot'
        aria-hidden
        className='relative flex size-11 shrink-0 items-center justify-center rounded-xl border border-warning/45 bg-gradient-to-b from-warning/20 to-warning/5'
      >
        <Server className='size-5 text-warning-text' aria-hidden/>
        <NotSoPremiumIcon tier='max' className='absolute -right-1 -bottom-1 size-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'/>
      </span>
    );
  }
  return (
    <span
      data-checkout-visual='credits'
      aria-hidden
      className='relative flex size-11 shrink-0 items-center justify-center rounded-xl border border-blurple/35 bg-gradient-to-b from-blurple/20 to-surface-2'
    >
      <span className='flex size-8 items-center justify-center rounded-full border border-[#d6dcf8]/90 bg-gradient-to-b from-[#f1f3fc] via-[#cdd3ee] to-[#949cc4] shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_2px_5px_rgba(0,0,0,0.45)]'>
        <img src={notSoMark} alt='' aria-hidden className='size-5'/>
      </span>
    </span>
  );
}


/** Payment method picker dialog that defaults to Stripe and lists web-available alternatives. */
export function CheckoutModal({
  intent,
  signedIn,
  pending,
  error,
  onConfirmStripe,
  onTrackDiscord,
  onClose,
}: {
  intent: CheckoutIntent,
  signedIn: boolean,
  pending: boolean,
  error: string | null,
  onConfirmStripe: (intent: CheckoutIntent) => void,
  onTrackDiscord: (item: string, place: string) => void,
  onClose: () => void,
}) {
  const { t } = useI18n();
  const titleId = useId();
  const labelId = useId();
  const [ selected, setSelected ] = useState<CheckoutProviderId>('stripe');

  useEffect(() => {
    setSelected('stripe');
  }, [intent.key]);

  const methods = useMemo<Array<PaymentMethodOption>>(() => {
    const options: Array<PaymentMethodOption> = [
      {
        id: 'stripe',
        label: t('premium.billing.method_stripe'),
        description: t('premium.billing.method_stripe_desc'),
        badge: t('premium.billing.default_badge'),
        icon: <CreditCard className='size-5 text-fg' aria-hidden/>,
        iconClassName: 'bg-surface-2',
      },
    ];
    if (intent.discord) {
      options.push({
        id: 'discord',
        label: t('premium.billing.method_discord'),
        description: intent.discord.note ?? t('premium.billing.method_discord_desc'),
        icon: <DiscordLogo className='h-4 w-auto'/>,
        iconClassName: 'bg-blurple/20',
      });
    }
    return options;
  }, [intent.discord, t]);

  const activeMethod = (methods.some((method) => method.id === selected)) ? selected : 'stripe';

  const handleGroupKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (pending || methods.length < 2) {
      return;
    }
    if (!['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(event.key)) {
      return;
    }
    event.preventDefault();
    const index = methods.findIndex((method) => method.id === activeMethod);
    const delta = (event.key === 'ArrowDown' || event.key === 'ArrowRight') ? 1 : -1;
    const nextIndex = (index + delta + methods.length) % methods.length;
    setSelected(methods[nextIndex].id);
  };

  const hintText = (activeMethod === 'discord')
    ? t('premium.billing.opens_discord_hint')
    : (signedIn)
      ? t('premium.billing.opens_stripe_hint')
      : t('premium.billing.sign_in_hint');

  return (
    <Modal labelledBy={titleId} onClose={() => !pending && onClose()} anchor='top' className='max-w-md'>
      <div className='p-5 sm:p-6'>
        <h2 id={titleId} className='pr-10 text-lg font-semibold text-white'>
          {t('premium.billing.choose_payment')}
        </h2>

        <div className='mt-4 flex items-center justify-between gap-3 rounded-lg border border-line bg-surface px-3.5 py-3'>
          <div className='flex min-w-0 items-center gap-3'>
            <CheckoutItemArt visual={intent.visual}/>
            <div className='min-w-0'>
              <div className='leading-snug font-semibold text-white'>{intent.title}</div>
              {(intent.subtitle) ? (
                <div className='mt-0.5 text-xs text-muted'>{intent.subtitle}</div>
              ) : null}
            </div>
          </div>
          <div className='shrink-0 text-right tabular-nums'>
            <div className='font-bold text-white'>{intent.priceLabel}</div>
            <div className='mt-0.5 text-xs text-subtle'>{intent.billingDetail}</div>
          </div>
        </div>

        <div className='mt-4'>
          <div id={labelId} className='section-label mb-2 text-xs'>
            {t('premium.billing.payment_method')}
          </div>
          <div
            role='radiogroup'
            aria-labelledby={labelId}
            className='grid gap-2.5'
            onKeyDown={handleGroupKeyDown}
          >
            {methods.map((method) => {
              const isSelected = activeMethod === method.id;
              return (
                <button
                  key={method.id}
                  type='button'
                  role='radio'
                  aria-checked={isSelected}
                  disabled={pending}
                  onClick={() => setSelected(method.id)}
                  className={cn(
                    'flex min-h-[3.75rem] w-full cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-60',
                    (isSelected)
                      ? 'border-brand bg-brand/10'
                      : 'border-line-strong/60 bg-surface hover:border-line-strong hover:bg-surface-2',
                  )}
                >
                  <span className={cn('flex size-9 shrink-0 items-center justify-center rounded-md', method.iconClassName)}>
                    {method.icon}
                  </span>
                  <span className='min-w-0 flex-1'>
                    <span className='flex flex-wrap items-center gap-2'>
                      <span className='font-semibold text-white'>{method.label}</span>
                      {(method.badge) ? (
                        <span className='chip bg-brand/20 px-1.5 py-0.5 text-[11px] font-medium text-brand-text'>
                          {method.badge}
                        </span>
                      ) : null}
                    </span>
                    <span className='mt-0.5 block text-xs text-muted'>{method.description}</span>
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      'flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors',
                      (isSelected) ? 'border-brand bg-brand' : 'border-field-border bg-deep',
                    )}
                  >
                    {(isSelected) ? <span className='size-1.5 rounded-full bg-cta-ink'/> : null}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p className='mt-3 min-h-[1.25rem] text-xs text-subtle'>{hintText}</p>

        {(error) ? <DialogError className='mt-3'>{error}</DialogError> : null}

        <div className='mt-4'>
          {(activeMethod === 'discord' && intent.discord) ? (
            <a
              href={`${Urls.DISCORD_STORE}/${intent.discord.sku}`}
              target='_blank'
              rel='noreferrer'
              className='btn btn-discord w-full max-sm:min-h-11'
              onClick={() => {
                onTrackDiscord(intent.discord!.trackItem, intent.discord!.trackPlace);
                onClose();
              }}
            >
              <DiscordLogo className='h-3.5 w-auto'/>
              <span>{t('premium.billing.continue_discord')}</span>
              <ExternalLink className='size-4' aria-hidden/>
            </a>
          ) : (
            <button
              type='button'
              disabled={pending}
              className='btn btn-primary w-full max-sm:min-h-11'
              onClick={() => onConfirmStripe(intent)}
            >
              {(pending) ? <Spinner className='size-4 border-cta-ink/35 border-t-cta-ink'/> : null}
              <span>
                {(pending)
                  ? t('premium.billing.checkout_loading')
                  : (signedIn)
                    ? t('premium.billing.continue_stripe')
                    : t('premium.billing.sign_in_stripe')}
              </span>
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
}
