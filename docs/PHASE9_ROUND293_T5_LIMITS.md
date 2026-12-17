# PHASE9_ROUND293_T5_LIMITS.md — T5-293 (pin #292 KĐDK-chưa-CEIL + Replay #292 FAIL/KHÔNG FULL + RAM-min 292 320.516/568.792 + E-247 GIỮ 25)

> **T5-293 — pin #292 (33648f3b) = KĐDK-chưa-CEIL FINAL đề xuất (105/105 mẫu cả hai sampler 11:37:51–13:22:03/13:21:53Z, 0 CEIL, maxbal 89,43% main / 88,73% live — nhưng lan/watcher im từ ~13:22Z trong khi boot sống tới 14:35:08Z, đuôi mù 4.385/4.395 s (~73 phút) nên khung death/death+40 gãy cả C2/C3/C4 cả hai sampler; chỉ khung last+40 đạt. Không đủ chuẩn KHÔNG GHIM "đạt mọi khung", cũng không chứng minh được GHIM) + Replay #292 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (gen 56: 121 poll thật + 85 poll bị bỏ ghi trong cửa DECODE/W1, REPLAY_DONE 13:07:46Z dpkg 1.688/gst_sys 118 nhưng postboot poll0 exit=1 FAIL GST thiếu isomp4 + chưa cài gstreamer1.0-plugins-bad/-gl/-libav, 0 poll FULL chuẩn 1.569/269, watcher im 13:21:55Z, boot chết 14:35:08Z không pass nào sau đó) — FULL tích lũy đề xuất GIỮ 34, chuỗi đề xuất GIỮ 0 + RAM-min 292 ĐẦY ĐỦ-trên-quan-sát = 320.516 main / 568.792 live (105/105; mù ~42,1% cửa, đuôi mù 4.428/4.438 s) + B2 #102 = 545 + live #110 KHÔNG ĐẠT (tổng 12.034) + birefnet 292 0 WOULD-FIRE, FIRE GIỮ 2 + E-247 GIỮ 25 (0 CEIL quan sát, nhưng đuôi mù 4.385 s + đầu mù 249 s đều chứa nổi run ≥10 mẫu).**
> Đợt mở 14:35:51Z 13/12/2026; FREEZE 16:35Z; hạn cứng 17:35Z. **Boot hiện tại 002c376c** (btime 14:35:08Z, boot_id `002c376c-8ae0-4905-9939-3da91723111d` — kiểm trực tiếp 14:36:46Z; khả năng #293, #292 chết 43 s trước đợt mở, parent phán). Mẫu đầu boot mới 14:37:30Z cả hai sampler (lan đã relaunch).
> Neo aggregate 292 §14.2 (f): Replay #290/#291 FAIL, FULL tích lũy 34, chuỗi 0; pin #290 KĐDK-chưa-CEIL FINAL, pin #291 KĐDK/KHÔNG QUAN SÁT FINAL-trên-quan-sát; E-247 GIỮ 25; RAM-min 291 215.056/289.896 (86/86); B2 #101 277; live #109 KHÔNG ĐẠT tổng 11.929; birefnet FIRE GIỮ 2; suppressed tổng 179. (q) giao T5-293: pin/Replay #292 + RAM-min 292.
> **Gate:** kit snapshot 14:37:31Z, analyzer ghi+chạy 14:37:49Z, sửa analyzer 14:37:55Z, xcheck 14:38:07/14:38:12Z, LIMITS này, .done, paths đều qua gate-check mọi đường marker (`/tmp`, hidden_files gốc, repo-1 gốc + `hidden_files/`, `round*-t4/` cả W1-ACTIVE lẫn DECODE-MEASURING, `round*-p3/DECODE-MEASURING`) với `|| exit 1` trong cùng lệnh ghi. KHÔNG PUSH. Không viết §14.2/MEMORY/log.

## §0. Bối cảnh + boot + hằng số

- **Boot #292** (btime 11:33:42Z, `33648f3b-0c5e-43fe-9449-fb08ae65fc72`, reboot #111 THẬT §14.2-292 (b)): CHẾT 14:35:08Z (btime boot hiện tại; khả năng reboot #112, parent phán), sống **10.886 s**. **Boot hiện tại 002c376c**: btime 14:35:08Z, 43 s trước đợt mở; mẫu đầu 14:37:30Z (đầu mù 142 s).
- **Lan/watcher im từ ~13:22Z, boot sống thêm ~73 phút:** mẫu cuối main 13:22:03Z / live 13:21:53Z, replay gen 56 poll cuối 13:21:55Z, marker-watch dòng cuối 13:22:20Z, B2 spike cuối 13:16:30Z (watcher B2 chỉ ghi khi load1 ≥ 3,0 nên mốc này yếu hơn). Mọi daemon ghi đều dừng trong ~30 s quanh 13:22Z trong khi boot chỉ chết 14:35:08Z — đuôi đời boot mù toàn bộ. Cơ chế (daemon chết / máy đóng băng / outage rồi reboot) CHƯA XÁC MINH ĐƯỢC từ log T5; parent/T2 phán OUTAGE cửa 292. Đây là dạng mù khác hai đợt trước: #291 lan không relaunch (mù toàn bộ), #292 lan relaunch tốt đầu đợt rồi im giữa đời boot.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W292 = [11:35:51Z, 14:35:51Z). Khung tail pin: death = btime kế − last; last+40 bảo thủ; death+40.

## §1. Replay #292 FAIL/KHÔNG FULL FINAL-trên-quan-sát

- **Gen 56** (spawn 11:38:14Z pid 6595, log `round292-t56/replay-watch-292-gen56.log`): **121 poll thật ghi** (dòng poll có `dpkg_lines=`; thêm 85 poll bị bỏ ghi trong cửa DECODE/W1 theo 2 W1-SKIP-SUMMARY 6 + 79), dpkg tiến thật 2 → 643 (12:26:02Z, sau cửa DECODE) → **1.688**, gst_sys 0 → 31 → **118**, **REPLAY_DONE 13:07:46Z** nhưng **postboot poll0 exit=1** (hoàn tất 13:07:47Z) — FAIL GST thiếu isomp4, chưa cài gstreamer1.0-plugins-bad/-gl/-libav, monitor-only không repair, không ghi cờ (`t5-postboot-poll0-33648f3b.log` khớp từng dòng, §14.2-292 (g)).
- **0 poll FULL** theo chuẩn 1.569/269 (max dpkg 1.688, max gst_sys 118 — gst_sys chưa từng tới 269); poll cuối 13:21:55Z vẫn dpkg 1.688/gst_sys 118; watcher im từ đó, boot chết 14:35:08Z không có poll/pass/cờ nào sau 13:21:55Z trên quan sát. Khớp §14.2-292 (g) POSTBOOT #292 = REPLAY_DONE nhưng poll0 FAIL GST, nay boot đã chết nên phán FINAL.
- **Kết luận đề xuất: Replay #292 = FAIL/KHÔNG FULL FINAL-trên-quan-sát** (parent quyết; T56-293 phán POSTBOOT FINAL cùng boot). Khác #290 stall đóng băng dpkg 2 và #291 không watcher: #292 replay tiến thật tới REPLAY_DONE nhưng thiếu gói GST nên poll0 FAIL — FAIL vì thiếu gói, không phải stall/mù ở giai đoạn replay; đuôi mù 13:22–14:35Z không chứa bằng chứng pass nào.
- **Đếm FULL đề xuất (parent quyết): tích lũy GIỮ 34 (#292 FAIL +0); chuỗi GIỮ 0** (đã về 0 ở #289; #290/#291/#292 FAIL tiếp nối).
- Boot hiện tại 002c376c (khả năng #293): 1 mẫu sampler 14:37:30Z tại snapshot, chưa có poll replay trong kit T5 — T5-294 phán khi boot chết.

## §2. Pin #292 KĐDK-chưa-CEIL FINAL đề xuất

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (ratio <1 = ĐẠT, tức burst cần > 9.200); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

- **#292: 105 mẫu/sampler** (11:37:51–13:22:03Z main / –13:21:53Z live, mẫu cuối cách giờ chết **4.385/4.395 s**), **0 CEIL cả hai**, maxbal main **5.762.476 (89,43% CEIL)** @13:22:03Z (chính mẫu cuối) / live **5.717.572 (88,73% CEIL)** @13:21:53Z (mẫu cuối), ge6M 0/0, maxgap 61 s, maxrise 287.680 kB/min cả hai, minavail 320.516 main / 568.792 live. Đầu mù btime→mẫu đầu = 249 s.
  - Khung **death thật** (đuôi 4.385/4.395 s): C2 ratio **0,032×/0,034× KHÔNG ĐẠT**; C3 burst cần **155/165 kB/s** << 9.200 **KHÔNG ĐẠT**; C4 bound 715%/716% CEIL **KHÔNG ĐẠT**. Khung **death+40**: cùng kết luận cả ba thước. Đuôi mù ~73 phút dài hơn repin@maxrise (~142/152 s) gần 31 lần — balloon hoàn toàn có thể chạm và ghìm tại CEIL trong đuôi mù mà không để lại mẫu nào.
  - Khung **last+40** (đuôi 40 s): C2 3,553×/3,787× ĐẠT; C3 burst cần 17.034/18.156 kB/s > 9.200 ĐẠT; C4 bound 95,14%/94,44% < CEIL ĐẠT — tại thời điểm mẫu cuối balloon còn cách CEIL 681.348/726.252 kB, chưa kề CEIL như #290 (99,91%).
  - **Kết luận đề xuất: pin #292 = KĐDK-chưa-CEIL FINAL** (parent quyết). Lý do không KHÔNG GHIM: chuẩn đứng là C2/C3/C4 đạt **mọi khung** kể cả death/death+40 (tiền lệ #275/#288; #290 bị hạ KĐDK-chưa-CEIL dù đuôi chỉ 10/14 s vì khung bảo thủ gãy) — ở đây đuôi mù 4.385 s làm mọi khung death gãy tuyệt đối. Lý do không GHIM: 0 CEIL trên 105/105 mẫu, maxbal chỉ 89,43%, mẫu cuối cách CEIL 681.348 kB. Cùng họ pin #277/#278/#279 KĐDK-chưa-CEIL đuôi mù dài; điểm khác: maxbal quan sát thấp hơn hẳn (89,43% so với kề CEIL của #290) nhưng đuôi mù dài hơn nhiều nên vẫn không chứng minh được.
- Pin boot hiện tại 002c376c: 1 mẫu tại snapshot; T5-294 phán khi boot chết.

## §3. E-247 — GIỮ 25 (VẪN MỞ, cận dưới trên quan sát)

- Chuẩn ghìm: run CEIL ≥10 mẫu, gộp chặt theo #200. **#292: 0 CEIL** trên quan sát 11:37:51–13:22:03Z; nhưng đầu mù 249 s (~4 mẫu kỳ vọng, chưa chứa nổi run ≥10 một mình) và **đuôi mù 4.385 s (~73 mẫu kỳ vọng)** hoàn toàn chứa nổi run CEIL ≥10 — không loại trừ được run bị giấu trong đuôi mù.
- **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; 25 là cận dưới trên phạm vi quan sát được, caveat chính nay là đuôi mù #292 13:22–14:35Z (thay caveat #291 mù toàn bộ đợt trước).

## §4. RAM-min 292 ĐẦY ĐỦ-trên-quan-sát + B2 #102 ĐẦY ĐỦ-trên-quan-sát

### §4a. RAM-min 292 = 320.516 main / 568.792 live (105/105)
- **Main min 320.516 kB @12:23:54Z** (boot #292, bal 4.751.452 = 73,74% CEIL, load1 5,56). **Live min 568.792 kB @12:23:52Z** (boot #292, bal 4.751.452 = 73,74% CEIL, load1 5,70). Min thật trong đuôi mù 13:22–14:35Z không biết được.
- Main n=105 (toàn bộ #292): maxavail 2.670.600 @11:44:52Z (42,45% GUARD); mean 1.333.112,6; ≥1MiB 76; <512k 2; <300k 0; CEIL 0; load1max 12,77. Live n=105: maxavail 2.670.836 @11:44:51Z (42,45% GUARD); mean 1.364.210,1; ≥1MiB 76; <512k 0; <300k 0; CEIL 0; load1max 12,31.
- **Khoảng mù trong W292:** đầu mù 120 s (11:35:51→11:37:51Z, relaunch lan); không gap nội bộ >120 s (maxgap 61 s); **đuôi mù 4.428 s main / 4.438 s live** (13:22:03/13:21:53→14:35:51Z, gồm 4.385/4.395 s cuối đời #292 + 43 s đầu boot mới). Tổng mù ~4.548 s main (**~42,1%**) / ~4.558 s live (**~42,2%**) — nhẹ hơn 291 (~52,7%) nhưng vẫn hơn 2/5 cửa mù, toàn bộ dồn ở đuôi.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 292 = 568.792 kB, cách kỷ lục 411.832 kB).

### §4b. B2 #102 ĐẦY ĐỦ-trên-quan-sát = 545 spike (spike cuối 13:16:30Z)
- **n=545** trong W292 (đầu 11:37:51Z load1 3,55; cuối 13:16:30Z load1 3,09; theo giờ 11: 142, 12: 300, 13: 103; toàn bộ boot #292; load1max 12,77). GATE-SUPPRESSED: 0 dòng mới trong W292 (dòng cuối vẫn là 03:49:55Z count=27 của cửa 289; W1-292 0 cửa thật §14.2-292 (o)), **tổng suppressed GIỮ 179** (cận dưới).
- **Đuôi mù B2:** spike cuối 13:16:30Z, cửa đóng 14:35:51Z — ~79 phút cuối cửa không spike ghi (watcher im cùng lan ~13:22Z); 545 là đếm đầy đủ trên phạm vi quan sát được, cao hơn hẳn #101 = 277 vì nửa đầu cửa máy bận (load1max 12,77).

## §5. Live #110 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 12.034 + birefnet 292 0 WOULD-FIRE

- 105 mẫu live trong W292, max avail **2.670.836 kB @11:44:51Z = 42,45% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#110). Tổng live = **11.929 + 105 = 12.034**. Birefnet 292: 0 WOULD-FIRE (n=105, consec≥1: 0, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat mù ~42,2% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-293 — CLEAR ở mọi lần ghi của T5
- Gate-check mọi đường marker (`/tmp/W1-ACTIVE`, `/tmp/DECODE-MEASURING`, hidden_files gốc, repo-1 gốc + `hidden_files/`, `round*-t4/` cả hai marker, `round*-p3/DECODE-MEASURING`) với `|| exit 1` thật trong cùng lệnh ghi: kit snapshot 14:37:31Z CLEAR; analyzer ghi+chạy 14:37:49Z CLEAR; sửa analyzer 14:37:55Z CLEAR; xcheck 14:38:07/14:38:12Z CLEAR; LIMITS này CLEAR (giờ trong log lệnh ghi); .done + paths gate-check lại trước khi ghi. Nếu DECODE-293 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập
1. Analyzer `round293-t5/t5-293-analyze.py` (exit 0, output `t5-293-analyze.out`; lần chạy đầu lỗi regex replay, đã sửa + chạy lại trọn): parse snapshot thô, pin C1–C4 + runs #292 cả hai sampler, RAM/B2/live/birefnet/E-247/replay gen56. 2. Xcheck `t5-293-xcheck.txt` (grep/sed/sort tay): main/live #292 n=105/105, minavail 320.516/568.792, maxbal 5.762.476/5.717.572, CEIL 0, B2 545, gen56 121 poll thật, dpkg 1.569 = 0 — khớp analyzer từng số (một dòng awk minavail đầu tiên sai do so sánh chuỗi, đã thay bằng sed/sort và ghi cả hai trong xcheck).
- Kiểm tay: 142+300+103 = 545 ✓; 11.929 + 105 = 12.034 ✓; (120+4.428)/10.800 = 42,11% ✓; 568.792 − 156.960 = 411.832 ✓; #292 sống 14:35:08 − 11:33:42 = 10.886 s ✓; đuôi death main 14:35:08 − 13:22:03 = 4.385 s ✓; 6.443.824 − 5.762.476 = 681.348 ✓.

### §6c. Đính chính / ghi nhận
1. **Lan/watcher im ~13:22Z giữa đời boot #292, đuôi mù 4.385 s** — mọi daemon ghi (sampler main/live, replay gen 56, marker-watch) dừng trong ~30 s quanh 13:22Z, boot sống thêm ~73 phút tới 14:35:08Z. Hệ quả: pin #292 KĐDK-chưa-CEIL (đuôi mù dài dù maxbal chỉ 89,43%), E-247 caveat đuôi mù, RAM/B2/live 292 là số trên ~58% cửa quan sát được. Cơ chế im chưa xác minh được từ log T5 — parent/T2 phán OUTAGE cửa 292; T9-293 giữ lan tới cuối đời boot là việc then chốt như các đợt trước.
2. **Replay #292 FAIL vì thiếu gói GST, không phải stall/mù:** replay tiến thật dpkg 2 → 1.688, REPLAY_DONE 13:07:46Z, nhưng gst_sys chỉ 118/269 và poll0 FAIL thiếu isomp4 + gstreamer1.0-plugins-bad/-gl/-libav — gốc của yên 0 attempt + O8 gate thay-thế đợt 292 (§14.2-292 (p)(7)). Bốn boot liên tiếp không FULL vì bốn cơ chế khác nhau: #289 không watcher, #290 stall dpkg 2, #291 không watcher, #292 thiếu gói GST.
3. **Balloon #292 quan sát thấp nhưng đuôi mù dài:** maxbal 89,43% tại chính mẫu cuối, đang leo (mẫu cuối là max cả hai sampler) rồi im 73 phút — đối nghịch #290 kề CEIL 99,91% nhưng quan sát tới sát giờ chết; cả hai cùng phán KĐDK-chưa-CEIL vì hai lý do ngược nhau (khung bảo thủ gãy vs đuôi mù dài).
4. **B2 #102 = 545 spike, gần gấp đôi #101 = 277** — nửa đầu W292 máy rất bận (load1max 12,77, RAM min main 320.516 kB @12:23:54Z); đuôi B2 mù từ 13:16:30Z cùng đợt lan im.
5. **Snapshot đóng băng lúc 14:37:31Z** — đã gồm 1 mẫu boot mới 002c376c @14:37:30Z cả hai sampler + 1 spike B2 boot mới (ngoài W292, không tính); mọi số W292 tính trên snapshot kit, cửa đóng 14:35:51Z.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-294 / T9-293
- **Pin #292 = KĐDK-chưa-CEIL FINAL đề xuất (105/105 mẫu, 0 CEIL, maxbal 89,43%/88,73% tại mẫu cuối, đuôi mù 4.385/4.395 s — khung death gãy tuyệt đối, khung last+40 đạt). Replay #292 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (REPLAY_DONE dpkg 1.688/gst_sys 118, poll0 exit=1 FAIL GST, 0 poll FULL); FULL tích lũy đề xuất GIỮ 34, chuỗi đề xuất GIỮ 0 (parent quyết). E-247 GIỮ 25** (caveat đuôi mù #292; VẪN MỞ). **RAM-min 292 ĐẦY ĐỦ-trên-quan-sát 320.516/568.792 (105/105) — KHÔNG KỶ LỤC**, mù ~42,1% cửa. **B2 #102 ĐẦY ĐỦ-trên-quan-sát 545** (suppressed tổng GIỮ 179). **Live #110 KHÔNG ĐẠT, tổng 12.034.** **Birefnet 292 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay boot hiện tại 002c376c (khả năng #293): T5-294 phán khi boot chết (cần lan 293 giữ tới cuối đời boot + watcher gen kế của T56-293 + gói GST để poll0 có cơ hội PASS). Boot hiện tại 002c376c (14:35:08Z), reboot 43 s trước đợt mở — parent phán THẬT/KHÔNG + số thứ tự (#112?).
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-293 không stage gì ngoài 3 cờ của lane, KHÔNG PUSH.**

### §7b. Trạng thái nộp — trước FREEZE 16:35Z
- [x] Kit `round293-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay gen56, poll0 log (14:37:31Z, gate CLEAR mọi đường marker).
- [x] LIMITS → `docs/PHASE9_ROUND293_T5_LIMITS.md` (gate-check mọi đường marker trong cùng lệnh ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND293_T5_LIMITS.md.done`, gate-check trong cùng lệnh); paths `~/workspace/repo-1-push/paths-loop/phase9-round293-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check trong cùng lệnh).
