// audioEngine212P2.test.ts — Đợt 212 P2 (Audio Mixer — preview + UI) + Đợt 213 P2:
//   Đợt 212: StereoPannerNode per-element, bus riêng từng track (meter
//     per-track), tách stereo L/R bằng ChannelSplitterNode sau master.
//   Đợt 213: StereoPannerNode BỊ THAY bằng balance pan gain-based
//     (quyết (d1) §14.2-212: GIỮ balance, preview theo render) —
//     upmix (GainNode channelCount 2 explicit) → splitter(2) → gainL/R
//     (balancePanGains × upmixFactor) → merger(2); probe mono/stereo
//     bằng 2 analyser tap src. Các assert panner cũ được thay bằng
//     assert balance; assert helpers (clampPan/effectivePan/...) giữ nguyên.
// Chạy bằng Node type-stripping (không cần browser, không cần bundler):
//   node --experimental-strip-types apps/web/src/lib/audioEngine212P2.test.ts
// (chạy từ gốc repo để alias @repo-1/video-spec resolve qua node_modules).
// Mock AudioContext ghi lại connect/disconnect + giá trị gain, không cần
// Web Audio thật. Luật balance thật (chuỗi node + hệ số) đo bằng
// OfflineAudioContext trên Chromium — xem balance-213.mjs.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { AudioEngine, updateMonoProbe, type MonoProbe } from "./audioEngine.ts";
import {
  clampPan,
  effectivePan,
  validatePan,
  effectiveTrackMuted,
  balancePanGains,
  MONO_UPMIX_GAIN,
} from "@repo-1/video-spec";

const require = createRequire(import.meta.url);
// panGains render (P1, audiomix.js — CommonJS) để đối chiếu chéo:
// preview balancePanGains phải bằng render panGains ở mọi pan ≠ 0.
const { panGains: renderPanGains } = require(
  "../../../../server/render/src/audiomix.js",
) as {
  panGains: (pan: number) => { left: number; right: number };
};

let pass = 0;
function ok(name: string, fn: () => void): void {
  try {
    fn();
    pass++;
    console.log(`  ✓ ${name}`);
  } catch (e) {
    console.error(`  ✗ ${name}: ${(e as Error).message}`);
    process.exitCode = 1;
  }
}
function approx(actual: number, expected: number, eps = 1e-9): void {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `kỳ vọng ${expected}, nhận ${actual}`,
  );
}

type AnyNode = Record<string, unknown> & {
  name: string;
  connects: { target: unknown; output?: number; input?: number }[];
  disconnects: number;
  connect(target?: unknown, output?: number, input?: number): void;
  disconnect(): void;
};
function mockNode(name: string): AnyNode {
  const n = {
    name,
    connects: [] as { target: unknown; output?: number; input?: number }[],
    disconnects: 0,
    connect(target?: unknown, output?: number, input?: number) {
      // Chỉ ghi input khi có (giữ deepEqual cũ cho connect 2 tham số).
      const rec: { target: unknown; output?: number; input?: number } = { target, output };
      if (input !== undefined) rec.input = input;
      n.connects.push(rec);
    },
    disconnect() {
      n.disconnects++;
    },
  } as unknown as AnyNode;
  return n;
}
function mockParam(value = 0): { value: number; calls: number[]; setTargetAtTime(v: number): void } {
  const p = {
    value,
    calls: [] as number[],
    setTargetAtTime(v: number) {
      p.calls.push(v);
    },
  };
  return p;
}

interface MockCtx {
  gains: AnyNode[];
  analysers: AnyNode[];
  splitters: AnyNode[];
  mergers: AnyNode[];
  sourced: Set<object>;
  state: string;
  currentTime: number;
  destination: object;
  createGain(): AnyNode;
  createBiquadFilter(): AnyNode;
  createDynamicsCompressor(): AnyNode;
  createAnalyser(): AnyNode;
  createChannelSplitter(n: number): AnyNode;
  createChannelMerger(n: number): AnyNode;
  createMediaElementSource(el: unknown): AnyNode;
  resume(): Promise<void>;
  close(): Promise<void>;
}
function mockCtx(): MockCtx {
  const ctx: MockCtx = {
    gains: [],
    analysers: [],
    splitters: [],
    mergers: [],
    sourced: new Set(),
    state: "running",
    currentTime: 0,
    destination: {},
    createGain() {
      const n = mockNode("gain");
      n["gain"] = mockParam(1);
      ctx.gains.push(n);
      return n;
    },
    createBiquadFilter() {
      const n = mockNode("biquad");
      n["type"] = "";
      n["frequency"] = mockParam(0);
      n["gain"] = mockParam(0);
      return n;
    },
    createDynamicsCompressor() {
      const n = mockNode("comp");
      n["threshold"] = mockParam(0);
      n["ratio"] = mockParam(1);
      n["attack"] = mockParam(0);
      n["release"] = mockParam(0);
      return n;
    },
    createAnalyser() {
      const n = mockNode("analyser");
      n["fftSize"] = 2048;
      n["getByteTimeDomainData"] = () => {};
      // Đợt 213 P2 — probe RMS: test gán cannedRms, getFloatTimeDomainData
      // điền đều giá trị đó (RMS của mảng hằng = |giá trị|).
      n["cannedRms"] = 0;
      n["getFloatTimeDomainData"] = (buf: Float32Array) => {
        buf.fill(n["cannedRms"] as number);
      };
      ctx.analysers.push(n);
      return n;
    },
    createChannelSplitter(_n: number) {
      const n = mockNode("splitter");
      ctx.splitters.push(n);
      return n;
    },
    createChannelMerger(_n: number) {
      const n = mockNode("merger");
      ctx.mergers.push(n);
      return n;
    },
    createMediaElementSource(el: unknown) {
      if (ctx.sourced.has(el as object)) {
        const err = new Error("HTMLMediaElement already connected");
        err.name = "InvalidStateError";
        throw err;
      }
      ctx.sourced.add(el as object);
      return mockNode("src");
    },
    resume() {
      return Promise.resolve();
    },
    close() {
      return Promise.resolve();
    },
  };
  return ctx;
}

function mockEl(): HTMLMediaElement {
  return { volume: 1, muted: false } as unknown as HTMLMediaElement;
}

// --- §1. Helpers pan (video-spec/audio.ts) ---------------------------------
ok("clampPan: undefined/NaN → 0, kẹp [-1, 1]", () => {
  assert.equal(clampPan(undefined), 0);
  assert.equal(clampPan(NaN), 0);
  assert.equal(clampPan("x"), 0);
  assert.equal(clampPan(2), 1);
  assert.equal(clampPan(-2), -1);
  assert.equal(clampPan(-0.5), -0.5);
});

ok("effectivePan CỘNG rồi kẹp (không nhân)", () => {
  assert.equal(effectivePan(0, 0), 0);
  assert.equal(effectivePan(-0.5, 0), -0.5); // track 0 = không đổi (nhân sẽ ra 0 — sai)
  assert.equal(effectivePan(-0.5, -0.5), -1);
  assert.equal(effectivePan(0.8, 0.8), 1);
  assert.equal(effectivePan(undefined, -0.3), -0.3);
  assert.equal(effectivePan(-1, -1), -1); // nhân sẽ ra +1 (đảo chiều — sai)
  assert.equal(effectivePan(2, 0), 1); // đầu vào vượt biên vẫn kẹp
});

ok("validatePan: chỉ chặn ngoài [-1, 1] / không phải số", () => {
  assert.deepEqual(validatePan(undefined), []);
  assert.deepEqual(validatePan(-1), []);
  assert.deepEqual(validatePan(1), []);
  assert.equal(validatePan(2).length, 1);
  assert.equal(validatePan("x").length, 1);
});

ok("effectiveTrackMuted: muted thắng solo; solo câm track không solo", () => {
  assert.equal(effectiveTrackMuted({ muted: true, solo: true }, true), true);
  assert.equal(effectiveTrackMuted({ muted: false, solo: false }, true), true);
  assert.equal(effectiveTrackMuted({ muted: false, solo: true }, true), false);
  assert.equal(effectiveTrackMuted({ muted: false, solo: false }, false), false);
  assert.equal(effectiveTrackMuted(null, false), true);
});

ok("balancePanGains: equal-power, pan 0 → (1, 1) (không thêm hệ số)", () => {
  approx(balancePanGains(-1).left, 1);
  approx(balancePanGains(-1).right, 0);
  approx(balancePanGains(-0.5).left, Math.cos((0.5 * Math.PI) / 4));
  approx(balancePanGains(-0.5).right, Math.sin((0.5 * Math.PI) / 4));
  assert.deepEqual(balancePanGains(0), { left: 1, right: 1 });
  approx(balancePanGains(0.5).left, Math.cos((1.5 * Math.PI) / 4));
  approx(balancePanGains(0.5).right, Math.sin((1.5 * Math.PI) / 4));
  approx(balancePanGains(1).left, 0);
  approx(balancePanGains(1).right, 1);
  // Kẹp đầu vào vượt biên như panGains render.
  approx(balancePanGains(2).left, 0);
  approx(balancePanGains(2).right, 1);
  // Tổng công suất = 1 tại mọi pan ≠ 0 (equal-power).
  for (const p of [-1, -0.75, -0.25, 0.3, 0.8, 1]) {
    const g = balancePanGains(p);
    approx(g.left * g.left + g.right * g.right, 1);
  }
});

ok("balancePanGains == render panGains (audiomix.js) ở mọi pan ≠ 0", () => {
  for (const p of [-1, -0.75, -0.5, -0.25, 0.3, 0.5, 0.8, 1]) {
    const a = balancePanGains(p);
    const b = renderPanGains(p);
    approx(a.left, b.left, 1e-12);
    approx(a.right, b.right, 1e-12);
  }
  // Ngoại lệ CÓ CHỦ Ý ở pan 0: render không thêm filter (gain 1,1) còn
  // panGains(0) thuần = (0,7071, 0,7071) — preview dùng (1,1) để khớp
  // hành vi "không filter" của render, không dùng hệ số 0,7071.
  assert.deepEqual(balancePanGains(0), { left: 1, right: 1 });
  approx(renderPanGains(0).left, Math.SQRT1_2, 1e-12);
});

ok("MONO_UPMIX_GAIN = √½ ≈ 0,7071 (−3,01 dB)", () => {
  assert.equal(MONO_UPMIX_GAIN, Math.SQRT1_2);
  approx(MONO_UPMIX_GAIN, 0.7071, 0.0001);
});

ok("updateMonoProbe: ch1 có tín hiệu → stereo (khóa cứng)", () => {
  let s = updateMonoProbe({ state: "unknown", quietFrames: 0 }, 0.2, 0.2);
  assert.deepEqual(s, { state: "stereo", quietFrames: 0 });
  // Đã khóa stereo thì ch1 im cũng không về lại.
  s = updateMonoProbe(s, 0.2, 0);
  assert.equal(s.state, "stereo");
});

ok("updateMonoProbe: 10 frame ch0 có tín hiệu + ch1 im → mono", () => {
  let s: MonoProbe = { state: "unknown", quietFrames: 0 };
  for (let i = 1; i <= 9; i++) {
    s = updateMonoProbe(s, 0.2, 0.0001);
    assert.equal(s.state, "unknown");
    assert.equal(s.quietFrames, i);
  }
  s = updateMonoProbe(s, 0.2, 0.0001);
  assert.deepEqual(s, { state: "mono", quietFrames: 10 });
});

ok("updateMonoProbe: im lặng không kết luận mono; mono gặp ch1 → stereo", () => {
  let s: MonoProbe = { state: "unknown", quietFrames: 0 };
  for (let i = 0; i < 10; i++) s = updateMonoProbe(s, 0, 0);
  assert.deepEqual(s, { state: "unknown", quietFrames: 0 });
  // 9 frame yên rồi 1 frame im lặng → reset đếm, vẫn unknown.
  for (let i = 0; i < 9; i++) s = updateMonoProbe(s, 0.2, 0.0001);
  assert.equal(s.quietFrames, 9);
  s = updateMonoProbe(s, 0, 0);
  assert.deepEqual(s, { state: "unknown", quietFrames: 0 });
  // Mono mềm: ch1 xuất hiện → về stereo ngay.
  s = { state: "mono", quietFrames: 10 };
  s = updateMonoProbe(s, 0.2, 0.2);
  assert.equal(s.state, "stereo");
});

// --- §2. Engine: splitter L/R + balance chain + bus per-track --------------
ok("ensure() tạo splitter + analyser L/R; getStereoAnalysers đủ cả hai", () => {
  const ctx = mockCtx();
  const eng = new AudioEngine({ createContext: () => ctx as unknown as AudioContext });
  assert.equal(eng.ensure(), true);
  assert.equal(ctx.splitters.length, 1);
  // analysers: [0] master mono, [1] L, [2] R
  assert.equal(ctx.analysers.length, 3);
  const st = eng.getStereoAnalysers();
  assert.equal(st.left, ctx.analysers[1]);
  assert.equal(st.right, ctx.analysers[2]);
  // splitter nối kênh 0 → L, kênh 1 → R
  const sp = ctx.splitters[0];
  assert.deepEqual(sp.connects[0], { target: ctx.analysers[1], output: 0 });
  assert.deepEqual(sp.connects[1], { target: ctx.analysers[2], output: 1 });
});

ok("update() áp balance pan -1: gainL=1, gainR=0; merger nối bus track", () => {
  const ctx = mockCtx();
  const eng = new AudioEngine({ createContext: () => ctx as unknown as AudioContext });
  assert.equal(eng.ensure(), true);
  const el = mockEl();
  eng.update([{ el, gain: 1, pan: -1, trackId: "a1" }]);
  // gains: [0] master, [1] element gain, [2] upmix, [3] gainL, [4] gainR, [5] bus a1
  assert.equal(ctx.gains.length, 6);
  const upmix = ctx.gains[2];
  const gainL = ctx.gains[3];
  const gainR = ctx.gains[4];
  const busA = ctx.gains[5];
  const gainLParam = gainL["gain"] as { calls: number[] };
  const gainRParam = gainR["gain"] as { calls: number[] };
  assert.deepEqual(gainLParam.calls, [1]); // cos(0) × upmix 1
  assert.deepEqual(gainRParam.calls, [0]); // sin(0) × upmix 1
  // upmix nhân đôi mono: channelCount 2 explicit, gain 1.
  assert.equal(upmix["channelCount"], 2);
  assert.equal(upmix["channelCountMode"], "explicit");
  // Chuỗi nối: gain → upmix → splitter → gainL/R → merger → bus.
  assert.deepEqual(ctx.gains[1].connects, [{ target: upmix, output: undefined }]);
  assert.deepEqual(upmix.connects, [{ target: ctx.splitters[1], output: undefined }]);
  assert.deepEqual(ctx.splitters[1].connects, [
    { target: gainL, output: 0 },
    { target: gainR, output: 1 },
  ]);
  assert.deepEqual(gainL.connects, [{ target: ctx.mergers[0], output: 0, input: 0 }]);
  assert.deepEqual(gainR.connects, [{ target: ctx.mergers[0], output: 0, input: 1 }]);
  assert.deepEqual(ctx.mergers[0].connects, [{ target: busA, output: undefined }]);
  // bus nối vào master + tap analyser riêng; probe analysers fftSize 512.
  assert.equal(busA.connects.length, 2);
  assert.equal(busA.connects[0].target, ctx.gains[0]);
  assert.equal(eng.getTrackAnalyser("a1"), ctx.analysers[5]);
  assert.equal(ctx.analysers[3]["fftSize"], 512);
  assert.equal(ctx.analysers[4]["fftSize"], 512);
});

ok("update() pan -0.5 stereo: gainL/R = equal-power (không upmix)", () => {
  const ctx = mockCtx();
  const eng = new AudioEngine({ createContext: () => ctx as unknown as AudioContext });
  eng.ensure();
  const el = mockEl();
  eng.update([{ el, gain: 1, pan: -0.5, trackId: "a1" }]);
  const gainLParam = ctx.gains[3]["gain"] as { calls: number[] };
  const gainRParam = ctx.gains[4]["gain"] as { calls: number[] };
  approx(gainLParam.calls[0], Math.cos((0.5 * Math.PI) / 4));
  approx(gainRParam.calls[0], Math.sin((0.5 * Math.PI) / 4));
});

ok("update() pan 0: gainL/R = (1, 1) — không thêm hệ số (khớp render)", () => {
  const ctx = mockCtx();
  const eng = new AudioEngine({ createContext: () => ctx as unknown as AudioContext });
  eng.ensure();
  const el = mockEl();
  eng.update([{ el, gain: 1, pan: 0, trackId: "a1" }]);
  const gainLParam = ctx.gains[3]["gain"] as { calls: number[] };
  const gainRParam = ctx.gains[4]["gain"] as { calls: number[] };
  assert.deepEqual(gainLParam.calls, [1]);
  assert.deepEqual(gainRParam.calls, [1]);
});

ok("hai track khác nhau → hai bus + hai analyser riêng; cùng track → chung bus", () => {
  const ctx = mockCtx();
  const eng = new AudioEngine({ createContext: () => ctx as unknown as AudioContext });
  eng.ensure();
  const el1 = mockEl();
  const el2 = mockEl();
  const el3 = mockEl();
  eng.update([
    { el: el1, gain: 1, pan: 0, trackId: "a1" },
    { el: el2, gain: 1, pan: 0.5, trackId: "a2" },
    { el: el3, gain: 1, pan: 0, trackId: "a1" },
  ]);
  assert.equal(ctx.mergers.length, 3);
  // bus a1 tạo 1 lần cho 2 element (gains: master + 3 el gain + 3 upmix +
  // 3 gainL + 3 gainR + 2 bus = 15).
  assert.equal(ctx.gains.length, 15);
  const anA1 = eng.getTrackAnalyser("a1");
  const anA2 = eng.getTrackAnalyser("a2");
  assert.ok(anA1 && anA2 && anA1 !== anA2);
  assert.equal(eng.getTrackAnalyser("chua-co"), null);
  // pan 0.5 áp đúng cho element thứ hai (gains của el2: gain [6],
  // upmix [7], gainL [8], gainR [9] — el1 chiếm [1]-[4], bus a1 là [5]).
  const gainLParam2 = ctx.gains[8]["gain"] as { calls: number[] };
  approx(gainLParam2.calls[0], Math.cos((1.5 * Math.PI) / 4));
});

ok("đổi track của cùng element → merger ngắt + nối lại sang bus mới (1 lần)", () => {
  const ctx = mockCtx();
  const eng = new AudioEngine({ createContext: () => ctx as unknown as AudioContext });
  eng.ensure();
  const el = mockEl();
  eng.update([{ el, gain: 1, pan: 0, trackId: "a1" }]);
  const merger = ctx.mergers[0];
  assert.equal(merger.disconnects, 0);
  eng.update([{ el, gain: 1, pan: 0.2, trackId: "a2" }]);
  assert.equal(merger.disconnects, 1);
  assert.equal(merger.connects.length, 2);
  // lần nối thứ hai sang bus a2 (gains: master, el gain, upmix, gainL,
  // gainR, bus a1, bus a2).
  assert.equal(merger.connects[1].target, ctx.gains[6]);
  const gainLParam = ctx.gains[3]["gain"] as { calls: number[] };
  approx(gainLParam.calls[0], 1);
  approx(gainLParam.calls[1], Math.cos((1.2 * Math.PI) / 4));
});

ok("pan vượt biên bị kẹp về [-1, 1] trước khi áp", () => {
  const ctx = mockCtx();
  const eng = new AudioEngine({ createContext: () => ctx as unknown as AudioContext });
  eng.ensure();
  const el = mockEl();
  eng.update([{ el, gain: 1, pan: 2 }]);
  const gainLParam = ctx.gains[3]["gain"] as { calls: number[] };
  const gainRParam = ctx.gains[4]["gain"] as { calls: number[] };
  approx(gainLParam.calls[0], 0); // cos(π/2) ≈ 0
  approx(gainRParam.calls[0], 1); // sin(π/2) = 1
});

ok("không trackId → merger nối thẳng master (hành vi cũ)", () => {
  const ctx = mockCtx();
  const eng = new AudioEngine({ createContext: () => ctx as unknown as AudioContext });
  eng.ensure();
  const el = mockEl();
  eng.update([{ el, gain: 1, pan: -0.5 }]);
  const merger = ctx.mergers[0];
  assert.deepEqual(merger.connects, [{ target: ctx.gains[0], output: undefined }]);
});

ok("releaseElement ngắt merger + cụm balance", () => {
  const ctx = mockCtx();
  const eng = new AudioEngine({ createContext: () => ctx as unknown as AudioContext });
  eng.ensure();
  const el = mockEl();
  eng.update([{ el, gain: 1, pan: 0, trackId: "a1" }]);
  assert.equal(eng.releaseElement(el), true);
  assert.equal(ctx.mergers[0].disconnects, 1);
  assert.equal(ctx.gains[3].disconnects, 1); // gainL
  assert.equal(ctx.gains[4].disconnects, 1); // gainR
  assert.equal(eng.releaseElement(el), false);
});

// --- §3. Probe mono/stereo (analyser mock canned RMS) -----------------------
ok("probe: 10 frame ch0 có tín hiệu + ch1 im → mono, gain ×0,7071", () => {
  const ctx = mockCtx();
  const eng = new AudioEngine({ createContext: () => ctx as unknown as AudioContext });
  eng.ensure();
  const el = mockEl();
  eng.update([{ el, gain: 1, pan: -0.5, trackId: "a1" }]);
  // analysers: [0] master, [1] L, [2] R, [3] probeL, [4] probeR, [5] bus a1.
  ctx.analysers[3]["cannedRms"] = 0.2;
  ctx.analysers[4]["cannedRms"] = 0.0001;
  for (let i = 0; i < 10; i++) eng.update([{ el, gain: 1, pan: -0.5, trackId: "a1" }]);
  const gainLParam = ctx.gains[3]["gain"] as { calls: number[] };
  const gainRParam = ctx.gains[4]["gain"] as { calls: number[] };
  assert.equal(gainLParam.calls.length, 11);
  // 9 frame đầu sau khi gán canned vẫn stereo (quietFrames 1..9).
  approx(gainLParam.calls[9], Math.cos((0.5 * Math.PI) / 4));
  // Frame thứ 10 (quietFrames = 10) → mono: ×0,7071.
  approx(gainLParam.calls[10], Math.SQRT1_2 * Math.cos((0.5 * Math.PI) / 4));
  approx(gainRParam.calls[10], Math.SQRT1_2 * Math.sin((0.5 * Math.PI) / 4));
});

ok("probe: ch1 có tín hiệu → stereo ngay; mono gặp ch1 → về stereo", () => {
  const ctx = mockCtx();
  const eng = new AudioEngine({ createContext: () => ctx as unknown as AudioContext });
  eng.ensure();
  const el = mockEl();
  eng.update([{ el, gain: 1, pan: -0.5, trackId: "a1" }]);
  // Stereo: ch1 có tín hiệu ngay → khóa stereo, hệ số 1,0.
  ctx.analysers[3]["cannedRms"] = 0.2;
  ctx.analysers[4]["cannedRms"] = 0.2;
  eng.update([{ el, gain: 1, pan: -0.5, trackId: "a1" }]);
  const gainLParam = ctx.gains[3]["gain"] as { calls: number[] };
  approx(gainLParam.calls[1], Math.cos((0.5 * Math.PI) / 4)); // stereo: không upmix
  // Element khác, mono: 10 frame yên → ×0,7071, rồi ch1 xuất hiện → về 1,0.
  // (Một element không đổi số kênh giữa chừng — stereo đã khóa thì không
  // về mono; chỉ mono mềm mới về stereo khi ch1 xuất hiện.)
  const el2 = mockEl();
  eng.update([{ el: el2, gain: 1, pan: -0.5, trackId: "a1" }]);
  // el2: probeL/probeR là analysers[6]/[7]; gainL là gains[8].
  ctx.analysers[6]["cannedRms"] = 0.2;
  ctx.analysers[7]["cannedRms"] = 0.0001;
  for (let i = 0; i < 10; i++) eng.update([{ el: el2, gain: 1, pan: -0.5, trackId: "a1" }]);
  const gainLParam2 = ctx.gains[8]["gain"] as { calls: number[] };
  approx(gainLParam2.calls[10], Math.SQRT1_2 * Math.cos((0.5 * Math.PI) / 4));
  ctx.analysers[7]["cannedRms"] = 0.2;
  eng.update([{ el: el2, gain: 1, pan: -0.5, trackId: "a1" }]);
  approx(gainLParam2.calls[11], Math.cos((0.5 * Math.PI) / 4));
});

// --- §4. Fail-soft: context cũ thiếu createChannelSplitter/Merger ----------
ok("mock cũ (không splitter/merger): ensure + update vẫn chạy, stereo null", () => {
  const ctx = mockCtx();
  delete (ctx as unknown as Record<string, unknown>).createChannelSplitter;
  delete (ctx as unknown as Record<string, unknown>).createChannelMerger;
  const eng = new AudioEngine({ createContext: () => ctx as unknown as AudioContext });
  assert.equal(eng.ensure(), true);
  assert.deepEqual(eng.getStereoAnalysers(), { left: null, right: null });
  const el = mockEl();
  eng.update([{ el, gain: 0.5, pan: -1, trackId: "a1" }]);
  // gain nối thẳng bus (không balance chain): gains master + el gain + bus a1
  assert.equal(ctx.gains.length, 3);
  const elGain = ctx.gains[1];
  assert.deepEqual(elGain.connects, [{ target: ctx.gains[2], output: undefined }]);
  assert.ok(eng.getTrackAnalyser("a1"));
});

console.log(`\n${pass} nhóm assert PASS (audioEngine212P2 + 213 balance)`);
