import { afterEach, describe, expect, it } from 'vitest';

import { getDiscordEnv, normalizeDiscordEnv, setLocalDiscordEnv } from './discordEnv';


describe('discordEnv', () => {
  afterEach(() => {
    setLocalDiscordEnv(null);
    delete document.documentElement.dataset.thermal;
  });

  it('normalizes valid payloads and rejects non-objects', () => {
    expect(normalizeDiscordEnv(null)).toBeNull();
    expect(normalizeDiscordEnv([])).toBeNull();
    expect(normalizeDiscordEnv({
      baseTheme: 'midnight',
      reducedMotion: true,
      highContrast: true,
      underlineLinks: true,
      hidePersonalInformation: true,
      fontScale: 120,
      customTheme: {classNames: ['custom-theme-background', 42], variables: {'--custom-foo': '#fff', bad: 1}},
    })).toEqual({
      baseTheme: 'midnight',
      customTheme: {classNames: ['custom-theme-background'], variables: {'--custom-foo': '#fff'}},
      uiDensity: 'default',
      messageDisplayCompact: false,
      fontScale: 120,
      reducedMotion: true,
      highContrast: true,
      forcedColors: false,
      underlineLinks: true,
      formFactor: 'desktop',
      hidePersonalInformation: true,
    });
  });

  it('syncs document datasets and reduced motion when set and clears on null', () => {
    const normalized = normalizeDiscordEnv({
      baseTheme: 'dark',
      reducedMotion: true,
      highContrast: true,
      underlineLinks: true,
      hidePersonalInformation: true,
    });
    setLocalDiscordEnv(normalized);
    expect(getDiscordEnv()).toEqual(normalized);
    expect(document.documentElement.dataset.streamerMode).toBe('true');
    expect(document.documentElement.dataset.discordContrast).toBe('high');
    expect(document.documentElement.dataset.underlineLinks).toBe('true');
    expect(document.documentElement.dataset.discordReducedMotion).toBe('true');
    expect(document.documentElement.dataset.motion).toBe('reduce');

    setLocalDiscordEnv(null);
    expect(document.documentElement.dataset.streamerMode).toBeUndefined();
    expect(document.documentElement.dataset.discordContrast).toBeUndefined();
    expect(document.documentElement.dataset.underlineLinks).toBeUndefined();
    expect(document.documentElement.dataset.discordReducedMotion).toBeUndefined();
    expect(document.documentElement.dataset.motion).toBeUndefined();
  });
});
