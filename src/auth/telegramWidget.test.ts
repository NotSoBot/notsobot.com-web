import { afterEach, describe, expect, it, vi } from 'vitest';

import { beginTelegramLinkHandoff, consumeTelegramLinkHandoff } from './telegramWidget';

afterEach(() => {
  sessionStorage.clear();
  vi.restoreAllMocks();
});

describe('NotSoBot Telegram link handoff', () => {
  it('navigates to NotSoSpace /auth/telegram-link and consumes state once', () => {
    const assign = vi.spyOn(window.location, 'assign').mockImplementation(() => {});
    beginTelegramLinkHandoff('es');
    const url = new URL(String(assign.mock.calls[0][0]));
    expect(url.origin).toBe('http://space.localhost:5181');
    expect(url.pathname).toBe('/es/auth/telegram-link');
    expect(url.searchParams.get('site')).toBe('notsobot');
    const state = url.searchParams.get('state');
    expect(consumeTelegramLinkHandoff(state)).toBe(true);
    expect(consumeTelegramLinkHandoff(state)).toBe(false);

    beginTelegramLinkHandoff('pt');
    const url2 = new URL(String(assign.mock.calls[1][0]));
    const secondState = url2.searchParams.get('state');
    expect(consumeTelegramLinkHandoff('wrong-' + secondState)).toBe(false);
    expect(consumeTelegramLinkHandoff(secondState)).toBe(false);
  });
});
