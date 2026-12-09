// playfalse-trigger256.test.ts — P4-256: TEST ÉP TRIGGER playFalse (fix (A)).
// Mục tiêu: chứng minh hoặc bác bỏ fix (A) (clamp C3-loop, +2 dòng
// reverseAudioWiring.ts:589-590, đợt 242) bằng trigger THẬT — ép wiring
// vào đúng hình học đã gây hit ở đợt 241 (ph đóng băng ~270,5x, rebuild
// hoàn tất GIỮA HOLD, đoạn active bắt đầu TRƯỚC lúc trigger rebuild).
//
// Chạy bằng code THẬT 100% (ReverseAudioWiring + ReverseAudioPlayer thật);
// chỉ ctx/fetch là fake theo mẫu reverseAudio202P3.test.ts (fakeBuffer +
// makeFakeCtx). Không sửa code sản phẩm.
//
// Hình học ép (đã tính trước, xem LIMITS P4-256 §6):
// - Clip 300,64 s, sr=1000 (buffer fake 300.640 mẫu), phát ngược từ
//   source 285,73 s, bước tick 0,17 s ctxT / 0,17 s source (1×).
// - decodeAudioData lần đầu ngủ 4,55 s wall → lastDecodeMs ≈ 4550 →
//   preloadSec = max(15 [sàn], 3×4,55+1) = 15 → ngưỡng trigger rebuild
//   = wStart(256,73) + 15 = 270,73.
// - Trigger rebuild tại tick n=89 (ctxT 15,13, source 270,6 — đúng mép
//   270,6): cửa sổ mới [240,6, 270,6], base = 30040 mẫu. Tick này là
//   KEEP tick (đoạn active mới chạy 0,17 s, chưa tới vùng overlap) nên
//   tickEntry KHÔNG re-sync đoạn — đoạn giữ nguyên offset cũ.
// - Đoạn active lúc trigger: bắt đầu ctxT 14,96, offset 29870 — NGOÀI
//   cửa sổ mới dưới 170 mẫu (0,17 s).
// - Freeze playhead tại 270,6 (lặp đúng giá trị tick trước) → hold;
//   rebuild hoàn tất trong microtask sau tick trigger (cache hit) → cửa
//   sổ mới đã về TRƯỚC khi đoạn hết hạn (ctxT 15,46).
// - C3-loop tại hold tick ctxT ≥ 15,36: clamp 29870→30040 (playClamped
//   +1), playSegment(30040) thành công (playOk +1, holdLoopRestart +1),
//   playFalse giữ 0.
// - DẤU VÂN TAY (fingerprint): trong CÙNG 1 hold tick: ΔplayClamped=+1
//   VÀ ΔholdLoopRestart=+1 VÀ ΔplayOk=+1 VÀ ΔplayFalse=0, tại ph=270,6.
// - BÀI HỌC lần chạy 1 (06:09Z): bước 0,31 s làm trigger rơi vào đúng
//   tick restart (đoạn re-sync về đúng mép, playClamped=0) — bước 0,17 s
//   sửa đúng chỗ này (trigger = keep tick).
//
// Đối chứng (control) kèm theo:
//  (U) Player độc lập, cửa sổ [240,6, 270,6]: playSegment(29870) → false
//      (không có clamp thì C3-loop đếm playFalse), playSegment(30040)
//      → true.
//  (N) Kịch bản âm: sau tick trigger, chạy thêm 1 tick moving
//      (ctxT +0,34, source −0,34) để tickEntry re-sync đoạn về trong
//      cửa sổ (restart), rồi mới freeze → hold replay playClamped Δ=0
//      (fingerprint đặc thù cho rebuild-hoàn-tất-GIỮA-hold).
//
// Cách chạy: node scripts/playfalse256-run.mjs (esbuild bundle + node).
// Exit 0 nếu fingerprint nổ (fix ĐÃ kiểm chứng) HOẶC nếu kịch bản chạy
// đúng mà fingerprint không nổ (kết quả âm trung thực — in rõ lý do);
// exit 2 nếu kịch bản sai tiền điều kiện (phase lệch) — cần chỉnh lại.
import assert from "node:assert/strict";
import {
  ReverseAudioPlayer,
  type ReversedAudioBufferLike,
  type ReversedAudioContextLike,
} from "../apps/web/src/lib/reverseAudio.ts";
import {
  ReverseAudioWiring,
  type ReverseAudioWiringEntry,
} from "../apps/web/src/lib/reverseAudioWiring.ts";

const DUR = 300.64;
const SR = 1000;
const S0 = 285.73;
const STEP = 0.17;
const N_TRIGGER = 89; // tick trigger kỳ vọng (ctxT 15,13, source 270,6)
const FIRST_DECODE_SLEEP_MS = 4550;

function fakeBuffer(channels: Float32Array[], sampleRate = 1000): ReversedAudioBufferLike {
  return {
    numberOfChannels: channels.length,
    length: channels[0]?.length ?? 0,
    sampleRate,
    duration: (channels[0]?.length ?? 0) / sampleRate,
    getChannelData: (ch: number) => channels[ch],
  };
}

interface RecSrc {
  stopWhens: number[];
  startOffsets: number[];
  startDurs: number[];
  rate: number;
}
function makeFakeCtx(decoded: ReversedAudioBufferLike): {
  ctx: ReversedAudioContextLike;
  sources: RecSrc[];
  setNow: (t: number) => void;
  decodeCalls: () => number;
} {
  const sources: RecSrc[] = [];
  let now = 0;
  let calls = 0;
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
  const ctx = {
    sampleRate: SR,
    get currentTime() {
      return now;
    },
    state: "running",
    destination: {},
    decodeAudioData: async () => {
      calls++;
      if (calls === 1) await sleep(FIRST_DECODE_SLEEP_MS);
      return decoded;
    },
    createBuffer: (ch: number, len: number, sr: number) => {
      const arrs = Array.from({ length: ch }, () => new Float32Array(len));
      return fakeBuffer(arrs, sr);
    },
    createBufferSource: () => {
      const rec: RecSrc = { stopWhens: [], startOffsets: [], startDurs: [], rate: 1 };
      sources.push(rec);
      const src = {
        buffer: null as ReversedAudioBufferLike | null,
        playbackRate: { value: 1 },
        connect: () => {},
        disconnect: () => {},
        start: (_w?: number, o?: number, d?: number) => {
          rec.startOffsets.push(o ?? 0);
          rec.startDurs.push(d ?? 0);
          rec.rate = src.playbackRate.value;
        },
        stop: (w?: number) => {
          rec.stopWhens.push(w ?? 0);
        },
      };
      return src;
    },
    createGain: () => {
      return {
        gain: {
          value: 1,
          setTargetAtTime: () => {},
          linearRampToValueAtTime: () => {},
        },
        connect: () => {},
        disconnect: () => {},
      };
    },
    resume: async () => {},
  } as unknown as ReversedAudioContextLike;
  return { ctx, sources, setNow: (t: number) => { now = t; }, decodeCalls: () => calls };
}

const tick = () => new Promise((r) => setTimeout(r, 0));
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function entry(sourceTimeSec: number): ReverseAudioWiringEntry {
  return {
    clipKey: "clip1", url: "blob:audio1", sourceDurationSec: DUR,
    sourceTimeSec, gain: 1, speed: 1,
  };
}
type C = Record<string, number>;
const counters = (w: ReverseAudioWiring): C =>
  w.debugSnapshot().counters as unknown as C;
// Base cửa sổ hiện tại (mẫu tuyệt đối) = (DUR − windowEndSec) × SR.
const windowBase = (w: ReverseAudioWiring): number => {
  const win = w.debugSnapshot().windows[0];
  return Math.round((DUR - win.windowEndSec) * SR);
};
async function waitLoaded(w: ReverseAudioWiring): Promise<void> {
  for (let i = 0; i < 600; i++) {
    if (w.loadedCount === 1) return;
    await sleep(50);
  }
  throw new Error(`load không xong sau 30 s wall (loadedCount=${w.loadedCount})`);
}
async function waitRebuild(w: ReverseAudioWiring, want: number): Promise<void> {
  for (let i = 0; i < 100; i++) {
    if ((counters(w).windowRebuilds ?? 0) >= want) return;
    await tick();
  }
  throw new Error(`rebuild ${want} không hoàn tất sau 100 microtask`);
}

// Theo dõi offset TUYỆT ĐỐI của đoạn mới nhất: playSegment ghi
// startOffset TƯƠNG ĐỐI trong cửa sổ (relStart/sr) nên phải cộng base
// của cửa sổ ĐANG CÓ LÚC GỌI (base trước tick, vì rebuild chỉ xong sau
// tick ở microtask).
function trackSegAbs(
  sources: RecSrc[],
  baseBefore: number,
  prevCount: number,
): { abs: number | null; count: number } {
  const count = sources.length;
  if (count === prevCount) return { abs: null, count };
  for (let i = count - 1; i >= 0; i--) {
    if (sources[i].startOffsets.length > 0) {
      const rel = sources[i].startOffsets[sources[i].startOffsets.length - 1];
      return { abs: Math.round(rel * SR) + baseBefore, count };
    }
  }
  return { abs: null, count };
}

// ---- Kịch bản chính: ép trigger tại mép 270,6 ----
async function mainScenario(): Promise<{
  fingerprint: boolean;
  fingerprintTick: { ctxT: number; pc: number; po: number; hlr: number; pf: number } | null;
  pre: { segStart: number | null; newBase: number; outsideBy: number | null; triggerCtxT: number; triggerSource: number; preloadSec: number };
  end: C;
  trace: string[];
}> {
  const trace: string[] = [];
  const decoded = fakeBuffer([new Float32Array(Math.round(DUR * SR))], SR);
  const f = makeFakeCtx(decoded);
  const w = new ReverseAudioWiring(f.ctx, {}, async () => new ArrayBuffer(8));
  f.setNow(0);
  w.tick(S0, [entry(S0)]);
  await waitLoaded(w);
  const win0 = w.debugSnapshot().windows[0];
  trace.push(
    `load xong: window=[${win0.windowStartSec}, ${win0.windowEndSec}] ` +
    `lastDecodeMs=${win0.lastDecodeMs} preloadSec=${win0.preloadSec} ` +
    `decodeCalls=${f.decodeCalls()}`,
  );
  const preloadSec = win0.preloadSec;
  let triggerCtxT = -1;
  let triggerSource = -1;
  let newBase = -1;
  let lastSegAbs: number | null = null;
  let srcCount = 0;
  for (let n = 1; n <= N_TRIGGER; n++) {
    const ctxT = +(STEP * n).toFixed(4);
    const src = +(S0 - STEP * n).toFixed(4);
    f.setNow(ctxT);
    const rbBefore = counters(w).windowRebuilds ?? 0;
    const baseBefore = windowBase(w);
    w.tick(src, [entry(src)]);
    const t = trackSegAbs(f.sources, baseBefore, srcCount);
    srcCount = t.count;
    if (t.abs !== null) lastSegAbs = t.abs;
    await tick();
    const snap = w.debugSnapshot();
    const win = snap.windows[0];
    const c = counters(w);
    const triggeredNow = win.rebuilding || (c.windowRebuilds ?? 0) !== rbBefore;
    if (ctxT >= 14 || triggeredNow) {
      trace.push(
        `n=${n} ctxT=${ctxT} src=${src} rb=${c.windowRebuilds} ` +
        `rebuilding=${win.rebuilding} win=[${win.windowStartSec}, ${win.windowEndSec}] ` +
        `pc=${c.playClamped} po=${c.playOk} hlr=${c.holdLoopRestart} pf=${c.playFalse} ` +
        `segStartAbs=${lastSegAbs}`,
      );
    }
    if (triggeredNow && triggerCtxT < 0) {
      triggerCtxT = ctxT;
      triggerSource = src;
    }
    if (n === N_TRIGGER) {
      await waitRebuild(w, 1);
      const winAfter = w.debugSnapshot().windows[0];
      newBase = Math.round((DUR - winAfter.windowEndSec) * SR);
      trace.push(
        `rebuild xong: win=[${winAfter.windowStartSec}, ${winAfter.windowEndSec}] ` +
        `baseMoi=${newBase} windowRebuilds=${counters(w).windowRebuilds}`,
      );
    }
  }
  const segStart = lastSegAbs;
  const outsideBy = segStart === null ? null : newBase - segStart;
  trace.push(`tien-dieu-kien: segStart=${segStart} baseMoi=${newBase} outsideBy=${outsideBy} triggerCtxT=${triggerCtxT} triggerSource=${triggerSource}`);
  if (triggerCtxT < 0 || outsideBy === null || outsideBy <= 0) {
    return {
      fingerprint: false, fingerprintTick: null,
      pre: { segStart, newBase, outsideBy, triggerCtxT, triggerSource, preloadSec },
      end: counters(w), trace,
    };
  }
  // Freeze tại đúng source trigger (270,6), hold tick bước 0,05 s.
  let fingerprintTick: { ctxT: number; pc: number; po: number; hlr: number; pf: number } | null = null;
  const snap4 = (c: C) => ({ pc: c.playClamped, po: c.playOk, hlr: c.holdLoopRestart, pf: c.playFalse });
  let prev = snap4(counters(w));
  for (let i = 1; i <= 60; i++) {
    const ctxT = +(triggerCtxT + 0.05 * i).toFixed(4);
    f.setNow(ctxT);
    w.tick(triggerSource, [entry(triggerSource)]);
    await tick();
    const c = counters(w);
    const dPc = c.playClamped - prev.pc;
    const dPo = c.playOk - prev.po;
    const dHlr = c.holdLoopRestart - prev.hlr;
    const dPf = c.playFalse - prev.pf;
    if (dPc !== 0 || dPo !== 0 || dHlr !== 0 || dPf !== 0) {
      trace.push(
        `hold ctxT=${ctxT} dPc=${dPc} dPo=${dPo} dHlr=${dHlr} dPf=${dPf} ` +
        `pc=${c.playClamped} po=${c.playOk} hlr=${c.holdLoopRestart} pf=${c.playFalse}`,
      );
    }
    if (dPc === 1 && dHlr === 1 && dPo === 1 && dPf === 0) {
      fingerprintTick = { ctxT, pc: c.playClamped, po: c.playOk, hlr: c.holdLoopRestart, pf: c.playFalse };
      break;
    }
    if (dPf !== 0) break; // playFalse nổ — fix KHÔNG làm việc, dừng để báo.
    prev = snap4(c);
  }
  return {
    fingerprint: fingerprintTick !== null, fingerprintTick,
    pre: { segStart, newBase, outsideBy, triggerCtxT, triggerSource, preloadSec },
    end: counters(w), trace,
  };
}

// ---- Đối chứng âm: 1 tick moving sau trigger rồi mới freeze ----
async function negativeControl(): Promise<{ pcDelta: number; hlrDelta: number; pfEnd: number; trace: string[] }> {
  const trace: string[] = [];
  const decoded = fakeBuffer([new Float32Array(Math.round(DUR * SR))], SR);
  const f = makeFakeCtx(decoded);
  const w = new ReverseAudioWiring(f.ctx, {}, async () => new ArrayBuffer(8));
  f.setNow(0);
  w.tick(S0, [entry(S0)]);
  await waitLoaded(w);
  let lastSegAbs: number | null = null;
  let srcCount = 0;
  for (let n = 1; n <= N_TRIGGER; n++) {
    const ctxT = +(STEP * n).toFixed(4);
    const src = +(S0 - STEP * n).toFixed(4);
    f.setNow(ctxT);
    const baseBefore = windowBase(w);
    w.tick(src, [entry(src)]);
    const t = trackSegAbs(f.sources, baseBefore, srcCount);
    srcCount = t.count;
    if (t.abs !== null) lastSegAbs = t.abs;
    await tick();
  }
  await waitRebuild(w, 1);
  const before = counters(w);
  const trigCtxT = +(STEP * N_TRIGGER).toFixed(4);
  const trigSrc = +(S0 - STEP * N_TRIGGER).toFixed(4);
  // 1 tick moving (+0,34 ctxT, −0,34 source) để tickEntry re-sync đoạn
  // về trong cửa sổ (restart — elapsed 0,51 ≥ 0,5).
  const moveCtxT = +(trigCtxT + 0.34).toFixed(4);
  const moveSrc = +(trigSrc - 0.34).toFixed(4);
  f.setNow(moveCtxT);
  const baseBefore = windowBase(w);
  w.tick(moveSrc, [entry(moveSrc)]);
  const t2 = trackSegAbs(f.sources, baseBefore, srcCount);
  if (t2.abs !== null) lastSegAbs = t2.abs;
  await tick();
  const afterMove = counters(w);
  trace.push(
    `sau 1 tick moving: segStartAbs=${lastSegAbs} ` +
    `pc ${before.playClamped}->${afterMove.playClamped} ` +
    `po ${before.playOk}->${afterMove.playOk}`,
  );
  const pc0 = afterMove.playClamped;
  const hlr0 = afterMove.holdLoopRestart;
  for (let i = 1; i <= 60; i++) {
    const ctxT = +(moveCtxT + 0.05 * i).toFixed(4);
    f.setNow(ctxT);
    w.tick(moveSrc, [entry(moveSrc)]);
    await tick();
  }
  const end = counters(w);
  trace.push(
    `hold xong: pc ${pc0}->${end.playClamped} (delta ${end.playClamped - pc0}), ` +
    `hlr ${hlr0}->${end.holdLoopRestart} (delta ${end.holdLoopRestart - hlr0}), pf=${end.playFalse}`,
  );
  return { pcDelta: end.playClamped - pc0, hlrDelta: end.holdLoopRestart - hlr0, pfEnd: end.playFalse, trace };
}

// ---- Đối chứng đơn vị: player trần, cửa sổ [240,6, 270,6] ----
async function unitControl(): Promise<{ segOutsideFalse: boolean; segClampedTrue: boolean; base: number }> {
  const decoded = fakeBuffer([new Float32Array(Math.round(DUR * SR))], SR);
  const f = makeFakeCtx(decoded);
  const p = new ReverseAudioPlayer(f.ctx, {});
  const okLoad = await p.loadReversedWindow(new ArrayBuffer(8), 240.6, 30, 600);
  assert.equal(okLoad, true, "loadReversedWindow [240,6, 270,6] phải true");
  const base = p.windowBaseSampleAbs;
  const segOutsideFalse = p.playSegment(29870, 0.5, 1, 1) === false;
  const segClampedTrue = p.playSegment(30040, 0.5, 1, 1) === true;
  return { segOutsideFalse, segClampedTrue, base };
}

const main = await mainScenario();
console.log("=== KICH BAN CHINH (ep trigger, mep 270,6) ===");
for (const line of main.trace) console.log("  " + line);
console.log(`  TIEN-DIEU-KIEN: segStart=${main.pre.segStart} baseMoi=${main.pre.newBase} outsideBy=${main.pre.outsideBy} triggerCtxT=${main.pre.triggerCtxT} triggerSource=${main.pre.triggerSource} preloadSec=${main.pre.preloadSec}`);
if (main.fingerprintTick) {
  console.log(`  FINGERPRINT: NO tai ctxT=${main.fingerprintTick.ctxT} ph=${main.pre.triggerSource} (pc=${main.fingerprintTick.pc} po=${main.fingerprintTick.po} hlr=${main.fingerprintTick.hlr} pf=${main.fingerprintTick.pf})`);
} else {
  console.log(`  FINGERPRINT: KHONG NO (end pc=${main.end.playClamped} po=${main.end.playOk} hlr=${main.end.holdLoopRestart} pf=${main.end.playFalse})`);
}

const neg = await negativeControl();
console.log("=== DOI CHUNG AM (1 tick moving sau trigger roi freeze) ===");
for (const line of neg.trace) console.log("  " + line);

const unit = await unitControl();
console.log("=== DOI CHUNG DON VI (player tran, cua so [240,6, 270,6]) ===");
console.log(`  base=${unit.base} playSegment(29870)=${unit.segOutsideFalse ? "false (dung)" : "true (SAI)"} playSegment(30040)=${unit.segClampedTrue ? "true (dung)" : "false (SAI)"}`);

const unitOk = unit.segOutsideFalse && unit.segClampedTrue && unit.base === 30040;
const negOk = neg.pcDelta === 0 && neg.hlrDelta > 0 && neg.pfEnd === 0;
console.log(`=== KET LUAN: fingerprint=${main.fingerprint ? "CO" : "KHONG"} unitControl=${unitOk ? "OK" : "FAIL"} negativeControl=${negOk ? "OK" : "FAIL"}`);
if (main.fingerprint && unitOk && negOk) {
  console.log("VERDICT: FIX (A) DA KIEM CHUNG — clamp C3-loop no dung luc trigger that, playFalse giu 0");
  process.exit(0);
}
if (!main.fingerprint && main.pre.outsideBy !== null && main.pre.outsideBy > 0) {
  console.log("VERDICT: FIX (A) CHUA KIEM CHUNG — tien-dieu-kien dung nhung fingerprint khong no (can xem lai so lieu tren)");
  process.exit(0);
}
console.log("VERDICT: KICH BAN LOI — tien-dieu-kien sai (phase lech hoac trigger khong no), can chinh lai kich ban");
process.exit(2);
