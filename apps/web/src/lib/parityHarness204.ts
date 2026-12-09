// parityHarness204.ts — Harness ĐỘC LẬP đo parity render-vs-preview, đợt 204 P4.
//
// Đo thật, không mock: preview = code TS thật trong repo chạy qua esbuild
// bundle; render = FFmpeg 8.1.2 thật + filter string lấy từ code render thật.
// Fixture tổng hợp xác định (seed cố định) để mọi số tái lập được.
// N12a GATE THEO QUYẾT (a4)-199 (parent, aggregate 199 §14.2): ở −12,
// gate = CAO ĐỘ AUTOCORR (errSt ≤ 0,1 st) + cao độ wide 10/10. Helper xuất
// ra: psolaAutocorrPitch + n12aGate204 (khóa trong parityHarness204.test.ts).
// Ở −7/+7/+12 thước mag cũ vẫn đứng (magTarget ≥ 10×magOrig). Tỉ số mag ở
// −12 chỉ còn là thông tin. Phần wide 10/10 kiểm bằng tái tính độc lập từ
// JSON headed thô của P1 (round204-p4/scratch/wide-rederive-204.mjs), không
// nằm trong sim lõi này.
// MỚI đợt 204 (so với 203):
// - σ̂ THEO DẢI CÓ GATE (quyết (r)-203 (2), nợ P2-203 §8.2): harness NỐI
//   estimator production vào N10/N5b/S2-warmup/R_rel-σ — helper thuần mới
//   sigmaHatBandGatedFromRgba (core): 3 dải y ≈ 0,2/0,5/0,8, mỗi dải 12 dòng,
//   đúng hàm thuần production (meanAbsLumaNeighborDiff + noiseSigmaFromMeanAbsDiff
//   từng dải, rồi gatedNoiseSigmaFromBandSigmas). Verdict dùng gated; σ̂ toàn khung
//   giữ trong numbers (sigma_hat_full_*) để đối chiếu. P2-203: gate không kích
//   hoạt trên N10/N5b (gap ≤ 2,13) nhưng band-mean có thể lệch toàn khung —
//   harness 204 đo lại tươi, không giả định số cũ đứng.
// - N12a-wide ĐÃ ĐO trên headed JSON P1-203 (chrome-2026-11-28T00-59-14-996Z.json,
//   P1-204 publish lại vào round204-p1, md5 khớp bản gốc round203-p1):
//   KẾT HỢP 20/20, band 20/20, WIDE 20/20, mỗi run 10/10; max |errSt| 0,03,
//   max |errStWide| 0,03, max AM 0,22; minus12Fallback=false cả 2 run. CAVEAT
//   (như 202/203): 2 run có pitchCurve/harmonicCurve giống hệt từng số (lặp xác
//   định) nên bằng chứng độc lập thực chất là 10 điểm, không 20 — P1 flip cờ
//   fallback theo quyết (a2)-203 sau xác nhận này.
// - N11a/N11b chạy lại trên dữ liệu P3-204 (benchmarks/reverse204/ +
//   ~/workspace/tmp-round204-p3/ + hidden_files/round204-p3/ tìm 204
//   TRƯỚC, rồi 203, rồi 202, rồi 201, rồi 200, rồi 199 — dữ liệu NHIỆM VỤ đợt này là P3-204,
//   quyết (r)-203). P3-204 chưa publish audio-waveform-204-*.json lúc harness
//   204 chạy → N11a trong harness vẫn fallback waveform-200 (như 203); N11b-longA
//   trên probe-204-normal đo riêng bằng scratch probe204-n11.mjs: decode 4.984 ms
//   ĐẠT (bar 5.000, sát biên 16 ms) nhưng drift CHƯA ĐẠT — 87 mẫu vượt bar, 9 cụm,
//   max 0,811 s, kẹt ở 2 biên keyframe (290,47 + 280,53) dưới tải thường 1,7–2,6.
//   longA-203 ĐẠT SẠCH dưới tải nhẹ (1,06–1,11) KHÔNG khái quát được.
// - N11a LUẬT CỤM GIỮ NGUYÊN theo quyết (a5)-203 (parent GIỮ luật cụm hiện tại):
//   P4-204 đã xác định bản chất longA-202 (xem LIMITS): 1 lần đóng băng vật lý
//   5,41 s (145 mẫu liên tiếp, playhead 290,4333 đứng yên tuyệt đối), bị tách
//   thành 6 cụm bởi drift dao động qua bar trong lúc đóng băng; mỗi ranh giới cụm
//   là 1 lần C3 holdLoopRestart thất bại thật (4→10) tại cùng 1 biên keyframe
//   duy nhất trong khoảng pass (290,619271) — KHÔNG phải 6 lần kẹt ở 6 biên.
//   Verdict CHƯA đứng theo cả hai cách đọc (đóng băng 5,41 s vượt bar).
// - Cap m 1,05 GIỮ NGUYÊN (quyết (a1)-201; kiểm lại lúc chạy).
//   Đường đối chiếu cap 1,12 cũ (m112/α112, tính từ neo P2) vẫn giữ.
// - MỚI: thước R_rel theo σ (nợ (a1)-199): sectionRrelSigma204 đo độc lập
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
// Hồi quy: toàn bộ record đợt 203 chạy lại; headed voice/seek dùng
// JSON 204 khi có, nếu chưa có thì GHI NHẬN, không verdict từ số cũ
// (code voice đã đổi sang PSOLA từ 196; dữ liệu WSOLA 195 hết hiệu lực).
// // Fixture denoise giữ nguyên seed đợt 191 (19100+f) để so trực tiếp được.
//
// Đợt 203: harness TÁCH thành nhiều module (parityHarness203-*.ts) để mỗi file
// dưới trần push 37.768 B — file này (entry) chỉ còn header + main + re-export;
// Đợt 204 giữ nguyên bộ tách (chỉ đổi tên 203→204 + patch σ̂ theo dải + dữ liệu 204).
// cùng code, chỉ chia file, coverage/số đo không đổi (đã chạy lại + diff report).
//
// Chạy (từ gốc repo, xem scripts/parity204-run.mjs):
//   ./node_modules/.bin/esbuild apps/web/src/lib/parityHarness204.ts \
//     --bundle --format=esm --platform=node \
//     --outfile=/tmp/parity204/harness.mjs && node /tmp/parity204/harness.mjs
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
} from "./parityHarness204-core";
import { sectionDenoise, sectionNoise, sectionSharpen, sectionSharpenNoisy } from "./parityHarness204-denoise";
import { sectionPitchArtifactSim, sectionVoicePreview, sectionVoiceRender } from "./parityHarness204-voice";
import { sectionReverseAudio, sectionReverseSmooth, sectionReverseVideo, sectionScrubReverse } from "./parityHarness204-reverse";
import { sectionDeint } from "./parityHarness204-deint";
import { sectionDeintMotion } from "./parityHarness204-deint-motion";
import { sectionHeadedSeek, sectionHeadedVoice } from "./parityHarness204-headed";
import { sectionDriftCeiling204 } from "./parityHarness204-drift";
import { sectionPsola204, sectionPsolaSim204, sectionRrelSigma204 } from "./parityHarness204-psola";

// Re-export helper thuần cho parityHarness204.test.ts (import 1 chỗ như trước).
export {
  compareFrames,
  decodeAudioToPcm,
  goertzelMag,
  isLaggingPeak,
  isStalePeak,
  linearFit,
  motionMultiplierCap112,
  n11aVerdict204,
  sigmaHatBandGatedFromRgba,
  patternFrame,
  psnrOf,
  spectralPeak,
  wrapDrift,
  writeSineWav,
} from "./parityHarness204-core";
export { pitchShifterSim } from "./parityHarness204-voice";
export {
  bobFirstPreview,
  bobFirstPreview196,
  combingRLuma,
  deintBobFieldSim,
  deintBobSim,
  deintHalfResSim,
  tapShiftVerticalSim,
} from "./parityHarness204-deint";
export { n12aGate204, psolaAutocorrPitch, psolaShiftSim } from "./parityHarness204-psola";

function sectionP2Fps204(): void {
  console.log("== N13 fps nguồn media (P2-204) — kiểm file/code + LIMITS P2 ==");
  let limitsCandidates: string[] = [];
  try {
    limitsCandidates = fs.readdirSync(path.join(REPO, "docs"))
      .filter((f) => /^PHASE9_ROUND204_P2_.*\.md$/.test(f))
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
      notes: `P2-204 chưa đóng cờ (chưa có docs/PHASE9_ROUND204_P2_*.md) — chưa kiểm được claim fps:30. media.ts ${fpsInCode ? "CÓ" : "KHÔNG có"} trường fps. Chạy lại harness sau khi P2-204 đóng cờ.`,
    });
    return;
  }
  const fpsLines = limits.split("\n").filter((l) => /fps/i.test(l)).slice(0, 5);
  record({
    id: "N13-fps-source-media",
    name: "fps nguồn media ghi trong MediaItem (P2-198: fps:30)",
    verdict: "GHI NHẬN",
    numbers: { fps_field_in_media_ts: fpsInCode ? 1 : 0, limits_has_fps_claim: fpsLines.length > 0 ? 1 : 0 },
    notes: `P2-204 đã đóng cờ (${limitsFound}); claim fps trong LIMITS P2-204: ${fpsLines.join(" / ").slice(0, 300) || "(không tìm thấy dòng fps)"}. media.ts ${fpsInCode ? "CÓ" : "KHÔNG có"} trường fps. GHI NHẬN vì fps headed là probe riêng của P2 (requestVideoFrameCallback lúc import) — P4 chỉ kiểm file/code + LIMITS, không đo lại độc lập.`,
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
  console.log(`parityHarness204 — FFmpeg ${ffv.stdout.split("\n")[0]} — node ${process.version}`);
  console.log(`TMP=${TMP} OUT=${outDir}`);
  selfTest();
  sectionSharpen();
  sectionDenoise();
  sectionNoise();
  sectionVoiceRender();
  sectionVoicePreview();
  sectionSharpenNoisy();
  sectionDeint();
  sectionDeintMotion();
  sectionRrelSigma204();
  sectionP2Fps204();
  sectionPitchArtifactSim();
  sectionPsolaSim204();
  sectionHeadedVoice(outDir);
  sectionPsola204(outDir);
  sectionReverseVideo();
  await sectionReverseAudio();
  sectionHeadedSeek(outDir);
  sectionScrubReverse();
  sectionReverseSmooth();
  sectionDriftCeiling204();
  const passed = results.filter((r) => r.verdict === "ĐẠT").length;
  const failed = results.filter((r) => r.verdict === "CHƯA ĐẠT");
  const noted = results.filter((r) => r.verdict === "GHI NHẬN").length;
  const total = passed + failed.length;
  console.log(`\n== TỔNG: ${passed}/${total} ĐẠT; CHƯA ĐẠT: ${failed.map((r) => r.id).join(", ") || "không có"}; GHI NHẬN (không verdict): ${noted} ==`);
  fs.writeFileSync(path.join(outDir, "parity204-report.json"), JSON.stringify({ generatedAt: new Date().toISOString(), ffmpeg: ffv.stdout.split("\n")[0], passed, total, noted, results }, null, 2));
  console.log(`JSON: ${path.join(outDir, "parity204-report.json")}`);
  // Dọn TMP của chính lần chạy này (trung gian wav/raw/yuv 50–85 MB) —
  // /tmp là tmpfs 512 MB; 4 lần chạy không dọn đã làm đầy và crash run 3
  // bằng ENOSPC giữa sectionDeint (F-195-P4-4). Báo cáo đã ghi ra outDir.
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch { /* không chặn verdict */ }
  if (failed.length > 0) process.exitCode = 1;
}

// Chỉ chạy main khi file được chạy trực tiếp làm harness (runner
// parity204-run.mjs đặt PARITY204_RUN_MAIN=1), không chạy khi test
// import helper (parityHarness204.test.ts) — esbuild gộp cả hai vào
// 1 bundle nên không phân biệt được bằng import.meta.url/argv[1].
if (process.env.PARITY204_RUN_MAIN === "1") {
  void main();
}
