#!/usr/bin/env node
/**
 * test_nested_adjsplit243.js — Kiểm chứng nợ 1 đợt 243 P1 bằng render thật:
 * `splitClipByAdjustments` (preview) nay đã dịch attachment khi cắt đoạn
 * bởi adjustment (animations/track/mask/volumeKeyframes/karaoke +
 * fadeIn/fadeOut co theo đoạn).
 *
 * Chạy: node src/test_nested_adjsplit243.js  (từ server/render/)
 * Thoát 0 khi tất cả pass, 1 khi có fail, 2 khi gate DECODE/W1 chặn
 * (không render trong cửa đo — xem F-241-P1-1).
 *
 * Hai spec render-chấp-nhận được (render KHÔNG fail-fast các case này —
 * cổng checkAdjLayerSplitConflicts chỉ chặn track VIDEO có animations/
 * track/mask/speedKeyframes/stabilize; audio + text không bị chặn):
 *
 *  A. Audio + volumeKeyframes + fadeIn/fadeOut, layer cắt giữa [2,4):
 *     render đọc clip gốc (audio path không tách — xem render.js §AUDIO:
 *     "audio kế thừa ở phần AUDIO vẫn đọc clip gốc nên tiếng không bị
 *     tách") nên gain phải theo ĐÚNG đường cong gốc ở mọi thời điểm,
 *     kể cả trong đoạn bị layer cắt. Preview sau fix: các đoạn đã tách
 *     mang keyframes/fade đã dịch nên cũng cho đúng đường cong gốc
 *     (unit test nestedPreview 64/64 chứng minh đại số từng đoạn).
 *     Kiểm chứng ở đây: RMS đo được trên MP4 render phải khớp dự báo
 *     từ đường cong gốc (tỉ lệ RMS theo cửa sổ, sai số ≤ 6%), và
 *     có-layer ↔ không-layer phải giống nhau (|Δ| ≤ 0,1 dB).
 *  B. Text + karaoke, layer cắt giữa [2,4) scope riêng text track:
 *     render không tách text clip (ASS karaoke dùng thời gian gốc) nên
 *     frame có-layer ↔ không-layer phải giống nhau (MAD ≤ 2, thang V6);
 *     đối chứng dương: frame t=0,5 ↔ t=5,5 phải khác rõ (quét karaoke
 *     chạy thật, không phải chữ tĩnh).
 *
 * QUY TẮC ĐO ĐỨNG MỚI (parent, §14.2-241 (l)): mọi cửa sổ RMS đều trừ
 * start_time audio (ffprobe) + đối chiếu firstPts (chênh đúng priming
 * AAC ~0,021 s).
 *
 * ĐÍNH CHÍNH ĐO (P1-243-redo, 07:03Z — sau lần chạy đầu 24/27):
 *  1. Gốc thời gian của WAV giải mã là firstPts (−0,021333 s = 1 frame
 *     priming AAC TRƯỚC t=0), KHÔNG phải start_time (= 0). Lần chạy đầu
 *     trừ start_time nên mọi cửa sổ lệch sớm 21,3 ms — cửa sổ fadeIn
 *     (gain dốc) đo thấp 10% (tỉ lệ 0,898), fadeOut đo cao (1,018),
 *     còn W1/W2 (gain thoải) chỉ lệch ~1–2%. Probe /tmp/probe-a4-243.cjs
 *     (60 lát 0,1 s trên a.wav thật): với offset firstPts, tỉ lệ các
 *     lát ngoài fade về 0,98–1,00. Cửa sổ nay trừ firstPts (fallback
 *     start_time khi không đọc được firstPts); A2 vẫn đối chiếu
 *     |start_time − firstPts| ≤ 0,05 s.
 *  2. Render dùng `volume='...':eval=frame` (audiomix buildGainFilter)
 *     nên gain lượng tử theo frame 1024 mẫu @48k (21,33 ms, đánh giá
 *     ở đầu frame). Mô hình dự báo nay dùng gainStep() lượng tử tương
 *     ứng; probe cho thấy các lát W0 về 0,949–0,971 (trong dung sai)
 *     thay vì 0,896–0,951.
 *  3. Ngưỡng B3/B4 (> 5) hiệu chuẩn sai: chữ "mot hai ba" cỡ 56 trên
 *     frame 320×240 chỉ chiếm ~1/6 diện tích, highlight trắng→vàng
 *     chỉ đổi kênh B → MAD tối đa lý thuyết ~1,7. Lần chạy đầu:
 *     B3 = 1,667, B4 = 0,904, trong khi nền nhiễu MAD(B,B0) = 0,000
 *     tuyệt đối ở cả 5 thời điểm — quét karaoke CÓ chạy thật, chỉ nhỏ
 *     hơn ngưỡng cũ. Ngưỡng mới > 0,5 (biên 1,8× trên B4).
 *
 * Kiểm tra:
 *  A1. render A / A0 exit 0 + MP4 tồn tại, duration ≈ 6 s.
 *  A2. start_time đọc được; |start_time − firstPts| ≤ 0,05 s.
 *  A3. tone gốc 440 Hz (đối chứng media).
 *  A4–A7. RMS 4 cửa sổ khớp dự báo từ đường cong gain gốc (tỉ lệ ≤ 6%).
 *  A8. A ↔ A0: RMS mỗi cửa sổ |Δ| ≤ 0,1 dB (layer không đụng audio render).
 *  B1. render B / B0 exit 0 + MP4 tồn tại, duration ≈ 6 s.
 *  B2. Frame B ↔ B0 tại 5 thời điểm: MAD ≤ 2 (render không tách text).
 *  B3. Đối chứng dương: MAD(B@0,5, B@5,5) > 0,5 (karaoke quét thật —
 *     ngưỡng hiệu chuẩn theo diện tích chữ/kênh B; nền MAD(B,B0)=0,000).
 *  B4. Đối chứng dương: MAD(B@1,0, B@3,0) > 0,5 (từ khác nhau được hát).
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
const GATE = path.join(GOAL_HIDDEN, "round243-p1", "gate243.sh");

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "repo1-as243-"));
const MEDIA = path.join(TMP, "media");
fs.mkdirSync(MEDIA, { recursive: true });
for (const f of ["red-6s.mp4", "toneA-6s.wav"]) {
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

const meta = { name: "adjsplit243", width: 320, height: 240, fps: 30 };
const vclip = (id, src, start, duration, inn, out, extra = {}) =>
  ({ kind: "video", id, src, start, duration, in: inn, out, ...extra });
const aclip = (id, src, start, duration, inn, out, extra = {}) =>
  ({ kind: "audio", id, src, start, duration, in: inn, out, ...extra });
const track = (id, kind, clips) => ({ id, kind, clips });
const spec = (tracks, adjustmentLayers) => {
  const s = { version: "0.2.0", meta, tracks };
  if (adjustmentLayers !== undefined) s.adjustmentLayers = adjustmentLayers;
  return s;
};
const ADJ = [{ id: "adj", start: 2, duration: 2, filters: [{ lut: "vcut-cinematic" }] }];

// --- Spec A: audio + volumeKeyframes + fade, layer cắt giữa [2,4) ---------
const audioClip = aclip("tone", "toneA-6s.wav", 0, 6, 0, 6, {
  volumeKeyframes: { keyframes: [
    { t: 0, v: 0.2, easing: "linear" },
    { t: 3, v: 0.8, easing: "linear" },
    { t: 6, v: 1, easing: "linear" },
  ] },
  fadeIn: 1,
  fadeOut: 1,
});
const specA = spec([
  track("bg", "video", [vclip("bg1", "red-6s.mp4", 0, 6, 0, 6)]),
  track("au", "audio", [audioClip]),
], ADJ);
const specA0 = spec([
  track("bg", "video", [vclip("bg1", "red-6s.mp4", 0, 6, 0, 6)]),
  track("au", "audio", [JSON.parse(JSON.stringify(audioClip))]),
]);

// --- Spec B: text + karaoke, layer scope riêng text track -------------------
const karaokeClip = {
  kind: "text", id: "kx", text: "mot hai ba", start: 0, duration: 6,
  style: {
    fontFamily: "Inter", fontSize: 56, color: "#ffffff",
    backgroundColor: "#000000", highlightColor: "#ffff00",
    bold: true, italic: false, x: 0.5, y: 0.5, animation: "none",
  },
  karaoke: [
    { word: "mot", start: 0, end: 2 },
    { word: "hai", start: 2, end: 4 },
    { word: "ba", start: 4, end: 6 },
  ],
};
const ADJ_TEXT = [{ id: "adj", start: 2, duration: 2, filters: [{ lut: "vcut-cinematic" }], tracks: [1] }];
const specB = spec([
  track("bg", "video", [vclip("bg1", "red-6s.mp4", 0, 6, 0, 6)]),
  track("tx", "text", [karaokeClip]),
], ADJ_TEXT);
const specB0 = spec([
  track("bg", "video", [vclip("bg1", "red-6s.mp4", 0, 6, 0, 6)]),
  track("tx", "text", [JSON.parse(JSON.stringify(karaokeClip))]),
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
function rmsWindow(wavInfo, off, a, b) {
  const { sr, total, L, R } = wavInfo;
  const i0 = Math.round((a - off) * sr);
  const i1 = Math.min(Math.round((b - off) * sr), total);
  if (i1 <= 0) return [-Infinity, -Infinity];
  return [rmsDb(L, i0, i1), rmsDb(R, i0, i1)];
}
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

/** Đường cong gain gốc (mirror audioEngine.effectiveAudioGainAt + render buildGainFilter). */
const VK = [[0, 0.2], [3, 0.8], [6, 1]];
function vkAt(t) {
  if (t <= VK[0][0]) return VK[0][1];
  for (let i = 0; i + 1 < VK.length; i++) {
    const [t0, v0] = VK[i];
    const [t1, v1] = VK[i + 1];
    if (t <= t1) return v0 + (v1 - v0) * ((t - t0) / (t1 - t0));
  }
  return VK[VK.length - 1][1];
}
function gainAt(t) {
  let g = vkAt(t);
  if (t < 1) g *= t / 1; // fadeIn linear 1s
  if (t > 5) g *= (6 - t) / 1; // fadeOut linear 1s
  return g;
}
/** RMS dự báo trong cửa sổ = RMS tone × sqrt(mean(g²)) (tích phân số, 2000 bước).
 *  Đính chính đo (xem đầu file): gain lượng tử theo frame 1024 mẫu @48k
 *  (volume eval=frame của render), đánh giá ở đầu frame. */
const FRAME_STEP = 1024 / 48000;
function gainStep(t) {
  return gainAt(Math.floor(t / FRAME_STEP) * FRAME_STEP);
}
function predRmsDb(toneRmsDb, a, b) {
  const N = 2000;
  let s = 0;
  for (let i = 0; i < N; i++) {
    const t = a + ((i + 0.5) / N) * (b - a);
    const g = gainStep(t);
    s += g * g;
  }
  const meanG2 = s / N;
  return toneRmsDb + 10 * Math.log10(meanG2);
}

/** Frame RGB 320x240 tại thời điểm t (rawvideo, seek nhanh như nhau cho cả 2 render). */
function grabFrame(mp4, t) {
  const r = spawnSync("ffmpeg", ["-v", "error", "-ss", String(t), "-i", mp4,
    "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "320x240", "-"],
    { encoding: "buffer", maxBuffer: 64 * 1024 * 1024 });
  if (r.status !== 0 || !r.stdout || r.stdout.length !== 320 * 240 * 3) return null;
  return r.stdout;
}
function frameMad(a, b) {
  if (!a || !b || a.length !== b.length) return NaN;
  let s = 0;
  for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]);
  return s / a.length;
}

console.log(`[media] tmp=${TMP}`);
const rA = render(writeSpec("spec-a.json", specA), "a.mp4");
check("A1 render A (audio+vk+fade+layer) exit 0 + MP4 tồn tại", rA.ok, `stderr=${rA.stderr.slice(-300)}`);
const rA0 = render(writeSpec("spec-a0.json", specA0), "a0.mp4");
check("A1 render A0 (không layer) exit 0 + MP4 tồn tại", rA0.ok, `stderr=${rA0.stderr.slice(-300)}`);

if (rA.ok && rA0.ok) {
  check("A1 duration A ≈ 6s", Math.abs(probeDuration(rA.out) - 6) <= 0.4, `duration=${probeDuration(rA.out)}`);
  check("A1 duration A0 ≈ 6s", Math.abs(probeDuration(rA0.out) - 6) <= 0.4, `duration=${probeDuration(rA0.out)}`);
  const wavA = decodeWav(rA.out);
  const wavA0 = decodeWav(rA0.out);
  const stA = wavA ? streamStartTime(rA.out) : null;
  const stA0 = wavA0 ? streamStartTime(rA0.out) : null;
  const ptsA = wavA ? firstAudioPts(rA.out) : null;
  const ptsA0 = wavA0 ? firstAudioPts(rA0.out) : null;
  // Đính chính đo: gốc thời gian của WAV là firstPts (packet đầu, gồm
  // priming AAC trước t=0), KHÔNG phải start_time — xem đầu file.
  const offA = ptsA !== null ? ptsA : stA;
  const offA0 = ptsA0 !== null ? ptsA0 : stA0;
  console.log(`  [offset] A start_time=${stA} firstPts=${ptsA} (gốc cửa sổ=${offA}) | A0 start_time=${stA0} firstPts=${ptsA0} (gốc=${offA0})`);
  check("A2 start_time đọc được cả 2", stA !== null && stA0 !== null);
  check("A2 |start_time − firstPts| ≤ 0,05s",
    stA !== null && ptsA !== null && Math.abs(stA - ptsA) <= 0.05 &&
    stA0 !== null && ptsA0 !== null && Math.abs(stA0 - ptsA0) <= 0.05,
    `A Δ=${stA !== null && ptsA !== null ? (stA - ptsA).toFixed(4) : "?"} A0 Δ=${stA0 !== null && ptsA0 !== null ? (stA0 - ptsA0).toFixed(4) : "?"}`);

  const infoA = wavA ? readWavSamples(wavA) : null;
  const infoA0 = wavA0 ? readWavSamples(wavA0) : null;
  check("giải mã WAV cả 2", infoA !== null && infoA0 !== null);

  // RMS tone gốc (tham chiếu tuyệt đối cho dự báo).
  const toneInfo = readWavSamples(path.join(MEDIA, "toneA-6s.wav"));
  const toneRms = toneInfo ? rmsDb(toneInfo.L, Math.round(1 * toneInfo.sr), Math.round(5 * toneInfo.sr)) : NaN;
  const toneFreq = toneInfo ? estFreq(toneInfo, 0, 1, 5) : NaN;
  console.log(`  [tone] RMS=${fmtDb(toneRms)} dB f=${Number.isFinite(toneFreq) ? toneFreq.toFixed(0) : "?"} Hz`);
  check("A3 tone gốc 440 Hz", Number.isFinite(toneFreq) && Math.abs(toneFreq - 440) <= 40, `f=${toneFreq}`);

  if (infoA && infoA0 && offA !== null && offA0 !== null && Number.isFinite(toneRms)) {
    const windows = [[0.2, 0.8], [1.2, 1.8], [2.5, 3.5], [4.5, 5.5]];
    const labels = ["A4 W0 [0,2,0,8) fadeIn", "A5 W1 [1,2,1,8)", "A6 W2 [2,5,3,5) trong layer", "A7 W3 [4,5,5,5) fadeOut"];
    for (let i = 0; i < windows.length; i++) {
      const [a, b] = windows[i];
      const pred = predRmsDb(toneRms, a, b);
      const mA = rmsWindow(infoA, offA, a, b);
      const mA0 = rmsWindow(infoA0, offA0, a, b);
      const ratioA = Math.pow(10, (mA[0] - pred) / 20);
      const ratioA0 = Math.pow(10, (mA0[0] - pred) / 20);
      console.log(`  [${labels[i]}] dự báo ${fmtDb(pred)} dB | A ${fmtDb(mA[0])}/${fmtDb(mA[1])} (tỉ lệ ${ratioA.toFixed(3)}) | A0 ${fmtDb(mA0[0])}/${fmtDb(mA0[1])} (tỉ lệ ${ratioA0.toFixed(3)})`);
      check(`${labels[i]}: RMS đo khớp dự báo đường cong gốc (tỉ lệ 0,94–1,06)`,
        ratioA >= 0.94 && ratioA <= 1.06 && ratioA0 >= 0.94 && ratioA0 <= 1.06,
        `A tỉ lệ=${ratioA.toFixed(3)} A0 tỉ lệ=${ratioA0.toFixed(3)}`);
      check(`${labels[i]}: A ↔ A0 |Δ| ≤ 0,1 dB`,
        Math.abs(mA[0] - mA0[0]) <= 0.1 && Math.abs(mA[1] - mA0[1]) <= 0.1,
        `ΔL=${(mA[0] - mA0[0]).toFixed(3)} ΔR=${(mA[1] - mA0[1]).toFixed(3)}`);
    }
  }
}

const rB = render(writeSpec("spec-b.json", specB), "b.mp4");
check("B1 render B (karaoke+layer scope text) exit 0 + MP4 tồn tại", rB.ok, `stderr=${rB.stderr.slice(-300)}`);
const rB0 = render(writeSpec("spec-b0.json", specB0), "b0.mp4");
check("B1 render B0 (không layer) exit 0 + MP4 tồn tại", rB0.ok, `stderr=${rB0.stderr.slice(-300)}`);

if (rB.ok && rB0.ok) {
  check("B1 duration B ≈ 6s", Math.abs(probeDuration(rB.out) - 6) <= 0.4, `duration=${probeDuration(rB.out)}`);
  check("B1 duration B0 ≈ 6s", Math.abs(probeDuration(rB0.out) - 6) <= 0.4, `duration=${probeDuration(rB0.out)}`);
  const times = [1.0, 2.5, 3.5, 4.5, 5.5];
  let worstMad = 0;
  for (const t of times) {
    const fB = grabFrame(rB.out, t);
    const fB0 = grabFrame(rB0.out, t);
    const mad = frameMad(fB, fB0);
    if (Number.isFinite(mad)) worstMad = Math.max(worstMad, mad);
    console.log(`  [frame t=${t}] MAD(B,B0)=${Number.isFinite(mad) ? mad.toFixed(3) : "?"}`);
    check(`B2 frame t=${t}: B ↔ B0 MAD ≤ 2 (render không tách text)`, Number.isFinite(mad) && mad <= 2, `MAD=${mad}`);
  }
  const f05 = grabFrame(rB.out, 0.5);
  const f55 = grabFrame(rB.out, 5.5);
  const mad0555 = frameMad(f05, f55);
  const f10 = grabFrame(rB.out, 1.0);
  const f30 = grabFrame(rB.out, 3.0);
  const mad1030 = frameMad(f10, f30);
  console.log(`  [đối chứng] MAD(B@0,5,B@5,5)=${mad0555.toFixed(3)} MAD(B@1,0,B@3,0)=${mad1030.toFixed(3)}`);
  check("B3 đối chứng dương: MAD(B@0,5, B@5,5) > 0,5 (karaoke quét thật — ngưỡng hiệu chuẩn theo diện tích chữ/kênh B, nền 0,000)", Number.isFinite(mad0555) && mad0555 > 0.5, `MAD=${mad0555}`);
  check("B4 đối chứng dương: MAD(B@1,0, B@3,0) > 0,5 (từ khác nhau được hát)", Number.isFinite(mad1030) && mad1030 > 0.5, `MAD=${mad1030}`);
}

console.log(`\n${checks - failures}/${checks} check PASS${failures > 0 ? ` — ${failures} FAIL` : ""}`);
process.exit(failures > 0 ? 1 : 0);
