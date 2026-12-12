import { describe, expect, it } from 'vitest';
import { legacyDestination } from './handoffScreen';

describe('older product links', () => {
  const state = 'a'.repeat(43);
  it.each(['games', 'studio', 'fish'])('forwards %s to Space with its nonce and language', (site) => {
    const url = new URL(legacyDestination(`?site=${site}&state=${state}&reauth=guilds&next=//bad`, 'pt')!);
    expect(url.hostname).toMatch(/^space\.localhost$|^notsospace\.com$/);
    expect(url.pathname).toBe('/pt/auth/handoff');
    expect(Object.fromEntries(url.searchParams)).toEqual({site, state, reauth: 'guilds'});
  });
  it('refuses unknown targets, loops and invalid state', () => {
    expect(legacyDestination('?site=elsewhere&state=' + state, 'en')).toBeNull();
    expect(legacyDestination('?site=notsobot&state=' + state, 'en')).toBeNull();
    expect(legacyDestination('?site=games', 'en')).toBeNull();
  });
});
