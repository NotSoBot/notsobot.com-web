import { describe, expect, it } from 'vitest';

import { clearReturnTo, peekReturnTo, sanitizeReturnTo, saveReturnTo } from './returnTo';


describe('sanitizeReturnTo', () => {
  it('keeps a path on this site', () => {
    expect(sanitizeReturnTo('/dashboard/settings')).toBe('/dashboard/settings');
    expect(sanitizeReturnTo('/es/premium?x=1')).toBe('/es/premium?x=1');
  });

  it('refuses other origins and the auth pages', () => {
    for (const value of ['https://evil.example', '//evil.example', '/\\evil.example', '/auth/login', '/es/auth/login/callback', '/auth/handoffx', '', null]) {
      expect(sanitizeReturnTo(value)).toBeNull();
    }
  });

  it("keeps satellite sites' handoff, which carries on after logging in", () => {
    expect(sanitizeReturnTo('/auth/handoff?state=abc')).toBe('/auth/handoff?state=abc');
    expect(sanitizeReturnTo('/pt/auth/handoff?state=abc')).toBe('/pt/auth/handoff?state=abc');
    expect(sanitizeReturnTo('/auth/handoff?state=abc&site=studio')).toBe('/auth/handoff?state=abc&site=studio');
    expect(sanitizeReturnTo('/auth/handoff?state=abc&site=space')).toBe('/auth/handoff?state=abc&site=space');

    saveReturnTo('/auth/handoff?state=abc&site=games');
    expect(peekReturnTo()).toBe('/auth/handoff?state=abc&site=games');
    clearReturnTo();
    expect(peekReturnTo()).toBe('/');
  });
});
