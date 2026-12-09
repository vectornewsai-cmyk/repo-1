# PHASE 9 — ROUND 249 — P1 LIMITS (Editing Core: stabilize preview↔render parity phase 5)

> Đợt 249 · P1-249 · 07/12/2026 · Mở 08:35:51Z · Nộp ~10:20Z (trước hạn cứng 11:35:51Z).
> Bối cảnh: §14.2-248 ADOPTED (agg `a1ce72bd`). Đợt 248 P1: validity gate
> ĐÃ IMPLEMENT + HOẠT ĐỘNG (run 2 bắt 2 INVALID); MAE pooled stab10 18,82 /
> stab15 19,16 / stab21 21,64 / bal 16,91 — mục tiêu ≤15,00 KHÔNG ĐẠT mọi
> variant; MAE tĩnh 2,29; sàn sau khớp zoom+shift 3,47 (không phải 6,71);
> lệch pha nhân quả trễ 6–8 frame (200–267 ms), corr 0,92–0,97; FPS
> stab/off 0,56×/0,64× — KHÔNG ĐẠT ≥1,00×, tracking chiếm 56–65% chi phí
> thêm; fix-zoom + W=0,70 s GIỮ; parent CHẤP NHẬN delay preview ~7 frame
> (233 ms) ở (k)-248.
> Nợ P1-249 (ưu tiên cao, theo (m)-248 + (k)-248): (1) chẩn đoán sâu cấp
> trajectory (so trajectory preview thật với .trf vidstab); (2) triển khai
> delay preview ~7 frame + đo lại MAE/FPS sau delay; (3) tracking rẻ hơn
> (KHÔNG dùng tìm kiếm 2 tầng blind — tiền lệ 246).

## 1. Verdict đề xuất (parent quyết FINAL ở §14.2-249 — P1 chỉ đề xuất)

- **MAE pooled 2 run (6 snapshot valid/variant, cùng cách tính 248):
  stab10 16,93 / stab15 18,37 / stab21 14,05 / bal 19,26**
  (248 pooled: 18,82 / 19,16 / 21,64 / 16,91). **stab21 ĐẠT mục tiêu
  ≤15,00 — variant ĐẦU TIÊN đạt** (run 1: 16,79; run 2: 11,32).
  stab10 cải thiện −1,9; stab15 −0,8; **bal TỆ HƠN +2,4** (16,91 →
  19,26 — run 2 có outlier bal-t2 25,41; xem §4/§9). Delay 7f thắng rõ
  ở stab21 (W=0,70 s — đúng chuẩn smoothing→W của đợt 248), thắng nhẹ
  ở stab10/15, không thắng ở bal.
- **MAE tĩnh GIỮ 2,29** (run 2: 2,2932; run 1 static invalid — xem §9).
- **FPS: mục tiêu ≥1,00× KHÔNG ĐẠT.** Tỉ lệ paints/s stab/off:
  run 1 (máy tải nặng) 0,58×, run 2 (yên hơn) 0,67× (248: 0,56×/0,64×);
  bal/off 0,14×/0,53× (248: 0,23×/0,47×). **Tracking 128×72 KHÔNG cải
  thiện FPS đo được** — tracking 15,5–17,9 ms/lần, trong khoảng 248
  (11,97–18,23); chi phí nằm ở canvas/drawImage/getImageData, không
  phải block-search.
- **Chẩn đoán cấp trajectory — TÌM RA NGUYÊN NHÂN CHÍNH (xem §6): nhãn
  frameIdx (floor(currentTime) đọc đầu tick) lệch ngẫu nhiên ±1 frame so
  với khung video THẬT SỰ được vẽ (element vẫn phát trong lúc tick làm
  việc) → sai số estimator live ~2× offline, tích lũy thành drift
  5–35px720 → correction lệch vidstab có tâm ~10px720. Đã kiểm chứng
  lặp lại ở cả 2 run (6 snapshot). Hướng sửa (nợ đợt sau): nhãn theo
  metadata rVFC của đúng khung đã vẽ.**
- **Test đơn vị 15/15 + 10/10 + 14/14 + 5/5 + 7/7 (mới)**; `tsc --noEmit`
  0 lỗi; `vite build` PASS; click-test **8/8**.
- **Gate: P1-249 KHÔNG ghi gì trong cửa DECODE/W1** — xem §10 (gồm vụ
  probe run 2 bị SIGTERM + /tmp bị dọn, đã xử lý).

## 2. Thay đổi (code thật, đã test — không mock/placeholder)

### 2.1 Delay preview ~7 frame — ring buffer + shift cho khung hiển thị trễ

- `apps/web/src/lib/stabilizePreview.ts`: hằng `STABILIZE_PREVIEW_DELAY_FRAMES = 7`,
  `STABILIZE_PREVIEW_DELAY_SECONDS = 7/30 ≈ 0,2333 s`, `STABILIZE_DELAY_RING_MAX = 10`;
  `StabilizeTrajectory.rawAtTime(t)` + `smoothedTime(W)` (tách từ
  `correctionTime` — cùng toán học, test 247 khóa lại); `selectDelayedEntry`
  (chọn entry mới nhất ≤ now−delay, theo thời gian video, không theo số
  tick); `stabilizeShiftZoomFor(smoothed, rawAt, maxCorr, dw, dh)` (shift =
  (smoothed − rawAt) × tỉ lệ khổ; zoom = max(che viền theo shift, fix-zoom
  theo maxCorr) — dùng chung cho khung hiện tại lẫn khung trễ).
- `apps/web/src/preview.tsx`: ring buffer khung letterbox vừa vẽ (tối đa 10
  khung, ~47 MB ở 1449×815; push 1 drawImage full-res mỗi tick khi
  stabilize bật); khi có khung đủ cũ trong ring, hiển thị khung trễ với
  shift = smoothed(nhân quả, tới nay) − raw(khung trễ) — xấp xỉ correction
  có tâm của vidstab cho đúng khung đó; `enhancePreviewSource` thêm tham
  số `force` (ép qua offscreen dù shift 0/alpha 0 để khung trễ thật sự
  được hiển thị); hook thêm `stabilizeDisplayedFrameIdx` /
  `stabilizeDelayMs` / `stabilizeAppliedShiftX|Y` /
  `stabilizeTrajectoryPlayId` (harness so MAE tại đúng khung hiển thị).
- `apps/web/src/lib/enhancePreview.ts`: interface `EnhancePreviewDebug` +
  `enhancePreviewDebug()` thêm 5 field trên.
- Khung pause / mới seek: ring chỉ có khung hiện tại → không delay
  (delayMs 0, hành vi cũ) — click-test B2 khóa lại.

### 2.2 Tracking rẻ hơn — khổ ước lượng 160×90 → 128×72 (bán kính ±12 GIỮ)

- `STABILIZE_ESTIMATE_W/H`: 160×90 → 128×72 (giảm 36% pixel). Thí nghiệm
  offline trên frame thật shaky720 (xem §3): độ chính xác Y HỆT bản cũ ở
  mọi gap 1/7/20/24 (mean |err| 0,33–0,40px vs 0,29–0,40px, max ≤0,64px).
  Bán kính ±8 cũng chính xác như ±12 nhưng KHÔNG chọn: delta lý thuyết
  tối đa giữa 2 frame ĐÃ VẼ đã tới 10px @160-scale (80px @720p, walk kẹp
  ±40) — vượt ±8, trong khi ±12 vẫn phủ.
- Hệ quả: `stabilizeShiftScale(1280)` 8 → 10, `(1920)` 12 → 15 — test 245
  §6 cập nhật theo (định nghĩa theo hằng số, không phải hồi quy).
- Kết quả thật (§7): **không cải thiện FPS đo được** (tracking 15,5–17,9
  ms/lần ≈ 248) — chi phí cố định canvas áp đảo block-search.

### 2.3 Log quỹ đạo thật từng frame (chẩn đoán cấp trajectory)

- `preview.tsx`: `window.__vcutStabilizeTrajectoryLog` (ring 600 entry):
  mỗi lần `estimateStabilizeCorrection` tính thật ghi frameIdx, delta thô,
  vị trí thô tích lũy, correction, shift, zoom, khung hiển thị + shift đã
  áp + delayMs; `playId` tăng mỗi lần seed lại (tách từng lượt phát).
  Probe ghi log kèm manifest; `exp-traj249.py` đối chiếu với .trf/GT.

### 2.4 Harness — `hidden_files/round249-p1/` (không stage)

- `probe-249-p1-parity.mjs`: như 248 + (a) ghi log quỹ đạo từng snapshot
  played (lọc theo playId), (b) manifest ghi `displayedFrameIdx` +
  `delayMs` từng snapshot; (c) gate markers 249.
- `compare-249-p1.mjs`: render tham chiếu trích tại KHUNG HIỂN THỊ
  (`displayedFrameIdx/30`) cho variant stabilize, không phải raw.ct;
  variant không stabilize vẫn dùng raw.ct.
- `exp-traj249.py`: chẩn đoán trajectory (xem §6).
- `gate249.sh`, `run-heavy249.sh`, `watch-flag249.sh` (copy từ 248, đổi round).
- `clicktest-enhance-preview249-pipe.mjs` trong repo (`apps/web/scripts/`):
  B2 thêm assert `stabilizeDelayMs === 0` trên khung pause (chưa có khung
  cũ trong ring → không delay).

## 3. Thí nghiệm estimator offline — tracking rẻ hơn (frame thật shaky720)

Khung trích bằng ffmpeg (scale 160×90 + 128×72, raw rgb24, 150 frame);
GT offsets gen-245 seed 7; estimator chạy bằng esbuild bundle + node
(`stabilizePreview249P1.exp.test.ts` — file tạm, ĐÃ XÓA sau khi chạy, không
stage). Dấu của estimator xác định bằng thực nghiệm: est ≈ +GT delta
(mean |err| vs +GT 0,29–0,40px vs −GT 1,3–5,3px).

| gap | base 160 r12 | A 160 r8 | B 128 r12 | C 128 r8 |
|---|---|---|---|---|
| 1 (dense) | 0,29 (26/30 ≤0,5) | 0,29 (26/30) | 0,33 (27/30) | 0,34 (26/30) |
| 7 | 0,36 (12/15) | 0,33 (13/15) | 0,34 (13/15) | 0,34 (13/15) |
| 20 (tick VM) | 0,37 (10/13) | 0,34 (11/13) | 0,40 (10/13) | 0,40 (10/13) |
| 24 (tick VM) | 0,40 (9/13) | 0,39 (10/13) | 0,36 (12/13) | 0,36 (12/13) |

(mean |err| px khổ ước lượng; max ≤0,64px mọi ô. Thời gian/call trên Node
nhiễu mạnh theo tải máy (1,5–13,9 ms) nên không dùng để xếp hạng — chi phí
thật đo bằng StabilizeProfile trong probe headed, xem §7.)

- **Bốn cấu hình chính xác NHƯ NHAU** (chênh ≤0,04px) ở mọi gap — cả gap
  thưa 20/24 mô phỏng tick VM. Bán kính ±8 không mất chính xác trên fixture
  này; 128×72 không mất chính xác (dù chỉ 10 block).
- **Max |GT delta| theo gap (px 720p):** 1 → 10; 7 → 37; 20 → 44; 24 → 52;
  60 → 47. Ở khổ 160-scale: gap 24 đã 6,5px; lý thuyết tối đa 80px = 10px
  @160-scale (walk kẹp ±40) — **vượt ±8**. Ở khổ 128-scale: tối đa 8px < 12.
- **Quyết: ship B (128×72, r12)** — giảm 36% pixel, giữ nguyên bán kính
  (phủ tối đa lý thuyết), không đổi thuật toán tìm kiếm (quét đầy + cắt sớm
  SAD như cũ, KHÔNG 2 tầng blind).

## 4. Số đo MAE — 2 run probe (so render tại KHUNG HIỂN THỊ sau delay)

Pooled = trung bình mọi snapshot valid cả 2 run (cùng cách tính aggregate-248).

| variant | pooled 2 run | run 1 (3 t) | run 2 (3 t) | 248 pooled |
|---|---|---|---|---|
| stab10 | **16,93** | 17,35 (19,11/14,84/18,11) | 16,50 (19,59/14,15/15,77) | 18,82 |
| stab15 | **18,37** | 19,51 (20,34/21,93/16,27) | 17,23 (20,69/16,37/14,62) | 19,16 |
| stab21 | **14,05** | 16,79 (21,06/14,68/14,62) | 11,32 (9,47/12,68/11,80) | 21,64 |
| bal | **19,26** | 18,59 (19,09/19,59/17,08) | 19,94 (17,30/25,41/17,11) | 16,91 |

- Mục tiêu ≤15,00: **stab21 ĐẠT (14,05)**; stab10/15/bal KHÔNG ĐẠT.
  Dao động trong-variant: stab10 14,15–19,59; stab15 14,62–21,93;
  stab21 9,47–21,06; bal 17,08–25,41 — ±2–6 MAE, cùng cỡ 248 (±4,5).
- Vì sao delay thắng rõ nhất ở stab21: W=0,70 s là chuẩn smoothing→W
  (đợt 248); lệch pha nhân quả đo được 6–8f khớp đúng delay 7f. stab10/
  bal (W=0,33 s) có lệch pha nhỏ hơn nên delay 7f bù quá tay một phần —
  cải thiện ít hơn. Bal tệ hơn (+2,4) chủ yếu do outlier bal-t2 run 2
  (25,41, dispF 56, 367 ms) — cùng target t2 run 1 là 19,59 (dispF 59):
  MAE bal nhạy mạnh vào khung hiển thị cụ thể (sàn mismatch denoise
  preview-vs-render + chọn khung), không phải delay phá bal một cách hệ
  thống. Cần thêm run mới kết luận chắc về bal.
- Khác: none run 1 14,75 / run 2 1,94 (xem §9: nhiễu nhãn raw.ct, không
  phải hồi quy); stab6 21,04 / 21,26 (alias sai smoothing so render
  stab10 — không phải variant thật); stab15-vs-stab20 21,27 / 17,43;
  stab21-vs-stab20 15,54 / 10,73; shaky1080/bal 21,92 / 21,15 (tệ ổn
  định — xem §6e); **static720/stab10: run 2 MAE 2,2932 (GIỮ 2,29; run 1
  invalid — xem §9)**.
- Delay thực tế (shaky720): run 1 233–500 ms, run 2 233–367 ms (đích
  233 ms) — lượng tử hoá theo tick thưa (xem §6d). Ngoại lệ: shaky1080
  run 2 delayMs 833 ms (chỉ 5 mẫu quỹ đạo — xem §6e).

## 5. Test đơn vị + hồi quy + build

- `stabilizePreview249P1.test.ts`: **7/7 PASS** (mới — rawAtTime /
  smoothedTime / correctionTime = smoothed − raw / selectDelayedEntry /
  stabilizeShiftZoomFor / estimator 128×72 / hằng delay).
- `stabilizePreview245P1.test.ts`: **15/15 PASS** (§6 cập nhật: tỉ lệ shift
  1280 → 10, 1920 → 15 theo khổ ước lượng mới — đính chính, không phải
  hồi quy).
- `stabilizePreview246P1.test.ts`: **10/10 PASS**.
- `stabilizePreview247P1.test.ts`: **14/14 PASS**.
- `stabilizePreview248P1.test.ts`: **5/5 PASS**.
- `tsc --noEmit` (apps/web): **0 lỗi** (09:28:45Z, sau khi copy code vào repo).
- `vite build`: **PASS** (09:29:05Z, 17,75 s; chunk 1,8 MB như cũ).
- Click-test 249 (`clicktest-enhance-preview249-pipe.mjs`): **8/8 PASS**
  (09:30:35Z; B2 xác nhận delayMs=0, displayedFrame=60 trên khung pause —
  ring chưa có khung cũ nên không delay, đúng thiết kế).

## 6. (1) Chẩn đoán sâu cấp trajectory — 2 run (`exp-traj249.py`)

Log quỹ đạo thật từng tick (playId tách từng lượt phát) đối chiếu GT
gen-245 seed 7 + `.trf` vidstab (cross-check: mean|GT+trf| = 0,00px cả
2 run — `.trf` tái sinh khớp GT tuyệt đối; GT đúng). Số liệu gộp 2 run
(13 + 15 snapshot rung; xem `exp-traj249-results.json` từng run).

### (a) Sai số estimator live ≈ 2× offline — nhãn frame lệch ngẫu nhiên ±1

- Offline (fixture, §3): mean |err| 0,29–0,40px/khổ ước lượng, max ≤0,64.
- Live (từng tick vs GT delta tại đúng gap đã vẽ): run 1 mean 0,71–1,16,
  max 1,12–2,69; run 2 mean 0,60–1,13, max 1,32–2,66 (shaky720).
- Kiểm giả thuyết lệch nhãn hệ thống ±1 frame: dịch toàn bộ gap ±1
  KHÔNG cải thiện (vd run 1 stab10-t2: −1 → 1,767; 0 → 1,560; +1 → 1,660
  L1) — không có offset hệ thống.
- Kiểm từng tick lấy shift tốt nhất (−1/0/+1): sai số rơi về đúng mức
  offline — run 1: 1,560 → 0,667 (stab10-t2), 1,054 → 0,646 (stab21-t3),
  1,406 → 0,681 (bal-t2), 1,275 → 0,760 (stab10-t3); run 2: 0,961 →
  0,643 (stab10-t2), 1,058 → 0,569 (stab21-t3), 1,044 → 0,522 (bal-t3).
  Histogram shift tốt nhất rải đều −1/0/+1 (vd run 1 stab10-t2: 5/5/5;
  run 2 stab21-t3: −1:8/0:21/+1:23) — **nhãn lệch NGẪU NHIÊN từng tick,
  không lệch hệ thống. Phát hiện lặp lại ở cả 2 run (6 snapshot).**
- **Nguyên nhân gốc (đã xác định trên code):** `frameIdx =
  videoFrameIndex(srcEl.currentTime)` đọc ở ĐẦU tick (`preview.tsx`
  ~5023; `videoFrameIndex` = floor((t+1µs)·fps)) — nhưng video element
  VẪN PHÁT trong lúc tick làm việc (denoise/estimate/canvas), nên khung
  THẬT SỰ được `drawImage` vào estimator thường mới hơn nhãn 0/+1 frame,
  ngẫu nhiên từng tick. Estimator gán delta cho sai cặp frame → sai số
  ~0,5–1px/khổ ước lượng mỗi tick.
- **Hướng sửa (nợ đợt sau, chưa làm đợt này):** nhãn theo metadata
  `requestVideoFrameCallback` (mediaTime) của đúng khung đã vẽ — hạ tầng
  rVFC/pump đã có sẵn trong code (xem `previewEngine.ts` ~1980–2014) —
  hoặc đọc currentTime sát ngay trước `drawImage` của estimator. Cần
  kiểm chứng bằng probe sau khi sửa (sai số live phải về ~0,3–0,4).

### (b) Drift tích lũy — hậu quả của (a)

- Vị trí thô tích lũy lệch GT: run 1 mean 3,3–23,0px720, max tới 50;
  run 2 mean 3,8–17,2px720, max tới 39. Drift là random-walk của sai số
  từng tick — quỹ đạo không có neo tuyệt đối (chỉ có delta tương đối).
- **Khung tĩnh (run 2, n=42): estimator "ảo giác" chuyển động** —
  delta GT thật = (0,0) nhưng estimator báo mean 0,992px, max 2,61px mỗi
  tick; drift mean (25,29; 15,64), max (40; 40)px720. Nguyên nhân: texture
  lưới tuần hoàn của fixture tĩnh làm SAD có nhiều cực tiểu gần bằng nhau
  (lệch 1 chu kỳ lưới ≈ bằng nhau) + nhiễu nén H.264 theo frame. Nhưng
  **MAE tĩnh vẫn 2,29**: drift là common-mode — smoothed bám theo raw
  đã drift nên correction (smoothed−raw) vẫn nhỏ, zoom giữ 1. Drift chỉ
  hại khi nó làm méo HÌNH DẠNG quỹ đạo (trên footage rung), không phải
  độ lệch tuyệt đối.

### (c) Correction preview vs vidstab có tâm — vẫn lệch ~10px720

- Correction nhân quả (đã delay) vs boxcar21 có tâm trên GT: run 1
  8,6–14,1px720 (Gauss σ=5: 5,8–12,7); run 2 8,6–14,9 (Gauss 8,4–14,2).
  Tại đúng khung hiển thị (applied vs centered): run 1 5,95–15,35; run 2
  5,66–13,28 (tốt nhất stab21 run 2: 5,71–8,33; tệ nhất stab6 run 1:
  13,28). Delay 7f chưa đưa lệch về ~0 vì (a)+(b) vẫn chi phối.
- Zoom snapshot 1,020–1,041 (fix-zoom theo max |correction| tới nay) —
  ổn định, không phải nguồn lệch chính.

### (d) Lượng tử hoá delay — nguồn lệch thứ hai

- delayMs thực tế từng snapshot: 233/267/300/333/367/400/500 ms (đích
  233 ms). Pick lấy entry mới nhất ≤ now−233 ms; tick thưa 100–300 ms
  nên khung hiển thị trễ thêm tới +267 ms (+8 frame). Shift áp =
  smoothed(now) − raw(khung trễ) khi đó là correction có tâm của khung
  trễ +8f — lệch pha ngược. Hướng sửa: pick entry GẦN NHẤT với
  now−233 ms (thay vì mới nhất ≤ đích) — pixels vẫn là khung thật gần
  đích nhất, sai số còn ±½ tick thay vì 0–1 tick.

### (e) 1080p tệ hơn hẳn — estimator không theo kịp downscale 15×

- shaky1080/bal: run 1 est_err mean 2,93 (max 5,16), drift mean
  (34,6; 22,3) max (70; 50), applied-vs-centered 14,21px720;
  run 2 còn tệ hơn: est_err mean **5,08** (max 8,68), drift mean
  (24,8; 22,8) max (70; 46), applied-vs-centered **42,67**px720,
  delayMs 833 ms (chỉ 5 mẫu quỹ đạo, attempt 2 mới valid). MAE 21,92 /
  21,15 — tệ ổn định cả 2 run (248: ~16,5).
- Cùng sai số px/khổ ước lượng quy ra px màn hình lớn hơn 1,5× ở 1080p
  (downscale 15× vs 10×), cộng nhãn jitter ±1 frame (chuyển động mỗi
  frame lớn hơn) — estimator 128×72 không đủ cho 1080p. Hướng sửa: khổ
  ước lượng theo độ phân giải nguồn (giữ tỉ lệ downscale ~10×: vd
  192×108 @1080p) hoặc radius/block riêng cho 1080p.

## 7. (2)/(3) Delay + FPS — 2 run

- **Delay:** triển khai xong (ring 10 khung, ~47 MB @1449×815) + đo lại
  MAE (§4). Delay đích 233 ms, thực tế 233–500 ms (lượng tử hoá tick —
  §6d). **Kết quả: stab21 ĐẠT ≤15 pooled (14,05); stab10 −1,9; stab15
  −0,8; bal +2,4 (outlier, xem §4).** Delay thắng khi W khớp (stab21),
  chưa đủ một mình đưa mọi variant về đích vì (a)+(b) còn chi phối.
- **FPS paints/s (4 s phát, shaky720 720p):**
  - Run 1 (máy tải nặng): off 19,84 (playhead-fps 19,11) / stab10 11,48
    (10,74) / bal 2,74 (2,52) → **stab/off 0,58×, bal/off 0,14×**.
  - Run 2 (yên hơn): off 17,75 (17,75) / stab10 11,87 (11,87) /
    bal 9,44 (9,44) → **stab/off 0,67×, bal/off 0,53×**.
  - 248: run 1 0,56×/0,23×; run 2 0,64×/0,47×. Mục tiêu ≥1,00×
    KHÔNG ĐẠT ở cả 2 run.
- **So sánh đúng chế độ tải:** tỉ lệ stab/off 0,58–0,67× khớp khoảng
  248 (0,56–0,64×) — delay + khổ 128×72 không làm FPS tệ hơn, cũng
  không cải thiện. Bal sụp 0,14× run 1 là nhiễu tải (248 run 1 bal cũng
  0,23×, rfMean 140 ms — y hệt; máy yên bal 0,47–0,53×).
- **Tracking (StabilizeProfile):** run 1 stab10 15,5 ms/lần (n=47), bal
  22,58 (n=13); run 2 stab10 17,92 (n=60), bal 15,51 (n=52). 248: stab
  18,23 (run 1 tải nặng) / 11,97 (run 2 yên); bal 42,59 / 11,81.
  **Khổ 128×72 KHÔNG giảm thời gian tracking đo được** — chi phí nằm ở
  drawImage 1280×720→128×72 + getImageData + luma + tải máy, không phải
  block-search (36% pixel ít hơn không thấy trên số đo; tải dao động
  ±50% giữa các run). RenderFrame ms/tick: run 1 off 7,69 (median 5,8)
  / stab 37,7 (27,4) / bal 140,91 (135,9); run 2 off 16,45 (12,8) /
  stab 42,55 (38,6) / bal 69,08 (65,2) — bal do blur denoise dưới Xvfb
  software-rendering, nhạy tải nhất.
- **Kết luận (3):** giảm khổ ước lượng giữ nguyên độ chính xác (§3) nhưng
  KHÔNG đem lại FPS — muốn FPS ≥1,00× phải giảm chi phí cố định
  (drawImage/getImageData/luma, offscreen enhance) hoặc bỏ tracking
  khỏi đường nóng, không phải thu nhỏ block-search.

## 8. Tái kiểm denoise/deinterlace — 2 run (seek @2,0s, xác định)

- noisy720/d05: MAE **5,2311** cả 2 run (248: 5,2311 — trùng tuyệt đối).
- interlaced720/deint0: MAE **2,4000** cả 2 run (248: 2,4000 — trùng).
- comb720/deint-d05: MAE **5,9243** cả 2 run (248 run 1: 5,9243 — trùng;
  run 2 248: 6,4009 — dao động run).
- noisy1080/d05: MAE **4,7582** cả 2 run (248: 4,7582 — trùng).
- Bob field: tap=true ở cả deint0 và comb cả 2 run (cửa sổ 2560×1440,
  drawScaleY ≥ 0,9); **bob field KHÔNG lật ở cả 2 run** (nợ P2-249 ở 248:
  không tái diễn đợt này).
- Các snapshot seek là xác định (cùng MAE tới 4 chữ số thập phân qua các
  đợt) vì khung seek cố định — khác snapshot played (dao động theo tick).

## 9. Độ nhiễu của harness — 2 run

- Validity: run 1 19/20 valid (static invalid, tracked 1 sau 3 lần phát
  lại); run 2 20/20 valid (static valid ngay attempt 1, tracked=42).
  Attempts: run 1: 17×1, 2×2 (stab21-t3, bal-t3), 1×3 (static); run 2:
  16×1, 4×2 (stab10-t1, stab15-t1/t3, shaky1080/bal). 248 run 1: 20/20;
  248 run 2: 18/20 (stab15-t1/t2 invalid) — static invalid lật qua lại
  giữa các run (248 run 1 static VALID với attempt 2 tracked=54) nên
  **không phải hồi quy 249, là nhiễu thời gian**: quỹ đạo seed lại khi
  tick thưa làm gap frame > 60 hoặc frameIdx đi lùi (seek), và snapshot
  rơi đúng sau lần seed cuối thì tracked=1.
- Snapshot played không stabilize (`none`): MAE run 1 14,75 / run 2 1,94
  (248 cả 2 run 2,43) — compare dùng raw.ct trong khi canvas hiển thị
  khung ĐÃ VẼ cuối (lệch tới 1 tick). Các variant stabilize không bị
  (displayedFrameIdx từ hook là khung vẽ thật). Nợ harness: ghi frameIdx
  đã vẽ cho cả snapshot không stabilize (hoặc so tại frameIdx của hook
  khi có).
- FPS paints/s nhạy tải mạnh: off 19,02→30,22 paints/s giữa 2 run 248
  (1,6×); bal rfMean 44→140 ms theo tải. So FPS phải so cùng chế độ tải
  (xem §7), không so tuyệt đối.
- MAE trong-variant dao động ±2–6 (248: ±4,5) — pooled 2 run mới kết luận
  được; 1 run không đủ (vd bal-t2: 19,59 run 1 vs 25,41 run 2).

## 10. Tự báo gate DECODE/W1 (bài học F-248-P1-1/2/3 — báo ĐẦY ĐỦ)

Kiểm gate trực tiếp (exit code của `gate249.sh`, không qua pipe) TRƯỚC
mỗi lần ghi; kiểm lại ngay trước khi ghi file lớn/dài.

- Cửa DECODE #1 (P3-249 smoke S1, 08:46:05Z → ~08:49:07Z): P1-249 KHÔNG
  ghi gì vào repo-1/hidden_files trong cửa này — mọi sửa code đợt này soạn
  trong /tmp/round249-p1/work/ (bản copy) trong lúc cửa mở, chỉ copy vào
  repo sau khi gate CLEAR (xem dưới). File thí nghiệm tạm
  `stabilizePreview249P1.exp.test.ts` ghi vào repo lúc 08:44:14Z (gate
  CLEAR) và ĐÃ XÓA sau khi chạy (xem §12 — không stage).
- Cửa DECODE #2 (P3-249 driver D1, 08:49:12Z → 09:25:50Z — marker
  DECODE-MEASURING do driver-249 giữ; 4 pass long/normal-a/b/c, exit 0):
  P1-249 KHÔNG ghi gì vào repo-1/hidden_files trong cửa này. Mọi công việc
  trong cửa: thí nghiệm offline (ghi /tmp), soạn code + harness + khung
  LIMITS (ghi /tmp/round249-p1/work/), phân tích (đọc).
- Gate CLEAR 09:27:35Z (xác nhận 09:27:40Z, exit 0). Copy code vào repo
  09:27:42Z (6 file + xóa file tạm — md5 sau copy: stabilizePreview
  208a2a98, enhancePreview bee9f5b4, preview b4264010; không đổi tới lúc
  nộp — kiểm lại trước khi viết LIMITS); copy harness sang
  hidden_files/round249-p1/ 09:27:49Z (gate CLEAR lại ngay trước copy).
- 09:28:45–09:30:35Z: tsc, vite build (ghi dist/ — không stage), 5 test
  suite (bundle ra /tmp), click-test (ghi vite.q1.config.mjs ra
  /tmp/round249-p1 + scratch hidden_files/round249-p1/headed) — gate
  CLEAR suốt (không có marker nào lên; click-test exit 0).
- Probe run 1: 09:30:46–09:44:07Z dưới run-heavy249.sh + watch-flag249.sh;
  watcher KHÔNG ghi FLAG-HIEN nào (probe-run1.log không được tạo — chỉ
  tạo khi có flag); probe tự kiểm marker trước mỗi lần ghi
  (writeFileChecked) và exit 0. Compare + exp-traj249 run 1: 09:45:57–
  09:46:32Z, gate CLEAR lúc bắt đầu (09:45:57Z).
- `mv headed-parity → headed-parity-run1`: 09:48:19Z, gate CLEAR ngay
  trước mv. Probe run 2: bắt đầu 09:48:21Z (gate CLEAR), dưới
  run-heavy249.sh + watcher.
- **Probe run 2 BỊ GIẾT (SIGTERM) ~09:58:14–35Z** — exec session báo
  exitSignal 15 sau 593 s; chrome log ghi zygote broken pipe 09:58:14;
  lúc đó probe đã xong 13 snapshot rung (tới bal-t2) nhưng chưa có
  manifest (ghi cuối run) nên 13 file .rgb partial KHÔNG dùng được
  (thiếu hook/validity) — ĐÃ XÓA (gate CLEAR 09:59:26Z). Nguyên nhân
  chưa xác định: trùng thời điểm phiên subagent bị compact (handoff
  16:58:35 +07) — nghi runtime dọn tiến trình nền khi restructure phiên,
  KHÔNG phải lệnh dừng của parent (không có message dừng; không có marker
  DECODE/W1 nào lên trong lúc chạy — watcher không ghi FLAG-HIEN).
  **Cùng lúc /tmp/round249-p1/ bị dọn sạch** (khung LIMITS đã soạn +
  GT + .trf + frame trích + bundle test mất hết; chỉ còn tmp/ và
  vite.p1.config.mjs). GT + .trf đã tái sinh xác định (cùng code gen
  seed 7 + ffmpeg vidstabdetect) và cross-check lại 0,00px — khớp bản
  gốc; LIMITS này viết lại từ số đã ghi trong phiên (manifest/compare/
  exp-traj trong hidden_files còn nguyên, không mất).
- Probe run 2b (chạy lại): 09:59:28–10:12:10Z, 22/22 pass, exit 0;
  watcher KHÔNG ghi FLAG-HIEN (probe-run2b.log không được tạo). Compare
  run 2b: 10:12:21–10:12:54Z, gate CLEAR lúc bắt đầu. exp-traj run 2b:
  ~10:13Z (ghi vào headed-parity/, gate CLEAR — GT/.trf tái sinh đã
  kiểm chứng 0,00px).
- Viết 3 cờ nộp: LIMITS này (gate CLEAR 10:14:14Z, kiểm lại ngay trước
  khi ghi), `.done` + paths file (gate CLEAR lại trước mỗi lần ghi —
  xem thời gian trong report cuối).

## 11. Nợ còn lại + hướng tiếp (đề xuất — parent quyết)

1. **Nhãn frame theo rVFC (ƯU TIÊN CAO — phát hiện chính đợt này, §6a):**
   nhãn estimator theo metadata `requestVideoFrameCallback` (mediaTime)
   của đúng khung đã vẽ (hoặc đọc currentTime sát trước drawImage của
   estimator) để khử jitter ±1 frame; kiểm chứng: sai số estimator live
   phải về ~0,3–0,4px/khổ ước lượng (mức offline) và drift phải giảm rõ.
   Dự kiến tác động lớn nhất tới MAE (drift 5–35px720 hiện là nguồn lệch
   chính; correction lệch vidstab ~10px720).
2. **Pick khung delay gần nhất đích (thay vì mới nhất ≤ đích, §6d):**
   giảm lệch pha do lượng tử hoá tick (delay thực 233–500 ms → ~233±½
   tick). Rẻ (đổi 1 hàm pick), làm cùng đợt với (1).
3. **Khổ ước lượng theo độ phân giải nguồn (§6e):** 1080p cần downscale
   ~10× (vd 192×108) thay vì 128×72 cố định — estimator 1080p hiện sai
   3–5px/tick, applied lệch tới 43px, MAE ~21,5 ổn định cả 2 run.
4. **FPS ≥1,00× vẫn xa (§7):** tracking 128×72 không cải thiện — hướng
   tiếp phải giảm chi phí cố định (drawImage/getImageData/luma, offscreen
   enhance, blur denoise dưới Xvfb) hoặc tách tracking khỏi đường nóng
   (vd ước lượng trên worker / thưa tick). Nợ đứng từ 247.
5. **Harness:** snapshot played không stabilize ghi frameIdx đã vẽ
   (hiện compare dùng raw.ct → MAE `none` nhảy 1,94↔14,75 theo may rủi
   tick); validity gate của static quá mong manh (seed lại khi tick thưa
   → tracked=1; nới ngưỡng gap > 60 frame hoặc giữ quỹ đạo qua lần seed
   cuối trước snapshot).
6. **Bal FPS sụp dưới tải** (denoise blur software-rendering): nợ đo
   riêng chi phí blur vs tracking dưới tải; có thể cần blur rẻ hơn
   (downscale-blur-upscale) cho preview.
7. **Bal MAE tệ hơn sau delay (+2,4 pooled):** cần thêm run để xác định
   là hệ thống (delay 7f không hợp W=0,33 s?) hay outlier (bal-t2 run 2
   25,41); nếu hệ thống, cân nhắc delay theo W (vd delay ≈ W/2 thay vì
   cố định 7f).
8. **MAE ≤15,00 mới đạt 1/4 variant** (stab21 14,05) — sau khi sửa
   (1)+(2), đo lại pooled 2 run mới kết luận được delay có thắng toàn diện
   không.

## 12. File stage (8 entry — xem paths file)

- `apps/web/src/lib/stabilizePreview.ts` (delay + rawAtTime/smoothedTime +
  selectDelayedEntry + stabilizeShiftZoomFor + khổ 128×72)
- `apps/web/src/lib/stabilizePreview249P1.test.ts` (7 test mới)
- `apps/web/src/lib/stabilizePreview245P1.test.ts` (§6 cập nhật tỉ lệ shift
  theo khổ mới)
- `apps/web/src/lib/enhancePreview.ts` (5 field hook delay/playId)
- `apps/web/src/preview.tsx` (ring delay + log quỹ đạo + hook delay +
  enhancePreviewSource force)
- `apps/web/scripts/clicktest-enhance-preview249-pipe.mjs` (copy từ 248,
  B2 thêm assert delayMs 0)
- `docs/PHASE9_ROUND249_P1_LIMITS.md` (file này)
- `docs/PHASE9_ROUND249_P1_LIMITS.md.done` (0 B)

KHÔNG stage: `dist/`, `hidden_files/` (probe/compare/exp scripts,
snapshot `.rgb`, kết quả probe/compare run 1 + run 2b, log chạy),
`/tmp/round249-p1/` (GT + .trf tái sinh, frame trích đã mất khi /tmp bị
dọn — tái sinh được xác định từ fixture + code gen seed 7),
`stabilizePreview249P1.exp.test.ts` (file tạm — ĐÃ XÓA sau khi chạy).
