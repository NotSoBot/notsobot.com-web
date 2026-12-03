import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { setActivityPrefs } from '@/lib/activityPrefs';

import {
  bindThermalRenderer,
  effectiveDevicePixelRatio,
  getHardwareAcceleration,
  getReportedOrientation,
  getThermalState,
  normalizeScreenOrientation,
  normalizeThermalState,
  setLocalHardwareAcceleration,
  setLocalOrientation,
  setLocalThermalState,
  subscribeSdkLayoutMode,
  thermalFrameIntervalMs,
  toSdkOrientationLock,
} from './activityHardware';


describe('activityHardware', () => {
  beforeEach(() => {
    window.localStorage.clear();
    setLocalThermalState('nominal');
    setLocalOrientation(null);
    setLocalHardwareAcceleration(null);
    delete document.documentElement.dataset.motion;
    delete document.documentElement.dataset.thermal;
    delete document.documentElement.dataset.orientation;
    delete document.documentElement.dataset.hwAccel;
    vi.stubGlobal('devicePixelRatio', 2);
  });

  afterEach(() => {
    setLocalThermalState('nominal');
    setLocalOrientation(null);
    setLocalHardwareAcceleration(null);
    setActivityPrefs({lessMotion: false});
    window.localStorage.clear();
    vi.unstubAllGlobals();
  });

  it('normalizes Discord thermal state enums', () => {
    expect(normalizeThermalState(0)).toBe('nominal');
    expect(normalizeThermalState(1)).toBe('fair');
    expect(normalizeThermalState(2)).toBe('serious');
    expect(normalizeThermalState(3)).toBe('critical');
    expect(normalizeThermalState(-1)).toBe('nominal');
    expect(normalizeThermalState(undefined)).toBe('nominal');
  });

  it('engages data-thermal and reduced motion on serious/critical without clobbering user lessMotion pref', () => {
    expect(getThermalState()).toBe('nominal');
    expect(document.documentElement.dataset.thermal).toBeUndefined();
    expect(document.documentElement.dataset.motion).toBeUndefined();

    setLocalThermalState('fair');
    expect(document.documentElement.dataset.thermal).toBe('fair');
    expect(document.documentElement.dataset.motion).toBeUndefined();
    expect(thermalFrameIntervalMs()).toBe(0);

    setLocalThermalState('serious');
    expect(document.documentElement.dataset.thermal).toBe('serious');
    expect(document.documentElement.dataset.motion).toBe('reduce');
    expect(thermalFrameIntervalMs()).toBe(22);

    setLocalThermalState('critical');
    expect(document.documentElement.dataset.thermal).toBe('critical');
    expect(document.documentElement.dataset.motion).toBe('reduce');
    expect(thermalFrameIntervalMs()).toBe(33);

    // Cooling back down restores motion unless the user explicitly enabled lessMotion
    setLocalThermalState('nominal');
    expect(document.documentElement.dataset.thermal).toBeUndefined();
    expect(document.documentElement.dataset.motion).toBeUndefined();

    setActivityPrefs({lessMotion: true});
    setLocalThermalState('serious');
    setLocalThermalState('nominal');
    expect(document.documentElement.dataset.motion).toBe('reduce');
  });

  it('scales effective DPR and Three.js shadowMap across thermal states and hardware acceleration', () => {
    expect(effectiveDevicePixelRatio(2)).toBe(2);

    const renderer = {
      dpr: 0,
      setPixelRatio(next: number) {
        this.dpr = next;
      },
      shadowMap: {
        enabled: true,
        needsUpdate: false,
      },
    };
    const onUpdate = vi.fn();
    const stop = bindThermalRenderer(renderer, {maxDpr: 2, onUpdate});

    expect(renderer.dpr).toBe(2);
    expect(renderer.shadowMap.enabled).toBe(true);

    setLocalThermalState('fair');
    expect(effectiveDevicePixelRatio(2)).toBe(1.5);
    expect(renderer.dpr).toBe(1.5);
    expect(renderer.shadowMap.enabled).toBe(true);

    setLocalThermalState('serious');
    expect(effectiveDevicePixelRatio(2)).toBe(1);
    expect(renderer.dpr).toBe(1);
    expect(renderer.shadowMap.enabled).toBe(false);
    expect(renderer.shadowMap.needsUpdate).toBe(true);

    setLocalThermalState('nominal');
    expect(renderer.dpr).toBe(2);
    expect(renderer.shadowMap.enabled).toBe(true);

    setLocalHardwareAcceleration(false);
    expect(getHardwareAcceleration()).toBe(false);
    expect(document.documentElement.dataset.hwAccel).toBe('false');
    expect(effectiveDevicePixelRatio(2)).toBe(1);
    expect(renderer.dpr).toBe(1);

    stop();
  });

  it('normalizes screen orientation, lock enums, and DOM orientation dataset', () => {
    expect(normalizeScreenOrientation(0)).toBe('portrait');
    expect(normalizeScreenOrientation(1)).toBe('landscape');
    expect(normalizeScreenOrientation(-1)).toBeNull();

    expect(toSdkOrientationLock('unlocked')).toBe(1);
    expect(toSdkOrientationLock('portrait')).toBe(2);
    expect(toSdkOrientationLock('landscape')).toBe(3);

    setLocalOrientation('landscape');
    expect(getReportedOrientation()).toBe('landscape');
    expect(document.documentElement.dataset.orientation).toBe('landscape');

    setLocalOrientation(null);
    expect(getReportedOrientation()).toBeNull();
    expect(document.documentElement.dataset.orientation).toBeUndefined();
  });

  it('subscribes to layout mode using compat helper, ACTIVITY_LAYOUT_MODE_UPDATE, or legacy PIP fallback', async () => {
    const compatListener = vi.fn();
    let compatCb: ((u: {layout_mode: number}) => void) | null = null;
    const compatSdk = {
      subscribe: vi.fn(),
      unsubscribe: vi.fn(),
      subscribeToLayoutModeUpdatesCompat: vi.fn((cb: (u: {layout_mode: number}) => void) => {
        compatCb = cb;
      }),
      unsubscribeFromLayoutModeUpdatesCompat: vi.fn(),
    };
    const stopCompat = subscribeSdkLayoutMode(compatSdk, compatListener);
    compatCb!({layout_mode: 1});
    expect(compatListener).toHaveBeenCalledWith(1);
    stopCompat();
    expect(compatSdk.unsubscribeFromLayoutModeUpdatesCompat).toHaveBeenCalledWith(compatCb);

    const modernListener = vi.fn();
    let modernCb: ((u: {layout_mode: number}) => void) | null = null;
    const modernSdk = {
      subscribe: vi.fn(async (_evt: string, cb: (u: {layout_mode: number}) => void) => {
        modernCb = cb;
        return {} as never;
      }),
      unsubscribe: vi.fn().mockResolvedValue(undefined),
    };
    const stopModern = subscribeSdkLayoutMode(modernSdk as never, modernListener);
    await Promise.resolve();
    modernCb!({layout_mode: 2});
    expect(modernListener).toHaveBeenCalledWith(2);
    stopModern();
    expect(modernSdk.unsubscribe).toHaveBeenCalledWith('ACTIVITY_LAYOUT_MODE_UPDATE', modernCb);

    const legacyListener = vi.fn();
    let pipCb: ((u: {is_pip_mode?: boolean}) => void) | null = null;
    const legacySdk = {
      subscribe: vi.fn(async (evt: string, cb: (u: {is_pip_mode?: boolean}) => void) => {
        if (evt === 'ACTIVITY_LAYOUT_MODE_UPDATE') {
          throw new Error('unsupported');
        }
        pipCb = cb;
        return {} as never;
      }),
      unsubscribe: vi.fn().mockResolvedValue(undefined),
    };
    const stopLegacy = subscribeSdkLayoutMode(legacySdk as never, legacyListener);
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    pipCb!({is_pip_mode: true});
    pipCb!({is_pip_mode: false});
    expect(legacyListener).toHaveBeenNthCalledWith(1, 1);
    expect(legacyListener).toHaveBeenNthCalledWith(2, 0);
    stopLegacy();
    expect(legacySdk.unsubscribe).toHaveBeenCalledWith('ACTIVITY_PIP_MODE_UPDATE', pipCb);
  });
});
