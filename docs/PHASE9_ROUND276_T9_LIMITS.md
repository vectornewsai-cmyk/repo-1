# PHASE9_ROUND276_T9_LIMITS.md — T9-276 (sampler / daemon / ENOSPC / FULL 275 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-276)

- **FULL 275: RAM-min ĐẦY ĐỦ = 179.008 main / 233.568 live (134/134) — KHỚP T5-276 TUYỆT ĐỐI; B2 #85 ĐẦY ĐỦ = 348; live #93 ĐẦY ĐỦ = KHÔNG ĐẠT, tổng 10.302; birefnet 275 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2.** Cửa W275 = [08:35:51Z, 11:35:51Z). KHÔNG KỶ LỤC.
- **Sampler v2 276: CHẠY, chuỗi ON 9 → 10 — MỘT watcher duy nhất (T9 sở hữu; P3-276 không chạy watcher riêng — không có `round276-p3/early-rate276.log`).** Early-rate 11/19 = 57,9% (long 9/12, a 2/7); `SAMPLER276-ON` tạo 12:03:27Z.
- **Daemon lan 275b dừng ~10:52Z trên #262 (trước reboot ~38 phút, nguyên nhân chưa xác minh); reboot #82 (11:30:26Z) #262 → #263; lan 276 relaunch append-only trên #263 11:38:40Z, ĐANG CHẠY.**
- **ENOSPC #263 = 0 (3/3) — ĐÃ ĐÓNG (relaunch 0 @11:38:43Z, mid 0 @12:22:45Z sau defer 19× trong DECODE, close 0 @12:23:06Z, driver done 12:23:06Z). Neo giữ: #261 = 1/3 UNDETERMINED, #262 = 0 (3/3) ĐÃ ĐÓNG.**
- **Gate b2watch 276: W1-276 KHÔNG mở tính tới lúc nộp (~13:05Z, T4 poller bị gate0/postboot chặn — §7); 0 poll suppressed mới, tổng suppressed GIỮ 143.** Nếu W1 mở sau khi T9 nộp, gate vẫn hoạt động trên lan 276 và số suppressed thuộc T9-277/T4 phán.
- **DECODE-276: T9 0 file ghi tay trong cửa** (mọi file kit tạo 11:38–11:40Z trước marker ~11:45:55Z; daemon-append + cờ SAMPLER276-ON là thiết bị đo).
- **F tự báo: không F ghi-trong-cửa. Lỗi adapt `gate_clear` hai đối số (mẫu §9-275) bị bắt bằng mắt + test thật TRƯỚC launch, không probe nào chạy trên bản lỗi.**
- **BẢN NỘP SAU GO (12:22:19Z), TRƯỚC FREEZE (~13:35:51Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi ON 9 → 10, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-276** (launch 11:38:40Z cùng lan 276, pid 7351; script `round276-t9/early-rate-watcher276.sh`, log ở kit T9, cờ ở `round276-p3/` cho P3 đọc). **Phối hợp P3:** kit P3-276 có sẵn script watcher copy từ template nhưng P3 không launch — kiểm trực tiếp: không tồn tại `round276-p3/early-rate276.log` ở mọi lần kiểm (11:44Z, 12:02Z, sau GO); chỉ một log watcher (kit T9) và một lần tạo cờ.
- **Early-rate 11/19 = 57,9% > 15% → CHẠY.** Pass a OK 12:03:23Z (driver-276.log); watcher bắt ở poll 12:03:27Z, chạy `early-rate276.py`: files 2 (long + a, trừ smoke), long 9/12 flush ≥ 6 s, a 2/7 → 11/19 = 57,9% (neo 275: 5/18 = 27,8% — tỉ lệ flush chậm tăng mạnh). Cờ `SAMPLER276-ON` mtime 12:03:27.549Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` trước khi touch; W1-276 chưa mở).
- **Sampler bao b/c/d:** cờ ON trước pass b (b OK 12:10:50Z, c OK 12:17:26Z, d OK 12:22:19Z); `conc276-{b,c,d}.log` tồn tại (48/47/48 dòng lúc kiểm 12:35Z). Số conc thuộc P3-276 phán — T9 không tính thay.
- **DECODE-276:** marker PRESENT từ poll marker-watch 11:46:01Z (T4 poller: cửa mở giữa 11:45:09Z–11:45:55Z, smoke); driver bắt đầu 11:48:55Z, long OK 11:54:02Z, a OK 12:03:23Z, b OK 12:10:50Z, c OK 12:17:26Z, d OK 12:22:19Z, **GO 12:22:19Z**. Phân cửa S1/G1/D1a thuộc P3-276.
- **Chuỗi ON:** 275 là 9 → 276 là **10**. **(A) 276 thuộc P3-276.**

## §2. b2watch gate — tổng suppressed GIỮ 143 tại snapshot

- Gate trên lan 276 (`round276-t9/b2watch-gated-276.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + round276/275/274/273/272/271/270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-276 không mở tính tới lúc nộp ~13:05Z** (T4 poller chờ gate0/postboot + lock; marker-watch 0 dòng W1, CLEAR liên tục sau GO — §7).
- **Tổng suppressed toàn thời gian: 143** (không đổi từ 275; 8 dòng GATE-SUPPRESSED trong log, cuối là 2 dòng của W1-275 count=6+2; 0 poll suppressed mới đợt 276 vì W1 chưa mở).
- **B2 276 LIVE (snapshot 13:04Z): 339 spike** từ 11:38:40Z (đầu load1 3,24 burst relaunch; cuối 13:02:44Z; đỉnh load1 quan sát 11,95 lúc 12:35:11Z — load cao do nhiều lane song song). Số ĐẦY ĐỦ thuộc T9-277.

## §3. Daemon — lan 275b dừng trên #262; reboot #82; lan 276 trên #263

### §3a. Lan 275b dừng ~10:52Z, reboot #82 (11:30:26Z)
- Btime #263 = 1796988626 = 11:30:26Z, boot_id `1dedbcc6-6fa4-4524-b496-597a6d432450`, kernel 7.0.0-56-generic. #262 sống 8.576 s (09:07:30Z → 11:30:26Z).
- **Lan 275b không chết theo reboot mà dừng trước:** mẫu cuối main 10:51:48Z (avail 1.024.452, bal 5.727.424 = 88,88%, load1 0,32) / live 10:51:44Z (avail 934.460); marker-watch cuối 10:52:08Z CLEAR cả hai log. Reboot #82 lúc 11:30:26Z, tức ~38 phút sau mẫu cuối — nguyên nhân lan dừng chưa xác minh được (không có log lỗi; redirect /dev/null từ launch). Kiểm 11:37Z: 0 daemon lan 275b còn sống.
- /tmp WIPE mới: đếm trực tiếp 11:37Z — 0 file tiền-boot; birth /tmp 11:30:43.348Z = boot+17,3 s.

### §3b. Lan 276 trên #263 (relaunch append-only 11:38:40Z, gate CLEAR)
| Lan | Boot | Relaunch | Pids ps-xác-minh (sampler/b2watch/marker-cũ/marker-276/autotrigger/driver/watcher) | Mẫu đầu |
|---|---|---|---|---|
| 276 | #263 | 11:38:40Z | 7346 / 7345 / 7347 / 7348 / 7349 / 7350 / 7351 | 11:38:40Z: main avail 855.556 / bal 5.085.856 (78,93%) / load1 3,24; live 11:38:41Z avail 877.784 |
- Gate-check trước relaunch: CLEAR với `gate || exit 1` thật sự (kit tạo 11:38Z, launch 11:38:40Z). DECODE-276 marker ~11:45:55Z, sau relaunch ~7 phút. Launch redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 275b.
- Khe mù: mẫu cuối #262 10:51:48Z → mẫu đầu #263 11:38:40Z = 2.812 s; đầu mù W276 169 s (11:35:51Z–11:38:40Z); đuôi mù W275 2.643 s main / 2.647 s live.
- **RAM-min 276 LIVE (snapshot 13:04Z): main min 488.320 @12:20:43Z (bal 4.632.376 = 71,89%, load1 4,29; n=86) / live min 360.780 @12:09:41Z (bal 4.527.780 = 70,26%, load1 4,55; n=86).** Số đóng băng thuộc T10-276/T9-277.

## §4. FULL 275 — RAM-min / B2 #85 / live #93 / birefnet (KHỚP T5-276 TUYỆT ĐỐI)

Script `t9-276-full275.py` (END = 11:35:51Z cuối cửa W275, không phải FREEZE — bài học F-271-T9-2), output `t9-276-full275.out` ghi ~11:39Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail cả main+live, B2 count); **T5-276 khớp T9 từng số headline (main/live/B2/live93/birefnet).**
- **RAM-min 275 ĐẦY ĐỦ = 179.008 main @09:35:44Z / 233.568 live @10:46:44Z (134/134 mẫu, 08:38:21Z–10:51:48Z/10:51:44Z; #261: 30 + #262: 104)** — main bằng đúng snapshot LIVE 09:52Z của T9-275; live thấp hơn snapshot (368.400) vì mẫu 10:46:44Z sau snapshot. Main: mean 1.133.311,1, gateA 65/134, <512k 20, <300k 3, maxavail 2.745.036 @10:04:47Z (43,63% GUARD), maxbal 6.443.824 (100% CEIL, 6 mẫu CEIL), load1max 10,09, maxgap 79 s. Live: mean 1.101.415,4, gateA 61/134, <512k 27 (band cuối 23 mẫu liên tiếp <512k), <300k 10, maxavail 2.580.100 (41,01% GUARD), maxbal CEIL (9 mẫu CEIL).
- **KHÔNG KỶ LỤC** (live 233.568 cách kỷ lục live 156.960 đúng 76.608 kB; main 179.008 là min main thấp nhất chuỗi gần đây — 274: 216.560). **CEILbal xuất hiện lại trên #262 (main 6 / live 9 mẫu, cụm 10:32–10:51Z)** sau 0 CEIL trên #260/#261 — hệ quả cho E-247/pin thuộc T5-276 phán.
- **Khoảng mù W275:** đầu mù 150 s (08:35:51Z–08:38:21Z); khe reboot #81 79 s main / 81 s live; đuôi mù 2.643 s main / 2.647 s live (10:51:48Z/10:51:44Z → 11:35:51Z, lan dừng trước reboot, không relaunch trong cửa). Tổng mù main ~2.872 s/10.800 s (~26,6%) — min chỉ trên mẫu quan sát được.
- **B2 #85 ĐẦY ĐỦ = 348 spike** (đầu 08:38:21Z load1 7,64, cuối 10:17:28Z load1 3,03, load1max 10,62; #261: 125, #262: 223; theo giờ 08:88/09:194/10:66; top chrome 202, MainThread 49, hatch 36, WebKitWebProces 35, ffmpeg 18, python3 6, apt-get 2, sum 348, ps-top 0). Theo cửa DECODE-275: S1 23, G1 4 (hatch 4), D1a 161; W1-275: 0. GATE-SUPPRESSED đợt 275: 8 poll (tổng 143).
- **Live #93 ĐẦY ĐỦ = KHÔNG ĐẠT** (134 mẫu, maxavail 2.580.100 = 41,01% GUARD, 0 chạm GUARD; **tổng 10.168 + 134 = 10.302**). **Birefnet 275 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC #263 = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver-263 start 11:38:40Z gate CLEAR, relaunch **0 @11:38:43Z** (headroom 30.000, ceiling 64.256); mid epoch 12:03:40Z rơi trong DECODE-276 nên wait_gate defer đúng thiết kế (DEFERRED 19×, first-blocked 12:03:44Z, gate-clear 12:22:44Z, 0 ghi trong cửa), mid **0 @12:22:45Z**; close epoch 12:18:40Z đã qua trong lúc mid defer nên close chạy ngay sau mid khi gate CLEAR, **0 @12:23:06Z** (headroom 30.000 cả ba; driver done 12:23:06Z, trước FREEZE ~13:35:51Z). Xác minh trực tiếp `driver-263.out` + `headroom-263-log.txt`.
- Neo giữ nguyên: **#261 = 1/3 UNDETERMINED** (ngoài set), **#262 = 0 (3/3) ĐÃ ĐÓNG**, #260 = 0 (3/3), #259 NO DATA FINAL, #258 1/3 UNDETERMINED. Set 0 (3/3) thêm #263 (parent xác nhận).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + kiểm `gate_clear` bằng mắt + chạy thử hàm thật trước launch (bài học §9-275 — lần này bắt được lỗi adapt trước khi launch, xem §9).

## §6. DECODE-276 — T9 0 file ghi tay trong cửa
- Cửa theo marker: PRESENT từ poll 11:46:01Z (T4: mở giữa 11:45:09Z–11:45:55Z) → driver 11:48:55Z → **GO 12:22:19Z**. Marker-watch: PRESENT đầu 11:46:01Z, CLEAR 12:22:43Z (poll sau GO).
- **Mọi file T9 tạo/sửa đều trước marker (kit + script 11:38Z, START-276.txt + full275.out 11:39–11:40Z, gate CLEAR từng lần với `|| exit 1`) hoặc sau GO (LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng) và cờ SAMPLER276-ON 12:03:27Z (thiết bị đo, như SAMPLER275-ON caveat 0 F ở (n)-275). Driver-263 mid defer 19×, 0 probe ghi trong cửa.
- Phân tích FULL275 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-276 — KHÔNG mở tính tới lúc nộp (~13:05Z)
- T4 poller chờ gate0/postboot suốt sau GO: poll #75 12:34:17Z postboot_exit=1 + lock t8; poll #112 13:02:29Z vẫn postboot_exit=1, gate0=khong-dat, t5flag chưa có. Marker-watch: 0 dòng W1-ACTIVE, CLEAR liên tục từ sau GO 12:22:19Z tới 13:04:26Z.
- Hệ quả phía T9: 0 spike-trong-W1 để đếm, 0 poll suppressed mới, tổng suppressed GIỮ 143; T9 0 lần ghi tay trong W1 (W1 chưa tồn tại). Yên #140/attempt thuộc T4-276 phán. Nếu W1 mở sau khi T9 nộp, b2watch gate trên lan 276 vẫn chặn ghi spike trong cửa như thiết kế.

## §8. Reboot #82
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| #82 | 11:30:26Z | #262 → #263 | #262: 8.576 s | Trước đợt mở; /tmp WIPE mới; lan 275b đã dừng ~38 phút trước reboot |
- Kernel giữ 7.0.0-56-generic. Nhịp reboot: #80→#81 2h00m42s; #81→#82 2h22m56s. Nguyên nhân chưa xác minh được (journal volatile). THẬT/KHÔNG thuộc parent/T01.

## §9. F tự báo + đính chính
- **(1) Lỗi adapt `gate_clear` hai đối số bị bắt TRƯỚC launch (không phải F):** adapt driver-263 bằng replace tạo dòng `[ ! -e A B ]` đúng mẫu lỗi §9-275; T9 kiểm hàm bằng mắt sau adapt, phát hiện, sửa, rồi chạy thử hàm thật (`gate_clear=TRUE` khi CLEAR) mới launch. 0 probe chạy trên bản lỗi, 0 file ghi sai. Bài học §9-275 đã thành quy trình: adapt xong phải kiểm gate bằng mắt/test thật, không chỉ bash -n.
- **(2) Lan 275b dừng ~10:52Z không rõ nguyên nhân** — tự báo để parent/T10 đối chiếu: mẫu cuối 10:51:48Z, reboot 11:30:26Z; đuôi mù W275 2.643 s là hệ quả. Không bằng chứng lan bị giết bởi lane khác; redirect /dev/null nên không log lỗi.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check `|| exit 1` thật sự; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-277
- **FULL 276** với cửa W276 = [11:35:51Z, 14:35:51Z): RAM-min/B2 #86/live #94 (base live 10.302); đầu mù 169 s; snapshot LIVE 13:04Z: RAM-min main 488.320/live 360.780, B2 339; W1-276 chưa mở lúc T9 nộp — suppressed nếu W1 mở muộn thuộc T9-277 đếm.
- **ENOSPC #263 = 0 (3/3) ĐÃ ĐÓNG; #261 = 1/3 UNDETERMINED, #262 = 0 (3/3) ĐÃ ĐÓNG.** Boot mới ở 277 cần driver mới khi gate CLEAR.
- **Daemon lan 276 đang chạy trên #263** (5 daemon; driver-263 đã done, watcher đã xong); nếu #263 chết, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`.
- **Sampler v2 277: MỘT watcher duy nhất** (T9 sở hữu như 275/276; P3 không chạy watcher riêng — phối hợp giữ nguyên).
- CEILbal trên #262 (main 6/live 9) — E-247/pin #262/#263 thuộc T5 phán.

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND276_T9_LIMITS.md` — viết sau GO, sửa cuối ~13:05Z gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round276-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-276 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
