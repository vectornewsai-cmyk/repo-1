// audioEngine237P1.test.ts — Đợt 237 P1 (Editing Core — Audio Mixer):
//   update() kẹp gain [0,1] trong khi hợp đồng là 0..2 — volume keyframe ×
//   track volume > 1 (vd keyframe 1.0 × track 1.5) bị preview cắt về 1.0
//   còn render áp đủ 1.5 (volume='max(0,EXPR)' không kẹp trên) → parity
//   lệch −3,52 dB ở mọi plateau gain > 1 (xem LIMITS P1-237 §2).
//   Fix: clamp(s.gain, 0, 1) -> clamp(s.gain, 0, 2) trong update().
//   Mock AudioContext theo mẫu audioEngine212P2.test.ts (ghi lại
//   setTargetAtTime, không cần Web Audio thật).
// Chạy bằng Node type-stripping (không cần browser/bundler):
//   node --experimental-strip-types apps/web/src/lib/audioEngine237P1.test.ts
// (chạy từ gốc repo để alias @repo-1/video-spec resolve qua node_modules).
import assert from "node:assert/strict";
import { AudioEngine, computeClipGain } from "./audioEngine.ts";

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

/** GainNode của element = gains[1] (sau master gains[0]) — theo 212 test. */
function elGainCalls(ctx: MockCtx): number[] {
  return (ctx.gains[1]["gain"] as { calls: number[] }).calls;
}

function engineWithEl(gain: number): { ctx: MockCtx; el: HTMLMediaElement } {
  const ctx = mockCtx();
  const eng = new AudioEngine({ createContext: () => ctx as unknown as AudioContext });
  assert.equal(eng.ensure(), true);
  const el = mockEl();
  eng.update([{ el, gain, pan: 0, trackId: "a1" }]);
  return { ctx, el };
}

// --- §1. update() KHÔNG kẹp gain trên 1 (hợp đồng ActiveAudioSource: 0..2) ---
ok("update() gain 1.5 đi đủ tới GainNode (không kẹp về 1)", () => {
  const { ctx } = engineWithEl(1.5);
  assert.deepEqual(elGainCalls(ctx), [1.5]);
});

ok("update() gain 2.0 đi đủ tới GainNode (trần trên của hợp đồng)", () => {
  const { ctx } = engineWithEl(2.0);
  assert.deepEqual(elGainCalls(ctx), [2.0]);
});

ok("update() gain 0.5 / 1.0 không đổi (hồi quy)", () => {
  assert.deepEqual(elGainCalls(engineWithEl(0.5).ctx), [0.5]);
  assert.deepEqual(elGainCalls(engineWithEl(1.0).ctx), [1.0]);
});

ok("update() gain vượt trần vẫn kẹp: 3 -> 2, -0.5 -> 0", () => {
  assert.deepEqual(elGainCalls(engineWithEl(3).ctx), [2]);
  assert.deepEqual(elGainCalls(engineWithEl(-0.5).ctx), [0]);
});

// --- §2. computeClipGain: keyframe × trackVolume cho ra gain > 1 ------------
const KF237 = [
  { t: 0, v: 1.0, easing: "linear" as const },
  { t: 1, v: 1.0, easing: "linear" as const },
  { t: 1.5, v: 0.25, easing: "linear" as const },
  { t: 2.5, v: 0.25, easing: "linear" as const },
  { t: 3, v: 1.0, easing: "linear" as const },
  { t: 4, v: 1.0, easing: "linear" as const },
  { t: 4.5, v: 0.5, easing: "linear" as const },
  { t: 5.5, v: 0.5, easing: "linear" as const },
  { t: 6, v: 1.0, easing: "linear" as const },
  { t: 8, v: 1.0, easing: "linear" as const },
];

ok("computeClipGain: plateau keyframe 1.0 × trackVol 1.5 = 1.5", () => {
  const clip = { duration: 8, volume: 1, volumeKeyframes: { keyframes: KF237 } };
  approx(computeClipGain(clip, 0.5, false, 1.5), 1.5);
  approx(computeClipGain(clip, 3.5, false, 1.5), 1.5);
  approx(computeClipGain(clip, 7.0, false, 1.5), 1.5);
});

ok("computeClipGain: plateau 0.25 × 1.5 = 0.375; 0.5 × 1.5 = 0.75", () => {
  const clip = { duration: 8, volume: 1, volumeKeyframes: { keyframes: KF237 } };
  approx(computeClipGain(clip, 2.0, false, 1.5), 0.375);
  approx(computeClipGain(clip, 5.0, false, 1.5), 0.75);
});

ok("computeClipGain: giữa ramp 1.0 -> 0.25 tại t=1.25 = 0.625 × 1.5 = 0.9375", () => {
  const clip = { duration: 8, volume: 1, volumeKeyframes: { keyframes: KF237 } };
  approx(computeClipGain(clip, 1.25, false, 1.5), 0.9375);
});

ok("computeClipGain: track muted -> 0 bất kể keyframe/trackVol", () => {
  const clip = { duration: 8, volume: 1, volumeKeyframes: { keyframes: KF237 } };
  assert.equal(computeClipGain(clip, 0.5, true, 1.5), 0);
});

console.log(`\n${pass} nhóm assert PASS (audioEngine237P1 — clamp gain 0..2)`);
