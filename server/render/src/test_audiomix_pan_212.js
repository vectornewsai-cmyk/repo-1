#!/usr/bin/env node
/**
 * test_audiomix_pan_212.js — Test THẬT pan phía render (đợt 212 P1).
 *
 * Kiểm chứng (không mock filter):
 *  A. panGains: equal-power, y hệt Web Audio StereoPannerNode:
 *     (-1) = (1, 0); (0) = (0.7071, 0.7071); (+1) = (0, 1);
 *     (-0.5) = (0.9239, 0.3827).
 *  B. buildPanFilter: null khi pan hiệu dụng ≈ 0 (kẻo mất -3 dB vô cớ);
 *     cộng-kẹp theo effectivePan (P2-212): clip 0.5 + track -1 = -0.5,
 *     clip 0.5 + track 0.5 = +1 (kẹp); ngoài khoảng thì kẹp về biên.
 *  C. Dry-run filtergraph qua render.js thật: spec pan=+1 chứa đúng chuỗi
 *     `pan=stereo|c0=0*c0|c1=1*c1`; spec không pan KHÔNG chứa `pan=stereo`
 *     (graph y hệt cũ); track.pan=-0.5 cho đúng hệ số.
 *  D. Validate: pan=2 (clip) và track.pan=-1.5 → render thất bại, lỗi nhắc `pan`.
 *
 * Cách chạy: node src/test_audiomix_pan_212.js (cần ffmpeg — chỉ dry-run,
 * không render thật). File tạm nằm trong os.tmpdir().
 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");
const { buildPanFilter, panGains } = require("./audiomix");

const ROOT = path.join(__dirname, "..");
const work = fs.mkdtempSync(path.join(os.tmpdir(), "vcut-pan212-"));
const mediaDir = path.join(work, "media");
fs.mkdirSync(mediaDir, { recursive: true });
// Media that cho dry-run (validate media that file ton tai):
// video den 320x240 4s (khong audio) + tone stereo L=440/R=660 4s.
{
  const r1 = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "lavfi", "-i",
    "color=c=black:s=320x240:d=4", "-c:v", "libx264", "-pix_fmt", "yuv420p",
    path.join(mediaDir, "black.mp4")], { encoding: "utf8" });
  const r2 = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "lavfi", "-i",
    "sine=frequency=440:duration=4", "-f", "lavfi", "-i", "sine=frequency=660:duration=4",
    "-filter_complex", "[0:a][1:a]amerge=inputs=2,volume=0.5[a]", "-map", "[a]",
    "-ar", "48000", path.join(mediaDir, "tone.wav")], { encoding: "utf8" });
  if (r1.status !== 0 || r2.status !== 0) {
    console.error("❌ khong tao duoc media cho dry-run");
    process.exit(2);
  }
}

let pass = 0, fail = 0;
function ok(cond, msg) {
  if (cond) { pass++; console.log(`   ✅ ${msg}`); }
  else { fail++; console.log(`   ❌ ${msg}`); }
}
const close = (a, b, eps = 1e-6) => Math.abs(a - b) <= eps;

// ---- A. panGains: equal-power ----
{
  const g = panGains(-1); ok(close(g.left, 1) && close(g.right, 0), `panGains(-1) = (${g.left}, ${g.right})`);
  const z = panGains(0); ok(close(z.left, Math.SQRT1_2) && close(z.right, Math.SQRT1_2), `panGains(0) = (${z.left.toFixed(6)}, ${z.right.toFixed(6)})`);
  const p = panGains(1); ok(close(p.left, 0) && close(p.right, 1), `panGains(+1) = (${p.left}, ${p.right})`);
  const h = panGains(-0.5);
  ok(close(h.left, 0.9238795325112867) && close(h.right, 0.3826834323650898),
    `panGains(-0.5) = (${h.left.toFixed(6)}, ${h.right.toFixed(6)})`);
  const hp = panGains(0.5);
  ok(close(hp.left, 0.3826834323650898) && close(hp.right, 0.9238795325112867),
    `panGains(+0.5) = (${hp.left.toFixed(6)}, ${hp.right.toFixed(6)})`);
  // Tổng công suất không đổi (equal-power): gL^2 + gR^2 = 1 mọi pan.
  for (const v of [-1, -0.75, -0.25, 0, 0.3, 0.8, 1]) {
    const gg = panGains(v);
    ok(close(gg.left * gg.left + gg.right * gg.right, 1),
      `equal-power tai pan=${v}: gL^2+gR^2=${(gg.left * gg.left + gg.right * gg.right).toFixed(6)}`);
  }
}

// ---- B. buildPanFilter ----
ok(buildPanFilter(undefined, 0) === null, "pan 0 (mac dinh) -> null (khong them filter)");
ok(buildPanFilter(0, 0) === null, "pan 0 (khai tuong minh) -> null");
ok(buildPanFilter(1, 0) === "pan=stereo|c0=0*c0|c1=1*c1", `pan +1 -> ${buildPanFilter(1, 0)}`);
ok(buildPanFilter(-1, 0) === "pan=stereo|c0=1*c0|c1=0*c1", `pan -1 -> ${buildPanFilter(-1, 0)}`);
ok(buildPanFilter(undefined, -0.5) === "pan=stereo|c0=0.92388*c0|c1=0.382683*c1",
  `track.pan -0.5 -> ${buildPanFilter(undefined, -0.5)}`);
ok(buildPanFilter(0.5, -1) === "pan=stereo|c0=0.92388*c0|c1=0.382683*c1",
  "cong-kep: clip 0.5 + track -1 = -0.5");
ok(buildPanFilter(0.5, 0.5) === "pan=stereo|c0=0*c0|c1=1*c1",
  "cong-kep: clip 0.5 + track 0.5 = +1 (kep)");
ok(buildPanFilter(2, 0) === "pan=stereo|c0=0*c0|c1=1*c1", "clip pan=2 kep ve +1");
ok(buildPanFilter(-2, 0) === "pan=stereo|c0=1*c0|c1=0*c1", "clip pan=-2 kep ve -1");
ok(buildPanFilter(0.3, -0.3) === null, "cong-kep: clip 0.3 + track -0.3 = 0 -> null");

// ---- C/D. Dry-run + validate qua render.js that ----
function dryRun(spec, name) {
  const specPath = path.join(work, `${name}.json`);
  fs.writeFileSync(specPath, JSON.stringify(spec));
  const r = spawnSync("node", ["src/render.js", "--spec", specPath,
    "--out", path.join(work, `${name}.mp4`), "--media-dir", mediaDir, "--dry-run"],
    { cwd: ROOT, encoding: "utf8" });
  return { status: r.status, out: (r.stdout || "").toString(), err: (r.stderr || "").toString() };
}
const specBase = (clipOver = {}, trackOver = {}) => ({
  version: "0.2.0",
  meta: { name: "pan212", width: 320, height: 240, fps: 30 },
  tracks: [
    { id: "v", kind: "video", clips: [
      { id: "vc", kind: "video", src: "black.mp4", start: 0, duration: 4, in: 0, out: 4, sourceAudioMode: "mute" },
    ] },
    { id: "a", kind: "audio", ...trackOver, clips: [
      { id: "tc", kind: "audio", src: "tone.wav", start: 0, duration: 4, in: 0, out: 4, ...clipOver },
    ] },
  ],
});

const g0 = dryRun(specBase(), "g0");
ok(g0.status === 0 && !g0.out.includes("pan=stereo"),
  "spec khong pan: graph KHONG co pan=stereo (y het cu)");
const g1 = dryRun(specBase({ pan: 1 }), "g1");
ok(g1.status === 0 && g1.out.includes("pan=stereo|c0=0*c0|c1=1*c1"),
  "spec clip pan=+1: graph co dung chuoi pan");
const g2 = dryRun(specBase({}, { pan: -0.5 }), "g2");
ok(g2.status === 0 && g2.out.includes("pan=stereo|c0=0.92388*c0|c1=0.382683*c1"),
  "spec track.pan=-0.5: graph co dung he so");
const g3 = dryRun(specBase({ pan: 0.5 }, { pan: 0.5 }), "g3");
ok(g3.status === 0 && g3.out.includes("pan=stereo|c0=0*c0|c1=1*c1"),
  "spec clip 0.5 + track 0.5: graph kep ve +1");
const bad1 = dryRun(specBase({ pan: 2 }), "bad1");
ok(bad1.status !== 0 && bad1.err.includes("pan"),
  `clip pan=2 -> render that bai, loi nhac 'pan' (ma ${bad1.status})`);
const bad2 = dryRun(specBase({}, { pan: -1.5 }), "bad2");
ok(bad2.status !== 0 && bad2.err.includes("pan"),
  `track.pan=-1.5 -> render that bai, loi nhac 'pan' (ma ${bad2.status})`);

console.log(`\n== test_audiomix_pan_212: ${pass} pass, ${fail} fail (tmp: ${work}) ==`);
process.exit(fail === 0 ? 0 : 1);
