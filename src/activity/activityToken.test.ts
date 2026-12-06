import { describe, expect, it, vi } from 'vitest';

import { ActivityToken, MAX_RENEWALS, RENEW_GAP, type TokenStore } from './activityToken';


// `tokenStorage` as far as ActivityToken uses it: the site's api client dropping a token is `drop()`
function memoryStore(): TokenStore & {drop: () => void, listeners: number} {
  let value: string | null = null;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((listener) => listener());
  return {
    get: () => value,
    set: (token) => {
      if (token !== value) {
        value = token;
        emit();
      }
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    drop: () => {
      value = null;
      emit();
    },
    get listeners() {
      return listeners.size;
    },
  };
}

function make(signIn: () => Promise<string>) {
  const store = memoryStore();
  let now = 0;
  const token = new ActivityToken({store, signIn, now: () => now});
  return {store, token, advance: (ms: number) => {
    now += ms;
  }};
}

// lets the renewal's promise chain settle
const settle = () => new Promise((resolve) => setTimeout(resolve, 0));


describe('ActivityToken', () => {
  it('holds the token startup signed in with, and puts it in the site\'s storage', () => {
    const { store, token } = make(vi.fn());
    expect(token.get()).toBeNull();
    token.set('first');
    expect(token.get()).toBe('first');
    expect(store.get()).toBe('first');
  });

  it('signs in again when the site\'s api client drops it, and both get the new one', async () => {
    const signIn = vi.fn(async () => 'second');
    const { store, token } = make(signIn);
    token.set('first');
    store.drop();
    expect(signIn).toHaveBeenCalledTimes(1);
    await settle();
    expect(token.get()).toBe('second');
    expect(store.get()).toBe('second');
  });

  it('keeps the old one (and the site signed out) when signing in again fails', async () => {
    const { store, token } = make(vi.fn(async () => {
      throw new Error('refused');
    }));
    token.set('first');
    store.drop();
    await settle();
    expect(token.get()).toBe('first');
    expect(store.get()).toBeNull();
  });

  it('signs in once for drops that come while it is signing in', async () => {
    const signIn = vi.fn(async () => 'second');
    const { store, token } = make(signIn);
    token.set('first');
    store.drop();
    store.drop();
    await settle();
    expect(signIn).toHaveBeenCalledTimes(1);
  });

  it('waits RENEW_GAP between sign-ins and stops after MAX_RENEWALS a launch', async () => {
    let count = 0;
    const signIn = vi.fn(async () => `token ${++count}`);
    const { store, token, advance } = make(signIn);
    token.set('first');
    store.drop();
    await settle();
    // an api that keeps answering 401 doesn't keep it signing in
    store.drop();
    await settle();
    expect(signIn).toHaveBeenCalledTimes(1);
    for (let renewal = 2; renewal <= MAX_RENEWALS + 1; renewal++) {
      advance(RENEW_GAP);
      store.drop();
      await settle();
    }
    expect(signIn).toHaveBeenCalledTimes(MAX_RENEWALS);
  });

  it('says it is renewing from the drop until the new token is in, with the token set first', async () => {
    let finish: (token: string) => void = () => {};
    const { store, token } = make(() => new Promise<string>((resolve) => {
      finish = resolve;
    }));
    const seen: Array<[boolean, string | null]> = [];
    token.subscribeRenewing(() => seen.push([token.isRenewing(), store.get()]));
    token.set('first');
    expect(token.isRenewing()).toBe(false);
    store.drop();
    expect(token.isRenewing()).toBe(true);
    finish('second');
    await settle();
    expect(token.isRenewing()).toBe(false);
    // the settings screens never see "not renewing" with the site's token still gone
    expect(seen).toEqual([[true, null], [false, 'second']]);
  });

  it('stops saying it is renewing when the sign-in fails, and never for one it skips', async () => {
    const { store, token } = make(vi.fn(async () => {
      throw new Error('refused');
    }));
    const listener = vi.fn();
    token.subscribeRenewing(listener);
    token.set('first');
    store.drop();
    await settle();
    expect(token.isRenewing()).toBe(false);
    expect(listener).toHaveBeenCalledTimes(2);
    // too soon after the last one: skipped, nothing said
    store.set('first');
    store.drop();
    expect(token.isRenewing()).toBe(false);
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it('stops saying it is renewing once stopped', () => {
    const { store, token } = make(() => new Promise<string>(() => {}));
    token.set('first');
    store.drop();
    expect(token.isRenewing()).toBe(true);
    token.stop();
    expect(token.isRenewing()).toBe(false);
  });

  it('leaves another token put in storage alone', () => {
    const signIn = vi.fn(async () => 'second');
    const { store, token } = make(signIn);
    token.set('first');
    store.set('someone else');
    expect(signIn).not.toHaveBeenCalled();
    expect(token.get()).toBe('first');
  });

  it('does nothing more once stopped, also with a sign-in that was on its way', async () => {
    let finish: (token: string) => void = () => {};
    const signIn = vi.fn(() => new Promise<string>((resolve) => {
      finish = resolve;
    }));
    const { store, token } = make(signIn);
    token.set('first');
    store.drop();
    token.stop();
    expect(store.listeners).toBe(0);
    finish('second');
    await settle();
    expect(token.get()).toBe('first');
    expect(store.get()).toBeNull();
  });
});
