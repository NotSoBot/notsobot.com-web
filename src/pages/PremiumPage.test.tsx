import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { advance } from '@/test/renderHook';
import { isDiscordActivityContext } from '@/activity/context';
import { ACTIVITY_SHELL_VERSION } from '@/activity/shell';
import { AuthContext, type AuthContextValue } from '@/auth/AuthContext';
import { Urls } from '@/config';
import { loadDashboardText, loadDictionary, setActiveLanguage } from '@/i18n/translate';
import { api, ApiErrorCodes, ApiRequestError, type UserMe } from '@/lib/api';
import { DiscordSkus, EntitlementProviders } from '@/lib/api/types';
import { COMMUNITY_MAX_SLOT_SKU } from '@/lib/credits';
import { entitlementProviderLabel, entitlementTierLabel } from '@/pages/dashboard/premium';

import { PremiumPage } from './PremiumPage';


let root: Root | null = null;
let container: HTMLDivElement | null = null;

function makeAuthValue(overrides: Partial<AuthContextValue> = {}): AuthContextValue {
  return {
    status: 'anonymous',
    user: null,
    token: null,
    isAuthenticated: false,
    loggedOut: false,
    login: vi.fn(),
    loginWithDiscord: vi.fn(),
    logout: vi.fn(async () => {}),
    completeLogin: vi.fn(),
    retry: vi.fn(),
    ...overrides,
  };
}

function renderPremiumPage(initialEntry = '/premium', auth: AuthContextValue = makeAuthValue()) {
  const client = new QueryClient({defaultOptions: {queries: {retry: false}}});
  act(() => {
    root!.render(
      <QueryClientProvider client={client}>
        <AuthContext.Provider value={auth}>
          <MemoryRouter initialEntries={[initialEntry]}>
            <PremiumPage/>
          </MemoryRouter>
        </AuthContext.Provider>
      </QueryClientProvider>,
    );
  });
}

beforeAll(async () => {
  setActiveLanguage('en', await loadDictionary('en'));
});

beforeEach(() => {
  vi.spyOn(globalThis, 'fetch').mockImplementation(async input => {
    if (String(input).endsWith('/billing/catalog')) return Response.json({telegram_stars: []});
    throw new Error('Unexpected request ' + input);
  });
  delete window.__nsbActivityShell;
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  delete window.__nsbActivityShell;
  if (root) {
    act(() => root!.unmount());
    root = null;
  }
  container?.remove();
  container = null;
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('Purchase recovery', () => {
  const auth = makeAuthValue({
    status: 'authenticated', token: 'buyer', isAuthenticated: true, user: {id: '42', premium_type: 0} as UserMe,
  });

  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(api, 'fetchMeBilling').mockResolvedValue({
      active_community_slots: 0, active_personal_subscription: null, has_stripe_customer: true,
      managed_payments: false, overlap_notice: null, recent_orders: [], stripe_configured: true,
    });
  });

  it('verifies the exact order ID and waits for a paid response before confirming', async () => {
    const verify = vi.spyOn(api, 'verifyBillingCheckout').mockResolvedValueOnce({status: 'pending'}).mockResolvedValue({status: 'paid'});
    renderPremiumPage('/premium?checkout=success&order_id=1900000000000000001', auth);
    await advance(10);
    expect(verify).toHaveBeenCalledWith('1900000000000000001');
    expect(container!.textContent).toContain('still processing');
    expect(container!.textContent).not.toContain('Payment confirmed');
    await advance(4100);
    expect(container!.textContent).toContain('Payment confirmed');
    expect(api.fetchMeBilling).toHaveBeenCalledTimes(2);
    await advance(5000);
    expect(verify).toHaveBeenCalledTimes(2);
  });

  it('does not trust a success query parameter without an order', async () => {
    const verify = vi.spyOn(api, 'verifyBillingCheckout');
    renderPremiumPage('/premium?checkout=success', auth);
    await advance(10);
    expect(verify).not.toHaveBeenCalled();
    expect(container!.textContent).toContain('couldn’t verify');
  });

  it('checks linked purchases before enabling Discord and stops after recovering a refill', async () => {
    const check = vi.spyOn(api, 'checkBillingPurchase').mockResolvedValue({status: 'restored'});
    renderPremiumPage('/premium', auth);
    await advance(10);
    act(() => [...document.querySelectorAll('button')].find((btn) => btn.textContent?.includes('Buy for $1.99'))!.click());
    const dialog = document.querySelector('[role="dialog"]')!;
    act(() => dialog.querySelectorAll<HTMLButtonElement>('[role="radio"]')[1].click());
    expect(dialog.querySelector('a')).toBeNull();
    await advance(20);
    expect(check.mock.calls[0]?.[0]).toBe(DiscordSkus.USER_NOTSOCREDITS_50K);
    expect(dialog.querySelector('a')).toBeNull();
    expect(dialog.textContent).toContain('restored your previous purchase');
    expect(api.fetchMeBilling).toHaveBeenCalledTimes(2);
  });

  it('refreshes the account when the Stripe checkout check finds a subscription', async () => {
    vi.spyOn(api, 'createBillingCheckout').mockRejectedValue(new ApiRequestError(409, {
      code: ApiErrorCodes.BILLING_SUBSCRIPTION_CONFLICT, message: 'Already subscribed', status: 409,
    }));
    renderPremiumPage('/premium', auth);
    await advance(10);
    act(() => [...document.querySelectorAll('button')].find((btn) => btn.textContent?.includes('Get NotSoPremium Max'))!.click());
    const dialog = document.querySelector('[role="dialog"]')!;
    act(() => dialog.querySelector<HTMLButtonElement>('[data-modal-footer] button')!.click());
    await advance(20);
    expect(dialog.textContent).toContain('already have a Premium subscription');
    expect(dialog.textContent).not.toContain('Continue to Stripe');
    expect(api.fetchMeBilling).toHaveBeenCalledTimes(2);
  });

  it('restores from the current session, refreshes billing and allows retry on failure', async () => {
    const restore = vi.spyOn(api, 'restoreBillingPurchases').mockRejectedValueOnce(new Error()).mockResolvedValue({status: 'synced'});
    renderPremiumPage('/premium', auth);
    await advance(10);
    const button = [...document.querySelectorAll('button')].find((btn) => btn.textContent?.includes('Restore purchases'))!;
    act(() => button.click());
    await advance(10);
    expect(container!.textContent).toContain('couldn’t check all your purchases');
    act(() => button.click());
    await advance(10);
    expect(restore).toHaveBeenCalledTimes(2);
    expect(container!.textContent).toContain('Purchases are up to date');
    expect(api.fetchMeBilling).toHaveBeenCalledTimes(3);
  });

  it('keeps Stripe out of the Discord Activity, even for a signed-in buyer', async () => {
    window.__nsbActivityShell = {version: ACTIVITY_SHELL_VERSION, openExternal: vi.fn()} as never;
    const verify = vi.spyOn(api, 'verifyBillingCheckout');
    renderPremiumPage('/premium?checkout=success&order_id=123', auth);
    await advance(10);
    expect(verify).not.toHaveBeenCalled();
    expect(container!.textContent).toContain('Restore purchases');
    expect(container!.textContent).not.toContain('Stripe');
  });
});

describe('PremiumPage multi-provider billing', () => {
  it('compares both web prices and included slots before the visitor chooses a billing period', () => {
    renderPremiumPage();

    const summary = container!.querySelector('header table')!;
    const rows = [...summary.querySelectorAll('tr')].map(row => [...row.cells].map(cell => cell.textContent));
    expect(rows).toEqual([
      ['Plan', 'Monthly', 'Annual', 'Server slots'],
      ['Premium', '$3.99', '$39.99', '0'],
      ['Plus', '$5.99', '$59.99', '2'],
      ['Max', '$9.99', '$99.99', '2'],
    ]);
    expect(summary.textContent).toContain('USD');
    const cards = container!.querySelectorAll('#premium-tiers article');
    for (const [index, savings] of ['$7.89', '$11.89', '$19.89'].entries()) {
      expect(cards[index].textContent).toContain(`${rows[index + 1][1]}/mo`);
      expect(cards[index].textContent).toContain(`${rows[index + 1][2]}/yr · Save ${savings}`);
    }
  });

  it('renders clean cards on web and opens a Stripe-default payment modal on Buy', () => {
    renderPremiumPage();

    const text = document.body.textContent ?? '';
    expect(text).toContain('$3.99');
    expect(text).toContain('$5.99');
    expect(text).toContain('$9.99');
    expect(text).toContain('$1.99');
    expect(text).toContain('$4.99');
    expect(text).toContain('$19.99');
    expect(text).toContain('Community Max Slots');
    expect(text).not.toContain('Pay via Discord');

    // Open payment method modal from the $1.99 NotSoCredits card
    const buy199Btn = [...document.querySelectorAll('button')].find((btn) => btn.textContent?.includes('Buy for $1.99'));
    expect(buy199Btn).toBeDefined();
    act(() => {
      buy199Btn!.click();
    });

    const dialog = document.querySelector('[role="dialog"]');
    expect(dialog).not.toBeNull();
    expect(dialog!.querySelector('[data-checkout-visual="credits"]')).not.toBeNull();
    expect(dialog!.textContent).toContain('Choose how to pay');
    expect(dialog!.textContent).toContain('50K NotSoCredits');
    expect(dialog!.textContent).toContain('$1.99');

    const radios = [...dialog!.querySelectorAll('[role="radio"]')];
    expect(radios).toHaveLength(2);
    expect(radios[0].getAttribute('aria-checked')).toBe('true');
    expect(radios[0].textContent).toContain('Stripe');
    expect(radios[1].getAttribute('aria-checked')).toBe('false');
    expect(radios[1].textContent).toContain('Discord');
    expect(dialog!.textContent).toContain('Sign in to pay with Stripe');

    // Switch to Discord inside the modal
    act(() => {
      (radios[1] as HTMLButtonElement).click();
    });

    expect(radios[0].getAttribute('aria-checked')).toBe('false');
    expect(radios[1].getAttribute('aria-checked')).toBe('true');
    const discordLink = dialog!.querySelector('a');
    expect(discordLink).not.toBeNull();
    expect(discordLink!.textContent).toContain('Continue to Discord Store');
    expect(discordLink!.getAttribute('href')).toBe(`${Urls.DISCORD_STORE}/${DiscordSkus.USER_NOTSOCREDITS_50K}`);
  });

  it('shows annual pricing on web tiers with Discord monthly note in the modal, and hides Discord on Community Max Slots', () => {
    renderPremiumPage();

    const annualBtn = [...document.querySelectorAll('button')].find((btn) => btn.textContent?.includes('Annual'));
    expect(annualBtn).toBeDefined();
    act(() => {
      annualBtn!.click();
    });

    const cards = container!.querySelectorAll('#premium-tiers article');
    for (const [index, price] of ['$39.99', '$59.99', '$99.99'].entries()) {
      expect(cards[index].textContent).toContain(`${price}/yr`);
      expect(cards[index].textContent).toContain('/mo billed annually');
    }

    // Open modal for Annual NotSoPremium Max
    const getMaxBtn = [...document.querySelectorAll('button')].find((btn) => btn.textContent?.includes('Get NotSoPremium Max'));
    expect(getMaxBtn).toBeDefined();
    act(() => {
      getMaxBtn!.click();
    });

    let dialog = document.querySelector('[role="dialog"]');
    expect(dialog).not.toBeNull();
    expect(dialog!.querySelector('[data-checkout-visual="tier-max"]')).not.toBeNull();
    expect(dialog!.textContent).toContain('$99.99/yr');
    expect(dialog!.textContent).toContain('Monthly billing on Discord ($9.99/mo)');
    expect(dialog!.querySelectorAll('[role="radio"]')).toHaveLength(2);

    const closeBtn = dialog!.querySelector('button[aria-label]') as HTMLButtonElement | null;
    expect(closeBtn).not.toBeNull();
    act(() => {
      closeBtn!.click();
    });

    // Increase Community Max Slots to 2 and open Checkout modal (Stripe only)
    const incBtn = document.querySelector('button[aria-label="Increase slots"]') as HTMLButtonElement | null;
    expect(incBtn).not.toBeNull();
    act(() => {
      incBtn!.click();
    });
    expect(document.body.textContent).toContain('$79.98');

    const slotCheckoutBtn = [...document.querySelectorAll('button')].find((btn) => btn.textContent?.includes('Continue to Checkout'));
    expect(slotCheckoutBtn).toBeDefined();
    act(() => {
      slotCheckoutBtn!.click();
    });

    dialog = document.querySelector('[role="dialog"]');
    expect(dialog).not.toBeNull();
    expect(dialog!.querySelector('[data-checkout-visual="community-slot"]')).not.toBeNull();
    expect(dialog!.textContent).toContain('Community Max Slots');
    expect(dialog!.textContent).toContain('2 slots');
    expect(dialog!.textContent).toContain('$79.98/yr');
    expect(dialog!.querySelectorAll('[role="radio"]')).toHaveLength(1);
  });

  it('hides Stripe checkout, annual toggle, checkout modal, and Community Max Slot web purchase inside Discord Activity', () => {
    window.__nsbActivityShell = {
      version: ACTIVITY_SHELL_VERSION,
      startPurchase: vi.fn(async () => 'purchased' as const),
      openExternal: vi.fn(),
    } as never;

    renderPremiumPage();

    const text = document.body.textContent ?? '';
    expect(text).not.toContain('Continue to Checkout');
    expect(text).not.toContain('$39.99');
    expect(container!.querySelector('header table')).toBeNull();
    expect(container!.querySelector('#premium-tiers [aria-pressed]')).toBeNull();
    expect(text).not.toContain('Buy for $1.99');
    expect(text).toContain('Get NotSoPremium');
    expect(document.querySelector('[role="dialog"]')).toBeNull();

    const activityTierLink = [...document.querySelectorAll('a')].find((link) => link.textContent?.includes('Get NotSoPremium'));
    expect(activityTierLink).toBeDefined();
    act(() => {
      activityTierLink!.click();
    });
    expect(document.querySelector('[role="dialog"]')).toBeNull();
  });

  it('detects Discord Activity hosts and partial shells without startPurchase', () => {
    expect(isDiscordActivityContext('1234567890.discordsays.com')).toBe(true);
    expect(isDiscordActivityContext('notsobot.com')).toBe(false);

    window.__nsbActivityShell = {
      version: ACTIVITY_SHELL_VERSION,
      openExternal: vi.fn(),
    } as never;

    renderPremiumPage();

    const text = document.body.textContent ?? '';
    expect(text).not.toContain('Continue to Checkout');
    expect(text).not.toContain('$39.99');
    expect(container!.querySelector('#premium-tiers [aria-pressed]')).toBeNull();
    expect(text).not.toContain('Buy for $1.99');
  });
});

describe('dashboard billing labels', () => {
  it('formats Stripe provider and Community Max Slot quantities cleanly', async () => {
    // Public routes do not load dashboard i18n text, so provider labels must never emit raw keys
    expect(entitlementProviderLabel(EntitlementProviders.DISCORD)).toBe('Discord');
    expect(entitlementProviderLabel(EntitlementProviders.STRIPE)).toBe('Stripe');
    expect(entitlementProviderLabel(EntitlementProviders.XSOLLA)).toBe('Xsolla');
    expect(entitlementProviderLabel(EntitlementProviders.TELEGRAM_STARS)).toBe('Telegram Stars');

    await loadDashboardText();
    expect(entitlementTierLabel({
      active: true,
      consumed: false,
      created_at: null,
      deleted: false,
      ends_at: null,
      granted_by: null,
      community_id: null,
      id: '1',
      premium_type: null,
      provider: EntitlementProviders.STRIPE,
      quantity: 3,
      sku_id: COMMUNITY_MAX_SLOT_SKU,
      starts_at: null,
      type: 1,
      updated_at: null,
    })).toBe('Community Max Slots (×3)');
  });
});
