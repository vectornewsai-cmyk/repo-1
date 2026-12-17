# PHASE9_ROUND297_T9_LIMITS.md — T9-297 (sampler / daemon / ENOSPC / FULL 296 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-297)

- **FULL 296: RAM-min ĐẦY ĐỦ-trên-quan-sát = 324.640 main / 329.184 live (101/101 mẫu); B2 #106 ĐẦY ĐỦ-trên-quan-sát = 258; live #114 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT, tổng 12.449; birefnet 296 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 6/6.** Cửa W296 = [23:35:51Z 13/12, 02:35:51Z 14/12). KHÔNG KỶ LỤC. **Mù ~44,9% cửa: đầu 124 s + khe reboot 98 s + đuôi main 4.632 s/live 4.635 s vì lan chết theo reboot #120 01:18:54Z (boot 056eaa41 → 223f5341) và KHÔNG AI relaunch trên boot 223f5341 suốt đời nó (4.562 s) — lỗ hổng sở hữu relaunch-sau-khi-T9-nộp tái hiện lần ba (295 dừng ghi khi boot sống, 296 chết reboot sau nộp)** — mẫu cuối main 01:18:39Z/live 01:18:36Z/marker-watch-296 cuối 01:19:20Z, B2 spike cuối 00:48:20Z; reboot nữa 02:34:56Z sang boot 428fff07 (55 s trước đợt 297 mở) trong đuôi mù.
- **W1-296: 0 CỬA cả đợt (parent §14.2(o)-296), suppressed +0, tổng GIỮ 179.** b2watch sống tới reboot 01:18:54Z, 0 dòng GATE-SUPPRESSED mới (11 dòng toàn log, tổng awk = 179 khớp).
- **Sampler v2 297: CHẠY, chuỗi BẬT 30 → 31 đề xuất — MỘT watcher duy nhất (T9 sở hữu; 0 process watcher P3, không có `round297-p3/early-rate297.log` dù kit P3 có bản sao script).** Early-rate 12/20 = 60,0% (a 5/8 + long 7/12); cờ `SAMPLER297-ON` tạo 02:55:33Z sau normal-a OK 02:55:23Z.
- **Daemon lan 297 relaunch trên boot sống 428fff07 (btime 02:34:56Z, 55 s trước đợt mở) lúc 02:37:32Z gate CLEAR + lan-guard giữ lan sau nộp (cơ chế §3b); ĐANG CHẠY lúc nộp.** Số thứ tự boot/reboot parent/T2 phán (#301 = 223f5341 theo §14.2(b)-296; 428fff07 khả năng #302/reboot #121).
- **ENOSPC: boot 428fff07 = 0 (3/3) ĐÃ ĐÓNG (relaunch 0 @02:37:34Z, mid 0 @03:13:37Z sau DEFERRED 11x trong DECODE, close 0 @03:17:45Z, driver done @03:17:45Z); boot 223f5341 (#301) = NO DATA ứng viên (không driver — lan chết 01:18:54Z, không relaunch cả đời boot); #300 = 0 (3/3) ĐÃ ĐÓNG, #299 = 0 (1/3) UNDETERMINED, #298 = 0 (2/3) UNDETERMINED FINAL (parent §14.2(e)-296).**
- **Gate b2watch 297: W1 CHƯA MỞ tính tới lúc nộp (~03:18Z, 0 poll W1-ACTIVE trong marker-watch-297), 0 suppressed mới, tổng suppressed GIỮ 179.** Nếu W1 mở sau khi T9 nộp, b2watch gated + lan-guard vẫn sống trên boot 428fff07.
- **DECODE-297: T9 0 file ghi tay trong cửa** (kit + FULL296 tạo 02:37Z trước marker PRESENT đầu poll 02:40:32Z; trong cửa chỉ daemon-append + cờ SAMPLER297-ON thiết bị đo + early-rate log watcher; driver mid defer trong cửa, 0 probe ghi trong cửa; GO 03:13:23Z).
- **F tự báo: không F ghi-trong-cửa/W1.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh; bash -n + py_compile + test `gate_clear` hàm thật TRUE trước launch đầu.
- **BẢN NỘP SAU GO (03:13:23Z) + sau driver 428fff07 close (03:17:45Z), TRƯỚC FREEZE (04:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 30 → 31 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-297** (launch 02:37:32Z cùng lan 297, pid 3236; script `round297-t9/early-rate-watcher297.sh`, log ở kit T9, cờ ở `round297-p3/`). Kiểm trực tiếp: 0 process watcher của P3, không tồn tại `round297-p3/early-rate297.log` (kit P3 có bản sao `early-rate-watcher297.sh`/`early-rate297.py` nhưng không chạy) — một log watcher (kit T9), một lần tạo cờ. Watcher xong 02:55:33Z.
- **Early-rate 12/20 = 60,0% > 15% → CHẠY.** normal-a OK 02:55:23Z (driver-297.log); watcher chạy `early-rate297.py`: files 2 (long + a, trừ smoke), a 5/8, long 7/12 flush ≥ 6 s → 12/20 = 60,0% (neo 296: 14/20 = 70,0%). Cờ `SAMPLER297-ON` mtime 02:55:33Z, 0 B; watcher kiểm W1 (`has_w1` gồm round296/295/294-t4 + repo-1 + hidden_files + /tmp + round297-t4) trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 02:48:50Z, a OK 02:55:23Z, b OK 03:01:44Z, c OK 03:08:18Z, d OK + GO 03:13:23Z, một boot 428fff07. Số conc thuộc P3-297 phán.
- **DECODE-297:** marker-watch T9 PRESENT đầu poll 02:40:32Z (DECODE-MEASURING tại hidden_files + repo-1 + repo-1/hidden_files + /tmp), PRESENT cuối 03:13:15Z (99 poll PRESENT), CLEAR từ 03:13:35Z; driver P3 đặt marker 02:43:36Z, **GO 03:13:23Z** (driver kết thúc bình thường). S1/G1/D chi tiết thuộc P3-297 phán.
- **Chuỗi BẬT:** 296 là 30 → 297 là **31 đề xuất**. Postfix thuộc P2-297, (A) thuộc P3-297.

## §2. b2watch gate — W1-296 0 cửa suppressed +0; W1-297 chưa mở lúc nộp

- Gate trên lan 297 (`round297-t9/b2watch-gated-297.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + /tmp + round297..270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-296: 0 cửa cả đợt** (parent §14.2(o)-296: yên #160 0 attempt, marker không đặt lần nào); suppressed **+0, tổng GIỮ 179** — 0 dòng GATE-SUPPRESSED mới (11 dòng toàn log, tổng count awk = 179 khớp FULL296 analyzer). b2watch 296 sống tới reboot 01:18:54Z; đuôi cửa sau đó không quan sát được nhưng W1 không mở theo parent/T4.
- **W1-297: chưa mở tính tới ~03:18Z** (0 poll W1-ACTIVE), 0 suppressed mới, tổng GIỮ **179**. b2watch sống trên boot 428fff07 lúc nộp (pid 3234), lan-guard giữ.
- **B2 297 LIVE (snapshot ~03:18Z): 134 spike** từ 02:35:51Z, spike cuối 03:17:59Z. Số ĐẦY ĐỦ thuộc T9-298.

## §3. Daemon — lan 296 chết reboot #120 không relaunch; lan 297 + lan-guard

### §3a. Lan 296 chết 01:18:54Z, đuôi W296 mù
- Mẫu cuối main 01:18:39Z / live 01:18:36Z / marker-watch-296 cuối 01:19:20Z / B2 spike cuối 00:48:20Z (nhãn boot 056eaa41). Reboot #120 01:18:54Z sang boot 223f5341 (#301) giết lan sau khi 13/13 lane đã nộp; **boot 223f5341 sống 4.562 s (01:18:54Z→02:34:56Z) không một mẫu nào — không ai relaunch** (T9-296 đã nộp, lỗ hổng sở hữu relaunch-sau-khi-T9-nộp §9-286..296). Hệ quả FULL 296 đuôi mù 4.632/4.635 s (§4) + ENOSPC #301 NO DATA (§5). Reboot tiếp 02:34:56Z sang 428fff07, 55 s trước đợt 297 mở; 0 daemon T9 lúc mở đợt.

### §3b. Lan 297 trên boot 428fff07 + lan-guard giữ lan sau nộp
| Lan | Boot | Relaunch | Pids ps-xác-minh (marker-297/marker-cũ/b2watch/driver/watcher/sampler/autotrigger/lan-guard) | Mẫu đầu |
|---|---|---|---|---|
| 297 (428fff07) | 428fff07 (btime 02:34:56Z) | 02:37:32Z | 3232 / 3233 / 3234 / 3235 (driver, done 03:17:45Z) / 3236 (watcher, xong 02:55:33Z) / 3239 / 3240 / 3310 (lan-guard) | 02:37:32Z: main avail 1.018.928 / bal 4.873.636 / load1 4,74; live avail 1.007.328 |

- Boot lúc mở đợt: btime 02:34:56Z, boot_id `428fff07-6846-4a84-8cb0-b5ad27c3e683` (55 s trước đợt mở 02:35:51Z, kiểm trực tiếp `uptime -s` + boot_id); 0 daemon T9 lúc mở (lan 296 đã chết từ 01:18:54Z).
- Gate-check trước relaunch đầu: CLEAR `|| exit 1` mọi đường marker (kit tạo 02:37:19–02:37:24Z, launch 02:37:32Z, FULL296 chạy xong ~02:38Z — trước marker PRESENT đầu poll 02:40:32Z). Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung (ram-sampler/b2-spikes/marker-watch cũ).
- **Cơ chế giữ lan sau nộp (vá lỗ hổng 295/296): `round297-t9/lan-guard-297.sh` (pid 3310, setsid/nohup tách session, launch 02:37:35Z) — mỗi 30 s kiểm 5 daemon dài hạn (marker-297/marker-cũ/b2watch/sampler/autotrigger) bằng `pgrep -f` đường dẫn script; thiếu process nào thì relaunch setsid/nohup APPEND-ONLY vào log dùng chung (0 file mới, daemon-append là họ caveat 0 F kể cả trong DECODE/W1), ghi dòng RELAUNCH vào `lan-guard.log`.** Không guard watcher/driver (hữu hạn, đã xong). Guard + lan chạy tiếp sau `.done` của T9-297 trên cùng boot — lan dừng ghi khi boot còn sống (kiểu 295) sẽ được relaunch trong ≤30 s. Giới hạn thật: guard chết theo reboot cùng lan — sau reboot vẫn cần T9 đợt kế relaunch (không có cơ chế tự khởi động sau reboot trong phạm vi lane); nếu boot 428fff07 chết trước đợt 298 mở, đuôi W297 mù như W296.
- Khe mù đầu W297: 02:35:51Z–02:37:32Z = 101 s main/live.
- **RAM-min 297 LIVE (snapshot ~03:18Z): main min 424.024 @02:45:32Z (n=41) / live min 428.072 @02:45:32Z (n=41); CEILbal 0/0.** Số đóng băng thuộc T10-297/T9-298. Daemon còn chạy lúc kiểm cuối: 5 daemon + lan-guard; watcher xong, driver done.

## §4. FULL 296 — RAM-min / B2 #106 / live #114 / birefnet

Script `t9-297-full296.py` (END = 02:35:51Z cuối cửa W296, không phải FREEZE — bài học F-271-T9-2), output `t9-297-full296.out` ghi ~02:38Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail main+live, B2 count 258, suppressed tổng 179).
- **RAM-min 296 ĐẦY ĐỦ-trên-quan-sát = 324.640 main @01:07:38Z / 329.184 live @01:05:36Z (101/101 mẫu, 23:37:55Z–01:18:39Z / 23:37:55Z–01:18:36Z; hai boot 1e9f2640 + 056eaa41)**. Main: mean 1.186.969,8, gateA 56/101, <512k 13 (bands [1,8,3,1]), <300k 0, maxavail 2.985.404 @23:43:55Z (47,45% GUARD), maxbal 6.443.824 (100% CEIL), **CEILbal 6**, load1max 9,73, maxgap 98 s. Live: mean 1.177.492,7, gateA 55/101, <512k 14 (bands [1,1,8,3,1]), <300k 0, maxavail 2.984.444 @23:43:55Z (47,44% GUARD), maxbal 6.443.824 (100%), **CEILbal 6**, load1max 9,73, maxgap 99 s. Min trên boot 056eaa41 (cả hai bal = CEIL 100%, load1 main 0,32/live 0,09); min boot 1e9f2640: main 453.532 @00:03:56Z/live 442.340 @23:56:55Z. Pin/E-247 thuộc T5-297 phán.
- **KHÔNG KỶ LỤC** (live 329.184 cách kỷ lục live 156.960 là 172.224). Snapshot LIVE T9-296 (main 453.532/live 442.340 @~00:55Z) bị vượt sau reboot #119 — min thật trên quan sát thấp hơn snapshot.
- **Khoảng mù W296:** đầu mù 124 s main/live (23:35:51Z–23:37:55Z); khe reboot main 98 s/live 99 s (00:12:57Z/00:12:56Z→00:14:35Z); đuôi mù 4.632 s main / 4.635 s live (01:18:39Z/01:18:36Z → 02:35:51Z, lan chết reboot #120 01:18:54Z + không relaunch trên boot 223f5341 + reboot 02:34:56Z ở cuối đuôi). Tổng mù ~4.854 s/10.800 s main (~44,9%) — min chỉ trên mẫu quan sát được.
- **B2 #106 ĐẦY ĐỦ-trên-quan-sát = 258 spike** (đầu 23:41:05Z, cuối 00:48:20Z, load1max 10,67; 1e9f2640 107 + 056eaa41 151; theo giờ 23:82/00:176; top chrome 124, MainThread 49, python3 26, ffmpeg 20, WebKitWebProces 20, hatch 17, find 1, apt-get 1, sum 258, ps-top 0). Theo cửa DECODE-296 (parent §14.2(n)-296): S1 26, G1 2, D 76; W1-296: 0 cửa. GATE-SUPPRESSED đợt 296: +0 (tổng GIỮ 179). Lưu ý: 0 spike ghi 00:48:20Z–01:18:54Z khi b2watch còn sống; sau đó mù tới cuối cửa.
- **Live #114 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (101 mẫu, maxavail 2.984.444 = 47,44% GUARD, 0 chạm GUARD; **tổng 12.348 + 101 = 12.449**). **Birefnet 296 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot 428fff07 (khả năng #302) = 0 (3/3) ĐÃ ĐÓNG.** Driver tạo + launch 02:37:32Z gate CLEAR, relaunch **0 @02:37:34Z**, mid **0 @03:13:37Z** (epoch 03:02:32Z rơi trong DECODE, DEFERRED 11x, gate-clear 03:13:35Z sau GO — 0 probe ghi trong cửa), close **0 @03:17:45Z**, driver done @03:17:45Z (headroom 30.000/64.256 cả ba).
- **ENOSPC boot 223f5341 (#301) = NO DATA ứng viên** — không driver nào chạy trên boot này (lan chết 01:18:54Z, không relaunch cả đời boot 4.562 s), boot đã chết 02:34:56Z, không backfill được. Parent/T2 phán vào set NO DATA hay không.
- **ENOSPC neo cũ (parent §14.2(e)-296):** set 0 (3/3) #249/#251/#252/#253/#256/#260/#262/#263/#266/#267/#269/#270/#271/#274/#275/#278/#279/#280/#282/#283/#285/#287/#288/#290/#292/#293/#296/#297/#300 + boot 428fff07 = 0 (3/3) ĐÃ ĐÓNG vào set (số thứ tự parent/T2 phán); #298/#299 UNDETERMINED ngoài set; NO DATA cũ ngoài set như (e)-296.
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + test `gate_clear` hàm thật TRUE trước launch đầu. Driver gate loop rounds 297..270 + mọi đường -ACTIVE/-MEASURING (không adapt chuỗi).

## §6. DECODE-297 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 02:40:32Z, PRESENT cuối 03:13:15Z (99 poll), CLEAR 03:13:35Z; driver P3: đặt marker 02:43:36Z, **GO 03:13:23Z** (long/a/b/c/d att1 một boot 428fff07). S1/G1/D chi tiết thuộc P3-297 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script + full296.out 02:37–02:38Z, gate CLEAR từng lần `|| exit 1` mọi đường marker) hoặc sau GO (LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER297-ON 02:55:33Z (thiết bị đo, caveat 0 F như SAMPLER296-ON). Driver mid defer trong cửa, 0 probe ghi trong cửa.
- Phân tích FULL296 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-297 — chưa mở lúc nộp, T9 0 ghi tay
- W1-ACTIVE: 0 poll PRESENT tính tới ~03:18Z (marker-watch-297). T9 không ghi tay lần nào trong cửa nào (LIMITS này viết gate CLEAR `|| exit 1`).
- Hệ quả phía T9: b2watch sống + lan-guard giữ, 0 suppressed mới, tổng suppressed GIỮ **179**. Nếu W1 mở sau nộp, suppressed thuộc T9-298 đếm; chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (#120, đuôi W296) | 01:18:54Z 14/12 | 056eaa41 → 223f5341 | 056eaa41: 3.937 s (00:13:17Z→01:18:54Z) | sau khi 13/13 lane 296 nộp, giữa lúc T10 viết aggregate; lan chết, không relaunch trên 223f5341 |
| (cuối đuôi W296) | 02:34:56Z 14/12 | 223f5341 → 428fff07 | 223f5341: 4.562 s (01:18:54Z→02:34:56Z) | 55 s trước đợt 297 mở; 0 daemon lúc đợt 297 mở; ENOSPC #301 NO DATA ứng viên |
- Không reboot nào khác tính tới lúc nộp (boot kiểm trực tiếp mỗi lần kiểm). Nguyên nhân chưa xác minh được (journal volatile). Số thứ tự parent/T2 phán.

## §9. F tự báo + đính chính
- **(1) Đuôi W296 mù ~44,9% cửa** (lan chết reboot #120 sau khi T9-296 nộp + không relaunch trên boot 223f5341) + ENOSPC #301 NO DATA — lỗ hổng sở hữu relaunch-sau-khi-T9-nộp tái hiện lần ba. Vá đợt này: lan-guard-297 giữ 5 daemon dài hạn trên cùng boot sau khi T9-297 nộp (§3b); giới hạn còn lại là reboot (guard chết theo boot).
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh ghi; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-298
- **FULL 297** với cửa W297 = [02:35:51Z, 05:35:51Z) 14/12: RAM-min/B2 #107/live #115 (base live 12.449); đầu mù 101 s main/live; snapshot LIVE ~03:18Z: RAM-min main 424.024 @02:45:32Z (n=41)/live 428.072 @02:45:32Z (n=41), CEILbal 0/0, B2 134 (cuối 03:17:59Z); W1-297 chưa mở lúc T9-297 nộp, suppressed +0 tổng GIỮ 179 tính tới nộp. Kiểm `lan-guard.log` xem có RELAUNCH nào sau nộp không.
- **ENOSPC boot 428fff07 = 0 (3/3) ĐÃ ĐÓNG; boot 223f5341 (#301) NO DATA ứng viên; neo cũ giữ (§5).** Boot mới ở 298 cần driver mới khi gate CLEAR.
- **Daemon lan 297 + lan-guard đang chạy trên boot 428fff07** (5 daemon + guard; watcher xong, driver done); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 298: MỘT watcher duy nhất** (T9 sở hữu như 275–297; P3 không chạy watcher riêng — phối hợp giữ nguyên, kiểm process/log P3 lúc mở).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND297_T9_LIMITS.md` — viết sau GO + sau driver 428fff07 close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round297-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-297 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
