# PHASE9_ROUND299_T5_LIMITS.md — T5-299 (pin #304 KĐDK-đứt-quan-sát + Replay #304 FULL + RAM-min 298 269.532/372.060 + B2 #108 = 1 ghi / gate-bug + E-247 GIỮ 25)

> **T5-299 — pin #304 (a9b2b1fe) = KĐDK-đứt-quan-sát FINAL-trên-quan-sát đề xuất (101/101 mẫu 08:37:40–10:17:47/10:17:42Z, 0 CEIL, maxbal 6.020.268 = 93,43% CEIL @10:16:47/10:16:42Z, mẫu cuối 5.886.144 = 91,35% — nhưng toàn bộ lan dừng ghi ~10:17Z trong khi boot sống tới 11:35:01Z, đuôi mù 4.634/4.639 s nên khung death/death+40 gãy cả C2/C3/C4, chỉ khung last+40 đạt; không phán được KHÔNG GHIM/GHIM) + Replay #304 = FULL đề xuất (gen64: 109 poll ghi + 89 poll bỏ ghi, FULL đầu 08:39:20Z dpkg 1.569/gst_sys 269, REPLAY_DONE 08:39:50Z, postboot poll0 exit=0, 107 poll FULL — FULL tích lũy đề xuất 36 → 37, chuỗi đề xuất 0 → 1) + RAM-min 298 ĐẦY ĐỦ-trên-quan-sát = 269.532 main / 372.060 live (101/101; mù ~44,4% cửa, đuôi mù 4.684/4.689 s từ ~10:17Z tới cuối cửa) + B2 #108 = 1 spike GHI ĐƯỢC (08:37:40Z load1 7,02) nhưng b2watch bị gate vĩnh viễn từ 08:37:45Z do đường gate `round298-t4` thiếu `/W1-ACTIVE` (thư mục tồn tại = marker giả) — số spike thật/suppressed trong bộ nhớ mất khi lan dừng, tổng suppressed trên đĩa GIỮ 179 là cận dưới + live #116 KHÔNG ĐẠT (tổng 12.642) + birefnet 298 0 WOULD-FIRE, FIRE GIỮ 2 + E-247 GIỮ 25 (run CEIL dài nhất quan sát #304 = 0; caveat đuôi mù 4.634 s chứa nổi run ≥10).**
> Đợt mở 11:35:51Z 14/12/2026; FREEZE 13:35Z; hạn cứng 14:35Z. **Boot #304 a9b2b1fe chết 11:35:01Z** (btime 08:35:08Z, sống 10.793 s); **boot hiện tại 716b1899** (btime 11:35:01Z, boot_id `716b1899-9988-4fd2-88d1-9bab6ff0ea8d` — kiểm trực tiếp 11:36:44Z + 11:37:54Z; 50 s trước đợt mở, parent phán số thứ tự/reboot THẬT-KHÔNG, khả năng #305/reboot #124). 0 mẫu sampler trên boot hiện tại tại snapshot 11:37:53Z (lan chết từ ~10:17Z trên #304, chưa relaunch — T9-299 sở hữu relaunch).
> Neo aggregate 298 §14.2(f)/(q): Replay #302 FAIL/KHÔNG FULL + #303 KHÔNG QUAN SÁT FINAL-trên-quan-sát, FULL tích lũy GIỮ 36, chuỗi GIỮ 0; pin #302 KĐDK-đứt-quan-sát, #303 KĐDK/KHÔNG QUAN SÁT FINAL-trên-quan-sát; E-247 GIỮ 25; RAM-min 297 159.612/171.336 (92/92); B2 #107 = 292; live #115 KHÔNG ĐẠT tổng 12.541; birefnet FIRE GIỮ 2; suppressed tổng 179. (q) giao T5-299: pin/Replay #304 + RAM-min 298.
> **Gate:** kit snapshot 11:37:53Z, analyzer 11:38:15Z, xcheck 11:38:35Z, LIMITS này, .done, paths đều qua gate-check mọi đường marker DECODE/W1 (find maxdepth 2 trên `/tmp`, repo-1 gốc + `hidden_files/`, hidden_files gốc — DECODE-ACTIVE/W1-ACTIVE/DECODE-MEASURING/W1-MEASURING) với `|| exit 1` thật trong cùng lệnh ghi. **Tự khai process redirect stdout:** T5-299 không spawn process nền/redirect stdout nào; analyzer/xcheck chạy foreground trong lệnh gate. KHÔNG PUSH. Không viết §14.2/MEMORY/log.

## §0. Bối cảnh + boot + hằng số

- **Boot #304** (btime 08:35:08Z, `a9b2b1fe-e5a0-4c53-ad95-ecc8b39d8883`): CHẾT 11:35:01Z, sống **10.793 s**. Lan sampler main/live + watcher gen64 + marker-watch-298/cũ relaunch 08:37:40–08:38:19Z nhưng **toàn bộ dừng ghi ~10:17Z** (poll gen64 cuối 10:17:29Z, marker-watch-298 cuối 10:17:36Z CLEAR, marker-watch cũ cuối 10:17:46Z CLEAR, mẫu live cuối 10:17:42Z, main cuối 10:17:47Z) trong khi boot còn sống thêm ~4.634 s — lan-guard-298 không ghi RELAUNCH nào sau dòng start 08:37:43Z (guard chết cùng lúc hoặc không bắt được; nguyên nhân CHƯA XÁC MINH, tái hiện đúng lỗ đợt 297). **Boot hiện tại 716b1899**: btime 11:35:01Z, 50 s trước đợt mở, 0 mẫu tại snapshot.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W298 = [08:35:51Z, 11:35:51Z) 14/12. Khung tail pin: death = btime kế − last; last+40 bảo thủ; death+40.

## §1. Replay #304 = FULL (đề xuất)

- **#304 gen64** (spawn 08:38:19Z pid 7871, log `round298-t56/replay-watch-298-gen64.log`): **109 poll ghi** (08:38:19–10:17:29Z), thêm **89 poll bỏ ghi** (W1-SKIP-SUMMARY 67 @09:15:29Z cửa DECODE + 7 @09:52:56Z + 7 @09:57:27Z + 8 @10:01:57Z các cửa W1), dpkg tiến thật 1.479 → 1.556 → **1.569** và gst_sys **269** ngay từ poll đầu, **poll FULL đầu 08:39:20Z (1.569/269)**, **REPLAY_DONE 08:39:50Z + postboot poll0 exit=0**, tổng **107 poll FULL** 1.569/269, poll cuối ghi 10:17:29Z vẫn 1.569/269. Watcher dừng ghi ~10:17Z (đuôi mù 4.652 s tới giờ chết) nhưng FULL đã đạt và giữ nguyên suốt phần quan sát được — đuôi mù không bác được FULL đã chứng minh. **Kết luận đề xuất: Replay #304 = FULL** (tiền lệ #287/#288: REPLAY_DONE + poll0 exit=0 + poll FULL; parent quyết FINAL, T56-299 phán POSTBOOT #304 cùng boot).
- **FULL tích lũy đề xuất: 36 → 37, chuỗi đề xuất: 0 → 1** (FULL đầu tiên kể từ #296, sau 5 boot liên tiếp #299–#303 không FULL: 3 FAIL + 2 không quan sát).

## §2. Pin #304 KĐDK-đứt-quan-sát

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (đạt khi burst cần > 9.200); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

- **#304: 101 mẫu/sampler** (08:37:40–10:17:47Z main / –10:17:42Z live), **0 CEIL cả hai**, maxbal 6.020.268 (93,43% CEIL) @10:16:47/10:16:42Z, ge6M 1/1, maxgap 61 s, maxrise 312.584 kB/min, minavail 269.532 main / 372.060 live. Đầu mù btime→mẫu đầu = 152 s. Mẫu cuối bal 5.886.144 (91,35%), gap 557.680: khung last+40 C2 ratio 2,676×, C3 burst cần 13.942 kB/s, C4 bound 97,06% CEIL — ĐẠT cả ba **nhưng đuôi thật tới giờ chết là 4.634 s main / 4.639 s live** (lan dừng ghi ~10:17Z, boot chết 11:35:01Z): khung death C2 ratio 0,023×, C3 burst cần 120 kB/s, C4 bound 752,95%/753,67% CEIL — **gãy cả ba**; death+40 gãy cả ba (0,023× / 119 kB/s / 758,66%/759,38%). Năm mẫu 10:12:47–10:16:47Z main tăng đều 5.498.716 → 6.020.268 (balloon đang dâng lúc lan tắt, mẫu cuối hạ một nhịp). Không loại trừ được balloon chạm CEIL trong 4.634 s mù, cũng không chứng minh được GHIM. **Kết luận đề xuất: pin #304 = KĐDK-đứt-quan-sát FINAL-trên-quan-sát** (dạng #302; khác KHÔNG GHIM #299/#297/#288 nơi mẫu cuối cách chết vài chục giây).
- Pin boot hiện tại 716b1899: 0 mẫu tại snapshot 11:37:53Z; T5-300 phán khi boot chết (cần T9-299 relaunch lan trên boot sống).

## §3. E-247 — GIỮ 25 (VẪN MỞ, cận dưới trên quan sát)

- Chuẩn ghìm: run CEIL ≥10 mẫu, gộp chặt theo #200. **#304: run dài nhất quan sát = 0** (0 CEIL/101 mẫu) nhưng đuôi mù 4.634 s (~77 mẫu kỳ vọng) hoàn toàn chứa nổi run ≥10; đầu mù 152 s (~2–3 mẫu kỳ vọng) không chứa nổi.
- **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; caveat nay là đuôi mù #304 (thay caveat đuôi mù #302 + #303 mù toàn bộ đợt trước).

## §4. RAM-min 298 ĐẦY ĐỦ-trên-quan-sát + B2 #108 = 1 ghi (gate-bug)

### §4a. RAM-min 298 = 269.532 main / 372.060 live (101/101)
- **Main min 269.532 kB @08:55:41Z** (boot #304, bal 4.791.716, load1 1,85). **Live min 372.060 kB @09:12:41Z** (boot #304, bal 4.577.200, load1 0,80). Min thật trong đuôi mù sau 10:17:47Z không biết được.
- Main n=101: maxavail 2.989.784 @10:02:46Z (47,52% GUARD); mean 1.371.752,4; ≥1MiB 68; <512k 4; <300k 1; CEIL 0; load1max 8,86. Live n=101: maxavail 2.998.704 @10:02:42Z (47,66% GUARD); mean 1.390.844,7; ≥1MiB 70; <512k 2; <300k 0; CEIL 0; load1max 8,84.
- **Khoảng mù trong W298:** đầu mù 109 s (08:35:51→08:37:40Z); không gap nội bộ >120 s; **đuôi mù 4.684 s main / 4.689 s live** (10:17:47/10:17:42→11:35:51Z, lan dừng ghi giữa cửa dù boot sống tới 11:35:01Z và lan-guard-298 không relaunch được). Tổng mù 4.793 s main (**~44,38%**) / 4.798 s live (**~44,43%**) — toàn bộ dồn ở đuôi vì lan dừng ghi ~10:17Z.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 298 = 372.060 kB).

### §4b. B2 #108 ĐẦY ĐỦ-trên-quan-sát = 1 spike ghi được — b2watch gate-bug, số thật không biết
- **n=1 trong W298** (@08:37:40Z load1 7,02 lúc relaunch, boot #304) — khớp snapshot LIVE của T9-298. Nhưng sampler ghi **28 mẫu load1 ≥3,0 trong W298** (max 8,86 @09:39:46Z) mà không spike nào nữa được ghi: nguyên nhân trên đĩa là **`b2watch-gated-298.sh` dòng 13 chứa đường gate `"$H/round298-t4"` thiếu hậu tố `/W1-ACTIVE`** — thư mục `round298-t4` sinh 08:37:45Z (5 s sau spike duy nhất) và tồn tại suốt đời boot, nên `w1_present` luôn đúng, b2watch đếm suppressed trong bộ nhớ vĩnh viễn và không bao giờ flush (marker giả không bao giờ dọn). Số suppressed trong bộ nhớ mất khi lan dừng ~10:17Z/boot chết 11:35:01Z. GATE-SUPPRESSED trên đĩa: 0 dòng mới trong W298 (dòng cuối vẫn 03:49:55Z 13/12 count=27 cửa 289; 11 dòng, tổng = 179), **tổng suppressed GIỮ 179 trên đĩa — cận dưới, KHÔNG phải số thật của W298**. T9-299 phải vá đường gate thành `round298-t4/W1-ACTIVE` (và đường đợt mới tương ứng) trước khi tin B2/suppressed bất kỳ.

## §5. Live #116 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 12.642 + birefnet 298 0 WOULD-FIRE

- 101 mẫu live trong W298, max avail **2.998.704 kB @10:02:42Z = 47,66% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252). Tổng live = **12.541 + 101 = 12.642**. Birefnet 298: 0 WOULD-FIRE (n=101, consec≥1: 0, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat mù ~44,43% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-299 — CLEAR ở mọi lần ghi của T5
- Gate-check mọi đường marker (find maxdepth 2 trên `/tmp`, repo-1, hidden_files gốc — DECODE-ACTIVE/W1-ACTIVE/DECODE-MEASURING/W1-MEASURING) với `|| exit 1` thật trong cùng lệnh ghi: kit snapshot 11:37:53Z CLEAR; analyzer 11:38:15Z CLEAR; xcheck 11:38:35Z CLEAR; LIMITS này CLEAR (giờ trong log lệnh ghi); .done + paths gate-check lại trước khi ghi. T5 không spawn process nền/redirect stdout nào (tự khai § đầu). Nếu DECODE-299 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập
1. Analyzer foreground (`round299-t5/t5-299-analyze.py` + `.out`): parse snapshot thô, pin C1–C4 + runs #304 cả hai sampler, RAM/B2/live/birefnet/E-247/replay gen64. Lưu ý: bản analyzer đầu in C2 nghịch đảo (43,290 thay vì 0,023) — đã tính lại tay theo định nghĩa C2 = gap/(maxrise/60×đuôi) khớp tiền lệ #302 (5,295×) và ghi số đúng ở §2; các số khác không đổi. 2. Xcheck `t5-299-xcheck.txt` (grep/awk tay): main/live #304 n=101/101; minmain 269.532 @08:55:41Z, minlive 372.060 @09:12:41Z; gen64 109 poll, 107 poll FULL, REPLAY_DONE + poll0 exit=0; B2 W298 = 1 spike; suppressed tổng 179 — khớp analyzer từng số.
- Kiểm tay: 12.541 + 101 = 12.642 ✓; (109 + 4.684)/10.800 = 44,38% ✓; #304 sống 11:35:01 − 08:35:08 = 10.793 s ✓; đuôi #304 11:35:01 − 10:17:47 = 4.634 s ✓; 67 + 7 + 7 + 8 = 89 poll bỏ ghi ✓.

### §6c. Đính chính / ghi nhận
1. **Lan dừng ghi giữa đời boot sống, lần nữa:** toàn bộ lan (sampler main/live, gen64, marker-watch-298/cũ) dừng ~10:17Z trên #304 dù boot sống tới 11:35:01Z và lan-guard-298 0 RELAUNCH — đúng lỗ đợt 297 (lan-guard-297 cũng 0 RELAUNCH). Hệ quả: pin #304 KĐDK (đuôi mù 4.634 s), W298 mù ~44,4%. Sở hữu relaunch/guard thuộc T9-299.
2. **B2 #108 = 1 là số ghi được, không phải số thật:** đường gate thiếu `/W1-ACTIVE` làm b2watch bị gate vĩnh viễn từ 08:37:45Z; 28 mẫu sampler load1 ≥3,0 không thành spike ghi; suppressed W298 thật mất trong bộ nhớ. Tổng suppressed 179 chỉ là cận dưới trên đĩa.
3. **Replay #304 FULL là FULL đầu tiên từ #296** (107 poll FULL, poll0 exit=0) — FULL tích lũy đề xuất 36 → 37, chuỗi đề xuất 0 → 1; đuôi mù watcher sau 10:17:29Z không bác được FULL đã chứng minh từ 08:39:20Z.
4. **Snapshot đóng băng lúc 11:37:53Z** — 0 mẫu boot mới 716b1899 (lan chưa relaunch); mọi số W298 tính trên snapshot kit, cửa đóng 11:35:51Z. Boot hiện tại 716b1899 btime 11:35:01Z — parent phán reboot/số thứ tự (khả năng #124, boot khả năng #305).

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-300 / T9-299
- **Pin #304 = KĐDK-đứt-quan-sát FINAL-trên-quan-sát đề xuất (101/101 mẫu, 0 CEIL, maxbal 93,43%, mẫu cuối 91,35% cách chết 4.634 s). Replay #304 = FULL đề xuất (gen64 109 poll + 89 bỏ ghi, 107 poll FULL, REPLAY_DONE 08:39:50Z, poll0 exit=0); FULL tích lũy đề xuất 36 → 37, chuỗi đề xuất 0 → 1 (parent quyết). E-247 GIỮ 25** (run quan sát dài nhất #304 = 0; caveat đuôi mù #304; VẪN MỞ). **RAM-min 298 ĐẦY ĐỦ-trên-quan-sát 269.532/372.060 (101/101) — KHÔNG KỶ LỤC**, mù ~44,4% cửa. **B2 #108 = 1 spike ghi được (gate-bug `round298-t4` thiếu `/W1-ACTIVE`, suppressed thật mất; tổng trên đĩa GIỮ 179 cận dưới).** **Live #116 KHÔNG ĐẠT, tổng 12.642.** **Birefnet 298 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay boot hiện tại 716b1899: T5-300 phán khi boot chết (cần T9-299 relaunch lan + vá gate b2watch + watcher gen kế của T56-299; tại snapshot 11:37:53Z chưa có mẫu/poll nào trên boot mới).
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-299 không stage gì ngoài 3 cờ của lane, KHÔNG PUSH.**

### §7b. Trạng thái nộp — trước FREEZE 13:35Z
- [x] Kit `round299-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay gen64, marker-298/cũ, lan-guard-298 (11:37:53Z, gate CLEAR mọi đường marker).
- [x] LIMITS → `docs/PHASE9_ROUND299_T5_LIMITS.md` (gate-check mọi đường marker trong cùng lệnh ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND299_T5_LIMITS.md.done`, gate-check trong cùng lệnh); paths `~/workspace/repo-1-push/paths-loop/phase9-round299-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check trong cùng lệnh).
