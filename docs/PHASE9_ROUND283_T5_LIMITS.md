# PHASE9_ROUND283_T5_LIMITS.md — T5-283 (pin #275 KHÔNG GHIM FINAL + pin #276 KĐDK FINAL-có-CEIL + Replay #275 KHÔNG FULL FINAL + #276 FAIL/KHÔNG FULL FINAL-trên-quan-sát + RAM-min 282 204.612/212.208 + E-247 GIỮ 25)

> **T5-283 — pin #275 = KHÔNG GHIM FINAL (86/86 mẫu, 0 CEIL, maxbal 85,79% CEIL, mẫu cuối 80,67% cách chết 8/12 s; C2 31,828×/21,219×, C4 bound 81,81%/82,38% — ĐẠT mọi khung kể cả death+40) + pin #276 = KĐDK FINAL-có-CEIL (33/33 mẫu, 7 CEIL cả hai sampler, runs 2/1/3/1, mẫu cuối ĐÚNG CEIL 6.443.824 đang leo +54.904 kB/min, lan dừng 07:35:42Z, đuôi mù 3.557/3.558 s tới giờ chết — không chứng minh được GHIM lúc chết, cũng không chứng minh được KHÔNG GHIM) + Replay #275 = KHÔNG FULL FINAL (gen 41, REPLAY_DONE 06:59:34Z nhưng dpkg 1.751/gst_sys 110 ≠ chuẩn FULL 1.569/269, poll0 exit 1 — thiếu gói GST như aggregate 282 §14.2 (g)) + Replay #276 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (gen 42, 64 poll dpkg đứng yên 2/gst_sys 0, STALL-OBSERVED 07:17:38Z, watcher dừng 07:35:41Z, mù 3.558 s tới giờ chết) — FULL tích lũy đề xuất GIỮ 28, chuỗi đề xuất 3 → 0 (parent quyết, §1c) + RAM-min 282 ĐẦY ĐỦ-trên-quan-sát = 204.612 main / 212.208 live (119/119; đuôi mù 3.609/3.610 s ≈ 33,4% cửa W282 vì lan dừng ~07:35Z giữa đời boot #276) + B2 #92 ĐẦY ĐỦ-trên-quan-sát = 391 + live #100 ĐẦY ĐỦ-trên-quan-sát KHÔNG ĐẠT (tổng 11.085) + birefnet 282 0 WOULD-FIRE + E-247 GIỮ 25 (run CEIL dài nhất #276 = 3 < 10 trên quan sát; caveat đuôi mù #276 — 25 là cận dưới trên quan sát).**
> Đợt mở 08:35:51Z 12/12/2026; FREEZE ~10:35:51Z; hạn cứng 11:35:51Z. **Boot hiện tại fbb07eeb** (btime 08:34:59Z, boot_id `fbb07eeb-e9ab-4a32-a2ce-990f4c2b60b8` — kiểm trực tiếp boot_id + uptime -s lúc mở 08:36:24Z; số thứ tự khả năng #277/reboot #96, parent phán). Reboot #276→fbb07eeb xảy ra 52 s trước khi đợt mở.
> Neo aggregate 282 §14.2 (f): Replay #274 FULL FINAL-trên-quan-sát, #273 FULL trên quan sát — FULL tích lũy 26 → 28, chuỗi 1 → 3; pin #273 KHÔNG GHIM FINAL, pin #274 KĐDK FINAL; E-247 GIỮ 25; RAM-min 281 501.192/544.476 (107/108); B2 #91 379; live #99 KHÔNG ĐẠT tổng 10.966; birefnet FIRE GIỮ 2. (q) giao T5-283: pin/Replay #275/#276 + RAM-min 282; (q) parent-282 = 97.
> **Gate:** MỌI ghi file của T5-283 (kit snapshot 08:37:05Z, analyzer, xcheck, LIMITS này, .done, paths) đều qua gate-check DECODE/W1 (marker DECODE-MEASURING + W1-ACTIVE tại repo-1 + hidden_files root + round283-t4 + round282-t4 + round281-t4 + round280-t4 + round279-t4 + round278-t4 + round277-t4) với `exit 1` THẬT SỰ trong cùng lệnh ghi/kiểm ngay trước ghi. Marker vắng ở mọi lần kiểm tới lúc nộp (xem §6a). Không ghi tay trong cửa DECODE.

## §0. Bối cảnh + boot + hằng số

- **Boot #275** (btime 05:30:43Z, `7b13ed33-1a54-44d1-8d40-53171bbbfcc9`): CHẾT 07:02:22Z (reboot #95 THẬT, aggregate 282 §14.2 (b)), sống 5.499 s. **Boot #276** (btime 07:02:22Z, `a2b16c9f-2e48-4875-851f-0de3c0677af5`): CHẾT 08:34:59Z (btime boot hiện tại), sống 5.557 s. **Boot hiện tại fbb07eeb**: btime 08:34:59Z; 0 mẫu boot=fbb07eeb trong cả hai sampler tại snapshot 08:37:05Z (lan 282 đã dừng từ ~07:35Z, chưa relaunch trên boot hiện tại tại thời điểm snapshot — việc của T9-283).
- **Lan 282 dừng ~07:35Z giữa đời boot #276, không phải do reboot:** sampler main mẫu cuối 07:35:42Z / live 07:35:41Z / watcher replay poll cuối 07:35:41Z, trong khi #276 sống tiếp tới 08:34:59Z. Cùng lớp sự kiện lan dừng giữa đời boot còn sống đợt 277 (16:41Z), 279 (22:30Z), 280 (01:27Z), 281 (04:26Z) — **lần thứ năm**; nguyên nhân chưa xác minh được từ log T5 kiểm. Thời điểm dừng trùng FREEZE-282 (~07:35:51Z) nhưng T5 không có bằng chứng cơ chế nào nối hai việc. Hệ quả: pin #276 đuôi mù 3.557 s, Replay #276 mù 3.558 s cuối đời, RAM/B2/live 282 đuôi mù ~33,4% cửa.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W282 = [05:35:51Z, 08:35:51Z). Khung tail pin: death = btime kế − last; last+40 bảo thủ; death+40.

## §1. Replay — #275 KHÔNG FULL FINAL + #276 FAIL/KHÔNG FULL FINAL-trên-quan-sát

### §1a. Replay #275 = KHÔNG FULL — PHÁN FINAL (boot chết 07:02:22Z)
- **Gen 41** (pid 7644, spawn 05:38:00Z trên #275, log `round282-t56/replay-watch-282.log`): init dpkg 2/cache 0/lists 3/gst_sys 0; dpkg leo qua 29 giá trị phân biệt 2 → … → 1.658/1.670/1.709/1.718/1.731/1.751. **REPLAY_DONE 06:59:34Z: dpkg_lines=1.751, gst_sys=110, cache=178, lists=37; postboot poll0 exit=1** ("REPLAY_DONE nhung postboot FAIL — KHONG ghi co"). Tổng **90 poll ghi được, 0 poll dpkg_lines=1.569**; 1 W1-SKIP-SUMMARY (80 dòng bị nuốt trong cửa W1, ghi 06:22:44Z). Poll cuối ghi nhãn boot=7b13ed33 lúc 07:03:05Z — 43 s SAU giờ chết 07:02:22Z (2 poll 07:02:35Z/07:03:05Z mang nhãn boot cũ sau reboot, giá trị không đổi 1.751/110; daemon-append sau resume, caveat §6c — không đổi verdict).
- **Kết luận: Replay #275 = KHÔNG FULL FINAL** — replay hoàn tất cơ học (REPLAY_DONE) nhưng trạng thái cuối 1.751/110 không phải chuẩn FULL 1.569/269 và poll0 exit 1 xác nhận thiếu gói (khớp aggregate 282 §14.2 (g): "POSTBOOT #275 = KHÔNG PASS FINAL (thiếu plugins-bad/ugly) — phân loại THIẾU-GÓI"). Không tính FULL.

### §1b. Replay #276 = FAIL/KHÔNG FULL — PHÁN FINAL-trên-quan-sát (boot chết 08:34:59Z)
- **Gen 42** (pid 3322, spawn 07:04:06Z trên #276): init dpkg 2/cache 0/lists 3/gst_sys 0. **64 poll, dpkg_lines đứng yên 2 ở mọi poll, gst_sys 0, cache 0, lists 3, apt/dpkg rỗng mọi poll** — replay không hề khởi động trên quan sát. **STALL-OBSERVED 07:17:38Z** (boot_age 916 s, frozen 849 s, monitor-only, không repair). Poll cuối 07:35:41Z — watcher dừng cùng lan ~07:35Z, mù **3.558 s** tới giờ chết 08:34:59Z. Không REPLAY_DONE, không poll0.
- **Kết luận: Replay #276 = FAIL/KHÔNG FULL FINAL-trên-quan-sát** — 64 poll/31,5 phút quan sát dpkg không nhúc nhích khỏi 2 kèm STALL-OBSERVED; đuôi mù 3.558 s ghi nhận bằng hậu tố "-trên-quan-sát" (tiền lệ #270 FAIL FINAL-trên-quan-sát). Khớp aggregate 282 §14.2 (g): "#276 = CHƯA PASS QUAN SÁT" — nay boot đã chết nên phán FINAL-trên-quan-sát. Không tính FULL.

### §1c. Đếm FULL — đề xuất (parent quyết)
- Tích lũy đề xuất **GIỮ 28** (#275 KHÔNG FULL +0, #276 FAIL +0). Chuỗi liên tiếp đề xuất: #273 FULL → #274 FULL (chuỗi 3 theo §14.2-282) → #275 KHÔNG FULL **gãy chuỗi 3 → 0**; #276 FAIL giữ 0. Nếu parent áp chuẩn khác cho #275 (REPLAY_DONE nhưng thiếu gói) thì tích lũy/chuỗi tính lại từ phán quyết đó; T5 trình theo chuẩn FULL 1.569/269 + poll0 exit 0 đã đứng các đợt trước.

## §2. Pin #275 KHÔNG GHIM FINAL + pin #276 KĐDK FINAL-có-CEIL

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (cần ≥1×); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

### §2a. Pin #275 = KHÔNG GHIM — PHÁN FINAL (chết 07:02:22Z)
- 86 mẫu/sampler (05:37:08Z–07:02:14Z main / –07:02:10Z live), **0 CEIL cả hai sampler, runs []**, maxbal 5.527.980 (85,79% CEIL) cả hai, ≥6M: 0/0, maxgap 61 s cả hai, maxrise 293.508 kB/min. Mẫu cuối main 07:02:14Z bal 5.198.240 (80,67%, gap 1.245.584, avail 1.417.888), 8 s trước giờ chết, cặp cuối −65.456 kB/min đang tụt; live mẫu cuối 07:02:10Z cùng bal (avail 884.436), đuôi 12 s.
- Khung death (đuôi 8 s main): C2 repin 254,6 s = **31,828×**, C3 burst cần 155.698,0 kB/s, ratio **0,059×**, C4 bound 5.271.840 (**81,81%** CEIL). Live death: C2 21,219×, C4 82,38%. Khung last+40 (C2 6,366×, C4 86,38%) và death+40 (main C2 5,305×, C4 87,52%; live C2 4,897×, C4 88,09%) cũng ĐẠT cả ba. **Kết luận: KHÔNG GHIM FINAL** — balloon không tới gần CEIL trong toàn bộ đời boot (mẫu cuối cách chết 8 s, bound bảo thủ nhất cách CEIL >11%).

### §2b. Pin #276 = KĐDK — PHÁN FINAL-có-CEIL (chết 08:34:59Z)
- 33 mẫu/sampler (07:03:41Z–07:35:42Z main / –07:35:41Z live), **7 CEIL cả hai sampler, runs [(2, 07:19:42–07:20:42), (1, 07:22:42), (3, 07:29:42–07:31:42), (1, 07:35:42)]** (live lệch −1 s), maxbal = CEIL 6.443.824 (100,00%) — **mẫu cuối chính là mẫu CEIL cả hai sampler**, ≥6M: 22/22, maxgap 61/60 s, maxrise 194.120 kB/min. Mẫu cuối main 07:35:42Z bal 6.443.824 (gap 0, avail 422.952), cặp cuối **+54.904 kB/min đang leo vào CEIL**; live mẫu cuối 07:35:41Z cùng bal (avail 447.348).
- **Vấn đề: mẫu cuối cách giờ chết 3.557 s (main) / 3.558 s (live)** vì lan dừng ~07:35Z, đúng lúc balloon chạm CEIL. KHÔNG GHIM bị bác ngay trên quan sát (đã chạm CEIL 7 mẫu, mẫu cuối tại CEIL — C2 = 0, C4 bound death 607,84%/607,98% CEIL). GHIM cần chứng minh ghìm tại/kề CEIL lúc chết: 3.557 s mù cuối đời không có dữ kiện nào — balloon có thể đã rời CEIL ngay sau mẫu cuối như các run 2/1/3 trước đó đều tự rời. **Kết luận: KĐDK FINAL-có-CEIL** (cùng lớp #272 KĐDK-có-CEIL; khác #274 KĐDK-chưa-từng-CEIL-trên-quan-sát). Pin boot hiện tại fbb07eeb: 0 mẫu tại snapshot; T5-284 phán khi boot chết, phụ thuộc lan 283 relaunch và ghi tới cuối đời boot.

## §3. E-247 — GIỮ 25 (VẪN MỞ, cận dưới trên quan sát)

- Chuẩn ghìm: run CEIL ≥10 mẫu (T5-270 §3), gộp chặt theo #200. **#275: 0 CEIL** — không ghìm. **#276: 7 CEIL, run dài nhất 3 mẫu** (07:29:42–07:31:42Z) — dưới chuẩn 10, không ghìm trên quan sát.
- **Caveat:** đuôi mù #276 3.557 s (~59 mẫu không ghi) bắt đầu đúng tại mẫu CEIL — hoàn toàn có thể chứa một run CEIL ≥10 mẫu mà không ai thấy; tương tự pin. **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; 25 là cận dưới trên phạm vi quan sát được (caveat đuôi mù #270/#272/#274 vẫn đứng).

## §4. RAM-min 282 ĐẦY ĐỦ-trên-quan-sát + B2 #92 ĐẦY ĐỦ-trên-quan-sát

### §4a. RAM-min 282 = 204.612 main / 212.208 live (119/119: #275 86/86 + #276 33/33)
- **Main min 204.612 kB @06:03:10Z** (#275, bal 5.079.180 = 78,82% CEIL, load1 4,80). **Live min 212.208 kB @06:03:09Z** (#275, bal 5.144.716 = 79,84% CEIL, load1 4,80). Min cả hai rơi trong #275, không phải mẫu cuối; min thật trong đuôi mù #276 không biết được.
- Main n=119: maxavail 2.738.020 @06:06:10Z (43,52% GUARD); mean 1.232.411,8; ≥1MiB 71; <512k 11; <300k 1; CEIL 7; load1max 11,18; maxgap 87 s (khe reboot 07:02:14Z→07:03:41Z). Live n=119: maxavail 2.736.108 @06:06:09Z (43,49% GUARD); mean 1.228.854,6; ≥1MiB 68; <512k 11; <300k 1; CEIL 7; load1max 11,18; maxgap 91 s.
- **Khoảng mù trong W282:** đầu mù 77 s cả hai (05:35:51Z→05:37:08Z, relaunch lan); khe reboot 87 s main/91 s live (theo timestamp mẫu); **đuôi mù 3.609 s main/3.610 s live** (07:35:42Z/07:35:41Z → 08:35:51Z — lan dừng giữa đời #276, gồm 3.557/3.558 s cuối đời #276 + 52 s đầu boot hiện tại). Tổng mù đầu+đuôi ~3.686 s/10.800 s (**~34,1%**) — số "đầy đủ" là đầy đủ trên mẫu quan sát được; min thật trong đuôi mù không biết được.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 282 = 212.208 kB, cách kỷ lục 55.248 kB; thấp hơn live 281 đúng 332.268 kB nhưng so sánh yếu vì cả hai cửa đều mù ~34–42%).

### §4b. B2 #92 ĐẦY ĐỦ-trên-quan-sát = 391 spike (spike cuối 07:04:01Z)
- **n=391** trong W282 (đầu 05:37:08Z load1 4,31 boot 7b13ed33; cuối 07:04:01Z load1 3,14 boot a2b16c9f; theo giờ 05: 158, 06: 226, 07: 7; theo boot #275: 386, #276: 5; load1max 12,12; sum=391). GATE-SUPPRESSED: 0 dòng mới trong 282 (dòng cuối vẫn 00:53:00Z count=1 của đợt 280; tổng 9 dòng trong log), **tổng suppressed GIỮ 144** (cận dưới — suppressed bộ nhớ trước reboot mất).
- **Đuôi mù B2:** cửa đóng 08:35:51Z, lan dừng ~07:35Z — khoảng [07:35Z, 08:35:51Z) chắc chắn không watcher; 391 là đếm đầy đủ trên phạm vi quan sát được. Spike cuối 07:04:01Z, trước khi lan dừng ~31 phút (load thấp trên #276 quan sát được).

## §5. Live #100 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 11.085 + birefnet 282 0 WOULD-FIRE

- 119 mẫu live trong W282, max avail **2.736.108 kB @06:06:09Z = 43,49% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#100). Tổng live = **10.966 + 119 = 11.085**. Birefnet 282: 0 WOULD-FIRE (n=119, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat đuôi mù ~34,1% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-283 — CLEAR ở mọi lần ghi của T5
- Gate-check (18 marker: 9 thư mục × DECODE-MEASURING/W1-ACTIVE) trước TỪNG lần ghi, `exit 1` trong cùng lệnh: kit snapshot 08:37:05Z CLEAR; analyzer write/run 08:37:13Z CLEAR; xcheck 08:37:26Z CLEAR; LIMITS này: gate-check ngay trước ghi CLEAR (giờ trong log lệnh ghi). Không lần ghi nào của T5-283 nằm trong cửa DECODE/W1 theo marker. Nếu DECODE-283 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập
1. Analyzer `round283-t5/t5-283-analyze.py` (exit 0, output `t5-283-analyze.out`): parse snapshot thô, pin C1–C4 + runs #275/#276 cả hai sampler, RAM/B2/live/birefnet/E-247/replay. 2. Xcheck `t5-283-xcheck.txt` (awk/grep): main/live n=119/119 min 204.612@06:03:10Z/212.208@06:03:09Z CEIL 7/7, mẫu #275 86/86, #276 33/33, B2 391, replay #275 90 poll, #276 64 poll, GATE-SUPPRESSED 9 dòng — khớp analyzer từng số.
- Kiểm tay: 158+226+7 = 391 ✓; 386+5 = 391 ✓; 86+33 = 119 ✓; 10.966 + 119 = 11.085 ✓; 3.609/10.800 = 33,4% ✓; 212.208 − 156.960 = 55.248 ✓; 544.476 − 212.208 = 332.268 ✓; #275 sống 07:02:22 − 05:30:43 = 5.499 s ✓; #276 sống 08:34:59 − 07:02:22 = 5.557 s ✓; đuôi mù pin #276 08:34:59 − 07:35:42 = 3.557 s ✓; mù Replay #276 08:34:59 − 07:35:41 = 3.558 s ✓.

### §6c. Đính chính / ghi nhận
1. **Lan 282 dừng ~07:35Z giữa đời boot #276 — lần thứ năm** lan dừng giữa đời boot còn sống (277, 279, 280, 281, 282), cả sampler main/live lẫn watcher replay gen 42 dừng trong cùng ~1 phút, trùng thời điểm FREEZE-282. Hệ quả: pin #276 chỉ KĐDK được dù mẫu cuối đúng CEIL, Replay #276 FINAL-trên-quan-sát với mù 3.558 s, RAM/B2/live/E-247 282 đều là cận trên quan sát với ~34,1% cửa mù, và boot hiện tại fbb07eeb chưa có mẫu nào tại snapshot 08:37:05Z. Đề xuất parent/T9 giữ nguyên và mạnh hơn: cơ chế giữ/relaunch lan giữa hai đợt là nợ đo lường lớn nhất hiện tại — năm đợt liên tiếp mất ~34–42% cửa.
2. **Replay #275 REPLAY_DONE ≠ FULL:** dpkg 1.751/gst_sys 110 + poll0 exit 1 (thiếu plugins-bad/ugly theo §14.2-282 (g)) — chuỗi FULL gãy ở #275 dù replay chạy hết cơ học. Hai poll nhãn boot=7b13ed33 sau giờ chết (07:02:35Z/07:03:05Z) là daemon-append sau resume reboot, giá trị không đổi, không ảnh hưởng verdict; đếm poll #275 = 90 gồm cả 2 poll này (88 poll trước giờ chết).
3. **Replay #276 dpkg đứng yên 2 suốt 64 poll** — replay không khởi động trên quan sát (apt rỗng mọi poll, STALL-OBSERVED monitor-only không repair). Đây là FAIL quan sát được, khác #272 KHÔNG QUAN SÁT (0 poll).
4. **Snapshot đóng băng lúc 08:37:05Z** — log dùng chung chưa có mẫu boot hiện tại; mọi số trong LIMITS này tính trên snapshot kit, cửa W282 đóng 08:35:51Z.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-284 / T9-283
- **Pin #275 = KHÔNG GHIM FINAL (0 CEIL, C4 81,81%); pin #276 = KĐDK FINAL-có-CEIL (7 CEIL, runs 2/1/3/1, mẫu cuối đúng CEIL, đuôi mù 3.557 s). Replay #275 = KHÔNG FULL FINAL (REPLAY_DONE 1.751/110, poll0 exit 1); Replay #276 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (64 poll dpkg 2, STALL, mù 3.558 s); FULL tích lũy đề xuất GIỮ 28, chuỗi đề xuất 3 → 0 (parent quyết). E-247 GIỮ 25** (run CEIL dài nhất 3 < 10; caveat đuôi mù #276; VẪN MỞ). **RAM-min 282 ĐẦY ĐỦ-trên-quan-sát 204.612/212.208 (119/119) — KHÔNG KỶ LỤC**, mù ~34,1% cửa. **B2 #92 ĐẦY ĐỦ-trên-quan-sát 391** (suppressed tổng GIỮ 144). **Live #100 KHÔNG ĐẠT, tổng 11.085. Birefnet 282 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay boot hiện tại fbb07eeb (khả năng #277): T5-284 phán khi boot chết (cần lan 283 relaunch trên boot sống + ghi tới cuối đời boot + watcher gen 43 của T56-283). POSTBOOT #276 FINAL + boot mới quan sát: T56-283. Boot hiện tại fbb07eeb (08:34:59Z), reboot 52 s trước đợt mở — parent phán THẬT/KHÔNG + số thứ tự (#96?).
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-283 không stage gì ngoài 3 cờ của lane.**

### §7b. Trạng thái nộp — trước FREEZE ~10:35:51Z
- [x] Kit `round283-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay282 (08:37:05Z, gate CLEAR).
- [x] LIMITS → `docs/PHASE9_ROUND283_T5_LIMITS.md` (gate-check ngay trước ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND283_T5_LIMITS.md.done`, gate-check lại trước khi tạo); paths `~/workspace/repo-1-push/paths-loop/phase9-round283-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check lại trước khi ghi).
