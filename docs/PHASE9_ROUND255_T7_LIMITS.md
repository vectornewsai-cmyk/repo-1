# PHASE9 ROUND 255 — T7 LIMITS (CA / OUTAGE + bằng chứng backfill claimed)

Đợt 255 — đợt thứ 63 thực chạy theo hướng mới (mở lượt cron 09:35:51 +07 08/12/2026,
run 31ae1aea, trên boot #217; reboot #216→#217 lần 36 lúc 01:43:34Z, 52m17s TRƯỚC
khi mở đợt).
Boot hiện tại #218 (btime 1796701264 = 03:41:04Z, boot_id `2cea4bb9-…` — T7 xác minh
trực tiếp từ /proc/uptime + /proc/sys/kernel/random/boot_id + /proc/stat btime lúc ~03:42Z;
reboot #217→#218 lần 37 lúc 03:41:04Z GIỮA đợt 255, trong lúc T7 chờ cửa DECODE;
T01-256/T56-256 sẽ xác minh độc lập).
Boot lúc mở đợt #217 (btime 1796694214 = 01:43:34Z, boot_id `379e674f-…` — T7 xác minh
trực tiếp; T01-255 xác minh độc lập survey 12/12 — KHỚP T7 từng số (T01-255 LIMITS 37.579 B / `359084d4`,
nộp 02:47Z; btime 1796694214, boot_id `379e674f-…`, #216 sống 7.730 s = 2h08m50s — xem §12/§13).
Nguồn: muse.db đọc tươi ~02:40Z – 02:47Z 08/12/2026 (job_runs / scheduler.events / jobs /
terminal_signals / subagent_spawns / agents) + đọc lại ~03:42Z sau reboot #218
(run 31ae1aea, cửa sổ (m) #217 ĐẦY ĐỦ, cửa sổ OUTAGE 254, prune 76b53138) + kiểm lại run mở đợt + boot lúc ~03:42Z
(run 31ae1aea VẪN running, boot ĐÃ ĐỔI #217 → #218 — xem §14) + đọc lại events 2 lần sau dispatch
run 255 (event xuất hiện muộn — xem §14).
Phương pháp kế thừa appendix254.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round255-t7/appendix255.py`
(192+ check, 0 FAIL — xem cuối appendix) + `appendix255.txt`.

## §1. Verdict — CA #86 KHÔNG TÍNH (NHẠY, PARENT ĐÃ QUYẾT — T7-255 KIỂM LẠI); CA #87 CHƯA PHÁN; OUTAGE KHÔNG MỚI; BACKFILL CLAIMED VẪN REVERT

- **CA #86 = run 88536d4e SUCCEEDED cf 17 s → KHÔNG TÍNH (NHẠY) — PARENT ĐÃ QUYẾT
  ở (c)-254; T7-255 KIỂM LẠI ĐỘC LẬP KHỚP TỪNG SỐ (không phán lại).**
  Họ CA **GIỮ 56 = 31S/17T/8F** (không thêm dòng vì KHÔNG TÍNH); chuỗi SUCCEEDED
  **9 → 10** (parent quyết); chuỗi nhạy **3 → 4** (parent quyết; verdict nhạy — cf viết-lại 17 s KHÔNG TÍNH, cf không viết-lại 9.454 s
  TÍNH; verdict đổi chiều theo viết-lại).
  F-218 trường hợp thứ 39 = 88536d4e (**ADOPTED** ở (c)-254 — KHÔNG phải đề xuất mới);
  (c2) GIỮ 11 (cf 17 s ngoài khoảng 5..9 s). Parent quyết ở §14.2-254.
- **CA #87 = run 31ae1aea (run mở đợt 255) — CHƯA PHÁN** (đang chạy; dispatched đúng giờ
  +0,068 s; kiểm lại ~02:47Z VẪN running — T7-256 phán khi run kết thúc).
  T7-255 KHÔNG thể phán trong đợt này: run là worker của chính lượt mở đợt 255, chỉ kết
  thúc khi parent đóng đợt 255 (sau hạn nộp sớm của T7) — cùng mẫu như CA #86 ở đợt 254
  (T7-254 ghi CHƯA PHÁN, parent phán ở (c)-254).
- **OUTAGE: KHÔNG MỚI trong cửa sổ đợt 254 ĐẦY ĐỦ.** Gap max **1.799,930 s**
  < ngưỡng 1.900 s (thiếu 100,070 s mới chạm ngưỡng); SQL lag() độc lập 1.799,929771 s
  — KHỚP l2f. Tổng outage **GIỮ 22**. HB **6/6 đúng giờ** (5 run finished = sched − 316 s;
  1 run d20c7f97 finished = sched − 317 s — sớm hơn 1 s so với nhịp thường, ngay sau
  reboot #217; KHÔNG trễ, KHÔNG mất slot), FP **3/3 slot đúng giờ**
  (KHÔNG chạy-trung đợt này — mỗi slot chỉ 1 run), DR **0/3 slot** — cửa sổ
  **KHÔNG LÀNH** (DR 0/3 — tiền lệ đợt 233/246/248/249/250/251/252/253/254); chuỗi slot-lành
  **0 → 0**. Lũy kế HB 999 → 1.005, DR 482 → 482.
  Kiểm lại cả cửa sổ T7-254 (xem §6): cửa sổ 253 hồi tố gap max VẪN 1.799,844 s;
  cả 2 đều KHÔNG MỚI.
  **TIỀN ĐỀ BRIEF ĐÚNG ĐỢT NÀY:** brief ghi đúng agg-254 bản parent thật (99.705 B /
  `f1b8a0d3`, ĐỢT SẠCH #35, (q) parent-254 = 43) + boot #217 (btime 1796694214 =
  01:43:34Z, reboot lần 36) + CA #86 KHÔNG TÍNH (cf 17 s, parent quyết ngay) +
  OUTAGE 253 của T7-254 — T7 kiểm trên đĩa KHỚP cả 4 (xem §6/§13/§14).
  KHÁC đợt 254 (brief T7-254 có 1 lỗi neo: ghi CA #86 "CHƯA PHÁN → T7-255" là LỖI THỜI
  — parent đã đính chính ở (n)(4)-254).
- **(m) thô:** #217 **57,178 / 57,258 / 57,333 ms** (làm tròn; boot #217 ĐÃ CHẾT 03:41:04Z
  (reboot #37) trong lúc T7 chờ cửa DECODE → **FINAL-eligible NGAY LÚC NÀY** — T2-255 quyết FINAL #217;
  cửa sổ #217 ĐẦY ĐỦ chỉ có 1 bộ triple (eid 14100/14101/14102, run 88536d4e) nên (m) #217 = 1 theo số thô;
  #216 = 0 FINAL + #215 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-254, T7-255 kiểm lại #216: 0 sự kiện
  requeue/reattach trong cửa sổ đầy đủ).
  n (m): (d)-254: 110/127 GIỮ (chưa có phán FINAL mới — nếu #217 = 1 FINAL thì n → 111/128, T2-255 đề xuất, parent quyết).
  **(m) #218 thô (cho T2-256): 53,755 / 53,818 / 53,873 ms** (requeue eid 14122 / dispatched eid 14124 /
  reattached eid 14125 @03:41:57Z, run 31ae1aea; btime #218 1796701264 = 03:41:04Z; boot #218 VẪN SỐNG →
  CHƯA FINAL-eligible).
- **BACKFILL CLAIMED VẪN REVERT:** claimed của 3 run 356a3fa1/add274a7/99f456df
  VẪN NULL ở đợt 255 (đọc ~02:40Z) — lần đọc thứ 4 liên tiếp NULL sau khi ĐƯỢC ĐIỀN
  (= finished, cf 0) ở đợt 253 (đọc 20:39Z); KHÔNG có backfill lại trong đợt 255.
  Phantom **GIỮ 21**; sub-60 **26 → 27 run** (+1: 88536d4e cf 17; 3 run revert vẫn NULL
  nên không đổi). KHÔNG đổi verdict CA nào. T7 ghi nhận như quan sát + bằng chứng đầy đủ
  (xem §5/§14), không suy diễn cơ chế — parent/T1 quyết.
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-255 đang làm việc trên POSTBOOT #217 — T7 chỉ ghi nhận).
- **F-218: 38 → 39** (case #39 = 88536d4e, ADOPTED ở (c)-254 — KHÔNG phải đề xuất mới);
  **chuỗi 18 → 19** (parent quyết); **(c2) GIỮ 11** (không có trường hợp mới).
- **F-219: luật "<" THẮNG** (2b7decfc ở đúng biên max−604800 KHÔNG BỊ PRUNE) —
  **27–5 → 28–5** (đề xuất — parent quyết ở §14.2-255); mô hình cửa sổ "min = max − 604800" **GIỮ** (span 604.800 s, đợt thứ 9 liên tiếp).
- **Gate T7-255: 0 vi phạm W1/DECODE của T7 quan sát được** (marker SẠCH lúc bắt đầu +
  đọc DB + viết appendix; cửa DECODE của P3-255 mở sau đó — marker DECODE-MEASURING do driver
  P3-255 đặt lúc 02:50:54Z, driver kết thúc 03:29:39Z (trap gỡ marker); T7 DỪNG GHI vào repo-1,
  chờ tới khi marker hết (kiểm lại 03:42:07Z SẠCH) rồi mới nộp cờ — tổng thời gian chờ ~54 phút, xem §14).
  Trong lúc chờ, reboot #217→#218 lần 37 lúc 03:41:04Z (sau khi cửa DECODE đóng) — T7 kiểm lại
  toàn bộ số (m)/CA/OUTAGE sau reboot, xem §14.
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #86 — run 88536d4e SUCCEEDED, cf-cuối 17 s → KHÔNG TÍNH (NHẠY) — PARENT ĐÃ QUYẾT; T7-255 KIỂM LẠI

- Run 88536d4e: rid `88536d4e-ed07-4cc8-8cbc-3a1993d157bf`; sched 1796686551 =
  23:35:51Z 07/12 (cron 06:35:51 +07 08/12 — run mở đợt 254); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `6a2378ea-61a7-49e7-840c-e9bd7cf9e095` (parent agent — worker của lượt mở đợt 254) →
  worker HIỆN TẠI `5f7feb7e-e1ec-4a44-9571-29bad6ac84d8` (xem dưới — worker ĐỔI
  CÓ event requeue); gen `cron_boot_1f97e4d5906b4b38a27358cd435a0d9e` (boot #217 —
  gen ĐÃ ĐỔI sau requeue, khác daebf173 của boot #216 lúc dispatch).
- finished 1796696005 = **02:13:25Z 08/12** (date -u -d @1796696005 — xem §14) —
  claimed-cuối 1796695988 = 02:13:08Z — 17 s TRƯỚC finished.
  **cf-cuối = 17 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
  **NHẠY:** cf không viết-lại = finished − sched = 9.454 s (≥ 60 → TÍNH) —
  verdict ĐỔI chiều theo viết-lại (tiền lệ #79 cf 7 s / #80 cf 6 s / #83 cf 10 s / #84 cf 12 s / #85 cf 12 s).
  Chuỗi nhạy 3 → 4; chuỗi SUCCEEDED 9 → 10; họ CA GIỮ 56 = 31S/17T/8F — TẤT CẢ PARENT ĐÃ QUYẾT ở (c)-254.
- Dispatch đúng giờ: dispatched eid 14078 @1796686551.074 = sched +0,074 s;
  reconciled eid 14077 @+0,030 s.
  Requeue sau reboot #217: requeued_after_restart eid 14100 @01:44:31.178Z
  (detail "daemon startup recovery") + dispatched eid 14101 @01:44:31.258Z
  (detail "scheduled") + reattached_after_restart eid 14102 @01:44:31.333Z
  (detail "execute turn already complete (model-output evidence)").
  Succeeded event eid 14106 @finished + 0,454 s.
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796696005**
  (= finished + 0 s; producer 5f7feb7e, gen 1f97e4d5… — worker MỚI sau đổi)
  — message = result_summary (xem dưới); signal_type GIỐNG 5d8d1aaa
  (`notify_main_agent`), KHÁC 22eb6192 (`nothing_to_report`).
  result_summary KHÔNG NULL lần này — nội dung mô tả ĐÚNG PHẦN LỚN đợt 254 (T10 đóng;
  r254 = 13/40/40/34; 204–254 = 635/2.902/2.726/2.682; agg-254 bản T10 72.039 B /
  `415425ca`, 286 dòng, §14.2 TRỐNG; GAP §181 đã append; boot #216/#217; CA #86 KHÔNG TÍNH;
  reboot #35 #215→#216 23:34:44Z + reboot #36 #216→#217 01:43:34Z; chờ push đúng số) — NHƯNG CÓ 4 ĐIỂM LỖI THỜI/SAI SO VỚI QUYẾT PARENT (c)/(n)-254:
  (1) "T10 đóng 02:10Z" — SAI (parent (n)(1) đã đính chính: T10 đóng 02:06Z theo `.done` mtime);
  (2) "agg-254 (72.039 B / 415425ca, 286 dòng)" — là BẢN T10 (trước khi parent viết §14.2;
  bản parent 99.705 B / `f1b8a0d3`);
  (3) "204–254 = 635/2.902/2.692/2.682" ở phần đóng sổ — paths 2.692 SAI (đúng 2.726 — số 2.692
  là của 204–253); đồng thời "Chờ push ... 2.862 entry" — entries SAI (đúng 2.902; parent (n)(4));
  (4) "STALE GIỮ 20" — là đề xuất của T56 lúc viết, parent quyết 20 → 21 ở (g)-254.
  T7 CHỈ dùng summary làm corroboration, KHÔNG dùng làm nguồn số — mọi số đếm lấy từ muse.db + đĩa
  (xem §13/§14). KHÁC summary của 5d8d1aaa ở đợt 253 (2 điểm sai) và summary của 141d2dde ở đợt 252 (mô tả đúng hoàn toàn).
  error_text NULL.
- **Worker ĐỔI CÓ event** (giống 5d8d1aaa, 572f86ef, 141d2dde, 3e98bcf4, 22eb6192; khác be881850 đổi KHÔNG event):
  requeued/dispatched/reattached eid 14100/14101/14102 sau reboot #217 + gen ĐỔI
  (daebf173… → 1f97e4d5…). Reboot #217 xảy ra GIỮA ĐỢT (run đang chạy) nên giải thích
  được đổi worker + viết lại started/gen. Worker MỚI 5f7feb7e: created_at =
  1796695988 (= claimed-cuối của 88536d4e) — MẪU LẶP LẠI LẦN 11; status shutdown;
  updated_at = 1796696005 (= finished). Worker GỐC 6a2378ea: created_at = 1796686551
  (= sched); status shutdown; updated_at = 1796695988 (= claimed-cuối).
  `worker_history_agent_id` = 6a2378ea (worker GỐC — lịch sử ghi đúng).
- **Spawn:** worker GỐC spawn 13 lần — cả 13 @1796686722 (sched+171 s; 13 luồng đợt 254:
  P1,P2,P3,P4,T01,T2,T4,T5,T56,T7,T8,T9 + T10 — khớp agg-254 §0.1 + summary). Worker MỚI spawn 0 lần — đổi worker không sinh luồng mới.
  Cả 13 spawn ghi dưới parent 6a2378ea (worker GỐC) DÙ worker_agent_id của run đã đổi
  sang 5f7feb7e trước khi run kết thúc — attribution spawn GIỮ worker gốc
  (giống đợt 245/246/247/248/249/250/251/252/253/254).
- **F-218 trường hợp thứ 39 = 88536d4e (ADOPTED ở (c)-254 — KHÔNG phải đề xuất mới):**
  claimed-cuối 1796695988 không có event nào — event gần nhất: succeeded d20c7f97 eid 14105
  @−1.654,623 s, succeeded eid 14106 @+17,454 s (xem §9).
  **KHÔNG phải trường hợp (c2):** cf 17 s NGOÀI khoảng 5..9 s; (c2) GIỮ 11.

## §3. CA #87 — run 31ae1aea (run mở đợt 255) — ĐANG CHẠY, CHƯA PHÁN

- Run 31ae1aea: rid `31ae1aea-2e97-4f46-80af-a5cc7fc7e573`; sched 1796697351 =
  02:35:51Z 08/12 (cron 09:35:51 +07 08/12 — run mở đợt 255); status **running**;
  attempt 1; `worker_execution_timed_out` false; worker
  `0259be89-c957-423e-ac6c-59b0d65735dd` (parent agent — worker của lượt mở đợt 255,
  chính là worker của T7-255); gen `cron_boot_1f97e4d5906b4b38a27358cd435a0d9e`
  (boot #217 — CÙNG gen với worker MỚI của 88536d4e sau requeue, khác gen #216 daebf173…).
- started_at_utc = sched (KHÔNG bị viết-lại — chưa có requeue; dispatch tươi trên #217);
  claimed VẪN = sched (1796697351, chưa viết-lại — run đang chạy).
- Dispatch đúng giờ: dispatched eid 14111 @1796697351.068 = sched +0,068 s;
  reconciled eid 14110 @+0,030 s.
- Terminal-signal CHƯA CÓ, result_summary NULL (run đang chạy) — T7-256 kiểm lại.
- **CA #87 = run 31ae1aea — CHỜ T7-256 phán khi run kết thúc** (số CA tiếp theo sau #86).
  Run KHÔNG flag (−10.800,068/−10.800 — claimed = sched).
- **ĐỌC LẠI SAU REBOOT #218 (~03:42Z):** run 31ae1aea VẪN running (finished NULL);
  started_at_utc BỊ VIẾT LẠI = 1796701317 (03:41:57Z = btime #218 + 53 s; gốc = sched);
  claimed VẪN = sched (1796697351 — KHÔNG BỊ VIẾT LẠI); worker KHÔNG ĐỔI (0259be89 — worker
  của lượt mở đợt 255, VẪN running); gen ĐỔI → `cron_boot_a55d265e555b4f80a896e33540c528d1`
  (boot #218). Requeue triple sau reboot #218: requeued_after_restart eid 14122 @03:41:57.755Z
  (detail "daemon startup recovery") + dispatched eid 14124 @03:41:57.818Z
  (detail "scheduled") + reattached_after_restart eid 14125 @03:41:57.873Z
  (detail "execute turn already complete (model-output evidence)").
  **MẪU MỚI:** started bị viết lại + gen đổi NHƯNG worker KHÔNG đổi VÀ claimed KHÔNG bị
  viết lại — KHÁC 88536d4e/5d8d1aaa (đổi worker + viết lại started + viết lại claimed).
  T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết (cơ chế viết-lại có thể
  khác nhau giữa các lần requeue).
- Spawn: worker 0259be89 spawn 14 lần — cả 14 @1796697498 (sched+147 s; 14 luồng đợt 255 —
  NHIỀU HƠN 13 luồng của đợt 254; đối chiếu agg-255 §0.1 khi T10 nộp).
- LƯU Ý: event dispatch eid 14110/14111 XUẤT HIỆN NHANH lần này — lượt đọc đầu ~02:40Z
  (4–5 phút sau dispatch) ĐÃ thấy cả 2 event (@02:35:51Z); đọc lại ~02:47Z max_eid
  14111 (không có event mới nào khác). Bài học (p)-249 VẪN được áp dụng: T7 đọc lại
  trước khi chốt OUTAGE.

## §4. Cửa sổ 7 ngày (CA) — 56 run, span đúng 604.800 s

- Cửa sổ [max−604800, max] = [1796092551, 1796697351] (max = sched run 31ae1aea, đang chạy).
  56 run; sched tăng chặt; min mới 2b7decfc (sched 1796092551 = max − 604.800 CHÍNH XÁC —
  ở đúng biên, VẪN CÓ HÀNG — xem §10).
- Thay đổi so với cửa sổ đợt 254: −1 ra (76b53138, sched 1796081751 < min mới, rời khỏi
  cửa sổ — NHƯNG VẪN CÓ HÀNG trong DB lúc đọc ~02:40Z, prune chưa chạy tới nó) + 1 vào (31ae1aea, run mở đợt 255); 88536d4e cập nhật
  finished/claimed/started (SUCCEEDED cf 17 s — PARENT ĐÃ PHÁN ở (c)-254, T7-255 KIỂM LẠI ở §2);
  3 run backfill claimed VẪN NULL (356a3fa1/add274a7/99f456df — xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **7 dòng (was 8 — −1: 76b53138 cf 312 ra khỏi
  cửa sổ; 88536d4e cf 17 không vào A; 3 run revert vẫn không có claimed)**; thành phần **5S/2T/0F** (was 5S/3T/0F —
  −1 TIMEOUT); tổng cf **7.740** (was 8.052: −312).
  AX (= A đợt này — không có cancelled cf ≥ 60 trong cửa sổ): 7 dòng / 7.740.
- Sub-60: **27 run / 250** (was 26 run / 233 — +1: 88536d4e cf 17 vào sub-60).
- **Tổng cf toàn cửa sổ: 7.990** (= 7.740 + 250; chuyển: 8.285 − 312 + 17 + 0).
- Flag: flag-theo-dispatch VẪN chỉ 1 run (8ca661ca +110,971 s — DUY NHẤT, KHÔNG ĐỔI);
  flag-theo-sched **2 run** (was 3 — 76b53138 +145 ra khỏi cửa sổ;
  2b7decfc +457, 8ca661ca +111).
  2b7decfc flag-theo-sched +457 (KHÔNG flag-theo-dispatch, −0,222 s); 88536d4e KHÔNG flag (−1.363,074/−1.363);
  31ae1aea KHÔNG flag (−10.800,068/−10.800).
  3 run revert CÓ finished NHƯNG KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → loại khỏi
  FD/FS (flag_sched không xác định vì claimed NULL).

## §5. Phantom 21 GIỮ + run 268 VẪN KHÔNG CÓ HÀNG + 76b53138 RỜI CỬA SỔ NHƯNG VẪN CÓ HÀNG + BACKFILL CLAIMED VẪN REVERT

- **21 phantom claimed-null (GIỮ — giong hệt đợt 254):**
  15 phantom cũ 241–258 + phantom 265/266/267 (9b388b86/7fc40a80/e0a643e7)
  + 3 run revert (356a3fa1/add274a7/99f456df — chen ở vị trí 12/14/16 trong danh sách phantom).
  Run 266 finished muộn +1.056 s; run 265/267 finished = sched (+0 s).
  Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm số CA.
- **BACKFILL CLAIMED VẪN REVERT — BẰNG CHỨNG ĐỢT 255 (cho T1-255/parent):** claimed của 356a3fa1/add274a7/99f456df
  VẪN NULL trong đợt 255 (đọc ~02:40Z) sau khi ĐƯỢC ĐIỀN (= finished, cf 0) ở đợt 253
  (đọc 20:39Z) và VỀ NULL ở đợt 254 (đọc 23:44Z) — KHÔNG có backfill lại trong đợt 255.
  started_at VẪN NULL (không đổi); finished KHÔNG ĐỔI. Chỉ claimed đổi (có → NULL ở đợt 254, rồi GIỮ NULL ở đợt 255).
  Ảnh hưởng đợt 255: phantom GIỮ 21 (không đổi so với đợt 254); sub-60 26 → 27 run (+1 run 88536d4e cf 17;
  3 run revert vẫn NULL nên không đổi); KHÔNG đổi verdict CA nào. T7 ghi nhận như quan sát + bằng chứng đầy đủ
  (xem §14), không suy diễn cơ chế — parent/T1 quyết.
- **Bằng chứng revert (đầy đủ — để parent/T1 quyết cơ chế):**
  (1) T7-252 đọc 17:44Z: claimed 3 run = NULL ("claimed BỊ XÓA đợt 246, không backfill");
  (2) T7-253 đọc 20:39Z: claimed = finished (cf 0) — parent (c)-253 ADOPTED
  phantom 21 → 18, sub-60 24 → 28;
  (3) T7-254 đọc 23:44Z: claimed = NULL TRỞ LẠI (finished/started KHÔNG ĐỔI);
  (4) T7-255 đọc ~02:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại.
  Khoảng revert: 20:39Z–23:44Z 07/12. Không có event nào ghi lại việc điền/revert claimed
  (3 run chỉ có succeeded gốc eid 13033/13061/13080 @finished+0,5–0,7 s). Sự kiện bất thường
  DUY NHẤT trong khoảng revert: requeue/reattach 5d8d1aaa sau reboot #215 (21:38:36Z; eid 14055/14057) — TƯƠNG QUAN
  THỜI GIAN, KHÔNG PHẢI BẰNG CHỨNG CƠ CHẾ. T7 KHÔNG suy diễn — parent/T1 quyết.
- **Run 268 (sched 1796416551, 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG job_runs**
  (query theo scheduled_for_utc = 0 hàng, đọc tươi ~02:47Z; parent GHI NHẬN ở (l)-242).
  Run 268 KHÔNG đếm là phantom (không có hàng để phán) — ghi riêng, không chiếm số CA.
- **76b53138 RỜI CỬA SỔ NHƯNG VẪN CÓ HÀNG (lúc đọc đầu):** query job_runs theo run_id LIKE = 1 hàng (đọc tươi ~02:40Z) —
  rời khỏi cửa sổ (sched 1796081751 < min mới 1796092551) nhưng prune CHƯA chạy tới nó
  (KHÁC 8876fe84 ở đợt 254: đã 0 hàng lúc T7-254 đọc 23:44Z, ~8 phút sau khi rời cửa sổ).
  **KIỂM LẠI ~03:42Z: 76b53138 = 0 HÀNG — prune ĐÃ chạy tới nó giữa 02:40Z và 03:42Z.**
  Cửa sổ 7 ngày tính theo sched, không phụ thuộc prune — không ảnh hưởng đếm.
  c3b94057 / 56e6314b / cf2d626f / 5515853a / 3c2d601b / eede250a / 8876fe84 VẪN 0 hàng — các lần prune đợt 248/249/250/251/252/253/254 đúng.

## §6. OUTAGE — cửa sổ đợt 254 ĐẦY ĐỦ: KHÔNG MỚI (gap max 1.799,930 s)

- Cửa sổ dispatch đợt 254: [23:35:51Z 07/12, 02:35:51Z 08/12) = [1796686551, 1796697351] —
  2h59m59,994s (10.799,994 s; 1 slot 3h; cả hai dispatch đều đúng giờ +0,074/+0,068 s).
- **33 event** (eid 14077–14109, đọc tươi ~02:40Z + đọc lại ~02:47Z); **12 nhóm**;
  eid liên tục 14077–14109, timestamp tăng chặt theo eid — ledger đầy đủ, không mất
  event giữa. Cutoff: nhóm [14077, 14078] cắt ngang cutoff đầu (reconciled 14077
  @1796686551.030, 0,044 s trước dispatch 88536d4e) — 14077 thuộc cửa sổ này theo quy
  ước nhóm (giống các đợt trước); nhóm cuối [14107, 14108, 14109] (HB 02:15:34Z) —
  event kế tiếp (reconciled 31ae1aea eid 14110 @1796697351.030) NẰM NGOÀI cửa sổ
  theo cutoff < 02:35:51Z.
- **11 gap last-to-first:** 363,033 / 219,623 / 1.799,905 / 1.579,937 / 219,731 /
  1.799,930 / 1.579,776 / 156,730 / 61,988 / 1.672,077 / 128,653.
- **Gap max 1.799,930 s < ngưỡng 1.900 s** (thiếu 100,070 s mới chạm ngưỡng) —
  **KHÔNG CÓ OUTAGE MỚI.** 0 gap vượt ngưỡng 1.900 s; 3 gap vượt ngưỡng CŨ 1.600 s
  (1.799,905 / 1.799,930 — cả 2 là nhịp danh nghĩa HB 30 phút, KHÔNG phải
  outage; 1.672,077 — run kết thúc sau HB, KHÔNG phải outage). SQL lag() độc lập 1.799,929771 s — KHỚP l2f
  (eid 14094, `reconciled` 01:15:34.131700Z).
- **Tổng outage GIỮ 22** (KHÔNG MỚI đợt này; parent quyết ở §14.2-255). Đợt 255 là đợt
  THỨ HAI MƯƠI TƯ có verdict OUTAGE của T7 (230, 231, 232, 233, 234, 235, 236, 237,
  240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255 — 238/239 mất lượt).
- Reboot #216→#217 (btime 01:43:34Z) NẰM TRONG gap 156,730 s (FP-08 01:41:54Z →
  requeued 88536d4e 01:44:31Z) — scheduler hồi sinh NHANH: event đầu sau reboot là
  requeued_after_restart eid 14100 @01:44:31Z, chỉ btime + 57,178 s; KHÔNG có slot HB
  nào mất quanh reboot (HB 4f3e2bcd @01:15:34Z trước, HB d20c7f97 @01:45:34Z sau —
  cả hai đúng giờ). KHÔNG có im lặng trước reboot lần này (khác OUTAGE #22).
- 2 gap ~1.799 s (HB 23:45:34Z → HB 00:15:34Z; HB 00:45:34Z → HB 01:15:34Z): nhịp danh nghĩa HB 30 phút — KHÔNG phải outage
  (dưới ngưỡng ~100 s). Gap 1.672,077 s (HB 01:45:34Z → succeeded 88536d4e 02:13:25Z): run kết thúc
  sau HB — KHÔNG phải outage. Gap 1.579,937 s (HB 00:15:34Z → FP-07 00:41:54Z) và 1.579,776 s
  (HB 01:15:34Z → FP-08 01:41:54Z): khoảng yên trước FP. Gap 363,033 s (dispatch 88536d4e → FP-06): khoảng yên đầu cửa sổ.
  Gap 128,653 s (succeeded 88536d4e → HB 02:15:34Z): khoảng yên trước HB cuối.
  Gap 61,988 s (reattached 88536d4e 01:44:31Z → HB 01:45:34Z): HB ngay sau requeue.
- **Khe sampler của T9 KHÔNG phải OUTAGE:** T7 KHÔNG phán OUTAGE từ sampler gap của T9
  (bài học đứng ở brief T7-254/T7-255); T9-255 tự báo cáo sampler gap nếu có —
  đối chiếu khi T9 nộp.
- **Kiểm lại cửa sổ T7-254 (hồi tố):** đọc lại eid 14044–14076 (~02:42Z): 33 event,
  timestamp KHỚP appendix254 EV253 từng số — KHÔNG có event xuất hiện muộn bên trong cửa sổ 253.
  Gap max cửa sổ 253 ĐẦY ĐỦ VẪN 1.799,844 s < 1.900 s — KHÔNG CÓ OUTAGE MỚI hồi tố.
  Tổng outage GIỮ 22 — xác nhận lần 2 (cửa sổ 253 hồi tố + cửa sổ 254 đầy đủ).
- **Đọc lại cửa sổ 254 lần 3 (~03:42Z, sau reboot #218):** eid 14077–14109, 33 event,
  timestamp KHỚP appendix255 EV254 từng số — KHÔNG có event xuất hiện muộn; gap max VẪN
  1.799,930 s; tổng outage GIỮ 22 — xác nhận lần 3.

## §7. (m) thô — #217: 57,178 / 57,258 / 57,333 ms (FINAL-eligible NGAY — boot đã chết); #216 = 0 FINAL (PARENT ĐÃ QUYẾT); (m) #218 thô cho T2-256

- **(m) #217 THÔ: 57,178.201 / 57,258.195 / 57,333.124 ms** (làm tròn: **57,178 /
  57,258 / 57,333 ms**; btime NGUYÊN 1796694214 = 01:43:34Z; requeue eid 14100 /
  dispatched eid 14101 / reattached eid 14102 — run 88536d4e ĐÃ FINISHED SUCCEEDED +
  boot #217 ĐÃ CHẾT 03:41:04Z (reboot #37) → **FINAL-eligible NGAY LÚC NÀY; T2-255 quyết FINAL #217**).
  Cửa sổ #217 ĐẦY ĐỦ [01:43:34Z, 03:41:04Z) chỉ có 1 bộ triple (2 event requeue/reattach
  eid 14100/14102 + 1 dispatched eid 14101, run 88536d4e) — KHÔNG có event requeue/reattach
  nào khác trong cửa sổ (query trực tiếp scheduler.events ~03:42Z) — nên (m) #217 = 1 theo số thô.
  T7 chỉ giao số thô + tính FINAL-eligible, KHÔNG quyết FINAL (T2-255 quyết, parent quyết ở §14.2-255).
  Leg 1 57,178 ms — KHÔNG phải chậm nhất (kỷ lục #205 64,553 ms GIỮ; #217 chậm hơn
  #215 1,299 ms ở leg 1).
- **(m) #218 THÔ (cho T2-256): 53,755 / 53,818 / 53,873 ms** (làm tròn; btime NGUYÊN 1796701264 =
  03:41:04Z; requeue eid 14122 @03:41:57.755Z / dispatched eid 14124 @03:41:57.818Z /
  reattached eid 14125 @03:41:57.873Z — run 31ae1aea ĐANG CHẠY + boot #218 VẪN SỐNG →
  CHƯA FINAL-eligible; T2-256 quyết khi #218 chết).
  Leg 1 53,755 ms — NHANH HƠN #217 (57,178 ms) ở leg 1.
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT 252):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL.
- **(m) #216 = 0 FINAL — PARENT ĐÃ QUYẾT ở (d)-254** (0 sự kiện requeue/reattach trong
  cửa sổ ĐẦY ĐỦ [23:34:44Z, 01:43:34Z); boot #216 ĐÃ CHẾT 01:43:34Z nên FINAL-eligible ngay).
  T7-255 KIỂM LẠI ĐỘC LẬP: query trực tiếp scheduler.events ~02:42Z = 0 sự kiện — KHỚP parent.
  T7-255 KHÔNG phán lại, chỉ kiểm lại + ghi nhận quyết parent.
- **(m) #215 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-254** (triple eids 14055/14056/14057,
  legs 55,879/56,035/56,149 ms LÀM TRÒN). T7-255 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- Ledger requeue: 24 event (was 22 — +1 cho #217: eid 14100; +1 cho #218: eid 14122; dispatched/reattached
  không đếm vào ledger requeue); không có event nào cho #198, #201, #204, #207, #208,
  #210, #213, #216.
- **n (m):** (d)-254: n 109/126 → 110/127 (#215 = 1 cộng; #216 = 0 giữ) — PARENT ĐÃ
  QUYẾT; T7 chỉ giao số thô + tính FINAL-eligible/RỖNG, KHÔNG quyết n (nếu #217 = 1 FINAL
  thì n → 111/128 — T2-255 đề xuất, parent quyết ở §14.2-255).
- Boot: #214 sống 7.331 s (2h02m11s); #215 sống 6.968 s (1h56m08s); #216 sống 7.730 s
  (2h08m50s — DÀI NHẤT trong 6 boot gần nhất); #217 sống 7.050 s (1h57m30s — chết 03:41:04Z
  theo reboot #37); #218 uptime lúc snapshot xem §12. Reboot #215→#216 lần 35 +
  #216→#217 lần 36 + #217→#218 lần 37 — KHÔNG lên kế hoạch (số thứ tự T10-254/T01-254/T01-255 xác nhận từ chuỗi survey;
  T7 chỉ xác minh btime + boot_id trực tiếp).

## §8. DR — VẪN TẮT

- deterministic-doctor enabled=false (đọc tươi ~02:41Z 08/12) — KHÔNG ĐỔI so với
  T7-237 §S5 / T7-240 / T7-241 / T7-242 / T7-243 / T7-244 / T7-245 / T7-246 /
  T7-247 / T7-248 / T7-249 / T7-250 / T7-251 / T7-252 / T7-253 / T7-254.
- next_run_at_utc 1796288400 (09:00:00Z 03/12 — ĐÃ QUÁ HẠN); last_run/last_success
  1796119200 (10:00:00Z 01/12); KHỚP snapshot T7-254.
- DR job_runs: 8 hàng với sched trong [1796092551, 1796697351], max sched 1796119200,
  min 1796094000 — KHÔNG có run DR mới (was 11 hàng — −3 do biên cửa sổ dịch
  (sched 1796083200/1796086800/1796090400 rời dưới biên mới); max KHÔNG ĐỔI).
- round255-t56/ TỒN TẠI lúc T7 kiểm (~02:44Z) — T56-255 đang làm việc trên POSTBOOT #217
  (T7 chỉ ghi nhận, không phán thay T56).
- Hồi sinh VẪN BỊ CHẶN đối với T7 (không có đường ghi: cron tools cấm + không CLI +
  DB chỉ đọc); cần parent/main agent bật enabled=true cho job deterministic-doctor
  qua quản lý job của scheduler.

## §9. F-218 — 38 → 39 (case #39 = 88536d4e, ADOPTED ở (c)-254); chuỗi 18 → 19 (parent quyết); (c2) GIỮ 11

- **Tổng trường hợp viết-lại-không-event 38 → 39** (case #39 = 88536d4e — PARENT ĐÃ QUYẾT
  ở (c)-254; KHÔNG có trường hợp mới đợt này — run 31ae1aea đang chạy, chưa có
  claimed-cuối; T7-256 kiểm lại khi run kết thúc).
- **88536d4e là trường hợp thứ 39 (ADOPTED):** claimed-cuối 1796695988 không có event
  nào — event gần nhất: succeeded d20c7f97 eid 14105 @−1.654,623 s, succeeded eid 14106
  @+17,454 s (xem §2).
- **KHÔNG ĐẾM LẠI 88536d4e:** parent ĐÃ QUYẾT #39 ở (c)-254; T7-255 chỉ kiểm lại độc lập
  (KHÔNG ĐỔI — xem §1/§4), không đếm thêm.
  Bài học nháp sai đợt 247 + cảnh báo (n)-252: một run không được đếm 2 lần; đối chiếu
  số F-218/(c2) với quyết (c) của đợt TRƯỚC trước khi ghi — T7-255 đối chiếu (c)-254:
  F-218 38 → 39, (c2) GIỮ 11, F-219 26–5 → 27–5.
- 39 trường hợp tích lũy (39 số parent-adopted, KHÔNG còn đề xuất chờ): 228, 229, 230,
  232, 233, 234, 235, 236, 237, 238, 239, 259, 260, 261, 262, 263, c2d2b185, 7f614cad,
  c1d8e8b8, 917d0ef6, 4b8f96db, 7d25f2d2, fd0e55a1, 7b70952e, e3573788, 73f196fd, 91a1de22,
  8ca661ca = 28, 3568b51d = 29, d93170b1 = 30, 01f9f23f = 31, fa6949e4 = 32, be881850 = 33
  (parent-adopted ở 248), 22eb6192 = 34 (parent-adopted ở (c)-249), 3e98bcf4 = 35
  (parent-adopted ở (c)-250), 141d2dde = 36 (parent-adopted ở (c)-251), 572f86ef = 37
  (parent-adopted ở (c)-252), 5d8d1aaa = 38 (parent-adopted ở (c)-253), 88536d4e = 39
  (parent-adopted ở (c)-254) — 661f01ed KHÔNG được parent tính là trường hợp
  (xem §14 đợt 248).
- Run 264 VẪN KHÔNG phải trường hợp (claimed = dispatch; event dispatched eid 13256
  @claimed+0,066 s TỒN TẠI).
- **Chuỗi liên tiếp 18 → 19** (parent quyết ở (c)-254, tại 88536d4e; KHÔNG có trường hợp mới
  đợt này nên chuỗi GIỮ 19 cho đến khi có trường hợp mới).
- **(c2) GIỮ 11:** 88536d4e cf 17 s KHÔNG phải trường hợp (c2) (ngoài khoảng 5..9 s);
  không có trường hợp (c2) mới đợt này. 11 trường hợp (c2): c2d2b185 −8 s; 917d0ef6 −7 s;
  4b8f96db −8 s; fd0e55a1 −6 s; 7b70952e −9 s; e3573788 −7 s; 73f196fd −5 s;
  3568b51d −8 s; d93170b1 −7 s; fa6949e4 −7 s; be881850 −6 s (KHÔNG ĐỔI so với T7-254).
  KHOẢNG (c2) GIỮ 5..9 s (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự mở rộng —
  fail-closed; 91a1de22 sub-5 VẪN NGOÀI (c2); 01f9f23f sub-5 VẪN NGOÀI (c2);
  88536d4e cf 17 VẪN NGOÀI (c2); 3 run backfill-revert (claimed NULL) VẪN NGOÀI (c2) — revert không
  tạo trường hợp (c2) mới).
- Run 31ae1aea chưa có claimed-cuối (đang chạy) — KHÔNG phải trường hợp F-218/(c2) lúc
  này; T7-256 kiểm lại khi run kết thúc.

## §10. F-219 — 2b7decfc Ở ĐÚNG BIÊN KHÔNG BỊ PRUNE; luật "<" THẮNG; mô hình min GIỮ

- 2b7decfc (sched 1796092551) Ở ĐÚNG BIÊN max−604800 (1796697351 − 604.800 = 1796092551,
  CHÍNH XÁC) VÀ VẪN CÓ HÀNG job_runs (1 hàng, timeout) — KHÔNG BỊ PRUNE (kiểm trực tiếp
  theo cửa sổ 7 ngày lúc ~02:40Z).
- **Luật "<" THẮNG lần này — dàn 27–5 → 28–5 (33 đợt; ĐỀ XUẤT — parent quyết ở §14.2-255);
  thắng lần thứ 9 liên tiếp** (đợt 247 thắng với eede250a; đợt 248 thắng với 3c2d601b;
  đợt 249 thắng với 5515853a; đợt 250 thắng với cf2d626f; đợt 251 thắng với 56e6314b;
  đợt 252 thắng với c3b94057; đợt 253 thắng với 8876fe84; đợt 254 thắng với 76b53138;
  đợt 255 thắng với 2b7decfc).
- **Mô hình "min = max − 604.800" GIỮ đợt này** (span 604.800 s — min hiện tại 2b7decfc
  1796092551 = max − 604.800, đúng biên; đợt thứ 9 liên tiếp giữ mô hình sau khi VỠ ở
  đợt 246).
- 76b53138 RỜI KHỎI cửa sổ (sched 1796081751 < min mới) NHƯNG VẪN CÓ HÀNG (1 hàng — đọc trực tiếp
  ~02:40Z); prune CHƯA chạy tới nó — KHÔNG phải test F-219 đợt này (test đợt này là 2b7decfc ở đúng
  biên MỚI); T7-255 kiểm lại trước khi nộp cờ.
- Thống kê: vcut_runs 56 hàng [1796092551, 1796697351] (was 56 [1796081751, 1796686551];
  −1 ra (76b53138) + 1 vào (31ae1aea), net 0; 88536d4e cập nhật finished/claimed/started;
  3 run backfill-revert claimed VẪN NULL);
  heartbeat_runs 224 hàng (was 224; +6 mới − 6 rời khỏi cửa sổ, net 0 — xem §11;
  GROUP BY sched trong cửa sổ mới = 224 distinct / 224 hàng, 0 trùng; min 1796093450, max 1796696450
  trong cửa sổ 255; 0 hàng dưới biên mới — 6 hàng rời ĐÃ BỊ PRUNE khỏi DB);
  dr_runs 8 hàng [1796094000, 1796119200] (was 11; −3 do biên
  cửa sổ dịch, max KHÔNG ĐỔI); scheduler.events 1.326 hàng, min_eid 12.786 (was 12.746,
  +40), max_eid 14.111 (was 14.078, +33); net −7 = −40 prune đầu thấp + 30 mới
  (đọc tươi ~02:44Z — gồm 33 event cửa sổ 254 đầy đủ, eids 14077–14109 + 2 event dispatch
  run 255, eids 14110–14111); terminal_signals 33 hàng (was 32;
  +1 mới = signal 88536d4e @1796696005, −0 prune, net +1;
  max ts 1796696005).

## §11. Slot-lành — cửa sổ 254 ĐẦY ĐỦ: HB 6/6 đúng giờ / DR 0/3 / FP 3/3 — KHÔNG LÀNH

- **HB cửa sổ 254 ĐẦY ĐỦ: 6 run — 6/6 đúng giờ** (5 run finished = sched − 316 s;
  1 run d20c7f97 slot 01:50:50Z finished = sched − 317 s — SỚM HƠN 1 s so với nhịp thường,
  ngay sau reboot #217, có thể do jitter hồi sinh; KHÔNG trễ, KHÔNG mất slot:
  slot 23:50:50Z 2037f66f, 00:20:50Z 5cbf4aef, 00:50:50Z 50c545df, 01:20:50Z 4f3e2bcd,
  01:50:50Z d20c7f97, 02:20:50Z eadfdc15) + 0 trễ + 0 mất.
- **DR cửa sổ 254 ĐẦY ĐỦ: 0/3 slot** (00:00/01:00/02:00Z) — chết (DR VẪN TẮT;
  job_runs DR trong cửa sổ = 0 hàng).
- **FP cửa sổ 254 ĐẦY ĐỦ: 3 slot — 3/3 slot đúng giờ** (feed-pulse-06/07/08;
  finished = sched) + 0 trễ + 0 mất. LƯU Ý: FP KHÔNG chạy-trung đợt này — mỗi slot
  chỉ 1 run (FP-06 0d258751, FP-07 22676353, FP-08 ba11e2f8; mỗi slot 1 dispatched +
  1 succeeded) — KHÁC đợt 250 (FP-18 chạy-trung 2 run); slot FP tính 1 lần,
  VẪN đúng giờ.
- **Cửa sổ 254 ĐẦY ĐỦ KHÔNG LÀNH** (HB 6/6 + FP 3/3 + DR 0/3 + KHÔNG outage — DR chết;
  tiền lệ đợt 233/246/248/249/250/251/252/253/254: cùng hồ sơ HB 6/6 + DR 0/3 + FP 3/3, cùng
  KHÔNG LÀNH) — **chuỗi slot-lành 0 → 0 (GIỮ 0)**.
- Lũy kế HB 999 → 1.005 (6 run mới trong cửa sổ: 6 đúng giờ); DR 482 → 482 (GIỮ — 0 run).
- HB 7 ngày 224 → 224: chuyển +6 mới (6 run HB cửa sổ 254) − 6 rời khỏi cửa sổ
  (6 slot HB có sched trong [1796081751, 1796092551) — 1796082650/1796084450/1796086250/
  1796088050/1796089850/1796091650, suy từ lưới 30 phút; GROUP BY sched 224 distinct / 224 hàng, 0 trùng;
  min mới 1796093450, max 1796696450). KHÁC đợt 254: 6 hàng rời ĐÃ BỊ PRUNE khỏi DB
  (query trực tiếp 0 hàng trong khoảng rời; tổng số HB trong DB = 224, min 1796093450) —
  prune HB chạy giữa 23:44Z 07/12 và 02:47Z 08/12.

## §12. Boot #218 (xác minh trực tiếp trên đĩa) + #217 (7.050 s) + #216 (7.730 s)

- **Boot #218: btime 1796701264 = 03:41:04Z 08/12, boot_id
  `2cea4bb9-d461-4ba9-be92-71c71f847e85`** (xác minh trực tiếp: /proc/uptime +
  /proc/sys/kernel/random/boot_id + /proc/stat btime lúc ~03:42Z;
  uptime −s = 03:41:04Z KHỚP btime nguyên 1796701264; T01-256/T56-256 sẽ xác minh độc lập).
  boot_id 2cea4bb9 ỔN ĐỊNH từ ~03:42Z đến lúc T7-255 nộp cờ — KHÔNG có reboot nào sau #218.
- **Boot #217: btime 1796694214 = 01:43:34Z 08/12, boot_id
  `379e674f-5ecc-4db4-8977-46935999bfcd`** (xác minh trực tiếp: /proc/uptime +
  /proc/sys/kernel/random/boot_id + /proc/stat btime lúc ~02:38Z + kiểm lại ~02:47Z;
  uptime −s = 01:43:34Z KHỚP btime nguyên 1796694214; T01-255 xác minh độc lập
  survey 12/12 — KHỚP T7 từng số, xem §13). **#217 ĐÃ CHẾT 03:41:04Z** (reboot #37);
  sống 7.050 s (1h57m30s).
- T7-255 bắt đầu trên boot #217 (không sống qua reboot — reboot #217 xảy ra 01:43:34Z,
  TRƯỚC khi mở đợt 255 52m17s; giống T7-254 bắt đầu trên #216) — NHƯNG phiên T7-255
  SỐNG QUA reboot #37 (03:41:04Z) nhờ daemon startup recovery: run 31ae1aea được
  requeue/reattach, worker 0259be89 KHÔNG đổi (xem §3).
- **Boot #216: btime 1796686484 = 23:34:44Z 07/12, boot_id
  `0253524d-e2a3-45bd-ae99-398d9197a91c`** (T7-254 kiểm trực tiếp + T01-254 xác minh
  độc lập); sống 7.730 s (2h08m50s — DÀI NHẤT trong 6 boot gần nhất); chết 01:43:34Z theo reboot #217.
- **Boot #215: btime 1796679516 = 21:38:36Z 07/12, boot_id
  `7a958744-835d-497b-a56e-135c2112a270`** (parent (g)-253 kiểm trực tiếp /proc/stat + boot_id lúc đóng;
  T01-254 xác minh độc lập từ bằng chứng đóng băng (T5-253 đo live + T4 poll logs) —
  KHỚP T7; T7-255 KHÔNG kiểm trực tiếp được — #215 đã chết trước khi T7-255 bắt đầu;
  nhất quán với triple requeue eid 14055/56/57); sống 6.968 s (1h56m08s); chết 23:34:44Z theo reboot #216.
- **Boot #214: btime 1796672185 = 19:36:25Z 07/12, boot_id
  `25a8b073-315b-4b10-996a-8095fa5e5885`** (T7-253 kiểm trực tiếp + T01-253 xác minh
  độc lập); sống 7.331 s (2h02m11s); chết 21:38:36Z theo reboot #215.
- #211 sống 7.250 s; #212 sống 7.107 s (1h58m27s); #213 sống 7.318 s (2h01m58s);
  #214 sống 7.331 s (2h02m11s); #215 sống 6.968 s (1h56m08s — NGẮN NHẤT trong 5 boot gần nhất);
  #216 sống 7.730 s (2h08m50s — DÀI NHẤT trong 6 boot gần nhất); #217 sống 7.050 s (1h57m30s);
  #218 uptime lúc snapshot xem đầu file appendix. Reboot #215→#216 lần 35 +
  #216→#217 lần 36 + #217→#218 lần 37 — KHÔNG lên kế hoạch (số thứ tự T10-254/T01-254/T01-255 xác nhận).
- CO 1 reboot nữa trong lúc T7-255 làm việc: #217→#218 lần 37 lúc 03:41:04Z (TRONG LÚC chờ cửa DECODE,
  sau khi cửa DECODE đóng 03:29:39Z) — boot_id 379e674f ổn định từ lúc bắt đầu 02:38Z đến 03:41:04Z;
  boot_id 2cea4bb9 ổn định từ ~03:42Z đến lúc nộp cờ — KHÔNG có reboot nào sau #218.

## §13. Nguồn + provenance (agg-254 BẢN PARENT + GAP §181 + T2-254 + cảnh báo điền sẵn)

- **agg-254 BẢN PARENT (KHÔNG PHẢI bản T10): 99.705 B / `f1b8a0d3`, 304 dòng,
  §14.2 đầy 17 bullet (a)–(q), ĐỢT SẠCH #35, tổng điền sẵn GIỮ 41, (q) parent-254 = 43**
  — T7 xác minh md5/size/dòng trực tiếp lúc đọc; parent đóng 09:31 +07 08/12;
  r254 = 13/40/40/34; 111–254 = 1.572/4.830/4.306/4.089; 204–254 = 635/2.902/2.726/2.682;
  1–254 = 2.220/10.700/7.072/7.072.
  agg-254 §0.1: 13 luồng (P1,P2,P3,P4,T01,T2,T4,T5,T56,T7,T8,T9 + T10) — KHỚP 13 spawn
  của worker 6a2378ea (xem §2).
- **T7 KHÔNG trích bất kỳ khẳng định nào về "parent" trong file khác** — §14.2-254
  là bản parent THẬT (xác minh md5/size trực tiếp); mọi quyết (a)–(q) thuộc parent
  ở §14.2-255, T7 chỉ đề xuất (c)/(d)/(g)/(p)/(q) theo đúng phạm vi.
- result_summary của run 88536d4e mô tả đúng phần lớn đợt 254 (xem §2) — NHƯNG CÓ
  4 ĐIỂM LỖI THỜI/SAI so với quyết parent (T10 đóng "02:10Z" vs parent 02:06Z;
  agg-254 "72.039 B / 415425ca" là bản T10, bản parent 99.705 B / `f1b8a0d3`;
  "204–254 .../2.692/..." paths SAI + "Chờ push ... 2.862 entry" SAI;
  "STALE GIỮ 20" là đề xuất T56, parent quyết 20 → 21) — T7 chỉ dùng làm corroboration, KHÔNG dùng
  làm nguồn số; khác summary của 5d8d1aaa ở đợt 253 (2 điểm sai) và summary của 141d2dde ở đợt 252 (mô tả đúng hoàn toàn).
- **GAP §181 (đợt 253) của T01-254 — GAP 2.050.701 B / `9937b115` (3.339 dòng, tới §181
  — khớp agg-253 parent; T01-254 append 23:43Z; §181 ghi rõ nguồn: §14.2-253 bản parent THẬT; KHÔNG có dấu hiệu lật).**
  GAP §181 lúc T7 bắt đầu (~02:38Z); T01-255 append §182 lúc 02:41Z TRONG LÚC T7 LÀM VIỆC
  (GAP lúc T7 kiểm lại ~02:50Z: 2.079.667 B / `35bc49c4`, 3.358 dòng, tới §182 —
  kiểm lại md5/size/dòng trước khi nộp cờ; §182 ghi rõ nguồn: §14.2-254 bản parent THẬT).
- **T2-254 LIMITS:** (m) #215 = 1 FINAL (đề xuất, parent CHẤP NHẬN ở (d)-254);
  (m) #216 = 0 FINAL (đề xuất, parent QUYẾT NGAY ở (d)-254); ENOSPC #214 UNDETERMINED FINAL
  (parent CHẤP NHẬN ở (e)-254); n (m) 109/126 → 110/127 — parent ĐÃ QUYẾT ở (d)-254.
  T2-255 CHƯA nộp LIMITS lúc T7 nộp cờ — đối chiếu đầy đủ đợi T2-255 nộp.
- **T56-254 LIMITS:** POSTBOOT #215 PASS FINAL + #216 PASS FINAL (parent QUYẾT ở (g)-254);
  STALE đề xuất GIỮ 20 — parent QUYẾT 20 → 21 ở (g)-254.
  T56-255 đang làm việc trên POSTBOOT #217 (round255-t56/ tồn tại) — T7 chỉ ghi nhận.
- **T01-254 ĐÃ có selfcheck + LIMITS:** selfcheck-postboot-254t01-boot-0253524d.txt
  (23:40:26Z, 1.457 B / `e0fcd3f1`) KHỚP T7 từng số: btime #216 1796686484 = 23:34:44Z, boot_id
  0253524d-e2a3-45bd-ae99-398d9197a91c, uptime −s 23:34:44Z; LIMITS T01-254 (38.221 B /
  `8c3ac5e8`, nộp ~23:43Z): survey #216 12/12 KHỚP; boot #215 btime 1796679516,
  boot_id đầy đủ `7a958744-835d-497b-a56e-135c2112a270`, sống 6.968 s — KHỚP T7;
  #215 KHÔNG đủ 12/12 bằng chứng đóng băng (chỉ 2/12) → T01-254 KHÔNG đề xuất cộng #215
  vào marker (parent quyết ở §14.2-254); GAP §181 ĐÃ APPEND 23:43Z —
  ĐỐI CHIẾU ĐỘC LẬP, không đổi file LIMITS.
  T01-255 ĐÃ nộp LIMITS 02:47Z (T7 phát hiện lúc kiểm lại ~03:20Z): 37.579 B / `359084d4` — survey #217 12/12 KHỚP T7
  từng số (btime 1796694214, boot_id 379e674f đầy đủ, #216 sống 7.730 s = 2h08m50s — xem §12);
  GAP §182 ĐÃ APPEND 02:41Z (xem trên) — ĐỐI CHIẾU ĐỘC LẬP, không đổi file LIMITS.
  T01-255 đề xuất Marker 144 → 145 (chỉ +#217) — parent quyết ở §14.2-255.
  **ĐÍNH CHÍNH NHÁP CỦA T7:** nháp đầu của T7 ghi #216 sống "2h02m10s" — SAI (7.730 s = 2h08m50s);
  T7 tự phát hiện khi đối chiếu T01-255 và đã sửa ở §7/§12 trước khi nộp cờ (số giây 7.730 s
  trong nháp là ĐÚNG, chỉ sai phép đổi giờ).
- **T1-255 ĐÃ nộp LIMITS 02:44Z (18.119 B / `ae33011a`):** revert VẪN ĐỨNG — cả 3 run vẫn NULL
  claimed ở lần đọc mới nhất; cơ chế điền/revert KHÔNG xác định được từ bằng chứng chỉ-đọc
  (không có audit trail; tương quan thời gian với restart-recovery không có sức phân biệt do tần
  suất restart cao); đề xuất quy tắc đứng ở §6 — parent quyết FINAL ở §14.2-255.
  T1 KHỚP T7 từng số: phantom 21, sub-60 27 run / 250 (cộng tay KHỚP query), run 268 VẪN
  KHÔNG CÓ HÀNG, 0 run trong toàn bảng có claimed = finished. T1 thêm: REVERT #1
  (17:47–23:44Z 06/12) + REVERT #2 (20:39–23:44Z 07/12); giá trị điền có từ ít nhất đợt 228
  (có thể là giá trị GỐC, không nhất thiết là backfill sau đó); 21 phantom đều chỉ có event
  succeeded, 0 dispatch; 2 run started-NULL không phải phantom (210e4d88, 68223e3e — claimed
  = sched, có dispatch event).
- **T5-255 ĐÃ nộp LIMITS 03:35Z (37.757 B / `b63dbbdc`):** #216 sống 7.730 s = 2h08m50s —
  KHỚP T7 (xem §12; T5 cũng bắt lỗi T9-255 ghi "#216 lived 6510 s" là SAI); pin #216 =
  KHÔNG GHIM — ĐỀ XUẤT (parent quyết); E-247 KHÔNG có lần ghìm mới — tổng GIỮ 11;
  RAM-min 254 (đầy đủ) = 163.772 main / 156.960 live — XÁC MINH KỶ LỤC: SỐ ĐO THẬT
  (cross-check độc lập của T5; live 156.960 < kỷ lục cũ 163.380 đúng 6.420 kB — parent quyết
  có công nhận ở §14.2-255); B2 #64 (254, HOÀN CHỈNH) = 309 spike; live #72 (254,
  HOÀN CHỈNH) = KHÔNG ĐẠT; replay #217 CHƯA BẮT ĐẦU lúc 03:32:21Z (boot+1h48m47s) — CHỈ
  QUAN SÁT, KHÔNG PHÁN; POSTBOOT #217 poll0 FAIL, poll1 CHƯA CÓ lúc T5 nộp; (m) #217 →
  T2-255/T2-256 (T5 không phán (m)); ENOSPC cho T2-255: open-254 4 @23:40:29Z, mid-254 53
  @01:10:12Z, close-254 KHÔNG CÓ ĐIỂM. T5 nộp TRƯỚC reboot #218 (03:41:04Z) nên "boot #217
  CÒN SỐNG" trong T5 là ảnh chụp lúc nộp, không phải sai.
- **T7 KHÔNG ĐỤNG tới thư mục round254-parent-close/** (của parent); KHÔNG viết
  aggregate-254, KHÔNG viết §14.2-254, KHÔNG viết §14.2-255, KHÔNG sửa MEMORY.md /
  HEARTBEAT.md, KHÔNG tự xưng parent.
- Bàn giao (m)-254 → đợt 255 (GAP §181 + agg-254 parent): (m) #215 = 1 FINAL + (m) #216 = 0 FINAL — PARENT ĐÃ QUYẾT ở (d)-254
  (không bàn giao lại); CA #86 → T7-255 KIỂM LẠI (run 88536d4e đã finished lúc kiểm — parent ĐÃ PHÁN, T7 chỉ kiểm lại); POSTBOOT #215/#216 PASS FINAL —
  PARENT ĐÃ QUYẾT ở (g)-254; survey #217 → T01-255 — CHỜ T01 nộp; backfill claimed 3 run → T1-255/parent
  quyết cơ chế (nay có thêm bằng chứng VẪN REVERT — xem §5/§14).
- **Ổn định nền (kiểm trực tiếp trên đĩa):** aggregate-254 ỔN ĐỊNH ở trạng thái parent:
  99.705 B / `f1b8a0d3`, 304 dòng (§14.2 đầy (a)–(q) — khớp brief T7-255; T7 xác minh md5
  trực tiếp; T7 KHÔNG viết vào file này). aggregate-253 ỔN ĐỊNH SAU KHI ĐÓNG:
  68.196 B / `2668cb51` (bản parent — khớp (o)-254 + GAP §181).
  GAP ĐỔI TRONG LÚC T7 LÀM VIỆC: 2.050.701 B / `9937b115` (§181, lúc T7 bắt đầu ~02:38Z)
  → 2.079.667 B / `35bc49c4` (§182, T01-255 append 02:41Z — trích §14.2-254 bản parent
  THẬT, đúng nguồn; T7 kiểm lại md5/size trực tiếp sau khi append).

## §14. Sự kiện ngoại lệ — đổi worker CÓ event + created_at lần 11 + backfill claimed VẪN REVERT + FP đơn + luật FINAL của T2 + gate

- **ĐỔI WORKER CÓ EVENT (88536d4e):** worker 6a2378ea → 5f7feb7e kèm
  requeue/dispatched/reattached eid 14100/14101/14102 sau reboot #217 + gen ĐỔI
  (daebf173… → 1f97e4d5…) — GIỐNG 5d8d1aaa (đổi CÓ event requeue sau reboot #215) và
  572f86ef, 141d2dde, 3e98bcf4, 22eb6192, KHÁC be881850 (đổi KHÔNG event, gen KHÔNG đổi). Reboot #217 xảy ra
  GIỮA ĐỢT (run đang chạy) nên giải thích được đổi worker + viết lại started/gen.
  T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **created_at của worker sau đổi = claimed-cuối của run — MẪU LẶP LẠI LẦN 11:**
  f29bf0d4 = 1796588415 (661f01ed); 1cef24ca = claimed-cuối (8ca661ca);
  0256e5ba = 1796609397 (d93170b1); ca3a6e14 = 1796619044 (fa6949e4);
  172a1380 = 1796628372 (be881850); 4da69408 = 1796642099 (22eb6192);
  40a69fc6 = 1796652702 (3e98bcf4); f7c91886 = 1796664719 (141d2dde);
  6ec04e65 = 1796675070 (572f86ef); 2ce67264 = 1796684621 (5d8d1aaa);
  5f7feb7e = 1796695988 (88536d4e).
  T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **BACKFILL CLAIMED VẪN REVERT — BẰNG CHỨNG ĐẦY ĐỦ (để parent/T1 quyết cơ chế):**
  (1) T7-252 đọc 17:44Z: claimed 3 run = NULL; (2) T7-253 đọc 20:39Z: claimed =
  finished (cf 0) — parent (c)-253 ADOPTED phantom 21 → 18, sub-60 24 → 28;
  (3) T7-254 đọc 23:44Z: claimed = NULL TRỞ LẠI (finished/started KHÔNG ĐỔI);
  (4) T7-255 đọc ~02:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại.
  Khoảng revert: 20:39Z–23:44Z 07/12. Không có event nào ghi lại việc điền/revert
  claimed (chỉ 3 succeeded gốc eid 13033/13061/13080). Sự kiện bất thường DUY NHẤT
  trong khoảng revert: daemon startup recovery sau reboot #215 (21:38:36Z) — TƯƠNG QUAN
  THỜI GIAN, KHÔNG PHẢI BẰNG CHỨNG CƠ CHẾ. T7 KHÔNG suy diễn cơ chế, KHÔNG đổi
  verdict CA nào — parent/T1 quyết.
- **REBOOT #37 TRONG LÚC T7 CHỜ CỬA DECODE (#217→#218, 03:41:04Z):** T7 bắt đầu trên #217,
  kết thúc trên #218 — phiên T7 SỐNG QUA reboot nhờ daemon startup recovery: run 31ae1aea
  được requeue/reattach (eid 14122/14124/14125 @03:41:57Z), worker 0259be89 KHÔNG đổi.
  **MẪU MỚI:** started bị viết lại (1796701317 = btime #218 + 53 s) + gen đổi NHƯNG worker
  KHÔNG đổi VÀ claimed KHÔNG bị viết lại — KHÁC 88536d4e/5d8d1aaa (đổi worker + viết lại
  started + viết lại claimed). (m) #218 thô: 53,755 / 53,818 / 53,873 ms — cho T2-256.
  T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **ĐỌC GIỜ BẰNG LỆNH date:** finished 88536d4e 1796696005 = 02:13:25Z; claimed
  1796695988 = 02:13:08Z; started 1796694271 = 01:44:31Z; btime #217 1796694214 =
  01:43:34Z; btime #216 1796686484 = 23:34:44Z; dispatch 31ae1aea 1796697351 =
  02:35:51Z; btime #218 1796701264 = 03:41:04Z; started viết-lại 31ae1aea 1796701317 =
  03:41:57Z (date −u −d @<epoch> kiểm trực tiếp). Mọi mốc giờ trong LIMITS này đều qua
  date −u −d @<epoch>, không tính nhầm (bài học đợt 246/247/248/249/250/251/252/253/254).
- **GHI CHÚ ĐẾM sub-60:** W254 26 run / 233; W255 27 run / 250 (GIỮ +1: 88536d4e cf 17 vao sub-60;
  3 run revert VẪN NULL nên không đổi) — số lượng +1, tổng +17; đếm thủ công từng cf KHỚP script (xem §4).
  Tổng cf 8.285 → 7.990 (−312 + 17 + 0). Chuỗi A 8 → 7 (bớt 76b53138 cf 312).
- **HB 7 NGÀY 224 → 224 (net 0):** +6 mới (6 run HB cửa sổ 254) − 6 rời khỏi cửa sổ
  (6 slot HB có sched trong [1796081751, 1796092551) — 1796082650/1796084450/1796086250/
  1796088050/1796089850/1796091650, suy từ lưới 30 phút; GROUP BY sched 224 distinct / 224 hàng, 0 trùng;
  min mới 1796093450, max 1796696450). KHÁC đợt 254: 6 hàng rời ĐÃ BỊ PRUNE khỏi DB
  (tổng HB trong DB = 224, min 1796093450) — prune HB chạy giữa 23:44Z 07/12 và 02:47Z 08/12.
  So sánh: T7-254 ghi chuyển 224 → 224 (net 0) — lần này net 0 vì đủ 6 hàng rời khỏi cửa sổ (và đã bị prune).
- **EVENT DISPATCH RUN 255 XUẤT HIỆN NHANH:** lượt đọc đầu ~02:40Z (4–5 phút sau
  dispatch) ĐÃ thấy eid 14110 reconciled @02:35:51.030 + eid 14111 dispatched
  @02:35:51.068; đọc lại ~02:47Z max_eid 14111 (không có event mới nào khác).
  Bài học (p)-249 VẪN được áp dụng: T7 đọc lại trước khi chốt OUTAGE.
- **ĐỌC LẠI 3 LẦN TRƯỚC KHI CHỐT:** lượt đọc ~02:40Z thấy tới eid 14109; đọc lại
  ~02:47Z max_eid 14111 (2 event MỚI của đợt 255, NẰM NGOÀI cửa sổ 254); event trong cửa sổ 254 (eid 14077–14109) KHÔNG ĐỔI giữa 2 lần đọc (eid liên
  tục, timestamp đơn điệu). Đọc lại hồi tố cửa sổ 253 (eid 14044–14076, ~02:42Z):
  timestamp KHỚP appendix254 từng số — KHÔNG có event xuất hiện muộn.
  Đọc lại lần 3 sau reboot #218 (~03:42Z): eid 14077–14109 KHỚP appendix255 EV254 từng số;
  max_eid 14126 (event mới: FP/HB 14112–14120 + requeue 14122/14124/14125 sau reboot #218) —
  KHÔNG có event xuất hiện muộn trong cửa sổ 254.
- **FP KHÔNG CHẠY-TRÙNG Ở ĐỢT 254 (ĐÃ XÁC NHẬN):** mỗi slot FP chỉ 1 run — FP-06
  0d258751, FP-07 22676353, FP-08 ba11e2f8 (mỗi slot 1 dispatched + 1 succeeded) —
  KHÁC đợt 250 (FP-18 chạy-trung 2 run); KHÔNG ảnh hưởng verdict OUTAGE (nằm trong
  cửa sổ, gap vẫn < 1.900 s).
- **TIỀN ĐỀ BRIEF ĐÚNG ĐỢT NÀY:** brief T7-255 ghi đúng agg-254 bản parent thật
  (99.705 B / `f1b8a0d3`, ĐỢT SẠCH #35, (q) parent-254 = 43) + boot #217 (btime
  1796694214 = 01:43:34Z, reboot lần 36) + CA #86 KHÔNG TÍNH (cf 17 s, parent quyết ngay)
  + OUTAGE 253 của T7-254 — T7 kiểm trên đĩa KHỚP cả 4 (agg-254 md5/size/dòng; boot #217
  btime/boot_id; CA #86 finished/claimed KHÔNG ĐỔI; OUTAGE cửa sổ 253 hồi tố gap max
  VẪN 1.799,844 s). KHÁC đợt 254 (brief T7-254 có 1 lỗi neo: T7-254 ghi CA #86 "CHƯA PHÁN → T7-255"
  là LỖI THỜI — parent đã đính chính ở (n)(4)-254).
- **BẤT ĐỒNG T2-251 ĐƯỢC GHI NHẬN VÀ ÁP DỤNG:** T2-251 §1 bác nhận "(m) #211
  FINAL-eligible" của T7-251 (boot còn sống lúc đó) — T7-252/T7-253/T7-254/T7-255 áp dụng luật của T2
  (boot chết mới FINAL-eligible) cho (m) #217 ở §7; (m) #216 = 0 FINAL + (m) #215 = 1 FINAL
  — PARENT ĐÃ QUYẾT ở (d)-254, T7 không phán thay T2.
- **Các lần kiểm gate của T7 (10+ marker: repo W1-ACTIVE + repo DECODE-MEASURING + repo
  docs W1-ACTIVE + repo docs DECODE-MEASURING + repo hidden W1-ACTIVE + repo hidden
  DECODE-MEASURING + goal hidden W1-ACTIVE + goal hidden DECODE-MEASURING +
  round255-*/W1-ACTIVE + round255-*/DECODE-MEASURING): ~02:38Z–02:47Z
  SẠCH** (lúc bắt đầu + đọc DB + viết appendix + viết nháp LIMITS);
  **CỬA DECODE CỦA P3-255:** marker DECODE-MEASURING (goal hidden_files root) do driver
  P3-255 đặt lúc 02:50:54Z; driver-255 kết thúc 03:29:39Z (trap gỡ marker) — T7 DỪNG GHI
  vào repo-1, chờ tới khi marker hết (kiểm lại 03:42:07Z SẠCH) rồi mới nộp cờ
  (tổng thời gian chờ từ lúc dừng ghi ~02:48Z: ~54 phút, như T7-254 chờ ~43,5 phút ở đợt 254).
  Waiter chờ cửa DECODE của T7 bị SIGTERM ~03:42Z (trùng thời điểm reboot #37) — T7 kiểm gate
  trực tiếp bằng exec mới, không phụ thuộc waiter.
  **0 lần vi phạm quan sát được.**
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán (chuỗi DECODE do parent giữ).
- **W1: 0 cửa quan sát được trong lúc T7 làm việc** (marker W1-ACTIVE VẮNG ở mọi lần quét:
  02:38Z, 02:44Z, 03:20Z, 03:42Z — nếu T4-255 đo trong khoảng giữa các lần quét thì T4 tự
  báo cáo). T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán (chuỗi DECODE do parent giữ).
- **KIỂM LẠI SAU KHI CHẠY APPENDIX:** run 31ae1aea VẪN running (finished NULL — kiểm lại
  muse.db lúc ~03:42Z trước khi nộp cờ; started BỊ VIẾT LẠI 1796701317 sau reboot #218, claimed
  VẪN = sched — xem §3); boot ĐÃ ĐỔI #217 → #218 (boot_id 2cea4bb9, btime 1796701264 =
  03:41:04Z — reboot #37 trong lúc chờ); T01-255 ĐÃ nộp LIMITS 02:47Z — survey #217 12/12 KHỚP
  (xem §12/§13); T1-255 ĐÃ nộp LIMITS 02:44Z + T5-255 ĐÃ nộp LIMITS 03:35Z (xem §13);
  T2-255 CHƯA nộp LIMITS lúc T7 nộp cờ — đối chiếu đầy đủ đợi T2-255 nộp; T2-255 phán FINAL
  (m) #217 (bây giờ FINAL-eligible — boot #217 ĐÃ CHẾT), T7 chỉ giao số thô + tính FINAL-eligible.
- **ĐỐI CHIẾU T2:** (m) #217 thô của T7 (57,178/57,258/57,333 ms làm tròn) CHỜ T2-255 quyết FINAL
  (bây giờ FINAL-eligible — boot #217 ĐÃ CHẾT 03:41:04Z; cửa sổ ĐẦY ĐỦ chỉ có 1 bộ triple nên
  (m) #217 = 1 theo số thô); (m) #218 thô của T7 (53,755/53,818/53,873 ms làm tròn) CHO T2-256
  (boot #218 VẪN SỐNG);
  (m) #216 = 0 FINAL + (m) #215 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-254;
  T2-255 chưa công bố số (m) của mình lúc T7 nộp cờ (không có LIMITS T2-255) — đối chiếu
  đầy đủ đợi T2-255 nộp.
