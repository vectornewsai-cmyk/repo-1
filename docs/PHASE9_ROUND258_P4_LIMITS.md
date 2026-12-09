# PHASE 9 — ROUND 258 — P4 LIMITS (harness N2a + đối chiếu P1 A/B/C + tone)

## §0. Tóm tắt sản phẩm (1 dòng)

N2a lần 60 vẫn HOLD UNMET (55/56 ×3, AM 0,5339 > 0,35 — số y hệt 254/255/256/257, bit-for-bit); **lần đầu tiên kể từ 256 có A/B/C đầy đủ trong một đợt** (P1 sửa gốc probe chết seek — 3/3 run qua seek 9/9): MAE chính thức stab10 **A time-33 = 17,89; B frame-2 = 18,86; C off = 15,85 — KHÔNG arm nào ≤ 15** (P4 đối chiếu độc lập 25/25 hàng × 11 trường × 3 arm, 0 sai khác); H1 VẪN MỞ (thứ tự arm đảo ngược so với 256; `none` lệch 3,44 > 0,5); FPS sạch KHÔNG ĐẠT (B 0,77×, C 0,91×, A SẬP loại; tb sạch 0,84×); seek-compare tái hiện chính xác 5,7087/5,9985/6,2161 cả 3 arm; **(A) KHÔNG ĐẠT — 2 mẫu đơn lẻ (c 674, d 673), 0 chuỗi ≥3, chuỗi GIỮ 0**; tone cross-check **0/56 ĐẠT (max 0,047294 dB) — KHỚP P2-258 từng số**; F-240-P4-1 VẪN GIỮ (3× BLOCKED rc=3).

Neo: agg-257 `docs/PHASE9_ROUND257_LIMITS.md` 95.228 B / md5 `5c22c701`, ĐỢT SẠCH #38, (q) parent-257 = 49. r257 = 15/34/34/33; 204–257 = 678/3.013/2.829/2.785.
Boot #223 (btime 1796728219 = 11:10:19Z, boot_id `01d82b30-8cbf-4717-8637-dcf1f78bb85f`) lúc mở đợt; **REBOOT #43: #223 CHẾT 11:42:49Z → boot #224** (btime 1796730169, boot_id `246141d5-b95c-43b6-84c9-afc1d1fd7c54`; P4 xác minh độc lập: `cat /proc/sys/kernel/random/boot_id` + `uptime -s` 11:42:49Z lúc 12:23Z). **/tmp WIPE LẦN 4** theo reboot #43 (stage report run2-attempt1 mất — xem §1).
Cửa DECODE thật 258 (P3-258 §13.2): S1 [11:46:30Z, 11:49:34Z], G1 [11:49:34Z, 11:49:49Z] (15 s), D1 [11:49:49Z, 12:20:59Z] (31m10s); marker GO 12:20:59Z. KHÔNG có cửa ABORTED ở 258. Marker S1 = +10m39s sau khi đợt mở — KHÔNG sớm (mốc 10 phút là 11:45:51Z; P2 LIMITS ghi +10m30s theo mốc đo của P2). W1 của T4 lên 2 lần: lần 1 12:25:04Z (P4 kiểm 12:25:50Z BLOCKED, xuống trước 12:30:58Z); lần 2 12:56–~13:03Z (P2 LIMITS; P4 không ghi gì trong khoảng này ngoài copy recon run B đã xong 13:06:07Z — xem §5 nhật ký gate).
Sampler v2 KHÔNG CHẠY (early-rate long+a 0/15 = 0,0% ≤ 15% — P3-258 §1).

## §1. N2a lần 60 — HOLD UNMET, lần thứ 60

- **Run 1 — boot #223** (xong TRƯỚC reboot): precheck 11:40:07Z CLEAN, gate DONE rc=1 11:42:18Z, report `generatedAt 11:42:16.339Z` — 31 s trước khi #223 chết 11:42:49Z. **55/56** (11 GHI NHẬN, 1 CHƯA ĐẠT). Report `parity258-report-runrun1.json` (101.921 B, md5 `f0db79269ed9ee928e2e15575e85e0f8`).
- **Run 2 attempt 1 — CHẾT THEO REBOOT #43:** gate check1 11:42:24Z (boot #223), harness bắt đầu 11:42:29Z, reboot 11:42:49Z giết giữa chừng. Log `parity258-runrun2-attempt1-stdout.log` (71.397 B, 165 dòng) có đủ tóm tắt harness (55/56, cùng case fail) NHƯNG **KHÔNG có dòng gate DONE rc=1** (các log hoàn chỉnh đều có dòng này ở dòng 166) và report JSON trong stage `/tmp` **MẤT do /tmp wipe lần 4** (stage đã bị xóa lúc P4 kiểm lại). P4 KHÔNG dùng attempt 1 làm bằng chứng chính thức — chỉ ghi nhận log còn lại trên đĩa.
- **Run 2 attempt 2 (chạy lại thủ công, boot #224):** precheck 11:44:08Z CLEAN, gate DONE rc=1 11:45:09Z, `generatedAt 11:45:07.645Z`. **55/56**. Report `parity258-report-runrun2.json` (101.919 B, md5 `47a427470eeb73c39969b54bd7c28a31`).
- **Run 3 — boot #224:** precheck 11:45:12Z CLEAN, gate DONE rc=1 11:45:52Z, `generatedAt 11:45:48.845Z`. **55/56**. Report `parity258-report-runrun3.json` (101.919 B, md5 `dde9ada70fe4a5d741028be4fe4fe4ab`).
- Failing case giống hệt 254/255/256/257 ở cả 3 run: "pitch artifact @440Hz (sim)"; worst_err_st 0,39800236722239146 (PASS ≤0,5); worst_AM_depth 0,533859756390392 (FAIL >0,35); worst_sideband_ratio 0,16009137668798298 (PASS ≤0,25). Chi tiết đầy đủ trong `scratch/n2a258-extract.txt` (63/67 kết quả giống hệt 257 bit-for-bit mỗi run; chỉ 4 khác — đều là wall-clock ffmpeg, vẫn ĐẠT):
  - run1: chirp-70s 0,455 → 1,142; longA-300s 3,286 → 10,067; longA-polluted 3,509 → 6,782; longB-300s 2,724 → 4,967. **Run 1 wall-clock CAO HƠN HẲN 257** (longA 10,07 s — máy bận lúc mở đợt: nhiều luồng spawn + P1 build + P2/P3 khởi động; vẫn ĐẠT).
  - run2: chirp-70s 0,159 → 0,142; longA-300s 1,180 → 0,569; longA-polluted 1,507 → 0,502; longB-300s 1,108 → 0,605.
  - run3: chirp-70s 0,182 → 0,116; longA-300s 0,692 → 0,552; longA-polluted 0,522 → 0,619; longB-300s 0,498 → 0,678.
- `reverseAudio.ts` KHÔNG ĐỔI: md5 `3130b485e875bfe2b644b21933a91657` (bản FIX (A) của P3-255); `reverseAudioWiring.ts` KHÔNG ĐỔI: md5 `af64718cf2e1b63fa6cc56ae701da7f0`. Đếm nguồn: `reverseAudio.ts`: `playSegment` 15 lần xuất hiện, `counters` 0; `reverseAudioWiring.ts`: `playSegment` 11 lần xuất hiện, `counters` 45 lần xuất hiện (44 dòng) — giữ nguyên cách đếm đã đính chính ở 257.
- Còn 1 `setTimeout` sống tại `reverseAudio.ts:644` trong `playSegment` (dọn fade-out crossfade). P3-254 §13.1 đã phán LÀNH — giữ làm mục theo dõi; test I guard hồi quy PASS ở §3.
- Quyết: KHÔNG chạy probe MAE headed của P4 đợt này — không có trong brief; headline A/B/C là của P1; probe thứ 4 chỉ thêm tải (bài học 253). Thay vào đó: đối chiếu độc lập trên file `.rgb` + manifest của P1 (§2).

## §2. Đối chiếu P1 A/B/C 258 — MAE CHÍNH THỨC, 3 ARM ĐẦY ĐỦ

**Tình trạng P1 lúc P4 nộp:** P1-258 LIMITS đã nộp (58 dòng, md5 `eb8f90781a4a7d3102f79550e2a5f212`). Run A att4 (sau 3 attempt lỗi: att1 bị DECODE chặn, att2 lỗi socket TMPDIR, att3 ghi dist trong W1 — xem P1 §7), run B, run C đều main 17/17 + seek 9/9, merge 23 snaps, 26/26 cases, `partial=false` cả 3 run. **Lần đầu tiên kể từ 256 có A/B/C đầy đủ trong một đợt.**

Phương pháp P4 (như 257, mở rộng sang 3 arm): copy `.rgb` + `probe-258-p1-parity-results.json` (KHÔNG copy `chrome-userdata`) từ `headed-parity-run{A,B,C}` của P1 về `headed-parity-p1run{1,B,C}` của P4; chạy compare độc lập bằng script P4 (`compare-258-p4-p1run{1,B,C}.mjs`, port từ compare P1-258); tính mean bằng `means-258-p4.py` (quy tắc đứng: mean theo mức stab CHỈ dùng t1/t2/t3, không gộp alias -vs-stab20; **KHÔNG pooled-3 gộp arm** — 3 run là 3 ARM khác nhau, không phải lặp lại; brief P4-258 ghi "pooled-3" theo mẫu 255, ở 258 nó ánh xạ thành mean theo arm + chênh lệch arm). File: `compare-258-p4-p1run{1,B,C}-results.json` + `means258-p4-out.txt` (stdout các lần chạy trong `compare-run{A,B,C}-p4-recon-stdout.log`).

### §2.1. Slot-level — MAE từng slot (P4 recon = P1 chính thức, 0 sai khác)

| Slot | A time-33 | B frame-2 | C off |
|---|---|---|---|
| stab10-t1 | 16,8524 | 15,8205 | 18,4362 |
| stab10-t2 | 22,0846 | 21,9605 | 15,5091 |
| stab10-t3 | 14,7280 | 18,8003 | 13,5935 |
| stab15-t1 | 15,4202 | 5,6035 | 11,1930 |
| stab15-t2 | 19,7517 | 15,6756 | 18,0500 |
| stab15-t3 | 19,4061 | 11,6746 | 9,9319 |
| stab21-t1 | 18,9861 | 16,7186 | 24,8535 |
| stab21-t2 | 18,1259 | 15,2554 | 11,1812 |
| stab21-t3 | 16,9253 | 13,3707 | 20,5150 |
| bal-t1 | 22,9781 | 18,3924 | 17,7243 |
| bal-t2 | 16,6808 | 14,2934 | 20,0112 |
| bal-t3 | 18,9385 | 14,3088 | 19,5047 |
| none | 18,1920 | 14,7502 | 14,7502 |
| stab6 | 17,0297 | 23,9198 | 19,7109 |
| static720/stab10 | 2,2929 | 2,2925 | 2,2931 |
| noisy720/d05 | 5,2495 | 5,2495 | 5,2495 |
| interlaced720/deint0 | 2,4000 | 2,4000 | 2,4000 |
| comb720/deint-d05 | 5,9985 | 5,9985 | 5,9985 |
| comb seek1 / seek2 / seek3 | 5,7087 / 5,9985 / 6,2161 | 5,7087 / 5,9985 / 6,2161 | 5,7087 / 5,9985 / 6,2161 |
| shaky1080/bal | 26,7749 | INVALID (tracked 1 < 5 sau 3 lần phát lại) | 18,1995 |
| noisy1080/d05 | 4,8134 | 4,8134 | 4,8134 |
| stab15-vs-stab20 (alias) | 17,9408 | 15,7707 | 18,2756 |
| stab21-vs-stab20 (alias) | 17,8857 | 15,5892 | 17,6376 |

### §2.2. Mean theo arm — KHÔNG arm nào ≤ 15 ở stab10

| Arm | stab10 | stab15 | stab21 | stab9v (9 giá trị t) | bal |
|---|---|---|---|---|---|
| A time-33 | **17,89** | 18,19 | 18,01 | 18,03 | 19,53 |
| B frame-2 | **18,86** | 10,98 | 15,11 | 14,99 | 15,66 |
| C off | **15,85** | 13,06 | 18,85 | 15,92 | 19,08 |

- Mục tiêu stab10 ≤ 15: **A KHÔNG ĐẠT (17,89); B KHÔNG ĐẠT (18,86); C KHÔNG ĐẠT (15,85)** — C gần nhất nhưng vẫn vượt 0,85.
- Chênh lệch arm (P4 | P1 — hiệu 0,00 cả 6 số): stab10 B−A **+0,97**; C−A **−2,04**; C−B **−3,01**; stab9v B−A **−3,04**; C−A **−2,11**; C−B **+0,93**. **Thứ tự arm ĐẢO NGƯỢC so với 256** (256: frame tốt hơn time 3,71 ở stab10; 258: time tốt hơn frame 0,97) — P1 §1 kết luận H1 VẪN MỞ.
- **Noise-control (slot không phụ thuộc stride):** static 2,29/2,29/2,29 (spread 0,00); noisy720 5,25 cả 3 arm; noisy1080 4,81 cả 3 arm; interlaced 2,40 cả 3 arm; comb 6,00 cả 3 arm — **5/5 slot spread 0,00** → pipeline đo ổn định. **Ngoại lệ duy nhất: `none` spread 3,44** (A 18,19 / B 14,75 / C 14,75) — `none` vẫn là nhiễu hạ cánh, không phải noise-control hợp lệ (xem P4-256 §2.5; P1 §1 dùng đúng con số này làm bằng chứng H1 mở: chênh lệch arm 0,97 < nhiễu đo 3,44).
- **Seek-compare — NỢ 257 ĐÃ ĐÓNG:** 5,7087 / 5,9985 / 6,2161 **giống hệt cả 3 arm** (byte-identical giữa các arm theo P1 §1) và khớp 256 (5,71/6,00/6,22; Δ ≤ 0,004).
- **shaky1080/bal:** A VALID 26,77; **B INVALID** (tracked 1 < 5 sau 3 lần phát lại — ca duy nhất cả 3 attempt đều dính, P1 §1 đã tìm ra gốc: reseed muộn do nhãn frame giật lùi ±1–2 frame sau pause); C VALID 18,20.
- **KHÔNG dùng mean gộp 3 arm:** pooled stab10 = 17,53 chỉ ghi cho rõ — trộn config, sai phương pháp (means-258-p4.py ghi rõ).
- **Thiếu sót trong LIMITS P1:** file P1-258 chỉ 58 dòng, kết thúc ở §2.3 — **không có §5 bảng mean đầy đủ** dù §1 ghi "xem §5 đầy đủ", và không có mục skip nào trong text. Các số stab15/stab21/stab9v/bal ở trên là do P4 tính độc lập từ compare JSON của P1 (khớp stab10 của P1 từng số); parent/T1 lưu ý khi đối chiếu.

### §2.3. Đối chiếu recon — P4 tính lại độc lập từ .rgb thô

| Arm | P1 rows | P4 rows | Sai khác (11 trường số × mọi hàng) |
|---|---|---|---|
| A time-33 | 25 | 25 | **0** |
| B frame-2 | 25 | 25 | **0** |
| C off | 25 | 25 | **0** |

Means từ recon P4 = means từ JSON P1 từng số (xem `means258-p4-out.txt`: mọi dòng `P4 A/B/C=... | P1 A/B/C=...` giống hệt; chênh lệch arm hiệu 0,00). Đây là đối chiếu MAE đầy đủ nhất kể từ 256 (257 chỉ có recon 2 attempt dở của run A).

### §2.4. Skip từng snapshot — B frame-2 skip NHIỀU HƠN A nhưng stab15/stab9v TỐT HƠN

Đếm độc lập từ dòng `played:`/`…: valid=` trong log run của P1 (attempt ĐƯỢC CHỌN mỗi slot) — **KHỚP `skipSummary` trong manifest P1 từng số** (A 37/306, B 167/419, C 0/545 — xem cuối mục):

| Slot | A skip / track | B skip / track | C skip / track |
|---|---|---|---|
| stab10-t1 | 8 / 21 | 5 / 17 | 0 / 22 |
| stab10-t2 | 0 / 13 | 1 / 16 | 0 / 56 |
| stab10-t3 | 1 / 34 | 0 / 16 | 0 / 35 |
| stab15-t1 | 6 / 17 | 13 / 21 | 0 / 35 |
| stab15-t2 | 0 / 13 | 9 / 23 | 0 / 44 |
| stab15-t3 | 19 / 47 | 28 / 47 | 0 / 37 |
| stab21-t1 | 0 / 11 | 23 / 25 | 0 / 39 |
| stab21-t2 | 1 / 25 | 16 / 34 | 0 / 25 |
| stab21-t3 | 2 / 34 | 21 / 42 | 0 / 36 |
| **Tổng 9 slot stab** | **37 / 215 (14,7%)** | **116 / 241 (32,5%)** | **0 / 317 (0,0%)** |
| bal-t1/t2/t3 | 0 / 49 | 10 / 85 | 0 / 102 |
| stab6 | 0 / 17 | 22 / 33 | 0 / 53 |
| static720/stab10 | 0 / 17 | 18 / 31 | 0 / 59 |
| none / noisy / interlaced / comb / seek / noisy1080 | 0 / 0 | 0 / 0 | 0 / 0 |
| shaky1080/bal | 0 / 8 | 1 / 29 | 0 / 14 |
| **Tổng played (16 slot main)** | **37 / 306** | **167 / 419** | **0 / 545** |

- **Đối chiếu với 257:** run A time-33 đợt 257 skip stab9 184/340 (35,1%) và 243/348 (41,1%) ở 2 attempt dở — **258 run A chỉ 37/215 (14,7%)**, thấp hơn hẳn dù máy bận hơn lúc đo (FPS off chỉ 11,25 paints/s). Attempt 258 chạy sạch 1 lần/slot (không retry), khác 257 (nhiều attempt chết/rớt rồi chọn lại) — số skip phụ thuộc attempt được chọn, không phải hằng số của arm.
- **B (frame-2) skip NHIỀU HƠN A gần 3× ở stab9 (116 vs 37) nhưng stab15 tốt hơn hẳn (10,98 vs 18,19) và stab9v tốt hơn (14,99 vs 18,03)** — chỉ stab10 tệ hơn (18,86 vs 17,89). **Giả thuyết "skip nhiều → MAE tệ hơn" (P4-257 §2.4) KHÔNG được 258 ủng hộ**: hướng nhân quả không nhất quán giữa các mức stab (stab15 ngược, stab10 thuận). P4 không kết luận nhân quả; nợ 259: cần run lặp lại cùng arm để tách nhiễu liên-attempt khỏi hiệu ứng arm.
- **C (off) skip 0 tuyệt đối** (0/545 played, 0/317 stab9) — nhánh skip chỉ kích hoạt ở MODE time/frame có time-window; off không có time-window nên không skip. Đây là bằng chứng kiểm chứng rằng skipDelta đo đúng nhánh skip (không phải nhiễu đếm).
- **Bal:** A 0/49, B 10/85, C 0/102 — bal chỉ skip ở frame-2 (tick dày hơn time ở bal? B bal paintsSnap cao hơn A — xem FPS §2.5).
- **FPS-window skippedDelta** (profile JSON trong log run, cửa sổ 4 s): A stab10 2 (trackCalls 38), bal 0; B stab10 26 (trackCalls 53), bal 5; C stab10 0 (trackCalls 119), bal 0. Tỉ lệ skip FPS-window: A 2/40 = 5,0%; B 26/79 = 32,9%; C 0% — cùng thứ tự với skip snapshot (C 0 < A < B).

### §2.5. FPS cửa sổ 4 s — KHÔNG ĐẠT ≥ 1,00×

| Arm | off (paints/s) | stab10 (paints/s) | bal (paints/s) | stab/off | bal/off | Trạng thái |
|---|---|---|---|---|---|---|
| A time-33 | 11,25 (46 paints/4,09 s) | 9,70 | 3,89 | 0,86× | 0,35× | **SẬP — LOẠI** (off < 18) |
| B frame-2 | 20,84 (84/4,03 s) | 16,14 | 13,95 | 0,77× | 0,67× | SẠCH |
| C off | 28,13 (114/4,05 s) | 25,59 | 15,63 | 0,91× | 0,56× | SẠCH |

- **Đích FPS sạch ≥ 1,00×: KHÔNG ĐẠT** — B 0,77×, C 0,91×, trung bình sạch 0,84× (P1 §1). A loại vì off SẬP (11,25 < 18 — máy bận lúc đo A, loadavg trước mục FPS 2,74/3,10/2,57; B loadavg 1,04/1,50/2,04; C nhẹ nhất).
- P4 xác minh độc lập từ dòng `paints 720p` + `PASS fps` trong log run của P1 — KHỚP P1 §1 từng số (off/stab/bal cả 3 arm, tỉ lệ, trạng thái SẬP/SẠCH).

## §3. Fail-stop, guard (A), W1, đối chiếu P3↔P4

- **F-240-P4-1 (fail-stop) VẪN GIỮ:** 3× BLOCKED precheck, rc=3, log `failstop258-test.log` 210 B (chạy 11:46:21Z, gate CLEAN).
- **Guard (A) — mock:** rc=0 (VERDICT: "FIX (A) ĐÃ KIỂM CHỨNG — clamp C3-loop nổ đúng lúc trigger thật, playFalse giữ 0"). Chạy 1 lần duy nhất, thành công ngay (11:46:21–11:46:36Z).
- **Guard (A) — A/B:** rc=0, **27 ✓** (9 test P3 A–I chạy lại độc lập trên file test P3 `reverseAudio258P3` + 18 check P4-AB). FIX loop1 pc=1 po=1 hlr=1 pf=0 hbr=0 relStart=0; NOFIX loop1 pc=1 po=1 hlr=0 pf=1 hbr=1; loop2 cả hai pc=0 hlr=1 pf=0. **P4-AB: PASS** — fix (A) đổi chữ ký 241 (pf+1,hbr+1,po+1,pc+1,hlr+0) thành (pc+1,hlr+1,pf 0); cùng trigger, cùng hình học. (257: 27 ✓ — 258 giữ nguyên.)
- **(A) cơ chế 258 — ĐỌC TỪ LIMITS P3-258 (P4 KHÔNG tự suy diễn) + ĐẾM LẠI ĐỘC LẬP TỪ JSON GỐC 258:** RMS=0 (A) sau tiếng đầu (pha 1): long **0**, a **0**, b **0**, c **1 mẫu [674]**, d **1 mẫu [673]**, smoke **0**; 0 chuỗi ≥3 ở mọi pass → **(A) KHÔNG ĐẠT — 2 mẫu đơn lẻ ở 2 pass, chuỗi GIỮ 0** (đã 0 sau 256). P3-258 §1: 2 sự kiện đơn lẻ, khoang đói tick 1,03 s (c và d), playhead đóng băng ở ph 290,533 — KHÔNG phải chữ ký disconnect 254. Parent quyết ở §14.2-258.
- **Đối chiếu P3↔P4 đợt 258 — P4 đếm lại độc lập từ JSON gốc 258 (kit P3-258: clamp-scan258.py + python đọc trực tiếp countersEnd/recCount/pfr), KHỚP P3-258 §1/§10 TRỪ 1 SỐ (xem dưới):**
  - Records driver (len(records)): long 10.146 / a 7.314 / b 7.421 / c 7.419 / d 7.052 → **driver 39.352**; smoke 3.760; tổng 43.112. (recCount trong JSON nhỏ hơn len(records) 1 mỗi pass — quirk đếm đứng; riêng pass d recCount = len = 7.052.)
  - **⚠️ SAI SỐ DUY NHẤT — TỔNG RECORDS CỦA P3:** P3-258 §1 dòng 223 và §11 dòng 506 đều ghi "records driver **39.852** / tổng 43.612" — **SAI +500** so với len(records) đếm trực tiếp từ JSON gốc (39.352 / 43.112). P3 không liệt kê records từng pass ở §1/§10 nên không rõ P3 cộng sai ở pass nào; script clamp-scan258.py của chính P3 in đúng từng pass (10.146/7.314/7.421/7.419/7.052/3.760 — P4 chạy lại, xem `scratch/clamp258-p4-out.txt`). **Số đúng: driver 39.352, tổng 43.112.** Parent đính chính khi đóng §14.2-258.
  - playOk Δ toàn-pass (countersEnd.playOk): driver **1.518** (long 400 / a 279 / b 277 / c 276 / d 286) / smoke **172**.
  - playOk Δ pha-1-only (Δ counters trên records ph1 có `c`, theo pf258.py): driver **1.050** (long 307 / a 186 / b 181 / c 182 / d 194) / smoke **79**.
  - loopAhead: Scheduled driver **2.053** (long 545 / a 367 / b 383 / c 379 / d 379) / smoke 224; Adopted driver **537** (long 145 / a 88 / b 106 / c 104 / d 94) / smoke 52; holdLoopRestart driver **2** (c 1, d 1 — lần 2 liên tiếp > 0; 257 cũng 2) / smoke 0.
  - Clamp (iii) [300,1,300,6] (clamp-scan258, P4 chạy lại): driver **54 bước, Δ62** (a 7/Δ9, b 12/Δ15, c 11/Δ12, d 11/Δ13, long 13/Δ13); smoke 4 bước, Δ5; KHAC 0; (i) 0 (64 dòng MEP-TREN-300.x(iii), 0 dòng MEP-DUOI/KHAC); replay ph≤270,6: driver 0, smoke 0 → 0.
  - RMS=0 (A) pha 1 (đếm độc lập: ph1 = ph2==1, sau mẫu sounding đầu rms>0,1): long 0, a 0, b 0, c 1 [674], d 1 [673], smoke 0 → **2**; 0 chuỗi ≥3; tiếng đầu long idx 137 / a 118 / b 105 / c 157 / d 160 / smoke 143 — KHỚP P3-258 §10.7 từng số. playFalse 0 mọi pass/pha; PFR 0/321 (0 record pfr cả 6 pass).
  - P3-258 §11 đã đếm lại độc lập 17/17 mục §11-257 từ JSON gốc 257 bằng kit 257 — KHỚP P3-257 từng số; nợ đối chiếu 17/17 từ §11-257 ĐÃ ĐÓNG cả hai phía (P4-257 + parent-257 (k) + P3-258 §11). **Nợ mới cho 259:** P4-259 đối chiếu 17/17 mục đợt 258 (số P3-258 ở §1/§10, với đính chính tổng records 39.852 → 39.352 ở trên).
- **W1:** P4 không quan sát vi phạm W1 nào (T4 sở hữu W1). P4 bị W1 chặn đúng 1 lần (parity-test + wide-rederive 12:25:50Z — xem §5); chờ rồi chạy lại sau khi W1 xuống, 0 lần ghi trong cửa W1.
- **Quét DECODE cửa S1/G1/D1 258 (P3-258 §13.2, quét 12:35:18Z, 372.746 file):** S1: 20 file ngoài P3 (P1 7 + T5 7 + T7 3 + T01 1 + T56 1 + **P4 1**); G1: 2 file ngoài P3 (T5 1 + T4 1); D1: 2 file ngoài P3 (T5 2). **File P4 duy nhất trong S1: `round258-p4/scratch/playfalse258-out.txt` (mtime 11:46:36Z)** — xem §5 (ghi đè biên cửa, đã khai báo trung thực). **repo-1: 0 file đổi trong S1/D1 theo quét** (dist rebuild 11:47:04Z của P1 bị quét bỏ sót do ghi đè mtime — P1 §7 tự khai 2 lần ghi dist trong cửa đo).

## §4. Tone cross-check — đối chiếu P2-258 (KHỚP TỪNG SỐ)

P2-258 LIMITS đã nộp (md5 `a659702e2b401208074920b754de17d5`). P4 cross-check độc lập từ dữ liệu gốc của P2 (`analyze258-results.txt` + `max258-results.txt`, 12:55:14Z; `volkey258-analyze-run{1..8}.txt`, 12:55:39–46Z):

- **TONE: 0/56 ĐẠT — max 0,047294 dB** (lan b, stereo-mp3-steps, pan −0,5 L), ngưỡng 0,055 dB. P4 đếm lại từ `analyze258-results.txt`: 56 ô ngoài cửa sổ đầu, max hiển thị 0,047 dB, **0/56 ô vượt 0,055** — KHỚP P2 (max chính xác 0,047294 dB từ dữ liệu chưa làm tròn). Top 5 toàn pan −0,5 (như 248–257). Per-pass tone max: a 0,044153 / b 0,047294 / c 0,047262 / d 0,045105.
- **VID: 0/28 ĐẠT — max 0,064884 dB** (lan d, +0,5 R), giới hạn 0,12 dB. P4 đếm lại: 28 ô, max hiển thị 0,065 dB, **0/28 ô vượt 0,12** — KHỚP P2.
- **Cửa sổ đầu vid 3/4 SẠCH:** pass d −0,201782 dB VƯỢT ngưỡng chuỗi 0,05 dB (a +0,019534 / b +0,013527 / c −0,036422 / d −0,201782) — KHỚP P2 §0 + `max258-results.txt` ("VID GOM cua so dau: 1/32 vuot: lan d ... −0,201782 dB"). Chuỗi 5 → 0 (parent quyết).
- **Volkey v2 max ngoài cửa sổ đầu từng run** (đọc từ `volkey258-analyze-run*.txt`): run1 0,122 / run2 0,076 / run3 0,156 / run4 0,156 / run5 0,160 / run6 0,160 / run7 0,161 / run8 0,144 → **max 0,161 dB** — KHỚP P2 ("VOLKEY A 8/8 ĐẠT v2, max 0,161 dB", lần thứ 4 liên tiếp v2 max 0,161–0,163 dB).
- Chuỗi tone 12 → 13 (parent quyết ở §14.2-258). P2 đo trên 3 bundle trong đợt (volkey A trên arm A time; W1' trên arm B frame-2; postfix preview trên arm C off) — P4 ghi nhận, không phán thay.

## §5. Batch + kiểm chứng

- tsc-fromroot rc=0 (log 0 B — chạy đúng `npx tsc --project apps/web/tsconfig.json` từ root, bài học §4-257), tsc-appsweb rc=0 (log 0 B), parity-test **40/40 PASS** rc=0, wide-rederive rc=0 (KẾT HỢP 20/20 | band 20/20 | WIDE 20/20).
- **KHÔNG build vite:** P1 rebuild bundle theo từng run (run A/B/C + rebuild cuối frame); build của P4 có thể đổi dist dưới tay P1 (lý do như 254/255/256/257).
- Bundle từng lần đo (P1 staging build + P4 xác minh độc lập trên đĩa):
  - Run A (MODE=time): dist `index-DADCQ5Ks.js` 1.812.256 B, md5 `6d3aec53dc0e029341b848e8377afc7c` (byte-identical với build run A 256/257).
  - Run B (MODE=frame): staging `/tmp/dist258-runB/assets/index-CRvYlVlt.js` 1.811.983 B, md5 `5f134995b367bd5c2fdd30239df4fc2e` (byte-identical với bundle cuối 256/257).
  - Run C (MODE=off): dist `index-CmzBH1Ly.js` 1.811.803 B, md5 `2aea9a2898ed21af36567662aede8cba` (bundle MỚI đợt này).
  - **Bundle CUỐI đợt = `index-CRvYlVlt.js` 1.811.983 B, md5 `5f134995b367bd5c2fdd30239df4fc2e`** (P1 flip MODE về frame + rebuild 13:13:25Z — byte-identical với bundle cuối 256/257; P4 xác minh độc lập trên đĩa lúc 13:17Z: chỉ còn file CRvYlVlt trong dist/assets, md5 khớp). **CẢNH BÁO theo tiền lệ O8-257:** P3 driver 258 đo HOÀN TOÀN trên bundle TIME `DADCQ5Ks` (P3-258 §1), KHÔNG PHẢI bundle frame-2 cuối sẽ giao — các verdict (A)/drift/J/N11b đợt này đo trên bundle time; parent quyết xem chúng có được mang sang bundle frame-2 cuối hay không. N2a của P4 không phụ thuộc bundle (sim + ffmpeg), MAE A/B/C đo đúng từng bundle arm của nó.
- Script repo mới đợt này (đều qua kiểm tra): `scripts/parity258-run.mjs`, `scripts/parity258-run-test.mjs`, `scripts/playfalse258-run.mjs`, `scripts/playfalse-trigger258.test.ts` (0 chuỗi "257" còn sót, `node --check` OK x3). P4 không đổi dist, không đổi code sản phẩm.
- **Nhật ký gate (mọi lần ghi đều kiểm gate trước, trong cùng exec):** kit 11:40:04Z CLEAN; N2a run1 precheck 11:40:07Z CLEAN + report-copy 11:42:19Z CLEAN; run2-attempt2 precheck 11:44:08Z + report-copy 11:45:09Z CLEAN; run3 precheck 11:45:12Z + report-copy 11:45:52Z CLEAN; n2a-extract 11:46:12Z CLEAN; failstop 11:46:21Z CLEAN; playfalse-mock 11:46:21Z CLEAN; **playfalse-A/B 11:46:36Z BLOCKED (DECODE-MEASURING) — DỪNG, không ghi, không chạy**; playfalse-A/B retry 12:23:17Z CLEAN; tsc 12:23:44Z/12:24:35Z CLEAN; **parity-test + wide-rederive 12:25:50Z BLOCKED (W1-ACTIVE ×3) — DỪNG, không ghi**; parity-test 12:31:02Z + wide 12:31:15Z CLEAN (sau khi W1 xuống ~12:30:58Z); recon copy runA/B 13:05:34Z CLEAN; recon compare A 13:05:37Z + B 13:06:07Z CLEAN; recon copy runC 13:17:11Z + compare C 13:17:19Z CLEAN; means 13:18:27Z CLEAN; clamp-save 13:18:27Z CLEAN; LIMITS 13:18:52Z CLEAN.
- **⚠️ GHI ĐÈ BIÊN CỬA S1 — KHAI BÁO TRUNG THỰC (1 file):** `playfalse258-out.txt` (mock (A), rc=0): gate CLEAN 11:46:21Z lúc bắt đầu; cờ DECODE-MEASURING lên lúc 11:46:30,47Z (giữa lúc mock chạy); file mtime 11:46:36,11Z (6 s sau khi cờ lên — nội dung flush cuối lúc mock kết thúc). P3 decode scan §13.2 liệt kê đúng file này là file P4 duy nhất trong S1. P4 KHÔNG khởi xướng lần ghi nào sau khi cờ lên (lần ghi tiếp theo, playfalse-A/B, đã bị chặn đúng 11:46:36Z); lần ghi này bắt đầu khi gate CLEAN theo đúng thủ tục. Không có file repo-1 nào của P4 trong bất kỳ cửa nào. Parent/T4 phán.
- **Sự cố thủ tục của P4 đợt này (đã sửa ngay):** (1) Lần spawn N2a run2 bị service restart giữa chừng (do reboot #43) — report JSON mất theo /tmp wipe; đã chạy lại attempt 2 thủ công trên #224 (xem §1). (2) Lúc copy kit 257→258, `sed` đã đổi tên cả các output cũ của 257 (log/stdout/out.txt) thành tên 258 — P4 đã XÓA hết các file đó lúc 11:43Z trước khi chạy (bài học §5-256: xóa output cũ TRƯỚC khi chạy; lần này suýt vi phạm vì copy kit mang theo output cũ). Không file 257 nào còn sót trong kit 258 sau khi dọn.

## §6. Kit + gate log + disk quota + reboot #43

- Kit: copy scratch 257→258, sed 257→258 (đổi cả tên file), kiểm: `parity209-report.json` giữ nguyên (harness 209), `node --check` 3 script repo mới OK, `reverseAudio.ts`/`reverseAudioWiring.ts` md5 khớp 257. Xóa output cũ của 257 TRƯỚC khi chạy (xem §5 (2)). Các output phân tích P3 của 257 — analyze/drift/clamp/n11b/phase/r2p/recount/replay — KHÔNG chạy lại đợt này vì ngoài brief, giữ nguyên làm bản copy, không dùng.
- **Disk quota:** `/home/hatch` 51G trống lúc mở đợt (trần ~76G theo 257 — ĐÃ DỌN, không còn sát trần). P4 KHÔNG copy `chrome-userdata` khi copy headed-parity của P1 đợt này (chỉ `.rgb` + probe JSON, 24 file/arm); P1 tự xóa `chrome-userdata` sau mỗi run (run258.sh). Không có sự cố EDQUOT nào phía P4 đợt này.
- **REBOOT #43 (#223→#224, 11:42:49Z — T7-258 xác minh độc lập, P4 xác minh lại trong lượt này):** boot #223 CHẾT 11:42:49Z (btime 1796728219 → 1796730169; #223 sống 2.150 s — ngắn nhất kể từ #221); boot mới #224, boot_id `246141d5-b95c-43b6-84c9-afc1d1fd7c54`. Bằng chứng reboot THẬT: `uptime -s` = 11:42:49Z + boot_id đổi + /tmp wipe lần 4 (stage report run2-attempt1 mất) + service restart giết exec đang chạy của P4.
- **Ảnh hưởng tới P4:** N2a run1 đã xong dưới dạng file trên đĩa TRƯỚC reboot (report md5 kiểm lại sau reboot: `f0db7926…` KHỚP) — KHÔNG cần chạy lại; run2-attempt1 đang chạy dở lúc reboot → chạy lại attempt 2 trên #224 (xem §1); run2-attempt2 + run3 chạy HOÀN TOÀN trên #224. Các check sau reboot (fail-stop, playfalse, tsc, parity-test, wide, recon A/B/C, means, clamp) chạy HOÀN TOÀN trên #224. Kit P4 kiểm lại sau reboot: `reverseAudio.ts`/`reverseAudioWiring.ts` md5 khớp 257 (13:18Z).
- **Ảnh hưởng tới P1:** run A att1 bị DECODE chặn (11:47:05Z); att2 chết lỗi socket TMPDIR; att3 ghi dist trong W1 (12:26:27Z); att4 chạy sạch — 3/3 run A/B/C xong. **Ảnh hưởng tới P2:** reboot giết lệnh sleep chờ slot (A) — không mất số đo (P2 §9). **Ảnh hưởng tới P3:** smoke chạy trên 2 bundle (CRvYlVlt → DADCQ5Ks, lật giữa S1 do P1 rebuild 11:47:04Z); driver 5/5 att1 OK trên #224.
- **Nợ cho 259:** (1) đối chiếu 17/17 mục đợt 258 (P3-258 §1/§10 — với đính chính tổng records 39.852 → 39.352); (2) H1 vẫn mở — cần thêm bằng chứng tách nhiễu liên-attempt khỏi hiệu ứng arm (P1 §6); (3) skip→MAE: 258 không ủng hộ nhân quả (B skip nhiều hơn A nhưng stab15/stab9v tốt hơn) — cần run lặp lại cùng arm; (4) O8 trên bundle cuối frame-2 chưa chạy đợt này — T8/parent quyết chuỗi O8 (giữ 7 hay tính pass trên bundle time, tiền lệ 257); (5) tsc-fromroot = `npx tsc --project apps/web/tsconfig.json` (bài học §4-257); (6) KHÔNG copy `chrome-userdata` (bài học EDQUOT 256/257/258); (7) xóa output cũ của kit TRƯỚC khi chạy — kể cả khi copy kit mang theo output cũ đã đổi tên (bài học mới §5 (2)).

---
*P4-258 — nộp 13:19Z 08/12/2026 (trước hạn nộp sớm ~13:35:51Z; hạn cứng 14:35:51Z). KHÔNG PUSH, KHÔNG release/tag, KHÔNG code giả/mock/placeholder.*
