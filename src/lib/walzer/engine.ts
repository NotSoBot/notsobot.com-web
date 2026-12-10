// Lazy-loaded adaptive Walzer AudioWorklet backend for the Tabletop Mixer local preview.
// Uses transferable ArrayBuffer WASM bytes + pure-JS FLAC decoding so Chromium/Discord Activity
// WebViews never drop WebAssembly.Module clones or overshoot [-1, 1] sample bounds on decodeAudioData.

import { compileProgram, type CompileResult, type Program, type ScoreV2 } from 'walzerjs';

import { decodeFlac, isFlac, type WalzerSampleData } from './flac';
import { resolveWalzerAssetUrl, type WalzerTrackId } from './ids';
import { arcaneSanctumSong } from './songs/arcaneSanctum';
import { realmTableSong } from './songs/realmTable';
import { tavernHearthSong } from './songs/tavernHearth';
import { tideClashSong } from './songs/tideClash';
import { velvetLoungeSong } from './songs/velvetLounge';

export type { WalzerSampleData, WalzerTrackId };

export interface WalzerDeck {
  readonly track: WalzerTrackId,
  setIntensity: (value: number) => void,
  setVolume: (percent: number) => void,
  stop: (fadeSec: number) => void,
}

const MAX_ASSET_FRAMES = 1_440_000;
const INIT_TIMEOUT_MS = 12_000;
const WORKLET_ADD_TIMEOUT_MS = 2_000;
const WALZER_PREVIEW_TRIM = 0.86;

interface WalzerWasmExports {
  memory: WebAssembly.Memory,
  music_alloc(len: number): number,
  music_free(ptr: number, len: number): void,
  music_new(): number,
  music_sample(
    handle: number,
    idPtr: number,
    idLen: number,
    sampleRate: number,
    leftPtr: number,
    rightPtr: number,
    frames: number,
  ): number,
  music_load(handle: number, jsonPtr: number, jsonLen: number, sampleRate: number): number,
  music_error_ptr(handle: number): number,
  music_error_len(handle: number): number,
  music_intensity(handle: number, value: number): void,
  music_render(handle: number, frames: number): number,
  music_destroy(handle: number): void,
}

const SONG_FACTORIES: Record<WalzerTrackId, () => Program> = {
  realm_table: realmTableSong,
  tavern_hearth: tavernHearthSong,
  velvet_lounge: velvetLoungeSong,
  tide_clash: tideClashSong,
  arcane_sanctum: arcaneSanctumSong,
};

const compiledCache = new Map<WalzerTrackId, CompileResult>();
const wasmCache = new Map<string, Promise<ArrayBuffer>>();
const sampleCache = new Map<string, Promise<WalzerSampleData>>();
const registeredWorklets = new WeakMap<AudioContext, Set<string>>();

export function compileWalzerTrack(track: WalzerTrackId): CompileResult {
  let hit = compiledCache.get(track);
  if (!hit) {
    hit = compileProgram(SONG_FACTORIES[track]());
    compiledCache.set(track, hit);
  }
  return hit;
}

function clampIntensity(value: number): number {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0.25;
}

function volumeToGain(percent: number): number {
  const clamped = Number.isFinite(percent) ? Math.max(0, Math.min(150, percent)) : 80;
  return (clamped / 100) * WALZER_PREVIEW_TRIM;
}

function sanitizeChannel(ch: Float32Array): Float32Array {
  const len = Math.min(ch.length, MAX_ASSET_FRAMES);
  const out = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    const v = ch[i]!;
    out[i] = Number.isFinite(v) ? (v < -1 ? -1 : v > 1 ? 1 : v) : 0;
  }
  return out;
}

function fetchWasmBytes(url: string): Promise<ArrayBuffer> {
  let hit = wasmCache.get(url);
  if (!hit) {
    hit = fetch(url)
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`WASM fetch failed (${res.status})`);
        }
        const buf = await res.arrayBuffer();
        if (buf.byteLength === 0) {
          throw new Error('Empty WASM binary');
        }
        return buf;
      })
      .catch((err) => {
        wasmCache.delete(url);
        throw err;
      });
    wasmCache.set(url, hit);
  }
  return hit;
}

function fetchAndDecodeSample(ctx: AudioContext, url: string): Promise<WalzerSampleData> {
  let hit = sampleCache.get(url);
  if (!hit) {
    hit = (async () => {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Sample fetch failed (${res.status})`);
      }
      const raw = await res.arrayBuffer();
      if (isFlac(raw)) {
        const pcm = decodeFlac(raw);
        return {
          sampleRate: pcm.sampleRate,
          data: sanitizeChannel(pcm.data),
          ...(pcm.right ? { right: sanitizeChannel(pcm.right) } : {}),
        };
      }
      const buf = await ctx.decodeAudioData(raw);
      return {
        sampleRate: buf.sampleRate,
        data: sanitizeChannel(buf.getChannelData(0)),
        ...(buf.numberOfChannels > 1 ? { right: sanitizeChannel(buf.getChannelData(1)) } : {}),
      };
    })().catch((err) => {
      sampleCache.delete(url);
      throw err;
    });
    sampleCache.set(url, hit);
  }
  return hit;
}

async function ensureWorkletModule(ctx: AudioContext, workletUrl: string): Promise<void> {
  let urls = registeredWorklets.get(ctx);
  if (!urls) {
    urls = new Set();
    registeredWorklets.set(ctx, urls);
  }
  if (urls.has(workletUrl)) {
    return;
  }
  await Promise.race([
    ctx.audioWorklet.addModule(workletUrl),
    new Promise<never>((_, reject) => {
      window.setTimeout(() => reject(new Error('AudioWorklet addModule timeout')), WORKLET_ADD_TIMEOUT_MS);
    }),
  ]);
  urls.add(workletUrl);
}

async function startMainThreadWalzerDeck(
  ctx: AudioContext,
  out: AudioNode,
  track: WalzerTrackId,
  wasmRaw: ArrayBuffer,
  preparedScore: ScoreV2,
  samples: Record<string, WalzerSampleData>,
  opts: { intensity: number, volume?: number, fadeInSec?: number, signal?: AbortSignal },
): Promise<WalzerDeck | null> {
  const { instance } = (await WebAssembly.instantiate(
    new Uint8Array(wasmRaw.slice(0)),
    {},
  )) as unknown as WebAssembly.WebAssemblyInstantiatedSource;
  if (opts.signal?.aborted || (ctx.state as string) === 'closed') {
    return null;
  }
  const e = instance.exports as unknown as WalzerWasmExports;
  const handle = e.music_new();
  const encoder = new TextEncoder();

  const pass = (parts: Array<Uint8Array | null>, call: (...ptrs: Array<number>) => number): number => {
    const ptrs = parts.map((bytes) => {
      if (!bytes) return 0;
      const ptr = e.music_alloc(bytes.length);
      new Uint8Array(e.memory.buffer, ptr, bytes.length).set(bytes);
      return ptr;
    });
    const res = call(...ptrs);
    for (let i = 0; i < parts.length; i++) {
      const bytes = parts[i];
      if (bytes) e.music_free(ptrs[i]!, bytes.length);
    }
    return res;
  };

  const rawBytes = (ch?: Float32Array): Uint8Array | null =>
    ch ? new Uint8Array(ch.buffer, ch.byteOffset, ch.byteLength) : null;

  let rc = 0;
  for (const [id, sample] of Object.entries(samples)) {
    const nameBytes = encoder.encode(id);
    rc ||= pass(
      [nameBytes, rawBytes(sample.data), rawBytes(sample.right)],
      (idPtr, lPtr, rPtr) =>
        e.music_sample(handle, idPtr, nameBytes.length, sample.sampleRate, lPtr, rPtr, sample.data.length),
    );
    if (rc !== 0) break;
  }
  if (rc === 0) {
    const jsonBytes = encoder.encode(JSON.stringify(preparedScore));
    rc = pass([jsonBytes], (ptr) => e.music_load(handle, ptr, jsonBytes.length, ctx.sampleRate || 48000));
  }
  if (rc !== 0) {
    e.music_destroy(handle);
    return null;
  }

  let currentIntensity = clampIntensity(opts.intensity);
  e.music_intensity(handle, currentIntensity);

  const deckGain = ctx.createGain();
  const fadeIn = Math.max(0.05, opts.fadeInSec ?? 0.35);
  const targetGain = volumeToGain(opts.volume ?? 80);
  deckGain.gain.setValueAtTime(0.0001, ctx.currentTime);
  deckGain.connect(out);
  deckGain.gain.setTargetAtTime(targetGain, ctx.currentTime, fadeIn / 3);

  const proc = (typeof ctx.createScriptProcessor === 'function')
    ? ctx.createScriptProcessor(2048, 0, 2)
    : null;
  let stopped = false;
  let view: Float32Array | null = null;
  if (proc) {
    proc.onaudioprocess = (ev) => {
      const outL = ev.outputBuffer.getChannelData(0);
      const outR = ev.outputBuffer.getChannelData(1);
      if (stopped) {
        outL.fill(0);
        outR.fill(0);
        return;
      }
      const frames = outL.length;
      const ptr = e.music_render(handle, frames);
      if (!ptr) {
        outL.fill(0);
        outR.fill(0);
        return;
      }
      if (!view || view.buffer !== e.memory.buffer || view.byteOffset !== ptr || view.length < frames * 2) {
        view = new Float32Array(e.memory.buffer, ptr, Math.max(frames, 4096) * 2);
      }
      for (let i = 0; i < frames; i++) {
        outL[i] = view[i * 2]!;
        outR[i] = view[i * 2 + 1]!;
      }
    };
    proc.connect(deckGain);
  }

  return {
    track,
    setIntensity(value: number): void {
      if (stopped) return;
      const next = clampIntensity(value);
      if (Math.abs(next - currentIntensity) < 0.005) return;
      currentIntensity = next;
      try { e.music_intensity(handle, next); } catch { /* ignore */ }
    },
    setVolume(percent: number): void {
      if (stopped || (ctx.state as string) === 'closed') return;
      deckGain.gain.setTargetAtTime(volumeToGain(percent), ctx.currentTime, 0.04);
    },
    stop(fadeSec: number): void {
      if (stopped) return;
      stopped = true;
      const disposeNow = () => {
        try { proc?.disconnect(); } catch { /* ignore */ }
        try { deckGain.disconnect(); } catch { /* ignore */ }
        try { e.music_destroy(handle); } catch { /* ignore */ }
      };
      if ((ctx.state as string) === 'closed' || fadeSec <= 0.01) {
        disposeNow();
        return;
      }
      deckGain.gain.setTargetAtTime(0, ctx.currentTime, fadeSec / 3.5);
      window.setTimeout(disposeNow, Math.ceil((fadeSec + 0.12) * 1000));
    },
  };
}

function ringTime(score: ScoreV2, cap = 4): number {
  const reverb = new Set<number>();
  const delay = new Set<number>();
  for (const e of score.events) {
    const orbit = e.orbit ?? 0;
    if (typeof e.p?.room === 'number' && e.p.room > 0) reverb.add(orbit);
    if (typeof e.p?.delay === 'number' && e.p.delay > 0) delay.add(orbit);
  }
  let seconds = 0;
  score.orbits.forEach((orbit, i) => {
    for (const state of [orbit, ...(orbit.changes ?? [])]) {
      if (reverb.has(i)) {
        seconds = Math.max(
          seconds,
          orbit.roomtype === 'algorithmic'
            ? (state.roomsize ?? 2)
            : Math.max(
                1.25 * (state.roomsize ?? orbit.roomsize ?? 1.8),
                (state.roomfade ?? orbit.roomfade ?? 0.1) + 0.05,
              ),
        );
      }
      if (delay.has(i)) {
        const time = state.delaytime ?? orbit.delaytime ?? 0.25;
        const feedback = state.delayfeedback ?? orbit.delayfeedback ?? 0.5;
        seconds = Math.max(
          seconds,
          time * (1 + Math.log(0.01) / Math.log(Math.min(0.95, Math.max(0.01, feedback)))),
        );
      }
    }
  });
  return Math.min(cap, seconds);
}

function laneLevels(score: ScoreV2): Array<{ name: string; level: number }> {
  return score.tracks.map((t, i) => {
    const first = score.events.find((e) => e.track === i);
    const gain = typeof first?.p?.gain === 'number' ? first.p.gain : 0.8;
    const post = typeof first?.p?.postgain === 'number' ? first.p.postgain : 1;
    return { name: t.name, level: gain * post * (t.gain ?? 1) };
  });
}

export async function startWalzerDeck(
  ctx: AudioContext,
  out: AudioNode,
  track: WalzerTrackId,
  opts: {
    resolveAssetUrl?: (subpath: string) => string,
    intensity: number,
    volume?: number,
    fadeInSec?: number,
    signal?: AbortSignal,
  },
): Promise<WalzerDeck | null> {
  if ((ctx.state as string) === 'closed') {
    return null;
  }

  let node: AudioWorkletNode | null = null;
  let deckGain: GainNode | null = null;
  const resolveUrl = opts.resolveAssetUrl ?? resolveWalzerAssetUrl;

  try {
    const compiled = compileWalzerTrack(track);
    if (compiled.warnings.length > 0) {
      return null;
    }

    const workletUrl = resolveUrl('engine/worklet.js');
    const wasmUrl = resolveUrl('engine/music-engine.wasm');
    const sourceEntries = Object.entries(compiled.sources);

    const samples: Record<string, WalzerSampleData> = {};
    const assets = { ...(compiled.score.assets ?? {}) };

    const canTryWorklet = typeof AudioWorkletNode !== 'undefined' && Boolean(ctx.audioWorklet);
    let workletReady = false;

    const [wasmRaw] = await Promise.all([
      fetchWasmBytes(wasmUrl),
      ...(canTryWorklet
        ? [ensureWorkletModule(ctx, workletUrl).then(() => { workletReady = true; }).catch(() => { workletReady = false; })]
        : []),
      ...sourceEntries.map(async ([id, src]) => {
        if (!src.bundled || !src.url) {
          throw new Error(`Non-bundled sample: ${id}`);
        }
        const url = resolveUrl(src.url);
        const pcm = await fetchAndDecodeSample(ctx, url);
        samples[id] = pcm;
        assets[id] = {
          ...(assets[id] ?? {}),
          sampleRate: pcm.sampleRate,
          frames: pcm.data.length,
          channels: pcm.right ? 2 : 1,
        };
      }),
    ]);

    if (opts.signal?.aborted || (ctx.state as string) === 'closed') {
      return null;
    }

    const events = compiled.score.events.slice();
    for (const d of compiled.deferred ?? []) {
      const event = events[d.event];
      const pcm = samples[d.asset];
      if (!event || !pcm) continue;
      const sec = pcm.data.length / pcm.sampleRate;
      const copy = { ...event, p: { ...(event.p ?? {}) } };
      if (d.speed !== undefined) copy.p.speed = d.speed * sec;
      if (d.loop && 'sample' in copy.src) {
        copy.src = { ...copy.src, loop: [d.loop[0] * sec, d.loop[1] * sec] };
      }
      events[d.event] = copy;
    }

    const preparedScore: ScoreV2 = { ...compiled.score, assets, events };

    if (!workletReady) {
      return await startMainThreadWalzerDeck(ctx, out, track, wasmRaw, preparedScore, samples, opts);
    }

    node = new AudioWorkletNode(ctx, 'music-engine', {
      numberOfInputs: 0,
      numberOfOutputs: 1,
      outputChannelCount: [2],
    });
    deckGain = ctx.createGain();
    const fadeIn = Math.max(0.05, opts.fadeInSec ?? 0.35);
    const targetGain = volumeToGain(opts.volume ?? 80);
    deckGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    node.connect(deckGain);
    deckGain.connect(out);

    const activeNode = node;
    const ready = new Promise<void>((resolve, reject) => {
      const timer = window.setTimeout(() => reject(new Error('Walzer init timeout')), INIT_TIMEOUT_MS);
      activeNode.port.onmessageerror = () => {
        window.clearTimeout(timer);
        reject(new Error('Worklet messageerror'));
      };
      activeNode.port.onmessage = ({ data }) => {
        if (data?.type === 'ready') {
          window.clearTimeout(timer);
          resolve();
        } else if (data?.type === 'error') {
          window.clearTimeout(timer);
          reject(new Error(String(data.message || 'Worklet load error')));
        }
      };
    });

    const wasmBytes = wasmRaw.slice(0);
    const programBytes = new TextEncoder().encode(JSON.stringify(preparedScore));
    const loop = preparedScore.loop !== false;
    const tail = loop ? 0 : (preparedScore.tail ?? 0);
    const ring = Math.max(tail, ringTime(preparedScore, 4) + 0.25);

    node.port.postMessage(
      {
        type: 'load',
        wasmBytes,
        program: programBytes.buffer,
        samples,
        seconds: preparedScore.seconds + tail,
        tail,
        ring,
        bar: 1 / preparedScore.cps,
        lanes: laneLevels(preparedScore),
      },
      [wasmBytes, programBytes.buffer],
    );

    await ready;
    if (opts.signal?.aborted || (ctx.state as string) === 'closed') {
      try { node.port.postMessage({ type: 'dispose' }); } catch { /* ignore */ }
      try { node.disconnect(); } catch { /* ignore */ }
      try { deckGain.disconnect(); } catch { /* ignore */ }
      return null;
    }

    let currentIntensity = clampIntensity(opts.intensity);
    node.port.postMessage({ type: 'intensity', value: currentIntensity });
    node.port.postMessage({ type: 'play' });
    deckGain.gain.setTargetAtTime(targetGain, ctx.currentTime, fadeIn / 3);

    let stopped = false;
    const liveNode = node;
    const liveGain = deckGain;

    return {
      track,
      setIntensity(value: number): void {
        if (stopped) return;
        const next = clampIntensity(value);
        if (Math.abs(next - currentIntensity) < 0.005) return;
        currentIntensity = next;
        try {
          liveNode.port.postMessage({ type: 'intensity', value: next });
        } catch {
          /* ignore */
        }
      },
      setVolume(percent: number): void {
        if (stopped || (ctx.state as string) === 'closed') return;
        liveGain.gain.setTargetAtTime(volumeToGain(percent), ctx.currentTime, 0.04);
      },
      stop(fadeSec: number): void {
        if (stopped) return;
        stopped = true;
        const disposeNow = () => {
          try { liveNode.port.postMessage({ type: 'dispose' }); } catch { /* ignore */ }
          try { liveNode.disconnect(); } catch { /* ignore */ }
          try { liveGain.disconnect(); } catch { /* ignore */ }
        };
        if ((ctx.state as string) === 'closed' || fadeSec <= 0.01) {
          disposeNow();
          return;
        }
        liveGain.gain.setTargetAtTime(0, ctx.currentTime, fadeSec / 3.5);
        window.setTimeout(disposeNow, Math.ceil((fadeSec + 0.12) * 1000));
      },
    };
  } catch {
    if (node) {
      try { node.port.postMessage({ type: 'dispose' }); } catch { /* ignore */ }
      try { node.disconnect(); } catch { /* ignore */ }
    }
    if (deckGain) {
      try { deckGain.disconnect(); } catch { /* ignore */ }
    }
    return null;
  }
}
