// The Activity's api token (./activity.tsx): one holder for it instead of a ref beside the site's `tokenStorage`. The
// Activity's own requests, its socket's `hello` and the games half (src/activity/shell.ts `token`) read it from here,
// and it's in `tokenStorage` too for the site's api client (the Server and Your settings' dashboard pages).
// The site's api client drops a token that a request comes back 401 with (src/lib/api/client.ts), which inside the
// Activity left those pages signed out with nothing to sign in with (the dashboard's login would take Discord's frame to
// its login page). So when the stored token goes while this one's still held, it signs in again the way startup does
// (the proxy headers, no consent screen) and both get the new one. At most MAX_RENEWALS a launch and one every
// RENEW_GAP, so an api that keeps answering 401 can't keep it signing in.
// Whether a renewal is on its way is a store of its own (`isRenewing`, `subscribeRenewing`): the settings screens keep
// what they show through one instead of dropping to their signed-out card for a moment
//
// TODO(proxy-ticket): Discord's signed proxy header currently lasts 12h (`notsobot.api/utilities/tools/discord_proxy.py`).
// If very long sessions ever hit expired proxy headers before OAuth fallback, `sdk.commands.requestProxyTicketRefresh()`
// (requires `authenticate` + `embeddedSurfaces.length > 0`) can mint a fresh stateless ticket.


// what it needs of `tokenStorage` (src/auth/tokenStorage.ts)
export interface TokenStore {
  get: () => string | null,
  set: (token: string | null) => void,
  subscribe: (listener: () => void) => () => void,
}

export interface ActivityTokenDeps {
  store: TokenStore,
  // the header sign-in (`POST /auth/activity` without a code): the new token, throws when it's refused
  signIn: () => Promise<string>,
  log?: (text: string) => void,
  now?: () => number,
}

export const MAX_RENEWALS = 3;
export const RENEW_GAP = 30 * 1000;

// what a renewal came to (for the tests and the log): `skipped` when it isn't tried (none held, too many or too soon)
export type TokenRenewal = 'renewed' | 'failed' | 'skipped';


export class ActivityToken {
  private token: string | null = null;
  private unsubscribe: (() => void) | null = null;
  private renewing: Promise<TokenRenewal> | null = null;
  private renewals = 0;
  private lastRenewal = -Infinity;
  // bumped by `stop`: a renewal that finishes after it changes nothing
  private generation = 0;
  private renewingListeners = new Set<() => void>();

  constructor(private readonly deps: ActivityTokenDeps) {}

  get = (): string | null => this.token;

  // a renewal is on its way: the site's token is gone and the new one isn't there yet
  isRenewing = (): boolean => this.renewing !== null;

  subscribeRenewing = (listener: () => void): (() => void) => {
    this.renewingListeners.add(listener);
    return () => {
      this.renewingListeners.delete(listener);
    };
  };

  private setRenewing(pending: Promise<TokenRenewal> | null): void {
    if (pending === this.renewing) {
      return;
    }
    this.renewing = pending;
    for (const listener of this.renewingListeners) {
      listener();
    }
  }

  // signed in (startup, or a renewal): ours and the site's, and from here on the site dropping it signs in again
  set(token: string): void {
    this.token = token;
    this.deps.store.set(token);
    this.unsubscribe ??= this.deps.store.subscribe(this.onStore);
  }

  // the Activity's effect cleaned up: nothing more is renewed (a new run's `set` starts it again)
  stop(): void {
    this.generation += 1;
    this.unsubscribe?.();
    this.unsubscribe = null;
    this.setRenewing(null);
  }

  private onStore = (): void => {
    // only ours going: another token put there (another window's sign-in) is left alone
    if (this.token !== null && this.deps.store.get() === null) {
      void this.renew();
    }
  };

  renew(): Promise<TokenRenewal> {
    if (this.renewing) {
      return this.renewing;
    }
    const now = (this.deps.now ?? Date.now)();
    if (this.token === null || MAX_RENEWALS <= this.renewals || now - this.lastRenewal < RENEW_GAP) {
      this.deps.log?.(`token dropped by the site's api client, not signing in again (${this.renewals} renewals so far)`);
      return Promise.resolve('skipped');
    }
    this.renewals += 1;
    this.lastRenewal = now;
    const generation = this.generation;
    this.deps.log?.('token dropped by the site\'s api client, signing in again');
    const pending = this.deps.signIn().then((token): TokenRenewal => {
      if (generation !== this.generation) {
        return 'skipped';
      }
      this.set(token);
      this.deps.log?.('signed in again');
      return 'renewed';
    }, (error: unknown): TokenRenewal => {
      this.deps.log?.(`signing in again failed: ${String((error as Error)?.message ?? error).slice(0, 160)}`);
      return 'failed';
    }).finally(() => {
      if (this.renewing === pending) {
        this.setRenewing(null);
      }
    });
    this.setRenewing(pending);
    return pending;
  }
}
