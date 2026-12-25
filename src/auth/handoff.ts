// Shared across all five websites. Space receives a product id and a per-tab nonce.
// Only the requesting site holds the return path, and only a known origin can receive a code.
import { languagePath, splitLanguagePath, type Language } from '@/i18n/languages';
import { SiteIds, siteOrigin, type SiteId } from '@/sites';


const STORAGE_KEY = 'auth:handoff';
// as long as a Discord login can reasonably take (the api's own code lasts 60s once it's made)
export const HANDOFF_MAX_AGE = 15 * 60 * 1000;
// 32 random bytes, base64url
const STATE_PATTERN = /^[A-Za-z0-9_-]{32,128}$/;

export const HANDOFF_PATH = '/auth/handoff';
export const HANDOFF_CALLBACK_PATH = '/auth/callback';
// `/auth/handoff?site=notsobot|games|studio|fish`: the site that started it, where the code goes back to (`POST /auth/handoff`'s
// `target`). Always set: a link without one is a bad link
export const HANDOFF_SITE_PARAM = 'site';
// `/auth/handoff?reauth=guilds`: log in with Discord again for the `guilds` scope even when already logged in (the
// games site's server list needs it, "Sign in again")
export const HANDOFF_REAUTH_PARAM = 'reauth';

// the sites that sign in through notsospace.com
export type HandoffSite = Exclude<SiteId, typeof SiteIds.SPACE>;
export const HANDOFF_SITES: ReadonlyArray<HandoffSite> = Object.freeze([SiteIds.GAMES, SiteIds.STUDIO, SiteIds.FISH, SiteIds.NOTSOBOT]);


interface PendingHandoff {
  state: string,
  returnTo: string,
  at: number,
}

// notsospace.com's side: what a start url asks for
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
  if (!value?.startsWith('/') || /[\\\x00-\x1f\x7f]/.test(value) || value.startsWith('//')) {
    return '/';
  }
  const path = new URL(value, 'https://local.invalid').pathname;
  // Also reject paths that would become external after stripping a language prefix.
  if (/^\/(?:[a-z]{2}\/)?(?:\/|auth(?:\/|$))/i.test(path)) {
    return '/';
  }
  return value;
}


// Parse the pathname alone. On a localized home page, /es?x#y would otherwise
// be treated as a route named "es" under the router's existing /es basename.
export function handoffReturnLocation(value: string) {
  const url = new URL(sanitizeHandoffReturnTo(value), 'https://local.invalid');
  const { language, path } = splitLanguagePath(url.pathname);
  return {language, path: path + url.search + url.hash};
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


// what notsospace.com sends the api instead of the state itself: sha256, lowercase hex
export async function handoffStateHash(state: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(state));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}


// notsospace.com's handoff page for this site's state, in the starting site's language
export function handoffStartUrl(spaceOrigin: string, site: HandoffSite, language: Language, state: string, reauth: boolean = false): string {
  const url = new URL(languagePath(language, HANDOFF_PATH), spaceOrigin);
  url.searchParams.set('state', state);
  url.searchParams.set(HANDOFF_SITE_PARAM, site);
  if (reauth) {
    url.searchParams.set(HANDOFF_REAUTH_PARAM, 'guilds');
  }
  return url.toString();
}

// notsospace.com's side: a start url's query, null for a bad link (a state or a site missing or not one of ours)
export function readHandoffLink(search: string | URLSearchParams): HandoffLink | null {
  const params = (typeof search === 'string') ? new URLSearchParams(search) : search;
  const state = params.get('state');
  const site = params.get(HANDOFF_SITE_PARAM);
  if (!isHandoffState(state) || !isHandoffSite(site)) {
    return null;
  }
  return {state, site, reauth: params.get(HANDOFF_REAUTH_PARAM) === 'guilds'};
}

// notsospace.com's handoff page for a link without its `reauth` (where a login comes back to: asked for once, not twice)
export function handoffReturnPath(link: HandoffLink): string {
  const params = new URLSearchParams({state: link.state, [HANDOFF_SITE_PARAM]: link.site});
  return `${HANDOFF_PATH}?${params.toString()}`;
}

// the site's callback with the code, in notsospace.com's language
export function handoffCallbackUrl(siteOrigin: string, language: Language, code: string, state: string): string {
  const url = new URL(languagePath(language, HANDOFF_CALLBACK_PATH), siteOrigin);
  url.searchParams.set('code', code);
  url.searchParams.set('state', state);
  return url.toString();
}


const POPUP_KEY = 'auth:popup';
const fallbackPrompt: Record<Language, string> = {
  en: 'The sign-in window was blocked. Leave this page to sign in? Unsaved changes may be lost.',
  es: 'Se bloqueó la ventana de acceso. ¿Salir de esta página para iniciar sesión? Podrías perder los cambios sin guardar.',
  pt: 'A janela de login foi bloqueada. Sair desta página para entrar? Alterações não salvas podem ser perdidas.',
};

export interface SignInOptions {
  returnTo?: string,
  reauth?: boolean,
  switchAccount?: boolean,
  directDiscord?: boolean,
  popup?: boolean,
  replace?: boolean,
}

export function beginSignIn(site: HandoffSite, language: Language, options: SignInOptions = {}): void {
  const state = newHandoffState();
  const returnTo = sanitizeHandoffReturnTo(options.returnTo ?? (location.pathname + location.search + location.hash));
  const url = new URL(handoffStartUrl(siteOrigin(SiteIds.SPACE), site, language, state, options.reauth));
  if (options.directDiscord) url.searchParams.set('direct', 'discord');
  if (options.switchAccount) url.searchParams.set('switch', '1');

  // The callback runs on this product's origin. Its normal token store updates the
  // original tab via a storage event. No credentials or postMessages cross windows.
  if (options.popup) {
    const popup = window.open('about:blank', '_blank', 'popup,width=490,height=760');
    if (popup) {
      try {
        popup.opener = null;
        popup.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({state, returnTo, at: Date.now()}));
        popup.sessionStorage.setItem(POPUP_KEY, state);
        popup.location.replace(url.href);
        return;
      } catch {
        popup.close();
      }
    }
    if (!window.confirm(fallbackPrompt[language])) return;
  }
  saveHandoff(state, returnTo);
  if (options.replace) window.location.replace(url.href);
  else window.location.assign(url.href);
}

let closedPopupState: string | null = null;

export function closeSignInPopup(state: string): boolean {
  if (state && closedPopupState === state) {
    return true;
  }
  try {
    if (window.sessionStorage.getItem(POPUP_KEY) !== state) return false;
    window.sessionStorage.removeItem(POPUP_KEY);
    closedPopupState = state;
    window.close();
    return true;
  } catch {
    return false;
  }
}
