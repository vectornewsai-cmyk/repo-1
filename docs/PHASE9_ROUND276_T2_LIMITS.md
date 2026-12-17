# PHASE9_ROUND276_T2_LIMITS.md — T2 đợt 276: (m) #261 = 1 FINAL / (m) #262 = 1 FINAL / (m) #263 = 0 QUAN SÁT / ENOSPC #261 1/3 + #262 0 (3/3) xác nhận, #263 chưa có driver / OUTAGE cửa 275 CÓ outage mới (gap 2.856,994 s)

Đợt 276 mở 11:35:51Z 11/12/2026 (18:35:51 +07); FREEZE ~13:35:51Z; hạn cứng 14:35:51Z. Boot lúc kiểm: **#263** (`uptime -s` = 11:30:26Z, btime epoch 1796988626, boot_id `1dedbcc6-6fa4-4524-b496-597a6d432450`, kernel 7.0.0-56-generic — kiểm trực tiếp 11:37:17Z + 11:37:34Z, khớp brief). Đánh số nối tiếp: reboot **#81** #261→#262 (09:07:30Z, parent (b)-275 phán THẬT), reboot **#82** #262→#263 (11:30:26Z, sau khi parent đóng 275; T2 chỉ báo sự kiện + btime/boot_id kiểm trực tiếp, parent phán THẬT/KHÔNG ở §14.2-276). #261 sống 7.242 s (1796980050 − 1796972808); #262 sống **8.576 s** (1796988626 − 1796980050). Nhịp reboot: #80→#81 2h00m42s; #81→#82 2h22m56s. Neo: aggregate 275 45.819 B, §14.2 (d)/(e)/(q) + §3; (q) parent-275 = 83. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock. Mọi phán dưới đây kiểm trực tiếp (`muse.db` + file trên đĩa), không phán theo lời lane khác.

## §1. (m) #261 = 1 FINAL; (m) #262 = 1 FINAL; (m) #263 = 0 QUAN SÁT

- **(m) #261 = 1 FINAL — triple run 274 là restart-event DUY NHẤT trên toàn bộ đời #261, kiểm trực tiếp bằng `muse.db`:**
  - Toàn bộ đời #261 [btime 1796972808 = 07:06:48Z, btime #262 1796980050 = 09:07:30Z): **24 event, eids 14913–14936 LIÊN TỤC** (14936−14913+1 = 24 ✓ — không-prune).
  - Restart-event trong đời #261: đúng 2 hàng — eid **14913** `requeued_after_restart` run `3616131d-350d-49b2-9db0-b6fde5995f67` (run 274) @07:07:28.685195Z (`daemon startup recovery`) + eid **14915** `reattached_after_restart` cùng run @07:07:28.847138Z (`execute turn already complete (model-output evidence)`), với eid 14914 `dispatched` @07:07:28.778360Z ở giữa. **Legs từ btime #261: 40,685 / 40,778 / 40,847 s** (khớp T2-275 từng số).
  - Event cuối đời #261: eid 14936 `succeeded` @08:45:34.120Z; không restart-event nào sau triple. Boot #261 ĐÃ CHẾT theo reboot #81 → bằng chứng đầy đủ → **FINAL = 1**.
- **(m) #262 = 1 FINAL — triple run 275 là restart-event DUY NHẤT trên toàn bộ đời #262, kiểm trực tiếp:**
  - Toàn bộ đời #262 [btime 1796980050 = 09:07:30Z, btime #263 1796988626 = 11:30:26Z): **22 event, eids 14937–14958 LIÊN TỤC** (14958−14937+1 = 22 ✓ — không-prune).
  - Triple: eid **14937** `requeued_after_restart`, run `b5bba3b2-fdd8-45fb-a694-88179e8f5c34` (run 275), @**09:08:13.128387Z** (`daemon startup recovery`); eid **14938** `dispatched` cùng run @09:08:13.233227Z (`scheduled`); eid **14939** `reattached_after_restart` cùng run @09:08:13.299237Z (`execute turn already complete (model-output evidence)`). **Legs từ btime #262: 43,128 / 43,233 / 43,299 s.**
  - **Run 275 terminal** (kiểm trực tiếp `scheduler.job_runs`): status `succeeded`, sched 1796978151 = 08:35:51Z, started_at_utc 1796980093 (= btime #262 + 43 s, viết lại — cùng mẫu requeue #259/#261, không dùng truy vấn alive-at-reboot theo `started_at_utc` để phủ nhận), worker_claimed_at_utc 1796986073 = 10:47:53Z, finished_at_utc 1796986081 = 10:48:01Z (event eid 14958 `succeeded` @10:48:01.201Z; cf-final 8 s khớp (h)-275), attempt 1, `worker_execution_timed_out=false`, `worker_history_agent_id` 4f751803 NON-NULL, worker af95de03.
  - Run 275 đang chạy xuyên reboot #81 (dispatched trên #261 eid 14930 @08:35:51.103Z, chưa xong lúc 09:07:30Z) — triple là bằng chứng trực tiếp. Không restart-event nào khác trong đời #262. Boot #262 ĐÃ CHẾT theo reboot #82 → **FINAL = 1**.
- **(m) #263 = 0 — QUAN SÁT, CHƯA FINAL (boot còn sống):**
  - Từ btime #263 (11:30:26Z) tới lúc kiểm: **5 event, eids 14959–14963 liên tục** — eid 14959 `reconciled` @11:35:38.195Z (312,195 s sau btime), 14960 `dispatched` + 14961 `succeeded` (run nhỏ b5f493f1), 14962 `reconciled` @11:35:51.015Z, 14963 `dispatched` run 276 `a8fcddf4-152e-4ce0-bd6f-6d41286e4730` @11:35:51.023Z. **0 restart-event** — không triple: run 275 đã xong 10:48:01Z, trước reboot #82, nên không có gì để requeue ở đầu #263 (cùng mẫu #260 = 0). Run 276 dispatched bình thường theo lịch (started/claimed 1796988951, attempt 1, đang chạy lúc kiểm).
  - Chưa tính vào n đợt này; T2-277 phán FINAL khi #263 chết (nếu giữ 0 thì n mẫu +1, tử giữ).
- **n (m) đề xuất: 140/171 → 141/172 (#261 = 1 FINAL) → 142/173 (#262 = 1 FINAL)** (parent quyết FINAL ở §14.2-276; #243 không mở lại).

## §2. ENOSPC #261 = 1/3 UNDETERMINED + #262 = 0 (3/3) XÁC NHẬN; #263 chưa có driver lúc kiểm

- **ENOSPC #261 = 1/3 UNDETERMINED — XÁC NHẬN, đọc lại trực tiếp `round275-t9/driver-261.out` (219 B, mtime 08:39:42.794Z) + `headroom-261-log.txt` (77 B, mtime 08:39:42.181Z):**
  - `driver-261 start 2026-12-11T08:39:36Z boot0=eab773e5-46cd-43d5-8a33-d06d45dcf8a5 mid_epoch=1796979876 close_epoch=1796980776` (boot0 = #261 ✓).
  - relaunch-275-261 @08:39:42Z: enospc=0 enospc-inotify=0 enospc-failed=0, headroom=30000 cap=30000 ceiling=64256. Không có dòng mid/close/done — driver chết theo reboot #81 (mid epoch 09:04:36Z rơi trong DECODE-275, defer đúng thiết kế rồi bị giết 09:07:30Z, theo T9-275 §5).
  - Boot #261 đã chết → 1/3 là FINAL về số điểm, nhãn **UNDETERMINED**, ngoài set (mẫu #255/#258). Khớp (e)-275 từng số.
- **ENOSPC #262 = 0 (3/3) — XÁC NHẬN ĐÃ ĐÓNG, đọc lại trực tiếp `round275-t9/driver-262.out` (436 B, mtime 10:32:41.559Z) + `headroom-262-log.txt` (223 B, mtime 10:32:41.510Z):**
  - `driver-262 start 2026-12-11T09:52:35Z boot0=8dabb4a4-c1ea-4f1c-9c21-fe72376ac974 mid_epoch=1796984255 close_epoch=1796985155` (boot0 = #262 ✓).
  - relaunch-275-262 @09:52:37Z, mid-275-262 @10:17:40Z, close-275-262 @10:32:41Z: cả ba enospc=0 enospc-inotify=0 enospc-failed=0, headroom 30000 cap 30000 ceiling 64256; `driver-262 done 10:32:41Z`. Cả 3 probe cùng boot 8dabb4a4 (#262) → **ĐÃ ĐÓNG, vào set nhóm 0**. Khớp (e)-275 từng số. #262 chết sau đó (11:30:26Z) không đổi kết quả 3/3.
- **ENOSPC #263 (boot mới): CHƯA CÓ DRIVER lúc kiểm 11:38:00Z** — `round276-t9/` chưa tồn tại (chỉ có `round276-p3/`, `round276-p4/`); find driver-263/headroom-263 trong round276-* = 0 kết quả; không driver-26x nào đang chạy (`ps`). Thuộc T9-276 tạo driver-263 khi gate CLEAR (giao (q)-275); T2-277 xác nhận 3/3 khi driver xong, hoặc phán theo quy tắc 0/3–1/3 nếu #263 chết trước. KHÔNG phán NO DATA bây giờ vì boot còn sống và đợt mới mở ~2 phút lúc kiểm.
- **Set ENOSPC hiện (neo (e)-275, không đổi đợt này):** #249/#251/#252/#253/#256/#260/#262 = 0 (3/3); #248/#255/#258/#261 UNDETERMINED ngoài set; #250/#254/#257/#259 NO DATA (0/3, FINAL) ngoài set; #263 đang chờ driver.

## §3. OUTAGE — cửa 275 CÓ outage mới (gap 2.856,994 s > ngưỡng 1.900 s)

- **Phương pháp:** quét `scheduler.events` bằng `muse.db` (CTE `hatch_cte_ev` + `lag()` theo `scheduler_event_id`, gap = giây giữa 2 event liên tiếp, cửa mở rộng ±3.600 s để bắt gap mép), ngưỡng gap **1.900 s** (neo (e)-275); liệt kê gap > 1.000 s để thấy nhịp heartbeat; chứng minh không-prune bằng eid LIÊN TIẾP.
- **Cửa 3h đợt 275 [08:35:51Z, 11:35:51Z): MỘT gap > 1.900 s.** **33 event, eids 14929–14961 LIÊN TỤC** (14961−14929+1 = 33 ✓). Gap vi phạm: `succeeded` run 275 eid **14958** @**10:48:01.201Z** → `reconciled` eid **14959** @**11:35:38.195Z** = **2.856,994 s** — cả hai đầu nằm trong cửa. Nhịp heartbeat thường lệ (reconciled ~:41:54/:45:34 và :11:54/:15:34 mỗi giờ, gap ~1.580/1.800 s) bị lỡ ít nhất một nhịp 11:11:54/11:15:34Z; reboot #82 (11:30:26Z) nằm trong gap, và event đầu tiên trên #263 chỉ xuất hiện 312,195 s sau btime (so với triple 40,685 s ở #261 / 43,128 s ở #262). Nguyên nhân khoảng lặng trước reboot CHƯA XÁC MINH ĐƯỢC từ dữ kiện T2 có (journal volatile) — nhưng theo quy tắc ngưỡng đứng, gap > 1.900 s trong cửa tính outage bất kể nguyên nhân.
- **Đề xuất: OUTAGE MỚI #33 (parent đánh số FINAL), tổng 32 → 33.** Gap max toàn cục GIỮ **10.206,039 s** (#27) — gap này (2.856,994 s) nhỏ hơn.
- Các gap > 1.000 s còn lại trong cửa mở rộng (đều < 1.900 s, nhịp heartbeat bình thường): 1.800,117 s (14948 @09:45:34.095Z → 14949 @10:15:34.212Z), 1.579,923 s (14942 → 14943), 1.579,505 s (14951 → 14952), 1.359,009 s (14936 @08:45:34.120Z → 14937 triple @09:08:13.128Z — chứa reboot #81, dưới ngưỡng). (Gap 1.799,857 s 14924→14925 thuộc cửa 274, đã phán ở T2-275.) Event đầu cửa: `reconciled` eid 14929 @08:35:51.062Z → `dispatched` run 275 eid 14930 @08:35:51.103Z. Gap mép cuối cửa: eid 14961 @11:35:38.331Z → eid 14962 @11:35:51.015Z = 12,684 s.
- **Ngoài phạm vi (chỉ ghi nhận, KHÔNG phán — thuộc T2-277):** OUTAGE cửa 276 [11:35:51Z, 14:35:51Z).

## §4. Chuỗi / set — đề xuất cho parent (§14.2-276)

- **(m): n 140/171 → 142/173** (đề xuất; #261 = 1 FINAL + #262 = 1 FINAL; #263 = 0 quan sát chưa FINAL, không tính — nếu FINAL giữ 0 ở đợt sau thì 142/174).
- **ENOSPC:** #261 = 1/3 UNDETERMINED xác nhận (ngoài set); #262 = 0 (3/3) xác nhận ĐÃ ĐÓNG; #263 chưa có driver lúc kiểm (T9-276 tạo). Set: #249/#251/#252/#253/#256/#260/#262 = 0 (3/3); #248/#255/#258/#261 UNDETERMINED; #250/#254/#257/#259 NO DATA ngoài set.
- **OUTAGE: tổng 32 → 33** (đề xuất #33 mới, cửa 275 gap 2.856,994 s); gap max toàn cục GIỮ 10.206,039 s (#27).
- **Reboot #82** (#262→#263, 11:30:26Z): T2 báo sự kiện + btime/boot_id kiểm trực tiếp; parent phán THẬT/KHÔNG.
- **(m) #243:** không mở lại.

## §5. F mới + kỷ luật ghi file

- **F-276-T2-n: 0 F mới từ T2-276.**
- **Gate W1/DECODE — kiểm NGAY TRƯỚC khi ghi LIMITS, với `|| exit 1` thật sự trong cùng lệnh ghi** (bài học F-274-T9-1/F-274-P3-1): lúc ghi, `repo-1/W1-ACTIVE` + `repo-1/DECODE-MEASURING` + `hidden_files/W1-ACTIVE` + `hidden_files/DECODE-MEASURING` vắng, không marker nào trong `round276-*` (kiểm 11:38:00Z + ngay trước khi ghi); `ps` không có driver-26x/audio-probe nào đang chạy. LIMITS viết TRỰC TIẾP sang docs/, KHÔNG nháp /tmp (bài học WIPE). Kiểm lại sau khi ghi — xem báo cáo nộp (md5/size/mtime cuối).
- **Ghi nhận (không phải F):** event đầu tiên trên #263 chậm bất thường (312,195 s sau btime) và heartbeat 11:11:54/11:15:34Z bị lỡ trước reboot #82 — cùng nằm trong gap outage §3; T2 không có dữ kiện nguyên nhân, để parent/T9 đối chiếu daemon log nếu cần.

## §6. Nguồn + giờ UTC (mọi giờ trong file là UTC trừ khi ghi rõ +07)

- `scheduler.events` qua `muse.db` (đã đọc `/opt/muse/skills/muse_db/references/schema.md` + bảng `scheduler.events`/`scheduler.job_runs` + `querying.md` trước khi truy vấn): restart-event [1796972808, 1796988626) (4 hàng: 14913/14915/14937/14939); count/min/max eid đời #261 (24 event, 14913–14936) + đời #262 (22 event, 14937–14958); liệt kê đủ eids 14913–14958; event từ btime #263 (5 event, 14959–14963); `job_runs` sched 1796978151 + 1796988951 (run 275 succeeded/started viết lại 1796980093/claimed 1796986073/finished 1796986081; run 276 running); quét gap CTE + `lag()` cửa 275 [1796978151, 1796988951) mở rộng ±3.600 s (gap > 1.000 s: 6 hàng, max trong cửa 2.856,994 s; ngưỡng 1.900 s: 1 hàng trong cửa); count/min/max eid cửa 275 (33 event, 14929–14961). Truy vấn 11:37–11:38Z 11/12/2026.
- Đĩa: `round275-t9/driver-261.out` (219 B, mtime 08:39:42.794Z) + `headroom-261-log.txt` (77 B, mtime 08:39:42.181Z) + `driver-262.out` (436 B, mtime 10:32:41.559Z) + `headroom-262-log.txt` (223 B, mtime 10:32:41.510Z) đọc lại trực tiếp; `round276-t9/` chưa tồn tại, find driver-263/headroom-263 trong round276-* = 0 (kiểm 11:38:00Z); `uptime -s` + boot_id (11:37:17Z + 11:37:34Z: #263, btime 11:30:26Z, 1dedbcc6…); `uname -r` = 7.0.0-56-generic.
- Neo: `docs/PHASE9_ROUND275_LIMITS.md` (45.819 B, §3 + §14.2 (d)/(e)/(q)); `docs/PHASE9_ROUND275_T2_LIMITS.md`; `docs/PHASE9_ROUND275_T9_LIMITS.md` §5; `paths-loop/phase9-round275-t2.txt` (định dạng NUL-delimited, 2 entry).
- Tính toán legs/gap/đời boot bằng epoch − btime, làm tròn 3 chữ số; epoch→UTC xác minh bằng `date -d @...` + python cho btime #261/#262/#263 + claimed/finished run 275.
- Gate-check `|| exit 1` ngay trước khi viết (CLEAR); kiểm lại sau khi ghi — xem báo cáo nộp. **.done tạo SAU lần sửa LIMITS cuối** (bài học (p)(2)-272).

Batch stage / Tổng batch: T2-276 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
