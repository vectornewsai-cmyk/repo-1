#!/usr/bin/env node
/**
 * test_audiomix_solo_219.js — Test THẬT solo phía render, PHẦN MỞ RỘNG đợt 219 P1.
 *
 * Bổ sung cho test_audiomix_solo_213.js (11/11) + test_audiomix_solo_214.js
 * (4/4) + test_audiomix_solo_215.js (4/4) + test_audiomix_solo_216.js (4/4)
 * + test_audiomix_solo_217.js (4/4) + test_audiomix_solo_218.js (4/4) — chạy
 * lại nguyên vẹn, không sửa:
 *  U.  A solo + pan -1 + clip volume 0.5 → chỉ A; marker pan -1 đúng 1 lần
 *      (của A), count volume=0.5 == 1, B/C bị mask.
 *  U2. B solo + clip volumeKeyframes 1→0.25 → chỉ B; graph giữ biểu thức
 *      keyframe (`volume='...':eval=frame`), A bị mask (count vol=0.5 == 0),
 *      C vắng (gương của S-218, đổi sang track B).
 *  V.  A solo + B solo + A pan -1 → cả A lẫn B; A giữ volume 0.5
 *      (count vol=0.5 == 1) + marker pan -1 đúng 1 lần (của A), B có mặt.
 *  V2. C solo + pan -1 → chỉ C; marker pan -1 đúng 1 lần (của C), A bị mask
 *      (count vol=0.5 == 0), B vắng (gương của S2-218, đổi track/cánh).
 *
 * Dấu nhận diện từng track trong graph: A clip volume 0.5 (`volume=0.5`);
 * B clip pan +1 (`pan=stereo|c0=0*c0|c1=1*c1`); pan -1
 * (`pan=stereo|c0=1*c0|c1=0*c1` — xem test_audiomix_pan_212.js) dùng chung
 * cho A hoặc C nên phải ĐẾM số lần xuất hiện, không dùng hasC mù.
 * Bài học F-216-P1-2/F-217-P1-2: marker nhận diện phải theo đúng cách builder
 * gộp hệ số, không đoán số lần xuất hiện.
 *
 * Cách chạy: node src/test_audiomix_solo_219.js (cần ffmpeg — chỉ dry-run,
 * không render thật). File tạm nằm trong os.tmpdir().
 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const work = fs.mkdtempSync(path.join(os.tmpdir(), "vcut-solo219-"));
const mediaDir = path.join(work, "media");
fs.mkdirSync(mediaDir, { recursive: true });
// Media cho dry-run: video đen 320x240 4s (không audio) + tone 440 Hz /
// 880 Hz stereo 4s (biên độ 0.5) + video đen có audio 660 Hz (inherit).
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
ff(["-f", "lavfi", "-i", "color=c=black:s=320x240:d=4", "-f", "lavfi", "-i",
  "sine=frequency=660:duration=4", "-c:v", "libx264", "-pix_fmt", "yuv420p",
  "-c:a", "aac", "-shortest", path.join(mediaDir, "vid-audio.mp4")], "vid-audio");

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
const A_MARK = "volume=0.5"; // track A có mặt trong mix
const B_MARK = "pan=stereo|c0=0*c0|c1=1*c1"; // track B có mặt trong mix (pan +1)
const PAN_M1_MARK = "pan=stereo|c0=1*c0|c1=0*c1"; // pan -1 (của A hoặc C)
const hasA = (g) => g.out.includes(A_MARK);
const hasB = (g) => g.out.includes(B_MARK);
const countVol05 = (g) => (g.out.match(/volume=0\.5/g) || []).length;
const countPanM1 = (g) => g.out.split(PAN_M1_MARK).length - 1;
const inputsOf = (g) => {
  const m = g.out.match(/amix=inputs=(\d+)/);
  return m ? Number(m[1]) : null;
};

// Spec: 1 video câm + 3 audio track (A 440Hz vol 0.5, B 880Hz pan +1, C 880Hz pan -1).
const spec3Audio = (aOver = {}, bOver = {}, cOver = {}, extra = {}) => ({
  version: "0.2.0",
  meta: { name: "solo219", width: 320, height: 240, fps: 30 },
  ...extra,
  tracks: [
    { id: "v", kind: "video", clips: [
      { id: "vc", kind: "video", src: "black.mp4", start: 0, duration: 4, in: 0, out: 4, sourceAudioMode: "mute" },
    ] },
    { id: "a", kind: "audio", ...aOver, clips: [
      { id: "ta", kind: "audio", src: "tone.wav", start: 0, duration: 4, in: 0, out: 4, volume: 0.5 },
    ] },
    { id: "b", kind: "audio", ...bOver, clips: [
      { id: "tb", kind: "audio", src: "tone880.wav", start: 0, duration: 4, in: 0, out: 4, pan: 1 },
    ] },
    { id: "c", kind: "audio", ...cOver, clips: [
      { id: "tc", kind: "audio", src: "tone880.wav", start: 0, duration: 4, in: 0, out: 4, pan: -1 },
    ] },
  ],
});

// Spec: B solo + clip volumeKeyframes 1→0.25 (không pan, không volume tĩnh).
const specBkfvol = () => {
  const s = spec3Audio({}, { solo: true }, {});
  s.tracks[2].clips[0] = {
    id: "tb", kind: "audio", src: "tone880.wav", start: 0, duration: 4, in: 0, out: 4,
    volumeKeyframes: { keyframes: [
      { t: 0, v: 1, easing: "linear" }, { t: 4, v: 0.25, easing: "linear" },
    ] },
  };
  return s;
};

// ---- U. A solo + pan -1 + clip volume 0.5 → chỉ A ----
// A có mặt (count vol=0.5 == 1) + marker pan -1 đúng 1 lần (của A); B/C bị mask.
{
  const g = dryRun(spec3Audio({ solo: true, pan: -1 }, {}, {}), "u-soloApanvol");
  ok(g.status === 0 && inputsOf(g) === 1 && hasA(g) && countVol05(g) === 1 && countPanM1(g) === 1 && !hasB(g),
    `U A solo + pan -1 + vol 0.5: inputs=${inputsOf(g)}, count vol=0.5=${countVol05(g)}, count pan-1=${countPanM1(g)}, B=${hasB(g)}`);
}
// ---- U2. B solo + clip volumeKeyframes 1→0.25 → chỉ B, giữ biểu thức keyframe ----
// Graph phải chứa volume expression eval=frame (không rơi về volume tĩnh);
// A bị mask (count vol=0.5 == 0); B không còn marker pan +1; C vắng (không có pan -1).
{
  const g = dryRun(specBkfvol(), "u2-soloBkfvol");
  const hasExpr = g.out.includes(":eval=frame") && g.out.includes("if(lt(t,4)");
  ok(g.status === 0 && inputsOf(g) === 1 && hasExpr && countVol05(g) === 0 && !hasB(g) && countPanM1(g) === 0,
    `U2 B solo + keyframes 1->0.25: inputs=${inputsOf(g)}, expr keyframe=${hasExpr}, count vol=0.5=${countVol05(g)}, B-pan=${hasB(g)}, count pan-1=${countPanM1(g)}`);
}
// ---- V. A solo + B solo + A pan -1 → cả A lẫn B ----
// A có mặt (count vol=0.5 == 1) + marker pan -1 đúng 1 lần (của A); B có mặt; C vắng.
{
  const g = dryRun(spec3Audio({ solo: true, pan: -1 }, { solo: true }, {}), "v-soloABpanA");
  ok(g.status === 0 && inputsOf(g) === 2 && hasA(g) && countVol05(g) === 1 && countPanM1(g) === 1 && hasB(g),
    `V A solo + B solo, A pan -1: inputs=${inputsOf(g)}, count vol=0.5=${countVol05(g)}, count pan-1=${countPanM1(g)}, B=${hasB(g)}`);
}
// ---- V2. C solo + pan -1 → chỉ C ----
// Marker pan -1 đúng 1 lần (của C); A bị mask (count vol=0.5 == 0); B vắng.
{
  const g = dryRun(spec3Audio({}, {}, { solo: true }), "v2-soloCpan");
  ok(g.status === 0 && inputsOf(g) === 1 && countPanM1(g) === 1 && countVol05(g) === 0 && !hasB(g),
    `V2 C solo + pan -1: inputs=${inputsOf(g)}, count pan-1=${countPanM1(g)}, count vol=0.5=${countVol05(g)}, B=${hasB(g)}`);
}

console.log(`\n== test_audiomix_solo_219: ${pass} pass, ${fail} fail (tmp: ${work}) ==`);
process.exit(fail === 0 ? 0 : 1);
