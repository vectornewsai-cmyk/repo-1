# PHASE9 ROUND 253 — T7 LIMITS (CA / OUTAGE)

Đợt 253 — đợt thứ 61 thực chạy theo hướng mới (mở lượt cron 03:35:51 +07 08/12/2026,
run 5d8d1aaa, trên boot #214; reboot #213→#214 lần 33 lúc 19:36:25Z, 59m26s TRƯỚC
khi mở đợt).
Boot hiện tại #214 (btime 1796672185 = 19:36:25Z, boot_id `25a8b073-…` — T7 xác minh
trực tiếp từ /proc/uptime + /proc/sys/kernel/random/boot_id + /proc/stat btime;
T01-253 xác minh độc lập — KHỚP T7 từng số, xem §12).
Nguồn: muse.db đọc tươi 20:39Z – 20:52Z 07/12/2026 (job_runs / scheduler.events / jobs /
terminal_signals / subagent_spawns / agents) + kiểm lại run mở đợt + boot lúc 20:47Z
(run 5d8d1aaa VẪN running, boot VẪN #214 — xem §14) + đọc lại events 2 lần sau dispatch
run 253 (event xuất hiện muộn — xem §14).
Phương pháp kế thừa appendix252.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round253-t7/appendix253.py`
(192 check, 0 FAIL) + `appendix253.txt`.

## §1. Verdict — CA #84 KHÔNG TÍNH (NHẠY, PARENT ĐÃ QUYẾT — T7-253 KIỂM LẠI); CA #85 CHƯA PHÁN; OUTAGE KHÔNG MỚI

- **CA #84 = run 572f86ef SUCCEEDED cf 12 s → KHÔNG TÍNH (NHẠY) — PARENT ĐÃ QUYẾT
  ở (c)-252; T7-253 KIỂM LẠI ĐỘC LẬP KHỚP TỪNG SỐ (không phán lại).**
  Họ CA **GIỮ 56 = 31S/17T/8F** (không thêm dòng vì KHÔNG TÍNH); chuỗi SUCCEEDED
  **GIỮ 8**; chuỗi nhạy **GIỮ 2** (verdict nhạy — cf viết-lại 12 s KHÔNG TÍNH, cf không viết-lại 10.131 s
  TÍNH; verdict đổi chiều theo viết-lại).
  F-218 trường hợp thứ 37 = 572f86ef (**ADOPTED** ở (c)-252 — KHÔNG phải đề xuất mới);
  (c2) GIỮ 11 (cf 12 s ngoài khoảng 5..9 s). Parent quyết ở §14.2-252.
- **CA #85 = run 5d8d1aaa (run mở đợt 253) — CHƯA PHÁN** (đang chạy; dispatched đúng giờ
  +0,083 s; kiểm lại 20:47Z VẪN running — T7-254 phán khi run kết thúc).
- **OUTAGE: KHÔNG MỚI trong cửa sổ đợt 252 ĐẦY ĐỦ.** Gap max **1.799,929 s**
  < ngưỡng 1.900 s (thiếu 100,071 s mới chạm ngưỡng); SQL lag() độc lập 1.799,928802 s
  — KHỚP l2f. Tổng outage **GIỮ 22**. HB **6/6 đúng giờ**, FP **3/3 slot đúng giờ**
  (KHÔNG chạy-trung đợt này — mỗi slot chỉ 1 run), DR **0/3 slot** — cửa sổ
  **KHÔNG LÀNH** (DR 0/3 — tiền lệ đợt 233/246/248/249/250/251/252); chuỗi slot-lành
  **0 → 0**. Lũy kế HB 987 → 993, DR 482 → 482.
  Kiểm lại cả cửa sổ T7-252 (xem §6): cửa sổ 251 hồi tố gap max VẪN 1.799,952 s;
  cả 2 đều KHÔNG MỚI.
  **TIỀN ĐỀ BRIEF ĐÚNG ĐỢT NÀY:** brief ghi đúng agg-252 bản parent thật (92.254 B /
  `e722a369`, ĐỢT SẠCH #33, (q) parent-252 = 39) + boot #214 (btime 1796672185 =
  19:36:25Z, reboot lần 33) + CA #84 KHÔNG TÍNH (cf 12 s, parent quyết ngay) +
  OUTAGE 252 của T7-252 — T7 kiểm trên đĩa KHỚP cả 4 (xem §6/§13/§14).
  KHÁC đợt 252 (brief T7-252 có 2 lỗi neo F-218/F-219 — xem (n)-252).
- **(m) thô:** #214 **47,770 / 47,851 / 47,913 ms** (làm tròn; boot #214 ĐANG SỐNG →
  CHƯA FINAL-eligible theo luật của T2 — T2-253 quyết FINAL; #213 = 0 FINAL +
  #212 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-252, T7 không phán lại).
  n (m): (d)-252: 107/124 → 108/125 — PARENT ĐÃ QUYẾT; T7 không quyết n.
- **PHÁT HIỆN MỚI — BACKFILL CLAIMED:** claimed của 3 run 356a3fa1/add274a7/99f456df
  ĐƯỢC ĐIỀN (= finished, cf 0) trong khoảng 17:44Z–20:39Z 07/12 — đợt 252 (đọc 17:44Z)
  VẪN NULL, đợt 253 (đọc 20:39Z) ĐÃ CÓ. Phantom **21 → 18**; sub-60 **24 → 28 run**
  (tổng 209 → 221, +12 chỉ từ 572f86ef — 3 run backfill cf 0). KHÔNG đổi verdict CA
  nào. T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-253 đã poll POSTBOOT #214 — poll0 check-only exit=0 lúc 20:41:00Z).
- **F-218: GIỮ 37** (case #37 = 572f86ef, ADOPTED ở (c)-252 — KHÔNG có trường hợp mới
  đợt này); **chuỗi GIỮ 17**; **(c2) GIỮ 11** (không có trường hợp mới).
- **F-219: luật "<" THẮNG** (8876fe84 ở đúng biên max−604800 KHÔNG BỊ PRUNE) —
  **25–5 → 26–5** (đề xuất — parent quyết ở §14.2-253); mô hình cửa sổ "min = max − 604800" **GIỮ** (span 604.800 s, đợt thứ 7 liên tiếp).
- **Gate T7-253: 0 vi phạm W1/DECODE của T7** (1 lần BLOCKED đúng — marker
  DECODE-MEASURING xuất hiện 20:48:06Z, T7 dừng ghi ngay, chờ 32,5 phút tới khi
  marker hết ~21:20Z rồi mới viết tiếp — xem §14).
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #84 — run 572f86ef SUCCEEDED, cf-cuối 12 s → KHÔNG TÍNH (NHẠY) — PARENT ĐÃ QUYẾT; T7-253 KIỂM LẠI

- Run 572f86ef: rid `572f86ef-8a77-4406-ace7-36e2af515419`; sched 1796664951 =
  17:35:51Z 07/12 (cron 00:35:51 +07 08/12 — run mở đợt 252); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `3cfa22ff-2f9a-44d4-8f4d-4138a7268696` (parent agent — worker của lượt mở đợt 252) →
  worker HIỆN TẠI `6ec04e65-77cb-4e4a-960b-dd4de8f34891` (xem dưới — worker ĐỔI
  CÓ event requeue); gen `cron_boot_c8d254e8d47148898a5b2e896ae40593` (boot #214 —
  gen ĐÃ ĐỔI sau requeue, khác ae01c0e9 của boot #213 lúc dispatch).
- finished 1796675082 = **20:24:42Z 07/12** (date -u -d @1796675082 — xem §14) —
  claimed-cuối 1796675070 = 20:24:30Z — 12 s TRƯỚC finished.
  **cf-cuối = 12 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
  **NHẠY:** cf không viết-lại = finished − sched = 10.131 s (≥ 60 → TÍNH) —
  verdict ĐỔI chiều theo viết-lại (tiền lệ #79 cf 7 s / #80 cf 6 s / #83 cf 10 s).
  Chuỗi nhạy GIỮ 2; chuỗi SUCCEEDED GIỮ 8; họ CA GIỮ 56 = 31S/17T/8F.
- Dispatch đúng giờ: dispatched eid 14012 @1796664951.111 = sched +0,111 s;
  reconciled eid 14011 @+0,061 s.
  Requeue sau reboot #214: requeued_after_restart eid 14031 @19:37:12.770Z
  (detail "daemon startup recovery") + dispatched eid 14032 @19:37:12.851Z +
  reattached_after_restart eid 14033 @19:37:12.913Z
  (detail "execute turn already complete (model-output evidence)").
  Succeeded event eid 14043 @finished + 0,661 s.
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796675082**
  (= finished + 0 s; producer 6ec04e65, gen c8d254e8… — worker MỚI sau đổi)
  — message = result_summary (xem dưới); signal_type GIỐNG 141d2dde
  (`notify_main_agent`), KHÁC 22eb6192 (`nothing_to_report`).
  result_summary KHÔNG NULL lần này — nội dung mô tả ĐÚNG PHẦN LỚN đợt 252 (T10 đóng 20:22Z;
  r252 13/39/39/33; 204–252 = 609/2.826/2.658/2.614; agg-252 bản T10 63.438 B /
  `ed31a34c`, 305 dòng, §14.2 TRỐNG; GAP §179 đã append; boot #214 btime 1796672185;
  CA #83 KHÔNG TÍNH) — NHƯNG CÓ 2 ĐIỂM LỖI THỜI/SAI SO VỚI QUYẾT PARENT (c)/(f)/(n)-252:
  (1) "Chờ push 204–252 = 609 batch / 2.787 entry / 2.625 đường dẫn / 2.581 file mới" —
  SAI (đó là số 204–251; đúng là 609/2.826/2.658/2.614 — parent (n)(1) đã đính chính);
  (2) "pin #212 KĐDK" — parent (f)-252 quyết KHÔNG GHIM (sát nút, theo đuôi off40).
  T7 CHỈ dùng summary làm corroboration, KHÔNG dùng làm nguồn số — mọi số đếm lấy từ muse.db + đĩa
  (xem §13/§14). KHÁC summary của 141d2dde ở đợt 252 (mô tả đúng hoàn toàn).
  error_text NULL.
- **Worker ĐỔI CÓ event** (giống 141d2dde, 3e98bcf4, 22eb6192; khác be881850 đổi KHÔNG event):
  requeued/dispatched/reattached eid 14031/32/33 sau reboot #214 + gen ĐỔI
  (ae01c0e9… → c8d254e8…). Reboot #214 xảy ra GIỮA ĐỢT (run đang chạy) nên giải thích
  được đổi worker + viết lại started/gen. Worker MỚI 6ec04e65: created_at =
  1796675070 (= claimed-cuối của 572f86ef) — MẪU LẶP LẠI LẦN 9; status shutdown;
  updated_at = 1796675082 (= finished). Worker GỐC 3cfa22ff: created_at = 1796664951
  (= sched); status shutdown; updated_at = 1796675070 (= claimed-cuoi).
  `worker_history_agent_id` = 3cfa22ff (worker GỐC — lịch sử ghi đúng).
- **Spawn:** worker GỐC spawn 13 lần — 12 @1796665201 (sched+250 s) + 1 @1796665202
  (sched+251 s; 13 luồng đợt 252: P1,P2,P3,P4,T01,T2,T4,T5,T56,T7,T8,T9 + T10 — khớp
  agg-252 §0.1 + summary). Worker MỚI spawn 0 lần — đổi worker không sinh luồng mới.
  Cả 13 spawn ghi dưới parent 3cfa22ff (worker GỐC) DÙ worker_agent_id của run đã đổi
  sang 6ec04e65 trước khi run kết thúc — attribution spawn GIỮ worker gốc
  (giống đợt 245/246/247/248/249/250/251/252).
- **F-218 trường hợp thứ 37 = 572f86ef (ADOPTED ở (c)-252 — KHÔNG phải đề xuất mới):**
  claimed-cuối 1796675070 không có event nào — event gần nhất: succeeded HB eid 14042
  @−535,921 s, succeeded eid 14043 @+12,661 s (xem §9).
  **KHÔNG phải trường hợp (c2):** cf 12 s NGOÀI khoảng 5..9 s; (c2) GIỮ 11.

## §3. CA #85 — run 5d8d1aaa (run mở đợt 253) — ĐANG CHẠY, CHƯA PHÁN

- Run 5d8d1aaa: rid `5d8d1aaa-9d95-4f03-8b4d-760e55a4dd90`; sched 1796675751 =
  20:35:51Z 07/12 (cron 03:35:51 +07 08/12 — run mở đợt 253); status **running**;
  attempt 1; `worker_execution_timed_out` false; worker
  `61257120-34b0-4f3a-a82a-d0fd3ae2abfe` (parent agent — worker của lượt mở đợt 253,
  chính là worker của T7-253); gen `cron_boot_c8d254e8d47148898a5b2e896ae40593`
  (boot #214 — gen CỦA #214, giống gen mới của 572f86ef sau requeue, khác gen #213 ae01c0e9…).
- started_at_utc = sched (KHÔNG bị viết-lại — chưa có requeue; dispatch tươi trên #214);
  claimed VẪN = sched (1796675751, chưa viết-lại — run đang chạy).
- Dispatch đúng giờ: dispatched eid 14045 @1796675751.083 = sched +0,083 s;
  reconciled eid 14044 @+0,044 s.
- Terminal-signal CHƯA CÓ, result_summary NULL (run đang chạy) — T7-254 kiểm lại.
- **CA #85 = run 5d8d1aaa — CHỜ T7-254 phán khi run kết thúc** (số CA tiếp theo sau #84).
  Run KHÔNG flag (−10.800,083/−10.800 — claimed = sched).
- Spawn: worker 61257120 spawn 13 lần — cả 13 @1796675959 (sched+208 s; 13 luồng đợt 253 —
  đối chiếu agg-253 §0.1 khi T10 nộp).
- LƯU Ý: event dispatch eid 14044/14045 XUẤT HIỆN NHANH lần này — lượt đọc đầu ~20:41Z
  (5–6 phút sau dispatch) ĐÃ thấy cả 2 event (@20:35:51Z); đọc lại ~20:46Z max_eid
  14048 (event MỚI FP-00 đợt 253, không phải event muộn của cửa sổ 252).
  Bài học (p)-249 VẪN được áp dụng: T7 đọc lại trước khi chốt OUTAGE.

## §4. Cửa sổ 7 ngày (CA) — 56 run, span đúng 604.800 s

- Cửa sổ [max−604800, max] = [1796070951, 1796675751] (max = sched run 5d8d1aaa, đang chạy).
  56 run; sched tăng chặt; min mới 8876fe84 (sched 1796070951 = max − 604.800 CHÍNH XÁC —
  ở đúng biên, VẪN CÓ HÀNG — xem §10).
- Thay đổi so với cửa sổ đợt 252: −1 ra (c3b94057, sched 1796060151 < min mới, BỊ PRUNE
  khỏi DB — 0 hàng) + 1 vào (5d8d1aaa, run mở đợt 253); 572f86ef cập nhật
  finished/claimed/started (SUCCEEDED cf 12 s — PARENT ĐÃ PHÁN ở (c)-252, T7-253 KIỂM LẠI ở §2);
  3 run backfill claimed (356a3fa1/add274a7/99f456df — xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **9 dòng (was 10 — −1: c3b94057 cf 225 ra khỏi
  cửa sổ; 572f86ef cf 12 không vào A; 3 run backfill cf 0 không vào A)**; thành phần **5S/3T/1F** (was 5S/4T/1F —
  −1 TIMEOUT); tổng cf **8.225** (was 8.450: −225).
  AX (= A đợt này — không có cancelled cf ≥ 60 trong cửa sổ): 9 dòng / 8.225.
- Sub-60: **28 run / 221** (was 24 run / 209 — +1: 572f86ef cf 12 vào sub-60;
  +3: 356a3fa1/add274a7/99f456df cf 0 vào sub-60 sau backfill).
- **Tổng cf toàn cửa sổ: 8.446** (= 8.225 + 221; chuyển: 8.659 − 225 + 12 + 0).
- Flag: flag-theo-dispatch VẪN chỉ 1 run (8ca661ca +110,971 s — DUY NHẤT, KHÔNG ĐỔI);
  flag-theo-sched **3 run** (was 4 — −1: c3b94057 +104 ra khỏi cửa sổ;
  76b53138 +145, 2b7decfc +457, 8ca661ca +111).
  8876fe84 KHÔNG flag (−358,431/−29); 572f86ef KHÔNG flag (−681,111/−681);
  5d8d1aaa KHÔNG flag (−10.800,083/−10.800).
  3 run backfill CÓ claimed NHƯNG KHÔNG có dispatch event (phantom — không entry DISP;
  flag_disp không xác định, loại khỏi FD; flag_sched đều < 60, không flag).

## §5. Phantom 18 + run 268 VẪN KHÔNG CÓ HÀNG + c3b94057 BỊ PRUNE + BACKFILL CLAIMED

- **18 phantom claimed-null (was 21 — −3 do backfill, xem dưới):**
  15 phantom cũ 241–258 + phantom 265/266/267 (9b388b86/7fc40a80/e0a643e7).
  Run 266 finished muộn +1.056 s; run 265/267 finished = sched (+0 s).
  Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm số CA.
- **BACKFILL CLAIMED — PHÁT HIỆN MỚI ĐỢT NÀY:** claimed của 356a3fa1/add274a7/99f456df
  ĐƯỢC ĐIỀN trong khoảng 17:44Z–20:39Z 07/12 — T7-252 đọc lúc 17:44Z VẪN NULL
  ("claimed BỊ XÓA đợt 246, không backfill"), T7-253 đọc lúc 20:39Z ĐÃ CÓ
  (= finished: 1796254911/1796276509/1796298109; cf 0). started_at VẪN NULL
  (không backfill started); finished KHÔNG ĐỔI. Cả 3 đều có claimed = finished
  CHÍNH XÁC (cf 0) — KHÔNG phải giá trị dispatch/sched gốc.
  Ảnh hưởng: phantom 21 → 18; sub-60 24 → 28 run (+3, +0 tổng cf); KHÔNG đổi
  verdict CA nào (cả 3 đều cf 0 < 60, không vào A, không phải F-218/(c2)).
  T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết có phải cơ chế
  dọn dẹp/backfill claimed cũ không.
- **Run 268 (sched 1796416551, 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG job_runs**
  (query theo scheduled_for_utc = 0 hàng, đọc tươi 20:39Z; parent GHI NHẬN ở (l)-242).
  Run 268 KHÔNG đếm là phantom (không có hàng để phán) — ghi riêng, không chiếm số CA.
- **c3b94057 BỊ PRUNE:** query job_runs theo run_id LIKE = 0 hàng (đọc tươi 20:44Z) —
  rời khỏi cửa sổ (sched 1796060151 < min mới 1796070951) nên prune là đúng lượt;
  KHÔNG phải test F-219 đợt này (test đợt này là 8876fe84 ở đúng biên MỚI — xem §10).
  56e6314b / cf2d626f / 5515853a / 3c2d601b / eede250a VẪN 0 hàng — các lần prune đợt 248/249/250/251/252 đúng.

## §6. OUTAGE — cửa sổ đợt 252 ĐẦY ĐỦ: KHÔNG MỚI (gap max 1.799,929 s)

- Cửa sổ dispatch đợt 252: [17:35:51Z, 20:35:51Z) = [1796664951, 1796675751] —
  2h59m59,972s (10.799,972 s; 1 slot 3h; cả hai dispatch đều đúng giờ +0,111/+0,083 s).
- **34 event** (eid 14012–14045, đọc tươi 20:41Z + đọc lại 20:46Z); **13 nhóm**;
  eid liên tục 14012–14045, timestamp tăng chặt theo eid — ledger đầy đủ, không mất
  event giữa. Cutoff: nhóm [14044, 14045] cắt ngang cutoff cuối (reconciled 14044
  @1796675751.044, 0,039 s trước dispatch 5d8d1aaa) — 14044 thuộc cửa sổ này theo quy
  ước nhóm (giống các đợt trước); nhóm đầu [14012] đơn (dispatch 572f86ef
  @1796664951.111 thuộc cửa sổ 252 — T7-252 đã đếm [14011, 14012] ở cửa sổ 251).
- **12 gap last-to-first:** 363,108 / 219,198 / 1.799,803 / 1.579,927 / 219,745 /
  1.799,622 / 1.298,579 / 281,131 / 219,917 / 1.799,929 / 548,583 / 668,383.
- **Gap max 1.799,929 s < ngưỡng 1.900 s** (thiếu 100,071 s mới chạm ngưỡng) —
  **KHÔNG CÓ OUTAGE MỚI.** 0 gap vượt ngưỡng 1.900 s; 3 gap vượt ngưỡng CŨ 1.600 s
  (1.799,803 / 1.799,622 / 1.799,929 — cả 3 là nhịp danh nghĩa HB 30 phút, KHÔNG phải
  outage; gap 1.579,927 DƯỚI 1.600 s). SQL lag() độc lập 1.799,928802 s — KHỚP l2f
  (eid 14040, `reconciled` 20:15:34.033974Z).
- **Tổng outage GIỮ 22** (KHÔNG MỚI đợt này; parent quyết ở §14.2-253). Đợt 253 là đợt
  THỨ HAI MƯƠI HAI có verdict OUTAGE của T7 (230, 231, 232, 233, 234, 235, 236, 237,
  240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253 — 238/239 mất lượt).
- Reboot #213→#214 (btime 19:36:25Z) NẰM TRONG gap 1.298,579 s (HB 19:15:34Z →
  requeued 572f86ef 19:37:12Z) — scheduler hồi sinh NHANH: event đầu sau reboot là
  requeued_after_restart eid 14031 @19:37:12Z, chỉ btime + 47,770 s; KHÔNG có slot HB
  nào mất quanh reboot (HB d1afdde4 @19:15:34Z trước, HB 3cd1d2e7 @19:45:34Z sau —
  cả hai đúng giờ). KHÔNG có im lặng trước reboot lần này (khác OUTAGE #22).
- 3 gap ~1.799 s (HB 17:45:34Z → HB 18:15:34Z; HB 18:45:34Z → HB 19:15:34Z;
  HB 19:45:34Z → HB 20:15:34Z): nhịp danh nghĩa HB 30 phút — KHÔNG phải outage
  (dưới ngưỡng ~100 s). Gap 1.579,927 s (HB 18:15:34Z → FP-01 18:41:54Z): khoảng yên
  trước FP. Gap 548,583 s (HB 20:15:34Z → succeeded 572f86ef 20:24:42Z): run kết thúc
  ngay sau HB. Gap 668,383 s (succeeded 572f86ef → reconciled 5d8d1aaa): khoảng yên
  trước khi run mới dispatch — event dispatch đọc lại 2 lần, đã có đủ.
  Gap 363,108 s (dispatch 572f86ef → FP-00): khoảng yên đầu cửa sổ.
- **Khe sampler của T9 KHÔNG phải OUTAGE:** T7 KHÔNG phán OUTAGE từ sampler gap của T9
  (bài học đứng ở brief T7-252/T7-253); T9-253 tự báo cáo sampler gap nếu có —
  đối chiếu khi T9 nộp.
- **Kiểm lại cửa sổ T7-252 (hồi tố):** đọc lại eid 13978–14012 (20:44Z): 35 event,
  timestamp KHỚP T7-252 từng số — KHÔNG có event xuất hiện muộn bên trong cửa sổ 251.
  Gap max cửa sổ 251 ĐẦY ĐỦ VẪN 1.799,952 s < 1.900 s — KHÔNG CÓ OUTAGE MỚI hồi tố.
  Tổng outage GIỮ 22 — xác nhận lần 2 (cửa sổ 251 hồi tố + cửa sổ 252 đầy đủ).

## §7. (m) thô — #214: 47,770 / 47,851 / 47,913 ms (CHƯA FINAL-eligible); #213 = 0 FINAL + #212 = 1 FINAL (PARENT ĐÃ QUYẾT)

- **(m) #214 THÔ: 47,769.544 / 47,851.036 / 47,912.984 ms** (làm tròn: **47,770 /
  47,851 / 47,913 ms**; btime NGUYÊN 1796672185 = 19:36:25Z; requeue eid 14031 /
  dispatched eid 14032 / reattached eid 14033 — run 572f86ef ĐÃ FINISHED SUCCEEDED +
  boot #214 ĐANG SỐNG → **CHƯA FINAL-eligible theo luật của T2; T2-253 quyết FINAL #214**).
  Leg 1 47,770 ms — KHÔNG phải chậm nhất (kỷ lục #205 64,553 ms GIỮ; #214 chậm hơn
  #212 1,489 ms ở leg 1).
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT 252):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL.
- **(m) #213 = 0 FINAL — PARENT ĐÃ QUYẾT ở (d)-252** (0 sự kiện requeue/reattach trong
  cửa sổ ĐẦY ĐỦ [17:34:27Z, 19:36:25Z); boot #213 ĐÃ CHẾT 19:36:25Z nên FINAL-eligible
  ngay). T7-253 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #212 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-252** (triple eids 13989/13990/13991,
  legs 46,281/46,382/46,450 ms LÀM TRÒN). T7-253 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- Ledger requeue: 21 event (was 20 — +1 mới cho #214: eid 14031; dispatched/reattached
  không đếm vào ledger requeue); không có event nào cho #198, #201, #204, #207, #208,
  #210, #213.
- **n (m):** (d)-252: n 107/124 → 108/125 (#212 = 1 cộng; #213 = 0 giữ) — PARENT ĐÃ
  QUYẾT; T7 chỉ giao số thô + tính FINAL-eligible/RỖNG, KHÔNG quyết n.
- Boot: #211 sống 7.250 s (2h00m50s); #212 sống 7.107 s (1h58m27s); #213 sống 7.318 s
  (2h01m58s); #214 uptime lúc snapshot xem §12. Reboot #212→#213 lần 32 +
  #213→#214 lần 33 — KHÔNG lên kế hoạch (số thứ tự T10-252/T01-253 xác nhận từ chuỗi survey;
  T7 chỉ xác minh btime + boot_id trực tiếp).

## §8. DR — VẪN TẮT

- deterministic-doctor enabled=false (đọc tươi 20:44Z 07/12) — KHÔNG ĐỔI so với
  T7-237 §S5 / T7-240 / T7-241 / T7-242 / T7-243 / T7-244 / T7-245 / T7-246 /
  T7-247 / T7-248 / T7-249 / T7-250 / T7-251 / T7-252.
- next_run_at_utc 1796288400 (09:00:00Z 03/12 — ĐÃ QUÁ HẠN); last_run/last_success
  1796119200 (10:00:00Z 01/12); KHỚP snapshot T7-252.
- DR job_runs: 14 hàng với sched trong [1796070951, 1796675751], max sched 1796119200,
  min 1796072400 — KHÔNG có run DR mới (was 17 hàng — −3 do biên cửa sổ dịch
  (sched 1796061600/1796065200/1796068800 rời dưới biên mới); max KHÔNG ĐỔI).
- round253-t56/ TỒN TẠI lúc T7 kiểm (~20:46Z) — T56-253 đang làm việc trên POSTBOOT #214
  (poll0-214-meta.txt + t56-postboot-poll0-25a8b073.log + run-poll1-253; T01-253 ghi nhận
  T56 poll0 check-only exit=0 lúc 20:41:00Z, 816 B — T7 chỉ ghi nhận, không phán
  thay T56).
- Hồi sinh VẪN BỊ CHẶN đối với T7 (không có đường ghi: cron tools cấm + không CLI +
  DB chỉ đọc); cần parent/main agent bật enabled=true cho job deterministic-doctor
  qua quản lý job của scheduler.

## §9. F-218 — GIỮ 37 (case #37 = 572f86ef, ADOPTED ở (c)-252); chuỗi GIỮ 17; (c2) GIỮ 11

- **Tổng trường hợp viết-lại-không-event GIỮ 37** (case #37 = 572f86ef — PARENT ĐÃ QUYẾT
  ở (c)-252; KHÔNG có trường hợp mới đợt này — run 5d8d1aaa đang chạy, chưa có
  claimed-cuối; T7-254 kiểm lại khi run kết thúc).
- **572f86ef là trường hợp thứ 37 (ADOPTED):** claimed-cuối 1796675070 không có event
  nào — event gần nhất: succeeded HB eid 14042 @−535,921 s, succeeded eid 14043
  @+12,661 s (xem §2).
- **KHÔNG ĐẾM LẠI 572f86ef:** T7-252 đề xuất #37 (với điều kiện lỗi thời), parent ĐÃ QUYẾT
  #37 ở (c)-252; T7-253 chỉ kiểm lại độc lập (KHÔNG ĐỔI — xem §1/§4), không đếm thêm.
  Bài học nháp sai đợt 247 + cảnh báo (n)-252: một run không được đếm 2 lần; đối chiếu
  số F-218/(c2) với quyết (c) của đợt TRƯỚC trước khi ghi — T7-253 đối chiếu (c)-252:
  F-218 36 → 37, (c2) GIỮ 11, F-219 24–5 → 25–5.
- 37 trường hợp tích lũy (37 số parent-adopted, KHÔNG còn đề xuất chờ): 228, 229, 230,
  232, 233, 234, 235, 236, 237, 238, 239, 259, 260, 261, 262, 263, c2d2b185, 7f614cad,
  c1d8e8b8, 917d0ef6, 4b8f96db, 7d25f2d2, fd0e55a1, 7b70952e, e3573788, 73f196fd, 91a1de22,
  8ca661ca = 28, 3568b51d = 29, d93170b1 = 30, 01f9f23f = 31, fa6949e4 = 32, be881850 = 33
  (parent-adopted ở 248), 22eb6192 = 34 (parent-adopted ở (c)-249), 3e98bcf4 = 35
  (parent-adopted ở (c)-250), 141d2dde = 36 (parent-adopted ở (c)-251), 572f86ef = 37
  (parent-adopted ở (c)-252) — 661f01ed KHÔNG được parent tính là trường hợp
  (xem §14 đợt 248).
- Run 264 VẪN KHÔNG phải trường hợp (claimed = dispatch; event dispatched eid 13256
  @claimed+0,066 s TỒN TẠI).
- **Chuỗi liên tiếp GIỮ 17** (tại 572f86ef — ADOPTED ở (c)-252; KHỚP (c)-252: chuỗi 16 → 17;
  không có trường hợp mới đợt này nên chuỗi GIỮ).
- **(c2) GIỮ 11:** 572f86ef cf 12 s KHÔNG phải trường hợp (c2) (ngoài khoảng 5..9 s);
  không có trường hợp (c2) mới đợt này. 11 trường hợp (c2): c2d2b185 −8 s; 917d0ef6 −7 s;
  4b8f96db −8 s; fd0e55a1 −6 s; 7b70952e −9 s; e3573788 −7 s; 73f196fd −5 s;
  3568b51d −8 s; d93170b1 −7 s; fa6949e4 −7 s; be881850 −6 s (KHÔNG ĐỔI so với T7-252).
  KHOẢNG (c2) GIỮ 5..9 s (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự mở rộng —
  fail-closed; 91a1de22 sub-5 VẪN NGOÀI (c2); 01f9f23f sub-5 VẪN NGOÀI (c2);
  572f86ef cf 12 VẪN NGOÀI (c2); 3 run backfill cf 0 VẪN NGOÀI (c2) — backfill không
  tạo trường hợp (c2) mới).
- Run 5d8d1aaa chưa có claimed-cuối (đang chạy) — KHÔNG phải trường hợp F-218/(c2) lúc
  này; T7-254 kiểm lại khi run kết thúc.

## §10. F-219 — 8876fe84 Ở ĐÚNG BIÊN KHÔNG BỊ PRUNE; luật "<" THẮNG; mô hình min GIỮ

- 8876fe84 (sched 1796070951) Ở ĐÚNG BIÊN max−604800 (1796675751 − 604.800 = 1796070951,
  CHÍNH XÁC) VÀ VẪN CÓ HÀNG job_runs (1 hàng, failed) — KHÔNG BỊ PRUNE (kiểm trực tiếp
  theo cửa sổ 7 ngày lúc ~20:39Z).
- **Luật "<" THẮNG lần này — dàn 25–5 → 26–5 (31 đợt; ĐỀ XUẤT — parent quyết ở §14.2-253);
  thắng lần thứ 7 liên tiếp** (đợt 247 thắng với eede250a; đợt 248 thắng với 3c2d601b;
  đợt 249 thắng với 5515853a; đợt 250 thắng với cf2d626f; đợt 251 thắng với 56e6314b;
  đợt 252 thắng với c3b94057; đợt 253 thắng với 8876fe84).
- **Mô hình "min = max − 604.800" GIỮ đợt này** (span 604.800 s — min hiện tại 8876fe84
  1796070951 = max − 604.800, đúng biên; đợt thứ 7 liên tiếp giữ mô hình sau khi VỠ ở
  đợt 246).
- c3b94057 BỊ PRUNE khỏi DB (0 hàng) — rời khỏi cửa sổ (sched 1796060151 < min mới) nên
  prune là đúng lượt; KHÔNG phải test F-219 đợt này (test đợt này là 8876fe84 ở đúng
  biên MỚI).
- Thống kê: vcut_runs 56 hàng [1796070951, 1796675751] (was 56 [1796060151, 1796664951];
  −1 ra (c3b94057) + 1 vào (5d8d1aaa), net 0; 572f86ef cập nhật finished/claimed/started;
  3 run backfill claimed);
  heartbeat_runs 224 hàng (was 224; +6 mới − 6 rời khỏi cửa sổ, net 0 — xem §11;
  GROUP BY sched trong cửa sổ mới = 0 hàng trùng; min 1796071850, max 1796674850;
  0 hàng dưới biên mới); dr_runs 14 hàng [1796072400, 1796119200] (was 17; −3 do biên
  cửa sổ dịch, max KHÔNG ĐỔI); scheduler.events 1.345 hàng, min_eid 12.704 (was 12.662,
  +42), max_eid 14.048 (was 14.015, +33); net −9 = −42 prune đầu thấp + 33 mới
  (đọc tươi 20:44Z — gồm 34 event cửa sổ 252 đầy đủ, eids 14012–14045; đọc lại 20:46Z
  max_eid 14.048 — event mới FP-00 đợt 253); terminal_signals 32 hàng (was 32;
  +1 mới = signal 572f86ef @1796675082, −1 prune = signal c3b94057, net 0;
  max ts 1796675082).

## §11. Slot-lành — cửa sổ 252 ĐẦY ĐỦ: HB 6/6 đúng giờ / DR 0/3 / FP 3/3 — KHÔNG LÀNH

- **HB cửa sổ 252 ĐẦY ĐỦ: 6 run — 6/6 đúng giờ** (finished = sched − 316 s: slot
  17:50:50Z 2d74e50f, 18:20:50Z d61bfdbb, 18:50:50Z d489918b, 19:20:50Z d1afdde4,
  19:50:50Z 3cd1d2e7, 20:20:50Z cf0c7be1) + 0 trễ + 0 mất.
- **DR cửa sổ 252 ĐẦY ĐỦ: 0/3 slot** (18:00/19:00/20:00Z) — chết (DR VẪN TẮT;
  job_runs DR trong cửa sổ = 0 hàng).
- **FP cửa sổ 252 ĐẦY ĐỦ: 3 slot — 3/3 slot đúng giờ** (feed-pulse-00/01/02;
  finished = sched) + 0 trễ + 0 mất. LƯU Ý: FP KHÔNG chạy-trung đợt này — mỗi slot
  chỉ 1 run (FP-00 c5ebb36f, FP-01 fc2f4c0f, FP-02 02e431e6; mỗi slot 1 dispatched +
  1 succeeded) — KHÁC đợt 250 (FP-18 chạy-trung 2 run); slot FP tính 1 lần,
  VẪN đúng giờ.
- **Cửa sổ 252 ĐẦY ĐỦ KHÔNG LÀNH** (HB 6/6 + FP 3/3 + DR 0/3 + KHÔNG outage — DR chết;
  tiền lệ đợt 233/246/248/249/250/251/252: cùng hồ sơ HB 6/6 + DR 0/3 + FP 3/3, cùng
  KHÔNG LÀNH) — **chuỗi slot-lành 0 → 0 (GIỮ 0)**.
- Lũy kế HB 987 → 993 (6 run mới trong cửa sổ: 6 đúng giờ); DR 482 → 482 (GIỮ — 0 run).
- HB 7 ngày 224 → 224: chuyển +6 mới (6 run HB cửa sổ 252) − 6 rời khỏi cửa sổ
  (6 hàng HB có sched trong [1796061050, 1796070951) — 1796061050/1796062850/1796064650/
  1796066450/1796068250/1796070050; GROUP BY sched 0 trùng; min mới 1796071850,
  max 1796674850).

## §12. Boot #214 (xác minh trực tiếp trên đĩa) + #213 (7.318 s) + #212 (7.107 s)

- **Boot #214: btime 1796672185 = 19:36:25Z 07/12, boot_id
  `25a8b073-315b-4b10-996a-8095fa5e5885`** (xác minh trực tiếp: /proc/uptime +
  /proc/sys/kernel/random/boot_id + /proc/stat btime lúc ~20:39Z + kiểm lại 20:47Z;
  uptime −s = 19:36:25Z KHỚP btime nguyên 1796672185; T01-253 xác minh độc lập —
  xem §13). boot_id 25a8b073 ỔN ĐỊNH từ ~20:39Z đến lúc T7-253 nộp cờ — KHÔNG có
  reboot nào sau #214.
- T7-253 bắt đầu trên boot #214 (không sống qua reboot — reboot #214 xảy ra 19:36:25Z,
  TRƯỚC khi mở đợt 253 59m26s; giống T7-252 bắt đầu trên #213).
- **Boot #213: btime 1796664867 = 17:34:27Z 07/12, boot_id
  `8cdb2242-17ec-47a2-befb-2a4d490ff604`** (T7-252 kiểm trực tiếp + T01-252 xác minh
  độc lập); sống 7.318 s (2h01m58s); chết 19:36:25Z theo reboot #214.
- **Boot #212: btime 1796657760 = 15:36:00Z 07/12, boot_id
  `a43f3892-2c12-48d8-ae0f-36e2bac5e82c`** (T56-251 kiểm trực tiếp + T01-251 selfcheck
  độc lập; T7-252 kiểm lại selfcheck trực tiếp — xem §13 đợt 252); sống 7.107 s (1h58m27s);
  chết 17:34:27Z theo reboot #213.
- #211 sống 7.250 s; #212 sống 7.107 s (1h58m27s); #213 sống 7.318 s (2h01m58s);
  #214 uptime lúc snapshot xem đầu file appendix. Reboot #212→#213 lần 32 +
  #213→#214 lần 33 — KHÔNG lên kế hoạch (số thứ tự T10-252/T01-253 xác nhận).
- KHÔNG có reboot nào nữa trong lúc T7-253 làm việc (boot_id 25a8b073 ổn định từ lúc
  bắt đầu 20:39Z đến lúc viết LIMITS).

## §13. Nguồn + provenance (agg-252 BẢN PARENT + GAP §180 + T2-252 + cảnh báo điền sẵn)

- **agg-252 BẢN PARENT (KHÔNG PHẢI bản T10): 92.254 B / `e722a369`, 323 dòng,
  §14.2 đầy 18 bullet (a)–(r), ĐỢT SẠCH #33, tổng điền sẵn GIỮ 41, (q) parent-252 = 39**
  — T7 xác minh md5/size trực tiếp lúc đọc; parent đóng 03:31 +07 08/12;
  r252 = 13/39/39/33; 111–252 = 1.546/4.754/4.238/4.021; 204–252 = 609/2.826/2.658/2.614;
  1–252 = 2.194/10.624/7.004/7.004.
  agg-252 §0.1: 13 luồng (P1,P2,P3,P4,T01,T2,T4,T5,T56,T7,T8,T9 + T10) — KHỚP 13 spawn
  của worker 3cfa22ff (xem §2); P3-252 ĐÃ TRỞ LẠI (13/39/39/33 — P3 MẤT ở 251).
- **T7 KHÔNG trích bất kỳ khẳng định nào về "parent" trong file khác** — §14.2-252
  là bản parent THẬT (xác minh md5/size trực tiếp); mọi quyết (a)–(r) thuộc parent
  ở §14.2-253, T7 chỉ đề xuất (c)/(d)/(g)/(p)/(q) theo đúng phạm vi.
- result_summary của run 572f86ef mô tả đúng phần lớn đợt 252 (xem §2) — NHƯNG CÓ
  2 ĐIỂM LỖI THỜI/SAI so với quyết parent (Chờ push 204–252 sai số entry/paths/new;
  pin #212 "KĐDK" vs parent KHÔNG GHIM) — T7 chỉ dùng làm corroboration, KHÔNG dùng
  làm nguồn số; khác summary của 141d2dde ở đợt 252 (mô tả đúng hoàn toàn).
- **GAP §180 (đợt 252) của T01-253 — GAP 2.026.975 B / `ab485842` (3.320 dòng, tới §180
  — khớp agg-252 parent; T01-253 append 20:43Z, TRONG LÚC T7 làm việc — lúc T7 bắt đầu
  GAP vẫn là §179 1.996.899 B / `40d90f19`; T7 kiểm lại md5/size trực tiếp sau khi append;
  §180 ghi rõ nguồn: §14.2-252 bản parent THẬT; KHÔNG có dấu hiệu lật).**
- **T2-252 LIMITS:** (m) #211 = 1 FINAL (đề xuất, parent CHẤP NHẬN ở (d)-252);
  (m) #212 = 1 FINAL (đề xuất, parent CHẤP NHẬN ở (d)-252); (m) #213 = 0 (đề xuất,
  parent QUYẾT NGAY ở (d)-252 — vượt bàn giao "T2-253 phán" của T2-252 vì T2 viết lúc
  boot còn sống); n (m) 107/124 → 108/125 — parent ĐÃ QUYẾT ở (d)-252.
  T2-253 CHƯA nộp LIMITS lúc T7 nộp cờ — đối chiếu đầy đủ đợi T2-253 nộp.
- **T56-252 LIMITS:** btime #213 1796664867 = 17:34:27Z, boot_id 8cdb2242 — nguồn
  btime #213 cho (m) #213 (xem §7 đợt 252); T01-252 selfcheck boot-8cdb2242
  corroboration độc lập — T7 kiểm trực tiếp file đợt 252.
- **T01-253 ĐÃ có selfcheck + LIMITS:** selfcheck-postboot-253t01-boot-25a8b073.txt
  (20:40:08Z) KHỚP T7 từng số: btime #214 1796672185 = 19:36:25Z, boot_id
  25a8b073-315b-4b10-996a-8095fa5e5885, uptime −s 19:36:25Z; LIMITS T01-253 (35.446 B /
  `d9fe63e3`, nộp 20:46Z): survey #214 12/12 KHỚP, GAP §180 ĐÃ APPEND 20:43Z —
  ĐỐI CHIẾU ĐỘC LẬP, không đổi file LIMITS.
- **T7 KHÔNG ĐỤNG tới thư mục round252-parent-close/** (của parent); KHÔNG viết
  aggregate-252, KHÔNG viết §14.2-252, KHÔNG viết §14.2-253, KHÔNG sửa MEMORY.md /
  HEARTBEAT.md, KHÔNG tự xưng parent.
- Bàn giao (m)-252 → đợt 253 (GAP §180 + agg-252 parent): (m) #213 = 0 FINAL +
  (m) #212 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-252; CA #84 → T7-253 KIỂM LẠI (run 572f86ef
  đã finished lúc kiểm — parent ĐÃ PHÁN, T7 chỉ kiểm lại); POSTBOOT #213 PASS —
  PARENT ĐÃ QUYẾT ở (g)-252; survey #214 → T01-253 — KHỚP brief T7-253.
- **Ổn định nền (kiểm trực tiếp trên đĩa):** aggregate-252 ỔN ĐỊNH ở trạng thái parent:
  92.254 B / `e722a369`, 323 dòng (§14.2 đầy (a)–(r) — khớp brief T7-253; T7 xác minh md5
  trực tiếp; T7 KHÔNG viết vào file này). aggregate-251 ỔN ĐỊNH SAU KHI ĐÓNG LẠI:
  83.003 B / `2354ae6d`, 224 dòng (bản parent — khớp (o)-252 + GAP §179).
  GAP ĐỔI TRONG LÚC T7 LÀM VIỆC: 1.996.899 B / `40d90f19` (§179, lúc T7 bắt đầu 20:39Z)
  → 2.026.975 B / `ab485842` (§180, T01-253 append 20:43Z — trích §14.2-252 bản parent
  THẬT, đúng nguồn; T7 kiểm lại md5/size trực tiếp sau khi append).

## §14. Sự kiện ngoại lệ — đổi worker CÓ event + created_at lần 9 + backfill claimed + FP đơn + luật FINAL của T2 + gate

- **ĐỔI WORKER CÓ EVENT (572f86ef):** worker 3cfa22ff → 6ec04e65 kèm
  requeue/dispatched/reattached eid 14031/32/33 sau reboot #214 + gen ĐỔI
  (ae01c0e9… → c8d254e8…) — GIỐNG 141d2dde (đổi CÓ event requeue sau reboot #212) và
  3e98bcf4/22eb6192, KHÁC be881850 (đổi KHÔNG event, gen KHÔNG đổi). Reboot #214 xảy ra
  GIỮA ĐỢT (run đang chạy) nên giải thích được đổi worker + viết lại started/gen.
  T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **created_at của worker sau đổi = claimed-cuối của run — MẪU LẶP LẠI LẦN 9:**
  f29bf0d4 = 1796588415 (661f01ed); 1cef24ca = claimed-cuối (8ca661ca);
  0256e5ba = 1796609397 (d93170b1); ca3a6e14 = 1796619044 (fa6949e4);
  172a1380 = 1796628372 (be881850); 4da69408 = 1796642099 (22eb6192);
  40a69fc6 = 1796652702 (3e98bcf4); f7c91886 = 1796664719 (141d2dde);
  6ec04e65 = 1796675070 (572f86ef).
  T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **BACKFILL CLAIMED LẦN ĐẦU GHI NHẬN:** 356a3fa1/add274a7/99f456df (claimed BỊ XÓA đợt 246,
  VẪN NULL qua đợt 252 đọc 17:44Z) NAY CÓ claimed = finished (cf 0) ở đợt 253 đọc 20:39Z —
  xảy ra trong khoảng 17:44Z–20:39Z 07/12. T7 ghi nhận như quan sát, không suy diễn cơ chế —
  parent/T1 quyết có phải cơ chế dọn dẹp/backfill claimed cũ không. Ảnh hưởng: phantom 21 → 18;
  sub-60 24 → 28 run (+3, +0 tổng cf); KHÔNG đổi verdict CA nào.
- **ĐỌC GIỜ BẰNG LỆNH date:** finished 572f86ef 1796675082 = 20:24:42Z; claimed
  1796675070 = 20:24:30Z; started 1796672232 = 19:37:12Z; btime #213 1796664867 =
  17:34:27Z; btime #214 1796672185 = 19:36:25Z; dispatch 5d8d1aaa 1796675751 =
  20:35:51Z (date −u −d @<epoch> kiểm trực tiếp). Mọi mốc giờ trong LIMITS này đều qua
  date −u −d @<epoch>, không tính nhầm (bài học đợt 246/247/248/249/250/251/252).
- **GHI CHÚ ĐẾM sub-60:** W252 24 run / 209; W253 28 run / 221 (GIỮ +1: 572f86ef cf 12
  vào sub-60; +3: 356a3fa1/add274a7/99f456df cf 0 vào sub-60 sau backfill) — số lượng +4,
  tổng +12; đếm thủ công từng cf KHỚP script (xem §4).
  Tổng cf 8.659 → 8.446 (−225 + 12 + 0). Chuỗi A 10 → 9 (bớt c3b94057 cf 225).
- **HB 7 NGÀY 224 → 224 (net 0):** +6 mới (6 run HB cửa sổ 252) − 6 rời khỏi cửa sổ
  (6 hàng HB có sched trong [1796061050, 1796070951) — 1796061050/1796062850/1796064650/
  1796066450/1796068250/1796070050; GROUP BY sched 0 trùng; min mới 1796071850,
  max 1796674850). So sánh: T7-252 ghi chuyển 224 → 224 (net 0) — lần này net 0 vì
  đủ 6 hàng rời khỏi cửa sổ.
- **EVENT DISPATCH RUN 253 XUẤT HIỆN NHANH:** lượt đọc đầu ~20:41Z (5–6 phút sau
  dispatch) ĐÃ thấy eid 14044 reconciled @20:35:51.044 + eid 14045 dispatched
  @20:35:51.083; đọc lại ~20:46Z max_eid 14048 (event MỚI FP-00 đợt 253, không phải
  event muộn của cửa sổ 252). Bài học (p)-249 VẪN được áp dụng: T7 đọc lại trước khi
  chốt OUTAGE.
- **ĐỌC LẠI 2 LẦN TRƯỚC KHI CHỐT:** lượt đọc ~20:41Z thấy tới eid 14043; đọc lại
  ~20:46Z max_eid 14048 (FP-00 @20:41:54Z — event MỚI của đợt 253, NẰM NGOÀI cửa sổ
  252); event trong cửa sổ 252 (eid 14012–14045) KHÔNG ĐỔI giữa 2 lần đọc (eid liên
  tục, timestamp đơn điệu). Đọc lại hồi tố cửa sổ 251 (eid 13978–14012, 20:44Z):
  timestamp KHỚP T7-252 từng số — KHÔNG có event xuất hiện muộn.
- **FP KHÔNG CHẠY-TRÙNG Ở ĐỢT 252 (ĐÃ XÁC NHẬN):** mỗi slot FP chỉ 1 run — FP-00
  c5ebb36f, FP-01 fc2f4c0f, FP-02 02e431e6 (mỗi slot 1 dispatched + 1 succeeded) —
  KHÁC đợt 250 (FP-18 chạy-trung 2 run); KHÔNG ảnh hưởng verdict OUTAGE (nằm trong
  cửa sổ, gap vẫn < 1.900 s).
- **TIỀN ĐỀ BRIEF ĐÚNG ĐỢT NÀY:** brief T7-253 ghi đúng agg-252 bản parent thật
  (92.254 B / `e722a369`, ĐỢT SẠCH #33, (q) parent-252 = 39) + boot #214 (btime
  1796672185 = 19:36:25Z, reboot lần 33) + CA #84 KHÔNG TÍNH (cf 12 s, parent quyết ngay)
  + OUTAGE 252 của T7-252 — T7 kiểm trên đĩa KHỚP cả 4 (agg-252 md5/size/dòng; boot #214
  btime/boot_id; CA #84 finished/claimed KHÔNG ĐỔI; OUTAGE cửa sổ 251 hồi tố gap max
  VẪN 1.799,952 s). KHÁC đợt 252 (brief T7-252 có 2 lỗi neo F-218/F-219 — xem (n)-252).
- **BẤT ĐỒNG T2-251 ĐƯỢC GHI NHẬN VÀ ÁP DỤNG:** T2-251 §1 bác nhận "(m) #211
  FINAL-eligible" của T7-251 (boot còn sống lúc đó) — T7-252/T7-253 áp dụng luật của T2
  (boot chết mới FINAL-eligible) cho (m) #214 ở §7; (m) #213 = 0 FINAL + (m) #212 = 1 FINAL
  — PARENT ĐÃ QUYẾT ở (d)-252, T7 không phán thay T2.
- **Các lần kiểm gate của T7 (8+ marker: repo W1-ACTIVE + repo DECODE-MEASURING + repo
  docs W1-ACTIVE + repo docs DECODE-MEASURING + hidden W1-ACTIVE + hidden
  DECODE-MEASURING + round253-*/W1-ACTIVE + round253-*/DECODE-MEASURING): ~20:39Z–20:48Z
  SẠCH** (lúc bắt đầu + đọc DB + viết appendix chunk 1–5); **20:48:06Z marker
  DECODE-MEASURING XUẤT HIỆN** (hidden_files, 0 B — cửa decode của P3-253) → T7
  **DỪNG GHI NGAY, chờ 32,5 phút** (waiter kiểm mỗi 30 s); marker hết ~21:20Z →
  T7 kiểm gate lại SẠCH rồi mới vá appendix + viết LIMITS. **1 lần BLOCKED (đúng,
  không vi phạm).** T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán
  (chuỗi DECODE do parent giữ).
- **W1: 0 cửa quan sát được trong lúc T7 làm việc** (không có cửa W1 nào mở). T7 KHÔNG
  tự ghi chuỗi 0-vi phạm DECODE — parent phán (chuỗi DECODE do parent giữ).
- **KIỂM LẠI SAU KHI CHẠY APPENDIX:** run 5d8d1aaa VẪN running (finished NULL — kiểm lại
  muse.db lúc 21:20Z trước khi viết LIMITS); boot VẪN #214 (boot_id 25a8b073) — không có
  reboot mới trong lúc chờ; T01-253 ĐÃ nộp LIMITS lúc T7 nộp cờ (35.446 B / `d9fe63e3`,
  survey #214 12/12 KHỚP — xem §13); T2-253 CHƯA nộp LIMITS lúc T7 nộp cờ — đối chiếu
  đầy đủ đợi T2-253 nộp; T2-253 phán FINAL (m) #214, T7 chỉ giao số thô + tính
  CHƯA FINAL-eligible.
- **ĐỐI CHIẾU T2:** (m) #214 thô của T7 (47,770/47,851/47,913 ms làm tròn) CHỜ T2-253 quyết FINAL;
  (m) #213 = 0 FINAL + (m) #212 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-252;
  T2-253 chưa công bố số (m) của mình lúc T7 nộp cờ (không có LIMITS T2-253) — đối chiếu
  đầy đủ đợi T2-253 nộp.
