# PHASE9_ROUND287_T9_LIMITS.md — T9-287 (sampler / daemon / ENOSPC / FULL 286 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-287)

- **FULL 286: RAM-min ĐẦY ĐỦ-trên-quan-sát = 266.672 main / 202.508 live (107/107) — KHỚP T5-287 TUYỆT ĐỐI; B2 #96 ĐẦY ĐỦ-trên-quan-sát = 342; live #104 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT, tổng 11.466; birefnet 286 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 8/8.** Cửa W286 = [17:35:51Z, 20:35:51Z). KHÔNG KỶ LỤC (live cách kỷ lục 156.960 là 45.548). **Đuôi mù main 4.291 s / live 4.296 s (mù tổng main ~41,0% / live ~41,1% cửa) vì lan 286 dừng ~19:24:2xZ giữa đời boot #282 và KHÔNG ai relaunch suốt phần đời #282 còn lại (boot sống tới 20:35:07Z)** — lớp "lan dừng giữa đời boot" như 277/279/280/281/282/283/284, khác 285 (reboot giết lan).
- **Sampler v2 287: CHẠY, chuỗi BẬT 20 → 21 — MỘT watcher duy nhất (T9 sở hữu; P3-287 không chạy watcher riêng — không có `round287-p3/early-rate287.log`).** Early-rate 15/20 = 75,0% (a 5/7, long 10/13); cờ `SAMPLER287-ON` tạo 20:57:57Z sau pass a OK.
- **Daemon lan 287 relaunch append-only trên boot sống 63cc1f8f (khả năng #283, btime 20:35:07Z) lúc 20:37:10Z, gate CLEAR, ĐANG CHẠY lúc nộp.** Kiểm ps lúc mở đợt: 0 daemon (boot mới, reboot khả năng #102 44 s trước đợt mở). Không reboot giữa đợt tính tới lúc nộp.
- **ENOSPC boot 63cc1f8f (khả năng #283) = 0 (3/3 — ĐÃ ĐÓNG (relaunch 0 @20:37:13Z, mid 0 @21:17:15Z sau defer DECODE 15×, close 0 @21:17:38Z, driver done 21:17:38Z))**. Neo giữ: #282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG, #281 = 0/3 NO DATA FINAL (ngoài set), #277 = 0 (1/3), #276 = 0 (2/3), #273 = 0 (1/3), #272 = 0 (2/3) UNDETERMINED ngoài set, #268 = 0/3 NO DATA FINAL, #265 = 1/3 UNDETERMINED.
- **Gate b2watch 287: tính tới lúc nộp 0 cửa W1 (marker-watch 0 poll W1-ACTIVE); 0 poll suppressed mới, tổng suppressed GIỮ 152.**
- **DECODE-287: T9 0 file ghi tay trong cửa** (mọi file kit tạo 20:37Z trước marker PRESENT đầu poll 20:41:30Z; trong cửa chỉ daemon-append + cờ SAMPLER287-ON thiết bị đo + early-rate log của watcher; driver-283 mid defer qua DECODE, 0 probe ghi trong cửa).
- **F tự báo: không F ghi-trong-cửa/W1.** Driver-283 viết lại gate dạng loop rounds 287..270 thay adapt chuỗi (tránh họ lỗi quote 275–286); bash -n + test `gate_clear` hàm thật TRUE trước launch — 0 daemon chạy trên bản lỗi.
- **BẢN NỘP SAU GO (21:16:31Z) + sau driver-283 close (21:17:38Z), TRƯỚC FREEZE (22:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 20 → 21, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-287** (launch 20:37:10Z cùng lan 287, pid 3521; script `round287-t9/early-rate-watcher287.sh`, log ở kit T9, cờ ở `round287-p3/` cho P3 đọc). **Phối hợp P3:** kiểm trực tiếp lúc nộp: không tồn tại `round287-p3/early-rate287.log`; chỉ một log watcher (kit T9) và một lần tạo cờ. Watcher xong 20:57:57Z.
- **Early-rate 15/20 = 75,0% > 15% → CHẠY.** Pass a OK 20:57:52Z (driver-287.log); watcher bắt 20:57:57Z và chạy `early-rate287.py`: files 2 (long + a, trừ smoke), a 5/7, long 10/13 flush ≥ 6 s → 15/20 = 75,0% (neo 286: 13/20 = 65,0%). Cờ `SAMPLER287-ON` mtime 20:57:57Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` trước khi touch).
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 20:50:02Z, a OK 20:57:52Z, b OK 21:05:10Z, c/d OK trước GO 21:16:31Z (d OK 21:16:31Z); `conc287-{b,c,d}.log` tồn tại (50/49/50 dòng). Số conc thuộc P3-287 phán — T9 không tính thay.
- **DECODE-287:** marker-watch T9 PRESENT đầu poll 20:41:30Z, CLEAR một poll 20:44:31Z, PRESENT lại 20:44:51Z, PRESENT cuối 21:16:13Z, CLEAR 21:16:33Z; driver P3 **GO 21:16:31Z** (toàn bộ pass att1, không reboot giữa cửa). S1/G1/D1 chi tiết thuộc P3-287 phán.
- **Chuỗi BẬT:** 286 là 20 → 287 là **21**. **Postfix thuộc P2-287, (A) thuộc P3-287** — T9 không phán thay.

## §2. b2watch gate — tổng suppressed GIỮ 152 tại snapshot

- Gate trên lan 287 (`round287-t9/b2watch-gated-287.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + round287/286/285/284/283/282/281/280/279/278/277/276/275/274/273/272/271/270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-287 tính tới lúc nộp: 0 cửa** (marker-watch 0 poll W1-ACTIVE tới snapshot). Nếu W1 mở sau khi T9 nộp, b2watch gate vẫn suppress ghi trong cửa và flush GATE-SUPPRESSED sau khi marker dọn — T9-288 đếm. Verdict yên thuộc T4-287/parent phán.
- **Tổng suppressed toàn thời gian: 152** (0 dòng GATE-SUPPRESSED mới đợt 287; 10 dòng toàn log, dòng cuối count=8 @13:01:31Z đợt 284; tổng count cộng awk = 152 khớp).
- **B2 287 LIVE (snapshot 21:20Z): 200 spike** từ 20:37:10Z, spike cuối 21:20:43Z. Số ĐẦY ĐỦ thuộc T9-288.

## §3. Daemon — lan 286 dừng giữa đời #282 ~19:24Z, không relaunch; lan 287 trên 63cc1f8f

### §3a. Lan 286 dừng ~19:24Z giữa đời boot #282
- Mẫu cuối main 19:24:20Z / live 19:24:15Z / marker-286 cuối 19:24:22Z (toàn bộ nhãn boot 192c7eb0); B2 spike cuối 18:44:28Z (load1 < 3 sau đó trong phần lan còn sống — không phải bằng chứng giờ chết). **0 mẫu từ ~19:24Z tới khi lan 287 relaunch 20:37:10Z, dù boot #282 sống tới 20:35:07Z** — hệ quả FULL 286 đuôi mù 4.291/4.296 s (§4). Driver-282 đã done 18:19:44Z nên ENOSPC #282 không mất điểm close. Nguyên nhân lan dừng CHƯA XÁC MINH ĐƯỢC (mẫu cuối bal = CEIL 6.443.824, avail 284.336, load1 0,38 — không kết luận nguyên nhân từ số này; pin/E-247 thuộc T5-287 phán: pin #282 KĐDK FINAL-có-CEIL). Lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng như §9-286. Lan 287 launch bằng setsid/nohup tách session như 281–286.

### §3b. Lan 287 trên boot 63cc1f8f
| Lan | Boot | Relaunch | Pids ps-xác-minh (marker-cũ/marker-287/b2watch/sampler/driver/watcher/autotrigger) | Mẫu đầu |
|---|---|---|---|---|
| 287 (63cc1f8f) | 63cc1f8f (khả năng #283) | 20:37:10Z | 3514 / 3515 / 3516 / 3519 / 3520 (driver-283) / 3521 / 3523 | 20:37:10Z: main avail 1.194.720 / bal 5.203.924 / load1 4,72; live 20:37:10Z avail 1.190.040 |

- Boot lúc mở đợt: btime 20:35:07Z, boot_id `63cc1f8f-d52a-4889-b51f-37b4a5075ba1` (khả năng #283/reboot #102; 44 s trước đợt mở). Kiểm ps trực tiếp lúc mở: 0 daemon.
- Gate-check trước relaunch: CLEAR với `gate || exit 1` thật sự (kit tạo 20:37Z, launch 20:37:10Z). DECODE marker PRESENT đầu poll 20:41:30Z, sau relaunch ~4,3 phút. Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 286.
- Khe mù đầu W287: 20:35:51Z–20:37:10Z = 79 s main/live.
- **RAM-min 287 LIVE (snapshot 21:20Z): main min 510.728 @20:45:11Z / live min 342.672 @20:45:11Z (n=44/44); maxavail main 2.669.328 / live 2.686.104; CEILbal 0/0.** Số đóng băng thuộc T10-287/T9-288. Daemon còn chạy lúc kiểm 21:20Z: 5 daemon (marker-cũ/marker-287/b2watch/sampler/autotrigger); driver-283 done 21:17:38Z, watcher xong 20:57:57Z.

## §4. FULL 286 — RAM-min / B2 #96 / live #104 / birefnet (KHỚP T5-287 TUYỆT ĐỐI)

Script `t9-287-full286.py` (END = 20:35:51Z cuối cửa W286, không phải FREEZE — bài học F-271-T9-2), output `t9-287-full286.out` ghi 20:37Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail/CEIL/mean cả main+live, B2 count 342, suppressed tổng 152); **T5-287 khớp T9 từng số headline (main/live/B2/live104/CEILbal) — FULL-vs-FULL.**
- **RAM-min 286 ĐẦY ĐỦ-trên-quan-sát = 266.672 main @19:23:20Z / 202.508 live @18:02:14Z (107/107 mẫu, 17:38:13Z–19:24:20Z / 17:38:13Z–19:24:15Z; toàn bộ nhãn boot 192c7eb0)**. Main: mean 1.104.782,0, gateA 53/107, <512k 18, <300k 4, maxavail 2.301.144 @18:38:18Z (36,58% GUARD), maxbal 6.443.824 (100,00% CEIL), CEILbal 8, load1max 10,82, maxgap 61 s. Live: mean 1.099.565,3, gateA 54/107, <512k 19, <300k 5, maxavail 2.278.016 @17:51:14Z (36,21% GUARD), maxbal 6.443.824 (100,00%), CEILbal 8, load1max 10,82, maxgap 61 s.
- **KHÔNG KỶ LỤC** (live 202.508 cách kỷ lục live 156.960 là 45.548 — gần nhưng chưa phá, khớp T5-287). **CEILbal 8/8** (runs 2/3/3 theo T5-287; pin/E-247 thuộc T5-287 phán — T9 không phán thay).
- **Khoảng mù W286:** đầu mù 142 s main/live (17:35:51Z–17:38:13Z); đuôi mù 4.291 s main / 4.296 s live (19:24:20Z/19:24:15Z → 20:35:51Z, lan dừng giữa đời #282 + không relaunch). Tổng mù ~4.433 s/10.800 s main (~41,0%), ~4.438 s live (~41,1%) — min chỉ trên mẫu quan sát được.
- **B2 #96 ĐẦY ĐỦ-trên-quan-sát = 342 spike** (đầu 17:38:13Z, cuối 18:44:28Z, load1max 11,50; toàn bộ nhãn 192c7eb0; theo giờ 17:130/18:212; top chrome 162, MainThread 56, python3 43, hatch 30, WebKitWebProces 26, ffmpeg 23, find 1, esbuild 1, sum 342, ps-top 0). Theo cửa DECODE-286: S1 14, G1 8, D1 121; W1-286: 0 cửa. GATE-SUPPRESSED đợt 286: 0 mới (tổng GIỮ 152).
- **Live #104 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (107 mẫu, maxavail 2.278.016 = 36,21% GUARD, 0 chạm GUARD; **tổng 11.359 + 107 = 11.466**). **Birefnet 286 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot 63cc1f8f (khả năng #283) = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver-283 tạo + launch 20:37:10Z gate CLEAR (trước DECODE), relaunch **0 @20:37:13Z** (headroom 30.000, ceiling 64.256); mid epoch 21:02:10Z rơi trong cửa DECODE nên wait_gate defer 15× (first-blocked 21:02:14Z, gate-clear 21:17:14Z), mid **0 @21:17:15Z**; close epoch 21:17:10Z đã qua khi mid xong, close **0 @21:17:38Z**, driver done 21:17:38Z. 0 probe ghi trong cửa DECODE/W1.
- Neo giữ nguyên: **#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG**, **#281 = 0/3 NO DATA FINAL ngoài set**, **#277 = 0 (1/3)**, **#276 = 0 (2/3)**, **#273 = 0 (1/3)**, **#272 = 0 (2/3)** UNDETERMINED ngoài set, **#268 NO DATA FINAL**, **#265 = 1/3 UNDETERMINED**; thêm 63cc1f8f = 0 (3/3) ĐÃ ĐÓNG vào set (parent xác nhận số thứ tự).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + test `gate_clear` hàm thật trước launch. Driver-283 viết gate dạng loop rounds 287..270 (không adapt chuỗi) — họ lỗi quote adapt 275–286 không tái phát đợt này.

## §6. DECODE-287 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 20:41:30Z, CLEAR một poll 20:44:31Z, PRESENT lại 20:44:51Z, PRESENT cuối 21:16:13Z, CLEAR 21:16:33Z; driver P3: **GO 21:16:31Z**. S1/G1/D1 chi tiết thuộc P3-287 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script + full286.out 20:37Z, gate CLEAR từng lần với `|| exit 1`) hoặc sau GO (START-287.txt + LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER287-ON 20:57:57Z (thiết bị đo, như SAMPLER286-ON caveat 0 F ở (n)-286). Driver-283 mid defer qua DECODE, 0 probe ghi trong cửa.
- Phân tích FULL286 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-287 — 0 cửa tính tới lúc nộp, T9 0 ghi tay, 0 suppressed mới
- W1-ACTIVE: 0 poll PRESENT trong marker-watch tính tới snapshot nộp (CLEAR). Nếu W1 mở sau khi T9 nộp, b2watch gate vẫn suppress ghi trong cửa và flush GATE-SUPPRESSED sau khi marker dọn — T9-288 đếm.
- Hệ quả phía T9: 0 poll suppressed mới, tổng suppressed GIỮ 152; T9 0 lần ghi tay trong mọi cửa W1. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (trước đợt) | 20:35:07Z | #282 192c7eb0 → 63cc1f8f (khả năng #283) | #282: 10.876 s (17:33:51Z → 20:35:07Z) | 44 s trước đợt mở; lan 286 đã dừng từ ~19:24Z giữa đời #282, không relaunch |
- Không reboot giữa đợt 287 tính tới lúc nộp (boot kiểm trực tiếp mỗi poll). Số thứ tự reboot/boot theo khả năng #283/#102, parent/T2 phán THẬT/KHÔNG + số thứ tự. Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **(1) Lan 286 dừng giữa đời boot #282 (~19:24Z) + không relaunch** làm đuôi W286 mù ~41% cửa — cơ chế giữ lan hiện tại chỉ relaunch ở đầu đợt kế tiếp; lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng (đề xuất §9-286 chưa được giao lane). Nguyên nhân lan dừng chưa xác minh được.
- **(2) Driver gate viết lại dạng loop** thay adapt chuỗi: họ lỗi quote adapt (275–286, bắt bằng test hàm thật mỗi đợt) không còn đường tái phát ở driver; b2watch/marker-watch/watcher vẫn adapt chuỗi + bash -n kiểm trước launch, 0 lỗi đợt này.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check `|| exit 1` thật sự cùng lệnh ghi; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-288
- **FULL 287** với cửa W287 = [20:35:51Z, 23:35:51Z): RAM-min/B2 #97/live #105 (base live 11.466); đầu mù 79 s main/live; snapshot LIVE 21:20Z: RAM-min main 510.728/live 342.672 (n=44/44), CEILbal 0/0, B2 200 (cuối 21:20:43Z); W1-287 0 cửa tính tới lúc nộp T9 (kiểm lại marker-watch), suppressed tổng 152.
- **ENOSPC 63cc1f8f (khả năng #283) = 0 (3/3) ĐÃ ĐÓNG; #282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG; #281 = 0/3 NO DATA FINAL; #277 = 0 (1/3); #276 = 0 (2/3); #273 = 0 (1/3); #272 = 0 (2/3); #268 NO DATA FINAL; #265 = 1/3 UNDETERMINED.** Boot mới ở 288 cần driver mới khi gate CLEAR.
- **Daemon lan 287 đang chạy trên boot 63cc1f8f** (5 daemon; driver-283 done, watcher xong); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 288: MỘT watcher duy nhất** (T9 sở hữu như 275–287; P3 không chạy watcher riêng — phối hợp giữ nguyên).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND287_T9_LIMITS.md` — viết sau GO + sau driver-283 close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round287-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-287 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
