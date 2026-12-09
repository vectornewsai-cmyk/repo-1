#!/usr/bin/env node
/**
 * test_nested_adj_scope241.js — Kiểm chứng end-to-end adjustment layer
 * scope `tracks` trên render thật (đợt 241 P1, đóng nợ P1-240 §6(e)).
 *
 * Bối cảnh: scope `tracks` đã implement từ đợt 7 U2 (adjustment.js
 * adjustmentLayersForClip lọc theo trackIndex; render.js truyền
 * trackIndex ở splitClipByLayers; validator chấp nhận `tracks`) nhưng
 * CHƯA từng đo render thật — chỉ có unit/validate. Test này render MP4
 * thật và đo pixel.
 *
 * Thiết kế (D=4 s, 320×240): track 0 đỏ [0,4), track 1 xanh [2,4) (trên
 * cùng); layer grayscale (saturation −100) scope tracks=[0], [0,4).
 *  - t=1: chỉ đỏ thấy được (track 1 chưa bắt đầu) → scoped phải XÁM
 *    (U/V ≈ 128), control vẫn ĐỎ (V cao).
 *  - t=3: xanh trên cùng → scoped phải GIỐNG control (layer không rò
 *    sang track 1).
 * Đo bằng mean RGB trên frame rawvideo trích từ MP4.
 *
 * Chạy: node src/test_nested_adj_scope241.js (từ server/render/).
 * Thoát 0 khi tất cả pass, 1 khi có fail.
 */
"use strict";

const fs = require("fs");
const { writeFileEpermRetry } = require("../../eperm-retry.cjs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const SRC_DIR = __dirname;
const GOAL_HIDDEN = "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files";
const MEDIA_SRC = path.join(GOAL_HIDDEN, "round240-p1", "media");

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "repo1-adj241-"));
const MEDIA = path.join(TMP, "media");
fs.mkdirSync(MEDIA, { recursive: true });
for (const f of ["black-8s.mp4", "red-6s.mp4", "blue-6s.mp4"]) {
  fs.copyFileSync(path.join(MEDIA_SRC, f), path.join(MEDIA, f));
}

let failures = 0;
let checks = 0;
function check(name, cond, extra = "") {
  checks += 1;
  if (cond) console.log(`  PASS ${name}`);
  else { failures += 1; console.log(`  FAIL ${name}${extra ? ` — ${extra}` : ""}`); }
}
function run(cmd, args, opts = {}) {
  return spawnSync(cmd, args, { encoding: "utf8", ...opts });
}

const meta = { name: "adj241", width: 320, height: 240, fps: 30 };
const vclip = (id, src, start, duration, inn, out) =>
  ({ kind: "video", id, src, start, duration, in: inn, out });
const track = (id, kind, clips) => ({ id, kind, clips });
const spec = (tracks, extra = {}) => ({ version: "0.2.0", meta, tracks, ...extra });

const grayLayer = {
  id: "adj1", start: 0, duration: 4, tracks: [0],
  filters: [{ color: { saturation: -100 } }],
};
const scopedSpec = spec([
  track("v0", "video", [vclip("red", "red-6s.mp4", 0, 4, 0, 4)]),
  track("v1", "video", [vclip("blue", "blue-6s.mp4", 2, 2, 0, 2)]),
], { adjustmentLayers: [grayLayer] });
const controlSpec = spec([
  track("v0", "video", [vclip("red", "red-6s.mp4", 0, 4, 0, 4)]),
  track("v1", "video", [vclip("blue", "blue-6s.mp4", 2, 2, 0, 2)]),
]);

function writeSpec(name, obj) {
  const p = path.join(TMP, name);
  writeFileEpermRetry(p, JSON.stringify(obj, null, 2));
  return p;
}
function render(specPath, outName) {
  const out = path.join(TMP, outName);
  const r = run("node", [path.join(SRC_DIR, "render.js"), "--spec", specPath,
    "--out", out, "--media-dir", MEDIA, "-y", "-q",
    "--x264-preset", "ultrafast", "--crf", "28"], { timeout: 300000 });
  return { out, ok: r.status === 0 && fs.existsSync(out), stderr: r.stderr || "" };
}
/** Mean RGB của frame tại t (giây) — trích rawvideo rgb24, tính mean bằng Node.
 * (signalstats không in stats ra stderr ở ffmpeg này; rawvideo chắc chắn.) */
function frameStats(mp4, t) {
  const r = run("ffmpeg", ["-v", "error", "-y", "-ss", String(t), "-i", mp4,
    "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]);
  if (r.status !== 0 || !r.stdout) return null;
  const buf = Buffer.from(r.stdout, "binary");
  const n = 320 * 240;
  if (buf.length < n * 3) return null;
  let sr = 0, sg = 0, sb = 0;
  for (let i = 0; i < n; i++) {
    sr += buf[i * 3]; sg += buf[i * 3 + 1]; sb += buf[i * 3 + 2];
  }
  return { r: sr / n, g: sg / n, b: sb / n };
}

console.log(`[media] tmp=${TMP}`);
const rs = render(writeSpec("scoped.json", scopedSpec), "scoped.mp4");
check("render scoped exit 0 + MP4 tồn tại", rs.ok, `stderr=${rs.stderr.slice(-300)}`);
const rc = render(writeSpec("control.json", controlSpec), "control.mp4");
check("render control exit 0 + MP4 tồn tại", rc.ok, `stderr=${rc.stderr.slice(-300)}`);

if (rs.ok && rc.ok) {
  const s1 = frameStats(rs.out, 1);
  const c1 = frameStats(rc.out, 1);
  const s3 = frameStats(rs.out, 3);
  const c3 = frameStats(rc.out, 3);
  console.log(`  t=1 scoped: ${JSON.stringify(s1)} | control: ${JSON.stringify(c1)}`);
  console.log(`  t=3 scoped: ${JSON.stringify(s3)} | control: ${JSON.stringify(c3)}`);
  check("đo được stats cả 4 frame", s1 && c1 && s3 && c3, "");
  if (s1 && c1 && s3 && c3) {
    // Đỏ (control t=1): R cao, G/B thấp. Xám: R≈G≈B.
    check("control t=1 là ĐỎ (R > 200, G/B < 80)", c1.r > 200 && c1.g < 80 && c1.b < 80,
      `R=${c1.r.toFixed(1)} G=${c1.g.toFixed(1)} B=${c1.b.toFixed(1)}`);
    check("scoped t=1 là XÁM (|R−G|,|G−B| ≤ 12)", Math.abs(s1.r - s1.g) <= 12 && Math.abs(s1.g - s1.b) <= 12,
      `R=${s1.r.toFixed(1)} G=${s1.g.toFixed(1)} B=${s1.b.toFixed(1)}`);
    check("scoped t=1 khác control t=1 (layer có tác dụng)", Math.abs(s1.r - c1.r) > 50,
      `ΔR=${Math.abs(s1.r - c1.r).toFixed(1)}`);
    // Xanh (cả hai t=3): giống nhau — layer không rò sang track 1.
    const d3 = Math.max(Math.abs(s3.r - c3.r), Math.abs(s3.g - c3.g), Math.abs(s3.b - c3.b));
    check("scoped t=3 ≈ control t=3 (không rò sang track 1, |Δ| ≤ 3)", d3 <= 3,
      `Δmax=${d3.toFixed(2)}`);
    check("control t=3 là XANH (B > 200, R/G < 80)", c3.b > 200 && c3.r < 80 && c3.g < 80,
      `R=${c3.r.toFixed(1)} G=${c3.g.toFixed(1)} B=${c3.b.toFixed(1)}`);
  }
}

console.log(`\n${checks - failures}/${checks} check pass, ${failures} fail. tmp=${TMP}`);
if (failures === 0) fs.rmSync(TMP, { recursive: true, force: true });
process.exit(failures === 0 ? 0 : 1);
