# PHASE9_ROUND299_T9_LIMITS.md — T9-299 (sampler / daemon / ENOSPC / FULL 298 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-299)

- **FULL 298: RAM-min ĐẦY ĐỦ-trên-quan-sát = 269.532 main / 372.060 live (101/101 mẫu); B2 #108 GHI ĐƯỢC = 1 NHƯNG KHÔNG HỢP LỆ làm số đầy đủ — bug b2watch-298 (`"$H/round298-t4"` thiếu `/W1-ACTIVE`) làm mọi spike từ 08:37:45Z bị suppress trong bộ nhớ và mất khi lan chết; live #116 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT, tổng 12.642; birefnet 298 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 0/0.** Cửa W298 = [08:35:51Z, 11:35:51Z) 14/12. KHÔNG KỶ LỤC live (372.060 cách kỷ lục live 156.960 là 215.100). **Mù ~44,4% cửa: đầu 109 s + đuôi main 4.684 s/live 4.689 s vì lan 298 dừng ghi ~10:17:47Z và lan-guard-298 KHÔNG relaunch lần nào (log chỉ dòng start 08:37:43Z, 0 RELAUNCH)** — mẫu cuối main 10:17:47Z/live 10:17:42Z/marker-watch-298 cuối 10:17:36Z. Boot a9b2b1fe chết trước 11:35:01Z (boot mới 716b1899); thời điểm chết chưa xác minh được, nhưng 0 file nào trong hidden_files (maxdepth 2) đổi mtime trong [10:18Z, 11:35Z) — phù hợp VM tắt/treo suốt khoảng đó, không chứng minh được không có boot trung gian nhàn rỗi.
- **W1-298: 3 cửa (parent §14.2(o)-298), suppressed GHI ĐƯỢC +0, tổng ghi được GIỮ 179 — NHƯNG số suppressed thật của 298 KHÔNG BIẾT ĐƯỢC** vì cùng bug b2watch-298: bộ đếm suppressed trong bộ nhớ (gồm cả spike ngoài W1 bị suppress oan từ 08:37:45Z) mất toàn bộ khi lan chết ~10:17Z, không flush lần nào (11 dòng GATE-SUPPRESSED toàn log, dòng cuối 13/12, tổng awk = 179 khớp FULL298 analyzer). Parent §14.2(o)-298 "suppressed +0" đúng trên log nhưng không còn đúng làm số thật — đề xuất parent đính chính.
- **Sampler v2 299: CHẠY, chuỗi BẬT 32 → 33 đề xuất — MỘT watcher duy nhất (T9 sở hữu; 0 process watcher P3, không có `round299-p3/early-rate299.log` dù kit P3 có bản sao script).** Early-rate 13/19 = 68,4% (a 5/7 + long 8/12); cờ `SAMPLER299-ON` tạo 11:58:44Z sau normal-a OK 11:58:41Z. Watcher chết theo reboot 11:43:35Z trước khi pass a xong, được T9 relaunch append-only 11:44:43Z trên boot 2675acc6 và hoàn thành bình thường.
- **Daemon lan 299 relaunch trên boot sống 716b1899 (btime 11:35:01Z, 50 s trước đợt mở 11:35:51Z) lúc 11:38:23Z gate CLEAR; reboot tiếp 11:43:35Z sang 2675acc6 giết toàn bộ lan, T9 relaunch append-only 11:44:43Z trong DECODE (0 file mới) + lan-guard-299 giữ lan sau nộp; ĐANG CHẠY lúc nộp.** Hai reboot quanh đợt mở: a9b2b1fe (#304) chết trước 11:35:01Z → 716b1899 (khả năng #305, sống 514 s) → 2675acc6 (khả năng #306) 11:43:35Z, số thứ tự parent/T2 phán.
- **ENOSPC: boot 716b1899 = 0 (1/3) UNDETERMINED ứng viên (relaunch 0 @11:38:35Z, reboot 11:43:35Z trước mid); boot 2675acc6 = 0 (3/3) ĐÃ ĐÓNG (relaunch 0 @12:40:23Z, mid 0 @13:05:27Z, close 0 @13:20:29Z, driver done @13:20:29Z); boot a9b2b1fe (#304) = 0 (3/3) ĐÃ ĐÓNG (parent §14.2(e)-298).**
- **Gate b2watch 299: bug 298 ĐÃ SỬA (kiểm trực tiếp `round299-t4/W1-ACTIVE`); W1-299 1 cửa quan sát được [poll đầu 12:19:46Z, poll cuối 12:31:27Z], suppressed +18 (179 → 197, flush 12:21:01Z–12:21:36Z count=18).**
- **DECODE-299: T9 0 file ghi tay trong cửa** (kit + FULL298 tạo 11:38–11:39Z trước marker PRESENT đầu poll 11:44:03Z; trong cửa chỉ daemon-append + cờ SAMPLER299-ON thiết bị đo + early-rate log watcher + relaunch append-only sau reboot 11:44:43Z; GO 12:19:08Z).
- **F tự báo: F-299-T9-1 (bug b2watch-298, xem §9). Không F ghi-trong-cửa/W1 đợt 299.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh; bash -n + py_compile + test `gate_clear` hàm thật TRUE trước launch đầu.
- **BẢN NỘP SAU GO (12:19:08Z) + sau W1 clear + sau driver 2675acc6 close, TRƯỚC FREEZE (13:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 32 → 33 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-299** (launch 11:38:23Z cùng lan 299 trên boot 716b1899, pid 6056; chết theo reboot 11:43:35Z; relaunch append-only 11:44:43Z trên boot 2675acc6, pid 2035; script `round299-t9/early-rate-watcher299.sh`, log ở kit T9, cờ ở `round299-p3/`). Kiểm trực tiếp: 0 process watcher của P3 cả hai lần kiểm, không tồn tại `round299-p3/early-rate299.log` (kit P3 có bản sao `early-rate-watcher299.sh`/`early-rate299.py` nhưng không chạy) — một log watcher (kit T9), một lần tạo cờ. Watcher xong 11:58:44Z.
- **Early-rate 13/19 = 68,4% > 15% → CHẠY.** normal-a OK 11:58:41Z (driver-299.log, att1); watcher chạy `early-rate299.py`: files 2 (long + a, trừ smoke), a 5/7, long 8/12 flush ≥ 6 s → 13/19 = 68,4% (neo 298: 13/19 = 68,4%). Cờ `SAMPLER299-ON` mtime 11:58:44Z, 0 B; watcher kiểm W1 (`has_w1` gồm round298/297/294-t4 + repo-1 + hidden_files + /tmp + round299-t4) trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 11:53:36Z, a OK 11:58:41Z, b OK 12:05:46Z, c OK 12:12:51Z, d OK + GO 12:19:08Z, att1 một boot 2675acc6 (attempt trước reboot không tính — P3 phán). Số conc thuộc P3-299 phán.
- **DECODE-299:** marker-watch T9 PRESENT đầu poll 11:44:03Z (DECODE-MEASURING tại hidden_files + repo-1 + repo-1/hidden_files + /tmp), PRESENT cuối 12:19:06Z (104 poll PRESENT), CLEAR sau GO; driver P3 đặt marker lại 11:48:23Z sau reboot, **GO 12:19:08Z** (driver kết thúc bình thường). S1/G1/D chi tiết thuộc P3-299 phán.
- **Chuỗi BẬT:** 298 là 32 → 299 là **33 đề xuất**. Postfix thuộc P2-299, (A) thuộc P3-299.

## §2. b2watch gate — bug 298, W1-299 suppressed +18

- Gate trên lan 299 (`round299-t9/b2watch-gated-299.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + /tmp + round299..270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). **Bản 299 đã sửa bug 298 và kiểm trực tiếp đường `round299-t4/W1-ACTIVE` + bổ sung `round298-t4/W1-ACTIVE` bị thiếu do sed.**
- **Bug b2watch-298 (F-299-T9-1):** script 298 chứa `"$H/round298-t4"` (thiếu `/W1-ACTIVE`) — thư mục round298-t4 sinh 08:37:45Z, 5 s sau spike duy nhất ghi được 08:37:40Z; từ đó `w1_present` luôn true, mọi spike bị suppress trong bộ nhớ, không bao giờ flush (thư mục không bị xoá), bộ đếm mất khi lan chết ~10:17Z. Bằng chứng load thật: 28/101 mẫu main sampler 298 có load1 ≥ 3,0 (tới 8,86) mà chỉ 1 spike ghi được. Script 297 đúng (`round297-t4/W1-ACTIVE`) — bug sinh khi adapt 297→298. Hệ quả: B2 #108 và suppressed 298 không khôi phục được (§4).
- **W1-299: 1 cửa quan sát được** (poll PRESENT đầu 12:19:46Z, cuối 12:31:27Z, 32 poll W1-ACTIVE; marker repo-1 + hidden_files + round299-t4 + /tmp); suppressed **+18, tổng 179 → 197** (dòng GATE-SUPPRESSED first 12:21:01Z load1=3,07 last 12:21:36Z load1=3,14 count=18; tổng awk toàn log = 197). Cửa W1 chi tiết thuộc T4-299 phán; nếu W1 mở tiếp sau nộp, suppressed thuộc T9-300 đếm.
- **B2 299 LIVE (snapshot ~13:21Z): 354 spike** từ 11:35:51Z (716b1899 + 2675acc6; load1max quan sát 13,01 @12:37:31Z). Số ĐẦY ĐỦ thuộc T9-300. Lưu ý: spike 11:43:38Z–11:44:08Z mang nhãn boot=716b1899 dù btime boot mới là 11:43:35Z — ghi như quan sát, nguyên nhân (restore/clock) chưa xác minh.

## §3. Daemon — lan 298 dừng 10:17Z lan-guard không relaunch; lan 299 hai boot + lan-guard

### §3a. Lan 298 dừng ghi ~10:17:47Z, đuôi W298 mù ~44,4%
- Mẫu cuối main 10:17:47Z / live 10:17:42Z / marker-watch-298 cuối 10:17:36Z / marker-watch cũ cuối 10:17:46Z (nhãn boot a9b2b1fe). **Lan-guard-298 không relaunch lần nào** (`lan-guard.log` chỉ 1 dòng start 08:37:43Z) — lần thứ hai liên tiếp guard 0 RELAUNCH khi lan dừng (297 và 298). Khác 297 (boot còn sống ~3,4 giờ sau khi lan dừng), đợt 298 thời điểm boot a9b2b1fe chết chưa xác minh được: boot mới 716b1899 btime 11:35:01Z và 0 file hidden_files (maxdepth 2) đổi mtime trong [10:18Z, 11:35Z) — phù hợp VM tắt/treo từ ~10:17Z tới 11:35:01Z, nhưng không loại trừ được boot trung gian nhàn rỗi không ghi file. Hệ quả FULL 298 đuôi mù 4.684/4.689 s (§4). 0 daemon T9 lúc đợt 299 mở.

### §3b. Lan 299 trên boot 716b1899 → reboot → 2675acc6 + lan-guard giữ lan sau nộp
| Lan | Boot | Relaunch | Pids ps-xác-minh (marker-299/marker-cũ/b2watch/driver/watcher/sampler/autotrigger/lan-guard) | Mẫu đầu |
|---|---|---|---|---|
| 299 (716b1899) | 716b1899 (btime 11:35:01Z) | 11:38:23Z | 6052 / 6053 / 6054 / 6055 (driver, chết theo reboot) / 6056 (watcher, chết theo reboot) / 6059 / 6060 / 6160 (lan-guard) | 11:38:23Z: main avail 1.513.840 / bal 4.853.956 / load1 5,65; live avail 1.469.788 |
| 299 (2675acc6) | 2675acc6 (btime 11:43:35Z) | 11:44:43Z append-only trong DECODE | 2032 / 2033 / 2034 / 45629 (driver, launch 12:40:19Z sau GO+W1 clear) / 2035 (watcher, xong 11:58:44Z) / 2039 / 2038 / 2073 (lan-guard) | 11:44:43Z: main avail 1.610.252 / bal 4.977.556 / load1 2,77; live avail 1.606.988 |

- Boot lúc mở đợt: btime 11:35:01Z, boot_id `716b1899-9988-4fd2-88d1-9bab6ff0ea8d` (50 s trước đợt mở 11:35:51Z, kiểm trực tiếp `uptime -s` + boot_id); 0 daemon T9 lúc mở (lan 298 đã dừng từ ~10:17Z).
- Gate-check trước relaunch đầu: CLEAR `|| exit 1` mọi đường marker (kit tạo 11:38:01Z, launch 11:38:23Z, FULL298 chạy xong ~11:39Z — trước marker PRESENT đầu poll 11:44:03Z). Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung (ram-sampler/b2-spikes/marker-watch cũ).
- Reboot 11:43:35Z sang 2675acc6 giết toàn bộ lan (ps rỗng khi kiểm 11:44:36Z; mẫu cuối boot cũ main 11:43:24Z/live 11:43:23Z). T9 relaunch append-only 11:44:43Z ngay trong DECODE (0 file mới, daemon-append là họ caveat 0 F) gồm marker-299/marker-cũ/b2watch/watcher/sampler/autotrigger + lan-guard 11:44:46Z. Driver boot mới KHÔNG tạo trong DECODE/W1 — chờ GO 12:19:08Z + W1 clear, tạo + launch 12:40:19Z gate CLEAR.
- **Cơ chế giữ lan sau nộp: `round299-t9/lan-guard-299.sh` (pid 2073 trên boot 2675acc6, setsid/nohup tách session) — mỗi 30 s kiểm 5 daemon dài hạn (marker-299/marker-cũ/b2watch/sampler/autotrigger) bằng `pgrep -f` đường dẫn script; thiếu process nào thì relaunch setsid/nohup APPEND-ONLY vào log dùng chung (0 file mới), ghi dòng RELAUNCH vào `lan-guard.log`.** Không guard watcher/driver (hữu hạn). **Giới hạn thật: lan-guard 0 RELAUNCH cả hai đợt 297 và 298 khi lan dừng — cơ chế này KHÔNG đảm bảo đuôi cửa được quan sát; guard cũng chết theo reboot cùng lan (đợt 299 chính T9 phải relaunch tay sau reboot).** Nếu boot 2675acc6 chết hoặc lan dừng trước đợt 300 mở, đuôi W299 mù như W297/W298.
- Khe mù W299: đầu 11:35:51Z–11:38:23Z = 152 s main/live; khe reboot main 11:43:24Z–11:44:43Z = 79 s (live 80 s).
- **RAM-min 299 LIVE (snapshot ~13:21Z): main min 189.572 @13:12:49Z (n=103) / live min 283.200 @13:12:45Z (n=103); CEILbal 0/0.** Số đóng băng thuộc T10-299/T9-300. Daemon còn chạy lúc kiểm cuối: 5 daemon + lan-guard + driver; watcher xong.

## §4. FULL 298 — RAM-min / B2 #108 (bug) / live #116 / birefnet

Script `t9-299-full298.py` (END = 11:35:51Z cuối cửa W298, không phải FREEZE — bài học F-271-T9-2), output `t9-299-full298.out` ghi ~11:39Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail main+live, B2 ghi được 1, suppressed ghi được tổng 179).
- **RAM-min 298 ĐẦY ĐỦ-trên-quan-sát = 269.532 main @08:55:41Z / 372.060 live @09:12:41Z (101/101 mẫu, 08:37:40Z–10:17:47Z / 08:37:40Z–10:17:42Z; một boot a9b2b1fe)**. Main: mean 1.371.752,4, gateA 68/101, <512k 4 (bands [1,1,1,1]), <300k 1, maxavail 2.989.784 @10:02:46Z (47,52% GUARD), maxbal 6.020.268 (93,43% CEIL), **CEILbal 0**, load1max 8,86, maxgap 61 s. Live: mean 1.390.844,7, gateA 70/101, <512k 2 (bands [1,1]), <300k 0, maxavail 2.998.704 @10:02:42Z (47,66% GUARD), maxbal 6.020.268 (93,43%), **CEILbal 0**, load1max 8,84, maxgap 61 s. Min main bal 4.791.716 (74,36% CEIL, load1 1,85); min live bal 4.577.200 (71,03%, load1 0,80). Pin/E-247 thuộc T5-299 phán.
- **KHÔNG KỶ LỤC** (live 372.060 cách kỷ lục live 156.960 là 215.100). Snapshot LIVE T9-298 (main 269.532/live 372.060 @~09:18Z) giữ nguyên tới cuối quan sát — min không sâu thêm sau 09:12Z trên mẫu quan sát được.
- **Khoảng mù W298:** đầu mù 109 s main/live (08:35:51Z–08:37:40Z); đuôi mù 4.684 s main / 4.689 s live (10:17:47Z/10:17:42Z → 11:35:51Z, lan dừng ~10:17Z, lan-guard không relaunch, boot chết trước 11:35:01Z chưa rõ thời điểm). Tổng mù ~4.793 s/10.800 s main (~44,4%) — min chỉ trên mẫu quan sát được, gần nửa cửa không quan sát.
- **B2 #108 GHI ĐƯỢC = 1 spike (@08:37:40Z load1=7,02 top dpkg, boot a9b2b1fe) — KHÔNG HỢP LỆ làm số đầy đủ** vì bug b2watch-298 (§2): từ 08:37:45Z mọi spike bị suppress oan trong bộ nhớ và mất khi lan chết; 28/101 mẫu main có load1 ≥ 3,0 chứng tỏ spike thật nhiều hơn 1 rất nhiều, số thật không khôi phục được. Theo cửa DECODE-298 (parent §14.2(n)-298: S1 [08:41:25Z,08:43:27Z] G1 [08:43:27Z,08:44:33Z] D [08:44:33Z,09:15:27Z]) và W1-298 3 cửa (parent §14.2(o)-298): 0 spike ghi được trong mọi cửa — cũng do bug, không kết luận được load trong cửa từ B2. GATE-SUPPRESSED ghi được đợt 298: +0 (tổng ghi được GIỮ 179; số thật không biết, §2).
- **Live #116 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (101 mẫu, maxavail 2.998.704 = 47,66% GUARD, 0 chạm GUARD; **tổng 12.541 + 101 = 12.642**). **Birefnet 298 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot 716b1899 (khả năng #305) = 0 (1/3) UNDETERMINED ứng viên.** Driver tạo + launch 11:38:23Z gate CLEAR, relaunch **0 @11:38:35Z** (headroom 30.000/64.256); reboot 11:43:35Z giết driver trước mid (epoch mid 12:03:23Z) — boot đã chết, không backfill được. Parent/T2 phán vào set UNDETERMINED hay không.
- **ENOSPC boot 2675acc6 (khả năng #306) = 0 (3/3) ĐÃ ĐÓNG.** Driver tạo + launch 12:40:19Z gate CLEAR sau GO + W1 clear (không tạo trong DECODE/W1), relaunch **0 @12:40:23Z**, mid **0 @13:05:27Z**, close **0 @13:20:29Z**, driver done @13:20:29Z (headroom 30.000/64.256 cả ba).
- **ENOSPC neo cũ (parent §14.2(e)-298):** set 0 (3/3) #249/#251/#252/#253/#256/#260/#262/#263/#266/#267/#269/#270/#271/#274/#275/#278/#279/#280/#282/#283/#285/#287/#288/#290/#292/#293/#296/#297/#300/#302/#304; #248/#255/#258/#261/#265/#272/#273/#276/#277/#286/#295/#298/#299 UNDETERMINED ngoài set, cộng 716b1899 ứng viên; NO DATA #250/#254/#257/#259/#264/#268/#281/#284/#289/#291/#294/#301/#303 ngoài set.
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + test `gate_clear` hàm thật TRUE trước launch đầu (cả hai driver). Driver gate loop rounds 299..270 + mọi đường -ACTIVE/-MEASURING (không adapt chuỗi).

## §6. DECODE-299 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 11:44:03Z, PRESENT cuối 12:19:06Z (104 poll), CLEAR sau GO; driver P3 đặt marker lại 11:48:23Z sau reboot 11:43:35Z, **GO 12:19:08Z** (long/a/b/c/d att1 một boot 2675acc6). S1/G1/D chi tiết thuộc P3-299 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script + full298.out 11:38–11:39Z, gate CLEAR từng lần `|| exit 1` mọi đường marker) hoặc sau GO + W1 clear (driver 2675acc6 12:40Z, LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER299-ON 11:58:44Z (thiết bị đo, caveat 0 F như SAMPLER298-ON), relaunch append-only 11:44:43Z sau reboot (0 file mới). Driver 716b1899 chết theo reboot, 0 probe ghi trong cửa; driver 2675acc6 không tạo trong cửa.
- Phân tích FULL298 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-299 — 1 cửa, suppressed +18, T9 0 ghi tay
- W1-ACTIVE: poll PRESENT đầu 12:19:46Z, cuối 12:31:27Z (32 poll, marker-watch-299); CLEAR từ poll 12:32:27Z. T9 không ghi tay lần nào trong cửa (driver 2675acc6 + LIMITS này viết gate CLEAR `|| exit 1` sau cửa).
- Hệ quả phía T9: b2watch sống + lan-guard giữ, suppressed **+18, tổng 179 → 197**. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (khả năng #124, trước đợt 299) | trước 11:35:01Z 14/12 | a9b2b1fe → 716b1899 | a9b2b1fe: btime 08:35:08Z, chết chưa rõ thời điểm (lan dừng ~10:17:47Z; 0 file hidden_files đổi mtime [10:18Z,11:35Z)) | 716b1899 btime 11:35:01Z, 50 s trước đợt mở; đuôi W298 mù 4.684 s |
| (khả năng #125, trong đợt 299) | 11:43:35Z 14/12 | 716b1899 → 2675acc6 | 716b1899: 514 s (11:35:01Z→11:43:35Z) | giết toàn bộ lan + driver + watcher; T9 relaunch append-only 11:44:43Z trong DECODE; ENOSPC 716b1899 còn 1/3 |
- Không reboot nào khác tính tới lúc nộp (boot kiểm trực tiếp mỗi lần kiểm). Nguyên nhân chưa xác minh được (journal volatile). Số thứ tự parent/T2 phán.

## §9. F tự báo + đính chính
- **F-299-T9-1: bug b2watch-298** (`"$H/round298-t4"` thiếu `/W1-ACTIVE`, sinh khi adapt script 297→298, T9-298 không bắt được vì chỉ kiểm spike đầu + suppressed trên log) — B2 #108 và suppressed thật của 298 mất không khôi phục được; parent §14.2(o)-298 "suppressed +0" cần đính chính thành "ghi được +0, số thật không biết do bug". Bản 299 đã sửa + kiểm trực tiếp; bài học: sau launch b2watch phải kiểm spike ghi được khi load1 ≥ 3 kéo dài, không chỉ spike đầu.
- **Đuôi W298 mù ~44,4% cửa** (lan dừng ~10:17Z + lan-guard-298 0 RELAUNCH lần thứ hai liên tiếp) — cơ chế lan-guard vẫn không đảm bảo quan sát đuôi cửa; đợt 299 reboot trong đợt cũng phải relaunch tay.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh ghi; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-300
- **FULL 299** với cửa W299 = [11:35:51Z, 14:35:51Z) 14/12: RAM-min/B2 #109/live #117 (base live 12.642); đầu mù 152 s main/live, khe reboot 79/80 s; snapshot LIVE ~13:21Z: RAM-min main 189.572 @13:12:49Z (n=103)/live 283.200 @13:12:45Z (n=103), CEILbal 0/0, B2 354; W1-299 suppressed +18 tổng 197 tính tới nộp. Kiểm `lan-guard.log` xem có RELAUNCH nào sau nộp không — guard 0 RELAUNCH cả 297 lẫn 298, đừng tin guard. Kiểm b2watch còn ghi spike khi load1 ≥ 3 (bài học F-299-T9-1).
- **ENOSPC boot 716b1899 = 0 (1/3) UNDETERMINED ứng viên; boot 2675acc6 = 0 (3/3) ĐÃ ĐÓNG (relaunch 0 @12:40:23Z, mid 0 @13:05:27Z, close 0 @13:20:29Z, driver done @13:20:29Z); neo cũ giữ (§5).** Boot mới ở 300 cần driver mới khi gate CLEAR.
- **Daemon lan 299 + lan-guard đang chạy trên boot 2675acc6** (5 daemon + guard; watcher xong, driver xong lúc nộp); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 300: MỘT watcher duy nhất** (T9 sở hữu như 275–299; P3 không chạy watcher riêng — phối hợp giữ nguyên, kiểm process/log P3 lúc mở).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND299_T9_LIMITS.md` — viết sau GO + W1 clear + driver 2675acc6 close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round299-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-299 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
