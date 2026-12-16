import { useMutation } from '@tanstack/react-query';
import { CreditCard, ExternalLink, Server, Star } from 'lucide-react';
import { useEffect, useId, useMemo, useState, type KeyboardEvent, type ReactNode } from 'react';

import notSoMark from '@/assets/logos/NotSoMark.svg';
import { DiscordLogo } from '@/components/ui/DiscordLogo';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/Modal';
import { NotSoPremiumIcon, type PremiumTier } from '@/components/ui/PremiumBadge';
import { Spinner } from '@/components/ui/Spinner';
import { Urls } from '@/config';
import { useI18n } from '@/i18n';
import { api, purchaseHold, type BillingCheckoutRequest, type PurchaseHold } from '@/lib/api';
import { useRefreshPurchases } from '@/lib/api/dashboardQueries';
import { ApiRequestError } from '@/lib/api/client';
import { matchingOffer, starsInvoice, useStarsOffers } from '@/lib/api/stars';
import { cn } from '@/lib/utils';


export type CheckoutProviderId = 'stripe' | 'discord' | 'stars';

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
  pending: starting,
  hold,
  onHold,
  error,
  onConfirmStripe,
  onTrackDiscord,
  onClose,
}: {
  intent: CheckoutIntent,
  signedIn: boolean,
  pending: boolean,
  hold: PurchaseHold | null,
  onHold: (reason: PurchaseHold) => void,
  error: string | null,
  onConfirmStripe: (intent: CheckoutIntent) => void,
  onTrackDiscord: (item: string, place: string) => void,
  onClose: () => void,
}) {
  const { t } = useI18n();
  const refresh = useRefreshPurchases();
  const check = useMutation({
    mutationFn: api.checkBillingPurchase,
    onSettled: () => refresh(),
  });
  const offers = useStarsOffers(signedIn);
  const offer = signedIn && matchingOffer(offers.data ?? [], intent.stripeRequest);
  const stars = useMutation({
    mutationFn: (id: string) => starsInvoice(id),
    onSuccess: url => window.location.assign(url),
    onError: error => {
      if (error instanceof ApiRequestError && error.status === 409) {
        onHold(purchaseHold(error.body?.purchase_check) ?? 'partial');
        refresh();
      }
    },
  });
  const pending = starting || check.isPending || stars.isPending;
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
    if (offer) {
      options.push({
        id: 'stars',
        label: 'Telegram Stars',
        description: '★ ' + offer.amount + ' · ' + t(offer.kind === 'premium' ? 'premium.billing.stars_period' : 'premium.billing.one_time'),
        icon: <Star className='size-5 fill-current text-warning-text' aria-hidden/>,
        iconClassName: 'bg-warning/15',
      });
    }
    return options;
  }, [intent.discord, offer, t]);

  const activeMethod = (methods.some((method) => method.id === selected)) ? selected : 'stripe';

  const useStars = activeMethod === 'stars' && offer;
  const starsError = useStars && stars.isError;

  // Stripe checks inside POST /billing/checkout. Check Discord before enabling the external store link.
  const selectMethod = (method: CheckoutProviderId) => {
    if (pending || hold || selected === method) return;
    stars.reset();
    setSelected(method);
    if (method === 'discord' && signedIn && intent.discord) {
      check.mutate(intent.discord.sku, {
        onSuccess: ({ status }) => {
          const reason = purchaseHold(status);
          if (reason) onHold(reason);
        },
        onError: () => onHold('partial'),
      });
    }
  };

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
    selectMethod(methods[nextIndex].id);
  };

  const hintText = useStars ? t(starsError ? 'premium.billing.stars_error' : 'premium.billing.stars_hint')
    : (activeMethod === 'discord')
    ? t('premium.billing.opens_discord_hint')
    : (signedIn)
      ? t('premium.billing.opens_stripe_hint')
      : t('premium.billing.sign_in_hint');

  return (
    <Modal labelledBy={titleId} onClose={() => !pending && onClose()} anchor='top' contained className='max-w-md'>
      <ModalHeader>
        <h2 id={titleId} className='pr-10 text-lg font-semibold text-white'>
          {t('premium.billing.choose_payment')}
        </h2>
      </ModalHeader>
      <ModalBody>
        <div className='grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-0.5 rounded-lg border border-line bg-surface px-3.5 py-3 min-[420px]:grid-cols-[auto_1fr_auto]'>
          <div className='row-span-2 min-[420px]:row-span-1'>
            <CheckoutItemArt visual={intent.visual}/>
          </div>
          <div className='min-w-0 [overflow-wrap:anywhere]'>
            <div className='leading-snug font-semibold text-white'>{intent.title}</div>
            {(intent.subtitle) ? (
              <div className='mt-0.5 text-xs text-muted'>{intent.subtitle}</div>
            ) : null}
          </div>
          <div className='flex flex-wrap items-baseline gap-x-2 tabular-nums min-[420px]:block min-[420px]:max-w-36 min-[420px]:text-right'>
            <div className='font-bold text-white'>{useStars ? '★ ' + useStars.amount : intent.priceLabel}</div>
            <div className='text-xs text-subtle min-[420px]:mt-0.5'>{useStars && useStars.kind === 'premium' ? t('premium.billing.stars_period') : intent.billingDetail}</div>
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
                  disabled={pending || !!hold}
                  onClick={() => selectMethod(method.id)}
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

      </ModalBody>
      <ModalFooter>
        <p role='status' className={cn('mb-2 min-h-12 text-xs sm:min-h-8', starsError || error || hold === 'partial' ? 'text-danger-text' : hold ? 'text-fg' : 'text-muted')}>
          {hold ? t(`premium.billing.${hold}`) : (useStars ? hintText : error || hintText)}
        </p>
        <div>
          {hold ? (
            <button type='button' className='btn btn-primary w-full min-h-11' onClick={onClose}>{t('ui.close')}</button>
          ) : useStars ? (
            <button type='button' disabled={pending} className='btn btn-primary w-full min-h-11'
              onClick={() => stars.mutate(useStars.target_id)}>
              {pending ? t('premium.billing.checkout_loading') : t('premium.billing.stars_continue')}
            </button>
          ) : (activeMethod === 'discord' && intent.discord && !pending) ? (
            <a
              href={`${Urls.DISCORD_STORE}/${intent.discord.sku}`}
              target='_blank'
              rel='noreferrer'
              className='btn btn-discord w-full min-h-11'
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
              className='btn btn-primary w-full min-h-11'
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
      </ModalFooter>
    </Modal>
  );
}
