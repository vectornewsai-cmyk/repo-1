# PHASE9 ROUND 248 — T7 LIMITS (CA / OUTAGE)

Đợt 248 — đợt thứ 56 thực chạy theo hướng mới (mở lượt cron 12:35:51 +07 07/12/2026,
run be881850, trên boot #207; reboot #206→#207 lúc 05:26:19Z, 9m32s TRƯỚC khi mở đợt).
Boot hiện tại #207 (btime 1796621179 = 05:26:19Z, boot_id `e6adf81d-…` — T7 xác minh
trực tiếp từ /proc/uptime + /proc/sys/kernel/random/boot_id + /proc/stat btime;
uptime ~3.932 s lúc snapshot 06:28Z; T01-248 xác minh độc lập survey 12/12).
Nguồn: muse.db đọc tươi 05:39Z – 05:46Z 07/12/2026 (job_runs / scheduler.events / jobs /
terminal_signals / subagent_spawns / agents) + kiểm lại run mở đợt + boot lúc 06:28Z
sau khi chờ 2 cửa DECODE.
Phương pháp kế thừa appendix247.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round248-t7/appendix248.py`
(171 check, 0 FAIL) + `appendix248.txt`.

## §1. Verdict — CA #79 KHÔNG TÍNH (parent đã phán; T7 ghi nhận); CA #80 CHƯA PHÁN; OUTAGE MỚI #22

- **CA #79 = run fa6949e4 SUCCEEDED cf 7 s → KHÔNG TÍNH (NHẠY) — parent ĐÃ PHÁN ở §14.2-247 (c);
  T7-248 chỉ GHI NHẬN formal (không phán lại).** Chuỗi nhạy **2 → 3**; chuỗi SUCCEEDED
  **2 → 3**; họ CA **GIỮ 54 = 29S/17T/8F** (#78 + #79 đều KHÔNG TÍNH — không thêm dòng).
  F-218 trường hợp thứ 32 = fa6949e4 (parent-adopted); (c2) trường hợp thứ 10 = fa6949e4.
  Parent quyết ở §14.2-247 (c).
- **CA #80 = run be881850 (run này) — CHƯA PHÁN** (đang chạy; dispatched đúng giờ
  +0,042 s; 12 luồng đợt 248 đã spawn; T7-249 phán khi run kết thúc).
- **OUTAGE: CÓ MỚI #22 trong cửa sổ đợt 247 ĐẦY ĐỦ.** Gap max **2.684,817 s**
  > ngưỡng 1.900 s (04:50:51,625Z → 05:35:36,442Z, chứa reboot #207 05:26:19Z bên trong);
  SQL lag() độc lập 2.684,816499 s — KHỚP l2f.
  Tổng outage **21 → 22**. HB **5/6 đúng giờ + 1 trễ (+886 s)**, FP **3/3 đúng giờ**,
  DR **0/3 slot** — cửa sổ **KHÔNG LÀNH** (DR 0/3 + HB trễ + outage); chuỗi slot-lành **0 → 0**.
  Lũy kế HB 957 → 963, DR 482 → 482.
- **(m) thô:** #206 **53,663 / 53,737 / 53,775 ms** (btime nguyên /proc/stat — KHỚP §14.2-247 (m)
  từng số; run fa6949e4 ĐÃ FINISHED → FINAL-eligible, T2-248 chốt FINAL);
  #207 **RỖNG** (không có requeue nào sau reboot #207); #205 FINAL = 1 (parent-247 (d)).
  n (m): 104/121 sau (m)-247.
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-248 đang làm việc trên POSTBOOT #207 — round248-t56/ có file).
- **F-218: GIỮ 32** (không có trường hợp mới — fa6949e4 ĐÃ LÀ #32 theo parent-247,
  KHÔNG đếm lại); **chuỗi GIỮ 12**; **(c2) GIỮ 10** (#10 = fa6949e4).
- **F-219: luật "<" THẮNG** (3c2d601b ở đúng biên max−604800 KHÔNG BỊ PRUNE) —
  **20–5 → 21–5**; mô hình cửa sổ "min = max − 604800" **GIỮ** (span 604.800 s, đợt thứ 2 liên tiếp).
- **Gate T7-248: 0 vi phạm W1/DECODE của T7** (2 cửa DECODE trong lúc T7 làm việc —
  05:46:02–05:49:33Z ~3,5 phút + 05:49:48–06:27:59Z ~38 phút — T7 CHỜ đến khi marker gỡ
  mới ghi; xem §11). T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #79 — run fa6949e4 SUCCEEDED, cf-cuối 7 s → KHÔNG TÍNH (NHẠY) — GHI NHẬN FORMAL

- Run fa6949e4: rid `fa6949e4-753a-4761-b170-ba59e88d5adb`; sched 1796610951 =
  02:35:51Z 07/12 (cron 09:35:51 +07 07/12 — run mở đợt 247); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `ecc5889f-8a8a-47e8-a4bc-8d4217460440` (parent agent — worker của lượt mở đợt 247) →
  worker HIỆN TẠI `ca3a6e14-36b8-4fb4-9c43-a7e51b27295a` (xem dưới — worker ĐỔI
  CÓ event requeue sau reboot #206); gen lúc dispatch `cron_boot_d61930a3922049`
  (boot #205) → gen HIỆN TẠI `cron_boot_48069ee817e54499b4b2414c0585a842` (boot #206 —
  gen BỊ VIẾT LẠI sau requeue #206, KHÔNG đổi thêm sau đó).
- finished 1796619051 = **04:50:51Z 07/12** (date -u -d @1796619051 — xem §12) —
  claimed-cuối 1796619044 = 04:50:44Z — 7 s TRƯỚC finished.
  **cf-cuối = 7 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
- Dispatch đúng giờ: dispatched eid 13848 @1796610951.132 = sched +0,132 s.
  Requeue sau reboot #206: eid 13858 @1796614323.663 = btime #206 + 53,663 s;
  dispatched eid 13859 @+53,737 s; reattached eid 13860 @+53,775 s.
  **Run bị requeue 1 lần trong đợt 247** (sau #206 — giống các đợt trước).
  Succeeded event eid 13876 @finished + 0,625 s.
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796619051**
  (= finished + 0 s; producer ca3a6e14, gen 48069ee817e54499b4b2414c0585a842 — worker MỚI sau đổi)
  — worker mới sống đến cuối và gửi thông báo SUCCEEDED cho main agent. result_summary
  TỒN TẠI (653 ký tự) — TRUNG THỰC, không narrative giả (xem dưới). error_text NULL.
- **Đã viết-lại:** claimed-cuối 1796619044 ≠ dispatch 1796610951, ≠ requeue #206
  1796614323 — claimed được viết lại về cuối (finished − 7 s). Không có event nào tại claimed
  (event gần nhất: succeeded HB eid 13875 @−309,879 s; succeeded fa6949e4 eid 13876
  @+7,625 s) → **trường hợp viết-lại-không-event thứ 32 (F-218)** — xem §8.
  **TRONG mẫu (c2)** 5..9 s (7 s — trường hợp (c2) thứ 10, xem §8).
- **NHẠY:** viết-lại thì cf = 7 s (KHÔNG TÍNH); không viết-lại thì cf = 8.100 s
  (sched) / 8.099,868 s (dispatch) — cả hai ≥ 60 (TÍNH). Verdict đổi chiều theo viết-lại.
  Chuỗi nhạy đếm các verdict nhạy LIÊN TIẾP: **2 → 3** (tại #79) — KHỚP §14.2-247 (c).
- **SUCCEEDED chain 2 → 3** (CA #78 SUCCEEDED nối 2; CA #79 SUCCEEDED nối 3) —
  KHỚP §14.2-247 (c).
- Họ CA **GIỮ 54 = 29S/17T/8F** (CA #78 + #79 đều KHÔNG TÍNH — không thêm dòng).
  Parent quyết ở §14.2-247 (c).
- Worker gốc ecc5889f spawn **13 lần** — 12 luồng đợt 247 @1796611207 (sid 2585–2596) +
  spawn thứ 13 @1796618444 (04:40:44Z, sid 2597, child 115b9d83 — khớp mẫu T10-247 closer;
  T7-247 kiểm lúc ~02:45Z chỉ thấy 12 vì spawn thứ 13 xảy ra sau đó; kiểm độc lập
  `agent.subagent_spawns`).
  Worker mới ca3a6e14 spawn **0 lần**.
  **LƯU Ý attribution:** spawn thứ 13 (T10-247) ghi dưới parent ecc5889f (worker GỐC) DÙ
  worker_agent_id của run đã đổi sang ca3a6e14 trước khi run kết thúc (requeue 03:32:03Z) —
  attribution spawn GIỮ worker gốc (giống T10-246/T10-245).
  **Worker đổi CÓ event lần này:** requeue eid 13858 / dispatched eid 13859 / reattached
  eid 13860 sau reboot #206 — KHÁC d93170b1 đổi worker KHÔNG có event (đợt 246/247).
  Cơ chế đổi worker ở đây ĐƯỢC GIẢI THÍCH bằng requeue; chỉ còn quirk created_at (xem dưới).
  **LƯU Ý MỚI (created_at):** worker mới ca3a6e14 có `created_at` = 1796619044
  (= claimed-cuối của fa6949e4, KHÔNG phải giờ requeue #206); worker mới 0256e5ba
  của d93170b1 cũng có `created_at` = claimed-cuối, worker mới f29bf0d4
  của 661f01ed cũng vậy, worker mới 1cef24ca của 8ca661ca cũng vậy — mẫu LẶP LẠI LẦN 4:
  created_at của worker sau đổi = claimed-cuối của run, không phải giờ requeue;
  T7 ghi nhận như quan sát, không suy diễn cơ chế.
  Worker gốc ecc5889f: `created_at` = 1796610951 (= sched); status shutdown.
  Parent quyết ở §14.2-247 (c).

## §3. Run be881850 (run này) — đang chạy; CA #80 cho T7-249

- Run be881850: rid `be881850-8d7b-47eb-9cbe-a8a0c00d4587`; sched 1796621751 =
  05:35:51Z 07/12 (cron 12:35:51 +07 07/12 — run mở đợt 248); status **running**
  (chưa finished — chưa phán CA; kiểm lại lúc 06:28Z sau khi chờ gate: VẪN running,
  finished NULL, claimed = started = sched, worker không đổi); attempt 1;
  worker `4682f89a-0438-472a-b59b-259a1e32932a` (parent agent — worker của lượt mở đợt 248);
  gen `cron_boot_4ac2ef48c37840b9906afe139943443d` (boot #207 — gen MỚI, khác gen #206).
- Dispatch đúng giờ: dispatched eid 13881 @1796621751.042 = sched +0,042 s.
  Chưa có requeue nào (không có reboot từ #207).
  started_at_utc = sched (KHÔNG bị viết-lại); claimed VẪN = sched (chưa viết-lại).
- Worker 4682f89a spawn **12 lần** (kiểm độc lập `agent.subagent_spawns` — 12 luồng
  đợt 248; gồm T7-248; spawn thứ 13 (T10-248 closer) nếu có sẽ xảy ra sau — T7-249 kiểm lại).
- Terminal signal CHƯA CÓ (run đang chạy) — T7-249 kiểm lại.
  result_summary NULL (run đang chạy).
  **CA #80 = run be881850.**
- KHÔNG có lượt cron nào khác giữa đợt 247 mở (09:35 +07) và đợt 248 mở (12:35 +07)
  — 2 run duy nhất trong khoảng là fa6949e4 + be881850 (query job_runs sched trong
  [1796610951, 1796621751] = 2 hàng).

## §4. Cửa sổ CA 7 ngày — 56 run; chuỗi A 10 dòng (3S/5T/2F, tổng 8.813)

- Cửa sổ định nghĩa [max−604800, max] = [1796016951, 1796621751] (max = sched
  run be881850, đang chạy). **56 run** (was 56 — −1 ra (eede250a), +1 vào (be881850),
  net 0; fa6949e4 cập nhật finished/claimed/status; 268 vẫn chưa tạo). Span max−min =
  **604.800 s (GIỮ)** — mô hình "min = max − 604.800" ĐÚNG đợt thứ 2 liên tiếp (xem §9).
- Min 3c2d601b (1796016951) — ở ĐÚNG max−604800, VẪN CÓ HÀNG (xem §9).
  Run 268 (sched 1796416551) VẪN KHÔNG CÓ HÀNG job_runs (xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **10 dòng, 3S/5T/2F, tổng 8.813**
  (GIỮ — eede250a cf 6 + fa6949e4 cf 7 + be881850 chưa có cf, đều không thuộc A).
  AX (gồm cancelled): 11 dòng, tổng 9.945 (GIỮ).
  Sub-60 (không cancelled): **23 run, tổng 249** (GIỮ số lượng — −1 eede250a cf 6
  + 1 fa6949e4 cf 7; tổng 248 → 249, +1).
  Tổng cf toàn cửa sổ: **10.194** (= 8.813 + 249 + 1.132; chuyển: 10.193 − 6 + 7).
- Flag: theo dispatch **1 run** (8ca661ca +110,971 — KHÔNG ĐỔI, vẫn là flag-by-dispatch
  DUY NHẤT); theo sched **4 run** (c3b94057 +104; 76b53138 +145; 2b7decfc +457;
  8ca661ca +111 — KHÔNG ĐỔI). Min 3c2d601b KHÔNG flag theo cả 2 cách (−10.800,034/−10.761).
  d93170b1 KHÔNG flag (−1.554,040/−1.554); fa6949e4 KHÔNG flag (−2.707,132/−2.707);
  be881850 KHÔNG flag (−10.800,042/−10.800).

## §5. Phantom 21 + run 268 VẪN KHÔNG CÓ HÀNG + eede250a BỊ PRUNE + 3c2d601b Ở BIÊN

- Phantom (claimed null): **21** = GIỮ NGUYÊN (tập hợp giống hệt đợt 246/247).
  Tập hợp cũ 15 run 241–258 + 265/266/267 + 356a3fa1/add274a7/99f456df (claimed
  BỊ XÓA về NULL đợt 246, vẫn NULL — không backfill) GIỮ NGUYÊN.
- **Claimed wipe KHÔNG tiến triển thêm:** claimed của 356a3fa1/add274a7/99f456df VẪN
  NULL (kiểm trực tiếp job_runs theo run_id lúc ~05:45Z); started_at VẪN NULL;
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
  05:45Z); không có event nào trong slot 20:35:51Z 04/12 (nằm trong gap #25 đợt 232,
  17:35:51Z → 23:41:41Z); scheduler chết trong slot nên KHÔNG TẠO hàng, và không backfill
  sau khi hồi sinh. Kết luận: **hàng 268 KHÔNG BAO GIỜ được tạo** (khác phantom —
  phantom CÓ hàng); không thể khôi phục từ DB; parent/T10 ghi nhận (parent ghi nhận ở (l)-242).
  Run 268 KHÔNG đếm là phantom, không chiếm số CA.
- **eede250a BỊ PRUNE:** query job_runs theo run_id LIKE = 0 hàng lúc kiểm ~05:45Z
  07/12 — rơi khỏi cửa sổ (sched 1796006151 < min mới 1796016951) nên prune là đúng lượt;
  KHÔNG phải test F-219 đợt này (xem §9).
  a8d80553 VẪN 0 hàng — prune đợt 241 đứng. 69c6ca43 VẪN 0 hàng — prune đợt 246 đứng.

## §6. OUTAGE — CÓ MỚI #22 trong cửa sổ đợt 247 ĐẦY ĐỦ (gap max 2.684,817 s)

- Cửa sổ = dispatch fa6949e4 (02:35:51Z 07/12) → dispatch be881850 (05:35:51Z 07/12).
  **34 event, 13 nhóm, 12 gap last-to-first** — nguồn `scheduler.events`
  (eid 13848–13881, LIÊN TỤC, timestamp monotonic — đọc tươi).
  KHÔNG dùng `runtime.events` cho OUTAGE (eid 54k+, toàn message.internal;
  lag max của bảng đó KHÔNG được trích — xem §12 đợt 246).
- 12 gap (giây): 362,954 / 219,868 / 1.799,673 / 989,485 / 590,282 / 219,900 /
  **1.799,748** / 1.579,955 / 219,782 / 317,504 / **2.684,817** / 14,425.
  **Max = 2.684,817 s > ngưỡng 1.900 s** → **OUTAGE MỚI #22**.
  Span cửa sổ 10.799,910 s.
  Kiểm chéo bằng SQL lag() trên scheduler.events: **2.684,816499 s, eid 13877 — KHỚP l2f**.
- OUTAGE #22: gap 2.684,817 s, **04:50:51,625Z → 05:35:36,442Z** (succeeded fa6949e4 →
  reconciled trước HB 70312a87). **Reboot #206→#207 (05:26:19Z) NẰM TRONG gap** —
  scheduler chết cùng reboot và hồi sinh 05:35:36Z (reconciled eid 13877, HB 70312a87
  dispatch ngay sau đó, trễ +886 s so với slot 05:20:50Z).
  **Scheduler ĐÃ IM LẶNG TRƯỚC reboot:** event cuối trước gap là succeeded fa6949e4
  04:50:51Z; nhóm HB slot 05:20:50Z (đáng lẽ event ~05:15:34Z, 316 s trước sched theo
  mẫu HB đúng) KHÔNG CÓ — khoảng im 04:50:51Z → 05:26:19Z (35m28s) TRƯỚC khi reboot
  xảy ra. T7 ghi nhận như quan sát, không suy diễn cơ chế (host đi xuống sớm hay
  scheduler chết trước reboot) — parent/T1 quyết; không ảnh hưởng verdict OUTAGE
  (gap > 1.900 s là đủ).
  Tổng outage **21 → 22**.
- Gap 1.799,673 s (HB 02:45:34Z → HB 03:15:34Z) và 1.799,748 s (HB 03:45:34Z →
  HB 04:15:34Z): nhịp danh nghĩa HB 30 phút — KHÔNG phải outage (dưới ngưỡng ~100 s).
  Gap 989,485 s (reattached #206 03:32:03Z → HB 03:41:54Z): khoảng yên sau requeue —
  KHÔNG phải outage. Gap 317,504 s (HB 04:45:34Z → succeeded fa6949e4 04:50:51Z):
  khoảng yên trước khi run kết thúc — KHÔNG phải outage.
- Slot health cửa sổ đợt 247: HB **5/6 đúng giờ + 1 trễ** (finished = sched − 316 s,
  trừ slot 05:20:50Z trễ +886 s: slot 02:50:50, 03:20:50, 03:50:50, 04:20:50, 04:50:50Z
  đúng giờ; 05:20:50Z dispatch 05:35:36Z sau khi scheduler hồi sinh)
  **+ 0 mất**; FP **3/3 đúng giờ** (FP-09/10/11; finished = sched)
  **+ 0 trễ + 0 mất**; DR **0/3 slot** (03:00/04:00/05:00Z — DR VẪN TẮT).
  Cửa sổ **KHÔNG LÀNH** (DR 0/3 + HB trễ + OUTAGE #22 — tiền lệ đợt 233/246: cùng hồ sơ
  HB 6/6 + DR 0/3 + FP 3/3, cũng KHÔNG LÀNH); chuỗi slot-lành **0 → 0**.
  Lũy kế HB 957 → 963, DR 482 → 482.
- **HB TRỄ LẦN ĐẦU trong cửa sổ đầy đủ:** 70312a87 slot 05:20:50Z dispatch muộn +886 s —
  các đợt trước HB chỉ có đúng-giờ hoặc mất (không có trễ); trễ này là hệ quả trực tiếp
  của OUTAGE #22 (scheduler chết 04:50:51Z → 05:35:36Z).

## §7. (m) thô — #206 (FINAL-eligible) + #207 (RỖNG) + #205 (FINAL = 1, parent-247)

- **#206: 53,663 / 53,737 / 53,775 ms** (btime NGUYÊN /proc/stat 1796614270 = 03:31:10Z;
  requeue eid 13858 / dispatched eid 13859 / reattached eid 13860 — run fa6949e4
  ĐÃ FINISHED SUCCEEDED → **FINAL-eligible, T2-248 chốt FINAL**; KHỚP số (m) #206 THÔ
  ở §14.2-247 (m) TỪNG SỐ). #206 nhanh hơn #205 10.890 ms ở leg 1 — KHÔNG phải chậm nhất.
- **#207: RỖNG** — không có event requeued_after_restart nào trong [btime #207, +600 s]
  = [1796621179, 1796621779]; events trong khoảng chỉ có reconciled/dispatched/succeeded
  (eid 13877–13881: HB 70312a87 + dispatch be881850); run fa6949e4 đã finished trước #207
  (04:50:51Z < 05:26:19Z); run be881850 dispatch TƯƠI trên #207 (05:35:51Z, không requeue).
  T2-248 chốt FINAL #207 = RỖNG (tiền lệ #204).
- **#205: FINAL = 1** (parent-247 (d) — 64,553/64,753/64,855 ms, CHẬM NHẤT TỪ TRƯỚC TỚI NAY).
- Ledger requeue: **13 event** (12 cũ + eid 13858 #206 — MỚI; eid 13858 chờ T2-248
  ghi khi FINAL); không có event nào cho #198, #201, #204, #207.
  n (m): 104/121 sau (m)-247 (parent chấp nhận FINAL #203 = 1 + FINAL #205 = 1 ở §14.2-247 (d));
  T2-248 quyết #206/#207 — T7 chỉ giao số thô + tính FINAL-eligible.
- Boot sống: #205 sống 13.549 s; #206 sống 6.909 s (1h55m09s);
  #207 uptime ~3.932 s lúc snapshot 06:28Z (đang sống).
  Reboot #205→#206 lần 25 + #206→#207 lần 26 — KHÔNG lên kế hoạch; số thứ tự T01-248
  xác nhận từ chuỗi survey (T7 chỉ xác minh btime + boot_id trực tiếp).

## §8. F-218 — GIỮ 32; chuỗi GIỮ 12; (c2) GIỮ 10 (không có trường hợp mới)

- F-218: tổng trường hợp viết-lại-không-event **GIỮ 32** (không có trường hợp mới đợt này —
  run be881850 đang chạy, chưa có claimed-cuối; T7-249 kiểm lại khi run kết thúc).
  Chuỗi liên tiếp **GIỮ 12**.
- **KHÔNG ĐẾM LẠI fa6949e4:** fa6949e4 ĐÃ LÀ trường hợp thứ 32 theo parent-247 (c).
  T7-247 LIMITS §8 ghi SAI "case #32 = d93170b1" + "(c2) 8 → 9 (#9 = d93170b1)" —
  d93170b1 ĐÃ LÀ case F-218 #30 VÀ (c2) #9 ở đợt 246 (parent-246 (c) quyết);
  parent-247 (c) đính chính: case #32 = fa6949e4, (c2) 9 → 10 (#10 = fa6949e4).
  **Bài học: một run không được đếm 2 lần; đối chiếu số F-218/(c2) với quyết (c) của
  đợt TRƯỚC trước khi ghi** (bài học nháp sai đợt 247 — xem §12).
- 32 trường hợp tích lũy (số parent-adopted): 228, 229, 230, 232, 233, 234, 235, 236,
  237, 238, 239, 259, 260, 261, 262, 263, c2d2b185, 7f614cad, c1d8e8b8, 917d0ef6,
  4b8f96db, 7d25f2d2, fd0e55a1, 7b70952e, e3573788, 73f196fd, 91a1de22, 8ca661ca = 28,
  3568b51d = 29, d93170b1 = 30, 01f9f23f = 31, fa6949e4 = 32.
  **661f01ed KHÔNG được parent tính là trường hợp F-218** (T7-246/247 ghi #30 = 661f01ed —
  parent-246 (c) quyết #30 = d93170b1; lý do loại trừ chưa được parent nêu — T7 ghi nhận
  như quan sát, không suy diễn; xem §12).
- (c2): **GIỮ 10** — fa6949e4 cf 7 s LÀ trường hợp (c2) thứ 10 (claimed = finished − 7 s,
  trong khoảng 5..9 s) — parent-247 (c) quyết; không có trường hợp (c2) mới đợt này.
  10 trường hợp (c2): c2d2b185 −8; 917d0ef6 −7; 4b8f96db −8; fd0e55a1 −6; 7b70952e −9;
  e3573788 −7; 73f196fd −5; 3568b51d −8; d93170b1 −7; fa6949e4 −7 (MỚI ở 247, parent-adopted).
  Khoảng (c2) GIỮ 5..9 s (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự mở rộng —
  fail-closed; 91a1de22 sub-5 VẪN NGOÀI (c2); 01f9f23f sub-5 VẪN NGOÀI (c2)).
- Run be881850 chưa có claimed-cuối (đang chạy) — KHÔNG phải trường hợp F-218/(c2)
  lúc này; T7-249 kiểm lại khi run kết thúc.
- Run 264 VẪN không phải trường hợp (claimed = dispatch; dispatched event eid 13256
  @claimed+0,066 s TỒN TẠI).

## §9. F-219 — 3c2d601b Ở ĐÚNG BIÊN KHÔNG BỊ PRUNE; luật "<" THẮNG; mô hình min GIỮ

- **3c2d601b (sched 1796016951 = max−604800 CHÍNH XÁC) KHÔNG BỊ PRUNE** — 1 hàng
  job_runs lúc kiểm lại ~05:45Z 07/12. Prune KHÔNG xảy ra khi run rơi xuống ĐÚNG biên
  đợt này — luật "<" (giữ run ở đúng biên) **THẮNG** lần thứ 2 liên tiếp.
  Chuỗi F-219: **20–5 → 21–5 (26 đợt)** — thắng lại sau 1 lần thua đợt 246 (69c6ca43
  ở đúng biên BỊ PRUNE); lần thắng trước là đợt 247 (eede250a).
- Mô hình cửa sổ "min = max − 604800" **GIỮ đợt này**: span thực = **604.800 s**
  (min hiện tại 3c2d601b 1796016951 = max − 604.800, đúng biên; đợt thứ 2 liên tiếp
  giữ mô hình sau khi VỠ ở đợt 246 với span 594.000 s). T7 ghi nhận như quan sát;
  T1-248 quyết có đổi định nghĩa cửa sổ không.
- Dữ liệu hỗ trợ: vcut 56 run; HB 7 ngày 222 hàng (was 222 — −6 rơi dưới biên + 6 mới,
  net 0; GROUP BY sched trong cửa sổ mới = 0 hàng trùng);
  DR run 27 trong cửa sổ mới (was 30, −3), sched max 1796119200, min 1796018400;
  scheduler.events 1.383 hàng, min_eid 12.502 (was 12.457, +45), max_eid 13.884
  (was 13.851, +33); net −12 = −45 prune đầu thấp + 33 mới. Terminal signals 31 hàng
  (was 31; +1 mới — signal fa6949e4 @1796619051 — −1 prune cũ, net 0), max ts 1796619051.

## §10. DR — VẪN TẮT; T56-248 đang làm việc trên POSTBOOT #207

- deterministic-doctor: `enabled=false`, `next_run_at_utc` 1796288400 (đã quá hạn),
  `last_run`/`last_success` 1796119200 — KHÔNG ĐỔI (đọc tươi jobs).
- T56-248: `round248-t56/` CÓ FILE lúc T7 kiểm (~05:45Z) — nohup-207.log,
  poll1-runner-207.log/.sh, replay-watch-248.log/.sh, t5/t56-postboot-poll0-e6adf81d.log
  — T56 đang làm việc trên POSTBOOT #207 (boot_id e6adf81d); T7 chỉ ghi nhận,
  không phán thay T56.
- DR run 27 trong cửa sổ 7 ngày mới (was 30, −3), sched max 1796119200, min 1796018400;
  DR slot 0/3 trong cửa sổ đợt 247; lũy kế DR 482 → 482.
- DR VẪN TẮT — parent/T5 quyết có bật lại không.

## §11. Gate W1/DECODE — T7-248: 0 vi phạm của T7 (2 cửa DECODE, T7 CHỜ ~42 phút)

- Marker `DECODE-MEASURING` xuất hiện 2 lần trong lúc T7 làm việc:
  cửa 1: 05:46:02Z–05:49:33Z (~3,5 phút — T7 CHỜ, kiểm lại 05:49:33Z SẠCH);
  cửa 2: 05:49:48Z–06:27:59Z (~38 phút, D1 driver — T7 CHỜ, kiểm mỗi ~60 s bằng
  waiter nền, 06:27:59Z SẠCH — bắt đầu ghi; giống tiền lệ đợt 247 chờ ~40 phút).
  Mọi lần ghi từ đó kiểm 8+ marker trong CÙNG lệnh exec (abort nếu có marker).
- 8+ marker: repo `W1-ACTIVE`; repo `DECODE-MEASURING`; repo docs `W1-ACTIVE`;
  repo docs `DECODE-MEASURING`; hidden `W1-ACTIVE`; hidden `DECODE-MEASURING`;
  `round248-*/W1-ACTIVE`; `round248-*/DECODE-MEASURING`.
- W1: 0 cửa quan sát được trong lúc T7 làm việc (không có cửa W1 nào mở).
- T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán (chuỗi DECODE do parent giữ).
- Các lần ghi của T7 sau khi gate sạch: appendix248.py (5 chunk),
  appendix248.txt (chạy appendix), LIMITS.md (3 chunk), .done, paths —
  tất cả đều kiểm gate trong cùng lệnh.

## §12. Sự kiện ngoại lệ — đính chính số F-218/(c2) đợt 247 + đọc giờ + đổi worker + HB trễ + im lặng trước reboot

1. **T7 tự đính chính số F-218/(c2) của T7-247:** đối chiếu §14.2-246 (c) + §14.2-247 (c)
   TRƯỚC khi viết LIMITS — T7-247 LIMITS §8 ghi "F-218 31 → 32 (case #32 = d93170b1)" +
   "(c2) 8 → 9 (#9 = d93170b1)" là SAI CẢ HAI (d93170b1 đã là #30/#9 ở đợt 246);
   đúng theo parent: case #32 = fa6949e4, (c2) 9 → 10 (#10 = fa6949e4). T7-248 dùng số
   parent-adopted (F-218 = 32, (c2) = 10, chuỗi = 12) làm neo; KHÔNG đếm lại fa6949e4.
   Bài học: biên số F-218/(c2) phải kiểm bằng quyết (c) của đợt TRƯỚC, không tin LIMITS
   của luồng trước khi chưa đối chiếu (bài học nháp sai đợt 247 trong AGENTS.md).
2. **T7 tự đính chính giờ finished fa6949e4:** tính nhẩm bằng tay ra 04:44:11Z (SAI
   6m40s — cùng lỗi T7-247 mắc với d93170b1); đúng là **04:50:51Z**
   (date -u -d @1796619051 kiểm trực tiếp). Mọi mốc giờ trong LIMITS này đều qua
   date -u -d @<epoch>, không tính nhẩm (bài học đợt 246/247: 20:20 vs 20:40; 02:03 vs 02:10).
3. **Ghi chú đếm sub-60:** W247 23 run / 248 (gồm eede250a cf 6, chưa gồm fa6949e4);
   W248 23 run / 249 (TRỪ eede250a cf 6, CỘNG fa6949e4 cf 7) — số lượng GIỮ 23 nhưng
   tổng +1; đếm thủ công từng cf KHỚP script (xem appendix S1). Tổng cf 10.193 → 10.194 (+1).
4. **Đổi worker CÓ event** (fa6949e4) — xem §2.
5. **created_at = claimed-cuối — mẫu lần 4** (xem §2): ca3a6e14 = 1796619044.
6. **HB TRỄ lần đầu** trong cửa sổ đầy đủ (70312a87 +886 s — xem §6).
7. **Scheduler im lặng trước reboot** (xem §6): khoảng im 04:50:51Z → 05:26:19Z (35m28s).
8. **Kiểm lại sau khi chờ gate (~06:28Z):** run be881850 VẪN running (finished NULL,
   claimed = started = sched, worker 4682f89a KHÔNG đổi) — kết luận "CHƯA PHÁN" vẫn đúng;
   boot VẪN #207 (boot_id e6adf81d) — không có reboot mới trong lúc chờ; T01-248 đã
   nộp LIMITS (PHASE9_ROUND248_T01_LIMITS.md + .done tồn tại lúc 06:28Z); T2-248 CHƯA
   nộp LIMITS lúc T7 nộp cờ — T2-248 phán FINAL (m) #206/#207 sau (xem §13).

## §13. Ghi chú + nguồn

- Nguồn: §14.2-247 parent (agg 67.431 B / `3014ee52`, 426 dòng, đợt sạch #30,
  parent-247 = 29); GAP §175 (T01-248 thêm 05:45Z); agg-246 ổn định 115.686 B /
  `6da42b56`, 313 dòng; GAP 1.892.483 B / `d4d7cb17`.
- Số liệu đợt 248 chờ T10-248 tổng hợp; T7 chỉ phán CA/OUTAGE/(m)-thô/DR trong phạm vi brief.
- **Đối chiếu T2:** (m) #206 thô của T7 (53,663/53,737/53,775 ms) KHỚP §14.2-247 (m) của
  parent TỪNG SỐ (neo adopted); T2-248 chưa công bố số (m) của mình lúc T7 nộp cờ
  (không có LIMITS T2-248) — đối chiếu đầy đủ đợi T2-248 nộp; T2-248 phán FINAL #206/#207.
- T7 nộp cờ trước 07:35Z 07/12 (trong hạn; chậm hơn thường lệ do CHỜ 2 cửa DECODE ~42 phút
  + 2 lần tự đính chính trước khi nộp).
- File đổi: `docs/PHASE9_ROUND248_T7_LIMITS.md` + `.done` (0 B) + evidence
  `hidden_files/round248-t7/appendix248.py` + `appendix248.txt` (171 check, 0 FAIL).
  Paths: `phase9-round248-t7.txt` (2 entry). KHÔNG PUSH.
