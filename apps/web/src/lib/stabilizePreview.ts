/**
 * stabilizePreview.ts — Stabilize preview THẬT (Phase 9 đợt 245 P1).
 *
 * Bối cảnh: từ đợt 60 Q1 tới đợt 244, preview chỉ xấp xỉ stabilize bằng
 * zoom crop gợi ý (zoom 1.0203..1.05 theo smoothing — xem
 * stabilizeZoomOf trong lib/enhancePreview.ts), trong khi render dùng
 * vidstab 2-pass thật (vidstabdetect + vidstabtransform). Parity đợt 244
 * P1 đo thật: bal +6.5, strong +14.8 MAE — preview KHÁC render (nợ đã
 * biết, GAP E3 còn nợ stabilize-1080p + fps-preview).
 *
 * Module này là logic THUẦN (không React/store/DOM) để preview.tsx dùng
 * khi vẽ frame — cùng mẫu với enhancePreview.ts:
 *
 * - Pass 1 (detect, ước lượng): estimateTranslation — block-matching SAD
 *   trên luma downscale 160×90 giữa 2 frame liên tiếp, trả vector dịch
 *   chuyển toàn cục (dx, dy) của camera + độ tin cậy. Chỉ dịch chuyển
 *   (translation): vidstab mặc định cũng ước lượng xoay/zoom nhưng dịch
 *   chuyển chiếm phần lớn rung tay cầm; xoay/zoom chưa làm (ghi rõ ở
 *   LIMITS — preview vẫn là XẤP XỈ, nhưng nay là xấp xỉ CÓ chuyển động
 *   thật thay vì zoom tĩnh).
 * - Pass 2 (transform, làm mượt): StabilizeTrajectory — tích lũy vị trí
 *   thô (tổng các delta từng frame) rồi làm mượt bằng trung bình trượt
 *   cửa sổ W = smoothing frame (mặc định 10, như vidstabtransform
 *   smoothing). Correction = smoothed − raw; preview dịch khung THEO
 *   correction đó (vị trí đã hiệu chỉnh = raw + correction = smoothed)
 *   rồi zoom để che viền (stabilizeZoomForShift — như vidstabtransform
 *   zoom tự động che biên).
 *
 * KHÁC vidstab ở 1 điểm CẤU TRÚC (ghi rõ, không giấu): vidstab là
 * 2-pass offline nên làm mượt bằng trung bình CÓ TÂM (dùng cả frame
 * tương lai); preview phát trực tiếp nên chỉ dùng trung bình TRƯỢT
 * NHÂN QUẢ (chỉ frame quá khứ). Trên rung random-walk (trung bình 0)
 * trung bình nhân quả vẫn triệt rung tần số cao; trên pan dài có chủ
 * đích, correction trễ ~W/2 frame (lag) — đo ở LIMITS §2. Frame đầu
 * clip / sau seek: chưa có lịch sử → correction 0, zoom gợi ý cũ
 * (không đoán bừa).
 *
 * Chi phí: 1 drawImage 160×90 + 1 getImageData + block-matching
 * (đợt 246 P1: quét đầy + cắt sớm SAD + hạt giống (0,0) trước — số
 * phép SAD giảm theo tỉ lệ cắt sớm, đo thật bằng test thời gian §3;
 * kết quả Y HỆT bản đợt 245) mỗi frame CHỈ khi stabilize bật.
 * FPS đo thật ở LIMITS §5 (so on/off).
 *
 * Đợt 246 P1 — 2 thay đổi: (1) BỎ zoom floor gợi ý khi có correction thật
 * (stabilizeAppliedZoom — zoom 1.023 là lệch chủ đạo, đo MAE theo từng
 * mức zoom ở LIMITS §2: zoom 1.01 đã cho MAE 12,5 trên fixture này);
 * (2) estimator nhẹ hơn — quét đầy + cắt sớm SAD và hạt giống (0,0)
 * trước (giữ bán kính ±12px, kết quả Y HỆT bản đợt 245 — KHÔNG dùng
 * tìm kiếm 2 tầng: lưới thô bước 2 BỎ LỠ cực tiểu hẹp trên texture lưới
 * tuần hoàn (dịch đúng 1 chu kỳ lưới 7px), test 246 bắt được: tối ưu
 * 2 tầng trả (0,0) trong khi full-search trả đúng (7,7)).
 *
 * Đợt 247 P1 — SMOOTHING THEO THỜI GIAN (thay cửa sổ W MẪU ĐÃ VẼ):
 * quỹ đạo nhân quả cũ trung bình W=10 mẫu ĐÃ VẼ — trên VM tick thưa
 * (~0,25s/vẽ) cửa sổ đó trải ~2,3s, trong khi vidstabtransform
 * smoothing=10 làm mượt trên 2*10+1=21 frame (~0,70s @30fps, có tâm,
 * optalgo=gauss — xem `ffmpeg -h filter=vidstabtransform`: "number of
 * frames*2 + 1 used for lowpass filtering"). Đợt 246 đo: MAE rung tệ
 * hơn sau khi bỏ zoom floor (stab10 15,00 → 22,43) vì trung bình dài
 * hạn trễ pha so với vidstab. Bản này: correctionTime(windowSeconds)
 * = trung bình quỹ đạo THÔ NỘI SUY TUYẾN TÍNH về lưới thời gian liên
 * tục trên [t−W, t] (tích phân chính xác từng đoạn — không phải trung
 * bình 1–2 mẫu thưa trong cửa sổ), W = smoothing/fps (smoothing 10
 * @30fps → 0,333s). Probe đợt 247 đo MAE ở W = 0,2 / 0,33 / 0,5 /
 * 0,7s để chọn ánh xạ cuối (0,7s = span thật của vidstab-10); parent
 * quyết FINAL ở §14.2-247. correction() cũ (theo số mẫu) GIỮ NGUYÊN
 * cho hồi quy, preview không dùng nữa.
 *
 * Đợt 247 P1 — FIX-ZOOM (phát hiện qua chẩn đoán sau probe run 1):
 * cửa sổ thời gian MỘT MÌNH không đủ — MAE rung run 1 vẫn 20–24 ở mọi
 * W. Chẩn đoán (xem LIMITS §8): render vidstab có zoom hiệu dụng ~1,04
 * (MAE render-vs-source 17,67 → 6,71 khi scale source 1,04 — optzoom=1
 * tính 1 zoom tĩnh cho TOÀN CLIP theo max |transform|), trong khi
 * preview chỉ zoom theo-frame (1,008–1,018). Lệch tỉ lệ ~2–3% trên
 * texture lưới sắc = ~10 MAE. Bản này: zoom = max(zoom theo-frame,
 * zoom theo max |correction| TỚI NAY) — xấp xỉ nhân quả zoom tối ưu
 * toàn-clip của vidstab (StabilizeTrajectory.maxCorrection, cập nhật
 * trong correctionTime()); clip tĩnh → max ≈ 0 → zoom 1 (không phá
 * MAE tĩnh 2,29).
 *
 * Đợt 248 P1 — PROFILE TÁCH TRACKING (nợ (d)-247): FPS preview stab10
 * 0,77×, chưa biết bao nhiêu là tracking (ước lượng chuyển động) và bao
 * nhiêu là transform/canvas. Bản này thêm StabilizeProfile (bộ đếm
 * thuần, xem cuối file): preview.tsx cộng thời gian thật của
 * estimateStabilizeCorrection vào đó, phơi qua window — harness đối
 * chiếu với __vcutRenderFrameMs để tách 2 thành phần. KHÔNG đổi logic
 * stabilize (fix-zoom, W=0,70s chuẩn, warmup ≥300 giữ nguyên).
 *
 * Đợt 250 P1 — 3 thay đổi: (1) NHÃN FRAME THEO KHUNG THẬT SỰ ĐƯỢC VẼ
 * (sửa gốc rễ đợt 249 §6a: nhãn tick floor(currentTime) đọc đầu tick lệch
 * ngẫu nhiên ±1 frame so với khung drawImage thật sự lấy mẫu — estimator
 * live sai ~2× offline, drift 5–35px720): nhãn ưu tiên metadata rVFC
 * (mediaTime của frame trình chiếu gần nhất — xem stabilizePickDrawLabel
 * + pump nhãn trong preview.tsx), fallback đọc currentTime SÁT TRƯỚC
 * drawImage của estimator (chỉ khi drawSrc chính là video element),
 * cuối cùng mới nhãn tick cũ; log ghi cả 3 nhãn để exp-traj250 đối
 * chiếu offline nhãn nào đúng. (2) FPS: ring buffer delay push theo
 * kích thước THẬT của nguồn (video → copy 1:1 native thay vì upscale
 * lên letterbox trước — offscreen enhance đã scale về dw×dh; xem
 * stabilizeRingSlotSize) + tách profile capture/search/ring/offscreen
 * để biết chính xác ms nằm ở đâu (thí nghiệm offline đợt này BÁC
 * downscale nearest: mean|err| 3,1–4,1px vs 0,34–0,37px bilinear —
 * KHÔNG tắt smoothing ở drawImage estimator). (3) Scratch canvas chỉ
 * resize khi khổ đổi (tránh clear/realloc mỗi tick — xem preview.tsx).
 *
 * ĐÍNH CHÍNH TRONG ĐỢT (phát hiện qua probe headed 245 P1, 19:06Z):
 * vòng preview trên VM này KHÔNG vẽ mọi frame — tick thưa (~0.3–0.8s)
 * nên playhead nhảy ~19–24 frame/tick, frameIdx KHÔNG kề nhau. Bản đầu
 * (push chỉ nhận frameIdx === last+1) seed lại mỗi tick → quỹ đạo mãi
 * 1 mẫu, shift luôn 0. Từ bản này, push() nhận MỌI frameIdx > last
 * (vị trí thô là vị trí, không phụ thuộc frame kề — delta ước lượng
 * giữa 2 frame ĐÃ VẼ, dù cách nhau nhiều frame), và correction lấy
 * trung bình W MẪU ĐÃ VẼ gần nhất (không phải W frame liên tiếp).
 * Khoảng cách > 60 frame (~2s @30fps) thì coi như seek → caller reset.
 */
import { STABILIZE_DEFAULTS } from "@repo-1/video-spec";

/** Khổ ước lượng chuyển động (downscale từ khung nguồn). Đợt 249 P1:
 * 160×90 → 128×72 (giảm 36% pixel — tracking rẻ hơn; thí nghiệm offline
 * trên frame thật shaky720 cho độ chính xác Y HỆT 160×90 ở gap 1/7/20/24:
 * mean |err| 0,33–0,40px vs 0,29–0,40px, max ≤0,64px — xem LIMITS §3). */
export const STABILIZE_ESTIMATE_W = 128;
export const STABILIZE_ESTIMATE_H = 72;
/** Bán kính tìm kiếm block-matching ở khổ ước lượng (px). GIỮ ±12 (đợt 249
 * P1): delta lý thuyết tối đa giữa 2 frame ĐÃ VẼ trên fixture rung là
 * 10px @160-scale (80px @720p, walk kẹp ±40) — vượt ±8, trong khi ±12
 * vẫn phủ; thí nghiệm cho ±8 chính xác như ±12 trên fixture nhưng
 * không đủ biên an toàn cho footage khác. */
export const STABILIZE_MAX_SHIFT_PX = 12;
/** Độ trễ preview stabilize (đợt 249 P1 — parent CHẤP NHẬN ở (k)-248):
 * khung hiển thị trễ 7 frame (233 ms @30fps) so với playhead để
 * correction nhân quả (trễ ~7f so với có tâm, đo đợt 248) khớp đúng
 * khung đang hiển thị. */
export const STABILIZE_PREVIEW_DELAY_FRAMES = 7;
export const STABILIZE_PREVIEW_DELAY_SECONDS = STABILIZE_PREVIEW_DELAY_FRAMES / 30;
/** Số khung tối đa trong ring buffer delay (preview.tsx): 10 khung ×
 * ~1449×815 letterbox ≈ 47 MB — đủ trễ 7 frame cả khi tick dày (60
 * tick/s → 7 tick) lẫn thưa (VM ~4 tick/s → 1 tick). */
export const STABILIZE_DELAY_RING_MAX = 10;
/** Kích thước block SAD (px) ở khổ ước lượng. */
export const STABILIZE_BLOCK_W = 20;
export const STABILIZE_BLOCK_H = 18;
/**
 * Đợt 252 P1 — THÍ NGHIỆM BLUR-OVERLAY (nhiệm vụ (m)-251): khi true, đường
 * gộp vẫn vẽ base trực tiếp lên ctx chính, nhưng overlay blur denoise vẽ
 * qua offscreen (enhanceCanvas — xem enhanceBlurOverlaySource trong
 * preview.tsx) thay vì trực tiếp trên ctx hiển thị. Nghi vấn 251: blur
 * trên ctx hiển thị ép flush/sync mỗi tick, làm bal/off tụt 0,53–0,57×
 * (250) → 0,44× (251). Run 1 = false (đường gộp 251); run 2 = true
 * (biến thể). KẾT QUẢ (xem LIMITS §7): giả thuyết KHÔNG được xác nhận —
 * bal/off run 2 = 0,42× vs run 1 = 0,32× nhưng vẫn trong dải 251 (0,40–
 * 0,47×) và nhiễu theo tải (nặng 0,32 < vừa 0,42 ≈ nhẹ 0,40–0,47); biến
 * thể còn ĐẮT hơn ở bucket draw bal (36,82 vs 24,2 ms/lần — upload
 * canvas willReadFrequently lên GPU mỗi tick) và làm lệch số §8 denoise
 * (noisy720/d05 5,0192 → 5,3037). QUYẾT: GIỮ false (đường gộp 251) —
 * parent quyết FINAL ở §14.2-252.
 */
export const STABILIZE_FOLD_BLUR_OFFSCREEN = false;
/**
 * Đợt 253 P1 — ÉP NGUỒN NHÃN (nhiệm vụ (1), A/B validity rVFC vs tick):
 * null = tự động (ưu tiên rVFC > ct-fresh > tick — hành vi 250);
 * "tick" = ép nhãn tick (bỏ qua cả rVFC lẫn ct-fresh); "rvfc" = ép rVFC
 * khi có, rơi về tick khi chưa có callback (không dùng ct-fresh — mode
 * rVFC thuần). Đổi bằng sửa source + reload (probe chạy vite dev) —
 * KHÔNG phải runtime toggle. Mặc định null. Run A = null, run B = "tick".
 */
export type StabilizeLabelForce = "rvfc" | "tick" | null;
export const STABILIZE_LABEL_FORCE: StabilizeLabelForce = null;
/**
 * Đợt 253 P1 — BLUR NỬA ĐỘ PHÂN GIẢI (nhiệm vụ (6), bal/off 252 = 0,39×):
 * khi true, lớp blur denoise trên đường gộp (folded branch, preview.tsx)
 * vẽ qua canvas trung gian nửa độ phân giải (dw/2 × dh/2, bán kính blur
 * = blurPx/2 — blur là tần số thấp nên nửa res + upscale bilinear ≈
 * blur full-res) rồi upscale lên ctx chính, thay vì filter blur trực
 * tiếp trên ctx hiển thị full-res. Kỳ vọng cắt ~3/4 chi phí filter blur
 * (bucket draw bal 24,2 ms/lần ở 252). Khi false: hành vi 251/252.
 * CHỈ áp cho đường gộp; enhancePreviewSource (đường offscreen cũ) giữ
 * nguyên. Run C = true (đối chiếu run A = false).
 */
export const STABILIZE_BLUR_HALF_RES = true;
/**
 * Đợt 254 P1 — BƯỚC ƯỚC LƯỢNG (FPS, pooled 253 = 0,86× < 1,00×): chỉ
 * ước lượng thật mỗi STRIDE frame đã vẽ (mặc định 2 — tức bỏ 1 tick,
 * dùng lại correction của frame trước cho tick bỏ qua; caller
 * preview.tsx trả bản sao result với labeledFrameIdx cập nhật +
 * estimateSkipped=true, và BỎ push ring ở tick bỏ qua). An toàn vì
 * correction là trung bình trượt 0,70 s (vidstab smoothing=10): lấy mẫu
 * quỹ đạo mỗi 2 frame vẫn đủ dày; StabilizeTrajectory.push đã nhận
 * delta giữa 2 frame ĐÃ VẼ bất kỳ (gap > 1 là bình thường trên VM tick
 * thưa — xem docstring push). Đổi bằng sửa source + rebuild (probe chạy
 * vite dev). Run A = 1 (đối chứng tắt stride), run B/C = 2.
 */
export const STABILIZE_ESTIMATE_STRIDE = 2; // Đợt 256: dùng lại ở hot path khi STABILIZE_ESTIMATE_MODE="frame" (A/B); MODE="time" dùng time-window (xem STABILIZE_ESTIMATE_MIN_INTERVAL_MS); giữ const + helper stabilizeShouldSkipEstimate để test 254 không đổi.

/**
 * Quyết định thuần: có bỏ qua ước lượng thật ở frame này không.
 * Chỉ bỏ khi: stride > 1, đã có frame ước lượng trước, quỹ đạo đã vững
 * (>= 3 mẫu — seed + 2 push), và frame mới chỉ cách frame ước lượng
 * gần nhất 1..stride-1 frame (gap <= 0 là vẽ lại/seek lùi — không bỏ).
 */
export function stabilizeShouldSkipEstimate(
  lastEstimateFrameIdx: number,
  effFrameIdx: number,
  framesTracked: number,
  stride: number = STABILIZE_ESTIMATE_STRIDE,
): boolean {
  if (typeof stride !== "number" || !Number.isFinite(stride) || stride <= 1) return false;
  if (typeof lastEstimateFrameIdx !== "number" || lastEstimateFrameIdx < 0) return false;
  if (typeof framesTracked !== "number" || framesTracked < 3) return false;
  const gap = effFrameIdx - lastEstimateFrameIdx;
  return gap > 0 && gap < stride;
}
/**
 * Đợt 255 P1 — BƯỚC ƯỚC LƯỢNG THEO THỜI GIAN (FPS pooled 254 = 0,77×;
 * stride-2 theo gap-frame ở 254 hết tiết kiệm đúng lúc paints chậm:
 * bal 14,82 paints/s → gap giữa các frame đã vẽ thường ≥ 2 nên không đủ
 * điều kiện bỏ — skippedDelta bal run C chỉ = 5 so với stab10 = 50).
 * Quy tắc mới: ước lượng thật tối đa 1 lần / MIN_INTERVAL_MS (≈33 ms =
 * 1 frame video @30fps). Khi tick tới dồn (< 33 ms sau lần ước lượng
 * trước) thì dùng lại correction cũ (như stride-2: labeledFrameIdx cập
 * nhật + estimateSkipped=true, BỎ push ring). Khi tick thưa (≥ 33 ms)
 * thì ước lượng thật — quỹ đạo không bao giờ thưa hơn 1 mẫu / 33 ms
 * tường, bất kể paints nhanh hay chậm. Đổi bằng sửa source + rebuild.
 */
export const STABILIZE_ESTIMATE_MIN_INTERVAL_MS = 33;
/** Trần gap frame cho tick bỏ qua (chống seek nhảy xa: gap > 2 frame thì
 * ước lượng thật dù còn trong cửa 33 ms — correction cũ sai khung). */
export const STABILIZE_ESTIMATE_MAX_SKIP_GAP_FRAMES = 2;

/**
 * Quyết định thuần (thời gian): có bỏ qua ước lượng thật ở tick này không.
 * Chỉ bỏ khi: minIntervalMs > 0 (0 = tắt stride), đã có lần ước lượng
 * trước (lastEstimateMs != null), quỹ đạo đã vững (>= 3 mẫu), và tick
 * tới trong cửa [0, minIntervalMs) sau lần ước lượng trước (dt < 0 là
 * đồng hồ lùi — không bỏ, ước lượng thật cho an toàn).
 */
export function stabilizeShouldSkipEstimateByTime(
  lastEstimateMs: number | null,
  nowMs: number,
  framesTracked: number,
  minIntervalMs: number = STABILIZE_ESTIMATE_MIN_INTERVAL_MS,
): boolean {
  if (typeof minIntervalMs !== "number" || !Number.isFinite(minIntervalMs) || minIntervalMs <= 0) return false;
  if (lastEstimateMs === null || typeof lastEstimateMs !== "number" || !Number.isFinite(lastEstimateMs)) return false;
  if (typeof nowMs !== "number" || !Number.isFinite(nowMs)) return false;
  if (typeof framesTracked !== "number" || framesTracked < 3) return false;
  const dt = nowMs - lastEstimateMs;
  return dt >= 0 && dt < minIntervalMs;
}

/**
 * Quyết định thuần (gộp — dùng ở hot path preview.tsx): bỏ qua ước lượng
 * thật khi CẢ hai điều kiện đúng: (a) trong cửa thời gian (xem
 * stabilizeShouldSkipEstimateByTime), (b) frame mới chỉ cách frame ước
 * lượng gần nhất 1..maxFrameGap frame (gap <= 0 là vẽ lại/seek lùi —
 * không bỏ; gap > maxFrameGap là nhảy xa — ước lượng thật).
 */
export function stabilizeShouldSkipEstimateTimeWindow(
  lastEstimateMs: number | null,
  nowMs: number,
  framesTracked: number,
  lastEstimateFrameIdx: number,
  effFrameIdx: number,
  minIntervalMs: number = STABILIZE_ESTIMATE_MIN_INTERVAL_MS,
  maxFrameGap: number = STABILIZE_ESTIMATE_MAX_SKIP_GAP_FRAMES,
): boolean {
  if (typeof lastEstimateFrameIdx !== "number" || lastEstimateFrameIdx < 0) return false;
  if (typeof effFrameIdx !== "number" || !Number.isFinite(effFrameIdx)) return false;
  if (typeof maxFrameGap !== "number" || !Number.isFinite(maxFrameGap) || maxFrameGap < 1) return false;
  const gap = effFrameIdx - lastEstimateFrameIdx;
  if (gap <= 0 || gap > maxFrameGap) return false;
  return stabilizeShouldSkipEstimateByTime(lastEstimateMs, nowMs, framesTracked, minIntervalMs);
}
/**
 * Đợt 256 P1 — CHẾ ĐỘ A/B (quyết (b)-255 của parent): "time" | "frame" | "off".
 * - "time": bỏ qua theo cửa thời gian 33 ms + trần gap 2 frame (mặc định 255).
 * - "frame": bỏ qua theo gap-frame stride-2 (cơ chế 254).
 * - "off": không bỏ qua — ước lượng thật mọi frame (đối chứng).
 * Đổi bằng sửa source + rebuild (probe chạy vite dev). A/B đợt 256:
 * run A = time, run B = frame, run C = off — CÙNG blur-half.
 */
export type StabilizeEstimateMode = "time" | "frame" | "off";
export const STABILIZE_ESTIMATE_MODE: StabilizeEstimateMode = "frame";

/**
 * Quyết định thuần (chọn nhánh theo chế độ — dùng ở hot path preview.tsx):
 * "off" không bao giờ bỏ; "frame" chỉ xét gap-frame (bỏ qua đồng hồ tường);
 * mọi giá trị khác ("time" + lạ) dùng cửa thời gian + trần gap.
 */
export function stabilizeShouldSkipEstimateByMode(
  mode: StabilizeEstimateMode,
  lastEstimateMs: number | null,
  nowMs: number,
  framesTracked: number,
  lastEstimateFrameIdx: number,
  effFrameIdx: number,
  minIntervalMs: number = STABILIZE_ESTIMATE_MIN_INTERVAL_MS,
  maxFrameGap: number = STABILIZE_ESTIMATE_MAX_SKIP_GAP_FRAMES,
  stride: number = STABILIZE_ESTIMATE_STRIDE,
): boolean {
  if (mode === "off") return false;
  if (mode === "frame") return stabilizeShouldSkipEstimate(lastEstimateFrameIdx, effFrameIdx, framesTracked, stride);
  return stabilizeShouldSkipEstimateTimeWindow(lastEstimateMs, nowMs, framesTracked, lastEstimateFrameIdx, effFrameIdx, minIntervalMs, maxFrameGap);
}
/**
 * Đợt 259 P1 — DUNG SAI BƯỚC LÙI NHÃN FRAME (sửa gốc tracked=1, bằng
 * chứng trajDiag đợt 258 §3.1): sau khi pause, nhãn frame hiệu dụng
 * (rVFC/ct-fresh) giật lùi ±1–2 frame giữa các tick và BẤT KỲ bước lùi
 * nào cũng xóa toàn bộ quỹ đạo (reseed về 1 mẫu — shaky1080/bal run B
 * đợt 258 cả 3 attempt đều dính → INVALID). Quy tắc mới: bước lùi
 * 0..maxBackstep frame = jitter sau pause — GIỮ quỹ đạo (không reseed);
 * chỉ reseed khi chưa có luma trước, lùi sâu hơn maxBackstep (seek lùi
 * thật), hoặc tiến xa hơn maxForwardGap (~2 s @30fps — coi như seek,
 * dịch giữa 2 frame xa nhau vô nghĩa). Đổi bằng sửa source + rebuild.
 * Caller (preview.tsx): tick giật lùi dùng lại correction cũ như tick
 * bỏ qua (estimateSkipped=true), không push, không đổi watermark.
 * Đợt 260 P1 — NỚI DUNG SAI 2 → 4 frame (sửa gốc bước lùi −3, bằng chứng
 * diag-260): ở cuối mỗi lượt phát, nhãn rVFC chạy trước currentTime đúng
 * +3 frame (stab10/15-t2: tick/ct=64, rvfc=67) tới +4 frame (static:
 * tick/ct=65, rvfc=69); khi tick sau pause đổi nguồn nhãn rVFC → ct-fresh
 * (quan sát trực tiếp static p6→p7: rvfc=null, ct-fresh=116 sau rvfc=117)
 * nhãn hiệu dụng lùi đúng bằng độ lệch đó (64←67, 60←63 ở 259 — 13 bản
 * ghi, 7 sự kiện) → reseed sai, tracked=1, attempt retry. Độ lệch nhãn
 * tối đa đo được là 4 frame nên dung sai 4 bao đúng nhiễu nhãn, không bao
 * seek lùi thật (≥5 frame mới reseed — xem test 260). Không đổi toán học
 * correction/smoothing/zoom; nhánh giữ jitter-hold (preview.tsx) và quyết
 * định reseed (helper dưới) cùng dùng hằng này.
 */
export const STABILIZE_RESEED_MAX_BACKSTEP_FRAMES = 4;

/**
 * Quyết định thuần: có seed lại quỹ đạo ở frame này không.
 * - Chưa có luma trước (frame đầu / đổi clip) → reseed.
 * - Bước lùi 0..maxBackstep frame → KHÔNG reseed (jitter sau pause).
 * - Lùi sâu hơn maxBackstep → reseed (seek lùi thật).
 * - Tiến > maxForwardGap frame → reseed (seek xa).
 * - Còn lại (tiến 1..maxForwardGap) → không reseed, ước lượng thật.
 */
export function stabilizeShouldReseed(
  hasPrevLuma: boolean,
  prevFrameIdx: number,
  effFrameIdx: number,
  maxForwardGap: number = 60,
  maxBackstep: number = STABILIZE_RESEED_MAX_BACKSTEP_FRAMES,
): boolean {
  if (!hasPrevLuma) return true;
  if (typeof prevFrameIdx !== "number" || !Number.isFinite(prevFrameIdx) || prevFrameIdx < 0) return true;
  if (typeof effFrameIdx !== "number" || !Number.isFinite(effFrameIdx)) return true;
  if (typeof maxForwardGap !== "number" || !Number.isFinite(maxForwardGap) || maxForwardGap < 1) return true;
  if (typeof maxBackstep !== "number" || !Number.isFinite(maxBackstep) || maxBackstep < 0) return true;
  const backStep = prevFrameIdx - effFrameIdx;
  if (backStep >= 0 && backStep <= maxBackstep) return false;
  if (backStep > maxBackstep) return true;
  return effFrameIdx - prevFrameIdx > maxForwardGap;
}
/**
 * Hình học nửa độ phân giải cho lớp blur (đợt 253 P1): cùng hình học
 * zoom/shift như enhanceBlurOverlaySource (đợt 252): dx = −zx + shift,
 * kích thước dw·zoom — chia 2 vì canvas đích là letterbox nửa res
 * (dw/2 × dh/2). Thuần (không DOM) để unit test khóa.
 */
export function stabilizeBlurHalfGeometry(
  dw: number,
  dh: number,
  zoom: number,
  shiftX: number,
  shiftY: number,
): { x: number; y: number; w: number; h: number } {
  const z = typeof zoom === "number" && Number.isFinite(zoom) && zoom > 0 ? zoom : 1;
  const sx = Number.isFinite(shiftX) ? shiftX : 0;
  const sy = Number.isFinite(shiftY) ? shiftY : 0;
  const zx = (dw * (z - 1)) / 2;
  const zy = (dh * (z - 1)) / 2;
  return { x: (-zx + sx) / 2, y: (-zy + sy) / 2, w: (dw * z) / 2, h: (dh * z) / 2 };
}
/** Zoom tối đa để che viền khi dịch khung (vidstabtransform zoom tự
 * động cũng có trần thực tế; quá 1.15 thì crop quá sâu — ghi cờ clamped). */
export const STABILIZE_ZOOM_MAX = 1.15;
/** Trần cửa sổ làm mượt (frame). */
export const STABILIZE_SMOOTHING_WINDOW_MAX = 60;

/** Luma BT.709 từ buffer RGBA w×h. */
export function luma709FromRgba(
  data: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
): Float64Array {
  const out = new Float64Array(width * height);
  for (let i = 0; i < width * height; i++) {
    out[i] = 0.2126 * data[i * 4] + 0.7152 * data[i * 4 + 1] + 0.0722 * data[i * 4 + 2];
  }
  return out;
}

/**
 * Luma BT.709 từ buffer RGBA w×h, trả Uint8Array (đợt 252 P1 — tracking):
 * cùng hệ số BT.709 nhưng tính bằng số nguyên (54/183/19 trên 256 ≈
 * 0,2109/0,7148/0,0742 — sai số ≤ 1 mức so với bản float, xem test 252)
 * để block-matching SAD chạy trên số nguyên + bộ nhớ 8× nhỏ hơn
 * (9 KB thay vì 74 KB ở 128×72 — thân thiện cache). Trắng → 255, đen → 0,
 * xám 128 → 128 (làm tròn +128 trước khi >> 8). Preview dùng bản này cho
 * estimator; luma709FromRgba (Float64) GIỮ NGUYÊN cho hồi quy + test cũ.
 */
export function luma709FromRgbaU8(
  data: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
): Uint8Array {
  const out = new Uint8Array(width * height);
  for (let i = 0; i < width * height; i++) {
    out[i] = (54 * data[i * 4] + 183 * data[i * 4 + 1] + 19 * data[i * 4 + 2] + 128) >> 8;
  }
  return out;
}

export interface TranslationEstimate {
  /** Dịch chuyển toàn cục frame này so với frame trước (px, khổ ước lượng). */
  dx: number;
  dy: number;
  /** Tỉ lệ block đồng thuận với vector trung vị (0..1). */
  confidence: number;
  /** Số block đã dùng. */
  blocksUsed: number;
  /** SAD trung bình của block tốt nhất (luma/px — càng thấp càng khớp). */
  meanBestSad: number;
}

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const s = [...values].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 === 1 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/**
 * SAD 1 block với cắt sớm (đợt 246 P1): SAD là tổng các số hạng không
 * âm nên tổng riêng phần sau mỗi hàng mà đã ≥ bestSad thì tổng đầy đủ
 * cũng ≥ bestSad — ứng viên đó không thể thắng (luật thay thế là
 * `sad < bestSad` nghiêm ngặt, hòa không thay), cắt luôn không tính
 * tiếp. Kết quả argmin Y HỆT quét đầy không cắt sớm; chỉ giảm số phép
 * cộng (test 246 khóa bằng bản tham chiếu full-search).
 */
function blockSad(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  bx: number,
  by: number,
  dx: number,
  dy: number,
  bestSad: number,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): number {
  let sad = 0;
  for (let y = 0; y < blockH; y++) {
    const prow = (by + y) * width + bx;
    const crow = (by + y + dy) * width + (bx + dx);
    for (let x = 0; x < blockW; x++) {
      // Đợt 288 P1 — ARM AC: metric SSD Σd²/16 thay SAD Σ|d| khi cờ
      // SSD_AC bật (xem cờ ở dưới); tắt = SAD như cũ. Số hạng không
      // âm nên cắt sớm vẫn giữ nguyên argmin của metric đang dùng.
      const d = curr[crow + x] - prev[prow + x];
      sad += STABILIZE_SSD_AC ? (d * d) / 16 : Math.abs(d);
    }
    if (sad >= bestSad) return sad;
  }
  return sad;
}

/**
 * Ước lượng dịch chuyển toàn cục giữa 2 luma kề nhau bằng block-matching
 * SAD: lưới block 20×18 (cách biên maxShift để block + shift luôn trong
 * khung), mỗi block tìm (dx,dy) ∈ [−maxShift, maxShift]² cho SAD nhỏ
 * nhất, rồi lấy TRUNG VỊ các vector block (chống nhiễu do vật chuyển
 * động cục bộ / nhiễu pixel). Trả null khi đầu vào không hợp lệ hoặc
 * không có block nào (khung quá nhỏ).
 * Đợt 246 P1 — quét đầy + cắt sớm SAD (thay quét đầy không cắt sớm):
 * mỗi block vẫn xét đủ 625 ứng viên (dx,dy) ∈ [−maxShift, maxShift]²
 * nhưng SAD mỗi ứng viên cắt sớm khi tổng riêng phần đã ≥ bestSad
 * (xem blockSad — cắt sớm giữ Y HỆT argmin vì SAD là tổng số hạng
 * không âm), và ứng viên (0,0) xét TRƯỚC để đặt bestSad sớm (chuyển
 * động giữa 2 frame ĐÃ VẼ thường nhỏ nên SAD(0,0) đã thấp — các ứng
 * viên sau cắt sớm hiệu quả hơn). Giữ bán kính ±12: vòng preview trên
 * VM nhảy ~19–24 frame/tick nên delta giữa 2 frame ĐÃ VẼ có thể tới
 * ~5px ở khổ ước lượng (fixture random-walk kẹp ±40px @720p); thu
 * bán kính sẽ bão hòa ước lượng ở biên. KHÔNG dùng tìm kiếm 2 tầng
 * (lưới thô bước 2 bỏ lỡ cực tiểu hẹp trên texture lưới tuần hoàn —
 * test 246 bắt được, xem LIMITS §4).
 *
 * Đợt 252 P1 — TỐI ƯU TRACKING (đòn bẩy FPS, nợ §11-251): (1) lưới block
 * bàn cờ — chỉ xét block (hàng+cột) chẵn, 10 → 5 block ở 128×72
 * (trung vị trên 5 block vẫn vững — chịu được 2 block lệch; bench offline
 * trên 111 cặp frame thật shaky720: đồng nhất dx/dy 98,2%, trong 1px
 * 100%, 0 lần lật ngưỡng confidence 0,5); (2) kiểm texture lấy mẫu thưa
 * là cổng thô, lấy mẫu thưa đủ chính xác; bench: đồng nhất 100% với bản
 * đầy đủ); (3) chấp nhận luma Uint8Array (số nguyên) lẫn Float64Array —
 * preview dùng Uint8 (luma709FromRgbaU8), test cũ Float64 vẫn chạy.
 * Bench xen kẽ (Node, cùng 111 cặp): 19,81 → 12,36 ms/call (−38%; cặp
 * gap 7 — gần nhất với tick live ~7 frame — 24,52 → 8,97 ms, −63%).
 * Biến thể chặn dưới tổng khối (ảnh tích phân) đã thử và BỎ: chỉ bỏ 25,5%
 * ứng viên, nhanh hơn V2 có ~7% tương đối — không đáng thêm code.
 * KHÔNG dùng tìm kiếm 2 tầng / thu nhỏ khổ ước lượng (xem LIMITS §2).
 */
function estimateTranslationOnce(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  // Đợt 269 P1 — ARM K: blockW/blockH theo khổ ước lượng (mặc định =
  // 20×18 ở 128×72; K full-res 1280×720 dùng 200×180 để cùng ý nghĩa
  // vật lý — block phủ cùng tỉ lệ khung hình). Mặc định giữ hành vi cũ.
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): TranslationEstimate | null {
  if (
    !prev ||
    !curr ||
    prev.length !== width * height ||
    curr.length !== width * height ||
    width < 2 * maxShift + blockW ||
    height < 2 * maxShift + blockH
  ) {
    return null;
  }
  const dxs: number[] = [];
  const dys: number[] = [];
  let sadSum = 0;
  let blocks = 0;
  // Đợt 252 P1 — lưới block bàn cờ: chỉ block (hàng+cột) chẵn (5/10 block
  // ở 128×72). Trung vị trên 5 block vẫn chống nhiễu cục bộ (chịu 2 block
  // lệch); bench offline 111 cặp frame thật: dx/dy đồng nhất 98,2%,
  // trong 1px 100%, 0 lần lật ngưỡng confidence 0,5.
  let blockRow = 0;
  for (let by = maxShift; by + blockH <= height - maxShift; by += blockH, blockRow++) {
    let blockCol = 0;
    for (let bx = maxShift; bx + blockW <= width - maxShift; bx += blockW, blockCol++) {
      if ((blockRow + blockCol) % 2 === 1) continue;
      let bestSad = Infinity;
      let bestDx = 0;
      let bestDy = 0;
      // Hạt giống (0,0) trước: chuyển động giữa 2 frame ĐÃ VẼ thường
      // nhỏ nên SAD(0,0) đã thấp — đặt bestSad sớm để cắt sớm SAD hiệu
      // quả hơn cho 624 ứng viên còn lại (chỉ đổi thứ tự xét, không
      // thêm ứng viên: (0,0) được bỏ qua trong vòng quét đầy dưới).
      bestSad = blockSad(prev, curr, width, bx, by, 0, 0, bestSad, blockW, blockH);
      bestDx = 0;
      bestDy = 0;
      for (let dy = -maxShift; dy <= maxShift; dy++) {
        for (let dx = -maxShift; dx <= maxShift; dx++) {
          if (dx === 0 && dy === 0) continue;
          const sad = blockSad(prev, curr, width, bx, by, dx, dy, bestSad, blockW, blockH);
          if (sad < bestSad) {
            bestSad = sad;
            bestDx = dx;
            bestDy = dy;
          }
        }
      }
      // Đợt 274 P1 — ARM P: tinh chỉnh sub-pixel parabolic (chỉ khi cờ
      // SUBPX_P bật; cờ tắt: dx/dy nguyên như cũ). SAD tại ±1 tính đầy
      // đủ (Infinity = không cắt sớm) để có giá trị thật cho parabola;
      // chỉ tinh chỉnh trục khi |best| < maxShift (SAD tại ±1 còn trong
      // khung — tránh đọc ngoài biên); mẫu số <= 0 → giữ nguyên.
      let fdx = bestDx;
      let fdy = bestDy;
      if (STABILIZE_SUBPX_P || STABILIZE_SUBPXQ_AA) {
        if (bestDx > -maxShift && bestDx < maxShift) {
          const sxm = blockSad(prev, curr, width, bx, by, bestDx - 1, bestDy, Infinity, blockW, blockH);
          const sxp = blockSad(prev, curr, width, bx, by, bestDx + 1, bestDy, Infinity, blockW, blockH);
          fdx = bestDx + stabilizeSubpxParabolicOffset(sxm, bestSad, sxp);
        }
        if (bestDy > -maxShift && bestDy < maxShift) {
          const sym = blockSad(prev, curr, width, bx, by, bestDx, bestDy - 1, Infinity, blockW, blockH);
          const syp = blockSad(prev, curr, width, bx, by, bestDx, bestDy + 1, Infinity, blockW, blockH);
          fdy = bestDy + stabilizeSubpxParabolicOffset(sym, bestSad, syp);
        }
      }
      dxs.push(fdx);
      dys.push(fdy);
      sadSum += bestSad / (blockW * blockH);
      blocks++;
    }
  }
  if (blocks === 0) return null;
  const mdx = median(dxs);
  const mdy = median(dys);
  let agree = 0;
  for (let i = 0; i < blocks; i++) {
    if (Math.abs(dxs[i] - mdx) <= 1 && Math.abs(dys[i] - mdy) <= 1) agree++;
  }
  const meanBestSad = sadSum / blocks;
  // Khung phẳng (không texture): mọi shift đều SAD ≈ 0 nên vector "tốt
  // nhất" là tùy ý theo thứ tự tìm kiếm — KHÔNG được tin. Đo texture =
  // mean |Δ| luma kề ngang; dưới 1.0 thì trả (0,0) + confidence 0
  // (không phát hiện được chuyển động, caller giữ khung yên).
  // Đợt 252 P1 — lấy mẫu thưa bước 4 cả 2 trục (1/16 mẫu): ngưỡng 1,0 là
  // cổng thô nên lấy mẫu thưa đủ chính xác (bench offline 111 cặp frame
  // thật: đồng nhất 100% với bản lấy đầy đủ).
  let texSum = 0;
  let texN = 0;
  for (let y = 0; y < height; y += 4) {
    for (let x = 0; x + 1 < width; x += 4) {
      texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
      texN++;
    }
  }
  const texture = texN === 0 ? 0 : texSum / texN;
  if (texture < 1.0) {
    return { dx: 0, dy: 0, confidence: 0, blocksUsed: blocks, meanBestSad };
  }
  // Đợt 282 P1 — ARM W: gộp block bằng trung bình inlier thay trung vị
  // (chỉ khi cờ AGGMEAN_W bật; tắt = trung vị như cũ). Confidence/agree
  // giữ nguyên định nghĩa theo trung vị.
  const agg = STABILIZE_AGGMEAN_W ? stabilizeInlierMean(dxs, dys, mdx, mdy) : { x: mdx, y: mdy };
  return {
    dx: agg.x,
    dy: agg.y,
    confidence: agree / blocks,
    blocksUsed: blocks,
    meanBestSad,
  };
}

/**
 * Đợt 287 P1 — ARM AB wrapper: cờ BIDIR_AB tắt = estimateTranslationOnce
 * nguyên vẹn; bật = trung bình đối xứng (fwd − bwd)/2 (xem cờ ở dưới).
 */
export function estimateTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): TranslationEstimate | null {
  // Đợt 289 P1 — ARM AD: LK pyramidal thay block-matching khi cờ
  // LK_AD bật (xem cờ ở dưới); texture < 1,0 → (0,0) confidence 0
  // như estimateTranslationOnce; LK null → fallback block cũ.
  // Đợt 291 P1 — ARM AF: phase correlation FFT thay block-matching
  // khi cờ PHASE_AF bật (xem cờ ở dưới); texture < 1,0 → (0,0)
  // confidence 0 như estimateTranslationOnce; null → fallback block.
  // Đợt 292 P1 — ARM AG: DoG high-pass representation khi cờ DOG_AG
  // bật (xem cờ ở dưới); block-matching nguyên vẹn trên ảnh
  // f − boxblur9x9(f) + 128. Transform hỏng → fallback block cũ.
  // Đợt 293 P1 — ARM AH: ECC similarity khi cờ ECC_AH bật (xem cờ ở
  // dưới); texture < 1,0 → (0,0) confidence 0 như AF/AD; null →
  // fallback block cũ.
  // Đợt 294 P1 — ARM AI: Harris sparse feature khi cờ HARRIS_AI bật
  // (xem cờ ở dưới); texture < 1,0 → (0,0) confidence 0 như AH;
  // null → fallback block cũ.
  // Đợt 296 P1 — ARM AK: Haar wavelet detail khi cờ HAAR_AK bật
  // (xem cờ ở dưới); texture < 1,0 → (0,0) confidence 0 như AJ;
  // null → fallback block cũ.
  // Đợt 299 P1 — ARM AN: SGM spatial-coherence regularization khi
  // cờ SGM_AN bật (xem cờ ở dưới); texture < 1,0 → (0,0)
  // confidence 0 như AM; null → fallback block cũ.
  // Đợt 300 P1 — ARM AO: normalized gradient field khi cờ
  // NGF_AO bật (xem cờ ở dưới); texture < 1,0 → (0,0)
  // confidence 0 như AN; null → fallback block cũ.
  // Đợt 301 P1 — ARM AP: divisive normalization khi cờ
  // DIVNORM_AP bật (xem cờ ở dưới); texture < 1,0 → (0,0)
  // confidence 0 như AO; null → fallback block cũ.
  // Đợt 302 P1 — ARM AQ: morphological gradient aux khi cờ
  // MORPHGRAD_AQ bật (xem cờ ở dưới); texture < 1,0 → (0,0)
  // confidence 0 như AP; null → fallback block cũ.
  // Đợt 303 P1 — ARM AR: structure-tensor coherence aux khi cờ
  // COHER_AR bật (xem cờ ở dưới); texture < 1,0 → (0,0)
  // confidence 0 như AQ; null → fallback block cũ.
  // Đợt 304 P1 — ARM AS: chamfer distance-transform aux khi cờ
  // CHAMF_AS bật (xem cờ ở dưới); texture < 1,0 → (0,0)
  // confidence 0 như AR; null → fallback block cũ.
  // Đợt 305 P1 — ARM AT: Horn–Schunck variational dense flow khi cờ
  // HS_AT bật (xem cờ ở dưới); texture < 1,0 → (0,0) confidence 0
  // như AS; null → fallback block cũ.
  // Đợt 306 P1 — ARM AU: Farnebäck polynomial-expansion khi cờ
  // FARNE_AU bật (xem cờ ở dưới); texture < 1,0 → (0,0) confidence
  // 0 như AT; null → fallback block cũ.
  // Đợt 308 P1 — ARM AV: projection-profile marginal bands=8 khi cờ
  // PROJ_AV bật (xem cờ ở cuối file); texture < 1,0 → (0,0)
  // confidence 0 như AU; null → fallback block cũ.
  // Đợt 309 P1 — ARM AW: Gabor filter-bank magnitude khi cờ
  // GABOR_AW bật (xem cuối file); texture < 1,0 → (0,0) confidence
  // 0 như AV; null → fallback block cũ.
  // Đợt 310 P1 — ARM AX: CLAHE (contrast-limited adaptive histogram
  // equalization, tile 16x12 clip 2,0) khi cờ CLAHE_AX bật (xem cuối
  // file); texture < 1,0 → (0,0) confidence 0 như AW; null → fallback.
  // Đợt 311 P1 — ARM AY: non-local means (NLM h=16, search r=2,
  // patch 3x3) khi cờ NLM_AY bật (xem cuối file); texture < 1,0 →
  // (0,0) confidence 0 như AX; null → fallback block cũ.
  // Đợt 312 P1 — ARM AZ: gamma photometric toàn cục γ=2,0 qua LUT
  // 256 khi cờ GAMMA_AZ bật (xem cuối file); texture < 1,0 → (0,0)
  // confidence 0 như AY; null → fallback block cũ.
  // Đợt 313 P1 — ARM BA: guided filter tự dẫn (r=2, eps=100, mô hình
  // tuyến tính cục bộ a·I+b) khi cờ GUIDED_BA bật (xem cuối file);
  // texture < 1,0 → (0,0) confidence 0 như AZ; null → fallback block.
  // Đợt 314 P1 — ARM BB: Perona–Malik anisotropic diffusion
  // (K=40, 5 iter, dt=0,15, conduction exp(-(g/K)^2)) khi cờ
  // PM_BB bật (xem cuối file); texture < 1,0 → (0,0)
  // confidence 0 như BA; null → fallback block cũ.
  // Đợt 315 P1 — ARM BC: domain-transform recursive filter
  // (Gastal–Oliveira, sigmaS=60 sigmaR=25, 3 iter, lọc đệ quy 1D
  // ngang/dọc hệ số phản hồi từ gradient guide) khi cờ DT_BC bật
  // (xem cuối file); texture < 1,0 → (0,0) confidence 0 như BB;
  // null → fallback block cũ.
  // Đợt 316 P1 — ARM BD: HOG orientation-binned gradient magnitude
  // (4 bin hướng không dấu, trọng số tam giác, gradient trung tâm)
  // khi cờ HOG_BD bật (xem cuối file); texture < 1,0 → (0,0)
  // confidence 0 như BC; null → fallback block cũ.
  // Đợt 317 P1 — ARM BE: shock filter Osher–Rudin (dt=0,1, 5 iter,
  // u -= dt*sign(laplacian)*|grad|, biên kẹp) khi cờ SHOCK_BE bật
  // (xem cuối file); texture < 1,0 → (0,0) confidence 0 như BD;
  // null → fallback block cũ.
  // Đợt 318 P1 — ARM BF: SLIC superpixel-mean (step8, compact20,
  // 5 iter k-means xy+luma, thay pixel bằng mean luma superpixel)
  // khi cờ SLIC_BF bật (xem cuối file); texture < 1,0 → (0,0)
  // confidence 0 như BE; null → fallback block cũ.
  // Đợt 319 P1 — ARM BG: bilateral filter (r=2, sigmaS=2, sigmaR=25,
  // trọng số không gian x khoảng luma) khi cờ BILAT_BG bật (xem cuối
  // file); texture < 1,0 → (0,0) confidence 0 như BF; null → fallback.
  if (STABILIZE_BILAT_BG) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const bl = stabilizeBilatTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (bl) {
      return { dx: bl.dx, dy: bl.dy, confidence: bl.confidence, blocksUsed: bl.blocksUsed, meanBestSad: bl.meanBestSad };
    }
  }
  if (STABILIZE_SLIC_BF) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const sl = stabilizeSlicTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (sl) {
      return { dx: sl.dx, dy: sl.dy, confidence: sl.confidence, blocksUsed: sl.blocksUsed, meanBestSad: sl.meanBestSad };
    }
  }
  if (STABILIZE_SHOCK_BE) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const sh = stabilizeShockTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (sh) {
      return { dx: sh.dx, dy: sh.dy, confidence: sh.confidence, blocksUsed: sh.blocksUsed, meanBestSad: sh.meanBestSad };
    }
  }
  if (STABILIZE_HOG_BD) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const hg = stabilizeHogTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (hg) {
      return { dx: hg.dx, dy: hg.dy, confidence: hg.confidence, blocksUsed: hg.blocksUsed, meanBestSad: hg.meanBestSad };
    }
  }
  if (STABILIZE_DT_BC) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const dt = stabilizeDomainTransformTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (dt) {
      return { dx: dt.dx, dy: dt.dy, confidence: dt.confidence, blocksUsed: dt.blocksUsed, meanBestSad: dt.meanBestSad };
    }
  }
  if (STABILIZE_PM_BB) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const pm = stabilizePeronaMalikTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (pm) {
      return { dx: pm.dx, dy: pm.dy, confidence: pm.confidence, blocksUsed: pm.blocksUsed, meanBestSad: pm.meanBestSad };
    }
  }
  if (STABILIZE_GUIDED_BA) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const gd = stabilizeGuidedTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (gd) {
      return { dx: gd.dx, dy: gd.dy, confidence: gd.confidence, blocksUsed: gd.blocksUsed, meanBestSad: gd.meanBestSad };
    }
  }
  if (STABILIZE_GAMMA_AZ) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const gm = stabilizeGammaTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (gm) {
      return { dx: gm.dx, dy: gm.dy, confidence: gm.confidence, blocksUsed: gm.blocksUsed, meanBestSad: gm.meanBestSad };
    }
  }
  if (STABILIZE_NLM_AY) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const nl = stabilizeNlmTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (nl) {
      return { dx: nl.dx, dy: nl.dy, confidence: nl.confidence, blocksUsed: nl.blocksUsed, meanBestSad: nl.meanBestSad };
    }
  }
  if (STABILIZE_CLAHE_AX) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const cx = stabilizeClaheTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (cx) {
      return { dx: cx.dx, dy: cx.dy, confidence: cx.confidence, blocksUsed: cx.blocksUsed, meanBestSad: cx.meanBestSad };
    }
  }
  if (STABILIZE_GABOR_AW) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const gb = stabilizeGaborTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (gb) {
      return { dx: gb.dx, dy: gb.dy, confidence: gb.confidence, blocksUsed: gb.blocksUsed, meanBestSad: gb.meanBestSad };
    }
  }
  if (STABILIZE_PROJ_AV) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const pj = stabilizeProjTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (pj) {
      return { dx: pj.dx, dy: pj.dy, confidence: pj.confidence, blocksUsed: pj.blocksUsed, meanBestSad: pj.meanBestSad };
    }
  }
  if (STABILIZE_FARNE_AU) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const fb = stabilizeFarneTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (fb) {
      return { dx: fb.dx, dy: fb.dy, confidence: fb.confidence, blocksUsed: fb.blocksUsed, meanBestSad: fb.meanBestSad };
    }
  }
  if (STABILIZE_HS_AT) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const hs = stabilizeHsTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (hs) {
      return { dx: hs.dx, dy: hs.dy, confidence: hs.confidence, blocksUsed: hs.blocksUsed, meanBestSad: hs.meanBestSad };
    }
  }
  if (STABILIZE_CHAMF_AS) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const ch = stabilizeChamfTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (ch) {
      return { dx: ch.dx, dy: ch.dy, confidence: ch.confidence, blocksUsed: ch.blocksUsed, meanBestSad: ch.meanBestSad };
    }
  }
  if (STABILIZE_COHER_AR) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const co = stabilizeCoherTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (co) {
      return { dx: co.dx, dy: co.dy, confidence: co.confidence, blocksUsed: co.blocksUsed, meanBestSad: co.meanBestSad };
    }
  }
  if (STABILIZE_MORPHGRAD_AQ) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const mg = stabilizeMorphGradTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (mg) {
      return { dx: mg.dx, dy: mg.dy, confidence: mg.confidence, blocksUsed: mg.blocksUsed, meanBestSad: mg.meanBestSad };
    }
  }
  if (STABILIZE_DIVNORM_AP) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const dnPrev = stabilizeDivNormFrame(prev, width, height);
    const dnCurr = stabilizeDivNormFrame(curr, width, height);
    if (dnPrev && dnCurr) {
      return estimateTranslationOnce(dnPrev, dnCurr, width, height, maxShift, blockW, blockH);
    }
  }
  if (STABILIZE_NGF_AO) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const ng = stabilizeNgfTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (ng) {
      return { dx: ng.dx, dy: ng.dy, confidence: ng.confidence, blocksUsed: ng.blocksUsed, meanBestSad: ng.meanBestSad };
    }
  }
  if (STABILIZE_SGM_AN) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const sg = stabilizeSgmTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (sg) {
      return { dx: sg.dx, dy: sg.dy, confidence: sg.confidence, blocksUsed: sg.blocksUsed, meanBestSad: sg.meanBestSad };
    }
  }
  // Đợt 298 P1 — ARM AM: median-prefilter auxiliary channel khi
  // cờ MEDFILT_AM bật (xem cờ ở dưới); texture < 1,0 → (0,0)
  // confidence 0 như AL; null → fallback block cũ.
  if (STABILIZE_MEDFILT_AM) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const mf = stabilizeMedFiltTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (mf) {
      return {
        dx: mf.dx,
        dy: mf.dy,
        confidence: mf.confidence,
        blocksUsed: mf.blocksUsed,
        meanBestSad: mf.meanBestSad,
      };
    }
  }
  // Đợt 297 P1 — ARM AL: residual foreground masking khi cờ
  // FGMASK_AL bật (xem cờ ở dưới); texture < 1,0 → (0,0)
  // confidence 0 như AK; null → fallback block cũ.
  if (STABILIZE_FGMASK_AL) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const fg = stabilizeFgMaskTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (fg) {
      return {
        dx: fg.dx,
        dy: fg.dy,
        confidence: fg.confidence,
        blocksUsed: fg.blocksUsed,
        meanBestSad: fg.meanBestSad,
      };
    }
  }
  if (STABILIZE_HAAR_AK) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const haar = stabilizeHaarTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (haar) {
      return {
        dx: haar.dx,
        dy: haar.dy,
        confidence: haar.confidence,
        blocksUsed: haar.blocksUsed,
        meanBestSad: haar.meanBestCost,
      };
    }
  }
  // Đợt 295 P1 — ARM AJ: census-transform block matching khi cờ
  // CENSUS_AJ bật (xem cờ ở dưới); texture < 1,0 → (0,0)
  // confidence 0 như AI; null → fallback block cũ.
  if (STABILIZE_CENSUS_AJ) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const cen = stabilizeCensusTranslation(prev, curr, width, height, maxShift, blockW, blockH);
    if (cen) {
      return {
        dx: cen.dx,
        dy: cen.dy,
        confidence: cen.confidence,
        blocksUsed: cen.blocksUsed,
        meanBestSad: cen.meanHamming,
      };
    }
  }
  if (STABILIZE_HARRIS_AI) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const har = stabilizeHarrisTranslation(prev, curr, width, height, maxShift);
    if (har) {
      return {
        dx: har.dx,
        dy: har.dy,
        confidence: 1,
        blocksUsed: har.pointsUsed,
        meanBestSad: har.meanBestSad,
      };
    }
  }
  if (STABILIZE_ECC_AH) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const ecc = stabilizeEccSimilarityTranslation(prev, curr, width, height);
    if (ecc) {
      return {
        dx: Math.max(-maxShift, Math.min(maxShift, ecc.dx)),
        dy: Math.max(-maxShift, Math.min(maxShift, ecc.dy)),
        confidence: 1,
        blocksUsed: 0,
        meanBestSad: ecc.meanAbsResidual,
      };
    }
  }
  if (STABILIZE_DOG_AG) {
    const hp = stabilizeDogHighPass(prev, width, height);
    const hc = stabilizeDogHighPass(curr, width, height);
    if (hp && hc) {
      return estimateTranslationOnce(hp, hc, width, height, maxShift, blockW, blockH);
    }
  }
  if (STABILIZE_PHASE_AF) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const ph = stabilizePhaseTranslation(prev, curr, width, height, maxShift);
    if (ph) {
      return {
        dx: ph.dx,
        dy: ph.dy,
        confidence: 1,
        blocksUsed: 0,
        meanBestSad: 0,
      };
    }
  }
  if (STABILIZE_LK_AD) {
    let texSum = 0;
    let texN = 0;
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x + 1 < width; x += 4) {
        texSum += Math.abs(prev[y * width + x + 1] - prev[y * width + x]);
        texN++;
      }
    }
    const texture = texN === 0 ? 0 : texSum / texN;
    if (texture < 1.0) {
      return { dx: 0, dy: 0, confidence: 0, blocksUsed: 0, meanBestSad: 0 };
    }
    const lk = stabilizeLkTranslation(prev, curr, width, height);
    if (lk) {
      return {
        dx: Math.max(-maxShift, Math.min(maxShift, lk.dx)),
        dy: Math.max(-maxShift, Math.min(maxShift, lk.dy)),
        confidence: 1,
        blocksUsed: 0,
        meanBestSad: lk.meanAbsResidual,
      };
    }
  }
  const fwd = estimateTranslationOnce(prev, curr, width, height, maxShift, blockW, blockH);
  if (!STABILIZE_BIDIR_AB || !fwd) return fwd;
  const bwd = estimateTranslationOnce(curr, prev, width, height, maxShift, blockW, blockH);
  if (!bwd || bwd.confidence < 0.5) return fwd;
  const avg = stabilizeBidirAverage(fwd, bwd);
  return {
    dx: avg.dx,
    dy: avg.dy,
    confidence: Math.min(fwd.confidence, bwd.confidence),
    blocksUsed: fwd.blocksUsed,
    meanBestSad: (fwd.meanBestSad + bwd.meanBestSad) / 2,
  };
}

/**
 * Đợt 263 P1 — ARM F: LÀM MƯỢT CÓ TÂM TẠI KHUNG HIỂN THỊ (nhắm H1).
 * Mặc định false = hành vi B (nhân quả trượt [t−W, t] — trạng thái cuối
 * 262). Khi true, nhánh delay của preview.tsx dùng
 * smoothedCenteredAtTime() thay vì smoothedTime(): trung bình quỹ đạo
 * trên cửa sổ CÓ TÂM tại khung hiển thị [t_d−W/2, t_d+W/2] (cùng W,
 * cùng estimator, cùng stride-2 — chỉ đổi VỊ TRÍ cửa sổ). Lý do: vidstab
 * làm mượt có tâm đúng khung hiển thị; nhân quả trễ ~W/2 frame, delay-7f
 * (249) chỉ sửa ~2/3 lệch (tâm nhân quả tNow−5f vs khung hiển thị
 * tNow−7f → còn dẫn ~2f). Cửa sổ có tâm cần mẫu tới t_d+W/2 = t_d+5f;
 * delay 7f cho mẫu tới t_d+7f → khả thi, dư 2f. Đổi bằng sửa source +
 * rebuild (probe chạy vite dev). Run F = true, run đối chứng = false.
 */
export const STABILIZE_CENTER_SMOOTHING = false;

/**
 * Đợt 264 P1 — ARM G: LÀM MƯỢT GAUSSIAN CÓ TÂM (nhắm H1).
 * Mặc định false = hành vi B. Khi true, nhánh delay của preview.tsx dùng
 * smoothedGaussianCenteredAtTime() thay vì smoothedTime() /
 * smoothedCenteredAtTime(): trung bình quỹ đạo có TRỌNG SỐ GAUSSIAN trên
 * cửa sổ CÓ TÂM tại khung hiển thị [t_d−W/2, t_d+W/2] (cùng W = 1/3 s,
 * cùng estimator, cùng stride-2 — chỉ đổi KERNEL: hộp đều → Gaussian).
 * Lý do: vidstabtransform mặc định optalgo=gauss (làm mượt Gaussian),
 * preview dùng trung bình hộp đều (trapezoid); arm F (263) chứng minh
 * VỊ TRÍ cửa sổ (nhân quả → có tâm) không phải gốc (F 19,06 tệ hơn B
 * 17,41 đúng +1,65) — trọng số kernel là khác biệt cấu trúc còn lại
 * chưa thử. σ = W / STABILIZE_GAUSSIAN_SIGMA_RATIO (mặc định W/4 → cửa
 * sổ ±W/2 = ±2σ, giữ ~95% khối lượng Gaussian; đuôi ngoài cửa sổ bị
 * cắt bởi cửa sổ như vidstab cắt kernel ở ±smoothing). Tích phân có
 * trọng số bằng quy tắc hình thang trên cùng đường gấp khúc nội suy
 * (rawAtTime) như averageRawOver — chỉ thêm trọng số w(t) vào cả tử
 * (∫ raw·w) và mẫu (∫ w). σ không hợp lệ → về mặc định 4.
 */
export const STABILIZE_GAUSSIAN_SMOOTHING = false;
export const STABILIZE_GAUSSIAN_SIGMA_RATIO = 4;

/**
 * Đợt 265 P1 — ARM H: CỬA SỔ W = 5 (nhắm H1).
 * Mặc định false = hành vi B (W = 10, 1/3 s). Khi true, nhánh delay của
 * preview.tsx dùng W = STABILIZE_WINDOW_H_SMOOTHING = 5 frame
 * (W = 5/30 = 1/6 s ≈ 0,167 s) thay vì W = stabSmoothing = 10.
 * Lý do chọn W = 5 (hướng (1) P1 §9(e)-264, parent chưa quyết hướng
 * khác — §14.2-264 vẫn trống lúc bắt đầu đợt 265): cả 2 trục đã thử
 * đều đóng — vị trí cửa sổ (F, 263: 19,06 tệ hơn B 17,41 đúng +1,65)
 * và trọng số kernel (G, 264: 17,99 tệ hơn B đúng +0,58). Trục còn
 * lại chưa thử là ĐỘ RỘNG cửa sổ W: mọi arm A–G đều giữ W = 10.
 * Bằng chứng W là nghi phạm: est_err chỉ ~0,4–1,2 px (nhiễu ước
 * lượng nhỏ hơn MAE ~18 hơn 1 bậc) trong khi drift quỹ đạo lớn
 * (mean 3–17 px, max 20–26 px — exp-traj §5.3-264): lỗi chi phối
 * là TRỄ PHA của trung bình nhân quả (lag trung bình W/2 = 5f),
 * không phải nhiễu. Thu hẹp W 10 → 5 giảm lag một nửa (5f → 2,5f)
 * trong khi vẫn trung bình ~5 frame quỹ đạo (stride-2 → ~2–3 mẫu
 * thô/cửa sổ); ngân sách nhiễu còn dư lớn (est_err ~1 px) nên mất
 * mát do ít mẫu hơn được kỳ vọng nhỏ hơn lợi do bớt lag. W = 20
 * (tăng cửa sổ) sẽ TĂNG lag nên không thử trước — nếu H (W = 5)
 * cũng fail thì hướng W xem như cạn theo cả 2 chiều ngắn/dài đã
 * biết (10 là điểm giữa), chuyển sang trục (2) display-frame/delay.
 * Chỉ đổi W ở nhánh delay (khung hiển thị — nơi probe đo MAE);
 * đường hiện-tại/correctionTime giữ W = stabSmoothing như B.
 */
export const STABILIZE_WINDOW_H = false;
export const STABILIZE_WINDOW_H_SMOOTHING = 5;

/**
 * Đợt 266 P1 — ARM I: KHÔNG TRỄ / DELAY 0 (nhắm H1).
 * Mặc định false = hành vi B (delay 7f, khung hiển thị = khung trễ
 * trong ring, shift = smoothed(nhân quả, tại nay) − raw(khung trễ)).
 * Khi true, nhánh delay của preview.tsx BỎ QUA ring: khung hiển thị
 * = khung HIỆN TẠI (labeledFrameIdx), shift = smoothed(nhân quả,
 * tại nay) − raw(tại nay) — hiệu chỉnh tính ĐÚNG tại khung đang hiển
 * thị, không còn lệch ~2f giữa tâm nhân quả (nay−5f) và khung trễ
 * (nay−7f). Chỉ đổi KHÂU CHỌN KHUNG HIỂN THỊ; cùng W = 10, cùng
 * estimator, cùng stride-2, cùng kernel hộp đều nhân quả như B.
 * Lý do (hướng (1) P1 §9(e)-265, parent §14.2-265): cả 3 trục làm
 * mượt đều đóng — vị trí cửa sổ (F, 263), trọng số kernel (G, 264),
 * độ rộng cửa sổ thu hẹp W=5 (H, 265: 19,94 tệ hơn B 17,41 đúng
 * +2,53; drift KHÔNG thu nhỏ khi W halving). MAE ~18–20 trong khi
 * est_err chỉ ~0,4–1,3 px: lỗi trội nằm ở KHUNG NÀO được hiển thị
 * so với GT, không phải ở độ mượt. Arm I là phép falsify TRỰC TIẾP
 * giả thuyết đó: bỏ hẳn delay/ring — nếu MAE rơi mạnh thì gốc nằm ở
 * khâu chọn khung/delay; nếu MAE vẫn ~18–20 thì giả thuyết bị LOẠI
 * TRỪ và trục tiếp theo là (2) estimator. Không flip bundle khi I
 * thua B; cờ TẮT = hành vi B.
 */
export const STABILIZE_NO_DELAY_I = false;
/**
 * Đợt 268 P1 — ARM J: ƯỚC LƯỢNG STRIDE-1 (trục (2) estimator, parent quyết
 * ở (j)-266; giữ delay-0 làm base — nền arm I). B (stride-2): ước lượng
 * thật mỗi 2 frame đã vẽ, tick bỏ qua dùng lại correction frame trước
 * (xem STABILIZE_ESTIMATE_STRIDE, đợt 254). J (stride-1): ước lượng thật
 * MỌI frame đã vẽ — quỹ đạo raw dày gấp đôi, smoothed 0,70 s lấy mẫu
 * đầy đủ hơn; falsify trực tiếp giả thuyết "lấy mẫu thưa làm lệch
 * quỹ đạo". Nếu MAE rơi mạnh về ≤ 15 → estimator sampling là gốc;
 * nếu MAE vẫn ~19–20 → stride không phải gốc, thử (b) full-res hoặc
 * (c) MIN_TRACKED ở arm K. Cờ TẮT = hành vi B (stride-2).
 */
export const STABILIZE_STRIDE1_J = false;
/**
 * Đợt 269 P1 — ARM K: ƯỚC LƯỢNG FULL-RES (trục (2) estimator, parent quyết
 * ở (j)-268; giữ delay-0 + stride-1 làm base — nền arm J). B/J: ước lượng
 * trên khung downscale 128×72 (drawImage bilinear = làm mờ + lấy mẫu
 * thưa — sai số lượng tử hoá ~1px khổ ước lượng = ~10px khổ hiển thị).
 * K: ước lượng trên khung FULL-RES (khổ hiển thị dw×dh, không downscale)
 * — block 20×18 → ×(dw/128), maxShift ±12 → ×(dw/128), cùng số block
 * bàn cờ (~5), cùng ý nghĩa vật lý (dịch tối đa giữa 2 frame ĐÃ VẼ
 * ~5px khổ ước lượng = ~50px full-res — vẫn trong ±120px). Tỉ lệ đổi
 * khổ hiển thị/ước lượng về 1 (dw/dw). Falsify: nếu MAE rơi về ≤ 15 →
 * độ phân giải ước lượng là gốc; nếu MAE vẫn ~17 → độ phân giải không
 * phải gốc, trục estimator cạn. Chi phí: search đắt hơn ~2 bậc (xem
 * bench K trong test 269) — FPS đo riêng sẽ phản ánh. Cờ TẮT = hành vi J.
 */
export const STABILIZE_FULLRES_K = false;
/**
 * Đợt 273 P1 — ARM O: ƯỚC LƯỢNG MID-RES 256×144 (trục (2) estimator,
 * KHÁC gaussian — trục gaussian đã cạn ở G/M/N). Nền K (delay-0 +
 * stride-1, MIN_TRACKED 8). Chỉ đổi khổ ước lượng 128×72 → 256×144
 * (dw/5×dh/5 — 1280×720 → 256×144 đúng); shift/block tỉ lệ theo khổ
 * như nhánh K để CÙNG ý nghĩa vật lý. Falsify (như K): nếu MAE ≤ 15
 * → độ phân giải ước lượng là gốc; nếu MAE vẫn ~17 → độ phân giải
 * không phải gốc, trục estimator cạn. Bench 273 (bench-273-o,
 * boot #258): 128×72 median 2,3 ms; 256×144 median 26,6 ms — dưới
 * budget 33 ms/frame, chạy được stride-1. Cờ TẮT = hành vi K.
 */
export const STABILIZE_MIDRES_O = false;
/**
 * Đợt 274 P1 — ARM P: TINH CHỈNH SUB-PIXEL PARABOLIC (trục estimator,
 * KHÁC resolution — trục resolution đã cạn ở O-273). Nền K (delay-0 +
 * stride-1, MIN_TRACKED 8). Chỉ đổi estimateTranslation: sau khi tìm
 * argmin nguyên (bestDx, bestDy) mỗi block, tinh chỉnh sub-pixel bằng
 * nội suy parabolic trên đường cong SAD theo từng trục (SAD tại ±1
 * tính ĐẦY ĐỦ, bestSad=Infinity, không cắt sớm; đỉnh parabola kẹp
 * [-1, +1]; chỉ tinh chỉnh khi |best| < maxShift để SAD tại ±1 còn
 * trong khung; mẫu số <= 0 → giữ nguyên). Trung vị trên 5 block nay
 * là trung vị của các vector THỰC (float). Bench offline vs GT
 * (bench-275-p, 149 cặp gap 1-7): base 0,374px -> subpx 0,118px
 * (-68%, max 0,71->0,19), chi phí median 1,3 ms/call = bằng base.
 * Cờ TẮT = hành vi K. Preregister ở LIMITS 274 §1.
 */
export const STABILIZE_SUBPX_P = false;
/**
 * Đợt 276 P1 — ARM Q: LÀM MƯỢT MARTINGALE-CENTERED (trục kernel/
 * endpoint, KHÁC estimator/resolution/sub-pixel đã đóng ở O/P và
 * gaussian/centered span10+delay ở F/G/M/N). Nền K (delay-0 +
 * stride-1, MIN_TRACKED 8). smoothed_Q = [∫_{t−W}^{t} raw + W·raw(t)]
 * / (2W), W = smoothing/fps (stab10: W = 1/3 s, span 2W = 0,667 s ≈
 * span vidstab smoothing=10 là 21 frame/0,70 s): trung bình CÓ TÂM
 * mà nửa tương lai được dự đoán bằng vị trí thô hiện tại — dự đoán
 * tối ưu cho quỹ đạo random-walk (delta GT nhiễu trắng; dự đoán vận
 * tốc đã bị loại, martingale khác hẳn). Không delay, khung hiển thị
 * = khung hiện tại như K. Bench offline (bench-276-q, GT shaky720,
 * target gauss-centered span21): residual snapshot causalBox10
 * 10,18 px720 → martHalf10 4,43 (oracle centered 2,43).
 * Cờ TẮT = hành vi K. Preregister PREREG-276 §1.
 */
export const STABILIZE_MART_Q = false;
/**
 * Đợt 277 P1 — ARM R: LÀM MƯỢT MARTINGALE-GAUSSIAN (trên nền Q,
 * parent (q)-276). Nền K như Q (delay-0 + stride-1, MIN_TRACKED 8,
 * MART_Q=false). Chỉ đổi kernel của smoothed martingale: hộp đều
 * span 2W (Q) → trọng số Gaussian w(u)=exp(−u²/(2σ²)), u∈[−W,W],
 * σ=W/2 (stab10: σ=5 frame — đúng kernel vidstab smoothing=10,
 * optalgo=gauss), nửa tương lai dự đoán raw(t) như Q. Đây là kỳ
 * vọng tối ưu của target gauss-centered dưới quỹ đạo random-walk
 * khi chỉ biết quá khứ; Q là xấp xỉ hộp của cùng kỳ vọng. Bench
 * offline bench-277-r: snapMean Q 4,43 → martGauss σ5 4,17 px720
 * (mean20–140 ngược: 3,97 vs 4,26 — caveat trong PREREG-277).
 * Cờ TẮT = hành vi K. Preregister PREREG-277 §1.
 */
export const STABILIZE_MARTGAUSS_R = false;
/**
 * Đợt 278 P1 — ARM S: MARTINGALE-DELAY TƯƠNG LAI THẬT (trục timing/
 * khung hiển thị, KHÁC kernel gaussian đã đóng ở R-277, parent
 * (j)(q)-277). Nền K như Q (stride-1, MIN_TRACKED 8, MART_Q/
 * MARTGAUSS_R=false) nhưng hiển thị khung TRỄ ring 7f (delay đã
 * chấp nhận (k)-248, NO_DELAY_I=false): smoothed span 2W tại khung
 * trễ t_d, phần tương lai tới tNow là mẫu THẬT, phần còn lại dự
 * đoán martingale raw(tNow) như Q — Q là trường hợp riêng delay=0.
 * Bench offline bench-278-s: mean20–140 Q 3,97 → S d=7 2,25 px720
 * (oracle box21 2,12). Cờ TẮT = hành vi K. Preregister PREREG-278.
 */
export const STABILIZE_MARTDELAY_S = false;
/**
 * Đợt 279 P1 — ARM T: Q + ZOOM GAIN (trục zoom/crop, KHÁC timing
 * đã đóng ở S-278 và kernel gaussian đã đóng ở R-277, parent
 * (j)(q)-278). Nền Q nguyên vẹn (delay-0 + stride-1, MIN_TRACKED 8,
 * smoothed martingale-centered span 2W, MART_Q/MARTGAUSS_R/
 * MARTDELAY_S=false — nhánh T tự dùng smoothedMartingaleCentered).
 * Chỉ đổi zoom hiển thị: zoom_T = 1 + GAIN·(zoom_Q − 1), GAIN=1,5,
 * kẹp trần STABILIZE_ZOOM_MAX; shift giữ nguyên. Lý do: zoom Q tại
 * snapshot 276 mean 1,0261 (fix-zoom theo max|correction| Q — nhỏ
 * hơn correction nhân quả nên zoom nhỏ hơn) trong khi render
 * vidstab optzoom tĩnh ~1,04 (đo đợt 247); bench offline
 * bench-279-t trên snapshot Q-276: zoom thêm ×1,010–1,015 đưa
 * stab10 MAE 15,62 → 14,49/14,03, all12 15,59 → 15,04/15,23;
 * GAIN 1,5 cho zoom thêm ≈×1,013 tại zoom_Q mean. Clip tĩnh
 * maxCorr≈0 → zoom=1 → zoom_T=1 (không phá static). Cờ TẮT =
 * hành vi K. Preregister PREREG-279.
 */
export const STABILIZE_MARTZOOM_T = false;
/** Hệ số khuếch đại phần zoom vượt 1 của arm T (đợt 279 P1). */
export const STABILIZE_MARTZOOM_T_GAIN = 1.5;
/**
 * Zoom arm T từ zoom nền (đợt 279 P1): 1 + gain·(zoom−1), kẹp
 * [1, STABILIZE_ZOOM_MAX]; zoom/gain không hợp lệ → giữ zoom nền
 * (kẹp [1, trần]) / gain 1. Thuần, để unit test khóa.
 */
export function stabilizeZoomAmplify(zoom: number, gain: number = STABILIZE_MARTZOOM_T_GAIN): number {
  const z = typeof zoom === "number" && Number.isFinite(zoom) && zoom > 1 ? zoom : 1;
  const g = typeof gain === "number" && Number.isFinite(gain) && gain > 0 ? gain : 1;
  return Math.min(STABILIZE_ZOOM_MAX, 1 + g * (z - 1));
}
/**
 * Đợt 280 P1 — ARM U: Q + CORRECTION SHRINKAGE (trục biên độ
 * correction, KHÁC zoom/crop đã đóng ở T-279, timing S-278, kernel
 * R-277, parent (j)(q)-279). Nền Q nguyên vẹn (delay-0 + stride-1,
 * MIN_TRACKED 8, smoothed martingale-centered span 2W, MART_Q/
 * MARTGAUSS_R/MARTDELAY_S/MARTZOOM_T=false — nhánh U tự dùng
 * smoothedMartingaleCentered). Chỉ co correction hiển thị:
 * sm_U = raw + ALPHA·(sm_Q − raw), ALPHA=0,85; observeCorrection
 * ghi correction đã co nên fix-zoom theo correction áp thật.
 * Lý do: smoothed Q chứa sai số dự đoán nửa tương lai (martingale)
 * + nhiễu ước lượng tích lũy — correction tối ưu MSE khi ước
 * lượng có nhiễu là shrinkage α<1; bench offline bench-280-u
 * (snapshot Q-276, caveat resampling trong PREREG-280) + GT
 * trajectory snap α=0,85 residual 4,08 vs α=1 4,43 px720.
 * Clip tĩnh correction≈0 → không phá static. Cờ TẮT = hành vi K.
 * Preregister PREREG-280.
 */
export const STABILIZE_MARTSHRINK_U = false;
/** Hệ số co correction của arm U (đợt 280 P1). */
export const STABILIZE_MARTSHRINK_U_ALPHA = 0.85;
/**
 * Smoothed đã co về raw (đợt 280 P1): raw + alpha·(sm − raw);
 * alpha không hợp lệ → 1 (giữ nguyên sm); sm/raw không hữu hạn →
 * giữ sm. Thuần, để unit test khóa.
 */
export function stabilizeShrinkSmoothed(
  sm: { x: number; y: number },
  raw: { x: number; y: number },
  alpha: number = STABILIZE_MARTSHRINK_U_ALPHA,
): { x: number; y: number } {
  const a = typeof alpha === "number" && Number.isFinite(alpha) && alpha > 0 ? alpha : 1;
  if (!Number.isFinite(sm.x) || !Number.isFinite(sm.y) || !Number.isFinite(raw.x) || !Number.isFinite(raw.y)) {
    return { x: sm.x, y: sm.y };
  }
  return { x: raw.x + a * (sm.x - raw.x), y: raw.y + a * (sm.y - raw.y) };
}
/**
 * Đợt 281 P1 — ARM V: Q + SPAN SCALE 0,8 (trục độ rộng cửa sổ
 * martingale, KHÁC shrinkage đã đóng ở U-280, zoom/crop T-279,
 * timing S-278, kernel gaussian R-277, parent (j)(q)-280). Nền Q
 * nguyên vẹn (delay-0 + stride-1, MIN_TRACKED 8, smoothed
 * martingale-centered, MART_Q/MARTGAUSS_R/MARTDELAY_S/MARTZOOM_T/
 * MARTSHRINK_U=false — nhánh V tự dùng smoothedMartingaleCentered
 * với cửa sổ đã scale). Chỉ đổi độ rộng: winSec_V = 0,8·winSec
 * (stab10: nửa-span 10f → 8f, span 20f → 16f); hình dạng kernel
 * hộp đều + nửa tương lai dự đoán raw(t) giữ nguyên như Q.
 * Correction V không phải α·correction Q (trung bình quá khứ trên
 * cửa sổ ngắn hơn) nên khác trục shrinkage. Lý do: span Q chưa
 * từng cô lập (H-265 là W=5 trên nền nhân quả+delay); span ngắn
 * bám quỹ đạo sát hơn, nửa tương lai martingale là dự đoán hằng
 * số nên span dài khuếch đại sai số dự đoán. Bench offline
 * bench-281-candidates (GT, target gauss span21): half=8 snapMean
 * 4,06 vs Q half=10 4,43 px720, mean20–140 3,99 ≈ Q 3,97.
 * Cờ TẮT = hành vi K. Preregister PREREG-281.
 */
export const STABILIZE_MARTSPAN_V = false;
/** Hệ số scale độ rộng cửa sổ martingale của arm V (đợt 281 P1). */
export const STABILIZE_MARTSPAN_V_SCALE = 0.8;
/**
 * Cửa sổ martingale đã scale (đợt 281 P1): winSec·scale; winSec
 * không hợp lệ → giữ winSec; scale không hợp lệ → 1 (giữ nguyên).
 * Thuần, để unit test khóa.
 */
export function stabilizeMartSpanWindow(
  winSec: number,
  scale: number = STABILIZE_MARTSPAN_V_SCALE,
): number {
  const sc = typeof scale === "number" && Number.isFinite(scale) && scale > 0 ? scale : 1;
  if (typeof winSec !== "number" || !Number.isFinite(winSec) || winSec <= 0) return winSec;
  return winSec * sc;
}
/**
 * Đợt 282 P1 — ARM W: Q + INLIER-MEAN AGGREGATION (trục gộp block
 * estimator, KHÁC span-thu-hẹp đã đóng ở V-281, shrinkage U-280,
 * zoom/crop T-279, timing S-278, kernel gaussian R-277, parent
 * (q)-281). Nền Q nguyên vẹn (delay-0 + stride-1, MIN_TRACKED 8,
 * smoothed martingale-centered, MART_Q=true trong run W, mọi cờ arm
 * khác false). Chỉ đổi cách gộp 5 vector block trong
 * estimateTranslation: trung bình các block inlier
 * (|dx−mdx|≤1 và |dy−mdy|≤1, đúng cổng agree/confidence) thay vì
 * trung vị từng trục — độ phân giải mịn hơn lượng tử trung vị nguyên
 * mà vẫn loại block lệch. Bench offline bench-282-est (149 cặp gap
 * 1–7, GT): median5 meanEuclid 0,374 px → inlierMean5 0,320 (−14%,
 * max 0,71→0,57); caveat chain drift snap 16,0 tệ hơn median 14,7
 * px720 + tiền lệ P-275 (estimator offline không chuyển thành MAE
 * browser trên nền K). Cờ TẮT = hành vi cũ (trung vị). Preregister
 * PREREG-282.
 */
export const STABILIZE_AGGMEAN_W = false;
/**
 * Trung bình inlier của các vector block (đợt 282 P1): block được tính
 * khi |dx−mdx|≤1 và |dy−mdy|≤1; không inlier / đầu vào rỗng/không khớp
 * độ dài → giữ (mdx, mdy). Thuần, để unit test khóa.
 */
export function stabilizeInlierMean(
  dxs: number[],
  dys: number[],
  mdx: number,
  mdy: number,
): { x: number; y: number } {
  if (!Array.isArray(dxs) || !Array.isArray(dys) || dxs.length === 0 || dxs.length !== dys.length) {
    return { x: mdx, y: mdy };
  }
  let sx = 0;
  let sy = 0;
  let n = 0;
  for (let i = 0; i < dxs.length; i++) {
    if (Math.abs(dxs[i] - mdx) <= 1 && Math.abs(dys[i] - mdy) <= 1) {
      sx += dxs[i];
      sy += dys[i];
      n++;
    }
  }
  if (n === 0) return { x: mdx, y: mdy };
  return { x: sx / n, y: sy / n };
}
/**
 * Đợt 283 P1 — ARM X: Q + BLOCK 26×20 (trục hình học block estimator,
 * KHÁC aggregation đã đóng ở W-282, span V-281, shrinkage U-280,
 * zoom/crop T-279, timing S-278, kernel gaussian R-277, aggregate
 * 282 §14.2 (j),(q)). Nền Q nguyên vẹn (delay-0 + stride-1,
 * MIN_TRACKED 8, smoothed martingale-centered, MART_Q=true trong
 * run X, mọi cờ arm khác false). Chỉ đổi kích thước block trong
 * stabilizeEstimateBlock: 20×18 → 26×20 tại khổ ước lượng 128×72
 * (tỉ lệ theo khổ nếu khổ khác). Hệ quả hình học: lưới bàn cờ
 * 5 block → 4 block (4 cột × 2 hàng); cách gộp giữ nguyên trung vị
 * từng trục (AGGMEAN_W=false). Bench offline bench-283c (lưới 23
 * kích thước, gap1 149 cặp GT): base 20×18 meanEuclid 0,352,
 * chain drift mean 14,7 px720, Q-residual snapMean 11,63;
 * 26×20 meanEuclid 0,319, chain 6,5, snapMean 5,43, msMed 1,50
 * (thấp hơn base 1,80); vùng 24–26×20–22 tốt nhất quán; caveat
 * overfit fixture + tiền lệ P-275/W-282 trong PREREG-283.
 * Cờ TẮT = hành vi cũ (block 20×18). Preregister PREREG-283.
 */
export const STABILIZE_BIGBLOCK_X = false;
/** Kích thước block arm X tại khổ ước lượng chuẩn 128×72 (đợt 283 P1). */
export const STABILIZE_BIGBLOCK_X_W = 26;
export const STABILIZE_BIGBLOCK_X_H = 20;
/**
 * Kích thước block arm X theo khổ ước lượng (đợt 283 P1): 26×20 tại
 * 128×72, tỉ lệ tuyến tính theo khổ; khổ không hợp lệ → 26×20.
 * Thuần, để unit test khóa.
 */
export function stabilizeBigBlockXSize(estW: number, estH: number): { w: number; h: number } {
  const w = typeof estW === "number" && Number.isFinite(estW) && estW > 0 ? estW : STABILIZE_ESTIMATE_W;
  const h = typeof estH === "number" && Number.isFinite(estH) && estH > 0 ? estH : STABILIZE_ESTIMATE_H;
  return {
    w: Math.max(1, Math.round(STABILIZE_BIGBLOCK_X_W * w / STABILIZE_ESTIMATE_W)),
    h: Math.max(1, Math.round(STABILIZE_BIGBLOCK_X_H * h / STABILIZE_ESTIMATE_H)),
  };
}
/**
 * Đợt 284 P1 — ARM Y: Q + ANCHOR RE-ANCHORING (trục sửa trôi quỹ
 * đạo, KHÁC block-geometry đã đóng ở X-283, aggregation W-282,
 * span V-281, shrinkage U-280, zoom/crop T-279, timing S-278,
 * kernel gaussian R-277, aggregate 283 §14.2 (j),(q)). Nền Q
 * nguyên vẹn (delay-0 + stride-1, MIN_TRACKED 8, smoothed
 * martingale-centered, MART_Q=true trong run Y, mọi cờ arm khác
 * false). Quỹ đạo raw là tổng chuỗi delta nguyên lượng tử nên
 * sai số tích lũy thành drift; Y giữ luma anchor cách ≥10 frame,
 * ước lượng trực tiếp anchor→hiện tại (cùng estimator) và kéo
 * raw hiện tại blend 0,5 về vị trí tuyệt đối anchorRaw+est
 * (chỉ điểm hiện tại trở đi, lịch sử quá khứ giữ nguyên).
 * Bench offline bench-284-anchor (GT shaky720): K=10 blend=0,5
 * gap1 snap 11,63 → 4,88, gap3 21,68 → 10,81, gap7 8,42 → 5,48
 * px720; vùng K=10–15/blend 0,5–0,75 tốt quán. Cờ TẮT = hành vi
 * cũ. Preregister PREREG-284.
 */
export const STABILIZE_ANCHOR_Y = false;
/** Khoảng frame tối thiểu giữa 2 lần re-anchor của arm Y (đợt 284). */
export const STABILIZE_ANCHOR_Y_FRAMES = 10;
/** Trọng số kéo raw về vị trí anchor tuyệt đối của arm Y (đợt 284). */
export const STABILIZE_ANCHOR_Y_BLEND = 0.5;
/**
 * Raw sau blend anchor (đợt 284 P1): raw + blend·(target − raw),
 * target = anchorRaw + est; blend không hợp lệ → 0 (giữ raw);
 * đầu vào không hữu hạn → giữ raw. Thuần, để unit test khóa.
 */
export function stabilizeAnchorBlendRaw(
  raw: { x: number; y: number },
  anchorRaw: { x: number; y: number },
  est: { dx: number; dy: number },
  blend: number = STABILIZE_ANCHOR_Y_BLEND,
): { x: number; y: number } {
  const b = typeof blend === "number" && Number.isFinite(blend) && blend > 0 ? Math.min(1, blend) : 0;
  if (!Number.isFinite(raw.x) || !Number.isFinite(raw.y) ||
      !Number.isFinite(anchorRaw.x) || !Number.isFinite(anchorRaw.y) ||
      !Number.isFinite(est.dx) || !Number.isFinite(est.dy)) {
    return { x: raw.x, y: raw.y };
  }
  return {
    x: raw.x + b * (anchorRaw.x + est.dx - raw.x),
    y: raw.y + b * (anchorRaw.y + est.dy - raw.y),
  };
}
/**
 * Đợt 285 P1 — ARM Z: Q + ĐA-BASELINE (trục trộn delta hai baseline
 * thời gian, KHÁC anchor Y-284 sửa vị trí tuyệt đối, block-geometry
 * X-283, aggregation W-282, span V-281, shrinkage U-280, zoom/crop
 * T-279, timing S-278, kernel gaussian R-277, aggregate 284
 * §14.2 (j),(q)). Nền Q nguyên vẹn (delay-0 + stride-1,
 * MIN_TRACKED 8, smoothed martingale-centered, MART_Q=true trong
 * run Z, mọi cờ arm khác false). Delta đẩy vào quỹ đạo =
 * (1−w)·est(prev→curr) + w·est(prevPrev→curr)·g1/(g0+g1),
 * w=0,25: baseline dài có cùng sai số lượng tử tuyệt đối nhưng
 * chia cho quãng dài hơn nên sai số/frame nhỏ hơn. Bench offline
 * bench-285-multibase (GT shaky720): w=0,25 gap1 snap
 * 11,63 → 7,68, gap2 18,44 → 14,10, gap3 21,68 → 15,95,
 * gap5 11,71 → 9,50, gap7 snap 8,42 → 8,86 nhưng m20140
 * 9,03 → 8,24 px720. Cờ TẮT = hành vi cũ. Preregister PREREG-285.
 */
export const STABILIZE_MULTIBASE_Z = false;
/** Trọng số baseline dài của arm Z (đợt 285 P1). */
export const STABILIZE_MULTIBASE_Z_WEIGHT = 0.25;
/**
 * Delta đa-baseline (đợt 285 P1): (1−w)·delta1 + w·delta2·g1/(g0+g1),
 * delta1 = est(prev→curr), delta2 = est(prevPrev→curr), g1 = curr−prev,
 * g0 = prev−prevPrev (frame). w/gap không hợp lệ hoặc đầu vào không
 * hữu hạn → giữ delta1. Thuần, để unit test khóa.
 */
export function stabilizeMultibaseDelta(
  delta1: { dx: number; dy: number },
  delta2: { dx: number; dy: number },
  gapPrev: number,
  gapCurr: number,
  weight: number = STABILIZE_MULTIBASE_Z_WEIGHT,
): { dx: number; dy: number } {
  const w = typeof weight === "number" && Number.isFinite(weight) && weight > 0 ? Math.min(1, weight) : 0;
  if (
    w === 0 ||
    !Number.isFinite(delta1.dx) || !Number.isFinite(delta1.dy) ||
    !Number.isFinite(delta2.dx) || !Number.isFinite(delta2.dy) ||
    !Number.isFinite(gapPrev) || !Number.isFinite(gapCurr) ||
    gapPrev <= 0 || gapCurr <= 0
  ) {
    return { dx: delta1.dx, dy: delta1.dy };
  }
  const k = gapCurr / (gapPrev + gapCurr);
  return {
    dx: (1 - w) * delta1.dx + w * delta2.dx * k,
    dy: (1 - w) * delta1.dy + w * delta2.dy * k,
  };
}
/**
 * Đợt 286 P1 — ARM AA: Q + SUB-PIXEL PARABOLIC TRÊN NỀN Q (trục độ
 * phân giải delta, KHÁC multi-baseline đã đóng ở Z-285, anchor
 * Y-284, block-geometry X-283, aggregation W-282, span V-281,
 * shrinkage U-280, zoom/crop T-279, timing S-278, kernel R-277,
 * aggregate 285 §14.2 (j),(q)). Nền Q nguyên vẹn (delay-0 +
 * stride-1, MIN_TRACKED 8, smoothed martingale-centered,
 * MART_Q=true trong run AA, SUBPX_P=false, mọi cờ arm khác
 * false). Chỉ đổi estimateTranslation: tinh chỉnh sub-pixel
 * parabolic mỗi block đúng cơ chế arm P-275 (SAD ±1 đầy đủ, kẹp
 * [-1,+1]) nhưng trên quỹ đạo martingale Q — P chỉ từng đo trên
 * nền K nhân quả (bác 17,94). Bench offline bench-286-gaps (GT
 * shaky720): subpxQ gap1 snap 11,63 → 6,70, gap2 18,44 → 7,06,
 * gap3 21,68 → 6,25, gap5 11,71 → 5,33, sparse7 8,42 → 6,74
 * px720; caveat tiền lệ P-275 trong PREREG-286. Cờ TẮT = hành
 * vi cũ. Preregister PREREG-286.
 */
export const STABILIZE_SUBPXQ_AA = false;
/**
 * Lệch sub-pixel parabolic từ 3 điểm SAD (đợt 286 P1, tách từ cơ
 * chế arm P-275 để test khóa): đỉnh parabola qua (−1,sMinus),
 * (0,s0), (+1,sPlus) tại 0,5·(sMinus−sPlus)/(sMinus−2s0+sPlus),
 * kẹp [-1,+1]; mẫu số ≤ 0 hoặc đầu vào không hữu hạn → 0 (giữ
 * argmin nguyên). Thuần.
 */
export function stabilizeSubpxParabolicOffset(sMinus: number, s0: number, sPlus: number): number {
  if (!Number.isFinite(sMinus) || !Number.isFinite(s0) || !Number.isFinite(sPlus)) return 0;
  const den = sMinus - 2 * s0 + sPlus;
  if (den <= 0) return 0;
  return Math.max(-1, Math.min(1, (0.5 * (sMinus - sPlus)) / den));
}
/**
 * Đợt 287 P1 — ARM AB: Q + FORWARD-BACKWARD SYMMETRIC (trục đối xứng
 * estimator, KHÁC sub-pixel AA-286, multi-baseline Z-285, anchor
 * Y-284, block-geometry X-283, aggregation W-282, span V-281,
 * shrinkage U-280, zoom T-279, timing S-278, kernel R-277,
 * aggregate 286 §14.2 (j),(q)). Nền Q nguyên vẹn (delay-0 +
 * stride-1, MIN_TRACKED 8, smoothed martingale-centered,
 * MART_Q=true trong run AB, mọi cờ arm khác false). Chỉ đổi
 * estimateTranslation: delta = (est(prev→curr) − est(curr→prev))/2
 * — cùng cặp frame đảo chiều, cùng block/trung vị nguyên mỗi chiều;
 * chiều ngược confidence <0,5 → giữ chiều xuôi. Bench offline
 * bench-287-new (GT shaky720): gap1 snap 11,63 → 9,35, drift
 * 14,7 → 11,6; gap2 tệ hơn (22,33 vs 18,44) — caveat PREREG-287.
 * Cờ TẮT = hành vi cũ. Preregister PREREG-287.
 */
export const STABILIZE_BIDIR_AB = false;
/**
 * Trung bình đối xứng hai chiều (đợt 287 P1): ((fwd.dx−bwd.dx)/2,
 * (fwd.dy−bwd.dy)/2); đầu vào không hữu hạn → giữ fwd. Thuần.
 */
export function stabilizeBidirAverage(
  fwd: { dx: number; dy: number },
  bwd: { dx: number; dy: number },
): { dx: number; dy: number } {
  if (!Number.isFinite(fwd.dx) || !Number.isFinite(fwd.dy) ||
      !Number.isFinite(bwd.dx) || !Number.isFinite(bwd.dy)) {
    return { dx: fwd.dx, dy: fwd.dy };
  }
  return { dx: (fwd.dx - bwd.dx) / 2, dy: (fwd.dy - bwd.dy) / 2 };
}
/**
 * Đợt 288 P1 — ARM AC: Q + SSD METRIC (trục metric khớp block,
 * KHÁC đối xứng estimator AB-287, sub-pixel AA-286, multi-baseline
 * Z-285, anchor Y-284, block-geometry X-283, aggregation W-282,
 * span V-281, shrinkage U-280, zoom T-279, timing S-278, kernel
 * R-277, aggregate 287 §14.2 (j),(q)). Nền Q nguyên vẹn (delay-0 +
 * stride-1, MIN_TRACKED 8, smoothed martingale-centered,
 * MART_Q=true trong run AC, mọi cờ arm khác false). Chỉ đổi
 * metric khớp block trong blockSad: SAD Σ|d| → SSD Σd²/16 (chia 16
 * chỉ đổi thang, không đổi argmin; cắt sớm vẫn đúng). Cùng block
 * 20×18/bán kính ±12/bàn cờ/trung vị nguyên. Bench offline
 * bench-288-new (GT shaky720): gap1 snap 11,63 → 9,01, drift
 * 14,7 → 8,8; gap2 18,44 → 9,92; gap5 tệ hơn (16,96 vs 11,71) —
 * caveat PREREG-288. meanBestSad đổi thang khi cờ bật (không
 * caller dùng ngưỡng trên nó). Cờ TẮT = hành vi cũ. Preregister
 * PREREG-288.
 */
export const STABILIZE_SSD_AC = false;
/**
 * Số hạng metric một pixel của arm AC (đợt 288 P1): SSD d²/16 khi
 * ssd bật, SAD |d| khi tắt; d không hữu hạn → 0. Thuần, để test khóa.
 */
export function stabilizePixelMetricTerm(d: number, ssd: boolean = STABILIZE_SSD_AC): number {
  if (!Number.isFinite(d)) return 0;
  return ssd ? (d * d) / 16 : Math.abs(d);
}
/**
 * Đợt 289 P1 — ARM AD: Q + LUCAS–KANADE PYRAMIDAL (trục estimator
 * dense optical flow, KHÁC metric khớp block AC-288, đối xứng
 * AB-287, sub-pixel AA-286, multi-baseline Z-285, anchor Y-284,
 * block-geometry X-283, aggregation W-282, span V-281, shrinkage
 * U-280, zoom T-279, timing S-278, kernel R-277, aggregate 288
 * §14.2 (j),(q)). Nền Q nguyên vẹn (delay-0 + stride-1,
 * MIN_TRACKED 8, smoothed martingale-centered, MART_Q=true trong
 * run AD, mọi cờ arm khác false). Chỉ đổi estimateTranslation:
 * block-matching SAD 5 block/trung vị nguyên → Lucas–Kanade toàn
 * cục 3 tầng (128×72→64×36→32×18, box 2×2), mỗi tầng ≤10 vòng
 * Gauss–Newton warp curr bilinear, gradient prev, margin
 * 12/scale, damping 1e-3; delta float kẹp ±maxShift. Bench
 * offline bench-289-c (GT shaky720): gap1 snap 11,63 → 4,57,
 * sparse7 8,42 → 5,77 px720; caveat tiền lệ estimator offline
 * không chuyển thành MAE browser trong PREREG-289. Cờ TẮT =
 * hành vi cũ. Preregister PREREG-289.
 */
export const STABILIZE_LK_AD = false;
/**
 * Đợt 290 P1 — ARM AE: Q + CORRECTION DEADBAND (trục shaping phi
 * tuyến của correction, KHÁC dense LK AD-289, metric AC-288, đối
 * xứng AB-287, sub-pixel AA-286, multi-baseline Z-285, anchor
 * Y-284, block-geometry X-283, aggregation W-282, span V-281,
 * shrinkage tuyến tính U-280, zoom T-279, timing S-278, kernel
 * R-277, aggregate 289 §14.2 (j),(q)). Nền Q nguyên vẹn (delay-0 +
 * stride-1, MIN_TRACKED 8, smoothed martingale-centered; nhánh AE
 * tự dùng smoothedMartingaleCentered như U/V/T, MART_Q=false trong
 * run AE, mọi cờ arm khác false). Chỉ đổi correction hiển thị theo
 * từng trục: |corr| < 0,2 px khổ ước lượng (2 px @720) → 0, ngược
 * lại giữ nguyên — correction nhỏ chủ yếu là nhiễu ước lượng/dự
 * đoán martingale, áp nó chỉ thêm resampling jitter; khác U ở chỗ
 * không co correction lớn. Bench offline bench-290d (GT shaky720):
 * dead2 gap1 snap 11,63 → 11,32, sparse7 8,42 → 8,15 px720
 * (m20140 tệ hơn nhẹ — caveat PREREG-290). Cờ TẮT = hành vi cũ.
 * Preregister PREREG-290.
 */
export const STABILIZE_DEADBAND_AE = false;
/** Ngưỡng deadband correction của arm AE (px khổ ước lượng, đợt 290 P1). */
export const STABILIZE_DEADBAND_AE_PX = 0.2;
/**
 * Smoothed sau deadband correction (đợt 290 P1): corr = sm − raw
 * theo từng trục, |corr| < deadband → sm = raw ở trục đó; deadband
 * không hợp lệ → 0 (giữ nguyên); sm/raw không hữu hạn → giữ sm.
 * Thuần, để unit test khóa.
 */
export function stabilizeDeadbandSmoothed(
  sm: { x: number; y: number },
  raw: { x: number; y: number },
  deadband: number = STABILIZE_DEADBAND_AE_PX,
): { x: number; y: number } {
  const d = typeof deadband === "number" && Number.isFinite(deadband) && deadband > 0 ? deadband : 0;
  if (!Number.isFinite(sm.x) || !Number.isFinite(sm.y) || !Number.isFinite(raw.x) || !Number.isFinite(raw.y)) {
    return { x: sm.x, y: sm.y };
  }
  return {
    x: Math.abs(sm.x - raw.x) < d ? raw.x : sm.x,
    y: Math.abs(sm.y - raw.y) < d ? raw.y : sm.y,
  };
}
/**
 * Đợt 291 P1 — ARM AF: Q + PHASE CORRELATION FFT (trục estimator
 * toàn cục tần số, KHÁC deadband shaping AE-290, dense LK AD-289,
 * metric AC-288, đối xứng AB-287, sub-pixel AA-286, multi-baseline
 * Z-285, anchor Y-284, block-geometry X-283, aggregation W-282,
 * span V-281, shrinkage U-280, zoom T-279, timing S-278, kernel
 * R-277, aggregate 290 §14.2 (j),(q)). Nền Q nguyên vẹn (delay-0 +
 * stride-1, MIN_TRACKED 8, smoothed martingale-centered,
 * MART_Q=true trong run AF, mọi cờ arm khác false). Chỉ đổi
 * estimateTranslation: block-matching SAD 5 block/trung vị nguyên
 * → phase correlation toàn khung (Hann, FFT 2D 128×128 pad từ
 * 128×72, cross-power chuẩn hoá pha, IFFT, đỉnh trong ±maxShift).
 * Bench offline bench-291 (GT shaky720): gap1 m20140 20,56 →
 * 16,28, snap 11,63 → 12,08 (tệ hơn — caveat PREREG-291);
 * sparse7 snap 8,42 = base. Cờ TẮT = hành vi cũ. Preregister
 * PREREG-291.
 */
export const STABILIZE_PHASE_AF = false;
/** FFT radix-2 tại chỗ trên mảng re/im độ dài lũy thừa 2 (đợt 291 P1). Thuần. */
export function stabilizeFft1d(re: Float64Array, im: Float64Array, inverse: boolean): void {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      const tr = re[i]; re[i] = re[j]; re[j] = tr;
      const ti = im[i]; im[i] = im[j]; im[j] = ti;
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = ((inverse ? 2 : -2) * Math.PI) / len;
    for (let i = 0; i < n; i += len) {
      for (let k = 0; k < len / 2; k++) {
        const wr = Math.cos(ang * k);
        const wi = Math.sin(ang * k);
        const a = i + k;
        const b = i + k + len / 2;
        const vr = re[b] * wr - im[b] * wi;
        const vi = re[b] * wi + im[b] * wr;
        re[b] = re[a] - vr;
        im[b] = im[a] - vi;
        re[a] += vr;
        im[a] += vi;
      }
    }
  }
  if (inverse) {
    for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
  }
}
/**
 * Phase correlation toàn khung (đợt 291 P1, arm AF): tìm (dx,dy)
 * nguyên khổ đầu vào sao cho curr(x,y) ≈ prev(x−dx, y−dy) — cùng
 * quy ước dấu với estimateTranslationOnce (bench-291 + unit test
 * xác minh). FFT vuông N = lũy thừa 2 nhỏ nhất ≥ max(w,h) (128 ở
 * khổ 128×72), cửa sổ Hann, cross-power B·conj(A)/|B·conj(A)|,
 * IFFT, đỉnh trong ±maxShift. Trả null khi đầu vào không hợp lệ /
 * đỉnh không hữu hạn (caller fallback block-matching). peak =
 * giá trị đỉnh tương quan pha (0..1 lý tưởng).
 */
export function stabilizePhaseTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
): { dx: number; dy: number; peak: number } | null {
  if (!prev || !curr || prev.length !== width * height || curr.length !== width * height ||
      width < 16 || height < 16 || !(maxShift >= 0)) {
    return null;
  }
  let n = 16;
  while (n < width || n < height) n <<= 1;
  const fft2 = (f: Float64Array | Uint8Array): { re: Float64Array; im: Float64Array } => {
    const re = new Float64Array(n * n);
    const im = new Float64Array(n * n);
    for (let y = 0; y < height; y++) {
      const wy = height > 1 ? 0.5 - 0.5 * Math.cos((2 * Math.PI * y) / (height - 1)) : 1;
      for (let x = 0; x < width; x++) {
        const wx = width > 1 ? 0.5 - 0.5 * Math.cos((2 * Math.PI * x) / (width - 1)) : 1;
        re[y * n + x] = f[y * width + x] * wx * wy;
      }
    }
    for (let y = 0; y < n; y++) {
      stabilizeFft1d(re.subarray(y * n, y * n + n), im.subarray(y * n, y * n + n), false);
    }
    const colRe = new Float64Array(n);
    const colIm = new Float64Array(n);
    for (let x = 0; x < n; x++) {
      for (let y = 0; y < n; y++) { colRe[y] = re[y * n + x]; colIm[y] = im[y * n + x]; }
      stabilizeFft1d(colRe, colIm, false);
      for (let y = 0; y < n; y++) { re[y * n + x] = colRe[y]; im[y * n + x] = colIm[y]; }
    }
    return { re, im };
  };
  const a = fft2(prev);
  const b = fft2(curr);
  const re = new Float64Array(n * n);
  const im = new Float64Array(n * n);
  for (let k = 0; k < n * n; k++) {
    const cr = b.re[k] * a.re[k] + b.im[k] * a.im[k];
    const ci = b.im[k] * a.re[k] - b.re[k] * a.im[k];
    const mag = Math.hypot(cr, ci);
    if (mag > 0) { re[k] = cr / mag; im[k] = ci / mag; }
  }
  for (let y = 0; y < n; y++) {
    stabilizeFft1d(re.subarray(y * n, y * n + n), im.subarray(y * n, y * n + n), true);
  }
  const colRe = new Float64Array(n);
  const colIm = new Float64Array(n);
  for (let x = 0; x < n; x++) {
    for (let y = 0; y < n; y++) { colRe[y] = re[y * n + x]; colIm[y] = im[y * n + x]; }
    stabilizeFft1d(colRe, colIm, true);
    for (let y = 0; y < n; y++) { re[y * n + x] = colRe[y]; im[y * n + x] = colIm[y]; }
  }
  const r = Math.min(Math.floor(maxShift), Math.floor(n / 2) - 1);
  let best = -Infinity;
  let bdx = 0;
  let bdy = 0;
  for (let dy = -r; dy <= r; dy++) {
    for (let dx = -r; dx <= r; dx++) {
      const v = re[(((dy + n) % n) * n) + ((dx + n) % n)];
      if (v > best) { best = v; bdx = dx; bdy = dy; }
    }
  }
  if (!Number.isFinite(best)) return null;
  return { dx: bdx, dy: bdy, peak: best };
}
/**
 * Đợt 292 P1 — ARM AG: DoG HIGH-PASS REPRESENTATION (trục biểu diễn
 * ảnh, KHÁC aggregation/span/shrinkage/zoom/crop/timing/kernel/
 * block-geometry/anchor/multi-baseline/sub-pixel/đối xứng/metric/
 * dense-LK/deadband/phase-correlation). Nền Q nguyên vẹn; chỉ đổi
 * đầu vào estimateTranslation: luma thô → f − boxblur9×9(f) + 128
 * (bán kính 4, blur tách trục, biên cắt gọn chia theo số mẫu thật
 * như bench-292), block-matching SAD/trung vị nguyên vẹn trên ảnh
 * high-pass. Lý do: SAD luma thô bị chi phối bởi thành phần tần
 * thấp không mang thông tin dịch chuyển sắc; trừ trung bình cục bộ
 * giữ cạnh/texture tần cao, cực tiểu SAD sắc hơn, bất biến lệch
 * sáng cục bộ. Bench offline bench-292 (GT shaky720): gap1 snap
 * 11,63 → 9,61, m20140 20,56 → 16,34; sparse7 snap 8,42 = base,
 * m 9,03 → 8,97. CAVEAT (PREREG-292): r=4 là điểm tốt duy nhất
 * trong sweep bán kính (r=3/5/6 tệ hơn base gap1) — nguy cơ
 * overfit fixture. Cờ TẮT = hành vi cũ. Preregister PREREG-292.
 */
export const STABILIZE_DOG_AG = false;
export const STABILIZE_DOG_AG_RADIUS = 4;
/**
 * Đợt 293 P1 — ARM AH: ECC SIMILARITY MOTION MODEL (trục mô hình
 * chuyển động tham số, KHÁC aggregation/span/shrinkage/zoom/timing/
 * kernel/block-geometry/anchor/multi-baseline/sub-pixel/đối xứng/
 * metric/dense-LK-translation-only/deadband/phase-correlation/DoG).
 * Nền Q nguyên vẹn; chỉ đổi estimateTranslation: block-matching SAD
 * trung vị nguyên → ECC Gauss–Newton mô hình similarity 4 tham số
 * (tx,ty,theta,scale−1) trên ảnh downsample 2×2 (128×72→64×36),
 * margin 6, ≤15 vòng, damping 1e-3, gradient prev; chỉ lấy (tx,ty)
 * ×2 về khổ ước lượng, theta/scale là tham số phụ hấp thụ xoay/zoom
 * của shake. Bench offline bench-293b (GT shaky720): gap1 snap
 * 11,63 → 5,18, m20140 20,56 → 7,16; sparse7 8,42 → 6,52; tốt hơn
 * base mọi gap 2/3/5. CAVEAT (PREREG-293): tiền lệ AD LK dense
 * offline tốt nhưng browser bác. Cờ TẮT = hành vi cũ.
 */
export const STABILIZE_ECC_AH = false;
/**
 * ECC similarity (đợt 293 P1): tìm (dx,dy) khổ đầu vào sao cho
 * curr(x+dx−theta·(y−cy)+s·(x−cx), y+dy+theta·(x−cx)+s·(y−cy))
 * ≈ prev(x,y) ở khổ downsample — cùng quy ước dấu bench-293b xác
 * minh trên GT. Trả null khi đầu vào không hợp lệ / hệ suy biến /
 * kết quả không hữu hạn (caller fallback block-matching).
 */
export function stabilizeEccSimilarityTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
): { dx: number; dy: number; theta: number; scale: number; meanAbsResidual: number } | null {
  if (!prev || !curr || prev.length !== width * height || curr.length !== width * height ||
      width < 32 || height < 32) {
    return null;
  }
  const factor = width >= 64 && height >= 64 ? 2 : 1;
  const w = Math.floor(width / factor);
  const h = Math.floor(height / factor);
  const down = (f: Float64Array | Uint8Array): Float64Array => {
    if (factor === 1) return Float64Array.from(f);
    const o = new Float64Array(w * h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = 2 * y * width + 2 * x;
        o[y * w + x] = (f[i] + f[i + 1] + f[i + width] + f[i + width + 1]) / 4;
      }
    }
    return o;
  };
  const p = down(prev);
  const c = down(curr);
  const margin = 6;
  if (w <= 2 * margin || h <= 2 * margin) return null;
  const gx = new Float64Array(w * h);
  const gy = new Float64Array(w * h);
  for (let y = 0; y < h; y++) {
    const ym = Math.max(0, y - 1) * w;
    const yp = Math.min(h - 1, y + 1) * w;
    for (let x = 0; x < w; x++) {
      const xm = Math.max(0, x - 1);
      const xp = Math.min(w - 1, x + 1);
      gx[y * w + x] = (p[y * w + xp] - p[y * w + xm]) / (xp - xm);
      gy[y * w + x] = (p[yp + x] - p[ym + x]) / ((yp - ym) / w);
    }
  }
  const par = [0, 0, 0, 0];
  const cx = w / 2;
  const cy = h / 2;
  let meanAbsResidual = 0;
  for (let iter = 0; iter < 15; iter++) {
    const a: number[][] = Array.from({ length: 4 }, () => [0, 0, 0, 0, 0]);
    let sAbs = 0;
    let n = 0;
    for (let y = margin; y < h - margin; y++) {
      for (let x = margin; x < w - margin; x++) {
        const ux = x - cx;
        const uy = y - cy;
        const sx = x + par[0] - par[2] * uy + par[3] * ux;
        const sy = y + par[1] + par[2] * ux + par[3] * uy;
        if (sx < 0 || sy < 0 || sx >= w - 1 || sy >= h - 1) continue;
        const x0 = Math.floor(sx);
        const y0 = Math.floor(sy);
        const fx = sx - x0;
        const fy = sy - y0;
        const ii = y0 * w + x0;
        const warped = c[ii] * (1 - fx) * (1 - fy) + c[ii + 1] * fx * (1 - fy) +
          c[ii + w] * (1 - fx) * fy + c[ii + w + 1] * fx * fy;
        const idx = y * w + x;
        const it = warped - p[idx];
        const j = [gx[idx], gy[idx], -gx[idx] * uy + gy[idx] * ux, gx[idx] * ux + gy[idx] * uy];
        for (let r = 0; r < 4; r++) {
          for (let cc = 0; cc < 4; cc++) a[r][cc] += j[r] * j[cc];
          a[r][4] += j[r] * -it;
        }
        sAbs += Math.abs(it);
        n++;
      }
    }
    if (n === 0) return null;
    meanAbsResidual = sAbs / n;
    for (let r = 0; r < 4; r++) a[r][r] += 1e-3;
    for (let col = 0; col < 4; col++) {
      let piv = col;
      for (let r = col; r < 4; r++) if (Math.abs(a[r][col]) > Math.abs(a[piv][col])) piv = r;
      const tmp = a[col]; a[col] = a[piv]; a[piv] = tmp;
      if (a[col][col] === 0 || !Number.isFinite(a[col][col])) return null;
      for (let r = 0; r < 4; r++) {
        if (r === col) continue;
        const f = a[r][col] / a[col][col];
        for (let k = col; k < 5; k++) a[r][k] -= f * a[col][k];
      }
    }
    let mx = 0;
    for (let r = 0; r < 4; r++) {
      const step = a[r][4] / a[r][r];
      if (!Number.isFinite(step)) return null;
      par[r] += step;
      mx = Math.max(mx, Math.abs(step));
    }
    if (mx < 0.001) break;
  }
  if (!par.every(Number.isFinite)) return null;
  return {
    dx: par[0] * factor,
    dy: par[1] * factor,
    theta: par[2],
    scale: 1 + par[3],
    meanAbsResidual,
  };
}
/**
 * Đợt 294 P1 — ARM AI: HARRIS SPARSE FEATURE TRACKING (trục điểm
 * đặc trưng thưa, KHÁC aggregation/span/shrinkage/zoom/timing/
 * kernel/block-geometry/anchor/multi-baseline/sub-pixel/đối xứng/
 * metric/dense-LK/deadband/phase-correlation/DoG/similarity-ECC).
 * Nền Q nguyên vẹn; chỉ đổi estimateTranslation: block-matching SAD
 * trung vị 5 block cố định → điểm Harris top-40 trên prev (structure
 * tensor 3×3, k=0,04, NMS 5×5, cách nhau ≥6px, margin 16), mỗi điểm
 * patch 9×9 SAD tìm ±12 trên curr, gộp trung bình inlier quanh trung
 * vị (±1px). Bench offline bench-294/294b (GT shaky720): gap1 snap
 * 11,63 → 9,51, m20140 20,56 → 14,41; tốt hơn base mọi gap.
 * CAVEAT (PREREG-294): tiền lệ AD/AH offline tốt, browser bác.
 * Cờ TẮT = hành vi cũ.
 */
export const STABILIZE_HARRIS_AI = false;
/**
 * Harris sparse translation (đợt 294 P1): tìm (dx,dy) khổ đầu vào sao
 * cho curr(x+dx, y+dy) ≈ prev(x,y) tại các điểm góc Harris của prev —
 * cùng quy ước dấu block-matching (bench-294 xác minh trên GT). Trả
 * null khi đầu vào không hợp lệ / <4 điểm góc (caller fallback).
 */
export function stabilizeHarrisTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
): { dx: number; dy: number; pointsUsed: number; meanBestSad: number } | null {
  if (!prev || !curr || prev.length !== width * height || curr.length !== width * height ||
      width < 48 || height < 48) {
    return null;
  }
  const patchR = 4;
  const margin = patchR + maxShift;
  if (width <= 2 * margin || height <= 2 * margin) return null;
  const resp = new Float64Array(width * height);
  for (let y = 2; y < height - 2; y++) {
    for (let x = 2; x < width - 2; x++) {
      let sxx = 0, syy = 0, sxy = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const k = (y + dy) * width + x + dx;
          const gx = (prev[k + 1] - prev[k - 1]) / 2;
          const gy = (prev[k + width] - prev[k - width]) / 2;
          sxx += gx * gx; syy += gy * gy; sxy += gx * gy;
        }
      }
      const det = sxx * syy - sxy * sxy;
      const tr = sxx + syy;
      resp[y * width + x] = det - 0.04 * tr * tr;
    }
  }
  const cand: Array<[number, number, number]> = [];
  for (let y = margin; y < height - margin; y++) {
    for (let x = margin; x < width - margin; x++) {
      const r = resp[y * width + x];
      if (r <= 0) continue;
      let isMax = true;
      for (let dy = -2; dy <= 2 && isMax; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          if (!dx && !dy) continue;
          if (resp[(y + dy) * width + x + dx] > r) { isMax = false; break; }
        }
      }
      if (isMax) cand.push([r, x, y]);
    }
  }
  cand.sort((a, b) => b[0] - a[0]);
  const pts: Array<[number, number]> = [];
  for (const [, x, y] of cand) {
    if (pts.some((q) => Math.abs(q[0] - x) < 6 && Math.abs(q[1] - y) < 6)) continue;
    pts.push([x, y]);
    if (pts.length >= 40) break;
  }
  if (pts.length < 4) return null;
  const vecs: Array<[number, number, number]> = [];
  for (const [x, y] of pts) {
    let best = Infinity, bdx = 0, bdy = 0;
    for (let dy = -maxShift; dy <= maxShift; dy++) {
      for (let dx = -maxShift; dx <= maxShift; dx++) {
        let s = 0;
        for (let yy = -patchR; yy <= patchR; yy++) {
          const pr = (y + yy) * width + x;
          const cr = (y + yy + dy) * width + x + dx;
          for (let xx = -patchR; xx <= patchR; xx++) s += Math.abs(curr[cr + xx] - prev[pr + xx]);
        }
        if (s < best) { best = s; bdx = dx; bdy = dy; }
      }
    }
    vecs.push([bdx, bdy, best / ((2 * patchR + 1) * (2 * patchR + 1))]);
  }
  const median = (v: number[]): number => {
    const s = [...v].sort((a, b) => a - b);
    const m = s.length >> 1;
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  };
  const mx = median(vecs.map((a) => a[0]));
  const my = median(vecs.map((a) => a[1]));
  const inl = vecs.filter((a) => Math.abs(a[0] - mx) <= 1 && Math.abs(a[1] - my) <= 1);
  const use = inl.length ? inl : vecs;
  return {
    dx: use.reduce((s, a) => s + a[0], 0) / use.length,
    dy: use.reduce((s, a) => s + a[1], 0) / use.length,
    pointsUsed: use.length,
    meanBestSad: use.reduce((s, a) => s + a[2], 0) / use.length,
  };
}
/**
 * Đợt 295 P1 — ARM AJ: CENSUS-TRANSFORM BLOCK MATCHING (trục biểu
 * diễn census, KHÁC aggregation/span/shrinkage/zoom/timing/kernel/
 * block-geometry/anchor/multi-baseline/sub-pixel/đối xứng/metric/
 * dense-LK/deadband/phase-correlation/DoG/similarity-ECC/Harris).
 * Nền Q nguyên vẹn; chỉ đổi estimateTranslation: mỗi pixel → chuỗi
 * bit census 5×5 (24 bit, bit=1 nếu láng giềng < tâm, biên kẹp chỉ
 * số), block-matching 5 block bàn cờ 20×18 như cũ nhưng cost =
 * tổng khoảng Hamming thay SAD luma, gộp trung vị + confidence
 * agree/blocks như cũ. Bench offline bench-295/295b (GT shaky720):
 * gap1 snap 11,63 → 7,51, m20140 20,56 → 13,94; sparse7 ngang
 * base; gap2/3/5 tệ hơn base (caveat PREREG-295, tiền lệ
 * AD/AH/AI offline tốt, browser bác). Cờ TẮT = hành vi cũ.
 */
export const STABILIZE_CENSUS_AJ = false;

/**
 * Đợt 296 P1 — ARM AK: Q + Haar wavelet detail (trục subband
 * wavelet). Nền Q nguyên vẹn; chỉ đổi estimateTranslation: cost
 * block = SAD luma + 0,5*(|ΔLH| + |ΔHL|) trên chi tiết Haar ký
 * dấu 2×2 (bench-296/296b: gap1 snap 11,63 → 9,10, m20140
 * 20,56 → 13,44; sparse7 ngang; gap2/3/5 ngang/tệ hơn — caveat
 * PREREG-296, tiền lệ AD/AH/AI/AJ offline tốt, browser bác).
 * Cờ TẮT = hành vi cũ.
 */
export const STABILIZE_HAAR_AK = false;

/**
 * Đợt 297 P1 — ARM AL: Q + RESIDUAL FOREGROUND MASKING (trục mặt
 * nạ tiền cảnh/occlusion theo residual, KHÁC aggregation W — lọc
 * theo chất lượng khớp photometric chứ không theo đồng thuận
 * vector; SAD/metric giữ nguyên). Nền Q nguyên vẹn; chỉ đổi
 * estimateTranslation: block-matching SAD 5 block bàn cờ như cũ,
 * loại block có bestSad/pixel > 1,1 × trung vị bestSad/pixel
 * (tiền cảnh chuyển động độc lập/occlusion), còn <2 block thì
 * dùng tất cả, gộp trung vị như cũ (bench-297/297b: gap1 snap
 * 11,63 → 6,85, m20140 20,56 → 15,77; sparse7 ngang; gap3/5
 * ngang base — caveat PREREG-297, tiền lệ AD/AH/AI/AJ/AK
 * offline tốt, browser bác). Cờ TẮT = hành vi cũ.
 */
export const STABILIZE_FGMASK_AL = false;
export const STABILIZE_FGMASK_AL_RATIO = 1.1;
/**
 * Residual-foreground-masking block-matching translation (đợt
 * 297 P1): cùng lưới block bàn cờ + SAD + trung vị như
 * estimateTranslationOnce, chỉ lọc block residual cao trước khi
 * gộp — cùng quy ước dấu (bench-297 xác minh trên GT). Trả null
 * khi đầu vào không hợp lệ (caller fallback block cũ).
 */
export function stabilizeFgMaskTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): { dx: number; dy: number; confidence: number; blocksUsed: number; meanBestSad: number } | null {
  if (
    !prev ||
    !curr ||
    prev.length !== width * height ||
    curr.length !== width * height ||
    width < 2 * maxShift + blockW ||
    height < 2 * maxShift + blockH
  ) {
    return null;
  }
  const dxs: number[] = [];
  const dys: number[] = [];
  const costs: number[] = [];
  let blockRow = 0;
  for (let by = maxShift; by + blockH <= height - maxShift; by += blockH, blockRow++) {
    let blockCol = 0;
    for (let bx = maxShift; bx + blockW <= width - maxShift; bx += blockW, blockCol++) {
      if ((blockRow + blockCol) % 2 === 1) continue;
      let best = Infinity;
      let bestDx = 0;
      let bestDy = 0;
      for (let dy = -maxShift; dy <= maxShift; dy++) {
        for (let dx = -maxShift; dx <= maxShift; dx++) {
          let s = 0;
          for (let y = 0; y < blockH && s < best; y++) {
            const pr = (by + y) * width + bx;
            const cr = (by + y + dy) * width + bx + dx;
            for (let x = 0; x < blockW; x++) {
              s += Math.abs(curr[cr + x] - prev[pr + x]);
              if (s >= best) break;
            }
          }
          if (s < best) {
            best = s;
            bestDx = dx;
            bestDy = dy;
          }
        }
      }
      dxs.push(bestDx);
      dys.push(bestDy);
      costs.push(best / (blockW * blockH));
    }
  }
  if (dxs.length === 0) return null;
  const medCost = median(costs);
  const keep: number[] = [];
  for (let i = 0; i < dxs.length; i++) {
    if (costs[i] <= medCost * STABILIZE_FGMASK_AL_RATIO) keep.push(i);
  }
  const use = keep.length >= 2 ? keep : dxs.map((_, i) => i);
  const mdx = median(use.map((i) => dxs[i]));
  const mdy = median(use.map((i) => dys[i]));
  let agree = 0;
  let costSum = 0;
  for (const i of use) {
    if (Math.abs(dxs[i] - mdx) <= 1 && Math.abs(dys[i] - mdy) <= 1) agree++;
    costSum += costs[i];
  }
  return {
    dx: mdx,
    dy: mdy,
    confidence: agree / use.length,
    blocksUsed: use.length,
    meanBestSad: costSum / use.length,
  };
}
/**
 * Đợt 298 P1 — ARM AM: Q + MEDIAN-PREFILTER AUXILIARY CHANNEL
 * (trục bộ lọc trung vị phi tuyến / order-statistic, KHÁC DoG
 * tuyến tính AG, census AJ, Haar AK, mặt nạ residual AL). Nền Q
 * nguyên vẹn; chỉ đổi estimateTranslation: cost block = SAD luma
 * + 1,0 × SAD(median3×3(luma)) trên cùng 5 block bàn cờ 20×18,
 * gộp trung vị như cũ (bench-298/298b: gap1 snap 11,63 → 9,10,
 * m20140 20,56 → 15,70; sparse7 ngang; gap2/3 ngang base, gap5
 * tốt hơn — caveat PREREG-298, tiền lệ AD/AH/AI/AJ/AK/AL
 * offline tốt, browser bác; median-only offline rất tệ nên kênh
 * median chỉ là kênh phụ cộng thêm). Cờ TẮT = hành vi cũ.
 */
export const STABILIZE_MEDFILT_AM = false;
export const STABILIZE_MEDFILT_AM_WEIGHT = 1;
/** Median 3×3 (biên kẹp chỉ số). Thuần; null khi đầu vào hỏng. */
export function stabilizeMedian3(
  src: Float64Array | Uint8Array,
  width: number,
  height: number,
): Float64Array | null {
  if (!src || src.length !== width * height || width < 3 || height < 3) {
    return null;
  }
  const out = new Float64Array(width * height);
  const v = new Array<number>(9);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let n = 0;
      for (let dy = -1; dy <= 1; dy++) {
        const yy = Math.min(height - 1, Math.max(0, y + dy));
        for (let dx = -1; dx <= 1; dx++) {
          const xx = Math.min(width - 1, Math.max(0, x + dx));
          v[n++] = src[yy * width + xx];
        }
      }
      out[y * width + x] = median(v);
    }
  }
  return out;
}
/**
 * Median-auxiliary-channel block-matching translation (đợt 298
 * P1): cùng lưới block bàn cờ + trung vị như
 * estimateTranslationOnce, cost = SAD luma + trọng số × SAD
 * kênh median3×3 — cùng quy ước dấu (bench-298 xác minh trên
 * GT). Trả null khi đầu vào không hợp lệ (caller fallback block
 * cũ). meanBestSad = cost trung bình/pixel (2 kênh).
 */
export function stabilizeMedFiltTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): { dx: number; dy: number; confidence: number; blocksUsed: number; meanBestSad: number } | null {
  if (
    !prev ||
    !curr ||
    prev.length !== width * height ||
    curr.length !== width * height ||
    width < 2 * maxShift + blockW ||
    height < 2 * maxShift + blockH
  ) {
    return null;
  }
  const pMed = stabilizeMedian3(prev, width, height);
  const cMed = stabilizeMedian3(curr, width, height);
  if (!pMed || !cMed) return null;
  const wgt = STABILIZE_MEDFILT_AM_WEIGHT;
  const dxs: number[] = [];
  const dys: number[] = [];
  let costSum = 0;
  let blocks = 0;
  let blockRow = 0;
  for (let by = maxShift; by + blockH <= height - maxShift; by += blockH, blockRow++) {
    let blockCol = 0;
    for (let bx = maxShift; bx + blockW <= width - maxShift; bx += blockW, blockCol++) {
      if ((blockRow + blockCol) % 2 === 1) continue;
      let best = Infinity;
      let bestDx = 0;
      let bestDy = 0;
      for (let dy = -maxShift; dy <= maxShift; dy++) {
        for (let dx = -maxShift; dx <= maxShift; dx++) {
          let s = 0;
          for (let y = 0; y < blockH && s < best; y++) {
            const pr = (by + y) * width + bx;
            const cr = (by + y + dy) * width + bx + dx;
            for (let x = 0; x < blockW; x++) {
              s +=
                Math.abs(curr[cr + x] - prev[pr + x]) +
                wgt * Math.abs(cMed[cr + x] - pMed[pr + x]);
              if (s >= best) break;
            }
          }
          if (s < best) {
            best = s;
            bestDx = dx;
            bestDy = dy;
          }
        }
      }
      dxs.push(bestDx);
      dys.push(bestDy);
      costSum += best / (blockW * blockH);
      blocks++;
    }
  }
  if (blocks === 0) return null;
  const mdx = median(dxs);
  const mdy = median(dys);
  let agree = 0;
  for (let i = 0; i < blocks; i++) {
    if (Math.abs(dxs[i] - mdx) <= 1 && Math.abs(dys[i] - mdy) <= 1) agree++;
  }
  return {
    dx: mdx,
    dy: mdy,
    confidence: agree / blocks,
    blocksUsed: blocks,
    meanBestSad: costSum / blocks,
  };
}
/**
 * Đợt 299 P1 — ARM AN: Q + SGM SPATIAL-COHERENCE REGULARIZATION
 * (trục điều hòa nhất quán không gian trên cost volume /
 * semi-global matching, KHÁC gộp sau chọn W, lọc residual AL,
 * metric/biểu diễn AC/AG/AJ/AK/AM, hình học block X). Nền Q
 * nguyên vẹn; chỉ đổi estimateTranslation: cost volume SAD
 * đầy đủ mỗi block trong 5 block bàn cờ 20×18, chọn chuỗi
 * vector tối thiểu Σ SAD_b(d_b) + 200·Σ|d_b − d_{b−1}|_L1 bằng
 * DP chuỗi chính xác (distance transform L1 tách trục), rồi
 * gộp trung vị như cũ (bench-299/299b: gap1 snap 11,63 →
 * 11,13, m20140 20,56 → 18,43; gap2 18,44/21,38 →
 * 9,66/12,73; sparse7 ngang — caveat PREREG-299: λ nhạy không
 * đơn điệu, tiền lệ AD/AH/AI/AJ/AK/AL/AM offline tốt browser
 * bác). Cờ TẮT = hành vi cũ.
 */
export const STABILIZE_SGM_AN = false;
export const STABILIZE_SGM_AN_LAMBDA = 200;
/**
 * Distance transform L1 2D tách trục: out[y][x] = min over
 * (px,py) của dp[py][px] + lambda·(|x−px| + |y−py|), kèm argmin
 * phẳng py*size+px. Thuần; tương đương brute-force (test 299).
 */
export function stabilizeSgmDistanceTransform(
  dp: Float64Array,
  size: number,
  lambda: number,
): { values: Float64Array; argmin: Int32Array } {
  const tmp = new Float64Array(size * size);
  const tmpArg = new Int32Array(size * size);
  for (let y = 0; y < size; y++) {
    const row = y * size;
    for (let x = 0; x < size; x++) {
      tmp[row + x] = dp[row + x];
      tmpArg[row + x] = row + x;
    }
    for (let x = 1; x < size; x++) {
      const cand = tmp[row + x - 1] + lambda;
      if (cand < tmp[row + x]) {
        tmp[row + x] = cand;
        tmpArg[row + x] = tmpArg[row + x - 1];
      }
    }
    for (let x = size - 2; x >= 0; x--) {
      const cand = tmp[row + x + 1] + lambda;
      if (cand < tmp[row + x]) {
        tmp[row + x] = cand;
        tmpArg[row + x] = tmpArg[row + x + 1];
      }
    }
  }
  const values = new Float64Array(size * size);
  const argmin = new Int32Array(size * size);
  for (let x = 0; x < size; x++) {
    for (let y = 0; y < size; y++) {
      values[y * size + x] = tmp[y * size + x];
      argmin[y * size + x] = tmpArg[y * size + x];
    }
    for (let y = 1; y < size; y++) {
      const cand = values[(y - 1) * size + x] + lambda;
      if (cand < values[y * size + x]) {
        values[y * size + x] = cand;
        argmin[y * size + x] = argmin[(y - 1) * size + x];
      }
    }
    for (let y = size - 2; y >= 0; y--) {
      const cand = values[(y + 1) * size + x] + lambda;
      if (cand < values[y * size + x]) {
        values[y * size + x] = cand;
        argmin[y * size + x] = argmin[(y + 1) * size + x];
      }
    }
  }
  return { values, argmin };
}
/**
 * SGM chain-DP block-matching translation (đợt 299 P1): cùng
 * lưới block bàn cờ + trung vị như estimateTranslationOnce,
 * vector mỗi block chọn jointly qua DP chuỗi λ=200 L1 — cùng
 * quy ước dấu (bench-299 xác minh trên GT). Trả null khi đầu
 * vào không hợp lệ (caller fallback block cũ). meanBestSad =
 * SAD dữ liệu trung bình/pixel tại vector đã chọn.
 */
export function stabilizeSgmTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): { dx: number; dy: number; confidence: number; blocksUsed: number; meanBestSad: number } | null {
  if (
    !prev ||
    !curr ||
    prev.length !== width * height ||
    curr.length !== width * height ||
    width < 2 * maxShift + blockW ||
    height < 2 * maxShift + blockH
  ) {
    return null;
  }
  const blocks: Array<[number, number]> = [];
  let blockRow = 0;
  for (let by = maxShift; by + blockH <= height - maxShift; by += blockH, blockRow++) {
    let blockCol = 0;
    for (let bx = maxShift; bx + blockW <= width - maxShift; bx += blockW, blockCol++) {
      if ((blockRow + blockCol) % 2 === 1) continue;
      blocks.push([bx, by]);
    }
  }
  if (blocks.length === 0) return null;
  const size = 2 * maxShift + 1;
  const costs: Float64Array[] = blocks.map(([bx, by]) => {
    const arr = new Float64Array(size * size);
    for (let dy = -maxShift; dy <= maxShift; dy++) {
      for (let dx = -maxShift; dx <= maxShift; dx++) {
        let s = 0;
        for (let y = 0; y < blockH; y++) {
          const pr = (by + y) * width + bx;
          const cr = (by + y + dy) * width + bx + dx;
          for (let x = 0; x < blockW; x++) {
            s += Math.abs(curr[cr + x] - prev[pr + x]);
          }
        }
        arr[(dy + maxShift) * size + dx + maxShift] = s;
      }
    }
    return arr;
  });
  let dp = Float64Array.from(costs[0]);
  const backs: Int32Array[] = [];
  for (let b = 1; b < blocks.length; b++) {
    const { values, argmin } = stabilizeSgmDistanceTransform(dp, size, STABILIZE_SGM_AN_LAMBDA);
    const ndp = new Float64Array(size * size);
    for (let k = 0; k < size * size; k++) ndp[k] = values[k] + costs[b][k];
    dp = ndp;
    backs.push(argmin);
  }
  let cur = 0;
  for (let k = 1; k < size * size; k++) {
    if (dp[k] < dp[cur]) cur = k;
  }
  const chosen = new Array<number>(blocks.length);
  for (let b = blocks.length - 1; b >= 0; b--) {
    chosen[b] = cur;
    if (b > 0) cur = backs[b - 1][cur];
  }
  const dxs = chosen.map((k) => (k % size) - maxShift);
  const dys = chosen.map((k) => Math.floor(k / size) - maxShift);
  const mdx = median(dxs);
  const mdy = median(dys);
  let agree = 0;
  let costSum = 0;
  for (let b = 0; b < blocks.length; b++) {
    if (Math.abs(dxs[b] - mdx) <= 1 && Math.abs(dys[b] - mdy) <= 1) agree++;
    costSum += costs[b][chosen[b]] / (blockW * blockH);
  }
  return {
    dx: mdx,
    dy: mdy,
    confidence: agree / blocks.length,
    blocksUsed: blocks.length,
    meanBestSad: costSum / blocks.length,
  };
}
/**
 * Đợt 301 P1 — ARM AP: Q + DIVISIVE NORMALIZATION r=8 eps=10
 * scale=32 (trục chuẩn hóa tương phản cục bộ phi tuyến, KHÁC
 * lọc tuyến tính AG/AK/AM, hướng gradient AO, census AJ,
 * metric AC, SGM AN, ECC AH). Nền Q nguyên vẹn; chỉ đổi
 * estimateTranslation: dn(x)=128+32·(x−mean17x17(x))/
 * (std17x17(x)+10) cả hai khung rồi block-matching SAD cũ
 * (bench-301/301b/301c: gap1 snap 11,63 → 9,61, m20140
 * 20,56 → 16,66; gap2 18,44/21,38 → 10,82/13,49 — caveat
 * PREREG-301, r nhạy + tiền lệ offline tốt browser bác).
 * Cờ TẮT = hành vi cũ.
 */
export const STABILIZE_DIVNORM_AP = false;
export const STABILIZE_DIVNORM_AP_RADIUS = 8;
export const STABILIZE_DIVNORM_AP_EPS = 10;
export const STABILIZE_DIVNORM_AP_SCALE = 32;
/** Chuẩn hóa chia cục bộ (ảnh tích phân). Thuần; null khi hỏng. */
export function stabilizeDivNormFrame(
  src: Float64Array | Uint8Array,
  width: number,
  height: number,
  radius: number = STABILIZE_DIVNORM_AP_RADIUS,
  eps: number = STABILIZE_DIVNORM_AP_EPS,
  scale: number = STABILIZE_DIVNORM_AP_SCALE,
): Float64Array | null {
  if (!src || src.length !== width * height || width < 3 || height < 3) {
    return null;
  }
  const r = Number.isFinite(radius) && radius > 0 ? Math.floor(radius) : 0;
  const e = Number.isFinite(eps) && eps > 0 ? eps : 10;
  const s = Number.isFinite(scale) && scale > 0 ? scale : 32;
  const iw = width + 1;
  const sum = new Float64Array(iw * (height + 1));
  const sum2 = new Float64Array(iw * (height + 1));
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const v = src[y * width + x];
      const k = (y + 1) * iw + x + 1;
      sum[k] = v + sum[k - iw] + sum[k - 1] - sum[k - iw - 1];
      sum2[k] = v * v + sum2[k - iw] + sum2[k - 1] - sum2[k - iw - 1];
    }
  }
  const box = (a: Float64Array, x0: number, y0: number, x1: number, y1: number): number =>
    a[y1 * iw + x1] - a[y0 * iw + x1] - a[y1 * iw + x0] + a[y0 * iw + x0];
  const out = new Float64Array(width * height);
  for (let y = 0; y < height; y++) {
    const y0 = Math.max(0, y - r);
    const y1 = Math.min(height, y + r + 1);
    for (let x = 0; x < width; x++) {
      const x0 = Math.max(0, x - r);
      const x1 = Math.min(width, x + r + 1);
      const n = (x1 - x0) * (y1 - y0);
      const mean = box(sum, x0, y0, x1, y1) / n;
      const variance = Math.max(0, box(sum2, x0, y0, x1, y1) / n - mean * mean);
      out[y * width + x] = 128 + ((src[y * width + x] - mean) / (Math.sqrt(variance) + e)) * s;
    }
  }
  return out;
}
/**
 * Đợt 302 P1 — ARM AQ: Q + MORPHOLOGICAL GRADIENT AUX w=1
 * (trục toán tử hình thái học thứ tự dilate−erode range 3×3,
 * KHÁC lọc tuyến tính AG/AK, median AM, hướng gradient AO,
 * census AJ, chuẩn hóa chia AP, metric AC, SGM AN, ECC AH).
 * Nền Q nguyên vẹn; chỉ đổi estimateTranslation: cost block
 * = SAD luma + 1·Σ|Δ(max3×3−min3×3)|, cùng 5 block bàn cờ
 * 20×18, gộp trung vị như cũ (bench-302/302b: gap1 snap
 * 11,63 → 9,10, m20140 20,56 → 14,52; gap5 11,71/17,69 →
 * 10,15/12,11 — caveat PREREG-302, tiền lệ offline tốt
 * browser bác + mg nhạy nhiễu xung). Cờ TẮT = hành vi cũ.
 */
export const STABILIZE_MORPHGRAD_AQ = false;
export const STABILIZE_MORPHGRAD_AQ_WEIGHT = 1;
/** Gradient hình thái max3×3−min3×3 (biên kẹp). Thuần; null khi hỏng. */
export function stabilizeMorphGradFrame(
  src: Float64Array | Uint8Array,
  width: number,
  height: number,
): Float64Array | null {
  if (!src || src.length !== width * height || width < 3 || height < 3) {
    return null;
  }
  const out = new Float64Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let mx = -Infinity;
      let mn = Infinity;
      for (let dy = -1; dy <= 1; dy++) {
        const yy = Math.min(height - 1, Math.max(0, y + dy));
        for (let dx = -1; dx <= 1; dx++) {
          const xx = Math.min(width - 1, Math.max(0, x + dx));
          const v = src[yy * width + xx];
          if (v > mx) mx = v;
          if (v < mn) mn = v;
        }
      }
      out[y * width + x] = mx - mn;
    }
  }
  return out;
}
/**
 * Morph-gradient-aux block-matching translation (đợt 302 P1):
 * cùng lưới block bàn cờ + trung vị như estimateTranslationOnce,
 * cost như trên — cùng quy ước dấu (bench-302 xác minh trên
 * GT). Trả null khi đầu vào không hợp lệ (caller fallback
 * block cũ). meanBestSad = cost trung bình/pixel.
 */
export function stabilizeMorphGradTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): { dx: number; dy: number; confidence: number; blocksUsed: number; meanBestSad: number } | null {
  if (
    !prev ||
    !curr ||
    prev.length !== width * height ||
    curr.length !== width * height ||
    width < 2 * maxShift + blockW ||
    height < 2 * maxShift + blockH
  ) {
    return null;
  }
  const mp = stabilizeMorphGradFrame(prev, width, height);
  const mc = stabilizeMorphGradFrame(curr, width, height);
  if (!mp || !mc) return null;
  const wgt = STABILIZE_MORPHGRAD_AQ_WEIGHT;
  const dxs: number[] = [];
  const dys: number[] = [];
  let costSum = 0;
  let blocks = 0;
  let blockRow = 0;
  for (let by = maxShift; by + blockH <= height - maxShift; by += blockH, blockRow++) {
    let blockCol = 0;
    for (let bx = maxShift; bx + blockW <= width - maxShift; bx += blockW, blockCol++) {
      if ((blockRow + blockCol) % 2 === 1) continue;
      let best = Infinity;
      let bestDx = 0;
      let bestDy = 0;
      for (let dy = -maxShift; dy <= maxShift; dy++) {
        for (let dx = -maxShift; dx <= maxShift; dx++) {
          let s = 0;
          for (let y = 0; y < blockH && s < best; y++) {
            const pr = (by + y) * width + bx;
            const cr = (by + y + dy) * width + bx + dx;
            for (let x = 0; x < blockW; x++) {
              s += Math.abs(curr[cr + x] - prev[pr + x]) + wgt * Math.abs(mc[cr + x] - mp[pr + x]);
              if (s >= best) break;
            }
          }
          if (s < best) {
            best = s;
            bestDx = dx;
            bestDy = dy;
          }
        }
      }
      dxs.push(bestDx);
      dys.push(bestDy);
      costSum += best / (blockW * blockH);
      blocks++;
    }
  }
  if (blocks === 0) return null;
  const mdx = median(dxs);
  const mdy = median(dys);
  let agree = 0;
  for (let i = 0; i < blocks; i++) {
    if (Math.abs(dxs[i] - mdx) <= 1 && Math.abs(dys[i] - mdy) <= 1) agree++;
  }
  return {
    dx: mdx,
    dy: mdy,
    confidence: agree / blocks,
    blocksUsed: blocks,
    meanBestSad: costSum / blocks,
  };
}

/**
 * Đợt 303 P1 — ARM AR: Q + STRUCTURE-TENSOR COHERENCE AUX
 * r=2 scale=32 w=1 (trục bất đẳng hướng tensor bậc hai
 * (λ1−λ2)/(λ1+λ2), KHÁC hướng gradient từng pixel AO, đáp
 * ứng góc thưa AI, lọc tuyến tính AG/AK, median AM, range
 * hình thái AQ, census AJ, chuẩn hóa chia AP, metric AC,
 * SGM AN, ECC AH). Nền Q nguyên vẹn; chỉ đổi
 * estimateTranslation: coh(x)=32·sqrt((Sxx−Syy)²+4Sxy²)/
 * (Sxx+Syy) trên cửa sổ 5×5 gradient trung tâm (biên kẹp),
 * cost block = SAD luma + 1·Σ|Δcoh|, cùng 5 block bàn cờ
 * 20×18, gộp trung vị như cũ (bench-303/303b: gap1 snap
 * 11,63 → 9,01, m20140 20,56 → 16,53; gap2 18,44/21,38 →
 * 12,52/15,71; gap5 11,71/17,69 → 11,71/18,08 — caveat
 * PREREG-303, tiền lệ offline tốt browser bác). Cờ TẮT =
 * hành vi cũ.
 */
export const STABILIZE_COHER_AR = false;
export const STABILIZE_COHER_AR_RADIUS = 2;
export const STABILIZE_COHER_AR_SCALE = 32;
export const STABILIZE_COHER_AR_WEIGHT = 1;
/** Coherence tensor 5×5 (biên kẹp). Thuần; null khi hỏng. */
export function stabilizeCoherFrame(
  src: Float64Array | Uint8Array,
  width: number,
  height: number,
): Float64Array | null {
  if (!src || src.length !== width * height || width < 3 || height < 3) {
    return null;
  }
  const r = STABILIZE_COHER_AR_RADIUS;
  const gx = new Float64Array(width * height);
  const gy = new Float64Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const xm = Math.max(0, x - 1);
      const xp = Math.min(width - 1, x + 1);
      const ym = Math.max(0, y - 1);
      const yp = Math.min(height - 1, y + 1);
      gx[y * width + x] = src[y * width + xp] - src[y * width + xm];
      gy[y * width + x] = src[yp * width + x] - src[ym * width + x];
    }
  }
  const out = new Float64Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let sxx = 0;
      let syy = 0;
      let sxy = 0;
      for (let dy = -r; dy <= r; dy++) {
        const yy = Math.min(height - 1, Math.max(0, y + dy));
        for (let dx = -r; dx <= r; dx++) {
          const xx = Math.min(width - 1, Math.max(0, x + dx));
          const a = gx[yy * width + xx];
          const b = gy[yy * width + xx];
          sxx += a * a;
          syy += b * b;
          sxy += a * b;
        }
      }
      const tr = sxx + syy;
      out[y * width + x] =
        tr > 0
          ? (STABILIZE_COHER_AR_SCALE *
              Math.sqrt(Math.max(0, (sxx - syy) * (sxx - syy) + 4 * sxy * sxy))) /
            tr
          : 0;
    }
  }
  return out;
}
/**
 * Coherence-aux block-matching translation (đợt 303 P1):
 * cùng lưới block bàn cờ + trung vị như estimateTranslationOnce,
 * cost như trên — cùng quy ước dấu (bench-303 xác minh trên
 * GT). Trả null khi đầu vào không hợp lệ (caller fallback
 * block cũ). meanBestSad = cost trung bình/pixel.
 */
export function stabilizeCoherTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): { dx: number; dy: number; confidence: number; blocksUsed: number; meanBestSad: number } | null {
  if (
    !prev ||
    !curr ||
    prev.length !== width * height ||
    curr.length !== width * height ||
    width < 2 * maxShift + blockW ||
    height < 2 * maxShift + blockH
  ) {
    return null;
  }
  const cp = stabilizeCoherFrame(prev, width, height);
  const cc = stabilizeCoherFrame(curr, width, height);
  if (!cp || !cc) return null;
  const wgt = STABILIZE_COHER_AR_WEIGHT;
  const dxs: number[] = [];
  const dys: number[] = [];
  let costSum = 0;
  let blocks = 0;
  let blockRow = 0;
  for (let by = maxShift; by + blockH <= height - maxShift; by += blockH, blockRow++) {
    let blockCol = 0;
    for (let bx = maxShift; bx + blockW <= width - maxShift; bx += blockW, blockCol++) {
      if ((blockRow + blockCol) % 2 === 1) continue;
      let best = Infinity;
      let bestDx = 0;
      let bestDy = 0;
      for (let dy = -maxShift; dy <= maxShift; dy++) {
        for (let dx = -maxShift; dx <= maxShift; dx++) {
          let s = 0;
          for (let y = 0; y < blockH && s < best; y++) {
            const pr = (by + y) * width + bx;
            const cr = (by + y + dy) * width + bx + dx;
            for (let x = 0; x < blockW; x++) {
              s += Math.abs(curr[cr + x] - prev[pr + x]) + wgt * Math.abs(cc[cr + x] - cp[pr + x]);
              if (s >= best) break;
            }
          }
          if (s < best) {
            best = s;
            bestDx = dx;
            bestDy = dy;
          }
        }
      }
      dxs.push(bestDx);
      dys.push(bestDy);
      costSum += best / (blockW * blockH);
      blocks++;
    }
  }
  if (blocks === 0) return null;
  const mdx = median(dxs);
  const mdy = median(dys);
  let agree = 0;
  for (let i = 0; i < blocks; i++) {
    if (Math.abs(dxs[i] - mdx) <= 1 && Math.abs(dys[i] - mdy) <= 1) agree++;
  }
  return {
    dx: mdx,
    dy: mdy,
    confidence: agree / blocks,
    blocksUsed: blocks,
    meanBestSad: costSum / blocks,
  };
}
/**
 * Đợt 304 P1 — ARM AS: Q + CHAMFER DISTANCE-TRANSFORM AUX
 * thr=40 cap=8 scale=4 w=1 (trục trường khoảng cách hình học
 * tới tập cạnh mạnh, KHÁC hướng gradient từng pixel AO, bất
 * đẳng hướng tensor AR, range hình thái AQ, đáp ứng góc thưa
 * AI, lọc tuyến tính AG/AK, median AM, census AJ, chuẩn hóa
 * chia AP, mặt nạ residual AL, metric AC, SGM AN, ECC AH).
 * Nền Q nguyên vẹn; chỉ đổi estimateTranslation: cạnh mạnh =
 * Sobel/4 gradient magnitude > 40, DT = khoảng cách chamfer
 * hai lượt (1 / 1,414) tới cạnh gần nhất kẹp 8 nhân 4, cost
 * block = SAD luma + 1·Σ|ΔDT|, cùng 5 block bàn cờ 20×18,
 * gộp trung vị như cũ (bench-304: gap1 snap 11,63 → 11,20,
 * m20140 20,56 → 16,88; gap2 18,44/21,38 → 16,43/15,74;
 * gap5 11,71/17,69 giữ nguyên — caveat PREREG-304, tiền lệ
 * offline tốt browser bác). Cờ TẮT = hành vi cũ.
 */
/**
 * Đợt 306 P1 — ARM AU: Q + FARNEBÄCK polynomial-expansion dense
 * flow r=3 iter=2 eps=0,05 preblur box r=1 (trục khai triển đa
 * thức cục bộ, KHÁC biến phân HS AT, LK tuyến tính AD, ECC AH,
 * block-matching/metric AC, biểu diễn aux AG–AS, SGM AN, phase
 * AF). Nền Q nguyên vẹn; chỉ đổi estimateTranslation (bench-306c:
 * gap1 snap 11,63 → 3,93, m20140 20,56 → 6,44; gap2 7,34/5,75;
 * gap5 sụp 34,76/35,99 + eps nhạy — caveat PREREG-306, tiền lệ
 * AD/AH/AT offline tốt browser bác). Cờ TẮT = hành vi cũ.
 */
export const STABILIZE_FARNE_AU = false;
export const STABILIZE_FARNE_AU_RADIUS = 3;
export const STABILIZE_FARNE_AU_ITER = 2;
export const STABILIZE_FARNE_AU_EPS = 0.05;
export const STABILIZE_FARNE_AU_PREBLUR = 1;
/**
 * Farnebäck translation (đợt 306 P1): cùng quy ước dấu bench-306c
 * xác minh trên GT. Trả null khi đầu vào không hợp lệ (caller
 * fallback block cũ). blocksUsed=5 tương thích cổng tracked.
 */
export function stabilizeFarneTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): { dx: number; dy: number; confidence: number; blocksUsed: number; meanBestSad: number } | null {
  if (
    !prev || !curr ||
    prev.length !== width * height ||
    curr.length !== width * height ||
    width < 2 * maxShift + blockW ||
    height < 2 * maxShift + blockH
  ) {
    return null;
  }
  const radius = STABILIZE_FARNE_AU_RADIUS;
  const iter = STABILIZE_FARNE_AU_ITER;
  const eps = STABILIZE_FARNE_AU_EPS;
  const n = width * height;
  const cx = (x: number) => Math.min(width - 1, Math.max(0, x));
  const cy = (y: number) => Math.min(height - 1, Math.max(0, y));
  const boxBlur = (f: Float64Array, r: number): Float64Array => {
    const tmp = new Float64Array(n);
    const out = new Float64Array(n);
    for (let y = 0; y < height; y++) {
      let s = 0;
      for (let x = -r; x <= r; x++) s += f[y * width + cx(x)];
      for (let x = 0; x < width; x++) {
        tmp[y * width + x] = s / (2 * r + 1);
        s += f[y * width + cx(x + r + 1)] - f[y * width + cx(x - r)];
      }
    }
    for (let x = 0; x < width; x++) {
      let s = 0;
      for (let y = -r; y <= r; y++) s += tmp[cy(y) * width + x];
      for (let y = 0; y < height; y++) {
        out[y * width + x] = s / (2 * r + 1);
        s += tmp[cy(y + r + 1) * width + x] - tmp[cy(y - r) * width + x];
      }
    }
    return out;
  };
  const polyCoeff = (f: Float64Array): Float64Array[] => {
    const a11 = new Float64Array(n);
    const a22 = new Float64Array(n);
    const a12 = new Float64Array(n);
    const b1 = new Float64Array(n);
    const b2 = new Float64Array(n);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const k = y * width + x;
        const xm = cx(x - 1);
        const xp = cx(x + 1);
        const ym = cy(y - 1);
        const yp = cy(y + 1);
        a11[k] = 0.5 * (f[y * width + xp] - 2 * f[k] + f[y * width + xm]);
        a22[k] = 0.5 * (f[yp * width + x] - 2 * f[k] + f[ym * width + x]);
        a12[k] = 0.125 * (f[yp * width + xp] - f[yp * width + xm] - f[ym * width + xp] + f[ym * width + xm]);
        b1[k] = 0.5 * (f[y * width + xp] - f[y * width + xm]);
        b2[k] = 0.5 * (f[yp * width + x] - f[ym * width + x]);
      }
    }
    return [a11, a22, a12, b1, b2].map((a) => boxBlur(a, radius));
  };
  const sample = (f: Float64Array, x: number, y: number): number => {
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const fx = x - x0;
    const fy = y - y0;
    const g = (xx: number, yy: number) => f[cy(yy) * width + cx(xx)];
    return g(x0, y0) * (1 - fx) * (1 - fy) + g(x0 + 1, y0) * fx * (1 - fy) +
      g(x0, y0 + 1) * (1 - fx) * fy + g(x0 + 1, y0 + 1) * fx * fy;
  };
  const pBlur = boxBlur(Float64Array.from(prev), STABILIZE_FARNE_AU_PREBLUR);
  const cBlur = boxBlur(Float64Array.from(curr), STABILIZE_FARNE_AU_PREBLUR);
  const cp = polyCoeff(pBlur);
  let du = new Float64Array(n);
  let dv = new Float64Array(n);
  const clampShift = (d: number) => Math.min(maxShift, Math.max(-maxShift, d));
  for (let round = 0; round < iter; round++) {
    let cw = cBlur;
    if (round > 0) {
      cw = new Float64Array(n);
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          cw[y * width + x] = sample(cBlur, x + du[y * width + x], y + dv[y * width + x]);
        }
      }
    }
    const cc = polyCoeff(cw);
    const ru = new Float64Array(n);
    const rv = new Float64Array(n);
    for (let k = 0; k < n; k++) {
      const A11 = 0.5 * (cp[0][k] + cc[0][k]) + eps;
      const A22 = 0.5 * (cp[1][k] + cc[1][k]) + eps;
      const A12 = 0.5 * (cp[2][k] + cc[2][k]);
      const db1 = -0.5 * (cc[3][k] - cp[3][k]);
      const db2 = -0.5 * (cc[4][k] - cp[4][k]);
      const det = A11 * A22 - A12 * A12;
      if (Math.abs(det) < 1e-9) continue;
      ru[k] = (A22 * db1 - A12 * db2) / det;
      rv[k] = (A11 * db2 - A12 * db1) / det;
    }
    const su = boxBlur(ru, radius);
    const sv = boxBlur(rv, radius);
    for (let k = 0; k < n; k++) {
      du[k] += clampShift(su[k]);
      dv[k] += clampShift(sv[k]);
    }
  }
  const us: number[] = [];
  const vs: number[] = [];
  for (let y = maxShift; y < height - maxShift; y += 2) {
    for (let x = maxShift; x < width - maxShift; x += 2) {
      us.push(du[y * width + x]);
      vs.push(dv[y * width + x]);
    }
  }
  if (us.length === 0) return null;
  const mdx = clampShift(median(us));
  const mdy = clampShift(median(vs));
  let agree = 0;
  for (let i = 0; i < us.length; i++) {
    if (Math.abs(us[i] - mdx) <= 1 && Math.abs(vs[i] - mdy) <= 1) agree++;
  }
  let resSum = 0;
  let resN = 0;
  const rdx = Math.round(mdx);
  const rdy = Math.round(mdy);
  for (let y = maxShift; y < height - maxShift; y++) {
    for (let x = maxShift; x < width - maxShift; x++) {
      resSum += Math.abs(curr[cy(y + rdy) * width + cx(x + rdx)] - prev[y * width + x]);
      resN++;
    }
  }
  return {
    dx: mdx,
    dy: mdy,
    confidence: agree / us.length,
    blocksUsed: 5,
    meanBestSad: resN === 0 ? 0 : resSum / resN,
  };
}
/**
 * Đợt 305 P1 — ARM AT: Q + HORN–SCHUNCK variational dense optical
 * flow alpha=30 iter=50 (trục biến phân toàn cục, KHÁC LK cục bộ
 * AD, ECC AH, block-matching/metric AC, biểu diễn aux AG–AS,
 * SGM AN, phase AF). Nền Q nguyên vẹn; chỉ đổi estimateTranslation:
 * HS (Ix,Iy trung bình prev/curr, It=curr−prev, 50 vòng Jacobi),
 * trung vị u/v lưới bước 2 trong margin, kẹp ±maxShift (bench-305g:
 * gap1 snap 11,63 → 5,87, m20140 20,56 → 4,79; gap2/gap5 tệ hơn
 * base + alpha nhạy — caveat PREREG-305, tiền lệ AD/AH offline tốt
 * browser bác). Cờ TẮT = hành vi cũ.
 */
export const STABILIZE_HS_AT = false;
export const STABILIZE_HS_AT_ALPHA = 30;
export const STABILIZE_HS_AT_ITER = 50;
/**
 * Horn–Schunck translation (đợt 305 P1): cùng quy ước dấu bench-305g
 * xác minh trên GT. Trả null khi đầu vào không hợp lệ (caller
 * fallback block cũ). blocksUsed=5 tương thích cổng tracked.
 */
export function stabilizeHsTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): { dx: number; dy: number; confidence: number; blocksUsed: number; meanBestSad: number } | null {
  if (
    !prev || !curr ||
    prev.length !== width * height ||
    curr.length !== width * height ||
    width < 2 * maxShift + blockW ||
    height < 2 * maxShift + blockH
  ) {
    return null;
  }
  const alpha = STABILIZE_HS_AT_ALPHA;
  const iter = STABILIZE_HS_AT_ITER;
  const n = width * height;
  const ix = new Float64Array(n);
  const iy = new Float64Array(n);
  const it = new Float64Array(n);
  const cx = (x: number) => Math.min(width - 1, Math.max(0, x));
  const cy = (y: number) => Math.min(height - 1, Math.max(0, y));
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const k = y * width + x;
      ix[k] = (prev[y * width + cx(x + 1)] - prev[y * width + cx(x - 1)] +
        curr[y * width + cx(x + 1)] - curr[y * width + cx(x - 1)]) / 4;
      iy[k] = (prev[cy(y + 1) * width + x] - prev[cy(y - 1) * width + x] +
        curr[cy(y + 1) * width + x] - curr[cy(y - 1) * width + x]) / 4;
      it[k] = curr[k] - prev[k];
    }
  }
  let u = new Float64Array(n);
  let v = new Float64Array(n);
  for (let round = 0; round < iter; round++) {
    const un = new Float64Array(n);
    const vn = new Float64Array(n);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const k = y * width + x;
        const ub = (u[y * width + cx(x - 1)] + u[y * width + cx(x + 1)] +
          u[cy(y - 1) * width + x] + u[cy(y + 1) * width + x]) / 4;
        const vb = (v[y * width + cx(x - 1)] + v[y * width + cx(x + 1)] +
          v[cy(y - 1) * width + x] + v[cy(y + 1) * width + x]) / 4;
        const den = alpha * alpha + ix[k] * ix[k] + iy[k] * iy[k];
        const num = ix[k] * ub + iy[k] * vb + it[k];
        un[k] = ub - (ix[k] * num) / den;
        vn[k] = vb - (iy[k] * num) / den;
      }
    }
    u = un;
    v = vn;
  }
  const us: number[] = [];
  const vs: number[] = [];
  for (let y = maxShift; y < height - maxShift; y += 2) {
    for (let x = maxShift; x < width - maxShift; x += 2) {
      us.push(u[y * width + x]);
      vs.push(v[y * width + x]);
    }
  }
  if (us.length === 0) return null;
  const clampShift = (d: number) => Math.min(maxShift, Math.max(-maxShift, d));
  const mdx = clampShift(median(us));
  const mdy = clampShift(median(vs));
  let agree = 0;
  for (let i = 0; i < us.length; i++) {
    if (Math.abs(us[i] - mdx) <= 1 && Math.abs(vs[i] - mdy) <= 1) agree++;
  }
  let resSum = 0;
  let resN = 0;
  for (let y = maxShift; y < height - maxShift; y++) {
    for (let x = maxShift; x < width - maxShift; x++) {
      const k = y * width + x;
      resSum += Math.abs(it[k] + ix[k] * u[k] + iy[k] * v[k]);
      resN++;
    }
  }
  return {
    dx: mdx,
    dy: mdy,
    confidence: agree / us.length,
    blocksUsed: 5,
    meanBestSad: resN === 0 ? 0 : resSum / resN,
  };
}
export const STABILIZE_CHAMF_AS = false;
export const STABILIZE_CHAMF_AS_THR = 40;
export const STABILIZE_CHAMF_AS_CAP = 8;
export const STABILIZE_CHAMF_AS_SCALE = 4;
export const STABILIZE_CHAMF_AS_WEIGHT = 1;
/** DT chamfer tới cạnh mạnh Sobel/4 > THR, kẹp CAP nhân SCALE. Thuần; null khi hỏng. */
export function stabilizeChamfFrame(
  src: Float64Array | Uint8Array,
  width: number,
  height: number,
): Float64Array | null {
  if (!src || src.length !== width * height || width < 3 || height < 3) {
    return null;
  }
  const cap = STABILIZE_CHAMF_AS_CAP;
  const out = new Float64Array(width * height).fill(cap);
  for (let y = 0; y < height; y++) {
    const ym = Math.max(0, y - 1);
    const yp = Math.min(height - 1, y + 1);
    for (let x = 0; x < width; x++) {
      const xm = Math.max(0, x - 1);
      const xp = Math.min(width - 1, x + 1);
      const gx =
        (src[ym * width + xp] + 2 * src[y * width + xp] + src[yp * width + xp] -
          src[ym * width + xm] - 2 * src[y * width + xm] - src[yp * width + xm]) / 4;
      const gy =
        (src[yp * width + xm] + 2 * src[yp * width + x] + src[yp * width + xp] -
          src[ym * width + xm] - 2 * src[ym * width + x] - src[ym * width + xp]) / 4;
      if (Math.hypot(gx, gy) > STABILIZE_CHAMF_AS_THR) out[y * width + x] = 0;
    }
  }
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      if (x > 0) out[i] = Math.min(out[i], out[i - 1] + 1);
      if (y > 0) out[i] = Math.min(out[i], out[i - width] + 1);
      if (x > 0 && y > 0) out[i] = Math.min(out[i], out[i - width - 1] + 1.414);
      if (x < width - 1 && y > 0) out[i] = Math.min(out[i], out[i - width + 1] + 1.414);
    }
  }
  for (let y = height - 1; y >= 0; y--) {
    for (let x = width - 1; x >= 0; x--) {
      const i = y * width + x;
      if (x < width - 1) out[i] = Math.min(out[i], out[i + 1] + 1);
      if (y < height - 1) out[i] = Math.min(out[i], out[i + width] + 1);
      if (x < width - 1 && y < height - 1) out[i] = Math.min(out[i], out[i + width + 1] + 1.414);
      if (x > 0 && y < height - 1) out[i] = Math.min(out[i], out[i + width - 1] + 1.414);
    }
  }
  for (let i = 0; i < width * height; i++) {
    out[i] = Math.min(cap, out[i]) * STABILIZE_CHAMF_AS_SCALE;
  }
  return out;
}
/**
 * Chamfer-aux block-matching translation (đợt 304 P1): cùng
 * lưới block bàn cờ + trung vị như estimateTranslationOnce,
 * cost như trên — cùng quy ước dấu (bench-304 xác minh trên
 * GT). Trả null khi đầu vào không hợp lệ (caller fallback
 * block cũ). meanBestSad = cost trung bình/pixel.
 */
export function stabilizeChamfTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): { dx: number; dy: number; confidence: number; blocksUsed: number; meanBestSad: number } | null {
  if (
    !prev ||
    !curr ||
    prev.length !== width * height ||
    curr.length !== width * height ||
    width < 2 * maxShift + blockW ||
    height < 2 * maxShift + blockH
  ) {
    return null;
  }
  const cp = stabilizeChamfFrame(prev, width, height);
  const cc = stabilizeChamfFrame(curr, width, height);
  if (!cp || !cc) return null;
  const wgt = STABILIZE_CHAMF_AS_WEIGHT;
  const dxs: number[] = [];
  const dys: number[] = [];
  let costSum = 0;
  let blocks = 0;
  let blockRow = 0;
  for (let by = maxShift; by + blockH <= height - maxShift; by += blockH, blockRow++) {
    let blockCol = 0;
    for (let bx = maxShift; bx + blockW <= width - maxShift; bx += blockW, blockCol++) {
      if ((blockRow + blockCol) % 2 === 1) continue;
      let best = Infinity;
      let bestDx = 0;
      let bestDy = 0;
      for (let dy = -maxShift; dy <= maxShift; dy++) {
        for (let dx = -maxShift; dx <= maxShift; dx++) {
          let s = 0;
          for (let y = 0; y < blockH && s < best; y++) {
            const pr = (by + y) * width + bx;
            const cr = (by + y + dy) * width + bx + dx;
            for (let x = 0; x < blockW; x++) {
              s += Math.abs(curr[cr + x] - prev[pr + x]) + wgt * Math.abs(cc[cr + x] - cp[pr + x]);
              if (s >= best) break;
            }
          }
          if (s < best) {
            best = s;
            bestDx = dx;
            bestDy = dy;
          }
        }
      }
      dxs.push(bestDx);
      dys.push(bestDy);
      costSum += best / (blockW * blockH);
      blocks++;
    }
  }
  if (blocks === 0) return null;
  const mdx = median(dxs);
  const mdy = median(dys);
  let agree = 0;
  for (let i = 0; i < blocks; i++) {
    if (Math.abs(dxs[i] - mdx) <= 1 && Math.abs(dys[i] - mdy) <= 1) agree++;
  }
  return {
    dx: mdx,
    dy: mdy,
    confidence: agree / blocks,
    blocksUsed: blocks,
    meanBestSad: costSum / blocks,
  };
}
/**
 * Đợt 300 P1 — ARM AO: Q + NORMALIZED GRADIENT FIELD (trục căn
 * chỉnh hướng gradient chuẩn hóa bất biến biên độ, KHÁC kênh
 * lọc tuyến tính AG/AK/AM, LK AD, metric AC, census AJ, SGM
 * AN). Nền Q nguyên vẹn; chỉ đổi estimateTranslation: cost
 * block = SAD luma + 40·Σ[1 − (∇p·∇c)²/((|∇p|²+200)
 * (|∇c|²+200))], ∇ = Sobel/4, trên cùng 5 block bàn cờ
 * 20×18, gộp trung vị như cũ (bench-300/300b: gap1 snap
 * 11,63 → 9,61, m20140 20,56 → 16,66; gap2 18,44/21,38 →
 * 9,66/12,73 — caveat PREREG-300, tiền lệ AD/AH/AI/AJ/AK/
 * AL/AM/AN offline tốt browser bác). Cờ TẮT = hành vi cũ.
 */
export const STABILIZE_NGF_AO = false;
export const STABILIZE_NGF_AO_EPS = 200;
export const STABILIZE_NGF_AO_WEIGHT = 40;
/** Gradient Sobel/4 (biên 0). Thuần; null khi đầu vào hỏng. */
export function stabilizeNgfGradients(
  src: Float64Array | Uint8Array,
  width: number,
  height: number,
): { gx: Float64Array; gy: Float64Array } | null {
  if (!src || src.length !== width * height || width < 3 || height < 3) {
    return null;
  }
  const gx = new Float64Array(width * height);
  const gy = new Float64Array(width * height);
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const k = y * width + x;
      gx[k] =
        (src[k - width + 1] + 2 * src[k + 1] + src[k + width + 1] -
          (src[k - width - 1] + 2 * src[k - 1] + src[k + width - 1])) / 4;
      gy[k] =
        (src[k + width - 1] + 2 * src[k + width] + src[k + width + 1] -
          (src[k - width - 1] + 2 * src[k - width] + src[k - width + 1])) / 4;
    }
  }
  return { gx, gy };
}
/**
 * NGF block-matching translation (đợt 300 P1): cùng lưới block
 * bàn cờ + trung vị như estimateTranslationOnce, cost như
 * trên — cùng quy ước dấu (bench-300 xác minh trên GT). Trả
 * null khi đầu vào không hợp lệ (caller fallback block cũ).
 * meanBestSad = cost trung bình/pixel.
 */
export function stabilizeNgfTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): { dx: number; dy: number; confidence: number; blocksUsed: number; meanBestSad: number } | null {
  if (
    !prev ||
    !curr ||
    prev.length !== width * height ||
    curr.length !== width * height ||
    width < 2 * maxShift + blockW ||
    height < 2 * maxShift + blockH
  ) {
    return null;
  }
  const gp = stabilizeNgfGradients(prev, width, height);
  const gc = stabilizeNgfGradients(curr, width, height);
  if (!gp || !gc) return null;
  const eps = STABILIZE_NGF_AO_EPS;
  const wgt = STABILIZE_NGF_AO_WEIGHT;
  const dxs: number[] = [];
  const dys: number[] = [];
  let costSum = 0;
  let blocks = 0;
  let blockRow = 0;
  for (let by = maxShift; by + blockH <= height - maxShift; by += blockH, blockRow++) {
    let blockCol = 0;
    for (let bx = maxShift; bx + blockW <= width - maxShift; bx += blockW, blockCol++) {
      if ((blockRow + blockCol) % 2 === 1) continue;
      let best = Infinity;
      let bestDx = 0;
      let bestDy = 0;
      for (let dy = -maxShift; dy <= maxShift; dy++) {
        for (let dx = -maxShift; dx <= maxShift; dx++) {
          let s = 0;
          for (let y = 0; y < blockH && s < best; y++) {
            const pr = (by + y) * width + bx;
            const cr = (by + y + dy) * width + bx + dx;
            for (let x = 0; x < blockW; x++) {
              const dot = gp.gx[pr + x] * gc.gx[cr + x] + gp.gy[pr + x] * gc.gy[cr + x];
              const np = gp.gx[pr + x] * gp.gx[pr + x] + gp.gy[pr + x] * gp.gy[pr + x] + eps;
              const nc = gc.gx[cr + x] * gc.gx[cr + x] + gc.gy[cr + x] * gc.gy[cr + x] + eps;
              s += Math.abs(curr[cr + x] - prev[pr + x]) + wgt * (1 - (dot * dot) / (np * nc));
              if (s >= best) break;
            }
          }
          if (s < best) {
            best = s;
            bestDx = dx;
            bestDy = dy;
          }
        }
      }
      dxs.push(bestDx);
      dys.push(bestDy);
      costSum += best / (blockW * blockH);
      blocks++;
    }
  }
  if (blocks === 0) return null;
  const mdx = median(dxs);
  const mdy = median(dys);
  let agree = 0;
  for (let i = 0; i < blocks; i++) {
    if (Math.abs(dxs[i] - mdx) <= 1 && Math.abs(dys[i] - mdy) <= 1) agree++;
  }
  return {
    dx: mdx,
    dy: mdy,
    confidence: agree / blocks,
    blocksUsed: blocks,
    meanBestSad: costSum / blocks,
  };
}
/** Chi tiết Haar ký dấu LH/HL 2×2 (+128, biên cuối = 128). Thuần; null khi hỏng. */
export function stabilizeHaarDetail(
  src: Float64Array | Uint8Array,
  width: number,
  height: number,
): { lh: Float64Array; hl: Float64Array } | null {
  if (!src || src.length !== width * height || width < 3 || height < 3) {
    return null;
  }
  const lh = new Float64Array(width * height).fill(128);
  const hl = new Float64Array(width * height).fill(128);
  for (let y = 0; y < height - 1; y++) {
    for (let x = 0; x < width - 1; x++) {
      const k = y * width + x;
      const a = src[k];
      const b = src[k + 1];
      const c = src[k + width];
      const d = src[k + width + 1];
      lh[k] = ((a + c) - (b + d)) / 2 + 128;
      hl[k] = ((a + b) - (c + d)) / 2 + 128;
    }
  }
  return { lh, hl };
}
/**
 * Haar-detail block-matching translation (đợt 296 P1): cùng lưới
 * block bàn cờ + trung vị như estimateTranslationOnce, cost =
 * SAD luma + 0,5*(|ΔLH| + |ΔHL|) — cùng quy ước dấu (bench-296
 * xác minh trên GT). Trả null khi đầu vào không hợp lệ (caller
 * fallback block cũ). meanBestCost = cost trung bình/pixel.
 */
export function stabilizeHaarTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): { dx: number; dy: number; confidence: number; blocksUsed: number; meanBestCost: number } | null {
  if (
    !prev ||
    !curr ||
    prev.length !== width * height ||
    curr.length !== width * height ||
    width < 2 * maxShift + blockW ||
    height < 2 * maxShift + blockH
  ) {
    return null;
  }
  const hp = stabilizeHaarDetail(prev, width, height);
  const hc = stabilizeHaarDetail(curr, width, height);
  if (!hp || !hc) return null;
  const dxs: number[] = [];
  const dys: number[] = [];
  let costSum = 0;
  let blocks = 0;
  let blockRow = 0;
  for (let by = maxShift; by + blockH <= height - maxShift; by += blockH, blockRow++) {
    let blockCol = 0;
    for (let bx = maxShift; bx + blockW <= width - maxShift; bx += blockW, blockCol++) {
      if ((blockRow + blockCol) % 2 === 1) continue;
      let best = Infinity;
      let bestDx = 0;
      let bestDy = 0;
      for (let dy = -maxShift; dy <= maxShift; dy++) {
        for (let dx = -maxShift; dx <= maxShift; dx++) {
          let s = 0;
          for (let y = 0; y < blockH && s < best; y++) {
            const pr = (by + y) * width + bx;
            const cr = (by + y + dy) * width + bx + dx;
            for (let x = 0; x < blockW; x++) {
              s +=
                Math.abs(curr[cr + x] - prev[pr + x]) +
                0.5 *
                  (Math.abs(hc.lh[cr + x] - hp.lh[pr + x]) +
                    Math.abs(hc.hl[cr + x] - hp.hl[pr + x]));
              if (s >= best) break;
            }
          }
          if (s < best) {
            best = s;
            bestDx = dx;
            bestDy = dy;
          }
        }
      }
      dxs.push(bestDx);
      dys.push(bestDy);
      costSum += best / (blockW * blockH);
      blocks++;
    }
  }
  if (blocks === 0) return null;
  const mdx = median(dxs);
  const mdy = median(dys);
  let agree = 0;
  for (let i = 0; i < blocks; i++) {
    if (Math.abs(dxs[i] - mdx) <= 1 && Math.abs(dys[i] - mdy) <= 1) agree++;
  }
  return {
    dx: mdx,
    dy: mdy,
    confidence: agree / blocks,
    blocksUsed: blocks,
    meanBestCost: costSum / blocks,
  };
}
/** Census transform 5×5 (24 bit/pixel). Thuần; null khi đầu vào hỏng. */
export function stabilizeCensusTransform(
  src: Float64Array | Uint8Array,
  width: number,
  height: number,
): Uint32Array | null {
  if (!src || src.length !== width * height || width < 5 || height < 5) {
    return null;
  }
  const out = new Uint32Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let bits = 0;
      const c = src[y * width + x];
      for (let dy = -2; dy <= 2; dy++) {
        const yy = Math.min(height - 1, Math.max(0, y + dy));
        for (let dx = -2; dx <= 2; dx++) {
          if (!dx && !dy) continue;
          const xx = Math.min(width - 1, Math.max(0, x + dx));
          bits = (bits << 1) | (src[yy * width + xx] < c ? 1 : 0);
        }
      }
      out[y * width + x] = bits >>> 0;
    }
  }
  return out;
}
function censusPopcount(n: number): number {
  n = n - ((n >> 1) & 0x55555555);
  n = (n & 0x33333333) + ((n >> 2) & 0x33333333);
  return (((n + (n >> 4)) & 0x0f0f0f0f) * 0x01010101) >> 24;
}
/**
 * Census block-matching translation (đợt 295 P1): cùng lưới block
 * bàn cờ + trung vị như estimateTranslationOnce, cost Hamming trên
 * census 5×5 — cùng quy ước dấu (bench-295 xác minh trên GT). Trả
 * null khi đầu vào không hợp lệ (caller fallback block cũ).
 * meanHamming = mean khoảng Hamming/pixel của block tốt nhất.
 */
export function stabilizeCensusTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): { dx: number; dy: number; confidence: number; blocksUsed: number; meanHamming: number } | null {
  if (
    !prev ||
    !curr ||
    prev.length !== width * height ||
    curr.length !== width * height ||
    width < 2 * maxShift + blockW ||
    height < 2 * maxShift + blockH
  ) {
    return null;
  }
  const cp = stabilizeCensusTransform(prev, width, height);
  const cc = stabilizeCensusTransform(curr, width, height);
  if (!cp || !cc) return null;
  const dxs: number[] = [];
  const dys: number[] = [];
  let hamSum = 0;
  let blocks = 0;
  let blockRow = 0;
  for (let by = maxShift; by + blockH <= height - maxShift; by += blockH, blockRow++) {
    let blockCol = 0;
    for (let bx = maxShift; bx + blockW <= width - maxShift; bx += blockW, blockCol++) {
      if ((blockRow + blockCol) % 2 === 1) continue;
      let best = Infinity;
      let bestDx = 0;
      let bestDy = 0;
      for (let dy = -maxShift; dy <= maxShift; dy++) {
        for (let dx = -maxShift; dx <= maxShift; dx++) {
          let s = 0;
          for (let y = 0; y < blockH && s < best; y++) {
            const pr = (by + y) * width + bx;
            const cr = (by + y + dy) * width + bx + dx;
            for (let x = 0; x < blockW; x++) {
              s += censusPopcount((cp[pr + x] ^ cc[cr + x]) >>> 0);
              if (s >= best) break;
            }
          }
          if (s < best) {
            best = s;
            bestDx = dx;
            bestDy = dy;
          }
        }
      }
      dxs.push(bestDx);
      dys.push(bestDy);
      hamSum += best / (blockW * blockH);
      blocks++;
    }
  }
  if (blocks === 0) return null;
  const mdx = median(dxs);
  const mdy = median(dys);
  let agree = 0;
  for (let i = 0; i < blocks; i++) {
    if (Math.abs(dxs[i] - mdx) <= 1 && Math.abs(dys[i] - mdy) <= 1) agree++;
  }
  return {
    dx: mdx,
    dy: mdy,
    confidence: agree / blocks,
    blocksUsed: blocks,
    meanHamming: hamSum / blocks,
  };
}
/** High-pass DoG f − boxblur(f) + 128, blur tách trục (đợt 292 P1). Thuần; null khi đầu vào hỏng. */
export function stabilizeDogHighPass(
  src: Float64Array | Uint8Array,
  width: number,
  height: number,
  radius: number = STABILIZE_DOG_AG_RADIUS,
): Float64Array | null {
  if (!src || src.length !== width * height || width < 3 || height < 3 || !(radius >= 1)) {
    return null;
  }
  const r = Math.floor(radius);
  const tmp = new Float64Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let sum = 0;
      let n = 0;
      for (let k = -r; k <= r; k++) {
        const xx = x + k;
        if (xx < 0 || xx >= width) continue;
        sum += src[y * width + xx];
        n++;
      }
      tmp[y * width + x] = sum / n;
    }
  }
  const out = new Float64Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let sum = 0;
      let n = 0;
      for (let k = -r; k <= r; k++) {
        const yy = y + k;
        if (yy < 0 || yy >= height) continue;
        sum += tmp[yy * width + x];
        n++;
      }
      out[y * width + x] = src[y * width + x] - sum / n + 128;
    }
  }
  return out;
}
/** Downsample box 2×2 một tầng kim tự tháp LK (đợt 289 P1). Thuần. */
export function stabilizeLkDownsample(
  src: Float64Array, width: number, height: number,
): { data: Float64Array; width: number; height: number } {
  const w = Math.floor(width / 2);
  const h = Math.floor(height / 2);
  const out = new Float64Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = 2 * y * width + 2 * x;
      out[y * w + x] = (src[i] + src[i + 1] + src[i + width] + src[i + width + 1]) / 4;
    }
  }
  return { data: out, width: w, height: h };
}
/**
 * Lucas–Kanade toàn cục pyramidal (đợt 289 P1, arm AD): tìm
 * (dx,dy) khổ đầu vào sao cho curr(x+dx, y+dy) ≈ prev(x,y) —
 * cùng quy ước dấu với estimateTranslationOnce (bench-289-c xác
 * minh trên GT). Trả null khi đầu vào không hợp lệ / hệ suy
 * biến / kết quả không hữu hạn (caller fallback block-matching).
 * meanAbsResidual = mean |currWarp−prev| vùng giữa tầng mịn nhất.
 */
export function stabilizeLkTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
): { dx: number; dy: number; meanAbsResidual: number } | null {
  if (!prev || !curr || prev.length !== width * height || curr.length !== width * height ||
      width < 16 || height < 16) {
    return null;
  }
  interface Level { p: Float64Array; c: Float64Array; w: number; h: number; scale: number }
  const levels: Level[] = [{
    p: Float64Array.from(prev), c: Float64Array.from(curr), w: width, h: height, scale: 1,
  }];
  for (let l = 0; l < 2; l++) {
    const top = levels[levels.length - 1];
    if (top.w < 16 || top.h < 16) break;
    const dp = stabilizeLkDownsample(top.p, top.w, top.h);
    const dc = stabilizeLkDownsample(top.c, top.w, top.h);
    levels.push({ p: dp.data, c: dc.data, w: dp.width, h: dp.height, scale: top.scale * 2 });
  }
  let dx = 0;
  let dy = 0;
  let meanAbsResidual = 0;
  for (let li = levels.length - 1; li >= 0; li--) {
    const { p, c, w, h, scale } = levels[li];
    const margin = Math.max(2, Math.floor(12 / scale));
    if (w <= 2 * margin || h <= 2 * margin) continue;
    // Gradient prev (sai phân trung tâm, biên một phía qua kẹp chỉ số).
    const gx = new Float64Array(w * h);
    const gy = new Float64Array(w * h);
    for (let y = 0; y < h; y++) {
      const ym = Math.max(0, y - 1) * w;
      const yp = Math.min(h - 1, y + 1) * w;
      for (let x = 0; x < w; x++) {
        const xm = Math.max(0, x - 1);
        const xp = Math.min(w - 1, x + 1);
        gx[y * w + x] = (p[y * w + xp] - p[y * w + xm]) / (xp - xm);
        gy[y * w + x] = (p[yp + x] - p[ym + x]) / ((yp - ym) / w);
      }
    }
    for (let iter = 0; iter < 10; iter++) {
      let sxx = 0, sxy = 0, syy = 0, sbx = 0, sby = 0, sAbs = 0, n = 0;
      const wx = dx / scale;
      const wy = dy / scale;
      for (let y = margin; y < h - margin; y++) {
        for (let x = margin; x < w - margin; x++) {
          // Warp curr tại (x+wx, y+wy) bilinear, kẹp biên.
          const sx = Math.min(w - 1.001, Math.max(0, x + wx));
          const sy = Math.min(h - 1.001, Math.max(0, y + wy));
          const x0 = Math.floor(sx);
          const y0 = Math.floor(sy);
          const fx = sx - x0;
          const fy = sy - y0;
          const i00 = y0 * w + x0;
          const warped = c[i00] * (1 - fx) * (1 - fy) + c[i00 + 1] * fx * (1 - fy) +
            c[i00 + w] * (1 - fx) * fy + c[i00 + w + 1] * fx * fy;
          const idx = y * w + x;
          const it = warped - p[idx];
          const ax = gx[idx];
          const ay = gy[idx];
          sxx += ax * ax; sxy += ax * ay; syy += ay * ay;
          sbx += ax * -it; sby += ay * -it;
          sAbs += Math.abs(it); n++;
        }
      }
      if (n === 0) return null;
      meanAbsResidual = sAbs / n;
      const a00 = sxx + 1e-3;
      const a11 = syy + 1e-3;
      const det = a00 * a11 - sxy * sxy;
      if (!Number.isFinite(det) || det === 0) return null;
      const stepX = (a11 * sbx - sxy * sby) / det;
      const stepY = (a00 * sby - sxy * sbx) / det;
      if (!Number.isFinite(stepX) || !Number.isFinite(stepY)) return null;
      dx += stepX * scale;
      dy += stepY * scale;
      if (Math.hypot(stepX, stepY) < 0.01) break;
    }
  }
  if (!Number.isFinite(dx) || !Number.isFinite(dy)) return null;
  return { dx, dy, meanAbsResidual };
}
/**
 * Đợt 269 P1 — ARM K: khổ ước lượng hiệu dụng theo cờ K (dw×dh khi K
 * bật = khung hiển thị full-res, không downscale; 128×72 khi tắt =
 * hành vi B/J). Đợt 273 P1 — ARM O: dw/5×dh/5 khi O bật (1280×720 →
 * 256×144). dw/dh là khổ letterbox truyền vào estimator (xem
 * preview.tsx estimateStabilizeCorrection) — cùng aspect nên tỉ lệ
 * dw/128 == dh/72.
 */
export function stabilizeEstimateSize(dw: number, dh: number): { w: number; h: number } {
  if (STABILIZE_MIDRES_O) return { w: Math.max(2, Math.round(dw / 5)), h: Math.max(2, Math.round(dh / 5)) };
  return STABILIZE_FULLRES_K
    ? { w: Math.max(2, Math.round(dw)), h: Math.max(2, Math.round(dh)) }
    : { w: STABILIZE_ESTIMATE_W, h: STABILIZE_ESTIMATE_H };
}
/** Bán kính tìm kiếm theo khổ ước lượng (K/O: ±12 × (estW/128)). */
export function stabilizeEstimateMaxShift(estW: number): number {
  return STABILIZE_FULLRES_K || STABILIZE_MIDRES_O
    ? Math.round(STABILIZE_MAX_SHIFT_PX * estW / STABILIZE_ESTIMATE_W)
    : STABILIZE_MAX_SHIFT_PX;
}
/** Kích thước block theo khổ ước lượng (K/O: 20×18 × tỉ lệ khổ;
 * X-283: 26×20 × tỉ lệ khổ khi BIGBLOCK_X bật). */
export function stabilizeEstimateBlock(estW: number, estH: number): { w: number; h: number } {
  if (STABILIZE_BIGBLOCK_X) return stabilizeBigBlockXSize(estW, estH);
  return STABILIZE_FULLRES_K || STABILIZE_MIDRES_O
    ? {
        w: Math.max(1, Math.round(STABILIZE_BLOCK_W * estW / STABILIZE_ESTIMATE_W)),
        h: Math.max(1, Math.round(STABILIZE_BLOCK_H * estH / STABILIZE_ESTIMATE_H)),
      }
    : { w: STABILIZE_BLOCK_W, h: STABILIZE_BLOCK_H };
}

/** Cửa sổ làm mượt (frame) từ smoothing vidstab: clamp [1, 60]. */
export function stabilizeSmoothingWindow(smoothing: number | undefined | null): number {
  const s = typeof smoothing === "number" && Number.isFinite(smoothing)
    ? smoothing
    : STABILIZE_DEFAULTS.smoothing;
  return Math.min(STABILIZE_SMOOTHING_WINDOW_MAX, Math.max(1, Math.round(s)));
}

/**
 * Cửa sổ làm mượt theo THỜI GIAN (giây) từ smoothing vidstab (đợt 247
 * P1): W = smoothing / fps — smoothing 10 @30fps → 0,333s. Đây là ánh
 * xạ GIẢ THUYẾT THEO BRIEF (1 frame làm mượt = 1/smoothing giây);
 * vidstabtransform thật dùng cửa sổ 2*smoothing+1 frame CÓ TÂM
 * (smoothing 10 → 21 frame ≈ 0,70s @30fps — xem `ffmpeg -h
 * filter=vidstabtransform`). Probe đợt 247 đo MAE ở W = 0,2 / 0,33 /
 * 0,5 / 0,7s (smoothing 6/10/15/21 @30fps) để chọn ánh xạ cuối — nếu
 * 0,7s thắng thì ánh xạ đổi thành (2*smoothing+1)/fps; parent quyết
 * FINAL ở §14.2-247. Clamp smoothing [1, 60] như stabilizeSmoothingWindow.
 */
export function stabilizeWindowSeconds(
  smoothing: number | undefined | null,
  fps: number = 30,
): number {
  const f = typeof fps === "number" && Number.isFinite(fps) && fps > 0 ? fps : 30;
  return stabilizeSmoothingWindow(smoothing) / f;
}

/**
 * Quỹ đạo stabilize: tích lũy vị trí thô + trung bình trượt nhân quả.
 * - push(frameIdx, dx, dy): thêm delta từng frame (dịch chuyển camera
 *   giữa frame đã vẽ trước → frame này). Nhận MỌI frameIdx > last
 *   (đính chính trong đợt — vòng preview trên VM chậm nhảy nhiều frame/
 *   tick; delta ước lượng giữa 2 frame ĐÃ VẼ, vị trí thô vẫn đúng).
 *   frameIdx <= last → false (vẽ lại / seek lùi — caller reset + seed).
 * - correction(smoothing): correction = smoothed − raw, với smoothed =
 *   trung bình vị trí thô trong W MẪU ĐÃ VẼ gần nhất (W = smoothing).
 *   Vị trí đã hiệu chỉnh = raw + correction = smoothed (bằng đúng
 *   smoothed — kiểm chứng bằng test).
 */
export class StabilizeTrajectory {
  private rawX = 0;
  private rawY = 0;
  private history: Array<{ frameIdx: number; x: number; y: number }> = [];
  private lastFrameIdx = -1;
  /**
   * Độ lệch hiệu chỉnh LỚN NHẤT từng thấy (px khổ ước lượng — đợt 247 P1
   * fix-zoom): |correction| lớn nhất từ đầu quỹ đạo tới nay. vidstab
   * optzoom=1 tính 1 zoom tĩnh cho TOÀN CLIP theo max |transform| —
   * đo thật đợt 247: render shaky-stab10 có zoom hiệu dụng ~1,04
   * (MAE render-vs-source 17,67 → 6,71 khi scale source 1,04), trong
   * khi preview chỉ zoom theo-frame (1,008–1,018) nên lệch tỉ lệ
   * ~2–3% (~10 MAE trên texture lưới sắc). Xấp xỉ nhân quả: zoom theo
   * max |correction| TỚI NAY (đơn điệu tăng, hội tụ về max toàn clip
   * khi phát; clip tĩnh → max ≈ 0 → zoom 1, không phá MAE tĩnh 2,29).
   * Cập nhật trong correctionTime(); reset/seed đưa về 0.
   */
  private maxCorrX = 0;
  private maxCorrY = 0;

  reset(): void {
    this.rawX = 0;
    this.rawY = 0;
    this.history = [];
    this.lastFrameIdx = -1;
    this.maxCorrX = 0;
    this.maxCorrY = 0;
  }

  get framesTracked(): number {
    return this.history.length;
  }

  get lastIdx(): number {
    return this.lastFrameIdx;
  }

  get raw(): { x: number; y: number } {
    return { x: this.rawX, y: this.rawY };
  }

  /** Độ lệch hiệu chỉnh lớn nhất từng thấy (px khổ ước lượng). */
  get maxCorrection(): { x: number; y: number } {
    return { x: this.maxCorrX, y: this.maxCorrY };
  }

  /**
   * Thêm delta frame đã vẽ. Trả false khi frameIdx <= last (vẽ lại /
   * seek lùi — caller phải reset + seed lại); true khi đã nhận.
   */
  push(frameIdx: number, dx: number, dy: number): boolean {
    if (this.lastFrameIdx >= 0 && frameIdx <= this.lastFrameIdx) return false;
    this.rawX += dx;
    this.rawY += dy;
    this.history.push({ frameIdx, x: this.rawX, y: this.rawY });
    this.lastFrameIdx = frameIdx;
    return true;
  }

  /**
   * Kéo điểm raw HIỆN TẠI về target theo blend (đợt 284 P1, arm
   * Y): raw + blend·(target − raw); chỉ điểm cuối lịch sử đổi,
   * các điểm quá khứ giữ nguyên (dịch toàn bộ lịch sử sẽ triệt
   * tiêu trong correction = smoothed − raw). Lịch sử rỗng /
   * target không hữu hạn → false, không đổi.
   */
  blendCurrentToward(target: { x: number; y: number }, blend: number): boolean {
    const n = this.history.length;
    if (n === 0 || !Number.isFinite(target.x) || !Number.isFinite(target.y)) return false;
    const b = typeof blend === "number" && Number.isFinite(blend) && blend > 0 ? Math.min(1, blend) : 0;
    if (b === 0) return false;
    this.rawX += b * (target.x - this.rawX);
    this.rawY += b * (target.y - this.rawY);
    this.history[n - 1] = { frameIdx: this.history[n - 1].frameIdx, x: this.rawX, y: this.rawY };
    return true;
  }

  /** Ghi vị trí thô của frame đầu tiên (không có delta). */
  seed(frameIdx: number): void {
    this.rawX = 0;
    this.rawY = 0;
    this.history = [{ frameIdx, x: 0, y: 0 }];
    this.lastFrameIdx = frameIdx;
    this.maxCorrX = 0;
    this.maxCorrY = 0;
  }

  correction(smoothing: number | undefined | null): { x: number; y: number; frames: number } {
    const w = stabilizeSmoothingWindow(smoothing);
    const n = Math.min(w, this.history.length);
    if (n === 0) return { x: 0, y: 0, frames: 0 };
    let sx = 0;
    let sy = 0;
    for (let i = this.history.length - n; i < this.history.length; i++) {
      sx += this.history[i].x;
      sy += this.history[i].y;
    }
    const smx = sx / n;
    const smy = sy / n;
    return { x: smx - this.rawX, y: smy - this.rawY, frames: n };
  }

  /**
   * Vị trí thô NỘI SUY tại thời điểm t (giây) — đợt 249 P1 (tách từ
   * correctionTime để preview.tsx tính shift cho khung HIỂN THỊ trễ):
   * 0-trước-mẫu-đầu là vị trí mẫu đầu (seed = 0); giữa 2 mẫu kề nội suy
   * tuyến tính; từ mẫu cuối trở đi = mẫu cuối. Cùng công thức posAt cũ.
   */
  rawAtTime(
    t: number,
    fps: number = 30,
  ): { x: number; y: number } {
    const f = typeof fps === "number" && Number.isFinite(fps) && fps > 0 ? fps : 30;
    const n = this.history.length;
    if (n === 0) return { x: 0, y: 0 };
    const posAt = (tt: number, axis: "x" | "y"): number => {
      if (tt <= this.history[0].frameIdx / f) return this.history[0][axis];
      for (let i = 1; i < n; i++) {
        const ti = this.history[i].frameIdx / f;
        if (tt <= ti) {
          const tPrev = this.history[i - 1].frameIdx / f;
          const span = ti - tPrev;
          if (span <= 0) return this.history[i][axis];
          const k = (tt - tPrev) / span;
          return this.history[i - 1][axis] + k * (this.history[i][axis] - this.history[i - 1][axis]);
        }
      }
      return this.history[n - 1][axis];
    };
    return { x: posAt(t, "x"), y: posAt(t, "y") };
  }

  /**
   * Trung bình vị trí thô trên [t0, t1] (giây) bằng tích phân hình thang
   * trên đường gấp khúc nội suy (rawAtTime — kẹp về mẫu biên ngoài lịch
   * sử). Dùng chung cho smoothedTime (nhân quả) và smoothedCenteredAtTime
   * (có tâm) — cùng toán học, chỉ khác [t0, t1]. Trả tổng tích phân (CHƯA
   * chia độ dài cửa sổ) + số mẫu ĐÃ VẼ nằm trong [t0, t1].
   * Đợt 263 P1 — tách từ smoothedTime (không đổi toán học: smoothedTime
   * gọi với t1 = tNow nên không mẫu nào vượt t1, frames đếm y hệt cũ).
   */
  private averageRawOver(
    t0: number,
    t1: number,
    f: number,
  ): { ix: number; iy: number; frames: number } {
    const n = this.history.length;
    const cuts: number[] = [t0];
    let frames = 0;
    for (let i = 0; i < n; i++) {
      const ti = this.history[i].frameIdx / f;
      if (ti > t0 && ti < t1) cuts.push(ti);
      if (ti >= t0 && ti <= t1) frames++;
    }
    cuts.push(t1);
    let ix = 0;
    let iy = 0;
    for (let i = 1; i < cuts.length; i++) {
      const a = cuts[i - 1];
      const b = cuts[i];
      const dt = b - a;
      if (dt <= 0) continue;
      const ax = this.rawAtTime(a, f);
      const bx = this.rawAtTime(b, f);
      ix += ((ax.x + bx.x) / 2) * dt;
      iy += ((ax.y + bx.y) / 2) * dt;
    }
    return { ix, iy, frames };
  }

  /**
   * Vị trí ĐÃ LÀM MƯỢT nhân quả tại thời điểm tNow (thời điểm mẫu cuối):
   * trung bình vị trí thô trên [tNow−W, tNow], nội suy tuyến tính giữa
   * các mẫu ĐÃ VẼ + tích phân chính xác từng đoạn (quy tắc hình thang) —
   * cùng toán học với correctionTime cũ, tách ra để preview.tsx tính
   * shift cho khung hiển thị TRỄ: shift = smoothedTime(W) − rawAtTime(t_hiển_thị).
   */
  smoothedTime(
    windowSeconds: number | undefined | null,
    fps: number = 30,
  ): { x: number; y: number; frames: number; windowSeconds: number } {
    const f = typeof fps === "number" && Number.isFinite(fps) && fps > 0 ? fps : 30;
    const w = typeof windowSeconds === "number" && Number.isFinite(windowSeconds) && windowSeconds > 0
      ? windowSeconds
      : 0;
    const n = this.history.length;
    if (n === 0 || w <= 0) return { x: 0, y: 0, frames: 0, windowSeconds: w };
    const tNow = this.lastFrameIdx / f;
    const avg = this.averageRawOver(tNow - w, tNow, f);
    return { x: avg.ix / w, y: avg.iy / w, frames: avg.frames, windowSeconds: w };
  }

  /**
   * Vị trí ĐÃ LÀM MƯỢT CÓ TÂM tại thời điểm tCenter (giây) — đợt 263 P1
   * (arm F): trung bình vị trí thô trên [tCenter−W/2, tCenter+W/2]
   * (cùng W, cùng tích phân hình thang như smoothedTime — chỉ đổi vị
   * trí cửa sổ). Dùng cho khung hiển thị TRỄ: tCenter = thời điểm khung
   * trễ, mẫu tương lai tới tCenter+W/2 đã có nhờ delay 7f (W = 1/3 s →
   * cần +5f, dư 2f). Ngoài lịch sử thì kẹp về mẫu biên (rawAtTime):
   * trước mẫu đầu = mẫu đầu, sau mẫu cuối = mẫu cuối. W ≤ 0 / rỗng →
   * {0, 0, frames 0} như smoothedTime.
   */
  smoothedCenteredAtTime(
    tCenterSec: number,
    windowSeconds: number | undefined | null,
    fps: number = 30,
  ): { x: number; y: number; frames: number; windowSeconds: number } {
    const f = typeof fps === "number" && Number.isFinite(fps) && fps > 0 ? fps : 30;
    const w = typeof windowSeconds === "number" && Number.isFinite(windowSeconds) && windowSeconds > 0
      ? windowSeconds
      : 0;
    const n = this.history.length;
    if (n === 0 || w <= 0) return { x: 0, y: 0, frames: 0, windowSeconds: w };
    const tc = typeof tCenterSec === "number" && Number.isFinite(tCenterSec) ? tCenterSec : this.lastFrameIdx / f;
    const avg = this.averageRawOver(tc - w / 2, tc + w / 2, f);
    return { x: avg.ix / w, y: avg.iy / w, frames: avg.frames, windowSeconds: w };
  }

  /**
   * Trung bình vị trí thô CÓ TRỌNG SỐ trên [t0, t1] (giây) — đợt 264 P1
   * (arm G): tích phân hình thang của raw(t)·w(t) và của w(t) trên đường
   * gấp khúc nội suy (rawAtTime — kẹp về mẫu biên ngoài lịch sử), cắt
   * tại mọi thời điểm mẫu trong (t0, t1) như averageRawOver. weightFn
   * nhận thời gian tuyệt đối (giây). Trả ∫raw·w (ix/iy), ∫w (iw) và số
   * mẫu ĐÃ VẼ trong [t0, t1]. w ≡ 1 thì ix/iw = trung bình hộp đều.
   */
  private averageRawWeightedOver(
    t0: number,
    t1: number,
    f: number,
    weightFn: (t: number) => number,
  ): { ix: number; iy: number; iw: number; frames: number } {
    const n = this.history.length;
    const cuts: number[] = [t0];
    let frames = 0;
    for (let i = 0; i < n; i++) {
      const ti = this.history[i].frameIdx / f;
      if (ti > t0 && ti < t1) cuts.push(ti);
      if (ti >= t0 && ti <= t1) frames++;
    }
    cuts.push(t1);
    let ix = 0;
    let iy = 0;
    let iw = 0;
    for (let i = 1; i < cuts.length; i++) {
      const a = cuts[i - 1];
      const b = cuts[i];
      const dt = b - a;
      if (dt <= 0) continue;
      const ax = this.rawAtTime(a, f);
      const bx = this.rawAtTime(b, f);
      const wa = weightFn(a);
      const wb = weightFn(b);
      ix += ((ax.x * wa + bx.x * wb) / 2) * dt;
      iy += ((ax.y * wa + bx.y * wb) / 2) * dt;
      iw += ((wa + wb) / 2) * dt;
    }
    return { ix, iy, iw, frames };
  }

  /**
   * Vị trí ĐÃ LÀM MƯỢT GAUSSIAN CÓ TÂM tại thời điểm tCenter (giây) —
   * đợt 264 P1 (arm G): trung bình có trọng số Gaussian của vị trí thô
   * trên [tCenter−W/2, tCenter+W/2], σ = W / sigmaRatio (mặc định 4 →
   * cửa sổ ±2σ). Chuẩn hoá bằng ∫w trên đúng cửa sổ (không phải khối
   * lượng toàn phần) nên cắt đuôi không làm lệch chuẩn. Ngoài lịch sử
   * thì kẹp về mẫu biên (rawAtTime). W ≤ 0 / rỗng / ∫w ≤ 0 → {0, 0,
   * frames 0} như smoothedTime. sigmaRatio không hợp lệ → về 4.
   */
  smoothedGaussianCenteredAtTime(
    tCenterSec: number,
    windowSeconds: number | undefined | null,
    fps: number = 30,
    sigmaRatio: number = STABILIZE_GAUSSIAN_SIGMA_RATIO,
  ): { x: number; y: number; frames: number; windowSeconds: number } {
    const f = typeof fps === "number" && Number.isFinite(fps) && fps > 0 ? fps : 30;
    const w = typeof windowSeconds === "number" && Number.isFinite(windowSeconds) && windowSeconds > 0
      ? windowSeconds
      : 0;
    const n = this.history.length;
    if (n === 0 || w <= 0) return { x: 0, y: 0, frames: 0, windowSeconds: w };
    const ratio = typeof sigmaRatio === "number" && Number.isFinite(sigmaRatio) && sigmaRatio > 0
      ? sigmaRatio
      : STABILIZE_GAUSSIAN_SIGMA_RATIO;
    const sigma = w / ratio;
    const tc = typeof tCenterSec === "number" && Number.isFinite(tCenterSec) ? tCenterSec : this.lastFrameIdx / f;
    const t0 = tc - w / 2;
    const t1 = tc + w / 2;
    const gauss = (t: number): number => {
      const d = (t - tc) / sigma;
      return Math.exp(-(d * d) / 2);
    };
    const avg = this.averageRawWeightedOver(t0, t1, f, gauss);
    if (avg.iw <= 0) return { x: 0, y: 0, frames: avg.frames, windowSeconds: w };
    return { x: avg.ix / avg.iw, y: avg.iy / avg.iw, frames: avg.frames, windowSeconds: w };
  }

  /**
   * Vị trí ĐÃ LÀM MƯỢT MARTINGALE-CENTERED tại mẫu cuối (đợt 276 P1,
   * arm Q): [∫_{tNow−W}^{tNow} raw(u)du + W·raw(tNow)] / (2W) — trung
   * bình có tâm span 2W, nửa tương lai [tNow, tNow+W] dự đoán hằng số
   * bằng raw(tNow) (martingale). Cùng tích phân hình thang trên đường
   * gấp khúc nội suy như smoothedTime; chỉ khác công thức gộp.
   * W ≤ 0 / rỗng → {0, 0, frames 0} như smoothedTime.
   */
  smoothedMartingaleCentered(
    windowSeconds: number | undefined | null,
    fps: number = 30,
  ): { x: number; y: number; frames: number; windowSeconds: number } {
    const f = typeof fps === "number" && Number.isFinite(fps) && fps > 0 ? fps : 30;
    const w = typeof windowSeconds === "number" && Number.isFinite(windowSeconds) && windowSeconds > 0
      ? windowSeconds
      : 0;
    const n = this.history.length;
    if (n === 0 || w <= 0) return { x: 0, y: 0, frames: 0, windowSeconds: w };
    const tNow = this.lastFrameIdx / f;
    const avg = this.averageRawOver(tNow - w, tNow, f);
    return {
      x: (avg.ix + w * this.rawX) / (2 * w),
      y: (avg.iy + w * this.rawY) / (2 * w),
      frames: avg.frames,
      windowSeconds: w,
    };
  }

  /**
   * Vị trí ĐÃ LÀM MƯỢT MARTINGALE-GAUSSIAN tại mẫu cuối (đợt 277 P1,
   * arm R): trung bình có trọng số Gaussian w(u)=exp(−u²/(2σ²)) trên
   * [tNow−W, tNow+W], σ=W/2, nửa tương lai dự đoán hằng số raw(tNow)
   * (martingale như Q — rawAtTime kẹp về mẫu cuối nên tích phân
   * tương lai = raw(tNow)·∫w đúng theo xây dựng). Cùng tích phân
   * hình thang có trọng số như smoothedGaussianCenteredAtTime.
   * W ≤ 0 / rỗng / ∫w ≤ 0 → {0, 0, frames 0} như smoothedTime.
   */
  smoothedMartingaleGaussian(
    windowSeconds: number | undefined | null,
    fps: number = 30,
  ): { x: number; y: number; frames: number; windowSeconds: number } {
    const f = typeof fps === "number" && Number.isFinite(fps) && fps > 0 ? fps : 30;
    const w = typeof windowSeconds === "number" && Number.isFinite(windowSeconds) && windowSeconds > 0
      ? windowSeconds
      : 0;
    const n = this.history.length;
    if (n === 0 || w <= 0) return { x: 0, y: 0, frames: 0, windowSeconds: w };
    const tNow = this.lastFrameIdx / f;
    const sigma = w / 2;
    const gauss = (t: number): number => {
      const d = (t - tNow) / sigma;
      return Math.exp(-(d * d) / 2);
    };
    const past = this.averageRawWeightedOver(tNow - w, tNow, f, gauss);
    const future = this.averageRawWeightedOver(tNow, tNow + w, f, gauss);
    const iw = past.iw + future.iw;
    if (iw <= 0) return { x: 0, y: 0, frames: past.frames, windowSeconds: w };
    return {
      x: (past.ix + future.ix) / iw,
      y: (past.iy + future.iy) / iw,
      frames: past.frames,
      windowSeconds: w,
    };
  }

  /**
   * Vị trí ĐÃ LÀM MƯỢT MARTINGALE-DELAY tại khung hiển thị trễ
   * tCenterSec (đợt 278 P1, arm S): [∫_{t_d−W}^{min(t_d+W,tNow)}
   * raw(u)du + max(0, t_d+W−tNow)·raw(tNow)] / (2W) — span 2W như
   * Q, nhưng phần tương lai đã đo được (nhờ delay hiển thị 7f) dùng
   * mẫu thật, chỉ phần chưa tới mới dự đoán martingale. t_d = tNow
   * → đúng Q; t_d+W ≤ tNow → hộp có tâm đầy đủ. Cùng tích phân
   * hình thang như smoothedMartingaleCentered. W ≤ 0 / rỗng →
   * {0, 0, frames 0} như smoothedTime.
   */
  smoothedMartingaleDelayedAtTime(
    tCenterSec: number,
    windowSeconds: number | undefined | null,
    fps: number = 30,
  ): { x: number; y: number; frames: number; windowSeconds: number } {
    const f = typeof fps === "number" && Number.isFinite(fps) && fps > 0 ? fps : 30;
    const w = typeof windowSeconds === "number" && Number.isFinite(windowSeconds) && windowSeconds > 0
      ? windowSeconds
      : 0;
    const n = this.history.length;
    if (n === 0 || w <= 0) return { x: 0, y: 0, frames: 0, windowSeconds: w };
    const tNow = this.lastFrameIdx / f;
    const tc = typeof tCenterSec === "number" && Number.isFinite(tCenterSec) ? tCenterSec : tNow;
    const realEnd = Math.min(tc + w, tNow);
    const avg = this.averageRawOver(tc - w, realEnd, f);
    const futureSec = Math.max(0, tc + w - tNow);
    return {
      x: (avg.ix + futureSec * this.rawX) / (2 * w),
      y: (avg.iy + futureSec * this.rawY) / (2 * w),
      frames: avg.frames,
      windowSeconds: w,
    };
  }

  /**
   * Ghi nhận một correction (px khổ ước lượng) vào max |correction| —
   * đợt 263 P1 (arm F): nhánh delay có tâm tính correction từ
   * smoothedCenteredAtTime − rawAtTime (không qua correctionTime nên
   * maxCorr không tự cập nhật) — observe để fix-zoom dùng max
   * |correction có tâm| thay vì max |correction nhân quả|. Đơn điệu
   * tăng; bỏ qua NaN; reset đưa về 0.
   */
  observeCorrection(x: number, y: number): void {
    if (typeof x === "number" && Number.isFinite(x)) {
      this.maxCorrX = Math.max(this.maxCorrX, Math.abs(x));
    }
    if (typeof y === "number" && Number.isFinite(y)) {
      this.maxCorrY = Math.max(this.maxCorrY, Math.abs(y));
    }
  }

  /**
   * Correction theo CỬA SỔ THỜI GIAN (đợt 247 P1 — thay correction()
   * theo số mẫu): smoothed = trung bình vị trí thô trên [t−W, t],
   * với t = frameIdx/fps, W = windowSeconds. Vị trí thô giữa 2 mẫu
   * ĐÃ VẼ được NỘI SUY TUYẾN TÍNH theo thời gian (không phải trung
   * bình 1–2 mẫu thưa trong cửa sổ — trên VM tick thưa ~0,25s/vẽ,
   * cửa sổ 0,33s chỉ chứa 1–2 mẫu nên trung bình mẫu gần như = raw,
   * correction ≈ 0, preview ≈ khung rung thô); tích phân tính CHÍNH
   * XÁC từng đoạn bằng quy tắc hình thang trên đường gấp khúc nội suy.
   * Trước mẫu đầu (seed, x=0) coi vị trí = 0 (camera ở mốc reset) nên
   * cửa sổ tràn trước seed vẫn chia cho đủ W. Trả frames = số mẫu ĐÃ
   * VẼ nằm trong cửa sổ (để hook/debug), windowSeconds = W đã dùng.
   * Lịch sử rỗng / W ≤ 0 → correction 0.
   * Đợt 249 P1: triển khai lại qua smoothedTime + rawAtTime (cùng toán
   * học — test 247/248 khóa lại: correction = smoothed − raw(tNow)).
   */
  correctionTime(
    windowSeconds: number | undefined | null,
    fps: number = 30,
  ): { x: number; y: number; frames: number; windowSeconds: number; maxCorrX: number; maxCorrY: number } {
    const f = typeof fps === "number" && Number.isFinite(fps) && fps > 0 ? fps : 30;
    const sm = this.smoothedTime(windowSeconds, f);
    const n = this.history.length;
    if (n === 0 || sm.windowSeconds <= 0) {
      return { x: 0, y: 0, frames: 0, windowSeconds: sm.windowSeconds, maxCorrX: this.maxCorrX, maxCorrY: this.maxCorrY };
    }
    const cx = sm.x - this.rawX;
    const cy = sm.y - this.rawY;
    // Đợt 247 P1 fix-zoom: cập nhật max |correction| tới nay (xấp xỉ nhân
    // quả zoom tối ưu toàn-clip của vidstab — xem maxCorrection).
    this.maxCorrX = Math.max(this.maxCorrX, Math.abs(cx));
    this.maxCorrY = Math.max(this.maxCorrY, Math.abs(cy));
    return { x: cx, y: cy, frames: sm.frames, windowSeconds: sm.windowSeconds, maxCorrX: this.maxCorrX, maxCorrY: this.maxCorrY };
  }
}

/**
 * Chọn khung hiển thị TRỄ trong ring buffer delay (đợt 249 P1 — parent
 * CHẤP NHẬN delay ~7 frame ở (k)-248): trong các entry {frameIdx,
 * timeSec} (đã sắp theo thời gian tăng dần), lấy entry MỚI NHẤT mà
 * timeSec ≤ nowTimeSec − delaySec — tức khung gần nhất với mốc
 * (now − delay) mà không vượt quá nó. Trả null khi chưa có entry nào đủ
 * cũ (đầu clip / mới seek — caller hiển thị khung hiện tại, hành vi cũ).
 * Không giả định tick đều: chọn theo thời gian video, không theo số tick.
 */
export interface StabilizeDelayEntry {
  frameIdx: number;
  timeSec: number;
}

export function selectDelayedEntry(
  entries: StabilizeDelayEntry[],
  nowTimeSec: number,
  delaySec: number,
): StabilizeDelayEntry | null {
  if (!entries || entries.length === 0) return null;
  if (!Number.isFinite(nowTimeSec) || !Number.isFinite(delaySec) || delaySec < 0) return null;
  const target = nowTimeSec - delaySec;
  let best: StabilizeDelayEntry | null = null;
  for (const e of entries) {
    if (e.timeSec <= target) best = e;
    else break;
  }
  return best;
}

/**
 * Nhãn frame cho estimator stabilize: frame THẬT SỰ được vẽ (đợt 250 P1
 * — sửa gốc rễ đợt 249 §6a). Thuần (không DOM): caller đọc các ứng viên
 * rồi đưa vào đây; thứ tự ưu tiên:
 *   1. "rvfc" — frame trình chiếu gần nhất theo metadata
 *      requestVideoFrameCallback (mediaTime) của video element: drawImage
 *      lấy mẫu khung trình chiếu (không phải đồng hồ currentTime — đồng
 *      hồ media chạy trước trình chiếu tới ~1 frame, xem chẩn đoán đợt
 *      97 Y2 / 98 Z2: ctDeltaMs > 33,3 ms @30fps nghĩa là element đã sang
 *      frame kế trong khi khung trình chiếu vẫn là frame cũ).
 *   2. "ct-fresh" — videoFrameIndex(currentTime) đọc SÁT TRƯỚC drawImage
 *      của estimator (chỉ có nghĩa khi drawSrc CHÍNH LÀ video element —
 *      caller chỉ đưa ctFresh khi drawSrc === srcEl là video; drawSrc là
 *      canvas thì pixels đã cố định từ lúc canvas được vẽ nên ctFresh
 *      phải là null). Cửa sổ race còn ~µs (cùng task đồng bộ) thay vì
 *      5–50 ms như nhãn tick cũ.
 *   3. "tick" — nhãn cũ floor(currentTime) đọc đầu tick (fallback khi
 *      rVFC chưa bắn callback nào — vd WebKitGTK không bắn rVFC — và
 *      drawSrc không phải video element).
 * Ứng viên âm / không hữu hạn bị bỏ qua. exp-traj250 đối chiếu offline
 * cả 3 nhãn trên cùng delta đo được để xác minh nhãn nào đúng — xem
 * LIMITS §6.
 */
export type StabilizeLabelSource = "rvfc" | "ct-fresh" | "tick";
export interface StabilizeDrawLabel {
  frameIdx: number;
  source: StabilizeLabelSource;
}
export function stabilizePickDrawLabel(
  tickFrameIdx: number,
  rvfcFrameIdx: number | null | undefined,
  ctFreshFrameIdx: number | null | undefined,
  // Đợt 253 P1 (1) — ép nguồn nhãn cho A/B validity: "tick" bỏ qua cả
  // rVFC lẫn ct-fresh; "rvfc" dùng rVFC khi có, rơi về tick khi chưa có
  // (không dùng ct-fresh — mode rVFC thuần); null/undefined = thứ tự
  // ưu tiên cũ (rVFC > ct-fresh > tick).
  force?: StabilizeLabelForce,
): StabilizeDrawLabel {
  const tick = Number.isFinite(tickFrameIdx) && tickFrameIdx >= 0 ? Math.floor(tickFrameIdx) : -1;
  if (force === "tick") {
    return { frameIdx: tick, source: "tick" };
  }
  if (force === "rvfc") {
    if (typeof rvfcFrameIdx === "number" && Number.isFinite(rvfcFrameIdx) && rvfcFrameIdx >= 0) {
      return { frameIdx: Math.floor(rvfcFrameIdx), source: "rvfc" };
    }
    return { frameIdx: tick, source: "tick" };
  }
  if (typeof rvfcFrameIdx === "number" && Number.isFinite(rvfcFrameIdx) && rvfcFrameIdx >= 0) {
    return { frameIdx: Math.floor(rvfcFrameIdx), source: "rvfc" };
  }
  if (typeof ctFreshFrameIdx === "number" && Number.isFinite(ctFreshFrameIdx) && ctFreshFrameIdx >= 0) {
    return { frameIdx: Math.floor(ctFreshFrameIdx), source: "ct-fresh" };
  }
  return { frameIdx: tick, source: "tick" };
}

/**
 * Kích thước slot canvas ring buffer delay (đợt 250 P1 — FPS): slot theo
 * kích thước THẬT của nguồn vẽ (video: videoWidth×videoHeight; canvas:
 * width×height) thay vì ép về letterbox dw×dh như đợt 249 — offscreen
 * enhancePreviewSource đã scale nguồn về dw×dh khi vẽ (cùng 1 lần
 * drawImage), nên ring không cần upscale trước: video 1280×720 → copy
 * 1:1 thay vì upscale 1449×815 (~20% pixel ghi ít hơn mỗi tick), và
 * chỉ còn 1 lần resample trên đường hiển thị thay vì 2. Nguồn không có
 * kích thước hợp lệ (0 / NaN — vd VideoFrame chưa sẵn) → fallback dw×dh
 * (hành vi cũ). Tỉ lệ khung giữ nguyên (cùng aspect) nên shift/zoom
 * tính theo dw×dh không đổi.
 */
export function stabilizeRingSlotSize(
  srcW: number | null | undefined,
  srcH: number | null | undefined,
  dw: number,
  dh: number,
): { w: number; h: number } {
  if (
    typeof srcW === "number" && Number.isFinite(srcW) && srcW > 0 &&
    typeof srcH === "number" && Number.isFinite(srcH) && srcH > 0
  ) {
    return { w: Math.round(srcW), h: Math.round(srcH) };
  }
  return { w: Math.max(2, Math.round(dw)), h: Math.max(2, Math.round(dh)) };
}

/**
 * Hình học vẽ GỘP draw chính (đợt 251 P1 — FPS): thay vì vẽ khung đã
 * enhance qua enhanceCanvas rồi vẽ canvas đó lên ctx chính (2 lần
 * drawImage full-res/tick), vẽ TRỰC TIẾP khung (ring trễ hoặc hiện tại)
 * lên ctx chính với đúng hình học của enhancePreviewSource (zoom crop
 * quanh tâm + shift stabilize), kẹp trong hình chữ nhật letterbox.
 *   zx = (dw·(zoom−1))/2, zy = (dh·(zoom−1))/2 (crop quanh tâm như
 *   enhancePreviewSource); dest = (ox−zx+shiftX, oy−zy+shiftY,
 *   dw·zoom, dh·zoom); clip = hình chữ nhật letterbox (ox, oy, dw, dh)
 *   — khớp việc enhanceCanvas (khổ dw×dh) cắt phần vẽ tràn viền.
 * Thuần (không DOM) để unit test khóa hình học.
 */
export interface StabilizeFoldDrawRect {
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface StabilizeFoldDrawGeometry {
  dest: StabilizeFoldDrawRect;
  clip: StabilizeFoldDrawRect;
}
export function stabilizeFoldDrawGeometry(
  ox: number,
  oy: number,
  dw: number,
  dh: number,
  zoom: number,
  shiftX: number,
  shiftY: number,
): StabilizeFoldDrawGeometry {
  const z = typeof zoom === "number" && Number.isFinite(zoom) && zoom > 0 ? zoom : 1;
  const zx = (dw * (z - 1)) / 2;
  const zy = (dh * (z - 1)) / 2;
  return {
    dest: {
      x: ox - zx + (Number.isFinite(shiftX) ? shiftX : 0),
      y: oy - zy + (Number.isFinite(shiftY) ? shiftY : 0),
      w: dw * z,
      h: dh * z,
    },
    clip: { x: ox, y: oy, w: dw, h: dh },
  };
}

/**
 * Điều kiện gộp draw chính (đợt 251 P1 — thuần, không DOM): chỉ gộp khi
 * đường vẽ cuối là đường thường trực tiếp (không mask/SR/motion-blur/
 * track-shift — các đường đó tiêu thụ drawSrc dạng canvas hoặc vẽ nhiều
 * lần) VÀ globalAlpha hiệu dụng = 1 (khi G < 1, blend denoise 2 lần vẽ
 * trên ctx không còn bằng đúng composite 1 lần trên offscreen — xem
 * LIMITS §2; khi đó giữ đường offscreen cũ). needsOffscreenWork = điều
 * kiện vào enhancePreviewSource (needsOffscreen || shift ≠ 0 || delay).
 */
export function stabilizeFoldDrawEligible(opts: {
  needsOffscreenWork: boolean;
  hasMask: boolean;
  hasSR: boolean;
  hasGhosts: boolean;
  hasTrackShift: boolean;
  globalAlpha: number;
}): boolean {
  return (
    opts.needsOffscreenWork &&
    !opts.hasMask &&
    !opts.hasSR &&
    !opts.hasGhosts &&
    !opts.hasTrackShift &&
    opts.globalAlpha === 1
  );
}

/**
 * Shift + zoom cho MỘT khung hiển thị từ vị trí đã làm mượt + vị trí thô
 * tại khung đó (đợt 249 P1 — dùng chung cho khung hiện tại lẫn khung trễ,
 * thay công thức nội tuyến trong preview.tsx):
 *   shift = (smoothed − rawAt) × tỉ lệ khổ ước lượng → letterbox;
 *   zoom = max(zoom che viền theo shift, zoom theo max |correction| tới
 *   nay — fix-zoom đợt 247). Cùng toán học với code cũ khi
 *   smoothed − rawAt = correction hiện tại.
 */
export function stabilizeShiftZoomFor(
  smoothed: { x: number; y: number },
  rawAt: { x: number; y: number },
  maxCorr: { x: number; y: number },
  dw: number,
  dh: number,
  // Đợt 269 P1 — ARM K: khổ ước lượng (mặc định 128×72 = hành vi B/J;
  // K full-res dùng dw×dh → tỉ lệ đổi về 1).
  estimateW: number = STABILIZE_ESTIMATE_W,
  estimateH: number = STABILIZE_ESTIMATE_H,
): { shiftX: number; shiftY: number; zoom: number; zoomClamped: boolean } {
  const scaleX = stabilizeShiftScale(dw, estimateW);
  const scaleY = dh > 0 ? dh / estimateH : 0;
  const shiftX = (smoothed.x - rawAt.x) * scaleX;
  const shiftY = (smoothed.y - rawAt.y) * scaleY;
  const zoomInfo = stabilizeZoomForShift(shiftX, shiftY, dw, dh);
  const maxZoomInfo = stabilizeZoomForShift(maxCorr.x * scaleX, maxCorr.y * scaleY, dw, dh);
  return {
    shiftX,
    shiftY,
    zoom: Math.max(zoomInfo.zoom, maxZoomInfo.zoom),
    zoomClamped: zoomInfo.clamped || maxZoomInfo.clamped,
  };
}

/**
 * Zoom cần để dịch khung (shiftX, shiftY) mà không lộ viền: z ≥
 * 1 + |sx|/w và 1 + |sy|/h (crop quanh tâm). Kẹp [1, STABILIZE_ZOOM_MAX];
 * clamped=true khi shift vượt trần (viền có thể lộ ở frame đó).
 */
export function stabilizeZoomForShift(
  shiftX: number,
  shiftY: number,
  width: number,
  height: number,
): { zoom: number; clamped: boolean } {
  if (!Number.isFinite(shiftX) || !Number.isFinite(shiftY) || width <= 0 || height <= 0) {
    return { zoom: 1, clamped: false };
  }
  const need = Math.max(1 + Math.abs(shiftX) / width, 1 + Math.abs(shiftY) / height);
  if (need <= 1) return { zoom: 1, clamped: false };
  if (need >= STABILIZE_ZOOM_MAX) return { zoom: STABILIZE_ZOOM_MAX, clamped: true };
  return { zoom: need, clamped: false };
}

/**
 * Zoom ÁP DỤNG cho stabilize (đợt 246 P1 — BỎ zoom floor gợi ý khi có
 * correction thật). Đo MAE theo từng mức zoom (LIMITS §2): zoom gợi ý
 * 1.023 (smoothing 10) một mình đã cho MAE 16,48 trên khung tĩnh —
 * bằng đúng parity đo được đợt 245 — tức lệch chủ đạo là tỉ lệ 2,3%,
 * không phải chuyển động. Correction thật đã có zoom che viền riêng
 * (stabilizeZoomForShift, ≥ 1 theo đúng shift) nên không cần floor
 * nữa: có correction → dùng zoom của correction; estimator thất bại
 * (corr null) → giữ zoom gợi ý cũ (hành vi zoom-only đợt 60–244, không
 * crash / không đổi đột ngột). Frame đầu/seek (seed, shift 0) → zoom 1.
 */
export function stabilizeAppliedZoom(
  planZoom: number,
  corr: { zoom: number } | null,
): number {
  return corr ? corr.zoom : planZoom;
}

/**
 * Tỉ lệ đổi từ khổ ước lượng sang khổ letterbox: shift ở khổ 160×90
 * nhân với dw/160 ra px ở khổ dw×dh (dh tỉ lệ cùng vì cùng aspect
 * khi letterbox — dw/160 == dh/90).
 * Đợt 269 P1 — ARM K: estimateW mặc định 128 (hành vi B/J); K full-res
 * dùng dw → tỉ lệ 1.
 */
export function stabilizeShiftScale(letterboxWidth: number, estimateW: number = STABILIZE_ESTIMATE_W): number {
  return letterboxWidth > 0 ? letterboxWidth / estimateW : 0;
}

/**
 * Bộ đếm thời gian tracking stabilize (đợt 248 P1 — nợ (d)-247: PROFILE
 * TÁCH chi phí tracking vs transform/canvas trước khi nhận mục tiêu
 * FPS ≥ 1,00×). Thuần (không DOM): preview.tsx cộng thời gian thật của
 * estimateStabilizeCorrection (drawImage 160×90 + getImageData + luma
 * + estimateTranslation + correctionTime) vào đây; harness đọc
 * window.__vcutStabilizeProfile rồi đối chiếu với __vcutRenderFrameMs
 * (tổng renderFrame/tick) và paints/s:
 *   tracking ≈ avgMs; transform/draw thêm ≈ (frameMs_stab − frameMs_off) − avgMs.
 * add() chỉ nhận ms hữu hạn ≥ 0 (bỏ qua giá trị lỗi, không làm lệch trung bình).
 */
export class StabilizeProfile {
  private totalMs = 0;
  private calls = 0;
  /**
   * Đợt 250 P1 — TÁCH CHI PHÍ STABILIZE (nợ FPS (3)-249: tracking
   * 15,5–17,9 ms/lần nhưng chưa biết bao nhiêu là capture (drawImage +
   * getImageData + luma) và bao nhiêu là search (block-matching), và
   * ring push + offscreen enhance ngoài estimator tốn bao nhiêu —
   * phép trừ (frameMs_stab − frameMs_off) − trackAvgMs ở 249 chỉ cho
   * tổng dư, không tách được 2 thành phần). 4 bucket riêng, cùng quy
   * tắc add() (chỉ nhận ms hữu hạn ≥ 0); total/count/avgMs cũ GIỮ
   * NGUYÊN để harness cũ + test 248 không đổi.
   */
  private captureMs = 0;
  private captureCalls = 0;
  /**
   * Đợt 253 P1 (7) — TÁCH CAPTURE: readback (drawImage + getImageData)
   * vs luma (luma709FromRgbaU8) để biết chi phí từng phần trong bucket
   * capture (đợt 252: capture pooled 7,62 ms/lần là bucket lớn nhất
   * trong tracking nhưng chưa biết bao nhiêu là đọc pixels, bao nhiêu
   * là chuyển luma). capture (tổng) GIỮ NGUYÊN để harness cũ không đổi.
   */
  private captureReadbackMs = 0;
  private captureReadbackCalls = 0;
  private captureLumaMs = 0;
  private captureLumaCalls = 0;
  private searchMs = 0;
  private searchCalls = 0;
  private ringMs = 0;
  private ringCalls = 0;
  private offscreenMs = 0;
  private offscreenCalls = 0;
  /** Đợt 251 P1 — bucket draw/held/folded (xem addDraw/addHeld/addFolded). */
  private drawMs = 0;
  private drawCalls = 0;
  private heldMs = 0;
  private heldCalls = 0;
  private foldedCount = 0;
  private estimateSkippedCount = 0;

  add(ms: number): void {
    if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return;
    this.totalMs += ms;
    this.calls++;
  }

  reset(): void {
    this.totalMs = 0;
    this.calls = 0;
    this.captureMs = 0;
    this.captureCalls = 0;
    this.captureReadbackMs = 0;
    this.captureReadbackCalls = 0;
    this.captureLumaMs = 0;
    this.captureLumaCalls = 0;
    this.searchMs = 0;
    this.searchCalls = 0;
    this.ringMs = 0;
    this.ringCalls = 0;
    this.offscreenMs = 0;
    this.offscreenCalls = 0;
    this.drawMs = 0;
    this.drawCalls = 0;
    this.heldMs = 0;
    this.heldCalls = 0;
    this.foldedCount = 0;
    this.estimateSkippedCount = 0;
  }

  get total(): number {
    return this.totalMs;
  }

  get count(): number {
    return this.calls;
  }

  /** Thời gian tracking trung bình mỗi lần ước lượng (ms); 0 khi chưa có mẫu. */
  get avgMs(): number {
    return this.calls === 0 ? 0 : this.totalMs / this.calls;
  }

  /** drawImage xuống khổ ước lượng + getImageData + luma709. */
  addCapture(ms: number): void {
    if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return;
    this.captureMs += ms;
    this.captureCalls++;
  }

  get captureTotal(): number {
    return this.captureMs;
  }

  get captureCount(): number {
    return this.captureCalls;
  }

  get captureAvgMs(): number {
    return this.captureCalls === 0 ? 0 : this.captureMs / this.captureCalls;
  }

  /** drawImage xuống khổ ước lượng + getImageData (phần readback của capture). */
  addCaptureReadback(ms: number): void {
    if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return;
    this.captureReadbackMs += ms;
    this.captureReadbackCalls++;
  }

  get captureReadbackTotal(): number {
    return this.captureReadbackMs;
  }

  get captureReadbackCount(): number {
    return this.captureReadbackCalls;
  }

  get captureReadbackAvgMs(): number {
    return this.captureReadbackCalls === 0 ? 0 : this.captureReadbackMs / this.captureReadbackCalls;
  }

  /** luma709FromRgbaU8 (phần chuyển luma của capture). */
  addCaptureLuma(ms: number): void {
    if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return;
    this.captureLumaMs += ms;
    this.captureLumaCalls++;
  }

  get captureLumaTotal(): number {
    return this.captureLumaMs;
  }

  get captureLumaCount(): number {
    return this.captureLumaCalls;
  }

  get captureLumaAvgMs(): number {
    return this.captureLumaCalls === 0 ? 0 : this.captureLumaMs / this.captureLumaCalls;
  }

  /** Block-matching estimateTranslation. */
  addSearch(ms: number): void {
    if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return;
    this.searchMs += ms;
    this.searchCalls++;
  }

  get searchTotal(): number {
    return this.searchMs;
  }

  get searchCount(): number {
    return this.searchCalls;
  }

  get searchAvgMs(): number {
    return this.searchCalls === 0 ? 0 : this.searchMs / this.searchCalls;
  }

  /** Ring buffer delay push (drawImage full-res 1 khung vào slot). */
  addRing(ms: number): void {
    if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return;
    this.ringMs += ms;
    this.ringCalls++;
  }

  get ringTotal(): number {
    return this.ringMs;
  }

  get ringCount(): number {
    return this.ringCalls;
  }

  get ringAvgMs(): number {
    return this.ringCalls === 0 ? 0 : this.ringMs / this.ringCalls;
  }

  /** Offscreen enhancePreviewSource khi stabilize bật (shift/zoom/blur). */
  addOffscreen(ms: number): void {
    if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return;
    this.offscreenMs += ms;
    this.offscreenCalls++;
  }

  get offscreenTotal(): number {
    return this.offscreenMs;
  }

  get offscreenCount(): number {
    return this.offscreenCalls;
  }

  get offscreenAvgMs(): number {
    return this.offscreenCalls === 0 ? 0 : this.offscreenMs / this.offscreenCalls;
  }

  /** Lần vẽ cuối lên canvas hiển thị (đường thường trực tiếp — cả khi
   * gộp lẫn không gộp; đợt 251 P1: tách chi phí draw chính khỏi phần dư). */
  addDraw(ms: number): void {
    if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return;
    this.drawMs += ms;
    this.drawCalls++;
  }

  get drawTotal(): number {
    return this.drawMs;
  }

  get drawCount(): number {
    return this.drawCalls;
  }

  get drawAvgMs(): number {
    return this.drawCalls === 0 ? 0 : this.drawMs / this.drawCalls;
  }

  /** Copy khung tươi vào held-frame cache (storeHeldFrame — đợt 251 P1:
   * tách chi phí copy giữ khung khỏi phần dư). */
  addHeld(ms: number): void {
    if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return;
    this.heldMs += ms;
    this.heldCalls++;
  }

  get heldTotal(): number {
    return this.heldMs;
  }

  get heldCount(): number {
    return this.heldCalls;
  }

  get heldAvgMs(): number {
    return this.heldCalls === 0 ? 0 : this.heldMs / this.heldCalls;
  }

  /** Số lần vẽ gộp draw chính đã áp (đợt 251 P1 — đếm, không phải ms). */
  addFolded(): void {
    this.foldedCount++;
  }

  get foldedTotal(): number {
    return this.foldedCount;
  }

  /** So tick bo qua uoc luong that (stride — dot 254 P1, dem, khong phai ms). */
  addEstimateSkipped(): void {
    this.estimateSkippedCount++;
  }

  get estimateSkippedTotal(): number {
    return this.estimateSkippedCount;
  }
}

/**
 * Đợt 308 P1 — ARM AV: Q + PROJECTION-PROFILE marginal bands=8
 * (trục hồ sơ chiếu biên row/col: dx từ hồ sơ cột của 8 dải
 * ngang, dy từ hồ sơ hàng của 8 dải dọc, SAD 1D ±maxShift +
 * nội suy parabol, trung vị dải; KHÁC block-matching/metric AC,
 * phase AF, biểu diễn aux AG–AU, dense flow AD/AT/AU, ECC AH,
 * điểm thưa AI, SGM AN). Nền Q nguyên vẹn; chỉ đổi
 * estimateTranslation. Cờ TẮT = hành vi cũ.
 */
export const STABILIZE_PROJ_AV = false;
export const STABILIZE_PROJ_AV_BANDS = 8;
/**
 * Projection-profile translation (đợt 308 P1): cùng quy ước dấu
 * bench-308 xác minh trên GT. Trả null khi đầu vào không hợp lệ
 * (caller fallback block cũ). blocksUsed=5 tương thích cổng tracked.
 */
export function stabilizeProjTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): { dx: number; dy: number; confidence: number; blocksUsed: number; meanBestSad: number } | null {
  if (!prev || !curr || prev.length !== width * height ||
    curr.length !== width * height ||
    width < 2 * maxShift + blockW || height < 2 * maxShift + blockH) {
    return null;
  }
  const bands = STABILIZE_PROJ_AV_BANDS;
  const search = (p: Float64Array, c: Float64Array): number => {
    const n = p.length;
    const costs = new Float64Array(2 * maxShift + 1);
    let best = Infinity; let bd = 0;
    for (let d = -maxShift; d <= maxShift; d++) {
      let s = 0; let cnt = 0;
      for (let i = maxShift; i < n - maxShift; i++) { s += Math.abs(c[i + d] - p[i]); cnt++; }
      const cost = cnt === 0 ? Infinity : s / cnt;
      costs[d + maxShift] = cost;
      if (cost < best) { best = cost; bd = d; }
    }
    if (bd > -maxShift && bd < maxShift) {
      const a = costs[bd - 1 + maxShift]; const b = costs[bd + maxShift];
      const cc = costs[bd + 1 + maxShift]; const den = a - 2 * b + cc;
      if (den > 1e-9) return bd + Math.max(-1, Math.min(1, (0.5 * (a - cc)) / den));
    }
    return bd;
  };
  const dxs: number[] = []; const dys: number[] = [];
  for (let b = 0; b < bands; b++) {
    const y0 = Math.floor((b * height) / bands);
    const y1 = Math.floor(((b + 1) * height) / bands);
    const pp = new Float64Array(width); const cc = new Float64Array(width);
    for (let y = y0; y < y1; y++) for (let x = 0; x < width; x++) {
      pp[x] += prev[y * width + x]; cc[x] += curr[y * width + x];
    }
    dxs.push(search(pp, cc));
    const x0 = Math.floor((b * width) / bands);
    const x1 = Math.floor(((b + 1) * width) / bands);
    const pr = new Float64Array(height); const cr = new Float64Array(height);
    for (let y = 0; y < height; y++) for (let x = x0; x < x1; x++) {
      pr[y] += prev[y * width + x]; cr[y] += curr[y * width + x];
    }
    dys.push(search(pr, cr));
  }
  const clampShift = (d: number) => Math.min(maxShift, Math.max(-maxShift, d));
  const mdx = clampShift(median(dxs)); const mdy = clampShift(median(dys));
  let agree = 0;
  for (const d of dxs) if (Math.abs(d - mdx) <= 1) agree++;
  for (const d of dys) if (Math.abs(d - mdy) <= 1) agree++;
  const cx = (x: number) => Math.min(width - 1, Math.max(0, x));
  const cy = (y: number) => Math.min(height - 1, Math.max(0, y));
  let resSum = 0; let resN = 0;
  const rdx = Math.round(mdx); const rdy = Math.round(mdy);
  for (let y = maxShift; y < height - maxShift; y++)
    for (let x = maxShift; x < width - maxShift; x++) {
      resSum += Math.abs(curr[cy(y + rdy) * width + cx(x + rdx)] - prev[y * width + x]); resN++;
    }
  return { dx: mdx, dy: mdy, confidence: agree / (2 * bands),
    blocksUsed: 5, meanBestSad: resN === 0 ? 0 : resSum / resN };
}

/**
 * Đợt 309 P1 — ARM AW: Q + GABOR FILTER-BANK MAGNITUDE
 * (trục biểu diễn bandpass định hướng: 4 kênh độ lớn Gabor
 * λ=6px, σ=2,5, bán kính 4, hướng 0/45/90/135°, block-matching
 * SAD trên 4 kênh độ lớn, lưới bàn cờ + trung vị như cũ; KHÁC
 * DoG AG (đẳng hướng), Haar AK, NGF AO, coherence AR, census AJ,
 * phase AF, dense flow AD/AT/AU, projection AV). Nền Q nguyên
 * vẹn; chỉ đổi estimateTranslation. Cờ TẮT = hành vi cũ.
 * Proto offline proto309b (GT shaky720): GaborMag λ6 gap1
 * snap 9,00/m 15,39, gap5 9,75/12,10 — tốt nhất họ Gabor thử.
 */
export const STABILIZE_GABOR_AW = false;
export const STABILIZE_GABOR_AW_LAMBDA = 6;
export const STABILIZE_GABOR_AW_SIGMA = 2.5;
export const STABILIZE_GABOR_AW_RADIUS = 4;
export const STABILIZE_GABOR_AW_ORIENT = 4;
/** 4 kênh độ lớn Gabor của một khung luma (đợt 309 P1). */
export function stabilizeGaborMagnitude(
  frame: Float64Array | Uint8Array,
  width: number,
  height: number,
): Float64Array[] {
  const lam = STABILIZE_GABOR_AW_LAMBDA;
  const sig = STABILIZE_GABOR_AW_SIGMA;
  const r = STABILIZE_GABOR_AW_RADIUS;
  const chans: Float64Array[] = [];
  for (let o = 0; o < STABILIZE_GABOR_AW_ORIENT; o++) {
    const th = (o * Math.PI) / STABILIZE_GABOR_AW_ORIENT;
    const ct = Math.cos(th);
    const st = Math.sin(th);
    const kern: Array<[number, number, number, number]> = [];
    let norm = 0;
    for (let y = -r; y <= r; y++) {
      for (let x = -r; x <= r; x++) {
        const xp = x * ct + y * st;
        const yp = -x * st + y * ct;
        const env = Math.exp(-(xp * xp + 0.5 * yp * yp) / (2 * sig * sig));
        const kr = env * Math.cos((2 * Math.PI * xp) / lam);
        const ki = env * Math.sin((2 * Math.PI * xp) / lam);
        kern.push([x, y, kr, ki]);
        norm += Math.abs(kr);
      }
    }
    norm /= kern.length;
    const mag = new Float64Array(width * height);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        let sr = 0;
        let si = 0;
        for (const [kx, ky, kr, ki] of kern) {
          const xx = Math.min(width - 1, Math.max(0, x + kx));
          const yy = Math.min(height - 1, Math.max(0, y + ky));
          const v = frame[yy * width + xx] - 128;
          sr += kr * v;
          si += ki * v;
        }
        mag[y * width + x] = Math.hypot(sr, si) / (norm * 9);
      }
    }
    chans.push(mag);
  }
  return chans;
}
/**
 * Gabor-magnitude translation (đợt 309 P1): block SAD trên 4 kênh
 * độ lớn, lưới bàn cờ, trung vị; hạt giống (0,0) xét trước như
 * estimateTranslationOnce. Trả null khi đầu vào không hợp lệ
 * (caller fallback block cũ). blocksUsed=5 tương thích cổng tracked.
 */
export function stabilizeGaborTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): { dx: number; dy: number; confidence: number; blocksUsed: number; meanBestSad: number } | null {
  if (!prev || !curr || prev.length !== width * height ||
    curr.length !== width * height ||
    width < 2 * maxShift + blockW || height < 2 * maxShift + blockH) {
    return null;
  }
  const pCh = stabilizeGaborMagnitude(prev, width, height);
  const cCh = stabilizeGaborMagnitude(curr, width, height);
  const dxs: number[] = [];
  const dys: number[] = [];
  let sadSum = 0;
  let blocks = 0;
  let blockRow = 0;
  for (let by = maxShift; by + blockH <= height - maxShift; by += blockH, blockRow++) {
    let blockCol = 0;
    for (let bx = maxShift; bx + blockW <= width - maxShift; bx += blockW, blockCol++) {
      if ((blockRow + blockCol) % 2 === 1) continue;
      const cost = (dx: number, dy: number): number => {
        let s = 0;
        for (let c = 0; c < pCh.length; c++) {
          const p = pCh[c];
          const q = cCh[c];
          for (let y = 0; y < blockH; y++) {
            const prow = (by + y) * width + bx;
            const crow = (by + y + dy) * width + (bx + dx);
            for (let x = 0; x < blockW; x++) s += Math.abs(q[crow + x] - p[prow + x]);
          }
        }
        return s;
      };
      let bestSad = cost(0, 0);
      let bestDx = 0;
      let bestDy = 0;
      for (let dy = -maxShift; dy <= maxShift; dy++) {
        for (let dx = -maxShift; dx <= maxShift; dx++) {
          if (dx === 0 && dy === 0) continue;
          const sad = cost(dx, dy);
          if (sad < bestSad) { bestSad = sad; bestDx = dx; bestDy = dy; }
        }
      }
      dxs.push(bestDx);
      dys.push(bestDy);
      sadSum += bestSad / (blockW * blockH * pCh.length);
      blocks++;
    }
  }
  if (blocks === 0) return null;
  const mdx = median(dxs);
  const mdy = median(dys);
  let agree = 0;
  for (let i = 0; i < blocks; i++) {
    if (Math.abs(dxs[i] - mdx) <= 1 && Math.abs(dys[i] - mdy) <= 1) agree++;
  }
  return { dx: mdx, dy: mdy, confidence: agree / blocks, blocksUsed: blocks, meanBestSad: sadSum / blocks };
}

/**
 * Đợt 310 P1 — ARM AX: Q + CLAHE (contrast-limited adaptive histogram
 * equalization) tile 16×12, clip 2,0, nội suy song tuyến tính giữa
 * tâm tile; block-matching SAD bàn cờ 20×18 ±12 + trung vị nguyên
 * vẹn trên khung đã cân bằng cục bộ. Trục biểu diễn cân bằng
 * histogram cục bộ (ánh xạ CDF theo tile, clip chống khuếch đại
 * nhiễu) KHÁC divisive-norm AP (chuẩn hoá mean/std 17×17), DoG AG,
 * census AJ, Gabor AW, median AM, morphgrad AQ. Nền Q nguyên vẹn;
 * chỉ đổi estimateTranslation. Cờ TẮT = hành vi cũ.
 * Proto offline proto310 (GT shaky720): CLAHE gap1 snap 13,23/
 * m 19,69, gap2 9,66/12,92, gap5 13,50/17,80 — cân bằng nhất
 * trong họ thử (bilateral/aniso/guided/Kirsch/ZNCC/accel-clamp).
 */
export const STABILIZE_CLAHE_AX = false;
export const STABILIZE_CLAHE_AX_TILE_W = 16;
export const STABILIZE_CLAHE_AX_TILE_H = 12;
export const STABILIZE_CLAHE_AX_CLIP = 2;
/** Khung luma đã CLAHE (đợt 310 P1); đầu vào hỏng → null. */
export function stabilizeClaheFrame(
  frame: Float64Array | Uint8Array,
  width: number,
  height: number,
): Float64Array | null {
  if (!frame || frame.length !== width * height || width <= 0 || height <= 0) return null;
  const tw = STABILIZE_CLAHE_AX_TILE_W;
  const th = STABILIZE_CLAHE_AX_TILE_H;
  const tilesX = Math.ceil(width / tw);
  const tilesY = Math.ceil(height / th);
  const luts: Float64Array[] = [];
  for (let ty = 0; ty < tilesY; ty++) {
    for (let tx = 0; tx < tilesX; tx++) {
      const x0 = tx * tw;
      const y0 = ty * th;
      const x1 = Math.min(width, x0 + tw);
      const y1 = Math.min(height, y0 + th);
      const hist = new Float64Array(256);
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const v = Math.min(255, Math.max(0, Math.round(frame[y * width + x])));
          hist[v]++;
        }
      }
      const total = (x1 - x0) * (y1 - y0);
      const limit = (STABILIZE_CLAHE_AX_CLIP * total) / 256;
      let excess = 0;
      for (let i = 0; i < 256; i++) {
        if (hist[i] > limit) {
          excess += hist[i] - limit;
          hist[i] = limit;
        }
      }
      const add = excess / 256;
      const lut = new Float64Array(256);
      let cdf = 0;
      for (let i = 0; i < 256; i++) {
        cdf += hist[i] + add;
        lut[i] = (255 * cdf) / total;
      }
      luts.push(lut);
    }
  }
  const out = new Float64Array(width * height);
  for (let y = 0; y < height; y++) {
    const cy = (y + 0.5) / th - 0.5;
    const y0 = Math.floor(cy);
    const fy = cy - y0;
    for (let x = 0; x < width; x++) {
      const cx = (x + 0.5) / tw - 0.5;
      const x0 = Math.floor(cx);
      const fx = cx - x0;
      const v = Math.min(255, Math.max(0, Math.round(frame[y * width + x])));
      let acc = 0;
      for (let dy = 0; dy <= 1; dy++) {
        const ty = Math.min(tilesY - 1, Math.max(0, y0 + dy));
        const wy = dy === 0 ? 1 - fy : fy;
        for (let dx = 0; dx <= 1; dx++) {
          const tx = Math.min(tilesX - 1, Math.max(0, x0 + dx));
          const wx = dx === 0 ? 1 - fx : fx;
          acc += wx * wy * luts[ty * tilesX + tx][v];
        }
      }
      out[y * width + x] = acc;
    }
  }
  return out;
}
/**
 * CLAHE translation (đợt 310 P1): block SAD trên khung CLAHE qua
 * estimateTranslationOnce nguyên vẹn (bàn cờ, trung vị, hạt giống
 * (0,0)); transform hỏng → null (caller fallback block cũ).
 */
export function stabilizeClaheTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): TranslationEstimate | null {
  const cp = stabilizeClaheFrame(prev, width, height);
  const cc = stabilizeClaheFrame(curr, width, height);
  if (!cp || !cc) return null;
  return estimateTranslationOnce(cp, cc, width, height, maxShift, blockW, blockH);
}

/**
 * Đợt 311 P1 — ARM AY: Q + NON-LOCAL MEANS (NLM, Buades–Coll–Morel):
 * mỗi pixel = trung bình có trọng số của cửa sổ tìm kiếm 5×5
 * (search r=2), trọng số exp(−max(d²patch3×3 − 2σ², 0)/h²) với
 * h=16, σ=5; rồi block-matching SAD bàn cờ 20×18 ±12 + trung vị
 * nguyên vẹn trên khung đã khử nhiễu theo tự tương đồng patch.
 * Trục khử nhiễu tự tương đồng phi cục bộ KHÁC median AM (thứ tự
 * cục bộ), CLAHE AX (CDF tile), divisive-norm AP, DoG AG, census
 * AJ, Gabor AW, morphgrad AQ, NGF AO, coherence AR, chamfer AS,
 * phase AF, dense flow AD/AT/AU, projection AV, ECC AH, Harris AI,
 * SGM AN, residual AL. Nền Q nguyên vẹn; chỉ đổi
 * estimateTranslation. Cờ TẮT = hành vi cũ.
 * Proto offline proto311 (GT shaky720): NLM h16 gap1 snap 10,81/
 * m 16,12, gap2 10,56/8,99, gap5 9,58/16,04 — cân bằng nhất họ
 * thử (NLM h6/h10, TV, Retinex, TKEO, unsharp, shape-index,
 * Frangi, monogenic, entropy); baseQ proto 18,96/18,35/11,71.
 */
export const STABILIZE_NLM_AY = false;
export const STABILIZE_NLM_AY_H = 16;
export const STABILIZE_NLM_AY_SEARCH_R = 2;
export const STABILIZE_NLM_AY_SIGMA = 5;
/** LUT trọng số NLM: exp(−a), a∈[0,12) bước 0,01 (đợt 311 P1). */
export const STABILIZE_NLM_AY_WLUT: Float64Array = (() => {
  const lut = new Float64Array(1200);
  for (let i = 0; i < 1200; i++) lut[i] = Math.exp(-i / 100);
  return lut;
})();
/** Khung luma đã NLM (đợt 311 P1); đầu vào hỏng → null. */
export function stabilizeNlmFrame(
  frame: Float64Array | Uint8Array,
  width: number,
  height: number,
): Float64Array | null {
  if (!frame || frame.length !== width * height || width <= 0 || height <= 0) return null;
  const sr = STABILIZE_NLM_AY_SEARCH_R;
  const h2 = STABILIZE_NLM_AY_H * STABILIZE_NLM_AY_H;
  const twoSigma2 = 2 * STABILIZE_NLM_AY_SIGMA * STABILIZE_NLM_AY_SIGMA;
  const acc = new Float64Array(width * height);
  const wsum = new Float64Array(width * height);
  const diff2 = new Float64Array(width * height);
  // Integral image của diff2 (kẹp biên) để lấy trung bình patch 3×3.
  const iw = width + 1;
  const integ = new Float64Array(iw * (height + 1));
  for (let dy = -sr; dy <= sr; dy++) {
    for (let dx = -sr; dx <= sr; dx++) {
      for (let y = 0; y < height; y++) {
        const sy = Math.min(height - 1, Math.max(0, y + dy));
        for (let x = 0; x < width; x++) {
          const sx = Math.min(width - 1, Math.max(0, x + dx));
          const d = frame[sy * width + sx] - frame[y * width + x];
          diff2[y * width + x] = d * d;
        }
      }
      for (let y = 0; y < height; y++) {
        let rowSum = 0;
        for (let x = 0; x < width; x++) {
          rowSum += diff2[y * width + x];
          integ[(y + 1) * iw + x + 1] = integ[y * iw + x + 1] + rowSum;
        }
      }
      for (let y = 0; y < height; y++) {
        const y0 = Math.max(0, y - 1);
        const y1 = Math.min(height, y + 2);
        const sy = Math.min(height - 1, Math.max(0, y + dy));
        for (let x = 0; x < width; x++) {
          const x0 = Math.max(0, x - 1);
          const x1 = Math.min(width, x + 2);
          const patchSum =
            integ[y1 * iw + x1] - integ[y0 * iw + x1] - integ[y1 * iw + x0] + integ[y0 * iw + x0];
          const d2 = patchSum / ((x1 - x0) * (y1 - y0));
          const a = Math.max(d2 - twoSigma2, 0) / h2;
          const w = a >= 12 ? 0 : STABILIZE_NLM_AY_WLUT[Math.min(1199, Math.floor(a * 100))];
          const sx = Math.min(width - 1, Math.max(0, x + dx));
          acc[y * width + x] += w * frame[sy * width + sx];
          wsum[y * width + x] += w;
        }
      }
    }
  }
  const out = new Float64Array(width * height);
  for (let i = 0; i < width * height; i++) out[i] = wsum[i] > 0 ? acc[i] / wsum[i] : frame[i];
  return out;
}
/**
 * NLM translation (đợt 311 P1): block SAD trên khung NLM qua
 * estimateTranslationOnce nguyên vẹn; transform hỏng → null
 * (caller fallback block cũ).
 */
export function stabilizeNlmTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): TranslationEstimate | null {
  const np = stabilizeNlmFrame(prev, width, height);
  const nc = stabilizeNlmFrame(curr, width, height);
  if (!np || !nc) return null;
  return estimateTranslationOnce(np, nc, width, height, maxShift, blockW, blockH);
}

/**
 * Đợt 312 P1 — ARM AZ: Q + gamma photometric TOÀN CỤC γ=2,0
 * (255·(v/255)² qua LUT 256, kẹp 0..255) rồi block-matching SAD
 * bàn cờ 20×18 ±12 + trung vị nguyên vẹn trên khung đã biến đổi
 * đơn điệu. Trục trọng số sáng/tối toàn cục KHÁC CLAHE AX (CDF
 * cục bộ theo tile), NLM AY (tự tương đồng patch), median AM,
 * divisive-norm AP, DoG AG, census AJ, Gabor AW, morphgrad AQ,
 * NGF AO, coherence AR, chamfer AS, phase AF, dense flow
 * AD/AT/AU, projection AV, ECC AH, Harris AI, SGM AN, residual
 * AL. Chi phí O(n) LUT — không sập paints như NLM. Nền Q nguyên
 * vẹn; chỉ đổi estimateTranslation. Cờ TẮT = hành vi cũ.
 * Proto offline proto312 (GT shaky720, gate CLEAR 08:39:38Z,
 * timeout 240 s sau grad s2): gamma2 gap1 snap 13,23/m 22,13,
 * gap2 13,42/16,10, gap5 11,71/17,69 — cân bằng nhất họ thử
 * (bilateral/guided/Perona-Malik/gamma/log/grad-aux); baseQ
 * proto 18,96/18,35/11,71.
 */
export const STABILIZE_GAMMA_AZ = false;
export const STABILIZE_GAMMA_AZ_GAMMA = 2;
/** LUT gamma AZ: 255·(i/255)^γ, i=0..255 (đợt 312 P1). */
export const STABILIZE_GAMMA_AZ_LUT: Float64Array = (() => {
  const lut = new Float64Array(256);
  for (let i = 0; i < 256; i++) lut[i] = 255 * Math.pow(i / 255, STABILIZE_GAMMA_AZ_GAMMA);
  return lut;
})();
/** Khung luma đã gamma AZ (đợt 312 P1); đầu vào hỏng → null. */
export function stabilizeGammaFrame(
  frame: Float64Array | Uint8Array,
  width: number,
  height: number,
): Float64Array | null {
  if (!frame || frame.length !== width * height || width <= 0 || height <= 0) return null;
  const out = new Float64Array(width * height);
  for (let i = 0; i < frame.length; i++) {
    const v = frame[i];
    const idx = v <= 0 ? 0 : v >= 255 ? 255 : Math.round(v);
    out[i] = STABILIZE_GAMMA_AZ_LUT[idx];
  }
  return out;
}
/**
 * Gamma translation (đợt 312 P1): block SAD trên khung gamma qua
 * estimateTranslationOnce nguyên vẹn; transform hỏng → null
 * (caller fallback block cũ).
 */
export function stabilizeGammaTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): TranslationEstimate | null {
  const gp = stabilizeGammaFrame(prev, width, height);
  const gc = stabilizeGammaFrame(curr, width, height);
  if (!gp || !gc) return null;
  return estimateTranslationOnce(gp, gc, width, height, maxShift, blockW, blockH);
}

/**
 * Đợt 313 P1 — ARM BA: Q + guided filter tự dẫn (He et al., mô hình
 * tuyến tính cục bộ q = mean(a)·I + mean(b), a = var/(var+eps),
 * b = mean − a·mean, box r=2, eps=100, biên kẹp) rồi block-matching
 * SAD bàn cờ 20×18 ±12 + trung vị nguyên vẹn. Trục mô hình tuyến
 * tính cục bộ KHÁC mọi trục đã đóng (q)-312: aggregation/span/
 * shrinkage/zoom/crop/timing/kernel/block-geometry/anchor/
 * multi-baseline/sub-pixel/đối xứng/metric/dense LK/deadband/
 * phase/DoG/ECC/Harris/census/wavelet/residual/median aux/SGM/NGF/
 * divisive-norm/morphgrad/structure-tensor/chamfer/Horn–Schunck/
 * Farnebäck/projection/Gabor λ6/CLAHE/NLM/gamma γ=2. Khác NLM
 * (tự tương đồng patch), median (thống kê thứ tự), CLAHE/gamma
 * (photometric). Nền Q nguyên vẹn; chỉ đổi estimateTranslation.
 * Cờ TẮT = hành vi cũ. Proto313 (GT shaky720, gate CLEAR
 * 11:42:46Z): guided r2 e100 gap1 snap 19,23/m 32,98, gap2
 * 12,20/13,52, gap5 11,31/17,37 — cân bằng nhất họ thử (pyramid
 * refine r2–r6 trùng hệt baseQ; bilateral/posterize lệch gap);
 * baseQ proto 18,96/18,35/11,71.
 */
export const STABILIZE_GUIDED_BA = false;
export const STABILIZE_GUIDED_BA_RADIUS = 2;
export const STABILIZE_GUIDED_BA_EPS = 100;
/** Box mean bán kính r, biên kẹp (integral image trên khung đệm). */
function stabilizeBoxMeanEdge(
  src: Float64Array,
  width: number,
  height: number,
  r: number,
): Float64Array {
  const pw = width + 2 * r;
  const ph = height + 2 * r;
  const iw = pw + 1;
  const integ = new Float64Array(iw * (ph + 1));
  for (let y = 0; y < ph; y++) {
    const sy = Math.min(height - 1, Math.max(0, y - r));
    let rowSum = 0;
    for (let x = 0; x < pw; x++) {
      const sx = Math.min(width - 1, Math.max(0, x - r));
      rowSum += src[sy * width + sx];
      integ[(y + 1) * iw + x + 1] = integ[y * iw + x + 1] + rowSum;
    }
  }
  const k = 2 * r + 1;
  const out = new Float64Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const s =
        integ[(y + k) * iw + x + k] -
        integ[y * iw + x + k] -
        integ[(y + k) * iw + x] +
        integ[y * iw + x];
      out[y * width + x] = s / (k * k);
    }
  }
  return out;
}
/** Khung luma đã guided-filter BA (đợt 313 P1); hỏng → null. */
export function stabilizeGuidedFrame(
  frame: Float64Array | Uint8Array,
  width: number,
  height: number,
): Float64Array | null {
  if (!frame || frame.length !== width * height || width <= 0 || height <= 0) return null;
  const r = STABILIZE_GUIDED_BA_RADIUS;
  const src = new Float64Array(width * height);
  for (let i = 0; i < frame.length; i++) src[i] = frame[i];
  const sq = new Float64Array(width * height);
  for (let i = 0; i < src.length; i++) sq[i] = src[i] * src[i];
  const mean = stabilizeBoxMeanEdge(src, width, height, r);
  const corr = stabilizeBoxMeanEdge(sq, width, height, r);
  const a = new Float64Array(width * height);
  const b = new Float64Array(width * height);
  for (let i = 0; i < src.length; i++) {
    const v = corr[i] - mean[i] * mean[i];
    a[i] = v / (v + STABILIZE_GUIDED_BA_EPS);
    b[i] = mean[i] - a[i] * mean[i];
  }
  const meanA = stabilizeBoxMeanEdge(a, width, height, r);
  const meanB = stabilizeBoxMeanEdge(b, width, height, r);
  const out = new Float64Array(width * height);
  for (let i = 0; i < src.length; i++) out[i] = meanA[i] * src[i] + meanB[i];
  return out;
}
/**
 * Guided translation (đợt 313 P1): block SAD trên khung guided qua
 * estimateTranslationOnce nguyên vẹn; hỏng → null (fallback block).
 */
export function stabilizeGuidedTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): TranslationEstimate | null {
  const gp = stabilizeGuidedFrame(prev, width, height);
  const gc = stabilizeGuidedFrame(curr, width, height);
  if (!gp || !gc) return null;
  return estimateTranslationOnce(gp, gc, width, height, maxShift, blockW, blockH);
}

/**
 * Đợt 314 P1 — ARM BB: Q + Perona–Malik anisotropic diffusion
 * (PDE khuếch tán dị hướng: u += dt·Σ c(g)·g, c(g)=exp(-(g/K)²),
 * K=40, 5 vòng lặp, dt=0,15, biên Neumann kẹp) rồi block-matching
 * SAD bàn cờ 20×18 ±12 + trung vị nguyên vẹn. Trục PDE khuếch tán
 * theo gradient KHÁC mọi trục đã đóng (q)-313: aggregation/span/
 * shrinkage/zoom/crop/timing/kernel/block-geometry/anchor/
 * multi-baseline/sub-pixel/đối xứng/metric/dense LK/deadband/
 * phase/DoG/ECC/Harris/census/wavelet/residual/median aux/SGM/NGF/
 * divisive-norm/morphgrad/structure-tensor/chamfer/Horn–Schunck/
 * Farnebäck/projection/Gabor λ6/CLAHE/NLM/gamma γ=2/guided
 * r2/eps100. Khác guided (mô hình tuyến tính cục bộ), NLM (tự tương
 * đồng patch), Horn–Schunck (flow biến phân, không phải làm mịn
 * khung). Nền Q nguyên vẹn; chỉ đổi estimateTranslation. Cờ TẮT =
 * hành vi cũ. Proto314 (GT shaky720, gate CLEAR 14:39:47Z, exit 0
 * 14:41:29Z): PM K40 gap1 snap 17,23/m 26,98, gap2 15,43/15,59,
 * gap5 14,43/20,02 — cân bằng nhất họ thử (bilateral sr15/25/40,
 * posterize 8/16, Kuwahara r2/r3, PM K20, global-HE, Wiener
 * nv100/400 đều lệch gap nặng hơn); baseQ proto 18,96/18,35/11,71.
 */
export const STABILIZE_PM_BB = false;
export const STABILIZE_PM_BB_K = 40;
export const STABILIZE_PM_BB_ITER = 5;
export const STABILIZE_PM_BB_DT = 0.15;
/** Khung luma đã Perona–Malik BB (đợt 314 P1); hỏng → null. */
export function stabilizePeronaMalikFrame(
  frame: Float64Array | Uint8Array,
  width: number,
  height: number,
): Float64Array | null {
  if (!frame || frame.length !== width * height || width <= 0 || height <= 0) return null;
  let u = new Float64Array(width * height);
  for (let i = 0; i < frame.length; i++) u[i] = frame[i];
  const K = STABILIZE_PM_BB_K;
  const dt = STABILIZE_PM_BB_DT;
  for (let iter = 0; iter < STABILIZE_PM_BB_ITER; iter++) {
    const next = new Float64Array(u);
    for (let y = 0; y < height; y++) {
      const yN = y > 0 ? y - 1 : y;
      const yS = y + 1 < height ? y + 1 : y;
      for (let x = 0; x < width; x++) {
        const xW = x > 0 ? x - 1 : x;
        const xE = x + 1 < width ? x + 1 : x;
        const c = u[y * width + x];
        const gN = u[yN * width + x] - c;
        const gS = u[yS * width + x] - c;
        const gW = u[y * width + xW] - c;
        const gE = u[y * width + xE] - c;
        next[y * width + x] =
          c +
          dt *
            (Math.exp(-((gN / K) * (gN / K))) * gN +
              Math.exp(-((gS / K) * (gS / K))) * gS +
              Math.exp(-((gW / K) * (gW / K))) * gW +
              Math.exp(-((gE / K) * (gE / K))) * gE);
      }
    }
    u = next;
  }
  return u;
}
/**
 * Perona–Malik translation (đợt 314 P1): block SAD trên khung đã
 * khuếch tán qua estimateTranslationOnce nguyên vẹn; hỏng → null
 * (fallback block cũ).
 */
export function stabilizePeronaMalikTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): TranslationEstimate | null {
  const pp = stabilizePeronaMalikFrame(prev, width, height);
  const pc = stabilizePeronaMalikFrame(curr, width, height);
  if (!pp || !pc) return null;
  return estimateTranslationOnce(pp, pc, width, height, maxShift, blockW, blockH);
}

/**
 * Đợt 315 P1 — ARM BC: Q + domain-transform recursive filter
 * (Gastal–Oliveira: biến đổi miền theo gradient guide, lọc đệ quy
 * IIR 1D ngang rồi dọc, hệ số phản hồi
 * a=exp(-sqrt(2)*(1+sigmaS/sigmaR*|dI|)/sigmaH),
 * sigmaH=sigmaS*sqrt(3)*2^(N-1-i)/sqrt(4^N-1), sigmaS=60,
 * sigmaR=25, N=3 iter) rồi block-matching SAD bàn cờ 20×18 ±12 +
 * trung vị nguyên vẹn. Trục lọc đệ quy biến đổi miền KHÁC mọi trục
 * đã đóng (q)-314: aggregation/span/shrinkage/zoom/crop/timing/
 * kernel/block-geometry/anchor/multi-baseline/sub-pixel/đối xứng/
 * metric/dense LK/deadband/phase/DoG/ECC/Harris/census/wavelet/
 * residual/median aux/SGM/NGF/divisive-norm/morphgrad/structure-
 * tensor/chamfer/Horn–Schunck/Farnebäck/projection/Gabor λ6/CLAHE/
 * NLM/gamma γ=2/guided r2/eps100/Perona–Malik K40/iter5. Khác
 * guided (mô hình tuyến tính cục bộ), PM (PDE khuếch tán), NLM
 * (tự tương đồng patch). Nền Q nguyên vẹn; chỉ đổi
 * estimateTranslation. Cờ TẮT = hành vi cũ. Proto315 (GT
 * shaky720, gate CLEAR 17:38:48Z, exit 0): domainT ss60/sr25
 * gap1 snap 8,95/m 12,55, gap2 18,44/21,96, gap5 10,15/12,11 —
 * cân bằng nhất họ thử (TV-Chambolle/DCT8/SLIC/mean-shift/ASF/
 * Retinex đều lệch gap nặng hơn); baseQ proto 18,96/18,35/11,71.
 */
export const STABILIZE_DT_BC = false;
export const STABILIZE_DT_BC_SIGMA_S = 60;
export const STABILIZE_DT_BC_SIGMA_R = 25;
export const STABILIZE_DT_BC_ITER = 3;
/** Khung luma đã domain-transform BC (đợt 315 P1); hỏng → null. */
export function stabilizeDomainTransformFrame(
  frame: Float64Array | Uint8Array,
  width: number,
  height: number,
): Float64Array | null {
  if (!frame || frame.length !== width * height || width <= 0 || height <= 0) return null;
  const guide = new Float64Array(width * height);
  for (let i = 0; i < frame.length; i++) guide[i] = frame[i];
  let out = new Float64Array(guide);
  const ss = STABILIZE_DT_BC_SIGMA_S;
  const sr = STABILIZE_DT_BC_SIGMA_R;
  const nIter = STABILIZE_DT_BC_ITER;
  for (let iter = 0; iter < nIter; iter++) {
    const sigmaH = (ss * Math.sqrt(3) * Math.pow(2, nIter - 1 - iter)) / Math.sqrt(Math.pow(4, nIter) - 1);
    // Ngang: đệ quy tiến/lùi từng hàng, a từ |d guide/dx|.
    {
      const next = new Float64Array(out);
      for (let y = 0; y < height; y++) {
        const row = y * width;
        const fwd = new Float64Array(width);
        fwd[0] = out[row];
        for (let x = 1; x < width; x++) {
          const d = Math.abs(guide[row + x] - guide[row + x - 1]);
          const a = Math.exp((-Math.sqrt(2) * (1 + (ss / sr) * d)) / sigmaH);
          fwd[x] = out[row + x] + a * (fwd[x - 1] - out[row + x]);
        }
        next[row + width - 1] = fwd[width - 1];
        for (let x = width - 2; x >= 0; x--) {
          const d = Math.abs(guide[row + x + 1] - guide[row + x]);
          const a = Math.exp((-Math.sqrt(2) * (1 + (ss / sr) * d)) / sigmaH);
          next[row + x] = fwd[x] + a * (next[row + x + 1] - fwd[x]);
        }
      }
      out = next;
    }
    // Dọc: đệ quy tiến/lùi từng cột, a từ |d guide/dy|.
    {
      const next = new Float64Array(out);
      for (let x = 0; x < width; x++) {
        const fwd = new Float64Array(height);
        fwd[0] = out[x];
        for (let y = 1; y < height; y++) {
          const d = Math.abs(guide[y * width + x] - guide[(y - 1) * width + x]);
          const a = Math.exp((-Math.sqrt(2) * (1 + (ss / sr) * d)) / sigmaH);
          fwd[y] = out[y * width + x] + a * (fwd[y - 1] - out[y * width + x]);
        }
        next[(height - 1) * width + x] = fwd[height - 1];
        for (let y = height - 2; y >= 0; y--) {
          const d = Math.abs(guide[(y + 1) * width + x] - guide[y * width + x]);
          const a = Math.exp((-Math.sqrt(2) * (1 + (ss / sr) * d)) / sigmaH);
          next[y * width + x] = fwd[y] + a * (next[(y + 1) * width + x] - fwd[y]);
        }
      }
      out = next;
    }
  }
  return out;
}
/**
 * Domain-transform translation (đợt 315 P1): block SAD trên khung
 * đã lọc đệ quy qua estimateTranslationOnce nguyên vẹn; hỏng →
 * null (fallback block cũ).
 */
export function stabilizeDomainTransformTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): TranslationEstimate | null {
  const dp = stabilizeDomainTransformFrame(prev, width, height);
  const dc = stabilizeDomainTransformFrame(curr, width, height);
  if (!dp || !dc) return null;
  return estimateTranslationOnce(dp, dc, width, height, maxShift, blockW, blockH);
}

/**
 * Đợt 316 P1 — ARM BD (H1, §14.2(q)-315): Q + HOG orientation-binned
 * gradient magnitude. Trục biểu diễn descriptor hướng gradient 4 bin
 * không dấu [0,π), trọng số tam giác theo khoảng cách góc tới tâm
 * bin, độ lớn gradient trung tâm — KHÁC mọi trục đã đóng (q)-315:
 * aggregation/span/shrinkage/zoom/crop/timing/kernel/block-geometry/
 * anchor/multi-baseline/sub-pixel/đối xứng/metric/dense LK/deadband/
 * phase-correlation/DoG/ECC/Harris/census/wavelet/residual-mask/
 * median/SGM/NGF/divisive-norm/morph-grad/structure-tensor/chamfer/
 * Horn–Schunck/Farnebäck/projection-profile/Gabor λ6/CLAHE/NLM h16/
 * gamma γ=2/guided r2/eps100/Perona–Malik K40/iter5/domain-transform
 * ss60/sr25/iter3. Khác Gabor (filter-bank sóng sin λ6), NGF (trường
 * gradient chuẩn hoá), morph-grad/coherence (kênh phụ cộng luma):
 * BD thay toàn bộ biểu diễn bằng 4 kênh magnitude theo hướng, block
 * SAD đa kênh bàn cờ 20×18 ±12 trung vị nguyên vẹn. Nền Q nguyên vẹn;
 * chỉ đổi estimateTranslation. Cờ TẮT = hành vi cũ. Proto316 (GT
 * shaky720, gate CLEAR 20:52:03Z, exit 0 20:55:04Z): hog4-mag gap1
 * snap 7,99/m 12,09, gap2 18,68/20,90, gap5 15,99/18,95 — cân bằng
 * nhất họ thử (bilateral/Kuwahara/rolling-guidance/sigma/WLS/
 * histeq/Butterworth/MIND đều lệch gap nặng hơn; L0 proto lệch hẳn
 * loại); baseQ proto 18,96/18,35/11,71.
 */
export const STABILIZE_HOG_BD = false;
export const STABILIZE_HOG_BD_BINS = 4;
/** 4 kênh HOG planar (bin*W*H) từ luma; hỏng → null. Biên = 0. */
export function stabilizeHogChannels(
  frame: Float64Array | Uint8Array,
  width: number,
  height: number,
): Float64Array | null {
  if (!frame || frame.length !== width * height || width <= 0 || height <= 0) return null;
  const bins = STABILIZE_HOG_BD_BINS;
  const out = new Float64Array(bins * width * height);
  const binW = Math.PI / bins;
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = y * width + x;
      const gx = (frame[i + 1] - frame[i - 1]) / 2;
      const gy = (frame[i + width] - frame[i - width]) / 2;
      const mag = Math.hypot(gx, gy);
      if (mag === 0) continue;
      let ang = Math.atan2(gy, gx) % Math.PI;
      if (ang < 0) ang += Math.PI;
      for (let b = 0; b < bins; b++) {
        const center = (b + 0.5) * binW;
        let d = Math.abs(ang - center);
        if (d > Math.PI - d) d = Math.PI - d;
        const w = Math.max(0, 1 - d / binW);
        if (w > 0) out[b * width * height + i] = mag * w;
      }
    }
  }
  return out;
}
/**
 * HOG translation (đợt 316 P1): block SAD đa kênh bàn cờ + trung vị
 * như estimateTranslationOnce (hạt giống (0,0), cắt sớm, agree ±1);
 * hỏng → null (fallback block cũ).
 */
export function stabilizeHogTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): TranslationEstimate | null {
  if (
    !prev || !curr ||
    prev.length !== width * height || curr.length !== width * height ||
    width < 2 * maxShift + blockW || height < 2 * maxShift + blockH
  ) return null;
  const cp = stabilizeHogChannels(prev, width, height);
  const cc = stabilizeHogChannels(curr, width, height);
  if (!cp || !cc) return null;
  const bins = STABILIZE_HOG_BD_BINS;
  const plane = width * height;
  const sadAt = (bx: number, by: number, dx: number, dy: number, cap: number): number => {
    let sad = 0;
    for (let b = 0; b < bins; b++) {
      const off = b * plane;
      for (let y = 0; y < blockH; y++) {
        const rp = off + (by + y) * width + bx;
        const rc = off + (by + dy + y) * width + bx + dx;
        for (let x = 0; x < blockW; x++) {
          sad += Math.abs(cc[rc + x] - cp[rp + x]);
          if (sad >= cap) return sad;
        }
      }
    }
    return sad;
  };
  const dxs: number[] = [];
  const dys: number[] = [];
  let sadSum = 0;
  let blocks = 0;
  let blockRow = 0;
  for (let by = maxShift; by + blockH <= height - maxShift; by += blockH, blockRow++) {
    let blockCol = 0;
    for (let bx = maxShift; bx + blockW <= width - maxShift; bx += blockW, blockCol++) {
      if ((blockRow + blockCol) % 2 === 1) continue;
      let bestSad = sadAt(bx, by, 0, 0, Infinity);
      let bestDx = 0;
      let bestDy = 0;
      for (let dy = -maxShift; dy <= maxShift; dy++) {
        for (let dx = -maxShift; dx <= maxShift; dx++) {
          if (dx === 0 && dy === 0) continue;
          const sad = sadAt(bx, by, dx, dy, bestSad);
          if (sad < bestSad) { bestSad = sad; bestDx = dx; bestDy = dy; }
        }
      }
      dxs.push(bestDx);
      dys.push(bestDy);
      sadSum += bestSad / (blockW * blockH * bins);
      blocks++;
    }
  }
  if (blocks === 0) return null;
  const mdx = median(dxs);
  const mdy = median(dys);
  let agree = 0;
  for (let i = 0; i < blocks; i++) {
    if (Math.abs(dxs[i] - mdx) <= 1 && Math.abs(dys[i] - mdy) <= 1) agree++;
  }
  return { dx: mdx, dy: mdy, confidence: agree / blocks, blocksUsed: blocks, meanBestSad: sadSum / blocks };
}

/**
 * Đợt 317 P1 — ARM BE: shock filter (Osher–Rudin 1990) trên luma
 * trước block-matching. PDE hyperbolic làm sắc cạnh:
 * u -= dt * sign(laplacian u) * |grad u|, laplacian 4-neighbor,
 * gradient trung tâm, biên kẹp (edge replicate), dt=0,1, 5 iter.
 * Trục PDE shock/sharpening KHÁC mọi trục đã đóng (q)-316:
 * aggregation/span/shrinkage/zoom/crop/timing/kernel/block-geometry/
 * anchor/multi-baseline/sub-pixel/đối xứng/metric/dense LK/deadband/
 * phase-correlation/DoG/ECC/Harris/census/wavelet/residual-mask/
 * median/SGM/NGF/divisive-norm/morph-grad/structure-tensor/chamfer/
 * Horn–Schunck/Farnebäck/projection-profile/Gabor λ6/CLAHE/NLM h16/
 * gamma γ=2/guided r2/eps100/Perona–Malik K40/iter5/domain-transform
 * ss60/sr25/iter3/HOG 4-bin. Khác Perona–Malik (khuếch tán làm mờ
 * có chọn lọc): shock đẩy pixel ra xa điểm uốn, làm dốc cạnh thành
 * bậc thang. Nền Q nguyên vẹn; chỉ đổi estimateTranslation. Cờ TẮT
 * = hành vi cũ. Proto317 (GT shaky720, gate CLEAR 00:22:47Z, exit 0
 * 00:30:26Z): shock dt0.1 it5 gap1 snap 11,20/m 19,62, gap2
 * 17,69/22,26, gap5 9,98/16,35 — cân bằng nhất họ thử (TV-ROF/
 * Retinex/mean-shift/Weber/Frangi đều lệch gap nặng hơn, Weber lệch
 * hẳn); baseQ proto 18,96/18,35/11,71.
 */
export const STABILIZE_SHOCK_BE = false;
export const STABILIZE_SHOCK_BE_DT = 0.1;
export const STABILIZE_SHOCK_BE_ITER = 5;
/** Shock-filter frame luma; hỏng → null. Biên kẹp replicate. */
export function stabilizeShockFrame(
  frame: Float64Array | Uint8Array,
  width: number,
  height: number,
): Float64Array | null {
  if (!frame || frame.length !== width * height || width <= 0 || height <= 0) return null;
  const dt = STABILIZE_SHOCK_BE_DT;
  const nIter = STABILIZE_SHOCK_BE_ITER;
  let u = Float64Array.from(frame as ArrayLike<number>);
  for (let it = 0; it < nIter; it++) {
    const v = new Float64Array(u.length);
    for (let y = 0; y < height; y++) {
      const yu = y > 0 ? y - 1 : 0;
      const yd = y < height - 1 ? y + 1 : height - 1;
      for (let x = 0; x < width; x++) {
        const xl = x > 0 ? x - 1 : 0;
        const xr = x < width - 1 ? x + 1 : width - 1;
        const i = y * width + x;
        const c = u[i];
        const lap = u[yu * width + x] + u[yd * width + x] + u[y * width + xl] + u[y * width + xr] - 4 * c;
        const gx = (u[y * width + xr] - u[y * width + xl]) / 2;
        const gy = (u[yd * width + x] - u[yu * width + x]) / 2;
        v[i] = c - dt * Math.sign(lap) * Math.hypot(gx, gy);
      }
    }
    u = v;
  }
  return u;
}
/**
 * Shock translation (đợt 317 P1): lọc shock cả hai khung rồi
 * estimateTranslationOnce nguyên vẹn (bàn cờ, trung vị, hạt giống
 * (0,0), cắt sớm, agree ±1); hỏng → null (fallback block cũ).
 */
export function stabilizeShockTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): TranslationEstimate | null {
  if (
    !prev || !curr ||
    prev.length !== width * height || curr.length !== width * height ||
    width < 2 * maxShift + blockW || height < 2 * maxShift + blockH
  ) return null;
  const sp = stabilizeShockFrame(prev, width, height);
  const sc = stabilizeShockFrame(curr, width, height);
  if (!sp || !sc) return null;
  return estimateTranslationOnce(sp, sc, width, height, maxShift, blockW, blockH);
}

/**
 * Đợt 318 P1 — ARM BF: SLIC superpixel-mean (Achanta et al. 2012)
 * trên luma trước block-matching. Tâm lưới step=8, 5 iter gán
 * argmin[(dy)^2+(dx)^2+(compact/step)^2*(luma-mean)^2] với
 * compact=20, cập nhật tâm = mean (y,x,luma) của cụm, thay mỗi
 * pixel bằng mean luma của superpixel của nó. Trục biểu diễn
 * phân đoạn superpixel KHÁC mọi trục đã đóng (q)-317:
 * aggregation/span/shrinkage/zoom/crop/timing/kernel/block-geometry/
 * anchor/multi-baseline/sub-pixel/đối xứng/metric/dense LK/deadband/
 * phase-correlation/DoG/ECC/Harris/census/wavelet/residual-mask/
 * median/SGM/NGF/divisive-norm/morph-grad/structure-tensor/chamfer/
 * Horn–Schunck/Farnebäck/projection-profile/Gabor λ6/CLAHE/NLM h16/
 * gamma γ=2/guided r2/eps100/Perona–Malik K40/iter5/domain-transform
 * ss60/sr25/iter3/HOG 4-bin/shock dt0,1/iter5. Nền Q nguyên vẹn;
 * chỉ đổi estimateTranslation. Cờ TẮT = hành vi cũ. Proto318 (GT
 * shaky720, gate CLEAR 02:40:47Z, exit 0 02:43:03Z; DECODE marker
 * lên giữa proto quan sát 02:43:03Z, GO 03:12:52Z): slic step8 c20
 * gap1 snap 9,19/m 15,34, gap2 18,15/21,07, gap5 7,09/9,59 — cân
 * bằng nhất họ thử (curvature-motion/SLIC step12/FGS/geomean/
 * alpha-trimmed/top-hat/entropy đều lệch gap nặng hơn); baseQ
 * proto 18,96/18,35/11,71.
 */
export const STABILIZE_SLIC_BF = false;
export const STABILIZE_SLIC_BF_STEP = 8;
export const STABILIZE_SLIC_BF_COMPACT = 20;
export const STABILIZE_SLIC_BF_ITER = 5;
/** SLIC superpixel-mean frame luma; hỏng → null. */
export function stabilizeSlicFrame(
  frame: Float64Array | Uint8Array,
  width: number,
  height: number,
): Float64Array | null {
  if (!frame || frame.length !== width * height || width <= 0 || height <= 0) return null;
  const step = STABILIZE_SLIC_BF_STEP;
  const wColor = (STABILIZE_SLIC_BF_COMPACT / step) ** 2;
  const cy: number[] = [];
  const cx: number[] = [];
  for (let y = Math.floor(step / 2); y < height; y += step) cy.push(y);
  for (let x = Math.floor(step / 2); x < width; x += step) cx.push(x);
  if (cy.length === 0 || cx.length === 0) return null;
  const k = cy.length * cx.length;
  const centerY = new Float64Array(k);
  const centerX = new Float64Array(k);
  const centerV = new Float64Array(k);
  let idx = 0;
  for (const y of cy) {
    for (const x of cx) {
      centerY[idx] = y;
      centerX[idx] = x;
      centerV[idx] = frame[y * width + x];
      idx++;
    }
  }
  const labels = new Int32Array(width * height);
  for (let it = 0; it < STABILIZE_SLIC_BF_ITER; it++) {
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = y * width + x;
        const v = frame[i];
        let best = Infinity;
        let bestK = 0;
        for (let c = 0; c < k; c++) {
          const dy = y - centerY[c];
          const dx = x - centerX[c];
          const dv = v - centerV[c];
          const d2 = dy * dy + dx * dx + wColor * dv * dv;
          if (d2 < best) { best = d2; bestK = c; }
        }
        labels[i] = bestK;
      }
    }
    const sumY = new Float64Array(k);
    const sumX = new Float64Array(k);
    const sumV = new Float64Array(k);
    const cnt = new Float64Array(k);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = y * width + x;
        const c = labels[i];
        sumY[c] += y;
        sumX[c] += x;
        sumV[c] += frame[i];
        cnt[c]++;
      }
    }
    for (let c = 0; c < k; c++) {
      if (cnt[c] > 0) {
        centerY[c] = sumY[c] / cnt[c];
        centerX[c] = sumX[c] / cnt[c];
        centerV[c] = sumV[c] / cnt[c];
      }
    }
  }
  const out = new Float64Array(width * height);
  for (let i = 0; i < out.length; i++) out[i] = centerV[labels[i]];
  return out;
}
/**
 * SLIC translation (đợt 318 P1): biến đổi SLIC cả hai khung rồi
 * estimateTranslationOnce nguyên vẹn (bàn cờ, trung vị, hạt giống
 * (0,0), cắt sớm, agree ±1); hỏng → null (fallback block cũ).
 */
export function stabilizeSlicTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): TranslationEstimate | null {
  if (
    !prev || !curr ||
    prev.length !== width * height || curr.length !== width * height ||
    width < 2 * maxShift + blockW || height < 2 * maxShift + blockH
  ) return null;
  const sp = stabilizeSlicFrame(prev, width, height);
  const sc = stabilizeSlicFrame(curr, width, height);
  if (!sp || !sc) return null;
  return estimateTranslationOnce(sp, sc, width, height, maxShift, blockW, blockH);
}

/**
 * Đợt 319 P1 — ARM BG: bilateral filter (Tomasi–Manduchi 1998) trên
 * luma trước block-matching: mỗi pixel = trung bình có trọng số
 * exp(-(dx^2+dy^2)/(2*sigmaS^2)) * exp(-(dI)^2/(2*sigmaR^2)) trên
 * cửa sổ r=2, sigmaS=2, sigmaR=25, biên kẹp replicate, một lượt.
 * Trục kernel không gian x khoảng giá trị KHÁC mọi trục đã đóng
 * (q)-318: aggregation/span/shrinkage/zoom/crop/timing/kernel/
 * block-geometry/anchor/multi-baseline/sub-pixel/đối xứng/metric/
 * dense LK/deadband/phase-correlation/DoG/ECC/Harris/census/
 * wavelet/residual-mask/median/SGM/NGF/divisive-norm/morph-grad/
 * structure-tensor/chamfer/Horn–Schunck/Farnebäck/projection-
 * profile/Gabor λ6/CLAHE/NLM h16/gamma γ=2/guided r2/eps100/
 * Perona–Malik K40/iter5/domain-transform ss60/sr25/iter3/HOG
 * 4-bin/shock dt0,1/iter5/SLIC step8/c20/iter5. Khác NLM (patch
 * similarity), guided (hồi quy tuyến tính cục bộ), domain-transform
 * (đệ quy 1D), Perona–Malik (khuếch tán PDE): bilateral là trọng số
 * trực tiếp theo khoảng luma của từng pixel lân cận. Nền Q nguyên
 * vẹn; chỉ đổi estimateTranslation. Cờ TẮT = hành vi cũ.
 * Proto319 (GT shaky720, gate CLEAR 05:39:03Z, exit 0 05:40:31Z):
 * bilateral ss2/sr25 gap1 snap 20,47/m 37,12, gap2 10,82/9,52,
 * gap5 11,31/17,37 — cân bằng nhất họ thử (Kuwahara r2/r3,
 * bilateral ss1,5/sr15, mean-shift h15/h25 đều lệch gap nặng hơn;
 * TV-Chambolle proto hỏng số, loại khỏi họ chọn); baseQ proto
 * 18,96/18,35/11,71.
 */
export const STABILIZE_BILAT_BG = false;
export const STABILIZE_BILAT_BG_RADIUS = 2;
export const STABILIZE_BILAT_BG_SIGMA_S = 2;
export const STABILIZE_BILAT_BG_SIGMA_R = 25;
/** Bilateral frame luma; hỏng → null. Biên kẹp replicate. */
export function stabilizeBilatFrame(
  frame: Float64Array | Uint8Array,
  width: number,
  height: number,
): Float64Array | null {
  if (!frame || frame.length !== width * height || width <= 0 || height <= 0) return null;
  const r = STABILIZE_BILAT_BG_RADIUS;
  const invS = 1 / (2 * STABILIZE_BILAT_BG_SIGMA_S * STABILIZE_BILAT_BG_SIGMA_S);
  const invR = 1 / (2 * STABILIZE_BILAT_BG_SIGMA_R * STABILIZE_BILAT_BG_SIGMA_R);
  const out = new Float64Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const c = frame[y * width + x];
      let num = 0;
      let den = 0;
      for (let dy = -r; dy <= r; dy++) {
        const yy = Math.min(height - 1, Math.max(0, y + dy));
        for (let dx = -r; dx <= r; dx++) {
          const xx = Math.min(width - 1, Math.max(0, x + dx));
          const v = frame[yy * width + xx];
          const dI = v - c;
          const w = Math.exp(-(dx * dx + dy * dy) * invS) * Math.exp(-dI * dI * invR);
          num += w * v;
          den += w;
        }
      }
      out[y * width + x] = den > 0 ? num / den : c;
    }
  }
  return out;
}
/**
 * Bilateral translation (đợt 319 P1): lọc bilateral cả hai khung rồi
 * estimateTranslationOnce nguyên vẹn (bàn cờ, trung vị, hạt giống
 * (0,0), cắt sớm, agree ±1); hỏng → null (fallback block cũ).
 */
export function stabilizeBilatTranslation(
  prev: Float64Array | Uint8Array,
  curr: Float64Array | Uint8Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
  blockW: number = STABILIZE_BLOCK_W,
  blockH: number = STABILIZE_BLOCK_H,
): TranslationEstimate | null {
  if (
    !prev || !curr ||
    prev.length !== width * height || curr.length !== width * height ||
    width < 2 * maxShift + blockW || height < 2 * maxShift + blockH
  ) return null;
  const sp = stabilizeBilatFrame(prev, width, height);
  const sc = stabilizeBilatFrame(curr, width, height);
  if (!sp || !sc) return null;
  return estimateTranslationOnce(sp, sc, width, height, maxShift, blockW, blockH);
}
