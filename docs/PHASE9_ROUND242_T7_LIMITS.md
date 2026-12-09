# PHASE9 ROUND 242 — T7 LIMITS (CA / OUTAGE / (m)-thô / DR-theo-dõi)

Đợt 242 — đợt thứ 50 thực chạy theo hướng mới (Editing Core — nested clips phase 3).
Mở lượt cron 09:35 +07 06/12/2026 (run e3573788) trên boot #194.
Boot hiện tại #194 (btime 1796521068 = 01:37:48Z 06/12, boot_id `de6cc120-…` — T7 xác minh
trực tiếp từ /proc/stat + /proc/sys/kernel/random/boot_id; khớp log mở đợt 242 + T56-242).
Nguồn: muse.db đọc tươi 02:38Z – 02:46Z 06/12/2026 (job_runs / events / jobs / terminal_signals /
subagent_spawns).
Phương pháp kế thừa appendix241.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round242-t7/appendix242.py`
(155 check, 0 FAIL) + `appendix242.txt`.

## §1. Verdict — CA #73 KHÔNG TÍNH (đề xuất, NHẠY); KHÔNG CÓ OUTAGE MỚI

- **CA #73 KHÔNG TÍNH (đề xuất — T7-242).** Run 7b70952e SUCCEEDED, cf-cuối
  **9 s < 60** (finished 1796523956 = 02:25:56Z, 595 s TRƯỚC budget-end 02:35:51Z;
  claimed-cuối 1796523947). **NHẠY** — không viết-lại thì
  cf = 10.205 s (dispatch) / 10.121 s (requeue #193) / 2.838 s (requeue #194) → TÍNH;
  chuỗi verdict nhạy **6 → 7 (dài nhất từ trước đến nay)**. Họ CA **GIỮ 53 = 29S/16T/8F**.
  SUCCEEDED chain **3 → 4**. **claimed = finished − 9 s — NGOÀI khoảng mẫu (c2) 5..8 s**
  (lệch +1 s); T7 KHÔNG tự mở rộng khoảng, để parent quyết. Parent quyết ở §14.2-242.
- **CA #74 = run e3573788 (run này) — CHƯA PHÁN** (đang chạy; T7-243 phán khi
  run kết thúc).
- **OUTAGE: KHÔNG CÓ MỚI trong cả 2 cửa sổ.** Cửa sổ đợt 241 ĐẦY ĐỦ: gap max
  1.799,939 s; cửa sổ đợt 242 SƠ BỘ (snapshot 02:46Z): gap max 362,956 s.
  Tổng outage **GIỮ 19**. **Reboot #193→#194 (01:37:48Z) KHÔNG phải outage
  scheduler** — gap sự kiện quanh reboot chỉ 1.384,328 s; requeue +50,565 s;
  không mất slot HB/FP nào. Slot-lành KHÔNG LÀNH cả 2 cửa sổ (DR 0/3 + 0/0;
  chuỗi 0 → 0). Lũy kế HB 910 → 916, DR 482 → 482.
- **(m) thô:** #194 **50,565 / 50,637 / 50,691 ms** (MỚI — requeue LẦN 2 của run
  7b70952e); #193 **41,430 / 41,484 / 41,517 ms** (FINAL-eligible — run đã finished,
  legs KHÔNG ĐỔI so với T7-241); #192 FINAL = 1, #191/#190/#188 RỖNG FINAL (đã chốt
  ở (d)-241; T7-242 xác nhận lại ledger). → T2-242.
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-242 đang poll POSTBOOT #194, PASS GST + PASS apt; hồi sinh
  BỊ CHẶN đối với T7, cần parent/main agent bật).
- **Gate T7-242: 0 vi phạm W1/DECODE của T7** (1 cửa DECODE quan sát trong đợt —
  mở 02:49:36Z, T7 chờ cửa đóng rồi mới ghi LIMITS; lần ghi đầu BỊ GATE CHẶN
  đúng luật; mọi lần ghi đều kiểm gate 7 marker sạch trong CÙNG 1 lệnh exec với
  lệnh ghi; xem §12). T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #73 — run 7b70952e SUCCEEDED, cf-cuối 9 s → KHÔNG TÍNH (NHẠY)

- Run 7b70952e: rid `7b70952e-4908-458b-8f04-61dc7f44c295`; sched 1796513751 =
  23:35:51Z 05/12 (cron 06:35:51 +07 06/12 — run mở đợt 241); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `4b87caa6-4b1f-459f-ac13-4b8ac4333333` (boot #193, gen `cron_boot_9e0c9ae4…`);
  worker SAU REQUEUE #194 `115def17-f228-4b6d-9481-f8226462d0fb` (boot #194, gen
  `cron_boot_7cca352e…` — gen + worker ĐỀU BỊ VIẾT LẠI sau requeue #194).
- finished 1796523956 = 02:25:56Z 06/12 — **595 s TRƯỚC budget-end**
  1796524551 = 02:35:51Z (= hạn cứng đợt 241). claimed-cuối 1796523947 —
  9 s TRƯỚC finished. **cf-cuối = 9 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH;
  tiền lệ CA #67 — áp luật máy móc).
- Dispatch đúng giờ: dispatched eid 13575 @1796513751.091 = sched +0,091 s.
  Requeue sau reboot #193: eid 13576 @1796513835.430 = btime #193 + 41,430 s;
  dispatched eid 13577 @+41,484 s; reattached eid 13578 @+41,517 s.
  **Requeue LẦN 2 sau reboot #194: eid 13597 @1796521118.565 = btime #194 + 50,565 s;**
  dispatched eid 13598 @+50,637 s; reattached eid 13599 @+50,691 s (3 legs —
  xem §8). Succeeded event eid 13609 @finished + 0,077 s.
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796523955**
  (= finished − 1 s; created_at_utc = finished − 1 — KHÁC fd0e55a1: signal @finished + 0 s;
  producer 115def17, gen 7cca352e) — worker sống đến cuối và gửi thông báo
  THÀNH CÔNG cho main agent. result_summary TỒN TẠI (1.004 ký tự)
  — KHÔNG mang narrative giả (xem §13). error_text NULL.
- **Đã viết-lại:** claimed-cuối 1796523947 ≠ dispatch 1796513751, ≠ requeue #193
  1796513835 và ≠ requeue #194 1796521118 — claimed được viết lại về cuối
  (finished − 9 s). Không có event nào tại claimed (event gần nhất: HB succeeded
  eid 13608 @−612,910 s; succeeded 7b70952e eid 13609 @+9,077 s) → **trường hợp
  viết-lại-không-event thứ 24 (F-218)** — xem §9. **KHÔNG THUỘC mẫu (c2)**
  của c2d2b185 (finished − 5..8 s) — claimed = finished − 9 s, NGOÀI khoảng 1 s;
  T7 KHÔNG tự mở rộng khoảng (fail-closed), để parent quyết có mở rộng hay ghi mẫu mới.
- **NHẠY (lần thứ 7 liên tiếp nhạy, chuỗi nhạy 6 → 7 — dài nhất từ trước đến
  nay):** viết-lại thì cf = 9 s (KHÔNG TÍNH); không viết-lại thì cf = 10.205 s
  (dispatch) / 10.121 s (requeue #193) / 2.838 s (requeue #194) — cả ba ≥ 60 (TÍNH).
  Verdict phụ thuộc viết-lại. Đây là run ĐẦU TIÊN bị requeue 2 lần trong 1 đợt
  (sau #193 rồi #194) — cả 3 baseline không-viết-lại đều ≥ 60 nên tính nhạy
  KHÔNG phụ thuộc chọn baseline nào.
- Worker gốc 4b87caa6 spawn **13 lần** — 12 luồng đợt 241 @1796514116 (23:41:56Z,
  sid 2496–2507) + **T10-241 @1796523077 (02:11:17Z, sid 2508, child 6297ba97 —
  T7 xác định bằng prompt/final_response)**; T7-241 chỉ thấy 12 lần vì snapshot
  00:27Z trước khi T10 spawn. **LƯU Ý attribution:** spawn T10-241 ghi dưới
  parent_agent_id 4b87caa6 (worker GỐC) dù worker_agent_id của run đã viết lại
  thành 115def17 sau requeue #194 — attribution spawn GIỮ worker gốc, khác cột
  worker của job_runs (xem §13). Worker mới 115def17 spawn **0 lần**
  — chỉ hoàn tất run sau requeue, không spawn thêm.
- Flag: KHÔNG (flag_disp −604,091 s; flag_sched −604 s — claimed 604 s trước
  budget-end). Họ CA GIỮ 53 = 29S/16T/8F. SUCCEEDED chain 3 → 4 (tiền lệ CA #65:
  run SUCCEEDED KHÔNG TÍNH VẪN NỐI CHUỖI). Parent quyết ở §14.2-242.

## §3. Run e3573788 (run này) — đang chạy; CA #74 cho T7-243

- Run e3573788: rid `e3573788-df84-417a-9e65-7103226ac8cf`; sched 1796524551 =
  02:35:51Z 06/12 (cron 09:35:51 +07 06/12 — run mở đợt 242); status
  **running** (chưa finished — chưa phán CA); attempt 1; worker
  `02788731-9953-488d-a752-a446fb0aac30` (parent agent — worker của lượt mở đợt 242);
  gen `cron_boot_7cca352e…` (boot #194 — CÙNG gen với worker mới của 7b70952e
  sau requeue #194).
- Dispatch đúng giờ: dispatched eid 13611 @1796524551.091 = sched +0,091 s.
  started_at_utc = 1796524551 (= dispatch — chưa viết-lại; run đang chạy).
  claimed = sched (1796524551, chưa viết-lại — run đang chạy).
- Worker 02788731 spawn **12 lần** @1796524672 (02:37:52Z) — 12 luồng đợt 242
  (T7 kiểm độc lập `agent.subagent_spawns`; khớp log mở đợt 242).
- Terminal signal CHƯA CÓ (run đang chạy) — T7-243 kiểm lại.
  **CA #74 = run e3573788.**

## §4. Cửa sổ CA 7 ngày — 56 run; chuỗi A 14 dòng (5S/6T/3F, tổng 9.562)

- Cửa sổ định nghĩa [max−604800, max] = [1795919751, 1796524551] (max = sched
  run e3573788, đang chạy). **56 run** (was 56 — +1 vào (e3573788), −1 prune
  (a0227141), 7b70952e cập nhật finished/claimed/started; 268 vẫn chưa tạo). Span max−min =
  **604.800 s CHÍNH XÁC** (mô hình "min = max − 604.800" GIỮ — xem §10).
- Min 4bbe1671 (1795919751) MỚI — ở đúng max−604800; a0227141 (1795908951)
  ĐÃ BỊ PRUNE (0 hàng lúc kiểm lại ~02:45Z — hàng còn tồn tại lúc 02:40Z,
  prune có độ trễ vài phút, xem §10). Run 268 (sched 1796416551) VẪN KHÔNG CÓ HÀNG job_runs (xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **14 dòng, 5S/6T/3F, tổng 9.562**
  (was 15 dòng, 5S/7T/3F, tổng 9.702 — −1 dòng a0227141 cf 140 bị prune;
  7b70952e cf 9 sub-60, không vào A). AX (gồm cancelled): 15 dòng, tổng 10.694
  (was 16 / 10.834). Sub-60 (không cancelled): **22 run, tổng 257** (was 21 / 248 —
  +1: 7b70952e cf 9). Tổng cf toàn cửa sổ: **10.951** (= 9.562 + 257 + 1.132;
  chuyển: 11.082 − 140 + 9).
- Flag: theo dispatch 1 run (4bbe1671 +180,158 — KHÔNG ĐỔI); theo sched 5 run
  (4bbe1671 +679; 0e4c4886 +944; c3b94057 +104; 76b53138 +145;
  2b7decfc +457 — was 6, −1: a0227141 +358 bị prune). 7b70952e KHÔNG flag (−604,091/−604);
  e3573788 KHÔNG flag (đang chạy). Min mới 4bbe1671 flag theo CẢ dispatch
  (+180,158) và sched (+679).

## §5. Phantom 18 + run 268 VẪN KHÔNG CÓ HÀNG + a0227141 BỊ PRUNE

- Phantom (claimed null): **18** = 15 cũ 241–258 + 265/266/267 (GIỮ — tập hợp
  giống hệt đợt 237/240/241; KHÔNG có backfill claimed mới giữa đợt 241 và 242).
- Phantom mới: 265/266/267 (9b388b86 / 7fc40a80 / e0a643e7 — không worker,
  không dispatch/claim). Run 266 finished muộn +1.056 s (phantom viết muộn —
  giống 253/255/257 +358/+360 s). Run 265/267 finished = sched (+0 s).
- Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm
  số CA (run 7b70952e = CA #73).
- **Run 268 (sched 1796416551 = 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG
  job_runs** — query job_runs theo scheduled_for_utc=1796416551 trên MỌI
  job_id = 0 hàng (đọc tươi 02:38Z); không có event nào trong slot
  20:35:51Z 04/12 (nằm trong gap #25 đợt 232, 17:35:51Z → 23:41:41Z);
  scheduler chết trong slot nên KHÔNG TẠO hàng, và không backfill sau khi
  hồi sinh (run c2d2b185 sched 23:35:51Z CÓ hàng). Kết luận: **hàng 268
  KHÔNG BAO GIỜ được tạo** (khác phantom — phantom CÓ hàng); không thể khôi
  phục từ DB; parent/T10 ghi nhận. Run 268 KHÔNG đếm là phantom, không
  chiếm số CA.
- **a0227141 BỊ PRUNE:** query job_runs theo run_id LIKE 'a0227141%' = 0 hàng
  (đọc tươi ~02:45Z) — run min cũ của đợt 241, sched 1795908951 nằm DƯỚI biên
  mới 1795919751 (thấp hơn 10.800 s / 1 slot). **LƯU Ý MỚI:** hàng a0227141 VẪN
  CÒN (1 hàng) lúc T7 kiểm 02:40Z, chỉ mất lúc kiểm lại ~02:45Z — prune CHẬM
  vài phút sau khi biên cửa sổ dịch (02:35:51Z), không xóa ngay tại thời điểm
  biên dịch. a8d80553 VẪN 0 hàng (kiểm lại độc lập) — prune đợt 241 đứng.

## §6. OUTAGE — cửa sổ đợt 241 ĐẦY ĐỦ: KHÔNG CÓ MỚI (gap max 1.799,939 s)

- Cửa sổ: dispatch run 7b70952e (eid 13575 @1796513751.091) → dispatch run
  e3573788 (eid 13611 @1796524551.091). Span **10.799,999 s = 3h00m00s**
  (gần đúng 3h — cả hai dispatch đều đúng giờ +0,091 s, chênh nhau −0,001 s).
- Events: **38 event** (eid 13574–13611), **14 nhóm, 13 gap l2f**:
  [84,339 / 278,537 / 219,809 / 1.799,919 / 1.580,276 / 219,224 / 1.799,939 /
  1.384,328 / 195,370 / 219,873 / 1.799,922 / 621,988 / 594,964].
  **Gap max 1.799,939 s; 0 gap > 1.900 s; 3 gap > 1.600 s** (1.799,919 /
  1.799,939 / 1.799,922 — cả ba là nhịp danh nghĩa HB→HB ~1.800 s). SQL lag()
  độc lập: **1.799,939191 s — KHỚP l2f** (raw max = grouped max — gap không có
  event bên trong).
- Nhóm [13574, 13575] cắt ngang cutoff đầu (reconciled 13574 @1796513751.059,
  0,032 s trước dispatch) — ghi riêng như đợt 234/235/236/237/240/241; 13574 thuộc cửa
  sổ trước. Nhóm [13610, 13611] cắt ngang cutoff cuối (reconciled 13610
  @1796524551.042, 0,049 s trước dispatch e3573788) — 13610 thuộc cửa sổ này
  theo quy ước nhóm (giống các đợt trước).
- **KHÔNG CÓ OUTAGE MỚI:** gap lớn nhất 1.799,939 s đúng bằng nhịp danh nghĩa
  HB→HB (1.800 s chẵn) — không phải downtime. Gap 1.384,328 s (HB 01:15:34Z →
  requeue #194 01:38:38Z) chứa reboot #193→#194 lúc 01:37:48Z — scheduler hồi
  sinh KỊP trước slot HB tiếp theo (01:50:50Z, finished 01:45:34Z đúng giờ)
  và FP-08 (01:41:54Z đúng giờ); KHÔNG mất slot HB/FP nào. Gap 84,339 s quanh
  reboot #192→#193 (xác nhận lại từ T7-241). Các gap ~1.580 s / ~220 s /
  ~195 s / ~622 s / ~595 s là nhịp FP/HB xen kẽ và khe trước dispatch/succeeded.
- Slot-health: HB **6/6 đúng giờ** (finished = sched − 316 s; KHÔNG có HB trễ
  nào — giống đợt 237/240/241); DR **0/3 slot** (00:00/01:00/02:00Z — chết); FP
  **3/3 slot đúng giờ** (feed-pulse-06/07/08; finished = sched).
  Cửa sổ **KHÔNG LÀNH** (DR 0/3) — chuỗi slot-lành **0 → 0 (GIỮ 0)**. Lũy kế
  HB **910 → 916** (6 run); DR **482 → 482** (GIỮ — 0 run). Ngưỡng 1.900 s:
  đợt 242 là đợt THỨ MƯỜI MỘT áp dụng đầy đủ có verdict OUTAGE của T7 (230, 231,
  232, 233, 234, 235, 236, 237, 240, 241, 242 — 238/239 mất lượt, không có T7).

## §7. OUTAGE — cửa sổ đợt 242 SƠ BỘ: KHÔNG CÓ MỚI (gap max 362,956 s)

- Cửa sổ SƠ BỘ: dispatch run e3573788 (eid 13611 @1796524551.091) → event mới
  nhất lúc snapshot 02:46Z (eid 13614 @1796524914.221). Span **363,130 s =
  6m03,130s** (đợt 242 vẫn đang chạy; T7-243 hoàn thiện cửa sổ này).
- Events: **5 event** (eid 13610–13614), **2 nhóm, 1 gap l2f**:
  [362,956].
  **Gap max 362,956 s; 0 gap > 1.900 s.** Gap duy nhất là khe dispatch → FP-09
  (02:41:54Z).
- Slot-health SƠ BỘ: HB **0/0** (slot tiếp theo 02:50:50Z chưa tới lúc snapshot);
  DR **0/0** (chưa có slot tròn giờ nào qua); FP **1/1 slot đúng giờ**
  (feed-pulse-09; finished = sched). Cửa sổ **KHÔNG LÀNH** (DR chết — 0 slot
  sống kể từ 01/12; cửa sổ chưa đầy đủ — T7-243 hoàn thiện). Lũy kế HB
  **916 → 916** (0 run mới trong cửa sổ sơ bộ); DR **482 → 482** (GIỮ — 0 run).
- **Tổng outage GIỮ 19** (KHÔNG CÓ MỚI trong cả 2 cửa sổ đợt 242).

## §8. (m) thô — #194 (MỚI) + #193 (FINAL-eligible) + #192/#191/#190/#188

- **(m) #194 THÔ 50,565 / 50,637 / 50,691 ms — MỚI.** Requeue eid 13597
  @1796521118.565 = btime #194 + 50,565 s; dispatched eid 13598 @+50,637 s;
  reattached eid 13599 @+50,691 s (run 7b70952e — bị requeue LẦN 2 sau reboot #194).
  → T2-242 chốt FINAL #194. CHỈ run 7b70952e requeue trong [btime #194, +600 s]
  — toàn bộ ledger [1796469992, 1796524551] chỉ có 4 event requeued_after_restart
  (eid 13472 #189, 13552 #192, 13576 #193, 13597 #194) — leg #194 duy nhất, không nhầm run.
- Scheduler hồi sinh sau reboot #194: requeue +50,565 s — **CHẬM hơn #193
  (+41,430 s) nhưng NHANH hơn #192 (+51,405 s)**; reboot giữa đợt, run đang chạy
  13 luồng (12 + T10); vẫn hồi phục kịp slot HB tiếp theo. Không có leg requeue
  nào khác cho bất kỳ run nào sau btime #194.
- **(m) #193 FINAL-eligible 41,430 / 41,484 / 41,517 ms — legs KHÔNG ĐỔI.**
  Requeue eid 13576 @1796513835.430 = btime #193 + 41,430 s; dispatched eid 13577
  @+41,484 s; reattached eid 13578 @+41,517 s (run 7b70952e). Run ĐÃ FINISHED
  (02:25:56Z) → T2-242 chốt FINAL #193 = 1. CHỈ run 7b70952e requeue trong
  [btime #193, +600 s] — leg #193 duy nhất, không nhầm run.
- **(m) #192 FINAL = 1** (đã chốt ở (d)-241 — 3 legs 51,405/51,455/51,496 ms,
  eids 13552/13553/13554, run fd0e55a1 duy nhất; T7-242 xác nhận lại ledger).
  **(m) #191 RỖNG FINAL + (m) #190 RỖNG FINAL + (m) #188 RỖNG FINAL** (đã chốt
  ở (d)-241; T7-242 xác nhận lại ledger lần 4 cho #188: không có requeue nào
  ngoài 4 event trên).
- **LƯU Ý PHƯƠNG PHÁP (quan trọng cho T2-242):** query cột
  started_at < btime < finished_at trả **0 hàng cho cả #193 lẫn #194** (giống
  #186/#187/#189/#192) — vì started_at_utc BỊ VIẾT LẠI về giờ requeue (7b70952e:
  1796513835 sau #193, rồi 1796521118 sau #194 — đều sau btime). Cột started/finished KHÔNG
  dùng được để phán "nằm ngang"; phải dùng event (dispatched trước btime +
  requeue sau btime + finished sau btime) như trên. 7b70952e NẰM NGANG reboot
  #193 VÀ #194 theo EVENT (dispatched trước cả 2 btime, requeue sau mỗi btime,
  finished sau cả 2 btime) → T2-242 có thể chốt FINAL cả #193 lẫn #194.
- **n (m): 94/111 sau (d)-241; nếu T2-242 chốt FINAL #193 = 1 → 95/112;
  nếu chốt thêm FINAL #194 = 1 → 96/113 — T2 QUYẾT**, T7 chỉ giao số thô +
  tính FINAL-eligible (cả 2 leg đều đầy đủ, run đã finished).
- **(m) #189 FINAL = 1** (đã chốt ở (d)-241 — 3 legs 43,046/43,108/43,171 ms,
  eids 13472/13473/13474, run 8bdc2bf4 duy nhất). **(m) #187 FINAL = 1**
  (đã chốt ở (d)-240 — 3 legs 47,496/47,565/47,601 ms).
  **(m) #186 FINAL = 1** (đã chốt ở (d)-237 — n 90/107 → 91/108).
  **(m) #185 RỖNG** (đã có từ T7-235 — FINAL #185 = RỖNG ở (d)-235).
  **(m) #184 FINAL = 1** (đã chốt ở (d)-235 — 3 legs 43,015/43,101/43,147 ms).
- Tuổi thọ: #193 sống **7.274 s** (23:36:34Z → 01:37:48Z — NGẮN HƠN #192: 7.321 s);
  #194 uptime 3.976 s lúc kiểm boot_id 02:44:04Z (~4.092 s lúc snapshot 02:46Z);
  reboot #193→#194 lần thứ 13 — KHÔNG lên kế hoạch (theo log mở đợt 242 + hồ
  sơ parent).

## §9. F-218 — tổng 23 → 24; chuỗi liên tiếp 3 → 4; mẫu (c2) KHÔNG mở rộng

- Tổng trường hợp viết-lại-không-event **23 → 24** (run 7b70952e MỚI).
- **7b70952e là trường hợp thứ 24** (chuỗi 3 → 4): claimed-cuối 1796523947
  không có event nào — event gần nhất: HB succeeded eid 13608 @−612,910 s;
  succeeded 7b70952e eid 13609 @+9,077 s.
- 24 trường hợp tích lũy: 228, 229, 230, 232, 233, 234, 235, 236, 237, 238,
  239, 259, 260, 261, 262, 263, c2d2b185, 7f614cad, c1d8e8b8, 917d0ef6, 4b8f96db,
  7d25f2d2, fd0e55a1; nay thêm 7b70952e = 24.
- **Chuỗi liên tiếp 3 → 4** (fd0e55a1 nối tiếp 3; 7b70952e nối tiếp 4).
- Run 264 VẪN KHÔNG phải trường hợp (claimed = dispatch; event dispatched
  eid 13256 @claimed+0,066 s TỒN TẠI).
- **7b70952e KHÔNG THUỘC mẫu (c2)** của c2d2b185: claimed = finished − 9 s, nằm
  NGOÀI khoảng finished − 5..8 s (lệch +1 s) — trường hợp (c2) VẪN 4 (sau
  c2d2b185 −8 s; 917d0ef6 −7 s; 4b8f96db −8 s; fd0e55a1 −6 s). T7 KHÔNG tự mở
  rộng khoảng 5..8 s thành 5..9 s (fail-closed) — parent quyết có mở rộng hay
  ghi mẫu mới. e3573788 chưa có claimed-cuối (đang chạy) — T7-243 kiểm.

## §10. F-219 — 4bbe1671 SỐNG ở đúng max−604800; luật "<" THẮNG

- **4bbe1671 (min mới, sched 1795919751) SỐNG ở đúng max−604800**
  (sched 1795919751 = 1796524551−604800 chính xác) → luật "<" dẫn **17–3
  (20 đợt)**; thắng lại sau lần thua duy nhất đợt 234 (ac333976 bị prune);
  đợt 241 luật "<" cũng thắng (a0227141 sống ở biên).
- **1 run BỊ PRUNE:** a0227141 (min cũ, sched 1795908951) — nằm dưới biên mới
  1795919751 (thấp hơn 10.800 s / 1 slot) → bị prune (query = 0 hàng lúc kiểm
  lại ~02:45Z). **LƯU Ý MỚI về độ trễ prune:** hàng a0227141 VẪN CÒN (1 hàng)
  lúc T7 kiểm 02:40Z, chỉ mất lúc kiểm lại ~02:45Z — prune CHẬM vài phút sau
  khi biên cửa sổ dịch (02:35:51Z), không xóa ngay. Cơ chế prune VẪN CHƯA XÁC
  ĐỊNH chi tiết — nay biết thêm: có độ trễ cỡ phút.
- **Mô hình "min = max − 604.800" GIỮ** (span 604.800 s chính xác; 1 run rời
  cửa sổ do cửa sổ dịch); cơ chế prune VẪN CHƯA XÁC ĐỊNH chi tiết.
- Thống kê bảng (đọc tươi ~02:46Z): vcut_runs **56 hàng** [1795919751,
  1796524551] (was 56 [1795908951, 1796513751]; +1 vào (e3573788), −1 prune
  (a0227141), net 0); heartbeat_runs **227 hàng** [1795920650, 1796523650]
  (was 227 [1795909850, 1796512850]; −6 prune + 6 mới, net 0 — biên dịch đúng
  10.800 s / 6 slot); dr_runs **52 hàng** với sched ≥ 1795919751 [1795921200,
  1796119200] (was 55 với sched ≥ 1795908951; −3 do biên cửa sổ dịch, max KHÔNG
  ĐỔI); events **1.489 hàng**, min_eid 12.126 (was 12.084, +42), max_eid 13.614
  (was 13.584, +30; net −12 = −42 prune đầu thấp + 30 mới — đọc trước event
  sau 13614); terminal_signals **32 hàng** (was 31; +1 mới là signal
  7b70952e @1796523955, −0 prune đầu thấp; max ts 1796523955).

## §11. DR — VẪN TẮT (T56-242 đang poll POSTBOOT #194)

- Job `deterministic-doctor`: **enabled=false** (đọc tươi 02:38Z 06/12) —
  KHÔNG ĐỔI so với T7-237 §S5 / T7-240 / T7-241. next_run_at_utc 1796288400 (09:00:00Z
  03/12 — ĐÃ QUÁ HẠN); last_run/last_success 1796119200 (10:00:00Z 01/12);
  fails 0; updated 1796298100; blocked NULL.
- DR job_runs: **52 hàng** với sched ≥ 1795919751, max sched 1796119200 —
  KHÔNG có run DR mới (was 55 hàng — −3 do biên cửa sổ dịch, max KHÔNG ĐỔI).
- **round242-t56/ ĐÃ TỒN TẠI** lúc T7 kiểm (~02:44Z): T56-242 đang poll
  POSTBOOT #194 (`replay-watch-242.log` + `t56-postboot-poll0-de6cc120.log` —
  boot de6cc120, btime 01:37:48Z; poll log: PASS GST (đủ isomp4 + libav) +
  PASS apt (đủ 13 package WebKit/GST) — "ĐỦ ĐIỀU KIỆN chạy WebKit";
  replay-watch poll dpkg_lines=1519, md5 a42fc380 ổn định 02:43–02:44Z).
  Hồi sinh DR (nếu có) thuộc T56-242/parent, T7 chỉ theo dõi (KHÔNG tự bật — cần
  parent/main agent).
- Hồi sinh VẪN BỊ CHẶN đối với T7 (không có đường ghi: cron tools cấm + không
  CLI + DB chỉ đọc); cần parent/main agent bật enabled=true cho job
  deterministic-doctor qua quản lý job của scheduler. Bảo vệ đồng bộ VẪN XONG
  (25/26 job cùng source vẫn chạy — theo T56-233; T7-242 không kiểm lại, ghi
  theo hồ sơ).

## §12. Gate W1/DECODE — T7-242: 0 vi phạm (1 cửa DECODE quan sát; lần ghi đầu BỊ CHẶN đúng luật)

- **W1: 0 vi phạm.** Không quan sát cửa W1 nào trong lúc T7 làm việc (không
  thấy W1-ACTIVE ở bất kỳ lần kiểm nào 02:38Z–02:53Z).
- **DECODE: 0 lần ghi của T7 rơi vào cửa.** T7 quan sát **1 cửa DECODE** trong
  đợt này (marker `hidden_files/DECODE-MEASURING` mở 02:49:36Z, đóng trong khoảng 02:51:29Z–02:53:31Z (~2–4 phút — NGẮN hơn nhiều so với cửa ~36 phút đợt 240/241),
  T7 chờ cửa đóng rồi mới ghi LIMITS). T7 KHÔNG ghi gì trong cửa (chỉ đọc
  muse.db + file). Lần ghi LIMITS đầu tiên (~02:50Z) **BỊ GATE CHẶN đúng luật**
  (exit 1, không ghi gì) — bằng chứng gate hoạt động; T7 chạy waiter nền poll
  30 s và ghi lại sau khi cửa đóng. Mọi lần ghi (appendix242.py + chạy ra
  appendix242.txt, LIMITS này + .done + paths) đều kiểm gate 7 marker sạch trong
  CÙNG 1 lệnh exec với lệnh ghi (abort nếu marker hiện), theo quy tắc mới từ 235
  (kiểm theo từng pha/lần chạy) + bài học F-234-T7-1/T7-2 (không dùng file tool riêng cho lần ghi).
- Mọi lần ghi đều là heredoc <1 s (kiểm → ghi cách nhau <1 s, không có bước dài
  ở giữa) nên kiểm-gộp-ghi là chặt nhất có thể đối với T7; T7 áp dụng đúng tinh
  thần bài học F-236-T4-13 (không để bước dài nằm giữa kiểm và ghi) và kiểm lại
  marker sau mỗi lần ghi.
- **T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE; KHÔNG tự phán thay parent.**
  Parent phán ở §14.2-242.
- Các lần kiểm gate của T7 (7 marker: repo W1-ACTIVE + hidden W1-ACTIVE +
  round242-t4 W1-ACTIVE + round242-t4 DECODE-MEASURING + hidden
  DECODE-MEASURING + repo DECODE-MEASURING + repo docs DECODE-MEASURING):
  02:38Z SẠCH (lúc bắt đầu — boot #194 xác minh); 02:44Z SẠCH (kiểm 5 marker
  trước khi đọc poll log T56); 02:45Z SẠCH (ghi appendix242.py); 02:46Z SẠCH
  (ghi lại appendix242.py sau khi sửa wording uptime + chạy ra appendix242.txt);
  ~02:50Z **CÓ MARKER** (ghi LIMITS BỊ CHẶN — exit 1, không ghi gì);
  02:53Z SẠCH (cửa đóng — waiter nền báo; ghi LIMITS này + .done + paths —
  kiểm gate sạch trong CÙNG 1 lệnh exec với lệnh ghi, abort nếu marker hiện).

## §13. Sự kiện ngoại lệ — summary 7b70952e SẠCH + attribution spawn T10-241

- **result_summary của run 7b70952e SẠCH (không mang narrative giả):**
  "Đợt 241 (Editing Core — nested clips phase 2 + fix R-240-1/R-240-2) đã đóng sổ
  trước hạn cứng 02:35:51Z. 12/12 cờ + P2-postfix + T10 = 14th. Aggregate
  docs/PHASE9_ROUND241_LIMITS.md 49.051 B / ea592598, 283 dòng, §14.2 trống cho
  parent. Số đếm T10: đợt 241 = 14 batch / 46 entry / 46 đường dẫn / 33 file mới.
  Lũy kế 111–241 = 1.404/4.302/3.872/3.657. Chờ push 204–241 = 467/2.374/2.289/2.250.
  ... Sản phẩm chính: fix R-240-1/R-240-2 đã áp (aselect gte + amix normalize=0),
  parity nhiều lá 0,013 dB ĐẠT; tone/vid parity ĐẠT; volkey A/B ĐẠT; phát hiện
  nguyên nhân S1 WebKit = renderer chết; điều tra playFalse xong (điểm lỗi C3-LOOP,
  hướng sửa (A) đã nộp). Reboot #193→#194 giữa đợt, lần 13. ... GAP 09cc6649
  không đổi. ... TẤT CẢ FLAGS + T10 HOÀN THÀNH, KHÔNG PUSH. Parent §14.2-240 đã
  đóng (ĐỢT SẠCH #24) với số ADOPTED 13/32/31/28." — KHỚP hồ sơ T10-241 + agg-241
  TRƯỚC khi parent viết §14.2 (49.051 B / ea592598, 283 dòng, §14.2 TRỐNG —
  đúng trạng thái lúc T10 đóng 02:24Z; parent sau đó đóng thành 73.372 B /
  30bba8a5); KHÔNG nhận §14.2, KHÔNG có "RE-CLOSE"/pre-fill. Terminal-signal
  message trùng nội dung này. T7 dùng làm nguồn phụ; verdict chỉ dùng
  job_runs/events/signals.
- **Attribution spawn T10-241 (quan sát DB, xem §2):** spawn thứ 13 của worker
  4b87caa6 (sid 2508, child 6297ba97, @02:11:17Z — T10-241, xác định bằng
  prompt "Bạn là T10-241…" + final_response "Báo cáo đóng sổ đợt 241…") ghi dưới
  parent_agent_id 4b87caa6 (worker GỐC boot #193) DÙ run đã requeue sang worker
  115def17 (boot #194) lúc 01:38:38Z, và job_runs.worker_agent_id đã viết lại
  thành 115def17. Attribution spawn GIỮ worker gốc — T7 ghi nhận như quan sát,
  không suy diễn cơ chế; parent/T2 quyết có ảnh hưởng gì đến cách đếm spawn
  sau requeue không. Không ảnh hưởng verdict CA #73 (spawn count chỉ là bằng
  chứng phụ).
- **GAP tăng trong đợt 242:** T01-242 append §169 lúc 02:44Z (GAP 1.722.760 B /
  `09cc6649` → 1.745.240 B / `8e0c1d64`) — đổi hợp lệ, theo §14.2-241 bản parent
  (gồm đính chính mốc gỡ marker DECODE 00:26:51Z bằng append, không viết lại
  §168). §164/§165/§166/§167/§168 còn nguyên nội dung parent, KHÔNG có dấu hiệu lật
  (6 aggregate 234/235/236/237/240/241 đều giữ md5 parent: 006b7c5d / bb7c312c /
  414df610 / 53e243bd / f22e49f2 / 30bba8a5).

## §14. Ghi chú + nguồn

- Boot #194 xác minh trực tiếp trên đĩa (btime 1796521068, boot_id
  `de6cc120-d853-483f-a8d5-50a5f5f49377`); #193 sống 7.274 s; #192 sống 7.321 s;
  reboot #193→#194 lần thứ 13 — KHÔNG lên kế hoạch;
  không có reboot mới trong lúc T7 làm việc (kiểm lại boot_id ngay trước khi
  viết LIMITS: vẫn de6cc120). boot_id #193 `08813499-…` do T7-241 xác minh trực tiếp;
  boot_id #192 CHƯA được T7 xác minh trực tiếp — T7 chỉ thấy #192 qua btime
  1796506473 + gen `cron_boot_4a7d9a7f…`.
- Nguồn chuẩn: §14.2-241 BẢN PARENT (17 bullet (a)–(q), aggregate 73.372 B /
  `30bba8a5`, parent đóng trong main chat 09:25 +07 06/12); T7 dùng
  (c)/(d)/(p)/(q) làm chuẩn. Đợt 241 là ĐỢT SẠCH #25; tổng điền sẵn =
  38; đợt sạch GIỮ 25 (theo (q)-241); chuỗi khớp parent-241 = 17 (theo GAP
  §169). Đợt 238 + 239 MẤT LƯỢT — KHÔNG phán đợt sạch/pre-fill cho 238/239
  (GAP §167/§169). Đợt 242 đang chạy (§14.2-242 TRỐNG — T10-242 chưa đóng).
- Hạn nộp cờ: trước ~05:00Z 06/12/2026 (hạn cứng đợt 05:35:51Z). T7 nộp cờ lúc
  ~02:53Z 06/12/2026 — trong hạn (chậm hơn thường lệ do 1 cửa DECODE mở
  02:49:36Z trong đợt 242).
- File đổi: `docs/PHASE9_ROUND242_T7_LIMITS.md` + `.done` (0 B) + evidence
  `hidden_files/round242-t7/appendix242.py` + `appendix242.txt` (155 check,
  0 FAIL). Paths: `phase9-round242-t7.txt` (2 entry). KHÔNG PUSH.
