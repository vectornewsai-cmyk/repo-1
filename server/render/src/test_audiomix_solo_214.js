#!/usr/bin/env node
/**
 * test_audiomix_solo_214.js — Test THẬT solo phía render, PHẦN MỞ RỘNG đợt 214 P1.
 *
 * Bổ sung cho test_audiomix_solo_213.js (11/11 — chạy lại nguyên vẹn, không sửa):
 *  J.  Solo 1 trong 3 track audio → chỉ track solo còn lại (amix inputs=1).
 *  J2. 3 track không solo → cả ba (inputs=3) — baseline cho spec 3 track.
 *  K.  Solo video + muted video → câm hoàn toàn (anullsrc).
 *  L.  Ducking: track giọng ĐƯỢC solo (không bị mask), track nhạc bị solo-mask
 *      → duckingActive=true nhưng musicSeg rỗng → fallback mix cũ, KHÔNG có
 *      sidechaincompress, chỉ còn track giọng (inputs=1) + cảnh báo rõ
 *      "thiếu nhánh nhạc". Đây là hành vi ĐÚNG (ducking vô nghĩa khi không
 *      còn nhạc), bổ sung cho case H đợt 213 (giọng bị mask → bỏ ducking).
 *
 * Dấu nhận diện từng track trong graph: A clip volume 0.5 (`volume=0.5`);
 * B clip pan +1 (`pan=stereo|c0=0*c0|c1=1*c1`); C clip pan -1
 * (`pan=stereo|c0=1*c0|c1=0*c1` — xem test_audiomix_pan_212.js).
 *
 * Cách chạy: node src/test_audiomix_solo_214.js (cần ffmpeg — chỉ dry-run,
 * không render thật). File tạm nằm trong os.tmpdir().
 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const work = fs.mkdtempSync(path.join(os.tmpdir(), "vcut-solo214-"));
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
const inputsOf = (g) => {
  const m = g.out.match(/amix=inputs=(\d+)/);
  return m ? Number(m[1]) : null;
};
const V_MARK = "volume=0.5"; // clip video inherit volume 0.5 (cùng chuỗi với A_MARK)

// Spec: 1 video câm + 3 audio track (A 440Hz vol 0.5, B 880Hz pan +1, C 880Hz pan -1).
const spec3Audio = (aOver = {}, bOver = {}, cOver = {}, extra = {}) => ({
  version: "0.2.0",
  meta: { name: "solo214", width: 320, height: 240, fps: 30 },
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

// Spec: 1 video có audio inherit (vol 0.5) + 1 audio track (pan +1).
const specVideoInherit = (vOver = {}, aOver = {}) => ({
  version: "0.2.0",
  meta: { name: "solo214", width: 320, height: 240, fps: 30 },
  tracks: [
    { id: "v", kind: "video", ...vOver, clips: [
      { id: "vc", kind: "video", src: "vid-audio.mp4", start: 0, duration: 4, in: 0, out: 4, volume: 0.5 },
    ] },
    { id: "a", kind: "audio", ...aOver, clips: [
      { id: "ta", kind: "audio", src: "tone880.wav", start: 0, duration: 4, in: 0, out: 4, pan: 1 },
    ] },
  ],
});

// Spec 2 audio (A vol 0.5, B pan +1) — cho case ducking L (giọng A solo).
const spec2Audio = (aOver = {}, bOver = {}, extra = {}) => ({
  version: "0.2.0",
  meta: { name: "solo214", width: 320, height: 240, fps: 30 },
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
  ],
});

// ---- J. Solo B trong 3 track → chỉ B ----
{
  const g = dryRun(spec3Audio({}, { solo: true }, {}), "j-soloBof3");
  ok(g.status === 0 && inputsOf(g) === 1 && !hasA(g) && hasB(g) && !hasC(g),
    `J solo B (3 track): inputs=${inputsOf(g)}, A=${hasA(g)}, B=${hasB(g)}, C=${hasC(g)}`);
}
// ---- J2. 3 track không solo → cả ba ----
{
  const g = dryRun(spec3Audio(), "j2-base3");
  ok(g.status === 0 && inputsOf(g) === 3 && hasA(g) && hasB(g) && hasC(g),
    `J2 base 3 track: inputs=${inputsOf(g)}, A=${hasA(g)}, B=${hasB(g)}, C=${hasC(g)}`);
}
// ---- K. Solo video + muted video → câm hoàn toàn ----
{
  const g = dryRun(specVideoInherit({ solo: true, muted: true }), "k-soloMuteVideo");
  ok(g.status === 0 && g.out.includes("anullsrc") && !g.out.includes(V_MARK) && !hasB(g),
    `K solo+muted video: anullsrc=${g.out.includes("anullsrc")}, videoAudio=${g.out.includes(V_MARK)}, B=${hasB(g)}`);
}
// ---- L. Ducking: giọng A ĐƯỢC solo, nhạc B bị mask → fallback mix cũ ----
{
  const spec = spec2Audio({ solo: true }, {});
  spec.ducking = { enabled: true, voiceTrackId: "a" };
  const g = dryRun(spec, "l-duckSoloVoice");
  ok(g.status === 0 && !g.out.includes("sidechaincompress") && inputsOf(g) === 1 && hasA(g) && !hasB(g)
    && g.err.includes("thiếu nhánh nhạc"),
    `L ducking giong A solo, nhac B bi mask: sidechain=${g.out.includes("sidechaincompress")}, inputs=${inputsOf(g)}, A=${hasA(g)}, B=${hasB(g)}, canh bao thieu nhac=${g.err.includes("thiếu nhánh nhạc")}`);
}

console.log(`\n== test_audiomix_solo_214: ${pass} pass, ${fail} fail (tmp: ${work}) ==`);
process.exit(fail === 0 ? 0 : 1);
