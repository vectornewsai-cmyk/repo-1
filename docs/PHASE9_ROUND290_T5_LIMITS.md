# PHASE9_ROUND290_T5_LIMITS.md — T5-290 (pin #286 KHÔNG GHIM FINAL + pin #287 KĐDK đuôi mù + Replay #286 FAIL / #287 FULL + RAM-min 289 302.764/294.936 + E-247 GIỮ 25)

> **T5-290 — pin #286 (7af61380) = KHÔNG GHIM FINAL (49/49 mẫu cả hai sampler, 12 CEIL run 9+3 nhưng mẫu cuối bal 74,13% CEIL cách chết 13/16 s; C2 ratio 33,7×/27,4×, C3 burst cần 128.213/104.173 ≫ BURST_MAX 9.200, C4 bound 75,99%/76,42% < CEIL mọi khung) + pin #287 (f2190a67) = KĐDK FINAL-trên-quan-sát (71 main/72 live, 0 CEIL, maxbal 95,92%/97,35%, mẫu cuối cách chết 3.027/2.971 s mù — không chứng minh được GHIM hay KHÔNG GHIM lúc chết) + Replay #286 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (gen 52: 10 poll, dừng ghi 02:41:56Z ở dpkg 1.423/gst_sys 269, không REPLAY_DONE, mù 2.615 s tới giờ chết) + Replay #287 = FULL (gen 53: REPLAY_DONE 03:51:46Z dpkg 1.569/gst_sys 269, postboot poll0 exit=0, 102 poll FULL) — FULL tích lũy đề xuất 32 → 33, chuỗi đề xuất 0 → 1 + RAM-min 289 ĐẦY ĐỦ-trên-quan-sát = 302.764 main / 294.936 live (120/121; mù ~34,4%/33,9% cửa) + B2 #99 = 422 + live #107 KHÔNG ĐẠT (tổng 11.748) + birefnet 289 0 WOULD-FIRE, FIRE GIỮ 2 + E-247 GIỮ 25 (run CEIL dài nhất #286 = 9 < 10; caveat đuôi mù #287 3.027 s).**
> Đợt mở 05:35:51Z 13/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z. **Boot hiện tại 8342a40f** (btime 05:32:39Z, boot_id `8342a40f-2f18-4727-a2e5-d5da3771fc1c` — kiểm trực tiếp 05:36:34Z; khả năng #288/reboot #107, #287 chết, parent phán). 0 mẫu boot=8342a40f trong cả hai sampler tại snapshot 05:37:04Z.
> Neo aggregate 289 §14.2 (f): Replay #285 FAIL, FULL tích lũy GIỮ 32, chuỗi GIỮ 0; pin #285 KĐDK-có-CEIL FINAL; E-247 GIỮ 25; RAM-min 288 302.640/277.480 (108/108); B2 #98 281; live #106 KHÔNG ĐẠT tổng 11.627; birefnet FIRE GIỮ 2; suppressed tổng 179 (sau W1-289 +27). (q) giao T5-290: pin/Replay #286/#287 + RAM-min 289.
> **Gate:** kit snapshot 05:37:04Z, analyzer ghi+chạy 05:37:17Z, xcheck 05:37:31Z, LIMITS này, .done, paths đều qua gate-check mọi đường marker (`/tmp`, hidden_files, repo-1, `round*-t4/` — cả W1-ACTIVE lẫn DECODE-MEASURING) với `|| exit 1` trong cùng lệnh ghi. KHÔNG PUSH.

## §0. Bối cảnh + boot + hằng số

- **Boot #286** (btime 02:34:52Z, `7af61380-9d95-448a-a6ae-2663c1148d9c`): CHẾT 03:25:31Z (reboot #106, §14.2-289 (b)), sống 3.039 s. **Boot #287** (btime 03:25:31Z, `f2190a67-2e7b-4a26-a46e-33a72198d70c`): CHẾT 05:32:39Z (btime boot hiện tại; khả năng reboot #107, parent phán), sống 7.628 s. **Boot hiện tại 8342a40f**: btime 05:32:39Z, 192 s trước đợt mở; 0 mẫu tại snapshot.
- **Lan 289 dừng giữa đời #287 và không relaunch:** mẫu cuối main 04:42:12Z / live 04:43:08Z (3.027/2.971 s trước giờ chết); replay watcher gen 53 poll cuối 04:42:45Z; B2 spike cuối 04:37:38Z. Cùng bệnh đợt 288 (lan dừng ~69 phút trước khi boot chết): đợt này lan/watcher dừng ~50 phút trước khi #287 chết, không ai relaunch trong phần còn lại của cửa W289.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W289 = [02:35:51Z, 05:35:51Z). Khung tail pin: death = btime kế − last; last+40 bảo thủ; death+40.

## §1. Replay #286 FAIL/KHÔNG FULL + #287 FULL FINAL-trên-quan-sát

- **#286 — FAIL/KHÔNG FULL FINAL-trên-quan-sát.** Gen 52 (pid 4838, spawn 02:37:22Z, log `round289-t56/replay-watch-289.log`): chỉ **10 poll ghi** (02:37:22–02:41:56Z), dpkg leo 340→415→…→**1.423**, gst_sys 32→107→269 (4 poll cuối gst_sys=269), apt còn chạy ở poll cuối (apt=[20233]); **không REPLAY_DONE, không postboot poll0**. Log dừng ghi 02:41:56Z — **mù 2.615 s tới giờ chết 03:25:31Z**. Không bằng chứng FULL trên quan sát (chuẩn 1.569/269 + poll0 exit=0); khớp §14.2-289 (g) POSTBOOT #286 KHÔNG PASS. Caveat ghi rõ: dpkg đang leo nhanh (1.423 lúc 02:41:56Z) và #287 thừa hưởng trạng thái 1.569/269, nên replay có thể đã hoàn tất trong khoảng mù — nhưng không quan sát được thì không tính FULL (cùng lớp #276/#277/#281/#282/#284/#285 FAIL-trên-quan-sát).
- **#287 — FULL FINAL-trên-quan-sát.** Gen 53 (spawn 03:26:39Z theo §14.2-289 (g), log `round289-t56/replay-watch-289-gen53.log`): 97 dòng poll bị nuốt trong cửa W1 (W1-SKIP-SUMMARY 03:51:48Z), poll ghi đầu 03:51:46Z đã ở **dpkg 1.569/gst_sys 269**; `REPLAY_DONE 03:51:46Z dpkg_lines=1569 gst_sys=269`, **postboot poll0 exit=0** (hoàn tất 03:51:48Z), OBSERVE-ONLY "replay-day-du"; **102 poll FULL** ghi tới 04:42:45Z, mọi poll 1.569/269. Đạt chuẩn FULL thật (khác nhãn REPLAY_DONE dở dang của #285: 1.750/120 + poll0 exit=1). Watcher dừng ghi 04:42:45Z, mù 2.994 s tới giờ chết — nhưng FULL đã chứng minh xong trước khoảng mù, không caveat.
- **Đếm FULL đề xuất (parent quyết): tích lũy 32 → 33 (#286 FAIL +0, #287 FULL +1); chuỗi 0 → 1** (FAIL rồi FULL theo thứ tự thời gian).
- **Boot hiện tại 8342a40f (khả năng #288): 0 poll replay, 0 mẫu sampler tại snapshot 05:37:04Z** — T5-291 phán khi boot chết (cần lan 290 relaunch + watcher gen kế của T56-290).

## §2. Pin #286 KHÔNG GHIM FINAL + pin #287 KĐDK FINAL-trên-quan-sát

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (ratio <1 = ĐẠT); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK/KHÔNG QUAN SÁT = còn lại.

- **#286: 49 mẫu/sampler** (02:37:15–03:25:18Z main / –03:25:15Z live), **12 CEIL cả hai** (run 9 @03:05:17–03:13:17Z main / 03:05:15–03:13:15Z live, cách nhau 5 mẫu dưới CEIL, run 3 @03:19:17–03:21:17Z / 03:19:15–03:21:15Z), **24 mẫu ≥6M**, maxbal 6.443.824 (**100,00% CEIL**) cả hai, maxgap 61/60 s, maxrise 228.260 kB/min cả hai, minavail 302.764 main / 294.936 live. **Mẫu cuối bal 4.777.056 (74,13% CEIL, gap 1.666.768) cách chết 13 s main / 16 s live** — balloon đã xả xa CEIL trước khi chết.
  - C2: repin 438,1 s, ratio death 33,702× main / 27,383× live (last+40: 10,953×; death+40: 8,266×/7,824×) — ĐẠT mọi khung. C3: burst cần death 128.213/104.173 kB/s ≫ 9.200 — ĐẠT. C4: bound death 4.896.656 (75,99%) main / 4.924.256 (76,42%) live, death+40 81,70%/82,13% — < CEIL mọi khung. **Kết luận: pin #286 = KHÔNG GHIM FINAL** (cả hai sampler; dù có 12 CEIL giữa đời, lúc chết balloon ở 74,13% và không thể leo lại CEIL trong 13–16 s theo mọi thước).
- **#287: 71 mẫu main / 72 mẫu live** (03:32:07–04:42:12Z main / –04:43:08Z live), **0 CEIL cả hai**, maxbal 6.180.952 (**95,92%**) main / 6.273.312 (**97,35%**) live (mẫu cuối cũng là maxbal cả hai), ge6M 2/3, maxgap 61 s, maxrise 314.740/324.152 kB/min, minavail 364.492/371.884. **Mẫu cuối cách chết 3.027 s main / 2.971 s live** (lan dừng, §0).
  - C2: repin 50,1 s main / 31,6 s live ≪ đuôi 3.027/2.971 s (ratio 0,017×/0,011×) — repin hoàn toàn khả thi trong khoảng mù. C4 bound đuôi death ≫ CEIL (528,09%/521,53%). Không chứng minh được KHÔNG GHIM; đồng thời 0 CEIL trên quan sát nên không chứng minh được GHIM. **Kết luận: pin #287 = KĐDK FINAL-trên-quan-sát** (đuôi mù ~50 phút; khác pin #285 KĐDK-có-CEIL ở chỗ #287 không chạm CEIL lần nào trên quan sát, nhưng mẫu cuối kề CEIL 95,92%/97,35%).
- Pin boot hiện tại 8342a40f: 0 mẫu tại snapshot; T5-291 phán khi boot chết.

## §3. E-247 — GIỮ 25 (VẪN MỞ, cận dưới trên quan sát)

- Chuẩn ghìm: run CEIL ≥10 mẫu, gộp chặt theo #200. **#286: 12 CEIL nhưng run liên tục dài nhất 9** (9 + 3, cách nhau 5 mẫu dưới CEIL) — không đạt chuẩn ≥10 liên tục; đuôi sau run cuối chỉ 4 mẫu (03:21→03:25) rồi chết, không khoảng mù nào chứa run ≥10 bị giấu trên #286. **#287: 0 CEIL trên quan sát** nhưng đuôi mù 3.027 s (~50 mẫu kỳ vọng) hoàn toàn có thể chứa run CEIL ≥10.
- **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; 25 là cận dưới trên phạm vi quan sát được, caveat chính nay là đuôi mù #287 (thay caveat đuôi mù #285 đợt trước).

## §4. RAM-min 289 ĐẦY ĐỦ-trên-quan-sát + B2 #99 ĐẦY ĐỦ-trên-quan-sát

### §4a. RAM-min 289 = 302.764 main / 294.936 live (120/121)
- **Main min 302.764 kB @03:05:17Z** (boot #286, bal đúng CEIL, load1 1,13). **Live min 294.936 kB @03:05:15Z** (boot #286, bal đúng CEIL, load1 1,13). Khớp snapshot LIVE của T9-289 (302.764/294.936, n=111/111 lúc 04:34Z) — phần đuôi sau 04:34Z không có min mới. Min thật trong khoảng mù không biết được.
- Main n=120 (49 #286 + 71 #287): maxavail 2.885.352 @04:20:12Z (45,86% GUARD); mean 1.109.129,0; ≥1MiB 55; <512k 24; <300k 0; CEIL 12; load1max 15,41. Live n=121 (49 + 72): maxavail 2.967.556 @04:20:08Z (47,17% GUARD); mean 1.103.016,7; ≥1MiB 55; <512k 25; <300k 1; CEIL 12; load1max 15,41.
- **Khoảng mù trong W289:** đầu mù 84 s (02:35:51→02:37:15Z, relaunch lan); **gap reboot 409 s main / 412 s live** (03:25:18/03:25:15→03:32:07Z, qua reboot #106); **đuôi mù 3.219 s main / 3.163 s live** (04:42:12/04:43:08→05:35:51Z, gồm ~3.027/2.971 s cuối đời #287 + 192 s đầu boot hiện tại). Tổng mù 3.712 s main (**~34,4%**) / 3.659 s live (**~33,9%**) — nhẹ hơn 288 (~40,5%) nhưng vẫn 1/3 cửa; số "đầy đủ" là đầy đủ trên mẫu quan sát được.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 289 = 294.936 kB, cách kỷ lục 137.976 kB).

### §4b. B2 #99 ĐẦY ĐỦ-trên-quan-sát = 422 spike (spike cuối 04:37:38Z)
- **n=422** trong W289 (đầu 02:37:15Z load1 7,34 boot #286; cuối 04:37:38Z load1 3,05 boot #287; theo giờ 02: 137, 03: 152, 04: 133; theo boot #286: 187, #287: 235; load1max 16,4). GATE-SUPPRESSED: dòng mới 03:48:53–03:49:55Z count=27 (cửa W1-289, đã tính trong tổng 179 của §14.2-289 (o)), 0 dòng suppressed nào khác trong W289, **tổng suppressed GIỮ 179** (cận dưới).
- **Đuôi mù B2:** spike cuối 04:37:38Z, cửa đóng 05:35:51Z — ~58 phút cuối cửa không spike ghi (watcher dừng cùng lan ~04:42Z); 422 là đếm đầy đủ trên phạm vi quan sát được.

## §5. Live #107 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 11.748 + birefnet 289 0 WOULD-FIRE

- 121 mẫu live trong W289, max avail **2.967.556 kB @04:20:08Z = 47,17% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#107). Tổng live = **11.627 + 121 = 11.748**. Birefnet 289: 0 WOULD-FIRE (n=121, consec≥1: 0, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat mù ~33,9% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-290 — CLEAR ở mọi lần ghi của T5
- Gate-check mọi đường marker (`/tmp/W1-ACTIVE`, `/tmp/DECODE-MEASURING`, hidden_files gốc, repo-1 gốc, `round*-t4/` cả hai marker) với `|| exit 1` thật trong cùng lệnh ghi: kit snapshot 05:37:04Z CLEAR (kiểm 2 lần trong lệnh); analyzer ghi+chạy 05:37:17Z CLEAR; xcheck 05:37:31Z CLEAR; LIMITS này CLEAR (giờ trong log lệnh ghi); .done + paths gate-check lại trước khi ghi. Bài học §14.2-289 (p)(9) (gate chỉ kiểm /tmp là lỗ hổng) đã áp: không đường marker nào bị bỏ. Nếu DECODE-290 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập
1. Analyzer `round290-t5/t5-290-analyze.py` (exit 0, output `t5-290-analyze.out`): parse snapshot thô, pin C1–C4 + runs #286/#287 cả hai sampler, RAM/B2/live/birefnet/E-247/replay gen52/gen53. 2. Xcheck `t5-290-xcheck.txt` (awk/grep tay): main/live #286 n=49/49 CEIL 12/12, #287 n=71/72 CEIL 0/0, boot hiện tại 0/0, W289 n=120/121 min 302.764/294.936, B2 422, gen52 10 poll, gen53 103 dòng 1.569/269 (102 poll + 1 REPLAY_DONE) — khớp analyzer từng số.
- Kiểm tay: 137+152+133 = 422 ✓; 187+235 = 422 ✓; 11.627 + 121 = 11.748 ✓; (84+409+3.219)/10.800 = 34,37% ✓; 294.936 − 156.960 = 137.976 ✓; #286 sống 03:25:31 − 02:34:52 = 3.039 s ✓; #287 sống 05:32:39 − 03:25:31 = 7.628 s ✓; mù Replay #286 03:25:31 − 02:41:56 = 2.615 s ✓; đuôi pin #287 05:32:39 − 04:42:12 = 3.027 s ✓.

### §6c. Đính chính / ghi nhận
1. **Lan/watcher dừng giữa đời #287 (~04:42Z) và không relaunch suốt ~50 phút còn lại của cửa W289** — hệ quả: pin #287 KĐDK thay vì phán được GHIM/KHÔNG GHIM, E-247 caveat đuôi mù #287, RAM/B2/live 289 là cận trên ~66% cửa quan sát được. Bệnh lặp lại đợt thứ hai liên tiếp (288: dừng ~01:25Z; 289: dừng ~04:42Z); cơ chế giữ/relaunch lan vẫn là nợ đo lường lớn nhất, T9-290 relaunch lan trên boot sống + giữ tới cuối đời boot là việc then chốt.
2. **Replay #286 mù 2.615 s sau poll cuối dpkg 1.423** — watcher gen 52 dừng ghi sớm (02:41:56Z, chỉ 10 poll) trong khi boot còn sống thêm 43,6 phút; FULL có thể đã xảy ra trong khoảng mù nhưng không tính được. Ngược lại #287 FULL chứng minh trọn (1.569/269 + poll0 exit=0 + 102 poll FULL).
3. **Balloon chạm CEIL thật trên #286** (12 mẫu, run 9+3, avail xuống 294.936 kB live) nhưng xả về 74,13% trước khi chết — pin KHÔNG GHIM dù CEIL giữa đời; run 9 là run CEIL dài nhất kể từ… trên quan sát gần đây vẫn < chuẩn E-247 ≥10 (suýt đạt).
4. **Snapshot đóng băng lúc 05:37:04Z** — log dùng chung chưa có mẫu boot hiện tại; mọi số tính trên snapshot kit, cửa W289 đóng 05:35:51Z.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-291 / T9-290
- **Pin #286 = KHÔNG GHIM FINAL (12 CEIL run 9+3, mẫu cuối 74,13% cách chết 13 s). Pin #287 = KĐDK FINAL-trên-quan-sát (0 CEIL, maxbal 97,35% live, đuôi mù 3.027 s). Replay #286 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (1.423/269, mù 2.615 s); Replay #287 = FULL (1.569/269, poll0 exit=0); FULL tích lũy đề xuất 32 → 33, chuỗi đề xuất 0 → 1 (parent quyết). E-247 GIỮ 25** (run dài nhất 9 < 10; caveat đuôi mù #287; VẪN MỞ). **RAM-min 289 ĐẦY ĐỦ-trên-quan-sát 302.764/294.936 (120/121) — KHÔNG KỶ LỤC**, mù ~34,4%/33,9% cửa. **B2 #99 ĐẦY ĐỦ-trên-quan-sát 422** (suppressed tổng GIỮ 179). **Live #107 KHÔNG ĐẠT, tổng 11.748.** **Birefnet 289 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay boot hiện tại 8342a40f (khả năng #288): T5-291 phán khi boot chết (cần lan 290 relaunch trên boot sống + ghi tới cuối đời boot + watcher gen kế của T56-290). Boot hiện tại 8342a40f (05:32:39Z), reboot 192 s trước đợt mở — parent phán THẬT/KHÔNG + số thứ tự (#107?).
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-290 không stage gì ngoài 3 cờ của lane, KHÔNG PUSH.**

### §7b. Trạng thái nộp — trước FREEZE 07:35Z
- [x] Kit `round290-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay gen52/gen53 (05:37:04Z, gate CLEAR mọi đường marker).
- [x] LIMITS → `docs/PHASE9_ROUND290_T5_LIMITS.md` (gate-check mọi đường marker trong cùng lệnh ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND290_T5_LIMITS.md.done`, gate-check trong cùng lệnh); paths `~/workspace/repo-1-push/paths-loop/phase9-round290-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check trong cùng lệnh).
