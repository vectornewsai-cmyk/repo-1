# PHASE9_ROUND284_T9_LIMITS.md — T9-284 (sampler / daemon / ENOSPC / FULL 283 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-284)

- **FULL 283: RAM-min ĐẦY ĐỦ-trên-quan-sát = 182.456 main / 255.316 live (110/110) — KHỚP T5-284 TUYỆT ĐỐI; B2 #93 ĐẦY ĐỦ-trên-quan-sát = 415; live #101 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT, tổng 11.195; birefnet 283 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 0/0.** Cửa W283 = [08:35:51Z, 11:35:51Z). KHÔNG KỶ LỤC. Đuôi mù 4.167/4.170 s (~38,6% cửa) vì lan 283 dừng 10:26:24Z/10:26:21Z GIỮA đời boot #278 (chết 11:33:29Z) — cùng lớp lan dừng giữa đời boot đợt 277/279/280/281/282/283, nguyên nhân chưa xác minh được.
- **Sampler v2 284: CHẠY, chuỗi BẬT 17 → 18 — MỘT watcher duy nhất (T9 sở hữu; P3-284 không chạy watcher riêng — không có `round284-p3/early-rate284.log`).** Early-rate 16/20 = 80,0% (long 10/13, a 6/7); `SAMPLER284-ON` tạo 12:00:50Z sau pass a OK.
- **Daemon lan 284 relaunch append-only trên boot sống 397c96f1 (khả năng #279, btime 11:33:29Z) lúc 11:37:33Z, gate CLEAR, ĐANG CHẠY lúc nộp.** Kiểm ps lúc mở đợt: 0 daemon (boot mới). Không reboot giữa đợt tính tới lúc nộp.
- **ENOSPC boot 397c96f1 (khả năng #279) = 0 (3/3 — ĐÃ ĐÓNG (relaunch 0 @11:37:38Z, mid 0 @12:20:41Z sau defer DECODE 18×, close 0 @12:21:04Z, driver done 12:21:04Z))**. Neo giữ: #278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG, #277 = 0 (1/3), #276 = 0 (2/3), #273 = 0 (1/3), #272 = 0 (2/3) UNDETERMINED ngoài set, #268 = 0/3 NO DATA FINAL, #265 = 1/3 UNDETERMINED.
- **Gate b2watch 284: tính tới lúc nộp 0 cửa W1 (marker-watch 0 poll W1-ACTIVE; T4 còn poll chờ blockers); 0 poll suppressed mới, tổng suppressed GIỮ 144.**
- **DECODE-284: T9 0 file ghi tay trong cửa** (mọi file kit tạo 11:37–11:38Z trước marker PRESENT đầu poll 11:43:34Z; trong cửa chỉ daemon-append + cờ SAMPLER284-ON thiết bị đo + early-rate log của watcher; driver-279 mid defer qua DECODE, 0 probe ghi trong cửa).
- **F tự báo: không F ghi-trong-cửa/W1. Lỗi adapt quote ở driver-279 (thêm round284-t4 chạm dạng `[ ! -e ... ]` + mất round283-t4) bị test `gate_clear` hàm thật bắt TRƯỚC launch, sửa xong test TRUE mới launch — 0 daemon chạy trên bản lỗi (như 281/282/283).**
- **BẢN NỘP SAU GO (12:20:31Z) + sau driver-279 close (12:21:04Z), TRƯỚC FREEZE (~13:35:51Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 17 → 18, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-284** (launch 11:37:33Z cùng lan 284, pid 6895; script `round284-t9/early-rate-watcher284.sh`, log ở kit T9, cờ ở `round284-p3/` cho P3 đọc). **Phối hợp P3:** kit P3-284 có sẵn script watcher copy từ template nhưng P3 không launch — kiểm trực tiếp lúc nộp: không tồn tại `round284-p3/early-rate284.log`; chỉ một log watcher (kit T9) và một lần tạo cờ. Watcher xong 12:00:50Z.
- **Early-rate 16/20 = 80,0% > 15% → CHẠY.** Pass a OK 12:00:41Z (driver-284.log); watcher bắt và chạy `early-rate284.py`: files 2 (long + a, trừ smoke), long 10/13 flush ≥ 6 s, a 6/7 → 16/20 = 80,0% (neo 283: 12/18 = 66,7%). Cờ `SAMPLER284-ON` mtime 12:00:50Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` trước khi touch).
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 11:51:50Z, a OK 12:00:41Z, b OK 12:06:27Z, c OK 12:13:17Z, d OK 12:20:31Z; `conc284-{b,c,d}.log` tồn tại (49/50/49 dòng). Số conc thuộc P3-284 phán — T9 không tính thay.
- **DECODE-284:** marker-watch T9 PRESENT đầu poll 11:43:34Z, PRESENT cuối 12:20:16Z, CLEAR 12:20:36Z; driver P3 đặt marker 11:46:39Z, **GO 12:20:31Z** (5/5 pass att1, không reboot giữa cửa). S1/G1/D1 chi tiết thuộc P3-284 phán.
- **Chuỗi BẬT:** 283 là 17 → 284 là **18**. **Postfix thuộc P2-284, (A) thuộc P3-284** — T9 không phán thay.

## §2. b2watch gate — tổng suppressed GIỮ 144 tại snapshot

- Gate trên lan 284 (`round284-t9/b2watch-gated-284.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + round284/283/282/281/280/279/278/277/276/275/274/273/272/271/270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-284 tính tới lúc nộp: 0 cửa** (marker-watch 0 poll W1-ACTIVE tới snapshot; T4 poll-t4.log còn chờ blockers). Nếu W1 mở sau khi T9 nộp, b2watch gate vẫn suppress ghi trong cửa và flush GATE-SUPPRESSED sau khi marker dọn — T9-285 đếm. Verdict yên thuộc T4-284/parent phán.
- **Tổng suppressed toàn thời gian: 144** (0 dòng GATE-SUPPRESSED mới đợt 284; 9 dòng toàn log, dòng cuối count=1 @00:53:00Z đợt 280).
- **B2 284 LIVE (snapshot 12:39Z): 370 spike** từ 11:37:33Z, spike cuối 12:39:37Z. Số ĐẦY ĐỦ thuộc T9-285.

## §3. Daemon — lan 283 dừng giữa đời #278; lan 284 trên 397c96f1

### §3a. Lan 283 dừng 10:26Z giữa đời boot #278, không relaunch giữa hai đợt
- Mẫu cuối main 10:26:24Z / live 10:26:21Z / marker-283 cuối 10:26:06Z / B2 cuối 09:58:20Z (boot #278 0fdc00b1); #278 sống tiếp tới 11:33:29Z (4.025 s sau khi lan dừng). **0 mẫu từ 10:26:24Z tới khi lan 284 relaunch 11:37:33Z** — hệ quả FULL 283 đuôi mù 4.167/4.170 s (§4). Driver-278 đã done 10:09:50Z nên ENOSPC #278 không mất điểm close. Nguyên nhân chưa xác minh được; lan 284 launch bằng setsid/nohup tách session như 281/282/283.

### §3b. Lan 284 trên boot 397c96f1
| Lan | Boot | Relaunch | Pids ps-xác-minh (b2watch/marker-cũ/marker-284/sampler/driver/watcher/autotrigger) | Mẫu đầu |
|---|---|---|---|---|
| 284 (397c96f1) | 397c96f1 (khả năng #279) | 11:37:33Z | 6886 / 6887 / 6888 / 6891 / 6894 (driver-279) / 6895 / 6898 | 11:37:33Z: main avail 1.077.704 / bal 4.720.904 / load1 9,11; live 11:37:34Z avail 1.279.632 |

- Boot lúc mở đợt: btime 11:33:29Z, boot_id `397c96f1-ff17-4079-bb4c-c9fa08d296e1` (khả năng #279/reboot #98; 142 s trước đợt mở). Kiểm ps trực tiếp lúc mở: 0 daemon.
- Gate-check trước relaunch: CLEAR với `gate || exit 1` thật sự (kit tạo 11:37Z, launch 11:37:33Z). DECODE marker PRESENT đầu poll 11:43:34Z, sau relaunch ~6 phút. Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 283.
- Khe mù đầu W284: 11:35:51Z–11:37:33Z = 102 s main (live 103 s).
- **RAM-min 284 LIVE (snapshot 12:39Z): main min 368.140 @12:23:35Z / live min 228.240 @12:23:34Z (n=63/63); maxavail main 2.802.364 / live 2.810.744; CEILbal 0/0.** Số đóng băng thuộc T10-284/T9-285. Daemon còn chạy lúc kiểm 12:39Z: 5 daemon (b2watch/marker-cũ/marker-284/sampler/autotrigger); driver-279 done 12:21:04Z, watcher xong 12:00:50Z.

## §4. FULL 283 — RAM-min / B2 #93 / live #101 / birefnet (KHỚP T5-284 TUYỆT ĐỐI)

Script `t9-284-full283.py` (END = 11:35:51Z cuối cửa W283, không phải FREEZE — bài học F-271-T9-2), output `t9-284-full283.out` ghi 11:38Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail/CEIL cả main+live, B2 count); **T5-284 khớp T9 từng số headline (main/live/B2/live101/CEILbal) — FULL-vs-FULL.**
- **RAM-min 283 ĐẦY ĐỦ-trên-quan-sát = 182.456 main @09:19:20Z / 255.316 live @09:19:20Z (110/110 mẫu, 08:37:34Z–10:26:24Z / 08:37:34Z–10:26:21Z; #277 25/25 + #278 85/85)**. Main: mean 1.403.520,8, gateA 76/110, <512k 5, <300k 1, maxavail 3.319.440 @10:14:24Z (52,76% GUARD), maxbal 6.163.892 (95,66% CEIL), CEILbal 0, load1max 9,74, maxgap 61 s. Live: mean 1.404.383,6, gateA 77/110, <512k 4, <300k 1, maxavail 3.325.480 @10:14:21Z (52,86% GUARD), maxbal 6.163.892 (95,66%), CEILbal 0, load1max 9,74, maxgap 61 s.
- **KHÔNG KỶ LỤC** (live 255.316 cách kỷ lục live 156.960 là 98.356). **CEILbal 0/0** (pin/E-247 thuộc T5-284 phán; T9 không phán thay).
- **Khoảng mù W283:** đầu mù 103 s main/live (08:35:51Z–08:37:34Z); khe reboot 45 s main (09:01:35Z→09:02:20Z) / 46 s live (09:01:34Z→09:02:20Z); đuôi mù 4.167 s main / 4.170 s live (10:26:24Z/10:26:21Z → 11:35:51Z, lan dừng giữa đời #278). Tổng mù ~4.315 s/10.800 s main (~40,0%), ~4.319 s live (~40,0%) — min chỉ trên mẫu quan sát được.
- **B2 #93 ĐẦY ĐỦ-trên-quan-sát = 415 spike** (đầu 08:37:34Z, cuối 09:58:20Z, load1max 9,88; theo boot #277: 155, #278: 260; theo giờ 08:155/09:260; top chrome 224, MainThread 65, WebKitWebProces 49, hatch 31, ffmpeg 24, python3 16, store 3, npm/find/MiniBrowser 1 mỗi loại, sum 415, ps-top 0). Theo cửa DECODE-283: S1 24, G1 0, D1a 64, G2 0, D1b 98; W1-283: 3 cửa, B2 trong cả 3 cửa = 0. GATE-SUPPRESSED đợt 283: 0 poll (tổng 144).
- **Live #101 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (110 mẫu, maxavail 3.325.480 = 52,86% GUARD, 0 chạm GUARD; **tổng 11.085 + 110 = 11.195**). **Birefnet 283 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot 397c96f1 (khả năng #279) = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver-279 tạo + launch 11:37:33Z gate CLEAR (trước DECODE), relaunch **0 @11:37:38Z** (headroom 30.000, ceiling 64.256); mid epoch 12:02:33Z rơi trong cửa DECODE nên wait_gate defer 18× (first-blocked 12:02:40Z, gate-clear 12:20:40Z), mid **0 @12:20:41Z**; close epoch 12:17:33Z đã qua khi mid xong, close **0 @12:21:04Z**, driver done 12:21:04Z. 0 probe ghi trong cửa DECODE/W1.
- Neo giữ nguyên: **#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG**, **#277 = 0 (1/3)**, **#276 = 0 (2/3)**, **#273 = 0 (1/3)**, **#272 = 0 (2/3)** UNDETERMINED ngoài set, **#268 NO DATA FINAL**, **#265 = 1/3 UNDETERMINED**; thêm 397c96f1 = 0 (3/3) ĐÃ ĐÓNG vào set (parent xác nhận số thứ tự).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + kiểm `gate_clear` bằng mắt + chạy thử hàm thật trước launch (bài học §9-275/…/283).

## §6. DECODE-284 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 11:43:34Z, PRESENT cuối 12:20:16Z, CLEAR 12:20:36Z; driver P3: marker đặt 11:46:39Z, **GO 12:20:31Z**. S1/G1/D1 chi tiết thuộc P3-284 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script 11:37Z, START-284.txt + full283.out 11:38Z, gate CLEAR từng lần với `|| exit 1`) hoặc sau GO (LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER284-ON 12:00:50Z (thiết bị đo, như SAMPLER283-ON caveat 0 F ở (n)-283). Driver-279 mid defer qua DECODE, 0 probe ghi trong cửa.
- Phân tích FULL283 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-284 — 0 cửa tính tới lúc nộp, T9 0 ghi tay, 0 suppressed mới
- W1-ACTIVE: 0 poll PRESENT trong marker-watch tính tới snapshot nộp (CLEAR); T4 còn poll chờ blockers. Nếu W1 mở sau khi T9 nộp, b2watch gate vẫn suppress ghi trong cửa và flush GATE-SUPPRESSED sau khi marker dọn — T9-285 đếm.
- Hệ quả phía T9: 0 poll suppressed mới, tổng suppressed GIỮ 144; T9 0 lần ghi tay trong mọi cửa W1. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (trước đợt) | 11:33:29Z | #278 0fdc00b1 → 397c96f1 (khả năng #279) | #278: 9.136 s (09:01:13Z → 11:33:29Z) | 142 s trước đợt mở; lan 283 đã dừng từ 10:26Z nên đuôi #278 mù 4.025 s, driver-278 đã done trước khi lan dừng |
- Không reboot giữa đợt 284 tính tới lúc nộp (boot kiểm trực tiếp mỗi poll). Số thứ tự reboot/boot theo khả năng #279/#98, parent/T2 phán THẬT/KHÔNG + số thứ tự. Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **(1) Lỗi adapt quote driver-279 bắt ở khâu adapt (không phải F đợt này):** phép thay chuỗi thêm round284-t4 chạm dạng `[ ! -e "$H/round284-t4/W1-ACTIVE $H/round283-t4/W1-ACTIVE" "$H/round283-t4/W1-ACTIVE" ]` (binary operator expected) và làm mất round283-t4 khỏi gate — test `gate_clear` hàm thật bắt ngay (FALSE), sửa, test lại TRUE, rồi mới launch. 0 daemon/probe chạy trên bản lỗi. Cùng họ lỗi adapt §9-275/…/283 — test hàm thật trước launch là chốt chặn hiệu quả.
- **(2) Lan 283 dừng giữa đời boot #278** (10:26Z, trước FREEZE 283) làm đuôi W283 mù ~38,6% — lan 284 launch setsid/nohup tách session như 281/282/283 mà lan 283 vẫn dừng; nếu lan 284 vẫn dừng sau khi T9 nộp, nguyên nhân nằm ngoài session lane, parent cân cơ chế giữ lan giữa hai đợt.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check `|| exit 1` thật sự; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-285
- **FULL 284** với cửa W284 = [11:35:51Z, 14:35:51Z): RAM-min/B2 #94/live #102 (base live 11.195); đầu mù 102 s main; snapshot LIVE 12:39Z: RAM-min main 368.140/live 228.240 (n=63/63), CEILbal 0/0, B2 370 (cuối 12:39:37Z); W1-284 0 cửa tính tới lúc nộp T9 (kiểm lại marker-watch), suppressed tổng 144.
- **ENOSPC 397c96f1 (khả năng #279) = 0 (3/3) ĐÃ ĐÓNG; #278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG; #277 = 0 (1/3); #276 = 0 (2/3); #273 = 0 (1/3); #272 = 0 (2/3); #268 NO DATA FINAL; #265 = 1/3 UNDETERMINED.** Boot mới ở 285 cần driver mới khi gate CLEAR.
- **Daemon lan 284 đang chạy trên boot 397c96f1** (5 daemon; driver-279 done, watcher xong); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 285: MỘT watcher duy nhất** (T9 sở hữu như 275–284; P3 không chạy watcher riêng — phối hợp giữ nguyên).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND284_T9_LIMITS.md` — viết sau GO + sau driver-279 close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round284-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-284 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
