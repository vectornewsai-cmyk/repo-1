# PHASE9_ROUND247_T4_LIMITS.md — T4-247 (đo yên #112 + sổ đề xuất + sửa F-246-T4-20)

- Đợt: 247 (đợt thứ 55 thực chạy theo hướng mới — Editing Core, theo P1/P3-247)
- Luồng: T4 (đo yên #112 + sổ đề xuất)
- Boot lúc mở đợt: #205; boot lúc đo xong: #206 (reboot giữa đợt, xem F-247-T4-6). #205: btime 1796600721 = 23:45:21Z 06/12, boot_id `27c587da-14c8-4d8a-8c44-e6455b2fd292` (xác minh trực tiếp từ /proc lúc mở đợt; khớp brief + (g)-246). #206: btime 1796614270 = 03:31:10Z 07/12, boot_id `1f81f691-e3f3-48cb-97a1-e729009265dd` (xác minh trực tiếp từ /proc 03:33:33Z sau khi khởi động lại; P3-247 §13.2 đồng thuận reboot #205→#206 03:31:10Z, lần 25).
- Hạn cứng: 05:35:51Z 07/12/2026 (epoch 1796628951); hạn cờ ~04:35Z; poller cắt 04:30:00Z 07/12 (đúng lệ 240/242/245/246: cắt trước hạn cứng 1h05m) — poller thoát 04:08:45Z sau khi có LUOT HOP LE ở attempt2 (exit 0, xem F-247-T4-1); T4 nộp cờ ~04:25Z (trước hạn cờ).
- **CỬA YÊN ĐỢT 247: MỞ 2 LẦN (attempt1/2) — 1 LƯỢT HỢP LỆ (attempt2).** Xem §7.3.
- Mốc đợt 246 (parent ĐÓNG, aggregate 115.686 B / `6da42b56`, 313 dòng, 17 bullet (a)–(q) — §14.2 TRỐNG khi T10 đóng và khi parent đọc, ĐỢT SẠCH #29; tổng điền sẵn GIỮ 39; (q) parent-246 = 27): yên #111 0/3 KHÔNG ĐẠT (0 lượt hợp lệ); **P3' 69; median n 64, mean 48,125; gap 5; chuỗi 0-valid 2; labellag/lag5 chuỗi 2; sổ đề xuất 197/200 distinct, occ 296/315**; DECODE chuỗi 69 → 75; W1 chuỗi 0-vi-phạm 1 → 0 (ĐỨT, F-246-T9-2). Các số nền T4-247 dùng dưới đây đều theo §14.2-246 bản parent thật (đã kiểm lại trên đĩa: agg-246 115.686 B / `6da42b56`, mtime 20:38:03Z 06/12 — khớp brief; GAP §174 append 02:43:15Z theo đúng §14.2-246 — xem F-247-T4-15).

## §1. Verdict — Yên #112: 1/2 lượt hợp lệ — ĐẠT

- **F-247-T4-1: Yên #112 1/2 — ĐẠT.** Poller chạy 98 poll thật (2 instance), cửa mở 2 lần, cả 2 attempt đều exit 0 (probe 20/20): attempt1 **lớp B VI PHẠM (B5 — RAM min 390 MB, 1 mẫu <500 MB)** nên KHÔNG hợp lệ; attempt2 **lớp B ĐẠT 5/5 + tickCost median 45,0 ms ≤ 60 → LUOT HOP LE** (04:08:45Z, poller thoát exit 0). **P3' 69 → 70; median n 64 → 65, mean 48,125 → 48,0769; gap GIỮ 5; chuỗi 0-valid 2 → 0** (RESET — lần đầu có lượt hợp lệ kể từ đợt 244; tiền lệ đợt 245: chuỗi 0-valid 0 → 1 khi 0 lượt hợp lệ, đợt này có 1 lượt hợp lệ nên về 0). **Chuỗi khớp (q) đề xuất: T10-247 = 28, parent-247 = 29** (parent-246 = 27 → T10-247 = 28 theo (q)-246).
- Sổ đề xuất: **197/200 → 199/202 distinct, occ 296/315 → 302/321 (ĐỀ XUẤT)** — 2 seq mới DAT (311, 387) từ lượt hợp lệ attempt2; xem §3.
- Labellag (b) + lag5: **lượt hợp lệ attempt2 có labellag (b) ≥5f = 0 và lag5 = 0 occurrence / 0 event → cả hai chuỗi 2 → 3** (xem §4; tiền lệ (j)-243: đợt 0 lượt hợp lệ → chuỗi không tiến, không đứt; đợt này CÓ lượt hợp lệ với 0 occurrence nên chuỗi tiến +1).
- **F-247-T4-13: DECODE — 2 cửa marker (S1/D1); quét độc lập ghi nhận 1 file ngoài round247-p3 trong S1 (P2 `pan247q1-results-crosscheck.json` 02:49:14Z — KHỚP P3 §13.1) + 8 bằng chứng birth-time mới (8 file T8 `planb-b2-*.log` SINH 02:49:21–22Z trong S1, mtime 03:39:31–32Z — P3 chỉ quét mtime nên không thấy) + D1 0 file ngoài; khe G1: 1 file (của chính P3, chủ cửa); repo-1: 0 file trong cửa.** T4 CHỈ GHI NHẬN, KHÔNG gán số vi phạm — T10/parent phán. T4 tự thân **0 lần ghi file trong cửa** (xem §7.4). Chuỗi DECODE vào đợt = 75 (parent (h)-246); parent quyết chuỗi sau đợt 247.
- **F-247-T4-9: W1 — 2 cửa** (attempt1/2, 04:00:51–04:08:20Z); quét độc lập ghi nhận **T8 ghi trong W1a** (`round247-t8/extract-247t8.py` mtime 04:01:37.823Z); W1b sạch. T4 CHỈ GHI NHẬN, KHÔNG gán số vi phạm — T10/parent phán. Chuỗi W1 0-vi-phạm vào đợt = 0 (parent (i)-246: đứt sau F-246-T9-2); parent quyết chuỗi sau đợt 247.
- **F-247-T4-20: Monitor fix F-246-T4-20 ĐÃ SỬA + KIỂM CHỨNG CÓ HIỆU LỰC (nhiệm vụ bắt buộc đợt này — ĐÃ XONG).** (a) Kiểm chứng trước khi chạy thật: test A/B ở /tmp/monitor247-test 02:44–02:46Z (test A: log có verdict LUOT HOP LE → monitor break ngay, KHÔNG restart stub; test B: log không verdict → monitor restart stub 2 lần, POLL_RESUME=5, i3; 7 dạng verdict đều được pattern bắt, poll thường không bắt nhầm). (b) Kiểm chứng trong sản xuất: poller thoát có verdict LUOT HOP LE 04:08:45Z, monitor KHÔNG khởi động lại instance giả — poll-t4.log chỉ có 2 dòng start (02:46:32Z instance 1 + 03:33:33Z instance 2 sau reboot), 0 dòng log rác sau verdict, cả poller + monitor đều đã thoát lúc T4 kiểm 04:16:27Z. **0 instance giả sau verdict — lỗi F-246-T4-20 KHÔNG tái diễn.**

## §2. Vì sao cửa chỉ mở 2 lần — 98 poll, 13 poll gần-mở

Gate cần ĐỒNG THỜI gate0 + gate A (load1<2, load5<2, RAM≥1024, lock, blockers=0, cây YES) + không DECODE + qua 03:10Z. 13/98 poll thỏa load1<2 + load5<2 + RAM≥1024 đồng thời:

| Poll | Giờ | load1/load5 | RAM | lock | blockers | gate0 | cây | DECODE | Kết quả |
|---|---|---|---|---|---|---|---|---|---|
| #21–#22 | 03:01:42–03:02:27Z | 0,50–0,31 / 1,97–1,71 | 1.607–1.470 MB | khong | 0 | khong-dat (check-only chưa chạy lần nào) | MD5-KHAC ff16bbce | 1 (cửa D1) | Thiếu gate0 + DECODE + cây |
| #31–#32 | 03:09:15–03:10:01Z | 0,62–1,05 / 1,82–1,77 | 1.864–1.722 MB | khong | 0 | khong-dat | MD5-KHAC | 1 (D1) | Thiếu gate0 + DECODE + cây |
| #37–#39 | 03:13:48–03:15:19Z | 1,08–0,60 / 1,68–1,38 | 2.427–2.121 MB | khong | 0 | khong-dat | MD5-KHAC | 1 (D1) | Thiếu gate0 + DECODE + cây |
| #49–#50 | 03:22:52–03:23:37Z | 1,15–0,82 / 1,88–1,68 | 1.207–1.116 MB | khong | 0 | khong-dat | MD5-KHAC | 1 (D1) | Thiếu gate0 + DECODE + cây |
| #93–#94 | 03:57:50–03:58:35Z | 0,94–1,05 / 1,95–1,84 | 1.096–1.053 MB | co (T8-247) | 2 | T4-check-only (pb_age 0–1) | YES ff16bbce | 0 | Thiếu lock + blockers |
| #97 | 04:00:51Z | 1,12/1,59 | 1.459 MB | khong | 0 | T4-check-only (pb_age 0) | YES | 0 | **MỞ → attempt1** |
| #98 | 04:04:53Z | 0,69/1,24 | 2.240 MB | khong | 0 | T4-check-only (pb_age 1) | YES | 0 | **MỞ → attempt2** |

- 9/13 poll gần-mở rơi vào cửa D1 VÀ thiếu gate0 (check-only bị chặn trong DECODE + cây chưa cập nhật lúc đó — tree-md5.txt vẫn 7b2fc204 đến 03:34:57Z); 2/13 poll bị chặn bởi lock `co` của T8-247 (vite port 5490, pid 16010) + blockers=2; 2 poll mở cửa thành attempt.
- Cây: ĐẠT từ poll #63 (sau khi T4 cập nhật tree-md5.txt lên ff16bbce lúc 03:34:57Z — xem F-247-T4-16); MD5-KHAC ở poll #1–#62 (62 poll, cây ff16bbce-khi-kyd-7b2fc204).
- Gate0: T4-check-only 18/98, khong-dat 80/98 (cờ T5 0/98 — xem F-247-T4-7).
- Check-only: chạy 11 lần, **PASS 5/11** (#57 trên #205; #85, #89, #93, #97 trên #206 — sau khi replay xong; FAIL 6 lần #61–#81 trên #206 vì thiếu libs, xem F-247-T4-7). BỎ QUA: trước 03:10Z (khe tách-pha, poll #1–#30) + trong cửa DECODE (poll #4–#56, trừ #57) — không phải lỗi ngày (xem F-247-T4-19).

## §3. Sổ đề xuất — 197/200 → 199/202 distinct, occ 296/315 → 302/321 (ĐỀ XUẤT)

- **F-247-T4-2: Sổ đề xuất ĐỀ XUẤT THĂNG CẤP 197/200 → 199/202 distinct, occ 296/315 → 302/321.** Lượt hợp lệ attempt2 (stall 6/6 DAT) cho seq mới DAT **[311, 387]** (chưa có trong sổ) + 4 seq đã thấy DAT [162, 239, 290, 339]; occurrence lượt này 6/6 (từ c2coverage). Script `distinct-seq-247.py` chạy 04:16Z với ledger gốc `distinct-seq-ledger-244-proposed.json` (197/200 distinct, occ 296/315 — ĐÃ THĂNG CẤP theo (l)-244, copy byte-identical `fd36fb50`) → ghi sổ MỚI đề xuất `distinct-seq-ledger-247-proposed.json` (199/202 distinct, occ 302/321, as_of_round 247, per_round[247] = attempt2-1f81f691, c2 [162, 239, 290, 311, 339, 387], new_c2 [311, 387]); ledger gốc KHÔNG đổi. T4 kiểm tra rồi mới thăng cấp sổ cho đợt sau (quy ước helper) — đợt này CÓ dữ liệu hợp lệ để đề xuất, parent/T10 quyết có thăng cấp hay không.
- Ghi nhận (không thăng cấp): stall analyzer trên attempt1 KHÔNG hợp lệ cho thấy seq 168/249 (P3' DAT 2/2) — các seq này chỉ được ghi nhận, KHÔNG đưa vào sổ vì attempt không hợp lệ (tiền lệ 245/246: 0 lượt hợp lệ → không có seq mới; đợt này chỉ attempt2 hợp lệ mới được tính).
- Đề xuất T10/parent khi đóng đợt 247: sổ **199/202 distinct, occ 302/321** (thăng cấp từ 197/200, 296/315 theo (l)-244).

## §4. Median chain / labellag / lag5

- **F-247-T4-3: Median chain — n 64 → 65, mean 48,125 → 48,0769; min 39,0; max 60,0; over_60 0. P3' 69 → 70; gap GIỮ 5.** Lượt hợp lệ attempt2 (median 45,0) thêm vào chuỗi. Script `build-median-chain-247.py` chạy 04:16Z: quét 214 attempt, hợp lệ 54 (theo luật chặt exit 0 + lopb DAT + median ≤60 — khác verified_core 65 vì 5 lượt lịch sử chỉ xác minh được từ file gốc, xem dưới); summary mean 48,1019 (tập 54 lượt hợp lệ theo tiêu chí quét).
- Ledger xcheck: khop 10/47, lech 2 (giống hệt 234/235/236/237/240/241/242/243/244/245/246); null/thieu 35; problems chỉ là các round 128–129 thiếu attempt-done (đã biết) + round 190/223/238/239 không có thư mục (238/239 MẤT LƯỢT) + round 128/129 tên tickcost dryrun (đã biết). Problems tổng 34. Đợt 247 có 1 lượt hợp lệ (attempt2 — đã ra khỏi danh sách "0 lượt hợp lệ (139–247)"; danh sách này nay kết ở 246).
- verified_core: n=65, mean 48,0769; claimed P3' 70; gap 5 KHÔNG ĐỔI. File: `median-chain-247.json` (66.494 B, ghi 04:16Z).
- **F-247-T4-3b: Labellag (b) + lag5 — lượt hợp lệ attempt2: labellag (b) ≥5f = 0, lag5 = 0 occurrence / 0 event → cả hai chuỗi 2 → 3.** Analyzer chạy đủ trên cả 2 attempt: attempt2 (hợp lệ — TÍNH vào chuỗi): labellag (a)/(b) n=114 (≥5f 0, ≥10f 0, max 3f) + n=634 (≥5f 0, ≥10f 0, max 3f); (c2) n=6, ≥5f 0; lag5: (b) lag≥+5f 0 occurrence, event 0. Attempt1 (không hợp lệ — chỉ ghi nhận, KHÔNG tính vào chuỗi, tiền lệ (j)-243): labellag (b) ≥5f 0/0 (n=164 max 3f + n=578 max 4f); lag5 0 occurrence / 0 event. Stall P3': attempt2 DAT 6/6 seq; attempt1 DAT 2/2 seq (ghi nhận).
- **F-247-T4-5: P1/P3-A1/P7 — attempt2 (hợp lệ): P1 DUNG (6/6, p=3,03e-06), P3-A1 DUNG (6/6, p=4,76e-05), P7 DUNG (làm yếu desync; 0/457 entry tre ≥+1f).** Attempt1 (ghi nhận): P1 YEU (2/2, p=0,011 — dưới ngưỡng n≥3), P3-A1 2/2 (p=0,067). F6' ĐÃ ĐÓNG: skiplatest pixel-verified 100,0% cả 2 attempt (attempt1 371/371, attempt2 374/374 |gap|≤3).

## §5. B2 / spike — attempt1 B5 VI PHẠM (RAM), attempt2 sạch toàn diện

- **F-247-T4-4: Spike report — 2 attempt, sampler đủ cả 2.** `spike-report-247.py` chạy 04:16Z (ngưỡng load1 ≥ 3,0):
  - attempt1: n=101 mẫu; **0 spike ≥ 3,0; load1 max=2,45** — sạch về B2 (xem classb dưới: B5 mới là lý do fail). Cửa đo (probe-start .. JSON 20/20): 04:00:54–04:02:21Z; cửa lặng: 04:02:21–04:04:18Z.
  - attempt2: n=100 mẫu; **0 spike ≥ 3,0; load1 max=1,26** — sạch.
- LOP B chi tiết:
  - attempt1: B1 DAT (load5 cuối ≤2,5); B2 DAT (load1 max 2,45); B3 DAT (không reboot trong lúc đo); B4 DAT (pgrep -x=0, ps exact-comm=0, dpkg delta=0); **B5 VI PHẠM (RAM min 390 MB, 1 mẫu <500 MB lúc 04:02:21Z — đúng thời điểm JSON 20/20, cuối cửa đo; 84/101 mẫu <1024 MB — cell chịu áp lực RAM trong lúc đo, likely do các luồng khác đang chạy nặng)**; **LOP-B-TONG: VI PHẠM**.
  - attempt2: B1–B5 DAT (sampler n=100, load1 max 1,26, RAM min 1.501 MB, 0 mẫu <500 MB, 0 mẫu <1024 MB; load5 cuối 1,07; dpkg delta 0); **LOP-B-TONG: DAT 5/5**.
- TickCost (cong F-146-T4-1, median tổng ≤60 ms mới hợp lệ): attempt1 n=606 median **44,0** (p90 73,0, max 102; hậu-flip 43,0); attempt2 n=631 median **45,0** (p90 69,0, max 114, min 28; hậu-flip 45,0). Cả 2 đều ≤60 — tickCost KHÔNG phải lý do fail đợt này (khác 246: cả 3 attempt đều >60).
- Perpass attempt2 (Pearson, mô tả — không kết luận nhân quả): pass 1–9 median 40,0–54,0 ms; load1 theo pass 0,53–1,13; RAM theo pass 1.655–2.183 MB.
- C2coverage: attempt1 2/2 (100%); attempt2 6/6 (100%).
- Skiplatest: **F6' ĐÃ ĐÓNG — pixel-verified 100,0% cả 2 attempt** (bar ≥90%).
- Wallbands attempt2 (wallMs): toàn lượt median 45,0; 0–20k median 41,0; 20–32k median 48,0; 32–45k median 42,0.

## §6. Boot / POSTBOOT / replay / scripts

- **F-247-T4-6: Reboot #205→#206 lúc 03:31:10Z GIỮA ĐỢT (lần thứ 25 liên tiếp).** #205 sống 13.549 s (1796614270 − 1796600721 — khớp P3-247 §13.2 và T56-247; lần 25 = tiếp sau lần 24 #204→#205 đợt 246). Reboot giết poller instance 1 sau poll #60 (03:31:14Z) + monitor-247 + lệnh chờ của T4; T4 phát hiện 03:32:38Z (poll log dừng ở #60, không còn process poll-wait/monitor; boot đã đổi sang #206) và khởi động lại poller 03:33:33Z với POLL_RESUME=60 (instance 2, pid 4110, POLL_INST=i2) + monitor (pid 4469, setsid) — 60 poll đầu BẢO TOÀN (append vào cùng poll-t4.log; stats tách instance theo dòng start). **Caveat 4 s (ghi rõ, chưa giải thích được — cùng mẫu F-246-T4-6):** poll #60 ghi 03:31:14Z trên boot cũ 27c587da trong khi btime boot mới là 03:31:10Z — 4 s sau thời điểm kernel mới khởi động; có thể do lệch đồng hồ lúc boot VM (clock skew) — T4 ghi cả hai mốc để parent/T01 đối chiếu, KHÔNG tự kết luận. (Đợt 246: caveat 5 s, poll #3 23:45:26Z vs btime 23:45:21Z.)
- **F-247-T4-7: Gate0 — cờ T5 KHÔNG BAO GIỜ áp dụng đợt này; check-only của chính T4 là nguồn gate0 duy nhất — và PASS 5/11.** `round247-t56/POSTBOOT_PASS` KHÔNG tồn tại lúc nào trong đợt (T56-247 chưa nộp LIMITS lúc T4 đóng cờ; T56 chạy MONITOR + replay-watch, không viết cờ); `round246-t56/POSTBOOT_PASS` KHÔNG TỒN TẠI (T56-246 không viết cờ). → `t5flag=chua-co` 98/98 poll. Check-only của T4: trên #205 PASS 1/1 (poll #57, 03:28:56Z — lần chạy đầu tiên sau khi cửa D1 đóng; trước đó bị chặn bởi khe tách-pha + cửa D1); trên #206 FAIL 6 lần (#61, #65, #69, #73, #77, #81 — thiếu libs: libevent-2.1.so.7, libEGL.so.1, libavif.so.16, libdw.so.1, libevdev.so.2 + GST thiếu isomp4/libav — replay đang chạy, apt=1) rồi **PASS 4 lần** (#85, #89, #93, #97 — sau khi replay xong ~03:49Z). Tổng gate0=T4-check-only: 18/98 poll đạt (4 trên #205 + 14 trên #206); khong-dat 80/98. **T4 KHÔNG tự chạy --repair** (không cần — chờ replay xong là đủ điều kiện; việc khôi phục libs thuộc T56/host replay — tiền lệ F-197-T4-2).
- **F-247-T4-17: POSTBOOT #205/#206 — T56-247 CHƯA NỘP nên T4 chỉ cung cấp bằng chứng gate0 độc lập, parent quyết sau khi T56 nộp.** #205: check-only T4 PASS 1/1 (poll #57, 03:28:56Z, 816 B byte-identical với mẫu PASS) + replay đã hoàn thành từ đợt 246 (dpkg 1519 đóng băng suốt đợt trên #205) — corroboration cho **POSTBOOT #205 = PASS (FINAL — parent (g)-246 đã CHẤP NHẬN)**. #206: check-only T4 FAIL 6 lần rồi PASS 4 lần sau khi replay xong (~03:49Z, dpkg 2→1519, md5 `69231c03` theo replay-watch của T56); T4 KHÔNG tự phán POSTBOOT #206. POSTBOOT #203 = UNDETERMINED / #204 = FAIL (FINAL — parent (g)-246). Parent quyết #206 sau khi T56-247 nộp.
- **F-247-T4-18: Replay #206 CHẠY và HOÀN THÀNH (khác #205 đã xong từ đợt 246).** Trên #205: replay đã xong từ đợt 246 (dpkg 1519 đóng băng cả đợt; apt=0 mọi poll). Trên #206: replay chạy từ boot+2m23s (apt=1 từ poll #61, 03:33:33Z); dpkg.log 2 → 292 (poll #77, 03:45:23Z) → 462 → 621 → 1.238 → 1.438 (poll #81) → **1.519 (poll #82, ~03:49Z, boot+~18m)**, md5 `69231c03`, đóng băng sau đó (T56 replay-watch-247.log polls liên tục tới 04:19:50Z, 0 proc apt/dpkg; gst_sys 269, cache 175, lists 37). T4 quan sát dpkg_lines qua poll: instance 1 (#205): 1519 → 1519; instance 2 (#206): 2 → 1519.
- **F-247-T4-8: Poller 2 instance thật (98 poll) + 2 attempt + 0 test; + 0 instance giả sau verdict (xem F-247-T4-20).** Instance 2 (pid 367438, i1): 60 poll #1–#60, 02:46:32–03:31:14Z, boot 27c587da, chết theo reboot. Instance 3 (pid 4110, i2, khởi động lại 03:33:33Z): 38 poll #61–#98, 03:33:33–04:04:53Z, boot 1f81f691, thoát 04:08:45Z sau LUOT HOP LE (exit 0). KHÔNG CHẠY POLL_TEST — bỏ qua có ý để tránh tải WebKit trong khe tách pha P2 (thử nghiệm (A), parent (n)-235; như đợt 237/240/241/242/243/244/245/246). Instance 1 = poll-test (KHÔNG CHẠY — nhãn dành sẵn, như đợt 242/243/244/245/246).
- **F-247-T4-10: Không lỗi setup ngày (đã sửa F-245-T4-14 — không tái diễn).** `check-files-247.sh` PASS trước setup (02:44Z — mọi md5 khớp: probe 4291e539, b.json 078938cf, vite config e3e874e1, 10 analyzer; preview.tsx 7b2fc204 == tree-md5.txt lúc setup — cây KHÔNG đổi lúc setup) + PASS trước cả 2 attempt (check-files chỉ gọi trước attempt — cả 2 attempt đều PASS, xem poll-t4.log). DEADLINE_S/PHASE_SPLIT_END_S/END_S đã kiểm bằng `date -d` NGAY SAU KHI sed (02:44Z): DEADLINE 2026-12-07T04:30:00Z, PHASE_SPLIT_END 2026-12-07T03:10:00Z, monitor END 2026-12-07T04:35:00Z — đúng ngày UTC 07/12 (không nhầm +07/UTC như đợt 245). Poller cắt đúng 04:30:00Z (nhưng đã thoát sớm 04:08:45Z vì có lượt hợp lệ); check-only chạy đúng chu kỳ sau 03:10Z.
- **F-247-T4-11: 5 script T4-227 md5 nguyên + sed hàng loạt KHÔNG làm hỏng gì đợt này.** (probe 4291e539, b.json 078938cf, vite config e3e874e1, analyze-t4-perpass.py 1245071c, ledger `distinct-seq-ledger-244-proposed.json` fd36fb50 — tất cả copy byte-identical từ round246-t4, kiểm lại md5 sau khi sed; KHÔNG có md5 nào chứa chuỗi "246" nên sed 246→247 an toàn — khác đợt 246, sed 245→246 đã làm hỏng md5 perpass + ledger JSON và phải khôi phục.) Bài học đợt 246 vẫn giữ: **sed hàng loạt KHÔNG được chạy trên file dữ liệu (JSON ledger) và literal md5 — chỉ sed trên file script, rồi kiểm lại md5 từng file.**
- REDO: T4 không kiểm thêm trong đợt này (F-226-T8-9 ĐÃ ĐÓNG WONTFIX-by-design bởi parent (k)-233).
- **F-247-T4-16: tree-md5.txt ĐÃ CẬP NHẬT 7b2fc204 → ff16bbce giữa đợt (03:34:57Z, sau khi ổn định 60+ poll — xem §7.4); cây ĐẠT từ poll #63.** Chi tiết đổi cây: 7b2fc204 (setup, khớp preview.tsx lúc 02:43Z) → **ff16bbce (poll #1 02:46:32Z — P1-247 sửa preview.tsx giữa lúc T4 setup và poll đầu)**. T4 cập nhật tree-md5.txt lên ff16bbce lúc 03:34:57Z (gate CLEAR trước khi ghi; cây ổn định ff16bbce từ poll #1 đến #62, 62 poll — vượt quy tắc 10 poll ổn định của đợt 245). Cây ĐẠT 36/98 poll (poll #63–#98, sau khi cập nhật); MD5-KHAC 62 poll (#1–#62, ff16bbce-khi-kyd-7b2fc204). **tree-md5.txt nằm NGOÀI repo-1** (`hidden_files/round247-t4/tree-md5.txt`, đường dẫn tuyệt đối) → LOẠI khỏi paths/new theo lệ r228 (entry loại trừ thứ 6), chỉ đếm trong entries — xem §8. (Khác đợt 246: ở đó cây đổi 1 lần giữa đợt do P1 sửa preview.tsx trong lúc làm sản phẩm — T4 cập nhật 1 lần, sau khi ổn định.)

## §7. Poll / W1 / DECODE

### §7.1 Poller

- Instance 2 (60 poll, #205): 02:46:32–03:31:14Z, boot 27c587da; RAM 385–4.346 MB (≥1024: 51/60; 500–1023: 8/60; <500: 1/60); load1<2 27/60, load5<2 11/60, blockers>0: 6, apt>0: 0; gate0 T4-check-only 4, khong-dat 56; lock co 3, khong 57; dpkg 1519 → 1519; chuỗi RAM<500 dài nhất: 1 poll.
- Instance 3 (38 poll, #206): 03:33:33–04:04:53Z, boot 1f81f691; RAM 836–4.165 MB (≥1024: 36/38; 500–1023: 2/38; <500: 0/38); load1<2 16/38, load5<2 7/38, blockers>0: 31, apt>0: 21; gate0 T4-check-only 14, khong-dat 24; lock co 23, khong 6, stale-boot 9; dpkg 2 → 1519; chuỗi RAM<500 dài nhất: 0 poll.
- Tổng poll thật: 98. RAM toàn phiên: min 385, max 4.346 MB, ≥1024: 87/98, <500: 1/98.
- Không có instance test (F-247-T4-8). Không có instance giả sau verdict (F-247-T4-20).
- Poll "gần-mở" (load1<2 + load5<2 + RAM≥1024): 13/98 — #21, #22, #31, #32, #37–#39, #49, #50 (9 poll, tất cả trong cửa D1 và thiếu gate0) + #93–#94 (2 poll, blockers=2 + lock co) + #97/#98 (2 poll MỞ CỬA) — xem §2.
- Cửa DECODE quan sát trong phiên poll (poll flag): **#1 02:48:50–02:51:53Z (~183 s) + #2 02:52:38–03:28:56Z (~2.178 s)** — xem `decode-windows-247.txt`. Poller KHÔNG phân biệt được khe G1 (02:51:50–02:51:56Z, 6 s — ngắn hơn chu kỳ poll 45 s) nên gộp S1+D1 thành 1 cửa trong log poll; P3 §13.1 tách thành 2 cửa marker (xem §7.2).
- Sau khi poller thoát (04:08:45Z): T4 không quan sát thêm cửa DECODE nào (không còn phiên poll); marker DECODE-MEASURING vẫn vắng lúc kiểm cuối 04:20:55Z.

### §7.2 Quét DECODE — 1 file ngoài round247-p3 trong S1 (KHỚP P3) + 8 bằng chứng birth-time mới + 0 lần ghi của chính T4 trong cửa

- **F-247-T4-13 (tiếp): Quét độc lập của T4** (`scan-windows-247.py`, biên theo marker P3 §13.1; quét 376.163 file, chạy 04:17–04:19Z — KHỚP quét của P3-247 §13.1 từng file theo giờ tường ở S1/D1/G1, TRỪ bằng chứng birth-time mới — xem dưới; P3 đã nộp LIMITS lúc T4 kiểm nên đối chiếu trực tiếp theo LIMITS P3):
  - **Cửa S1 — smoke (marker 02:48:26–02:51:50Z; poll 02:48:50–02:51:53Z):**
    - **P2 `round247-p2/pan247q1-results-crosscheck.json` (mtime 02:49:14Z)** — +48 s sau khi marker lên.
    - **P3 (chủ cửa, 1 file):** `audio-probe-247-longA-300s-gop300-720p-smoke.json` — công việc đo của P3.
    - **Tổng S1: 1 file ngoài round247-p3 (P2 ×1) + 1 file chủ cửa — KHỚP P3 §13.1.**
    - **Birth-time S1 (mới — P3 chỉ quét mtime): 11 file, gồm T8 `round247-t8/planb-b2-*.log` (8 file) SINH 02:49:21–02:49:22Z trong S1** (mtime 03:39:31–03:39:32Z — sau khi cửa đóng; T8 tạo file log plan B trong lúc smoke rồi ghi tiếp sau khi cửa đóng) + 2 file smoke của chính P3 (chủ cửa: `probe-247-longA-normal-smoke.log` + smoke JSON) + 1 file P2 trên.
    - **Repo-1 mtime trong S1: 0 file.**
  - **Cửa D1 — driver run 1 (marker 02:51:56–03:28:12Z; poll 02:52:38–03:28:56Z):**
    - **P3 (chủ cửa, 16 file):** `early-rate247.log`, `driver-247-nohup.out`, `probe-247-longA-normal-long.log`, `audio-probe-...-normal-long.json`, `probe-247-longA-normal-a.log`, `audio-probe-...-normal-a.json`, `probe-247-longA-normal-b.log`, `SAMPLER247-ON`, `audio-probe-...-normal-b.json`, `conc247-b.log`, `probe-247-longA-normal-c.log`, `audio-probe-...-normal-c.json`, `conc247-c.log`, `probe-247-longA-normal-d.log`, `audio-probe-...-normal-d.json`, `conc247-d.log` — công việc đo của P3.
    - **Tổng D1: 0 file ngoài round247-p3 (mtime) — KHỚP P3 §13.1.**
    - **Birth-time D1: 16 file, tất cả của chính P3 (chủ cửa)** — 0 file ngoài.
    - **Repo-1: 0 file trong D1.**
  - **Khe G1 (02:51:50–02:51:56Z, KHÔNG trong cửa): 1 file theo quét của T4** (P3 `probe-247-longA-normal-smoke.log` — của chính P3, chủ cửa; P3 §13.1 ghi G1 có 0 file — ý P3 là 0 file NGOÀI round247-p3, khớp với quét của T4: 0 file ngoài).
  - **Tổng trong 2 cửa: 1 file ngoài round247-p3 (mtime) — KHỚP P3 §13.1 từng file; cộng 8 bằng chứng birth-time mới (8 file T8 planb-b2 sinh trong S1).**
  - File của chính T4 trong 2 cửa: KHÔNG CÓ (xem §7.4).
  - **T4 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm** — T10/parent phán (tiền lệ 241/242/243/244/245/246). Chuỗi DECODE vào đợt 247 = 75 (parent (h)-246); parent quyết chuỗi sau đợt 247 + có gán số vi phạm cho các file trên hay không.
- Thử nghiệm (A) — xem §7.1/F-247-T4-19: T4 giữ cửa đóng + bỏ qua check-only đến 03:10Z theo thiết kế (poll #1–#30, 0 vi phạm của T4 trong khe); P3 mở DECODE đầu tiên (smoke) 02:48:26Z = mở +12m35s, SAU 10 phút đầu đợt (hết 02:45:51Z) nên ĐÚNG luật 10 phút (tiền lệ (A)-243: +42m10s; (A)-244: +10m10s; (A)-245: +23m00s; (A)-246: +13m52s — đợt này +12m35s). Lưu ý: check-only đầu tiên của T4 chạy ở poll #57 (03:28:56Z) — muộn hơn mốc 03:10Z vì cửa D1 chặn đến 03:28:12Z, không phải do lỗi setup (khác đợt 245; giống đợt 246).

### §7.3 W1 — 2 cửa (attempt1/2); T8 ghi trong W1a

- **Cửa W1a — attempt1 (04:00:51–04:04:26Z):** quét độc lập (376.163 file): **1 file ngoài round247-t4: T8 `round247-t8/extract-247t8.py` (mtime 04:01:37.823Z)** — rõ ràng trong cửa (cách mép mở 46 s, cách mép đóng 2m49s — không phải vùng biên; file sinh 02:42:17Z, sửa trong cửa). Birth-time: 11 file, tất cả của chính T4 (check-only #97, ps-before/after, dpkg-lines-before, apt-history-before, marker-t4, vite-5187 log, sampler log, run-webkit log, JSON, stop-sampler). Repo-1: 0 file.
- **Cửa W1b — attempt2 (04:04:53–04:08:20Z): SẠCH.** 0 file mtime ngoài round247-t4; repo-1: 0 file; birth-time: 10 file, tất cả của chính T4 (ps-before/after, dpkg-lines-before, apt-history-before, marker-t4, vite-5187 log, sampler log, run-webkit log, JSON, stop-sampler). **Lưu ý biên giây:** file `coverage-check-attempt1-1f81f691.txt` của chính T4 (kết quả analyzer cho attempt1) có birth 04:04:53.079Z — quét độ phân giải giây xếp vào W1b, nhưng marker-t4-attempt2 sinh 04:04:53.328Z, tức file này sinh **249 ms TRƯỚC khi cửa W1b mở** (analyzer attempt1 chạy xong trước khi poller poll lại gate cho attempt2) — KHÔNG phải lần ghi trong W1b; T4 ghi rõ để T10/parent khỏi đếm nhầm.
- **Biên cửa W1:** dùng [giờ CUA YEN MO của poller, giờ attempt-done] — marker-t4-attempt* sinh đúng giờ CUA YEN MO (04:00:51.823Z / 04:04:53.328Z, kiểm trực tiếp); marker W1-ACTIVE được gỡ trong trap EXIT TRƯỚC khi ghi attempt-done nên cửa thật hẹp hơn biên dùng để quét tối đa vài giây — file T8 ghi nhận cách mép ≥46 s nên không bị ảnh hưởng bởi sai số biên này.
- **T4 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm** — T10/parent phán. Chuỗi W1 0-vi-phạm vào đợt = 0 (parent (i)-246); parent quyết chuỗi sau đợt 247.
- Ghi chú: P3-247 §13 và T56-247 đều ghi "không có cửa W1 nào P3 gặp / không biết T4 có mở cửa sau khi P3/T56 viết LIMITS" — vì T4 mở cửa muộn (04:00Z trở đi), sau khi P3 (03:42Z) và T56 đã nộp cờ. T4 ghi rõ để T10/parent khỏi tưởng P3/T56 đã xác nhận toàn đợt.

### §7.4 DECODE — 0 lần ghi của chính T4 trong cửa + quy trình gate + monitor fix đã kiểm chứng

- **F-247-T4-13 (tóm): DECODE — T4 tự thân 0 lần ghi file trong cả 2 cửa.** Kiểm chứng độc lập bằng `find -newermt` trên toàn bộ `round247-t4/`: 0 file có mtime trong S1/D1. Các lần ghi của T4 đều có kiểm gate CLEAR riêng và đều rơi NGOÀI mọi cửa: setup (mkdir + copy + sed, 02:43–02:44Z, trước cửa S1); monitor-247.sh (02:44Z, trước S1); NHAP (03:33:55Z — sau khi cửa D1 gỡ 03:28:12Z); cập nhật tree-md5.txt (03:34:57Z — sau khi cửa D1 gỡ); stats/median-chain/spike/quét DECODE (04:16–04:19Z); LIMITS này (04:21Z). Khởi động lại poller 03:33:33Z (SAU cửa D1) và monitor dùng redirect `/dev/null` — 0 lần chạm file trong cửa. Check-only BỎ QUA ở mọi poll trong cửa DECODE (poll #4–#56, trừ #57 sau khi cửa đóng); không có file blockers-ps/list-#2–#56 hay postboot-gate0wait-#2–#56 nào trên đĩa — kiểm chứng độc lập (blockers files hiện có: #1 + #57–#70, #73, #75–#87, #89, #90, #92–#96 — 36 bộ, KHÔNG có file #2–#56, đúng luật không lưu snapshot trong cửa DECODE; postboot logs: #57 trên #205 + #61, #65, #69, #73, #77, #81, #85, #89, #93, #97 trên #206 — 11 file, đều ngoài cửa).
- **F-247-T4-12 (quy trình gate của T4):** kiểm tay 6 marker 02:43:12Z (CLEAR) trước mkdir/copy setup + kiểm gate247.sh CLEAR 04:20:55Z trước khi viết LIMITS này + kiểm gate CLEAR riêng trước MỌI lần ghi/sửa hậu xử lý (NHAP 03:33:55Z, cập nhật tree-md5.txt 03:34:57Z — cả hai đều kiểm trong cùng lệnh trước khi ghi; stats/median-chain/spike/quét 04:16–04:19Z — marker vắng lúc kiểm 04:16:13Z + 04:16:27Z, và không có cửa DECODE nào sau 03:28:12Z theo P3 §13.1). 0 lần kiểm THẤY marker HIỆN trước khi ghi; 0 BLOCKED.
- **F-247-T4-20 (xem §1): Monitor fix ĐÃ SỬA + KIỂM CHỨNG — 0 instance giả sau verdict.** Chi tiết kiểm chứng: (a) test /tmp trước khi chạy thật (test A: verdict LUOT HOP LE → break ngay, KHÔNG restart; test B: không verdict → restart stub 2 lần, POLL_RESUME=5, i3); (b) trong sản xuất: poller thoát LUOT HOP LE 04:08:45Z, monitor KHÔNG khởi động lại — poll-t4.log chỉ có 2 dòng start (02:46:32Z + 03:33:33Z), 0 dòng "HET HAN CHO" rác sau verdict; cả poller + monitor đều đã thoát lúc T4 kiểm 04:16:27Z. Sửa cho 248: KHÔNG cần sửa thêm — cơ chế chặn verdict đã chứng minh có hiệu lực; giữ nguyên monitor-247.sh làm mẫu.
- **F-247-T4-14 (ĐÃ SỬA — lỗi ngày đợt 245 không tái diễn):** xem F-247-T4-10 — dates verified bằng `date -d` ngay sau sed; poller cắt đúng 04:30:00Z (thoát sớm vì có lượt hợp lệ); check-only chạy đúng chu kỳ sau 03:10Z.
- **F-247-T4-15: GAP đổi TRONG LÚC T4 đo — ghi nhận, KHÔNG phán nguồn gốc (đã xác minh là công việc hợp lệ).** GAP: lúc T4 mở đợt: 1.857.586 B / `5df1eb14`; lúc T4 kiểm 04:16Z: GAP **1.873.975 B / `4c052e57`**, mtime **02:43:15Z** (+16.389 B) — T01-247 append **§174 (Đợt 246)** theo §14.2-246 bản parent thật (nguồn ghi rõ ở §174 dòng cuối: append 02:43Z sau khi kiểm agg-246 115.686 B / `6da42b56`; KHÔNG trích narrative giả; KHÔNG tự phán đợt sạch/pre-fill). Lần ghi 02:43:15Z rơi vào lúc T4 đang setup (giữa lúc copy script và kiểm check-files); không có cửa DECODE nào mở lúc đó nên không ảnh hưởng quét DECODE. (Khác đợt 246: ở đó GAP đổi 23:44:51Z trong lúc T4 đang poll; ở đây đổi 02:43:15Z trong lúc T4 đang setup.)

## §8. Nguồn / F-numbers / handoff cho T10 và parent

### F-numbers T4-247 (tóm tắt)

| Số | Nội dung |
|---|---|
| F-247-T4-1 | Yên #112 1/2 — ĐẠT (attempt1 lớp B B5 VI PHẠM, attempt2 hợp lệ median 45,0); P3' 69 → 70; median n 64 → 65, mean 48,125 → 48,0769; gap GIỮ 5; chuỗi 0-valid 2 → 0 |
| F-247-T4-2 | Sổ đề xuất 197/200 → 199/202 distinct, occ 296/315 → 302/321 (ĐỀ XUẤT; seq mới DAT 311, 387) |
| F-247-T4-3 | Median chain (verified_core n 65, mean 48,0769, gap 5); labellag/lag5 2 → 3 (attempt2: (b) ≥5f 0, lag5 0/0) |
| F-247-T4-4 | Spike/B2 — att1 0 spike (max 2,45) nhưng B5 VI PHẠM (RAM min 390 MB); att2 sạch (max 1,26, RAM min 1.501 MB) |
| F-247-T4-5 | P1/P3-A1/P7 — att2: P1 DUNG, P3-A1 DUNG, P7 DUNG; F6' ĐÃ ĐÓNG (skiplatest 100% ×2) |
| F-247-T4-6 | Reboot #205→#206 lúc 03:31:10Z giữa đợt (lần thứ 25 liên tiếp); #205 sống 13.549 s; poller+monitor chết theo reboot, KHỞI ĐỘNG LẠI (POLL_RESUME=60, i2); caveat 4 s (poll #60 03:31:14Z vs btime 03:31:10Z) |
| F-247-T4-7 | Gate0: cờ T5 không áp dụng lần nào; check-only T4 PASS 5/11 (816 B byte-identical); T4 KHÔNG tự --repair |
| F-247-T4-8 | Poller 2 instance thật (98 poll) + 2 attempt + 0 test; khởi động lại sau reboot (POLL_RESUME=60); 0 poll mất (60 poll đầu bảo toàn) |
| F-247-T4-9 | W1: 2 cửa; T8 ghi trong W1a (extract-247t8.py 04:01:37Z); W1b sạch; T4 KHÔNG gán số vi phạm; chuỗi W1 0-vi-phạm vào đợt = 0, parent quyết |
| F-247-T4-10 | Không lỗi setup ngày (đã sửa F-245-T4-14 — dates verified bằng date -d); check-files PASS trước setup + trước cả 2 attempt |
| F-247-T4-11 | 5 script T4-227 md5 nguyên; sed 246→247 KHÔNG làm hỏng md5/ledger đợt này (không có md5 nào chứa "246") |
| F-247-T4-12 | Quy trình gate của T4: kiểm 6 marker trước MỌI lần ghi; cập nhật tree-md5 03:34:57Z gate CLEAR; 0 lần ghi trong cửa DECODE; 0 BLOCKED |
| F-247-T4-13 | DECODE — quét độc lập 376.163 file: S1 1 file ngoài (P2 ×1) + birth-time mới 8 file T8 planb-b2 sinh trong S1; D1 0 file ngoài (16 file chủ cửa P3); khe G1 1 file (của P3); repo-1: 0 file; T4 tự thân 0 lần ghi trong cửa; T4 KHÔNG gán số vi phạm |
| F-247-T4-14 | Lỗi ngày F-245-T4-14 ĐÃ SỬA (dates verified, poller đúng hạn, check-only đúng chu kỳ) |
| F-247-T4-15 | GAP đổi 02:43:15Z (+16.389 B — T01-247 append §174 theo §14.2-246 bản parent thật), hợp lệ |
| F-247-T4-16 | tree-md5.txt ĐÃ CẬP NHẬT 7b2fc204 → ff16bbce (03:34:57Z); cây ĐẠT từ poll #63; file nằm NGOÀI repo-1 → LOẠI khỏi paths/new (lệ r228 entry loại trừ thứ 6) |
| F-247-T4-17 | POSTBOOT #205 = PASS (FINAL — parent (g)-246); #206 CHƯA PHÁN (T56-247 chưa nộp; T4 corroboration: check-only FAIL×6 rồi PASS×4 sau replay) |
| F-247-T4-18 | Replay #206 chạy 03:33:33Z–~03:49Z, dpkg 2 → 1.519, md5 69231c03; #205 replay đã xong từ đợt 246 |
| F-247-T4-19 | Thử nghiệm (A): P3 mở DECODE đầu +12m35s (ĐÚNG luật 10 phút); T4 giữ cửa đóng đến 03:10Z theo thiết kế; check-only đầu tiên poll #57 (03:28:56Z) do D1 chặn |
| F-247-T4-20 | Monitor fix F-246-T4-20 ĐÃ SỬA + KIỂM CHỨNG (test A/B /tmp + trong sản xuất: 0 instance giả sau verdict LUOT HOP LE) |

### Trạng thái nộp cờ (lúc T4 đóng, ~04:25Z)

- 8 cờ đã nộp trước T4 (P2, P3, P4, T01, T2, T5, T7, T9 — đều có LIMITS + `.done`); T4 là cờ thứ 9. P1, T56, T8 chưa nộp lúc T4 kiểm (04:22Z). T10 chưa có `.done` lúc T4 kiểm.
- Đề xuất T10/parent khi đóng đợt 247:
  - (a) Yên #112 1/2 — **ĐẠT** (attempt2 hợp lệ: lớp B 5/5, tickCost median 45,0 ms; attempt1 lớp B B5 VI PHẠM — RAM min 390 MB, 1 mẫu <500 MB); **P3' 69 → 70; median n 64 → 65, mean 48,125 → 48,0769; gap GIỮ 5; chuỗi 0-valid 2 → 0.**
  - (b) Sổ đề xuất **197/200 → 199/202 distinct, occ 296/315 → 302/321** (thăng cấp: seq mới DAT 311, 387 từ lượt hợp lệ attempt2; ledger đề xuất `distinct-seq-ledger-247-proposed.json` đã ghi, ledger gốc không đổi).
  - (c) Phán chuỗi labellag (b) 0-occ và chuỗi lag5 0-event: lượt hợp lệ attempt2 có (b) ≥5f = 0 và lag5 = 0/0 → **cả hai 2 → 3** (tiền lệ (j)-243; số attempt không hợp lệ: labellag (b) ≥5f 0/0, lag5 events 0/0 — không tính vào chuỗi).
  - (d) W1: **2 cửa** (attempt1/2); T8 ghi trong W1a (`extract-247t8.py` 04:01:37Z); W1b sạch; chuỗi W1 0-vi-phạm vào đợt = 0 — **parent quyết chuỗi sau đợt 247 + có gán số vi phạm cho T8 hay không**.
  - (e) Phán F-247-T4-6 (reboot #205→#206 giữa đợt, lần thứ 25 liên tiếp; #205 sống 13.549 s; caveat 4 s poll #60 vs btime) và F-247-T4-7 (gate0 chỉ dựa được vào check-only của chính T4 và PASS 5/11; cờ T5 không áp dụng lần nào) và F-247-T4-17 (**POSTBOOT #205 = PASS FINAL**; **#206 CHƯA PHÁN** — chờ T56-247 nộp; T4 corroboration: check-only FAIL×6 rồi PASS×4 sau replay ~03:49Z) và F-247-T4-18 (replay #206 hoàn thành ~03:49Z, dpkg md5 69231c03 — có cần parent can thiệp gì cho đợt 248 không?).
  - (f) Ghi nhận cây đổi 1 lần giữa đợt (7b2fc204 → ff16bbce, từ poll #1) và T4 cập nhật tree-md5.txt lên ff16bbce lúc 03:34:57Z sau 60+ poll ổn định (F-247-T4-16); cây ĐẠT từ poll #63; tree-md5.txt nằm NGOÀI repo-1 → LOẠI khỏi paths/new (lệ r228 entry loại trừ thứ 6).
  - (g) Ghi nhận thử nghiệm tách pha (A): P3 mở DECODE đầu tiên +12m35s (ĐÚNG luật 10 phút); T4 giữ cửa đóng đến 03:10Z theo thiết kế, check-only đầu tiên chạy poll #57 (03:28:56Z) do cửa D1 chặn; (A) GIỮ làm lệ đứng hay không — parent quyết.
  - (h) Ghi nhận DECODE đợt 247: 2 cửa marker (S1 smoke 02:48:26–02:51:50Z + D1 driver run 1 02:51:56–03:28:12Z; poller quan sát KHỚP trong độ phân giải 45 s, trừ khe G1 6 s bị gộp S1+D1); quét độc lập của T4 — S1 1 file ngoài (P2 ×1) + D1 0 file ngoài (16 file chủ cửa P3) + **8 bằng chứng birth-time mới** (8 file T8 planb-b2 sinh trong S1, mtime 03:39:31–32Z) + khe G1 1 file (của P3, chủ cửa) + **0 lần ghi file của chính T4 trong cửa**; repo-1: 0 file; chuỗi DECODE vào đợt = 75 (parent (h)-246) — parent quyết chuỗi sau đợt 247 + có gán số vi phạm cho các file trên hay không.
  - (i) Ghi nhận GAP đổi 02:43:15Z trong lúc T4 đang setup (F-247-T4-15) — công việc T01-247 (append §174 theo §14.2-246 bản parent thật), hợp lệ.
  - (j) Ghi nhận monitor fix F-246-T4-20 **ĐÃ SỬA + KIỂM CHỨNG CÓ HIỆU LỰC** (F-247-T4-20 — test A/B /tmp + 0 instance giả sau verdict trong sản xuất; giữ nguyên monitor-247.sh làm mẫu cho đợt 248) + lỗi ngày F-245-T4-14 đã sửa (F-247-T4-14) + sed hàng loạt không làm hỏng md5/ledger đợt này (F-247-T4-11).
  - (k) Chuỗi khớp (q) đề xuất: T10-247 = 28, parent-247 = 29 (parent-246 = 27; không có T10-238/239 trong chuỗi).

### Nguồn

- GAP: `~/workspace/repo-1/PHASE9_GAP_ANALYSIS.md` (lúc mở đợt 247: 1.857.586 B / `5df1eb14`; lúc T4 kiểm 04:16Z: 1.873.975 B / `4c052e57`, mtime 02:43:15Z — T01-247 append §174 theo §14.2-246 bản parent); aggregate-246 bản parent: `docs/PHASE9_ROUND246_LIMITS.md` (115.686 B / `6da42b56`, 313 dòng, 17 bullet, mtime 20:38:03Z 06/12 — parent đóng lượt 09:10 +07 07/12, đợt sạch #29).
- Thư mục làm việc: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round247-t4/` (xem Phụ lục B).
- Bằng chứng DECODE: `decode-windows-247.txt` (2 cửa theo poll; ghi bởi final_flush lúc poller thoát 04:08:45Z) + `scan-windows-247-out.txt` (quét 376.163 file) + driver-247.log của P3 (mốc marker) + LIMITS P3-247 §13.1 (2 cửa marker + quét đối chiếu) + LIMITS T56-247 (chưa nộp lúc T4 đóng — T56 chạy replay-watch tới 04:19:50Z).
- Bằng chứng gate0: `postboot-t4-247-gate0wait-i1-57.log` (PASS, #205) + `postboot-t4-247-gate0wait-i2-*.log` (10 file: #61–#81 FAIL ×6, #85–#97 PASS ×4 — #206) + T56-247 replay-watch-247.log (dpkg 1519, md5 69231c03, đóng băng từ ~03:49Z).
- Bằng chứng cây: poll #1 tree=MD5-KHAC:ff16bbce (02:46:32Z) → poll #63 tree=YES:md5=ff16bbce (03:35:05Z, sau khi T4 cập nhật tree-md5.txt 03:34:57Z); `preview.tsx` mtime theo P1-247 (xem LIMITS P1-247).
- Bằng chứng reboot: btime/boot_id trực tiếp từ /proc (02:41:45Z + 03:33:33Z) + poll #60→#61 đổi boot + P3-247 §13.2 đồng thuận (lần 25, #205 sống 13.549 s).

## Phụ lục A — Poll stats

- Instance 2 (60 poll, #205): 02:46:32–03:31:14Z, boot 27c587da; RAM 385–4.346 MB (≥1024: 51/60; 500–1023: 8/60; <500: 1/60); load1<2 27/60, load5<2 11/60, blockers>0: 6, apt>0: 0; gate0 T4-check-only 4, khong-dat 56; lock co 3, khong 57; dpkg 1519 → 1519; chuỗi RAM<500 dài nhất: 1 poll.
- Instance 3 (38 poll, #206): 03:33:33–04:04:53Z, boot 1f81f691; RAM 836–4.165 MB (≥1024: 36/38; 500–1023: 2/38; <500: 0/38); load1<2 16/38, load5<2 7/38, blockers>0: 31, apt>0: 21; gate0 T4-check-only 14, khong-dat 24; lock co 23, khong 6, stale-boot 9; dpkg 2 → 1519; chuỗi RAM<500 dài nhất: 0 poll.
- Tổng poll thật: 98. RAM toàn phiên: min 385, max 4.346 MB, ≥1024: 87/98, <500: 1/98.
- Không có instance giả sau verdict (F-247-T4-20).
- Không có instance test (F-247-T4-8).
- Poll "gần-mở" (load1<2 + load5<2 + RAM≥1024): 13/98 — #21, #22, #31, #32, #37–#39, #49, #50 (trong cửa D1 + thiếu gate0) + #93–#94 (blockers=2 + lock co) + #97/#98 (MỞ CỬA) — xem §2.
- File: `stats-247-out.txt`, `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `decode-windows-247.txt`, `postboot-t4-247-gate0wait-i1-57.log` + `postboot-t4-247-gate0wait-i2-*.log` (10 file), `scan-windows-247-out.txt` (kết quả spike-report xem §5 — chạy ra stdout, không ghi file riêng).

## Phụ lục B — Danh sách file round247-t4/ (tham chiếu — chỉ file text, KHÔNG binary)

- Script: `gate247.sh`, `poll-wait-t4-247.sh`, `run-attempt-247.sh`, `run-analyzers-247.sh`, `check-files-247.sh`, `check-classb-t4.sh`, `t4-attempt-inner.sh`, `analyze-t4-*.py` (10), `distinct-seq-247.py`, `spike-report-247.py`, `stats-247.py`, `build-median-chain-247.py`, `scan-windows-247.py`, `scan-windows-247-outer.py`, `monitor-247.sh` (ĐÃ SỬA F-246-T4-20), `tree-md5.txt` (ff16bbce), `probe121t3-ghost-k7.webkit.mjs`, `b.json`, `vite.t4-temp.config.mjs`.
- Ledger: `distinct-seq-ledger-244-proposed.json` (197/200 distinct, occ 296/315 — ĐÃ THĂNG CẤP theo (l)-244, copy byte-identical `fd36fb50`, KHÔNG đổi) + `distinct-seq-ledger-247-proposed.json` (199/202 distinct, occ 302/321 — ĐỀ XUẤT, as_of_round 247).
- Output: `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `stats-247-out.txt`, `median-chain-247.json`, `decode-windows-247.txt`, `postboot-t4-247-gate0wait-i1-57.log` + `postboot-t4-247-gate0wait-i2-*.log` (10 file), `blockers-ps/list-*.txt` (36 bộ — KHÔNG có file #2–#56, đúng luật không lưu snapshot trong cửa DECODE), `NHAP-247-T4.txt` (nháp làm việc), `scan-windows-247-out.txt`. (Monitor ghi ra /dev/null — không có file log riêng; monitor chạy bằng setsid, xem F-247-T4-8. Spike-report chạy ra stdout — kết quả ở §5, không ghi file riêng.)
- Attempt: 2 attempt (attempt1/2-1f81f691, đều exit 0): `attempt-done-attempt*-1f81f691` (2 file) + `preview-b-f3-flip-webkit-t4-attempt*-1f81f691.json` (3.365.846 / 3.455.467 B) + `classb-t4-attempt*-1f81f691.txt` (2.101 / 2.110 B) + `analyze-t4-attempt*-1f81f691-*.txt` (10 analyzer × 2 attempt) + `load-mid-t4-attempt*-1f81f691.log` (8.426 / 8.416 B) + `ps-before/after`, `dpkg-lines-before`, `apt-history-before`, `vite-5187-*.log`, `run-webkit-*.log`, `marker-t4-attempt*`, `stop-sampler-t4-attempt*`.
- Tổng thư mục: 169 file, 8,6 MB.
- KHÔNG stage: không có file binary nào trong batch T4; JSON đo là dữ liệu attempt (nằm trong hidden_files, không đưa vào repo-1).
