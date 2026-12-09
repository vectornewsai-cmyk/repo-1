#!/usr/bin/env node
/**
 * test_audiomix_solo_225.js — Test THẬT solo phía render, PHẦN MỞ RỘNG đợt 225 P1.
 *
 * Bổ sung cho test_audiomix_solo_213.js (11/11) + test_audiomix_solo_214.js
 * (4/4) + test_audiomix_solo_215.js (4/4) + test_audiomix_solo_216.js (4/4)
 * + test_audiomix_solo_217.js (4/4) + test_audiomix_solo_218.js (4/4)
 * + test_audiomix_solo_219.js (4/4) + test_audiomix_solo_220.js (4/4)
 * + test_audiomix_solo_221.js (4/4) + test_audiomix_solo_222.js (4/4)
 * + test_audiomix_solo_223.js (4/4) + test_audiomix_solo_224.js (4/4)
 * — chạy lại nguyên vẹn, không sửa:
 *  Y.  A solo + C solo + A clip vol 0.5 + TRACK A vol 0.5 → cả A lẫn C;
 *      count vol=0.5 == 0 và count vol=0.25 == 1 — builder GỘP clip vol +
 *      track vol cùng track thành MỘT filter `volume=0.25` (0,5×0,5) (xác
 *      minh lại ở 225; là graph của PROBE F-224-P1-1 trong solo render);
 *      marker pan -1 đúng 1 lần (của C, mặc định), không có marker pan +1
 *      (B bị mask).
 *  Y2. B solo + C solo + C pan +1 + clip vol 0.5 → cả B lẫn C;
 *      count vol=0.5 == 1 (chỉ clip vol của C — A bị mask, B không có vol);
 *      marker pan +1 đúng 2 lần (của B mặc định + của C), không có marker
 *      pan -1 (C đã đổi sang +1) (guong của X2-224, doi track/canh).
 *  Z.  A solo + B solo + TRACK A volume 0.5 → cả A lẫn B; count vol=0.5 == 0
 *      và count vol=0.25 == 1 (clip A 0.5 mặc định × track A 0.5 = gộp 0.25);
 *      marker pan +1 đúng 1 lần (của B), không có marker pan -1 (C bị mask)
 *      (guong của X-224, đổi cặp A+C -> A+B).
 *  Z2. A solo + C solo + A pan -1 + clip vol 0.5 → cả A lẫn C;
 *      count vol=0.5 == 1 (clip vol của A); marker pan -1 đúng 2 lần
 *      (của A + của C mặc định), không có marker pan +1 (B bị mask)
 *      (guong của W2-224, đổi cặp A+B -> A+C).
 *
 * Dấu nhận diện từng track trong graph: A clip volume 0.5 (`volume=0.5`);
 * B clip pan +1 (`pan=stereo|c0=0*c0|c1=1*c1`); pan -1
 * (`pan=stereo|c0=1*c0|c1=0*c1` — xem test_audiomix_pan_212.js) dùng chung
 * cho A hoặc C hoặc video nên phải ĐẾM số lần xuất hiện, không dùng hasC mù.
 * Bài học F-216-P1-2/F-217-P1-2: marker nhận diện phải theo đúng cách builder
 * gộp hệ số, không đoán số lần xuất hiện. Marker pan +1 cũng dùng chung cho
 * B hoặc C nên W/W2 ĐẾM số lần xuất hiện (== 1, của B).
 *
 * Cách chạy: node src/test_audiomix_solo_225.js (cần ffmpeg — chỉ dry-run,
 * không render thật). File tạm nằm trong os.tmpdir().
 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const work = fs.mkdtempSync(path.join(os.tmpdir(), "vcut-solo225-"));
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
const B_MARK = "pan=stereo|c0=0*c0|c1=1*c1"; // pan +1 (của B hoặc C)
const PAN_M1_MARK = "pan=stereo|c0=1*c0|c1=0*c1"; // pan -1 (của A, C hoặc video)
const hasA = (g) => g.out.includes(A_MARK);
const hasB = (g) => g.out.includes(B_MARK);
const countVol05 = (g) => (g.out.match(/volume=0\.5/g) || []).length;
const countVol025 = (g) => (g.out.match(/volume=0\.25/g) || []).length;
const countPanM1 = (g) => g.out.split(PAN_M1_MARK).length - 1;
const countPanP1 = (g) => g.out.split(B_MARK).length - 1;
const inputsOf = (g) => {
  const m = g.out.match(/amix=inputs=(\d+)/);
  return m ? Number(m[1]) : null;
};

// Spec: 1 video câm + 3 audio track (A 440Hz vol 0.5, B 880Hz pan +1, C 880Hz pan -1).
const spec3Audio = (aOver = {}, bOver = {}, cOver = {}, extra = {}) => ({
  version: "0.2.0",
  meta: { name: "solo225", width: 320, height: 240, fps: 30 },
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

// Spec: A solo + C solo + A clip vol 0.5 + TRACK A vol 0.5 (PROBE F-224-P1-1).
// A clip vol 0.5 mặc định × track vol 0.5 -> gộp volume=0.25.
const specACclipVolTrackVolA = () => spec3Audio({ solo: true, volume: 0.5 }, {}, { solo: true });

// Spec: B solo + C solo + C pan +1 + clip vol 0.5 (clip C đổi pan -1 -> +1, thêm vol).
const specBCpanvolC = () => {
  const s = spec3Audio({}, { solo: true }, { solo: true });
  s.tracks[3].clips[0] = {
    id: "tc", kind: "audio", src: "tone880.wav", start: 0, duration: 4, in: 0, out: 4,
    pan: 1, volume: 0.5,
  };
  return s;
};

// Spec: A solo + B solo + TRACK A volume 0.5.
const specABtrackVolA = () => spec3Audio({ solo: true, volume: 0.5 }, { solo: true }, {});

// Spec: A solo + C solo + A pan -1 + clip vol 0.5 (clip A đổi pan -> -1, giữ vol 0.5).
const specACpanvolA = () => {
  const s = spec3Audio({ solo: true }, {}, { solo: true });
  s.tracks[1].clips[0] = {
    id: "ta", kind: "audio", src: "tone.wav", start: 0, duration: 4, in: 0, out: 4,
    pan: -1, volume: 0.5,
  };
  return s;
};

// ---- Y. A solo + C solo + A clip vol 0.5 + TRACK A vol 0.5 → cả A lẫn C ----
// Count vol=0.5 == 0 và count vol=0.25 == 1 (builder GỘP clip vol + track vol
// cùng track thành MỘT filter volume=0.25); marker pan -1 đúng 1 lần (của C,
// mặc định); không có marker pan +1 (B bị mask).
{
  const g = dryRun(specACclipVolTrackVolA(), "y-soloACclipVolTrackVolA");
  ok(g.status === 0 && inputsOf(g) === 2 && countVol05(g) === 0 && countVol025(g) === 1 && countPanM1(g) === 1 && countPanP1(g) === 0,
    `Y A solo + C solo, A clip+track vol 0.5: inputs=${inputsOf(g)}, count vol=0.5=${countVol05(g)}, count vol=0.25=${countVol025(g)}, count pan-1=${countPanM1(g)}, count pan+1=${countPanP1(g)}`);
}
// ---- Y2. B solo + C solo + C pan +1 + clip vol 0.5 → cả B lẫn C ----
// Count vol=0.5 == 1 (chỉ clip vol của C); marker pan +1 đúng 2 lần (của B
// mặc định + của C); không có marker pan -1 (C đã đổi sang +1).
{
  const g = dryRun(specBCpanvolC(), "y2-soloBCpanvolC");
  ok(g.status === 0 && inputsOf(g) === 2 && countVol05(g) === 1 && countPanP1(g) === 2 && countPanM1(g) === 0,
    `Y2 B solo + C solo, C pan+1 + clip vol 0.5: inputs=${inputsOf(g)}, count vol=0.5=${countVol05(g)}, count pan+1=${countPanP1(g)}, count pan-1=${countPanM1(g)}`);
}
// ---- Z. A solo + B solo + TRACK A volume 0.5 → cả A lẫn B ----
// Count vol=0.5 == 0 và count vol=0.25 == 1 (clip A 0.5 mặc định × track A 0.5
// = gộp 0.25); marker pan +1 đúng 1 lần (của B); không có marker pan -1
// (C bị mask).
{
  const g = dryRun(specABtrackVolA(), "z-soloABtrackVolA");
  ok(g.status === 0 && inputsOf(g) === 2 && countVol05(g) === 0 && countVol025(g) === 1 && countPanP1(g) === 1 && countPanM1(g) === 0,
    `Z A solo + B solo, track A vol 0.5: inputs=${inputsOf(g)}, count vol=0.5=${countVol05(g)}, count vol=0.25=${countVol025(g)}, count pan+1=${countPanP1(g)}, count pan-1=${countPanM1(g)}`);
}
// ---- Z2. A solo + C solo + A pan -1 + clip vol 0.5 → cả A lẫn C ----
// Count vol=0.5 == 1 (clip vol của A); marker pan -1 đúng 2 lần (của A +
// của C mặc định); không có marker pan +1 (B bị mask).
{
  const g = dryRun(specACpanvolA(), "z2-soloACpanvolA");
  ok(g.status === 0 && inputsOf(g) === 2 && countVol05(g) === 1 && countPanM1(g) === 2 && countPanP1(g) === 0,
    `Z2 A solo + C solo, A pan-1 + clip vol 0.5: inputs=${inputsOf(g)}, count vol=0.5=${countVol05(g)}, count pan-1=${countPanM1(g)}, count pan+1=${countPanP1(g)}`);
}

console.log(`\n== test_audiomix_solo_225: ${pass} pass, ${fail} fail (tmp: ${work}) ==`);
process.exit(fail === 0 ? 0 : 1);
