#!/usr/bin/env node
/**
 * test_audiomix_solo_228.js — Test THẬT solo phía render, PHẦN MỞ RỘNG đợt 228 P1.
 *
 * Bổ sung cho test_audiomix_solo_213.js (11/11) + test_audiomix_solo_214.js
 * (4/4) + test_audiomix_solo_215.js (4/4) + test_audiomix_solo_216.js (4/4)
 * + test_audiomix_solo_217.js (4/4) + test_audiomix_solo_218.js (4/4)
 * + test_audiomix_solo_219.js (4/4) + test_audiomix_solo_220.js (4/4)
 * + test_audiomix_solo_221.js (4/4) + test_audiomix_solo_222.js (4/4)
 * + test_audiomix_solo_223.js (4/4) + test_audiomix_solo_224.js (4/4)
 * + test_audiomix_solo_225.js (4/4) + test_audiomix_solo_226.js (8/8)
 * + test_audiomix_solo_227.js (6/6)
 * — chạy lại nguyên vẹn, không sửa. (Tổng solo dry-run trước đợt 228:
 *   11 + 4×12 + 8 + 6 = 73 — đếm lại từng file, xem F-227-P1-1.)
 * PHẦN MỚI đợt 228 (E17 + đối chứng, 6 assert):
 *  Y.  A nhạc + B giọng TRACK vol 0.25 + ducking voice=b, ngưỡng -31 dB →
 *      sidechaincompress CÓ; `volume=0.25` count == 1, xuất hiện TRƯỚC
 *      asplit (sidechain lấy mức giọng SAU trackVol — chain B: gain
 *      trackVol -> amix nhánh giọng -> asplit -> [dvs] -> sidechaincompress);
 *      threshold=0.028184 (= 10^(-31/20)), mix=0.748811 (= 1-10^(-12/20));
 *      count eval=frame == 0 (phẳng, không keyframe); amix cuối inputs=2.
 *      (Render thật: nhạc phẳng -30,12 == mức tự do, xem e17-228.json.)
 *  Y2. Như Y nhưng TRACK B vol 1 (control C1) → sidechaincompress CÓ;
 *      count eval=frame == 0; KHÔNG có filter volume= nào (cả A lẫn B đều
 *      vol 1); threshold/mix như Y.
 *  Z.  Như Y + kfvol clip 1->0.25 + ducking → builder GỘP track vol VÀO
 *      biểu thức keyframe (`...*0.25)':eval=frame`, như E15 Z2); sidechain
 *      CÓ; kfvol vẫn TRƯỚC asplit; count eval=frame == 1.
 *  Z2. Như Y nhưng ducking TẮT → KHÔNG sidechaincompress; volume=0.25
 *      count == 1; amix cuối inputs=2 (amix thường).
 *  Z3. Như Y nhưng TRACK B vol 0.5 → volume=0.5 count == 1, TRƯỚC asplit;
 *      sidechaincompress CÓ; eval=frame == 0.
 *  Z4. A nhạc TRACK vol 0.5 + B giọng vol 1 + ducking → volume=0.5
 *      count == 1 (chỉ track A); sidechaincompress CÓ; eval=frame == 0.
 *
 * Cách chạy: node src/test_audiomix_solo_228.js (cần ffmpeg — chỉ dry-run,
 * không render thật). File tạm nằm trong os.tmpdir().
 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const work = fs.mkdtempSync(path.join(os.tmpdir(), "vcut-solo228-"));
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
const countVol = (g) => (g.out.match(/volume=/g) || []).length;
const countVol025 = (g) => (g.out.match(/volume=0\.25/g) || []).length;
const countVol05 = (g) => (g.out.match(/volume=0\.5/g) || []).length;
const volBeforeAsplit = (g, vol) => {
  const v = g.out.indexOf(`volume=${vol}`);
  const as = g.out.indexOf("asplit");
  return v >= 0 && as >= 0 && v < as;
};
const kfvolBeforeAsplit = (g) => {
  const kf = g.out.indexOf("eval=frame");
  const as = g.out.indexOf("asplit");
  return kf >= 0 && as >= 0 && kf < as;
};
const finalAmixInputs = (g) => {
  const ms = [...g.out.matchAll(/amix=inputs=(\d+)/g)].map((m) => Number(m[1]));
  return ms.length ? ms[ms.length - 1] : null;
};
const KF_MERGED_025_MARK = "*0.25)':eval=frame"; // track vol 0.25 gộp vào biểu thức keyframe
const DUCK228 = { enabled: true, voiceTrackId: "b", thresholdDb: -31, ratio: 4,
  attackMs: 20, releaseMs: 250, duckAmountDb: 12 };
const KF228 = { volumeKeyframes: { keyframes: [
  { t: 0, v: 1, easing: "linear" }, { t: 4, v: 0.25, easing: "linear" },
] } };

// Spec E17: video câm + A nhạc (tone 440/660) + B giọng (tone 880/1320) + ducking.
// bTrackOver: volume track B; bClipOver: volume/keyframe clip B;
// aTrackOver: volume track A; duck: true = ducking BẬT.
const specE17 = (bTrackOver = {}, bClipOver = {}, aTrackOver = {}, duck = true) => ({
  version: "0.2.0",
  meta: { name: "solo228-e17", width: 320, height: 240, fps: 30 },
  tracks: [
    { id: "v", kind: "video", clips: [
      { id: "vc", kind: "video", src: "black.mp4", start: 0, duration: 4, in: 0, out: 4, sourceAudioMode: "mute" },
    ] },
    { id: "a", kind: "audio", ...aTrackOver, clips: [
      { id: "ta", kind: "audio", src: "tone.wav", start: 0, duration: 4, in: 0, out: 4 },
    ] },
    { id: "b", kind: "audio", ...bTrackOver, clips: [
      { id: "tb", kind: "audio", src: "tone880.wav", start: 0, duration: 4, in: 0, out: 4, ...bClipOver },
    ] },
  ],
  ...(duck ? { ducking: DUCK228 } : {}),
});

// ---- Y. E17: B TRACK vol 0.25 + ducking voice=b (-31 dB) → sidechain SAU trackVol ----
// sidechaincompress CÓ; volume=0.25 count == 1 TRƯỚC asplit; threshold=0.028184;
// mix=0.748811; count eval=frame == 0; amix cuối inputs=2.
{
  const g = dryRun(specE17({ volume: 0.25 }), "y-e17-duckTrackVol025");
  ok(g.status === 0 && hasSidechain(g) && countVol025(g) === 1 && volBeforeAsplit(g, "0.25") &&
    g.out.includes("threshold=0.028184") && g.out.includes("mix=0.748811") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Y E17 duck+trackB 0.25: sidechaincompress=${hasSidechain(g)}, volume=0.25 count=${countVol025(g)}, ` +
    `vol0.25-truoc-asplit=${volBeforeAsplit(g, "0.25")}, threshold=0.028184=${g.out.includes("threshold=0.028184")}, ` +
    `mix=0.748811=${g.out.includes("mix=0.748811")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Y2. C1: B TRACK vol 1 + ducking → sidechain CÓ, không filter volume ----
// count eval=frame == 0; count volume= == 0; threshold/mix như Y.
{
  const g = dryRun(specE17({}), "y2-e17-duckTrackVol1");
  ok(g.status === 0 && hasSidechain(g) && countEvalFrame(g) === 0 && countVol(g) === 0 &&
    g.out.includes("threshold=0.028184") && g.out.includes("mix=0.748811") && finalAmixInputs(g) === 2,
    `Y2 C1 duck+trackB 1: sidechaincompress=${hasSidechain(g)}, eval=frame=${countEvalFrame(g)}, ` +
    `volume= count=${countVol(g)}, threshold=0.028184=${g.out.includes("threshold=0.028184")}, ` +
    `mix=0.748811=${g.out.includes("mix=0.748811")}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z. E17 + kfvol clip 1->0.25 → track vol GỘP vào biểu thức kfvol ----
// `*0.25)':eval=frame` CÓ; kfvol vẫn TRƯỚC asplit; sidechaincompress CÓ;
// count eval=frame == 1.
{
  const g = dryRun(specE17({ volume: 0.25 }, KF228), "z-e17-duckTrackVol025Kfvol");
  ok(g.status === 0 && hasSidechain(g) && kfvolBeforeAsplit(g) &&
    g.out.includes(KF_MERGED_025_MARK) && countEvalFrame(g) === 1 && finalAmixInputs(g) === 2,
    `Z E17 duck+trackB 0.25+kfvol: sidechaincompress=${hasSidechain(g)}, kfvol-truoc-asplit=${kfvolBeforeAsplit(g)}, ` +
    `merged *0.25=${g.out.includes(KF_MERGED_025_MARK)}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z2. E17 nhưng ducking TẮT → KHÔNG sidechaincompress ----
// volume=0.25 count == 1; amix cuối inputs=2 (amix thường, không sidechain).
{
  const g = dryRun(specE17({ volume: 0.25 }, {}, {}, false), "z2-e17-noduckTrackVol025");
  ok(g.status === 0 && !hasSidechain(g) && countVol025(g) === 1 && finalAmixInputs(g) === 2,
    `Z2 E17 noduck+trackB 0.25: sidechaincompress=${hasSidechain(g)}, volume=0.25 count=${countVol025(g)}, ` +
    `amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z3. B TRACK vol 0.5 + ducking → volume=0.5 TRƯỚC asplit ----
// volume=0.5 count == 1; sidechaincompress CÓ; eval=frame == 0.
{
  const g = dryRun(specE17({ volume: 0.5 }), "z3-e17-duckTrackVol05");
  ok(g.status === 0 && hasSidechain(g) && countVol05(g) === 1 && volBeforeAsplit(g, "0.5") &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Z3 E17 duck+trackB 0.5: sidechaincompress=${hasSidechain(g)}, volume=0.5 count=${countVol05(g)}, ` +
    `vol0.5-truoc-asplit=${volBeforeAsplit(g, "0.5")}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z4. A nhạc TRACK vol 0.5 + B giọng vol 1 + ducking → volume=0.5 chỉ track A ----
// volume=0.5 count == 1; sidechaincompress CÓ; eval=frame == 0.
{
  const g = dryRun(specE17({}, {}, { volume: 0.5 }), "z4-e17-duckTrackA05");
  ok(g.status === 0 && hasSidechain(g) && countVol05(g) === 1 &&
    countEvalFrame(g) === 0 && finalAmixInputs(g) === 2,
    `Z4 E17 duck+trackA 0.5: sidechaincompress=${hasSidechain(g)}, volume=0.5 count=${countVol05(g)}, ` +
    `eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}

console.log(`\n== test_audiomix_solo_228: ${pass} pass, ${fail} fail (tmp: ${work}) ==`);
process.exit(fail === 0 ? 0 : 1);
