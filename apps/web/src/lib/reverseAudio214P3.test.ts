// reverseAudio214P3.test.ts — Đợt 214 P3: SÀN J 15 s (quyết (o2)-213).
// Parent phán: TĂNG sàn J 12 s → 15 s (`preloadSec = min(25, max(15,
// 3×lastDecodeSec + 1))`); hệ số 3× GIỮ NGUYÊN (đổi một biến một lúc);
// leo thang 20 s vẫn làm cứu; vạch cảnh báo tiếp: vọt > 7,5×.
// File này KHÓA sàn 15 s ở cả hai tầng: hàm thuần adaptivePreloadSec
// (§1) + hành vi trigger ở wiring (§2: mép trigger = windowStart + 15
// khi decode trước nhỏ). Test chạy bằng fake ctx như test 207 (decode
// có trễ thật bằng setTimeout để lastDecodeMs đo được bằng Date.now()).
//   node --experimental-strip-types apps/web/src/lib/reverseAudio214P3.test.ts
import assert from "node:assert/strict";
import {
  ReverseAudioPlayer,
  type ReversedAudioBufferLike,
  type ReversedAudioContextLike,
} from "./reverseAudio.ts";
import {
  ReverseAudioWiring,
  adaptivePreloadSec,
  REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC,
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

/** Fake ctx với decodeAudioData trễ thật (delayMs đổi được theo pha) — như test 207. */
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

// --- §1. Hàm thuần: sàn J15 ---

ok("J15 thuần: hằng sàn = 15 s", () => {
  assert.equal(REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC, 15);
});

ok("J15 thuần: sàn 15 s khi chưa có số đo / decode nhỏ", () => {
  assert.equal(adaptivePreloadSec(0), 15);
  assert.equal(adaptivePreloadSec(-100), 15);
  assert.equal(adaptivePreloadSec(NaN), 15);
  assert.equal(adaptivePreloadSec(1000), 15); // 3×1+1=4 → sàn 15
  assert.equal(adaptivePreloadSec(2000), 15); // 3×2+1=7 → sàn 15
  assert.equal(adaptivePreloadSec(4666), 15); // 3×4,666+1=14,998 → sàn 15
  assert.ok(approx(adaptivePreloadSec(4667), 15.001), `4667 → ${adaptivePreloadSec(4667)}`); // biên sàn
});

ok("J15 thuần: bao phủ các ca vọt xấu nhất đã quan sát", () => {
  // 213-a #2 (vọt 6,61×): decode-trước 1,013 s → J15 = 15 s > decode-sau 6,691 s.
  assert.equal(adaptivePreloadSec(1013), 15);
  assert.ok(15 > 6.691, "sàn 15 bao phủ decode-sau 6,691 s của 213-a #2");
  // 212-long #4 (vọt 3,98×): decode-trước 2,001 s → J15 = 15 s > decode-sau 7,973 s.
  assert.equal(adaptivePreloadSec(2001), 15);
  assert.ok(15 > 7.973, "sàn 15 bao phủ decode-sau 7,973 s của 212-long #4");
  // Trường hợp xấu nhất theo logic (o2)-213: decode-trước ~2 s × vọt 6,61 = ~13,2 s < 15 s.
  assert.ok(2 * 6.61 < 15, "2 s × 6,61× = 13,22 s < sàn 15 s");
  // Vạch cảnh báo tiếp (o2)-213: vọt > 7,5× sau decode 2 s → 15,0 s = sàn (mỏng).
  assert.ok(2 * 7.5 >= 15, "2 s × 7,5× = 15,0 s chạm sàn — vạch cảnh báo");
});

ok("J15 thuần: hệ số 3× + trần 25 s không đổi", () => {
  assert.ok(approx(adaptivePreloadSec(5000), 16), `5000 → ${adaptivePreloadSec(5000)}`);
  assert.ok(approx(adaptivePreloadSec(7000), 22), `7000 → ${adaptivePreloadSec(7000)}`);
  assert.equal(adaptivePreloadSec(8000), 25); // 3×8+1=25 đúng trần
  assert.equal(adaptivePreloadSec(18620), 25); // case 205-B → trần
});

// --- §2. Wiring: mép trigger = windowStart + 15 s khi decode trước nhỏ ---

await okAsync("J15 wiring: preload lần 1 = 15 s (sàn) + trigger đúng mép 15 s", async () => {
  const tone44 = new Float32Array(301 * 44100).fill(0.5);
  const decodedNoCache = fakeBuffer([tone44, tone44, tone44, tone44], 44100);
  const f = makeFakeCtx(decodedNoCache);
  const w = new ReverseAudioWiring(f.ctx, {}, async () => new ArrayBuffer(8));

  // Pha A: decode cửa sổ đầu chậm 3 s thật → lastDecodeMs ≈ 3000 → J15 = 15 s.
  f.delay.ms = 3000;
  let t = 0;
  let ph = 300;
  t += 0.1;
  f.setNow(t);
  w.tick(ph, [entry(ph)]);
  await flush();
  let loaded = false;
  for (let i = 0; i < 200 && !loaded; i++) {
    await sleep(50);
    await flush();
    loaded = w.debugSnapshot().loaded >= 1;
  }
  assert.ok(loaded, "cửa sổ đầu phải load xong trong 10 s");
  const firstMs = countersOf(w).lastWindowDecodeMs;
  assert.ok(firstMs >= 2000, `decode cửa sổ đầu phải ≥ 2000 ms, đo được ${firstMs}`);
  const expectedPreload1 = adaptivePreloadSec(firstMs);
  assert.equal(expectedPreload1, 15, `decode đầu ~3 s → J15 phải = sàn 15 s, được ${expectedPreload1}`);
  assert.equal(windowsOf(w)[0].preloadSec, 15, "snapshot preloadSec phải = 15 s");
  assert.equal(windowsOf(w)[0].preloadFallback20, false);

  // Lái playhead xuống (dừng tick trong lúc rebuilding để ph/ctxT đứng yên).
  const driveTo = async (targetPh: number): Promise<void> => {
    for (let i = 0; i < 3000 && ph > targetPh; i++) {
      t += 0.1;
      ph -= 0.1;
      f.setNow(t);
      w.tick(ph, [entry(ph)]);
      await flush();
      for (let j = 0; j < 400 && (windowsOf(w)[0]?.rebuilding ?? false); j++) {
        await sleep(50);
        await flush();
      }
    }
    if (ph > targetPh) throw new Error(`không lái được tới ph=${targetPh} (dừng ở ${ph})`);
  };
  await driveTo(298);
  assert.ok(countersOf(w).playOk >= 1, `phải phát được đoạn (playOk ${countersOf(w).playOk})`);

  // Pha B: decode nhanh (0 ms). Mép trigger R2' lần 1 = windowStartSec + 15
  // (tính từ snapshot, như test 207 — tránh ph cứng dịch dưới tải).
  f.delay.ms = 0;
  const edgeB =
    windowsOf(w)[0].windowStartSec + windowsOf(w)[0].preloadSec;
  assert.ok(Math.abs(edgeB - (windowsOf(w)[0].windowStartSec + 15)) < 1e-9,
    `mép trigger lần 1 phải = windowStart + 15 s, được ${edgeB}`);
  await driveTo(edgeB + 0.5);
  assert.equal(countersOf(w).windowRebuilds, 0, `ph=${(edgeB + 0.5).toFixed(1)} còn trên mép J15 ${edgeB.toFixed(2)} thì không rebuild`);
  await driveTo(edgeB - 0.5);
  assert.equal(countersOf(w).windowRebuilds, 1, `ph=${(edgeB - 0.5).toFixed(1)} (< mép J15 ${edgeB.toFixed(2)}) phải rebuild lần 1`);
  assert.equal(countersOf(w).preloadR2Triggers, 1, "trigger lần 1 phải đếm R2'");
  assert.equal(countersOf(w).preloadSecUsed, 15, "preload lần 1 phải = 15 s (sàn J15)");
  assert.equal(countersOf(w).preloadEscalations, 0, "decode tức thì không leo thang");
});

console.log(`\n214P3: ${pass} test pass`);
void ReverseAudioPlayer;
