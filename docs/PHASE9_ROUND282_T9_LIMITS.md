# PHASE9_ROUND282_T9_LIMITS.md — T9-282 (sampler / daemon / ENOSPC / FULL 281 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-282)

- **FULL 281: RAM-min ĐẦY ĐỦ-trên-quan-sát = 501.192 main / 544.476 live (107/108) — KHỚP T5-282 TUYỆT ĐỐI; B2 #91 ĐẦY ĐỦ = 379; live #99 ĐẦY ĐỦ = KHÔNG ĐẠT, tổng 10.966; birefnet 281 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 0/0.** Cửa W281 = [02:35:51Z, 05:35:51Z). KHÔNG KỶ LỤC. Đuôi mù 4.202/4.145 s (~38,9%/38,4% cửa) vì lan 281 dừng 04:25:49Z/04:26:46Z GIỮA đời boot #274 (chết 05:30:43Z) — cùng lớp lan dừng giữa đời boot đợt 280/279/277, nguyên nhân chưa xác minh được.
- **Sampler v2 282: CHẠY, chuỗi BẬT 15 → 16 — MỘT watcher duy nhất (T9 sở hữu; P3-282 không chạy watcher riêng — không có `round282-p3/early-rate282.log`).** Early-rate 15/21 = 71,4% (long 9/13, a 6/8); `SAMPLER282-ON` tạo 05:58:40Z.
- **Daemon lan 282 relaunch append-only trên boot sống 7b13ed33 (khả năng #275, btime 05:30:43Z) lúc 05:37:08Z, gate CLEAR; reboot GIỮA ĐỢT sau GO (btime mới 07:02:22Z, boot a2b16c9f, khả năng #276) giết lan; relaunch lại append-only 07:03:41Z trên boot sống mới, gate CLEAR, ĐANG CHẠY lúc nộp.** Kiểm ps lúc mở đợt: 0 daemon (boot mới). Aggregate 281 §14.2 còn trống khi T9-282 đọc.
- **ENOSPC boot 7b13ed33 (khả năng #275) = 0 (3/3) — ĐÃ ĐÓNG** (relaunch 0 @05:37:11Z, mid 0 @06:23:16Z sau defer DECODE 21×, close 0 @06:23:40Z, driver done 06:23:40Z). **ENOSPC boot a2b16c9f (khả năng #276) = 0 (2/3 lúc nộp** — relaunch 0 @07:03:45Z, mid 0 @07:28:48Z; close epoch 07:43:41Z sau FREEZE, thuộc T9-283 xác nhận). Neo giữ: #274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG, #273 = 0 (1/3), #272 = 0 (2/3) ngoài set, #268 = 0/3 NO DATA FINAL, #265 = 1/3 UNDETERMINED.
- **Gate b2watch 282: W1-282 CHƯA MỞ tính tới lúc nộp (0 dòng W1-ACTIVE trong marker-watch T9; T4 hết hạn chờ 07:12Z, 0 attempt); 0 poll suppressed mới, tổng suppressed GIỮ 144.**
- **DECODE-282: T9 0 file ghi tay trong cửa** (mọi file kit tạo 05:37Z trước marker PRESENT đầu poll 05:42:49Z; trong cửa chỉ daemon-append + cờ SAMPLER282-ON thiết bị đo + early-rate log của watcher).
- **F tự báo: không F ghi-trong-cửa/W1. Lỗi adapt quote ở driver-275 (thêm round282-t4 chạm cả dạng `[ ! -e ... ]`) bị test `gate_clear` hàm thật bắt TRƯỚC launch, sửa xong test TRUE mới launch — 0 daemon chạy trên bản lỗi (như 281).**
- **BẢN NỘP SAU GO (06:22:33Z) + sau driver-275 close (06:23:40Z) + sau reboot giữa đợt/relaunch (07:03:41Z) + sau driver-276 mid (07:28:48Z), TRƯỚC FREEZE (~07:35:51Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 15 → 16, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-282** (launch 05:37:08Z cùng lan 282, pid 4417; script `round282-t9/early-rate-watcher282.sh`, log ở kit T9, cờ ở `round282-p3/` cho P3 đọc). **Phối hợp P3:** kit P3-282 có sẵn script watcher copy từ template nhưng P3 không launch — kiểm trực tiếp: không tồn tại `round282-p3/early-rate282.log`; chỉ một log watcher (kit T9) và một lần tạo cờ. Watcher xong 05:58:40Z, trước reboot giữa đợt, không cần relaunch.
- **Early-rate 15/21 = 71,4% > 15% → CHẠY.** Pass a OK 05:58:36Z (driver-282.log); watcher bắt và chạy `early-rate282.py`: files 2 (long + a, trừ smoke), long 9/13 flush ≥ 6 s, a 6/8 → 15/21 = 71,4% (neo 281: 12/19 = 63,2%). Cờ `SAMPLER282-ON` mtime 05:58:40Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` trước khi touch; W1-282 chưa mở tính tới lúc nộp).
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 05:51:00Z, a OK 05:58:36Z, b OK 06:06:43Z, c OK 06:17:31Z, d OK 06:22:33Z; `conc282-{b,c,d}.log` tồn tại (50/50/49 dòng). Số conc thuộc P3-282 phán — T9 không tính thay.
- **DECODE-282:** marker-watch T9 PRESENT đầu poll 05:42:49Z, PRESENT cuối 06:22:31Z; driver P3 đặt marker 05:45:45Z, **GO 06:22:33Z** (driver kết thúc bình thường, 5/5 pass att1). S1/G1/D1a chi tiết thuộc P3-282 phán.
- **Chuỗi BẬT:** 281 là 15 → 282 là **16**. **Postfix thuộc P2-282, (A) thuộc P3-282** — T9 không phán thay.

## §2. b2watch gate — tổng suppressed GIỮ 144 tại snapshot

- Gate trên lan 282 (`round282-t9/b2watch-gated-282.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + round282/281/280/279/278/277/276/275/274/273/272/271/270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-282: CHƯA MỞ tính tới lúc nộp** (0 dòng W1-ACTIVE trong marker-watch-282.log; T4 poll #121 blockers=0 lúc 07:08:56Z trên boot mới, sau đó hết hạn chờ 07:12Z 0 attempt theo poll-t4.log). Verdict yên thuộc T4-282/parent phán.
- **Tổng suppressed toàn thời gian: 144** (0 dòng GATE-SUPPRESSED mới đợt 282; 9 dòng toàn log, dòng cuối count=1 @00:53:00Z đợt 280).
- **B2 282 LIVE (snapshot 07:29Z): 391 spike** từ 05:37:08Z (cuối 07:04:01Z). Số ĐẦY ĐỦ thuộc T9-283.

## §3. Daemon — lan 281 dừng giữa đời #274; lan 282 trên 7b13ed33, reboot giữa đợt, relaunch trên a2b16c9f

### §3a. Lan 281 dừng 04:25Z giữa đời boot #274, không relaunch giữa hai đợt
- Mẫu cuối main 04:25:49Z / live 04:26:46Z / marker-281 cuối 04:26:30Z / B2 cuối 03:52:09Z (boot #274 7b3f9312); #274 sống tiếp tới 05:30:43Z (3.894 s sau khi lan dừng). **0 mẫu từ 04:25:49Z tới khi lan 282 relaunch 05:37:08Z** — hệ quả FULL 281 đuôi mù 4.202/4.145 s (§4). Driver-274 đã done 04:08:12Z trước khi lan dừng nên ENOSPC #274 không mất điểm. Nguyên nhân chưa xác minh được; lan 282 launch bằng setsid/nohup tách session như 280/281.

### §3b. Lan 282 trên boot 7b13ed33 + relaunch sau reboot giữa đợt
| Lan | Boot | Relaunch | Pids ps-xác-minh (b2watch/marker-cũ/marker-282/sampler/driver/watcher/autotrigger) | Mẫu đầu |
|---|---|---|---|---|
| 282 (7b13ed33) | 7b13ed33 (khả năng #275) | 05:37:08Z | 4411 / 4412 / 4413 / 4414 / 4416 (driver-275) / 4417 / 4418 | 05:37:08Z: main avail 1.512.540 / bal 4.843.380 / load1 4,31; live avail 1.511.964 |
| 282 (a2b16c9f) | a2b16c9f (khả năng #276) | 07:03:41Z | 1936 / 1938 / 1939 / 1937 / 1941 (driver-276) / — (watcher đã xong) / 1943 | 07:03:41Z: main avail 1.647.308 / bal 5.060.200 / load1 3,22; live avail 1.645.304 |

- Boot lúc mở đợt: btime 05:30:43Z, boot_id `7b13ed33-1a54-44d1-8d40-53171bbbfcc9` (khả năng #275/reboot #94; 308 s trước đợt mở). Kiểm ps trực tiếp lúc mở: 0 daemon.
- Gate-check trước relaunch: CLEAR với `gate || exit 1` thật sự (kit tạo 05:37Z, launch 05:37:08Z). DECODE marker PRESENT đầu poll 05:42:49Z, sau relaunch ~6 phút. Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 281.
- Khe mù đầu W282: 05:35:51Z–05:37:08Z = 77 s main/live.
- **Reboot giữa đợt (btime mới 07:02:22Z, 7b13ed33→a2b16c9f):** mẫu cuối main 07:02:14Z / live 07:02:10Z trên boot cũ; T9 phát hiện khi kiểm boot trực tiếp 07:03:33Z, relaunch append-only 07:03:41Z gate CLEAR. Khe mù reboot: main 87 s, live 91 s. Watcher sampler không relaunch (đã xong, cờ đã đặt 05:58:40Z). Driver-276 tạo + launch 07:03:41Z gate CLEAR, bash -n + test `gate_clear` TRUE trước launch.
- **RAM-min 282 LIVE (snapshot 07:29Z): main min 204.612 @06:03:10Z / live min 212.208 @06:03:09Z (n=112/112); maxavail main 2.738.020 / live 2.736.108; CEILbal 3/3.** Số đóng băng thuộc T10-282/T9-283. 6 daemon (b2watch/marker-cũ/marker-282/sampler/driver-276/autotrigger) còn chạy lúc kiểm 07:29Z; driver-275 done 06:23:40Z, watcher xong 05:58:40Z.

## §4. FULL 281 — RAM-min / B2 #91 / live #99 / birefnet (KHỚP T5-282 TUYỆT ĐỐI)

Script `t9-282-full281.py` (END = 05:35:51Z cuối cửa W281, không phải FREEZE — bài học F-271-T9-2), output `t9-282-full281.out` ghi 05:37Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail/CEIL cả main+live, B2 count); **T5-282 khớp T9 từng số headline (main/live/B2/live99/CEILbal) — FULL-vs-FULL.**
- **RAM-min 281 ĐẦY ĐỦ-trên-quan-sát = 501.192 main @03:09:29Z / 544.476 live @04:26:46Z (107/108 mẫu, 02:37:27Z–04:25:49Z / 02:37:27Z–04:26:46Z; #273 35/35 + #274 72/73)** — live min ở mẫu CUỐI (sau snapshot LIVE 04:09Z của T9-281 là 549.656). Main: mean 1.504.873,2, gateA 81/107, <512k 2, <300k 0, maxavail 2.981.148 @04:08:49Z (47,38% GUARD), maxbal 6.143.604 (95,34% CEIL), CEILbal 0, load1max 12,70, maxgap 196 s. Live: mean 1.497.201,3, gateA 82/108, <512k 0, <300k 0, maxavail 2.961.332 @04:08:46Z (47,07% GUARD), maxbal 6.243.588 (96,89%), CEILbal 0, load1max 12,70, maxgap 197 s.
- **KHÔNG KỶ LỤC** (live 544.476 cách kỷ lục live 156.960 rất xa). **CEILbal 0/0** (pin/E-247 thuộc T5-282 phán; T9 không phán thay).
- **Khoảng mù W281:** đầu mù 96 s main/live (02:35:51Z–02:37:27Z); khe reboot 196 s main / 197 s live; đuôi mù 4.202 s main / 4.145 s live (04:25:49Z/04:26:46Z → 05:35:51Z, lan dừng giữa đời #274). Tổng mù ~4.494 s/10.800 s main (~41,6%), ~4.438 s live (~41,1%) — min chỉ trên mẫu quan sát được.
- **B2 #91 ĐẦY ĐỦ = 379 spike** (đầu 02:37:27Z, cuối 03:52:09Z, load1max 12,85; theo boot #273: 154, #274: 225; theo giờ 02:129/03:250; top chrome 187, MainThread 59, WebKitWebProces 59, ffmpeg 34, hatch 22, apt-get 8, python3 6, find/privsep-test-fu/MiniBrowser/esbuild 1 mỗi loại, sum 379, ps-top 0). Theo cửa DECODE-281: S1 2, G1 7, D1a 85, G2 0, D1b 40; W1-281: 0 spike trong 3 cửa. GATE-SUPPRESSED đợt 281: 0 poll (tổng 144).
- **Live #99 ĐẦY ĐỦ = KHÔNG ĐẠT** (108 mẫu, maxavail 2.961.332 = 47,07% GUARD, 0 chạm GUARD; **tổng 10.858 + 108 = 10.966**). **Birefnet 281 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot 7b13ed33 (khả năng #275) = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver tạo + launch 05:37:08Z gate CLEAR (trước DECODE), relaunch **0 @05:37:11Z** (headroom 30.000, ceiling 64.256); mid epoch 06:02:08Z rơi trong DECODE-282 nên wait_gate defer 21× (first-blocked 06:02:12Z, gate-clear 06:23:12Z), mid **0 @06:23:16Z**; close **0 @06:23:40Z** (close epoch 06:17:08Z đã qua, chạy ngay sau mid); driver done 06:23:40Z. 0 probe ghi trong cửa DECODE.
- **ENOSPC boot a2b16c9f (khả năng #276) = 0 (2/3 điểm lúc nộp).** Driver-276 tạo + launch 07:03:41Z gate CLEAR sau reboot giữa đợt, relaunch **0 @07:03:45Z**, mid **0 @07:28:48Z**; close epoch 07:43:41Z (sau FREEZE) — điểm close thuộc T9-283 xác nhận trên đĩa.
- Neo giữ nguyên: **#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG**, **#273 = 0 (1/3)**, **#272 = 0 (2/3)** ngoài set, **#268 NO DATA FINAL**, **#265 = 1/3 UNDETERMINED**. Set 0 (3/3) thêm 7b13ed33 (parent xác nhận số thứ tự).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + kiểm `gate_clear` bằng mắt + chạy thử hàm thật trước launch cả hai driver (bài học §9-275/…/281).

## §6. DECODE-282 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 05:42:49Z, PRESENT cuối 06:22:31Z, CLEAR 06:22:52Z; driver P3: marker đặt 05:45:45Z, **GO 06:22:33Z**. S1/G1/D1a chi tiết thuộc P3-282 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script 05:37Z, START-282.txt + full281.out 05:37Z, gate CLEAR từng lần với `|| exit 1`) hoặc sau GO (driver-276 kit 07:03Z, LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER282-ON 05:58:40Z (thiết bị đo, như SAMPLER281-ON caveat 0 F ở (n)-281). Driver-275 mid defer trong cửa, 0 probe ghi trong cửa.
- Phân tích FULL281 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-282 — chưa mở tính tới lúc nộp, T9 0 ghi tay, 0 suppressed mới
- W1-ACTIVE: 0 dòng trong marker-watch-282.log tính tới snapshot nộp; T4 hết hạn chờ 07:12Z với 0 attempt (poll-t4.log). Nếu W1 mở sau khi T9 nộp, b2watch gate vẫn suppress ghi trong cửa và flush GATE-SUPPRESSED sau khi marker dọn — T9-283 đếm.
- Hệ quả phía T9: 0 poll suppressed mới, tổng suppressed GIỮ 144; T9 0 lần ghi tay trong mọi cửa W1 (chưa có cửa nào). Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (trước đợt) | 05:30:43Z | #274 7b3f9312 → 7b13ed33 (khả năng #275) | #274: 8.337 s (03:11:46Z → 05:30:43Z) | 308 s trước đợt mở; lan 281 đã dừng từ 04:25Z nên đuôi #274 mù 3.894 s, driver-274 đã done trước đó |
| (giữa đợt) | 07:02:22Z (btime mới) | 7b13ed33 → a2b16c9f (khả năng #276) | 7b13ed33: 5.499 s (05:30:43Z → 07:02:22Z) | Sau GO (06:22:33Z), trước FREEZE; giết lan (driver-275 đã done, watcher đã xong); lan relaunch 07:03:41Z, khe mù 87/91 s; driver-276 ENOSPC 0 (2/3 lúc nộp) |
- Số thứ tự reboot/boot theo khả năng #275/#276, parent/T2 phán THẬT/KHÔNG + số thứ tự. Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **(1) Lỗi adapt quote driver-275 bắt ở khâu adapt (không phải F đợt này):** phép thay chuỗi thêm round282-t4 chạm cả dạng `[ ! -e "$H/round282-t4/W1-ACTIVE" "$H/round281-t4/W1-ACTIVE" ]` (binary operator expected) — test `gate_clear` hàm thật bắt ngay (FALSE), sửa, test lại TRUE, rồi mới launch. 0 daemon/probe chạy trên bản lỗi. Cùng họ lỗi adapt §9-275/…/281 — test hàm thật trước launch là chốt chặn hiệu quả.
- **(2) Lan 281 dừng giữa đời boot #274** (04:25Z, ~10 phút trước FREEZE 281) làm đuôi W281 mù ~38,9% — lan 282 launch setsid/nohup tách session như 280/281 mà lan 281 vẫn dừng; nếu lan 282 vẫn dừng sau khi T9 nộp, nguyên nhân nằm ngoài session lane, parent cân cơ chế giữ lan giữa hai đợt.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check `|| exit 1` thật sự; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-283
- **FULL 282** với cửa W282 = [05:35:51Z, 08:35:51Z): RAM-min/B2 #92/live #100 (base live 10.966); đầu mù 77 s + khe reboot 87/91 s; snapshot LIVE 07:29Z: RAM-min main 204.612/live 212.208 (n=112/112), CEILbal 3/3, B2 391; W1-282 chưa mở tính tới lúc T9-282 nộp, suppressed tổng 144.
- **ENOSPC 7b13ed33 = 0 (3/3) ĐÃ ĐÓNG; a2b16c9f = 0 (2/3 lúc nộp, close epoch 07:43:41Z — kiểm driver-276.out); #274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG; #273 = 0 (1/3); #272 = 0 (2/3); #268 NO DATA FINAL; #265 = 1/3 UNDETERMINED.** Boot mới ở 283 cần driver mới khi gate CLEAR.
- **Daemon lan 282 đang chạy trên boot a2b16c9f** (6 daemon; driver-275 done, watcher xong); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 283: MỘT watcher duy nhất** (T9 sở hữu như 275–282; P3 không chạy watcher riêng — phối hợp giữ nguyên).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND282_T9_LIMITS.md` — viết sau GO + sau driver-275 close + sau reboot/relaunch + sau driver-276 mid, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round282-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-282 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
