# PHASE9_ROUND280_T5_LIMITS.md — T5-280 (pin #269 KHÔNG GHIM FINAL + pin #270 KĐDK FINAL + Replay #269 FULL FINAL + #270 FAIL FINAL-trên-quan-sát + RAM-min 279 ĐẦY ĐỦ-trên-quan-sát 325.732/316.432 + E-247 GIỮ 25)

> **T5-280 — pin #269 = KHÔNG GHIM FINAL (57/57 mẫu, 0 CEIL, maxbal 85,86% CEIL, mẫu cuối 60,75% cách chết 14/17 s; C2 41,2×/33,9×, C3 ratio 0,051×/0,062×, C4 bound 62,75%/63,18% — ĐẠT mọi khung) + pin #270 = KĐDK FINAL (55/55 mẫu, CEIL 10 main/11 live, runs 4+6 / 5+6, dip 10/9 mẫu min 87,80%; mẫu cuối 91,74% nhưng lan dừng 22:30:24Z, cách giờ chết 23:35:05Z tới 3.881 s mù — không chứng minh được GHIM lúc chết, khung death C2 0,035×/C4 645,84% cũng không chứng minh được KHÔNG GHIM) + Replay #269 = FULL FINAL (REPLAY_DONE 21:20:04Z dpkg 1.569/gst 269/lists 71, poll0 exit 0, 31 poll 1.569) + Replay #270 = FAIL FINAL-trên-quan-sát (97 poll đều dpkg_lines=2, STALL-OBSERVED 21:50:23Z, watcher dừng 22:30:31Z, đuôi mù 3.874 s không watcher nên không cơ chế repair; POSTBOOT #270 của T56-280 là đối chiếu chéo có thể bác) — FULL tích lũy 24 → 25, chuỗi liên tiếp 0 → 1 (#269) → 0 (#270 FAIL) + RAM-min 279 ĐẦY ĐỦ-trên-quan-sát = 325.732 main / 316.432 live (112/112, BẰNG snapshot LIVE 22:17Z của T9-279; đuôi mù 3.927/3.930 s ≈ 36,4% cửa W279 vì lan dừng 22:30Z giữa đời boot #270) + B2 #89 ĐẦY ĐỦ = 507 (LIVE 500 + 7, spike cuối 22:30:25Z) + live #97 ĐẦY ĐỦ KHÔNG ĐẠT (tổng 10.748) + birefnet 279 0 WOULD-FIRE + E-247 GIỮ 25 (run CEIL dài nhất 6 < 10 trên cả hai boot; caveat đuôi mù #270 — 25 là cận dưới trên quan sát).**
> Đợt mở 23:35:51Z 11/12/2026; FREEZE ~01:35:51Z 12/12; hạn cứng 02:35:51Z. **Boot hiện tại 5621a351** (btime 23:35:05Z, boot_id `5621a351-a246-4e1f-8f0a-1a7bbb9f6239` — kiểm trực tiếp boot_id + uptime -s lúc mở; khớp brief; số thứ tự #271 theo dãy parent phán). Reboot #90 (#270→5621a351) xảy ra 46 s trước khi đợt mở — parent phán THẬT/KHÔNG.
> Neo parent §14.2-279 (KHÔNG SẠCH, (q) parent-279 = 91): (f) Replay #267 FAIL FINAL + #268 KHÔNG QUAN SÁT, FULL tích lũy GIỮ 24 chuỗi 2 → 0; pin #267 GHIM FINAL, pin #268 KHÔNG QUAN SÁT FINAL; E-247 24 → 25; RAM-min 278 349.080/347.080 (120/120); B2 #88 293; live #96 KHÔNG ĐẠT tổng 10.636; birefnet FIRE GIỮ 2. (q) giao T5-280: pin/Replay #269/#270 + RAM-min 279 đầy đủ.
> **Gate:** MỌI ghi file của T5-280 (kit snapshot 23:37:48Z, analyzer, xcheck, LIMITS này, .done, paths) đều qua gate-check DECODE/W1 (marker DECODE-MEASURING + W1-ACTIVE tại repo-1 + hidden_files root + round280-t4 + round279-t4 + round278-t4 + round277-t4) với `exit 1` THẬT SỰ trong cùng lệnh ghi/kiểm ngay trước ghi. Marker vắng ở mọi lần kiểm tới lúc nộp (xem §6a).

## §0. Bối cảnh + boot + hằng số

- **Boot #269** (btime 20:31:53Z, `1fec3d06-4dcc-441b-87ed-747bb9e39aec`): CHẾT 21:34:57Z (reboot #89, parent §14.2-279 (b) phán THẬT), sống 3.784 s. **Boot #270** (btime 21:34:57Z, `991811fd-7902-4bea-9a2d-07643f51ebdc`): CHẾT 23:35:05Z (reboot #90, btime boot hiện tại), sống 7.208 s. **Boot hiện tại 5621a351**: btime 23:35:05Z; 0 mẫu boot=5621a351 trong cả hai sampler tại snapshot 23:37:48Z (lan 280 relaunch thuộc T9-280; log dùng chung đã append mẫu boot mới sau snapshot — snapshot là bản đóng băng để phán).
- **Lan 279 dừng 22:30Z giữa đời boot #270, không phải do reboot:** sampler main mẫu cuối 22:30:24Z / live 22:30:21Z, b2watch spike cuối 22:30:25Z, replay gen 37 poll cuối 22:30:31Z, marker-watch cuối 22:30:43Z — toàn bộ daemon dừng trong 22 s, trong khi #270 sống tiếp tới 23:35:05Z. Nguyên nhân chưa xác minh được từ log T5 kiểm (T9-279 nộp 22:17Z ghi 5 daemon đang chạy; FREEZE 279 ~22:35:51Z). Hệ quả: pin #270 đuôi mù 3.881 s, Replay #270 đuôi mù 3.874 s, RAM/B2/live 279 đuôi mù ~36,4% cửa. Khác 278 (lan chết theo reboot): lần này lan dừng giữa đời boot còn sống, cùng lớp sự kiện lan dừng 16:41Z đợt 277.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W279 = [20:35:51Z, 23:35:51Z). Khung tail pin: death = btime kế − last; last+40 bảo thủ; T9-off40 = death+40 − last.

## §1. Replay — #269 FULL FINAL + #270 FAIL FINAL-trên-quan-sát

### §1a. Replay #269 = FULL — PHÁN FINAL (boot chết 21:34:57Z theo #89)
- **Gen 36** (pid 10278, spawn 20:39:20Z trên #269, log `round279-t56/replay-watch-279.log`): init dpkg 2 dòng/md5 `97027f8a`/cache 180/lists 3/gst_sys 0, đóng băng từ 20:35:41Z; 11 poll dpkg_lines=2 ghi được, 1 W1-SKIP-SUMMARY 21:20:05Z (132 dòng poll bị nuốt trong cửa DECODE-279 — daemon tự bỏ ghi; trạng thái hai đầu cửa: 2 dòng → 1.569 dòng). **REPLAY_DONE 21:20:04Z: dpkg_lines=1.569, gst_sys=269, cache=180, lists=71; postboot poll0 exit=0** (hoàn tất 21:20:05Z). Sau đó **31 poll dpkg_lines=1.569** (md5 `01d74205`, gst_sys 269, lists 71 không đổi), poll cuối 21:35:18Z (21 s sau btime #270 ghi sổ — daemon ghi nốt poll đang dở lúc reboot, trạng thái vẫn FULL).
- **Kết luận: Replay #269 = FULL FINAL** — đạt đúng chuẩn FULL 1.569/gst 269, poll0 exit 0, giữ nguyên tới cuối đời boot quan sát được.

### §1b. Replay #270 = FAIL — PHÁN FINAL-trên-quan-sát (boot chết 23:35:05Z theo #90)
- **Gen 37** (pid 8450, spawn 21:42:16Z trên #270): init dpkg 2 dòng/md5 `f85643aa`/cache 0/lists 3/gst_sys 0, đóng băng từ 21:36:01Z; **97 poll ghi được, toàn bộ dpkg_lines=2** (apt/apt2/dpkg=[] gst_sys=0 cache=0 lists=3 không đổi), poll cuối 22:30:31Z. **STALL-OBSERVED 21:50:23Z** (boot_age 926 s, frozen 862 s, MONITOR-ONLY không repair). Không REPLAY_DONE, không poll0. Khớp T56-279 "#270 FAIL/STALL QUAN SÁT" và parent §14.2-279 (g)/(q).
- **Caveat đuôi mù:** watcher dừng 22:30:31Z cùng toàn bộ lan 279, #270 sống tiếp 3.874 s không watcher — trong khoảng mù không có cơ chế repair nào chạy (gen 37 là watcher duy nhất, MONITOR-ONLY sau STALL; gen kế thuộc T56-280 trên boot mới), nên replay tự chạy muộn là không có đường cơ học; nhưng trạng thái package cuối đời #270 không được poll trực tiếp. **Kết luận: FAIL FINAL-trên-quan-sát** — POSTBOOT #270 của T56-280 (kiểm trạng thái trên boot đã chết) là đối chiếu chéo; nếu POSTBOOT cho thấy dpkg đầy đủ thì verdict này phải bác. Cùng lớp FAIL #261/#263/#267.
- **Đếm FULL:** tích lũy **24 → 25** (#269 FULL +1, #270 FAIL không cộng). Chuỗi liên tiếp **0 → 1** ở #269 rồi **1 → 0** ở #270 FAIL — chuỗi đứng cuối đợt = 0.

## §2. Pin #269 KHÔNG GHIM FINAL + pin #270 KĐDK FINAL

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (cần ≥1×); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

### §2a. Pin #269 = KHÔNG GHIM — PHÁN FINAL (chết 21:34:57Z theo #89)
- 57 mẫu/sampler (20:38:39Z–21:34:43Z main / –21:34:40Z live), **0 CEIL cả hai sampler, runs []**, maxbal 5.532.356 (85,86% CEIL), ≥6M: 0/0, maxgap 61 s. Mẫu cuối main 21:34:43Z bal 3.914.748 (60,75%, gap 2.529.076, avail 1.365.416), 14 s trước giờ chết, cặp cuối +175.324 kB/min; live mẫu cuối 21:34:40Z cùng bal, 17 s trước chết. Maxrise 263.120 kB/min cả hai.
- Khung death (đuôi 14 s main): C2 repin 576,7 s = **41,194×**, C3 burst cần 180.648,3 kB/s, ratio **0,051×**, C4 bound 4.043.548 (**62,75%** CEIL). Live (đuôi 17 s): C2 33,924×, C3 ratio 0,062×, C4 63,18%. Khung last+40 và death+40 cũng ĐẠT cả ba (C2 ≥ 10,118×, C4 ≤ 68,89%). **Kết luận: KHÔNG GHIM FINAL** — balloon không hề tới gần CEIL trong toàn bộ đời boot quan sát được và bound bảo thủ nhất vẫn cách CEIL >31%.

### §2b. Pin #270 = KĐDK — PHÁN FINAL (chết 23:35:05Z theo #90)
- 55 mẫu/sampler (21:36:21Z–22:30:24Z main / –22:30:21Z live), **CEIL 10 main / 11 live, runs main [(4, 22:09:24Z–22:12:24Z), (6, 22:23:24Z–22:28:24Z)] / live [(5, 22:09:21Z–22:13:21Z), (6, 22:23:21Z–22:28:21Z)]**, maxbal = CEIL 6.443.824 (100,00%), ≥6M: 23/23, maxgap 61/60 s. Dip giữa hai run: 10 mẫu main (22:13:24Z–22:22:24Z) / 9 mẫu live, minbal 5.657.392 (87,80%). Mẫu cuối main 22:30:24Z bal 5.911.496 (91,74%, gap 532.328, avail 853.148), cặp cuối **−335.720 kB/min đang tụt**; live mẫu cuối 22:30:21Z cùng bal.
- **Vấn đề: mẫu cuối cách giờ chết 3.881 s (main) / 3.884 s (live)** vì lan dừng 22:30Z. Khung death: C2 repin 134,7 s = **0,035×** (thời gian mù gấp ~29 lần thời gian leo lại CEIL ở maxrise 237.088 kB/min), C3 ratio 67,074×, C4 bound 41.616.696 (**645,84%** CEIL) — C2/C3/C4 đều KHÔNG ĐẠT, không chứng minh được KHÔNG GHIM. Ngược lại GHIM cần chứng minh ghìm tại/kề CEIL lúc chết: mẫu cuối 91,74% đang tụt mạnh và cách chết hơn 1 giờ — không chứng minh được GHIM. Khung last+40 (C2 3,368×, C4 97,45%) chỉ nói về 40 s sau mẫu cuối, không bao phủ 3.881 s mù. **Kết luận: KĐDK FINAL** (có mẫu, có CEIL thật, nhưng đuôi mù quá dài để kết luận either way). Pin boot hiện tại 5621a351: 0 mẫu tại snapshot; T9-280 relaunch lan — T5-281 phán khi boot chết, phụ thuộc lan ghi tới cuối đời boot.

## §3. E-247 — GIỮ 25 (VẪN MỞ, cận dưới trên quan sát)

- Chuẩn ghìm: run CEIL ≥10 mẫu (T5-270 §3), gộp chặt theo #200. **#269: 0 CEIL** — không ghìm. **#270: runs 4+6 main / 5+6 live, run dài nhất 6 < 10**; dip giữa hai run 10/9 mẫu, min 87,80% — sâu và dài hơn hẳn dip #267 (4 mẫu, min 95,07%, gộp vẫn +1 theo mọi luật); gộp chặt theo #200 không gộp hai run cách nhau dip 10 mẫu xuống 87,80%, nên không có ghìm ≥10 nào được chứng minh trên quan sát. Tổng CEIL 10/11 mẫu không phải run liên tục — không tính thay run.
- **Caveat:** đuôi mù #270 3.881 s (~64 mẫu không ghi) có thể chứa một run CEIL ≥10 mẫu mà không ai thấy; tương tự Replay/pin. **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; 25 là cận dưới trên phạm vi quan sát được.

## §4. RAM-min 279 ĐẦY ĐỦ-trên-quan-sát + B2 #89 ĐẦY ĐỦ (đối chiếu T9-279 LIVE: BẰNG)

### §4a. RAM-min 279 = 325.732 main / 316.432 live (112/112: #269 57 + #270 55)
- **Main min 325.732 kB @22:12:24Z** (#270, bal đúng CEIL 6.443.824, load1 1,28) — **BẰNG snapshot LIVE 22:17Z của T9-279** (n 98→112, 14 mẫu sau snapshot không phá min). **Live min 316.432 kB @22:12:21Z** (#270, bal đúng CEIL, load1 1,31) — cũng **BẰNG LIVE 22:17Z**. Cả hai min rơi đúng mẫu CEIL trong run đầu của #270.
- Main n=112: maxavail 2.276.656 @21:25:42Z (36,19% GUARD, bằng LIVE); mean 1.141.069,2; ≥1MiB 59; <512k 15; <300k 0; CEIL 10; load1max 12,46; maxgap 98 s (khe reboot 21:34:43Z→21:36:21Z). Live n=112: maxavail 2.270.104 @21:25:40Z (36,08% GUARD, bằng LIVE); mean 1.117.446,4; ≥1MiB 57; <512k 17; <300k 0; CEIL 11; load1max 12,46; maxgap 101 s (khe reboot).
- **Khoảng mù trong W279:** đầu mù 168 s cả hai (20:35:51Z→20:38:39Z, relaunch lan, khớp T9-279); khe reboot 98 s main/101 s live; **đuôi mù 3.927 s main/3.930 s live** (22:30:24Z/21Z → 23:35:51Z — lan dừng giữa đời #270, gồm 3.881 s cuối đời #270 + 46 s đầu boot hiện tại). Tổng mù đầu+khe+đuôi ~4.193 s/10.800 s (**~38,8%**) — số "đầy đủ" là đầy đủ trên mẫu quan sát được; min thật trong đuôi mù không biết được.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 279 = 316.432 kB, cách kỷ lục 159.472 kB; thấp hơn live 278 đúng 30.648 kB nhưng so sánh yếu vì 279 mù ~38,8% cửa).
- **Đối chiếu T9:** T9-279 LIVE 22:17Z (main 325.732/live 316.432, n=98/98, B2 500) khớp phần chồng lấp và bằng số đầy đủ về min; T9-280 FULL279 chưa nộp lúc T5-280 chốt — parent đối chiếu FULL-vs-FULL khi T9 nộp (T5 không chờ, tiền lệ nộp trước FREEZE).

### §4b. B2 #89 ĐẦY ĐỦ = 507 spike (LIVE 500 + 7; spike cuối 22:30:25Z)
- **n=507** trong W279 (đầu 20:39:44Z load1 3,85; cuối 22:30:25Z load1 3,15; theo giờ 20: 105, 21: 395, 22: 7; theo boot #269: 258, #270: 249; load1max 13,01; sum=507) — **LIVE 500 của T9-279 snapshot 22:17Z + 7 spike** trong 22:17Z–22:30:25Z. GATE-SUPPRESSED: 0 dòng mới trong 279 (8 dòng toàn log đều cũ, cuối 09:48:29Z 11/12; W1-279 0 cửa theo parent (o)-279), **tổng suppressed GIỮ 143**.
- **Đuôi mù B2:** không spike ghi được sau 22:30:25Z, cửa đóng 23:35:51Z, lan dừng 22:30Z — khoảng [22:30:25Z, 23:35:51Z) chắc chắn không watcher; 507 là đếm đầy đủ trên phạm vi quan sát được.

## §5. Live #97 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 10.748 + birefnet 279 0 WOULD-FIRE

- 112 mẫu live trong W279, max avail **2.270.104 kB @21:25:40Z = 36,08% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#97). Tổng live = **10.636 + 112 = 10.748**. Birefnet 279: 0 WOULD-FIRE (n=112, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat đuôi mù ~38,8% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-280 — CLEAR ở mọi lần ghi của T5
- Gate-check (14 marker: 7 thư mục × DECODE-MEASURING/W1-ACTIVE) trước TỪNG lần ghi, `exit 1` trong cùng lệnh: kit snapshot 23:37:48Z CLEAR; analyzer write/run 23:38:04Z/23:38:09Z/23:38:15Z CLEAR; xcheck 23:38:48Z CLEAR; LIMITS này: gate-check ngay trước ghi CLEAR. Không lần ghi nào của T5-280 nằm trong cửa DECODE/W1 theo marker. Nếu DECODE-280 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập + đối chiếu T9
1. Analyzer `round280-t5/t5-280-analyze.py` (exit 0, output `t5-280-analyze.out`): parse snapshot thô, pin C1–C4 + runs/dip #269/#270 cả hai sampler, RAM/B2/live/birefnet/E-247/replay. 2. Xcheck `t5-280-xcheck.txt` (awk/grep): main/live n=112/112 min 325.732@22:12:24Z/316.432@22:12:21Z CEIL 10/11, mẫu #269 57/57, #270 55/55, boot hiện tại 0/0, B2 507, replay #269 11 poll dpkg=2 + 31 poll dpkg=1.569, #270 97 poll dpkg=2 — khớp analyzer từng số. 3. Đối chiếu T9-279 LIVE 22:17Z: bằng số đầy đủ về min (§4).
- Kiểm tay: 105+395+7 = 507 ✓; 258+249 = 507 ✓; 10.636 + 112 = 10.748 ✓; 3.927/10.800 = 36,4% ✓; 316.432 − 156.960 = 159.472 ✓; 347.080 − 316.432 = 30.648 ✓; #270 sống 23:35:05 − 21:34:57 = 7.208 s ✓; đuôi mù pin #270 23:35:05 − 22:30:24 = 3.881 s ✓.

### §6c. Đính chính / ghi nhận
1. **Lan 279 dừng 22:30Z giữa đời boot #270** — toàn bộ daemon (sampler/b2watch/replay/marker-watch) dừng trong 22 s, boot sống tiếp 3.881 s. Đây là nguyên nhân trực tiếp khiến pin #270 chỉ KĐDK được, Replay #270 phải kèm caveat quan-sát, và RAM/B2/live/E-247 279 đều là cận trên quan sát với ~38,8% cửa mù. Đề xuất parent/T9: tìm nguyên nhân lan dừng (cùng lớp 277) và/hoặc relaunch tự động khi lan chết giữa đợt — hiện relaunch chỉ ở đầu đợt kế hoặc khi lane phát hiện reboot.
2. **Poll replay cuối #269 21:35:18Z sau btime #270 21 s** — ghi nhận là poll dở của gen 36 ghi nốt lúc reboot; không đổi verdict FULL (trạng thái 1.569 dòng).
3. **Snapshot đóng băng lúc 23:37:48Z** — log dùng chung đã append mẫu boot hiện tại sau snapshot (T9-280 relaunch); mọi số trong LIMITS này tính trên snapshot kit, không tính trên log sống.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-281 / T9-280
- **Pin #269 = KHÔNG GHIM FINAL (0 CEIL, C4 62,75%); pin #270 = KĐDK FINAL (CEIL 10/11, đuôi mù 3.881 s). Replay #269 = FULL FINAL (1.569/269, poll0 exit 0); Replay #270 = FAIL FINAL-trên-quan-sát (97 poll dpkg=2, STALL; POSTBOOT T56-280 đối chiếu); FULL tích lũy 24 → 25, chuỗi 0 → 1 → 0. E-247 GIỮ 25** (caveat đuôi mù #270; VẪN MỞ). **RAM-min 279 ĐẦY ĐỦ-trên-quan-sát 325.732/316.432 (112/112) — KHÔNG KỶ LỤC**, bằng T9-279 LIVE, mù ~38,8% cửa. **B2 #89 ĐẦY ĐỦ 507** (suppressed tổng GIỮ 143). **Live #97 KHÔNG ĐẠT, tổng 10.748. Birefnet 279 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay boot hiện tại 5621a351: T5-281 phán khi boot chết (cần lan 280 ghi tới cuối đời boot). POSTBOOT #270 FINAL: T56-280 (boot đã chết) — đối chiếu verdict FAIL-trên-quan-sát ở §1b. Boot hiện tại 5621a351 (23:35:05Z), reboot #90 ngay trước đợt mở — parent phán THẬT/KHÔNG.
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-280 không stage gì ngoài 3 cờ của lane.**

### §7b. Trạng thái nộp — trước FREEZE ~01:35:51Z
- [x] Kit `round280-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay279 (23:37:48Z, gate CLEAR).
- [x] LIMITS → `docs/PHASE9_ROUND280_T5_LIMITS.md` (gate-check ngay trước ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND280_T5_LIMITS.md.done`, gate-check lại trước khi tạo); paths `~/workspace/repo-1-push/paths-loop/phase9-round280-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check lại trước khi ghi).
