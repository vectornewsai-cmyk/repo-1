# PHASE9 ROUND 243 — T7 LIMITS (CA / OUTAGE / (m)-thô / DR-theo-dõi)

Đợt 243 — đợt thứ 51 thực chạy theo hướng mới (Editing Core — nested clips phase 3 follow-up).
Mở lượt cron 12:35 +07 06/12/2026 (run 73f196fd) trên boot #195.
Boot hiện tại #196 (btime 1796536148 = 05:49:08Z 06/12, boot_id `a8b69959-…` — T7 xác minh
trực tiếp từ /proc/stat + /proc/sys/kernel/random/boot_id; reboot #195→#196 XẢY RA GIỮA LÚC
T7 làm việc, lần thứ 15 liên tiếp không lên kế hoạch).
Nguồn: muse.db đọc tươi 05:42Z – 06:07Z 06/12/2026 (job_runs / events / jobs / terminal_signals /
subagent_spawns).
Phương pháp kế thừa appendix242.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round243-t7/appendix243.py`
(176 check, 0 FAIL) + `appendix243.txt`.

## §1. Verdict — CA #74 KHÔNG TÍNH (đề xuất, NHẠY); KHÔNG CÓ OUTAGE MỚI

- **CA #74 KHÔNG TÍNH (đề xuất — T7-243).** Run e3573788 SUCCEEDED, cf-cuối
  **7 s < 60** (finished 1796535088 = 05:31:28Z, 263 s TRƯỚC budget-end 05:35:51Z;
  claimed-cuối 1796535081). **NHẠY** — không viết-lại thì
  cf = 10.537 s (dispatch) / 6.859 s (requeue #195) → TÍNH;
  chuỗi verdict nhạy **7 → 8 (dài nhất từ trước đến nay)**. Họ CA **GIỮ 53 = 29S/16T/8F**.
  SUCCEEDED chain **4 → 5**. **claimed = finished − 7 s — THUỘC mẫu (c2) 5..9 s MỚI**
  (parent MỞ RỘNG (c2) ở (c)-242; trường hợp (c2) thứ 6). **ĐÍNH CHÍNH BRIEF:**
  brief T7-243 ghi "finished 1796523956 / claimed 1796523947 / cf 9 s" cho CA #74 —
  ĐÓ LÀ SỐ CỦA CA #73 (run 7b70952e), KHÔNG PHẢI của e3573788; T7 kiểm lại độc lập
  trên muse.db được số đúng (finished 1796535088 / claimed 1796535081 / cf 7 s).
  Parent follow-up cũng kiểm độc lập và xác nhận cf 7 s. Parent quyết ở §14.2-243.
- **CA #75 = run 73f196fd (run này) — CHƯA PHÁN** (đang chạy; đã requeue #196;
  T7-244 phán khi run kết thúc).
- **OUTAGE: KHÔNG CÓ MỚI trong cả 2 cửa sổ.** Cửa sổ đợt 242 ĐẦY ĐỦ: gap max
  1.799,979 s; cửa sổ đợt 243 SƠ BỘ (snapshot 05:54Z): gap max 362,998 s.
  Tổng outage **GIỮ 19**. **Reboot #194→#195 (03:36:19Z) KHÔNG phải outage
  scheduler** — gap sự kiện quanh reboot chỉ 1.294,963 s; requeue +50,464 s;
  không mất slot HB/FP nào. **Reboot #195→#196 (05:49:08Z, GIỮA ĐỢT 243)
  KHÔNG phải outage** — gap sự kiện quanh reboot chỉ 264,362 s; requeue +50,529 s;
  không mất slot nào tới lúc snapshot. Slot-lành KHÔNG LÀNH cả 2 cửa sổ (DR 0/3 + 0/0;
  chuỗi 0 → 0). Lũy kế HB 916 → 922 → 923, DR 482 → 482.
- **(m) thô:** #195 **50,464 / 50,531 / 50,583 ms** (MỚI — FINAL-eligible, run đã finished;
  parent-242 (n)(19) tính lại độc lập KHỚP CHÍNH XÁC; T2-242 ghi 50,466/50,530 là SAI);
  #196 **50,529 / 50,593 / 50,635 ms** (MỚI — run 73f196fd ĐANG CHẠY, chưa FINAL-eligible);
  #193/#194 FINAL = 1 (parent CHẤP NHẬN ở (d)-242; n 94/111 → 96/113);
  #192 FINAL = 1, #191/#190/#188 RỖNG FINAL (đã chốt ở (d)-241; T7-243 xác nhận lại ledger).
  → T2-243 (FINAL #195) / T2-244 (FINAL #196).
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-243 đang poll POSTBOOT #195 rồi #196 sau reboot; hồi sinh
  BỊ CHẶN đối với T7, cần parent/main agent bật).
- **Gate T7-243: 0 vi phạm W1/DECODE của T7** (KHÔNG quan sát cửa W1/DECODE nào trong
  lúc T7 làm việc 05:42Z–06:07Z; mọi lần ghi đều kiểm gate 7 marker sạch trong CÙNG 1
  lệnh exec với lệnh ghi; xem §12). T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #74 — run e3573788 SUCCEEDED, cf-cuối 7 s → KHÔNG TÍNH (NHẠY)

- Run e3573788: rid `e3573788-df84-417a-9e65-7103226ac8cf`; sched 1796524551 =
  02:35:51Z 06/12 (cron 09:35:51 +07 06/12 — run mở đợt 242); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `02788731-9953-488d-a752-a446fb0aac30` (boot #194, gen `cron_boot_7cca352e…`);
  worker SAU REQUEUE #195 `4e6bd38b-89ab-4e95-a820-3c2555a1e652` (boot #195, gen
  `cron_boot_705574efa42d…` — gen + worker ĐỀU BỊ VIẾT LẠI sau requeue #195).
- finished 1796535088 = 05:31:28Z 06/12 — **263 s TRƯỚC budget-end**
  1796535351 = 05:35:51Z (= hạn cứng đợt 242). claimed-cuối 1796535081 —
  7 s TRƯỚC finished. **cf-cuối = 7 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH;
  tiền lệ CA #67 — áp luật máy móc).
- Dispatch đúng giờ: dispatched eid 13611 @1796524551.091 = sched +0,091 s.
  Requeue sau reboot #195: eid 13621 @1796528229.464 = btime #195 + 50,464 s;
  dispatched eid 13622 @+50,531 s; reattached eid 13623 @+50,583 s.
  **Run chỉ bị requeue 1 lần trong đợt 242** (sau #195; không có requeue #194 —
  run mở SAU reboot #194). Succeeded event eid 13642 @finished + 0,708 s.
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796535088**
  (= finished + 0 s; created_at_utc = finished — KHÁC 7b70952e: signal @finished − 1 s;
  producer 4e6bd38b, gen 705574efa42d) — worker sống đến cuối và gửi thông báo
  THÀNH CÔNG cho main agent. result_summary TỒN TẠI (1.172 ký tự)
  — KHÔNG mang narrative giả (xem §13). error_text NULL.
- **Đã viết-lại:** claimed-cuối 1796535081 ≠ dispatch 1796524551, ≠ requeue #195
  1796528229 — claimed được viết lại về cuối
  (finished − 7 s). Không có event nào tại claimed (event gần nhất: HB succeeded
  eid 13641 @−946,926 s; succeeded e3573788 eid 13642 @+7,708 s) → **trường hợp
  viết-lại-không-event thứ 25 (F-218)** — xem §9. **THUỘC mẫu (c2)**
  5..9 s MỚI của parent (finished − 7 s) — trường hợp (c2) thứ 6 (sau
  c2d2b185 −8 s; 917d0ef6 −7 s; 4b8f96db −8 s; fd0e55a1 −6 s; 7b70952e −9 s —
  thành #5 nhờ parent mở rộng khoảng ở (c)-242).
- **NHẠY (lần thứ 8 liên tiếp nhạy, chuỗi nhạy 7 → 8 — dài nhất từ trước đến
  nay):** viết-lại thì cf = 7 s (KHÔNG TÍNH); không viết-lại thì cf = 10.537 s
  (dispatch) / 6.859 s (requeue #195) — cả hai ≥ 60 (TÍNH).
  Verdict phụ thuộc viết-lại.
- Worker gốc 02788731 spawn **14 lần** — 12 luồng đợt 242 @1796524672 (02:37:52Z,
  sid 2510–2521) + **P2-242-FLAG @1796529933 (sid 2522, child 204943bc)** +
  **T10-242 @1796533741 (sid 2523, child c30bc11b — T7 xác định bằng
  prompt/final_response)**; T7-242 chỉ thấy 12 lần vì snapshot
  02:46Z trước khi P2-FLAG/T10 spawn. **LƯU Ý attribution:** cột prompt của 12
  spawn @1796524672 hiện thị prompt MỚI NHẤT (6 thông báo reboot + 1 nhắc hạn cờ),
  không phải brief gốc — cột prompt BỊ GHI ĐÈ khi gửi follow-up; spawn_id/child/
  created_at vẫn đúng để đếm (xem §13). Worker mới 4e6bd38b spawn **0 lần**
  — chỉ hoàn tất run sau requeue, không spawn thêm.
- Flag: KHÔNG (flag_disp −270,091 s; flag_sched −270 s — claimed 270 s trước
  budget-end). Họ CA GIỮ 53 = 29S/16T/8F. SUCCEEDED chain 4 → 5 (tiền lệ CA #65:
  run SUCCEEDED KHÔNG TÍNH VẪN NỐI CHUỖI). Parent quyết ở §14.2-243.

## §3. Run 73f196fd (run này) — đang chạy; CA #75 cho T7-244

- Run 73f196fd: rid `73f196fd-3fcf-46e2-8fe8-60afd1fa607a`; sched 1796535351 =
  05:35:51Z 06/12 (cron 12:35:51 +07 06/12 — run mở đợt 243); status
  **running** (chưa finished — chưa phán CA); attempt 1; worker
  `ee0bdf64-1612-4e1a-b66e-bc0026cdfbaf` (parent agent — worker của lượt mở đợt 243);
  gen HIỆN TẠI `cron_boot_66133b3960bc…` (boot #196 — gen BỊ VIẾT LẠI sau requeue #196;
  lúc mở gen `cron_boot_705574efa42d…` của boot #195 — CÙNG gen với worker mới của
  e3573788 sau requeue #195).
- Dispatch đúng giờ: dispatched eid 13644 @1796535351.047 = sched +0,047 s.
  Requeue sau reboot #196: eid 13651 @1796536198.529 = btime #196 + 50,529 s;
  dispatched eid 13652 @+50,593 s; reattached eid 13653 @+50,635 s.
  started_at_utc = 1796536198 (giờ requeue #196 — BỊ VIẾT LẠI; gốc 1796535351).
  claimed = sched (1796535351, chưa viết-lại — run đang chạy).
- **LƯU Ý MỚI:** worker_agent_id KHÔNG ĐỔI sau requeue #196 — vẫn ee0bdf64
  (chỉ gen đổi) — KHÁC 2 lần requeue trước (7b70952e: 4b87caa6 → 115def17;
  e3573788: 02788731 → 4e6bd38b). T7 ghi nhận như quan sát DB, không suy diễn
  cơ chế; parent/T2 quyết có ảnh hưởng gì đến cách đếm worker sau requeue không.
- Worker ee0bdf64 spawn **12 lần** @1796535703 (05:41:43Z) — 12 luồng đợt 243
  (T7 kiểm độc lập `agent.subagent_spawns`; khớp subagent.list: 12 agent đang chạy
  dưới run 73f196fd).
- Terminal signal CHƯA CÓ (run đang chạy) — T7-244 kiểm lại.
  **CA #75 = run 73f196fd.**

## §4. Cửa sổ CA 7 ngày — 56 run; chuỗi A 13 dòng (5S/5T/3F, tổng 9.298)

- Cửa sổ định nghĩa [max−604800, max] = [1795930551, 1796535351] (max = sched
  run 73f196fd, đang chạy). **56 run** (was 56 — +1 vào (73f196fd), −1 prune
  (4bbe1671), e3573788 cập nhật finished/claimed/started; 268 vẫn chưa tạo). Span max−min =
  **604.800 s CHÍNH XÁC** (mô hình "min = max − 604.800" GIỮ — xem §10).
- Min 0e4c4886 (1795930551) MỚI — ở đúng max−604800; 4bbe1671 (1795919751)
  ĐÃ BỊ PRUNE (0 hàng lúc kiểm lại ~05:54Z — hàng còn tồn tại lúc 05:44Z và 05:51Z,
  prune có độ trễ ~16–18 phút, xem §10). Run 268 (sched 1796416551) VẪN KHÔNG CÓ HÀNG job_runs (xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **13 dòng, 5S/5T/3F, tổng 9.298**
  (was 14 dòng, 5S/6T/3F, tổng 9.562 — −1 dòng 4bbe1671 cf 264 bị prune;
  e3573788 cf 7 sub-60, không vào A). AX (gồm cancelled): 14 dòng, tổng 10.430
  (was 15 / 10.694). Sub-60 (không cancelled): **23 run, tổng 264** (was 22 / 257 —
  +1: e3573788 cf 7). Tổng cf toàn cửa sổ: **10.694** (= 9.298 + 264 + 1.132;
  chuyển: 10.951 − 264 + 7).
- Flag: theo dispatch 0 run (was 1 — 4bbe1671 +180,158 bị prune); theo sched 4 run
  (0e4c4886 +944; c3b94057 +104; 76b53138 +145;
  2b7decfc +457 — was 5, −1: 4bbe1671 +679 bị prune). e3573788 KHÔNG flag (−270,091/−270);
  73f196fd KHÔNG flag (đang chạy). Min mới 0e4c4886 flag theo sched (+944) nhưng
  KHÔNG flag theo dispatch (+0,248).

## §5. Phantom 18 + run 268 VẪN KHÔNG CÓ HÀNG + 4bbe1671 BỊ PRUNE

- Phantom (claimed null): **18** = 15 cũ 241–258 + 265/266/267 (GIỮ — tập hợp
  giống hệt đợt 237/240/241/242; KHÔNG có backfill claimed mới giữa đợt 242 và 243).
- Phantom mới: 265/266/267 (9b388b86 / 7fc40a80 / e0a643e7 — không worker,
  không dispatch/claim). Run 266 finished muộn +1.056 s (phantom viết muộn —
  giống 253/255/257 +358/+360 s). Run 265/267 finished = sched (+0 s).
- Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm
  số CA (run e3573788 = CA #74).
- **Run 268 (sched 1796416551 = 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG
  job_runs** — query job_runs theo scheduled_for_utc=1796416551 trên MỌI
  job_id = 0 hàng (đọc tươi 05:42Z); không có event nào trong slot
  20:35:51Z 04/12 (nằm trong gap #25 đợt 232, 17:35:51Z → 23:41:41Z);
  scheduler chết trong slot nên KHÔNG TẠO hàng, và không backfill sau khi
  hồi sinh (run c2d2b185 sched 23:35:51Z CÓ hàng). Kết luận: **hàng 268
  KHÔNG BAO GIỜ được tạo** (khác phantom — phantom CÓ hàng); không thể khôi
  phục từ DB; parent/T10 ghi nhận (parent ghi nhận ở (l)-242). Run 268 KHÔNG đếm là phantom, không
  chiếm số CA.
- **4bbe1671 BỊ PRUNE:** query job_runs theo run_id LIKE '4bbe1671%' = 0 hàng
  (đọc tươi ~05:54Z) — run min cũ của đợt 242, sched 1795919751 nằm DƯỚI biên
  mới 1795930551 (thấp hơn 10.800 s / 1 slot). **LƯU Ý MỚI:** hàng 4bbe1671 VẪN
  CÒN (1 hàng) lúc T7 kiểm 05:44Z và 05:51Z, chỉ mất lúc kiểm lại ~05:54Z — prune CHẬM
  ~16–18 phút sau khi biên cửa sổ dịch (05:35:51Z), không xóa ngay; DÀI HƠN độ trễ
  đợt 242 (a0227141: ~5–10 phút). a8d80553 VẪN 0 hàng (kiểm lại độc lập ~05:57Z) — prune đợt 241 đứng.

## §6. OUTAGE — cửa sổ đợt 242 ĐẦY ĐỦ: KHÔNG CÓ MỚI (gap max 1.799,979 s)

- Cửa sổ: dispatch run e3573788 (eid 13611 @1796524551.091) → dispatch run
  73f196fd (eid 13644 @1796535351.047). Span **10.799,956 s = 2h59m59,956s**
  (gần đúng 3h — cả hai dispatch đều đúng giờ +0,091/+0,047 s, chênh nhau −0,044 s).
- Events: **35 event** (eid 13610–13644), **13 nhóm, 12 gap l2f**:
  [362,956 / 219,953 / 1.799,869 / 1.294,963 / 284,493 / 219,730 / 1.799,948 /
  1.579,912 / 219,761 / 1.799,979 / 954,635 / 262,315].
  **Gap max 1.799,979 s; 0 gap > 1.900 s; 3 gap > 1.600 s** (1.799,869 /
  1.799,948 / 1.799,979 — cả ba là nhịp danh nghĩa HB→HB ~1.800 s). SQL lag()
  độc lập: **1.799,979187 s — KHỚP l2f** (raw max = grouped max — gap không có
  event bên trong).
- Nhóm [13610, 13611] cắt ngang cutoff đầu (reconciled 13610 @1796524551.042,
  0,049 s trước dispatch) — ghi riêng như đợt 234/235/236/237/240/241/242; 13610 thuộc cửa
  sổ này theo quy ước nhóm. Nhóm [13643, 13644] cắt ngang cutoff cuối (reconciled 13643
  @1796535351.023, 0,024 s trước dispatch 73f196fd) — 13643 thuộc cửa sổ này
  theo quy ước nhóm (giống các đợt trước).
- **KHÔNG CÓ OUTAGE MỚI:** gap lớn nhất 1.799,979 s đúng bằng nhịp danh nghĩa
  HB→HB (1.800 s chẵn) — không phải downtime. Gap 1.294,963 s (HB 03:15:34Z →
  requeue #195 03:37:09Z) chứa reboot #194→#195 lúc 03:36:19Z — scheduler hồi
  sinh KỊP trước slot HB tiếp theo (03:50:50Z, finished 03:45:34Z đúng giờ)
  và FP-10 (03:41:54Z đúng giờ); KHÔNG mất slot HB/FP nào. Gap 1.579,912 s /
  ~220 s / ~284 s / ~955 s / ~262 s là nhịp FP/HB xen kẽ và khe trước dispatch/succeeded.
- Slot-health: HB **6/6 đúng giờ** (finished = sched − 316 s; KHÔNG có HB trễ
  nào — giống đợt 237/240/241/242); DR **0/3 slot** (03:00/04:00/05:00Z — chết); FP
  **3/3 slot đúng giờ** (feed-pulse-09/10/11; finished = sched).
  Cửa sổ **KHÔNG LÀNH** (DR 0/3) — chuỗi slot-lành **0 → 0 (GIỮ 0)**. Lũy kế
  HB **916 → 922** (6 run); DR **482 → 482** (GIỮ — 0 run). Ngưỡng 1.900 s:
  đợt 243 là đợt THỨ MƯỜI HAI áp dụng đầy đủ có verdict OUTAGE của T7 (230, 231,
  232, 233, 234, 235, 236, 237, 240, 241, 242, 243 — 238/239 mất lượt, không có T7).
- Parent CHẤP NHẬN ở (p)-242: KHÔNG CÓ MỚI trong cả 2 cửa sổ đợt 242 (241 ĐẦY ĐỦ +
  242 SƠ BỘ gap max 362,956 s), tổng GIỮ 19 — nay cửa sổ 242 ĐẦY ĐỦ, verdict KHÔNG ĐỔI.

## §7. OUTAGE — cửa sổ đợt 243 SƠ BỘ: KHÔNG CÓ MỚI (gap max 362,998 s)

- Cửa sổ SƠ BỘ: dispatch run 73f196fd (eid 13644 @1796535351.047) → event mới
  nhất lúc snapshot 05:54Z (eid 13653 @1796536198.635). Span **847,588 s =
  14m07,588s** (đợt 243 vẫn đang chạy; T7-244 hoàn thiện cửa sổ này).
- Events: **10 event** (eid 13644–13653), **4 nhóm, 3 gap l2f**:
  [362,998 / 219,891 / 264,362].
  **Gap max 362,998 s; 0 gap > 1.900 s.** Gap 264,362 s (HB 05:45:34Z →
  requeue #196 05:49:58Z) chứa reboot #195→#196 lúc 05:49:08Z — scheduler hồi
  sinh +50,529 s sau btime; KHÔNG mất slot nào tới lúc snapshot (HB 05:50:50Z
  finished 05:45:34Z trước reboot; FP-12 05:41:54Z đúng giờ).
- Slot-health SƠ BỘ: HB **1/1** (slot 05:50:50Z, finished = sched − 316 s);
  DR **0/0** (chưa có slot tròn giờ nào qua — 06:00Z chưa tới lúc snapshot);
  FP **1/1 slot đúng giờ** (feed-pulse-12; finished = sched). Cửa sổ
  **KHÔNG LÀNH** (DR chết — 0 slot sống kể từ 01/12; cửa sổ chưa đầy đủ — T7-244 hoàn thiện).
  Lũy kế HB **922 → 923** (1 run mới trong cửa sổ sơ bộ); DR **482 → 482** (GIỮ — 0 run).
- **Tổng outage GIỮ 19** (KHÔNG CÓ MỚI trong cả 2 cửa sổ đợt 243).

## §8. (m) thô — #195 (MỚI, FINAL-eligible) + #196 (MỚI, chưa FINAL-eligible) + #193/#194 (FINAL = 1)

- **(m) #195 THÔ 50,464 / 50,531 / 50,583 ms — MỚI.** Requeue eid 13621
  @1796528229.464 = btime #195 + 50,464 s; dispatched eid 13622 @+50,531 s;
  reattached eid 13623 @+50,583 s (run e3573788 — bị requeue sau reboot #195).
  Run ĐÃ FINISHED SUCCEEDED → FINAL-eligible → T2-243 chốt FINAL #195.
  **KHỚP PARENT:** parent-242 (d)/(m)/(n)(19) tính lại độc lập từ muse.db +
  `/proc/stat` btime #195 = **50,464/50,531/50,583 ms — KHỚP CHÍNH XÁC số T7**;
  T2-242 ghi 50,466/50,530 là SAI (sai số học +2 ms ở leg 1; làm tròn xuống ở leg 2).
  CHỈ run e3573788 requeue trong [btime #195, +600 s] — toàn bộ ledger [1796469992,
  1796536198] chỉ có 6 event requeued_after_restart (eid 13472 #189, 13552 #192,
  13576 #193, 13597 #194, 13621 #195, 13651 #196) — leg #195 duy nhất, không nhầm run.
- Scheduler hồi sinh sau reboot #195: requeue +50,464 s — **NHANH hơn #194
  (+50,565 s) và #192 (+51,405 s), CHẬM hơn #193 (+41,430 s)**; reboot giữa đợt, run đang chạy
  14 luồng (12 + P2-FLAG + T10); vẫn hồi phục kịp slot HB tiếp theo. Không có leg requeue
  nào khác cho bất kỳ run nào sau btime #195.
- **(m) #196 THÔ 50,529 / 50,593 / 50,635 ms — MỚI.** Requeue eid 13651
  @1796536198.529 = btime #196 + 50,529 s; dispatched eid 13652 @+50,593 s;
  reattached eid 13653 @+50,635 s (run 73f196fd — bị requeue sau reboot #196
  GIỮA ĐỢT 243). Run ĐANG CHẠY (chưa finished) → CHƯA FINAL-eligible → T2-244
  chốt FINAL #196 sau khi run kết thúc. CHỈ run 73f196fd requeue trong
  [btime #196, +600 s] — leg #196 duy nhất, không nhầm run.
- **(m) #193 FINAL = 1** (parent CHẤP NHẬN ở (d)-242 — 3 legs 41,430/41,484/41,517 ms,
  eids 13576/13577/13578, run 7b70952e duy nhất; T7-243 xác nhận lại ledger).
  **(m) #194 FINAL = 1** (parent CHẤP NHẬN ở (d)-242 — 3 legs 50,565/50,637/50,691 ms,
  eids 13597/13598/13599, run 7b70952e duy nhất; T7-243 xác nhận lại ledger).
  **(m) #192 FINAL = 1** (đã chốt ở (d)-241 — 3 legs 51,405/51,455/51,496 ms,
  eids 13552/13553/13554, run fd0e55a1 duy nhất; T7-243 xác nhận lại ledger).
  **(m) #191 RỖNG FINAL + (m) #190 RỖNG FINAL + (m) #188 RỖNG FINAL** (đã chốt
  ở (d)-241; T7-243 xác nhận lại ledger lần 5 cho #188: không có requeue nào
  ngoài 6 event trên).
- **LƯU Ý PHƯƠNG PHÁP (quan trọng cho T2-243/T2-244):** query cột
  started_at < btime < finished_at trả **0 hàng cho cả #195 lẫn #196** — vì started_at_utc BỊ VIẾT LẠI về giờ requeue (e3573788:
  1796528229 sau #195; 73f196fd: 1796536198 sau #196 — đều sau btime). Cột started/finished KHÔNG
  dùng được để phán "nằm ngang"; phải dùng event (dispatched trước btime +
  requeue sau btime + finished sau btime) như trên. e3573788 NẰM NGANG reboot
  #195 theo EVENT (dispatched trước btime, requeue sau btime,
  finished sau btime) → T2-243 có thể chốt FINAL #195 = 1. 73f196fd NẰM NGANG reboot
  #196 theo EVENT (dispatched trước btime + requeue sau btime + chưa finished) → T2-244
  xác minh finished trước khi chốt FINAL #196.
- **n (m): 96/113 sau (d)-242** (parent chấp nhận #193 + #194: 94/111 → 95/112 → 96/113);
  nếu T2-243/parent-243 chốt FINAL #195 = 1 → 97/114 — T2 QUYẾT, T7 chỉ giao số thô +
  tính FINAL-eligible (leg #195 đầy đủ, run đã finished; leg #196 đầy đủ nhưng run chưa finished).
- **(m) #189 FINAL = 1** (đã chốt ở (d)-241 — 3 legs 43,046/43,108/43,171 ms,
  eids 13472/13473/13474, run 8bdc2bf4 duy nhất). **(m) #187 FINAL = 1**
  (đã chốt ở (d)-240 — 3 legs 47,496/47,565/47,601 ms).
  **(m) #186 FINAL = 1** (đã chốt ở (d)-237 — n 90/107 → 91/108).
  **(m) #185 RỖNG** (đã có từ T7-235 — FINAL #185 = RỖNG ở (d)-235).
  **(m) #184 FINAL = 1** (đã chốt ở (d)-235 — 3 legs 43,015/43,101/43,147 ms).
- Tuổi thọ: #195 sống **7.969 s** (03:36:19Z → 05:49:08Z — DÀI HƠN #194: 7.111 s,
  #193: 7.274 s, #192: 7.321 s); #196 uptime 142 s lúc 05:51:30Z (~340 s lúc snapshot 05:54Z);
  reboot #195→#196 lần thứ 15 — KHÔNG lên kế hoạch (theo chuỗi reboot + hồ sơ parent).

## §9. F-218 — tổng 24 → 25; chuỗi liên tiếp 4 → 5; mẫu (c2) 5 → 6 (khoảng MỚI 5..9 s)

- Tổng trường hợp viết-lại-không-event **24 → 25** (run e3573788 MỚI).
- **e3573788 là trường hợp thứ 25** (chuỗi 4 → 5): claimed-cuối 1796535081
  không có event nào — event gần nhất: HB succeeded eid 13641 @−946,926 s;
  succeeded e3573788 eid 13642 @+7,708 s.
- 25 trường hợp tích lũy: 228, 229, 230, 232, 233, 234, 235, 236, 237, 238,
  239, 259, 260, 261, 262, 263, c2d2b185, 7f614cad, c1d8e8b8, 917d0ef6, 4b8f96db,
  7d25f2d2, fd0e55a1, 7b70952e; nay thêm e3573788 = 25.
- Run 264 VẪN KHÔNG phải trường hợp (claimed = dispatch; event dispatched
  eid 13256 @claimed+0,066 s TỒN TẠI).
- **Khoảng mẫu (c2) MỚI: 5..9 s** (parent MỞ RỘNG ở (c)-242 — (c2) là khoảng quan sát,
  lớn dần khi có dữ liệu mới; không ghi mẫu (c3) riêng cho một lệch 1 s; T7 KHÔNG tự
  mở rộng khoảng là đúng — fail-closed). **e3573788 THUỘC mẫu (c2)**: claimed =
  finished − 7 s — trường hợp (c2) thứ 6 (c2d2b185 −8 s; 917d0ef6 −7 s; 4b8f96db −8 s;
  fd0e55a1 −6 s; 7b70952e −9 s — thành #5 nhờ mở rộng khoảng; e3573788 −7 s).
  73f196fd chưa có claimed-cuối (đang chạy) — T7-244 kiểm.

## §10. F-219 — 0e4c4886 SỐNG ở đúng max−604800; luật "<" THẮNG

- **0e4c4886 (min mới, sched 1795930551) SỐNG ở đúng max−604800**
  (sched 1795930551 = 1796535351−604800 chính xác) → luật "<" dẫn **18–3
  (21 đợt)**; thắng lại sau lần thua duy nhất đợt 234 (ac333976 bị prune);
  đợt 242 luật "<" cũng thắng (4bbe1671 sống ở biên).
- **1 run BỊ PRUNE (cửa sổ):** 4bbe1671 (min cũ, sched 1795919751) — nằm dưới biên mới
  1795930551 (thấp hơn 10.800 s / 1 slot) → bị prune (query = 0 hàng lúc kiểm
  lại ~05:54Z). **LƯU Ý MỚI về độ trễ prune:** hàng 4bbe1671 VẪN CÒN (1 hàng)
  lúc T7 kiểm 05:44Z và 05:51Z, chỉ mất lúc kiểm lại ~05:54Z — prune CHẬM ~16–18 phút
  sau khi biên cửa sổ dịch (05:35:51Z), không xóa ngay; DÀI HƠN độ trễ đợt 242
  (a0227141: ~5–10 phút). Cơ chế prune VẪN CHƯA XÁC ĐỊNH chi tiết — nay biết thêm:
  độ trễ cỡ ~16–18 phút đợt này.
- **Mô hình "min = max − 604.800" GIỮ** (span 604.800 s chính xác; 1 run rời
  cửa sổ do cửa sổ dịch); cơ chế prune VẪN CHƯA XÁC ĐỊNH chi tiết.
- Thống kê bảng (đọc tươi ~05:54Z): vcut_runs **56 hàng** [1795930551,
  1796535351] (was 56 [1795919751, 1796524551]; +1 vào (73f196fd), −1 prune
  (4bbe1671), net 0); heartbeat_runs **228 hàng** [1795931450, 1796536250]
  (was 227 [1795920650, 1796523650]; −6 prune + 7 mới, net +1 — biên dịch đúng
  10.800 s / 6 slot, +1 slot mới 05:50:50Z); dr_runs **49 hàng** với sched ≥ 1795930551
  [1795932000, 1796119200] (was 52 với sched ≥ 1795919751; −3 do biên cửa sổ dịch, max KHÔNG
  ĐỔI); events **1.483 hàng**, min_eid 12.171 (was 12.126, +45), max_eid 13.653
  (was 13.614, +39; net −6 = −45 prune đầu thấp + 39 mới — đọc trước event
  sau 13653); terminal_signals **32 hàng** (was 32; +1 mới là signal
  e3573788 @1796535088, −1 prune đầu thấp; max ts 1796535088).

## §11. DR — VẪN TẮT (T56-243 đang poll POSTBOOT #195 rồi #196)

- Job `deterministic-doctor`: **enabled=false** (đọc tươi 05:44Z 06/12) —
  KHÔNG ĐỔI so với T7-237 §S5 / T7-240 / T7-241 / T7-242. next_run_at_utc 1796288400 (09:00:00Z
  03/12 — ĐÃ QUÁ HẠN); last_run/last_success 1796119200 (10:00:00Z 01/12);
  fails 0; updated 1796298100; blocked NULL.
- DR job_runs: **49 hàng** với sched ≥ 1795930551, max sched 1796119200 —
  KHÔNG có run DR mới (was 52 hàng — −3 do biên cửa sổ dịch, max KHÔNG ĐỔI).
- **round243-t56/ ĐÃ TỒN TẠI** lúc T7 kiểm (~05:46Z): T56-243 đang poll
  POSTBOOT #195 (`replay-watch-243.log` + `t56-postboot-poll1-9356c9d6.log` —
  boot 9356c9d6, btime 03:36:19Z; poll log: PASS GST (đủ isomp4 + libav) +
  PASS apt (đủ 13 package WebKit/GST) — "ĐỦ ĐIỀU KIỆN chạy WebKit";
  replay-watch poll dpkg_lines=1519, md5 c1276c61 ổn định 05:47–05:49Z trên #195).
  **SAU REBOOT #196:** `t56-postboot-poll0-a8b69959.log` + `nohup-196.log` ĐÃ TỒN TẠI
  lúc T7 kiểm (~05:57Z) — T56-243 đã khởi động lại poll POSTBOOT #196;
  replay-watch-243.log dừng ở 05:49:31Z trên #195 (bị reboot giết).
  Hồi sinh DR (nếu có) thuộc T56-243/parent, T7 chỉ theo dõi (KHÔNG tự bật — cần
  parent/main agent).
- Hồi sinh VẪN BỊ CHẶN đối với T7 (không có đường ghi: cron tools cấm + không
  CLI + DB chỉ đọc); cần parent/main agent bật enabled=true cho job
  deterministic-doctor qua quản lý job của scheduler. Bảo vệ đồng bộ VẪN XONG
  (25/26 job cùng source vẫn chạy — theo T56-233; T7-243 không kiểm lại, ghi
  theo hồ sơ).

## §12. Gate W1/DECODE — T7-243: 0 vi phạm (KHÔNG quan sát cửa nào)

- **W1: 0 vi phạm.** Không quan sát cửa W1 nào trong lúc T7 làm việc (không
  thấy W1-ACTIVE ở bất kỳ lần kiểm nào 05:42Z–06:07Z).
- **DECODE: 0 lần ghi của T7 rơi vào cửa.** T7 KHÔNG quan sát cửa DECODE nào
  trong đợt này. Mọi lần ghi (appendix243.py x3 chunk + chạy ra
  appendix243.txt, LIMITS này + .done + paths) đều kiểm gate 7 marker sạch trong
  CÙNG 1 lệnh exec với lệnh ghi (abort nếu marker hiện), theo quy tắc mới từ 235
  (kiểm theo từng pha/lần chạy) + bài học F-234-T7-1/T7-2 (không dùng file tool riêng cho lần ghi).
- Mọi lần ghi đều là heredoc <1 s (kiểm → ghi cách nhau <1 s, không có bước dài
  ở giữa) nên kiểm-gộp-ghi là chặt nhất có thể đối với T7; T7 áp dụng đúng tinh
  thần bài học F-236-T4-13 (không để bước dài nằm giữa kiểm và ghi) và kiểm lại
  marker sau mỗi lần ghi.
- **T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE; KHÔNG tự phán thay parent.**
  Parent phán ở §14.2-243.
- Các lần kiểm gate của T7 (7 marker: repo W1-ACTIVE + hidden W1-ACTIVE +
  round243-t4 W1-ACTIVE + round243-t4 DECODE-MEASURING + hidden
  DECODE-MEASURING + repo DECODE-MEASURING + repo docs DECODE-MEASURING):
  05:42Z SẠCH (lúc bắt đầu — boot #195 xác minh); 05:51Z SẠCH (sau reboot #196 —
  boot #196 xác minh); 05:54Z SẠCH (snapshot cuối cửa sổ 243 SƠ BỘ); 05:59Z SẠCH
  (ghi appendix243.py chunk 1); 06:01Z SẠCH (ghi appendix243.py chunk 2);
  06:02Z SẠCH (ghi appendix243.py chunk 3 + chạy ra appendix243.txt);
  06:07Z SẠCH (ghi appendix243.py bổ sung S13 + chạy lại ra appendix243.txt);
  lúc ghi LIMITS này SẠCH (kiểm gate sạch trong CÙNG 1 lệnh exec với lệnh ghi,
  abort nếu marker hiện).

## §13. Sự kiện ngoại lệ — summary e3573788 SẠCH + attribution spawn T10-242 + đính chính brief

- **result_summary của run e3573788 SẠCH (không mang narrative giả):**
  "Đợt 242 (đợt thứ 50 thực chạy theo hướng mới) đã đóng sổ đầy đủ. ... Sản phẩm
  chính: nested clips phase 3 ĐẠT ...; playFalse fix hướng (A) áp dụng, 0 hit nhưng
  chưa kiểm chứng trigger thật; O8 XANH TOÀN BỘ trở lại trên #195 (chuỗi O8 0 → 1);
  tone 1/56 vượt 0,000037 dB (chuỗi 0/56 đứt); yên #107 1/3 ĐẠT (P3' 67 → 68);
  E-247 đề xuất ghìm lần 7 trên #195. ... Reboot #194→#195 giữa đợt lần thứ 14; ...
  Aggregate T10-242: docs/PHASE9_ROUND242_LIMITS.md 55.218 B / md5 775776c3, 270 dòng,
  §14.2 TRỐNG HOÀN TOÀN cho parent; .done 0 B; closing paths 67 B / 2 entry. Số đếm:
  đợt 242 = 13/41/40/30; chờ push 204–242 = 480/2.415/2.320/2.280; tổng 1–242 =
  2.052/10.172/6.640/6.640. Chuỗi khớp: T10-242 = 18, parent-242 = 19. ..." — KHỚP hồ sơ
  T10-242 + agg-242 TRƯỚC khi parent viết §14.2 (55.218 B / 775776c3, 270 dòng, §14.2 TRỐNG —
  đúng trạng thái lúc T10 đóng 05:28Z; parent sau đó đóng thành 90.376 B /
  2309d2f8, 304 dòng, 17 bullet); KHÔNG nhận §14.2, KHÔNG có "RE-CLOSE"/pre-fill.
  Terminal-signal message trùng nội dung này (1.172 ký tự). **LƯU Ý:** "tổng 1–242 =
  2.052/10.172/6.640/6.640" trong summary là LỖI COPY của T10 (lặp lại tổng 1–241) —
  parent đính chính ở (q)-242: số đúng là **2.065/10.213/6.670/6.670**. T7 dùng làm nguồn phụ;
  verdict chỉ dùng job_runs/events/signals.
- **Attribution spawn T10-242 + P2-242-FLAG (quan sát DB, xem §2):** spawn T10-242
  (sid 2523, child c30bc11b, @05:22:21Z) và P2-242-FLAG (sid 2522, child 204943bc,
  @04:55:33Z) ghi dưới parent_agent_id 02788731 (worker GỐC boot #194) DÙ run đã
  requeue sang worker 4e6bd38b (boot #195) lúc 03:37:09Z, và job_runs.worker_agent_id đã
  viết lại thành 4e6bd38b. Attribution spawn GIỮ worker gốc — T7 ghi nhận như quan sát,
  không suy diễn cơ chế; parent/T2 quyết có ảnh hưởng gì đến cách đếm spawn
  sau requeue không. Không ảnh hưởng verdict CA #74 (spawn count chỉ là bằng
  chứng phụ). **Cột prompt của spawn BỊ GHI ĐÈ** khi gửi follow-up (6 thông báo
  reboot + 1 nhắc hạn cờ đè lên brief gốc của 12 luồng @1796524672) — đếm spawn
  dùng spawn_id/child/created_at, không dùng prompt.
- **ĐÍNH CHÍNH BRIEF T7-243:** brief ghi số liệu CA #74 là "finished 1796523956 /
  claimed 1796523947 / cf 9 s, NGOÀI khoảng mẫu (c2) 5..8 s, lệch +1 s" — ĐÓ LÀ SỐ
  CỦA CA #73 (run 7b70952e). Số đúng của e3573788 (T7 kiểm độc lập trên muse.db,
  parent follow-up cũng kiểm độc lập và xác nhận): finished 1796535088 /
  claimed 1796535081 / cf **7 s**, claimed = finished − 7 s — **THUỘC mẫu (c2)**.
  Verdict KHÔNG TÍNH (NHẠY) không đổi; chỉ khác (c2): #74 là trường hợp (c2) thứ 6,
  không phải "ngoài khoảng, để parent quyết" như brief viết.
- **GAP ĐÃ TĂNG trong đợt 243:** T01-243 append §170 lúc 06:02Z (1.745.240 B /
  `8e0c1d64` → 1.771.587 B / `7163d96c`, mtime 06:04:29Z) theo §14.2-242 bản parent —
  §170 khớp hồ sơ parent (ĐỢT SẠCH #26, tổng điền sẵn GIỮ 38, chuỗi khớp parent-242 = 19,
  agg-242 90.376 B / `2309d2f8`, 304 dòng, 17 bullet). §164/§165/§166/§167/§168/§169
  còn nguyên nội dung parent, KHÔNG có dấu hiệu lật (7 aggregate 234/235/236/237/240/
  241/242 đều giữ md5 parent: 006b7c5d / bb7c312c / 414df610 / 53e243bd / f22e49f2 /
  30bba8a5 / 2309d2f8 — agg-242 đổi từ bản T10 775776c3 sang bản parent 2309d2f8 DO
  PARENT VIẾT §14.2, đổi hợp lệ). **LƯU Ý THỜI GIAN:** T7 kiểm GAP lần cuối 05:57Z
  (chưa có §170); §170 được append 06:02Z — TRONG LÚC T7 đang viết appendix
  (chunk 3 ghi 06:02:34Z); T7 phát hiện khi gate-check trước khi ghi LIMITS
  (lần ghi đầu bị abort do T7 gõ sai hash kỳ vọng — báo động giả, không phải đổi nền;
  kiểm lại: agg-242 KHÔNG đổi, chỉ GAP đổi do §170) và đã cập nhật LIMITS theo
  trạng thái GAP mới + bổ sung S13 vào appendix (176 check, 0 FAIL).

## §14. Ghi chú + nguồn

- Boot #196 xác minh trực tiếp trên đĩa (btime 1796536148, boot_id
  `a8b69959-304b-442b-954c-d167b9ed5c90`); #195 sống 7.969 s; #194 sống 7.111 s;
  reboot #195→#196 lần thứ 15 — KHÔNG lên kế hoạch;
  reboot xảy ra GIỮA LÚC T7 làm việc (T7 kiểm boot 05:46:35Z vẫn #195, kiểm lại
  05:51:11Z đã #196; phiên T7 tự sống sót qua reboot, reattach trên #196).
  boot_id #195 `9356c9d6-…` do T7 xác minh trực tiếp lúc 05:42:15Z;
  boot_id #194 `de6cc120-…` do T7-242 xác minh trực tiếp;
  boot_id #193 `08813499-…` do T7-241 xác minh trực tiếp.
- Nguồn chuẩn: §14.2-242 BẢN PARENT (17 bullet (a)–(q), aggregate 90.376 B /
  `2309d2f8`, 304 dòng, parent đóng trong main chat lượt 12:31 +07 06/12, ĐỢT SẠCH #26,
  tổng điền sẵn GIỮ 38); T7 dùng (c)/(d)/(l)/(m)/(n)(19)/(p)/(q) làm chuẩn.
  Số ADOPTED: đợt 242 = 13/41/40/30; 111–242 = 1.417/4.343/3.903/3.687;
  chờ push 204–242 = 480/2.415/2.320/2.280; tổng 1–242 = 2.065/10.213/6.670/6.670.
  Chuỗi khớp (q): parent-241 = 17, T10-242 = 18, parent-242 = 19 → T10-243 = 20.
  Đợt 238 + 239 MẤT LƯỢT — KHÔNG phán đợt sạch/pre-fill cho 238/239 (GAP §169/§170).
  Đợt 243 đang chạy (§14.2-243 TRỐNG — T10-243 chưa đóng).
- Hạn nộp cờ: trước ~08:00Z 06/12/2026 (hạn cứng đợt 08:35:51Z). T7 nộp cờ lúc
  ~06:08Z 06/12/2026 — trong hạn.
- File đổi: `docs/PHASE9_ROUND243_T7_LIMITS.md` + `.done` (0 B) + evidence
  `hidden_files/round243-t7/appendix243.py` + `appendix243.txt` (176 check,
  0 FAIL). Paths: `phase9-round243-t7.txt` (2 entry). KHÔNG PUSH.
