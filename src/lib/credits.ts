// NotSoCredits, what NotSoAI messages and cloned voices spend. These mirror notsobot.api's `utilities/constants/limits.py`
// (`CREDITS_*`) and `utilities/tools/credits.py` (`CREDITS_REFILL_SKUS`), keep them in sync.

import { DiscordSkus } from '@/lib/api/types';


// one NotSoAI message, what a cloned voice costs per byte of text, and ElevenLabs SFX / music per second
export const CREDITS_AI_MESSAGE = 75;
export const CREDITS_PER_TTS_BYTE = 4;
export const CREDITS_PER_SFX_SECOND = 600;
export const CREDITS_PER_MUSIC_SECOND = 225;
// every week (from Monday 00:00 UTC)
export const CREDITS_WEEKLY_PREMIUM_PLUS = 30_000;
export const CREDITS_WEEKLY_PREMIUM_MAX = 60_000;
// what's left of a Max week is banked, up to this many weeks' worth (the api's `CREDITS_ROLLOVER_WEEKS_PREMIUM_MAX`)
export const CREDITS_ROLLOVER_WEEKS_PREMIUM_MAX = 2;
export const CREDITS_ROLLOVER_PREMIUM_MAX = CREDITS_WEEKLY_PREMIUM_MAX * CREDITS_ROLLOVER_WEEKS_PREMIUM_MAX;
// for everyone in a server without Max of their own, per Max premium server slot on it
export const CREDITS_WEEKLY_SERVER_AI_SLOT = 25_000;
// what every Plus (or Max) slot adds for the server's own cloned voices only
export const CREDITS_WEEKLY_SERVER_TTS_SLOT = 7_500;

// the api's `MAX_VOICE_CLONE_AMOUNT_FREE`, `MAX_VOICE_CLONE_AMOUNT`, `MAX_VOICE_CLONE_AMOUNT_PREMIUM_MAX` and
// `MAX_SERVER_VOICE_CLONE_AMOUNT(_FREE)`. Anyone can clone (ZONOS3, free), premium gets more
export const MAX_VOICE_CLONES_FREE = 2;
export const MAX_VOICE_CLONES_PLUS = 5;
export const MAX_VOICE_CLONES_MAX = 10;
export const MAX_SERVER_VOICE_CLONES_FREE = 2;
export const MAX_SERVER_VOICE_CLONES = 5;
// the api's `MAX_SERVER_VOICE_CLONE_AMOUNT_PREMIUM_MAX`, what a Max member's slot adds (Plus ones add
// `MAX_SERVER_VOICE_CLONES`), every slot on a server stacks up to `MAX_SERVER_VOICE_CLONE_AMOUNT_CAP`
export const MAX_SERVER_VOICE_CLONES_MAX = 10;
export const MAX_SERVER_VOICE_CLONES_CAP = 50;

// NotSoAI messages a Max premium server slot gives a server each week
export const SERVER_AI_MESSAGES_PER_SLOT = Math.floor(CREDITS_WEEKLY_SERVER_AI_SLOT / CREDITS_AI_MESSAGE);

// roughly how fast a cloned voice speaks, for turning credits into time
const SPEECH_LETTERS_PER_SECOND = 14;

export const COMMUNITY_MAX_SLOT_SKU = 'community_max_slot';
export const COMMUNITY_MAX_SLOT_PRICE_CENTS = 399;
export const COMMUNITY_MAX_SLOT_ANNUAL_CENTS = 3999;

export const TIER_PRICES_CENTS: Record<'premium' | 'plus' | 'max', {month: number, year: number}> = {
  premium: {month: 399, year: 3999},
  plus: {month: 599, year: 5999},
  max: {month: 999, year: 9999},
};

export interface CreditPack {
  id: '50k' | '150k' | '325k' | '700k',
  credits: number,
  // extra credits over the smallest pack's price per credit, in percent
  bonus: number,
  priceCents: number,
  sku: string,
}

export const CREDIT_PACKS: ReadonlyArray<CreditPack> = [
  {id: '50k', credits: 50_000, bonus: 0, priceCents: 199, sku: DiscordSkus.USER_NOTSOCREDITS_50K},
  {id: '150k', credits: 150_000, bonus: 20, priceCents: 499, sku: DiscordSkus.USER_NOTSOCREDITS_150K},
  {id: '325k', credits: 325_000, bonus: 30, priceCents: 999, sku: DiscordSkus.USER_NOTSOCREDITS_325K},
  {id: '700k', credits: 700_000, bonus: 40, priceCents: 1999, sku: DiscordSkus.USER_NOTSOCREDITS_700K},
];

export function formatUsd(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}


export function creditsToMessages(credits: number): number {
  return Math.floor(credits / CREDITS_AI_MESSAGE);
}

export function creditsToSpeechHours(credits: number): number {
  return credits / CREDITS_PER_TTS_BYTE / SPEECH_LETTERS_PER_SECOND / 3600;
}

export function audioCreditCost(seconds: number, ratePerSecond: number): number {
  return Math.max(1, Math.ceil(Math.round(seconds * ratePerSecond * 1e6) / 1e6));
}

export function sfxCreditCost(seconds: number): number {
  return audioCreditCost(seconds, CREDITS_PER_SFX_SECOND);
}

export function musicCreditCost(seconds: number): number {
  return audioCreditCost(seconds, CREDITS_PER_MUSIC_SECOND);
}

// short labels like 50K or 1.5M for a pack's name
export function creditsLabel(credits: number): string {
  if (1_000_000 <= credits) {
    return `${Number((credits / 1_000_000).toFixed(1))}M`;
  }
  // one decimal for amounts like a server voice slot's 7,500 ("7.5K"), whole thousands stay "30K"
  return `${Number((credits / 1000).toFixed(1))}K`;
}
