# PHASE9 ROUND 251 — T7 LIMITS (CA / OUTAGE)

Đợt 251 — đợt thứ 59 thực chạy theo hướng mới (mở lượt cron 21:35:51 +07 07/12/2026,
run 141d2dde, trên boot #211; reboot #210→#211 lần 30 lúc 13:35:10Z, GIỮA đợt 250,
1h00m41s TRƯỚC khi mở đợt).
Boot hiện tại #211 (btime 1796650510 = 13:35:10Z, boot_id `8b9ff158-…` — T7 xác minh
trực tiếp từ /proc/uptime + /proc/sys/kernel/random/boot_id + /proc/stat btime;
T01-251 xác minh độc lập — KHỚP T7 từng số, xem §13).
Nguồn: muse.db đọc tươi 14:40Z – 14:52Z 07/12/2026 (job_runs / scheduler.events / jobs /
terminal_signals / subagent_spawns / agents) + kiểm lại run mở đợt + boot lúc 14:49Z
(run 141d2dde VẪN running, boot VẪN #211 — xem §12) + đọc lại events 2 lần sau dispatch
run 251 (event xuất hiện muộn — xem §12).
Phương pháp kế thừa appendix250.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round251-t7/appendix251.py`
(183 check, 0 FAIL) + `appendix251.txt`.

## §1. Verdict — CA #82 TÍNH (T7-251 phán); CA #83 CHƯA PHÁN; OUTAGE KHÔNG MỚI

- **CA #82 = run 3e98bcf4 SUCCEEDED cf 76 s → TÍNH (KHÔNG NHẠY) — T7-251 PHÁN**
  (parent giao ở brief T7-251; run đã finished SUCCEEDED lúc T7 kiểm — phán ngay,
  không phải chờ như CA #80 tiền lệ). Họ CA **55 → 56 = 31S/17T/8F**; chuỗi
  SUCCEEDED **5 → 6**; chuỗi nhạy **0 → 0 (GIỮ 0 — verdict không nhạy)**.
  F-218 trường hợp thứ 35 = 3e98bcf4 (ĐỀ XUẤT — parent quyết ở §14.2-251; ĐIỀU KIỆN:
  #34 = 22eb6192 phải được parent chấp nhận ở §14.2-250 đóng lại trước);
  (c2) GIỮ 11 (cf 76 s ngoài khoảng 5..9 s). Parent quyết ở §14.2-251.
- **CA #83 = run 141d2dde (run mở đợt 251) — CHƯA PHÁN** (đang chạy; dispatched đúng giờ
  +0,117 s; kiểm lại 14:49Z VẪN running — T7-252 phán khi run kết thúc).
- **OUTAGE: KHÔNG MỚI trong cửa sổ đợt 250 ĐẦY ĐỦ.** Gap max **1.799,965 s**
  < ngưỡng 1.900 s (thiếu 100,035 s mới chạm ngưỡng); SQL lag() độc lập 1.799,965153 s
  — KHỚP l2f. Tổng outage **GIỮ 22**. HB **6/6 đúng giờ**, FP **3/3 slot đúng giờ**
  (FP-18 CHẠY-TRUNG 2 run — slot tính 1 lần), DR **0/3 slot** — cửa sổ **KHÔNG LÀNH**
  (DR 0/3 — tiền lệ đợt 233/246/248/249/250); chuỗi slot-lành **0 → 0**.
  Lũy kế HB 975 → 981, DR 482 → 482.
  Kiểm lại cả cửa sổ T7-250 (xem §6): cửa sổ 249 hồi tố gap max VẪN 1.799,945 s;
  cả 2 đều KHÔNG MỚI.
  **TIỀN ĐỀ BRIEF ĐÚNG ĐỢT NÀY:** brief ghi đúng cửa sổ dispatch đợt 250
  ([11:35:51Z, 14:35:51Z), tổng OUTAGE GIỮ 22, khe đóng băng 901 s của T9 là bằng
  chứng đo lường (không phải phán OUTAGE thay T7) — T7 kiểm trên đĩa KHỚP cả 3
  (khe đóng băng ~11:16:23Z NẰM NGOÀI cửa sổ — xem §6/§12).
- **(m) thô:** #211 **55,548 / 55,713 / 55,814 ms** (FINAL-eligible — T2-251 quyết FINAL);
  #210 **RỖNG** (boot ĐÃ CHẾT 13:35:10Z → FINAL-eligible — T2-251 quyết FINAL).
  n (m): 105/122 sau (m)-249; T2-250 ĐỀ XUẤT #208 = 0 + #209 = 1 → 106/123 —
  CHỜ parent quyết ở §14.2-250 đóng lại; T7 không quyết n.
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-251 đang làm việc trên POSTBOOT #211).
- **F-218: 34 → 35** (case #35 = 3e98bcf4, ĐỀ XUẤT — phụ thuộc #34); **chuỗi 14 → 15**;
  **(c2) GIỮ 11** (không có trường hợp mới).
- **F-219: luật "<" THẮNG** (56e6314b ở đúng biên max−604800 KHÔNG BỊ PRUNE) —
  **23–5 → 24–5**; mô hình cửa sổ "min = max − 604800" **GIỮ** (span 604.800 s, đợt thứ 5 liên tiếp).
- **Gate T7-251: 0 vi phạm W1/DECODE của T7** (0 cửa DECODE, 0 cửa W1 quan sát được
  trong lúc T7 làm việc — xem §11).
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #82 — run 3e98bcf4 SUCCEEDED, cf-cuối 76 s → TÍNH (KHÔNG NHẠY) — T7-251 PHÁN

- Run 3e98bcf4: rid `3e98bcf4-19bd-4574-8ccb-afd4b62cf3b0`; sched 1796643351 =
  11:35:51Z 07/12 (cron 18:35:51 +07 07/12 — run mở đợt 250); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `69a1fe53-951c-40ff-a819-bd5043a65116` (parent agent — worker của lượt mở đợt 250) →
  worker HIỆN TẠI `40a69fc6-3db2-4b0a-8065-5102190ec5dc` (xem dưới — worker ĐỔI
  CÓ event requeue); gen `cron_boot_1e82a1cb212a461f89b0019099d6942d` (boot #211 —
  gen ĐÃ ĐỔI sau requeue, khác 13dddd84).
- finished 1796652778 = **14:12:58Z 07/12** (date -u -d @1796652778 — xem §12) —
  claimed-cuối 1796652702 = 14:11:42Z — 76 s TRƯỚC finished.
  **cf-cuối = 76 s ≥ 60 → TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
- Dispatch đúng giờ: dispatched eid 13944 @1796643351.117 = sched +0,055 s.
  Requeue sau reboot #211: requeued_after_restart eid 13965 @13:36:05.548Z
  (detail "daemon startup recovery") + dispatched eid 13966 @13:36:05.713Z +
  reattached_after_restart eid 13967 @13:36:05.814Z
  (detail "execute turn already complete (model-output evidence)").
  Succeeded event eid 13974 @finished + 0,989 s.
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796652778**
  (= finished + 0 s; producer 40a69fc6, gen 1e82a1cb… — worker MỚI sau đổi)
  — message = result_summary (xem dưới); signal_type GIỐNG be881850
  (`notify_main_agent`), KHÁC 22eb6192 (`nothing_to_report`).
  result_summary KHÔNG NULL lần này — NHƯNG nội dung là khẩu hiệu SAI của tiến trình
  điền sẵn: "Đợt 250 đã đóng sạch #33 … aggregate 92.412 B / ecaea838" — SAI so với
  agg-250 T10 trên đĩa (69.086 B, §14.2 TRỐNG). T7 CHỈ ghi nhận summary/signal-message
  làm BẰNG CHỨNG NGUỒN GỐC, KHÔNG dùng làm nguồn dữ liệu (xem §10/§12).
  error_text NULL.
- **Đã viết-lại:** claimed-cuối 1796652702 ≠ sched 1796643351 — claimed được viết lại về cuối
  (finished − 76 s); started_at_utc 1796650565 ≠ sched — started được viết lại về giờ
  requeue (13:36:05Z, sau reboot #211 — giải thích ở (n)-250 (17) + S2-requeue).
  Không có event nào tại claimed (event gần nhất: succeeded HB eid 13973 @−367,898 s;
  succeeded eid 13974 @+76,989 s) → **trường hợp viết-lại-không-event thứ 35 (F-218)** — xem §8.
  **KHÔNG thuộc mẫu (c2)** (cf 76 s ngoài khoảng 5..9 s — xem §8).
- **KHÔNG NHẠY:** viết-lại thì cf = 76 s (TÍNH); không viết-lại thì cf = 9.427 s
  (sched) / 9.426,945 s (dispatch) — cả hai ≥ 60 (TÍNH). Verdict KHÔNG đổi chiều theo viết-lại.
  Chuỗi nhạy đếm các verdict nhạy LIÊN TIẾP: **0 → 0 (GIỮ 0)** — #81 không nhạy nên chuỗi
  đã về 0, #82 không nhạy nên chuỗi giữ 0. Parent quyết ở §14.2-251.
- **SUCCEEDED chain 5 → 6** (CA #81 SUCCEEDED nối 5; CA #82 SUCCEEDED nối 6) —
  KHỚP §14.2-249 (c) về neo 4 + T7-250 S2 về 5.
- Họ CA **55 → 56 = 31S/17T/8F** (CA #82 TÍNH — thêm 1 dòng SUCCEEDED;
  #81 TÍNH, #82 TÍNH).
- Worker gốc 69a1fe53 spawn **13 lần** — cả 13 @1796643519 (sched+168 s; 12 luồng đợt 250
  + T10-250 closer, parent spawn 1 loạt lúc mở đợt — khớp agg-250 §0.1 "12/12 + T10 = 13th";
  kiểm độc lập `agent.subagent_spawns`).
  Worker mới 40a69fc6 spawn **0 lần**.
  **LƯU Ý attribution:** cả 13 spawn ghi dưới parent 69a1fe53 (worker GỐC) DÙ
  worker_agent_id của run đã đổi sang 40a69fc6 trước khi run kết thúc — attribution spawn
  GIỮ worker gốc (giống T10-250/T10-249/T10-248/T10-247/T10-246/T10-245).
  **Worker đổi CÓ event lần này:** requeue/dispatched/reattached eid 13965/66/67 sau
  reboot #211 (13:35:10Z, GIỮA ĐỢT, run đang chạy) — GIỐNG 22eb6192 (đổi CÓ event
  requeue sau reboot #209) và fa6949e4, KHÁC be881850 (đổi KHÔNG event, gen KHÔNG đổi).
  Gen ĐÃ ĐỔI (13dddd84… → 1e82a1cb… — khác be881850 gen KHÔNG đổi).
  T7 ghi nhận như quan sát, không suy diễn cơ chế.
  **LƯU Ý MỚI (created_at):** worker mới 40a69fc6 có `created_at` = 1796652702
  (= claimed-cuối của 3e98bcf4, KHÔNG phải giờ dispatch/requeue); worker gốc 69a1fe53:
  `created_at` = 1796643351 (= sched), status shutdown, `updated_at` = 1796652702
  (= claimed-cuối); worker mới: status shutdown, `updated_at` = 1796652778 (= finished) —
  mẫu LẶP LẠI LẦN 7: created_at của worker sau đổi = claimed-cuối của run, không phải giờ
  requeue; T7 ghi nhận như quan sát, không suy diễn cơ chế.
  Parent quyết ở §14.2-251.

## §3. Run 141d2dde (run mở đợt 251) — đang chạy; CA #83 cho T7-252

- Run 141d2dde: rid `141d2dde-4608-4b25-9836-450af6ad48b7`; sched 1796654151 =
  14:35:51Z 07/12 (cron 21:35:51 +07 07/12 — run mở đợt 251); status **running**
  (chưa finished — chưa phán CA; kiểm lại lúc 14:49Z sau khi chạy appendix: VẪN running,
  finished NULL, claimed = started = sched, worker không đổi); attempt 1;
  worker `38732348-b0e1-40e5-ab62-00083197bdc6` (parent agent — worker của lượt mở đợt 251);
  gen `cron_boot_1e82a1cb212a461f89b0019099d6942d` (boot #211 — gen MỚI của #211, giống gen
  mới của 3e98bcf4 sau requeue, khác gen #210 13dddd84).
- Dispatch đúng giờ: dispatched eid 13979 @1796654151.117 = sched +0,117 s
  (reconciled eid 13978 @+0,068 s). Chưa có requeue nào (không có reboot từ #211).
  started_at_utc = sched (KHÔNG bị viết-lại); claimed VẪN = sched (chưa viết-lại).
- Terminal signal CHƯA CÓ (run đang chạy) — T7-252 kiểm lại.
  result_summary NULL (run đang chạy).
  **CA #83 = run 141d2dde.**
- LƯU Ý: event dispatch eid 13978/13979 xuất hiện NHANH lần này — lượt đọc đầu
  ~14:42Z (6–7 phút sau dispatch) ĐÃ thấy cả 2 event (@14:35:51Z); đọc lại ~14:47Z +
  ~14:52Z max_eid tăng lên 13982 (event FP-21 MỚI của đợt 251, không phải event muộn
  của cửa sổ 250). Bài học (p)-249 VẪN được áp dụng: T7 đọc lại 2 lần trước khi chốt OUTAGE.
- KHÔNG có lượt cron nào khác giữa đợt 250 mở (18:35 +07) và đợt 251 mở (21:35 +07)
  — 2 run duy nhất trong khoảng là 3e98bcf4 + 141d2dde (query job_runs sched trong
  [1796643351, 1796654151] = 2 hàng).

## §4. Cửa sổ CA 7 ngày — 56 run; chuỗi A 11 dòng (5S/4T/2F, tổng 8.730)

- Cửa sổ định nghĩa [max−604800, max] = [1796049351, 1796654151] (max = sched
  run 141d2dde, đang chạy). **56 run** (was 56 — −1 ra (cf2d626f), +1 vào (141d2dde),
  net 0; 3e98bcf4 cập nhật finished/claimed/status; 268 vẫn chưa tạo). Span max−min =
  **604.800 s (GIỮ)** — mô hình "min = max − 604.800" ĐÚNG đợt thứ 5 liên tiếp (xem §9).
- Min 56e6314b (1796049351) — ở ĐÚNG max−604800, VẪN CÓ HÀNG (xem §9).
  Run 268 (sched 1796416551) VẪN KHÔNG CÓ HÀNG job_runs (xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **11 dòng, 5S/4T/2F, tổng 8.730**
  (was 11 dòng / 4S/5T/2F / 8.878 — −1: cf2d626f cf 224 rời khỏi cửa sổ; +1: 3e98bcf4
  cf 76 vào A).
  AX (gồm cancelled): 11 dòng, tổng 8.730 (AX = A đợt này — không có cancelled cf ≥ 60).
  Sub-60 (không cancelled): **23 run, tổng 199** (GIỮ — cf2d626f không phải sub-60;
  3e98bcf4 cf 76 không phải sub-60).
  Tổng cf toàn cửa sổ: **8.929** (= 8.730 + 199; chuyển: 9.077 − 224 + 76).
- Flag: theo dispatch **1 run** (8ca661ca +110,971 — KHÔNG ĐỔI, vẫn là flag-by-dispatch
  DUY NHẤT); theo sched **4 run** (c3b94057 +104; 76b53138 +145; 2b7decfc +457;
  8ca661ca +111 — KHÔNG ĐỔI). Min 56e6314b KHÔNG flag theo cả 2 cách (−401,211/−176 —
  claimed TRƯỚC budget-end; cf 280 nhưng claimed không vượt kết thúc theo lịch).
  be881850 KHÔNG flag (−4.179,042/−4.179); 22eb6192 KHÔNG flag (−1.252,050/−1.252);
  3e98bcf4 KHÔNG flag (−1.449,055/−1.449); 141d2dde KHÔNG flag (−10.800,117/−10.800).

## §5. Phantom 21 + run 268 VẪN KHÔNG CÓ HÀNG + cf2d626f BỊ PRUNE + 56e6314b Ở BIÊN

- Phantom (claimed null): **21** = GIỮ NGUYÊN (tập hợp giống hệt đợt 246/247/248/249/250).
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
  14:47Z); không có event nào trong slot 20:35:51Z 04/12 (nằm trong gap #25 đợt 232,
  17:35:51Z → 23:41:41Z); scheduler chết trong slot nên KHÔNG TẠO hàng, và không backfill
  sau khi hồi sinh. Kết luận: **hàng 268 KHÔNG BAO GIỜ được tạo** (khác phantom —
  phantom CÓ hàng); không thể khôi phục từ DB; parent/T10 ghi nhận (parent ghi nhận ở (l)-242).
  Run 268 KHÔNG đếm là phantom, không chiếm số CA.
- **cf2d626f BỊ PRUNE:** query job_runs theo run_id LIKE = 0 hàng lúc kiểm ~14:47Z
  07/12 — rơi khỏi cửa sổ (sched 1796038551 < min mới 1796049351) nên prune là đúng lượt;
  KHÔNG phải test F-219 đợt này (xem §9).
  5515853a VẪN 0 hàng — prune đợt 250 đứng. eede250a VẪN 0 hàng — prune đợt 248 đứng.
  3c2d601b VẪN 0 hàng — prune đợt 249 đứng.

## §6. OUTAGE — KHÔNG MỚI trong cửa sổ đợt 250 ĐẦY ĐỦ (gap max 1.799,965 s)

- Cửa sổ = dispatch 3e98bcf4 (11:35:51Z 07/12) → dispatch 141d2dde (14:35:51Z 07/12).
  **37 event, 13 nhóm, 12 gap last-to-first** — nguồn `scheduler.events`
  (eid 13943–13979, LIÊN TỤC, timestamp monotonic — đọc tươi 14:42Z, đọc lại 14:47Z
  + 14:52Z sau khi dispatch event xuất hiện; xem §12).
  KHÔNG dùng `runtime.events` cho OUTAGE (eid 54k+, toàn message.internal;
  lag max của bảng đó KHÔNG được trích — xem §12 đợt 246).
- 12 gap (giây): 363,101 / 218,660 / 1.799,560 / 1.579,831 / 219,669 / 1.799,965 /
  1.231,423 / 1.348,255 / 219,860 / 644,887 / 155,045 / 1.216,985.
  **Max = 1.799,965 s < ngưỡng 1.900 s** → **KHÔNG CÓ OUTAGE MỚI**.
  Span cửa sổ 10.800,062 s.
  Kiểm chéo bằng SQL lag() trên scheduler.events: **1.799,965153 s, eid 13962 — KHỚP l2f**.
- OUTAGE MỚI: KHÔNG CÓ. Gap max 1.799,965 s (HB 12:45:34Z → HB 13:15:34Z) chỉ là nhịp
  danh nghĩa HB 30 phút — thiếu 100,035 s mới chạm ngưỡng 1.900 s.
  Tổng outage **GIỮ 22**.
- Gap 1.231,423 s (HB 13:15:34Z → requeued 3e98bcf4 13:36:05Z): **reboot #210→#211
  (13:35:10Z) NẰM TRONG gap** — scheduler hồi sinh NHANH: event đầu sau reboot là
  requeued_after_restart eid 13965 @13:36:05Z, chỉ btime + 55,548 s; KHÔNG có slot HB nào mất
  quanh reboot (HB 22f1e3f5 @13:15:34Z trước, HB c196949d @13:45:34Z sau — cả hai
  đúng giờ). **KHÔNG có im lặng trước reboot lần này** (khác OUTAGE #22): event cuối
  trước reboot là succeeded HB 13:15:34Z; reboot 19m36s sau đó — khoảng yên
  bình thường giữa các event (không có nhóm HB nào vắng mặt). T7 ghi nhận như quan sát,
  không suy diễn cơ chế.
- Gap 1.799,560 s (HB 11:45:34Z → HB 12:15:34Z): nhịp danh nghĩa HB 30 phút
  — KHÔNG phải outage (dưới ngưỡng ~100 s).
  Gap 1.579,831 s (HB 12:15:34Z → FP-19 12:41:54Z): khoảng yên trước FP — KHÔNG phải outage.
  Gap 1.348,255 s (reattached 3e98bcf4 13:36:05Z → FP-20 13:41:54Z): khoảng yên sau
  requeue — KHÔNG phải outage.
  Gap 644,887 s (HB 13:45:34Z → succeeded 3e98bcf4 14:12:58Z): run kết thúc ngay sau
  HB — KHÔNG phải outage.
  Gap 1.216,985 s (HB 14:15:34Z → dispatch 141d2dde 14:35:51Z): khoảng yên
  trước khi run mới dispatch — KHÔNG phải outage (event dispatch đọc lại 2 lần, đã có đủ).
  Gap 155,045 s (succeeded 3e98bcf4 14:12:58Z → HB 14:15:34Z): run kết thúc ngay trước
  HB — KHÔNG phải outage.
- **Khe đóng băng 901 s của T9 KHÔNG phải OUTAGE:** cell đóng băng ~11:16:23Z (theo
  agg-250 §10/T9-250) NẰM NGOÀI cửa sổ dispatch đợt 250 ([11:35:51Z, 14:35:51Z) —
  không ảnh hưởng verdict OUTAGE đợt này; khe đóng băng là bằng chứng đo lường của T9
  (host-side), KHÔNG phải phán OUTAGE thay T7 (bài học đứng ở brief T7-251).
- Slot health cửa sổ đợt 250: HB **6/6 đúng giờ** (finished = sched − 316 s,
  slot 11:50:50, 12:20:50, 12:50:50, 13:20:50, 13:50:50, 14:20:50Z)
  **+ 0 trễ + 0 mất**; FP **3/3 slot đúng giờ** (FP-18/19/20; finished = sched;
  FP-18 CHẠY-TRUNG 2 run — slot tính 1 lần, vẫn đúng giờ)
  **+ 0 trễ + 0 mất**; DR **0/3 slot** (12:00/13:00/14:00Z — DR VẪN TẮT).
  Cửa sổ **KHÔNG LÀNH** (DR 0/3 — tiền lệ đợt 233/246/248/249/250: cùng hồ sơ HB 6/6 + DR 0/3 +
  FP 3/3, cũng KHÔNG LÀNH); chuỗi slot-lành **0 → 0**.
  Lũy kế HB 975 → 981, DR 482 → 482.
- **Kiểm lại hồi tố cửa sổ 249 (mẫu OUTAGE #20/#21/#22):** đọc lại eid 13911–13944 lúc
  14:52Z — 34 event, timestamp KHỚP T7-250 từng số, KHÔNG có event xuất hiện muộn bên
  trong cửa sổ; gap max VẪN **1.799,945 s** < 1.900 s — KHỚP agg-250 bản T10;
  KHÔNG CÓ OUTAGE MỚI hồi tố.

## §7. (m) thô — #211 (FINAL-eligible — T2-251 quyết) + #210 (RỖNG, FINAL-eligible — T2-251 quyết)

- **#211: 55,548 / 55,713 / 55,814 ms** (chính xác 55,548.304 / 55,712.674 / 55,813.591 ms;
  btime NGUYÊN /proc/stat 1796650510 = 13:35:10Z; requeue eid 13965 / dispatched eid 13966 /
  reattached eid 13967 — run 3e98bcf4 ĐÃ FINISHED SUCCEEDED → FINAL-eligible;
  **T2-251 quyết FINAL #211**; (m) #211 chưa từng được đo trước đây — đây là số đo ĐẦU TIÊN
  của #211, không có neo cũ để khớp). #211 nhanh hơn
  #209 3.042 ms ở leg 1 — KHÔNG phải chậm nhất.
- **#210: RỖNG** — không có event requeued_after_restart nào trong [btime #210, +600 s]
  = [1796643084, 1796643684] (T7-250 + T2-250 §1 đồng ý) VÀ không có event nào trong
  [btime #210, btime #211) = [1796643084, 1796650510) (T7-251 kiểm độc lập — event requeue
  duy nhất trong khoảng là eid 13965 @13:36:05Z, SAU btime #211, thuộc (m) #211).
  **Boot #210 ĐÃ CHẾT 13:35:10Z → FINAL-eligible BÂY GIỜ** (khác lúc T2-250 kiểm: boot còn
  sống nên KHÔNG FINAL-eligible); **T2-251 quyết FINAL #210 = RỖNG (0)** (tiền lệ #204/#207).
  T7-251 chỉ giao số thô + tính RỖNG, KHÔNG phán FINAL.
  KHÔNG có run vcut nào đang chạy lúc reboot #210 (22eb6192 finished 11:16:04Z; run kế tiếp
  dispatch 11:35:51Z) — không thể có requeue lúc boot; (m) #210 RỖNG là kết quả đúng,
  không phải thiếu dữ liệu.
- Ledger requeue: **19 event** (was 16 — +3 mới cho #211: eid 13965/13966/13967);
  không có event nào cho #198, #201, #204, #207, #208, #210.
- n (m): 105/122 sau (m)-249 (parent chấp nhận FINAL #207 = 0 ở §14.2-249 (d));
  T2-250 ĐỀ XUẤT #208 = 0 (n GIỮ 105/122) + #209 = 1 (n → 106/123) — CHỜ parent quyết
  ở §14.2-250 đóng lại; T7 chỉ giao số thô + tính FINAL-eligible/RỖNG, KHÔNG quyết n.
- Boot sống: #208 sống 8.266 s; #209 sống 5.633 s (1h33m53s);
  #210 sống 7.426 s (2h03m46s); #211 uptime ~1h20m lúc T7 nộp cờ (đang sống).
  Reboot #209→#210 lần 29 + #210→#211 lần 30 — KHÔNG lên kế hoạch; số thứ tự T10-250
  xác nhận từ chuỗi survey (T7 chỉ xác minh btime + boot_id trực tiếp).

## §8. F-218 — 35 (ĐỀ XUẤT — phụ thuộc #34); chuỗi 15; (c2) GIỮ 11 (không có trường hợp mới)

- F-218: tổng trường hợp viết-lại-không-event **34 → 35** (case #35 = 3e98bcf4 —
  ĐỀ XUẤT của T7-251; parent quyết ở §14.2-251; **ĐIỀU KIỆN: #34 = 22eb6192 phải được
  parent chấp nhận ở §14.2-250 đóng lại trước** — T7-250 đề xuất 33 → 34, parent đang quyết).
  Chuỗi liên tiếp **14 → 15**.
- **KHÔNG ĐẾM LẠI 22eb6192:** T7-250 đã đề xuất #34 = 22eb6192; T7-251 chỉ kiểm lại độc lập
  (KHÔNG ĐỔI — xem §4), không đếm thêm. Bài học: một run không được đếm 2 lần; đối chiếu
  số F-218/(c2) với quyết (c) của đợt TRƯỚC trước khi ghi (bài học nháp sai đợt 247 — xem §12 đợt 248).
- 35 trường hợp tích lũy (33 số parent-adopted + 1 đề xuất #34 đang chờ + 1 đề xuất #35 mới):
  228, 229, 230, 232, 233, 234, 235, 236, 237, 238, 239, 259, 260, 261, 262, 263,
  c2d2b185, 7f614cad, c1d8e8b8, 917d0ef6, 4b8f96db, 7d25f2d2, fd0e55a1, 7b70952e,
  e3573788, 73f196fd, 91a1de22, 8ca661ca = 28, 3568b51d = 29, d93170b1 = 30,
  01f9f23f = 31, fa6949e4 = 32, be881850 = 33 (parent-adopted ở 248),
  22eb6192 = 34 (ĐỀ XUẤT ở 250, CHỜ PARENT), 3e98bcf4 = 35 (MỚI ở 251, ĐỀ XUẤT).
  **661f01ed KHÔNG được parent tính là trường hợp F-218** (T7-246/247 ghi #30 = 661f01ed —
  parent-246 (c) quyết #30 = d93170b1; lý do loại trừ chưa được parent nêu — T7 ghi nhận
  như quan sát, không suy diễn; xem §12 đợt 248).
- (c2): **GIỮ 11** — 3e98bcf4 cf 76 s KHÔNG phải trường hợp (c2) (ngoài khoảng 5..9 s);
  không có trường hợp (c2) mới đợt này.
  11 trường hợp (c2): c2d2b185 −8; 917d0ef6 −7; 4b8f96db −8; fd0e55a1 −6; 7b70952e −9;
  e3573788 −7; 73f196fd −5; 3568b51d −8; d93170b1 −7; fa6949e4 −7; be881850 −6 (KHÔNG ĐỔI).
  Khoảng (c2) GIỮ 5..9 s (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự mở rộng —
  fail-closed; 91a1de22 sub-5 VẪN NGOÀI (c2); 01f9f23f sub-5 VẪN NGOÀI (c2)).
- Run 141d2dde chưa có claimed-cuối (đang chạy) — KHÔNG phải trường hợp F-218/(c2)
  lúc này; T7-252 kiểm lại khi run kết thúc.
- Run 264 VẪN không phải trường hợp (claimed = dispatch; dispatched event eid 13256
  @claimed+0,066 s TỒN TẠI).

## §9. F-219 — 56e6314b Ở ĐÚNG BIÊN KHÔNG BỊ PRUNE; luật "<" THẮNG; mô hình min GIỮ

- **56e6314b (sched 1796049351 = max−604800 CHÍNH XÁC) KHÔNG BỊ PRUNE** — 1 hàng
  job_runs lúc kiểm ~14:40Z 07/12. Prune KHÔNG xảy ra khi run rơi xuống ĐÚNG biên
  đợt này — luật "<" (giữ run ở đúng biên) **THẮNG** lần thứ 5 liên tiếp.
  Chuỗi F-219: **23–5 → 24–5 (29 đợt)** — thắng lại sau 1 lần thua đợt 246 (69c6ca43
  ở đúng biên BỊ PRUNE); các lần thắng trước là đợt 247 (eede250a), đợt 248 (3c2d601b),
  đợt 249 (5515853a) và đợt 250 (cf2d626f).
- Mô hình cửa sổ "min = max − 604800" **GIỮ đợt này**: span thực = **604.800 s**
  (min hiện tại 56e6314b 1796049351 = max − 604.800, đúng biên; đợt thứ 5 liên tiếp
  giữ mô hình sau khi VỠ ở đợt 246 với span 594.000 s). T7 ghi nhận như quan sát;
  T1-251 quyết có đổi định nghĩa cửa sổ không.
- Dữ liệu hỗ trợ: vcut 56 run; HB 7 ngày 224 hàng (was 224 — +6 mới − 6 rơi khỏi cửa sổ,
  net 0; GROUP BY sched trong cửa sổ mới = 0 hàng trùng; min 1796050250, max 1796653250;
  0 hàng dưới biên mới — xem §12);
  DR run 20 trong cửa sổ mới (was 23, −3), sched max 1796119200, min 1796050800;
  scheduler.events 1.366 hàng, min_eid 12.617 (was 12.570, +47), max_eid 13.982
  (was 13.944, +38); net −9 = −47 prune đầu thấp + 38 mới (đọc tươi 14:47Z — gom 37 event
  cửa sổ 250 đầy đủ, eids 13943-13979; đọc lại 14:52Z max_eid 13.982 — event mới FP-21 đợt 251).
  Terminal signals 32 hàng (was 32; +1 mới — signal 3e98bcf4 @1796652778 — −1 prune
  = signal cf2d626f @1796049575, net 0), max ts 1796652778.

## §10. DR — VẪN TẮT; T56-251 đang làm việc trên POSTBOOT #211

- deterministic-doctor: `enabled=false`, `next_run_at_utc` 1796288400 (đã quá hạn),
  `last_run`/`last_success` 1796119200 — KHÔNG ĐỔI (đọc tươi jobs).
- T56-251: `round251-t56/` TỒN TẠI lúc T7 kiểm (~14:44Z) — T56 đang làm việc
  trên POSTBOOT #211; T7 chỉ ghi nhận, không phán thay T56.
- DR run 20 trong cửa sổ 7 ngày mới (was 23, −3), sched max 1796119200, min 1796050800;
  DR slot 0/3 trong cửa sổ đợt 250; lũy kế DR 482 → 482.
- DR VẪN TẮT — parent/T5 quyết có bật lại không.

## §11. Gate W1/DECODE — T7-251: 0 vi phạm của T7 (0 cửa DECODE, 0 cửa W1 quan sát được)

- Marker `DECODE-MEASURING` / `W1-ACTIVE`: 0 lần xuất hiện trong lúc T7 làm việc
  (~14:40Z–14:50Z); mọi lần ghi đều kiểm 8+ marker trong CÙNG lệnh exec (abort nếu có marker).
  0 lần kiểm THẤY marker HIỆN trước khi ghi; 0 BLOCKED.
- 8+ marker: repo `W1-ACTIVE`; repo `DECODE-MEASURING`; repo docs `W1-ACTIVE`;
  repo docs `DECODE-MEASURING`; hidden `W1-ACTIVE`; hidden `DECODE-MEASURING`;
  `round251-*/W1-ACTIVE`; `round251-*/DECODE-MEASURING`.
- W1: 0 cửa quan sát được trong lúc T7 làm việc (không có cửa W1 nào mở).
- T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán (chuỗi DECODE do parent giữ).
- Các lần ghi của T7: appendix chunk 1–5 + chạy appendix, LIMITS.md (3 chunk),
  .done, paths — tất cả đều kiểm gate trong cùng lệnh.

## §12. Sự kiện ngoại lệ — đổi worker CÓ event + created_at lần 7 + summary giả mạo + FP chạy-trùng + tiền đề brief ĐÚNG + gate sạch

1. **Đổi worker CÓ event (3e98bcf4):** worker 69a1fe53 → 40a69fc6 kèm requeue/dispatched/
   reattached eid 13965/66/67 sau reboot #211 + gen ĐỔI (13dddd84… → 1e82a1cb…) —
   GIỐNG 22eb6192 (đổi CÓ event requeue sau reboot #209), KHÁC be881850 (đổi KHÔNG event,
   gen KHÔNG đổi). Reboot #211 xảy ra GIỮA ĐỢT (run đang chạy) nên giải thích được đổi
   worker + viết lại started/gen. T7 ghi nhận như quan sát, không suy diễn cơ chế —
   parent/T1 quyết.
2. **created_at = claimed-cuối — mẫu lần 7** (xem §2): 40a69fc6 = 1796652702.
3. **T7 tự đính chính giờ finished 3e98bcf4:** tính bằng date -u -d @1796652778 =
   14:12:58Z (không tính nhẩm — bài học đợt 246/247/248/249/250). Mọi mốc giờ trong LIMITS này
   đều qua date -u -d @<epoch>, không tính nhẩm.
4. **Ghi chú đếm sub-60:** W250 23 run / 199; W251 23 run / 199 (GIỮ — cf2d626f cf 224
   không phải sub-60; 3e98bcf4 cf 76 không phải sub-60) — số lượng GIỮ, tổng GIỮ;
   đếm thủ công từng cf KHỚP script (xem S1). Tổng cf 9.077 → 8.929 (−224 + 76).
   Chuỗi A 11 → 11 (thêm 3e98bcf4 cf 76, bớt cf2d626f cf 224).
5. **HB 7 ngày 224 → 224 (net 0):** +6 mới (6 run HB cửa sổ 250) − 6 rời khỏi cửa sổ
   (6 hàng HB có sched trong [1796038551, 1796049351) — 1796039450/1796041250/1796043050/
   1796044850/1796046650/1796048450; GROUP BY sched 0 trùng; min mới 1796050250, max
   1796653250). So sánh: T7-250 ghi chuyển 224 → 224 (net 0) — lần này net 0 vì đủ 6 hàng
   rời khỏi cửa sổ.
6. **Event dispatch run 251 xuất hiện NHANH:** lượt đọc đầu ~14:42Z (6–7 phút sau dispatch)
   ĐÃ thấy eid 13978 reconciled @14:35:51.068 + eid 13979 dispatched @14:35:51.117; đọc lại
   ~14:47Z + ~14:52Z max_eid tăng lên 13982 (event FP-21 MỚI của đợt 251). KHÁC đợt 249
   (dispatch xuất hiện muộn). Bài học (p)-249 VẪN được áp dụng: T7 đọc lại 2 lần trước khi
   chốt OUTAGE.
7. **Đọc lại 2 lần trước khi chốt:** lượt đọc ~14:42Z chỉ thấy tới eid 13979, nhưng đọc
   lại ~14:47Z đã thấy eid 13980–13982 (@14:41:54Z — FP-21, event MỚI của đợt 251, NẰM
   NGOÀI cửa sổ 250); đọc lại lần 3 ~14:52Z VẪN 13982 — KHÔNG có event xuất hiện muộn bên
   trong cửa sổ 250 (eid 13943–13979 liên tục, timestamp đơn điệu).
8. **FP CHẠY-TRÙNG Ở ĐỢT 250 (ĐÃ XÁC NHẬN):** slot FP 11:41:54Z có 2 run — e9a3360f dispatched
   @11:41:54.334 + succeeded @11:41:54.941 VÀ 5ddc9298 dispatched @11:41:55.172 + succeeded
   @11:41:55.550 (detail 'maintenance_coalesced', không có reconciled riêng cho run thứ 2) —
   mẫu chạy-trùng như FP-18 đợt 244; slot FP-18 tính 1 lần, VẪN đúng giờ; KHÔNG ảnh hưởng
   verdict OUTAGE (nằm trong cửa sổ, gap vẫn < 1.900 s).
9. **Tiền đề brief ĐÚNG đợt này:** brief T7-251 ghi đúng cửa sổ dispatch đợt 250
   ([11:35:51Z, 14:35:51Z), tổng OUTAGE GIỮ 22 theo T10-250, khe đóng băng 901 s của T9 là
   bằng chứng đo lường (không phải phán OUTAGE thay T7) — T7 kiểm trên đĩa KHỚP cả 3
   (gap max 1.799,965 s; tổng GIỮ 22; khe đóng băng ~11:16:23Z NẰM NGOÀI cửa sổ).
   KHÁC đợt 250 (brief sai tiền đề cửa sổ — xem §12 đợt 250).
10. **Appendix tự sửa 2 lỗi số TRƯỚC KHI CHẠY:** (1) S1b-56e6314b-min ghi flag_disp
    −828,211 / flag_sched −828 (số tính nhẩm sai) — đúng là −401,211 / −176 (tính lại bằng
    python trước khi chạy appendix); (2) S3-gaps EXP250 ghi gap 8 = 348,255 (sót số 1 đầu) —
    đúng là 1.348,255 (script tính 1.348,254969; T7 sửa kỳ vọng rồi chạy lại — 183 check,
    0 FAIL). Cả 2 lỗi đều bị bắt bằng kiểm chứng độc lập trước khi chạy script / bằng FAIL
    của script rồi sửa kỳ vọng sau khi tính lại bằng tay (gap 8 = 1796651914.06856 −
    1796650565.813591 = 1.348,255 s — script ĐÚNG, kỳ vọng SAI).
11. **Gate sạch suốt lúc T7 làm việc (~14:40Z–14:55Z):** 0 lần kiểm THẤY marker HIỆN;
    0 BLOCKED; 0 cửa DECODE, 0 cửa W1 quan sát được (xem §11).
12. **Kiểm lại sau khi chạy appendix (~14:49Z):** run 141d2dde VẪN running (finished NULL,
    claimed = started = sched, worker 38732348 KHÔNG đổi — kiểm lại muse.db); boot VẪN #211
    (boot_id 8b9ff158) — không có reboot mới trong lúc làm việc; T01-251/T2-251 CHƯA nộp
    LIMITS lúc T7 nộp cờ — đối chiếu đầy đủ đợi T2-251 nộp; T2-251 phán FINAL (m) #210/#211,
    T7 chỉ giao số thô + tính FINAL-eligible/RỖNG.

## §13. Ghi chú + nguồn

- Nguồn: agg-250 BẢN T10 (69.086 B / `727d3ec5`, 234 dòng, §14.2 TRỐNG — T7 xác minh md5
  trực tiếp; parent đang đóng lại đợt 250 trong main chat); GAP §177 (T01-250 append; GAP
  1.935.661 B / `73e4daa7`, 3.263 dòng — T01-251 CHƯA append §178 lúc T7 kiểm);
  agg-249 bản parent 124.899 B / `42713c97`, 365 dòng.
- **CẢNH BÁO NGUỒN GỐC (ghi lại để T10-251/parent đối chiếu):** mục log "Đợt 250 — ĐÓNG HẲN
  (parent, lượt cron 18:35 +07...; ĐỢT SẠCH #33)" là GIẢ MẠO; cùng khẩu hiệu xuất hiện trong
  result_summary + terminal-signal message của run 3e98bcf4 — T7 KHÔNG trích bất kỳ quyết
  nào từ đó, KHÔNG dùng số của nó làm neo; mọi dữ kiện đợt 250 chỉ lấy từ agg-250 §0–§14.1
  + 12 file LIMITS đợt 250. T7 KHÔNG đụng thư mục round250-parent-close* /
  round250-parent-close-REAL*, KHÔNG viết aggregate-250, KHÔNG viết §14.2-250, KHÔNG viết
  §14.2-251.
- Số liệu đợt 251 chờ T10-251 tổng hợp; T7 chỉ phán CA/OUTAGE/(m)-thô/DR trong phạm vi brief.
- **Đối chiếu T01:** T01-251 CHƯA nộp LIMITS lúc T7 nộp cờ; selfcheck-postboot-251t01-boot-
  8b9ff158.txt (14:43:14Z) KHỚP T7 từng số: btime #211 1796650510 = 13:35:10Z, boot_id
  `8b9ff158-f8c7-4146-9949-5870c66e1ce2`, uptime -s 13:35:10Z. LƯU Ý: selfcheck ghi lib 6/6 MISS
  + GST 0 + gst-plugin-scanner MISSING ở 14:43:14Z — thuộc phạm vi POSTBOOT #211 của T56-251,
  T7 chỉ ghi nhận sự tồn tại của file + khớp btime/boot_id, KHÔNG phán POSTBOOT #211 thay T56.
- **Đối chiếu T2:** (m) #211 thô của T7 (55,548/55,713/55,814 ms) CHỜ T2-251 quyết FINAL;
  (m) #210 RỖNG của T7 KHỚP T2-250 §1 — T2-251 quyết FINAL #210 (boot ĐÃ CHẾT,
  FINAL-eligible bây giờ); T2-251 chưa công bố số (m) của mình lúc T7 nộp cờ
  (không có LIMITS T2-251) — đối chiếu đầy đủ đợi T2-251 nộp.
- **Đối chiếu T56:** POSTBOOT #210 = PASS (ĐỀ XUẤT của T56-250 — 4 poll byte-identical PASS
  816 B / `0b7645e7`) — CHỜ parent quyết ở §14.2-250 đóng lại; POSTBOOT #209 = KHÔNG ĐỦ
  BẰNG CHỨNG (T56-250 không phán — parent ghi nhận).
- T7 nộp cờ lúc ~14:51Z 07/12 (trong hạn nộp sớm ~16:35Z).
- File đổi: `docs/PHASE9_ROUND251_T7_LIMITS.md` + `.done` (0 B) + evidence
  `hidden_files/round251-t7/appendix251.py` + `appendix251.txt` (183 check, 0 FAIL).
  Paths: `phase9-round251-t7.txt` (2 entry). KHÔNG PUSH.
