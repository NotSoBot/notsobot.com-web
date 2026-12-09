// What the sign-in handoff page (HandoffPage.tsx) shows and does next, from the link, the site's login and the code
// request. Pure, so every combination can be checked without a browser (handoffScreen.test.ts)
import type { AuthStatus, LoginOptions, LoginPlace } from '@/auth/AuthContext';
import { handoffCallbackUrl, handoffStateHash, type HandoffLink, type HandoffSite } from '@/auth/handoff';
import type { Language } from '@/i18n/languages';
import { SiteIds, siteOrigin } from '@/sites';


// the one-time code's request: not asked for yet, on its way, or it failed (the page offers to try again)
export type HandoffRequest = 'idle' | 'sending' | 'failed';

// `data-state` on the page: `disabled` (this build has no login), `bad_link`, `working` (logging in or asking for the
// code, a spinner) or `failed` (with Try again)
export type HandoffScreen = 'disabled' | 'bad_link' | 'working' | 'failed';

// what the page does now: nothing yet, send the tab to Discord, or ask the api for the code
export type HandoffStep = 'wait' | 'login' | 'request';


export interface HandoffInput {
  authEnabled: boolean,
  validLink: boolean,
  auth: AuthStatus,
  // `reauth=guilds`: through Discord again even when logged in
  reauth: boolean,
  request: HandoffRequest,
}


export function handoffScreen({ authEnabled, validLink, auth, reauth, request }: HandoffInput): HandoffScreen {
  if (!authEnabled) {
    return 'disabled';
  }
  if (!validLink) {
    return 'bad_link';
  }
  if (request === 'failed') {
    return 'failed';
  }
  // the stored login couldn't be checked (the api unreachable): there's nobody to hand over yet, and waiting for the
  // login would spin forever. A reauth goes to Discord whatever the check said
  if (request === 'idle' && auth === 'error' && !reauth) {
    return 'failed';
  }
  return 'working';
}


export function handoffStep({ authEnabled, validLink, auth, reauth, request }: HandoffInput): HandoffStep {
  if (!authEnabled || !validLink || request !== 'idle') {
    return 'wait';
  }
  if (auth === 'anonymous' || (reauth && auth !== 'loading')) {
    return 'login';
  }
  return (auth === 'authenticated') ? 'request' : 'wait';
}


// Only ask Discord for `guilds` when `reauth=guilds` explicitly requests the server list; initial handoff logins start with `identify` only.
export function handoffLoginOptions(reauth: boolean): LoginOptions | undefined {
  return (reauth) ? {scopes: ['guilds']} : undefined;
}


// each site's product name on the page (its strings' `{site}`), and the `login` place (Umami's `LoginStart`)
export const HANDOFF_SITE_NAMES: Readonly<Record<HandoffSite, string>> = Object.freeze({
  [SiteIds.GAMES]: 'NotSoGames',
  [SiteIds.STUDIO]: 'NotSoStudio',
  [SiteIds.FISH]: 'NotSoFishing',
  [SiteIds.SPACE]: 'NotSoSpace',
});

export const HANDOFF_LOGIN_PLACES: Readonly<Record<HandoffSite, LoginPlace>> = Object.freeze({
  [SiteIds.GAMES]: 'notsogames',
  [SiteIds.STUDIO]: 'notsostudio',
  [SiteIds.FISH]: 'notsofish',
  [SiteIds.SPACE]: 'notsospace',
});


// `POST /auth/handoff`'s body: a code for the link's site, bound to sha256(state)
export async function handoffCodeBody(link: HandoffLink): Promise<{target: HandoffSite, state_hash: string}> {
  return {target: link.site, state_hash: await handoffStateHash(link.state)};
}

// where the tab goes with the code: the link's site's callback, at the origin src/sites.ts has for it beside this one
// (production's, beta's or the dev server's), never a url from the link
export function handoffDestination(link: HandoffLink, language: Language, code: string): string {
  return handoffCallbackUrl(siteOrigin(link.site), language, code, link.state);
}
