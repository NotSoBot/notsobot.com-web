import { Common, type DiscordSDK } from '@discord/embedded-app-sdk';
import { useEffect, useSyncExternalStore } from 'react';

import {
  currentShell,
  type ActivityOrientationLock,
  type ActivityScreenOrientation,
  type ActivityThermalState,
} from '@/activity/shell';
import { applyActivityMotion } from '@/lib/activityPrefs';


// Thermal state, screen orientation, hardware acceleration, and backwards-compatible layout-mode handling for
// Discord Activities. Both halves keep their own local store synchronized from `ActivityShell` (or direct SDK
// fallback) so components, Three.js renderers, and Canvas loops can react without prop-drilling.

export function normalizeThermalState(raw: unknown): ActivityThermalState {
  switch (raw) {
    case Common.ThermalStateTypeObject.FAIR:
      return 'fair';
    case Common.ThermalStateTypeObject.SERIOUS:
      return 'serious';
    case Common.ThermalStateTypeObject.CRITICAL:
      return 'critical';
    case Common.ThermalStateTypeObject.NOMINAL:
    default:
      return 'nominal';
  }
}

export function normalizeScreenOrientation(raw: unknown): ActivityScreenOrientation | null {
  switch (raw) {
    case Common.OrientationTypeObject.PORTRAIT:
      return 'portrait';
    case Common.OrientationTypeObject.LANDSCAPE:
      return 'landscape';
    default:
      return null;
  }
}

export function toSdkOrientationLock(
  lock: ActivityOrientationLock,
): (typeof Common.OrientationLockStateTypeObject)[keyof typeof Common.OrientationLockStateTypeObject] {
  switch (lock) {
    case 'portrait':
      return Common.OrientationLockStateTypeObject.PORTRAIT;
    case 'landscape':
      return Common.OrientationLockStateTypeObject.LANDSCAPE;
    case 'unlocked':
    default:
      return Common.OrientationLockStateTypeObject.UNLOCKED;
  }
}


let thermalState: ActivityThermalState = 'nominal';
const thermalListeners = new Set<() => void>();

let reportedOrientation: ActivityScreenOrientation | null = null;
const orientationListeners = new Set<() => void>();

let hardwareAcceleration: boolean | null = null;
const hwAccelListeners = new Set<() => void>();

function dprCapFor(thermal: ActivityThermalState, hwAccel: boolean | null): number {
  if (hwAccel === false || thermal === 'serious' || thermal === 'critical') {
    return 1;
  }
  if (thermal === 'fair') {
    return 1.5;
  }
  return Infinity;
}

function notifyResizeIfCapChanged(previousCap: number, nextCap: number): void {
  if (typeof window !== 'undefined' && previousCap !== nextCap) {
    window.dispatchEvent(new Event('resize'));
  }
}


export function getThermalState(): ActivityThermalState {
  return thermalState;
}

export function setLocalThermalState(next: ActivityThermalState): void {
  if (thermalState === next) {
    return;
  }
  const previousCap = dprCapFor(thermalState, hardwareAcceleration);
  thermalState = next;
  if (typeof document !== 'undefined') {
    if (next === 'nominal') {
      delete document.documentElement.dataset.thermal;
    } else {
      document.documentElement.dataset.thermal = next;
    }
    applyActivityMotion();
  }
  const nextCap = dprCapFor(thermalState, hardwareAcceleration);
  thermalListeners.forEach((listener) => listener());
  notifyResizeIfCapChanged(previousCap, nextCap);
}

export function subscribeThermalState(listener: () => void): () => void {
  thermalListeners.add(listener);
  return () => {
    thermalListeners.delete(listener);
  };
}

export function useThermalState(): ActivityThermalState {
  return useSyncExternalStore(subscribeThermalState, getThermalState, () => 'nominal');
}


export function getReportedOrientation(): ActivityScreenOrientation | null {
  return reportedOrientation;
}

export function getScreenOrientation(): ActivityScreenOrientation {
  if (reportedOrientation) {
    return reportedOrientation;
  }
  if (typeof window !== 'undefined' && window.matchMedia?.('(orientation: landscape)').matches) {
    return 'landscape';
  }
  return 'portrait';
}

export function setLocalOrientation(next: ActivityScreenOrientation | null): void {
  if (reportedOrientation === next) {
    return;
  }
  reportedOrientation = next;
  if (typeof document !== 'undefined') {
    if (next === null) {
      delete document.documentElement.dataset.orientation;
    } else {
      document.documentElement.dataset.orientation = next;
    }
  }
  orientationListeners.forEach((listener) => listener());
}

export function subscribeOrientation(listener: () => void): () => void {
  orientationListeners.add(listener);
  return () => {
    orientationListeners.delete(listener);
  };
}

export function useScreenOrientation(): ActivityScreenOrientation {
  return useSyncExternalStore(subscribeOrientation, getScreenOrientation, () => 'portrait');
}


export function getHardwareAcceleration(): boolean | null {
  return hardwareAcceleration;
}

export function setLocalHardwareAcceleration(enabled: boolean | null): void {
  if (hardwareAcceleration === enabled) {
    return;
  }
  const previousCap = dprCapFor(thermalState, hardwareAcceleration);
  hardwareAcceleration = enabled;
  if (typeof document !== 'undefined') {
    if (enabled === null) {
      delete document.documentElement.dataset.hwAccel;
    } else {
      document.documentElement.dataset.hwAccel = String(enabled);
    }
  }
  const nextCap = dprCapFor(thermalState, hardwareAcceleration);
  hwAccelListeners.forEach((listener) => listener());
  notifyResizeIfCapChanged(previousCap, nextCap);
}

export function subscribeHardwareAcceleration(listener: () => void): () => void {
  hwAccelListeners.add(listener);
  return () => {
    hwAccelListeners.delete(listener);
  };
}

export function useHardwareAcceleration(): boolean | null {
  return useSyncExternalStore(subscribeHardwareAcceleration, getHardwareAcceleration, () => null);
}


export function effectiveDevicePixelRatio(maxDpr: number = 2): number {
  const raw = (typeof window !== 'undefined') ? (window.devicePixelRatio || 1) : 1;
  return Math.min(raw, maxDpr, dprCapFor(thermalState, hardwareAcceleration));
}

export function thermalFrameIntervalMs(): number {
  if (thermalState === 'critical') {
    return 33;
  }
  if (thermalState === 'serious') {
    return 22;
  }
  return 0;
}

export interface ThermalRendererLike {
  setPixelRatio: (dpr: number) => void,
  shadowMap?: {
    enabled: boolean,
    needsUpdate: boolean,
  },
}

/** Keeps a Three.js WebGLRenderer's DPR and shadow map adapted to thermal state and hardware acceleration. */
export function bindThermalRenderer(
  renderer: ThermalRendererLike,
  options?: { maxDpr?: number, onUpdate?: () => void },
): () => void {
  const maxDpr = options?.maxDpr ?? 2;
  const baseShadows = Boolean(renderer.shadowMap?.enabled);
  const apply = () => {
    renderer.setPixelRatio(effectiveDevicePixelRatio(maxDpr));
    if (baseShadows && renderer.shadowMap) {
      const allowShadows = thermalState !== 'serious' && thermalState !== 'critical';
      if (renderer.shadowMap.enabled !== allowShadows) {
        renderer.shadowMap.enabled = allowShadows;
        renderer.shadowMap.needsUpdate = true;
      }
    }
    options?.onUpdate?.();
  };
  apply();
  const stopThermal = subscribeThermalState(apply);
  const stopHw = subscribeHardwareAcceleration(apply);
  if (typeof window !== 'undefined') {
    window.addEventListener('resize', apply);
  }
  return () => {
    stopThermal();
    stopHw();
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', apply);
    }
  };
}


type CompatLayoutSdk = Pick<DiscordSDK, 'subscribe' | 'unsubscribe'> & {
  subscribeToLayoutModeUpdatesCompat?: (cb: (update: { layout_mode: number }) => void) => void,
  unsubscribeFromLayoutModeUpdatesCompat?: (cb: (update: { layout_mode: number }) => void) => void,
};

/**
 * Subscribes to Discord Activity layout mode updates using `subscribeToLayoutModeUpdatesCompat` when available,
 * otherwise `ACTIVITY_LAYOUT_MODE_UPDATE` with automatic fallback to legacy `ACTIVITY_PIP_MODE_UPDATE`.
 */
export function subscribeSdkLayoutMode(
  sdk: Pick<DiscordSDK, 'subscribe' | 'unsubscribe'>,
  listener: (layoutMode: number) => void,
): () => void {
  const compatSdk = sdk as CompatLayoutSdk;
  if (
    typeof compatSdk.subscribeToLayoutModeUpdatesCompat === 'function'
    && typeof compatSdk.unsubscribeFromLayoutModeUpdatesCompat === 'function'
  ) {
    const compatHandler = (update: { layout_mode: number }) => {
      if (typeof update?.layout_mode === 'number') {
        listener(update.layout_mode);
      }
    };
    compatSdk.subscribeToLayoutModeUpdatesCompat(compatHandler);
    return () => {
      compatSdk.unsubscribeFromLayoutModeUpdatesCompat?.(compatHandler);
    };
  }

  let active = true;
  let subscribedEvent: 'ACTIVITY_LAYOUT_MODE_UPDATE' | 'ACTIVITY_PIP_MODE_UPDATE' | null = null;

  const layoutHandler = (event: { layout_mode: number }) => {
    if (active && typeof event?.layout_mode === 'number') {
      listener(event.layout_mode);
    }
  };

  const pipHandler = (event: { is_pip_mode?: boolean }) => {
    if (active) {
      listener(
        event?.is_pip_mode
          ? Common.LayoutModeTypeObject.PIP
          : Common.LayoutModeTypeObject.FOCUSED,
      );
    }
  };

  const subscribeLegacyPip = () => {
    const rawSubscribe = sdk.subscribe as unknown as (
      evt: string,
      cb: (event: { is_pip_mode?: boolean }) => void,
    ) => Promise<unknown>;
    Promise.resolve(rawSubscribe.call(sdk, 'ACTIVITY_PIP_MODE_UPDATE', pipHandler))
      .then(() => {
        if (!active) {
          const rawUnsub = sdk.unsubscribe as unknown as (
            evt: string,
            cb: (event: { is_pip_mode?: boolean }) => void,
          ) => Promise<unknown>;
          void Promise.resolve(rawUnsub.call(sdk, 'ACTIVITY_PIP_MODE_UPDATE', pipHandler)).catch(() => undefined);
          return;
        }
        subscribedEvent = 'ACTIVITY_PIP_MODE_UPDATE';
      })
      .catch(() => undefined);
  };

  Promise.resolve(sdk.subscribe('ACTIVITY_LAYOUT_MODE_UPDATE', layoutHandler))
    .then(() => {
      if (!active) {
        void Promise.resolve(sdk.unsubscribe('ACTIVITY_LAYOUT_MODE_UPDATE', layoutHandler)).catch(() => undefined);
        return;
      }
      subscribedEvent = 'ACTIVITY_LAYOUT_MODE_UPDATE';
    })
    .catch(() => {
      if (active) {
        subscribeLegacyPip();
      }
    });

  return () => {
    active = false;
    if (subscribedEvent === 'ACTIVITY_LAYOUT_MODE_UPDATE') {
      void Promise.resolve(sdk.unsubscribe('ACTIVITY_LAYOUT_MODE_UPDATE', layoutHandler)).catch(() => undefined);
    } else if (subscribedEvent === 'ACTIVITY_PIP_MODE_UPDATE') {
      const rawUnsub = sdk.unsubscribe as unknown as (
        evt: string,
        cb: (event: { is_pip_mode?: boolean }) => void,
      ) => Promise<unknown>;
      void Promise.resolve(rawUnsub.call(sdk, 'ACTIVITY_PIP_MODE_UPDATE', pipHandler)).catch(() => undefined);
    }
    subscribedEvent = null;
  };
}


/** Requests a focused orientation lock while mounted, restoring `'unlocked'` on cleanup. */
export function useActivityOrientationLock(lockState: ActivityOrientationLock | null): void {
  useEffect(() => {
    if (lockState === null) {
      return;
    }
    const orientation = currentShell()?.orientation;
    if (!orientation) {
      return;
    }
    orientation.setLock({lockState});
    return () => {
      orientation.setLock({lockState: 'unlocked'});
    };
  }, [lockState]);
}
