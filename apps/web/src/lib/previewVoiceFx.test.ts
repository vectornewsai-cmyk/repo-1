// previewVoiceFx.test.ts — Đợt 191 P1: voice effects lên preview (Web Audio).
// Chạy bằng Node type-stripping (không cần browser, không cần bundler):
//   node --experimental-strip-types apps/web/src/lib/previewVoiceFx.test.ts
// (chạy từ gốc repo để alias @repo-1/video-spec resolve qua node_modules).
// Mock AudioContext ghi lại connect/disconnect + giá trị AudioParam để khóa
// mapping tham số render→preview, không cần Web Audio thật. Hành vi âm thanh
// thật (tần số trội, sideband, echo) đo bằng OfflineAudioContext trên
// Chromium thật — xem docs/PHASE9_ROUND191_P1_VOICEFX_PREVIEW_LIMITS.md §5.
import assert from "node:assert/strict";
import { resolveVoiceEffect, hasVoiceEffect } from "@repo-1/video-spec";
import {
  createVoiceChain,
  PITCH_WINDOW_S,
  SAW_GAIN_COMP,
  ROBOT_DELAY_EXCURSION_S,
  TELEPHONE_HP_HZ,
  TELEPHONE_LP_HZ,
  TELEPHONE_WET_GAIN_COMP,
  BUTTERWORTH_Q,
  isPsolaTwoStageRatio,
  psolaStageRatio,
  psolaEffectiveTwoStage,
  PSOLA_MINUS12_USE_FALLBACK,
  setPsolaMinus12Fallback,
  type VoiceChainNodes,
  type VoiceFxAudioContext,
} from "./previewVoiceFx.ts";

let pass = 0;
let fail = 0;
function ok(name: string, fn: () => void): void {
  try {
    fn();
    pass++;
    console.log(`  ✓ ${name}`);
  } catch (e) {
    fail++;
    console.error(`  ✗ ${name}: ${(e as Error).message}`);
  }
}
function approx(actual: number, expected: number, tol = 1e-9): void {
  assert.ok(
    Math.abs(actual - expected) <= tol,
    `mong ${expected} (±${tol}), nhận ${actual}`,
  );
}

// ---------------------------------------------------------------------------
// Mock AudioContext (ghi connect + param)
// ---------------------------------------------------------------------------
interface MockParam {
  value: number;
  lastSet: number | null;
  lastTc: number | null;
  setTargetAtTime(v: number, _t: number, tc: number): void;
}
function mockParam(value = 0): MockParam {
  const p: MockParam = {
    value,
    lastSet: null,
    lastTc: null,
    setTargetAtTime(v, _t, tc) {
      p.lastSet = v;
      p.lastTc = tc;
    },
  };
  return p;
}
interface MockNode {
  connectedTo: unknown[];
  disconnects: number;
  connect(dest: unknown): void;
  disconnect(): void;
}
function mockNode(): MockNode {
  const n: MockNode = {
    connectedTo: [],
    disconnects: 0,
    connect(dest) {
      n.connectedTo.push(dest);
    },
    disconnect() {
      n.disconnects++;
    },
  };
  return n;
}
type AnyNode = MockNode & Record<string, unknown>;
interface MockOsc extends AnyNode {
  type: string;
  frequency: MockParam;
  started: boolean;
  stopped: boolean;
  wave: unknown;
  start(): void;
  stop(): void;
  setPeriodicWave(w: unknown): void;
}
function mockOsc(): MockOsc {
  const o = mockNode() as MockOsc;
  o.type = "sine";
  o.frequency = mockParam(0);
  o.started = false;
  o.stopped = false;
  o.wave = null;
  o.start = () => {
    o.started = true;
  };
  o.stop = () => {
    o.stopped = true;
  };
  o.setPeriodicWave = (w) => {
    o.wave = w;
  };
  return o;
}
interface MockCtx extends VoiceFxAudioContext {
  oscs: MockOsc[];
  gains: AnyNode[];
  delays: AnyNode[];
  filters: AnyNode[];
}
function mockCtx(): MockCtx {
  const ctx = {
    currentTime: 0,
    destination: {},
    oscs: [] as MockOsc[],
    gains: [] as AnyNode[],
    delays: [] as AnyNode[],
    filters: [] as AnyNode[],
    createGain() {
      const n = mockNode() as AnyNode;
      n.gain = mockParam(1);
      ctx.gains.push(n);
      return n as unknown as GainNode;
    },
    createDelay() {
      const n = mockNode() as AnyNode;
      n.delayTime = mockParam(0);
      ctx.delays.push(n);
      return n as unknown as DelayNode;
    },
    createBiquadFilter() {
      const n = mockNode() as AnyNode;
      n.type = "";
      n.frequency = mockParam(0);
      n.Q = mockParam(1);
      n.gain = mockParam(0);
      ctx.filters.push(n);
      return n as unknown as BiquadFilterNode;
    },
    createOscillator() {
      const o = mockOsc();
      ctx.oscs.push(o);
      return o as unknown as OscillatorNode;
    },
    createPeriodicWave(real: Float32Array, imag: Float32Array) {
      return { real, imag } as unknown as PeriodicWave;
    },
  } as unknown as MockCtx;
  return ctx;
}

function lastParam(n: AnyNode, key: string): number | null {
  return (n[key] as MockParam).lastSet;
}

// ---------------------------------------------------------------------------
// 1. resolveVoiceEffect — mapping tham số render → preview (1 nguồn số chung)
// ---------------------------------------------------------------------------
ok("resolve: robot true → rate 25, depth 0.6 (mặc định render)", () => {
  const r = resolveVoiceEffect({ robot: true });
  assert.deepEqual(r.robot, { rate: 25, depth: 0.6 });
  assert.equal(r.active, true);
});
ok("resolve: robot object điền từng field thiếu", () => {
  assert.deepEqual(resolveVoiceEffect({ robot: { rate: 40 } }).robot, { rate: 40, depth: 0.6 });
  assert.deepEqual(resolveVoiceEffect({ robot: { depth: 0.2 } }).robot, { rate: 25, depth: 0.2 });
});
ok("resolve: echo true → delayMs 200, decay 0.5 (mặc định render)", () => {
  const r = resolveVoiceEffect({ echo: true });
  assert.deepEqual(r.echo, { delayMs: 200, decay: 0.5 });
});
ok("resolve: echo object giữ delayMs, điền decay thiếu", () => {
  assert.deepEqual(resolveVoiceEffect({ echo: { delayMs: 300 } }).echo, { delayMs: 300, decay: 0.5 });
});
ok("resolve: pitch → pitchRatio = 2^(n/12) (đúng hệ số rubberband)", () => {
  approx(resolveVoiceEffect({ pitch: 12 }).pitchRatio, 2);
  approx(resolveVoiceEffect({ pitch: -12 }).pitchRatio, 0.5);
  approx(resolveVoiceEffect({ pitch: 7 }).pitchRatio, Math.pow(2, 7 / 12));
  approx(resolveVoiceEffect({}).pitchRatio, 1);
});
ok("resolve: robot/echo false → null; telephone false → false", () => {
  const r = resolveVoiceEffect({ robot: false, echo: false, telephone: false });
  assert.equal(r.robot, null);
  assert.equal(r.echo, null);
  assert.equal(r.telephone, false);
  assert.equal(r.active, false);
});
ok("resolve: null/undefined → inactive, pitchRatio 1", () => {
  for (const v of [null, undefined]) {
    const r = resolveVoiceEffect(v);
    assert.equal(r.active, false);
    assert.equal(r.pitchRatio, 1);
  }
});

ok("hasVoiceEffect: khớp render voicefx.js (pitch 0 / {} / null = tắt)", () => {
  assert.equal(hasVoiceEffect(undefined), false);
  assert.equal(hasVoiceEffect(null), false);
  assert.equal(hasVoiceEffect({}), false);
  assert.equal(hasVoiceEffect({ pitch: 0 }), false);
  assert.equal(hasVoiceEffect({ pitch: 1 }), true);
  assert.equal(hasVoiceEffect({ robot: false }), false);
  assert.equal(hasVoiceEffect({ robot: true }), true);
  assert.equal(hasVoiceEffect({ telephone: true }), true);
  assert.equal(hasVoiceEffect({ echo: false }), false);
  assert.equal(hasVoiceEffect({ echo: {} }), true);
});

// ---------------------------------------------------------------------------
// 2. createVoiceChain — graph + tham số mặc định
// ---------------------------------------------------------------------------
function freshChain(): { ctx: MockCtx; chain: ReturnType<typeof createVoiceChain>; n: VoiceChainNodes } {
  const ctx = mockCtx();
  const chain = createVoiceChain(ctx);
  return { ctx, chain, n: chain.nodes };
}

ok("chain: mock thiếu createDelay/createOscillator → ném TRƯỚC khi tạo node (không rò GainNode)", () => {
  const ctx = mockCtx();
  delete (ctx as unknown as Record<string, unknown>).createDelay;
  const gainsBefore = ctx.gains.length;
  assert.throws(() => createVoiceChain(ctx), /thiếu method/);
  assert.equal(ctx.gains.length, gainsBefore, "không được tạo GainNode nào trước khi ném");
  const ctx2 = mockCtx();
  delete (ctx2 as unknown as Record<string, unknown>).createPeriodicWave;
  assert.throws(() => createVoiceChain(ctx2), /thiếu method/);
  assert.equal(ctx2.gains.length, 0);
});
ok("chain: 4 oscillator start ngay khi tạo (3 pitch + 1 robot)", () => {
  const { ctx } = freshChain();
  assert.equal(ctx.oscs.length, 4);
  assert.ok(ctx.oscs.every((o) => o.started), "mọi osc phải start");
});
ok("đợt 193: W = 0,08 s + telWet gain comp 0,76 (khóa quyết parent §14.2-192)", () => {
  assert.equal(PITCH_WINDOW_S, 0.08);
  assert.equal(TELEPHONE_WET_GAIN_COMP, 0.76);
});
ok("chain: telephone biquad 300/3400 Hz, Q Butterworth 1/√2", () => {
  const { n } = freshChain();
  assert.equal((n.telHp.frequency as unknown as MockParam).value, TELEPHONE_HP_HZ);
  assert.equal((n.telLp.frequency as unknown as MockParam).value, TELEPHONE_LP_HZ);
  approx((n.telHp.Q as unknown as MockParam).value, BUTTERWORTH_Q);
  approx((n.telLp.Q as unknown as MockParam).value, BUTTERWORTH_Q);
  assert.equal((n.telHp as unknown as { type: string }).type, "highpass");
  assert.equal((n.telLp as unknown as { type: string }).type, "lowpass");
});
ok("chain: pitch delay mặc định W/2, echo delay max 1s", () => {
  const { n } = freshChain();
  approx((n.pitchDelayA.delayTime as unknown as MockParam).value, PITCH_WINDOW_S / 2);
  approx((n.pitchDelayB.delayTime as unknown as MockParam).value, PITCH_WINDOW_S / 2);
});
ok("chain: wiring nối tiếp pitch → robot → telephone → echo → output", () => {
  const { chain, n } = freshChain();
  const has = (node: AnyNode, dest: unknown) => node.connectedTo.includes(dest);
  assert.ok(has(chain.input as unknown as AnyNode, n.pitchIn), "input → pitchIn");
  assert.ok(has(n.pitchDry as unknown as AnyNode, n.robotIn), "pitch dry → robotIn");
  assert.ok(has(n.pitchXfadeA as unknown as AnyNode, n.robotIn), "pitch wet A → robotIn");
  assert.ok(has(n.robotDry as unknown as AnyNode, n.telIn), "robot dry → telIn");
  assert.ok(has(n.telDry as unknown as AnyNode, n.echoIn), "tel dry → echoIn");
  assert.ok(has(n.echoDry as unknown as AnyNode, chain.output), "echo dry → output");
  assert.ok(has(n.echoWet as unknown as AnyNode, chain.output), "echo wet → output");
});
ok("chain: mặc định tạo xong là bypass (dry 1, wet 0)", () => {
  const { n } = freshChain();
  for (const [dry, wet] of [
    [n.pitchDry, n.pitchXfadeA],
    [n.robotDry, n.robotWet],
    [n.telDry, n.telWet],
    [n.echoDry, n.echoWet],
  ] as const) {
    assert.equal(lastParam(dry as unknown as AnyNode, "gain"), 1);
    assert.equal(lastParam(wet as unknown as AnyNode, "gain"), 0);
  }
});

// ---------------------------------------------------------------------------
// 3. setParams — từng hiệu ứng
// ---------------------------------------------------------------------------
ok("pitch +12: LFO 12.5 Hz (W = 0,08 s, đợt 193), sawGain −W/2, dry 0 / wet 0.5±0.5", () => {
  const { n } = freshChain();
  const c = createVoiceChain(mockCtx());
  c.setParams({ pitch: 12 });
  const nn = c.nodes;
  approx(lastParam(nn.pitchOscA as unknown as AnyNode, "frequency")!, 12.5);
  approx(lastParam(nn.pitchOscB as unknown as AnyNode, "frequency")!, 12.5);
  approx(lastParam(nn.pitchOscCos as unknown as AnyNode, "frequency")!, 12.5);
  approx(lastParam(nn.pitchSawGainA as unknown as AnyNode, "gain")!, -PITCH_WINDOW_S / 2 * SAW_GAIN_COMP);
  approx(lastParam(nn.pitchDry as unknown as AnyNode, "gain")!, 0);
  approx(lastParam(nn.pitchXfadeA as unknown as AnyNode, "gain")!, 0.5);
  approx(lastParam(nn.pitchXfadeModA as unknown as AnyNode, "gain")!, -0.5);
  approx(lastParam(nn.pitchXfadeModB as unknown as AnyNode, "gain")!, 0.5);
  void n;
});
ok("pitch −12: LFO 6.25 Hz (W = 0,08 s, đợt 193), sawGain +W/2 (delay tăng)", () => {
  const c = createVoiceChain(mockCtx());
  c.setParams({ pitch: -12 });
  const nn = c.nodes;
  approx(lastParam(nn.pitchOscA as unknown as AnyNode, "frequency")!, 6.25);
  approx(lastParam(nn.pitchSawGainA as unknown as AnyNode, "gain")!, PITCH_WINDOW_S / 2 * SAW_GAIN_COMP);
});
ok("pitch +1: LFO = |2^(1/12)−1|/W ≈ 0.74 Hz (W = 0,08 s, đợt 193)", () => {
  const c = createVoiceChain(mockCtx());
  c.setParams({ pitch: 1 });
  approx(
    lastParam(c.nodes.pitchOscA as unknown as AnyNode, "frequency")!,
    Math.abs(Math.pow(2, 1 / 12) - 1) / PITCH_WINDOW_S,
    1e-6,
  );
});
ok("pitch 0 → bypass: LFO 0, dry 1, wet 0", () => {
  const c = createVoiceChain(mockCtx());
  c.setParams({ pitch: 12 });
  c.setParams({ pitch: 0 });
  const nn = c.nodes;
  assert.equal(lastParam(nn.pitchOscA as unknown as AnyNode, "frequency"), 0);
  assert.equal(lastParam(nn.pitchDry as unknown as AnyNode, "gain"), 1);
  assert.equal(lastParam(nn.pitchXfadeA as unknown as AnyNode, "gain"), 0);
});
ok("robot true: osc 25 Hz, delay base = lfoGain = 0.6×2.7ms", () => {
  const c = createVoiceChain(mockCtx());
  c.setParams({ robot: true });
  const nn = c.nodes;
  assert.equal(lastParam(nn.robotOsc as unknown as AnyNode, "frequency"), 25);
  approx(lastParam(nn.robotDelay as unknown as AnyNode, "delayTime")!, 0.6 * ROBOT_DELAY_EXCURSION_S);
  approx(lastParam(nn.robotLfoGain as unknown as AnyNode, "gain")!, 0.6 * ROBOT_DELAY_EXCURSION_S);
  assert.equal(lastParam(nn.robotDry as unknown as AnyNode, "gain"), 0);
  assert.equal(lastParam(nn.robotWet as unknown as AnyNode, "gain"), 1);
});
ok("robot {rate:40, depth:0.2}: osc 40 Hz, delay 0.2×2.7ms", () => {
  const c = createVoiceChain(mockCtx());
  c.setParams({ robot: { rate: 40, depth: 0.2 } });
  const nn = c.nodes;
  assert.equal(lastParam(nn.robotOsc as unknown as AnyNode, "frequency"), 40);
  approx(lastParam(nn.robotDelay as unknown as AnyNode, "delayTime")!, 0.2 * ROBOT_DELAY_EXCURSION_S);
});
ok("telephone: dry 0 / wet = TELEPHONE_WET_GAIN_COMP 0,76 (bù RBJ, đợt 193)", () => {
  const c = createVoiceChain(mockCtx());
  c.setParams({ telephone: true });
  assert.equal(lastParam(c.nodes.telDry as unknown as AnyNode, "gain"), 0);
  approx(lastParam(c.nodes.telWet as unknown as AnyNode, "gain")!, TELEPHONE_WET_GAIN_COMP);
});
ok("echo true: dry = 0.8×0.9 = 0.72, wet = 0.9×0.5 = 0.45, delay 200ms (công thức aecho đo thật)", () => {
  const c = createVoiceChain(mockCtx());
  c.setParams({ echo: true });
  const nn = c.nodes;
  approx(lastParam(nn.echoDry as unknown as AnyNode, "gain")!, 0.72);
  approx(lastParam(nn.echoWet as unknown as AnyNode, "gain")!, 0.45);
  approx(lastParam(nn.echoDelay as unknown as AnyNode, "delayTime")!, 0.2);
});
ok("echo {delayMs:100, decay:0.4}: dry 0.72, wet 0.36, delay 100ms", () => {
  const c = createVoiceChain(mockCtx());
  c.setParams({ echo: { delayMs: 100, decay: 0.4 } });
  const nn = c.nodes;
  approx(lastParam(nn.echoDry as unknown as AnyNode, "gain")!, 0.72);
  approx(lastParam(nn.echoWet as unknown as AnyNode, "gain")!, 0.36);
  approx(lastParam(nn.echoDelay as unknown as AnyNode, "delayTime")!, 0.1);
});
ok("setParams(null): tất cả stage về bypass, delay về 0", () => {
  const c = createVoiceChain(mockCtx());
  c.setParams({ pitch: 12, robot: true, telephone: true, echo: true });
  c.setParams(null);
  const nn = c.nodes;
  for (const [dry, wet] of [
    [nn.pitchDry, nn.pitchXfadeA],
    [nn.robotDry, nn.robotWet],
    [nn.telDry, nn.telWet],
    [nn.echoDry, nn.echoWet],
  ] as const) {
    assert.equal(lastParam(dry as unknown as AnyNode, "gain"), 1);
    assert.equal(lastParam(wet as unknown as AnyNode, "gain"), 0);
  }
  assert.equal(lastParam(nn.robotDelay as unknown as AnyNode, "delayTime"), 0);
  assert.equal(lastParam(nn.echoDelay as unknown as AnyNode, "delayTime"), 0);
});
ok("setParams 4 hiệu ứng cùng lúc: không stage nào triệt stage khác", () => {
  const c = createVoiceChain(mockCtx());
  c.setParams({ pitch: -5, robot: { rate: 30, depth: 0.8 }, telephone: true, echo: { delayMs: 500, decay: 0.3 } });
  const nn = c.nodes;
  assert.equal(lastParam(nn.pitchDry as unknown as AnyNode, "gain"), 0);
  assert.equal(lastParam(nn.robotWet as unknown as AnyNode, "gain"), 1);
  approx(lastParam(nn.telWet as unknown as AnyNode, "gain")!, TELEPHONE_WET_GAIN_COMP);
  approx(lastParam(nn.echoWet as unknown as AnyNode, "gain")!, 0.27);
  approx(lastParam(nn.echoDelay as unknown as AnyNode, "delayTime")!, 0.5);
});

// ---------------------------------------------------------------------------
// 4. dispose
// ---------------------------------------------------------------------------
ok("dispose: 4 osc stop + mọi node disconnect", () => {
  const { ctx, chain, n } = freshChain();
  chain.dispose();
  assert.ok(ctx.oscs.every((o) => o.stopped), "mọi osc phải stop");
  const allNodes = [
    chain.input,
    chain.output,
    n.pitchIn,
    n.robotIn,
    n.telIn,
    n.echoIn,
    n.pitchDry,
    n.pitchDelayA,
    n.pitchDelayB,
    n.pitchXfadeA,
    n.pitchXfadeB,
    n.pitchSawGainA,
    n.pitchSawGainB,
    n.pitchXfadeModA,
    n.pitchXfadeModB,
    n.robotDry,
    n.robotWet,
    n.robotDelay,
    n.robotLfoGain,
    n.telDry,
    n.telWet,
    n.telHp,
    n.telLp,
    n.echoDry,
    n.echoWet,
    n.echoDelay,
  ] as unknown as MockNode[];
  assert.ok(allNodes.every((x) => x.disconnects >= 1), "mọi node phải disconnect ≥1 lần");
});

// ---------------------------------------------------------------------------
// 5. PSOLA two-stage ở n ≈ −12 (đợt 197 P1) — mock AudioWorkletNode toàn cục
// ---------------------------------------------------------------------------
ok("isPsolaTwoStageRatio: chỉ true gần 0,5", () => {
  assert.equal(isPsolaTwoStageRatio(0.5), true);
  assert.equal(isPsolaTwoStageRatio(0.505), true);
  assert.equal(isPsolaTwoStageRatio(0.49), false);
  assert.equal(isPsolaTwoStageRatio(0.667), false);
  assert.equal(isPsolaTwoStageRatio(1), false);
});
ok("psolaStageRatio: √0,5 ≈ 0,7071 (−6 st)", () => {
  approx(psolaStageRatio(0.5), Math.SQRT1_2, 1e-12);
  approx(psolaStageRatio(1), 1, 1e-12);
});
ok("PSOLA_MINUS12_USE_FALLBACK mặc định false (FLIP quyết (a2)-203 — P4-204 N12a-wide 20/20 trên JSON P1-203)", () => {
  assert.equal(PSOLA_MINUS12_USE_FALLBACK, false);
  assert.equal(psolaEffectiveTwoStage(0.5), true);
  assert.equal(psolaEffectiveTwoStage(0.667), false);
});
{
  // Stub AudioWorkletNode toàn cục (Node không có Web Audio thật) + nạp module.
  const g = globalThis as unknown as Record<string, unknown>;
  const RealAWN = g.AudioWorkletNode;
  class MockAWN {
    static created: { ratio: number; twoStage?: boolean }[] = [];
    static instances: MockAWN[] = [];
    port = {
      messages: [] as unknown[],
      postMessage(m: unknown) {
        this.messages.push(m);
      },
    };
    connectedTo: unknown[] = [];
    disconnects = 0;
    constructor(
      _ctx: unknown,
      _name: string,
      opts: { processorOptions?: { ratio?: number; twoStage?: boolean } },
    ) {
      MockAWN.created.push({
        ratio: opts?.processorOptions?.ratio ?? NaN,
        twoStage: opts?.processorOptions?.twoStage ?? false,
      });
      MockAWN.instances.push(this);
    }
    connect(dest: unknown) {
      this.connectedTo.push(dest);
    }
    disconnect() {
      this.disconnects++;
    }
  }
  g.AudioWorkletNode = MockAWN;
  const workletCtx = () => {
    const ctx = mockCtx();
    (ctx as unknown as Record<string, unknown>).audioWorklet = {
      addModule: async () => {},
    };
    return ctx;
  };
  // --- Nhánh A: cờ chặn BẬT tường minh — n=−12 đi fallback, không two-stage.
  // (Đợt 204 P1: mặc định đã flip thành TẮT nên nhánh này phải bật cờ tường
  // minh; trước flip nó dựa vào mặc định true.)
  setPsolaMinus12Fallback(true);
  {
    MockAWN.created.length = 0;
    const chain = createVoiceChain(workletCtx());
    const okUp = await chain.upgradePitchToPsola(0.5);
    ok("chặn −12 (cờ bật): upgrade 0,5 chỉ tạo 1 node, không two-stage", () => {
      assert.equal(okUp, true);
      assert.equal(chain.isPsolaActive(), true);
      assert.equal(chain.isPsolaTwoStage(), false);
      assert.equal(MockAWN.created.length, 1);
    });
    chain.setParams({ pitch: -12 });
    ok("chặn −12 (cờ bật): setParams −12 đi đường 2-delay cũ (xfade 0,5, psolaOut 0)", () => {
      assert.equal(chain.isPsolaTwoStage(), false);
      assert.equal(MockAWN.created.length, 1);
      assert.equal(lastParam(chain.nodes.pitchXfadeA as unknown as AnyNode, "gain"), 0.5);
      assert.equal(lastParam(chain.nodes.psolaOut as unknown as AnyNode, "gain"), 0);
    });
    chain.setParams({ pitch: 7 });
    ok("chặn −12 (cờ bật): n=+7 vẫn đi PSOLA 1 node", () => {
      assert.equal(chain.isPsolaTwoStage(), false);
      assert.equal(lastParam(chain.nodes.psolaOut as unknown as AnyNode, "gain"), 1);
    });
    chain.dispose();
  }
  setPsolaMinus12Fallback(false); // khôi phục mặc định đợt 204 (flip (a2)-203)
  // --- Nhánh B: cờ chặn TẮT — two-stage hoạt động (mặc định từ đợt 204 P1
  // sau flip (a2)-203; nhánh này khóa hành vi khi cờ tắt tường minh).
  setPsolaMinus12Fallback(false);
  try {
    MockAWN.created.length = 0;
    const chain = createVoiceChain(workletCtx());
    const okUp = await chain.upgradePitchToPsola(0.5);
    ok("two-stage (cờ tắt): upgrade với ratio 0,5 tạo 1 node two-stage nội bộ (đợt 203 P1 — 1 node 2 lane, lane 2 kế thừa chu kỳ từ lane 1)", () => {
      assert.equal(okUp, true);
      assert.equal(chain.isPsolaActive(), true);
      assert.equal(chain.isPsolaTwoStage(), true);
      assert.equal(MockAWN.created.length, 1);
      approx(MockAWN.created[0].ratio, 0.5, 1e-9);
      assert.equal(MockAWN.created[0].twoStage, true);
    });
    chain.setParams({ pitch: 7 });
    ok("two-stage (cờ tắt): đổi sang n=+7 dựng lại thành 1 node", () => {
      assert.equal(chain.isPsolaTwoStage(), false);
      assert.equal(MockAWN.created.length, 2);
      approx(MockAWN.created[1].ratio, Math.pow(2, 7 / 12), 1e-9);
    });
    chain.setParams({ pitch: -12 });
    ok("two-stage (cờ tắt): đổi về n=−12 dựng lại thành 1 node two-stage", () => {
      assert.equal(chain.isPsolaTwoStage(), true);
      assert.equal(MockAWN.created.length, 3);
      approx(MockAWN.created[2].ratio, 0.5, 1e-9);
      assert.equal(MockAWN.created[2].twoStage, true);
    });
    chain.setParams(null);
    ok("two-stage (cờ tắt): tắt pitch không đổi chuỗi, psolaOut gain về 0", () => {
      assert.equal(chain.isPsolaTwoStage(), true);
      assert.equal(MockAWN.created.length, 3);
      assert.equal(lastParam(chain.nodes.psolaOut as unknown as AnyNode, "gain"), 0);
    });
    chain.dispose();
  } finally {
    setPsolaMinus12Fallback(false); // khôi phục mặc định đợt 204 (flip (a2)-203)
  }
  // --- Nhánh C: đợt 199 P1 — post tỉ lệ chỉ khi thực sự đổi (F-198-P1-2/F-198-P4-2).
  // Cơ chế lạnh: setParams(null) trong upgrade post {ratio:1} mâu thuẫn với
  // processorOptions; ở OfflineAudioContext message sửa lại có thể không tới
  // trong lúc render → node kẹt ratio=1 cả clip (Node tái hiện đúng chữ ký
  // 220/−12: band 119.9/wide 220.8/AM 0.05). Sau sửa: không post khi pitch
  // tắt hoặc tỉ lệ không đổi; node chạy đúng bằng processorOptions.
  setPsolaMinus12Fallback(false);
  try {
    MockAWN.created.length = 0;
    MockAWN.instances.length = 0;
    const chain = createVoiceChain(workletCtx());
    const okUp = await chain.upgradePitchToPsola(0.5);
    ok("F-198-P1-2: upgrade 0,5 không post message tỉ lệ nào", () => {
      assert.equal(okUp, true);
      assert.equal(MockAWN.instances.length, 1);
      for (const nd of MockAWN.instances) assert.equal(nd.port.messages.length, 0);
    });
    chain.setParams({ pitch: -12 });
    ok("F-198-P1-2: setParams −12 cùng tỉ lệ processorOptions KHÔNG post", () => {
      for (const nd of MockAWN.instances) assert.equal(nd.port.messages.length, 0);
    });
    chain.setParams({ pitch: -12 });
    ok("F-198-P1-2: setParams −12 lặp lại KHÔNG post", () => {
      for (const nd of MockAWN.instances) assert.equal(nd.port.messages.length, 0);
    });
    chain.setParams({ pitch: 7 });
    ok("F-198-P1-2: đổi sang +7 (rebuild 1 node) KHÔNG post — node mới đã có tỉ lệ qua processorOptions", () => {
      assert.equal(MockAWN.instances.length, 2);
      assert.equal(MockAWN.instances[1].port.messages.length, 0);
      approx(MockAWN.created[1].ratio, Math.pow(2, 7 / 12), 1e-9);
    });
    chain.setParams({ pitch: 12 });
    ok("F-198-P1-2: đổi +7 → +12 (không rebuild) post đúng 1 message tỉ lệ mới", () => {
      assert.equal(MockAWN.instances.length, 2);
      assert.equal(MockAWN.instances[1].port.messages.length, 1);
      approx(
        (MockAWN.instances[1].port.messages[0] as { ratio: number }).ratio,
        Math.pow(2, 12 / 12),
        1e-12,
      );
    });
    chain.setParams({ pitch: 12 });
    ok("F-198-P1-2: setParams +12 lặp lại KHÔNG post thêm", () => {
      assert.equal(MockAWN.instances[1].port.messages.length, 1);
    });
    chain.setParams(null);
    ok("F-198-P1-2: tắt pitch KHÔNG post tỉ lệ", () => {
      assert.equal(MockAWN.instances[1].port.messages.length, 1);
    });
    chain.setParams({ pitch: 12 });
    ok("F-198-P1-2: bật lại +12 cùng tỉ lệ KHÔNG post thêm", () => {
      assert.equal(MockAWN.instances[1].port.messages.length, 1);
    });
    chain.setParams({ pitch: -12 });
    ok("F-198-P1-2: đổi về −12 (rebuild 1 node two-stage) — node mới 0 message", () => {
      assert.equal(MockAWN.instances.length, 3);
      assert.equal(MockAWN.instances[2].port.messages.length, 0);
    });
    chain.dispose();
  } finally {
    setPsolaMinus12Fallback(false); // khôi phục mặc định đợt 204 (flip (a2)-203)
  }
  g.AudioWorkletNode = RealAWN;
}

console.log(`\npreviewVoiceFx.test.ts: ${pass} pass, ${fail} fail`);
if (fail > 0) process.exitCode = 1;
