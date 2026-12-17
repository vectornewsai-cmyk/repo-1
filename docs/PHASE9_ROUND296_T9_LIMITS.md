# PHASE9_ROUND296_T9_LIMITS.md — T9-296 (sampler / daemon / ENOSPC / FULL 295 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-296)

- **FULL 295: RAM-min ĐẦY ĐỦ-trên-quan-sát = 224.204 main / 177.332 live (124/125 mẫu); B2 #105 ĐẦY ĐỦ-trên-quan-sát = 571; live #113 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT, tổng 12.348; birefnet 295 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 4/4.** Cửa W295 = [20:35:51Z, 23:35:51Z) 13/12. KHÔNG KỶ LỤC (live cách kỷ lục 156.960 là 20.372). **Mù ~32,1% cửa: đầu 148 s + khe reboot 97 s + đuôi main 3.221 s/live 3.223 s vì lan 295 dừng ghi 22:42:10Z/22:42:08Z (nguyên nhân chưa xác minh, boot 865e7e35 còn sống tới reboot 23:35:08Z) và không ai relaunch trong phần còn lại của cửa** — mẫu cuối main 22:42:10Z/live 22:42:08Z/marker-watch-295 cuối 22:42:51Z, B2 spike cuối 22:32:41Z.
- **W1-295: 0 CỬA cả đợt (parent §14.2(o)-295), suppressed +0, tổng GIỮ 179.** b2watch sống tới ~22:42Z, 0 dòng GATE-SUPPRESSED mới (11 dòng toàn log, tổng awk = 179 khớp).
- **Sampler v2 296: CHẠY, chuỗi BẬT 29 → 30 đề xuất — MỘT watcher duy nhất (T9 sở hữu; 0 process watcher P3, không có `round296-p3/early-rate296.log`).** Early-rate 14/20 = 70,0% (a 4/8 + long 10/12); cờ `SAMPLER296-ON` tạo 23:55:41Z sau normal-a OK 23:55:34Z.
- **Daemon lan 296 relaunch trên boot sống 1e9f2640 (btime 23:35:08Z, 43 s trước đợt mở) lúc 23:37:55Z gate CLEAR; reboot giữa đợt 00:13:17Z sang boot 056eaa41, lan relaunch append-only 00:14:35Z (chỉ thêm driver boot mới); ĐANG CHẠY lúc nộp.** Số thứ tự boot/reboot parent/T2 phán (865e7e35 = #298 theo §14.2-295; 1e9f2640 khả năng #299/reboot #118; 056eaa41 khả năng #300/reboot #119).
- **ENOSPC: boot 865e7e35 (#298) = 0 (2/3) UNDETERMINED FINAL ngoài set (relaunch 0 @22:11:25Z, mid 0 @22:36:31Z, close không có — driver chết cùng lan ~22:42Z trước close epoch 22:51:17Z, boot đã chết 23:35:08Z); boot 1e9f2640 = 0 (1/3) UNDETERMINED (relaunch 0 @23:37:59Z, mid epoch 00:02:55Z rơi trong DECODE defer, boot chết 00:13:17Z trước mid/close); boot 056eaa41 = 0 (3/3) ĐÃ ĐÓNG (relaunch 0 @00:14:38Z, mid 0 @00:39:42Z, close 0 @00:54:43Z, driver done @00:54:43Z).**
- **Gate b2watch 296: W1 CHƯA MỞ tính tới lúc nộp (~00:56Z, 0 poll W1-ACTIVE trong marker-watch-296), 0 suppressed mới, tổng suppressed GIỮ 179.** Nếu W1 mở sau khi T9 nộp, b2watch gated vẫn sống trên boot 056eaa41 (lỗ hổng relaunch sau nộp vẫn đứng nếu reboot nữa).
- **DECODE-296: T9 0 file ghi tay trong cửa** (kit + FULL295 tạo 23:37–23:38Z trước marker PRESENT đầu poll 23:41:35Z; trong cửa chỉ daemon-append + cờ SAMPLER296-ON thiết bị đo + early-rate log watcher; driver 1e9f2640 mid defer trong cửa, 0 probe ghi trong cửa; GO 00:13:17Z).
- **F tự báo: không F ghi-trong-cửa/W1.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh; bash -n + py_compile + test `gate_clear` hàm thật TRUE trước launch đầu.
- **BẢN NỘP SAU GO (00:13:17Z) + sau driver 056eaa41 close (00:54:43Z), TRƯỚC FREEZE (01:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 29 → 30 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-296** (launch 23:37:55Z cùng lan 296, pid 6894; script `round296-t9/early-rate-watcher296.sh`, log ở kit T9, cờ ở `round296-p3/`). Kiểm trực tiếp: 0 process watcher của P3, không tồn tại `round296-p3/early-rate296.log` — một log watcher (kit T9), một lần tạo cờ. Watcher xong 23:55:41Z; không relaunch watcher sau reboot 00:13:17Z (cờ đã tạo, tránh chạy lại early-rate).
- **Early-rate 14/20 = 70,0% > 15% → CHẠY.** normal-a OK 23:55:34Z (driver-296.log); watcher chạy `early-rate296.py`: files 2 (long + a, trừ smoke), a 4/8, long 10/12 flush ≥ 6 s → 14/20 = 70,0% (neo 295: 3/15 = 20,0%). Cờ `SAMPLER296-ON` mtime 23:55:41Z, 0 B; watcher kiểm W1 (`has_w1` gồm round295/294/293/292-t4 + repo-1 + hidden_files + /tmp + round296-t4) trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 23:50:02Z, a OK 23:55:34Z, b OK 00:00:37Z, c OK 00:06:55Z, d OK + GO 00:13:17Z, một boot 1e9f2640. Số conc thuộc P3-296 phán.
- **DECODE-296:** marker-watch T9 PRESENT đầu poll 23:41:35Z (DECODE-MEASURING tại hidden_files + repo-1 + /tmp), PRESENT cuối 00:12:58Z (95 poll PRESENT), CLEAR từ 00:13:18Z; driver P3 đặt marker 23:44:50Z, **GO 00:13:17Z** (trùng giây btime boot 056eaa41 — driver ghi "kết thúc bình thường" + dòng trap GO cùng 00:13:17Z). S1/G1/D chi tiết thuộc P3-296 phán.
- **Chuỗi BẬT:** 295 là 29 → 296 là **30 đề xuất**. Postfix thuộc P2-296, (A) thuộc P3-296.

## §2. b2watch gate — W1-295 0 cửa suppressed +0; W1-296 chưa mở lúc nộp

- Gate trên lan 296 (`round296-t9/b2watch-gated-296.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + /tmp + round296..270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-295: 0 cửa cả đợt** (parent §14.2(o)-295: yên #159 0 attempt, marker không đặt lần nào); suppressed **+0, tổng GIỮ 179** — 0 dòng GATE-SUPPRESSED mới (11 dòng toàn log, tổng count awk = 179 khớp FULL295 analyzer). b2watch 295 sống tới ~22:42Z; đuôi cửa sau đó không quan sát được nhưng W1 không mở theo parent/T4.
- **W1-296: chưa mở tính tới ~00:56Z** (0 poll W1-ACTIVE), 0 suppressed mới, tổng GIỮ **179**. b2watch sống trên boot 056eaa41 lúc nộp (pid 2253).
- **B2 296 LIVE (snapshot ~00:55Z): 258 spike** từ 23:35:51Z, spike cuối 00:48:20Z. Số ĐẦY ĐỦ thuộc T9-297.

## §3. Daemon — lan 295 dừng ghi 22:42Z; lan 296 hai boot

### §3a. Lan 295 dừng ghi 22:42:10Z, đuôi W295 mù
- Mẫu cuối main 22:42:10Z / live 22:42:08Z / marker-watch-295 cuối 22:42:51Z / B2 spike cuối 22:32:41Z (nhãn boot 865e7e35). Boot 865e7e35 còn sống tới 23:35:08Z (sống 5.129 s) nhưng **không mẫu nào sau 22:42:10Z** — lan dừng vì nguyên nhân chưa xác minh được (không phải reboot; khả năng process bị giết khi phiên đóng đợt 295 kết thúc, T9 không có bằng chứng trực tiếp; cùng mẫu hình lan 294 dừng 19:19:29Z). Hệ quả FULL 295 đuôi mù 3.221/3.223 s (§4) + driver ENOSPC 865e7e35 mất điểm close (§5). Lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng như §9-286..295. Lan 296 launch setsid/nohup tách session như 281–295.

### §3b. Lan 296 trên boot 1e9f2640 → 056eaa41
| Lan | Boot | Relaunch | Pids ps-xác-minh (marker-296/marker-cũ/b2watch/driver/watcher/sampler/autotrigger) | Mẫu đầu |
|---|---|---|---|---|
| 296 (1e9f2640) | 1e9f2640 (btime 23:35:08Z) | 23:37:55Z | 6890 / 6891 / 6892 / 6893 (driver, chết theo reboot) / 6894 (watcher, xong 23:55:41Z) / 6895 / 6896 | 23:37:55Z: main avail 1.114.140 / bal 4.410.360 / load1 2,95; live avail 1.116.840 |
| 296 (056eaa41) | 056eaa41 (btime 00:13:17Z) | 00:14:35Z append-only | 2251 / 2252 / 2253 / 2254 (driver boot mới, done 00:54:43Z) / — (watcher đã xong) / 2255 / 2256 | 00:14:35Z: main avail 957.920 / bal 4.851.456 / load1 5,90 |

- Boot lúc mở đợt: btime 23:35:08Z, boot_id `1e9f2640-91b8-4579-b140-72df87a49d6c` (43 s trước đợt mở 23:35:51Z, kiểm trực tiếp `uptime -s` + boot_id); 0 daemon T9 lúc mở (lan 295 đã chết/dừng).
- Gate-check trước relaunch đầu: CLEAR `|| exit 1` mọi đường marker (kit tạo 23:37:54Z, launch 23:37:55Z, FULL295 chạy xong 23:38Z — trước marker PRESENT đầu poll 23:41:35Z). **Reboot 00:13:17Z trùng giây GO: relaunch append-only 00:14:35Z (script/log đã có, chỉ thêm driver 056eaa41 gate CLEAR)**. Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung (ram-sampler/b2-spikes/marker-watch cũ).
- Khe mù đầu W296: 23:35:51Z–23:37:55Z = 124 s main/live; khe reboot 00:12:57Z (mẫu cuối 1e9f2640) → 00:14:35Z = 98 s.
- **RAM-min 296 LIVE (snapshot ~00:55Z): main min 453.532 @00:03:56Z (n=77) / live min 442.340 @23:56:55Z (n=77); CEILbal 0/0.** Số đóng băng thuộc T10-296/T9-297. Daemon còn chạy lúc kiểm cuối: 5 daemon (marker-296/marker-cũ/b2watch/sampler/autotrigger); watcher xong, cả hai driver kết thúc/chết theo boot.

## §4. FULL 295 — RAM-min / B2 #105 / live #113 / birefnet

Script `t9-296-full295.py` (END = 23:35:51Z cuối cửa W295, không phải FREEZE — bài học F-271-T9-2), output `t9-296-full295.out` ghi 23:38Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail main+live, B2 count 571, suppressed tổng 179).
- **RAM-min 295 ĐẦY ĐỦ-trên-quan-sát = 224.204 main @21:16:22Z / 177.332 live @21:25:19Z (124/125 mẫu, 20:38:19Z–22:42:10Z / 20:38:19Z–22:42:08Z; hai boot affda28f + 865e7e35)**. Main: mean 1.252.174,1, gateA 71/124, <512k 16 (bands [1,6,3,2,1,1,1,1]), <300k 2, maxavail 2.939.124 @22:17:08Z (46,72% GUARD), maxbal 6.443.824 (100% CEIL), **CEILbal 4**, load1max 17,77, maxgap 97 s. Live: mean 1.259.389,4, gateA 70/125, <512k 13 (bands [6,3,2,1,1]), <300k 2, maxavail 2.957.820 @22:17:08Z (47,01% GUARD), maxbal 6.443.824 (100%), **CEILbal 4**, load1max 18,12, maxgap 61 s. Min trên boot affda28f (main bal 4.986.196 = 77,38% CEIL, load1 4,05; live bal 4.836.244 = 75,05%, load1 1,51); min boot 865e7e35: main 637.832/live 642.992 ở mẫu cuối 22:42:10Z/22:42:08Z (đang leo xuống khi lan dừng — đuôi mù có thể thấp hơn). Pin/E-247 thuộc T5-296 phán.
- **KHÔNG KỶ LỤC** (live 177.332 cách kỷ lục live 156.960 là 20.372). Snapshot LIVE T9-295 (224.204/177.332 @~22:27Z) giữ nguyên tới cuối quan sát — không mẫu nào thấp hơn sau snapshot, nhưng đuôi mù 3.221 s không quan sát được.
- **Khoảng mù W295:** đầu mù 148 s main/live (20:35:51Z–20:38:19Z); khe reboot main 97 s (22:09:30Z→22:11:07Z; live có 1 mẫu nhãn affda28f @22:10:21Z — 42 s sau btime 865e7e35, khả năng boot_id cache trong autotrigger, giá trị vẫn tính trong cửa); đuôi mù 3.221 s main / 3.223 s live (22:42:10Z/22:42:08Z → 23:35:51Z, lan dừng ghi nguyên nhân chưa xác minh + reboot 23:35:08Z ở cuối đuôi). Tổng mù ~3.466 s/10.800 s main (~32,1%) — min chỉ trên mẫu quan sát được.
- **B2 #105 ĐẦY ĐỦ-trên-quan-sát = 571 spike** (đầu 20:38:19Z, cuối 22:32:41Z, load1max 18,18; affda28f 441 + 865e7e35 130; theo giờ 20:120/21:215/22:236; top chrome 269, hatch 72, WebKitWebProces 71, MainThread 65, python3 45, ffmpeg 23, apt-get 15, find 3, dpkg 3, exe 2, awk 1, stat 1, frontend 1, sum 571, ps-top 0). Theo cửa DECODE-295: S1 19, G1 10, D 214; W1-295: 0 cửa. GATE-SUPPRESSED đợt 295: +0 (tổng GIỮ 179). Lưu ý: 0 spike ghi 22:32:41Z–22:42Z khi b2watch còn sống; sau đó mù tới cuối cửa.
- **Live #113 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (125 mẫu, maxavail 2.957.820 = 47,01% GUARD, 0 chạm GUARD; **tổng 12.223 + 125 = 12.348**). **Birefnet 295 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot 865e7e35 (#298) = 0 (2/3) UNDETERMINED FINAL ngoài set.** Relaunch **0 @22:11:25Z**, mid **0 @22:36:31Z** (headroom 30.000/64.256 cả hai), close epoch 22:51:17Z không có điểm — driver chết cùng lan ~22:42Z, boot chết 23:35:08Z, không backfill được.
- **ENOSPC boot 1e9f2640 = 0 (1/3) UNDETERMINED.** Driver tạo + launch 23:37:55Z gate CLEAR, relaunch **0 @23:37:59Z** (headroom 30.000, ceiling 64.256); mid epoch 00:02:55Z rơi trong DECODE nên driver defer, boot chết 00:13:17Z trước khi gate mở — 0 probe ghi trong cửa DECODE/W1, mid/close không có.
- **ENOSPC boot 056eaa41 = 0 (3/3) ĐÃ ĐÓNG.** Driver tạo + launch 00:14:35Z gate CLEAR (sau reboot 00:13:17Z), relaunch **0 @00:14:38Z**, mid **0 @00:39:42Z**, close **0 @00:54:43Z**, driver done @00:54:43Z (headroom 30.000/64.256 cả ba).
- **ENOSPC boot affda28f (#297) = 0 (3/3) ĐÃ ĐÓNG** (parent §14.2(e)-295). Neo giữ nguyên theo §14.2(e)-295: set 0 (3/3) #249/#251/#252/#253/#256/#260/#262/#263/#266/#267/#269/#270/#271/#274/#275/#278/#279/#280/#282/#283/#285/#287/#288/#290/#292/#293/#296/#297 + boot 056eaa41 = 0 (3/3) ĐÃ ĐÓNG vào set (số thứ tự parent/T2 phán); #298 + boot 1e9f2640 UNDETERMINED ngoài set; UNDETERMINED/NO DATA cũ ngoài set như (e)-295.
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + test `gate_clear` hàm thật TRUE trước launch đầu. Driver gate loop rounds 296..270 + mọi đường -ACTIVE/-MEASURING (không adapt chuỗi).

## §6. DECODE-296 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 23:41:35Z, PRESENT cuối 00:12:58Z (95 poll), CLEAR 00:13:18Z; driver P3: đặt marker 23:44:50Z, **GO 00:13:17Z** (long/a/b/c/d att1 một boot 1e9f2640). S1/G1/D chi tiết thuộc P3-296 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script + full295.out 23:37–23:38Z, gate CLEAR từng lần `|| exit 1` mọi đường marker) hoặc sau GO (driver 056eaa41 00:14:35Z, LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER296-ON 23:55:41Z (thiết bị đo, caveat 0 F như SAMPLER295-ON). Driver 1e9f2640 mid defer trong cửa, 0 probe ghi trong cửa.
- Phân tích FULL295 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-296 — chưa mở lúc nộp, T9 0 ghi tay
- W1-ACTIVE: 0 poll PRESENT tính tới ~00:56Z (marker-watch-296). T9 không ghi tay lần nào trong cửa nào (LIMITS này viết gate CLEAR `|| exit 1`).
- Hệ quả phía T9: b2watch sống, 0 suppressed mới, tổng suppressed GIỮ **179**. Nếu W1 mở sau nộp, suppressed thuộc T9-297 đếm; chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (cuối cửa W295) | 23:35:08Z 13/12 | 865e7e35 → 1e9f2640 | 865e7e35: 5.129 s (22:09:39Z→23:35:08Z) | 43 s trước đợt 296 mở; lan 295 đã dừng ghi từ 22:42:10Z; 0 daemon lúc đợt 296 mở |
| (trùng giây GO-296) | 00:13:17Z 14/12 | 1e9f2640 → 056eaa41 | 1e9f2640: 2.289 s (23:35:08Z→00:13:17Z) | d OK + GO + btime cùng giây 00:13:17Z; lan relaunch append-only 00:14:35Z; watcher đã xong, cờ đã tạo trước reboot |
- Không reboot nào khác tính tới lúc nộp (boot kiểm trực tiếp mỗi lần kiểm). Nguyên nhân chưa xác minh được (journal volatile). Số thứ tự parent/T2 phán.

## §9. F tự báo + đính chính
- **(1) Lan 295 dừng ghi 22:42:10Z không rõ nguyên nhân** (lần hai liên tiếp sau lan 294 dừng 19:19:29Z) làm đuôi W295 mù ~32,1% cửa + mất điểm close ENOSPC #298 — cơ chế giữ lan hiện tại chỉ relaunch ở đầu đợt kế tiếp hoặc khi T9 còn sống trong đợt; lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng (đề xuất §9-286..295 chưa được giao lane). Đợt này T9 còn sống khi reboot 00:13:17Z nên relaunch được trong 78 s — khác biệt duy nhất là T9 chưa nộp.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh ghi; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-297
- **FULL 296** với cửa W296 = [23:35:51Z 13/12, 02:35:51Z 14/12): RAM-min/B2 #106/live #114 (base live 12.348); đầu mù 124 s main/live + khe reboot 98 s; snapshot LIVE ~00:55Z: RAM-min main 453.532 @00:03:56Z (n=77)/live 442.340 @23:56:55Z (n=77), CEILbal 0/0, B2 258 (cuối 00:48:20Z); W1-296 chưa mở lúc T9-296 nộp, suppressed +0 tổng GIỮ 179 tính tới nộp.
- **ENOSPC boot 865e7e35 (#298) = 0 (2/3) UNDETERMINED; boot 1e9f2640 = 0 (1/3) UNDETERMINED; boot 056eaa41 = 0 (3/3) ĐÃ ĐÓNG; neo cũ giữ (§5).** Boot mới ở 297 cần driver mới khi gate CLEAR.
- **Daemon lan 296 đang chạy trên boot 056eaa41** (5 daemon; watcher xong, driver 056eaa41 done, driver 1e9f2640 chết theo boot); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 297: MỘT watcher duy nhất** (T9 sở hữu như 275–296; P3 không chạy watcher riêng — phối hợp giữ nguyên, kiểm process/log P3 lúc mở).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND296_T9_LIMITS.md` — viết sau GO + sau driver 056eaa41 close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round296-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-296 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
