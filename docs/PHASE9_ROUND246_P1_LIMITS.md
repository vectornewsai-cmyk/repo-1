# PHASE9_ROUND246_P1_LIMITS.md — Đợt 246, luồng P1 (sản phẩm — Editing Core: stabilize preview↔render parity phase 2)

**Đợt 246 mở 23:35:51Z 06/12/2026 (06:35:51 +07 07/12), hạn cứng 02:35:51Z. P1-246.**
**Repo `~/workspace/repo-1`. Không push GitHub. Không release/tag. Không code giả/mock.**

## §0. Kết luận trước (đọc 30 giây)

**Zoom floor 1.023 ĐÃ BỎ và đã chứng minh bằng số: đối chứng tĩnh
MAE 16,48 → 2,29 (−14,19)** — đúng bằng đường cong MAE-theo-zoom đo
offline (zoom 1.023 thuần cho MAE 16,48, khớp đúng số parity đợt 245
tới 2 chữ số thập phân). **Estimator nhẹ hơn: nhanh hơn 2,94× trong
test thuần, FPS preview stab10 0,30× → 1,00× so với enhance tắt
(bal 0,30× → 0,78×)** — stabilize giờ chạy ngang tốc độ preview
không enhance. **Denoise/deinterlace tái kiểm KHỚP TỪNG SỐ với đợt
244/245** (d05 5,2311; deint0 2,4000; comb 5,9243; n1080 d05 4,7582).
Click-test 8/8 (B2 mới: bật stabilize trên khung pause không đổi pixel
nữa — mean 0). **NHƯNG trung thực: MAE trên footage RUNG lại TỆ HƠN
(stab10 15,00 → 22,43; bal 18,97 → 20,69; 1080p bal 13,81 → 22,74).**
Nguyên nhân: bỏ zoom floor gỡ được lệch tỉ lệ, nhưng lộ ra lệch do
**correction chuyển động chưa khớp vidstab** — quỹ đạo nhân quả, đói
mẫu (1–9 mẫu trên 2,3s do tick thưa; cửa sổ làm mượt W=10 mẫu trải
~2,3s trong khi vidstab làm mượt ~0,33s) nên shift sai hướng/độ lớn
so với transform 2-pass của render. Nợ đợt sau: cửa sổ làm mượt theo
THỜI GIAN thay vì theo số mẫu (xem §7).

## §1. Chẩn đoán zoom gợi ý — đo MAE theo từng mức zoom (nhiệm vụ 1)

**Đường cong offline** (`hidden_files/round246-p1/zoom-curve-246.py`,
PIL+numpy; khung render `none` @2,0s BT.709 làm chuẩn, zoom trung tâm
crop+resize BILINEAR, MAE step-2 như compare-245):

| zoom | static720 MAE | static MAE-nội | shaky720 MAE | shaky MAE-nội |
|---|---|---|---|---|
| 1,0 | 0,00 | 0,00 | 0,00 | 0,00 |
| 1,01 | 12,51 | 11,75 | 12,97 | 11,69 |
| 1,0203 | 15,92 | 15,55 | 17,20 | 15,05 |
| **1,023** | **16,48** | **16,19** | **18,22** | **15,73** |
| 1,026 | 16,84 | 16,57 | 19,15 | 16,54 |
| 1,03 | 17,38 | 17,15 | 19,93 | 16,74 |
| 1,05 | 19,52 | 19,49 | 24,08 | 19,04 |

Đọc số:
- **Ngay zoom 1,01 đã cho MAE 12,5** — đường cong rất dốc: trên
  texture tần số cao, lệch tỉ lệ 1% đã dịch pixel mép ~6px. Zoom gợi
  ý 1,023 (2,3%) là lệch chủ đạo, không phải chuyển động — đúng như
  dự đoán đợt 245.
- **MAE-nội ≈ MAE toàn khung** → lệch toàn cục (tỉ lệ), không phải
  viền đen.
- **Mô phỏng zoom 1,023 thuần trên khung tĩnh cho MAE 16,48 — khớp
  ĐÚNG số parity static720/stab10 đợt 245 (16,48) tới 2 chữ số thập
  phân.** Toàn bộ lỗi parity trên đối chứng tĩnh là do zoom floor.
- Sanity: render static-stab10 vs static-none @2,0s MAE 0,71 (đợt 245
  báo offline 0,52 — cùng bậc; chênh do chi tiết trích khung).

**Sửa (preview.tsx:5080 + `stabilizeAppliedZoom` mới trong
`stabilizePreview.ts`):** khi có correction thật (`stabCorr` non-null)
zoom áp = `stabCorr.zoom` (zoom che viền theo đúng shift, ≥ 1), KHÔNG
còn `max(zoom gợi ý, zoom correction)`. Estimator thất bại (null) →
giữ zoom gợi ý cũ (fallback zoom-only, không crash). Frame đầu/seek
(seed, shift 0) → zoom 1 (không zoom giả). Hook `stabilizeZoom`
(plan) vẫn 1,023 — chỉ `stabilizeZoomApplied` đổi. Bằng chứng headed:
stab10 zoomA=1,01875 (đúng `1+24/1280` theo shift −24px, không phải
1,023); shaky1080/bal zoomA=1,021875 (đúng `1+42/1920`) < 1,023 —
floor đã gỡ thật; bal/static seed zoomA=1,000.

## §2. Estimator nhẹ hơn (nhiệm vụ 2) — 2 tầng THẤT BẠI, cắt sớm SAD thắng

**Thử 1 — tìm kiếm 2 tầng (lưới thô bước 2 + tinh chỉnh ±1): RỚT test
ngay.** Trên texture lưới tuần hoàn (chu kỳ 7px ở khổ ước lượng, như
fixture rung), dịch đúng 1 chu kỳ (7,7): bản 2 tầng trả (0,0) trong
khi full-search trả đúng (7,7). Nguyên nhân: cực tiểu SAD hẹp (rộng
~±1px) cách nhau đúng chu kỳ lưới; lưới thô bước 2 bỏ lỡ lưu vực
đúng, tinh chỉnh ±1 quanh điểm thô sai không cứu được. **Đã bỏ 2 tầng
hoàn toàn** (không giữ lại chút nào — test 246 khóa bằng bản tham
chiếu full-search; xem §4).

**Thử 2 — quét đầy + cắt sớm SAD + hạt giống (0,0) trước (SHIP):**
- `blockSad` cắt sớm theo hàng: SAD là tổng số hạng không âm nên
  tổng riêng phần ≥ bestSad thì tổng đầy đủ cũng ≥ bestSad — ứng viên
  đó không thể thắng (luật thay thế nghiêm ngặt `sad < bestSad`, hòa
  không thay). **Kết quả argmin Y HỆT quét đầy không cắt sớm** —
  test khóa khớp chính xác 40/40 (0px lệch) trên texture ngẫu nhiên +
  lưới tuần hoàn.
- Hạt giống (0,0) xét TRƯỚC vòng quét (không thêm ứng viên — (0,0)
  được bỏ qua trong vòng quét): chuyển động giữa 2 frame ĐÃ VẼ thường
  nhỏ nên SAD(0,0) đã thấp, đặt bestSad sớm để cắt sớm hiệu quả hơn.
- Giữ bán kính ±12px (KHÔNG thu về ±6): vòng preview nhảy ~19–24
  frame/tick nên delta giữa 2 frame ĐÃ VẼ tới ~5px ở khổ ước lượng;
  thu bán kính sẽ bão hòa ước lượng ở biên. Giữ khổ 160×90 (không
  downsample thêm — 1px ở khổ 80×45 = 16px @720p, mất độ chính xác).
- Cache giữa frame: `stabilizeCache` (clip, frameIdx) đã có từ đợt
  245 (vẽ lại cùng frame không ước lượng lại); không thêm cache khác —
  ước lượng cách frame sẽ làm đói mẫu thêm (quỹ đạo đã đói, xem §3).

**Đo tốc độ (test thuần, node, 30 cặp frame): tối ưu 79,4ms vs
full-search 233,7ms → 2,94×.** Đo FPS headed ở §5 (stab10 0,30× →
1,00× so với enhance tắt).

## §3. Số parity (BT.709 — render đợt 245 tái dùng, không render lại)

Probe headed 246 (vite dev + Chromium headed 2560×1440, phát thật từ
0 rồi pause + snapshot; compare trích render đúng `raw.ct` từng
snapshot; sàn = variant `none` cùng fixture):

| variant (slot) | render @ | MAE | RMSE | max | px>8% | px>16% | MAE nội* | 245 | Δ |
|---|---|---|---|---|---|---|---|---|---|
| shaky720/none (sàn) | 2,3s | 2,78 | 4,57 | 53 | 14,24 | 2,37 | 2,94 | 2,43 | +0,35 |
| shaky720/stab10 | 2,3s | **22,43** | 41,31 | 245 | 44,79 | 38,47 | 20,61 | 15,00 | **+7,43** |
| shaky720/bal | 2,067s | **20,69** | 38,29 | 254 | 51,12 | 36,20 | 16,38 | 18,97 | **+1,72** |
| static720/stab10 | 1,4s | **2,29** | 3,43 | 59 | 8,24 | 0,68 | 2,33 | 16,48 | **−14,19** |
| noisy720/d05 (tái kiểm) | 2,0s | 5,23 | 8,65 | 116 | 39,15 | 11,47 | 5,79 | 5,23 | = 244 |
| interlaced720/deint0 (tái kiểm) | 2,0s | 2,40 | 11,62 | 255 | 6,28 | 3,91 | 2,78 | 2,40 | = 244 |
| comb720/deint-d05 (tái kiểm) | 2,0s | 5,92 | 12,50 | 228 | 39,91 | 12,42 | 6,46 | 5,92 | = 244 |
| shaky1080/bal | 2,667s | **22,74** | 40,93 | 254 | 50,16 | 39,23 | 20,34 | 13,81 | **+8,93** |
| noisy1080/d05 (tái kiểm) | 2,0s | 4,76 | 7,78 | 102 | 36,55 | 8,75 | 5,25 | 4,76 | = 244 |

\* MAE nội = MAE vùng giữa (bỏ 10% viền mỗi phía).

Đọc số (trung thực, không tô hồng):
- **Tĩnh: fix đúng hoàn toàn.** static720/stab10 16,48 → 2,29,
  về gần sàn (sàn shaky-none 2,78; render stab10 ≈ giữ nguyên khung
  tĩnh, MAE 0,71 offline). Zoom floor đã gỡ sạch.
- **Rung: fix lộ ra lỗi correction.** stab10 (shift thật (−24; 4,4),
  tracked=9, zoomA=1,019) MAE 22,43 — tệ hơn cả zoom-only đợt 245
  (15,00). MAE nội ≈ MAE toàn khung (20,61 vs 22,43) → lệch toàn cục
  do **shift sai**, không phải viền. Cơ chế: quỹ đạo nhân quả trên
  mẫu thưa — 9 mẫu ĐÃ VẼ trải 0→2,3s (tick ~0,25s) nên "trung bình
  W=10 mẫu" thực chất là trung bình trên cửa sổ THỜI GIAN ~2,3s,
  trong khi vidstab smoothing=10 làm mượt có tâm trên ~10 frame liên
  tiếp (~0,33s). Trên random-walk, trung bình dài hạn trễ pha so với
  vị trí đã làm mượt của vidstab → correction sai hướng/độ lớn, tệ
  hơn không dịch. Dự đoán đợt 245 "(a) bỏ zoom floor sẽ gỡ ~14 MAE"
  chỉ đúng cho đối chứng tĩnh — trên footage rung, shift sai (~20 MAE)
  thay chỗ zoom sai (~14 MAE).
- **bal/static/1080: quỹ đạo đói mẫu nặng hơn đợt 245.** bal
  tracked=1 (seed, shift 0, zoom 1 — preview hiện khung rung THÔ,
  MAE 20,69 ≈ độ rung thật); static tracked=1 (rawCt=1,4 ≠ playhead
  2,267 — element kẹt, nợ cũ đợt 245 §8); shaky1080/bal tracked=2
  (shift (−42; 18) trên 2 mẫu — nhiễu). Nguyên nhân đói mẫu: tick
  thưa + quy tắc reset khi nhảy > 60 frame (~2s) — bal/static chỉ vẽ
  ~2 frame trong lúc phát (lần vẽ thứ 2 cách lần đầu > 60 frame nên
  reset + seed lại, xem §7). Denoise trong bal làm mỗi lần vẽ nặng hơn
  → càng ít lần vẽ.
- **Denoise/deinterlace tái kiểm KHỚP TỪNG SỐ với đợt 244/245**
  (d05 5,2311; deint0 2,4000; comb 5,9243; n1080 d05 4,7582 — khớp tới
  4 chữ số thập phân). Thay đổi stabilize không phá hai đường kia.
- So sánh bal-vs-stab10 không cùng thời điểm (2,067s vs 2,3s) — đọc
  theo Δ vs sàn cùng fixture, không so trực tiếp (nợ cũ đợt 245 §8).

## §4. Test thuần + hồi quy + click-test

- **Test mới `stabilizePreview246P1.test.ts`: 10/10 PASS** (esbuild
  bundle + node): khôi phục dịch 6 hướng trong ±1px trên bản tối ưu;
  **tương đương full-search: khớp chính xác 40/40 (0px lệch)** —
  texture ngẫu nhiên (20) + lưới tuần hoàn (20), dịch ngẫu nhiên
  trong ±12px, đồng thời khôi phục đúng dịch thật trong ±1px;
  **tối ưu 79,4ms vs full-search 233,7ms (2,94×)** trên 30 cặp frame;
  `stabilizeAppliedZoom`: có correction → zoom correction (1,004 /
  1 / 1,05), null → giữ zoom gợi ý (1,023 / 1,026); không dịch →
  (0,0); khung phẳng → (0,0) + confidence 0. **Bản nháp 2 tầng RỚT
  test này** (lưới (7,7) → (0,0) vs (7,7)) — đã bỏ, xem §2.
- **Hồi quy `stabilizePreview245P1.test.ts`: 15/15 PASS** (quỹ đạo,
  zoom che viền, luma BT.709 — không đổi hành vi).
- **`tsc --noEmit` (apps/web): 0 lỗi.**
- **`vite build`: PASS** (24,27s, `dist/assets/index-C5Xb7cL3.js`
  1.794.641 byte, cảnh báo chunk >500kB có từ trước). Chạy trong cửa
  CLEAR 00:38:24–00:38:49Z (khác đợt 245 — lần này build được).
- **Click-test `clicktest-enhance-preview246-pipe.mjs`: 8/8 PASS**
  (headed, B0–B6 + H9): B1 denoise pixel A→B mean 1,1567 (45,17%
  đổi); **B2 mới: hook zoom(plan)=1,023, zoomApplied=1, pixel B→C
  mean 0 (0% đổi)** — bật stabilize trên khung pause không zoom giả
  nữa; B3 tắt → pixel A→D mean 0 (về đúng khung gốc); B4 bật lại
  (zoomApplied=1, tracked=1); B5 deinterlace pixel E→F mean 0
  (tap=false, cổng ≥0,9 chưa mở); B6 preset balanced pixel F→G mean
  0; H9 0 lỗi trang. (Cosmetic: dòng kết luận của script còn ghi
  "P1-244" do quên đổi nhãn — kết quả 8/8 là của bản 246, không chạy
  lại vì nhãn.)
- **Probe headed chính: 10/11 pass** (chỉ case FPS FAIL — đo lại ở
  §5, 2/2 pass). H9 0 lỗi trang trong cả 3 phiên headed (probe chính,
  paints đo lại, click-test).

## §5. FPS preview khi phát — đo lại (nhiệm vụ 2)

**Probe chính FAIL case FPS:** paints stab10/bal trả "không playing"
— `togglePlay` là toggle nên trạng thái lật ngược khi lần toggle
trước không có hiệu lực như tưởng (sau snapshot bal, video đã pause
sẵn). Chỉ đo được off: 2,24 paints/s (11 paints/4,92s, playhead 0,1
— element kẹt, số này nhiễu).

**Đo lại bằng `probe-246-p1-paints.mjs`** (phiên headed mới, cùng
phương pháp `__vcutPreviewPaints`, cửa sổ 4s, `ENSURE_PLAY/PAUSE`
poll trạng thái thật mỗi 500ms + toggle lại tối đa 6 lần):

| cấu hình | paints | paints/s | playhead-fps | playhead cuối |
|---|---|---|---|---|
| enhance tắt | 9 | **2,25** | 2,25 | 1,10 |
| stabilize smoothing 10 | 9 | **2,25** | 2,25 | 1,47 |
| bal (stab10 + d05) | 7 | **1,75** | 1,75 | 0,73 |

- **Stabilize giờ chạy NGANG enhance tắt: tỉ lệ stab/off 1,00×
  (đợt 245: 0,30×); bal/off 0,78× (đợt 245: 0,30×).** Tuyệt đối:
  stab10 0,89 → 2,25 paints/s (2,5×); bal 0,88 → 1,75 (2,0×).
  Estimator không còn là nút thắt — chi phí còn lại là vẽ cơ bản
  (drawImage + getImageData + luma + canvas).
- n=1/cấu hình, cửa sổ 4s (như đợt 245) — số tuyệt đối chỉ mang tính
  tham chiếu trên VM này; tỉ lệ cùng phiên mới là tín hiệu chính.
  Off 246 (2,25) thấp hơn off 245 (2,98) do tải nền khác phiên — vì
  vậy so bằng TỈ LỆ, không so tuyệt đối. Off đo lại (2,25) khớp off
  probe chính (2,24) — nhất quán trong đợt.

## §6. Cửa đo + tự báo vi phạm (parent gán số F)

**P1-246: 0 VI PHẠM — không có lần ghi nào trong cửa DECODE/W1.**
- Cửa DECODE đợt 246 (theo `round246-p3/driver-246.log` + poll T4):
  cửa 1 ~23:49:43–23:53:27Z (~3m44s); cửa 2 23:53:44–23:55:08Z
  (driver run 1); cửa 3 23:59:21Z → 00:38:23Z (~39 phút, driver run 2:
  long 00:04:53, normal-a 00:14:03, normal-b 00:21:12, normal-c
  ~00:26–00:28 — marker gỡ khi TOÀN BỘ driver xong). P1 chờ cửa 3
  tổng cộng ~50 phút (2 lần chờ: 15 phút timeout + 10 phút) trước khi
  ghi script/build — mọi lần ghi đều gate-check trước, 2 lần bị
  BLOCKED đều dừng đúng (không ghi gì, không lách bằng `;`).
- **Watcher log probe chính + paints đo lại: 0 dòng FLAG-HIEN** —
  cả hai phiên headed chạy trong lúc marker CLEAR hoàn toàn
  (probe 00:40–00:46Z, paints 00:50–00:51Z, click-test 00:52–00:53Z).
- **Reboot giữa đợt:** boot lúc mở đợt btime 1796599715 = 23:28:35Z
  (boot_id `a7d0401f-…`) là **boot #204** — **máy reboot #204→#205 lúc
  23:45:21Z** (btime 1796600721, boot_id
  `27c587da-14c8-4d8a-8c44-e6455b2fd292`, T4 poll #4 phát hiện 23:47:41Z;
  #204 sống 1.006 s; boot hiện tại #205 — số boot theo T5/T56-246 đã
  nộp cờ, parent kiểm trên đĩa). Mọi file P1 vẫn nguyên trên đĩa,
  phiên làm việc tiếp tục trên boot mới. P1 chỉ xác minh btime/boot_id
  trực tiếp; số boot do T01/T5/T56 khảo sát.
- W1: KHÔNG có lần ghi nào của P1 trong cửa W1 (không thấy marker
  W1-ACTIVE lên trong suốt đợt — gate-check 10/10 đều ghi rõ).
- T4 poll #6 (23:49:13Z) ghi tree MD5-KHAC `7b2fc204` (kỳ vọng
  `890955ed`) — ĐÓ LÀ md5 `preview.tsx` SAU SỬA của P1 (xem §8), không
  phải lỗi cây.

## §7. Giới hạn thật + nợ đứng

- **Correction chuyển động chưa khớp vidstab trên footage rung**
  (§3): MAE rung tệ hơn sau khi bỏ zoom floor (stab10 22,43; bal
  20,69; 1080p 22,74). Nguyên nhân chính: cửa sổ làm mượt W=10 MẪU
  ĐÃ VẼ trải ~2,3s (tick thưa) trong khi vidstab làm mượt ~0,33s có
  tâm. **Nợ P1-247: cửa sổ làm mượt theo THỜI GIAN** (trung bình các
  mẫu trong ~0,33s gần nhất, hoặc nội suy quỹ đạo về 30fps trước khi
  làm mượt) + đo lại MAE; đồng thời kiểm chứng bằng transform .trf
  của vidstabdetect (đợt này không lưu .trf — render-245 không ghi).
- **Quỹ đạo đói mẫu:** bal/static chỉ 1 mẫu (reset khi nhảy > 60
  frame); 1080p bal 2 mẫu; stab10 9 mẫu là tốt nhất. Quy tắc reset
  > 60 frame (đợt 245) cộng với tick thưa (~0,25–0,45s/vẽ) khiến
  quỹ đạo hay seed lại. Cửa sổ theo thời gian (§ trên) cũng giảm
  nhạy cảm với số mẫu.
- **Chỉ dịch chuyển:** xoay/zoom của camera chưa ước lượng (vidstab
  có); rung xoay lớn sẽ còn lệch (chưa đo).
- **Lưới tuần hoàn của fixture** (grid step ~53px) gây mơ hồ period
  cho block-matching — đã khóa bằng test lưới (khớp chính xác 40/40),
  nhưng fixture đợt sau vẫn nên dùng texture không tuần hoàn (chỉ
  chấm ngẫu nhiên).
- **Overshoot playhead khi phát** (target 2,0 → dừng ở 2,067–2,667s):
  compare đã xử lý bằng trích render đúng `raw.ct`, nhưng các variant
  so ở thời điểm KHÁC NHAU nên đọc theo Δ vs sàn, không so trực tiếp.
- **Element kẹt:** static rawCt=1,4 ≠ playhead 2,267 (nợ cũ đợt 245
  §8 — element không theo kịp playhead); paints off probe chính
  playhead chỉ 0,1/4,92s (cùng họ lỗi). Đo lại paints (§5) trên phiên
  mới đã sạch.
- **Chưa đo:** sàn 1080p trên fixture rung; stabilize ở 60fps
  project; pan dài có chủ đích (lag nhân quả ~W/2); xoay camera.
- **Chưa chạy:** hồi quy đầy đủ 34 test đợt 244 (chỉ chạy 2 file
  stabilize 10+15 test + tsc + build + click-test — đủ cho phạm vi
  đổi của đợt này: 3 file lib + 1 script; enhance/denoise/deinterlace
  không đổi logic, đã tái kiểm bằng MAE từng số ở §3).

## §8. Batch stage (6 file — xem paths-loop/phase9-round246-p1.txt)

- `apps/web/src/lib/stabilizePreview.ts` (sửa: cắt sớm SAD + hạt
  giống (0,0) + `stabilizeAppliedZoom`; md5
  `5a88a96d089531843bf9dae0d36c81be`)
- `apps/web/src/lib/stabilizePreview246P1.test.ts` (mới; md5
  `8892f8ca821078b769da7d8bcb099961`)
- `apps/web/src/preview.tsx` (sửa: dùng `stabilizeAppliedZoom` —
  bỏ zoom floor khi có correction; md5
  `7b2fc2044ce813299291504d34153fbc`)
- `apps/web/scripts/clicktest-enhance-preview246-pipe.mjs` (mới;
  B2/B4/B5/B6 kỳ vọng mới; md5
  `83b3f336c059cca657ad1d217da5233f`)
- `docs/PHASE9_ROUND246_P1_LIMITS.md` (file này)
- `docs/PHASE9_ROUND246_P1_LIMITS.md.done` (0 byte)

Không có binary trong batch. Script probe/compare/paints + fixture +
log chỉ nằm ở `hidden_files/round246-p1/` (không stage). `dist/`
build ra không stage. Render đợt 245 tái dùng, không render lại.
