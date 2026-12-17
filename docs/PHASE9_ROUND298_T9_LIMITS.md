# PHASE9_ROUND298_T9_LIMITS.md — T9-298 (sampler / daemon / ENOSPC / FULL 297 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-298)

- **FULL 297: RAM-min ĐẦY ĐỦ-trên-quan-sát = 159.612 main / 171.336 live (92/92 mẫu); B2 #107 ĐẦY ĐỦ-trên-quan-sát = 292; live #115 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT, tổng 12.541; birefnet 297 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 0/0.** Cửa W297 = [02:35:51Z, 05:35:51Z) 14/12. KHÔNG KỶ LỤC live (171.336 cách kỷ lục live 156.960 là 14.376). **Mù ~49,4% cửa: đầu 101 s + đuôi main 5.233 s/live 5.238 s vì lan 297 DỪNG GHI ~04:08Z khi boot 428fff07 còn sống tới 07:31:52Z và lan-guard-297 KHÔNG relaunch lần nào (log chỉ có dòng start 02:37:35Z, 0 RELAUNCH)** — mẫu cuối main 04:08:38Z/live 04:08:33Z/marker-watch-297 cuối 04:08:43Z, marker-watch cũ dừng sớm hơn 03:17:54Z cũng không được relaunch, B2 spike cuối 03:54:58Z. Cơ chế lan-guard vá lỗ hổng 295/296 đã THẤT BẠI đợt đầu tiên nó phải hoạt động (guard chết cùng lúc với lan hoặc không phát hiện được — nguyên nhân chưa xác minh được).
- **W1-297: 0 CỬA cả đợt (parent §14.2(o)-297), suppressed +0, tổng GIỮ 179.** 0 dòng GATE-SUPPRESSED mới (11 dòng toàn log, tổng awk = 179 khớp FULL297 analyzer).
- **Sampler v2 298: CHẠY, chuỗi BẬT 31 → 32 đề xuất — MỘT watcher duy nhất (T9 sở hữu; 0 process watcher P3, không có `round298-p3/early-rate298.log` dù kit P3 có bản sao script).** Early-rate 13/19 = 68,4% (a 5/7 + long 8/12); cờ `SAMPLER298-ON` tạo 08:57:41Z sau normal-a OK 08:57:33Z.
- **Daemon lan 298 relaunch trên boot sống a9b2b1fe (btime 08:35:08Z, 43 s trước đợt mở 08:35:51Z) lúc 08:37:40Z gate CLEAR + lan-guard-298 giữ lan sau nộp; ĐANG CHẠY lúc nộp.** Hai reboot từ lúc T9-297 nộp: #122 07:31:52Z sang ae1de9bb (#303, parent §14.2(b)-297) và reboot tiếp 08:35:08Z sang a9b2b1fe (khả năng #304/reboot #123, parent/T2 phán) — boot ae1de9bb sống 3.796 s không một mẫu nào (không ai relaunch), đuôi W297 + toàn bộ khoảng 04:08Z–08:37:40Z mù.
- **ENOSPC: boot a9b2b1fe = 0 (3/3) ĐÃ ĐÓNG (relaunch 0 @08:37:42Z, mid 0 @09:15:45Z sau DEFERRED 13x trong DECODE, close 0 @09:17:50Z, driver done @09:17:50Z); boot ae1de9bb (#303) = NO DATA ứng viên (không driver — không relaunch cả đời boot); #302 = 0 (3/3) ĐÃ ĐÓNG (parent §14.2(e)-297).**
- **Gate b2watch 298: W1 CHƯA MỞ tính tới lúc nộp (~09:18Z, 0 poll W1-ACTIVE trong marker-watch-298), 0 suppressed mới, tổng suppressed GIỮ 179.** Nếu W1 mở sau khi T9 nộp, b2watch gated + lan-guard vẫn sống trên boot a9b2b1fe.
- **DECODE-298: T9 0 file ghi tay trong cửa** (kit + FULL297 tạo 08:37–08:38Z trước marker PRESENT đầu poll 08:41:40Z; trong cửa chỉ daemon-append + cờ SAMPLER298-ON thiết bị đo + early-rate log watcher; driver mid defer trong cửa, 0 probe ghi trong cửa; GO 09:15:27Z).
- **F tự báo: không F ghi-trong-cửa/W1.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh; bash -n + py_compile + test `gate_clear` hàm thật TRUE trước launch đầu.
- **BẢN NỘP SAU GO (09:15:27Z) + sau driver a9b2b1fe close (09:17:50Z), TRƯỚC FREEZE (10:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 31 → 32 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-298** (launch 08:37:40Z cùng lan 298, pid 6056; script `round298-t9/early-rate-watcher298.sh`, log ở kit T9, cờ ở `round298-p3/`). Kiểm trực tiếp: 0 process watcher của P3, không tồn tại `round298-p3/early-rate298.log` (kit P3 có bản sao `early-rate-watcher298.sh`/`early-rate298.py` nhưng không chạy) — một log watcher (kit T9), một lần tạo cờ. Watcher xong 08:57:41Z.
- **Early-rate 13/19 = 68,4% > 15% → CHẠY.** normal-a OK 08:57:33Z (driver-298.log); watcher chạy `early-rate298.py`: files 2 (long + a, trừ smoke), a 5/7, long 8/12 flush ≥ 6 s → 13/19 = 68,4% (neo 297: 12/20 = 60,0%). Cờ `SAMPLER298-ON` mtime 08:57:41Z, 0 B; watcher kiểm W1 (`has_w1` gồm round297/296/294-t4 + repo-1 + hidden_files + /tmp + round298-t4) trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 08:49:46Z, a OK 08:57:33Z, b OK 09:03:50Z, c OK 09:08:53Z, d OK + GO 09:15:27Z, một boot a9b2b1fe. Số conc thuộc P3-298 phán.
- **DECODE-298:** marker-watch T9 PRESENT đầu poll 08:41:40Z (DECODE-MEASURING tại hidden_files + repo-1 + repo-1/hidden_files + /tmp), PRESENT cuối 09:15:25Z (102 poll PRESENT), CLEAR từ 09:15:45Z; driver P3 đặt marker 08:44:33Z, **GO 09:15:27Z** (driver kết thúc bình thường). S1/G1/D chi tiết thuộc P3-298 phán.
- **Chuỗi BẬT:** 297 là 31 → 298 là **32 đề xuất**. Postfix thuộc P2-298, (A) thuộc P3-298.

## §2. b2watch gate — W1-297 0 cửa suppressed +0; W1-298 chưa mở lúc nộp

- Gate trên lan 298 (`round298-t9/b2watch-gated-298.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + /tmp + round298..270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-297: 0 cửa cả đợt** (parent §14.2(o)-297: yên #161 0 attempt, marker không đặt lần nào); suppressed **+0, tổng GIỮ 179** — 0 dòng GATE-SUPPRESSED mới (11 dòng toàn log, tổng count awk = 179 khớp FULL297 analyzer). b2watch 297 dừng ghi spike cuối 03:54:58Z, lan dừng ~04:08Z; đuôi cửa sau đó không quan sát được nhưng W1 không mở theo parent/T4.
- **W1-298: chưa mở tính tới ~09:18Z** (0 poll W1-ACTIVE), 0 suppressed mới, tổng GIỮ **179**. b2watch sống trên boot a9b2b1fe lúc nộp (pid 6054), lan-guard giữ.
- **B2 298 LIVE (snapshot ~09:18Z): 1 spike** từ 08:35:51Z (@08:37:40Z load1=7,02 lúc relaunch, top dpkg/apt-get — load1 không chạm lại ≥3,0 sau đó tính tới snapshot). Số ĐẦY ĐỦ thuộc T9-299.

## §3. Daemon — lan 297 dừng 04:08Z lan-guard không relaunch; lan 298 + lan-guard

### §3a. Lan 297 dừng ghi ~04:08Z, đuôi W297 mù ~49,4%
- Mẫu cuối main 04:08:38Z / live 04:08:33Z / marker-watch-297 cuối 04:08:43Z / marker-watch cũ cuối 03:17:54Z / B2 spike cuối 03:54:58Z (nhãn boot 428fff07). Boot 428fff07 sống tiếp tới 07:31:52Z (reboot #122) — **lan dừng khi boot còn sống ~3,4 giờ và lan-guard-297 không relaunch lần nào** (`lan-guard.log` chỉ 1 dòng start 02:37:35Z; cả marker-watch cũ dừng 03:17:54Z cũng không được relaunch trong ~50 phút trước khi phần còn lại của lan dừng). Nguyên nhân chưa xác minh được (guard chết cùng lan, hoặc pgrep không phát hiện process thiếu — không có bằng chứng phân biệt trên đĩa). Hệ quả FULL 297 đuôi mù 5.233/5.238 s (§4). Reboot #122 07:31:52Z sang ae1de9bb (#303, sống 3.796 s, 0 mẫu — không ai relaunch), reboot tiếp 08:35:08Z sang a9b2b1fe, 43 s trước đợt 298 mở; 0 daemon T9 lúc mở đợt.

### §3b. Lan 298 trên boot a9b2b1fe + lan-guard giữ lan sau nộp
| Lan | Boot | Relaunch | Pids ps-xác-minh (marker-298/marker-cũ/b2watch/driver/watcher/sampler/autotrigger/lan-guard) | Mẫu đầu |
|---|---|---|---|---|
| 298 (a9b2b1fe) | a9b2b1fe (btime 08:35:08Z) | 08:37:40Z | 6052 / 6053 / 6054 / 6055 (driver, done 09:17:50Z) / 6056 (watcher, xong 08:57:41Z) / 6060 / 6059 / 6253 (lan-guard) | 08:37:40Z: main avail 1.413.824 / bal 5.225.712 / load1 7,02; live avail 1.429.540 |

- Boot lúc mở đợt: btime 08:35:08Z, boot_id `a9b2b1fe-e5a0-4c53-ad95-ecc8b39d8883` (43 s trước đợt mở 08:35:51Z, kiểm trực tiếp `uptime -s` + boot_id); 0 daemon T9 lúc mở (lan 297 đã dừng từ ~04:08Z).
- Gate-check trước relaunch đầu: CLEAR `|| exit 1` mọi đường marker (kit tạo 08:37:33Z, launch 08:37:40Z, FULL297 chạy xong ~08:38Z — trước marker PRESENT đầu poll 08:41:40Z). Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung (ram-sampler/b2-spikes/marker-watch cũ).
- **Cơ chế giữ lan sau nộp: `round298-t9/lan-guard-298.sh` (pid 6253, setsid/nohup tách session, launch 08:37:43Z) — mỗi 30 s kiểm 5 daemon dài hạn (marker-298/marker-cũ/b2watch/sampler/autotrigger) bằng `pgrep -f` đường dẫn script; thiếu process nào thì relaunch setsid/nohup APPEND-ONLY vào log dùng chung (0 file mới, daemon-append là họ caveat 0 F kể cả trong DECODE/W1), ghi dòng RELAUNCH vào `lan-guard.log`.** Không guard watcher/driver (hữu hạn, đã xong). **Giới hạn thật đã lộ ở đợt 297: lan-guard-297 không relaunch lần nào khi lan dừng ~04:08Z trên boot còn sống — cơ chế này KHÔNG đảm bảo đuôi cửa được quan sát; guard cũng chết theo reboot cùng lan.** Nếu boot a9b2b1fe chết hoặc lan dừng trước đợt 299 mở, đuôi W298 mù như W297.
- Khe mù đầu W298: 08:35:51Z–08:37:40Z = 109 s main/live.
- **RAM-min 298 LIVE (snapshot ~09:18Z): main min 269.532 @08:55:41Z (n=41) / live min 372.060 @09:12:41Z (n=41); CEILbal 0/0.** Số đóng băng thuộc T10-298/T9-299. Daemon còn chạy lúc kiểm cuối: 5 daemon + lan-guard; watcher xong, driver done.

## §4. FULL 297 — RAM-min / B2 #107 / live #115 / birefnet

Script `t9-298-full297.py` (END = 05:35:51Z cuối cửa W297, không phải FREEZE — bài học F-271-T9-2), output `t9-298-full297.out` ghi ~08:38Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail main+live, B2 count 292, suppressed tổng 179).
- **RAM-min 297 ĐẦY ĐỦ-trên-quan-sát = 159.612 main @04:02:38Z / 171.336 live @04:02:33Z (92/92 mẫu, 02:37:32Z–04:08:38Z / 02:37:32Z–04:08:33Z; một boot 428fff07)**. Main: mean 1.274.131,0, gateA 56/92, <512k 5 (bands [1,1,3]), <300k 1, maxavail 2.799.636 @02:54:33Z (44,50% GUARD), maxbal 5.785.448 (89,78% CEIL), **CEILbal 0**, load1max 13,18, maxgap 61 s. Live: mean 1.270.957,7, gateA 52/92, <512k 6 (bands [1,1,1,3]), <300k 1, maxavail 2.799.352 @02:54:32Z (44,49% GUARD), maxbal 5.785.448 (89,78%), **CEILbal 0**, load1max 13,18, maxgap 61 s. Min main bal 5.182.408 (80,42% CEIL, load1 0,98); min live bal 5.247.944 (81,44%, load1 0,89). Pin/E-247 thuộc T5-298 phán.
- **KHÔNG KỶ LỤC** (live 171.336 cách kỷ lục live 156.960 là 14.376). Snapshot LIVE T9-297 (main 424.024/live 428.072 @~03:18Z) bị vượt xa sau đó — min thật trên quan sát thấp hơn nhiều, ở 04:02Z ngay trước khi lan dừng.
- **Khoảng mù W297:** đầu mù 101 s main/live (02:35:51Z–02:37:32Z); đuôi mù 5.233 s main / 5.238 s live (04:08:38Z/04:08:33Z → 05:35:51Z, lan dừng ~04:08Z trên boot còn sống, lan-guard không relaunch). Tổng mù ~5.334 s/10.800 s main (~49,4%) — min chỉ trên mẫu quan sát được, gần nửa cửa không quan sát.
- **B2 #107 ĐẦY ĐỦ-trên-quan-sát = 292 spike** (đầu 02:37:32Z, cuối 03:54:58Z, load1max 13,69; một boot 428fff07; theo giờ 02:84/03:208; top chrome 174, WebKitWebProces 48, MainThread 28, hatch 17, ffmpeg 12, privsep-test-fu 6, python3 5, find 1, apt-get 1, sum 292, ps-top 0). Theo cửa DECODE-297 (parent §14.2(n)-297): S1 0, G1 0, D 110; W1-297: 0 cửa. GATE-SUPPRESSED đợt 297: +0 (tổng GIỮ 179). Lưu ý: 0 spike ghi sau 03:54:58Z — b2watch còn sống ít nhất tới ~04:08Z theo các log khác, sau đó mù tới cuối cửa.
- **Live #115 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (92 mẫu, maxavail 2.799.352 = 44,49% GUARD, 0 chạm GUARD; **tổng 12.449 + 92 = 12.541**). **Birefnet 297 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot a9b2b1fe (khả năng #304) = 0 (3/3) ĐÃ ĐÓNG.** Driver tạo + launch 08:37:40Z gate CLEAR, relaunch **0 @08:37:42Z**, mid **0 @09:15:45Z** (epoch 09:02:40Z rơi trong DECODE, DEFERRED 13x, gate-clear 09:15:43Z sau GO — 0 probe ghi trong cửa), close **0 @09:17:50Z**, driver done @09:17:50Z (headroom 30.000/64.256 cả ba).
- **ENOSPC boot ae1de9bb (#303) = NO DATA ứng viên** — không driver nào chạy trên boot này (không relaunch cả đời boot 3.796 s, 07:31:52Z–08:35:08Z), boot đã chết, không backfill được. Parent/T2 phán vào set NO DATA hay không.
- **ENOSPC neo cũ (parent §14.2(e)-297):** set 0 (3/3) #249/#251/#252/#253/#256/#260/#262/#263/#266/#267/#269/#270/#271/#274/#275/#278/#279/#280/#282/#283/#285/#287/#288/#290/#292/#293/#296/#297/#300/#302 + boot a9b2b1fe = 0 (3/3) ĐÃ ĐÓNG vào set (số thứ tự parent/T2 phán); #298/#299 UNDETERMINED ngoài set; NO DATA cũ ngoài set như (e)-297, cộng #303 ứng viên.
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + test `gate_clear` hàm thật TRUE trước launch đầu. Driver gate loop rounds 298..270 + mọi đường -ACTIVE/-MEASURING (không adapt chuỗi).

## §6. DECODE-298 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 08:41:40Z, PRESENT cuối 09:15:25Z (102 poll), CLEAR 09:15:45Z; driver P3: đặt marker 08:44:33Z, **GO 09:15:27Z** (long/a/b/c/d att1 một boot a9b2b1fe). S1/G1/D chi tiết thuộc P3-298 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script + full297.out 08:37–08:38Z, gate CLEAR từng lần `|| exit 1` mọi đường marker) hoặc sau GO (LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER298-ON 08:57:41Z (thiết bị đo, caveat 0 F như SAMPLER297-ON). Driver mid defer trong cửa, 0 probe ghi trong cửa.
- Phân tích FULL297 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-298 — chưa mở lúc nộp, T9 0 ghi tay
- W1-ACTIVE: 0 poll PRESENT tính tới ~09:18Z (marker-watch-298). T9 không ghi tay lần nào trong cửa nào (LIMITS này viết gate CLEAR `|| exit 1`).
- Hệ quả phía T9: b2watch sống + lan-guard giữ, 0 suppressed mới, tổng suppressed GIỮ **179**. Nếu W1 mở sau nộp, suppressed thuộc T9-299 đếm; chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (#122, sau hạn cứng 297) | 07:31:52Z 14/12 | 428fff07 → ae1de9bb | 428fff07: 17.816 s (02:34:56Z→07:31:52Z) | parent §14.2(b)-297 đã phán THẬT; lan đã dừng từ ~04:08Z trước reboot này |
| (khả năng #123, trước đợt 298) | 08:35:08Z 14/12 | ae1de9bb → a9b2b1fe | ae1de9bb: 3.796 s (07:31:52Z→08:35:08Z) | 43 s trước đợt 298 mở; 0 mẫu/0 daemon trên ae1de9bb; ENOSPC #303 NO DATA ứng viên |
- Không reboot nào khác tính tới lúc nộp (boot kiểm trực tiếp mỗi lần kiểm). Nguyên nhân chưa xác minh được (journal volatile). Số thứ tự parent/T2 phán.

## §9. F tự báo + đính chính
- **(1) Đuôi W297 mù ~49,4% cửa** (lan dừng ~04:08Z trên boot còn sống + lan-guard-297 0 RELAUNCH + không relaunch trên boot ae1de9bb) + ENOSPC #303 NO DATA ứng viên — cơ chế lan-guard vá lỗ hổng 295/296 thất bại ngay đợt đầu phải hoạt động; lỗ hổng sở hữu relaunch-sau-khi-T9-nộp tái hiện lần bốn, lần này ngay cả khi đã có guard. Lan-guard-298 vẫn launch theo giao thức cũ nhưng không còn được coi là đảm bảo quan sát đuôi cửa.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh ghi; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-299
- **FULL 298** với cửa W298 = [08:35:51Z, 11:35:51Z) 14/12: RAM-min/B2 #108/live #116 (base live 12.541); đầu mù 109 s main/live; snapshot LIVE ~09:18Z: RAM-min main 269.532 @08:55:41Z (n=41)/live 372.060 @09:12:41Z (n=41), CEILbal 0/0, B2 1 (@08:37:40Z); W1-298 chưa mở lúc T9-298 nộp, suppressed +0 tổng GIỮ 179 tính tới nộp. Kiểm `lan-guard.log` xem có RELAUNCH nào sau nộp không — đợt 297 guard 0 RELAUNCH khi lan dừng, đừng tin guard.
- **ENOSPC boot a9b2b1fe = 0 (3/3) ĐÃ ĐÓNG; boot ae1de9bb (#303) NO DATA ứng viên; neo cũ giữ (§5).** Boot mới ở 299 cần driver mới khi gate CLEAR.
- **Daemon lan 298 + lan-guard đang chạy trên boot a9b2b1fe** (5 daemon + guard; watcher xong, driver done); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 299: MỘT watcher duy nhất** (T9 sở hữu như 275–298; P3 không chạy watcher riêng — phối hợp giữ nguyên, kiểm process/log P3 lúc mở).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND298_T9_LIMITS.md` — viết sau GO + sau driver a9b2b1fe close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round298-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-298 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
