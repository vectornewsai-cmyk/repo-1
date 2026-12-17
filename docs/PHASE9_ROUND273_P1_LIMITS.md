# PHASE9_ROUND273_P1_LIMITS — P1-273 (Editing Core — H1 arm O / B-verify DA3R7cKv / tone / FPS)

Đợt 273 mở 02:35:51Z 11/12/2026 (09:35:51 +07); hạn cứng 05:35:51Z;
FREEZE ~04:35:51Z. P1-273: (1) H1 arm O = K + mid-res 256×144 (KHÁC
gaussian); (2) B-verify run sau object-fit fix trên bundle DA3R7cKv;
(3) đo tone + FPS trên máy yên.
NHÁP PREREGISTER — §1–§3 viết trong kit (round273-p1/PREREG-273.md)
TRƯỚC KHI CHẠY, copy sang docs/ này 03:03:22Z sau GATE CLEAR, trước
run đầu tiên. §4–§9 điền sau khi chạy xong.

## §0. Verdict (ĐÓNG 04:10Z — P1-273)

- **Arm O — BÁC (không đạt bar; không tốt hơn K một cách có ý nghĩa).
  H1 VẪN MỞ.** Pooled OLD stab10 **16,57** (sd 2,05, khoảng
  13,11–18,63, n=6) vs bar ≤15 (cách 1,57), vs K 16,69 (−0,12 —
  trong noise, sd ~2–3), vs M 17,01 (−0,44), vs J 16,93 (−0,36),
  vs N 18,44 (−1,87). stab9v **16,98** (sd 2,86) — tốt hơn K
  18,19 (−1,21) nhưng tệ hơn M 16,58 (+0,40) và N 16,45 (+0,53);
  bal 17,14 (tệ hơn K 16,78 / M 16,55 / N 16,09). Rep1 17,22 vs
  rep2 15,91 — spread 1,31 (nhỏ nhất trong các arm K/L/M/N).
  Validity 1 INVALID / 38 snapshot (bằng K). Không đạt bất kỳ tiêu
  chí nào ở §1.3 (bar / tốt hơn K có ý nghĩa đều FAIL). Độ phân giải
  ước lượng KHÔNG phải gốc ròng: tăng gấp đôi mật độ lấy mẫu chỉ đổi
  MAE −0,12 trong noise — trục estimator (resolution) cạn theo nghĩa
  không đạt bar. Không đề xuất arm P đợt này.
- **B-verify — ĐẠT: object-fit fix MAE-neutral.** B main-only trên
  DA3R7cKv: static **2,0375** (neo 2,037 ± 0,001 ✓), stab10
  18,77/16,30/15,21 (mean 16,76 — trong dải rep B 271–272:
  16,69–19,46). Fix không đổi MAE; T8 verify O8 trên bundle này.
- **Tone DA3R7cKv — ĐẠT (1 lần đo).** Tone max **0,046266 dB,
  0/56 vượt** (ngưỡng 0,055); vid max 0,038323 dB, 0/28 vượt;
  dropout thực [0,0,0,0]; UI 5/5. Guard bundle có thể chuyển
  DSS_eF7i → DpsjYYVi → DA3R7cKv (tone đã đo trên DA3R7cKv).
- **FPS — KHÔNG ĐẠT 1,00×.** Đợt 273: 1 clean run (B rep1),
  mean stab/off **0,41**. Pooled sạch 261–273: 8 run, 0,64
  (272: 7 run, 0,67 — thêm run B-273 0,41, tỉ lệ giảm).

## §1. PREREGISTRATION arm O — viết TRƯỚC KHI CHẠY (kit, 03:00:59Z; copy sang docs/ sau GATE CLEAR, trước run đầu)

### §1.1 Arm O = K + MID-RES 256×144 (P1-273 quyết, theo bàn giao (q)-272)

- Nền K (MODE=frame, STRIDE=2, NO_DELAY=true, STRIDE1=true,
  MIN_TRACKED=8, FULLRES=false, GAUSSIAN=false); chỉ đổi khổ ước lượng
  128×72 → 256×144, với shift 12 → 24 và block 20×18 → 40×36 (tỉ lệ
  theo khổ, CÙNG ý nghĩa vật lý: shift tối đa 120 px full-res, block
  200×180 full-res). Chỉ đổi mật độ lấy mẫu — lượng tử hoá 10 px →
  5 px full-res. Cơ chế mới: cờ STABILIZE_MIDRES_O (mặc định false)
  trong stabilizePreview.ts — stabilizeEstimateSize() trả 256×144 khi
  O bật; stabilizeEstimateMaxShift()/stabilizeEstimateBlock() tỉ lệ
  theo khổ khi O (hoặc FULLRES_K) bật, như nhánh full-res đã có.
- Chạy pooled stab10/stab9v (n=6 như K/L/M/N: rep1 all + rep2
  main-only), báo cáo vs bar ≤15 + validity (số snapshot INVALID).

### §1.2 Vì sao O = K + mid-res — quyết định preregister

- Đây là phép thử falsify còn bỏ ngỏ từ comment cờ K-269: "nếu MAE
  rơi về ≤ 15 → độ phân giải ước lượng là gốc; nếu MAE vẫn ~17 → độ
  phân giải không phải gốc, trục estimator cạn". Full-res đã
  bench-chứng-minh KHÔNG KHẢ THI (1280×720 ≈ 18.000 ms/ước lượng);
  mid-res 256×144 là điểm giữa chưa từng thử: độ phân giải gấp đôi
  mỗi chiều, chi phí đo thật (bench-273-o, boot #258, node, 5 lần):
  128×72 median **2,3 ms** (min 2,2) vs 256×144 median **26,6 ms**
  (min 25,9) — ~11,6×, dưới budget 33 ms/frame nên chạy được
  stride-1. Cùng cặp frame: est dx=-1, dy 2 → 3, confidence 1,
  blocksUsed 5 cả hai — ước lượng nhất quán, chỉ khác lượng tử hoá.
- Trục gaussian ĐÃ CẠN (G 17,99 / M 17,01 / N 18,44): gaussian cải
  thiện stab9v trên cả hai nền (J→M: 17,88→16,58; K→N: 18,19→16,45)
  NHƯNG làm tệ stab10 trên cả hai nền (J→M: 16,93→17,01; K→N:
  16,69→18,44) — trade-off, không cộng được. Brief đợt 273 yêu cầu
  arm O KHÁC gaussian.
- Các trục khác đã đóng, không thử lại — bằng chứng loại trừ:
  MAX_SHIFT 12 → GT offsets shaky720 max |40| px full-res = 4 px
  khổ ước lượng, xa dưới ±12 → trục shift KHÔNG phải nút thắt (đo
  thật từ gt-offsets-720.json, 150 cặp). ZOOM_MAX 1,15 → zoom cần
  ~1,03–1,06 (max |shift| 40/1280) → không chạm trần. Cửa sổ làm
  mượt W đã quyết FINAL ở §14.2-247 (0,7 s). Block nhỏ hơn ở cùng
  128×72 đổi đồng thời kích thước vật lý block → không cô lập được
  trục. Tuning σ (SIGMA_RATIO ≠ 4) là trục con của gaussian → loại
  theo brief. Vị trí cửa sổ (F 19,06), W=5 (H 19,94), W=20 (lag),
  CENTER+gaussian = G, gate 6 (L 18,60/18,25), MODE=time (A),
  STRIDE=1/3 (D/E), full-res (bench ~18 s) — đều đã bác.
- Nền K (không phải J): K có stab10 tốt nhất (16,69) + gate 8 đã
  chứng minh giữ validity (N: 0 INVALID); O khác K CHỈ ở khổ ước
  lượng → so sánh O vs K cô lập đúng 1 trục. O khác N CHỈ ở
  gaussian/mid-res (N = K+gaussian, O = K+mid-res) → so sánh O vs N
  cho biết trục nào đáng theo hơn.

### §1.3 Tiêu chí phán arm O (viết trước khi chạy)

- O ĐẠT bar nếu pooled stab10 ≤ 15 VÀ validity không tệ hơn K
  (K: 1 INVALID / 38 snapshot; N: 0 INVALID) — tức INVALID ≤ 1.
- O TỐT HƠN K nếu pooled stab10 < K 16,69 VÀ stab9v ≤ K 18,19
  (không đánh đổi stab9v) VÀ INVALID ≤ 1.
- O BÁC (falsify độ phân giải) nếu pooled stab10 ≥ K 16,69 —
  độ phân giải ước lượng KHÔNG phải gốc; trục estimator cạn
  (cùng kết luận với full-res bench), H1 vẫn MỞ, hướng tiếp theo do
  parent/T1 quyết.
- O vẫn MỞ H1 nếu chưa đạt bar — báo cáo pooled + validity, không
  tự đề xuất arm P trong đợt này.

### §1.4 Neo so sánh (pooled OLD-method, từ (j)-272 / LIMITS 272 §5.2 + §4)

- B 18,46 (sd 3,43, n=30 — 272 cập nhật từ 18,78 n=24); J 16,93
  (sd 1,30, n=6); K 16,69 (sd 3,16, n=6); L 18,60 (OLD) / 18,25
  (NEW); M 17,01 (sd 2,88, n=6); N 18,44 (sd 2,40, n=6).
  stab9v: B 18,24 / J 17,88 / K 18,19 / L 18,38 / M 16,58 /
  N 16,45 (tốt nhất); bal: B 18,35 / J 18,19 / K 16,78 / L 17,37 /
  M 16,55 / N 16,09 (tốt nhất).
- Bar H1: pooled stab10 ≤ 15. Mọi arm chưa đạt bar (K cách 1,69).
- Noise-control: các slot KHÔNG phụ thuộc stride (static/noisy/
  deint/comb/seek) phải ~giống nhau liên-arm (lệch ≤ 0,5) thì
  pipeline đo mới ổn định; slot 'none' bị bác làm cổng (hàm bậc
  thang của khung lấy mẫu).

## §2. B-verify run sau object-fit fix — thiết kế (viết trước khi chạy)

### §2.1 Vấn đề (LIMITS 272 §2.2/§4.4)

- Fix 272: preview.tsx toProject dùng content-rect letterbox +
  styles.css `.preview-canvas` thêm `object-fit: contain`. Fix đổi
  hình ảnh preview (hết dãn ngang) nhưng KHÔNG đổi backing store /
  render path → số đo MAE của probe (đọc backing pixels) kỳ vọng
  KHÔNG đổi theo cấu trúc. B-verify là phép đo thật kiểm chứng kỳ
  vọng đó trên bundle có fix.

### §2.2 Phương pháp — rebuild + verify hash + run B main-only

- Rebuild từ source HIỆN TẠI (baseline consts + fix) vào staging
  TRONG KIT (không /tmp, không copy dist/): kỳ vọng bundle
  `index-DA3R7cKv.js` **1.861.794 B** md5
  `2ae285d9c9916a07b478cbd5914fb3ab` — TRÙNG bundle 272 đã build.
  Không khớp → báo cáo số thật, không gán nhầm bundle.
- dist/ lúc mở đợt đã là DA3R7cKv (kiểm trực tiếp 02:59:40Z:
  1.861.794 B, md5 2ae285d9…, mtime 02:46:21Z — lane khác copy
  trước khi W1 lên 02:50:02Z; P1 KHÔNG copy dist/).
- Run B main-only (MODE=frame, STRIDE=2, mọi flag false,
  MIN_TRACKED=5, MIDRES_O=false) trên bundle này qua run273.sh.
- Kỳ vọng preregister: static **2,037 ± 0,001** (neo cứng 272 —
  mọi run 272 đều 2,0376/2,04); stab10 trong dải rep B 271–272
  (16,69–19,46; pooled B 18,46). Ngoài dải → fix ĐÃ đổi MAE,
  báo cáo rõ, không giấu.

### §2.3 Verify O8 — T8

- T8 verify O8 trên bundle DA3R7cKv (bàn giao 272). P1 không tự
  copy dist/; STATUS-B.txt trong kit báo T8 sau khi B-verify xong.

## §3. Boot / bundle / kit — mốc giờ

### §3.1 Boot

- Boot lúc mở đợt: **#258** — btime **02:33:53Z**
  (đo trực tiếp /proc/stat, khớp brief ~02:34:1xZ); boot_id
  `2829eaa7-51b5-47e1-ab3e-5c26264d4920` (khớp brief). Reboot #77
  (#257→#258) ~2 phút TRƯỚC khi đợt mở. /tmp WIPE #24 (0 item
  lúc mở đợt) — mọi nháp viết thẳng vào kit/docs, KHÔNG /tmp.

### §3.2 Bundle lúc mở đợt

- dist/ chung đã `index-DA3R7cKv.js`, **1.861.794 B**,
  md5 `2ae285d9c9916a07b478cbd5914fb3ab` (kiểm trực tiếp 02:59:40Z —
  KHÁC 272: dist đã sang DA3R7cKv lúc 02:46:21Z, trước W1).
- preview.tsx md5 `fc77a2470cb8608ed427738028b01260` (có fix,
  khớp 272); styles.css md5 `6252a9a3068daf42015445bbe81ccabb`
  (có fix, khớp 272); stabilizePreview.ts md5
  `fd553a3261bc9e0b71eaa608ab8b8b75` (baseline 272, khớp).

### §3.3 Kit

- Kit `hidden_files/round273-p1/` — copy từ round272-p1 (rsync,
  trừ headed-parity-*/chrome-userdata/__pycache__/tone/run logs/
  STATUS/*.txt; 02:48:19Z); đổi tên 272→273 + sed nội dung
  (verify: không còn file/tham chiếu 272 sai ngữ cảnh; ref 271
  lịch sử giữ nguyên). Sửa lỗi sed quá tay: means-273-p1.py
  khôi phục lịch sử 272 (RUNS N/B, dict H272, ARMS N, docstring)
  + thêm arm O + RUNS 273; probe sửa comment nguồn gốc H/I/J
  (265/266/268).
- Thêm arm O vào run273.sh (case O + flip/verify
  STABILIZE_MIDRES_O + env P1_273_MIDRES_O + seek-runO) và
  probe-273-p1-parity.mjs (env + manifest midresO); tạo
  `compare-273-p1-seek-runO.mjs` (từ runN, sed runN→runO).
- Bench mid-res: `bench-273-o.mjs` (+ fixture 256×144 downscale
  5×5 từ 1280×720 bằng numpy, md5 fixture tự kiểm bằng tay qua
  kích thước 36.864 B) — kết quả §1.2.
- Tone: copy script từ round272-p1/tone/ (chỉ .mjs/.py, KHÔNG
  copy JSON bằng chứng 272), sed 272→273, cổng 5293/5294 (tránh
  đụng P2-273 trên 5193/5194); WEB/WDIR dời từ /tmp sang kit
  (tone/web, tone/) để sống qua reboot/wipe.
- Waiter: wait-decode273b (timeout 04:30Z, log về kit) +
  wait-w1-273 (timeout 05:35Z, log về kit).
- run-tests273 giữ suite 245–266+269 (như 272) + test-cjs dời
  về kit (không /tmp).

### §3.4 Gate lúc soạn nháp

- W1-ACTIVE HIỆN ở 3 nơi (kiểm 02:57:32Z): repo-1/W1-ACTIVE,
  hidden_files/W1-ACTIVE, round273-t4/W1-ACTIVE (mtime
  02:50:02Z; nội dung: W1-START 2026-12-11T02:54:19Z,
  tag attempt2-2829eaa7). Không có DECODE-MEASURING nào lúc đó.
  GATE-273 BLOCKED → chưa ghi repo-1 (chưa copy LIMITS này sang
  docs/, chưa sửa stabilizePreview.ts). Waiter W1 chạy nền từ
  ~03:00Z (session proc_f75cda96e807).
- Diễn biến gate sau đó: W1 GO 03:03:02Z (marker vắng 60 s liên
  tục) → copy LIMITS sang docs/ 03:03:22Z → sửa source 03:03:36Z
  → DECODE-273 lên ~03:05–03:07Z (run B 03:07:34Z bị BLOCKED đúng
  luật) → DECODE GO thật 03:41:31Z (vắng giả 2 lần 03:10:49Z/
  03:11:09Z, debounce xử lý đúng) → GATE CLEAR 03:41:47Z, chạy
  các run từ đó.

## §4. Kết quả arm O + B đối chứng + rect/object-fit

### §4.1 Arm O — pooled (OLD-method, means-273-p1.py, file -OLD)

- O rep1 (all, 03:53:23Z): stab10 17,22 (15,24/17,79/18,63),
  stab15 17,99, stab21 15,20, stab9v 16,80, bal 16,81, none 13,59.
  Main 15/15 + seek 8/8 snapshot (1 INVALID shaky1080/bal —
  xem §7). Merge 23/23 cases. Bundle staging
  `index-CLLd2B_0.js` 1.861.552 B md5
  `7eccf65e43ab2156f79ab3ca923a226a` (khác DA3R7cKv — đúng vì
  MIDRES_O=true đổi code).
- O rep2 (main-only, 03:58:35Z): stab10 15,91
  (17,80/16,83/13,11), stab15 17,59, stab21 17,95, stab9v 17,15,
  bal 17,47, none 1,95. Main 15/15 pass, H9 0 lỗi.
- **Pooled O: stab10 16,57 (sd 2,05, khoảng 13,11–18,63, n=6);
  stab9v 16,98 (sd 2,86); bal 17,14; none 7,77.**
- So sánh (stab10 pooled): O−K = −0,12; O−M = −0,44; O−J = −0,36;
  O−N = −1,87; O−B = −1,74. stab9v: O−K = −1,21; O−M = +0,40;
  O−N = +0,53; O−J = −0,90; O−B = −1,07. bal: O−K = +0,36;
  O−M = +0,59; O−N = +1,05. Mid-res cải thiện stab10 một chút
  và stab9v rõ rệt so với K (nền không gaussian), NHƯNG không đạt
  bar và không vượt M/N ở stab9v/bal — hiệu ứng nhỏ hơn noise
  liên-rep (sd 2,05; rep spread 1,31). Kết luận: độ phân giải ước
  lượng không phải nút thắt chính của MAE; trục estimator cạn.
- Rep spread O = 1,31 (rep1 17,22 vs rep2 15,91) — NHỎ NHẤT trong
  các arm K/L/M/N (K spread ~?; M 4,92; N 4,15) — mid-res ổn định
  hơn giữa các rep, nhưng mức trung bình vẫn xa bar.
- Caveat đo: settle overshoot O rep1/rep2 mean 0,204/0,196 (gấp
  ~2,4× B-273 0,085) — tick chậm (~128–173 ms) làm playhead vượt
  target nhiều hơn trước khi pause; snapshot vẫn settle
  exact/stable, 0 budget/unknown (xem §7), nhưng số đo O mang
  nhiễu settle lớn hơn các arm trước.

### §4.2 B đối chứng đợt 273 (OLD-method, bundle DA3R7cKv)

- B rep1 (main-only, 03:44:42Z): stab10 16,76
  (18,77/16,30/15,21), stab15 14,67, stab21 17,13, stab9v 16,18,
  bal 20,60, none 13,59. Main 15/15 pass, H9 0 lỗi.
  Bundle staging `index-DA3R7cKv.js` 1.861.794 B md5
  `2ae285d9c9916a07b478cbd5914fb3ab` — TRÙNG bundle tone đã đo (§6)
  và dist/ lúc mở đợt.
- **Pooled B cập nhật: stab10 18,31 (sd 3,33, khoảng 12,20–25,26,
  n=33); stab9v 18,05; bal 18,56; none 6,44.** (272: 18,46, n=30.)
  Chỉ chạy 1 rep B đợt này (không kịp rep2 trước FREEZE — B-verify
  chỉ cần 1 rep main-only theo §2.2; pooled B vẫn n=33).
- So sánh B-273 vs B-272 (cùng consts, khác bundle fix): rep
  16,76 vs 17,66/16,69 — trong dải; static 2,0375 vs 2,04 —
  fix MAE-neutral (xem §4.4).

### §4.3 Rect-fix (a') — giữ nguyên qua đợt 273

- Static stab10: O rep1 2,0371 / O rep2 2,04 / B rep1 2,0375 —
  neo 2,037 giữ nguyên, spread liên-arm 0,00 (means
  noise-control: 273 rep1/rep2 static spread 0,00).
- Mọi snapshot rect 1280×720 (raw 1280×720, norm 1280×720) —
  (a') còn nguyên trong cả 3 run.
- Noisy720/d05: O rep1 5,77 (= N rep1 5,77 — khớp tuyệt đối);
  noisy1080/d05: O rep1 4,74 (= N rep1 4,74);
  interlaced720/deint0: O rep1 2,335 (N rep1: 2,34);
  comb720/deint-d05: O rep1 6,38 (N rep1: 6,38). Control slots
  khớp N rep1 tới 2 chữ số thập phân — pipeline đo ổn định,
  phép đo O hợp lệ (noise-control means §7).

### §4.4 Object-fit fix — ĐÃ VERIFY B (O8 do T8)

- B-verify (§4.2): static 2,0375 (neo ±0,001 ✓), stab10 mean
  16,76 trong dải rep B 271–272 → fix KHÔNG đổi MAE. Kỳ vọng
  §2.2 ĐẠT cả hai.
- preview.tsx md5 `fc77a2470cb8608ed427738028b01260` (có fix,
  không đổi qua đợt 273); styles.css md5
  `6252a9a3068daf42015445bbe81ccabb` (có fix, không đổi);
  stabilizePreview.ts md5 `29f227e412be87cca2b4e523a81f3060`
  (baseline MỚI — thêm cơ chế MIDRES_O, cờ tắt; khác md5 272
  `fd553a32…` do thêm code, hành vi khi cờ tắt giống hệt —
  chứng minh bằng rebuild DA3R7cKv hash khớp 100%).
- **T8 verify O8 trên bundle DA3R7cKv** (bàn giao 272; P1 đã
  báo bằng STATUS-B.txt trong kit sau B-verify).
- Lưu ý kit: merge-273-p1.mjs (dòng 55) có danh sách field cố
  định, KHÔNG gồm midresO → manifest đã merge (headed-parity-runO)
  thiếu trường midresO; bằng chứng O chạy mid-res thật nằm ở:
  (i) manifest phase chưa merge `headed-parity-main/probe-273-p1-
  parity-results.json` ghi `midresO: true` (O rep2, 03:57:34Z);
  (ii) run-O-rep1.log dump consts `STABILIZE_MIDRES_O = true`;
  (iii) bundle staging O `index-CLLd2B_0.js` md5 `7eccf65e…`
  khác DA3R7cKv. (Lỗi cosmetic của kit, không ảnh hưởng số đo;
  T1-274 sửa merge khi rảnh — không phải việc đợt này.)

## §5. FPS (máy yên — đo lại đợt 273)

- O rep1: off 11,47 / stab10 4,91 / bal 4,14 paints/s —
  stab/off 0,43×, bal/off 0,36×. SAP (off < 18).
- O rep2: off 17,62 / stab10 4,22 / bal 1,52 — stab/off 0,24×,
  bal/off 0,09×. SAP (sát ngưỡng 18 — suýt clean).
- B rep1: off 24,46 / stab10 9,97 / bal 8,58 — stab/off 0,41×,
  bal/off 0,35×. **CLEAN** (off ≥ 18).
- **FPS sạch đợt 273: mean stab/off = 0,41 trên 1 clean run
  (KHÔNG ĐẠT 1,00×). Pooled sạch 261–273: 8 run, mean 0,64**
  (272: 7 run, 0,67 — thêm clean run B-273 0,41, tỉ lệ giảm).
- Profile renderFrame ms/tick: O rep1 stab mean 128,46 (median
  128,5, n=23) vs B rep1 stab mean 29,42 (n=43); O rep2 stab mean
  173,31 (n=25) vs N rep2 48,45. O (mid-res) tốn ~4–6× mỗi tick
  so với B (delay+skip) và ~1,3–3,6× so với N (no-delay+stride1
  ở 128×72) — đúng chi phí bench (26,6 ms/ước lượng, nhưng tick
  thực tế còn gồm capture/readback/draw trên cửa sổ 2560×1440).
  Đây là chi phí thật của trục mid-res, không phải noise máy
  (off paints/s dao động 11,47–24,46 giữa các run — rAF
  scheduling nhiễu; O rep2 off 17,62 suýt clean cho thấy máy
  lúc đó không quá tải).
- Skip: O rep1 skipDeltaPlayed 8, O rep2 8 — no-delay+stride1
  gần như không skip (như N: 4/2); B rep1 skipDeltaPlayed 56,
  FPS-window skippedDelta stab10 3 (trackCalls 38, rfN 43).

## §6. Tone trên bundle DA3R7cKv (đo 1 lần — không kịp lần 2)

- Bundle: `index-DA3R7cKv.js` 1.861.794 B md5
  `2ae285d9c9916a07b478cbd5914fb3ab` — rebuild từ source hiện tại
  (§3.2/§4.2) + copy sang tone/web/dist; pan273a xác nhận đúng
  bundle trong JSON (bundleName + bundleMd5 khớp). Đo qua vite
  preview cổng 5293/5294 (tránh đụng P2-273 trên 5193/5194);
  media từ round222-p2/media + round213-p1/media (fallback);
  input RMS L/R ≈ 0,0442 (−27,09 dBFS, khớp 272).
- **Lần a (duy nhất, 03:59:21Z): tone max 0,046266 dB, 0/56 vượt**
  (ngưỡng 0,055 dB) — stereo-mp3-steps pan −0,5 L; vid max
  0,038323 dB, 0/28 vượt (giới hạn 0,12 dB); load1 1,07;
  dropout thô [0,0,0,0] (4 case: wav-steps / mp3-steps /
  wav-sweep / vid-mp4-steps-long — 0 mẫu 0 sau first-sound),
  dropout thực [0,0,0,0]. UI check 5/5 PASS.
- **Kết luận: tone trên DA3R7cKv ĐẠT.** So sánh: DpsjYYVi 272
  max 0,047620/0,048382 dB (2 lần); DSS_eF7i 271 max 0,047333 dB
  — cùng cụm 0,045–0,048 dB; fix object-fit (chỉ đổi preview
  CSS/toProject) không chạm audio, tone không đổi như kỳ vọng.
  **Guard bundle có thể chuyển DSS_eF7i → DpsjYYVi → DA3R7cKv.**
- Hạn chế: chỉ 1 lần đo (không kịp lần 2 trước FREEZE —
  DECODE-273 đóng muộn 03:41:31Z); vid-head chi tiết (+dB từng
  pass) chưa trích được vì analyze273.py/max273.py đòi đủ 4
  suffix a/b/c/d (chỉ có suffix a) — vid max 0,038323 dB đã đủ
  kết luận ĐẠT (ngưỡng vid 0,12 dB, biên 3×); lần sau chạy đủ
  4 suffix hoặc sửa script chấp nhận 1 suffix.

## §7. Validity / settle / reseed / static-seek (means/skip/reseed 273)

- **Validity: 1 INVALID trong cả 3 run đợt 273** — O rep1
  shaky1080/bal: attempt 1 tracked=3, attempt 2 tracked=7,
  attempt 3 tracked=6 (cả 3 đều < 8) → INVALID (chọn attempt 3,
  MAE None); O rep2 15/15 valid (12×1 + 3×2 attempt); B rep1
  15/15 valid (toàn attempt 1). Tổng O: **1 INVALID / 38 snapshot
  — BẰNG K** (tiêu chí §1.3: INVALID ≤ 1 — ĐẠT, nhưng stab10 vẫn
  FAIL bar nên verdict chung vẫn BÁC).
- Validity-gate replay đợt này: O rep1 shaky1080/bal attempt1
  tracked=1 <8 → attempt2 → attempt3 tracked=6 (vẫn <8 →
  INVALID sau 3 attempt); O rep2 có 3 snapshot cần attempt 2
  (không ghi tên — xem probe JSON). Gate 8 hoạt động đúng.
- Settle (raw-wait, attempt được chọn): O rep1 exact 5/stable 11,
  overshoot |rawCt−targetT| mean 0,204; O rep2 exact 1/stable 14,
  mean 0,196; B rep1 exact 4/stable 11, mean 0,085. Không
  budget/unknown. **Caveat: overshoot O ~0,20 gấp ~2,4× B (0,085)
  và gấp ~1,7× N-272 (0,110/0,124)** — tick mid-res chậm làm
  playhead vượt target nhiều hơn trước khi pause (xem §4.1).
- Skip: O rep1/rep2 skipDeltaPlayed = 8/8, trackDeltaStabBal =
  224/224, paints/s mean 4,54/4,54 (hai rep trùng nhau tới 2 chữ
  số — skip logic gần như xác định với cùng consts/cùng snapshot;
  ghi nhận, không làm tròn số); B rep1 skipDeltaPlayed 56,
  trackDeltaStabBal 300, paints/s mean 7,18.
- Reseed: mọi drop đều BIEN playId (B rep1 19, O rep1 32,
  O rep2 32), **0 GIỮA LƯỢT PHÁT**, tailFull bước lùi cùng
  playId = 0. trajReseeds trong attempt được chọn = 0 mọi
  snapshot (exp-traj: est_err mean 1,29–3,09 px các slot stab/bal;
  shaky1080/bal 7,894 px — snapshot INVALID, chỉ 6 frame;
  cross-check .trf vs GT = 0,00 px cả 2 fixture).
- exp-traj rep1 O chạy exit=0 ngay trong run (không lỗi
  FileNotFoundError như N-272 — tmp-data đã có sẵn trong kit
  273 từ đầu).
- Seek (O rep1): comb720/deint-d05 seek1/2/3 MAE 6,20/6,38/6,59
  (khớp N rep1: 6,20/6,38/6,59 — giống hệt); noisy720/d05 5,77;
  interlaced deint0 2,34 (2,335); noisy1080/d05 4,74;
  shaky1080/bal INVALID (MAE None).

## §8. Timeline đợt 273 (P1)

- 02:35:51Z đợt mở (boot #258, btime 02:33:53Z, /tmp wipe #24).
- 02:48–02:59Z kit 273 dựng xong; bench mid-res xong (02:49Z);
  preregister arm O soạn trong kit (~03:01Z).
- 02:50:02Z W1-ACTIVE lên (T4 attempt2) — GATE BLOCKED; waiter W1
  chạy nền 02:58:42Z → **W1 GO 03:03:02Z**; GATE CLEAR 03:03:12Z.
- 03:03:22Z copy preregister sang docs/ (trước mọi run).
  03:03:36Z thêm cờ STABILIZE_MIDRES_O vào stabilizePreview.ts
  (gate CLEAR) → tsc exit=0 → baseline mới md5 29f227e4….
- 03:05:13Z rebuild DA3R7cKv xong, hash KHỚP 2ae285d9… (100%).
  Unit tests 245–266+269: 18/19 lần đầu (246 FAIL do tỉ lệ tăng
  tốc 1,46× < 2× — nhiễu tải; retry PASS 10/10, tỉ lệ 6,97×).
- 03:07:34Z run B bị GATE BLOCKED (DECODE-273 lên ~03:05–03:07Z)
  — dừng đúng luật, chưa flip const nào. Waiter DECODE chạy nền
  03:07:49Z (marker vắng giả 2 lần 03:10:49Z/03:11:09Z — debounce
  60 s xử lý đúng) → **DECODE GO thật 03:41:31Z**; GATE CLEAR
  03:41:47Z.
- 03:41:47Z B rep1 bắt đầu → 03:45:37Z xong (exit=0, main-only).
- 03:46Z O rep1 bắt đầu → 03:53:23Z xong (exit=0, all, ~7,6 phút).
  03:53:xxZ O rep2 bắt đầu → 03:58:35Z xong (exit=0, main-only).
- 03:59:06Z restore baseline consts (md5 29f227e4… khớp).
  03:59:21Z tone run a xong (exit=0, ~49 s) — ĐẠT.
- 04:01:27Z means/skip/reseed chạy xong (means exit=0 sau 2 lần
  sửa: bỏ B rep2-273 chưa chạy; thêm O vào vòng in + ARMS skip).
- 04:10Z LIMITS này đóng (P1).

## §9. Kit, kiểm chứng cuối, bàn giao

- Kit `hidden_files/round273-p1/`: run273.sh (case O + B),
  probe + compare (+ compare-seek-runO) + exp-traj273.py +
  means/skip/reseed (đã sửa cho O, chạy xong exit=0 — output
  means-273-p1-out.txt, skip-273-p1-out.txt,
  reseed-scan273-out.txt), tone/ (pan273a-results.json +
  analyze/max out — chỉ suffix a), bench-273-o (.mjs/.cjs +
  fixture 256×144), STATUS-B.txt / STATUS-O-rep1.txt /
  STATUS-O-rep2.txt (báo P4 + T8), PREREG-273.md (nháp
  preregister gốc, mtime trước run đầu).
- Run dirs: headed-parity-runO-retry1 (O rep1, all) +
  headed-parity-runO (O rep2, main-only) + headed-parity-runB
  (B rep1, main-only) — mỗi dir đủ compare (-OLD + NEW) + probe
  results + exp-traj results; dist273-runO-rep1/rep2
  (bundle CLLd2B_0, md5 7eccf65e…) + dist273-runB-rep1
  (bundle DA3R7cKv, md5 2ae285d9…) + dist273-bverify +
  tone/web/dist (DA3R7cKv).
- Kiểm chứng cuối: stabilizePreview.ts md5
  `29f227e412be87cca2b4e523a81f3060` (baseline MỚI — cờ
  STABILIZE_MIDRES_O=false + mọi cờ arm false, MODE=frame,
  STRIDE=2 — đã restore sau các run); preview.tsx md5
  `fc77a2470cb8608ed427738028b01260` (có fix, không đổi);
  styles.css md5 `6252a9a3068daf42015445bbe81ccabb` (có fix,
  không đổi); dist/ chung vẫn DA3R7cKv (P1 KHÔNG copy dist/).
- **Bàn giao cho parent/T10:** (1) arm O BÁC — H1 VẪN MỞ, K vẫn
  tốt nhất về mặt thực dụng (O 16,57 vs K 16,69 chênh 0,12 trong
  noise); trục estimator (resolution) cạn theo nghĩa không đạt
  bar; không đề xuất arm P. (2) Object-fit fix đã VERIFY B
  (MAE-neutral, static 2,0375) — **T8 verify O8 trên DA3R7cKv**.
  (3) Tone DA3R7cKv ĐẠT (1 lần đo, max 0,046266 dB) — guard
  bundle có thể chuyển sang DA3R7cKv. (4) FPS KHÔNG ĐẠT 1,00×
  (sạch đợt 273: 0,41 trên 1 run; pooled sạch 261–273: 8 run,
  0,64). (5) 1 INVALID / 38 snapshot O (bằng K); static neo
  2,037 giữ nguyên; control slots khớp N rep1 tuyệt đối.
- File lane đã đổi (stage trong paths-loop/phase9-round273-p1.txt):
  `apps/web/src/lib/stabilizePreview.ts` (thêm cơ chế MIDRES_O)
  + `docs/PHASE9_ROUND273_P1_LIMITS.md` (file này). KHÔNG stage
  preview.tsx/styles.css (fix của 272, đã stage ở paths 272).
