# PHASE9_ROUND279_T2_LIMITS.md — T2 đợt 279: (m) #267 = 0 FINAL / (m) #268 = 1 FINAL / (m) #269 = 0 QUAN SÁT / ENOSPC #267 = 0 (3/3) xác nhận ĐÃ ĐÓNG, #268 = 0/3 NO DATA (FINAL, ngoài set), #269 chưa có driver / OUTAGE cửa 278 CÓ outage mới (gap max 3.002,685 s, tổng đề xuất 34 → 35)

Đợt 279 mở 20:35:51Z 11/12/2026 (03:35:51 +07 12/12); FREEZE ~22:35:51Z; hạn cứng 23:35:51Z. Boot lúc kiểm: **#269** (`uptime -s` = 20:31:53Z, btime epoch 1797021113, boot_id `1fec3d06-4dcc-441b-87ed-747bb9e39aec`, kernel 7.0.0-56-generic — kiểm trực tiếp 20:37:18Z + 20:38:16Z, khớp brief). Đánh số nối tiếp: reboot **#86** #266→#267 (17:32:23Z) + **#87** #267→#268 (19:37:36Z) parent (b)-278 đã phán THẬT; reboot **#88** #268→#269 (20:31:53Z, 238 s trước khi đợt 279 mở; T2 chỉ báo sự kiện + btime/boot_id kiểm trực tiếp, parent phán THẬT/KHÔNG ở §14.2-279). #267 sống **7.513 s** (1797017856 − 1797010343); #268 sống **3.257 s** (1797021113 − 1797017856). Nhịp reboot: #86→#87 2h05m13s; #87→#88 54m17s. Neo: aggregate 278 46.261 B, §14.2 (d)/(e)/(q); (q) parent-278 = 89; (m) n 144/177; ENOSPC #267 0 (3/3) ĐÃ ĐÓNG; OUTAGE tổng 34, gap max toàn cục 10.206,039 s (#27). KHÔNG push, KHÔNG release/tag, KHÔNG binary, KHÔNG code giả/mock. Mọi phán dưới đây kiểm trực tiếp (`muse.db` + file trên đĩa), không phán theo lời lane khác.

## §1. (m) #267 = 0 FINAL; (m) #268 = 1 FINAL; (m) #269 = 0 QUAN SÁT

- **(m) #267 = 0 FINAL — 0 restart-event trên toàn bộ đời #267, kiểm trực tiếp bằng `muse.db`:**
  - Toàn bộ đời #267 [btime 1797010343 = 17:32:23Z, btime #268 1797017856 = 19:37:36Z): **23 event, eids 15009–15031 LIÊN TỤC** (15031−15009+1 = 23 ✓ — không-prune).
  - **0 restart-event** trong đời #267. Event đầu đời: eid 15009 `reconciled` @17:35:36.522Z (193,522 s sau btime, khớp T2-278); eid 15013 `dispatched` run 278 `8b3e3733-9210-4474-8a52-70e0ed080ab6` @17:35:51.026Z; event cuối đời: eid 15031 `succeeded` (run phụ 90638c59) @19:15:34.106Z. Run 277 đã xong trên #266 trước reboot #86 nên không có gì để requeue ở đầu #267 (cùng mẫu #260/#263/#265 = 0).
  - Boot #267 ĐÃ CHẾT theo reboot #87 → bằng chứng đầy đủ → **FINAL = 0** (giữ nguyên giá trị QUAN SÁT của T2-278).
- **(m) #268 = 1 FINAL — triple run 278 là restart-event DUY NHẤT trên toàn bộ đời #268, kiểm trực tiếp:**
  - Toàn bộ đời #268 [btime 1797017856 = 19:37:36Z, btime #269 1797021113 = 20:31:53Z): **13 event, eids 15032–15044 LIÊN TỤC** (15044−15032+1 = 13 ✓ — không-prune).
  - Triple: eid **15032** `requeued_after_restart`, run `8b3e3733-9210-4474-8a52-70e0ed080ab6` (run 278), @**19:38:15.550Z** (`daemon startup recovery`); eid **15033** `dispatched` cùng run @19:38:15.608Z (`scheduled`); eid **15034** `reattached_after_restart` cùng run @19:38:15.648Z (`execute turn already complete (model-output evidence)`). **Legs từ btime #268: 39,550 / 39,608 / 39,648 s.**
  - **Run 278 terminal** (kiểm trực tiếp `scheduler.job_runs`): status `succeeded`, sched 1797010551 = 17:35:51Z, started_at_utc 1797017895 (= btime #268 + 39 s, viết lại — cùng mẫu requeue #259/#261/#262/#264/#266, không dùng truy vấn alive-at-reboot theo `started_at_utc` để phủ nhận), worker_claimed_at_utc 1797018236, finished_at_utc 1797018242 (event eid 15041 `succeeded` @19:44:02.288Z; cf-final 6 s khớp (h)-278), attempt 1, `worker_execution_timed_out=false`, `worker_history_agent_id` ecd3de3b NON-NULL, worker d71632d2.
  - Run 278 đang chạy xuyên reboot #87 (dispatched trên #267 eid 15013 @17:35:51.026Z, chưa xong lúc 19:37:36Z) — triple là bằng chứng trực tiếp. Không restart-event nào khác trong đời #268. Boot #268 ĐÃ CHẾT theo reboot #88 → **FINAL = 1**.
- **(m) #269 = 0 — QUAN SÁT, CHƯA FINAL (boot còn sống):**
  - Từ btime #269 (20:31:53Z) tới lúc kiểm: **5 event, eids 15045–15049 liên tục** — eid 15045 `reconciled` @20:35:36.800Z (223,800 s sau btime), eid 15046/15047 dispatched/succeeded run phụ bb6f5406, eid 15048 `reconciled` @20:35:51.020Z, eid 15049 `dispatched` run 279 `d9d86a1a-affe-4060-8829-65b04ecb7667` @20:35:51.046Z. **0 restart-event** — không triple: run 278 đã xong 19:44:02.288Z trên #268, trước reboot #88, nên không có gì để requeue ở đầu #269 (cùng mẫu #260/#263/#265/#267 = 0). Run 279 dispatched bình thường theo lịch (started/claimed 1797021351, attempt 1, đang chạy lúc kiểm).
  - Chưa tính vào n đợt này; T2-280 phán FINAL khi #269 chết (nếu giữ 0 thì n mẫu +1, tử giữ).
- **n (m) đề xuất: 144/177 → 144/178 (#267 = 0 FINAL) → 145/179 (#268 = 1 FINAL)** (parent quyết FINAL ở §14.2-279; #243 không mở lại).

## §2. ENOSPC #267 = 0 (3/3) xác nhận ĐÃ ĐÓNG; #268 = 0/3 NO DATA; #269 chưa có driver lúc kiểm

- **ENOSPC #267 = 0 (3/3) — XÁC NHẬN ĐÃ ĐÓNG, đọc lại trực tiếp `round278-t9/driver-267.out` (623 B, mtime 18:18:22.686Z) + `headroom-267-log.txt` (223 B, mtime 18:18:22.450Z):**
  - `driver-267 start 2026-12-11T17:38:10Z boot0=e5d35a51-1acd-4b96-956c-f88ba71f604b mid_epoch=1797012190 close_epoch=1797013090` (boot0 = #267 ✓).
  - relaunch-278-267 @17:38:12Z, mid-278-267 @18:16:15Z (sau DEFERRED 13x do DECODE-MEASURING, gate-clear 18:16:13Z), close-278-267 @18:18:22Z: cả ba enospc=0 enospc-inotify=0 enospc-failed=0, headroom 30000 cap 30000 ceiling 64256; `driver-267 done 18:18:22Z`. Cả 3 probe cùng boot e5d35a51 (#267) → **ĐÃ ĐÓNG, vào set nhóm 0**. Khớp (e)-278 từng số. #267 chết sau đó (19:37:36Z) không đổi kết quả 3/3.
- **ENOSPC #268 = 0/3 — NO DATA, FINAL về số điểm, ngoài set:** #268 sinh 19:37:36Z (sau FREEZE 278, sau khi 13/13 lane 278 đã nộp) và chết 20:31:53Z; không có driver-268/headroom-268 nào trên đĩa (find maxdepth 2 trong `hidden_files/` cho `*driver-268*`/`*headroom-268*` chỉ trả driver của lane khác ở round268 cũ; find file driver/headroom/enospc mới hơn 19:30Z = 0 kết quả; `round278-t9/` chỉ có driver-267). 0 điểm cùng boot → **NO DATA (0/3) theo quy tắc đứng, họ #250/#254/#257/#259/#264, ngoài set**. Boot đã chết nên không bổ sung được.
- **ENOSPC #269 (boot mới): CHƯA CÓ DRIVER lúc kiểm 20:38Z** — `round279-t9/` chưa tồn tại, `ps` không có driver-26x/headroom nào đang chạy. Thuộc T9-279 tạo driver-269 khi gate CLEAR (giao (q)-278: relaunch lan boot sống); T2-280 xác nhận 3/3 khi driver xong, hoặc phán theo quy tắc 0/3–1/3 nếu #269 chết trước. KHÔNG phán NO DATA bây giờ vì boot còn sống và đợt mới mở ~2 phút lúc kiểm.
- **Set ENOSPC hiện (cập nhật #268 NO DATA):** #249/#251/#252/#253/#256/#260/#262/#263/#266/#267 = 0 (3/3); #248/#255/#258/#261/#265 UNDETERMINED (1/3 hoặc tương đương) ngoài set; #250/#254/#257/#259/#264/#268 NO DATA (0/3, FINAL) ngoài set; #269 đang chờ driver.

## §3. OUTAGE — cửa 278 CÓ outage mới (gap max trong cửa 3.002,685 s > ngưỡng 1.900 s)

- **Phương pháp:** quét `scheduler.events` bằng `muse.db` (CTE `hatch_cte_ev` + `lag()` theo `scheduler_event_id`, gap = giây giữa 2 event liên tiếp, cửa mở rộng ±3.600 s để bắt gap mép), ngưỡng gap **1.900 s** (neo (e)-278); liệt kê gap > 1.000 s để thấy nhịp heartbeat; chứng minh không-prune bằng eid LIÊN TIẾP.
- **Cửa 3h đợt 278 [17:35:51Z, 20:35:51Z): CÓ 1 gap > 1.900 s.** **36 event, eids 15012–15047 LIÊN TỤC** (15047−15012+1 = 36 ✓ — không-prune, nên gap dưới đây không phải do event bị xóa). Gap > 1.000 s trong cửa: 1.799,769 s (eid 15016 → 15017, nhịp heartbeat thường lệ ~1.800 s), 1.175,920 s (15019 → 15020), 1.799,923 s (15028 → 15029), 1.361,444 s (eid 15031 @19:15:34.106Z → 15032 triple @19:38:15.550Z — chứa reboot #87, dưới ngưỡng), **3.002,685 s (eid 15044 @19:45:34.114Z → eid 15045 `reconciled` @20:35:36.800Z — gap max trong cửa, VƯỢT ngưỡng 1.900 s)**.
- **Gap 3.002,685 s chứa reboot #88 (20:31:53Z) ở gần cuối gap** — nhưng nhịp heartbeat kỳ vọng ~20:15Z không có event nào, và event đầu tiên trên #269 chỉ xuất hiện 223,800 s sau btime; tức scheduler im lặng từ 19:45:34.114Z tới 20:35:36.800Z, phần lớn khoảng im lặng nằm TRƯỚC reboot #88 trên đời #268 (cùng mẫu gap #34 cửa 277). T2 chỉ báo số đo gap + vị trí reboot trong gap; nguyên nhân (daemon treo / máy treo trước khi reboot / khác) CHƯA XÁC MINH ĐƯỢC từ dữ kiện T2 có (journal volatile), parent phán ở §14.2-279. Theo quy tắc ngưỡng đứng (gap > 1.900 s trong cửa = 1 outage, tiền lệ #34 cửa 277 gap 3.417,925 s), gap này tính 1 outage mới.
- **Gap mép:** đầu cửa — gap 3.417,925 s (eid 15008 @16:38:38.598Z → 15009 @17:35:36.522Z) là OUTAGE #34 đã tính ở cửa 277, không tính lại. Cuối cửa — eid 15047 @20:35:36.935Z → 15048 @20:35:51.020Z = 14,086 s, bình thường.
- **Đề xuất: OUTAGE MỚI #35 TÍNH (gap 3.002,685 s, cửa 278), tổng 34 → 35.** Gap max toàn cục GIỮ **10.206,039 s** (#27).
- **Ngoài phạm vi (chỉ ghi nhận, KHÔNG phán — thuộc T2-280):** OUTAGE cửa 279 [20:35:51Z, 23:35:51Z).

## §4. Chuỗi / set — đề xuất cho parent (§14.2-279)

- **(m): n 144/177 → 145/179** (đề xuất; #267 = 0 FINAL + #268 = 1 FINAL; #269 = 0 quan sát chưa FINAL, không tính — nếu FINAL giữ 0 ở đợt sau thì 145/180).
- **ENOSPC:** #267 = 0 (3/3) xác nhận ĐÃ ĐÓNG; #268 = 0/3 NO DATA (FINAL, ngoài set); #269 chưa có driver lúc kiểm (T9-279 tạo). Set: #249/#251/#252/#253/#256/#260/#262/#263/#266/#267 = 0 (3/3); #248/#255/#258/#261/#265 UNDETERMINED; #250/#254/#257/#259/#264/#268 NO DATA ngoài set.
- **OUTAGE: MỚI #35 TÍNH, tổng 34 → 35** (cửa 278 gap max 3.002,685 s > 1.900 s, chứa reboot #88 ở gần cuối gap, heartbeat ~20:15Z vắng); gap max toàn cục GIỮ 10.206,039 s (#27).
- **Reboot #88** (#268→#269, 20:31:53Z, boot_id 1fec3d06…): T2 báo sự kiện + btime/boot_id kiểm trực tiếp; parent phán THẬT/KHÔNG.
- **(m) #243:** không mở lại.

## §5. F mới + kỷ luật ghi file

- **F-279-T2-n: 0 F mới từ T2-279.**
- **Gate W1/DECODE — kiểm NGAY TRƯỚC khi ghi LIMITS, với `|| exit 1` thật sự** (bài học F-274-T9-1/F-274-P3-1): lúc ghi, `repo-1/W1-ACTIVE` + `repo-1/DECODE-MEASURING` + `hidden_files/W1-ACTIVE` + `hidden_files/DECODE-MEASURING` vắng (GATE-CLEAR 20:38:21Z ngay trước khi ghi); `ps` không có driver-26x/headroom nào đang chạy. LIMITS viết TRỰC TIẾP sang docs/, KHÔNG nháp /tmp (bài học WIPE). Kiểm lại sau khi ghi — xem báo cáo nộp (md5/size/mtime cuối).
- **Ghi nhận (không phải F):** gap OUTAGE #35 bắt đầu 19:45:34.114Z, tức ~46 phút trước reboot #88 — cùng mẫu gap #34 (im lặng dài trước reboot, heartbeat vắng); nguyên nhân chưa xác minh được, T2 chỉ ghi nhận, không tự mở điều tra ngoài phạm vi.

## §6. Nguồn + giờ UTC (mọi giờ trong file là UTC trừ khi ghi rõ +07)

- `scheduler.events` qua `muse.db` (đã đọc schema `scheduler.events`/`scheduler.job_runs` trước khi truy vấn): liệt kê đủ eids 15009–15049 từ 17:32:23Z (đời #267: 23 event 15009–15031, 0 restart; đời #268: 13 event 15032–15044, triple 15032/15033/15034; đời #269 tới lúc kiểm: 5 event 15045–15049, 0 restart); count/min/max eid cửa 278 (36 event, 15012–15047); `job_runs` sched 1797010551 + 1797021351 (run 278 succeeded/started viết lại 1797017895/claimed 1797018236/finished 1797018242; run 279 running); quét gap CTE `hatch_cte_ev` + `lag()` mở rộng ±3.600 s (gap > 1.000 s: 6 hàng, gồm gap mép 3.417,925 s của cửa 277; max trong cửa 278: 3.002,685 s; ngưỡng 1.900 s: 1 hàng trong cửa). Truy vấn 20:37–20:38Z 11/12/2026.
- Đĩa: `round278-t9/driver-267.out` (623 B, mtime 18:18:22.686Z) + `headroom-267-log.txt` (223 B, mtime 18:18:22.450Z) đọc lại trực tiếp; find `*driver-268*`/`*headroom-268*`/`*driver-269*`/`*headroom-269*` trong `hidden_files/` maxdepth 2 = không có driver ENOSPC cho #268/#269 (kiểm 20:37Z); find file driver/headroom/enospc mới hơn 19:30Z = 0; `round279-t9/` chưa tồn tại; `uptime -s` + boot_id + btime /proc/stat (20:37:18Z + 20:38:16Z: #269, btime 1797021113 = 20:31:53Z, 1fec3d06…); `uname -r` = 7.0.0-56-generic.
- Neo: `docs/PHASE9_ROUND278_LIMITS.md` (46.261 B, §14.2 (d)/(e)/(q)); `docs/PHASE9_ROUND278_T2_LIMITS.md`; `paths-loop/phase9-round278-t2.txt` (định dạng NUL-delimited, 2 entry).
- Tính toán legs/gap/đời boot bằng epoch − btime, làm tròn 3 chữ số; epoch→UTC xác minh bằng python cho btime #267/#268/#269 + claimed/finished run 278.
- Gate-check `|| exit 1` ngay trước khi viết (GATE-CLEAR 20:38:21Z); kiểm lại sau khi ghi — xem báo cáo nộp. **.done tạo SAU lần sửa LIMITS cuối** (bài học (p)(2)-272).

Batch stage / Tổng batch: T2-279 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
