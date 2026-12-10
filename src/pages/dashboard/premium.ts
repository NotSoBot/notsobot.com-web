import { hasTranslation, translate, type TranslationKey } from '@/i18n';
import { EntitlementProviders, UserPremiumTypes, type Entitlement } from '@/lib/api';
import { COMMUNITY_MAX_SLOT_SKU, CREDIT_PACKS, creditsLabel } from '@/lib/credits';
import { toDate } from '@/lib/utils';
import { isOwner } from '@/auth/permissions';


const LABELS: Record<number, TranslationKey> = {
  [UserPremiumTypes.NONE]: 'premium_type.free',
  [UserPremiumTypes.PREMIUM_FREE]: 'premium_type.complimentary',
  [UserPremiumTypes.PREMIUM]: 'premium_type.premium',
  [UserPremiumTypes.PREMIUM_PLUS]: 'premium_type.plus',
  [UserPremiumTypes.PREMIUM_MAX]: 'premium_type.max',
};


// Max's perks, which complimentary premium and bot owners get too (the api's `has_premium_max`)
export function hasPremiumMax(user: {flags: number, premium_type: number} | null | undefined): boolean {
  if (!user) {
    return false;
  }
  return isOwner(user) || user.premium_type === UserPremiumTypes.PREMIUM_MAX || user.premium_type === UserPremiumTypes.PREMIUM_FREE;
}


// Plus's perks (the api's `has_premium_plus`), Max includes them
export function hasPremiumPlus(user: {flags: number, premium_type: number} | null | undefined): boolean {
  if (!user) {
    return false;
  }
  return hasPremiumMax(user) || user.premium_type === UserPremiumTypes.PREMIUM_PLUS;
}


export function premiumLabel(premiumType: number): string {
  return translate(LABELS[premiumType] ?? 'premium_type.free');
}

// the api names tiers `premium`, `premium_plus` and `premium_max` (limits, premium slots), anything else is free
const TIER_TYPES: Record<string, number> = {
  premium: UserPremiumTypes.PREMIUM,
  premium_plus: UserPremiumTypes.PREMIUM_PLUS,
  premium_max: UserPremiumTypes.PREMIUM_MAX,
};

export function premiumTierLabel(tier: string | null): string {
  return premiumLabel((tier && TIER_TYPES[tier]) || UserPremiumTypes.NONE);
}


// the tiers an entitlement can give (PREMIUM_FREE has no sku, it's only ever set by hand)
export const ENTITLEMENT_TIERS: ReadonlyArray<{value: number, label: string}> = [
  {value: UserPremiumTypes.PREMIUM, label: premiumLabel(UserPremiumTypes.PREMIUM)},
  {value: UserPremiumTypes.PREMIUM_PLUS, label: premiumLabel(UserPremiumTypes.PREMIUM_PLUS)},
  {value: UserPremiumTypes.PREMIUM_MAX, label: premiumLabel(UserPremiumTypes.PREMIUM_MAX)},
];

export function entitlementTierLabel(entitlement: Entitlement): string {
  if (entitlement.premium_type !== null) {
    return premiumLabel(entitlement.premium_type);
  }
  if (entitlement.sku_id === COMMUNITY_MAX_SLOT_SKU) {
    const qty = Math.max(1, entitlement.quantity ?? 1);
    return (qty > 1)
      ? translate('dpremium.community_slot_other', {count: qty})
      : translate('dpremium.community_slot_one');
  }
  // a NotSoCredits pack, it's a one time purchase rather than a tier
  const pack = CREDIT_PACKS.find((item) => item.sku === entitlement.sku_id);
  return (pack) ? translate('dcredits.pack_name', {amount: creditsLabel(pack.credits)}) : translate('premium_type.unknown_sku');
}


export const ENTITLEMENT_PROVIDERS: ReadonlyArray<{value: string, label: string}> = [
  {value: EntitlementProviders.STRIPE, label: 'Stripe'},
  {value: EntitlementProviders.DISCORD, label: 'Discord'},
  {value: EntitlementProviders.XSOLLA, label: 'Xsolla'},
  {value: EntitlementProviders.TELEGRAM_STARS, label: 'Telegram Stars'},
  {value: EntitlementProviders.MANUAL, label: 'Staff grant'},
];

export function entitlementProviderLabel(provider: string): string {
  const entry = ENTITLEMENT_PROVIDERS.find((item) => item.value === provider);
  const key = (provider === EntitlementProviders.STRIPE)
    ? 'entitlement.stripe'
    : (provider === EntitlementProviders.DISCORD)
      ? 'entitlement.discord'
      : (provider === EntitlementProviders.XSOLLA)
        ? 'entitlement.xsolla'
        : (provider === EntitlementProviders.TELEGRAM_STARS)
          ? 'entitlement.telegram_stars'
          : (provider === EntitlementProviders.MANUAL)
            ? 'entitlement.manual'
            : null;
  if (key && hasTranslation(key)) {
    return translate(key);
  }
  return entry?.label ?? provider;
}


export type EntitlementTone = 'neutral' | 'danger' | 'warning' | 'success' | 'brand';

// mirrors `Entitlement.is_valid` on the api, but says why one doesn't count
export function entitlementStatus(entitlement: Entitlement, now = Date.now()): {label: string, tone: EntitlementTone} {
  if (entitlement.active) {
    return {label: translate('entitlement.active'), tone: 'success'};
  }
  if (entitlement.deleted) {
    // manual grants are marked deleted when staff change or take away the premium
    return (entitlement.provider === EntitlementProviders.MANUAL) ? {label: translate('entitlement.removed'), tone: 'neutral'} : {label: translate('entitlement.cancelled'), tone: 'danger'};
  }
  if (entitlement.consumed) {
    return {label: translate('entitlement.used'), tone: 'neutral'};
  }
  if (entitlement.starts_at !== null && now < toDate(entitlement.starts_at).getTime()) {
    return {label: translate('entitlement.starts_later'), tone: 'brand'};
  }
  if (entitlement.ends_at !== null && toDate(entitlement.ends_at).getTime() < now) {
    return {label: translate('entitlement.expired'), tone: 'warning'};
  }
  return {label: translate('entitlement.inactive'), tone: 'neutral'};
}
