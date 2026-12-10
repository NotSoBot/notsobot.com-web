// Runs the native Rust/FunDSP engine on the browser's audio thread.
// Live edits load a replacement engine into the same WebAssembly instance (sharing samples and
// prepared reverb impulses), hand over sample-accurately at the next bar and let the replaced
// engine ring out its sounding notes and effect tails before it is destroyed.
const MAX_RETIRING = 2; // older replaced engines are faded out quickly beyond this
const RING_SECONDS = 4; // effect tail kept after a replaced engine's last voice ends
const RETIRE_FADE = 0.1;
const FORCED_FADE = 0.02;
const PAUSE_FADE = 0.01;
const TAIL_FADE = 0.01; // a tail that arrives after its jump fades in

// Worklets have no TextEncoder.
function utf8(text) {
  const bytes = [];
  for (const char of text) {
    const c = char.codePointAt(0);
    if (c < 0x80) bytes.push(c);
    else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c < 0x10000)
      bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    else
      bytes.push(
        0xf0 | (c >> 18),
        0x80 | ((c >> 12) & 63),
        0x80 | ((c >> 6) & 63),
        0x80 | (c & 63),
      );
  }
  return Uint8Array.from(bytes);
}

class MusicProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.engine = null;
    this.active = null;
    this.pending = null;
    this.retiring = [];
    // Echoes and reverb still ringing at a jump target, rendered by the player's tail worker.
    this.tails = [];
    this.running = false;
    // Playback has begun at least once; a paused engine still accepts live updates and seeks.
    this.started = false;
    // Output gain ramped to 0 before a pause and back to 1 after it.
    this.gate = 1;
    this.gateTarget = 1;
    this.epoch = 0;
    this.tick = 0;
    this.disposed = false;
    this.port.onmessageerror = () => {
      this.port.postMessage({
        type: "error",
        message: "Worklet message deserialization failed.",
      });
    };
    this.port.onmessage = async ({ data }) => {
      try {
        if (data.type === "load") {
          this.running = false;
          this.started = false;
          this.gate = this.gateTarget = 1;
          if (!this.engine) {
            const { instance } = data.wasmBytes
              ? await WebAssembly.instantiate(data.wasmBytes, {})
              : { instance: await WebAssembly.instantiate(data.module, {}) };
            if (this.disposed) return;
            this.engine = instance.exports;
          }
          this.destroyAll();
          this.active = this.create(data, 0);
          this.port.postMessage({ type: "ready" });
        } else if (data.type === "live") {
          this.live(data);
        } else if (data.type === "play") {
          this.started = true;
          this.gateTarget = 1;
          this.running = true;
        } else if (data.type === "pause") {
          this.gateTarget = 0;
        } else if (data.type === "seek") {
          this.seek(data);
        } else if (data.type === "tail") {
          const tail = this.tails.find((t) => t.epoch === data.epoch);
          if (tail && !tail.fade)
            tail.chunks.push({
              start: data.offset,
              end: data.offset + data.data.length / 2,
              data: data.data,
            });
        } else if (data.type === "stop") {
          this.running = false;
        } else if (data.type === "intensity" && this.engine) {
          this.intensity = data.value;
          for (const record of this.records())
            this.engine.music_intensity(record.handle, data.value);
        } else if (data.type === "level" && this.engine) {
          // A fader move: heard at once in every engine, each relative to its written level.
          for (const record of this.records())
            this.trim(record, data.track, data.level);
        } else if (data.type === "dispose") {
          this.disposed = true;
          this.running = false;
          this.destroyAll();
          this.engine = null;
        }
      } catch (error) {
        if (data.type === "live")
          this.port.postMessage({
            type: "live-error",
            version: data.version,
            message: String(error),
          });
        else {
          this.running = false;
          this.port.postMessage({ type: "error", message: String(error) });
        }
      }
    };
  }
  // Play track `name` of `record` at `level` (its lane level), or as written when undefined.
  trim(record, name, level) {
    const index = record.data.lanes?.findIndex((lane) => lane.name === name);
    if (index === undefined || index < 0 || !this.engine.music_track_trim)
      return;
    const written = record.data.lanes[index].level;
    const trim =
      level === undefined || !(written > 0) ? 1 : Math.min(4, level / written);
    if (trim === 1) delete record.trims[name];
    else record.trims[name] = level;
    this.engine.music_track_trim(record.handle, index, trim);
  }
  records() {
    return [this.active, this.pending?.record, ...this.retiring].filter(
      Boolean,
    );
  }
  // Copy each part into engine memory for the duration of one call.
  pass(parts, call) {
    const e = this.engine;
    const ptrs = parts.map((bytes) => {
      if (!bytes) return 0;
      const ptr = e.music_alloc(bytes.length);
      new Uint8Array(e.memory.buffer, ptr, bytes.length).set(bytes);
      return ptr;
    });
    const result = call(...ptrs);
    parts.forEach((bytes, i) => bytes && e.music_free(ptrs[i], bytes.length));
    return result;
  }
  create(data, source) {
    const e = this.engine,
      handle = e.music_new();
    const raw = (channel) =>
      channel &&
      new Uint8Array(channel.buffer, channel.byteOffset, channel.byteLength);
    let result = 0;
    // Recordings arrive as raw floats beside the score's JSON.
    for (const [id, sample] of Object.entries(data.samples ?? {})) {
      // Asset ids are matched against the score's UTF-8 JSON.
      const name = utf8(id);
      result ||= this.pass(
        [name, raw(sample.data), raw(sample.right)],
        (idPtr, left, right) =>
          e.music_sample(
            handle,
            idPtr,
            name.length,
            sample.sampleRate,
            left,
            right,
            sample.data.length,
          ),
      );
    }
    const json = new Uint8Array(data.program);
    result ||= this.pass([json], (ptr) =>
      source
        ? e.music_load_live(handle, source, ptr, json.length, sampleRate)
        : e.music_load(handle, ptr, json.length, sampleRate),
    );
    if (result !== 0) {
      const chars = new Uint8Array(
        e.memory.buffer,
        e.music_error_ptr(handle),
        e.music_error_len(handle),
      );
      const message = String.fromCharCode(...chars);
      e.music_destroy(handle);
      throw new Error(message);
    }
    if (this.intensity !== undefined) e.music_intensity(handle, this.intensity);
    const looping = !!e.music_looping?.(handle);
    const loopSeconds = e.music_loop_seconds?.(handle) ?? data.seconds;
    return {
      handle,
      // Kept so a seek can rebuild this engine without its sounding notes.
      data: {
        program: data.program,
        version: data.version,
        seconds: data.seconds,
        bar: data.bar,
        tail: data.tail,
        ring: data.ring,
        lanes: data.lanes,
      },
      version: data.version ?? 0,
      // A looping Score v2 never ends on its own.
      total: looping ? Infinity : Math.round(data.seconds * sampleRate),
      looping,
      loopSeconds,
      loopFrames: loopSeconds * sampleRate,
      // Passes the engine counts that the listener did not hear (see seek()).
      loopOffset: 0,
      bar: data.bar * sampleRate,
      ring:
        Math.min(data.ring ?? data.tail ?? RING_SECONDS, RING_SECONDS) *
        sampleRate,
      view: null,
      // Fader levels by track name, set live and kept when the engine is rebuilt for a seek.
      trims: {},
      gain: 1,
      fade: 0,
      cut: Infinity,
      idle: 0,
    };
  }
  // The frame on the engine's timeline, which seeks and cuts address. Engines built before
  // Score v2 have no music_frame; their position is the same thing in seconds.
  frame(record) {
    const e = this.engine;
    return e.music_frame
      ? e.music_frame(record.handle)
      : Math.round(e.music_position(record.handle) * sampleRate);
  }
  // Seconds within the current pass and the pass number the listener hears.
  where(record, frame = this.frame(record)) {
    if (!record.looping) return { position: frame / sampleRate, loop: 0 };
    const pass = Math.floor((frame + 0.5) / record.loopFrames);
    return {
      position:
        Math.max(0, frame - Math.round(pass * record.loopFrames)) / sampleRate,
      loop: Math.max(0, pass - record.loopOffset),
    };
  }
  live(data) {
    const active = this.active;
    if (!this.engine || !active || !this.started)
      throw new Error("Live updates need a playing composition.");
    const source = this.pending?.record.handle ?? active.handle;
    const record = this.create(data, source);
    // A newer draft replaces a queued one at the same bar; otherwise wait for the next bar.
    const bar =
      this.pending?.bar ??
      Math.ceil((this.frame(active) + 128) / Math.max(1, active.bar));
    if (this.pending) this.engine.music_destroy(this.pending.record.handle);
    this.pending = {
      record,
      bar,
      boundary: Math.round(bar * active.bar),
      start: Math.round(bar * record.bar),
    };
    record.loopOffset = active.loopOffset;
    const at = this.where(active, this.pending.boundary);
    this.port.postMessage({
      type: "scheduled",
      version: record.version,
      bar,
      // The cycle within the playing loop where the change takes over.
      cycle: Math.round((at.position * sampleRate) / active.bar),
      at: at.position,
      position: this.where(record, this.pending.start).position,
    });
  }
  // Fade a replaced engine out quickly, or drop it at once while nothing is rendering.
  discard(record) {
    if (!this.running) return this.engine.music_destroy(record.handle);
    this.engine.music_cut(record.handle, this.frame(record));
    record.cut = 0;
    record.fade ||= 1 / (FORCED_FADE * sampleRate);
    if (!this.retiring.includes(record)) this.retiring.push(record);
  }
  seek(data) {
    const e = this.engine,
      active = this.active;
    if (!e || !active) return;
    this.epoch = data.epoch;
    // The tail of an earlier jump leaves with the music it belonged to.
    this.tails = this.running ? this.tails : [];
    for (const tail of this.tails) tail.fade ||= 1 / (FORCED_FADE * sampleRate);
    this.tails.push({
      epoch: data.epoch,
      chunks: [],
      index: 0,
      cursor: 0, // frames played since the jump
      level: 1, // drops to 0 while audio is missing, then fades back in
      gain: 1,
      fade: 0,
    });
    const retiring = this.retiring;
    this.retiring = [];
    for (const record of retiring) this.discard(record);
    // A queued replacement takes over here. Otherwise a fresh copy of the sounding engine
    // starts at the target: what sounded before fades out with the old engine, and the
    // new one picks up the notes already sounding at the target.
    let next = this.pending?.record;
    this.pending = null;
    if (!next && (this.started || this.frame(active))) {
      next = this.create(active.data, active.handle);
      for (const [name, level] of Object.entries(active.trims))
        this.trim(next, name, level);
    }
    next ??= active;
    // A loop jumps within the pass the listener is in, but never into the first one: from
    // the second pass on, notes that ring across the wrap are picked up too.
    const heard = this.where(active).loop;
    let frame;
    if (next.looping) {
      const within = Math.max(
        0,
        Math.min(Math.round(data.position * sampleRate), next.loopFrames - 1),
      );
      const pass = Math.max(1, heard + active.loopOffset);
      next.loopOffset = pass - heard;
      frame = Math.round(pass * next.loopFrames) + within;
    } else
      frame = Math.max(
        0,
        Math.min(Math.round(data.position * sampleRate), next.total - 1),
      );
    if (next !== active) this.discard(active);
    e.music_jump(next.handle, frame);
    this.active = next;
    const at = this.where(next, frame);
    this.port.postMessage({
      type: "sought",
      epoch: this.epoch,
      version: next.version,
      position: at.position,
      loop: at.loop,
      timeline: frame / sampleRate,
    });
  }
  mixTail(tail, out, frames) {
    const step = 1 / (TAIL_FADE * sampleRate);
    for (let i = 0; i < frames; i++, tail.cursor++) {
      let chunk = tail.chunks[tail.index];
      while (chunk && tail.cursor >= chunk.end) {
        tail.chunks[tail.index] = null;
        chunk = tail.chunks[++tail.index];
      }
      if (!chunk || tail.cursor < chunk.start) {
        tail.level = 0;
        continue;
      }
      if (tail.level < 1) tail.level = Math.min(1, tail.level + step);
      if (tail.fade) tail.gain = Math.max(0, tail.gain - tail.fade);
      const gain = tail.level * tail.gain,
        at = (tail.cursor - chunk.start) * 2;
      out[0][i] += chunk.data[at] * gain;
      if (out[1]) out[1][i] += chunk.data[at + 1] * gain;
    }
  }
  handOver(frames) {
    const active = this.active,
      next = this.pending;
    const start = this.frame(active);
    if (start + frames <= next.boundary) return;
    this.pending = null;
    // Both engines render this block: the new one is offset so its first event lands exactly
    // on the boundary sample, and the old one starts nothing from that sample on.
    const offset = Math.max(0, next.boundary - start);
    this.engine.music_seek(next.record.handle, next.start - offset, next.start);
    this.engine.music_cut(active.handle, next.boundary);
    active.cut = next.boundary;
    this.retiring.push(active);
    const keep = this.retiring.filter((r) => r.fade === 0);
    for (const record of keep.slice(0, Math.max(0, keep.length - MAX_RETIRING)))
      record.fade = 1 / (FORCED_FADE * sampleRate);
    this.active = next.record;
    const at = this.where(next.record, next.start);
    this.port.postMessage({
      type: "swapped",
      version: next.record.version,
      bar: next.bar,
      at: this.where(active, next.boundary).position,
      position: at.position,
      loop: at.loop,
    });
  }
  render(record, out, frames) {
    const e = this.engine,
      ptr = e.music_render(record.handle, frames);
    if (!ptr) return;
    // Loading a live replacement can grow WebAssembly memory, detaching older views.
    if (
      !record.view ||
      record.view.buffer !== e.memory.buffer ||
      record.view.byteOffset !== ptr
    )
      record.view = new Float32Array(e.memory.buffer, ptr, 4096 * 2);
    const buffer = record.view;
    let gain = record.gain;
    for (let i = 0; i < frames; i++) {
      if (record.fade) gain = Math.max(0, gain - record.fade);
      out[0][i] += buffer[i * 2] * gain;
      if (out[1]) out[1][i] += buffer[i * 2 + 1] * gain;
    }
    record.gain = gain;
  }
  retire(frames) {
    this.retiring = this.retiring.filter((record) => {
      const frame = this.frame(record);
      if (record.gain <= 0 || frame >= record.total) {
        this.engine.music_destroy(record.handle);
        return false;
      }
      if (!record.fade && frame >= record.cut) {
        record.idle = this.engine.music_active_voices(record.handle)
          ? 0
          : record.idle + frames;
        if (record.idle >= record.ring)
          record.fade = 1 / (RETIRE_FADE * sampleRate);
      }
      return true;
    });
  }
  destroyAll() {
    if (this.engine)
      for (const record of this.records())
        this.engine.music_destroy(record.handle);
    this.active = null;
    this.pending = null;
    this.retiring = [];
    this.tails = [];
  }
  process(_inputs, outputs) {
    const out = outputs[0];
    if (this.running && this.engine && this.active && out.length) {
      const frames = out[0].length;
      for (const channel of out) channel.fill(0);
      if (this.pending) this.handOver(frames);
      this.render(this.active, out, frames);
      for (const record of this.retiring) this.render(record, out, frames);
      if (this.retiring.length) this.retire(frames);
      if (this.tails.length) {
        for (const tail of this.tails) this.mixTail(tail, out, frames);
        // Done once faded out, or played through (tails are a few seconds long).
        this.tails = this.tails.filter(
          (tail) => tail.gain > 0 && tail.cursor < 8 * sampleRate,
        );
      }
      if (this.gate !== this.gateTarget) {
        const step =
          (this.gateTarget > this.gate ? 1 : -1) / (PAUSE_FADE * sampleRate);
        let gate = this.gate;
        for (let i = 0; i < frames; i++) {
          gate = Math.max(0, Math.min(1, gate + step));
          for (const channel of out) channel[i] *= gate;
        }
        this.gate = gate;
        if (gate === 0 && this.gateTarget === 0) {
          this.running = false;
          // Engines still fading out after a seek would otherwise be heard on resume.
          this.retiring = this.retiring.filter((record) => {
            if (record.fade) this.engine.music_destroy(record.handle);
            return !record.fade;
          });
          this.tails = this.tails.filter((tail) => !tail.fade);
          this.port.postMessage({
            type: "paused",
            epoch: this.epoch,
            ...this.where(this.active),
          });
        }
      }
      if (++this.tick % 16 === 0) {
        this.port.postMessage({
          type: "position",
          epoch: this.epoch,
          ...this.where(this.active),
        });
        if (this.frame(this.active) >= this.active.total - 0.001 * sampleRate) {
          this.running = false;
          this.port.postMessage({ type: "ended" });
        }
      }
    }
    return !this.disposed;
  }
}
registerProcessor("music-engine", MusicProcessor);
