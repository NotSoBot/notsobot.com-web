// Minimal RFC 9639 FLAC decoder for bundled Walzer samples.
// Decodes lossless PCM directly in TypeScript without external native decoders.

export interface WalzerSampleData {
  sampleRate: number,
  data: Float32Array,
  right?: Float32Array,
}

export function isFlac(bytes: ArrayBuffer | Uint8Array): boolean {
  const b = bytes instanceof Uint8Array
    ? bytes
    : new Uint8Array(bytes, 0, Math.min(4, bytes.byteLength));
  return b.length >= 4 && b[0] === 0x66 && b[1] === 0x4c && b[2] === 0x61 && b[3] === 0x43;
}

interface FlacInfo {
  sampleRate: number,
  channels: number,
  bitsPerSample: number,
  frames: number,
}

class Bits {
  pos: number;
  private readonly b: Uint8Array;
  private cache = 0;
  private bit = 0;

  constructor(b: Uint8Array, pos: number) {
    this.b = b;
    this.pos = pos;
  }

  read(n: number): number {
    let v = 0;
    while (n > 0) {
      if (this.bit === 0) {
        if (this.pos >= this.b.length) throw new Error('FLAC: unexpected end');
        this.cache = this.b[this.pos++]!;
        this.bit = 8;
      }
      const take = n < this.bit ? n : this.bit;
      const shift = this.bit - take;
      v = v * (1 << take) + ((this.cache >>> shift) & ((1 << take) - 1));
      this.bit -= take;
      n -= take;
    }
    return v;
  }

  signed(n: number): number {
    if (n === 0) return 0;
    const v = this.read(n);
    return v >= 2 ** (n - 1) ? v - 2 ** n : v;
  }

  unary(): number {
    let count = 0;
    for (;;) {
      if (this.bit === 0) {
        if (this.pos >= this.b.length) throw new Error('FLAC: unexpected end');
        this.cache = this.b[this.pos++]!;
        this.bit = 8;
        if (this.cache === 0) {
          count += 8;
          this.bit = 0;
          continue;
        }
      }
      const rest = this.cache & ((1 << this.bit) - 1);
      if (rest === 0) {
        count += this.bit;
        this.bit = 0;
        continue;
      }
      const lead = Math.clz32(rest) - (32 - this.bit);
      count += lead;
      this.bit -= lead + 1;
      return count;
    }
  }

  align(): void {
    this.bit = 0;
  }
}

function header(b: Uint8Array): { info: FlacInfo; start: number } {
  if (!isFlac(b)) {
    throw new Error('FLAC: missing fLaC marker');
  }
  let at = 4;
  let info: FlacInfo | undefined;
  for (;;) {
    if (at + 4 > b.length) throw new Error('FLAC: truncated metadata');
    const last = (b[at]! & 0x80) !== 0;
    const type = b[at]! & 0x7f;
    const size = (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!;
    if (type === 0) {
      const r = new Bits(b, at + 4 + 10);
      const sampleRate = r.read(20);
      const channels = r.read(3) + 1;
      const bitsPerSample = r.read(5) + 1;
      const frames = r.read(4) * 2 ** 32 + r.read(32);
      info = { sampleRate, channels, bitsPerSample, frames };
    }
    at += 4 + size;
    if (last) break;
  }
  if (!info) throw new Error('FLAC: no STREAMINFO');
  return { info, start: at };
}

const BLOCK_SIZES = [
  0, 192, 576, 1152, 2304, 4608, -1, -2, 256, 512, 1024, 2048, 4096, 8192,
  16384, 32768,
];
const SIZES = [0, 8, 12, 0, 16, 20, 24, 32];

function residual(r: Bits, order: number, n: number, out: Float64Array): void {
  const method = r.read(2);
  if (method > 1) throw new Error('FLAC: reserved residual coding');
  const paramBits = method === 0 ? 4 : 5;
  const escape = method === 0 ? 15 : 31;
  const partitionOrder = r.read(4);
  const partitions = 1 << partitionOrder;
  const per = n >> partitionOrder;
  let at = order;
  for (let p = 0; p < partitions; p++) {
    const count = p === 0 ? per - order : per;
    const k = r.read(paramBits);
    if (k === escape) {
      const bits = r.read(5);
      for (let i = 0; i < count; i++) out[at++] = r.signed(bits);
      continue;
    }
    const scale = 2 ** k;
    for (let i = 0; i < count; i++) {
      const v = r.unary() * scale + r.read(k);
      out[at++] = v % 2 === 0 ? v / 2 : -(v + 1) / 2;
    }
  }
}

function subframe(r: Bits, bits: number, n: number, out: Float64Array): void {
  if (r.read(1)) throw new Error('FLAC: bad subframe padding');
  const type = r.read(6);
  let wasted = 0;
  if (r.read(1)) wasted = r.unary() + 1;
  bits -= wasted;
  if (type === 0) {
    const v = r.signed(bits);
    out.fill(v, 0, n);
  } else if (type === 1) {
    for (let i = 0; i < n; i++) out[i] = r.signed(bits);
  } else if (type >= 8 && type <= 12) {
    const order = type - 8;
    for (let i = 0; i < order; i++) out[i] = r.signed(bits);
    residual(r, order, n, out);
    for (let i = order; i < n; i++) {
      const a = out[i - 1]!;
      const b = out[i - 2]!;
      const c = out[i - 3]!;
      const d = out[i - 4]!;
      out[i]! +=
        order === 0
          ? 0
          : order === 1
            ? a
            : order === 2
              ? 2 * a - b
              : order === 3
                ? 3 * a - 3 * b + c
                : 4 * a - 6 * b + 4 * c - d;
    }
  } else if (type >= 32) {
    const order = type - 31;
    for (let i = 0; i < order; i++) out[i] = r.signed(bits);
    const precision = r.read(4) + 1;
    if (precision === 16) throw new Error('FLAC: bad LPC precision');
    const shift = r.signed(5);
    if (shift < 0) throw new Error('FLAC: negative LPC shift');
    const coefs: number[] = [];
    for (let i = 0; i < order; i++) coefs.push(r.signed(precision));
    residual(r, order, n, out);
    const div = 2 ** shift;
    for (let i = order; i < n; i++) {
      let sum = 0;
      for (let j = 0; j < order; j++) sum += coefs[j]! * out[i - 1 - j]!;
      out[i]! += Math.floor(sum / div);
    }
  } else {
    throw new Error(`FLAC: reserved subframe type ${type}`);
  }
  if (wasted) {
    for (let i = 0; i < n; i++) out[i]! *= 2 ** wasted;
  }
}

export function decodeFlac(bytes: ArrayBuffer | Uint8Array): WalzerSampleData {
  const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const { info, start } = header(b);
  if (info.channels > 2) {
    throw new Error(`FLAC: ${info.channels} channels (expected mono or stereo)`);
  }
  const scale = 1 / 2 ** (info.bitsPerSample - 1);
  const out = Array.from({ length: info.channels }, () => new Float32Array(info.frames));
  const work = [new Float64Array(65536), new Float64Array(65536)];
  const r = new Bits(b, start);
  let written = 0;
  while (written < info.frames && r.pos + 2 <= b.length) {
    const sync = r.read(14);
    if (sync !== 0x3ffe) throw new Error('FLAC: lost frame sync');
    r.read(2);
    const sizeCode = r.read(4);
    const rateCode = r.read(4);
    const assignment = r.read(4);
    const sizeBitsCode = r.read(3);
    r.read(1);
    const first = r.read(8);
    let extra = 0;
    for (let mask = 0x80; first & mask && mask > 1; mask >>= 1) extra++;
    for (let i = 1; i < extra; i++) r.read(8);
    let n = BLOCK_SIZES[sizeCode]!;
    if (n === -1) n = r.read(8) + 1;
    else if (n === -2) n = r.read(16) + 1;
    if (rateCode === 12) r.read(8);
    else if (rateCode === 13 || rateCode === 14) r.read(16);
    r.read(8);
    const bits = SIZES[sizeBitsCode] || info.bitsPerSample;
    const channels = assignment < 8 ? assignment + 1 : 2;
    if (channels !== info.channels) throw new Error('FLAC: channel count changed');
    for (let c = 0; c < channels; c++) {
      const side =
        (assignment === 8 && c === 1) ||
        (assignment === 9 && c === 0) ||
        (assignment === 10 && c === 1);
      subframe(r, bits + (side ? 1 : 0), n, work[c]!);
    }
    const [a, s] = work as [Float64Array, Float64Array];
    const count = Math.min(n, info.frames - written);
    for (let i = 0; i < count; i++) {
      let left = a[i]!;
      let right = channels > 1 ? s[i]! : 0;
      if (assignment === 8) right = left - right;
      else if (assignment === 9) left = left + right;
      else if (assignment === 10) {
        const mid = left * 2 + (right % 2 !== 0 ? 1 : 0);
        left = (mid + right) / 2;
        right = (mid - s[i]!) / 2;
      }
      out[0]![written + i] = left * scale;
      if (channels > 1) out[1]![written + i] = right * scale;
    }
    written += count;
    r.align();
    r.read(16);
  }
  if (written < info.frames) throw new Error('FLAC: stream ends early');
  return {
    sampleRate: info.sampleRate,
    data: out[0]!,
    ...(out[1] ? { right: out[1] } : {}),
  };
}
