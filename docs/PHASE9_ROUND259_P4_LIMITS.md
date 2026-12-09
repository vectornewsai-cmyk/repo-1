# PHASE 9 — ROUND 259 — P4 LIMITS (harness N2a + đối chiếu P1 A/B/C + tone)

**Luồng:** P4-259 — N2a / MAE đối chiếu / đối chiếu P3 17/17 / tone cross-check.
**Mở đợt:** 14:35:51Z 08/12/2026 (21:35:51 +07). **Hạn cứng:** 17:35:51Z. **Hạn nộp sớm:** ~16:35:51Z. **P4 đóng cờ:** ~2026-12-08T16:14:22Z (trước hạn nộp sớm ~16:35:51Z; bản đầu 16:12:27Z + §7 bổ sung xác minh #45).
**Boot đo:** #225 (btime 1796740064 = 14:27:44Z, boot_id `ba3acf6f-f3e2-4f26-bbb2-c992b06803ec`) — TẤT CẢ đo của P4 (N2a, MAE recon, P3 cross-check, guards) chạy trên #225, TRƯỚC reboot #45 (15:52:22Z). Boot hiện tại lúc nộp: #226 (btime 1796745142 = 15:52:22Z, boot_id `86e54f40-e21d-45a5-a8e8-a037757c5afb`) — xem §6.
**Neo parent-258:** agg `docs/PHASE9_ROUND258_LIMITS.md` 85.174 B / md5 `3bc31f43`, ĐỢT SẠCH #39, (q) parent-258 = 51; r258 = 14/31/31/30; 204–258 = 692/3.044/2.859/2.815. Revert frame-2 đứng về MODE — NHƯNG bundle cuối ĐỔI: `index-DJQzwyP8.js` md5 `2fbf1676…` (P1-259 §1: frame-2 + sửa tracked=1; khác `5f134995` của 256–258 — đúng kỳ vọng vì có sửa code sản phẩm).
**KHÔNG PUSH.** Chỉ stage file text. Nộp đủ 3 cờ: LIMITS này + `.done` (0 B, tạo SAU khi LIMITS chốt) + `paths-loop/phase9-round259-p4.txt` (NUL-delimited).

## §0. Tóm tắt sản phẩm (1 dòng)

P1 sửa gốc tracked=1 (dung sai bước lùi ±1–2 frame) CÓ HIỆU LỰC đo được — 0 reseed + 0 hàng INVALID ở cả 5 run (258: reseed ở cả 3 run) và raw-wait settle 0/80 snapshot cạn ngân sách 25 s; nhưng MAE chính thức stab10 gộp A 19,02 / B 19,74 / C 20,22 — KHÔNG arm nào ≤ 15, H1 VẪN MỞ (chênh lệch arm nhỏ hơn dao động lặp-lại trong-arm); N2a lần 61 HOLD UNMET (55/56 ×3, cùng case fail bit-for-bit từ 254); tone arm A 0/56 ĐẠT (max 0,049627 dB) — P2 chưa nộp LIMITS lúc P4 chốt §4, xem §4; FPS sạch KHÔNG ĐO ĐƯỢC (0/5 run sạch, off 8,63–11,98 paints/s < 18).

## §1. N2a lần 61 — HOLD UNMET, lần thứ 61

- **Kết quả: 55/56 ×3** (11 noted) trên boot #225, cả 3 run rc=1 (rc=1 là kỳ vọng — 1 case CHƯA ĐẠT). Run 1: gate CLEAN 14:40:40Z, `generatedAt 14:42:52.037Z`. Run 2: gate CLEAN 14:42:56Z, `generatedAt 14:43:48.384Z`. Run 3: gate CLEAN 14:43:51Z, `generatedAt 14:45:32.560Z`. Reports `parity259-report-runrun{1,2,3}.json` (101.919 B mỗi file; md5 `523caf79…` / `0c75b27a…` / `3860b59e…`).
- **Case fail duy nhất, giống hệt bit-for-bit các đợt 254–258:** `N2a-pitch-artifact-440` ("pitch artifact @440Hz (sim)"), worst_err_st 0.39800236722239146, **worst_AM_depth 0.533859756390392 > 0,35**, worst_sideband_ratio 0.16009137668798298. **N2a lần 61 vẫn HOLD UNMET.**
- **Diff vs 258:** 63/67 kết quả giống hệt mỗi run; chỉ 4 khác biệt mỗi run, toàn wall-clock ffmpeg (run1: chirp 0.282 / longA 1.118 / polluted 1.586 / longB 0.895; run2: 0.274 / 1.018 / 0.987 / 0.921; run3: 0.564 / 1.988 / 3.774 / 3.666 — vẫn PASS). `reverseAudio.ts` md5 `3130b485…` và `reverseAudioWiring.ts` md5 `af64718c…` — KHÔNG ĐỔI vs 258.
- Extract: `round259-p4/scratch/n2a259-extract.txt` (10.002 B, md5 `bc502f7c…`).

## §2. Đối chiếu P1 A/B/C 259 — MAE CHÍNH THỨC, 5 RUN (A/B ×2 lần lặp + C ×1)

P1-259 LIMITS đã nộp (30.061 B, 15:58Z, `.done` có). P1 chạy **5 run** (A rep1 + A rep2, B rep1 + B rep2, C rep1) — P4 đối chiếu độc lập CẢ 5 run từ `.rgb` thô (ffmpeg + BT.709 lanczos, render 245 tái dùng), không chỉ rep2.

### §2.1. MAE chính thức — gộp 2 lần lặp (P4 = P1, hiệu 0,0000)

| Slot | A time-33 rep1 | A rep2 | **A gộp (n=6)** | B frame-2 rep1 | B rep2 | **B gộp (n=6)** | C off rep1 |
|---|---|---|---|---|---|---|---|
| **stab10** (t1/t2/t3) | **17,59** (22,15/16,43/14,20) | **20,45** (21,33/19,01/21,01) | **19,02** (sd 3,13) | **20,52** (20,82/16,28/24,45) | **18,96** (20,29/17,74/18,85) | **19,74** (sd 2,84) | **20,22** (24,85/17,89/17,93) |
| stab15 | 17,08 | 18,45 | 17,76 | 16,44 | 19,01 | 17,72 | 17,11 |
| stab21 | 16,48 | 14,49 | 15,48 | 19,23 | 18,83 | 19,03 | 15,92 |
| stab9v (gộp 9 giá trị) | 17,05 | 17,80 | **17,42** (sd 3,54) | 18,73 | 18,93 | **18,83** (sd 2,57) | 17,75 (sd 3,59) |
| bal | 18,02 | 16,34 | 17,18 | 17,56 | 20,38 | 18,97 | 17,55 |
| none | 14,75 | 14,75 | 14,75 | **2,26** | 14,75 | 8,50 | 14,75 |
| stab6 | 21,09 | 21,90 | 21,49 | 22,17 | 19,30 | 20,74 | 23,31 |
| static720/stab10 | 2,29 | 2,29 | 2,29 | 2,29 | 2,29 | 2,29 | 2,29 |
| noisy720/d05 | 5,25 | 5,25 | 5,25 | 5,25 | 5,25 | 5,25 | 5,25 |
| noisy1080/d05 | 4,81 | 4,81 | 4,81 | 4,81 | 4,81 | 4,81 | 4,81 |
| interlaced720/deint0 | 2,40 | 2,40 | 2,40 | 2,40 | 2,40 | 2,40 | 2,40 |
| comb720/deint-d05 | 6,00 | 6,00 | 6,00 | 6,00 | 6,00 | 6,00 | 6,00 |
| shaky1080/bal | 23,94 | 23,39 | 23,67 | 25,14 | 17,06 | 21,10 | 22,83 |
| stab15-vs-stab20 (alias) | 15,88 | 16,22 | 16,05 | 14,96 | 17,59 | 16,27 | 17,16 |
| stab21-vs-stab20 (alias) | 16,72 | 17,64 | 17,18 | 18,56 | 18,49 | 18,53 | 12,86 |

- **Đích MAE stab10 ≤ 15: KHÔNG ĐẠT ở cả 3 arm** (A 19,02 / B 19,74 / C 20,22). So với 258 (A 17,89 / B 18,86 / C 15,85): cả 3 arm đều tệ hơn (A +1,13 / B +0,88 / C +4,37 gộp; rep2: A +2,56 / B +0,10 / C +4,37); thứ tự arm đảo ngược lần nữa (258: C tốt nhất; 259: A tốt nhất).
- **Chênh lệch arm gộp (stab10):** B−A = +0,72; C−A = +1,20; C−B = +0,49. **Dao động lặp-lại trong-arm (stab10):** A rep1→rep2 +2,86 (17,59→20,45); B rep1→rep2 −1,56 (20,52→18,96) — LỚN HƠN mọi chênh lệch arm gộp. **H1 VẪN MỞ** (P1 §6 — P4 đồng thuận: dấu chênh lệch đảo ngay trong cùng đợt giữa 2 lần lặp).
- **`none` KHÔNG còn là noise-control** (P1 §3.3 — P4 đồng thuận): B rep1 none = 2,26 (rawCt=2,1) vs A/C = 14,75 (rawCt=2,067, byte-identical) — MAE `none` là hàm bậc thang của khung lấy mẫu, không phải thước đo ổn định. Cổng ổn định đúng: các slot xác định — spread **0,00** ở tất cả các lần lặp (static/noisy/deint/comb/seek — xem bảng trên).
- **Seek-compare tái hiện chính xác lần thứ 4 liên tiếp (256/257/258/259):** comb-seek1/2/3 = **5,7087 / 5,9985 / 6,2161**, giống hệt cả 5 run và cả 3 arm.
- **Cảnh báo outlier (P1 §5 — P4 xác nhận số):** A rep2 stab21-t1 = 9,10 (rep1 20,30); B rep1 stab10-t3 = 24,45; C rep1 stab10-t1 = 24,85 — dao động ±7–9 giữa các lần lặp trên cùng slot/thời điểm, trong khi slot xác định giống hệt nhau. Đây là nhiễu lấy mẫu (overshoot + trạng thái trajectory), không phải hiệu ứng arm.
- **Probe pass 26/26 cả 5 run, partial=False.** P1 sửa tracked=1 có hiệu lực: **0 reseed trong lượt phát được chọn ở cả 5 run** (80 snapshot played) + **0 hàng INVALID** (25/25 rows valid mỗi run); settle exact 4 / stable 76 / budget 0 — 0/80 snapshot cạn ngân sách 25 s (258: run C hầu hết snapshot cạn).

### §2.2. Đối chiếu recon — P4 tính lại độc lập từ .rgb thô

- **Field diff: 125 hàng × 24 trường = 3.000 trường, 0 sai khác** (25 hàng × 24 trường × 5 run: A rep1/rep2, B rep1/rep2, C rep1 — P4 compare JSON vs P1 compare JSON, từng trường). Recon script P4: `compare-259-p4-p1run{1,B,C}.mjs` (rep2/C) + `compare-259-p4-p1run{1,B}rep1.mjs` (rep1, sed-copy từ script chuẩn — kit không có script rep1 sẵn).
- **Mean theo arm (P4 | P1 | hiệu):** stab10 gộp A 19,0205 | 19,02 | 0,00; B 19,7378 | 19,74 | 0,00; C 20,2236 | 20,22 | 0,00. stab15 gộp A 17,7656/B 17,7251/C 17,1067; stab21 gộp A 15,4844/B 19,0311/C 15,9211; bal gộp A 17,1786/B 18,9694/C 17,5516 — KHỚP P1 §5 tới 2 chữ số thập phân ở mọi mục.
- **Mean gộp 3 arm stab10 = 19,88** — chỉ ghi rõ, KHÔNG dùng kết luận (trộn config, sai phương pháp — theo `means-259-p4.py`).
- **Skip từng snapshot (skipDelta gộp, P4 đếm từ probe JSON — KHỚP P1 §3.5):** A rep1 22 / A rep2 27 / B rep1 6 / B rep2 21 / C rep1 5. trackDelta: A1 309 / A2 292 / B1 205 / B2 268 / C 349. So với 258, skip→MAE vẫn không ủng hộ nhân quả (B rep2 skip 21 < A rep2 skip 27 nhưng stab10 B 18,96 < A 20,45; B rep1 skip chỉ 6 nhưng stab10 20,52 tệ nhất) — nợ 258 vẫn mở, cần run lặp lại cùng arm.

### §2.3. FPS cửa sổ 4 s — KHÔNG ĐO ĐƯỢC (0/5 run sạch)

| Run | Arm | off (paints/s) | stab10 | bal | stab/off | bal/off | Trạng thái |
|---|---|---|---|---|---|---|---|
| A rep1 | time-33 | 9,17 | 4,74 | 1,67 | 0,52× | 0,18× | SẬP (off < 18) — loại |
| A rep2 | time-33 | 10,19 | 6,41 | 8,28 | 0,63× | 0,81× | SẬP — loại |
| B rep1 | frame-2 | 8,63 | 5,97 | 1,25 | 0,69× | 0,14× | SẬP — loại |
| B rep2 | frame-2 | 9,76 | 7,92 | 4,99 | 0,81× | 0,51× | SẬP — loại |
| C rep1 | off | 11,98 | 15,00 | 10,19 | 1,25× | 0,85× | SẬP — loại |

- **Đích FPS sạch ≥ 1,00×: KHÔNG ĐO ĐƯỢC.** 0/5 run sạch → không có tỉ lệ sạch nào để báo cáo. Tỉ lệ stab/off thô (0,52–1,25×) chỉ ghi nhận, KHÔNG dùng làm kết luận (P1 §4 — P4 đồng thuận). So với 258 (2/3 run sạch 0,77×/0,91×): đợt này tệ hơn về điều kiện đo, không phải về code — máy tải nặng suốt đợt (loadavg trước FPS tới 7,67; 13+ luồng song song + 1 reboot).

## §3. Fail-stop, guard, đối chiếu P3-259 17/17 — KHỚP TỪNG SỐ

### §3.1. Guards (đều chạy trên boot #225, gate CLEAN trước mỗi lần ghi)

- **Fail-stop rc=3** — F-240-P4-1 vẫn giữ (test fail-stop 259, `failstop259-test.log`).
- **Playfalse mock rc=0** — VERDICT: "FIX (A) ĐÃ KIỂM CHỨNG — clamp C3-loop nổ đúng lúc trigger thật, playFalse giữ 0" (`playfalse259-out.txt`).
- **Playfalse A/B rc=0 — P4-AB: PASS — 27 ✓** (`playfalse-ab259-p4-out.txt`).
- **tsc-fromroot rc=0** (log 0 B — `npx tsc --project apps/web/tsconfig.json` từ root, bài học §4-257), **tsc-appsweb rc=0** (log 0 B).
- **parity-test 40/40 PASS rc=0** (`parity259-test.log`).
- **wide-rederive rc=0: KẾT HỢP 20/20 | band 20/20 | WIDE 20/20** (`wide-rederive-259.log`; source fallback về round206-p1 — chưa có chrome JSON round259-p1 lúc chạy).

### §3.2. SỰ CỐ TỰ BÁO — ghi file trong cửa DECODE S1 (P4 tự báo, parent phán F hay không)

- **Diễn biến:** marker DECODE S1 lên **14:45:45Z** (P3-259 §13.1). File đầu tiên của P4 trong đợt — `scratch/n2a259-extract.txt` — được ghi lúc **14:46:12Z** (birth), **27 s sau marker** — P4 KHÔNG kiểm gate trước lần ghi này (sai quy trình của chính mình).
- **Khắc phục theo tiền lệ T01-258 §13 / T56-258 F-258-T56-16:** P4 **tự xóa file lúc 14:46:52Z**, rồi tạo lại sau GO (**15:33:14Z**, gate CLEAN, birth 15:33:14.571Z). Không file P4 nào khác có birth/mtime trong bất kỳ cửa DECODE nào (bản copy report run-3 lúc 14:45:37Z — 8 s TRƯỚC marker; mọi lần ghi guard/recount đều sau GO 15:20:04Z).
- **Quét DECODE của P3 (15:33:12Z, 374.011 file): liệt kê 0 file P4** (file đã xóa trước khi quét chạy). P3 đề xuất DECODE **107 → 112 (5 F: P1, P2, T5, T7, T9 — P4 KHÔNG nằm trong số đó)**. P4 báo cáo minh bạch file đã xóa ở đây; **parent quyết xem có tính là F của P4 hay không** (tiền lệ: T01-258 §13 — file tự xóa trước quét vẫn được ghi nhận; T56-258 F-258-T56-16 — vi phạm gate vẫn tính dù đã khắc phục).
- **Bối cảnh mốc:** S1 [14:45:45Z, 14:49:07Z], G1 4 s [14:49:07Z, 14:49:11Z], D1 [14:49:11Z, 15:20:04Z] (30m53s); marker S1 lên **6 s TRƯỚC mốc 10 phút** (14:45:51Z) sau khi đợt mở. GO 15:20:04Z. Marker đã xuống lúc P4 kiểm 15:33:06Z.

### §3.3. Đối chiếu P3-259 17/17 — KHỚP TỪNG SỐ (P4 đếm lại độc lập từ JSON gốc)

P3-259 LIMITS đã nộp (52.513 B, 15:41Z, `.done` có). P4 đếm lại độc lập từ 6 JSON gốc `hidden_files/round259-p3/audio-probe-259-*.json` (driver long/a/b/c/d + smoke) + dive clusters JSON + `decodeEnds` — KHÔNG copy số P3.

| # | Mục | P3-259 | P4 đếm lại | Kết quả |
|---|---|---|---|---|
| 1 | Records driver (len) | 36.620 (long 7.869 / a 7.658 / b 7.260 / c 6.708 / d 7.125) | 36.620 (cùng từng pass) | KHỚP |
| 2 | Records smoke / tổng | 2.704 / 39.324 | 2.704 / 39.324 | KHỚP |
| 3 | playOk Δ toàn-pass (End-def) | driver 1.530 / smoke 180 | driver 1.530 (long 404/a 279/b 284/c 285/d 278) / smoke 180 | KHỚP |
| 4 | playOk Δ ph1-only | driver 1.061 / smoke 82 | driver 1.061 (316/185/189/189/182) / smoke 82 | KHỚP |
| 5 | loopAhead Scheduled | driver 1.996 / smoke 215 | driver 1.996 (509/377/375/368/367) / smoke 215 | KHỚP |
| 6 | loopAhead Adopted | driver 468 / smoke 35 | driver 468 (105/99/92/83/89) / smoke 35 | KHỚP |
| 7 | holdLoopRestart | driver 1 (pass a) / smoke 0 | driver 1 (pass a) / smoke 0 | KHỚP |
| 8 | Clamp toàn-pass | driver 54 bước Δ60 / smoke 4 bước Δ4 | driver 54/Δ60 (a 11/Δ11, b 13/Δ14, c 8/Δ12, d 14/Δ14, long 8/Δ9) / smoke 4/Δ4 | KHỚP |
| 9 | Clamp phân loại | 53 (iii) + 1 (i) + 0 KHAC | 53 (iii) + 1 (i) + 0 KHAC | KHỚP |
| 10 | Clamp ph1-only | driver 28 bước Δ32 / smoke 1 bước Δ1 | driver 28/Δ32 (a 6/Δ6, b 7/Δ8, c 5/Δ7, d 6/Δ6, long 4/Δ5) / smoke 1/Δ1 | KHỚP |
| 11 | Replay ph≤270.6 | driver 1 / smoke 0 | driver 1 / smoke 0 | KHỚP |
| 12 | (A) RMS=0 + tiếng đầu + chuỗi ≥3 | 0 mẫu mọi pass; tiếng đầu long 138/a 142/b 120/c 172/d 161/smoke 259; 0 chuỗi ≥3 | 0 mẫu mọi pass; tiếng đầu 138/142/120/172/161/259; 0 chuỗi ≥3 | KHỚP |
| 13 | playFalse | 0 mọi pass/pha | 0 mọi pass/pha | KHỚP |
| 14 | PFR | 0/327 (tích lũy 321+6) | 0/327 | KHỚP |
| 15 | recCount quirk | — | recCount = len−1 với a/b/smoke; = len với c/d/long (258: chỉ d bằng len) | GHI NHẬN |
| 16 | J live / J15 / N11b | J live ph1 28/28, 0 trượt; J15 0/1,454, biên 0,318 s; N11b n=75, median 2,380, mean 3,048, DAT 67/75, +0 | J live ph1 28 rebuild (long 8/a 5/b 5/c 5/d 5), 0 trượt, first decode 3899/1793/1977/1952/2390; J15 0/1,454; N11b n=75 median 2,380 mean 3,048 DAT 67/75 (tính lại từ base list trong `final259.py`), +0 | KHỚP |
| 17 | Flush / demux / re-decode / drift / sampler | Flush ≥6 s: ph1 0/33, mọi pha 0/49; demux >900 ms: 0 mới → pool GIỮ 70; re-decode 154/200 → 158/205; drift 64/488/486; sampler v2 KHÔNG CHẠY (early-rate 0/15) | Flush ≥6 s: 0/33 ph1, 0/49 mọi pha (decodeEnds: 0/49); demux max driver 704 ms (long), 0 >900 ms → pool 70; re-decode 4/5 nhanh hơn (a +218 ms chậm hơn — lần đầu sau 5 lần nhanh hơn) → 158/205; drift thô 488 (199/29/122/66/72), giữ 486 (197/29/122/66/72), cụm 64 (24/5/9/12/14) — tính lại bằng đúng công thức dive (`wrapDrift((peakHz−f0)/slope − (ph mod 10), 10)`, lag filter); early-rate 0/15 (long 0/9 + a 0/6) | KHỚP |

- **(A) ĐẠT — lần đầu kể từ 255; chuỗi 0 → 1 đề xuất** (parent quyết). 0 mẫu RMS=0 ở cả 6 pass, 0 chuỗi ≥3.
- **Clamp (i) = 1 — nhưng ở ph2** (pass a ph2 idx 7065, ph 270.5333, dpc=+1 dhlr=+1) — lần đầu có (i) sau 8 đợt 0 (251–258). **Parent quyết có tính vào chuỗi ph1 hay không** (P4 không tự phán).
- **Drift S2 cải thiện: 64 / 488 / 486** (258: 74/676/676); **chuỗi 0 → 1 đề xuất** (parent quyết). Lag filter bỏ 2 mẫu over-bar ở long (199 → 197); lag counts 27/8/6/8/10 — KHỚP P3 §10.9.
- **Ghi chú phương pháp (sửa lỗi trong lúc đếm):** script Δ đầu tiên của P4 gán nhầm 4 dòng smoke cho long (Δ long 13 thay vì 9) — đã sửa trước khi chốt (Δ long 9, smoke 4; Δ == countersEnd playClamped từng pass). Script `drift259-p4.py` trong kit chỉ in ruler/inPass (công thức drift chưa chắc lúc viết) — P4 đã tính lại thô/giữ/cụm bằng đúng công thức dive đọc từ `longA259-dive-259.mjs` (xem `drift-tho259-p4-out.txt`).
- **P3 đo driver HOÀN TOÀN trên bundle frame-2 `index-CRvYlVlt.js` (5f134995)** — bundleBefore = bundleAfter ở cả 6 JSON; KHÔNG có caveat bundle như 258. Nhưng P1 rebuild dist 15:28:13Z sau D1 → `index-DJQzwyP8.js` (2fbf1676…); T8 phải kiểm lại bundle trước O8-259 (P3 §6).
- **DECODE đề xuất 107 → 112 (5 F)** — P3 §13.2/T4 §7.2 đồng thuận (P1, P2, T5, T7, T9). **Chromium-1255 vẫn vắng (lần thứ 3)** — probe dùng chromium-1254. Suite 148/148 PASS; AB-NOFIX PASS.

## §4. Tone cross-check — đối chiếu P2-259 (arm A — P2 CHƯA NỘP LIMITS lúc P4 chốt, xem ghi chú)

[PENDING-P2] P2-259 vẫn đang đo lúc P4 chốt bản này (volkey run 13 chạy 16:11Z; kfvol run 5–8 chưa có file analyze). Các số dưới đây là P4 đếm lại độc lập từ file gốc của P2 đã chốt cho arm A (`analyze259-results-armA.txt` + `max259-results-armA.txt`, 16:00Z; `volkey259-analyze-run{1..8}.txt`, 15:46Z; `clock259-results.txt`, 16:00Z) — P4 KHÔNG phán verdict thay P2; parent đối chiếu với P2-259 LIMITS khi P2 nộp.

- **TONE (arm A): 0/56 ĐẠT — max chính xác 0,049627 dB** (lan c, stereo-mp3-steps, pan −0,5 R), ngưỡng 0,055 dB. P4 đếm lại từ `analyze259-results-armA.txt`: 56 ô ngoài cửa sổ đầu, **0/56 ô vượt 0,055**. Per-pass tone max: a 0,045192 / b 0,045999 / c 0,049627 / d 0,045658. Top 5 toàn pan −0,5 (như 248–258).
- **VID (arm A): 0/28 ĐẠT — max chính xác 0,069800 dB** (lan d, vid-mp4-steps-long, pan +0,5 L), giới hạn 0,12 dB. P4 đếm lại: 28 ô, **0/28 ô vượt 0,12**.
- **Cửa sổ đầu vid (arm A, ngưỡng chuỗi 0,05 dB):** a −0,107452 / b −0,089160 / c −0,012 / d −0,217841 — a, b, d VƯỢT 0,05; chỉ c sạch (1/4). "VID GOM cửa sổ đầu: 1/32 vượt: lan d … −0,217841 dB" (max259-results-armA.txt). Chuỗi sạch 5 (258) → parent quyết (258: 3/4 sạch, pass d vượt → chuỗi 5 → 0).
- **Volkey v2 max ngoài cửa sổ đầu từng run** (đọc từ `volkey259-analyze-run{1..8}.txt`, 15:46Z): run1 0,159 / run2 0,147 / run3 0,159 / run4 0,148 / run5 0,158 / run6 0,150 / run7 0,151 / run8 0,128 → **max 0,159 dB** (258: max 0,161 dB, lần thứ 4 liên tiếp 0,161–0,163 dB). P2 vẫn đang chạy thêm volkey run 9–10 lúc P4 chốt — parent đối chiếu số cuối với P2-259 LIMITS.
- **Kfvol W1' (build frame-2 `index-DJQzwyP8.js`, run 1–4):** max |Delta| run1 0,0243 / run2 0,0717 / run3 0,0434 / run4 0,0596 dB trên 5 cửa sổ × 2 kênh. Run 5–8: chưa có file lúc P4 chốt — parent đối chiếu khi P2 nộp.
- **Đồng hồ (clock259-results.txt):** pass a–d (bundle A time-33 `index-s0LG67dr.js`): 0/4, 0/4, 0/4, 1/4 case ≥0,90×. Pass q1–q7 (bundle B frame-2 `index-DJQzwyP8.js`): 4/4, 2/4, 4/4, 0/4, 4/4, 4/4, 2/4 case ≥0,90×. P2 đo trên 2 bundle trong đợt (arm A time + arm B frame-2) — P4 ghi nhận, không phán thay.
- Chuỗi tone 13 → 14 đề xuất nếu P2 phán ĐẠT (parent quyết ở §14.2-259).

## §5. Batch + kiểm chứng

**3 cờ nộp:**

1. `docs/PHASE9_ROUND259_P4_LIMITS.md` — file này.
2. `docs/PHASE9_ROUND259_P4_LIMITS.md.done` — 0 B, tạo SAU khi LIMITS chốt nội dung cuối.
3. `~/workspace/repo-1-push/paths-loop/phase9-round259-p4.txt` — NUL-delimited, text only (LIMITS + .done).

**Kiểm chứng nộp cờ:** gate-check CLEAN trước khi ghi LIMITS vào repo-1 (cùng exec); `.done` tạo sau khi LIMITS chốt; paths file liệt kê đúng 2 entry trên, trailing NUL. **KHÔNG PUSH** — chỉ stage, chờ user nhắn "push đi" từ main chat.

## §6. Kit + gate log + disk quota + reboot #44/#45 + nợ cho 260

### §6.1. Kit P4-259 (không stage, chỉ tham chiếu)

`hidden_files/round259-p4/` — kit copy từ round258-p4, đổi 258→259 toàn cục, xóa output cũ trước khi chạy (bài học §5-258 (7)):
- Reports N2a: `parity259-report-runrun{1,2,3}.json` (+ `-attempt1` byte-identical), `scratch/n2a259-extract.txt`.
- Scripts repo-1: `scripts/parity259-run.mjs`, `parity259-run-test.mjs`, `playfalse259-run.mjs`, `playfalse-trigger259.test.ts` (node --check OK).
- Recon MAE: `headed-parity-p1run{1,B,C}/` (rep2/C: 23 `.rgb` + probe JSON + P1 compare JSON + P4 compare JSON mỗi dir) + `headed-parity-p1run{1,B}rep1/` (rep1, 23 `.rgb` + probe + compare JSON mỗi dir) — KHÔNG copy `chrome-userdata` (bài học EDQUOT 256/257/258).
- P3 cross-check: `scratch/recount259-p4-out.txt`, `clamp259-p4-out.txt`, `a259-p4-out.txt`, `drift259-p4-out.txt`, `drift-tho259-p4-out.txt`, `early-rate259-p4-out.txt`, `n11b259-p4-check.txt`.
- Guards: `scratch/failstop259-test.log`, `playfalse259-out.txt`, `playfalse-ab259-p4-out.txt`, `parity259-test.log`, `wide-rederive-259.log`, `scratch/means-259-p4-out.txt`, `scratch/mae-fielddiff259-p4-out.txt`, `scratch/mae-rep1-259-p4-out.txt`, `scratch/mae259-p4-summary.txt`, `scratch/compare-259-p4-p1run*-out.txt`.
- LIMITS draft: `scratch/PHASE9_ROUND259_P4_LIMITS-DRAFT.md`.

### §6.2. Gate log (kiểm gate trước MỌI lần ghi — `check-gate259.sh`)

- N2a run 1/2/3: CLEAN 14:40:40Z / 14:42:56Z / 14:43:51Z.
- Guards (fail-stop, playfalse mock + A/B, tsc ×2, parity-test, wide-rederive): CLEAN 15:33:33–15:35:57Z.
- P3 recount/clamp/(A)/drift/early-rate/N11b/J-live: CLEAN 15:33–15:55Z (mỗi lần ghi output đều kiểm riêng trong cùng exec).
- MAE copy + recon rep2/C + means + field-diff: CLEAN 15:57:33–15:58:46Z. MAE rep1 copy + recon + diff: CLEAN 16:00:27–16:01:33Z.
- LIMITS draft §0–§6: CLEAN 16:05:19–16:05:38Z (+ lần ghi này).
- **Vi phạm gate: 1 lần — file extract N2a ghi 14:46:12Z trong cửa S1 (xem §3.2). Đã tự xóa + tạo lại sau GO. 0 lần ghi nào khác trong cửa DECODE/W1.**

### §6.3. Disk / quota / /tmp

- **Disk lúc nộp cờ: 50G trống (67%)** trên /home/hatch (16:04Z) — giảm 1G so với 51G lúc T56-258 nộp; T56-259 đo 50G lúc 15:43:57Z. **EDQUOT 0 lần mới** trong đợt (0 lỗi "Disk quota exceeded" trong journal boot #225 tới lúc T56-259 nộp; P4 không gặp EDQUOT). Quota overlay 75G/76G: chưa xác minh được bằng `df` — nợ parent/main agent (P1 §8(7), T56 §5).
- **/tmp bị wipe 2 lần trong đợt** (theo reboot #44 + #45 — xem §6.4). P4 không mất file quan trọng nào lần này (mọi file quan trọng đều ở hidden_files, ngoài /tmp — bài học P4-258 mất 1 JSON /tmp do wipe).
- **ENOSPC #225: 41 lần @15:43:57Z** (T56-259: 3 @14:40Z → 6 @14:42:40Z → 41 @15:43:57Z; cadence ~70 s) → T2-260 phán. Trần inotify đo được **64.256** (T2-259 — brief ghi 63.756 là sai; parent sửa neo nếu cần).

### §6.4. Reboot #44 + #45 — cả hai đều THẬT

- **Reboot #44 (#224→#225, 14:27:44Z, 8m07s TRƯỚC khi đợt mở):** #224 sống 9.895 s (btime) / 7.670 s (wall tới lúc đóng băng ~13:50:39Z — cell #224 đóng băng 2.225 s trước btime #225, T5-259 §0). Giết watcher-258 pid 24590; journal #224 ĐÃ MẤT; /tmp wipe. T01-259 survey 12/12 KHỚP; T2/T5/T56 đồng thuận reboot THẬT.
- **Reboot #45 (#225→#226, 15:52:22Z, GIỮA đợt):** #225 sống 5.078 s (14:27:44Z → 15:52:22Z). Xảy ra SAU khi P1 xong 5 run (15:50:18Z) + SAU khi P1 copy dist cuối + verify md5 (15:52:11Z, 11 s trước #45) + SAU khi D1 đóng (15:20:04Z). **Không measurement nào của P4 bị ảnh hưởng** (N2a xong 14:45Z, guards xong 15:35Z, P3 recount xong 15:55Z — tất cả trước #45; MAE recon chạy 15:57–16:01Z TRÊN BOOT #226, dùng file .rgb đã ghi trước #45 — recon là tính toán lại từ file thô, không phụ thuộc boot). Watcher-259 pid 5219 CHẾT theo #45 (T4 §6); T56-260 tiếp quản watcher mới trên #226. T9-259 relaunch 5 daemon trên #226 lúc 15:55:08Z (T5-259).
- **POSTBOOT #224 = PASS FINAL** (T56-259 xác nhận; parent/T10 chốt). **POSTBOOT #225 = PASS đề xuất, CHƯA FINAL** (T56-259: poll0 FAIL boot+12m04s → replay xong boot+22m43s → verify PASS boot+52m49s 816 B / `10612a80` + poll2 + watcher check-only byte-identical + cờ `POSTBOOT_PASS-ba3acf6f` 15:20:40Z; #225 nay đã chết theo #45 → FINAL-eligible, T56-260 xác nhận). **POSTBOOT #226: T56-260** (check-only FAIL lúc T4 đóng cờ — replay #226 đang chạy, dpkg GIỮ 2 dòng).
- **Marker 149 → 150 đề xuất** (T56-259/T01-259, chỉ +#225; parent quyết). **STALE GIỮ 23 đề xuất** (T56-259; log-method 24 gồm 1 hold đang chạy của T8-259).

### §6.5. Các luồng khác (đọc LIMITS cuối — không trích bản nháp)

- **T1-259:** backfill vẫn REVERT; Phantom 20 → 19 (7fd9227a pruned); sub-60 W259 = 28/333; run 268 vẫn 0 rows; không CA phán.
- **T2-259:** (m) #224 = 1 FINAL đề xuất, n 115/134 → 116/135; ENOSPC #223/#224 UNDETERMINED FINAL đề xuất (chuỗi 125→126→127); Replay #224 FULL đề xuất (T5 là thẩm quyền); (m) #223 = 0 FINAL + CA #90 KHÔNG TÍNH (parent-258 đã quyết — T2 chỉ xác minh); watcher-258 dừng poll sớm 13:50:31Z (mù 37 phút trước #224 chết); ENOSPC #225 mở = 4 @~14:39Z.
- **T01-259:** reboot #44 THẬT; #224 sống 9.895 s; boot #225 survey 12/12; marker 149 → 150 đề xuất; GAP §186 append 14:42:54Z (2.176.021 B / `244d7129`, 3.439 dòng); GAP §186 tự đính chính "25m32s" → **50m01s** (GAP không viết lại).
- **T7-259:** CA #90 KHÔNG TÍNH (parent đã quyết, T7 xác minh lại); CA #91 CHƯA PHÁN (run 83213d9b đang chạy); OUTAGE KHÔNG MỚI (gap max 1.799,994 s < 1.900 s); F-218 GIỮ 43; (c2) GIỮ 11; F-219 "≤" thắng lần 2, 30–6 → 30–7 đề xuất; (m) #224 raw 56,510/56,614/56,662 ms; (m) #225 raw 0; HB 6/6, FP 3/3, DR 0/3 — cửa sổ KHÔNG healthy; HB tích lũy 1.023 → 1.029; /tmp wipe "lần 6" theo T7 (tranh cãi — T01-259 không đếm; P1 nói lần 4 chưa xác nhận; P3 nói không wipe ở 258).
- **T56-259:** POSTBOOT #224 PASS FINAL (xác nhận) + POSTBOOT #225 PASS đề xuất; STALE GIỮ 23; prune 128: 0 xóa, queue 62 → 63, tồn đọng GIỮ 35; DR VẪN TẮT; harness 5/5 PASS trên #225 (15:21:20–15:35:30Z); fail-loud 29/30 (1 FAIL là artifact Xvfb của T8-259); ENOSPC #225: 41 @15:43:57Z; disk 50G trống lúc nộp.
- **T5-259 (bản chính thức T5-259b):** Replay #224 = FULL đề xuất FINAL; (m) #224 = 1 đề xuất FINAL (n 116/135); Pin #224 = KĐDK đề xuất FINAL (mẫu cuối 97,75% CEIL, gap 144.784 kB, đuôi mù 2.228 s); E-247 KHÔNG có lần ghìm mới — tổng GIỮ 11; RAM-min 258 đầy đủ = 298.332 main / 263.484 live (THAY THẾ số frozen 412.624/750.164); B2 #68 = 184 spike; live-check #76 = KHÔNG ĐẠT, tổng live 8.054; Fold GIỮ #17; libevent KHÔNG ĐẾM ĐƯỢC lần thứ 45 (số đứng GIỮ 40); cell #224 đóng băng ~13:50:39Z.
- **T4-259:** Yên #124: **0 LƯỢT HỢP LỆ — 0 attempt** (gate không bao giờ mở; đợt đầu tiên kể từ 256 không có lượt hợp lệ); P3' GIỮ 77; sổ đề xuất GIỮ 213/216 distinct, occ GIỮ 333/352; chuỗi lượt hợp lệ 2 → 0 (ĐỨT); chuỗi 0-valid 0 → 1; W1: 0 cửa, chuỗi 0-vi-phạm GIỮ 0; (A) ĐẠT (chuỗi 0 → 1 đề xuất); DECODE 107 → 112 đề xuất (đồng thuận sau 2 lần quét độc lập); poll 103 poll thật (93 trên #225 + 10 trên #226 sau resume); poller dừng sớm theo lệnh parent ~16:00:30Z.
- **P2-259:** CHƯA NỘP LIMITS lúc P4 chốt bản này (16:12Z — P2 vẫn đang chạy volkey run 13). Xem §4 (P4 đối chiếu từ file gốc arm A của P2).
- **T8-259:** CHƯA NỘP LIMITS lúc P4 chốt bản này. Harness riêng của T8 trên #225: 5/5 JSON `ok=True` (`smoke/attempt1/`: webkit 84l10 + 85m4, chromium 84l10 + 85m4 + 86n2-hb128, 15:39–15:50Z) — P4 chỉ đọc trạng thái file, KHÔNG phán chuỗi O8 (T8/parent quyết khi T8 nộp). O8 phải chạy trên bundle cuối `index-DJQzwyP8.js` (2fbf1676…) — xem nợ §6.6(5).
- **T9-259:** CHƯA NỘP LIMITS lúc P4 chốt bản này (chỉ có `DRAFT_LIMITS.md` — P4 KHÔNG trích số draft làm số chính thức; parent đối chiếu khi T9 nộp). T9 draft ghi: RAM-min 259 frozen = 639.212 main / 745.508 live (72/72 mẫu, FREEZE 15:54:02Z); B2 #69 frozen = 431 spike (S1 20, G1 0, D1 118); live-check #77 = KHÔNG ĐẠT (72 mẫu, max 89,26% GUARD, 0 lần chạm GUARD, tổng live 8.126); pin #225 = KHÔNG GHIM (đề xuất FINAL, 72 mẫu/sampler, 0 mẫu CEIL); 5 daemon T9-259 trên #226 relaunch 15:55:08Z.

### §6.6. Nợ cho 260 (chuyển tiếp)

1. **H1 VẪN MỞ** — cần cắt nhiễu lấy mẫu ở nguồn (cắt overshoot sau pause; đo lại A/B trên máy yên) rồi chạy lại A/B (P1 §8(1)).
2. **Bước lùi −3 frame hệ thống ở ~2,0–2,2 s** (13 bản ghi drop gap −3, frame 64←67 hoặc 60←63, mọi arm/lần lặp) — chẩn đoán label source (rVFC vs ct-fresh); nếu là jitter thì cân nhắc nới dung sai lên ±3 (P1 §8(2)).
3. **FPS sạch 0/5 run** — đo lại khi máy yên (P1 §8(3)).
4. **Overshoot vẫn 0,15–0,28 s trung bình** (settle chỉ chặn chờ vô ích) — pause sớm theo vận tốc playhead (P1 §8(4)).
5. **O8 trên bundle cuối `index-DJQzwyP8.js` (2fbf1676…)** — T8-259 chạy O8 trực tiếp; parent quyết chuỗi O8 (giữ 8 hay tính pass trên bundle mới — tiền lệ 257/258).
6. **(m) #225 / ENOSPC #225 / Replay #225 / pin #225 / RAM-min 259 đầy đủ / B2 #69 / live #77** — T2-260/T5-260/T9-260/T56-260 (khi #225 chết — đã chết theo #45, FINAL-eligible).
7. **Clamp (i) ph2** — parent quyết có tính vào chuỗi ph1 hay không (§3.3).
8. **File N2a extract trong cửa S1** — parent quyết có tính là F của P4 hay không (§3.2).
9. **Nợ đứng:** file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` (chưa quyết); TTS 39 CẤM kiểm lại; ci-security.yml vẫn 403 chờ user; OUTAGE 8.406 s đợt 179 chưa rõ nguyên nhân (host-side); DR VẪN TẮT; RAM-min mẫu 169.860 kB đợt 210 (live, #144) — parent quyết record-hay-không.

## §7. BỔ SUNG — Reboot #45 giữa đợt (xác minh trực tiếp trên đĩa, 16:13–16:14Z)

Theo nhiệm vụ bổ sung của parent (lượt 16:12:45Z): P4 xác minh lại trực tiếp trên đĩa sau reboot #45, kiểm từng run có chết dở hay không, kiểm lại kit bằng `comm`, kiểm /tmp, ghi rõ bundle md5 từng phép đo.

### §7.1. Boot #226 — xác minh trực tiếp

- `uptime -s` = **2026-12-08 15:52:22**; `/proc/sys/kernel/random/boot_id` = **`86e54f40-e21d-45a5-a8e8-a037757c5afb`**; `journalctl --list-boots` chỉ còn **idx 0 = #226** (first entry 15:52:40Z) — journal #225 ĐÃ MẤT theo #45. **#225 chết ~15:52:22Z, sống 5.078 s** (14:27:44Z → 15:52:22Z) — KHỚP P1-259 §7 + T4-259 §6 + T5-259.
- **Dist hiện tại:** chỉ còn `index-DJQzwyP8.js` **1.812.403 B, md5 `2fbf16769a70091d0abe4c77212cfc2f`** (+ `index-Cx8dFzfR.css` 70.163 B) — KHỚP P1-259 §1 (bundle cuối frame-2 + sửa tracked=1; build xác định B rep1 = B rep2 = final).

### §7.2. Run nào chết dở theo #45? — KHÔNG RUN NÀO — 0 run chạy lại

| Run / phép đo | Boot | Thời điểm (Z) | Trạng thái |
|---|---|---|---|
| N2a run 1 | #225 | generatedAt 14:42:52.037Z | XONG — không chạy lại |
| N2a run 2 | #225 | generatedAt 14:43:48.384Z | XONG — không chạy lại |
| N2a run 3 | #225 | generatedAt 14:45:32.560Z | XONG — không chạy lại |
| P1 A rep1 (probe when) | #225 | 15:25:03.743Z | XONG — không chạy lại |
| P1 B rep1 (probe when) | #225 | 15:32:42.752Z | XONG — không chạy lại |
| P1 C rep1 (probe when) | #225 | 15:38:05.625Z | XONG — không chạy lại |
| P1 A rep2 (probe when) | #225 | 15:44:14.053Z | XONG — không chạy lại |
| P1 B rep2 (probe when) | #225 | 15:49:52.569Z | XONG — không chạy lại |
| P1 flip về frame + rebuild final | #225 | 15:51:28–15:52:11Z (md5 khớp B) | XONG 11 s trước #45 — không chạy lại |
| P4 recon compare A rep2 / B rep2 / C rep1 | **#226** | 15:58:01 / 15:58:20 / 15:58:38Z | Tính toán lại xác định từ `.rgb` thô đã ghi trước #45 — KHÔNG phải đo lại, không phụ thuộc boot |
| P4 recon compare A rep1 / B rep1 | **#226** | 16:01:03 / 16:01:24Z | Như trên — tính toán lại từ `.rgb` thô trước #45 |
| P3 driver (6 JSON probe) | #225 | 14:37–15:03Z (bundleBefore = bundleAfter) | XONG trước #45 — P3-259 LIMITS đã nộp 15:41Z, md5 `8ad9af27` (P4 kiểm lại trên đĩa: 52.513 B, mtime 15:41:16Z — KHỚP) |

- **Kết luận: 0 run chết dở → 0 run chạy lại.** Mọi phép đo của P4 (N2a, MAE recon, P3 cross-check, guards, tone cross-check arm A) đều hoàn thành trước #45 hoặc là tính toán lại xác định từ file thô đã có trước #45. Guards (fail-stop, playfalse, tsc, parity-test, wide-rederive) xong 15:33:33–15:35:57Z trên #225 — trước #45.
- **Đối chiếu P3-259 khi xong (kiểm lại trực tiếp từ JSON gốc sau #45):** driver **36.620** (long 7.869 / a 7.658 / b 7.260 / c 6.708 / d 7.125) + smoke **2.704** = **tổng 39.324** — KHỚP nhiệm vụ bổ sung từng số (P3-259 LIMITS md5 `8ad9af27` đã kiểm trên đĩa).

### §7.3. Kit kiểm lại bằng `comm` sau reboot — NGUYÊN VẸN

- **`.rgb` copy (P4 kit) vs nguồn P1 — `comm` trên danh sách md5 đã sort:** 5/5 dir × 23 file, **comm-diff-lines = 0** (byte-identical): p1run1rep1 / p1runBrep1 / p1run1 / p1runB / p1runC.
- **probe + compare JSONs copy vs nguồn P1:** IDENTICAL cả 5 dir (md5 tổng hợp khớp).
- **N2a reports md5 kiểm lại:** run1 `523caf79…` / run2 `0c75b27a…` / run3 `3860b59e…` (+ `-attempt1` byte-identical) / extract `bc502f7c…` — KHỚP số đã ghi ở §1.
- Kit: 340 file; 281 file có mtime sau #45 — toàn bộ là file P4 tự ghi sau #45 (copy `.rgb` 15:57–16:01Z + recon outputs + draft LIMITS + log), KHÔNG có file nào bị sửa ngoài ý muốn. Mỗi dir `headed-parity-*` có 51 file = 23 `.rgb` + probe + P1-compare + P4-compare + 25 file `.cmp-*.png` tạm do compare script để lại (không stage, chỉ trong kit).
- **/tmp đã bị wipe theo #45:** 0 file cũ hơn 15:52:22Z còn lại (file cũ nhất 15:52:40Z — `.ICE-unix`/`.XIM-unix`/`.font-unix` hệ thống); 73 entry hiện tại toàn bộ ghi sau #45 (file của P2/T8/T4 đang chạy trên #226 + 1 file output tràn của P4 lúc 15:58Z). **P4 không mất file quan trọng nào** — khác P4-258 (mất 1 JSON /tmp do wipe): đợt này mọi file quan trọng đều ở `hidden_files`, ngoài /tmp.

### §7.4. Bundle md5 từng phép đo (ghi rõ theo nhiệm vụ bổ sung)

| Phép đo | Bundle | md5 |
|---|---|---|
| N2a lần 61 (3 run) | Không phụ thuộc dist (audio sim, ffmpeg + script) | — |
| MAE A rep1 + rep2 (P1 §1) | `index-s0LG67dr.js` (time-33) | `36e8513466e2fae1039114017e22a1fb` |
| MAE B rep1 + rep2 (P1 §1) | `index-DJQzwyP8.js` (frame-2) | `2fbf16769a70091d0abe4c77212cfc2f` |
| MAE C rep1 (P1 §1) | `index-O7daPllU.js` (off) | `0c9659c1277c1c5898f49308ba7ac694` |
| P3 driver 259 (6 JSON) | `index-CRvYlVlt.js` (frame-2, 256–258) | `5f134995` |
| Tone arm A / clock pass a–d (P2) | `index-s0LG67dr.js` (time-33) | `36e8513466e2fae1039114017e22a1fb` |
| Clock pass q1–q7 / kfvol W1' (P2) | `index-DJQzwyP8.js` (frame-2) | `2fbf16769a70091d0abe4c77212cfc2f` |
| **Dist cuối đợt (lúc nộp)** | `index-DJQzwyP8.js` (frame-2 + sửa tracked=1) | `2fbf16769a70091d0abe4c77212cfc2f` |

- Lưu ý: bundle MAE theo arm là bundle staging của từng run P1 (P1 §1) — P4 recon dùng lại `.rgb` của chính các run đó nên MAE đối chiếu gắn đúng bundle từng arm. Dist cuối DJQzwyP8 = bundle arm B (frame-2 + fix) — đúng quyết GIỮ REVERT frame-2 + GIỮ SỬA tracked=1.
