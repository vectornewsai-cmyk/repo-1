# PHASE9_ROUND262_P4_LIMITS.md — P4-262 (parity / đối chiếu chéo)

## §0. Tóm tắt — P4-262 nộp đủ 3 cờ; N2a lần 64 HOLD UNMET; đối chiếu P1/P2/P3 KHỚP TỪNG SỐ (trừ 1 lỗi văn bản nhỏ của P3 §10.6)

- **N2a lần 64: cả 3 run 55/56, noted 11 → HOLD UNMET** (chuỗi HOLD UNMET 63 → 64, đề xuất, parent quyết). Chỉ FAIL N2a-pitch-artifact-440, bit-identical 260/261 (worst_err_st 0,39800236722239146; AM 0,533859756390392; sideband 0,16009137668798298). Run1 sạch trên boot #231, xong trước S1 1m43s. Run2/run3 (attempt39 vòng 2) xong sau GO.
- **P1-262: KHỚP TỪNG SỐ.** Means 9 run pooled 261+262: arm stab10 4 chữ số A 20,8142 / B 17,4114 / C 20,7572 / D 20,5541 / E 20,2561; chênh lệch arm (kể cả E-A/E-B/E-C/E-D) khớp; FPS sạch đợt 262 **0/4 run** (off 5,75–10,41); field-diff 4 run mới **2.200 field, 0 diff, 0 hook-diff** (recon tính lại từ .rgb gốc); reseed-scan chạy lại **byte-identical** (C3 30 / E1 29 / E2 31 / B4 19 drop, toàn bộ ở BIÊN playId; 0 bước lùi cùng playId); validity 23/23 mọi run; settle khớp từng run. H1 VẪN MỞ (không arm nào ≤ 15; B tốt nhất 17,41; E bị bác bỏ +2,84).
- **P2-262: KHỚP TỪNG SỐ.** Tone kGV 0/56 ĐẠT (max 0,047759 dB); VID 0/28 ĐẠT (max 0,107105 dB); cửa sổ đầu vid chỉ 1/4 sạch (a −0,251382 / b −0,005971 / c −0,143933 / d −0,135595); đồng hồ (ii) **KHÔNG ĐẠT** — chỉ 1 pass yên (q4, load1 1,27 + warmup 309), 1/44 case ≥0,90×; volkey v2 8/8, max 0,162 dB (tính lại từng run, khớp 3 chữ số); kfvol W1' 4/4, v2 max 0,0300 dB (tính lại từng cửa sổ, khớp 4 chữ số); bảng audiomix 6-spec **đã sửa đúng** — đối chiếu trực tiếp từ WAV gốc tới 4 chữ số (pm1 mono −33,1324; pm0.5 L −27,8237 / R −35,4800 / LR −7,6562); flat/nested byte-identical (md5 khớp).
- **P3-262: 17/17 MỤC KHỚP.** final262.py chạy lại **byte-identical** (md5 12986e528eea71e5e9095b1f1c97d8e4); analyze262 6 pass **byte-identical từng pass** (chỉ khác thứ tự đối số); clamp-scan **byte-identical** (driver 44 bước Δ50, smoke 3 bước Δ3, ph1-only 21 bước Δ25, 0 (i), 0 KHAC, replay 0); N11b tính lại độc lập **n=83, median 2,359, mean 3,013, DAT 75/83**; drift dive 5 pass **clusters JSON byte-identical** (87 cụm / thô 619 / lọc 617 — thô tính lại độc lập); early-rate 2/16 = 12,5% → sampler v2 KHÔNG CHẠY (không cờ SAMPLER262-ON, 0 file conc262). **Đính chính nhỏ duy nhất:** P3 §10.6 liệt kê idx dpc=+2 là "b ph1 227/228; c ph1 221; d ph1 221" — SAI, đó là danh sách của 261 (copy-paste); đúng 262 theo chính output clamp-scan262-out.txt của P3: b ph1 189; c ph1 178 + ph2 4611; d ph1 153/154 + ph2 4622. Số bước/Δ từng pass vẫn đúng.
- **(A) KHÔNG ĐẠT** (P3-262 §13.1, P4 xác minh qua final262 chạy lại): 2 mẫu RMS=0 ở pass d (idx 704/705, ph 290,5, t 26.996,6 / 27.082,5 ms, ctxT 16,443 / 16,521); chuỗi (A) đề xuất 3 → 0 (GÃY — lần đầu tái diễn kể từ 258). Parent quyết ở §14.2-262.
- **Decode-scan độc lập của P4 (397.424 file, 01:02:59Z): KHỚP P3 §13.2 VỀ NHÓM mọi cửa.** S1: 1 file ngoài P3/P4 (T9 START.txt, mtime 23:46:13Z) → 1 F; G1: 0 file (trừ P3/P4); D1a/D1b: 0 file ngoài P3; repo-1: 0 file; dist/: 0 file. Đề xuất DECODE 127 → 128 (1 F: T9). T4 quét ×2 cũng khớp về nhóm.
- **TỰ BÁO (P4): 2 file log attempt4 có mtime TRƯỚC FLUSH trong giây đầu D1a** (run2 23:49:46.065871763Z, run3 23:49:46.740871776Z — ghi lại bằng stat trước khi flush ABORT 00:37:33Z; hiện mtime đã là 00:37:33Z nên quét P3/T4 sau flush không thấy). Birth 23:49:30Z trong G1. Harness bị kill ~1 s sau khi cờ D1a hiện (poll 1 s). Parent/T10 phán theo tiền lệ F-261-P4-1 (261: 1 file, harness sống 4 s trong S1 → tính F). Caveat W1-1 tương tự: 2 file log attempt31 có mtime gốc ~00:27:26Z (giây đầu W1-1), đã flush 00:31:28Z.
- **Guards: đủ.** fail-stop rc=3 (kỳ vọng); tsc-fromroot OK attempt 1; tsc-appsweb OK attempt 1; parity262-test **40 tests PASS**; wide262 **20/20 | 20/20 | 20/20**; playfalse mock **FIX (A) ĐÃ KIỂM CHỨNG**; playfalse A/B **PASS**; vite build CỐ Ý KHÔNG chạy (không rebuild dist trong lúc P1/P2/T8 đo bundle).
- **Reboot #51** (#231→#232, ~23:54:06Z, giữa D1): P4 phát hiện 23:55:14Z; /tmp wipe (bản extract N2a run1 + nháp /tmp mất — đã tái tạo từ report JSON). P4 KHÔNG phán #51 (T01/T2 phán). (m) #231 → T2-262.
- **0 lần ghi trong cửa DECODE/W1.** Gate CLEAN trước MỌI lần ghi (xem §7).

## §1. N2a lần 64 — HOLD UNMET (chuỗi 63 → 64, đề xuất, parent quyết)

- **run1** (attempt1, boot #231, xong 23:44:25Z — TRƯỚC S1 1m43s, sạch): `parity262-report-runrun1.json`, generatedAt 2026-12-08T23:44:25.440Z, md5 `ab40075ed547dcc411f74dfd12d29073`, 101.918 B. **55/56, noted 11.**
- **run2** (attempt39 vòng 2, boot #232, xong sau GO): generatedAt 2026-12-09T00:37:47.674Z, md5 `5b83713e8aebe899455939904a151313`, 101.918 B. **55/56, noted 11.**
- **run3** (attempt39 vòng 2, boot #232): generatedAt 2026-12-09T00:37:48.093Z, md5 `4ddef02cfdb22e9c65d145a4837efbfa`, 101.919 B. **55/56, noted 11.**
- **Chỉ FAIL N2a-pitch-artifact-440 ở cả 3 run** (bit-identical với 260/261): worst_err_st 0,39800236722239146; worst_AM_depth 0,533859756390392; worst_sideband_ratio 0,16009137668798298. (N2a là test của P4 từ đợt 205 — parent chọn (A) GIỮ N2a CHƯA; owner P4.)
- **N11b ffmpeg wall-clock** (decode audio-only): run1 0,31 / 2,70 / 1,33 / 1,59 s; run2 1,396 / 5,922 / 7,89 / 6,214 s; run3 1,767 / 7,608 / 6,783 / 7,952 s (4 fixture: chirp-70s / longA-300s / longA-polluted-load44 / longB-300s).
- Extract run1 tái tạo vào kit (`scratch/n2a262-run1-extract.txt`, 00:37:45Z) sau khi bản /tmp bị wipe bởi reboot #51.

### §1.1 Diễn biến run2/run3 (wrapper) — 2 vòng, 2 lần ABORT trong cửa

- **Vòng 1** (khởi động 23:46:29Z, MAXATT=45): attempt 1–3 BLOCKED (cờ DECODE); attempt4 pre-check CLEAN 23:49:30Z (trong khe G1), check2 23:49:35Z CLEAN, harness chạy ~23:49:35Z; cờ D1a lên 23:49:46Z; gate-run kill nhóm process (poll 1 s): run2 "FLAG APPEARED 23:49:46Z — KILL -17425", run3 "23:49:47Z — KILL -17441", cả hai ABORTED rc=143, 0 sống sót; attempt 5–8 BLOCKED; wrapper chết theo reboot #51 (SIGTERM ~23:54:4xZ).
- **Vòng 2** (khởi động lại 23:57:13Z, MAXATT=60): attempt 1–30 BLOCKED (DECODE); attempt31 CLEAN 00:27:15Z, harness chạy ~00:27:20Z, ABORTED bởi W1-1 (FLAG APPEARED 00:27:26Z cả hai run, rc=143, 0 sống sót); attempt 32–34 BLOCKED (W1-1); attempt35 pre-check CLEAN 00:31:28Z (khe giữa W1-1/W1-2), wrapper tự flush bản ghi ABORT vào log attempt31, check2 BLOCKED 00:31:33Z (W1-2 mở) → rc=3; attempt 36–38 BLOCKED (W1-2); attempt39 CLEAN 00:35:34Z, harness chạy, rc=1, report lưu 00:37:48Z.
- Log attempt4: run2 birth 23:49:30.155871456Z, mtime TRƯỚC FLUSH 23:49:46.065871763Z, 3.957 B; run3 birth 23:49:30.206186519Z, mtime TRƯỚC FLUSH 23:49:46.740871776Z, 3.957 B. Hiện tại (sau flush ABORT 00:37:33Z): cả hai 4.391 B, mtime 00:37:33.677Z / 00:37:33.774Z. Thứ tự sub-second giữa tạo marker D1a và ghi log KHÔNG khôi phục được (flag cũ đã bị thay; driver log chỉ chính xác tới giây). **TỰ BÁO — parent/T10 phán theo tiền lệ F-261-P4-1.**
- Log attempt31: run2/run3 birth 00:27:15.315Z / 00:27:15.316Z; mtime gốc ~00:27:26Z (giây đầu W1-1, ghi lại trước flush); hiện mtime 00:31:28.777Z / 00:31:28.770Z (flush ABORT lúc 00:31:28Z, khe giữa W1-1/W1-2), 8.163 B. Harness sống ~0–2 s trong W1-1 trước khi bị kill (poll 1 s). **Caveat — parent/T10 phán.**

## §2. Đối chiếu P1-262 — KHỚP TỪNG SỐ (P1 LIMITS 18.303 B / `4654928b`, nộp 01:06Z)

### §2.1 Means — tính lại độc lập (`means-262-p4.py`, 9 run pooled 261+262)

| Arm | n | stab10 P1 (4 chữ số) | stab10 P4 | stab9v | bal |
|---|---|---|---|---|---|
| A time-33 | 3 | 20,8142 | **20,8142 ✓** | 18,14 | 16,10 |
| B frame-2 | 6 | 17,4114 | **17,4114 ✓** | 17,79 | 20,75 |
| C off | 6 | 20,7572 | **20,7572 ✓** | 20,16 | 18,72 |
| D frame-1 | 6 | 20,5541 | **20,5541 ✓** | 20,72 | 19,02 |
| E frame-3 | 6 | 20,2561 | **20,2561 ✓** | 19,45 | 19,28 |

- Chênh lệch stab10: B−A −3,40; C−A −0,06; C−B +3,35; D−B +3,14; D−C −0,20; D−A −0,26; E−A −0,56; E−B +2,84; E−C −0,50; E−D −0,30 — **khớp P1 từng số** (kể cả 4 cặp E mới).
- Từng rep 262: B rep4 16,77 / C rep3 19,82 / E rep1 19,52 / E rep2 20,99 — khớp. B rep4 là rep tốt nhất pool 261+262.
- **FPS sạch đợt 262: 0/4 run** (off: B rep4 8,72 / C rep3 5,75 / E rep1 6,79 / E rep2 10,41 paints/s — đều < 18, SAP). Gộp 261+262: chỉ 1 run sạch (261-B rep3, 0,85×). P4 xác nhận độc lập từ cùng log + probe JSON.
- Settle (16 snapshot played/run): C rep3 exact=2/stable=14, overshoot 0,217; E rep1 2/14, 0,133; E rep2 4/12, 0,177; B rep4 5/11, 0,102 — khớp P1 §5 từng số.
- Seek-compare byte-identical cả 4 run 262: 5,7087 / 5,9985 / 6,2161 (seek1/2/3) — khớp P1 §3.
- Noise-control spread 0,00 ở mọi nhóm — khớp.

### §2.2 Recon compare + field-diff — tính lại từ .rgb gốc

- Copy 4 thư mục run P1-262 vào kit P4 (`headed-parity-p1runB4/C3/E1/E2`), kiểm md5 8/8 JSON khớp nguồn (compare + probe mỗi run).
- Chạy 4 script recon (`compare-262-p4-p1run{B4,C3,E1,E2}.mjs`, rc=0 cả 4): tính lại MAE/RMSE/max/pct từ .rgb gốc + render MP4.
- Field-diff (`mae-fielddiff262-p4.py`, đã sửa PAIRS — bản sed-copy cũ trỏ run 261 là SAI): **2.200 field, 0 diff, 0 hook-diff** (4 run × 25 rows × 22 field + hook riêng). Notes identical. (Run 261 A3/B3/C2/D1/D2 đã field-diff ở 261 — 5.500 field, 0 diff — không chạy lại; cùng file, không đổi.)
- **Đính chính script:** `mae-fielddiff262-p4.py` bản sed-copy ghi "262 (5 run mới)" với PAIRS 260+261 — P4 đã sửa thành 4 run mới 262 (B4/C3/E1/E2) trước khi chạy.

### §2.3 Reseed / validity — chạy lại script P1

- `reseed-scan262.py` của P1 chạy lại trên probe JSON gốc: **byte-identical** với `reseed-scan262.log` của P1. Drops: C rep3 **30** (0 GIỮA lượt phát / 30 BIÊN playId); E rep1 **29** (0/29); E rep2 **31** (0/31); B rep4 **19** (0/19). trajReseeds n>0: không có; chỉ shaky720/none là null. **tailFull bước lùi CÙNG playId (df<0): 0.** Các ca biên P1 nêu khớp: E rep1 static gap −4 (frame 95←99, playId 19→18); C rep3 + E rep2 gap −5 (frame 94←99, playId 11→10); B rep4 static gap +1 (140←139). Sửa −3 + tracked=1 giữ nguyên hiệu lực (261 còn 1 gap −3 ở biên; 262 không có bước lùi nào ≤4 GIỮA lượt phát).
- Validity: **23/23 valid mọi run** (attemptsHistogram: C rep3 21×1 + 2×2; E rep1 22×1 + 1×2; E rep2 23×1; B rep4 23×1). Merge partial=false, cases 26/26 mọi run — khớp P1 §5 (đọc trực tiếp từ probe JSON).
- P1 tự kiểm DECODE/W1: 0 file trong S1/D1 (P3 §13.2 xác minh) — khớp quét độc lập của P4 (§5).

## §3. Đối chiếu P2-262 — KHỚP TỪNG SỐ (P2 LIMITS 43.108 B / `eee35dd8`, nộp 01:13Z)

### §3.1 Tone — tính lại độc lập (`tone262-p4.py`, pan a–d, bundle kGV2iAMw)

- **TONE ngoài cửa sổ đầu: 0/56 vượt 0,055 dB — ĐẠT.** Max 0,047759 dB (lần c, stereo-mp3-steps, pan −0,5, +0,047759). Per-pass max: a 0,045101 / b 0,045847 / c 0,047759 / d 0,045193 — khớp P2 §3.1. Biên 0,0072 dB (261: 0,0032 dB) — xu hướng tăng 3 đợt ĐÃ GÃY.
- **VID ngoài cửa sổ đầu: 0/28 vượt 0,12 dB — ĐẠT.** Max 0,107105 dB (lần a, vid-mp4-steps-long, pan 0, −0,107105). Per-pass: a 0,107105 / b 0,031674 / c 0,073923 / d 0,051179 — khớp P2 §3.1. Biên chỉ 0,0129 dB (261: 0,076484 max) — VID nay sát giới hạn.
- **Cửa sổ đầu vid: chỉ 1/4 SẠCH** (ngưỡng chuỗi 0,05 dB): a −0,251382 (VƯỢT) / b −0,005971 (sạch) / c −0,143933 (VƯỢT) / d −0,135595 (VƯỢT). Max 0,251382 dB. Chuỗi đề xuất GÃY 1 → 0 (tiền lệ 258) — parent quyết. Lưu ý: 0/4 pass a–d yên (load1 ≤3,0 + warmup ≥300) nên dù tính theo luật yên thì bản này cũng không tính được (khác 260: 4/4 sạch CÓ 4 pass yên → chuỗi 0 → 1; khác 261: 4/4 sạch nhưng 0 pass yên nên GIỮ 1).
- Dropout sweep thực **[0,0,0,0]** (thô [1,1,1,0]) — khớp P2 §3.1.
- **Chuỗi tone đề xuất 16 → 17** (P2 §8.1) — P4 xác nhận số 0/56 + max; parent quyết.

### §3.2 Đồng hồ (ii) — đếm lại từ pan262{a-d} + pan262q{1-7}

- Case ≥0,90× từng pass: a 0/4 (load1 0,35, warmup 204); b 0/4 (8,20, 266); c 0/4 (9,80, 238); d 0/4 (11,14, 168); q1 0/4 (7,36, 203); q2 0/4 (2,52, 258); q3 0/4 (1,25, 273); q4 0/4 (1,27, 309); q5 0/4 (1,87, 254); q6 1/4 (10,19, 263 — chỉ vid 0,93× ĐẠT); q7 0/4 (10,06, 192). **Tổng 1/44** (261: 15/44; 260: 39/44 — tệ nhất kể từ khi đo theo (ii)).
- Pass yên theo luật (load1 ≤3,0 + warmup ≥300): **chỉ q4** (1,27/309). q2 (2,52/258) và q3 (1,25/273) load1 ≤3,0 nhưng warmup <300 nên KHÔNG yên — đúng luật chữ (ngã rẽ q3 của 261: q3-261 không yên vì load1 3,26 > 3,0; q3-262 không yên vì warmup <300). P4 đã xác minh lại luật trên số 261: q6/q7-261 (4/4 case + load1 1,01/1,35 + warmup 361/355) là 2 pass yên duy nhất → ĐẠT.
- **Đồng hồ KHÔNG ĐẠT: không có 2 pass yên đầu đều 4/4** (chỉ 1 pass yên q4, 0/4 case). Chuỗi đề xuất 2 → 0 (P2 §8.4) — parent quyết.
- Nghịch lý đáng ghi: pass có case nhanh duy nhất (q6, vid 0,93×) lại có load1 cao nhất 10,19; các pass load1 thấp (a/q2–q5) đều 0/4 case nhanh — tốc độ đồng hồ đợt này không giải thích được bằng loadavg.

### §3.3 Volkey — tính lại độc lập (`volkey262-p4.py`, 8 run, v2 duy nhất)

| Run | P2 v2 MAX ngoài cửa sổ đầu | P4 tính lại | P2 gồm | P4 gồm |
|---|---|---|---|---|
| 1 | 0,154 | **0,1541 ✓** | 0,481 | 0,4812 ✓ |
| 2 | 0,154 | **0,1544 ✓** | 1,412 | 1,4125 ✓ |
| 3 | 0,143 | **0,1432 ✓** | 0,737 | 0,7369 ✓ |
| 4 | 0,143 | **0,1433 ✓** | 0,717 | 0,7168 ✓ |
| 5 | 0,158 | **0,1575 ✓** | 0,649 | 0,6491 ✓ |
| 6 | 0,132 | **0,1317 ✓** | 0,726 | 0,7261 ✓ |
| 7 | 0,130 | **0,1301 ✓** | 1,089 | 1,0888 ✓ |
| 8 | 0,162 | **0,1619 ✓** | 0,936 | 0,9362 ✓ |

- **8/8 ĐẠT v2, max 0,162 dB** — lần thứ 9 liên tiếp v2 max 0,159–0,163 dB. v1 đã bỏ theo (i)-260. Lag-fit 39/38/39/38/39/39/39/37 ms — khớp P2 §3.2 (đọc từ analyze txt của P2).

### §3.4 Kfvol / W1' — tính lại độc lập từ JSON gốc + WAV render

- Max |Δ| 5 cửa sổ × 2 kênh: run1 0,0250 / run2 0,1019 / run3 0,0406 / run4 0,0249 dB — khớp P2 §3.3 (W1 [0,2,0,8) từng run khớp 4 chữ số: run1 +0,0087/−0,0208; run2 −0,0723/−0,1019; run3 −0,0163/−0,0406; run4 +0,0071/−0,0194).
- **W1' [0,4,0,8): 4/4 ĐẠT.** v2 từng run: 0,0263 / 0,0290 / 0,0279 / **0,0300** (run4 R −0,0300) — khớp P2. v1: 0,0260 / 0,0280 / 0,0278 / 0,0297. Chuỗi ≤0,0315 dB đề xuất **0 → 1** (tính lại từ 0 sau khi gãy ở 261 vì run4-261 0,0317) — parent quyết. Run4 chỉ còn cách ngưỡng chuỗi 0,0015 dB — theo dõi ở 263.
- W1-head [0,2,0,4) v2 max 0,1625 dB (run2 −0,1620/−0,1625) — dị thường −0,52 dB của 260 KHÔNG lặp lại; cùng bậc 261 (0,1699). v1 run2 −0,2209/−0,2217 — khớp P2.
- W1 cũ [0,2,0,8): 3/4 ĐẠT (run2 vượt ngưỡng 0,049 với −0,1019). GIỮ W1' làm chuẩn duy nhất.

### §3.5 Bảng audiomix 6-spec — đối chiếu trực tiếp từ WAV gốc (4 chữ số)

| spec | L | R | mono | LR (= R−L) |
|---|---|---|---|---|
| r262-pm1 | −27,1118 | — | **−33,1324** | — |
| r262-pm0.5 | **−27,8237** | **−35,4800** | −33,1568 | **−7,6562** |
| r262-p0 | −27,1095 | −27,1260 | −30,1288 | −0,0165 |
| r262-p0.5 | −35,4752 | −27,7771 | −33,1170 | +7,6981 |
| r262-p1 | — | −27,1176 | −33,1382 | — |
| r262-vid-p−0,5 | −33,8378 | −41,5572 | −39,1805 | −7,7194 |

- P4 đo lại RMS từng WAV render (`out/r262-*.wav`, n=192512, sr=48000) — **L/R/mono khớp P2 §3.4 tới 4 chữ số, cả 6 spec**. (mono = RMS((L+R)/2).)
- **Hai đính chính (p)(7)-261 đã được sửa đúng:** pm1 mono −33,1324 (không phải −30,13 — đó là mono của p0); pm0.5 đúng L −27,8237 / R −35,4800 / LR −7,6562 (không phải hàng p0.5 đảo L/R). Bảng 262 lấy trực tiếp từ stdout `render262.mjs` + đối chiếu JSON — không copy tay.
- Render đối chiếu rvk: [0] −28,67/−28,66; [1] −33,73/−33,60; [2] −34,30/−34,31; [3] −28,99/−29,00; [4] −28,14/−28,13; [5] −30,97/−30,97; [6]/[7] −33,12/−33,12 — khớp `render262-kfvol-xcheck-results.json` (P2 §3.4).

### §3.6 Postfix — flat/nested + ducking + 1-clip + preview đa-lá

- **Mix flat240/nested240: SẠCH LẦN THỨ 8 — byte-identical, P4 kiểm md5 trực tiếp:** wav `9247185ec947deddcb54b6c5a39e58a6` = nested240.wav (khớp P2: 9247185e); mp4 `6318429b6fae5085324c75ead3b0bc0a` = nested240.mp4 (khớp P2: 6318429b); bản ngắn wav `63f9fad3c827de4a1c99866ac5252b77` (P2: 63f9fad3), mp4 `999499c0154fc02b583be527d308e49e` (P2: 999499c0).
- **Ducking / 1-clip / preview đa-lá:** P4 CHƯA đo lại độc lập trong đợt này (hết thời gian trước hạn nộp sớm — xem §7): lấy theo output postfix của P2 — M0 identical (0,0000 dB); M1 duck −1,2185/−1,2381 dB; 1-clip status 0, dur 8, grid RMS −21,06…−21,08 dBFS tới 5,5 s, [5,50, 5,75) −31,70/−31,76 dB, câm từ 5,75 s; preview đa-lá PASS 1/1, max |Δ| aligned 0,0158 dB (legacy misaligned 2,9159 dB), warmup 339 frame. P4 kiểm sơ bộ: duck240off.wav RMS (−25,346/−25,350) vs duck240.wav (−26,141/−26,154) — render ducked thấp hơn đúng hướng; các file kết quả postfix (`measure262pf-ab-results.json`, `render262pf-duck-results.json`, `render262pf-1clip-results.json`, `preview262pf-results.json`) đều có trên đĩa, đúng khung giờ 01:08:27–01:09:57Z. **Caveat này để parent/T10 biết: 3/5 mục postfix chưa được P4 đo lại độc lập đợt 262 (2/5 đã đo: flat/nested md5 + audiomix WAV).**

## §4. Đối chiếu P3-262 — 17/17 MỤC KHỚP (P3 LIMITS 52.879 B / `13ff3b29`, nộp 00:52Z)

### §4.1 final262.py chạy lại — BYTE-IDENTICAL (md5 `12986e528eea71e5e9095b1f1c97d8e4`)

Chạy lại `final262.py` của P3 trên JSON gốc (pool 208–262): output **byte-identical** với `final262-out.txt` của P3. Nội dung đã xác minh: J15 631 / phân biệt thật 6; J12 783 / phân biệt thật 26; vọt >2×: 89 cặp, mới 262: [] (0 cặp); flush ≥6 s ph1 2/33, mọi pha 2/49; demux >900 ms: 1 (long rebuild 908 ms); N11b n=83, median 2,359 s, mean 3,013 s, DAT 75/83; re-decode long −5.091 / a −218 / b +2 / c +314 / d +128 ms (2/5 nhanh hơn; lũy kế 166/220); RMS=0 (A): long 0 / a 0 / b 0 / c 0 / **d 2 (idx 704/705, ph 290,5, t 26.996,6/27.082,5 ms, ctxT 16,443/16,521)** / smoke 0 (tiếng đầu: long 238 / a 154 / b 177 / c 178 / d 153 / smoke 299).

### §4.2 analyze262.py chạy lại — BYTE-IDENTICAL từng pass (chỉ khác thứ tự đối số)

P3 chạy a,b,c,d,long,smoke; P4 chạy long,a,b,c,d,smoke. Cả 6 pass sections **identical từng dòng** (a 427 / b 389 / c 416 / d 414 / long 624 / smoke 185 dòng; tổng 2.455 dòng mỗi file). Số đã xác minh qua analyze:
- Records: long 6.806 / a 6.305 / b 6.412 / c 6.514 / d 6.511 = **driver 32.548**; smoke 2.545; **tổng 35.093**. Quirk recCount 262 (P3 §11): long 6.805 = len−1; a 6.305 = len; b 6.411 = len−1; c 6.513 = len−1; d 6.510 = len−1; smoke 2.544 = len−1 — khớp.
- playOk Δ toàn-pass (countersEnd): long 399 / a 276 / b 277 / c 274 / d 275 = **driver 1.501**; smoke **133**. Ph1-only (analyze counters Δ): long 307 / a 183 / b 184 / c 180 / d 180 = **1.034**; smoke **54**.
- loopAheadScheduled: long 504 / a 363 / b 378 / c 362 / d 354 = **1.961**; smoke **182**. loopAheadAdopted: 105/87/101/88/80 = **461**; smoke **49**. Tổng lần nối đoạn = 1.501 + 461 = **1.962** (driver).
- holdLoopRestart Δ = **0** mọi pass/pha; playFalse Δ = **0** mọi pass/pha (kể cả smoke ph2 — khác 261: smoke ph2 có 1 hit). PFR: **0 record pfr cả 6 pass → 0/345** (lũy kế 339 + 6).
- J live ph1: REBUILD events long 9 / a 5 / b 5 / c 4 / d 5 = **28/28, 0 trượt**. Biên hẹp nhất long 8,991 s (rebuild #4 decode 6.009 s, preload 15 s).
- J15: 0/1.547, biên 0,318 s KHÔNG ĐỔI (lần thứ 27); J15>15 s: 631 (+5); phân biệt thật 6 (GIỮ); J12>12 s: 783 (+8); phân biệt thật 26 (GIỮ). Vọt >2× mới: 0 cặp.
- Sampler v2: **KHÔNG CHẠY** — early-rate long+a 2/16 = 12,5% ≤ 15% (P4 chạy lại `early-rate262.py`: long 2/10 + a 0/6, khớp `early-rate262.log` của P3 từng số; quyết 00:09:34Z). KHÔNG có cờ `SAMPLER262-ON`; 0 file conc262-*.log. Chuỗi sampler BẬT đề xuất 1 → 0 (ĐỨT) — parent quyết.

### §4.3 N11b — tính lại độc lập (`n11b262-p4.py`)

- Base n=80 đã kiểm (tổng 243,017 / mean 3,038 / median 2,359 / DAT 72/80 — khớp P4-261 §3.3 #16).
- Điểm mới 262: a 2,226 ms (loadPreClick 1,00 → TÍNH); b 2,496 ms (0,54 → TÍNH); c 2,078 ms (2,38 → KHÔNG); d 2,359 ms (1,09 → TÍNH). Long 8,401 ms (loadPreClick 5,87 → KHÔNG eligible).
- **Kết quả: n 80 → 83; median GIỮ 2,359 s; mean 3,038 → 3,013 s; ĐẠT 75/83** — khớp P3 §10.3 từng số.

### §4.4 Clamp-scan — output BYTE-IDENTICAL với P3

Chạy lại `clamp-scan262-p4.py` (band (iii) [300,1,300,6]): output **identical 60/60 dòng** với `clamp-scan262-out.txt` của P3. Theo pass: a 9 bước (Δ9) / b 11 (Δ12) / c 11 (Δ13) / d 9 (Δ12) / long 4 (Δ4) / smoke 3 (Δ3). **Driver 44 bước, Δ50; cả smoke 47 bước, Δ53.** Ph1-only: driver **21 bước, Δ25** (long 1/Δ1, a 6/Δ6, b 6/Δ7, c 4/Δ5, d 4/Δ6); smoke ph1 0. Phân loại: **44 mép trên (iii) + 0 KHAC + 0 mép dưới (i)**; smoke 3 (iii). Replay ph≤270,6: **0**. Clamp (i) = 0 — giữ 0 đợt thứ 3 liên tiếp.
- **Đính chính duy nhất (§10.6 của P3):** P3 viết "Các bước dpc=+2: b ph1 idx 227/228 (theo mẫu 261); c ph1 idx 221; d ph1 idx 221" — **SAI, đó là danh sách của 261.** Đúng 262 theo chính output của P3 (P4 chạy lại khớp từng dòng): b ph1 idx **189**; c ph1 idx **178** + ph2 idx **4611**; d ph1 idx **153/154** + ph2 idx **4622**. Số bước/Δ từng pass vẫn đúng (b 1× +2, c 2× +2, d 3× +2).

### §4.5 Drift — dive chạy lại, clusters JSON BYTE-IDENTICAL (5/5 pass)

- Chạy lại `longA262-dive-p4.mjs` trên JSON gốc (long/a/b/c/d): clusters JSON **byte-identical** với P3 cả 5 pass. CUM: long 29 / a 10 / b 22 / c 11 / d 15 = **87** (261: 118). Kept (nOverBar): long 155 / a 59 / b 166 / c 106 / d 131 = **617** (261: 875). S2 kept: long 4.846 / a 4.042 / b 3.988 / c 4.142 / d 4.189 — khớp P3 §10.9.
- Thô (over-bar trước lọc lag) tính lại độc lập bằng python theo đúng luật dive: long 157 / a 59 / b 166 / c 106 / d 131 = **619** (261: 894). Bộ lọc lag bỏ 2 mẫu (long 2, a/b/c/d 0) — khớp P3 §10.9.
- Drift CẢI THIỆN NHIỀU (87/619/617 vs 118/894/875); chuỗi cải thiện đề xuất 0 → 1 — parent quyết.
- (A) cơ chế (P3 §13.1, P4 xác minh qua final262 + analyze): khoang đói pass d 931,9 ms ở ph 290,5 (ctxT jump +0,801 s) THÀNH 2 mẫu RMS=0; khoang đói lớn nhất (long 934,2 ms, ph 295,67) KHÔNG thành mẫu — vị trí đóng băng mới là yếu tố phân biệt, không phải độ dài khoang. Drought "0 khoang" ở mọi pass (analyze) nhưng sample-interval max + ctxT jump cho thấy CÓ khoang đói ghi — bài học đứng.

### §4.6 Cửa DECODE + bundle (P3 §13)

- S1 [23:46:08Z, 23:49:23Z] (smoke att1 exit=0); G1 [23:49:23Z, 23:49:33Z] 10 s; D1a [23:49:46Z, 23:54:08Z] (driver lần 1 trên #231, long HOÀN THÀNH 23:54:08Z, bị #51 giết giữa long→a); D1b [23:56:05Z, 00:27:10Z] (driver chạy lại trên #232, 5/5 OK att1, GO 00:27:10Z). Khe 13 s [23:49:33Z, 23:49:46Z] KHÔNG thuộc cửa P3 nào (driver startup).
- Marker S1 trễ 17 s sau mốc 10 phút (+10m17s) — ghi nhận, không ảnh hưởng verdict (P3 §13.1; T4 §7.1 đồng ý).
- Bundle: `index-kGV2iAMw.js` md5 `ca7c2bf1` — 6/6 JSON bundleBefore = bundleAfter; P1 KHÔNG rebuild dist trong S1/D1 (dist mtime 23:42:35Z). Smoke đo trên boot #231, driver trên boot #232 (khác 261).
- Long #231 HOÀN THÀNH nhưng JSON bị ghi đè khi driver chạy lại (KET LUAN: records 6.134, sounding 5.629, RMS 0,1112–0,5442; drift THO n=5.625 med=0,148 p90=0,430 max=0,919; holdMaxSec 2,850 s; playOk Δ=353; playFalse Δ=0; playClamped Δ=6; windowRebuilds Δ=12; decodeEnds 14; loadPreClick 2,94; loadEnd 6,02; bundle kGV2iAMw → kGV2iAMw; pfr 0; frozen 4.261/6.134; ph 300,17→266,43). Dị thường 2 giây: KET LUAN ghi 23:54:08Z — 2 s SAU btime boot mới 23:54:06Z (chưa rõ nguyên nhân — có thể đồng hồ/RTC lúc reboot). Long #231 KHÔNG tính vào pool driver 262 (cùng mẫu 260).
- `reverseAudio.ts` md5 `3130b485e875bfe2b644b21933a91657` — KHÔNG ĐỔI so với 260/261 (fix bỏ `setTimeout` trong `playSegmentAt` vẫn tại chỗ). Suite 148/148 PASS; AB-NOFIX PASS.
- P3 tự kiểm 0 vi phạm; P3 bị BLOCKED 1 episode (00:28:55Z–00:37:03Z, chờ W1 xóa rồi mới chạy phân tích 00:37:07Z).

## §5. Decode-scan độc lập của P4 + W1 tự kiểm + đối chiếu T4

### §5.1 Decode-scan P4 (`decode-scan262.py`, sửa tay WINDOWS theo P3 §13.1 — bản sed-copy giữ cửa 261 là SAI)

- Chạy 01:02:22–01:02:59Z (gate CLEAN), **397.424 file** (hidden_files 238.296 + repo-1 159.128; dump đầy đủ `birth-scan262-all.txt`).
- **S1 [23:46:08Z, 23:49:23Z]: mtime hidden_files 1 file** — `round262-t9/START.txt` (birth 23:40:30Z, mtime 23:46:13Z — sinh TRƯỚC S1, ghi TRONG S1 → tính F theo tiền lệ F-260-T7-1 / F-261-P4-1). Birth S1: 0. repo-1: 0/0.
- **G1 [23:49:23Z, 23:49:33Z]: 0 file** (trừ P3/P4 — P4 có 2 file birth trong G1, xem §5.2). repo-1: 0.
- **D1a [23:49:46Z, 23:54:08Z]: 0 file** (trừ P3/P4). **D1b [23:56:05Z, 00:27:10Z]: 0 file** (trừ P3/P4). repo-1: 0.
- **dist/ mtime trong S1/D1a/D1b: 0 file.**
- **Kết luận: KHỚP P3 §13.2 VỀ NHÓM mọi cửa** (P3 quét 00:47:54Z, 380.208 file — P3 trừ node_modules/.git nên tổng thấp hơn; nội dung các cửa giống hệt). T4 quét ×2 (00:56–01:01Z, ~397,5–397,8k file) cũng khớp về nhóm. Đề xuất DECODE **127 → 128 (1 F: T9 qua S1; D1a/D1b 0 nhóm mới; G1 0 F theo tiền lệ)** — parent/T10 phán.
- Caveat quét P4: chạy 01:02:59Z, ~36 phút sau GO — muộn hơn P3 (~20 phút) nên rủi ro bỏ sót cao hơn (file nào bị ghi rồi xóa/ghi đè trước khi quét sẽ bị bỏ sót — bài học 258/259). Quét lần này stderr sạch (0 lỗi file biến mất giữa `find` và `stat`).

### §5.2 P4 tự kiểm (101 file: kit round262-p4 + 4 script repo-1)

- **S1: 0 mtime, 0 birth.** (run1 xong 23:44:25Z trước S1; wrapper attempt 1–3 BLOCKED, không tạo file.)
- **G1: 0 mtime, 2 birth** — `parity262-runrun2-attempt4-stdout.log` + `parity262-runrun3-attempt4-stdout.log` (birth 23:49:30.155Z / 23:49:30.206Z). G1 0 F theo tiền lệ (254/255/258/259/260/261).
- **D1a: 0 mtime, 0 birth theo timestamp HIỆN TẠI** — nhưng **mtime TRƯỚC FLUSH của 2 file attempt4 là 23:49:46.065871763Z / 23:49:46.740871776Z (giây đầu D1a)** — xem §1.1 + tự báo §0. Quét P3 (00:47:54Z) và T4 (00:56–01:01Z) chạy SAU flush 00:37:33Z nên chỉ thấy mtime 00:37:33Z — **kết luận "D1a 0 nhóm mới" của P3/T4 đúng với timestamp hiện tại, nhưng chưa tính mtime gốc của P4.** Parent/T10 phán (tiền lệ F-261-P4-1).
- **D1b: 0/0. W1-1: 0/0 theo timestamp hiện tại** — caveat attempt31 (mtime gốc ~00:27:26Z, giây đầu W1-1, đã flush 00:31:28Z; xem §1.1). **W1-2: 0/0.**
- T4 §7.3: W1-1/W1-2 SẠCH hoàn toàn (quét 00:38:53–00:44:23Z, 397.127 mtime / 397.139 birth file) — P4 không thêm file nào sau đó vào W1 (mọi ghi của P4 sau GO đều gate CLEAN).

### §5.3 Đối chiếu T4-262 (LIMITS 39.388 B, .done 01:03Z)

- **Yên #127: 1 lượt hợp lệ (attempt2-f0926429, boot #232).** Attempt1 KHÔNG HỢP LỆ (class B vi phạm B5: RAM min 457 MB < 500 MB — trùng y hệt attempt1-261, cũng 457 MB, cũng B5, cũng attempt1). Đề xuất: chuỗi lượt hợp lệ 2 → 3; chuỗi 0-valid GIỮ 0; **P3' 79 → 80**. Attempt2: labellag (c2) n=2, seqs [127, 365]; lag5 (b) 6 occ, 2 event; stall P3' 2/2 ĐẠT; P1 YEU (p=0,0213545); P7 DUNG; perpass 20/20. P4 ghi nhận (không đo yên trực tiếp — thuộc T4).
- Sổ: 217/220 → **218/221 distinct**, occ 341/360 → **343/362**, valid_rounds_p3 76 → 77 (seq mới [127]). Median chain verified_core n 74 → 75, mean 48,1622 → 48,24 (P4 kiểm tay: (48,1622×74+54)/75 = 48,24 ✓), min 39,0, max 60,0, over60 0, claimed 80, gap GIỮ 5, Xcheck LECH giữ nguyên 2 (141, 142).
- W1: SẠCH cả 2 cửa, 0 sự kiện, KHÔNG có F-262-T4-* mới. Chuỗi 0-vi-phạm đề xuất GIỮ 0.
- T4 §6 (tổng hợp từ các luồng đã nộp — P4 ghi nhận, không phán lại): (m) #230 = 1 FINAL (n 119/140 → 120/141); (m) #231 = 0 FINAL; (m) #232 RAW = 1; ENOSPC #230/#228/#229 = UNDETERMINED FINAL (chuỗi 130 / set 75 / consecutive 65); Replay #229 = FULL FINAL (chuỗi FULL 4 → 5); Pin #229 = KHÔNG GHIM FINAL; Pin #230 = KĐDK; E-247 GIỮ 11; CA #94 CHƯA PHÁN (run 31032eed đang chạy); **F-218 GIỮ 46; (c2) GIỮ 11**; OUTAGE tổng GIỮ 23, gap max 1.799,930 s (< 1.900 s) — KHÔNG MỚI; STALE GIỮ 24; Marker 152; Backfill VẪN REVERT; Phantom 17 → 16; sub-60 W262 = 31 run / tổng cf 383.
- T4 §7.2 xác minh độc lập ×2 KHỚP P3 về nhóm mọi cửa — khớp cả quét của P4 (§5.1). T4 đề xuất DECODE 127 → 128 — khớp P3/P4.
- T7-262 (LIMITS đã nộp): CA #94 CHƯA PHÁN; CA #93 KHÔNG TÍNH (parent đã quyết, T7 kiểm lại KHỚP); (m) #230 = 1 RAW, T2 phán FINAL, T7 kiểm lại KHỚP từng số; DECODE tự kiểm 0 F; **poll gate mới 1 s** (từ 5 s) + kill -9 ngay + hard cutoff sched+9m00s — nợ 262 từ (n)-261, ĐÃ LÀM (P4 cũng rút poll gate 5 s → 1 s, nợ 262 từ (n)-261).

## §6. Guards — xong đủ (trừ vite, cố ý không chạy)

- **Fail-stop rc=3** (kỳ vọng, F-240-P4-1 đứng) — 00:38:58Z.
- **tsc-fromroot OK attempt 1** — 00:40:35Z; **tsc-appsweb OK attempt 1** — 00:42:34Z.
- **parity262-test: attempt2 rc=0, PASS 40 tests** — 00:43:28Z (attempt1 fail rc=1 chỉ do thiếu file `scripts/parity262-run-test.mjs` lúc đầu — đã tạo lại bằng sed từ 261; cùng bẫy như playfalse bên dưới).
- **wide262 attempt1 rc=0** — 00:43:35Z: KẾT HỢP 20/20 | band 20/20 | WIDE 20/20 (nguồn fallback chrome JSON round206-p1 — chưa có chrome JSON round262-p1, giống 260/261).
- **playfalse mock rc=0** — 00:44:36Z: fingerprint=CO, unitControl=OK, negativeControl=OK; VERDICT: **FIX (A) ĐÃ KIỂM CHỨNG** — clamp C3-loop nổ đúng lúc trigger thật, playFalse giữ 0. (Lần chạy đầu rc=2 do thiếu `scripts/playfalse-trigger262.test.ts` — đã tạo bằng sed từ 261; hình học test giữ nguyên 261: clip 300,64 s, trigger tại ph 270,6.)
- **playfalse A/B rc=0** — 00:44:49Z: `reverseAudio262P3: 9 test PASS`; P4-AB: **PASS** — fix (A) đổi chu kỳ 241 (pf+1,hbr+1,po+1,pc+1,hlr+0) thành (pc+1,hlr+1,pf 0); cùng trigger, cùng hình học.
- **vite build CỐ Ý KHÔNG chạy** (rebuild sẽ viết lại `apps/web/dist/` trong lúc P1/P2/T8 đo bundle — giống 261). Dùng `/tmp/wait-batch262-novite.sh` (bỏ bước vite) + chạy tay attempt2/wide.
- `reverseAudio.ts` md5 `3130b485e875bfe2b644b21933a91657` — KHÔNG ĐỔI so với 260/261. `reverseAudioWiring-262-NOFIX.ts` là file biến thể mới của P3-262 (md5 `4ef19ee74757f9c18fbc2b0cd6172ef2`).

## §7. Gate log + batch / stage + đề xuất parent

### §7.1 Gate log (check-gate262.sh — trước MỖI lần ghi vào repo-1 hoặc kit)

- **CLEAN** (DECODE absent, W1 absent ×3): 23:41:24Z, 23:41:26Z, 23:41:30Z, 23:41:34Z, 23:41:59Z, 23:44:25Z, 00:37:20Z, 00:37:33Z (×3), 00:37:45Z, 00:37:48Z, 00:37:56Z, 00:38:23Z, 00:38:44Z, 00:38:50Z, 00:38:58Z, 00:40:35Z, 00:42:34Z, 00:42:35Z, 00:42:54Z, 00:43:00Z, 00:43:16Z, 00:43:28Z (×2), 00:43:35Z, 00:43:44Z, 00:44:01Z, 00:44:15Z, 00:44:36Z, 00:45:13Z, 00:57:35Z, 00:57:54Z, 00:59:03Z, 00:59:54Z, 01:01:04Z, 01:01:59Z, 01:02:22Z, 01:03:14Z, 01:03:31Z, 01:04:05Z, 01:04:10Z, 01:08:15Z, 01:09:34Z, 01:10:20Z, 01:11:00Z, 01:11:43Z, 01:22:01Z.
- **BLOCKED**: 23:46:22Z (DECODE — hoãn thích ứng means-262-p4), 00:32:51Z (W1-ACTIVE ×3 — sau GO).
- **Tổng 0 lần ghi trong cửa DECODE/W1.** Log trung gian trong các cửa chỉ ghi ra /tmp (xem §1.1 — wrapper log + flush ABORT đều ghi vào kit SAU khi gate CLEAN, trừ bản ghi ABORT của wrapper lúc 00:31:28Z — ghi trong khe giữa W1-1/W1-2, không trong cửa).
- **Bài học gate-race (261 → 262):** đợt 261 P4 tự báo 1 file trong S1 (gate poll 5 s, harness sống 4 s sau khi S1 mở). Đợt 262 đã rút poll gate 5 s → 1 s (chỉ vòng poll trong lúc chạy; check1/check2 sleep 5 giữ nguyên) + kill harness ngay khi cờ hiện — nhưng vẫn có 2 file mtime trong giây đầu D1a (§1.1/§5.2): poll 1 s vẫn để harness sống ~1 s sau khi cờ hiện; thứ tự sub-second trong giây đầu cửa là không xác định được. **TỰ BÁO, không giấu — parent/T10 phán.**

### §7.2 Batch / stage (P4-262)

- File mới trong repo-1 (đợt 262, P4): `docs/PHASE9_ROUND262_P4_LIMITS.md` (mới, LIMITS này) + `.done` (0 byte, tạo SAU khi LIMITS chốt — KHÔNG sửa LIMITS sau .done); `scripts/parity262-run.mjs` (mới, sed từ 261); `scripts/parity262-run-test.mjs` (mới, sed từ 261); `scripts/playfalse262-run.mjs` (mới, sed từ 261); `scripts/playfalse-trigger262.test.ts` (mới, sed từ 261 — hình học test giữ nguyên 261, chỉ đổi số đợt trong comment + tên file). Không binary. Không file kit hidden_files/ trong batch.
- Kit P4 (`hidden_files/round262-p4/`): 44 script copy từ round261-p4 (sed 261→262) + script mới: `compare-262-p4-p1run{B4,C3,E1,E2}.mjs`, `means-262-p4.py`, `n11b262-p4.py`, `decode-scan262.py` (sửa tay WINDOWS), `clamp-scan262-p4.py`, `analyze262-p4.py`, `longA262-dive-p4.mjs`, `tone262-p4.py`, `volkey262-p4.py`, `early-rate262.py`, `mae-fielddiff262-p4.py` (sửa PAIRS), `playfalse-ab262-run.mjs`, `gate-run262.sh` (poll 1 s), `check-gate262.sh`; thư mục run P1-262 đã copy (`headed-parity-p1runB4/C3/E1/E2`, md5 8/8 JSON khớp nguồn); log + output đối chiếu đầy đủ trong `scratch/`.

### §7.3 Đề xuất cho parent (quyết ở §14.2-262)

- (a) **N2a lần 64: HOLD UNMET** (chuỗi 63 → 64). Chỉ FAIL N2a-pitch-artifact-440, bit-identical 260/261.
- (b) **H1 VẪN MỞ** (P1-262: không arm nào ≤ 15; B tốt nhất 17,41 pooled; E mới bị bác bỏ +2,84; C không còn là ứng viên). GIỮ REVERT frame-2 + tracked=1 + −3 (P1 §9b) — P4 xác nhận số.
- (c) **Tone: chuỗi 16 → 17** (P2 §8.1 — 0/56, max 0,047759 dB; xu hướng tăng 3 đợt đã gãy).
- (d) **VID cửa sổ đầu: chuỗi GÃY 1 → 0** (P2 §8.3 — chỉ 1/4 sạch; tiền lệ 258). Nếu parent giữ thì GIỮ 1.
- (e) **Đồng hồ (ii): KHÔNG ĐẠT, chuỗi 2 → 0** (P2 §8.4 — chỉ 1 pass yên q4, 0/4 case; 1/44 case ≥0,90×).
- (f) **Volkey v2: 8/8 ĐẠT, max 0,162 dB** (P2 §3.2 — lần thứ 9 liên tiếp 0,159–0,163 dB).
- (g) **W1' chuỗi ≤0,0315 dB 0 → 1** (P2 §8.5 — 4/4 run ≤0,0300 dB; run4 sát ngưỡng 0,0015 dB).
- (h) **(A) KHÔNG ĐẠT, chuỗi 3 → 0 (GÃY)** (P3 §13.1 — 2 mẫu RMS=0 pass d, lần đầu tái diễn kể từ 258).
- (i) **Sampler v2 KHÔNG CHẠY, chuỗi BẬT 1 → 0 (ĐỨT)** (P3 §10.4 — early-rate 2/16 = 12,5% ≤ 15%).
- (j) **DECODE 127 → 128 (1 F: T9 qua S1)** (P3 §13.2 / T4 §7.2 / P4 §5.1 — cả 3 quét khớp về nhóm). **P4 attempt4: parent/T10 phán riêng** — 2 file có mtime trước flush trong giây đầu D1a (§1.1/§5.2); nếu tính như F-261-P4-1 thì DECODE = 129 (2 F: T9 + P4). P4 không tự phán.
- (k) **Yên #127: P3' 79 → 80; chuỗi lượt hợp lệ 2 → 3; chuỗi 0-valid GIỮ 0** (T4 §3.1).
- (l) **Drift cải thiện: chuỗi 0 → 1** (P3 §10.9 — 87/619/617 vs 118/894/875).
- (m) **Sổ đề xuất: 217/220 → 218/221 distinct; occ 341/360 → 343/362; valid_rounds_p3 76 → 77** (T4 §4.1). Median chain n 74 → 75, mean 48,1622 → 48,24.
- (n) **(m)/ENOSPC/Replay/Pin/CA/F-218/(c2)/STALE/Marker/OUTAGE:** theo T2/T5/T7/T01/T56 đã nộp (T4 §6 tổng hợp): (m) #230 = 1 FINAL, #231 = 0 FINAL, #232 RAW = 1; ENOSPC #230/#228/#229 = UNDETERMINED FINAL; Replay #229 = FULL FINAL (chuỗi FULL 4 → 5); Pin #229 = KHÔNG GHIM; CA #94 CHƯA PHÁN; F-218 GIỮ 46; (c2) GIỮ 11; STALE GIỮ 24; Marker 152; OUTAGE GIỮ 23. Parent/T10 phán (P4 chỉ ghi nhận).
- (o) **Đính chính P3 §10.6** (P4 §4.4): idx dpc=+2 đúng 262 là b ph1 189; c ph1 178 + ph2 4611; d ph1 153/154 + ph2 4622 (bản P3 ghi là danh sách 261).
- (p) **Caveat postfix:** P4 đã đo lại độc lập flat/nested (md5) + audiomix (WAV 4 chữ số); ducking M1 / 1-clip / preview đa-lá lấy theo output P2, chưa đo lại độc lập đợt này (§3.6) — parent/T10 lưu ý khi dùng 3 số này.
- (q) **Nợ 263:** giữ `concurrency263.py` + kiểm `comm` + khởi động watcher trước driver (P3 §10.4); T4-263 xem lại "khe yên sau reboot" nếu reboot xảy ra SAU GO (T4 §3.3); P2-263 dùng cách đọc JSON → in bảng audiomix (không gõ tay); theo dõi W1' run4 sát ngưỡng chuỗi 0,0315 dB; theo dõi (A) ở ph 290,533 (nếu tái diễn: bật Chrome tracing quanh slot (A) hoặc xem nội dung audio tại ph 290,5 s — P3 §13.1).
- (r) **Đợt 262 — P4 NỘP:** LIMITS này + `.done` + paths file (xem §7.2). P4 nộp 01:24Z 09/12/2026 (trước hạn nộp sớm 01:35:51Z).

---
*Batch stage / Tổng batch: xem aggregate parent-261 §14.2 (204–261 = 734/3.133/2.941/2.897) + đợt 262 khi parent đóng.*
