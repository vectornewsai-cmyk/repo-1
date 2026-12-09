# PHASE 9 — ROUND 257 — P4 LIMITS (harness N2a + đối chiếu P1 A/B)

## §0. Tóm tắt sản phẩm (1 dòng)

N2a lần 59 vẫn HOLD UNMET (55/56 ×3, AM 0,5339 > 0,35 — số y hệt 254/255/256); đối chiếu P1 run A (time-33) trên 2 attempt độc lập: stab10 mean 17,00 / 19,94 — KHÔNG arm nào ≤ 15, KHÔNG có run B/C (P1 xác nhận A/B không hoàn thành); **skip KÍCH HOẠT MẠNH trong phase snapshot trên time-33** (184 / 243 lần skip ở 9 slot stab — bằng chứng trực tiếp đầu tiên cho giả thuyết skip-sau-seek của P1-256 §3.4; P1-257 §3 KHỚP recon của P4 từng số); FPS 2 run sạch 1,03× / 0,95× (P4 xác minh độc lập từ log P1); (A) theo P3-257: 2 mẫu đơn lẻ (c 712, d 648), 0 chuỗi ≥3 — KHÔNG ĐẠT, chuỗi GIỮ 0 (P4 KHÔNG tự suy diễn — đọc từ LIMITS P3-257 §1/§10.7); F-240-P4-1 VẪN GIỮ (3× BLOCKED rc=3).

Neo: agg-256 `docs/PHASE9_ROUND256_LIMITS.md` 102.606 B / md5 `730ab427`, ĐỢT SẠCH #37, (q) parent-256 = 47. r256 = 14/38/38/35; 204–256 = 663/2.979/2.796/2.752.
Boot #221 (btime 1796715626 = 07:40:26Z, boot_id `f881ee35-0a9c-43a0-89a6-27e500ad62c3`) — đợt 257 mở trên #221, chạy DECODE trên #221. REBOOT #41: #221 → #222 lúc ~09:41:08Z (xem §6 bổ sung). Đợt 257 kết thúc trên boot #222.
Cửa DECODE thực (từ log P3-257 + quét P3 §13.2): ABORTED [08:48:21Z, 08:49:35Z] (smoke attempt 1 bị kill, không probe nào chạy); S1 [08:50:56Z, 08:53:53Z] (smoke retry exit=0), G1 [08:53:53Z, 08:54:08Z] (15 s), D1 [08:54:08Z, 09:19:34Z] (25m26s; 5/5 OK att1). Marker S1 = +15m05s sau khi đợt mở — KHÔNG sớm (mốc 10 phút là 08:45:51Z). Sampler v2 KHÔNG CHẠY (early-rate 0/16 = 0,0% ≤ 15%).
Tải máy đợt này NHẸ (P3-257 §0): loadPreClick smoke 0,65; decode đầu 1,765–3,798 ms; flush ≥6 s ph1 0/34; drift S2 cải thiện mạnh 71/554/552 (256: 128/964/947). N2a wall-clock ffmpeg giảm mạnh cả 3 run so với 256 (máy yên).
P1-257 gặp sự cố run A: attempt 1 thiếu probe results JSON; attempt 2 bị REBOOT #41 giết giữa chừng; attempt 3 partial; attempt 4 chết trong phase seek (không ghi JSON); attempt 5 kẹt ở snapshot noisy720/d05 (waitIdle TIMEOUT 10:25:36Z, treo CDP 17 phút, P1 kill exit=143 lúc 10:43:26Z). P1 nộp LIMITS 10:52Z xác nhận A/B KHÔNG HOÀN THÀNH — không run B/C, không MAE chính thức nào (xem §2 + §2.5 bổ sung sau nộp).

## §1. N2a lần 59 — HOLD UNMET, lần thứ 59

- Chạy 08:40:21–08:44:03Z trên boot #221, gate CLEAN mọi lần, rc=1 mỗi lần (đúng kỳ vọng khi HOLD UNMET): **55/56 ×3** (11 GHI NHẬN, 1 CHƯA ĐẠT mỗi run). Xong TRƯỚC cửa ABORTED 08:48:21Z 4m18s; extract ghi 08:44:53Z — 0 lần ghi của P4 trong bất kỳ cửa DECODE nào.
- Failing case giống hệt 254/255/256 ở cả 3 run: "pitch artifact @440Hz (sim)"; worst_err_st 0,39800236722239146 (PASS ≤0,5); worst_AM_depth 0,533859756390392 (FAIL >0,35); worst_sideband_ratio 0,16009137668798298 (PASS ≤0,25).
- Reports `parity257-report-run{1,2,3}.json` (ở `hidden_files/round257-p4/`), md5 `be071c6869dc9471fb722699fa224aab` / `ac6ff757f83dd58817cbec62e2199968` / `0c98b34ae7fe6d7d03aeaa8caf3ff8aa`; kích thước 101.919 / 101.918 / 101.919 B (256: 101.919 / 101.919 / 101.917). 63/67 kết quả giống hệt 256 bit-for-bit; chỉ 4 khác mỗi run — đều là wall-clock ffmpeg (`ffmpeg_audio_only_decode_s`, vẫn ĐẠT):
  - run1: chirp-70s 1,042 → 0,455; longA-300s 1,862 → 3,286; longA-polluted 4,754 → 3,509; longB-300s 3,892 → 2,724.
  - run2: chirp-70s 1,661 → 0,159; longA-300s 8,074 → 1,180; longA-polluted 7,314 → 1,507; longB-300s 2,699 → 1,108.
  - run3: chirp-70s 0,693 → 0,182; longA-300s 4,609 → 0,692; longA-polluted 2,010 → 0,522; longB-300s 1,310 → 0,498.
  - Máy yên hơn 256 rõ rệt (wall-clock giảm mạnh cả 3 run) — phương sai tải, chỉ ghi nhận.
- `reverseAudio.ts` KHÔNG ĐỔI trong đợt 257: md5 `3130b485e875bfe2b644b21933a91657` (bản FIX (A) của P3-255, mtime 02:39:23Z 08/12); `reverseAudioWiring.ts` KHÔNG ĐỔI: md5 `af64718cf2e1b63fa6cc56ae701da7f0` (mtime 23:47:32Z 07/12). Đếm nguồn (đính chính cách đếm của P4-256 — số đó là của `reverseAudioWiring.ts`, không phải `reverseAudio.ts`): `reverseAudio.ts`: `playSegment` 15 lần xuất hiện, `counters` 0; `reverseAudioWiring.ts`: `playSegment` 11 lần xuất hiện, `counters` 45 lần xuất hiện (44 dòng).
- Còn 1 `setTimeout` sống tại `reverseAudio.ts:644` trong `playSegment` (dọn fade-out crossfade). P3-254 §13.1 đã phán LÀNH — giữ làm mục theo dõi; test I guard hồi quy PASS ở §3.
- Quyết: KHÔNG chạy probe MAE headed của P4 đợt này — không có trong brief; headline A/B là của P1; probe thứ 4 chỉ thêm tải (bài học 253). Thay vào đó: đối chiếu độc lập trên file `.rgb` của P1 (§2).

## §2. Đối chiếu P1 A/B 257 — CHỈ CÓ RUN A (time-33), 2 ATTEMPT ĐỘC LẬP; B/C CHƯA CÓ

**Tình trạng P1 lúc P4 nộp (10:51Z): P1 CHƯA NỘP LIMITS text, CHƯA CÓ run chính thức nào.** Run A attempt 1–5 đều fail trước khi ghi `probe-257-p1-parity-results.json` (attempt 1 thiếu JSON; attempt 2 bị REBOOT #41 giết; attempt 3 partial; attempt 4 chết trong phase seek 10:09:14Z; attempt 5 kẹt waitIdle TIMEOUT ở noisy720/d05 từ 10:25:36Z, không tiến triển tới 10:48Z rồi bị rename). Run B/C chưa chạy. **P4 KHÔNG chờ được nữa (hạn cứng 11:35:51Z) nên đối chiếu trên dữ liệu THẬT còn lại của P1: .rgb + log của run A attempt 4 và attempt 5** (cả hai MODE=time, cùng arm time-33). **BỔ SUNG SAU NỘP (10:54Z): P1 đã nộp LIMITS text 10:52Z** (ngay sau khi P4 nộp) — xem §2.5: P1 xác nhận A/B không hoàn thành, không có MAE/run B/C; các số skip/FPS của P1 KHỚP recon của P4 từng số (xem §2.4/§2.5). Phương pháp: copy `.rgb` (KHÔNG copy `chrome-userdata` — bài học EDQUOT 256) về `headed-parity-p1run1` (attempt 4, 19 file) / `headed-parity-p1run1b` (attempt 5, 15 file); tái tạo manifest TỐI THIỂU từ log `run-A-attempt{4,5}.log` của P1 (chỉ các trường compare dùng: valid, hook displayedFrameIdx/delayMs/shift/zoom/win/conf/tracked, raw.ct, w/h/sw/sh, targetT, attemptsUsed — trích trực tiếp từ dòng log, không suy đoán giá trị nào), ghi rõ là `probe-257-p1-parity-results-P4-RECONSTRUCTED.json` — KHÔNG phải file của P1; chạy compare độc lập bằng script P4 (`compare-257-p4-p1run1{,b}-recon.mjs`, port từ compare P1-257, diff với compare P1 chỉ khác header/đường dẫn — không khác chức năng). **Hạn chế ghi rõ:** đây là 2 attempt CHƯA CHÍNH THỨC của run A (không phải run A chính thức của P1, không có run B/C để so arm); seek-compare chỉ có seek1 ở attempt 4 nhưng file `.rgb` bị cắt (180.224 B vs 887.400 B — ghi dở khi probe chết 10:09:15Z) nên LOẠI; FPS cửa sổ 4 s KHÔNG nằm trong manifest recon — nhưng P1 ĐÃ đo FPS trong log run (P4 xác minh độc lập, xem §2.5). Mọi số dưới đây là đo độc lập của P4 trên file `.rgb` thật của P1 — P1 không có MAE chính thức nào để đối chiếu (P1-257 §5); MAE recon của P4 là số MAE duy nhất đợt 257.

### §2.1. Slot-level run A attempt 4 (19 .rgb, 18 slot so được + 1 INVALID + 4 thiếu)

So từng slot trên 11 khóa số (mae, rmse, max, maeR/G/B, pctPxGt8, pctPxGt16, maeInterior, rmseInterior, pctPxGt8Interior) — file `compare-257-p4-p1run1-recon-results.json` (13.969 B, 20 hàng = 19 MAE + 1 INVALID stab6; trong 19 MAE có 2 hàng alias). Log stdout: `compare-runA-p4-recon-stdout.log` (rc=0, 10:50:30Z).

| Slot | MAE attempt 4 |
|---|---|
| stab10-t1 | 14,7272 |
| stab10-t2 | 15,4454 |
| stab10-t3 | 20,8259 |
| stab15-t1 | 19,6696 |
| stab15-t2 | 15,3811 |
| stab15-t3 | 14,8393 |
| stab21-t1 | 19,4859 |
| stab21-t2 | 17,7827 |
| stab21-t3 | 17,1128 |
| bal-t1 | 12,7539 |
| bal-t2 | 20,0759 |
| bal-t3 | 12,9945 |
| none | 12,4320 |
| static720/stab10 | 2,2925 |
| noisy720/d05 | 5,2495 |
| interlaced720/deint0 | 2,4000 |
| comb720/deint-d05 | 5,9985 |
| stab6 | INVALID (tracked 1 < 5 sau 3 lần phát lại — BỎ QUA, không có MAE) |
| comb seek1 | LOẠI (file .rgb cắt 180.224 B) |
| seek2/seek3, shaky1080/bal, noisy1080/d05 | THIẾU (probe chết trước khi chụp) |

### §2.2. Slot-level run A attempt 5 (15 .rgb, 15 slot so được)

File `compare-257-p4-p1run1b-recon-results.json` (12.380 B, 17 hàng = 17 MAE, 0 INVALID; rc=0, 10:51:34Z). Log stdout: `compare-runA-attempt5-p4-recon-stdout.log`.

| Slot | MAE attempt 5 |
|---|---|
| stab10-t1 | 20,2327 |
| stab10-t2 | 25,1580 |
| stab10-t3 | 14,4324 |
| stab15-t1 | 12,7726 |
| stab15-t2 | 16,1925 |
| stab15-t3 | 12,1843 |
| stab21-t1 | 21,2186 |
| stab21-t2 | 11,3791 |
| stab21-t3 | 13,0421 |
| bal-t1 | 16,9327 |
| bal-t2 | 12,7609 |
| bal-t3 | 17,0143 |
| none | 12,4320 (y hệt attempt 4 — cùng khung .rgb) |
| stab6 | 22,5845 (VALID lần này — tracked 39, attempts=2) |
| static720/stab10 | 2,2927 (≈ attempt 4: 2,2925) |
| noisy720/d05, interlaced, comb, seek1/2/3, shaky1080/bal, noisy1080/d05 | THIẾU (probe kẹt ở noisy720, chưa chụp) |

### §2.3. Mean theo arm — CHỈ CÓ ARM A (time-33); KHÔNG có B/C để so chênh lệch

Mean t-only (t1/t2/t3; alias -vs-stab20 KHÔNG gộp — quy tắc đứng):

| Arm | stab10 | stab15 | stab21 | stab9v (9 giá trị t) | bal |
|---|---|---|---|---|---|
| A time-33 (attempt 4) | **17,00** | 16,63 | 18,13 | 17,25 | 15,27 |
| A time-33 (attempt 5) | **19,94** | 13,72 | 15,21 | 16,29 | 15,57 |

- Mục tiêu stab10 ≤ 15: **A KHÔNG ĐẠT ở cả hai attempt** (17,00 / 19,94). Chênh lệch giữa 2 attempt cùng arm: stab10 2,94; stab9v 0,96 — biên độ dao động liên-attempt LỚN (nhiễu khung hạ cánh + skip khác nhau từng attempt), phù hợp với P1-256 §3.4 (chênh lệch arm −3,71 nằm trong biên độ dao động).
- Alias: attempt 4 stab15-vs-stab20 13,8465 / stab21-vs-stab20 15,6978; attempt 5: 12,4386 / 8,0910 — dao động rất lớn giữa 2 attempt (đặc biệt stab21-vs-stab20: 15,70 vs 8,09), KHÔNG kết luận được gì từ alias với 1 attempt/arm.
- **Noise-control (slot không phụ thuộc stride):** static 2,2925/2,2927 (≈ 2,29 ở 256 cả 3 arm); noisy720 5,2495 (256: 5,25); interlaced 2,40 (256: 2,40); comb 5,9985 (256: 6,00) — **4/4 slot có số đều KHỚP 256 từng số** → pipeline đo ổn định. Slot `none` = 12,4320 cả hai attempt (256: A 18,15 / B 20,45 / C 2,26) — `none` vẫn là nhiễu hạ cánh, không phải noise-control hợp lệ (xem P4-256 §2.5).
- **KHÔNG có "pooled-3"** (chỉ có 1 arm, 2 attempt cùng arm — gộp attempt khác nhau làm pooled là sai phương pháp; brief P4-257 ghi "pooled-3" theo mẫu 255, ở 257 nó không áp dụng được vì chỉ có run A).
- **KHÔNG đối chiếu được MAE với LIMITS text P1** (P1 không có MAE nào — xem §2.5; MAE recon của P4 là số MAE duy nhất đợt 257); **FPS: P1 ĐÃ ĐO (2 run sạch) — P4 xác minh độc lập từ log P1, xem §2.5** (lúc viết §2.3 P4 tưởng chưa có FPS vì cửa sổ FPS không nằm trong manifest — thực tế FPS ghi trong log run, P1-257 §4); **seek-compare KHÔNG làm được** (seek1 .rgb cắt; seek2/3 chưa chụp) — seek 5,71/6,00/6,22 của 256 CHƯA được kiểm lại ở 257 (nợ 258).

### §2.4. Skip từng snapshot — BẰNG CHỨNG TRỰC TIẾP ĐẦU TIÊN (nợ §8.1 của P1-256)

Trích từ dòng `played:` trong log P1 (skipDelta/trackDelta của attempt ĐƯỢC CHỌN mỗi slot):

| Slot | Attempt 4 skipDelta / trackDelta | Attempt 5 skipDelta / trackDelta |
|---|---|---|
| stab10-t1 | 11 / 27 | 12 / 26 |
| stab10-t2 | 18 / 36 | 21 / 36 |
| stab10-t3 | 32 / 55 | 41 / 53 |
| stab15-t1 | 7 / 20 | 16 / 29 |
| stab15-t2 | 25 / 36 | 26 / 36 |
| stab15-t3 | 28 / 56 | 44 / 54 |
| stab21-t1 | 8 / 20 | 12 / 19 |
| stab21-t2 | 23 / 36 | 29 / 38 |
| stab21-t3 | 32 / 54 | 42 / 57 |
| **Tổng 9 slot stab** | **184 / 340** | **243 / 348** |
| bal-t1/t2/t3 | 0 / 25, 0 / 35, 0 / 55 | 0 / 27, 0 / 34, 0 / 58 |
| static720/stab10 | 19 / 40 | 19 / 41 |
| stab6 | 19 / 35 (INVALID) | 19 / 39 (VALID) |
| none / noisy / interlaced / comb | 0 / 0 | — (chưa chụp) |

- **Nhánh skip KÍCH HOẠT MẠNH trong phase snapshot trên arm time-33: 184 lần (attempt 4) và 243 lần (attempt 5) ở 9 slot stab — trong khi ở cửa sổ FPS 4 s của 256 nó KHÔNG BAO GIỜ chạy (skippedDelta = 0).** Đây là bằng chứng trực tiếp đầu tiên cho giả thuyết của P1-256 §3.4 (skip sau seek: sau seek, video đuổi kịp → nhiều tick <33 ms → time-window bỏ qua). Tỉ lệ skip (theo định nghĩa của P1-257 §3: skip/(skip+track)): attempt 4: 184/524 = 35,1%; attempt 5: 243/591 = 41,1%. (Bản nộp đầu của P4 ghi nhầm tổng track attempt 5 là 358 — đúng là 348; đã sửa ở bảng trên + §2.5. Tỉ lệ skip/track: attempt 4: 184/340 = 54,1%; attempt 5: 243/348 = 69,8%.)
- **Bal KHÔNG skip lần nào (0/115 và 0/119)** — bal tick thưa (paintsSnap thấp) nên không đủ tick dồn để kích hoạt time-window; chỉ stab (tracking dày) mới skip. Static skip 19/40 cả hai attempt (y hệt nhau).
- **paintsSnap trong phase snapshot CỰC THƯA:** stab snapshots chỉ 0,25–1,25 paints/s (vd stab10-t1 attempt 4: 41 paints/32,68 s = 1,25/s; noisy720: 1 paint/3,97 s = 0,25/s) — mỗi snapshot mất 30+ s; đó là lý do P1 chạy rất chậm đợt này (run A 5 attempt vẫn chưa xong sau ~1,5 giờ). Riêng slot `none` paints nhanh 20,13/s (61 paints/3,03 s) — không tracking nên không chậm.
- **Hệ quả cho H1 (kết luận dứt điểm time-33):** skip CÓ kích hoạt trong snapshot (nơi MAE được đo) — nhưng MAE stab10 attempt 4 (17,00) vẫn TỐT HƠN attempt 5 (19,94) dù attempt 4 skip ÍT HƠN (184 vs 243)? Không — attempt 4 skip ít hơn nhưng MAE tốt hơn, attempt 5 skip nhiều hơn nhưng MAE tệ hơn ở stab10 (19,94 vs 17,00) — phù hợp hướng "skip nhiều → MAE tệ hơn", NHƯNG stab15/stab21 lại ngược (attempt 5 tốt hơn dù skip nhiều hơn) — **chưa đủ để kết luận nhân quả; cần run B (frame-2) cùng đợt để so.** Nợ 258: P1 cần run B/C chính thức + skip từng snapshot của B/C.
- **Cảnh báo phương pháp:** skipDelta trong log là số lần skip của attempt ĐƯỢC CHỌN; các attempt bị loại (vd stab10-t1 attempt 1 ở 256-log? — không, ở 257 attempt 4/5 mỗi slot thường chỉ 1 attempt) — P4 ghi đúng số của attempt được chọn, theo đúng `skipSummary` của P1-257 (`skip-257-p1.py` đọc `skipDelta` từng slot). P1 chưa chạy `skip-257-p1.py` (chưa có probe JSON) nên chưa có số P1 để đối chiếu — P4 sẽ đối chiếu khi P1 nộp.

### §2.5. BỔ SUNG SAU NỘP — đối chiếu với LIMITS text P1-257 (nộp 10:52Z, sau P4 1 phút)

P1-257 LIMITS (`docs/PHASE9_ROUND257_P1_LIMITS.md`, nộp ~10:52Z) xác nhận toàn bộ khung sự cố ở §2: **A/B KHÔNG HOÀN THÀNH** (5 attempt run A đều chết ở phase seek/denoise; không run B/C; không manifest; MAE không tính được; H1 VẪN MỞ). P4 đối chiếu độc lập các số P1 từ log gốc `run-A-attempt{1,3,5}.log` (không tin mù LIMITS text):

- **Skip từng snapshot — KHỚP TỪNG SỐ:** P4 đếm lại từ dòng `played:` (attempt được chọn, 9 slot stab): attempt 1: **8/144** (P1 §3: "skip ≈ 8"); attempt 3: **123/292** (P1: 123/292, 29,6%); attempt 5: **243/348** (P1: 243/348, 41,1%). **Đính chính bản nộp đầu của P4: tổng track attempt 5 là 348, không phải 358** (P4 cộng nhầm 115+119+114; đã sửa ở §2.4 trên). Tỉ lệ skip theo định nghĩa P1 (skip/(skip+track)): att1 8/152 = 5,3% (P1 ghi "~3,5%" theo mẫu số ~220 estimate — mẫu số khác vì P1 tính cả attempt bị loại; số skip 8 thì khớp); att3 123/415 = 29,6% ✓; att5 243/591 = 41,1% ✓.
- **FPS cửa sổ 4 s — KHỚP TỪNG SỐ (đọc độc lập từ dòng `paints 720p` + `PASS fps` trong log):** att1 off 12,7 SẬP / stab10 8,3 / 0,65× / bal 5,86 / 0,46×; att3 off 19,81 SẠCH / stab10 20,39 / **1,03×** / bal 14,61 / 0,74×; att5 off 32,75 SẠCH / stab10 31,01 / **0,95×** / bal 16,07 / 0,49×. **Đích FPS sạch ≥1,00×: 1/2 run đạt — KHÔNG chứng minh được (trung bình 0,99×).** FPS time-33 ≈ off trong biên độ nhiễu.
- **FPS-window skippedDelta — KHỚP TỪNG SỐ (profile JSON trong log):** stab10 att1 2 (trackCalls 32); att3 31 (65); att5 63 (84); bal 0 cả 3 attempt. Tỉ lệ skip trong cửa sổ FPS: att3 31/96 = 32,3%; att5 63/147 = 42,9% — khớp §3 của P1 và khớp tỉ lệ skip snapshot (29,6% / 41,1%): skip tăng theo mật độ paints ở cả hai pha đo.
- **MAE: P1 KHÔNG CÓ số nào để đối chiếu** (P1 §5: không manifest → không compare/means; P1 đề xuất "T1/T10 có thể tính MAE sau bằng cách tái tạo manifest từ log" — **P4 đã làm đúng việc đó ở §2.1–§2.3**; MAE recon của P4 là số MAE duy nhất đợt 257). P1 §5 ghi "15–20 file .rgb mỗi attempt" — P4 xác minh: att1 19, att3 20, att4 19, att5 15 file .rgb.
- **Nguyên nhân chết 5 attempt (P1 §7, P4 ghi nhận — không phải lỗi của P4):** att1 waitIdle timeout seek1 (exit=2); att2 reboot #41; att3 waitIdle timeout seek2 + renderer crash 09:52:56Z (EDQUOT crashpad); att4 chạy detached `bash run257.sh A &` bị giết lặng (bài học đứng mới của P1: KHÔNG chạy detached); att5 treo CDP 17 phút (`evalJs` không timeout khi Chrome chết), P1 kill exit=143 lúc 10:43:26Z. Mẫu chung: cả 5 đều chết ở phase seek/denoise; snapshot phát (shaky/static) luôn qua.
- **Bundle cuối (P1 §7): MODE flip về frame + rebuild 10:44:59Z → `index-CRvYlVlt.js` 1.811.983 B, md5 `5f134995b367bd5c2fdd30239df4fc2e` — byte-identical với bundle cuối 256.** P4 xác minh độc lập trên đĩa: MODE=`"frame"` (dòng 283), dist md5 khớp. Xem §4 (đã sửa).
- **Click-test 8/8 PASS** (attempt 2, 10:51:37Z, trên bundle cuối frame); unit 145/145 PASS; tsc exit 0 (trong `npm run build`).

## §3. Fail-stop, guard (A), W1, đối chiếu P3↔P4

- **F-240-P4-1 (fail-stop) VẪN GIỮ:** 3× BLOCKED precheck, rc=3, log `failstop257-test.log` 210 B (chạy 09:24:13Z, gate CLEAN).
- **Guard (A) — mock:** rc=0 (VERDICT: "FIX (A) ĐÃ KIỂM CHỨNG — clamp C3-loop nổ đúng lúc trigger thật, playFalse giữ 0"). Chạy 1 lần duy nhất, thành công ngay.
- **Guard (A) — A/B:** rc=0, **27 ✓** (9 test P3 A–I chạy lại độc lập trên file test P3 `reverseAudio257P3` + 18 check P4-AB). FIX loop1 pc=1 po=1 hlr=1 pf=0 hbr=0 relStart=0; NOFIX loop1 pc=1 po=1 hlr=0 pf=1 hbr=1; loop2 cả hai pc=0 hlr=1 pf=0. **P4-AB: PASS** — fix (A) đổi chữ ký 241 (pf+1,hbr+1,po+1,pc+1,hlr+0) thành (pc+1,hlr+1,pf 0); cùng trigger, cùng hình học. (256: 27 ✓ — 257 giữ nguyên.)
- **(A) cơ chế 257 — ĐỌC TỪ LIMITS P3-257 (P4 KHÔNG tự suy diễn — bài học sai số (A) ở 256):** RMS=0 (A) sau tiếng đầu (pha 1): long **0**, a **0**, b **0**, c **1 mẫu [712]**, d **1 mẫu [648]**, smoke **0**; 0 chuỗi ≥3 ở mọi pass → **(A) KHÔNG ĐẠT — 2 mẫu đơn lẻ ở 2 pass, chuỗi GIỮ 0** (đã 0 sau 256). P3-257 §13.1: 2 sự kiện đơn lẻ, khoang đói tick 1,56 s (c) / 1,93 s (d), playhead đóng băng ở ph 290,533 — KHÔNG phải chữ ký disconnect 254. Parent quyết ở §14.2-257.
- **Đối chiếu P3↔P4 đợt 257 — P4 đếm lại độc lập từ JSON gốc 257 (kit P3-257), KHỚP P3-257 TỪNG SỐ:**
  - Records driver (len(records)): long 10.587 / a 7.464 / b 7.155 / c 7.321 / d 7.777 → **driver 40.304**; smoke 4.273; tổng 44.577. (recCount trong JSON nhỏ hơn len(records) 1 mỗi pass — quirk đếm của probe, đã có từ các đợt trước.)
  - playOk Δ toàn-pass (countersEnd.playOk): driver **1.548** (long 417 / a 278 / b 280 / c 287 / d 286) / smoke **174**.
  - playOk Δ pha-1-only (pf257.py trên JSON gốc): driver **1.076** (long 322 / a 188 / b 186 / c 190 / d 190) / smoke **77**.
  - loopAhead: Scheduled driver **2.046** (long 536 / a 379 / b 382 / c 375 / d 374) / smoke 234; Adopted driver **501** (long 119 / a 101 / b 102 / c 89 / d 90) / smoke 60; holdLoopRestart driver **2** (c 1, d 1 — lần đầu > 0; 256 là 0) / smoke 0.
  - Clamp (iii) [300,1,300,6] (clamp-scan257-out.txt): driver 53 bước, Δ59 (a 11/Δ11, b 11/Δ12, c 12/Δ14, d 11/Δ12, long 8/Δ10); smoke 11 bước, Δ12; KHAC 0; (i) 0 (64 dòng MEP-TREN-300.x(iii), 0 dòng MEP-DUOI/KHAC); replay ph≤270,6: driver 0, smoke 0 → 0.
  - RMS=0 (A) pha 1 (đếm độc lập: ph1 = ph2==1, sau mẫu sounding đầu rms>0,1): long 0, a 0, b 0, c 1 [712], d 1 [648], smoke 0 → **2**; 0 chuỗi ≥3; tiếng đầu long idx 155 / a 169 / b 154 / c 169 / d 162 / smoke 200 — KHỚP P3-257 §10.7 từng số. playFalse 0 mọi pass/pha; PFR 0/315 (0 record pfr cả 6 pass).
  - Nợ đối chiếu 17/17 từ §11-256: P3-257 §11 đã tự đếm lại 17/17 từ JSON gốc 256 bằng kit 256 — KHỚP P3-256 §11 từng số; phía P4 chỉ có 1 mục và mục đó sai ở 256 (đã được parent đính chính ở (k)-256). Không còn mục nào chờ P4-257 đếm lại cho 256.
- **W1:** P4 không quan sát vi phạm W1 nào (T4 sở hữu W1). 0 lần ghi của P4 trong cửa W1/DECODE.
- **Quét DECODE cửa S1/D1 257 (P3-257, `decode-scan257-out.txt`, quét 09:21:27Z, 377.491 file):** ABORTED [08:48:21Z, 08:49:35Z]: 7 file — P3 5 file + T4 2 file (P4: 0); S1 [08:50:56Z, 08:53:53Z]: 12 file — T4 9 file + P1 1 file (`wait-decode257b.sh`) + P3 2 file (smoke JSON + smoke log); G1 [08:53:53Z, 08:54:08Z]: 4 file — toàn P3; D1 [08:54:08Z, 09:19:34Z]: 14 file — toàn P3. **repo-1: 0 file đổi trong S1/D1** (theo P3 §1); dist: 0 đổi. P4 tự kiểm: 0 vi phạm — mọi ghi của P4 (N2a 08:40–08:44Z, extract 08:44:53Z) đều TRƯỚC cửa ABORTED 08:48:21Z; các check sau D1 (fail-stop, playfalse, tsc, parity-test, wide) chạy 09:24–09:27Z, sau khi marker GO 09:19:34Z, gate CLEAN.

## §4. Batch + kiểm chứng

- tsc-fromroot rc=0 (log 0 B), tsc-appsweb rc=0 (log 0 B), parity-test **40/40 PASS** rc=0, wide-rederive rc=0 (KẾT HỢP 20/20 | band 20/20 | WIDE 20/20).
- **KHÔNG build vite:** P1 rebuild bundle theo từng run (run A + rebuild cuối sau flip MODE); build của P4 có thể đổi dist dưới tay P1 (lý do như 254/255/256).
- Bundle run A (P1, MODE=time): dist `index-DADCQ5Ks.js` 1.812.256 B, md5 `6d3aec53dc0e029341b848e8377afc7c` (mtime 10:16Z — **byte-identical với build run A 256**). **BỔ SUNG SAU NỘP: bundle CUỐI đợt = `index-CRvYlVlt.js` 1.811.983 B, md5 `5f134995b367bd5c2fdd30239df4fc2e` (P1 flip MODE về frame + rebuild 10:44:59Z — byte-identical với bundle cuối 256; P4 xác minh độc lập trên đĩa: MODE=`"frame"` dòng 283, dist md5 khớp).** T8 chạy O8 FULL PASS 10:36–10:38Z trên bundle time `6d3aec53` — KHÔNG phải bundle cuối frame; chuỗi O8 7 → 8 KHÔNG mang sang bundle cuối (T8/parent quyết: giữ 7 chờ chạy lại O8 trên frame-2, hoặc tính lần pass trên bundle time — xem P1-257 §1).
- Script repo mới đợt này (đều qua kiểm tra): `scripts/parity257-run.mjs`, `scripts/parity257-run-test.mjs`, `scripts/playfalse257-run.mjs`, `scripts/playfalse-trigger257.test.ts` (0 chuỗi "256" còn sót, `node --check` OK). P4 không đổi dist. Lưu ý: P3-257 §13.2 ghi quét DECODE S1/D1 — P4 không chạy quét DECODE riêng đợt này (ngoài brief 257; chỉ ghi nhận quét của P3).
- **Lỗi thủ tục của P4 đợt này (đã sửa ngay):** lần chạy tsc-fromroot đầu dùng `npx tsc --noEmit` tại repo root — repo-1 KHÔNG có tsconfig.json ở root nên tsc in help, rc=1 (log 4.794 B toàn help). Chạy lại đúng mẫu 256 (`npx tsc --project apps/web/tsconfig.json` từ root) → rc=0, log 0 B. Bài học: tsc-fromroot = `npx tsc --project apps/web/tsconfig.json`, KHÔNG phải bare `npx tsc`.

## §5. Kit + gate log + disk quota

- Kit: copy scratch 256→257, sed 256→257 (đổi cả tên file), kiểm: `parity209-report.json` giữ nguyên (harness 209), `node --check` 3 script repo mới OK, `reverseAudio.ts`/`reverseAudioWiring.ts` md5 khớp 256. Xóa output cũ của 256 TRƯỚC khi chạy (bài học §5-256): các file `*-stdout.log` / `*-out.txt` / `*.log` / `n2a257-extract.txt` / `means257-p4-out.txt` + report 256 + 3 thư mục `headed-parity-p1run*` (chứa `chrome-userdata` 222M/run — KHÔNG copy sang 257; bài học EDQUOT 256). Các output phân tích P3 của 256 — analyze/drift/clamp/n11b/phase/r2p/recount/replay — KHÔNG chạy lại đợt này vì ngoài brief, giữ nguyên làm bản copy, không dùng.
- **Lỗi kit đợt này (KHÔNG xảy ra):** lần spawn N2a đầu 08:40:21Z thành công ngay cả 3 run (không có lỗi rc=6 như 256 — vì output cũ đã xóa trước khi chạy). Bài học §5-256 đã áp dụng đúng.
- **Disk quota:** `workspace/goals/.../hidden_files/` = 75G lúc mở đợt (trần ~76G theo 256 — SÁT TRẦN). P4 KHÔNG copy `chrome-userdata` khi copy headed-parity của P1 đợt này (chỉ `.rgb` + probe JSON + compare JSON); P1 tự xóa `chrome-userdata` run A sau mỗi attempt (log run-A: "da xoa chrome-userdata run A"). Không có sự cố EDQUOT nào phía P4 đợt này tính đến lúc viết LIMITS. **BỔ SUNG SAU NỘP: EDQUOT thoáng qua phía P1 lúc 09:52:56Z** (crashpad không ghi được `.dmp` trong lúc renderer crash attempt 3; kiểm ghi 09:57Z OK; P1 đã giải phóng 667M — 3 profile Chrome đợt 256 — lúc 08:41:24Z; `df` còn 48G). Không mất bằng chứng nào do quota đợt này.
- **Nhật ký gate (mọi lần ghi đều kiểm gate trước, trong cùng exec):** kit 08:39:59Z CLEAN; scripts repo-1 08:40:14Z CLEAN; N2a run1/2/3 report-copy 08:41:52Z / 08:43:17Z / 08:44:03Z CLEAN; n2a-extract 08:44:53Z CLEAN (trước ABORTED 08:48:21Z); failstop 09:24:13Z CLEAN; playfalse-trigger create 09:24:25Z CLEAN; playfalse mock 09:24:25Z CLEAN; playfalse A/B 09:24:43Z CLEAN; tsc 09:24:57Z/09:25:58Z CLEAN; parity-test 09:26:44Z CLEAN; wide-rederive 09:26:50Z CLEAN. **0 lần ghi trong cửa DECODE/W1.**

## §6. Reboot #41 + nợ cho 258

- **REBOOT #41 (#221→#222, ~09:41:08Z — worker xác minh độc lập trên đĩa lúc 09:45:20Z; P4 xác minh lại trong lượt này):** boot #221 CHẾT ~09:41:08Z (btime 1796715626 → 1796722868; #221 sống 7.242 s); boot mới #222, boot_id `3cd0cb61-0e3c-49c0-b450-638e5da2077b`; journal #221 ĐÃ MẤT (chỉ còn idx 0 = #222). Bằng chứng reboot THẬT (không phải di chuyển phiên như #38): triple requeue @09:41:53Z cho run d617361b (T2-257). Đợt 257 nay chạy trên boot #222.
- **Ảnh hưởng tới P4:** MỌI run đối chiếu của P4 trên #221 đã xong dưới dạng file trên đĩa (home persists) — N2a 3 report (md5 đã kiểm lại sau reboot: run1 `be071c68…` KHỚP), fail-stop/playfalse/tsc/parity-test/wide logs — KHÔNG run nào còn sống để bị giết (tất cả đều là file artifact, không phải tiến trình chạy nền), KHÔNG cần chạy lại. Lệnh sleep-chờ duy nhất của P4 bị SIGTERM lúc reboot (không side-effect). Các run đối chiếu P1 (§2) sẽ chạy HOÀN TOÀN trên #222 với run mới của P1.
- **Ảnh hưởng tới P1:** run A attempt 2 bị giết giữa chừng (log cuối 09:41:32Z — sau boot 24 s, có thể là dòng đệm; không có tiến trình chrome nào sống sau reboot); P1 chạy lại attempt 3 (partial), attempt 4 (chết trong phase seek 10:09:14Z, không ghi JSON), attempt 5 (kẹt waitIdle TIMEOUT ở noisy720/d05 từ 10:25:36Z, treo CDP 17 phút, P1 kill exit=143 lúc 10:43:26Z). Tới lúc P4 nộp (10:51Z), P1 chưa có run chính thức nào và chưa chạy run B/C. Xem §2 + §2.5.
- **Nợ cho 258:** (1) KHÔNG copy `chrome-userdata` (222M/run) — giữ bài học EDQUOT 256/257; (2) xóa output cũ của kit TRƯỚC khi chạy (bài học §5-256 — đã áp dụng đúng ở 257); (3) tsc-fromroot = `npx tsc --project apps/web/tsconfig.json` (bài học §4-257); (4) kiểm lại time-33 trên máy yên + đo skip từng snapshot — P1-257 đã thêm `skip-257-p1.py` (P4 đối chiếu kết quả P1 ở §2 + §2.5: skip KHỚP từng số, FPS 2 run sạch 1,03×/0,95× — đích ≥1,00× KHÔNG chứng minh được); (5) **probe chết hệ thống ở phase seek/denoise (5/5 attempt) — sửa gốc trước khi chạy lại A/B** (P1-257 §8.1: timeout mọi `evalJs`; ghi manifest tăng dần; điều tra Chrome/renderer chết ở seek comb/noisy + deinterlace; tách phase seek nếu cần); (6) disk quota 75G/76G — cần dọn/tăng quota trước đợt 258, nếu không mọi luồng headed đều có nguy cơ chạm trần như 256; (7) seek-compare 5,71/6,00/6,22 chưa kiểm lại ở 257 — nợ 258; (8) O8 trên bundle cuối frame-2 chưa chạy đợt này — T8/parent quyết chuỗi O8 (giữ 7 hay tính pass trên bundle time).

---
*P4-257 — nộp lần đầu 10:53Z 08/12/2026 (trước hạn cứng 11:35:51Z; sau hạn nộp sớm ~10:35:51Z do P1 run A 5 attempt chưa xong + P4 đối chiếu recon 2 attempt — xem §2/§6). **CẬP NHẬT SAU NỘP 10:54–10:56Z (trước khi parent đóng §14.2; .done GIỮ NGUYÊN timestamp nộp đầu 10:52:59Z):** thêm §2.5 (đối chiếu P1-257 LIMITS nộp 10:52Z — skip/FPS KHỚP từng số), sửa tổng track attempt 5 358 → 348 (§2.4), sửa bundle cuối frame + O8 (§4), EDQUOT 09:52:56Z (§5), kill attempt 5 exit=143 (§6). File sau cập nhật: xem md5 trong báo cáo cuối. KHÔNG PUSH, KHÔNG release/tag, KHÔNG code giả/mock/placeholder.*
