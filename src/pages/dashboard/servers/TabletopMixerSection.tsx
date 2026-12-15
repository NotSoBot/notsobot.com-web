import {
  Check,
  ChevronDown,
  Coins,
  Dices,
  Flame,
  Headphones,
  Layers,
  Link2,
  ListMusic,
  Lock,
  Music,
  Pause,
  Pencil,
  Play,
  Plus,
  Repeat,
  Search,
  Shuffle,
  SkipForward,
  SlidersHorizontal,
  Square,
  Star,
  Trash2,
  Unlock,
  Upload,
  Volume2,
  Wand2,
  Waves,
  X,
  Zap,
} from 'lucide-react';
import { useCallback, useEffect, useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router';

import { matchesMusicCommunity, subscribeActivityMusicEvent } from '@/activity-games/voiceMusic';
import { Modal, openModalCount } from '@/components/ui/Modal';
import { NotSoPremiumIcon } from '@/components/ui/PremiumBadge';
import { Spinner } from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';
import { Routes } from '@/config';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useI18n } from '@/i18n';
import { useActivityPrefs } from '@/lib/activityPrefs';
import type {
  AudioAsset,
  AudioAssetKind,
  AudioAssetOverlap,
  AudioAssetRef,
  AudioAssetSource,
  AudioGenerationPlatform,
  AudioScene,
  DiscordSoundboardSound,
  GenerateAudioAssetBody,
  GuildTabletop,
  MeCredits,
  PatchAudioAssetBody,
  UserGuild,
} from '@/lib/api/types';
import {
  CREDITS_PER_MUSIC_SECOND,
  CREDITS_PER_SFX_SECOND,
  audioCreditCost,
} from '@/lib/credits';
import {
  errorMessage,
  useActivateTabletopSceneMutation,
  useControlTabletopAmbienceMutation,
  useControlTabletopMusicMutation,
  useCreateAudioAssetMutation,
  useCreateAudioSceneMutation,
  useDeleteAudioAssetMutation,
  useDeleteAudioSceneMutation,
  useGenerateAudioAssetMutation,
  useGuildCreditsQuery,
  useGuildScope,
  useGuildTabletopQuery,
  useJoinGuildMusicMutation,
  useMeCreditsQuery,
  useMeSettingsQuery,
  usePatchAudioAssetMutation,
  usePatchMeSettingsMutation,
  useSetGuildMusicModeMutation,
  useTriggerTabletopSfxMutation,
  useUploadAudioAssetMutation,
} from '@/lib/api/dashboardQueries';
import { dashboardServerPath } from './guildMeta';
import { cn, formatNumber } from '@/lib/utils';
import type { WalzerDeck } from '@/lib/walzer/engine';
import { extractWalzerTrackId, isWalzerUrl, resolveWalzerAssetUrl } from '@/lib/walzer/ids';

import { Panel, Skeleton } from '../ui';

export const ADAPTIVE_INTENSITY_PRESETS = [
  {id: 'explore', labelKey: 'tabletop.intensity_explore', value: 0.2, pct: 20},
  {id: 'tension', labelKey: 'tabletop.intensity_tension', value: 0.55, pct: 55},
  {id: 'combat', labelKey: 'tabletop.intensity_combat', value: 0.95, pct: 95},
] as const;

export type AdaptiveIntensityTier = (typeof ADAPTIVE_INTENSITY_PRESETS)[number]['id'];

export function intensityTierFor(value: number): AdaptiveIntensityTier {
  if (value >= 0.7) {
    return 'combat';
  }
  if (value >= 0.35) {
    return 'tension';
  }
  return 'explore';
}


export type TabletopSfxFilter = 'all' | 'favorites' | 'pinned' | 'discord_soundboard' | 'starter' | 'guild' | 'user';

export const SFX_CATEGORIES = ['all', 'combat', 'magic', 'ui', 'dungeon', 'creature', 'tavern', 'weather'] as const;
export type TabletopSfxCategory = (typeof SFX_CATEGORIES)[number];

const QUICK_FALLBACK_SFX_KEYS: ReadonlyArray<string> = [
  'starter:starter-sfx-sword',
  'starter:starter-sfx-arrow',
  'starter:starter-sfx-fireball',
  'starter:starter-sfx-heal',
  'starter:starter-sfx-crit',
  'starter:starter-sfx-fail',
  'starter:starter-sfx-dice',
];

const FAVORITES_STORAGE_KEY = 'nsb:tabletop:favorites:v1';
const COMPACT_STORAGE_KEY = 'nsb:tabletop:compact:v1';

export interface TabletopSfxPadItem {
  key: string,
  id: string,
  source: AudioAssetSource,
  name: string,
  emoji: string | null,
  url: string,
  defaultVolume: number,
  category?: string,
  discordGroup?: 'guild' | 'default',
  overlap?: AudioAssetOverlap,
  duck?: boolean,
  variantCount?: number,
  variants?: Array<string>,
}

export interface PreviewVariantChoice {
  index: number,
  total: number,
  url: string,
}

export function pickNextPreviewVariant(
  variants: ReadonlyArray<string>,
  previousUrl?: string | null,
): PreviewVariantChoice {
  const list = variants.filter(Boolean);
  if (list.length <= 1) {
    return {index: 1, total: Math.max(1, list.length), url: list[0] ?? ''};
  }
  const prevIndex = (previousUrl) ? list.indexOf(previousUrl) : -1;
  const nextIndex = (prevIndex + 1) % list.length;
  return {index: nextIndex + 1, total: list.length, url: list[nextIndex]};
}

export function soundboardToSfxPad(sound: DiscordSoundboardSound): TabletopSfxPadItem {
  const id = sound.id ?? sound.sound_id ?? '';
  const isDefault = sound.default ?? sound.default_sound ?? false;
  const rawVolume = (typeof sound.volume === 'number' && Number.isFinite(sound.volume)) ? sound.volume : 100;
  const defaultVolume = Math.max(0, Math.min(150, Math.round(rawVolume)));
  return {
    key: `discord_soundboard:${id}`,
    id,
    source: 'discord_soundboard',
    name: sound.name,
    emoji: sound.emoji_name,
    url: sound.url,
    defaultVolume,
    category: 'soundboard',
    discordGroup: (isDefault) ? 'default' : 'guild',
  };
}

export function assetToSfxPad(asset: AudioAsset): TabletopSfxPadItem {
  const variantCount = (asset.variants && asset.variants.length > 1) ? asset.variants.length : undefined;
  return {
    key: `${asset.source}:${asset.id}`,
    id: asset.id,
    source: asset.source,
    name: asset.name,
    emoji: asset.emoji ?? null,
    url: asset.url,
    defaultVolume: asset.default_volume,
    category: asset.category ?? 'custom',
    overlap: asset.overlap,
    duck: asset.duck,
    ...(variantCount ? {variantCount, variants: asset.variants ? [...asset.variants] : undefined} : {}),
  };
}

export function collectTabletopSfx(data: Pick<GuildTabletop, 'discord_soundboard' | 'guild_assets' | 'starter_pack' | 'user_assets'>): Array<TabletopSfxPadItem> {
  const userSfx = data.user_assets.filter((a) => a.kind === 'sfx').map(assetToSfxPad);
  const guildSfx = data.guild_assets.filter((a) => a.kind === 'sfx').map(assetToSfxPad);
  const starterSfx = data.starter_pack.assets.filter((a) => a.kind === 'sfx').map(assetToSfxPad);
  const sbGuild = data.discord_soundboard.guild_sounds.map(soundboardToSfxPad);
  const sbDefault = data.discord_soundboard.default_sounds.map(soundboardToSfxPad);
  return [...sbGuild, ...userSfx, ...guildSfx, ...starterSfx, ...sbDefault];
}

export function resolvePinnedSfxPads(
  pads: ReadonlyArray<TabletopSfxPadItem>,
  activeScene: AudioScene | null | undefined,
): Array<TabletopSfxPadItem> {
  if (!activeScene?.pinned_sfx?.length) {
    return [];
  }
  const byKey = new Map(pads.map((p) => [p.key, p] as const));
  const result: Array<TabletopSfxPadItem> = [];
  for (const ref of activeScene.pinned_sfx) {
    const found = byKey.get(`${ref.source}:${ref.id}`);
    if (found) {
      result.push(found);
    }
  }
  return result;
}

export function resolveQuickSfxPads(
  allPads: ReadonlyArray<TabletopSfxPadItem>,
  pinnedPads: ReadonlyArray<TabletopSfxPadItem>,
  favoriteKeys: ReadonlyArray<string>,
  max = 9,
): Array<TabletopSfxPadItem> {
  const byKey = new Map(allPads.map((p) => [p.key, p] as const));
  const out: Array<TabletopSfxPadItem> = [];
  const seen = new Set<string>();
  const push = (pad: TabletopSfxPadItem | undefined) => {
    if (!pad || seen.has(pad.key) || out.length >= max) {
      return;
    }
    seen.add(pad.key);
    out.push(pad);
  };
  for (const key of favoriteKeys) {
    push(byKey.get(key));
  }
  for (const pad of pinnedPads) {
    push(pad);
  }
  if (out.length === 0) {
    for (const key of QUICK_FALLBACK_SFX_KEYS) {
      push(byKey.get(key));
    }
  }
  return out;
}

export function filterTabletopSfx(
  pads: ReadonlyArray<TabletopSfxPadItem>,
  filter: TabletopSfxFilter,
  query: string,
  pinnedPads: ReadonlyArray<TabletopSfxPadItem> = [],
  favoriteKeys: ReadonlyArray<string> = [],
  category: TabletopSfxCategory = 'all',
): Array<TabletopSfxPadItem> {
  const favSet = new Set(favoriteKeys);
  const pool = (filter === 'pinned')
    ? pinnedPads
    : (filter === 'favorites')
      ? pads.filter((pad) => favSet.has(pad.key))
      : pads;
  const q = query.trim().toLowerCase();
  return pool.filter((pad) => {
    if (filter !== 'all' && filter !== 'pinned' && filter !== 'favorites' && pad.source !== filter) {
      return false;
    }
    if (category !== 'all' && pad.category !== category) {
      return false;
    }
    if (q && !pad.name.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });
}

// Quick cues keep their keys; remaining keys follow the filtered board in display order.
export function resolveSfxHotkeys(quick: ReadonlyArray<TabletopSfxPadItem>, visible: ReadonlyArray<TabletopSfxPadItem>) {
  const pads = new Map<string, TabletopSfxPadItem>();
  for (const pad of [...quick, ...visible]) {
    pads.set(pad.key, pad);
    if (pads.size === 9) break;
  }
  return Array.from(pads.values());
}

function collectByKind(data: GuildTabletop, kind: AudioAssetKind): Array<AudioAsset> {
  return [
    ...data.starter_pack.assets.filter((a) => a.kind === kind),
    ...data.guild_assets.filter((a) => a.kind === kind),
    ...data.user_assets.filter((a) => a.kind === kind),
  ];
}

function playMockPreviewChime() {
  try {
    const Ctx = window.AudioContext || (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
    if (!Ctx) {
      return;
    }
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.23);
    osc.onended = () => void ctx.close().catch(() => null);
  } catch {
    // Ignore blocked Web Audio contexts in headless/sandboxed environments
  }
}

interface LocalPreviewControls {
  audioElement: ReactNode,
  cuedVariants: Record<string, PreviewVariantChoice>,
  loadingKey: string | null,
  previewingKey: string | null,
  previewingAdaptive: boolean,
  previewingTitle: string | null,
  previewIntensity: number,
  setPreviewIntensity: (value: number) => void,
  consumeCuedVariant: (key: string) => string | null,
  stopPreview: () => void,
  togglePreview: (opts: {
    key: string,
    url: string,
    title?: string,
    intensity?: number,
    variants?: ReadonlyArray<string>,
    volume?: number,
    loop?: boolean,
    seamlessLoop?: boolean,
  }) => void,
}

const DISCORD_SOUNDBOARD_URL_RE = /^https:\/\/cdn\.discordapp\.com\/soundboard-sounds\/(\d{1,21})(?:$|[?#])/;
const PREVIEW_BLOB_CACHE_MAX = 24;

export interface AudioBufferLoopBounds {
  startSec: number,
  endSec: number,
  crossfadeSec: number,
}

export function computeAudioBufferLoopBounds(
  channels: ReadonlyArray<Float32Array>,
  sampleRate: number,
): AudioBufferLoopBounds {
  const totalSamples = channels[0]?.length ?? 0;
  const totalSec = (sampleRate > 0) ? totalSamples / sampleRate : 0;
  if (totalSec < 4 || !channels.length || sampleRate <= 0) {
    return {startSec: 0, endSec: totalSec, crossfadeSec: 0};
  }
  const winSamples = Math.max(1, Math.round(sampleRate * 0.1)); // 100 ms windows
  const winCount = Math.floor(totalSamples / winSamples);
  if (winCount < 40) {
    return {startSec: 0, endSec: totalSec, crossfadeSec: 0};
  }
  const msqs = new Float64Array(winCount);
  const channelCount = channels.length;
  for (let w = 0; w < winCount; w++) {
    const start = w * winSamples;
    const end = start + winSamples;
    let sum = 0;
    for (let c = 0; c < channelCount; c++) {
      const ch = channels[c];
      for (let i = start; i < end; i++) {
        const v = ch[i];
        sum += v * v;
      }
    }
    msqs[w] = sum / (winSamples * channelCount);
  }
  const toDb = (msq: number): number => (msq > 1e-10 ? 10 * Math.log10(msq) : -100);
  const maxHeadTrim = Math.min(5, winCount - 30);
  let headTrim = 0;
  while (headTrim < maxHeadTrim && toDb(msqs[headTrim]) < -38) {
    headTrim++;
  }
  const refStart = Math.min(2, headTrim);
  const refEnd = Math.min(winCount, 52);
  let refSum = 0;
  let refN = 0;
  for (let w = refStart; w < refEnd; w++) {
    refSum += msqs[w];
    refN++;
  }
  const refDb = refN > 0 ? toDb(refSum / refN) : -18;
  const trimThresholdDb = Math.max(-36, Math.min(-26, refDb - 9));
  const minKeepWindows = Math.max(headTrim + 30, Math.ceil(winCount * 0.55));
  let tailKeep = winCount;
  while (tailKeep > minKeepWindows && (winCount - tailKeep) < 70) {
    const mean3 = (msqs[tailKeep - 3] + msqs[tailKeep - 2] + msqs[tailKeep - 1]) / 3;
    if (toDb(mean3) < trimThresholdDb) {
      tailKeep--;
    } else {
      break;
    }
  }
  const startSec = headTrim * 0.1;
  const endSec = Math.min(totalSec, tailKeep * 0.1);
  const span = Math.max(0, endSec - startSec);
  const crossfadeSec = (span >= 1.6) ? Math.min(3.5, Math.max(0.4, span / 4)) : 0;
  return {startSec, endSec, crossfadeSec};
}

export function extractDiscordSoundboardId(url: string): string | null {
  const match = DISCORD_SOUNDBOARD_URL_RE.exec(url.trim());
  return match ? match[1] : null;
}

export function resolveTabletopPreviewUrl(url: string, hostname: string = window.location.hostname): string {
  const trimmed = url.trim();
  if (isWalzerUrl(trimmed)) {
    return trimmed;
  }
  if (hostname === 'discordsays.com' || hostname.endsWith('.discordsays.com')) {
    const soundId = extractDiscordSoundboardId(trimmed);
    if (soundId) {
      return `/.proxy/cdn-discord-soundboard-sounds/${soundId}`;
    }
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'https:' && parsed.hostname === 'cdn.nsb.gg') {
        return `/.proxy/cdn-nsb-gg${parsed.pathname}${parsed.search}`;
      }
    } catch {
      // Leave malformed URLs unchanged
    }
  }
  return trimmed;
}

export function useLocalAudioPreview(onError: () => void): LocalPreviewControls {
  const audioRef = useRef<HTMLAudioElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const activeNodesRef = useRef<Set<{source: AudioBufferSourceNode, gain: GainNode}>>(new Set());
  const walzerDeckRef = useRef<WalzerDeck | null>(null);
  const previewIntensityRef = useRef<number>(0.2);
  const loopTimerRef = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const blobCacheRef = useRef<Map<string, Blob>>(new Map());
  const activeKeyRef = useRef<string | null>(null);
  const mockTimerRef = useRef<number | null>(null);
  const [ previewingKey, setPreviewingKey ] = useState<string | null>(null);
  const [ previewingAdaptive, setPreviewingAdaptive ] = useState(false);
  const [ previewingTitle, setPreviewingTitle ] = useState<string | null>(null);
  const [ previewIntensity, setPreviewIntensityState ] = useState<number>(0.2);
  const [ loadingKey, setLoadingKey ] = useState<string | null>(null);
  const [ cuedVariants, setCuedVariants ] = useState<Record<string, PreviewVariantChoice>>({});

  const clearMockTimer = () => {
    if (mockTimerRef.current !== null) {
      window.clearTimeout(mockTimerRef.current);
      mockTimerRef.current = null;
    }
  };

  const stopPlayback = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    if (walzerDeckRef.current) {
      const deck = walzerDeckRef.current;
      walzerDeckRef.current = null;
      deck.stop(0.15);
    }
    if (loopTimerRef.current !== null) {
      window.clearTimeout(loopTimerRef.current);
      loopTimerRef.current = null;
    }
    for (const entry of activeNodesRef.current) {
      entry.source.onended = null;
      try {
        entry.source.stop();
      } catch {
        // Ignore already-stopped nodes
      }
      try {
        entry.source.disconnect();
      } catch {
        // Ignore already-disconnected nodes
      }
      try {
        entry.gain.disconnect();
      } catch {
        // Ignore already-disconnected gain nodes
      }
    }
    activeNodesRef.current.clear();
    const node = sourceNodeRef.current;
    if (node) {
      sourceNodeRef.current = null;
      node.onended = null;
      try {
        node.stop();
      } catch {
        // Ignore already-stopped nodes
      }
      try {
        node.disconnect();
      } catch {
        // Ignore already-disconnected nodes
      }
    }
    const el = audioRef.current;
    if (el) {
      el.pause();
      try {
        el.currentTime = 0;
      } catch {
        // Ignore seek errors before metadata loads
      }
    }
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
  }, []);

  const stopPreview = useCallback(() => {
    clearMockTimer();
    activeKeyRef.current = null;
    setPreviewingKey(null);
    setPreviewingAdaptive(false);
    setPreviewingTitle(null);
    setLoadingKey(null);
    stopPlayback();
  }, [stopPlayback]);

  const setPreviewIntensity = useCallback((value: number) => {
    const clamped = Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0.2;
    previewIntensityRef.current = clamped;
    setPreviewIntensityState(clamped);
    walzerDeckRef.current?.setIntensity(clamped);
  }, []);

  useEffect(() => () => {
    clearMockTimer();
    activeKeyRef.current = null;
    stopPlayback();
    const el = audioRef.current;
    if (el) {
      el.removeAttribute('src');
    }
    const ctx = audioCtxRef.current;
    if (ctx) {
      audioCtxRef.current = null;
      void ctx.close().catch(() => null);
    }
  }, [stopPlayback]);

  const togglePreview = useCallback((opts: {
    key: string,
    url: string,
    title?: string,
    intensity?: number,
    variants?: ReadonlyArray<string>,
    volume?: number,
    loop?: boolean,
    seamlessLoop?: boolean,
  }) => {
    if (activeKeyRef.current === opts.key) {
      stopPreview();
      return;
    }
    clearMockTimer();
    stopPlayback();
    setPreviewingAdaptive(false);
    setPreviewingTitle(opts.title ?? null);

    let targetUrl = opts.url;
    if (opts.variants && opts.variants.length > 1) {
      const next = pickNextPreviewVariant(opts.variants, cuedVariants[opts.key]?.url);
      targetUrl = next.url;
      setCuedVariants((prev) => ({...prev, [opts.key]: next}));
    }
    if (!targetUrl) {
      return;
    }

    // Create/resume AudioContext synchronously inside the click gesture so Safari/Chromium keep audio unlocked
    // across the async fetch below.
    let ctx = audioCtxRef.current;
    if (!ctx) {
      const Ctx = window.AudioContext || (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
      if (Ctx) {
        try {
          ctx = new Ctx();
          audioCtxRef.current = ctx;
        } catch {
          ctx = null;
        }
      }
    }
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().catch(() => null);
    }

    const controller = new AbortController();
    abortRef.current = controller;
    activeKeyRef.current = opts.key;
    setLoadingKey(opts.key);
    setPreviewingKey(null);

    const walzerTrack = extractWalzerTrackId(targetUrl);
    if (walzerTrack || isWalzerUrl(targetUrl)) {
      const initialIntensity = (typeof opts.intensity === 'number' && Number.isFinite(opts.intensity))
        ? Math.max(0, Math.min(1, opts.intensity))
        : 0.2;
      previewIntensityRef.current = initialIntensity;
      setPreviewIntensityState(initialIntensity);
      void (async () => {
        try {
          if (!walzerTrack || !ctx) {
            throw new Error('Walzer preview unavailable');
          }
          if (ctx.state === 'suspended') {
            void ctx.resume().catch(() => null);
          }
          const { startWalzerDeck } = await import('@/lib/walzer/engine');
          const deck = await startWalzerDeck(ctx, ctx.destination, walzerTrack, {
            intensity: previewIntensityRef.current,
            resolveAssetUrl: resolveWalzerAssetUrl,
            signal: controller.signal,
            volume: opts.volume ?? 80,
          });
          if (controller.signal.aborted || activeKeyRef.current !== opts.key) {
            deck?.stop(0);
            return;
          }
          if (!deck) {
            throw new Error('Walzer AudioWorklet unavailable');
          }
          walzerDeckRef.current = deck;
          deck.setIntensity(previewIntensityRef.current);
          setLoadingKey(null);
          setPreviewingKey(opts.key);
          setPreviewingAdaptive(true);
        } catch {
          if (controller.signal.aborted || activeKeyRef.current !== opts.key) {
            return;
          }
          activeKeyRef.current = null;
          setLoadingKey(null);
          setPreviewingKey(null);
          setPreviewingAdaptive(false);
          setPreviewingTitle(null);
          onError();
        }
      })();
      return;
    }

    const loadBlob = async (): Promise<Blob> => {
      const cached = blobCacheRef.current.get(targetUrl);
      if (cached) {
        blobCacheRef.current.delete(targetUrl);
        blobCacheRef.current.set(targetUrl, cached);
        return cached;
      }
      const fetchUrl = resolveTabletopPreviewUrl(targetUrl);
      const response = await fetch(fetchUrl, {signal: controller.signal});
      if (!response.ok) {
        throw new Error(`Preview fetch failed (${response.status})`);
      }
      const blob = await response.blob();
      if (blobCacheRef.current.size >= PREVIEW_BLOB_CACHE_MAX) {
        const oldest = blobCacheRef.current.keys().next().value;
        if (oldest !== undefined) {
          blobCacheRef.current.delete(oldest);
        }
      }
      blobCacheRef.current.set(targetUrl, blob);
      return blob;
    };

    const playBlob = async (blob: Blob): Promise<void> => {
      if (ctx) {
        try {
          if (ctx.state === 'suspended') {
            await ctx.resume();
          }
          const arrayBuf = await blob.arrayBuffer();
          const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
          if (controller.signal.aborted || activeKeyRef.current !== opts.key) {
            return;
          }
          const baseGain = Math.min(1.5, Math.max(0.05, (opts.volume ?? 100) / 100));
          const canScheduleCrossfade = Boolean(
            opts.loop &&
            !opts.seamlessLoop &&
            decoded.duration >= 4 &&
            typeof decoded.numberOfChannels === 'number' &&
            decoded.numberOfChannels > 0 &&
            typeof decoded.getChannelData === 'function' &&
            typeof ctx.currentTime === 'number',
          );
          if (canScheduleCrossfade) {
            const channels = Array.from({length: decoded.numberOfChannels}, (_, i) => decoded.getChannelData(i));
            const bounds = computeAudioBufferLoopBounds(channels, decoded.sampleRate || ctx.sampleRate || 48000);
            if (bounds.crossfadeSec > 0) {
              const fadeSteps = 64;
              const fadeInCurve = new Float32Array(fadeSteps);
              const fadeOutCurve = new Float32Array(fadeSteps);
              for (let i = 0; i < fadeSteps; i++) {
                const angle = (i / (fadeSteps - 1)) * (Math.PI / 2);
                fadeInCurve[i] = Math.sin(angle) * baseGain;
                fadeOutCurve[i] = Math.cos(angle) * baseGain;
              }
              const loopSpan = Math.max(bounds.crossfadeSec * 2, bounds.endSec - bounds.startSec);
              const schedulePass = (startAt: number, offsetSec: number, durationSec: number, fadeIn: boolean) => {
                if (controller.signal.aborted || activeKeyRef.current !== opts.key) {
                  return;
                }
                const source = ctx.createBufferSource();
                source.buffer = decoded;
                const gain = ctx.createGain();
                const gParam = gain.gain;
                const fadeOutAt = Math.max(startAt + 0.01, startAt + durationSec - bounds.crossfadeSec);
                if (typeof gParam.setValueCurveAtTime === 'function') {
                  if (fadeIn) {
                    gParam.setValueCurveAtTime(fadeInCurve, startAt, bounds.crossfadeSec);
                  } else if (typeof gParam.setValueAtTime === 'function') {
                    gParam.setValueAtTime(baseGain, startAt);
                  } else {
                    gParam.value = baseGain;
                  }
                  gParam.setValueCurveAtTime(fadeOutCurve, fadeOutAt, bounds.crossfadeSec);
                } else {
                  if (fadeIn) {
                    if (typeof gParam.setValueAtTime === 'function') {
                      gParam.setValueAtTime(0, startAt);
                    }
                    if (typeof gParam.linearRampToValueAtTime === 'function') {
                      gParam.linearRampToValueAtTime(baseGain, startAt + bounds.crossfadeSec);
                    } else {
                      gParam.value = baseGain;
                    }
                  } else if (typeof gParam.setValueAtTime === 'function') {
                    gParam.setValueAtTime(baseGain, startAt);
                  } else {
                    gParam.value = baseGain;
                  }
                  if (typeof gParam.setValueAtTime === 'function') {
                    gParam.setValueAtTime(baseGain, fadeOutAt);
                  }
                  if (typeof gParam.linearRampToValueAtTime === 'function') {
                    gParam.linearRampToValueAtTime(0, fadeOutAt + bounds.crossfadeSec);
                  }
                }
                source.connect(gain);
                gain.connect(ctx.destination);
                const entry = {source, gain};
                activeNodesRef.current.add(entry);
                source.onended = () => {
                  activeNodesRef.current.delete(entry);
                  try {
                    source.disconnect();
                    gain.disconnect();
                  } catch {
                    // Ignore disconnected nodes
                  }
                };
                source.start(startAt, offsetSec, durationSec);
                const nextOverlapAt = startAt + durationSec - bounds.crossfadeSec;
                const leadMs = Math.max(50, (nextOverlapAt - ctx.currentTime - 0.8) * 1000);
                loopTimerRef.current = window.setTimeout(() => {
                  schedulePass(nextOverlapAt, bounds.startSec, loopSpan, true);
                }, leadMs);
              };
              schedulePass(ctx.currentTime, 0, bounds.endSec, false);
              setLoadingKey(null);
              setPreviewingKey(opts.key);
              return;
            }
          }
          const source = ctx.createBufferSource();
          source.buffer = decoded;
          source.loop = Boolean(opts.loop);
          const gain = ctx.createGain();
          gain.gain.value = baseGain;
          source.connect(gain);
          gain.connect(ctx.destination);
          sourceNodeRef.current = source;
          source.onended = () => {
            if (sourceNodeRef.current === source) {
              sourceNodeRef.current = null;
              if (activeKeyRef.current === opts.key) {
                activeKeyRef.current = null;
                setLoadingKey(null);
                setPreviewingKey(null);
              }
            }
          };
          source.start();
          setLoadingKey(null);
          setPreviewingKey(opts.key);
          return;
        } catch {
          // Fall back to a same-origin blob: URL on <audio> if decodeAudioData cannot decode the container
        }
      }

      if (controller.signal.aborted || activeKeyRef.current !== opts.key) {
        return;
      }
      const el = audioRef.current;
      if (!el) {
        throw new Error('No audio output element');
      }
      const objectUrl = URL.createObjectURL(blob);
      objectUrlRef.current = objectUrl;
      el.src = objectUrl;
      el.loop = Boolean(opts.loop);
      el.volume = Math.min(1, Math.max(0.05, ((opts.volume ?? 100) / 125)));
      await el.play();
      if (controller.signal.aborted || activeKeyRef.current !== opts.key) {
        return;
      }
      setLoadingKey(null);
      setPreviewingKey(opts.key);
    };

    void (async () => {
      try {
        const blob = await loadBlob();
        if (controller.signal.aborted || activeKeyRef.current !== opts.key) {
          return;
        }
        await playBlob(blob);
      } catch {
        if (controller.signal.aborted || activeKeyRef.current !== opts.key) {
          return;
        }
        if (import.meta.env.VITE_DASHBOARD_MOCKS === 'true') {
          setLoadingKey(null);
          setPreviewingKey(opts.key);
          playMockPreviewChime();
          mockTimerRef.current = window.setTimeout(() => {
            if (activeKeyRef.current === opts.key) {
              activeKeyRef.current = null;
              setPreviewingKey(null);
            }
          }, 1200);
          return;
        }
        activeKeyRef.current = null;
        setLoadingKey(null);
        setPreviewingKey(null);
        onError();
      }
    })();
  }, [cuedVariants, onError, stopPlayback, stopPreview]);

  const consumeCuedVariant = useCallback((key: string): string | null => {
    const entry = cuedVariants[key];
    if (!entry) {
      return null;
    }
    setCuedVariants((prev) => {
      if (!prev[key]) {
        return prev;
      }
      const next = {...prev};
      delete next[key];
      return next;
    });
    return entry.url;
  }, [cuedVariants]);

  const audioElement = (
    <audio
      ref={audioRef}
      preload='none'
      className='hidden'
      onEnded={() => {
        activeKeyRef.current = null;
        setLoadingKey(null);
        setPreviewingKey(null);
      }}
    />
  );

  return {
    audioElement,
    cuedVariants,
    loadingKey,
    previewingAdaptive,
    previewingKey,
    previewingTitle,
    previewIntensity,
    setPreviewIntensity,
    consumeCuedVariant,
    stopPreview,
    togglePreview,
  };
}

function slotUsageTone(used: number, max: number): string {
  if (max > 0 && used >= max) {
    return 'text-danger-text';
  }
  if (max > 0 && used / max >= 0.8) {
    return 'text-warning-text';
  }
  return 'text-muted';
}

function SlotUsageInline({
  guildUsed,
  guildMax,
  userUsed,
  userMax,
}: {
  guildUsed: number,
  guildMax: number,
  userUsed: number,
  userMax: number,
}) {
  const { t } = useI18n();
  const guildText = `${guildUsed}/${guildMax}`;
  const userText = `${userUsed}/${userMax}`;
  return (
    <span className='inline-flex flex-wrap items-center gap-1.5 text-xs text-subtle tabular-nums'>
      <span>{t('tabletop.slots_label')}:</span>
      <span>{t('tabletop.source_guild')}</span>
      <span className={cn('font-mono font-medium', slotUsageTone(guildUsed, guildMax))}>{guildText}</span>
      <span aria-hidden>·</span>
      <span>{t('tabletop.you')}</span>
      <span className={cn('font-mono font-medium', slotUsageTone(userUsed, userMax))}>{userText}</span>
    </span>
  );
}

// The host and DJs can bypass either lock. Being outside voice is a separate restriction.
export function tabletopLocks(data?: GuildTabletop) {
  const mixLockedForMe = !!data?.locked && !data.can_lock;
  const sfxLockedForMe = !!data?.sfx_locked && !data.can_lock;
  const message = mixLockedForMe
    ? (sfxLockedForMe ? 'tabletop.all_locked' : 'tabletop.mix_locked')
    : (sfxLockedForMe ? 'tabletop.sfx_locked_error' : null);
  return {mixLockedForMe, sfxLockedForMe, message} as const;
}

export function TabletopMixerSection({ guild, view = 'tabletop' }: {guild: UserGuild, view?: 'tabletop' | 'library'}) {
  const { t } = useI18n();
  const toast = useToast();
  const prefs = useActivityPrefs();
  const osReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const reducedMotion = prefs.lessMotion || osReducedMotion;
  const { data, isPending, error, refetch } = useGuildTabletopQuery(guild.id);
  const { mixLockedForMe, sfxLockedForMe, message: lockMessage } = tabletopLocks(data);
  const joinMutation = useJoinGuildMusicMutation(guild.id);
  const modeMutation = useSetGuildMusicModeMutation(guild.id);
  const musicMutation = useControlTabletopMusicMutation(guild.id);
  const ambienceMutation = useControlTabletopAmbienceMutation(guild.id);
  const sfxMutation = useTriggerTabletopSfxMutation(guild.id);
  const sceneMutation = useActivateTabletopSceneMutation(guild.id);
  const createAssetMutation = useCreateAudioAssetMutation(guild.id);
  const uploadAssetMutation = useUploadAudioAssetMutation(guild.id);
  const generateAssetMutation = useGenerateAudioAssetMutation(guild.id);
  const patchAssetMutation = usePatchAudioAssetMutation(guild.id);
  const deleteAssetMutation = useDeleteAudioAssetMutation(guild.id);
  const createSceneMutation = useCreateAudioSceneMutation(guild.id);
  const deleteSceneMutation = useDeleteAudioSceneMutation(guild.id);

  const [ sfxFilter, setSfxFilter ] = useState<TabletopSfxFilter>('all');
  const [ sfxCategory, setSfxCategory ] = useState<TabletopSfxCategory>('all');
  const [ sfxSearch, setSfxSearch ] = useState('');
  const [ favoriteKeys, setFavoriteKeys ] = useState<Array<string>>(() => {
    try {
      const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
      const parsed = (raw) ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });
  const [ compactMode, setCompactMode ] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(COMPACT_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [ copiedWebLink, setCopiedWebLink ] = useState(false);
  const copiedTimerRef = useRef<number | null>(null);
  const [ activeTriggers, setActiveTriggers ] = useState<Record<string, {by: string, until: number}>>({});
  const [ lastTriggeredNotice, setLastTriggeredNotice ] = useState<string | null>(null);
  const [ addAssetRequest, setAddAssetRequest ] = useState<{mode: 'file' | 'url' | 'generate', kind: AudioAssetKind} | null>(null);
  const [ editingAsset, setEditingAsset ] = useState<{target: 'guild' | 'user', asset: AudioAsset} | null>(null);
  const [ saveSceneOpen, setSaveSceneOpen ] = useState(false);
  const [ musicFilter, setMusicFilter ] = useState<'all' | 'adaptive'>('all');
  const [ intensityDraftPct, setIntensityDraftPct ] = useState<number | null>(null);

  const toggleFavorite = useCallback((key: string) => {
    setFavoriteKeys((prev) => {
      const next = (prev.includes(key)) ? prev.filter((k) => k !== key) : [...prev, key];
      try {
        window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  }, []);

  const toggleCompactMode = useCallback(() => {
    setCompactMode((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(COMPACT_STORAGE_KEY, next ? '1' : '0');
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  useEffect(() => () => {
    if (copiedTimerRef.current !== null) {
      window.clearTimeout(copiedTimerRef.current);
    }
  }, []);
  const notifyPreviewError = useCallback(() => {
    toast(t('tabletop.preview_error'), 'error');
  }, [t, toast]);
  const preview = useLocalAudioPreview(notifyPreviewError);

  // Listen for live SFX triggers over Activity WebSocket
  useEffect(() => {
    return subscribeActivityMusicEvent((event) => {
      if (!matchesMusicCommunity(event, guild.id, guild.discord_guild_id)) {
        return;
      }
      if (event.t === 'music_sfx') {
        if (event.stopped) {
          setActiveTriggers({});
          setLastTriggeredNotice(null);
          return;
        }
        if (event.source && event.asset_id) {
          const key = `${event.source}:${event.asset_id}`;
          const by = event.username || t('tabletop.someone');
          setActiveTriggers((prev) => ({...prev, [key]: {by, until: Date.now() + 1800}}));
          setLastTriggeredNotice(t('tabletop.triggered_by', {name: event.name || event.asset_id, user: by}));
        }
      } else {
        void refetch();
      }
    });
  }, [guild.id, guild.discord_guild_id, refetch, t]);

  // Clear expired trigger pulse badges
  useEffect(() => {
    const keys = Object.keys(activeTriggers);
    if (!keys.length) {
      return;
    }
    const timer = window.setInterval(() => {
      const now = Date.now();
      setActiveTriggers((prev) => {
        let changed = false;
        const next: Record<string, {by: string, until: number}> = {};
        for (const [key, val] of Object.entries(prev)) {
          if (val.until > now) {
            next[key] = val;
          } else {
            changed = true;
          }
        }
        return (changed) ? next : prev;
      });
    }, 300);
    return () => window.clearInterval(timer);
  }, [activeTriggers]);

  const allScenes = useMemo<Array<AudioScene>>(() => {
    if (!data) {
      return [];
    }
    return [
      ...data.starter_pack.scenes,
      ...data.guild_scenes,
      ...data.user_scenes,
    ];
  }, [data]);
  const activeScene = useMemo(
    () => allScenes.find((s) => s.id === data?.state.active_scene_id) ?? null,
    [allScenes, data?.state.active_scene_id],
  );
  const allSfx = useMemo(() => (data) ? collectTabletopSfx(data) : [], [data]);
  const pinnedSfx = useMemo(() => resolvePinnedSfxPads(allSfx, activeScene), [allSfx, activeScene]);
  const quickSfx = useMemo(() => resolveQuickSfxPads(allSfx, pinnedSfx, favoriteKeys, 9), [allSfx, pinnedSfx, favoriteKeys]);
  const favoriteKeySet = useMemo(() => new Set(favoriteKeys), [favoriteKeys]);
  const favoritePadsCount = useMemo(
    () => allSfx.filter((p) => favoriteKeySet.has(p.key)).length,
    [allSfx, favoriteKeySet],
  );
  const visibleSfx = useMemo(
    () => filterTabletopSfx(allSfx, sfxFilter, sfxSearch, pinnedSfx, favoriteKeys, sfxCategory),
    [allSfx, sfxFilter, sfxSearch, pinnedSfx, favoriteKeys, sfxCategory],
  );
  const boundPads = useMemo(() => resolveSfxHotkeys(quickSfx, visibleSfx), [quickSfx, visibleSfx]);
  const hotkeys = useMemo(() => new Map(boundPads.map((pad, i) => [pad.key, i + 1])), [boundPads]);
  const musicAssets = useMemo(() => (data) ? collectByKind(data, 'music') : [], [data]);
  const adaptiveMusicCount = useMemo(
    () => musicAssets.filter((a) => Boolean(a.adaptive || a.walzer_track || isWalzerUrl(a.url))).length,
    [musicAssets],
  );
  const visibleMusicAssets = useMemo(
    () => (musicFilter === 'adaptive')
      ? musicAssets.filter((a) => Boolean(a.adaptive || a.walzer_track || isWalzerUrl(a.url)))
      : musicAssets,
    [musicAssets, musicFilter],
  );
  const ambienceAssets = useMemo(() => (data) ? collectByKind(data, 'ambience') : [], [data]);

  useEffect(() => {
    setIntensityDraftPct(null);
  }, [guild.id, data?.state.music?.source, data?.state.music?.id]);

  const fireSfx = async (pad: TabletopSfxPadItem) => {
    if (!data?.in_bot_voice) {
      toast(t('tabletop.join_bot_vc_first'), 'error');
      return;
    }
    if (sfxLockedForMe) {
      toast(t('tabletop.sfx_locked_error'), 'error');
      return;
    }
    preview.stopPreview();
    const cuedVariantUrl = preview.consumeCuedVariant(pad.key);
    setActiveTriggers((prev) => ({...prev, [pad.key]: {by: t('tabletop.you'), until: Date.now() + 1500}}));
    try {
      await sfxMutation.mutateAsync({
        action: 'trigger',
        asset: {source: pad.source, id: pad.id},
        volume: pad.defaultVolume,
        ...(cuedVariantUrl ? {variant_url: cuedVariantUrl} : {}),
      });
    } catch (err) {
      toast(errorMessage(err, t('tabletop.error')), 'error');
    }
  };

  // The same assignments drive the quick strip, the full board and the keyboard.
  useEffect(() => {
    if (view !== 'tabletop' || !data?.in_bot_voice || sfxLockedForMe) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (openModalCount() > 0 || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }
      const digit = Number(event.key);
      if (digit >= 1 && digit <= 9) {
        const pad = boundPads[digit - 1];
        if (pad) {
          event.preventDefault();
          void fireSfx(pad);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (isPending && !data) {
    return (
      <div className='space-y-4'>
        <Skeleton className='h-24 w-full bg-surface'/>
        <Skeleton className='h-56 w-full bg-surface'/>
      </div>
    );
  }

  if (error && !data) {
    return (
      <Panel title={t('tabletop.title')}>
        <p role='alert' className='text-sm text-danger-text'>{errorMessage(error, t('tabletop.load_error'))}</p>
      </Panel>
    );
  }

  if (!data) {
    return null;
  }

  const isTabletop = data.mode === 'tabletop';
  const canEdit = data.can_edit && !mixLockedForMe;
  const canFireSfx = data.in_bot_voice && !sfxLockedForMe;
  const isAssetLocked = (asset: AudioAsset) => asset.kind === 'sfx' ? sfxLockedForMe : mixLockedForMe;
  const lockNotice = lockMessage ? (
    <div role='status' className='flex items-start gap-2.5 rounded-lg border border-brand/40 bg-brand/10 px-3 py-2.5'>
      <Lock aria-hidden className='mt-0.5 size-4 shrink-0 text-brand-text'/>
      <div>
        <p className='text-sm font-semibold text-fg'>{t(lockMessage)}</p>
        <p className='mt-0.5 text-xs text-muted'>
          {t(canFireSfx ? 'tabletop.sfx_available' : 'tabletop.preview_hint')}
        </p>
      </div>
    </div>
  ) : null;
  const lockedBadge = (
    <span className='inline-flex items-center gap-1 rounded-full border border-line-strong bg-surface-2 px-2 py-0.5 text-xs text-muted'>
      <Lock aria-hidden className='size-3 text-brand-text'/>
      <span>{t('tabletop.lock_locked_readonly')}</span>
    </span>
  );
  const audioGeneratorAvailable = (data.limits.audio_generator ?? data.limits.sfx_generator) !== false;
  const activeAmbience = data.state.ambience;
  const guildAssetsMax = data.limits.guild_assets_max;
  const userAssetsMax = data.limits.user_assets_max;
  const guildScenesMax = data.limits.guild_scenes_max ?? data.limits.scenes_max;
  const userScenesMax = data.limits.user_scenes_max ?? data.limits.scenes_max;
  const assetSlots = {
    userUsed: data.user_assets.length,
    userMax: userAssetsMax,
    guildUsed: data.guild_assets.length,
    guildMax: guildAssetsMax,
  };
  const sceneSlots = {
    userUsed: data.user_scenes.length,
    userMax: userScenesMax,
    guildUsed: data.guild_scenes.length,
    guildMax: guildScenesMax,
  };

  const addAssetModal = (addAssetRequest) ? (
    <AddAudioAssetModal
      guildId={guild.id}
      slotCounts={assetSlots}
      pending={createAssetMutation.isPending || uploadAssetMutation.isPending || generateAssetMutation.isPending}
      initialSourceMode={addAssetRequest.mode}
      initialKind={addAssetRequest.kind}
      sfxGeneratorAvailable={audioGeneratorAvailable}
      elevenlabsAvailable={data.limits.elevenlabs_sfx !== false}
      stableAudioAvailable={data.limits.stable_audio_generator !== false}
      sfxCreditsPerSecond={data.limits.sfx_credits_per_second}
      musicCreditsPerSecond={data.limits.music_credits_per_second}
      userHasSfxCredits={data.limits.user_sfx_credits}
      onClose={() => setAddAssetRequest(null)}
      onSubmitUrl={async (target, body) => {
        await createAssetMutation.mutateAsync({target, body});
        toast(t('tabletop.saved_sound', {name: body.name}));
        setAddAssetRequest(null);
      }}
      onSubmitFile={async (target, form, name) => {
        await uploadAssetMutation.mutateAsync({target, form});
        toast(t('tabletop.saved_sound', {name}));
        setAddAssetRequest(null);
      }}
      onSubmitGenerate={async (target, body) => {
        const created = await generateAssetMutation.mutateAsync({target, body});
        toast(t('tabletop.generated_sound', {name: created.name}));
        setAddAssetRequest(null);
      }}
    />
  ) : null;
  const activeMusic = data.state.music;
  const discordGuildPads = visibleSfx.filter((p) => p.source === 'discord_soundboard' && p.discordGroup === 'guild');
  const discordDefaultPads = visibleSfx.filter((p) => p.source === 'discord_soundboard' && p.discordGroup === 'default');

  const handleToggleMode = async (nextMode: 'music' | 'tabletop') => {
    try {
      await modeMutation.mutateAsync({mode: nextMode});
      toast(t((nextMode === 'tabletop') ? 'tabletop.mode_enabled' : 'tabletop.mode_disabled'));
    } catch (err) {
      toast(errorMessage(err, t('tabletop.error')), 'error');
    }
  };

  const handleToggleLock = async () => {
    try {
      const nextLocked = !data.locked;
      await modeMutation.mutateAsync({mode: data.mode, locked: nextLocked});
      toast(t((nextLocked) ? 'tabletop.locked_on' : 'tabletop.locked_off'));
    } catch (err) {
      toast(errorMessage(err, t('tabletop.error')), 'error');
    }
  };

  const handleToggleSfxLock = async () => {
    try {
      const nextLocked = !data.sfx_locked;
      await modeMutation.mutateAsync({mode: data.mode, sfx_locked: nextLocked});
      toast(t((nextLocked) ? 'tabletop.sfx_locked_on' : 'tabletop.sfx_locked_off'));
    } catch (err) {
      toast(errorMessage(err, t('tabletop.error')), 'error');
    }
  };

  if (view === 'library') {
    return (
      <div className='space-y-4'>
        {preview.audioElement}
        <Panel
          title={t('tabletop.library_title')}
          description={t('tabletop.library_description')}
          actions={(
            <div className='flex flex-wrap items-center gap-2'>
              <AudioCreditsBadge guildId={guild.id}/>
              <button type='button' onClick={() => setAddAssetRequest({mode: 'file', kind: 'music'})} className='btn btn-sm btn-primary whitespace-nowrap'>
                <Plus aria-hidden className='size-4'/>
                <span>{t('tabletop.add_sound')}</span>
              </button>
            </div>
          )}
        >
          {lockNotice}
          <div className={cn('grid grid-cols-1 gap-4 lg:grid-cols-2', lockNotice && 'mt-4')}>
            <LibraryAssetGroup
              title={t('tabletop.my_sounds')}
              count={`${data.user_assets.length} / ${userAssetsMax}`}
              countTone={slotUsageTone(data.user_assets.length, userAssetsMax)}
              assets={data.user_assets}
              emptyText={t('tabletop.my_sounds_empty')}
              preview={preview}
              footer={(!data.limits.user_premium) ? (
                <UserPremiumNote>{t('tabletop.premium_library_user')}</UserPremiumNote>
              ) : null}
              onEdit={(asset) => setEditingAsset({target: 'user', asset})}
              onDelete={(asset) => void deleteAssetMutation.mutateAsync({target: 'user', assetId: asset.id})
                .then(() => toast(t('tabletop.deleted_sound')))
                .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
              canManage={() => true}
              isLocked={isAssetLocked}
              onUse={(asset) => {
                if (!data.in_bot_voice) {
                  toast(t('tabletop.join_bot_vc_first'), 'error');
                  return;
                }
                preview.stopPreview();
                if (asset.kind === 'sfx') {
                  void sfxMutation.mutateAsync({action: 'trigger', asset: {source: 'user', id: asset.id}, volume: asset.default_volume})
                    .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                } else if (asset.kind === 'music') {
                  void musicMutation.mutateAsync({action: 'set', asset: {source: 'user', id: asset.id}})
                    .then(() => toast(t('tabletop.loaded_music', {name: asset.name})))
                    .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                } else {
                  void ambienceMutation.mutateAsync({action: 'set', asset: {source: 'user', id: asset.id}})
                    .then(() => toast(t('tabletop.added_ambience', {name: asset.name})))
                    .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                }
              }}
            />

            <LibraryAssetGroup
              title={t('tabletop.server_sounds')}
              count={`${data.guild_assets.length} / ${guildAssetsMax}`}
              countTone={slotUsageTone(data.guild_assets.length, guildAssetsMax)}
              assets={data.guild_assets}
              emptyText={t('tabletop.server_sounds_empty')}
              preview={preview}
              footer={(!data.limits.guild_premium) ? (
                <ServerPremiumNote>{t('tabletop.premium_library_guild')}</ServerPremiumNote>
              ) : null}
              onEdit={(asset) => setEditingAsset({target: 'guild', asset})}
              onDelete={(asset) => void deleteAssetMutation.mutateAsync({target: 'guild', assetId: asset.id})
                .then(() => toast(t('tabletop.deleted_sound')))
                .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
              canManage={() => guild.editable.music}
              isLocked={isAssetLocked}
              onUse={(asset) => {
                if (!data.in_bot_voice) {
                  toast(t('tabletop.join_bot_vc_first'), 'error');
                  return;
                }
                preview.stopPreview();
                if (asset.kind === 'sfx') {
                  void sfxMutation.mutateAsync({action: 'trigger', asset: {source: 'guild', id: asset.id}, volume: asset.default_volume})
                    .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                } else if (asset.kind === 'music') {
                  void musicMutation.mutateAsync({action: 'set', asset: {source: 'guild', id: asset.id}})
                    .then(() => toast(t('tabletop.loaded_music', {name: asset.name})))
                    .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                } else {
                  void ambienceMutation.mutateAsync({action: 'set', asset: {source: 'guild', id: asset.id}})
                    .then(() => toast(t('tabletop.added_ambience', {name: asset.name})))
                    .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                }
              }}
            />
          </div>

          {(data.user_scenes.length > 0 || data.guild_scenes.length > 0) ? (
            <div className='mt-5 border-t border-line pt-4'>
              <div className='mb-2.5 flex flex-wrap items-center justify-between gap-2'>
                <h3 className='text-sm font-semibold text-white'>{t('tabletop.saved_scenes')}</h3>
                <SlotUsageInline
                  guildUsed={data.guild_scenes.length}
                  guildMax={guildScenesMax}
                  userUsed={data.user_scenes.length}
                  userMax={userScenesMax}
                />
              </div>
              <div className='grid gap-2 sm:grid-cols-2 lg:grid-cols-3'>
                {[...data.user_scenes.map((s) => ({scene: s, scope: 'user' as const})), ...data.guild_scenes.map((s) => ({scene: s, scope: 'guild' as const}))].map(({ scene, scope }) => (
                  <div key={`${scope}-${scene.id}`} className='flex items-center justify-between gap-2 rounded-lg border border-line bg-deep px-3 py-2'>
                    <div className='min-w-0'>
                      <p className='truncate text-sm font-medium text-fg'>
                        {(scene.emoji || scene.icon) ? `${scene.emoji || scene.icon} ` : ''}
                        {scene.name}
                      </p>
                      <p className='text-xs text-subtle'>
                        {t((scope === 'user') ? 'tabletop.scope_user' : 'tabletop.scope_guild')}
                      </p>
                    </div>
                    <button
                      type='button'
                      aria-label={t('common.delete')}
                      disabled={deleteSceneMutation.isPending}
                      onClick={() => void deleteSceneMutation.mutateAsync({target: scope, sceneId: scene.id})
                        .then(() => toast(t('tabletop.deleted_scene')))
                        .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                      className='btn btn-sm btn-ghost text-muted hover:text-danger-text'
                    >
                      <Trash2 aria-hidden className='size-4'/>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </Panel>

        {addAssetModal}
        {(editingAsset) ? (
          <EditAudioAssetModal
            asset={editingAsset.asset}
            pending={patchAssetMutation.isPending}
            onClose={() => setEditingAsset(null)}
            onSubmit={async (body) => {
              await patchAssetMutation.mutateAsync({target: editingAsset.target, assetId: editingAsset.asset.id, body});
              toast(t('tabletop.updated_sound'));
              setEditingAsset(null);
            }}
          />
        ) : null}
      </div>
    );
  }

  return (
    <div className='space-y-4'>
      {preview.audioElement}
      {/* Command Deck: Mode + Collaboration + Lock + Integrated Scenes */}
      <section data-tabletop-deck className='card flex flex-col gap-4 p-4 sm:p-5'>
        <div className='flex items-center justify-between gap-2'>
          <h2 className='min-w-0 text-lg leading-tight font-semibold text-white'>{t(compactMode ? 'tabletop.compact_off' : 'tabletop.title')}</h2>
          <button
            type='button'
            aria-pressed={compactMode}
            onClick={toggleCompactMode}
            className='btn btn-sm btn-secondary shrink-0 justify-center'
          >
            <Zap aria-hidden className='size-3.5'/>
            <span className='grid'>
              <span className={cn('col-start-1 row-start-1', compactMode && 'invisible')} aria-hidden={compactMode}>{t('tabletop.compact_off')}</span>
              <span className={cn('col-start-1 row-start-1', !compactMode && 'invisible')} aria-hidden={!compactMode}>{t('tabletop.compact_on')}</span>
            </span>
          </button>
        </div>
        {lockNotice}
        {/* Integrated Scenes Strip */}
        <details className='group/scene @container rounded-xl border border-line bg-deep'>
          <summary className='flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2.5 [&::-webkit-details-marker]:hidden'>
            <span className='min-w-0'>
              <span className='flex items-center gap-2 font-semibold text-fg'>
                <Layers aria-hidden className='size-4 shrink-0 text-brand-text'/>
                <span className='truncate'>{t(isTabletop && data.channel_id ? 'tabletop.live_scene' : 'tabletop.scene_summary', {name: activeScene?.name || t('tabletop.custom_mix')})}</span>
              </span>
              <span className='mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted'>
                <span>{activeMusic?.title || t('tabletop.no_music')}{activeMusic?.paused ? ` (${t('music.paused')})` : ''}</span>
                <span className='inline-flex items-center gap-1'><Waves aria-hidden className='size-3'/>{t('tabletop.layer_count', {count: activeAmbience.length})}</span>
              </span>
            </span>
            <span className='inline-flex shrink-0 items-center gap-1 text-xs font-medium text-fg'>
              {t(canEdit ? 'tabletop.change_scene' : 'tabletop.view_scenes')}<ChevronDown aria-hidden className='size-3.5 group-open/scene:rotate-180'/>
            </span>
          </summary>
          <div className='border-t border-line px-3 pt-3 pb-3'>
            <div className='mb-2.5 flex items-start justify-between gap-3'>
              <div className='min-w-0 flex-1'>
                <div className='flex flex-wrap items-center gap-x-2.5 gap-y-1'>
                  <h3 className='text-sm font-semibold text-white'>{t('tabletop.scenes_title')}</h3>
                  <SlotUsageInline
                    guildUsed={data.guild_scenes.length}
                    guildMax={guildScenesMax}
                    userUsed={data.user_scenes.length}
                    userMax={userScenesMax}
                  />
                </div>
              </div>
              {!mixLockedForMe && (
                <button
                  type='button'
                  disabled={!canEdit}
                  onClick={() => setSaveSceneOpen(true)}
                  className='btn btn-sm btn-secondary shrink-0 whitespace-nowrap'
                >
                  <Plus aria-hidden className='size-3.5'/>
                  <span>{t('tabletop.save_scene')}</span>
                </button>
              )}
            </div>
            <p className='mb-2 text-xs text-muted'>
              {t(mixLockedForMe ? 'tabletop.scene_locked_hint' : canEdit ? 'tabletop.scene_voice_hint' : 'tabletop.join_bot_vc_first')}
            </p>
            <div className='grid grid-cols-[repeat(auto-fill,minmax(min(100%,13.5rem),1fr))] gap-1.5'>
              {allScenes.map((scene) => {
                const sceneSource = (scene.source === 'guild' || scene.source === 'user') ? scene.source : 'starter';
                const active = data.state.active_scene_id === scene.id;
                return (
                  <button
                    key={`${sceneSource}-${scene.id}`}
                    type='button'
                    title={scene.name}
                    aria-pressed={active}
                    disabled={!canEdit || sceneMutation.isPending}
                    onClick={() => void sceneMutation.mutateAsync({sceneId: scene.id, source: sceneSource})
                      .then(() => toast(t('tabletop.scene_activated', {name: scene.name})))
                      .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                    className={cn(
                      'grid h-11 min-w-0 grid-cols-[1rem_minmax(0,1fr)_1rem] items-center gap-2 rounded-lg border px-2.5 text-left text-sm leading-4 font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-65',
                      (active)
                        ? 'border-brand/55 bg-brand/18 text-brand-text'
                        : 'border-line-strong bg-surface-2 text-fg enabled:hover:bg-surface-3',
                    )}
                  >
                    {(scene.emoji || scene.icon) ? <span aria-hidden className='shrink-0'>{scene.emoji || scene.icon}</span> : <Layers aria-hidden className='size-3.5 shrink-0'/>}
                    <span className='line-clamp-2 wrap-anywhere'>{scene.name}</span>
                    {active ? <Check aria-hidden className='size-3.5'/> : null}
                  </button>
                );
              })}
            </div>
            {(!data.limits.guild_premium) ? (
              <ServerPremiumNote>{t('tabletop.premium_server_upsell')}</ServerPremiumNote>
            ) : null}
          </div>
        </details>

        {/* Always-Visible Quick SFX Strip (Favorites + Scene Pins, Keys 1–9) */}
        {(quickSfx.length > 0 || compactMode) ? (
          <div>
            <div className='mb-2 flex flex-wrap items-center justify-between gap-2'>
              <div className='flex min-w-0 flex-wrap items-center gap-2'>
                <h3 className='text-sm font-semibold text-fg'>{t(canFireSfx ? 'tabletop.quick_sfx_title' : 'tabletop.quick_sfx')}</h3>
                {(activeMusic && (activeMusic.tracks?.length ?? 0) > 1) ? (
                  <span className='inline-flex max-w-full items-center gap-1.5 rounded-full border border-line bg-deep px-2.5 py-0.5 text-xs text-muted'>
                    <span className='truncate'>🎵 {activeMusic.title}</span>
                    <span className='shrink-0 font-mono tabular-nums'>({(activeMusic.track_index ?? 0) + 1}/{activeMusic.tracks!.length})</span>
                  </span>
                ) : null}
              </div>
              {sfxLockedForMe ? lockedBadge : (
                <button
                  type='button'
                  disabled={!canFireSfx || mixLockedForMe || sfxMutation.isPending}
                  onClick={() => {
                    preview.stopPreview();
                    void sfxMutation.mutateAsync({action: 'stop_all'})
                      .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                  }}
                  className='btn btn-sm btn-ghost h-7 px-2 text-xs text-muted enabled:hover:text-danger-text'
                >
                  <Square aria-hidden className='size-3'/>
                  <span>{t('tabletop.stop_sfx')}</span>
                </button>
              )}
            </div>
            <div className='grid grid-cols-2 gap-1.5 sm:grid-cols-3'>
              {quickSfx.map((pad) => {
                const active = activeTriggers[pad.key];
                return (
                  <button
                    key={`quick-${pad.key}`}
                    type='button'
                    disabled={!canFireSfx}
                    onClick={() => void fireSfx(pad)}
                    className={cn(
                      'flex min-w-0 items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50',
                      (active)
                        ? 'border-brand bg-brand/20 text-white'
                        : 'border-line bg-deep text-fg enabled:hover:border-brand/50 enabled:hover:bg-surface-2',
                    )}
                  >
                    <span className='flex min-w-0 items-center gap-1.5'>
                      <span aria-hidden className='shrink-0'>{pad.emoji || '🔊'}</span>
                      <span className='truncate'>{pad.name}</span>
                    </span>
                    {canFireSfx && (
                      <span className='shrink-0 rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-xs text-muted tabular-nums'>
                        {hotkeys.get(pad.key)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
        {(!compactMode || !data.in_bot_voice) ? (
          <details className='border-t border-line pt-2' key={data.in_bot_voice ? 'settings' : 'join'} open={!data.in_bot_voice || undefined}>
            <summary className='cursor-pointer py-2 text-sm font-medium text-muted hover:text-fg'>{t('tabletop.mixer_settings')}</summary>
            <div className='flex flex-wrap items-center gap-2 pt-2'>
              <button
                type='button'
                disabled={!data.in_bot_voice || modeMutation.isPending}
                onClick={() => void handleToggleMode((isTabletop) ? 'music' : 'tabletop')}
                className={cn(
                  'btn btn-sm h-8 min-w-[11.5rem] justify-center whitespace-nowrap',
                  (isTabletop)
                    ? 'border border-brand/45 bg-brand/18 text-brand-text hover:bg-brand/25'
                    : 'btn-primary',
                )}
              >
                {(modeMutation.isPending) ? <Spinner className='size-3.5'/> : <Dices aria-hidden className='size-4'/>}
                <span>{t((isTabletop) ? 'tabletop.mode_on' : 'tabletop.mode_off')}</span>
              </button>
              {(data.can_lock) ? (
                <button
                  type='button'
                  disabled={!data.in_bot_voice || modeMutation.isPending}
                  onClick={() => void handleToggleLock()}
                  className={cn(
                    'btn btn-sm h-8 min-w-[10.5rem] justify-center whitespace-nowrap',
                    (data.locked) ? 'border border-danger/40 bg-danger/15 text-danger-text hover:bg-danger/25' : 'btn-secondary',
                  )}
                >
                  {(data.locked) ? <Lock aria-hidden className='size-3.5'/> : <Unlock aria-hidden className='size-3.5'/>}
                  <span>{t((data.locked) ? 'tabletop.lock_locked' : 'tabletop.lock_open')}</span>
                </button>
              ) : (data.locked) ? (
                <span className='inline-flex h-8 min-w-[10.5rem] items-center justify-center gap-1.5 rounded-lg border border-line-strong bg-surface-2 px-3 py-1.5 text-xs font-medium text-muted'>
                  <Lock aria-hidden className='size-3.5 text-brand-text'/>
                  <span>{t('tabletop.lock_locked_readonly')}</span>
                </span>
              ) : null}
              <button
                type='button'
                onClick={() => {
                  const url = `${window.location.origin}${dashboardServerPath(guild.id, 'music')}?view=tabletop`;
                  void navigator.clipboard?.writeText(url).catch(() => null);
                  setCopiedWebLink(true);
                  if (copiedTimerRef.current !== null) {
                    window.clearTimeout(copiedTimerRef.current);
                  }
                  copiedTimerRef.current = window.setTimeout(() => setCopiedWebLink(false), 1800);
                }}
                className='btn btn-sm btn-secondary h-8 min-w-[9rem] justify-center whitespace-nowrap'
              >
                {(copiedWebLink) ? <Check aria-hidden className='size-3.5 text-success-text'/> : <Link2 aria-hidden className='size-3.5'/>}
                <span>{t((copiedWebLink) ? 'tabletop.copied_web_link' : 'tabletop.copy_web_link')}</span>
              </button>
            </div>

            <div className='mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
              <div className='flex flex-wrap items-center gap-2 text-xs text-muted'>
                <span className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-medium',
                  (data.in_bot_voice)
                    ? 'border-success/35 bg-success/10 text-success-text'
                    : 'border-line-strong bg-surface-2 text-muted',
                )}>
                  <Volume2 aria-hidden className='size-3.5'/>
                  <span>{t((data.in_bot_voice) ? 'tabletop.in_vc' : 'tabletop.not_in_vc')}</span>
                </span>
                <AudioCreditsBadge guildId={guild.id}/>
              </div>
              {(!data.in_bot_voice) ? (
                <button
                  type='button'
                  disabled={joinMutation.isPending}
                  onClick={() => void joinMutation.mutateAsync()
                    .then(() => toast(t('music.joined_vc')))
                    .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                  className='btn btn-sm btn-primary shrink-0 whitespace-nowrap'
                >
                  {(joinMutation.isPending) ? <Spinner className='size-3.5'/> : <Volume2 aria-hidden className='size-3.5'/>}
                  <span>{t('music.join_vc')}</span>
                </button>
              ) : (
                <label className='flex shrink-0 items-center gap-2.5 text-xs text-muted'>
                  <span className='whitespace-nowrap'>{t('tabletop.master_volume')}</span>
                  <TabletopRangeSlider
                    value={data.state.master_volume}
                    ariaLabel={t('tabletop.master_volume')}
                    disabled={!canEdit}
                    tone='brand'
                    onCommit={(next) => void modeMutation.mutateAsync({mode: data.mode, master_volume: next})}
                    className='w-28 sm:w-32'
                  />
                  <span className='w-10 text-right font-mono text-fg tabular-nums'>{data.state.master_volume}%</span>
                </label>
              )}
            </div>
            {(isTabletop || !data.sfx_locked) && (
              <p className={cn('mt-2 text-xs', (isTabletop) ? 'text-fg' : 'text-muted')}>
                {t((isTabletop) ? 'tabletop.tts_paused_note' : 'tabletop.start_hint')}
                {(isTabletop && !sfxLockedForMe) ? ` ${t('tabletop.chat_board_hint')}` : ''}
              </p>
            )}
          </details>
        ) : null}
      </section>

      {/* Background Music + Ambience 2-Column Mixer (collapsed in Soundboard Focus mode) */}
      {(!compactMode) ? (
      <div className='grid gap-4 lg:grid-cols-2'>
        {/* Background Music Well */}
        <MixerCard
          title={t('tabletop.music_title')}
          lockedBadge={mixLockedForMe && lockedBadge}
          slots={(
            <SlotUsageInline
              guildUsed={data.guild_assets.length}
              guildMax={guildAssetsMax}
              userUsed={data.user_assets.length}
              userMax={userAssetsMax}
            />
          )}
          topRight={(
            <button
              type='button'
              onClick={() => setAddAssetRequest({mode: (audioGeneratorAvailable) ? 'generate' : 'file', kind: 'music'})}
              className='btn btn-sm btn-secondary whitespace-nowrap'
            >
              <Plus aria-hidden className='size-3.5'/>
              <span>{t('tabletop.generate_music_btn')}</span>
            </button>
          )}
        >
          <div className='space-y-3'>
            {(activeMusic) ? (() => {
              const activeAdaptive = Boolean(activeMusic.adaptive || activeMusic.walzer_track || isWalzerUrl(activeMusic.url));
              const serverIntensity = (typeof activeMusic.intensity === 'number') ? activeMusic.intensity : 0.25;
              const pendingIntensity = musicMutation.isPending && musicMutation.variables.action === 'intensity'
                ? musicMutation.variables.intensity
                : undefined;
              const requestedPct = Math.round((pendingIntensity ?? serverIntensity) * 100);
              const displayIntensityPct = intensityDraftPct ?? requestedPct;
              const displayIntensity = displayIntensityPct / 100;
              const activeTier = intensityTierFor(displayIntensity);
              const activeTierLabel = t(`tabletop.intensity_${activeTier}`);
              const commitIntensity = (nextVal: number) => {
                const clamped = Math.round(Math.max(0, Math.min(1, nextVal)) * 1000) / 1000;
                void musicMutation.mutateAsync({action: 'intensity', intensity: clamped})
                  .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
              };
              const activeDisplayTitle = (activeAdaptive)
                ? activeMusic.title.replace(/^Adaptive\s+/i, '')
                : activeMusic.title;
              return (
              <div className='rounded-xl border border-line bg-deep p-3'>
                <div className='flex flex-col gap-2 @[24rem]:flex-row @[24rem]:items-center @[24rem]:justify-between'>
                  <div className='flex min-w-0 items-center gap-2'>
                    {(activeAdaptive) ? (
                      <SlidersHorizontal aria-hidden className='size-4 shrink-0 text-brand-text'/>
                    ) : (
                      <Music aria-hidden className='size-4 shrink-0 text-brand-text'/>
                    )}
                    <span className='truncate text-sm font-semibold text-white'>{activeDisplayTitle}</span>
                    {(activeAdaptive) ? (
                      <span className='shrink-0 rounded-full border border-brand/40 bg-brand/15 px-2 py-0.5 text-xs font-medium text-brand-text'>
                        {t('tabletop.adaptive_badge')}
                      </span>
                    ) : ((activeMusic.tracks?.length ?? 0) > 1) ? (
                      <span className='shrink-0 rounded-full border border-brand/35 bg-brand/15 px-1.5 py-0.5 font-mono text-[11px] text-brand-text tabular-nums'>
                        {(activeMusic.track_index ?? 0) + 1}/{activeMusic.tracks!.length}
                      </span>
                    ) : null}
                  </div>
                  <div className='flex shrink-0 items-center justify-between gap-1.5 @[24rem]:justify-end'>
                    <span className='mr-auto font-mono text-xs text-muted tabular-nums @[24rem]:mr-1 @[24rem]:min-w-[2.5rem] @[24rem]:text-right'>{activeMusic.volume}%</span>
                    <div className='flex items-center gap-1.5'>
                    {(!activeAdaptive) ? (
                      <>
                        <button
                          type='button'
                          aria-label={t('tabletop.music_shuffle')}
                          title={t('tabletop.music_shuffle')}
                          aria-pressed={Boolean(activeMusic.shuffle)}
                          disabled={!canEdit || musicMutation.isPending}
                          onClick={() => void musicMutation.mutateAsync({
                            action: 'shuffle',
                            shuffle: !activeMusic.shuffle,
                          }).catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                          className={cn(
                            'btn btn-sm size-7 p-0',
                            (activeMusic.shuffle) ? 'border border-brand/45 bg-brand/15 text-brand-text' : 'btn-secondary text-muted',
                          )}
                        >
                          <Shuffle aria-hidden className='size-3.5'/>
                        </button>
                        {((activeMusic.tracks?.length ?? 0) > 1) ? (
                          <button
                            type='button'
                            aria-label={t('tabletop.music_next')}
                            title={t('tabletop.music_next')}
                            disabled={!canEdit || musicMutation.isPending}
                            onClick={() => void musicMutation.mutateAsync({action: 'next'})
                              .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                            className='btn btn-sm btn-secondary size-7 p-0'
                          >
                            <SkipForward aria-hidden className='size-3.5'/>
                          </button>
                        ) : null}
                        <button
                          type='button'
                          aria-label={t('music.loop')}
                          title={t('music.loop')}
                          disabled={!canEdit || musicMutation.isPending}
                          onClick={() => void musicMutation.mutateAsync({
                            action: 'set',
                            asset: {source: activeMusic.source, id: activeMusic.id},
                            volume: activeMusic.volume,
                            loop: !activeMusic.loop,
                          }).catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                          className={cn(
                            'btn btn-sm size-7 p-0',
                            (activeMusic.loop) ? 'border border-brand/45 bg-brand/15 text-brand-text' : 'btn-secondary text-muted',
                          )}
                        >
                          <Repeat aria-hidden className='size-3.5'/>
                        </button>
                      </>
                    ) : null}
                    <button
                      type='button'
                      aria-label={t((activeMusic.paused) ? 'games.choice.music_resume' : 'games.choice.music_pause')}
                      disabled={!canEdit || musicMutation.isPending}
                      onClick={() => void musicMutation.mutateAsync({action: (activeMusic.paused) ? 'resume' : 'pause'})
                        .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                      className='btn btn-sm btn-secondary size-7 p-0'
                    >
                      {(activeMusic.paused) ? <Play aria-hidden className='size-3.5'/> : <Pause aria-hidden className='size-3.5'/>}
                    </button>
                    <button
                      type='button'
                      aria-label={t('common.clear')}
                      disabled={!canEdit || musicMutation.isPending}
                      onClick={() => void musicMutation.mutateAsync({action: 'stop'})
                        .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                      className='btn btn-sm btn-ghost size-7 p-0 text-muted hover:text-danger-text'
                    >
                      <Square aria-hidden className='size-3.5'/>
                    </button>
                    </div>
                  </div>
                </div>
                <TabletopRangeSlider
                  value={activeMusic.volume}
                  ariaLabel={t('tabletop.music_volume')}
                  disabled={!canEdit}
                  tone='brand'
                  onCommit={(next) => void musicMutation.mutateAsync({action: 'volume', volume: next})}
                  className='mt-2.5 w-full'
                />
                {(activeAdaptive) ? (
                  <div className='mt-2.5 space-y-2 border-t border-line pt-2.5' data-testid='vc-intensity-bar'>
                    <div className='flex items-center justify-between gap-2'>
                      <span className='text-xs font-medium text-muted'>{t('tabletop.intensity_label')}</span>
                      <span className='min-w-[7rem] text-right font-mono text-xs text-fg tabular-nums'>
                        {activeTierLabel} · {displayIntensityPct}%
                      </span>
                    </div>
                    <div className='grid grid-cols-3 gap-1.5'>
                      {ADAPTIVE_INTENSITY_PRESETS.map((preset) => {
                        const isActiveTier = activeTier === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type='button'
                            aria-pressed={isActiveTier}
                            disabled={!canEdit}
                            onClick={() => commitIntensity(preset.value)}
                            className={cn(
                              'flex h-8 items-center justify-center gap-1 rounded-lg border px-2 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50',
                              (isActiveTier)
                                ? 'border-brand/60 bg-brand/15 text-brand-text'
                                : 'border-line bg-surface-2 text-fg hover:bg-surface-3',
                            )}
                          >
                            <span className='truncate'>{t(preset.labelKey)}</span>
                            <span className='hidden font-mono text-xs opacity-75 tabular-nums @[24rem]:inline'>
                              {preset.pct}%
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <TabletopRangeSlider
                      min={0}
                      max={100}
                      value={requestedPct}
                      draftValue={displayIntensityPct}
                      ariaLabel={t('tabletop.intensity_slider')}
                      disabled={!canEdit}
                      tone='brand'
                      onDraftChange={setIntensityDraftPct}
                      onCommit={(next) => commitIntensity(next / 100)}
                      className='w-full'
                    />
                  </div>
                ) : ((activeMusic.tracks?.length ?? 0) > 1) ? (
                  <div className='mt-2.5 border-t border-line pt-2'>
                    <p className='mb-1.5 text-[11px] font-medium text-muted'>
                      {t('tabletop.rotation_label', {count: activeMusic.tracks!.length})}
                    </p>
                    <div className='flex flex-wrap gap-1.5'>
                      {activeMusic.tracks!.map((track, idx) => {
                        const isPlayingTrack = idx === (activeMusic.track_index ?? 0)
                          || (activeMusic.source === track.source && activeMusic.id === track.id);
                        return (
                          <div
                            key={`rot-${track.source}:${track.id}`}
                            className={cn(
                              'inline-flex max-w-full items-center overflow-hidden rounded-md border text-xs',
                              (isPlayingTrack)
                                ? 'border-brand/50 bg-brand/15 text-brand-text'
                                : 'border-line bg-surface-2 text-fg',
                            )}
                          >
                            <button
                              type='button'
                              disabled={!canEdit || musicMutation.isPending}
                              onClick={() => {
                                const reordered = [
                                  {source: track.source, id: track.id},
                                  ...activeMusic.tracks!
                                    .filter((other) => !(other.source === track.source && other.id === track.id))
                                    .map((other) => ({source: other.source, id: other.id})),
                                ];
                                void musicMutation.mutateAsync({
                                  action: 'set',
                                  assets: reordered,
                                  volume: activeMusic.volume,
                                  loop: activeMusic.loop,
                                  shuffle: Boolean(activeMusic.shuffle),
                                }).catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                              }}
                              className='truncate px-2 py-1 text-left hover:bg-surface-3/60 disabled:opacity-50'
                            >
                              {track.title}
                            </button>
                            <button
                              type='button'
                              aria-label={t('tabletop.rotation_remove', {name: track.title})}
                              title={t('tabletop.rotation_remove', {name: track.title})}
                              disabled={!canEdit || musicMutation.isPending}
                              onClick={() => void musicMutation.mutateAsync({
                                action: 'remove',
                                asset: {source: track.source, id: track.id},
                              }).catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                              className='inline-flex size-6 shrink-0 items-center justify-center border-l border-line text-subtle hover:bg-surface-3 hover:text-danger-text disabled:opacity-50'
                            >
                              <X aria-hidden className='size-3'/>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>
              );
            })() : (
              <p className='rounded-xl border border-line bg-deep px-3 py-4 text-center text-xs text-muted'>
                {t(mixLockedForMe ? 'tabletop.preview_hint' : 'tabletop.music_empty')}
              </p>
            )}

            {(preview.previewingAdaptive) ? (
              <div
                data-testid='walzer-preview-bar'
                className='space-y-2 rounded-xl border border-brand/40 bg-deep px-3 py-2.5'
              >
                <div className='flex items-center justify-between gap-2'>
                  <div className='flex min-w-0 items-center gap-1.5 text-xs'>
                    <Headphones aria-hidden className='size-3.5 shrink-0 text-brand-text'/>
                    <span className='shrink-0 text-muted'>{t('tabletop.intensity_preview_label')}:</span>
                    <span className='truncate font-medium text-white'>
                      {(preview.previewingTitle ?? '').replace(/^Adaptive\s+/i, '')}
                    </span>
                  </div>
                  <button
                    type='button'
                    onClick={() => preview.stopPreview()}
                    aria-label={t('tabletop.stop_preview', {name: preview.previewingTitle ?? ''})}
                    className='btn btn-sm btn-ghost size-7 shrink-0 p-0 text-muted hover:text-danger-text'
                  >
                    <Square aria-hidden className='size-3 fill-current'/>
                  </button>
                </div>
                <div className='grid grid-cols-3 gap-1.5'>
                  {ADAPTIVE_INTENSITY_PRESETS.map((preset) => {
                    const active = intensityTierFor(preview.previewIntensity) === preset.id;
                    return (
                      <button
                        key={`prev-${preset.id}`}
                        type='button'
                        aria-pressed={active}
                        onClick={() => preview.setPreviewIntensity(preset.value)}
                        className={cn(
                          'flex h-7 items-center justify-center gap-1 rounded-md border px-2 text-xs font-medium transition-colors',
                          (active)
                            ? 'border-brand/55 bg-brand/15 text-brand-text'
                            : 'border-line bg-surface-2 text-fg hover:bg-surface-3',
                        )}
                      >
                        <span className='truncate'>{t(preset.labelKey)}</span>
                        <span className='hidden font-mono text-[11px] opacity-75 tabular-nums @[24rem]:inline'>
                          {preset.pct}%
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {(adaptiveMusicCount > 0) ? (
              <div className='flex items-center justify-between gap-2'>
                <div role='group' aria-label={t('tabletop.music_title')} className='inline-flex rounded-lg border border-line bg-deep p-0.5'>
                  <button
                    type='button'
                    aria-pressed={musicFilter === 'all'}
                    onClick={() => setMusicFilter('all')}
                    className={cn(
                      'min-w-[5.25rem] rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                      (musicFilter === 'all') ? 'bg-surface-2 text-white shadow-xs' : 'text-muted hover:text-fg',
                    )}
                  >
                    {t('tabletop.music_filter_all')}
                  </button>
                  <button
                    type='button'
                    aria-pressed={musicFilter === 'adaptive'}
                    onClick={() => setMusicFilter('adaptive')}
                    className={cn(
                      'inline-flex min-w-[6.25rem] items-center justify-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                      (musicFilter === 'adaptive') ? 'bg-brand/15 text-brand-text shadow-xs' : 'text-muted hover:text-fg',
                    )}
                  >
                    <SlidersHorizontal aria-hidden className='size-3 shrink-0'/>
                    <span>{t('tabletop.music_filter_adaptive')}</span>
                    <span className='font-mono text-xs opacity-75 tabular-nums'>{adaptiveMusicCount}</span>
                  </button>
                </div>
              </div>
            ) : null}

            <div className='grid grid-cols-1 gap-1.5 @[22rem]:grid-cols-2'>
              {visibleMusicAssets.map((asset) => {
                const key = `${asset.source}:${asset.id}`;
                const isAdaptive = Boolean(asset.adaptive || asset.walzer_track || isWalzerUrl(asset.url));
                const displayName = (isAdaptive) ? asset.name.replace(/^Adaptive\s+/i, '') : asset.name;
                const selected = activeMusic?.id === asset.id && activeMusic?.source === asset.source;
                const inRotation = Boolean(
                  !isAdaptive && (activeMusic?.tracks?.some((tr) => tr.source === asset.source && tr.id === asset.id) || selected),
                );
                const previewing = preview.previewingKey === key;
                const loading = preview.loadingKey === key;
                return (
                  <div
                    key={key}
                    className={cn(
                      'flex min-w-0 items-stretch overflow-hidden rounded-lg border text-xs font-medium transition-colors',
                      (selected)
                        ? 'border-brand/50 bg-brand/15 text-brand-text'
                        : 'border-line bg-surface-2 text-fg',
                    )}
                  >
                    <button
                      type='button'
                      title={asset.name}
                      disabled={!canEdit || musicMutation.isPending}
                      onClick={() => {
                        preview.stopPreview();
                        void musicMutation.mutateAsync({
                          action: 'set',
                          asset: {source: asset.source, id: asset.id},
                          volume: asset.default_volume,
                          ...(isAdaptive ? {intensity: asset.default_intensity ?? 0.25} : {loop: true}),
                        }).catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                      }}
                      className='flex min-w-0 flex-1 items-center gap-1.5 px-2 py-2 text-left transition-colors hover:bg-surface-3/60 disabled:cursor-not-allowed disabled:opacity-50 max-sm:min-h-9'
                    >
                      {(asset.emoji) ? <span aria-hidden className='shrink-0'>{asset.emoji}</span> : <Music aria-hidden className='size-3.5 shrink-0'/>}
                      <span className='min-w-0 flex-1 truncate'>{displayName}</span>
                      {(isAdaptive) ? (
                        <span
                          title={t('tabletop.adaptive_badge')}
                          className={cn(
                            'inline-flex shrink-0 items-center gap-1 rounded border px-1.5 py-0.5 text-xs leading-none font-medium',
                            (selected)
                              ? 'border-brand/45 bg-brand/20 text-brand-text'
                              : 'border-line-strong bg-deep text-muted',
                          )}
                        >
                          <SlidersHorizontal aria-hidden className='size-3 shrink-0'/>
                          <span className='hidden @[30rem]:inline'>{t('tabletop.adaptive_badge')}</span>
                        </span>
                      ) : null}
                    </button>
                    {(!isAdaptive) ? (
                      <button
                        type='button'
                        aria-label={t((inRotation) ? 'tabletop.rotation_remove' : 'tabletop.rotation_add', {name: asset.name})}
                        title={t((inRotation) ? 'tabletop.rotation_remove' : 'tabletop.rotation_add', {name: asset.name})}
                        disabled={!canEdit || musicMutation.isPending}
                        onClick={() => void musicMutation.mutateAsync({
                          action: (inRotation) ? 'remove' : 'add',
                          asset: {source: asset.source, id: asset.id},
                        }).catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                        className={cn(
                          'inline-flex w-7 shrink-0 items-center justify-center border-l transition-colors disabled:opacity-50',
                          (selected) ? 'border-brand/35' : 'border-line',
                          (inRotation)
                            ? 'bg-brand/15 text-brand-text hover:bg-danger/15 hover:text-danger-text'
                            : 'text-muted hover:bg-surface-3 hover:text-white',
                        )}
                      >
                        {(inRotation) ? <Check aria-hidden className='size-3'/> : <Plus aria-hidden className='size-3'/>}
                      </button>
                    ) : null}
                    <button
                      type='button'
                      aria-label={t((previewing) ? 'tabletop.stop_preview' : 'tabletop.preview_sound', {name: asset.name})}
                      title={t((previewing) ? 'tabletop.stop_preview' : 'tabletop.preview_sound', {name: asset.name})}
                      onClick={() => preview.togglePreview({
                        key,
                        url: asset.url,
                        title: asset.name,
                        intensity: asset.default_intensity ?? 0.2,
                        volume: asset.default_volume,
                        loop: true,
                        seamlessLoop: Boolean(asset.seamless_loop),
                      })}
                      className={cn(
                        'inline-flex w-8 shrink-0 items-center justify-center border-l transition-colors sm:w-7',
                        (selected) ? 'border-brand/35' : 'border-line',
                        (previewing)
                          ? 'bg-brand/20 text-brand-text'
                          : 'text-muted hover:bg-surface-3 hover:text-white',
                      )}
                    >
                      {(loading) ? <Spinner className='size-3'/> : (previewing) ? <Square aria-hidden className='size-2.5 fill-current'/> : <Headphones aria-hidden className='size-3'/>}
                    </button>
                  </div>
                );
              })}
            </div>

            {((data.queue_tracks?.length ?? 0) > 0) ? (
              <div className='border-t border-line pt-2.5'>
                <p className='mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted'>
                  <ListMusic aria-hidden className='size-3.5'/>
                  <span>{t('tabletop.from_queue')}</span>
                </p>
                <div className='grid grid-cols-1 gap-1.5 @[22rem]:grid-cols-2'>
                  {data.queue_tracks!.map((track) => {
                    const selected = activeMusic?.source === 'queue' && activeMusic?.id === track.id;
                    const inRotation = Boolean(
                      activeMusic?.tracks?.some((tr) => tr.source === 'queue' && tr.id === track.id) || selected,
                    );
                    const label = (track.artist) ? `${track.artist} - ${track.title}` : track.title;
                    return (
                      <div
                        key={`queue-${track.id}`}
                        className={cn(
                          'flex min-w-0 items-stretch overflow-hidden rounded-lg border text-xs font-medium transition-colors',
                          (selected)
                            ? 'border-brand/50 bg-brand/15 text-brand-text'
                            : 'border-line bg-deep text-fg',
                        )}
                      >
                        <button
                          type='button'
                          title={label}
                          disabled={!canEdit || musicMutation.isPending}
                          onClick={() => {
                            preview.stopPreview();
                            void musicMutation.mutateAsync({
                              action: 'set',
                              asset: {source: 'queue', id: track.id},
                              volume: 75,
                              loop: true,
                            }).catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                          }}
                          className='flex min-w-0 flex-1 items-center gap-1.5 px-2 py-2 text-left transition-colors hover:bg-surface-2 disabled:opacity-50 max-sm:min-h-9'
                        >
                          <Repeat aria-hidden className='size-3 shrink-0'/>
                          <span className='min-w-0 flex-1 truncate'>{label}</span>
                        </button>
                        <button
                          type='button'
                          aria-label={t((inRotation) ? 'tabletop.rotation_remove' : 'tabletop.rotation_add', {name: label})}
                          title={t((inRotation) ? 'tabletop.rotation_remove' : 'tabletop.rotation_add', {name: label})}
                          disabled={!canEdit || musicMutation.isPending}
                          onClick={() => void musicMutation.mutateAsync({
                            action: (inRotation) ? 'remove' : 'add',
                            asset: {source: 'queue', id: track.id},
                          }).catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                          className={cn(
                            'inline-flex w-7 shrink-0 items-center justify-center border-l border-line transition-colors disabled:opacity-50',
                            (inRotation)
                              ? 'bg-brand/15 text-brand-text hover:bg-danger/15 hover:text-danger-text'
                              : 'text-muted hover:bg-surface-3 hover:text-white',
                          )}
                        >
                          {(inRotation) ? <Check aria-hidden className='size-3'/> : <Plus aria-hidden className='size-3'/>}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        </MixerCard>

        {/* Ambience Multi-Layer Blender */}
        <MixerCard
          title={t('tabletop.ambience_title')}
          lockedBadge={mixLockedForMe && lockedBadge}
          slots={(
            <SlotUsageInline
              guildUsed={data.guild_assets.length}
              guildMax={guildAssetsMax}
              userUsed={data.user_assets.length}
              userMax={userAssetsMax}
            />
          )}
          topRight={(
            <button
              type='button'
              onClick={() => setAddAssetRequest({mode: (audioGeneratorAvailable) ? 'generate' : 'file', kind: 'ambience'})}
              className='btn btn-sm btn-secondary whitespace-nowrap'
            >
              <Plus aria-hidden className='size-3.5'/>
              <span>{t('tabletop.generate_ambience_btn')}</span>
            </button>
          )}
        >
          <div className='space-y-3'>
            <div className='flex flex-wrap items-center justify-between gap-2'>
              <div className='flex flex-wrap items-center gap-1.5'>
                <span className={cn(
                  'rounded-full bg-deep px-2 py-0.5 font-mono text-xs tabular-nums',
                  slotUsageTone(activeAmbience.length, data.limits.ambience_max),
                )}>
                  {t('tabletop.layers_active', {count: activeAmbience.length, max: data.limits.ambience_max})}
                </span>
                {(!data.limits.guild_premium) ? (
                  <Link
                    to={Routes.DASHBOARD_PREMIUM}
                    className='inline-flex items-center gap-1 rounded-full bg-code/15 px-2 py-0.5 text-xs font-medium text-code transition-colors hover:bg-code/25'
                  >
                    <NotSoPremiumIcon tier='plus' className='size-3.5'/>
                    <span>{t('tabletop.ambience_premium_badge', {max: 4})}</span>
                  </Link>
                ) : null}
              </div>
              {(activeAmbience.length > 0) ? (
                <button
                  type='button'
                  disabled={!canEdit || ambienceMutation.isPending}
                  onClick={() => void ambienceMutation.mutateAsync({action: 'clear'})
                    .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                  className='btn btn-sm btn-ghost'
                >
                  {t('common.clear')}
                </button>
              ) : null}
            </div>

            {(activeAmbience.length > 0) ? (
              <div className='space-y-2'>
                {activeAmbience.map((layer) => {
                  const matchedAsset = ambienceAssets.find((a) => a.source === layer.source && a.id === layer.asset_id);
                  const hasVariants = (matchedAsset?.variants?.length ?? 0) > 1;
                  return (
                    <div key={layer.id} className='rounded-xl border border-line bg-deep p-2.5'>
                      <div className='flex items-center justify-between gap-2'>
                        <div className='flex min-w-0 items-center gap-2'>
                          <span aria-hidden>{layer.emoji || '🌿'}</span>
                          <span className='truncate text-sm font-medium text-fg'>{layer.title}</span>
                        </div>
                        <div className='flex shrink-0 items-center gap-2'>
                          <span className='w-10 text-right font-mono text-xs text-muted tabular-nums'>{layer.volume}%</span>
                          {(hasVariants) ? (
                            <button
                              type='button'
                              aria-label={t('tabletop.shuffle_variant')}
                              title={t('tabletop.shuffle_variant')}
                              disabled={!canEdit || ambienceMutation.isPending}
                              onClick={() => void ambienceMutation.mutateAsync({
                                action: 'set',
                                asset: {source: layer.source, id: layer.asset_id},
                                volume: layer.volume,
                              }).catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                              className='inline-flex size-6 items-center justify-center rounded-md text-subtle transition-colors hover:bg-surface-2 hover:text-fg disabled:opacity-50'
                            >
                              <Shuffle aria-hidden className='size-3.5'/>
                            </button>
                          ) : null}
                          <button
                            type='button'
                            aria-label={t('common.remove')}
                            disabled={!canEdit || ambienceMutation.isPending}
                            onClick={() => void ambienceMutation.mutateAsync({action: 'remove', layer_id: layer.id})}
                            className='inline-flex size-6 items-center justify-center rounded-md text-subtle transition-colors hover:bg-surface-2 hover:text-danger-text disabled:opacity-50'
                          >
                            <Trash2 aria-hidden className='size-3.5'/>
                          </button>
                        </div>
                      </div>
                      <TabletopRangeSlider
                        value={layer.volume}
                        ariaLabel={layer.title}
                        disabled={!canEdit}
                        tone='success'
                        onCommit={(next) => void ambienceMutation.mutateAsync({action: 'volume', layer_id: layer.id, volume: next})}
                        className='mt-2 w-full'
                      />
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className='rounded-xl border border-line bg-deep px-3 py-4 text-center text-xs text-muted'>
                {t(mixLockedForMe ? 'tabletop.preview_hint' : 'tabletop.ambience_empty')}
              </p>
            )}

            <div className='grid grid-cols-1 gap-1.5 @[22rem]:grid-cols-2'>
              {ambienceAssets.map((asset) => {
                const layerKey = `${asset.source}:${asset.id}`;
                const active = activeAmbience.some((l) => l.id === layerKey);
                const previewing = preview.previewingKey === layerKey;
                const loading = preview.loadingKey === layerKey;
                const cued = preview.cuedVariants[layerKey];
                const hasVariants = (asset.variants?.length ?? 0) > 1;
                return (
                  <div
                    key={layerKey}
                    className={cn(
                      'flex min-w-0 items-stretch overflow-hidden rounded-lg border text-xs font-medium transition-colors',
                      (active)
                        ? 'border-success/45 bg-success/15 text-success-text'
                        : 'border-line bg-surface-2 text-fg',
                    )}
                  >
                    <button
                      type='button'
                      title={asset.name}
                      disabled={!canEdit || ambienceMutation.isPending}
                      onClick={() => {
                        preview.stopPreview();
                        if (active) {
                          void ambienceMutation.mutateAsync({action: 'remove', layer_id: layerKey})
                            .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                        } else {
                          const cuedVariantUrl = preview.consumeCuedVariant(layerKey);
                          void ambienceMutation.mutateAsync({
                            action: 'set',
                            asset: {source: asset.source, id: asset.id},
                            volume: asset.default_volume,
                            ...(cuedVariantUrl ? {variant_url: cuedVariantUrl} : {}),
                          }).catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                        }
                      }}
                      className='flex min-w-0 flex-1 items-center gap-1 px-2 py-2 text-left transition-colors hover:bg-surface-3/60 disabled:cursor-not-allowed disabled:opacity-50 max-sm:min-h-9'
                    >
                      {(asset.emoji) ? <span aria-hidden className='shrink-0'>{asset.emoji}</span> : <Waves aria-hidden className='size-3.5 shrink-0'/>}
                      <span className='min-w-0 flex-1 truncate'>{asset.name}</span>
                      {(cued) ? (
                        <span
                          title={t('tabletop.variant_cued', {index: cued.index, total: cued.total})}
                          className='shrink-0 font-mono text-brand-text tabular-nums'
                        >
                          #{cued.index}/{cued.total}
                        </span>
                      ) : (hasVariants) ? (
                        <Shuffle aria-hidden className='size-3 shrink-0 opacity-65'/>
                      ) : null}
                    </button>
                    <button
                      type='button'
                      aria-label={t((previewing) ? 'tabletop.stop_preview' : 'tabletop.preview_sound', {name: asset.name})}
                      title={t((previewing) ? 'tabletop.stop_preview' : 'tabletop.preview_sound', {name: asset.name})}
                      onClick={() => preview.togglePreview({
                        key: layerKey,
                        url: asset.url,
                        variants: asset.variants ?? undefined,
                        volume: asset.default_volume,
                        loop: true,
                      })}
                      className={cn(
                        'inline-flex w-8 shrink-0 items-center justify-center border-l transition-colors sm:w-7',
                        (active) ? 'border-success/35' : 'border-line',
                        (previewing)
                          ? 'bg-brand/20 text-brand-text'
                          : 'text-muted hover:bg-surface-3 hover:text-white',
                      )}
                    >
                      {(loading) ? <Spinner className='size-3'/> : (previewing) ? <Square aria-hidden className='size-2.5 fill-current'/> : <Headphones aria-hidden className='size-3'/>}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </MixerCard>
      </div>
      ) : null}

      {/* Collaborative SFX & Discord Soundboard Pad Grid */}
      <MixerCard
        title={t('tabletop.sfx_title')}
        description={lastTriggeredNotice || t(sfxLockedForMe ? 'tabletop.preview_hint' : 'tabletop.audience_hint')}
        lockedBadge={sfxLockedForMe && lockedBadge}
        slots={!compactMode && (
           <SlotUsageInline
            guildUsed={data.guild_assets.length}
            guildMax={guildAssetsMax}
            userUsed={data.user_assets.length}
            userMax={userAssetsMax}
          />
        )}
        topRight={!compactMode && (
          <button
            type='button'
            onClick={() => setAddAssetRequest({mode: (audioGeneratorAvailable) ? 'generate' : 'file', kind: 'sfx'})}
            className='btn btn-sm btn-secondary shrink-0 whitespace-nowrap'
          >
            <Plus aria-hidden className='size-3.5'/>
            <span>{t('tabletop.generate_sfx_btn')}</span>
          </button>
        )}
      >
        <details key={compactMode ? 'focus-filters' : 'full-filters'} open={!compactMode}>
          <summary className={cn('mb-2 cursor-pointer py-2 text-sm font-medium text-muted hover:text-fg', !compactMode && 'hidden')}>
            {t('tabletop.find_sounds')}
          </summary>
          <div className='mb-2 flex flex-wrap items-center justify-between gap-2'>
            {/* Stationary 7-source filter bar */}
            <div className='flex flex-wrap gap-1.5'>
              {(['all', 'favorites', 'pinned', 'discord_soundboard', 'starter', 'guild', 'user'] as const).map((tab) => (
                <button
                  key={tab}
                  type='button'
                  onClick={() => setSfxFilter(tab)}
                  className={cn(
                    'inline-flex min-h-8 items-center rounded-lg border px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors',
                    (sfxFilter === tab)
                      ? 'border-line-strong bg-surface-3 text-white'
                      : 'border-line bg-deep text-muted hover:text-fg',
                  )}
                >
                  <span>{t(`tabletop.source_${tab}`)}</span>
                  {(tab === 'favorites' && favoritePadsCount > 0) ? (
                    <span className='ml-1.5 font-mono text-xs opacity-75 tabular-nums'>{favoritePadsCount}</span>
                  ) : (tab === 'pinned' && pinnedSfx.length > 0) ? (
                    <span className='ml-1.5 font-mono text-xs opacity-75 tabular-nums'>{pinnedSfx.length}</span>
                  ) : null}
                </button>
              ))}
            </div>

            <div className='flex w-full flex-wrap items-center gap-2 sm:w-auto'>
              <div className='relative w-full min-w-0 sm:w-44'>
                <Search aria-hidden className='pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-subtle'/>
                <input
                  type='text'
                  value={sfxSearch}
                  onChange={(event) => setSfxSearch(event.target.value)}
                  placeholder={t('tabletop.sfx_search')}
                  className='w-full rounded-lg border border-line bg-deep py-1.5 pr-2.5 pl-8 text-xs text-fg placeholder:text-subtle focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
                />
              </div>
              {(data.can_lock) ? (
                <button
                  type='button'
                  aria-pressed={data.sfx_locked}
                  disabled={!data.in_bot_voice || modeMutation.isPending}
                  onClick={() => void handleToggleSfxLock()}
                  className={cn(
                    'btn btn-sm min-w-[9.5rem] shrink-0 justify-center whitespace-nowrap',
                    (data.sfx_locked) ? 'border border-danger/40 bg-danger/15 text-danger-text hover:bg-danger/25' : 'btn-secondary',
                  )}
                >
                  {(data.sfx_locked) ? <Lock aria-hidden className='size-3.5'/> : <Unlock aria-hidden className='size-3.5'/>}
                  <span>{t((data.sfx_locked) ? 'tabletop.sfx_lock_locked' : 'tabletop.sfx_lock_open')}</span>
                </button>
              ) : null}
              <button
                type='button'
                disabled={!canFireSfx || mixLockedForMe || sfxMutation.isPending}
                onClick={() => {
                  preview.stopPreview();
                  void sfxMutation.mutateAsync({action: 'stop_all'})
                    .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                }}
                className='btn btn-sm btn-secondary shrink-0 whitespace-nowrap'
              >
                <Square aria-hidden className='size-3.5'/>
                <span>{t('tabletop.stop_sfx')}</span>
              </button>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className='mb-3 flex flex-wrap gap-1.5'>
            {SFX_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type='button'
                onClick={() => setSfxCategory(cat)}
                className={cn(
                  'inline-flex min-h-7 items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap transition-colors',
                  (sfxCategory === cat)
                    ? 'border-brand/50 bg-brand/18 text-brand-text'
                    : 'border-line bg-deep text-muted hover:text-fg',
                )}
              >
                {t(`tabletop.category_${cat}`)}
              </button>
            ))}
          </div>

        </details>
        {(visibleSfx.length === 0) ? (
          <p className='rounded-xl border border-line bg-deep px-4 py-6 text-center text-sm text-muted'>
            {t((sfxFilter === 'pinned') ? 'tabletop.sfx_pinned_empty' : (sfxFilter === 'favorites') ? 'tabletop.sfx_favorites_empty' : 'tabletop.sfx_empty')}
          </p>
        ) : (sfxFilter === 'discord_soundboard') ? (
          <div className='space-y-4'>
            {(discordGuildPads.length > 0) ? (
              <div>
                <h3 className='mb-2 text-xs font-semibold text-muted'>{t('tabletop.soundboard_guild')}</h3>
                <SfxPadGrid pads={discordGuildPads} hotkeys={hotkeys} activeTriggers={activeTriggers} favoriteKeys={favoriteKeySet} onToggleFavorite={toggleFavorite} preview={preview} reducedMotion={reducedMotion} disabled={!canFireSfx} onTrigger={(p) => void fireSfx(p)}/>
              </div>
            ) : null}
            {(discordDefaultPads.length > 0) ? (
              <div>
                <h3 className='mb-2 text-xs font-semibold text-muted'>{t('tabletop.soundboard_default')}</h3>
                <SfxPadGrid pads={discordDefaultPads} hotkeys={hotkeys} activeTriggers={activeTriggers} favoriteKeys={favoriteKeySet} onToggleFavorite={toggleFavorite} preview={preview} reducedMotion={reducedMotion} disabled={!canFireSfx} onTrigger={(p) => void fireSfx(p)}/>
              </div>
            ) : null}
          </div>
        ) : (
          <SfxPadGrid pads={visibleSfx} hotkeys={hotkeys} activeTriggers={activeTriggers} favoriteKeys={favoriteKeySet} onToggleFavorite={toggleFavorite} preview={preview} reducedMotion={reducedMotion} disabled={!canFireSfx} onTrigger={(p) => void fireSfx(p)}/>
        )}
      </MixerCard>

      {addAssetModal}
      {(saveSceneOpen) ? (
        <SaveSceneModal
          slotCounts={sceneSlots}
          pending={createSceneMutation.isPending}
          availableSfx={allSfx}
          musicTrackCount={activeMusic?.tracks?.length ?? (activeMusic ? 1 : 0)}
          adaptiveIntensity={(activeMusic && (activeMusic.adaptive || activeMusic.walzer_track || isWalzerUrl(activeMusic.url))) ? (activeMusic.intensity ?? 0.25) : null}
          onClose={() => setSaveSceneOpen(false)}
          onSubmit={async (target, name, icon, pinnedRefs, sceneIntensity) => {
            const isAdaptiveMusic = Boolean(activeMusic && (activeMusic.adaptive || activeMusic.walzer_track || isWalzerUrl(activeMusic.url)));
            await createSceneMutation.mutateAsync({
              target,
              body: {
                name,
                emoji: icon || '🎭',
                crossfade_ms: (data.limits.scene_crossfade) ? 2000 : 0,
                music: (activeMusic) ? {
                  source: activeMusic.source,
                  id: activeMusic.id,
                  volume: activeMusic.volume,
                  ...(isAdaptiveMusic
                    ? {intensity: sceneIntensity ?? activeMusic.intensity ?? 0.25}
                    : (activeMusic.tracks && activeMusic.tracks.length > 1 ? {
                      tracks: activeMusic.tracks.map((tr) => ({source: tr.source, id: tr.id})),
                      shuffle: Boolean(activeMusic.shuffle),
                    } : {})),
                } : null,
                ambience: activeAmbience.map((l) => ({source: l.source, id: l.asset_id, volume: l.volume})),
                pinned_sfx: pinnedRefs,
              },
            });
            toast(t('tabletop.saved_scene', {name}));
            setSaveSceneOpen(false);
          }}
        />
      ) : null}
    </div>
  );
}

function MixerCard({
  title,
  description,
  slots,
  lockedBadge,
  topRight,
  children,
}: {
  title: ReactNode,
  description?: ReactNode,
  slots?: ReactNode,
  lockedBadge?: ReactNode,
  topRight?: ReactNode,
  children: ReactNode,
}) {
  return (
    <section className='@container card p-4 sm:p-5'>
      <div className='mb-3.5 flex items-start justify-between gap-3'>
        <div className='min-w-0 flex-1'>
          <div className='flex flex-wrap items-center gap-2'>
            <h2 className='text-lg font-semibold text-white'>{title}</h2>
            {lockedBadge}
          </div>
          {(description) ? <p className='mt-0.5 text-sm text-muted'>{description}</p> : null}
          {(slots) ? <div className='mt-1'>{slots}</div> : null}
        </div>
        {(topRight) ? <div className='shrink-0'>{topRight}</div> : null}
      </div>
      {children}
    </section>
  );
}

function SfxPadGrid({
  pads,
  hotkeys,
  activeTriggers,
  favoriteKeys,
  onToggleFavorite,
  preview,
  reducedMotion,
  disabled,
  onTrigger,
}: {
  pads: ReadonlyArray<TabletopSfxPadItem>,
  hotkeys: ReadonlyMap<string, number>,
  activeTriggers: Record<string, {by: string, until: number}>,
  favoriteKeys: ReadonlySet<string>,
  onToggleFavorite: (key: string) => void,
  preview: LocalPreviewControls,
  reducedMotion: boolean,
  disabled: boolean,
  onTrigger: (pad: TabletopSfxPadItem) => void,
}) {
  const { t } = useI18n();
  return (
    <div className='grid grid-cols-[repeat(auto-fill,minmax(min(100%,16.5rem),1fr))] gap-2'>
      {pads.map((pad) => {
        const hotkey = disabled ? undefined : hotkeys.get(pad.key);
        const active = activeTriggers[pad.key];
        const isFav = favoriteKeys.has(pad.key);
        const previewing = preview.previewingKey === pad.key;
        const loading = preview.loadingKey === pad.key;
        const cued = preview.cuedVariants[pad.key];
        const sourceLabel = (pad.source === 'discord_soundboard')
          ? t((pad.discordGroup === 'guild') ? 'tabletop.badge_sb_guild' : 'tabletop.badge_sb_default')
          : (pad.source === 'queue')
            ? t('tabletop.from_queue')
            : t(`tabletop.source_${pad.source}`);
        return (
          <div
            key={pad.key}
            className={cn(
              'flex min-w-0 items-stretch rounded-lg border text-left',
              (!reducedMotion) && 'transition-colors',
              (active)
                ? 'border-brand bg-brand/18 text-white'
                : (previewing)
                  ? 'border-brand/60 bg-surface-2 text-fg'
                  : 'border-board-edge bg-board-well text-fg hover:border-brand/50 hover:bg-surface-2',
            )}
          >
            <button
              type='button'
              aria-label={t('tabletop.play_in_voice', {name: pad.name})}
              title={t('tabletop.play_in_voice', {name: pad.name})}
              aria-keyshortcuts={hotkey?.toString()}
              disabled={disabled}
              onClick={() => onTrigger(pad)}
              className={cn(
                'grid h-12 min-w-0 flex-1 grid-cols-[1rem_minmax(0,1fr)] content-center items-center gap-x-2 rounded-l-lg px-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:cursor-not-allowed disabled:opacity-50',
                (!reducedMotion) && 'active:scale-[0.99]',
              )}
            >
              <span aria-hidden className='text-base leading-none'>{pad.emoji || '🔊'}</span>
              <span className='truncate text-sm font-semibold text-white'>{pad.name}</span>
              <span className='col-start-2 flex min-w-0 items-center gap-1 text-xs text-muted'>
                {hotkey ? <kbd className='shrink-0 rounded border border-line px-1 font-mono leading-none tabular-nums'>{hotkey}</kbd> : null}
                {active ? <Volume2 aria-hidden className='size-3 shrink-0 text-brand-text'/> : null}
                <span className='truncate'>{active ? active.by : sourceLabel}</span>
                {(!active && cued) ? (
                  <span title={t('tabletop.variant_cued', {index: cued.index, total: cued.total})} className='shrink-0 font-mono text-brand-text'>#{cued.index}/{cued.total}</span>
                ) : (!active && pad.variantCount && pad.variantCount > 1) ? (
                  <span title={t('tabletop.variants_badge', {count: pad.variantCount})} className='shrink-0 font-mono'>×{pad.variantCount}</span>
                ) : null}
              </span>
            </button>
            <div className='flex shrink-0 items-stretch border-l border-board-edge'>
              <button
                type='button'
                aria-label={t((previewing) ? 'tabletop.stop_preview' : 'tabletop.preview_for_me', {name: pad.name})}
                title={t((previewing) ? 'tabletop.stop_preview' : 'tabletop.preview_sound', {name: pad.name})}
                onClick={() => preview.togglePreview({
                  key: pad.key,
                  url: pad.url,
                  variants: pad.variants,
                  volume: pad.defaultVolume,
                  loop: false,
                })}
                className={cn(
                  'inline-flex w-11 items-center justify-center transition-colors',
                  (previewing)
                    ? 'bg-brand/20 text-brand-text'
                    : 'text-muted hover:bg-surface-3 hover:text-white',
                )}
              >
                {(loading) ? (
                  <Spinner className='size-3'/>
                ) : (previewing) ? (
                  <Square aria-hidden className='size-2.5 fill-current'/>
                ) : (
                  <Headphones aria-hidden className='size-4'/>
                )}
              </button>
              <button
                type='button'
                aria-pressed={isFav}
                aria-label={t((isFav) ? 'tabletop.favorite_remove' : 'tabletop.favorite_add', {name: pad.name})}
                title={t((isFav) ? 'tabletop.favorite_remove' : 'tabletop.favorite_add', {name: pad.name})}
                onClick={() => onToggleFavorite(pad.key)}
                className={cn(
                  'inline-flex w-11 items-center justify-center rounded-r-lg border-l border-board-edge transition-colors',
                  (isFav)
                    ? 'text-warning-text'
                    : 'text-muted hover:bg-surface-3 hover:text-white',
                )}
              >
                <Star aria-hidden className={cn('size-3.5', (isFav) && 'fill-current')}/>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TabletopRangeSlider({
  min = 0,
  max = 150,
  value,
  draftValue,
  ariaLabel,
  disabled,
  tone,
  onDraftChange,
  onCommit,
  className,
}: {
  min?: number,
  max?: number,
  value: number,
  draftValue?: number,
  ariaLabel: string,
  disabled?: boolean,
  tone: 'brand' | 'success',
  onDraftChange?: (next: number | null) => void,
  onCommit: (next: number) => void,
  className?: string,
}) {
  const [ draft, setDraft ] = useState(value);
  const changed = useRef(false);
  useEffect(() => {
    setDraft(value);
  }, [value]);

  const commit = (next: number) => {
    if (!changed.current) return;
    changed.current = false;
    onDraftChange?.(null);
    if (next !== value) onCommit(next);
  };

  return (
    <input
      type='range'
      min={min}
      max={max}
      value={draftValue ?? draft}
      aria-label={ariaLabel}
      disabled={disabled}
      onChange={(event) => {
        const next = Number(event.target.value);
        changed.current = true;
        setDraft(next);
        onDraftChange?.(next);
      }}
      onPointerUp={(event) => commit(Number(event.currentTarget.value))}
      onPointerCancel={() => {
        changed.current = false;
        setDraft(value);
        onDraftChange?.(null);
      }}
      onKeyUp={(event) => commit(Number(event.currentTarget.value))}
      onBlur={(event) => commit(Number(event.currentTarget.value))}
      className={cn(
        'h-1.5 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:cursor-not-allowed disabled:opacity-50',
        (tone === 'brand') ? 'accent-brand-text' : 'accent-success-text',
        className,
      )}
    />
  );
}

function computeUserCredits(meCredits: MeCredits | undefined, fallbackInfinite?: boolean): number | null {
  if (meCredits) {
    if (meCredits.balance === null) {
      return Number.POSITIVE_INFINITY;
    }
    return Math.max(
      0,
      (meCredits.balance.weekly_left || 0)
        + (meCredits.balance.rollover_left || 0)
        + (meCredits.balance.refill_left || 0),
    );
  }
  if (fallbackInfinite) {
    return Number.POSITIVE_INFINITY;
  }
  return null;
}

function AudioCreditsBadge({ guildId }: {guildId: string}) {
  const { t } = useI18n();
  const meCreditsQuery = useMeCreditsQuery();
  const guildCreditsQuery = useGuildCreditsQuery(guildId);
  const userCredits = computeUserCredits(meCreditsQuery.data);
  const serverCredits = (guildCreditsQuery.data)
    ? Math.max(0, guildCreditsQuery.data.balance.refill_left || 0)
    : null;
  const userText = (userCredits === null)
    ? (meCreditsQuery.isError ? '—' : '…')
    : ((!Number.isFinite(userCredits)) ? t('tabletop.credits_unlimited') : formatNumber(userCredits));
  const serverText = (serverCredits === null)
    ? (guildCreditsQuery.isError ? '—' : '…')
    : formatNumber(serverCredits);

  return (
    <Link
      to={Routes.DASHBOARD_PREMIUM}
      className='inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-deep px-2.5 py-1 text-xs text-fg tabular-nums transition-colors hover:border-brand/45 hover:bg-surface-2'
    >
      <Coins aria-hidden className='size-3.5 shrink-0 text-brand-text'/>
      <span className='font-medium text-muted'>{t('tabletop.credits_badge_label')}</span>
      <span aria-hidden className='text-subtle'>·</span>
      <span>{t('tabletop.credits_you_count', {credits: userText})}</span>
      <span aria-hidden className='text-subtle'>·</span>
      <span>{t('tabletop.credits_server_count', {credits: serverText})}</span>
    </Link>
  );
}

function ServerPremiumNote({ children }: {children: ReactNode}) {
  const { t } = useI18n();
  const staff = useGuildScope() === 'admin';
  return (
    <p className='mt-3 flex items-start gap-2 rounded-md border border-code/30 bg-code/10 px-3 py-2 text-xs text-fg'>
      <NotSoPremiumIcon tier='plus' className='mt-px size-3.5'/>
      <span>
        {children}{' '}
        {(staff) ? (
          t('music.premium_feature')
        ) : (
          <Link to={Routes.DASHBOARD_PREMIUM} className='font-medium text-brand-text hover:underline'>{t('music.give_slot')}</Link>
        )}
      </span>
    </p>
  );
}

function UserPremiumNote({ children }: {children: ReactNode}) {
  const { t } = useI18n();
  return (
    <p className='mt-2.5 flex items-start gap-2 rounded-md border border-line-strong bg-surface-2 px-3 py-2 text-xs text-fg'>
      <NotSoPremiumIcon tier='premium' className='mt-px size-3.5'/>
      <span>
        {children}{' '}
        <Link to={Routes.DASHBOARD_PREMIUM} className='font-medium text-brand-text hover:underline'>{t('tabletop.see_plans')}</Link>
      </span>
    </p>
  );
}

function LibraryAssetGroup({
  title,
  count,
  countTone,
  assets,
  emptyText,
  preview,
  footer,
  canManage,
  isLocked,
  onUse,
  onEdit,
  onDelete,
}: {
  title: string,
  count: string,
  countTone?: string,
  assets: ReadonlyArray<AudioAsset>,
  emptyText: string,
  preview: LocalPreviewControls,
  footer?: ReactNode,
  canManage: (asset: AudioAsset) => boolean,
  isLocked: (asset: AudioAsset) => boolean,
  onUse: (asset: AudioAsset) => void,
  onEdit: (asset: AudioAsset) => void,
  onDelete: (asset: AudioAsset) => void,
}) {
  const { t } = useI18n();
  return (
    <div className='@container/sounds min-w-0 space-y-2.5'>
      <div className='flex items-center justify-between'>
        <h3 className='text-sm font-semibold text-white'>{title}</h3>
        <span className={cn('rounded-full bg-deep px-2 py-0.5 font-mono text-xs tabular-nums', countTone ?? 'text-muted')}>{count}</span>
      </div>
      {(assets.length === 0) ? (
        <p className='rounded-xl border border-line bg-deep px-3 py-5 text-center text-xs text-muted'>{emptyText}</p>
      ) : (
        <div className='space-y-1.5'>
          {assets.map((asset) => {
            const key = `${asset.source}:${asset.id}`;
            const locked = isLocked(asset);
            const previewing = preview.previewingKey === key;
            const loading = preview.loadingKey === key;
            return (
              <div key={`${asset.source}-${asset.id}`} className='grid grid-cols-1 items-center gap-2 rounded-xl border border-line bg-deep px-3 py-2 @[24rem]/sounds:flex @[24rem]/sounds:justify-between'>
                <div className='flex min-w-0 items-center gap-2.5'>
                  <span aria-hidden className='text-base'>
                    {asset.emoji || ((asset.kind === 'music') ? '🎵' : (asset.kind === 'ambience') ? '🌿' : '🔊')}
                  </span>
                  <div className='min-w-0'>
                    <p className='truncate text-sm font-medium text-fg'>{asset.name}</p>
                    <p className='text-xs text-subtle'>
                      {t(`tabletop.kind_${asset.kind}`)} • {asset.default_volume}%
                    </p>
                  </div>
                </div>
                <div className='flex flex-wrap items-center gap-1 @[24rem]/sounds:shrink-0'>
                  <button
                    type='button'
                    aria-label={t((previewing) ? 'tabletop.stop_preview' : 'tabletop.preview_sound', {name: asset.name})}
                    title={t((previewing) ? 'tabletop.stop_preview' : 'tabletop.preview_sound', {name: asset.name})}
                    onClick={() => preview.togglePreview({
                      key,
                      url: asset.url,
                      title: asset.name,
                      intensity: asset.default_intensity ?? 0.2,
                      variants: asset.variants ?? undefined,
                      volume: asset.default_volume,
                      loop: asset.kind !== 'sfx',
                    })}
                    className={cn(
                      'btn btn-sm size-8 p-0',
                      (previewing) ? 'border border-brand/45 bg-brand/15 text-brand-text' : 'btn-ghost text-muted hover:text-white',
                    )}
                  >
                    {(loading) ? <Spinner className='size-3.5'/> : (previewing) ? <Square aria-hidden className='size-3 fill-current'/> : <Headphones aria-hidden className='size-3.5'/>}
                  </button>
                  <button type='button' disabled={locked} onClick={() => onUse(asset)} className='btn btn-sm btn-secondary'>
                    {locked ? <Lock aria-hidden className='size-3.5'/> : (asset.kind === 'sfx') ? <Flame aria-hidden className='size-3.5'/> : <Play aria-hidden className='size-3.5'/>}
                    <span>{t((asset.kind === 'sfx') ? 'tabletop.trigger' : 'tabletop.load')}</span>
                  </button>
                  {(canManage(asset)) ? (
                    <>
                      <button
                        type='button'
                        aria-label={t('tabletop.edit_sound')}
                        onClick={() => onEdit(asset)}
                        className='btn btn-sm btn-ghost text-muted hover:text-white'
                      >
                        <Pencil aria-hidden className='size-3.5'/>
                      </button>
                      <button
                        type='button'
                        aria-label={t('common.delete')}
                        onClick={() => onDelete(asset)}
                        className='btn btn-sm btn-ghost text-muted hover:text-danger-text'
                      >
                        <Trash2 aria-hidden className='size-3.5'/>
                      </button>
                    </>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      )}
      {footer}
    </div>
  );
}

interface TargetSlotCounts {
  userUsed: number,
  userMax: number,
  guildUsed: number,
  guildMax: number,
}

function SaveSceneModal({
  slotCounts,
  pending,
  availableSfx,
  musicTrackCount = 0,
  adaptiveIntensity = null,
  onClose,
  onSubmit,
}: {
  slotCounts?: TargetSlotCounts,
  pending: boolean,
  availableSfx: ReadonlyArray<TabletopSfxPadItem>,
  musicTrackCount?: number,
  adaptiveIntensity?: number | null,
  onClose: () => void,
  onSubmit: (target: 'guild' | 'user', name: string, icon: string, pinnedRefs: Array<AudioAssetRef>, sceneIntensity?: number) => Promise<void>,
}) {
  const { t } = useI18n();
  const titleId = useId();
  const nameId = useId();
  const iconId = useId();
  const targetId = useId();
  const [ name, setName ] = useState('');
  const [ icon, setIcon ] = useState('🎭');
  const [ target, setTarget ] = useState<'guild' | 'user'>('guild');
  const [ pinnedKeys, setPinnedKeys ] = useState<Array<string>>([]);
  const [ sceneIntensity, setSceneIntensity ] = useState<number>(adaptiveIntensity ?? 0.25);
  const [ error, setError ] = useState<string | null>(null);

  const togglePin = (key: string) => {
    setPinnedKeys((prev) => {
      if (prev.includes(key)) {
        return prev.filter((k) => k !== key);
      }
      if (prev.length >= 12) {
        return prev;
      }
      return [...prev, key];
    });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || pending) {
      return;
    }
    setError(null);
    const byKey = new Map(availableSfx.map((p) => [p.key, p] as const));
    const pinnedRefs: Array<AudioAssetRef> = [];
    for (const key of pinnedKeys) {
      const pad = byKey.get(key);
      if (pad) {
        pinnedRefs.push({source: pad.source, id: pad.id});
      }
    }
    try {
      await onSubmit(target, name.trim(), icon.trim(), pinnedRefs, (adaptiveIntensity !== null) ? sceneIntensity : undefined);
    } catch (err) {
      setError(errorMessage(err, t('tabletop.error')));
    }
  };

  return (
    <Modal labelledBy={titleId} anchor='top' onClose={() => !pending && onClose()} className='max-w-md'>
      <form onSubmit={(e) => void handleSubmit(e)} className='space-y-4 p-5'>
        <h2 id={titleId} className='pr-8 text-lg font-semibold text-white'>{t('tabletop.save_scene')}</h2>
        {(musicTrackCount > 1) ? (
          <p className='text-xs text-brand-text'>{t('tabletop.saving_rotation_note', {count: musicTrackCount})}</p>
        ) : null}
        <div className='space-y-3'>
          <div>
            <label htmlFor={nameId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.scene_name')}</label>
            <input
              id={nameId}
              data-autofocus
              type='text'
              required
              maxLength={64}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder='Tavern Brawl'
              className='w-full rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
            />
          </div>
          <div className='grid grid-cols-3 gap-2'>
            <div>
              <label htmlFor={iconId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.emoji')}</label>
              <input
                id={iconId}
                type='text'
                maxLength={16}
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                className='w-full rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
              />
            </div>
            <div className='col-span-2'>
              <label htmlFor={targetId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.save_to')}</label>
              <select
                id={targetId}
                value={target}
                onChange={(e) => setTarget(e.target.value as 'guild' | 'user')}
                className='w-full rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
              >
                <option value='guild'>
                  {slotCounts ? `${t('tabletop.scope_guild')} (${slotCounts.guildUsed}/${slotCounts.guildMax})` : t('tabletop.scope_guild')}
                </option>
                <option value='user'>
                  {slotCounts ? `${t('tabletop.scope_user')} (${slotCounts.userUsed}/${slotCounts.userMax})` : t('tabletop.scope_user')}
                </option>
              </select>
            </div>
          </div>
          {(adaptiveIntensity !== null) ? (
            <div>
              <p className='mb-1.5 text-xs font-medium text-muted'>{t('tabletop.scene_intensity_label')}</p>
              <div className='grid grid-cols-3 gap-1.5'>
                {ADAPTIVE_INTENSITY_PRESETS.map((preset) => {
                  const active = intensityTierFor(sceneIntensity) === preset.id;
                  return (
                    <button
                      key={`scene-int-${preset.id}`}
                      type='button'
                      aria-pressed={active}
                      onClick={() => setSceneIntensity(preset.value)}
                      className={cn(
                        'flex h-8 items-center justify-center gap-1 rounded-lg border px-2 text-xs font-medium transition-colors',
                        (active)
                          ? 'border-brand/55 bg-brand/15 text-brand-text'
                          : 'border-line bg-surface-2 text-fg hover:bg-surface-3',
                      )}
                    >
                      <span>{t(preset.labelKey)}</span>
                      <span className='font-mono text-xs opacity-75 tabular-nums'>{preset.pct}%</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
          {(availableSfx.length > 0) ? (
            <div>
              <p className='mb-1.5 text-xs font-medium text-muted'>{t('tabletop.pin_sfx_label')}</p>
              <div className='flex max-h-32 flex-wrap gap-1.5 overflow-y-auto rounded-lg border border-line bg-deep p-2'>
                {availableSfx.map((pad) => {
                  const selected = pinnedKeys.includes(pad.key);
                  return (
                    <button
                      key={pad.key}
                      type='button'
                      onClick={() => togglePin(pad.key)}
                      className={cn(
                        'inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium transition-colors',
                        (selected)
                          ? 'border-brand/55 bg-brand/18 text-brand-text'
                          : 'border-line bg-surface-2 text-muted hover:text-fg',
                      )}
                    >
                      <span aria-hidden>{pad.emoji || '🔊'}</span>
                      <span className='max-w-32 truncate'>{pad.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
        {(error) ? <p role='alert' className='text-xs text-danger-text'>{error}</p> : null}
        <div className='flex justify-end gap-2 pt-1'>
          <button type='button' disabled={pending} onClick={onClose} className='btn btn-sm btn-secondary'>{t('common.cancel')}</button>
          <button type='submit' disabled={pending || !name.trim()} className='btn btn-sm btn-primary'>
            {(pending) ? <Spinner className='size-3.5'/> : null}
            <span>{t('common.save')}</span>
          </button>
        </div>
      </form>
    </Modal>
  );
}

export function AddAudioAssetModal({
  guildId,
  slotCounts,
  pending,
  initialSourceMode = 'file',
  initialKind = 'music',
  generateOnly = false,
  queueOption,
  sfxGeneratorAvailable,
  elevenlabsAvailable = true,
  stableAudioAvailable = true,
  sfxCreditsPerSecond = CREDITS_PER_SFX_SECOND,
  musicCreditsPerSecond = CREDITS_PER_MUSIC_SECOND,
  userHasSfxCredits,
  onClose,
  onSubmitUrl,
  onSubmitFile,
  onSubmitGenerate,
}: {
  guildId?: string,
  slotCounts?: TargetSlotCounts,
  pending: boolean,
  initialSourceMode?: 'file' | 'url' | 'generate',
  initialKind?: AudioAssetKind,
  generateOnly?: boolean,
  queueOption?: {defaultChecked: boolean},
  sfxGeneratorAvailable: boolean,
  elevenlabsAvailable?: boolean,
  stableAudioAvailable?: boolean,
  sfxCreditsPerSecond?: number,
  musicCreditsPerSecond?: number,
  userHasSfxCredits?: boolean,
  onClose: () => void,
  onSubmitUrl?: (target: 'guild' | 'user', body: {
    name: string,
    kind: AudioAssetKind,
    url: string,
    emoji?: string | null,
    default_volume?: number,
    loop?: boolean,
    overlap?: AudioAssetOverlap,
    duck?: boolean,
  }) => Promise<void>,
  onSubmitFile?: (target: 'guild' | 'user', form: FormData, name: string) => Promise<void>,
  onSubmitGenerate: (target: 'guild' | 'user', body: GenerateAudioAssetBody, queueAfter: boolean) => Promise<void>,
}) {
  const { t } = useI18n();
  const meSettingsQuery = useMeSettingsQuery();
  const meCreditsQuery = useMeCreditsQuery();
  const guildCreditsQuery = useGuildCreditsQuery(guildId ?? '', Boolean(guildId));
  const patchSettingsMutation = usePatchMeSettingsMutation();
  const titleId = useId();
  const nameId = useId();
  const fileId = useId();
  const urlId = useId();
  const promptId = useId();
  const durationId = useId();
  const targetId = useId();
  const emojiId = useId();
  const volumeId = useId();
  const overlapId = useId();
  const defaultDurationForKind = (k: AudioAssetKind) => ((k === 'music') ? 15 : ((k === 'ambience') ? 10 : 5));
  const defaultEmojiForKind = (k: AudioAssetKind) => ((k === 'music') ? '🎵' : ((k === 'ambience') ? '🌧️' : '🎲'));
  const [ sourceMode, setSourceMode ] = useState<'file' | 'url' | 'generate'>((generateOnly) ? 'generate' : initialSourceMode);
  const [ file, setFile ] = useState<File | null>(null);
  const [ name, setName ] = useState('');
  const [ url, setUrl ] = useState('');
  const [ prompt, setPrompt ] = useState('');
  const [ duration, setDuration ] = useState(() => defaultDurationForKind(initialKind));
  const [ durationTouched, setDurationTouched ] = useState(false);
  const [ kind, setKind ] = useState<AudioAssetKind>(initialKind);
  const [ platformOverride, setPlatformOverride ] = useState<AudioGenerationPlatform | null>(null);
  const [ instrumental, setInstrumental ] = useState(false);
  const [ confirmingAutoSwap, setConfirmingAutoSwap ] = useState(false);
  const [ target, setTarget ] = useState<'guild' | 'user'>('user');
  const [ emoji, setEmoji ] = useState(() => defaultEmojiForKind(initialKind));
  const [ emojiTouched, setEmojiTouched ] = useState(false);
  const [ volume, setVolume ] = useState(90);
  const [ overlap, setOverlap ] = useState<AudioAssetOverlap>('polyphonic');
  const [ duck, setDuck ] = useState(false);
  const [ queueAfter, setQueueAfter ] = useState(Boolean(queueOption?.defaultChecked));
  const [ error, setError ] = useState<string | null>(null);

  const minDuration = (kind === 'sfx') ? 1 : 5;
  const maxDuration = (kind === 'music') ? 45 : ((kind === 'ambience') ? 30 : 15);
  const clampedDuration = Math.max(minDuration, Math.min(maxDuration, duration));
  const isGenerating = sourceMode === 'generate';

  const ratePerSecond = (kind === 'music') ? musicCreditsPerSecond : sfxCreditsPerSecond;
  const creditCost = audioCreditCost(clampedDuration, ratePerSecond);
  const userCredits = computeUserCredits(meCreditsQuery.data, userHasSfxCredits);
  const serverCredits = (guildId && guildCreditsQuery.data)
    ? Math.max(0, guildCreditsQuery.data.balance.refill_left || 0)
    : null;
  const availableCredits = (target === 'guild' && guildId)
    ? Math.max(serverCredits ?? 0, userCredits ?? 0)
    : (userCredits ?? 0);
  const creditsLoaded = meCreditsQuery.isSuccess && (!guildId || target !== 'guild' || guildCreditsQuery.isSuccess);
  const hasEnoughCredits = availableCredits >= creditCost;
  const savedPref = meSettingsQuery.data?.ml_audio_elevenlabs;
  const defaultPlatform: AudioGenerationPlatform = (!stableAudioAvailable && elevenlabsAvailable)
    ? 'elevenlabs'
    : ((savedPref === true && hasEnoughCredits && elevenlabsAvailable) ? 'elevenlabs' : 'stable_audio');
  const effectivePlatform: AudioGenerationPlatform = (!elevenlabsAvailable)
    ? 'stable_audio'
    : ((!stableAudioAvailable) ? 'elevenlabs' : (platformOverride ?? defaultPlatform));
  const blockedByCredits = isGenerating && effectivePlatform === 'elevenlabs' && creditsLoaded && !hasEnoughCredits;

  const userCreditsText = (userCredits === null)
    ? (meCreditsQuery.isError ? '—' : '…')
    : ((!Number.isFinite(userCredits)) ? t('tabletop.credits_unlimited') : formatNumber(userCredits));
  const serverCreditsText = (serverCredits === null)
    ? (guildCreditsQuery.isError ? '—' : '…')
    : formatNumber(serverCredits);

  const canSubmit = (isGenerating)
    ? (prompt.trim().length >= 2 && !blockedByCredits)
    : Boolean(name.trim() && ((sourceMode === 'file') ? file : url.trim()));

  const handleKindChange = (nextKind: AudioAssetKind) => {
    setKind(nextKind);
    if (!durationTouched) {
      setDuration(defaultDurationForKind(nextKind));
    } else {
      const nextMin = (nextKind === 'sfx') ? 1 : 5;
      const nextMax = (nextKind === 'music') ? 45 : ((nextKind === 'ambience') ? 30 : 15);
      setDuration(Math.max(nextMin, Math.min(nextMax, duration)));
    }
    if (!emojiTouched) {
      setEmoji(defaultEmojiForKind(nextKind));
    }
  };

  const submitGeneration = async (chosenPlatform: AudioGenerationPlatform) => {
    setError(null);
    try {
      await onSubmitGenerate(target, {
        prompt: prompt.trim(),
        name: name.trim() || null,
        kind,
        platform: chosenPlatform,
        instrumental: (kind === 'music' && chosenPlatform === 'elevenlabs') ? instrumental : false,
        duration: clampedDuration,
        emoji: emoji.trim() || null,
        default_volume: volume,
        overlap,
        duck,
      }, queueAfter);
    } catch (err) {
      setError(errorMessage(err, t('tabletop.error')));
    }
  };

  const handleConfirmAutoSwap = async (useElevenlabs: boolean) => {
    const chosen: AudioGenerationPlatform = (useElevenlabs) ? 'elevenlabs' : 'stable_audio';
    setPlatformOverride(chosen);
    setConfirmingAutoSwap(false);
    void patchSettingsMutation.mutateAsync({ml_audio_elevenlabs: useElevenlabs}).catch(() => null);
    await submitGeneration(chosen);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit || pending) {
      return;
    }
    setError(null);
    if (isGenerating) {
      const needsAutoSwapPrompt = (
        platformOverride === null
        && (savedPref === null || savedPref === undefined)
        && hasEnoughCredits
        && elevenlabsAvailable
        && stableAudioAvailable
      );
      if (needsAutoSwapPrompt) {
        setConfirmingAutoSwap(true);
        return;
      }
      await submitGeneration(effectivePlatform);
      return;
    }
    try {
      if (sourceMode === 'file' && file && onSubmitFile) {
        const form = new FormData();
        form.append('file', file);
        form.append('name', name.trim());
        form.append('kind', kind);
        if (emoji.trim()) {
          form.append('emoji', emoji.trim());
        }
        form.append('default_volume', String(volume));
        form.append('overlap', overlap);
        form.append('duck', String(duck));
        await onSubmitFile(target, form, name.trim());
      } else if (onSubmitUrl) {
        await onSubmitUrl(target, {
          name: name.trim(),
          kind,
          url: url.trim(),
          emoji: emoji.trim() || null,
          default_volume: volume,
          loop: kind !== 'sfx',
          overlap,
          duck,
        });
      }
    } catch (err) {
      setError(errorMessage(err, t('tabletop.error')));
    }
  };

  const generateHintText = (effectivePlatform === 'elevenlabs')
    ? ((target === 'guild' && guildId && (serverCredits ?? 0) >= creditCost)
      ? `${formatNumber(creditCost)} NotSoCredits (${formatNumber(ratePerSecond)}/s) · ${t('tabletop.uses_server_credits')}`
      : t(
        (kind === 'music')
          ? 'tabletop.generate_hint_elevenlabs_music'
          : ((kind === 'ambience') ? 'tabletop.generate_hint_elevenlabs_loop' : 'tabletop.generate_hint_elevenlabs_sfx'),
        {credits: formatNumber(creditCost), rate: formatNumber(ratePerSecond)},
      ))
    : t('tabletop.generate_hint');

  if (confirmingAutoSwap) {
    return (
      <Modal labelledBy={titleId} anchor='top' onClose={() => !pending && setConfirmingAutoSwap(false)} className='max-w-md'>
        <div className='space-y-4 p-5'>
          <h2 id={titleId} className='pr-8 text-lg font-semibold text-white'>{t('tabletop.confirm_elevenlabs_title')}</h2>
          <p className='text-sm leading-relaxed text-muted'>
            {t('tabletop.confirm_elevenlabs_body', {
              duration: clampedDuration,
              kind: t(`tabletop.kind_${kind}`).toLowerCase(),
              credits: formatNumber(creditCost),
              rate: formatNumber(ratePerSecond),
            })}
          </p>
          {(error) ? <p role='alert' className='text-xs text-danger-text'>{error}</p> : null}
          <div className='flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:items-center sm:justify-between'>
            <button
              type='button'
              disabled={pending}
              onClick={() => setConfirmingAutoSwap(false)}
              className='btn btn-sm btn-ghost w-full sm:w-auto'
            >
              {t('common.cancel')}
            </button>
            <div className='flex flex-col-reverse gap-2 sm:flex-row sm:items-center'>
              <button
                type='button'
                disabled={pending}
                onClick={() => void handleConfirmAutoSwap(false)}
                className='btn btn-sm btn-secondary w-full sm:w-auto'
              >
                {t('tabletop.confirm_keep_stable')}
              </button>
              <button
                type='button'
                disabled={pending}
                onClick={() => void handleConfirmAutoSwap(true)}
                className='btn btn-sm btn-primary w-full gap-1.5 tabular-nums sm:w-auto'
              >
                {(pending) ? <Spinner className='size-3.5'/> : <Coins aria-hidden className='size-3.5 shrink-0'/>}
                <span>{t('tabletop.confirm_use_elevenlabs', {credits: formatNumber(creditCost)})}</span>
              </button>
            </div>
          </div>
        </div>
      </Modal>
    );
  }

  const modalTitle = (generateOnly)
    ? t('music.generate_ai')
    : t(
      (kind === 'music')
        ? 'tabletop.generate_music_btn'
        : ((kind === 'ambience') ? 'tabletop.generate_ambience_btn' : 'tabletop.generate_sfx_btn'),
    );
  const promptPlaceholder = (kind === 'music')
    ? t('tabletop.prompt_placeholder_music')
    : ((kind === 'ambience') ? t('tabletop.prompt_placeholder_ambience') : t('tabletop.prompt_placeholder'));
  const namePlaceholder = (kind === 'music')
    ? 'Tavern Lute Theme'
    : ((kind === 'ambience') ? 'Rainy Tavern Night' : 'Natural 20 Fanfare');

  return (
    <Modal labelledBy={titleId} anchor='top' onClose={() => !pending && onClose()} className='max-w-md'>
      <form onSubmit={(e) => void handleSubmit(e)} className='space-y-3.5 p-5'>
        <h2 id={titleId} className='truncate pr-8 text-lg font-semibold text-white'>{modalTitle}</h2>

        <div className='space-y-3'>
          {/* Primary Action #1: Sound Type (ordered to match mixer flow: Music -> Ambience -> SFX) */}
          <div>
            <span className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.kind')}</span>
            <div role='radiogroup' aria-label={t('tabletop.kind')} className='grid grid-cols-3 gap-1 rounded-lg border border-line bg-deep p-1'>
              {([
                {value: 'music' as const, Icon: Music, label: t('tabletop.kind_music')},
                {value: 'ambience' as const, Icon: Waves, label: t('tabletop.kind_ambience')},
                {value: 'sfx' as const, Icon: Flame, label: t('tabletop.kind_sfx')},
              ]).map(({ value, Icon, label }) => (
                <button
                  key={value}
                  type='button'
                  role='radio'
                  aria-checked={kind === value}
                  onClick={() => handleKindChange(value)}
                  className={cn(
                    'inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium transition-colors',
                    (kind === value) ? 'bg-surface-3 text-white' : 'text-muted hover:text-fg',
                  )}
                >
                  <Icon aria-hidden className='size-3.5 shrink-0'/>
                  <span className='truncate'>{label}</span>
                </button>
              ))}
            </div>
          </div>

          {(!generateOnly) ? (
            <div className={cn('grid gap-1 rounded-lg border border-line bg-deep p-1', (sfxGeneratorAvailable) ? 'grid-cols-3' : 'grid-cols-2')}>
              <button
                type='button'
                onClick={() => setSourceMode('file')}
                className={cn(
                  'inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-colors',
                  (sourceMode === 'file') ? 'bg-surface-3 text-white' : 'text-muted hover:text-fg',
                )}
              >
                <Upload aria-hidden className='size-3.5'/>
                <span>{t('tabletop.upload_file')}</span>
              </button>
              <button
                type='button'
                onClick={() => setSourceMode('url')}
                className={cn(
                  'inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-colors',
                  (sourceMode === 'url') ? 'bg-surface-3 text-white' : 'text-muted hover:text-fg',
                )}
              >
                <span>{t('tabletop.sound_url')}</span>
              </button>
              {(sfxGeneratorAvailable) ? (
                <button
                  type='button'
                  onClick={() => setSourceMode('generate')}
                  className={cn(
                    'inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-colors',
                    (sourceMode === 'generate') ? 'bg-surface-3 text-brand-text' : 'text-muted hover:text-fg',
                  )}
                >
                  <Wand2 aria-hidden className='size-3.5'/>
                  <span>{t('tabletop.generate_ai')}</span>
                </button>
              ) : null}
            </div>
          ) : null}

          {(isGenerating) ? (
            <div className='space-y-3 rounded-xl border border-line bg-board-well p-3'>
              {(elevenlabsAvailable) ? (
                <div>
                  <div className='mb-1 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-xs'>
                    <span className='font-medium text-muted'>{t('tabletop.generator')}</span>
                    <Link
                      to={Routes.DASHBOARD_PREMIUM}
                      onClick={onClose}
                      className='inline-flex items-center gap-1 text-muted tabular-nums transition-colors hover:text-brand-text'
                    >
                      <Coins aria-hidden className='size-3 shrink-0 text-brand-text'/>
                      <span className={cn(target === 'user' && 'text-fg')}>
                        {t('tabletop.credits_you_count', {credits: userCreditsText})}
                      </span>
                      {(guildId) ? (
                        <>
                          <span aria-hidden className='text-subtle'>·</span>
                          <span className={cn(target === 'guild' && 'text-fg')}>
                            {t('tabletop.credits_server_count', {credits: serverCreditsText})}
                          </span>
                        </>
                      ) : null}
                    </Link>
                  </div>
                  {(stableAudioAvailable) ? (
                    <div className='grid grid-cols-2 gap-1 rounded-lg border border-line bg-deep p-1'>
                      <button
                        type='button'
                        onClick={() => setPlatformOverride('stable_audio')}
                        className={cn(
                          'inline-flex items-center justify-center rounded-md px-2 py-1.5 text-xs font-medium transition-colors',
                          (effectivePlatform === 'stable_audio') ? 'bg-surface-3 text-white' : 'text-muted hover:text-fg',
                        )}
                      >
                        <span className='truncate'>{t('tabletop.generator_stable')}</span>
                      </button>
                      <button
                        type='button'
                        onClick={() => setPlatformOverride('elevenlabs')}
                        className={cn(
                          'inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium tabular-nums transition-colors',
                          (effectivePlatform === 'elevenlabs') ? 'bg-surface-3 text-brand-text' : 'text-muted hover:text-fg',
                        )}
                      >
                        <Coins aria-hidden className='size-3.5 shrink-0'/>
                        <span className='truncate'>{t('tabletop.generator_elevenlabs_cost', {credits: formatNumber(creditCost)})}</span>
                      </button>
                    </div>
                  ) : null}
                </div>
              ) : null}

              <div>
                <label htmlFor={promptId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.prompt')}</label>
                <textarea
                  id={promptId}
                  data-autofocus
                  required
                  rows={2}
                  maxLength={300}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={promptPlaceholder}
                  className='w-full resize-none rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
                />
                {(blockedByCredits) ? (
                  <p className='mt-2 flex items-start gap-2 rounded-lg border border-[#f0b232]/30 bg-[#f0b232]/10 px-2.5 py-2 text-xs text-fg tabular-nums'>
                    <Coins aria-hidden className='mt-px size-3.5 shrink-0 text-[#f0b232]'/>
                    <span>
                      {t('tabletop.generate_elevenlabs_needs_credits', {credits: formatNumber(creditCost)})}{' '}
                      <Link to={Routes.DASHBOARD_PREMIUM} onClick={onClose} className='font-medium text-brand-text hover:underline'>
                        {t('tabletop.get_credits')}
                      </Link>
                    </span>
                  </p>
                ) : (
                  <p className='mt-1.5 truncate text-xs text-subtle tabular-nums'>
                    {generateHintText}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={durationId} className='mb-1 flex justify-between text-xs font-medium text-muted'>
                  <span>{t('tabletop.duration_seconds')}</span>
                  <span className='font-mono text-fg tabular-nums'>{clampedDuration}s</span>
                </label>
                <input
                  id={durationId}
                  type='range'
                  min={minDuration}
                  max={maxDuration}
                  step={1}
                  value={clampedDuration}
                  onChange={(e) => {
                    setDurationTouched(true);
                    setDuration(Number(e.target.value));
                  }}
                  className='h-1.5 w-full cursor-pointer accent-brand-text'
                />
              </div>

              {(kind === 'music') ? (
                <label className={cn('flex items-center gap-2 text-xs', (effectivePlatform === 'elevenlabs') ? 'text-fg' : 'cursor-not-allowed text-muted opacity-55')}>
                  <input
                    type='checkbox'
                    disabled={effectivePlatform !== 'elevenlabs'}
                    checked={effectivePlatform === 'elevenlabs' && instrumental}
                    onChange={(e) => setInstrumental(e.target.checked)}
                    className='rounded border-line-strong bg-deep accent-brand-text disabled:cursor-not-allowed'
                  />
                  <span>{t('tabletop.instrumental_only')}</span>
                </label>
              ) : null}
            </div>
          ) : (sourceMode === 'file') ? (
            <div>
              <label htmlFor={fileId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.audio_file')}</label>
              <label
                htmlFor={fileId}
                className='flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-line-strong bg-board-well px-3 py-3 text-xs transition-colors hover:border-brand/55'
              >
                <span className='flex min-w-0 items-center gap-2 text-fg'>
                  <Upload aria-hidden className='size-4 shrink-0 text-brand-text'/>
                  <span className='truncate'>{(file) ? file.name : t('tabletop.audio_file')}</span>
                </span>
                {(file) ? (
                  <span className='shrink-0 font-mono text-xs text-muted tabular-nums'>
                    {Math.max(1, Math.round(file.size / 1024))} KB
                  </span>
                ) : null}
              </label>
              <input
                id={fileId}
                type='file'
                accept='audio/*,.ogg,.opus,.mp3,.wav,.flac,.m4a,.webm'
                onChange={(e) => {
                  const chosen = e.target.files?.[0] ?? null;
                  setFile(chosen);
                  if (chosen && !name.trim()) {
                    setName(chosen.name.replace(/\.[^/.]+$/, '').slice(0, 64));
                  }
                }}
                className='sr-only'
              />
              <p className='mt-1.5 text-xs text-subtle'>{t('tabletop.upload_hint')}</p>
            </div>
          ) : (
            <div>
              <label htmlFor={urlId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.sound_url')}</label>
              <input
                id={urlId}
                type='url'
                required
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder='https://cdn.nsb.gg/...'
                className='w-full rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
              />
              <p className='mt-1.5 text-xs text-subtle'>{t('tabletop.sound_url_hint')}</p>
            </div>
          )}

          {/* Compact Library & Mixer Settings */}
          <div className='grid grid-cols-[3.25rem_1fr] gap-2 sm:grid-cols-[3.25rem_1fr_10.75rem]'>
            <div>
              <label htmlFor={emojiId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.emoji')}</label>
              <input
                id={emojiId}
                type='text'
                maxLength={16}
                value={emoji}
                onChange={(e) => {
                  setEmojiTouched(true);
                  setEmoji(e.target.value);
                }}
                className='h-9 w-full rounded-lg border border-line bg-deep px-2 text-center text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
              />
            </div>
            <div>
              <label htmlFor={nameId} className='mb-1 block text-xs font-medium text-muted'>
                {t((isGenerating) ? 'tabletop.sound_name_optional' : 'tabletop.sound_name')}
              </label>
              <input
                id={nameId}
                data-autofocus={!isGenerating}
                type='text'
                required={!isGenerating}
                maxLength={64}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={namePlaceholder}
                className='h-9 w-full rounded-lg border border-line bg-deep px-3 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
              />
            </div>
            <div className='col-span-2 sm:col-span-1'>
              <label htmlFor={targetId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.save_to')}</label>
              <select
                id={targetId}
                value={target}
                onChange={(e) => setTarget(e.target.value as 'guild' | 'user')}
                className='h-9 w-full truncate rounded-lg border border-line bg-deep px-2.5 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
              >
                <option value='user'>
                  {slotCounts ? `${t('tabletop.scope_user')} (${slotCounts.userUsed}/${slotCounts.userMax})` : t('tabletop.scope_user')}
                </option>
                <option value='guild'>
                  {slotCounts ? `${t('tabletop.scope_guild')} (${slotCounts.guildUsed}/${slotCounts.guildMax})` : t('tabletop.scope_guild')}
                </option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor={volumeId} className='mb-1 flex justify-between text-xs font-medium text-muted'>
              <span>{t('tabletop.default_volume')}</span>
              <span className='font-mono text-fg tabular-nums'>{volume}%</span>
            </label>
            <input
              id={volumeId}
              type='range'
              min={0}
              max={150}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className='h-1.5 w-full cursor-pointer accent-brand-text'
            />
          </div>

          {(kind === 'sfx') ? (
            <div className='grid grid-cols-1 gap-2 sm:grid-cols-2 sm:items-end'>
              <div>
                <label htmlFor={overlapId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.overlap')}</label>
                <select
                  id={overlapId}
                  value={overlap}
                  onChange={(e) => setOverlap(e.target.value as AudioAssetOverlap)}
                  className='w-full rounded-lg border border-line bg-deep px-2.5 py-1.5 text-xs text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
                >
                  <option value='polyphonic'>{t('tabletop.overlap_polyphonic')}</option>
                  <option value='retrigger'>{t('tabletop.overlap_retrigger')}</option>
                  <option value='exclusive'>{t('tabletop.overlap_exclusive')}</option>
                </select>
              </div>
              <label className='flex items-center gap-2 pb-1.5 text-xs text-fg'>
                <input
                  type='checkbox'
                  checked={duck}
                  onChange={(e) => setDuck(e.target.checked)}
                  className='rounded border-line-strong bg-deep accent-brand-text'
                />
                <span>{t('tabletop.duck_music')}</span>
              </label>
            </div>
          ) : null}

          {(queueOption && isGenerating) ? (
            <label className='flex items-center gap-2 text-xs text-fg'>
              <input
                type='checkbox'
                checked={queueAfter}
                onChange={(e) => setQueueAfter(e.target.checked)}
                className='rounded border-line-strong bg-deep accent-brand-text'
              />
              <span>{t('music.generate_queue_after')}</span>
            </label>
          ) : null}
        </div>

        {(error) ? <p role='alert' className='text-xs text-danger-text'>{error}</p> : null}
        <div className='flex justify-end gap-2 pt-1'>
          <button type='button' disabled={pending} onClick={onClose} className='btn btn-sm btn-secondary'>{t('common.cancel')}</button>
          <button type='submit' disabled={pending || !canSubmit} className='btn btn-sm btn-primary min-w-[6.5rem]'>
            {(pending) ? <Spinner className='size-3.5'/> : (isGenerating) ? <Wand2 aria-hidden className='size-3.5'/> : null}
            <span>{(pending && isGenerating) ? t('tabletop.generating_sound') : t((isGenerating) ? 'tabletop.generate_ai' : 'common.save')}</span>
          </button>
        </div>
      </form>
    </Modal>
  );
}

function EditAudioAssetModal({
  asset,
  pending,
  onClose,
  onSubmit,
}: {
  asset: AudioAsset,
  pending: boolean,
  onClose: () => void,
  onSubmit: (body: PatchAudioAssetBody) => Promise<void>,
}) {
  const { t } = useI18n();
  const titleId = useId();
  const nameId = useId();
  const emojiId = useId();
  const volumeId = useId();
  const overlapId = useId();
  const [ name, setName ] = useState(asset.name);
  const [ emoji, setEmoji ] = useState(asset.emoji ?? '');
  const [ volume, setVolume ] = useState(asset.default_volume);
  const [ overlap, setOverlap ] = useState<AudioAssetOverlap>(asset.overlap ?? 'polyphonic');
  const [ duck, setDuck ] = useState(Boolean(asset.duck));
  const [ error, setError ] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || pending) {
      return;
    }
    setError(null);
    try {
      await onSubmit({
        name: name.trim(),
        emoji: emoji.trim() || null,
        default_volume: volume,
        overlap,
        duck,
      });
    } catch (err) {
      setError(errorMessage(err, t('tabletop.error')));
    }
  };

  return (
    <Modal labelledBy={titleId} anchor='top' onClose={() => !pending && onClose()} className='max-w-md'>
      <form onSubmit={(e) => void handleSubmit(e)} className='space-y-4 p-5'>
        <h2 id={titleId} className='pr-8 text-lg font-semibold text-white'>{t('tabletop.edit_sound')}</h2>
        <div className='space-y-3'>
          <div>
            <label htmlFor={nameId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.sound_name')}</label>
            <input
              id={nameId}
              data-autofocus
              type='text'
              required
              maxLength={64}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className='w-full rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
            />
          </div>
          <div className='grid grid-cols-3 gap-2'>
            <div>
              <label htmlFor={emojiId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.emoji')}</label>
              <input
                id={emojiId}
                type='text'
                maxLength={16}
                value={emoji}
                onChange={(e) => setEmoji(e.target.value)}
                className='w-full rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
              />
            </div>
            <div className='col-span-2'>
              <label htmlFor={volumeId} className='mb-1 flex justify-between text-xs font-medium text-muted'>
                <span>{t('tabletop.default_volume')}</span>
                <span className='font-mono tabular-nums'>{volume}%</span>
              </label>
              <input
                id={volumeId}
                type='range'
                min={0}
                max={150}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className='mt-2 w-full accent-brand-text'
              />
            </div>
          </div>
          {(asset.kind === 'sfx') ? (
            <div className='grid grid-cols-2 gap-2'>
              <div>
                <label htmlFor={overlapId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.overlap')}</label>
                <select
                  id={overlapId}
                  value={overlap}
                  onChange={(e) => setOverlap(e.target.value as AudioAssetOverlap)}
                  className='w-full rounded-lg border border-line bg-deep px-3 py-1.5 text-xs text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
                >
                  <option value='polyphonic'>{t('tabletop.overlap_polyphonic')}</option>
                  <option value='retrigger'>{t('tabletop.overlap_retrigger')}</option>
                  <option value='exclusive'>{t('tabletop.overlap_exclusive')}</option>
                </select>
              </div>
              <label className='flex items-end gap-2 pb-1.5 text-xs text-fg'>
                <input
                  type='checkbox'
                  checked={duck}
                  onChange={(e) => setDuck(e.target.checked)}
                  className='rounded border-line-strong bg-deep accent-brand-text'
                />
                <span>{t('tabletop.duck_music')}</span>
              </label>
            </div>
          ) : null}
        </div>
        {(error) ? <p role='alert' className='text-xs text-danger-text'>{error}</p> : null}
        <div className='flex justify-end gap-2 pt-1'>
          <button type='button' disabled={pending} onClick={onClose} className='btn btn-sm btn-secondary'>{t('common.cancel')}</button>
          <button type='submit' disabled={pending || !name.trim()} className='btn btn-sm btn-primary'>
            {(pending) ? <Spinner className='size-3.5'/> : null}
            <span>{t('common.save')}</span>
          </button>
        </div>
      </form>
    </Modal>
  );
}
