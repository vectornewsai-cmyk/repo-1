# PHASE9 ROUND 241 — T7 LIMITS (CA / OUTAGE / (m)-thô / DR-theo-dõi)

Đợt 241 — đợt thứ 49 thực chạy theo hướng mới (Editing Core — nested clips phase 2).
Mở lượt cron 06:35 +07 06/12/2026 (run 7b70952e) trên boot #193.
Boot hiện tại #193 (btime 1796513794 = 23:36:34Z 05/12, boot_id `08813499-…` — T7 xác minh
trực tiếp từ /proc/stat + /proc/sys/kernel/random/boot_id; khớp log mở đợt 241 + T56-241).
Nguồn: muse.db đọc tươi 23:42Z 05/12 – 00:27Z 06/12/2026 (job_runs / events / jobs / terminal_signals /
subagent_spawns).
Phương pháp kế thừa appendix240.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round241-t7/appendix241.py`
(154 check, 0 FAIL) + `appendix241.txt`.

## §1. Verdict — CA #72 KHÔNG TÍNH (đề xuất, NHẠY); KHÔNG CÓ OUTAGE MỚI

- **CA #72 KHÔNG TÍNH (đề xuất — T7-241).** Run fd0e55a1 SUCCEEDED, cf-cuối
  **6 s < 60** (finished 1796513125 = 23:25:25Z, 626 s TRƯỚC budget-end 23:35:51Z;
  claimed-cuối 1796513119). **NHẠY** — không viết-lại thì
  cf = 10.174 s (dispatch) / 6.601 s (requeue) → TÍNH; chuỗi verdict nhạy
  **5 → 6 (dài nhất từ trước đến nay)**. Họ CA **GIỮ 53 = 29S/16T/8F**. SUCCEEDED chain
  **2 → 3**. Parent quyết ở §14.2-241.
- **CA #73 = run 7b70952e (run này) — CHƯA PHÁN** (đang chạy; T7-242 phán khi
  run kết thúc).
- **OUTAGE: KHÔNG CÓ MỚI trong cả 2 cửa sổ.** Cửa sổ đợt 240: gap max
  1.800,040 s; cửa sổ đợt 241 SƠ BỘ (snapshot 00:27Z): gap max 1.799,919 s.
  Tổng outage **GIỮ 19**. **Reboot #192→#193 (23:36:34Z) KHÔNG phải outage
  scheduler** — gap sự kiện quanh reboot chỉ 84,339 s; requeue +41,430 s
  (NHANH NHẤT từ trước đến nay); không mất slot HB/FP nào. Reboot #191→#192
  (21:34:33Z) cũng KHÔNG phải outage (gap 1.189,999 s < 1.900 s). Nguyên nhân
  2 reboot CHƯA XÁC ĐỊNH (fail-closed — xem §7).
  Slot-lành KHÔNG LÀNH cả 2 cửa sổ (DR 0/3 + 0/1; chuỗi 0 → 0). Lũy kế HB 902 → 910, DR
  482 → 482.
- **(m) thô:** #192 **51,405 / 51,455 / 51,496 ms** (MỚI — CHẬM NHẤT đợt gần đây);
  #193 **41,430 / 41,484 / 41,517 ms** (MỚI — NHANH NHẤT từ trước đến nay);
  #191 **RỖNG FINAL** (xác nhận lại); #190 **RỖNG FINAL** (xác nhận lại);
  #188 **RỖNG FINAL** (xác nhận lại — lần 3); #189 thô 43,046 / 43,108 / 43,171 ms
  (đã có — T2-241 chốt FINAL). → T2-241.
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-241 đang poll POSTBOOT #193, CHƯA PASS lúc 23:46Z; hồi sinh
  BỊ CHẶN đối với T7, cần parent/main agent bật).
- **Gate T7-241: 0 vi phạm W1/DECODE của T7** (1 cửa DECODE quan sát trong đợt:
  23:50:48Z–~00:27:06Z ~36 phút — T7 KHÔNG ghi gì trong cửa; lần ghi appendix đầu
  tiên ~23:52Z BỊ GATE CHẶN đúng luật, không ghi gì; mọi lần ghi sau đó đều kiểm
  gate 7 marker sạch trong CÙNG 1 lệnh exec với lệnh ghi; xem §12). T7 KHÔNG
  tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #72 — run fd0e55a1 SUCCEEDED, cf-cuối 6 s → KHÔNG TÍNH (NHẠY)

- Run fd0e55a1: rid `fd0e55a1-38cc-420c-8f63-7d4b3b00a075`; sched 1796502951 =
  20:35:51Z 05/12 (cron 03:35:51 +07 06/12 — run mở đợt 240); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `c28f00ba-ad22-4044-ac22-95fa94c78622` (boot #191, gen `cron_boot_db9d89a5…`);
  worker SAU REQUEUE `06848953-471c-4fa1-8654-9d5211745f75` (boot #192, gen
  `cron_boot_4a7d9a7f…` — gen + worker ĐỀU BỊ VIẾT LẠI sau requeue).
- finished 1796513125 = 23:25:25Z 05/12 — **626 s TRƯỚC budget-end**
  1796513751 = 23:35:51Z (= hạn cứng đợt 240). claimed-cuối 1796513119 —
  6 s TRƯỚC finished. **cf-cuối = 6 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH;
  tiền lệ CA #67 — áp luật máy móc).
- Dispatch đúng giờ: dispatched eid 13542 @1796502951.035 = sched +0,035 s.
  Requeue sau reboot #192: eid 13552 @1796506524.405 = btime #192 + 51,405 s;
  dispatched eid 13553 @+51,455 s; reattached eid 13554 @+51,496 s (3 legs —
  xem §8). Succeeded event eid 13573 @finished + 0,370 s.
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796513125**
  (= finished + 0 s; created_at_utc = finished chính xác) — worker sống đến cuối
  và gửi thông báo THÀNH CÔNG cho main agent. result_summary TỒN TẠI (1.507 ký tự)
  — KHÔNG mang narrative giả (xem §13). error_text NULL.
- **Đã viết-lại:** claimed-cuối 1796513119 ≠ dispatch 1796502951 và ≠ requeue
  1796506524 — claimed được viết lại về cuối (finished − 6 s). Không có event nào
  tại claimed (event gần nhất: HB succeeded eid 13572 @−584,940 s; succeeded
  fd0e55a1 eid 13573 @+6,370 s) → **trường hợp viết-lại-không-event thứ 23
  (F-218)** — xem §9. **Thuộc mẫu (c2)** của c2d2b185 (finished − 5..8 s) —
  trường hợp (c2) thứ 4.
- **NHẠY (lần thứ 6 liên tiếp nhạy, chuỗi nhạy 5 → 6 — dài nhất từ trước đến
  nay):** viết-lại thì cf = 6 s (KHÔNG TÍNH); không viết-lại thì cf = 10.174 s
  (dispatch) hoặc 6.601 s (requeue) — cả hai ≥ 60 (TÍNH). Verdict phụ thuộc viết-lại.
- Worker gốc c28f00ba spawn **13 lần** @1796503250 (20:40:50Z) — 12 luồng đợt 240 +
  T10 (T7 kiểm độc lập `agent.subagent_spawns`); worker mới 06848953 spawn **0 lần**
  — chỉ hoàn tất run sau requeue, không spawn thêm.
- Flag: KHÔNG (flag_disp −632,035 s; flag_sched −632 s — claimed 632 s trước
  budget-end). Họ CA GIỮ 53 = 29S/16T/8F. SUCCEEDED chain 2 → 3 (tiền lệ CA #65:
  run SUCCEEDED KHÔNG TÍNH VẪN NỐI CHUỖI). Parent quyết ở §14.2-241.

## §3. Run 7b70952e (run này) — đang chạy; CA #73 cho T7-242

- Run 7b70952e: rid `7b70952e-4908-458b-8f04-61dc7f44c295`; sched 1796513751 =
  23:35:51Z 05/12 (cron 06:35:51 +07 06/12 — run mở đợt 241); status
  **running** (chưa finished — chưa phán CA); attempt 1; worker
  `4b87caa6-4b1f-459f-ac13-4b8ac4333333`; gen `cron_boot_9e0c9ae40088`
  (boot #193 — gen MỚI; KHÁC gen 4a7d9a7f của boot #192).
- Dispatch đúng giờ: dispatched eid 13575 @1796513751.091 = sched +0,091 s —
  dispatch trên boot #192, 43 s TRƯỚC reboot #193. Requeue sau reboot #193:
  eid 13576 @1796513835.430 = btime #193 + 41,430 s; dispatched eid 13577
  @+41,484 s; reattached eid 13578 @+41,517 s (3 legs — xem §8).
  started_at_utc = 1796513835 (giờ requeue — BỊ VIẾT LẠI; dispatch gốc 1796513751).
  claimed = sched (1796513751, chưa viết-lại — run đang chạy).
- Worker 4b87caa6 spawn **12 lần** @1796514116 (23:41:56Z) — 12 luồng đợt 241
  (T7 kiểm độc lập `agent.subagent_spawns`; khớp log mở đợt 241).
- Terminal signal CHƯA CÓ (run đang chạy) — T7-242 kiểm lại.
  **CA #73 = run 7b70952e.**

## §4. Cửa sổ CA 7 ngày — 56 run; chuỗi A 15 dòng (5S/7T/3F, tổng 9.702)

- Cửa sổ định nghĩa [max−604800, max] = [1795908951, 1796513751] (max = sched
  run 7b70952e, đang chạy). **56 run** (was 56 — +1 vào (7b70952e), −1 prune
  (a8d80553), fd0e55a1 cập nhật finished/claimed; 268 vẫn chưa tạo). Span max−min =
  **604.800 s CHÍNH XÁC** (mô hình "min = max − 604.800" GIỮ — xem §10).
- Min a0227141 (1795908951) MỚI — ở đúng max−604800; a8d80553 (1795898151)
  ĐÃ BỊ PRUNE (0 hàng). Run 268 (sched 1796416551) VẪN KHÔNG CÓ HÀNG job_runs (xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **15 dòng, 5S/7T/3F, tổng 9.702**
  (was 16 dòng, 5S/8T/3F, tổng 10.006 — −1 dòng a8d80553 cf 304 bị prune;
  fd0e55a1 cf 6 sub-60, không vào A). AX (gồm cancelled): 16 dòng, tổng 10.834
  (was 17 / 11.138). Sub-60 (không cancelled): **21 run, tổng 248** (was 20 / 242 —
  +1: fd0e55a1 cf 6). Tổng cf toàn cửa sổ: **11.082** (= 9.702 + 248 + 1.132;
  chuyển: 11.380 − 304 + 6).
- Flag: theo dispatch 1 run (4bbe1671 +180,158 — KHÔNG ĐỔI); theo sched 6 run
  (a0227141 +358; 4bbe1671 +679; 0e4c4886 +944; c3b94057 +104; 76b53138 +145;
  2b7decfc +457 — KHÔNG ĐỔI). fd0e55a1 KHÔNG flag (−632,035/−632);
  7b70952e KHÔNG flag (đang chạy). Min mới a0227141 flag theo sched (+358, GIỮ
  như đợt 240) nhưng KHÔNG flag theo dispatch (+0,248).

## §5. Phantom 18 + run 268 VẪN KHÔNG CÓ HÀNG + a8d80553 BỊ PRUNE

- Phantom (claimed null): **18** = 15 cũ 241–258 + 265/266/267 (GIỮ — tập hợp
  giống hệt đợt 237/240; KHÔNG có backfill claimed mới giữa đợt 240 và 241).
- Phantom mới: 265/266/267 (9b388b86 / 7fc40a80 / e0a643e7 — không worker,
  không dispatch/claim). Run 266 finished muộn +1.056 s (phantom viết muộn —
  giống 253/255/257 +358/+360 s). Run 265/267 finished = sched (+0 s).
- Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm
  số CA (run fd0e55a1 = CA #72).
- **Run 268 (sched 1796416551 = 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG
  job_runs** — query job_runs theo scheduled_for_utc=1796416551 trên MỌI
  job_id = 0 hàng (đọc tươi 23:42Z); không có event nào trong slot
  20:35:51Z 04/12 (nằm trong gap #25 đợt 232, 17:35:51Z → 23:41:41Z);
  scheduler chết trong slot nên KHÔNG TẠO hàng, và không backfill sau khi
  hồi sinh (run c2d2b185 sched 23:35:51Z CÓ hàng). Kết luận: **hàng 268
  KHÔNG BAO GIỜ được tạo** (khác phantom — phantom CÓ hàng); không thể khôi
  phục từ DB; parent/T10 ghi nhận. Run 268 KHÔNG đếm là phantom, không
  chiếm số CA.
- **a8d80553 BỊ PRUNE:** query job_runs theo run_id LIKE 'a8d80553%' = 0 hàng
  (đọc tươi 23:46Z) — run min cũ của đợt 240, sched 1795898151 nằm DƯỚI biên
  mới 1795908951 (thấp hơn 10.800 s / 1 slot).

## §6. OUTAGE — cửa sổ đợt 240: KHÔNG CÓ MỚI (gap max 1.800,040 s)

- Cửa sổ: dispatch run fd0e55a1 (eid 13542 @1796502951.035) → dispatch run
  7b70952e (eid 13575 @1796513751.091). Span **10.800,056 s = 3h00m00,056s**
  (dài hơn slot 3h đúng 0,056 s — cả hai dispatch đều đúng giờ: +0,035 s /
  +0,091 s).
- Events: **34 event** (eid 13542–13575), **13 nhóm, 12 gap l2f**:
  [363,000 / 219,895 / 1.800,040 / 1.189,999 / 389,544 / 219,968 / 1.799,910 /
  1.579,945 / 219,644 / 1.799,919 / 591,291 / 625,689].
  **Gap max 1.800,040 s; 0 gap > 1.900 s; 3 gap > 1.600 s** (1.800,040 /
  1.799,910 / 1.799,919 — cả ba là nhịp danh nghĩa HB→HB ~1.800 s). SQL lag()
  độc lập: **1.800,040483 s — KHỚP l2f** (raw max = grouped max — gap không có
  event bên trong).
- Nhóm [13541, 13542] cắt ngang cutoff (reconciled 13541 @1796502951.014,
  0,021 s trước dispatch) — ghi riêng như đợt 234/235/236/237/240; 13541 thuộc cửa
  sổ trước.
- **KHÔNG CÓ OUTAGE MỚI:** gap lớn nhất 1.800,040 s đúng bằng nhịp danh nghĩa
  HB→HB (1.800 s chẵn) — không phải downtime. Gap 1.189,999 s (HB 21:15:34Z →
  requeue #192 21:35:24Z) chứa reboot #191→#192 lúc 21:34:33Z — scheduler hồi
  sinh KỊP trước slot HB tiếp theo (21:50:50Z, finished 21:45:34Z đúng giờ);
  KHÔNG mất slot HB/FP nào. Các gap ~1.580 s / ~220 s / ~390 s / ~591 s /
  ~626 s là nhịp FP/HB xen kẽ và khe trước dispatch/succeeded.
- Slot-health: HB **6/6 đúng giờ** (finished = sched − 316 s; KHÔNG có HB trễ
  nào — giống đợt 237/240); DR **0/3 slot** (21:00/22:00/23:00Z — chết); FP
  **3/3 slot đúng giờ** (feed-pulse-03/04/05; finished = sched).
  Cửa sổ **KHÔNG LÀNH** (DR 0/3) — chuỗi slot-lành **0 → 0 (GIỮ 0)**. Lũy kế
  HB **902 → 908** (6 run); DR **482 → 482** (GIỮ — 0 run). Ngưỡng 1.900 s:
  đợt 241 là đợt THỨ MƯỜI áp dụng đầy đủ có verdict OUTAGE của T7 (230, 231,
  232, 233, 234, 235, 236, 237, 240, 241 — 238/239 mất lượt, không có T7).

## §7. OUTAGE — cửa sổ đợt 241 SƠ BỘ: KHÔNG CÓ MỚI (gap max 1.799,919 s)

- Cửa sổ SƠ BỘ: dispatch run 7b70952e (eid 13575 @1796513751.091) → event mới
  nhất lúc snapshot 00:27Z (eid 13587 @1796516134.098). Span **2.383,007 s =
  39m43,007s** (đợt 241 vẫn đang chạy; T7-242 hoàn thiện cửa sổ này).
- Events: **14 event** (eid 13574–13587), **5 nhóm, 4 gap l2f**:
  [84,339 / 278,537 / 219,809 / 1.799,919].
  **Gap max 1.799,919 s; 0 gap > 1.900 s.** Gap 1.799,919 s là nhịp danh nghĩa
  HB→HB (23:45:34Z → 00:15:34Z).
- **Reboot #192→#193 (23:36:34Z) KHÔNG phải outage scheduler:** gap sự kiện
  quanh reboot chỉ **84,339 s** (dispatched eid 13575 @23:35:51Z → requeue eid
  13576 @23:37:15Z); requeue = btime #193 + 41,430 s — NHANH NHẤT từ trước đến
  nay; scheduler hồi sinh KỊP trước slot HB tiếp theo (23:50:50Z, finished
  23:45:34Z đúng giờ) và FP-06 (23:41:54Z đúng giờ). KHÔNG mất slot HB/FP nào.
- **Thứ tự chính xác (đối chiếu log cron + DB):** sched 23:35:51Z → dispatch
  23:35:51Z (trên boot #192) → reboot 23:36:34Z (+43 s sau sched) → requeue
  23:37:15Z (btime #193 + 41,430 s). Reboot xảy ra SAU khi đợt mở 43 s, KHÔNG
  phải "ngay trước khi đợt mở" như brief viết tắt.
- **LƯU Ý cho parent — log mở đợt 241 của worker có 1 câu SAI THỨ TỰ:**
  worker viết reboot "TRƯỚC khi prep agent của parent spawn (23:27:26Z)" —
  SAI: spawn @23:27:26Z CÓ THẬT (T7 kiểm độc lập `agent.subagent_spawns`:
  sid 2495, parent `e033d2dd` → child `61da4776`, created_at 1796513246 đúng
  giây) nhưng reboot 23:36:34Z là **548 s SAU** spawn đó, không phải TRƯỚC.
  Timestamp đúng, từ "TRƯỚC" đảo ngược. T7 chỉ ghi nhận, không dùng câu đó
  làm nền; parent quyết. (Reboot vẫn SAU khi T10-240 đóng 23:17:51Z — phần
  này của câu worker là đúng.)
- **NGUYÊN NHÂN 2 reboot CHƯA XÁC ĐỊNH (UNDETERMINED, fail-closed):** không có
  bằng chứng trong DB phân biệt VM chết vs scheduler process chết vs event
  writer chết — cần T56/host-side điều tra; parent/T10 phán xử. E-247 VẪN MỞ
  (T9 theo dõi; ghìm mới lần 6 trên #192 theo summary fd0e55a1 — parent quyết
  có tính không).
- Slot-health SƠ BỘ: HB **2/2 đúng giờ** (slot 23:50:50Z + 00:20:50Z; finished
  = sched − 316 s); DR **0/1 slot** (00:00Z — chết); FP **1/1 slot đúng giờ**
  (feed-pulse-06; finished = sched). Cửa sổ **KHÔNG LÀNH** (DR 0/1; cửa sổ
  chưa đầy đủ — T7-242 hoàn thiện). Lũy kế HB **908 → 910** (2 run); DR
  **482 → 482** (GIỮ — 0 run).
- **Tổng outage GIỮ 19** (KHÔNG CÓ MỚI trong cả 2 cửa sổ đợt 241).

## §8. (m) thô — #192 (MỚI) + #193 (MỚI) + #191/#190/#188 (RỖNG FINAL)

- **(m) #192 THÔ 51,405 / 51,455 / 51,496 ms — MỚI.** Requeue eid 13552
  @1796506524.405 = btime #192 + 51,405 s; dispatched eid 13553 @+51,455 s;
  reattached eid 13554 @+51,496 s (run fd0e55a1 — bị requeue sau reboot #192).
  → T2-241 chốt FINAL #192. CHỈ run fd0e55a1 requeue trong [btime #192, +600 s]
  — toàn bộ ledger [1796469992, 1796514400] chỉ có 3 event requeued_after_restart
  (eid 13472 #189, 13552 #192, 13576 #193) — leg #192 duy nhất, không nhầm run.
- Scheduler hồi sinh **CHẬM NHẤT đợt gần đây** sau reboot #192: requeue
  +51,405 s (so với sau reboot #186: +46,728 s; #187: +47,496 s; #189:
  +43,046 s) — reboot giữa đợt, run đang chạy 13 luồng; vẫn hồi phục kịp slot
  HB tiếp theo. Không có leg requeue nào khác cho bất kỳ run nào sau btime #192.
- **(m) #193 THÔ 41,430 / 41,484 / 41,517 ms — MỚI.** Requeue eid 13576
  @1796513835.430 = btime #193 + 41,430 s; dispatched eid 13577 @+41,484 s;
  reattached eid 13578 @+41,517 s (run 7b70952e — bị requeue sau reboot #193).
  → T2-241 ghi THÔ; **T2-242 chốt FINAL #193** khi run kết thúc. CHỈ run 7b70952e
  requeue trong [btime #193, +600 s] — leg #193 duy nhất, không nhầm run.
- Scheduler hồi sinh **NHANH NHẤT từ trước đến nay** sau reboot #193: requeue
  +41,430 s (phá kỷ lục cũ #189: +43,046 s).
- **(m) #191 RỖNG FINAL (xác nhận lại — T7-240 mới SƠ BỘ):** 0 event
  requeued_after_restart trong [btime #191 1796502339, +600 s]; 7d25f2d2 finished
  17:43:24Z TRƯỚC btime #191, fd0e55a1 dispatched 20:35:51Z SAU btime #191 —
  không run nào nằm ngang #191. → T2-241 chốt FINAL #191 = RỖNG.
- **(m) #190 RỖNG FINAL (xác nhận lại):** 0 event requeued_after_restart trong
  [btime #190 1796492082, +600 s]; 4b8f96db finished 15:23:46Z TRƯỚC btime #190,
  7d25f2d2 dispatched 17:35:51Z SAU btime #190 — không run nào nằm ngang #190.
  → T2-241 chốt FINAL #190 = RỖNG.
- **(m) #188 RỖNG FINAL (xác nhận lại — lần 3: T7-240 + T7-241 kiểm độc lập):**
  0 event requeued_after_restart trong [btime #188 1796469992, btime #189
  1796477142]; 917d0ef6 finished 11:24:29Z TRƯỚC btime #188, 8bdc2bf4
  dispatched 11:35:51Z SAU btime #188 — không run nào nằm ngang #188.
- **LƯU Ý PHƯƠNG PHÁP (quan trọng cho T2-241):** query cột
  started_at < btime < finished_at trả **0 hàng cho cả #192 lẫn #193** (giống
  #186/#187/#189) — vì started_at_utc BỊ VIẾT LẠI về giờ requeue (fd0e55a1:
  1796506524; 7b70952e: 1796513835 — đều sau btime). Cột started/finished KHÔNG
  dùng được để phán "nằm ngang"; phải dùng event (dispatched trước btime +
  requeue sau btime + finished sau btime) như trên. fd0e55a1 NẰM NGANG reboot
  #192 theo EVENT → T2-241 có thể chốt (m) #192 = FINAL (không phải RỖNG);
  7b70952e NẰM NGANG reboot #193 theo EVENT (dispatched trước btime, requeue
  sau btime, finished chưa có vì run đang chạy) → T2-242 chốt FINAL #193.
- **(m) #189 THÔ 43,046 / 43,108 / 43,171 ms** (đã có từ T7-240 — T2-241 chốt
  FINAL #189). **(m) #187 THÔ 47,496 / 47,565 / 47,601 ms** (đã có từ T7-237 —
  T2-241 chốt FINAL #187).
  **(m) #186 FINAL = 1** (đã chốt ở (d)-237 — n 90/107 → 91/108).
  **(m) #185 RỖNG** (đã có từ T7-235 — FINAL #185 = RỖNG ở (d)-235).
  **(m) #184 thô 43,015 / 43,101 / 43,147 ms** (đã có — FINAL #184 = 1 ở
  (d)-235).
- Tuổi thọ: #191 sống **4.134 s** (20:25:39Z → 21:34:33Z — NGẮN NHẤT đợt gần
  đây); #192 sống **7.321 s** (21:34:33Z → 23:36:34Z); reboot #191→#192 lần thứ
  11, #192→#193 lần thứ 12 — cả 2 KHÔNG lên kế hoạch (theo log mở đợt 241 + hồ
  sơ parent).

## §9. F-218 — tổng 22 → 23; chuỗi liên tiếp 2 → 3

- Tổng trường hợp viết-lại-không-event **22 → 23** (run fd0e55a1 MỚI).
- **fd0e55a1 là trường hợp thứ 23** (chuỗi 2 → 3): claimed-cuối 1796513119
  không có event nào — event gần nhất: HB succeeded eid 13572 @−584,940 s;
  succeeded fd0e55a1 eid 13573 @+6,370 s.
- 23 trường hợp tích lũy: 228, 229, 230, 232, 233, 234, 235, 236, 237, 238,
  239, 259, 260, 261, 262, 263, c2d2b185, 7f614cad, c1d8e8b8, 917d0ef6, 4b8f96db,
  7d25f2d2; nay thêm fd0e55a1 = 23.
- **Chuỗi liên tiếp 2 → 3** (7d25f2d2 nối tiếp 2; fd0e55a1 nối tiếp 3).
- Run 264 VẪN KHÔNG phải trường hợp (claimed = dispatch; event dispatched
  eid 13256 @claimed+0,066 s TỒN TẠI).
- **fd0e55a1 THUỘC mẫu (c2)** của c2d2b185: claimed = finished − 6 s, nằm
  trong khoảng finished − 5..8 s — trường hợp (c2) THỨ 4 (sau c2d2b185
  −8 s; 917d0ef6 −7 s; 4b8f96db −8 s). 7b70952e chưa có claimed-cuối (đang
  chạy) — T7-242 kiểm.

## §10. F-219 — a0227141 SỐNG ở đúng max−604800; luật "<" THẮNG

- **a0227141 (min mới, sched 1795908951) SỐNG ở đúng max−604800**
  (sched 1795908951 = 1796513751−604800 chính xác) → luật "<" dẫn **16–3
  (19 đợt)**; thắng lại sau lần thua duy nhất đợt 234 (ac333976 bị prune);
  đợt 240 luật "<" cũng thắng (a8d80553 sống ở biên).
- **1 run BỊ PRUNE:** a8d80553 (min cũ, sched 1795898151) — nằm dưới biên mới
  1795908951 (thấp hơn 10.800 s / 1 slot) → bị prune (query = 0 hàng).
- **Mô hình "min = max − 604.800" GIỮ** (span 604.800 s chính xác; 1 run rời
  cửa sổ do cửa sổ dịch); cơ chế prune VẪN CHƯA XÁC ĐỊNH chi tiết.
- Thống kê bảng (đọc tươi ~23:46Z): vcut_runs **56 hàng** [1795908951,
  1796513751] (was 56 [1795898151, 1796502951]; +1 vào (7b70952e), −1 prune
  (a8d80553), net 0); heartbeat_runs **227 hàng** [1795909850, 1796512850]
  (was 227 [1795899050, 1796502050]; −6 prune + 6 mới, net 0 — biên dịch đúng
  10.800 s / 6 slot); dr_runs **55 hàng** với sched ≥ 1795908951 [1795910400,
  1796119200] (was 58 với sched ≥ 1795898151; −3 do biên cửa sổ dịch, max KHÔNG
  ĐỔI); events **1.501 hàng**, min_eid 12.084 (was 12.042, +42), max_eid 13.584
  (was 13.548, +36; net −6 = −42 prune đầu thấp + 36 mới — đọc trước event
  13585–13587); terminal_signals **31 hàng** (was 31; +1 mới là signal
  fd0e55a1 @1796513125, −1 prune đầu thấp; max ts 1796513125).

## §11. DR — VẪN TẮT (T56-241 đang poll POSTBOOT #193)

- Job `deterministic-doctor`: **enabled=false** (đọc tươi 23:46Z 05/12) —
  KHÔNG ĐỔI so với T7-237 §S5 / T7-240. next_run_at_utc 1796288400 (09:00:00Z
  03/12 — ĐÃ QUÁ HẠN); last_run/last_success 1796119200 (10:00:00Z 01/12);
  fails 0; updated 1796298100; blocked NULL.
- DR job_runs: **55 hàng** với sched ≥ 1795908951, max sched 1796119200 —
  KHÔNG có run DR mới (was 58 hàng — −3 do biên cửa sổ dịch, max KHÔNG ĐỔI).
- **round241-t56/ ĐÃ TỒN TẠI** lúc T7 kiểm (~23:46Z): T56-241 đang poll
  POSTBOOT #193 (`replay-watch-241.log` — boot 08813499, btime 23:36:34Z;
  dpkg 2 dòng, đóng băng từ 23:37:18Z lúc 23:46:43Z — CHƯA PASS); T01-241
  smoke `selfcheck-postboot-241t01-boot08813499.txt` ĐÃ TỒN TẠI; chưa có
  POSTBOOT #191/#192 (T56-241 xử lý #192/#193 theo bàn giao). Hồi sinh DR
  (nếu có) thuộc T56-241/parent, T7 chỉ theo dõi (KHÔNG tự bật — cần
  parent/main agent).
- Hồi sinh VẪN BỊ CHẶN đối với T7 (không có đường ghi: cron tools cấm + không
  CLI + DB chỉ đọc); cần parent/main agent bật enabled=true cho job
  deterministic-doctor qua quản lý job của scheduler. Bảo vệ đồng bộ VẪN XONG
  (25/26 job cùng source vẫn chạy — theo T56-233; T7-241 không kiểm lại, ghi
  theo hồ sơ).

## §12. Gate W1/DECODE — T7-241: 0 vi phạm (1 cửa DECODE quan sát; lần ghi đầu BỊ CHẶN đúng luật)

- **W1: 0 vi phạm.** Không quan sát cửa W1 nào trong lúc T7 làm việc (không
  thấy W1-ACTIVE ở bất kỳ lần kiểm nào 23:42Z–00:32Z).
- **DECODE: 0 lần ghi của T7 rơi vào cửa.** T7 quan sát **1 cửa DECODE** trong
  đợt này (marker `hidden_files/DECODE-MEASURING`): **23:50:48Z–~00:27:06Z**
  (~36 phút — dài tương đương cửa dài nhất đợt 237/240, ~35–36 phút). T7 KHÔNG
  ghi gì trong cửa (chỉ đọc muse.db + file). Lần ghi appendix đầu tiên
  (~23:52Z) **BỊ GATE CHẶN đúng luật** (exit 1, không ghi gì) — bằng chứng gate
  hoạt động; T7 chạy waiter nền poll 30 s và ghi lại sau khi cửa đóng (~00:27Z).
- Mọi lần ghi (appendix241.py + chạy ra appendix241.txt, LIMITS này + .done +
  paths) đều kiểm gate 7 marker sạch trong CÙNG 1 lệnh exec với lệnh ghi (abort
  nếu marker hiện), theo quy tắc mới từ 235 (kiểm theo từng pha/lần chạy) + bài
  học F-234-T7-1/T7-2 (không dùng file tool riêng cho lần ghi).
- **Về bài học F-236-T4-13** ("không gộp kiểm gate + ghi trong cùng 1 exec"):
  trường hợp T4 là tiến trình quét dài 65 s chạy xuyên qua biên marker — lần
  kiểm đến quá muộn để chặn ghi. Các lần ghi của T7 đều là heredoc <1 s
  (kiểm → ghi cách nhau <1 s, không có bước dài ở giữa) nên kiểm-gộp-ghi là
  chặt nhất có thể đối với T7; T7 áp dụng đúng tinh thần bài học (không để
  bước dài nằm giữa kiểm và ghi) và kiểm lại marker sau mỗi lần ghi.
- **T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE; KHÔNG tự phán thay parent.**
  Parent phán ở §14.2-241.
- Các lần kiểm gate của T7 (7 marker: repo W1-ACTIVE + hidden W1-ACTIVE +
  round241-t4 W1-ACTIVE + round241-t4 DECODE-MEASURING + hidden
  DECODE-MEASURING + repo DECODE-MEASURING + repo hidden_files
  DECODE-MEASURING): 23:42:05Z SẠCH (lúc bắt đầu — boot #193 xác minh);
  23:50:47Z SẠCH; ~23:52Z **CÓ MARKER** (ghi appendix BỊ CHẶN — exit 1);
  23:53:52Z marker VẪN CÓ (chỉ đọc, không ghi); 00:27:06Z SẠCH (cửa đóng —
  waiter nền báo); 00:27:22Z SẠCH (refresh + kiểm nền); ghi appendix241.py +
  chạy ra appendix241.txt + ghi LIMITS này + .done + paths — kiểm gate sạch
  trong CÙNG 1 lệnh exec với lệnh ghi (abort nếu marker hiện).

## §13. Sự kiện ngoại lệ — summary fd0e55a1 SẠCH + 1 câu worker-log SAI THỨ TỰ

- **result_summary của run fd0e55a1 SẠCH (không mang narrative giả):**
  "Đợt 240 đã đóng sổ (T10-240): aggregate docs/PHASE9_ROUND240_LIMITS.md 57.457 B /
  c727609c (292 dòng), §1–§14.1 đầy đủ, §14.2 TRỐNG cho parent; .done 0 B; closing
  paths 2 entry. 12/12 cờ + T10 = 13th, hoàn tất trước hạn cứng 23:35:51Z. Số đếm:
  đợt 240 = 13/32/32/29; lũy kế 111–240 = 1.390/4.256/3.832/3.625; chờ push
  204–240 = 453/2.328/2.249/2.218; tổng 1–240 = 2.038/10.126/6.608/6.608. ...
  CA #69/#70/#71 KHÔNG TÍNH (NHẠY; chuỗi nhạy 2→5); OUTAGE #19 MỚI (gap
  6.601,551 s). (m) #187 FINAL = 1, #188 = RỖNG; ENOSPC #188–#191 UNDETERMINED
  (chuỗi 91→95). Replay #187 KHÔNG CHẠY... DECODE 41→42/43/44 (parent quyết);
  W1 GIỮ 0. ... Không push, không release tag." — KHỚP hồ sơ T7-240 + agg-240
  (số đếm là của T10-240, parent chốt khi đóng 240); KHÔNG nhận §14.2, KHÔNG
  có "RE-CLOSE"/pre-fill. T7 dùng làm nguồn phụ; verdict chỉ dùng
  job_runs/events/signals.
- **Log mở đợt 241 của worker — 1 câu SAI THỨ TỰ (xem §7):** reboot #192→#193
  "TRƯỚC khi prep agent của parent spawn (23:27:26Z)" — SAI (reboot 23:36:34Z,
  SAU spawn 548 s; spawn @23:27:26Z có thật, sid 2495). T7 chỉ ghi nhận, không
  dùng câu đó làm nền. Parent quyết. Các phần khác của log mở đợt (btime/boot_id
  #193, agg-240/GAP nền, #192 sống 7.321 s) KHỚP kiểm độc lập của T7.
- **GAP tăng trong đợt 241:** CHƯA TĂNG — vẫn 1.707.830 B / `74420718`, mtime
  20:44:55Z (tới §167; T01-241 chưa append §168 vì chờ parent viết §14.2-240).
  §164/§165/§166/§167 còn nguyên nội dung parent, KHÔNG có dấu hiệu lật
  (4 aggregate 234/235/236/237 đều giữ md5 parent: 006b7c5d / bb7c312c /
  414df610 / 53e243bd). T01-241 chưa nộp §168 lúc T7 viết LIMITS này.

## §14. Ghi chú + nguồn

- Boot #193 xác minh trực tiếp trên đĩa (btime 1796513794, boot_id
  `08813499-8b50-4d93-9c66-53719ca7cbf2`); #192 sống 7.321 s; #191 sống 4.134 s;
  reboot #191→#192 lần thứ 11, #192→#193 lần thứ 12 — cả 2 không lên kế hoạch;
  không có reboot mới trong lúc T7 làm việc (kiểm lại boot_id ngay trước khi
  viết LIMITS: vẫn 08813499). boot_id #192 CHƯA được T7 xác minh trực tiếp —
  T7 chỉ thấy #192 qua btime 1796506473 + gen `cron_boot_4a7d9a7f…`.
- Nguồn chuẩn: §14.2-237 BẢN PARENT (17 bullet (a)–(q), aggregate 98.487 B /
  `53e243bd`, parent đóng trong main chat 22:00 +07 05/12); T7 dùng
  (c)/(e)/(f)/(q)/(r)/(s) làm chuẩn. Đợt 237 là ĐỢT SẠCH #23; tổng điền sẵn =
  38; đợt sạch GIỮ 23 (theo (r)-237); chuỗi khớp parent-237 = 13 (theo GAP
  §166). Đợt 238 + 239 MẤT LƯỢT — KHÔNG phán đợt sạch/pre-fill cho 238/239
  (GAP §167). Đợt 240 đang được parent đóng (§14.2-240 TRỐNG lúc T7 kiểm
  00:27Z — agg-240 vẫn 57.457 B / `c727609c`).
- Hạn nộp cờ: trước ~02:00Z 06/12/2026 (hạn cứng đợt 02:35:51Z). T7 nộp cờ lúc
  ~00:33Z 06/12/2026 — trong hạn (chậm hơn thường lệ do 1 cửa DECODE kéo dài
  ~36 phút trong đợt 241).
- File đổi: `docs/PHASE9_ROUND241_T7_LIMITS.md` + `.done` (0 B) + evidence
  `hidden_files/round241-t7/appendix241.py` + `appendix241.txt` (154 check,
  0 FAIL). Paths: `phase9-round241-t7.txt` (2 entry). KHÔNG PUSH.
