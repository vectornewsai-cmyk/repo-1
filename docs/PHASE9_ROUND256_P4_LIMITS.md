# PHASE 9 — ROUND 256 — P4 LIMITS (harness N2a + đối chiếu P1 A/B)

## §0. Tóm tắt sản phẩm (1 dòng)

A/B có kiểm soát đo được chênh lệch arm (stab10 A 20,70 / B 16,99 / C 17,14) NHƯNG **KHÔNG tách được cơ chế stride** — nhánh skip KHÔNG BAO GIỜ chạy trong cửa sổ đo (skippedDelta = 0 cả A lẫn B, P4 xác minh độc lập từ probe JSON); hồi quy 255 KHÔNG được chứng minh là do time-stride — nhưng time-stride cũng KHÔNG được minh oan; **REVERT về frame-2** theo đối chiếu 254↔255 + gánh nặng chứng minh (P1 §3.4, P4 đồng ý). N2a lần 58 vẫn HOLD UNMET (55/56 ×3, AM 0,5339 > 0,35 — số y hệt 255); đối chiếu P1 **75/75 slot KHỚP bit-for-bit** + mọi mean/chênh lệch arm/FPS/seek KHỚP từng số với LIMITS text P1-256; **FPS KHÔNG kết luận được** (cả 3 run đều SẬP off < 18 paints/s); F-240-P4-1 VẪN GIỮ (3× BLOCKED rc=3).

Neo: agg-255 `docs/PHASE9_ROUND255_LIMITS.md` 52.981 B / md5 `f4cdeb44`, §14.2-255 parent thật, ĐỢT SẠCH #36, tổng điền sẵn GIỮ 41, (q) parent-255 = 45. r255 = 14/39/39/35; 204–255 = 649/2.941/2.761/2.717.
Reboot #38: #218 → #219 lúc ~04:42:43Z 08/12 (#218 sống 3.699 s; journal #218 ĐÃ MẤT). Reboot #39: #219 → #220 lúc ~05:40:07Z (#219 sống 3.444 s; journal #219 ĐÃ MẤT). Reboot #40: #220 → #221 lúc ~07:40:26Z (#220 sống 7.219 s; xem §6). Đợt 256 mở trên #219, chạy trên #220 từ 05:40:07Z, kết thúc trên #221 từ 07:40:26Z.
Cửa DECODE thực (từ log P3-256): S1 [05:49:07Z, 05:52:23Z] (smoke exit=0), G1 [05:52:23Z, 05:52:38Z] (15 s — khoảng hở marker, xem §6), D1 [05:52:38Z, 06:41:42Z] (48m04s; long/a/b/c/d đều att1 exit=0). Marker S1 = +13m16s sau khi đợt mở — KHÔNG sớm (mốc 10 phút là 05:45:51Z). Sampler v2 CHẠY THẬT đợt này (SAMPLER256-ON 06:15:55Z, early-rate long+a 54,5% — lỗi kit 255 đã sửa).
Cửa W1: 1 cửa ~07:17–~07:21Z (3 marker, xem §6) — chặn 2 lần của P1 (run C launch đầu 07:19:22Z; compare-seek run B) + 1 lần copy run B của P4 (gate rc=3, không ghi).
Hết disk quota ~07:49:20Z (xem §5): mọi ghi lên /home/hatch lỗi `Disk quota exceeded` dù `df` còn 48G trống; P1 giải phóng ~28M (07:51:33Z) + P4 giải phóng ~700M (07:51:43Z) → ghi lại được 07:51:44Z.
Tải máy đợt này NẶNG (N2a wall-clock ffmpeg tăng mạnh vs 255, vd run2 longA 1,459 → 8,074 s; FPS off P1 sập cả 3 run 8,85/16,21/17,85).

## §1. N2a lần 58 — HOLD UNMET, lần thứ 58

- Chạy 05:41:14–05:48:40Z trên boot #220 (spawn 05:41:14Z, SAU reboot #39 05:40:07Z — xem §6), gate CLEAN mọi lần, rc=1 mỗi lần (đúng kỳ vọng khi HOLD UNMET): **55/56 ×3** (11 GHI NHẬN, 1 CHƯA ĐẠT mỗi run).
- Failing case giống hệt 254/255 ở cả 3 run: "pitch artifact @440Hz (sim)"; worst_err_st 0,39800236722239146 (PASS ≤0,5); worst_AM_depth 0,533859756390392 (FAIL >0,35); worst_sideband_ratio 0,16009137668798298 (PASS ≤0,25).
- Reports `parity256-report-run{1,2,3}.json` (ở `hidden_files/round256-p4/`), md5 `b911a9e742b4a001d688db3de5609a27` / `cb52d87fdd9b5581f6bd0dd7e10799d5` / `21922c4d091b7b2fb0c8798e982422f7`; kích thước 101.919 / 101.919 / 101.917 B (255: 101.918 / 101.918 / 101.916). 63/67 kết quả giống hệt 255 bit-for-bit; chỉ 4 khác mỗi run — đều là wall-clock ffmpeg (`ffmpeg_audio_only_decode_s`, vẫn ĐẠT):
  - run1: chirp-70s 0,427 → 1,042; longA-300s 1,459 → 1,862; longA-polluted 1,377 → 4,754; longB-300s 1,760 → 3,892.
  - run2: chirp-70s 0,427 → 1,661; longA-300s 1,459 → 8,074; longA-polluted 1,377 → 7,314; longB-300s 1,760 → 2,699.
  - run3: chirp-70s 0,427 → 0,693; longA-300s 1,459 → 4,609; longA-polluted 1,377 → 2,010; longB-300s 1,760 → 1,310 (nhỏ hơn 255 — phương sai tải, chỉ ghi nhận).
- `reverseAudio.ts` KHÔNG ĐỔI trong đợt 256: md5 `3130b485e875bfe2b644b21933a91657` (bản FIX (A) của P3-255, mtime 02:39:23Z 08/12); `reverseAudioWiring.ts` KHÔNG ĐỔI: md5 `af64718cf2e1b63fa6cc56ae701da7f0` (mtime 23:47:32Z 07/12); số đếm nguồn y hệt 255: `playSegment` 11 lần xuất hiện, `counters` 45 lần xuất hiện.
- Còn 1 `setTimeout` sống tại `reverseAudio.ts:644` trong `playSegment` (dọn fade-out crossfade). P3-254 §13.1 đã phán LÀNH — giữ làm mục theo dõi; test I guard hồi quy PASS ở §3.
- Quyết: KHÔNG chạy probe MAE headed của P4 đợt này — không có trong brief; headline A/B là của P1; probe thứ 4 chỉ thêm tải (bài học 253). Thay vào đó: đối chiếu độc lập trên file `.rgb` của P1 (§2).

## §2. Đối chiếu P1 A/B 256 — 75/75 slot KHỚP bit-for-bit (tính độc lập từ .rgb + probe JSON của P1)

P1-256 chạy A/B có kiểm soát (quyết (b)-255 của parent): run A = time-33, run B = frame-2, run C = off — CÙNG đợt, CÙNG blur-half. P4 copy `headed-parity-run{A,B,C}` của P1 về `headed-parity-p1run{1,B,C}` (sau khi mỗi run đổi tên xong), chạy compare độc lập bằng script P4 (`compare-256-p4-p1run{1,B,C}.mjs` — phương pháp displayed-frame như 255, đã port 3 slot comb-seek mới của P1-256 + gate list 12 marker), rồi tính mean bằng `means-256-p4.py` viết mới cho đợt 256. P1 nộp LIMITS text 07:54Z (`docs/PHASE9_ROUND256_P1_LIMITS.md`, 22.003 B, md5 `d3fca04b09a0a3a46b9f3e56ee7c827e`, `.done` 0 B) — P4 đối chiếu tiếp với LIMITS text ở §2.5 (khớp từng số).

### §2.1. Slot-level: 75/75 KHỚP (25 slot/run × 3 run)

So từng slot trên 11 khóa số (mae, rmse, max, maeR/G/B, pctPxGt8, pctPxGt16, maeInterior, rmseInterior, pctPxGt8Interior) — **0 lệch**: run A 25/25, run B 25/25, run C 25/25. File compare của P4 (`compare-256-p4-p1run{1,B,C}-results.json`) và của P1 (`compare-256-p1-results.json`) bằng nhau từng byte về các hàng MAE (cùng 21.139 B ở run A). Log stdout: `compare-run{A,B,C}-p4-stdout.log`.

### §2.2. 27 giá trị t (MAE, t-only) — P4 | P1 giống hệt từng số (và khớp LIMITS text P1 §3.2)

| Slot | A time-33 | B frame-2 | C off |
|---|---|---|---|
| stab10-t1 | 22,1500 | 17,3509 | 14,6810 |
| stab10-t2 | 22,6485 | 17,7839 | 17,0632 |
| stab10-t3 | 17,2978 | 15,8239 | 19,6741 |
| stab15-t1 | 19,5625 | 15,0429 | 19,8425 |
| stab15-t2 | 11,6046 | 20,8947 | 14,8613 |
| stab15-t3 | 17,6488 | 16,5711 | 17,7870 |
| stab21-t1 | 14,8263 | 13,7238 | 22,6943 |
| stab21-t2 | 21,6153 | 7,0143 | 8,8367 |
| stab21-t3 | 15,6578 | 15,7221 | 13,2862 |

### §2.3. Mean theo arm (t-only, t1/t2/t3; alias -vs-stab20 KHÔNG gộp — quy tắc đứng) — P4 | P1, hiệu 0,0000 mọi số; khớp LIMITS text P1 §3.2/§3.3

| Arm | stab10 | stab15 | stab21 | stab9v (9 giá trị t) | bal | none |
|---|---|---|---|---|---|---|
| A time-33 | 20,70 | 16,27 | 17,37 | 18,11 | 17,07 | 18,15 |
| B frame-2 | 16,99 | 17,50 | 12,15 | 15,55 | 18,30 | 20,45 |
| C off | 17,14 | 17,50 | 14,94 | 16,53 | 17,75 | 2,26 |

Alias: A stab15-vs-stab20 12,96 / stab21-vs-stab20 18,74; B 18,71 / 12,36; C 15,27 / 13,21 (KHỚP P1 từng số). Các slot khác: stab6 A 21,47 / B 19,25 / C 21,77; static720/stab10 2,29 cả 3 arm; shaky1080/bal A 16,97 / B 15,17 / C 17,92 — KHỚP P1 từng số (xem `means256-p4-out.txt` đầy đủ 18 hàng/arm).

### §2.4. Chênh lệch arm + KẾT LUẬN A/B (P4 đồng ý với P1 §3.4 — ĐÍNH CHÍNH kết luận vội)

- stab10 B−A (frame-2 − time-33): **−3,71** (16,99 − 20,70); stab9v B−A: **−2,56** (15,55 − 18,11).
- stab10 C−A (off − time-33): **−3,56** (17,14 − 20,70); stab9v C−A: **−1,59** (16,53 − 18,11).
- stab10 C−B (off − frame-2): **+0,15** (17,14 − 16,99); stab9v C−B: **+0,98** (16,53 − 15,55).
- Arm tốt nhất stab10: **B (frame-2) = 16,99**; arm tốt nhất stab9v: **B (frame-2) = 15,55**. Mục tiêu stab10 ≤ 15: A KHÔNG ĐẠT, B KHÔNG ĐẠT, C KHÔNG ĐẠT.
- **KẾT LUẬN ĐÚNG (đính chính bản nháp đầu của P4): chênh lệch arm −3,71 là SỐ ĐO THẬT nhưng KHÔNG quy được cho cơ chế skip.** Bằng chứng cứng — P4 xác minh độc lập từ probe JSON của P1: `skippedDelta = 0` ở cả stab10/bal/off, cả 3 run (A: trackCalls 33 / rfN 35; B: 29/31; C: 79/82 theo thiết kế off). Nhánh skip không chạy lần nào trong cửa sổ FPS 4 s: paints chỉ 7–16/s → dt giữa các tick 60–140 ms (time cần <33 ms) và gap giữa các khung đã vẽ ~2–4 frame (frame cần đúng 1). Trong cửa sổ đo, cả 3 arm đều ước lượng thật mọi khung đã vẽ — hành xử ≈ off. Chênh lệch −3,71 nằm trong biên độ dao động của 3 run hành xử-như-off (stab10 16,99–20,70; trung bình 18,28). **Hồi quy 255 KHÔNG được chứng minh là do time-stride — nhưng time-stride cũng KHÔNG được minh oan** (arm time tệ nhất 20,70 + dấu hiệu skip sau seek ở mật độ mẫu quỹ đạo A 0,13 vs dự đoán 0,28 + đối chiếu 254↔255 khi cơ chế đều kích hoạt: frame-2 hơn time-33 3,42 pooled). **REVERT về frame-2: đúng** — frame-2 không thua off khi tải nặng (cùng hành xử ≈ off) và đã chứng minh tốt hơn khi tải nhẹ (254: pooled 15,06); time-33 chưa chứng minh được lợi ích nào. Gánh nặng chứng minh thuộc về cơ chế mới — nó chưa qua được. P1 đã flip MODE về "frame" + rebuild bundle byte-identical với build run B (xem §4). Cần kiểm lại time-33 trên máy yên (paints ≥25/s) + đo skip trong phase snapshot nếu parent muốn kết luận dứt điểm (nợ 257).
- **KHÔNG có "pooled-3" gộp 3 arm** (trộn config khác nhau là sai phương pháp — theo `means-256-p1.py` của P1; brief P4-256 ghi "pooled-3" theo mẫu 255, ở 256 nó ánh xạ thành mean theo arm vì 3 run không phải lặp lại). Số gộp cơ học (chỉ ghi rõ, KHÔNG dùng kết luận): mean 3 arm stab10 = 18,27 (P4 = P1).

### §2.5. Đối chiếu LIMITS text P1-256 (nộp 07:54Z) — KHỚP TỪNG SỐ; noise-control + FPS + seek

- **LIMITS text P1 §3.2/§3.3:** bảng MAE + chênh lệch arm khớp từng số với §2.2–§2.4 trên đây (27 giá trị t, 3 mean stab/arm, stab9v, bal, none, stab6, static/noisy/interlaced/comb, shaky1080/bal, alias — P4 đã đối chiếu từng ô với `means-256-p4.py` + `means-256-p1.py`). **0 lệch.**
- **LIMITS text P1 §5.2 (FPS):** bảng off/stab10/bal + tỉ lệ + rfMean/trackCalls/skippedDelta/rfN khớp từng số với đọc độc lập của P4 từ `run-{A,B,C}.log` + probe JSON: A 8,85/8,34/2,56 (0,94×), B 16,21/7,13/3,18 (0,44×), C 17,85/16,20/10,28 (0,91×); pooled off 14,30 / stab10 10,56 / bal 5,34, stab/off 0,74× (mean tỉ lệ từng run 0,76×). **Cả 3 run đều SẬP** (off < 18 — ngưỡng P1: off sạch thấp nhất từng đo 19,77 ở 254) → **FPS SẠCH: KHÔNG có run sạch nào — không kết luận được tỉ lệ FPS.** Các tỉ lệ từng run đều đo trên baseline sập nên không so sánh được với nhau hay với 255.
- **LIMITS text P1 §6 (seek/rawCt):** comb seek @1,0/2,0/3,0s = **5,7087/5,9985/6,2161 cả 3 run** — bằng đúng MAE seek chính trong compare chính và y hệt 255 → **fix RAW_FN vẫn HIỆU QUẢ**. rawCt==targetT: A 8/23, B 10/23, C 11/23 (255: 8/23, 12/23, 11/23); seek rawCt [1, 2, 3] cả 3 run. **0 lệch.**
- **Noise-control (5 slot không phụ thuộc stride): spread 0,00 cả 5 slot** (static 2,29 / noisy720 5,25 / noisy1080 4,81 / interlaced 2,40 / comb 6,00 — y hệt cả 3 arm và y hệt 255) → pipeline đo ổn định. Slot `none` spread 18,19 (A 18,15 / B 20,45 / C 2,26) — `means-256-p1.py` gắn cờ "> 0,5: pipeline không ổn định" theo quy tắc chung, NHƯNG P4 ghi rõ: `none` KHÔNG phải noise-control hợp lệ cho A/B này — nó là nhiễu hạ cánh (landing noise) đã biết từ 255 (255: A 20,45 vs B/C 2,70 dù cả 3 run cùng config; 256: C 2,26 sạch trong khi A/B 18–20). P1 §3.3 đồng ý: "`none` spread = 18,19: nhiễu khung hạ cánh LỚN — 1 run/arm không đủ để tách nhiễu hạ cánh khỏi hiệu ứng arm". 5/6 slot spread 0,00 mới là bằng chứng pipeline ổn định.
- **KHÔNG đối chiếu (ngoài brief P4-256):** P1 §3.1 GT (dx=0,00/dy=0,00), P1 §5.1 rVFC (pooled 720p 0,65 vs 0,81, n=882/854; 1080p 1,38 vs 1,38, n=21/20), validity 69/69, applied-vs-centered, delay — là số đo riêng của P1, P4 không tính lại độc lập đợt này.
- **Sự cố run B seek-compare:** attempt 1 của P1 FAIL exit=1 lúc 07:17:31Z vì GATE-256 BLOCKED (W1-ACTIVE lên lúc 07:17Z — cùng cửa W1 chặn copy run B của P4); P1 chạy lại sau khi cửa gỡ, file `compare-256-p1-seek-runB-results.json` ghi 07:21:32Z, giá trị y hệt A/C. Không mất dữ liệu; `run-B.log` vẫn ghi "compare-seek exit=1" của attempt 1 (P1 giữ log lỗi — đúng quy tắc). P4 đã đối chiếu độc lập các slot seek của run B từ .rgb (5,7087/5,9985/6,2161 — KHỚP).
- **Sự cố run C launch:** launch đầu 07:19:22Z bị W1 chặn (gate BLOCKED — không flip MODE, const vẫn frame); chạy lại 07:21:20Z sau khi W1 gỡ (P1 §7).

## §3. Fail-stop, guard (A), W1

- **F-240-P4-1 (fail-stop) VẪN GIỮ:** 3× BLOCKED precheck, rc=3, log `failstop256-test.log` 210 B (chạy 06:42:33Z, gate CLEAN).
- **Guard (A) — mock:** rc=0 (VERDICT: "FIX (A) ĐÃ KIỂM CHỨNG — clamp C3-loop nổ đúng lúc trigger thật, playFalse giữ 0"). Chạy 1 lần duy nhất, thành công ngay (không có attempt lỗi như 255).
- **Guard (A) — A/B:** rc=0, **27 ✓** (9 test P3 A–I chạy lại độc lập trên file test P3 + 18 check P4-AB). FIX loop1 pc=1 po=1 hlr=1 pf=0 hbr=0 relStart=0; NOFIX loop1 pc=1 po=1 hlr=0 pf=1 hbr=1; loop2 cả hai pc=0 hlr=1 pf=0. **P4-AB: PASS** — fix (A) đổi chữ ký 241 (pf+1,hbr+1,po+1,pc+1,hlr+0) thành (pc+1,hlr+1,pf 0); cùng trigger, cùng hình học. (255: 27 ✓ — 256 giữ nguyên.)
- **(A) cơ chế:** RMS=0 (A) = 0 mẫu, 0 chuỗi ≥3 ở cả 6 pass theo P3-256 §13 (P4 không đối chiếu lại P3 đợt này — ngoài brief 256; chỉ ghi nhận từ LIMITS P3). Đề xuất chuỗi (A) 1 → 2 — parent quyết ở §14.2-256.
- **W1:** P4 không quan sát vi phạm W1 nào (T4 sở hữu W1). 1 cửa W1 ~07:17–~07:21Z (3 marker W1-ACTIVE đặt 07:17Z, vắng lúc P4 kiểm lại 07:25:22Z; P1 ghi W1 hết ~07:21:15Z): P4 bị chặn 1 lần copy run B lúc 07:20:12Z (gate-check rc=3 — DỪNG, không ghi, chạy lại sau khi cửa gỡ 07:25:25Z); P1 bị chặn 2 lần (run C launch đầu 07:19:22Z + compare-seek run B — xem §2.5). 0 lần ghi của P4 trong cửa W1.

## §4. Batch + kiểm chứng

- tsc-fromroot rc=0 (log 0 B), tsc-appsweb rc=0 (log 0 B), parity-test **40/40 PASS** rc=0, wide-rederive rc=0 (KẾT HỢP 20/20 | band 20/20 | WIDE 20/20).
- **KHÔNG build vite:** P1 rebuild bundle theo từng run (run A/B/C + rebuild cuối sau flip MODE); build của P4 có thể đổi dist dưới tay P1 (lý do như 254/255).
- Bundle cuối đợt (P1 §7, P4 xác minh file): source `STABILIZE_ESTIMATE_MODE = "frame"` (flip sau A/B, mtime `stabilizePreview.ts` 07:36:18Z); dist `index-CRvYlVlt.js` 1.811.983 B, md5 `5f134995b367bd5c2fdd30239df4fc2e` (mtime 07:38Z — rebuild sau flip, **byte-identical với build run B** theo P1 §7). Build run A `index-DADCQ5Ks.js` md5 `6d3aec53dc0e029341b848e8377afc7c`; run C `index-CmzBH1Ly.js` md5 `2aea9a2898ed21af36567662aede8cba`. T8 chạy O8 trên bundle cuối + kiểm lại md5.
- Script repo mới đợt này (đều qua kiểm tra): `scripts/parity256-run.mjs`, `scripts/parity256-run-test.mjs`, `scripts/playfalse256-run.mjs`, `scripts/playfalse-trigger256.test.ts` (0 chuỗi "255" còn sót, `node --check` OK). P4 không đổi dist. Lưu ý: P3-256 §13.2 ghi quét DECODE S1/D1 — P4 không chạy quét DECODE riêng đợt này (ngoài brief 256).

## §5. Kit + gate log + hết disk quota

- Kit: copy scratch 255→256, kiểm bằng `comm` (chỉ 2 file cố ý bỏ: `birth-scan256-all.txt` 61 MB — sẽ quét lại nếu cần; `clamp-scan256-p4.py.bak-stale-band` — band cũ, đã sửa ở 255). 0 chuỗi "255" còn sót trong kit sau sed.
- **Lỗi kit đợt này (đã sửa, có bằng chứng):** lần spawn N2a đầu (05:40:15Z) bị wrapper từ chối cả 3 run rc=6 — kit copy mang theo 3 file stdout log của 255 đã đổi tên thành 256 (`parity256-run{1,2,3}-attempt1-stdout.log`), wrapper F-227-P4-6 từ chối ghi đè đúng luật. P4 xóa 3 bản copy sai tên (bản gốc 255 còn nguyên trong `round255-p4/scratch/`), chạy lại N2a 05:41:14Z thành công cả 3 run. Bài học: **khi copy kit bằng sed, xóa các file *-stdout.log / *-out.txt / *.log là OUTPUT của đợt trước trước khi chạy** (P4 đã xóa thêm các output cũ playfalse/tsc/wide-rederive/n2a-extract trước khi chạy lại; các output phân tích P3 của 255 — analyze/drift/clamp/n11b/phase/r2p/recount/replay — KHÔNG chạy lại đợt này vì ngoài brief, giữ nguyên làm bản copy, không dùng).
- Port fix của P1 vào compare script P4 (`fix-compare256-p4.py`, chạy 06:42:28Z gate CLEAN): thêm 3 slot comb-seek vào MAP + mở rộng gate list 8 → 12 marker (thêm round256-p1/t2) — bài học L2-255 (port mọi thay đổi của luồng khác, đừng chỉ sed số đợt).
- **HẾT DISK QUOTA ~07:49:20Z (sự cố hạ tầng, ảnh hưởng cả đợt — P1 §7 đồng ý):** lần ghi LIMITS đầu của P4 lúc 07:49Z lỗi `Disk quota exceeded` (os error 122); kiểm tra: `df` còn 48G trống nhưng mọi ghi lên /home/hatch đều lỗi — quota người dùng/dự án đã chạm trần (`workspace/goals` = 76G theo P1). P1 giải phóng ~28M lúc 07:51:33Z (xóa 2 profile Chrome cũ stale-attempt2 23M + stale-attempt3 4,6M của chính P1); **P4 giải phóng ~700M lúc 07:51:43Z** (xóa 3 thư mục `chrome-userdata` 222M trong BẢN COPY headed-parity của mình — P1 §7: mỗi run headed ~253M, chủ yếu là profile Chrome — + file `.cmp-*.png` tạm của compare); ghi lại được 07:51:44Z (test write OK). **Bài học đứng mới: KHÔNG copy `chrome-userdata` khi copy headed-parity của P1** (222M/run, không dùng cho compare — compare chỉ cần .rgb + probe JSON + compare JSON); và quota đã sát trần — các đợt sau có thể chạm lại bất cứ lúc nào, cần dọn/tăng quota trước đợt 257 (P1 §8.5 đồng ý).
- **Nhật ký gate (mọi lần ghi đều kiểm gate trước, trong cùng exec):** kit 05:39:47Z CLEAN (trước S1); scripts repo-1 05:40:04Z CLEAN; N2a run1/2/3 report-copy 05:43:36Z / 05:46:44Z / 05:48:40Z CLEAN (run3 xong 05:48:40Z — S1 bắt đầu 05:49:07Z, sau 27 s); fix-compare 06:42:28Z CLEAN (sau D1); failstop 06:42:33Z CLEAN; playfalse mock 06:42:49Z CLEAN; playfalse A/B 06:43:06Z CLEAN; tsc 06:43:20Z/06:43:53Z CLEAN; parity-test 06:45:40Z CLEAN; wide-rederive 06:45:53Z CLEAN; n2a-extract 06:46:37Z CLEAN; copy run A 07:10:08Z CLEAN; copy run B lần 1 07:20:12Z **BLOCKED W1 (rc=3, không ghi)** — chạy lại 07:25:25Z CLEAN; copy run C 07:35:10Z CLEAN; means 07:36:34Z CLEAN; LIMITS lần 1 07:49Z **BLOCKED QUOTA (không phải gate — ghi lỗi, file không tạo)** — ghi lại 07:58:36Z CLEAN. **0 lần ghi trong cửa DECODE/W1** (1 lần bị chặn W1 đúng luật + 1 lần bị chặn quota, không phải vi phạm gate).
- **Không xóa log probe giữa đợt:** giữ toàn bộ log (fail-stop 210 B; N2a attempt-1 rc=6 trong `/tmp/n2a256-all.log` — lần spawn đầu bị từ chối cả 3 run; log quota-test trong exec).

## §6. Reboot #39 + #40, false-GO của P1, nợ cho 257

- **REBOOT #39 (#219→#220, ~05:40:07Z — worker xác minh độc lập trên đĩa 05:46:32Z, P4 xác minh lại trong lượt này):** boot #219 CHẾT ~05:40:07Z (btime 1796704963 → 1796708407; #219 sống 3.444 s); boot mới #220, boot_id `c913aebb-8dce-4d0b-bde0-46f61e0e716d`; journal #219 ĐÃ MẤT. Mọi tiến trình trên #219 đã chết — NHƯNG N2a của P4 KHÔNG bị giết giữa chừng: kit setup (05:39:47–05:40:04Z) chạy trên #219 (file còn nguyên trên đĩa qua reboot — đã xác minh bằng md5 script + N2a chạy thành công), lần spawn N2a đầu 05:40:15Z thoát rc=6 tự thân (không phải bị reboot giết), lần spawn lại 05:41:14Z chạy hoàn toàn trên #220 (run1 05:41:14–05:43:36Z, run2 05:43:36–05:46:44Z, run3 05:46:44–05:48:40Z — cả 3 report đều ghi trên #220). **Không cần chạy lại N2a.** Đợt 256 nay chạy trên boot #220. T10-256b đã ghi nhận reboot này vào `hidden_files/round256-t10/cc256-status-open.md`. P1 §7 xác minh độc lập khớp từng số (btime/boot_id/số giây sống).
- **REBOOT #40 (#220→#221, ~07:40:26Z — P1 §7, P4 xác minh lại trên đĩa 07:58:27Z):** boot #220 CHẾT ~07:40:26Z (btime 1796708407 → 1796715626; #220 sống 7.219 s); boot mới #221, boot_id `f881ee35-0a9c-43a0-89a6-27e500ad62c3` (P4 kiểm trực tiếp: `boot_id` + `uptime -s` 07:40:26Z khớp). Giết click-test cuối attempt 1 của P1 bằng SIGTERM (~07:40:56Z). Session P4 sống sót (home persists — runtime restart ~07:41Z làm gián đoạn 1 lệnh sleep-chờ của P4, không mất dữ liệu: lệnh đó chỉ sleep + kiểm trạng thái, không có side-effect). Trạng thái cuối đã xác minh còn nguyên sau reboot (MODE=frame, bundle md5 khớp — P1 §7). Đợt 256 kết thúc trên boot #221.
- **False-GO của P1 (ghi nhận, không phải lỗi của P4):** `wait-decode256.sh` của P1 tuyên bố "GO/D1 marker BIẾN MẤT 05:52:32Z — DECODE đóng" — SAI: đó là khoảng hở 15 s giữa smoke gỡ marker (~05:52:23Z, smoke exit=0) và driver đặt lại marker (05:52:38Z). P1 tự phát hiện và chạy `wait-decode256b.sh` (debounce 60 s, bắt đầu 05:54:38Z) — script này TIMEOUT 06:40Z (marker GO thật 06:41:42Z, muộn hơn timeout 102 s); P1 kiểm tay rồi mới chạy run A lúc 06:47Z. Không có run nào của P1 chạy trong cửa DECODE. Bài học: **wait script cần debounce > khoảng hở smoke→driver (~15 s ở 256) và timeout dài hơn D1 thực tế** (D1 256 dài 48m04s vs ước tính 44m30s).
- **D1 dài hơn ước tính:** D1 thực [05:52:38Z, 06:41:42Z] = 48m04s (ước tính lúc mở đợt: tới ~06:20:21Z) — do tải nặng + reboot #39. P1 bắt đầu run A 06:47Z (muộn ~27 phút so với kế hoạch), 3 run xong 07:35Z; P1 nộp LIMITS text 07:54Z (sau khi xử lý quota + click-test cuối attempt 5 PASS 07:52:26Z); P4 nộp LIMITS này sau đó (xem cuối file).
- **Nợ cho 257:** (1) P4-257: xóa output cũ của kit TRƯỚC khi chạy (bài học §5); KHÔNG copy `chrome-userdata` (222M/run); port fix của P1 ngay từ kit. (2) T1-257: kiểm lại time-33 trên máy yên (paints ≥25/s) + đo skip trong phase snapshot (ghi skipTotal từng snapshot) — mới kết luận dứt điểm H1 (P1 §8.1). (3) FPS ≥1,00× vẫn chưa đánh giá được (0 run sạch đợt này); `held` 11–26 ms là bucket lớn nhất dưới tải — đo lại khi máy yên (P1 §8.2). (4) Parent quyết: (a) chuỗi (A) 1 → 2; (b) REVERT frame-2 — P1 đã flip MODE + rebuild (parent quyết cuối ở §14.2-256); (c) chuỗi N2a HOLD UNMET 58; (d) dọn/tăng disk quota trước đợt 257 (đã chạm trần 1 lần đợt này).

---
*P4-256 — nộp 07:59Z 08/12/2026 (trước hạn cứng 08:35:51Z; sau hạn nộp sớm ~07:35:51Z do D1 dài + P1 nộp muộn + hết disk quota — xem §5/§6). KHÔNG PUSH, KHÔNG release/tag, KHÔNG code giả/mock/placeholder.*
