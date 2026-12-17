# PHASE9_ROUND284_T5_LIMITS.md — T5-284 (pin #277 KĐDK-chưa-CEIL FINAL + pin #278 KĐDK-chưa-CEIL FINAL-trên-quan-sát + Replay #277 FAIL/KHÔNG FULL FINAL-trên-quan-sát + #278 FULL FINAL-trên-quan-sát + RAM-min 283 182.456/255.316 + E-247 GIỮ 25)

> **T5-284 — pin #277 = KĐDK-chưa-CEIL FINAL (25/25 mẫu, 0 CEIL, mẫu trước chết 09:00:35Z bal 6.060.036 = 94,04% CEIL cách chết 38 s, C2 death 2,637×/C4 death 99,47% ĐẠT nhưng C4 death+40 = 105,18% KHÔNG ĐẠT — không đủ chuẩn KHÔNG GHIM mọi khung; mẫu nhãn boot cũ 09:01:35Z sau giờ chết là daemon-append sau resume) + pin #278 = KĐDK-chưa-CEIL FINAL-trên-quan-sát (85/85 mẫu, 0 CEIL, maxbal 89,00%, mẫu cuối 10:26:24Z cách chết 4.025 s vì lan dừng giữa đời boot lần thứ sáu — C2 death 0,037×) + Replay #277 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (gen 43, 12 poll dpkg đứng yên 2/gst_sys 0 tới 08:43:34Z, log bị nuốt trong DECODE, mù 1.059 s tới giờ chết 09:01:13Z) + Replay #278 = FULL FINAL-trên-quan-sát (gen 44, REPLAY_DONE 09:28:30Z dpkg 1.569/gst_sys 269, poll0 exit 0, 94/94 poll FULL tới 10:26:21Z) — FULL tích lũy đề xuất 28 → 29, chuỗi đề xuất 0 → 1 (parent quyết) + RAM-min 283 ĐẦY ĐỦ-trên-quan-sát = 182.456 main / 255.316 live (110/110; đuôi mù 4.167/4.170 s ≈ 38,6% cửa W283) + B2 #93 ĐẦY ĐỦ-trên-quan-sát = 415 + live #101 ĐẦY ĐỦ-trên-quan-sát KHÔNG ĐẠT (tổng 11.195) + birefnet 283 0 WOULD-FIRE + E-247 GIỮ 25 (0 CEIL cả hai boot trên quan sát; caveat đuôi mù #278).**
> Đợt mở 11:35:51Z 12/12/2026; FREEZE ~13:35:51Z; hạn cứng 14:35:51Z. **Boot hiện tại 397c96f1** (btime 11:33:29Z, boot_id `397c96f1-ff17-4079-bb4c-c9fa08d296e1` — kiểm trực tiếp lúc mở 11:36:31Z; khả năng #279/reboot #98, #278 chết, parent phán). 0 mẫu boot=397c96f1 trong cả hai sampler tại snapshot 11:37:14Z.
> Neo aggregate 283 §14.2 (f): Replay #275 KHÔNG FULL FINAL, #276 FAIL/KHÔNG FULL FINAL-trên-quan-sát — FULL tích lũy GIỮ 28, chuỗi 3 → 0; pin #275 KHÔNG GHIM FINAL, pin #276 KĐDK FINAL-có-CEIL; E-247 GIỮ 25; RAM-min 282 204.612/212.208 (119/119); B2 #92 391; live #100 KHÔNG ĐẠT tổng 11.085; birefnet FIRE GIỮ 2. (q) giao T5-284: pin/Replay #277/#278 + RAM-min 283.
> **Gate:** MỌI ghi file của T5-284 (kit snapshot 11:37:14Z, analyzer 11:37:25Z/11:37:32Z, xcheck 11:37:48Z, LIMITS này, .done, paths) đều qua gate-check DECODE/W1 (marker DECODE-MEASURING + W1-ACTIVE tại repo-1 + hidden_files root + round284-t4 + round283-t4 + round282-t4 + round281-t4 + round280-t4 + round279-t4 + round278-t4 + round277-t4) với `exit 1` THẬT SỰ trong cùng lệnh ghi. Marker vắng ở mọi lần kiểm tới lúc nộp (§6a).

## §0. Bối cảnh + boot + hằng số

- **Boot #277** (btime 08:34:59Z, `fbb07eeb-e9ab-4a32-a2ce-990f4c2b60b8`): CHẾT 09:01:13Z (reboot #97 THẬT, aggregate 283 §14.2 (b)), sống 1.574 s. **Boot #278** (btime 09:01:13Z, `0fdc00b1-e4ce-4088-a870-7e18e816632d`): CHẾT 11:33:29Z (btime boot hiện tại), sống 9.136 s. **Boot hiện tại 397c96f1**: btime 11:33:29Z, 142 s trước đợt mở; 0 mẫu tại snapshot.
- **Lan 283 dừng ~10:26Z giữa đời boot #278, không phải do reboot:** sampler main mẫu cuối 10:26:24Z / live 10:26:21Z / watcher replay poll cuối 10:26:21Z, trong khi #278 sống tiếp tới 11:33:29Z (4.025 s sau khi lan dừng). Cùng lớp lan dừng giữa đời boot còn sống đợt 277, 279, 280, 281, 282 — **lần thứ sáu**; nguyên nhân chưa xác minh được từ log T5 kiểm. Thời điểm dừng gần FREEZE-283 (~10:35:51Z) nhưng trước đó ~9,5 phút; T5 không có bằng chứng cơ chế nối hai việc.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W283 = [08:35:51Z, 11:35:51Z). Khung tail pin: death = btime kế − last; last+40 bảo thủ; death+40.

## §1. Replay — #277 FAIL/KHÔNG FULL FINAL-trên-quan-sát + #278 FULL FINAL-trên-quan-sát

### §1a. Replay #277 = FAIL/KHÔNG FULL — PHÁN FINAL-trên-quan-sát (chết 09:01:13Z)
- **Gen 43** (pid 7582, spawn 08:38:00Z trên #277, log `round283-t56/replay-watch-283.log`): init dpkg 2/cache 0/lists 5/gst_sys 0. **12 poll ghi được (08:38:00Z–08:43:34Z), dpkg_lines đứng yên 2 mọi poll, gst_sys 0, apt/dpkg rỗng** — replay không khởi động trên quan sát. Poll sau 08:43:34Z bị nuốt trong cửa DECODE (marker; T56-283 ghi nhận), watcher chết theo reboot #97 giữa DECODE 09:01:13Z; mù **1.059 s** từ poll cuối tới giờ chết. Không REPLAY_DONE, không poll0, không STALL-OBSERVED ghi được (boot chỉ sống 1.574 s, quan sát ghi được 5,5 phút).
- **Kết luận: Replay #277 = FAIL/KHÔNG FULL FINAL-trên-quan-sát** (tiền lệ #270/#276 FAIL FINAL-trên-quan-sát; khớp aggregate 283 §14.2 (g): "#277 = KHÔNG PASS FINAL"). Không tính FULL.

### §1b. Replay #278 = FULL — PHÁN FINAL-trên-quan-sát (chết 11:33:29Z)
- **Gen 44** (pid 15563, spawn 09:28:30Z trên #278 sau GO): init dpkg 1.569/cache 180/lists 37/gst_sys 269 (replay đã hoàn tất trên boot trước khi watcher spawn — init_mtime 09:06:57Z). **REPLAY_DONE 09:28:30Z: dpkg_lines=1.569, gst_sys=269; postboot poll0 exit=0** (09:28:31Z). **94 poll ghi được, cả 94 dpkg_lines=1.569/gst_sys=269** (09:28:30Z–10:26:21Z); 3 W1-SKIP-SUMMARY (7+8+7 dòng bị nuốt trong cửa W1). Poll cuối 10:26:21Z — watcher dừng cùng lan ~10:26Z, mù 4.028 s tới giờ chết, nhưng trạng thái FULL đã đạt và giữ nguyên suốt 94 poll quan sát được.
- **Kết luận: Replay #278 = FULL FINAL-trên-quan-sát** (tiền lệ #274 FULL FINAL-trên-quan-sát; khớp aggregate 283 §14.2 (g): "#278 = PASS QUAN SÁT" — nay boot đã chết nên phán FINAL-trên-quan-sát).

### §1c. Đếm FULL — đề xuất (parent quyết)
- Tích lũy đề xuất **28 → 29** (#277 FAIL +0, #278 FULL +1). Chuỗi liên tiếp đề xuất: gãy về 0 ở #275/#276 (§14.2-283 (f)) → #277 FAIL giữ 0 → #278 FULL **0 → 1**.

## §2. Pin #277 KĐDK-chưa-CEIL FINAL + pin #278 KĐDK-chưa-CEIL FINAL-trên-quan-sát

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (cần ≥1×); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

### §2a. Pin #277 = KĐDK-chưa-CEIL — PHÁN FINAL (chết 09:01:13Z)
- 25 mẫu/sampler (08:37:34Z–09:01:35Z main / –09:01:34Z live), **0 CEIL cả hai sampler, runs []**, maxbal 6.163.892 (95,66% CEIL) cả hai, ≥6M: 2/2, maxgap 61/60 s, maxrise 229.836 kB/min. **Mẫu cuối trước giờ chết: main 09:00:35Z bal 6.060.036 (94,04%, gap 383.788, avail 757.148), 38 s trước giờ chết**, cặp cuối +114.368 kB/min đang leo; live 09:00:34Z cùng bal (avail 743.624), đuôi 39 s. Mẫu nhãn boot=fbb07eeb lúc 09:01:35Z/09:01:34Z (bal 6.163.892) nằm SAU giờ chết 09:01:13Z — daemon-append sau resume reboot, caveat §6c, không dùng làm mẫu cuối trước chết (nếu dùng, tail âm và bal còn sát CEIL hơn — không đổi verdict).
- Khung death (đuôi 38 s main, mẫu trước chết): repin 100,2 s, C2 **2,637×**, C4 bound 6.409.636 (**99,47%** CEIL) — ĐẠT cả hai nhưng C4 chỉ cách CEIL 0,53%. Khung death+40 (đuôi 78 s): C2 1,284× ĐẠT, C4 bound 105,18% CEIL **KHÔNG ĐẠT**. **Kết luận: KĐDK-chưa-CEIL FINAL** — balloon chưa chạm CEIL trên quan sát (không chứng minh được GHIM), nhưng leo sát CEIL lúc chết và khung bảo thủ death+40 vượt CEIL nên không đủ chuẩn KHÔNG GHIM mọi khung (khác #275 KHÔNG GHIM với C4 death 81,81%; cùng lớp #274 KĐDK-chưa-từng-CEIL-trên-quan-sát, nay FINAL vì mẫu cuối cách chết chỉ 38 s).

### §2b. Pin #278 = KĐDK-chưa-CEIL — PHÁN FINAL-trên-quan-sát (chết 11:33:29Z)
- 85 mẫu/sampler (09:02:20Z–10:26:24Z main / –10:26:21Z live), **0 CEIL cả hai sampler, runs []**, maxbal 5.734.736 (89,00% CEIL) cả hai, ≥6M: 0/0, maxgap 61 s cả hai, maxrise 348.116 kB/min. Mẫu cuối main 10:26:24Z bal 5.572.080 (86,47%, gap 871.744, avail 1.197.700), cặp cuối +158.544 kB/min đang leo; live mẫu cuối 10:26:21Z cùng bal (avail 1.150.012).
- **Vấn đề: mẫu cuối cách giờ chết 4.025 s (main) / 4.028 s (live)** vì lan dừng ~10:26Z giữa đời boot. Khung death: C2 repin 150,3 s = **0,037×**, C4 bound 661,13% CEIL — KHÔNG GHIM bị bác vì đuôi mù quá dài (balloon hoàn toàn có thể leo tới CEIL trong 67 phút mù; repin chỉ cần 150 s). GHIM cũng không chứng minh được (0 CEIL trên quan sát, maxbal 89,00%). Khung last+40 ĐẠT (C2 3,756×, C4 92,18%) nhưng không cứu được khung death. **Kết luận: KĐDK-chưa-CEIL FINAL-trên-quan-sát.** Pin boot hiện tại 397c96f1: 0 mẫu tại snapshot; T5-285 phán khi boot chết, phụ thuộc lan 284 relaunch và ghi tới cuối đời boot.

## §3. E-247 — GIỮ 25 (VẪN MỞ, cận dưới trên quan sát)

- Chuẩn ghìm: run CEIL ≥10 mẫu, gộp chặt theo #200. **#277: 0 CEIL** (maxbal 95,66% gồm mẫu sau chết; 94,04% trước chết) — không ghìm trên quan sát, mẫu cuối cách chết 38 s nên caveat đuôi mù nhỏ. **#278: 0 CEIL, maxbal 89,00%** — không ghìm trên quan sát.
- **Caveat:** đuôi mù #278 4.025 s (~67 mẫu không ghi) hoàn toàn có thể chứa một run CEIL ≥10 mẫu; caveat đuôi mù #270/#272/#274/#276 vẫn đứng. **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; 25 là cận dưới trên phạm vi quan sát được.

## §4. RAM-min 283 ĐẦY ĐỦ-trên-quan-sát + B2 #93 ĐẦY ĐỦ-trên-quan-sát

### §4a. RAM-min 283 = 182.456 main / 255.316 live (110/110: #277 25/25 + #278 85/85)
- **Main min 182.456 kB @09:19:20Z** (#278, bal 5.475.180 = 84,97% CEIL, load1 2,49). **Live min 255.316 kB @09:19:20Z** (#278, cùng bal/load). Min cả hai rơi trong #278, không phải mẫu cuối; min thật trong đuôi mù không biết được.
- Main n=110: maxavail 3.319.440 @10:14:24Z (52,76% GUARD); mean 1.403.520,8; ≥1MiB 76; <512k 5; <300k 1; CEIL 0; load1max 9,74; maxgap 61 s. Live n=110: maxavail 3.325.480 @10:14:21Z (52,86% GUARD); mean 1.404.383,6; ≥1MiB 77; <512k 4; <300k 1; CEIL 0; load1max 9,74; maxgap 61 s.
- **Khoảng mù trong W283:** đầu mù 103 s cả hai (08:35:51Z→08:37:34Z, relaunch lan); khe reboot 45 s theo timestamp mẫu (09:01:35Z→09:02:20Z, gồm mẫu daemon-append sau chết); **đuôi mù 4.167 s main/4.170 s live** (10:26:24Z/10:26:21Z → 11:35:51Z — lan dừng giữa đời #278, gồm 4.025/4.028 s cuối đời #278 + 142 s đầu boot hiện tại). Tổng mù đầu+đuôi ~4.270 s/10.800 s (**~39,5%**) — số "đầy đủ" là đầy đủ trên mẫu quan sát được.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 283 = 255.316 kB, cách kỷ lục 98.356 kB).

### §4b. B2 #93 ĐẦY ĐỦ-trên-quan-sát = 415 spike (spike cuối 09:58:20Z)
- **n=415** trong W283 (đầu 08:37:34Z load1 5,48 boot fbb07eeb; cuối 09:58:20Z load1 3,08 boot 0fdc00b1; theo giờ 08: 155, 09: 260; theo boot #277: 155, #278: 260; load1max 9,88; sum=415). GATE-SUPPRESSED: 0 dòng mới trong 283 (dòng cuối vẫn 00:53:00Z count=1 của đợt 280; tổng 9 dòng trong log), **tổng suppressed GIỮ 144** (cận dưới).
- **Đuôi mù B2:** cửa đóng 11:35:51Z, lan dừng ~10:26Z — khoảng [10:26Z, 11:35:51Z) chắc chắn không watcher; 415 là đếm đầy đủ trên phạm vi quan sát được. Spike cuối 09:58:20Z, trước khi lan dừng ~28 phút.

## §5. Live #101 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 11.195 + birefnet 283 0 WOULD-FIRE

- 110 mẫu live trong W283, max avail **3.325.480 kB @10:14:21Z = 52,86% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#101). Tổng live = **11.085 + 110 = 11.195**. Birefnet 283: 0 WOULD-FIRE (n=110, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat đuôi mù ~39,5% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-284 — CLEAR ở mọi lần ghi của T5
- Gate-check (20 marker: 10 thư mục × DECODE-MEASURING/W1-ACTIVE) trước TỪNG lần ghi, `exit 1` trong cùng lệnh: kit snapshot 11:37:14Z CLEAR; analyzer write/run 11:37:25Z + sửa/rerun 11:37:32Z CLEAR; xcheck 11:37:48Z CLEAR; LIMITS này: gate-check ngay trước ghi CLEAR (giờ trong log lệnh ghi). Không lần ghi nào của T5-284 nằm trong cửa DECODE/W1 theo marker. Nếu DECODE-284 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập
1. Analyzer `round284-t5/t5-284-analyze.py` (exit 0, output `t5-284-analyze.out`): parse snapshot thô, pin C1–C4 + runs #277/#278 cả hai sampler, RAM/B2/live/birefnet/E-247/replay. 2. Xcheck `t5-284-xcheck.txt` (awk/grep/python tay): main/live n=110/110 min 182.456@09:19:20Z/255.316@09:19:20Z maxavail 3.319.440/3.325.480 CEIL 0/0, mẫu #277 25, #278 85, B2 415, replay #277 12 poll, #278 94 poll, khung pin #277 trước chết C2 2,637×/C4 99,47%/105,18% — khớp analyzer từng số.
- Kiểm tay: 155+260 = 415 ✓; 25+85 = 110 ✓; 11.085 + 110 = 11.195 ✓; 4.167/10.800 = 38,6% ✓; (103+4.167)/10.800 = 39,5% ✓; 255.316 − 156.960 = 98.356 ✓; #277 sống 09:01:13 − 08:34:59 = 1.574 s ✓; #278 sống 11:33:29 − 09:01:13 = 9.136 s ✓; đuôi mù pin #278 11:33:29 − 10:26:24 = 4.025 s ✓; mù Replay #277 09:01:13 − 08:43:34 = 1.059 s ✓.

### §6c. Đính chính / ghi nhận
1. **Lan 283 dừng ~10:26Z giữa đời boot #278 — lần thứ sáu** lan dừng giữa đời boot còn sống (277, 279, 280, 281, 282, 283), cả sampler main/live lẫn watcher replay gen 44 dừng trong cùng ~3 s. Hệ quả: pin #278 chỉ KĐDK được dù 0 CEIL/maxbal 89,00%, RAM/B2/live/E-247 283 đều là cận trên quan sát với ~39,5% cửa mù, và boot hiện tại 397c96f1 chưa có mẫu nào tại snapshot 11:37:14Z. Cơ chế giữ/relaunch lan giữa hai đợt vẫn là nợ đo lường lớn nhất — sáu đợt liên tiếp mất ~34–42% cửa. (Replay #278 không thiệt vì FULL đã đạt trước khi lan dừng.)
2. **Pin #277 sát CEIL lúc chết:** mẫu trước chết 94,04% CEIL đang leo +114.368 kB/min, C4 death 99,47% — gần nhất trong các boot KHÔNG/KĐDK gần đây; mẫu daemon-append sau chết (95,66%) cho thấy balloon còn leo tiếp sau resume. Không đủ chuẩn KHÔNG GHIM (death+40 vượt), không chứng minh GHIM (chưa chạm CEIL).
3. **Replay #277 chỉ 12 poll ghi được** — phần còn lại bị nuốt trong DECODE rồi watcher chết theo reboot; FAIL phán trên quan sát + hậu tố "-trên-quan-sát", khác #272 KHÔNG QUAN SÁT (0 poll).
4. **Snapshot đóng băng lúc 11:37:14Z** — log dùng chung chưa có mẫu boot hiện tại; mọi số tính trên snapshot kit, cửa W283 đóng 11:35:51Z.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-285 / T9-284
- **Pin #277 = KĐDK-chưa-CEIL FINAL (0 CEIL, C4 death 99,47%, death+40 105,18%); pin #278 = KĐDK-chưa-CEIL FINAL-trên-quan-sát (0 CEIL, maxbal 89,00%, đuôi mù 4.025 s). Replay #277 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (12 poll dpkg 2, mù 1.059 s); Replay #278 = FULL FINAL-trên-quan-sát (REPLAY_DONE 1.569/269, poll0 exit 0, 94 poll FULL); FULL tích lũy đề xuất 28 → 29, chuỗi đề xuất 0 → 1 (parent quyết). E-247 GIỮ 25** (0 CEIL cả hai boot; caveat đuôi mù #278; VẪN MỞ). **RAM-min 283 ĐẦY ĐỦ-trên-quan-sát 182.456/255.316 (110/110) — KHÔNG KỶ LỤC**, mù ~39,5% cửa. **B2 #93 ĐẦY ĐỦ-trên-quan-sát 415** (suppressed tổng GIỮ 144). **Live #101 KHÔNG ĐẠT, tổng 11.195. Birefnet 283 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay boot hiện tại 397c96f1 (khả năng #279): T5-285 phán khi boot chết (cần lan 284 relaunch trên boot sống + ghi tới cuối đời boot + watcher gen 45 của T56-284). POSTBOOT #278 FINAL + boot mới quan sát: T56-284. Boot hiện tại 397c96f1 (11:33:29Z), reboot 142 s trước đợt mở — parent phán THẬT/KHÔNG + số thứ tự (#98?).
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-284 không stage gì ngoài 3 cờ của lane.**

### §7b. Trạng thái nộp — trước FREEZE ~13:35:51Z
- [x] Kit `round284-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay283 (11:37:14Z, gate CLEAR).
- [x] LIMITS → `docs/PHASE9_ROUND284_T5_LIMITS.md` (gate-check ngay trước ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND284_T5_LIMITS.md.done`, gate-check lại trước khi tạo); paths `~/workspace/repo-1-push/paths-loop/phase9-round284-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check lại trước khi ghi).
