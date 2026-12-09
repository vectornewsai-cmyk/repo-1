#!/usr/bin/env node
/**
 * test_audiomix_solo_236.js — Test THẬT solo phía render, PHẦN MỞ RỘNG đợt 235 P1.
 *
 * Bổ sung cho test_audiomix_solo_213.js (11/11) + test_audiomix_solo_214.js
 * (4/4) + test_audiomix_solo_215.js (4/4) + test_audiomix_solo_216.js (4/4)
 * + test_audiomix_solo_217.js (4/4) + test_audiomix_solo_218.js (4/4)
 * + test_audiomix_solo_219.js (4/4) + test_audiomix_solo_220.js (4/4)
 * + test_audiomix_solo_221.js (4/4) + test_audiomix_solo_222.js (4/4)
 * + test_audiomix_solo_223.js (4/4) + test_audiomix_solo_224.js (4/4)
 * + test_audiomix_solo_225.js (4/4) + test_audiomix_solo_226.js (8/8)
 * + test_audiomix_solo_227.js (6/6) + test_audiomix_solo_228.js (6/6)
 * + test_audiomix_solo_229.js (6/6) + test_audiomix_solo_230.js (6/6)
 * + test_audiomix_solo_231.js (6/6) + test_audiomix_solo_232.js (6/6)
 * + test_audiomix_solo_233.js (6/6) + test_audiomix_solo_234.js (9/9)
 * + test_audiomix_solo_235.js (12/12)
 * — chạy lại nguyên vẹn, không sửa. (Tổng solo dry-run trước đợt 236:
 *   11 + 4×12 + 8 + 6×7 + 9 + 12 = 130 — đếm lại từng file, xem F-227-P1-1.)
 * PHẦN MỚI đợt 235 (fix [ddk] mở rộng — 3 assert X/X2/X3 — chạy lại nguyên vẹn,
 * không sửa) + PHẦN MỚI đợt 236 (sidechain EQ — 3 assert S/S2/S3, xem cuối file).
 * PHẦN MỚI đợt 234 (E23 + fix [ddk] + đối chứng, 9 assert — giữ nguyên 6 assert E22 — chạy lại nguyên vẹn, không sửa):
 *  Y.  A nhạc + B giọng pan 0 + ducking voice=b, thr -31 dB, ratio 2 →
 *      sidechaincompress CÓ; threshold=0.028184 (= 10^(-31/20)),
 *      mix=0.748811 (= 1-10^(-12/20)); ratio=2; count eval=frame == 0
 *      (phẳng, không keyframe); KHÔNG filter pan nào (pan 0);
 *      amix cuối inputs=2.
 *      (Render thật: độ sâu duck 2,00/1,99 dB — khớp mô hình Lsc0 1,98 dB
 *      trong 0,02 dB — xem e22-233.json.)
 *  Y2. Như Y nhưng ratio 8 → ratio=8; threshold=0.028184 giữ nguyên;
 *      mix=0.748811; sidechaincompress CÓ; eval=frame == 0.
 *      (Render thật: độ sâu duck 3,38/3,39 dB — khớp mô hình Lsc0 3,35 dB
 *      trong 0,04 dB.)
 *  Z.  Như Y nhưng ratio 4 (đối chứng E16/E20/E21) → ratio=4;
 *      threshold=0.028184; mix=0.748811; sidechaincompress CÓ; eval=frame == 0.
 *      (Render thật: độ sâu duck 2,93/2,94 dB — tái hiện 2,91 dB.)
 *  Z2. Như Y nhưng ducking TẮT → KHÔNG sidechaincompress;
 *      amix cuối inputs=2 (amix thường).
 *  Z3. (MỚI đợt 233) Như Y nhưng duckAmountDb=6 → mix=0.498813
 *      (= 1-10^(-6/20)); ratio=2 giữ nguyên; threshold=0.028184;
 *      sidechaincompress CÓ; eval=frame == 0.
 *  W.  (MỚI đợt 234) Fix [ddk] F-232-P1-2: ducking C1 -> nhánh nhạc
 *      apad=whole_dur=4.3 (D+0,3) và sidechaincompress có atrim=0:4 ngay sau
 *      (xem render.js); amix cuối inputs=2; eval=frame == 0.
 *  W2. (MỚI đợt 234) Ducking TẮT -> KHÔNG có whole_dur=4.3 trong graph
 *      (fix chỉ nằm trên đường ducking); amix cuối inputs=2.
 *  W3. (MỚI đợt 234) E23: attackMs=50 + releaseMs=1000 -> graph chứa
 *      attack=50 và release=1000; threshold=0.028184; mix=0.748811;
 *      sidechaincompress CÓ; eval=frame == 0.
 *  Z4. (MỚI đợt 233) Như Y2 nhưng attackMs=5 → attack=5 trong graph;
 *      ratio=8 giữ nguyên; threshold=0.028184; mix=0.748811;
 *      sidechaincompress CÓ; eval=frame == 0.
 *
 * PHẦN MỚI đợt 235 (fix [ddk] MỞ RỘNG — đệm CẢ HAI nhánh, 3 assert):
 *  X.  Fix mở rộng F-232-P1-2 (chẩn đoán G): ducking C1 -> `apad=whole_dur=4.3`
 *      xuất hiện ĐÚNG 2 lần trong graph (nhánh nhạc [dmus] + nhánh giọng [dvoi]);
 *      đoạn [dvoi] KHÔNG có atrim; sidechaincompress có atrim=0:4 ngay sau;
 *      amix cuối inputs=2; eval=frame == 0.
 *      (Render thật đợt 235: [ddk] cắt 0/10, full-mix bước 0/10, cặp 10/10;
 *      đối chứng A0 kiểu 234 cắt 6/10 — xem ddk235-results.json.)
 *  X2. Như X nhưng giọng chỉ 3 s (nhạc 4 s — đúng kịch bản lỗi gốc: sidechain
 *      EOF trước D): graph vẫn có ĐÚNG 2× apad=whole_dur=4.3 + atrim=0:4 sau
 *      sidechaincompress (đệm tính theo D, không theo độ dài clip giọng).
 *  X3. Như X nhưng attackMs=5 + releaseMs=1000 (E23): graph vẫn có ĐÚNG 2×
 *      apad=whole_dur=4.3 + attack=5 + release=1000 (fix trực giao attack/release).
 *
 * Cách chạy: node src/test_audiomix_solo_236.js (cần ffmpeg — chỉ dry-run,
 * không render thật). File tạm nằm trong os.tmpdir().
 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const work = fs.mkdtempSync(path.join(os.tmpdir(), "vcut-solo236-"));
const mediaDir = path.join(work, "media");
fs.mkdirSync(mediaDir, { recursive: true });
// Media cho dry-run: video đen 320x240 4s (không audio) + tone 440 Hz /
// 880 Hz stereo 4s (biên độ 0.5).
function ff(args, label) {
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", ...args], { encoding: "utf8" });
  if (r.status !== 0) { console.error(`không tạo được media (${label}): ${(r.stderr || "").slice(-500)}`); process.exit(2); }
}
ff(["-f", "lavfi", "-i", "color=c=black:s=320x240:d=4", "-c:v", "libx264",
  "-pix_fmt", "yuv420p", path.join(mediaDir, "black.mp4")], "black");
ff(["-f", "lavfi", "-i", "sine=frequency=440:duration=4", "-f", "lavfi", "-i",
  "sine=frequency=660:duration=4", "-filter_complex",
  "[0:a][1:a]amerge=inputs=2,volume=0.5[a]", "-map", "[a]", "-ar", "48000",
  path.join(mediaDir, "tone.wav")], "tone440+660");
ff(["-f", "lavfi", "-i", "sine=frequency=880:duration=4", "-f", "lavfi", "-i",
  "sine=frequency=1320:duration=4", "-filter_complex",
  "[0:a][1:a]amerge=inputs=2,volume=0.5[a]", "-map", "[a]", "-ar", "48000",
  path.join(mediaDir, "tone880.wav")], "tone880+1320");

let pass = 0, fail = 0;
function ok(cond, msg) {
  if (cond) { pass++; console.log(`  PASS ${msg}`); }
  else { fail++; console.log(`  FAIL ${msg}`); }
}
function dryRun(spec, name) {
  const specPath = path.join(work, `${name}.json`);
  fs.writeFileSync(specPath, JSON.stringify(spec));
  const r = spawnSync("node", ["src/render.js", "--spec", specPath,
    "--out", path.join(work, `${name}.mp4`), "--media-dir", mediaDir, "--dry-run"],
    { cwd: ROOT, encoding: "utf8" });
  return { status: r.status, out: (r.stdout || "").toString(), err: (r.stderr || "").toString() };
}
const hasSidechain = (g) => g.out.includes("sidechaincompress");
const countEvalFrame = (g) => (g.out.match(/eval=frame/g) || []).length;
const countPan = (g) => (g.out.match(/pan=stereo/g) || []).length;
const countPad43 = (g) => (g.out.match(/apad=whole_dur=4\.3/g) || []).length;
const segOf = (g, label) => {
  const segs = g.out.split(";");
  return segs.find((s) => s.includes(`[${label}]`)) || "";
};
const finalAmixInputs = (g) => {
  const ms = [...g.out.matchAll(/amix=inputs=(\d+)/g)].map((m) => Number(m[1]));
  return ms.length ? ms[ms.length - 1] : null;
};
const DUCK233 = { enabled: true, voiceTrackId: "b", thresholdDb: -31, ratio: 4,
  attackMs: 20, releaseMs: 250, duckAmountDb: 12 };
const DUCK235 = DUCK233;

// Spec E22: video câm + A nhạc (tone 440/660) + B giọng (tone 880/1320) + ducking.
// duck: true = ducking BẬT; duckOver: ghi đè tham số ducking.
const specE22 = (duck = true, duckOver = {}) => ({
  version: "0.2.0",
  meta: { name: "solo236-e23", width: 320, height: 240, fps: 30 },
  tracks: [
    { id: "v", kind: "video", clips: [
      { id: "vc", kind: "video", src: "black.mp4", start: 0, duration: 4, in: 0, out: 4, sourceAudioMode: "mute" },
    ] },
    { id: "a", kind: "audio", clips: [
      { id: "ta", kind: "audio", src: "tone.wav", start: 0, duration: 4, in: 0, out: 4 },
    ] },
    { id: "b", kind: "audio", clips: [
      { id: "tb", kind: "audio", src: "tone880.wav", start: 0, duration: 4, in: 0, out: 4 },
    ] },
  ],
  ...(duck ? { ducking: { ...DUCK235, ...duckOver } } : {}),
});

// ---- Y. E22: ducking voice=b, thr -31 dB, ratio 2 → ratio=2, threshold=0.028184 ----
// sidechaincompress CÓ; mix=0.748811; count eval=frame == 0; KHÔNG filter pan (pan 0);
// amix cuối inputs=2.
{
  const g = dryRun(specE22(true, { ratio: 2 }), "y-e22-duckRatio2");
  ok(g.status === 0 && hasSidechain(g) && countPan(g) === 0 &&
    g.out.includes("threshold=0.028184") && g.out.includes("mix=0.748811") &&
    g.out.includes("ratio=2") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Y E22 duck ratio2: sidechaincompress=${hasSidechain(g)}, pan=stereo count=${countPan(g)}, ` +
    `threshold=0.028184=${g.out.includes("threshold=0.028184")}, ` +
    `mix=0.748811=${g.out.includes("mix=0.748811")}, ratio=2=${g.out.includes("ratio=2")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Y2. E22 nhưng ratio 8 → ratio=8; threshold=0.028184 giữ nguyên ----
// sidechaincompress CÓ; mix=0.748811; eval=frame == 0; KHÔNG filter pan.
{
  const g = dryRun(specE22(true, { ratio: 8 }), "y2-e22-duckRatio8");
  ok(g.status === 0 && hasSidechain(g) && countPan(g) === 0 &&
    g.out.includes("threshold=0.028184") && g.out.includes("mix=0.748811") &&
    g.out.includes("ratio=8") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Y2 E22 duck ratio8: sidechaincompress=${hasSidechain(g)}, pan=stereo count=${countPan(g)}, ` +
    `threshold=0.028184=${g.out.includes("threshold=0.028184")}, ` +
    `mix=0.748811=${g.out.includes("mix=0.748811")}, ratio=8=${g.out.includes("ratio=8")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z. E22 nhưng ratio 4 (đối chứng E16/E20/E21) → ratio=4, threshold=0.028184 ----
// sidechaincompress CÓ; mix=0.748811; eval=frame == 0.
{
  const g = dryRun(specE22(true, { ratio: 4 }), "z-e22-duckRatio4");
  ok(g.status === 0 && hasSidechain(g) && countPan(g) === 0 &&
    g.out.includes("threshold=0.028184") && g.out.includes("mix=0.748811") &&
    g.out.includes("ratio=4") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Z E22 duck ratio4: sidechaincompress=${hasSidechain(g)}, pan=stereo count=${countPan(g)}, ` +
    `threshold=0.028184=${g.out.includes("threshold=0.028184")}, ` +
    `mix=0.748811=${g.out.includes("mix=0.748811")}, ratio=4=${g.out.includes("ratio=4")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z2. E22 nhưng ducking TẮT → KHÔNG sidechaincompress ----
// amix cuối inputs=2 (amix thường, không sidechain).
{
  const g = dryRun(specE22(false), "z2-e22-noduck");
  ok(g.status === 0 && !hasSidechain(g) && finalAmixInputs(g) === 2,
    `Z2 E22 noduck: sidechaincompress=${hasSidechain(g)}, ` +
    `amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z3. (MỚI đợt 233) E22 nhưng duckAmountDb=6 → mix=0.498813, ratio 2 giữ nguyên ----
// sidechaincompress CÓ; threshold=0.028184; eval=frame == 0.
{
  const g = dryRun(specE22(true, { ratio: 2, duckAmountDb: 6 }), "z3-e22-duckRatio2-amt6");
  ok(g.status === 0 && hasSidechain(g) && countPan(g) === 0 &&
    g.out.includes("threshold=0.028184") && g.out.includes("mix=0.498813") &&
    g.out.includes("ratio=2") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Z3 E22 duck ratio2 amt6: sidechaincompress=${hasSidechain(g)}, pan=stereo count=${countPan(g)}, ` +
    `threshold=0.028184=${g.out.includes("threshold=0.028184")}, ` +
    `mix=0.498813=${g.out.includes("mix=0.498813")}, ratio=2=${g.out.includes("ratio=2")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z4. (MỚI đợt 233) E22 nhưng attackMs=5 → attack=5, ratio 8 giữ nguyên ----
// sidechaincompress CÓ; threshold=0.028184; mix=0.748811; eval=frame == 0.
{
  const g = dryRun(specE22(true, { ratio: 8, attackMs: 5 }), "z4-e22-duckRatio8-atk5");
  ok(g.status === 0 && hasSidechain(g) && countPan(g) === 0 &&
    g.out.includes("threshold=0.028184") && g.out.includes("mix=0.748811") &&
    g.out.includes("ratio=8") && g.out.includes("attack=5") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Z4 E22 duck ratio8 atk5: sidechaincompress=${hasSidechain(g)}, pan=stereo count=${countPan(g)}, ` +
    `threshold=0.028184=${g.out.includes("threshold=0.028184")}, ` +
    `mix=0.748811=${g.out.includes("mix=0.748811")}, ratio=8=${g.out.includes("ratio=8")}, attack=5=${g.out.includes("attack=5")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}


// ---- W. (MỚI đợt 234) Fix [ddk]: nhạc apad whole_dur=4.3 + atrim=0:4 sau sidechaincompress ----
{
  const g = dryRun(specE22(true, { ratio: 4 }), "w-ddk-fix");
  const scSeg = (g.out.match(/sidechaincompress=[^;]+/) || [""])[0];
  ok(g.status === 0 && hasSidechain(g) && g.out.includes("apad=whole_dur=4.3") &&
    scSeg.includes("atrim=0:4") && countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `W fix [ddk]: sidechaincompress=${hasSidechain(g)}, apad=whole_dur=4.3=${g.out.includes("apad=whole_dur=4.3")}, ` +
    `atrim-sau-sidechain=${scSeg.includes("atrim=0:4")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- W2. (MỚI đợt 234) Ducking TẮT -> KHÔNG whole_dur=4.3 (fix chỉ trên đường ducking) ----
{
  const g = dryRun(specE22(false), "w2-noduck-no43");
  ok(g.status === 0 && !hasSidechain(g) && !g.out.includes("whole_dur=4.3") && finalAmixInputs(g) === 2,
    `W2 noduck: sidechaincompress=${hasSidechain(g)}, whole_dur=4.3=${g.out.includes("whole_dur=4.3")}, ` +
    `amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- W3. (MỚI đợt 234) E23: attack=50 + release=1000 trong graph ----
{
  const g = dryRun(specE22(true, { attackMs: 50, releaseMs: 1000 }), "w3-e23-atk50-rel1000");
  ok(g.status === 0 && hasSidechain(g) && countPan(g) === 0 &&
    g.out.includes("threshold=0.028184") && g.out.includes("mix=0.748811") &&
    g.out.includes("attack=50") && g.out.includes("release=1000") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `W3 E23 atk50 rel1000: sidechaincompress=${hasSidechain(g)}, attack=50=${g.out.includes("attack=50")}, ` +
    `release=1000=${g.out.includes("release=1000")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}

// ---- X. (MỚI đợt 235) Fix mở rộng: 2× apad=whole_dur=4.3 (nhạc + giọng) ----
{
  const g = dryRun(specE22(true, { ratio: 4 }), "x-ddk-fix-both");
  const scSeg = (g.out.match(/sidechaincompress=[^;]+/) || [""])[0];
  const dvoiSeg = segOf(g, "dvoi");
  ok(g.status === 0 && hasSidechain(g) && countPad43(g) === 2 &&
    !dvoiSeg.includes("atrim=0:4") && scSeg.includes("atrim=0:4") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `X fix [ddk] mở rộng: sidechaincompress=${hasSidechain(g)}, apad=whole_dur=4.3 count=${countPad43(g)}, ` +
    `[dvoi] atrim=${dvoiSeg.includes("atrim=0:4")}, atrim-sau-sidechain=${scSeg.includes("atrim=0:4")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- X2. (MỚI đợt 235) Giọng 3 s / nhạc 4 s: vẫn 2× apad 4.3 (đệm theo D) ----
{
  const specShort = {
    version: "0.2.0",
    meta: { name: "solo236-x2", width: 320, height: 240, fps: 30 },
    tracks: [
      { id: "v", kind: "video", clips: [
        { id: "vc", kind: "video", src: "black.mp4", start: 0, duration: 4, in: 0, out: 4, sourceAudioMode: "mute" },
      ] },
      { id: "a", kind: "audio", clips: [
        { id: "ta", kind: "audio", src: "tone.wav", start: 0, duration: 4, in: 0, out: 4 },
      ] },
      { id: "b", kind: "audio", clips: [
        { id: "tb", kind: "audio", src: "tone880.wav", start: 0, duration: 3, in: 0, out: 3 },
      ] },
    ],
    ducking: { ...DUCK235 },
  };
  const g = dryRun(specShort, "x2-ddk-fix-voice3s");
  const scSeg = (g.out.match(/sidechaincompress=[^;]+/) || [""])[0];
  ok(g.status === 0 && hasSidechain(g) && countPad43(g) === 2 && scSeg.includes("atrim=0:4") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `X2 fix mở rộng giọng-3s: sidechaincompress=${hasSidechain(g)}, apad=whole_dur=4.3 count=${countPad43(g)}, ` +
    `atrim-sau-sidechain=${scSeg.includes("atrim=0:4")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- X3. (MỚI đợt 235) E23 atk5/rel1000 + fix mở rộng: vẫn 2× apad 4.3 ----
{
  const g = dryRun(specE22(true, { attackMs: 5, releaseMs: 1000 }), "x3-e23-atk5-rel1000-fix");
  ok(g.status === 0 && hasSidechain(g) && countPad43(g) === 2 &&
    g.out.includes("attack=5") && g.out.includes("release=1000") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `X3 E23 atk5 rel1000 + fix mở rộng: sidechaincompress=${hasSidechain(g)}, apad=whole_dur=4.3 count=${countPad43(g)}, ` +
    `attack=5=${g.out.includes("attack=5")}, release=1000=${g.out.includes("release=1000")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}

// ---- S. (MỚI đợt 236) Sidechain EQ: sidechainHpHz=300 -> graph có highpass=f=300
// TRƯỚC sidechaincompress (trên bản sao sidechain [dvs]), sidechaincompress CÓ,
// 2× apad 4.3 giữ nguyên (fix [ddk] mở rộng trực giao), amix cuối inputs=2,
// eval=frame == 0. (Render thật đợt 236: xem sc236-runN.json.)
{
  const g = dryRun(specE22(true, { sidechainHpHz: 300 }), "s-sc-hp300");
  const hpIdx = g.out.indexOf("highpass=f=300");
  const scIdx = g.out.indexOf("sidechaincompress=");
  ok(g.status === 0 && hpIdx !== -1 && scIdx !== -1 && hpIdx < scIdx &&
    hasSidechain(g) && countPad43(g) === 2 &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `S sidechain HP 300: highpass=f=300=${hpIdx !== -1} (trước sidechaincompress=${hpIdx !== -1 && scIdx !== -1 && hpIdx < scIdx}), ` +
    `sidechaincompress=${hasSidechain(g)}, apad=whole_dur=4.3 count=${countPad43(g)}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- S2. (MỚI đợt 236) sidechainHpHz=0 tường minh -> KHÔNG highpass (graph y hệt cũ) ----
{
  const g = dryRun(specE22(true, { sidechainHpHz: 0 }), "s2-sc-hp0");
  ok(g.status === 0 && !g.out.includes("highpass=") && hasSidechain(g) &&
    countPad43(g) === 2 && countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `S2 sidechain HP 0: highpass=${g.out.includes("highpass=")}, sidechaincompress=${hasSidechain(g)}, ` +
    `apad=whole_dur=4.3 count=${countPad43(g)}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- S3. (MỚI đợt 236) sidechainHpHz=2001 (ngoài dải 0..2000) -> fail fast ----
{
  const g = dryRun(specE22(true, { sidechainHpHz: 2001 }), "s3-sc-hp2001");
  ok(g.status !== 0 && (g.err.includes("sidechainHpHz") || g.out.includes("sidechainHpHz")),
    `S3 sidechain HP 2001: status=${g.status} (kỳ vọng != 0), lỗi nhắc sidechainHpHz=${g.err.includes("sidechainHpHz") || g.out.includes("sidechainHpHz")}`);
}

console.log(`\n== test_audiomix_solo_236: ${pass} pass, ${fail} fail (tmp: ${work}) ==`);
process.exit(fail === 0 ? 0 : 1);
