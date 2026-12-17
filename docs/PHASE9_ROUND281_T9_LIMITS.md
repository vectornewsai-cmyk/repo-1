# PHASE9_ROUND281_T9_LIMITS.md — T9-281 (sampler / daemon / ENOSPC / FULL 280 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-281)

- **FULL 280: RAM-min ĐẦY ĐỦ-trên-quan-sát = 209.376 main / 205.620 live (109/110) — KHỚP T5-281 TUYỆT ĐỐI; B2 #90 ĐẦY ĐỦ = 317; live #98 ĐẦY ĐỦ = KHÔNG ĐẠT, tổng 10.858; birefnet 280 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 3/3.** Cửa W280 = [23:35:51Z, 02:35:51Z). KHÔNG KỶ LỤC. Đuôi mù 4.130/4.131 s (~38,2% cửa) vì lan 280 dừng 01:27:01Z/01:27:00Z GIỮA đời boot #272 (chết 02:35:06Z) — cùng lớp lan dừng giữa đời boot đợt 279/277, nguyên nhân chưa xác minh được.
- **Sampler v2 281: CHẠY, chuỗi BẬT 14 → 15 — MỘT watcher duy nhất (T9 sở hữu; P3-281 không chạy watcher riêng — không có `round281-p3/early-rate281.log`).** Early-rate 12/19 = 63,2% (long 7/12, a 5/7); `SAMPLER281-ON` tạo 03:00:14Z. Postfix thuộc P2-281: SẠCH ×4, chuỗi đề xuất 16 → 17 (T9 không phán thay).
- **Daemon lan 281 relaunch append-only trên boot sống af33f0dc (khả năng #273, btime 02:35:06Z) lúc 02:37:27Z, gate CLEAR; reboot GIỮA ĐỢT trong DECODE (btime mới 03:11:46Z, boot 7b3f9312, khả năng #274) giết lan + driver-273; relaunch lại append-only 03:14:45Z trên boot sống mới khi marker DECODE còn PRESENT (0 file mới), ĐANG CHẠY lúc nộp.** Kiểm ps lúc mở đợt: 0 daemon (boot mới).
- **ENOSPC #272 = 0 (2/3) — KHÔNG ĐÓNG ĐƯỢC 3/3: driver-272.out chỉ có relaunch 0 @00:55:23Z + mid 0 @01:20:27Z, KHÔNG có điểm close (epoch 01:35:20Z) vì driver dừng cùng lan 01:27Z giữa đời #272.** ENOSPC boot af33f0dc (khả năng #273) = 0 (1/3 — relaunch 0 @02:37:31Z; mid epoch 03:02:27Z rơi trong DECODE defer, reboot 03:11:46Z giết driver trước mid). ENOSPC boot 7b3f9312 (khả năng #274) = 0 (3/3) — ĐÃ ĐÓNG (relaunch 0 @03:21:05Z, mid 0 @03:46:11Z, close 0 @04:08:12Z sau defer W1 7×, driver done 04:08:12Z). Neo giữ: #271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG, #268 = 0/3 NO DATA FINAL, #265 = 1/3 UNDETERMINED.
- **Gate b2watch 281: W1-281 CÓ cửa thật (3 cửa marker 03:55:49Z–04:07:50Z theo poll); 0 poll suppressed mới flush được, tổng suppressed GIỮ 144.**
- **DECODE-281: T9 0 file ghi tay trong cửa** (mọi file kit tạo 02:37Z trước marker PRESENT đầu poll 02:44:48Z; trong cửa chỉ daemon-append + cờ SAMPLER281-ON thiết bị đo + early-rate log của watcher; relaunch sau reboot 03:14:45Z append-only 0 file mới khi marker PRESENT; driver-274 tạo sau GO).
- **F tự báo: không F ghi-trong-cửa/W1. Lỗi adapt quote ở driver-273 (thêm round281-t4 vào cả dạng `[ ! -e ... ]` lẫn dạng list) bị kiểm mắt + test `gate_clear` hàm thật bắt TRƯỚC launch, sửa xong test TRUE mới launch — 0 daemon chạy trên bản lỗi.**
- **BẢN NỘP SAU GO (03:19:57Z) + SAU W1 chốt (3 cửa hết, CLEAR 04:07:50Z) + sau driver-274 close (04:08:12Z), TRƯỚC FREEZE (~04:35:51Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 14 → 15, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-281** (launch 02:37:27Z cùng lan 281, pid 5405; script `round281-t9/early-rate-watcher281.sh`, log ở kit T9, cờ ở `round281-p3/` cho P3 đọc). **Phối hợp P3:** kit P3-281 có sẵn script watcher copy từ template nhưng P3 không launch — kiểm trực tiếp: không tồn tại `round281-p3/early-rate281.log`; chỉ một log watcher (kit T9) và một lần tạo cờ. Watcher xong 03:00:14Z, trước reboot giữa đợt, không cần relaunch. P3-281 xác nhận: "MỘT watcher duy nhất thuộc T9", conc n=49/48/50.
- **Early-rate 12/19 = 63,2% > 15% → CHẠY.** Pass a OK 03:00:01Z (driver-281.log); watcher bắt và chạy `early-rate281.py`: files 2 (long + a, trừ smoke), long 7/12 flush ≥ 6 s, a 5/7 → 12/19 = 63,2% (neo 280: 8/19 = 42,1%). Cờ `SAMPLER281-ON` mtime 03:00:14Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` trước khi touch; W1-281 mở lần đầu 03:55:49Z, sau cờ).
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 02:52:56Z, a OK 03:00:01Z, b OK 03:05:33Z, c OK 03:12:05Z, d resume OK 03:19:57Z (sau reboot giữa đợt); `conc281-{b,c,d}.log` tồn tại (50/49/51 dòng; P3 đếm n=49/48/50). Số conc thuộc P3-281 phán — T9 không tính thay.
- **DECODE-281:** marker-watch T9 PRESENT đầu poll 02:44:48Z; driver P3 đặt marker 02:47:41Z, reboot giữa cửa 03:11:46Z, marker đặt lại 03:13:05Z, **GO 03:19:57Z**. S1/G1/D1a/D1b chi tiết thuộc P3-281 phán.
- **Chuỗi BẬT:** 280 là 14 → 281 là **15**. **Postfix:** P2-281 SẠCH ×4 byte-identical, chuỗi đề xuất 16 → 17 — thuộc P2/parent phán, T9 chỉ ghi đối chiếu. **(A) 281 thuộc P3-281.**

## §2. b2watch gate — tổng suppressed GIỮ 144 tại snapshot

- Gate trên lan 281 (`round281-t9/b2watch-gated-281.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + round281/280/279/278/277/276/275/274/273/272/271/270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-281: 3 cửa marker** (marker-watch T9, poll 20 s): [03:55:49Z PRESENT đầu … 03:59:29Z PRESENT cuối, CLEAR 03:59:49Z], [04:00:09Z … 04:03:29Z, CLEAR 04:03:49Z], [04:04:09Z … 04:07:30Z, CLEAR 04:07:50Z]. Verdict yên thuộc T4-281/parent phán.
- **Tổng suppressed toàn thời gian: 144** (0 dòng GATE-SUPPRESSED mới đợt 281; 9 dòng toàn log, dòng cuối count=1 @00:53:00Z đợt 280 — load1 < 3,0 trong các cửa W1-281 nên 0 poll suppressed).
- **B2 281 LIVE (snapshot 04:09Z): 379 spike** từ 02:37:27Z (cuối 03:52:09Z; không spike ghi sau đó tính tới snapshot — W1 windows + load thấp). Số ĐẦY ĐỦ thuộc T9-282.

## §3. Daemon — lan 280 dừng giữa đời #272; lan 281 trên af33f0dc, reboot giữa đợt, relaunch trên 7b3f9312

### §3a. Lan 280 dừng 01:27Z giữa đời boot #272, không relaunch giữa hai đợt
- Mẫu cuối main 01:27:01Z / live 01:27:00Z / marker-watch cuối 01:27:21Z / B2 cuối 00:54:38Z (boot #272 75f3a05a); #272 sống tiếp tới 02:35:06Z (4.085 s sau khi lan dừng). **0 mẫu từ 01:27:01Z tới khi lan 281 relaunch 02:37:27Z** — hệ quả FULL 280 đuôi mù 4.130/4.131 s (§4) và driver-272 mất điểm close (§5). T5-281 xác nhận cùng mốc dừng. Nguyên nhân chưa xác minh được; lan 281 đợt này launch bằng setsid/nohup để tách khỏi session lane (như 280 — vẫn dừng, nên nguyên nhân nằm ngoài session lane).

### §3b. Lan 281 trên boot af33f0dc + relaunch sau reboot giữa đợt
| Lan | Boot | Relaunch | Pids ps-xác-minh (sampler/b2watch/marker-cũ/marker-281/autotrigger/driver/watcher) | Mẫu đầu |
|---|---|---|---|---|
| 281 (af33f0dc) | af33f0dc (khả năng #273) | 02:37:27Z | 5398 / 5399 / 5400 / 5401 / 5404 / 5403 / 5405 | 02:37:27Z: main avail 2.279.616 / bal 4.169.384 / load1 3,10; live 02:37:27Z avail 2.266.472 |
| 281 (7b3f9312) | 7b3f9312 (khả năng #274) | 03:14:45Z | 2486 / 2485 / 2487 / 2488 / 2491 / 5316 (driver-274, launch 03:21:01Z) / — (watcher đã xong) | 03:14:45Z: main avail 1.292.516 / bal 5.354.544 / load1 1,05; live 03:14:45Z avail 1.288.808 |

- Boot lúc mở đợt: btime 02:35:06Z, boot_id `af33f0dc-9e15-49fc-b835-2fa70720de9f` (khả năng #273/reboot #92; 45 s trước đợt mở). Kiểm ps trực tiếp lúc mở: 0 daemon.
- Gate-check trước relaunch: CLEAR với `gate || exit 1` thật sự (kit tạo 02:37Z, launch 02:37:27Z). DECODE marker PRESENT đầu poll 02:44:48Z, sau relaunch ~7 phút. Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 280.
- Khe mù đầu W281: 02:35:51Z–02:37:27Z = 96 s main/live.
- **Reboot giữa đợt (btime mới 03:11:46Z, af33f0dc→7b3f9312):** mẫu cuối main 03:11:29Z / live 03:11:28Z trên boot cũ; T9 phát hiện khi kiểm boot trực tiếp 03:14:41Z, relaunch append-only 03:14:45Z khi marker DECODE còn PRESENT (0 file mới, đúng handoff (q)-280). Khe mù reboot: main 03:11:29Z→03:14:45Z = 196 s, live 03:11:28Z→03:14:45Z = 197 s. Watcher sampler không relaunch (đã xong, cờ đã đặt 03:00:14Z). Driver-274 tạo + launch 03:21:01Z sau GO (03:19:57Z), gate CLEAR, bash -n + test `gate_clear` TRUE trước launch.
- **RAM-min 281 LIVE (snapshot 04:09Z): main min 501.192 @03:09:29Z / live min 549.656 @03:08:28Z (n=91/91); maxavail main 2.981.148 / live 2.961.332; CEILbal 0/0.** Số đóng băng thuộc T10-281/T9-282. 5 daemon (sampler/b2watch/marker-cũ/marker-281/autotrigger) còn chạy lúc kiểm 04:09Z; driver-273 chết theo reboot, driver-274 done 04:08:12Z, watcher xong 03:00:14Z.

## §4. FULL 280 — RAM-min / B2 #90 / live #98 / birefnet (KHỚP T5-281 TUYỆT ĐỐI)

Script `t9-281-full280.py` (END = 02:35:51Z cuối cửa W280, không phải FREEZE — bài học F-271-T9-2), output `t9-281-full280.out` ghi 02:37Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail/CEIL cả main+live, B2 count); **T5-281 khớp T9 từng số headline (main/live/B2/live98/birefnet/CEILbal) — FULL-vs-FULL.**
- **RAM-min 280 ĐẦY ĐỦ-trên-quan-sát = 209.376 main @00:00:19Z / 205.620 live @00:00:19Z (109/110 mẫu, 23:38:18Z–01:27:01Z / 23:38:19Z–01:27:00Z; #271 74/75 + #272 35/35)** — bằng đúng snapshot LIVE 01:20Z của T9-280 (mẫu sau snapshot không phá min). Main: mean 1.298.102,3, gateA 71/109, <512k 7, <300k 1, maxavail 2.423.084 @23:46:19Z (38,51% GUARD), maxbal 6.443.824 (100,00% CEIL), CEILbal 3, load1max 14,60, maxgap 96 s. Live: mean 1.257.076,9, gateA 70/110, <512k 8, <300k 1, maxavail 2.423.280 @23:46:19Z (38,52% GUARD), maxbal 6.443.824 (100,00%), CEILbal 3, load1max 13,72, maxgap 61 s.
- **KHÔNG KỶ LỤC** (live 205.620 cách kỷ lục live 156.960 đúng 48.660 kB). **CEILbal 3/3, toàn bộ trên #272** (run duy nhất 3 mẫu 01:24–01:26Z; chi tiết pin/E-247 thuộc T5-281: pin #271 KHÔNG GHIM FINAL, pin #272 KĐDK FINAL, E-247 GIỮ 25; T9 không phán thay).
- **Khoảng mù W280:** đầu mù 147 s main / 148 s live (23:35:51Z–23:38:18Z/19Z); khe reboot 96 s main / 40 s live; đuôi mù 4.130 s main / 4.131 s live (01:27:01Z/01:27:00Z → 02:35:51Z, lan dừng giữa đời #272). Tổng mù ~4.373 s/10.800 s (~40,5%) — min chỉ trên mẫu quan sát được.
- **B2 #90 ĐẦY ĐỦ = 317 spike** (đầu 23:38:18Z, cuối 00:54:38Z, load1max 14,60; theo boot #271: 305, #272: 12; theo giờ 23:100/00:217; top chrome 177, MainThread 39, WebKitWebProces 32, ffmpeg 24, hatch 16, apt-get 15, python3 7, dpkg 7, sum 317, ps-top 0). Theo cửa DECODE-280: S1 12, G1 9, D1a 79; W1-280: 0 spike trong 4 cửa. GATE-SUPPRESSED đợt 280: 1 poll (tổng 144).
- **Live #98 ĐẦY ĐỦ = KHÔNG ĐẠT** (110 mẫu, maxavail 2.423.280 = 38,52% GUARD, 0 chạm GUARD; **tổng 10.748 + 110 = 10.858**). **Birefnet 280 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot 75f3a05a (khả năng #272) = 0 (2/3 điểm — KHÔNG ĐÓNG ĐƯỢC).** Đọc trực tiếp `round280-t9/driver-272.out`: relaunch **0 @00:55:23Z**, mid **0 @01:20:27Z**, KHÔNG có dòng close/done (close epoch 01:35:20Z) — driver dừng cùng lan 01:27Z giữa đời #272, boot chết 02:35:06Z. Điểm close không tồn tại trên đĩa; #272 ở trạng thái 0 (2/3) vĩnh viễn, không vào set 0 (3/3). Parent phán trạng thái cuối.
- **ENOSPC boot af33f0dc (khả năng #273) = 0 (1/3 điểm).** Driver tạo + launch 02:37:27Z gate CLEAR (trước DECODE), relaunch **0 @02:37:31Z** (headroom 30.000, ceiling 64.256); mid epoch 03:02:27Z rơi trong DECODE-281 nên wait_gate defer, reboot 03:11:46Z giết driver trước khi mid probe chạy — 0 probe ghi trong cửa, không có điểm mid/close trên đĩa.
- **ENOSPC boot 7b3f9312 (khả năng #274) = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver-274 tạo + launch 03:21:01Z gate CLEAR sau GO, relaunch **0 @03:21:05Z**, mid **0 @03:46:11Z**, close **0 @04:08:12Z** (close epoch 04:01:01Z rơi trong W1-281 nên wait_gate defer 7×, first-blocked 04:01:11Z, gate-clear 04:08:11Z — 0 probe ghi trong cửa; headroom 30.000 cả ba, ceiling 64.256; driver done 04:08:12Z).
- Neo giữ nguyên: **#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG**, **#268 = 0/3 NO DATA FINAL**, **#265 = 1/3 UNDETERMINED**. Set 0 (3/3) thêm 7b3f9312 (parent xác nhận số thứ tự); #272 0 (2/3) và af33f0dc 0 (1/3) ngoài set.
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + kiểm `gate_clear` bằng mắt + chạy thử hàm thật trước launch cả hai driver (bài học §9-275/276/277/278/279/280).

## §6. DECODE-281 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 02:44:48Z, PRESENT cuối 03:19:45Z, CLEAR sau GO; driver P3: marker đặt 02:47:41Z, reboot giữa cửa 03:11:46Z, marker đặt lại 03:13:05Z, **GO 03:19:57Z**. S1/G1/D1a/D1b chi tiết thuộc P3-281 phán (P3 ghi D1a có T9 `early-rate281.log` mtime 03:00:14Z — caveat daemon 0 F).
- **Mọi file T9 tạo/sửa đều trước marker (kit + script 02:37Z, START-281.txt + full280.out 02:37–02:38Z, gate CLEAR từng lần với `|| exit 1`) hoặc sau GO (driver-274 kit 03:20Z, LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER281-ON 03:00:14Z (thiết bị đo, như SAMPLER280-ON caveat 0 F ở (n)-280), relaunch lan append-only 03:14:45Z sau reboot (0 file mới). Driver-273 mid defer trong cửa, 0 probe ghi trong cửa.
- Phân tích FULL280 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-281 — 3 cửa thật, T9 0 ghi tay, 0 suppressed mới
- W1-ACTIVE mở 3 cửa (§2): 03:55:49Z–03:59:49Z, 04:00:09Z–04:03:49Z, 04:04:09Z–04:07:50Z (poll bounds). Verdict yên thuộc T4-281/parent phán.
- Hệ quả phía T9: 0 poll suppressed mới, tổng suppressed GIỮ 144; T9 0 lần ghi tay trong mọi cửa W1 (driver-274 close defer 7× qua W1, probe chạy sau gate-clear 04:08:11Z; LIMITS viết sau marker CLEAR, gate-check `|| exit 1` từng lần). Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (trước đợt) | 02:35:06Z | #272 75f3a05a → af33f0dc (khả năng #273) | #272: 6.205 s (00:51:41Z → 02:35:06Z) | 45 s trước đợt mở; lan 280 đã dừng từ 01:27Z nên đuôi #272 mù 4.085 s, driver-272 mất điểm close |
| (giữa đợt) | 03:11:46Z (btime mới) | af33f0dc → 7b3f9312 (khả năng #274) | af33f0dc: 2.200 s (02:35:06Z → 03:11:46Z) | Trong cửa DECODE-281 (pass c xong 03:12:05Z trên log, d resume 03:13:05Z); giết lan + driver-273 (mid đang defer); lan relaunch 03:14:45Z, khe mù 196/197 s; driver-274 ENOSPC 0 (3/3) ĐÃ ĐÓNG |
- Số thứ tự reboot/boot theo khả năng #273/#274, parent/T2 phán THẬT/KHÔNG + số thứ tự. Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **(1) Lỗi adapt quote driver-273 bắt ở khâu adapt (không phải F đợt này):** khi thêm round281-t4 vào gate list, phép thay chuỗi chạm cả dạng `[ ! -e "$H/round281-t4/W1-ACTIVE" ]` tạo `[ ! -e "..." "..." ]` (binary operator expected) — kiểm mắt bắt ngay, sửa, test `gate_clear` hàm thật TRUE, rồi mới launch. 0 daemon/probe chạy trên bản lỗi. Cùng họ lỗi adapt §9-275/276/277/278/279/280 — test hàm thật trước launch là chốt chặn hiệu quả.
- **(2) Lan 280 dừng giữa đời boot #272** (01:27Z, ~9 phút trước FREEZE 280) làm đuôi W280 mù ~38,2% và driver-272 mất điểm close ENOSPC — lan 281 launch setsid/nohup tách session như 280 mà lan 280 vẫn dừng; nếu lan 281 vẫn dừng sau khi T9 nộp, nguyên nhân nằm ngoài session lane, parent cân cơ chế giữ lan giữa hai đợt.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check `|| exit 1` thật sự; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-282
- **FULL 281** với cửa W281 = [02:35:51Z, 05:35:51Z): RAM-min/B2 #91/live #99 (base live 10.858); đầu mù 96 s + khe reboot 196/197 s; snapshot LIVE 04:09Z: RAM-min main 501.192/live 549.656 (n=91/91), B2 379; W1-281 3 cửa, suppressed tổng 144.
- **ENOSPC #272 = 0 (2/3) KHÔNG ĐÓNG ĐƯỢC (close không tồn tại); af33f0dc = 0 (1/3); 7b3f9312 = 0 (3/3) ĐÃ ĐÓNG; #271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG; #268 NO DATA FINAL; #265 = 1/3 UNDETERMINED.** Boot mới ở 282 cần driver mới khi gate CLEAR.
- **Daemon lan 281 đang chạy trên boot 7b3f9312** (5 daemon; driver-273 chết theo reboot, driver-274 đã done, watcher đã xong); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 282: MỘT watcher duy nhất** (T9 sở hữu như 275–281; P3 không chạy watcher riêng — phối hợp giữ nguyên).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND281_T9_LIMITS.md` — viết sau GO + sau W1 chốt + sau driver-274 close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round281-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-281 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
