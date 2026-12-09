// reverseAudio262P3.test.ts — Đợt 262 P3: FIX (A) BỎ setTimeout NGẮT KẾT NỐI
// TRONG playSegmentAt (gốc rễ 141 mẫu RMS=0 đợt 254) + KIỂM LẠI schedule-ahead
// (đợt 254) + fix (A) clamp (đợt 242/243) qua kịch bản ép trigger cũ.
//
// BỐI CẢNH (A): pass d-253 có 2 mẫu RMS=0 (idx 663–664, ctxT
// 18,384–18,431) — gốc rễ: tick đảo chạy trong vòng rAF của preview;
// rAF headless stall 250–1.182 ms lặp lại (10 lần >250 ms chỉ riêng
// pass d). Stall 590 ms (tick 563→564) vắt qua lúc đoạn hết hạn:
// tick 563 chạy TRƯỚC khi cửa sổ overlap (0,1 s) mở, tick 564 chạy
// SAU khi đoạn đã hết → im lặng ~280 ms. Stall 1.182 ms ở idx 611
// không lộ mẫu RMS=0 chỉ vì im lặng rơi trọn vào khoảng không có mẫu.
//
// FIX 262: schedule-ahead — khi đoạn vừa bắt đầu, lên lịch đoạn lặp
// KẾ TIẾP trên đồng hồ AudioContext (playSegmentAt: src.start(when)
// + mờ vào/ra neo tại when = segEnd − 0,1 s). Mọi mốc thời gian do
// audio thread thực thi, không phụ thuộc rAF nữa. Nghe giống hệt
// restart tick đúng giờ (cùng điểm nối, cùng crossfade 80 ms).
//
// FILE NÀY GIỮ 2 LỚP TEST:
//  (1) A/B/C — kịch bản ép trigger đợt 253 (fake ctx CŨ, KHÔNG có
//      setValueAtTime): schedule-ahead không chạy được trên fake cũ
//      nên wiring rơi về restart bằng tick như trước — kiểm rằng fix
//      (A) clamp (đợt 242/243) VẪN CÒN TÁC DỤNG sau khi thêm
//      schedule-ahead (không bị sửa chữa vô tình phá). Kỳ vọng giữ
//      nguyên như 253: A pc+1/hlr+1/pf 0; B không clamp; C pc=1/pf 0.
//      forcedTriggerScenario được ab-nofix262.ts dùng lại (bản wiring
//      TRƯỚC fix (A) phải tái hiện chữ ký 241: pf+1/hbr+1/po+1/pc+1).
//  (2) D/E/F — schedule-ahead trên fake ctx ĐẦY ĐỦ (có setValueAtTime
//      + ghi lại start(when)/stop(when)): D — stall giả lập (nhảy
//      ctxT qua `when` mà không tick) vẫn được audio-clock gánh
//      (adopt, không restart bằng tick); E — stopSegments hủy lịch
//      đã lên; F — playSegmentAt với when trong quá khứ phát ngay.
//
// Chạy: node --experimental-strip-types apps/web/src/lib/reverseAudio262P3.test.ts
import assert from "node:assert/strict";
import { reversedSampleOffsetFromSourceTime } from "./reverseAudio.ts";
import type { ReversedAudioBufferLike, ReversedAudioContextLike } from "./reverseAudio.ts";
import {
  ReverseAudioWiring,
  type ReverseAudioWiringEntry,
} from "./reverseAudioWiring.ts";

const SR = 1000;
const DUR = 300.64;
const N = Math.floor(DUR * SR); // 300640 mẫu
const STEP = 1 / 30;
const FREEZE_A = 270.5333; // ph đóng băng kịch bản A (như 241)
const SEG_A = 270.6; // đoạn bắt đầu (0,0667 s trên mép cửa sổ mới)
const FREEZE_B = 270.5; // ph đóng băng kịch bản B (như d-242 idx 1317)
const SEG_B = 270.5; // đoạn bắt đầu TRONG cửa sổ mới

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
const tick = () => new Promise((r) => setTimeout(r, 0));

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

function entry(ph: number): ReverseAudioWiringEntry {
  return {
    clipKey: "clip1",
    url: "blob:audio1",
    sourceDurationSec: DUR,
    sourceTimeSec: ph,
    gain: 1,
    speed: 1,
  };
}
const off = (t: number) =>
  reversedSampleOffsetFromSourceTime({ sourceTimeSec: t, sourceDurationSec: DUR, sampleRate: SR });

export interface ForcedTriggerResult {
  scenario: string;
  segStartPh: number;
  freezePh: number;
  segOffset: number;
  window2: { start: number; end: number };
  windowBase: number;
  outsideBy: number; // mẫu: >0 = đoạn nằm NGOÀI (dưới lo), <=0 = trong
  replaysAtPhLe270_6: number; // số lần (i) lặp tại ph <= 270,6
  clampsAtEdge: number; // số lần clamp (i) tại mép trong kịch bản
  hits: number; // playFalse tăng trong kịch bản
  firstLoop: { pc: number; po: number; hlr: number; pf: number; hbr: number; relStart: number };
  secondLoop: { pc: number; po: number; hlr: number; pf: number; hbr: number };
}

/** Chạy 1 kịch bản ép trigger trên 1 constructor wiring (thật hoặc no-fix). */
export async function forcedTriggerScenario(
  WiringCtor: typeof ReverseAudioWiring,
  segStartPh: number,
  freezePh: number,
): Promise<ForcedTriggerResult> {
  const ch = new Float32Array(N);
  for (let i = 0; i < ch.length; i++) ch[i] = i % 997;
  const decoded = fakeBuffer([ch], SR);
  const f = makeFakeCtx(decoded, SR);
  const w = new WiringCtor(f.ctx, {}, async () => new ArrayBuffer(8));
  let now = 0;
  f.setNow(now);
  // 1. Load cửa sổ đầu [270,6, 300,6] lúc source 300,6.
  w.tick(300.6, [entry(300.6)]);
  for (let i = 0; i < 10 && w.loadedCount < 1; i++) await tick();
  assert.equal(w.loadedCount, 1, "load cửa sổ đầu");
  let snap = w.debugSnapshot();
  assert.equal(snap.counters.windowRebuilds, 0);
  assert.ok(Math.abs(snap.windows[0].windowStartSec - 270.6) < 0.002, "cửa sổ đầu [270,6, ...]");
  assert.ok(Math.abs(snap.windows[0].windowEndSec - 300.6) < 0.002, "cửa sổ đầu [..., 300,6]");
  // 2. Đi xuống: bước 1 s tới 286, rồi bước 1/30 tới ph đóng băng.
  //    Mỗi tick đều await để rebuild nền kịp hoàn tất (decode fake tức thì).
  let rbSeen = 0;
  const seenAt: Record<number, number> = {};
  const stepTo = async (ph: number, dt: number) => {
    now += dt;
    f.setNow(now);
    w.tick(ph, [entry(ph)]);
    await tick();
    snap = w.debugSnapshot();
    const rb = snap.counters.windowRebuilds;
    if (rb > rbSeen) {
      rbSeen = rb;
      seenAt[rb] = ph;
    }
  };
  for (let ph = 299.6; ph >= 286.0 - 1e-9; ph -= 1) await stepTo(ph, 1);
  let segCtx = -1;
  for (let ph = 286 - STEP; ph >= freezePh - 1e-9; ph -= STEP) {
    const p = Math.round(ph * 1e4) / 1e4;
    if (Math.abs(p - segStartPh) < 1e-9) {
      // Ép restart đúng tại segStartPh: nhảy ctxT +10 s để đoạn cũ hết
      // hạn chắc chắn (shouldRestart → "restart", không phải keep/exact).
      now += 10;
      f.setNow(now);
      const before = f.started.length;
      w.tick(p, [entry(p)]);
      await tick();
      assert.equal(f.started.length, before + 1, `ép restart tại ${p}`);
      segCtx = now;
      snap = w.debugSnapshot();
      const rb = snap.counters.windowRebuilds;
      if (rb > rbSeen) {
        rbSeen = rb;
        seenAt[rb] = p;
      }
      continue;
    }
    await stepTo(p, STEP);
  }
  assert.ok(segCtx >= 0, "đã ép restart tại segStartPh");
  // 3. Đóng băng ở freezePh tới khi rebuild 2 hoàn tất.
  let guard = 0;
  while (w.debugSnapshot().counters.windowRebuilds < 2 && guard++ < 100) {
    now += 0.05;
    f.setNow(now);
    w.tick(freezePh, [entry(freezePh)]);
    await tick();
  }
  snap = w.debugSnapshot();
  assert.equal(snap.counters.windowRebuilds, 2, "rebuild rb 1→2 hoàn tất giữa lúc đóng băng");
  const w2 = { start: snap.windows[0].windowStartSec, end: snap.windows[0].windowEndSec };
  const total = Math.floor(DUR * SR);
  const base2 = total - Math.floor(w2.end * SR);
  const segOffset = off(segStartPh);
  const outsideBy = base2 - segOffset;
  // 4. Tick hold khi đoạn hết hạn → nhánh C3-LOOP (i) nổ.
  const c0 = { ...w.debugSnapshot().counters };
  const started0 = f.started.length;
  f.setNow(segCtx + 0.45);
  w.tick(freezePh, [entry(freezePh)]);
  const c1 = { ...w.debugSnapshot().counters };
  const firstLoop = {
    pc: c1.playClamped - c0.playClamped,
    po: c1.playOk - c0.playOk,
    hlr: c1.holdLoopRestart - c0.holdLoopRestart,
    pf: c1.playFalse - c0.playFalse,
    hbr: c1.holdBranchRestart - c0.holdBranchRestart,
    relStart: f.started.length > started0 ? f.started[f.started.length - 1].offset : -1,
  };
  // 5. Lần lặp (i) thứ hai: đoạn đã clamp phải lặp sạch, không clamp nữa.
  const c2 = { ...w.debugSnapshot().counters };
  f.setNow(segCtx + 0.9);
  w.tick(freezePh, [entry(freezePh)]);
  const c3 = { ...w.debugSnapshot().counters };
  const secondLoop = {
    pc: c3.playClamped - c2.playClamped,
    po: c3.playOk - c2.playOk,
    hlr: c3.holdLoopRestart - c2.holdLoopRestart,
    pf: c3.playFalse - c2.playFalse,
    hbr: c3.holdBranchRestart - c2.holdBranchRestart,
  };
  const replays = firstLoop.hlr + secondLoop.hlr;
  return {
    scenario: `seg@${segStartPh} freeze@${freezePh}`,
    segStartPh,
    freezePh,
    segOffset,
    window2: w2,
    windowBase: base2,
    outsideBy,
    replaysAtPhLe270_6: freezePh <= 270.6 ? replays : 0,
    clampsAtEdge: firstLoop.pc + secondLoop.pc,
    hits: firstLoop.pf + secondLoop.pf,
    firstLoop,
    secondLoop,
  };
}

await okAsync("A: ép trigger — fix (A) clamp nổ tại mép, playFalse 0", async () => {
  const r = await forcedTriggerScenario(ReverseAudioWiring, SEG_A, FREEZE_A);
  console.log(`    A: segOffset=${r.segOffset} window2=[${r.window2.start.toFixed(4)}, ${r.window2.end.toFixed(4)}] base=${r.windowBase} outsideBy=${r.outsideBy} mẫu (${(r.outsideBy / SR).toFixed(4)} s)`);
  console.log(`    A: lần lặp 1: ${JSON.stringify(r.firstLoop)}; lần lặp 2: ${JSON.stringify(r.secondLoop)}`);
  assert.ok(r.outsideBy > 0, `đoạn phải nằm NGOÀI cửa sổ mới (outsideBy=${r.outsideBy})`);
  assert.ok(r.outsideBy <= 500, `ngoài mép ≤ 0,5 s (outsideBy=${r.outsideBy})`);
  assert.equal(r.firstLoop.pc, 1, "lần lặp 1: playClamped +1 (fix A nổ)");
  assert.equal(r.firstLoop.po, 1, "lần lặp 1: playOk +1");
  assert.equal(r.firstLoop.hlr, 1, "lần lặp 1: holdLoopRestart +1");
  assert.equal(r.firstLoop.pf, 0, "lần lặp 1: playFalse +0");
  assert.equal(r.firstLoop.hbr, 0, "lần lặp 1: holdBranchRestart +0 (không cần nhánh (ii))");
  assert.equal(r.firstLoop.relStart, 0, "đoạn lặp bắt đầu đúng mép dưới cửa sổ (relStart 0)");
  assert.equal(r.secondLoop.pc, 0, "lần lặp 2: không clamp nữa (offset đã trong cửa sổ)");
  assert.equal(r.secondLoop.hlr, 1, "lần lặp 2: holdLoopRestart +1");
  assert.equal(r.secondLoop.pf, 0, "lần lặp 2: playFalse +0");
  assert.equal(r.replaysAtPhLe270_6, 2, "2 lần replay tại ph ≤ 270,6");
  assert.equal(r.clampsAtEdge, 1, "1 lần clamp tại mép");
  assert.equal(r.hits, 0, "0 hit");
});

await okAsync("B: đối chứng 242 — đoạn TRONG cửa sổ mới, lặp sạch không clamp", async () => {
  const r = await forcedTriggerScenario(ReverseAudioWiring, SEG_B, FREEZE_B);
  console.log(`    B: segOffset=${r.segOffset} window2=[${r.window2.start.toFixed(4)}, ${r.window2.end.toFixed(4)}] base=${r.windowBase} outsideBy=${r.outsideBy} mẫu`);
  console.log(`    B: lần lặp 1: ${JSON.stringify(r.firstLoop)}; lần lặp 2: ${JSON.stringify(r.secondLoop)}`);
  assert.ok(r.outsideBy <= 0, `đoạn phải nằm TRONG cửa sổ mới (outsideBy=${r.outsideBy})`);
  assert.equal(r.firstLoop.pc, 0, "lần lặp 1: playClamped +0");
  assert.equal(r.firstLoop.hlr, 1, "lần lặp 1: holdLoopRestart +1");
  assert.equal(r.firstLoop.pf, 0, "lần lặp 1: playFalse +0");
  assert.equal(r.firstLoop.relStart, -r.outsideBy / SR, "relStart (giây) = (offset − base)/sr");
  assert.equal(r.secondLoop.pc, 0, "lần lặp 2: playClamped +0");
  assert.equal(r.hits, 0, "0 hit");
});

const SEG_C = 270.8333; // đoạn bắt đầu (0,3 s trên mép cửa sổ mới)
const FREEZE_C = 270.5333; // ph đóng băng kịch bản C (như A)

/** Kịch bản C — biên skip: đi xuống 9 tick (0,3 s ctx) từ SEG_C tới
 *  FREEZE_C rồi đóng băng; đếm TỔNG các lần lặp (i) từ sau bước đi
 *  xuống tới khi đủ 2 lần lặp + đã clamp 1 lần (tối đa 60 tick),
 *  không giả định clamp rơi vào lần lặp thứ mấy (rebuild có thể về
 *  chậm 1 tick khiến lần lặp đầu chạy trên cửa sổ cũ). */
export async function skipBoundaryScenario(
  WiringCtor: typeof ReverseAudioWiring,
  segStartPh: number,
  freezePh: number,
): Promise<{
  scenario: string;
  segOffset: number;
  window2: { start: number; end: number };
  windowBase: number;
  outsideBy: number;
  totals: { pc: number; po: number; hlr: number; pf: number; hbr: number };
  ticks: number;
}> {
  const ch = new Float32Array(N);
  for (let i = 0; i < ch.length; i++) ch[i] = i % 997;
  const decoded = fakeBuffer([ch], SR);
  const f = makeFakeCtx(decoded, SR);
  const w = new WiringCtor(f.ctx, {}, async () => new ArrayBuffer(8));
  let now = 0;
  f.setNow(now);
  w.tick(300.6, [entry(300.6)]);
  for (let i = 0; i < 10 && w.loadedCount < 1; i++) await tick();
  assert.equal(w.loadedCount, 1, "load cửa sổ đầu");
  let snap = w.debugSnapshot();
  assert.equal(snap.counters.windowRebuilds, 0);
  let rbSeen = 0;
  const stepTo = async (ph: number, dt: number) => {
    now += dt;
    f.setNow(now);
    w.tick(ph, [entry(ph)]);
    await tick();
    snap = w.debugSnapshot();
    const rb = snap.counters.windowRebuilds;
    if (rb > rbSeen) rbSeen = rb;
  };
  for (let ph = 299.6; ph >= 286.0 - 1e-9; ph -= 1) await stepTo(ph, 1);
  let segCtx = -1;
  for (let ph = 286 - STEP; ph >= freezePh - 1e-9; ph -= STEP) {
    const p = Math.round(ph * 1e4) / 1e4;
    if (Math.abs(p - segStartPh) < 1e-9) {
      now += 10;
      f.setNow(now);
      const before = f.started.length;
      w.tick(p, [entry(p)]);
      await tick();
      assert.equal(f.started.length, before + 1, `ép restart tại ${p}`);
      segCtx = now;
      snap = w.debugSnapshot();
      if (snap.counters.windowRebuilds > rbSeen) rbSeen = snap.counters.windowRebuilds;
      continue;
    }
    await stepTo(p, STEP);
  }
  assert.ok(segCtx >= 0, "đã ép restart tại segStartPh");
  // Chụp counter SAU bước đi xuống (trước vòng đóng băng).
  const c0 = { ...w.debugSnapshot().counters };
  // Đóng băng tới khi rebuild 2 hoàn tất (tối đa 100 tick).
  let guard = 0;
  while (w.debugSnapshot().counters.windowRebuilds < 2 && guard++ < 100) {
    now += 0.05;
    f.setNow(now);
    w.tick(freezePh, [entry(freezePh)]);
    await tick();
  }
  snap = w.debugSnapshot();
  assert.equal(snap.counters.windowRebuilds, 2, "rebuild rb 1→2 hoàn tất giữa lúc đóng băng");
  const w2 = { start: snap.windows[0].windowStartSec, end: snap.windows[0].windowEndSec };
  const total = Math.floor(DUR * SR);
  const base2 = total - Math.floor(w2.end * SR);
  const segOffset = off(segStartPh);
  const outsideBy = base2 - segOffset;
  // Poll: tick đóng băng +0,05 tới khi đủ 2 lần lặp (i) VÀ đã clamp 1 lần.
  let ticks = 0;
  while (ticks < 60) {
    const c = w.debugSnapshot().counters;
    if (c.holdLoopRestart - c0.holdLoopRestart >= 2 && c.playClamped - c0.playClamped >= 1) break;
    now += 0.05;
    f.setNow(now);
    w.tick(freezePh, [entry(freezePh)]);
    await tick();
    ticks++;
  }
  const c1 = w.debugSnapshot().counters;
  return {
    scenario: `skip-biên seg@${segStartPh} freeze@${freezePh}`,
    segOffset,
    window2: w2,
    windowBase: base2,
    outsideBy,
    totals: {
      pc: c1.playClamped - c0.playClamped,
      po: c1.playOk - c0.playOk,
      hlr: c1.holdLoopRestart - c0.holdLoopRestart,
      pf: c1.playFalse - c0.playFalse,
      hbr: c1.holdBranchRestart - c0.holdBranchRestart,
    },
    ticks,
  };
}

await okAsync("C: biên skip — ngoài 0,3 s vẫn clamp (pc=1), không skip, không false", async () => {
  const r = await skipBoundaryScenario(ReverseAudioWiring, SEG_C, FREEZE_C);
  console.log(`    C: segOffset=${r.segOffset} window2=[${r.window2.start.toFixed(4)}, ${r.window2.end.toFixed(4)}] base=${r.windowBase} outsideBy=${r.outsideBy} mẫu (${(r.outsideBy / SR).toFixed(4)} s); totals=${JSON.stringify(r.totals)} sau ${r.ticks} tick poll`);
  assert.ok(r.outsideBy > 200, `đoạn phải nằm NGOÀI cửa sổ mới đủ xa (outsideBy=${r.outsideBy})`);
  assert.ok(r.outsideBy <= 1000, `ngoài mép ≤ 1 s — phía CLAMP của cổng (outsideBy=${r.outsideBy})`);
  assert.equal(r.totals.pc, 1, "tổng: playClamped +1 đúng 1 lần (không clamp thừa)");
  assert.equal(r.totals.pf, 0, "tổng: playFalse +0 (không false)");
  assert.equal(r.totals.hbr, 0, "tổng: holdBranchRestart +0 (không cần nhánh (ii))");
  assert.ok(r.totals.hlr >= 2, "tổng: holdLoopRestart ≥ 2 (đủ 2 lần lặp (i))");
  assert.equal(r.totals.po, r.totals.hlr, "tổng: playOk = holdLoopRestart (mỗi lần lặp phát ok)");
});


// ---------------------------------------------------------------------------
// (2) SCHEDULE-AHEAD — fake ctx ĐẦY ĐỦ (setValueAtTime + ghi start/stop).
// ---------------------------------------------------------------------------

function makeFakeCtxAhead(decoded: ReversedAudioBufferLike, sampleRate = 1000): {
  ctx: ReversedAudioContextLike;
  started: Array<{ when: number; offset: number; dur: number }>;
  stopped: Array<{ when: number }>;
  setNow: (t: number) => void;
} {
  const started: Array<{ when: number; offset: number; dur: number }> = [];
  const stopped: Array<{ when: number }> = [];
  let now = 0;
  const ctx = {
    sampleRate,
    get currentTime() {
      return now;
    },
    state: "running",
    destination: {},
    decodeAudioData: async () => decoded,
    createBuffer: (ch: number, len: number, sr: number) => {
      const arrs = Array.from({ length: ch }, () => new Float32Array(len));
      return fakeBuffer(arrs, sr);
    },
    createBufferSource: () => ({
      buffer: null as ReversedAudioBufferLike | null,
      playbackRate: { value: 1 },
      connect: () => {},
      disconnect: () => {},
      start: (w?: number, o?: number, d?: number) => {
        started.push({ when: w ?? 0, offset: o ?? 0, dur: d ?? 0 });
      },
      stop: (w?: number) => {
        stopped.push({ when: w ?? 0 });
      },
    }),
    createGain: () => ({
      gain: {
        value: 1,
        setTargetAtTime: () => {},
        setValueAtTime: () => {},
        linearRampToValueAtTime: () => {},
      },
      connect: () => {},
      disconnect: () => {},
    }),
    resume: async () => {},
  } as unknown as ReversedAudioContextLike;
  return { ctx, started, stopped, setNow: (t: number) => { now = t; } };
}

/** Kịch bản D/E: đi xuống + ép restart 1 đoạn, rồi đóng băng qua 2 lần stall giả lập. */
async function scheduleAheadScenario(): Promise<{
  segCtx: number;
  starts: Array<{ when: number; offset: number; dur: number }>;
  counters: { [k: string]: number };
}> {
  const ch = new Float32Array(N);
  for (let i = 0; i < ch.length; i++) ch[i] = i % 997;
  const decoded = fakeBuffer([ch], SR);
  const f = makeFakeCtxAhead(decoded, SR);
  const w = new ReverseAudioWiring(f.ctx, {}, async () => new ArrayBuffer(8));
  let now = 0;
  f.setNow(now);
  w.tick(300.6, [entry(300.6)]);
  for (let i = 0; i < 10 && w.loadedCount < 1; i++) await tick();
  assert.equal(w.loadedCount, 1, "load cửa sổ đầu");
  // Đi xuống vài tick (playhead chạy) để đoạn đầu phát qua tickEntry.
  const stepTo = async (ph: number, dt: number) => {
    now += dt;
    f.setNow(now);
    w.tick(ph, [entry(ph)]);
    await tick();
  };
  for (let ph = 299.6; ph >= 299.0 - 1e-9; ph -= 1) await stepTo(ph, 1);
  for (let ph = 299 - STEP; ph >= 298.6 - 1e-9; ph -= STEP) {
    await stepTo(Math.round(ph * 1e4) / 1e4, STEP);
  }
  // Ép restart tại 298.5: nhảy ctxT +10 s để đoạn cũ hết hạn chắc chắn.
  // (298.5 khác ph đi xuống cuối 298,6 nên đây là tick không-hold.)
  now += 10;
  f.setNow(now);
  const before = f.started.length;
  w.tick(298.5, [entry(298.5)]);
  await tick();
  // Restart bằng tick phát ngay (+1) VÀ lên lịch successor (+1).
  assert.equal(f.started.length, before + 2, "ép restart tại 298.5: +2 start (ngay + lên lịch)");
  assert.ok(Math.abs(f.started[f.started.length - 2].when - now) < 1e-9, "start ngay tại now");
  assert.ok(Math.abs(f.started[f.started.length - 1].when - (now + 0.4)) < 1e-9, "successor lên lịch tại now+0,4");
  const segCtx = now;
  const c0 = { ...w.debugSnapshot().counters };
  // Stall 1: nhảy qua `when` (= segCtx + 0,4) mà KHÔNG tick, rồi tick đóng băng.
  f.setNow(segCtx + 0.45);
  w.tick(298.5, [entry(298.5)]);
  const c1 = { ...w.debugSnapshot().counters };
  // Stall 2: nhảy qua `when` kế (= segCtx + 0,8), tick đóng băng.
  f.setNow(segCtx + 0.9);
  w.tick(298.5, [entry(298.5)]);
  const c2 = { ...w.debugSnapshot().counters };
  return {
    segCtx,
    starts: f.started,
    counters: {
      scheduled0: c0.loopAheadScheduled,
      adopted1: c1.loopAheadAdopted,
      hlr1: c1.holdLoopRestart - c0.holdLoopRestart,
      po1: c1.playOk - c0.playOk,
      scheduled1: c1.loopAheadScheduled,
      adopted2: c2.loopAheadAdopted,
      hlr2: c2.holdLoopRestart - c0.holdLoopRestart,
      po2: c2.playOk - c0.playOk,
      scheduled2: c2.loopAheadScheduled,
    },
  };
}

await okAsync("D: schedule-ahead — stall giả lập được audio-clock gánh, không restart bằng tick", async () => {
  const r = await scheduleAheadScenario();
  console.log(`    D: segCtx=${r.segCtx} starts=${JSON.stringify(r.starts.slice(-4))} counters=${JSON.stringify(r.counters)}`);
  assert.ok(r.counters.scheduled0 >= 1, `đã lên lịch successor ngay sau restart (scheduled=${r.counters.scheduled0})`);
  // Successor đầu lên lịch đúng tại segCtx + 0,4 (= segEnd 0,5 − overlap 0,1).
  const sched = r.starts.filter((s) => Math.abs(s.when - (r.segCtx + 0.4)) < 1e-9);
  assert.ok(sched.length >= 1, `có 1 lần start lên lịch tại segCtx+0,4 (starts=${JSON.stringify(r.starts)})`);
  assert.equal(r.counters.adopted1, 1, "stall 1: adopt +1 (đoạn lên lịch đã bắt đầu)");
  assert.equal(r.counters.hlr1, 0, "stall 1: holdLoopRestart +0 (không restart bằng tick)");
  assert.equal(r.counters.po1, 0, "stall 1: playOk +0 (không phát thêm bằng tick)");
  assert.equal(r.counters.adopted2, 2, "stall 2: adopt +2 (chuỗi lên lịch tiếp tục)");
  assert.equal(r.counters.hlr2, 0, "stall 2: holdLoopRestart vẫn +0");
  assert.equal(r.counters.po2, 0, "stall 2: playOk vẫn +0");
  assert.ok(r.counters.scheduled2 >= 3, `chuỗi lên lịch tiếp tục (scheduled=${r.counters.scheduled2})`);
});

await okAsync("E: stopSegments hủy lịch đã lên (không adopt sau đó)", async () => {
  const ch = new Float32Array(N);
  for (let i = 0; i < ch.length; i++) ch[i] = i % 997;
  const decoded = fakeBuffer([ch], SR);
  const f = makeFakeCtxAhead(decoded, SR);
  const w = new ReverseAudioWiring(f.ctx, {}, async () => new ArrayBuffer(8));
  let now = 0;
  f.setNow(now);
  w.tick(300.6, [entry(300.6)]);
  for (let i = 0; i < 10 && w.loadedCount < 1; i++) await tick();
  assert.equal(w.loadedCount, 1, "load cửa sổ đầu");
  now += 1;
  f.setNow(now);
  w.tick(299.6, [entry(299.6)]);
  await tick();
  now += 10;
  f.setNow(now);
  w.tick(299.0, [entry(299.0)]);
  await tick();
  const c0 = { ...w.debugSnapshot().counters };
  assert.ok(c0.loopAheadScheduled >= 1, `đã lên lịch trước khi dừng (scheduled=${c0.loopAheadScheduled})`);
  const stops0 = f.stopped.length;
  w.stopSegments();
  assert.ok(f.stopped.length > stops0, `stopSegments gọi stop() lên source đã lên lịch (stops ${stops0} → ${f.stopped.length})`);
  // Nhảy qua giờ lên lịch rồi tick: không adopt (lịch đã hủy).
  f.setNow(now + 0.45);
  w.tick(299.0, [entry(299.0)]);
  const c1 = { ...w.debugSnapshot().counters };
  assert.equal(c1.loopAheadAdopted, c0.loopAheadAdopted, "không adopt sau khi hủy lịch");
});

await okAsync("F: playSegmentAt với when trong quá khứ phát ngay (fallback)", async () => {
  const { ReverseAudioPlayer } = await import("./reverseAudio.ts");
  // Buffer 10 s (loadReversed giới hạn 60 s — clip 300 s phải đi cửa sổ).
  const ch = new Float32Array(10 * SR);
  for (let i = 0; i < ch.length; i++) ch[i] = i % 997;
  const decoded = fakeBuffer([ch], SR);
  const f = makeFakeCtxAhead(decoded, SR);
  const p = new ReverseAudioPlayer(f.ctx, {});
  const okLoad = await p.loadReversed(new ArrayBuffer(8));
  assert.equal(okLoad, true, "loadReversed ok");
  f.setNow(5);
  const n0 = f.started.length;
  // when = 4,9 < now 5 → phát ngay (như playSegment).
  const ok = p.playSegmentAt(0, 0.5, 1, 1, 4.9);
  assert.equal(ok, true, "playSegmentAt quá khứ trả true (fallback phát ngay)");
  assert.equal(f.started.length, n0 + 1, "1 lần start ngay");
  assert.ok(Math.abs(f.started[f.started.length - 1].when - 5) < 1e-9, `start ngay tại now=5 (when=${f.started[f.started.length - 1].when})`);
  // when tương lai → lên lịch đúng giờ.
  const ok2 = p.playSegmentAt(0, 0.5, 1, 1, 5.4);
  assert.equal(ok2, true, "playSegmentAt tương lai trả true");
  assert.equal(f.started.length, n0 + 2, "1 lần start lên lịch thêm");
  assert.ok(Math.abs(f.started[f.started.length - 1].when - 5.4) < 1e-9, `start lên lịch tại 5,4 (when=${f.started[f.started.length - 1].when})`);
});

// ---------------------------------------------------------------------------
// (3) FIX 262 — BỎ setTimeout NGẮT KẾT NỐI TRONG playSegmentAt.
// Gốc rễ 254: setTimeout chạy đồng hồ WALL trong khi thời lượng tính
// bằng đồng hồ AUDIO (lag wall 50–500 ms dưới tải) → timeout nổ sớm
// ~120 ms (audio-time) trước khi đoạn kế bắt đầu → ngắt đoạn đang phát
// → 141 mẫu RMS=0 (A). Fix: bỏ setTimeout; đoạn cũ chỉ stop() trên
// đồng hồ audio (tự lặng đúng giờ), tham chiếu prev giữ lại cho
// stop()/dispose() + ghi đè ở lần sau; GC thu hồi node đã dừng.
// G/H chứng minh bằng số: sau khi wall-clock vượt quá delayMs cũ,
// disconnect của đoạn cũ VẪN = 0 (bản cũ: = 1 — đã kiểm bằng cách chạy
// cùng test trên reverseAudio.ts bản 254, xem AB-NOFIX / §13.1).
// I là guard hồi quy: setTimeout LÀNH trong playSegment (đoạn mới bắt
// đầu NGAY cùng tick) PHẢI CÒN — ngắt đoạn cũ sau fade vẫn xảy ra.
// ---------------------------------------------------------------------------

function makeFakeCtxAheadTracked(decoded: ReversedAudioBufferLike, sampleRate = 1000): {
  ctx: ReversedAudioContextLike;
  started: Array<{ when: number; offset: number; dur: number }>;
  stopped: Array<{ when: number }>;
  sources: Array<{ disconnectCalls: number }>;
  gains: Array<{ disconnectCalls: number }>;
  setNow: (t: number) => void;
} {
  const started: Array<{ when: number; offset: number; dur: number }> = [];
  const stopped: Array<{ when: number }> = [];
  const sources: Array<{ disconnectCalls: number }> = [];
  const gains: Array<{ disconnectCalls: number }> = [];
  let now = 0;
  const ctx = {
    sampleRate,
    get currentTime() {
      return now;
    },
    state: "running",
    destination: {},
    decodeAudioData: async () => decoded,
    createBuffer: (ch: number, len: number, sr: number) => {
      const arrs = Array.from({ length: ch }, () => new Float32Array(len));
      return fakeBuffer(arrs, sr);
    },
    createBufferSource: () => {
      const rec = { disconnectCalls: 0 };
      sources.push(rec);
      return {
        buffer: null as ReversedAudioBufferLike | null,
        playbackRate: { value: 1 },
        connect: () => {},
        disconnect: () => {
          rec.disconnectCalls++;
        },
        start: (w?: number, o?: number, d?: number) => {
          started.push({ when: w ?? 0, offset: o ?? 0, dur: d ?? 0 });
        },
        stop: (w?: number) => {
          stopped.push({ when: w ?? 0 });
        },
      };
    },
    createGain: () => {
      const rec = { disconnectCalls: 0 };
      gains.push(rec);
      return {
        gain: {
          value: 1,
          setTargetAtTime: () => {},
          setValueAtTime: () => {},
          linearRampToValueAtTime: () => {},
        },
        connect: () => {},
        disconnect: () => {
          rec.disconnectCalls++;
        },
      };
    },
    resume: async () => {},
  } as unknown as ReversedAudioContextLike;
  return { ctx, started, stopped, sources, gains, setNow: (t: number) => { now = t; } };
}

const sleepMs = (ms: number) => new Promise((r) => setTimeout(r, ms));

await okAsync("G: playSegmentAt fade>0 — wall-clock vượt delayMs cũ, đoạn cũ KHÔNG bị disconnect", async () => {
  const { ReverseAudioPlayer } = await import("./reverseAudio.ts");
  const ch = new Float32Array(10 * SR);
  for (let i = 0; i < ch.length; i++) ch[i] = i % 997;
  const decoded = fakeBuffer([ch], SR);
  const f = makeFakeCtxAheadTracked(decoded, SR);
  const p = new ReverseAudioPlayer(f.ctx, {});
  assert.equal(await p.loadReversed(new ArrayBuffer(8)), true, "loadReversed ok");
  f.setNow(5);
  assert.equal(p.playSegment(0, 0.5, 1, 1, 0.08), true, "playSegment đoạn đầu ok");
  assert.equal(f.sources.length, 1, "1 source đoạn đầu");
  // Lên lịch successor tại 5,4 (fade 0,08): bản cũ delayMs =
  // ceil((5,4−5+0,08)×1000)+50 = 530 ms wall → disconnect đoạn cũ ở
  // ~530 ms. Chờ 800 ms wall (> 530 ms) rồi kiểm.
  assert.equal(p.playSegmentAt(0, 0.5, 1, 1, 5.4, 0.08), true, "playSegmentAt lên lịch ok");
  assert.equal(f.started.length, 2, "2 lần start (ngay + lên lịch)");
  // Đoạn cũ PHẢI được stop trên đồng hồ audio đúng giờ (5,4+0,08).
  assert.ok(f.stopped.some((s) => Math.abs(s.when - 5.48) < 1e-9), `đoạn cũ stop(5,48) trên đồng hồ audio (stopped=${JSON.stringify(f.stopped)})`);
  await sleepMs(800);
  assert.equal(f.sources[0].disconnectCalls, 0, "đoạn cũ KHÔNG bị disconnect sau 800 ms wall (bản cũ: 1)");
  assert.equal(f.gains[0].disconnectCalls, 0, "gain cũ KHÔNG bị disconnect sau 800 ms wall (bản cũ: 1)");
});

await okAsync("H: playSegmentAt fade=0 — wall-clock vượt delayMs cũ, đoạn cũ KHÔNG bị disconnect", async () => {
  const { ReverseAudioPlayer } = await import("./reverseAudio.ts");
  const ch = new Float32Array(10 * SR);
  for (let i = 0; i < ch.length; i++) ch[i] = i % 997;
  const decoded = fakeBuffer([ch], SR);
  const f = makeFakeCtxAheadTracked(decoded, SR);
  const p = new ReverseAudioPlayer(f.ctx, {});
  assert.equal(await p.loadReversed(new ArrayBuffer(8)), true, "loadReversed ok");
  f.setNow(5);
  assert.equal(p.playSegment(0, 0.5, 1, 1, 0.08), true, "playSegment đoạn đầu ok");
  // Nhánh fadeSec=0: bản cũ delayMs =
  // ceil((5,4−5+0,02)×1000)+50 = 470 ms wall. Chờ 750 ms wall.
  assert.equal(p.playSegmentAt(0, 0.5, 1, 1, 5.4, 0), true, "playSegmentAt fade=0 lên lịch ok");
  assert.ok(f.stopped.some((s) => Math.abs(s.when - 5.42) < 1e-9), `đoạn cũ stop(5,42) trên đồng hồ audio (stopped=${JSON.stringify(f.stopped)})`);
  await sleepMs(750);
  assert.equal(f.sources[0].disconnectCalls, 0, "đoạn cũ KHÔNG bị disconnect sau 750 ms wall (bản cũ: 1)");
  assert.equal(f.gains[0].disconnectCalls, 0, "gain cũ KHÔNG bị disconnect sau 750 ms wall (bản cũ: 1)");
});

await okAsync("I: guard hồi quy — setTimeout LÀNH trong playSegment vẫn ngắt đoạn cũ sau fade", async () => {
  const { ReverseAudioPlayer } = await import("./reverseAudio.ts");
  const ch = new Float32Array(10 * SR);
  for (let i = 0; i < ch.length; i++) ch[i] = i % 997;
  const decoded = fakeBuffer([ch], SR);
  const f = makeFakeCtxAheadTracked(decoded, SR);
  const p = new ReverseAudioPlayer(f.ctx, {});
  assert.equal(await p.loadReversed(new ArrayBuffer(8)), true, "loadReversed ok");
  f.setNow(5);
  assert.equal(p.playSegment(0, 0.5, 1, 1, 0.08), true, "playSegment đoạn đầu ok");
  // Đoạn mới bắt đầu NGAY cùng tick (crossfade 0,08): đoạn cũ mờ ra
  // rồi disconnect sau ceil(80)+50 = 130 ms wall — timer này LÀNH
  // (ngắt sớm không nghe thấy vì đoạn mới đã phát) nên PHẢI CÒN.
  assert.equal(p.playSegment(0, 0.5, 1, 1, 0.08), true, "playSegment đoạn hai ok");
  await sleepMs(400);
  assert.equal(f.sources[0].disconnectCalls, 1, "đoạn cũ ĐƯỢC disconnect sau fade (timer lành còn nguyên)");
  assert.equal(f.gains[0].disconnectCalls, 1, "gain cũ ĐƯỢC disconnect sau fade (timer lành còn nguyên)");
});

console.log(`reverseAudio262P3: ${pass} test PASS`);
