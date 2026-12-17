# PHASE9_ROUND307_T9_LIMITS.md — T9-307 (sampler / daemon / ENOSPC / FULL 306 / quota)

## §0. Verdict (parent phán FINAL ở §14.2-307)

- **FULL 306: RAM-min ĐẦY ĐỦ-trên-quan-sát = 649.188 main @10:12:38Z / 570.864 live @11:25:26Z (168/167 mẫu); B2 #116 = 808 spike; live #124 ĐẠT (maxavail 6.671.672 = 106,04% GUARD, 1 mẫu ≥ GUARD), tổng 13.276 + 167 = 13.443; birefnet 306 KHÔNG FIRE (max-consec=1, 1 dòng consec≥1; tổng FIRE GIỮ 3); CEILbal 0/0.** Cửa W306 = [08:35:51Z, 11:35:51Z) 15/12. KHÔNG KỶ LỤC live (570.864 cách kỷ lục 156.960 là 413.904). Mù: đầu 336 s (08:35:51Z–08:41:27Z); giữa reboot 09:34:32Z–09:37:42Z (maxgap main 190 s); đuôi KHÔNG mù — lan sống qua hết cửa, mẫu cuối trong cửa 11:35:21Z, lan ghi tới 11:44:23Z.
- **W1-306 suppressed +0, tổng GIỮ 199 — khớp parent §14.2-306** (13 dòng GATE-SUPPRESSED toàn log, dòng cuối vẫn 15/12 03:53:58Z count=2; W1-306 0 cửa, W1-307 chưa quan sát cửa tính tới nộp).
- **Sampler v2 307: CHẠY, chuỗi BẬT 40 → 41 đề xuất — MỘT watcher duy nhất (T9).** Early-rate 5/17 = 29,4% (a 4/8 + long 1/9); cờ `SAMPLER307-ON` 15:11:36Z sau normal-a OK 15:11:23Z, trước pass b; watcher xong 15:11:36Z.
- **Daemon lan 307 relaunch trên boot sống 9d3ee1eb (uptime -s 12:57:39Z) lúc 14:43:04Z gate CLEAR + lan-guard-307; reboot giữa đợt 15:41:19Z → 796822de, lan relaunch append-only 15:44:24Z (marker DECODE PRESENT, 0 file mới) + lan-guard restart 15:44:30Z, ĐANG CHẠY lúc nộp.** 0 daemon T9 lúc đợt mở (lan 306 + guard chết theo reboot sau 11:44Z, 0 RELAUNCH).
- **ENOSPC: boot 9d3ee1eb = 0 tại 1 điểm (relaunch 14:43:14Z; mid/close bị DECODE defer rồi reboot 15:41:19Z giết driver); boot 796822de relaunch 0 @15:58:01Z, driver đang chạy (mid/close sau nộp); boot 86e9300e = 0 tại 2 điểm (relaunch 11:05:35Z + mid 11:30:29Z, close bị reboot ~11:44Z giết); boot 5f6c474f = 0 tại 1 điểm.**
- **Gate b2watch 307: kiểm trực tiếp `round307-t4/W1-ACTIVE` + `round306-t4/W1-ACTIVE`, assert không đường thư mục trần (grep bare-dir = 0); b2watch GHI SPIKE khi load1 ≥ 3 trên cả hai boot (14:49:11Z load1 72,94 boot 9d3ee1eb; 15:44:39Z load1 6,22 boot 796822de) — F-299-T9-1 không tái phát.**
- **Quota workspace: KHÔNG EDQUOT đợt 307** (mọi ghi mới landing ngay); 19 thư mục profile P3 (286–299, 303–307), df 55G trống (64%). Chưa cần dọn; ngưỡng tái phát ~38 thư mục như đợt 306.
- **DECODE-307: T9 0 file ghi tay trong cửa** (kit + FULL306 tạo 14:42Z–14:45Z gate CLEAR trước marker PRESENT đầu poll 14:47:25Z; trong cửa chỉ daemon-append + cờ SAMPLER307-ON + relaunch append-only sau reboot 15:44:24Z 0 file mới; GO 15:57:31Z).
- **F tự báo: không F mới đợt 307.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh; bash -n + py_compile trước launch. Daemon-append tự khai: ram-sampler/b2-spikes/marker-watch/early-rate log + cờ SAMPLER307-ON trong cửa (caveat 0 F đứng).
- **BẢN NỘP SAU GO (15:57:31Z), TRƯỚC FREEZE (16:35Z), trước hạn cứng (17:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 40 → 41 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-307** (launch 14:43:04Z cùng lan 307 trên boot 9d3ee1eb, pid 14943; script `round307-t9/early-rate-watcher307.sh`, log kit T9, cờ ở `round307-p3/`). Kiểm trực tiếp lúc nộp: 0 process early-rate-watcher còn chạy (xong 15:11:36Z, trước reboot 15:41:19Z).
- **Early-rate 5/17 = 29,4% > 15% → CHẠY.** long OK att1 14:56:58Z, normal-a OK att1 15:11:23Z; a 4/8, long 1/9 flush ≥ 6 s → 5/17 = 29,4% (neo 306: 8/19 = 42,1%). Cờ `SAMPLER307-ON` 15:11:36Z, watcher kiểm W1 trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: b OK att1 15:21:57Z, c OK att1 15:33:13Z, reboot 15:41:19Z giữa d, resume d OK 15:57:31Z + GO. Số conc thuộc P3-307 phán.
- **DECODE-307:** marker-watch T9 PRESENT đầu poll 14:47:25Z (smoke), driver-307 đặt marker 14:51:15Z, đặt lại resume d 15:44:42Z, **GO 15:57:31Z**. S1/G1/D chi tiết thuộc P3-307 phán.
- **Chuỗi BẬT:** 306 là 40 → 307 là **41 đề xuất**. Postfix thuộc P2-307, (A) thuộc P3-307.

## §2. b2watch gate — kiểm spike load1 ≥ 3 (F-299-T9-1), W1-307 suppressed +0

- Gate trên lan 307 (`round307-t9/b2watch-gated-307.sh`, marker W1-ACTIVE repo-1 + hidden_files + /tmp + round307..270-t4; PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). **Bản 307 chèn `round307-t4/W1-ACTIVE` giữ nguyên `round306-t4/W1-ACTIVE`; assert regex không đường `roundNNN-t4"` trần trước launch, grep bare-dir = 0.**
- **Kiểm spike trực tiếp:** b2watch ghi spike 14:49:11Z load1 72,94 / 14:49:16Z 67,66 / 14:49:21Z 58,62 (boot 9d3ee1eb); sau reboot relaunch ghi 15:44:39Z load1 6,22 / 15:44:44Z 5,80 (boot 796822de) — ghi liên tục khi load1 ≥ 3 trên cả hai boot.
- **W1-307: chưa quan sát cửa nào tính tới nộp** (0 poll W1-ACTIVE trong marker-watch-307); suppressed **+0, tổng GIỮ 199**. Nếu W1 mở sau nộp, suppressed thuộc T9-308 đếm.
- **B2 307 LIVE (snapshot 15:58:10Z): 251 spike** từ 14:35:51Z. Số ĐẦY ĐỦ thuộc T9-308.

## §3. Daemon — lan 306 dừng 11:44Z sau hết cửa; lan 307 hai boot + lan-guard + quota

### §3a. Lan 306 dừng sau cửa, guard 0 RELAUNCH
- Mẫu cuối main/live 11:44:23Z / spike cuối 11:44:43Z / marker-watch-306 cuối 11:44:36Z (nhãn boot 86e9300e) — **sau** END W306 11:35:51Z nên đuôi W306 không mù. **Lan-guard-306 0 RELAUNCH** (`round306-t9/lan-guard.log` chỉ 2 dòng start hai boot) — guard chết theo reboot sau 11:44Z (boot f9fb0759 uptime -s 11:43:19Z theo T10-306, rồi 9d3ee1eb 12:57:39Z); 0 daemon T9 lúc đợt 307 mở.
- Kiểm lan-guard theo lệnh parent ("đừng tin guard"): guard 0 RELAUNCH cả 297–306 (mười đợt liên tiếp); đợt 307 guard cũng 0 RELAUNCH tính tới nộp (2 dòng start hai boot) và không cứu được lan khi reboot — T9 relaunch tay append-only 15:44:24Z.

### §3b. Lan 307 trên hai boot, quota không EDQUOT
| Lan | Boot | Relaunch | Mẫu đầu |
|---|---|---|---|
| 307 | 9d3ee1eb (uptime -s 12:57:39Z) | 14:43:04Z gate CLEAR | main avail 5.792.936 / bal 786.424 / load1 1,86 |
| 307 resume | 796822de (uptime -s 15:41:19Z) | 15:44:24Z append-only (marker DECODE PRESENT, 0 file mới) | main avail 1.389.776 / bal 5.209.188 / load1 7,62 |

- Pids launch đầu (ps-xác-minh): marker307 14939 / marker-cũ 14940 / b2watch 14941 / autotrigger 14942 / watcher 14943 (xong 15:11:36Z) / sampler 14946 / lan-guard 15094 / driver-9d3ee1eb 15095 (chết theo reboot). Resume pids: marker307 2105 / marker-cũ 2106 / b2watch 2107 / autotrigger 2108 / sampler 2111 / lan-guard 2197. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối round265-t9). Mọi log append log dùng chung.
- **Quota: KHÔNG EDQUOT đợt 307** — ghi mới landing ngay từ kit 14:42Z; 19 thư mục `tmp-round*-p3-profiles` (286–299, 303–307) trong ~/workspace, df 55G trống (64%) lúc nộp. Ngưỡng tái phát ~38 thư mục (đợt 306); T9-308 theo dõi, dọn profile đợt đã đóng khi gần ngưỡng.
- **Cơ chế giữ lan sau nộp: `round307-t9/lan-guard-307.sh` (setsid/nohup, restart trên boot 796822de 15:44:30Z) — mỗi 30 s kiểm 5 daemon dài hạn bằng `pgrep -f`, thiếu thì relaunch append-only, ghi RELAUNCH vào `lan-guard.log`.** 0 RELAUNCH tính tới nộp. **Giới hạn thật: guard 0 RELAUNCH mười đợt 297–306, chết theo reboot, mù EDQUOT — KHÔNG đảm bảo đuôi cửa được quan sát.**
- Khe mù W307: đầu 14:35:51Z–14:43:04Z = 433 s main/live; giữa đợt reboot 15:41:36Z (mẫu main cuối boot cũ) → 15:44:24Z.
- **RAM-min 307 LIVE (snapshot 15:58:10Z): main min 1.127.032 @15:06:52Z (n=72) / live min 1.125.980 @15:06:52Z (n=72); CEILbal 0/0.** Số đóng băng thuộc T10-307/T9-308. Daemon còn chạy lúc nộp: 5 daemon + lan-guard + driver-796822de; watcher xong.

## §4. FULL 306 — RAM-min / B2 #116 / live #124 / birefnet không FIRE

Script `t9-307-full306.py` (END = 11:35:51Z cuối cửa W306, không phải FREEZE — bài học F-271-T9-2), output `t9-307-full306.out` ghi ~14:44Z gate CLEAR trước marker PRESENT đầu poll 14:47:25Z; xcheck awk độc lập khớp từng số (n/min/max/maxbal/CEILbal/mean main+live, B2 808, suppressed tổng 199).
- **RAM-min 306 ĐẦY ĐỦ-trên-quan-sát = 649.188 main @10:12:38Z / 570.864 live @11:25:26Z (168/167 mẫu, 08:41:27Z–11:35:21Z cả hai; hai boot 5f6c474f n=54/53 + 86e9300e n=114/114)**. Main: mean 2.634.052,4, gateA 153/168, <512k 0, <300k 0, maxavail 6.670.748 @09:42:35Z (106,03% GUARD), maxbal 6.165.224 (95,68% CEIL), **CEILbal 0**, load1max 19,63, maxgap 190 s. Live: mean 2.624.075,0, gateA 153/167, <512k 0, <300k 0, maxavail 6.671.672 @09:42:35Z (106,04% GUARD), **CEILbal 0**, load1max 18,41, maxgap 143 s. Bal tại min main: 6.089.404 (94,50%); live min bal 2.028.040 (31,47%). Pin/E-247 thuộc T5-307 phán.
- **KHÔNG KỶ LỤC** (live 570.864 cách kỷ lục live 156.960 là 413.904). Snapshot LIVE T9-306 lúc nộp (main 649.188/live 633.672) — main GIỮ NGUYÊN, live min hạ tiếp 633.672 → 570.864 @11:25:26Z sau snapshot.
- **Khoảng mù W306:** đầu 336 s; giữa reboot ~190 s; đuôi 0 (lan sống qua END). Min chỉ trên mẫu quan sát được.
- **B2 #116 = 808 spike** (first 08:41:27Z, last 11:35:39Z, load1max 21,74; by boot 5f6c474f: 293, 86e9300e: 515; by hour 08h 178/09h 204/10h 102/11h 324; top comm chrome 436/hatch 203/MainThread 48/apt-get 38/WebKitWebProces 20/privsep-test-fu 16/du 10/python3 10/ffmpeg 5/stat 5/find 4/dpkg-preconfigu 4/dpkg 3/store 2/frontend 1/fc-cache 1/pgrep 1/esbuild 1; ps-still-top 0). Theo cửa DECODE-306 (marker 08:53:22Z–reboot 09:34:43Z; resume 09:37:50Z–GO 10:56:50Z): pre-reboot 174, resume 175 spike. W1-306 0 cửa: 0 spike ghi trong cửa, GATE-SUPPRESSED +0 (tổng 199).
- **Live #124 ĐẦY ĐỦ-trên-quan-sát = ĐẠT** (167 mẫu, maxavail 6.671.672 = 106,04% GUARD, 1 mẫu ≥ GUARD; **tổng 13.276 + 167 = 13.443**). **Birefnet 306 KHÔNG FIRE**: consec≥1: 1 dòng (09:42:35Z avail 6.671.672 consec=1), max-consec 1 < 3; không flag mới (flag cuối vẫn birefnet-fired-ac2d010b); **tổng FIRE GIỮ 3** (parent phán).

## §5. ENOSPC / driver
- **ENOSPC boot 86e9300e = 0 tại 2 điểm** (relaunch 11:05:35Z + mid 11:30:29Z; close epoch 11:45:17Z bị reboot ~11:44Z giết driver — không đủ 3 điểm, T9 không phán ĐÓNG). Boot 5f6c474f = 0 tại 1 điểm (T9-306).
- **ENOSPC boot 9d3ee1eb = 0 tại 1 điểm** (relaunch 14:43:14Z; mid/close defer vì DECODE rồi reboot 15:41:19Z giết driver).
- **ENOSPC boot 796822de đang đo**: driver tạo + launch 15:58:00Z gate CLEAR sau GO, relaunch **0 @15:58:01Z**, mid/close chạy sau nộp (driver + lan-guard giữ).
- **ENOSPC neo cũ:** ac2d010b = 0 (3/3) ĐÃ ĐÓNG (T9-305); set cũ giữ nguyên.
- Driver script chmod +x ngay khi tạo (F-273-T9-1); bash -n + py_compile trước launch; gate loop rounds 307..270 + mọi đường -ACTIVE/-MEASURING.

## §6. DECODE-307 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 14:47:25Z, driver marker 14:51:15Z, resume marker 15:44:42Z, **GO 15:57:31Z** (long/a/b/c att1 trên 9d3ee1eb, resume d trên 796822de, driver-307 log P3). S1/G1/D chi tiết thuộc P3-307 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + FULL306 14:42Z–14:45Z, gate CLEAR từng lần `|| exit 1`) hoặc sau GO (driver-796822de + LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F), cờ SAMPLER307-ON 15:11:36Z (thiết bị đo), relaunch lan append-only 15:44:24Z sau reboot (0 file mới, daemon-append).
- Phân tích FULL306 chạy xong trước cửa; không job phân tích ghi file trong cửa (F-274-T9-1 không tái phát).

## §7. W1-307 — chưa quan sát cửa tính tới nộp, suppressed +0, T9 0 ghi tay
- W1-ACTIVE: 0 poll PRESENT trong marker-watch-307 tính tới nộp. T9 không ghi tay trong cửa nào.
- b2watch sống hai boot + lan-guard giữ, suppressed **+0, tổng GIỮ 199**. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot / boot
| Boot | Quan sát trực tiếp | Ghi chú |
|---|---|---|
| 5f6c474f | uptime -s 08:35:00Z 15/12 (T9-306) | ENOSPC 0 tại 1 điểm; chết 09:34:43Z |
| 86e9300e | uptime -s 09:34:43Z; log nhãn boot này tới 11:44:43Z | Lan 306 sống qua hết W306; ENOSPC 0 tại 2 điểm; chết ~11:44Z |
| f9fb0759 | uptime -s 11:43:19Z (T10-306) | 0 lan T9 trên boot này |
| 9d3ee1eb | uptime -s 12:57:39Z, boot_id 9d3ee1eb-e967-463f-bba9-25ac317702d7 lúc đợt 307 mở | Lan 307 relaunch 14:43:04Z; ENOSPC 0 tại 1 điểm; chết 15:41:19Z giữa DECODE |
| 796822de | uptime -s 15:41:19Z, boot_id 796822de-8975-4ca2-8c89-70a87a16e152 | Lan resume append-only 15:44:24Z; driver ENOSPC launch 15:58:00Z sau GO |
- Số thứ tự reboot/boot thuộc parent/T2 phán; nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **Không F mới đợt 307.** F-299-T9-1 không tái phát: b2watch-307 kiểm `round307-t4/W1-ACTIVE` + assert không đường trần + spike ghi liên tục load1 ≥ 3 hai boot (§2).
- **Quota không EDQUOT đợt 307** (19 thư mục profile, df 55G trống) — khác đợt 306; ngưỡng tái phát ~38 thư mục.
- **Đuôi W306 KHÔNG mù** (lan sống tới 11:44Z, sau END 11:35:51Z) — lần hiếm hoi gần đây; lan-guard 0 RELAUNCH mười đợt 297–306, guard không phải nguyên nhân.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file qua gate-check `|| exit 1` thật cùng lệnh; 0 file T9 ghi tay trong DECODE/W1; relaunch sau reboot append-only 0 file mới tự khai §6.
- **Birefnet 306 không FIRE (max-consec=1)** ghi trung thực §4 — verdict thuộc parent/T10. **CEILbal 306 0/0** giữ nguyên trong FULL.

## §10. Handoff cho T9-308
- **FULL 307** cửa W307 = [14:35:51Z, 17:35:51Z) 15/12: RAM-min/B2 #117/live #125 (base live 13.443); đầu mù 433 s, giữa reboot 15:41:36Z–15:44:24Z; snapshot LIVE 15:58:10Z: RAM-min main 1.127.032 @15:06:52Z (n=72)/live 1.125.980 @15:06:52Z (n=72), CEILbal 0/0, B2 251; W1-307 suppressed +0 tổng 199 tính tới nộp, chưa quan sát cửa W1. Kiểm `lan-guard.log` RELAUNCH sau nộp — guard 0 RELAUNCH 297–306 và mù EDQUOT/reboot, đừng tin guard. Kiểm b2watch spike load1 ≥ 3 (F-299-T9-1) và quota profile (19 thư mục, ngưỡng ~38).
- **ENOSPC: 5f6c474f = 0 tại 1 điểm; 86e9300e = 0 tại 2 điểm; 9d3ee1eb = 0 tại 1 điểm; 796822de driver đang chạy từ 15:58:00Z (relaunch 0 @15:58:01Z, mid/close sau nộp — kiểm `driver-796822de.out`); ac2d010b = 0 (3/3) đã đóng.** Boot mới ở 308 cần driver mới khi gate CLEAR.
- **Daemon lan 307 + lan-guard đang chạy trên boot 796822de** (5 daemon + guard + driver; watcher xong); nếu boot chết/lan dừng/EDQUOT, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps + độ tươi log trực tiếp.
- **Sampler v2 308: MỘT watcher duy nhất** (T9 sở hữu như 275–307; P3 không chạy watcher riêng).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND307_T9_LIMITS.md` — viết sau GO, gate CLEAR, trước FREEZE.
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round307-t9.txt` (NUL-delimited, chỉ text — LIMITS, 1 entry).

Batch stage / Tổng batch: T9-307 — 1 batch, 1 entry (LIMITS), 1 đường dẫn distinct, 1 file mới.
