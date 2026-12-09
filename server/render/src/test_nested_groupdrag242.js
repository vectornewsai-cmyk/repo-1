#!/usr/bin/env node
/**
 * test_nested_groupdrag242.js — Kiểm chứng kéo NHÓM khi drill-in bằng
 * render thật (đợt 242 P1, đóng nợ phase 2 của đợt 241).
 *
 * Chạy: node src/test_nested_groupdrag242.js  (từ server/render/)
 * Thoát 0 khi tất cả pass, 1 khi có fail, 2 khi gate DECODE/W1 chặn
 * (không render trong cửa đo — xem F-241-P1-1).
 *
 * Nhóm kéo: 2 clip audio trong nested N (host start 0, duration 6,
 * in 0, speed 1): A toneA 440 Hz [0,2), B toneB 880 Hz [2,4) — cùng
 * dời +1 s (đúng kết quả hàm thuần moveNestedDeepInnerClips đã chứng
 * minh bằng vitest nestUtils 41/41: A [1,3), B [3,5), offset B−A giữ
 * 2 s; video trong nested không đổi). Render cả 3 spec: nested TRƯỚC
 * kéo, nested SAU kéo, phẳng tương đương SAU kéo — rồi đo RMS + tần số
 * (zero-crossing) theo cửa sổ thời gian.
 *
 * QUY TẮC ĐO ĐỨNG MỚI (parent, §14.2-241 (l)): mọi so sánh preview↔
 * render dùng wav giải mã từ mp4 PHẢI trừ start_time audio (ffprobe)
 * khỏi cửa sổ render. Áp ở đây: off = ffprobe audio stream start_time;
 * đồng thời đọc pts gói audio đầu (firstAudioPts, phương pháp đợt 241)
 * để đối chiếu — hai giá trị chỉ chênh nhau đúng độ trễ priming AAC
 * (~0,021 s); các cửa sổ đo đều cách mép tone ≥ 0,2 s nên chênh 21 ms
 * không đổi được verdict nào. Đo bằng astats trực tiếp trên MP4 vẫn
 * SAI (đợt 241 đã chứng minh) nên không dùng.
 *
 * Kiểm tra:
 *  G1. render nested-trước / nested-sau / phẳng-sau exit 0 + MP4 tồn tại.
 *  G2. duration cả 3 ≈ 6 s.
 *  G3. start_time đọc được cả 3; |start_time − firstPts| ≤ 0,05 s.
 *  G4. W1 [0,2, 0,8): TRƯỚC có tone A 440 Hz, SAU câm (A đã dời đi).
 *  G5. W2 [4,2, 4,8): TRƯỚC câm, SAU có tone B 880 Hz (B đã dời tới).
 *  G6. W3 [2,2, 2,8): TRƯỚC tone B 880 Hz, SAU tone A 440 Hz — tần số
 *      ĐẢO, chứng tỏ CẢ HAI clip cùng dời (không phải chỉ 1 clip).
 *  G7. W4 [1,2, 1,8): tone A cả trước lẫn sau (cửa sổ đối chứng).
 *  G8. Nested-sau ↔ phẳng-sau: RMS mỗi cửa sổ × kênh |Δ| ≤ 0,01 dB.
 *  G9. Mức JSON: offset B−A giữ 2 s trước/sau kéo.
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
const GATE = path.join(GOAL_HIDDEN, "round242-p1", "gate242.sh");

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "repo1-gd242-"));
const MEDIA = path.join(TMP, "media");
fs.mkdirSync(MEDIA, { recursive: true });
for (const f of ["black-8s.mp4", "red-6s.mp4", "blue-6s.mp4", "toneA-6s.wav", "toneB-2s.wav"]) {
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
/** Gate DECODE/W1 trước MỖI lần render (tiền lệ F-241-P1-1). */
function gateClear() {
  const r = run("bash", [GATE]);
  return r.status === 0;
}

const meta = { name: "groupdrag242", width: 320, height: 240, fps: 30 };
const vclip = (id, src, start, duration, inn, out, extra = {}) =>
  ({ kind: "video", id, src, start, duration, in: inn, out, ...extra });
const aclip = (id, src, start, duration, inn, out, extra = {}) =>
  ({ kind: "audio", id, src, start, duration, in: inn, out, ...extra });
const track = (id, kind, clips) => ({ id, kind, clips });
const spec = (tracks) => ({ version: "0.2.0", meta, tracks });

// --- Spec nested TRƯỚC kéo nhóm ---------------------------------------------
const nestedPre = spec([
  track("bg", "video", [vclip("bg1", "black-8s.mp4", 0, 6, 0, 6)]),
  track("nv", "video", [{
    kind: "video", id: "N", start: 0, duration: 6, in: 0,
    subSpec: spec([
      track("sv", "video", [
        vclip("red", "red-6s.mp4", 0, 3, 0, 3),
        vclip("blue", "blue-6s.mp4", 3, 3, 0, 3),
      ]),
      track("sa", "audio", [
        aclip("A", "toneA-6s.wav", 0, 2, 0, 2),
        aclip("B", "toneB-2s.wav", 2, 2, 0, 2),
      ]),
    ]),
  }]),
]);
// --- Spec nested SAU kéo nhóm dx=+1 (kết quả hàm thuần, vitest 41/41) -------
const nestedPost = JSON.parse(JSON.stringify(nestedPre));
nestedPost.tracks[1].clips[0].subSpec.tracks[1].clips[0].start = 1; // A [1,3)
nestedPost.tracks[1].clips[0].subSpec.tracks[1].clips[1].start = 3; // B [3,5)
// --- Spec phẳng tương đương SAU kéo ------------------------------------------
const flatPost = spec([
  track("bg", "video", [vclip("bg1", "black-8s.mp4", 0, 6, 0, 6)]),
  track("fv", "video", [
    vclip("red", "red-6s.mp4", 0, 3, 0, 3),
    vclip("blue", "blue-6s.mp4", 3, 3, 0, 3),
  ]),
  track("fa", "audio", [
    aclip("A", "toneA-6s.wav", 1, 2, 0, 2),
    aclip("B", "toneB-2s.wav", 3, 2, 0, 2),
  ]),
]);

function writeSpec(name, obj) {
  const p = path.join(TMP, name);
  writeFileEpermRetry(p, JSON.stringify(obj, null, 2));
  return p;
}
function render(specPath, outName) {
  if (!gateClear()) {
    console.log("  GATE-BLOCKED: marker DECODE/W1 đang HIỆN — dừng, không render (exit 2)");
    process.exit(2);
  }
  const out = path.join(TMP, outName);
  const r = run("node", [path.join(SRC_DIR, "render.js"), "--spec", specPath,
    "--out", out, "--media-dir", MEDIA, "-y", "-q",
    "--x264-preset", "ultrafast", "--crf", "28"], { timeout: 300000 });
  return { out, ok: r.status === 0 && fs.existsSync(out), stderr: r.stderr || "" };
}
function probeDuration(file) {
  const r = run("ffprobe", ["-v", "error", "-show_entries", "format=duration",
    "-of", "csv=p=0", file]);
  return r.status === 0 ? parseFloat(r.stdout.trim()) : NaN;
}
/** start_time audio (ffprobe) — QUY TẮC ĐO ĐỨNG MỚI §14.2-241 (l). */
function streamStartTime(mp4) {
  const r = run("ffprobe", ["-v", "error", "-select_streams", "a:0",
    "-show_entries", "stream=start_time", "-of", "csv=p=0", mp4]);
  if (r.status !== 0) return null;
  const v = parseFloat((r.stdout || "").trim());
  return Number.isFinite(v) ? v : null;
}
function decodeWav(mp4) {
  const wav = mp4.replace(/\.mp4$/, ".wav");
  const r = run("ffmpeg", ["-v", "error", "-y", "-i", mp4, "-map", "0:a", "-f", "wav", wav]);
  if (r.status !== 0) return null;
  return wav;
}
function firstAudioPts(mp4) {
  const r = run("ffprobe", ["-v", "error", "-select_streams", "a:0",
    "-show_entries", "packet=pts_time", "-of", "csv=p=0", mp4]);
  if (r.status !== 0) return null;
  const first = (r.stdout || "").trim().split("\n")[0];
  const v = parseFloat(first);
  return Number.isFinite(v) ? v : null;
}
function readWavSamples(wavPath) {
  const buf = fs.readFileSync(wavPath);
  let dataOff = -1;
  let dataLen = 0;
  let i = 12;
  while (i + 8 <= buf.length) {
    const id = buf.toString("ascii", i, i + 4);
    const size = buf.readUInt32LE(i + 4);
    if (id === "data") { dataOff = i + 8; dataLen = size; break; }
    i += 8 + size + (size % 2);
  }
  if (dataOff < 0) return null;
  const sr = buf.readUInt32LE(24);
  const ch = buf.readUInt16LE(22);
  if (ch !== 2) return null;
  const total = Math.floor(dataLen / 4);
  const L = new Float64Array(total);
  const R = new Float64Array(total);
  for (let i = 0; i < total; i++) {
    L[i] = buf.readInt16LE(dataOff + i * 4) / 32768;
    R[i] = buf.readInt16LE(dataOff + i * 4 + 2) / 32768;
  }
  return { sr, total, L, R };
}
function rmsDb(vals, i0, i1) {
  const n = i1 - i0;
  if (n <= 0) return -Infinity;
  let s = 0;
  for (let i = Math.max(0, i0); i < i1; i++) s += vals[i] * vals[i];
  const mean = s / n;
  return mean <= 0 ? -Infinity : 20 * Math.log10(Math.sqrt(mean));
}
/** RMS dBFS từng kênh trong cửa sổ [a, b) trên timeline MP4 (off = start_time). */
function rmsWindow(wavInfo, off, a, b) {
  const { sr, total, L, R } = wavInfo;
  const i0 = Math.round((a - off) * sr);
  const i1 = Math.min(Math.round((b - off) * sr), total);
  if (i1 <= 0) return [-Infinity, -Infinity];
  return [rmsDb(L, i0, i1), rmsDb(R, i0, i1)];
}
/** Ước lượng tần số sine bằng zero-crossing trên kênh L trong cửa sổ. */
function estFreq(wavInfo, off, a, b) {
  const { sr, total, L } = wavInfo;
  const i0 = Math.max(0, Math.round((a - off) * sr));
  const i1 = Math.min(Math.round((b - off) * sr), total);
  if (i1 - i0 < sr * 0.1) return NaN;
  let zc = 0;
  for (let i = i0 + 1; i < i1; i++) if ((L[i - 1] < 0) !== (L[i] < 0)) zc += 1;
  return (zc * sr) / (2 * (i1 - i0));
}
function fmtDb(v) { return v === -Infinity ? "-inf" : v.toFixed(3); }

console.log(`[media] tmp=${TMP}`);
const rPre = render(writeSpec("nested-pre.json", nestedPre), "pre.mp4");
check("G1 render nested-trước exit 0 + MP4 tồn tại", rPre.ok, `stderr=${rPre.stderr.slice(-300)}`);
const rPost = render(writeSpec("nested-post.json", nestedPost), "post.mp4");
check("G1 render nested-sau exit 0 + MP4 tồn tại", rPost.ok, `stderr=${rPost.stderr.slice(-300)}`);
const rFlat = render(writeSpec("flat-post.json", flatPost), "flat.mp4");
check("G1 render phẳng-sau exit 0 + MP4 tồn tại", rFlat.ok, `stderr=${rFlat.stderr.slice(-300)}`);

if (rPre.ok && rPost.ok && rFlat.ok) {
  check("G2 duration pre ≈ 6s", Math.abs(probeDuration(rPre.out) - 6) <= 0.4, `duration=${probeDuration(rPre.out)}`);
  check("G2 duration post ≈ 6s", Math.abs(probeDuration(rPost.out) - 6) <= 0.4, `duration=${probeDuration(rPost.out)}`);
  check("G2 duration flat ≈ 6s", Math.abs(probeDuration(rFlat.out) - 6) <= 0.4, `duration=${probeDuration(rFlat.out)}`);

  const wavPre = decodeWav(rPre.out);
  const wavPost = decodeWav(rPost.out);
  const wavFlat = decodeWav(rFlat.out);
  const offPre = wavPre ? streamStartTime(rPre.out) : null;
  const offPost = wavPost ? streamStartTime(rPost.out) : null;
  const offFlat = wavFlat ? streamStartTime(rFlat.out) : null;
  const ptsPre = wavPre ? firstAudioPts(rPre.out) : null;
  const ptsPost = wavPost ? firstAudioPts(rPost.out) : null;
  const ptsFlat = wavFlat ? firstAudioPts(rFlat.out) : null;
  console.log(`  [offset] pre start_time=${offPre} firstPts=${ptsPre} | post start_time=${offPost} firstPts=${ptsPost} | flat start_time=${offFlat} firstPts=${ptsFlat}`);
  check("G3 start_time đọc được cả 3", offPre !== null && offPost !== null && offFlat !== null,
    `pre=${offPre} post=${offPost} flat=${offFlat}`);
  check("G3 |start_time − firstPts| ≤ 0,05s (chỉ chênh priming AAC)",
    offPre !== null && ptsPre !== null && Math.abs(offPre - ptsPre) <= 0.05 &&
    offPost !== null && ptsPost !== null && Math.abs(offPost - ptsPost) <= 0.05 &&
    offFlat !== null && ptsFlat !== null && Math.abs(offFlat - ptsFlat) <= 0.05,
    `pre Δ=${offPre !== null && ptsPre !== null ? (offPre - ptsPre).toFixed(4) : "?"} post Δ=${offPost !== null && ptsPost !== null ? (offPost - ptsPost).toFixed(4) : "?"} flat Δ=${offFlat !== null && ptsFlat !== null ? (offFlat - ptsFlat).toFixed(4) : "?"}`);

  const infoPre = wavPre ? readWavSamples(wavPre) : null;
  const infoPost = wavPost ? readWavSamples(wavPost) : null;
  const infoFlat = wavFlat ? readWavSamples(wavFlat) : null;
  check("giải mã WAV cả 3", infoPre !== null && infoPost !== null && infoFlat !== null);

  if (infoPre && infoPost && infoFlat && offPre !== null && offPost !== null && offFlat !== null) {
    // G4: W1 [0,2, 0,8) — trước tone A, sau câm.
    const w1pre = rmsWindow(infoPre, offPre, 0.2, 0.8);
    const w1post = rmsWindow(infoPost, offPost, 0.2, 0.8);
    const f1pre = estFreq(infoPre, offPre, 0.2, 0.8);
    console.log(`  [W1] pre RMS ${fmtDb(w1pre[0])}/${fmtDb(w1pre[1])} dB f=${f1pre.toFixed(0)} Hz | post RMS ${fmtDb(w1post[0])}/${fmtDb(w1post[1])} dB`);
    check("G4 W1 trước có tone A (RMS > −40 dB, f ≈ 440 Hz)",
      w1pre[0] > -40 && w1pre[1] > -40 && Math.abs(f1pre - 440) <= 40,
      `RMS=${fmtDb(w1pre[0])} f=${f1pre.toFixed(0)}`);
    check("G4 W1 sau CÂM (RMS < −60 dB)", w1post[0] < -60 && w1post[1] < -60,
      `RMS=${fmtDb(w1post[0])}/${fmtDb(w1post[1])}`);

    // G5: W2 [4,2, 4,8) — trước câm, sau tone B.
    const w2pre = rmsWindow(infoPre, offPre, 4.2, 4.8);
    const w2post = rmsWindow(infoPost, offPost, 4.2, 4.8);
    const f2post = estFreq(infoPost, offPost, 4.2, 4.8);
    console.log(`  [W2] pre RMS ${fmtDb(w2pre[0])}/${fmtDb(w2pre[1])} dB | post RMS ${fmtDb(w2post[0])}/${fmtDb(w2post[1])} dB f=${f2post.toFixed(0)} Hz`);
    check("G5 W2 trước CÂM (RMS < −60 dB)", w2pre[0] < -60 && w2pre[1] < -60,
      `RMS=${fmtDb(w2pre[0])}/${fmtDb(w2pre[1])}`);
    check("G5 W2 sau có tone B (RMS > −40 dB, f ≈ 880 Hz)",
      w2post[0] > -40 && w2post[1] > -40 && Math.abs(f2post - 880) <= 40,
      `RMS=${fmtDb(w2post[0])} f=${f2post.toFixed(0)}`);

    // G6: W3 [2,2, 2,8) — tần số ĐẢO: trước B 880 Hz, sau A 440 Hz.
    const f3pre = estFreq(infoPre, offPre, 2.2, 2.8);
    const f3post = estFreq(infoPost, offPost, 2.2, 2.8);
    const w3pre = rmsWindow(infoPre, offPre, 2.2, 2.8);
    const w3post = rmsWindow(infoPost, offPost, 2.2, 2.8);
    console.log(`  [W3] pre RMS ${fmtDb(w3pre[0])} dB f=${f3pre.toFixed(0)} Hz | post RMS ${fmtDb(w3post[0])} dB f=${f3post.toFixed(0)} Hz`);
    check("G6 W3 trước tone B 880 Hz", w3pre[0] > -40 && Math.abs(f3pre - 880) <= 40,
      `f=${f3pre.toFixed(0)}`);
    check("G6 W3 sau tone A 440 Hz (cả nhóm cùng dời)", w3post[0] > -40 && Math.abs(f3post - 440) <= 40,
      `f=${f3post.toFixed(0)}`);

    // G7: W4 [1,2, 1,8) — tone A cả trước lẫn sau (đối chứng).
    const f4pre = estFreq(infoPre, offPre, 1.2, 1.8);
    const f4post = estFreq(infoPost, offPost, 1.2, 1.8);
    console.log(`  [W4] pre f=${f4pre.toFixed(0)} Hz | post f=${f4post.toFixed(0)} Hz`);
    check("G7 W4 tone A 440 Hz cả trước lẫn sau",
      Math.abs(f4pre - 440) <= 40 && Math.abs(f4post - 440) <= 40,
      `pre f=${f4pre.toFixed(0)} post f=${f4post.toFixed(0)}`);

    // G8: nested-sau ↔ phẳng-sau |Δ| ≤ 0,01 dB.
    let maxDelta = 0;
    for (const [a, b] of [[1.2, 1.8], [2.2, 2.8], [4.2, 4.8]]) {
      const rp = rmsWindow(infoPost, offPost, a, b);
      const rf = rmsWindow(infoFlat, offFlat, a, b);
      for (let ch = 0; ch < 2; ch++) {
        const d = Math.abs(rp[ch] - rf[ch]);
        if (d > maxDelta) maxDelta = d;
      }
      console.log(`  [parity ${a}–${b}) post ${fmtDb(rp[0])}/${fmtDb(rp[1])} flat ${fmtDb(rf[0])}/${fmtDb(rf[1])} dB`);
    }
    check("G8 nested-sau ↔ phẳng-sau |Δ| ≤ 0,01 dB", maxDelta <= 0.01, `max |Δ| = ${maxDelta.toFixed(4)} dB`);
  }

  // G9: offset B−A giữ 2 s ở mức JSON.
  const preA = nestedPre.tracks[1].clips[0].subSpec.tracks[1].clips[0].start;
  const preB = nestedPre.tracks[1].clips[0].subSpec.tracks[1].clips[1].start;
  const postA = nestedPost.tracks[1].clips[0].subSpec.tracks[1].clips[0].start;
  const postB = nestedPost.tracks[1].clips[0].subSpec.tracks[1].clips[1].start;
  check("G9 offset B−A giữ 2 s (JSON)", preB - preA === 2 && postB - postA === 2,
    `pre ${preB - preA}s, post ${postB - postA}s`);
}

console.log(`\ngroupdrag242: ${checks} checks, ${failures} failed`);
process.exit(failures > 0 ? 1 : 0);
