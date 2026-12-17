# PHASE9_ROUND281_T5_LIMITS.md — T5-281 (pin #271 KHÔNG GHIM FINAL + pin #272 KĐDK FINAL + Replay #271 FULL FINAL + #272 KHÔNG QUAN SÁT FINAL + RAM-min 280 ĐẦY ĐỦ-trên-quan-sát 209.376/205.620 + E-247 GIỮ 25)

> **T5-281 — pin #271 = KHÔNG GHIM FINAL (74/75 mẫu, 0 CEIL, maxbal 83,93% CEIL, mẫu cuối main 79,48% cách chết 17 s; C2 18,106×, C3 ratio 0,118×, C4 bound 81,91% — ĐẠT mọi khung) + pin #272 = KĐDK FINAL (35/35 mẫu, CEIL 3/3 run duy nhất 3 mẫu 01:24–01:26Z, mẫu cuối 93,90%/96,95% đang tụt nhưng lan dừng 01:27Z, cách giờ chết 02:35:06Z tới 4.085 s mù — không chứng minh được GHIM hay KHÔNG GHIM lúc chết) + Replay #271 = FULL FINAL (REPLAY_DONE 23:44:12Z dpkg 1.569/gst 269/lists 37, poll0 exit 0, 70 poll FULL) + Replay #272 = KHÔNG QUAN SÁT FINAL (0 poll, không watcher nào chạy trên #272 — gen 38 chết theo reboot #91, gen 39 thuộc T56-281 trên boot hiện tại) — FULL tích lũy 25 → 26, chuỗi 0 → 1 ở #271, #272 KQS đề xuất GIỮ 1 (parent quyết) + RAM-min 280 ĐẦY ĐỦ-trên-quan-sát = 209.376 main / 205.620 live (109/110, KHỚP T9-281 FULL280 tuyệt đối; đuôi mù 4.130/4.131 s ≈ 38,2% cửa W280 vì lan dừng 01:27Z giữa đời boot #272) + B2 #90 ĐẦY ĐỦ = 317 + live #98 ĐẦY ĐỦ KHÔNG ĐẠT (tổng 10.858) + birefnet 280 0 WOULD-FIRE + E-247 GIỮ 25 (run CEIL dài nhất 3 < 10; caveat đuôi mù #272 — 25 là cận dưới trên quan sát).**
> Đợt mở 02:35:51Z 12/12/2026; FREEZE ~04:35:51Z; hạn cứng 05:35:51Z. **Boot hiện tại af33f0dc** (btime 02:35:06Z, boot_id `af33f0dc-9e15-49fc-b835-2fa70720de9f` — kiểm trực tiếp boot_id + uptime -s lúc mở; khớp brief; số thứ tự khả năng #273, parent phán). Reboot #271/#272→af33f0dc xảy ra 45 s trước khi đợt mở — parent phán THẬT/KHÔNG + số thứ tự.
> Neo parent §14.2-280 (KHÔNG SẠCH, (q) parent-280 = 93): (f) Replay #269 FULL FINAL + #270 FAIL FINAL-trên-quan-sát, FULL tích lũy 24 → 25 chuỗi 0 → 1 → 0; pin #269 KHÔNG GHIM FINAL, pin #270 KĐDK FINAL; E-247 GIỮ 25; RAM-min 279 325.732/316.432 (112/112); B2 #89 507; live #97 KHÔNG ĐẠT tổng 10.748; birefnet FIRE GIỮ 2. (q) giao T5-281: pin/Replay #271/#272 + RAM-min 280 đầy đủ.
> **Gate:** MỌI ghi file của T5-281 (kit snapshot 02:37:38Z, analyzer, xcheck, LIMITS này, .done, paths) đều qua gate-check DECODE/W1 (marker DECODE-MEASURING + W1-ACTIVE tại repo-1 + hidden_files root + round281-t4 + round280-t4 + round279-t4 + round278-t4 + round277-t4) với `exit 1` THẬT SỰ trong cùng lệnh ghi/kiểm ngay trước ghi. Marker vắng ở mọi lần kiểm tới lúc nộp (xem §6a).

## §0. Bối cảnh + boot + hằng số

- **Boot #271** (btime 23:35:05Z 11/12, `5621a351-a246-4e1f-8f0a-1a7bbb9f6239`): CHẾT 00:51:41Z (reboot #91, parent §14.2-280 (b) phán THẬT), sống 4.596 s. **Boot #272** (btime 00:51:41Z, `75f3a05a-3cde-419f-9dab-52b74b9ce455`): CHẾT 02:35:06Z (btime boot hiện tại), sống 6.205 s. **Boot hiện tại af33f0dc**: btime 02:35:06Z; 1 mẫu boot=af33f0dc trong cả hai sampler tại snapshot 02:37:38Z (02:37:27Z, lan 281 relaunch thuộc T9-281).
- **Lan 280 dừng 01:27Z giữa đời boot #272, không phải do reboot:** sampler main mẫu cuối 01:27:01Z / live 01:27:00Z, trong khi #272 sống tiếp tới 02:35:06Z. Cùng lớp sự kiện lan dừng giữa đời boot còn sống đợt 277 (16:41Z) và 279 (22:30Z) — lần thứ ba; nguyên nhân chưa xác minh được từ log T5 kiểm. Hệ quả: pin #272 đuôi mù 4.085 s, RAM/B2/live 280 đuôi mù ~38,2% cửa. Replay #272 mù toàn bộ vì không watcher (xem §1b) — khác cơ chế với lan dừng.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W280 = [23:35:51Z, 02:35:51Z). Khung tail pin: death = btime kế − last; last+40 bảo thủ; death+40.

## §1. Replay — #271 FULL FINAL + #272 KHÔNG QUAN SÁT FINAL

### §1a. Replay #271 = FULL — PHÁN FINAL (boot chết 00:51:41Z theo #91)
- **Gen 38** (pid 10500, spawn 23:39:10Z trên #271, log `round280-t56/replay-watch-280.log`): init dpkg 621 dòng/md5 `d81af26d`/cache 77/lists 37/gst_sys 32, apt đang chạy; dpkg leo 621 → 720 → 1.097 → 1.191 → 1.256 → 1.379 → 1.475 → 1.527 → 1.549 → **1.569** lúc 23:43:42Z. **REPLAY_DONE 23:44:12Z: dpkg_lines=1.569, gst_sys=269, cache=180, lists=37; postboot poll0 exit=0** (hoàn tất 23:44:13Z). Tổng **79 poll ghi được, 70 poll dpkg_lines=1.569** (md5 `d082b602`, gst_sys 269, lists 37 không đổi), 2 W1-SKIP-SUMMARY (5 dòng bị nuốt 23:47:13Z + 56 dòng 00:15:52Z trong cửa DECODE/W1 — daemon tự bỏ ghi; trạng thái hai đầu cửa đều 1.569). Poll cuối 00:49:13Z (148 s trước giờ chết; sau đó cửa W1-killed [00:49:30Z, 00:51:41Z) theo parent (o)-280 — watcher bị nuốt/giết theo reboot, trạng thái FULL không có đường cơ học để thoái lui trong 148 s).
- **Kết luận: Replay #271 = FULL FINAL** — đạt đúng chuẩn FULL 1.569/gst 269, poll0 exit 0, giữ nguyên tới cuối đời boot quan sát được. Khớp T56-280 "#271 PASS QUAN SÁT" và parent §14.2-280 (g).

### §1b. Replay #272 = KHÔNG QUAN SÁT — PHÁN FINAL (boot chết 02:35:06Z)
- **0 poll boot=75f3a05a** trong log replay-watch-280 (grep xcheck = 0); gen 38 chết theo reboot #91 lúc 00:51:41Z, T56-280 đã nộp 00:45Z trước reboot nên không spawn watcher thay thế trên #272, và parent (q)-280 giao gen 39 cho T56-281 trên boot hiện tại. Không có bằng chứng trực tiếp nào về trạng thái dpkg/replay trong đời #272; trạng thái package trên boot hiện tại không phân biệt được replay chạy trên #272 hay trên boot hiện tại (cùng lớp #268 KHÔNG QUAN SÁT FINAL, #264 KHÔNG QUAN SÁT).
- **Kết luận: KHÔNG QUAN SÁT FINAL** — không FULL, không FAIL. POSTBOOT #272 của T56-281 là trục riêng (T4 poll), không đổi verdict trục watcher này (tiền lệ #264).
- **Đếm FULL:** tích lũy **25 → 26** (#271 FULL +1, #272 KQS không cộng). Chuỗi liên tiếp **0 → 1** ở #271; #272 KQS: T5 đề xuất **GIỮ 1** (không cộng, không phá vì không quan sát được — chuỗi tính trên boot quan sát được), parent quyết; nếu parent áp chuẩn liên-tiếp-mọi-boot nghiêm ngặt thì chuỗi về 0.

## §2. Pin #271 KHÔNG GHIM FINAL + pin #272 KĐDK FINAL

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (cần ≥1×); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

### §2a. Pin #271 = KHÔNG GHIM — PHÁN FINAL (chết 00:51:41Z theo #91)
- Main 74 mẫu (23:38:18Z–00:51:24Z), live 75 mẫu (23:38:19Z–00:52:20Z), **0 CEIL cả hai sampler, runs []**, maxbal main 5.408.548 (83,93% CEIL) / live 5.351.144 (83,04%), ≥6M: 0/0, maxgap 61 s cả hai. Mẫu cuối main 00:51:24Z bal 5.121.564 (79,48%, gap 1.322.260, avail 1.216.044), 17 s trước giờ chết, cặp cuối +72.408 kB/min; live mẫu cuối 00:52:20Z bal 5.284.152 (82,00%) — timestamp sau btime #272 39 s (đồng hồ/boot ghi nhận lệch, T9-280 đã ghi nguyên số đo; không dùng khung death cho live). Maxrise 257.748 kB/min cả hai.
- Khung death (đuôi 17 s main): C2 repin 307,8 s = **18,106×**, C3 burst cần 77.780,0 kB/s, ratio **0,118×**, C4 bound 5.277.964 (**81,91%** CEIL). Khung last+40 (main C2 7,695×, C4 85,19%; live C2 6,749×, C4 87,71%) và death+40 (main C2 5,400×, C4 87,62%) cũng ĐẠT cả ba. **Kết luận: KHÔNG GHIM FINAL** — balloon không hề tới gần CEIL trong toàn bộ đời boot quan sát được và bound bảo thủ nhất vẫn cách CEIL >12%.

### §2b. Pin #272 = KĐDK — PHÁN FINAL (chết 02:35:06Z)
- 35 mẫu/sampler (00:53:00Z–01:27:01Z main / –01:27:00Z live), **CEIL 3 main / 3 live, run duy nhất [(3, 01:24:01Z–01:26:01Z)] main / [(3, 01:24:00Z–01:26:00Z)] live**, maxbal = CEIL 6.443.824 (100,00%), ≥6M: 8/8, maxgap 61/60 s. Mẫu cuối main 01:27:01Z bal 6.050.608 (93,90%, gap 393.216, avail 719.664), cặp cuối **−393.216 kB/min đang tụt**; live mẫu cuối 01:27:00Z bal 6.247.216 (96,95%, gap 196.608), cặp cuối −196.608 kB/min.
- **Vấn đề: mẫu cuối cách giờ chết 4.085 s (main) / 4.086 s (live)** vì lan dừng 01:27Z. Khung death: C2 repin 93,1 s = **0,023×** main (46,5 s = 0,011× live; thời gian mù gấp ~44–88 lần thời gian leo lại CEIL ở maxrise 253.464 kB/min), C3 ratio 95,576×/191,199×, C4 bound 43.632.608 (**677,12%** CEIL) / 43.838.416 (680,32%) — C2/C3/C4 đều KHÔNG ĐẠT, không chứng minh được KHÔNG GHIM. Ngược lại GHIM cần chứng minh ghìm tại/kề CEIL lúc chết: mẫu cuối 93,90%/96,95% đang tụt mạnh và cách chết hơn 1 giờ — không chứng minh được GHIM. Khung last+40 chỉ nói về 40 s sau mẫu cuối, không bao phủ 4.085 s mù. **Kết luận: KĐDK FINAL** (có mẫu, có CEIL thật, nhưng đuôi mù quá dài để kết luận either way). Pin boot hiện tại af33f0dc: 1 mẫu tại snapshot; T5-282 phán khi boot chết, phụ thuộc lan 281 ghi tới cuối đời boot.

## §3. E-247 — GIỮ 25 (VẪN MỞ, cận dưới trên quan sát)

- Chuẩn ghìm: run CEIL ≥10 mẫu (T5-270 §3), gộp chặt theo #200. **#271: 0 CEIL** — không ghìm. **#272: run duy nhất 3 mẫu cả hai sampler < 10** — không ghìm được chứng minh trên quan sát; tổng CEIL 3 mẫu không phải run ≥10, không tính thay.
- **Caveat:** đuôi mù #272 4.085 s (~68 mẫu không ghi) có thể chứa một run CEIL ≥10 mẫu mà không ai thấy; tương tự pin. **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; 25 là cận dưới trên phạm vi quan sát được (caveat đuôi mù #270 đợt trước vẫn đứng).

## §4. RAM-min 280 ĐẦY ĐỦ-trên-quan-sát + B2 #90 ĐẦY ĐỦ (đối chiếu T9-281 FULL280: KHỚP TUYỆT ĐỐI)

### §4a. RAM-min 280 = 209.376 main / 205.620 live (109/110: #271 74/75 + #272 35/35)
- **Main min 209.376 kB @00:00:19Z** (#271, bal 5.070.872 = 78,69% CEIL, load1 0,57) — **BẰNG snapshot LIVE 01:20Z của T9-280 và KHỚP T9-281 FULL280**. **Live min 205.620 kB @00:00:19Z** (#271, cùng bal/load1) — cũng bằng LIVE và khớp FULL280. Cả hai min rơi trên #271, không phải mẫu CEIL (CEIL chỉ trên #272).
- Main n=109: maxavail 2.423.084 @23:46:19Z (38,51% GUARD); mean 1.298.102,3; ≥1MiB 71; <512k 7; <300k 1; CEIL 3; load1max 14,60; maxgap 96 s (khe reboot 00:51:24Z→00:53:00Z). Live n=110: maxavail 2.423.280 @23:46:19Z (38,52% GUARD); mean 1.257.076,9; ≥1MiB 70; <512k 8; <300k 1; CEIL 3; load1max 13,72; maxgap 61 s.
- **Khoảng mù trong W280:** đầu mù 147 s main/148 s live (23:35:51Z→23:38:18Z/19Z, relaunch lan, khớp T9-280); khe reboot 96 s main/40 s live (theo timestamp mẫu); **đuôi mù 4.130 s main/4.131 s live** (01:27:01Z/00Z → 02:35:51Z — lan dừng giữa đời #272, gồm 4.085 s cuối đời #272 + 45 s đầu boot hiện tại + 6 s cuối cửa). Tổng mù đầu+khe+đuôi ~4.373 s main/10.800 s (**~40,5%**) — số "đầy đủ" là đầy đủ trên mẫu quan sát được; min thật trong đuôi mù không biết được.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 280 = 205.620 kB, cách kỷ lục 48.660 kB; thấp hơn live 279 đúng 110.812 kB nhưng so sánh yếu vì 280 mù ~40,5% cửa).
- **Đối chiếu T9:** T9-280 LIVE 01:20Z (main 209.376/live 205.620, n=102/103, B2 317) bằng số đầy đủ về min/B2; T9-281 FULL280 (`round281-t9/t9-281-full280.out`, đọc trực tiếp) khớp T5 từng số headline (n/min/maxavail/mean/CEIL/B2/live98/birefnet) — FULL-vs-FULL.

### §4b. B2 #90 ĐẦY ĐỦ = 317 spike (bằng LIVE 317 của T9-280; spike cuối 00:54:38Z)
- **n=317** trong W280 (đầu 23:38:18Z load1 9,06; cuối 00:54:38Z load1 3,00; theo giờ 23: 100, 00: 217; theo boot #271: 305, #272: 12; load1max 14,60; sum=317) — **bằng đúng LIVE 317 snapshot 01:20Z của T9-280**, 0 spike ghi được sau 00:54:38Z. GATE-SUPPRESSED: 1 dòng mới trong 280 (count=1 @00:53:00Z, parent (o)-280 đã phán tổng 143 → 144), **tổng suppressed GIỮ 144** (cận dưới — suppressed bộ nhớ trước reboot #91 mất).
- **Đuôi mù B2:** cửa đóng 02:35:51Z, lan dừng 01:27Z — khoảng [01:27Z, 02:35:51Z) chắc chắn không watcher; 317 là đếm đầy đủ trên phạm vi quan sát được.

## §5. Live #98 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 10.858 + birefnet 280 0 WOULD-FIRE

- 110 mẫu live trong W280, max avail **2.423.280 kB @23:46:19Z = 38,52% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#98). Tổng live = **10.748 + 110 = 10.858**. Birefnet 280: 0 WOULD-FIRE (n=110, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat đuôi mù ~40,5% cửa như §4a. Khớp T9-281 FULL280 từng số.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-281 — CLEAR ở mọi lần ghi của T5
- Gate-check (16 marker: 8 thư mục × DECODE-MEASURING/W1-ACTIVE) trước TỪNG lần ghi, `exit 1` trong cùng lệnh: kit snapshot 02:37:38Z CLEAR; analyzer write/run 02:37:50Z CLEAR; xcheck 02:38:07Z CLEAR; LIMITS này: gate-check ngay trước ghi CLEAR. Không lần ghi nào của T5-281 nằm trong cửa DECODE/W1 theo marker. Nếu DECODE-281 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập + đối chiếu T9
1. Analyzer `round281-t5/t5-281-analyze.py` (exit 0, output `t5-281-analyze.out`): parse snapshot thô, pin C1–C4 + runs #271/#272 cả hai sampler, RAM/B2/live/birefnet/E-247/replay. 2. Xcheck `t5-281-xcheck.txt` (awk/grep): main/live n=109/110 min 209.376@00:00:19Z/205.620@00:00:19Z CEIL 3/3, mẫu #271 74/75, #272 35/35, B2 317, replay #271 79 poll (70 FULL), #272 0 dòng, GATE-SUPPRESSED 9 dòng — khớp analyzer từng số. 3. Đối chiếu T9-281 FULL280 + T9-280 LIVE: khớp tuyệt đối (§4).
- Kiểm tay: 100+217 = 317 ✓; 305+12 = 317 ✓; 10.748 + 110 = 10.858 ✓; 4.130/10.800 = 38,2% ✓; 205.620 − 156.960 = 48.660 ✓; 316.432 − 205.620 = 110.812 ✓; #272 sống 02:35:06 − 00:51:41 = 6.205 s ✓; đuôi mù pin #272 02:35:06 − 01:27:01 = 4.085 s ✓.

### §6c. Đính chính / ghi nhận
1. **Lan 280 dừng 01:27Z giữa đời boot #272** — sampler main/live dừng trong 1 s, boot sống tiếp 4.085 s. Đây là lần thứ ba lan dừng giữa đời boot còn sống (277, 279, 280) dù lan 280 đã launch setsid/nohup tách session (T9-280 §9) — nguyên nhân nằm ngoài session lane. Hệ quả: pin #272 chỉ KĐDK được, RAM/B2/live/E-247 280 đều là cận trên quan sát với ~40,5% cửa mù. Đề xuất parent/T9 giữ nguyên: cơ chế giữ/relaunch lan giữa hai đợt.
2. **Replay #272 mù toàn bộ không phải do lan dừng** mà do không watcher nào được spawn sau reboot giữa đợt #91 (T56-280 nộp trước reboot). Đề xuất: lane T56/T9 relaunch watcher khi phát hiện reboot giữa đợt, như lan sampler đã relaunch 00:53:00Z.
3. **Mẫu live cuối #271 timestamp 00:52:20Z sau btime #272 39 s** — ghi nhận lệch đồng hồ/boot như T9-280; khung death pin dùng main (đuôi 17 s), live chỉ dùng last+40.
4. **Snapshot đóng băng lúc 02:37:38Z** — log dùng chung đã append mẫu boot hiện tại (1 mẫu af33f0dc lúc 02:37:27Z, trong snapshot nhưng ngoài W280); mọi số trong LIMITS này tính trên snapshot kit, cửa W280 đóng 02:35:51Z.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-282 / T9-281
- **Pin #271 = KHÔNG GHIM FINAL (0 CEIL, C4 81,91%); pin #272 = KĐDK FINAL (CEIL 3/3 run 3, đuôi mù 4.085 s). Replay #271 = FULL FINAL (1.569/269, poll0 exit 0); Replay #272 = KHÔNG QUAN SÁT FINAL (0 poll, không watcher); FULL tích lũy 25 → 26, chuỗi 0 → 1, #272 KQS đề xuất GIỮ 1 (parent quyết). E-247 GIỮ 25** (caveat đuôi mù #272; VẪN MỞ). **RAM-min 280 ĐẦY ĐỦ-trên-quan-sát 209.376/205.620 (109/110) — KHÔNG KỶ LỤC**, khớp T9-281 FULL280 tuyệt đối, mù ~40,5% cửa. **B2 #90 ĐẦY ĐỦ 317** (suppressed tổng GIỮ 144). **Live #98 KHÔNG ĐẠT, tổng 10.858. Birefnet 280 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay boot hiện tại af33f0dc (khả năng #273): T5-282 phán khi boot chết (cần lan 281 ghi tới cuối đời boot + watcher gen 39 của T56-281). POSTBOOT #271 FINAL + #272 quan sát: T56-281. Boot hiện tại af33f0dc (02:35:06Z), reboot ngay trước đợt mở — parent phán THẬT/KHÔNG + số thứ tự.
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-281 không stage gì ngoài 3 cờ của lane.**

### §7b. Trạng thái nộp — trước FREEZE ~04:35:51Z
- [x] Kit `round281-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay280 (02:37:38Z, gate CLEAR).
- [x] LIMITS → `docs/PHASE9_ROUND281_T5_LIMITS.md` (gate-check ngay trước ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND281_T5_LIMITS.md.done`, gate-check lại trước khi tạo); paths `~/workspace/repo-1-push/paths-loop/phase9-round281-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check lại trước khi ghi).
