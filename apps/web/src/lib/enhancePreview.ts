/**
 * enhancePreview.ts — enhance vào preview ở mức XẤP XỈ (Phase 9 đợt 60 Q1,
 * đóng nợ đợt 59 §6.9 + gap E3 phần còn lại).
 *
 * Bối cảnh: EnhancePanel (R2) + render enhance (hqdn3d/yadif/vidstab 2-pass,
 * xem docs/PHASE9_ROUND59_P9_ENHANCE_RENDER_LIMITS.md) đã có, nhưng preview
 * canvas chưa áp enhance — panel ghi "chỉ có tác dụng khi render". Module
 * này là logic THUẦN (không React/store/DOM) để preview.tsx dùng khi vẽ
 * frame, và test khóa được bằng esbuild+node.
 *
 * XẤP XỈ (ghi rõ, không mạo nhận là filter render thật):
 * - denoise (hqdn3d không gian + thời gian) → BLEND với bản mờ: composite
 *   = (1-a)·gốc + a·blur(3.0px), với a = denoiseBlendAlpha(strength)
 *   (HIỆU CHUẨN đợt 63 R3 — xem docs/PHASE9_ROUND63_R3_BLEND_FPS_LIMITS.md
 *   §2: đợt 62 dùng a = strength tuyến tính, vẫn overstate ở đầu thấp
 *   (s=0.3: -28.9% so với hqdn3d -19%, sai +9.9) vì không có mức alpha
 *   nào dưới -10% mà vẫn khác 0 trừ a<0.1. Đợt 63 đổi sang piecewise-
 *   linear qua 4 mốc khớp đúng hqdn3d flat15 720p: s=0.3 → -18.5%
 *   (sai -0.5), s=0.5 → -45.7% (-1.3), s=0.8 → -73.8% (-0.2),
 *   s=1.0 → -82.9% (-0.1); ở khổ preview 488×275 sai tối đa 2.3.
 *   Các biến thể đã thử và LOẠI (probe-blend-r63, cùng metric):
 *   a=s^p (p=1.25: sai tối đa 7.1; p=1.5: sai 13.4 — đầu giữa tụt),
 *   giảm bán kính blur ở a cao (B=3-1.5a: s=1.0 chỉ -67.6%, sai -15.4
 *   dù edge 4→2px), dual-radius (sai 17.1), blend có ngưỡng theo độ
 *   lệch pixel (edge 0px ở mọi mức nhưng khử nhiễu sụp hẳn: tối đa
 *   -16% ở s=1.0 so với mục tiêu -83% — xem LIMITS §2.3).
 *   Step-edge vẫn 4px ở a≥0.8 (bằng blur thuần ở s=1.0) — preview ở
 *   strength cao vẫn mềm hơn render thật (nợ mở, xem LIMITS §6).
 *   Trên footage nhiễu nặng (flat40) vẫn overstate như mọi xấp xỉ
 *   không gian (hqdn3d s=1.0 chỉ -26.7% trên flat40, blend cho -84.4%
 *   — hqdn3d có thành phần thời gian + thích nghi theo mức nhiễu mà
 *   không xấp xỉ không gian nào tái tạo được; xem LIMITS §2.4).
 *   Đợt 191 P2 — WARM-UP THỜI GIAN: hqdn3d hội tụ theo FRAME, không
 *   phải theo strength: trên sequence flat15, frame 1 chỉ -5/-15/-26/
 *   -29% (s=0.3/0.5/0.8/1.0), frame 2 đã -17/-39/-54/-54%, frame 3
 *   -18/-43/-64/-65%, frame 8+ ổn định -19/-45/-71/-79% (đúng mốc
 *   hiệu chuẩn đợt 63). Blend cũ áp alpha đủ ngay frame 1 nên preview
 *   overstate +13/+29/+44/+51 điểm ở frame đầu clip. Từ đợt này,
 *   enhancePreviewPlan nhận thêm framesSinceClipStart và nhân alpha
 *   với denoiseWarmupFactor: frame 0 → 1/3, frame 1 → 0.9983-0.0674a-
 *   0.3248a², frame 2 → 0.9471+0.361a-0.5654a², frame ≥3 → 1 (đợt 192
 *   P2 đổi hồi quy tuyến tính đợt 191 sang bậc 2 LSQ — đường tuyến tính
 *   võng giữa vì tỉ lệ lý tưởng theo alpha là đường cong lồi; sai số
 *   còn lại ≤1.5 điểm mọi ô frame 1–3 trên flat15, trước là -5.4 ở
 *   frame 3 s=0.8 — xem LIMITS đợt 192 P2 §2.1). Đếm theo frame OUTPUT (fps project, hqdn3d trong render
 *   chạy sau filter fps — xem server/render/src/render.js:852); không
 *   truyền frame → hệ số 1 (giữ hành vi cũ cho harness/lời gọi cũ).
 *   Đợt 193 P2 — ALPHA THÍCH NGHI THEO MỨC NHIỄU: alpha blend + warm-up
 *   hiệu chuẩn trên flat15 (Y-std 8,25) nhưng trên footage nhiễu hơn,
 *   hqdn3d giảm tương đối ít hơn trong khi blend không đổi nên preview
 *   overstate (flat20 Y-std 11,15: frame 3 s=0,5 sai +16,5 điểm; flat40
 *   Y-std 22,69: tới +53,6). Alpha-search trên flat15/20/40seq +
 *   gauss15seq cho thấy alpha lý tưởng là hàm của CẢ strength lẫn mức
 *   nhiễu (k steady-state: s=0,3 → 0,53/0,08; s=1,0 → 0,79/0,29 ở
 *   σ=11,15/22,69 — không phải 1 hệ số chung), và warm-up hội tụ nhanh
 *   hơn ở alpha hiệu dụng thấp (đánh giá bậc 2 tại a·k khớp tỉ lệ lý
 *   tưởng trong ~0,01). Từ đợt này: alpha = a(s)·k(s,σ̂)·w(f, a·k) với
 *   k nội suy song tuyến trên lưới đo (xem denoiseAdaptiveK) và σ̂ ước
 *   lượng từ frame (mean |Δ| lân cận luma / 1,30 — xem
 *   noiseSigmaFromMeanAbsDiff). Sau sửa, sai số tệ nhất mọi ô frame
 *   1–3 + ổn định: flat20 ≤1,3 (trước 16,5), flat40 ≤1,2 (trước 53,6),
 *   flat15 ≤1,5 (không đổi), gauss15seq ≤1,6, natural15seq ≤2,9
 *   (không đổi, k≈1 — xem LIMITS đợt 193 P2 §1). Không truyền σ̂ thì
 *   giữ đúng hành vi cũ (k=1, w tại a).
 * - stabilize (vidstab 2-pass: detect chuyển động rồi transform) → zoom
 *   crop gợi ý, smoothing 1..100 → zoom 1.0203..1.05 (mặc định smoothing
 *   10 → 1.023). Zoom chỉ gợi ý "khung hình đang được crop lại", KHÔNG
 *   làm mượt chuyển động thật (không có vector chuyển động, không có pass
 *   detect), KHÔNG giảm jitter đo được như render (redx std 3.507 → 1.55
 *   ở 320x180 — xem LIMITS đợt 59 P9 §4.2).
 *   ĐỢT 62 R3: clip có speedKeyframes thì stabilize bị CHẶN ở preview
 *   (zoom = 1, stabilize vào notApproximated, cờ
 *   stabilizeBlockedBySpeedRamp) — đồng bộ với render (validator + 
 *   render.js chặn hẳn, exit 1) và với panel (đợt 61 R2 chặn preset ở UI):
 *   trạng thái lỗi cũ (tạo trước khi chặn, qua MCP/CLI/file project)
 *   không còn hiện gợi ý zoom mà render từ chối.
 * - deinterlace (yadif) → XẤP XỈ BẰNG TAP DỌC 1 LẦN VẼ (đợt 75 C8,
 *   probe-75c8-deint): vẽ khung lệch dọc +0.5px output (bilinear →
 *   trung bình 2 dòng kề, hạt nhân [1,1]/2) — KHÔNG thêm lần vẽ nào
 *   (cùng 1 drawImage, chỉ đổi offset). Đo thật trên interlaced720
 *   1280×720, 3 mốc: R combing 1.12 → 0.67 (progressive đối chứng
 *   0.69, yadif render thật 0.57); giữ 73% độ sắc nét dọc trên
 *   footage progressive (vgrad 0.677/0.928). Các biến thể đã thử và
 *   LOẠI (cùng metric): tap2 ±0.5px alpha 0.5 (R 0.58 ≈ yadif nhưng
 *   tốn thêm 1 lần vẽ, chỉ giữ 62% vgrad), SVG feGaussianBlur σy
 *   0.8/1.2 (R 0.54 — mờ quá, chỉ giữ 52% vgrad; σ 0.8 vs 1.2 cho
 *   số giống hệt nhau — Chromium lượng tử hoá; chi phí raster của
 *   filter là điểm nghẽn FPS đã biết), ctx.filter blur(0.5px)
 *   (NO-OP hoàn toàn, MAD = 0 — blur <0.8px bị lượng tử hoá, khớp
 *   bài học đợt 61 R3 §2.1).
 *   Đợt 76 D4 — TAP ĐƠN LẺ QUA HALF-RES INTERMEDIATE: đợt 75 C8 đo FPS
 *   deint-only chỉ 0.65–0.71× (FAIL ngưỡng 0.75×) vì tap đi qua
 *   enhanceCanvas (2 lần vẽ full-res thay vì 1). Đợt 76 thử trước
 *   NỘI TUYẾN offset +0.5px vào lần vẽ cuối (deintInlineDy) — FPS
 *   0.99× nhưng R combing KHÔNG giảm ở tỉ lệ vẽ upscale (headed G2:
 *   R 0.74 → 0.74, MAD 0.82; probe-b: shift chỉ có tác dụng ở s≈1.0,
 *   vì ở upscale mỗi hàng đích đã nội suy 2 hàng nguồn với trọng số
 *   thay đổi đều nên lệch pha 0.5 hàng không đổi biên độ combing
 *   trung bình). Phương án CHỐT: vẽ drawSrc xuống canvas trung gian
 *   dw×(dh/2) (downscale dọc 2× — mỗi hàng đích đã là trung bình ~2
 *   hàng nguồn, tức khử xen kẽ — hạt nhân [1,1]/2 như tap) rồi vẽ
 *   canvas đó lên khổ đích (preview.tsx, deintHalfResSource). Vẫn 2
 *   lần vẽ nhưng lần 1 chỉ 1/4 pixel và lần 2 lấy mẫu từ canvas rẻ
 *   hơn video: probe-c ở s=1.13 cho R 0.85 → 0.66 (clean đối chứng
 *   0.63 — về băng progressive) với thông lượng 0.49× chi phí vẽ
 *   thường; ở s=1.0/1.5 R 0.43 (clean 0.45/0.44). Đánh đổi: mềm dọc
 *   hơn tap C8 (vgrad clean giữ 73% ở s=1.13, 37% ở s=1.0 — xem
 *   docs/PHASE9_ROUND76_D4_DEINT_FPS_LIMITS.md §3). Khi tap đi KÈM
 *   denoise/stabilize thì vẫn qua offscreen enhanceCanvas như cũ.
 *   plan.needsOffscreen = false + deinterlaceTap = true là tín hiệu
 *   cho preview.tsx biết phải qua half-res (xem drawVideoClip).
 *   Đợt 77 E1 — INTERMEDIATE THU HẸP DỌC 4× (dw×dh/4 thay dw×dh/2):
 *   FPS half-res headed vẫn 0.72–0.73× (FAIL ngưỡng 0.75×, D4). Probe
 *   E1 (probe-77e1-deint-fast.mjs) chứng minh inline 1 lần vẽ KHÔNG
 *   đạt: shift +0.5px R 0.85 → 0.88 ở s=1.13 (xác nhận probe-b D4);
 *   tap2 (2 lần vẽ từ video, lệch +1 hàng nguồn, alpha 0.5) R 0.58 ở
 *   1.13 nhưng FAIL tiêu chí 1:1 (0.67 > 0.55) và thông lượng 1.66–
 *   2.4×; ctx.filter blur(1px) R 0.52–0.53 nhưng thông lượng 2.3–61×
 *   và vgrad chỉ 20–41% — cả ba LOẠI. Ứng viên chốt: thu hẹp dọc 4×
 *   (lần 1 chỉ 1/2 pixel của half-res): probe R 0.58 ở s=1.13 / 0.54
 *   ở s=1.0 (≤ 0.55 ✓), hgrad giữ 91% như half-res, đổi lại vgrad
 *   38% (half-res 59%). Divisor phải CHẴN: mỗi hàng intermediate lấy
 *   mẫu đúng giữa 2 hàng nguồn kề (một hàng mỗi field) nên triệt tiêu
 *   xen kẽ; divisor lẻ (vd. 3) lấy mẫu đúng trên 1 hàng nguồn và
 *   combing sống lại. Probe cũng chứng minh smoothing "low"/"medium"/
 *   "high" cho pixel Y HỆT nhau ở downscale đúng 2× nên giữ "high".
 *   KẾT QUẢ HEADED (xem docs/PHASE9_ROUND77_E1_DEINT_FPS_LIMITS.md
 *   §3): divisor 4 KHÔNG chứng minh được nhanh hơn half-res — G5 lần
 *   1 0.83× PASS, lần 2 0.64× FAIL (gộp 10 tỉ lệ mean 0.735, không
 *   tách được khỏi half-res 0.72–0.73 của D4 / 0.78 baseline cùng ngày
 *   trong nhiễu tải; baseline chỉ 1.5–2.4 fps, mỗi slot 3s chỉ ~2–8
 *   lần vẽ), và G7b FAIL hệ thống cả 2 lần (mask MAD 0.6396 so với
 *   0.0036 của half-res — intermediate dh/4 phải upscale 2× trong mask
 *   unit 640×360 trong khi dh/2 khớp đúng 1:1). Vì không có lợi FPS đo
 *   được mà chất lượng tệ hơn (vgrad 38% vs 59%, G7b FAIL), E1
 *   QUAY VỀ divisor 2 (half-res D4) — hằng dưới giữ = 2. Tín hiệu plan
 *   không đổi (needsOffscreen=false + tap=true).
 *   Đợt 192 P2 — BOB THAY HALF-RES (đo lại 3 fixture interlaced):
 *   half-res cũ trung bình 2 field rồi upscale nên mềm hơn cả yadif
 *   (R 1.83 vs 2.12, MAD 3.57 vs yadif trên inter 320×180) và lệch xa
 *   trên nội dung chuyển động ngang (thanh chạy: MAD 6.61). Bob giữ
 *   đúng 1 field (top, hàng chẵn) rồi upscale bilinear: MAD 3.10 /
 *   2.70 trên inter frame 8/3, 4.00–4.56 trên inter15, 0.28 trên
 *   thanh chạy; R 1.89–1.92 (yadif 2.12–2.21). Cơ chế trong preview.tsx
 *   (deintIntermediateSource): lần vẽ trung gian tắt smoothing
 *   (nearest → lấy đúng hàng chẵn — đã xác minh headed Chromium 1254
 *   cả nguồn canvas lẫn <video>; lệch source-rect sy=1 thì lấy hàng
 *   lẻ), lần vẽ sau upscale bilinear như cũ — không thêm lần vẽ, không
 *   đổi tín hiệu plan. Tap kèm denoise/stabilize vẫn qua offscreen
 *   enhanceCanvas với tap +0.5px cũ (chưa đổi sang bob — nợ, đã xử lý
 *   ở đợt 193 dưới).
 *   Đợt 193 P2 — BOB-NEAREST THAY BOB-BILINEAR + BOB-FIRST: bước upscale
 *   cuối của bob (từ intermediate dw×dh/2 lên khổ đích) nay tắt smoothing
 *   (nearest) thay vì bilinear: MAD vs yadif 3,10 → 2,55 (inter f8),
 *   4,00–4,56 → 3,55–4,11 (inter15), 0,28 → 0,19 (interbar); le8
 *   88–90% → 93–95% — vẫn tier XẤP XỈ (cần MAD ≤2 & le8 ≥99% mới KHỚP).
 *   Cơ chế trong preview.tsx (deintBobNearestSource): giữ nguyên bước 1
 *   (downscale nearest giữ top field) rồi upscale nearest lên canvas
 *   full-res dw×dh — downstream không đổi gì (đã xác minh headed
 *   Chromium 1254: half xen kẽ 200/50 upscale-nearest ra đúng
 *   [200,200,50,50,...]). Tap kèm denoise/stabilize nay BOB-FIRST:
 *   bob trước rồi mới blend denoise/zoom trên khung đã bob (khớp thứ tự
 *   render yadif → hqdn3d), thay cho tap +0,5px trong enhanceCanvas
 *   (MAD 4,68–8,72 → 4,26–7,86 trên 12 ô inter/inter15 × s=0,5/0,8).
 *   Hằng ENHANCE_PREVIEW_DEINT_TAP_OFFSET_PX giữ lại cho test 75C8 +
 *   tương thích — cơ chế tap không còn dùng trong preview.tsx.
 *   `deinterlace: { mode: 1 }` (tăng gấp đôi fps) — Đợt 194 P2 ĐÃ SHIP
 *   bob luân phiên: ở project 30fps / nguồn 30fps, render mode=1 qua
 *   fps=30 cho frame Y HỆT mode=0 (MAD 0,000 cả 16 frame — preview hiện
 *   tại đã đúng, luôn top field); ở project 60fps / nguồn 30fps, preview
 *   nay luân phiên field theo thời gian nguồn đã tiêu (MediaItem.fps
 *   đo lúc probe import — xem media.ts probeVideoFps; field =
 *   deintBobFieldForConsumedTime, xem dưới). Đo lại bằng bob-nearest
 *   (probe-194-p2a): MAD vs yadif mode=1 @60fps 2,888 (top-only) →
 *   2,297 (luân phiên), le8 94% → 95% — vẫn tier XẤP XỈ (cần MAD ≤2 &
 *   le8 ≥99% mới KHỚP). Khi chưa có fps nguồn (sample media, video quá
 *   ngắn, probe lỗi) thì giữ top field như cũ; nguồn 60fps @proj 60
 *   cũng luôn top (đúng vì yadif index luôn chẵn sau fps=60).
 *   Đợt 196 P2 — BLEND DỌC SAU BOB KHI CÓ NHIỄU: out = (1−w)·bob +
 *   w·blurV(bob) với w=0,75 khi σ̂ ≥ 2,7, 0 khi sạch (probe-196-p2a:
 *   w=0,75 thắng/hòa tap-P4 trên 6/7 nhóm nhiễu, R-P4 6,804 vs 6,856,
 *   N10 6,572 vs 6,585; chỉ thua mbarv 3,567 vs 3,376; trên footage
 *   sạch chỉ tốn +0,044 MAD nên không áp khi sạch). Ngưỡng 2,7 hiệu
 *   chuẩn trên khung ĐÃ MÃ HÓA (sigma-encode-196.mjs, x264 crf 18:
 *   sạch 1,81 ↔ nhiễu σ=15 là 3,66) — ngưỡng 8,0 ban đầu sai vì x264
 *   ăn bớt nhiễu (xem LIMITS §2.3). Cơ chế là denoise
 *   thêm, không phải deinterlace tốt hơn (tăng s=0,5→0,8 cũng thu gap
 *   N5b 0,129→0,014). Canvas: 1 lần drawImage smoothing-ON lệch −0,5px
 *   (pha xuống — blur avg(bob(y), bob(y+1)); lệch +0,5px là pha lên,
 *   làm MAD tệ hơn cả bob thuần — probe-196-p2a vbUp075) với
 *   globalAlpha=w phủ lên khung bob (xem deintBobNearestSource
 *   trong preview.tsx); σ̂ nay ước lượng cả khi chỉ bật deinterlace
 *   (không chỉ khi denoise bật) để plan tính được w.
 *   CỔNG THEO TỈ LỆ VẼ THẬT: tap chỉ áp khi drawScaleY ≥ 0.9, với
 *   drawScaleY = (dh/mh) × S (dh = chiều cao vẽ theo tọa độ project,
 *   S = tỉ lệ viewport = min(Wc/W, Hc/H) của canvas preview thật —
 *   preview.tsx tính từ canvas thật, KHÔNG phải dh/mh thuần vì dh
 *   là tọa độ project). Sweep probe (chênh R inter−clean theo tỉ lệ):
 *   0.38→0.06, 0.50→0.12, 0.68→0.08, 0.75→0.12, 0.80→0.11, 0.85→0.15,
 *   0.90→0.17, 0.95→0.18, 1.00→0.43 — gap ≤0.18 tới 0.95 rồi nhảy
 *   lên 0.43 ở 1.0 nên tap chỉ bật ở ≥0.9 (nơi răng cưa thấy rõ);
 *   dưới ngưỡng, downscale đã giấu răng cưa nên không áp — và hành vi
 *   letterbox cũ giữ nguyên (Q1 B5 + 61R3 C6 vẫn xanh: clip 360p ở
 *   letterbox có tỉ lệ thật 0.76 < 0.9).
 *
 * QUY TẮC SHAPE (cứng): CHỈ đọc field đã tồn tại trong `ClipEnhance`
 * (packages/video-spec/src/enhance.ts) — deinterlace / stabilize /
 * denoise. KHÔNG thêm field mới vào spec. Toggle "xem trước enhance" là
 * cờ UI trong store (mặc định bật), KHÔNG nằm trong spec nên không ảnh
 * hưởng render/export.
 */
import {
  DENOISE_DEFAULT_STRENGTH,
  STABILIZE_DEFAULTS,
  type ClipEnhance,
} from "@repo-1/video-spec";
import {
  enhanceActiveFeatures,
  type EnhanceFeature,
} from "../components/enhance/presets";

/** Bán kính blur CỐ ĐỊNH (px) của bản mờ dùng trong phép blend denoise
 * (đợt 62 R3 — xem comment đầu file: blur 3.0px cho -84% ở a=1, khớp
 * hqdn3d s=1.0; alpha mới là biến điều khiển, không phải bán kính). */
export const ENHANCE_PREVIEW_BLUR_RADIUS_PX = 3.0;
/** Số frame đầu clip mà hqdn3d cần để hội tụ thành phần thời gian
 * (đợt 191 P2 — sequence flat15: frame 1 chỉ đạt ~1/3 mức khử ổn định,
 * frame 2 ~0.6–0.97, frame 3 ~0.75–1.0, frame ≥3 coi như ổn định). */
export const DENOISE_WARMUP_FRAME_COUNT = 3;
/** Hệ số warm-up ở frame đầu clip (frame 0: alpha' ≈ alpha/3 — hồi quy
 * trên 4 mốc strength: tỉ lệ alpha'/alpha đo được 0.28/0.34/0.35/0.33). */
export const DENOISE_WARMUP_FRAME0_FACTOR = 1 / 3;
/** Tỉ lệ vẽ dọc tối thiểu (tỉ lệ vẽ thật, xem comment đầu file) để áp
 * tap khử răng cưa (đợt 75 C8 — sweep probe-75c8-deint: gap R inter−clean
 * ≤0.18 tới 0.95 rồi nhảy lên 0.43 ở 1.0; dưới 0.9 downscale đã giấu
 * răng cưa). */
export const ENHANCE_PREVIEW_DEINT_MIN_SCALE_Y = 0.9;
/** Độ lệch dọc (px output) của tap khử răng cưa: +0.5px → bilinear
 * trung bình 2 dòng kề (đợt 75 C8 — probe-75c8-deint). Đợt 193 P2: cơ chế
 * tap KHÔNG còn dùng trong preview.tsx (thay bằng bob-nearest +
 * bob-first); hằng giữ lại cho test 75C8 + tương thích, KHÔNG xóa. */
export const ENHANCE_PREVIEW_DEINT_TAP_OFFSET_PX = 0.5;
/** Trọng số blend dọc [0,5;0,5] sau bob-nearest (đợt 196 P2 — probe-196-p2a;
 * đợt 197 P2 hiệu chuẩn lại 0,75 → 0,8 — probe-197-p2f):
 * out = (1−w)·bob + w·blurV(bob), blurV = dịch +0,5px bilinear.
 * w=0,8 thắng hoặc hòa tap-P4 (w=1) trên 6/7 nhóm nhiễu (R-P4 6,803 vs
 * 6,856; N10 6,240 vs 6,243 — QUA CỬA MAD, trước đây w=0,75 cho 6,256 vs
 * 6,243 CHƯA ĐẠT; mvpan 5,929 vs 5,987; mhpan 8,188 vs 8,215; mbarh
 * 3,329 vs 3,336) và chỉ thua trên mbarv (3,514 vs 3,376 — vẫn tốt hơn
 * w=0,75 là 3,567); trên footage sạch w=0,8 chỉ tốn +0,051 MAD (R-P2
 * s=0,5: 4,455 vs 4,404; w=0,75 tốn +0,044) nên chỉ áp khi có nhiễu
 * (xem ENHANCE_PREVIEW_DEINT_VERTICAL_BLEND_MIN_SIGMA). N10 vẫn CHƯA
 * ĐẠT tổng thể dưới thước P4 vì R_rel worst 0,155 > 0,15 (w=0,75 là
 * 0,158; ngay cả tap w=1 cũng 0,155 — xem LIMITS P2-197 §2.5; không có
 * (m,w) toàn cục nào cho cả N10+N5b cùng ĐẠT — hướng sửa thật là α
 * thích nghi theo chuyển động, ĐÃ SHIP đợt 198 P2 (denoiseMotionMultiplier
 * nhân α theo ước lượng C5b_box — N10 ĐẠT trong sim, xem LIMITS P2-198 §2;
 * harness P4-198 xác nhận cuối).
 * Cơ chế là denoise thêm (P2-195 §2.4), không phải deinterlace tốt hơn:
 * tăng strength s=0,5→0,8 cũng thu gap N5b 0,129→0,014. */
export const ENHANCE_PREVIEW_DEINT_VERTICAL_BLEND_W = 0.8;
/** Ngưỡng σ̂ để áp blend dọc sau bob (đợt 196 P2): σ̂ ≥ 2,7 → w=0,75,
 * còn lại w=0. HIỆU CHUẨN TRÊN KHUNG ĐÃ MÃ HÓA (sigma-encode-196.mjs,
 * x264 crf 18, testsrc2 640×360): nhiễu thêm σ=0 → σ̂ mã hóa 1,81;
 * σ=5 → 2,10; σ=10 → 2,81; σ=15 → 3,66; σ=20 → 4,70; σ=30 → 7,33.
 * Ngưỡng 2,7 là trung điểm giữa 2 mức đã xác thực trong sim (sạch
 * 1,81 ↔ nhiễu σ=15 là 3,66 — sim đo trên khung thô: sạch σ̂≈2,0 muốn
 * w≈0, nhiễu σ=15 σ̂≈8,1 muốn w=0,75). Ngưỡng 8,0 ban đầu SAI cho
 * triển khai thật vì x264 ăn bớt nhiễu (σ=15 thô σ̂≈8,1 nhưng sau mã
 * hóa chỉ còn ~3,6 — clip nhiễu headed đo được σ̂=3,55, không bao giờ
 * chạm 8). Lưu ý: footage sạch có texture mịn có thể đọc σ̂ tới ~2–3
 * (sàn texture ≈ 2) nên ngưỡng 2,7 có thể dương tính giả trên texture
 * mịn — chi phí chỉ +0,044 MAD (R-P2 s=0,5), chấp nhận được so với lợi
 * 0,18–1,17 MAD khi trúng. Bước nhảy (không ramp) vì chưa có số ở
 * σ̂ 2–3,6 để hiệu chuẩn ramp — không đoán bừa. */
export const ENHANCE_PREVIEW_DEINT_VERTICAL_BLEND_MIN_SIGMA = 2.7;
/** Hệ số thu hẹp dọc của canvas trung gian deint-only (đợt 76 D4 = 2;
 * đợt 77 E1 đã THỬ 4 rồi QUAY VỀ 2 — xem comment đầu file + LIMITS E1
 * §3: divisor 4 không chứng minh được nhanh hơn (G5 0.83× rồi 0.64×,
 * gộp 0.735 ≈ half-res 0.72–0.73) mà làm mềm hơn (vgrad 38% vs 59%)
 * và làm FAIL G7b mask (MAD 0.6396 vs 0.0036). PHẢI CHẴN (xem comment
 * đầu file). Đợt 192 P2 — BOB: intermediate KHÔNG còn là trung bình 2
 * hàng nguồn kề (half-res cũ) mà là TOP FIELD thuần: lần vẽ trung gian
 * tắt smoothing (nearest) nên mỗi hàng đích lấy đúng 1 hàng nguồn
 * chẵn (đã xác minh headed Chromium 1254, cả nguồn canvas lẫn video),
 * rồi lần vẽ sau upscale bilinear lên khổ đích — tức bob-bilinear.
 * Divisor vẫn = 2 (khổ intermediate dw×dh/2) và vẫn phải chẵn. */
export const ENHANCE_PREVIEW_DEINT_INTERMEDIATE_DIVISOR = 2;
/** Zoom tối đa (crop gợi ý) ở stabilize smoothing 100. */
export const ENHANCE_PREVIEW_ZOOM_MAX = 1.05;
/** Zoom tối thiểu (crop gợi ý) ở stabilize smoothing 1. */
export const ENHANCE_PREVIEW_ZOOM_MIN = 1.0203;

/** Clamp về [lo, hi]; NaN → lo (giá trị rác không được phá preview). */
function clampNum(v: number, lo: number, hi: number): number {
  if (typeof v !== "number" || Number.isNaN(v)) return lo;
  return Math.min(hi, Math.max(lo, v));
}

/**
 * Strength denoise đã chuẩn hóa (true → 0.5 mặc định render); null = không
 * có denoise / giá trị lỗi (false — render coi là lỗi, xem presets.ts).
 */
export function denoiseStrengthOf(enh: ClipEnhance | undefined): number | null {
  const d = enh?.denoise;
  if (d === undefined) return null;
  if (d === true) return DENOISE_DEFAULT_STRENGTH;
  if (typeof d === "object" && d !== null) return d.strength ?? DENOISE_DEFAULT_STRENGTH;
  return null;
}

/** Các mốc nội suy của đường cong blend (đợt 63 R3 — probe-blend-r63):
 * alpha cần để khớp đúng 4 mốc hqdn3d flat15 720p (B=3.0px), đo thật:
 * s=0.3 → a=0.195, s=0.5 → a=0.486, s=0.8 → a=0.806, s=1.0 → a=0.981
 * (nội suy tuyến tính giữa các mốc; ở khổ preview 488×275 cùng đường
 * cong cho sai tối đa 2.3 điểm — không phải overfit theo 1 fixture:
 * xem LIMITS đợt 63 §2.1). Đợt 62 dùng a = s (sai +9.9 ở s=0.3). */
const DENOISE_BLEND_ALPHA_KNOTS: Array<[number, number]> = [
  [0, 0],
  [0.3, 0.195],
  [0.5, 0.486],
  [0.8, 0.806],
  [1, 0.981],
];

/** Alpha blend cho denoise strength 0..1: composite = (1-a)·gốc +
 * a·blur(3.0px) (đợt 63 R3 — piecewise-linear qua 4 mốc khớp hqdn3d,
 * xem comment đầu file + DENOISE_BLEND_ALPHA_KNOTS; đợt 62 R3 dùng
 * a = strength tuyến tính, sai +9.9 ở đầu thấp). a đơn điệu tăng theo
 * strength, a>0 luôn đổi pixel thật (không vùng chết), a(0)=0, a(1)=0.981
 * (không bao giờ 1.0 — hqdn3d s=1.0 cũng chỉ -83%, không phải blur toàn
 * phần). Clamp ngoài [0,1] về biên; NaN → 0. */
export function denoiseBlendAlpha(strength: number): number {
  const s = clampNum(strength, 0, 1);
  if (s <= 0) return 0;
  for (let i = 1; i < DENOISE_BLEND_ALPHA_KNOTS.length; i++) {
    const [x0, y0] = DENOISE_BLEND_ALPHA_KNOTS[i - 1];
    const [x1, y1] = DENOISE_BLEND_ALPHA_KNOTS[i];
    if (s <= x1) return y0 + ((s - x0) / (x1 - x0)) * (y1 - y0);
  }
  return DENOISE_BLEND_ALPHA_KNOTS[DENOISE_BLEND_ALPHA_KNOTS.length - 1][1];
}

/**
 * Bán kính blur (px) của bản mờ trong phép blend: 3.0 khi denoise có
 * strength > 0, 0 khi không denoise (giữ ngữ nghĩa cũ của field
 * denoiseBlurPx trong plan/hook: 0 = không mờ). Đợt 61 R3 dùng hàm này
 * làm thang tuyến tính strength × 3.0px; đợt 62 R3 đổi ngữ nghĩa: bán
 * kính cố định, alpha mới mang strength (xem denoiseBlendAlpha).
 */
export function denoiseBlurPx(strength: number): number {
  return clampNum(strength, 0, 1) > 0 ? ENHANCE_PREVIEW_BLUR_RADIUS_PX : 0;
}

/**
 * Hệ số warm-up thời gian cho alpha denoise ở những frame đầu clip
 * (đợt 191 P2 — xem comment đầu file): hqdn3d render hội tụ theo frame
 * vì thành phần thời gian cần frame trước để khử nhiễu; blend preview
 * (không gian thuần) áp đủ alpha ngay frame 1 nên overstate +13..+51
 * điểm nếu không ramp. Tỉ lệ alpha'/alpha hồi quy từ sequence flat15
 * 320×180 (probe-191-p2, 4 mốc strength, sigma blur 1.5px):
 * - frame 0: 0.28/0.34/0.35/0.33 → 1/3 hằng số.
 * - frame 1: 0.97/0.88/0.74/0.62 theo alpha 0.195/0.486/0.806/0.981.
 *   Đợt 192 P2 — HỒI QUY BẬC 2 (thay tuyến tính đợt 191): tỉ lệ lý
 *   tưởng theo alpha là đường cong lồi (rơi nhanh dần ở alpha cao) nên
 *   đường thẳng võng giữa tới -5.4 điểm ở frame 3 s=0.8. Bậc 2 LSQ
 *   trên 4 mốc (xác minh lại bằng numpy polyfit, dư ≤0.016):
 * - frame 1 (f=1): 0.974/0.885/0.738/0.617 → 0.9983 - 0.0674a - 0.3248a²
 *   (kẹp [0.6, 1]).
 * - frame 2 (f=2): 1.00/0.98/0.89/0.75 → 0.9471 + 0.361a - 0.5654a²
 *   (kẹp [0.75, 1]).
 * - frame ≥ 3: 1 (ổn định; sai số còn lại ≤1.5 điểm mọi ô frame 1–3
 *   trên flat15 — xem LIMITS đợt 192 P2 §2.1; trên footage nhiễu hơn
 *   (flat20, Y-std 11.15) blend vẫn overstate như trạng thái ổn định,
 *   warm-up không sửa được — giới hạn theo mức nhiễu, xem §5 LIMITS).
 * Đợt 193 P2 — noiseSigma (tùy chọn): khi có mức nhiễu ước lượng σ̂,
 * bậc 2 được đánh giá tại ALPHA HIỆU DỤNG a·k thay vì a (k =
 * denoiseAdaptiveK): trên footage nhiễu hơn, alpha hiệu dụng thấp hơn
 * nên warm-up hội tụ nhanh hơn đúng như hqdn3d đo được (vd s=1.0
 * flat20: w(f=1) tại a·k=0,772 là 0,753 so với tỉ lệ lý tưởng 0,757;
 * tại a=0,981 chỉ 0,620 — sai 0,14). Không truyền σ̂ → đúng hành vi cũ.
 * frameIndex âm/NaN/không phải số → 1 (không biết frame thì giữ hành vi
 * cũ, không ramp bừa). strength ≤ 0 → 1 (không denoise thì hệ số vô nghĩa).
 */
export function denoiseWarmupFactor(frameIndex: number, strength: number, noiseSigma?: number): number {
  if (typeof frameIndex !== "number" || !Number.isFinite(frameIndex)) return 1;
  const f = Math.floor(frameIndex);
  if (f < 0 || f >= DENOISE_WARMUP_FRAME_COUNT) return 1;
  const a = denoiseBlendAlpha(strength);
  if (a <= 0) return 1;
  // Đợt 193 P2: alpha hiệu dụng khi có σ̂ (không có → a như cũ).
  const aEff =
    noiseSigma === undefined || !Number.isFinite(noiseSigma)
      ? a
      : a * denoiseAdaptiveK(strength, noiseSigma);
  if (f === 0) return DENOISE_WARMUP_FRAME0_FACTOR;
  if (f === 1) return clampNum(0.9983 - 0.0674 * aEff - 0.3248 * aEff * aEff, 0.6, 1);
  return clampNum(0.9471 + 0.361 * aEff - 0.5654 * aEff * aEff, 0.75, 1);
}

/**
 * Lưới hệ số thích nghi k(s, σ) cho alpha denoise (đợt 193 P2 — đo bằng
 * alpha-search trên 3 sequence flat + nhiễu ffmpeg, 320×180, xem
 * docs/PHASE9_ROUND193_P2_ENHANCE_PARITY_LIMITS.md §1):
 * - σ là Y-std của frame nguồn (mức nhiễu); mốc lưới 8.25 / 11.15 / 22.69
 *   (flat15/20/40seq); s là strength denoise, mốc 0.3 / 0.5 / 0.8 / 1.0.
 * - k = alpha'_steady(s,σ) / alpha(s): tỉ lệ alpha cần để blend khớp
 *   hqdn3d ở trạng thái ổn định trên footage có mức nhiễu σ. k ≈ 1 ở
 *   σ = 8.25 (fixture hiệu chuẩn đợt 63); giảm mạnh theo σ, và giảm
 *   mạnh hơn ở strength thấp (s=0.3: 0,53 ở σ=11,15; 0,08 ở σ=22,69)
 *   nên KHÔNG dùng 1 hệ số chung cho mọi strength (k trung bình sửa
 *   được s=0,5 nhưng phá s=0,8/1,0 — đo probe-193-p2 A3).
 * - Nội suy song tuyến theo (σ, s); ngoài lưới thì kẹp về biên gần nhất
 *   (σ < 8.25 → k ≈ 1 — giữ hành vi hiệu chuẩn cũ cho footage sạch).
 */
export const DENOISE_ADAPTIVE_K_SIGMAS: readonly number[] = [8.25, 11.15, 22.69];
export const DENOISE_ADAPTIVE_K_STRENGTHS: readonly number[] = [0.3, 0.5, 0.8, 1.0];
export const DENOISE_ADAPTIVE_K_TABLE: readonly (readonly number[])[] = [
  [1.0, 0.998, 0.999, 0.989],
  [0.526, 0.628, 0.766, 0.787],
  [0.077, 0.123, 0.226, 0.293],
];

/**
 * Đợt 206 P2 — σ̂ ĐƯA VÀO k KHI KHUNG NHIỄU RĂNG CƯA NẶNG (sửa 7 khung
 * high-noise mid-shot còn CHƯA, probe-206-p2 E1/E2/H/E5/E6):
 * - Căn nguyên: σ̂ gộp (Δ ngang + Δ dọc) trên khung interlace gộp cả răng
 *   cưa với nhiễu thật — w2s-s10 f6 σ thật 10 nhưng σ̂ = 29,64 (band
 *   15,87/33,36/39,68) trong khi σ̂_clean chỉ 1,74 (texture 6%) — nên k
 *   rơi theo lưới flat (k(0,5; 29,64) ≈ 0,123) → alpha chỉ 0,060, thiếu
 *   làm mịn (R_rel 0,374, dấu +). Tách H/V cho thấy σ̂_H (chỉ Δ ngang,
 *   cùng field) ≈ 7,9 ≈ σ thật, còn σ̂_V − σ̂_H = 45,3 là răng cưa.
 * - Quy tắc (chỉ ở trạng thái ổn định, frame ≥ 3 — k hiệu chuẩn ở
 *   steady-state): khi σ̂_H ≤ 11,15 (mốc giữa lưới) VÀ V−H > 8 (răng
 *   cưa nặng) thì đưa σ̂_H vào k thay cho σ̂ gộp. 7/7 khung ĐẠT (R_rel
 *   0,005–0,049, MAD cải thiện cả 7); tally 41 → 42 (w8s-s10 CHƯA→ĐẠT,
 *   0 nhóm mất); w4s 11σ 0 khung CHƯA thêm; 7 seq khác 7 → 0 khung CHƯA;
 *   N10/N5b không đổi (probe-206-p2-e6, hàm SHIP).
 * - Hai ứng viên đã BÁC bằng hồi quy: trần σ̂-cho-k 11,15 (tally 41→33,
 *   w4s-s25 0→14 khung CHƯA, bbb-pan-s15 0→11 — over-smoothing footage
 *   nhiễu thật cao) và quy tắc chỉ-σ̂_H (tally 41→39, phá bbb-pan-s5/s7/s10
 *   V−H chỉ 4,2–5,4 + w4s-s12 f1 0,060→0,160) — xem LIMITS P2-206 §4.
 */
export const DENOISE_ADAPTIVE_K_COMBING_H_MAX = 11.15;
export const DENOISE_ADAPTIVE_K_COMBING_VH_MIN = 8;
export const DENOISE_ADAPTIVE_K_COMBING_MIN_FRAME = 3;

/** σ̂ đưa vào k thích nghi khi khung nhiễu răng cưa nặng (xem
 * DENOISE_ADAPTIVE_K_COMBING_*): trả σ̂_H khi đủ cả ba điều kiện
 * (σ̂_H ≤ 11,15; V−H > 8; frame ≥ 3), còn lại trả σ̂ gộp. Thiếu/không
 * hữu hạn H hoặc V−H, hoặc frame < 3/không rõ → giữ σ̂ gộp (hành vi cũ).
 * combinedSigma null → null (plan xử lý riêng, k=1). */
export function denoiseSigmaForAdaptiveKCombing(
  combinedSigma: number | null,
  horizontalSigma: number | null | undefined,
  verticalMinusHorizontal: number | null | undefined,
  frameIndex: number | undefined,
): number | null {
  if (combinedSigma === null) return null;
  if (horizontalSigma === null || horizontalSigma === undefined) return combinedSigma;
  if (verticalMinusHorizontal === null || verticalMinusHorizontal === undefined) return combinedSigma;
  if (!Number.isFinite(horizontalSigma) || !Number.isFinite(verticalMinusHorizontal)) return combinedSigma;
  if (frameIndex === undefined || !Number.isFinite(frameIndex) || frameIndex < DENOISE_ADAPTIVE_K_COMBING_MIN_FRAME) {
    return combinedSigma;
  }
  if (horizontalSigma <= DENOISE_ADAPTIVE_K_COMBING_H_MAX && verticalMinusHorizontal > DENOISE_ADAPTIVE_K_COMBING_VH_MIN) {
    return horizontalSigma;
  }
  return combinedSigma;
}

/** Hệ số thích nghi k(s, σ) — xem DENOISE_ADAPTIVE_K_TABLE. σ̂ không phải
 * số hữu hạn (không ước lượng được) → 1 (giữ hành vi cũ, không đoán bừa). */
export function denoiseAdaptiveK(strength: number, noiseSigma: number): number {
  if (typeof noiseSigma !== "number" || !Number.isFinite(noiseSigma)) return 1;
  const sigmas = DENOISE_ADAPTIVE_K_SIGMAS;
  const strengths = DENOISE_ADAPTIVE_K_STRENGTHS;
  const table = DENOISE_ADAPTIVE_K_TABLE;
  const si = clampNum(noiseSigma, sigmas[0], sigmas[sigmas.length - 1]);
  const sj = clampNum(strength, strengths[0], strengths[strengths.length - 1]);
  let i0 = 0;
  while (i0 < sigmas.length - 2 && si > sigmas[i0 + 1]) i0++;
  let j0 = 0;
  while (j0 < strengths.length - 2 && sj > strengths[j0 + 1]) j0++;
  const ti = sigmas[i0 + 1] === sigmas[i0] ? 0 : (si - sigmas[i0]) / (sigmas[i0 + 1] - sigmas[i0]);
  const tj = strengths[j0 + 1] === strengths[j0] ? 0 : (sj - strengths[j0]) / (strengths[j0 + 1] - strengths[j0]);
  const v00 = table[i0][j0];
  const v01 = table[i0][j0 + 1];
  const v10 = table[i0 + 1][j0];
  const v11 = table[i0 + 1][j0 + 1];
  return (v00 * (1 - ti) + v10 * ti) * (1 - tj) + (v01 * (1 - ti) + v11 * ti) * tj;
}

/**
 * Bộ ước lượng mức nhiễu σ̂ từ frame (đợt 193 P2 — hiệu chuẩn trên
 * flat15/20/40seq + gauss15seq, xem LIMITS §1.3):
 * - Thống kê E = mean |Δ| lân cận của luma bt709 (kề ngang + kề dọc,
 *   mỗi cặp tính 1 lần). Với nhiễu trắng Gauss σ, E ≈ 1,30·σ — đo trên
 *   4 fixture flat: E/σ = 1,301 / 1,300 / 1,299 / 1,318 (sai < 1,5%).
 * - E đo trên pixel GỐC (không qua downscale) nên không phụ thuộc
 *   kernel downscale của trình duyệt; texture đóng góp ít vào E_full
 *   (cạnh thưa: testsrc2 sạch E = 2,57 → σ̂ ≈ 2,0 → kẹp về k=1, không
 *   sửa bừa; testsrc2 + nhiễu 15: E = 10,75 → σ̂ ≈ 8,3, khớp mức nhiễu
 *   thật ở vùng phẳng). Sàn texture ≈ 2 mức σ̂ — chỉ σ̂ > 8,25 mới
 *   làm k < 1 (xem denoiseAdaptiveK kẹp dưới).
 * - meanAbsLumaNeighborDiff làm việc trên buffer RGBA (ImageData.data);
 *   noiseSigmaFromMeanAbsDiff chỉ đổi đơn vị E → σ̂.
 */
export const DENOISE_ESTIMATOR_MEAN_ABS_DIFF_PER_SIGMA = 1.3;

/** E = mean |Δ| lân cận của luma bt709 trên buffer RGBA w×h. */
export function meanAbsLumaNeighborDiff(
  data: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
): number {
  if (width < 2 || height < 2 || data.length < width * height * 4) return 0;
  let sum = 0;
  let n = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const lum = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
      if (x + 1 < width) {
        const j = i + 4;
        sum += Math.abs(0.2126 * data[j] + 0.7152 * data[j + 1] + 0.0722 * data[j + 2] - lum);
        n++;
      }
      if (y + 1 < height) {
        const j = ((y + 1) * width + x) * 4;
        sum += Math.abs(0.2126 * data[j] + 0.7152 * data[j + 1] + 0.0722 * data[j + 2] - lum);
        n++;
      }
    }
  }
  return n === 0 ? 0 : sum / n;
}

/**
 * Đợt 206 P2 — E_H / E_V / E gộp = mean |Δ| lân cận chỉ ngang / chỉ dọc /
 * cả hai hướng trên buffer RGBA w×h (MỘT vòng lặp duy nhất, thay cho gọi
 * meanAbsLumaNeighborDiff + tách H/V riêng — tránh duyệt pixel 2 lần mỗi
 * tick): E_H đo nhiễu + gradient ngang (cùng field, không răng cưa); E_V
 * gộp thêm răng cưa interlace (Δ dọc giữa 2 field) + gradient dọc.
 * V−H là thước đo răng cưa (xem denoiseSigmaForAdaptiveKCombing).
 * combined = (sumH + sumV) / (nH + nV), đúng bằng meanAbsLumaNeighborDiff
 * trên cùng buffer (kiểm chứng bằng test 91P2).
 */
export function meanAbsLumaNeighborDiffHV(
  data: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
): { h: number; v: number; combined: number } {
  if (width < 2 || height < 2 || data.length < width * height * 4) return { h: 0, v: 0, combined: 0 };
  let sumH = 0;
  let nH = 0;
  let sumV = 0;
  let nV = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const lum = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
      if (x + 1 < width) {
        const j = i + 4;
        sumH += Math.abs(0.2126 * data[j] + 0.7152 * data[j + 1] + 0.0722 * data[j + 2] - lum);
        nH++;
      }
      if (y + 1 < height) {
        const j = ((y + 1) * width + x) * 4;
        sumV += Math.abs(0.2126 * data[j] + 0.7152 * data[j + 1] + 0.0722 * data[j + 2] - lum);
        nV++;
      }
    }
  }
  return {
    h: nH === 0 ? 0 : sumH / nH,
    v: nV === 0 ? 0 : sumV / nV,
    combined: nH + nV === 0 ? 0 : (sumH + sumV) / (nH + nV),
  };
}

/** σ̂ = E / 1,30 (xem DENOISE_ESTIMATOR_MEAN_ABS_DIFF_PER_SIGMA). */
export function noiseSigmaFromMeanAbsDiff(meanAbsDiff: number): number {
  if (typeof meanAbsDiff !== "number" || !Number.isFinite(meanAbsDiff) || meanAbsDiff <= 0) return 0;
  return meanAbsDiff / DENOISE_ESTIMATOR_MEAN_ABS_DIFF_PER_SIGMA;
}

/** Tiện ích: ước lượng σ̂ trực tiếp từ buffer RGBA w×h. */
export function estimateNoiseSigmaFromRgba(
  data: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
): number {
  return noiseSigmaFromMeanAbsDiff(meanAbsLumaNeighborDiff(data, width, height));
}

/**
 * Đợt 203 P2 — σ̂ CÓ GATE THEO DẢI (sửa ca ngược dấu Sintel w4s σ=10):
 * Nguyên nhân (probe-203-p2 §C, đo trên file .yuv thô): σ̂ toàn khung bị
 * gradient nội dung làm nhiễm — khung f11 có σ̂_clean (không nhiễu) ≈ 9,05
 * trong khi khung f3/f7/f8/f13 chỉ ≈ 2–3,7; σ̂ đo được 12,59 (σ thật 10) →
 * alpha0 tụt 0,377 → 0,275 → preview THIẾU làm mịn (R_out > R_truth, dấu
 * '+'), và hạ cap m 1,12 → 1,05 càng đẩy R_out xa truth (0,156 CHƯA, vượt
 * bar 0,006). Production còn tệ hơn sim: preview.tsx lấy σ̂ = TRUNG BÌNH
 * 3 dải = 16,69 trên f11 (2 dải chi tiết 20,26/21,82 kéo mean lên) → alpha0
 * chỉ 0,187. Dải ít chi tiết nhất (min = 7,99) mới gần σ thật.
 * Gate: σ̂ = min 3 dải khi (mean − min > 3,0 VÀ min ≤ 11,0), còn lại mean.
 * - Ngưỡng gap 3,0: khung bình thường gap(mean−min) ≤ 1,9 (max w0s-s10 f7
 *   1,83; N10/N5b ≤ 1,56), khung nhiễm w4s f10/f11 gap 7,4–9,1. Ngoại lệ
 *   biên: w8s-s10 f11 gap 3,01 kích hoạt gate nhưng R_rel chỉ 0,040 →
 *   0,075, vẫn ĐẠT.
 * - Trần min 11,0: điểm giữa khoảng phân tách — khung sửa được có min ≤
 *   10,45 (w4s f11 σ=15), khung σ≥18 có min ≥ 11,49 (ở đó σ̂ đã ĐÁNH GIÁ
 *   THẤP hơn σ thật, dùng min càng làm α cao thêm → R_rel tệ hơn, đo ở
 *   probe-203-p2c: f10/f11 σ=20–25 tệ 0,009→0,102). Trần này giữ gate chỉ
 *   kích hoạt ở vùng nhiễu thấp–vừa, nơi nội dung mới là thứ chi phối σ̂.
 *   Đợt 204 P2 NỚI trần lên 11,5 (probe-204-p2 §B/§C, đo trên estimator
 *   production): tiền đề đợt 203 ("f10 σ=18 min 11,49 kích hoạt → hại")
 *   ĐO ĐƯỢC LÀ SAI dưới gate production — f10 σ=18 CẢI THIỆN 0,087→0,053
 *   khi dùng min; khung duy nhất tệ đi là f4 σ=18 (min 11,46: 0,018→0,051,
 *   vẫn ĐẠT, biên 0,099). Nới trần sửa thêm f12 σ=11 (min 11,38:
 *   0,156→0,094 ĐẠT) — khung CHƯA còn lại duy nhất ngoài f14 chuyển cảnh;
 *   tally 53 nhóm KHÔNG ĐỔI (41/53), all-frame w4s 5→4 khung CHƯA,
 *   0 hồi quy verdict. Trần 11,5 nằm giữa 11,49 (min cao nhất còn giúp/
 *   không hại) và 11,88 (f11 σ=18 — vẫn chặn, để σ≥20 với min ≥ 12,42
 *   không bao giờ kích hoạt).
 * - KHÔNG dùng min mọi lúc: min-band lệch thấp trên nội dung đều (w0s
 *   σ=10: 0,185 CHƯA so với ship 0,134 — probe-203-p2 §E), và KHÔNG dùng
 *   trung vị thời gian: cụm nhiễm f10–f12 kéo 3 khung nên median ±1
 *   không sửa được (probe-203-p2b: med 30/36 ≈ ship, không sửa f11).
 * Hiệu quả (probe-203-p2e, estimator production, 53 nhóm): prod 34 → 41
 * (ship toàn khung 40); all-frame w4s: 22 khung CHƯA → 5 (còn lại toàn
 * khung f14 chuyển cảnh M≈94 + f12 σ=11 min 11,38 vừa trên trần); 0 hồi
 * quy verdict; N10/N5b không đổi (gap ≤ 2,13, gate không kích hoạt).
 * Caveat: khung cắt cảnh (w2s f7, M≈70) gate có kích hoạt nhưng R_rel chỉ
 * 0,046 → 0,107, vẫn ĐẠT — chấp nhận, ghi ở LIMITS P2-203 §5.
 * Thuần; mảng rỗng / toàn giá trị không hữu hạn → NaN (caller giữ null).
 */
export const DENOISE_SIGMA_BAND_GAP_THRESHOLD = 3.0;
export const DENOISE_SIGMA_BAND_MIN_CEILING = 11.5;
export function gatedNoiseSigmaFromBandSigmas(bandSigmas: readonly number[]): number {
  if (!bandSigmas || bandSigmas.length === 0) return NaN;
  let sum = 0;
  let min = Infinity;
  let n = 0;
  for (const s of bandSigmas) {
    if (typeof s !== "number" || !Number.isFinite(s)) continue;
    sum += s;
    n++;
    if (s < min) min = s;
  }
  if (n === 0) return NaN;
  const mean = sum / n;
  if (mean - min > DENOISE_SIGMA_BAND_GAP_THRESHOLD && min <= DENOISE_SIGMA_BAND_MIN_CEILING) return min;
  return mean;
}

/**
 * Đợt 204 P2 — σ̂ THEO DẢI TRÊN RGBA (đồng bộ harness P4 sang estimator production):
 * `preview.tsx` (estimateEnhanceNoiseSigma) KHÔNG dùng σ̂ toàn khung: nó đọc
 * 3 dải ngang (y ≈ 0,2/0,5/0,8 chiều cao, mỗi dải 12 dòng — xem hằng số dưới)
 * rồi gộp bằng gatedNoiseSigmaFromBandSigmas. Harness P4 trước đây dùng
 * estimateNoiseSigmaFromRgba (toàn khung) nên đo đúng mô hình của NÓ, không
 * phải mô hình production chạy — trên w4s f11 σ=10, toàn khung 12,59 trong
 * khi production 16,69 (xem LIMITS P2-203 §3.2). Hai hàm dưới đây là ĐÚNG
 * estimator production, để harness (parityHarness204-*.ts) và probe dùng
 * chung một cách tính với preview.tsx — không còn hai σ̂ song song.
 * - Vị trí dải + công thức từng dải Y HỆT preview.tsx: y = min(h−12,
 *   max(0, floor(h×frac))), 12 dòng, đủ chiều rộng, σ̂ dải =
 *   noiseSigmaFromMeanAbsDiff(meanAbsLumaNeighborDiff(dải, w, 12)).
 *   Với h=180: y = 36/90/144 — khớp BAND_Y0 của probe-203-p2e.
 * - Guard Y HỆT preview.tsx: w < 4 hoặc h < 36 → không có dải nào
 *   (preview.tsx trả null; ở đây bands = [] → estimate = NaN, caller giữ
 *   hành vi cũ — harness chỉ đo khung 320×180 nên không chạm guard này).
 * Thuần; không đọc pixel ngoài 3 dải.
 */
export const DENOISE_SIGMA_BAND_FRACTIONS = [0.2, 0.5, 0.8] as const;
export const DENOISE_SIGMA_BAND_HEIGHT = 12;

/** σ̂ từng dải trên buffer RGBA w×h — xem ghi chú trên. */
export function noiseSigmaBandSigmasFromRgba(
  data: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
): number[] {
  const bands: number[] = [];
  if (width < 4 || height < 36) return bands;
  for (const frac of DENOISE_SIGMA_BAND_FRACTIONS) {
    const y = Math.min(
      height - DENOISE_SIGMA_BAND_HEIGHT,
      Math.max(0, Math.floor(height * frac)),
    );
    const strip = new Uint8ClampedArray(width * DENOISE_SIGMA_BAND_HEIGHT * 4);
    strip.set(
      data.subarray(
        y * width * 4,
        (y + DENOISE_SIGMA_BAND_HEIGHT) * width * 4,
      ),
    );
    bands.push(
      noiseSigmaFromMeanAbsDiff(
        meanAbsLumaNeighborDiff(strip, width, DENOISE_SIGMA_BAND_HEIGHT),
      ),
    );
  }
  return bands;
}

/** σ̂ production trên buffer RGBA w×h: 3 dải + gate — xem ghi chú trên. */
export function estimateNoiseSigmaFromBands(
  data: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
): number {
  return gatedNoiseSigmaFromBandSigmas(
    noiseSigmaBandSigmasFromRgba(data, width, height),
  );
}

/**
 * Đợt 205 P2 — HOLD σ̂ QUA CẮT CẢNH CÓ GUARD (ship quyết (r)-204 (1),
 * spec + probe sẵn ở LIMITS P2-204 §6 / probe-204-p2b):
 * với khung k ≥ 1, nếu M(k) ≥ 60 (cắt cảnh) VÀ σ̂ có gate của khung k−1
 * ≤ guard thì σ̂(k) := σ̂(k−1); ngược lại giữ σ̂ có gate của khung k.
 * - Guard mặc định = trần gate 11,5 (chuẩn "đáng tin" đã đo sạch: all-frame
 *   w4s 4 → 0 khung CHƯA, tally 41 → 41, N10/N5b không đổi — probe-204-p2b).
 * - Hold KHÔNG guard BÁC BỎ (probe-204-p2 §E): tally 41 → 38 + phá f14
 *   σ=22/25 — ở điểm cắt, σ̂ khung trước CŨNG có thể nhiễm (shot khác;
 *   w2s f6 ≈ 30), mượn mù quáng thì đổi lỗi này lấy lỗi khác.
 * - Guard chặt 9,0 là ứng viên đo đợt này (xem LIMITS P2-205 §4): dữ liệu
 *   tách biệt sạch ở 9,0 trên w4s (ca giúp σ̂ trước ≤ 8,14; ca hại ≥ 9,64)
 *   nhưng 9,0 fit từ 2 ca của 1 clip — nguy cơ overfit, nên mặc định vẫn
 *   11,5 cho tới khi đo trên clip khác chứng minh ngược lại.
 * Thuần; caller truyền σ̂ THÔ (chưa hold) của khung trước — probe đo đúng
 * như vậy (prevGate cập nhật bằng gate mỗi khung, bất kể khung đó có bị
 * hold hay không). current null / không hữu hạn → trả lại nguyên (caller
 * giữ null như cũ); motion null / < 60 / prev null / prev > guard → giữ
 * current; guard không hữu hạn → giữ current (không đoán bừa).
 */
export const DENOISE_SIGMA_HOLD_CUT_MOTION = 60;
export const DENOISE_SIGMA_HOLD_PREV_SIGMA_GUARD = 11.5;
export const DENOISE_SIGMA_HOLD_PREV_SIGMA_GUARD_STRICT = 9.0;

/** σ̂ sau hold có guard qua cắt cảnh — xem ghi chú trên. Thuần. */
export function heldNoiseSigmaForCut(
  currentSigma: number | null,
  prevSigma: number | null,
  motion: number | null,
  guard: number = DENOISE_SIGMA_HOLD_PREV_SIGMA_GUARD,
): number | null {
  if (currentSigma === null || !Number.isFinite(currentSigma)) return currentSigma;
  if (!Number.isFinite(guard)) return currentSigma;
  if (motion === null || !Number.isFinite(motion) || motion < DENOISE_SIGMA_HOLD_CUT_MOTION) {
    return currentSigma;
  }
  if (prevSigma === null || !Number.isFinite(prevSigma) || prevSigma > guard) {
    return currentSigma;
  }
  return prevSigma;
}

/**
 * Đợt 198 P2 — HỆ SỐ α THÍCH NGHI THEO CHUYỂN ĐỘNG (N10/N5b, quyết (a1)-197):
 * N10 và N5b nằm hai phía của vách α ≈ 0,5 (lật làm tròn 8-bit của quần thể
 * pixel |blur−src|=1 — probe-198-p2a/b: vách giữa m=1,030 và 1,032, tức
 * α ∈ (0,4996; 0,5006); N10 cần α ≳ 0,51, N5b cần α ≲ 0,49 — không tồn tại
 * hệ số toàn cục nào cho cả hai cùng ĐẠT, xem LIMITS P2-197 §1.6). Hệ số
 * nhân m(M) tuyến tính theo ước lượng chuyển động M (C5b_box, xem
 * motionEstimateFromBandLuma), hiệu chuẩn trên fixture P4 320×180:
 * - M thấp (N5b, trung bình 7,194) → m = 1,0 (giữ α hiệu chuẩn đợt 63/193);
 * - M cao (N10, trung bình 13,803) → m = 1,08 (α ≈ 0,525, cách vách 0,025);
 * - kẹp [1,0; 1,05]: CHỈ tăng α theo chuyển động, KHÔNG BAO GIỜ giảm dưới
 *   giá trị hiệu chuẩn (footage tĩnh + nhiễu đo được m=0,95 cho MAD tốt hơn
 *   nhưng chưa xác minh khớp hqdn3d — xem LIMITS P2-198 §3.4, nợ đợt sau).
 *   Đợt 202 P2 hạ kẹp trên 1,12 → 1,05 theo quyết (a1)-201 (cap 1,05 sửa 4/4
 *   ca lật mà cap sửa được, P4 xác nhận độc lập; xem LIMITS P2-201 §6).
 * Không có ước lượng / không phải số hữu hạn → 1 (hành vi cũ).
 * Vùng dao sắc: M ∈ [9; 10,5] → m ∈ [1,02; 1,04], sát vách α=0,5 — nội dung
 * rơi vào vùng này có thể lật verdict theo nhiễu ước lượng; hai fixture
 * verdict nằm xa vùng này (N5b 7,19 / N10 13,80).
 */
export const DENOISE_MOTION_MULTIPLIER_ANCHOR_LOW = 7.194;
export const DENOISE_MOTION_MULTIPLIER_ANCHOR_HIGH = 13.803;
export const DENOISE_MOTION_MULTIPLIER_AT_LOW = 1.0;
export const DENOISE_MOTION_MULTIPLIER_AT_HIGH = 1.08;
export const DENOISE_MOTION_MULTIPLIER_MIN = 1.0;
export const DENOISE_MOTION_MULTIPLIER_MAX = 1.05;

/** Hệ số nhân α theo chuyển động — xem DENOISE_MOTION_MULTIPLIER_*. Thuần. */
export function denoiseMotionMultiplier(motion: number): number {
  if (typeof motion !== "number" || !Number.isFinite(motion)) return 1;
  const lo = DENOISE_MOTION_MULTIPLIER_ANCHOR_LOW;
  const hi = DENOISE_MOTION_MULTIPLIER_ANCHOR_HIGH;
  const m =
    DENOISE_MOTION_MULTIPLIER_AT_LOW +
    ((motion - lo) / (hi - lo)) *
      (DENOISE_MOTION_MULTIPLIER_AT_HIGH - DENOISE_MOTION_MULTIPLIER_AT_LOW);
  return clampNum(m, DENOISE_MOTION_MULTIPLIER_MIN, DENOISE_MOTION_MULTIPLIER_MAX);
}

/**
 * Đợt 198 P2 — 3 dải ngang cho ước lượng chuyển động: CÙNG vị trí với
 * estimateEnhanceNoiseSigma trong preview.tsx (y ≈ 0,2/0,5/0,8 chiều cao,
 * mỗi dải 12 dòng) để preview chỉ đọc pixel một lần cho cả σ̂ lẫn chuyển động.
 */
export const MOTION_BAND_FRACTIONS: readonly number[] = [0.2, 0.5, 0.8];
export const MOTION_BAND_HEIGHT = 12;

/** Luma bt709 của 3 dải (nối tiếp, mỗi dải width×12) từ buffer RGBA w×h;
 * null khi khung quá nhỏ (rộng < 2 hoặc cao < 12). */
export function motionBandLumaFromRgba(
  data: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
): Float64Array | null {
  if (width < 2 || height < MOTION_BAND_HEIGHT || data.length < width * height * 4) return null;
  const bands = new Uint8ClampedArray(3 * width * MOTION_BAND_HEIGHT * 4);
  for (let b = 0; b < 3; b++) {
    const y0 = Math.min(height - MOTION_BAND_HEIGHT, Math.max(0, Math.floor(height * MOTION_BAND_FRACTIONS[b])));
    for (let y = 0; y < MOTION_BAND_HEIGHT; y++) {
      const src = ((y0 + y) * width) * 4;
      bands.set(data.subarray(src, src + width * 4), (b * MOTION_BAND_HEIGHT + y) * width * 4);
    }
  }
  return motionBandLumaFromBandData(bands, width);
}

/** Luma bt709 của 3 dải từ buffer RGBA đã cắt sẵn (3 dải nối tiếp, mỗi dải
 * width×12 — đúng dạng preview.tsx đọc bằng 3 getImageData). */
export function motionBandLumaFromBandData(
  bandData: Uint8ClampedArray | Uint8Array,
  width: number,
): Float64Array | null {
  if (width < 2 || bandData.length < 3 * width * MOTION_BAND_HEIGHT * 4) return null;
  const out = new Float64Array(3 * width * MOTION_BAND_HEIGHT);
  for (let i = 0; i < out.length; i++) {
    out[i] = 0.2126 * bandData[i * 4] + 0.7152 * bandData[i * 4 + 1] + 0.0722 * bandData[i * 4 + 2];
  }
  return out;
}

/** Bob-top trong một dải luma (dòng chẵn nhân đôi — dải bắt đầu ở y chẵn ở
 * mọi khổ video chẵn; khổ lẻ thì field nào cũng được, miễn hai khung dùng
 * chung một quy ước — xem motionEstimateFromBandLuma). */
function motionBobBandLuma(band: Float64Array, width: number): Float64Array {
  const out = new Float64Array(width * MOTION_BAND_HEIGHT);
  for (let y = 0; y < MOTION_BAND_HEIGHT; y++) {
    const sy = 2 * Math.floor(y / 2);
    for (let x = 0; x < width; x++) out[y * width + x] = band[sy * width + x];
  }
  return out;
}

/** Box-blur 3×3 (kẹp biên) trên luma w×h — khử nhiễu trước khi đo chuyển động. */
function motionBoxBlurLuma(lum: Float64Array, width: number, height: number): Float64Array {
  const out = new Float64Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let s = 0;
      for (let dy = -1; dy <= 1; dy++) {
        const yy = Math.min(height - 1, Math.max(0, y + dy));
        for (let dx = -1; dx <= 1; dx++) {
          const xx = Math.min(width - 1, Math.max(0, x + dx));
          s += lum[yy * width + xx];
        }
      }
      out[y * width + x] = s / 9;
    }
  }
  return out;
}

/**
 * Ước lượng chuyển động C5b_box giữa 2 khung liên tiếp (đợt 198 P2):
 * mean |Δ| luma giữa bob-top của khung này và bob-top của khung trước
 * (cùng clip, frameIdx kề nhau), sau box-blur 3×3, trung bình 3 dải.
 * Tách N10/N5b 1,92× trên fixture P4 (13,803 vs 7,194 — tốt nhất trong các
 * ước lượng 1 khung/2 khung đo được, probe-198-p2b §G; ước lượng thô không
 * blur chỉ 1,60×; bobTop−bobBottom 1 khung chỉ 1,32×). Null khi đầu vào
 * không hợp lệ (độ dài sai / rộng < 2). Thuần — test được không cần DOM.
 * Harness P4 dùng đúng hàm này + denoiseMotionMultiplier để kiểm N10
 * (xem LIMITS P2-198 §3.5).
 */
export function motionEstimateFromBandLuma(
  cur: Float64Array | null,
  prev: Float64Array | null,
  width: number,
): number | null {
  if (
    !cur ||
    !prev ||
    cur.length !== prev.length ||
    width < 2 ||
    cur.length !== 3 * width * MOTION_BAND_HEIGHT
  ) {
    return null;
  }
  let total = 0;
  for (let b = 0; b < 3; b++) {
    const off = b * width * MOTION_BAND_HEIGHT;
    const curBob = motionBobBandLuma(cur.subarray(off, off + width * MOTION_BAND_HEIGHT), width);
    const prevBob = motionBobBandLuma(prev.subarray(off, off + width * MOTION_BAND_HEIGHT), width);
    const curBlur = motionBoxBlurLuma(curBob, width, MOTION_BAND_HEIGHT);
    const prevBlur = motionBoxBlurLuma(prevBob, width, MOTION_BAND_HEIGHT);
    let sum = 0;
    for (let i = 0; i < curBlur.length; i++) sum += Math.abs(curBlur[i] - prevBlur[i]);
    total += sum / curBlur.length;
  }
  return total / 3;
}

/**
 * Smoothing stabilize đã chuẩn hóa (mặc định 10); null = không stabilize.
 * Smoothing tham gia CẢ zoom gợi ý (stabilizeZoomOf) VÀ cửa sổ làm mượt
 * quỹ đạo của stabilize thật (StabilizeTrajectory.correctionTime, W =
 * smoothing/fps — đợt 247 P1; shakiness/accuracy/stepsize/mincontrast
 * vẫn là option của pass vidstabdetect, preview không có pass đó).
 */
export function stabilizeSmoothingOf(enh: ClipEnhance | undefined): number | null {
  const s = enh?.stabilize;
  if (s === undefined) return null;
  return s.smoothing ?? STABILIZE_DEFAULTS.smoothing;
}

/**
 * Zoom crop gợi ý cho stabilize: 1 khi không stabilize, còn lại
 * 1.02 + smoothing/100 * 0.03 (smoothing 10 → 1.023, 100 → 1.05).
 * Smoothing clamp về [1,100] (khoảng render chấp nhận).
 */
export function stabilizeZoomOf(enh: ClipEnhance | undefined): number {
  const sm = stabilizeSmoothingOf(enh);
  if (sm === null) return 1;
  const clamped = clampNum(sm, 1, 100);
  return 1.02 + (clamped / 100) * 0.03;
}

/**
 * Clip có bật deinterlace không (đợt 75 C8 — true/false/object đều tính
 * là bật; render coi `false` là lỗi nên không xuất hiện ở trạng thái hợp lệ).
 */
export function deinterlaceOf(enh: ClipEnhance | undefined): boolean {
  return enh?.deinterlace !== undefined;
}

/**
 * Đợt 194 P2 — FIELD BOB cho `deinterlace: { mode: 1 }` (yadif mode=1
 * tăng gấp đôi fps). Render (server/render/src/enhance.js + render.js):
 * trim → yadif mode=1 → speed → fps=projFps. yadif mode=1 xuất 2 frame
 * / 1 frame nguồn (top rồi bottom), chỉ số yadif đếm từ điểm trim
 * (setpts=PTS-STARTPTS chạy TRƯỚC yadif). Frame output tại thời gian
 * nguồn đã tiêu `consumedSec` (kể từ điểm trim = rampSourceTimeAt −
 * clip.in) ứng với frame yadif số floor(consumedSec × 2 × inputFps);
 * field = chỉ số đó % 2 (0 = top, 1 = bottom). Hệ quả: projFps ==
 * 2×inputFps thì luân phiên mỗi frame output; projFps == inputFps thì
 * luôn 0 (khớp đo đợt 193: mode=1 qua fps=30 cho frame Y HỆT mode=0,
 * MAD 0,000); nguồn 60fps @proj 60 cũng luôn 0. fps không hợp lệ /
 * consumed âm → 0 (top — hành vi cũ khi chưa có fps nguồn). Thuần —
 * test được không cần DOM. Đo lại đợt 194 (probe-194-p2a, bob-nearest):
 * @60fps vs yadif mode=1, MAD top-only 2,888 → luân phiên 2,297
 * (le8 94% → 95%) — vẫn tier XẤP XỈ (cần MAD ≤2 & le8 ≥99% mới KHỚP).
 */
export function deintBobFieldForConsumedTime(
  consumedSec: number,
  inputFps: number,
): 0 | 1 {
  if (
    !Number.isFinite(consumedSec) ||
    !Number.isFinite(inputFps) ||
    inputFps <= 0 ||
    inputFps > 240 ||
    consumedSec < 0
  ) {
    return 0;
  }
  return Math.floor(consumedSec * 2 * inputFps) % 2 === 0 ? 0 : 1;
}

/**
 * Như trên nhưng tính từ frame OUTPUT (frameIdx, projFps) khi không có
 * thời gian nguồn chính xác (harness): field = floor(frameIdx × 2 ×
 * inputFps / projFps) % 2. Ví dụ: frameIdx k, projFps 60, inputFps 30
 * → k%2 (luân phiên); projFps 60, inputFps 60 → luôn 0. Thuần.
 */
export function deintBobFieldForOutputFrame(
  frameIdx: number,
  projFps: number,
  inputFps: number,
): 0 | 1 {
  if (
    !Number.isFinite(frameIdx) ||
    !Number.isFinite(projFps) ||
    !Number.isFinite(inputFps) ||
    projFps <= 0 ||
    inputFps <= 0 ||
    inputFps > 240 ||
    frameIdx < 0
  ) {
    return 0;
  }
  return Math.floor((frameIdx * 2 * inputFps) / projFps) % 2 === 0 ? 0 : 1;
}

/**
 * Đợt 196 P2 — TRỌNG SỐ BLEND DỌC SAU BOB (xem hằng trên): 0,75 khi mức
 * nhiễu ước lượng σ̂ ≥ 2,7 (footage nhiễu — blend dọc khử thêm nhiễu răng
 * cưa của bob), 0 khi sạch / không ước lượng được (giữ bob thuần).
 * Ngưỡng hiệu chuẩn trên khung đã mã hóa (xem hằng trên).
 * Thuần — test được không cần DOM.
 */
export function deintVerticalBlendWeight(noiseSigma: number | null | undefined): number {
  if (
    noiseSigma === undefined ||
    noiseSigma === null ||
    !Number.isFinite(noiseSigma) ||
    noiseSigma < ENHANCE_PREVIEW_DEINT_VERTICAL_BLEND_MIN_SIGMA
  ) {
    return 0;
  }
  return ENHANCE_PREVIEW_DEINT_VERTICAL_BLEND_W;
}

/** Kế hoạch áp enhance lên 1 frame preview (đã tính xong, preview.tsx chỉ việc vẽ theo). */
export interface EnhancePreviewPlan {
  /** Toggle UI "xem trước enhance" có bật không. */
  enabled: boolean;
  /** Clip có enhance nào đang bật không. */
  hasEnhance: boolean;
  /** Bán kính blur (px) của bản mờ trong phép blend denoise (3.0 khi
   * denoise có strength > 0, 0 = không mờ — đợt 62 R3: bán kính cố định,
   * alpha mới mang strength). */
  denoiseBlurPx: number;
  /** Alpha blend denoise (0..1 = denoiseBlendAlpha(strength), đợt 63 R3
   * piecewise qua 4 mốc khớp hqdn3d — KHÔNG còn bằng strength):
   * composite = (1-a)·gốc + a·blur(3.0px). 0 = không khử nhiễu.
   * Đợt 191 P2: a đã nhân denoiseWarmupFactor ở 3 frame đầu clip
   * (xem denoiseWarmupFactor); không truyền framesSinceClipStart thì
   * hệ số = 1 nên a giữ nguyên giá trị hiệu chuẩn đợt 63.
   * Đợt 193 P2: khi có noiseSigma, a nhân thêm denoiseAdaptiveK(s, σ̂)
   * và warm-up đánh giá tại alpha hiệu dụng (xem denoiseWarmupFactor);
   * không có σ̂ thì đúng hành vi cũ.
   * Đợt 198 P2: khi có motionEstimate, a nhân thêm denoiseMotionMultiplier
   * (xem denoiseMotionMultiplier); warm-up vẫn đánh giá tại a·k như cũ
   * (sai số ≤ 0,016 ở frame 1–2, 0 ở frame ≥ 3 — xem comment plan). */
  denoiseBlendAlpha: number;
  /** Hệ số warm-up thời gian đã áp vào denoiseBlendAlpha (đợt 191 P2):
   * 1 = không ramp (frame ≥3 hoặc không truyền framesSinceClipStart).
   * Đợt 193 P2: khi có noiseSigma, hệ số này đánh giá tại alpha hiệu
   * dụng a·k (xem denoiseWarmupFactor) — vẫn là tỉ lệ nhân vào alpha. */
  denoiseWarmupFactor: number;
  /** Mức nhiễu ước lượng σ̂ của frame vừa tính plan (đợt 193 P2):
   * null = không ước lượng được / không truyền vào (hành vi cũ, k=1). */
  noiseSigma: number | null;
  /** Ước lượng chuyển động C5b_box của frame vừa tính plan (đợt 198 P2):
   * null = không ước lượng được / không truyền vào (hệ số = 1, hành vi cũ). */
  motionEstimate: number | null;
  /** Hệ số nhân α theo chuyển động đã áp vào denoiseBlendAlpha (đợt 198 P2):
   * 1 = không đổi (không có ước lượng hoặc chuyển động thấp — xem
   * denoiseMotionMultiplier). */
  denoiseMotionMultiplier: number;
  /** Zoom crop gợi ý stabilize (1 = không zoom). */
  stabilizeZoom: number;
  /** true khi tap khử răng cưa được áp (đợt 75 C8 — deinterlace bật
   * và drawScaleY ≥ ENHANCE_PREVIEW_DEINT_MIN_SCALE_Y = 0.9; vẽ lệch dọc
   * +0.5px, không thêm lần vẽ). */
  deinterlaceTap: boolean;
  /** Field bob của frame vừa tính plan (đợt 194 P2 — 0 = top, 1 =
   * bottom; xem deintBobFieldForConsumedTime). 0 khi tap không áp hoặc
   * chưa có fps nguồn (giữ top field như cũ). */
  deintBobField: 0 | 1;
  /** Trọng số blend dọc [0,5;0,5] sau bob-nearest (đợt 196 P2 — 0,75
   * khi σ̂ ≥ 2,7, 0 khi sạch; xem deintVerticalBlendWeight). Chỉ có nghĩa
   * khi deinterlaceTap; 0 = bob thuần như cũ. preview.tsx vẽ thêm 1 lần
   * drawImage smoothing-ON lệch +0,5px với globalAlpha = giá trị này. */
  deintVerticalBlend: number;
  /** true khi stabilize bị chặn vì clip có speedKeyframes (đợt 62 R3 —
   * đồng bộ với render chặn hẳn + panel chặn preset ở UI). */
  stabilizeBlockedBySpeedRamp: boolean;
  /** true khi cần vẽ qua offscreen (blend alpha > 0 hoặc zoom != 1
   * — đợt 76 D4: tap đơn lẻ KHÔNG cần offscreen enhanceCanvas nữa,
   * preview.tsx đưa qua intermediate thu hẹp dọc dw×dh/2 (xem
   * deintIntermediateSource; đợt 77 E1 đã thử dw×dh/4 rồi quay về);
   * tap kèm alpha/zoom vẫn qua offscreen). */
  needsOffscreen: boolean;
  /** Tính năng enhance ĐÃ được xấp xỉ trong preview (denoise/stabilize,
   * và deinterlace khi tap được áp — đợt 75 C8). */
  applied: EnhanceFeature[];
  /** Tính năng enhance KHÔNG thể hiện trong preview (deinterlace khi
   * tap không áp — toggle tắt hoặc vẽ ở tỉ lệ nhỏ; toggle tắt thì tất cả). */
  notApproximated: EnhanceFeature[];
}

/**
 * Tính kế hoạch preview cho 1 clip.enhance + toggle UI.
 * - enabled=false → không áp gì (blur 0, alpha 0, zoom 1, tap false),
 *   mọi tính năng đang bật đều vào notApproximated (preview hiện khung gốc).
 * - enabled=true → denoise/stabilize vào applied; deinterlace vào
 *   applied CHỈ khi tap được áp (đợt 75 C8: deinterlace bật và
 *   drawScaleY ≥ ENHANCE_PREVIEW_DEINT_MIN_SCALE_Y = 0.9 — dưới ngưỡng
 *   này downscale đã giấu răng cưa nên không áp; mặc định drawScaleY=0
 *   để lời gọi cũ (không truyền tỉ lệ) giữ hành vi cũ: deinterlace ở
 *   notApproximated).
 * - hasSpeedKeyframes=true (đợt 62 R3) → stabilize bị chặn: zoom 1,
 *   stabilize vào notApproximated, cờ stabilizeBlockedBySpeedRamp = true
 *   (đồng bộ với render chặn hẳn + panel chặn preset ở UI — clip có cả
 *   hai chỉ còn qua đường tạo cũ/MCP/CLI/file project; denoise vẫn áp
 *   bình thường).
 * - framesSinceClipStart (đợt 191 P2, optional): frame OUTPUT thứ mấy
 *   kể từ đầu clip (0 = frame đầu; đếm bằng fps project vì hqdn3d
 *   render chạy sau filter fps). Alpha denoise nhân với
 *   denoiseWarmupFactor(frame, strength) để khớp quá trình hội tụ thời
 *   gian của hqdn3d (frame 0 chỉ ~1/3). undefined/âm/NaN → hệ số 1,
 *   giữ nguyên hành vi hiệu chuẩn đợt 63 (harness + lời gọi cũ).
 * - noiseSigma (đợt 193 P2, optional): mức nhiễu ước lượng σ̂ của frame
 *   nguồn (xem noiseSigmaFromMeanAbsDiff). Khi có: alpha nhân thêm
 *   denoiseAdaptiveK(strength, σ̂) và warm-up đánh giá tại alpha hiệu
 *   dụng — khớp hqdn3d trên footage nhiễu hơn (flat20/40). Không có /
 *   không phải số hữu hạn → k=1, đúng hành vi cũ. Đợt 206 P2: σ̂ đưa
 *   vào k/warmup là σ̂ sau quy tắc răng cưa (denoiseSigmaForAdaptiveKCombing
 *   với noiseSigmaHV — σ̂ gộp bị răng cưa đội cao thì dùng σ̂_H); noiseSigma
 *   trả về trong plan vẫn là σ̂ thô (gộp, sau hold).
 * - noiseSigmaHV (đợt 206 P2, optional): { h, vMinusH } — σ̂_H trung bình
 *   3 dải + (σ̂_V − σ̂_H) của frame nguồn, để quy tắc răng cưa quyết σ̂
 *   đưa vào k (xem denoiseSigmaForAdaptiveKCombing). Thiếu → giữ σ̂ gộp
 *   (hành vi cũ, tương thích harness + lời gọi cũ).
 * - inputFps + consumedSec (đợt 194 P2, optional): fps nguồn của clip
 *   (MediaItem.fps) + thời gian nguồn đã tiêu kể từ điểm trim
 *   (rampSourceTimeAt − clip.in, giây). Khi tap áp và cả hai hợp lệ:
 *   deintBobField = deintBobFieldForConsumedTime(consumedSec, inputFps)
 *   (luân phiên top/bottom cho mode 1); thiếu một trong hai → 0 (top,
 *   hành vi cũ — clip chưa probe fps, sample media, hoặc lời gọi cũ).
 * - motionEstimate (đợt 198 P2, optional): ước lượng chuyển động C5b_box
 *   của frame nguồn (xem motionEstimateFromBandLuma). Khi có: alpha nhân
 *   thêm denoiseMotionMultiplier(motion) (N10/N5b — xem
 *   denoiseMotionMultiplier); không có / không phải số hữu hạn → hệ số 1,
 *   đúng hành vi cũ. Warm-up vẫn đánh giá tại a·k (không nhân motion —
 *   sai số ≤ 0,016 ở frame 1–2, 0 ở frame ≥ 3, vì warmup=1 từ frame 3).
 * Thứ tự applied/notApproximated theo enhanceActiveFeatures
 * (deinterlace → stabilize → denoise).
 */
export function enhancePreviewPlan(
  enh: ClipEnhance | undefined,
  enabled: boolean,
  hasSpeedKeyframes = false,
  drawScaleY = 0,
  framesSinceClipStart?: number,
  noiseSigma?: number,
  inputFps?: number,
  consumedSec?: number,
  motionEstimate?: number,
  noiseSigmaHV?: { h: number | null; vMinusH: number | null },
): EnhancePreviewPlan {
  const active = enhanceActiveFeatures(enh);
  if (!enabled) {
    return {
      enabled: false,
      hasEnhance: active.length > 0,
      denoiseBlurPx: 0,
      denoiseBlendAlpha: 0,
      denoiseWarmupFactor: 1,
      noiseSigma: null,
      motionEstimate: null,
      denoiseMotionMultiplier: 1,
      stabilizeZoom: 1,
      deinterlaceTap: false,
      deintBobField: 0,
      deintVerticalBlend: 0,
      stabilizeBlockedBySpeedRamp: false,
      needsOffscreen: false,
      applied: [],
      notApproximated: active,
    };
  }
  const strength = denoiseStrengthOf(enh) ?? 0;
  const blur = denoiseBlurPx(strength);
  const sigma =
    noiseSigma === undefined || !Number.isFinite(noiseSigma) ? null : noiseSigma;
  // Đợt 206 P2 — σ̂ đưa vào k/warmup qua quy tắc răng cưa (xem
  // denoiseSigmaForAdaptiveKCombing): σ̂ gộp trên khung interlace bị răng
  // cưa đội cao hơn nhiễu thật; đủ điều kiện thì dùng σ̂_H. noiseSigma trả
  // về trong plan vẫn là σ̂ thô (debug hook + harness).
  const sigmaForK =
    sigma === null
      ? null
      : denoiseSigmaForAdaptiveKCombing(
          sigma,
          noiseSigmaHV?.h ?? null,
          noiseSigmaHV?.vMinusH ?? null,
          framesSinceClipStart,
        );
  const adaptK = sigmaForK === null ? 1 : denoiseAdaptiveK(strength, sigmaForK);
  const warmup = denoiseWarmupFactor(framesSinceClipStart ?? NaN, strength, sigmaForK ?? undefined);
  const motion =
    motionEstimate === undefined || !Number.isFinite(motionEstimate) ? null : motionEstimate;
  const motionK = motion === null ? 1 : denoiseMotionMultiplier(motion);
  const alpha = denoiseBlendAlpha(strength) * adaptK * warmup * motionK;
  const stabBlocked = hasSpeedKeyframes && stabilizeSmoothingOf(enh) !== null;
  const zoom = stabBlocked ? 1 : stabilizeZoomOf(enh);
  const deintTap =
    deinterlaceOf(enh) && clampNum(drawScaleY, 0, Number.POSITIVE_INFINITY) >= ENHANCE_PREVIEW_DEINT_MIN_SCALE_Y;
  const applied: EnhanceFeature[] = [];
  const notApproximated: EnhanceFeature[] = [];
  for (const f of active) {
    if (f === "deinterlace" && !deintTap) notApproximated.push(f);
    else if (f === "stabilize" && stabBlocked) notApproximated.push(f);
    else applied.push(f);
  }
  // Đợt 76 D4: tap đơn lẻ qua intermediate thu hẹp dọc ở preview.tsx
  // (deintIntermediateSource: downscale dọc ENHANCE_PREVIEW_DEINT_
  // INTERMEDIATE_DIVISOR lần rồi vẽ lên khổ đích — 2× từ D4, 4× từ
  // đợt 77 E1) nên không cần offscreen enhanceCanvas; chỉ blend alpha
  // hoặc zoom mới cần offscreen (tap đi kèm đã nằm trong lần vẽ gốc
  // của enhanceCanvas). needsOffscreen=false + deinterlaceTap=true là
  // tín hiệu cho preview.tsx biết phải qua intermediate (xem drawVideoClip).
  const needsOffscreen = alpha > 0 || zoom !== 1;
  // Đợt 194 P2 — field bob cho mode 1 (chỉ có nghĩa khi tap áp; thiếu
  // fps nguồn / thời gian nguồn thì 0 = top, hành vi cũ).
  const deintBobField: 0 | 1 = deintTap
    ? deintBobFieldForConsumedTime(consumedSec ?? NaN, inputFps ?? NaN)
    : 0;
  // Đợt 196 P2 — blend dọc sau bob (chỉ khi tap áp; σ̂ ≥ 2,7 → 0,75,
  // còn lại 0 = bob thuần như cũ — xem deintVerticalBlendWeight).
  const deintVerticalBlend = deintTap ? deintVerticalBlendWeight(sigma) : 0;
  return {
    enabled: true,
    hasEnhance: active.length > 0,
    denoiseBlurPx: blur,
    denoiseBlendAlpha: alpha,
    denoiseWarmupFactor: warmup,
    noiseSigma: sigma,
    motionEstimate: motion,
    denoiseMotionMultiplier: motionK,
    stabilizeZoom: zoom,
    deinterlaceTap: deintTap,
    deintBobField,
    deintVerticalBlend,
    stabilizeBlockedBySpeedRamp: stabBlocked,
    needsOffscreen,
    applied,
    notApproximated,
  };
}

/**
 * Trạng thái enhance của frame vừa vẽ — preview.tsx ghi lên
 * `window.__vcutPreviewEnhance` (hook đo cho harness/click-test, cùng mẫu
 * `window.__vcutHoldStats`). Chỉ phục vụ đo, không phải state React.
 */
export interface EnhancePreviewDebug {
  clipId: string;
  hasEnhance: boolean;
  enabled: boolean;
  denoiseBlurPx: number;
  /** Alpha blend denoise (0..1) của frame vừa vẽ (đợt 62 R3). */
  denoiseBlendAlpha: number;
  /** Hệ số warm-up thời gian đã áp vào alpha ở frame vừa vẽ (đợt 191 P2):
   * 1 = không ramp (frame ≥3 hoặc không truyền framesSinceClipStart).
   * Đợt 193 P2: khi có noiseSigma, hệ số này đánh giá tại alpha hiệu
   * dụng a·k (xem denoiseWarmupFactor). */
  denoiseWarmupFactor: number;
  /** Mức nhiễu ước lượng σ̂ của frame vừa vẽ (đợt 193 P2); null = không
   * ước lượng được / không truyền vào (hành vi cũ, k=1). */
  noiseSigma: number | null;
  /** Ước lượng chuyển động C5b_box của frame vừa vẽ (đợt 198 P2); null =
   * không ước lượng được / không truyền vào (hệ số = 1, hành vi cũ). */
  motionEstimate: number | null;
  /** Hệ số nhân α theo chuyển động đã áp ở frame vừa vẽ (đợt 198 P2):
   * 1 = không đổi. */
  denoiseMotionMultiplier: number;
  stabilizeZoom: number;
  /** Dịch khung stabilize thật đã áp ở frame vừa vẽ, px letterbox
   * (đợt 245 P1 — correction = smoothed − raw theo StabilizeTrajectory;
   * 0/0 = chưa có lịch sử / không dịch được). */
  stabilizeShiftX: number;
  stabilizeShiftY: number;
  /** Zoom thật đã áp (max(zoom gợi ý, zoom che viền theo shift) —
   * đợt 245 P1; bằng stabilizeZoom khi chưa có shift). */
  stabilizeZoomApplied: number;
  /** true khi zoom che viền chạm trần 1.15 (viền có thể lộ — đợt 245 P1). */
  stabilizeZoomClamped: boolean;
  /** Vector dịch thô frame này so với frame trước, px khổ ước lượng
   * 160×90 (đợt 245 P1); null = chưa ước lượng được (frame đầu/seek). */
  stabilizeRawDx: number | null;
  stabilizeRawDy: number | null;
  /** Độ tin cậy ước lượng dịch (0..1 — đợt 245 P1); null = chưa ước lượng. */
  stabilizeConfidence: number | null;
  /** Số frame đã theo dõi trong quỹ đạo stabilize (đợt 245 P1). */
  stabilizeFramesTracked: number;
  /** Cửa sổ làm mượt theo thời gian đã dùng ở frame vừa vẽ, giây
   * (đợt 247 P1 — W = smoothing/fps); null = chưa có lịch sử / không stabilize. */
  stabilizeWindowSeconds: number | null;
  /** Max |correction| tới nay, px khổ ước lượng (đợt 247 P1 fix-zoom). */
  stabilizeMaxCorrX: number;
  stabilizeMaxCorrY: number;
  /** FrameIdx THẬT ĐANG HIỂN THỊ (đợt 249 P1 — delay preview ~7 frame:
   * khi delay bật, khung hiển thị trễ ~7 frame so với playhead; null =
   * không stabilize / chưa vẽ. Harness so MAE phải lấy render frame tại
   * frameIdx này, KHÔNG phải raw.ct của video element). */
  stabilizeDisplayedFrameIdx: number | null;
  /** Độ trễ thật giữa playhead và khung hiển thị, ms (đợt 249 P1); null =
   * không delay (khung hiển thị = khung hiện tại). */
  stabilizeDelayMs: number | null;
  /** Shift thật ĐÃ ÁP lên khung hiển thị (đợt 249 P1 — khi delay bật thì
   * khác stabilizeShiftX/Y của correction khung hiện tại: shift áp =
   * smoothed(tới nay) − raw(khung hiển thị)). */
  stabilizeAppliedShiftX: number;
  stabilizeAppliedShiftY: number;
  /** Số lượt phát của quỹ đạo stabilize (đợt 249 P1 — tăng mỗi lần seed
   * lại: seek/phát lại từ 0; harness dùng để tách log quỹ đạo theo lượt). */
  stabilizeTrajectoryPlayId: number;
  /** true khi tap khử răng cưa được áp ở frame vừa vẽ (đợt 75 C8). */
  deinterlaceTap: boolean;
  /** Field bob của frame vừa vẽ (đợt 194 P2 — 0 = top, 1 = bottom;
   * xem deintBobFieldForConsumedTime). 0 khi tap không áp / chưa có
   * fps nguồn. */
  deintBobField: 0 | 1;
  /** Trọng số blend dọc sau bob của frame vừa vẽ (đợt 196 P2 — 0,75
   * khi σ̂ ≥ 2,7, 0 khi sạch; xem deintVerticalBlendWeight). */
  deintVerticalBlend: number;
  /** true khi stabilize bị chặn vì clip có speedKeyframes (đợt 62 R3). */
  stabilizeBlockedBySpeedRamp: boolean;
  applied: EnhanceFeature[];
  notApproximated: EnhanceFeature[];
  /** true khi frame vừa vẽ đã qua offscreen enhance (blur/zoom/tap đã áp). */
  offscreenApplied: boolean;
  /** true khi frame vừa vẽ dùng GỘP draw chính (đợt 251 P1 — vẽ trực tiếp
   * khung trễ/hiện tại lên ctx chính, KHÔNG qua enhanceCanvas;
   * offscreenApplied=false + foldedEnhance=true là dấu hiệu phân biệt). */
  foldedEnhance: boolean;
}

/** Dựng object hook đo từ plan + clipId + kết quả vẽ offscreen thật. */
export function enhancePreviewDebug(
  clipId: string,
  plan: EnhancePreviewPlan,
  offscreenApplied: boolean,
  stabilize?: {
    shiftX: number;
    shiftY: number;
    zoomApplied: number;
    zoomClamped: boolean;
    rawDx: number | null;
    rawDy: number | null;
    confidence: number | null;
    framesTracked: number;
    windowSeconds: number | null;
    maxCorrX: number;
    maxCorrY: number;
    displayedFrameIdx?: number | null;
    delayMs?: number | null;
    appliedShiftX?: number;
    appliedShiftY?: number;
    trajectoryPlayId?: number;
  },
): EnhancePreviewDebug {
  return {
    clipId,
    hasEnhance: plan.hasEnhance,
    enabled: plan.enabled,
    denoiseBlurPx: plan.denoiseBlurPx,
    denoiseBlendAlpha: plan.denoiseBlendAlpha,
    denoiseWarmupFactor: plan.denoiseWarmupFactor,
    noiseSigma: plan.noiseSigma,
    motionEstimate: plan.motionEstimate,
    denoiseMotionMultiplier: plan.denoiseMotionMultiplier,
    stabilizeZoom: plan.stabilizeZoom,
    stabilizeShiftX: stabilize?.shiftX ?? 0,
    stabilizeShiftY: stabilize?.shiftY ?? 0,
    stabilizeZoomApplied: stabilize?.zoomApplied ?? plan.stabilizeZoom,
    stabilizeZoomClamped: stabilize?.zoomClamped ?? false,
    stabilizeRawDx: stabilize?.rawDx ?? null,
    stabilizeRawDy: stabilize?.rawDy ?? null,
    stabilizeConfidence: stabilize?.confidence ?? null,
    stabilizeFramesTracked: stabilize?.framesTracked ?? 0,
    stabilizeWindowSeconds: stabilize?.windowSeconds ?? null,
    stabilizeMaxCorrX: stabilize?.maxCorrX ?? 0,
    stabilizeMaxCorrY: stabilize?.maxCorrY ?? 0,
    stabilizeDisplayedFrameIdx: stabilize?.displayedFrameIdx ?? null,
    stabilizeDelayMs: stabilize?.delayMs ?? null,
    stabilizeAppliedShiftX: stabilize?.appliedShiftX ?? stabilize?.shiftX ?? 0,
    stabilizeAppliedShiftY: stabilize?.appliedShiftY ?? stabilize?.shiftY ?? 0,
    stabilizeTrajectoryPlayId: stabilize?.trajectoryPlayId ?? 0,
    deinterlaceTap: plan.deinterlaceTap,
    deintBobField: plan.deintBobField,
    deintVerticalBlend: plan.deintVerticalBlend,
    stabilizeBlockedBySpeedRamp: plan.stabilizeBlockedBySpeedRamp,
    applied: [...plan.applied],
    notApproximated: [...plan.notApproximated],
    offscreenApplied,
    // Đợt 251 P1 — enhancePreviewDebug() không biết đường gộp (quyết ở
    // drawVideoClip sau khi gọi hàm này); preview.tsx ghi đè field này
    // trực tiếp lên enhancePreviewDebugState sau Object.assign.
    foldedEnhance: false,
  };
}
