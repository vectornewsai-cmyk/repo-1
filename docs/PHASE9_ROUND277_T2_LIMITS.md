# PHASE9_ROUND277_T2_LIMITS.md — T2 đợt 277: (m) #263 = 0 FINAL / (m) #264 = 1 FINAL / (m) #265 = 0 QUAN SÁT / ENOSPC #263 = 0 (3/3) xác nhận ĐÃ ĐÓNG, #264 = 0/3 NO DATA FINAL (không driver), #265 chờ driver / OUTAGE cửa 276 KHÔNG outage mới (tổng GIỮ 33)

Đợt 277 mở 14:35:51Z 11/12/2026 (21:35:51 +07); FREEZE ~16:35:51Z; hạn cứng 17:35:51Z. Boot lúc kiểm: **#265** (`uptime -s` = 14:34:59Z, btime epoch 1796999699, boot_id `04d6cb04-1ded-4095-b59a-3db2c07b84c9`, kernel 7.0.0-56-generic — kiểm trực tiếp 14:36:45Z + 14:37:35Z, khớp brief). Đánh số nối tiếp: reboot **#83** #263→#264 (13:10:24Z, parent (b)-276 phán THẬT), reboot **#84** #264→#265 (14:34:59Z, 52 s trước khi đợt 277 mở; T2 chỉ báo sự kiện + btime/boot_id kiểm trực tiếp, parent phán THẬT/KHÔNG ở §14.2-277). #263 sống 5.998 s (1796994624 − 1796988626); #264 sống **5.075 s** (1796999699 − 1796994624). Nhịp reboot: #82→#83 1h39m58s; #83→#84 1h24m35s. Neo: aggregate 276 47.614 B, §14.2 (d)/(e)/(q) + §3; (q) parent-276 = 85. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock. Mọi phán dưới đây kiểm trực tiếp (`muse.db` + file trên đĩa), không phán theo lời lane khác.

## §1. (m) #263 = 0 FINAL; (m) #264 = 1 FINAL; (m) #265 = 0 QUAN SÁT

- **(m) #263 = 0 FINAL — 0 restart-event trên toàn bộ đời #263, kiểm trực tiếp bằng `muse.db`:**
  - Toàn bộ đời #263 [btime 1796988626 = 11:30:26Z, btime #264 1796994624 = 13:10:24Z): **19 event, eids 14959–14977 LIÊN TỤC** (14977−14959+1 = 19 ✓ — không-prune).
  - **0 restart-event** trong đời #263 (truy vấn `event_name LIKE '%restart%'` từ btime #263 chỉ trả 2 hàng, cả hai thuộc đời #264 — xem dưới). Event đầu đời: eid 14959 `reconciled` @11:35:38.195Z (312,195 s sau btime, khớp T2-276); event cuối đời: eid 14977 `succeeded` @12:45:34.340Z. Run 275 đã xong trước reboot #82 nên không có gì để requeue ở đầu #263 (cùng mẫu #260 = 0, đã ghi ở T2-276).
  - Boot #263 ĐÃ CHẾT theo reboot #83 → bằng chứng đầy đủ → **FINAL = 0** (giữ nguyên giá trị QUAN SÁT của T2-276).
- **(m) #264 = 1 FINAL — triple run 276 là restart-event DUY NHẤT trên toàn bộ đời #264, kiểm trực tiếp:**
  - Toàn bộ đời #264 [btime 1796994624 = 13:10:24Z, btime #265 1796999699 = 14:34:59Z): **13 event, eids 14978–14990 LIÊN TỤC** (14990−14978+1 = 13 ✓ — không-prune).
  - Triple: eid **14978** `requeued_after_restart`, run `a8fcddf4-152e-4ce0-bd6f-6d41286e4730` (run 276), @**13:11:18.683Z** (`daemon startup recovery`); eid **14979** `dispatched` cùng run @13:11:18.858Z (`scheduled`); eid **14980** `reattached_after_restart` cùng run @13:11:18.925Z (`execute turn already complete (model-output evidence)`). **Legs từ btime #264: 54,683 / 54,858 / 54,925 s.**
  - **Run 276 terminal** (kiểm trực tiếp `scheduler.job_runs`): status `succeeded`, sched 1796988951 = 11:35:51Z, started_at_utc 1796994678 (= btime #264 + 54 s, viết lại — cùng mẫu requeue #259/#261/#262, không dùng truy vấn alive-at-reboot theo `started_at_utc` để phủ nhận), worker_claimed_at_utc 1796998642, finished_at_utc 1796998648 (event eid 14990 `succeeded` @14:17:28.805Z; cf-final 6 s khớp (h)-276), attempt 1, `worker_execution_timed_out=false`, `worker_history_agent_id` 9e25365c NON-NULL, worker e4283dd1.
  - Run 276 đang chạy xuyên reboot #83 (dispatched trên #263 eid 14963 @11:35:51.023Z, chưa xong lúc 13:10:24Z) — triple là bằng chứng trực tiếp. Không restart-event nào khác trong đời #264. Boot #264 ĐÃ CHẾT theo reboot #84 → **FINAL = 1**.
- **(m) #265 = 0 — QUAN SÁT, CHƯA FINAL (boot còn sống):**
  - Từ btime #265 (14:34:59Z) tới lúc kiểm: **2 event, eids 14991–14992 liên tục** — eid 14991 `reconciled` @14:35:51.093Z (52,093 s sau btime), eid 14992 `dispatched` run 277 `385dba0e-e917-4b44-9b8f-612a69dea656` @14:35:51.131Z. **0 restart-event** — không triple: run 276 đã xong 14:17:28.805Z trên #264, trước reboot #84, nên không có gì để requeue ở đầu #265 (cùng mẫu #260/#263 = 0). Run 277 dispatched bình thường theo lịch (started/claimed 1796999751, attempt 1, đang chạy lúc kiểm).
  - Chưa tính vào n đợt này; T2-278 phán FINAL khi #265 chết (nếu giữ 0 thì n mẫu +1, tử giữ).
- **n (m) đề xuất: 142/173 → 142/174 (#263 = 0 FINAL) → 143/175 (#264 = 1 FINAL)** (parent quyết FINAL ở §14.2-277; #243 không mở lại).

## §2. ENOSPC #263 = 0 (3/3) XÁC NHẬN ĐÃ ĐÓNG; #264 = 0/3 NO DATA FINAL; #265 chưa có driver lúc kiểm

- **ENOSPC #263 = 0 (3/3) — XÁC NHẬN ĐÃ ĐÓNG, đọc lại trực tiếp `round276-t9/driver-263.out` (623 B, mtime 12:23:06.888Z) + `headroom-263-log.txt` (223 B, mtime 12:23:06.849Z):**
  - `driver-263 start 2026-12-11T11:38:40Z boot0=1dedbcc6-6fa4-4524-b496-597a6d432450 mid_epoch=1796990620 close_epoch=1796991520` (boot0 = #263 ✓).
  - relaunch-276-263 @11:38:43Z, mid-276-263 @12:22:45Z (sau defer 19× trong DECODE-276, first-blocked 12:03:44Z, gate-clear 12:22:44Z), close-276-263 @12:23:06Z: cả ba enospc=0 enospc-inotify=0 enospc-failed=0, headroom 30000 cap 30000 ceiling 64256; `driver-263 done 12:23:06Z`. Cả 3 probe cùng boot 1dedbcc6 (#263) → **ĐÃ ĐÓNG, vào set nhóm 0**. Khớp (e)-276 + T9-276 §5 từng số. #263 chết sau đó (13:10:24Z) không đổi kết quả 3/3.
- **ENOSPC #264 = 0/3 — NO DATA, FINAL (boot đã chết, không driver nào từng chạy):**
  - #264 sinh 13:10:24Z, sau khi T9-276 đã nộp (13:05:18Z); chết 14:34:59Z, 52 s trước khi đợt 277 mở — không lane nào được giao driver-264 trong khoảng đó (bàn giao (q)-276 giao T9-277 tạo driver cho boot hiện tại lúc đợt 277 mở, tức #265).
  - Kiểm đĩa trực tiếp: find `*driver-264*`/`*headroom-264*`/`*driver-265*`/`*headroom-265*` trong `round276-*` + `round277-*` = **0 kết quả** (kiểm 14:37Z); `ps` không có driver-26x/headroom nào đang chạy. Boot #264 đã chết → 0/3 là FINAL về số điểm, nhãn **NO DATA**, ngoài set (mẫu #250/#254/#257/#259).
- **ENOSPC #265 (boot mới): CHƯA CÓ DRIVER lúc kiểm 14:37Z** — `round277-t9/` chưa tồn tại (chỉ có `round277-p4/`, `round277-t4/`, `round277-t5/`). Thuộc T9-277 tạo driver-265 khi gate CLEAR (giao (q)-276); T2-278 xác nhận 3/3 khi driver xong, hoặc phán theo quy tắc 0/3–1/3 nếu #265 chết trước. KHÔNG phán NO DATA bây giờ vì boot còn sống và đợt mới mở ~2 phút lúc kiểm.
- **Set ENOSPC hiện (cập nhật từ (e)-276):** #249/#251/#252/#253/#256/#260/#262/#263 = 0 (3/3); #248/#255/#258/#261 UNDETERMINED ngoài set; #250/#254/#257/#259/#264 NO DATA (0/3, FINAL) ngoài set; #265 đang chờ driver.

## §3. OUTAGE — cửa 276 KHÔNG có outage mới (gap max trong cửa 1.799,905 s < ngưỡng 1.900 s)

- **Phương pháp:** quét `scheduler.events` bằng `muse.db` (CTE `hatch_cte_ev` + `lag()` theo `scheduler_event_id`, gap = giây giữa 2 event liên tiếp, cửa mở rộng ±3.600 s để bắt gap mép), ngưỡng gap **1.900 s** (neo (e)-276); liệt kê gap > 1.000 s để thấy nhịp heartbeat; chứng minh không-prune bằng eid LIÊN TIẾP.
- **Cửa 3h đợt 276 [11:35:51Z, 14:35:51Z): KHÔNG gap nào > 1.900 s.** **29 event, eids 14962–14990 LIÊN TỤC** (14990−14962+1 = 29 ✓). Gap > 1.000 s trong cửa (đều < 1.900 s, nhịp heartbeat thường lệ ~1.800 s): 1.799,777 s (eid 14971 @11:55:34.390Z → 14972 @12:15:34.168Z), 1.799,738 s (14974 → 14975 @12:45:34.202Z), 1.544,343 s (14977 @12:45:34.340Z → 14978 triple @13:11:18.683Z — chứa reboot #83, dưới ngưỡng), 1.799,841 s (14983 → 14984), **1.799,905 s** (14986 → 14987, gap max trong cửa). Không nhịp heartbeat nào bị lỡ trong cửa.
- **Gap mép:** đầu cửa — gap 2.856,994 s (eid 14958 @10:48:01.201Z → 14959 @11:35:38.195Z) kết thúc TRƯỚC cửa 276, là OUTAGE #33 của cửa 275 đã tính ở (e)-276, không tính lại. Cuối cửa — eid 14990 `succeeded` run 276 @14:17:28.805Z → eid 14991 `reconciled` @14:35:51.093Z = 1.102,289 s, chứa reboot #84 (14:34:59Z), dưới ngưỡng 1.900 s; đầu phải nằm ngoài cửa (14:35:51.093Z > 14:35:51Z) nhưng dù tính theo mép vẫn không vi phạm.
- **Đề xuất: KHÔNG outage mới, tổng GIỮ 33.** Gap max toàn cục GIỮ **10.206,039 s** (#27).
- **Ngoài phạm vi (chỉ ghi nhận, KHÔNG phán — thuộc T2-278):** OUTAGE cửa 277 [14:35:51Z, 17:35:51Z).

## §4. Chuỗi / set — đề xuất cho parent (§14.2-277)

- **(m): n 142/173 → 143/175** (đề xuất; #263 = 0 FINAL + #264 = 1 FINAL; #265 = 0 quan sát chưa FINAL, không tính — nếu FINAL giữ 0 ở đợt sau thì 143/176).
- **ENOSPC:** #263 = 0 (3/3) xác nhận ĐÃ ĐÓNG; #264 = 0/3 NO DATA FINAL (không driver, boot đã chết); #265 chưa có driver lúc kiểm (T9-277 tạo). Set: #249/#251/#252/#253/#256/#260/#262/#263 = 0 (3/3); #248/#255/#258/#261 UNDETERMINED; #250/#254/#257/#259/#264 NO DATA ngoài set.
- **OUTAGE: tổng GIỮ 33** (cửa 276 không gap > 1.900 s; gap max trong cửa 1.799,905 s); gap max toàn cục GIỮ 10.206,039 s (#27).
- **Reboot #84** (#264→#265, 14:34:59Z): T2 báo sự kiện + btime/boot_id kiểm trực tiếp; parent phán THẬT/KHÔNG.
- **(m) #243:** không mở lại.

## §5. F mới + kỷ luật ghi file

- **F-277-T2-n: 0 F mới từ T2-277.**
- **Gate W1/DECODE — kiểm NGAY TRƯỚC khi ghi LIMITS, với `|| exit 1` thật sự** (bài học F-274-T9-1/F-274-P3-1): lúc ghi, `repo-1/W1-ACTIVE` + `repo-1/DECODE-MEASURING` + `hidden_files/W1-ACTIVE` + `hidden_files/DECODE-MEASURING` vắng, không marker nào trong `round277-*` (kiểm 14:37:42Z, GATE-CLEAR ngay trước khi ghi); `ps` không có driver-26x/headroom nào đang chạy. LIMITS viết TRỰC TIẾP sang docs/, KHÔNG nháp /tmp (bài học WIPE). Kiểm lại sau khi ghi — xem báo cáo nộp (md5/size/mtime cuối).
- **Ghi nhận (không phải F):** ENOSPC #264 thành NO DATA vì boot sinh sau khi T9-276 nộp và chết 52 s trước khi đợt 277 mở — khoảng trống bàn giao giữa hai đợt, không lane nào vi phạm; nếu parent muốn tránh lặp lại, giao driver cho boot mới ngay trong lượt đóng của parent khi reboot xảy ra sau FREEZE. T2 chỉ ghi nhận, không tự đổi quy trình.

## §6. Nguồn + giờ UTC (mọi giờ trong file là UTC trừ khi ghi rõ +07)

- `scheduler.events` qua `muse.db` (đã đọc `/opt/muse/skills/muse_db/references/schema.md` + bảng `scheduler.events`/`scheduler.job_runs` + `querying.md` trước khi truy vấn): count/min/max eid đời #263 (19 event, 14959–14977) + đời #264 (13 event, 14978–14990); restart-event từ btime #263 (2 hàng: 14978/14980, cả hai đời #264); liệt kê đủ eids 14959–14992; count/min/max eid cửa 276 (29 event, 14962–14990); `job_runs` sched 1796988951 + 1796999751 (run 276 succeeded/started viết lại 1796994678/claimed 1796998642/finished 1796998648; run 277 running); quét gap CTE + `lag()` cửa 276 [1796988951, 1796999751) mở rộng ±3.600 s (gap > 1.000 s: 7 hàng, gồm gap mép 2.856,994 s của cửa 275 + 1.102,289 s cuối cửa; max trong cửa 1.799,905 s; ngưỡng 1.900 s: 0 hàng trong cửa). Truy vấn 14:37Z 11/12/2026.
- Đĩa: `round276-t9/driver-263.out` (623 B, mtime 12:23:06.888Z) + `headroom-263-log.txt` (223 B, mtime 12:23:06.849Z) đọc lại trực tiếp; find driver-264/headroom-264/driver-265/headroom-265 trong round276-*/round277-* = 0 (kiểm 14:37Z); `round277-t9/` chưa tồn tại; `uptime -s` + boot_id (14:36:45Z + 14:37:35Z: #265, btime 14:34:59Z, 04d6cb04…); `uname -r` = 7.0.0-56-generic.
- Neo: `docs/PHASE9_ROUND276_LIMITS.md` (47.614 B, §3 + §14.2 (d)/(e)/(q)); `docs/PHASE9_ROUND276_T2_LIMITS.md`; `docs/PHASE9_ROUND276_T9_LIMITS.md` §5; `paths-loop/phase9-round276-t2.txt` (định dạng NUL-delimited, 2 entry).
- Tính toán legs/gap/đời boot bằng epoch − btime, làm tròn 3 chữ số; epoch→UTC xác minh bằng python cho btime #263/#264/#265 + triple + claimed/finished run 276.
- Gate-check `|| exit 1` ngay trước khi viết (GATE-CLEAR 14:37:42Z); kiểm lại sau khi ghi — xem báo cáo nộp. **.done tạo SAU lần sửa LIMITS cuối** (bài học (p)(2)-272).

Batch stage / Tổng batch: T2-277 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
