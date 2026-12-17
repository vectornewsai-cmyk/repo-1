# PHASE9_ROUND285_T5_LIMITS.md — T5-285 (pin #279 KĐDK-chưa-CEIL FINAL-trên-quan-sát + Replay #279 FULL FINAL-trên-quan-sát + RAM-min 284 368.140/228.240 + E-247 GIỮ 25)

> **T5-285 — pin #279 = KĐDK-chưa-CEIL FINAL-trên-quan-sát (103/103 mẫu, 0 CEIL, maxbal 90,49%, mẫu cuối 13:19:39Z cách chết 4.528 s vì lan dừng giữa đời boot lần thứ bảy — C2 death 0,028×) + Replay #279 = FULL FINAL-trên-quan-sát (gen 45, REPLAY_DONE 11:42:21Z dpkg 1.569/gst_sys 269, poll0 exit 0, 99/107 poll FULL tới 13:19:30Z) — FULL tích lũy đề xuất 29 → 30, chuỗi đề xuất 1 → 2 (parent quyết) + RAM-min 284 ĐẦY ĐỦ-trên-quan-sát = 368.140 main / 228.240 live (103/103; đuôi mù 4.572/4.576 s ≈ 42,3% cửa W284) + B2 #94 ĐẦY ĐỦ-trên-quan-sát = 371 + live #102 ĐẦY ĐỦ-trên-quan-sát KHÔNG ĐẠT (tổng 11.298) + birefnet 284 0 WOULD-FIRE + E-247 GIỮ 25 (0 CEIL trên quan sát; caveat đuôi mù #279).**
> Đợt mở 14:35:51Z 12/12/2026; FREEZE ~16:35:51Z; hạn cứng 17:35:51Z. **Boot hiện tại c5dd0fcf** (btime 14:35:07Z, boot_id `c5dd0fcf-b62f-4b89-b09b-fba0da6ea22f` — kiểm trực tiếp 14:36:23Z; khả năng #280/reboot #99, #279 chết, parent phán). 0 mẫu boot=c5dd0fcf trong cả hai sampler + 0 poll replay tại snapshot 14:36:44Z.
> Neo aggregate 284 §14.2 (f): Replay #277 FAIL/KHÔNG FULL FINAL-trên-quan-sát, #278 FULL FINAL-trên-quan-sát — FULL tích lũy 29, chuỗi 0 → 1; pin #277 KĐDK-chưa-CEIL FINAL, pin #278 KĐDK-chưa-CEIL FINAL-trên-quan-sát; E-247 GIỮ 25; RAM-min 283 182.456/255.316 (110/110); B2 #93 415; live #101 KHÔNG ĐẠT tổng 11.195; birefnet FIRE GIỮ 2; suppressed tổng 152. (q) giao T5-285: pin/Replay #279 + RAM-min 284.
> **Gate:** MỌI ghi file của T5-285 (kit snapshot 14:36:44Z, analyzer 14:36:49Z, xcheck 14:36:58Z, LIMITS này, .done, paths) đều qua gate-check DECODE/W1 (marker DECODE-MEASURING + W1-ACTIVE tại repo-1 + hidden_files root + round285-t4 + round284-t4 + round283-t4 + round282-t4 + round281-t4 + round280-t4 + round279-t4 + round278-t4) với `exit 1` THẬT SỰ trong cùng lệnh ghi. Marker vắng ở mọi lần kiểm tới lúc nộp (§6a).

## §0. Bối cảnh + boot + hằng số

- **Boot #279** (btime 11:33:29Z, `397c96f1-ff17-4079-bb4c-c9fa08d296e1`): CHẾT 14:35:07Z (btime boot hiện tại, khả năng reboot #99, parent phán), sống 10.898 s. **Boot hiện tại c5dd0fcf**: btime 14:35:07Z, 44 s trước đợt mở; 0 mẫu/0 poll tại snapshot.
- **Lan 284 dừng ~13:19Z giữa đời boot #279, không phải do reboot:** sampler main mẫu cuối 13:19:39Z / live 13:19:35Z / watcher replay poll cuối 13:19:30Z, trong khi #279 sống tiếp tới 14:35:07Z (4.528 s sau khi lan dừng). Cùng lớp lan dừng giữa đời boot còn sống đợt 277, 279, 280, 281, 282, 283 — **lần thứ bảy**; nguyên nhân chưa xác minh được từ log T5 kiểm. Thời điểm dừng trước FREEZE-284 (~13:35:51Z) ~16 phút; T5 không có bằng chứng cơ chế nối hai việc.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W284 = [11:35:51Z, 14:35:51Z). Khung tail pin: death = btime kế − last; last+40 bảo thủ; death+40.

## §1. Replay — #279 FULL FINAL-trên-quan-sát + #280 quan sát

### §1a. Replay #279 = FULL — PHÁN FINAL-trên-quan-sát (chết 14:35:07Z)
- **Gen 45** (pid 7869, spawn 11:37:49Z trên #279, log `round284-t56/replay-watch-284.log`): init dpkg 444/cache 180/lists 39/gst_sys 32 (replay đang chạy khi watcher spawn), dpkg leo 444 → 488 → 531 → 881 → 1.256 → 1.392 → 1.462 → 1.536 → 1.569. **REPLAY_DONE 11:42:21Z: dpkg_lines=1.569, gst_sys=269; postboot poll0 exit=0** (hoàn tất 11:42:23Z). **107 poll ghi được, 99 poll FULL dpkg_lines=1.569/gst_sys=269** (11:37:49Z–13:19:30Z); 4 W1-SKIP-SUMMARY (73+8+8+7 dòng bị nuốt trong cửa W1/DECODE). Poll cuối 13:19:30Z — watcher dừng cùng lan ~13:19Z, mù 4.537 s tới giờ chết, nhưng trạng thái FULL đã đạt từ 11:42:21Z và giữ nguyên suốt 99 poll FULL quan sát được.
- **Kết luận: Replay #279 = FULL FINAL-trên-quan-sát** (tiền lệ #274/#278 FULL FINAL-trên-quan-sát; khớp aggregate 284 §14.2 (g): "#279 = PASS QUAN SÁT" — nay boot đã chết nên phán FINAL-trên-quan-sát).

### §1b. Đếm FULL — đề xuất (parent quyết) + #280 quan sát
- Tích lũy đề xuất **29 → 30** (#279 FULL +1). Chuỗi liên tiếp đề xuất: **1 → 2** (#278 FULL → #279 FULL).
- **Boot hiện tại c5dd0fcf (khả năng #280): 0 poll replay, 0 mẫu sampler tại snapshot 14:36:44Z** — chưa quan sát được gì; T5-286 phán khi boot chết (cần lan 285 relaunch + watcher gen 46 của T56-285).

## §2. Pin #279 KĐDK-chưa-CEIL FINAL-trên-quan-sát + #280 quan sát

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (cần ≥1×); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

- 103 mẫu/sampler (11:37:33Z–13:19:39Z main / 11:37:34Z–13:19:35Z live), **0 CEIL cả hai sampler, runs []**, maxbal 5.830.764 (90,49% CEIL) cả hai — maxbal chính là mẫu cuối, ≥6M: 0/0, maxgap 61 s cả hai, maxrise 290.816 kB/min. Mẫu cuối main 13:19:39Z bal 5.830.764 (90,49%, gap 613.060, avail 730.220), cặp cuối +122.456 kB/min đang leo; live mẫu cuối 13:19:35Z cùng bal (avail 715.460).
- **Vấn đề: mẫu cuối cách giờ chết 4.528 s (main) / 4.532 s (live)** vì lan dừng ~13:19Z giữa đời boot. Khung death: C2 repin 126,5 s = **0,028×**, C4 bound 736,96% CEIL — KHÔNG GHIM bị bác vì đuôi mù quá dài (balloon hoàn toàn có thể leo tới CEIL trong 75 phút mù; repin chỉ cần 126,5 s). GHIM cũng không chứng minh được (0 CEIL trên quan sát, maxbal 90,49%). Khung last+40: C2 3,162× ĐẠT, C4 96,20% ĐẠT, nhưng C3 ratio 0,600× KHÔNG ĐẠT — ngay khung ngắn cũng không đủ chuẩn KHÔNG GHIM mọi tiêu chí. **Kết luận: KĐDK-chưa-CEIL FINAL-trên-quan-sát** (cùng lớp #278). Pin boot hiện tại c5dd0fcf: 0 mẫu tại snapshot; T5-286 phán khi boot chết.

## §3. E-247 — GIỮ 25 (VẪN MỞ, cận dưới trên quan sát)

- Chuẩn ghìm: run CEIL ≥10 mẫu, gộp chặt theo #200. **#279: 0 CEIL, maxbal 90,49%** — không ghìm trên quan sát.
- **Caveat:** đuôi mù #279 4.528 s (~75 mẫu không ghi) hoàn toàn có thể chứa một run CEIL ≥10 mẫu; caveat đuôi mù #270/#272/#274/#276/#278 vẫn đứng. **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; 25 là cận dưới trên phạm vi quan sát được.

## §4. RAM-min 284 ĐẦY ĐỦ-trên-quan-sát + B2 #94 ĐẦY ĐỦ-trên-quan-sát

### §4a. RAM-min 284 = 368.140 main / 228.240 live (103/103, toàn bộ #279)
- **Main min 368.140 kB @12:23:35Z** (bal 4.290.024 = 66,58% CEIL, load1 3,33). **Live min 228.240 kB @12:23:34Z** (bal 4.486.632 = 69,63% CEIL, load1 1,88). Min thật trong đuôi mù không biết được.
- Main n=103: maxavail 2.802.364 @12:12:35Z (44,54% GUARD); mean 1.367.620,4; ≥1MiB 72; <512k 4; <300k 0; CEIL 0; load1max 11,79; maxgap 61 s. Live n=103: maxavail 2.810.744 @12:12:34Z (44,68% GUARD); mean 1.363.212,5; ≥1MiB 71; <512k 5; <300k 1; CEIL 0; load1max 11,79; maxgap 61 s.
- **Khoảng mù trong W284:** đầu mù 102 s main/103 s live (11:35:51Z→11:37:33Z/11:37:34Z, relaunch lan); **đuôi mù 4.572 s main/4.576 s live** (13:19:39Z/13:19:35Z → 14:35:51Z — lan dừng giữa đời #279, gồm 4.528/4.532 s cuối đời #279 + 44 s đầu boot hiện tại). Tổng mù đầu+đuôi ~4.674 s/10.800 s (**~43,3%**) — số "đầy đủ" là đầy đủ trên mẫu quan sát được; mù nặng nhất trong các đợt gần đây (283: ~39,5%).
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 284 = 228.240 kB, cách kỷ lục 71.280 kB).

### §4b. B2 #94 ĐẦY ĐỦ-trên-quan-sát = 371 spike (spike cuối 12:39:42Z)
- **n=371** trong W284 (đầu 11:37:33Z load1 9,11 boot 397c96f1; cuối 12:39:42Z load1 3,22 boot 397c96f1; theo giờ 11: 137, 12: 234; load1max 12,62; sum=371). GATE-SUPPRESSED: dòng cuối trong snapshot là 13:01:31Z count=8 (đã tính trong tổng 152 của §14.2-284 (p)(2)), 0 dòng mới sau đó, **tổng suppressed GIỮ 152** (cận dưới).
- **Đuôi mù B2:** cửa đóng 14:35:51Z, lan dừng ~13:19Z — khoảng [13:19Z, 14:35:51Z) chắc chắn không watcher; 371 là đếm đầy đủ trên phạm vi quan sát được. Spike cuối 12:39:42Z, trước khi lan dừng ~40 phút.

## §5. Live #102 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 11.298 + birefnet 284 0 WOULD-FIRE

- 103 mẫu live trong W284, max avail **2.810.744 kB @12:12:34Z = 44,68% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#102). Tổng live = **11.195 + 103 = 11.298**. Birefnet 284: 0 WOULD-FIRE (n=103, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat đuôi mù ~43,3% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-285 — CLEAR ở mọi lần ghi của T5
- Gate-check (18 marker: 9 thư mục × DECODE-MEASURING/W1-ACTIVE) trước TỪNG lần ghi, `exit 1` trong cùng lệnh: kit snapshot 14:36:44Z CLEAR; analyzer write/run 14:36:49Z CLEAR; xcheck 14:36:58Z CLEAR; LIMITS này: gate-check ngay trước ghi CLEAR (giờ trong log lệnh ghi). Không lần ghi nào của T5-285 nằm trong cửa DECODE/W1 theo marker. Nếu DECODE-285 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập
1. Analyzer `round285-t5/t5-285-analyze.py` (exit 0, output `t5-285-analyze.out`): parse snapshot thô, pin C1–C4 + runs #279 cả hai sampler, RAM/B2/live/birefnet/E-247/replay. 2. Xcheck `t5-285-xcheck.txt` (awk/grep/python tay): main/live n=103/103 min 368.140@12:23:35Z/228.240@12:23:34Z maxavail 2.802.364/2.810.744 CEIL 0/0 maxbal 5.830.764, B2 371, replay 107 poll/99 FULL — khớp analyzer từng số.
- Kiểm tay: 137+234 = 371 ✓; 11.195 + 103 = 11.298 ✓; 4.572/10.800 = 42,3% ✓; (102+4.572)/10.800 = 43,3% ✓; 228.240 − 156.960 = 71.280 ✓; #279 sống 14:35:07 − 11:33:29 = 10.898 s ✓; đuôi mù pin #279 14:35:07 − 13:19:39 = 4.528 s ✓; mù Replay #279 14:35:07 − 13:19:30 = 4.537 s ✓.

### §6c. Đính chính / ghi nhận
1. **Lan 284 dừng ~13:19Z giữa đời boot #279 — lần thứ bảy** lan dừng giữa đời boot còn sống (277, 279, 280, 281, 282, 283, 284), cả sampler main/live lẫn watcher replay gen 45 dừng trong cùng ~9 s. Hệ quả: pin #279 chỉ KĐDK được dù 0 CEIL/maxbal 90,49%, RAM/B2/live/E-247 284 đều là cận trên quan sát với ~43,3% cửa mù (nặng nhất gần đây), và boot hiện tại c5dd0fcf chưa có mẫu nào tại snapshot 14:36:44Z. Cơ chế giữ/relaunch lan giữa hai đợt vẫn là nợ đo lường lớn nhất — bảy đợt liên tiếp mất ~34–43% cửa. (Replay #279 không thiệt vì FULL đã đạt trước khi lan dừng.)
2. **Mẫu cuối #279 là maxbal (90,49%) đang leo +122.456 kB/min** — balloon ở điểm cao nhất quan sát được đúng lúc lan dừng; đuôi mù 75 phút sau đó hoàn toàn không biết.
3. **Snapshot đóng băng lúc 14:36:44Z** — log dùng chung chưa có mẫu boot hiện tại; mọi số tính trên snapshot kit, cửa W284 đóng 14:35:51Z.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-286 / T9-285
- **Pin #279 = KĐDK-chưa-CEIL FINAL-trên-quan-sát (0 CEIL, maxbal 90,49%, đuôi mù 4.528 s, C2 death 0,028×). Replay #279 = FULL FINAL-trên-quan-sát (REPLAY_DONE 1.569/269, poll0 exit 0, 99 poll FULL); FULL tích lũy đề xuất 29 → 30, chuỗi đề xuất 1 → 2 (parent quyết). E-247 GIỮ 25** (0 CEIL; caveat đuôi mù #279; VẪN MỞ). **RAM-min 284 ĐẦY ĐỦ-trên-quan-sát 368.140/228.240 (103/103) — KHÔNG KỶ LỤC**, mù ~43,3% cửa. **B2 #94 ĐẦY ĐỦ-trên-quan-sát 371** (suppressed tổng GIỮ 152). **Live #102 KHÔNG ĐẠT, tổng 11.298. Birefnet 284 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay boot hiện tại c5dd0fcf (khả năng #280): T5-286 phán khi boot chết (cần lan 285 relaunch trên boot sống + ghi tới cuối đời boot + watcher gen 46 của T56-285). POSTBOOT #279 FINAL + boot mới quan sát: T56-285. Boot hiện tại c5dd0fcf (14:35:07Z), reboot 44 s trước đợt mở — parent phán THẬT/KHÔNG + số thứ tự (#99?).
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-285 không stage gì ngoài 3 cờ của lane.**

### §7b. Trạng thái nộp — trước FREEZE ~16:35:51Z
- [x] Kit `round285-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay284 (14:36:44Z, gate CLEAR).
- [x] LIMITS → `docs/PHASE9_ROUND285_T5_LIMITS.md` (gate-check ngay trước ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND285_T5_LIMITS.md.done`, gate-check lại trước khi tạo); paths `~/workspace/repo-1-push/paths-loop/phase9-round285-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check lại trước khi ghi).
