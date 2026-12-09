# PHASE9 ROUND 247 — T7 LIMITS (CA / OUTAGE)

Đợt 247 — đợt thứ 55 thực chạy theo hướng mới (mở lượt cron 09:35:51 +07 07/12/2026,
run fa6949e4, trên boot #205; không có reboot mới từ #205).
Boot hiện tại #205 (btime 1796600721 = 23:45:21Z 06/12, boot_id `27c587da-…` — T7 xác minh
trực tiếp từ /proc/uptime + /proc/sys/kernel/random/boot_id + /proc/stat btime;
uptime ~11.015 s lúc snapshot 02:47Z).
Nguồn: muse.db đọc tươi 02:40Z – 02:47Z 07/12/2026 (job_runs / scheduler.events / jobs /
terminal_signals / subagent_spawns / agents) + kiểm lại run mở đợt + boot lúc 03:28Z
sau khi chờ gate DECODE.
Phương pháp kế thừa appendix246.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round247-t7/appendix247.py`
(159 check, 0 FAIL) + `appendix247.txt`.

## §1. Verdict — CA #78 KHÔNG TÍNH (parent đã phán; T7 ghi nhận); CA #79 CHƯA PHÁN; OUTAGE KHÔNG MỚI

- **CA #78 = run d93170b1 SUCCEEDED cf 7 s → KHÔNG TÍNH (NHẠY) — parent ĐÃ PHÁN ở §14.2-246;
  T7-247 chỉ GHI NHẬN formal (không phán lại).** Chuỗi nhạy **1 → 2**; chuỗi SUCCEEDED
  **1 → 2**; họ CA **GIỮ 54 = 29S/17T/8F** (#77 + #78 đều KHÔNG TÍNH — không thêm dòng).
  F-218 trường hợp thứ 32; (c2) trường hợp thứ 9. Parent quyết ở §14.2-246.
- **CA #79 = run fa6949e4 (run này) — CHƯA PHÁN** (đang chạy; dispatched đúng giờ
  +0,132 s; 12 luồng đợt 247 đã spawn @02:40:07Z; T7-248 phán khi run kết thúc).
- **OUTAGE: KHÔNG CÓ MỚI trong cửa sổ đợt 246 ĐẦY ĐỦ.** Gap max **1.799,196 s**
  < ngưỡng 1.900 s; SQL lag() độc lập 1.799,195582 s — KHỚP l2f.
  Tổng outage **GIỮ 21**. HB **6/6 đúng giờ**, FP **3/3 đúng giờ**, DR **0/3 slot** —
  cửa sổ **KHÔNG LÀNH** (DR 0/3); chuỗi slot-lành **0 → 0**.
  Lũy kế HB 951 → 957, DR 482 → 482.
- **(m) thô:** #205 **64,553 / 64,753 / 64,855 ms** (btime nguyên /proc/stat — **CHẬM NHẤT
  TỪ TRƯỚC TỚI NAY**; run d93170b1 ĐÃ FINISHED → FINAL-eligible, T2-247 chốt FINAL);
  #203 **46,051 / 46,100 / 46,140 ms** → T2-247; #204 **RỖNG**; #206 **chưa có**
  (không reboot mới). n (m): 102/119 sau (m)-246.
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-247 đang làm việc trên POSTBOOT #205 — round247-t56/ có file).
- **F-218: tổng 31 → 32** (case #32 = d93170b1); **chuỗi 11 → 12**;
  **(c2) 8 → 9** (#9 = d93170b1 cf 7 s — trường hợp (c2) đầu tiên kể từ 3568b51d #8).
- **F-219: luật "<" THẮNG** (eede250a ở đúng biên max−604800 KHÔNG BỊ PRUNE) —
  **20–4 → 20–5**; mô hình cửa sổ "min = max − 604800" **KHÔI PHỤC** (span 604.800 s).
- **Gate T7-247: 0 vi phạm W1/DECODE của T7** (1 cửa DECODE mở 02:48Z–03:28Z
  (~40 phút) trong lúc T7 làm việc — T7 CHỜ đến khi marker gỡ mới ghi; xem §11).
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #78 — run d93170b1 SUCCEEDED, cf-cuối 7 s → KHÔNG TÍNH (NHẠY) — GHI NHẬN FORMAL

- Run d93170b1: rid `d93170b1-17f8-4b60-93d7-f07140f7da9d`; sched 1796600151 =
  23:35:51Z 06/12 (cron 06:35:51 +07 07/12 — run mở đợt 246); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `d5121c69-cf78-4831-a8cf-0fd15d69c450` (parent agent — worker của lượt mở đợt 246) →
  worker HIỆN TẠI `0256e5ba-dc51-486a-be72-a7e7c5f1e47d` (xem dưới — worker ĐỔI
  KHÔNG có event requeue); gen lúc dispatch `cron_boot_90164a9344eb45` (boot #204) →
  gen HIỆN TẠI `cron_boot_d61930a3922049` (boot #205 — gen BỊ VIẾT LẠI sau requeue #205,
  KHÔNG đổi thêm sau đó).
- finished 1796609404 = **02:10:04Z 07/12** (date -u -d @1796609404 — xem §12) —
  claimed-cuối 1796609397 = 02:09:57Z — 7 s TRƯỚC finished.
  **cf-cuối = 7 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
- Dispatch đúng giờ: dispatched eid 13815 @1796600151.040 = sched +0,040 s.
  Requeue sau reboot #205: eid 13822 @1796600785.553 = btime #205 + 64,553 s;
  dispatched eid 13823 @+64,753 s; reattached eid 13824 @+64,855 s.
  **Run bị requeue 1 lần trong đợt 246** (sau #205 — giống các đợt trước).
  Succeeded event eid 13843 @finished + 0,855 s.
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796609404**
  (= finished + 0 s; producer 0256e5ba, gen d61930a3922049 — worker MỚI sau đổi)
  — worker mới sống đến cuối và gửi thông báo SUCCEEDED cho main agent. result_summary
  TỒN TẠI (831 ký tự) — TRUNG THỰC, không narrative giả (xem dưới). error_text NULL.
- **Đã viết-lại:** claimed-cuối 1796609397 ≠ dispatch 1796600151, ≠ requeue #205
  1796600785 — claimed được viết lại về cuối (finished − 7 s). Không có event nào tại claimed
  (event gần nhất: succeeded HB eid 13842 @−1.462,881 s; succeeded d93170b1 eid 13843
  @+7,855 s) → **trường hợp viết-lại-không-event thứ 32 (F-218)** — xem §8.
  **TRONG mẫu (c2)** 5..9 s (7 s — trường hợp (c2) thứ 9, xem §8).
- **NHẠY:** viết-lại thì cf = 7 s (KHÔNG TÍNH); không viết-lại thì cf = 9.253 s
  (sched) / 9.252,960 s (dispatch) — cả hai ≥ 60 (TÍNH). Verdict đổi chiều theo viết-lại.
  Chuỗi nhạy đếm các verdict nhạy LIÊN TIẾP: **1 → 2** (tại #78) — KHỚP §14.2-246.
- **SUCCEEDED chain 1 → 2** (CA #77 SUCCEEDED nối 1; CA #78 SUCCEEDED nối 2) —
  KHỚP §14.2-246.
- Họ CA **GIỮ 54 = 29S/17T/8F** (CA #77 + #78 đều KHÔNG TÍNH — không thêm dòng).
  Parent quyết ở §14.2-246.
- Worker gốc d5121c69 spawn **13 lần** — 12 luồng đợt 246 @1796600397 (sid 2571–2582) +
  spawn thứ 13 @1796608226 (01:50:26Z, sid 2583, child a69ea5b9 — khớp T10-246 closer;
  T7-246 kiểm lúc ~23:52Z chỉ thấy 12 vì spawn thứ 13 xảy ra sau đó; kiểm độc lập
  `agent.subagent_spawns`).
  Worker mới 0256e5ba spawn **0 lần**.
  **LƯU Ý attribution:** spawn thứ 13 (T10-246) ghi dưới parent d5121c69 (worker GỐC) DÙ
  worker_agent_id của run đã đổi sang 0256e5ba trước khi run kết thúc — attribution spawn
  GIỮ worker gốc (giống T10-245/T10-244).
  **HIỆN TƯỢNG MỚI — worker đổi KHÔNG có event:** không có event nào cho d93170b1 sau
  eid 13824 (reattached #205) ngoài succeeded eid 13843; worker_agent_id hiện tại =
  0256e5ba; gen VẪN d61930a3922049 (boot #205, KHÔNG đổi); không có reboot nào giữa
  13824 và finished (boot #205 ổn định). KHÁC requeue #203 của 661f01ed (worker đổi
  CÓ event requeue/dispatched/reattached). T7 ghi nhận như quan sát, không suy diễn cơ chế
  — parent/T1 quyết có phải cơ chế giao-nhận kết quả (resolution worker) không;
  không ảnh hưởng verdict CA (cf tính từ claimed/finished, không phụ thuộc worker).
  **LƯU Ý MỚI (created_at):** worker mới 0256e5ba có `created_at` = 1796609397
  (= claimed-cuối của d93170b1, KHÔNG phải giờ requeue #205); worker mới f29bf0d4
  của 661f01ed cũng có `created_at` = claimed-cuối, worker mới 1cef24ca của 8ca661ca
  cũng vậy — mẫu LẶP LẠI LẦN 3: created_at của worker sau đổi = claimed-cuối của run,
  không phải giờ requeue; T7 ghi nhận như quan sát, không suy diễn cơ chế.
  Worker gốc d5121c69: `created_at` = 1796600151 (= sched); status shutdown.
  Parent quyết ở §14.2-246.

## §3. Run fa6949e4 (run này) — đang chạy; CA #79 cho T7-248

- Run fa6949e4: rid `fa6949e4-753a-4761-b170-ba59e88d5adb`; sched 1796610951 =
  02:35:51Z 07/12 (cron 09:35:51 +07 07/12 — run mở đợt 247); status **running**
  (chưa finished — chưa phán CA; kiểm lại lúc 03:28Z sau khi chờ gate: VẪN running,
  finished NULL, claimed = started = sched, worker không đổi); attempt 1;
  worker `ecc5889f-8a8a-47e8-a4bc-8d4217460440` (parent agent — worker của lượt mở đợt 247);
  gen `cron_boot_d61930a3922049` (boot #205 — CÙNG gen với d93170b1 sau requeue #205).
- Dispatch đúng giờ: dispatched eid 13848 @1796610951.132 = sched +0,132 s
  (chậm hơn thường lệ +0,04–0,07 s nhưng vẫn đúng giờ).
  Chưa có requeue nào (không có reboot từ #205).
  started_at_utc = sched (KHÔNG bị viết-lại); claimed VẪN = sched (chưa viết-lại).
- Worker ecc5889f spawn **12 lần** @1796611207 (02:40:07Z, +256 s sau sched) — 12 luồng
  đợt 247 (sid 2585–2596; gồm 240af656 = T7-247, sid 2592; kiểm độc lập
  `agent.subagent_spawns`; khớp 8+ thư mục `round247-*` lúc 02:44Z: p1/p2/p2-postfix/
  p3/p4/t01/t2/t4/t56/t8/t9 — các luồng còn lại chưa tạo thư mục hoặc làm việc
  không qua thư mục).
- Terminal signal CHƯA CÓ (run đang chạy) — T7-248 kiểm lại.
  result_summary NULL (run đang chạy).
  **CA #79 = run fa6949e4.**
- KHÔNG có lượt cron nào khác giữa đợt 246 mở (06:35 +07) và đợt 247 mở (09:35 +07)
  — 2 run duy nhất trong khoảng là d93170b1 + fa6949e4 (query job_runs sched trong
  [1796600151, 1796610951] = 2 hàng).

## §4. Cửa sổ CA 7 ngày — 56 run; chuỗi A 10 dòng (3S/5T/2F, tổng 8.813)

- Cửa sổ định nghĩa [max−604800, max] = [1796006151, 1796610951] (max = sched
  run fa6949e4, đang chạy). **56 run** (was 55 — +1 vào (fa6949e4), 0 prune, net +1;
  d93170b1 cập nhật finished/claimed/status; 268 vẫn chưa tạo). Span max−min =
  **604.800 s (KHÔI PHỤC)** — mô hình "min = max − 604.800" ĐÚNG trở lại đợt này
  (đợt 246 VỠ với span 594.000 s; xem §9).
- Min eede250a (1796006151) — ở ĐÚNG max−604800, VẪN CÓ HÀNG (xem §9).
  Run 268 (sched 1796416551) VẪN KHÔNG CÓ HÀNG job_runs (xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **10 dòng, 3S/5T/2F, tổng 8.813**
  (GIỮ — eede250a cf 6 + d93170b1 cf 7 + fa6949e4 chưa có cf, đều không thuộc A).
  AX (gồm cancelled): 11 dòng, tổng 9.945 (GIỮ).
  Sub-60 (không cancelled): **23 run, tổng 248** (was 22 / 241 — +1 run +7 (d93170b1 cf 7,
  trước đó đang chạy chưa có cf)).
  Tổng cf toàn cửa sổ: **10.193** (= 8.813 + 248 + 1.132; chuyển: 10.186 + 7).
- Flag: theo dispatch **1 run** (8ca661ca +110,971 — KHÔNG ĐỔI, vẫn là flag-by-dispatch
  DUY NHẤT); theo sched **4 run** (c3b94057 +104; 76b53138 +145; 2b7decfc +457;
  8ca661ca +111 — KHÔNG ĐỔI). Min eede250a KHÔNG flag theo cả 2 cách (+31,963/+32).
  d93170b1 KHÔNG flag (−1.554,040/−1.554); fa6949e4 KHÔNG flag (−10.800,132/−10.800).

## §5. Phantom 21 + run 268 VẪN KHÔNG CÓ HÀNG + eede250a KHÔNG BỊ PRUNE

- Phantom (claimed null): **21** = GIỮ NGUYÊN (tập hợp giống hệt đợt 246).
  Tập hợp cũ 15 run 241–258 + 265/266/267 + 356a3fa1/add274a7/99f456df (claimed
  BỊ XÓA về NULL đợt 246, vẫn NULL — không backfill) GIỮ NGUYÊN.
- **Claimed wipe KHÔNG tiến triển thêm:** claimed của 356a3fa1/add274a7/99f456df VẪN
  NULL (kiểm trực tiếp job_runs theo run_id lúc ~02:45Z); started_at VẪN NULL;
  finished KHÔNG ĐỔI. Không có backfill ngược. T7 ghi nhận như quan sát,
  không suy diễn cơ chế — parent/T1 quyết có phải cơ chế dọn dẹp claimed cũ không.
  Không ảnh hưởng verdict CA (3 run có cf 0, không thuộc chuỗi A).
- Phantom mới: 265/266/267 (9b388b86 / 7fc40a80 / e0a643e7 — không worker,
  không dispatch/claim). Run 266 finished muộn +1.056 s (phantom viết muộn —
  giống 253/255/257 +358/+360 s). Run 265/267 finished = sched (+0 s).
- Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm
  số CA.
- **Run 268 (sched 1796416551 = 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG
  job_runs** — query job_runs theo scheduled_for_utc=1796416551 = 0 hàng (đọc tươi
  02:45Z); không có event nào trong slot 20:35:51Z 04/12 (nằm trong gap #25 đợt 232,
  17:35:51Z → 23:41:41Z); scheduler chết trong slot nên KHÔNG TẠO hàng, và không backfill
  sau khi hồi sinh. Kết luận: **hàng 268 KHÔNG BAO GIỜ được tạo** (khác phantom —
  phantom CÓ hàng); không thể khôi phục từ DB; parent/T10 ghi nhận (parent ghi nhận ở (l)-242).
  Run 268 KHÔNG đếm là phantom, không chiếm số CA.
- **eede250a KHÔNG BỊ PRUNE:** query job_runs theo run_id LIKE = 1 hàng (timeout,
  sched 1796006151 = max−604800 CHÍNH XÁC) — xem §9 (F-219 THẮNG).
  a8d80553 VẪN 0 hàng — prune đợt 241 đứng.

## §6. OUTAGE — KHÔNG CÓ MỚI trong cửa sổ đợt 246 ĐẦY ĐỦ (gap max 1.799,196 s)

- Cửa sổ = dispatch d93170b1 (23:35:51Z 06/12) → dispatch fa6949e4 (02:35:51Z 07/12).
  **34 event, 13 nhóm, 12 gap last-to-first** — nguồn `scheduler.events`
  (eid 13815–13848, LIÊN TỤC, timestamp monotonic — đọc tươi).
  KHÔNG dùng `runtime.events` cho OUTAGE (eid 54k+, toàn message.internal;
  lag max của bảng đó KHÔNG được trích — xem §12 đợt 246).
- 12 gap (giây): 362,999 / 220,799 / 50,308 / 1.748,204 / 1.580,118 / 219,591 /
  **1.799,196** / 1.579,802 / 219,675 / 1.470,736 / 329,222 / 1.216,929.
  **Max = 1.799,196 s < ngưỡng 1.900 s** → **KHÔNG CÓ OUTAGE MỚI**.
  Span cửa sổ 10.800,092 s.
  Kiểm chéo bằng SQL lag() trên scheduler.events: **1.799,195582 s, n_gaps 34 — KHỚP l2f**.
- OUTAGE #21 (gap 10.647,766 s, 20:38:08Z → 23:35:36Z) thuộc cửa sổ đợt 245 ĐẦY ĐỦ —
  **KHÔNG đếm lại** đợt này (kết thúc 23:35:36Z, TRƯỚC khi cửa sổ 246 mở 23:35:51Z).
  Tổng outage **GIỮ 21**.
- Gap 1.799,196 s (HB 00:50:50Z → HB 01:20:50Z): nhịp danh nghĩa HB 30 phút —
  KHÔNG phải outage (dưới ngưỡng 100,804 s). Gap 1.748,204 s (requeue #205 23:46:25Z
  → HB 00:20:50Z): khoảng yên sau requeue — KHÔNG phải outage. Gap 1.470,736 s
  (HB 01:50:50Z → succeeded d93170b1 02:10:04Z): khoảng yên trước khi run kết thúc —
  KHÔNG phải outage.
- Slot health cửa sổ đợt 246: HB **6/6 đúng giờ** (finished = sched − 316 s, trừ
  slot đầu −315 s: slot 23:50:50, 00:20:50, 00:50:50, 01:20:50, 01:50:50, 02:20:50Z)
  **+ 0 trễ + 0 mất**; FP **3/3 đúng giờ** (FP-06/07/08; finished = sched)
  **+ 0 trễ + 0 mất**; DR **0/3 slot** (00:00/01:00/02:00Z — DR VẪN TẮT).
  Cửa sổ **KHÔNG LÀNH** (DR 0/3 — tiền lệ đợt 233: cùng hồ sơ HB 6/6 + DR 0/3 +
  FP 3/3, cũng KHÔNG LÀNH); chuỗi slot-lành **0 → 0**.
  Lũy kế HB 951 → 957, DR 482 → 482.

## §7. (m) thô — #205 (FINAL-eligible) + #203 (cho T2-247) + #204 (RỖNG) + #206 (chưa có)

- **#205: 64,553 / 64,753 / 64,855 ms** (btime NGUYÊN /proc/stat 1796600721 = 23:45:21Z;
  requeue eid 13822 / dispatched eid 13823 / reattached eid 13824 — run d93170b1
  ĐÃ FINISHED SUCCEEDED → **FINAL-eligible, T2-247 chốt FINAL**; KHỚP số (m) #205 THÔ
  ở §14.2-246 (m)). **CHẬM NHẤT TỪ TRƯỚC TỚI NAY** (vượt #202 61,650 ms).
  Biến thể btime phân số 1796600721,262: ~64,291 / ~64,491 / ~64,593 ms (T7-246 dùng;
  chênh 262 ms; parent CHỌN btime nguyên ở §14.2-246 (m) — T7 giao cả hai, dùng số
  nguyên làm chuẩn).
- **#203: 46,051 / 46,100 / 46,140 ms** (requeue eid 13796 / dispatched eid 13797 /
  reattached eid 13798 — run 661f01ed ĐÃ FINISHED → FINAL-eligible; T2-247 chốt FINAL;
  KHỚP §14.2-245 (m) + (m)-246).
- **#204: RỖNG** — không có requeue nào trong [1796599715, 1796600315] (xác định đợt 246);
  T2-247 chốt FINAL #204 = RỖNG.
- **#206: CHƯA CÓ** — không có reboot nào từ #205 (boot_id 27c587da ổn định từ
  23:45:21Z 06/12 đến lúc T7 nộp cờ); không có leg mới trong đợt 247 tính đến lúc nộp cờ.
- Ledger requeue: **12 event** (11 cũ + eid 13822 #205 — MỚI; eid 13822 chờ T2-247
  ghi khi FINAL); không có event nào cho #198, #201, #204, #206.
  n (m): 102/119 sau (m)-246 (parent chấp nhận FINAL #202 = 1); T2-247 quyết #203/#204/#205
  — T7 chỉ giao số thô + tính FINAL-eligible.
- Boot sống: #203 sống 13.552 s; #204 sống 1.006 s (ngắn thứ 2, sau #198 917 s);
  #205 uptime ~11.015 s lúc snapshot 02:47Z (đang sống).
  Reboot #203→#204 lần 23 + #204→#205 lần 24 — KHÔNG lên kế hoạch; số thứ tự T01-246
  xác nhận từ chuỗi survey (T7 chỉ xác minh btime + boot_id trực tiếp).

## §8. F-218 — tổng 31 → 32; chuỗi 11 → 12; (c2) 8 → 9

- F-218: tổng trường hợp viết-lại-không-event **31 → 32** (case #32 = d93170b1 —
  claimed-cuối 1796609397 không có event nào; event gần nhất: succeeded HB eid 13842
  @−1.462,881 s, succeeded d93170b1 eid 13843 @+7,855 s); chuỗi liên tiếp **11 → 12**.
- (c2): **8 → 9** — d93170b1 cf 7 s LÀ trường hợp (c2) thứ 9 (claimed = finished − 7 s,
  trong khoảng 5..9 s); trường hợp (c2) ĐẦU TIÊN kể từ 3568b51d (#8, đợt 244);
  661f01ed cf 11 s + 01f9f23f cf 4 s đợt 246 đều NGOÀI (c2).
  9 trường hợp (c2): c2d2b185 −8; 917d0ef6 −7; 4b8f96db −8; fd0e55a1 −6; 7b70952e −9;
  e3573788 −7; 73f196fd −5; 3568b51d −8; d93170b1 −7 (MỚI).
  Khoảng (c2) GIỮ 5..9 s (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự mở rộng —
  fail-closed; 91a1de22 sub-5 VẪN NGOÀI (c2); 01f9f23f sub-5 VẪN NGOÀI (c2)).
- Run fa6949e4 chưa có claimed-cuối (đang chạy) — KHÔNG phải trường hợp F-218/(c2)
  lúc này; T7-248 kiểm lại khi run kết thúc.
- Run 264 VẪN không phải trường hợp (claimed = dispatch; dispatched event eid 13256
  @claimed+0,066 s TỒN TẠI).

## §9. F-219 — eede250a Ở ĐÚNG BIÊN KHÔNG BỊ PRUNE; luật "<" THẮNG; mô hình min KHÔI PHỤC

- **eede250a (sched 1796006151 = max−604800 CHÍNH XÁC) KHÔNG BỊ PRUNE** — 1 hàng
  job_runs lúc kiểm lại ~02:45Z 07/12. Prune KHÔNG xảy ra khi run rơi xuống ĐÚNG biên
  đợt này — luật "<" (giữ run ở đúng biên) **THẮNG** lần thứ 5.
  Chuỗi F-219: **20–4 → 20–5 (25 đợt)** — thắng lại sau 1 lần thua đợt 246 (69c6ca43
  ở đúng biên BỊ PRUNE); lần thắng trước là đợt 245.
- Mô hình cửa sổ "min = max − 604800" **KHÔI PHỤC đợt này**: span thực = **604.800 s**
  (min hiện tại eede250a 1796006151 = max − 604.800, đúng biên; đợt 246 VỠ với
  span 594.000 s). T7 ghi nhận như quan sát; T1-247 quyết có đổi định nghĩa cửa sổ không.
- Dữ liệu hỗ trợ: vcut 56 run; HB 7 ngày 222 hàng (was 219 — −3 prune-muộn + 6 mới;
  xem §6 + §12; GROUP BY sched trong cửa sổ mới = 0 hàng trùng);
  DR run 30 trong cửa sổ mới (was 31, −1), sched max 1796119200, min 1795996800;
  scheduler.events 1.395 hàng, min_eid 12.457 (was 12.435, +22), max_eid 13.851
  (was 13.824, +27); net +5 = −22 prune đầu thấp + 27 mới. Terminal signals 31 hàng
  (was 30; +1 mới — signal d93170b1 @1796609404 — −0 prune), max ts 1796609404.

## §10. DR — VẪN TẮT; T56-247 đang làm việc trên POSTBOOT #205

- deterministic-doctor: `enabled=false`, `next_run_at_utc` 1796288400 (đã quá hạn),
  `last_run`/`last_success` 1796119200 — KHÔNG ĐỔI (đọc tươi jobs).
- T56-247: `round247-t56/` CÓ FILE lúc T7 kiểm (~02:45Z) — nohup-205.log,
  poll1-runner-205.log/.sh, replay-watch-247.log/.sh, t5/t56-postboot-poll0-27c587da.log
  — T56 đang làm việc trên POSTBOOT #205 (boot_id 27c587da); T7 chỉ ghi nhận,
  không phán thay T56.
- DR run 30 trong cửa sổ 7 ngày mới (was 31, −1), sched max 1796119200, min 1795996800;
  DR slot 0/3 trong cửa sổ đợt 246; lũy kế DR 482 → 482.
- DR VẪN TẮT — parent/T5 quyết có bật lại không.

## §11. Gate W1/DECODE — T7-247: 0 vi phạm của T7 (1 cửa DECODE, T7 CHỜ ~40 phút)

- Marker `DECODE-MEASURING` xuất hiện 02:48Z (hidden_files, mtime 02:51Z — T4-247 đo;
  round247-t4 hoạt động 02:43–02:48Z). T7 CHỜ, kiểm mỗi ~5 phút: 02:53Z / 02:55Z /
  02:59Z / 03:04Z / 03:09Z / 03:14Z / 03:18Z / 03:23Z BỊ CHẶN, **03:28:19Z SẠCH**
  (~40 phút chờ — giống tiền lệ đợt 246 chờ ~40 phút). Mọi lần ghi từ đó kiểm 8+ marker
  trong CÙNG lệnh exec (abort nếu có marker).
- 8+ marker: repo `W1-ACTIVE`; repo `DECODE-MEASURING`; repo docs `W1-ACTIVE`;
  repo docs `DECODE-MEASURING`; hidden `W1-ACTIVE`; hidden `DECODE-MEASURING`;
  `round247-*/W1-ACTIVE`; `round247-*/DECODE-MEASURING`.
- W1: 0 cửa quan sát được trong lúc T7 làm việc (không có cửa W1 nào mở).
- T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán (chuỗi DECODE do parent giữ).
- Các lần ghi của T7 sau khi gate sạch: appendix247.py (sửa S3-over-1600 + chunk 4),
  appendix247.txt (chạy appendix), LIMITS.md (3 chunk), .done, paths —
  tất cả đều kiểm gate trong cùng lệnh.

## §12. Sự kiện ngoại lệ — 2 lỗi của T7 (đã sửa) + đổi worker không event + HB prune muộn

1. **T7 tự đính chính biên cửa sổ:** ban đầu tính nhầm biên dưới = 1796016151 (sai
   −10.000 s) và kết luận eede250a "ngoài cửa sổ, có thể bị prune"; kiểm trực tiếp
   job_runs theo run_id LIKE cho thấy eede250a VẪN CÓ HÀNG và biên đúng =
   1796610951 − 604.800 = 1796006151 = đúng sched eede250a. Cửa sổ đúng: 56 run
   [1796006151, 1796610951], span 604.800 s; F-219 đổi từ "không có test" thành
   "<" THẮNG (20–4 → 20–5). Đã sửa TRƯỚC khi viết LIMITS. Bài học: biên cửa sổ
   phải kiểm bằng truy vấn trực tiếp hàng ở biên, không tin phép trừ nhẩm; mọi kết
   luận prune phải có query run_id LIKE = 0 hàng làm chứng.
2. **T7 tự đính chính giờ finished d93170b1:** tính nhẩm bằng tay ra 02:03:24Z (SAI
   6m40s); đúng là **02:10:04Z** (date -u -d @1796609404 kiểm trực tiếp). Mọi mốc giờ
   trong LIMITS này đều qua date -u -d @<epoch>, không tính nhẩm (bài học đợt 246:
   20:20 vs 20:40).
3. **S3-over-1600:** ban đầu ghi 3 gap > 1.600 s — SAI (gap 1.580,118 < 1.600); đúng là
   2 gap (1.748,204 / 1.799,196). Đã sửa check thành ==2 TRƯỚC khi chạy appendix
   chính thức (chạy thử cho 142 PASS / 1 FAIL, đã sửa, chạy lại 159 PASS / 0 FAIL).
4. **Đổi worker không event** (d93170b1) — xem §2.
5. **HB prune muộn:** 3 hàng cuối cửa sổ cũ bị prune SAU khi T7-246 đếm (219 lúc ~23:40Z
   → 216 khi đếm lại cùng cửa sổ lúc ~02:45Z) — prune tiếp tục chạy sau khi biên dịch,
   không chỉ trong vài phút đầu; số đếm 7 ngày phụ thuộc thời điểm đếm (xem §6).
6. **Kiểm lại sau khi chờ gate (~03:28Z):** run fa6949e4 VẪN running (finished NULL,
   claimed = started = sched, worker ecc5889f KHÔNG đổi) — kết luận "CHƯA PHÁN" vẫn đúng;
   boot VẪN #205 (boot_id 27c587da) — không có reboot mới trong lúc chờ; T01-247 đã
   nộp LIMITS (PHASE9_ROUND247_T01_LIMITS.md + .done tồn tại lúc 03:28Z).
7. **Session T7-247 bắt đầu trên boot #205** (không sống qua reboot — khác T7-246 sống
   qua reboot #204→#205).

## §13. Ghi chú + nguồn

- Nguồn: §14.2-246 parent (agg 115.686 B / `6da42b56`, 313 dòng, đợt sạch #29,
  parent-246 = 27); GAP §174 (T01-247 thêm 02:43Z); agg-245 ổn định 111.389 B /
  `7fd5fc35`, 278 dòng; GAP 1.873.975 B / `4c052e57`, 181 section.
- Số liệu đợt 247 chờ T10-247 tổng hợp; T7 chỉ phán CA/OUTAGE/(m)-thô/DR trong phạm vi brief.
- T7 nộp cờ trước 04:35Z 07/12 (trong hạn; chậm hơn thường lệ do CHỜ cửa DECODE ~40 phút
  + 2 lần tự đính chính trước khi nộp).
- File đổi: `docs/PHASE9_ROUND247_T7_LIMITS.md` + `.done` (0 B) + evidence
  `hidden_files/round247-t7/appendix247.py` + `appendix247.txt` (159 check, 0 FAIL).
  Paths: `phase9-round247-t7.txt` (2 entry). KHÔNG PUSH.
