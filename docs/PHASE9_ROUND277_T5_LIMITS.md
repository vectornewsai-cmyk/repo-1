# PHASE9_ROUND277_T5_LIMITS.md — T5-277 (pin #263 KHÔNG GHIM FINAL + pin #264 KĐDK 0 mẫu + Replay #263 FAIL FINAL, #264 không quan sát + RAM-min 276 ĐẦY ĐỦ-trên-quan-sát 488.320/360.780)

> **T5-277 — pin #263 = KHÔNG GHIM FINAL (93/93 mẫu, 0 CEIL, mẫu cuối 87,79% cả hai sampler; C2/C3/C4 ĐẠT mọi khung kể cả khung bảo thủ tự đặt last+40: C2 3,766×, C3 2,137×, C4 cách CEIL 418.660 kB) + pin #264 = KĐDK FINAL (0 mẫu sampler trong toàn bộ đời 5.075 s — lan 276 chết theo reboot #83 và không relaunch trên #264) + Replay #263 = FAIL FINAL (gen 32 quan sát trực tiếp cài 2→1.729 dòng, gst_sys 119 ≠ 269, lists 30 ≠ 37, REPLAY_DONE 12:22:26Z postboot exit=1, 97 poll ổn định `1729/8013112c` tới 13:10:44Z) + Replay #264 = KHÔNG QUAN SÁT (không watcher nào chạy trên #264; gen 33 thuộc T56-277 trên boot hiện tại) — đếm FULL tích lũy GIỮ 22, chuỗi liên tiếp đã gãy ở #263 + RAM-min 276 ĐẦY ĐỦ-trên-quan-sát = 488.320 main / 360.780 live (93/93, BẰNG snapshot LIVE 13:04Z của T9-276; đuôi mù 5.105/5.109 s ≈ 47,3% cửa W276 vì lan chết 13:10Z) + B2 #86 ĐẦY ĐỦ = 339 (bằng LIVE 339, spike cuối 13:02:44Z) + live #94 ĐẦY ĐỦ KHÔNG ĐẠT (tổng 10.395) + birefnet 276 0 WOULD-FIRE + E-247 GIỮ 24 (#263: 0 CEIL; #264: mù toàn bộ — caveat cận dưới mạnh).**
> Đợt mở 14:35:51Z 11/12/2026; FREEZE ~16:35:51Z; hạn cứng 17:35:51Z. **Boot hiện tại #265** (btime 1796999699 = 14:34:59Z, boot_id `04d6cb04-1ded-4095-b59a-3db2c07b84c9` — kiểm trực tiếp /proc/stat + boot_id + uptime -s lúc mở đợt; khớp brief; T9-277 cũng gọi driver-265). Reboot #84 (#264→#265) xảy ra 52 s trước khi đợt mở.
> Neo parent §14.2-276 (agg 47.614 B / `fea28d53`, KHÔNG SẠCH, (q) parent-276 = 85): (f) Replay #260/#262 FULL FINAL, #261 FAIL FINAL, đếm FULL 20→22 chuỗi liên tiếp gãy ở #261; pin #260/#261 KHÔNG GHIM FINAL, #262 KĐDK FINAL; E-247 GIỮ 24 VẪN MỞ; RAM-min 275 ĐẦY ĐỦ 179.008/233.568; B2 #85 ĐẦY ĐỦ 348; live #93 KHÔNG ĐẠT tổng 10.302; birefnet 275 0 WOULD-FIRE, FIRE GIỮ 2. (q) giao T5-277: pin/Replay boot mới (#263/#264) + RAM-min 276 đầy đủ.
> **Gate:** MỌI ghi file của T5-277 (kit snapshot 14:37:26Z, analyzer, xcheck, LIMITS này, .done, paths) đều qua gate-check DECODE/W1 (8 đường marker: repo-1 + hidden_files root + round277-t4 + round276-t4, cả DECODE-MEASURING lẫn W1-ACTIVE) với `exit 1` THẬT SỰ trong cùng lệnh ghi/kiểm ngay trước ghi. Marker vắng ở mọi lần kiểm tới lúc nộp (xem §6a).

## §0. Bối cảnh + boot + hằng số

- **Boot #263** (btime 1796988626 = 11:30:26Z, `1dedbcc6-6fa4-4524-b496-597a6d432450`): CHẾT 13:10:24Z (reboot #83, parent §14.2-276 (b) phán THẬT), sống 5.998 s. **Boot #264** (btime 13:10:24Z, `9ce9044c-dedf-496c-8736-857765cdcf67`): CHẾT 14:34:59Z (reboot #84), sống 5.075 s. **Boot #265** (hiện tại): btime 1796999699 = 14:34:59Z, `04d6cb04…`.
- **Lan 276 chết theo reboot #83 và KHÔNG relaunch trên #264:** sampler main/live mẫu cuối 13:10:46Z/13:10:42Z (boot #263), b2watch spike cuối 13:02:44Z, replay gen 32 poll cuối 13:10:44Z; **0 mẫu boot=9ce9044c và 0 mẫu boot=04d6cb04 trong cả hai sampler tại snapshot 14:37:26Z** (analyzer + grep độc lập). Hệ quả: pin/Replay #264 không quan sát được, RAM/B2/live 276 mù ~47% đuôi cửa — đúng rủi ro T5-276 §6c(2) đã cảnh báo ("nếu lan dừng khi đóng đợt, pin boot sau sẽ lại KĐDK"), lần này do reboot giết lan và không ai relaunch trong 84 phút còn lại của #264.
- **Bất thường timestamp 18–22 s:** mẫu sampler cuối (13:10:46Z main/13:10:42Z live) và poll replay cuối (13:10:44Z) mang boot_id #263 nhưng timestamp SAU btime #264 ghi sổ 13:10:24Z. T5 không sửa số của parent; pin #263 phán bằng khung bảo thủ tự đặt (last+33/+40) không phụ thuộc giờ chết ghi sổ, nên verdict không đứng trên bất thường này. Ghi cho parent/T9 đối chiếu btime #264 nếu cần.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W276 = [11:35:51Z, 14:35:51Z). Khung tail pin: T5-naive = death ghi sổ − last (+33/+40); T9-naive = END − last, END = btime kế + 40 s.

## §1. Replay — #263 FAIL FINAL + #264 không quan sát

### §1a. Replay #263 = FAIL — PHÁN FINAL (boot chết 13:10:24Z theo #83)
- **Gen 32** (pid 8496, spawn 11:39:12Z trên #263, log `round276-t56/replay-watch-276.log` 117 dòng): init 2 dòng / md5 `e0358f2f` / mtime 11:35:41Z, cache 210, lists 3, gst_sys 0 — **quan sát trực tiếp quá trình cài**: dpkg 2→117→217→292→370→422→(W1-SKIP-SUMMARY 127 poll bị nuốt trong cửa DECODE/W1-276, daemon tự bỏ ghi)→**1.729**, lists 3→30, gst_sys 0→31→119; **REPLAY_DONE 12:22:26Z tại 1.729 dòng/gst_sys=119/cache 203/lists 30, postboot poll0 exit=1, không ghi cờ**; **97 poll ổn định tại `1729/8013112c`** (apt=[] dpkg=[]) tới poll cuối 13:10:44Z, gen 32 chết theo #83, không dòng END.
- Đối chiếu chuẩn FULL (1.569 dòng/gst_sys 269/lists 37 — #258–#260, #262): #263 thừa 160 dòng dpkg, thiếu 150 gst_sys, lists 30 ≠ 37. Corroboration: POSTBOOT #263 = FAIL QUAN SÁT lúc T56-276 nộp (§14.2-276 (g)); #263 nay đã chết — T56-277 phán FINAL. **Kết luận: Replay #263 = FAIL FINAL** — replay chạy xong nhưng trạng thái package sai chuẩn, quan sát trực tiếp, không phải thiếu bằng chứng (cùng lớp #261 FAIL, khác con số: #261 1.608/gst 0/lists 19).
- **Chuỗi FULL:** đếm tích lũy **GIỮ 22** (#263 FAIL không vào đếm); chuỗi liên tiếp theo boot: #262 = 1 (sau gãy #261), **#263 FAIL gãy tiếp → 0**.

### §1b. Replay #264 = KHÔNG QUAN SÁT (boot chết 14:34:59Z theo #84)
- Không watcher nào chạy trên #264: gen 32 chết theo #83, gen 33 được giao T56-277 cho boot hiện tại (#265); không file replay-watch/POSTBOOT nào mang 9ce9044c trên đĩa tại snapshot (find maxdepth 2 = 0). Trạng thái dpkg hiện tại trên #265 (status mtime 14:35:47Z = boot+48 s, 784 package lúc 14:37Z) là replay đang chạy của #265, không phải bằng chứng trạng thái cuối #264 (dpkg reset mỗi boot — init 2 dòng ở #263).
- **Kết luận: Replay #264 = KĐDK/không quan sát** — không chứng minh FULL, không chứng minh FAIL; không vào đếm FULL (giữ 22), không khởi lại chuỗi liên tiếp. Replay #265: T56-277 gen 33 theo dõi, T5-278 phán khi #265 chết.

## §2. Pin #263 KHÔNG GHIM FINAL + pin #264 KĐDK FINAL

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (cần ≥1×); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

### §2a. Pin #263 = KHÔNG GHIM — PHÁN FINAL (chết 13:10:24Z theo #83)
- 93 mẫu/sampler (11:38:40Z–13:10:46Z main / 11:38:41Z–13:10:42Z live), **0 CEIL, runs []**, maxbal 5.677.872 main (88,11%)/5.664.092 live (87,90%), ≥6M: 0, maxgap 61 s. Mẫu cuối **87,79% cả hai** (bal 5.657.164, gap 786.660 = 12,21%) @13:10:46Z/13:10:42Z; cặp cuối **+99.796 kB/min đang leo** nhưng từ nền 88%. Maxrise 313.352 kB/min, repin@maxrise 150,6 s.
- **C2 ĐẠT mọi khung:** khung bảo thủ nhất tự đặt last+40 (đuôi 40 s, dài hơn mọi khung ghi sổ vì mẫu cuối đã sau giờ chết ghi sổ — xem §0) **3,766×**; T9-off40 (đuôi 18/22 s) 8,368×/6,847×. **C3 ĐẠT mọi khung:** last+40 burst cần 19.666,5 kB/s (**2,137×** — biên mỏng nhất của #263); T9-off40 43.703,3/35.757,3 kB/s (4,751×/3,887×). **C4 ĐẠT mọi khung:** last+40 bound 6.025.164 (93,50%, cách CEIL 418.660 kB).
- **Kết luận: KHÔNG GHIM FINAL** — không khung nào FAIL kể cả khung bảo thủ tự đặt vượt ghi sổ; balloon chưa từng chạm CEIL trong 93 mẫu và cách CEIL 12,21% lúc mất dấu.

### §2b. Pin #264 = KĐDK — PHÁN FINAL (chết 14:34:59Z theo #84)
- **0 mẫu sampler trong toàn bộ đời #264 (5.075 s)** cả main lẫn live — lan chết theo #83, không relaunch (§0). Không C1–C4 nào tính được; không chứng minh KHÔNG GHIM, không chứng minh GHIM. **KĐDK FINAL** (cùng lớp #252 đuôi mù, nhưng mù toàn bộ đời boot — lần đầu trong chuỗi gần đây). Pin #265: 0 mẫu tại snapshot 14:37:26Z; T9-277 đã có driver-265 — T5-278 phán khi #265 chết, phụ thuộc lan 277 ghi tới cuối đời boot.

## §3. E-247 — GIỮ 24 (#263: 0 CEIL; #264: mù toàn bộ, caveat cận dưới)

- #263: 93 mẫu/sampler, 0 CEIL, maxbal 88,11% — không ghìm mới. #264: không quan sát được mẫu nào — một ghìm ≥10 mẫu trên #264 (nếu có) sẽ không được đếm. **E-247 GIỮ 24, VẪN MỞ**; 24 là số trên phạm vi quan sát được, caveat mạnh hơn đợt 276 (đuôi mù #262) vì #264 mù 100%.

## §4. RAM-min 276 ĐẦY ĐỦ-trên-quan-sát + B2 #86 ĐẦY ĐỦ (đối chiếu T9-276 LIVE: KHỚP)

### §4a. RAM-min 276 = 488.320 main / 360.780 live (93/93, chỉ boot #263)
- **Main min 488.320 kB @12:20:43Z** (#263, bal 4.632.376 = 71,89% CEIL, load1 4,29) — **BẰNG snapshot LIVE 13:04Z của T9-276** (n 86→93, 7 mẫu sau snapshot không phá min). **Live min 360.780 kB @12:09:41Z** (#263, bal 4.527.780 = 70,27% CEIL, load1 4,55) — cũng **BẰNG LIVE 13:04Z**.
- Main n=93: maxavail 2.945.464 @11:53:42Z (46,82% GUARD); mean 1.369.980,4; ≥1MiB 65; <512k 2; <300k 0; CEIL 0; load1max 10,18; maxgap 61 s. Live n=93: maxavail 2.935.444 @11:53:41Z (46,66% GUARD); mean 1.371.798,8; ≥1MiB 67; <512k 4; <300k 0; CEIL 0; load1max 10,14.
- **Khoảng mù trong W276:** đầu mù 169/170 s (11:35:51Z→11:38:40Z/41Z, relaunch lan); **đuôi mù 5.105 s main/5.109 s live** (13:10:46Z/42Z → 14:35:51Z — reboot #83 giết lan, #264 không relaunch, reboot #84). Tổng mù ~5.274 s/10.800 s (**~48,8%**) — số "đầy đủ" là đầy đủ trên mẫu quan sát được; min thật trong đuôi mù (gồm toàn bộ #264) không biết được. Đây là cửa mù nhất trong chuỗi gần đây (275: ~25,9%).
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 276 = 360.780 kB, cách kỷ lục 203.820 kB; chuỗi min live đầy đủ <300k dừng ở 275 — 276 cao hơn 275 đúng 127.212 kB, nhưng so sánh yếu vì 276 mù 48,8% cửa).
- **Đối chiếu T9:** T9-276 LIVE 13:04Z (main 488.320/live 360.780, n=86) khớp tuyệt đối phần chồng lấp; **T9-277 FULL276 (`round277-t9/t9-277-full276.out`, đọc trực tiếp 14:39Z trước khi chốt .done): n=93/93, min 488.320@12:20:43Z / 360.780@12:09:41Z, maxavail, mean, CEIL 0/0, B2 339 (125/197/17), live tổng 10.395, birefnet 0 — KHỚP TUYỆT ĐỐI từng số FULL-vs-FULL.**

### §4b. B2 #86 ĐẦY ĐỦ = 339 spike (bằng LIVE 339; spike cuối 13:02:44Z)
- **n=339** trong W276 (đầu 11:38:40Z load1 3,24 burst relaunch; cuối 13:02:44Z; theo giờ 11: 125, 12: 197, 13: 17; sum=339) — **bằng LIVE 339 của T9-276 snapshot 13:04Z**, 0 spike sau snapshot tới khi b2watch chết 13:10Z. GATE-SUPPRESSED: 0 dòng mới trong 276 (W1-276 không mở cửa — §14.2-276 (o)), **tổng suppressed GIỮ 143**.
- **Đuôi mù B2:** b2watch chết ~13:10Z, cửa đóng 14:35:51Z — khoảng [~13:10Z, 14:35:51Z) không watcher; 339 là đếm đầy đủ trên phạm vi quan sát được.

## §5. Live #94 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 10.395 + birefnet 276 0 WOULD-FIRE

- 93 mẫu live trong W276, max avail **2.935.444 kB @11:53:41Z = 46,66% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#94). Tổng live = **10.302 + 93 = 10.395**. Birefnet 276: 0 WOULD-FIRE (n=93, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat đuôi mù 48,8% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-277 — CLEAR ở mọi lần ghi của T5
- Gate-check (8 marker) trước TỪNG lần ghi, `exit 1` trong cùng lệnh: kit snapshot 14:37:26Z CLEAR; analyzer write/run 14:37–14:38Z CLEAR; xcheck 14:37:59Z CLEAR; LIMITS này: gate-check 14:38:17Z CLEAR ngay trước ghi. Không lần ghi nào của T5-277 nằm trong cửa DECODE/W1 theo marker. Nếu DECODE-277 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập + đối chiếu T9-276
1. Analyzer `round277-t5/t5-277-analyze.py` (exit 0, output `t5-277-analyze.out`): parse snapshot thô, pin C1–C4 #263 cả hai sampler mọi khung, đếm mẫu #264/#265 = 0/0, RAM/B2/live/birefnet/E-247/replay. 2. Xcheck `t5-277-xcheck.txt` (awk/grep): B2 339 (125+197+17), GATE-SUPPRESSED 8 dòng/0 mới, main263 n=93 min 488.320@12:20:43Z maxbal 5.677.872, live263 n=93 min 360.780@12:09:41Z, replay dpkg 1729 ×98 dòng (97 poll + REPLAY_DONE) — khớp analyzer từng số. 3. Đối chiếu T9-276 LIVE 13:04Z: min/B2 khớp tuyệt đối (§4).
- Kiểm tay: 786.660/40 = 19.666,5 (2,137×) ✓; 786.660/(313.352/60) = 150,6 s ✓; 10.302 + 93 = 10.395 ✓; 125+197+17 = 339 ✓; 5.105/10.800 = 47,3% ✓; 360.780 − 233.568 = 127.212 ✓.

### §6c. Đính chính / ghi nhận
1. **Lan không relaunch sau reboot #83** — nguyên nhân không xác minh được từ đĩa (không log relaunch nào trên #264); hệ quả: pin/Replay #264 KĐDK/không quan sát, E-247/RAM/B2/live 276 đều caveat mù 48,8%. Đề xuất parent/T9: relaunch lan ngay sau reboot giữa đợt là việc của lane sở hữu lan, hoặc ghi rõ không-relaunch vào log để đợt sau không phải suy từ vắng mặt.
2. **Bất thường timestamp mẫu cuối #263** (+18–22 s so với btime #264 ghi sổ, §0) — ghi nhận, verdict pin không phụ thuộc.
3. **Đối chiếu FULL T9-277** thực hiện 14:39Z ngay trước chốt .done (file xuất hiện sau bản viết đầu) — khớp tuyệt đối (§4a); .done touch lại sau sửa này.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-278 / T9-277
- **Pin #263 = KHÔNG GHIM FINAL; pin #264 = KĐDK FINAL (0 mẫu). Replay #263 = FAIL FINAL (gen 32); Replay #264 = KHÔNG QUAN SÁT; đếm FULL tích lũy GIỮ 22, chuỗi liên tiếp 0. E-247 GIỮ 24** (caveat #264 mù toàn bộ). **RAM-min 276 ĐẦY ĐỦ-trên-quan-sát 488.320/360.780 (93/93) — KHÔNG KỶ LỤC**, khớp T9-276 LIVE + T9-277 FULL tuyệt đối, mù 48,8% cửa. **B2 #86 ĐẦY ĐỦ 339** (suppressed tổng GIỮ 143). **Live #94 KHÔNG ĐẠT, tổng 10.395. Birefnet 276 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay #265: T5-278 phán khi #265 chết (cần lan 277 ghi tới cuối đời boot). POSTBOOT #263 FAIL FINAL: T56-277 (boot đã chết). Boot hiện tại #265 (04d6cb04, 14:34:59Z), reboot #84 ngay trước đợt mở — parent phán THẬT/KHÔNG.
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-277 không stage gì ngoài 3 cờ của lane.**

### §7b. Trạng thái nộp — trước FREEZE ~16:35:51Z
- [x] Kit `round277-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay276 (14:37:26Z, gate CLEAR).
- [x] LIMITS → `docs/PHASE9_ROUND277_T5_LIMITS.md` (gate-check ngay trước ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND277_T5_LIMITS.md.done`, gate-check lại trước khi tạo); paths `~/workspace/repo-1-push/paths-loop/phase9-round277-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check lại trước khi ghi).

## Phụ lục — dấu vết dữ liệu gốc
- Sampler: `round265-t9/ram-sampler.log` + `round265-t9/autotrigger-live/round265-t9/ram-sampler.log` (snapshot kit 1.836/1.837 dòng: #263 93/93, #264 0/0, #265 0/0) + `round265-t9/b2-spikes.log` (snapshot 73.074 dòng) + T9-276 LIMITS LIVE 13:04Z (khớp).
- Replay: `round276-t56/replay-watch-276.log` (117 dòng; gen 32 #263, 97 poll ổn định 1729/8013112c) + POSTBOOT #263 FAIL quan sát (§14.2-276 (g), T56-277 phán FINAL).
- Boot: /proc/stat btime 1796999699 (#265, 14:34:59Z), boot_id `04d6cb04-1ded-4095-b59a-3db2c07b84c9`; #264 btime 13:10:24Z `9ce9044c…`, #263 btime 1796988626 `1dedbcc6…`.
