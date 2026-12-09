# PHASE 9 — ROUND 247 — P1 LIMITS (Editing Core: stabilize preview↔render parity phase 3)

> Đợt 247 · P1-247 · 07/12/2026 · Mở 02:35:51Z · Nộp trước hạn cứng 05:35:51Z.
> Bối cảnh: §14.2-246 ADOPTED (agg `6da42b56`). Đợt 246 P1 bỏ zoom floor
> 1,023 — MAE tĩnh 16,48 → 2,29; estimator nhanh hơn 2,94×; FPS preview
> stab10 0,30× → 1,00×; NHƯNG MAE footage rung tệ hơn: stab10 15,00 →
> 22,43; bal 18,97 → 20,69; 1080p bal 13,81 → 22,74.
> Nợ P1-247: smoothing window theo THỜI GIAN thay vì theo số mẫu.

## 1. Verdict đề xuất (parent quyết FINAL ở §14.2-247 — P1 chỉ đề xuất)

- **Cửa sổ thời gian MỘT MÌNH KHÔNG ĐỦ.** Đường cong MAE run 1 (snapshot
  hợp lệ, §3): stab10 23,50 (W=0,33s) → stab15 21,13 (0,50s) → stab21
  20,22 (0,70s) — đơn điệu giảm theo W nhưng vẫn xa mục tiêu ≤ 15,00.
  Không có W nào trong 0,2–0,7s đạt mục tiêu.
- **Fix-zoom (phát hiện trong đợt, §5) GIÚP MỘT PHẦN:** zoom preview =
  max(zoom theo-frame, zoom theo max |correction| tới nay) — xấp xỉ nhân
  quả zoom tối ưu toàn-clip ~1,04 của vidstab. bal 17,38 → 12,70
  (snapshot hợp lệ cả 2 run); stab15 21,13 → 20,49 (chỉ −0,64);
  **stab10 KHÔNG CÓ số đo hợp lệ ở run 2** (tracked=1, seed-only —
  xem §3/§9 về độ nhiễu của harness).
- **Mục tiêu stab10 ≤ 15,00: KHÔNG ĐẠT** (số hợp lệ tốt nhất 23,50).
- **MAE tĩnh GIỮ: 2,29** (run 1: 2,2931; run 2: 2,2951) — fix-zoom
  không phá tĩnh (maxCorr ≈ 0 trên clip tĩnh → zoom 1).
- **Denoise/deinterlace tái kiểm KHỚP CHÍNH XÁC** 244/245/246 cả 2 run
  (§6): 5,2311 / 2,4000 / 5,9243 / 4,7582.
- **FPS preview stab10: 0,77× cả 2 run — KHÔNG ĐẠT mục tiêu ≥ 1,00×**
  (§7). Tỉ lệ ổn định qua 2 chế độ máy khác nhau (off 18,82 → 32,5
  paints/s) nên đây là chi phí thật của đường stabilize (~23% throughput
  vẽ), không phải nhiễu chế độ.
- **Estimator KHÔNG CHẬM HƠN đợt 246:** optimal 217,9 ms vs full-search
  826,3 ms = 3,79× (đợt 246 báo 2,94× — cùng code, chênh do tải máy).
- **Click-test 8/8** (B2: `windowSeconds = 1/3`, zoomApplied = 1 trên
  khung pause — fix-zoom không đổi hành vi khung pause).
- **Test đơn vị 14/14** (11 cũ + 3 fix-zoom mới); hồi quy 245: 15/15;
  hồi quy 246: 10/10; `tsc --noEmit` 0 lỗi; `vite build` PASS.
- **Nợ còn lại (§10):** (a) harness snapshot nhiễu ±5 MAE giữa các run
  (tracked tại snapshot dao động 1–52; snapshot seed-only = không hợp
  lệ); (b) sau khi khớp zoom+shift tối ưu, render-vs-source vẫn còn
  sàn ~6,7 MAE (làm mờ resample kép + chưa giải thích hết ~1–4);
  (c) smoothing nhân quả [t−W, t] vs vidstab có tâm ±10 frame — lệch
  pha còn lại chưa đo; (d) FPS 0,77× chưa có hướng khắc phục đã đo.

## 2. Thay đổi (code thật, đã test — không mock/placeholder)

### 2.1 Smoothing theo thời gian — `apps/web/src/lib/stabilizePreview.ts`

- `stabilizeWindowSeconds(smoothing, fps)` = clamp(smoothing, 1, 60) / fps.
- `StabilizeTrajectory.correctionTime(windowSeconds, fps = 30)`: trung bình
  quỹ đạo THÔ NỘI SUY TUYẾN TÍNH về lưới thời gian liên tục trên [t−W, t]
  (tích phân chính xác từng đoạn bằng trapezoid — không phải trung bình
  1–2 mẫu thưa trong cửa sổ); x = 0 trước mẫu đầu tiên.
- `correction()` cũ (theo số mẫu) GIỮ NGUYÊN cho hồi quy; preview không
  dùng nữa.
- `apps/web/src/preview.tsx`: `estimateStabilizeCorrection` nhận thêm
  `fps`, dùng `correctionTime`; call site truyền
  `spec.meta.fps > 0 ? spec.meta.fps : 30`; `StabilizeCorrection.windowSeconds`.
- `apps/web/src/lib/enhancePreview.ts`: `EnhancePreviewDebug.stabilizeWindowSeconds`.

### 2.2 Đính chính tiền đề đợt 245/246 (quan trọng)

`ffmpeg -h filter=vidstabtransform` ghi: smoothing = "number of frames*2 + 1
used for lowpass filtering". Nghĩa là vidstab smoothing=10 → cửa sổ 21 frame
≈ **0,70 s @30fps, CÓ TÂM, optalgo=gauss** (render dùng
`smoothing=10:optalgo=gauss` theo `server/render/src/enhance.js`).
**Tiền đề "vidstab làm mượt ~0,33 s" của đợt 245/246 là SAI; span thật là
~0,70 s.** Probe đợt này đo 4 độ rộng: 0,20 / 0,33 / 0,50 / 0,70 s
(smoothing 6/10/15/21 @30fps).

### 2.3 Fix-zoom — `StabilizeTrajectory.maxCorrection` + zoom max (phát hiện §5)

- `maxCorrX/maxCorrY`: max |correction| từng thấy (px khổ ước lượng),
  cập nhật trong `correctionTime()`; `reset()`/`seed()` đưa về 0.
- Preview: `zoom = max(zoom theo-frame, zoom theo max |correction| tới nay)`
  (dùng lại `stabilizeZoomForShift`, kẹp `STABILIZE_ZOOM_MAX` như cũ).
  Clip tĩnh → max ≈ 0 → zoom theo-frame (không phá MAE tĩnh).
- Hook: `EnhancePreviewDebug.stabilizeMaxCorrX/Y` (+ builder, initial state,
  `Object.assign` trong `preview.tsx`).
- `apps/web/src/lib/stabilizePreview247P1.test.ts`: +3 test fix-zoom
  (max đơn điệu tăng; theo từng trục + reset/seed về 0; tĩnh → max 0).

### 2.4 Harness — `hidden_files/round247-p1/` (không stage)

- `probe-247-p1-parity.mjs`: header phase 3; HF → round247-p1;
  `/tmp/round247-p1` config/tmp; gate helpers (`GATE_MARKERS` + `gateHit()`
  + `writeFileChecked()` — ném lỗi và dừng probe nếu marker xuất hiện
  giữa run); ENH thêm stab6/stab15/stab21; `wantApplied` dùng
  `variant.startsWith("stab")`; shaky plan = 6 played variants
  (none/stab6/stab10/stab15/stab21/bal); log chi tiết `win=`; kết quả
  `probe-247-p1-parity-results.json`; `node --check` OK.
- `compare-247-p1.mjs`: MAP stab6/10/15/21 → `shaky-stab10.mp4`; ALIASES
  stab15/stab21 vs `shaky-stab20.mp4`; bỏ block probe2-merge; gate check
  đầu `main()`; kết quả `compare-247-p1-results.json`; `node --check` OK.
- `clicktest-enhance-preview247-pipe.mjs` (copy từ 246): labels 246→247;
  B2 thêm assert `|stabilizeWindowSeconds − 1/3| < 1e-9` (sample project
  fps=30 — `apps/web/src/sample.ts` dòng 229, `SAMPLE_MEDIA_FPS = 30`).
- `gate247.sh`, `run-heavy247.sh`, `watch-flag247.sh` (copy từ 246, đổi
  round246→round247; watch-flag theo dõi thêm
  `round247-p3/DECODE-MEASURING`).
- `vite build`: PASS 21,70 s (run 1) / 6,62 s (run 2, cache ấm),
  `dist/assets/index-Cu9SxG-G.js` 1.795,84 kB. `dist/` KHÔNG stage.

## 3. Số đo MAE — 2 run probe (cùng fixture rung đợt 245/246)

Render tham chiếu tái dùng từ đợt 245 (không render lại):
`hidden_files/round245-p1/out/*.mp4`. Fixture:
`round245-p1/media/shaky720.mp4`, `static720.mp4`, `shaky1080.mp4`.
**Quy ước hợp lệ:** snapshot chỉ hợp lệ khi `tracked ≥ 2` (có correction
thật); `tracked ≤ 1` = seed-only, MAE khi đó chỉ là khoảng cách
raw-vs-stabilized, KHÔNG phải parity của preview (xem §9).

### Run 1 — 03:34:33Z → ~03:41:08Z, 14/14 pass, HEAVY exit=0 (chưa fix-zoom)

| variant | rawCt | tracked | shift (px) | zoomA | win (s) | conf | MAE vs render |
|---|---|---|---|---|---|---|---|
| shaky720/none | 2,133 | 0 | (0,0) | 1 | — | — | **2,1818** (floor) |
| shaky720/stab6 | 2,167 | 1 | (0,0) | 1 | 0,2 | — | 23,7607 **KHÔNG HỢP LỆ** |
| shaky720/stab10 | 2,367 | 15 | (6,0; 6,0) | 1,00833 | 0,3333 | 0,556 | **23,4952** |
| shaky720/stab15 | 2,400 | 19 | (12,04; 7,07) | 1,00981 | 0,5 | 1 | **21,1342** |
| shaky720/stab21 | 2,100 | 49 | (1,71; 12,86) | 1,01786 | 0,7 | 1 | **20,2185** |
| shaky720/bal | 2,600 | 21 | (12,8; 2,8) | 1,01 | 0,3333 | 0,5 | **17,3764** |
| static720/stab10 | 4,100 | 1 | (0,0) | 1 | 0,3333 | — | **2,2931** |
| shaky1080/bal | 2,200 | 7 | (−24,6; 22,2) | 1,02056 | 0,3333 | 0,833 | **19,6474** |
| stab15-vs-stab20 | 2,400 | — | — | — | — | — | 21,5382 |
| stab21-vs-stab20 | 2,100 | — | — | — | — | — | 19,5886 |

Đường cong MAE theo W (run 1, snapshot hợp lệ): 23,50 (0,33s) → 21,13
(0,50s) → 20,22 (0,70s). Đơn điệu giảm nhưng xa mục tiêu 15,00.
Store playhead == rawCt ở mọi variant rung (chỉ static lệch: element chạy
trước, store 2,2 vs rawCt 4,1 — nợ "element kẹt" đã biết). H9: 0 lỗi trang.

### Run 2 — 04:13:19Z → 04:18:47Z, 14/14 pass, HEAVY exit=0 (CÓ fix-zoom)

| variant | rawCt | tracked | shift (px) | zoomA | maxCorr (est px) | win (s) | conf | MAE vs render |
|---|---|---|---|---|---|---|---|---|
| shaky720/none | 2,067 | 0 | (0,0) | 1 | (0,0) | — | — | **14,7502** (floor — xem §9) |
| shaky720/stab6 | 2,100 | 47 | (−2,67; 10,67) | 1,025 | (2,5; 2,25) | 0,2 | 0,722 | **18,4155** |
| shaky720/stab10 | 2,033 | 1 | (0,0) | 1 | (0,0) | 0,3333 | — | 22,3593 **KHÔNG HỢP LỆ** |
| shaky720/stab15 | 2,100 | 52 | (7,6; 11,6) | 1,0389 | (3,53; 3,5) | 0,5 | 0,944 | **20,4913** |
| shaky720/stab21 | 2,133 | 1 | (0,0) | 1 | (0,0) | 0,7 | — | 23,8715 **KHÔNG HỢP LỆ** |
| shaky720/bal | 2,167 | 33 | (0,4; 8,0) | 1,0367 | (3,3; 3,3) | 0,3333 | 0,611 | **12,6982** |
| static720/stab10 | 4,833 | 1 | (0,0) | 1 | (0,0) | 0,3333 | — | **2,2951** |
| shaky1080/bal | 2,167 | 3 | (−32,4; 18,0) | 1,0169 | (2,7; 1,5) | 0,3333 | 0,833 | 25,2471 (tracked=3 — yếu) |
| stab15-vs-stab20 | 2,100 | — | — | — | — | — | — | 19,9232 |
| stab21-vs-stab20 | 2,133 | — | — | — | — | — | — | 25,7478 **KHÔNG HỢP LỆ** |

Fix-zoom ĐÃ BẬT ở snapshot hợp lệ: stab15 zoomA 1,0098 → 1,0389;
bal 1,01 → 1,0367 (gần zoom render ~1,04, §5). Hiệu quả: bal −4,68
(17,38 → 12,70); stab15 chỉ −0,64 (21,13 → 20,49). stab10 không có số
run-2 hợp lệ nên KHÔNG kết luận được cho variant mục tiêu.
H9: 0 lỗi trang. Watcher log `/tmp/round247-p1/watch-parity2.log` không
tồn tại (watch-flag chỉ ghi khi FLAG-HIỆN) → 0 flag trong probe run 2;
run 1 cũng vậy (`/tmp/round247-p1/watch-parity.log` không tồn tại).

## 4. Test đơn vị + hồi quy + build

- `stabilizePreview247P1.test.ts`: **14/14 PASS** (11 cũ + 3 fix-zoom).
  Kỳ vọng tính tay chính xác: vận tốc hằng v=30px/s → −15 @W=1,0s,
  −7,5 @W=0,5s; 8-frame thưa → (−5, −2,5) @W=1/3s; tĩnh 0; seed-only 0;
  cửa sổ tràn trước seed → −4,8; random walk 3 đoạn → −29/12; dense
  30fps correctionTime −5,0 vs correction() cũ −4,5 (lệch nửa mẫu);
  mapping 6→0,2; 10→1/3; 15→0,5; 21→0,7 @30fps; 10@60fps→1/6;
  clamp [1,60]; mặc định 10. Fix-zoom: maxCorrection đơn điệu tăng
  (15 sau W=1,0s, giữ 15 sau W=0,5s); theo trục (5 / 2,5); reset/seed
  về 0; tĩnh → 0.
- `stabilizePreview245P1.test.ts`: **15/15 PASS**.
- `stabilizePreview246P1.test.ts`: **10/10 PASS** (estimator run này:
  optimal 217,9 ms vs full-search 826,3 ms = 3,79×; đợt 246 báo 2,94× —
  cùng code, chênh do tải máy).
- `tsc --noEmit` (apps/web): **0 lỗi** (kiểm 04:13Z).
- `vite build`: PASS (xem §2.4).
- Click-test 247 (`clicktest-enhance-preview247-pipe.mjs`, 04:20:37Z):
  **8/8 PASS** — B0 setup; B1 denoise (pixel đổi thật, mean abs diff
  1,1391, 43,82% channel); **B2 stabilize: windowSeconds = 0,3333333333333333
  (đúng 1/3), zoomApplied = 1, pixel B→C mean abs diff 0**; B3 tắt xem
  trước (pixel về khung gốc, mean 0); B4 bật lại (blur 3,0 + alpha
  ~0,486 + zoom 1,023); B5 deinterlace; B6 preset Cân bằng; H9 0 lỗi trang.

## 5. Phát hiện fix-zoom — render vidstab zoom ~1,04, preview chỉ ~1,01

Sau probe run 1, chẩn đoán tách từng thành phần lệch (xem §8). Kết luận
quyết định đến từ `diag-zoom.py` (PIL, `/tmp/round247-p1/diag-zoom.py`):
so render `shaky-stab10.mp4` / `shaky-bal.mp4` với SOURCE tại cùng thời
điểm, quét zoom z của source (cắt giữa) + best-shift (nội thất 10%,
±40 px):

| z | stab10 best-shift MAE | bal best-shift MAE |
|---|---|---|
| 0,995 | 17,51 | 17,47 |
| 1,000 | 17,67 | 17,30 |
| 1,005 | 16,29 | 16,45 |
| 1,010 | 15,54 | 15,82 |
| 1,015 | 14,68 | 14,99 |
| 1,020 | 13,56 | 14,00 |
| 1,025 | 12,08 | 12,83 |
| 1,030 | 9,91 | 9,96 |
| **1,040** | **6,71** | **7,31** |
| 1,050 | 12,56 | 12,89 |

Đường cong mượt, cực tiểu rõ tại z ≈ 1,04 cả 2 variant. **vidstab
optzoom=1 áp zoom hiệu dụng ~1,04** (hợp lý: fixture rung lệch tối đa
±40 px trên 1280 px ≈ 3,1% + biên → ~1,04) — 1 zoom TĨNH cho toàn clip
theo max |transform|. Trong khi preview chỉ zoom theo-frame
(1,008–1,018 ở run 1). Lệch tỉ lệ ~2–3% trên texture lưới sắc
(đường cong zoom đợt 246: 1% ≈ 12,5 MAE ở đoạn dốc) = ~10 MAE.
Điều này CŨNG giải thích 245 vs 246: đợt 245 preview có zoom floor 1,023
(gần 1,04 hơn) → MAE 15,00; đợt 246 bỏ floor, zoom theo-frame ~1,019 →
22,43. Và giải thích static: trên clip tĩnh zoom tối ưu của vidstab ≈ 1,0
→ preview zoom 1,0 khớp → MAE 2,29.

Fix (§2.3): zoom = max(zoom theo-frame, zoom theo max |correction| tới
nay) — xấp xỉ nhân quả zoom tối ưu toàn-clip. Run 2 chứng minh zoom đã
lên: stab15 1,0389; bal 1,0367 (§3). Nhưng hiệu quả MAE chỉ rõ ở bal
(−4,68), stab15 chỉ −0,64 — zoom không phải toàn bộ câu chuyện (§8:
sàn ~6,7 sau khi khớp zoom+shift; phần dư làm mờ resample kép + chưa
giải thích hết).

## 6. Tái kiểm denoise/deinterlace — KHỚP CHÍNH XÁC 244/245/246 (cả 2 run)

| cặp | run 1 | run 2 | 244/245/246 |
|---|---|---|---|
| noisy720/d05 vs `noisy-d05.mp4`@2s | 5,2311 | 5,2311 | 5,2311 |
| interlaced720/deint0 vs `inter-deint0.mp4`@2s | 2,4000 | 2,4000 | 2,4000 |
| comb720/deint-d05 vs `comb-deint-d05.mp4`@2s | 5,9243 | 5,9243 | 5,9243 |
| noisy1080/d05 vs `n1080-d05.mp4`@2s | 4,7582 | 4,7582 | 4,7582 |

Khớp tới 4 chữ số thập phân ở cả 2 run.

## 7. FPS preview — 0,77× cả 2 run, KHÔNG ĐẠT ≥ 1,00×

Đo paints/s trong probe (case "fps 720p preview paints off/stab/bal"):

| run | off | stab10 | bal | stab/off | bal/off |
|---|---|---|---|---|---|
| run 1 | 18,82 (76 paints / 4,04 s) | 14,41 | 9,49 | **0,77×** | 0,50× |
| run 2 | 32,5 (131 paints / 4,03 s) | 24,88 | 15,35 | **0,77×** | 0,47× |

Chế độ máy đổi hẳn giữa 2 run (off 18,82 → 32,5) nhưng tỉ lệ stab/off
giữ nguyên 0,77× — đây là chi phí thật của đường stabilize (~23%
throughput vẽ), không phải nhiễu chế độ. Đợt 246 báo stab10 1,00× —
số đó không lặp lại ở đợt này ở cả 2 chế độ. `correctionTime` là O(history)
— chi phí không đáng kể; chi phí nằm ở transform canvas + tracking
mỗi frame (chưa profile tách — xem §10d). Mục tiêu ≥ 1,00× KHÔNG ĐẠT.

## 8. Chẩn đoán — tách từng thành phần lệch (preview vs render vs source)

Fixture (đợt 245, `round245-p1/gen-245-p1.py`): base = gradient chéo +
lưới (bước max(40, w//24) ≈ 53 px @720p, nét 2 px) + 90 chấm ngẫu nhiên
+ 12 hình chữ nhật; shaky = base paste với offset NGUYÊN random-walk
(`rng.randint(-10,10)` mỗi frame @720p, kẹp ±40; ±15/±60 @1080p),
150 frame @30fps, x264 crf18, không metadata màu. **Source frame là bản
dịch nguyên-pixel chính xác của base** — nên mọi lệch sau best-shift đều
là resample/transform, không phải nội dung.

- **diag-shift.mjs — CÓ BUG, KHÔNG TRÍCH best-shift của nó:** vòng refine
  đánh giá lại bounds và đi lạc (báo shift không thể như (−32,−7)).
  Số MAE(0,0) của nó vẫn đúng; tìm kiếm theo thời gian (stab21/stab10
  phẳng 18–24, không có cực tiểu sắc) vẫn có giá trị.
- **diag-shift2.mjs (đã sửa: bounds rect cố định ±40 px, crop nội thất
  10%):** MAE nội thất(0,0) 20,47 / 18,29 / 18,13 / 14,43; best-shift
  (−19,−20) → 16,37; (−14,−8) → 15,84; (−1,−14) → 14,28; (−2,−2) →
  14,05. Shift thuần chỉ giải thích ~2–4 MAE; phần dư ~14–16.
- **diag-scale.py (PIL):** đường cong scale phẳng với shaky (stab10
  z=1,02 tốt nhất → 22,31 so với 23,50); static có cực tiểu sắc tại
  z=1,0 (2,30) — phương pháp đã kiểm chứng; **zoom TƯƠNG ĐỐI không phải
  nguyên nhân chính của lệch preview-vs-render** (zoom TUYỆT ĐỐI mới là —
  xem §5: cả preview và render đều đã zoom nên so tương đối bị phẳng).
- **diag-time.mjs** (preview vs SOURCE, t=1,0..rawCt, best-shift): phẳng
  ~10,3–11,4 (stab10), ~14,3–14,9 (stab21) ở MỌI thời điểm — KHÔNG phải
  lỗi thời gian/khung cũ. (Caveat: source frame đều là bản dịch nguyên
  của 1 ảnh base nên tìm theo thời gian vs source vốn không cho biết
  về thời gian frame.)
- **diag-blur.py** (năng lượng gradient): preview grad vs render grad
  stab10 (0,96; 0,99), stab21 (0,98; 1,01) — preview KHÔNG mờ hơn render;
  bal preview vs render (0,63; 0,62) — bal preview mờ hơn (làm mờ denoise,
  đã biết). Giả thuyết mờ bị bác bỏ với stab.
- **diag-blur2.py:** dịch nửa-pixel (bilinear 2 trục) tốn MAE 5,85
  (1 trục: 3,52) — làm mờ resample phân đoạn giải thích ~3–6 MAE, không
  phải toàn bộ ~17.
- **diag-render.mjs (CONTROL — quyết định):** render `shaky-stab10.mp4` vs
  SOURCE cùng thời điểm: best-shift MAE nội thất **17,05–17,59**;
  render-none vs source 1,40–1,79 (sạch). **Bản thân render vidstab
  không phải bản dịch nguyên của source** — sàn ~17 MAE nằm trong transform
  của render, không phải trong preview.
- **diag-rot.py — bị kill giữa chừng** (vòng lặp Python thuần quá chậm;
  dừng bằng process.kill SIGTERM; không trích). Thay bằng
  **diag-rot2.py (vector hoá):** xoay θ ∈ [−2°, +2°] cho MAE 17,0–18,6
  phẳng — **xoay KHÔNG phải nguyên nhân**.
- **diag-shift4.mjs** (preview vs SOURCE, best-shift): none 1,81 @ (0,0);
  stab10 (−18,−19) → 10,73; stab15 (−12,−7) → 11,19; stab21 (−2,−13) →
  14,59; bal (−14,−2) → 10,72. Preview cũng không phải bản dịch nguyên
  sạch của source (phần dư ~11).
- **diag-joint.mjs** (preview-stab10 vs render, t=1,0..2,4 + best-shift):
  phẳng ~16,3–16,5 ở MỌI thời điểm — không có (thời gian, shift) nào
  căn preview khớp render.
- **vidstabdetect chạy lại** trên `shaky720.mp4` → `/tmp/round247-p1/shaky720.trf`
  (155 dòng): motion cục bộ chủ yếu (−2,−10) ở frame 2, kèm outlier
  alias theo chu kỳ (−55,−10) — alias chu kỳ lưới 53 px (−2−53=−55)
  thấy ngay trong detection của vidstab.
- **diag-zoom.py (§5):** render zoom hiệu dụng ~1,04 (MAE 17,67 → 6,71
  khi scale source 1,04).

**Chưa giải thích được:** phần dư ~14–17 MAE sau best-shift/scale/time/
rotation. Giả thuyết dẫn đầu (CHƯA CHỨNG MINH): resample kép
(vidstabtransform bilinear ở shift phân đoạn + preview canvas bilinear ở
shift phân đoạn + zoom) trên lưới sắc; làm mờ phân đoạn đã đo chỉ chiếm
~3–6. MAE stab10 15,00 của đợt 245 có thể là may mắn của pha phân đoạn
tại thời điểm snapshot. Báo cáo trung thực là nợ mở then chốt; parent
quyết FINAL.

## 9. Độ nhiễu của harness — đọc số MAE với thận trọng

- **tracked tại snapshot dao động 1–52 giữa các run** (run 1: stab6=1,
  stab10=15, stab21=49; run 2: stab6=47, stab10=1, stab21=1, stab15=52).
  Tick của tracker bị throttle trên VM; snapshot có bắt được correction
  hay không là may rủi theo tick. **Snapshot tracked ≤ 1 là KHÔNG HỢP
  LỆ** (seed-only, shift 0, zoom 1) và MAE của nó không đo parity.
- **MAE sàn `none` cũng dao động mạnh theo thời điểm snapshot:** run 1
  2,1818 @2,133s vs run 2 14,7502 @2,067s — cùng variant, cùng render
  tham chiếu, chỉ khác ~66 ms thời điểm. (diag-render: render-none vs
  source cùng thời điểm chỉ 1,40–1,79 — nên 14,75 của run 2 nhiều khả
  năng do khung preview hiển thị không đúng thời điểm rawCt — nợ
  "element kẹt" — chứ không phải lệch thật.)
- **Hệ quả:** so sánh MAE giữa các run/đợt ở mức ±5 là nhiễu, không phải
  tín hiệu. Kết luận đợt này chỉ dựa trên snapshot HỢP LỆ và trên
  các hiệu ứng lặp lại (đường cong theo W run 1; fix-zoom bal lặp ở cả
  2 run; FPS 0,77× lặp ở cả 2 run; denoise/deinterlace khớp chính xác
  cả 2 run).

## 10. Tự báo gate DECODE/W1 (bài học F-246-P1-1 — báo ĐẦY ĐỦ)

- **Cửa DECODE 02:48:26Z → ~03:30Z (~42 phút):** marker
  `DECODE-MEASURING` lên 02:48:26Z; lần kiểm gate BLOCKED đầu tiên
  ~02:49:31Z — chuỗi `cp`/`sed` đang chờ đã dừng đúng qua `&&`,
  **KHÔNG có gì được ghi**. Marker đã gỡ lúc kiểm 03:30:36Z.
  **0 lần ghi trong cửa DECODE.**
- **Cửa W1 04:00:51Z → ~04:11Z (~10 phút):** marker `W1-ACTIVE` lên
  04:00:51Z ở cả 3 vị trí (repo-1, hidden_files, round247-t4) —
  T4-247 attempt1 chạy webkit. Lần kiểm gate BLOCKED 04:01:39Z — lệnh
  backup run-1 (`cp -r headed-parity … && cp compare…`) đã dừng đúng
  qua `&&`, **KHÔNG có gì được ghi** (lệnh trả exit 1 do gate).
  Marker đã gỡ lúc kiểm 04:11:43Z. **0 lần ghi trong cửa W1.**
- Mọi lần ghi khác đều kiểm gate CLEAR trước: 02:44:14Z, 02:45:00Z,
  02:45:35Z, 02:46:08Z, 02:46:27Z (code + test), 03:30:42Z (harness),
  03:34:04Z (build), 03:42:13Z (compare run 1), 04:11:47Z (backup run 1),
  04:12:44Z (test fix-zoom), 04:13:09Z (build run 2), 04:13:19Z
  (probe run 2), 04:19:59Z (compare run 2), 04:20:37Z (click-test),
  04:21:25Z (LIMITS này).
- Ghi chú: script chẩn đoán `/tmp/round247-p1/diag-*.mjs/py` chỉ ghi
  vào `/tmp` (không phải repo/hidden_files) và chỉ chạy khi gate CLEAR
  (diag-zoom viết ~03:57Z, trước khi W1 lên 04:00:51Z).

## 11. Nợ còn lại + hướng tiếp (đề xuất — parent quyết)

1. **Harness snapshot (nợ P1-248, ưu tiên cao):** bắt buộc snapshot
   hợp lệ — từ chối snapshot tracked ≤ 1 (phát lại cho tới khi
   tracked ≥ N hoặc ghi rõ INVALID trong kết quả); báo cáo MAE kèm
   tracked/zoomA/maxCorr từng snapshot; đo MAE ở NHIỀU thời điểm
   (trung bình) thay vì 1 snapshot — nếu không, so sánh giữa các đợt
   vẫn là nhiễu ±5.
2. **Sàn ~6,7 MAE sau khớp zoom+shift:** fixture không lưới tuần hoàn
   (chỉ chấm + hình, không lưới) để tách alias lưới khỏi làm mờ
   resample; so trajectory preview vs `.trf` của vidstab (đã tái tạo
   được `/tmp/round247-p1/shaky720.trf`).
3. **Lệch pha nhân quả vs có tâm:** vidstab làm mượt có tâm ±10 frame;
   preview nhân quả [t−W, t] — đo lệch pha trajectory (trung bình trượt
   có tâm với delay W/2?) và cân nhắc delay preview W/2 (quyết sản phẩm:
   đổi latency lấy parity).
4. **FPS 0,77×:** profile tách chi phí tracking vs transform canvas
   trước khi nhận mục tiêu ≥ 1,00×.
5. **Bảo lưu:** ánh xạ smoothing→W cuối (0,33s theo brief hay 0,70s
   theo span thật của vidstab) và việc có giữ fix-zoom làm mặc định
   hay không — parent quyết ở §14.2-247 (dữ liệu: W càng lớn MAE càng
   thấp tới 0,70s; fix-zoom giúp bal rõ, stab15 ít, stab10 chưa có số
   hợp lệ).

## 12. File stage (7 entry — xem paths file)

- `apps/web/src/lib/stabilizePreview.ts` (smoothing theo thời gian +
  fix-zoom maxCorrection)
- `apps/web/src/lib/stabilizePreview247P1.test.ts` (14 test)
- `apps/web/src/preview.tsx` (fps param, correctionTime, zoom max, hook)
- `apps/web/src/lib/enhancePreview.ts` (stabilizeWindowSeconds,
  stabilizeMaxCorrX/Y)
- `apps/web/scripts/clicktest-enhance-preview247-pipe.mjs` (B2 assert
  windowSeconds = 1/3)
- `docs/PHASE9_ROUND247_P1_LIMITS.md` (file này)
- `docs/PHASE9_ROUND247_P1_LIMITS.md.done` (0 B)

KHÔNG stage: `dist/`, `hidden_files/`, `/tmp/round247-p1/`, `.rgb`/`.png`,
`headed-parity*/` (snapshot + kết quả probe/compare run 1–2 giữ trong
`hidden_files/round247-p1/` để đối chiếu: `headed-parity-run1/` =
run 1; `headed-parity/` = run 2).
