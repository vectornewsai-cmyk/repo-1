// parityHarness205.ts — Harness ĐỘC LẬP đo parity render-vs-preview, đợt 205 P4.
//
// Đo thật, không mock: preview = code TS thật trong repo chạy qua esbuild
// bundle; render = FFmpeg 8.1.2 thật + filter string lấy từ code render thật.
// Fixture tổng hợp xác định (seed cố định) để mọi số tái lập được.
// N12a GATE THEO QUYẾT (a4)-199 (parent, aggregate 199 §14.2): ở −12,
// gate = CAO ĐỘ AUTOCORR (errSt ≤ 0,1 st) + cao độ wide 10/10. Helper xuất
// ra: psolaAutocorrPitch + n12aGate205 (khóa trong parityHarness205.test.ts).
// Ở −7/+7/+12 thước mag cũ vẫn đứng (magTarget ≥ 10×magOrig). Tỉ số mag ở
// −12 chỉ còn là thông tin. Phần wide 10/10 kiểm bằng tái tính độc lập từ
// JSON headed thô của P1 (round205-p4/scratch/wide-rederive-205.mjs), không
// nằm trong sim lõi này.
// MỚI đợt 205 (so với 204):
// - N2a CÓ CHẨN ĐOÁN (quyết (r)-204 (8)): P4-205 chẩn đoán độc lập bằng sim
//   tái triển khai (khớp harness 204 từng số: worstErr 0,398 / worstAM 0,534):
//   AM rớt là GIỚI HẠN CẤU TRÚC của shifter 2-delay — triệt tiêu chồng lấn tại
//   điểm crossfade 50/50 khi hai bản delay ngược pha; quét W chỉ dời điểm rớt
//   giữa các f0 (W=0,04/0,06 qua N2a nhưng rớt −12@220; W=0,10 qua N2a nhưng rớt
//   330/550 với AM 0,69–0,93; W=0,12 rớt 440/660; KHÔNG W nào qua lưới 24 điểm).
//   Square-crossfade qua lưới 24 điểm trong sim (0 rớt, worstAM 0,114) NHƯNG tạo
//   click ~1,9 (17–66× dốc tự nhiên) nên KHÔNG phải hướng sửa. Sửa chú thích fLfo
//   sai trong voice.ts (n=−12: 6,25 Hz không phải 12,5 Hz; n=−7: 4,16 Hz không
//   phải 6,24 Hz; răng mạnh cách nhau ~2·fLfo). Kết luận: KHÔNG sửa N2a bằng
//   chỉnh tham số; 2-delay nay chỉ là fallback (cờ −12 đã flip false đợt 204),
//   verdict đường chính ở N12a — parent quyết (giữ CHƯA / nới bar fallback /
//   hạ N2a xuống GHI NHẬN) ở §14.2-205.
// - N12a-wide chạy lại trên headed JSON P1-205 khi có; nếu chưa có thì xác nhận
//   lại trên JSON P1-204 (chrome-2026-11-28T00-59-14-996Z.json, md5 đã khớp 203).
// - N11a/N11b chạy lại trên dữ liệu P3-205 (benchmarks/reverse205/ +
//   ~/workspace/tmp-round205-p3/ + hidden_files/round205-p3/ tìm 205
//   TRƯỚC, rồi 204, rồi 203, rồi 202, rồi 201, rồi 200, rồi 199 — dữ liệu NHIỆM VỤ đợt này là P3-205,
//   quyết (r)-204). P3-205 đã publish probe-205-normal lúc harness 205 chạy;
//   N11a trong harness vẫn fallback waveform-200 nếu chưa có audio-waveform-205-*;
//   N11b-longA trên probe-205-normal đo riêng bằng scratch probe205-n11.mjs.
// - N11a LUẬT CỤM GIỮ NGUYÊN theo quyết (a5)-204 (parent GIỮ luật cụm):
//   longA-202 (1 freeze 5,41 s, 6 restart thất bại) + longA-204-normal (9 cụm,
//   kẹt 2 biên keyframe) đều CHƯA — phán lại từ dữ liệu P3-205 theo cùng luật.
// - Cap m 1,05 GIỮ NGUYÊN (quyết (a1)-201; kiểm lại lúc chạy).
//   Đường đối chiếu cap 1,12 cũ (m112/α112, tính từ neo P2) vẫn giữ.
// - MỚI: thước R_rel theo σ (nợ (a1)-199): sectionRrelSigma205 đo độc lập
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
// Hồi quy: toàn bộ record đợt 204 chạy lại; headed voice/seek dùng
// JSON 205 khi có, nếu chưa có thì GHI NHẬN, không verdict từ số cũ
// (code voice đã đổi sang PSOLA từ 196; dữ liệu WSOLA 195 hết hiệu lực).
// // Fixture denoise giữ nguyên seed đợt 191 (19100+f) để so trực tiếp được.
//
// Đợt 203: harness TÁCH thành nhiều module (parityHarness203-*.ts) để mỗi file
// dưới trần push 37.768 B — file này (entry) chỉ còn header + main + re-export;
// Đợt 205 giữ nguyên bộ tách (chỉ đổi tên 204→205 + dữ liệu 205 + chẩn đoán N2a + sửa chú thích fLfo).
// cùng code, chỉ chia file, coverage/số đo không đổi (đã chạy lại + diff report).
//
// Chạy (từ gốc repo, xem scripts/parity205-run.mjs):
//   ./node_modules/.bin/esbuild apps/web/src/lib/parityHarness205.ts \
//     --bundle --format=esm --platform=node \
//     --outfile=/tmp/parity205/harness.mjs && node /tmp/parity205/harness.mjs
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
} from "./parityHarness205-core";
import { sectionDenoise, sectionNoise, sectionSharpen, sectionSharpenNoisy } from "./parityHarness205-denoise";
import { sectionPitchArtifactSim, sectionVoicePreview, sectionVoiceRender } from "./parityHarness205-voice";
import { sectionReverseAudio, sectionReverseSmooth, sectionReverseVideo, sectionScrubReverse } from "./parityHarness205-reverse";
import { sectionDeint } from "./parityHarness205-deint";
import { sectionDeintMotion } from "./parityHarness205-deint-motion";
import { sectionHeadedSeek, sectionHeadedVoice } from "./parityHarness205-headed";
import { sectionDriftCeiling205 } from "./parityHarness205-drift";
import { sectionPsola205, sectionPsolaSim205, sectionRrelSigma205 } from "./parityHarness205-psola";

// Re-export helper thuần cho parityHarness205.test.ts (import 1 chỗ như trước).
export {
  compareFrames,
  decodeAudioToPcm,
  goertzelMag,
  isLaggingPeak,
  isStalePeak,
  linearFit,
  motionMultiplierCap112,
  n11aVerdict205,
  sigmaHatBandGatedFromRgba,
  sigmaHatHeld,
  patternFrame,
  psnrOf,
  spectralPeak,
  wrapDrift,
  writeSineWav,
} from "./parityHarness205-core";
export { pitchShifterSim } from "./parityHarness205-voice";
export {
  bobFirstPreview,
  bobFirstPreview196,
  combingRLuma,
  deintBobFieldSim,
  deintBobSim,
  deintHalfResSim,
  tapShiftVerticalSim,
} from "./parityHarness205-deint";
export { n12aGate205, psolaAutocorrPitch, psolaShiftSim } from "./parityHarness205-psola";

function sectionP2Fps205(): void {
  console.log("== N13 fps nguồn media (P2-205) — kiểm file/code + LIMITS P2 ==");
  let limitsCandidates: string[] = [];
  try {
    limitsCandidates = fs.readdirSync(path.join(REPO, "docs"))
      .filter((f) => /^PHASE9_ROUND205_P2_.*\.md$/.test(f))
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
      notes: `P2-205 chưa đóng cờ (chưa có docs/PHASE9_ROUND205_P2_*.md) — chưa kiểm được claim fps:30. media.ts ${fpsInCode ? "CÓ" : "KHÔNG có"} trường fps. Chạy lại harness sau khi P2-205 đóng cờ. N13 MỞ RỘNG đợt 205: P2-205 ship hold-có-guard (quyết (r)-204 (1)) — nếu đổi hằng số gate/cap sau khi harness chạy, chạy lại harness (N13 vẫn GHI NHẬN).`,
    });
    return;
  }
  const fpsLines = limits.split("\n").filter((l) => /fps/i.test(l)).slice(0, 5);
  record({
    id: "N13-fps-source-media",
    name: "fps nguồn media ghi trong MediaItem (P2-198: fps:30)",
    verdict: "GHI NHẬN",
    numbers: { fps_field_in_media_ts: fpsInCode ? 1 : 0, limits_has_fps_claim: fpsLines.length > 0 ? 1 : 0 },
    notes: `P2-205 đã đóng cờ (${limitsFound}); claim fps trong LIMITS P2-205: ${fpsLines.join(" / ").slice(0, 300) || "(không tìm thấy dòng fps)"}. media.ts ${fpsInCode ? "CÓ" : "KHÔNG có"} trường fps. GHI NHẬN vì fps headed là probe riêng của P2 (requestVideoFrameCallback lúc import) — P4 chỉ kiểm file/code + LIMITS, không đo lại độc lập.`,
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
  console.log(`parityHarness205 — FFmpeg ${ffv.stdout.split("\n")[0]} — node ${process.version}`);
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
  sectionRrelSigma205();
  sectionP2Fps205();
  sectionPitchArtifactSim();
  sectionPsolaSim205();
  sectionHeadedVoice(outDir);
  sectionPsola205(outDir);
  sectionReverseVideo();
  await sectionReverseAudio();
  sectionHeadedSeek(outDir);
  sectionScrubReverse();
  sectionReverseSmooth();
  sectionDriftCeiling205();
  const passed = results.filter((r) => r.verdict === "ĐẠT").length;
  const failed = results.filter((r) => r.verdict === "CHƯA ĐẠT");
  const noted = results.filter((r) => r.verdict === "GHI NHẬN").length;
  const total = passed + failed.length;
  console.log(`\n== TỔNG: ${passed}/${total} ĐẠT; CHƯA ĐẠT: ${failed.map((r) => r.id).join(", ") || "không có"}; GHI NHẬN (không verdict): ${noted} ==`);
  fs.writeFileSync(path.join(outDir, "parity205-report.json"), JSON.stringify({ generatedAt: new Date().toISOString(), ffmpeg: ffv.stdout.split("\n")[0], passed, total, noted, results }, null, 2));
  console.log(`JSON: ${path.join(outDir, "parity205-report.json")}`);
  // Dọn TMP của chính lần chạy này (trung gian wav/raw/yuv 50–85 MB) —
  // /tmp là tmpfs 512 MB; 4 lần chạy không dọn đã làm đầy và crash run 3
  // bằng ENOSPC giữa sectionDeint (F-195-P4-4). Báo cáo đã ghi ra outDir.
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch { /* không chặn verdict */ }
  if (failed.length > 0) process.exitCode = 1;
}

// Chỉ chạy main khi file được chạy trực tiếp làm harness (runner
// parity205-run.mjs đặt PARITY205_RUN_MAIN=1), không chạy khi test
// import helper (parityHarness205.test.ts) — esbuild gộp cả hai vào
// 1 bundle nên không phân biệt được bằng import.meta.url/argv[1].
if (process.env.PARITY205_RUN_MAIN === "1") {
  void main();
}
