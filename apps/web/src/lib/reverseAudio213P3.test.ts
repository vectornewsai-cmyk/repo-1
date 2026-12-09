// reverseAudio213P3.test.ts — Đợt 213 P3: phân rã decode từng phần (phaseMs)
// + ghi tải lúc decode xong (probe) + thử hệ số 3× của J.
// (a) decodeAudioWindowPartial trả phaseMs {demux, feed, flush,
//     assemble} + framesFed; tổng các pha ≈ decodeMs.
// (b) ReverseAudioPlayer.lastWindowPhase: đường partial (phaseMs từ
//     partial + assemble ở player), đường full (pha partial = 0),
//     đường cache (path "cache").
// (c) ReverseAudioWiring chép lastWindowPhase vào
//     debugSnapshot().lastWindowPhaseMs ở lần load cửa sổ đầu và sau
//     rebuild (MP4 tổng hợp dài 300 s + fake AudioDecoder).
//   node --experimental-strip-types apps/web/src/lib/reverseAudio213P3.test.ts
import assert from "node:assert/strict";
import {
  decodeAudioWindowPartial,
} from "./reverseAudioPartial.ts";
import {
  ReverseAudioPlayer,
  type ReversedAudioBufferLike,
  type ReversedAudioContextLike,
} from "./reverseAudio.ts";
import {
  ReverseAudioWiring,
  type ReverseAudioWiringEntry,
} from "./reverseAudioWiring.ts";

let pass = 0;
async function okAsync(name: string, fn: () => Promise<void>): Promise<void> {
  try {
    await fn();
    pass++;
    console.log(`  ✓ ${name}`);
  } catch (e) {
    console.error(`  ✗ ${name}: ${(e as Error).message}`);
    process.exitCode = 1;
  }
}

// ---------- MP4 tổng hợp (mẫu 198, tham số hóa số sample) ----------
// 1 track mp4a, timescale 1000, mỗi sample 0,1 s (100 unit), 10 byte,
// 1 chunk; 2 kênh, 48 kHz, AAC LC. nSamples = 10 → 1 s (SYNTH);
// nSamples = 3000 → 300 s (LONG, cho wiring windowed).
function u16(n: number): Uint8Array {
  const b = new Uint8Array(2);
  new DataView(b.buffer).setUint16(0, n);
  return b;
}
function u32(n: number): Uint8Array {
  const b = new Uint8Array(4);
  new DataView(b.buffer).setUint32(0, n);
  return b;
}
function concat(...arrs: Uint8Array[]): Uint8Array {
  const total = arrs.reduce((a, b) => a + b.length, 0);
  const out = new Uint8Array(total);
  let w = 0;
  for (const a of arrs) {
    out.set(a, w);
    w += a.length;
  }
  return out;
}
function box(type: string, ...payloads: Uint8Array[]): Uint8Array {
  const payload = concat(...payloads);
  const head = new Uint8Array(8);
  new DataView(head.buffer).setUint32(0, 8 + payload.length);
  head.set(new TextEncoder().encode(type), 4);
  return concat(head, payload);
}
function ascii(s: string): Uint8Array {
  return new TextEncoder().encode(s);
}
function buildSyntheticMp4(nSamples: number): ArrayBuffer {
  const asc = new Uint8Array([0x11, 0x10]);
  const esdsPayload = concat(
    u32(0),
    new Uint8Array([0x03, 22]),
    u16(1),
    new Uint8Array([0x00]),
    new Uint8Array([0x04, 17]),
    new Uint8Array([0x40, 0x15]),
    new Uint8Array([0x00, 0x00, 0x00]),
    u32(128000),
    u32(128000),
    new Uint8Array([0x05, 2]),
    asc,
  );
  const esds = box("esds", esdsPayload);
  const mp4aEntry = concat(
    u32(36 + esds.length),
    ascii("mp4a"),
    new Uint8Array(6),
    u16(1),
    new Uint8Array(8),
    u16(2),
    u16(16),
    u16(0),
    u16(0),
    u32(48000 << 16),
    esds,
  );
  const stsd = box("stsd", u32(0), u32(1), mp4aEntry);
  const stts = box("stts", u32(0), u32(1), u32(nSamples), u32(100));
  const stszPayload = [u32(0), u32(0), u32(nSamples)];
  for (let i = 0; i < nSamples; i++) stszPayload.push(u32(10));
  const stsz = box("stsz", ...stszPayload);
  const stsc = box("stsc", u32(0), u32(1), u32(1), u32(nSamples), u32(1));
  const stcoPlaceholder = box("stco", u32(0), u32(1), u32(0));
  const stbl = box("stbl", stsd, stts, stsz, stsc, stcoPlaceholder);
  const minf = box("minf", stbl);
  const mdhd = box(
    "mdhd",
    u32(0),
    u32(0),
    u32(0),
    u32(1000),
    u32(nSamples * 100),
    u16(0x55c4),
    u16(0),
  );
  const mdia = box("mdia", mdhd, minf);
  const mvhd = box(
    "mvhd",
    u32(0),
    u32(0),
    u32(0),
    u32(1000),
    u32(nSamples * 100),
    u32(0x00010000),
    u16(0x0100),
    new Uint8Array(10),
    new Uint8Array(36),
    new Uint8Array(24),
    u32(2),
  );
  const moovZero = box("moov", mvhd, box("trak", mdia));
  const ftyp = box("ftyp", ascii("isom"), u32(512), ascii("isomiso2"));
  const mdatDataOff = ftyp.length + moovZero.length + 8;
  const stcoFieldOff = moovZero.length - 4;
  new DataView(moovZero.buffer).setUint32(stcoFieldOff, mdatDataOff);
  const mdatPayload = new Uint8Array(nSamples * 10);
  for (let i = 0; i < mdatPayload.length; i++) mdatPayload[i] = i & 0xff;
  const mdat = box("mdat", mdatPayload);
  const file = concat(ftyp, moovZero, mdat);
  return file.buffer.slice(
    file.byteOffset,
    file.byteOffset + file.byteLength,
  ) as ArrayBuffer;
}

const SYNTH = buildSyntheticMp4(10);
const LONG = buildSyntheticMp4(3000);

// ---------- Fake AudioDecoder (mẫu 198): PCM = chỉ số mẫu toàn cục ----------
class FakeAudioChunk {
  type: string;
  timestamp: number;
  duration: number;
  data: Uint8Array;
  constructor(init: { type: string; timestamp: number; duration: number; data: Uint8Array }) {
    this.type = init.type;
    this.timestamp = init.timestamp;
    this.duration = init.duration;
    this.data = init.data;
  }
}
class FakeAudioDecoder {
  static async isConfigSupported(): Promise<{ supported: boolean }> {
    return { supported: true };
  }
  private readonly init: {
    output: (d: unknown) => void;
    error: (e: Error) => void;
  };
  private baseSample = 0;
  constructor(init: { output: (d: unknown) => void; error: (e: Error) => void }) {
    this.init = init;
  }
  configure(): void {}
  decode(chunk: FakeAudioChunk): void {
    const frames = Math.round((chunk.duration / 1_000_000) * 48000);
    const base = this.baseSample;
    this.baseSample += frames;
    const out = {
      numberOfChannels: 2,
      numberOfFrames: frames,
      sampleRate: 48000,
      timestamp: chunk.timestamp,
      duration: chunk.duration,
      copyTo: (dest: Float32Array, opts: { planeIndex: number }): void => {
        void opts;
        for (let i = 0; i < frames; i++) dest[i] = base + i;
      },
      close: (): void => {},
    };
    this.init.output(out);
  }
  async flush(): Promise<void> {}
  close(): void {}
}
const FAKE_DEPS = {
  AudioDecoder: FakeAudioDecoder,
  EncodedAudioChunk: FakeAudioChunk,
} as unknown as Parameters<typeof decodeAudioWindowPartial>[3];

// ---------- Fake ctx (mẫu 192/197/198) ----------
function fakeBuffer(channels: Float32Array[], sampleRate = 1000): ReversedAudioBufferLike {
  return {
    numberOfChannels: channels.length,
    length: channels[0]?.length ?? 0,
    sampleRate,
    duration: (channels[0]?.length ?? 0) / sampleRate,
    getChannelData: (ch: number) => channels[ch],
  };
}
function makeFakeCtx(decoded: ReversedAudioBufferLike, sampleRate = 1000): {
  ctx: ReversedAudioContextLike;
  started: Array<{ offset: number; dur: number }>;
  setNow: (t: number) => void;
  decodeCalls: () => number;
} {
  const started: Array<{ offset: number; dur: number }> = [];
  let decodeCalls = 0;
  let now = 0;
  const ctx = {
    sampleRate,
    get currentTime() {
      return now;
    },
    state: "running",
    destination: {},
    decodeAudioData: async () => {
      decodeCalls++;
      return decoded;
    },
    createBuffer: (ch: number, len: number, sr: number) => {
      const arrs = Array.from({ length: ch }, () => new Float32Array(len));
      return fakeBuffer(arrs, sr);
    },
    createBufferSource: () => ({
      buffer: null as ReversedAudioBufferLike | null,
      playbackRate: { value: 1 },
      connect: () => {},
      disconnect: () => {},
      start: (_w?: number, o?: number, d?: number) => {
        started.push({ offset: o ?? 0, dur: d ?? 0 });
      },
      stop: () => {},
    }),
    createGain: () => ({
      gain: {
        value: 1,
        setTargetAtTime: () => {},
        linearRampToValueAtTime: () => {},
      },
      connect: () => {},
      disconnect: () => {},
    }),
    resume: async () => {},
  } as unknown as ReversedAudioContextLike;
  return { ctx, started, setNow: (t: number) => { now = t; }, decodeCalls: () => decodeCalls };
}

// ---------- (a) phaseMs ở tầng partial ----------
await okAsync("partial phaseMs: 4 pha + framesFed, tong ≈ decodeMs", async () => {
  const r = await decodeAudioWindowPartial(SYNTH, 0.5, 0.3, FAKE_DEPS);
  assert.equal(r.ok, true);
  if (!r.ok) return;
  // Cửa sổ [0,5, 0,8]: firstIndex 6, tiền lệ 5, lastIndex 8 → nạp 4 frame.
  assert.equal(r.framesFed, 4);
  const ph = r.phaseMs;
  for (const k of ["demuxMs", "feedMs", "flushMs", "assembleMs"] as const) {
    assert.equal(typeof ph[k], "number", k);
    assert.ok(ph[k] >= 0, `${k} >= 0`);
  }
  const sum = ph.demuxMs + ph.feedMs + ph.flushMs + ph.assembleMs;
  assert.ok(Math.abs(sum - r.decodeMs) <= 5, `tong pha ${sum} ≈ decodeMs ${r.decodeMs}`);
});

// ---------- (b) lastWindowPhase ở tầng player ----------
await okAsync("player lastWindowPhase: duong partial", async () => {
  const f = makeFakeCtx(fakeBuffer([new Float32Array(48000)], 48000), 48000);
  const p = new ReverseAudioPlayer(f.ctx, {});
  // Chưa load: đọc vào biến cục bộ rồi assert trên biến đó (assert
  // trực tiếp lên getter sẽ hẹp kiểu getter về null cho cả đoạn sau).
  const phBefore = p.lastWindowPhase;
  assert.equal(phBefore, null); // chưa load lần nào
  assert.equal(await p.loadReversedWindow(SYNTH, 0.5, 0.3, 600, FAKE_DEPS), true);
  assert.equal(p.lastWindowDecodePartial, true);
  const ph = p.lastWindowPhase;
  assert.ok(ph);
  if (!ph) return;
  assert.equal(ph.path, "partial");
  assert.equal(ph.framesFed, 4);
  const sum = ph.demuxMs + ph.feedMs + ph.flushMs + ph.assembleMs;
  assert.ok(Math.abs(sum - ph.totalMs) <= 5, `tong pha ${sum} ≈ totalMs ${ph.totalMs}`);
});

await okAsync("player lastWindowPhase: duong full (pha partial = 0) + cache", async () => {
  const ch = new Float32Array(300_000);
  for (let i = 0; i < ch.length; i++) ch[i] = i;
  const decoded = fakeBuffer([ch], 1000);
  const f = makeFakeCtx(decoded, 1000);
  const p = new ReverseAudioPlayer(f.ctx, {});
  const buf = new ArrayBuffer(8); // không phải MP4 → partial hỏng
  assert.equal(await p.loadReversedWindow(buf, 270, 30), true);
  assert.equal(p.lastWindowDecodePartial, false);
  const phFull = p.lastWindowPhase;
  assert.ok(phFull);
  if (phFull) {
    assert.equal(phFull.path, "full");
    assert.equal(phFull.demuxMs, 0);
    assert.equal(phFull.feedMs, 0);
    assert.equal(phFull.flushMs, 0);
    assert.equal(phFull.framesFed, 0);
    assert.ok(phFull.totalMs >= 0);
  }
  // Lần 2 cùng bytes → cache (không decode lại, không thử partial lại).
  assert.equal(await p.loadReversedWindow(buf, 240, 30), true);
  assert.equal(p.lastWindowDecodeCached, true);
  const phCache = p.lastWindowPhase;
  assert.ok(phCache);
  if (phCache) assert.equal(phCache.path, "cache");
});

// ---------- (c) wiring chép phaseMs vào debugSnapshot ----------
const tick = () => new Promise((r) => setTimeout(r, 0));
function entry300(over: Partial<ReverseAudioWiringEntry> = {}): ReverseAudioWiringEntry {
  return {
    clipKey: "clip1",
    url: "blob:audio1",
    sourceDurationSec: 300,
    sourceTimeSec: 299,
    gain: 1,
    speed: 1,
    ...over,
  };
}

await okAsync("wiring lastWindowPhaseMs: cua so dau + rebuild deu partial", async () => {
  const ch = new Float32Array(300_000);
  for (let i = 0; i < ch.length; i++) ch[i] = i;
  const decoded = fakeBuffer([ch], 1000);
  const f = makeFakeCtx(decoded, 1000);
  const w = new ReverseAudioWiring(f.ctx, {}, async () => LONG.slice(0), FAKE_DEPS);
  const snapBefore = w.debugSnapshot();
  assert.equal(snapBefore.lastWindowPhaseMs, null); // chưa load
  // Tick 1: kích load cửa sổ đầu [270,300] (LONG 300 s, fake decoder).
  w.tick(300, [entry300({ sourceTimeSec: 300 })]);
  await tick();
  await tick();
  assert.equal(w.loadedCount, 1);
  const snap1 = w.debugSnapshot();
  assert.equal(snap1.counters.windowDecodePartial, 1);
  const ph1 = snap1.lastWindowPhaseMs;
  assert.ok(ph1, "snapshot co lastWindowPhaseMs sau cua so dau");
  if (ph1) {
    assert.equal(ph1.path, "partial");
    // Cửa sổ [270,300]: firstIndex 2701, tiền lệ 2700, lastIndex 2999 → 300 frame.
    assert.equal(ph1.framesFed, 300);
  }
  // Tick 2: phát đoạn đầu (source 299 → offset trong cửa sổ).
  f.setNow(0);
  w.tick(299, [entry300({ sourceTimeSec: 299 })]);
  assert.equal(f.started.length, 1);
  // Tick 3: source 274 < 270+12 (sàn J) → kích rebuild nền về [244,274].
  f.setNow(0.6);
  w.tick(274.5, [entry300({ sourceTimeSec: 274 })]);
  assert.equal(f.started.length, 2);
  await tick();
  await tick();
  const snap3 = w.debugSnapshot();
  assert.equal(snap3.counters.windowRebuilds, 1);
  assert.equal(snap3.windows[0].windowStartSec, 244);
  assert.equal(snap3.windows[0].windowEndSec, 274);
  const ph3 = snap3.lastWindowPhaseMs;
  assert.ok(ph3, "snapshot co lastWindowPhaseMs sau rebuild");
  if (ph3) {
    assert.equal(ph3.path, "partial");
    // Cửa sổ [244,274]: firstIndex 2441, tiền lệ 2440, lastIndex 2740 → 301 frame.
    assert.equal(ph3.framesFed, 301);
  }
});

console.log(`reverseAudio213P3: ${pass} test PASS`);
