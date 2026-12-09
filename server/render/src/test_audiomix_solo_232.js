#!/usr/bin/env node
/**
 * test_audiomix_solo_232.js — Test THẬT solo phía render, PHẦN MỞ RỘNG đợt 232 P1.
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
 * + test_audiomix_solo_231.js (6/6)
 * — chạy lại nguyên vẹn, không sửa. (Tổng solo dry-run trước đợt 232:
 *   11 + 4×12 + 8 + 6 + 6 + 6 + 6 + 6 = 97 — đếm lại từng file, xem F-227-P1-1.)
 * PHẦN MỚI đợt 232 (E21 + đối chứng, 6 assert):
 *  Y.  A nhạc + B giọng pan 0 + ducking voice=b, ngưỡng -25 dB →
 *      sidechaincompress CÓ; threshold=0.056234 (= 10^(-25/20)),
 *      mix=0.748811 (= 1-10^(-12/20)); count eval=frame == 0 (phẳng,
 *      không keyframe); KHÔNG filter pan nào (pan 0); amix cuối inputs=2.
 *      (Render thật: độ sâu duck 0,51/0,52 dB — chỉ dư soft-knee — xem e21-232.json.)
 *  Y2. Như Y nhưng ngưỡng -37 dB → threshold=0.014125 (= 10^(-37/20));
 *      mix=0.748811 giữ nguyên; sidechaincompress CÓ; eval=frame == 0.
 *      (Render thật: độ sâu duck 5,59/5,56 dB — khớp mô hình Lsc0 5,55 dB
 *      trong 0,04 dB.)
 *  Z.  Như Y nhưng ngưỡng -31 dB (đối chứng E16/E20) → threshold=0.028184;
 *      mix=0.748811; sidechaincompress CÓ; eval=frame == 0.
 *      (Render thật: độ sâu duck 2,93/2,94 dB — tái hiện 2,91 dB.)
 *  Z2. Như Y nhưng ducking TẮT → KHÔNG sidechaincompress;
 *      amix cuối inputs=2 (amix thường).
 *  Z3. (MỚI đợt 232) Như Y nhưng duckAmountDb=6 → mix=0.498813
 *      (= 1-10^(-6/20)); threshold=0.056234 giữ nguyên; sidechaincompress CÓ;
 *      eval=frame == 0.
 *  Z4. (MỚI đợt 232) Như Y2 nhưng ratio=8 → ratio=8 trong graph;
 *      threshold=0.014125 giữ nguyên; mix=0.748811; sidechaincompress CÓ;
 *      eval=frame == 0.
 *
 * Cách chạy: node src/test_audiomix_solo_232.js (cần ffmpeg — chỉ dry-run,
 * không render thật). File tạm nằm trong os.tmpdir().
 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const work = fs.mkdtempSync(path.join(os.tmpdir(), "vcut-solo232-"));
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
const finalAmixInputs = (g) => {
  const ms = [...g.out.matchAll(/amix=inputs=(\d+)/g)].map((m) => Number(m[1]));
  return ms.length ? ms[ms.length - 1] : null;
};
const DUCK232 = { enabled: true, voiceTrackId: "b", thresholdDb: -25, ratio: 4,
  attackMs: 20, releaseMs: 250, duckAmountDb: 12 };

// Spec E21: video câm + A nhạc (tone 440/660) + B giọng (tone 880/1320) + ducking.
// duck: true = ducking BẬT; duckOver: ghi đè tham số ducking.
const specE21 = (duck = true, duckOver = {}) => ({
  version: "0.2.0",
  meta: { name: "solo232-e21", width: 320, height: 240, fps: 30 },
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
  ...(duck ? { ducking: { ...DUCK232, ...duckOver } } : {}),
});

// ---- Y. E21: ducking voice=b, ngưỡng -25 dB → threshold=0.056234 ----
// sidechaincompress CÓ; mix=0.748811; count eval=frame == 0; KHÔNG filter pan (pan 0);
// amix cuối inputs=2.
{
  const g = dryRun(specE21(true, { thresholdDb: -25 }), "y-e21-duckThr-25");
  ok(g.status === 0 && hasSidechain(g) && countPan(g) === 0 &&
    g.out.includes("threshold=0.056234") && g.out.includes("mix=0.748811") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Y E21 duck thr-25: sidechaincompress=${hasSidechain(g)}, pan=stereo count=${countPan(g)}, ` +
    `threshold=0.056234=${g.out.includes("threshold=0.056234")}, ` +
    `mix=0.748811=${g.out.includes("mix=0.748811")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Y2. E21 nhưng ngưỡng -37 dB → threshold=0.014125 ----
// sidechaincompress CÓ; mix=0.748811; eval=frame == 0; KHÔNG filter pan.
{
  const g = dryRun(specE21(true, { thresholdDb: -37 }), "y2-e21-duckThr-37");
  ok(g.status === 0 && hasSidechain(g) && countPan(g) === 0 &&
    g.out.includes("threshold=0.014125") && g.out.includes("mix=0.748811") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Y2 E21 duck thr-37: sidechaincompress=${hasSidechain(g)}, pan=stereo count=${countPan(g)}, ` +
    `threshold=0.014125=${g.out.includes("threshold=0.014125")}, ` +
    `mix=0.748811=${g.out.includes("mix=0.748811")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z. E21 nhưng ngưỡng -31 dB (đối chứng E16/E20) → threshold=0.028184 ----
// sidechaincompress CÓ; mix=0.748811; eval=frame == 0.
{
  const g = dryRun(specE21(true, { thresholdDb: -31 }), "z-e21-duckThr-31");
  ok(g.status === 0 && hasSidechain(g) && countPan(g) === 0 &&
    g.out.includes("threshold=0.028184") && g.out.includes("mix=0.748811") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Z E21 duck thr-31: sidechaincompress=${hasSidechain(g)}, pan=stereo count=${countPan(g)}, ` +
    `threshold=0.028184=${g.out.includes("threshold=0.028184")}, ` +
    `mix=0.748811=${g.out.includes("mix=0.748811")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z2. E21 nhưng ducking TẮT → KHÔNG sidechaincompress ----
// amix cuối inputs=2 (amix thường, không sidechain).
{
  const g = dryRun(specE21(false), "z2-e21-noduck");
  ok(g.status === 0 && !hasSidechain(g) && finalAmixInputs(g) === 2,
    `Z2 E21 noduck: sidechaincompress=${hasSidechain(g)}, ` +
    `amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z3. (MỚI đợt 232) E21 nhưng duckAmountDb=6 → mix=0.498813, threshold -25 giữ nguyên ----
// sidechaincompress CÓ; threshold=0.056234; eval=frame == 0.
{
  const g = dryRun(specE21(true, { thresholdDb: -25, duckAmountDb: 6 }), "z3-e21-duckThr-25-amt6");
  ok(g.status === 0 && hasSidechain(g) && countPan(g) === 0 &&
    g.out.includes("threshold=0.056234") && g.out.includes("mix=0.498813") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Z3 E21 duck thr-25 amt6: sidechaincompress=${hasSidechain(g)}, pan=stereo count=${countPan(g)}, ` +
    `threshold=0.056234=${g.out.includes("threshold=0.056234")}, ` +
    `mix=0.498813=${g.out.includes("mix=0.498813")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z4. (MỚI đợt 232) E21 nhưng ratio=8 → ratio=8, threshold -37 giữ nguyên ----
// sidechaincompress CÓ; threshold=0.014125; mix=0.748811; eval=frame == 0.
{
  const g = dryRun(specE21(true, { thresholdDb: -37, ratio: 8 }), "z4-e21-duckThr-37-ratio8");
  ok(g.status === 0 && hasSidechain(g) && countPan(g) === 0 &&
    g.out.includes("threshold=0.014125") && g.out.includes("mix=0.748811") &&
    g.out.includes("ratio=8") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Z4 E21 duck thr-37 ratio8: sidechaincompress=${hasSidechain(g)}, pan=stereo count=${countPan(g)}, ` +
    `threshold=0.014125=${g.out.includes("threshold=0.014125")}, ` +
    `mix=0.748811=${g.out.includes("mix=0.748811")}, ratio=8=${g.out.includes("ratio=8")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}

console.log(`\n== test_audiomix_solo_232: ${pass} pass, ${fail} fail (tmp: ${work}) ==`);
process.exit(fail === 0 ? 0 : 1);
