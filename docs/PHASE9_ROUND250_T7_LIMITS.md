# PHASE9 ROUND 250 — T7 LIMITS (CA / OUTAGE)

Đợt 250 — đợt thứ 58 thực chạy theo hướng mới (mở lượt cron 18:35:51 +07 07/12/2026,
run 3e98bcf4, trên boot #210; reboot #209→#210 lần 29 lúc 11:31:24Z, 4m27s TRƯỚC khi mở đợt).
Boot hiện tại #210 (btime 1796643084 = 11:31:24Z, boot_id `04048042-…` — T7 xác minh
trực tiếp từ /proc/uptime + /proc/sys/kernel/random/boot_id + /proc/stat btime;
uptime 683,99 s lúc selfcheck T01-250 11:42:48Z; T01-250 xác minh độc lập —
KHỚP T7 từng số, xem §13).
Nguồn: muse.db đọc tươi 11:39Z – 12:26Z 07/12/2026 (job_runs / scheduler.events / jobs /
terminal_signals / subagent_spawns / agents) + kiểm lại run mở đợt + boot lúc 12:25Z
sau khi chờ cửa DECODE (run VẪN running, boot VẪN #210 — xem §12) + đọc lại events
2 lần sau dispatch run 250 (event xuất hiện muộn — xem §12).
Phương pháp kế thừa appendix249.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round250-t7/appendix250.py`
(187 check, 0 FAIL) + `appendix250.txt`.

## §1. Verdict — CA #81 TÍNH (T7-250 phán); CA #82 CHƯA PHÁN; OUTAGE KHÔNG MỚI

- **CA #81 = run 22eb6192 SUCCEEDED cf 65 s → TÍNH (KHÔNG NHẠY) — T7-250 PHÁN**
  (parent giao ở §14.2-249 (c); run đã finished SUCCEEDED lúc T7 kiểm — phán ngay,
  không phải chờ như CA #80/#81 tiền lệ). Họ CA **54 → 55 = 30S/17T/8F**; chuỗi
  SUCCEEDED **4 → 5**; chuỗi nhạy **4 → 0 (ĐỨT — verdict không nhạy)**.
  F-218 trường hợp thứ 34 = 22eb6192 (ĐỀ XUẤT — parent quyết ở §14.2-250);
  (c2) GIỮ 11 (cf 65 s ngoài khoảng 5..9 s). Parent quyết ở §14.2-250.
- **CA #82 = run 3e98bcf4 (run mở đợt 250) — CHƯA PHÁN** (đang chạy; dispatched đúng giờ
  +0,055 s; kiểm lại 12:26Z VẪN running — T7-251 phán khi run kết thúc).
- **OUTAGE: KHÔNG MỚI trong cửa sổ đợt 249 ĐẦY ĐỦ.** Gap max **1.799,945 s**
  < ngưỡng 1.900 s (thiếu 100,055 s mới chạm ngưỡng); SQL lag() độc lập 1.799,944959 s
  — KHỚP l2f. Tổng outage **GIỮ 22**. HB **6/6 đúng giờ**, FP **3/3 đúng giờ**,
  DR **0/3 slot** — cửa sổ **KHÔNG LÀNH** (DR 0/3 — tiền lệ đợt 233/246/248/249);
  chuỗi slot-lành **0 → 0**. Lũy kế HB 969 → 975, DR 482 → 482.
  Kiểm lại cả 2 cửa sổ khác (xem §6): cửa sổ 248 hồi tố gap max VẪN 1.799,970 s;
  khoảng brief [05:26:19Z, 07:39:45Z) gap max 1.799,944 s — cả 3 đều KHÔNG MỚI.
  **TIỀN ĐỀ BRIEF SAI:** khoảng brief = [btime #207, btime #208) = cửa sổ (m) #207,
  không phải cửa sổ dispatch đợt 249; số gap max 1.799,970 s trong brief thuộc cửa sổ
  [05:35:51Z, 08:35:51Z), không thuộc khoảng brief — xem §6/§12.
- **(m) thô:** #209 **58,590 / 58,723 / 58,801 ms** (FINAL-eligible — T2-250 quyết FINAL);
  #208 **RỖNG** (T2-250 chốt FINAL); #210 **RỖNG tới nay** (T2-251 kiểm lại).
  n (m): 105/122 sau (m)-249 (FINAL #207 = 0, parent-249 (d)).
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-250 đang làm việc trên POSTBOOT #210).
- **F-218: 33 → 34** (case #34 = 22eb6192, ĐỀ XUẤT); **chuỗi 13 → 14**;
  **(c2) GIỮ 11** (không có trường hợp mới).
- **F-219: luật "<" THẮNG** (cf2d626f ở đúng biên max−604800 KHÔNG BỊ PRUNE) —
  **22–5 → 23–5**; mô hình cửa sổ "min = max − 604800" **GIỮ** (span 604.800 s, đợt thứ 4 liên tiếp).
- **Gate T7-250: 0 vi phạm W1/DECODE của T7** (1 cửa DECODE ~40,5 phút trong lúc T7 làm việc —
  11:44:37Z–~12:25:22Z — T7 CHỜ đến khi marker gỡ mới ghi; lần ghi appendix chunk 4 bị chặn
  đúng lúc ~11:44:5xZ; appendix chunk 1–3 đã ghi xong TRƯỚC khi cửa mở — xem §11).
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #81 — run 22eb6192 SUCCEEDED, cf-cuối 65 s → TÍNH (KHÔNG NHẠY) — T7-250 PHÁN

- Run 22eb6192: rid `22eb6192-b851-4648-b919-a73bd5d9f79a`; sched 1796632551 =
  08:35:51Z 07/12 (cron 15:35:51 +07 07/12 — run mở đợt 249); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `38a12e9f-be60-45a5-855d-7984c9df1daf` (parent agent — worker của lượt mở đợt 249) →
  worker HIỆN TẠI `4da69408-815d-475e-a818-42f9efee2718` (xem dưới — worker ĐỔI
  CÓ event requeue); gen `cron_boot_22316c8ee5724de0861ac2ce27b38fe6` (boot #209 —
  gen ĐÃ ĐỔI sau requeue, khác be881850).
- finished 1796642164 = **11:16:04Z 07/12** (date -u -d @1796642164 — xem §12) —
  claimed-cuối 1796642099 = 11:14:59Z — 65 s TRƯỚC finished.
  **cf-cuối = 65 s ≥ 60 → TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
- Dispatch đúng giờ: dispatched eid 13911 @1796632551.050 = sched +0,050 s.
  Requeue sau reboot #209: requeued_after_restart eid 13927 @09:58:29.590Z
  (detail "daemon startup recovery") + dispatched eid 13928 @09:58:29.723Z +
  reattached_after_restart eid 13929 @09:58:29.801Z
  (detail "execute turn already complete (model-output evidence)").
  Succeeded event eid 13942 @finished + 0,911 s.
- **Terminal signal TỒN TẠI: `nothing_to_report` @1796642164**
  (= finished + 0 s; producer 4da69408, gen 22316c8e… — worker MỚI sau đổi)
  — message NULL; signal_type KHÁC be881850 (`notify_main_agent`).
  result_summary NULL (run SUCCEEDED nhưng không có summary — KHÁC be881850 có
  summary 836 ký tự). T7 dùng muse.db làm nguồn chính, không dùng summary.
  error_text NULL.
- **Đã viết-lại:** claimed-cuối 1796642099 ≠ sched 1796632551 — claimed được viết lại về cuối
  (finished − 65 s); started_at_utc 1796637509 ≠ sched — started được viết lại về giờ
  requeue (09:58:29Z, sau reboot #209 — giải thích ở (n)-249 (17)). Không có event nào
  tại claimed (event gần nhất: succeeded HB eid 13938 @−1.764,878 s; reconciled eid 13939
  @+35,041 s) → **trường hợp viết-lại-không-event thứ 34 (F-218)** — xem §8.
  **KHÔNG thuộc mẫu (c2)** (cf 65 s ngoài khoảng 5..9 s — xem §8).
- **KHÔNG NHẠY:** viết-lại thì cf = 65 s (TÍNH); không viết-lại thì cf = 9.613 s
  (sched) / 9.613,861 s (dispatch) — cả hai ≥ 60 (TÍNH). Verdict KHÔNG đổi chiều theo viết-lại.
  Chuỗi nhạy đếm các verdict nhạy LIÊN TIẾP: **4 → 0 (ĐỨT)** — #77/#78/#79/#80 nhạy
  liên tiếp = 4, #81 không nhạy nên chuỗi đứt. Parent quyết ở §14.2-250.
- **SUCCEEDED chain 4 → 5** (CA #80 SUCCEEDED nối 4; CA #81 SUCCEEDED nối 5) —
  KHỚP §14.2-249 (c) về neo 4.
- Họ CA **54 → 55 = 30S/17T/8F** (CA #81 TÍNH — thêm 1 dòng SUCCEEDED;
  #78/#79/#80 KHÔNG TÍNH, #81 TÍNH).
- Worker gốc 38a12e9f spawn **13 lần** — cả 13 @1796632755 (sched+204 s; 12 luồng đợt 249
  + T10-249 closer, parent spawn 1 loạt lúc mở đợt — khớp build-loop-log đợt 249;
  kiểm độc lập `agent.subagent_spawns`).
  Worker mới 4da69408 spawn **0 lần**.
  **LƯU Ý attribution:** cả 13 spawn ghi dưới parent 38a12e9f (worker GỐC) DÙ
  worker_agent_id của run đã đổi sang 4da69408 trước khi run kết thúc — attribution spawn
  GIỮ worker gốc (giống T10-249/T10-248/T10-247/T10-246/T10-245).
  **Worker đổi CÓ event lần này:** requeue/dispatched/reattached eid 13927/28/29 sau
  reboot #209 (09:57:31Z, GIỮA ĐỢT, run đang chạy) — GIONG fa6949e4 (đổi CÓ event
  requeue sau reboot #206), KHÁC be881850 (đổi KHÔNG event, gen KHÔNG đổi).
  Gen ĐÃ ĐỔI (10f363a1… → 22316c8e… — khác be881850 gen KHÔNG đổi).
  T7 ghi nhận như quan sát, không suy diễn cơ chế.
  **LƯU Ý MỚI (created_at):** worker mới 4da69408 có `created_at` = 1796642099
  (= claimed-cuối của 22eb6192, KHÔNG phải giờ dispatch/requeue); worker gốc 38a12e9f:
  `created_at` = 1796632551 (= sched), status shutdown, `updated_at` = 1796642099
  (= claimed-cuối); worker mới: status shutdown, `updated_at` = 1796642164 (= finished) —
  mẫu LẶP LẠI LẦN 6: created_at của worker sau đổi = claimed-cuối của run, không phải giờ
  requeue; T7 ghi nhận như quan sát, không suy diễn cơ chế.
  Parent quyết ở §14.2-250.

## §3. Run 3e98bcf4 (run mở đợt 250) — đang chạy; CA #82 cho T7-251

- Run 3e98bcf4: rid `3e98bcf4-19bd-4574-8ccb-afd4b62cf3b0`; sched 1796643351 =
  11:35:51Z 07/12 (cron 18:35:51 +07 07/12 — run mở đợt 250); status **running**
  (chưa finished — chưa phán CA; kiểm lại lúc 12:26Z sau khi chờ gate: VẪN running,
  finished NULL, claimed = started = sched, worker không đổi); attempt 1;
  worker `69a1fe53-951c-40ff-a819-bd5043a65116` (parent agent — worker của lượt mở đợt 250);
  gen `cron_boot_13dddd84b59146fbaba9985329c94424` (boot #210 — gen MỚI, khác gen #208/#209).
- Dispatch đúng giờ: dispatched eid 13944 @1796643351.055 = sched +0,055 s
  (reconciled eid 13943 @+0,024 s). Chưa có requeue nào (không có reboot từ #210).
  started_at_utc = sched (KHÔNG bị viết-lại); claimed VẪN = sched (chưa viết-lại).
- Terminal signal CHƯA CÓ (run đang chạy) — T7-251 kiểm lại.
  result_summary NULL (run đang chạy).
  **CA #82 = run 3e98bcf4.**
- LƯU Ý: event dispatch eid 13943/13944 xuất hiện NHANH lần này — lượt đọc đầu
  ~11:41Z (5–6 phút sau dispatch) ĐÃ thấy cả 2 event (@11:35:51Z); đọc lại ~11:52Z +
  ~12:25Z max_eid tăng lên 13952/13955 (event MỚI của đợt 250, không phải event muộn
  của cửa sổ 249). KHÁC đợt 249 (dispatch xuất hiện muộn — xem §12). Bài học (p)-249
  VẪN được áp dụng: T7 đọc lại 2 lần trước khi chốt OUTAGE.
- KHÔNG có lượt cron nào khác giữa đợt 249 mở (15:35 +07) và đợt 250 mở (18:35 +07)
  — 2 run duy nhất trong khoảng là 22eb6192 + 3e98bcf4 (query job_runs sched trong
  [1796632551, 1796643351] = 2 hàng).

## §4. Cửa sổ CA 7 ngày — 56 run; chuỗi A 11 dòng (4S/5T/2F, tổng 8.878)

- Cửa sổ định nghĩa [max−604800, max] = [1796038551, 1796643351] (max = sched
  run 3e98bcf4, đang chạy). **56 run** (was 56 — −1 ra (5515853a), +1 vào (3e98bcf4),
  net 0; 22eb6192 cập nhật finished/claimed/status; 268 vẫn chưa tạo). Span max−min =
  **604.800 s (GIỮ)** — mô hình "min = max − 604.800" ĐÚNG đợt thứ 4 liên tiếp (xem §9).
- Min cf2d626f (1796038551) — ở ĐÚNG max−604800, VẪN CÓ HÀNG (xem §9).
  Run 268 (sched 1796416551) VẪN KHÔNG CÓ HÀNG job_runs (xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **11 dòng, 4S/5T/2F, tổng 8.878**
  (was 10 dòng / 3S/5T/2F / 8.813 — +1: 22eb6192 cf 65 vào A; 5515853a cf 56 rời khỏi
  cửa sổ, không thuộc A).
  AX (gồm cancelled): 11 dòng, tổng 8.878 (AX = A đợt này — không có cancelled cf ≥ 60).
  Sub-60 (không cancelled): **23 run, tổng 199** (was 24 run / 255 — −1 run 5515853a cf 56).
  Tổng cf toàn cửa sổ: **9.077** (= 8.878 + 199; chuyển: 9.068 + 65 − 56).
- Flag: theo dispatch **1 run** (8ca661ca +110,971 — KHÔNG ĐỔI, vẫn là flag-by-dispatch
  DUY NHẤT); theo sched **4 run** (c3b94057 +104; 76b53138 +145; 2b7decfc +457;
  8ca661ca +111 — KHÔNG ĐỔI). Min cf2d626f KHÔNG flag theo cả 2 cách (+0,869/+1 —
  claimed chỉ vượt budget-end 1 s, dưới ngưỡng 60 s).
  be881850 KHÔNG flag (−4.179,042/−4.179); 22eb6192 KHÔNG flag (−1.252,050/−1.252);
  3e98bcf4 KHÔNG flag (−10.800,055/−10.800).

## §5. Phantom 21 + run 268 VẪN KHÔNG CÓ HÀNG + 5515853a BỊ PRUNE + cf2d626f Ở BIÊN

- Phantom (claimed null): **21** = GIỮ NGUYÊN (tập hợp giống hệt đợt 246/247/248/249).
  Tập hợp cũ 15 run 241–258 + 265/266/267 + 356a3fa1/add274a7/99f456df (claimed
  BỊ XÓA về NULL đợt 246, vẫn NULL — không backfill) GIỮ NGUYÊN.
- **Claimed wipe KHÔNG tiến triển thêm:** claimed của 356a3fa1/add274a7/99f456df VẪN
  NULL (tập hợp W không đổi về điểm này); started_at VẪN NULL;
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
  11:41Z); không có event nào trong slot 20:35:51Z 04/12 (nằm trong gap #25 đợt 232,
  17:35:51Z → 23:41:41Z); scheduler chết trong slot nên KHÔNG TẠO hàng, và không backfill
  sau khi hồi sinh. Kết luận: **hàng 268 KHÔNG BAO GIỜ được tạo** (khác phantom —
  phantom CÓ hàng); không thể khôi phục từ DB; parent/T10 ghi nhận (parent ghi nhận ở (l)-242).
  Run 268 KHÔNG đếm là phantom, không chiếm số CA.
- **5515853a BỊ PRUNE:** query job_runs theo run_id LIKE = 0 hàng lúc kiểm ~11:41Z
  07/12 — rơi khỏi cửa sổ (sched 1796027751 < min mới 1796038551) nên prune là đúng lượt;
  KHÔNG phải test F-219 đợt này (xem §9).
  3c2d601b VẪN 0 hàng — prune đợt 249 đứng. eede250a VẪN 0 hàng — prune đợt 248 đứng.
  a8d80553 VẪN 0 hàng — prune đợt 241 đứng.

## §6. OUTAGE — KHÔNG MỚI trong cửa sổ đợt 249 ĐẦY ĐỦ (gap max 1.799,945 s)

- Cửa sổ = dispatch 22eb6192 (08:35:51Z 07/12) → dispatch 3e98bcf4 (11:35:51Z 07/12).
  **34 event, 13 nhóm, 12 gap last-to-first** — nguồn `scheduler.events`
  (eid 13911–13944, LIÊN TỤC, timestamp monotonic — đọc tươi 11:41Z, đọc lại 11:52Z
  + 12:25Z sau khi dispatch event xuất hiện; xem §12).
  KHÔNG dùng `runtime.events` cho OUTAGE (eid 54k+, toàn message.internal;
  lag max của bảng đó KHÔNG được trích — xem §12 đợt 246).
- 12 gap (giây): 363,048 / 219,316 / 1.799,945 / 1.579,682 / 219,809 / 775,377 /
  1.024,267 / 1.579,901 / 219,698 / 1.799,919 / 30,806 / 1.186,114.
  **Max = 1.799,945 s < ngưỡng 1.900 s** → **KHÔNG CÓ OUTAGE MỚI**.
  Span cửa sổ 10.800,005 s.
  Kiểm chéo bằng SQL lag() trên scheduler.events: **1.799,944959 s, eid 13918 — KHỚP l2f**.
- OUTAGE MỚI: KHÔNG CÓ. Gap max 1.799,945 s (HB 08:45:34Z → HB 09:15:34Z) chỉ là nhịp
  danh nghĩa HB 30 phút — thiếu 100,055 s mới chạm ngưỡng 1.900 s.
  Tổng outage **GIỮ 22**.
- Gap 775,377 s (succeeded HB 09:45:34Z → requeued 22eb6192 09:58:29Z): **reboot #208→#209
  (09:57:31Z) NẰM TRONG gap** — scheduler hồi sinh NHANH: event đầu sau reboot là
  requeued_after_restart eid 13927 @09:58:29Z, chỉ btime + 58,590 s; KHÔNG có slot HB nào mất
  quanh reboot (HB 192ba5c5 @09:45:34Z trước, HB f0f8dd5d @10:15:34Z sau — cả hai
  đúng giờ). **KHÔNG có im lặng trước reboot lần này** (khác OUTAGE #22): event cuối
  trước reboot là succeeded HB 09:45:34Z; reboot 11m57s sau đó — khoảng yên
  bình thường giữa các event (không có nhóm HB nào vắng mặt). T7 ghi nhận như quan sát,
  không suy diễn cơ chế.
- Gap 1.799,919 s (HB 10:45:34Z → HB 11:15:34Z): nhịp danh nghĩa HB 30 phút
  — KHÔNG phải outage (dưới ngưỡng ~100 s).
  Gap 1.579,682 s (HB 09:15:34Z → FP-16 09:41:54Z) và 1.579,901 s (HB 10:15:34Z →
  FP-17 10:41:54Z): khoảng yên trước FP — KHÔNG phải outage.
  Gap 1.024,267 s (reattached 22eb6192 09:58:29Z → HB 10:15:34Z): khoảng yên sau
  requeue — KHÔNG phải outage.
  Gap 30,806 s (HB 11:15:34Z → succeeded 22eb6192 11:16:04Z): run kết thúc ngay sau
  HB — KHÔNG phải outage.
  Gap 1.186,114 s (succeeded 22eb6192 11:16:04Z → dispatch 3e98bcf4 11:35:51Z): khoảng yên
  trước khi run mới dispatch — KHÔNG phải outage (event dispatch đọc lại 2 lần, đã có đủ).
- Slot health cửa sổ đợt 249: HB **6/6 đúng giờ** (finished = sched − 316 s,
  slot 08:50:50, 09:20:50, 09:50:50, 10:20:50, 10:50:50, 11:20:50Z)
  **+ 0 trễ + 0 mất**; FP **3/3 đúng giờ** (FP-15/16/17; finished = sched)
  **+ 0 trễ + 0 mất**; DR **0/3 slot** (09:00/10:00/11:00Z — DR VẪN TẮT).
  Cửa sổ **KHÔNG LÀNH** (DR 0/3 — tiền lệ đợt 233/246/248/249: cùng hồ sơ HB 6/6 + DR 0/3 +
  FP 3/3, cũng KHÔNG LÀNH); chuỗi slot-lành **0 → 0**.
  Lũy kế HB 969 → 975, DR 482 → 482.
- **Kiểm lại hồi tố cửa sổ 248 (mẫu OUTAGE #20/#21/#22):** đọc lại eid 13881–13911 lúc
  11:47Z — 31 event, timestamp KHỚP T7-249 từng số, KHÔNG có event xuất hiện muộn bên
  trong cửa sổ; gap max VẪN **1.799,970 s** < 1.900 s — KHỚP §14.2-249 (p) của parent;
  KHÔNG CÓ OUTAGE MỚI hồi tố.
- **Khoảng brief [05:26:19Z, 07:39:45Z) — TIỀN ĐỀ BRIEF SAI, ĐÃ KIỂM TRÊN ĐĨA:**
  khoảng này = [btime #207, btime #208) = cửa sổ (m) #207 theo §14.2-249 (d),
  KHÔNG phải cửa sổ dispatch của đợt 249 ([08:35:51Z, 11:35:51Z)). Events trong khoảng
  brief: eid 13881–13900 (8 nhóm, 7 gap l2f: 363,010 / 219,905 / 1.799,944 / 1.579,991 /
  219,481 / 1.799,905 / 644,899); gap max = **1.799,944 s** < 1.900 s — KHÔNG CÓ OUTAGE
  MỚI trong khoảng brief. Số gap max 1.799,970 s trong brief THUỘC cửa sổ
  [05:35:51Z, 08:35:51Z), không thuộc khoảng brief. **Cả 3 cửa sổ đều < 1.900 s —
  verdict KHÔNG MỚI đứng với mọi định nghĩa; parent quyết định nghĩa cửa sổ ở §14.2-250**
  (bài học đứng: brief có thể mang tiền đề sai — kiểm trên đĩa trước khi chấp nhận).

## §7. (m) thô — #209 (FINAL-eligible — T2-250 quyết) + #208 (RỖNG) + #210 (RỖNG tới nay)

- **#209: 58,590 / 58,723 / 58,801 ms** (chính xác 58,589.684 / 58,722.911 / 58,800.879 ms;
  btime NGUYÊN /proc/stat 1796637451 = 09:57:31Z; requeue eid 13927 / dispatched eid 13928 /
  reattached eid 13929 — run 22eb6192 ĐÃ FINISHED SUCCEEDED → FINAL-eligible;
  **T2-250 quyết FINAL #209**; (m) #209 chưa từng được đo trước đây — đây là số đo ĐẦU TIÊN
  của #209, không có neo cũ để khớp). #209 nhanh hơn
  #205 5.963 ms ở leg 1 — KHÔNG phải chậm nhất.
- **#208: RỖNG** — không có event requeued_after_restart nào trong [btime #208, +600 s]
  = [1796629185, 1796629785] (T7-249 + T2-249 §16 đồng ý; parent-249 (d): "#208 RỖNG tới nay
  nhưng KHÔNG FINAL (boot còn sống lúc T2 kiểm; #208 đã chết 09:57:31Z giữa đợt → T2-250
  chốt FINAL)"). **T2-250 chốt FINAL #208 = RỖNG (tiền lệ #204/#207).**
  Đính chính (n)-249 (2): T7-249 §1/§7 ghi "T2-249 chốt FINAL #208" là VƯỢT — chỉ #207 là
  FINAL đợt 249; #208 RỖNG, chưa đủ điều kiện FINAL lúc đó. T7-250 chỉ giao số thô +
  tính RỖNG, KHÔNG phán FINAL.
- **#210: RỖNG TỚI NAY** — không có event requeued_after_restart nào trong [btime #210, +600 s]
  = [1796643084, 1796643684]; events trong khoảng chỉ có reconciled/dispatched
  (eid 13943–13944: run 3e98bcf4 dispatch TƯƠI trên #210, không requeue); cửa sổ +600 s đã
  đóng 11:41:24Z, đọc lại 11:52Z + 12:25Z VẪN không có event mới; run 3e98bcf4 VẪN ĐANG CHẠY
  trên #210 — nếu reboot xảy ra sau trong đợt 250, #210 có thể có requeue (T2-250/T7-251
  kiểm lại). KHÔNG có run vcut nào đang chạy lúc reboot #210 nên (m) #210 RỖNG tới nay là
  kết quả đúng, không phải thiếu dữ liệu.
- **#207: FINAL = 0** (parent-249 (d) — 0 requeue trong cửa sổ ĐẦY ĐỦ [05:26:19Z, 07:39:45Z)).
- Ledger requeue: **16 event** (was 13 — +3 mới cho #209: eid 13927/13928/13929);
  không có event nào cho #198, #201, #204, #207, #208, #210.
  n (m): 105/122 sau (m)-249 (parent chấp nhận FINAL #207 = 0 ở §14.2-249 (d));
  T2-250 quyết #208/#209 — T7 chỉ giao số thô + tính FINAL-eligible/RỖNG.
- Boot sống: #207 sống 8.006 s; #208 sống 8.266 s (2h17m46s); #209 sống 5.633 s (1h33m53s);
  #210 uptime ~55 phút lúc T7 nộp cờ (đang sống).
  Reboot #208→#209 lần 28 + #209→#210 lần 29 — KHÔNG lên kế hoạch; số thứ tự T01-250
  xác nhận từ chuỗi survey (T7 chỉ xác minh btime + boot_id trực tiếp).

## §8. F-218 — 34 (ĐỀ XUẤT); chuỗi 14; (c2) GIỮ 11 (không có trường hợp mới)

- F-218: tổng trường hợp viết-lại-không-event **33 → 34** (case #34 = 22eb6192 —
  ĐỀ XUẤT của T7-250; parent quyết ở §14.2-250).
  Chuỗi liên tiếp **13 → 14**.
- **KHÔNG ĐẾM LẠI be881850:** be881850 ĐÃ LÀ trường hợp thứ 33 theo parent-248 (c).
  T7-250 chỉ kiểm lại độc lập (KHÔNG ĐỔI — xem §4), không đếm thêm. Bài học: một run
  không được đếm 2 lần; đối chiếu số F-218/(c2) với quyết (c) của đợt TRƯỚC trước khi ghi
  (bài học nháp sai đợt 247 — xem §12 đợt 248).
- 34 trường hợp tích lũy (33 số parent-adopted + 1 đề xuất): 228, 229, 230, 232, 233, 234, 235, 236,
  237, 238, 239, 259, 260, 261, 262, 263, c2d2b185, 7f614cad, c1d8e8b8, 917d0ef6,
  4b8f96db, 7d25f2d2, fd0e55a1, 7b70952e, e3573788, 73f196fd, 91a1de22, 8ca661ca = 28,
  3568b51d = 29, d93170b1 = 30, 01f9f23f = 31, fa6949e4 = 32, be881850 = 33 (parent-adopted
  ở 248), 22eb6192 = 34 (MỚI ở 250, ĐỀ XUẤT).
  **661f01ed KHÔNG được parent tính là trường hợp F-218** (T7-246/247 ghi #30 = 661f01ed —
  parent-246 (c) quyết #30 = d93170b1; lý do loại trừ chưa được parent nêu — T7 ghi nhận
  như quan sát, không suy diễn; xem §12 đợt 248).
- (c2): **GIỮ 11** — 22eb6192 cf 65 s KHÔNG phải trường hợp (c2) (ngoài khoảng 5..9 s);
  không có trường hợp (c2) mới đợt này.
  11 trường hợp (c2): c2d2b185 −8; 917d0ef6 −7; 4b8f96db −8; fd0e55a1 −6; 7b70952e −9;
  e3573788 −7; 73f196fd −5; 3568b51d −8; d93170b1 −7; fa6949e4 −7; be881850 −6 (KHÔNG ĐỔI).
  Khoảng (c2) GIỮ 5..9 s (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự mở rộng —
  fail-closed; 91a1de22 sub-5 VẪN NGOÀI (c2); 01f9f23f sub-5 VẪN NGOÀI (c2)).
- Run 3e98bcf4 chưa có claimed-cuối (đang chạy) — KHÔNG phải trường hợp F-218/(c2)
  lúc này; T7-251 kiểm lại khi run kết thúc.
- Run 264 VẪN không phải trường hợp (claimed = dispatch; dispatched event eid 13256
  @claimed+0,066 s TỒN TẠI).

## §9. F-219 — cf2d626f Ở ĐÚNG BIÊN KHÔNG BỊ PRUNE; luật "<" THẮNG; mô hình min GIỮ

- **cf2d626f (sched 1796038551 = max−604800 CHÍNH XÁC) KHÔNG BỊ PRUNE** — 1 hàng
  job_runs lúc kiểm ~11:41Z 07/12. Prune KHÔNG xảy ra khi run rơi xuống ĐÚNG biên
  đợt này — luật "<" (giữ run ở đúng biên) **THẮNG** lần thứ 4 liên tiếp.
  Chuỗi F-219: **22–5 → 23–5 (28 đợt)** — thắng lại sau 1 lần thua đợt 246 (69c6ca43
  ở đúng biên BỊ PRUNE); các lần thắng trước là đợt 247 (eede250a), đợt 248 (3c2d601b)
  và đợt 249 (5515853a).
- Mô hình cửa sổ "min = max − 604800" **GIỮ đợt này**: span thực = **604.800 s**
  (min hiện tại cf2d626f 1796038551 = max − 604.800, đúng biên; đợt thứ 4 liên tiếp
  giữ mô hình sau khi VỠ ở đợt 246 với span 594.000 s). T7 ghi nhận như quan sát;
  T1-250 quyết có đổi định nghĩa cửa sổ không.
- Dữ liệu hỗ trợ: vcut 56 run; HB 7 ngày 224 hàng (was 224 — +6 mới − 6 rơi khỏi cửa sổ,
  net 0; GROUP BY sched trong cửa sổ mới = 0 hàng trùng; min 1796039450, max 1796642450;
  0 hàng dưới biên mới — xem §12);
  DR run 23 trong cửa sổ mới (was 26, −3), sched max 1796119200, min 1796040000;
  scheduler.events 1.375 hàng, min_eid 12.570 (was 12.525, +45), max_eid 13.944
  (was 13.911, +33); net −12 = −45 prune đầu thấp + 33 mới (đọc tươi 11:47Z — gom 34 event
  cửa sổ 249 đầy đủ, eids 13911-13944; đọc lại 12:25Z max_eid 13.955 — event mới của đợt 250).
  Terminal signals 32 hàng (was 32; +1 mới — signal 22eb6192 @1796642164 — −1 prune
  = signal 5515853a @1796037779, net 0), max ts 1796642164.

## §10. DR — VẪN TẮT; T56-250 đang làm việc trên POSTBOOT #210

- deterministic-doctor: `enabled=false`, `next_run_at_utc` 1796288400 (đã quá hạn),
  `last_run`/`last_success` 1796119200 — KHÔNG ĐỔI (đọc tươi jobs).
- T56-250: `round250-t56/` TỒN TẠI lúc T7 kiểm (~11:43Z) — T56 đang làm việc
  trên POSTBOOT #210; T7 chỉ ghi nhận, không phán thay T56.
- DR run 23 trong cửa sổ 7 ngày mới (was 26, −3), sched max 1796119200, min 1796040000;
  DR slot 0/3 trong cửa sổ đợt 249; lũy kế DR 482 → 482.
- DR VẪN TẮT — parent/T5 quyết có bật lại không.

## §11. Gate W1/DECODE — T7-250: 0 vi phạm của T7 (1 cửa DECODE ~40,5 phút, T7 CHỜ)

- Marker `DECODE-MEASURING` xuất hiện 1 lần trong lúc T7 làm việc:
  cửa duy nhất: 11:44:37Z–~12:25:22Z (~40,5 phút, 2.431 s theo waiter đo trực tiếp —
  P3-250 driver: long/normal-a/normal-b/normal-c att1 đều exit=0 — T7 CHỜ, kiểm mỗi ~30 s
  bằng waiter nền, 12:25:22Z SẠCH — bắt đầu ghi; giống tiền lệ đợt 247/248/249 chờ ~40 phút).
  Lần ghi appendix chunk 4 bị CHẶN ĐÚNG lúc ~11:44:5xZ (gate check trong CÙNG lệnh với lệnh ghi —
  marker đã lên 11:44:37Z; file appendix KHÔNG được ghi thêm lúc đó).
  Appendix chunk 1–3 đã ghi xong TRƯỚC khi cửa mở (gate CLEAR lúc kiểm, mtime kiểm trực tiếp) — SẠCH.
  Mọi lần ghi từ đó kiểm 8+ marker trong CÙNG lệnh exec (abort nếu có marker).
- 8+ marker: repo `W1-ACTIVE`; repo `DECODE-MEASURING`; repo docs `W1-ACTIVE`;
  repo docs `DECODE-MEASURING`; hidden `W1-ACTIVE`; hidden `DECODE-MEASURING`;
  `round250-*/W1-ACTIVE`; `round250-*/DECODE-MEASURING`.
- W1: 0 cửa quan sát được trong lúc T7 làm việc (không có cửa W1 nào mở).
- T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán (chuỗi DECODE do parent giữ).
- Các lần ghi của T7 sau khi gate sạch: appendix chunk 4–5 + chạy appendix, LIMITS.md (4 chunk),
  .done, paths — tất cả đều kiểm gate trong cùng lệnh.

## §12. Sự kiện ngoại lệ — đổi worker CÓ event + created_at lần 6 + dispatch nhanh + tiền đề brief sai + FP chạy-trùng + chờ cửa DECODE

1. **Đổi worker CÓ event (22eb6192):** worker 38a12e9f → 4da69408 kèm requeue/dispatched/
   reattached eid 13927/28/29 sau reboot #209 + gen ĐỔI (10f363a1… → 22316c8e…) —
   GIỐNG fa6949e4 (đổi CÓ event requeue sau reboot #206), KHÁC be881850 (đổi KHÔNG event,
   gen KHÔNG đổi). Reboot #209 xảy ra GIỮA ĐỢT (run đang chạy) nên giải thích được đổi
   worker + viết lại started/gen. T7 ghi nhận như quan sát, không suy diễn cơ chế —
   parent/T1 quyết.
2. **created_at = claimed-cuối — mẫu lần 6** (xem §2): 4da69408 = 1796642099.
3. **T7 tự đính chính giờ finished 22eb6192:** tính bằng date -u -d @1796642164 =
   11:16:04Z (không tính nhẩm — bài học đợt 246/247/248/249). Mọi mốc giờ trong LIMITS này
   đều qua date -u -d @<epoch>, không tính nhẩm.
4. **Ghi chú đếm sub-60:** W249 24 run / 255 (gồm be881850 cf 6); W250 23 run / 199
   (TRỪ 5515853a cf 56 rời khỏi cửa sổ; 22eb6192 cf 65 không phải sub-60) — số lượng −1,
   tổng −56; đếm thủ công từng cf KHỚP script (xem S1). Tổng cf 9.068 → 9.077
   (+65 − 56). Chuỗi A 10 → 11 (thêm 22eb6192 cf 65).
5. **HB 7 ngày 224 → 224 (net 0):** +6 mới (6 run HB cửa sổ 249) − 6 rời khỏi cửa sổ
   (6 hàng HB có sched trong [1796027751, 1796038551) — 1796028650/1796030450/1796032250/
   1796034050/1796035850/1796037650; GROUP BY sched 0 trùng; min mới 1796039450, max
   1796642450). So sánh: T7-249 ghi chuyển 222 → 224 (net +2) — lần này net 0 vì đủ 6 hàng
   rời khỏi cửa sổ.
6. **Event dispatch run 250 xuất hiện NHANH:** lượt đọc đầu ~11:41Z (5–6 phút sau dispatch)
   ĐÃ thấy eid 13943 reconciled @11:35:51.024 + eid 13944 dispatched @11:35:51.055; đọc lại
   ~11:52Z + ~12:25Z max_eid tăng lên 13952/13955 (event MỚI của đợt 250). KHÁC đợt 249
   (dispatch xuất hiện muộn). Bài học (p)-249 VẪN được áp dụng: T7 đọc lại 2 lần trước khi
   chốt OUTAGE.
7. **Event xuất hiện muộn VẪN TỒN TẠI:** lượt đọc ~11:52Z chỉ thấy tới eid 13944, nhưng đọc
   lại ~11:52:05Z đã thấy eid 13945–13952 (@11:41:54–11:45:34Z) — bảng events trễ vài phút
   sau giờ thực; T7 đọc lại trước khi chốt mọi verdict có cutoff (OUTAGE + (m) #210).
8. **FP CHẠY-TRÙNG Ở ĐỢT 250 (CHO T7-251):** slot FP 11:41:54Z có 2 run — e9a3360f dispatched
   @11:41:54.334 + succeeded @11:41:54.941 VÀ 5ddc9298 dispatched @11:41:55.172 + succeeded
   @11:41:55.550 (không có reconciled riêng cho run thứ 2) — mẫu chạy-trùng như FP-18 đợt 244;
   NẰM NGOÀI cửa sổ 249 (sau dispatch 250) nên KHÔNG ảnh hưởng verdict đợt này; T7-251 kiểm
   tra FP-18 đợt 250.
9. **Tiền đề brief SAI về cửa sổ OUTAGE:** brief ghi "cửa sổ ĐẦY ĐỦ đợt 249
   ([05:26:19Z, 07:39:45Z)" + "gap max đợt 249 là 1.799,970 s" — kiểm trên đĩa:
   [05:26:19Z, 07:39:45Z) = [btime #207, btime #208) = cửa sổ (m) #207 theo §14.2-249 (d),
   gap max thật là 1.799,944 s (KHÔNG phải 1.799,970 s — số đó thuộc cửa sổ
   [05:35:51Z, 08:35:51Z)); cửa sổ dispatch đúng của đợt 249 là [08:35:51Z, 11:35:51Z),
   gap max 1.799,945 s (xem §6). Cả 3 cửa sổ đều < 1.900 s — verdict KHÔNG MỚI đứng với
   mọi định nghĩa; parent quyết định nghĩa ở §14.2-250 (bài học đứng: brief có thể mang
   tiền đề sai — kiểm trên đĩa trước khi chấp nhận).
10. **Appendix tự sửa 2 lỗi số TRƯỚC KHI CHẠY:** (1) S1b-cf2d626f-min ghi flag_disp −828,082
    (số của min CŨ 5515853a) — đúng là +0,869/+1 (tính lại bằng python trước khi chạy
    appendix); (2) S3d-gaps dùng so sánh bằng tuyệt đối với [219,481/1.799,905] — làm tròn
    đúng là [219,482/1.799,906] (T7-249 ghi trong dung sai 0,002) — đổi sang so sánh dung
    sai 0,002. Cả 2 lỗi đều bị bắt bằng kiểm chứng độc lập trước khi chạy script, không phải
    bằng FAIL của script (appendix chạy 187 check, 0 FAIL).
11. **Chờ cửa DECODE ~40,5 phút (11:44:37Z–~12:25:22Z):** lần ghi appendix chunk 4 bị chặn đúng
    lúc ~11:44:5xZ (gate check trong cùng lệnh); appendix chunk 1–3 đã ghi xong trước khi cửa
    mở (gate CLEAR lúc kiểm); T7 chờ bằng waiter nền, kiểm mỗi ~30 s, bắt đầu ghi khi gate
    SẠCH 12:25:22Z. Giống tiền lệ đợt 247/248/249 chờ ~40 phút.
12. **Kiểm lại sau khi chờ gate (~12:26Z):** run 3e98bcf4 VẪN running (finished NULL,
    claimed = started = sched, worker 69a1fe53 KHÔNG đổi — kiểm lại muse.db) — kết luận
    "CHƯA PHÁN" vẫn đúng; boot VẪN #210 (boot_id 04048042) — không có reboot mới trong lúc chờ;
    T01-250/T2-250 CHƯA nộp LIMITS lúc T7 nộp cờ — T2-250 phán FINAL (m) #208/#209 sau,
    T7 chỉ giao số thô + tính FINAL-eligible/RỖNG.

## §13. Ghi chú + nguồn

- Nguồn: §14.2-249 parent (agg 124.899 B / `42713c97`, 365 dòng, đợt sạch #32,
  parent-249 = 33); GAP §176 (T01-249 append; GAP 1.912.569 B / `9fa56c74`, 3.244 dòng —
  T01-250 CHƯA append §177 lúc T7 kiểm); agg-248 ổn định 109.300 B / `a1ce72bd`, 381 dòng.
- Số liệu đợt 250 chờ T10-250 tổng hợp; T7 chỉ phán CA/OUTAGE/(m)-thô/DR trong phạm vi brief.
- **Đối chiếu T01:** T01-250 CHƯA nộp LIMITS lúc T7 nộp cờ; selfcheck-postboot-250t01-boot-
  04048042.txt (11:42:48Z) KHỚP T7 từng số: btime #210 1796643084 = 11:31:24Z, boot_id
  `04048042-18bf-4493-9ce7-7dbc4b526508`, lib 6/6 (KHÁC #208 trần: lib 0/6). T01-250 xác minh
  survey #210 sau — parent quyết marker ở §14.2-250.
- **Đối chiếu T2:** (m) #209 thô của T7 (58,590/58,723/58,801 ms) CHỜ T2-250 quyết FINAL;
  (m) #208 RỖNG của T7 KHỚP T2-249 §16; T2-250 chưa công bố số (m) của mình lúc T7 nộp cờ
  (không có LIMITS T2-250) — đối chiếu đầy đủ đợi T2-250 nộp; T2-250 phán FINAL #208/#209
  (một RỖNG, một FINAL-eligible theo T7).
- T7 nộp cờ lúc ~12:27Z 07/12 (trong hạn nộp sớm ~13:35Z; chậm hơn thường lệ do CHỜ
  1 cửa DECODE ~40,5 phút).
- File đổi: `docs/PHASE9_ROUND250_T7_LIMITS.md` + `.done` (0 B) + evidence
  `hidden_files/round250-t7/appendix250.py` + `appendix250.txt` (187 check, 0 FAIL).
  Paths: `phase9-round250-t7.txt` (2 entry). KHÔNG PUSH.
