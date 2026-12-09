// The sign-in handoff between the sites (notsogames-plan.md "Sign-in", domain-split-plan.md "Login"). notsogames.com and
// notsostudio.com never see Discord: their "Sign in with Discord" sends the tab to notsobot.com/auth/handoff with the
// site's id (`site`) and a nonce (`state`) it keeps in this tab's sessionStorage. notsobot.com logs in if it needs to,
// asks the api for a one-time code for that site bound to the user and sha256(state), and sends the tab back to that
// site's /auth/callback (its origin from src/sites.ts, never from the link) with the code and the state. The callback
// only redeems a code whose state is the one this tab is waiting for (`consumeHandoff`), so nobody can send a link that
// signs a visitor in to their account, and the long-lived token never goes in a url: the redeem answers with it.
// Plain functions, the same file in all three repos (notsobot.com-web, notsogames.com-web and notsostudio.com-web,
// src/auth/handoff.ts): notsobot.com's page is its src/pages/auth/HandoffPage.tsx, the callbacks notsogames.com's
// src/games/pages/AuthCallbackPage.tsx and notsostudio.com's src/pages/AuthCallbackPage.tsx
import { languagePath, type Language } from '@/i18n/languages';
import { SiteIds, type SiteId } from '@/sites';


const STORAGE_KEY = 'auth:handoff';
// as long as a Discord login can reasonably take (the api's own code lasts 60s once it's made)
export const HANDOFF_MAX_AGE = 15 * 60 * 1000;
// 32 random bytes, base64url
const STATE_PATTERN = /^[A-Za-z0-9_-]{32,128}$/;

export const HANDOFF_PATH = '/auth/handoff';
export const HANDOFF_CALLBACK_PATH = '/auth/callback';
// `/auth/handoff?site=games|studio`: the site that started it, where the code goes back to (`POST /auth/handoff`'s
// `target`). Always set: a link without one is a bad link
export const HANDOFF_SITE_PARAM = 'site';
// `/auth/handoff?reauth=guilds`: log in with Discord again for the `guilds` scope even when already logged in (the
// games site's server list needs it, "Sign in again")
export const HANDOFF_REAUTH_PARAM = 'reauth';

// the sites that sign in through notsobot.com
export type HandoffSite = Exclude<SiteId, typeof SiteIds.NOTSOBOT>;
export const HANDOFF_SITES: ReadonlyArray<HandoffSite> = Object.freeze([SiteIds.GAMES, SiteIds.STUDIO, SiteIds.FISH, SiteIds.SPACE]);


interface PendingHandoff {
  state: string,
  returnTo: string,
  at: number,
}

// notsobot.com's side: what a start url asks for
export interface HandoffLink {
  state: string,
  site: HandoffSite,
  reauth: boolean,
}


export function isHandoffState(value: unknown): value is string {
  return typeof value === 'string' && STATE_PATTERN.test(value);
}

export function isHandoffSite(value: unknown): value is HandoffSite {
  return typeof value === 'string' && (HANDOFF_SITES as ReadonlyArray<string>).includes(value);
}

export function newHandoffState(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}


// a path on this site to come back to: never another origin, never the auth pages (they'd loop)
export function sanitizeHandoffReturnTo(value: string | null | undefined): string {
  if (!value || !value.startsWith('/') || value.startsWith('//') || value.startsWith('/\\') || /^(\/[a-z]{2})?\/auth(\/|$)/i.test(value)) {
    return '/';
  }
  return value;
}


// the one this tab is waiting for, replacing any before it
export function saveHandoff(state: string, returnTo: string, now: number = Date.now()): void {
  const pending: PendingHandoff = {state, returnTo: sanitizeHandoffReturnTo(returnTo), at: now};
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(pending));
  } catch {
    // storage unavailable: the callback refuses it, like a link from somewhere else
  }
}


// One use: whether `state` is the handoff this tab started (and recently), with where to go after. Anything else (no
// handoff waiting, another state, too old, storage that throws) is refused
export function consumeHandoff(state: string | null, now: number = Date.now()): {ok: true, returnTo: string} | {ok: false} {
  let pending: PendingHandoff | null = null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    window.sessionStorage.removeItem(STORAGE_KEY);
    pending = (raw) ? JSON.parse(raw) as PendingHandoff : null;
  } catch {
    return {ok: false};
  }
  if (!pending || !isHandoffState(state) || pending.state !== state || typeof pending.at !== 'number' || HANDOFF_MAX_AGE < now - pending.at || now < pending.at) {
    return {ok: false};
  }
  return {ok: true, returnTo: sanitizeHandoffReturnTo(pending.returnTo)};
}


// what notsobot.com sends the api instead of the state itself: sha256, lowercase hex
export async function handoffStateHash(state: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(state));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}


// notsobot.com's handoff page for this site's state, in the starting site's language
export function handoffStartUrl(notsobotOrigin: string, site: HandoffSite, language: Language, state: string, reauth: boolean = false): string {
  const url = new URL(languagePath(language, HANDOFF_PATH), notsobotOrigin);
  url.searchParams.set('state', state);
  url.searchParams.set(HANDOFF_SITE_PARAM, site);
  if (reauth) {
    url.searchParams.set(HANDOFF_REAUTH_PARAM, 'guilds');
  }
  return url.toString();
}

// notsobot.com's side: a start url's query, null for a bad link (a state or a site missing or not one of ours)
export function readHandoffLink(search: string | URLSearchParams): HandoffLink | null {
  const params = (typeof search === 'string') ? new URLSearchParams(search) : search;
  const state = params.get('state');
  const site = params.get(HANDOFF_SITE_PARAM);
  if (!isHandoffState(state) || !isHandoffSite(site)) {
    return null;
  }
  return {state, site, reauth: params.get(HANDOFF_REAUTH_PARAM) === 'guilds'};
}

// notsobot.com's handoff page for a link without its `reauth` (where a login comes back to: asked for once, not twice)
export function handoffReturnPath(link: HandoffLink): string {
  const params = new URLSearchParams({state: link.state, [HANDOFF_SITE_PARAM]: link.site});
  return `${HANDOFF_PATH}?${params.toString()}`;
}

// the site's callback with the code, in notsobot.com's language
export function handoffCallbackUrl(siteOrigin: string, language: Language, code: string, state: string): string {
  const url = new URL(languagePath(language, HANDOFF_CALLBACK_PATH), siteOrigin);
  url.searchParams.set('code', code);
  url.searchParams.set('state', state);
  return url.toString();
}
