# PHASE 9 — ROUND 248 — P1 LIMITS (Editing Core: stabilize preview↔render parity phase 4)

> Đợt 248 · P1-248 · 07/12/2026 · Mở 05:35:51Z · Nộp trước hạn cứng 08:35:51Z.
> Bối cảnh: §14.2-247 ADOPTED (agg `3014ee52`). Đợt 247 P1: smoothing
> theo cửa sổ thời gian MỘT MÌNH KHÔNG ĐỦ (MAE stab21 20,22 > mục tiêu
> ≤15,00); fix-zoom giúp bal 17,38 → 12,70, stab15 21,13 → 20,49
> (stab10 không có số run-2 hợp lệ); MAE tĩnh 2,29; FPS preview stab10
> 0,77× (KHÔNG ĐẠT ≥1,00×); estimator nhanh hơn 3,79×.
> Nợ P1-248 (ưu tiên cao, theo (m)-247): (a) harness snapshot validity;
> (b) sàn ~6,7 MAE sau khớp zoom+shift; (c) lệch pha nhân quả vs có
> tâm; (d) FPS 0,77× (profile tách tracking vs transform/canvas).

## 1. Verdict đề xuất (parent quyết FINAL ở §14.2-248 — P1 chỉ đề xuất)

- **(a) VALIDITY GATE ĐÃ IMPLEMENT + HOẠT ĐỘNG.** Snapshot rung chỉ
  hợp lệ khi `tracked ≥ 5` (ngưỡng đo ra từ đợt 247: hợp lệ 7–52,
  seed-only/yếu 1–3); không đạt → phát lại tối đa 3 lần, vẫn không đạt
  thì ghi INVALID và compare BỎ QUA. Run 1: 20/20 hợp lệ (3 snapshot
  cần lần phát lại thứ 2). Run 2: 18/20 hợp lệ — **2 INVALID bắt được
  (stab15-t1, stab15-t2: cả 3 lần thử đều tracked=1, shift 0, zoom 1)**;
  đúng kiểu lỗi mà đợt 247 đã báo số MAE nhiễu (stab10 run 2
  tracked=1). Gate đã ngăn 2 số MAE giả vào kết luận + 1 alias
  (stab15-vs-stab20).
- **MAE ĐA THỜI ĐIỂM (trung bình 3 thời điểm 1,0/2,0/3,0 s, chỉ snapshot
  hợp lệ): mục tiêu stab10 ≤ 15,00 KHÔNG ĐẠT ở cả 2 run.** Pooled 2 run:
  stab10 **18,82** (n=6, khoảng 14,68–21,09), stab15 **19,16** (n=4,
  14,52–23,31), stab21 **21,64** (n=6, 15,29–27,68), bal **16,91**
  (n=6, 13,46–21,19). **Dao động trong-variant ±4,5 MAE** — đường cong
  theo W KHÔNG đơn điệu và KHÔNG tái hiện đường cong đơn điệu giảm của
  đợt 247 run 1 (23,50 → 21,13 → 20,22): run 1 đợt này stab10 19,96 →
  stab15 19,00 → stab21 22,32; run 2: 17,68 → 19,64 (n=1) → 20,96.
  Chênh lệch giữa các W nằm trong nhiễu đo — **không kết luận được W
  nào tốt hơn** từ dữ liệu này. bal vẫn tốt nhất cả 2 run (17,65 /
  16,17), nhưng vẫn trên mục tiêu 15,00.
- **MAE tĩnh GIỮ: 2,29** (run 1: 2,2927; run 2: 2,2952) — fix-zoom +
  profile không phá tĩnh.
- **(b) SÀN SAU KHỚP ZOOM+SHIFT: 3,47 — KHÔNG PHẢI 6,71.** Brute-force
  đủ khổ tái kiểm: sàn thật của fixture lưới là **3,47 MAE** tại
  z=1,037, shift (5,−5) — số 6,71 của đợt 247 là do lưới tìm thô (tại
  z=1,04 cố định + shift thô đã cho 5,95). **Resample kép (shift rồi
  zoom) tốn 0,0 MAE** — shift tốt nhất là nguyên (5,−5) nên bước shift
  không mất mát (phép tịnh tiến nguyên-pixel là chính xác); giả thuyết
  "làm mờ resample kép giải thích ~3–6" bị BÁC trong trường hợp này.
  **Không-lưới: sàn 1,60** (z=1,036, shift (5,−5)) → alias lưới sắc
  chiếm ~1,9 MAE; phần dư ~1,6 khớp chi phí dịch nửa-pixel (2,27 1
  trục / 4,28 2 trục) + encode x264 2 vòng.
- **(c) LỆCH PHA ĐO ĐƯỢC: nhân quả trễ 6–8 frame (200–267 ms) so với
  có tâm.** Cross-correlate đường đã làm mượt: x 7f (233 ms), y 6–8f
  (200–267 ms), corr 0,92–0,97. Chênh lệch correction trung bình
  6,34 px (x) / 3,28 px (y); **căn theo lag tốt nhất còn 2,11 / 0,93
  px** — delay ~7 frame sửa được ~2/3 lệch pha; W/2 = 10,5f (350 ms)
  theo lý thuyết ĐO THỪA. (Caveat: đo dense 30fps lý tưởng trên cùng
  quỹ đạo thô; preview trên VM lấy mẫu thưa nên lệch pha thực còn lớn
  hơn.)
- **(d) FPS: stab/off 0,56× (run 1) / 0,64× (run 2) — KHÔNG ĐẠT
  ≥1,00×** (đợt 247: 0,77×; tỉ lệ dao động theo tải máy). Profile tách:
  tracking **11,97–18,23 ms/lần** (160×90 full-search); chi phí thêm
  của stab so với off: run 2 **18,51 ms/tick, tracking chiếm 65%**,
  transform/canvas ~35%; run 1: 32,52 ms, tracking 56%, transform 44%.
  **Tracking là phần lớn nhất của chi phí stabilize** — muốn ≥1,00×
  phải làm tracking rẻ đi (không thể chỉ tối ưu transform). bal: denoise
  chiếm ~2/3 chi phí thêm (residual 26,5 ms run 2).
- **Denoise/deinterlace tái kiểm:** 5,2311 / 2,4000 / 4,7582 KHỚP CHÍNH
  XÁC cả 2 run; **comb/deint-d05: 5,9243 (run 1) vs 6,4009 (run 2)** —
  lần đầu tiên giá trị này nhúc nhích trong 5 đợt: do **bob field lật
  0 → 1** giữa 2 lần seek @2,0s (hook ghi rõ) — KHÔNG phải hồi quy
  (code đợt này không đụng deinterlace; 3 cặp còn lại khớp 4 chữ số).
  Nợ P2-249: tính tất định của bob field khi seek.
- **Test đơn vị 15/15 + 10/10 + 14/14 + 5/5 (mới)**; `tsc --noEmit`
  0 lỗi; `vite build` PASS; click-test **8/8**.
- **Gate: 3 VI PHẠM TỰ BÁO (xem §10): F-248-P1-1 (3 file trong cửa
  DECODE) + F-248-P1-2 (2 file trong cửa W1 — lỗi `| tail -1` làm mất
  exit code của gate-check) + F-248-P1-3 (LIMITS này ghi trong cửa W1
  #2 — lần kiểm CLEAR 07:02:54Z nhưng ghi file lớn + sửa nhiều lần kéo
  tới 07:04:14Z, sau khi marker lên 07:03:26Z).** Nội dung đều là
  script/harness/LIMITS của chính P1-248, không đụng repo code hay dữ
  liệu P3/T4.

## 2. Thay đổi (code thật, đã test — không mock/placeholder)

### 2.1 Profile tách tracking — `StabilizeProfile` + `preview.tsx`

- `apps/web/src/lib/stabilizePreview.ts`: class thuần `StabilizeProfile`
  (total/count/avgMs; `add()` bỏ qua NaN/Infinity/âm; `reset()`).
- `apps/web/src/preview.tsx`: `estimateStabilizeCorrection` cộng thời
  gian thật (drawImage 160×90 + getImageData + luma + estimateTranslation
  + correctionTime) vào `stabilizeProfile`, phơi qua
  `window.__vcutStabilizeProfile`. Chỉ đo đường tính thật (cache-hit /
  lỗi sớm không cộng — xem code). **KHÔNG đổi logic stabilize:**
  fix-zoom, W=0,70s chuẩn, warmup ≥300 giữ nguyên.
- `apps/web/src/lib/stabilizePreview248P1.test.ts`: 5 test mới cho
  `StabilizeProfile` (khởi tạo 0; cộng dồn + trung bình; bỏ qua giá trị
  lỗi; reset; add(0) hợp lệ).

### 2.2 Harness — `hidden_files/round248-p1/` (không stage)

- `probe-248-p1-parity.mjs`: (a) validity gate MIN_TRACKED=5,
  MAX_ATTEMPTS=3, phát lại từ 0, ghi `valid` + `attempts[]` + histogram
  vào manifest; snapshot đa thời điểm t=1,0/2,0/3,0s cho stab10/15/21 +
  bal; (d) `PROFILE_FN` đọc delta `__vcutRenderFrameMs` +
  `__vcutStabilizeProfile` trong cửa sổ paints 4s; gate helpers +
  `writeFileChecked` như 247 (đổi 247→248).
- `compare-248-p1.mjs`: MAP đa thời điểm (-t1/-t2/-t3); **BỎ QUA
  snapshot valid=false** (ghi hàng valid=false, không MAE); alias
  stab15/21-vs-stab20 dùng snapshot @2,0s (-t2).
- `exp-phase248.py` (c) + `exp-floor248.py` (b) +
  `verify-floor248.py` (brute-force độc lập) — xem §5/§6/§8.
- `gate248.sh`, `run-heavy248.sh`, `watch-flag248.sh` (copy từ 247,
  đổi round; run-heavy sửa bug gọi watch-flag246.sh của 247).
- `clicktest-enhance-preview248-pipe.mjs` trong repo
  (`apps/web/scripts/`, copy từ 247, đổi nhãn) — B2 giữ assert
  `windowSeconds = 1/3`.

## 3. Số đo MAE — 2 run probe (cùng fixture rung đợt 245/246)

Render tham chiếu tái dùng từ đợt 245. **Quy ước hợp lệ (mới):**
snapshot rung chỉ hợp lệ khi `tracked ≥ 5`; `valid=false` thì compare
BỎ QUA (không có MAE). MAE báo theo trung bình 3 thời điểm (chỉ snapshot
hợp lệ) + khoảng dao động — 1 snapshot đơn lẻ có nhiễu ±4,5.

### Run 1 — 06:28:16Z → 06:41:24Z, 22/22 pass, HEAVY exit=0

validity: 20/20 hợp lệ; attempts {1: 17, 2: 3}; tracked snapshot rung 6–28.
FPS: off 19,02 / stab10 10,71 (0,56×) / bal 4,30 (0,23×) paints/s.

| variant | t1 (1,0s) | t2 (2,0s) | t3 (3,0s) | mean | khoảng |
|---|---|---|---|---|---|
| shaky720/none | — | 2,4289 | — | 2,43 | — |
| shaky720/stab6 | — | 19,1812 | — | 19,18 | — |
| shaky720/stab10 | 20,9236 | 21,0881 | 17,8789 | **19,96** | 17,88–21,09 |
| shaky720/stab15 | 14,5234 | 23,3055 | 19,1854 | **19,00** | 14,52–23,31 |
| shaky720/stab21 | 20,9000 | 27,6814 | 18,3807 | **22,32** | 18,38–27,68 |
| shaky720/bal | 21,1921 | 18,3039 | 13,4606 | **17,65** | 13,46–21,19 |
| static720/stab10 | — | 2,2927 | — | 2,29 | — |
| shaky1080/bal | — | 16,6820 | — | 16,68 | — |

Tracked/shift/zoomA (run 1, snapshot hợp lệ): stab10 t1 (10; shift ~0;
zoomA 1,0234), t2 (8; 4,4/8,8; 1,0141), t3 (13; −2,0/−8,0; 1,0166);
stab15 t1 (8; −2,3/1,7; 1,0271), t2 (13; 19,8/9,0; 1,0235), t3 (19;
−6,7/12,8; 1,0222); stab21 t1 (19; −38,7/2,9; 1,0302), t2 (13;
9,9/16,4; 1,0228), t3 (17; −4,0/2,3; 1,0315); bal t1 (9; −4,5/−0,0;
1,0322), t2 (28; 3,3/−2,1; 1,0275), t3 (25; −3,2/3,6; 1,0256).
Static: tracked 25, shift (0,0), zoom 1. H9: 0 lỗi trang.

### Run 2 — 06:42:25Z → 06:59:03Z, 22/22 pass, HEAVY exit=0

validity: **18/20 hợp lệ; 2 INVALID (stab15-t1, stab15-t2 — cả 3 lần
thử tracked=1)**; attempts {1: 12, 2: 5, 3: 3}.
FPS: off 30,22 / stab10 19,21 (0,64×) / bal 14,24 (0,47×) paints/s.

| variant | t1 (1,0s) | t2 (2,0s) | t3 (3,0s) | mean | khoảng |
|---|---|---|---|---|---|
| shaky720/none | — | 2,4309 | — | 2,43 | — |
| shaky720/stab6 | — | 15,5241 | — | 15,52 | — |
| shaky720/stab10 | 18,6433 | 14,6848 | 19,7099 | **17,68** | 14,68–19,71 |
| shaky720/stab15 | INVALID | INVALID | 19,6442 | 19,64 (n=1) | — |
| shaky720/stab21 | 22,3671 | 25,2170 | 15,2938 | **20,96** | 15,29–25,22 |
| shaky720/bal | 19,7106 | 14,9696 | 13,8253 | **16,17** | 13,83–19,71 |
| static720/stab10 | — | 2,2952 | — | 2,30 | — |
| shaky1080/bal | — | 16,2433 | — | 16,24 | — |

Tracked run 2: stab10 t1 (10; −22,1/6,4; 1,0284), t2 (22; 10,3/3,3;
1,0269), t3 (63; −2,4/6,4; 1,0314); stab21 t1 (32; −11,3/4,7;
1,0317), t2 (48; −3,0/25,0; 1,0347), t3 (35; −0,5/6,7; 1,0283); bal
t1 (9; −5,6/−4,2; 1,0217), t2 (14; 2,4/−4,0; 1,0246), t3 (34; 4,4/6,8;
1,0235). Static: tracked 54, shift (0,0), zoom 1. H9: 0 lỗi trang.

### Pooled 2 run (chỉ snapshot hợp lệ)

stab10 **18,82** (n=6); stab15 **19,16** (n=4); stab21 **21,64** (n=6);
bal **16,91** (n=6). Mục tiêu ≤15,00: KHÔNG ĐẠT ở mọi variant.
**Cảnh báo đọc số:** chênh lệch giữa các W (≤2,8 MAE pooled) nhỏ hơn
dao động trong-variant (±4,5) — không kết luận được W nào tốt hơn;
đường cong đơn điệu của đợt 247 run 1 KHÔNG tái hiện.

## 4. Test đơn vị + hồi quy + build

- `stabilizePreview248P1.test.ts`: **5/5 PASS** (mới — StabilizeProfile).
- `stabilizePreview247P1.test.ts`: **14/14 PASS**.
- `stabilizePreview245P1.test.ts`: **15/15 PASS**.
- `stabilizePreview246P1.test.ts`: **10/10 PASS**.
- `tsc --noEmit` (apps/web): **0 lỗi** (kiểm 05:41Z).
- `vite build`: PASS 20,95 s, `dist/assets/index-7ohiJXov.js`
  1.796.996 B. `dist/` KHÔNG stage.
- Click-test 248 (`clicktest-enhance-preview248-pipe.mjs`, 07:02:17Z):
  **8/8 PASS** — B0 setup; B1 denoise (pixel đổi thật, mean abs diff
  1,1493, 43,72% channel); **B2 stabilize: windowSeconds = 0,3333333333333333
  (đúng 1/3), zoomApplied = 1, pixel B→C mean abs diff 0**; B3 tắt xem
  trước (pixel về khung gốc, mean 0); B4 bật lại (blur 3,0 + alpha
  ~0,486 + zoom 1,023); B5 deinterlace; B6 preset Cân bằng; H9 0 lỗi trang.

## 5. (c) Lệch pha nhân quả vs có tâm — đo offline (`exp-phase248.py`)

Quỹ đạo thô: ground-truth offsets fixture (gen-245 seed 7) — cross-check
với median LM trong `.trf` của vidstabdetect (chạy lại đợt này):
**khớp CHÍNH XÁC 0,00 px** sau khi sửa dấu (LM của vidstab là transform
bù = âm của chuyển động đặc trưng). Cùng quỹ đạo, dense 30fps, frame
20–130 (tránh biên):

| trục | lag tốt nhất | corr | \|Δ correction\| chưa căn | sau khi căn theo lag |
|---|---|---|---|---|
| x — vs boxcar có tâm 21f | **7f = 233,3 ms** | 0,9441 | 6,341 px | **2,106 px** |
| x — vs Gauss có tâm σ=5 | **7f = 233,3 ms** | 0,9203 | 6,693 px | **2,503 px** |
| y — vs boxcar có tâm 21f | **8f = 266,7 ms** | 0,9660 | 3,278 px | **0,932 px** |
| y — vs Gauss có tâm σ=5 | **6f = 200,0 ms** | 0,9564 | 3,448 px | **1,746 px** |

- Lệch pha đo được **6–8 frame ≈ 200–267 ms** (trung bình ~7f ≈
  233 ms) — nhỏ hơn W/2 = 10,5f (350 ms) theo lý thuyết; đo trên đường
  đã làm mượt (đo trên correction sẽ cho lag 0 giả tạo vì cả 2 correction
  đều chứa −raw(t) tức thời — đã sửa sau lần chạy đầu).
- Delay ~7 frame sửa được ~2/3 lệch pha (x: 6,34 → 2,11 px; y: 3,28 →
  0,93 px vs boxcar); phần dư 1–2,5 px là khác biệt hình dạng kernel
  (boxcar nhân quả vs Gauss có tâm) + nhiễu random-walk.
- Bối cảnh: |correction nhân quả| trung bình 8,39 px (x) / 5,96 px (y),
  max 35,95 / 20,48 px; độ lệch chuẩn quỹ đạo thô 12,46 / 11,05 px.
- Caveat: đo lý tưởng dense 30fps trên cùng quỹ đạo thô; preview trên
  VM lấy mẫu thưa (~8–10 tick/2s) + estimator block-matching khác
  vidstab nên lệch pha thực còn lớn hơn. Quyết delay preview W/2 là
  quyết sản phẩm (đổi latency lấy parity) — parent quyết.

## 6. (b) Sàn sau khớp zoom+shift — thí nghiệm tách (`exp-floor248.py`)

Frame @2,0s, source `shaky720.mp4` vs render `shaky-stab10.mp4`
(BT.709), MAE vùng giữa (bỏ 10% viền). Tìm (z, shift) thô ở nửa khổ
rồi tinh ở đủ khổ; kiểm độc lập bằng brute-force đủ khổ
(`verify-floor248.py` — khớp từng số).

### Fixture lưới (245)

- Không khớp (z=1, shift 0): MAE 17,7601 (khớp 17,67 của đợt 247).
- **Tốt nhất 1 lần resample (R1): MAE 3,4727 tại z=1,037, shift
  (5,−5)** — brute-force đủ khổ xác nhận đúng cực tiểu (z=1,04 +
  best-shift chỉ cho 5,9549; lân cận ±0,5 px tốn +0,4–3,0 MAE — cực
  tiểu sắc). **Sàn thật là 3,47, không phải 6,71** — số 6,71 của đợt
  247 là do lưới tìm thô.
- **2 lần resample (R2: shift rồi zoom): MAE 3,4727 — Y HỆT R1;
  MAE(R1,R2) = 0,0.** Shift tốt nhất là nguyên (5,−5) nên bước shift
  là phép tịnh tiến chính xác, không mất mát — chuỗi 2 bước bằng đúng
  1 bước về mặt toán học. **Giả thuyết "làm mờ resample kép giải
  thích ~3–6 MAE" bị BÁC** trong trường hợp này.
- Đối chứng thứ tự (R2b: zoom rồi shift): MAE 3,7288 interior /
  5,0878 full; MAE(R1,R2b) = 1,4865 — đây là artifact sai shift hiệu
  dụng (5/z ≈ 4,82, không phải 5), KHÔNG phải chi phí resample.
- Chi phí dịch nửa-pixel trên source: (0,5; 0) → 2,2724; (0; 0,5) →
  2,2034; (0,5; 0,5) → 4,2842. Dịch phân đoạn tốn ~2–4 MAE — cùng
  bậc với phần dư sau khớp.

### Fixture không-lưới (cùng base trừ lưới, cùng offsets seed 7)

- Gen `nogrid720.mp4` + render vidstab thật (`vidstabdetect` mặc định
  + `copy,vidstabtransform smoothing=10:optalgo=gauss`, x264 crf18).
- **Sàn không-lưới: MAE 1,6029 tại z=1,036, shift (5,−5)** (full
  1,5393); không khớp: 7,7023 interior / 12,6804 full.
- So sánh: lưới 3,47 vs không-lưới 1,60 → **alias lưới sắc chiếm
  ~1,9 MAE**; phần dư ~1,6 khớp chi phí dịch phân đoạn + encode x264
  2 vòng + khác biệt nội suy vidstab-vs-PIL-bilinear.
- Kết luận (b): sàn ~6,7 của đợt 247 được đính chính thành **~3,5**;
  trong đó ~1,9 là alias lưới, ~1,6 là làm mờ resample phân đoạn +
  encode — **không còn phần dư ~1–4 chưa giải thích**.

## 7. (d) FPS preview — profile tách tracking vs transform/canvas

Đo paints/s + `__vcutRenderFrameMs` (ms renderFrame/tick) +
`__vcutStabilizeProfile` (ms tracking/lần) trong cửa sổ phát 4s mỗi
chế độ, 2 run:

| run | off paints/s | stab10 paints/s | bal paints/s | stab/off | bal/off |
|---|---|---|---|---|---|
| run 1 | 19,02 | 10,71 | 4,30 | **0,56×** | 0,23× |
| run 2 | 30,22 | 19,21 | 14,24 | **0,64×** | 0,47× |

Mục tiêu ≥1,00×: **KHÔNG ĐẠT cả 2 run** (đợt 247 báo 0,77× — tỉ lệ
dao động theo tải máy, off paints/s đổi 19 → 30 giữa 2 run).

| run | renderFrame ms/tick (mean / median / n) | tracking ms/lần (n) |
|---|---|---|
| run 1 off | 9,77 / 6,5 / 92 | 0 (không ước lượng) |
| run 1 stab10 | 42,29 / 23,3 / 57 | **18,23** (n=55) |
| run 1 bal | 140,25 / 122,1 / 19 | 42,59 (n=17 — cửa sổ tải nặng, xem dưới) |
| run 2 off | 5,98 / 5,0 / 146 | 0 |
| run 2 stab10 | 24,49 / 19,2 / 90 | **11,97** (n=88) |
| run 2 bal | 44,32 / 42,6 / 72 | **11,81** (n=70) |

Tách chi phí thêm so với off (theo mean):
- **stab10: run 2 +18,51 ms/tick, tracking 11,97 ms = 65%, residual
  transform/canvas ~6,5 ms = 35%; run 1 +32,52 ms, tracking 18,23 ms
  = 56%, residual ~14,3 ms = 44%.**
- **bal: run 2 +38,34 ms, tracking 11,81 ms = 31%, residual ~26,5 ms
  = 69% (pipeline denoise); run 1 +130,48 ms, tracking 42,59 ms =
  33%, residual ~87,9 ms = 67%.**
- Tracking ổn định **~12 ms/lần** ở run 2 cho cả stab và bal (11,97
  vs 11,81 — cùng estimator, như kỳ vọng); số 42,59 ms của bal run 1
  là nhiễu tải máy (n=17, cửa sổ 4s chỉ 19 tick — máy nặng nhất trong
  cả 2 run), không phải chi phí thật của estimator.
- Kết luận (d): **tracking là phần lớn nhất (~56–65%) của chi phí
  thêm khi chỉ bật stabilize** — muốn ≥1,00× phải làm tracking rẻ đi
  (giảm khổ ước lượng / ước lượng cách frame / tìm kiếm rẻ hơn —
  lưu ý đợt 246: tìm kiếm 2 tầng bỏ lỡ cực tiểu hẹp trên lưới tuần
  hoàn nên không dùng blind). Transform/canvas chỉ ~35–44% nên tối
  ưu riêng nó không đủ. paints/s không thuần CPU-bound (tick thưa do
  rAF/VFC trên VM) nên tỉ lệ dao động theo tải — báo cáo theo mean 2
  run: stab/off ≈ 0,60×.

## 8. Tái kiểm denoise/deinterlace — KHỚP, trừ 1 giá trị (bob field lật)

| cặp | run 1 | run 2 | 244/245/246/247 |
|---|---|---|---|
| noisy720/d05 vs `noisy-d05.mp4`@2s | 5,2311 | 5,2311 | 5,2311 |
| interlaced720/deint0 vs `inter-deint0.mp4`@2s | 2,4000 | 2,4000 | 2,4000 |
| comb720/deint-d05 vs `comb-deint-d05.mp4`@2s | 5,9243 | **6,4009** | 5,9243 |
| noisy1080/d05 vs `n1080-d05.mp4`@2s | 4,7582 | 4,7582 | 4,7582 |

comb run 2 = 6,4009: hook ghi `deintBobField: 1` (run 1 và các đợt
trước: 0) — **bob field lật giữa 2 lần seek @2,0s giống hệt nhau**
(mean snapshot 125,77 vs 125,79, gần như không đổi; các field hook
khác y hệt: blur 3, alpha 0,485028, noiseSigma 6,936269). Đây là lần
đầu tiên giá trị này nhúc nhích trong 5 đợt — **không phải hồi quy**
(code đợt này không đụng deinterlace; 3 cặp còn lại khớp 4 chữ số cả
2 run) mà là tính không-tất-định của bob field khi seek. Nợ P2-249:
xác định vì sao field lật + có nên khóa field khi seek tái kiểm.

## 9. Độ nhiễu của harness — multi-time xác nhận ±4,5 MAE

- **Dao động trong-variant (3 thời điểm):** stab15 run 1: 14,52 →
  23,31 (rộng 8,78); stab21 run 1: 18,38 → 27,68 (rộng 9,30); bal run
  2: 13,83 → 19,71. **So sánh MAE giữa các variant/đợt ở mức ±5 là
  nhiễu** — kết luận đợt này chỉ dùng trung bình đa thời điểm +
  pooled 2 run, và ghi rõ khoảng dao động.
- **Validity gate đã chứng minh giá trị:** run 2 bắt 2 INVALID
  (stab15-t1/t2, 3 lần thử đều tracked=1); run 1 có 3 snapshot cần
  phát lại lần 2 mới đạt tracked ≥ 5. Không có gate, 2 số MAE giả
  (shift 0, zoom 1 — khoảng cách raw-vs-stabilized, không phải parity)
  đã lọt vào kết luận, đúng như đợt 247 cảnh báo.
- **Tracked tại snapshot hợp lệ dao động 6–63** giữa các run (run 1:
  6–28; run 2: 9–63) — tick thưa trên VM; ngưỡng 5 vẫn đúng (dưới 5
  chỉ gặp ở seed-only tracked=1).
- **MAE sàn `none` ổn định hơn trước:** 2,4289 / 2,4309 (đợt 247:
  2,1818 / 14,7502 — dao động lớn do khung preview không đúng thời
  điểm; đợt này rawCt overshoot vẫn có (2,4–2,7s) nhưng MAE sàn ổn
  định ~2,43).
- **FPS cũng dao động theo tải:** off paints/s 19,02 → 30,22 giữa 2
  run (các luồng đợt 248 chạy song song trên cùng VM); tỉ lệ stab/off
  0,56× → 0,64× — báo cáo theo mean 2 run ≈ 0,60×, không lấy 1 run.

## 10. Tự báo gate DECODE/W1 (bài học F-246-P1-1 + F-248-P1-1 — báo ĐẦY ĐỦ)

- **F-248-P1-1 — 3 file ghi trong cửa DECODE #1 (05:46:02Z → ~05:49Z,
  ~3 phút):** marker `DECODE-MEASURING` lên 05:46:02,79Z (P3-248).
  Lần kiểm gate CLEAR cuối trước đó: 05:44:36Z (trước khi chạy
  exp-phase248). Các file ghi TRONG cửa (không kiểm gate lại trước
  khi ghi — lỗi của P1-248):
  1. `hidden_files/round248-p1/exp-floor248.py` — 05:46:05,94Z (3 s
     sau khi marker lên; lệnh `muse.write` đã gửi đi trước khi biết
     marker lên).
  2. `hidden_files/round248-p1/probe-248-p1-parity.mjs` — 05:48:29,62Z
     (`cp` + `sed`).
  3. `hidden_files/round248-p1/compare-248-p1.mjs` — 05:48:29,62Z
     (cùng lệnh).
  Cả 3 đều là script harness mới của chính P1-248 trong thư mục
  round248-p1 của mình — không đụng code repo-1, không đụng dữ liệu
  P3. Script `exp-floor248.py` đang chạy nền lúc đó đã được **kill
  ngay (SIGTERM, 05:48Z)** trước khi nó kịp ghi gì thêm vào
  hidden_files (nó mới chỉ trích 2 frame ra /tmp); chạy lại sau khi
  cửa đóng, với `publish_results()` có kiểm gate trước khi copy kết
  quả sang hidden_files (lần publish đầu bị BLOCKED đúng như thiết
  kế — kết quả chỉ nằm ở /tmp, đã copy tay sau khi gate CLEAR
  06:28:09Z).
  Trước marker (sạch): exp-phase248.py + results 05:45:31–33Z; vite
  build 05:42:58–05:43:20Z; tsc 05:41:58Z; code + test 05:41–05:42Z.
- **F-248-P1-2 — 2 file ghi trong cửa W1 (06:59:25Z → ~07:02Z, ~3
  phút):** marker `W1-ACTIVE` lên 06:59:25Z (T4-248 attempt1 webkit).
  Lệnh backup kết quả run 2 chạy ~07:00:09Z đã ghi:
  1. `hidden_files/round248-p1/headed-parity-run2-probe-results.json`
     — 07:00:09,25Z.
  2. `hidden_files/round248-p1/headed-parity-run2-compare-results.json`
     — 07:00:09,25Z.
  Nguyên nhân: lệnh dùng `bash gate248.sh | tail -1 && cp ...` —
  **exit code của pipeline là của `tail` (luôn 0) nên `&&` chạy tiếp
  dù gate in BLOCKED**. Bài học đứng: **KHÔNG BAO GIỜ pipe
  gate-check qua tail/head khi dùng `&&` — kiểm exit code trực tiếp
  (`bash gate248.sh >/dev/null 2>&1 || exit 1`)**. Cả 2 file đều là
  bản sao backup kết quả run 2 của chính P1-248 (nội dung y hệt
  `headed-parity/*.json` đã ghi trước cửa) — không đụng code hay dữ
  liệu luồng khác. Click-test sau đó bị gọi sai bằng `bash` thay vì
  `node` (không chạy) — đã chạy lại đúng bằng `node` sau khi gate
  CLEAR 07:02:09Z, 8/8 PASS.
- **Cửa DECODE #2 (05:49:48Z → ~06:27:30Z, ~38 phút): 0 lần ghi.**
  Mọi lần ghi trong khoảng này đều qua gate-check hoặc bị chặn đúng
  (publish exp-floor bị BLOCKED 06:01:52Z — chỉ ghi /tmp).
- **F-248-P1-3 — LIMITS này (bản đầu + 3 lần sửa) ghi trong cửa W1 #2
  (07:03:26Z → ~07:07Z, ~3–4 phút):** marker `W1-ACTIVE` lên 07:03:26Z
  (T4-248 attempt2-e6adf81d start — ghi trong `round248-t4/chain-t4.log`).
  Lần kiểm gate CLEAR cuối trước đó: 07:02:54Z. File LIMITS ghi lần đầu
  sau kiểm đó (27.567 B) rồi sửa 3 lần (số liệu pooled stab15, đếm file
  stage, giờ backup) — **lần sửa cuối mtime 07:04:14,22Z, tức 48 s sau
  khi marker lên**. Lần ghi đầu không xác định được chính xác có trước
  07:03:26Z hay không (mtime đã bị các lần sửa sau ghi đè), nên báo cả
  file là ghi trong cửa cho an toàn. Nội dung là LIMITS của chính P1-248
  (không đụng dữ liệu T4/P3). **Khắc phục:** bản này đã được ghi lại
  (thêm mục F-248-P1-3) sau khi gate CLEAR 07:07:03Z — lần ghi cuối
  sạch; `.done` (07:07:08Z) + paths file (07:07:08Z) đều ghi sau CLEAR.
  Bài học đứng (bổ sung F-248-P1-2): kiểm gate lại NGAY TRƯỚC mỗi lần
  ghi file lớn/dài (ghi file 27 KB + nhiều lần sửa có thể kéo qua lúc
  marker lên) — không chỉ kiểm 1 lần đầu phiên.
- **Cửa W1 #2 (07:03:26Z → ~07:07Z): các lần ghi — chính là F-248-P1-3
  trên (LIMITS + 3 lần sửa).** Ngoài ra 0 lần ghi (lệnh tạo `.done` +
  paths lúc ~07:04:20Z đã bị chặn đúng nhờ `|| exit 1` — xem F-248-P1-2).
- Mọi lần ghi khác đều kiểm gate CLEAR trước (exit code trực tiếp,
  không pipe): 05:41:04Z, 05:41:09Z, 05:41:46Z, 05:41:58Z, 05:42:58Z
  (code + test + build), 05:45:31Z (exp-phase), 05:49:14Z,
  05:49:19Z, 05:49:23Z (clicktest copy + syntax), 06:28:09Z
  (publish kết quả sàn + compare edit), 06:28:16Z (probe run 1),
  06:41:30Z (compare run 1), 06:42:25Z (backup run 1 + probe run 2),
  06:59:08Z (compare run 2), 07:02:09Z (click-test), 07:02:54Z (kiểm
  gate trước khi ghi LIMITS — nhưng bản LIMITS đầu + 3 lần sửa kéo tới
  07:04:14Z, lọt vào cửa W1 #2: xem F-248-P1-3 trên), 07:07:35Z (ghi lại
  LIMITS bản này, sạch).
- `.done` + paths file ghi 07:07:08Z (sau CLEAR 07:07:03Z) — sạch.
- Watcher log: `/tmp/round248-p1/watch-run1.log` và `watch-run2.log`
  **không tồn tại** (watch-flag chỉ ghi khi FLAG-HIỆN) → 0 flag trong
  cả 2 run probe; probe tự kiểm gate trước mọi lần ghi qua
  `writeFileChecked` (không ném lỗi lần nào).

## 11. Nợ còn lại + hướng tiếp (đề xuất — parent quyết)

1. **MAE rung vẫn xa mục tiêu ≤15,00 (pooled 16,91–21,64):** sau khi
   trừ sàn render-vs-source ~3,5 + lệch pha ~2–6 px + nhiễu snapshot
   ±4,5, phần dư của preview-vs-render vẫn ~13–18 MAE — cần chẩn đoán
   sâu hơn ở cấp trajectory (so trajectory preview thực tế trong
   browser với `.trf` của vidstab, thay vì chỉ so pixel cuối).
   Hướng: log correction từng frame của preview trong probe rồi đối
   chiếu với correction của vidstab tại cùng frame (đã có `.trf` +
   ground-truth offsets chính xác 0,00 px).
2. **Delay preview ~7 frame (233 ms) để sửa lệch pha:** dữ liệu (c)
   ủng hộ delay W/2 (sửa ~2/3 lệch pha) — nhưng đổi latency lấy
   parity là quyết sản phẩm, parent quyết; nếu làm, đo lại MAE đa
   thời điểm để kiểm hiệu quả thật.
3. **FPS ≥1,00×: làm tracking rẻ đi** — tracking ~12 ms/lần, chiếm
   56–65% chi phí thêm của stabilize. Ứng viên: ước lượng cách frame
   (dùng lại correction 1–2 frame), giảm khổ ước lượng 160×90 →
   128×72 (kiểm lại độ chính xác trên lưới), hoặc cắt sớm SAD mạnh
   hơn. Không dùng tìm kiếm 2 tầng blind (tiền lệ đợt 246).
4. **Bob field khi seek (nợ P2-249):** comb/deint-d05 lật field 0 →
   1 giữa 2 lần seek giống hệt nhau (MAE 5,92 → 6,40) — xác định cơ
   chế + khóa field cho tái kiểm.
5. **Bảo lưu:** ánh xạ smoothing→W (0,33s theo brief hay 0,70s theo
   span thật — parent đã quyết 0,70s ở (k)-247, đợt này giữ) và việc
   có delay preview hay không — parent quyết ở §14.2-248.

## 12. File stage (6 entry — xem paths file)

- `apps/web/src/lib/stabilizePreview.ts` (StabilizeProfile)
- `apps/web/src/lib/stabilizePreview248P1.test.ts` (5 test mới)
- `apps/web/src/preview.tsx` (cộng thời gian tracking + phơi
  `window.__vcutStabilizeProfile` — chỉ phần stabilize)
- `apps/web/scripts/clicktest-enhance-preview248-pipe.mjs` (copy từ
  247, đổi nhãn)
- `docs/PHASE9_ROUND248_P1_LIMITS.md` (file này)
- `docs/PHASE9_ROUND248_P1_LIMITS.md.done` (0 B)

KHÔNG stage: `dist/`, `hidden_files/` (probe/compare/exp scripts,
snapshot `.rgb`, kết quả probe/compare run 1–2 giữ trong
`hidden_files/round248-p1/` để đối chiếu: `headed-parity-run1/` =
run 1; `headed-parity/` = run 2; `exp-phase248-results.json`,
`exp-floor248-results.json`, `verify-floor248.py`), `/tmp/round248-p1/`
(`shaky720.trf`, frame trích, log chạy).
