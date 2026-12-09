// reverseAudio207P3.test.ts — Đợt 207 P3: ADAPTIVE PRELOAD R2
// (quyết (a3)-206/(r)-206 (3): preload = 2×decode trước + 1 s, sàn
// 5 s, trần 25 s; R2 trượt dưới tải vọt → leo lên dự phòng cố định
// 20 s, dính tới hết phiên của slot).
// Đợt 212 P3 — R2' (J) (quyết (o2)-211, parent xác nhận lại): preload =
// min(25, max(15, 3×decode trước + 1)) — sàn 15 s từ đợt 214 (trước đó
// 12 s ở đợt 212–213); §1 dưới đây khóa công thức J,
// §2 khóa hành vi trigger + leo thang 20 s với J (mép tính từ snapshot).
// Đợt 214 P3 (quyết (o2)-213): sàn J 12 s → 15 s (tỉ lệ vọt max 6,61×
// đã vượt ngưỡng 4×) — §1 cập nhật theo sàn mới; hệ số 3× giữ nguyên.
// Test chạy bằng fake ctx như sim206/test 206 (decode có trễ thật
// bằng setTimeout để lastDecodeMs đo được bằng Date.now() như code
// thật; buffer 4 kênh 44,1 kHz để pcmBytes > trần cache 160 MB nên
// mọi lần load cửa sổ đều qua decodeAudioData — như test 206).
// Đợt 211 P3 — SỬA FLAKY: các biên ph cứng 278/276,5 (pha B) và 242,5/241
// (pha D) giả định preload lần 1 ≈ 7 s, nhưng setTimeout 3000 ms thật
// overshoot dưới tải (đợt 210: 2 lần FAIL ở 2 assert khác nhau; đợt 211
// baseline: FAIL pha D tại 242,5) làm mép trigger dịch — nay mọi biên
// tính từ snapshot (windowStartSec + preloadSec) ±0,5 s.
// Đợt 212 P3 — R2' (J): delay pha C = preload2 + 3 s (thường 18 s,
// vì sàn J là 15 s từ đợt 214) để chắc chắn trượt dù decode lần 1 overshoot.
// Không đổi code production, không đổi hành vi kiểm.
//   node --experimental-strip-types apps/web/src/lib/reverseAudio207P3.test.ts
import assert from "node:assert/strict";
import {
  ReverseAudioPlayer,
  type ReversedAudioBufferLike,
  type ReversedAudioContextLike,
} from "./reverseAudio.ts";
import {
  ReverseAudioWiring,
  adaptivePreloadSec,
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
const sleep = (ms: number): Promise<void> =>
  new Promise((r) => setTimeout(r, ms));
const approx = (a: number, b: number): boolean => Math.abs(a - b) < 1e-9;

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

/** Fake ctx với decodeAudioData trễ thật (delayMs đổi được theo pha). */
function makeFakeCtx(decoded: ReversedAudioBufferLike): {
  ctx: ReversedAudioContextLike;
  setNow: (t: number) => void;
  delay: { ms: number };
} {
  const sources: RecSrc[] = [];
  const gains: RecGain[] = [];
  let now = 0;
  const delay = { ms: 0 };
  const ctx = {
    sampleRate: 44100,
    get currentTime() {
      return now;
    },
    state: "running",
    destination: {},
    decodeAudioData: async () => {
      if (delay.ms > 0) await sleep(delay.ms);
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
  return { ctx, setNow: (t: number) => { now = t; }, delay };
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
const windowsOf = (w: ReverseAudioWiring) => w.debugSnapshot().windows;

// --- §1. Hàm thuần adaptivePreloadSec ---

ok("R2' (J) thuần: sàn 15 s khi chưa có số đo / decode nhỏ", () => {
  assert.equal(adaptivePreloadSec(0), 15);
  assert.equal(adaptivePreloadSec(-100), 15);
  assert.equal(adaptivePreloadSec(NaN), 15);
  assert.equal(adaptivePreloadSec(Infinity), 15);
  assert.equal(adaptivePreloadSec(1000), 15); // 3×1+1=4 → sàn 15
  assert.equal(adaptivePreloadSec(2000), 15); // 3×2+1=7 → sàn 15
  assert.equal(adaptivePreloadSec(3330), 15); // 3×3,33+1=10,99 → sàn 15
  assert.equal(adaptivePreloadSec(3666), 15); // 3×3,666+1≈12,0 → sàn 15
  assert.equal(adaptivePreloadSec(4666), 15); // 3×4,666+1=14,998 → sàn 15
  assert.ok(approx(adaptivePreloadSec(4667), 15.001), `4667 → ${adaptivePreloadSec(4667)}`); // biên sàn: 3×4,667+1=15,001
});

ok("R2' (J) thuần: 3×decode+1 trong khoảng (số thật đợt 211/213)", () => {
  assert.equal(adaptivePreloadSec(3875), 15); // 211-c #2: 3×3,875+1=12,625 → sàn 15 (đợt 212 là 12,625; sàn 15 bao phủ decode sau 11,609 s)
  assert.equal(adaptivePreloadSec(3747), 15); // 208 #1: 3×3,747+1=12,241 → sàn 15 (đợt 212 là 12,241; sàn 15 bao phủ decode sau 9,528 s)
  assert.ok(approx(adaptivePreloadSec(4800), 15.4), `4800 → ${adaptivePreloadSec(4800)}`);
  assert.ok(approx(adaptivePreloadSec(5000), 16), `5000 → ${adaptivePreloadSec(5000)}`);
  assert.ok(approx(adaptivePreloadSec(7000), 22), `7000 → ${adaptivePreloadSec(7000)}`);
});

ok("R2' (J) thuần: trần 25 s khi decode dài", () => {
  assert.equal(adaptivePreloadSec(8000), 25); // 3×8+1=25 đúng trần
  assert.equal(adaptivePreloadSec(12000), 25); // 3×12+1=37 → trần
  assert.equal(adaptivePreloadSec(18620), 25); // case 205-B → trần
  assert.equal(adaptivePreloadSec(60000), 25);
});

ok("counter preload tồn tại trong debugSnapshot (khởi tạo 0)", () => {
  const tone = new Float32Array(301 * 44100).fill(0.5);
  const decoded = fakeBuffer([tone, tone, tone, tone], 44100);
  const f = makeFakeCtx(decoded);
  const w = new ReverseAudioWiring(f.ctx, {}, async () => new ArrayBuffer(8));
  const c = countersOf(w);
  assert.equal(c.preloadSecUsed, 0);
  assert.equal(c.preloadR2Triggers, 0);
  assert.equal(c.preloadFallbackTriggers, 0);
  assert.equal(c.preloadEscalations, 0);
});

// --- §2. Wiring: trigger theo R2' + leo thang dự phòng 20 s ---

await okAsync("R2' (J) wiring: trigger sớm theo decode trước + leo thang 20 s khi trượt", async () => {
  const tone44 = new Float32Array(301 * 44100).fill(0.5);
  const decodedNoCache = fakeBuffer([tone44, tone44, tone44, tone44], 44100);
  const f = makeFakeCtx(decodedNoCache);
  const w = new ReverseAudioWiring(f.ctx, {}, async () => new ArrayBuffer(8));

  // Pha A: decode cửa sổ đầu chậm 3 s thật → lastDecodeMs ≈ 3000.
  f.delay.ms = 3000;
  let t = 0;
  let ph = 300;
  t += 0.1;
  f.setNow(t);
  w.tick(ph, [entry(ph)]);
  await flush();
  // Chờ load xong (poll thật, không tick — decode chạy nền).
  let loaded = false;
  for (let i = 0; i < 200 && !loaded; i++) {
    await sleep(50);
    await flush();
    loaded = w.debugSnapshot().loaded >= 1;
  }
  assert.ok(loaded, "cửa sổ đầu phải load xong trong 10 s");
  const firstMs = countersOf(w).lastWindowDecodeMs;
  assert.ok(firstMs >= 2000, `decode cửa sổ đầu phải ≥ 2000 ms, đo được ${firstMs}`);
  const expectedPreload1 = adaptivePreloadSec(firstMs); // J15: = 15 s (sàn J15; firstMs ≈ 3000 ms → 3×3+1=10 → sàn 15)
  assert.ok(expectedPreload1 >= 15, `R2' lần 1 phải ≥ sàn 15 s, được ${expectedPreload1}`);
  assert.equal(windowsOf(w)[0].preloadSec, expectedPreload1, "snapshot preloadSec phải bằng R2");
  assert.equal(windowsOf(w)[0].preloadFallback20, false);

  // Lái playhead xuống (dừng tick trong lúc rebuilding để ph/ctxT đứng yên).
  const driveTo = async (targetPh: number): Promise<void> => {
    for (let i = 0; i < 3000 && ph > targetPh; i++) {
      t += 0.1;
      ph -= 0.1;
      f.setNow(t);
      w.tick(ph, [entry(ph)]);
      await flush();
      // Đang rebuild → chờ (không tick) tới khi xong.
      for (let j = 0; j < 400 && (windowsOf(w)[0]?.rebuilding ?? false); j++) {
        await sleep(50);
        await flush();
      }
    }
    if (ph > targetPh) throw new Error(`không lái được tới ph=${targetPh} (dừng ở ${ph})`);
  };
  // Phát được đoạn trước khi tới mép (như driveToPlaying của test 206).
  await driveTo(298);
  assert.ok(countersOf(w).playOk >= 1, `phải phát được đoạn (playOk ${countersOf(w).playOk})`);

  // Pha B: decode nhanh (0 ms). Mép trigger R2' lần 1 TÍNH TỪ SNAPSHOT
  // (windowStartSec + preloadSec hiệu dụng) thay vì ph cứng 278/276,5:
  // firstMs đo bằng Date.now() + setTimeout thật nên OVERSHOOT dưới tải
  // (đợt 210/211: mép dịch qua 278 → rebuild sớm tại 278; đợt 210 lần 1
  // mép 20 s dịch qua 242,5 ở pha D) làm ph cứng sai — mép snapshot
  // luôn đúng vì chính code thật dùng nó để trigger (ph < wStart +
  // preloadSec). Biên kiểm ±0,5 s quanh mép (bước tick 0,1 s).
  f.delay.ms = 0;
  const edgeB =
    windowsOf(w)[0].windowStartSec + windowsOf(w)[0].preloadSec;
  await driveTo(edgeB + 0.5);
  assert.equal(countersOf(w).windowRebuilds, 0, `ph=${(edgeB + 0.5).toFixed(1)} còn trên mép R2' ${edgeB.toFixed(2)} thì không rebuild`);
  await driveTo(edgeB - 0.5);
  assert.equal(countersOf(w).windowRebuilds, 1, `ph=${(edgeB - 0.5).toFixed(1)} (< mép R2' ${edgeB.toFixed(2)}) phải rebuild lần 1`);
  assert.equal(countersOf(w).preloadR2Triggers, 1, "trigger lần 1 phải đếm R2'");
  assert.equal(countersOf(w).preloadSecUsed, expectedPreload1, `preload lần 1 phải = R2' (${expectedPreload1})`);
  assert.equal(countersOf(w).preloadEscalations, 0, "decode tức thì không leo thang");

  // Pha C: decode rebuild chậm hơn preload lần 2 → TRƯỢT → leo thang dự
  // phòng 20 s. Mép trigger + preload lần 2 đọc từ snapshot (decode lần 1
  // ≈ 0 ms → R2' = sàn 15 s); delay = preload2 + 3 s
  // (thường = 18 s) để chắc chắn trượt dù decode lần 1 có overshoot
  // dưới tải (preload2 lớn hơn 15 s thì delay 18 s cố định có thể không trượt).
  const preload2 = windowsOf(w)[0].preloadSec;
  const edgeC = windowsOf(w)[0].windowStartSec + preload2;
  f.delay.ms = Math.ceil((preload2 + 3) * 1000);
  await driveTo(edgeC - 0.5);
  assert.equal(countersOf(w).windowRebuilds, 2, `ph=${(edgeC - 0.5).toFixed(1)} (< mép lần 2 ${edgeC.toFixed(2)}) phải rebuild lần 2`);
  assert.equal(countersOf(w).preloadR2Triggers, 2, "trigger lần 2 vẫn dùng R2'");
  assert.equal(countersOf(w).preloadSecUsed, preload2, `preload lần 2 phải = R2' (${preload2})`);
  assert.equal(countersOf(w).preloadEscalations, 1, `decode ${f.delay.ms} ms > preload ${preload2} s phải leo thang 1 lần`);
  assert.equal(windowsOf(w)[0].preloadFallback20, true, "snapshot phải báo đã fallback");
  assert.equal(windowsOf(w)[0].preloadSec, 20, "preload hiệu dụng sau leo thang phải = 20 s");

  // Pha D: decode nhanh lại. Mép trigger lần 3 dùng dự phòng 20 s TÍNH TỪ
  // SNAPSHOT (windowStartSec + 20) thay vì ph cứng 242,5/241 — cửa sổ mới
  // bắt đầu ở ph trigger lần 2 − 30 s nên mép 20 s dịch theo firstMs
  // overshoot (đợt 210/211: mép dịch qua 242,5 → rebuild sớm). LƯU Ý R2'
  // (J): decode lần 2 ≈ 15 s → J = min(25, 3×15+1) = 25 s (trần) > 20 s,
  // nên mép 20 s KHÔNG còn phân biệt được fallback với J như dưới R2 cũ
  // (R2 ≈ 17 s < 20 s) — fallback được chứng minh bằng counters
  // (preloadFallbackTriggers=1, preloadSecUsed=20), không phải bằng mép.
  f.delay.ms = 0;
  const edgeD =
    windowsOf(w)[0].windowStartSec + windowsOf(w)[0].preloadSec;
  await driveTo(edgeD + 0.5);
  assert.equal(countersOf(w).windowRebuilds, 2, `ph=${(edgeD + 0.5).toFixed(1)} còn trên mép 20 s ${edgeD.toFixed(2)} thì không rebuild`);
  await driveTo(edgeD - 0.5);
  assert.equal(countersOf(w).windowRebuilds, 3, `ph=${(edgeD - 0.5).toFixed(1)} (< mép 20 s ${edgeD.toFixed(2)}) phải rebuild lần 3`);
  assert.equal(countersOf(w).preloadFallbackTriggers, 1, "trigger lần 3 phải đếm fallback");
  assert.equal(countersOf(w).preloadSecUsed, 20, "preload lần 3 phải = cố định 20 s");
  assert.equal(countersOf(w).preloadEscalations, 1, "không leo thang lần nữa (đã fallback)");
});

void ReverseAudioPlayer;
console.log(`reverseAudio207P3: ${pass} test PASS`);
