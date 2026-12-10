/// <reference types="node" />
import { act } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { emitActivityMusicEvent, subscribeActivityMusicEvent } from './voiceMusic';
import {
  CREDITS_PER_MUSIC_SECOND,
  CREDITS_PER_SFX_SECOND,
  musicCreditCost,
  sfxCreditCost,
} from '@/lib/credits';
import {
  collectTabletopSfx,
  computeAudioBufferLoopBounds,
  extractDiscordSoundboardId,
  filterTabletopSfx,
  pickNextPreviewVariant,
  resolvePinnedSfxPads,
  resolveQuickSfxPads,
  resolveSfxHotkeys,
  resolveTabletopPreviewUrl,
  soundboardToSfxPad,
  useLocalAudioPreview,
} from '@/pages/dashboard/servers/TabletopMixerSection';
import { defaultMusicView } from '@/pages/dashboard/servers/tabs/ServerMusicPage';
import type { AudioScene, GuildTabletop } from '@/lib/api/types';
import { renderHook, unmountAll } from '@/test/renderHook';


const SAMPLE_DATA: Pick<GuildTabletop, 'discord_soundboard' | 'guild_assets' | 'starter_pack' | 'user_assets'> = {
  discord_soundboard: {
    guild_sounds: [
      {id: '901', name: 'Goblin Cackle', volume: 100, emoji_id: null, emoji_name: '👺', guild_id: '1', available: true, source: 'discord_soundboard', url: 'https://cdn.discordapp.com/soundboard-sounds/901', default: false},
    ],
    default_sounds: [
      {id: '101', name: 'Quack', volume: 90, emoji_id: null, emoji_name: '🦆', guild_id: null, available: true, source: 'discord_soundboard', url: 'https://cdn.discordapp.com/soundboard-sounds/101', default: true},
    ],
  },
  guild_assets: [
    {id: 'g1', kind: 'sfx', name: 'Critical Miss', url: 'https://cdn.nsb.gg/crit.ogg', source: 'guild', emoji: '💀', default_volume: 95},
    {id: 'g2', kind: 'music', name: 'Ignored Track', url: 'https://cdn.nsb.gg/bgm.ogg', source: 'guild', emoji: '🎵', default_volume: 70},
  ],
  user_assets: [
    {id: 'u1', kind: 'sfx', name: 'Nat 20 Fanfare', url: 'https://cdn.nsb.gg/nat20.ogg', source: 'user', emoji: '🎲', default_volume: 100},
  ],
  starter_pack: {
    assets: [
      {id: 's1', kind: 'sfx', category: 'creature', name: 'Dragon Roar', url: 'https://cdn.nsb.gg/roar.ogg', variants: ['https://cdn.nsb.gg/roar.ogg', 'https://cdn.nsb.gg/roar-2.ogg', 'https://cdn.nsb.gg/roar-3.ogg'], source: 'starter', emoji: '🐉', default_volume: 100},
      {id: 'starter-sfx-sword', kind: 'sfx', category: 'combat', name: 'Sword Clash', url: 'https://cdn.nsb.gg/sword.ogg', source: 'starter', emoji: '⚔️', default_volume: 100},
      {id: 'starter-sfx-fireball', kind: 'sfx', category: 'magic', name: 'Fireball', url: 'https://cdn.nsb.gg/fireball.ogg', source: 'starter', emoji: '🔥', default_volume: 105},
    ],
    scenes: [],
  },
};

const SAMPLE_SCENE: AudioScene = {
  id: 'scene-1',
  name: 'Boss',
  source: 'starter',
  crossfade_ms: 1500,
  ambience: [],
  pinned_sfx: [
    {source: 'user', id: 'u1'},
    {source: 'starter', id: 's1'},
  ],
};

describe('collectTabletopSfx, filterTabletopSfx, and resolvePinnedSfxPads', () => {
  it('collects SFX across Discord guild+default soundboards, personal, server, and starter assets while omitting non-SFX kinds', () => {
    const pads = collectTabletopSfx(SAMPLE_DATA);
    expect(pads.map((p) => p.name)).toEqual(['Goblin Cackle', 'Nat 20 Fanfare', 'Critical Miss', 'Dragon Roar', 'Sword Clash', 'Fireball', 'Quack']);
    const goblin = pads.find((p) => p.id === '901');
    const quack = pads.find((p) => p.id === '101');
    const dragon = pads.find((p) => p.id === 's1');
    expect(goblin).toMatchObject({id: '901', key: 'discord_soundboard:901', defaultVolume: 100, discordGroup: 'guild'});
    expect(quack).toMatchObject({id: '101', key: 'discord_soundboard:101', defaultVolume: 90, discordGroup: 'default'});
    expect(dragon).toMatchObject({
      id: 's1',
      key: 'starter:s1',
      variantCount: 3,
      variants: ['https://cdn.nsb.gg/roar.ogg', 'https://cdn.nsb.gg/roar-2.ogg', 'https://cdn.nsb.gg/roar-3.ogg'],
    });
  });

  it('cycles multi-variant preview takes cleanly in order so next play can pin the heard take', () => {
    const urls = ['https://cdn.nsb.gg/roar.ogg', 'https://cdn.nsb.gg/roar-2.ogg', 'https://cdn.nsb.gg/roar-3.ogg'];
    const first = pickNextPreviewVariant(urls, null);
    expect(first).toEqual({index: 1, total: 3, url: urls[0]});
    const second = pickNextPreviewVariant(urls, first.url);
    expect(second).toEqual({index: 2, total: 3, url: urls[1]});
    const third = pickNextPreviewVariant(urls, second.url);
    expect(third).toEqual({index: 3, total: 3, url: urls[2]});
    const wrapped = pickNextPreviewVariant(urls, third.url);
    expect(wrapped).toEqual({index: 1, total: 3, url: urls[0]});
  });

  it('resolves pinned SFX from active scene and filters cleanly across source tabs and search query', () => {
    const pads = collectTabletopSfx(SAMPLE_DATA);
    const pinned = resolvePinnedSfxPads(pads, SAMPLE_SCENE);
    expect(pinned.map((p) => p.name)).toEqual(['Nat 20 Fanfare', 'Dragon Roar']);
    expect(filterTabletopSfx(pads, 'pinned', '', pinned).map((p) => p.name)).toEqual(['Nat 20 Fanfare', 'Dragon Roar']);
    expect(filterTabletopSfx(pads, 'discord_soundboard', '', pinned).map((p) => p.name)).toEqual(['Goblin Cackle', 'Quack']);
    expect(filterTabletopSfx(pads, 'user', '', pinned).map((p) => p.name)).toEqual(['Nat 20 Fanfare']);
    expect(filterTabletopSfx(pads, 'all', 'dragon', pinned).map((p) => p.name)).toEqual(['Dragon Roar']);
    expect(filterTabletopSfx(pads, 'favorites', '', pinned, ['starter:starter-sfx-fireball']).map((p) => p.name)).toEqual(['Fireball']);
    expect(filterTabletopSfx(pads, 'all', '', pinned, [], 'magic').map((p) => p.name)).toEqual(['Fireball']);
    expect(filterTabletopSfx(pads, 'all', '', pinned, [], 'combat').map((p) => p.name)).toEqual(['Sword Clash']);
  });

  it('resolves top quick SFX strip from favorites + pinned pads with combat/magic fallback', () => {
    const pads = collectTabletopSfx(SAMPLE_DATA);
    const pinned = resolvePinnedSfxPads(pads, SAMPLE_SCENE);
    expect(resolveQuickSfxPads(pads, pinned, ['starter:starter-sfx-fireball'], 9).map((p) => p.name))
      .toEqual(['Fireball', 'Nat 20 Fanfare', 'Dragon Roar']);
    expect(resolveQuickSfxPads(pads, [], [], 9).map((p) => p.name))
      .toEqual(['Sword Clash', 'Fireball']);
  });

  it('keeps quick keys bound to the same sounds on the filtered board without duplicate assignments', () => {
    const pads = collectTabletopSfx(SAMPLE_DATA);
    const pins = resolvePinnedSfxPads(pads, SAMPLE_SCENE);
    const quick = resolveQuickSfxPads(pads, pins, ['starter:starter-sfx-fireball']);
    const board = filterTabletopSfx(pads, 'discord_soundboard', '', pins);
    expect(resolveSfxHotkeys(quick, board).map((p) => p.name))
      .toEqual(['Fireball', 'Nat 20 Fanfare', 'Dragon Roar', 'Goblin Cackle', 'Quack']);
    expect(resolveSfxHotkeys(quick, pads)).toHaveLength(pads.length);
    expect(resolveSfxHotkeys(quick, pins)).toEqual(quick);
  });
});

describe('defaultMusicView', () => {
  it('opens D&D Mixer by default for non-DJ VC members and respects explicit view param', () => {
    expect(defaultMusicView(null, false)).toBe('tabletop');
    expect(defaultMusicView(null, true)).toBe('queue');
    expect(defaultMusicView('queue', false)).toBe('queue');
    expect(defaultMusicView('library', false)).toBe('library');
    expect(defaultMusicView('tabletop', true)).toBe('tabletop');
  });
});

describe('activity music WS event bus', () => {
  it('notifies subscribers and cleans up on unsubscribe', () => {
    const seen: Array<string> = [];
    const unsubscribe = subscribeActivityMusicEvent((event) => {
      seen.push(event.t);
    });
    emitActivityMusicEvent({t: 'music_sfx', guild_id: '1', asset_id: 's1', source: 'starter', name: 'Dragon Roar'});
    emitActivityMusicEvent({t: 'music_tabletop', guild_id: '1'});
    unsubscribe();
    emitActivityMusicEvent({t: 'music_state', guild_id: '1'});
    expect(seen).toEqual(['music_sfx', 'music_tabletop']);
  });
});

describe('Discord soundboard URL and default ID helpers', () => {
  it('extracts both 1-digit default soundboard IDs and 18-digit guild soundboard IDs', () => {
    expect(extractDiscordSoundboardId('https://cdn.discordapp.com/soundboard-sounds/1')).toBe('1');
    expect(extractDiscordSoundboardId('https://cdn.discordapp.com/soundboard-sounds/6?size=1')).toBe('6');
    expect(extractDiscordSoundboardId('https://cdn.discordapp.com/soundboard-sounds/900000000000000001')).toBe('900000000000000001');
    expect(extractDiscordSoundboardId('https://cdn.nsb.gg/audio/tabletop/sfx/dice-roll.ogg')).toBeNull();
    expect(extractDiscordSoundboardId('https://evil.example/soundboard-sounds/1')).toBeNull();
  });

  it('normalizes short default soundboard IDs alongside guild snowflake IDs', () => {
    const pad = soundboardToSfxPad({
      id: '1',
      name: 'Quack',
      volume: 100,
      emoji_id: null,
      emoji_name: '🦆',
      guild_id: null,
      available: true,
      url: 'https://cdn.discordapp.com/soundboard-sounds/1',
      default: true,
    });
    expect(pad).toMatchObject({
      id: '1',
      key: 'discord_soundboard:1',
      source: 'discord_soundboard',
      discordGroup: 'default',
      defaultVolume: 100,
    });
  });

  it('rewrites cdn.nsb.gg and Discord soundboard URLs to Activity proxy paths only on discordsays.com', () => {
    expect(resolveTabletopPreviewUrl('https://cdn.discordapp.com/soundboard-sounds/1', '123456.discordsays.com'))
      .toBe('/.proxy/cdn-discord-soundboard-sounds/1');
    expect(resolveTabletopPreviewUrl('https://cdn.discordapp.com/soundboard-sounds/900000000000000001', '123456.discordsays.com'))
      .toBe('/.proxy/cdn-discord-soundboard-sounds/900000000000000001');
    expect(resolveTabletopPreviewUrl('https://cdn.discordapp.com/avatars/1/a.png', '123456.discordsays.com'))
      .toBe('https://cdn.discordapp.com/avatars/1/a.png');
    expect(resolveTabletopPreviewUrl('https://cdn.nsb.gg/audio/tabletop/sfx/dice-roll.ogg', '123456.discordsays.com'))
      .toBe('/.proxy/cdn-nsb-gg/audio/tabletop/sfx/dice-roll.ogg');

    expect(resolveTabletopPreviewUrl('https://cdn.discordapp.com/soundboard-sounds/1', 'notsobot.com'))
      .toBe('https://cdn.discordapp.com/soundboard-sounds/1');
    expect(resolveTabletopPreviewUrl('https://cdn.nsb.gg/audio/tabletop/sfx/dice-roll.ogg', 'localhost'))
      .toBe('https://cdn.nsb.gg/audio/tabletop/sfx/dice-roll.ogg');
  });
});

describe('useLocalAudioPreview', () => {
  const originalAudioContext = window.AudioContext;
  const originalFetch = window.fetch;

  beforeEach(() => {
    class MockAudioContext {
      state = 'running';
      destination = {};
      resume = vi.fn().mockResolvedValue(undefined);
      close = vi.fn().mockResolvedValue(undefined);
      decodeAudioData = vi.fn().mockResolvedValue({duration: 1});
      createGain = vi.fn(() => ({gain: {value: 1}, connect: vi.fn()}));
      createBufferSource = vi.fn(() => ({
        buffer: null,
        loop: false,
        onended: null as null | (() => void),
        connect: vi.fn(),
        start: vi.fn(),
        stop: vi.fn(),
        disconnect: vi.fn(),
      }));
    }
    window.AudioContext = MockAudioContext as unknown as typeof AudioContext;
  });

  afterEach(() => {
    unmountAll();
    vi.restoreAllMocks();
    window.AudioContext = originalAudioContext;
    window.fetch = originalFetch;
  });

  it('fetches CDN SFX via fetch and enters previewing state without error or mutating audio.src', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(new Uint8Array([1, 2, 3, 4]), {status: 200}));
    window.fetch = fetchMock as unknown as typeof fetch;
    const onError = vi.fn();
    const { result } = renderHook(() => useLocalAudioPreview(onError));

    await act(async () => {
      result.current.togglePreview({key: 'starter:s1', url: 'https://cdn.nsb.gg/audio/tabletop/sfx/dice-roll.ogg', volume: 100});
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(fetchMock).toHaveBeenCalledWith('https://cdn.nsb.gg/audio/tabletop/sfx/dice-roll.ogg', expect.objectContaining({signal: expect.any(AbortSignal)}));
    expect(result.current.previewingKey).toBe('starter:s1');
    expect(result.current.loadingKey).toBeNull();
    expect(onError).not.toHaveBeenCalled();
  });

  it('fetches Discord soundboard URLs directly via resolved URL and enters previewing state', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(new Uint8Array([1, 2, 3, 4]), {status: 200}));
    window.fetch = fetchMock as unknown as typeof fetch;
    const onError = vi.fn();
    const { result } = renderHook(() => useLocalAudioPreview(onError));

    await act(async () => {
      result.current.togglePreview({key: 'discord_soundboard:1', url: 'https://cdn.discordapp.com/soundboard-sounds/1', volume: 90});
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(fetchMock).toHaveBeenCalledWith('https://cdn.discordapp.com/soundboard-sounds/1', expect.objectContaining({signal: expect.any(AbortSignal)}));
    expect(result.current.previewingKey).toBe('discord_soundboard:1');
    expect(onError).not.toHaveBeenCalled();
  });

  it('aborts cleanly on stopPreview without invoking onError', async () => {
    let seenSignal: AbortSignal | undefined;
    const fetchMock = vi.fn((_url: string, init?: RequestInit) => new Promise<Response>((_resolve, reject) => {
      seenSignal = init?.signal ?? undefined;
      init?.signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
    }));
    window.fetch = fetchMock as unknown as typeof fetch;
    const onError = vi.fn();
    const { result } = renderHook(() => useLocalAudioPreview(onError));

    act(() => {
      result.current.togglePreview({key: 'starter:s1', url: 'https://cdn.nsb.gg/audio/tabletop/sfx/dice-roll.ogg', volume: 100});
    });
    expect(result.current.loadingKey).toBe('starter:s1');

    await act(async () => {
      result.current.stopPreview();
      await Promise.resolve();
    });

    expect(seenSignal?.aborted).toBe(true);
    expect(result.current.loadingKey).toBeNull();
    expect(result.current.previewingKey).toBeNull();
    expect(onError).not.toHaveBeenCalled();
  });

  it('schedules equal-power crossfade passes on long looped music previews and tears down cleanly on stopPreview', async () => {
    const sampleRate = 1000;
    const totalSamples = 10_000; // 10 s
    const ch = new Float32Array(totalSamples);
    // 0.2s quiet lead-in, 5.8s steady music, 4.0s quiet decay tail
    for (let i = 200; i < 6_000; i++) {
      ch[i] = 0.25;
    }
    for (let i = 6_000; i < 10_000; i++) {
      ch[i] = 0.005;
    }

    const startCalls: Array<Array<unknown>> = [];
    const stopCalls = vi.fn();
    const curveCalls: Array<Array<unknown>> = [];

    class LoopMockAudioContext {
      state = 'running';
      currentTime = 10;
      sampleRate = sampleRate;
      destination = {};
      resume = vi.fn().mockResolvedValue(undefined);
      close = vi.fn().mockResolvedValue(undefined);
      decodeAudioData = vi.fn().mockResolvedValue({
        duration: 10,
        numberOfChannels: 1,
        sampleRate,
        getChannelData: () => ch,
      });
      createGain = vi.fn(() => ({
        gain: {
          value: 1,
          setValueAtTime: vi.fn(),
          setValueCurveAtTime: vi.fn((...args: Array<unknown>) => curveCalls.push(args)),
          linearRampToValueAtTime: vi.fn(),
        },
        connect: vi.fn(),
        disconnect: vi.fn(),
      }));
      createBufferSource = vi.fn(() => ({
        buffer: null,
        loop: false,
        onended: null as null | (() => void),
        connect: vi.fn(),
        disconnect: vi.fn(),
        start: vi.fn((...args: Array<unknown>) => startCalls.push(args)),
        stop: stopCalls,
      }));
    }
    window.AudioContext = LoopMockAudioContext as unknown as typeof AudioContext;
    window.fetch = vi.fn().mockResolvedValue(new Response(new Uint8Array([1, 2, 3, 4]), {status: 200})) as unknown as typeof fetch;

    const onError = vi.fn();
    const { result } = renderHook(() => useLocalAudioPreview(onError));

    await act(async () => {
      result.current.togglePreview({
        key: 'starter:starter-music-tavern',
        url: 'https://cdn.nsb.gg/audio/tabletop/music/warm-hearth-lute.ogg',
        volume: 75,
        loop: true,
      });
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(result.current.previewingKey).toBe('starter:starter-music-tavern');
    expect(onError).not.toHaveBeenCalled();
    expect(startCalls.length).toBe(1);
    expect(startCalls[0][0]).toBe(10);
    expect(startCalls[0][1]).toBe(0);
    expect(startCalls[0][2]).toBeGreaterThanOrEqual(5.9);
    expect(startCalls[0][2]).toBeLessThanOrEqual(6.25);
    expect(curveCalls.length).toBe(1);

    act(() => {
      result.current.stopPreview();
    });
    expect(stopCalls).toHaveBeenCalledTimes(1);
    expect(result.current.previewingKey).toBeNull();
  });

  it('uses native sample-accurate WebAudio loop without double-crossfade when seamlessLoop is true', async () => {
    const sampleRate = 1000;
    const ch = new Float32Array(10_000).fill(0.25);
    const createdSources: Array<{loop: boolean, start: ReturnType<typeof vi.fn>, stop: ReturnType<typeof vi.fn>}> = [];
    const curveCalls: Array<Array<unknown>> = [];

    class SeamlessMockAudioContext {
      state = 'running';
      currentTime = 5;
      sampleRate = sampleRate;
      destination = {};
      resume = vi.fn().mockResolvedValue(undefined);
      close = vi.fn().mockResolvedValue(undefined);
      decodeAudioData = vi.fn().mockResolvedValue({
        duration: 10,
        numberOfChannels: 1,
        sampleRate,
        getChannelData: () => ch,
      });
      createGain = vi.fn(() => ({
        gain: {
          value: 1,
          setValueAtTime: vi.fn(),
          setValueCurveAtTime: vi.fn((...args: Array<unknown>) => curveCalls.push(args)),
          linearRampToValueAtTime: vi.fn(),
        },
        connect: vi.fn(),
        disconnect: vi.fn(),
      }));
      createBufferSource = vi.fn(() => {
        const src = {
          buffer: null,
          loop: false,
          onended: null as null | (() => void),
          connect: vi.fn(),
          disconnect: vi.fn(),
          start: vi.fn(),
          stop: vi.fn(),
        };
        createdSources.push(src);
        return src;
      });
    }
    window.AudioContext = SeamlessMockAudioContext as unknown as typeof AudioContext;
    window.fetch = vi.fn().mockResolvedValue(new Response(new Uint8Array([1, 2, 3, 4]), {status: 200})) as unknown as typeof fetch;

    const onError = vi.fn();
    const { result } = renderHook(() => useLocalAudioPreview(onError));

    await act(async () => {
      result.current.togglePreview({
        key: 'starter:starter-music-combat',
        url: 'https://cdn.nsb.gg/audio/tabletop/music/steel-and-initiative.ogg',
        volume: 85,
        loop: true,
        seamlessLoop: true,
      });
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(result.current.previewingKey).toBe('starter:starter-music-combat');
    expect(onError).not.toHaveBeenCalled();
    expect(createdSources.length).toBe(1);
    expect(createdSources[0].loop).toBe(true);
    expect(createdSources[0].start).toHaveBeenCalledTimes(1);
    expect(curveCalls.length).toBe(0);

    act(() => {
      result.current.stopPreview();
    });
    expect(createdSources[0].stop).toHaveBeenCalledTimes(1);
  });

  it('guards walzer:// preview URLs and starts/updates/tears down lazy browser Walzer preview cleanly', async () => {
    const { existsSync, readFileSync } = await import('node:fs');
    const { resolve } = await import('node:path');
    const { extractWalzerTrackId, isWalzerUrl, resolveWalzerAssetUrl, WALZER_TRACK_IDS } = await import('@/lib/walzer/ids');
    const { compileWalzerTrack } = await import('@/lib/walzer/engine');
    const { validateScore } = await import('walzerjs');

    expect(isWalzerUrl('walzer://realm_table')).toBe(true);
    expect(isWalzerUrl('https://cdn.nsb.gg/audio/tabletop/music/warm-hearth-lute.ogg')).toBe(false);
    expect(extractWalzerTrackId('walzer://tavern_hearth')).toBe('tavern_hearth');
    expect(extractWalzerTrackId('walzer://unknown_track')).toBeNull();
    expect(resolveTabletopPreviewUrl('walzer://realm_table', '123456.discordsays.com')).toBe('walzer://realm_table');
    expect(resolveWalzerAssetUrl('engine/music-engine.wasm')).toBe('/games-data/walzer/engine/music-engine.wasm');

    const walzerRoot = resolve(process.cwd(), 'public/games-data/walzer');
    expect(existsSync(`${walzerRoot}/engine/worklet.js`)).toBe(true);
    expect(existsSync(`${walzerRoot}/engine/music-engine.wasm`)).toBe(true);
    expect(existsSync(`${walzerRoot}/engine/LICENSE`)).toBe(true);
    expect(existsSync(`${walzerRoot}/THIRD_PARTY_NOTICES.txt`)).toBe(true);

    for (const id of WALZER_TRACK_IDS) {
      const compiled = compileWalzerTrack(id);
      expect(compiled.warnings).toEqual([]);
      expect(validateScore(compiled.score)).toEqual([]);
      for (const [assetId, src] of Object.entries(compiled.sources)) {
        expect(src.bundled, `${id} asset ${assetId} must be bundled`).toBe(true);
        expect(src.url).toBeTruthy();
        const rel = src.url!.replace(/^audio\//, '');
        expect(existsSync(`${walzerRoot}/audio/${rel}`), `missing FLAC for ${id}: ${rel}`).toBe(true);
      }
    }

    const posted: Array<Record<string, unknown>> = [];
    const origWorklet = (globalThis as Record<string, unknown>).AudioWorkletNode;
    class FakeAudioWorkletNode {
      port = {
        onmessage: null as ((ev: {data: Record<string, unknown>}) => void) | null,
        onmessageerror: null as (() => void) | null,
        postMessage: (msg: Record<string, unknown>) => {
          posted.push(msg);
          if (msg.type === 'load') {
            queueMicrotask(() => this.port.onmessage?.({data: {type: 'ready'}}));
          }
        },
      };
      connect = vi.fn();
      disconnect = vi.fn();
    }
    class WalzerMockAudioContext {
      state = 'running';
      currentTime = 1;
      sampleRate = 48000;
      destination = {};
      audioWorklet = {
        addModule: vi.fn().mockResolvedValue(undefined),
      };
      resume = vi.fn().mockResolvedValue(undefined);
      close = vi.fn().mockResolvedValue(undefined);
      createGain = vi.fn(() => ({
        gain: {
          value: 1,
          setValueAtTime: vi.fn(),
          setTargetAtTime: vi.fn(),
        },
        connect: vi.fn(),
        disconnect: vi.fn(),
      }));
    }
    (globalThis as Record<string, unknown>).AudioWorkletNode = FakeAudioWorkletNode;
    window.AudioContext = WalzerMockAudioContext as unknown as typeof AudioContext;

    const fetchedUrls: Array<string> = [];
    window.fetch = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      fetchedUrls.push(url);
      if (url.endsWith('music-engine.wasm')) {
        return new Response(new Uint8Array([0, 97, 115, 109]), {status: 200});
      }
      if (url.includes('/games-data/walzer/audio/')) {
        const rel = url.split('/games-data/walzer/audio/')[1]!.split('?')[0]!;
        const bytes = readFileSync(resolve(walzerRoot, 'audio', rel));
        return new Response(bytes, {status: 200});
      }
      return new Response(null, {status: 404});
    }) as unknown as typeof fetch;

    try {
      const onError = vi.fn();
      const { result } = renderHook(() => useLocalAudioPreview(onError));

      await act(async () => {
        result.current.togglePreview({
          key: 'starter:starter-music-walzer-realm-table',
          url: 'walzer://realm_table',
          title: 'Adaptive Dungeon & Bastion',
          intensity: 0.2,
          volume: 80,
          loop: true,
        });
        for (let i = 0; i < 8; i++) {
          await Promise.resolve();
        }
      });

      expect(onError).not.toHaveBeenCalled();
      expect(fetchedUrls.some((u) => u.startsWith('walzer://'))).toBe(false);
      expect(fetchedUrls.some((u) => u.includes('github'))).toBe(false);
      expect(result.current.previewingKey).toBe('starter:starter-music-walzer-realm-table');
      expect(result.current.previewingAdaptive).toBe(true);
      expect(result.current.previewingTitle).toBe('Adaptive Dungeon & Bastion');

      act(() => {
        result.current.setPreviewIntensity(0.95);
      });
      expect(posted.some((m) => m.type === 'intensity' && m.value === 0.95)).toBe(true);

      act(() => {
        result.current.stopPreview();
      });
      expect(result.current.previewingKey).toBeNull();
      expect(result.current.previewingAdaptive).toBe(false);
    } finally {
      if (origWorklet === undefined) {
        delete (globalThis as Record<string, unknown>).AudioWorkletNode;
      } else {
        (globalThis as Record<string, unknown>).AudioWorkletNode = origWorklet;
      }
    }
  });
});

describe('computeAudioBufferLoopBounds', () => {
  it('trims quiet head and ending decay tail while keeping continuous tracks unclipped', () => {
    const sampleRate = 1000;
    const faded = new Float32Array(12_000); // 12 s
    for (let i = 200; i < 7_000; i++) {
      faded[i] = 0.25;
    }
    for (let i = 7_000; i < 12_000; i++) {
      faded[i] = 0.005;
    }
    const trimmed = computeAudioBufferLoopBounds([faded], sampleRate);
    expect(trimmed.startSec).toBeCloseTo(0.2, 2);
    expect(trimmed.endSec).toBeGreaterThanOrEqual(6.9);
    expect(trimmed.endSec).toBeLessThanOrEqual(7.25);
    expect(trimmed.crossfadeSec).toBeGreaterThan(1.0);

    const flat = new Float32Array(12_000).fill(0.25);
    const untrimmed = computeAudioBufferLoopBounds([flat], sampleRate);
    expect(untrimmed.startSec).toBe(0);
    expect(untrimmed.endSec).toBe(12);
    expect(untrimmed.crossfadeSec).toBe(3.0);
  });
});

describe('ElevenLabs audio credit cost helpers', () => {
  it('computes SFX (600/s) and music (225/s) credit costs without float rounding drift', () => {
    expect(CREDITS_PER_SFX_SECOND).toBe(600);
    expect(CREDITS_PER_MUSIC_SECOND).toBe(225);
    expect(sfxCreditCost(1)).toBe(600);
    expect(sfxCreditCost(5)).toBe(3_000);
    expect(sfxCreditCost(1.1)).toBe(660);
    expect(musicCreditCost(5)).toBe(1_125);
    expect(musicCreditCost(15)).toBe(3_375);
  });
});
