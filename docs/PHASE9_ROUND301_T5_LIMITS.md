# PHASE9_ROUND301_T5_LIMITS.md — T5-301 (pin #307 KHÔNG GHIM + Replay #307 FULL + RAM-min 300 356.048/331.712 + B2 #110 = 406 + E-247 GIỮ 25)

> **T5-301 — pin #307 (172c9691) = KHÔNG GHIM FINAL-trên-quan-sát đề xuất (97/97 mẫu 14:39:31–16:15:38Z main / 14:39:32–16:15:33Z live; loại mẫu timestamp sau btime kế 16:15:26Z còn 96/96, mẫu cuối trước chết 16:14:38/16:14:33Z bal 4.311.216 = 66,90% CEIL cách chết 48/53 s, 0 CEIL, maxbal 6.297.928 = 97,74% CEIL @15:24:33/15:24:32Z, C2/C3/C4 ĐẠT mọi khung death/last+40/death+40 cả hai sampler cả hai cách tính; caveat đầu mù 263/264 s) + Replay #307 = FULL đề xuất (gen67 spawn 14:42:02Z init đã 1.569/269, REPLAY_DONE ngay 14:42:02Z, postboot poll0 exit=0, 67/67 poll ghi FULL, 120 poll bị bỏ ghi trong W1/DECODE theo 3 W1-SKIP-SUMMARY; bỏ poll cuối timestamp 16:15:45Z sau btime kế vẫn 66/66 FULL) — FULL tích lũy đề xuất 39 → 40, chuỗi đề xuất 3 → 4 + RAM-min 300 ĐẦY ĐỦ-trên-quan-sát = 356.048 main / 331.712 live (97/97; mù ~46,6% cửa vì lan chết theo reboot 16:15:26Z và không relaunch trên boot e3604290 suốt phần còn lại của cửa) + B2 #110 = 406 spike ghi được, suppressed +0 tổng GIỮ 197 + live #118 KHÔNG ĐẠT (tổng 12.850) + birefnet 300 0 WOULD-FIRE, FIRE GIỮ 2 + E-247 GIỮ 25 (run CEIL dài nhất quan sát #307 = 0; đầu mù 263 s và đuôi 48/53 s đều không chứa nổi run ≥10).**
> Đợt mở 17:35:51Z 14/12/2026; FREEZE 19:35Z; hạn cứng 20:35Z. **Boot #307 172c9691 chết 16:15:26Z** (btime 14:35:08Z, sống 6.018 s, parent §14.2(b)-300 phán reboot #127 THẬT); **boot #308 e3604290** (btime 16:15:26Z) **0 mẫu sampler trong snapshot** — lan không relaunch trên boot này; **boot hiện tại 45de28aa** (btime 17:35:05Z, boot_id `45de28aa-6886-4573-a7c3-df7a22ea6c15` — kiểm trực tiếp 17:37:15Z + 17:37:25Z; 46 s trước đợt mở, parent phán số thứ tự/reboot). Lan 301 đã relaunch trên boot hiện tại (mẫu đầu 17:37:11Z, ngoài W300 — T9-301 sở hữu).
> Neo aggregate 300 §14.2(f)/(q): Replay #305 + #306 FULL, FULL tích lũy 39, chuỗi 3; pin #305 KHÔNG GHIM, pin #306 KĐDK-đứt-quan-sát-có-CEIL; E-247 GIỮ 25; RAM-min 299 189.572/230.472 (111/111); B2 #109 = 354; live #117 KHÔNG ĐẠT tổng 12.753; birefnet FIRE GIỮ 2; suppressed tổng 197. (q) giao T5-301: pin/Replay #307 + RAM-min 300 (+ E-247 theo brief lane).
> **Gate:** kit snapshot 17:37:25Z, analyzer 17:37:43Z, xcheck 17:37:57Z, LIMITS này, .done, paths đều qua gate-check mọi đường marker DECODE/W1 (repo-1 + hidden_files + /tmp + round270–301-t4: DECODE-ACTIVE/W1-ACTIVE/DECODE-MEASURING/W1-MEASURING) với `|| exit 1` thật trong cùng lệnh ghi. **Tự khai process redirect stdout:** T5-301 không spawn process nền/redirect stdout nào; analyzer/xcheck chạy foreground trong lệnh gate. KHÔNG PUSH. Không viết §14.2/MEMORY/log.

## §0. Bối cảnh + boot + hằng số

- **Boot #307** (btime 14:35:08Z, `172c9691-d270-419a-8492-5756ebadc2ef`): CHẾT 16:15:26Z, sống **6.018 s**. Lan relaunch 14:39:31Z (T9-300), mẫu cuối timestamp 16:15:38Z main / 16:15:33Z live — 12/7 s SAU btime boot kế (daemon-append quanh reboot, tiền lệ gen65 đợt 300); mẫu cuối trước giờ chết 16:14:38/16:14:33Z cách chết 48/53 s. Marker-watch-300 cuối 16:16:03Z CLEAR, marker cũ trong W300 cuối 16:15:58Z CLEAR (cùng họ timestamp sau btime kế); lan-guard-300 chỉ 1 dòng start 14:39:34Z, 0 RELAUNCH.
- **Boot #308 e3604290** (btime 16:15:26Z): **0 mẫu** main/live trong snapshot — lan + guard chết theo reboot #127, không ai relaunch trên boot này, nên đuôi W300 mù toàn bộ từ ~16:15:38Z tới cuối cửa 17:35:51Z. **Boot hiện tại 45de28aa**: btime 17:35:05Z, 46 s trước đợt mở; 1 mẫu 17:37:11Z trong snapshot (lan 301 của T9-301, ngoài W300).
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W300 = [14:35:51Z, 17:35:51Z) 14/12. Khung tail pin: death = btime kế − last; last+40 bảo thủ; death+40. C2 = gap/(maxrise/60×đuôi) cần ≥1×; C3 burst cần = gap/đuôi cần > 9.200; C4 bound = bal cuối + 9.200×đuôi cần < CEIL.

## §1. Replay #307 = FULL (đề xuất)

- **#307 gen67** (spawn 14:42:02Z pid 9630, log `round300-t56/replay-watch-300-gen67.log`): spawn ~6m54s sau btime, init dpkg **1.569**/gst_sys **269**/cache 180/lists 39 (dpkg đóng băng từ 14:38:15Z), **REPLAY_DONE ngay 14:42:02Z + postboot poll0 exit=0** (hoàn tất 14:42:03Z), **67/67 poll ghi FULL** 1.569/269, poll cuối ghi 16:15:45Z; 120 poll bị bỏ ghi trong cửa W1/DECODE (W1-SKIP-SUMMARY 6 + 15 + 99) — poll ghi đầu sau mỗi khoảng bỏ vẫn 1.569/269. Poll cuối timestamp 16:15:45Z nằm sau btime kế 16:15:26Z 19 s (daemon-append quanh reboot) — bỏ poll đó vẫn 66/66 FULL, FULL đã chứng minh từ poll đầu 14:42:02Z. **Kết luận đề xuất: Replay #307 = FULL** (tiền lệ #296 gen59 / #306 gen66 spawn init-FULL, REPLAY_DONE ngay poll đầu, tính FULL).
- **FULL tích lũy đề xuất: 39 → 40, chuỗi đề xuất: 3 → 4** (#304 → #305 → #306 → #307 FULL liên tiếp; parent quyết FINAL, T56-301 phán POSTBOOT #307 cùng boot).

## §2. Pin #307 KHÔNG GHIM

> Khung: C1 mẫu cuối; C2/C3/C4 như §0. KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

- **#307: 97 mẫu/sampler** (14:39:31–16:15:38Z main / 14:39:32–16:15:33Z live), **0 CEIL cả hai**, ge6M 4/4, maxbal 6.297.928 (97,74% CEIL) @15:24:33Z main / 15:24:32Z live, maxgap 61 s, maxrise 278.848 kB/min, minavail 356.048 main / 331.712 live. Đầu mù btime→mẫu đầu = 263/264 s.
- **Cách tính chính (loại mẫu timestamp sau btime kế): 96/96 mẫu**, mẫu cuối 16:14:38/16:14:33Z bal 4.311.216 (66,90%), gap 2.132.608 cách chết 48/53 s: khung death C2 ratio 9,560×/8,658×, C3 burst cần 44.429/40.238 kB/s, C4 bound 73,76%/74,47% CEIL; last+40 C2 11,472×, C3 53.315, C4 72,62%; death+40 C2 5,214×/4,934×, C3 24.234/22.931, C4 79,47%/80,18% — **ĐẠT cả ba mọi khung cả hai sampler**.
- **Độ nhạy (giữ mẫu sau btime kế): 97/97 mẫu**, mẫu cuối bal 4.544.852 (70,53%), gap 1.898.972: last+40 C2 10,215×, C3 47.474, C4 76,24%; death+40 C2 14,593×/12,382×, C3 67.820/57.545, C4 74,53%/75,24% — ĐẠT cả ba (khung death thuần không áp dụng vì timestamp mẫu sau giờ chết danh nghĩa). Balloon đang leo ở cuối đời (3.343.624 → 4.544.852 trong 5 mẫu cuối) nhưng còn cách CEIL 1,90–2,13 triệu kB, xa hơn hẳn khả năng leo trong đuôi ≤93 s theo cả ba thước.
- **Kết luận đề xuất: pin #307 = KHÔNG GHIM FINAL-trên-quan-sát** (dạng #305: mẫu cuối sát giờ chết, gap lớn; caveat đầu mù 263/264 s ghi rõ — pin phán trạng thái lúc chết, đầu mù không đổi khung tail; maxbal 97,74% @15:24 không phải CEIL và balloon đã hạ sâu trước khi chết).
- Pin boot #308 e3604290: 0 mẫu (lan không relaunch) — không phán được từ sampler, ghi rõ là NO DATA phía T5; pin boot hiện tại 45de28aa thuộc T5-302 khi boot chết (cần lan T9-301 giữ ghi).

## §3. E-247 — GIỮ 25 (VẪN MỞ)

- Chuẩn ghìm: run CEIL ≥10 mẫu, gộp chặt theo #200. **#307: run dài nhất quan sát = 0** (0 CEIL/97 mẫu cả hai sampler; đầu mù 263/264 s ~4 mẫu kỳ vọng không chứa nổi run ≥10, maxgap nội bộ 61 s, đuôi trước chết 48/53 s không chứa nổi). Khác #306: không còn caveat đuôi mù chứa nổi run ≥10 trên boot này.
- **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; caveat đuôi mù #306 đã khép ở mức quan sát #307 không cộng thêm run nào.

## §4. RAM-min 300 ĐẦY ĐỦ-trên-quan-sát + B2 #110 = 406

### §4a. RAM-min 300 = 356.048 main / 331.712 live (97/97)
- **Main min 356.048 kB @15:35:33Z** (boot #307, bal 4.718.468, load1 2,90). **Live min 331.712 kB @15:26:32Z** (boot #307, bal 4.779.148, load1 4,57). Min thật trong đuôi mù sau 16:15:38Z (toàn bộ đời boot #308) không biết được.
- Main n=97 (toàn bộ #307): maxavail 2.617.884 @14:45:32Z (41,61% GUARD); mean 1.380.056,7; ≥1MiB 64; <512k 3; <300k 0; CEIL 0; load1max 13,48; load1≥3: 34 mẫu. Live n=97: maxavail 2.617.884 @14:45:32Z (41,61% GUARD); mean 1.369.975,2; ≥1MiB 65; <512k 5; <300k 0; CEIL 0; load1max 13,76; load1≥3: 33 mẫu.
- **Khoảng mù trong W300:** đầu mù 220 s main / 221 s live (14:35:51→14:39:31/14:39:32Z); không gap nội bộ >120 s (maxgap 61 s); **đuôi mù 4.813 s main / 4.818 s live** (16:15:38/16:15:33→17:35:51Z — reboot #127 giết lan, không relaunch trên #308, lan-guard-300 0 RELAUNCH). Tổng mù 5.033 s main (**~46,60%**) / 5.039 s live (**~46,66%**) — toàn bộ dồn ở đuôi vì reboot giữa cửa + không relaunch.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 300 = 331.712 kB; main 356.048 kB cũng trên kỷ lục live).

### §4b. B2 #110 ĐẦY ĐỦ-trên-quan-sát = 406 spike ghi được
- **n=406 trong W300** (toàn bộ boot #307; đầu 14:39:31Z load1 3,11, cuối 16:12:15Z load1 3,09, loadmax 15,06; theo giờ 14h: 35, 15h: 281, 16h: 90) — gate b2watch-300 đã vá (kiểm spike load1 ≥ 3 ngay sau launch, T9-300): 0 dòng GATE-SUPPRESSED mới trong W300, **tổng suppressed GIỮ 197** (dòng cuối vẫn 12:21:01Z count=18 của W299). Spike cuối 16:12:15Z, sau đó b2watch chết theo reboot 16:15:26Z và đuôi mù tới cuối cửa không quan sát được — số 406 là số ghi được trên quan sát.

## §5. Live #118 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 12.850 + birefnet 300 0 WOULD-FIRE

- 97 mẫu live trong W300, max avail **2.617.884 kB @14:45:32Z = 41,61% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252). Tổng live = **12.753 + 97 = 12.850**. Birefnet 300: 0 WOULD-FIRE (n=97, consec≥1: 0, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat mù ~46,66% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-301 — CLEAR ở mọi lần ghi của T5
- Gate-check mọi đường marker (repo-1 + hidden_files + /tmp + round270–301-t4 — DECODE-ACTIVE/W1-ACTIVE/DECODE-MEASURING/W1-MEASURING) với `|| exit 1` thật trong cùng lệnh ghi: kit snapshot 17:37:25Z CLEAR; analyzer 17:37:43Z CLEAR; xcheck 17:37:57Z CLEAR; LIMITS này CLEAR (giờ trong log lệnh ghi); .done + paths gate-check lại trước khi ghi. T5 không spawn process nền/redirect stdout nào (tự khai § đầu). Nếu DECODE-301 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập
1. Analyzer foreground (`round301-t5/t5-301-analyze.py` + `.out`): parse snapshot thô, pin C1–C4 + runs #307 cả hai sampler (cả hai cách tính mẫu sau btime kế), RAM/B2/live/birefnet/E-247/replay gen67. C2 tính đúng định nghĩa gap/(maxrise/60×đuôi). 2. Xcheck `t5-301-xcheck.txt` (grep/awk tay): main/live #307 n=97/97, CEIL 0/0, e3604290 n=0/0; W300 main/live n=97/97, minmain 356.048 @15:35:33Z, minlive 331.712 @15:26:32Z, maxavail 2.617.884, maxbal 6.297.928; gen67 67 poll/67 FULL + REPLAY_DONE/poll0 exit=0 + skip 6+15+99; B2 W300 = 406 spike; suppressed tổng 197 — khớp analyzer từng số.
- Kiểm tay: 12.753 + 97 = 12.850 ✓; (220 + 4.813)/10.800 = 46,60% ✓; #307 sống 16:15:26 − 14:35:08 = 6.018 s ✓; 35 + 281 + 90 = 406 ✓; 6 + 15 + 99 = 120 ✓; suppressed +0 → 197 ✓.

### §6c. Đính chính / ghi nhận
1. **Đuôi W300 mù vì reboot + không relaunch, không phải lan dừng giữa đời boot sống:** lan ghi liên tục maxgap 61 s tới sát reboot #127 (mẫu cuối timestamp 16:15:38/16:15:33Z), nhưng boot #308 e3604290 không có mẫu nào — không cơ chế tự relaunch sau reboot trong phạm vi lane, lan-guard-300 chết theo reboot (0 RELAUNCH). Hệ quả: W300 mù ~46,6%, pin/RAM/B2/live chỉ trên quan sát #307. Sở hữu relaunch thuộc T9-301 (đã relaunch trên boot 45de28aa, mẫu đầu 17:37:11Z).
2. **Timestamp sau btime kế:** mẫu sampler cuối (+12/+7 s), poll gen67 cuối (+19 s), marker-watch cuối (+37/+32 s) đều mang timestamp sau 16:15:26Z — họ daemon-append quanh reboot như gen65 đợt 300; mọi verdict đã kiểm cả hai cách tính (loại/giữ) và không đổi.
3. **Replay FULL bốn boot liên tiếp #304/#305/#306/#307** — FULL tích lũy đề xuất 39 → 40, chuỗi đề xuất 3 → 4; gen67 init-FULL tính FULL theo tiền lệ #296/#306.
4. **Snapshot đóng băng lúc 17:37:25Z** — gồm 1 mẫu boot mới 45de28aa @17:37:11Z (ngoài W300, không vào số nào); cửa W300 đóng 17:35:51Z. Boot hiện tại 45de28aa btime 17:35:05Z — parent phán reboot/số thứ tự.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-302 / T9-301
- **Pin #307 = KHÔNG GHIM FINAL-trên-quan-sát đề xuất (97/97 mẫu, 0 CEIL, maxbal 97,74%, mẫu cuối trước chết 66,90% cách chết 48/53 s, C2/C3/C4 đạt mọi khung cả hai cách tính). Replay #307 = FULL đề xuất (gen67 67/67 poll FULL, REPLAY_DONE 14:42:02Z, poll0 exit=0, skip 120); FULL tích lũy đề xuất 39 → 40, chuỗi đề xuất 3 → 4 (parent quyết). E-247 GIỮ 25** (run quan sát dài nhất #307 = 0, không caveat chứa run ≥10; VẪN MỞ). **RAM-min 300 ĐẦY ĐỦ-trên-quan-sát 356.048/331.712 (97/97) — KHÔNG KỶ LỤC**, mù ~46,6% cửa. **B2 #110 = 406 spike ghi được, suppressed +0 tổng 197.** **Live #118 KHÔNG ĐẠT, tổng 12.850.** **Birefnet 300 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin boot #308 e3604290: NO DATA phía T5 (0 mẫu); pin/Replay boot hiện tại 45de28aa thuộc T5-302 khi boot chết (cần lan T9-301 + watcher gen kế của T56-301 giữ ghi).
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-301 không stage gì ngoài 3 cờ của lane, KHÔNG PUSH.**

### §7b. Trạng thái nộp — trước FREEZE 19:35Z
- [x] Kit `round301-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay gen67, marker300/cũ, lan-guard300 (17:37:25Z, gate CLEAR mọi đường marker).
- [x] LIMITS → `docs/PHASE9_ROUND301_T5_LIMITS.md` + bản sao `hidden_files/round301-t5/T5_LIMITS.md` (gate-check mọi đường marker trong cùng lệnh ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND301_T5_LIMITS.md.done` + bản sao hidden `T5_LIMITS.md.done`, gate-check trong cùng lệnh); paths `~/workspace/repo-1-push/paths-loop/phase9-round301-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check trong cùng lệnh).
