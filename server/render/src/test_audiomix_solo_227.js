#!/usr/bin/env node
/**
 * test_audiomix_solo_227.js — Test THẬT solo phía render, PHẦN MỞ RỘNG đợt 227 P1.
 *
 * Bổ sung cho test_audiomix_solo_213.js (11/11) + test_audiomix_solo_214.js
 * (4/4) + test_audiomix_solo_215.js (4/4) + test_audiomix_solo_216.js (4/4)
 * + test_audiomix_solo_217.js (4/4) + test_audiomix_solo_218.js (4/4)
 * + test_audiomix_solo_219.js (4/4) + test_audiomix_solo_220.js (4/4)
 * + test_audiomix_solo_221.js (4/4) + test_audiomix_solo_222.js (4/4)
 * + test_audiomix_solo_223.js (4/4) + test_audiomix_solo_224.js (4/4)
 * + test_audiomix_solo_225.js (4/4) + test_audiomix_solo_226.js (8/8 — ĐÍNH
 *   CHÍNH F-227-P1-1: file 226 có 8 assert (Y/Y2/Z/Z2 sao chép từ file 225 +
 *   W/W2/X/X2 mới), P1-226 đếm nhầm 4 → tổng dry-run đợt 226 là 67/67,
 *   không phải 63/63)
 * — chạy lại nguyên vẹn, không sửa. PHẦN MỚI đợt 227 (E16 + STRETCH solo 4 track):
 *  Y.  A nhạc + B giọng kfvol 1->0.25 + ducking voice=b, ngưỡng -31 dB →
 *      sidechaincompress CÓ; biểu thức kfvol của B xuất hiện TRƯỚC asplit
 *      trong graph (sidechain lấy mức giọng SAU keyframe — chain B: gain
 *      kfvol -> amix nhánh giọng -> asplit -> [dvs] -> sidechaincompress);
 *      threshold=0.028184 (= 10^(-31/20)), mix=0.748811 (= 1-10^(-12/20));
 *      count eval=frame == 1; amix cuối inputs=2.
 *  Y2. Như Y nhưng B clip vol 1 phẳng (control C1) → sidechaincompress CÓ;
 *      count eval=frame == 0; KHÔNG có filter volume= nào (cả A lẫn B đều
 *      vol 1); threshold/mix như Y.
 *  Z.  Như Y nhưng B clip vol 0.25 phẳng (control C2) → sidechaincompress
 *      CÓ; count eval=frame == 0; count volume=0.25 == 1 (chỉ clip B).
 *  Z2. Như Y + TRACK B vol 0.5 → builder GỘP track vol VÀO biểu thức
 *      keyframe (`...*0.5)':eval=frame`, như E15 W); sidechaincompress CÓ;
 *      kfvol vẫn TRƯỚC asplit (track vol cũng nằm TRƯỚC sidechain);
 *      count eval=frame == 1.
 *  Z3. STRETCH solo 4 track: A/B/C/D cùng solo → amix cuối inputs=4
 *      (render thật: mỗi track -36,1 dB = -24,1 - 12,04).
 *  Z4. STRETCH solo 4 track: A/B/C solo, D hiện không solo (bị mask) →
 *      amix cuối inputs=3 (render thật: A/B/C -33,6 dB = -24,1 - 9,54;
 *      D mất).
 *
 * Cách chạy: node src/test_audiomix_solo_227.js (cần ffmpeg — chỉ dry-run,
 * không render thật). File tạm nằm trong os.tmpdir().
 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const work = fs.mkdtempSync(path.join(os.tmpdir(), "vcut-solo227-"));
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
ff(["-f", "lavfi", "-i", "sine=frequency=1760:duration=4", "-f", "lavfi", "-i",
  "sine=frequency=2200:duration=4", "-filter_complex",
  "[0:a][1:a]amerge=inputs=2,volume=0.5[a]", "-map", "[a]", "-ar", "48000",
  path.join(mediaDir, "tone1760.wav")], "tone1760+2200");
ff(["-f", "lavfi", "-i", "sine=frequency=2640:duration=4", "-f", "lavfi", "-i",
  "sine=frequency=3960:duration=4", "-filter_complex",
  "[0:a][1:a]amerge=inputs=2,volume=0.5[a]", "-map", "[a]", "-ar", "48000",
  path.join(mediaDir, "tone2640.wav")], "tone2640+3960");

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
const kfvolBeforeAsplit = (g) => {
  const kf = g.out.indexOf("eval=frame");
  const as = g.out.indexOf("asplit");
  return kf >= 0 && as >= 0 && kf < as;
};
const finalAmixInputs = (g) => {
  const ms = [...g.out.matchAll(/amix=inputs=(\d+)/g)].map((m) => Number(m[1]));
  return ms.length ? ms[ms.length - 1] : null;
};
const KF_MERGED_MARK = "*0.5)':eval=frame"; // track vol 0.5 gộp vào biểu thức keyframe
const DUCK227 = { enabled: true, voiceTrackId: "b", thresholdDb: -31, ratio: 4,
  attackMs: 20, releaseMs: 250, duckAmountDb: 12 };
const KF227 = { volumeKeyframes: { keyframes: [
  { t: 0, v: 1, easing: "linear" }, { t: 4, v: 0.25, easing: "linear" },
] } };

// Spec E16: video câm + A nhạc (tone 440/660) + B giọng (tone 880/1320) + ducking.
const specE16 = (bClipOver = {}, bTrackOver = {}) => ({
  version: "0.2.0",
  meta: { name: "solo227-e16", width: 320, height: 240, fps: 30 },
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
  ducking: DUCK227,
});

// ---- Y. E16: B kfvol 1->0.25 + ducking voice=b (-31 dB) → sidechain SAU keyframe ----
// sidechaincompress CÓ; kfvol TRƯỚC asplit; threshold=0.028184; mix=0.748811;
// count eval=frame == 1; amix cuối inputs=2.
{
  const g = dryRun(specE16(KF227), "y-e16-duckKfvol");
  ok(g.status === 0 && hasSidechain(g) && kfvolBeforeAsplit(g) &&
    g.out.includes("threshold=0.028184") && g.out.includes("mix=0.748811") &&
    countEvalFrame(g) === 1 && finalAmixInputs(g) === 2,
    `Y E16 duck+kfvol: sidechaincompress=${hasSidechain(g)}, kfvol-truoc-asplit=${kfvolBeforeAsplit(g)}, ` +
    `threshold=0.028184=${g.out.includes("threshold=0.028184")}, mix=0.748811=${g.out.includes("mix=0.748811")}, ` +
    `eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Y2. C1: B vol 1 phẳng + ducking → sidechain CÓ, không filter volume ----
// count eval=frame == 0; count volume= == 0; threshold/mix như Y.
{
  const g = dryRun(specE16({}), "y2-e16-duckFlat1");
  ok(g.status === 0 && hasSidechain(g) && countEvalFrame(g) === 0 && countVol(g) === 0 &&
    g.out.includes("threshold=0.028184") && g.out.includes("mix=0.748811") && finalAmixInputs(g) === 2,
    `Y2 C1 duck+flat1: sidechaincompress=${hasSidechain(g)}, eval=frame=${countEvalFrame(g)}, ` +
    `volume= count=${countVol(g)}, threshold=0.028184=${g.out.includes("threshold=0.028184")}, ` +
    `mix=0.748811=${g.out.includes("mix=0.748811")}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z. C2: B vol 0.25 phẳng + ducking → sidechain CÓ, volume=0.25 duy nhất ----
// count eval=frame == 0; count volume=0.25 == 1.
{
  const g = dryRun(specE16({ volume: 0.25 }), "z-e16-duckFlat025");
  ok(g.status === 0 && hasSidechain(g) && countEvalFrame(g) === 0 && countVol025(g) === 1 && finalAmixInputs(g) === 2,
    `Z C2 duck+flat0.25: sidechaincompress=${hasSidechain(g)}, eval=frame=${countEvalFrame(g)}, ` +
    `volume=0.25 count=${countVol025(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}
// ---- Z2. E16 + TRACK B vol 0.5 → track vol GỘP vào biểu thức kfvol ----
// `*0.5)':eval=frame` CÓ; kfvol vẫn TRƯỚC asplit; sidechaincompress CÓ;
// count eval=frame == 1.
{
  const g = dryRun(specE16(KF227, { volume: 0.5 }), "z2-e16-duckKfvolTrackVol");
  ok(g.status === 0 && hasSidechain(g) && kfvolBeforeAsplit(g) &&
    g.out.includes(KF_MERGED_MARK) && countEvalFrame(g) === 1 && finalAmixInputs(g) === 2,
    `Z2 E16 duck+kfvol+trackB 0.5: sidechaincompress=${hasSidechain(g)}, kfvol-truoc-asplit=${kfvolBeforeAsplit(g)}, ` +
    `merged *0.5=${g.out.includes(KF_MERGED_MARK)}, eval=frame=${countEvalFrame(g)}, amix-cuoi inputs=${finalAmixInputs(g)}`);
}

// Spec STRETCH solo 4 track: video câm + A (440/660) + B (880/1320) +
// C (1760/2200) + D (2640/3960), solo theo tham số.
const specSolo4 = (solos) => ({
  version: "0.2.0",
  meta: { name: "solo227-4track", width: 320, height: 240, fps: 30 },
  tracks: [
    { id: "v", kind: "video", clips: [
      { id: "vc", kind: "video", src: "black.mp4", start: 0, duration: 4, in: 0, out: 4, sourceAudioMode: "mute" },
    ] },
    { id: "a", kind: "audio", solo: solos.a, clips: [
      { id: "ta", kind: "audio", src: "tone.wav", start: 0, duration: 4, in: 0, out: 4 },
    ] },
    { id: "b", kind: "audio", solo: solos.b, clips: [
      { id: "tb", kind: "audio", src: "tone880.wav", start: 0, duration: 4, in: 0, out: 4 },
    ] },
    { id: "c", kind: "audio", solo: solos.c, clips: [
      { id: "tc", kind: "audio", src: "tone1760.wav", start: 0, duration: 4, in: 0, out: 4 },
    ] },
    { id: "d", kind: "audio", solo: solos.d, clips: [
      { id: "td", kind: "audio", src: "tone2640.wav", start: 0, duration: 4, in: 0, out: 4 },
    ] },
  ],
});

// ---- Z3. STRETCH: A/B/C/D cùng solo → amix cuối inputs=4 ----
{
  const g = dryRun(specSolo4({ a: true, b: true, c: true, d: true }), "z3-soloABCD");
  ok(g.status === 0 && finalAmixInputs(g) === 4,
    `Z3 solo ABCD: status=${g.status}, amix-cuoi inputs=${finalAmixInputs(g)} (ky vong 4)`);
}
// ---- Z4. STRETCH: A/B/C solo, D hiện không solo → amix cuối inputs=3 ----
{
  const g = dryRun(specSolo4({ a: true, b: true, c: true, d: false }), "z4-soloABC");
  ok(g.status === 0 && finalAmixInputs(g) === 3,
    `Z4 solo ABC (D mask): status=${g.status}, amix-cuoi inputs=${finalAmixInputs(g)} (ky vong 3)`);
}

console.log(`\n== test_audiomix_solo_227: ${pass} pass, ${fail} fail (tmp: ${work}) ==`);
process.exit(fail === 0 ? 0 : 1);
