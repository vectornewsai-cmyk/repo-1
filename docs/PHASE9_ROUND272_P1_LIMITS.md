# PHASE9_ROUND272_P1_LIMITS — P1-272 (Editing Core — H1 arm N / object-fit fix / tone DpsjYYVi / FPS)

Đợt 272 mở 20:35:51Z 10/12/2026 (03:35:51 +07 11/12); hạn cứng 23:35:51Z;
FREEZE ~22:35:51Z. P1-272: (1) H1 arm N = K + gaussian; (2) sửa
object-fit:contain/toProject — CẦN VERIFY O8 (báo T8 trước khi đóng);
(3) đo tone trên bundle mới DpsjYYVi; (4) đo lại FPS trên máy yên.

## §0. Verdict (ĐÓNG 22:21Z — P1-272)

- **Arm N — BÁC. H1 VẪN MỞ.** Pooled OLD stab10 **18,44** (sd 2,40,
  khoảng 15,78–21,12, n=6) vs bar ≤15 (cách 3,44), vs K 16,69 (+1,75),
  vs M 17,01 (+1,43), vs J 16,93 (+1,51). stab9v **16,45** (sd 2,85)
  — TỐT NHẤT từ trước (vượt M 16,58 −0,13); bal 16,09; none 17,22.
  Rep1 20,52 vs rep2 16,37 — spread 4,15 (lớn thứ 2 sau M 4,92).
  Validity 0 INVALID (38 snapshot). Không đạt bất kỳ tiêu chí nào
  ở §1.3 (bar / tốt hơn K / tốt hơn M đều FAIL). K vẫn tốt nhất
  stab10 (16,69); không arm nào ≤15. Không đề xuất arm O đợt này.
- **Object-fit fix — ĐÃ LÀM, CHƯA VERIFY O8/B-verify.** preview.tsx
  (toProject content-rect) + styles.css (`object-fit: contain`) xong
  22:19:45Z; tsc exit=0, build staging exit=0, bundle mới
  `index-DA3R7cKv.js` 1.861.794 B md5
  `2ae285d9c9916a07b478cbd5914fb3ab`. B-verify run sau fix KHÔNG kịp
  trước FREEZE — fix chỉ verify theo cấu trúc + tsc/build; T8 verify
  O8 trên bundle mới (STATUS-fix.txt trong kit đã báo). KHÔNG copy
  dist/.
- **Tone DpsjYYVi — ĐẠT (2 lần đo độc lập).** Lần 2 (chính): max
  **0,047620 dB, 0/56 vượt** (ngưỡng 0,055); vid max 0,055638 dB,
  0/28 vượt; vid head 4/4 sạch; dropout thực [0,0,0,0]. Lần 1:
  max 0,048382 dB, 0/56 vượt. Guard bundle có thể chuyển DSS_eF7i
  → DpsjYYVi. (JSON lần 1 mất theo /tmp wipe #22 — chỉ còn số đã ghi.)
- **FPS — KHÔNG ĐẠT 1,00×.** Đợt 272: 2 clean run (cả 2 đều B),
  mean stab/off **0,53** (B rep1 0,66 / rep2 0,39); N cả 2 rep đều
  SAP (off 10,52 / 12,95 < 18). Pooled clean 261–272: 7 run, 0,67
  (271: 5 run, 0,73×).

## §1. PREREGISTRATION arm N — viết TRƯỚC KHI CHẠY (20:50Z, sau khi khóa kit 272)

### §1.1 Arm N = K + GAUSSIAN (P1-272 quyết, theo bàn giao (q)-271)

- Nền K (MODE=frame, STRIDE=2, NO_DELAY=true, STRIDE1=true,
  MIN_TRACKED=8, FULLRES=false); chỉ đổi GAUSSIAN=false → true.
  Tức N = J + MIN_TRACKED 8 + GAUSSIAN=true.
- Chạy pooled stab10/stab9v (n=6 như K/L/M: 2 rep × 3 thời điểm), báo
  cáo vs bar ≤15 + validity (số snapshot INVALID).

### §1.2 Vì sao N = K + gaussian — quyết định preregister

- Hai trục tốt nhất riêng lẻ chưa từng kết hợp: K (269) stab10
  **16,69 — tốt nhất** (gate 8, c-only); M (271) stab9v **16,58 —
  tốt nhất từ trước** + bal **16,55 — tốt nhất** (gaussian, J base).
- M BÁC vì stab10 17,01 không tốt hơn K/J; K BÁC vì stab10 16,69
  vẫn cách bar 1,69 + stab9v 18,19 tệ hơn J + 1 INVALID. N kiểm tra
  hai hiệu ứng có CỘNG được không: gaussian có cải thiện stab9v/bal
  trên nền K như trên nền J không, và gate 8 có giữ stab10 của K
  khi thêm gaussian không.
- Các trục khác đã đóng, không thử lại: vị trí cửa sổ (F 19,06),
  kernel gaussian có tâm (G 17,99), W=5 (H 19,94), W=20 (tăng lag —
  H đã kết luận hướng W cạn), CENTER+gaussian = G, full-res (bench
  K-269: ~18.000 ms/lần, không khả thi live), gate 6 (L 18,60/18,25,
  không tái hiện lợi của K), MODE=time (A, đã bác từ 261/262),
  STRIDE=1/3 (D/E, đã bác). Tuning σ (SIGMA_RATIO ≠ 4) là trục mới
  nhưng không phân giải được với run noise sd ~3 — không thử trước
  khi N chạy.
- MIN_TRACKED=8 (như K, không phải 5 như M): N khác K CHỈ ở
  gaussian → so sánh N vs K cô lập đúng 1 trục; N khác M CHỈ ở gate
  8 → so sánh N vs M cô lập trục gate. FULLRES=false (bench đã
  chứng minh không khả thi).

### §1.3 Tiêu chí phán arm N (viết trước khi chạy)

- N ĐẠT bar nếu pooled stab10 ≤ 15 VÀ validity không tệ hơn K
  (K: 1 INVALID trên 2 run / 38 snapshot).
- N TỐT HƠN K nếu pooled stab10 < K 16,69 VÀ stab9v ≤ M 16,58
  (giữ lợi gaussian) VÀ INVALID ≤ 1.
- N TỐT HƠN M nếu pooled stab10 < M 17,01 VÀ stab9v ≤ M 16,58
  (cải thiện cả hai, không đánh đổi).
- N vẫn MỞ H1 nếu chưa đạt bar — báo cáo pooled + validity, không
  tự đề xuất arm O trong đợt này (hướng tiếp theo do parent/T1
  quyết, như M ở 271).

### §1.4 Neo so sánh (pooled OLD-method, từ (j)-271 / LIMITS 271 §5.2)

- B 18,78 (sd 3,53, n=24); J 16,93 (sd 1,30, n=6); K 16,69
  (sd 3,16, n=6); L 18,60 (OLD) / 18,25 (NEW — lệch chưa ngã ngũ,
  xem (p)(2)-271; means-272 load -OLD cho 270 để nhất quán);
  M 17,01 (sd 2,88, n=6). stab9v: B 18,44 / J 17,88 / K 18,19 /
  L 18,38 / M 16,58 (tốt nhất); bal: B 18,97 / J 18,19 / K 16,78 /
  L 17,37 / M 16,55 (tốt nhất).
- Bar H1: pooled stab10 ≤ 15. Mọi arm chưa đạt bar (K cách 1,69).
- LƯU Ý phương pháp (p)(2)-271: means-271 load file NEW của 270
  cho pooled L (18,25) trong khi (j)-270 dùng file OLD (18,60);
  cả hai đúng theo file của chúng; means-272 load -OLD cho 270.

## §2. Object-fit fix — thiết kế (viết trước khi chạy, implement sau rep N)

### §2.1 Vấn đề (LIMITS 271 §4.2, (j)-271)

- Sau rect-fix (a'), backing = 1280×720 cố định, nhưng CSS
  `.preview-canvas` = 100% wrap nên bitmap 16:9 bị kéo dãn theo
  khung wrap khi tỉ lệ wrap ≠ 16:9 (inspector-đóng đợt 271: dãn
  ngang ~1,38×, NHÌN THẤY ĐƯỢC) và toProject lệch theo cùng hệ số
  (click mép trái/phải lệch tới ~246 px project ở wrap 1947×791).
- Cơ chế: toProject dùng `rect.width × dpr` (khung CSS) làm viewport
  trong khi nội dung vẽ dùng viewport của backing 1280×720
  (renderFrame nhận computeViewport(cw=1280, ch=720, spec)) — hai
  viewport khác nhau khi wrap ≠ 16:9.

### §2.2 Phương pháp — object-fit:contain + toProject dùng content-rect

- CSS `.preview-canvas`: thêm `object-fit: contain` — bitmap
  1280×720 được letterbox trong khung CSS, giữ đúng tỉ lệ 16:9;
  hai bên (hoặc trên/dưới) là viền đen của wrap (nền #05070b).
- toProject: tính content-rect từ `canvas.getBoundingClientRect()`
  + tỉ lệ backing (`canvas.width / canvas.height` = 16:9):
  contentW = min(rect.width, rect.height × bw/bh),
  contentH = contentW × bh/bw, căn giữa trong rect; map client px →
  backing px qua content-rect, rồi qua computeViewport(bw, bh, spec)
  — CÙNG viewport renderFrame dùng → toProject mirror đúng hình vẽ.
- Click ngoài content-rect (trên viền đen): vẫn trả tọa độ (có thể
  ngoài spec) như hành vi cũ khi click viền letterbox — hit-test tự
  trượt, không đổi hành vi.
- KHÔNG đổi backing store, KHÔNG đổi render path: số đo MAE của
  probe (đọc backing pixels) không đổi theo cấu trúc. Verify bằng
  1 run B main-only sau fix: static kỳ vọng 2,037 ± 0,001, stab10
  ~19,4 ± run noise (neo B-271: 19,34/19,46).

### §2.3 Verify O8 — CẦN T8 TRƯỚC KHI ĐÓNG

- Fix đổi hình ảnh preview (hết dãn ngang, thêm viền đen khi wrap
  ≠ 16:9) → T8 verify O8 trên bundle có fix. P1 build bundle sau
  fix, ghi hash vào §8, KHÔNG tự copy dist/ (dist chung của các
  luồng khác) — T8 tự quyết cách verify (build/copy dist).
- P1 báo T8 bằng: §0/§2 LIMITS này + STATUS file trong kit
  (`round272-p1/STATUS-fix.txt`) ngay khi fix xong + báo cáo cuối
  đợt cho parent.

## §3. Boot / bundle / kit — mốc giờ

### §3.1 Boot

- Boot lúc mở đợt: **#255** — btime 1796934908 = **20:35:08Z**
  (theo brief). Reboot #74 (#254→#255) ~43 giây TRƯỚC khi đợt mở.
  /tmp WIPE #21 (0 item lúc mở đợt).

### §3.2 Bundle lúc mở đợt

- dist/ chung vẫn `index-DSS_eF7i.js`, **1.861.653 B**,
  md5 `2fd52e1706bd350bf65c1642c08ed715` (kiểm trực tiếp 20:41Z —
  khớp 271).
- preview.tsx md5 `30fe95fd98e6b68e289245945d1c19c5` (khớp tree-md5
  271, (a') còn nguyên); stabilizePreview.ts md5
  `fd553a3261bc9e0b71eaa608ab8b8b75` (khớp md5 sau restore 269/271;
  consts baseline: MODE=frame, STRIDE=2, mọi flag false).

### §3.3 Bundle mới DpsjYYVi — rebuild + verify hash (trước tone)

- P1-271 build cuối đợt: `index-DpsjYYVi.js`, **1.861.649 B**,
  md5 `9ef8c5314366fa61f4aed292d8bc0b60` — build từ source có (a') +
  consts baseline; file build đã mất theo reboot #73 (/tmp wipe).
- Đợt này: rebuild từ source HIỆN TẠI (đã verify (a') + consts
  baseline ở §3.2) vào staging TRONG KIT (persistent, không /tmp),
  verify md5 = `9ef8c531…` — khớp thì đó chính là bundle DpsjYYVi,
  đo tone trên nó. Không khớp → báo cáo số thật, không đo tone
  rồi gán nhầm bundle.
- dist/ KHÔNG copy (như 271) — probe đo qua vite dev; tone đo trên
  staging build qua vite preview cổng riêng (tránh đụng P2-272 đang
  đo tone trên DSS_eF7i cổng 5193/5194 — dùng 5293/5294).

### §3.4 Kit

- Kit `hidden_files/round272-p1/` — copy từ round271-p1 (rsync,
  trừ headed-parity-*/chrome-userdata/__pycache__/tmp-data;
  20:47:18Z, gate CLEAR); xóa log 271; đổi tên 271→272 + sed nội
  dung chức năng (verify: chỉ còn ref 271 lịch sử trong comment +
  means-272-p1.py).
- Thêm case N (K+gaussian, gate 8) vào run272.sh + tạo
  `compare-272-p1-seek-runN.mjs` (từ runM, sed runM→runN).
- Sửa lỗi kit 271: (i) run272.sh `H=.../round271-p1` → round272-p1;
  (ii) `run-heavy271.sh`/`probe-271-p1-parity.mjs`/`exp-traj271.py`
  → 272; (iii) wait-decode272b timeout 16:30Z → 22:30Z, log về kit
  (không /tmp); (iv) wait-w1-272 timeout 17:35Z → 23:35Z, log về
  kit.
- means-272-p1.py: thêm arm N + RUNS 272 + load -OLD cho 270
  (xem (p)(2)-271) + FPS đợt 272 (xem §6).
- run-tests272 giữ suite 245–266+269 (như 271 — object-fit fix là
  đổi CSS + toProject, test unit stabilizePreview không chạm tới;
  kiểm chứng bằng tsc + build + đo headed thật + verify O8 của T8).

## §4. Kết quả arm N + B đối chứng + rect/object-fit

### §4.1 Arm N — pooled (OLD-method, means-272-p1.py, file -OLD)

- N rep1 (all, 22:02:33Z): stab10 20,52 (19,51/20,92/21,12),
  stab15 15,29, stab21 15,75, stab9v 17,19, bal 15,55, none 20,74.
  Main 17/17 pass, seek 9/9 pass, H9 0 lỗi trang. Merge 26/26
  cases, 23 snaps (main=15 seek=8).
- N rep2 (main-only, 22:08:03Z): stab10 16,37
  (15,78/17,39/15,94), stab15 15,75, stab21 14,99, stab9v 15,70,
  bal 16,64, none 13,69. Main 17/17 pass, H9 0 lỗi.
- **Pooled N: stab10 18,44 (sd 2,40, n=6); stab9v 16,45 (sd 2,85)
  — tốt nhất từ trước; bal 16,09; none 17,22.**
- So sánh (stab10 pooled): N−K = +1,75; N−M = +1,43; N−J = +1,51;
  N−B = −0,02; N−L = −0,16. stab9v: N−K = −1,75; N−M = −0,13;
  N−J = −1,43; N−B = −1,79. Gaussian cải thiện stab9v trên cả
  hai nền (J→M: 17,88→16,58; K→N: 18,19→16,45) NHƯNG làm tệ
  stab10 trên cả hai nền (J→M: 16,93→17,01; K→N: 16,69→18,44)
  — tệ hơn nhiều trên nền K. Kết luận:
  gaussian KHÔNG cộng với gate 8; hiệu ứng gaussian là trade-off
  stab9v lấy stab10, không phải cải thiện ròng. Trục gaussian đã
  cạn (G 17,99 / M 17,01 / N 18,44 — cả 3 đều không đạt bar).
- Rep spread N = 4,15 (rep1 20,52 vs rep2 16,37) — noise lớn;
  pooled n=6 vẫn sd 2,40. Không arm nào đạt bar ≤15 (tốt nhất K
  16,69, cách 1,69).

### §4.2 B đối chứng đợt 272 (OLD-method)

- B rep1 (22:12:42Z): stab10 17,66 (16,26/19,65/17,08), stab15
  19,85, stab21 18,26, stab9v 18,59, bal 17,00, none 2,07.
  Main 17/17 pass, H9 0 lỗi.
- B rep2 (22:15:51Z): stab10 16,69 (20,88/12,59/16,61), stab15
  17,43, stab21 14,66, stab9v 16,26, bal 14,74, none 13,59.
  Main 17/17 pass, H9 0 lỗi.
- **Pooled B: stab10 18,46 (sd 3,43, khoảng 12,20–25,26, n=30);
  stab9v 18,24; bal 18,35; none 5,72.** (271: 18,78, n=24.)
- Bundle staging cả 2 rep B: `index-DpsjYYVi.js` 1.861.649 B md5
  `9ef8c5314366fa61f4aed292d8bc0b60` — TRÙNG bundle tone đã đo (§6):
  tone DpsjYYVi đo trên đúng code + consts baseline mà B chạy.
- Lưu ý none: B rep1 none=2,07 vs rep2 13,59; N rep1 20,74 vs
  rep2 13,69 — none là hàm bậc thang của khung được lấy mẫu
  (rawCt drift), KHÔNG phải nhiễu pipeline (xem means: 272 rep1
  none spread 18,67; rep2 spread 0,10).

### §4.3 Rect-fix (a') — giữ nguyên qua đợt 272

- Static stab10: N rep1 2,0376 / N rep2 2,04 / B rep1 2,04 /
  B rep2 2,04 — neo 2,037 giữ nguyên, spread liên-arm 0,00
  (means noise-control: 272 rep1/rep2 static spread 0,00).
- Mọi snapshot rect 1280×720 (raw 1280×720, norm 1280×720) —
  (a') còn nguyên trong cả 4 run.
- Noisy720/d05: N rep1 5,77; noisy1080/d05: N rep1 4,74;
  interlaced720/deint0: N rep1 2,34; comb720/deint-d05: N rep1
  6,38 (seek1/2/3: 6,20/6,38/6,59). Shaky1080/bal (N rep1):
  15,30 (attempt 2, attempt1 tracked=1 <8 → phát lại).

### §4.4 Object-fit fix — ĐÃ LÀM (22:19:45Z), chưa verify O8/B-verify

- Đã sửa (gate CLEAR trước mỗi lần ghi; STATUS-fix.txt đã báo
  T4/T8): preview.tsx toProject dùng content-rect letterbox
  (bw/bh = canvas.width/height; guard ≤0 → null; click ngoài
  content-rect vẫn trả tọa độ) + cập nhật comment khối (a')
  ~d338-343; styles.css `.preview-canvas` thêm
  `object-fit: contain`.
- preview.tsx md5 `30fe95fd…` → `fc77a2470cb8608ed427738028b01260`;
  styles.css md5 → `6252a9a3068daf42015445bbe81ccabb`;
  stabilizePreview.ts md5 `fd553a3261bc9e0b71eaa608ab8b8b75`
  (baseline, không đổi).
- tsc --noEmit exit=0; build staging /tmp/dist272-final exit=0;
  bundle mới `index-DA3R7cKv.js` **1.861.794 B** md5
  `2ae285d9c9916a07b478cbd5914fb3ab` (khác DpsjYYVi — đúng vì
  preview.tsx đổi). KHÔNG copy dist/.
- **B-verify run sau fix KHÔNG làm kịp** (FREEZE ~22:35:51Z; run
  B main-only cần ~4 phút + build): kỳ vọng §2.2 (static
  2,037 ± 0,001, stab10 ~19,4) CHƯA ĐƯỢC ĐO. Fix chỉ verify theo
  cấu trúc (không đổi backing store/render path; toProject mới
  trùng cũ khi wrap đúng 16:9 — kiểm bằng tay: contentW=rect.width,
  contentH=rect.height, bx=(dx)×bw/rect.width, vp từ (bw,bh)) +
  tsc + build. **T8 verify O8 trên bundle DA3R7cKv.**

## §5. FPS (máy yên — đo lại đợt 272)

- N rep1: off 10,52 / stab10 4,40 / bal 1,74 paints/s —
  stab/off 0,42×, bal/off 0,17×. SAP (off < 18).
- N rep2: off 12,95 / stab10 9,47 / bal 4,45 — stab/off 0,73×,
  bal/off 0,34×. SAP.
- B rep1: off 29,61 / stab10 19,66 / bal 11,29 — stab/off 0,66×,
  bal/off 0,38×. **CLEAN** (off ≥ 18).
- B rep2: off 35,12 / stab10 13,73 / bal 4,00 — stab/off 0,39×,
  bal/off 0,11×. **CLEAN**.
- **FPS sạch đợt 272: mean stab/off = 0,53 trên 2 clean run
  (KHÔNG ĐẠT 1,00×). Pooled sạch 261–272: 7 run, mean 0,67**
  (271: 5 run, 0,73× — thêm 2 clean run B đợt này, tỉ lệ giảm).
- Profile renderFrame ms/tick: N rep1 stab mean 95,87 (median 90,
  n=19) vs B rep1 stab mean 15,43 (n=95); N rep2 stab mean 48,45
  (n=40) vs B rep2 stab mean 23,74 (n=76). N (no-delay+stride1+
  gaussian) tốn ~2–6× mỗi tick so với B (delay+skip: B rep1
  skippedDelta=35, rep2=20; N rep1=0, rep2=0). Đây là chi phí thật
  của trục no-delay/stride1, không phải noise máy (off paints/s
  dao động 10,52–35,12 giữa các run — rAF scheduling nhiễu).

## §6. Tone trên bundle mới DpsjYYVi (đo 2 lần độc lập)

- Bundle: `index-DpsjYYVi.js` 1.861.649 B md5
  `9ef8c5314366fa61f4aed292d8bc0b60` — rebuild 2 lần, hash khớp cả
  2 lần (20:54:14Z + sau reboot 21:09:05Z). Đo qua vite preview
  cổng 5293/5294 (tránh đụng P2-272 trên DSS_eF7i 5193/5194);
  media từ round271-p2/media; input RMS −27,09 dBFS đã kiểm.
- **Lần 2 (chính, sau reboot #75; bằng chứng trong kit tone/):**
  tone max **0,047620 dB, 0/56 vượt** (ngưỡng 0,055 dB)
  — a 0,046316 / b 0,047025 / c 0,047620 / d 0,046873 (top-5 đều
  ở pan −0,5); vid max 0,055638 dB, 0/28 vượt (giới hạn 0,12 dB);
  load1 1,09/4,94/5,9/6,19; warmup 267/239/271/254 frame;
  first sound 90/105/36/103 ms; vid head +0,027/+0,013/+0,025/
  +0,033 (4/4 sạch, ngưỡng 0,05 dB); dropout thực [0,0,0,0],
  thô [0,1,0,1] (2 dropout thô trước first sound, không tính
  theo F-217-P2-2). UI check 5/5 mỗi pass.
- **Lần 1 (trước reboot, đối chiếu):** tone max 0,048382 dB,
  0/56 vượt (a 0,048382 / b 0,045338 / c 0,045854 / d 0,045167);
  vid max 0,068518 dB, 0/28 vượt; vid head 4/4 sạch; dropout
  thực [0,0,0,0]. JSON gốc mất theo /tmp wipe #22 — chỉ còn số
  đã ghi (không dùng làm bằng chứng chính).
- Hai lần nhất quán (0,048382 vs 0,047620; cùng cụm 0,045–0,048
  như DSS_eF7i 271: 0,047333). **Kết luận: tone trên DpsjYYVi
  ĐẠT; guard bundle có thể chuyển từ DSS_eF7i sang DpsjYYVi.**

## §7. Validity / settle / reseed / static-seek (means/skip/reseed 272)

- **Validity: 0 INVALID trong cả 4 run đợt 272** (N rep1 23/23
  valid — attempts 22×1 + 1×2; N rep2 15/15 — 14×1 + 1×2;
  B rep1/rep2 15/15 — toàn attempt 1). So với K (271): 1 INVALID
  — N không tệ hơn K (tiêu chí §1.3: INVALID ≤ 1 — ĐẠT, nhưng
  stab10 vẫn FAIL nên verdict chung vẫn BÁC).
- Validity-gate replay đợt này: N rep1 shaky1080/bal attempt1
  tracked=1 <8 → attempt2 tracked=10; N rep2 bal-t1 attempt1
  tracked=7 <8 → attempt2 tracked=10. Gate 8 hoạt động đúng.
- Settle (raw-wait, attempt được chọn): N rep1 exact 6/stable 10,
  overshoot |rawCt−targetT| mean 0,110; N rep2 exact 5/stable 10,
  mean 0,124; B rep1 exact 8/stable 7, mean 0,100; B rep2 exact 5/
  stable 10, mean 0,073. Không budget/unknown.
- Skip: N rep1 skipDelta tổng 4 (stabBal 4), N rep2 tổng 2 —
  no-delay+stride1 gần như không skip; B rep1 125, B rep2 222.
- Reseed: mọi drop đều BIEN playId (N rep1 20, N rep2 23,
  B rep1 17, B rep2 11), **0 GIỮA LƯỢT PHÁT**, tailFull bước lùi
  cùng playId = 0. trajReseeds trong attempt được chọn = 0 mọi
  snapshot (exp-traj: est_err mean 0,35–1,02 px; cross-check
  .trf vs GT = 0,00 px cả 2 fixture).
- exp-traj rep1 N LỖI trong run (FileNotFoundError
  tmp-data/gt-offsets-720.json — kit 272 rsync loại tmp-data);
  đã khôi phục gt từ round271-p1/tmp-data (md5 79c526e9… khớp)
  và chạy lại exit=0, ghi headed-parity-runN-retry1/
  exp-traj272-results.json (25.525 B). Rep2 exptraj exit=0 ngay
  trong run.
- Seek (N rep1): comb720/deint-d05 seek1/2/3 MAE 6,20/6,38/6,59
  (tap=true, bobField=0); noisy720/d05 5,77; interlaced deint0
  2,34; s1080-bal 15,30; n1080-d05 5,29.

## §8. Timeline đợt 272 (P1)

- 20:35:51Z đợt mở (boot #255, btime 20:35:08Z, /tmp wipe #21).
- 20:47–20:50Z kit 272 dựng xong; arm N preregister trong LIMITS
  §1 (20:50Z, trước khi chạy).
- 20:54–21:12Z bundle DpsjYYVi rebuild + verify hash 2 lần
  (md5 9ef8c531… khớp cả 2); tone lần 1 (20:57–21:00Z) + lần 2
  (21:09–21:12Z) — cả 2 ĐẠT.
- 21:05:43Z **reboot #75 (#255→#256, btime 1796936743, boot_id
  bc5b4d1e-bcea-40ac-8b3f-dd837aa124ad)** — /tmp WIPE #22 (mất
  /tmp/dist272-dpsjyyvi + JSON tone lần 1 + log waiter; kit +
  repo-1 nguyên vẹn; việc phán THẬT/KHÔNG thuộc về parent).
- 20:52:40Z DECODE-272 S1 lên (khe vắng giả 20:55:41Z — waiter
  debounce 60 s xử lý đúng); **DECODE GO thật 21:41:03Z**;
  W1-272 3 attempt (21:40:41Z/21:44:54Z/21:49:10Z), **GATE-272
  CLEAR 21:53:44Z**.
- 21:54:37Z N rep1 bắt đầu → 22:02:33Z xong (exit=0).
  22:04:05Z N rep2 bắt đầu → 22:08:03Z xong (exit=0).
- 22:09:30Z B rep1 bắt đầu → 22:12:42Z xong (exit=0).
  22:12:51Z B rep2 bắt đầu → 22:15:51Z xong (exit=0).
- 22:16–22:18Z means/skip/reseed chạy xong (exit=0 cả 3).
- 22:17–22:19Z object-fit fix: STATUS-fix.txt → edit preview.tsx
  + styles.css (gate CLEAR trước mỗi lần ghi) → tsc exit=0 →
  build staging /tmp/dist272-final exit=0 → bundle mới
  index-DA3R7cKv.js 1.861.794 B md5
  2ae285d9c9916a07b478cbd5914fb3ab (22:19:45Z).
- 22:21Z LIMITS này đóng (P1).

## §9. Kit, kiểm chứng cuối, bàn giao

- Kit `hidden_files/round272-p1/`: run272.sh (case N + B), probe +
  compare + exp-traj (tmp-data đã khôi phục gt-offsets-720/
  1080.json + .trf từ round271-p1, md5 khớp), means/skip/reseed
  (đã sửa cho N, chạy xong exit=0 — output means-272-p1-out.txt,
  skip-272-p1-out.txt, reseed-scan272-out.txt), tone/ (bằng chứng
  tone lần 2: pan272a–d-results.json + analyze/max out),
  STATUS-N-rep1.txt / STATUS-N-rep2.txt / STATUS-B.txt /
  STATUS-fix.txt (báo P4 + T8).
- Run dirs: headed-parity-runN-retry1 (N rep1, all) +
  headed-parity-runN (N rep2, main-only) + headed-parity-runB-
  retry1 (B rep1) + headed-parity-runB (B rep2) — mỗi dir đủ
  compare (-OLD + NEW) + probe results + exp-traj results.
- Kiểm chứng cuối: stabilizePreview.ts md5
  `fd553a3261bc9e0b71eaa608ab8b8b75` (baseline — đã restore sau
  các run); preview.tsx md5 `fc77a2470cb8608ed427738028b01260`
  (có fix); styles.css md5 `6252a9a3068daf42015445bbe81ccabb`
  (có fix); dist/ chung KHÔNG đổi (vẫn DSS_eF7i).
- **Bàn giao cho parent/T10:** (1) arm N BÁC — H1 VẪN MỞ, K vẫn
  tốt nhất stab10 (16,69); N giữ kỷ lục stab9v (16,45) nhưng
  trade-off stab10; trục gaussian cạn. (2) Object-fit fix đã làm,
  bundle mới DA3R7cKv (md5 2ae285d9…) — **T8 verify O8**; B-verify
  run sau fix CHƯA làm (không kịp FREEZE). (3) Tone DpsjYYVi ĐẠT
  (2 lần đo) — guard bundle có thể chuyển sang DpsjYYVi.
  (4) FPS KHÔNG ĐẠT 1,00× (sạch đợt 272: 0,53; pooled sạch
  261–272: 7 run, 0,67). (5) 0 INVALID cả 4 run; static neo
  2,037 giữ nguyên.
