import { useSyncExternalStore } from 'react';

import type { DiscordEnvState } from '@/activity/shell';
import { applyActivityMotion } from '@/lib/activityPrefs';


// Discord client environment preferences pushed via `DISCORD_ENV_UPDATE` (zero OAuth, `RPC_EMBEDDED_APP_SCOPE`).
// Synced from `ActivityShell` into each half's local store so components can react without prop-drilling.
//
// TODO(discord-env): Wire remaining fields in a dedicated theme/typography pass:
//   - `baseTheme` ('light' | 'dark' | 'darker' | 'midnight') & `customTheme` CSS variables (Nitro client themes)
//   - `fontScale` (percentage e.g. 100-150) — requires Play Screen Fit audit across 320px-1280px viewports
//   - `uiDensity` / `messageDisplayCompact` — compact vs spacious list density

type BaseTheme = DiscordEnvState['baseTheme'];
const BASE_THEMES: ReadonlySet<string> = new Set(['light', 'dark', 'darker', 'midnight']);

function normalizeBaseTheme(raw: unknown): BaseTheme {
  return (typeof raw === 'string' && BASE_THEMES.has(raw)) ? raw as BaseTheme : 'dark';
}

export function normalizeDiscordEnv(raw: unknown): DiscordEnvState | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }
  const obj = raw as Record<string, unknown>;
  let customTheme: DiscordEnvState['customTheme'] = null;
  if (obj.customTheme && typeof obj.customTheme === 'object' && !Array.isArray(obj.customTheme)) {
    const rawTheme = obj.customTheme as Record<string, unknown>;
    const classNames = Array.isArray(rawTheme.classNames)
      ? rawTheme.classNames.filter((name): name is string => typeof name === 'string')
      : [];
    const variables: Record<string, string> = {};
    if (rawTheme.variables && typeof rawTheme.variables === 'object' && !Array.isArray(rawTheme.variables)) {
      for (const [key, value] of Object.entries(rawTheme.variables as Record<string, unknown>)) {
        if (typeof value === 'string') {
          variables[key] = value;
        }
      }
    }
    customTheme = {classNames, variables};
  }
  const fontScale = (typeof obj.fontScale === 'number' && Number.isFinite(obj.fontScale)) ? obj.fontScale : 100;
  return {
    baseTheme: normalizeBaseTheme(obj.baseTheme),
    customTheme,
    uiDensity: (typeof obj.uiDensity === 'string') ? obj.uiDensity : 'default',
    messageDisplayCompact: obj.messageDisplayCompact === true,
    fontScale,
    reducedMotion: obj.reducedMotion === true,
    highContrast: obj.highContrast === true,
    forcedColors: obj.forcedColors === true,
    underlineLinks: obj.underlineLinks === true,
    formFactor: (typeof obj.formFactor === 'string') ? obj.formFactor : 'desktop',
    hidePersonalInformation: obj.hidePersonalInformation === true,
  };
}

let currentEnv: DiscordEnvState | null = null;
const envListeners = new Set<() => void>();

export function getDiscordEnv(): DiscordEnvState | null {
  return currentEnv;
}

export function setLocalDiscordEnv(next: DiscordEnvState | null): void {
  if (currentEnv === next) {
    return;
  }
  currentEnv = next;
  if (typeof document !== 'undefined') {
    const dataset = document.documentElement.dataset;
    if (next?.hidePersonalInformation) {
      dataset.streamerMode = 'true';
    } else {
      delete dataset.streamerMode;
    }
    if (next && (next.highContrast || next.forcedColors)) {
      dataset.discordContrast = 'high';
    } else {
      delete dataset.discordContrast;
    }
    if (next?.underlineLinks) {
      dataset.underlineLinks = 'true';
    } else {
      delete dataset.underlineLinks;
    }
    if (next?.reducedMotion) {
      dataset.discordReducedMotion = 'true';
    } else {
      delete dataset.discordReducedMotion;
    }
    applyActivityMotion();
  }
  envListeners.forEach((listener) => listener());
}

export function subscribeDiscordEnv(listener: () => void): () => void {
  envListeners.add(listener);
  return () => {
    envListeners.delete(listener);
  };
}

export function useDiscordEnv(): DiscordEnvState | null {
  return useSyncExternalStore(subscribeDiscordEnv, getDiscordEnv, () => null);
}

export function useHidePersonalInfo(): boolean {
  return useDiscordEnv()?.hidePersonalInformation ?? false;
}
