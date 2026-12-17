# PHASE9_ROUND283_T9_LIMITS.md — T9-283 (sampler / daemon / ENOSPC / FULL 282 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-283)

- **FULL 282: RAM-min ĐẦY ĐỦ-trên-quan-sát = 204.612 main / 212.208 live (119/119) — KHỚP T5-283 TUYỆT ĐỐI; B2 #92 ĐẦY ĐỦ-trên-quan-sát = 391; live #100 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT, tổng 11.085; birefnet 282 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 7/7.** Cửa W282 = [05:35:51Z, 08:35:51Z). KHÔNG KỶ LỤC. Đuôi mù 3.609/3.610 s (~33,4% cửa) vì lan 282 dừng 07:35:42Z/07:35:41Z GIỮA đời boot #276 (chết 08:34:59Z) — cùng lớp lan dừng giữa đời boot đợt 281/280/279/277, nguyên nhân chưa xác minh được.
- **Sampler v2 283: CHẠY, chuỗi BẬT 16 → 17 — MỘT watcher duy nhất (T9 sở hữu; P3-283 không chạy watcher riêng — không có `round283-p3/early-rate283.log`).** Early-rate 12/18 = 66,7% (long 8/11, a 4/7); `SAMPLER283-ON` tạo 09:11:20Z sau pass a resume.
- **Daemon lan 283 relaunch append-only trên boot sống fbb07eeb (khả năng #277, btime 08:34:59Z) lúc 08:37:34Z, gate CLEAR; reboot GIỮA ĐỢT giữa DECODE (btime mới 09:01:13Z, boot 0fdc00b1, khả năng #278) giết lan; relaunch lại append-only 09:02:20Z trên boot sống mới (marker PRESENT — 0 file mới, chỉ daemon-append như tiền lệ), ĐANG CHẠY lúc nộp.** Kiểm ps lúc mở đợt: 0 daemon (boot mới).
- **ENOSPC boot a2b16c9f (#276) = 0 (2/3) — UNDETERMINED ngoài set, KHÔNG ĐÓNG ĐƯỢC** (close epoch 07:43:41Z không chạy vì lan/driver dừng 07:35Z giữa đời #276; boot đã chết 08:34:59Z). **ENOSPC boot fbb07eeb (khả năng #277) = 0 (1/3)** (relaunch 0 @08:37:42Z; mid epoch 09:02:34Z không chạy vì reboot 09:01:13Z giết driver — UNDETERMINED ngoài set). **ENOSPC boot 0fdc00b1 (khả năng #278) = 0 (3/3 — ĐÃ ĐÓNG (relaunch 0 @09:28:43Z, mid 0 @09:53:48Z, close 0 @10:09:50Z sau defer W1 1×, driver done 10:09:50Z))**. Neo giữ: #275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG, #273 = 0 (1/3), #272 = 0 (2/3) ngoài set, #268 = 0/3 NO DATA FINAL, #265 = 1/3 UNDETERMINED.
- **Gate b2watch 283: 3 cửa W1 (10:01:45–10:05:05Z, 10:05:45–10:09:05Z, 10:10:06–10:13:26Z theo poll marker-watch; T4 hết 3 attempt, 0 lượt hợp lệ); 0 poll suppressed mới, tổng suppressed GIỮ 144.**
- **DECODE-283: T9 0 file ghi tay trong cửa** (mọi file kit tạo 08:37–08:38Z trước marker PRESENT đầu poll 08:44:14Z; trong cửa chỉ daemon-append + cờ SAMPLER283-ON thiết bị đo + early-rate log của watcher + relaunch append-only sau reboot 09:02:20Z, 0 file mới; driver-278 kit tạo sau GO 09:28:07Z gate CLEAR).
- **F tự báo: không F ghi-trong-cửa/W1. Lỗi adapt quote ở driver-277 (thêm round283-t4 chạm dạng `[ ! -e ... ]` + mất round282-t4) bị test `gate_clear` hàm thật bắt TRƯỚC launch, sửa xong test TRUE mới launch — 0 daemon chạy trên bản lỗi (như 281/282).**
- **BẢN NỘP SAU GO (09:28:07Z) + sau driver-278 close (10:09:50Z) + sau W1 đóng (10:13:46Z), TRƯỚC FREEZE (~10:35:51Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 16 → 17, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-283** (launch 08:37:34Z cùng lan 283, pid 6358; script `round283-t9/early-rate-watcher283.sh`, log ở kit T9, cờ ở `round283-p3/` cho P3 đọc; reboot giữa DECODE giết watcher, relaunch append-only 09:02:20Z pid 2085). **Phối hợp P3:** kit P3-283 có sẵn script watcher copy từ template nhưng P3 không launch — kiểm trực tiếp: không tồn tại `round283-p3/early-rate283.log`; chỉ một log watcher (kit T9) và một lần tạo cờ. Watcher xong 09:11:20Z.
- **Early-rate 12/18 = 66,7% > 15% → CHẠY.** Pass a resume OK 09:11:10Z (driver-283.log, sau reboot); watcher bắt và chạy `early-rate283.py`: files 2 (long + a, trừ smoke), long 8/11 flush ≥ 6 s, a 4/7 → 12/18 = 66,7% (neo 282: 15/21 = 71,4%). Cờ `SAMPLER283-ON` mtime 09:11:20Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` trước khi touch).
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 08:52:55Z (trước reboot), a resume OK 09:11:10Z, b OK 09:17:27Z, c OK 09:23:04Z, d OK 09:28:07Z; `conc283-{b,c,d}.log` tồn tại (50/50/50 dòng). Số conc thuộc P3-283 phán — T9 không tính thay.
- **DECODE-283:** marker-watch T9 PRESENT đầu poll 08:44:14Z, PRESENT cuối 09:28:01Z, CLEAR 09:28:21Z; driver P3 đặt marker 08:47:14Z, **GO 09:28:07Z** (resume sau reboot 09:01:13Z, 5/5 pass: long att1 trước reboot + a/b/c/d resume att1). S1/G1/D1 chi tiết thuộc P3-283 phán.
- **Chuỗi BẬT:** 282 là 16 → 283 là **17**. **Postfix thuộc P2-283, (A) thuộc P3-283** — T9 không phán thay.

## §2. b2watch gate — tổng suppressed GIỮ 144 tại snapshot

- Gate trên lan 283 (`round283-t9/b2watch-gated-283.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + round283/282/281/280/279/278/277/276/275/274/273/272/271/270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-283: 3 cửa theo poll marker-watch T9 (10:01:45–10:05:05Z CLEAR 10:05:25Z; 10:05:45–10:09:05Z CLEAR 10:09:25Z; 10:10:06–10:13:26Z CLEAR 10:13:46Z; T4 poll-t4.log: hết 3/3 attempt 10:13:56Z, 0 lượt hợp lệ).** Verdict yên thuộc T4-283/parent phán.
- **Tổng suppressed toàn thời gian: 144** (0 dòng GATE-SUPPRESSED mới đợt 283; 9 dòng toàn log, dòng cuối count=1 @00:53:00Z đợt 280).
- **B2 283 LIVE (snapshot 10:15Z): 415 spike** từ 08:37:34Z. Số ĐẦY ĐỦ thuộc T9-284.

## §3. Daemon — lan 282 dừng giữa đời #276; lan 283 trên fbb07eeb, reboot giữa DECODE, relaunch trên 0fdc00b1

### §3a. Lan 282 dừng 07:35Z giữa đời boot #276, không relaunch giữa hai đợt
- Mẫu cuối main 07:35:42Z / live 07:35:41Z / marker-282 cuối 07:35:42Z / B2 cuối 07:04:01Z (boot #276 a2b16c9f); #276 sống tiếp tới 08:34:59Z (3.557 s sau khi lan dừng). **0 mẫu từ 07:35:42Z tới khi lan 283 relaunch 08:37:34Z** — hệ quả FULL 282 đuôi mù 3.609/3.610 s (§4) + ENOSPC #276 close không chạy (§5). Nguyên nhân chưa xác minh được; lan 283 launch bằng setsid/nohup tách session như 281/282.

### §3b. Lan 283 trên boot fbb07eeb + relaunch sau reboot giữa DECODE
| Lan | Boot | Relaunch | Pids ps-xác-minh (b2watch/marker-cũ/marker-283/sampler/driver/watcher/autotrigger) | Mẫu đầu |
|---|---|---|---|---|
| 283 (fbb07eeb) | fbb07eeb (khả năng #277) | 08:37:34Z | 6353 / 6354 / 6355 / 6356 / 6357 (driver-277) / 6358 / 6359 | 08:37:34Z: main avail 1.932.004 / bal 4.415.624 / load1 5,48; live avail 1.943.180 |
| 283 (0fdc00b1) | 0fdc00b1 (khả năng #278) | 09:02:20Z | 2081 / 2082 / 2083 / 2084 / 15934 (driver-278, sau GO) / 2085 / 2086 | 09:02:20Z: main avail 1.576.272 / bal 5.010.688 / load1 3,25 |

- Boot lúc mở đợt: btime 08:34:59Z, boot_id `fbb07eeb-e9ab-4a32-a2ce-990f4c2b60b8` (khả năng #277/reboot #96; 52 s trước đợt mở). Kiểm ps trực tiếp lúc mở: 0 daemon.
- Gate-check trước relaunch: CLEAR với `gate || exit 1` thật sự (kit tạo 08:37Z, launch 08:37:34Z). DECODE marker PRESENT đầu poll 08:44:14Z, sau relaunch ~7 phút. Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 282.
- Khe mù đầu W283: 08:35:51Z–08:37:34Z = 103 s main/live.
- **Reboot giữa DECODE (btime mới 09:01:13Z, fbb07eeb→0fdc00b1):** mẫu cuối main 09:01:35Z (đồng hồ mẫu cuối trên boot cũ, sau btime mới 22 s — lệch đồng hồ VM) / marker cuối 09:01:35Z PRESENT; T9 phát hiện khi kiểm boot trực tiếp 09:02:12Z, relaunch append-only 09:02:20Z (marker PRESENT — 0 file mới, chỉ daemon-append; driver-278 KHÔNG tạo trong cửa, chờ GO). Khe mù reboot: main 45 s (09:01:35Z→09:02:20Z). Watcher relaunch cùng lúc (chưa xong, cờ chưa đặt). Driver-278 tạo + launch 09:28:40Z sau GO gate CLEAR, bash -n + test `gate_clear` TRUE trước launch.
- **RAM-min 283 LIVE (snapshot 10:15Z): main min 182.456 @09:19:20Z / live min 255.316 @09:19:20Z (n=98/98); maxavail main 3.319.440 / live 3.325.480; CEILbal 0/0.** Số đóng băng thuộc T10-283/T9-284. Daemon còn chạy lúc kiểm 10:15Z: 5 daemon (b2watch/marker-cũ/marker-283/sampler/autotrigger) còn chạy; driver-278 done 10:09:50Z, watcher xong 09:11:20Z.

## §4. FULL 282 — RAM-min / B2 #92 / live #100 / birefnet (KHỚP T5-283 TUYỆT ĐỐI)

Script `t9-283-full282.py` (END = 08:35:51Z cuối cửa W282, không phải FREEZE — bài học F-271-T9-2), output `t9-283-full282.out` ghi 08:38Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail/CEIL cả main+live, B2 count); **T5-283 khớp T9 từng số headline (main/live/B2/live100/CEILbal) — FULL-vs-FULL.**
- **RAM-min 282 ĐẦY ĐỦ-trên-quan-sát = 204.612 main @06:03:10Z / 212.208 live @06:03:09Z (119/119 mẫu, 05:37:08Z–07:35:42Z / 05:37:08Z–07:35:41Z; #275 86/86 + #276 33/33)**. Main: mean 1.232.411,8, gateA 71/119, <512k 11, <300k 1, maxavail 2.738.020 @06:06:10Z (43,52% GUARD), maxbal 6.443.824 (100,00% CEIL), CEILbal 7, load1max 11,18, maxgap 87 s. Live: mean 1.228.854,6, gateA 68/119, <512k 11, <300k 1, maxavail 2.736.108 @06:06:09Z (43,49% GUARD), maxbal 6.443.824 (100,00%), CEILbal 7, load1max 11,18, maxgap 91 s.
- **KHÔNG KỶ LỤC** (live 212.208 cách kỷ lục live 156.960 — gần hơn các đợt gần đây nhưng chưa chạm). **CEILbal 7/7** (toàn bộ trên #276; pin/E-247 thuộc T5-283 phán; T9 không phán thay).
- **Khoảng mù W282:** đầu mù 77 s main/live (05:35:51Z–05:37:08Z); khe reboot 87 s main / 91 s live; đuôi mù 3.609 s main / 3.610 s live (07:35:42Z/07:35:41Z → 08:35:51Z, lan dừng giữa đời #276). Tổng mù ~3.773 s/10.800 s main (~34,9%), ~3.778 s live (~35,0%) — min chỉ trên mẫu quan sát được.
- **B2 #92 ĐẦY ĐỦ-trên-quan-sát = 391 spike** (đầu 05:37:08Z, cuối 07:04:01Z, load1max 12,12; theo boot #275: 386, #276: 5; theo giờ 05:158/06:226/07:7; top chrome 213, MainThread 51, WebKitWebProces 36, ffmpeg 29, python3 27, hatch 23, apt-get 10, npm/find 1 mỗi loại, sum 391, ps-top 0). Theo cửa DECODE-282: S1 9, G1 0, D1 171; W1-282: 0 cửa (T4 hết hạn chờ 07:12Z, 0 attempt). GATE-SUPPRESSED đợt 282: 0 poll (tổng 144).
- **Live #100 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (119 mẫu, maxavail 2.736.108 = 43,49% GUARD, 0 chạm GUARD; **tổng 10.966 + 119 = 11.085**). **Birefnet 282 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot a2b16c9f (#276) = 0 (2/3 điểm — UNDETERMINED ngoài set).** Relaunch 0 @07:03:45Z, mid 0 @07:28:48Z (T9-282); close epoch 07:43:41Z KHÔNG chạy — driver-276.out không có dòng close/done, lan dừng 07:35Z giữa đời #276, boot chết 08:34:59Z nên không bổ sung được. Parent xác nhận phân loại (cùng lớp #272 0 (2/3)/#273 0 (1/3)).
- **ENOSPC boot fbb07eeb (khả năng #277) = 0 (1/3 điểm — UNDETERMINED ngoài set).** Driver-277 tạo + launch 08:37:34Z gate CLEAR (trước DECODE), relaunch **0 @08:37:42Z** (headroom 30.000, ceiling 64.256); mid epoch 09:02:34Z/close 09:17:34Z không chạy vì reboot 09:01:13Z giết driver giữa DECODE.
- **ENOSPC boot 0fdc00b1 (khả năng #278) = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver-278 tạo + launch 09:28:40Z sau GO gate CLEAR (không tạo file trong cửa DECODE), relaunch **0 @09:28:43Z**, mid **0 @09:53:48Z**, close epoch 10:08:40Z rơi trong cửa W1 nên wait_gate defer 1× (first-blocked 10:08:48Z, gate-clear 10:09:48Z), close **0 @10:09:50Z**, driver done 10:09:50Z. 0 probe ghi trong cửa W1.
- Neo giữ nguyên: **#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG**, **#273 = 0 (1/3)**, **#272 = 0 (2/3)**, **#268 NO DATA FINAL**, **#265 = 1/3 UNDETERMINED**; thêm #276 = 0 (2/3) + fbb07eeb = 0 (1/3) UNDETERMINED ngoài set (parent xác nhận số thứ tự).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + kiểm `gate_clear` bằng mắt + chạy thử hàm thật trước launch cả hai driver (bài học §9-275/…/282).

## §6. DECODE-283 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 08:44:14Z, PRESENT cuối 09:28:01Z, CLEAR 09:28:21Z; driver P3: marker đặt 08:47:14Z, resume đặt lại 09:02:20Z sau reboot, **GO 09:28:07Z**. S1/G1/D1 chi tiết thuộc P3-283 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script 08:37Z, START-283.txt + full282.out 08:38Z, gate CLEAR từng lần với `|| exit 1`) hoặc sau GO (driver-278 kit 09:28Z, LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER283-ON 09:11:20Z (thiết bị đo, như SAMPLER282-ON caveat 0 F ở (n)-282), relaunch append-only 09:02:20Z sau reboot (0 file mới). Driver-277 mid không chạy (reboot giết driver trước epoch), 0 probe ghi trong cửa.
- Phân tích FULL282 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-283 — 3 cửa, đã đóng tính tới lúc nộp, T9 0 ghi tay, 0 suppressed mới
- W1-ACTIVE: 3 cửa theo poll marker-watch (10:01:45–10:05:05Z, 10:05:45–10:09:05Z, 10:10:06–10:13:26Z; CLEAR cuối 10:13:46Z, snapshot nộp CLEAR). Nếu W1 mở lại sau khi T9 nộp, b2watch gate vẫn suppress ghi trong cửa và flush GATE-SUPPRESSED sau khi marker dọn — T9-284 đếm.
- Hệ quả phía T9: 0 poll suppressed mới, tổng suppressed GIỮ 144; T9 0 lần ghi tay trong mọi cửa W1. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (trước đợt) | 08:34:59Z | #276 a2b16c9f → fbb07eeb (khả năng #277) | #276: 5.557 s (07:02:22Z → 08:34:59Z) | 52 s trước đợt mở; lan 282 đã dừng từ 07:35Z nên đuôi #276 mù 3.557 s, driver-276 close không chạy |
| (giữa DECODE) | 09:01:13Z (btime mới) | fbb07eeb → 0fdc00b1 (khả năng #278) | fbb07eeb: 1.574 s (08:34:59Z → 09:01:13Z) | Giữa DECODE (pass a đang chạy), trước FREEZE; giết lan + watcher + driver-277 (mid chưa tới) + driver P3 (long đã OK, resume a/b/c/d); lan relaunch append-only 09:02:20Z, khe mù 45 s; driver-278 ENOSPC sau GO |
- Số thứ tự reboot/boot theo khả năng #277/#278, parent/T2 phán THẬT/KHÔNG + số thứ tự. Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **(1) Lỗi adapt quote driver-277 bắt ở khâu adapt (không phải F đợt này):** phép thay chuỗi thêm round283-t4 chạm dạng `[ ! -e "$H/round283-t4/W1-ACTIVE" "$H/round276-t4/W1-ACTIVE" ]` (binary operator expected) và làm mất round282-t4 khỏi gate — test `gate_clear` hàm thật bắt ngay (FALSE), sửa, test lại TRUE, rồi mới launch. 0 daemon/probe chạy trên bản lỗi. Cùng họ lỗi adapt §9-275/…/282 — test hàm thật trước launch là chốt chặn hiệu quả.
- **(2) Lan 282 dừng giữa đời boot #276** (07:35Z, ~trùng FREEZE 282) làm đuôi W282 mù ~33,4% và mất điểm close ENOSPC #276 — lan 283 launch setsid/nohup tách session như 281/282 mà lan 282 vẫn dừng; nếu lan 283 vẫn dừng sau khi T9 nộp, nguyên nhân nằm ngoài session lane, parent cân cơ chế giữ lan giữa hai đợt.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check `|| exit 1` thật sự; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-284
- **FULL 283** với cửa W283 = [08:35:51Z, 11:35:51Z): RAM-min/B2 #93/live #101 (base live 11.085); đầu mù 103 s + khe reboot 45 s; snapshot LIVE 10:15Z: RAM-min main 182.456/live 255.316 (n=98/98), CEILbal 0/0, B2 415 (cuối 09:58:20Z); W1-283 3 cửa đã đóng (10:01–10:13Z), suppressed tổng 144.
- **ENOSPC #275 = 0 (3/3) ĐÃ ĐÓNG; #276 = 0 (2/3) UNDETERMINED; fbb07eeb = 0 (1/3) UNDETERMINED; 0fdc00b1 = 0 (3/3 ĐÃ ĐÓNG); #274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG; #273 = 0 (1/3); #272 = 0 (2/3); #268 NO DATA FINAL; #265 = 1/3 UNDETERMINED.** Boot mới ở 284 cần driver mới khi gate CLEAR.
- **Daemon lan 283 đang chạy trên boot 0fdc00b1** (5 daemon; driver-278 done, watcher xong); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 284: MỘT watcher duy nhất** (T9 sở hữu như 275–283; P3 không chạy watcher riêng — phối hợp giữ nguyên).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND283_T9_LIMITS.md` — viết sau GO + sau driver-278 close + W1 đóng, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round283-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-283 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
