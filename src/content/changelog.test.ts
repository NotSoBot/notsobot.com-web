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
  it('renders /changelog and /es/changelog with companion links to notsogames.com', async () => {
    const en = await renderApp(new Request('https://notsobot.com/changelog'), Languages.ENGLISH, '');
    expect(en).not.toBeNull();
    expect(en!.html).toContain('id="2026-12-03"');
    expect(en!.html).toContain('href="https://notsogames.com/changelog"');

    const es = await renderApp(new Request('https://notsobot.com/es/changelog'), Languages.SPANISH, '/es');
    expect(es).not.toBeNull();
    expect(es!.html).toContain('id="2026-12-03"');
    expect(es!.html).toContain('href="https://notsogames.com/es/changelog"');
  });
});
