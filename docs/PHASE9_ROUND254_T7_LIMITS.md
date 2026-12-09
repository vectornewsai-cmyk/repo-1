# PHASE9 ROUND 254 — T7 LIMITS (CA / OUTAGE + bằng chứng backfill claimed)

Đợt 254 — đợt thứ 62 thực chạy theo hướng mới (mở lượt cron 06:35:51 +07 08/12/2026,
run 88536d4e, trên boot #216; reboot #215→#216 lần 35 lúc 23:34:44Z, 67 s TRƯỚC
khi mở đợt).
Boot hiện tại #216 (btime 1796686484 = 23:34:44Z, boot_id `0253524d-…` — T7 xác minh
trực tiếp từ /proc/uptime + /proc/sys/kernel/random/boot_id + /proc/stat btime;
T01-254 xác minh độc lập survey 12/12 — KHỚP T7 từng số, xem §12/§13).
Nguồn: muse.db đọc tươi 23:38Z – 23:47Z 07/12/2026 (job_runs / scheduler.events / jobs /
terminal_signals / subagent_spawns / agents) + kiểm lại run mở đợt + boot lúc 23:46Z
(run 88536d4e VẪN running, boot VẪN #216 — xem §14) + đọc lại events 2 lần sau dispatch
run 254 (event xuất hiện muộn — xem §14).
Phương pháp kế thừa appendix253.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round254-t7/appendix254.py`
(192 check, 0 FAIL) + `appendix254.txt`.

## §1. Verdict — CA #85 KHÔNG TÍNH (NHẠY, PARENT ĐÃ QUYẾT — T7-254 KIỂM LẠI); CA #86 CHƯA PHÁN; OUTAGE KHÔNG MỚI; BACKFILL CLAIMED BỊ REVERT

- **CA #85 = run 5d8d1aaa SUCCEEDED cf 12 s → KHÔNG TÍNH (NHẠY) — PARENT ĐÃ QUYẾT
  ở (c)-253; T7-254 KIỂM LẠI ĐỘC LẬP KHỚP TỪNG SỐ (không phán lại).**
  Họ CA **GIỮ 56 = 31S/17T/8F** (không thêm dòng vì KHÔNG TÍNH); chuỗi SUCCEEDED
  **8 → 9** (parent quyết); chuỗi nhạy **2 → 3** (parent quyết; verdict nhạy — cf viết-lại 12 s KHÔNG TÍNH, cf không viết-lại 8.882 s
  TÍNH; verdict đổi chiều theo viết-lại).
  F-218 trường hợp thứ 38 = 5d8d1aaa (**ADOPTED** ở (c)-253 — KHÔNG phải đề xuất mới);
  (c2) GIỮ 11 (cf 12 s ngoài khoảng 5..9 s). Parent quyết ở §14.2-253.
- **CA #86 = run 88536d4e (run mở đợt 254) — CHƯA PHÁN** (đang chạy; dispatched đúng giờ
  +0,074 s; kiểm lại 23:46Z VẪN running — T7-255 phán khi run kết thúc).
- **OUTAGE: KHÔNG MỚI trong cửa sổ đợt 253 ĐẦY ĐỦ.** Gap max **1.799,844 s**
  < ngưỡng 1.900 s (thiếu 100,156 s mới chạm ngưỡng); SQL lag() độc lập 1.799,84398 s
  — KHỚP l2f. Tổng outage **GIỮ 22**. HB **6/6 đúng giờ**, FP **3/3 slot đúng giờ**
  (KHÔNG chạy-trung đợt này — mỗi slot chỉ 1 run), DR **0/3 slot** — cửa sổ
  **KHÔNG LÀNH** (DR 0/3 — tiền lệ đợt 233/246/248/249/250/251/252/253); chuỗi slot-lành
  **0 → 0**. Lũy kế HB 993 → 999, DR 482 → 482.
  Kiểm lại cả cửa sổ T7-253 (xem §6): cửa sổ 252 hồi tố gap max VẪN 1.799,929 s;
  cả 2 đều KHÔNG MỚI.
  **TIỀN ĐỀ BRIEF ĐÚNG ĐỢT NÀY:** brief ghi đúng agg-253 bản parent thật (68.196 B /
  `2668cb51`, ĐỢT SẠCH #34, (q) parent-253 = 41) + boot #216 (btime 1796686484 =
  23:34:44Z, reboot lần 35) + CA #85 KHÔNG TÍNH (cf 12 s, parent quyết ngay) +
  OUTAGE 252 của T7-253 — T7 kiểm trên đĩa KHỚP cả 4 (xem §6/§13/§14).
  KHÁC đợt 253 (brief T7-253 có 1 lỗi neo: ghi CA #85 "CHƯA PHÁN → T7-254" là LỖI THỜI
  — parent đã đính chính ở (n)(4)-253).
- **(m) thô:** #215 **55,879 / 56,035 / 56,149 ms** (làm tròn; boot #215 ĐÃ CHẾT 23:34:44Z →
  FINAL-eligible ngay theo luật của T2 — T2-254 quyết FINAL; #214 = 1 FINAL +
  #213 = 0 FINAL — PARENT ĐÃ QUYẾT ở (d)-253/(d)-252, T7 không phán lại).
  n (m): (d)-253: 109/126 → 110/127 NẾU #215 = 1 FINAL (T2-254 đề xuất, parent quyết).
- **PHÁT HIỆN MỚI — BACKFILL CLAIMED BỊ REVERT:** claimed của 3 run 356a3fa1/add274a7/99f456df
  VỀ NULL ở đợt 254 (đọc 23:44Z) sau khi ĐƯỢC ĐIỀN (= finished, cf 0) ở đợt 253
  (đọc 20:39Z) — đợt 252 (đọc 17:44Z) VẪN NULL. Phantom **18 → 21 TRỞ LẠI**;
  sub-60 **28 → 26 run** (tổng 221 → 233, +12 chỉ từ 5d8d1aaa — 3 run revert cf 0
  biến mất). KHÔNG đổi verdict CA nào. T7 ghi nhận như quan sát + bằng chứng đầy đủ
  (xem §5/§14), không suy diễn cơ chế — parent/T1 quyết.
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-254 đang làm việc trên POSTBOOT #216 — T7 chỉ ghi nhận).
- **F-218: 37 → 38** (case #38 = 5d8d1aaa, ADOPTED ở (c)-253 — KHÔNG phải đề xuất mới);
  **chuỗi 17 → 18** (parent quyết); **(c2) GIỮ 11** (không có trường hợp mới).
- **F-219: luật "<" THẮNG** (76b53138 ở đúng biên max−604800 KHÔNG BỊ PRUNE) —
  **26–5 → 27–5** (đề xuất — parent quyết ở §14.2-254); mô hình cửa sổ "min = max − 604800" **GIỮ** (span 604.800 s, đợt thứ 8 liên tiếp).
- **Gate T7-254: 0 vi phạm W1/DECODE của T7 quan sát được** (marker SẠCH lúc bắt đầu +
  đọc DB + viết appendix; cửa DECODE của P3-254 mở sau đó — marker DECODE-MEASURING
  (goal hidden_files root) do driver P3 đặt lúc 00:02:13Z; T7 DỪNG GHI vào repo-1,
  chờ tới khi marker hết rồi mới nộp cờ — xem §14).
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #85 — run 5d8d1aaa SUCCEEDED, cf-cuối 12 s → KHÔNG TÍNH (NHẠY) — PARENT ĐÃ QUYẾT; T7-254 KIỂM LẠI

- Run 5d8d1aaa: rid `5d8d1aaa-9d95-4f03-8b4d-760e55a4dd90`; sched 1796675751 =
  20:35:51Z 07/12 (cron 03:35:51 +07 08/12 — run mở đợt 253); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `61257120-34b0-4f3a-a82a-d0fd3ae2abfe` (parent agent — worker của lượt mở đợt 253) →
  worker HIỆN TẠI `2ce67264-a888-4110-bb85-4f62fdd3fa94` (xem dưới — worker ĐỔI
  CÓ event requeue); gen `cron_boot_8bced2cd758746dd8a19a3c0c31d75f1` (boot #215 —
  gen ĐÃ ĐỔI sau requeue, khác c8d254e8 của boot #214 lúc dispatch).
- finished 1796684633 = **23:03:53Z 07/12** (date -u -d @1796684633 — xem §14) —
  claimed-cuối 1796684621 = 23:03:41Z — 12 s TRƯỚC finished.
  **cf-cuối = 12 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
  **NHẠY:** cf không viết-lại = finished − sched = 8.882 s (≥ 60 → TÍNH) —
  verdict ĐỔI chiều theo viết-lại (tiền lệ #79 cf 7 s / #80 cf 6 s / #83 cf 10 s / #84 cf 12 s).
  Chuỗi nhạy 2 → 3; chuỗi SUCCEEDED 8 → 9; họ CA GIỮ 56 = 31S/17T/8F — TẤT CẢ PARENT ĐÃ QUYẾT ở (c)-253.
- Dispatch đúng giờ: dispatched eid 14045 @1796675751.083 = sched +0,083 s;
  reconciled eid 14044 @+0,044 s.
  Requeue sau reboot #215: requeued_after_restart eid 14055 @21:39:31.879Z
  (detail "daemon startup recovery") + dispatched eid 14056 @21:39:32.035Z +
  reattached_after_restart eid 14057 @21:39:32.149Z
  (detail "execute turn already complete (model-output evidence)").
  Succeeded event eid 14073 @finished + 0,861 s.
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796684633**
  (= finished + 0 s; producer 2ce67264, gen 8bced2cd… — worker MỚI sau đổi)
  — message = result_summary (xem dưới); signal_type GIỐNG 572f86ef
  (`notify_main_agent`), KHÁC 22eb6192 (`nothing_to_report`).
  result_summary KHÔNG NULL lần này — nội dung mô tả ĐÚNG PHẦN LỚN đợt 253 (T10 đóng;
  r253 = 13/36/36/34; 204–253 = 622/2.862/2.692/2.648; agg-253 bản T10 45.812 B /
  `a9a5ee4e`, 263 dòng, §14.2 TRỐNG; GAP §179 đã append; boot #215; CA #84 KHÔNG TÍNH;
  reboot #34 #214→#215 21:38:36Z; chờ push đúng số) — NHƯNG CÓ 2 ĐIỂM LỖI THỜI/SAI SO VỚI QUYẾT PARENT (c)/(n)-253:
  (1) "T10 đóng 22:53Z" — SAI (parent (n)(1) đã đính chính: T10 đóng 22:48Z theo `.done` mtime);
  (2) "agg-253 (45.812 B / a9a5ee4e, 263 dòng)" — là BẢN T10 (trước khi parent viết §14.2;
  bản parent 68.196 B / `2668cb51`, 281 dòng).
  T7 CHỈ dùng summary làm corroboration, KHÔNG dùng làm nguồn số — mọi số đếm lấy từ muse.db + đĩa
  (xem §13/§14). KHÁC summary của 141d2dde ở đợt 252 (mô tả đúng hoàn toàn).
  error_text NULL.
- **Worker ĐỔI CÓ event** (giống 572f86ef, 141d2dde, 3e98bcf4, 22eb6192; khác be881850 đổi KHÔNG event):
  requeued/dispatched/reattached eid 14055/56/57 sau reboot #215 + gen ĐỔI
  (c8d254e8… → 8bced2cd…). Reboot #215 xảy ra GIỮA ĐỢT (run đang chạy) nên giải thích
  được đổi worker + viết lại started/gen. Worker MỚI 2ce67264: created_at =
  1796684621 (= claimed-cuối của 5d8d1aaa) — MẪU LẶP LẠI LẦN 10; status shutdown;
  updated_at = 1796684633 (= finished). Worker GỐC 61257120: created_at = 1796675751
  (= sched); status shutdown; updated_at = 1796684621 (= claimed-cuối).
  `worker_history_agent_id` = 61257120 (worker GỐC — lịch sử ghi đúng).
- **Spawn:** worker GỐC spawn 13 lần — cả 13 @1796675959 (sched+208 s; 13 luồng đợt 253:
  P1,P2,P3,P4,T01,T2,T4,T5,T56,T7,T8,T9 + T10 — khớp agg-253 §0.1 + summary). Worker MỚI spawn 0 lần — đổi worker không sinh luồng mới.
  Cả 13 spawn ghi dưới parent 61257120 (worker GỐC) DÙ worker_agent_id của run đã đổi
  sang 2ce67264 trước khi run kết thúc — attribution spawn GIỮ worker gốc
  (giống đợt 245/246/247/248/249/250/251/252/253).
- **F-218 trường hợp thứ 38 = 5d8d1aaa (ADOPTED ở (c)-253 — KHÔNG phải đề xuất mới):**
  claimed-cuối 1796684621 không có event nào — event gần nhất: succeeded HB eid 14072
  @−1.086,923 s, succeeded eid 14073 @+12,861 s (xem §9).
  **KHÔNG phải trường hợp (c2):** cf 12 s NGOÀI khoảng 5..9 s; (c2) GIỮ 11.

## §3. CA #86 — run 88536d4e (run mở đợt 254) — ĐANG CHẠY, CHƯA PHÁN

- Run 88536d4e: rid `88536d4e-ed07-4cc8-8cbc-3a1993d157bf`; sched 1796686551 =
  23:35:51Z 07/12 (cron 06:35:51 +07 08/12 — run mở đợt 254); status **running**;
  attempt 1; `worker_execution_timed_out` false; worker
  `6a2378ea-61a7-49e7-840c-e9bd7cf9e095` (parent agent — worker của lượt mở đợt 254,
  chính là worker của T7-254); gen `cron_boot_daebf1730317466aa9b0ba8a3488abd0`
  (boot #216 — gen CỦA #216, khác gen #215 8bced2cd… và gen #214 c8d254e8…).
- started_at_utc = sched (KHÔNG bị viết-lại — chưa có requeue; dispatch tươi trên #216);
  claimed VẪN = sched (1796686551, chưa viết-lại — run đang chạy).
- Dispatch đúng giờ: dispatched eid 14078 @1796686551.074 = sched +0,074 s;
  reconciled eid 14077 @+0,030 s.
- Terminal-signal CHƯA CÓ, result_summary NULL (run đang chạy) — T7-255 kiểm lại.
- **CA #86 = run 88536d4e — CHỜ T7-255 phán khi run kết thúc** (số CA tiếp theo sau #85).
  Run KHÔNG flag (−10.800,074/−10.800 — claimed = sched).
- Spawn: worker 6a2378ea spawn 13 lần — cả 13 @1796686722 (sched+171 s; 13 luồng đợt 254 —
  đối chiếu agg-254 §0.1 khi T10 nộp).
- LƯU Ý: event dispatch eid 14077/14078 XUẤT HIỆN NHANH lần này — lượt đọc đầu ~23:38Z
  (2–3 phút sau dispatch) ĐÃ thấy cả 2 event (@23:35:51Z); đọc lại ~23:44Z max_eid
  14078 (không có event mới nào khác). Bài học (p)-249 VẪN được áp dụng: T7 đọc lại
  trước khi chốt OUTAGE.

## §4. Cửa sổ 7 ngày (CA) — 56 run, span đúng 604.800 s

- Cửa sổ [max−604800, max] = [1796081751, 1796686551] (max = sched run 88536d4e, đang chạy).
  56 run; sched tăng chặt; min mới 76b53138 (sched 1796081751 = max − 604.800 CHÍNH XÁC —
  ở đúng biên, VẪN CÓ HÀNG — xem §10).
- Thay đổi so với cửa sổ đợt 253: −1 ra (8876fe84, sched 1796070951 < min mới, BỊ PRUNE
  khỏi DB — 0 hàng) + 1 vào (88536d4e, run mở đợt 254); 5d8d1aaa cập nhật
  finished/claimed/started (SUCCEEDED cf 12 s — PARENT ĐÃ PHÁN ở (c)-253, T7-254 KIỂM LẠI ở §2);
  3 run backfill claimed BỊ REVERT về NULL (356a3fa1/add274a7/99f456df — xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **8 dòng (was 9 — −1: 8876fe84 cf 173 ra khỏi
  cửa sổ; 5d8d1aaa cf 12 không vào A; 3 run revert không có claimed)**; thành phần **5S/3T/0F** (was 5S/3T/1F —
  −1 FAILED); tổng cf **8.052** (was 8.225: −173).
  AX (= A đợt này — không có cancelled cf ≥ 60 trong cửa sổ): 8 dòng / 8.052.
- Sub-60: **26 run / 233** (was 28 run / 221 — −3: 356a3fa1/add274a7/99f456df cf 0
  biến mất sau revert; +1: 5d8d1aaa cf 12 vào sub-60).
- **Tổng cf toàn cửa sổ: 8.285** (= 8.052 + 233; chuyển: 8.446 − 173 + 12 + 0).
- Flag: flag-theo-dispatch VẪN chỉ 1 run (8ca661ca +110,971 s — DUY NHẤT, KHÔNG ĐỔI);
  flag-theo-sched **3 run** (KHÔNG ĐỔI;
  76b53138 +145, 2b7decfc +457, 8ca661ca +111).
  76b53138 flag-theo-sched +145 (KHÔNG flag-theo-dispatch, +0,564 s); 5d8d1aaa KHÔNG flag (−1.930,083/−1.930);
  88536d4e KHÔNG flag (−10.800,074/−10.800).
  3 run revert CÓ finished NHƯNG KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → loại khỏi
  FD/FS (flag_sched không xác định vì claimed NULL).

## §5. Phantom 21 TRỞ LẠI + run 268 VẪN KHÔNG CÓ HÀNG + 8876fe84 BỊ PRUNE + BACKFILL CLAIMED BỊ REVERT

- **21 phantom claimed-null (was 18 — +3 do revert, xem dưới):**
  15 phantom cũ 241–258 + phantom 265/266/267 (9b388b86/7fc40a80/e0a643e7)
  + 3 run revert (356a3fa1/add274a7/99f456df — chen ở vị trí 12/14/16 trong danh sách phantom).
  Run 266 finished muộn +1.056 s; run 265/267 finished = sched (+0 s).
  Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm số CA.
- **BACKFILL CLAIMED BỊ REVERT — PHÁT HIỆN MỚI ĐỢT NÀY:** claimed của 356a3fa1/add274a7/99f456df
  VỀ NULL trong khoảng 20:39Z–23:44Z 07/12 — T7-253 đọc lúc 20:39Z ĐÃ CÓ
  (= finished: 1796254911/1796276509/1796298109; cf 0), T7-254 đọc lúc 23:44Z LẠI NULL.
  started_at VẪN NULL (không đổi); finished KHÔNG ĐỔI. Chỉ claimed đổi (có → NULL).
  Ảnh hưởng: phantom 18 → 21 TRỞ LẠI (như đợt 252); sub-60 28 → 26 run (−3 run cf 0,
  +1 run 5d8d1aaa cf 12; tổng 221 → 233); KHÔNG đổi verdict CA nào (cả 3 đều cf 0
  hoặc không xác định, < 60, không vào A, không phải F-218/(c2)).
  T7 ghi nhận như quan sát + bằng chứng đầy đủ (xem §14), không suy diễn cơ chế —
  parent/T1 quyết có phải daemon startup recovery sau reboot #215 hay cơ chế khác.
- **Bằng chứng revert (đầy đủ — để parent/T1 quyết cơ chế):**
  (1) T7-252 đọc 17:44Z: claimed 3 run = NULL ("claimed BỊ XÓA đợt 246, không backfill");
  (2) T7-253 đọc 20:39Z: claimed = finished (cf 0) — parent (c)-253 ADOPTED
  phantom 21 → 18, sub-60 24 → 28;
  (3) T7-254 đọc 23:44Z: claimed = NULL TRỞ LẠI (finished/started KHÔNG ĐỔI).
  Khoảng revert: 20:39Z–23:44Z 07/12. Không có event nào ghi lại việc điền/revert claimed
  (3 run chỉ có succeeded gốc eid 13033/13061/13080 @finished+0,5–0,7 s). Sự kiện bất thường
  DUY NHẤT trong khoảng (query events không phải reconciled/dispatched/succeeded):
  requeue/reattach 5d8d1aaa sau reboot #215 (21:38:36Z; eid 14055/14057) — TƯƠNG QUAN
  THỜI GIAN, KHÔNG PHẢI BẰNG CHỨNG CƠ CHẾ. T7 KHÔNG suy diễn — parent/T1 quyết.
- **Run 268 (sched 1796416551, 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG job_runs**
  (query theo scheduled_for_utc = 0 hàng, đọc tươi 23:44Z; parent GHI NHẬN ở (l)-242).
  Run 268 KHÔNG đếm là phantom (không có hàng để phán) — ghi riêng, không chiếm số CA.
- **8876fe84 BỊ PRUNE:** query job_runs theo run_id LIKE = 0 hàng (đọc tươi 23:44Z) —
  rời khỏi cửa sổ (sched 1796070951 < min mới 1796081751) nên prune là đúng lượt;
  KHÔNG phải test F-219 đợt này (test đợt này là 76b53138 ở đúng biên MỚI — xem §10).
  c3b94057 / 56e6314b / cf2d626f / 5515853a / 3c2d601b / eede250a VẪN 0 hàng — các lần prune đợt 248/249/250/251/252/253 đúng.

## §6. OUTAGE — cửa sổ đợt 253 ĐẦY ĐỦ: KHÔNG MỚI (gap max 1.799,844 s)

- Cửa sổ dispatch đợt 253: [20:35:51Z, 23:35:51Z) = [1796675751, 1796686551] —
  2h59m59,991s (10.799,991 s; 1 slot 3h; cả hai dispatch đều đúng giờ +0,083/+0,074 s).
- **33 event** (eid 14044–14076, đọc tươi 23:41Z + đọc lại 23:44Z); **12 nhóm**;
  eid liên tục 14044–14076, timestamp tăng chặt theo eid — ledger đầy đủ, không mất
  event giữa. Cutoff: nhóm [14044, 14045] cắt ngang cutoff đầu (reconciled 14044
  @1796675751.044, 0,039 s trước dispatch 5d8d1aaa) — 14044 thuộc cửa sổ này theo quy
  ước nhóm (giống các đợt trước); nhóm cuối [14074, 14075, 14076] (HB 23:15:34Z) —
  event kế tiếp (reconciled 88536d4e eid 14077 @1796686551.030) NẰM NGOÀI cửa sổ
  theo cutoff < 23:35:51Z.
- **11 gap last-to-first:** 362,981 / 219,679 / 1.799,844 / 1.437,690 / 142,058 /
  219,626 / 1.799,762 / 1.579,904 / 219,838 / 1.099,784 / 700,196.
- **Gap max 1.799,844 s < ngưỡng 1.900 s** (thiếu 100,156 s mới chạm ngưỡng) —
  **KHÔNG CÓ OUTAGE MỚI.** 0 gap vượt ngưỡng 1.900 s; 2 gap vượt ngưỡng CŨ 1.600 s
  (1.799,844 / 1.799,762 — cả 2 là nhịp danh nghĩa HB 30 phút, KHÔNG phải
  outage; gap 1.579,904 DƯỚI 1.600 s). SQL lag() độc lập 1.799,84398 s — KHỚP l2f
  (eid 14052, `reconciled` 21:15:34.102188Z).
- **Tổng outage GIỮ 22** (KHÔNG MỚI đợt này; parent quyết ở §14.2-254). Đợt 254 là đợt
  THỨ HAI MƯƠI BA có verdict OUTAGE của T7 (230, 231, 232, 233, 234, 235, 236, 237,
  240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254 — 238/239 mất lượt).
- Reboot #214→#215 (btime 21:38:36Z) NẰM TRONG gap 1.437,690 s (HB 21:15:34Z →
  requeued 5d8d1aaa 21:39:31Z) — scheduler hồi sinh NHANH: event đầu sau reboot là
  requeued_after_restart eid 14055 @21:39:31Z, chỉ btime + 55,879 s; KHÔNG có slot HB
  nào mất quanh reboot (HB 5ff64721 @21:15:34Z trước, HB 91530aa7 @21:45:34Z sau —
  cả hai đúng giờ). KHÔNG có im lặng trước reboot lần này (khác OUTAGE #22).
- 2 gap ~1.799 s (HB 20:45:34Z → HB 21:15:34Z; HB 21:45:34Z → HB 22:15:34Z): nhịp danh nghĩa HB 30 phút — KHÔNG phải outage
  (dưới ngưỡng ~100 s). Gap 1.579,904 s (HB 22:15:34Z → FP-02 22:41:54Z): khoảng yên
  trước FP. Gap 1.099,784 s (HB 22:45:34Z → succeeded 5d8d1aaa 23:03:53Z): run kết thúc
  sau HB. Gap 700,196 s (succeeded 5d8d1aaa → HB 23:15:34Z): khoảng yên trước HB cuối.
  Gap 362,981 s (dispatch 5d8d1aaa → FP-00): khoảng yên đầu cửa sổ.
- **Khe sampler của T9 KHÔNG phải OUTAGE:** T7 KHÔNG phán OUTAGE từ sampler gap của T9
  (bài học đứng ở brief T7-253/T7-254); T9-254 tự báo cáo sampler gap nếu có —
  đối chiếu khi T9 nộp.
- **Kiểm lại cửa sổ T7-253 (hồi tố):** đọc lại eid 14012–14045 (23:44Z): 34 event,
  timestamp KHỚP appendix253 EV252 từng số — KHÔNG có event xuất hiện muộn bên trong cửa sổ 252.
  Gap max cửa sổ 252 ĐẦY ĐỦ VẪN 1.799,929 s < 1.900 s — KHÔNG CÓ OUTAGE MỚI hồi tố.
  Tổng outage GIỮ 22 — xác nhận lần 2 (cửa sổ 252 hồi tố + cửa sổ 253 đầy đủ).

## §7. (m) thô — #215: 55,879 / 56,035 / 56,149 ms (FINAL-eligible ngay — T2-254 quyết); #214 = 1 FINAL + #213 = 0 FINAL (PARENT ĐÃ QUYẾT)

- **(m) #215 THÔ: 55,879.180 / 56,035.139 / 56,148.985 ms** (làm tròn: **55,879 /
  56,035 / 56,149 ms**; btime NGUYÊN 1796679516 = 21:38:36Z; requeue eid 14055 /
  dispatched eid 14056 / reattached eid 14057 — run 5d8d1aaa ĐÃ FINISHED SUCCEEDED +
  boot #215 ĐÃ CHẾT 23:34:44Z → **FINAL-eligible ngay theo luật của T2; T2-254 quyết FINAL #215**).
  Leg 1 55,879 ms — KHÔNG phải chậm nhất (kỷ lục #205 64,553 ms GIỮ; #215 chậm hơn
  #214 8,109 ms ở leg 1).
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT 252):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL.
- **(m) #214 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-253** (triple eids 14031/14032/14033,
  legs 47,770/47,851/47,913 ms LÀM TRÒN). T7-254 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #213 = 0 FINAL — PARENT ĐÃ QUYẾT ở (d)-252** (0 sự kiện requeue/reattach trong
  cửa sổ ĐẦY ĐỦ [17:34:27Z, 19:36:25Z); boot #213 ĐÃ CHẾT 19:36:25Z nên FINAL-eligible
  ngay). T7-254 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- Ledger requeue: 22 event (was 21 — +1 mới cho #215: eid 14055; dispatched/reattached
  không đếm vào ledger requeue); không có event nào cho #198, #201, #204, #207, #208,
  #210, #213.
- **n (m):** (d)-253: n 108/125 → 109/126 (#214 = 1 cộng; #213 = 0 giữ) — PARENT ĐÃ
  QUYẾT; T7 chỉ giao số thô + tính FINAL-eligible/RỖNG, KHÔNG quyết n (nếu #215 = 1 FINAL
  thì n → 110/127 — T2-254 đề xuất, parent quyết).
- Boot: #211 sống 7.250 s (2h00m50s); #212 sống 7.107 s (1h58m27s); #213 sống 7.318 s
  (2h01m58s); #214 sống 7.331 s (2h02m11s); #215 sống 6.968 s (1h56m08s — NGẮN NHẤT
  trong 5 boot gần nhất); #216 uptime lúc snapshot xem §12. Reboot #214→#215 lần 34 +
  #215→#216 lần 35 — KHÔNG lên kế hoạch (số thứ tự T10-253/T01-254 xác nhận từ chuỗi survey;
  T7 chỉ xác minh btime + boot_id trực tiếp).

## §8. DR — VẪN TẮT

- deterministic-doctor enabled=false (đọc tươi 23:44Z 07/12) — KHÔNG ĐỔI so với
  T7-237 §S5 / T7-240 / T7-241 / T7-242 / T7-243 / T7-244 / T7-245 / T7-246 /
  T7-247 / T7-248 / T7-249 / T7-250 / T7-251 / T7-252 / T7-253.
- next_run_at_utc 1796288400 (09:00:00Z 03/12 — ĐÃ QUÁ HẠN); last_run/last_success
  1796119200 (10:00:00Z 01/12); KHỚP snapshot T7-253.
- DR job_runs: 11 hàng với sched trong [1796081751, 1796686551], max sched 1796119200,
  min 1796083200 — KHÔNG có run DR mới (was 14 hàng — −3 do biên cửa sổ dịch
  (sched 1796072400/1796076000/1796079600 rời dưới biên mới); max KHÔNG ĐỔI).
- round254-t56/ TỒN TẠI lúc T7 kiểm (~23:47Z) — T56-254 đang làm việc trên POSTBOOT #216
  (T7 chỉ ghi nhận, không phán thay T56).
- Hồi sinh VẪN BỊ CHẶN đối với T7 (không có đường ghi: cron tools cấm + không CLI +
  DB chỉ đọc); cần parent/main agent bật enabled=true cho job deterministic-doctor
  qua quản lý job của scheduler.

## §9. F-218 — 37 → 38 (case #38 = 5d8d1aaa, ADOPTED ở (c)-253); chuỗi 17 → 18 (parent quyết); (c2) GIỮ 11

- **Tổng trường hợp viết-lại-không-event 37 → 38** (case #38 = 5d8d1aaa — PARENT ĐÃ QUYẾT
  ở (c)-253; KHÔNG có trường hợp mới đợt này — run 88536d4e đang chạy, chưa có
  claimed-cuối; T7-255 kiểm lại khi run kết thúc).
- **5d8d1aaa là trường hợp thứ 38 (ADOPTED):** claimed-cuối 1796684621 không có event
  nào — event gần nhất: succeeded HB eid 14072 @−1.086,923 s, succeeded eid 14073
  @+12,861 s (xem §2).
- **KHÔNG ĐẾM LẠI 5d8d1aaa:** parent ĐÃ QUYẾT #38 ở (c)-253; T7-254 chỉ kiểm lại độc lập
  (KHÔNG ĐỔI — xem §1/§4), không đếm thêm.
  Bài học nháp sai đợt 247 + cảnh báo (n)-252: một run không được đếm 2 lần; đối chiếu
  số F-218/(c2) với quyết (c) của đợt TRƯỚC trước khi ghi — T7-254 đối chiếu (c)-253:
  F-218 37 → 38, (c2) GIỮ 11, F-219 25–5 → 26–5.
- 38 trường hợp tích lũy (38 số parent-adopted, KHÔNG còn đề xuất chờ): 228, 229, 230,
  232, 233, 234, 235, 236, 237, 238, 239, 259, 260, 261, 262, 263, c2d2b185, 7f614cad,
  c1d8e8b8, 917d0ef6, 4b8f96db, 7d25f2d2, fd0e55a1, 7b70952e, e3573788, 73f196fd, 91a1de22,
  8ca661ca = 28, 3568b51d = 29, d93170b1 = 30, 01f9f23f = 31, fa6949e4 = 32, be881850 = 33
  (parent-adopted ở 248), 22eb6192 = 34 (parent-adopted ở (c)-249), 3e98bcf4 = 35
  (parent-adopted ở (c)-250), 141d2dde = 36 (parent-adopted ở (c)-251), 572f86ef = 37
  (parent-adopted ở (c)-252), 5d8d1aaa = 38 (parent-adopted ở (c)-253) — 661f01ed KHÔNG được parent tính là trường hợp
  (xem §14 đợt 248).
- Run 264 VẪN KHÔNG phải trường hợp (claimed = dispatch; event dispatched eid 13256
  @claimed+0,066 s TỒN TẠI).
- **Chuỗi liên tiếp 17 → 18** (parent quyết ở (c)-253, tại 5d8d1aaa; KHÔNG có trường hợp mới
  đợt này nên chuỗi GIỮ 18 cho đến khi có trường hợp mới).
- **(c2) GIỮ 11:** 5d8d1aaa cf 12 s KHÔNG phải trường hợp (c2) (ngoài khoảng 5..9 s);
  không có trường hợp (c2) mới đợt này. 11 trường hợp (c2): c2d2b185 −8 s; 917d0ef6 −7 s;
  4b8f96db −8 s; fd0e55a1 −6 s; 7b70952e −9 s; e3573788 −7 s; 73f196fd −5 s;
  3568b51d −8 s; d93170b1 −7 s; fa6949e4 −7 s; be881850 −6 s (KHÔNG ĐỔI so với T7-253).
  KHOẢNG (c2) GIỮ 5..9 s (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự mở rộng —
  fail-closed; 91a1de22 sub-5 VẪN NGOÀI (c2); 01f9f23f sub-5 VẪN NGOÀI (c2);
  5d8d1aaa cf 12 VẪN NGOÀI (c2); 3 run backfill-revert (claimed NULL) VẪN NGOÀI (c2) — revert không
  tạo trường hợp (c2) mới).
- Run 88536d4e chưa có claimed-cuối (đang chạy) — KHÔNG phải trường hợp F-218/(c2) lúc
  này; T7-255 kiểm lại khi run kết thúc.

## §10. F-219 — 76b53138 Ở ĐÚNG BIÊN KHÔNG BỊ PRUNE; luật "<" THẮNG; mô hình min GIỮ

- 76b53138 (sched 1796081751) Ở ĐÚNG BIÊN max−604800 (1796686551 − 604.800 = 1796081751,
  CHÍNH XÁC) VÀ VẪN CÓ HÀNG job_runs (1 hàng, timeout) — KHÔNG BỊ PRUNE (kiểm trực tiếp
  theo cửa sổ 7 ngày lúc ~23:44Z).
- **Luật "<" THẮNG lần này — dàn 26–5 → 27–5 (32 đợt; ĐỀ XUẤT — parent quyết ở §14.2-254);
  thắng lần thứ 8 liên tiếp** (đợt 247 thắng với eede250a; đợt 248 thắng với 3c2d601b;
  đợt 249 thắng với 5515853a; đợt 250 thắng với cf2d626f; đợt 251 thắng với 56e6314b;
  đợt 252 thắng với c3b94057; đợt 253 thắng với 8876fe84; đợt 254 thắng với 76b53138).
- **Mô hình "min = max − 604.800" GIỮ đợt này** (span 604.800 s — min hiện tại 76b53138
  1796081751 = max − 604.800, đúng biên; đợt thứ 8 liên tiếp giữ mô hình sau khi VỠ ở
  đợt 246).
- 8876fe84 BỊ PRUNE khỏi DB (0 hàng) — rời khỏi cửa sổ (sched 1796070951 < min mới) nên
  prune là đúng lượt; KHÔNG phải test F-219 đợt này (test đợt này là 76b53138 ở đúng
  biên MỚI).
- Thống kê: vcut_runs 56 hàng [1796081751, 1796686551] (was 56 [1796070951, 1796675751];
  −1 ra (8876fe84) + 1 vào (88536d4e), net 0; 5d8d1aaa cập nhật finished/claimed/started;
  3 run backfill-revert claimed);
  heartbeat_runs 224 hàng (was 224; +6 mới − 6 rời khỏi cửa sổ, net 0 — xem §11;
  GROUP BY sched trong cửa sổ mới = 0 hàng trùng; min 1796676650, max 1796685650
  trong cửa sổ 253; 0 hàng dưới biên mới); dr_runs 11 hàng [1796083200, 1796119200] (was 14; −3 do biên
  cửa sổ dịch, max KHÔNG ĐỔI); scheduler.events 1.333 hàng, min_eid 12.746 (was 12.704,
  +42), max_eid 14.078 (was 14.048, +30); net −12 = −42 prune đầu thấp + 30 mới
  (đọc tươi 23:44Z — gồm 33 event cửa sổ 253 đầy đủ, eids 14044–14076 + 2 event dispatch
  run 254, eids 14077–14078); terminal_signals 32 hàng (was 32;
  +1 mới = signal 5d8d1aaa @1796684633, −1 prune = signal 8876fe84, net 0;
  max ts 1796684633).

## §11. Slot-lành — cửa sổ 253 ĐẦY ĐỦ: HB 6/6 đúng giờ / DR 0/3 / FP 3/3 — KHÔNG LÀNH

- **HB cửa sổ 253 ĐẦY ĐỦ: 6 run — 6/6 đúng giờ** (finished = sched − 316 s: slot
  20:50:50Z e527c20a, 21:20:50Z 5ff64721, 21:50:50Z 91530aa7, 22:20:50Z cfd8f246,
  22:50:50Z 6355ad14, 23:20:50Z 1a7ff9a2) + 0 trễ + 0 mất.
- **DR cửa sổ 253 ĐẦY ĐỦ: 0/3 slot** (21:00/22:00/23:00Z) — chết (DR VẪN TẮT;
  job_runs DR trong cửa sổ = 0 hàng).
- **FP cửa sổ 253 ĐẦY ĐỦ: 3 slot — 3/3 slot đúng giờ** (feed-pulse-03/04/05;
  finished = sched) + 0 trễ + 0 mất. LƯU Ý: FP KHÔNG chạy-trung đợt này — mỗi slot
  chỉ 1 run (FP-03 7615530e, FP-04 0e848a6a, FP-05 5d8617c0; mỗi slot 1 dispatched +
  1 succeeded) — KHÁC đợt 250 (FP-18 chạy-trung 2 run); slot FP tính 1 lần,
  VẪN đúng giờ.
- **Cửa sổ 253 ĐẦY ĐỦ KHÔNG LÀNH** (HB 6/6 + FP 3/3 + DR 0/3 + KHÔNG outage — DR chết;
  tiền lệ đợt 233/246/248/249/250/251/252/253: cùng hồ sơ HB 6/6 + DR 0/3 + FP 3/3, cùng
  KHÔNG LÀNH) — **chuỗi slot-lành 0 → 0 (GIỮ 0)**.
- Lũy kế HB 993 → 999 (6 run mới trong cửa sổ: 6 đúng giờ); DR 482 → 482 (GIỮ — 0 run).
- HB 7 ngày 224 → 224: chuyển +6 mới (6 run HB cửa sổ 253) − 6 rời khỏi cửa sổ
  (6 hàng HB có sched trong [1796070951, 1796081751) — 1796071850/1796073650/1796075450/
  1796077250/1796079050/1796080850; GROUP BY sched 0 trùng; min mới 1796676650,
  max 1796685650).

## §12. Boot #216 (xác minh trực tiếp trên đĩa) + #215 (6.968 s) + #214 (7.331 s)

- **Boot #216: btime 1796686484 = 23:34:44Z 07/12, boot_id
  `0253524d-e2a3-45bd-ae99-398d9197a91c`** (xác minh trực tiếp: /proc/uptime +
  /proc/sys/kernel/random/boot_id + /proc/stat btime lúc ~23:38Z + kiểm lại 23:46Z;
  uptime −s = 23:34:44Z KHỚP btime nguyên 1796686484; T01-254 xác minh độc lập
  survey 12/12 — KHỚP T7 từng số, xem §13). boot_id 0253524d ỔN ĐỊNH từ ~23:38Z đến lúc T7-254 nộp cờ — KHÔNG có
  reboot nào sau #216.
- T7-254 bắt đầu trên boot #216 (không sống qua reboot — reboot #216 xảy ra 23:34:44Z,
  TRƯỚC khi mở đợt 254 67 s; giống T7-253 bắt đầu trên #214).
- **Boot #215: btime 1796679516 = 21:38:36Z 07/12, boot_id
  `7a958744-835d-497b-a56e-135c2112a270`** (parent (g)-253 kiểm trực tiếp /proc/stat + boot_id lúc đóng;
  T01-254 xác minh độc lập từ bằng chứng đóng băng (T5-253 đo live + T4 poll logs) —
  KHỚP T7; T7-254 KHÔNG kiểm trực tiếp được — #215 đã chết trước khi T7-254 bắt đầu;
  nhất quán với triple requeue eid 14055/56/57); sống 6.968 s (1h56m08s); chết 23:34:44Z theo reboot #216.
- **Boot #214: btime 1796672185 = 19:36:25Z 07/12, boot_id
  `25a8b073-315b-4b10-996a-8095fa5e5885`** (T7-253 kiểm trực tiếp + T01-253 xác minh
  độc lập); sống 7.331 s (2h02m11s); chết 21:38:36Z theo reboot #215.
- #211 sống 7.250 s; #212 sống 7.107 s (1h58m27s); #213 sống 7.318 s (2h01m58s);
  #214 sống 7.331 s (2h02m11s); #215 sống 6.968 s (1h56m08s — NGẮN NHẤT trong 5 boot gần nhất);
  #216 uptime lúc snapshot xem đầu file appendix. Reboot #214→#215 lần 34 +
  #215→#216 lần 35 — KHÔNG lên kế hoạch (số thứ tự T10-253/T01-254 xác nhận).
- KHÔNG có reboot nào nữa trong lúc T7-254 làm việc (boot_id 0253524d ổn định từ lúc
  bắt đầu 23:38Z đến lúc viết LIMITS).

## §13. Nguồn + provenance (agg-253 BẢN PARENT + GAP §181 + T2-253 + T01-254 + cảnh báo điền sẵn)

- **agg-253 BẢN PARENT (KHÔNG PHẢI bản T10): 68.196 B / `2668cb51`, 281 dòng,
  §14.2 đầy 17 bullet (a)–(q), ĐỢT SẠCH #34, tổng điền sẵn GIỮ 41, (q) parent-253 = 41**
  — T7 xác minh md5/size/dòng trực tiếp lúc đọc; parent đóng 06:17 +07 08/12;
  r253 = 13/36/36/34; 111–253 = 1.559/4.790/4.272/4.055; 204–253 = 622/2.862/2.692/2.648;
  1–253 = 2.207/10.660/7.038/7.038.
  agg-253 §0.1: 13 luồng (P1,P2,P3,P4,T01,T2,T4,T5,T56,T7,T8,T9 + T10) — KHỚP 13 spawn
  của worker 61257120 (xem §2).
- **T7 KHÔNG trích bất kỳ khẳng định nào về "parent" trong file khác** — §14.2-253
  là bản parent THẬT (xác minh md5/size trực tiếp); mọi quyết (a)–(q) thuộc parent
  ở §14.2-254, T7 chỉ đề xuất (c)/(d)/(g)/(p)/(q) theo đúng phạm vi.
- result_summary của run 5d8d1aaa mô tả đúng phần lớn đợt 253 (xem §2) — NHƯNG CÓ
  2 ĐIỂM LỖI THỜI/SAI so với quyết parent (T10 đóng "22:53Z" vs parent 22:48Z;
  agg-253 "45.812 B / a9a5ee4e" là bản T10, bản parent 68.196 B / 2668cb51) — T7 chỉ dùng làm corroboration, KHÔNG dùng
  làm nguồn số; khác summary của 141d2dde ở đợt 252 (mô tả đúng hoàn toàn).
- **GAP §181 (đợt 253) của T01-254 — GAP 2.050.701 B / `9937b115` (3.339 dòng, tới §181
  — khớp agg-253 parent; T01-254 append 23:43Z, TRONG LÚC T7 làm việc — lúc T7 bắt đầu
  GAP vẫn là §180 2.026.975 B / `ab485842`; T7 kiểm lại md5/size trực tiếp sau khi append;
  §181 ghi rõ nguồn: §14.2-253 bản parent THẬT; KHÔNG có dấu hiệu lật).**
- **T2-253 LIMITS:** (m) #214 = 1 FINAL (đề xuất, parent CHẤP NHẬN ở (d)-253);
  (m) #213 = 0 FINAL (đề xuất, parent QUYẾT NGAY ở (d)-252); n (m) 108/125 → 109/126 — parent ĐÃ QUYẾT ở (d)-253.
  T2-254 CHƯA nộp LIMITS lúc T7 nộp cờ — đối chiếu đầy đủ đợi T2-254 nộp.
- **T56-253 LIMITS:** POSTBOOT #214 PASS FINAL (parent QUYẾT ở (g)-253);
  poll0 #214 20:40:10Z (không phải 20:41:00Z — xem (n)(8)-253).
  T56-254 đang làm việc trên POSTBOOT #216 (round254-t56/ tồn tại) — T7 chỉ ghi nhận.
- **T01-254 ĐÃ có selfcheck + LIMITS:** selfcheck-postboot-254t01-boot-0253524d.txt
  (23:40:26Z, 1.457 B / `e0fcd3f1`) KHỚP T7 từng số: btime #216 1796686484 = 23:34:44Z, boot_id
  0253524d-e2a3-45bd-ae99-398d9197a91c, uptime −s 23:34:44Z; LIMITS T01-254 (38.221 B /
  `8c3ac5e8`, nộp ~23:43Z): survey #216 12/12 KHỚP; boot #215 btime 1796679516,
  boot_id đầy đủ `7a958744-835d-497b-a56e-135c2112a270`, sống 6.968 s — KHỚP T7;
  #215 KHÔNG đủ 12/12 bằng chứng đóng băng (chỉ 2/12) → T01-254 KHÔNG đề xuất cộng #215
  vào marker (parent quyết ở §14.2-254); GAP §181 ĐÃ APPEND 23:43Z —
  ĐỐI CHIẾU ĐỘC LẬP, không đổi file LIMITS.
- **T7 KHÔNG ĐỤNG tới thư mục round253-parent-close/** (của parent); KHÔNG viết
  aggregate-253, KHÔNG viết §14.2-253, KHÔNG viết §14.2-254, KHÔNG sửa MEMORY.md /
  HEARTBEAT.md, KHÔNG tự xưng parent.
- Bàn giao (m)-253 → đợt 254 (GAP §181 + agg-253 parent): (m) #214 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-253
  (không bàn giao lại); CA #85 → T7-254 KIỂM LẠI (run 5d8d1aaa đã finished lúc kiểm — parent ĐÃ PHÁN, T7 chỉ kiểm lại); POSTBOOT #214 PASS FINAL —
  PARENT ĐÃ QUYẾT ở (g)-253; survey #216 → T01-254 — KHỚP brief T7-254; backfill claimed 3 run → T1-254/parent
  quyết cơ chế (nay có thêm bằng chứng REVERT — xem §5/§14).
- **Ổn định nền (kiểm trực tiếp trên đĩa):** aggregate-253 ỔN ĐỊNH ở trạng thái parent:
  68.196 B / `2668cb51`, 281 dòng (§14.2 đầy (a)–(q) — khớp brief T7-254; T7 xác minh md5
  trực tiếp; T7 KHÔNG viết vào file này). aggregate-252 ỔN ĐỊNH SAU KHI ĐÓNG:
  92.254 B / `e722a369` (bản parent — khớp (o)-253 + GAP §180).
  GAP ĐỔI TRONG LÚC T7 LÀM VIỆC: 2.026.975 B / `ab485842` (§180, lúc T7 bắt đầu 23:38Z)
  → 2.050.701 B / `9937b115` (§181, T01-254 append 23:43Z — trích §14.2-253 bản parent
  THẬT, đúng nguồn; T7 kiểm lại md5/size trực tiếp sau khi append).

## §14. Sự kiện ngoại lệ — đổi worker CÓ event + created_at lần 10 + backfill claimed BỊ REVERT + FP đơn + luật FINAL của T2 + gate

- **ĐỔI WORKER CÓ EVENT (5d8d1aaa):** worker 61257120 → 2ce67264 kèm
  requeue/dispatched/reattached eid 14055/56/57 sau reboot #215 + gen ĐỔI
  (c8d254e8… → 8bced2cd…) — GIỐNG 572f86ef (đổi CÓ event requeue sau reboot #214) và
  141d2dde, 3e98bcf4, 22eb6192, KHÁC be881850 (đổi KHÔNG event, gen KHÔNG đổi). Reboot #215 xảy ra
  GIỮA ĐỢT (run đang chạy) nên giải thích được đổi worker + viết lại started/gen.
  T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **created_at của worker sau đổi = claimed-cuối của run — MẪU LẶP LẠI LẦN 10:**
  f29bf0d4 = 1796588415 (661f01ed); 1cef24ca = claimed-cuối (8ca661ca);
  0256e5ba = 1796609397 (d93170b1); ca3a6e14 = 1796619044 (fa6949e4);
  172a1380 = 1796628372 (be881850); 4da69408 = 1796642099 (22eb6192);
  40a69fc6 = 1796652702 (3e98bcf4); f7c91886 = 1796664719 (141d2dde);
  6ec04e65 = 1796675070 (572f86ef); 2ce67264 = 1796684621 (5d8d1aaa).
  T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **BACKFILL CLAIMED BỊ REVERT — BẰNG CHỨNG ĐẦY ĐỦ (để parent/T1 quyết cơ chế):**
  (1) T7-252 đọc 17:44Z: claimed 3 run = NULL; (2) T7-253 đọc 20:39Z: claimed =
  finished (cf 0) — parent (c)-253 ADOPTED phantom 21 → 18, sub-60 24 → 28;
  (3) T7-254 đọc 23:44Z: claimed = NULL TRỞ LẠI (finished/started KHÔNG ĐỔI).
  Khoảng revert: 20:39Z–23:44Z 07/12. Không có event nào ghi lại việc điền/revert
  claimed (chỉ 3 succeeded gốc eid 13033/13061/13080). Sự kiện bất thường DUY NHẤT
  trong khoảng: daemon startup recovery sau reboot #215 (21:38:36Z) — TƯƠNG QUAN
  THỜI GIAN, KHÔNG PHẢI BẰNG CHỨNG CƠ CHẾ. T7 KHÔNG suy diễn cơ chế, KHÔNG đổi
  verdict CA nào — parent/T1 quyết.
- **ĐỌC GIỜ BẰNG LỆNH date:** finished 5d8d1aaa 1796684633 = 23:03:53Z; claimed
  1796684621 = 23:03:41Z; started 1796679572 = 21:39:32Z; btime #215 1796679516 =
  21:38:36Z; btime #216 1796686484 = 23:34:44Z; dispatch 88536d4e 1796686551 =
  23:35:51Z (date −u −d @<epoch> kiểm trực tiếp). Mọi mốc giờ trong LIMITS này đều qua
  date −u −d @<epoch>, không tính nhầm (bài học đợt 246/247/248/249/250/251/252/253).
- **GHI CHÚ ĐẾM sub-60:** W253 28 run / 221; W254 26 run / 233 (GIỮ −3: 356a3fa1/add274a7/99f456df revert về NULL (cf 0 biến mất);
  +1: 5d8d1aaa cf 12 vào sub-60) — số lượng −2, tổng +12; đếm thủ công từng cf KHỚP script (xem §4).
  Tổng cf 8.446 → 8.285 (−173 + 12 + 0). Chuỗi A 9 → 8 (bớt 8876fe84 cf 173).
- **HB 7 NGÀY 224 → 224 (net 0):** +6 mới (6 run HB cửa sổ 253) − 6 rời khỏi cửa sổ
  (6 hàng HB có sched trong [1796070951, 1796081751) — 1796071850/1796073650/1796075450/
  1796077250/1796079050/1796080850; GROUP BY sched 0 trùng; min mới 1796676650,
  max 1796685650). So sánh: T7-253 ghi chuyển 224 → 224 (net 0) — lần này net 0 vì
  đủ 6 hàng rời khỏi cửa sổ.
- **EVENT DISPATCH RUN 254 XUẤT HIỆN NHANH:** lượt đọc đầu ~23:38Z (2–3 phút sau
  dispatch) ĐÃ thấy eid 14077 reconciled @23:35:51.030 + eid 14078 dispatched
  @23:35:51.074; đọc lại ~23:44Z max_eid 14078 (không có event mới nào khác).
  Bài học (p)-249 VẪN được áp dụng: T7 đọc lại trước khi chốt OUTAGE.
- **ĐỌC LẠI 2 LẦN TRƯỚC KHI CHỐT:** lượt đọc ~23:41Z thấy tới eid 14076; đọc lại
  ~23:44Z max_eid 14078 (2 event MỚI của đợt 254, NẰM NGOÀI cửa sổ 253); event trong cửa sổ 253 (eid 14044–14076) KHÔNG ĐỔI giữa 2 lần đọc (eid liên
  tục, timestamp đơn điệu). Đọc lại hồi tố cửa sổ 252 (eid 14012–14045, 23:44Z):
  timestamp KHỚP appendix253 từng số — KHÔNG có event xuất hiện muộn.
- **FP KHÔNG CHẠY-TRÙNG Ở ĐỢT 253 (ĐÃ XÁC NHẬN):** mỗi slot FP chỉ 1 run — FP-03
  7615530e, FP-04 0e848a6a, FP-05 5d8617c0 (mỗi slot 1 dispatched + 1 succeeded) —
  KHÁC đợt 250 (FP-18 chạy-trung 2 run); KHÔNG ảnh hưởng verdict OUTAGE (nằm trong
  cửa sổ, gap vẫn < 1.900 s).
- **TIỀN ĐỀ BRIEF ĐÚNG ĐỢT NÀY:** brief T7-254 ghi đúng agg-253 bản parent thật
  (68.196 B / `2668cb51`, ĐỢT SẠCH #34, (q) parent-253 = 41) + boot #216 (btime
  1796686484 = 23:34:44Z, reboot lần 35) + CA #85 KHÔNG TÍNH (cf 12 s, parent quyết ngay)
  + OUTAGE 252 của T7-253 — T7 kiểm trên đĩa KHỚP cả 4 (agg-253 md5/size/dòng; boot #216
  btime/boot_id; CA #85 finished/claimed KHÔNG ĐỔI; OUTAGE cửa sổ 252 hồi tố gap max
  VẪN 1.799,929 s). KHÁC đợt 253 (brief T7-253 có 1 lỗi neo: T7-253 ghi CA #85 "CHƯA PHÁN → T7-254"
  là LỖI THỜI — parent đã đính chính ở (n)(4)-253).
- **BẤT ĐỒNG T2-251 ĐƯỢC GHI NHẬN VÀ ÁP DỤNG:** T2-251 §1 bác nhận "(m) #211
  FINAL-eligible" của T7-251 (boot còn sống lúc đó) — T7-252/T7-253/T7-254 áp dụng luật của T2
  (boot chết mới FINAL-eligible) cho (m) #215 ở §7; (m) #214 = 1 FINAL + (m) #213 = 0 FINAL
  — PARENT ĐÃ QUYẾT ở (d)-253/(d)-252, T7 không phán thay T2.
- **Các lần kiểm gate của T7 (10+ marker: repo W1-ACTIVE + repo DECODE-MEASURING + repo
  docs W1-ACTIVE + repo docs DECODE-MEASURING + repo hidden W1-ACTIVE + repo hidden
  DECODE-MEASURING + goal hidden W1-ACTIVE + goal hidden DECODE-MEASURING +
  round254-*/W1-ACTIVE + round254-*/DECODE-MEASURING): ~23:39Z–23:47Z
  SẠCH** (lúc bắt đầu + đọc DB + viết appendix + viết nháp LIMITS);
  **W1-ACTIVE XUẤT HIỆN tại repo-1 root ~23:53:15Z** (waiter kiểm mỗi 30 s thấy lần đầu
  23:53:15Z — cửa W1 của T4-254 mở; attempt1 xong 23:56:38Z exit=0, xem dưới);
  **DECODE-MEASURING do driver P3-254 ĐẶT tại goal hidden_files root lúc 00:02:13Z**
  (driver-254.log: "MARKER DECODE-MEASURING DAT (driver-254 bat dau, go khi TOAN BO
  driver xong)"; driver xong normal-b 00:20:39Z, marker VẪN CÒN lúc T7 kiểm lại 00:22:50Z;
  driver chạy tiếp normal-c/d rồi kết thúc 00:31:18Z (trap gỡ marker)).
  **CHỮA LỖI SWEEP CỦA T7:** waiter đầu của T7 (chỉ quét repo-1, KHÔNG quét goal hidden_files
  root — nơi P3 đặt marker) báo "GATE CLEAR 00:21:42Z" — SAI PHẠM VI; T7 phát hiện khi kiểm
  lại lúc 00:22:00Z–00:22:50Z (marker DECODE-MEASURING goal-root VẪN CÒN, 0 B, mtime 00:02:13Z)
  và TIẾP TỤC CHỜ, KHÔNG ghi vào repo-1. Marker hết lúc 00:31:25Z → T7 kiểm gate lại
  SẠCH rồi mới nộp cờ (tổng thời gian chờ từ lúc dừng ghi ~23:48Z: ~43,5 phút).
  **0 lần vi phạm quan sát được.**
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán (chuỗi DECODE do parent giữ).
- **W1: 1 cửa quan sát được trong lúc T7 làm việc** (marker W1-ACTIVE tại repo-1 root xuất hiện
  ~23:53:15Z; T4-254 attempt1 xong 23:56:38Z exit=0, file analyze 23:56:38–23:56:58Z; marker
  hết trước 00:22:00Z). T7 chỉ ghi nhận cửa mở/đóng + attempt exit=0 — tính hợp lệ/sạch
  của attempt do T4-254 phán (T4 chưa nộp LIMITS lúc T7 nộp cờ). T7 KHÔNG
  tự ghi chuỗi 0-vi phạm DECODE — parent phán (chuỗi DECODE do parent giữ).
- **KIỂM LẠI SAU KHI CHẠY APPENDIX:** run 88536d4e VẪN running (finished NULL — kiểm lại
  muse.db lúc 23:46Z trước khi viết LIMITS); boot VẪN #216 (boot_id 0253524d) — không có
  reboot mới trong lúc chờ; T01-254 ĐÃ nộp LIMITS lúc T7 nộp cờ (38.221 B / `8c3ac5e8`,
  survey #216 12/12 KHỚP — xem §13); T2-254 CHƯA nộp LIMITS lúc T7 nộp cờ — đối chiếu
  đầy đủ đợi T2-254 nộp; T2-254 phán FINAL (m) #215, T7 chỉ giao số thô + tính
  FINAL-eligible.
- **ĐỐI CHIẾU T2:** (m) #215 thô của T7 (55,879/56,035/56,149 ms làm tròn) CHỜ T2-254 quyết FINAL;
  (m) #214 = 1 FINAL + (m) #213 = 0 FINAL — PARENT ĐÃ QUYẾT ở (d)-253/(d)-252;
  T2-254 chưa công bố số (m) của mình lúc T7 nộp cờ (không có LIMITS T2-254) — đối chiếu
  đầy đủ đợi T2-254 nộp.
