import { afterEach, describe, expect, it, vi } from 'vitest';

import { matchingOffer, starsInvoice, type StarsOffer } from './stars';

const offers: StarsOffer[] = [
  {kind:'credits', target_id:'50k', name:'50K NotSoCredits', amount:20},
  {kind:'premium', target_id:'plus', name:'NotSoPremium Plus', amount:100},
];

afterEach(() => { vi.restoreAllMocks(); });

describe('Telegram Stars', () => {
  it('only offers a matching configured pack or monthly personal plan', () => {
    const plan = {target_id:'plus', kind:'premium', interval:'month'} as const;
    expect(matchingOffer(offers, plan)).toEqual(offers[1]);
    expect(matchingOffer(offers, {...plan, interval:'year'})).toBeUndefined();
    expect(matchingOffer(offers, {...plan, quantity:2})).toBeUndefined();
    expect(matchingOffer(offers, {...plan, community_id:'123'})).toBeUndefined();
    expect(matchingOffer([], plan)).toBeUndefined();
    expect(matchingOffer(offers, {kind:'credits', target_id:'50k'})).toEqual(offers[0]);
    expect(matchingOffer(offers, {kind:'community_slot', target_id:'plus'})).toBeUndefined();
  });

  it('keeps signed launch data out of the URL and uses separate endpoints', async () => {
    const fetch = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => Response.json({url:'https://t.me/$test'}));
    expect(await starsInvoice('plus', 'signed')).toBe('https://t.me/$test');
    expect(String(fetch.mock.calls[0][0])).toMatch(/\/billing\/stars\/mini$/);
    expect(JSON.parse(String(fetch.mock.calls[0][1]?.body))).toEqual({target_id:'plus', init_data:'signed'});
    expect(new Headers(fetch.mock.calls[0][1]?.headers).has('authorization')).toBe(false);
    await starsInvoice('50k');
    expect(String(fetch.mock.calls[1][0])).toMatch(/\/billing\/stars$/);
    expect(JSON.parse(String(fetch.mock.calls[1][1]?.body))).toEqual({target_id:'50k'});
  });

  it('rejects a missing Mini App launch or a non-invoice redirect', async () => {
    const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({url:'https://t.me.example.org/$test'}));
    await expect(starsInvoice('plus', '')).rejects.toThrow();
    expect(fetch).not.toHaveBeenCalled();
    await expect(starsInvoice('plus')).rejects.toThrow('Invalid invoice');
  });
});
