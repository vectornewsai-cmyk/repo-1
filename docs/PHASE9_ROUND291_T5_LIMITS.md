# PHASE9_ROUND291_T5_LIMITS.md — T5-291 (pin #288 KHÔNG GHIM FINAL + pin #289 KĐDK/KHÔNG QUAN SÁT + Replay #288 FULL / #289 FAIL + RAM-min 290 342.336/346.584 + E-247 GIỮ 25)

> **T5-291 — pin #288 (8342a40f) = KHÔNG GHIM FINAL (95/95 mẫu cả hai sampler tới sát giờ chết, 0 CEIL, maxbal 94,33%, mẫu cuối 91,99% CEIL; C2 ratio 2,82×/2,89–3,13×, C3 burst cần 12.903–14.337 > BURST_MAX 9.200, C4 bound 97,13–97,70% < CEIL mọi khung) + pin #289 (60392758) = KĐDK/KHÔNG QUAN SÁT FINAL-trên-quan-sát (0 mẫu cả hai sampler suốt đời 5.034 s — lan không relaunch sau reboot cuối đợt 290) + Replay #288 = FULL (gen 54: REPLAY_DONE 06:17:42Z dpkg 1.569/gst_sys 269, postboot poll0 exit=0, 108 poll FULL) + Replay #289 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (0 watcher, 0 poll suốt đời boot) — FULL tích lũy đề xuất 33 → 34, chuỗi đề xuất 1 → 0 (FULL #288 rồi FAIL #289) + RAM-min 290 ĐẦY ĐỦ-trên-quan-sát = 342.336 main / 346.584 live (95/95; mù ~47,7% cửa, toàn bộ đời #289 mù) + B2 #100 = 283 + live #108 KHÔNG ĐẠT (tổng 11.843) + birefnet 290 0 WOULD-FIRE, FIRE GIỮ 2 + E-247 GIỮ 25 (0 CEIL #288 quan sát trọn đời; caveat #289 mù toàn bộ).**
> Đợt mở 08:35:51Z 13/12/2026; FREEZE 10:35Z; hạn cứng 11:35Z. **Boot hiện tại 0fb50db0** (btime 08:35:06Z, boot_id `0fb50db0-77ee-47e0-ba54-75d1565067ac` — kiểm trực tiếp 08:36:34Z; khả năng #290, #289 chết 45 s trước đợt mở, parent phán). 0 mẫu boot=0fb50db0 trong cả hai sampler tại snapshot 08:37:10Z.
> Neo aggregate 290 §14.2 (f): Replay #286 FAIL/#287 FULL, FULL tích lũy 33, chuỗi 1; pin #286 KHÔNG GHIM FINAL, pin #287 KĐDK FINAL-trên-quan-sát; E-247 GIỮ 25; RAM-min 289 302.764/294.936 (120/121); B2 #99 422; live #107 KHÔNG ĐẠT tổng 11.748; birefnet FIRE GIỮ 2; suppressed tổng 179. (q) giao T5-291: pin/Replay #288/#289 + RAM-min 290.
> **Gate:** kit snapshot 08:37:10Z, analyzer ghi+chạy 08:37:27Z, xcheck 08:37:35Z, LIMITS này, .done, paths đều qua gate-check mọi đường marker (`/tmp`, hidden_files, repo-1, `round*-t4/` — cả W1-ACTIVE lẫn DECODE-MEASURING) với `|| exit 1` trong cùng lệnh ghi. KHÔNG PUSH.

## §0. Bối cảnh + boot + hằng số

- **Boot #288** (btime 05:32:39Z, `8342a40f-2f18-4727-a2e5-d5da3771fc1c`): CHẾT 07:11:12Z (reboot #108, §14.2-290 (b)), sống 5.913 s. **Boot #289** (btime 07:11:12Z, `60392758-ac92-4867-b7c0-26ea4b55e695`): CHẾT 08:35:06Z (btime boot hiện tại; khả năng reboot #109, parent phán), sống 5.034 s. **Boot hiện tại 0fb50db0**: btime 08:35:06Z, 45 s trước đợt mở; 0 mẫu tại snapshot.
- **Lan/watcher KHÔNG relaunch trên #289:** mẫu sampler cuối 07:11:16Z main / 07:11:13Z live (boot #288, lệch đồng hồ +4/+1 s so với btime kế), replay gen 54 poll cuối 07:11:32Z, B2 spike cuối 06:40:24Z. Không file replay-watch nào mới sau 07:00Z ngoài gen 54; 0 mẫu/poll boot=60392758 ở mọi log. Bệnh relaunch lặp đợt thứ ba liên tiếp (288, 289, nay 290) và nặng nhất: lần này mù toàn bộ một đời boot.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W290 = [05:35:51Z, 08:35:51Z). Khung tail pin: death = btime kế − last; last+40 bảo thủ; death+40.

## §1. Replay #288 FULL + #289 FAIL/KHÔNG FULL FINAL-trên-quan-sát

- **#288 — FULL FINAL-trên-quan-sát.** Gen 54 (pid 5370, spawn 05:37:31Z, log `round290-t56/replay-watch-290-gen54.log`): 8 poll ghi đầu dpkg 2/gst_sys 0 (apt=[819] đang chạy), 123 dòng poll bị nuốt trong cửa DECODE/W1 (W1-SKIP-SUMMARY 06:17:42Z), poll ghi kế 06:17:42Z đã ở **dpkg 1.569/gst_sys 269**; `REPLAY_DONE 06:17:42Z`, **postboot poll0 exit=0** cùng giây, OBSERVE-ONLY "replay-day-du"; **108 poll FULL** ghi tới 07:11:32Z, mọi poll 1.569/269. Đạt chuẩn FULL thật, khớp §14.2-290 (g) POSTBOOT #288 PASS/OBSERVE-ONLY. FULL đã chứng minh xong ~54 phút trước giờ chết, không caveat.
- **#289 — FAIL/KHÔNG FULL FINAL-trên-quan-sát.** Không watcher gen kế nào spawn trên #289 (tìm file replay-watch mới sau 07:00Z: chỉ gen 54 của #288), **0 poll** suốt đời boot 07:11:12–08:35:06Z. Không bằng chứng FULL trên quan sát (chuẩn 1.569/269 + poll0 exit=0); replay có thể đã tự hoàn tất trong khoảng mù nhưng không quan sát được thì không tính FULL (cùng lớp #276/#277/#281/#282/#284/#285/#286 FAIL-trên-quan-sát — nhưng các boot đó còn có poll một phần, #289 là 0 poll tuyệt đối).
- **Đếm FULL đề xuất (parent quyết): tích lũy 33 → 34 (#288 FULL +1, #289 FAIL +0); chuỗi 1 → 0** (FULL rồi FAIL theo thứ tự thời gian; chuỗi trung gian sau #288 là 2).
- **Boot hiện tại 0fb50db0 (khả năng #290): 0 poll replay, 0 mẫu sampler tại snapshot 08:37:10Z** — T5-292 phán khi boot chết (cần lan 291 relaunch + watcher gen kế của T56-291).

## §2. Pin #288 KHÔNG GHIM FINAL + pin #289 KĐDK/KHÔNG QUAN SÁT FINAL-trên-quan-sát

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (ratio <1 = ĐẠT); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK/KHÔNG QUAN SÁT = còn lại.

- **#288: 95 mẫu/sampler** (05:37:11–07:11:16Z main / –07:11:13Z live, mẫu cuối sát giờ chết, lệch đồng hồ +4/+1 s), **0 CEIL cả hai**, maxbal 6.078.364 (**94,33% CEIL**) cả hai, ge6M 2/2, maxgap 61 s, maxrise 274.592 kB/min cả hai, minavail 342.336 main / 346.584 live. **Mẫu cuối bal 5.927.708 (91,99% CEIL, gap 516.116)**.
  - C2: repin 112,8 s, ratio last+40 2,819× cả hai, death+40 3,133× main / 2,892× live — ĐẠT mọi khung. C3: burst cần last+40 12.903 kB/s, death+40 14.337/13.234 kB/s > 9.200 — ĐẠT. C4: bound last+40 6.295.708 (97,70%), death+40 97,13%/97,56% — < CEIL mọi khung. **Kết luận: pin #288 = KHÔNG GHIM FINAL** (cả hai sampler; balloon không chạm CEIL lần nào trong đời quan sát trọn vẹn tới giờ chết và không thể leo lại CEIL trong đuôi theo mọi thước).
- **#289: 0 mẫu cả hai sampler** suốt đời 5.034 s (lan không relaunch, §0). Không chứng minh được KHÔNG GHIM, cũng không chứng minh được GHIM. **Kết luận: pin #289 = KĐDK/KHÔNG QUAN SÁT FINAL-trên-quan-sát** (mù toàn bộ đời boot — nặng hơn pin #287 KĐDK đuôi mù 3.027 s, vì #287 còn 71/72 mẫu).
- Pin boot hiện tại 0fb50db0: 0 mẫu tại snapshot; T5-292 phán khi boot chết.

## §3. E-247 — GIỮ 25 (VẪN MỞ, cận dưới trên quan sát)

- Chuẩn ghìm: run CEIL ≥10 mẫu, gộp chặt theo #200. **#288: 0 CEIL** trên quan sát trọn đời tới giờ chết — không run nào bị giấu. **#289: 0 mẫu** — toàn bộ 5.034 s (~84 mẫu kỳ vọng) hoàn toàn có thể chứa run CEIL ≥10.
- **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; 25 là cận dưới trên phạm vi quan sát được, caveat chính nay là #289 mù toàn bộ (thay caveat đuôi mù #287 đợt trước).

## §4. RAM-min 290 ĐẦY ĐỦ-trên-quan-sát + B2 #100 ĐẦY ĐỦ-trên-quan-sát

### §4a. RAM-min 290 = 342.336 main / 346.584 live (95/95)
- **Main min 342.336 kB @07:08:16Z** (boot #288, bal 6.078.364 = 94,33% CEIL, load1 0,30). **Live min 346.584 kB @06:07:11Z** (boot #288, bal 4.804.656 = 74,56% CEIL, load1 1,84). Min thật trong khoảng mù (toàn bộ #289) không biết được.
- Main n=95 (toàn bộ #288): maxavail 2.562.460 @05:43:11Z (40,73% GUARD); mean 1.130.563,1; ≥1MiB 48; <512k 7; <300k 0; CEIL 0; load1max 9,05. Live n=95: maxavail 2.540.788 @05:43:11Z (40,38% GUARD); mean 1.141.101,6; ≥1MiB 49; <512k 8; <300k 0; CEIL 0; load1max 9,05.
- **Khoảng mù trong W290:** đầu mù 80 s (05:35:51→05:37:11Z, relaunch lan); không gap nội bộ >120 s; **đuôi mù 5.075 s main / 5.078 s live** (07:11:16/07:11:13→08:35:51Z, gồm toàn bộ đời #289 5.034 s + 45 s đầu boot hiện tại, trừ lệch đồng hồ). Tổng mù ~5.155 s main (**~47,7%**) / ~5.158 s live (**~47,8%**) — nặng hơn 289 (~34,4%) và 288 (~40,5%); số "đầy đủ" là đầy đủ trên mẫu quan sát được, gần nửa cửa mù.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 290 = 346.584 kB, cách kỷ lục 189.624 kB).

### §4b. B2 #100 ĐẦY ĐỦ-trên-quan-sát = 283 spike (spike cuối 06:40:24Z)
- **n=283** trong W290 (đầu 05:37:11Z load1 3,74; cuối 06:40:24Z load1 3,07; theo giờ 05: 112, 06: 171; toàn bộ boot #288; load1max 10,15). GATE-SUPPRESSED: 0 dòng mới trong W290 (dòng cuối vẫn là 03:49:55Z count=27 của cửa 289), **tổng suppressed GIỮ 179** (cận dưới).
- **Đuôi mù B2:** spike cuối 06:40:24Z, cửa đóng 08:35:51Z — ~115 phút cuối cửa không spike ghi (watcher dừng 06:40Z, trước cả reboot 07:11Z; không relaunch trên #289); 283 là đếm đầy đủ trên phạm vi quan sát được.

## §5. Live #108 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 11.843 + birefnet 290 0 WOULD-FIRE

- 95 mẫu live trong W290, max avail **2.540.788 kB @05:43:11Z = 40,38% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#108). Tổng live = **11.748 + 95 = 11.843**. Birefnet 290: 0 WOULD-FIRE (n=95, consec≥1: 0, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat mù ~47,8% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-291 — CLEAR ở mọi lần ghi của T5
- Gate-check mọi đường marker (`/tmp/W1-ACTIVE`, `/tmp/DECODE-MEASURING`, hidden_files gốc, repo-1 gốc, `round*-t4/` cả hai marker) với `|| exit 1` thật trong cùng lệnh ghi: kit snapshot 08:37:10Z CLEAR; analyzer ghi+chạy 08:37:27Z CLEAR; xcheck 08:37:35Z CLEAR; LIMITS này CLEAR (giờ trong log lệnh ghi); .done + paths gate-check lại trước khi ghi. Nếu DECODE-291 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập
1. Analyzer `round291-t5/t5-291-analyze.py` (exit 0, output `t5-291-analyze.out`): parse snapshot thô, pin C1–C4 + runs #288/#289 cả hai sampler, RAM/B2/live/birefnet/E-247/replay gen54. 2. Xcheck `t5-291-xcheck.txt` (awk/grep tay): main/live #288 n=95/95, #289 n=0/0, W290 n=95/95 min 342.336/346.584, CEIL 0, B2 283, gen54 116 poll / 108 FULL — khớp analyzer từng số.
- Kiểm tay: 112+171 = 283 ✓; 11.748 + 95 = 11.843 ✓; (80+5.075)/10.800 = 47,73% ✓; 346.584 − 156.960 = 189.624 ✓; #288 sống 07:11:12 − 05:32:39 = 5.913 s ✓; #289 sống 08:35:06 − 07:11:12 = 5.034 s ✓; 8 poll dpkg-2 + 108 poll FULL = 116 ✓.

### §6c. Đính chính / ghi nhận
1. **Lan/watcher không relaunch trên #289 — mù toàn bộ một đời boot (5.034 s), bệnh relaunch đợt thứ ba liên tiếp và nặng nhất.** Hệ quả: pin #289 KĐDK/KHÔNG QUAN SÁT, Replay #289 FAIL 0 poll, E-247 caveat #289, RAM/B2/live 290 là cận trên ~52% cửa quan sát được. T9-291 relaunch lan trên boot sống + giữ tới cuối đời boot + watcher gen kế là việc then chốt; cơ chế autotrigger hiện tại rõ ràng không tự phục hồi sau reboot cuối đợt.
2. **B2 watcher dừng 06:40:24Z, ~31 phút trước reboot 07:11:12Z** — đuôi B2 mù bắt đầu trước khi boot chết, không chỉ do reboot.
3. **Balloon #288 không chạm CEIL lần nào** (max 94,33%, mẫu cuối 91,99%) — pin KHÔNG GHIM sạch nhất trong các boot gần đây; đối nghịch #286 chạm CEIL 12 mẫu.
4. **Snapshot đóng băng lúc 08:37:10Z** — log dùng chung chưa có mẫu boot hiện tại; mọi số tính trên snapshot kit, cửa W290 đóng 08:35:51Z.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-292 / T9-291
- **Pin #288 = KHÔNG GHIM FINAL (0 CEIL, maxbal 94,33%, mẫu cuối 91,99%). Pin #289 = KĐDK/KHÔNG QUAN SÁT FINAL-trên-quan-sát (0 mẫu toàn bộ đời). Replay #288 = FULL (1.569/269, poll0 exit=0, 108 poll FULL); Replay #289 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (0 watcher, 0 poll); FULL tích lũy đề xuất 33 → 34, chuỗi đề xuất 1 → 0 (parent quyết). E-247 GIỮ 25** (caveat #289 mù toàn bộ; VẪN MỞ). **RAM-min 290 ĐẦY ĐỦ-trên-quan-sát 342.336/346.584 (95/95) — KHÔNG KỶ LỤC**, mù ~47,7% cửa. **B2 #100 ĐẦY ĐỦ-trên-quan-sát 283** (suppressed tổng GIỮ 179). **Live #108 KHÔNG ĐẠT, tổng 11.843.** **Birefnet 290 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay boot hiện tại 0fb50db0 (khả năng #290): T5-292 phán khi boot chết (cần lan 291 relaunch trên boot sống + ghi tới cuối đời boot + watcher gen kế của T56-291). Boot hiện tại 0fb50db0 (08:35:06Z), reboot 45 s trước đợt mở — parent phán THẬT/KHÔNG + số thứ tự (#109?).
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-291 không stage gì ngoài 3 cờ của lane, KHÔNG PUSH.**

### §7b. Trạng thái nộp — trước FREEZE 10:35Z
- [x] Kit `round291-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay gen54, postboot poll0 #288 (08:37:10Z, gate CLEAR mọi đường marker).
- [x] LIMITS → `docs/PHASE9_ROUND291_T5_LIMITS.md` (gate-check mọi đường marker trong cùng lệnh ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND291_T5_LIMITS.md.done`, gate-check trong cùng lệnh); paths `~/workspace/repo-1-push/paths-loop/phase9-round291-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check trong cùng lệnh).
