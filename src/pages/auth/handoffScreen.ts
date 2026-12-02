// What the sign-in handoff page (HandoffPage.tsx) shows and does next, from the link, the site's login and the code
// request. Pure, so every combination can be checked without a browser (handoffScreen.test.ts)
import type { AuthStatus, LoginOptions } from '@/auth/AuthContext';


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
