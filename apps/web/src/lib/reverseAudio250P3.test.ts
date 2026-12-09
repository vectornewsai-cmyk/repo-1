// reverseAudio250P3.test.ts — Đợt 250 P3: TEST ÉP TRIGGER playFalse (nợ sửa §7.4-242).
//
// BỐI CẢNH: 13 hit playFalse qua 231–241, tất cả tại ph 270,5 / 270,5333 —
// mép dưới cửa sổ [270,6, 300,16]. Cơ chế (§7.3-241): nhánh C3-LOOP (i)
// trong tickInner lặp lại đoạn đang phát mà KHÔNG clamp segStartSample
// về mép cửa sổ (nhánh (ii)/(iii) đã clamp từ 198/199); khi cửa sổ
// rebuild (rb 1→2) hoàn tất giữa lúc playhead đóng băng, đoạn đang lặp
// rơi ra ngoài cửa sổ mới → playSegment false 1 lần (playFalse+1), rồi
// nhánh hold (ii) clamp + phát lại trong cùng tick (chữ ký 241:
// pf+1, hbr+1, po+1, pc+1 trong CÙNG mẫu, hlr KHÔNG đổi).
//
// FIX (A) đợt 242 (parent DUYỆT (l)-241): +2 dòng clamp ở nhánh (i)
// (reverseAudioWiring.ts:587–590). Đợt 242: playFalse 0 hit — NHƯNG
// clamp (i) KHÔNG hề nổ tại mép 270,6 (39 lần clamp đều ở mép trên
// 300,1–300,5, nhánh (iii)); 3 lần tái diễn đúng mép (a idx 1226,
// c idx 1294, d idx 1317) đều lặp thành công luôn vì đoạn nằm TRONG
// cửa sổ mới. Hiệu quả của fix tại mép CHƯA được chứng minh (§7.3-242).
// ĐỢT 250 — GUARD ĐÚNG (A) GỐC (parent QUYẾT (k)-242, F-242-P4-4):
// dạng rút gọn đợt 242 LỆCH (A) (không guard tươi ≤3 s, không gate
// khoảng cách ≤1 s) — nay bổ sung cả hai guard + nhánh skip khi ngoài
// > 1 s (KHÔNG gọi playSegment, KHÔNG đếm playFalse). Test này chạy
// lại trên bản fix ĐÃ CÓ GUARD (kịch bản A/B không đổi kỳ vọng).
// ĐỢT 250 — NHÁNH SKIP > 1 s: P3-250 đã thử ép trigger trực tiếp và
// CHỨNG MINH BẰNG LẬP LUẬN + ĐO RẰNG NHÁNH NÀY KHÔNG THỂ NỔ QUA
// ĐƯỜNG HOLD (i) TRONG HÌNH HỌC THẬT (đoạn 0,5 s + dung sai drift
// 0,12 s < cổng 1 s — xem KỊCH BẢN C dưới): đoạn đang lặp tại tick
// hold luôn bắt đầu trong vòng 0,5 s nguồn trước ph đóng băng (hết
// hạn là re-sync/restart-exact ngay), cộng dung sai 0,12 s → độ cũ
// tối đa ≈ 0,62 s < 1 s; mọi bước nhảy ph > 0,12 s đều bị tickEntry
// re-sync ngay trong chính tick nhảy (không bao giờ tới hold với đoạn
// cũ). Nhánh skip chỉ là phòng thủ cho trường hợp hình học lạ ngoài
// driver (vd seek trong lúc hold). Kịch bản C kiểm phía CÒN LẠI của
// cổng: ngoài 0,3 s (gần cực đại đạt được sạch qua đường hold: đi
// xuống 9 tick = 0,3 s ctx, chưa chạm restart-exact ở 0,4 s) vẫn phải
// CLAMP (pc+1), không skip, không false — tổng qua 2 lần lặp (i):
// pc=1, po=2, hlr=2, pf=0, hbr=0.
//
// TEST NÀY ÉP TRIGGER BẰNG PLAYER MOCK (fake ctx 1000 Hz, như test 198):
// lái wiring thật + player thật qua tick() công khai, ép đúng hình học
// đợt 241 — đoạn đang lặp có segStartSample nằm NGOÀI cửa sổ mới đúng
// lúc rebuild rb 1→2 hoàn tất giữa ph đóng băng:
//   - duration 300,64 s (như longA thật: stts khai 300,64), sr 1000 Hz.
//   - Cửa sổ đầu [270,6, 300,6] (load lúc source 300,6); preload luôn
//     15 s (sàn adaptivePreloadSec — decode fake tức thì).
//   - Rebuild 1 kích lúc source < 285,6 → cửa sổ [255,5667, 285,5667].
//   - Ép đoạn bắt đầu đúng tại source 270,6 (nhảy ctxT +10 s để buộc
//     restart — đoạn cũ hết hạn chắc chắn): segStartSample = 30040.
//   - Rebuild 2 kích lúc source < 270,5667 (tức tick 270,5333) → cửa
//     sổ mới [240,5333, 270,5333]; đoạn 30040 nằm DƯỚI mép dưới mới
//     (base 30107) đúng 67 mẫu = 0,067 s — đúng lệch 0,0667 s (2 khung
//     30 fps) của 3 hit đợt 241 (ph 270,5333 so với mép 270,6).
//   - Đóng băng ph ở 270,5333; rebuild 2 hoàn tất giữa lúc đóng băng;
//     tick hold khi đoạn hết hạn → nhánh (i) nổ.
// KỲ VỌNG (fix A): playClamped +1, playOk +1, holdLoopRestart +1,
// playFalse +0, holdBranchRestart +0; đoạn phát có relStart = 0
// (đã clamp về mép dưới cửa sổ). Lần lặp (i) thứ hai: clamp +0.
// ĐỐI CHỨNG (bản wiring TRƯỚC fix — xem ab-nofix250.mjs): cùng kịch
// bản phải cho đúng chữ ký 241: pf+1, hbr+1, po+1, pc+1 trong cùng
// tick, hlr +0. (Kiểm chứng này chạy ngoài file test, bằng bản copy
// wiring đã gỡ 4 dòng fix — KHÔNG động vào code fix trong repo.)
//
// KỊCH BẢN B (đối chứng 242): đoạn bắt đầu tại 270,5 (TRONG cửa sổ
// mới — relStart +33) rồi đóng băng ở ph 270,5 (như d-242 idx 1317):
// (i) lặp thành công, clamp +0 — chứng minh test phân biệt được
// trong/ngoài cửa sổ (không phải clamp bừa).
//
// Chạy: node --experimental-strip-types apps/web/src/lib/reverseAudio250P3.test.ts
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

console.log(`reverseAudio250P3: ${pass} test PASS`);
