# PHASE9_ROUND285_T9_LIMITS.md — T9-285 (sampler / daemon / ENOSPC / FULL 284 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-285)

- **FULL 284: RAM-min ĐẦY ĐỦ-trên-quan-sát = 368.140 main / 228.240 live (103/103) — KHỚP T5-285 TUYỆT ĐỐI; B2 #94 ĐẦY ĐỦ-trên-quan-sát = 371; live #102 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT, tổng 11.298; birefnet 284 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 0/0.** Cửa W284 = [11:35:51Z, 14:35:51Z). KHÔNG KỶ LỤC. Đuôi mù 4.572/4.576 s (~42,3% cửa) vì lan 284 dừng 13:19:39Z/13:19:35Z GIỮA đời boot #279 (chết 14:35:07Z) — lần thứ bảy lan dừng giữa đời boot (277/279/280/281/282/283/284), nguyên nhân chưa xác minh được.
- **Sampler v2 285: CHẠY, chuỗi BẬT 18 → 19 — MỘT watcher duy nhất (T9 sở hữu; P3-285 không chạy watcher riêng — không có `round285-p3/early-rate285.log`).** Early-rate 8/19 = 42,1% (a 4/7, long 4/12); `SAMPLER285-ON` tạo 14:59:18Z sau pass a OK.
- **Daemon lan 285 relaunch append-only trên boot sống c5dd0fcf (khả năng #280, btime 14:35:07Z) lúc 14:37:02Z, gate CLEAR, ĐANG CHẠY lúc nộp.** Kiểm ps lúc mở đợt: 0 daemon (boot mới). Không reboot giữa đợt tính tới lúc nộp.
- **ENOSPC boot c5dd0fcf (khả năng #280) = 0 (3/3 — ĐÃ ĐÓNG (relaunch 0 @14:37:04Z, mid 0 @15:19:09Z sau defer DECODE 17×, close 0 @15:19:31Z, driver done 15:19:32Z))**. Neo giữ: #279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG, #277 = 0 (1/3), #276 = 0 (2/3), #273 = 0 (1/3), #272 = 0 (2/3) UNDETERMINED ngoài set, #268 = 0/3 NO DATA FINAL, #265 = 1/3 UNDETERMINED.
- **Gate b2watch 285: tính tới lúc nộp 0 cửa W1 (marker-watch 0 poll W1-ACTIVE); 0 poll suppressed mới, tổng suppressed GIỮ 152.**
- **DECODE-285: T9 0 file ghi tay trong cửa** (mọi file kit tạo 14:36–14:37Z trước marker PRESENT đầu poll 14:43:43Z; trong cửa chỉ daemon-append + cờ SAMPLER285-ON thiết bị đo + early-rate log của watcher; driver-280 mid defer qua DECODE, 0 probe ghi trong cửa).
- **F tự báo: không F ghi-trong-cửa/W1. Lỗi adapt quote ở driver-280 (thêm round285-t4 chạm dạng `[ ! -e ... ]` ở cả gate_clear lẫn blocking_marker) bị bash -n + test `gate_clear` hàm thật bắt TRƯỚC launch, sửa xong test TRUE mới launch — 0 daemon chạy trên bản lỗi (như 281/282/283/284).**
- **BẢN NỘP SAU GO (15:18:20Z) + sau driver-280 close (15:19:32Z), TRƯỚC FREEZE (~16:35:51Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 18 → 19, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-285** (launch 14:37:02Z cùng lan 285, pid 5017; script `round285-t9/early-rate-watcher285.sh`, log ở kit T9, cờ ở `round285-p3/` cho P3 đọc). **Phối hợp P3:** kiểm trực tiếp lúc nộp: không tồn tại `round285-p3/early-rate285.log`; chỉ một log watcher (kit T9) và một lần tạo cờ. Watcher xong 14:59:18Z.
- **Early-rate 8/19 = 42,1% > 15% → CHẠY.** Pass a OK 14:59:10Z (driver-285.log); watcher bắt và chạy `early-rate285.py`: files 2 (long + a, trừ smoke), a 4/7, long 4/12 flush ≥ 6 s → 8/19 = 42,1% (neo 284: 16/20 = 80,0%). Cờ `SAMPLER285-ON` mtime 14:59:18Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` trước khi touch).
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 14:52:06Z, a OK 14:59:10Z, b OK 15:04:12Z, c OK 15:12:15Z, d OK 15:18:20Z; `conc285-{b,c,d}.log` tồn tại (50/50/50 dòng). Số conc thuộc P3-285 phán — T9 không tính thay.
- **DECODE-285:** marker-watch T9 PRESENT đầu poll 14:43:43Z, PRESENT cuối 15:18:05Z, CLEAR 15:18:25Z; driver P3 **GO 15:18:20Z** (5/5 pass att1, không reboot giữa cửa). S1/G1/D1 chi tiết thuộc P3-285 phán.
- **Chuỗi BẬT:** 284 là 18 → 285 là **19**. **Postfix thuộc P2-285, (A) thuộc P3-285** — T9 không phán thay.

## §2. b2watch gate — tổng suppressed GIỮ 152 tại snapshot

- Gate trên lan 285 (`round285-t9/b2watch-gated-285.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + round285/284/283/282/281/280/279/278/277/276/275/274/273/272/271/270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-285 tính tới lúc nộp: 0 cửa** (marker-watch 0 poll W1-ACTIVE tới snapshot). Nếu W1 mở sau khi T9 nộp, b2watch gate vẫn suppress ghi trong cửa và flush GATE-SUPPRESSED sau khi marker dọn — T9-286 đếm. Verdict yên thuộc T4-285/parent phán.
- **Tổng suppressed toàn thời gian: 152** (0 dòng GATE-SUPPRESSED mới đợt 285; 10 dòng toàn log, dòng cuối count=8 @13:01:31Z đợt 284).
- **B2 285 LIVE (snapshot 15:24Z): 216 spike** từ 14:37:02Z, spike cuối 15:22:52Z. Số ĐẦY ĐỦ thuộc T9-286.

## §3. Daemon — lan 284 dừng giữa đời #279; lan 285 trên c5dd0fcf

### §3a. Lan 284 dừng 13:19Z giữa đời boot #279, không relaunch giữa hai đợt
- Mẫu cuối main 13:19:39Z / live 13:19:35Z / marker-284 cuối 13:19:40Z / B2 cuối 12:39:42Z (boot #279 397c96f1); #279 sống tiếp tới 14:35:07Z (4.528 s sau khi lan dừng). **0 mẫu từ 13:19:39Z tới khi lan 285 relaunch 14:37:02Z** — hệ quả FULL 284 đuôi mù 4.572/4.576 s (§4). Driver-279 đã done 12:21:04Z nên ENOSPC #279 không mất điểm close. Nguyên nhân chưa xác minh được; lan 285 launch bằng setsid/nohup tách session như 281/282/283/284.

### §3b. Lan 285 trên boot c5dd0fcf
| Lan | Boot | Relaunch | Pids ps-xác-minh (b2watch/marker-cũ/marker-285/sampler/driver/watcher/autotrigger) | Mẫu đầu |
|---|---|---|---|---|
| 285 (c5dd0fcf) | c5dd0fcf (khả năng #280) | 14:37:02Z | 5012 / 5013 / 5014 / 5015 / 5016 (driver-280) / 5017 / 5018 | 14:37:02Z: main avail 1.457.516 / bal 4.869.484 / load1 4,12; live 14:37:02Z avail 1.420.276 |

- Boot lúc mở đợt: btime 14:35:07Z, boot_id `c5dd0fcf-b62f-4b89-b09b-fba0da6ea22f` (khả năng #280/reboot #99; 44 s trước đợt mở). Kiểm ps trực tiếp lúc mở: 0 daemon.
- Gate-check trước relaunch: CLEAR với `gate || exit 1` thật sự (kit tạo 14:36Z, launch 14:37:02Z). DECODE marker PRESENT đầu poll 14:43:43Z, sau relaunch ~6,5 phút. Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 284.
- Khe mù đầu W285: 14:35:51Z–14:37:02Z = 71 s main/live.
- **RAM-min 285 LIVE (snapshot 15:24Z): main min 654.852 @14:43:02Z / live min 656.812 @14:43:02Z (n=48/48); maxavail main 2.692.748 / live 2.691.952; CEILbal 0/0.** Số đóng băng thuộc T10-285/T9-286. Daemon còn chạy lúc kiểm 15:24Z: 5 daemon (b2watch/marker-cũ/marker-285/sampler/autotrigger); driver-280 done 15:19:32Z, watcher xong 14:59:18Z.

## §4. FULL 284 — RAM-min / B2 #94 / live #102 / birefnet (KHỚP T5-285 TUYỆT ĐỐI)

Script `t9-285-full284.py` (END = 14:35:51Z cuối cửa W284, không phải FREEZE — bài học F-271-T9-2), output `t9-285-full284.out` ghi 14:37Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail/CEIL cả main+live, B2 count); **T5-285 khớp T9 từng số headline (main/live/B2/live102/CEILbal) — FULL-vs-FULL.**
- **RAM-min 284 ĐẦY ĐỦ-trên-quan-sát = 368.140 main @12:23:35Z / 228.240 live @12:23:34Z (103/103 mẫu, 11:37:33Z–13:19:39Z / 11:37:34Z–13:19:35Z; toàn bộ boot #279)**. Main: mean 1.367.620,4, gateA 72/103, <512k 4, <300k 0, maxavail 2.802.364 @12:12:35Z (44,54% GUARD), maxbal 5.830.764 (90,49% CEIL), CEILbal 0, load1max 11,79, maxgap 61 s. Live: mean 1.363.212,5, gateA 71/103, <512k 5, <300k 1, maxavail 2.810.744 @12:12:34Z (44,68% GUARD), maxbal 5.830.764 (90,49%), CEILbal 0, load1max 11,79, maxgap 61 s.
- **KHÔNG KỶ LỤC** (live 228.240 cách kỷ lục live 156.960 là 71.280). **CEILbal 0/0** (pin/E-247 thuộc T5-285 phán; T9 không phán thay).
- **Khoảng mù W284:** đầu mù 102 s main / 103 s live (11:35:51Z–11:37:33Z/34Z); đuôi mù 4.572 s main / 4.576 s live (13:19:39Z/13:19:35Z → 14:35:51Z, lan dừng giữa đời #279). Tổng mù ~4.674 s/10.800 s main (~43,3%), ~4.679 s live (~43,3%) — min chỉ trên mẫu quan sát được.
- **B2 #94 ĐẦY ĐỦ-trên-quan-sát = 371 spike** (đầu 11:37:33Z, cuối 12:39:42Z, load1max 12,62; toàn bộ boot #279; theo giờ 11:137/12:234; top chrome 182, MainThread 77, python3 32, ffmpeg 27, hatch 27, WebKitWebProces 13, apt-get 8, dpkg 2, dpkg-deb/ffprobe/npm 1 mỗi loại, sum 371, ps-top 0). Theo cửa DECODE-284: S1 12, G1 11, D1 139; W1-284: 3 cửa, B2 trong cả 3 cửa = 0. GATE-SUPPRESSED đợt 284: count=8 trong W1a3 (tổng 144 → 152).
- **Live #102 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (103 mẫu, maxavail 2.810.744 = 44,68% GUARD, 0 chạm GUARD; **tổng 11.195 + 103 = 11.298**). **Birefnet 284 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot c5dd0fcf (khả năng #280) = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver-280 tạo + launch 14:37:02Z gate CLEAR (trước DECODE), relaunch **0 @14:37:04Z** (headroom 30.000, ceiling 64.256); mid epoch 15:02:02Z rơi trong cửa DECODE nên wait_gate defer 17× (first-blocked 15:02:06Z, gate-clear 15:19:06Z), mid **0 @15:19:09Z**; close epoch 15:17:02Z đã qua khi mid xong, close **0 @15:19:31Z**, driver done 15:19:32Z. 0 probe ghi trong cửa DECODE/W1.
- Neo giữ nguyên: **#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG**, **#277 = 0 (1/3)**, **#276 = 0 (2/3)**, **#273 = 0 (1/3)**, **#272 = 0 (2/3)** UNDETERMINED ngoài set, **#268 NO DATA FINAL**, **#265 = 1/3 UNDETERMINED**; thêm c5dd0fcf = 0 (3/3) ĐÃ ĐÓNG vào set (parent xác nhận số thứ tự).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + kiểm `gate_clear` bằng mắt + chạy thử hàm thật trước launch (bài học §9-275/…/284).

## §6. DECODE-285 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 14:43:43Z, PRESENT cuối 15:18:05Z, CLEAR 15:18:25Z; driver P3: **GO 15:18:20Z**. S1/G1/D1 chi tiết thuộc P3-285 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script 14:36Z, full284.out 14:37Z, gate CLEAR từng lần với `|| exit 1`) hoặc sau GO (START-285.txt + LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER285-ON 14:59:18Z (thiết bị đo, như SAMPLER284-ON caveat 0 F ở (n)-284). Driver-280 mid defer qua DECODE, 0 probe ghi trong cửa.
- Phân tích FULL284 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-285 — 0 cửa tính tới lúc nộp, T9 0 ghi tay, 0 suppressed mới
- W1-ACTIVE: 0 poll PRESENT trong marker-watch tính tới snapshot nộp (CLEAR). Nếu W1 mở sau khi T9 nộp, b2watch gate vẫn suppress ghi trong cửa và flush GATE-SUPPRESSED sau khi marker dọn — T9-286 đếm.
- Hệ quả phía T9: 0 poll suppressed mới, tổng suppressed GIỮ 152; T9 0 lần ghi tay trong mọi cửa W1. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (trước đợt) | 14:35:07Z | #279 397c96f1 → c5dd0fcf (khả năng #280) | #279: 10.978 s (11:33:29Z → 14:35:07Z) | 44 s trước đợt mở; lan 284 đã dừng từ 13:19Z nên đuôi #279 mù 4.528 s, driver-279 đã done trước khi lan dừng |
- Không reboot giữa đợt 285 tính tới lúc nộp (boot kiểm trực tiếp mỗi poll). Số thứ tự reboot/boot theo khả năng #280/#99, parent/T2 phán THẬT/KHÔNG + số thứ tự. Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **(1) Lỗi adapt quote driver-280 bắt ở khâu adapt (không phải F đợt này):** phép thay chuỗi thêm round285-t4 chạm dạng `[ ! -e "$H/round285-t4/W1-ACTIVE" "$H/round284-t4/W1-ACTIVE" ]` (binary operator expected) ở gate_clear và dạng tương tự ở blocking_marker — bash -n bắt lỗi blocking_marker, test `gate_clear` hàm thật bắt lỗi còn lại (FALSE), sửa cả hai, test lại TRUE, rồi mới launch. 0 daemon/probe chạy trên bản lỗi. Cùng họ lỗi adapt §9-275/…/284 — test hàm thật trước launch là chốt chặn hiệu quả.
- **(2) Lan 284 dừng giữa đời boot #279** (13:19Z, trước FREEZE 284) làm đuôi W284 mù ~42,3% — lan 285 launch setsid/nohup tách session như 281/282/283/284 mà lan 284 vẫn dừng; lần thứ bảy liên tiếp theo lớp này, nguyên nhân nằm ngoài session lane, parent cân cơ chế giữ lan giữa hai đợt.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check `|| exit 1` thật sự; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-286
- **FULL 285** với cửa W285 = [14:35:51Z, 17:35:51Z): RAM-min/B2 #95/live #103 (base live 11.298); đầu mù 71 s main/live; snapshot LIVE 15:24Z: RAM-min main 654.852/live 656.812 (n=48/48), CEILbal 0/0, B2 216 (cuối 15:22:52Z); W1-285 0 cửa tính tới lúc nộp T9 (kiểm lại marker-watch), suppressed tổng 152.
- **ENOSPC c5dd0fcf (khả năng #280) = 0 (3/3) ĐÃ ĐÓNG; #279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG; #277 = 0 (1/3); #276 = 0 (2/3); #273 = 0 (1/3); #272 = 0 (2/3); #268 NO DATA FINAL; #265 = 1/3 UNDETERMINED.** Boot mới ở 286 cần driver mới khi gate CLEAR.
- **Daemon lan 285 đang chạy trên boot c5dd0fcf** (5 daemon; driver-280 done, watcher xong); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 286: MỘT watcher duy nhất** (T9 sở hữu như 275–285; P3 không chạy watcher riêng — phối hợp giữ nguyên).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND285_T9_LIMITS.md` — viết sau GO + sau driver-280 close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round285-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-285 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
