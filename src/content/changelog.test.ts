// @vitest-environment node
import { describe, expect, it } from 'vitest';

import { renderApp } from '../entry-server';
import { Languages } from '../i18n/languages';
import { CHANGELOG, type ChangeKind } from './changelog';


const VALID_KINDS = new Set<ChangeKind>(['new', 'improved', 'fixed', 'removed']);

describe('CHANGELOG', () => {
  it('is non-empty, sorted strictly newest-first, and has valid items', () => {
    expect(CHANGELOG.length).toBeGreaterThan(0);

    let previousDate: string | null = null;
    for (const day of CHANGELOG) {
      expect(day.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (previousDate !== null) {
        expect(day.date < previousDate, `expected ${day.date} < ${previousDate}`).toBe(true);
      }
      previousDate = day.date;

      expect(day.title.trim().length).toBeGreaterThan(0);
      expect(day.items.length).toBeGreaterThan(0);
      for (const item of day.items) {
        expect(VALID_KINDS.has(item.kind)).toBe(true);
        expect(item.text.trim().length).toBeGreaterThan(0);
      }
    }
  });
});

describe('SSR /changelog', () => {
  it.each(Object.values(Languages))('links to every product in %s and keeps Bot command history', async language => {
    const prefix = language === Languages.ENGLISH ? '' : '/' + language;
    const page = await renderApp(new Request(`https://notsobot.com${prefix}/changelog`), language, prefix);
    expect(page).not.toBeNull();
    expect(page!.html).toContain('id="2026-12-03"');
    expect(page!.html).toContain('.audio phaser');
    expect(page!.html).not.toContain('East Lantern Reef');
    expect(page!.html).not.toContain('Pinch to zoom');
    expect(page!.html).not.toContain('Link or unlink Discord and Telegram');
    for (const site of ['games', 'studio', 'fish', 'space']) {
      expect(page!.html).toContain(`href="https://notso${site}.com${prefix}/changelog"`);
    }
  });
});
