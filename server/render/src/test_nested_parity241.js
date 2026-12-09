#!/usr/bin/env node
/**
 * test_nested_parity241.js — Đo lại parity preview↔render audio lồng nhau
 * sau khi sửa R-240-1/R-240-2 (đợt 241 P1, theo §14.2-240 (b)/(m) parent).
 *
 * Chạy: node src/test_nested_parity241.js  (từ server/render/)
 * Thoát 0 khi tất cả pass, 1 khi có fail. Render thật bằng FFmpeg qua
 * render.js CLI; media lấy từ hidden_files/round240-p1/media (cùng file
 * P1-240 đã dùng — mức tuyệt đối so được với bảng preview đợt 240).
 *
 * Fix đã áp (render.js, theo hướng T10-240 đề xuất, parent duyệt (m)-240):
 *  - atrim=0:D → aselect='gte(t,0)*lte(t,D)' ở 4 vị trí (1432, 1460, 1464,
 *    1477): atrim reset timestamp về 0 (audio phát sớm đúng min(start));
 *    aselect chỉ bỏ frame t>D, giữ nguyên timestamp. **BẪY ĐÃ GẶP:**
 *    `aselect='lte(t,D)'` trần PHÁ HỎNG audio — amix phát câm dẫn [0,
 *    min(start)) bằng frame pts=NOPTS (t ≈ −1,9e14 s); lte(t,D) cho qua
 *    (âm khổng lồ ≤ D), frame NOPTS làm hỏng AAC/MP4 (pts ≈ 2^48, 48 gói
 *    1 mẫu câm, decode 1,024 s). `gte(t,0)` chặn đúng frame NOPTS (t âm
 *    khổng lồ < 0) mà vẫn giữ câm đuôi apad (pts hợp lệ tới D).
 *  - amix += :normalize=0 ở 3 vị trí (1431, 1463, 1476): normalize mặc
 *    định chia theo số input đang mở → mức nhảy giữa chừng.
 *
 * Kiểm tra:
 *  P1. nested240 ↔ flat240 tương đương: RMS mỗi cửa sổ × kênh |Δ| ≤ 0,01 dB
 *      (đợt 240: byte-identical, 0,0000 dB).
 *  P2. Render ↔ preview (mức nguồn đợt 240, đo bằng AudioEngine thật):
 *      W1 [1,2, 2,3) −21,074/−21,074; W2 [2,7, 4,3) −19,326/−19,323;
 *      W3 [4,7, 6,3) −21,075/−21,075; tiêu chí |Δ| ≤ 0,1 dB.
 *      (Đợt 240 pre-fix: render W1 −25,784 — lệch tới 4,7194 dB.)
 *  P3. Repro R-240-1 (§3.3 đợt 240): toneA [1, 6,5) in 0,5 — cửa sổ
 *      [0,1, 0,9) phải CÂM (RMS < −60 dB), [1,2, 2,3) có tiếng ≈ −21 dB.
 *      Pre-fix: tiếng nằm ở [0,5, 5) thay vì [1, 6,5).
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

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "repo1-par241-"));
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

const meta = { name: "parity241", width: 320, height: 240, fps: 30 };
const vclip = (id, src, start, duration, inn, out, extra = {}) =>
  ({ kind: "video", id, src, start, duration, in: inn, out, ...extra });
const aclip = (id, src, start, duration, inn, out, extra = {}) =>
  ({ kind: "audio", id, src, start, duration, in: inn, out, ...extra });
const track = (id, kind, clips) => ({ id, kind, clips });
const spec = (tracks) => ({ version: "0.2.0", meta, tracks });

// --- Spec nested240 (§1.1 đợt 240) -------------------------------------------
const nestedSpec = spec([
  track("bg", "video", [vclip("bg1", "black-8s.mp4", 0, 8, 0, 8)]),
  track("nv", "video", [{
    kind: "video", id: "N", start: 1, duration: 6, in: 0.5,
    subSpec: spec([
      track("sv", "video", [
        vclip("red", "red-6s.mp4", 0, 3, 0, 3),
        vclip("blue", "blue-6s.mp4", 3, 3, 0, 3),
      ]),
      track("sa", "audio", [
        aclip("toneA", "toneA-6s.wav", 0, 6, 0, 6),
        aclip("toneB", "toneB-2s.wav", 2, 2, 0, 2),
      ]),
    ]),
  }]),
]);

// --- Spec phẳng tương đương (§1.1 đợt 240) -----------------------------------
const flatSpec = spec([
  track("bg", "video", [vclip("bg1", "black-8s.mp4", 0, 8, 0, 8)]),
  track("fv", "video", [
    vclip("red", "red-6s.mp4", 1, 2.5, 0.5, 3),
    vclip("blue", "blue-6s.mp4", 3.5, 3, 0, 3),
  ]),
  track("fa", "audio", [
    aclip("toneA", "toneA-6s.wav", 1, 5.5, 0.5, 6),
    aclip("toneB", "toneB-2s.wav", 2.5, 2, 0, 2),
  ]),
]);

// --- Repro R-240-1: 1 clip toneA [1, 6,5) in 0,5, phẳng ------------------------
const reproSpec = spec([
  track("bg", "video", [vclip("bg1", "black-8s.mp4", 0, 8, 0, 8)]),
  track("fa", "audio", [aclip("toneA", "toneA-6s.wav", 1, 5.5, 0.5, 6)]),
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
function probeDuration(file) {
  const r = run("ffprobe", ["-v", "error", "-show_entries", "format=duration",
    "-of", "csv=p=0", file]);
  return r.status === 0 ? parseFloat(r.stdout.trim()) : NaN;
}
/**
 * Giải mã audio MP4 ra WAV s16 stereo, rồi đo RMS theo PHƯƠNG PHÁP
 * P1-240 (rms240.py: RMS trên chỉ số mẫu). Decode WAV BỎ khoảng câm
 * đầu (audio bắt đầu ở pts ≈ 1 s — đúng, không phải bug): lấy pts gói
 * audio đầu tiên làm offset, cửa sổ [a, b) trên timeline MP4 ↔ mẫu
 * [(a−off)·sr, (b−off)·sr); phần trước off tính là câm. Đo bằng astats
 * trực tiếp trên MP4 SAI (timestamp AAC priming/edit-list), đã kiểm
 * chứng: astats cho −19,76 thay vì −21,07 đúng.
 */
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
  // Quét chunk 'data' (WAV ffmpeg có thể mang chunk phụ trước data).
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
  // i0 có thể âm (phần trước offset = câm): mẫu câm đóng 0 năng lượng
  // nhưng VẪN tính vào mẫu số (đúng định nghĩa RMS trên cửa sổ).
  const n = i1 - i0;
  if (n <= 0) return -Infinity;
  let s = 0;
  for (let i = Math.max(0, i0); i < i1; i++) s += vals[i] * vals[i];
  const mean = s / n;
  return mean <= 0 ? -Infinity : 20 * Math.log10(Math.sqrt(mean));
}
/** RMS dBFS từng kênh trong cửa sổ [a, b) trên timeline MP4. */
function rmsWindow(wavInfo, off, a, b) {
  const { sr, total, L, R } = wavInfo;
  const i0 = Math.round((a - off) * sr);
  const i1 = Math.min(Math.round((b - off) * sr), total);
  if (i1 <= 0) return [-Infinity, -Infinity];
  return [rmsDb(L, i0, i1), rmsDb(R, i0, i1)];
}

console.log(`[media] tmp=${TMP}`);
const rn = render(writeSpec("nested.json", nestedSpec), "nested.mp4");
check("render nested240 exit 0 + MP4 tồn tại", rn.ok, `stderr=${rn.stderr.slice(-300)}`);
const rf = render(writeSpec("flat.json", flatSpec), "flat.mp4");
check("render flat240 exit 0 + MP4 tồn tại", rf.ok, `stderr=${rf.stderr.slice(-300)}`);
const rr = render(writeSpec("repro.json", reproSpec), "repro.mp4");
check("render repro R-240-1 exit 0 + MP4 tồn tại", rr.ok, `stderr=${rr.stderr.slice(-300)}`);

if (rn.ok && rf.ok && rr.ok) {
  check("nested duration ≈ 8s", Math.abs(probeDuration(rn.out) - 8) <= 0.4,
    `duration=${probeDuration(rn.out)}`);
  check("flat duration ≈ 8s", Math.abs(probeDuration(rf.out) - 8) <= 0.4,
    `duration=${probeDuration(rf.out)}`);

  // Giải mã + offset theo pts gói audio đầu (xem decodeWav).
  const wavN = decodeWav(rn.out);
  const wavF = decodeWav(rf.out);
  const wavR = decodeWav(rr.out);
  const offN = wavN ? firstAudioPts(rn.out) : null;
  const offF = wavF ? firstAudioPts(rf.out) : null;
  const offR = wavR ? firstAudioPts(rr.out) : null;
  const infoN = wavN ? readWavSamples(wavN) : null;
  const infoF = wavF ? readWavSamples(wavF) : null;
  const infoR = wavR ? readWavSamples(wavR) : null;
  check("giải mã WAV nested + offset pts đọc được", infoN !== null && offN !== null,
    `off=${offN}`);
  check("giải mã WAV flat + offset pts đọc được", infoF !== null && offF !== null,
    `off=${offF}`);
  check("giải mã WAV repro + offset pts đọc được", infoR !== null && offR !== null,
    `off=${offR}`);

  // Mức preview (nguồn đúng) đo đợt 240 bằng AudioEngine thật.
  const preview = {
    W1: [-21.074, -21.074],
    W2: [-19.326, -19.323],
    W3: [-21.075, -21.075],
  };
  const windows = { W1: [1.2, 2.3], W2: [2.7, 4.3], W3: [4.7, 6.3] };
  for (const [w, [a, b]] of Object.entries(windows)) {
    const n = rmsWindow(infoN, offN, a, b);
    const f = rmsWindow(infoF, offF, a, b);
    if (!n || !f) {
      check(`${w} đo được RMS cả 2 kênh`, false, `nested=${n} flat=${f}`);
      continue;
    }
    console.log(`  ${w} [${a}, ${b}): nested ${n[0].toFixed(3)}/${n[1].toFixed(3)} | flat ${f[0].toFixed(3)}/${f[1].toFixed(3)} | preview ${preview[w][0]}/${preview[w][1]}`);
    const dNF = Math.max(Math.abs(n[0] - f[0]), Math.abs(n[1] - f[1]));
    check(`P1 ${w}: nested↔flat |Δ| ≤ 0,01 dB`, dNF <= 0.01, `Δ=${dNF.toFixed(4)} dB`);
    const dPV = Math.max(Math.abs(n[0] - preview[w][0]), Math.abs(n[1] - preview[w][1]));
    check(`P2 ${w}: render↔preview |Δ| ≤ 0,1 dB`, dPV <= 0.1, `Δ=${dPV.toFixed(4)} dB (đợt 240: 4,72 dB)`);
  }

  // P3. Repro R-240-1: [0,1, 0,9) phải câm; [1,2, 2,3) có tiếng.
  const s0 = rmsWindow(infoR, offR, 0.1, 0.9);
  const s1 = rmsWindow(infoR, offR, 1.2, 2.3);
  if (s0 && s1) {
    console.log(`  repro S0 [0,1, 0,9): ${s0[0]}/${s0[1]} | S1 [1,2, 2,3): ${s1[0].toFixed(3)}/${s1[1].toFixed(3)}`);
    check("P3 repro: [0,1, 0,9) CÂM (RMS < −60 dB)", s0[0] < -60 && s0[1] < -60,
      `RMS=${s0[0]}/${s0[1]}`);
    check("P3 repro: [1,2, 2,3) có tiếng ≈ −21 dB", Math.abs(s1[0] + 21.074) <= 0.5 && Math.abs(s1[1] + 21.074) <= 0.5,
      `RMS=${s1[0].toFixed(3)}/${s1[1].toFixed(3)}`);
  } else {
    check("P3 repro đo được RMS", false, `S0=${s0} S1=${s1}`);
  }
}

console.log(`\n${checks - failures}/${checks} check pass, ${failures} fail. tmp=${TMP}`);
if (failures === 0) fs.rmSync(TMP, { recursive: true, force: true });
process.exit(failures === 0 ? 0 : 1);
