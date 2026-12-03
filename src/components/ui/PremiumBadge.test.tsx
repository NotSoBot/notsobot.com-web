import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { UserFlags, UserPremiumTypes } from '@/lib/api';

import { NotSoPremiumIcon, PremiumBadge, premiumTierFromUser, premiumTierTranslationKey } from './PremiumBadge';


describe('premiumTierFromUser', () => {
  it('maps OWNER, PREMIUM_FREE (1), and PREMIUM_MAX (4) all to max', () => {
    expect(premiumTierFromUser({premium_type: UserPremiumTypes.PREMIUM_FREE, flags: 0})).toBe('max');
    expect(premiumTierFromUser({premium_type: UserPremiumTypes.PREMIUM_MAX, flags: 0})).toBe('max');
    expect(premiumTierFromUser({premium_type: UserPremiumTypes.NONE, flags: UserFlags.OWNER})).toBe('max');
    expect(premiumTierFromUser({premium_type: UserPremiumTypes.PREMIUM_PLUS, flags: 0})).toBe('plus');
    expect(premiumTierFromUser({premium_type: UserPremiumTypes.PREMIUM, flags: 0})).toBe('premium');
    expect(premiumTierFromUser({premium_type: UserPremiumTypes.NONE, flags: 0})).toBeNull();
  });

  it('hides tier when publicOnly is true and premium_badge_hidden is set', () => {
    const hiddenOwner = {premium_type: UserPremiumTypes.PREMIUM_MAX, flags: UserFlags.OWNER, premium_badge_hidden: true};
    expect(premiumTierFromUser(hiddenOwner)).toBe('max');
    expect(premiumTierFromUser(hiddenOwner, {publicOnly: true})).toBeNull();
  });
});


describe('PremiumBadge', () => {
  it('renders pill, short pill, and mark variants with expected tier styles and labels', () => {
    expect(premiumTierTranslationKey('max')).toBe('premium_type.max');
    expect(premiumTierTranslationKey('plus', true)).toBe('premium_type.short_plus');

    const fullHtml = renderToStaticMarkup(<PremiumBadge tier='max'/>);
    expect(fullHtml).toContain('NotSoPremium Max');
    expect(fullHtml).toContain('text-warning-text');

    const shortHtml = renderToStaticMarkup(<PremiumBadge tier='plus' short/>);
    expect(shortHtml).toContain('title="NotSoPremium Plus"');
    expect(shortHtml).toContain('>Plus<');
    expect(shortHtml).toContain('text-code');

    const markHtml = renderToStaticMarkup(<PremiumBadge tier='premium' variant='mark'/>);
    expect(markHtml).toContain('sr-only');
    expect(markHtml).toContain('NotSoPremium');
  });

  it('renders distinct Beveled Polaris Star geometry per tier without SVG defs IDs', () => {
    const premiumSvg = renderToStaticMarkup(<NotSoPremiumIcon tier='premium'/>);
    const plusSvg = renderToStaticMarkup(<NotSoPremiumIcon tier='plus'/>);
    const maxSvg = renderToStaticMarkup(<NotSoPremiumIcon tier='max'/>);

    expect(premiumSvg).not.toContain('<defs');
    expect(premiumSvg.match(/<polygon/g)?.length).toBe(8);
    expect(plusSvg.match(/<polygon/g)?.length).toBe(16);
    expect(plusSvg).toContain('#62bdf0');
    expect(maxSvg).toContain('<circle cx="64" cy="64" r="22" fill="#141417"');
    expect(maxSvg).toContain('#ffd447');
  });
});
