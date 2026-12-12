import { beforeEach, describe, expect, it } from 'vitest';

import {
  consumeHandoff,
  HANDOFF_MAX_AGE,
  handoffCallbackUrl,
  handoffReturnLocation,
  handoffReturnPath,
  handoffStartUrl,
  handoffStateHash,
  isHandoffSite,
  isHandoffState,
  newHandoffState,
  readHandoffLink,
  sanitizeHandoffReturnTo,
  saveHandoff,
} from './handoff';


describe('the handoff state', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it('makes a new random state each time', () => {
    const first = newHandoffState();
    expect(isHandoffState(first)).toBe(true);
    expect(first).not.toBe(newHandoffState());
  });

  it('takes the state this tab started, once', () => {
    const state = newHandoffState();
    saveHandoff(state, '/play?game=letter_trail', 1000);
    expect(consumeHandoff(state, 2000)).toEqual({ok: true, returnTo: '/play?game=letter_trail'});
    expect(consumeHandoff(state, 2000)).toEqual({ok: false});
  });

  it('refuses another state, and the one waiting is gone after', () => {
    const state = newHandoffState();
    saveHandoff(state, '/', 1000);
    expect(consumeHandoff(newHandoffState(), 2000)).toEqual({ok: false});
    expect(consumeHandoff(state, 2000)).toEqual({ok: false});
  });

  it('refuses a state when this tab started none', () => {
    expect(consumeHandoff(newHandoffState())).toEqual({ok: false});
    expect(consumeHandoff(null)).toEqual({ok: false});
  });

  it('refuses one that is too old, or from the future', () => {
    const state = newHandoffState();
    saveHandoff(state, '/', 1000);
    expect(consumeHandoff(state, 1000 + HANDOFF_MAX_AGE + 1)).toEqual({ok: false});
    saveHandoff(state, '/', 5000);
    expect(consumeHandoff(state, 4000)).toEqual({ok: false});
  });

  it('refuses a malformed state even if it was stored', () => {
    window.sessionStorage.setItem('auth:handoff', JSON.stringify({state: 'short', returnTo: '/', at: 1000}));
    expect(consumeHandoff('short', 1000)).toEqual({ok: false});
    window.sessionStorage.setItem('auth:handoff', 'not json');
    expect(consumeHandoff(newHandoffState(), 1000)).toEqual({ok: false});
  });

  it('preserves search and hash at localized roots without duplicating the prefix', () => {
    expect(handoffReturnLocation('/es?draft=2#saved')).toEqual({language: 'es', path: '/?draft=2#saved'});
    expect(handoffReturnLocation('/pt/editor/17?x=1#card')).toEqual({language: 'pt', path: '/editor/17?x=1#card'});
  });

  it('only comes back to a path on this site', () => {
    for (const value of ['https://evil.example/', '//evil.example', '/\\evil.example', 'play', '/auth/callback', '/es/auth/callback?x', '/es//other', '/a/../auth/login', '/\n/evil', '/pt/..//evil', '', null]) {
      expect(sanitizeHandoffReturnTo(value)).toBe('/');
    }
    expect(sanitizeHandoffReturnTo('/es/play/abc?watch=true')).toBe('/es/play/abc?watch=true');
    const state = newHandoffState();
    saveHandoff(state, 'https://evil.example', 1000);
    expect(consumeHandoff(state, 1000)).toEqual({ok: true, returnTo: '/'});
  });
});


describe('the handoff urls', () => {
  it("goes to notsospace.com's handoff page in the language, always with the site", () => {
    expect(handoffStartUrl('https://notsospace.com', 'games', 'es', 'a'.repeat(43))).toBe(`https://notsospace.com/es/auth/handoff?state=${'a'.repeat(43)}&site=games`);
    expect(handoffStartUrl('https://notsospace.com', 'studio', 'en', 'a'.repeat(43))).toBe(`https://notsospace.com/auth/handoff?state=${'a'.repeat(43)}&site=studio`);
    expect(handoffStartUrl('http://localhost:5175', 'games', 'en', 'b'.repeat(43), true)).toBe(`http://localhost:5175/auth/handoff?state=${'b'.repeat(43)}&site=games&reauth=guilds`);
  });

  it.each(['games', 'studio', 'fish', 'notsobot'] as const)('reads back the start url it made (%s)', (site) => {
    const state = newHandoffState();
    const url = new URL(handoffStartUrl('https://notsospace.com', site, 'pt', state, true));
    expect(readHandoffLink(url.search)).toEqual({state, site, reauth: true});
    expect(readHandoffLink(new URL(handoffStartUrl('https://notsospace.com', site, 'en', state)).searchParams)).toEqual({state, site, reauth: false});
  });

  it('is a bad link without a state or a site of ours', () => {
    const state = 'c'.repeat(43);
    for (const search of [`?state=${state}`, `?state=${state}&site=`, `?state=${state}&site=space`, `?state=${state}&site=GAMES`, `?state=${state}&site=evil.example`, '?site=games', '?state=short&site=studio', '']) {
      expect(readHandoffLink(search)).toBeNull();
    }
    expect(isHandoffSite('games')).toBe(true);
    expect(isHandoffSite('studio')).toBe(true);
    expect(isHandoffSite('fish')).toBe(true);
    expect(isHandoffSite('notsobot')).toBe(true);
    for (const value of ['space', 'Studio', '', null, undefined, 1]) {
      expect(isHandoffSite(value)).toBe(false);
    }
  });

  it("comes back to notsospace.com's handoff page after a login with the site, without the reauth", () => {
    const state = 'd'.repeat(43);
    const path = handoffReturnPath({state, site: 'studio', reauth: true});
    expect(path).toBe(`/auth/handoff?state=${state}&site=studio`);
    expect(readHandoffLink(path.slice(path.indexOf('?')))).toEqual({state, site: 'studio', reauth: false});
  });

  it("comes back to the site's callback with the code", () => {
    expect(handoffCallbackUrl('https://notsogames.com', 'pt', 'code&1', 's'.repeat(43))).toBe(`https://notsogames.com/pt/auth/callback?code=code%261&state=${'s'.repeat(43)}`);
    expect(handoffCallbackUrl('https://notsostudio.com', 'en', 'code', 's'.repeat(43))).toBe(`https://notsostudio.com/auth/callback?code=code&state=${'s'.repeat(43)}`);
  });

  it('hashes the state as sha256 hex', async () => {
    expect(await handoffStateHash('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });
});
