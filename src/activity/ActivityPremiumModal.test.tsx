import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import '@/test/renderHook';
import { Urls } from '@/config';
import { loadDashboardText, loadDictionary, setActiveLanguage } from '@/i18n/translate';
import { DiscordSkus } from '@/lib/api/types';

import { ACTIVITY_PREMIUM_TIERS, ActivityPremiumModal } from './ActivityPremiumModal';


let root: Root | null = null;
let container: HTMLDivElement | null = null;

beforeAll(async () => {
  setActiveLanguage('en', await loadDictionary('en'));
  await loadDashboardText();
});

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  if (root) {
    act(() => root!.unmount());
    root = null;
  }
  container?.remove();
  container = null;
});

function tierButtonsInModal(): Array<HTMLButtonElement> {
  return [...document.querySelectorAll('[data-activity-premium-modal] ul button')] as Array<HTMLButtonElement>;
}


describe('ActivityPremiumModal', () => {
  it('renders all three tiers and completes native purchase', async () => {
    const onPurchase = vi.fn(async () => 'purchased' as const);
    const onOpenExternal = vi.fn();
    const onClose = vi.fn();

    act(() => {
      root!.render(
        <ActivityPremiumModal
          onPurchase={onPurchase}
          onOpenExternal={onOpenExternal}
          onClose={onClose}
          siteUrl='https://notsobot.com'
        />,
      );
    });

    const text = document.body.textContent ?? '';
    for (const tier of ACTIVITY_PREMIUM_TIERS) {
      expect(text).toContain(tier.name);
    }

    const tierButtons = tierButtonsInModal();
    expect(tierButtons).toHaveLength(3);

    await act(async () => {
      tierButtons[1].click();
      await Promise.resolve();
    });

    expect(onPurchase).toHaveBeenCalledWith(DiscordSkus.USER_NOTSOPREMIUM_PLUS);
    expect(onOpenExternal).not.toHaveBeenCalled();
    expect(document.querySelector('[data-activity-premium-modal] [role="status"]')?.textContent).toContain('NotSoPremium Plus');
  });

  it('stays open quietly when checkout is cancelled', async () => {
    const onPurchase = vi.fn(async () => 'cancelled' as const);
    const onOpenExternal = vi.fn();

    act(() => {
      root!.render(
        <ActivityPremiumModal
          onPurchase={onPurchase}
          onOpenExternal={onOpenExternal}
          onClose={vi.fn()}
          siteUrl='https://notsobot.com'
        />,
      );
    });

    const tierButtons = tierButtonsInModal();
    await act(async () => {
      tierButtons[0].click();
      await Promise.resolve();
    });

    expect(onPurchase).toHaveBeenCalledWith(DiscordSkus.USER_NOTSOPREMIUM);
    expect(onOpenExternal).not.toHaveBeenCalled();
    expect(document.querySelector('[data-activity-premium-modal] [role="status"]')).toBeNull();
  });

  it('falls back to Discord store when native purchase is unavailable', async () => {
    const onPurchase = vi.fn(async () => 'unavailable' as const);
    const onOpenExternal = vi.fn();

    act(() => {
      root!.render(
        <ActivityPremiumModal
          onPurchase={onPurchase}
          onOpenExternal={onOpenExternal}
          onClose={vi.fn()}
          siteUrl='https://notsobot.com'
        />,
      );
    });

    const tierButtons = tierButtonsInModal();
    await act(async () => {
      tierButtons[2].click();
      await Promise.resolve();
    });

    expect(onPurchase).toHaveBeenCalledWith(DiscordSkus.USER_NOTSOPREMIUM_MAX);
    expect(onOpenExternal).toHaveBeenCalledWith(`${Urls.DISCORD_STORE}/${DiscordSkus.USER_NOTSOPREMIUM_MAX}`);
  });

  it('handles compare link and close action', () => {
    const onOpenExternal = vi.fn();
    const onClose = vi.fn();

    act(() => {
      root!.render(
        <ActivityPremiumModal
          onPurchase={async () => 'cancelled'}
          onOpenExternal={onOpenExternal}
          onClose={onClose}
          siteUrl='https://notsobot.com'
        />,
      );
    });

    const footerButtons = [...document.querySelectorAll('[data-activity-premium-modal] footer button')] as Array<HTMLButtonElement>;
    expect(footerButtons).toHaveLength(2);

    act(() => {
      footerButtons[0].click();
      footerButtons[1].click();
    });

    expect(onOpenExternal).toHaveBeenCalledWith('https://notsobot.com/premium');
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
