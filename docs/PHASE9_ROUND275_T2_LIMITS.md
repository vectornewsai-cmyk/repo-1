# PHASE9_ROUND275_T2_LIMITS.md — T2 đợt 275: (m) #260 = 0 FINAL / (m) #261 = 1 QUAN SÁT (triple run 274) / ENOSPC #260 xác nhận 0 (3/3), #261 chưa có driver / OUTAGE cửa 274 KHÔNG outage

Đợt 275 mở 08:35:51Z 11/12/2026 (15:35:51 +07); FREEZE ~10:35:51Z; hạn cứng 11:35:51Z. Boot lúc mở đợt: #261 (btime 1796972808 = 07:06:48Z, boot_id `eab773e5-46cd-43d5-8a33-d06d45dcf8a5` — kiểm trực tiếp `uptime -s` + `/proc/sys/kernel/random/boot_id` lúc 08:36:32Z + 08:37:21Z, khớp brief; kernel 7.0.0-56-generic). Reboot #80 (#260→#261) 07:06:48Z; #260 sống 7.147 s (1796972808 − 1796965661); #259 sống **7.275 s** (đính chính (p)(2)-274 — T2-274 ghi 7.235 s là sai 40 s, không lặp lại). Neo: aggregate 274 78.178 B / md5 `f7f587fd`, parent §14.2-274 (d)/(e)/(q); (q) parent-274 = 81. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock. Mọi phán dưới đây kiểm trực tiếp (`muse.db` + file trên đĩa), không phán theo lời lane khác.

## §1. (m) #260 = 0 FINAL; (m) #261 = 1 QUAN SÁT, CHƯA FINAL

- **(m) #260 = 0 FINAL — 0 restart-event trên toàn bộ đời #260, kiểm trực tiếp bằng `muse.db`:**
  - Truy vấn `requeued_after_restart`/`reattached_after_restart` trong [btime #260 = 1796965661 = 05:07:41Z, btime #261 = 1796972808 = 07:06:48Z) = **0 hàng**.
  - Toàn bộ đời #260: **26 event, eids 14887–14912 LIÊN TỤC** (14912−14887+1 = 26 ✓ — không-prune), chỉ `reconciled`/`dispatched`/`succeeded`: 3 run hệ thống nhỏ đầu boot (38a1bc7c @05:08:44Z, 3b891cb4 @05:15:34Z, 335dc9ee @05:21:18Z), run 274 dispatched eid 14897 @05:35:51.207Z, rồi 45e9d31c/e4f0a8c4/d2e824f1/66db8795/04700814; event cuối eid 14912 `succeeded` @06:45:34.348Z. Khớp quan sát T2-274 (11 event eids 14887–14897 tới 05:43:57Z, 0 restart) và mở rộng tới hết đời.
  - **Boot #260 ĐÃ CHẾT theo reboot #80** (07:06:48Z) nên bằng chứng đầy đủ → FINAL. Giá trị 0 nhất quán với (d)-274: không run nào đang chạy lúc reboot #79 (run 273 xong 05:04:46Z) nên không có gì để requeue ở đầu #260; event đầu tiên sau btime là `reconciled` eid 14887 @05:08:44.023Z (63 s sau btime), không phải triple.
  - **n (m) đề xuất 140/170 → 140/171** (#260 = 0 FINAL: tử giữ, mẫu +1; parent quyết FINAL ở §14.2-275).
- **(m) #261 = 1 — QUAN SÁT, CHƯA FINAL (boot còn sống). Triple TỒN TẠI, kiểm trực tiếp:**
  - eid **14913** `requeued_after_restart`, run `3616131d-350d-49b2-9db0-b6fde5995f67` (run 274), @ **07:07:28.685195Z**, detail `daemon startup recovery`.
  - eid **14914** `dispatched`, cùng run, @ **07:07:28.778360Z**, detail `scheduled`.
  - eid **14915** `reattached_after_restart`, cùng run, @ **07:07:28.847138Z**, detail `execute turn already complete (model-output evidence)`.
  - **Legs (giây kể từ btime #261 = 1796972808): 40,685 / 40,778 / 40,847.**
  - **Run 274 terminal:** status `succeeded`, finished_at_utc 1796977574 = 08:26:14Z (event eid 14928 `succeeded` @08:26:14.400Z), sched 1796967351 = 05:35:51Z, started_at_utc 1796972848 (= btime #261 + 40 s, viết lại — khớp mẫu requeue như #259), worker_claimed_at_utc 1796977562 = 08:26:02Z, attempt 1, `worker_execution_timed_out=false`, `worker_history_agent_id` a23cbea9 NON-NULL (kiểm trực tiếp `scheduler.job_runs`; khớp (h)-274: cf-final 12 s, KHÔNG TÍNH/nhạy).
  - Run 274 đang chạy xuyên reboot #80 (dispatched trên #260 @05:35:51Z, chưa xong lúc 07:06:48Z) — triple là bằng chứng trực tiếp; truy vấn alive-at-reboot theo `started_at_utc` cho 0 hàng vì started đã bị viết lại sang sau btime, KHÔNG dùng truy vấn đó để phủ nhận (cùng mẫu #259).
  - Từ btime #261 tới lúc kiểm: 18 event, eids 14913–14930 liên tục (event cuối eid 14930 `dispatched` run 275 @08:35:51.103Z); chỉ 1 triple duy nhất (14913/14915 + 14914). Boot #261 còn sống → chưa FINAL, không tính vào n đợt này (tiền lệ #260 ở T2-274: T2-276 phán FINAL khi #261 chết; nếu giữ 1 thì n → 141/172).
- (m) #243: không mở lại.

## §2. ENOSPC #260 = 0 (3/3) XÁC NHẬN ĐÃ ĐÓNG; ENOSPC #261 chưa có driver lúc kiểm

- **ENOSPC #260 = 0 (3/3) — XÁC NHẬN, đọc lại trực tiếp `round274-t9/driver-260.out` (767 B, mtime 06:41:31.371Z — không đổi từ khi T9-274 nộp) + `headroom-260-log.txt` (223 B, mtime 06:41:31.265Z):**
  - `driver-260 start 2026-12-11T05:49:21Z boot0=f4abdf9b-baed-40e1-aa40-66cfa48b0f25 mid_epoch=1796969661 close_epoch=1796970561`.
  - relaunch-274-260 @05:49:26Z: enospc=0 enospc-inotify=0 enospc-failed=0, headroom=30000 cap=30000 ceiling=64256.
  - mid-274-260 @06:27:29Z (DEFERRED 13x trong DECODE-274, first-blocked 06:14:27Z, gate-clear 06:27:27Z): 0/0/0, headroom 30000.
  - close-274-260 @06:41:31Z (DEFERRED 12x trong W1-274, first-blocked 06:29:29Z, gate-clear 06:41:29Z): 0/0/0, headroom 30000; `driver-260 done 06:41:31Z`.
  - Cả 3 probe cùng boot f4abdf9b (#260), defer đúng thiết kế wait_gate (tiền lệ driver-258, parent (o)-273 phán 0 F). Khớp T9-274 §11 + parent (e)-274 từng số → **ĐÃ ĐÓNG, vào set nhóm 0**.
- **ENOSPC #261 (boot mới): CHƯA CÓ DRIVER lúc kiểm 08:37:21Z** — `round275-t9/` chưa tồn tại (chỉ có `round275-p1/`, `round275-p4/`); `find round275-* -iname '*driver-261*'/'*headroom-261*'` = 0 kết quả (các file driver-261 tìm thấy toàn hidden_files đều của ROUND 261 cũ: round261-p3/, round261-t8/, round261-t56/ — không liên quan). Thuộc T9-275 tạo driver-261 khi gate CLEAR (giao (q)-274); T2-276 xác nhận 3/3 khi driver xong, hoặc phán theo quy tắc 0/3–1/3 nếu #261 chết trước. KHÔNG phán NO DATA bây giờ vì boot còn sống và đợt mới mở ~1 phút lúc kiểm.
- **Set ENOSPC hiện (neo (e)-274):** #249/#251/#252/#253/#256/**#260** = 0 (3/3); #248 UNDETERMINED; #250/#254/#257/#259 NO DATA (0/3, FINAL) ngoài set; #255/#258 1/3 UNDETERMINED ngoài set; #261 đang chờ driver.

## §3. OUTAGE — cửa 274 KHÔNG outage

- **Phương pháp:** quét `scheduler.events` bằng `muse.db` (CTE `hatch_cte_ev` + `lag()` theo `scheduler_event_id`, gap = giây giữa 2 event liên tiếp, cửa mở rộng ±3.600 s để bắt gap mép), ngưỡng gap **1.900 s** (neo (e)-274); liệt kê gap > 1.000 s để thấy nhịp heartbeat; chứng minh không-prune bằng eid LIÊN TIẾP (đếm trực tiếp min/max/count).
- **Cửa 3h đợt 274 [05:35:51Z, 08:35:51Z): KHÔNG outage.** **33 event, eids 14896–14928 LIÊN TỤC** (14928−14896+1 = 33 ✓). Gap lớn nhất = **1.799,857 s** (`succeeded` eid 14924 @07:45:34.186Z → `reconciled` eid 14925 @08:15:34.043Z) < 1.900 s — nhịp heartbeat 30 phút bình thường. Các gap > 1.000 s còn lại: 1.799,518 s (14903 @05:45:34.574Z → 14904 @06:15:34.092Z), 1.579,896 s (14906 → 14907), 1.579,849 s (14918 → 14919), 1.314,337 s (14912 @06:45:34.348Z → 14913 triple @07:07:28.685Z — chứa reboot #80, vẫn dưới ngưỡng). Event đầu cửa: `reconciled` eid 14896 @05:35:51.124Z → `dispatched` run 274 eid 14897 @05:35:51.207Z. Event cuối trong cửa: `succeeded` run 274 eid 14928 @08:26:14.400Z; gap tới `reconciled` eid 14929 @08:35:51.062Z (ngay sau mép cửa) = 576,662 s < 1.900 s.
- **Reboot #80 (07:06:48Z) nằm trong cửa nhưng KHÔNG gây gap > ngưỡng:** triple @07:07:28.685Z, 40,685 s sau btime.
- **Tổng OUTAGE GIỮ 32. Gap max toàn cục GIỮ 10.206,039 s (#27).**
- **Ngoài phạm vi (chỉ ghi nhận, KHÔNG phán — thuộc T2-276):** OUTAGE cửa 275 [08:35:51Z, 11:35:51Z).

## §4. Chuỗi / set — đề xuất cho parent (§14.2-275)

- **(m): n 140/170 → 140/171** (đề xuất; #260 = 0 FINAL; #261 = 1 quan sát chưa FINAL, không tính — nếu FINAL giữ 1 ở đợt sau thì 141/172).
- **ENOSPC:** #260 = 0 (3/3) xác nhận ĐÃ ĐÓNG; #261 chưa có driver lúc kiểm (T9-275 tạo). Set: #249/#251/#252/#253/#256/#260 = 0 (3/3); #248 UNDETERMINED; #250/#254/#257/#259 NO DATA ngoài set; #255/#258 1/3 UNDETERMINED.
- **OUTAGE: tổng GIỮ 32** (cửa 274 không outage, gap max 1.799,857 s); gap max toàn cục GIỮ 10.206,039 s (#27).
- **(m) #243:** không mở lại.

## §5. F mới + kỷ luật ghi file

- **F-275-T2-n: 0 F mới từ T2-275.**
- **Gate W1/DECODE — kiểm NGAY TRƯỚC khi ghi LIMITS, với `|| exit 1` thật sự trong cùng lệnh ghi** (bài học F-274-T9-1/F-274-P3-1: gate-check báo BLOCKED mà lệnh ghi vẫn chạy): lúc ghi, `repo-1/W1-ACTIVE` vắng, `repo-1/DECODE-MEASURING` vắng, `hidden_files/W1-ACTIVE` + `hidden_files/DECODE-MEASURING` vắng, không marker nào trong `round275-p1/`/`round275-p4/` (kiểm 08:37:21Z + ngay trước khi ghi); `ps` không có driver-27x/audio-probe nào đang chạy. LIMITS viết TRỰC TIẾP sang docs/, KHÔNG nháp /tmp (bài học WIPE). Kiểm lại sau khi ghi — xem báo cáo nộp (md5/size/mtime cuối).
- **Đính chính (không phải F):** #259 sống 7.275 s (không phải 7.235 s như T2-274 ghi — (p)(2)-274); file này dùng 7.275 s. Truy vấn alive-at-reboot theo `started_at_utc` không dùng được cho run đã requeue (started bị viết lại) — ghi rõ ở §1 để đợt sau không lặp lỗi diễn giải.

## §6. Nguồn + giờ UTC (mọi giờ trong file là UTC trừ khi ghi rõ +07)

- `scheduler.events` qua `muse.db`: restart-event toàn bộ đời #260 [1796965661, 1796972808) (0 hàng); count/min/max eid đời #260 (26 event, 14887–14912) + liệt kê đủ 26 event; restart-event từ btime #261 (2 hàng: 14913/14915) + count/min/max từ btime #261 (18 event, 14913–14930) + eids 14910–14920 (triple 14913/14/15, legs 40,685/40,778/40,847) + eids 14921–14930; `job_runs` run 274 (3616131d: succeeded, finished 1796977574, started viết lại 1796972848, claimed 1796977562, attempt 1, timed_out false, history a23cbea9 NON-NULL); quét gap CTE + `lag()` cửa 274 [1796967351, 1796978151) mở rộng ±3.600 s (gap > 1.000 s: 5 hàng, max 1.799,857 s; ngưỡng 1.900 s: 0 hàng); count/min/max eid cửa 274 (33 event, 14896–14928). Truy vấn 08:36–08:37Z 11/12/2026.
- Đĩa: `round274-t9/driver-260.out` (767 B, mtime 06:41:31.371Z) + `headroom-260-log.txt` (223 B, mtime 06:41:31.265Z) đọc lại trực tiếp; `round275-t9/` chưa tồn tại, find driver-261/headroom-261 trong round275-* = 0 (kiểm 08:37:21Z); `uptime -s` + boot_id (08:36:32Z + 08:37:21Z: #261, btime 07:06:48Z, eab773e5…); `uname -r` = 7.0.0-56-generic.
- Neo: `docs/PHASE9_ROUND274_LIMITS.md` (78.178 B / md5 `f7f587fd`, §14.2 (d)/(e)/(q)); `docs/PHASE9_ROUND274_T2_LIMITS.md`; `paths-loop/phase9-round274-t2.txt` (định dạng NUL-delimited, 2 entry).
- Tính toán legs/gap bằng epoch − btime, làm tròn 3 chữ số; epoch→UTC xác minh bằng `date -d @...` cho btime #260/#261 + python cho finished/started/claimed run 274.
- Gate-check `|| exit 1` ngay trước khi viết (CLEAR); kiểm lại sau khi ghi — xem báo cáo nộp. **.done tạo SAU lần sửa LIMITS cuối** (bài học (p)(2)-272).

Batch stage / Tổng batch: T2-275 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
