# PHASE9_ROUND274_T2_LIMITS.md — T2 đợt 274: (m) #259 = 1 FINAL / ENOSPC #258 xác nhận 1/3 UNDETERMINED + #259 = NO DATA (0/3) FINAL / OUTAGE cửa 273 KHÔNG outage

Đợt 274 mở 05:35:51Z 11/12/2026 (12:35:51 +07); hạn cứng 08:35:51Z (15:35:51 +07); FREEZE ~07:35:51Z. Boot lúc mở đợt: #260 (btime 1796965661 = 05:07:41Z, boot_id `f4abdf9b-baed-40e1-aa40-66cfa48b0f25` — kiểm trực tiếp `uptime -s` + `/proc/sys/kernel/random/boot_id` lúc 05:39:56Z, khớp brief). Reboot #79 (#259→#260) 05:07:41Z, SAU khi T10-273 đóng 05:00:50Z, TRƯỚC khi đợt 274 mở; /tmp WIPE #26 sau #79 (theo (p)(21)-273). Nộp ~05:46Z, TRƯỚC FREEZE. Neo: aggregate 273 91.204 B / md5 `2785ec8d`, parent §14.2-273 (d)/(e)/(q). (q) parent-273 = 79. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock. Mọi phán dưới đây đều kiểm trực tiếp (`muse.db` + file trên đĩa), không phán theo lời lane khác.

## §1. (m) #259 = 1 FINAL; (m) #260 = 0 QUAN SÁT, CHƯA FINAL

- **(m) #259 = 1 FINAL — triple TỒN TẠI trong `scheduler.events`, kiểm trực tiếp bằng `muse.db`:**
  - eid **14862** `requeued_after_restart`, run `99c0263c-03cc-484f-8525-c555abbd4f3b` (run 273), @ **03:07:13.512026Z**, detail `daemon startup recovery`.
  - eid **14863** `dispatched`, cùng run, @ **03:07:13.599314Z**, detail `scheduled`.
  - eid **14864** `reattached_after_restart`, cùng run, @ **03:07:13.640515Z**, detail `execute turn already complete (model-output evidence)`.
  - **Legs (giây kể từ btime #259 = 1796958386 = 03:06:26Z): 47,512 / 47,599 / 47,641** — **KHỚP TỪNG SỐ với T2-273 + parent (d)-273** (03:07:13.512/599/641Z, legs 47,512/47,599/47,641 s).
  - **Run 273 terminal:** status `succeeded`, finished_at_utc 1796965486 = 05:04:46Z, sched 1796956551, started_at_utc 1796958433 (= btime #259 + 47 s, viết lại — khớp mẫu requeue), attempt 1, `worker_execution_timed_out=false`, `worker_history_agent_id` 681d8ed9 NON-NULL (kiểm trực tiếp `scheduler.job_runs`; khớp (p)(11)/(p)(21)-273: run 273 xong 05:04:46Z trong lượt đóng của parent).
  - **Triple DUY NHẤT trên toàn bộ đời #259:** truy vấn restart-event [03:06:26Z, 05:07:41Z] chỉ trả 14862/14864 (+14863 `dispatched`) và 7 `reconciled` thường kỳ (eids 14865 @03:15:34Z, 14868 @03:29:11Z, 14871 @03:41:54Z, 14874 @03:45:34Z, 14877 @04:15:34Z, 14880 @04:41:54Z, 14883 @04:45:34Z — đều `jobs=27 changed_jobs=1 removed_jobs=0 new_runs=1`) — không có requeue/reattach nào khác trên #259.
  - **Không run nào đang chạy lúc reboot #79:** truy vấn `job_runs` alive-at-reboot #79 (started < 1796965661 VÀ (finished NULL HOẶC finished > 1796965661)) = 0 hàng — run 273 xong 05:04:46Z, run 274 (3616131d) dispatched 05:35:51Z, SAU reboot.
  - **Boot #259 ĐÃ CHẾT theo reboot #79** (btime #260 = 1796965661 = 05:07:41Z; #259 sống 7.235 s). Đủ điều kiện FINAL: triple tồn tại, 3 legs, cùng run, terminal SUCCEEDED, boot đã chết.
- **(m) #260 = 0 — QUAN SÁT, CHƯA FINAL.** Từ btime #260 (05:07:41Z) tới lúc kiểm 05:43:57Z: 11 event, eids 14887–14897 — chỉ `reconciled`/`dispatched`/`succeeded` (3 run hệ thống nhỏ 38a1bc7c @05:08:44Z, 3b891cb4 @05:15:34Z, 335dc9ee @05:21:18Z, xong trong cùng giây; run 274 dispatched 05:35:51Z), **0 `requeued_after_restart` / 0 `reattached_after_restart`**; truy vấn restart-event từ 05:35:51Z = 0 hàng. Boot #260 còn sống → chưa FINAL (tiền lệ #256/#259: T2-275 phán FINAL khi #260 chết). Không tính vào n đợt này.
- **Phán: (m) #259 = 1 FINAL. n (m) đề xuất 139/169 → 140/170** (parent quyết FINAL ở §14.2-274). Ghi rõ: số của T2 trước đợt này là **139/169** — đính chính (p)(1)-273: T4/T56 từng ghi sai 139/168, không lặp lại.
- (m) #243: không mở lại.

## §2. ENOSPC #258 = 1/3 UNDETERMINED (XÁC NHẬN); ENOSPC #259 = NO DATA (0/3) FINAL

- **ENOSPC #258 = 1/3 điểm — XÁC NHẬN nhãn UNDETERMINED (không FINAL, không vào set — theo mẫu #255).** `round273-t9/driver-258.out` đọc lại trực tiếp, **KHÔNG ĐỔI từ 02:54:16Z** (365 B, mtime 02:54:16.317Z — đúng như T2-273 đọc lúc 03:20:41Z): chỉ 3 dòng — `driver-258-start DEFERRED 3x` (first-blocked 02:51:14Z, gate-clear 02:54:14Z); `driver-258 start 02:54:14Z boot0=2829eaa7-51b5-47e1-ab3e-5c26264d4920 mid_epoch=1796958974 close_epoch=1796959874`; `relaunch-273-258 02:54:16Z boot=2829eaa7 enospc=0 enospc-inotify=0 enospc-failed=0`. KHÔNG có dòng mid (mid ~03:16:14Z), KHÔNG có dòng close, KHÔNG có dòng "REBOOT detected" — driver bị giết outright bởi reboot #78 (03:06:26Z) TRƯỚC mid. Ghi nhận điểm relaunch = 0; verdict: KHÔNG ĐỦ ĐIỂM (1/3).
- **ENOSPC #259 = NO DATA (0/3) FINAL — không ENOSPC driver nào chạy trên #259. Bằng chứng 4 hướng (theo đúng mẫu #254/#257 ở T2-272/T2-273):**
  1. Không file driver-259.out nào tồn tại: `round273-t9/` chỉ có driver-258.out; `round274-t9/` CHƯA tồn tại lúc kiểm 05:43Z + 05:46Z (T9-274 chưa tạo thư mục); `find "*driver-259*"` toàn hidden_files (maxdepth 2) chỉ trả file của **ROUND 259** (round259-t56/o8-driver-259t56.sh, round259-p3/driver-259-nohup.out + driver-259.log, round259-t8/o8-driver-259t8.sh) — không liên quan.
  2. T9-273 START-273.txt dòng 29: "Driver-259: CHƯA tạo (file mới — chỉ viết khi gate CLEAR sau GO; xem LIMITS §11)".
  3. **Phân biệt rõ với #257 (để parent xét):** sampler CÓ chạy trên #259 — `t9-273-live273-final.out`: boot=efb47299, n=31 mẫu main (first 03:15:19Z, last 03:45:21Z, min avail 482.772 @03:26:19Z) + n=31 mẫu live; `grep -i enospc` trong file này = 0 kết quả. Sampler đo headroom đĩa, KHÔNG phải ENOSPC driver; 3 checkpoint relaunch/mid/close của ENOSPC driver = 0/3 vì driver chưa từng tồn tại. (Ở #257 thì cả driver lẫn sampler đều vắng — xem T2-273 §2.)
  4. **Boot #259 đã chết (reboot #79, 05:07:41Z) nên không thể có thêm dữ liệu → FINAL.** Không vào set (tiền lệ #254/#257: 0/3 → NO DATA, không vào set).
  - Lưu ý: giao (q)-273 cho T9-274 "tạo driver-259 khi gate CLEAR" đã bị reboot #79 vượt qua — #259 chết 05:07:41Z, trước khi đợt 274 mở; driver cho boot đã chết không còn ý nghĩa.
- **Set ENOSPC hiện:** #253 = 0 (3/3); #254 = NO DATA (0/3, FINAL); #255 = 1/3 UNDETERMINED; #256 = 0 (3/3); #257 = NO DATA (0/3, FINAL); **#258 = 1/3 UNDETERMINED (xác nhận đợt này)**; **#259 = NO DATA (0/3, FINAL — mới)**.

## §3. OUTAGE — cửa 273 KHÔNG outage

- **Phương pháp:** quét `scheduler.events` bằng `muse.db` (CTE + `lag()` theo `scheduler_event_id`, gap = giây giữa 2 event liên tiếp), ngưỡng gap **1.900 s** (neo (e)-273); liệt kê ngưỡng 1.790 s để thấy nhịp heartbeat; chứng minh không-prune bằng eid LIÊN TIẾP (đếm trực tiếp min/max/count).
- **Cửa 3h đợt 273 [02:35:51Z, 05:35:51Z]: KHÔNG outage.** Gap lớn nhất = **1.800,007 s** (`succeeded` eid 14876 @03:45:34.101833Z → `reconciled` eid 14877 @04:15:34.109023Z) < 1.900 s — nhịp heartbeat 30 phút bình thường. KHÔNG có gap nào khác > 1.790 s. Không-prune: **48 event, eids 14848–14895 LIÊN TỤC** (14895−14848+1 = 48 ✓). Event đầu cửa: `reconciled` eid 14848 @02:35:51.021Z → `dispatched` run 273 eid 14849 @02:35:51.031Z. Event cuối trong cửa: `succeeded` eid 14895 @05:21:18.170Z; gap tới `reconciled` eid 14896 @05:35:51.124Z (ngay sau mép cửa) = 872,954 s < 1.900 s.
- **Reboot #78 (03:06:26Z) và #79 (05:07:41Z) đều nằm trong cửa nhưng KHÔNG gây gap > ngưỡng:** sau #78, triple 03:07:13Z (47 s sau btime); sau #79, `reconciled` eid 14887 @05:08:44.023Z (63 s sau btime) — gap 04:45:34Z → 05:08:44Z ≈ 1.390 s.
- **Tổng OUTAGE GIỮ 32. Gap max toàn cục GIỮ 10.206,039 s (#27).**
- **Ngoài phạm vi (chỉ ghi nhận, KHÔNG phán — thuộc T2-275):** OUTAGE cửa 274 [05:35:51Z, 08:35:51Z].

## §4. Chuỗi / set — đề xuất cho parent (§14.2-274)

- **(m): n 139/169 → 140/170** (đề xuất; #259 = 1 FINAL; #260 quan sát chưa FINAL, không tính).
- **ENOSPC:** #258 = 1/3 UNDETERMINED (xác nhận); #259 = NO DATA (0/3) FINAL (mới). Set: #249/#251/#252/#253/#256 = 0 (3/3); #248 UNDETERMINED; #250/#254/#257/#259 NO DATA ngoài set; #255/#258 1/3 UNDETERMINED.
- **OUTAGE: tổng GIỮ 32** (cửa 273 không outage); gap max toàn cục GIỮ 10.206,039 s (#27).
- **(m) #243:** không mở lại.

## §5. F mới + kỷ luật ghi file + reboot #79

- **F-274-T2-n: 0 F mới từ T2-274.**
- **Gate W1/DECODE — kiểm NGAY TRƯỚC khi ghi LIMITS lần đầu (bài học chồng DECODE 26 s đợt 273, xem T2-273 §5):**
  - 05:45:36Z + 05:45:54Z + 05:46:07Z kiểm CLEAR: `repo-1/W1-ACTIVE` vắng, `repo-1/DECODE-MEASURING` vắng, không marker nào trong `round274-t4/`/`round274-p3/`/`round274-t56/` (`round274-t9/` chưa tồn tại); `ps` chỉ có 1 tiến trình python đọc JSON của P3 (pool pre-check, chỉ đọc file, không phải driver/probe sống) — không có audio-probe hay driver-27x nào đang chạy.
  - Leftover duy nhất còn lại: `round269-t4/ckpt-test-269/kit/DECODE-MEASURING` (0 B, mtime 03:32:54Z 10/12 — kiểm lại 05:46:07Z, vẫn mtime cũ; theo tiền lệ (e)-271 bài học (8): kiểm mtime + tiến trình sống, không hoảng vì tên file).
  - LIMITS này viết TRỰC TIẾP sang docs/, KHÔNG nháp /tmp (bài học WIPE #25/#26). Kiểm lại sau khi ghi — xem báo cáo nộp (T2 ghi md5/size/mtime cuối vào báo cáo cho parent).
- **Reboot #79 (#259→#260, btime 1796965661 = 05:07:41Z, boot_id `f4abdf9b-baed-40e1-aa40-66cfa48b0f25` — kiểm trực tiếp `uptime -s` + boot_id 05:39:56Z + 05:46:07Z): chỉ BÁO CÁO SỰ KIỆN, KHÔNG phán THẬT/KHÔNG (parent quyết).** #79 xảy ra SAU khi T10-273 đóng (05:00:50Z), TRƯỚC khi đợt 274 mở (05:35:51Z) — ngoài cửa đo của các lane đợt 273, không đổi số đo hay verdict đợt 273; đổi tính FINAL của (m) #259 (boot chết) + ENOSPC #259 (không thể có thêm dữ liệu). /tmp WIPE #26 sau #79 (theo (p)(21)-273; T2 không đếm lại vì không nháp /tmp — parent/T56 xác nhận). Nhịp reboot: #77→#78 32m33s (#258 sống 1.953 s); **#78→#79 2h01m15s (#259 sống 7.235 s)**. Kernel chưa kiểm `uname -r` trên #260 — parent/T56 xác nhận; xuyên suốt #247–#259 là 7.0.0-56-generic theo T9-273 START.
- **Đính chính (không phải F — parent quyết):** (1) (q)-273 giao "ENOSPC #259 (T9-274 tạo driver-259 khi gate CLEAR)" — thực tế #259 chết 05:07:41Z trước khi đợt 274 mở, driver-259 không bao giờ tồn tại → phán NO DATA (0/3) FINAL theo quy tắc #254/#257 (không driver = không dữ liệu), với phân biệt sampler-có-chạy nhưng không phải driver (xem §2). (2) (q)-273 giao "(m) #259 FINAL (khi run 273 xong)" — thực tế parent (d)-273 đã đính chính: FINAL cần boot chết, không chỉ run xong; nay cả hai điều kiện đều đủ (run xong 05:04:46Z + boot chết 05:07:41Z) → phán FINAL đợt này. (3) Số (m) của T2 trước đợt này là 139/169 (đính chính (p)(1)-273: T4/T56 ghi sai 139/168 — không lặp lại).

## §6. Nguồn + giờ UTC (mọi giờ trong file là UTC trừ khi ghi rõ +07)

- `scheduler.events` qua `muse.db`: triple #259 (eids 14862–64); restart-event toàn bộ đời #259 [03:06:26Z, 05:07:41Z] (9 hàng: 2 restart + 7 reconciled); event từ btime #260 [05:07:41Z, 05:35:51Z] (11 hàng, eids 14887–14897); restart-event từ 05:35:51Z (0 hàng); `job_runs` run 273 (99c0263c: succeeded, finished 1796965486, started viết lại 1796958433, attempt 1, timed_out false, history agent 681d8ed9 NON-NULL) + alive-at-reboot #79 (0 hàng); quét gap CTE + `lag()` cửa 273 [02:35:51Z, 05:35:51Z] (ngưỡng 1.790 s: 1 hàng 1.800,007 s; ngưỡng 1.900 s: 0 hàng); count/min/max eid cửa 273 (48 event, 14848–14895); event 14848–52 đầu cửa. Truy vấn 05:40–05:44Z 11/12/2026.
- Đĩa: `round273-t9/driver-258.out` (đọc lại trực tiếp, 365 B, mtime 02:54:16.317Z — không đổi); `round273-t9/START-273.txt` dòng 29 (Driver-259 CHƯA tạo); `round273-t9/t9-273-live273-final.out` (sampler #259: boot efb47299, n=31 main 03:15:19Z–03:45:21Z, min avail 482.772 @03:26:19Z; grep -i enospc = 0 kết quả); `find "*driver-259*"` hidden_files maxdepth 2 (chỉ file ROUND 259); `round274-t9/` chưa tồn tại (kiểm 05:43Z + 05:46Z); `uptime -s` + boot_id (05:39:56Z + 05:46:07Z: #260, btime 05:07:41Z, f4abdf9b…).
- Neo: `docs/PHASE9_ROUND273_LIMITS.md` (91.204 B / md5 `2785ec8d`, §14.2 (d)/(e)/(q)); T2-273 LIMITS (20.133 B / `51eff9b9`); `paths-loop/phase9-round273-t2.txt` (định dạng NUL-delimited).
- Tính toán legs/gap bằng epoch − btime, làm tròn 3 chữ số; btime/finished epoch→UTC xác minh bằng `date -d @...` cho #259/#260 + finished run 273.
- Gate-check trước khi viết 05:46:07Z (CLEAR); kiểm lại sau khi ghi — xem báo cáo nộp. **.done tạo SAU lần sửa LIMITS cuối này** (bài học (p)(2)-272).

Batch stage / Tổng batch: T2-274 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
