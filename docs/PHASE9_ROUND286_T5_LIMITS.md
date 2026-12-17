# PHASE9_ROUND286_T5_LIMITS.md — T5-286 (pin #280 KHÔNG GHIM FINAL + pin #281 KHÔNG QUAN SÁT FINAL + Replay #280 FULL FINAL + #281 FAIL/KHÔNG FULL FINAL-trên-quan-sát + RAM-min 285 654.852/656.812 + E-247 GIỮ 25)

> **T5-286 — pin #280 = KHÔNG GHIM FINAL (60/60 mẫu hợp lệ trước chết, 0 CEIL, maxbal 86,47%, mẫu cuối 55,74% cách chết 23/25 s; C2 30,093×, C3 ratio 0,074×, C4 bound 59,02% — ĐẠT mọi khung) + pin #281 = KHÔNG QUAN SÁT FINAL (0/0 mẫu cả hai sampler — lan 285 chết theo reboot #100 và không relaunch trên #281) + Replay #280 = FULL FINAL (gen 46, REPLAY_DONE 15:18:29Z dpkg 1.569/gst_sys 269, poll0 exit 0, 37 poll FULL) + Replay #281 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (gen 47, 64/64 poll dpkg_lines=2/gst_sys=0, STALL-OBSERVED 15:51:58Z, watcher dừng 16:18:31Z, mù 4.520 s tới giờ chết) — FULL tích lũy đề xuất 30 → 31, chuỗi đề xuất 2 → 3 (#280) → 0 (#281 FAIL, parent quyết) + RAM-min 285 ĐẦY ĐỦ-trên-quan-sát = 654.852 main / 656.812 live (60/61; đuôi mù 7.185/7.127 s ≈ 66,5% cửa W285 — mù nặng nhất gần đây) + B2 #95 ĐẦY ĐỦ-trên-quan-sát = 303 + live #103 ĐẦY ĐỦ-trên-quan-sát KHÔNG ĐẠT (tổng 11.359) + birefnet 285 0 WOULD-FIRE + E-247 GIỮ 25 (0 CEIL trên quan sát; caveat toàn đời #281 không mẫu).**
> Đợt mở 17:35:51Z 12/12/2026; FREEZE 19:35Z; hạn cứng 20:35Z. **Boot hiện tại 192c7eb0** (btime 17:33:51Z, boot_id `192c7eb0-a3a7-4c87-9c7a-da60deec0860` — kiểm trực tiếp 17:37:10Z/17:37:31Z; khả năng #282/reboot #101, #281 chết, parent phán). 0 mẫu boot=192c7eb0 trong cả hai sampler tại snapshot 17:37:31Z.
> Neo aggregate 285 §14.2 (f): Replay #279 FULL FINAL-trên-quan-sát, FULL tích lũy 29 → 30, chuỗi 1 → 2; pin #279 KĐDK-chưa-CEIL FINAL-trên-quan-sát; E-247 GIỮ 25; RAM-min 284 368.140/228.240 (103/103); B2 #94 371; live #102 KHÔNG ĐẠT tổng 11.298; birefnet FIRE GIỮ 2; suppressed tổng 152. (q) giao T5-286: pin/Replay #280/#281 + RAM-min 285.
> **Gate:** MỌI ghi file của T5-286 (kit snapshot 17:37:31Z, analyzer 17:37:37Z, xcheck 17:37:58Z, LIMITS này, .done, paths) đều qua gate-check DECODE/W1 (marker DECODE-MEASURING + W1-ACTIVE tại repo-1 + hidden_files root + round286-t4 + round285-t4 + round284-t4 + round283-t4 + round282-t4 + round281-t4 + round280-t4 + round279-t4 + round278-t4) với `exit 1` THẬT SỰ trong cùng lệnh ghi. Marker vắng ở mọi lần kiểm tới lúc nộp (§6a). KHÔNG PUSH.

## §0. Bối cảnh + boot + hằng số

- **Boot #280** (btime 14:35:07Z, `c5dd0fcf-b62f-4b89-b09b-fba0da6ea22f`): CHẾT 15:36:29Z (reboot #100 THẬT theo §14.2-285 (b)), sống 3.682 s. **Boot #281** (btime 15:36:29Z, `8f7fdd54-5585-4ae5-a80b-2292bd30a20b`): CHẾT 17:33:51Z (btime boot hiện tại, khả năng reboot #101, parent phán), sống 7.042 s. **Boot hiện tại 192c7eb0**: btime 17:33:51Z, 120 s trước đợt mở; 0 mẫu tại snapshot.
- **Lan 285 chết theo reboot #100, không relaunch trên #281:** mẫu cuối main 15:36:06Z / live hợp lệ cuối 15:36:04Z / B2 cuối 15:37:01Z (lệch đồng hồ, §6c) — toàn bộ đời #281 (15:36:29Z–17:33:51Z) không một mẫu sampler nào. Khác lớp lan dừng giữa đời boot còn sống (277–284): lần này lan chết đúng reboot giữa đợt và không ai relaunch trong phần còn lại của đợt 285. Watcher replay gen 47 là ngoại lệ duy nhất ghi trên #281, và nó cũng dừng 16:18:31Z giữa đời #281.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W285 = [14:35:51Z, 17:35:51Z). Khung tail pin: death = btime kế − last; last+40 bảo thủ; death+40.

## §1. Replay — #280 FULL FINAL + #281 FAIL/KHÔNG FULL FINAL-trên-quan-sát

### §1a. Replay #280 = FULL — PHÁN FINAL (chết 15:36:29Z)
- **Gen 46** (pid 7397, spawn 14:37:47Z trên #280, log `round285-t56/replay-watch-285.log`): init dpkg 2/cache 180/lists 3/gst_sys 0. **REPLAY_DONE 15:18:29Z: dpkg_lines=1.569, gst_sys=269, cache=180, lists=39; postboot poll0 exit=0** (hoàn tất 15:18:30Z). **50 poll ghi được, 37 poll FULL dpkg_lines=1.569/gst_sys=269**; 2 W1-SKIP-SUMMARY (6 + 112 dòng bị nuốt trong cửa W1/DECODE). Poll cuối 15:36:46Z — 17 s sau btime boot kế (lệch đồng hồ/ghi log, T56-285 đã ghi; trạng thái FULL không đổi). Khớp aggregate 285 §14.2 (f)/(g): POSTBOOT #280 PASS FINAL, replay hoàn tất trên quan sát.
- **Kết luận: Replay #280 = FULL FINAL** (có REPLAY_DONE + poll0 exit 0 + poll FULL giữ tới sát giờ chết — mạnh hơn lớp FULL-trên-quan-sát của #278/#279).

### §1b. Replay #281 = FAIL/KHÔNG FULL — PHÁN FINAL-trên-quan-sát (chết 17:33:51Z)
- **Gen 47** (pid 8143, spawn 15:46:56Z trên #281, log `round285-t56/replay-watch-285b.log`): init dpkg 2/cache 0/lists 5/gst_sys 0, apt không chạy. **64/64 poll dpkg_lines=2/gst_sys=0** (15:46:56Z–16:18:31Z), **STALL-OBSERVED 15:51:58Z** (boot_age 929 s, frozen 880 s, MONITOR-ONLY không repair). Không REPLAY_DONE, không poll0. Watcher dừng 16:18:31Z giữa đời #281 — mù 4.520 s tới giờ chết 17:33:51Z, trong khoảng mù không watcher nào chạy nên không cơ chế repair; trạng thái package cuối đời #281 không được poll trực tiếp (POSTBOOT #281 của T56-286 là đối chiếu chéo có thể bác).
- **Kết luận: Replay #281 = FAIL/KHÔNG FULL FINAL-trên-quan-sát** (cùng lớp #276/#277; khớp aggregate 285 §14.2 (g): #281 CHƯA PASS/STALL quan sát — nay boot đã chết nên phán FINAL-trên-quan-sát).

### §1c. Đếm FULL — đề xuất (parent quyết) + boot hiện tại quan sát
- Tích lũy đề xuất **30 → 31** (#280 FULL +1, #281 FAIL +0). Chuỗi liên tiếp đề xuất: **2 → 3** ở #280 (#278 → #279 → #280 FULL), **3 → 0** ở #281 FAIL.
- **Boot hiện tại 192c7eb0 (khả năng #282): 0 poll replay trong hai log 285, 0 mẫu sampler tại snapshot 17:37:31Z** — chưa quan sát được gì; T5-287 phán khi boot chết (cần lan 286 relaunch + watcher gen 48 của T56-286).

## §2. Pin #280 KHÔNG GHIM FINAL + pin #281 KHÔNG QUAN SÁT FINAL

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (ratio <1 = burst cần vượt tối đa, ĐẠT — tiền lệ #269/#271/#273); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK/KHÔNG QUAN SÁT = còn lại.

### §2a. Pin #280 = KHÔNG GHIM — PHÁN FINAL (chết 15:36:29Z)
- 60 mẫu hợp lệ/sampler trước giờ chết (14:37:02Z–15:36:06Z main / –15:36:04Z live; mẫu live 15:37:04Z sau chết loại khỏi pin, §6c), **0 CEIL cả hai sampler, runs []**, maxbal 5.572.116 (86,47% CEIL) cả hai, ≥6M: 0/0, maxgap 61 s cả hai, maxrise 247.256 kB/min cả hai. Mẫu cuối main 15:36:06Z bal 3.591.532 (55,74%, gap 2.852.292, avail 1.358.168), cách chết 23 s; live mẫu cuối hợp lệ 15:36:04Z cùng bal, cách chết 25 s.
- Khung death (đuôi 23 s main): C2 repin 692,1 s = **30,093×**, C3 burst cần 124.012,7 kB/s ratio **0,074×**, C4 bound 3.803.132 (**59,02%** CEIL). Khung last+40 (C2 17,304×, C3 0,129×, C4 61,45%) và death+40 (C2 10,986×, C3 0,203×, C4 64,73%) cũng ĐẠT cả ba. **Kết luận: KHÔNG GHIM FINAL** — balloon không hề tới gần CEIL trong toàn bộ đời boot quan sát được (mẫu cuối cách chết 23 s, bound bảo thủ nhất cách CEIL >35%).

### §2b. Pin #281 = KHÔNG QUAN SÁT — PHÁN FINAL (chết 17:33:51Z)
- **0 mẫu boot=8f7fdd54 trong cả hai sampler** (kiểm grep trực tiếp trên snapshot: main 0, live 0). Lan 285 chết theo reboot #100 lúc 15:36:29Z và không relaunch trên #281 suốt đời boot 7.042 s. Không C1–C4 nào tính được; không chứng minh được GHIM hay KHÔNG GHIM. **Kết luận: KHÔNG QUAN SÁT FINAL** (tiền lệ pin #268 KHÔNG QUAN SÁT FINAL). Pin boot hiện tại 192c7eb0: 0 mẫu tại snapshot; T5-287 phán khi boot chết.

## §3. E-247 — GIỮ 25 (VẪN MỞ, cận dưới trên quan sát)

- Chuẩn ghìm: run CEIL ≥10 mẫu, gộp chặt theo #200. **#280: 0 CEIL, maxbal 86,47%** — không ghìm. **#281: 0 mẫu** — toàn đời boot không quan sát được.
- **Caveat:** toàn bộ đời #281 (7.042 s, ~117 mẫu không ghi) hoàn toàn có thể chứa một run CEIL ≥10 mẫu; caveat đuôi mù #270/#272/#274/#276/#278/#279 vẫn đứng, nay nặng hơn (mù trọn một đời boot). **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; 25 là cận dưới trên phạm vi quan sát được.

## §4. RAM-min 285 ĐẦY ĐỦ-trên-quan-sát + B2 #95 ĐẦY ĐỦ-trên-quan-sát

### §4a. RAM-min 285 = 654.852 main / 656.812 live (60/61, toàn bộ #280)
- **Main min 654.852 kB @14:43:02Z** (bal 3.946.660 = 61,25% CEIL, load1 1,01). **Live min 656.812 kB @14:43:02Z** (bal 3.946.660 = 61,25% CEIL, load1 1,10). Khớp snapshot LIVE 15:24Z của T9-285 (654.852/656.812). Min thật trong khoảng mù không biết được.
- Main n=60: maxavail 2.692.748 @14:41:02Z (42,80% GUARD); mean 1.336.482,6; ≥1MiB 40; <512k 0; <300k 0; CEIL 0; load1max 10,20; maxgap 61 s. Live n=61 (gồm mẫu sau chết 15:37:04Z theo cửa sổ thời gian, §6c): maxavail 3.236.800 @15:37:04Z (51,45% GUARD — mẫu sau chết; loại mẫu này: n=60, maxavail 2.691.952 @14:41:02Z = 42,79% GUARD, mean 1.337.835,3, ≥1MiB 38); mean 1.368.965,8; ≥1MiB 39; <512k 0; <300k 0; CEIL 0; load1max 10,20; maxgap 61 s.
- **Khoảng mù trong W285:** đầu mù 71 s main/live (14:35:51Z→14:37:02Z, relaunch lan); **đuôi mù 7.185 s main/7.127 s live** (15:36:06Z/15:37:04Z → 17:35:51Z — gồm toàn bộ đời #281 + 120 s đầu boot hiện tại). Tổng mù đầu+đuôi ~7.256 s/10.800 s main (**~67,2%**), ~7.198 s live (~66,6%) — số "đầy đủ" là đầy đủ trên mẫu quan sát được; **mù nặng nhất trong các đợt gần đây** (284: ~43,3%), vì lan chết theo reboot giữa đợt và không relaunch.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 285 = 656.812 kB, cách kỷ lục 499.852 kB).

### §4b. B2 #95 ĐẦY ĐỦ-trên-quan-sát = 303 spike (spike cuối 15:37:01Z)
- **n=303** trong W285 (đầu 14:37:02Z load1 4,12 boot c5dd0fcf; cuối 15:37:01Z load1 3,45 boot c5dd0fcf — 32 s sau giờ chết #280, lệch đồng hồ §6c; theo giờ 14: 112, 15: 191; load1max 10,46; sum=303; toàn bộ boot #280). GATE-SUPPRESSED: dòng cuối trong snapshot vẫn là 13:01:31Z count=8 (đã tính trong tổng 152 của §14.2-285 (o)), 0 dòng mới, **tổng suppressed GIỮ 152** (cận dưới).
- **Đuôi mù B2:** cửa đóng 17:35:51Z, lan chết 15:36:29Z — khoảng [15:36:29Z, 17:35:51Z) chắc chắn không watcher; 303 là đếm đầy đủ trên phạm vi quan sát được.

## §5. Live #103 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 11.359 + birefnet 285 0 WOULD-FIRE

- 61 mẫu live trong W285, max avail **3.236.800 kB @15:37:04Z = 51,45% GUARD** (mẫu sau chết §6c; loại mẫu này maxavail 2.691.952 = 42,79% GUARD — verdict không đổi); 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#103). Tổng live = **11.298 + 61 = 11.359** (đếm theo cửa sổ thời gian như script FULL của T9; nếu parent loại mẫu sau chết thì 11.358 — T5 ghi cả hai, đề xuất 11.359 để khớp phương pháp cửa sổ đứng). Birefnet 285: 0 WOULD-FIRE (n=61, consec≥1: 0, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat mù ~66,6% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-286 — CLEAR ở mọi lần ghi của T5
- Gate-check (20 marker: 10 thư mục × DECODE-MEASURING/W1-ACTIVE) trước TỪNG lần ghi, `exit 1` trong cùng lệnh: kit snapshot 17:37:31Z CLEAR; analyzer write/run 17:37:37Z CLEAR; xcheck 17:37:58Z CLEAR; LIMITS này: gate-check ngay trước ghi CLEAR (giờ trong log lệnh ghi). Không lần ghi nào của T5-286 nằm trong cửa DECODE/W1 theo marker. Nếu DECODE-286 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập
1. Analyzer `round286-t5/t5-286-analyze.py` (exit 0, output `t5-286-analyze.out`): parse snapshot thô, pin C1–C4 + runs #280/#281 cả hai sampler, RAM/B2/live/birefnet/E-247/replay. 2. Xcheck `t5-286-xcheck.txt` (awk/grep/python tay): main/live n=60/61 min 654.852@14:43:02Z/656.812@14:43:02Z maxavail 2.692.748/3.236.800 CEIL 0/0 maxbal 5.572.116, B2 303, replay #280 50 poll/37 FULL, #281 64 poll/64 dpkg=2, mẫu #281 0/0, birefnet consec≥1 = 0 — khớp analyzer từng số.
- Kiểm tay: 112+191 = 303 ✓; 11.298 + 61 = 11.359 ✓; (71+7.185)/10.800 = 67,2% ✓; 656.812 − 156.960 = 499.852 ✓; #281 sống 17:33:51 − 15:36:29 = 7.042 s ✓; mù Replay #281 17:33:51 − 16:18:31 = 4.520 s ✓.

### §6c. Đính chính / ghi nhận
1. **Mẫu/dòng sau giờ chết #280 (lệch đồng hồ):** live sampler 15:37:04Z (+35 s), B2 spike 15:37:01Z (+32 s), replay poll 15:36:46Z (+17 s, T56-285 đã ghi) — đều mang boot tag c5dd0fcf sau btime #281 15:36:29Z. T5 loại mẫu live này khỏi pin #280 (dùng mẫu hợp lệ cuối 15:36:04Z) nhưng giữ trong đếm cửa sổ W285 (RAM/live/B2) theo phương pháp cửa sổ đứng của T9, ghi rõ cả hai biến thể số ở §4a/§5 để parent quyết. Min/verdict không đổi ở cả hai cách.
2. **Lan chết theo reboot giữa đợt + không relaunch — mù ~67% cửa, nặng nhất gần đây.** Toàn đời #281 không mẫu sampler, pin #281 chỉ KHÔNG QUAN SÁT được, E-247 caveat trọn một đời boot, RAM/B2/live 285 đều là cận trên ~1/3 cửa quan sát được. Cơ chế giữ/relaunch lan sau reboot giữa đợt vẫn là nợ đo lường lớn nhất.
3. **Snapshot đóng băng lúc 17:37:31Z** — log dùng chung chưa có mẫu boot hiện tại; mọi số tính trên snapshot kit, cửa W285 đóng 17:35:51Z.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-287 / T9-286
- **Pin #280 = KHÔNG GHIM FINAL (0 CEIL, maxbal 86,47%, C4 death 59,02%). Pin #281 = KHÔNG QUAN SÁT FINAL (0/0 mẫu). Replay #280 = FULL FINAL (REPLAY_DONE 1.569/269, poll0 exit 0, 37 poll FULL); Replay #281 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (64/64 poll dpkg=2, STALL, mù 4.520 s); FULL tích lũy đề xuất 30 → 31, chuỗi đề xuất 2 → 3 → 0 (parent quyết). E-247 GIỮ 25** (0 CEIL trên quan sát; caveat toàn đời #281; VẪN MỞ). **RAM-min 285 ĐẦY ĐỦ-trên-quan-sát 654.852/656.812 (60/61) — KHÔNG KỶ LỤC**, mù ~67% cửa. **B2 #95 ĐẦY ĐỦ-trên-quan-sát 303** (suppressed tổng GIỮ 152). **Live #103 KHÔNG ĐẠT, tổng 11.359** (11.358 nếu loại mẫu sau chết). **Birefnet 285 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay boot hiện tại 192c7eb0 (khả năng #282): T5-287 phán khi boot chết (cần lan 286 relaunch trên boot sống + ghi tới cuối đời boot + watcher gen 48 của T56-286). POSTBOOT #281 FINAL/STALL + boot mới quan sát: T56-286. Boot hiện tại 192c7eb0 (17:33:51Z), reboot 120 s trước đợt mở — parent phán THẬT/KHÔNG + số thứ tự (#101?).
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-286 không stage gì ngoài 3 cờ của lane, KHÔNG PUSH.**

### §7b. Trạng thái nộp — trước FREEZE 19:35Z
- [x] Kit `round286-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay285, replay285b (17:37:31Z, gate CLEAR).
- [x] LIMITS → `docs/PHASE9_ROUND286_T5_LIMITS.md` (gate-check ngay trước ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND286_T5_LIMITS.md.done`, gate-check lại trước khi tạo); paths `~/workspace/repo-1-push/paths-loop/phase9-round286-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check lại trước khi ghi).
