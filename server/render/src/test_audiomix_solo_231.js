#!/usr/bin/env node
/**
 * test_audiomix_solo_231.js — Test THẬT solo phía render, PHẦN MỞ RỘNG đợt 231 P1.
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
 * — chạy lại nguyên vẹn, không sửa. (Tổng solo dry-run trước đợt 231:
 *   11 + 4×12 + 8 + 6 + 6 + 6 + 6 = 91 — đếm lại từng file, xem F-227-P1-1.)
 * PHẦN MỚI đợt 231 (E20 + đối chứng, 6 assert):
 *  Y.  A nhạc + B giọng TRACK pan -1 + ducking voice=b, ngưỡng -31 dB →
 *      sidechaincompress CÓ; `pan=stereo|c0=1*c0|c1=0*c1`
 *      count == 1, xuất hiện TRƯỚC asplit (sidechain lấy mức giọng SAU
 *      pan — chain B: gain -> pan -> adelay -> amix nhánh giọng -> asplit
 *      -> [dvs] -> sidechaincompress); threshold=0.028184 (= 10^(-31/20)),
 *      mix=0.748811 (= 1-10^(-12/20)); count eval=frame == 0 (phẳng,
 *      không keyframe); amix cuối inputs=2.
 *      (Render thật: độ sâu duck 0,66/0,66 dB — đối xứng E18 pan +1
 *      trong 0,00 dB — xem e20-231.json.)
 *  Y2. Như Y nhưng TRACK B pan +1 (đối xứng) → `pan=stereo|
 *      c0=0*c0|c1=1*c1` count == 1, TRƯỚC asplit;
 *      sidechaincompress CÓ; count eval=frame == 0; amix cuối inputs=2.
 *      (Render thật: độ sâu duck 0,66/0,66 dB — khớp E18.)
 *  Z.  Như Y nhưng CLIP B pan -1 (không track pan) → pan filter
 *      `c0=1*c0|c1=0*c1` CÓ, TRƯỚC asplit; sidechaincompress
 *      CÓ; count eval=frame == 0.
 *  Z2. Như Y nhưng ducking TẮT → KHÔNG sidechaincompress; pan filter
 *      `c0=1*c0|c1=0*c1` count == 1; amix cuối inputs=2
 *      (amix thường).
 *  Z3. (MỚI đợt 231) Như Y nhưng CLIP B pan +1 → `pan=stereo|
 *      c0=0*c0|c1=1*c1` count == 1, TRƯỚC asplit; sidechaincompress CÓ;
 *      eval=frame == 0.
 *  Z4. Như Y nhưng duckAmountDb=6 → mix=0.498813 (= 1-10^(-6/20));
 *      threshold=0.028184 giữ nguyên; pan filter -1 count == 1,
 *      TRƯỚC asplit; sidechaincompress CÓ.
 *
 * Cách chạy: node src/test_audiomix_solo_231.js (cần ffmpeg — chỉ dry-run,
 * không render thật). File tạm nằm trong os.tmpdir().
 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const work = fs.mkdtempSync(path.join(os.tmpdir(), "vcut-solo231-"));
const mediaDir = path.join(work, "media");
fs.mkdirSync(mediaDir, { recursive: true });
// Media cho dry-run: video đen 320x240 4s (không audio) + tone 440 Hz /
// 880 Hz stereo 4s (biên độ 0.5).
function ff(args, label) {
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", ...args], { encoding: "utf8" });
  if (r.status !== 0) {
    console.error(`❌ không tạo được media cho dry-run (${label}): ${(r.stderr || "").slice(-500)}`);
    process.exit(2);
  }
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
  if (cond) { pass++; console.log(`   ✅ ${msg}`); }
  else { fail++; console.log(`   ❌ ${msg}`); }
}

// ---- Dry-run qua render.js thật ----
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
const panBeforeAsplit = (g, panStr) => {
  const p = g.out.indexOf(panStr);
  const as = g.out.indexOf("asplit");
  return p >= 0 && as >= 0 && p < as;
};
const finalAmixInputs = (g) => {
  const ms = [...g.out.matchAll(/amix=inputs=(\d+)/g)].map((m) => Number(m[1]));
  return ms.length ? ms[ms.length - 1] : null;
};
const PAN_M1 = "pan=stereo|c0=1*c0|c1=0*c1"; // track/clip pan -1 (equal-power)
const PAN_P1 = "pan=stereo|c0=0*c0|c1=1*c1"; // track/clip pan +1
const DUCK231 = { enabled: true, voiceTrackId: "b", thresholdDb: -31, ratio: 4,
  attackMs: 20, releaseMs: 250, duckAmountDb: 12 };

// Spec E20: video câm + A nhạc (tone 440/660) + B giọng (tone 880/1320) + ducking.
// bTrackOver: pan track B; bClipOver: pan clip B; duck: true = ducking BẬT;
// duckOver: ghi đè tham số ducking.
const specE20 = (bTrackOver = {}, bClipOver = {}, duck = true, duckOver = {}) => ({
  version: "0.2.0",
  meta: { name: "solo231-e20", width: 320, height: 240, fps: 30 },
  tracks: [
    { id: "v", kind: "video", clips: [
      { id: "vc", kind: "video", src: "black.mp4", start: 0, duration: 4, in: 0, out: 4, sourceAudioMode: "mute" },
    ] },
    { id: "a", kind: "audio", clips: [
      { id: "ta", kind: "audio", src: "tone.wav", start: 0, duration: 4, in: 0, out: 4 },
    ] },
    { id: "b", kind: "audio", ...bTrackOver, clips: [
      { id: "tb", kind: "audio", src: "tone880.wav", start: 0, duration: 4, in: 0, out: 4, ...bClipOver },
    ] },
  ],
  ...(duck ? { ducking: { ...DUCK231, ...duckOver } } : {}),
});

// ---- Y. E20: B TRACK pan -1 + ducking voice=b (-31 dB) → sidechain SAU pan ----
// sidechaincompress CÓ; pan=-1 count == 1 TRƯỚC asplit; threshold=0.028184;
// mix=0.748811; count eval=frame == 0; amix cuối inputs=2.
{
  const g = dryRun(specE20({ pan: -1 }), "y-e20-duckTrackPan-1");
  ok(g.status === 0 && hasSidechain(g) && countPan(g) === 1 && panBeforeAsplit(g, PAN_M1) &&
    g.out.includes("threshold=0.028184") && g.out.includes("mix=0.748811") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Y E20 duck+trackB pan-1: sidechaincompress=${hasSidechain(g)}, pan=stereo count=${countPan(g)}, ` +
    `pan-1-truoc-asplit=${panBeforeAsplit(g, PAN_M1)}, threshold=0.028184=${g.out.includes("threshold=0.028184")}, ` +
    `mix=0.748811=${g.out.includes("mix=0.748811")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Y2. E20 nhưng TRACK B pan +1 (đối xứng) → pan filter đảo ngược ----
// pan=+1 count == 1 TRƯỚC asplit; sidechaincompress CÓ; eval=frame == 0.
{
  const g = dryRun(specE20({ pan: 1 }), "y2-e20-duckTrackPan+1");
  ok(g.status === 0 && hasSidechain(g) && countPan(g) === 1 && panBeforeAsplit(g, PAN_P1) &&
    g.out.includes("threshold=0.028184") && g.out.includes("mix=0.748811") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Y2 E20 duck+trackB pan+1: sidechaincompress=${hasSidechain(g)}, pan=stereo count=${countPan(g)}, ` +
    `pan+1-truoc-asplit=${panBeforeAsplit(g, PAN_P1)}, threshold=0.028184=${g.out.includes("threshold=0.028184")}, ` +
    `mix=0.748811=${g.out.includes("mix=0.748811")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z. E20 nhưng CLIP B pan -1 → pan filter CÓ, TRƯỚC asplit ----
// pan=-1 count == 1; sidechaincompress CÓ; count eval=frame == 0.
{
  const g = dryRun(specE20({}, { pan: -1 }), "z-e20-duckClipPan-1");
  ok(g.status === 0 && hasSidechain(g) && countPan(g) === 1 && panBeforeAsplit(g, PAN_M1) &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Z E20 duck+clipB pan-1: sidechaincompress=${hasSidechain(g)}, pan=stereo count=${countPan(g)}, ` +
    `pan-1-truoc-asplit=${panBeforeAsplit(g, PAN_M1)}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z2. E20 nhưng ducking TẮT → KHÔNG sidechaincompress ----
// pan=-1 count == 1; amix cuối inputs=2 (amix thường, không sidechain).
// (Không kiểm pan-trước-asplit: ducking TẮT thì graph không có asplit.)
{
  const g = dryRun(specE20({ pan: -1 }, {}, false), "z2-e20-noduckTrackPan-1");
  ok(g.status === 0 && !hasSidechain(g) && countPan(g) === 1 && finalAmixInputs(g) === 2,
    `Z2 E20 noduck+trackB pan-1: sidechaincompress=${hasSidechain(g)}, pan=stereo count=${countPan(g)}, ` +
    `amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z3. (MỚI đợt 231) E20 nhưng CLIP B pan +1 → pan filter đảo ngược TRƯỚC asplit ----
// pan=+1 count == 1; sidechaincompress CÓ; eval=frame == 0.
{
  const g = dryRun(specE20({}, { pan: 1 }), "z3-e20-duckClipPan+1");
  ok(g.status === 0 && hasSidechain(g) && countPan(g) === 1 && panBeforeAsplit(g, PAN_P1) &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Z3 E20 duck+clipB pan+1: sidechaincompress=${hasSidechain(g)}, pan=stereo count=${countPan(g)}, ` +
    `pan+1-truoc-asplit=${panBeforeAsplit(g, PAN_P1)}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z4. E20 nhưng duckAmountDb=6 → mix=0.498813, threshold giữ nguyên ----
// pan=-1 count == 1 TRƯỚC asplit; sidechaincompress CÓ; eval=frame == 0.
{
  const g = dryRun(specE20({ pan: -1 }, {}, true, { duckAmountDb: 6 }), "z4-e20-duckTrackPan-1-amt6");
  ok(g.status === 0 && hasSidechain(g) && countPan(g) === 1 && panBeforeAsplit(g, PAN_M1) &&
    g.out.includes("threshold=0.028184") && g.out.includes("mix=0.498813") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Z4 E20 duck+trackB pan-1 amt6: sidechaincompress=${hasSidechain(g)}, pan=stereo count=${countPan(g)}, ` +
    `pan-1-truoc-asplit=${panBeforeAsplit(g, PAN_M1)}, threshold=0.028184=${g.out.includes("threshold=0.028184")}, ` +
    `mix=0.498813=${g.out.includes("mix=0.498813")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}

console.log(`\n== test_audiomix_solo_231: ${pass} pass, ${fail} fail (tmp: ${work}) ==`);
process.exit(fail === 0 ? 0 : 1);
