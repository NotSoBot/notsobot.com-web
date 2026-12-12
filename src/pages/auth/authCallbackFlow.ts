// The callback's two one-use steps (AuthCallbackPage.tsx), kept outside React so nothing React does twice does them twice.
// The handoff check (consumeHandoff, src/auth/handoff.ts) empties this tab's pending handoff, and the code is one use at
// the api: a render React throws away before committing it (an interrupted transition) and StrictMode's second effect run
// would otherwise find the handoff gone ("sign-in didn't start") or redeem a code already redeemed ("sign-in failed"),
// although the first try worked
import { consumeHandoff } from '@/auth/handoff';


export type CallbackStart =
  // nothing to redeem: no code, or a state this tab isn't waiting for (a link from somewhere else, a reload, too old)
  | {kind: 'cancelled', state: string, returnTo: string}
  | {kind: 'not_started'}
  | {kind: 'redeem', code: string, state: string, returnTo: string};


const starts = new Map<string, CallbackStart>();

// what the callback's url (`?code=…&state=…`) asks for, checked once per url: asking again gives the first answer
export function startCallback(search: string, now: number = Date.now()): CallbackStart {
  let start = starts.get(search);
  if (!start) {
    const params = new URLSearchParams(search);
    const code = params.get('code');
    const state = params.get('state');
    const check = consumeHandoff(state, now);
    start = check.ok && state && params.get('cancelled') === '1'
      ? {kind: 'cancelled', state, returnTo: check.returnTo}
      : (check.ok && code && state) ? {kind: 'redeem', code, state, returnTo: check.returnTo} : {kind: 'not_started'};
    starts.set(search, start);
  }
  return start;
}


const redeems = new Map<string, Promise<string>>();

// the code traded for the session token, once: a second ask for the same code gets the first one's answer
export function redeemOnce(code: string, state: string, redeem: (code: string, state: string) => Promise<{token: string}>): Promise<string> {
  let promise = redeems.get(code);
  if (!promise) {
    promise = redeem(code, state).then(({ token }) => token);
    redeems.set(code, promise);
  }
  return promise;
}


// tests only
export function resetCallbackFlow(): void {
  starts.clear();
  redeems.clear();
}
