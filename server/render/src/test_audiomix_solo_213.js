#!/usr/bin/env node
/**
 * test_audiomix_solo_213.js — Test THẬT solo phía render (đợt 213 P1).
 *
 * Ngữ nghĩa (mirror effectiveTrackMuted, video-spec/audio.ts, P2-212; y hệt
 * preview.tsx:5553): anySolo tính trên TOÀN BỘ tracks; track bị câm hiệu dụng
 * khi muted, hoặc có track khác solo mà track này không solo; track vừa solo
 * vừa muted vẫn câm; nhiều solo = OR; không solo nào bật → y hệt cũ.
 * Solo chỉ là công tắc NGHE: chỉ áp cho ÂM THANH (track audio + audio kế thừa
 * của video); hình video vẫn render bình thường.
 *
 * Kiểm chứng bằng dry-run filtergraph qua render.js thật (không mock):
 *  A. Không solo → amix inputs=2, cả hai track đều có mặt.
 *  B. Solo 1 track → chỉ track solo còn lại (amix inputs=1).
 *  C. Solo cả hai → OR, cả hai còn lại (inputs=2).
 *  D. Solo + muted cùng track → câm hoàn toàn (anullsrc, không còn segment).
 *  E. Muted không solo → chỉ track còn lại (hồi quy hành vi cũ).
 *  F. Solo track video → chỉ audio kế thừa của video còn lại; audio track bịt.
 *  G. Solo video + solo audio → cả hai còn lại.
 *  H. Ducking: track giọng bị solo-mask → bỏ ducking, về mix cũ (không
 *     sidechaincompress), chỉ còn track solo trong mix.
 *  I. Validate: solo="yes" (không phải boolean) → render thất bại, lỗi nhắc `solo`.
 *
 * Dấu nhận diện từng track trong graph: track A clip volume 0.5 (chuỗi
 * `volume=0.5` — chỉ xuất hiện khi A được mix); track B clip pan +1 (chuỗi
 * `pan=stereo|c0=0*c0|c1=1*c1` — chỉ xuất hiện khi B được mix).
 *
 * Cách chạy: node src/test_audiomix_solo_213.js (cần ffmpeg — chỉ dry-run,
 * không render thật). File tạm nằm trong os.tmpdir().
 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const work = fs.mkdtempSync(path.join(os.tmpdir(), "vcut-solo213-"));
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
const hasA = (g) => g.out.includes(A_MARK);
const hasB = (g) => g.out.includes(B_MARK);
const inputsOf = (g) => {
  const m = g.out.match(/amix=inputs=(\d+)/);
  return m ? Number(m[1]) : null;
};
const V_MARK = "volume=0.5"; // clip video inherit volume 0.5 (cùng chuỗi với A_MARK)

// Spec: 1 video câm + 2 audio track (A 440Hz vol 0.5, B 880Hz pan +1).
const spec2Audio = (aOver = {}, bOver = {}, extra = {}) => ({
  version: "0.2.0",
  meta: { name: "solo213", width: 320, height: 240, fps: 30 },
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

// Spec: 1 video có audio inherit (vol 0.5) + 1 audio track (pan +1).
const specVideoInherit = (vOver = {}, aOver = {}) => ({
  version: "0.2.0",
  meta: { name: "solo213", width: 320, height: 240, fps: 30 },
  tracks: [
    { id: "v", kind: "video", ...vOver, clips: [
      { id: "vc", kind: "video", src: "vid-audio.mp4", start: 0, duration: 4, in: 0, out: 4, volume: 0.5 },
    ] },
    { id: "a", kind: "audio", ...aOver, clips: [
      { id: "ta", kind: "audio", src: "tone880.wav", start: 0, duration: 4, in: 0, out: 4, pan: 1 },
    ] },
  ],
});

// ---- A. Không solo → cả hai, inputs=2 ----
{
  const g = dryRun(spec2Audio(), "a-base");
  ok(g.status === 0 && inputsOf(g) === 2 && hasA(g) && hasB(g),
    `A base (khong solo): inputs=${inputsOf(g)}, A=${hasA(g)}, B=${hasB(g)}`);
}
// ---- B. Solo A → chỉ A ----
{
  const g = dryRun(spec2Audio({ solo: true }), "b-soloA");
  ok(g.status === 0 && inputsOf(g) === 1 && hasA(g) && !hasB(g),
    `B solo A: inputs=${inputsOf(g)}, A=${hasA(g)}, B=${hasB(g)}`);
}
// ---- B2. Solo B → chỉ B ----
{
  const g = dryRun(spec2Audio({}, { solo: true }), "b2-soloB");
  ok(g.status === 0 && inputsOf(g) === 1 && !hasA(g) && hasB(g),
    `B2 solo B: inputs=${inputsOf(g)}, A=${hasA(g)}, B=${hasB(g)}`);
}
// ---- C. Solo cả hai (OR) → cả hai ----
{
  const g = dryRun(spec2Audio({ solo: true }, { solo: true }), "c-soloAB");
  ok(g.status === 0 && inputsOf(g) === 2 && hasA(g) && hasB(g),
    `C solo A+B (OR): inputs=${inputsOf(g)}, A=${hasA(g)}, B=${hasB(g)}`);
}
// ---- D. Solo A + muted A → câm hoàn toàn ----
{
  const g = dryRun(spec2Audio({ solo: true, muted: true }), "d-soloMuteA");
  ok(g.status === 0 && g.out.includes("anullsrc") && !hasA(g) && !hasB(g),
    `D solo+muted A: anullsrc=${g.out.includes("anullsrc")}, A=${hasA(g)}, B=${hasB(g)}`);
}
// ---- E. Muted B, không solo → chỉ A (hồi quy) ----
{
  const g = dryRun(spec2Audio({}, { muted: true }), "e-muteB");
  ok(g.status === 0 && inputsOf(g) === 1 && hasA(g) && !hasB(g),
    `E muted B (khong solo): inputs=${inputsOf(g)}, A=${hasA(g)}, B=${hasB(g)}`);
}
// ---- F. Solo track video → chỉ audio inherit; audio track bịt ----
{
  const g = dryRun(specVideoInherit({ solo: true }), "f-soloVideo");
  ok(g.status === 0 && inputsOf(g) === 1 && g.out.includes(V_MARK) && !hasB(g),
    `F solo video: inputs=${inputsOf(g)}, videoAudio=${g.out.includes(V_MARK)}, B=${hasB(g)}`);
}
// ---- F2. Không solo → cả hai (video inherit + audio) ----
{
  const g = dryRun(specVideoInherit(), "f2-baseVideo");
  ok(g.status === 0 && inputsOf(g) === 2 && g.out.includes(V_MARK) && hasB(g),
    `F2 base video inherit: inputs=${inputsOf(g)}, videoAudio=${g.out.includes(V_MARK)}, B=${hasB(g)}`);
}
// ---- G. Solo video + solo audio → cả hai ----
{
  const g = dryRun(specVideoInherit({ solo: true }, { solo: true }), "g-soloVideoAudio");
  ok(g.status === 0 && inputsOf(g) === 2 && g.out.includes(V_MARK) && hasB(g),
    `G solo video+audio: inputs=${inputsOf(g)}, videoAudio=${g.out.includes(V_MARK)}, B=${hasB(g)}`);
}
// ---- H. Ducking: track giọng (B) bị solo-mask → bỏ ducking ----
{
  const spec = spec2Audio({ solo: true }, {});
  spec.ducking = { enabled: true, voiceTrackId: "b" };
  const g = dryRun(spec, "h-duckSoloMask");
  ok(g.status === 0 && !g.out.includes("sidechaincompress") && inputsOf(g) === 1 && hasA(g) && !hasB(g),
    `H ducking voice B bi solo-mask: sidechain=${g.out.includes("sidechaincompress")}, inputs=${inputsOf(g)}, A=${hasA(g)}, B=${hasB(g)}`);
}
// ---- I. Validate: solo không phải boolean → fail, lỗi nhắc `solo` ----
{
  const g = dryRun(spec2Audio({ solo: "yes" }), "i-badSolo");
  ok(g.status !== 0 && g.err.includes("solo"),
    `I solo="yes" -> render that bai, loi nhac 'solo' (ma ${g.status})`);
}

console.log(`\n== test_audiomix_solo_213: ${pass} pass, ${fail} fail (tmp: ${work}) ==`);
process.exit(fail === 0 ? 0 : 1);
