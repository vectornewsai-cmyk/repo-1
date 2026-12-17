# PHASE9_ROUND295_T9_LIMITS.md — T9-295 (sampler / daemon / ENOSPC / FULL 294 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-295)

- **FULL 294: RAM-min ĐẦY ĐỦ-trên-quan-sát = 130.396 main / 182.728 live (103/103); B2 #104 ĐẦY ĐỦ-trên-quan-sát = 343; live #112 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT, tổng 12.223; birefnet 294 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 0/0.** Cửa W294 = [17:35:51Z, 20:35:51Z) 13/12. KHÔNG KỶ LỤC (live cách kỷ lục 156.960 là 25.768). **Mù ~43,8% cửa: đầu 107 s + khe reboot 45 s + đuôi main 4.582 s/live 4.586 s vì lan 294 dừng ghi 19:19:29Z/19:19:25Z (nguyên nhân chưa xác minh, boot 2f5e76e4 còn sống tới reboot 20:35:01Z) và không ai relaunch trong phần còn lại của cửa** — mẫu cuối main 19:19:29Z/live 19:19:25Z/marker-watch-294 cuối 19:19:33Z, B2 spike cuối 18:46:05Z.
- **Suppressed ba cửa W1-294 (att1 [18:52:26Z,18:56:15Z], att2 [18:56:58Z,19:00:44Z], att3 [19:01:21Z,19:05:07Z]): +0, tổng GIỮ 179, QUAN SÁT ĐƯỢC** (b2watch sống suốt ba cửa, relaunch 18:01:24Z; 0 dòng GATE-SUPPRESSED mới, 11 dòng toàn log, tổng awk = 179 khớp; 0 spike ghi trong ba cửa). Khác W1-293 không quan sát được.
- **Sampler v2 295: CHẠY, chuỗi BẬT 28 → 29 đề xuất — MỘT watcher duy nhất (T9 sở hữu; 0 process watcher P3, không có `round295-p3/early-rate295.log`).** Early-rate 3/15 = 20,0% (a 0/5 + long 3/10); cờ `SAMPLER295-ON` tạo 21:21:07Z sau normal-a OK 21:20:52Z.
- **Daemon lan 295 relaunch trên boot sống affda28f (btime 20:35:01Z, 50 s trước cuối cửa W294) lúc 20:38:18–19Z gate CLEAR; reboot giữa đợt 22:09:39Z sang boot 865e7e35, lan relaunch append-only 22:11:07Z (0 file mới); ĐANG CHẠY lúc nộp.** Số thứ tự boot/reboot parent/T2 phán (2f5e76e4 = #296 theo parent (b)-294; affda28f khả năng #297/reboot #116; 865e7e35 khả năng #298/reboot #117).
- **ENOSPC: boot affda28f = 0 (3/3 — ĐÃ ĐÓNG (relaunch 0 @20:38:27Z, mid 0 @21:50:36Z sau defer 47× trong DECODE, close 0 @21:51:02Z, driver done @21:51:02Z)); boot 865e7e35 = 0 (1/3) đang đo (relaunch 0 @22:11:25Z, driver đang chạy, mid/close sau FREEZE); boot 2f5e76e4 = 0 (3/3) ĐÃ ĐÓNG (parent (e)-294).**
- **Gate b2watch 295: W1 CHƯA MỞ tính tới lúc nộp (~22:27Z, 0 poll W1-ACTIVE trong marker-watch-295), 0 suppressed mới, tổng suppressed GIỮ 179.** Nếu W1 mở sau khi T9 nộp, b2watch gated vẫn sống trên boot 865e7e35 (lỗ hổng relaunch sau nộp vẫn đứng nếu reboot nữa).
- **DECODE-295: T9 0 file ghi tay trong cửa** (kit + FULL294 tạo 20:37–20:38Z trước marker PRESENT đầu poll 20:43:39Z; trong cửa chỉ daemon-append + cờ SAMPLER295-ON thiết bị đo + early-rate log watcher; driver mid defer 47×, 0 probe ghi trong cửa; GO 21:49:51Z).
- **F tự báo: không F ghi-trong-cửa/W1.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh; bash -n + py_compile + test `gate_clear` hàm thật TRUE trước launch đầu.
- **BẢN NỘP SAU GO (21:49:51Z) + sau driver affda28f close (21:51:02Z), TRƯỚC FREEZE (22:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 28 → 29 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-295** (launch 20:38:18Z cùng lan 295, pid 5570; script `round295-t9/early-rate-watcher295.sh`, log ở kit T9, cờ ở `round295-p3/`). Kiểm trực tiếp: 0 process watcher của P3, không tồn tại `round295-p3/early-rate295.log` — một log watcher (kit T9), một lần tạo cờ. Watcher xong 21:21:07Z.
- **Early-rate 3/15 = 20,0% > 15% → CHẠY.** normal-a OK 21:20:52Z (driver-295.log); watcher chạy `early-rate295.py`: files 2 (long + a, trừ smoke), a 0/5, long 3/10 flush ≥ 6 s → 3/15 = 20,0% (neo 294: 13/19 = 68,4%). Cờ `SAMPLER295-ON` mtime 21:21:07Z, 0 B; watcher kiểm W1 (`has_w1` gồm round294/293/292-t4 + repo-1 + hidden_files + /tmp + round295-t4) trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 20:55:21Z, a OK 21:20:52Z, b OK 21:29:53Z, c OK 21:39:14Z, d OK + GO 21:49:51Z, một boot affda28f. Số conc thuộc P3-295 phán.
- **DECODE-295:** marker-watch T9 PRESENT đầu poll 20:43:39Z (DECODE-MEASURING tại hidden_files + repo-1 + /tmp), PRESENT cuối 21:49:47Z (199 poll PRESENT), CLEAR từ 21:50:07Z; driver P3 đặt marker 20:47:56Z, **GO 21:49:51Z**. S1/G1/D1 chi tiết thuộc P3-295 phán.
- **Chuỗi BẬT:** 294 là 28 → 295 là **29 đề xuất**. Postfix thuộc P2-295, (A) thuộc P3-295.

## §2. b2watch gate — suppressed W1-294 +0 quan sát được; W1-295 chưa mở lúc nộp

- Gate trên lan 295 (`round295-t9/b2watch-gated-295.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + /tmp + round295..270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **Ba cửa W1-294: suppressed +0, tổng GIỮ 179, quan sát được** — b2watch 294 sống suốt (relaunch append-only 18:01:24Z sau reboot giữa DECODE), 0 dòng GATE-SUPPRESSED mới (11 dòng toàn log, tổng count awk = 179 khớp FULL294 analyzer), 0 spike ghi trong ba cửa (B2 breakdown att1/att2/att3 = 0/0/0). Verdict yên thuộc T4-294/parent (đã phán (o)-294: 3 cửa 0 vi phạm, chuỗi 1 → 2).
- **W1-295: chưa mở tính tới ~22:27Z** (0 poll W1-ACTIVE), 0 suppressed mới, tổng GIỮ **179**. b2watch sống trên boot 865e7e35 lúc nộp (pid 2294).
- **B2 295 LIVE (snapshot ~22:27Z): 566 spike** từ 20:35:51Z, spike cuối 22:27:38Z. Số ĐẦY ĐỦ thuộc T9-296.

## §3. Daemon — lan 294 dừng ghi 19:19Z; lan 295 hai boot

### §3a. Lan 294 dừng ghi 19:19:29Z, đuôi W294 mù
- Mẫu cuối main 19:19:29Z / live 19:19:25Z / marker-watch-294 cuối 19:19:33Z / B2 spike cuối 18:46:05Z (nhãn boot 2f5e76e4). Boot 2f5e76e4 còn sống tới 20:35:01Z (sống 9.280 s) nhưng **không mẫu nào sau 19:19:29Z** — lan dừng vì nguyên nhân chưa xác minh được (không phải reboot; khả năng process bị giết khi phiên đóng đợt 294 kết thúc ~19:19Z, T9 không có bằng chứng trực tiếp). Hệ quả FULL 294 đuôi mù 4.582/4.586 s (§4). Lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng như §9-286..294. Lan 295 launch setsid/nohup tách session như 281–294.

### §3b. Lan 295 trên boot affda28f → 865e7e35
| Lan | Boot | Relaunch | Pids ps-xác-minh (marker-295/marker-cũ/b2watch/driver/watcher/sampler/autotrigger) | Mẫu đầu |
|---|---|---|---|---|
| 295 (affda28f) | affda28f (btime 20:35:01Z) | 20:38:18–19Z | 5566 / 5567 / 5568 / 5569 (driver, done 21:51:02Z) / 5570 (watcher, xong 21:21:07Z) / 5574 / 5576 | 20:38:19Z: main avail 1.440.948 / bal 4.268.692 / load1 7,35; live avail 1.444.108 |
| 295 (865e7e35) | 865e7e35 (btime 22:09:39Z) | 22:11:07Z append-only | 2292 / 2293 / 2294 / 2461 (driver boot mới, launch 22:11:17Z gate CLEAR) / — (watcher đã xong) / 2297 / 2302 | 22:11:07Z: main avail 1.500.324 / bal 5.087.740 / load1 5,41 |

- Boot lúc mở đợt: btime 20:35:01Z, boot_id `affda28f-930b-458b-aa1e-c78c310f5299` (50 s trước cuối cửa W294, kiểm trực tiếp `uptime -s` + boot_id + btime /proc/stat 1797194101); 0 daemon T9 lúc mở (lan 294 đã chết/dừng). Kernel 7.0.0-56-generic.
- Gate-check trước relaunch đầu: CLEAR `|| exit 1` mọi đường marker (kit tạo 20:37:53Z, launch 20:38:18Z, FULL294 chạy xong 20:38:46Z — trước marker PRESENT đầu poll 20:43:39Z). **Reboot 22:09:39Z sau GO: relaunch append-only 22:11:07Z (script/log đã có, 0 file mới)**; driver ENOSPC boot mới tạo 22:11:17Z gate CLEAR. Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung (ram-sampler/b2-spikes/marker-watch cũ).
- Khe mù đầu W295: 20:35:51Z–20:38:19Z = 148 s main/live; khe reboot 22:09:30Z (mẫu cuối affda28f) → 22:11:07Z = 97 s.
- **RAM-min 295 LIVE (snapshot ~22:27Z): main min 224.204 @21:16:22Z (n=109) / live min 177.332 @21:25:19Z (n=110); CEILbal 4/4.** Số đóng băng thuộc T10-295/T9-296. Daemon còn chạy lúc kiểm cuối: 5 daemon (marker-295/marker-cũ/b2watch/sampler/autotrigger) + driver 865e7e35; watcher xong, driver affda28f done.

## §4. FULL 294 — RAM-min / B2 #104 / live #112 / birefnet

Script `t9-295-full294.py` (END = 20:35:51Z cuối cửa W294, không phải FREEZE — bài học F-271-T9-2), output `t9-295-full294.out` ghi 20:38:39–46Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail main+live, B2 count 343, suppressed tổng 179).
- **RAM-min 294 ĐẦY ĐỦ-trên-quan-sát = 130.396 main @18:19:25Z / 182.728 live @18:19:24Z (103/103 mẫu, 17:37:38Z–19:19:29Z / 17:37:38Z–19:19:25Z; hai boot d67b0731 n=24 + 2f5e76e4 n=79)**. Main: mean 1.297.359,9, gateA 68/103, <512k 5 (bands [1,1,3]), <300k 2, maxavail 2.743.708 @17:44:38Z (43,61% GUARD), maxbal 6.358.360 (98,67% CEIL), **CEILbal 0**, load1max 13,83, maxgap 61 s. Live: mean 1.317.843,6, gateA 69/103, <512k 4 (bands [1,1,2]), <300k 2, maxavail 2.746.788 @17:44:38Z (43,66% GUARD), maxbal 6.358.360 (98,67%), **CEILbal 0**, load1max 13,83, maxgap 61 s. Min trên boot 2f5e76e4 (bal 5.009.872 = 77,75% CEIL, load1 4,45); min boot d67b0731: main 604.032/live 576.856 @17:48:38Z. Pin/E-247 thuộc T5-295 phán.
- **KHÔNG KỶ LỤC** (live 182.728 cách kỷ lục live 156.960 là 25.768). Snapshot LIVE T9-294 (130.396/182.728 @~19:06Z) giữ nguyên tới cuối quan sát — không mẫu nào thấp hơn sau snapshot, nhưng đuôi mù 4.582 s không quan sát được.
- **Khoảng mù W294:** đầu mù 107 s main/live (17:35:51Z–17:37:38Z); khe reboot 45 s (18:00:39Z→18:01:24Z, maxgap trong mẫu 61 s); đuôi mù 4.582 s main / 4.586 s live (19:19:29Z/19:19:25Z → 20:35:51Z, lan dừng ghi nguyên nhân chưa xác minh + reboot 20:35:01Z ở cuối đuôi). Tổng mù ~4.734 s/10.800 s main (~43,8%) — min chỉ trên mẫu quan sát được.
- **B2 #104 ĐẦY ĐỦ-trên-quan-sát = 343 spike** (đầu 17:37:38Z, cuối 18:46:05Z, load1max 14,97; d67b0731 123 + 2f5e76e4 220; theo giờ 17:123/18:220; top chrome 155, WebKitWebProces 67, MainThread 64, hatch 20, ffmpeg 16, python3 13, privsep-test-fu 3, apt-get 2, find 2, dpkg 1, sum 343, ps-top 0). Theo cửa DECODE-294: S1 0, G1 0, D1 77, GAP-reboot 0, D2 53; W1-294: 0 spike ghi trong ba cửa (b2watch sống, quan sát được). GATE-SUPPRESSED đợt 294: +0 (tổng GIỮ 179). Lưu ý: 0 spike ghi 18:46:05Z–19:19Z khi b2watch còn sống; sau đó mù tới cuối cửa.
- **Live #112 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (103 mẫu, maxavail 2.746.788 = 43,66% GUARD, 0 chạm GUARD; **tổng 12.120 + 103 = 12.223**). **Birefnet 294 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot affda28f = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver tạo + launch 20:38:18Z gate CLEAR, relaunch **0 @20:38:27Z** (headroom 30.000, ceiling 64.262); mid epoch 21:03:19Z rơi trong DECODE nên driver defer 47× (first-blocked 21:03:29Z, blocked-by repo-1/DECODE-MEASURING, gate-clear 21:50:30Z), mid **0 @21:50:36Z**; close **0 @21:51:02Z**, driver done @21:51:02Z. 0 probe ghi trong cửa DECODE/W1.
- **ENOSPC boot 865e7e35 = 0 (1/3) đang đo:** driver tạo + launch 22:11:17Z gate CLEAR (sau reboot 22:09:39Z), relaunch **0 @22:11:25Z** (headroom 30.000/64.256); mid/close epoch sau FREEZE, driver đang chạy lúc nộp — T9-296 xác nhận 3/3 hoặc phán UNDETERMINED nếu boot chết trước.
- **ENOSPC boot 2f5e76e4 = 0 (3/3) ĐÃ ĐÓNG; boot d67b0731 = 0 (1/3) UNDETERMINED; boot c97ba2d7 NO DATA** (parent (e)-294).
- Neo giữ nguyên theo parent (e)-294: set 0 (3/3) #249/#251/#252/#253/#256/#260/#262/#263/#266/#267/#269/#270/#271/#274/#275/#278/#279/#280/#282/#283/#285/#287/#288/#290/#292/#293/#296 + boot affda28f = 0 (3/3) ĐÃ ĐÓNG vào set (số thứ tự parent/T2 phán); UNDETERMINED/NO DATA ngoài set như (e)-294.
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + test `gate_clear` hàm thật TRUE trước launch đầu. Driver gate loop rounds 295..270 + mọi đường -ACTIVE/-MEASURING (không adapt chuỗi).

## §6. DECODE-295 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 20:43:39Z, PRESENT cuối 21:49:47Z (199 poll), CLEAR 21:50:07Z; driver P3: đặt marker 20:47:56Z, **GO 21:49:51Z** (long/a/b/c/d att1 một boot affda28f). S1/G1/D1 chi tiết thuộc P3-295 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script + full294.out 20:37–20:38Z, gate CLEAR từng lần `|| exit 1` mọi đường marker) hoặc sau GO (driver 865e7e35 22:11:17Z, LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER295-ON 21:21:07Z (thiết bị đo, caveat 0 F như SAMPLER294-ON). Driver mid defer 47× trong cửa, 0 probe ghi trong cửa.
- Phân tích FULL294 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-295 — chưa mở lúc nộp, T9 0 ghi tay
- W1-ACTIVE: 0 poll PRESENT tính tới ~22:27Z (marker-watch-295). T9 không ghi tay lần nào trong cửa nào (LIMITS này viết gate CLEAR `|| exit 1`).
- Hệ quả phía T9: b2watch sống, 0 suppressed mới, tổng suppressed GIỮ **179**. Nếu W1 mở sau nộp, suppressed thuộc T9-296 đếm; chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (cuối cửa W294) | 20:35:01Z 13/12 | 2f5e76e4 → affda28f | 2f5e76e4: 9.280 s (18:00:21Z→20:35:01Z) | 50 s trước cuối cửa W294; lan 294 đã dừng ghi từ 19:19:29Z; 0 daemon lúc đợt 295 mở |
| (sau GO-295) | 22:09:39Z 13/12 | affda28f → 865e7e35 | affda28f: 5.678 s (20:35:01Z→22:09:39Z) | Sau GO + driver close; lan relaunch append-only 22:11:07Z; watcher đã xong, cờ đã tạo trước reboot |
- Không reboot nào khác tính tới lúc nộp (boot kiểm trực tiếp mỗi lần kiểm). Nguyên nhân chưa xác minh được (journal volatile). Số thứ tự parent/T2 phán.

## §9. F tự báo + đính chính
- **(1) Lan 294 dừng ghi 19:19:29Z không rõ nguyên nhân** làm đuôi W294 mù ~43,8% cửa — cơ chế giữ lan hiện tại chỉ relaunch ở đầu đợt kế tiếp hoặc khi T9 còn sống trong đợt; lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng (đề xuất §9-286..294 chưa được giao lane). Đợt này T9 còn sống khi reboot 22:09:39Z nên relaunch được trong 88 s — khác biệt duy nhất là T9 chưa nộp.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh ghi; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-296
- **FULL 295** với cửa W295 = [20:35:51Z 13/12, 23:35:51Z 13/12): RAM-min/B2 #105/live #113 (base live 12.223); đầu mù 148 s main/live + khe reboot 97 s; snapshot LIVE ~22:27Z: RAM-min main 224.204 @21:16:22Z (n=109)/live 177.332 @21:25:19Z (n=110), CEILbal 4/4, B2 566 (cuối 22:27:38Z); W1-295 chưa mở lúc T9-295 nộp, suppressed +0 tổng GIỮ 179 tính tới nộp.
- **ENOSPC boot affda28f = 0 (3/3) ĐÃ ĐÓNG; boot 865e7e35 = 0 (1/3) đang đo (driver chạy, mid/close sau FREEZE-295); neo cũ giữ (§5).** Boot mới ở 296 cần driver mới khi gate CLEAR.
- **Daemon lan 295 đang chạy trên boot 865e7e35** (5 daemon + driver; watcher xong, driver affda28f done); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 296: MỘT watcher duy nhất** (T9 sở hữu như 275–295; P3 không chạy watcher riêng — phối hợp giữ nguyên, kiểm process/log P3 lúc mở).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND295_T9_LIMITS.md` — viết sau GO + sau driver affda28f close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round295-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-295 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
