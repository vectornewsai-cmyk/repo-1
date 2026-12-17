# PHASE9_ROUND270_P1_LIMITS — P1-270 (Editing Core — H1 arm L / rect-fix / FPS)

Đợt 270 mở 08:35:51Z 10/12/2026 (15:35:51 +07); hạn cứng 11:35:51Z; FREEZE ~10:35:51Z.
P1-270: (1) H1 arm L — PREREGISTER MIN_TRACKED 6; (2) rect-fix — chuẩn hoá
preview về 1280×720 trước khi so sánh; (3) FPS đo lại; (4) đo lại tone trên
bundle mới nếu còn build (P2-270 đối chiếu).

## §0. Verdict

- **Arm L — BỊ BÁC. H1 VẪN MỞ.** Pooled (phương pháp CŨ, so được với
  261–269): L stab10 = **18,60** (sd 1,87, n=6) — tệ hơn K 16,69 (+1,91)
  và J 16,93 (+1,67), ngang B 18,74 (−0,13); stab9v 18,78 tệ hơn J 17,88
  (+0,90) và K 18,19 (+0,58). L KHÔNG tái hiện được lợi của K; gate 6
  không phải lever (xem §3). K vẫn là arm tốt nhất (16,69). Không đề xuất
  arm M trong đợt này (hướng tiếp theo do parent/T1 quyết).
- **Rect-fix — THẤT BẠI.** Chuẩn hoá 1280×720 trong probe KHÔNG loại được
  phụ thuộc rect: static |Δ| liên-rect (1406×791 vs 766×431) = **2,62
  (mới) vs 1,33 (cũ)** — phương pháp mới còn TỆ HƠN ở slot sạch nhất;
  các slot khác |Δ| vẫn 0,5–8,2 ở cả hai phương pháp (xem §4). Nguyên nhân:
  blur do resample phụ thuộc cỡ rect (upscale 766→1280 mất chi tiết).
  Hướng đúng: CỐ ĐỊNH preview rect ở app (backing store cố định) — giao
  đợt sau, không làm trong 270. **Pooled 270 dùng phương pháp CŨ (file
  `-OLD`) để so được với 261–269; số phương pháp mới chỉ là bản ghi thí
  nghiệm.**
- **FPS — 0 CLEAN RUN đợt 270** (off ?/5,58/10,77/4,69 — SAP, máy tải
  nặng loadAvg 4–7 suốt đợt); pooled 261–270 GIỮ **0,93×** trên đúng 2
  clean run (261-B rep3 0,85× + 269-B rep1 1,01×).
- **Static/seek qua biên v4 (phương pháp cũ): ỔN ĐỊNH, XÁC ĐỊNH.** static
  B 4,20 / L 4,38 cả 2 rep (giống hệt 268/269); seek comb 6,05/6,33/6,55
  giống hệt B2/L2 (phương pháp cũ); noisy 5,67 / deint 2,67 / n1080 5,19
  spread 0,00 liên-arm rep2.
- **Validity:** L1 INVALID 1 snapshot (bal-t1, tracked=4 — fail ở mọi gate
  ≥5, do tải máy đè tracked, không phải lỗi gate 6); còn lại 15/15, 23/23,
  23/23. Reseed: 0 giữa lượt phát, 0 bước lùi cùng playId cả 4 run.
- **Tone:** KHÔNG đo trong đợt này (P2-270 owner, đo trên bundle DSS_eF7i;
  P1 không build mới — source app không đổi, bundle giữ DSS_eF7i).

## §1. PREREGISTRATION arm L — viết TRƯỚC KHI CHẠY (09:34Z, sau GO 09:34:00Z)

### §1.1 Arm L = J + MIN_TRACKED 5 → 6 (c-only), FULLRES=false

- Nền J (MODE=frame, STRIDE=2, NO_DELAY=true, STRIDE1=true); chỉ đổi gate
  validity của probe MIN_TRACKED 5 → 6. (b) full-res KHÔNG chạy lại
  (bench-chứng-minh KHÔNG KHẢ THI 18.000 ms/ước lượng ở 1280×720 — quyết
  (j)-269, xem lại LIMITS 269 §2.1). Không đổi arm giữa chừng.
- Chạy pooled stab10/stab9v (n≥6 như K: 2 rep × 3 thời điểm), báo cáo vs bar
  ≤15 + validity (số snapshot INVALID).

### §1.2 Vì sao 6, không phải 7 — dữ kiện TRƯỚC-CHẠY (đọc từ JSON đợt 269)

- K rep1 (gate 8): snapshot duy nhất INVALID đợt 269 là `shaky720/bal-t1`
  — tracked=6 ỔN ĐỊNH qua cả 3 attempt (attemptsHistogram {'1': 14,
  '3': 1}; shift=(−4,0; 1,6), zoomA=1,020, trajN=6 — quỹ đạo coherent,
  không phải rác). **Gate 6 cứu được snapshot này ngay attempt 1; gate 7
  KHÔNG cứu được** (6 < 7, cả 3 attempt đều 6).
- Các snapshot stabilize khác đợt 269 có tracked=7: B rep1 có 3 snapshot
  tracked=7 (stab15-t1, stab21-t1, bal-t1) — đều ≥ 6 và ≥ 7, không phân
  biệt 6 vs 7. B rep2 có 1 snapshot tracked=5 (`shaky1080/bal`) — cả gate
  6 và gate 7 đều phải retry (kết quả retry chưa biết, không dùng làm
  bằng chứng chọn 7).
- Không có bằng chứng trước-chạy nào cho thấy trajectory tracked=6 kém
  tin cậy hơn tracked=7 (cùng slot bal-t1 ở B gate 5 luôn valid với
  tracked=7; ở K gate 8 bị loại chỉ vì ngưỡng, không vì quỹ đạo hỏng).
- **Kết luận preregister: MIN_TRACKED=6.** Gate 7 chỉ có lợi nếu có bằng
  chứng tracked=6 không đáng tin — không có; và gate 7 bỏ qua đúng ca
  INVALID duy nhất đã biết, nên 7 không phải lựa chọn hợp lý. Nếu L cho
  thấy tracked=6 vẫn INVALID nhiều hoặc stab10 không giữ được lợi của K,
  đó là kết quả đo — không đổi arm giữa chừng.

### §1.3 Tiêu chí phán arm L (viết trước khi chạy)

- L ĐẠT bar nếu pooled stab10 ≤ 15 VÀ validity không tệ hơn J (0 INVALID
  trên 4 run 268/269 của J... chính xác: J 268 2 rep 0 INVALID; B đối
  chứng 269 0 INVALID).
- L TỐT HƠN K nếu pooled stab10 ≤ K 16,6881 VÀ stab9v ≤ J 17,88 (K thua J
  ở stab9v) VÀ 0 INVALID (K có 1 INVALID).
- L vẫn MỞ H1 nếu chưa đạt bar — báo cáo pooled + validity, không tự
  đề xuất arm M trong đợt này (hướng tiếp theo do parent/T1 quyết).

## §2. Rect-fix — thiết kế (viết trước khi chạy)

### §2.1 Nguyên nhân (đã xác định (j)-269, T1-269)

- Preview rect đổi 1449x815 (đợt 266) → 1406x791 (đợt 268/269) do layout
  v4 → tầng đo (sampling geometry) dịch chuyển có hệ thống, KHÔNG phải
  estimator: static720/stab10 2,29 (frozen 261–265) → 4,20/4,38 (268/269,
  xác định tuyệt đối, giống hệt mọi rep); seek comb 6,00 → 6,05/6,33/6,55.
- Cơ chế: probe snapshot lấy vùng letterbox 1280×720 theo canvas
  (scale = min(cw/1280, ch/720)); rect đổi → lưới sample đổi kích thước
  (703×396 ở 1406×791) → compare scale render về đúng rect rồi sample
  cùng lưới → MAE tuyệt đối phụ thuộc rect.

### §2.2 Phương pháp sửa (chọn chuẩn hoá trước khi so sánh, không sửa UI)

- Trong probe SNAP_FN (probe-270-p1-parity.mjs): sau khi getImageData vùng
  rect, vẽ vùng đó vào canvas phụ 1280×720 (drawImage resample) rồi mới
  sample step-2 → lưới 640×360 CỐ ĐỊNH, không phụ thuộc rect. Lưới gốc
  theo rect vẫn giữ lại (rgbRawB64 → file `.rgb-raw`) để đối chiếu phương
  pháp cũ + verify fix.
- Trong compare (compare-270-p1.mjs + 2 seek script): render tham chiếu
  sample trực tiếp ở 1280×720 step-2 (rec.w=1280, rec.h=720); mỗi hàng
  compare ghi thêm `rectRaw` (rect thật lúc chụp) + `norm: "1280x720"`.
- Manifest mỗi snapshot ghi: `w/h = 1280/720` (chuẩn hoá), `rect` (rect
  thật), `rectRaw {w,h,scale}`, `norm`, `mean` + `meanRaw`. Log probe ghi
  cả hai rect. **RECT PREVIEW GHI VÀO MỌI LIMITS từ đợt này (quyết (j)-269).**
- KHÔNG sửa source app (không đổi layout/preview UI — tránh ảnh hưởng đo
  của các luồng khác dùng chung app). Rect-fix là thay đổi tầng đo của
  P1, không phải sửa sản phẩm.

### §2.3 Verify fix — 2 run B main-only ở 2 cửa sổ khác nhau (trước arm runs)

- V1: arm B, cửa sổ mặc định 2560×1440 (rect kỳ vọng 1406×791), main-only.
- V2: arm B, cửa sổ 1920×1080 (rect khác — ghi số thật vào §4), main-only.
- Sau mỗi run: compare-270 cho MAE-mới (chuẩn hoá) + script
  /tmp/rect-verify270.py tính MAE-cũ từ `.rgb-raw` bằng đúng phương pháp
  cũ (scale render về rectRaw, sample step-2).
- Fix ĐƯỢC CHỨNG MINH nếu MAE-mới ~ giống nhau giữa 2 rect (|Δ| nhỏ, kỳ
  vọng < 0,1 ở static) trong khi MAE-cũ lệch rõ (|Δ| lớn, cùng cỡ dịch
  2,29 → 4,20). Nếu MAE-mới vẫn lệch theo rect → fix THẤT BẠI, báo cáo
  số thật, arm L chạy bằng phương pháp cũ (cùng rect 1406×791 như 269 —
  vẫn so sánh được với pooled 269).
- Baseline MAE-mới là baseline MỚI (không so tuyệt đối với 2,29 frozen —
  số tuyệt đối đổi vì phương pháp đổi; chỉ so sánh LIÊN-RECT và LIÊN-ARM
  trong cùng phương pháp mới).

## §3. Boot / bundle / kit — mốc giờ (ghi trước khi chạy)

### §3.1 Boot

- Boot lúc mở đợt: **#251** — boot_id `39eb89b3-501f-4915-9adc-a7b80b27f974`,
  btime 1796891301 = **08:28:21Z** (kiểm trực tiếp `/proc/stat` + 
...[truncated 1790 chars]`/proc/sys/kernel/random/boot_id` + `date -d @1796891301`).
  Boot #251 vẫn chạy lúc chốt (~10:31Z). **KHÔNG có reboot nào trong đợt
  270.** Kernel 7.0.0-56-generic (giống #247–#250). Reboot #70
  (#250→#251) xảy ra ~7m30s TRƯỚC khi đợt mở (theo brief) — P1 không đếm
  lại độc lập trong đợt này (T5/T2 owner).

### §3.2 Bundle

- Bundle lúc mở đợt = bundle cuối đợt: `index-DSS_eF7i.js`, **1.861.653 B**,
  md5 `2fd52e1706bd350bf65c1642c08ed715`, mtime 04:03:11.998Z (kiểm trực
  tiếp 08:46Z + build-verify byte-identical ~09:0xZ). **KHÔNG rebuild
  dist trong đợt 270** (source app không đổi — arm L chỉ flip const rồi
  khôi phục; rect-fix chỉ ở kit đo). Các run B/L build ra
  `/tmp/dist270-run$RUN-rep$REP`, KHÔNG copy vào dist/ (dist giữ nguyên
  DSS_eF7i suốt đợt). Tone đo lại trên bundle mới = bundle DSS_eF7i hiện
  tại — P2-270 owner (P1 không đo tone đợt này).
- **Preview rect ghi vào LIMITS (quyết (j)-269): V1/B/L 1406×791 (cửa sổ
  2560×1440); V2 766×431 (cửa sổ 1920×1080).**

### §3.3 Kit

- Kit `hidden_files/round270-p1/` — copy từ round269-p1; xóa dir run 269 +
  log 269; đổi tên 269→270 + sed nội dung; thêm case L (MIN_TRACKED=6) vào
  run270.sh; sửa wait-decode (timeout 10:30Z) + wait-w1 (11:35Z);
  means/skip/reseed thêm RUNS 270 (B/L) + ARMS L; run-tests270 giữ suite
  245–266+269 (không có test 270 mới — không đổi source app); exp-traj270
  trỏ tmp-data (GT dùng chung, KHÔNG xóa — bài học 269); merge-270 copy
  thêm `.rgb-raw` (phát hiện thiếu ở V1, đã sửa 09:43Z — xem §4.3).
- Probe rect-fix (§2.2) + WIN override env (`P1_270_WIN_W/H`) + manifest
  ghi `rectRaw`/`norm`/`meanRaw` + file `.rgb-raw` mỗi snapshot. Script
  verify `/tmp/rect-verify270.py` + script old-method
  `/tmp/rect-compare-old270.py` (ghi `compare-270-p1-results-OLD.json` —
  KHÔNG nằm trong paths-loop vì ở /tmp, không phải file repo).

## §4. Rect-fix — VERIFY BẰNG ĐO THẬT: THẤT BẠI

### §4.1 Hai run B ở 2 rect (V1/V2, main-only, arm B)

- V1: cửa sổ 2560×1440, rectRaw **1406×791** (scale 1,0986), 09:35–09:42Z,
  main exit=1 (FPS FAIL — xem §6), 15/15 snapshot valid.
- V2: cửa sổ 1920×1080, rectRaw **766×431** (scale 0,5986), 09:44–09:52Z,
  main exit=1 (FPS FAIL), 15/15 valid.
- Cả hai rect đều là rect THẬT của layout v4 ở cửa sổ đó (canvas letterbox
  1280×720); không có can thiệp nào khác giữa V1/V2 ngoài cửa sổ.

### §4.2 So sánh liên-rect — phương pháp MỚI vs CŨ (cùng snapshot)

| slot | \|ΔMAE-cu\| | \|ΔMAE-moi\| |
|------|-----------|------------|
| static720/stab10 | 1,33 (4,20 → 5,53) | **2,62 (4,75 → 7,37)** |
| shaky720/none | 1,12 | 2,74 |
| shaky720/stab10-t1 | 3,92 | 3,44 |
| shaky720/stab10-t2 | 8,54 | 8,22 |
| shaky720/stab10-t3 | 0,76 | 0,53 |
| shaky720/stab15-t2 | 3,92 | 3,01 |
| shaky720/stab21-t2 | 2,33 | 1,76 |
| shaky720/bal-t2 | 3,32 | 4,27 |

- Tiêu chí preregister (§2.3): MAE-mới ~ giống nhau giữa 2 rect (|Δ|
  < 0,1 ở static). **KHÔNG ĐẠT:** static |Δ| = 2,62; mọi slot đều lệch
  lớn ở cả hai phương pháp. Phương pháp mới KHÔNG tốt hơn có hệ thống so
  với cũ (3 slot cải thiện nhẹ, 3 slot tệ hơn, static tệ hơn GẤP ĐÔI).
- **Kết luận: rect-fix THẤT BẠI.** Chuẩn hoá về 1280×720 trong probe chỉ
  đổi dạng phụ thuộc rect (từ lưới sample sang blur resample), không loại
  được nó: upscale 766→1280 mất chi tiết tần số cao → MAE tăng; downscale
  1406→1280 mất ít hơn. MAE tuyệt đối qua biên rect vẫn không so được.
- Kiểm chứng phương pháp cũ tái hiện đúng: MAE-cu V1 static = **4,2005**,
  khớp 269 (4,20) tới 4 chữ số — script old-method đúng, và pooled 270
  bằng phương pháp cũ là so sánh hợp lệ với 261–269.

### §4.3 Lỗi merge `.rgb-raw` (đã sửa trong đợt)

- V1 xong mới phát hiện merge-270 chỉ copy `*.rgb`, không copy `*.rgb-raw`
  → 15 file `.rgb-raw` của V1 kẹt ở `headed-parity-main/`. Đã sửa merge
  (copy cả `.rgb-raw`, 09:43Z, gate CLEAR) + copy tay 15 file V1 vào
  `headed-parity-rectV1/`; V2 trở đi merge copy đủ (15/15). Bài học: khi
  thêm file phụ vào probe, sửa merge CÙNG LÚC, không đợi phát hiện sau run.

### §4.4 Hướng đúng cho đợt sau (không làm trong 270)

- Cố định preview rect Ở APP: backing store của canvas preview cố định
  (vd 1280×720 hoặc 2560×1440) bất kể CSS/layout — khi đó rect đo luôn
  giống nhau mọi đợt, mọi cửa sổ. Cần đánh giá tác động UI + đo của các
  luồng khác trước khi đổi (P1-270 không tự đổi vì chạm sản phẩm chung).
  Phương pháp chuẩn hoá trong probe đã chứng minh là không đủ.

## §5. Arm L — kết quả (phương pháp CŨ, pooled 261–270)

### §5.1 Từng run (OLD-method)

| run | stab10 t1/t2/t3 | mean | stab15 | stab21 | stab9v | bal | static | valid |
|-----|----------------|------|--------|--------|--------|-----|--------|-------|
| B1 | 22,64/18,39/15,60 | 18,88 | 22,80 | 21,63 | 21,10 | 21,23 | 4,20 | 15/15 |
| L1 | 17,39/21,34/18,11 | 18,95 | 19,11 | 18,62 | 18,89 | 18,39* | 4,38 | 14/15 |
| B2 | 19,45/22,48/16,73 | 19,55 | 20,50 | 23,05 | 21,03 | 21,44 | 4,20 | 23/23 |
| L2 | 18,17/20,28/16,32 | 18,26 | 19,53 | 18,19 | 18,66 | 17,03 | 4,38 | 23/23 |

\* L1 bal chỉ t2/t3 (bal-t1 INVALID nên không có MAE). B1/L1 main-only
(main exit=1 → seek bị bỏ qua theo protocol); B2/L2 run ĐẦY ĐỦ (23
snapshot, main exit=0, seek exit=0).

### §5.2 Pooled A–L (means-270-p1.py, đọc compare JSON các đợt 261–266 + 268 + 269 + 270-OLD)

| arm | stab10 pooled | sd | khoảng | n | stab9v | bal |
|-----|--------------|----|--------|---|--------|-----|
| B frame-2 | 18,74 | 3,11 | 12,20–25,26 | 24 | 19,28 | 19,78 |
| J frame-2-no-delay-stride1 | 16,93 | 1,30 | 14,66–18,42 | 6 | 17,88 | 18,19 |
| K J+MIN_TRACKED 8 (c-only) | 16,69 | 3,16 | 13,00–19,92 | 6 | 18,19 | 16,78 |
| **L J+MIN_TRACKED 6 (c-only)** | **18,60** | **1,87** | **16,32–21,34** | **6** | **18,78** | **17,57** |

- Chênh lệch stab10: **L−B = −0,13**; **L−J = +1,67**; **L−K = +1,91**.
  Chênh lệch stab9v: L−B = −0,50; L−J = +0,90; L−K = +0,58.
- **L BỊ BÁC:** L không tái hiện lợi của K (−1,89 vs B pooled 269) và tệ
  hơn J ở cả stab10 lẫn stab9v. Trong đợt, L−B270 = −0,62 (18,60 vs
  19,22) — nhỏ hơn nhiều so với K−B269 = −2,12 trong đợt. K vẫn là arm
  tốt nhất stab10 (16,69); G vẫn tốt nhất stab9v (17,46). Mọi arm KHÔNG
  ĐẠT bar ≤15 (K cách 1,69; L cách 3,60).
- Giải thích (không kết luận cứng — n=6, nhiễu run lớn): gate cao hơn có
  thể CHỌN attempt tracked cao hơn → MAE thấp hơn (K), trong khi gate 6
  chấp nhận ngay attempt tracked 6–7 → mất lợi đó; đồng thời L1 INVALID
  (tracked=4) cho thấy tracked bị đè bởi tải máy, không phải bởi gate.
  MIN_TRACKED không phải lever quyết định — hoặc hiệu ứng của nó nhỏ hơn
  nhiễu liên-run (B 270 đã 19,22 so với B 269 18,81). H1 VẪN MỞ.

### §5.3 Số phương pháp MỚI (chỉ để ghi nhận thí nghiệm — KHÔNG dùng phán)

- B1 mới: stab10 22,29/18,11/14,35 (mean 18,22), static 4,75. V1/V2 xem
  §4.2. Số mới lệch khỏi số cũ cùng snapshot tới ~1,3 (static B1:
  4,75 mới vs 4,20 cũ) — tuyệt đối không so được với pooled cũ; đừng đọc
  số mới thành "B đã cải thiện".

## §6. FPS — 0 clean run (máy tải nặng suốt đợt)

| run | off | stab10 | bal | stab/off | kết luận |
|-----|-----|--------|-----|----------|----------|
| B1 | ? (FAIL "không playing") | — | — | — | FAIL, main exit=1 → seek bỏ qua |
| L1 | 10,77 | 7,68 | 2,57 | 0,71× | SAP — loại |
| B2 | 5,58 | 2,44 | 0,24 | 0,44× | SAP — loại |
| L2 | 4,69 | — | — | — | SAP — loại |

- V1 off 2,67 / V2 off 3,42 (cả hai stab/bal "không playing" → FAIL).
  LoadAvg mở đầu các run 270: 1,10–9,19 (1 phút) — máy chạy 13 luồng
  song song (P3 drule, P4 harness, T8 chromium, ...); paintsSnap trong
  lúc snapshot chỉ ~2/s (bình thường ~20/s). FPS đợt này không đo được
  gì thêm — đừng đọc SAP thành "FPS tệ đi".
- **Pooled FPS 261–270 GIỮ 0,93× trên đúng 2 clean run** (0,85 + 1,01)/2.
  Cần thêm clean run; đợt 270 không đóng góp run sạch nào.

## §7. Validity / settle / reseed / static-seek (phương pháp CŨ)

### §7.1 Validity + skip

- B1: 15/15 valid, toàn bộ attempt-1. B2: 23/23 valid (attempt-1: 22,
  attempt-2: 1). L2: 23/23 valid, toàn bộ attempt-1.
- L1: 15 total (main-only), 14 valid, **1 invalid: shaky720/bal-t1**
  (attemptsHistogram {'1': 11, '2': 2, '3': 2} — bal-t1 thử 3 lần, tracked
  cao nhất = 4 < 6; **tracked=4 < 5 nên snapshot này fail ở MỌI gate
  ≥5** — do tải máy đè tracked (paints ~2/s), không phải lỗi gate 6).
- LoadAvg trước FPS: B1 3,72/6,18/5,73; B2 0,61/3,95/5,11; L1
  12,91/7,69/6,15; L2 0,66/3,61/4,99.

### §7.2 Reseed scan (reseed-scan270.py)

- B1: 15 played, drops 56, **GIỮA LUỒT PHÁT: 0**, BIÊN playId: 56.
  tailFull bước lùi CÙNG playId: **0**.
- B2: 16 played, drops 60, GIỮA: 0, BIÊN: 60. tailFull: 0.
- L1: 15 played, drops 65, GIỮA: 0, BIÊN: 65. tailFull: 0.
- L2: 16 played, drops 37, GIỮA: 0, BIÊN: 37. tailFull: 0.
- **Kết luận: không có reseed giữa lượt phát, không có bước lùi trong dung
  sai ở đợt 270.**

### §7.3 raw-wait settle (means-270-p1.py, attempt được chọn theo gate từng run)

- B1: exact=3 stable=12 (15 played), rawCt==targetT 3/15, overshoot 0,285.
- B2: exact=2 stable=14 (16 played), 2/16, overshoot 0,344.
- L1: exact=2 stable=13 (15 played), 2/15, overshoot 0,378.
- L2: exact=1 stable=15 (16 played), 1/16, overshoot 0,211.
- Overshoot 270 (0,21–0,38) lớn hơn hẳn 269 (0,09–0,18) — máy chậm, phát
  ì ạch (paints ~2/s); compare dùng displayedFrameIdx nên MAE vẫn đúng
  khung hiển thị, nhưng quỹ đạo stabilize có lịch sử khác (ít frame hơn).

### §7.4 Static/seek qua biên v4 (phương pháp CŨ — cho T1)

- **static720/stab10:** 270: B=4,20 / L=4,38 ở CẢ 2 rep (spread B–L 0,18
  mỗi rep) — giống hệt 268 (B=4,20/J=4,38) và 269 (B=4,20/K=4,38).
  Frozen 261–265: 2,29. Hồi quy ổn định, xác định, theo arm.
- **Seek comb720/deint-d05 (OLD):** B2 = L2 = **6,0531 / 6,3343 / 6,549**
  (giống hệt nhau, giống hệt 269). Noisy720/d05 5,672; interlaced720/deint0
  2,6707; noisy1080/d05 5,1933; shaky1080/bal B2 20,22 / L2 17,50.
- Seek NEW-method (B2): 6,40/6,59/6,78 — lệch khỏi OLD ~0,35: thêm bằng
  chứng phương pháp mới đổi số tuyệt đối.
- **Lỗi kit:** `compare-270-p1-seek-runL.mjs` còn trỏ SCRATCH
  `headed-parity-runK` (sót khi đổi tên runK→runL) → compare-seek của L2
  exit=1, không có file `compare-270-p1-seek-runL-results.json`. Số seek
  OLD của L2 lấy từ file -OLD chính (đủ snapshot seek trong manifest) —
  không mất số liệu; chỉ thiếu file seek-compare riêng. Sửa SCRATCH ở đợt
  sau (không kịp trước FREEZE — ghi nhận, không sửa vội trong cửa).

## §8. DECODE + W1 + reboot + dist — timeline đợt 270

### §8.1 Reboot

- **Boot #251** (boot lúc mở đợt, vẫn chạy lúc chốt): boot_id
  `39eb89b3-501f-4915-9adc-a7b80b27f974`, btime 1796891301 = 08:28:21Z.
  **KHÔNG có reboot nào trong đợt 270** (không có boot mới sau 08:28:21Z
  tới lúc chốt ~10:33Z). Kernel 7.0.0-56-generic.

### §8.2 Cửa DECODE-270 + W1

- DECODE-270 measuring mở lúc ~08:54Z (marker HIỆN ở cả
  `hidden_files/DECODE-MEASURING` và `repo-1/DECODE-MEASURING`, P1 thấy
  lúc 08:57Z); **GO 09:34:00Z** (waiter P1 debounce 60 s — marker vắng 60 s
  liên tục). Mọi run parity bắt đầu sau GO. Kit copy + sửa kit + tsc +
  build-verify đều làm TRƯỚC khi marker lên (gate CLEAR 08:51Z) hoặc chỉ
  ghi /tmp trong lúc measuring — 0 file ghi vào workspace trong cửa (theo
  thiết kế; P3/T10 đối chiếu).
- Không thấy marker W1-ACTIVE trong cả đợt (gate270.sh pass ở đầu mỗi run
  + trước mỗi lần ghi LIMITS).
- O8 verify KHÔNG chạy trong đợt này (không phải nhiệm vụ P1-270; T8/T56
  owner — xem §9).

### §8.3 Dist / bundle

- Bundle lúc mở đợt = bundle cuối đợt: `index-DSS_eF7i.js`, **1.861.653 B**,
  md5 `2fd52e1706bd350bf65c1642c08ed715`, mtime 04:03:11.998Z.
  **KHÔNG rebuild dist trong đợt 270** (source app không đổi).
- Build-verify của P1 ~09:0xZ (vite build ra `/tmp/dist270-base-verify`,
  exit=0): byte-identical `index-DSS_eF7i.js` — build xác định.
- Các run B/L build ra `/tmp/dist270-run$RUN-rep$REP` và KHÔNG copy vào
  dist/ (dist giữ nguyên DSS_eF7i suốt đợt).

## §9. Kit, kiểm chứng cuối, bàn giao

### §9.1 Kit `hidden_files/round270-p1/` — thay đổi trong đợt

- Copy từ round269-p1; xóa dir run 269 + log 269; đổi tên 269→270 + sed
  nội dung (đã verify không còn "269" trong script pipeline — trừ file
  lịch sử `bench-k269.mjs` +
  `clicktest-enhance-preview269-pipe.mjs` giữ nguyên tên/nội dung 269,
  không dùng trong pipeline 270).
- `run270.sh`: thêm case L (MIN_TRACKED=6); STAGE `/tmp/dist270-*`;
  compare-seek L → `compare-270-p1-seek-runL.mjs`.
- `probe-270-p1-parity.mjs`: env `P1_270_*`; WIN override
  `P1_270_WIN_W/H`; SNAP_FN chuẩn hoá 1280×720 + lưu `.rgb-raw` + ghi
  `rectRaw`/`norm`/`meanRaw` vào manifest.
- `merge-270-p1.mjs`: copy thêm `.rgb-raw` (sửa 09:43Z, xem §4.3).
- `compare-270-p1.mjs` + 2 seek script: ghi `rectRaw`/`norm` vào hàng
  compare; note phương pháp mới. **Sót:** seek-runL còn SCRATCH runK
  (xem §7.4).
- `means-270-p1.py`: thêm H270/RUNS 270 (B/L)/ARMS L; **đọc file -OLD cho
  đợt 270** (phương pháp cũ — quyết sau khi rect-fix thất bại); FPS pooled
  261–270.
- `skip-270-p1.py` / `reseed-scan270.py`: RUNS B/L + ARMS L (skip lỗi
  `KeyError: 'L'` lần đầu — đã sửa ARMS + chạy lại exit=0).
- Script ngoài kit (ở /tmp, không stage): `/tmp/rect-verify270.py`
  (MAE-cu từ `.rgb-raw`), `/tmp/rect-compare-old270.py` (ghi
  `compare-270-p1-results-OLD.json`), `/tmp/check-snapfn.cjs` (kiểm cú
  pháp SNAP_FN — OK trước GO).

### §9.2 Kiểm chứng cuối (source baseline đã khôi phục, 10:23:46Z)

- Khôi phục baseline: NO_DELAY=false, STRIDE1=false (sed + grep verify);
  MODE=frame, STRIDE=2, CENTER/GAUSSIAN/WINDOW_H/FULLRES=false.
  md5 stabilizePreview.ts sau khôi phục = `fd553a32…` (khớp 269 sau khôi
  phục). preview.tsx không đổi trong đợt.
- `npx tsc --noEmit`: **exit=0** (chạy 10:30Z trên source đã khôi phục;
  đã pass từ trước GO trên cùng source).
- Vite build-verify: exit=0, byte-identical DSS_eF7i (xem §8.3).
- Suite unit stabilizePreview (245–266+269) KHÔNG chạy lại trong đợt này
  (không đổi source app; test 269 đã pass ở 269 trên cùng source; hết
  thời gian trước FREEZE — ghi rõ giới hạn, không mạo nhận đã chạy).
- exp-traj270 chạy trong mỗi run (file `exp-traj270-results.json` từng
  run dir; GT cross-check trong file — P1 không trích số est_err trước
  FREEZE, ghi rõ giới hạn).

### §9.3 Bàn giao

- **T8/T56:** O8 trên #251/bundle DSS_eF7i (F-268-T8-4 đã ĐÓNG ở 269 —
  không cần verify lại trừ khi UI đổi; P1-270 không đụng UI).
- **T1-270:** số đo static/seek §7.4 (static B 4,20/L 4,38; seek OLD
  6,05/6,33/6,55 giống hệt; noisy 5,67; deint 2,67) + rect-fix THẤT BẠI
  (§4 — hướng đúng: cố định rect ở app, giao đợt sau) + bundle DSS_eF7i.
- **P2-270:** tone/volkey đo trên bundle DSS_eF7i (P1 không đo tone đợt
  này — xem §0); FPS 270 0 clean run (máy tải nặng).
- **T10:** push #12 merge gồm 264+265+266+268+269+270. File stage đợt này:
  LIMITS này (source app KHÔNG đổi — không có file source nào stage từ
  P1-270). **Chú ý:** dist/ KHÔNG đổi trong đợt 270 (không rebuild).
- **H1:** vẫn mở. L bị bác (18,60); K vẫn tốt nhất (16,69) nhưng chưa đạt
  bar; (b) full-res vẫn không khả thi. P1 không đề xuất arm M trong đợt
  này — hướng tiếp theo do parent/T1 quyết.
