import { describe, expect, it } from 'vitest';

import { cleanUrl } from './analyticsUrl';


describe('cleanUrl (/editor)', () => {
  it('redacts document ids, template codes, and hub template codes', () => {
    expect(cleanUrl('https://notsobot.com/editor', 'https://notsobot.com', false)?.url.pathname).toBe('/editor');
    expect(cleanUrl('https://notsobot.com/editor/hub', 'https://notsobot.com', false)?.url.pathname).toBe('/editor/hub');
    expect(cleanUrl('https://notsobot.com/editor/1234567890', 'https://notsobot.com', false)?.url.pathname).toBe('/editor/:id');
    expect(cleanUrl('https://notsobot.com/es/editor/1234567890', 'https://notsobot.com', false)?.url.pathname).toBe('/editor/:id');
    expect(cleanUrl('https://notsobot.com/editor/template/AbCdEf', 'https://notsobot.com', false)?.url.pathname).toBe('/editor/template/:id');
    expect(cleanUrl('https://notsobot.com/editor/hub/AbCdEf', 'https://notsobot.com', false)?.url.pathname).toBe('/editor/hub/:id');
  });

  it('strips signed attachment url query params under /editor', () => {
    const cleaned = cleanUrl('https://notsobot.com/editor?url=https%3A%2F%2Fcdn.discordapp.com%2Fa%2Fb.png', 'https://notsobot.com', false);
    expect(cleaned?.url.searchParams.has('url')).toBe(false);
  });
});
