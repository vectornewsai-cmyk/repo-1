// parityHarness208.ts — Harness ĐỘC LẬP đo parity render-vs-preview, đợt 208 P4.
//
// Đo thật, không mock: preview = code TS thật trong repo chạy qua esbuild
// bundle; render = FFmpeg 8.1.2 thật + filter string lấy từ code render thật.
// Fixture tổng hợp xác định (seed cố định) để mọi số tái lập được.
// N12a GATE THEO QUYẾT (a4)-199 (parent, aggregate 199 §14.2): ở −12,
// gate = CAO ĐỘ AUTOCORR (errSt ≤ 0,1 st) + cao độ wide 10/10. Helper xuất
// ra: psolaAutocorrPitch + n12aGate208 (khóa trong parityHarness208.test.ts).
// Ở −7/+7/+12 thước mag cũ vẫn đứng (magTarget ≥ 10×magOrig). Tỉ số mag ở
// −12 chỉ còn là thông tin. Phần wide 10/10 kiểm bằng tái tính độc lập từ
// JSON headed thô của P1 (round208-p4/scratch/wide-rederive-208.mjs), không
// nằm trong sim lõi này.
// MỚI đợt 208 (so với 207):
// - N2a GIỮ CHƯA (quyết (a4)-207 (A), parent, aggregate 207 §14.2):
//   lần CHƯA thứ 12 liên tiếp; trade-off đã quyết đợt 193; P4 là owner
//   N2a. KHÔNG nới bar AM 0,35→0,55, KHÔNG hạ xuống RECORD, CHƯA sửa
//   code (cần kiểm chứng headed; chỉnh tham số đã chứng minh không sửa
//   được). Xem lại (D) chỉ khi có bản sửa kèm bằng chứng headed.
// - MIRROR R3 GIỮ NGUYÊN (quy tắc răng cưa P2-206, quyết (r)-206 (4)/
//   (a2)-206; P2-207 KHÔNG đổi hằng số — mirror dùng đúng hằng số đã
//   ship; N10/N5b bit-identical đợt 207 là đúng kỳ vọng nếu P2-208
//   cũng không đổi hằng số).
// - N12b-combing-r3 MỚI (F-207-P4-4): fixture răng cưa thật cho harness
//   — khung răng cưa thuần amp 20 + khung răng cưa amp 10 + nhiễu Gauss
//   σ=5, chạy qua đúng estimator production (sigmaHatHVBandFromRgba +
//   denoiseSigmaForAdaptiveKCombing ở frame 3) — ĐẠT khi R3 kích hoạt
//   cả 2 khung (σ̂ đưa vào k = σ̂_H). Đợt 207 mirror là no-op trên
//   fixture cũ (r3_active_count = 0 mọi case, V−H max 3,26 < 8).
// - N12a-wide chạy lại trên headed JSON P1-206 khi có (P1-208 publish
//   theo (r)-207 (1)); nếu chưa có thì xác nhận lại trên JSON P1-206
//   (chrome-2026-11-28T11-49-11-642Z.json, md5 26cf9787…, 0 field khác
//   vs JSON P1-204). Caveat: bằng chứng độc lập thực chất 40 điểm
//   (4 file × 10).
// - N11a/N11b chạy lại trên dữ liệu P3-208 (benchmarks/reverse208/ +
//   ~/workspace/tmp-round208-p3/ + hidden_files/round208-p3/ tìm 208
//   TRƯỚC, rồi 207, rồi 206, rồi 205, rồi 204, rồi 203, rồi 202, rồi 201, rồi 200, rồi 199 — dữ liệu NHIỆM VỤ đợt này là P3-208,
//   quyết (r)-207). N11b-longA trên probe-208 đo riêng bằng scratch
//   probe208-n11.mjs (DEFAULTS lọc file tồn tại — sửa F-207-P4-1).
// - N11a LUẬT CỤM GIỮ NGUYÊN theo quyết (a5)-207 (parent GIỮ luật cụm):
//   longA-207 cả 3 pass CHƯA (normal 13 cụm, normal-long 23 cụm, hog
//   24 cụm; 0 im lặng giữa pass) — phán lại từ dữ liệu P3-208 theo
//   cùng luật.
// - Cap m 1,05 GIỮ NGUYÊN (quyết (a1)-201; kiểm lại lúc chạy).
//   Đường đối chiếu cap 1,12 cũ (m112/α112, tính từ neo P2) vẫn giữ.
// - MỚI: thước R_rel theo σ (nợ (a1)-199): sectionRrelSigma208 đo độc lập
//   R_rel ở σ=5/10/15 trên cùng fixture N5b (pipeline α thích nghi) —
//   GHI NHẬN, không verdict (bar 0,15 KHÔNG đổi đợt này, quyết (a1)-199).
// - N10/N5b chạy lại tươi trên code enhancePreview hiện tại (pipeline α thích
//   nghi của P2-198); bar R_rel 0,15 VẪN ĐỨNG (quyết (a1)-198: N10 ĐẠT lần đầu đợt 198).
//   Harness NỐI α thích nghi vào N10/N5b bằng ĐÚNG hàm thuần P2 ship
//   (motionEstimateFromBandLuma C5b_box + denoiseMotionMultiplier): α199 =
//   α_cố_định × m(M); đường α cố định giữ làm đối chiếu hồi quy.
//   (Tên biến/khóa số *199 giữ nguyên theo lineage pipeline P2-198 đã kiểm
//   ở đợt 199 — để so trực tiếp được giữa các đợt, không phải số cũ.)
// - N11a dùng quy tắc lọc S2 làm thước CHÍNH (quyết (a4)-197). Chirp-70s
//   KHÔNG là fixture bar N11a (quyết (a4)-196: bin 0,611 s > bar 0,5 s).
// Hồi quy: toàn bộ record đợt 207 chạy lại; headed voice/seek dùng
// JSON 208 khi có, nếu chưa có thì GHI NHẬN, không verdict từ số cũ
// (code voice đã đổi sang PSOLA từ 196; dữ liệu WSOLA 195 hết hiệu lực).
// // Fixture denoise giữ nguyên seed đợt 191 (19100+f) để so trực tiếp được.
//
// Đợt 203: harness TÁCH thành nhiều module (parityHarness203-*.ts) để mỗi file
// dưới trần push 37.768 B — file này (entry) chỉ còn header + main + re-export;
// Đợt 208 giữ nguyên bộ tách (chỉ đổi tên 207→208 + dữ liệu 208 + mirror R3 + N12b).
// cùng code, chỉ chia file, coverage/số đo không đổi (đã chạy lại + diff report).
//
// Chạy (từ gốc repo, xem scripts/parity208-run.mjs):
//   ./node_modules/.bin/esbuild apps/web/src/lib/parityHarness208.ts \
//     --bundle --format=esm --platform=node \
//     --outfile=/tmp/parity208/harness.mjs && node /tmp/parity208/harness.mjs
//
// Tiêu chí pixel (theo harness V6 / effectCanvas.parity.test.ts):
//   KHỚP    = MAD <= 2   và >= 99% pixel lệch <= 8 (mỗi kênh, max)
//   XẤP XỈ  = MAD <= 20  và >= 90% pixel lệch <= 32
//   CHƯA ĐẠT = ngoài 2 band trên.
// Verdict từng mục: ĐẠT / CHƯA ĐẠT (ghi rõ tier đạt được).
// Âm thanh: đo bằng Goertzel trên PCM thật (không nghe bằng tai).
import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import { denoiseBlendAlpha } from "./enhancePreview";
import {
  REPO,
  TMP,
  compareFrames,
  decodeAudioToPcm,
  patternFrame,
  record,
  results,
  spectralPeak,
  writeSineWav,
} from "./parityHarness208-core";
import { sectionCombingR3, sectionDenoise, sectionNoise, sectionSharpen, sectionSharpenNoisy } from "./parityHarness208-denoise";
import { sectionPitchArtifactSim, sectionVoicePreview, sectionVoiceRender } from "./parityHarness208-voice";
import { sectionReverseAudio, sectionReverseSmooth, sectionReverseVideo, sectionScrubReverse } from "./parityHarness208-reverse";
import { sectionDeint } from "./parityHarness208-deint";
import { sectionDeintMotion } from "./parityHarness208-deint-motion";
import { sectionHeadedSeek, sectionHeadedVoice } from "./parityHarness208-headed";
import { sectionDriftCeiling208 } from "./parityHarness208-drift";
import { sectionPsola208, sectionPsolaSim208, sectionRrelSigma208 } from "./parityHarness208-psola";

// Re-export helper thuần cho parityHarness208.test.ts (import 1 chỗ như trước).
export {
  compareFrames,
  decodeAudioToPcm,
  gauss,
  goertzelMag,
  isLaggingPeak,
  isStalePeak,
  linearFit,
  motionMultiplierCap112,
  mulberry32,
  n11aVerdict208,
  sigmaHatBandGatedFromRgba,
  sigmaHatHVBandFromRgba,
  sigmaHatHeld,
  patternFrame,
  psnrOf,
  spectralPeak,
  wrapDrift,
  writeSineWav,
} from "./parityHarness208-core";
export { pitchShifterSim } from "./parityHarness208-voice";
export {
  bobFirstPreview,
  bobFirstPreview196,
  combingRLuma,
  deintBobFieldSim,
  deintBobSim,
  deintHalfResSim,
  tapShiftVerticalSim,
} from "./parityHarness208-deint";
export { n12aGate208, psolaAutocorrPitch, psolaShiftSim } from "./parityHarness208-psola";

function sectionP2Fps208(): void {
  console.log("== N13 fps nguồn media (P2-208) — kiểm file/code + LIMITS P2 ==");
  let limitsCandidates: string[] = [];
  try {
    limitsCandidates = fs.readdirSync(path.join(REPO, "docs"))
      .filter((f) => /^PHASE9_ROUND208_P2_.*\.md$/.test(f))
      .sort()
      .map((f) => `docs/${f}`);
  } catch { limitsCandidates = []; }
  let limits = "";
  let limitsFound = "";
  for (const cand of limitsCandidates) {
    try { limits = fs.readFileSync(path.join(REPO, cand), "utf8"); limitsFound = cand; break; } catch { /* thử tên sau */ }
  }
  let mediaSrc = "";
  try { mediaSrc = fs.readFileSync(path.join(REPO, "apps/web/src/media.ts"), "utf8"); } catch { mediaSrc = ""; }
  const fpsInCode = /fps\s*[:?]/.test(mediaSrc);
  if (!limits) {
    record({
      id: "N13-fps-source-media",
      name: "fps nguồn media ghi trong MediaItem (P2-198: fps:30)",
      verdict: "GHI NHẬN",
      numbers: { fps_field_in_media_ts: fpsInCode ? 1 : 0 },
      notes: `P2-208 chưa đóng cờ (chưa có docs/PHASE9_ROUND208_P2_*.md) — chưa kiểm được claim fps:30. media.ts ${fpsInCode ? "CÓ" : "KHÔNG có"} trường fps. Chạy lại harness sau khi P2-208 đóng cờ. N13 MỞ RỘNG đợt 208: P2-208 GIỮ guard 11,5 (quyết (a2)-207) — nếu đổi hằng số gate/cap sau khi harness chạy, chạy lại harness (N13 vẫn GHI NHẬN).`,
    });
    return;
  }
  const fpsLines = limits.split("\n").filter((l) => /fps/i.test(l)).slice(0, 5);
  record({
    id: "N13-fps-source-media",
    name: "fps nguồn media ghi trong MediaItem (P2-198: fps:30)",
    verdict: "GHI NHẬN",
    numbers: { fps_field_in_media_ts: fpsInCode ? 1 : 0, limits_has_fps_claim: fpsLines.length > 0 ? 1 : 0 },
    notes: `P2-208 đã đóng cờ (${limitsFound}); claim fps trong LIMITS P2-208: ${fpsLines.join(" / ").slice(0, 300) || "(không tìm thấy dòng fps)"}. media.ts ${fpsInCode ? "CÓ" : "KHÔNG có"} trường fps. GHI NHẬN vì fps headed là probe riêng của P2 (requestVideoFrameCallback lúc import) — P4 chỉ kiểm file/code + LIMITS, không đo lại độc lập.`,
  });
}

// ---------------------------------------------------------------------------
// Self-test (khóa harness): forward MAD=0 đã có ở S6-control; thêm Goertzel
// trên sine khô + PSNR identity.
// ---------------------------------------------------------------------------
function selfTest(): void {
  const sine = path.join(TMP, "self-sine.wav");
  writeSineWav(sine, [440], [0.5], 0.5);
  const { samples, sr } = decodeAudioToPcm(sine);
  const peak = spectralPeak(samples, sr, 400, 480, 1);
  if (Math.abs(peak.freq - 440) > 2) throw new Error(`self-test Goertzel: đỉnh ${peak.freq}Hz, kỳ vọng 440Hz`);
  const a = patternFrame(16, 16);
  const m = compareFrames(a, Buffer.from(a), 16, 16);
  if (m.mad !== 0 || m.psnr !== Infinity) throw new Error(`self-test compare identity: MAD=${m.mad} PSNR=${m.psnr}`);
  if (Math.abs(denoiseBlendAlpha(0.5) - 0.486) > 1e-9) throw new Error("self-test denoiseBlendAlpha(0.5) != 0.486");
  console.log("self-test OK: Goertzel 440Hz, compare identity MAD=0/PSNR=inf, alpha(0.5)=0.486");
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const outDir = args.includes("--out") ? args[args.indexOf("--out") + 1] : path.join(TMP, "out");
  fs.mkdirSync(outDir, { recursive: true });
  const ffv = spawnSync("ffmpeg", ["-version"], { encoding: "utf8" });
  console.log(`parityHarness208 — FFmpeg ${ffv.stdout.split("\n")[0]} — node ${process.version}`);
  console.log(`TMP=${TMP} OUT=${outDir}`);
  selfTest();
  sectionSharpen();
  sectionDenoise();
  sectionCombingR3();
  sectionNoise();
  sectionVoiceRender();
  sectionVoicePreview();
  sectionSharpenNoisy();
  sectionDeint();
  sectionDeintMotion();
  sectionRrelSigma208();
  sectionP2Fps208();
  sectionPitchArtifactSim();
  sectionPsolaSim208();
  sectionHeadedVoice(outDir);
  sectionPsola208(outDir);
  sectionReverseVideo();
  await sectionReverseAudio();
  sectionHeadedSeek(outDir);
  sectionScrubReverse();
  sectionReverseSmooth();
  sectionDriftCeiling208();
  const passed = results.filter((r) => r.verdict === "ĐẠT").length;
  const failed = results.filter((r) => r.verdict === "CHƯA ĐẠT");
  const noted = results.filter((r) => r.verdict === "GHI NHẬN").length;
  const total = passed + failed.length;
  console.log(`\n== TỔNG: ${passed}/${total} ĐẠT; CHƯA ĐẠT: ${failed.map((r) => r.id).join(", ") || "không có"}; GHI NHẬN (không verdict): ${noted} ==`);
  fs.writeFileSync(path.join(outDir, "parity208-report.json"), JSON.stringify({ generatedAt: new Date().toISOString(), ffmpeg: ffv.stdout.split("\n")[0], passed, total, noted, results }, null, 2));
  console.log(`JSON: ${path.join(outDir, "parity208-report.json")}`);
  // Dọn TMP của chính lần chạy này (trung gian wav/raw/yuv 50–85 MB) —
  // /tmp là tmpfs 512 MB; 4 lần chạy không dọn đã làm đầy và crash run 3
  // bằng ENOSPC giữa sectionDeint (F-195-P4-4). Báo cáo đã ghi ra outDir.
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch { /* không chặn verdict */ }
  if (failed.length > 0) process.exitCode = 1;
}

// Chỉ chạy main khi file được chạy trực tiếp làm harness (runner
// parity208-run.mjs đặt PARITY208_RUN_MAIN=1), không chạy khi test
// import helper (parityHarness208.test.ts) — esbuild gộp cả hai vào
// 1 bundle nên không phân biệt được bằng import.meta.url/argv[1].
if (process.env.PARITY208_RUN_MAIN === "1") {
  void main();
}
