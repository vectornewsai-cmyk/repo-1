# PHASE9 ROUND 256 — T7 LIMITS (CA / OUTAGE + bằng chứng backfill claimed)

Đợt 256 — đợt thứ 64 thực chạy theo hướng mới (mở lượt cron 12:35:51 +07 08/12/2026,
run 0ba28ac4, trên boot #219; reboot #218→#219 lần 38 lúc 04:42:43Z, 53m08s TRƯỚC
khi mở đợt; reboot #219→#220 lần 39 lúc 05:40:07Z, 4m16s SAU khi mở đợt, GIỮA đợt 256 —
T01-256 ghi SAI "không có reboot mới", T7 phát hiện + xác minh độc lập, xem §12/§14).
Boot hiện tại #220 (btime 1796708407 = 05:40:07Z, boot_id `c913aebb-…` — T7 xác minh
trực tiếp từ /proc/uptime + /proc/sys/kernel/random/boot_id + /proc/stat btime lúc 05:43:01Z
+ kiểm lại 05:46:12Z; journalctl idx 0 = `c913aebb…`, first entry 05:40:31Z; T01-257/T56-257
sẽ xác minh độc lập).
Boot lúc mở đợt #219 (btime 1796704963 = 04:42:43Z, boot_id `99a7080d-…` — T7 xác minh
trực tiếp lúc 05:39:16Z; T01-256 survey 12/12 — KHỚP T7 từng số (T01-256 LIMITS 38.277 B /
`32b90b87`, nộp ~05:44Z; btime 1796704963, boot_id `99a7080d-…`, #218 sống 3.699 s — xem §12/§13).
Nguồn: muse.db đọc tươi ~05:40Z – 05:48Z 08/12/2026 (job_runs / scheduler.events / jobs /
terminal_signals / subagent_spawns / agents) + đọc lại ~06:23Z trước khi nộp cờ
(run 0ba28ac4, cửa sổ OUTAGE 255, prune 2b7decfc, event muộn — bài học (p)-249)
+ kiểm trực tiếp trên đĩa (boot_id, btime, agg-255 BẢN PARENT, GAP §183, T01-256/T1-256).
Phương pháp kế thừa appendix255.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round256-t7/appendix256.py`
(155 check, 0 FAIL — xem cuối appendix) + `appendix256.txt`.

## §1. Verdict — CA #87 TINH (PARENT ĐÃ QUYẾT — T7-256 KIỂM LẠI); CA #88 CHƯA PHÁN; OUTAGE MỚI #23; BACKFILL CLAIMED VẪN REVERT; REBOOT #39 GIỮA ĐỢT

- **CA #87 = run 31ae1aea SUCCEEDED cf 64 s → TÍNH — PARENT ĐÃ QUYẾT
  ở (l)-255; T7-256 KIỂM LẠI ĐỘC LẬP KHỚP TỪNG SỐ (không phán lại).**
  Họ CA **GIỮ 57 = 32S/17T/8F** (không thêm dòng vì CA #88 chưa phán); chuỗi SUCCEEDED
  **10 → 11** (parent quyết); chuỗi nhạy **4 → 0 (ĐỨT)** (parent quyết; verdict TÍNH —
  cf viết-lại 64 s TÍNH, cf không viết-lại 8.640 s cũng TÍNH — verdict KHÔNG nhạy lần này).
  F-218 trường hợp thứ 40 = 31ae1aea (**ADOPTED** ở (l)-255 — KHÔNG phải đề xuất mới);
  (c2) GIỮ 11 (cf 64 s ngoài khoảng 5..9 s). Parent quyết ở §14.2-255.
- **CA #88 = run 0ba28ac4 (run mở đợt 256) — CHƯA PHÁN** (đang chạy; dispatched đúng giờ
  +0,038 s; kiểm lại ~05:45Z VẪN running; started BỊ VIẾT LẠI sau reboot #39, claimed VẪN
  = sched — T7-257/parent phán khi run kết thúc).
  T7-256 KHÔNG thể phán trong đợt này: run là worker của chính lượt mở đợt 256, chỉ kết
  thúc khi parent đóng đợt 256 (sau hạn nộp sớm của T7) — cùng mẫu như CA #87 ở đợt 255
  (T7-255 ghi CHƯA PHÁN, parent phán ở (l)-255).
- **OUTAGE: MỚI #23 trong cửa sổ đợt 255 ĐẦY ĐỦ (ĐỀ XUẤT — parent quyết ở §14.2-256).**
  Gap max **2.145,240 s > ngưỡng 1.900 s** (vượt 245,240 s); SQL lag() độc lập 2.145,239684 s
  — KHỚP l2f. Im lặng scheduler 04:59:51Z → 05:35:36Z (succeeded 31ae1aea → reconciled HB);
  HB slot 05:20:50Z dispatch muộn 886 s (không mất slot). Tổng outage **22 → 23** (đề xuất).
  HB **5/6 đúng giờ** (1 run af6f2803 trễ 886 s), FP **3/3 slot có run**
  (FP-10 finished = sched + 3 s, ngay sau reboot #37), DR **0/3 slot** — cửa sổ
  **KHÔNG LÀNH** (DR 0/3 + HB trễ + OUTAGE MỚI — tiền lệ đợt 233/246/248/249/250/251/252/253/254/255);
  chuỗi slot-lành **0 → 0**. Lũy kế HB 1.005 → 1.011, DR 482 → 482.
  Kiểm lại cả cửa sổ T7-255 (xem §6): cửa sổ 254 hồi tố gap max VẪN 1.799,930 s;
  chỉ cửa sổ 255 là MỚI.
  **TIỀN ĐỀ BRIEF ĐÚNG ĐỢT NÀY (PHẦN LỚN):** brief ghi đúng agg-255 bản parent thật (52.981 B /
  `f4cdeb44`, ĐỢT SẠCH #36, (q) parent-255 = 45) + boot #219 (btime 1796704963 =
  04:42:43Z, reboot lần 38) + CA #87 TÍNH (cf 64 s, parent phán ngay) +
  OUTAGE 254 của T7-255 — T7 kiểm trên đĩa KHỚP cả 4 (xem §6/§13/§14).
  BỔ SUNG CỦA T7 (brief không nhắc — xảy ra trong lúc T7 làm việc): reboot #39
  (05:40:07Z, GIỮA đợt 256) + OUTAGE MỚI #23.
- **(m) thô:** #218 **53,755 / 53,818 / 53,873 ms** (làm tròn; boot #218 ĐÃ CHẾT 04:42:43Z
  (reboot #38) → **FINAL-eligible NGAY LÚC NÀY** — T2-256 quyết FINAL #218;
  cửa sổ #218 ĐẦY ĐỦ chỉ có 1 bộ triple (eid 14122/14124/14125, run 31ae1aea) nên (m) #218 = 1 theo số thô;
  #217 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-255, T7-256 không phán lại).
  **(m) #219: KHÔNG CÓ TRIPLE** (0 event requeue/reattach trong cửa sổ ĐẦY ĐỦ [04:42:43Z, 05:40:07Z) —
  NHƯNG worker 31ae1aea ĐỔI + claimed VIẾT LẠI — mẫu mới, T2-256 quyết FINAL #219; xem §7/§14).
  **(m) #220 thô (cho T2-257): 57,199 / 57,337 / 57,376 ms** (requeue eid 14145 / dispatched eid 14146 /
  reattached eid 14147 @05:41:04Z, run 0ba28ac4; btime #220 1796708407 = 05:40:07Z; boot #220 VẪN SỐNG →
  CHƯA FINAL-eligible).
  n (m): (d)-255: 111/128 GIỮ (chưa có phán FINAL mới — nếu #218 = 1 FINAL thì n → 112/129, T2-256 đề xuất, parent quyết).
- **BACKFILL CLAIMED VẪN REVERT:** claimed của 3 run 356a3fa1/add274a7/99f456df
  VẪN NULL ở đợt 256 (đọc ~05:40Z; T1-256 đọc #5 05:40Z KHỚP T7) — lần đọc thứ 5 liên tiếp NULL sau khi ĐƯỢC ĐIỀN
  (= finished, cf 0) ở đợt 253 (đọc 20:39Z); KHÔNG có backfill lại trong đợt 256.
  Phantom **GIỮ 21**; sub-60 **27 → 26 run / 250 → 232** (−1 run 2b7decfc cf 18 rời cửa sổ;
  31ae1aea cf 64 vào A, không vào sub-60). KHÔNG đổi verdict CA nào. T7 ghi nhận như quan sát + bằng chứng đầy đủ
  (xem §5/§14), không suy diễn cơ chế — parent/T1 quyết.
  **ĐÍNH CHÍNH T1-256:** T1-256 §3 ghi sub-60 "27 run / 250" là SỐ CỦA SỔ CŨ W255 (danh sách gồm
  2b7decfc cf 18 — đã rời cửa sổ); sub-60 W256 ĐÚNG = 26 run / 232. T1-256 §5 ghi CA #87 =
  "run fa6949e4, cf 7" là SAI (fa6949e4 = CA #79, KHÔNG TÍNH; CA #87 = 31ae1aea cf 64, parent TÍNH).
  Cả 2 lỗi không đổi verdict nào — T7 đính chính để parent quyết (xem §5/§13/§14).
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-256 đang làm việc trên POSTBOOT #218/#219 — T7 chỉ ghi nhận).
- **F-218: 39 → 40** (case #40 = 31ae1aea, ADOPTED ở (l)-255 — KHÔNG phải đề xuất mới);
  **chuỗi 19 → 20** (parent quyết); **(c2) GIỮ 11** (không có trường hợp mới).
- **F-219: luật "<" THẮNG** (c51c499b ở đúng biên max−604800 KHÔNG BỊ PRUNE) —
  **28–5 → 29–5** (đề xuất — parent quyết ở §14.2-256); mô hình cửa sổ "min = max − 604800" **GIỮ** (lần 10 liên tiếp).
- **REBOOT #39 (#219→#220, 05:40:07Z, GIỮA ĐỢT 256):** #219 sống 3.444 s (57m24s — NGẮN NHẤT
  trong chuỗi gần đây); T01-256 ghi SAI "KHÔNG có reboot mới trong đợt 256 tính đến 05:44Z"
  (T7 xác minh độc lập 2 lần + journalctl + wtmp + triple requeue + gen đổi — xem §12/§14).
  Chuỗi reboot không lên kế hoạch **38 → 39** (đề xuất — parent quyết ở §14.2-256).
- **Gate T7-256: 0 vi phạm W1/DECODE của T7 quan sát được** (marker SẠCH lúc bắt đầu +
  đọc DB + viết appendix; cửa DECODE của P3-256 mở sau đó — T7 DỪNG GHI vào repo-1,
  chờ tới khi marker hết (kiểm lại sau D1 ~06:20:21Z) rồi mới nộp cờ — xem §14).
  Trong lúc chờ, reboot #219→#220 lần 39 lúc 05:40:07Z (TRƯỚC khi cửa DECODE mở) — T7 kiểm lại
  toàn bộ số (m)/CA/OUTAGE sau reboot, xem §14.
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #87 — run 31ae1aea SUCCEEDED, cf-cuối 64 s → TÍNH — PARENT ĐÃ QUYẾT; T7-256 KIỂM LẠI

- Run 31ae1aea: rid `31ae1aea-2e97-4f46-80af-a5cc7fc7e573`; sched 1796697351 =
  02:35:51Z 08/12 (cron 09:35:51 +07 08/12 — run mở đợt 255); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `0259be89-c957-423e-ac6c-59b0d65735dd` (parent agent — worker của lượt mở đợt 255,
  chính là worker của T7-255) → worker HIỆN TẠI `22260392-6137-4a7b-92fe-4c1cff0c0cf7` (xem dưới — worker ĐỔI
  CÓ viết lại claimed NHƯNG KHÔNG có event requeue); gen `cron_boot_a55d265e555b4f80a896e33540c528d1`
  (boot #218 — gen KHÔNG ĐỔI sau reboot #38, khác daebf173 của boot #216 lúc dispatch gốc).
- finished 1796705991 = **04:59:51Z 08/12** (date -u -d @1796705991 — xem §14) —
  claimed-cuối 1796705927 = 04:58:47Z — 64 s TRƯỚC finished.
  **cf-cuối = 64 s ≥ 60 → TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
  **KHÔNG NHẠY:** cf không viết-lại = finished − sched = 8.640 s (≥ 60 → TÍNH) —
  verdict KHÔNG đổi chiều theo viết-lại (KHÁC #79 cf 7 s / #80 cf 6 s / #83 cf 10 s / #84 cf 12 s / #85 cf 12 s / #86 cf 17 s).
  Chuỗi nhạy 4 → 0 (ĐỨT — parent quyết); chuỗi SUCCEEDED 10 → 11; họ CA 56 → 57 = 32S/17T/8F — TẤT CẢ PARENT ĐÃ QUYẾT ở (l)-255.
- Dispatch đúng giờ: dispatched eid 14111 @1796697351.068 = sched +0,068 s;
  reconciled eid 14110 @+0,030 s.
  Requeue sau reboot #37: requeued_after_restart eid 14122 @03:41:57.755Z
  (detail "daemon startup recovery") + dispatched eid 14124 @03:41:57.818Z
  (detail "scheduled") + reattached_after_restart eid 14125 @03:41:57.873Z
  (detail "execute turn already complete (model-output evidence)").
  Sau reboot #38 (04:42:43Z): **KHÔNG có event requeue/reattach/dispatched nào cho 31ae1aea**
  trong scheduler.events (eid liên tục 14110–14150, đọc tươi ~05:44Z — xem §14).
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796705991**
  (= finished + 0 s; producer 22260392, gen a55d265e — worker MỚI sau đổi, gen CŨ #218)
  — message = result_summary (xem dưới); signal_type GIỐNG 5d8d1aaa
  (`notify_main_agent`), KHÁC 22eb6192 (`nothing_to_report`).
  result_summary KHÔNG NULL lần này — nội dung mô tả ĐÚNG TRẠNG THÁI T10 của đợt 255 (T10 đóng;
  r255 = 14/39/39/35; 204–255 = 649/2.941/2.761/2.717; 1–255 = 2.234/10.739/7.107/7.107;
  agg-255 bản T10 37.556 B / `fa97faf2`, 213 dòng, §14.2 TRỐNG; "lần khớp thứ 44 trong chuỗi (q)").
  Đây là SỐ T10 (trước khi parent viết §14.2 — bản parent 52.981 B / `f4cdeb44`, 231 dòng,
  §14.2 đầy, (q) = 45) — KHÔNG sai so với trạng thái T10; T7 chỉ dùng summary làm corroboration,
  KHÔNG dùng làm nguồn số — mọi số đếm lấy từ muse.db + đĩa (xem §13/§14).
  error_text RỖNG.
- **Worker ĐỔI KHÔNG EVENT** (MẪU MỚI — xem §14): requeue sau reboot #38 đổi worker
  0259be89 → 22260392 + viết lại claimed (sched → 1796705927) NHƯNG KHÔNG có event
  requeue/dispatched/reattached nào; started GIỮ 1796701317 (giá trị viết-lại sau reboot #37);
  gen GIỮ a55d265e (boot #218). KHÁC 88536d4e/5d8d1aaa (đổi worker + viết lại started + viết lại claimed
  + CÓ event) và KHÁC 31ae1aea sau reboot #37 (CÓ event + worker KHÔNG đổi + claimed KHÔNG viết lại).
  Reboot #38 xảy ra GIỮA ĐỢT (run đang chạy) nên giải thích được đổi worker + viết lại claimed.
  Worker MỚI 22260392: created_at = 1796705927 (= claimed-cuối của 31ae1aea) — MẪU LẶP LẠI LẦN 12;
  status shutdown; updated_at = 1796705991 (= finished). Worker GỐC 0259be89: created_at = 1796697351
  (= sched); status shutdown; updated_at = 1796705927 (= claimed-cuối).
  `worker_history_agent_id` = 0259be89 (worker GỐC — lịch sử ghi đúng).
- **Spawn:** worker GỐC spawn 15 lần — 14 @1796697498 (sched+147 s; 13 batch luồng + T10:
  P1,P2,P3,P4,T01,T1,T2,T4,T5,T56,T7,T8,T9 + T10 — khớp agg-255 §14.1 + summary) + 1 muộn @1796701655
  (03:47:35Z, child 2e91e186 — sau lần đọc của T7-255 ~03:42Z; theo AGENTS.md là T8-255b tiếp nối,
  parent spawn lúc ~03:46:44Z — T7-256 ghi nhận, T10-256 đối chiếu). Worker MỚI spawn 0 lần — đổi worker không sinh luồng mới.
  Cả 14 spawn đầu ghi dưới parent 0259be89 (worker GỐC); spawn muộn cũng ghi dưới parent 0259be89
  (worker GỐC — attribution spawn GIỮ worker gốc, giống các đợt trước).
- **F-218 trường hợp thứ 40 = 31ae1aea (ADOPTED ở (l)-255 — KHÔNG phải đề xuất mới):**
  claimed-cuối 1796705927 không có event nào — event gần nhất: succeeded daaf854f eid 14138
  @−792,883 s, succeeded eid 14139 @+64,437 s (xem §9).
  **KHÔNG phải trường hợp (c2):** cf 64 s NGOÀI khoảng 5..9 s; (c2) GIỮ 11.

## §3. CA #88 — run 0ba28ac4 (run mở đợt 256) — ĐANG CHẠY, CHƯA PHÁN

- Run 0ba28ac4: rid `0ba28ac4-2970-4577-a82a-ae8851ac5c1c`; sched 1796708151 =
  05:35:51Z 08/12 (cron 12:35:51 +07 08/12 — run mở đợt 256); status **running**;
  attempt 1; `worker_execution_timed_out` false; worker
  `21f3c6b2-da83-4cd3-87fa-fd20f7159e09` (parent agent — worker của lượt mở đợt 256,
  chính là worker của T7-256); gen ĐẦU `cron_boot_ac81e264d5e6444fb382546c5621d43b`
  (boot #219 — gen MỚI của boot #219).
- started_at_utc = sched (KHÔNG bị viết-lại lúc dispatch tươi trên #219);
  claimed VẪN = sched (1796708151, chưa viết-lại — run đang chạy).
- Dispatch đúng giờ: dispatched eid 14144 @1796708151.038 = sched +0,038 s;
  reconciled eid 14143 @+0,021 s.
- Terminal-signal CHƯA CÓ, result_summary NULL (run đang chạy) — T7-257 kiểm lại.
- **CA #88 = run 0ba28ac4 — CHỜ T7-257/parent phán khi run kết thúc** (số CA tiếp theo sau #87).
  Run KHÔNG flag (−10.800,038/−10.800 — claimed = sched).
- **ĐỌC LẠI SAU REBOOT #39 (~05:45Z):** run 0ba28ac4 VẪN running (finished NULL);
  started_at_utc BỊ VIẾT LẠI = 1796708464 (05:41:04Z = btime #220 + 57 s; gốc = sched);
  claimed VẪN = sched (1796708151 — KHÔNG BỊ VIẾT LẠI); worker KHÔNG ĐỔI (21f3c6b2 — worker
  của lượt mở đợt 256, VẪN running); gen ĐỔI → `cron_boot_369dc23329524f69bc360e09b0300d3e`
  (boot #220). Requeue triple sau reboot #39: requeued_after_restart eid 14145 @05:41:04.199Z
  (detail "daemon startup recovery") + dispatched eid 14146 @05:41:04.337Z
  (detail "scheduled") + reattached_after_restart eid 14147 @05:41:04.376Z
  (detail "execute turn already complete (model-output evidence)").
  **MẪU GIỐNG REBOOT #37:** started bị viết lại + gen đổi NHƯNG worker KHÔNG đổi VÀ claimed KHÔNG bị
  viết lại — KHÁC 31ae1aea sau reboot #38 (đổi worker + viết lại claimed + KHÔNG event).
  T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **KIỂM LẠI ~05:54Z (sau bổ sung của parent):** run 0ba28ac4 VẪN running (finished NULL);
  started/claimed/worker/gen KHÔNG ĐỔI thêm (started 1796708464, claimed = sched, worker 21f3c6b2,
  gen 369dc233) — run SỐNG QUA reboot #39 nhờ requeue/reattach, KHÔNG bị giết; CA #88 VẪN CHƯA PHÁN
  (run chỉ kết thúc khi parent đóng đợt 256).
- Spawn: worker 21f3c6b2 spawn 15 lần — 14 @1796708349 (sched+198 s; 14 luồng đợt 256 —
  BẰNG 14 luồng của đợt 255; đối chiếu agg-256 §0.1 khi T10 nộp; gồm T7-256 child 760367b9)
  + 1 muộn @1796708498 (05:41:38Z, child 1b3c2f91 — 91 s sau reboot #39, 34 s sau triple requeue;
  T10-256 đối chiếu là luồng nào).
- LƯU Ý: event dispatch eid 14143/14144 XUẤT HIỆN NHANH lần này — lượt đọc đầu ~05:40Z
  (4–5 phút sau dispatch) ĐÃ thấy cả 2 event (@05:35:51Z); đọc lại ~05:45Z max_eid
  14150 (event mới: FP-12 + triple requeue 0ba28ac4 sau reboot #39). Bài học (p)-249 VẪN được áp dụng: T7 đọc lại
  trước khi chốt OUTAGE.

## §4. Cửa sổ 7 ngày (CA) — 56 run, span đúng 604.800 s

- Cửa sổ [max−604800, max] = [1796103351, 1796708151] (max = sched run 0ba28ac4, đang chạy).
  56 run; sched tăng chặt; min mới c51c499b (sched 1796103351 = max − 604.800 CHÍNH XÁC —
  ở đúng biên, VẪN CÓ HÀNG — xem §10).
- Thay đổi so với cửa sổ đợt 255: −1 ra (2b7decfc, sched 1796092551 < min mới, rời khỏi
  cửa sổ — VÀ ĐÃ BỊ PRUNE, 0 hàng lúc đọc ~05:40Z) + 1 vào (0ba28ac4, run mở đợt 256); 31ae1aea cập nhật
  finished/claimed/started (SUCCEEDED cf 64 s — PARENT ĐÃ PHÁN TÍNH ở (l)-255, T7-256 KIỂM LẠI ở §2);
  3 run backfill claimed VẪN NULL (356a3fa1/add274a7/99f456df — xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **8 dòng (was 7 — +1: 31ae1aea cf 64 vào A; 2b7decfc cf 18
  rời cửa sổ, không ảnh hưởng A)**; thành phần **6S/2T/0F** (was 5S/2T/0F — +1 SUCCEEDED);
  tổng cf **7.804** (was 7.740: +64).
  AX (= A đợt này — không có cancelled cf ≥ 60 trong cửa sổ): 8 dòng / 7.804.
- Sub-60: **26 run / 232** (was 27 run / 250 — −1 run: 2b7decfc cf 18 rời cửa sổ; 31ae1aea cf 64
  vào A, không vào sub-60).
- **Tổng cf toàn cửa sổ: 8.036** (= 7.804 + 232; chuyển: 7.990 − 18 + 64 + 0).
- Flag: flag-theo-dispatch VẪN chỉ 1 run (8ca661ca +110,971 s — DUY NHẤT, KHÔNG ĐỔI);
  flag-theo-sched **1 run** (was 2 — 2b7decfc +457 rời khỏi cửa sổ;
  chỉ còn 8ca661ca +111).
  c51c499b (min mới) KHÔNG flag (−1.211,819/−736); 31ae1aea KHÔNG flag (−2.224,068/−2.224);
  0ba28ac4 KHÔNG flag (−10.800,038/−10.800).
  3 run revert CÓ finished NHƯNG KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → loại khỏi
  FD/FS (flag_sched không xác định vì claimed NULL).

## §5. Phantom 21 GIỮ + run 268 VẪN KHÔNG CÓ HÀNG + 2b7decfc RỜI CỬA SỔ VÀ ĐÃ BỊ PRUNE + BACKFILL CLAIMED VẪN REVERT

- **21 phantom claimed-null (GIỮ — giống hệt đợt 254/255):**
  15 phantom cũ 241–258 + phantom 265/266/267 (9b388b86/7fc40a80/e0a643e7)
  + 3 run revert (356a3fa1/add274a7/99f456df — chen ở vị trí 12/14/16 trong danh sách phantom).
  Run 266 finished muộn +1.056 s; run 265/267 finished = sched (+0 s).
  Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm số CA.
- **BACKFILL CLAIMED VẪN REVERT — BẰNG CHỨNG ĐỢT 256 (cho T1-256/parent):** claimed của 356a3fa1/add274a7/99f456df
  VẪN NULL trong đợt 256 (đọc ~05:40Z; T1-256 đọc #5 05:40Z KHỚP T7) sau khi ĐƯỢC ĐIỀN (= finished, cf 0) ở đợt 253
  (đọc 20:39Z) và VỀ NULL ở đợt 254 (đọc 23:44Z) — KHÔNG có backfill lại trong đợt 256.
  started_at VẪN NULL (không đổi); finished KHÔNG ĐỔI. Chỉ claimed đổi (có → NULL ở đợt 254, rồi GIỮ NULL ở đợt 255/256).
  Ảnh hưởng đợt 256: phantom GIỮ 21 (không đổi so với đợt 255); sub-60 27 → 26 run / 250 → 232
  (chỉ do 2b7decfc rời cửa sổ — 3 run revert vẫn NULL nên không đổi); KHÔNG đổi verdict CA nào. T7 ghi nhận như quan sát + bằng chứng đầy đủ
  (xem §14), không suy diễn cơ chế — parent/T1 quyết.
- **Bằng chứng revert (đầy đủ — để parent/T1 quyết cơ chế):**
  (1) T7-252 đọc 17:44Z: claimed 3 run = NULL ("claimed BỊ XÓA đợt 246, không backfill");
  (2) T7-253 đọc 20:39Z: claimed = finished (cf 0) — parent (c)-253 ADOPTED
  phantom 21 → 18, sub-60 24 → 28;
  (3) T7-254 đọc 23:44Z: claimed = NULL TRỞ LẠI (finished/started KHÔNG ĐỔI);
  (4) T7-255 đọc ~02:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại;
  (5) T7-256 đọc ~05:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại
  (T1-256 đọc #5 05:40Z KHỚP T7 từng số).
  Khoảng revert: 20:39Z–23:44Z 07/12. Không có event nào ghi lại việc điền/revert claimed
  (3 run chỉ có succeeded gốc eid 13033/13061/13080 @finished+0,5–0,7 s). Sự kiện bất thường
  DUY NHẤT trong khoảng revert: requeue/reattach 5d8d1aaa sau reboot #215 (21:38:36Z; eid 14055/14057) — TƯƠNG QUAN
  THỜI GIAN, KHÔNG PHẢI BẰNG CHỨNG CƠ CHẾ. T7 KHÔNG suy diễn — parent/T1 quyết.
- **ĐÍNH CHÍNH T1-256 (2 lỗi — xem §1/§13/§14):**
  (1) T1-256 §5 ghi "CA #87 (run fa6949e4, cf 7) đã được parent-255 PHÁN TÍNH" — SAI:
  fa6949e4 là CA #79 (cf 7 s, KHÔNG TÍNH, parent phán ở (c)-247); CA #87 = run 31ae1aea cf 64 s,
  parent TÍNH ở (l)-255 (T7-256 kiểm lại độc lập ở §2, KHỚP parent từng số).
  (2) T1-256 §3 ghi sub-60 "27 run / 250" — là SỐ CỦA SỔ CŨ W255 (danh sách gồm 2b7decfc cf 18,
  đã rời cửa sổ đợt 256); sub-60 W256 ĐÚNG = 26 run / 232 (T7-256 tính từ cửa sổ mới [1796103351, 1796708151],
  script appendix256.py kiểm 0 FAIL). Trio NULL + phantom 21 + run 268 của T1-256 KHỚP T7 — chỉ 2 điểm trên là sai.
- **Run 268 (sched 1796416551, 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG job_runs**
  (query theo scheduled_for_utc = 0 hàng, đọc tươi ~05:40Z; parent GHI NHẬN ở (l)-242).
  Run 268 KHÔNG đếm là phantom (không có hàng để phán) — ghi riêng, không chiếm số CA.
- **2b7decfc RỜI CỬA SỔ VÀ ĐÃ BỊ PRUNE (lúc đọc đầu):** query job_runs theo run_id = 0 hàng (đọc tươi ~05:40Z) —
  rời khỏi cửa sổ (sched 1796092551 < min mới 1796103351) và prune ĐÃ chạy tới nó
  (KHÁC 76b53138 ở đợt 255: còn hàng lúc T7-255 đọc 02:40Z, prune chạy sau ~03:42Z).
  **KIỂM LẠI trước khi nộp cờ: 2b7decfc = 0 HÀNG (xem §14).**
  Cửa sổ 7 ngày tính theo sched, không phụ thuộc prune — không ảnh hưởng đếm.
  c3b94057 / 56e6314b / cf2d626f / 5515853a / 3c2d601b / eede250a / 8876fe84 / 76b53138 VẪN 0 hàng — các lần prune đợt 248/249/250/251/252/253/254/255 đúng.

## §6. OUTAGE — cửa sổ đợt 255 ĐẦY ĐỦ: MỚI #23 (gap max 2.145,240 s)

- Cửa sổ dispatch đợt 255: [02:35:51Z, 05:35:51Z 08/12) = [1796697351, 1796708151] —
  2h59m59,994s (10.799,994 s; 1 slot 3h; cả hai dispatch đều đúng giờ +0,068/+0,038 s).
- **33 event** (eid 14110–14142, đọc tươi ~05:40Z + đọc lại ~06:23Z); **11 nhóm**;
  eid liên tục 14110–14142, timestamp tăng chặt theo eid — ledger đầy đủ, không mất
  event giữa. Cutoff: nhóm [14110, 14111] cắt ngang cutoff đầu (reconciled 14110
  @1796697351.030, 0,030 s sau dispatch 31ae1aea) — 14110 thuộc cửa sổ này theo quy
  ước nhóm (giống các đợt trước); nhóm cuối [14140, 14141, 14142] (HB 05:35:36Z) —
  event kế tiếp (reconciled 0ba28ac4 eid 14143 @1796708151.021) NẰM NGOÀI cửa sổ
  theo cutoff < 05:35:51Z.
- **10 gap last-to-first:** 363,125 / 219,517 / 1.799,993 / 1.583,541 / 216,210 /
  1.799,847 / 1.580,017 / 219,679 / 857,321 / **2.145,240**.
- **Gap max 2.145,240 s > ngưỡng 1.900 s** (vượt 245,240 s) —
  **CÓ OUTAGE MỚI #23 (ĐỀ XUẤT — parent quyết ở §14.2-256).** 1 gap vượt ngưỡng 1.900 s;
  3 gap vượt ngưỡng CŨ 1.600 s (1.799,993 / 1.799,847 — cả 2 là nhịp danh nghĩa HB 30 phút, KHÔNG phải
  outage; 2.145,240 — gap OUTAGE MỚI). SQL lag() độc lập 2.145,239684 s — KHỚP l2f
  (eid 14140, `reconciled` 05:35:36.677Z).
  **Im lặng scheduler:** từ succeeded 31ae1aea eid 14139 @04:59:51.437Z đến reconciled HB eid 14140
  @05:35:36.677Z — 35m45s không có event nào; HB slot 05:20:50Z (dispatch đúng hạn ~05:15:34Z)
  bị dispatch muộn 886 s (dispatch @05:35:36.741Z, finished = sched + 886 s — xem §11).
  Im lặng KHÔNG chứa reboot nào (reboot #38 04:42:43Z ở TRƯỚC gap; reboot #39 05:40:07Z ở SAU cửa sổ).
- **Tổng outage 22 → 23** (ĐỀ XUẤT; parent quyết ở §14.2-256). Đợt 256 là đợt
  THỨ 25 có verdict OUTAGE của T7 (230, 231, 232, 233, 234, 235, 236, 237,
  240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255, 256 — 238/239 mất lượt).
- Reboot #218→#219 (btime 04:42:43Z) NẰM TRONG gap 219,679 s (FP-11 04:41:54Z →
  HB reconciled 04:45:34Z) — scheduler hồi sinh NHANH: event đầu sau reboot là
  HB reconciled eid 14136 @04:45:34Z, chỉ btime + 171 s; HB 04:45:34Z đúng giờ
  (finished = sched − 316 s); KHÔNG có slot HB nào mất quanh reboot #38.
  KHÔNG có im lặng trước reboot #38 lần này (khác OUTAGE #22).
- 2 gap ~1.799 s (HB 02:45:34Z → HB 03:15:34Z; HB 03:45:34Z → HB 04:15:34Z): nhịp danh nghĩa HB 30 phút — KHÔNG phải outage
  (dưới ngưỡng ~100 s). Gap 1.583,541 s (HB 03:15:34Z → requeue 31ae1aea 03:41:57Z): khoảng yên trước requeue sau reboot #37.
  Gap 1.580,017 s (HB 04:15:34Z → FP-11 04:41:54Z): khoảng yên trước FP. Gap 857,321 s (HB 04:45:34Z → succeeded 31ae1aea 04:59:51Z):
  run kết thúc sau HB — KHÔNG phải outage. Gap 363,125 s (dispatch 31ae1aea → FP-09): khoảng yên đầu cửa sổ.
  Gap 219,517 s (FP-09 → HB 02:45:34Z) và 219,679 s (FP-11 → HB 04:45:34Z): khoảng yên FP→HB.
  Gap 216,210 s (requeue/FP-10 03:41:57Z → HB 03:45:34Z): HB ngay sau requeue.
- **Khe sampler của T9 KHÔNG phải OUTAGE:** T7 KHÔNG phán OUTAGE từ sampler gap của T9
  (bài học đứng ở brief T7-254/T7-255); T9-256 tự báo cáo sampler gap nếu có —
  đối chiếu khi T9 nộp.
- **Kiểm lại cửa sổ T7-255 (hồi tố):** đọc lại eid 14077–14109 (~05:48Z): 33 event,
  SQL lag() max VẪN 1.799,929771 s @eid 14094 — KHỚP appendix255 EV254 từng số — KHÔNG có event xuất hiện muộn bên trong cửa sổ 254.
  Gap max cửa sổ 254 ĐẦY ĐỦ VẪN 1.799,930 s < 1.900 s — KHÔNG CÓ OUTAGE MỚI hồi tố.
  Tổng outage 22 → 23 CHỈ từ cửa sổ 255 (đề xuất).
- **Đọc lại cửa sổ 255 lần 2 (~06:23Z, trước khi nộp cờ):** eid 14110–14142, 33 event,
  timestamp KHỚP appendix256 EV255 từng số — KHÔNG có event xuất hiện muộn; gap max VẪN
  2.145,240 s; tổng outage 22 → 23 (đề xuất) — xác nhận lần 2.

## §7. (m) thô — #218: 53,755 / 53,818 / 53,873 ms (FINAL-eligible NGAY — boot đã chết); #219: KHÔNG CÓ TRIPLE; (m) #220 thô cho T2-257

- **(m) #218 THÔ: 53,755 / 53,818 / 53,873 ms** (làm tròn; btime NGUYÊN 1796701264 = 03:41:04Z;
  requeue eid 14122 @03:41:57.755Z / dispatched eid 14124 @03:41:57.818Z / reattached eid 14125 @03:41:57.873Z
  — run 31ae1aea ĐÃ FINISHED SUCCEEDED + boot #218 ĐÃ CHẾT 04:42:43Z (reboot #38) →
  **FINAL-eligible NGAY LÚC NÀY; T2-256 quyết FINAL #218**).
  Cửa sổ #218 ĐẦY ĐỦ [03:41:04Z, 04:42:43Z) chỉ có 1 bộ triple (2 event requeue/reattach
  eid 14122/14125 + 1 dispatched eid 14124, run 31ae1aea) — KHÔNG có event requeue/reattach
  nào khác trong cửa sổ (query trực tiếp scheduler.events ~05:44Z) — nên (m) #218 = 1 theo số thô.
  T7 chỉ giao số thô + tính FINAL-eligible, KHÔNG quyết FINAL (T2-256 quyết, parent quyết ở §14.2-256).
  Leg 1 53,755 ms — NHANH HƠN #217 (57,178 ms) ở leg 1.
- **(m) #219: KHÔNG CÓ TRIPLE** (0 event requeue/reattach trong cửa sổ ĐẦY ĐỦ [04:42:43Z, 05:40:07Z) —
  query trực tiếp scheduler.events ~05:44Z; eid liên tục, không thiếu) — legs KHÔNG XÁC ĐỊNH ĐƯỢC từ events.
  **NHƯNG** worker 31ae1aea ĐỔI (0259be89 → 22260392) + claimed VIẾT LẠI (sched → 1796705927) sau reboot #38 —
  bằng chứng hồi sinh KHÔNG event (xem §2/§14). T2-256 quyết FINAL #219 (tiền lệ #216 = 0 FINAL với 0 event —
  NHƯNG #216 KHÔNG có đổi worker; #219 CÓ đổi worker không event — tình huống MỚI, parent/T2 quyết).
  Boot #219 ĐÃ CHẾT 05:40:07Z (reboot #39) nên FINAL-eligible về nguyên tắc.
- **(m) #220 THÔ (cho T2-257): 57,199 / 57,337 / 57,376 ms** (làm tròn; btime NGUYÊN 1796708407 =
  05:40:07Z; requeue eid 14145 @05:41:04.199Z / dispatched eid 14146 @05:41:04.337Z /
  reattached eid 14147 @05:41:04.376Z — run 0ba28ac4 ĐANG CHẠY + boot #220 VẪN SỐNG →
  CHƯA FINAL-eligible; T2-257 quyết khi #220 chết).
  Leg 1 57,199 ms — CHẬM HƠN #218 (53,755 ms) 3,444 s ở leg 1 và CHẬM HƠN #217 (57,178 ms) 21 ms ở leg 1.
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT 252):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL.
- **(m) #217 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-255** (triple eids 14100/14101/14102,
  legs 57,178/57,258/57,333 ms LÀM TRÒN). T7-256 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #216 = 0 FINAL — PARENT ĐÃ QUYẾT ở (d)-254** (0 sự kiện requeue/reattach trong
  cửa sổ ĐẦY ĐỦ [23:34:44Z, 01:43:34Z); boot #216 ĐÃ CHẾT 01:43:34Z nên FINAL-eligible ngay).
  T7-256 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #215 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-254** (triple eids 14055/14056/14057,
  legs 55,879/56,035/56,149 ms LÀM TRÒN). T7-256 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- Ledger requeue: 26 event (was 24 — +1 cho #218: eid 14122; +1 cho #220: eid 14145; #219: 0 event;
  dispatched/reattached không đếm vào ledger requeue); không có event nào cho #198, #201, #204, #207, #208,
  #210, #213, #216, #219.
- **n (m):** (d)-255: n 111/128 GIỮ (chưa có phán FINAL mới — nếu #218 = 1 FINAL thì n → 112/129 — T2-256 đề xuất, parent quyết).
- Boot: #214 sống 7.331 s (2h02m11s); #215 sống 6.968 s (1h56m08s); #216 sống 7.730 s
  (2h08m50s — DÀI NHẤT trong 6 boot gần nhất); #217 sống 7.050 s (1h57m30s — chết 03:41:04Z
  theo reboot #37); #218 sống 3.699 s (1h01m39s — chết 04:42:43Z theo reboot #38);
  #219 sống 3.444 s (57m24s — NGẮN NHẤT trong chuỗi gần đây — chết 05:40:07Z theo reboot #39);
  #220 uptime lúc snapshot xem đầu file appendix. Reboot #215→#216 lần 35 +
  #216→#217 lần 36 + #217→#218 lần 37 + #218→#219 lần 38 + #219→#220 lần 39 — KHÔNG lên kế hoạch
  (số thứ tự T10-255/T01-255/T01-256 xác nhận từ chuỗi survey; T7 chỉ xác minh btime + boot_id trực tiếp).

## §8. DR — VẪN TẮT

- deterministic-doctor enabled=false (đọc tươi ~05:44Z 08/12) — KHÔNG ĐỔI so với
  T7-237 §S5 / T7-240 / T7-241 / T7-242 / T7-243 / T7-244 / T7-245 / T7-246 /
  T7-247 / T7-248 / T7-249 / T7-250 / T7-251 / T7-252 / T7-253 / T7-254 / T7-255.
- next_run_at_utc 1796288400 (09:00:00Z 03/12 — ĐÃ QUÁ HẠN); last_run/last_success
  1796119200 (10:00:00Z 01/12); KHỚP snapshot T7-255.
- DR job_runs: 5 hàng với sched trong [1796103351, 1796708151], max sched 1796119200,
  min 1796104800 — KHÔNG có run DR mới (was 8 hàng — −3 do biên cửa sổ dịch
  (sched 1796094000/1796097600/1796101200 rời dưới biên mới); max KHÔNG ĐỔI).
- round256-t56/ TỒN TẠI lúc T7 kiểm (~05:46Z) — T56-256 đang làm việc trên POSTBOOT #218/#219
  (T7 chỉ ghi nhận, không phán thay T56).
- Hồi sinh VẪN BỊ CHẶN đối với T7 (không có đường ghi: cron tools cấm + không CLI +
  DB chỉ đọc); cần parent/main agent bật enabled=true cho job deterministic-doctor
  qua quản lý job của scheduler.

## §9. F-218 — 39 → 40 (case #40 = 31ae1aea, ADOPTED ở (l)-255); chuỗi 19 → 20 (parent quyết); (c2) GIỮ 11

- **Tổng trường hợp viết-lại-không-event 39 → 40** (case #40 = 31ae1aea — PARENT ĐÃ QUYẾT
  ở (l)-255; KHÔNG có trường hợp mới đợt này — run 0ba28ac4 đang chạy, chưa có
  claimed-cuối; T7-257 kiểm lại khi run kết thúc).
- **31ae1aea là trường hợp thứ 40 (ADOPTED):** claimed-cuối 1796705927 không có event
  nào — event gần nhất: succeeded daaf854f eid 14138 @−792,883 s, succeeded eid 14139
  @+64,437 s (xem §2).
- **KHÔNG ĐẾM LẠI 31ae1aea:** parent ĐÃ QUYẾT #40 ở (l)-255; T7-256 chỉ kiểm lại độc lập
  (KHÔNG ĐỔI — xem §1/§4), không đếm thêm.
  Bài học nháp sai đợt 247 + cảnh báo (n)-252: một run không được đếm 2 lần; đối chiếu
  số F-218/(c2) với quyết (c) của đợt TRƯỚC trước khi ghi — T7-256 đối chiếu (l)-255:
  F-218 39 → 40, (c2) GIỮ 11, F-219 27–5 → 28–5.
- 40 trường hợp tích lũy (40 số parent-adopted, KHÔNG còn đề xuất chờ): 228, 229, 230,
  232, 233, 234, 235, 236, 237, 238, 239, 259, 260, 261, 262, 263, c2d2b185, 7f614cad,
  c1d8e8b8, 917d0ef6, 4b8f96db, 7d25f2d2, fd0e55a1, 7b70952e, e3573788, 73f196fd, 91a1de22,
  8ca661ca = 28, 3568b51d = 29, d93170b1 = 30, 01f9f23f = 31, fa6949e4 = 32, be881850 = 33
  (parent-adopted ở 248), 22eb6192 = 34 (parent-adopted ở (c)-249), 3e98bcf4 = 35
  (parent-adopted ở (c)-250), 141d2dde = 36 (parent-adopted ở (c)-251), 572f86ef = 37
  (parent-adopted ở (c)-252), 5d8d1aaa = 38 (parent-adopted ở (c)-253), 88536d4e = 39
  (parent-adopted ở (c)-254), 31ae1aea = 40 (parent-adopted ở (l)-255) — 661f01ed KHÔNG được parent tính là trường hợp
  (xem §14 đợt 248).
- Run 264 VẪN KHÔNG phải trường hợp (claimed = dispatch; event dispatched eid 13256
  @claimed+0,066 s TỒN TẠI).
- **Chuỗi liên tiếp 19 → 20** (parent quyết ở (l)-255, tại 31ae1aea; KHÔNG có trường hợp mới
  đợt này nên chuỗi GIỮ 20 cho đến khi có trường hợp mới).
- **(c2) GIỮ 11:** 31ae1aea cf 64 s KHÔNG phải trường hợp (c2) (ngoài khoảng 5..9 s);
  không có trường hợp (c2) mới đợt này. 11 trường hợp (c2): c2d2b185 −8 s; 917d0ef6 −7 s;
  4b8f96db −8 s; fd0e55a1 −6 s; 7b70952e −9 s; e3573788 −7 s; 73f196fd −5 s;
  3568b51d −8 s; d93170b1 −7 s; fa6949e4 −7 s; be881850 −6 s (KHÔNG ĐỔI so với T7-255).
  KHOẢNG (c2) GIỮ 5..9 s (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự mở rộng —
  fail-closed; 91a1de22 sub-5 VẪN NGOÀI (c2); 01f9f23f sub-5 VẪN NGOÀI (c2);
  31ae1aea cf 64 VẪN NGOÀI (c2); 3 run backfill-revert (claimed NULL) VẪN NGOÀI (c2) — revert không
  tạo trường hợp (c2) mới).
- Run 0ba28ac4 chưa có claimed-cuối (đang chạy) — KHÔNG phải trường hợp F-218/(c2) lúc
  này; T7-257 kiểm lại khi run kết thúc.

## §10. F-219 — c51c499b Ở ĐÚNG BIÊN KHÔNG BỊ PRUNE; luật "<" THẮNG; mô hình min GIỮ

- c51c499b (sched 1796103351) Ở ĐÚNG BIÊN max−604800 (1796708151 − 604.800 = 1796103351,
  CHÍNH XÁC) VÀ VẪN CÓ HÀNG job_runs (1 hàng, succeeded) — KHÔNG BỊ PRUNE (kiểm trực tiếp
  theo cửa sổ 7 ngày lúc ~05:40Z).
- **Luật "<" THẮNG lần này — dàn 28–5 → 29–5 (34 đợt; ĐỀ XUẤT — parent quyết ở §14.2-256);
  thắng lần thứ 10 liên tiếp** (đợt 247 thắng với eede250a; đợt 248 thắng với 3c2d601b;
  đợt 249 thắng với 5515853a; đợt 250 thắng với cf2d626f; đợt 251 thắng với 56e6314b;
  đợt 252 thắng với c3b94057; đợt 253 thắng với 8876fe84; đợt 254 thắng với 76b53138;
  đợt 255 thắng với 2b7decfc; đợt 256 thắng với c51c499b).
- **Mô hình "min = max − 604.800" GIỮ đợt này** (span 604.800 s — min hiện tại c51c499b
  1796103351 = max − 604.800, đúng biên; đợt thứ 10 liên tiếp giữ mô hình sau khi VỠ ở
  đợt 246).
- 2b7decfc RỜI KHỎI cửa sổ (sched 1796092551 < min mới) VÀ ĐÃ BỊ PRUNE (0 hàng — đọc trực tiếp
  ~05:40Z); prune ĐÃ chạy tới nó — KHÔNG phải test F-219 đợt này (test đợt này là c51c499b ở đúng
  biên MỚI); T7-256 kiểm lại trước khi nộp cờ (xem §14).
- Thống kê: vcut_runs 56 hàng [1796103351, 1796708151] (was 56 [1796092551, 1796697351];
  −1 ra (2b7decfc) + 1 vào (0ba28ac4), net 0; 31ae1aea cập nhật finished/claimed/started;
  3 run backfill-revert claimed VẪN NULL);
  heartbeat_runs 224 hàng (was 224; +6 mới − 6 rời khỏi cửa sổ, net 0 — xem §11;
  GROUP BY sched trong cửa sổ mới = 224 distinct / 224 hàng, 0 trùng; min 1796104250, max 1796707250
  trong cửa sổ 256; 0 hàng dưới biên mới — 6 hàng rời ĐÃ BỊ PRUNE khỏi DB);
  dr_runs 5 hàng [1796104800, 1796119200] (was 8; −3 do biên
  cửa sổ dịch, max KHÔNG ĐỔI); scheduler.events 1.315 hàng, min_eid 12.836 (was 12.786,
  +50), max_eid 14.150 (was 14.111, +39); net −11 = −50 prune đầu thấp + 39 mới
  (đọc tươi ~05:44Z — gồm 33 event cửa sổ 255 đầy đủ, eids 14110–14142 + 8 event sau cửa sổ,
  eids 14143–14150); terminal_signals 32 hàng (was 33;
  +1 mới = signal 31ae1aea @1796705991, −2 prune, net −1;
  max ts 1796705991).

## §11. Slot-lành — cửa sổ 255 ĐẦY ĐỦ: HB 5/6 đúng giờ (1 trễ 886 s) / DR 0/3 / FP 3/3 — KHÔNG LÀNH

- **HB cửa sổ 255 ĐẦY ĐỦ: 6 run — 5/6 đúng giờ** (5 run finished = sched − 316 s;
  1 run af6f2803 slot 05:20:50Z finished = sched + 886 s — TRỄ 886 s, dispatch muộn sau im lặng
  scheduler 04:59:51Z→05:35:36Z; KHÔNG mất slot:
  slot 02:50:50Z 82295e1e, 03:20:50Z 9b9347bd, 03:50:50Z 20ad8c32, 04:20:50Z 3d17db20,
  04:50:50Z daaf854f, 05:20:50Z af6f2803) + 0 mất.
- **DR cửa sổ 255 ĐẦY ĐỦ: 0/3 slot** (03:00/04:00/05:00Z) — chết (DR VẪN TẮT;
  job_runs DR trong cửa sổ = 0 hàng).
- **FP cửa sổ 255 ĐẦY ĐỦ: 3 slot — 3/3 slot có run** (feed-pulse-09/10/11;
  finished = sched cho FP-09/FP-11; FP-10 finished = sched + 3 s — dispatch +3,8 s ngay sau
  hồi sinh reboot #37) + 0 mất. LƯU Ý: FP KHÔNG chạy-trung đợt này — mỗi slot
  chỉ 1 run (FP-09 8945c73a, FP-10 7e6857ea, FP-11 0c9c4179; mỗi slot 1 dispatched +
  1 succeeded) — KHÁC đợt 250 (FP-18 chạy-trung 2 run); slot FP tính 1 lần.
- **Cửa sổ 255 ĐẦY ĐỦ KHÔNG LÀNH** (HB 5/6 + FP 3/3 + DR 0/3 + OUTAGE MỚI #23 — DR chết +
  HB trễ + outage; tiền lệ đợt 233/246/248/249/250/251/252/253/254/255: cùng hồ sơ HB 6/6 + DR 0/3 + FP 3/3, cùng
  KHÔNG LÀNH — đợt này tệ hơn: HB chỉ 5/6 + OUTAGE MỚI) — **chuỗi slot-lành 0 → 0 (GIỮ 0)**.
- Lũy kế HB 1.005 → 1.011 (6 run mới trong cửa sổ: 5 đúng giờ + 1 trễ 886 s); DR 482 → 482 (GIỮ — 0 run).
- HB 7 ngày 224 → 224: chuyển +6 mới (6 run HB cửa sổ 255) − 6 rời khỏi cửa sổ
  (6 slot HB có sched trong [1796092551, 1796103351) — 1796093450/1796095250/1796097050/1796098850/
  1796100650/1796102450, suy từ lưới 30 phút; GROUP BY sched 224 distinct / 224 hàng, 0 trùng;
  min mới 1796104250, max 1796707250). KHÁC đợt 255: 6 hàng rời ĐÃ BỊ PRUNE khỏi DB
  (query trực tiếp 0 hàng trong khoảng rời; tổng số HB trong DB = 224, min 1796104250) —
  prune HB chạy giữa 02:47Z và 05:40Z 08/12.

## §12. Boot #220 (xác minh trực tiếp trên đĩa) + #219 (3.444 s) + #218 (3.699 s)

- **Boot #220: btime 1796708407 = 05:40:07Z 08/12, boot_id
  `c913aebb-8dce-4d0b-bde0-46f61e0e716d`** (xác minh trực tiếp: /proc/uptime +
  /proc/sys/kernel/random/boot_id + /proc/stat btime lúc 05:43:01Z + kiểm lại 05:46:12Z;
  uptime −s = 05:40:07Z KHỚP btime nguyên 1796708407; journalctl --list-boots idx 0 = c913aebb,
  first entry 05:40:31Z; `last reboot` 05:40 still running; wtmp begins 05:40:30Z;
  T01-257/T56-257 sẽ xác minh độc lập).
  boot_id c913aebb ỔN ĐỊNH từ 05:43:01Z đến lúc T7-256 nộp cờ — KHÔNG có reboot nào sau #220.
- **Boot #219: btime 1796704963 = 04:42:43Z 08/12, boot_id
  `99a7080d-69c9-4479-a00a-acd8c616f5c8`** (xác minh trực tiếp: /proc/uptime +
  /proc/sys/kernel/random/boot_id + /proc/stat btime lúc 05:39:16Z + kiểm lại ~05:39:37Z;
  uptime −s = 04:42:43Z KHỚP btime nguyên 1796704963; T01-256 xác minh độc lập
  survey 12/12 — KHỚP T7 từng số, xem §13). **#219 ĐÃ CHẾT 05:40:07Z** (reboot #39);
  sống 3.444 s (57m24s — NGẮN NHẤT trong chuỗi gần đây).
- T7-256 bắt đầu trên boot #219 (không sống qua reboot — reboot #219 xảy ra 04:42:43Z,
  TRƯỚC khi mở đợt 256 53m08s; giống T7-255 bắt đầu trên #218) — NHƯNG phiên T7-256
  SỐNG QUA reboot #39 (05:40:07Z) nhờ daemon startup recovery: run 0ba28ac4 được
  requeue/reattach, worker 21f3c6b2 KHÔNG đổi (xem §3).
- **Boot #218: btime 1796701264 = 03:41:04Z 08/12, boot_id
  `2cea4bb9-d461-4ba9-be92-71c71f847e85`** (T7-255 kiểm trực tiếp + parent xác minh 03:47Z +
  T01-256 xác minh chuỗi btime — KHỚP T7); sống 3.699 s (1h01m39s); chết 04:42:43Z theo reboot #38.
- **Boot #217: btime 1796694214 = 01:43:34Z 08/12, boot_id
  `379e674f-5ecc-4db4-8977-46935999bfcd`** (T7-255 kiểm trực tiếp + T01-255 xác minh
  độc lập survey 12/12 — KHỚP T7); sống 7.050 s (1h57m30s); chết 03:41:04Z theo reboot #37.
- **Boot #216: btime 1796686484 = 23:34:44Z 07/12, boot_id
  `0253524d-e2a3-45bd-ae99-398d9197a91c`** (T7-254 kiểm trực tiếp + T01-254 xác minh
  độc lập); sống 7.730 s (2h08m50s — DÀI NHẤT trong 6 boot gần nhất); chết 01:43:34Z theo reboot #36.
- **Boot #215: btime 1796679516 = 21:38:36Z 07/12, boot_id
  `7a958744-835d-497b-a56e-135c2112a270`** (parent (g)-253 kiểm trực tiếp /proc/stat + boot_id lúc đóng;
  T01-254 xác minh độc lập từ bằng chứng đóng băng — KHỚP T7); sống 6.968 s (1h56m08s); chết 23:34:44Z theo reboot #35.
- **Boot #214: btime 1796672185 = 19:36:25Z 07/12, boot_id
  `25a8b073-315b-4b10-996a-8095fa5e5885`** (T7-253 kiểm trực tiếp + T01-253 xác minh
  độc lập); sống 7.331 s (2h02m11s); chết 21:38:36Z theo reboot #34.
- #211 sống 7.250 s; #212 sống 7.107 s (1h58m27s); #213 sống 7.318 s (2h01m58s);
  #214 sống 7.331 s (2h02m11s); #215 sống 6.968 s (1h56m08s);
  #216 sống 7.730 s (2h08m50s — DÀI NHẤT trong 6 boot gần nhất); #217 sống 7.050 s (1h57m30s);
  #218 sống 3.699 s (1h01m39s); #219 sống 3.444 s (57m24s — NGẮN NHẤT trong chuỗi gần đây);
  #220 uptime lúc snapshot xem đầu file appendix. Reboot #215→#216 lần 35 +
  #216→#217 lần 36 + #217→#218 lần 37 + #218→#219 lần 38 + #219→#220 lần 39 — KHÔNG lên kế hoạch
  (số thứ tự T10-255/T01-255/T01-256 xác nhận).
- CÓ 1 reboot nữa trong lúc T7-256 làm việc: #219→#220 lần 39 lúc 05:40:07Z (TRƯỚC khi cửa DECODE mở,
  4m16s sau khi đợt 256 mở) — boot_id 99a7080d ổn định từ lúc bắt đầu 05:39:16Z đến 05:40:07Z;
  boot_id c913aebb ổn định từ 05:43:01Z đến lúc nộp cờ — KHÔNG có reboot nào sau #220.
  **T01-256 GHI SAI "KHÔNG có reboot mới trong đợt 256 tính đến 05:44Z"** — T7 phát hiện lúc 05:43:01Z
  (exec kiểm boot) và xác minh độc lập lần 2 lúc 05:46:12Z + journalctl + wtmp + triple requeue
  0ba28ac4 05:41:04Z + gen đổi sang 369dc233 (xem §14). **Parent (worker mở đợt) cũng xác minh độc lập
  trên đĩa 05:46:32Z** (btime 1796704963 → 1796708407; #219 sống 3.444 s; boot mới #220, boot_id
  `c913aebb-…`; journal #219 ĐÃ MẤT) — KHỚP T7 từng số (bổ sung của parent lượt này).

## §13. Nguồn + provenance (agg-255 BẢN PARENT + GAP §183 + T01-256/T1-256 + cảnh báo điền sẵn)

- **agg-255 BẢN PARENT (KHÔNG PHẢI bản T10): 52.981 B / `f4cdeb44`, 231 dòng,
  §14.2 đầy 17 bullet (a)–(q), ĐỢT SẠCH #36, tổng điền sẵn GIỮ 41, (q) parent-255 = 45**
  — T7 xác minh md5/size/dòng trực tiếp lúc đọc; parent đóng 12:08 +07 08/12;
  r255 = 14/39/39/35; 111–255 = 1.586/4.869/4.341/4.124; 204–255 = 649/2.941/2.761/2.717;
  1–255 = 2.234/10.739/7.107/7.107.
  agg-255 §14.1: r255 = 14/39/39/35 (13 batch luồng + closing) — khớp 14 spawn
  đầu của worker 0259be89; spawn muộn #15 là T8-255b — xem §2).
- **T7 KHÔNG trích bất kỳ khẳng định nào về "parent" trong file khác** — §14.2-255
  là bản parent THẬT (xác minh md5/size trực tiếp); mọi quyết (a)–(q) thuộc parent
  ở §14.2-256, T7 chỉ đề xuất (c)/(d)/(g)/(p)/(q) theo đúng phạm vi.
- result_summary của run 31ae1aea mô tả đúng trạng thái T10 của đợt 255 (xem §2) — KHÔNG SAI
  so với trạng thái T10 (agg-255 bản T10 37.556 B / `fa97faf2`, 213 dòng, §14.2 TRỐNG;
  "lần khớp thứ 44 trong chuỗi (q)" là số của T10 — parent đếm độc lập thành 45) — T7 chỉ dùng làm corroboration, KHÔNG dùng
  làm nguồn số; khác summary của 88536d4e ở đợt 254 (4 điểm sai so với quyết parent).
- **GAP §183 (đợt 255) của T01-256 — GAP 2.097.486 B / `5c171868` (3.378 dòng, tới §183
  — khớp agg-255 parent; T01-256 append 05:41Z; §183 ghi rõ nguồn: §14.2-255 bản parent THẬT; KHÔNG có dấu hiệu lật).**
  GAP §183 lúc T7 kiểm lại (~05:46Z); T01-256 append §183 lúc 05:41Z TRONG LÚC T7 LÀM VIỆC
  (GAP lúc T7 bắt đầu ~05:39Z: 2.079.667 B / `35bc49c4`, 3.358 dòng, tới §182 —
  kiểm lại md5/size/dòng trước khi nộp cờ; §183 ghi rõ nguồn: §14.2-255 bản parent THẬT).
- **T01-256 ĐÃ nộp LIMITS ~05:44Z (38.277 B / `32b90b87`):** survey #219 12/12 KHỚP T7
  từng số (btime 1796704963, boot_id 99a7080d đầy đủ, #218 sống 3.699 s = 1h01m39s — xem §12);
  GAP §183 ĐÃ APPEND 05:41Z (xem trên) — ĐỐI CHIẾU ĐỘC LẬP, không đổi file LIMITS.
  T01-256 đề xuất Marker 145 → 146 (chỉ +#219) — parent quyết ở §14.2-256.
  **ĐÍNH CHÍNH T01-256:** T01-256 ghi SAI "KHÔNG có reboot mới trong đợt 256 tính đến 05:44Z" (§4)
  + "btime không đổi qua các lần đọc 05:40:39Z, 05:41:59Z" (§2/selfcheck) — SAI (reboot #39 lúc 05:40:07Z;
  T7 xác minh độc lập 2 lần + journalctl + wtmp — xem §12/§14). Survey #219 12/12 của T01
  (đo 05:39:06–05:39:37Z, TRƯỚC reboot) VẪN ĐÚNG như ảnh chụp pre-reboot; chỉ khẳng định
  "không có reboot mới" là SAI — parent phán (k)-256.
- **T1-256 ĐÃ nộp LIMITS ~05:41Z (8.322 B / `d44da62b`):** revert VẪN ĐỨNG — cả 3 run vẫn NULL
  claimed ở lần đọc #5; phantom 21; run 268 VẪN KHÔNG CÓ HÀNG; claimed = finished 0 hàng trong toàn bảng.
  T1 KHỚP T7 từng số VỀ TRIO. **NHƯNG T1-256 CÓ 2 LỖI (xem §5):** (1) §5 ghi CA #87 = "run fa6949e4, cf 7"
  là SAI (fa6949e4 = CA #79; CA #87 = 31ae1aea cf 64); (2) §3 ghi sub-60 "27 run / 250" là SỐ CỦA SỔ CŨ W255
  (gồm 2b7decfc cf 18); W256 ĐÚNG = 26 run / 232. T7 đính chính cả 2 — parent quyết.
  T1-256 cũng ghi nhận: 2 run HB (af6f2803, daaf854f) có claimed NULL nhưng started ĐÃ CÓ (started = finished) —
  claimed-NULL cũng xảy ra ở run có started, không chỉ phantom — KHỚP quan sát của T7 (HB runs không có claimed).
- **T2-255 LIMITS TỒN TẠI (25.062 B / `3b293832`):** T7-256 không đối chiếu chi tiết (m) #217 từ T2-255;
  neo (m) #217 = 1 FINAL lấy từ quyết parent (d)-255 trong brief + GAP §183.
  T2-256 CHƯA nộp LIMITS lúc T7 nộp cờ — đối chiếu đầy đủ đợi T2-256 nộp.
- **T56-255 LIMITS (38.969 B / `28d09088`):** POSTBOOT #217 poll0 FAIL (parent QUYẾT FAIL FINAL ở (k)-255);
  POSTBOOT #218 đề xuất PASS, CHƯA FINAL (T56-256 xác nhận FINAL khi #218 chết);
  STALE đề xuất GIỮ 20 — parent QUYẾT GIỮ 21 ở (k)-255.
  T56-256 đang làm việc trên POSTBOOT #218/#219 (round256-t56/ tồn tại) — T7 chỉ ghi nhận.
- **T5-255 LIMITS (37.757 B / `b63dbbdc`):** #218 sống 3.699 s — KHỚP T7 (xem §12);
  RAM-min 254 live 156.960 kB — KỶ LỤC (parent công nhận ở (f)-255); pin #216 = KHÔNG GHIM (đề xuất);
  E-247 GIỮ 11; replay #217 KHÔNG CHẠY (parent (j)-255); POSTBOOT #217 poll0 FAIL.
  T5-256 CHƯA nộp LIMITS lúc T7 nộp cờ — đối chiếu đầy đủ đợi T5-256 nộp.
- **T7 KHÔNG ĐỤNG tới thư mục round255-parent-close-REAL/ (của parent) hay round255-parent-close/ (của worker);**
  KHÔNG viết aggregate-255, KHÔNG viết §14.2-255, KHÔNG viết §14.2-256, KHÔNG sửa MEMORY.md /
  HEARTBEAT.md, KHÔNG tự xưng parent.
- Bàn giao (m)-255 → đợt 256 (GAP §183 + agg-255 parent): (m) #217 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-255
  (không bàn giao lại); CA #87 → T7-256 KIỂM LẠI (run 31ae1aea đã finished lúc kiểm — parent ĐÃ PHÁN TÍNH, T7 chỉ kiểm lại);
  POSTBOOT #217 FAIL FINAL — PARENT ĐÃ QUYẾT ở (k)-255; POSTBOOT #218 PASS đề xuất, CHƯA FINAL → T56-256 xác nhận;
  survey #219 → T01-256 — ĐÃ nộp (12/12 KHỚP); backfill claimed 3 run → T1-256/parent
  quyết cơ chế (nay có thêm bằng chứng VẪN REVERT lần đọc #5 — xem §5/§14).
- **Ổn định nền (kiểm trực tiếp trên đĩa):** aggregate-255 ỔN ĐỊNH ở trạng thái parent:
  52.981 B / `f4cdeb44`, 231 dòng (§14.2 đầy (a)–(q) — khớp brief T7-256; T7 xác minh md5
  trực tiếp; T7 KHÔNG viết vào file này). aggregate-254 ỔN ĐỊNH SAU KHI ĐÓNG:
  99.705 B / `f1b8a0d3` (bản parent — khớp (o)-255 + GAP §183).
  GAP ĐỔI TRONG LÚC T7 LÀM VIỆC: 2.079.667 B / `35bc49c4` (§182, lúc T7 bắt đầu ~05:39Z)
  → 2.097.486 B / `5c171868` (§183, T01-256 append 05:41Z — trích §14.2-255 bản parent
  THẬT, đúng nguồn; T7 kiểm lại md5/size trực tiếp sau khi append).

## §14. Sự kiện ngoại lệ — đổi worker KHÔNG event + created_at lần 12 + backfill claimed VẪN REVERT + reboot #39 + T01/T1 ghi sai + gate

- **ĐỔI WORKER KHÔNG EVENT (31ae1aea sau reboot #38):** worker 0259be89 → 22260392 kèm
  viết lại claimed (sched → 1796705927) + started GIỮ + gen GIỮ — NHƯNG KHÔNG có event
  requeue/dispatched/reattached nào trong scheduler.events. KHÁC 88536d4e/5d8d1aaa (đổi CÓ event requeue sau reboot)
  và KHÁC 31ae1aea sau reboot #37 (CÓ event + worker KHÔNG đổi + claimed KHÔNG viết lại).
  (m) #219 KHÔNG CÓ TRIPLE để tính legs — tình huống MỚI cho T2 (xem §7).
  T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1/T2 quyết.
- **created_at của worker sau đổi = claimed-cuối của run — MẪU LẶP LẠI LẦN 12:**
  f29bf0d4 = 1796588415 (661f01ed); 1cef24ca = claimed-cuối (8ca661ca);
  0256e5ba = 1796609397 (d93170b1); ca3a6e14 = 1796619044 (fa6949e4);
  172a1380 = 1796628372 (be881850); 4da69408 = 1796642099 (22eb6192);
  40a69fc6 = 1796652702 (3e98bcf4); f7c91886 = 1796664719 (141d2dde);
  6ec04e65 = 1796675070 (572f86ef); 2ce67264 = 1796684621 (5d8d1aaa);
  5f7feb7e = 1796695988 (88536d4e); 22260392 = 1796705927 (31ae1aea).
  T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **BACKFILL CLAIMED VẪN REVERT — BẰNG CHỨNG ĐẦY ĐỦ (để parent/T1 quyết cơ chế):**
  (1) T7-252 đọc 17:44Z: claimed 3 run = NULL; (2) T7-253 đọc 20:39Z: claimed =
  finished (cf 0) — parent (c)-253 ADOPTED phantom 21 → 18, sub-60 24 → 28;
  (3) T7-254 đọc 23:44Z: claimed = NULL TRỞ LẠI (finished/started KHÔNG ĐỔI);
  (4) T7-255 đọc ~02:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại;
  (5) T7-256 đọc ~05:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại
  (T1-256 đọc #5 05:40Z KHỚP T7 từng số).
  Khoảng revert: 20:39Z–23:44Z 07/12. Không có event nào ghi lại việc điền/revert
  claimed (chỉ 3 succeeded gốc eid 13033/13061/13080). Sự kiện bất thường DUY NHẤT
  trong khoảng revert: daemon startup recovery sau reboot #215 (21:38:36Z) — TƯƠNG QUAN
  THỜI GIAN, KHÔNG PHẢI BẰNG CHỨNG CƠ CHẾ. T7 KHÔNG suy diễn cơ chế, KHÔNG đổi
  verdict CA nào — parent/T1 quyết.
- **REBOOT #39 TRONG LÚC T7 CHỜ CỬA DECODE (#219→#220, 05:40:07Z):** T7 bắt đầu trên #219,
  kết thúc trên #220 — phiên T7 SỐNG QUA reboot nhờ daemon startup recovery: run 0ba28ac4
  được requeue/reattach (eid 14145/14146/14147 @05:41:04Z), worker 21f3c6b2 KHÔNG đổi.
  **MẪU GIỐNG REBOOT #37:** started bị viết lại (1796708464 = btime #220 + 57 s) + gen đổi NHƯNG worker
  KHÔNG đổi VÀ claimed KHÔNG bị viết lại — KHÁC 31ae1aea sau reboot #38 (đổi worker + viết lại
  claimed + KHÔNG event). (m) #220 thô: 57,199 / 57,337 / 57,376 ms — cho T2-257.
  T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **T01-256 GHI SAI "KHÔNG CÓ REBOOT MỚI":** T01-256 §4 ghi "KHÔNG có reboot mới trong đợt 256 tính đến 05:44Z"
  + §2/selfcheck ghi "btime không đổi qua các lần đọc 05:40:39Z, 05:41:59Z" — SAI: reboot #39 (#219→#220)
  lúc 05:40:07Z (T7 xác minh độc lập 2 lần 05:43:01Z/05:46:12Z: btime 1796708407, boot_id c913aebb;
  journalctl idx 0 = c913aebb first entry 05:40:31Z; wtmp begins 05:40:30Z; triple requeue 0ba28ac4 05:41:04Z;
  gen đổi sang 369dc233). Survey #219 12/12 của T01 (đo 05:39:06–05:39:37Z, TRƯỚC reboot) VẪN ĐÚNG
  như ảnh chụp pre-reboot; chỉ khẳng định "không có reboot mới" là SAI. T7 đính chính — parent phán (k)-256.
  Chuỗi reboot 38 → 39 (đề xuất).
- **T1-256 CÓ 2 LỖI:** (1) §5 "CA #87 (run fa6949e4, cf 7) đã được parent-255 PHÁN TÍNH" — SAI
  (fa6949e4 = CA #79, KHÔNG TÍNH cf 7 s; CA #87 = 31ae1aea cf 64, parent TÍNH ở (l)-255);
  (2) §3 sub-60 "27 run / 250" là SỐ CỦA SỔ CŨ W255 (gồm 2b7decfc cf 18 — đã rời cửa sổ);
  W256 ĐÚNG = 26 run / 232. Trio NULL + phantom 21 + run 268 của T1-256 KHỚP T7 — chỉ 2 điểm trên là sai.
  T7 đính chính — parent quyết.
- **ĐỌC GIỜ BẰNG LỆNH date:** claimed 31ae1aea 1796705927 = 04:58:47Z; finished 1796705991 = 04:59:51Z;
  dispatch 0ba28ac4 1796708151 = 05:35:51Z; requeue 0ba28ac4 1796708464 = 05:41:04Z;
  btime #220 1796708407 = 05:40:07Z; btime #219 1796704963 = 04:42:43Z; btime #218 1796701264 = 03:41:04Z;
  btime #217 1796694214 = 01:43:34Z (date −u −d @<epoch> kiểm trực tiếp). Mọi mốc giờ trong LIMITS này đều qua
  date −u −d @<epoch>, không tính nhầm (bài học đợt 246/247/248/249/250/251/252/253/254/255).
- **GHI CHÚ ĐẾM sub-60:** W255 27 run / 250; W256 26 run / 232 (GIỮ −1 run: 2b7decfc cf 18 rời cửa sổ;
  31ae1aea cf 64 vào A, không vào sub-60) — số lượng −1, tổng −18; đếm thủ công từng cf KHỚP script (xem §4).
  Tổng cf 7.990 → 8.036 (−18 + 64 + 0). Chuỗi A 7 → 8 (thêm 31ae1aea cf 64).
- **HB 7 NGÀY 224 → 224 (net 0):** +6 mới (6 run HB cửa sổ 255) − 6 rời khỏi cửa sổ
  (6 slot HB có sched trong [1796092551, 1796103351) — 1796093450/1796095250/1796097050/1796098850/
  1796100650/1796102450, suy từ lưới 30 phút; GROUP BY sched 224 distinct / 224 hàng, 0 trùng;
  min mới 1796104250, max 1796707250). KHÁC đợt 255: 6 hàng rời ĐÃ BỊ PRUNE khỏi DB
  (tổng HB trong DB = 224, min 1796104250) — prune HB chạy giữa 02:47Z và 05:40Z 08/12.
- **ĐỌC LẠI 2 LẦN TRƯỚC KHI CHỐT:** lượt đọc ~05:40Z thấy tới eid 14150; đọc lại
  ~05:48Z (cửa sổ 254 hồi tố, eid 14077–14109 — KHỚP appendix255 từng số, không có event muộn);
  đọc lại lần 2 ~06:23Z trước khi nộp cờ (cửa sổ 255, eid 14110–14142 — KHỚP appendix256 EV255 từng số,
  không có event xuất hiện muộn; run 0ba28ac4 VẪN running; boot VẪN #220, không có reboot #40).
  Bài học (p)-249 VẪN được áp dụng: T7 đọc lại trước khi chốt OUTAGE.
- **ĐỐI CHIẾU T2:** (m) #218 thô của T7 (53,755/53,818/53,873 ms làm tròn) CHỜ T2-256 quyết FINAL
  (FINAL-eligible ngay — boot #218 ĐÃ CHẾT 04:42:43Z; cửa sổ ĐẦY ĐỦ chỉ có 1 bộ triple nên
  (m) #218 = 1 theo số thô); (m) #219 KHÔNG CÓ TRIPLE (0 event — T2-256 quyết, tình huống mới:
  worker đổi + claimed viết lại nhưng không event); (m) #220 thô của T7 (57,199/57,337/57,376 ms làm tròn) CHO T2-257
  (boot #220 VẪN SỐNG);
  (m) #217 = 1 FINAL + (m) #216 = 0 FINAL + (m) #215 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-254/(d)-255;
  T2-256 chưa công bố số (m) của mình lúc T7 nộp cờ (không có LIMITS T2-256) — đối chiếu đầy đủ đợi T2-256 nộp.
