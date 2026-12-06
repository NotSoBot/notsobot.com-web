import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';

import type { AdminActivityLaunchStats } from '@/lib/api';

import { ActivitySectionContent } from './ActivitySection';


function makeStats(overrides: Partial<AdminActivityLaunchStats> = {}): AdminActivityLaunchStats {
  const zero = {p50: 0, p95: 0};
  return {
    days: 7,
    starts_at: '2026-12-01T00:00:00Z',
    launches: 1000,
    ok: 960,
    failed: 40,
    users: 310,
    restored: 120,
    consent_fallbacks: 35,
    consent_fallback_rate: 0.035,
    paths: [
      {path: 'signin', count: 945, ok: 928},
      {path: 'authorize', count: 35, ok: 32},
      {path: '', count: 20, ok: 0},
    ],
    platforms: [
      {platform: 'desktop', os: 'windows', count: 600, ok: 590},
      {platform: 'mobile', os: 'ios', count: 380, ok: 370},
      {platform: '', os: 'other', count: 20, ok: 0},
    ],
    failures: [
      {failed_step: 'ready', failure: 'timeout', count: 24},
      {failed_step: 'sdk', failure: 'not_in_discord', count: 16},
    ],
    timings: {
      total: {p50: 890, p95: 2640},
      splash: {p50: 290, p95: 760},
      sdk: {p50: 45, p95: 140},
      ready: {p50: 145, p95: 520},
      signin: {p50: 190, p95: 430},
      authorize: {p50: 1120, p95: 3400},
      login: zero,
      authenticate: zero,
      context: {p50: 170, p95: 410},
    },
    timings_by_platform: [
      {
        platform: 'desktop',
        count: 600,
        total: {p50: 680, p95: 1850},
        splash: {p50: 230, p95: 540},
        sdk: {p50: 35, p95: 95},
        ready: {p50: 110, p95: 340},
        signin: {p50: 155, p95: 330},
        authorize: {p50: 960, p95: 2750},
        login: zero,
        authenticate: zero,
        context: {p50: 145, p95: 320},
      },
      {
        platform: 'mobile',
        count: 380,
        total: {p50: 1420, p95: 4100},
        splash: {p50: 470, p95: 1180},
        sdk: {p50: 70, p95: 210},
        ready: {p50: 260, p95: 890},
        signin: {p50: 270, p95: 620},
        authorize: {p50: 1480, p95: 4400},
        login: zero,
        authenticate: zero,
        context: {p50: 230, p95: 560},
      },
    ],
    series: [
      {date: '2026-12-04', ok: 470, failed: 18},
      {date: '2026-12-05', ok: 490, failed: 22},
    ],
    ...overrides,
  };
}


describe('ActivitySectionContent', () => {
  it('renders launch metrics, step timings, sign-in paths, platforms, and failures', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <ActivitySectionContent data={makeStats()}/>
      </MemoryRouter>,
    );
    expect(html).toContain('Launches');
    expect(html).toContain('1,000');
    expect(html).toContain('310 users');
    expect(html).toContain('120 restored');
    expect(html).toContain('Consent fallback');
    expect(html).toContain('3.6%');
    expect(html).toContain('35 used OAuth');
    expect(html).toContain('890 ms');
    expect(html).toContain('<section class="min-w-0">');
    expect(html).toContain('Platforms and OS</h3>');
    expect(html).toContain('Proxy headers');
    expect(html).toContain('Consent screen fallback');
    expect(html).toContain('Desktop · Windows');
    expect(html).toContain('Mobile · iOS');
    expect(html).toContain('ready: timeout');
    expect(html).not.toContain('Code login');
    expect(html).not.toContain('text-warning-text');
  });

  it('highlights consent fallback and failure rate when thresholds are exceeded', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <ActivitySectionContent
          data={makeStats({
            launches: 100,
            ok: 90,
            failed: 10,
            consent_fallbacks: 25,
            consent_fallback_rate: 0.25,
          })}
        />
      </MemoryRouter>,
    );
    expect(html).toContain('text-warning-text');
    expect(html).toContain('25 used OAuth');
  });

  it('renders empty states cleanly when no launches were recorded', () => {
    const zero = {p50: 0, p95: 0};
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <ActivitySectionContent
          data={makeStats({
            launches: 0,
            ok: 0,
            failed: 0,
            users: 0,
            restored: 0,
            consent_fallbacks: 0,
            consent_fallback_rate: 0,
            paths: [],
            platforms: [],
            failures: [],
            timings: {
              total: zero,
              splash: zero,
              sdk: zero,
              ready: zero,
              signin: zero,
              authorize: zero,
              login: zero,
              authenticate: zero,
              context: zero,
            },
            timings_by_platform: [],
            series: [{date: '2026-12-05', ok: 0, failed: 0}],
          })}
        />
      </MemoryRouter>,
    );
    expect(html).toContain('No timings recorded in this window.');
    expect(html).toContain('No launches in this window.');
    expect(html).toContain('No failed launches in this window.');
  });
});
