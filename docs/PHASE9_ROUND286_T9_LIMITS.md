# PHASE9_ROUND286_T9_LIMITS.md — T9-286 (sampler / daemon / ENOSPC / FULL 285 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-286)

- **FULL 285: RAM-min ĐẦY ĐỦ-trên-quan-sát = 654.852 main / 656.812 live (60/61) — KHỚP T5-286 TUYỆT ĐỐI; B2 #95 ĐẦY ĐỦ-trên-quan-sát = 303; live #103 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT, tổng 11.359; birefnet 285 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 0/0.** Cửa W285 = [14:35:51Z, 17:35:51Z). KHÔNG KỶ LỤC. **Đuôi mù main 7.185 s / live 7.127 s (~66% cửa; mù tổng main ~67,2% / live ~66,6%) vì lan 285 chết theo reboot #100 giữa đợt (15:36:29Z) và KHÔNG ai relaunch trên boot #281 suốt đời boot** — khác lớp "lan dừng giữa đời boot" của 277/279/280/281/282/283/284: lần này reboot giết lan sau khi T9-285 đã nộp (15:24Z), không lane nào sở hữu relaunch giữa đợt.
- **Sampler v2 286: CHẠY, chuỗi BẬT 19 → 20 — MỘT watcher duy nhất (T9 sở hữu; P3-286 không chạy watcher riêng — không có `round286-p3/early-rate286.log`).** Early-rate 13/20 = 65,0% (a 6/7, long 7/13); `SAMPLER286-ON` tạo 17:57:45Z sau pass a OK.
- **Daemon lan 286 relaunch append-only trên boot sống 192c7eb0 (khả năng #282, btime 17:33:51Z) lúc 17:38:13Z, gate CLEAR, ĐANG CHẠY lúc nộp.** Kiểm ps lúc mở đợt: 0 daemon (boot mới, reboot khả năng #101 120 s trước đợt mở). Không reboot giữa đợt tính tới lúc nộp.
- **ENOSPC boot 192c7eb0 (khả năng #282) = 0 (3/3 — ĐÃ ĐÓNG (relaunch 0 @17:38:16Z, mid 0 @18:19:21Z sau defer DECODE 16×, close 0 @18:19:44Z, driver done 18:19:44Z))**. **ENOSPC boot #281 (8f7fdd54) = 0/3 NO DATA khả năng** — không driver nào chạy trên #281 (lan chết theo reboot #100, không relaunch). Neo giữ: #280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG, #277 = 0 (1/3), #276 = 0 (2/3), #273 = 0 (1/3), #272 = 0 (2/3) UNDETERMINED ngoài set, #268 = 0/3 NO DATA FINAL, #265 = 1/3 UNDETERMINED.
- **Gate b2watch 286: tính tới lúc nộp 0 cửa W1 (marker-watch 0 poll W1-ACTIVE); 0 poll suppressed mới, tổng suppressed GIỮ 152.**
- **DECODE-286: T9 0 file ghi tay trong cửa** (mọi file kit tạo 17:38Z trước marker PRESENT đầu poll 17:43:54Z; trong cửa chỉ daemon-append + cờ SAMPLER286-ON thiết bị đo + early-rate log của watcher; driver-282 mid defer qua DECODE, 0 probe ghi trong cửa).
- **F tự báo: không F ghi-trong-cửa/W1. Lỗi adapt quote ở driver-282 (thêm round286-t4 chạm dạng `[ ! -e ... ]` ở cả gate_clear lẫn blocking_marker) bị test `gate_clear` hàm thật bắt TRƯỚC launch, sửa xong test TRUE mới launch — 0 daemon chạy trên bản lỗi (như 281/282/283/284/285).**
- **BẢN NỘP SAU GO (18:18:44Z) + sau driver-282 close (18:19:44Z), TRƯỚC FREEZE (19:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 19 → 20, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-286** (launch 17:38:13Z cùng lan 286, pid 6617; script `round286-t9/early-rate-watcher286.sh`, log ở kit T9, cờ ở `round286-p3/` cho P3 đọc). **Phối hợp P3:** kiểm trực tiếp lúc nộp: không tồn tại `round286-p3/early-rate286.log`; chỉ một log watcher (kit T9) và một lần tạo cờ. Watcher xong 17:57:45Z.
- **Early-rate 13/20 = 65,0% > 15% → CHẠY.** Pass a OK 17:57:42Z (driver-286.log); watcher bắt và chạy `early-rate286.py`: files 2 (long + a, trừ smoke), a 6/7, long 7/13 flush ≥ 6 s → 13/20 = 65,0% (neo 285: 8/19 = 42,1%). Cờ `SAMPLER286-ON` mtime 17:57:45Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` trước khi touch).
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 17:52:10Z, a OK 17:57:42Z, b OK 18:05:01Z, c OK 18:12:26Z, d OK 18:18:44Z; `conc286-{b,c,d}.log` tồn tại (50/51/50 dòng). Số conc thuộc P3-286 phán — T9 không tính thay.
- **DECODE-286:** marker-watch T9 PRESENT đầu poll 17:43:54Z, CLEAR thoáng 17:46:54Z (một poll), PRESENT lại 17:47:14Z, PRESENT cuối 18:18:37Z, CLEAR 18:18:57Z; driver P3 **GO 18:18:44Z** (5/5 pass att1, không reboot giữa cửa). S1/G1/D1 chi tiết thuộc P3-286 phán.
- **Chuỗi BẬT:** 285 là 19 → 286 là **20**. **Postfix thuộc P2-286, (A) thuộc P3-286** — T9 không phán thay.

## §2. b2watch gate — tổng suppressed GIỮ 152 tại snapshot

- Gate trên lan 286 (`round286-t9/b2watch-gated-286.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + round286/285/284/283/282/281/280/279/278/277/276/275/274/273/272/271/270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-286 tính tới lúc nộp: 0 cửa** (marker-watch 0 poll W1-ACTIVE tới snapshot). Nếu W1 mở sau khi T9 nộp, b2watch gate vẫn suppress ghi trong cửa và flush GATE-SUPPRESSED sau khi marker dọn — T9-287 đếm. Verdict yên thuộc T4-286/parent phán.
- **Tổng suppressed toàn thời gian: 152** (0 dòng GATE-SUPPRESSED mới đợt 286; 10 dòng toàn log, dòng cuối count=8 @13:01:31Z đợt 284; tổng count cộng tay = 152 khớp awk).
- **B2 286 LIVE (snapshot 18:20Z): 202 spike** từ 17:38:13Z, spike cuối 18:20:50Z. Số ĐẦY ĐỦ thuộc T9-287.

## §3. Daemon — lan 285 chết theo reboot #100, không relaunch trên #281; lan 286 trên 192c7eb0

### §3a. Lan 285 chết 15:36Z theo reboot #100, #281 không lan suốt đời
- Mẫu cuối main 15:36:06Z (23 s trước btime #281 15:36:29Z) / live 15:37:04Z (35 s sau btime, nhãn boot vẫn c5dd0fcf — autotrigger giữ nhãn boot lúc launch) / marker-285 cuối 15:36:49Z / B2 cuối 15:37:01Z (nhãn c5dd0fcf). **0 mẫu từ ~15:37Z tới khi lan 286 relaunch 17:38:13Z** — hệ quả FULL 285 đuôi mù 7.185/7.127 s (§4). Driver-280 đã done 15:19:32Z nên ENOSPC #280 không mất điểm close; nhưng **#281 không có driver nào** → ENOSPC #281 = 0/3 NO DATA khả năng. Nguyên nhân không relaunch: T9-285 đã nộp trước reboot, không lane nào được giao relaunch giữa đợt — parent cân giao nhiệm vụ relaunch-sau-reboot-giữa-đợt cho lane còn sống (vd T56/T4) ở đợt sau. Lan 286 launch bằng setsid/nohup tách session như 281/282/283/284/285.

### §3b. Lan 286 trên boot 192c7eb0
| Lan | Boot | Relaunch | Pids ps-xác-minh (b2watch/marker-cũ/marker-286/sampler/driver/watcher/autotrigger) | Mẫu đầu |
|---|---|---|---|---|
| 286 (192c7eb0) | 192c7eb0 (khả năng #282) | 17:38:13Z | 6623 / 6612 / 6613 / 6616 / 6615 (driver-282) / 6617 / 6618 | 17:38:13Z: main avail 1.294.124 / bal 4.949.140 / load1 8,08; live 17:38:13Z avail 1.299.760 |

- Boot lúc mở đợt: btime 17:33:51Z, boot_id `192c7eb0-a3a7-4c87-9c7a-da60deec0860` (khả năng #282/reboot #101; 120 s trước đợt mở). Kiểm ps trực tiếp lúc mở: 0 daemon.
- Gate-check trước relaunch: CLEAR với `gate || exit 1` thật sự (kit tạo 17:38Z, launch 17:38:13Z). DECODE marker PRESENT đầu poll 17:43:54Z, sau relaunch ~5,7 phút. Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 285.
- Khe mù đầu W286: 17:35:51Z–17:38:13Z = 142 s main/live.
- **RAM-min 286 LIVE (snapshot 18:20Z): main min 272.252 @17:50:14Z / live min 202.508 @18:02:14Z (n=43/43); maxavail main 2.235.192 / live 2.278.016; CEILbal 0/0.** Số đóng băng thuộc T10-286/T9-287. Daemon còn chạy lúc kiểm 18:20Z: 5 daemon (b2watch/marker-cũ/marker-286/sampler/autotrigger); driver-282 done 18:19:44Z, watcher xong 17:57:45Z.

## §4. FULL 285 — RAM-min / B2 #95 / live #103 / birefnet (KHỚP T5-286 TUYỆT ĐỐI)

Script `t9-286-full285.py` (END = 17:35:51Z cuối cửa W285, không phải FREEZE — bài học F-271-T9-2), output `t9-286-full285.out` ghi 17:38Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail/CEIL cả main+live, B2 count, suppressed tổng 152); **T5-286 khớp T9 từng số headline (main/live/B2/live103/CEILbal) — FULL-vs-FULL.**
- **RAM-min 285 ĐẦY ĐỦ-trên-quan-sát = 654.852 main @14:43:02Z / 656.812 live @14:43:02Z (60/61 mẫu, 14:37:02Z–15:36:06Z / 14:37:02Z–15:37:04Z; toàn bộ nhãn boot c5dd0fcf)**. Main: mean 1.336.482,6, gateA 40/60, <512k 0, <300k 0, maxavail 2.692.748 @14:41:02Z (42,80% GUARD), maxbal 5.572.116 (86,47% CEIL), CEILbal 0, load1max 10,2, maxgap 61 s. Live: mean 1.368.965,8, gateA 39/61, <512k 0, <300k 0, maxavail 3.236.800 @15:37:04Z (51,45% GUARD — mẫu cuối sau btime #281, nhãn boot cũ), maxbal 5.572.116 (86,47%), CEILbal 0, load1max 10,2, maxgap 61 s.
- **KHÔNG KỶ LỤC** (live 656.812 cách kỷ lục live 156.960 là 499.852). **CEILbal 0/0** (pin/E-247 thuộc T5-286 phán; T9 không phán thay).
- **Khoảng mù W285:** đầu mù 71 s main/live (14:35:51Z–14:37:02Z); đuôi mù 7.185 s main / 7.127 s live (15:36:06Z/15:37:04Z → 17:35:51Z, lan chết theo reboot #100 + không relaunch trên #281). Tổng mù ~7.256 s/10.800 s main (~67,2%), ~7.198 s live (~66,6%) — min chỉ trên mẫu quan sát được, độ tin cậy FULL thấp nhất từ trước tới nay theo tỉ lệ mù.
- **B2 #95 ĐẦY ĐỦ-trên-quan-sát = 303 spike** (đầu 14:37:02Z, cuối 15:37:01Z, load1max 10,46; toàn bộ nhãn c5dd0fcf; theo giờ 14:112/15:191; top chrome 124, MainThread 68, python3 44, WebKitWebProces 28, hatch 23, ffmpeg 10, find 3, head/privsep-test-fu/gst-plugin-scan 1 mỗi loại, sum 303, ps-top 0). Theo cửa DECODE-285: S1 14, G1 8, D1 98; W1-285: 0 cửa. GATE-SUPPRESSED đợt 285: 0 mới (tổng GIỮ 152).
- **Live #103 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (61 mẫu, maxavail 3.236.800 = 51,45% GUARD, 0 chạm GUARD; **tổng 11.298 + 61 = 11.359**). **Birefnet 285 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot 192c7eb0 (khả năng #282) = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver-282 tạo + launch 17:38:13Z gate CLEAR (trước DECODE), relaunch **0 @17:38:16Z** (headroom 30.000, ceiling 64.256); mid epoch 18:03:13Z rơi trong cửa DECODE nên wait_gate defer 16× (first-blocked 18:03:18Z, gate-clear 18:19:18Z), mid **0 @18:19:21Z**; close epoch 18:18:13Z đã qua khi mid xong, close **0 @18:19:44Z**, driver done 18:19:44Z. 0 probe ghi trong cửa DECODE/W1.
- **ENOSPC boot #281 (8f7fdd54, btime 15:36:29Z, chết 17:33:51Z, sống 7.042 s) = 0/3 NO DATA khả năng** — không driver nào từng chạy trên boot này; journal của boot chết không còn đọc được từ boot mới. Parent/T2 phán FINAL + số thứ tự.
- Neo giữ nguyên: **#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG**, **#277 = 0 (1/3)**, **#276 = 0 (2/3)**, **#273 = 0 (1/3)**, **#272 = 0 (2/3)** UNDETERMINED ngoài set, **#268 NO DATA FINAL**, **#265 = 1/3 UNDETERMINED**; thêm 192c7eb0 = 0 (3/3) ĐÃ ĐÓNG vào set (parent xác nhận số thứ tự).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + kiểm `gate_clear` bằng mắt + chạy thử hàm thật trước launch (bài học §9-275/…/285).

## §6. DECODE-286 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 17:43:54Z, CLEAR một poll 17:46:54Z, PRESENT lại 17:47:14Z, PRESENT cuối 18:18:37Z, CLEAR 18:18:57Z; driver P3: **GO 18:18:44Z**. S1/G1/D1 chi tiết thuộc P3-286 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script + full285.out 17:38Z, gate CLEAR từng lần với `|| exit 1`) hoặc sau GO (START-286.txt + LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER286-ON 17:57:45Z (thiết bị đo, như SAMPLER285-ON caveat 0 F ở (n)-285). Driver-282 mid defer qua DECODE, 0 probe ghi trong cửa.
- Phân tích FULL285 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-286 — 0 cửa tính tới lúc nộp, T9 0 ghi tay, 0 suppressed mới
- W1-ACTIVE: 0 poll PRESENT trong marker-watch tính tới snapshot nộp (CLEAR). Nếu W1 mở sau khi T9 nộp, b2watch gate vẫn suppress ghi trong cửa và flush GATE-SUPPRESSED sau khi marker dọn — T9-287 đếm.
- Hệ quả phía T9: 0 poll suppressed mới, tổng suppressed GIỮ 152; T9 0 lần ghi tay trong mọi cửa W1. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (trước đợt) | 17:33:51Z | #281 8f7fdd54 → 192c7eb0 (khả năng #282) | #281: 7.042 s (15:36:29Z → 17:33:51Z) | 120 s trước đợt mở; lan 285 đã chết từ reboot #100 15:36:29Z, #281 không lan/driver suốt đời |
- Không reboot giữa đợt 286 tính tới lúc nộp (boot kiểm trực tiếp mỗi poll). Số thứ tự reboot/boot theo khả năng #282/#101, parent/T2 phán THẬT/KHÔNG + số thứ tự. Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **(1) Lỗi adapt quote driver-282 bắt ở khâu adapt (không phải F đợt này):** phép thay chuỗi thêm round286-t4 chạm dạng `[ ! -e "$H/round286-t4/W1-ACTIVE" "$H/round285-t4/W1-ACTIVE" ]` (binary operator expected) ở gate_clear và dạng tương tự ở blocking_marker — test `gate_clear` hàm thật bắt lỗi (FALSE), sửa cả hai, test lại TRUE + blocking_marker rc=1, rồi mới launch. 0 daemon/probe chạy trên bản lỗi. Cùng họ lỗi adapt §9-275/…/285 — test hàm thật trước launch là chốt chặn hiệu quả.
- **(2) Lan 285 chết theo reboot giữa đợt + không relaunch trên #281** làm đuôi W285 mù ~66% cửa và ENOSPC #281 thành NO DATA — cơ chế giữ lan hiện tại chỉ relaunch ở đầu đợt kế tiếp; reboot giữa đợt sau khi T9 nộp là lỗ hổng sở hữu. Đề xuất parent giao relaunch-sau-reboot cho lane nộp muộn (T4/T56) hoặc watcher dùng chung.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check `|| exit 1` thật sự; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-287
- **FULL 286** với cửa W286 = [17:35:51Z, 20:35:51Z): RAM-min/B2 #96/live #104 (base live 11.359); đầu mù 142 s main/live; snapshot LIVE 18:20Z: RAM-min main 272.252/live 202.508 (n=43/43), CEILbal 0/0, B2 202 (cuối 18:20:50Z); W1-286 0 cửa tính tới lúc nộp T9 (kiểm lại marker-watch), suppressed tổng 152.
- **ENOSPC 192c7eb0 (khả năng #282) = 0 (3/3) ĐÃ ĐÓNG; #281 = 0/3 NO DATA khả năng; #280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG; #277 = 0 (1/3); #276 = 0 (2/3); #273 = 0 (1/3); #272 = 0 (2/3); #268 NO DATA FINAL; #265 = 1/3 UNDETERMINED.** Boot mới ở 287 cần driver mới khi gate CLEAR.
- **Daemon lan 286 đang chạy trên boot 192c7eb0** (5 daemon; driver-282 done, watcher xong); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 287: MỘT watcher duy nhất** (T9 sở hữu như 275–286; P3 không chạy watcher riêng — phối hợp giữ nguyên).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND286_T9_LIMITS.md` — viết sau GO + sau driver-282 close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round286-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-286 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
