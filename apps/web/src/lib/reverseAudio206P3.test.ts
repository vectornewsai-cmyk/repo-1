// reverseAudio206P3.test.ts — Đợt 206 P3: HOLD-BRANCH RESTART
// (khảo sát (a3)-205: playhead đóng băng 3,03 s SAU KHI rebuild xong
// ở pass A-205 vì nhánh hold `return` luôn khi không còn đoạn active).
// Sửa: nhánh hold bắt ĐOẠN MỚI tại playhead đang giữ (dùng gain/rate
// lần phát gần nhất; chỉ slot đã phát 1 lần; thử tối đa 1 lần/giây
// ctxT mỗi slot). Test chạy bằng fake ctx như sim206 (decode tức thì).
//   node --experimental-strip-types apps/web/src/lib/reverseAudio206P3.test.ts
import assert from "node:assert/strict";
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
interface RecGain {
  targets: Array<{ v: number; t: number; tc: number }>;
  ramps: Array<{ v: number; t: number }>;
}
function makeFakeCtx(
  decoded: ReversedAudioBufferLike,
  opts: { blockDecode?: () => boolean } = {},
): {
  ctx: ReversedAudioContextLike;
  sources: RecSrc[];
  gains: RecGain[];
  setNow: (t: number) => void;
} {
  const sources: RecSrc[] = [];
  const gains: RecGain[] = [];
  let now = 0;
  const ctx = {
    sampleRate: 1000,
    get currentTime() {
      return now;
    },
    state: "running",
    destination: {},
    decodeAudioData: async () => {
      // Chặn decode (mô phỏng rebuild chậm headed: decode 6–19 s wall
      // trong khi playhead đã ra ngoài cửa sổ cũ) → promise treo mãi.
      if (opts.blockDecode?.()) return new Promise<ReversedAudioBufferLike>(() => {});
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
      const rec: RecGain = { targets: [], ramps: [] };
      gains.push(rec);
      return {
        gain: {
          value: 1,
          setTargetAtTime: (v: number, t: number, tc: number) => {
            rec.targets.push({ v, t, tc });
          },
          linearRampToValueAtTime: (v: number, t: number) => {
            rec.ramps.push({ v, t });
          },
        },
        connect: () => {},
        disconnect: () => {},
      };
    },
    resume: async () => {},
  } as unknown as ReversedAudioContextLike;
  return {
    ctx,
    sources,
    gains,
    setNow: (t: number) => {
      now = t;
    },
  };
}

const flush = async (n = 10): Promise<void> => {
  for (let i = 0; i < n; i++) await Promise.resolve();
};
const entry = (ph: number, gain = 1): ReverseAudioWiringEntry => ({
  clipKey: "clip1",
  url: "blob:audio1",
  sourceDurationSec: 301,
  sourceTimeSec: ph,
  gain,
  speed: 1,
});
const countersOf = (w: ReverseAudioWiring): Record<string, number> =>
  (w.debugSnapshot().counters as Record<string, number>);

/** Chạy tick xuôi ngược (ph giảm) cho tới khi slot load xong + phát đoạn. */
async function driveToPlaying(
  w: ReverseAudioWiring,
  setNow: (t: number) => void,
): Promise<{ t: number; ph: number }> {
  let t = 0;
  let ph = 300;
  for (let i = 0; i < 200; i++) {
    t += 0.1;
    ph -= 0.1;
    setNow(t);
    w.tick(ph, [entry(ph)]);
    await flush();
    const c = countersOf(w);
    if (w.debugSnapshot().loaded >= 1 && c.playOk >= 1) return { t, ph };
  }
  throw new Error("không phát được đoạn sau 200 tick");
}

const tone = new Float32Array(301_000).fill(0.5);
const decoded = fakeBuffer([tone], 1000);

await okAsync("hold restart: đoạn chết + playhead giữ → bắt đoạn mới", async () => {
  const f = makeFakeCtx(decoded);
  const w = new ReverseAudioWiring(f.ctx, {}, async () => new ArrayBuffer(8));
  const { t, ph } = await driveToPlaying(w, f.setNow);
  const before = countersOf(w);
  assert.ok(before.playOk >= 1, `playOk ${before.playOk} < 1`);
  // Giả lập đoạn chết ở mép cửa sổ (như playFalse ở pass A-205).
  w.stopSegments();
  assert.equal(w.isPlaying, false);
  let tt = t;
  for (let i = 0; i < 10; i++) {
    tt += 0.1;
    f.setNow(tt);
    w.tick(ph, [entry(ph)]);
    await flush();
  }
  const after = countersOf(w);
  assert.equal(after.holdBranchRestart, 1, `holdBranchRestart ${after.holdBranchRestart} != 1`);
  assert.ok(after.playOk > before.playOk, "playOk không tăng sau hold restart");
  assert.equal(w.isPlaying, true, "sau hold restart phải đang phát");
  assert.ok(after.holdLoopRestart >= 1, `C3-loop phải lặp tiếp đoạn đã restart (holdLoopRestart ${after.holdLoopRestart})`);
});

await okAsync("hold restart: slot chưa từng phát → KHÔNG đoán gain", async () => {
  const f = makeFakeCtx(decoded);
  const w = new ReverseAudioWiring(f.ctx, {}, async () => new ArrayBuffer(8));
  // Tick 1 gain 1: tạo slot + bắt đầu load. Các tick sau gain 0:
  // tickEntry về sớm (không phát) nhưng load vẫn xong ở nền; các tick
  // này đều là hold tick (cùng ph) nên nhánh hold được thử — phải bỏ
  // qua vì slot chưa từng phát (không đoán gain=1 sai mức clip).
  let t = 0;
  const ph = 300;
  t += 0.1;
  f.setNow(t);
  w.tick(ph, [entry(ph, 1)]);
  await flush();
  for (let i = 0; i < 40; i++) {
    t += 0.1;
    f.setNow(t);
    w.tick(ph, [entry(ph, 0)]);
    await flush();
  }
  assert.equal(w.debugSnapshot().loaded, 1, "slot phải load xong");
  const c = countersOf(w);
  assert.equal(c.playOk, 0, `slot gain-0 không được phát (playOk ${c.playOk})`);
  assert.equal(c.holdBranchRestart ?? 0, 0, "slot chưa phát không được hold-restart");
});

await okAsync("hold restart: playhead ngoài cửa sổ + rebuild hỏng → playFalse bị chặn ≤1/giây", async () => {
  // Buffer 4 kênh 44,1 kHz: pcmBytes ≈ 213 MB > trần cache 160 MB nên
  // lần load nào cũng qua decodeAudioData (không lấy cache decode-once
  // đợt 197 — cache sẽ cứu rebuild ngay cả khi decode bị chặn).
  // Khi chặn, decodeAudioData treo mãi (promise không resolve) → rebuild
  // không bao giờ xong → cửa sổ không về.
  const tone44 = new Float32Array(301 * 44100).fill(0.5);
  const decodedNoCache = fakeBuffer([tone44, tone44, tone44, tone44], 44100);
  let blocked = false;
  const f = makeFakeCtx(decodedNoCache, {
    blockDecode: () => blocked,
  });
  const w = new ReverseAudioWiring(f.ctx, {}, async () => new ArrayBuffer(8));
  const { t } = await driveToPlaying(w, f.setNow);
  // Chặn decode rồi nhảy playhead ra ngoài cửa sổ cũ [~270, ~300]
  // (ph=268): rebuild kích hoạt nhưng hỏng → cửa sổ không về → mọi
  // lần thử hold-restart đều false; chặn 1/giây phải giữ playFalse tăng ≤1.
  blocked = true;
  let tt = t;
  tt += 0.1;
  f.setNow(tt);
  w.tick(268, [entry(268)]);
  await flush();
  const mid = countersOf(w);
  assert.equal(w.isPlaying, false, "ph ngoài cửa sổ phải dừng phát");
  assert.equal(mid.holdBranchRestart ?? 0, 0, "ngoài cửa sổ không restart được");
  // 20 tick hold dồn trong 1,0 s ctxT → tối đa 1 lần thử nữa (chặn spam).
  for (let i = 0; i < 20; i++) {
    tt += 0.05;
    f.setNow(tt);
    w.tick(268, [entry(268)]);
    await flush();
  }
  const after = countersOf(w);
  assert.equal(after.holdBranchRestart ?? 0, 0, "rebuild hỏng thì không restart được");
  assert.ok(
    after.playFalse <= mid.playFalse + 1,
    `playFalse tăng quá nhanh: ${mid.playFalse} -> ${after.playFalse} (chặn 1/giây)`,
  );
});

ok("counter holdBranchRestart tồn tại trong debugSnapshot", () => {
  const f = makeFakeCtx(decoded);
  const w = new ReverseAudioWiring(f.ctx, {}, async () => new ArrayBuffer(8));
  assert.equal(countersOf(w).holdBranchRestart, 0);
});

void ReverseAudioPlayer;
console.log(`reverseAudio206P3: ${pass} test PASS`);
