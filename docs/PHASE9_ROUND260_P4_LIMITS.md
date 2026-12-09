# PHASE 9 — ROUND 260 — P4 LIMITS (harness N2a + đối chiếu P1 A/B/C + tone)

- Luồng: P4-260 (N2a / recon A/B/C / đính chính P3).
- Mở đợt: 17:35:51Z 08/12/2026 (00:35:51 +07 09/12). Hạn cứng: 20:35:51Z.
- Boot lúc mở: #226 (btime 1796745142 = 15:52:22Z, boot_id
  `86e54f40-e21d-45a5-a8e8-a037757c5afb`). Reboot #46 (#226→#227) ~17:52:58Z
  giữa đợt; boot #227 btime 1796752378, boot_id
  `a4ea1cdc-f647-47fb-9516-efc94bb9c6fc` (xem §7).
- Neo parent-259 (§14.2-259, agg `docs/PHASE9_ROUND259_LIMITS.md` 71.751 B /
  51c66d3e): N2a lần 61 HOLD UNMET (55/56 ×3); DECODE 107 → 113 (6 F, TÍNH P4);
  MAE A/B/C 19,02 / 19,74 / 20,22; H1 VẪN MỞ.
- P3-260 đã nộp: `docs/PHASE9_ROUND260_P3_LIMITS.md` 54.950 B /
  `6dfc26065f66880d61516a30a814a3dc` (18:58Z, `.done` 18:59Z).
- P1-260 đã nộp: `docs/PHASE9_ROUND260_P1_LIMITS.md` 21.520 B /
  `bb76a31630bf10299e18696464db2faf` (19:15Z, `.done` 19:15Z).
- P2-260: **CHƯA NỘP LIMITS lúc P4 chốt** (~19:31Z) — xem §4 [PENDING-P2].

## §0. Tóm tắt sản phẩm (1 dòng)

Sửa gốc bước lùi −3 của P1 có hiệu lực (0 reseed −3 giữa lượt phát trong cả 5
run, 259: 7 sự kiện); MAE gộp A/B/C 18,31 / 20,25 / 16,00 — không arm nào ≤ 15,
**H1 VẪN MỞ**; tone 0/56 ĐẠT, vid đầu cửa sổ 1/4 sạch (chuỗi GIỮ 0); (A) ĐẠT
ứng viên (chuỗi 1 → 2 đề xuất); FPS sạch chỉ 2/5 run, mean đúng 1,00×.

## §1. N2a lần 62 — HOLD UNMET, lần thứ 62

- 3 run qua `run-parity260.sh`, rc=1 mỗi run (kỳ vọng). **55/56 ×3, noted 11.**
  generatedAt: run1 17:41:27.882Z, run2 17:42:25.812Z, run3 17:43:36.605Z.
- Reports `parity260-report-runrun{1,2,3}.json` (+ `-attempt1`), 101.919 B mỗi
  file; md5 run1 `6928b09b…`, run2 `434cd57e…`, run3 `08f786d0…`.
- Case fail duy nhất giống hệt bit-for-bit các đợt 254–259:
  `N2a-pitch-artifact-440`, worst_err_st 0.39800236722239146,
  **worst_AM_depth 0.533859756390392 > 0,35**, worst_sideband_ratio
  0.16009137668798298.
- Diff vs 259: chỉ 4 giá trị wall-clock ffmpeg decode mỗi run
  (N11b-decode-time-300-600s-*).
- `reverseAudio.ts` md5 `3130b485…`, `reverseAudioWiring.ts` `af64718c…` —
  KHÔNG ĐỔI vs 259.
- Extract: `scratch/n2a260-extract.txt` (3.831 B).
- Chạy trên boot **#226** (trước reboot #46).

## §2. Đối chiếu P1 A/B/C 260 — MAE CHÍNH THỨC, 5 RUN (A/B ×2 lần lặp + C ×1)

### §2.1. MAE chính thức — gộp 2 lần lặp (P4 = P1, hiệu 0,0000)

Quy ước thư mục của P1 (ghi trong `means-260-p1.py` L21–24, P4 đã xác minh bằng
probe `when`): **rep1 = dir `-retry1` (chạy trước), rep2 = dir chính (mới
nhất)** — tên dir ngược trực giác vì `run260.sh` đổi tên run cũ thành
`-retry1` khi chạy lại. Probe `when`: A rep1 18:48:43Z, A rep2 19:02:18Z;
B rep1 18:52:52Z, B rep2 19:08:42Z; C rep1 18:56:47Z.

| Arm | stab10 gộp | stab15 | stab21 | stab9v | bal | none | n |
|-----|-----------|--------|--------|--------|-----|------|---|
| A (time-33) | **18,31** (sd 1,92; 15,48–20,96) | 19,23 | 16,63 | 18,05 | 18,42 | 8,50 | 6 |
| B (frame-2) | **20,25** (sd 4,19; 16,35–27,83) | 14,96 | 15,00 | 16,74 | 19,02 | 15,29 | 6 |
| C (off) | **16,00** (sd 2,99; 12,60–18,20) | 14,64 | 15,05 | 15,23 | 16,56 | 2,26 | 3 |

- Từng lần lặp (stab10): A rep1 17,65 vs rep2 18,97 (lệch 1,33); B rep1 18,84
  vs rep2 21,66 (lệch 2,82 — rep2 có 1 giá trị 27,83 kéo mean); C rep1 16,00.
- Chênh lệch arm (stab10 gộp): B−A = +1,94; C−A = −2,31; C−B = −4,25.
  Arm tốt nhất stab10 và stab9v đều là C (off).
- **H1 VẪN MỞ** — không arm nào ≤ 15. So với 259 (19,02/19,74/20,22):
  A −0,71, B +0,51, C −4,22.
- Slot `none` BÁC BỎ làm noise-control (tiếp tục quyết 259): spread liên-arm
  `shaky720/none` 15,89 (A 2,26 / B 18,15 / C 2,26); các slot control khác
  spread 0,00 (static720/stab10 2,29; noisy720/d05 5,25; noisy1080/d05 4,81;
  interlaced720/deint0 2,40; comb720/deint-d05 6,00).
- Seek-compare **5,7087 / 5,9985 / 6,2161 trong CẢ 5 run, byte-identical
  với 259**.
- KHÔNG pooled-3 gộp arm (sai phương pháp — 3 run là 3 config khác nhau,
  theo `means-260-p1.py` của P1). Mean gộp 3 arm stab10 = 18,88 chỉ ghi để
  rõ, không dùng kết luận.

### §2.2. Đối chiếu recon — P4 tính lại độc lập từ .rgb thô

- Copy 5 dir run của P1 vào kit P4 (`headed-parity-p1run1`,
  `-p1run1rep1`, `-p1runB`, `-p1runBrep1`, `-p1runC`) — kiểm `comm` md5:
  **5/5 diff-lines = 0** (byte-identical).
- Chạy 5 script compare recon (`compare-260-p4-p1run{1,1rep1,B,Brep1,C}.mjs`,
  rc=0 mỗi script, gate CLEAN trước mỗi lần chạy) — tái hiện compare từ
  probe JSON + 23 file `.rgb` + render tham chiếu 245 (BT.709).
- **Field-diff P1 vs P4: 2.875 field, 0 diff** (5 run × 25 hàng × 23 field,
  trừ `hook`/`attempts` so riêng) — xem `scratch/mae-fielddiff260-p4-out.txt`.
- Means P4 tính lại độc lập (`scratch/means-260-p4.py` cho rep2 + gộp):
  **mọi mean theo arm/lần lặp khớp P1 tới 4 chữ số thập phân, hiệu 0,0000**
  — xem `scratch/mae260-p4-summary.txt`. Lưu ý: `means-260-p4.py` trong kit
  chỉ đọc 3 dir rep2 (A rep2/B rep2/C rep1); P4 tính thêm rep1 + gộp bằng
  script nội tuyến, kết quả đã lưu trong `mae260-p4-summary.txt`.

### §2.3. FPS cửa sổ 4 s — SẠCH 2/5 RUN, mean đúng 1,00× (KHÔNG chắc chắn)

Đọc trực tiếp từ `run-{A,B,C}.log` (mỗi log chứa cả 2 lần lặp: rep1 = khớp
ĐẦU, rep2 = khớp CUỐI — P1 đã sửa lỗi script lấy khớp cuối cho cả 2 rep;
P4 xác minh bằng khớp đầu/cuối của log):

| Run | off | stab10 | bal | stab/off | Kết luận |
|-----|-----|--------|-----|----------|----------|
| A rep1 | 11,73 | 7,93 | 2,11 | 0,68× | SẬP (off < 18) |
| A rep2 | 11,21 | 7,13 | 2,40 | 0,64× | SẬP (off < 18) |
| B rep1 | 29,19 | 26,93 | 17,19 | 0,92× | SẠCH |
| B rep2 | 8,55 | 1,86 | 2,95 | 0,22× | SẬP (off < 18) |
| C rep1 | 23,20 | 25,07 | 15,27 | 1,08× | SẠCH |

- **FPS sạch: mean 1,00× trên 2/5 run sạch (0,92× + 1,08×)** — đúng ngưỡng
  1,00× nhưng chỉ trên 2 run; diag 0,34×. Dao động lớn theo tải máy
  (loadavg trước đo: A rep1 0,31/2,33/2,25; B rep2 7,55/5,14/3,94).
  **KHÔNG kết luận chắc chắn rằng stab đạt 1,00×; cần đo lại khi máy thật
  sự yên** (đồng thuận với P1 §4).
- RenderFrame profile (run sạch): B rep1 stab mean 11,69 ms (n=112, track 63
  lần, skipped 47); C rep1 stab mean 13,85 ms (n=122, track 117 lần).

### §2.4. Quỹ đạo / validity / settle / gap −3 (từ probe JSON gốc)

- Validity: **23/23 valid mọi run** (5 run).
- Attempt 2: A rep1 1 slot (`shaky1080/bal`); B rep2 2 slot
  (`static720/stab10`, `shaky1080/bal`); A rep2 / B rep1 / C rep1: 0.
  Tổng 3 slot attempt 2 trong 5 run, đều do tracked < MIN ở attempt 1.
- Settle (attempt được chọn): exact + stable **23/23 mọi run**; budget 0,
  unknown 0. Từng run (16 snap played): A rep1 exact 8/stable 8;
  A rep2 exact 4/stable 12; B rep1 exact 5/stable 11; B rep2 exact 0/stable
  16; C rep1 exact 5/stable 11.
- rawCt ≈ targetT (|rawCt−T| < 0,05, định nghĩa của `means-260-p1.py`):
  A rep1 8/16, A rep2 4/16, B rep1 5/16, B rep2 0/16, C rep1 5/16.
  Overshoot |rawCt−targetT| mean: 0,085 / 0,140 / 0,087 / 0,127 / 0,079.
- Gap −3: **duy nhất 1 sự kiện** — B rep1, `static720/stab10` att 1,
  frameIdx 144 ← prevFrameIdx 147, playId 16 ← 15, lab tick 144
  rvfc → ct-fresh sau pause (seed do đổi clip, đúng thiết kế).
  **0 gap −3 giữa lượt phát (cùng playId) trong cả 5 run** (259: 7 sự kiện)
  — sửa gốc có hiệu lực.
- skipDeltaPlayed / trackDeltaPlayed (từ `skipSummary`): A rep1 34/323;
  A rep2 10/290; B rep1 275/444; B rep2 47/272; C rep1 6/703.
- Ghi chú wording (KHÔNG phải đính chính số): (i) P1 §5 viết "Chỉ 1 slot
  cần attempt 2 trong cả đợt (A rep1)" — đọc theo tổng đợt là 3 slot
  (A rep1: 1 + B rep2: 2); bảng §2.3 và phần còn lại của §5 ghi đúng.
  (ii) "rawCt==targetT" trong log của `means-260-p1.py` thực chất là
  |rawCt−T| < 0,05, không phải bằng chính xác.

## §3. Fail-stop, guard, đối chiếu P3-260 17/17 — KHỚP TỪNG SỐ

### §3.1. Guards (gate CLEAN trước mỗi lần ghi — `check-gate260.sh`)

- Fail-stop rc=3 (F-240-P4-1 giữ). Playfalse mock rc=0 — VERDICT
  "FIX (A) ĐÃ KIỂM CHỨNG". Playfalse A/B rc=0 — P4-AB: PASS — 27 ✓.
- tsc-fromroot rc=0 (log 0 B), tsc-appsweb rc=0 (log 0 B).
  parity-test 40/40 PASS rc=0. Wide-rederive rc=0: KẾT HỢP 20/20 | band
  20/20 | WIDE 20/20 (nguồn fallback round206-p1 — chưa có chrome JSON
  round260-p1 lúc chạy).
- Chia boot: N2a + fail-stop/playfalse/tsc-fromroot chạy trên **#226**;
  tsc-appsweb/parity-test/wide + P3 recount chạy trên **#227**.

### §3.2. Cửa DECODE/W1 — timeline gate + TỰ KIỂM DECODE (0 file P4)

- P3 S1 **[17:45:27Z, 17:48:49Z]**, G1 24 s [17:48:49Z, 17:49:13Z],
  D1 [17:49:13Z, 18:24:48Z], GO 18:24:48Z.
- W1-ACTIVE lên lại ~18:30Z (T4 đo W1, marker touch 18:29:34Z + 18:32:22Z);
  gate CLEAN thoáng 18:29:16Z rồi BLOCKED, CLEAN lại 18:45:15Z.
- Guards tsc-appsweb/parity-test/wide bị BLOCKED 17:46:39Z — không ghi file
  nào trong cửa.
- **Tự kiểm DECODE (P4): stat toàn bộ 354 file P4** (kit round260-p4 +
  4 script repo `parity260-run.mjs`, `parity260-run-test.mjs`,
  `playfalse260-run.mjs`, `playfalse-trigger260.test.ts`) → **0 file có
  birth/mtime trong S1/G1/D1**. Quét DECODE của P3 cũng liệt kê 0 file P4.
  Đợt này KHÔNG có sự cố ghi trong cửa như đợt 259.
- Ghi nhận (không phải đính chính): P1 LIMITS §13.5 ghi S1 17:45:45Z, khác
  P3 17:45:27Z 18 s — có thể là giờ waiter của P1 poll được marker, không
  phải birth marker.

### §3.3. Đối chiếu P3-260 17/17 — KHỚP TỪNG SỐ (P4 đếm lại độc lập từ JSON gốc)

6 JSON gốc đều bundle `index-DJQzwyP8.js`, bundleBefore = bundleAfter;
smoke boot 226, driver boot 227.

| # | Mục | P3-260 | P4 đếm lại |
|---|-----|--------|-----------|
| 1 | Records driver | 35.485 (long 7.678 / a 6.789 / b 7.043 / c 7.027 / d 6.948) | KHỚP |
| 2 | Records smoke / tổng | 2.443 / 37.928 | KHỚP |
| 3 | playOk Δ toàn-pass | driver 1.526 / smoke 145 | KHỚP |
| 4 | playOk Δ ph1-only | driver 1.070 / smoke 56 | KHỚP |
| 5 | loopAhead Scheduled | driver 2.000 / smoke 188 | KHỚP |
| 6 | loopAhead Adopted | driver 474 / smoke 43 | KHỚP |
| 7 | holdLoopRestart | driver 0 / smoke 0 | KHỚP |
| 8 | Clamp toàn-pass | driver 44 bước Δ46 / smoke 2 bước Δ3 | KHỚP |
| 9 | Clamp phân loại | 44 (iii) + 0 (i) + 0 KHAC | KHỚP |
| 10 | Clamp ph1-only | driver 26 bước Δ28 / smoke 0 | KHỚP |
| 11 | Replay ph≤270.6 | driver 0 / smoke 0 | KHỚP (cả 2 phương pháp: clamp-scan + replay260-p4.py) |
| 12 | (A) RMS=0 + tiếng đầu + chuỗi ≥3 | 0 mẫu mọi pass; tiếng đầu long 142/a 144/b 163/c 105/d 103/smoke 274; 0 chuỗi ≥3 | KHỚP |
| 13 | playFalse | 0 mọi pass/pha | KHỚP |
| 14 | PFR | 0/333 (lũy kế 327+6) | KHỚP |
| 15 | recCount quirk | a len−1; b len; c len−1; d len−1; long len−1; smoke len | KHỚP — **quirk ĐỔI so với 259** (259: len−1 với a/b/smoke; = len với c/d/long) |
| 16 | J live / J15 / N11b | J live ph1 27/27, 0 trượt; J15 0/1.481, biên 0,318 s; N11b n 75→78, median 2,380→2,333, mean 3,048→3,005, DAT 70/78 | KHỚP |
| 17 | Flush / demux / re-decode / drift / sampler | Flush ≥6 s ph1 0/32, mọi pha 0/48; demux >900 ms 1 mới (long rebuild #7, 1.095 ms) → pool 70→71; re-decode 2/5 nhanh hơn → 160/210; drift 68 cụm / 683 thô / 682 lọc; sampler v2 KHÔNG CHẠY (early-rate 0/14) | KHỚP |

- **Đính chính P3: KHÔNG CÓ — 17/17 khớp từng số.**
- Ghi chú mục 16: script `n11b260-p4.py` bị STALE baseline (n=69, kết quả 254
  — cùng mẫu lỗi stale như P4-250/253/254 mà chính comment trong script
  cảnh báo). P4 đã tính lại ĐÚNG từ base list trong `round259-p3/final259.py`
  (n=75, median 2,380, mean 3,048, DAT 67/75) + 3 điểm mới 260 eligible
  (a 2,194 / b 1,690 / d 1,875; long 3,807 KHÔNG eligible loadPreClick 2,51;
  c 2,275 KHÔNG eligible load 1,53) → **n=78, median 2,333, mean 3,005,
  DAT 70/78** — khớp chính xác P3 `final260-out.txt` và §10.3-260. Kết quả
  đúng ghi trong `scratch/p3xcheck260-summary.txt`; file
  `n11b260-p4-check.txt` (n=72) là output của script stale, KHÔNG dùng.
- J15 xác minh bằng cách chạy lại `round260-p3/drule260.py` (chỉ đọc, in
  stdout): J15 trượt 0/1.481, biên nhỏ nhất khi ĐỦ 0,318 s; 27 rebuild mới
  đợt 260 đều "đủ cả 3" (D12/H3/H2); D12 trượt 3/1.481 đều cũ (224-a #1
  12,484 s; 226-c #7 17,497 s; 252-long #1 17,378 s).
- Drift: clusters 68 (long 21/a 12/b 7/c 15/d 13) — clusters JSON của P3 và
  P4 byte-identical; thô 683 (long 229/a 101/b 42/c 155/d 156), kept 682
  (lag filter chỉ bỏ 1 mẫu ở long); FROZEN chiếm đa số (661/682 kept
  over-bar).
- **(A) ĐẠT ứng viên** — 0 mẫu RMS=0 mọi pass, chuỗi 1 → 2 đề xuất (parent
  quyết ở §14.2-260). Drift TỆ HƠN vs 259 (64/488/486 → 68/683/682), chuỗi
  cải thiện 1 → 0 đề xuất (parent quyết).
- **DECODE: P3 đề xuất 113 → 120 (7 F: P1, T5, T8 trong S1; T4, T9, T10,
  T56 mới trong D1; G1 0 F theo tiền lệ).** P4 tự kiểm 0 file trong
  S1/G1/D1 (xem §3.2) nên không có F nào của P4.
- P3 §11 ghi nợ đối chiếu 259 đã đóng cả hai phía; quirk recCount 260 đã
  ghi để P4 đối chiếu (đã khớp, mục 15).

## §4. Tone cross-check — đối chiếu P2-260 ([PENDING-P2] — P2 CHƯA NỘP LIMITS lúc P4 chốt)

P2 đo trên bundle DJQzwyP8 (md5 `2fbf1676…`, started 19:03:39Z). P4 đếm lại
độc lập bằng script tự viết `scratch/tone260-p4.py` (tự cài lại phép tính RMS
theo cửa sổ từ `pan260{a,b,c,d}-results.json` + `render260-results.json`,
không import `analyze260.py` của P2) — output `scratch/tone260-p4-out.txt`.

- **TONE: 56 ô ngoài cửa sổ đầu, 0/56 vượt 0,055 dB; max chính xác 0,048114 dB**
  (lan b, stereo-mp3-steps, pan −0,5 R); top 5 toàn pan −0,5. Gồm cửa sổ
  đầu: 0/64, max 0,048114.
- **VID: 28 ô ngoài cửa sổ đầu, 0/28 vượt 0,12 dB; max chính xác 0,071711 dB**
  (lan d, vid-mp4-steps-long, pan −0,5 R); top 5 khớp P2. Gồm cửa sổ đầu:
  1/32 vượt (lan a −0,161104 dB).
- **Cửa sổ đầu vid (ngưỡng chuỗi 0,05 dB):** a −0,161104 VƯỢT,
  b −0,024126 sạch, c −0,101071 VƯỢT, d −0,050477 VƯỢT (d chỉ vượt
  0,000477) → 1/4 sạch, **chuỗi sạch GIỮ 0** (parent quyết).
- Sweep dropout thực [0,0,0,0] (thô [0,0,1,1]).
- Tất cả khớp `max260-results.txt` + `analyze260-results.txt` của P2 từng số.
- Volkey (từ `volkey260-analyze-run{1..8}.txt` của P2, 19:23Z) — v1 (tham
  chiếu vid, ngưỡng 0,12 dB, ngoài cửa sổ đầu): run1 1/14 (max 0,162);
  run2 0/14; run3 1/14 (max 0,204); run4 1/14 (max 0,138); run5 0/14;
  run6 5/14 (max 0,180); run7 1/14 (max 0,159); run8 3/14 (max 0,146).
  **Tổng v1: 12/112 ô vượt.** v2 (nội suy lưới ct đều 10 ms, verdict chính
  đợt 260 theo file của P2), max ngoài cửa sổ đầu: run1 0,163; run2 0,161;
  run3 0,162; run4 0,159; run5 0,162; run6 0,158; run7 0,162; run8 0,159 —
  cả 8 run đều > 0,12.
- kfvol xcheck (`render260-kfvol-xcheck-results.json`, 18:41Z; spec
  kfvol237, track volume 1,5): RMS L −25,334 / R −25,339 dB; windows L
  [−23,574 / −28,933 / −30,309 / −23,583 / −27,050 / −27,692 / −23,586 /
  −23,578]; R tương tự (±0,05); lr_ratio −0,005 dB; mono −28,347 dB.
  Verdict W1' là của P2 (chưa nộp) — P4 chỉ báo số đo thô.
- Clock: **chưa có `clock260-results.txt`** lúc P4 chốt — P2 chưa chạy/chưa
  nộp; không có số đồng hồ để đối chiếu đợt này.
- [PENDING-P2]: P2 chưa nộp LIMITS nên chưa có verdict tone/volkey/clock/W1'
  chính thức của P2 để đối chiếu; các số trên là P4 đếm từ file gốc của P2.

## §5. Batch + kiểm chứng

- P4 không stage file sản phẩm — chỉ 3 cờ: LIMITS này + `.done` 0 B +
  `phase9-round260-p4.txt` (NUL-delimited, 2 đường dẫn: LIMITS + `.done`).
- P1-260 bundle cuối: `index-kGV2iAMw.js`, 1.812.403 B, md5
  `ca7c2bf17554fec6459c0e052eff88ab`; css không đổi; flip 19:11:32Z; MODE
  frame. T8-260 đo O8 trên bundle này (P3 đo trên DJQzwyP8 — bundle trước
  flip).
- P3-260 thêm 4 file mới (theo LIMITS P3).

## §6. Kit + gate log + disk quota + reboot #46 + nợ cho 261

### §6.1. Kit P4-260 (không stage, chỉ tham chiếu)

`~/workspace/goals/capcut-clone-video-editor/hidden_files/round260-p4/` —
scratch chứa: `check-gate260.sh`, `run-parity260.sh`, `n2a260-extract.txt`,
`parity260-report-runrun{1,2,3}.json`, `failstop260-test.log`,
`playfalse260-out.txt`, `playfalse-ab260-p4-out.txt`, `tsc260-fromroot.log`,
`tsc260-appsweb.log`, `parity260-test.log`, `wide-rederive-260.log`,
`recount260-p4-out.txt`, `clamp260-p4-out.txt`, `drift260-p4-out.txt`,
`drift-tho260-p4-out.txt`, `early-rate260-p4-out.txt`, `a260-p4-out.txt`,
`phase260-p4-out.txt`, `replay260-p4-out.txt`, `p3xcheck260-summary.txt`,
`longA260-dive-{long,a,b,c,d}-out.txt`,
`longA260-normal-{long,a,b,c,d}-clusters.json`, `tone260-p4.py`,
`tone260-p4-out.txt`, `compare-260-p4-p1run{1,1rep1,B,Brep1,C}.mjs` +
stdout, `mae-fielddiff260-p4-out.txt`, `means-260-p4-out.txt`,
`mae260-p4-summary.txt`, `probe260-p4-out.txt`, `traj260-p4-out.txt`,
`drift260-stats.py`, `longA260-dive-p4.mjs`, `headed-parity-p1run{1,1rep1,B,Brep1,C}/`
(copy 5 run của P1 + compare recon của P4).

### §6.2. Gate log (kiểm gate trước MỌI lần ghi — `check-gate260.sh`)

- mae260-copy 19:24:53Z CLEAN; cmp260-run1 19:25:03Z CLEAN;
  cmp260-runB 19:25:23Z CLEAN; cmp260-runC 19:25:45Z CLEAN;
  cmp260-run1rep1 19:26:10Z CLEAN; cmp260-runBrep1 19:26:29Z CLEAN;
  fielddiff260 19:27:01Z CLEAN; means260 19:27:01Z CLEAN;
  mae260-pooled 19:27:41Z CLEAN; probe260 19:28:59Z CLEAN;
  traj260 19:29:19Z CLEAN; decode260-self 19:30:16Z CLEAN;
  limits260-write 19:30:30Z CLEAN.
- Các lần chờ bằng sleep nền: sleep 900 đầu bị runtime restart làm gián
  đoạn, không có output; sleep 1200 xong 18:13:58Z vẫn BLOCKED; sleep 900
  xong 18:29:06Z BLOCKED (W1); sleep 300 xong 18:35:07Z BLOCKED W1;
  sleep 600 xong 18:45:15Z CLEAN; sleep 900 xong 19:24:08Z — lúc đó P1
  LIMITS đã nộp + P2 có volkey run1–8.

### §6.3. Disk / quota / /tmp

- Disk còn ~50 GB trống lúc mở đợt (kiểm 259); 5 dir run P1 copy ~155 MB.
- /tmp wipe là TOÀN BỘ /tmp lúc mỗi reboot (khép mâu thuẫn 259 (p)(15),
  theo P1 §6).

### §6.4. Reboot #46 — THẬT (xem §7)

### §6.5. Các luồng khác (đọc LIMITS cuối — không trích bản nháp)

Đã nộp lúc P4 chốt: T01, T1, T2, T4, T5, T7, T56, T8, P1, P3. P2 chưa nộp.
T9/T10 chưa rõ trạng thái — không thuộc nhiệm vụ P4, không phán thay.

### §6.6. Nợ cho 261 (chuyển tiếp)

- N2a lần 63 (chuỗi HOLD UNMET 62).
- `n11b260-p4.py` STALE baseline — 261 dùng base list từ `final260.py`
  của P3-260, không dùng script cũ.
- `means-260-p4.py` chỉ đọc 3 dir rep2 — 261 viết lại để đọc đủ rep1+rep2
  (hoặc giữ cách tính gộp riêng như đợt này).
- P2 chưa nộp LIMITS lúc P4 chốt — 261 cross-check sau khi P2 nộp, hoặc
  ghi rõ [PENDING-P2] như đợt này.

## §7. BỔ SUNG — Reboot #46 giữa đợt (xác minh trực tiếp trên đĩa)

### §7.1. Boot #227 — xác minh trực tiếp

- `uptime -s` 2026-12-08 17:52:58; boot_id `a4ea1cdc-f647-47fb-9516-efc94bb9c6fc`;
  btime 1796752378. Boot #226 sống 7.236 s. Journal reset — reboot thật.

### §7.2. Run nào chết dở theo #46?

- N2a (3 run), fail-stop, playfalse mock/A-B, tsc-fromroot đã xong trên #226
  trước reboot. tsc-appsweb/parity-test/wide + P3 recount chạy lại/chạy mới
  trên #227 — không run nào phải chạy lại vì reboot (các guard trên #227
  chạy sau reboot theo kế hoạch chờ gate).

### §7.3. Xác minh trực tiếp lần 2 (P4, ~19:31Z — nhiệm vụ bổ sung của parent)

- `uptime -s`: 2026-12-08 17:52:58; `boot_id`:
  `a4ea1cdc-f647-47fb-9516-efc94bb9c6fc`; `btime` 1796752378 (từ
  `/proc/stat`) — khớp T5-260.
- `/proc/1` start: Tue Dec 8 17:53:14Z (16 s sau btime — P1 đã ghi nhận:
  17:53:14Z là giờ start `/proc/1`, không phải btime).
- `journalctl --list-boots`: chỉ 1 boot (idx 0, a4ea1cdc…, first entry
  17:53:14) — **journal reset, xác nhận reboot thật**.
- `/var/log/dpkg.log`: **112.641 B @ 17:58:29Z** lúc P4 đo — KHÁC con số
  94 B của T5-260 (không có file `dpkg.log*` xoay vòng nào khác). P4 báo
  số đo trực tiếp này, không lấy 94 B làm số hiện tại (file có thể đã
  tăng sau reset, hoặc T5 đo đúng lúc reset).
- Đối chiếu T5-260 (đã nộp 18:39:14Z): T5 xác minh độc lập 5/5
  (btime/boot_id mới, journal reset, dpkg.log reset 94 B, triple (m) #227
  eids 14288–14290, /tmp wipe lại). **(m) #227 RAW = 1** (legs
  46,891/46,975/47,049 ms — cho T2-261).
- **#226 sống 7.236 s** (15:52:22Z → 17:52:58Z).
- Re-baseline kit: grep `86e54f40|1796745142` trên toàn kit round260-p4 →
  5 hit, **tất cả đều là provenance lịch sử** (3 dòng gate-check trong
  `parity260-runrun{1,2,3}-attempt1-stdout.log` ghi boot lúc chạy N2a trên
  #226; `clamp260-p4-out.txt` + `phase260-p4-out.txt` ghi boot của smoke
  run — smoke chạy thật trên #226, driver trên #227, đúng như P3 ghi).
  **0 script/config nào lấy #226 làm boot hiện tại**; 4 script repo
  (`parity260-run.mjs`, `parity260-run-test.mjs`, `playfalse260-run.mjs`,
  `playfalse-trigger260.test.ts`): 0 hit.
- Ghi chú S1: T5-260 ghi S1 17:45:45Z; P3 ghi 17:45:27Z; P1 §13.5 cũng
  17:45:45Z. P4 tự kiểm DECODE dùng biên sớm 17:45:27Z (bảo thủ) → 0 hit
  vẫn đứng với cả hai biên. Driver restart 17:49:13Z (marker flap, = cuối
  G1), GO 18:24:48Z.
- P2-260: vẫn CHƯA NỘP LIMITS lúc nộp lại này (kiểm 19:31:39Z) —
  [PENDING-P2] giữ nguyên như §4.
