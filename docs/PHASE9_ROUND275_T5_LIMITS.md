# PHASE9_ROUND275_T5_LIMITS.md — T5-275 (pin #259 KHÔNG GHIM FINAL + Replay #258/#259 FULL FINAL + RAM-min 274 ĐẦY ĐỦ 216.560/220.768)

> **T5-275 — pin #259 = KHÔNG GHIM (PHÁN FINAL — C2/C3/C4 ĐẠT mọi khung cả hai hệ T5/T9, cả hai sampler; biên mỏng nhất C3-live-T9-off40 1,053×, C4-live-T9-off40 bound 99,24% CEIL cách CEIL 49.068 kB — KHÔNG GHIM mỏng nhất từng phán) + Replay #258 = FULL FINAL + Replay #259 = FULL FINAL (chuỗi FULL 18→20 nếu parent chấp nhận cả hai) + RAM-min 274 ĐẦY ĐỦ = 216.560 main / 220.768 live (78/78, BẰNG snapshot LIVE 06:45Z — 22 mẫu sau snapshot không phá min) + B2 #84 ĐẦY ĐỦ = 280 (167 tới 06:20:34Z + 113 sau) + live #92 ĐẦY ĐỦ KHÔNG ĐẠT (tổng 10.168) + birefnet 274 ĐẦY ĐỦ 0 WOULD-FIRE + E-247 GIỮ 24 (#260: 0 CEIL).**
> Đợt mở 08:35:51Z 11/12/2026; FREEZE ~10:35:51Z; hạn cứng 11:35:51Z. **Boot #261** (btime 1796972808 = 07:06:48Z, boot_id `eab773e5-46cd-43d5-8a33-d06d45dcf8a5` — kiểm trực tiếp /proc/stat + boot_id 08:37Z; khớp brief).
> Neo parent §14.2-274 (agg 78.178 B / `f7f587fd`, ĐỢT SẠCH #52, (q) parent-274 = 81): (f) Replay #257 FULL FINAL chuỗi 17→18; pin #256 KĐDK FINAL; pin #258 KHÔNG GHIM FINAL; pin #259 HỒ SƠ đề xuất KHÔNG GHIM biên mỏng nhất C3-live-off40 1,053×; E-247 GIỮ 24; RAM-min 273 ĐẦY ĐỦ 306.600/292.208; B2 #83 ĐẦY ĐỦ 233; live #91 ĐẦY ĐỦ KHÔNG ĐẠT tổng 10.090; birefnet 273 0 WOULD-FIRE tổng FIRE GIỮ 2; RAM-min 274 LIVE (snapshot 06:45Z, 56/56) 216.560/220.768; B2 #84 LIVE 167; live #92 LIVE KHÔNG ĐẠT. (q) giao T5-275: phán pin #259 FINAL + Replay #258/#259 FINAL + RAM-min 274 đầy đủ.
> **Gate (bài học F-274-T5-1 — T5-274 viết LIMITS+.done toàn bộ trong D1a vì gate-check cuối 05:51:33Z rồi không kiểm lại):** MỌI ghi file của T5-275 (kit snapshot 08:37:43Z, analyzer, xcheck, LIMITS này, .done, paths) đều qua gate-check DECODE/W1 (7 đường marker: repo-1 + hidden_files root + round275-t4, cả DECODE-MEASURING lẫn W1-ACTIVE) với `|| exit 1` THẬT SỰ trong cùng lệnh ghi, kiểm lại ngay trước mỗi lần ghi. Marker vắng ở mọi lần kiểm tới lúc nộp (xem §6a).

## §0. Bối cảnh + boot + hằng số

- **Boot #258** (btime 1796956433 = 02:33:53Z, `2829eaa7-51b5-47e1-ab3e-5c26264d4920`): CHẾT 03:06:26Z (reboot #78), sống 1.953 s. **Boot #259** (btime 1796958386 = 03:06:26Z, `efb47299-e6c6-48f7-a056-dc5761fff48d`): CHẾT 05:07:41Z (reboot #79), sống 7.275 s. **Boot #260** (btime 1796965661 = 05:07:41Z, `f4abdf9b-baed-40e1-aa40-66cfa48b0f25`): CHẾT 07:06:48Z (reboot #80), sống 7.147 s. **Boot #261** (hiện tại): btime 1796972808 = 07:06:48Z, `eab773e5…`.
- **Lan 274 chết theo #80; lan 275 chưa relaunch lúc T5 snapshot** (0 process sampler/b2watch/marker-watch lúc kiểm 08:37Z) — log sampler/B2 đóng băng tại mẫu cuối #260 (07:06:25Z main / 07:06:23Z live; spike cuối 07:05:53Z). Snapshot kit `round275-t5/` lấy 08:37:43Z gate CLEAR.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W274 = [05:35:51Z, 08:35:51Z). Khung tail pin: hệ T5 naive = death ghi sổ − last (+33/+40); hệ T9 naive = END − last, END = btime kế + 40 s (= T5-off40), +33/+40 nữa. Lệch đồng hồ #259→#260 chưa đo trực tiếp (~29 s suy ra, T9-274 §12).

## §1. Replay — #258 FULL FINAL + #259 FULL FINAL

### §1a. Replay #258 = FULL — PHÁN FINAL (boot chết 03:06:26Z theo #78)
- Gen 26 (pid 21055, spawn 02:48:59Z trên #258): init 1.569 dòng / md5 `4aa6919f` / mtime 02:37:55Z, cache 182, lists 37, gst_sys 269; REPLAY_DONE 02:48:59Z (poll0 exit 0); **10 poll ổn định tại `1569/4aa6919f`** (02:48:59Z–03:05:02Z, apt=[] dpkg=[] — đếm trực tiếp trên snapshot `t5-275-replay273.snap` trong đợt này); poll bị nuốt trong W1 (W1-SKIP-SUMMARY 7 + 16 dòng — daemon tự bỏ ghi, không phải mất bằng chứng trạng thái); gen 26 chết theo #78, không dòng END.
- Corroboration: cờ `POSTBOOT_PASS-2829eaa7` 1.572 B / md5 `dcaf5115879be1087205efd91bdf0157` / mtime 03:03:42Z — kiểm trực tiếp đợt này, KHỚP T5-274/T56-273; POSTBOOT #258 = PASS FINAL đã quyết (T56-273).
- **Caveat (ghi rõ):** watcher spawn khi replay đã xong (init đã 1.569 dòng, dpkg đóng băng từ 02:37:55Z = boot+242 s) — KHÔNG quan sát quá trình cài, chỉ trạng thái ổn định sau hoàn tất (mẫu #252/#253, khác #257 quan sát trực tiếp). FULL ở đây = replay đầy đủ đã hoàn tất + ổn định qua mọi poll quan sát được + POSTBOOT PASS, không phải quan sát quá trình.

### §1b. Replay #259 = FULL — PHÁN FINAL (boot chết 05:07:41Z theo #79)
- Gen 26 (tiếp tục sau #78, cùng log `replay-watch-273.log`): poll đầu trên #259 03:10:52Z tại `1569/9e8c383e`; REPLAY_DONE 03:11:22Z (poll0 exit 0); **176 poll ổn định tại `1569/9e8c383e`** tới 05:07:53Z (poll cuối sau giờ chết ghi sổ +12 s — linger/skew; apt=[] dpkg=[]; gst_sys 269, cache 182, lists 37 — đếm trực tiếp đợt này); W1-SKIP-SUMMARY 6 + 58 dòng (cửa W1/DECODE-273, daemon tự bỏ ghi).
- Corroboration: cờ `POSTBOOT_PASS-efb47299` 1.941 B / md5 `560a351085c55c1761fab00129678d1e` / mtime 03:44:00Z — kiểm trực tiếp đợt này, KHỚP T5-274; POSTBOOT #259 PASS+FINAL (T56-274, file `POSTBOOT_FINAL-efb47299-T56-274.txt` 2.075 B mtime 06:43:34Z).
- Caveat như #258: không quan sát quá trình cài (poll đầu đã 1.569 dòng, boot+266 s), nhưng 176 poll ổn định liên tục ~1,96 giờ là bằng chứng trạng thái mạnh nhất trong các replay không-quan-sát-quá-trình.
- **Chuỗi FULL: 18 → 20** (nếu parent chấp nhận cả hai; #257 FINAL ở (f)-274 là 18). Chuỗi md5: …#257 `ca555931` → #258 `4aa6919f` → #259 `9e8c383e` (cùng 1.569 dòng, md5 khác — tiền lệ (q)-264).
- **Hồ sơ #260/#261 (không phán, thuộc T56-275):** gen 27 spawn 05:52:31Z trên #260, init 1.569/`49a295b3`, REPLAY_DONE 05:52:31Z. Trên #261: watcher spawn 07:08:21Z init 2 dòng/`18071375`, REPLAY_DONE 07:39:55Z nhưng **dpkg_lines=1608, gst_sys=0, cache=154, lists=19, postboot FAIL (exit=1), không ghi cờ** (`t5-275-replay274.snap`) — khác hẳn mẫu 1.569/269 của #257–#260; T56-275 xử lý, T5 chỉ ghi sự kiện.

## §2. Pin #259 = KHÔNG GHIM — PHÁN FINAL

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (cần ≥1×); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại (tiền lệ #256 KĐDK: C2 lật theo hệ khung, C3/C4 FAIL mọi khung).

- **Dữ liệu (kiểm lại độc lập — KHỚP T9-274 §5 + `t9-274-pin259.out`/xcheck từng số):** 113 mẫu/sampler (03:15:19Z–05:07:24Z main / 03:15:19Z–05:07:20Z live); **9 CEIL, runs [9]** (04:41:23Z–04:49:24Z main / 04:41:20Z–04:49:20Z live, avail 306.600–358.308/292.208–358.532, load1 ≤0,85); maxbal 6.443.824 (100,00%); ≥96,85%: 17 main/16 live; ≥6M: 29/29; 0 khe lấy mẫu >90 s (maxgap 61 s). Mẫu đầu 61,53% (bal 3.964.664). Mẫu cuối **84,82%** (bal 5.465.556, **gap 978.268 = 15,18%**) @05:07:24Z main (avail 1.264.532, load1 0,56) / @05:07:20Z live (avail 1.201.912, load1 0,61) — TRƯỚC giờ chết ghi sổ 17 s/21 s. Maxrise 276.524 kB/min cả hai (@03:59:22Z/03:59:20Z); cặp cuối **−140.204 main / −93.376 live kB/min — ĐANG RƠI**. Quỹ đạo 8 mẫu cuối main: 98,62% → 92,55% → 94,24% → 95,76% → 97,16% → 98,47% → 86,99% → **84,82%** (hai mẫu cuối rơi mạnh khỏi vùng ≥96,85% — balloon đang nhả lúc chết, khác #256 leo đơn điệu vào mẫu cuối).
- **C1:** mẫu cuối 84,82% đang rơi — xa CEIL hơn mọi pin GHIM/KĐDK đã phán (#241 96,58% leo, #243 96,96% leo, #256 97,05% leo); gần #255/#258 (63,40%) ở phía KHÔNG GHIM, dù đời boot từng chạm CEIL 9 phút (khác #258 maxbal 85,55%).
- **C2 ĐẠT mọi khung:** repin@maxrise = 978.268/276.524×60 = **212,3 s**. Hệ T5: naive 17 s/21 s → **12,49×/10,11×**; off33 50/54 s → **4,25×/3,93×**; off40 57/61 s → **3,72×/3,48×**. Hệ T9: off33 90/94 s → **2,36×/2,26×**; off40 97/101 s (bảo thủ nhất) → **2,19×/2,10×**. Repin@last-pair = vô cùng (đang rơi).
- **C3 ĐẠT mọi khung — mỏng nhất từng phán:** burst cần hệ T5 naive 57.545,2/46.584,2 kB/s (**6,255×/5,063×**); off33 19.565,4/18.116,1 (**2,127×/1,969×**); off40=T9-naive 17.162,6/16.037,2 (**1,865×/1,743×**); T9-off33 10.869,6/10.407,1 (**1,181×/1,131×**); **T9-off40 10.085,2/9.685,8 kB/s (1,096×/1,053×)** — biên live chỉ 485,8 kB/s trên BURST_MAX.
- **C4 ĐẠT mọi khung — mỏng nhất từng phán:** bound hệ T5 naive 5.621.956 (87,25%)/5.658.756 (87,82%); off33 5.925.556 (91,96%)/5.962.356 (92,53%); off40 5.989.956 (92,96%)/6.026.756 (93,53%); T9-off33 6.293.556 (97,67%)/6.330.356 (98,24%); **T9-off40 6.357.956 (98,67%, cách CEIL 85.868 kB)/6.394.756 (99,24%, cách CEIL 49.068 kB = 0,76%)**.
- **Kết luận: KHÔNG GHIM — PHÁN FINAL.** #259 chết 05:07:41Z theo #79 → FINAL-eligible. Không khung nào FAIL ở cả hai hệ, cả hai sampler — verdict KHÔNG lật theo hệ khung (khác #256). Balloon không thể chạm lại CEIL trong đuôi mù kể cả ở khung bảo thủ nhất (đuôi 101 s, burst tối đa 9.200 kB/s chỉ đóng được 929.200/978.268 kB gap). **Caveat biên mỏng ghi rõ cho parent:** nếu đuôi thật dài hơn T9-off40 thêm ≥5,4 s (live: 49.068/9.200) hoặc BURST_MAX thật cao hơn 9.685,8 kB/s, C3/C4-live sẽ FAIL và verdict phải xét lại theo mẫu KĐDK — nhưng cả hai đều ngoài khung đã chuẩn (off40 đã gồm lệch đồng hồ 40 s, lớn hơn lệch ~29 s suy ra; BURST_MAX là hằng số đứng). Trên khung đã chuẩn: KHÔNG GHIM đứng, và là KHÔNG GHIM mỏng nhất từng phán (so #258 biên mỏng nhất C3 5,03×).

## §3. E-247 — GIỮ 24 (0 ghìm mới trên #260)

- #260: 78 mẫu/sampler (05:49:21Z–07:06:25Z/07:06:23Z), **0 CEIL, runs [], maxbal 5.570.712 (86,45%)** cả hai sampler (xcheck grep CEIL = 0/0) — không ghìm mới, không run nào để xét gộp. Run 9 trên #259 đã quyết không tính ở (f)-274. **E-247 GIỮ 24, VẪN MỞ.**

## §4. RAM-min 274 ĐẦY ĐỦ + B2 #84 ĐẦY ĐỦ

### §4a. RAM-min 274 ĐẦY ĐỦ = 216.560 main / 220.768 live (78/78) — BẰNG snapshot LIVE
- **Main min 216.560 kB @06:12:23Z** (bal 4.897.752 = 76,01% CEIL, load1 2,92, #260); **live min 220.768 kB @06:12:22Z** (bal 4.897.752, load1 2,92). Cả hai nằm trong 56 mẫu đầu — **22 mẫu sau snapshot 06:45Z (min sau: 596.880 main/613.752 live) không phá min**, nên số ĐẦY ĐỦ bằng đúng số LIVE của T9-274. Frozen-check 56/56 khớp T9-274 từng số (min + timestamp).
- Main n=78: maxavail 3.235.648 @05:55:22Z (51,43% GUARD); maxbal 5.570.712 (86,45%); mean 1.593.800,5; ≥1MiB 59; <512k 3; <300k 1; CEIL 0; load1max 17,77. Live n=78: maxavail 3.235.792 @05:55:22Z (51,43% GUARD); mean 1.591.947,2; ≥1MiB 57; <512k 2; <300k 1; CEIL 0; load1max 17,77.
- **Khoảng mù trong W274 (ghi rõ):** đầu mù 821 s (05:35:51Z–05:49:21Z, lan chưa relaunch sau #79); đuôi mù 5.366 s main/5.368 s live (07:06:25Z/07:06:23Z → 08:35:51Z — reboot #80 giết lan 274, không relaunch trên #261 trong cửa). Tổng mù ~6.187 s/10.800 s (**~57,3%**) — RAM-min 274 là đầy đủ trên mẫu quan sát được, và là cửa mù nhất trong các cửa gần đây; min thật trong đuôi mù không biết được.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (quy tắc parent (f)-266/(f)-268: kỷ lục đứng chỉ trên live 156.960 kB; live đầy đủ 274 = 220.768 kB, cách kỷ lục 63.808 kB). Ghi nhận: 220.768 là RAM-min live đầy đủ THẤP NHẤT trong chuỗi gần đây (272: 281.204; 273: 292.208 — thấp hơn 273 đúng 71.440 kB), lần thứ ba liên tiếp min live đầy đủ <300k; main 216.560 vẫn trên main thấp nhất từng quan sát 145.280 (đợt 266) 71.280 kB.

### §4b. B2 #84 ĐẦY ĐỦ = 280 spike (167 + 113; spike cuối 07:05:53Z)
- **n=280** (đầu 05:49:21Z load1 17,77 — burst relaunch; cuối 07:05:53Z load1 3,08; theo giờ 05: 118, 06: 152, 07: 10; toàn #260; top: chrome 117, WebKitWebProces 50, python3 45, grep 31, MainThread 26, hatch 8, ffmpeg 3; sum=280; ps-top 0; load1max 18,43).
- **Đối chiếu LIVE 167 của T9-274: 167 là số tới 06:20:34Z** (spike thứ 167 đúng 06:20:34Z — khớp ghi chú T9-274 "spike cuối lúc kiểm 06:20:34Z"), không phải tới 06:45Z (tới 06:45Z đã 179). Sau mốc 167: +113 spike (06:20:34Z–07:05:53Z). 167 + 113 = 280 ✓ (xcheck awk $3 khớp).
- **DECODE-274 breakdown** (S1 [05:52:42Z,05:54:47Z], G1 [05:54:47Z,05:56:13Z], D1a [05:56:13Z,06:27:08Z]): S1 n=22 (chrome 21, MainThread 1); G1 n=17 (**grep 17/17** — top comm grep toàn bộ trong G1, mẫu waiter/grep của các lane); D1a n=88 (chrome 80, hatch 8). **W1-274 merged [06:28:40Z,06:41:44Z): 0 spike** — khớp T4-274 FINAL/T9-274 bằng đếm độc lập. GATE-SUPPRESSED: 6 dòng toàn thời gian, dòng mới thứ 6 là của 274 (first 06:38:17Z, last 06:39:05Z, count=18) — tổng suppressed 135, khớp (o)-274.
- **Đuôi mù B2:** [07:05:53Z, 08:35:51Z) không watcher (chết theo #80) — khác #82/#83 (b2watch dừng ghi giữa đời không do reboot): lần này dừng ghi trùng reboot, không phải mẫu daemon chết giữa đời. 280 là đếm đầy đủ trên phạm vi quan sát được.

## §5. Live #92 ĐẦY ĐỦ — KHÔNG ĐẠT, tổng 10.168 + birefnet 274 0 WOULD-FIRE

- 78 mẫu live trong W274, max avail **3.235.792 kB @05:55:22Z = 51,43% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#92). Tổng live = **10.090 + 78 = 10.168** (cộng từ mốc FULL #91 10.090, không cộng từ mốc LIVE; analyzer + xcheck đếm dòng khớp). Birefnet 274 ĐẦY ĐỦ: 0 WOULD-FIRE (n=78, consec≥1: 0, maxconsec 0) → **tổng FIRE GIỮ 2**.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-275 — CLEAR ở mọi lần ghi của T5
- Gate-check (7 marker) trước TỪNG lần ghi, `|| exit 1` trong cùng lệnh: kit snapshot 08:37:43Z CLEAR; analyzer write 08:38:04Z CLEAR; analyzer run+redirect 08:38:07Z CLEAR; xcheck write+run 08:38:30Z CLEAR; xcheck sửa+run lại 08:38:36Z CLEAR; LIMITS này: gate-check trong cùng lệnh ghi (giờ ghi ở footer sau nộp). Không lần ghi nào của T5-275 nằm trong cửa DECODE/W1 theo marker. Nếu DECODE-275 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập + đối chiếu T9-274
1. Analyzer `round275-t5/t5-275-analyze.py` (exit 0, output `t5-275-analyze.out`): parse snapshot thô, pin C1–C4 cả hai hệ khung, RAM/B2/live/birefnet/E-247/replay. 2. Xcheck `t5-275-xcheck.sh` (awk/grep, timestamp B2 = $3 — bài học §6d(1)-274): khớp analyzer trên pin 113/113 + mẫu cuối + CEIL 9, RAM 78/78 min 216.560/220.768 + timestamp, B2 280 + mốc 167 + W1 0, E-247 CEIL 0/0, replay poll 10/176. 3. Đối chiếu T9-274: pin §5 + .out/xcheck khớp từng số; RAM LIVE 56/56 khớp; B2 167 khớp tại mốc 06:20:34Z.
- Kiểm tay: 978.268/276.524×60 = 212,3 s ✓; 978.268/101 = 9.685,8 (1,053×) ✓; 5.465.556 + 9.200×101 = 6.394.756 (99,24%, cách CEIL 49.068) ✓; 10.090 + 78 = 10.168 ✓; 167 + 113 = 280 ✓; 118+152+10 = 280 ✓; 117+50+45+31+26+8+3 = 280 ✓; 292.208 − 220.768 = 71.440 ✓; 220.768 − 156.960 = 63.808 ✓.

### §6c. Đính chính
1. **Xcheck bản đầu tính RAM-min sai** (216.560 thành 1.020.156 main): awk so sánh chuỗi `a<min` thay vì số — phát hiện khi đối chiếu analyzer TRƯỚC khi dùng số nào; sửa `a+0<min+0`, chạy lại khớp từng số. Chỉ lỗi script kit, không số sai vào LIMITS. (Cùng họ bài học cột/so-sánh của §6d-274.)
2. **B2 LIVE 167 của T9-274 là mốc 06:20:34Z, không phải 06:45Z** như cách đọc aggregate (f)-274 có thể gây hiểu nhầm ("snapshot 06:45Z" gắn với RAM 56/56; B2 167 kiểm lúc 06:20:34Z theo T9-274 §7a). Số đầy đủ 280 đứng trên đếm trực tiếp, không suy từ 167.
3. **Replay #261 postboot FAIL + dpkg 1.608 dòng** (§1b) — ghi sự kiện cho T56-275/parent, T5 không phán; không ảnh hưởng phán #258/#259 (boot đã chết, log đóng).

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-276 / T9-275
- **Pin #259 = KHÔNG GHIM FINAL** (biên mỏng nhất từng phán: C3-live-T9-off40 1,053×, C4-live-T9-off40 99,24% cách CEIL 49.068 kB; caveat đuôi +5,4 s ở §2). **Replay #258/#259 = FULL FINAL, chuỗi FULL 18→20** (caveat không quan sát quá trình cài, §1). **E-247 GIỮ 24** (#260 0 CEIL). **RAM-min 274 ĐẦY ĐỦ 216.560/220.768 (78/78) — KHÔNG KỶ LỤC**, bằng snapshot LIVE, cửa mù ~57,3%. **B2 #84 ĐẦY ĐỦ 280** (W1 0 spike khớp T4; GATE-SUPPRESSED tổng 135). **Live #92 ĐẦY ĐỦ KHÔNG ĐẠT, tổng 10.168. Birefnet 274 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin #260: T5-276 phán khi hồ sơ đủ (78 mẫu, 0 CEIL, maxbal 86,45%, mẫu cuối 07:06:25Z/07:06:23Z trước giờ chết ghi sổ 07:06:48Z 23 s/25 s). Replay #260/#261: T56-275/T5-276 (chú ý #261 postboot FAIL, dpkg 1.608). Lan 275 chưa relaunch lúc T5 nộp — khoảng không-sampler trên #261 từ 07:06:48Z.
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-275 không stage gì ngoài 3 cờ của lane.**

### §7b. Trạng thái nộp — trước FREEZE ~10:35:51Z
- [x] Kit `round275-t5/`: analyzer .py/.out, xcheck .sh/.txt, snapshot sampler-main/live, b2, replay273, replay274 (08:37:43Z, gate CLEAR, log đóng băng).
- [x] LIMITS → `docs/PHASE9_ROUND275_T5_LIMITS.md` (gate-check `|| exit 1` trong cùng lệnh ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND275_T5_LIMITS.md.done`, gate-check lại trước khi tạo); paths `~/workspace/repo-1-push/paths-loop/phase9-round275-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check lại trước khi ghi).

## Phụ lục — dấu vết dữ liệu gốc
- Sampler: `round265-t9/ram-sampler.log` + `round265-t9/autotrigger-live/round265-t9/ram-sampler.log` (snapshot kit 1.609/1.610 dòng: #259 113/113, #260 78/78) + `round265-t9/b2-spikes.log` (snapshot 63.454 dòng) + `round274-t9/t9-274-pin259.out` + `t9-274-xcheck-pin259.out` (khớp từng số).
- Replay: `round273-t56/replay-watch-273.log` (snapshot 198 dòng; poll #258 10, #259 176) + `round274-t56/replay-watch-274.log` (snapshot 250 dòng; #260 REPLAY_DONE, #261 postboot FAIL) + cờ POSTBOOT_PASS-2829eaa7/efb47299 (kiểm trực tiếp stat+md5 đợt này).
- Boot: /proc/stat btime 1796972808 (#261, 07:06:48Z), boot_id `eab773e5-46cd-43d5-8a33-d06d45dcf8a5`; #260 btime 1796965661, #259 1796958386, #258 1796956433.
