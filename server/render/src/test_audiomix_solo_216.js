#!/usr/bin/env node
/**
 * test_audiomix_solo_216.js — Test THẬT solo phía render, PHẦN MỞ RỘNG đợt 216 P1.
 *
 * Bổ sung cho test_audiomix_solo_213.js (11/11) + test_audiomix_solo_214.js
 * (4/4) + test_audiomix_solo_215.js (4/4) — chạy lại nguyên vẹn, không sửa:
 *  O.  Solo C + clip volume 0.5 trong 3 track → chỉ C, marker volume=0.5
 *      chỉ còn 1 lần (của C — A bị mask nên marker của A biến mất).
 *  O2. Video solo, B hiện diện (không solo) → chỉ video (vol 0.5), B bị mask.
 *  P.  A solo + muted, B solo → chỉ B (mute thắng solo-OR trên chính track A).
 *  P2. B solo + clip volume 0.5 → chỉ B, marker volume=0.5 chỉ còn 1 lần
 *      (của B — A bị mask).
 *
 * Dấu nhận diện từng track trong graph: A clip volume 0.5 (`volume=0.5`);
 * B clip pan +1 (`pan=stereo|c0=0*c0|c1=1*c1`); C clip pan -1
 * (`pan=stereo|c0=1*c0|c1=0*c1` — xem test_audiomix_pan_212.js).
 *
 * Cách chạy: node src/test_audiomix_solo_216.js (cần ffmpeg — chỉ dry-run,
 * không render thật). File tạm nằm trong os.tmpdir().
 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const work = fs.mkdtempSync(path.join(os.tmpdir(), "vcut-solo216-"));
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
const B_MARK = "pan=stereo|c0=0*c0|c1=1*c1"; // track B có mặt trong mix
const C_MARK = "pan=stereo|c0=1*c0|c1=0*c1"; // track C có mặt trong mix
const hasA = (g) => g.out.includes(A_MARK);
const hasB = (g) => g.out.includes(B_MARK);
const hasC = (g) => g.out.includes(C_MARK);
const countVol05 = (g) => (g.out.match(/volume=0\.5/g) || []).length;
const inputsOf = (g) => {
  const m = g.out.match(/amix=inputs=(\d+)/);
  return m ? Number(m[1]) : null;
};

// Spec: 1 video câm + 3 audio track (A 440Hz vol 0.5, B 880Hz pan +1, C 880Hz pan -1).
const spec3Audio = (aOver = {}, bOver = {}, cOver = {}, extra = {}) => ({
  version: "0.2.0",
  meta: { name: "solo216", width: 320, height: 240, fps: 30 },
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

// Spec: 1 video có audio inherit (vol 0.5) + 2 audio track (B pan +1, C pan -1)
// — cho case O2 (video solo, B hiện diện).
const specVideoBC = (vOver = {}, bOver = {}, cOver = {}) => ({
  version: "0.2.0",
  meta: { name: "solo216", width: 320, height: 240, fps: 30 },
  tracks: [
    { id: "v", kind: "video", ...vOver, clips: [
      { id: "vc", kind: "video", src: "vid-audio.mp4", start: 0, duration: 4, in: 0, out: 4, volume: 0.5 },
    ] },
    { id: "b", kind: "audio", ...bOver, clips: [
      { id: "tb", kind: "audio", src: "tone880.wav", start: 0, duration: 4, in: 0, out: 4, pan: 1 },
    ] },
    { id: "c", kind: "audio", ...cOver, clips: [
      { id: "tc", kind: "audio", src: "tone880.wav", start: 0, duration: 4, in: 0, out: 4, pan: -1 },
    ] },
  ],
});

// ---- O. Solo C + clip volume 0.5 → chỉ C, volume=0.5 còn 1 lần (của C) ----
// LƯU Ý: marker A_MARK ("volume=0.5") KHÔNG phân biệt được track nào mang
// volume 0.5 — C có volume 0.5 nên hasA(g) cũng true. Chứng minh A bị mask
// là count(volume=0.5)==1 (nếu A còn trong mix thì count==2: A 0.5 + C 0.5)
// + inputs==1 + chỉ C có marker pan -1.
{
  const spec = spec3Audio({}, {}, { solo: true });
  spec.tracks[3].clips[0].volume = 0.5;
  const g = dryRun(spec, "o-soloCvol");
  ok(g.status === 0 && inputsOf(g) === 1 && !hasB(g) && hasC(g) && countVol05(g) === 1,
    `O solo C + clip vol 0.5: inputs=${inputsOf(g)}, A-mask(count vol=0.5)=${countVol05(g)}, B=${hasB(g)}, C=${hasC(g)}`);
}
// ---- O2. Video solo, B hiện diện → chỉ video, B bị mask ----
{
  const g = dryRun(specVideoBC({ solo: true }, {}, {}), "o2-soloVideoOnly");
  ok(g.status === 0 && inputsOf(g) === 1 && hasA(g) && !hasB(g) && !hasC(g),
    `O2 video solo (B hien): inputs=${inputsOf(g)}, video(vol0.5)=${hasA(g)}, B=${hasB(g)}, C=${hasC(g)}`);
}
// ---- P. A solo + muted, B solo → chỉ B (mute thắng solo-OR) ----
{
  const g = dryRun(spec3Audio({ solo: true, muted: true }, { solo: true }, {}), "p-soloABmuteA");
  ok(g.status === 0 && inputsOf(g) === 1 && !hasA(g) && hasB(g) && !hasC(g),
    `P A solo+muted, B solo: inputs=${inputsOf(g)}, A=${hasA(g)}, B=${hasB(g)}, C=${hasC(g)}`);
}
// ---- P2. B solo + clip volume 0.5 → chỉ B, volume=0.5 còn 1 lần (của B) ----
// Như case O: hasA(g) cũng true vì B mang volume 0.5 — chứng minh A bị mask
// là count(volume=0.5)==1 (nếu A còn thì count==2) + inputs==1 + chỉ B.
{
  const spec = spec3Audio({}, { solo: true }, {});
  spec.tracks[2].clips[0].volume = 0.5;
  const g = dryRun(spec, "p2-soloBvol");
  ok(g.status === 0 && inputsOf(g) === 1 && hasB(g) && !hasC(g) && countVol05(g) === 1,
    `P2 solo B + clip vol 0.5: inputs=${inputsOf(g)}, A-mask(count vol=0.5)=${countVol05(g)}, B=${hasB(g)}, C=${hasC(g)}`);
}

console.log(`\n== test_audiomix_solo_216: ${pass} pass, ${fail} fail (tmp: ${work}) ==`);
process.exit(fail === 0 ? 0 : 1);
