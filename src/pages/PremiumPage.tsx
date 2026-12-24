// What each NotSoPremium tier unlocks, and the NotSoCredits packs, linked from the navbar, footer and the bot's
// `premium` command. The numbers mirror notsobot.api's `utilities/constants/limits.py` and the bot's
// `TagLimitDefaults` (credits are in `lib/credits.ts`), keep them in sync. NotSoAI's copy of this page is
// notsobot.api's `prompts/sections/premium.txt`, update it too when perks change.

import { ArrowRight, Bot, Check, Clock, Coins, ExternalLink, FileUp, Gamepad2, Layers, Link2, Minus, Music, Plus, Server, Store, type LucideIcon } from 'lucide-react';
import { useEffect, useMemo, useState, type MouseEvent, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router';

import { isDiscordActivityContext } from '@/activity/context';
import { currentShell } from '@/activity/shell';

import { useAuth } from '@/auth';
import { PurchaseRecovery } from '@/components/premium/PurchaseRecovery';
import { CheckoutModal, type CheckoutIntent } from '@/components/premium/CheckoutModal';
import { NotSoPremiumIcon } from '@/components/ui/PremiumBadge';
import { Routes, Urls } from '@/config';
import { hasTranslation, useI18n, type TranslationKey } from '@/i18n';
import { AnalyticsEvents, trackEvent } from '@/lib/analytics';
import { ApiErrorCodes, ApiRequestError, DiscordSkus, EntitlementProviders, purchaseHold, type PurchaseHold, UserPremiumTypes, type BillingCheckoutRequest, type BillingInterval, type Entitlement } from '@/lib/api';
import { errorMessage, useBillingCheckoutMutation, useBillingPortalMutation, useMeBillingQuery, useRefreshPurchases } from '@/lib/api/dashboardQueries';
import {
  COMMUNITY_MAX_SLOT_ANNUAL_CENTS,
  COMMUNITY_MAX_SLOT_PRICE_CENTS,
  COMMUNITY_MAX_SLOT_SKU,
  CREDIT_PACKS,
  CREDITS_AI_MESSAGE,
  CREDITS_PER_TTS_BYTE,
  CREDITS_WEEKLY_PREMIUM_PLUS,
  CREDITS_ROLLOVER_PREMIUM_MAX,
  CREDITS_WEEKLY_PREMIUM_MAX,
  CREDITS_WEEKLY_SERVER_AI_SLOT,
  CREDITS_WEEKLY_SERVER_TTS_SLOT,
  MAX_SERVER_VOICE_CLONES,
  MAX_SERVER_VOICE_CLONES_CAP,
  MAX_SERVER_VOICE_CLONES_FREE,
  MAX_SERVER_VOICE_CLONES_MAX,
  MAX_VOICE_CLONES_FREE,
  MAX_VOICE_CLONES_PLUS,
  MAX_VOICE_CLONES_MAX,
  SERVER_AI_MESSAGES_PER_SLOT,
  TIER_PRICES_CENTS,
  creditsLabel,
  creditsToMessages,
  creditsToSpeechHours,
  formatUsd,
  type CreditPack,
} from '@/lib/credits';
import { cn, decodeHash, formatNumber } from '@/lib/utils';

import { entitlementProviderLabel } from './dashboard/premium';


type TierId = 'free' | 'premium' | 'plus' | 'max';

interface Tier {
  id: Exclude<TierId, 'free'>,
  name: string,
  sku: string,
  serverSlots: number,
  // shown as "Everything in <includes>, plus:"
  includes?: string,
  // `premium.<id>.perk_<n>`, n from 1
  perks: number,
}

// the api's `MAX_SAVED_FONTS_USER` and `MAX_SAVED_FONTS_GUILD`, fonts kept to use by name (any premium for your own, a
// premium server for the server's)
const MAX_SAVED_FONTS_USER = 10;
const MAX_SAVED_FONTS_SERVER = 25;
// the api's `MAX_SAVED_FONTS_GUILD_PREMIUM_MAX`, a server with a Max member's slot
const MAX_SAVED_FONTS_SERVER_MAX = 50;
// the api's `MAX_SAVED_FONTS_GUILD_CAP`, every slot on a server stacks (25 a Plus one, 50 a Max one) up to it
const MAX_SAVED_FONTS_SERVER_CAP = 100;

// the tagline is `premium.<id>.tagline`
const TIERS: Array<Tier> = [
  {id: 'premium', name: 'NotSoPremium', sku: DiscordSkus.USER_NOTSOPREMIUM, serverSlots: 0, perks: 9},
  {id: 'plus', name: 'NotSoPremium Plus', sku: DiscordSkus.USER_NOTSOPREMIUM_PLUS, serverSlots: 2, includes: 'NotSoPremium', perks: 5},
  // NotSoPremium Plus AI until 2026-11-12
  {id: 'max', name: 'NotSoPremium Max', sku: DiscordSkus.USER_NOTSOPREMIUM_MAX, serverSlots: 2, includes: 'NotSoPremium Plus', perks: 4},
];

// labels are `premium.column.<id>`
const TIER_COLUMNS: Array<TierId> = ['free', ...TIERS.map(tier => tier.id)];

interface ComparisonColumn {
  id: string,
  label: TranslationKey,
}

const TIER_TABLE_COLUMNS: Array<ComparisonColumn> = TIER_COLUMNS.map((id) => ({id, label: `premium.column.${id}` as TranslationKey}));

// `true`/`false` render as a check or a dash, translation keys as their text and anything else as-is, `{value, sub}` the
// value with a smaller line under it (what a week's credits buy). One value per column of its table
type CellText = TranslationKey | string;
type Cell = CellText | boolean | {value: CellText, sub: CellText};

// a group of rows, one value per column of the table it's in
interface ComparisonGroup {
  group: TranslationKey,
  icon: LucideIcon,
  rows: Array<{label: TranslationKey, values: ReadonlyArray<Cell>}>,
}

const COMPARISON: Array<ComparisonGroup> = [
  {
    group: 'premium.group.media',
    icon: FileUp,
    rows: [
      // free follows the caller's discord upload limit (nitro, server boosts), which the bot sends as `max_file_size`
      {label: 'premium.row.largest_file', values: ['premium.value.discord_limit_100', '200 MB', '200 MB', '200 MB']},
      {label: 'premium.row.file_lifetime', values: ['premium.value.days_14', 'premium.value.days_28', 'premium.value.days_28', 'premium.value.days_28']},
      {label: 'premium.row.download_quality', values: ['premium.value.up_to_720', 'premium.value.up_to_1080', 'premium.value.up_to_1440', 'premium.value.up_to_1440']},
      // premium jobs (the `high`/`medium` queues) get the api's MAX_ANIMATED_FRAMES_PREMIUM
      {label: 'premium.row.animated_frames', values: ['premium.value.frames_1080', 'premium.value.frames_2160', 'premium.value.frames_2160', 'premium.value.frames_2160']},
      // a still image's size before it's shrunk, the api's MAX_WIDTH and MAX_STILL_WIDTH_PREMIUM (premium jobs)
      {label: 'premium.row.still_size', values: ['2048px', '4096px', '4096px', '4096px']},
      {label: 'premium.row.image_fallback', values: [false, true, true, true]},
    ],
  },
  {
    group: 'premium.group.time',
    icon: Clock,
    rows: [
      // premium jobs go to the `high` queue, which only the premium rq worker pool takes (free ones go to `low`)
      {label: 'premium.row.queue', values: ['premium.value.shared', 'premium.value.priority', 'premium.value.priority', 'premium.value.priority']},
      // each media command's whole budget, downloading its links included (the api's `command_budget.py`)
      {label: 'premium.row.media', values: ['30s', '60s', '90s', '120s']},
      {label: 'premium.row.tag', values: ['40s', '70s', '100s', '130s']},
      {label: 'premium.row.code', values: ['15s', '30s', '45s', '45s']},
      {label: 'premium.row.daily_renders', values: [
        {value: 'premium.value.per_day_40', sub: 'premium.value.per_hour_15'},
        {value: 'premium.value.per_day_200', sub: 'premium.value.per_hour_50'},
        {value: 'premium.value.per_day_400', sub: 'premium.value.per_hour_100'},
        {value: 'premium.value.per_day_800', sub: 'premium.value.per_hour_200'},
      ]},
      {label: 'premium.row.daily_code', values: [
        {value: 'premium.value.code_day_10m', sub: 'premium.value.code_hour_5m'},
        {value: 'premium.value.code_day_100m', sub: 'premium.value.code_hour_20m'},
        {value: 'premium.value.code_day_150m', sub: 'premium.value.code_hour_40m'},
        {value: 'premium.value.code_day_250m', sub: 'premium.value.code_hour_80m'},
      ]},
    ],
  },
  {
    group: 'premium.group.commands',
    icon: Server,
    rows: [
      {label: 'premium.row.custom_commands', values: [false, true, true, true]},
      // `/settings set auto-embed`, their own links in servers that allow it (`UserSettings.auto_embed`)
      {label: 'premium.row.auto_embed', values: [false, true, true, true]},
      {label: 'premium.row.saved_fonts', values: [false, String(MAX_SAVED_FONTS_USER), String(MAX_SAVED_FONTS_USER), String(MAX_SAVED_FONTS_USER)]},
      {label: 'premium.row.server_slots', values: [false, ...TIERS.map(tier => tier.serverSlots ? String(tier.serverSlots) : false)]},
      // anyone can clone a few, plus and max more
      {label: 'premium.row.voice_clones', values: [String(MAX_VOICE_CLONES_FREE), String(MAX_VOICE_CLONES_FREE), String(MAX_VOICE_CLONES_PLUS), String(MAX_VOICE_CLONES_MAX)]},
    ],
  },
  {
    group: 'premium.group.ai',
    icon: Bot,
    rows: [
      // NotSoCredits packs let anyone use NotSoAI, Plus and Max also pay for it with their weekly credits
      {label: 'premium.row.notsoai', values: ['premium.value.credit_packs', 'premium.value.credit_packs', 'premium.value.weekly_credits', 'premium.value.weekly_credits']},
      {label: 'premium.row.ai_tags', values: ['premium.value.credit_packs', 'premium.value.credit_packs', 'premium.value.weekly_credits', 'premium.value.weekly_credits']},
      // the weekly credits with what they buy under them, all on NotSoAI or all on voices (`compare_credits_note`)
      {label: 'premium.row.weekly_credits', values: [
        false,
        false,
        {value: creditsLabel(CREDITS_WEEKLY_PREMIUM_PLUS), sub: 'premium.value.worth_plus'},
        {value: creditsLabel(CREDITS_WEEKLY_PREMIUM_MAX), sub: 'premium.value.worth_max'},
      ]},
      // the most a Max member's unused weeks bank
      {label: 'premium.row.credits_rollover', values: [false, false, false, 'premium.value.rollover_up_to']},
    ],
  },
  {
    group: 'premium.group.studio',
    icon: Layers,
    rows: [
      {label: 'premium.row.studio_documents', values: ['10', '100', '100', '100']},
      {label: 'premium.row.studio_templates', values: ['15', '200', '200', '200']},
      {label: 'premium.row.studio_hub', values: ['5', '50', '50', '50']},
      {label: 'premium.row.studio_storage', values: [
        {value: '100 MB', sub: 'premium.value.per_template_25'},
        {value: '2 GB', sub: 'premium.value.per_template_100'},
        {value: '2 GB', sub: 'premium.value.per_template_100'},
        {value: '2 GB', sub: 'premium.value.per_template_100'},
      ]},
    ],
  },
  {
    group: 'premium.group.games',
    icon: Gamepad2,
    rows: [
      {label: 'premium.row.game_tickets_mult', values: ['1×', '1.15×', '1.25×', '1.5×']},
      {label: 'premium.row.game_tickets_weekly', values: [false, '150', '300', '500']},
      {label: 'premium.row.game_shop_discount', values: [false, '15%', '15%', '15%']},
      {label: 'premium.row.game_vault', values: [false, 'premium.value.vault_t1', 'premium.value.vault_t2', 'premium.value.vault_t3']},
    ],
  },
];

// the premium servers table under the tiers': what one slot a member put on a server gives it (the api's
// `*_PREMIUM_FROM_SERVER` limits), next to none. Plus and Max slots only differ in NotSoAI, and NotSoAI messages and
// voice credits add up per slot (`compare_servers_note` says so)
const SERVER_TABLE_COLUMNS: Array<ComparisonColumn> = [
  {id: 'none', label: 'premium.server_column.none'},
  {id: 'plus', label: 'premium.server_column.plus'},
  {id: 'max', label: 'premium.server_column.max'},
];

const SERVER_COMPARISON: Array<ComparisonGroup> = [
  {
    group: 'premium.group.media',
    icon: FileUp,
    rows: [
      {label: 'premium.row.largest_file', values: ['premium.value.discord_limit', '100 MB', '100 MB']},
      // the api's `MAX_FILE_UPLOAD_EXPIRE_TIME_PREMIUM_FROM_SERVER`, a Max slot keeps them as long as premium users
      {label: 'premium.row.file_lifetime', values: ['premium.value.days_14', 'premium.value.days_21', 'premium.value.days_28']},
      {label: 'premium.row.download_quality', values: ['premium.value.up_to_720', 'premium.value.up_to_1080', 'premium.value.up_to_1080']},
      // a premium server's jobs go to the `medium` queue, which gets the premium frame and still size limits too
      {label: 'premium.row.animated_frames', values: ['premium.value.frames_1080', 'premium.value.frames_2160', 'premium.value.frames_2160']},
      {label: 'premium.row.still_size', values: ['2048px', '4096px', '4096px']},
      {label: 'premium.row.image_fallback', values: [false, true, true]},
    ],
  },
  {
    group: 'premium.group.time',
    icon: Clock,
    rows: [
      // a premium server's jobs go to the `medium` queue, between free's `low` and premium users' `high`
      {label: 'premium.row.queue', values: ['premium.value.shared', 'premium.value.medium_priority', 'premium.value.medium_priority']},
      {label: 'premium.row.media', values: ['30s', '45s', '45s']},
      {label: 'premium.row.tag', values: ['40s', '60s', '60s']},
      {label: 'premium.row.code', values: ['15s', '20s', '20s']},
      {label: 'premium.row.daily_renders', values: [
        {value: 'premium.value.per_day_40', sub: 'premium.value.per_hour_15'},
        {value: 'premium.value.per_day_50', sub: 'premium.value.per_hour_15'},
        {value: 'premium.value.per_day_50', sub: 'premium.value.per_hour_15'},
      ]},
      {label: 'premium.row.daily_code', values: [
        {value: 'premium.value.code_day_10m', sub: 'premium.value.code_hour_5m'},
        {value: 'premium.value.code_day_15m', sub: 'premium.value.code_hour_5m'},
        {value: 'premium.value.code_day_15m', sub: 'premium.value.code_hour_5m'},
      ]},
    ],
  },
  {
    group: 'premium.group.commands',
    icon: Server,
    rows: [
      {label: 'premium.server_perk.custom_commands', values: [false, true, true]},
      // `server set auto-embed`, the api's `GuildAutoEmbedSites`
      {label: 'premium.server_perk.auto_embed', values: [false, true, true]},
      // `server fonts add`, members with Manage Server
      {label: 'premium.row.saved_fonts', values: [false, String(MAX_SAVED_FONTS_SERVER), String(MAX_SAVED_FONTS_SERVER_MAX)]},
    ],
  },
  {
    group: 'premium.group.music',
    icon: Music,
    rows: [
      // the api's `MAX_MUSIC_QUEUE_AMOUNT` and `MAX_MUSIC_QUEUE_PREMIUM_AMOUNT`
      // the api's `MAX_MUSIC_QUEUE_PREMIUM_MAX_AMOUNT` with a Max slot
      {label: 'premium.server_perk.music_queue', values: ['premium.value.songs_100', 'premium.value.songs_1000', 'premium.value.songs_2000']},
      {label: 'premium.server_perk.music_247', values: [false, true, true]},
      // turning `pause_alone` off (the api's `update_music_settings`)
      {label: 'premium.row.music_alone', values: [false, true, true]},
      {label: 'premium.server_perk.music_playlists', values: [false, true, true]},
      {label: 'premium.server_perk.music_effects', values: [false, true, true]},
      // any speed or volume but 100% (the api's `control_guild_music`)
      {label: 'premium.row.music_speed_volume', values: [false, true, true]},
      {label: 'premium.row.music_crossfade', values: [false, true, true]},
    ],
  },
  {
    group: 'premium.group.ai',
    icon: Bot,
    rows: [
      // only Max slots give NotSoAI weekly credits, otherwise it's the credits members give it
      {label: 'premium.row.notsoai', values: ['premium.value.credit_packs', 'premium.value.credit_packs', 'premium.value.weekly_credits']},
      // any server can have the api's `MAX_SERVER_VOICE_CLONE_AMOUNT_FREE`, a slot's is what it adds (they stack, `compare_servers_note`)
      {label: 'premium.row.server_voices', values: [String(MAX_SERVER_VOICE_CLONES_FREE), String(MAX_SERVER_VOICE_CLONES), String(MAX_SERVER_VOICE_CLONES_MAX)]},
      // `CREDITS_WEEKLY_SERVER_AI_SLOT` (Max only) and `CREDITS_WEEKLY_SERVER_TTS_SLOT` (every slot), each its own
      // week that only buys its own thing, so what they buy adds up (`+`) instead of the tiers' `or`
      {label: 'premium.row.weekly_credits', values: [
        false,
        {value: 'premium.value.slot_credits_plus', sub: 'premium.value.worth_slot_plus'},
        {value: 'premium.value.slot_credits_max', sub: 'premium.value.worth_slot_max'},
      ]},
    ],
  },
];

// the credit numbers the perks and the credits section are written with, formatted for the reader's language. The page
// makes them once per render and hands them down, every translated table cell asking for its own was ~1,500 numbers
function creditVariables() {
  return {
    ai_message: formatNumber(CREDITS_AI_MESSAGE),
    tts_byte: formatNumber(CREDITS_PER_TTS_BYTE),
    max_credits: formatNumber(CREDITS_WEEKLY_PREMIUM_MAX),
    max_credits_label: creditsLabel(CREDITS_WEEKLY_PREMIUM_MAX),
    max_messages: formatNumber(creditsToMessages(CREDITS_WEEKLY_PREMIUM_MAX)),
    max_minutes: formatNumber(Math.round(creditsToSpeechHours(CREDITS_WEEKLY_PREMIUM_MAX) * 60)),
    max_rollover: formatNumber(CREDITS_ROLLOVER_PREMIUM_MAX),
    max_rollover_label: creditsLabel(CREDITS_ROLLOVER_PREMIUM_MAX),
    plus_credits: formatNumber(CREDITS_WEEKLY_PREMIUM_PLUS),
    plus_credits_label: creditsLabel(CREDITS_WEEKLY_PREMIUM_PLUS),
    plus_messages: formatNumber(creditsToMessages(CREDITS_WEEKLY_PREMIUM_PLUS)),
    plus_minutes: formatNumber(Math.round(creditsToSpeechHours(CREDITS_WEEKLY_PREMIUM_PLUS) * 60)),
    saved_fonts: formatNumber(MAX_SAVED_FONTS_USER),
    saved_fonts_server: formatNumber(MAX_SAVED_FONTS_SERVER),
    server_voice_credits: formatNumber(CREDITS_WEEKLY_SERVER_TTS_SLOT),
    server_voice_credits_label: creditsLabel(CREDITS_WEEKLY_SERVER_TTS_SLOT),
    slot_credits_label: creditsLabel(CREDITS_WEEKLY_SERVER_AI_SLOT),
    server_voice_minutes: formatNumber(Math.round(creditsToSpeechHours(CREDITS_WEEKLY_SERVER_TTS_SLOT) * 60)),
    server_voices: formatNumber(MAX_SERVER_VOICE_CLONES),
    server_voices_cap: formatNumber(MAX_SERVER_VOICE_CLONES_CAP),
    saved_fonts_server_cap: formatNumber(MAX_SAVED_FONTS_SERVER_CAP),
    voices_plus: formatNumber(MAX_VOICE_CLONES_PLUS),
    voices_max: formatNumber(MAX_VOICE_CLONES_MAX),
    slot_messages: formatNumber(SERVER_AI_MESSAGES_PER_SLOT),
    slot_messages_double: formatNumber(SERVER_AI_MESSAGES_PER_SLOT * 2),
  };
}

type CreditVariables = ReturnType<typeof creditVariables>;


function currentTierId(premiumType: number | undefined): TierId | null {
  switch (premiumType) {
    case UserPremiumTypes.NONE: return 'free';
    case UserPremiumTypes.PREMIUM: return 'premium';
    case UserPremiumTypes.PREMIUM_PLUS: return 'plus';
    // complimentary premium has everything max has
    case UserPremiumTypes.PREMIUM_FREE:
    case UserPremiumTypes.PREMIUM_MAX: return 'max';
  }
  return null;
}


export function PremiumPage() {
  const { user, login } = useAuth();
  const { t, rich, language } = useI18n();
  // the numbers are formatted for the language, so that's when they change
  const variables = useMemo(() => creditVariables(), [language]);
  const current = currentTierId(user?.premium_type);
  const location = useLocation();
  const inActivity = isDiscordActivityContext();

  const [ interval, setInterval ] = useState<BillingInterval>('month');
  const [ slotQuantity, setSlotQuantity ] = useState(1);
  const [ pendingKey, setPendingKey ] = useState<string | null>(null);
  const [ checkoutError, setCheckoutError ] = useState<string | null>(null);
  const [ checkoutIntent, setCheckoutIntent ] = useState<CheckoutIntent | null>(null);

  const { data: billing } = useMeBillingQuery(!!user && !inActivity);
  const checkoutMutation = useBillingCheckoutMutation();
  const [ hold, setHold ] = useState<PurchaseHold | null>(null);
  const refreshPurchases = useRefreshPurchases();
  const portalMutation = useBillingPortalMutation();

  const searchParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const rawBoostCommunity = searchParams.get('community');
  const boostCommunityId = (rawBoostCommunity && /^\d+$/.test(rawBoostCommunity)) ? rawBoostCommunity : undefined;

  // `/premium#premium-compare-servers` (or any section's id) jumps to it, also when the hash changes on the page
  useEffect(() => {
    const id = decodeHash(location.hash);
    if (id) {
      document.getElementById(id)?.scrollIntoView({block: 'start'});
    }
  }, [location.hash]);

  const startCheckout = async (key: string, body: Omit<BillingCheckoutRequest, 'return_url'>) => {
    if (inActivity) {
      return;
    }
    if (!user) {
      login('login-page', `${location.pathname}${location.search}${location.hash}`);
      return;
    }
    setCheckoutError(null);
    setPendingKey(key);
    try {
      const returnUrl = `${window.location.origin}${location.pathname}${location.search}`;
      const res = await checkoutMutation.mutateAsync({...body, provider: 'stripe', return_url: returnUrl});
      if (res.url) {
        window.location.assign(res.url);
      }
    } catch (error) {
      const reason = error instanceof ApiRequestError
        ? error.code === ApiErrorCodes.BILLING_SUBSCRIPTION_CONFLICT ? 'owned' : purchaseHold(error.body?.purchase_check)
        : null;
      if (reason) {
        setHold(reason);
        await refreshPurchases();
      } else {
        setCheckoutError(errorMessage(error, t('premium.billing.checkout_error')));
      }
    } finally {
      setPendingKey(null);
    }
  };

  const openPortal = async () => {
    if (inActivity) {
      return;
    }
    setCheckoutError(null);
    setPendingKey('portal');
    try {
      const res = await portalMutation.mutateAsync(window.location.href);
      if (res.url) {
        window.location.assign(res.url);
      }
    } catch (error) {
      setCheckoutError(errorMessage(error, t('premium.billing.checkout_error')));
    } finally {
      setPendingKey(null);
    }
  };

  const activePersonalSub = billing?.active_personal_subscription ?? null;

  const openCheckoutModal = (intent: CheckoutIntent) => {
    setCheckoutError(null);
    setHold(null);
    setCheckoutIntent(intent);
  };

  const closeCheckoutModal = () => {
    setCheckoutError(null);
    setCheckoutIntent(null);
  };

  const confirmStripeCheckout = (intent: CheckoutIntent) => {
    trackStoreClick(intent.stripeTrackItem, intent.stripeTrackPlace);
    void startCheckout(intent.key, intent.stripeRequest);
  };

  return (
    <>
      <header className='border-b border-line bg-surface'>
        <div className={cn('container-page grid gap-y-5 py-6 sm:py-10', !inActivity && 'lg:grid-cols-2 lg:gap-x-12')}>
          <div className='self-end'>
            <h1 className='mb-2 flex items-center gap-3 text-3xl font-semibold text-white sm:text-4xl'>
              <NotSoPremiumIcon tier='max' className='size-8'/>
              NotSoPremium
            </h1>
            <p className='max-w-prose text-pretty text-muted'>{t('premium.description')}</p>
          </div>
          {!inActivity && <PlanPrices/>}
          <div className='self-start'>
            <HowToSubscribe signedIn={!!user} inActivity={inActivity} billing={billing} pending={pendingKey === 'portal'} onOpenPortal={openPortal}/>
          </div>
        </div>
      </header>

      <div className='container-page pt-6 pb-16 sm:pt-9'>
        {user ? <PurchaseRecovery inActivity={inActivity}/> : null}

        {(!inActivity && !checkoutIntent && checkoutError) ? (
          <div role='alert' className='mb-6 rounded-lg border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger-text'>
            {checkoutError}
          </div>
        ) : null}

        <section id='premium-tiers' aria-labelledby='premium-tiers-title' className='mb-16 scroll-mt-24'>
          <div className='mb-4 flex flex-wrap items-center justify-between gap-3'>
            <h2 id='premium-tiers-title' className='text-lg font-semibold text-white sm:text-xl'>{t('premium.tiers')}</h2>
            {(!inActivity) ? (
              <BillingIntervalToggle interval={interval} onChange={setInterval}/>
            ) : null}
          </div>
          <div className='grid gap-6 lg:grid-cols-3'>
            {TIERS.map((tier) => (
              <TierCard
                key={tier.id}
                tier={tier}
                current={current === tier.id}
                variables={variables}
                interval={interval}
                inActivity={inActivity}
                activePersonalSub={activePersonalSub}
                disabled={pendingKey !== null}
                onSelect={openCheckoutModal}
                onOpenPortal={() => void openPortal()}
              />
            ))}
          </div>
          {/* a nod to NotSoSuper, the bot's original creator. english in every language, the pun is on the name */}
          <p className='mt-4 text-center text-sm italic text-subtle'>Isn’t this a NotSoSuper deal?</p>
        </section>

        <section id='premium-servers' aria-labelledby='premium-servers-title' className='mb-16 scroll-mt-24'>
          {/* how slots work, what they give a server is the comparison table at the bottom */}
          <div className={cn('card p-4 sm:p-6 md:p-8', (!inActivity) && 'grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_1fr]')}>
            <div>
              <h2 id='premium-servers-title' className='mb-2 flex items-center gap-3 text-2xl text-white'>
                <Server aria-hidden className='size-6 shrink-0 text-muted'/>{t('premium.servers.title')}
              </h2>
              <div className='max-w-3xl'>
                <p className='max-w-prose text-muted'>
                  {rich('premium.servers.description', {code: (chunk) => <code className='text-code'>{chunk}</code>})}
                </p>
                <p className='mt-3 max-w-prose text-muted'>{t('premium.servers.stacking', variables)}</p>
                <p className='mt-3 text-sm text-subtle'>{t('premium.servers.owning')}</p>
              </div>
              <a href='#premium-compare-servers' className='mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-text hover:underline'>
                {t('premium.servers.compare_link')}
                <ArrowRight className='size-4' aria-hidden/>
              </a>
            </div>
            {(!inActivity) ? (
              <CommunityMaxSlotCard
                interval={interval}
                quantity={slotQuantity}
                onQuantityChange={setSlotQuantity}
                boostCommunityId={boostCommunityId}
                disabled={pendingKey !== null}
                onSelect={openCheckoutModal}
              />
            ) : null}
          </div>
        </section>

        <CreditsSection
          variables={variables}
          inActivity={inActivity}
          disabled={pendingKey !== null}
          onSelect={openCheckoutModal}
        />

        <section id='premium-compare' aria-labelledby='premium-compare-title' className='scroll-mt-24'>
          <AnchorHeading id='premium-compare-title' sectionId='premium-compare'>{t('premium.compare')}</AnchorHeading>
          <ComparisonTable columns={TIER_TABLE_COLUMNS} groups={COMPARISON} current={current} variables={variables}/>
          <p className='mt-3 max-w-prose text-xs text-subtle'>{t('premium.compare_credits_note')}</p>
          <p className='mt-1 text-xs text-subtle'>
            {rich('premium.compare_note', {terms: (chunk) => <Link to={Routes.LEGAL_TERMS_OF_SERVICE} className='underline hover:text-muted'>{chunk}</Link>})}
          </p>
        </section>

        <section id='premium-compare-servers' aria-labelledby='premium-compare-servers-title' className='mt-12 scroll-mt-24'>
          <AnchorHeading id='premium-compare-servers-title' sectionId='premium-compare-servers'>{t('premium.compare_servers')}</AnchorHeading>
          <ComparisonTable columns={SERVER_TABLE_COLUMNS} groups={SERVER_COMPARISON} current={null} variables={variables}/>
          <p className='mt-3 max-w-prose text-xs text-subtle'>{t('premium.compare_servers_note', variables)}</p>
          <p className='mt-1 text-xs text-subtle'>{t('premium.compare_credits_note')}</p>
        </section>
      </div>

      {(!inActivity && checkoutIntent) ? (
        <CheckoutModal
          intent={checkoutIntent}
          signedIn={!!user}
          pending={pendingKey === checkoutIntent.key}
          error={checkoutError}
          hold={hold}
          onHold={setHold}
          onConfirmStripe={confirmStripeCheckout}
          onTrackDiscord={trackStoreClick}
          onClose={closeCheckoutModal}
        />
      ) : null}
    </>
  );
}


// a section heading that links to its own section (`/premium#premium-compare`), like the changelog's days, so it can be
// shared. The icon shows on hover and focus
function AnchorHeading({ id, sectionId, children }: {id: string, sectionId: string, children: ReactNode}) {
  return (
    <h2 id={id} className='section-label mb-4'>
      <a href={`#${sectionId}`} className='group inline-flex items-center gap-1.5 transition-colors hover:text-white'>
        {children}
        <Link2 className='size-3.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100' aria-hidden/>
      </a>
    </h2>
  );
}


// the store links open discord, where the checkout is, so a click on one is the last thing this site sees. `item` is
// what it was for (`store`, `premium`, `premium_plus`, `premium_max`, `credits_50k`) and `place` the part of the page
function trackStoreClick(item: string, place: string): void {
  trackEvent(AnalyticsEvents.STORE_CLICK, {item, place});
}


function PlanPrices() {
  const { t } = useI18n();
  return (
    <div className='lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center'>
      <table className='w-full text-right text-sm tabular-nums sm:text-base'>
        <caption className='caption-bottom pt-2 text-left text-xs text-pretty text-muted sm:text-sm'>{t('premium.prices.note')}</caption>
        <thead className='text-xs text-muted sm:text-sm'>
          <tr>
            <th scope='col' className='pb-2 text-left font-medium'>{t('premium.prices.plan')}</th>
            <th scope='col' className='pb-2 font-medium'>{t('premium.billing.monthly')}</th>
            <th scope='col' className='pb-2 font-medium'>{t('premium.billing.annual')}</th>
            <th scope='col' className='pb-2 font-medium'>{t('premium.prices.slots')}</th>
          </tr>
        </thead>
        <tbody className='font-semibold text-white'>
          {TIERS.map(({ id, serverSlots }) => (
            <tr key={id} className='border-y border-line-strong'>
              <th scope='row' className='py-2.5 text-left font-semibold'>
                <span className='flex items-center gap-1.5 sm:gap-2'>
                  <NotSoPremiumIcon tier={id} className='size-4 sm:size-5'/>
                  {t(`premium.column.${id}`)}
                </span>
              </th>
              <td>{formatUsd(TIER_PRICES_CENTS[id].month)}</td>
              <td>{formatUsd(TIER_PRICES_CENTS[id].year)}</td>
              <td>{serverSlots}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


function BillingIntervalToggle({ interval, onChange }: {interval: BillingInterval, onChange: (next: BillingInterval) => void}) {
  const { t } = useI18n();
  return (
    <div role='group' aria-label={t('premium.billing.interval')} className='inline-grid grid-cols-2 rounded-lg border border-line bg-surface p-1'>
      {(['month', 'year'] as const).map(period => (
        <button
          key={period}
          type='button'
          aria-pressed={interval === period}
          className={cn(
            'min-h-11 rounded-md px-3 text-sm font-semibold transition-colors sm:min-w-28',
            interval === period ? 'bg-warning-text text-surface' : 'text-muted hover:text-white',
          )}
          onClick={() => onChange(period)}
        >
          {t(period === 'month' ? 'premium.billing.monthly' : 'premium.billing.annual')}
        </button>
      ))}
    </div>
  );
}


function HowToSubscribe({
  signedIn,
  inActivity,
  billing,
  pending,
  onOpenPortal,
}: {
  signedIn: boolean,
  inActivity: boolean,
  billing?: {has_stripe_customer?: boolean},
  pending?: boolean,
  onOpenPortal?: () => void,
}) {
  const { t, rich } = useI18n();
  if (inActivity) {
    return (
      <div className='flex flex-col gap-4 sm:flex-row sm:items-center'>
        <div className='flex min-w-0 items-center gap-3 rounded-lg border border-warning/30 bg-warning/10 px-4 py-3 text-sm'>
          <Store className='size-5 shrink-0 text-warning-text' aria-hidden/>
          <span className='text-fg'>
            {rich('premium.how.store', {b: (chunk) => <span className='font-semibold text-white'>{chunk}</span>})}
          </span>
        </div>
        <a
          href={Urls.DISCORD_STORE}
          target='_blank'
          rel='noreferrer'
          className='btn btn-primary shrink-0 whitespace-nowrap'
          onClick={() => trackStoreClick('store', 'premium-header')}
        >
          {t('premium.how.open_store')}
        </a>
        {(signedIn) ? (
          <Link to={Routes.DASHBOARD_PREMIUM} className='btn btn-secondary shrink-0 whitespace-nowrap'>{t('premium.how.manage')}</Link>
        ) : (
          <Link to={`${Routes.FAQ}#premium`} className='btn btn-ghost shrink-0 whitespace-nowrap'>{t('premium.how.faq')}</Link>
        )}
      </div>
    );
  }

  return (
    <div className='flex flex-wrap items-center gap-3'>
      <a href='#premium-compare' className='btn btn-primary shrink-0 whitespace-nowrap'>
        {t('premium.compare')}
      </a>
      <a href='#premium-servers' className='btn btn-secondary shrink-0 whitespace-nowrap'>
        {t('premium.slots.title')}
      </a>
      {(signedIn && billing?.has_stripe_customer && onOpenPortal) ? (
        <button type='button' className='btn btn-secondary shrink-0 whitespace-nowrap' disabled={pending} onClick={onOpenPortal}>
          {t('premium.billing.manage')}
          <ExternalLink className='size-4' aria-hidden/>
        </button>
      ) : (signedIn) ? (
        <Link to={Routes.DASHBOARD_PREMIUM} className='btn btn-ghost shrink-0 whitespace-nowrap'>{t('premium.how.manage')}</Link>
      ) : (
        <Link to={`${Routes.FAQ}#premium`} className='btn btn-ghost shrink-0 whitespace-nowrap'>{t('premium.how.faq')}</Link>
      )}
    </div>
  );
}


function purchaseActivitySku(event: MouseEvent<HTMLAnchorElement>, sku: string, storeHref: string): void {
  const shell = currentShell();
  if (!shell?.startPurchase) {
    return;
  }
  event.preventDefault();
  void shell.startPurchase(sku).then((outcome) => {
    if (outcome === 'unavailable') {
      shell.openExternal(storeHref);
    }
  });
}

function TierCard({
  tier,
  current,
  variables,
  interval,
  inActivity,
  activePersonalSub,
  disabled,
  onSelect,
  onOpenPortal,
}: {
  tier: Tier,
  current: boolean,
  variables: CreditVariables,
  interval: BillingInterval,
  inActivity: boolean,
  activePersonalSub: Entitlement | null,
  disabled: boolean,
  onSelect: (intent: CheckoutIntent) => void,
  onOpenPortal: () => void,
}) {
  const { t, rich } = useI18n();
  const ai = tier.id === 'max';
  const prices = TIER_PRICES_CENTS[tier.id];
  const cents = (interval === 'year') ? prices.year : prices.month;
  const monthlyEquiv = Math.round(prices.year / 12);
  const suffix = t((interval === 'year') ? 'premium.billing.per_year' : 'premium.billing.per_month');
  const discordItem = (tier.id === 'premium') ? tier.id : `premium_${tier.id}`;

  return (
    <article
      className={cn(
        'card flex flex-col p-4 sm:p-6',
        (current) ? 'border-warning/60' : (ai) ? 'border-warning/40' : null,
      )}
    >
      <div className='mb-1 flex flex-wrap items-center justify-between gap-2'>
        <h3 className='flex items-center gap-2.5 text-xl font-semibold text-white'>
          <NotSoPremiumIcon tier={tier.id} className='size-5'/>
          {tier.name}
        </h3>
        {(current) ? <span className='chip bg-warning/15 text-xs text-warning-text'>{t('premium.tier.yours')}</span> : null}
      </div>
      <p className='mb-4 text-muted lg:min-h-12'>{t(`premium.${tier.id}.tagline`)}</p>
      <div className='mb-4 min-h-[3.5rem]'>
        <div className='flex items-baseline gap-1 tabular-nums'>
          <span className='text-3xl font-bold text-white'>{formatUsd(cents)}</span>
          <span className='text-sm text-muted'>{suffix}</span>
        </div>
        {!inActivity && (
          <p className='mt-1 text-sm text-muted tabular-nums'>
            {interval === 'year'
              ? t('premium.billing.annual_equiv', {price: formatUsd(monthlyEquiv)})
              : t('premium.billing.save', {price: formatUsd(prices.year), savings: formatUsd(12 * prices.month - prices.year)})}
          </p>
        )}
      </div>
      {(tier.includes) ? (
        <p className='mb-3 text-sm text-subtle'>
          {rich('premium.tier.includes', {b: (chunk) => <span className='text-fg'>{chunk}</span>}, {tier: tier.includes})}
        </p>
      ) : null}
      <ul className='mb-6 grid gap-3'>
        {Array.from({length: tier.perks}, (_, index) => {
          const key = `premium.${tier.id}.perk_${index + 1}` as TranslationKey;
          return <Perk key={key}>{t(key, variables)}</Perk>;
        })}
      </ul>
      <div className='mt-auto flex flex-col gap-2'>
        {(inActivity) ? (
          <a
            href={`${Urls.DISCORD_STORE}/${tier.sku}`}
            target='_blank'
            rel='noreferrer'
            className={cn('btn w-full', (ai) ? 'btn-primary' : 'btn-secondary')}
            onClick={(event) => {
              trackStoreClick((tier.id === 'premium') ? tier.id : `premium_${tier.id}`, 'premium-tiers');
              purchaseActivitySku(event, tier.sku, `${Urls.DISCORD_STORE}/${tier.sku}`);
            }}
          >
            {(current) ? t('premium.tier.view_store') : t('premium.tier.get', {tier: tier.name})}
          </a>
        ) : (activePersonalSub) ? (
          <>
            {(activePersonalSub.provider === EntitlementProviders.STRIPE) ? (
              <button
                type='button'
                disabled={disabled}
                className={cn('btn w-full', (ai) ? 'btn-primary' : 'btn-secondary')}
                onClick={onOpenPortal}
              >
                {t('premium.billing.manage')}
                <ExternalLink className='size-4' aria-hidden/>
              </button>
            ) : (
              <Link to={Routes.DASHBOARD_PREMIUM} className='btn btn-secondary w-full'>
                {t('premium.billing.active_via', {provider: entitlementProviderLabel(activePersonalSub.provider)})}
              </Link>
            )}
          </>
        ) : (
          <button
            type='button'
            disabled={disabled}
            className={cn('btn w-full', (ai) ? 'btn-primary' : 'btn-secondary')}
            onClick={() => onSelect({
              key: `premium:${tier.id}:${interval}`,
              title: tier.name,
              visual: {kind: 'tier', tier: tier.id},
              priceLabel: `${formatUsd(cents)}${suffix}`,
              billingDetail: (interval === 'year')
                ? t('premium.billing.annual_equiv', {price: formatUsd(monthlyEquiv)})
                : t('premium.billing.billed_monthly'),
              stripeRequest: {
                kind: 'premium',
                target_id: tier.id,
                interval,
              },
              stripeTrackItem: discordItem,
              stripeTrackPlace: 'premium-tiers-stripe',
              discord: {
                sku: tier.sku,
                trackItem: discordItem,
                trackPlace: 'premium-tiers',
                note: (interval === 'year')
                  ? t('premium.billing.method_discord_monthly', {price: `${formatUsd(prices.month)}${t('premium.billing.per_month')}`})
                  : undefined,
              },
            })}
          >
            {t('premium.tier.get', {tier: tier.name})}
          </button>
        )}
      </div>
    </article>
  );
}


function CommunityMaxSlotCard({
  interval,
  quantity,
  onQuantityChange,
  boostCommunityId,
  disabled,
  onSelect,
}: {
  interval: BillingInterval,
  quantity: number,
  onQuantityChange: (next: number) => void,
  boostCommunityId: string | undefined,
  disabled: boolean,
  onSelect: (intent: CheckoutIntent) => void,
}) {
  const { t } = useI18n();
  const unitCents = (interval === 'year') ? COMMUNITY_MAX_SLOT_ANNUAL_CENTS : COMMUNITY_MAX_SLOT_PRICE_CENTS;
  const totalCents = unitCents * quantity;
  const suffix = t((interval === 'year') ? 'premium.billing.per_year' : 'premium.billing.per_month');
  const quantitySummary = (quantity === 1)
    ? t('premium.slots.quantity_summary_one')
    : t('premium.slots.quantity_summary', {count: formatNumber(quantity)});

  return (
    <div className='flex flex-col rounded-lg border border-warning/40 bg-surface-2 p-3 sm:p-5'>
      <div className='flex flex-wrap items-baseline justify-between gap-2'>
        <h3 className='text-lg font-semibold text-white'>{t('premium.slots.title')}</h3>
        <span className='text-sm font-medium text-warning-text tabular-nums'>
          {t('premium.slots.per_slot', {price: `${formatUsd(unitCents)}${suffix}`})}
        </span>
      </div>
      <p className='mt-1.5 text-sm text-muted'>{t('premium.slots.tagline')}</p>
      <ul className='mt-4 grid gap-2'>
        <Perk>{t('premium.slots.perk_1')}</Perk>
        <Perk>{t('premium.slots.perk_2')}</Perk>
        <Perk>{t('premium.slots.perk_3')}</Perk>
      </ul>
      <div className='mt-5 flex flex-col gap-2 rounded-lg border border-line bg-surface px-3 py-2.5 min-[460px]:flex-row min-[460px]:items-center min-[460px]:justify-between'>
        <div className='flex items-center justify-between gap-2'>
          <span className='text-sm font-medium text-fg'>{t('premium.slots.quantity')}</span>
          <div className='inline-flex items-center gap-1'>
            <button
              type='button'
              aria-label={t('premium.slots.decrease')}
              disabled={quantity <= 1 || disabled}
              className='btn btn-ghost btn-sm min-h-9 min-w-9 px-2'
              onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            >
              <Minus className='size-4' aria-hidden/>
            </button>
            <span className='min-w-[1.5rem] text-center text-base font-semibold text-white tabular-nums'>{quantity}</span>
            <button
              type='button'
              aria-label={t('premium.slots.increase')}
              disabled={quantity >= 25 || disabled}
              className='btn btn-ghost btn-sm min-h-9 min-w-9 px-2'
              onClick={() => onQuantityChange(Math.min(25, quantity + 1))}
            >
              <Plus className='size-4' aria-hidden/>
            </button>
          </div>
        </div>
        <div className='shrink-0 text-right tabular-nums max-[460px]:flex max-[460px]:items-center max-[460px]:justify-between'>
          <div className='text-xs text-subtle'>{t('premium.slots.total')}</div>
          <div className='text-lg font-bold text-white'>{formatUsd(totalCents)}<span className='text-xs font-normal text-muted'>{suffix}</span></div>
        </div>
      </div>
      {(boostCommunityId) ? (
        <p className='mt-2.5 text-xs text-warning-text'>{t('premium.slots.boosting_note')}</p>
      ) : null}
      <button
        type='button'
        disabled={disabled}
        className='btn btn-primary mt-4 w-full'
        onClick={() => onSelect({
          key: `community_slot:${interval}:${quantity}:${boostCommunityId ?? ''}`,
          title: t('premium.slots.title'),
          subtitle: quantitySummary,
          visual: {kind: 'community_slot'},
          priceLabel: `${formatUsd(totalCents)}${suffix}`,
          billingDetail: t((interval === 'year') ? 'premium.billing.billed_annually' : 'premium.billing.billed_monthly'),
          stripeRequest: {
            kind: 'community_slot',
            target_id: COMMUNITY_MAX_SLOT_SKU,
            interval,
            quantity,
            community_id: boostCommunityId,
          },
          stripeTrackItem: 'community_max_slot',
          stripeTrackPlace: 'premium-servers-stripe',
        })}
      >
        {t('premium.billing.checkout')}
      </button>
    </div>
  );
}


function CreditsSection({
  variables,
  inActivity,
  disabled,
  onSelect,
}: {
  variables: CreditVariables,
  inActivity: boolean,
  disabled: boolean,
  onSelect: (intent: CheckoutIntent) => void,
}) {
  const { t, rich } = useI18n();
  return (
    <section id='premium-credits' aria-labelledby='premium-credits-title' className='mb-16 scroll-mt-24'>
      <div className='card grid gap-6 p-6 md:p-8 lg:grid-cols-[1fr_1.4fr]'>
        <div>
          <h2 id='premium-credits-title' className='mb-2 flex items-center gap-3 text-2xl text-white'>
            <Coins aria-hidden className='size-6 shrink-0 text-muted'/>{t('premium.credits.title')}
          </h2>
          <p className='text-muted'>{t('premium.credits.description', variables)}</p>
          <p className='mt-3 text-muted'>{t('premium.credits.packs')}</p>
          <ul className='mt-2 grid gap-2'>
            <Perk>{t('premium.credits.packs_1', variables)}</Perk>
            <Perk>{t('premium.credits.packs_2')}</Perk>
            <Perk>{rich('premium.credits.packs_3', {code: (chunk) => <code className='text-code'>{chunk}</code>}, variables)}</Perk>
          </ul>
        </div>
        <ul className='grid content-start gap-4 sm:grid-cols-2'>
          {CREDIT_PACKS.map((pack) => (
            <CreditPackCard
              key={pack.sku}
              pack={pack}
              inActivity={inActivity}
              disabled={disabled}
              onSelect={onSelect}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}


function CreditPackCard({
  pack,
  inActivity,
  disabled,
  onSelect,
}: {
  pack: CreditPack,
  inActivity: boolean,
  disabled: boolean,
  onSelect: (intent: CheckoutIntent) => void,
}) {
  const { t } = useI18n();
  // minutes under an hour and a half, half hours above
  const minutes = Math.round(creditsToSpeechHours(pack.credits) * 60);
  const hours = Math.round(minutes / 30) / 2;
  const priceLabel = formatUsd(pack.priceCents);
  const packTitle = t('premium.credits.pack_name', {amount: creditsLabel(pack.credits)});
  const packTrackItem = `credits_${creditsLabel(pack.credits).toLowerCase()}`;
  return (
    <li className='flex flex-col rounded-lg border border-line bg-surface-2 p-4'>
      <div className='mb-1 flex items-start justify-between gap-2'>
        <h3 className='font-semibold text-white'>{packTitle}</h3>
        {(pack.bonus) ? (
          <span className='chip shrink-0 bg-warning/15 text-xs text-warning-text'>{t('premium.credits.bonus', {percent: pack.bonus})}</span>
        ) : null}
      </div>
      <div className='mb-3 text-lg font-bold text-white tabular-nums'>{priceLabel}</div>
      <ul className='mb-4 grid gap-2'>
        <Perk>{t('premium.credits.pack_messages', {count: formatNumber(creditsToMessages(pack.credits))})}</Perk>
        <Perk>
          {(minutes < 90) ? t('premium.credits.pack_speech_minutes', {count: formatNumber(minutes)}) : t('premium.credits.pack_speech_hours', {count: formatNumber(hours)})}
        </Perk>
      </ul>
      <div className='mt-auto'>
        {(inActivity) ? (
          <a
            href={`${Urls.DISCORD_STORE}/${pack.sku}`}
            target='_blank'
            rel='noreferrer'
            className='btn btn-secondary btn-sm w-full'
            onClick={(event) => {
              trackStoreClick(packTrackItem, 'premium-credits');
              purchaseActivitySku(event, pack.sku, `${Urls.DISCORD_STORE}/${pack.sku}`);
            }}
          >
            {t('premium.credits.get')}
          </a>
        ) : (
          <button
            type='button'
            disabled={disabled}
            className='btn btn-secondary btn-sm w-full'
            onClick={() => onSelect({
              key: `credits:${pack.id}`,
              title: packTitle,
              subtitle: (pack.bonus) ? t('premium.credits.bonus', {percent: pack.bonus}) : undefined,
              visual: {kind: 'credits'},
              priceLabel,
              billingDetail: t('premium.billing.one_time'),
              stripeRequest: {
                kind: 'credits',
                target_id: pack.id,
              },
              stripeTrackItem: `credits_${pack.id}`,
              stripeTrackPlace: 'premium-credits-stripe',
              discord: {
                sku: pack.sku,
                trackItem: packTrackItem,
                trackPlace: 'premium-credits',
              },
            })}
          >
            {t('premium.credits.buy_for', {price: priceLabel})}
          </button>
        )}
      </div>
    </li>
  );
}


function Perk({ children }: {children: ReactNode}) {
  return (
    <li className='flex gap-2.5 text-sm text-fg'>
      <Check className='mt-0.5 size-4 shrink-0 text-success-text' aria-hidden/>
      <span>{children}</span>
    </li>
  );
}


// `current` highlights the reader's own column (the tiers' table). On phones the table scrolls sideways under its
// first column: the perk names stay put (on the card's own background, so the values pass behind them) and are kept
// narrow there, or they'd leave no room to see a value next to them
function ComparisonTable({ columns, groups, current, variables }: {
  columns: Array<ComparisonColumn>,
  groups: Array<ComparisonGroup>,
  current: string | null,
  variables: CreditVariables,
}) {
  const { t } = useI18n();
  return (
    <div className='card overflow-x-auto'>
      <table className='w-full min-w-[36rem] text-sm'>
        <thead>
          <tr className='border-b border-line text-left'>
            <th scope='col' className='sticky left-0 bg-surface px-4 py-3 font-medium text-muted max-sm:w-40'><span className='sr-only'>{t('premium.perk')}</span></th>
            {columns.map((column) => (
              <th
                key={column.id}
                scope='col'
                className={cn('px-4 py-3 text-center font-semibold', (current === column.id) ? 'text-warning-text' : 'text-white')}
              >
                {t(column.label)}
                {(current === column.id) ? <span className='block text-xs font-normal'>{t('premium.column.you')}</span> : null}
              </th>
            ))}
          </tr>
        </thead>
        {groups.map(({ group, icon: Icon, rows }) => (
          <tbody key={group} className='border-b border-line last:border-b-0'>
            <tr>
              <th scope='colgroup' colSpan={columns.length + 1} className='bg-surface-2 px-4 py-2 text-left'>
                <span className='section-label sticky left-4 flex w-fit items-center gap-2'>
                  <Icon className='size-3.5' aria-hidden/>
                  {t(group)}
                </span>
              </th>
            </tr>
            {rows.map((row) => (
              <tr key={row.label} className='border-t border-line/60'>
                <th scope='row' className='sticky left-0 bg-surface px-4 py-2.5 text-left font-normal text-fg max-sm:w-40'>{t(row.label)}</th>
                {row.values.map((value, index) => (
                  <td key={columns[index].id} className={cn('px-4 py-2.5 text-center whitespace-nowrap tabular-nums', (current === columns[index].id) && 'bg-warning/5')}>
                    <CellValue value={value} variables={variables}/>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}


function CellValue({ value, variables }: {value: Cell, variables: CreditVariables}) {
  const { t } = useI18n();
  // a cell's text: its translation when it's a key, as-is otherwise ('30s', '200 MB')
  const text = (cell: string) => (hasTranslation(cell)) ? t(cell, variables) : cell;
  if (value === true) {
    return <Check className='mx-auto size-4 text-success-text' aria-label={t('premium.included')}/>;
  }
  if (value === false) {
    return <Minus className='mx-auto size-4 text-subtle' aria-label={t('premium.not_included')}/>;
  }
  if (typeof value === 'object') {
    return (
      <>
        <span className='block text-fg'>{text(value.value)}</span>
        <span className='mt-0.5 block whitespace-normal text-xs text-subtle'>{text(value.sub)}</span>
      </>
    );
  }
  return <span className='text-fg'>{text(value)}</span>;
}
