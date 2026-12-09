# PHASE9_ROUND253_P1_LIMITS.md — P1-253 (Editing Core: stabilize phase 9)

> Đợt 253 P1 — 3 run headed parity (A: nhãn auto + blur full; B: nhãn tick ép + blur full; C: nhãn auto + blur nửa res) + bench offline + 4 build giải thích bundle + click-test. Boot #214. Hạn cứng 23:35:51Z; đóng 22:29Z.
> Neo: parent-252 (agg `e722a369`, ĐỢT SẠCH #33, (q) parent-252 = 39).

## §1. Kết quả chính (đọc trước)

| Nhiệm vụ (m)-252 | Kết quả |
|---|---|
| (1) A/B validity nhãn rVFC vs tick | **rVFC ĐÚNG — GIỮ auto.** 720p pooled A+B: rVFC 0,595 px vs tick 0,771 px (n=525, thắng 18/23 slot, tốt hơn 22,8%). Tick ép làm **4/23 snapshot INVALID** (tracked=1) trong run B, run A/C 23/23. 1080p: tick an toàn khi callback rVFC vắng (B: tick 0,655 vs rVFC 1,934, rvfcCb=9); rVFC thắng khi callback về đủ (252 run 2: 0,774 vs 0,963). |
| (2) Comb seek nhiều lần | **Ổn định theo seek.** So đúng khung (render @1/2/3s): MAE 5,62 / 5,91 / 6,13 — dải ±0,25. Số cũ 9,55/10,75 là do so khung 1s/3s với render @2s (sai thiết kế so sánh, đã sửa bằng compare-253-p1-seek). |
| (3) Estimator 1080 yếu | **KHÔNG yếu — số cũ sai GT.** exp-traj252 dùng GT 720 cho cả 1080; đo lại bằng GT đúng: 252 run 1: 2,673 → **1,618**; run 2: 2,041 → **0,774**. Bench offline: estimator 1080 err 0,213–0,242 px (720: 0,219–0,256). Phần dư live (~0,7–2,9, dao động mạnh theo run) là nhãn stale + tải decode 1080, không phải estimator. Không đổi code estimator. |
| (4) Lưới 5 khối, footage đa dạng | **Giữ.** Trên footage stabilize: giống 10 khối 91,7–100%, within-1px 100%, 0 conf flip. Footage nhiễu/interlace: giống 27–73% ở gap ≥7, nhưng 70–90% cặp conf <0,5 cả 2 lưới (live push (0,0)); cặp conf cao giống 60–100%, within-1px 90–100%. |
| (5) FPS ≥1,00× tải nhẹ | **CHƯA ĐẠT, nhưng gần nhất từ trước.** Run C stab/off **0,95×** (tốt nhất từng đo trong 1 run); pooled 3 run **0,86×** (252 pooled 0,84×). Tải nhẹ thật (loadAvg trước FPS: A 1,95 / B 2,23 / C 1,47). |
| (6) bal/off 0,39× — blur nửa res | **Cải thiện tỉ lệ, chưa chứng minh sạch.** bal/off run C **0,65×** (tốt nhất từng đo; pooled 3 run 0,49× vs 252 pooled 0,39×). Nhưng draw bucket bal B→C không giảm (5,25 → 7,38 ms) và tải cũng nhẹ dần A→B→C, nên lợi ích chưa tách được khỏi nhiễu tải (ước tính đóng góp ~+0,13 tỉ lệ). **Đề xuất GIỮ `STABILIZE_BLUR_HALF_RES=true` để parent quyết FINAL** (rollback 1 dòng); không hồi quy chất lượng đo được. |
| (7) Capture tách khỏi search | **Xong.** Capture ≈ readback: stab10 pooled readback 7,25 ms vs luma 0,05 ms (luma chỉ ~0,7% capture). Tức chi phí capture là `drawImage + getImageData`, không phải chuyển luma. |
| (8) Vì sao 2 sửa source không đổi bundle | **Đã giải thích + chứng minh bằng 4 build** (§4): rollup constant-fold `if (false)` → tree-shake hàm overlay + import → 0 byte. P4-253 đối chiếu độc lập. |

- **MAE pooled 3 run (stab10, 9 giá trị): 19,20** (A 19,24 / B 17,67 / C 20,69) — vẫn >15, KHÔNG ĐẠT ngưỡng; mọi variant đều >15 như 251/252. MAE bị nhiễu hạ cánh khung ±3–6 px liên-run (xem §3.3).
- **Unit test 101/101 PASS** (245:15, 246:10, 247:14, 248:5, 249:7, 250:17, 251:12, 252:7, 253:14 mới). **tsc 0 lỗi. Click-test 8/8.**
- **Cờ cuối:** `STABILIZE_LABEL_FORCE=null` (auto), `STABILIZE_BLUR_HALF_RES=true` (đề xuất, parent quyết FINAL), `STABILIZE_FOLD_BLUR_OFFSCREEN=false` (giữ 251/252). Build cuối: `index-BL5LVUiR.js` 1.808.590 B, md5 `c3b63104951abed5a556365fe0073019`.

## §2. Thay đổi code (đợt 253 P1)

### §2.1. `apps/web/src/lib/stabilizePreview.ts`

1. **Ép nguồn nhãn (1):** type `StabilizeLabelForce = "rvfc" | "tick" | null` + const `STABILIZE_LABEL_FORCE = null` (mặc định). `stabilizePickDrawLabel` thêm tham số thứ 4 `force?`: `"tick"` → tick trực tiếp (bỏ qua cả rVFC lẫn ct-fresh); `"rvfc"` → rVFC khi có, rơi về tick khi chưa có (không dùng ct-fresh — mode rVFC thuần); null/undefined → thứ tự cũ (rVFC > ct-fresh > tick). Tham số optional nên caller 3-arg cũ (kể cả test 252) không đổi.
2. **Blur nửa độ phân giải (6):** const `STABILIZE_BLUR_HALF_RES = false` → **`true`** (sau run C, xem §6.4) + helper thuần `stabilizeBlurHalfGeometry(dw, dh, zoom, shiftX, shiftY)` → `{x, y, w, h}` = hình học overlay 252 chia 2 (khóa bằng unit test: `(1449, 815, 1.023, 10, -5)` → x≈-3,33175, y≈-7,18625, w≈741,1635, h≈416,8725; `(1280, 720, 1, 0, 0)` → `{0,0,640,360}`).
3. **Tách capture (7):** `StabilizeProfile` thêm `captureReadbackMs/Calls` + `captureLumaMs/Calls`, `addCaptureReadback/addCaptureLuma` + getter `captureReadbackTotal/Count/AvgMs`, `captureLumaTotal/Count/AvgMs`; `reset()` xóa cả 4; `addCapture` (tổng) GIỮ NGUYÊN. `__vcutStabilizeProfile` là chính instance nên getter mới tự lộ ra cho probe.

### §2.2. `apps/web/src/preview.tsx`

1. Import thêm `STABILIZE_BLUR_HALF_RES`, `STABILIZE_LABEL_FORCE`, `stabilizeBlurHalfGeometry`.
2. `estimateStabilizeCorrection`: truyền `STABILIZE_LABEL_FORCE` vào `stabilizePickDrawLabel`; tách đo capture (`addCaptureReadback` sau `getImageData`, `addCaptureLuma` quanh `luma709FromRgbaU8`, giữ `addCapture` tổng).
3. Nhánh gộp (folded branch): thêm `else if (STABILIZE_BLUR_HALF_RES)` — canvas nửa res module-level `blurHalfCanvas` (tái dùng như `enhanceCanvas`, chỉ resize khi khổ đổi): vẽ src với hình học nửa res + `blur(blurPx/2)`, upscale lên ctx chính tại clip rect với `globalAlpha=a` và cssFilter áp ở lần vẽ upscale (giữ thứ tự blur → cssFilter như đường cũ). Lấy `hctx` null → rơi về blur full-res cũ. **Cờ CHỈ chạm nhánh gộp (bal); `enhancePreviewSource` (đường offscreen, dùng cho deint-d05/no-stabilize) không đổi** — nên §8 không được đổi vì cờ (xem §7 về lệch nhỏ do race seek).

### §2.3. Kit đợt 253 (hidden_files/round253-p1/)

`probe-253-p1-parity.mjs` (labelMode/blurHalf qua env `P1_253_LABEL`/`P1_253_BLUR_HALF`, log loadAvg lúc mở đầu + trước mục FPS, comb seek 3 lần @1/2/3s trong 1 run, `PROFILE_FN` + captureReadback/captureLuma), `compare-253-p1.mjs` (+ slot seek1/2/3), `compare-253-p1-seek.mjs` (so đúng khung), `exp-traj253.py` (**GT + SCALE theo fixture: 720 scale 10, 1080 scale 15** — sửa gốc lỗi 252), `run-heavy253.sh`, `watch-flag253.sh`, `run-tests253.sh`, `stabilizePreview253P1.test.ts` (14 test mới), `clicktest-enhance-preview253-pipe.mjs`. Sau mỗi lần copy bằng sed đã kiểm mọi đường dẫn tuyệt đối.

## §3. Estimator 1080 + lưới 5 khối + MAE

### §3.1. Chẩn đoán 1080: số cũ sai ground truth (phát hiện chính đợt này)

`exp-traj252.py` chỉ load **MỘT** file GT (720 GT, SCALE=10) và dùng cho **mọi** snapshot stab*/bal **kể cả shaky1080/bal**. Sai số ảo của một estimator 1080 hoàn hảo khi chấm bằng GT 720: 0,895 px (gap 1) / 2,507 (gap 7) / 3,603 (gap 20) / 4,058 (gap 24) — trùng dải 2,0–2,7 px đã báo ở 252. Đo lại dữ liệu 252 bằng GT đúng từng fixture (`exp-traj253`, per-fixture GT):

| | dùng GT sai (252 báo) | GT đúng (đo lại) |
|---|---|---|
| shaky1080/bal run 1 | 2,673 | **1,618** |
| shaky1080/bal run 2 | 2,041 | **0,774** (pooled ≈1,1 px, n=24) |
| shaky720 pooled run 2 | 0,539 (n=355) vs tick 0,825 | — (rVFC thắng −35%) |

Run-1 1080 arb: used/rVFC 1,618 vs tick/ctFresh 1,332 (n=11, nhiễu); run-2: 0,774 vs 0,963 (rVFC thắng). **~1,0–1,3 px trong số 1080 cũ là sai số ảo.** Phần dư (~0,8–1,6 px so với 720 ~0,54–0,69 px) là live-only (nhãn rVFC stale dưới tải decode 1080 + mẫu nhỏ, 1 snapshot/run, n=10–14). **Không sửa code estimator.**

### §3.2. Bench offline (trong /tmp, trước khi service restart xóa /tmp — số đã ghi lại; GT tái sinh sau restart và cross-check lại 0,00 px)

- GT tái sinh bằng `gen-gt253.py` (walk verbatim từ gen-245-p1.py, seed 7; 720: bước ±10/kẹp ±40; 1080: bước ±15/kẹp ±60; 150 frame) → `gt-offsets-720.json` (x[-29,40] y[-40,4]), `gt-offsets-1080.json` (x[-60,53] y[-60,15]). `.trf` qua `ffmpeg -vf vidstabdetect` mặc định. **Cross-check .trf vs GT = 0,00 px cả 2 fixture** (cả trước và sau restart) — GT tái lập đúng.
- `bench253.mjs` (~2.200 cặp, gap 1/7/20/24): tự kiểm dịch tổng hợp (3,-2) → cả 2 estimator trả (3,-2), conf 1, blocks 5/10. Footage stabilize (shaky720/1080, static720): giống nhau 91,7–100%, within-1px 100%, maxDelta ≤1, **0 conf flip** — lưới 5 khối GIỮ. Footage nhiễu/interlace: giống 27–73% ở gap ≥7, nhưng 70–90% cặp có conf <0,5 ở CẢ 2 lưới (live push (0,0)); trong cặp conf cao (hcN=1–27) giống 60–100%, within-1px 90–100%. flatnoisy720: giống 100% (cả 2 đều (0,0) conf 0). Thời gian: 5 khối ≈ 0,3–0,6× 10 khối trên shaky720 (bench 252 sạch hơn: −38% tổng, −63% gap 7); flatnoisy chậm nhất (10,2 ms/lần — SAD tương tự nhau đánh bại early-cut).
- Estimator vs GT: shaky720 err **0,219–0,256 px**, shaky1080 **0,213–0,242 px**, max ≤0,54 px, 0 bão hòa ở ±12 (GT |delta| max 6,7 px); box-blur 3×3 không tăng err. Dấu: est dx ≈ +GT delta.

### §3.3. MAE preview vs render vidstab (BT.709, step-2; 3 run)

| slot | run A (auto, blur full) | run B (tick, blur full) | run C (auto, blur nửa) |
|---|---|---|---|
| stab10 t1/t2/t3 (mean) | 14,81 / 24,30 / 18,60 (**19,24**) | 18,57 / 17,88 / 16,56 (**17,67**) | 24,50 / 20,41 / 17,16 (**20,69**) |
| stab15 t1/t2/t3 (mean) | 24,68 / 22,45 / 15,80 (**20,98**) | 22,75 / 15,82 / INVALID | 16,27 / 15,29 / 21,30 (**17,62**) |
| stab21 t1/t2/t3 (mean) | 15,73 / 25,44 / 23,66 (**21,61**) | INVALID / 19,22 / 11,43 | 17,46 / 15,92 / 17,05 (**16,81**) |
| **stab pooled 9 giá trị** | **20,61** | **17,46 (n=7, thiếu 2 slot INVALID)** | **18,37** |
| bal t1/t2/t3 (mean) | 18,16 / 18,18 / 16,51 (**17,62**) | 18,91 / 14,63 / 23,49 (**19,01**) | 26,57 / 19,47 / 17,69 (**21,24**) |
| none | 2,18 | 2,74 | 2,18 |
| static720/stab10 | 2,29 | INVALID | 2,29 |
| shaky1080/bal | 16,85 | 21,78 | 22,55 |

- **Pooled 3 run stab10: 19,20** (A 19,24 / B 17,67 / C 20,69). Baseline 250: stab10 18,25 / stab15 12,94 / stab21 17,50. **MAE vẫn >15 mọi variant, KHÔNG ĐẠT ngưỡng 15.**
- **CẢNH BÁO phương pháp:** MAE liên-run nhiễu mạnh do **khung hạ cánh** (displayedFrameIdx khác nhau mỗi run — ví dụ none: render @2,133s ở A/C nhưng @2,5s ở B, MAE 2,18 → 2,74 dù không có stabilize). Dao động từng slot ±3–12 px. So sánh MAE A vs B vs C KHÔNG phải tín hiệu A/B sạch — xem §5 (arbitration trong cùng quỹ đạo mới là tín hiệu sạch). Pooled 3 run mới có ý nghĩa thống kê.

## §4. Task 8 — Vì sao 2 lần sửa source không đổi bundle (build 18:47 = build 19:29)

### §4.1. Kết luận (1 câu)

Delta source ròng 18:47 → 19:29 chỉ là const `false` + hàm `enhanceBlurOverlaySource` (định nghĩa preview.tsx:620, **chỉ call site preview.tsx:6214 trong `if (STABILIZE_FOLD_BLUR_OFFSCREEN)`**, module-local) → rollup constant-fold `if (false)`, xóa nhánh chết, tree-shake hàm giờ không còn ai gọi, bỏ luôn import → **0 byte khác biệt**. Đây là hành vi đúng của bundler, không phải build cache hay lỗi.

### §4.2. Chứng minh bằng 4 build (đợt 253, gate-checked, log `hidden_files/round253-p1/build253-*.log`)

| build | thời gian (Z) | source | bundle | md5 |
|---|---|---|---|---|
| #1 pristine | 20:42:55–20:43:59 | nguyên trạng 252 | `index-B6fQ6OR6.js` 1.806.848 B | `3d284e5bf62baa033a93cebe7593b7f4` — **giống hệt build 19:29Z của 252** |
| #2 pristine lặp lại | 20:44–20:45:28 | như #1 | như #1 | `3d284e5b` — **build xác định (deterministic)** |
| #3 flag=true | 20:45:37–20:46:22 | `STABILIZE_FOLD_BLUR_OFFSCREEN=true` | `index-wkhgRz3Z.js` 1.807.417 B | `ca6a046f48250275fa4959fc620a2ca7` (**+569 B**) — cờ ĐIỀU KHIỂN bundle |
| #4 flag=false trở lại | 20:46:26–20:47:09 | như #1 | `index-B6fQ6OR6.js` | `3d284e5b` — về đúng trạng thái 252 |

Build #3 chứng minh cờ có tác dụng (đổi bundle +569 B khi true); build #1/#2/#4 chứng minh khi cờ false thì source thêm vào không còn dấu vết. Tái tạo dòng thời gian: preview.tsx sửa 19:02:35Z (thêm hàm overlay + call có guard); stabilizePreview.ts sửa 19:28:18Z (cờ true → false revert, theo LIMITS 252 §4 "sau revert"); timestamp của lần sửa thêm cờ bị revert ghi đè, nhưng cờ hẳn đã =true trong run 2 (19:16:40Z) — chứng cứ là kết quả run 2 (bal offscreen bucket 3,29 ms/lần + §8 denoise lệch, LIMITS 252 §6.2/§7).

### §4.3. Build cuối đợt 253

Sau khi chốt cờ (`LABEL_FORCE=null`, `BLUR_HALF_RES=true`): build 22:27:41–22:28:19Z PASS, bundle **`index-BL5LVUiR.js` 1.808.590 B, md5 `c3b63104951abed5a556365fe0073019`** (+1.742 B so với B6fQ6OR6 — code blur nửa res + ép nhãn + tách capture đã vào bundle thật).

## §5. A/B validity nhãn (nhiệm vụ 1) — PHÁN: rVFC ĐÚNG

### §5.1. Thiết kế

3 run cùng probe, chỉ đổi cờ source: **A** `LABEL_FORCE=null` (auto: rVFC > ct-fresh > tick) + blur full; **B** `LABEL_FORCE="tick"` (ép tick) + blur full; **C** `LABEL_FORCE=null` + blur nửa res. Mỗi run: 23 snapshot (25 case), exp-traj chấm 4 nhãn (used/tick/rvfc/ctFresh) **trên cùng một quỹ đạo** — tức mỗi nhãn được chấm lại trên cùng dữ liệu, loại nhiễu hạ cánh khung (xem §3.3).

### §5.2. Arbitration quỹ đạo vs GT đúng (per-fixture)

| | run A (auto) | run B (tick ép) | run C (auto) | **A+B pooled** |
|---|---|---|---|---|
| 720p used (nhãn đang chạy) | 0,570 (n=311) | 0,823 (n=214) | 0,579 (n=420) | — |
| 720p **rVFC** | 0,570 | 0,631 | — | **0,595 (n=525)** |
| 720p **tick** | 0,735 | 0,823 | — | **0,771 (n=525)** |
| rVFC thắng tick (slot) | 9/13 | 9/10 | — | **18/23** |
| 1080p used | 0,698 (n=7) | 0,655 tick (n=7) | 2,919 (n=8) | — |
| 1080p rVFC | 0,698 | 1,934 (rvfcCb=9) | 2,878 (rvfcCb=8) | **1,316 (n=12)** |
| 1080p tick | 0,678 | 0,655 | 0,999 | **0,667 (n=12)** |

- **720p: rVFC tốt hơn tick 22,8% (0,595 vs 0,771), thắng 18/23 slot.** Trong run B, rVFC (chấm lại trên quỹ đạo tick) vẫn thắng tick ở 9/10 slot — nhãn rVFC đúng hơn ngay cả khi hệ đang chạy bằng tick.
- **1080p: mẫu quá nhỏ (n=12) và dao động mạnh theo run** (used: 0,698 / 0,655 / 2,919). Trong run B/C, callback rVFC gần như vắng (rvfcCb=9/8 trong cả snapshot — decode 1080p nặng làm rVFC không kịp bắn), nên số rVFC 1,934/2,878 là nhãn stale, không đáng tin. Tick là fallback an toàn khi rVFC vắng. Kết hợp với 252 đo lại (run 2 1080: rVFC 0,774 vs tick 0,963 — rVFC thắng khi callback về đủ): **giữ thứ tự auto rVFC > ct-fresh > tick; không ép tick.**
- Drift (corr-vs-box21, pxNative): 720p ~5–15; 1080p run A mean (53,71, 30,71), run C (19,75, 21,38) — drift 1080 lớn và dao động theo run (lại là live-only, xem §3.1).

### §5.3. Validity: tick ép làm sập 4 snapshot

| run | valid | invalid |
|---|---|---|
| A (auto) | **23/23** | — |
| B (tick ép) | **19/23** | stab6, stab15-t3, stab21-t1, static720/stab10 — đều **tracked=1 sau 3 lần phát lại** (delayMs=0, video chạy quá đích, rawCt tới 4,967) |
| C (auto) | **23/23** | — |

Cơ chế nghi ngờ (chưa chứng minh hoàn toàn): `estimateStabilizeCorrection` (preview.tsx:1451–1454) cache theo `effFrameIdx` (nhãn hiệu dụng) — cache-hit **bỏ qua push quỹ đạo**; và reset quỹ đạo khi nhãn nhảy >60 frame hoặc lùi (preview.tsx:1510–1520). Nhãn tick dưới tick thưa của VM dễ nhảy/stale hơn nhãn rVFC (bắn theo từng frame trình chiếu qua requestVideoFrameCallback) → quỹ đạo bị reset/starve → tracked=1 → validity gate loại. Đây là **bằng chứng độc lập thứ hai** cho rVFC (ngoài arbitration §5.2). Nợ 254: xác minh cơ chế (log cache-hit/re-seed theo label source).

**LƯU Ý harness:** probe báo "25/25 pass" cả 3 run vì `pass()` được gọi cả khi `rec.valid=false` (đếm case, không đếm validity). Số validity thật là 23/23, 19/23, 23/23 như bảng trên — con số 25/25 trong log probe KHÔNG phản ánh validity. Đã ghi nợ sửa ở §10.

## §6. FPS + bucket (nhiệm vụ 5, 6, 7)

### §6.1. FPS paints/s (cách tính như 251/252: trung bình paints/s các run)

| | run A | run B | run C | **pooled (mean paints/s)** | 252 pooled |
|---|---|---|---|---|---|
| off | 4,14 | 18,63 | 15,61 | **12,79** | 14,82 |
| stab10 | 2,38 | 15,91 | 14,87 | **11,05** | 12,43 |
| bal | 1,17 | 7,43 | 10,09 | **6,23** | 5,72 |
| **stab/off** | **0,57×** | **0,85×** | **0,95×** | **0,86×** | 0,84× |
| **bal/off** | **0,28×** | **0,40×** | **0,65×** | **0,49×** | 0,39× |
| loadAvg trước FPS | 1,95 | 2,23 | 1,47 | — | — |
| loadAvg lúc mở đầu | 5,73 | 2,41 | 1,70 | — | — |

- **(5) FPS ≥1,00× CHƯA ĐẠT:** pooled 0,86×; run C 0,95× là gần nhất từ trước tới nay (252 run 1: 1,03× là lần duy nhất vượt trong 1 run). Tải nhẹ thật ở cả 3 run (loadAvg trước FPS 1,47–2,23), nên 0,86× lần này là số sạch hơn 252.
- **(6) bal/off: run C 0,65× là tốt nhất từng đo** (kỷ lục cũ: 252 run 2: 0,42×; 251 pooled 0,44×). Pooled 0,49× vs 252 pooled 0,39× (+0,10).

### §6.2. Bucket stab10 (ms/lần, cửa sổ 4s phát)

| bucket | run A | run B | run C | **pooled** | 252 pooled |
|---|---|---|---|---|---|
| capture | 13,92 | 3,81 | 4,21 | **7,31** | 7,62 |
| ├ readback | 13,88 | 3,74 | 4,13 | **7,25** | — |
| └ luma | 0,03 | 0,06 | 0,07 | **0,05** | — |
| search | 29,11 | 4,79 | 5,66 | **13,19** | 6,12 |
| ring | 23,55 | 8,30 | 7,60 | **13,15** | 10,13 |
| offscreen | 0 | 0 | 0 | **0** | 0 |
| draw | 7,63 | 0,77 | 0,73 | **3,04** | 2,01 |
| held | 43,38 | 13,42 | 12,67 | **23,16** | 10,14 |
| **tracking** | **35,33** | **8,57** | **9,82** | **17,91** | **13,69** |

- **(7) Capture ≈ readback:** luma chỉ 0,03–0,07 ms/lần (~0,7% capture) trong cả 3 run. Chi phí capture nằm ở `drawImage + getImageData`, không phải chuyển luma — không còn gì để tối ưu ở luma nữa; muốn rẻ capture phải giảm số lần capture hoặc khổ capture.
- Run A phồng toàn bộ bucket (tracking 35,33 vs 8,57/9,82) do tải lúc mở đầu 5,73 — đúng quy luật 252 đã ghi (bucket phồng 2–3× theo tải). So sánh tuyệt đối liên-run KHÔNG có ý nghĩa; chỉ tỉ lệ trong cùng run + bench offline đáng tin.
- rfMean (ms/tick): A off 43,26 / stab 107,23 / bal 93,77; B off 16,18 / stab 31,13 / bal 35,70; C off 18,78 / stab 30,99 / bal 39,40.

### §6.3. Bucket bal (đường gộp, ms/lần)

| bucket | run A | run B | run C |
|---|---|---|---|
| capture (readback+luma) | 2,17 (2,13+0,03) | 3,64 (—) | 6,73 (6,66+0,06) |
| search | 6,43 | — | 4,76 |
| ring | 15,24 | 6,44 | 4,81 |
| offscreen | 0 | 0 | 0 |
| **draw** | **44,60** | **5,25** | **7,38** |
| held | 16,27 | 11,32 | 12,18 |
| tracking | 5,38 | 8,85 | 11,43 |
| folded | 7 | 40 | 52 |

### §6.4. Đánh giá blur nửa res (6) — đọc kỹ

Draw bucket bal: A 44,60 (tải nặng, blur full) → B 5,25 (tải nhẹ, blur full) → C 7,38 (tải nhẹ, blur nửa). **So sánh trực tiếp B→C (cùng tải nhẹ) KHÔNG cho thấy draw giảm** — thậm chí tăng nhẹ. Nhưng bal/off B→C tăng 0,40× → 0,65× trong khi off paints/s GIẢM (18,63 → 15,61), tức bal cải thiện tuyệt đối (7,43 → 10,09 paints/s) dù off chậm lại. Giải thích: (i) draw bucket đo ms/tick trong cửa sổ 4s, còn paints/s đo tốc độ trình chiếu khung — hai thước khác nhau; blur filter chặn tick (drawImage blur trên canvas chính) nên nửa res cho phép loop chạy nhiều tick hơn dù ms/tick trung bình không giảm rõ; (ii) tải nhẹ dần A→B→C cũng đẩy tỉ lệ lên — A→B (không đổi code) đã +0,12 (0,28→0,40). Trừ nhiễu tải đó, **đóng góp ước tính của blur nửa res ≈ +0,13 tỉ lệ** — chưa chứng minh sạch, cần thêm run đối chứng tải ngang nhau ở 254.
- **Quyết:** giữ `STABILIZE_BLUR_HALF_RES=true` (đề xuất, parent quyết FINAL ở §14.2; rollback 1 dòng). Không hồi quy chất lượng: bal MAE C (21,24) nằm trong dải nhiễu hạ cánh của A (17,62)/B (19,01); §8 không đổi vì cờ (xem §7).

## §7. §8 kiểm lại (denoise/deinterlace) + comb seek

| test | run A | run B | run C | 252 run 1 | nhận xét |
|---|---|---|---|---|---|
| noisy720/d05 | 5,0192 | 5,0192 | **5,2495** | 5,0192 | A/B khớp y hệt 252 run 1; C lệch +0,23 |
| noisy1080/d05 | 4,9827 | 4,9827 | **4,8134** | 4,9827 | A/B khớp y hệt; C lệch −0,17 |
| interlaced720/deint0 | 2,4 | 2,4 | 2,4 | 2,4 | xác định 3/3 |
| comb720/deint-d05 | 5,9111 | 5,9111 | **5,9985** | 5,9111 | A/B khớp y hệt; C lệch +0,09 |

- **Đường gộp 251 (cờ false) cho §8 xác định hoàn toàn vs 252 run 1** — run A/B khớp 4/4 số. Lệch nhỏ ở run C (±0,09–0,23 MAE, ~4%) dù cờ blur-half chỉ chạm nhánh gộp và `enhancePreviewSource` không đổi: kiểm pixel trực tiếp A-vs-C cho thấy interlaced/deint0 và shaky720/none **giống hệt (MAE 0,0000)**, còn các slot denoise lệch 0,30–0,96 MAE pixel; alpha denoise giống hệt (0,485028), rawCt=2,0 cả 3 run; không có `Math.random` trong đường denoise. Nghi do race seek/draw ở snapshot seek (canvas vẽ trước khi seek hoàn tất — xem §7.1) hoặc cache offscreen; **chưa xác định gốc — nợ 254**. Lệch nhỏ, không đổi kết luận §8.
- **(2) Comb seek nhiều lần — so ĐÚNG khung** (mỗi snapshot so với render tại cùng thời điểm, bằng `compare-253-p1-seek.mjs` trên backup run A; kết quả ghi `headed-parity-runA/compare-253-p1-seek-results.json`):

| seek | snapshot vs render | MAE |
|---|---|---|
| seek1 @1,0s | comb-deint-d05.mp4@1s | **5,6222** |
| seek2 @2,0s | comb-deint-d05.mp4@2s | **5,9111** |
| seek3 @3,0s | comb-deint-d05.mp4@3s | **6,1273** |

Dải chỉ ±0,25 MAE — **deint+denoise ổn định theo vị trí seek**. Số so sánh cũ (9,55 / 5,91 / 10,75) là sai thiết kế: so khung 1s/3s với render @2s (nội dung khác nhau), không phải pipeline không xác định.

### §7.1. Cảnh báo rawCt (quirk harness, phát hiện đợt này)

Ở 3 snapshot seek, log cảnh báo `raw frame comb720/deint-d05: ct=2 ≠ playhead 1/3` — video element mà `RAW_FN` đọc (pool `__vcutMediaEls`) đứng yên ở ct=2,0. Nhưng so sánh pixel chứng minh **khung ĐƯỢC VẼ đã đổi theo seek** (seek1 khớp render @1s ở MAE 5,62, không khớp render @2s ở 9,55; seek1-vs-seek2 MAE pixel 8,21). Tức element RAW_FN đọc ≠ element đang vẽ (pool giữ element cũ). Cảnh báo rawCt ở snapshot seek là **hiểu lầm** — seek có tác dụng ở mức canvas; chỉ hàm kiểm raw đọc sai element. Nợ 254: sửa RAW_FN đọc đúng element đang vẽ.

## §8. Độ trễ + tính hợp lệ

- Độ trễ (`stabilizeDelayMs`): run A 233–400 ms (mean 293,3, n=15); run B 0–400 ms (mean 231,2, n=15 — gồm 0 từ 4 slot INVALID); run C 233–467 ms (mean 282,2, n=15). **Pooled slot hợp lệ: 233–467 ms.**
- Validity: A 23/23 (20 lần thử 1, 1 lần thử 2, 2 lần thử 3); B 19/23 (15×1, 1×2, 7×3 — 4 INVALID, xem §5.3); C 23/23 (19×1, 3×2, 1×3). **Pooled 65/69, 4 INVALID đều ở run B (tick ép).**
- Probe log "25/25 pass" là đếm case (xem §5.3) — không phải validity.
- est_err 1080 live vẫn dao động mạnh theo run (used: A 0,698 / B 0,655 / C 2,919; n=7–8) — nợ đứng, xem §10.

## §9. Cửa đo + build (gate) + sự cố

- **DECODE (T2-253):** marker lên 20:48:06Z, xuống ~21:20:49Z (~32 phút). Trong cửa này P1 CHỈ làm việc ở /tmp (bench offline, GT/.trf, draft LIMITS) — KHÔNG ghi repo/hidden_files. Gate-check trước MỌI lần ghi (script `gate253.sh`, 13 marker); gate CLEAR 21:21:05Z mới bắt đầu sửa code. Một lần sửa cờ (~20:45:30Z, build #3) chỉ cách lần gate-check trước đó vài chục giây — đã rút kinh nghiệm: gate-check sát ngay trước mỗi lần ghi.
- **Service restart 21:38–21:39Z xóa /tmp:** mất toàn bộ `/tmp/round253-p1` (bench data, GT/.trf, draft LIMITS, manifest 252 copy). Đã khôi phục: GT tái sinh từ gen-245-p1.py (walk seed 7 — phạm vi khớp đúng x[-29,40] y[-40,4] / x[-60,53] y[-60,15]), `.trf` chạy lại `vidstabdetect`, cross-check 0,00 px; exp-traj đổi đường dẫn GT sang `hidden_files/round253-p1/tmp-data/` (không dùng /tmp nữa cho dữ liệu cần giữ). LIMITS này viết lại hoàn toàn từ số đo thật trên đĩa (không dùng bản nháp đã mất). Bài học: **dữ liệu cần giữ phải ở hidden_files, không để ở /tmp.**
- **Hai lần chạy compare bị gián đoạn:** lần 1 (run A) bị service restart giết giữa chừng (chưa ghi file — chạy lại đầy đủ); lần 2 (run B) hoàn tất. Không mất dữ liệu (manifest + .rgb đã có trên đĩa).
- Unit test: `run-tests253.sh` — 101/101 PASS, log `tests253.log`. tsc: 0 lỗi, log `tsc253.log`. Click-test: 8/8 PASS, 22:27:34Z.

## §10. Nợ + đề xuất cho 254

1. **(m) PHÁN NHÃN (parent quyết FINAL):** giữ auto (rVFC > ct-fresh > tick); `STABILIZE_LABEL_FORCE` giữ `null`. Không ép tick (sập validity + err cao hơn 22,8% trên 720p).
2. **(m) BLUR NỬA RES (parent quyết FINAL):** giữ `true` (đề xuất) hay về `false`? Bằng chứng: bal/off 0,65× tốt nhất từng đo, nhưng chưa tách khỏi nhiễu tải; draw bucket không giảm rõ. Cần run đối chứng tải ngang nhau ở 254 (chạy A/B cùng buổi, loadAvg tương đương) để phán sạch.
3. **Cơ chế tick sập validity:** log cache-hit + re-seed theo label source trong `estimateStabilizeCorrection` (254) để xác nhận §5.3.
4. **Sửa probe `pass()`:** chỉ đếm pass khi `rec.valid !== false` (hiện 25/25 dù có INVALID) — tránh báo sai.
5. **Sửa RAW_FN:** đọc đúng video element đang vẽ (hiện đọc pool element stale ở ct=2,0 trong snapshot seek).
6. **§8 lệch nhỏ run C (±0,23 MAE):** xác định gốc (race seek/draw hay cache offscreen) — kiểm bằng snapshot seek lặp 3 lần cùng vị trí.
7. **1080 live:** est_err dao động 0,66–2,92 theo run, rvfcCb chỉ 8–9 trong snapshot 1080 (decode nặng) — cần poll sớm / đo riêng 1080 dưới tải nhẹ; estimator offline đã chứng minh 0,22 px nên không sửa estimator.
8. **FPS:** pooled 0,86× vẫn <1,00×. Sau khi blur không còn là nút (draw bal ≤7,4 ms tải nhẹ), nút tiếp theo là tracking + ring + held (pooled 17,9 / 13,2 / 23,2 ms) — hướng 254: giảm số lần estimate (hiện ~2,75 lần/s trong cửa sổ FPS?) hoặc khổ capture.
9. **MAE vẫn >15 (pooled stab10 19,20):** không variant nào ≤15 trong 3 run (251/252 cũng vậy). Nợ đứng từ 250 — cần đổi hướng: MAE so vidstab render có trần do lệch hạ cánh + viền; xem lại thước đo trước khi tối ưu tiếp.
10. **Bench offline data đã mất khỏi /tmp** (chỉ còn số trong LIMITS này + GT/.trf đã tái sinh ở `tmp-data/`). 254 chạy lại bench253 nếu cần số chi tiết (script bench đã mất — viết lại từ LIMITS §3.2 mô tả).

## §11. Stage (3 cờ + dữ liệu)

- `docs/PHASE9_ROUND253_P1_LIMITS.md` — file này.
- `docs/PHASE9_ROUND253_P1_LIMITS.md.done` — 0 B, đúng tên `*.md.done`.
- `~/workspace/repo-1-push/paths-loop/phase9-round253-p1.txt` — NUL-delimited, trailing NUL, liệt kê cả `.done`.
- Nguồn đổi: `apps/web/src/lib/stabilizePreview.ts`, `apps/web/src/preview.tsx`, `apps/web/src/lib/stabilizePreview253P1.test.ts`, `apps/web/scripts/clicktest-enhance-preview253-pipe.mjs`.
- Dữ liệu (không vào batch repo, chỉ ở hidden_files/round253-p1/): `headed-parity-runA/`, `headed-parity-runB/`, `headed-parity-runC/` (mỗi cái: manifest + compare + exp-traj + 23 .rgb + chrome-userdata), `compare-253-p1-seek.mjs` + `headed-parity-runA/compare-253-p1-seek-results.json`, `tmp-data/` (GT + .trf tái sinh), `build253-*.log`, `tests253.log`, `tsc253.log`, `probe-runA/B/C-stdout.log`.
- KHÔNG PUSH. Chờ user nhắn "push đi" từ main chat (như mọi đợt).
