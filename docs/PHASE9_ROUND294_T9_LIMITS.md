# PHASE9_ROUND294_T9_LIMITS.md — T9-294 (sampler / daemon / ENOSPC / FULL 293 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-294)

- **FULL 293: RAM-min ĐẦY ĐỦ-trên-quan-sát = 333.464 main / 343.444 live (86/86); B2 #103 ĐẦY ĐỦ-trên-quan-sát = 254; live #111 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT, tổng 12.120; birefnet 293 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 3/3 (bal == CEIL ở 3 mẫu cuối cả hai sampler).** Cửa W293 = [14:35:51Z, 17:35:51Z) 13/12. KHÔNG KỶ LỤC (live cách kỷ lục 156.960 là 186.484). **Mù ~52,7% cửa: đầu 99 s + đuôi main 5.595 s/live 5.599 s vì reboot 16:02:12Z giết lan 293 và không ai relaunch trên boot c97ba2d7 (16:02:12Z–17:35:05Z)** — mẫu cuối main 16:02:36Z/live 16:02:32Z/marker-watch cuối 16:02:39Z.
- **Suppressed hai cửa W1-293 (attempt1 [16:06:12Z,16:09:56Z], attempt2 [16:10:32Z,16:14:26Z]): +0 GHI NHẬN, tổng GIỮ 179 — nhưng KHÔNG QUAN SÁT ĐƯỢC, không phải 0 đo được:** b2watch đã chết ở reboot 16:02:12Z, trước cả hai cửa; 0 dòng GATE-SUPPRESSED mới, 0 spike ghi trong hai cửa (không daemon). Snapshot trước cửa GIỮ 179 khớp; số suppressed thật trong hai cửa là không biết.
- **Sampler v2 294: CHẠY, chuỗi BẬT 27 → 28 đề xuất — MỘT watcher duy nhất (T9 sở hữu; P3-294 có script trong kit nhưng 0 process watcher của P3, không có `round294-p3/early-rate294.log`).** Early-rate 13/19 = 68,4%; cờ `SAMPLER294-ON` tạo 17:56:39Z sau pass a OK 17:56:35Z.
- **Daemon lan 294 relaunch append-only trên boot sống d67b0731 (btime 17:35:05Z, 46 s trước đợt mở 17:35:51Z) lúc 17:37:38Z, gate CLEAR; reboot GIỮA DECODE 18:00:21Z sang boot 2f5e76e4, lan relaunch append-only 18:01:24Z (0 file mới, marker đang PRESENT); ĐANG CHẠY lúc nộp.** Số thứ tự boot/reboot parent/T2 phán (boot 002c376c khả năng #293 chết 16:02:12Z, c97ba2d7 khả năng #294, d67b0731 khả năng #295, 2f5e76e4 khả năng #296).
- **ENOSPC: boot 2f5e76e4 = 0 (3/3 — ĐÃ ĐÓNG (relaunch 0 @18:21:16Z sau GO, mid 0 @18:46:22Z, close 0 @19:05:24Z sau defer 4× trong W1, driver done @19:05:24Z)); boot d67b0731 = 0 (1/3) UNDETERMINED ứng viên (chỉ relaunch 0 @17:37:40Z, reboot 18:00:21Z giết driver trước mid); boot c97ba2d7 = NO DATA ứng viên (không driver T9, lan chết reboot, không relaunch).**
- **Gate b2watch 294: W1 mở (34 poll PRESENT, đầu 18:52:32Z, cuối 19:04:53Z, có CLEAR 19:01:12Z giữa — hai cửa theo poll), 0 poll suppressed mới, tổng suppressed GIỮ 179.**
- **DECODE-294: T9 0 file ghi tay trong cửa** (mọi file kit tạo 17:37–17:38Z trước marker PRESENT đầu poll 17:42:18Z; trong cửa chỉ daemon-append + cờ SAMPLER294-ON thiết bị đo + early-rate log của watcher; relaunch append-only sau reboot 18:01:24Z dùng script/log đã có, 0 file mới; driver boot mới tạo sau GO).
- **F tự báo: không F ghi-trong-cửa/W1.** Mọi ghi tay đều qua gate-check mọi đường marker (repo-1 + hidden_files + /tmp + round294-t4, cả -ACTIVE và -MEASURING) `|| exit 1` cùng lệnh; bash -n + py_compile + test `gate_clear` hàm thật TRUE trước launch đầu.
- **BẢN NỘP SAU GO (18:20:36Z) + sau driver close (19:05:24Z), TRƯỚC FREEZE (19:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 27 → 28 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-294** (launch 17:37:38Z cùng lan 294, pid 6860; script `round294-t9/early-rate-watcher294.sh`, log ở kit T9, cờ ở `round294-p3/` cho P3 đọc). **Phối hợp P3:** kiểm trực tiếp: P3 kit có `early-rate-watcher294.sh` nhưng 0 process watcher của P3 suốt đợt; lúc nộp không tồn tại `round294-p3/early-rate294.log` — chỉ một log watcher (kit T9) và một lần tạo cờ. Watcher xong 17:56:39Z, trước reboot 18:00:21Z.
- **Early-rate 13/19 = 68,4% > 15% → CHẠY.** Pass a OK 17:56:35Z (driver-294.log); watcher bắt và chạy `early-rate294.py`: files 2 (long + a, trừ smoke), a 4/7, long 9/12 flush ≥ 6 s → 13/19 = 68,4% (neo 293: 11/20 = 55,0%). Cờ `SAMPLER294-ON` mtime 17:56:39Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` — gồm /tmp/W1-ACTIVE + round293-t4 — trước khi touch).
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 17:50:29Z, a OK 17:56:35Z trên boot d67b0731; **reboot 18:00:21Z giữa pass b**; resume b OK 18:09:47Z, c OK 18:15:34Z, d OK + GO 18:20:36Z trên boot 2f5e76e4. Số conc thuộc P3-294 phán — T9 không tính thay.
- **DECODE-294:** marker-watch T9 PRESENT đầu poll 17:42:18Z (DECODE-MEASURING tại hidden_files + repo-1 + /tmp), PRESENT cuối 18:20:26Z, CLEAR từ 18:20:46Z; driver P3 đặt marker 17:45:16Z, đặt lại sau reboot 18:01:38Z, **GO 18:20:36Z**. S1/G1/D1 chi tiết thuộc P3-294 phán.
- **Chuỗi BẬT:** 293 là 27 → 294 là **28 đề xuất**. **Postfix thuộc P2-294, (A) thuộc P3-294** — T9 không phán thay.

## §2. b2watch gate — suppressed W1-293 không quan sát được; W1-294 +0, tổng GIỮ 179

- Gate trên lan 294 (`round294-t9/b2watch-gated-294.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + /tmp + round294..270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **Hai cửa W1-293: suppressed +0 ghi nhận, tổng GIỮ 179, nhưng KHÔNG QUAN SÁT ĐƯỢC** — b2watch 293 chết ở reboot 16:02:12Z (spike cuối 15:42:51Z, mẫu cuối 16:02:36Z), hai cửa 16:06–16:14Z nằm trọn trong khoảng mù; 0 dòng GATE-SUPPRESSED mới (11 dòng toàn log, tổng count cộng awk = 179 khớp), 0 spike ghi trong hai cửa. Đây là hệ quả trực tiếp của lỗ hổng relaunch-sau-reboot-giữa-đợt (§9).
- **W1-294: 34 poll PRESENT (đầu 18:52:32Z, cuối 19:04:53Z, CLEAR 19:01:12Z giữa hai cửa theo poll), b2watch sống suốt (relaunch 18:01:24Z), 0 suppressed mới** (load1 < 3,0 trong cửa; spike cuối trước cửa 18:46:05Z), tổng suppressed GIỮ **179**. Verdict yên thuộc T4-294/parent phán.
- **B2 294 LIVE (snapshot ~19:06Z): 343 spike** từ 17:37:38Z, spike cuối 18:46:05Z. Số ĐẦY ĐỦ thuộc T9-295.

## §3. Daemon — lan 293 chết reboot 16:02:12Z không relaunch; lan 294 hai boot

### §3a. Lan 293 chết 16:02:12Z, đuôi W293 + boot c97ba2d7 mù
- Mẫu cuối main 16:02:36Z / live 16:02:32Z / marker-watch 293 cuối 16:02:39Z / B2 spike cuối 15:42:51Z (toàn bộ nhãn boot 002c376c). Reboot 16:02:12Z sang c97ba2d7; **không ai relaunch trong 16:02:12Z–17:35:05Z** (0 mẫu sau 16:02:36Z trong cả hai log), hệ quả FULL 293 đuôi mù 5.595/5.599 s (§4) + suppressed W1-293 không quan sát được (§2) + ENOSPC c97ba2d7 NO DATA ứng viên (§5). Lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng như §9-286..293 — nay thêm biến thể reboot giữa đợt sau khi T9 đã nộp (T9-293 nộp 15:19Z, reboot 16:02Z). Lan 294 launch bằng setsid/nohup tách session như 281–293.

### §3b. Lan 294 trên boot d67b0731 → 2f5e76e4
| Lan | Boot | Relaunch | Pids ps-xác-minh (marker-294/marker-cũ/b2watch/driver/watcher/autotrigger/sampler) | Mẫu đầu |
|---|---|---|---|---|
| 294 (d67b0731) | d67b0731 (btime 17:35:05Z) | 17:37:38Z | 6856 / 6857 / 6858 / 6859 (driver, chết reboot) / 6860 (watcher, xong 17:56:39Z) / 6864 / 6865 | 17:37:38Z: main avail 1.649.048 / bal 4.812.140 / load1 5,35; live avail 1.648.576 |
| 294 (2f5e76e4) | 2f5e76e4 (btime 18:00:21Z) | 18:01:24Z append-only | 1962 / 1963 / 1964 / 11345 (driver boot mới, launch sau GO 18:21:15Z, done 19:05:24Z) / — (watcher đã xong) / 1967 / 1968 | 18:01:24Z: main avail 1.613.452 / bal 5.013.452 / load1 2,36 |

- Boot lúc mở đợt: btime 17:35:05Z, boot_id `d67b0731-22cb-4518-9e6b-0ed344bd6fcf` (46 s trước đợt mở, kiểm trực tiếp). Kiểm ps trực tiếp lúc mở: 0 daemon T9.
- Gate-check trước relaunch đầu: CLEAR với `|| exit 1` thật sự mọi đường marker (kit tạo 17:37–17:38Z, launch 17:37:38Z). DECODE marker PRESENT đầu poll 17:42:18Z, sau relaunch ~4,7 phút. **Reboot 18:00:21Z giữa DECODE (pass b): relaunch append-only 18:01:24Z ngay cả khi marker PRESENT — script/log đã có, 0 file mới** (tiền lệ handoff T9); driver ENOSPC boot mới chờ GO mới tạo file. Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 293.
- Khe mù đầu W294: 17:35:51Z–17:37:38Z = 107 s main/live; khe reboot 18:00:39Z (mẫu cuối d67b0731) → 18:01:24Z = 45 s.
- **RAM-min 294 LIVE (snapshot ~19:06Z): main min 130.396 @18:19:25Z (n=89) / live min 182.728 @18:19:24Z (n=89); CEILbal 0/0.** Số đóng băng thuộc T10-294/T9-295. Daemon còn chạy lúc kiểm cuối: 5 daemon (marker-294/marker-cũ/b2watch/sampler/autotrigger); driver done @19:05:24Z, watcher xong 17:56:39Z.

## §4. FULL 293 — RAM-min / B2 #103 / live #111 / birefnet

Script `t9-294-full293.py` (END = 17:35:51Z cuối cửa W293, không phải FREEZE — bài học F-271-T9-2), output `t9-294-full293.out` ghi 17:37–17:38Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail main+live, B2 count 254, suppressed tổng 179).
- **RAM-min 293 ĐẦY ĐỦ-trên-quan-sát = 333.464 main @15:59:36Z / 343.444 live @15:59:32Z (86/86 mẫu, 14:37:30Z–16:02:36Z / 14:37:30Z–16:02:32Z; một boot 002c376c)**. Main: mean 1.344.236,5, gateA 59/86, <512k 6 (một band dài 6), <300k 0, maxavail 2.873.956 @14:44:31Z (45,68% GUARD), maxbal 6.443.824 (100,00% CEIL), **CEILbal 3**, load1max 10,46, maxgap 61 s. Live: mean 1.343.435,1, gateA 58/86, <512k 6, <300k 0, maxavail 2.873.692 @14:44:31Z (45,68% GUARD), maxbal 6.443.824 (100,00%), **CEILbal 3**, load1max 10,50, maxgap 61 s. CEILbal ở 3 mẫu cuối cả hai sampler (main 16:00:36Z/16:01:36Z/16:02:36Z) — pin/E-247 thuộc T5-294 phán, T9 không phán thay.
- **KHÔNG KỶ LỤC** (live 343.444 cách kỷ lục live 156.960 là 186.484). Snapshot LIVE T9-293 (534.604/671.404 @~15:18Z) bị vượt xuống sau snapshot.
- **Khoảng mù W293:** đầu mù 99 s main/live (14:35:51Z–14:37:30Z); không khe giữa (maxgap 61 s); đuôi mù 5.595 s main / 5.599 s live (16:02:36Z/16:02:32Z → 17:35:51Z, reboot 16:02:12Z + không relaunch trên c97ba2d7). Tổng mù ~5.694 s/10.800 s main (~52,7%) — min chỉ trên mẫu quan sát được, đuôi mù chứa trọn hai cửa W1-293.
- **B2 #103 ĐẦY ĐỦ-trên-quan-sát = 254 spike** (đầu 14:37:30Z, cuối 15:42:51Z, load1max 11,71; một boot 002c376c; theo giờ 14:83/15:171; top chrome 125, MainThread 48, WebKitWebProces 28, ffmpeg 26, hatch 14, python3 8, apt-get 3, find 1, stat 1, sum 254, ps-top 0). Theo cửa DECODE-293: S1 24, G1 6, D1 60; W1-293: 0 spike ghi trong hai cửa (b2watch đã chết — không quan sát được, §2). GATE-SUPPRESSED đợt 293: +0 ghi nhận (tổng GIỮ 179, không quan sát được trong W1). Lưu ý: 0 spike ghi 15:42:51Z–16:02Z khi b2watch còn sống; sau đó mù tới cuối cửa.
- **Live #111 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (86 mẫu, maxavail 2.873.692 = 45,68% GUARD, 0 chạm GUARD; **tổng 12.034 + 86 = 12.120**). **Birefnet 293 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot 2f5e76e4 = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver tạo + launch 18:21:15Z gate CLEAR (sau GO 18:20:36Z), relaunch **0 @18:21:16Z** (headroom 30.000, ceiling 64.256); mid **0 @18:46:22Z**; close epoch 19:01:15Z rơi trong W1 nên driver defer 4× (first-blocked 19:01:23Z, blocked-by repo-1/W1-ACTIVE), close **0 @19:05:24Z**, driver done @19:05:24Z. 0 probe ghi trong cửa DECODE/W1.
- **ENOSPC boot d67b0731 = 0 (1/3) UNDETERMINED ứng viên:** relaunch **0 @17:37:40Z** (headroom 30.000/64.256); reboot 18:00:21Z giết driver trước mid (epoch 18:02:38Z) — ngoài set 0 (3/3), parent/T2 phán.
- **ENOSPC boot c97ba2d7 = NO DATA ứng viên:** không driver T9 (lan chết reboot 16:02:12Z sau khi T9-293 đã nộp, không relaunch) — ngoài set, parent/T2 phán.
- Neo giữ nguyên: **#293 khả năng (002c376c)/#292/#290/#288/#287/#285/#283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG** + boot 2f5e76e4 = 0 (3/3) ĐÃ ĐÓNG vào set; **#291/#289 = NO DATA FINAL**, **#286 = 0 (1/3) UNDETERMINED ngoài set**, **#284/#281/#268 NO DATA FINAL ngoài set**, **#277 = 0 (1/3)**, **#276 = 0 (2/3)**, **#273 = 0 (1/3)**, **#272 = 0 (2/3)** UNDETERMINED ngoài set, **#265 = 1/3 UNDETERMINED** (parent xác nhận số thứ tự boot).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + test `gate_clear` hàm thật trước launch đầu. Driver gate dạng loop rounds 294..270 + mọi đường -ACTIVE/-MEASURING (không adapt chuỗi) — họ lỗi quote adapt 275–286 không tái phát đợt này.

## §6. DECODE-294 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 17:42:18Z, PRESENT cuối 18:20:26Z, CLEAR 18:20:46Z; driver P3: đặt marker 17:45:16Z, reboot giữa pass b 18:00:21Z, đặt lại 18:01:38Z, **GO 18:20:36Z** (long/a att1 boot d67b0731, b/c/d resume-att1 boot 2f5e76e4). S1/G1/D1 chi tiết thuộc P3-294 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script + full293.out 17:37–17:38Z, gate CLEAR từng lần với `|| exit 1` mọi đường marker) hoặc sau GO (driver boot mới 18:21:15Z, LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER294-ON 17:56:39Z (thiết bị đo, như SAMPLER293-ON caveat 0 F ở §6-293), relaunch append-only sau reboot 18:01:24Z (script/log đã có, 0 file mới — tự khai tại đây theo (p)(8)-293). Driver d67b0731 chết reboot trước mid, 0 probe ghi trong cửa.
- Phân tích FULL293 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-294 — cửa mở, T9 0 ghi tay, 0 suppressed mới
- W1-ACTIVE: 34 poll PRESENT (đầu 18:52:32Z, cuối 19:04:53Z, CLEAR 19:01:12Z giữa — hai cửa theo poll; mốc cửa chính xác thuộc T4-294 phán). T9 không ghi tay lần nào trong cửa (LIMITS này viết sau cửa đóng + driver close, gate CLEAR `|| exit 1`).
- Hệ quả phía T9: b2watch sống suốt cửa, 0 suppressed mới, tổng suppressed GIỮ **179**; 0 spike ghi trong cửa. Driver close defer 4× trong cửa, 0 probe ghi trong cửa. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (giữa đợt 293) | 16:02:12Z 13/12 | 002c376c → c97ba2d7 | 002c376c: 5.224 s (14:35:08Z→16:02:12Z) | Sau khi 12/13 lane nộp; lan 293 chết, không relaunch |
| (trước đợt 294) | 17:35:05Z 13/12 | c97ba2d7 → d67b0731 | c97ba2d7: 5.573 s (16:02:12Z→17:35:05Z) | 46 s trước đợt mở; 0 daemon lúc mở; boot c97ba2d7 mù toàn bộ phía T9 |
| (giữa DECODE-294) | 18:00:21Z 13/12 | d67b0731 → 2f5e76e4 | d67b0731: 1.516 s (17:35:05Z→18:00:21Z) | Giữa pass b; lan relaunch append-only 18:01:24Z; watcher đã xong, cờ đã tạo trước reboot |
- Không reboot nào khác tính tới lúc nộp (boot kiểm trực tiếp mỗi poll). Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **(1) Lan 293 chết reboot 16:02:12Z + không relaunch trên c97ba2d7** làm đuôi W293 mù ~52,7% cửa, suppressed W1-293 không quan sát được, ENOSPC c97ba2d7 NO DATA ứng viên — cơ chế giữ lan hiện tại chỉ relaunch ở đầu đợt kế tiếp hoặc khi T9 còn sống trong đợt; lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng (đề xuất §9-286..293 chưa được giao lane), nay thêm biến thể reboot giữa đợt sau khi T9 nộp. Đợt này T9 còn sống khi reboot giữa DECODE nên relaunch được trong 63 s — khác biệt duy nhất là T9 chưa nộp.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check mọi đường marker `|| exit 1` thật sự cùng lệnh ghi; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-295
- **FULL 294** với cửa W294 = [17:35:51Z 13/12, 20:35:51Z 13/12): RAM-min/B2 #104/live #112 (base live 12.120); đầu mù 107 s main/live + khe reboot 45 s; snapshot LIVE ~19:06Z: RAM-min main 130.396 @18:19:25Z (n=89)/live 182.728 @18:19:24Z (n=89), CEILbal 0/0, B2 343 (cuối 18:46:05Z); W1-294 34 poll PRESENT, suppressed +0 tổng GIỮ 179.
- **ENOSPC boot 2f5e76e4 = 0 (3/3) ĐÃ ĐÓNG; boot d67b0731 = 0 (1/3) UNDETERMINED ứng viên; boot c97ba2d7 NO DATA ứng viên; neo cũ giữ (§5).** Boot mới ở 295 cần driver mới khi gate CLEAR.
- **Daemon lan 294 đang chạy trên boot 2f5e76e4** (5 daemon; driver done, watcher xong); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 295: MỘT watcher duy nhất** (T9 sở hữu như 275–294; P3 không chạy watcher riêng — phối hợp giữ nguyên, kiểm process/log P3 lúc mở).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND294_T9_LIMITS.md` — viết sau GO + sau driver close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round294-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-294 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
