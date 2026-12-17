# PHASE9_ROUND276_T5_LIMITS.md — T5-276 (pin #260/#261 KHÔNG GHIM FINAL + pin #262 KĐDK FINAL + Replay #260/#262 FULL, #261 FAIL + RAM-min 275 ĐẦY ĐỦ 179.008/233.568)

> **T5-276 — pin #260 = KHÔNG GHIM FINAL + pin #261 = KHÔNG GHIM FINAL (C2/C3/C4 ĐẠT mọi khung cả hai hệ, cả hai sampler; biên mỏng nhất C3-live-T9-off40: #260 1,878×, #261 1,500×) + pin #262 = KĐDK FINAL (đuôi mù 2.318 s vì lan dừng ghi 10:51:48Z, 38m38s trước giờ chết 11:30:26Z — C2/C3/C4 FAIL mọi khung, mẫu cuối 88,88%/88,27% đang leo, CEIL chạm 5–19 phút trước mẫu cuối; không chứng minh được KHÔNG GHIM, cũng không chứng minh GHIM lúc chết) + Replay #260 = FULL FINAL (gen 28) + Replay #261 = FAIL FINAL (gen 29 quan sát trực tiếp cài tới 1.608 dòng/gst_sys=0, gen 30 ổn định FAIL; POSTBOOT FAIL FINAL đã quyết) + Replay #262 = FULL FINAL (gen 31) — đếm FULL 20→22 nếu parent chấp nhận cả hai, nhưng chuỗi liên tiếp GÃY ở #261 và khởi lại từ 1 ở #262 (parent quyết cách gọi) + RAM-min 275 ĐẦY ĐỦ = 179.008 main / 233.568 live (134/134; main BẰNG snapshot LIVE 09:52Z, live THẤP HƠN snapshot 134.832 — min live rơi vào mẫu CEIL 10:46:44Z sau snapshot) + B2 #85 ĐẦY ĐỦ = 348 (240 snapshot + 108 sau) + live #93 ĐẦY ĐỦ KHÔNG ĐẠT (tổng 10.302) + birefnet 275 ĐẦY ĐỦ 0 WOULD-FIRE + E-247 GIỮ 24 (#261: 0 CEIL; #262: run CEIL dài nhất 3 mẫu live/2 main, dưới ngưỡng 10 — caveat đuôi mù #262).**
> Đợt mở 11:35:51Z 11/12/2026; FREEZE ~13:35:51Z; hạn cứng 14:35:51Z. **Boot #263 hiện tại** (btime 1796988626 = 11:30:26Z, boot_id `1dedbcc6-6fa4-4524-b496-597a6d432450` — kiểm trực tiếp /proc/stat + boot_id + uptime -s lúc mở đợt; khớp brief). #262 đã chết theo reboot #82 lúc 11:30:26Z.
> Neo parent §14.2-275 (agg 45.819 B / `d995ea40`, KHÔNG SẠCH, (q) parent-275 = 83): (f) Replay #258/#259 FULL FINAL chuỗi 18→20; pin #259 KHÔNG GHIM FINAL (biên mỏng nhất từng phán); E-247 GIỮ 24 VẪN MỞ; RAM-min 274 ĐẦY ĐỦ 216.560/220.768; B2 #84 ĐẦY ĐỦ 280; live #92 ĐẦY ĐỦ KHÔNG ĐẠT tổng 10.168; birefnet 274 0 WOULD-FIRE, FIRE GIỮ 2; RAM-min 275 LIVE (snapshot 09:52Z) main 179.008/live 368.400; B2 275 LIVE 240. (q) giao T5-276: pin/Replay boot mới + RAM-min 275 đầy đủ. Đính chính (p)(3)-275: watcher trên #260 là **gen 28** (không phải gen 27 như T5-275 §1b ghi sai); gen 31 trên #262.
> **Gate:** MỌI ghi file của T5-276 (kit snapshot 11:39:08Z, analyzer, xcheck, LIMITS này, .done, paths) đều qua gate-check DECODE/W1 (8 đường marker: repo-1 + hidden_files root + round276-t4 + round275-t4, cả DECODE-MEASURING lẫn W1-ACTIVE) với `|| exit 1` THẬT SỰ trong cùng lệnh ghi, kiểm lại ngay trước mỗi lần ghi (giữ kỷ luật đợt 275). Marker vắng ở mọi lần kiểm tới lúc nộp (xem §6a).

## §0. Bối cảnh + boot + hằng số

- **Boot #260** (btime 1796965661 = 05:07:41Z, `f4abdf9b-baed-40e1-aa40-66cfa48b0f25`): CHẾT 07:06:48Z (reboot #80), sống 7.147 s. **Boot #261** (btime 1796972808 = 07:06:48Z, `eab773e5-46cd-43d5-8a33-d06d45dcf8a5`): CHẾT 09:07:30Z (reboot #81), sống 7.242 s. **Boot #262** (btime 1796980050 = 09:07:30Z, `8dabb4a4-c1ea-4f1c-9c21-fe72376ac974`): CHẾT 11:30:26Z (reboot #82), sống 8.576 s. **Boot #263** (hiện tại): btime 1796988626 = 11:30:26Z, `1dedbcc6…`.
- **Lan 275/275b dừng ghi ~10:51–10:52Z GIỮA ĐỜI #262, không phải do reboot** (sampler main cuối 10:51:48Z, live cuối 10:51:44Z, marker-watch cuối 10:52:08Z, replay-watch gen 31 cuối 10:52:14Z; #262 sống thêm 38 phút tới 11:30:26Z). Nguyên nhân dừng chưa xác minh được từ đĩa (aggregate 275 ghi xong 10:49:58Z — dừng lan trùng thời điểm đóng đợt 275; T5 chỉ ghi sự kiện, không suy nguyên nhân). Mẫu daemon dừng giữa đời đã có tiền lệ (#82/#83 b2watch). Snapshot kit `round276-t5/` lấy 11:39:08Z gate CLEAR (1 mẫu #263 11:38:40Z đã vào log do lan 276 relaunch — loại khỏi mọi đếm W275/pin bằng cửa/boot).
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W275 = [08:35:51Z, 11:35:51Z). Khung tail pin: hệ T5 naive = death ghi sổ − last (+33/+40); hệ T9 naive = END − last, END = btime kế + 40 s (= T5-off40), +33/+40 nữa.

## §1. Replay — #260 FULL FINAL + #261 FAIL FINAL + #262 FULL FINAL

### §1a. Replay #260 = FULL — PHÁN FINAL (boot chết 07:06:48Z theo #80)
- **Gen 28** (pid 70430, spawn 05:52:31Z trên #260 — đánh số đúng theo đính chính (p)(3)-275; T5-275 §1b ghi "gen 27" là sai): init 1.569 dòng / md5 `49a295b3` / mtime 05:21:03Z, cache 182, lists 37, gst_sys 269; REPLAY_DONE 05:52:31Z (poll0 exit 0); **59 poll ổn định tại `1569/49a295b3`** (apt=[] dpkg=[] — đếm trực tiếp trên snapshot `t5-276-replay274.snap`); poll bị nuốt trong W1/DECODE-274 (W1-SKIP-SUMMARY 6+61+8+8+7 = 90 dòng — daemon tự bỏ ghi); gen 28 chết theo #80, không dòng END (gen 29 spawn trên #261 trong cùng log).
- Corroboration: `POSTBOOT_FINAL-f4abdf9b-T56-274.txt` 2.032 B / md5 `830d7e54…` / mtime 07:08:42Z — kiểm trực tiếp đợt này; POSTBOOT #260 = PASS FINAL đã quyết.
- Caveat như #258/#259: watcher spawn khi replay đã xong (dpkg đóng băng từ 05:21:03Z = boot+802 s) — không quan sát quá trình cài, chỉ trạng thái ổn định + POSTBOOT PASS.

### §1b. Replay #261 = FAIL — PHÁN FINAL (boot chết 09:07:30Z theo #81)
- **Gen 29** (pid 2535, spawn 07:08:21Z trên #261, cùng log `replay-watch-274.log`): init 2 dòng/`18071375`, lists 3, gst_sys 0 — **quan sát trực tiếp quá trình cài**: 175 poll, dpkg 2→73→208→483→679→1.015→1.394→1.608, cache 182→212→154, lists 3→19, **gst_sys = 0 ở mọi poll**; REPLAY_DONE 07:39:55Z tại 1.608 dòng/gst_sys=0/cache 154/lists 19, postboot poll0 **exit=1**, không ghi cờ; 113 poll cuối ổn định tại `1608/082b57b6` tới END 08:36:00Z (hạn cứng 274).
- **Gen 30** (pid 111367, spawn 08:38:34Z trên #261, log `replay-watch-275.log`): init 1.608/`082b57b6`, REPLAY_DONE ngay, postboot exit=1 lần nữa, 16 poll ổn định `1608/082b57b6` tới 08:46:11Z (sau đó DECODE-275, rồi chết theo #81, không END). Corroboration: `POSTBOOT_FINAL-eab773e5-T56-275.txt` 2.290 B / md5 `07addc21…` — **POSTBOOT #261 = FAIL FINAL** đã quyết (g)-275.
- **Kết luận: Replay #261 = FAIL FINAL** — replay chạy xong nhưng thiếu package (gst_sys=0, dpkg 1.608 khác mức chuẩn 1.569, lists 19 khác 37); đây là FAIL quan sát trực tiếp, không phải thiếu bằng chứng. **Chuỗi FULL liên tiếp gãy tại #261.**

### §1c. Replay #262 = FULL — PHÁN FINAL (boot chết 11:30:26Z theo #82)
- **Gen 31** (pid 25032, spawn 09:51:55Z trên #262 — đúng đánh số brief): init 1.569 dòng / md5 `a82c4930` / mtime 09:14:25Z, cache 210, lists 37, gst_sys 269; REPLAY_DONE 09:51:55Z (poll0 exit 0); **121 poll ổn định tại `1569/a82c4930`** (09:51:55Z–10:52:14Z, apt=[] dpkg=[] — đếm trực tiếp snapshot `t5-276-replay275.snap`); watcher dừng ghi 10:52:14Z giữa đời #262 (cùng sự kiện dừng lan §0), không dòng END, boot chết 38 phút sau.
- Corroboration: cờ `POSTBOOT_PASS-8dabb4a4` 1.752 B / md5 `f6f7f1b1…` / mtime 09:52:42Z — kiểm trực tiếp đợt này; POSTBOOT #262 = PASS (chưa FINAL lúc (g)-275; #262 nay đã chết — T56-276 phán FINAL theo (q)-275).
- Caveat: (i) spawn khi replay đã xong (dpkg đóng băng 09:14:25Z = boot+415 s) — mẫu #258–#260; (ii) đuôi không-quan-sát 10:52:14Z→11:30:26Z (2.292 s) sau 121 poll ổn định liên tục 1,00 giờ và dpkg đóng băng từ boot+415 s — trạng thái FULL đã đứng vững trước đuôi mù; không có cơ chế nào trong bằng chứng cho thấy replay "hỏng ngược" sau REPLAY_DONE + POSTBOOT PASS.
- **Chuỗi FULL: đếm tích lũy 20 → 22** (#260, #262; #261 FAIL không vào đếm — cùng cách đếm đã bỏ qua #252 không quan sát/#255/#256 khi chuỗi đi 16→17→18). **Nếu gọi là chuỗi liên tiếp theo boot thì #261 gãy chuỗi và #262 khởi lại từ 1.** T5 ghi cả hai cách, parent quyết cách gọi chính thức. Chuỗi md5: …#259 `9e8c383e` → #260 `49a295b3` → (#261 `082b57b6` FAIL, 1.608 dòng) → #262 `a82c4930` (1.569 dòng).

## §2. Pin #260/#261 KHÔNG GHIM FINAL + pin #262 KĐDK FINAL

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (cần ≥1×); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

### §2a. Pin #260 = KHÔNG GHIM — PHÁN FINAL (chết 07:06:48Z theo #80)
- 78 mẫu/sampler (05:49:21Z–07:06:25Z main / –07:06:23Z live), **0 CEIL, runs []**, maxbal 5.570.712 (86,45%), ≥6M: 0, maxgap 61 s. Mẫu cuối **72,46% main** (bal 4.669.248, gap 1.774.576 = 27,54%) @07:06:25Z / **71,84% live** (bal 4.629.420, gap 1.814.404) @07:06:23Z — trước giờ chết 23 s/25 s; cặp cuối **+131.036/+132.980 kB/min đang leo** nhưng từ nền thấp. Maxrise 312.168 kB/min (@06:01:22Z), repin@maxrise 341,1 s main/348,7 s live.
- **C2 ĐẠT mọi khung:** khung bảo thủ nhất T9-off40 (đuôi 103/105 s) **3,311×/3,321×**. **C3 ĐẠT mọi khung:** T9-off40 burst cần 17.228,9/17.280,0 kB/s (**1,873×/1,878×** — biên mỏng nhất của #260). **C4 ĐẠT mọi khung:** T9-off40 bound 5.616.848 (87,17%, cách CEIL 826.976 kB)/5.595.420 (86,83%).
- **Kết luận: KHÔNG GHIM FINAL** — không khung nào FAIL, verdict không lật theo hệ khung; biên rộng hơn #259 (1,053×) rõ rệt.

### §2b. Pin #261 = KHÔNG GHIM — PHÁN FINAL (chết 09:07:30Z theo #81)
- 30 mẫu/sampler (08:38:21Z–09:07:23Z main / –09:07:22Z live — lan 275 relaunch muộn, 5.493 s đầu đời boot không có sampler; pin phán tại thời điểm chết nên đuôi là phần quyết định, và đuôi được phủ), **0 CEIL, runs []**, maxbal 5.420.112 (84,11%, ngay mẫu đầu), ≥6M: 0, maxgap 61 s. Mẫu cuối **81,16%** cả hai (bal 5.229.544, gap 1.214.280 = 18,84%) @09:07:23Z/09:07:22Z — trước giờ chết 7 s/8 s; quỹ đạo 8 mẫu cuối leo đều 76,19%→81,16%, cặp cuối **+185.048 kB/min đang leo**. Maxrise 276.704 kB/min (@08:46:22Z), repin@maxrise 263,3 s.
- **C2 ĐẠT mọi khung:** T9-off40 (đuôi 87/88 s) **3,026×/2,992×**. **C3 ĐẠT mọi khung:** T9-off40 burst cần 13.957,2/13.798,6 kB/s (**1,517×/1,500×** — biên mỏng nhất của #261). **C4 ĐẠT mọi khung:** T9-off40 bound 6.029.944 (93,58%, cách CEIL 413.880 kB)/6.039.144 (93,72%, cách CEIL 404.680 kB).
- **Kết luận: KHÔNG GHIM FINAL.** Caveat ghi rõ: chỉ 30 mẫu ở cuối đời boot (đầu đời mù sampler) — nhưng C1–C4 chỉ cần mẫu cuối + đuôi + maxrise quan sát được; maxrise thật trong đoạn mù đầu đời nếu cao hơn 276.704 sẽ rút repin, song C3/C4 (không phụ thuộc maxrise) vẫn ĐẠT ở khung bảo thủ nhất với biên 1,500×/404.680 kB, nên verdict không đứng trên maxrise một mình.

### §2c. Pin #262 = KĐDK — PHÁN FINAL (chết 11:30:26Z theo #82)
- 104 mẫu/sampler (09:08:43Z–10:51:44Z live / 09:08:42Z–10:51:48Z main), **CEIL: 6 main runs [1,1,2,2] / 9 live runs [2,2,2,3]** (10:32:44Z–10:47:44Z live, avail trong CEIL 233.568–355.016 live, load1 ≤0,73), maxbal 6.443.824 (100,00%), ≥96,85%: 19/19, ≥6M: 22 main/23 live, maxgap 61 s. Mẫu cuối **88,88% main** (bal 5.727.424, gap 716.400) @10:51:48Z / **88,27% live** (bal 5.688.236, gap 755.588) @10:51:44Z, cặp cuối **+133.340/+139.892 kB/min đang leo**, và chỉ 5 phút trước mẫu cuối balloon còn ở CEIL (10:45:48Z–10:46:48Z main, tới 10:47:44Z live) rồi rơi 100%→86,81%→88,88%.
- **Đuôi mù 2.318 s main/2.322 s live** (lan dừng ghi §0) — dài gấp ~13 lần repin@maxrise (169,5 s/178,7 s; maxrise 253.640 kB/min @10:09:47Z). **C2 FAIL mọi khung** (T5-naive 0,073×/0,077×), **C3 FAIL mọi khung** (burst cần chỉ 309,1/325,4 kB/s = 0,034×/0,035× BURST_MAX — balloon chỉ cần leo 78–82 s ở tốc độ tối đa để chạm lại CEIL trong đuôi 38 phút), **C4 FAIL mọi khung** (bound vượt CEIL hơn 20,6 triệu kB — vô nghĩa ở đuôi này).
- **Kết luận: KĐDK FINAL.** Không chứng minh được KHÔNG GHIM (đuôi mù quá dài, balloon vừa chạm CEIL lặp lại 4 đợt trong 15 phút trước mẫu cuối và đang leo lại lúc mất dấu — khả năng ghìm lại trong đuôi là thật), cũng không chứng minh được GHIM lúc chết (mẫu cuối 88–89%, không mẫu nào trong 38 phút cuối đời). Cùng lớp #252 (đuôi mù 8.973 s) — khác #256 (đuôi ngắn nhưng mẫu cuối 97,05% leo vào CEIL). Bài học ghi cho parent/T9: lan dừng ghi giữa đời làm mất khả năng phán pin của boot đó; nếu lan 276 cũng dừng khi đóng đợt, pin #263 sẽ lại KĐDK.

## §3. E-247 — GIỮ 24 (#261: 0 CEIL; #262: run dài nhất 3 < 10; caveat đuôi mù)

- #261: 30 mẫu/sampler, 0 CEIL — không ghìm mới. #262: CEIL 6 main/9 live nhưng runs [1,1,2,2] main / [2,2,2,3] live — **run dài nhất 3 mẫu, dưới ngưỡng 10** (tiền lệ run 9 trên #259 không tính, run 11 trên #256 tính); các run cách nhau bởi dip xuống 92–97% nên không gộp thành một ghìm theo luật gộp chặt. **E-247 GIỮ 24, VẪN MỞ.**
- **Caveat cận dưới:** đuôi mù #262 2.318 s không quan sát được — một ghìm ≥10 mẫu trong đuôi (nếu có) sẽ không được đếm; 24 là số trên phạm vi quan sát được, cùng mẫu caveat #252. Đầu đời #261 mù sampler 5.493 s cũng vậy, nhưng maxbal quan sát được 84,11% và không CEIL nào ở cuối đời.

## §4. RAM-min 275 ĐẦY ĐỦ + B2 #85 ĐẦY ĐỦ (đối chiếu T9-276: KHỚP TUYỆT ĐỐI)

### §4a. RAM-min 275 ĐẦY ĐỦ = 179.008 main / 233.568 live (134/134)
- **Main min 179.008 kB @09:35:44Z** (#262, bal 4.662.728 = 72,36% CEIL, load1 3,54) — **BẰNG snapshot LIVE 09:52Z của T9-275** (60 mẫu sau snapshot, min sau snapshot 369.848, không phá min). **Live min 233.568 kB @10:46:44Z** (#262, bal 6.443.824 = 100,00% CEIL, load1 0,36) — **THẤP HƠN snapshot LIVE 368.400 @09:18:43Z đúng 134.832 kB**; min live đầy đủ rơi vào mẫu CEIL sau snapshot (bài học lặp lại: snapshot LIVE không phải số đầy đủ — đợt 273/274 cũng vậy theo chiều ngược).
- Main n=134 (#261: 30 + #262: 104): maxavail 2.745.036 @10:04:47Z (43,63% GUARD); maxbal 6.443.824; mean 1.133.311,1; ≥1MiB 65; <512k 20; <300k 3; CEIL 6; load1max 10,09. Live n=134: maxavail 2.580.100 @10:04:44Z (41,01% GUARD); mean 1.101.415,4; ≥1MiB 61; <512k 27; <300k 10; CEIL 9; load1max 10,45.
- **Khoảng mù trong W275:** đầu mù 150 s (08:35:51Z–08:38:21Z); khe reboot #81: mẫu cuối #261 09:07:23Z → mẫu đầu #262 09:08:42Z = 79 s (maxgap toàn cửa 79 s main/81 s live, 0 khe >90 s); đuôi mù 2.643 s main/2.647 s live (10:51:48Z/10:51:44Z → 11:35:51Z — lan dừng ghi §0 + reboot #82). Tổng mù ~2.793 s/10.800 s (**~25,9%**) — số đầy đủ trên mẫu quan sát được; min thật trong đuôi mù không biết được.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live đầy đủ 275 = 233.568 kB, cách kỷ lục 76.608 kB; main 179.008 vẫn trên main thấp nhất từng quan sát 145.280 đúng 33.728 kB). Ghi nhận: đây là RAM-min live đầy đủ thấp nhất trong chuỗi gần đây (272: 281.204; 273: 292.208; 274: 220.768 — thực ra 233.568 CAO hơn 274 đúng 12.800 kB, nên chuỗi giảm dừng ở 274), lần thứ tư liên tiếp min live đầy đủ <300k.
- **Đối chiếu T9-276** (`round276-t9/t9-276-full275.out`, đọc trực tiếp đợt này): n=134/134, min 179.008@09:35:44Z / 233.568@10:46:44Z, maxavail, mean, CEIL 6/9, load1max — **KHỚP TUYỆT ĐỐI từng số**.

### §4b. B2 #85 ĐẦY ĐỦ = 348 spike (240 snapshot + 108 sau; spike cuối 10:17:28Z)
- **n=348** (đầu 08:38:21Z load1 7,64 burst relaunch; cuối 10:17:28Z load1 3,03; theo giờ 08: 88, 09: 194, 10: 66; theo boot #261: 125, #262: 223; top: chrome 202, MainThread 49, hatch 36, WebKitWebProces 35, ffmpeg 18, python3 6, apt-get 2; sum=348; ps-top 0; load1max 10,62).
- **Đối chiếu LIVE 240 của T9-275 (snapshot 09:52Z):** đếm ≤09:52:59Z = 240 đúng, sau snapshot +108 (09:52Z–10:17:28Z) — 240+108=348 ✓ (xcheck awk $3 khớp; T9-276 FULL cũng 348 khớp tuyệt đối).
- **DECODE-275 breakdown** (S1 [08:46:12Z,08:48:06Z], G1 [08:48:06Z,08:49:09Z], D1a [08:49:09Z,09:38:36Z]): S1 n=23 (chrome 23/23); G1 n=4 (hatch 4/4); D1a n=161 (chrome 130, hatch 28, apt-get 2, python3 1; #261: 46 + #262: 115 — reboot #81 trong cửa). **W1-275 [09:38:53Z,09:51:37Z): 0 spike** — khớp T4-275/T9-275 bằng đếm độc lập. GATE-SUPPRESSED: 2 dòng mới của 275 (count 6 + 2 = 8 poll bị chặn), tổng suppressed 135→143, khớp (o)-275.
- **Đuôi mù B2:** spike cuối 10:17:28Z, b2watch dừng ghi cùng lan ~10:52Z, cửa đóng 11:35:51Z — khoảng [~10:52Z, 11:35:51Z) không watcher; 348 là đếm đầy đủ trên phạm vi quan sát được.

## §5. Live #93 ĐẦY ĐỦ — KHÔNG ĐẠT, tổng 10.302 + birefnet 275 0 WOULD-FIRE

- 134 mẫu live trong W275, max avail **2.580.100 kB @10:04:44Z = 41,01% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#93). Tổng live = **10.168 + 134 = 10.302** (cộng từ mốc FULL #92 10.168; analyzer + xcheck + T9-276 khớp). Birefnet 275 ĐẦY ĐỦ: 0 WOULD-FIRE (n=134, consec≥1: 0, maxconsec 0) → **tổng FIRE GIỮ 2**.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-276 — CLEAR ở mọi lần ghi của T5
- Gate-check (8 marker) trước TỪNG lần ghi, `|| exit 1` trong cùng lệnh: kit snapshot 11:39:08Z CLEAR; analyzer write 11:39:35Z CLEAR; analyzer run+redirect 11:39:42Z CLEAR; xcheck write+run 11:40:12Z CLEAR; LIMITS này: gate-check trong cùng lệnh ghi (giờ ghi ở footer sau nộp). Không lần ghi nào của T5-276 nằm trong cửa DECODE/W1 theo marker. Nếu DECODE-276 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập + đối chiếu T9-276
1. Analyzer `round276-t5/t5-276-analyze.py` (exit 0, output `t5-276-analyze.out`): parse snapshot thô, pin C1–C4 ba boot cả hai hệ khung, RAM/B2/live/birefnet/E-247/replay. 2. Xcheck `t5-276-xcheck.sh` (awk/grep, timestamp B2 = $3): khớp analyzer trên n/CEIL/mẫu cuối ba boot, RAM 134/134 min 179.008/233.568 + timestamp, B2 348 + mốc 240 + W1 0, replay poll 59/175/16/121, birefnet 0. 3. Đối chiếu T9-276 FULL275: khớp tuyệt đối từng số (§4a).
- Kiểm tay: 1.214.280/88 = 13.798,6 (1,500×) ✓; 716.400/9.200 = 77,9 s leo tới CEIL trong đuôi mù 2.318 s ✓; 368.400 − 233.568 = 134.832 ✓; 10.168 + 134 = 10.302 ✓; 240 + 108 = 348 ✓; 88+194+66 = 348 ✓; 202+49+36+35+18+6+2 = 348 ✓; 233.568 − 156.960 = 76.608 ✓.

### §6c. Đính chính / ghi nhận
1. **Đánh số gen watcher đúng theo (p)(3)-275:** gen 28 trên #260 (T5-275 ghi gen 27 — đã đính chính ở aggregate, T5-276 dùng số đúng), gen 29 trên #261 (log 274), gen 30 trên #261 (log 275), gen 31 trên #262. Không số đo nào đổi.
2. **Lan 275/275b dừng ghi ~10:51–10:52Z giữa đời #262** (§0) — nguyên nhân chưa xác minh được; hệ quả trực tiếp: pin #262 chỉ phán được KĐDK, E-247/RAM/B2 275 đều là số trên phạm vi quan sát được với đuôi mù ~25,9% cửa. Đề xuất parent/T9: lan không nên dừng khi đóng đợt nếu boot còn sống, hoặc ghi rõ thời điểm/lý do dừng vào log để đợt sau không phải suy.
3. **Chuỗi FULL:** T5 ghi cả đếm tích lũy (20→22) lẫn chuỗi liên tiếp (gãy ở #261, khởi lại 1 ở #262) — parent quyết cách gọi; không tự chọn cách có lợi hơn.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-277 / T9-276
- **Pin #260 = KHÔNG GHIM FINAL; pin #261 = KHÔNG GHIM FINAL; pin #262 = KĐDK FINAL** (đuôi mù 2.318 s do lan dừng ghi). **Replay #260 = FULL FINAL (gen 28), #261 = FAIL FINAL (gen 29/30), #262 = FULL FINAL (gen 31); đếm FULL 20→22, chuỗi liên tiếp gãy ở #261.** **E-247 GIỮ 24** (caveat đuôi mù #262). **RAM-min 275 ĐẦY ĐỦ 179.008/233.568 (134/134) — KHÔNG KỶ LỤC**, khớp T9-276 tuyệt đối. **B2 #85 ĐẦY ĐỦ 348** (W1 0 spike; GATE-SUPPRESSED tổng 143). **Live #93 ĐẦY ĐỦ KHÔNG ĐẠT, tổng 10.302. Birefnet 275 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin #263: T5-277 phán khi #263 chết (cần lan 276 ghi tới cuối đời boot — xem §6c(2)). Replay #263: T56-276/T5-277. POSTBOOT #262 FINAL: T56-276 (boot đã chết).
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-276 không stage gì ngoài 3 cờ của lane.**

### §7b. Trạng thái nộp — trước FREEZE ~13:35:51Z
- [x] Kit `round276-t5/`: analyzer .py/.out, xcheck .sh/.txt, snapshot sampler-main/live, b2, replay274, replay275 (11:39:08Z, gate CLEAR).
- [x] LIMITS → `docs/PHASE9_ROUND276_T5_LIMITS.md` (gate-check `|| exit 1` trong cùng lệnh ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND276_T5_LIMITS.md.done`, gate-check lại trước khi tạo); paths `~/workspace/repo-1-push/paths-loop/phase9-round276-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check lại trước khi ghi).

## Phụ lục — dấu vết dữ liệu gốc
- Sampler: `round265-t9/ram-sampler.log` + `round265-t9/autotrigger-live/round265-t9/ram-sampler.log` (snapshot kit 1.744/1.745 dòng: #260 78/78, #261 30/30, #262 104/104, #263 1 mẫu loại khỏi đếm) + `round265-t9/b2-spikes.log` (snapshot 68.412 dòng) + `round276-t9/t9-276-full275.out` (khớp tuyệt đối).
- Replay: `round274-t56/replay-watch-274.log` (250 dòng; gen 28 #260 59 poll, gen 29 #261 175 poll) + `round275-t56/replay-watch-275.log` (147 dòng; gen 30 #261 16 poll, gen 31 #262 121 poll) + POSTBOOT_FINAL-f4abdf9b / POSTBOOT_FINAL-eab773e5 / POSTBOOT_PASS-8dabb4a4 (kiểm trực tiếp stat+md5 đợt này).
- Boot: /proc/stat btime 1796988626 (#263, 11:30:26Z), boot_id `1dedbcc6-6fa4-4524-b496-597a6d432450`; #262 btime 1796980050, #261 1796972808, #260 1796965661.
