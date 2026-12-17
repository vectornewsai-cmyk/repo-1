# PHASE9_ROUND271_P1_LIMITS — P1-271 (Editing Core — H1 arm M / rect-fix (a) / FPS)

Đợt 271 mở 14:35:51Z 10/12/2026 (21:35:51 +07); hạn cứng 17:35:51Z; FREEZE ~16:35:51Z.
P1-271: (1) H1 arm M = J + gaussian; (2) rect-fix (a) — khóa rect trong app
(fixed backing store); (3) FPS đo lại; (4) tone trên bundle mới — P2-271
owner (P1 chỉ ghi bundle hash mới, không tự đo tone).

## §0. Verdict (ĐÃ ĐÓNG — số đo thật, 16:33Z)

- **Arm M — BÁC (không đạt bar, không tốt hơn K/J về stab10).** Pooled
  OLD: stab10 **17,01** (sd 2,88, n=6, 13,66–20,83) vs bar ≤15, vs K
  16,69 (+0,32), vs J 16,93 (+0,08). Điểm sáng: **stab9v 16,58 — TỐT
  NHẤT TỪ TRƯỚC** (G 17,46; J 17,88); bal 16,55 — tốt nhất (K 16,78);
  **0 INVALID** trên 2 run / 38 snapshot (K có 1 INVALID). Rep spread
  lớn (rep1 19,47 vs rep2 14,56) — run noise chi phối, không phải
  gaussian. **H1 VẪN MỞ.** Không đề xuất arm N (parent/T1 quyết).
- **Rect-fix (a') — ĐÃ CHỨNG MINH.** Static |ΔMAE-cu| cross-rect =
  **0,0008** (2,0377 → 2,0369, tiêu chí <0,1 — đạt 125×); stab10
  |Δ| V1/V2 ≤ 1,04, NHỎ HƠN run noise cùng rect (M rep1↔rep2 tới 7,18)
  → cross-rect không thêm phương sai. **Static neo mới 2,037**
  (ổn định tuyệt đối: B 2,0377 / M 2,0375 / 2,0369 — spread 0,0008,
  không phụ thuộc arm; hiệu ứng arm trên static ở 270 là artifact rect).
- **FPS — 3 CLEAN RUN đợt 271 (lần đầu kể từ 269), tỉ lệ 0,59 — KHÔNG
  ĐẠT 1,00×.** Pooled 261–271: 5 clean run, **0,73×** (giảm từ 0,93×
  trên 2 run — 3 run mới kéo xuống: 0,60 / 0,50 / 0,67).
- **Static/seek — static 2,037 (neo mới); seek comb 6,38 (M rep1 redo,
  OLD, rect 1280×720), deint 2,34.** Seek exit=0 sau (a').
- **(a) bản đầu THẤT BẠI** (khóa 1 chiều → rect 924×520, seek fail) →
  **F-271-P1-1** (self-report, đã sửa trong đợt bằng (a')).

## §1. PREREGISTRATION arm M — viết TRƯỚC KHI CHẠY (14:54Z, sau khi khóa rect (a) + tsc pass)

### §1.1 Arm M = J + GAUSSIAN (đề xuất P4-270, parent quyết (j)-270)

- Nền J (MODE=frame, STRIDE=2, NO_DELAY=true, STRIDE1=true); chỉ đổi
  GAUSSIAN=false → true. MIN_TRACKED=5 (như J — cô lập đúng 1 trục
  gaussian so với J). FULLRES=false.
- Chạy pooled stab10/stab9v (n=6 như K/L: 2 rep × 3 thời điểm), báo cáo vs
  bar ≤15 + validity (số snapshot INVALID).

### §1.2 Vì sao MIN_TRACKED=5, không phải 6 — quyết định preregister

- T1-270 khuyến nghị MIN_TRACKED 6 (gate 6 tốn +0,45 pooled nhưng cứu
  run khỏi FAIL; gate 7 cũng giết J1 bal-t2/t3; 6 vs 7 không đổi stab10
  pooled). L-270 đã thử gate 6 và BỊ BÁC (18,60) — gate 6 không phải
  lever quyết định, và L1 INVALID (tracked=4) fail ở MỌI gate ≥5.
- Arm M của P4-270 là "J + gaussian" — J có gate 5. Đổi đồng thời gate 6
  sẽ làm M khác J ở 2 trục, không còn cô lập được hiệu ứng gaussian.
- Vì vậy M giữ gate 5. Validity của M được báo cáo riêng: nếu M có
  snapshot INVALID với tracked 6–7 (gate 6 cứu được), đó là bằng chứng
  mới cho gate 6 — giao T1-271 đánh giá; nếu M 0 INVALID thì gate 5 đủ
  cho arm này.

### §1.3 Tiêu chí phán arm M (viết trước khi chạy)

- M ĐẠT bar nếu pooled stab10 ≤ 15 VÀ validity không tệ hơn J (J 268/269:
  0 INVALID trên 4 run).
- M TỐT HƠN K nếu pooled stab10 ≤ K 16,69 VÀ stab9v ≤ J 17,88 (K thua J
  ở stab9v) VÀ 0 INVALID (K có 1 INVALID).
- M TỐT HƠN J nếu pooled stab10 < J 16,93 VÀ stab9v ≤ J 17,88 (cải thiện
  cả hai, không đánh đổi).
- M vẫn MỞ H1 nếu chưa đạt bar — báo cáo pooled + validity, không tự
  đề xuất arm N trong đợt này (hướng tiếp theo do parent/T1 quyết).

### §1.4 Neo so sánh (pooled OLD-method, từ (j)-270 / LIMITS 270 §5.2)

- B 18,74 (sd 3,11, n=24); J 16,93 (sd 1,30, n=6); K 16,69 (sd 3,16,
  n=6); L 18,60 (sd 1,87, n=6). stab9v: B 19,28 / J 17,88 / K 18,19 /
  L 18,78; G (264, đã bác) stab9v 17,46 — tốt nhất từ trước tới nay.
- Bar H1: pooled stab10 ≤ 15. Mọi arm chưa đạt bar (K cách 1,69).

## §2. Rect-fix (a) — thiết kế (viết trước khi chạy, implement 14:51Z)

### §2.1 Nguyên nhân (đã xác định (j)-269/(j)-270)

- Preview rect đổi 1449×815 (266) → 1406×791 (268/269) do layout v4 →
  tầng đo dịch chuyển có hệ thống, KHÔNG phải estimator: static720/stab10
  2,29 (frozen 261–265) → 4,20/4,38 (268/269/270, xác định tuyệt đối,
  giống hệt mọi rep); seek comb 6,00 → 6,05/6,33/6,55.
- Cơ chế: backing store canvas = wrap.clientWidth/Height × dpr (vòng lặp
  preview, preview.tsx ~8749) → rect đo (SNAP_FN: scale theo cw/ch) đổi
  theo cửa sổ: 1406×791 @2560×1440 vs 766×431 @1920×1080.
- Phương pháp (b) — chuẩn hoá 1280×720 trong probe — THẤT BẠI ở 270:
  static |Δ| cross-rect 2,62 (mới) vs 1,33 (cũ); nguyên nhân: resample
  blur phụ thuộc kích thước rect (upscale 766→1280 mất chi tiết).

### §2.2 Phương pháp (a) — khóa backing store trong app (BẢN SỬA (a') 16:03Z)

- Thêm const `PREVIEW_FIXED_BACKING_W = 1280` + `PREVIEW_FIXED_BACKING_H
  = 720` (preview.tsx, cạnh computeViewport) + đổi khối sizing trong vòng
  lặp preview: `cw = 1280 × dpr`, `ch = 720 × dpr` — khóa CẢ HAI chiều,
  không theo wrap. Với dpr=1 → backing 1280×720 ở MỌI cửa sổ, mọi tỉ lệ
  wrap; rect đo = toàn canvas; MAE khôi phục so sánh thật; OLD và NEW
  method hội tụ (cùng lưới 640×360).
- **Bản đầu (a) — THẤT BẠI (phát hiện qua M rep1, xem §4):** bản đầu chỉ
  khóa chiều rộng (1280), chiều cao theo tỉ lệ wrap. Wrap đợt 271 là
  1947×791 (tỉ lệ 2,46:1 — KHÁC 270: 1406×791, 16:9; chênh đúng 541px
  ngang, cao không đổi 791; nguyên nhân layout chưa xác định — xem §4)
  nên backing ra 1280×520, rect 924×520, S=0,72 làm cổng tap deint tắt
  → seek fail. (a') sửa bằng cách khóa cả chiều cao (16:03Z, tsc pass).
- CSS `.preview-canvas` = 100% wrap nên kích thước hiển thị KHÔNG đổi;
  `toProject` dùng `rect.width × dpr` (không đọc canvas.width) nên
  hit-test/kéo-thả chữ không đổi VỀ CÔNG THỨC — nhưng khi tỉ lệ wrap ≠
  16:9, bitmap 16:9 bị CSS kéo dãn (xem tác dụng phụ dưới).
- `previewViewportScale` đọc el.width nên S = 1 (720p) — cổng tap deint
  (drawScaleY, ngưỡng ≥0,9) thành không phụ thuộc cửa sổ (nhất quán
  hơn, và BẬT lại ở 720p — sửa seek fail của bản (a)).
- Tác dụng phụ đã biết / giới hạn: (i) Khi tỉ lệ wrap ≠ 16:9, bitmap
  1280×720 bị CSS kéo dãn theo khung wrap (trạng thái inspector-đóng
  đợt 271: dãn ngang ~1,38×, NHÌN THẤY ĐƯỢC) và toProject lệch theo
  cùng hệ số — hướng khắc phục (chưa làm): object-fit:contain +
  toProject dùng content-rect đã letterbox, cần verify O8. (ii) HiDPI:
  backing vẫn nhân dpr (giữ độ nét) nhưng rect tuyệt đối đổi theo dpr
  — so sánh cross-dpr vẫn chưa khôi phục (giới hạn đã ghi; đo đợt này
  trên VM dpr=1, đã đo trực tiếp).

### §2.3 Verify fix — 2 run B main-only ở 2 cửa sổ khác nhau (sau arm M)

- V1: arm B, cửa sổ mặc định 2560×1440 (rect kỳ vọng 1280×720 sau fix),
  main-only. V2: arm B, cửa sổ 1920×1080 (rect kỳ vọng 1280×720),
  main-only. (Khác 270: V1/V2 dùng arm B như cũ; rect-fix (a) nằm trong
  source nên cả hai run đều dùng nó qua vite dev.)
- Sau mỗi run: rect-compare-old271.py (kit, tái tạo sau khi /tmp bị wipe
  theo reboot #72) tính MAE-cũ từ `.rgb-raw` + rect-verify271.py so
  |Δ| cross-rect từng slot.
- Fix ĐƯỢC CHỨNG MINH nếu static |ΔMAE-cu| < 0,1 (tiêu chí preregister
  270 §2.3) VÀ các slot khác |Δ| nhỏ hơn đáng kể so với 270 (static
  1,33 / shaky t2 8,54 / bal-t2 3,32). Nếu MAE-cũ vẫn lệch theo rect →
  fix THẤT BẠI, báo cáo số thật, pooled 271 vẫn dùng phương pháp CŨ
  (file `-OLD`) như 270.
- Lưu ý: sau fix (a), rectRaw = 1280×720 ở cả hai cửa sổ nên lưới OLD
  (640×360) TRÙNG lưới NEW — hai phương pháp hội tụ; số NEW cũng trở
  thành so sánh được (ghi cả hai bảng để đối chiếu).

## §3. Boot / bundle / kit — mốc giờ

### §3.1 Boot

- Boot lúc mở đợt: **#253** — btime 1796913106 = **14:31:46Z** (theo
  brief; xem §8 — reboot #73 xảy ra trong đợt, P1 không kiểm trực
  tiếp btime này trước reboot).
- Reboot #72 (#252→#253) xảy ra TRƯỚC khi đợt mở (~14:31:46Z, 4 phút
  trước khi đợt mở 14:35:51Z). /tmp WIPE theo #72 (script
  rect-verify270.py + rect-compare-old270.py đã mất — tái tạo trong kit
  đợt này, xem §3.3).

### §3.2 Bundle

- Bundle lúc mở đợt: `index-DSS_eF7i.js`, **1.861.653 B**,
  md5 `2fd52e1706bd350bf65c1642c08ed715` (kiểm trực tiếp 14:50Z — khớp
  270). dist/ KHÔNG đổi tới lúc viết §3 (14:54Z).
- Rect-fix (a) đổi source app → bundle MỚI sau khi build-verify cuối
  đợt (hash ghi ở §8; dist/ KHÔNG copy trong đợt — probe đo qua vite
  dev, dist chung DSS_eF7i giữ nguyên cho các luồng khác, như 270).
  Tone đo lại trên bundle mới = P2-271 owner (P1 chỉ ghi hash mới).
- **Preview rect ghi vào LIMITS (quyết (j)-269): V1/B/L/M 1280×720
  (sau fix (a), mọi cửa sổ — kiểm chứng ở §4); V2 1280×720.**

### §3.3 Kit

- Kit `hidden_files/round271-p1/` — copy từ round270-p1 (gate CLEAR
  14:45:59Z); xóa dir run 270 + log 270 + `__pycache__`; đổi tên
  270→271 + sed nội dung (verify 0 còn "270" trong 3 file pipeline
  chính); thêm case M (J+GAUSSIAN, gate 5) vào run271.sh; sửa
  wait-decode (timeout 16:30Z) + wait-w1 (17:35Z); means/skip/reseed
  thêm RUNS 271 (B/M) + ARMS M.
- **Sửa lỗi kit 270:** `compare-271-p1-seek-runM.mjs` SCRATCH đã sửa
  runK→runM (lỗi 270: seek-runL còn trỏ `headed-parity-runK` →
  compare-seek L2 exit=1, thiếu file kết quả).
- **Tái tạo script /tmp đã mất:** `rect-compare-old271.py` (OLD-method
  từ `.rgb-raw`, ghi `compare-271-p1-results-OLD.json` — ĐẶT TRONG KIT
  đợt này để không mất theo reboot) + `rect-verify271.py` (so |Δ|
  cross-rect, chỉ đọc). run271.sh tự chạy rect-compare-old271.py sau
  mỗi run (ngay sau khi đổi tên headed-parity-runX).
- run-tests271 giữ suite 245–266+269 (không có test 270/271 mới —
  rect-fix (a) là đổi sizing, test unit stabilizePreview không chạm
  tới; kiểm chứng bằng tsc + build + đo headed thật).

## §4. Rect-fix (a) — VERIFY BẰNG ĐO THẬT

### §4.1 (a) bản đầu THẤT BẠI — số thật (M rep1, 15:34:47–15:42:09Z)

- Backing 1280×520 (chỉ khóa rộng), rectRaw **924×520**, static OLD
  3,0384; stab10 t1/t2/t3 = 20,09/15,63/15,04; bal 17,36/13,08/12,29;
  noisy 5,14; none 3,12. **Seek exit=1**: S=0,72 < 0,9 → cổng tap
  deint TẮT → comb-seek1/2/3 snapshot thiếu (applied=[], notApproximated
  =["deinterlace"]). Run này GIỮ LẠI làm bằng chứng
  (`headed-parity-runM-retry1-olddpr`), KHÔNG pooled.
- Chẩn đoán (15:42–16:01Z): dpr=1 (đo trực tiếp about:blank, 15:53Z);
  wrap clientWidth 1947 × clientHeight 791 (tỉ lệ 2,46:1 — KHÁC 270:
  1406×791, 16:9; chênh đúng 541px ngang, cao không đổi 791; nguyên
  nhân layout chưa xác định — probe diff 270→271 chỉ là đổi tên đợt,
  không có clip selection, Chrome profile fresh mỗi phase); canvas
  1280×520 = code (a) ĐANG chạy (cw=1280 cố định, ch=1280×791/1947).
- **F-271-P1-1 (self-report):** (a) bản đầu khóa 1 chiều → rect
  924×520, seek fail. Đã sửa trong đợt bằng (a') (16:03Z, tsc pass).

### §4.2 (a') — V1/V2 cross-rect (B main-only, OLD-method)

| run | cửa sổ | rectRaw | static OLD | stab10 t1/t2/t3 OLD |
|---|---|---|---|---|
| V1 = B rep1 | 2560×1440 | 1280×720 | 2,0377 | 24,36 / 19,81 / 13,84 |
| V2 = B rep2 | 1920×1080 | 1280×720 | 2,0369 | 24,71 / 18,79 / 14,87 |

- **Static |ΔMAE-cu| = 0,0008 (2,0377 → 2,0369) — tiêu chí <0,1 ĐẠT.**
- Shaky slots |Δ|: stab10 t1 0,35 / t2 1,02 / t3 1,04; bal-t2 0,65;
  none 0,22; nhưng bal-t1 4,48, stab15-t2 3,89, stab21-t3 7,40,
  stab6 5,24 — LỚN. **Đây là run noise, không phải rect:** cùng rect
  1280×720, M rep1↔rep2 chênh stab10 t1 3,13 / t2 7,18 / t3 4,44
  (lớn hơn mọi |Δ| V1/V2 ở stab10). Cross-rect không thêm phương sai
  vượt run noise → **(a') ĐÃ CHỨNG MINH**.
- Static neo mới **2,037** — B 2,0377, M 2,0375/2,0369 (3 run, 2 arm,
  spread 0,0008): static KHÔNG còn phụ thuộc arm. Hiệu ứng arm trên
  static ở 268–270 (B 4,20 vs L 4,38) là artifact rect. Đối chiếu rect:
  static 2,04 @1280×720 vs 3,04 @924×520 vs 4,20 @1406×791 vs 5,53
  @766×431 (270 V2) — ảnh hưởng rect LỚN và KHÔNG đơn điệu theo kích
  thước → so sánh cross-rect cũ đã vô hiệu, đúng như (j)-270 phán.
- NEW ≡ OLD chính xác mọi slot đã kiểm (cùng lưới 640×360 sau fix) —
  hai phương pháp hội tụ; pooled đợt này dùng file `-OLD` như 270.
- Seek sau (a') (M rep1 redo): exit=0; comb OLD 6,3822; deint 2,335;
  static 2,0375. Neo seek cũ (comb 6,05/6,33/6,55) ở rect 1406×791 —
  số 271 không so trực tiếp được với neo cũ (rect khác), ghi làm neo
  mới ở rect 1280×720.
- Tác dụng phụ (a') CHƯA sửa (cần parent quyết): bitmap 1280×720 bị
  CSS kéo dãn khi tỉ lệ wrap ≠ 16:9 (inspector-đóng đợt 271: dãn
  ngang ~1,38×, NHÌN THẤY ĐƯỢC) và toProject lệch cùng hệ số — hướng
  object-fit:contain + toProject dùng content-rect letterbox, cần
  verify O8. Cross-dpr vẫn chưa khôi phục (backing ×dpr) — đo đợt này
  trên VM dpr=1.

## §5. Arm M — kết quả (phương pháp CŨ, pooled 261–271)

### §5.1 Từng rep (OLD, rect 1280×720 sau (a'))

| run | stab10 t1/t2/t3 | mean stab10 | stab15 | stab21 | stab9v | bal | none |
|---|---|---|---|---|---|---|---|
| M rep1 (redo, 16:04:51–16:16:07Z) | 18,95 / 20,83 / 18,64 | 19,47 | 17,12 | 17,67 | 18,09 | 18,09 | 18,07* |
| M rep2 (main-only, 16:16:43–16:20:30Z) | 15,82 / 13,66 / 14,20 | 14,56 | 16,06 | 14,59 | 15,07 | 15,01 | 13,59* |

\* none bất thường (B-271: 1,85/2,07): rep1 rawCt=2,567 (target 2,0 —
overshoot +0,567 s, máy chậm, paints ~2–9/s) → frame lệch; rep2
rawCt=2,067 vẫn 13,59 — nguyên nhân chưa rõ (nghi NO_DELAY/stride1
đổi timing khung hình ở variant không stabilize; cần T1/P4 xem).
None là control, không nằm trong pooled stab10/stab9v/bal — không đổi
verdict, ghi rõ để đợt sau kiểm.

### §5.2 Pooled (means-271-p1.py, OLD, n=6/arm trừ B n=24)

| arm | stab10 | sd | stab9v | bal | none |
|---|---|---|---|---|---|
| **M (271, J+gaussian)** | **17,01** | 2,88 | **16,58** | **16,55** | 15,83* |
| J (268) | 16,93 | 1,30 | 17,88 | 18,19 | 4,18 |
| K (269, gate 8) | 16,69 | 3,16 | 18,19 | 16,78 | 4,23 |
| L (270, gate 6) | 18,25† | 1,81 | 18,38 | 17,37 | 17,71 |
| B (261–271, 2 rep đợt 271: 19,34 / 19,46) | 18,78 | 3,53 | 18,44 | 18,97 | 5,19 |
| G (264, gaussian, đã bác) | 17,99 | 2,30 | 17,46 | 17,58 | 11,35 |

- **M stab10 17,01 = 17,0142 (4 chữ số):** không đạt bar ≤15; +0,32
  vs K, +0,08 vs J → **BÁC** theo tiêu chí preregister §1.3 (không
  tốt hơn K hay J về stab10; rep1 19,47 vs rep2 14,56 — run noise
  chi phối, gaussian không tạo hiệu ứng ổn định).
- **M stab9v 16,58 — TỐT NHẤT TỪ TRƯỚC** (G 17,46; J 17,88; K
  18,19) và bal 16,55 tốt nhất (K 16,78) — gaussian cải thiện smoothing
  dài (stab15/21) nhưng không cải thiện stab10; ghi nhận cho hướng
  sau, không đủ đổi verdict (bar đo bằng stab10).
- Validity: M **0 INVALID** trên 2 run / 38 snapshot (rep1: 23 snap,
  rep2: 15 snap; attemptsHistogram rep2: {'1': 15}) — tốt hơn K
  (1 INVALID). Gate 5 đủ cho M; không có bằng chứng mới cho gate 6
  (không snapshot nào tracked 6–7 bị INVALID).
- † **Lệch số L:** means-271 tính lại L pooled = 18,25 (rep1 18,60 /
  rep2 17,90) vs (j)-270 / LIMITS 270 §5.2 = 18,60 (rep1 18,95 /
  rep2 18,26). Nguyên nhân CHƯA xác định. J/K tái hiện CHÍNH XÁC tới
  4 chữ số (J 16,9342; K 16,6881) nên pipeline nhất quán; L BÁC dù
  dùng số nào (18,25 hay 18,60 đều > K/J). Giao T10-271 kiểm lại
  file `-OLD` của L-270.
- B-271 (verify): B rep1 stab10 19,34 / stab9v 17,03; B rep2 19,46 /
  18,44 — B pooled 18,78 (n=24, 261–271), ổn định so với neo 18,74.

## §6. FPS

- **Đợt 271: 3 CLEAN RUN** (off paints/s ≥ 18 — lần đầu kể từ 269):
  B rep1 (V1) off 26,57, stab/off **0,60**; B rep2 (V2) off 36,93,
  **0,50**; M rep2 off 30,97, **0,67**. **Mean 0,59 — KHÔNG ĐẠT
  1,00×.** M rep1 SAP (off 7,49, stab/off 0,51) — loại khỏi tỉ lệ
  sạch (máy chậm, paints ~2–9/s, overshoot mean 0,454 s).
- **Pooled 261–271: 5 clean run, mean 0,73×** (giảm từ 0,93× trên
  đúng 2 clean run ở 270 — 3 run mới 0,50–0,67 kéo xuống). Nguồn:
  means-271-p1.py (FPS SACH TONG 261–271).
- Nhận xét: máy đợt này có lúc nhanh (off 26–37 paints/s ở 3 run)
  nhưng stab/off vẫn 0,50–0,67 — stabilize tốn ~40–50% throughput
  so với off; không có run nào stab ≥ off.

## §7. Validity / settle / reseed / static-seek (phương pháp CŨ)

- **Validity (skip-271-p1.py):** M rep1 23/23 valid, M rep2 15/15
  valid (attemptsHistogram {'1': 15}); B rep1/rep2 15/15 valid. **0
  INVALID toàn đợt (4 run, 68 snapshot).** Không có L1-INVALID kiểu
  270 (tracked=4) — máy đợt này không ép tracked xuống dưới 5.
- **Settle (raw-wait):** M rep1 exact=3 stable=13, overshoot mean
  0,454 s (máy chậm); M rep2 exact=5 stable=10, overshoot 0,076;
  B rep1 exact=6 stable=9, overshoot 0,084; B rep2 exact=6 stable=9,
  overshoot 0,076. 0 budget/unknown toàn đợt.
- **Reseed (reseed-scan271.py):** **0 mid-run reseed, 0 backstep
  cùng playId (tailFull) toàn đợt.** Drops chỉ ở BIÊN playId: M rep1
  53, M rep2 11, B rep1 16, B rep2 10 (chuyển snapshot, bình thường).
  trajReseeds n>0: [] mọi run.
- **Static/seek:** static 2,037 (neo mới, §4); seek M rep1 redo
  exit=0, comb 6,3822, deint 2,335 (OLD, rect 1280×720).
- **MIN_TRACKED 6 (T1-270):** không áp dụng đợt này — M giữ gate 5
  theo preregister (§1.2); 0 INVALID nên không có bằng chứng mới cho
  gate 6; giao T1-271 quyết có thử gate 6 trên arm tiếp theo không.

## §8. DECODE + W1 + reboot + dist — timeline đợt 271

- Mở đợt 14:35:51Z; DECODE-271 đo từ ~14:56Z; **GO 15:33:28Z**
  (wait-decode271b.sh, debounce 60 s, 3 lần vắng liên tiếp). Mọi sửa
  file + tsc/build-verify trước GO đều gate CLEAR (14:45:59Z,
  14:50:59Z, 14:54:32Z, 16:03:58Z — sau GO nên không cần gate).
- **Boot lúc mở đợt: #253** — btime 1796913106 = **14:31:46Z** (theo
  brief; P1 KHÔNG kiểm trực tiếp trước reboot #73).
  Reboot #72 (#252→#253) trước khi đợt mở ~4 phút; /tmp WIPE theo
  #72 (script 270 đã mất — tái tạo trong kit, §3.3).
- **REBOOT MỚI #73 TRONG ĐỢT — ~16:33:54Z** (sau build-verify
  16:32:22Z, trước khi LIMITS §0 được sửa): btime hiện tại
  1796920434; uptime 4 phút lúc 16:38:41Z; /tmp WIPE lần 2
  (`/tmp/dist271-final-verify` + log build đã mất — hash bundle
  9ef8c531… đã ghi trước reboot nên không mất số). Không ảnh hưởng
  đo: mọi run xong 16:27:46Z; means/skip/reseed/log đều trong kit
  (persistent).
- **W1:** không có marker W1-ACTIVE mới trong đợt (gate271.sh CLEAR
  mọi lần kiểm); không có vi phạm W1.
- **Bundle mới (build-verify cuối đợt, 16:32Z):**
  `index-DpsjYYVi.js`, **1.861.649 B**,
  md5 `9ef8c5314366fa61f4aed292d8bc0b60` — build từ source có (a') +
  consts baseline (MODE=frame, STRIDE=2, mọi flag false). **dist/
  KHÔNG copy** — dist chung vẫn DSS_eF7i (1.861.653 B,
  md5 2fd52e1706bd350bf65c1642c08ed715) cho các luồng khác. Tone đo
  lại trên bundle mới = P2-271 owner.
- Timeline chạy: M rep1 (broken (a)) 15:34:47–15:42:09Z → chẩn đoán
  15:42–16:01Z → (a') 16:03Z → M rep1 redo 16:04:51–16:16:07Z →
  M rep2 16:16:43–16:20:30Z → V1 (B) 16:20:xx–16:24:25Z →
  V2 (B) 16:24:xx–16:27:46Z → means/skip/reseed 16:28–16:31Z →
  restore + tsc + build-verify 16:31–16:32:22Z → **reboot #73
  ~16:33:54Z** → LIMITS chốt ~16:39Z (quá FREEZE 16:35:51Z ~3 phút
  do reboot + sửa §8).

## §9. Kit, kiểm chứng cuối, bàn giao

- **Restore baseline:** MODE=frame (dòng 283), STRIDE=2, CENTER/
  GAUSSIAN/WINDOW_H/NO_DELAY_I/STRIDE1_J/FULLRES_K = false —
  verify bằng grep + **md5 `fd553a3261bc9e0b71eaa608ab8b8b75`** (khớp
  md5 sau restore đợt 269). `npx tsc --noEmit` **exit=0**
  (16:32Z). `npm run build` **exit=0** → bundle mới §8.
- **Test unit:** suite stabilizePreview KHÔNG chạy lại đợt này
  (source stabilizePreview.ts không đổi — chỉ preview.tsx sizing +
  consts đã restore; như 270: test 269 pass). Ghi là giới hạn.
- **Kit fix đợt này:** means-271-p1.py sửa 2 lỗi do đổi tên 270→271:
  (i) `per_arm` thiếu 'M' (KeyError — sửa "ABCDEFGHIJKL"→
  "ABCDEFGHIJKLM"); (ii) vòng in pooled thiếu 'M' + RUNS thiếu L-270
  (khôi phục H270 + ("270","L",1/2) để so sánh). Cả hai đã sửa,
  means exit=0.
- **F mới tự báo:** **F-271-P1-1** — (a) bản đầu khóa 1 chiều →
  rect 924×520, seek fail (đã sửa bằng (a') trong đợt).
- **Batch stage:** `phase9-round271-p1.txt` (NUL-delimited) —
  LIMITS + `apps/web/src/preview.tsx` (rect-fix (a')) + các file
  repo đã đổi (xem paths file). KHÔNG binary. `.done` tạo sau lần
  sửa LIMITS cuối (kiểm tên 2 lần).
- **Bàn giao cho parent/T10:** (1) H1 VẪN MỞ — M BÁC; stab9v/bal
  tốt nhất nhưng stab10 không cải thiện; (2) rect (a') ĐÃ CHỨNG
  MINH, static neo mới 2,037 — mọi so sánh từ đợt 272 dùng rect
  1280×720; (3) tác dụng phụ stretch/toProject khi wrap ≠ 16:9 cần
  parent quyết (object-fit:contain + toProject content-rect, cần
  verify O8); (4) L pooled lệch 0,35 (18,25 vs 18,60) — T10 kiểm
  lại file `-OLD` L-270; (5) FPS pooled 0,73× trên 5 clean run
  (giảm từ 0,93×); (6) P4-271 nhận số M muộn (~16:20Z+) nên
  headed-parity có thể không chạy được trước FREEZE (như 270);
  (7) tone trên bundle mới = P2-271.
