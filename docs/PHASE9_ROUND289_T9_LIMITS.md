# PHASE9_ROUND289_T9_LIMITS.md — T9-289 (sampler / daemon / ENOSPC / FULL 288 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-289)

- **FULL 288: RAM-min ĐẦY ĐỦ-trên-quan-sát = 302.640 main / 277.480 live (108/108); B2 #98 ĐẦY ĐỦ-trên-quan-sát = 281; live #106 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT, tổng 11.627; birefnet 288 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 12/12.** Cửa W288 = [23:35:51Z 12/12, 02:35:51Z 13/12). KHÔNG KỶ LỤC (live cách kỷ lục 156.960 là 120.520). **Đuôi mù main 4.239 s / live 4.243 s (mù tổng ~40,5% cửa) vì lan 288 dừng ~01:26Z — TRƯỚC reboot 02:34:52Z ~69 phút — và không ai relaunch suốt phần còn lại của W288** (khác 287: lan chết theo reboot; khác 286: dừng giữa đời boot — 288 giống lớp dừng-giữa-đời-boot + không relaunch).
- **Sampler v2 289: CHẠY, chuỗi BẬT 22 → 23 — MỘT watcher duy nhất (T9 sở hữu; P3-289 có script trong kit nhưng 0 process và không có `round289-p3/early-rate289.log`).** Early-rate 15/18 = 83,3%; cờ `SAMPLER289-ON` tạo 03:26:03Z sau pass a OK 03:26:01Z.
- **Daemon lan 289 relaunch append-only trên boot mới 7af61380 (btime 02:34:52Z, 59 s trước đợt mở 02:35:51Z) lúc 02:37:15Z, gate CLEAR; reboot GIỮA ĐỢT 03:25:31Z sang boot f2190a67 giết lan; relaunch append-only 03:32:07Z (0 file mới, marker DECODE PRESENT) — ĐANG CHẠY lúc nộp.** Số thứ tự boot/reboot parent/T2 phán (khả năng #286→#287, reboot #105/#106).
- **ENOSPC boot 7af61380 = 0 (1/3 — chỉ relaunch @02:37:22Z; mid/close mất theo reboot giữa đợt, đề xuất UNDETERMINED ngoài set). ENOSPC boot f2190a67 = 0 (3/3 — ĐÃ ĐÓNG (relaunch 0 @03:52:46Z, mid 0 @04:17:51Z, close 0 @04:32:53Z, driver done @04:32:53Z))**. Neo giữ: #285/#283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG, #284/#281/#268 = NO DATA FINAL (ngoài set), #277 = 0 (1/3), #276 = 0 (2/3), #273 = 0 (1/3), #272 = 0 (2/3) UNDETERMINED ngoài set, #265 = 1/3 UNDETERMINED.
- **Gate b2watch 289: 1 cửa W1 (marker-watch poll PRESENT 03:47:49Z–03:51:09Z, ngay sau DECODE GO); 27 poll suppressed mới, tổng suppressed 152 → 179.**
- **DECODE-289: T9 0 file ghi tay trong cửa** (mọi file kit tạo 02:37Z trước marker PRESENT đầu poll 02:42:15Z; trong cửa chỉ daemon-append + cờ SAMPLER289-ON thiết bị đo + early-rate log của watcher; relaunch sau reboot giữa cửa là append-only 0 file mới; driver-7af61380 chết theo reboot, 0 probe ghi trong cửa; driver-f2190a67 tạo+launch sau GO + sau W1 đóng, gate CLEAR).
- **F tự báo: không F ghi-trong-cửa/W1.** Driver gate loop rounds 289..270 (như 288); bash -n + py_compile + test `gate_clear` hàm thật TRUE trước mọi launch — 0 daemon chạy trên bản lỗi. Mọi ghi tay đều qua gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` cùng lệnh (cộng marker repo-1/hidden_files).
- **BẢN NỘP SAU GO (03:47:33Z) + sau W1 đóng + sau driver-f2190a67 close, TRƯỚC FREEZE (04:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 22 → 23, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-289** (launch 02:37:15Z cùng lan 289, pid 4388; script `round289-t9/early-rate-watcher289.sh`, log ở kit T9, cờ ở `round289-p3/` cho P3 đọc). **Phối hợp P3:** kiểm trực tiếp: P3 kit có `early-rate-watcher289.sh` nhưng 0 process watcher của P3 và không tồn tại `round289-p3/early-rate289.log`; chỉ một log watcher (kit T9) và một lần tạo cờ. Watcher xong 03:26:03Z.
- **Early-rate 15/18 = 83,3% > 15% → CHẠY.** Pass a OK 03:26:01Z (driver-289.log); watcher bắt 03:26:03Z và chạy `early-rate289.py`: files 2 (long + a, trừ smoke), a 6/7, long 9/11 flush ≥ 6 s → 15/18 = 83,3% (neo 288: 14/19 = 73,7%). Cờ `SAMPLER289-ON` mtime 03:26:03Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` trước khi touch). Ghi nguyên quan sát: mốc a-OK/cờ (03:26:01/03:26:03Z) nằm SAU btime boot f2190a67 (03:25:31Z) trong khi P3 ghi long/a OK trước reboot — lệch đồng hồ/pause VM, không suy diễn cơ chế; cờ vẫn hợp lệ cho b/c/d resume.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 02:51:27Z, a OK 03:26:01Z, RESUME sau reboot 03:31:16Z, b OK 03:36:23Z, c OK 03:41:59Z, d OK 03:47:33Z; `conc289-{b,c,d}.log` tồn tại. Số conc thuộc P3-289 phán — T9 không tính thay.
- **DECODE-289:** marker-watch T9 PRESENT đầu poll 02:42:15Z, PRESENT cuối 03:47:29Z, CLEAR sau GO (W1 mở ngay sau, §7); driver P3 **GO 03:47:33Z** (long/a att1 trước reboot, b/c/d att1 resume sau reboot giữa cửa). S1/G1/D1 chi tiết thuộc P3-289 phán.
- **Chuỗi BẬT:** 288 là 22 → 289 là **23**. **Postfix thuộc P2-289, (A) thuộc P3-289** — T9 không phán thay.

## §2. b2watch gate — tổng suppressed 152 → 179 tại snapshot

- Gate trên lan 289 (`round289-t9/b2watch-gated-289.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + round289/288/287/286/285/284/283/282/281/280/279/278/277/276/275/274/273/272/271/270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). B2watch chết theo reboot 03:25:31Z, relaunch 03:32:07Z cùng lan — gate giữ nguyên qua relaunch.
- **W1-289: 1 cửa** (marker-watch 11 poll W1-ACTIVE 03:47:49Z–03:51:09Z). GATE-SUPPRESSED mới: first 03:48:53Z load1=3,05, last 03:49:55Z load1=3,01, **count=27** — 0 spike ghi trong cửa W1. Verdict yên thuộc T4-289/parent phán.
- **Tổng suppressed toàn thời gian: 152 + 27 = 179** (11 dòng toàn log, tổng count cộng awk = 179 khớp).
- **B2 289 LIVE (snapshot 04:34Z): 413 spike** từ 02:37:15Z, spike cuối 04:28:33Z. Số ĐẦY ĐỦ thuộc T9-290.

## §3. Daemon — lan 288 dừng ~01:26Z không relaunch; lan 289 hai boot

### §3a. Lan 288 dừng giữa đời boot 2111f9e5, không relaunch
- Mẫu cuối main 01:25:12Z / live 01:25:08Z / marker-288 cuối 01:25:53Z / marker-cũ cuối 01:25:51Z / B2 spike cuối 00:34:08Z (toàn bộ nhãn boot 2111f9e5). Boot 2111f9e5 sống tới reboot 02:34:52Z — **lan dừng ~69 phút trước khi boot chết, 0 mẫu sau 01:25:12Z, không ai relaunch suốt đuôi W288**, hệ quả FULL 288 đuôi mù 4.239/4.243 s (§4). Nguyên nhân lan dừng CHƯA XÁC MINH ĐƯỢC (không reboot tại 01:26Z theo btime boot kế; có thể VM pause/kill session — ghi nguyên quan sát). Lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng như §9-287/288. Lan 289 launch bằng setsid/nohup tách session như 281–288.

### §3b. Lan 289 trên boot 7af61380 → f2190a67
| Lan | Boot | Relaunch | Pids ps-xác-minh (marker-cũ/marker-289/b2watch/sampler/driver/watcher/autotrigger) | Mẫu đầu |
|---|---|---|---|---|
| 289 (7af61380) | 7af61380 (btime 02:34:52Z) | 02:37:15Z | 4381 / 4382 / 4383 / 4386 / 4387 (driver-7af61380) / 4388 / 4389 | 02:37:15Z: main avail 1.553.280 / bal 4.800.936 / load1 7,34; live 02:37:15Z avail 1.566.356 |
| 289 (f2190a67) | f2190a67 (btime 03:25:31Z) | 03:32:07Z append-only | 8011 / 8012 / 8013 / 8016 / 19830 (driver-f2190a67, launch 03:52:38Z sau GO+W1) / — (watcher xong 03:26:03Z) / 8017 | 03:32:07Z: main avail 905.220 / bal 5.815.152 / load1 0,49 |

- Boot lúc mở đợt: btime 02:34:52Z, boot_id `7af61380-9d95-448a-a6ae-2663c1148d9c` (59 s trước đợt mở). Kiểm ps trực tiếp lúc mở: 0 daemon.
- Gate-check trước relaunch đầu: CLEAR với `|| exit 1` thật sự (kit tạo 02:37Z, launch 02:37:15Z). DECODE marker PRESENT đầu poll 02:42:15Z, sau relaunch ~5 phút. Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 288.
- **Reboot giữa đợt 03:25:31Z** (boot_id `f2190a67-2e7b-4a26-a46e-33a72198d70c`) giết toàn bộ lan 289; mẫu cuối nhãn 7af61380: main 03:25:18Z / marker-289 03:25:58Z (sau btime 27 s — lệch đồng hồ/pause, ghi nguyên quan sát). T9 phát hiện qua driver-289.log RESUME 03:31:16Z + kiểm boot trực tiếp, relaunch append-only 03:32:07Z ngay cả khi marker DECODE PRESENT (0 file mới — tiền lệ handoff §10-288; driver/watcher không relaunch trong cửa: watcher đã xong, driver-f2190a67 chờ GO+W1 đóng). Khe mù giữa W289: main 03:25:18Z–03:32:07Z = 409 s.
- Khe mù đầu W289: 02:35:51Z–02:37:15Z = 84 s main/live.
- **RAM-min 289 LIVE (snapshot 04:34Z): main min 302.764 @03:05:17Z / live min 294.936 @03:05:15Z (n=111/111); CEILbal 12/12.** Số đóng băng thuộc T10-289/T9-290. Daemon còn chạy lúc kiểm cuối: 5 daemon (marker-cũ/marker-289/b2watch/sampler/autotrigger); driver-f2190a67 done @04:32:53Z, watcher xong 03:26:03Z.

## §4. FULL 288 — RAM-min / B2 #98 / live #106 / birefnet

Script `t9-289-full288.py` (END = 02:35:51Z cuối cửa W288, không phải FREEZE — bài học F-271-T9-2), output `t9-289-full288.out` ghi 02:37Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail/CEIL/mean cả main+live, B2 count 281, suppressed tổng 152 tại thời điểm FULL).
- **RAM-min 288 ĐẦY ĐỦ-trên-quan-sát = 302.640 main @01:23:12Z / 277.480 live @01:23:08Z (108/108 mẫu, 23:38:06Z–01:25:12Z / 23:38:06Z–01:25:08Z; toàn bộ nhãn boot 2111f9e5)**. Main: mean 1.150.441,4, gateA 54/108, <512k 21, <300k 0, maxavail 2.466.432 @23:44:06Z (39,20% GUARD), maxbal 6.443.824 (100,00% CEIL), CEILbal 12, load1max 12,17, maxgap 61 s. Live: mean 1.124.159,6, gateA 52/108, <512k 21, <300k 1, maxavail 2.466.512 @23:44:06Z (39,20% GUARD), maxbal 6.443.824 (100,00%), CEILbal 12, load1max 11,66, maxgap 61 s. CEILbal 12 mẫu main: 01:06:11Z–01:13:11Z (8) + 01:22:12Z–01:25:12Z (4).
- **KHÔNG KỶ LỤC** (live 277.480 cách kỷ lục live 156.960 là 120.520). **CEILbal 12/12** (pin/E-247 thuộc T5-289 phán — T9 không phán thay; snapshot T9-288 lúc 00:18Z CEILbal còn 0/0, CEIL chỉ xuất hiện sau 01:06Z).
- **Khoảng mù W288:** đầu mù 135 s main/live (23:35:51Z–23:38:06Z); đuôi mù 4.239 s main / 4.243 s live (01:25:12Z/01:25:08Z → 02:35:51Z, lan dừng giữa đời boot + không relaunch). Tổng mù ~4.374 s/10.800 s main (~40,5%), ~4.378 s live (~40,5%) — min chỉ trên mẫu quan sát được.
- **B2 #98 ĐẦY ĐỦ-trên-quan-sát = 281 spike** (đầu 23:38:06Z, cuối 00:34:08Z, load1max 12,17; toàn bộ nhãn 2111f9e5; theo giờ 23:89/00:192; top chrome 137, MainThread 45, ffmpeg 28, python3 24, WebKitWebProces 16, hatch 15, apt-get 7, privsep-test-fu 5, dpkg 2, npm 1, dpkg-preconfigu 1, sum 281, ps-top 0). Theo cửa DECODE-288: S1 23, G1 2, D1 95; W1-288: 0 cửa. GATE-SUPPRESSED đợt 288: 0 mới (tổng GIỮ 152 tại FULL; +27 ở W1-289 §2).
- **Live #106 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (108 mẫu, maxavail 2.466.512 = 39,20% GUARD, 0 chạm GUARD; **tổng 11.519 + 108 = 11.627**). **Birefnet 288 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot 7af61380 = 0 (1/3 điểm — đề xuất UNDETERMINED ngoài set).** Driver-7af61380 tạo + launch 02:37:15Z gate CLEAR (trước DECODE), relaunch **0 @02:37:22Z** (headroom 30.000, ceiling 64.256); mid epoch 03:02:15Z + close epoch 03:17:15Z đều rơi trong cửa DECODE nên driver defer chờ gate — reboot 03:25:31Z giết driver trước khi gate mở, mid/close không bao giờ chạy. 0 probe ghi trong cửa DECODE/W1.
- **ENOSPC boot f2190a67 = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver-f2190a67 tạo + launch 03:52:38Z gate CLEAR (sau GO 03:47:33Z + sau W1 đóng ~03:51Z, bash -n + gate_clear TRUE trước launch), relaunch **0 @03:52:46Z** (headroom 30.000, ceiling 64.256); mid **0 @04:17:51Z**; close **0 @04:32:53Z**, driver done @04:32:53Z. 0 probe ghi trong cửa DECODE/W1.
- Neo giữ nguyên: **#285/#283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG**, **#284/#281/#268 NO DATA FINAL ngoài set**, **#277 = 0 (1/3)**, **#276 = 0 (2/3)**, **#273 = 0 (1/3)**, **#272 = 0 (2/3)** UNDETERMINED ngoài set, **#265 = 1/3 UNDETERMINED**; thêm boot 7af61380 = 0 (1/3) UNDETERMINED đề xuất + boot f2190a67 = 0 (3/3) ĐÃ ĐÓNG vào set (parent xác nhận số thứ tự boot).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + test `gate_clear` hàm thật trước launch. Driver gate dạng loop rounds 289..270 (không adapt chuỗi) — họ lỗi quote adapt 275–286 không tái phát đợt này.

## §6. DECODE-289 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 02:42:15Z, PRESENT cuối 03:47:29Z; driver P3: **GO 03:47:33Z** (reboot giữa cửa 03:25:31Z, resume b/c/d). S1/G1/D1 chi tiết thuộc P3-289 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script + full288.out + START-289 02:37Z, gate CLEAR từng lần với `|| exit 1`) hoặc sau GO + sau W1 đóng (driver-f2190a67 + LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER289-ON 03:26:03Z (thiết bị đo, như SAMPLER288-ON caveat 0 F ở (n)-288), relaunch append-only 03:32:07Z sau reboot (0 file mới, chỉ append log dùng chung). Driver-7af61380 defer rồi chết theo reboot, 0 probe ghi trong cửa.
- Phân tích FULL288 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-289 — 1 cửa, T9 0 ghi tay, 27 suppressed mới
- W1-ACTIVE: 11 poll PRESENT 03:47:49Z–03:51:09Z (mở ngay sau DECODE GO), CLEAR từ poll 03:51:29Z. T9 không ghi tay lần nào trong cửa; driver-f2190a67 chỉ tạo+launch 03:52:38Z sau khi marker dọn + gate CLEAR.
- Hệ quả phía T9: b2watch suppress 27 poll (first 03:48:53Z, last 03:49:55Z), tổng suppressed 152 → **179**; 0 spike ghi trong cửa. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (trước đợt 289) | 02:34:52Z 13/12 | 2111f9e5 → 7af61380 | 2111f9e5: 10.825 s (23:34:27Z→02:34:52Z) | 59 s trước đợt mở; số thứ tự parent/T2 phán; 0 daemon lúc mở; lan 288 đã dừng từ ~01:26Z |
| (giữa đợt 289, trong DECODE) | 03:25:31Z 13/12 | 7af61380 → f2190a67 | 7af61380: 3.039 s | Lan 289 chết theo, relaunch append-only 03:32:07Z; ENOSPC 7af61380 chỉ 1/3; P3 resume b/c/d |
- Không reboot nào khác tính tới lúc nộp (boot kiểm trực tiếp mỗi poll). Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **(1) Lan 288 dừng ~01:26Z giữa đời boot + không relaunch** làm đuôi W288 mù ~40,5% cửa — cơ chế giữ lan hiện tại chỉ relaunch ở đầu đợt kế tiếp hoặc khi T9 còn sống trong đợt (289 relaunch được sau reboot giữa đợt vì T9 còn chờ GO); lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng (đề xuất §9-286/287/288 chưa được giao lane).
- **(2) Mốc quanh reboot giữa đợt lệch nhau**: btime f2190a67 03:25:31Z nhưng marker-289 cuối nhãn cũ 03:25:58Z, a-OK 03:26:01Z, cờ sampler 03:26:03Z — ghi nguyên quan sát, không suy diễn cơ chế (có thể lệch đồng hồ/pause VM); không đổi verdict sampler (cờ trước b resume) hay ENOSPC (driver-7af61380 không có mid/close).
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check `|| exit 1` thật sự cùng lệnh ghi; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-290
- **FULL 289** với cửa W289 = [02:35:51Z 13/12, 05:35:51Z 13/12): RAM-min/B2 #99/live #107 (base live 11.627); đầu mù 84 s main/live, khe mù giữa main 409 s (03:25:18Z–03:32:07Z, reboot giữa đợt); snapshot LIVE 04:34Z: RAM-min main 302.764 @03:05:17Z/live 294.936 @03:05:15Z (n=111/111), CEILbal 12/12, B2 413 (cuối 04:28:33Z); W1-289 1 cửa 03:47:49Z–03:51:09Z, suppressed tổng 179.
- **ENOSPC boot f2190a67 = 0 (3/3) ĐÃ ĐÓNG; boot 7af61380 = 0 (1/3) UNDETERMINED đề xuất; #285/#283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG; #284/#281/#268 NO DATA FINAL; #277 = 0 (1/3); #276 = 0 (2/3); #273 = 0 (1/3); #272 = 0 (2/3); #265 = 1/3 UNDETERMINED.** Boot mới ở 290 cần driver mới khi gate CLEAR.
- **Daemon lan 289 đang chạy trên boot f2190a67** (5 daemon; driver-f2190a67 done, watcher xong); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 290: MỘT watcher duy nhất** (T9 sở hữu như 275–289; P3 không chạy watcher riêng — phối hợp giữ nguyên, kiểm process/log P3 lúc mở).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND289_T9_LIMITS.md` — viết sau GO + sau W1 đóng + sau driver-f2190a67 close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round289-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-289 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
