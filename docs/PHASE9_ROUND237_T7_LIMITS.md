# PHASE9 ROUND 237 — T7 LIMITS (CA / OUTAGE / (m)-thô / DR-theo-dõi)

Đợt 237 — đợt thứ 47 theo hướng mới (Editing Core — Audio Mixer tiếp).
Mở lượt cron 18:35 +07 05/12/2026 (run 8bdc2bf4) trên boot #188.
Boot hiện tại #188 (btime 1796469992 = 11:26:32Z, boot_id `c46bc7b6-…` — T7 xác minh
trực tiếp từ /proc/stat + /proc/sys/kernel/random/boot_id; khớp (f)-236 về #187).
Nguồn: muse.db đọc tươi 11:43–11:47Z 05/12/2026 (job_runs / events / jobs / terminal_signals).
Phương pháp kế thừa appendix236.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round237-t7/appendix237.py`
(115 check, 0 FAIL) + `appendix237.txt`.

## §1. Verdict — CA #68 KHÔNG TÍNH (đề xuất, NHẠY); OUTAGE KHÔNG CÓ MỚI

- **CA #68 KHÔNG TÍNH (đề xuất — T7-237).** Run 917d0ef6 SUCCEEDED, cf-cuối
  **7 s < 60** (finished 1796469869 = 11:24:29Z; claimed-cuối 1796469862).
  Họ CA **GIỮ 53 = 29S/16T/8F**. SUCCEEDED chain **0 → 1**. **NHẠY**
  — lần thứ 2 liên tiếp nhạy (sau #67); viết-lại thì cf = 7 s → KHÔNG TÍNH;
  không viết-lại thì cf = 10.062 s (dispatch) / 6.836 s (requeue) → TÍNH;
  chuỗi verdict nhạy **1 → 2**. Parent quyết ở §14.2-237.
- **OUTAGE: KHÔNG CÓ MỚI.** Cửa sổ đợt 236 (dispatch run 917d0ef6 → dispatch
  run 8bdc2bf4, 10.743,400 s = 2h59m03s): 34 event, 13 nhóm, 12 gap l2f,
  **gap max 1.800,000 s**, **0 gap > 1.900 s** (gap max là nhịp danh nghĩa
  HB→HB đúng 1.800 s). SQL lag() độc lập 1.800,000256 s KHỚP l2f. Tổng outage
  **GIỮ 18**. Slot-lành KHÔNG LÀNH (HB 6/6 đúng giờ; DR 0/3; FP 3/3 đúng giờ;
  chuỗi 0 → 0). Lũy kế HB 880 → 886, DR 482 → 482.
- **(m) thô:** #187 **47,496 / 47,565 / 47,601 ms** (MỚI — 3 legs; requeue sau
  reboot #187 chỉ +47,5 s, scheduler hồi sinh NHANH); #186 **46,728 / 46,798 /
  46,826 ms** (kiểm lại — KHÔNG ĐỔI; CHỈ run c1d8e8b8 nằm ngang reboot #186
  theo event → T2-237 có thể chốt FINAL); #188 **SƠ BỘ RỖNG** (0 event requeue
  sau btime #188 — T7-238 xác nhận lại); #185 **RỖNG** (đã có).
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-237 chưa xuất hiện trên đĩa lúc T7 kiểm — chưa có POSTBOOT
  #187/#188; hồi sinh BỊ CHẶN đối với T7, cần parent/main agent bật).
- **SỰ KIỆN NGOẠI LỆ — signal/result_summary của run 917d0ef6 mang narrative
  pre-fill #38 (LỖI THỜI, xem §10):** ghi lúc finished 11:24:29Z, TRƯỚC khi
  parent viết lại aggregate-236 lúc 11:36:34Z (93.820 B / `414df610`, 17 bullet).
  T7 KHÔNG dùng signal làm nền; nền chính thức vẫn là §14.2-236 BẢN PARENT
  (T7 xác minh md5 trực tiếp 2 lần: lúc bắt đầu và trước khi viết LIMITS này).
  GAP §165 xác nhận narrative parent. Parent phán xử nếu cần.
- **Gate T7-237: 0 vi phạm W1/DECODE của T7** (mọi lần ghi đều kiểm gate 7
  marker sạch trong CÙNG 1 lệnh exec với lệnh ghi; viết <1 s nên kiểm-gộp-ghi
  là chặt nhất — không có tiến trình dài giữa kiểm và ghi, xem §9). T7 KHÔNG
  tự ghi chuỗi 0-vi phạm DECODE — parent phán (chuỗi DECODE 39 theo (h)-236).

## §2. CA #68 — run 917d0ef6 SUCCEEDED, cf-cuối 7 s → KHÔNG TÍNH (NHẠY)

- Run 917d0ef6: rid `917d0ef6-5398-4096-bcf1-039ed19162f5`; sched 1796459751 =
  08:35:51Z 05/12 (cron 15:35:51 +07 — run mở đợt 236); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker
  `f59523c3-a367-4a21-88d2-fd5dc59ebbe4`; gen `cron_boot_5e9301a0…`
  (boot #187 — gen sau requeue; KHÁC gen c1d8e8b8 `cron_boot_125d671a…` của
  boot #186).
- finished 1796469869 = 11:24:29Z 05/12 — **682 s TRƯỚC budget-end**
  1796470551 = 11:35:51Z (= hạn cứng đợt 236). claimed-cuối 1796469862 —
  7 s TRƯỚC finished. **cf-cuối = 7 s < 60 → KHÔNG TÍNH** (luật CA đứng:
  cf-cuối ≥ 60 mới TÍNH; tiền lệ CA #50/#56 — áp luật máy móc).
- Dispatch trễ: dispatched eid 13418 @1796459807.731 = sched +56,731 s (do run
  trước c1d8e8b8 timeout 56 s sau hạn cứng đợt 235). Requeue sau reboot #187:
  eid 13428 @1796463033.496 = btime #187 + 47,496 s; dispatched eid 13429
  @+47,565 s; reattached eid 13430 @+47,601 s (3 legs — xem §5). Succeeded
  event eid 13449 @finished + 0,926 s.
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796469869**
  (= finished chính xác) — worker sống đến cuối và gửi thông báo THÀNH CÔNG
  cho main agent, KHÁC run 264 (không có signal — worker chết trước khi gửi)
  và KHÁC c1d8e8b8 (`notify_main_agent_failed`). result_summary TỒN TẠI
  (không NULL như c2d2b185) — xem §10 về nội dung LỖI THỜI. error_text NULL.
- **Đã viết-lại:** claimed-cuối 1796469862 ≠ dispatch 1796459807 và ≠ requeue
  1796463033 — claimed được viết lại về cuối (finished − 7 s). Không có event
  nào tại claimed (event gần nhất: succeeded HB eid 13448 @−527,909 s;
  succeeded eid 13449 @+7,926 s) → **trường hợp viết-lại-không-event thứ 20
  (F-218)** — xem §6. **Thuộc mẫu (c2)** của c2d2b185 (finished − 5..8 s) —
  trường hợp (c2) thứ 2.
- **NHẠY (lần thứ 2 liên tiếp nhạy, chuỗi nhạy 1 → 2):** viết-lại thì cf = 7 s
  (KHÔNG TÍNH); không viết-lại thì cf = 10.062 s (dispatch) hoặc 6.836 s
  (requeue) — cả hai ≥ 60 (TÍNH). Verdict phụ thuộc viết-lại.
- Flag: KHÔNG (flag_disp −745,731 s; flag_sched −689 s — claimed 689 s trước
  budget-end). Họ CA GIỮ 53 = 29S/16T/8F. SUCCEEDED chain 0 → 1 (tiền lệ
  CA #65: run SUCCEEDED KHÔNG TÍNH VẪN NỐI CHUỖI — c2d2b185: 3 → 4; #67
  TIMEOUT đã đứt chuỗi về 0). Parent quyết ở §14.2-237 (cả verdict lẫn chuỗi
  nhạy).

## §3. Cửa sổ CA 7 ngày — 56 run; chuỗi A 18 dòng (6S/8T/4F, tổng 10.304)

- Cửa sổ định nghĩa [max−604800, max] = [1795865751, 1796470551] (max = sched
  run 8bdc2bf4, đang chạy). **56 run** (was 56 — +1 vào (8bdc2bf4), −1 prune
  (29d27415), 268 vẫn chưa tạo). Span max−min = **604.800 s CHÍNH XÁC** (mô
  hình "min = max − 604.800" GIỮ — xem §7).
- Min 4797ed0b (1795865751) MỚI — ở đúng max−604800; 29d27415 (1795854951) ĐÃ
  BỊ PRUNE (0 hàng). Run 268 (sched 1796416551) VẪN KHÔNG CÓ HÀNG job_runs
  (xem §3.1).
- Chuỗi A (cf ≥ 60, không cancelled): **18 dòng, 6S/8T/4F, tổng 10.304**
  (was 19 dòng, 7S/8T/4F, tổng 10.389 — −1 dòng 29d27415 cf 85 bị prune;
  917d0ef6 cf 7 không vào A). AX (gồm cancelled): 19 dòng, tổng 11.436
  (was 20 / 11.521). Sub-60 (không cancelled): **18 run, tổng 215** (was 17 /
  208 — +1: 917d0ef6 cf 7). Tổng cf toàn cửa sổ: **11.651**
  (= 10.304 + 215 + 1.132; chuyển: 11.729 − 85 + 7).
- Flag: theo dispatch 1 run (4bbe1671 +180,158 — KHÔNG ĐỔI); theo sched 6 run
  (a0227141 +358; 4bbe1671 +679; 0e4c4886 +944; c3b94057 +104; 76b53138 +145;
  2b7decfc +457 — KHÔNG ĐỔI). 917d0ef6 KHÔNG flag (−745,731/−689). 8bdc2bf4
  KHÔNG flag (đang chạy). Min mới 4797ed0b KHÔNG flag (−875/−875).

### §3.1. Phantom 18 + run 268 VẪN KHÔNG CÓ HÀNG (điều tra)

- Phantom (claimed null): **18** = 15 cũ 241–258 + 265/266/267 (GIỮ — tập hợp
  giống hệt đợt 236; KHÔNG có backfill claimed mới giữa đợt 236 và 237).
- Phantom mới: 265/266/267 (9b388b86 / 7fc40a80 / e0a643e7 — không worker,
  không dispatch/claim). Run 266 finished muộn +1.056 s (phantom viết muộn —
  giống 253/255/257 +358/+360 s). Run 265/267 finished = sched (+0 s).
- Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm
  số CA (run 917d0ef6 = CA #68).
- **Run 268 (sched 1796416551 = 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG
  job_runs** — query job_runs theo scheduled_for_utc=1796416551 trên MỌI
  job_id = 0 hàng (đọc tươi 11:43Z); không có event nào trong slot
  20:35:51Z 04/12 (nằm trong gap #25 đợt 232, 17:35:51Z → 23:41:41Z);
  scheduler chết trong slot nên KHÔNG TẠO hàng, và không backfill sau khi
  hồi sinh (run c2d2b185 sched 23:35:51Z CÓ hàng). Kết luận: **hàng 268
  KHÔNG BAO GIỜ được tạo** (khác phantom — phantom CÓ hàng); không thể khôi
  phục từ DB; parent/T10 ghi nhận. Run 268 KHÔNG đếm là phantom, không
  chiếm số CA.

## §4. OUTAGE — cửa sổ đợt 236: KHÔNG CÓ MỚI (gap max 1.800,000 s)

- Cửa sổ: dispatch run 917d0ef6 (eid 13418 @1796459807.731) → dispatch run
  8bdc2bf4 (eid 13451 @1796470551.130). Span **10.743,400 s = 2h59m03s** (ngắn
  hơn slot 3h đúng 56,600 s — 917d0ef6 dispatch trễ 56,731 s sau sched vì
  c1d8e8b8 timeout 56 s sau hạn cứng, trong khi 8bdc2bf4 dispatch đúng giờ
  +0,130 s).
- Events: **34 event** (eid 13418–13451), **13 nhóm, 12 gap l2f**:
  [306,317 / 219,852 / 1.800,000 / 899,295 / 680,467 / 219,812 /
  1.799,724 / 1.579,919 / 219,779 / 1.799,968 / 535,834 / 681,152].
  **Gap max 1.800,000 s; 0 gap > 1.900 s; 3 gap > 1.600 s** (1.800,000 /
  1.799,724 / 1.799,968 — cả ba là nhịp danh nghĩa HB→HB ~1.800 s). SQL lag()
  độc lập: **1.800,000256 s — KHỚP l2f** (raw max = grouped max — gap không có
  event bên trong).
- Nhóm [13417, 13418] cắt ngang cutoff (timeout 13417 @1796459807.690,
  0,041 s trước dispatch) — ghi riêng như đợt 234/235/236; 13417 thuộc cửa sổ
  trước.
- **KHÔNG CÓ OUTAGE MỚI:** gap lớn nhất 1.800,000 s đúng bằng nhịp danh nghĩa
  HB→HB (1.800 s chẵn) — không phải downtime. Gap 899,295 s (HB 08:35:34Z →
  requeue #187) cho thấy scheduler hồi sinh NHANH sau reboot #187 (requeue
  +47,5 s — giống sau reboot #186: +46,7 s). Các gap ~1.580 s / ~220 s /
  ~680 s là nhịp FP/HB xen kẽ và khe trước dispatch.
- Slot-health: HB **6/6 đúng giờ** (finished = sched − 316 s; KHÔNG có HB trễ
  nào — giống đợt 236); DR **0/3 slot** (09:00/10:00/11:00Z — chết); FP
  **3/3 đúng giờ** (feed-pulse-15/16/17; finished = sched; feed-pulse-18
  @1796470915 nằm NGOÀI cửa sổ — sau dispatch 8bdc2bf4 — không đếm).
  Cửa sổ **KHÔNG LÀNH** (DR 0/3) — chuỗi slot-lành **0 → 0 (GIỮ 0)**. Lũy kế
  HB **880 → 886** (6 run); DR **482 → 482** (GIỮ — 0 run). Ngưỡng 1.900 s:
  đợt 237 là đợt THỨ TÁM áp dụng đầy đủ (230, 231, 232, 233, 234, 235, 236,
  237).

## §5. (m) thô — #187 (MỚI, 3 legs) + #186 (kiểm lại, 1 run nằm ngang) + #188 (sơ bộ RỖNG)

- **(m) #187 THÔ 47,496 / 47,565 / 47,601 ms — MỚI.** Requeue eid 13428
  @1796463033.496 = btime #187 + 47,496 s; dispatched eid 13429 @+47,565 s;
  reattached eid 13430 @+47,601 s (run 917d0ef6 — bị requeue sau reboot #187).
  started_at_utc của 917d0ef6 = 1796463033 (trùng giây requeue). → T2-238
  FINAL #187. CHỈ run 917d0ef6 requeue trong [btime #187, +600 s] — leg #187
  duy nhất, không nhầm run.
- Scheduler hồi sinh NHANH sau reboot #187: requeue +47,5 s (giống sau reboot
  #186: +46,7 s). Không có leg requeue nào khác cho bất kỳ run nào sau btime
  #187.
- **(m) #186 THÔ KIỂM LẠI 46,728 / 46,798 / 46,826 ms — KHÔNG ĐỔI**
  (eids 13404/13405/13406 — giống hệt T7-236). **CHỈ run c1d8e8b8 nằm ngang
  reboot #186:** dispatched eid 13385 @1796448951 (trước btime #186) +
  requeue eid 13404 @1796455779 (sau btime) + finished 1796459807 (sau btime);
  query requeued_after_restart trong [btime #186, +600 s] = 1 hàng duy nhất
  (eid 13404). → **T2-237 có thể chốt (m) #186 = FINAL** (không phải RỖNG).
- **LƯU Ý PHƯƠNG PHÁP (quan trọng cho T2-237):** query cột
  started_at < btime < finished_at trả **0 hàng cho cả #186 lẫn #187** — vì
  started_at_utc BỊ VIẾT LẠI về giờ requeue (c1d8e8b8: 1796455779;
  917d0ef6: 1796463033 — đều sau btime). Cột started/finished KHÔNG dùng được
  để phán "nằm ngang"; phải dùng event (dispatched trước btime + requeue sau
  btime + finished sau btime) như trên.
- **(m) #188 SƠ BỘ RỖNG:** 0 event requeued_after_restart trong [btime #188
  1796469992, dispatch 8bdc2bf4 1796470551]; 917d0ef6 finished 11:24:29Z TRƯỚC
  btime #188, 8bdc2bf4 started SAU btime #188 — không run nào nằm ngang #188.
  T7-238 xác nhận lại.
- **(m) #185 RỖNG** (đã có từ T7-235 → FINAL #185 = RỖNG ở (d)-235).
  **(m) #184 thô 43,015 / 43,101 / 43,147 ms** (đã có — FINAL #184 = 1 ở
  (d)-235).
- Tuổi thọ: #187 sống **7.006 s** (09:29:46Z → 11:26:32Z); reboot #187→#188
  không lên kế hoạch, **lần thứ 7 liên tiếp** (theo chuỗi (f)-236: #186→#187
  là lần thứ 6), xảy ra trong KHE GIỮA 2 đợt (sau khi 917d0ef6 finished
  11:24:29Z, trước khi 8bdc2bf4 dispatch 11:35:51Z).

## §6. F-218 — trường hợp thứ 20 viết-lại-không-event; chuỗi 3 → 4

- Tổng trường hợp viết-lại-không-event **19 → 20** (run 917d0ef6 MỚI).
  claimed-cuối 1796469862 không có event nào (event gần nhất: succeeded HB
  eid 13448 @−527,909 s; succeeded eid 13449 @+7,926 s).
- 20 trường hợp tích lũy: 228, 229, 230, 232, 233, 234, 235, 236, 237, 238,
  239, 259, 260, 261, 262, 263, c2d2b185, 7f614cad, c1d8e8b8; nay thêm 917d0ef6
  = 20.
- **Chuỗi liên tiếp 3 → 4** (c1d8e8b8 là trường hợp 19, chuỗi 3; 917d0ef6 là
  trường hợp 20 liên tiếp, chuỗi 4 — CA #65/#66/#67/#68 liên tiếp đều là
  trường hợp). Run 264 VẪN KHÔNG phải trường hợp (claimed = dispatch; event
  dispatched eid 13256 @claimed+0,066 s TỒN TẠI).
- Lưu ý: 917d0ef6 **THUỘC mẫu (c2)** của c2d2b185 (claimed viết lại về
  finished − 7 s, trong khoảng finished − 5..8 s) — trường hợp (c2) THỨ 2
  (sau c2d2b185 finished − 8 s); 7f614cad (finished − 138 s) và c1d8e8b8
  (finished − 18 s) KHÔNG thuộc mẫu này.

## §7. F-219 — 29d27415 BỊ PRUNE; 4797ed0b SỐNG ở đúng max−604800; luật "<" THẮNG

- **29d27415 (min đợt 236) BỊ PRUNE — luật "<" THẮNG:** run ở đúng max−604800
  đợt trước (29d27415, sched 1795854951) nay nằm dưới biên mới 1795865751
  (thấp hơn 10.800 s) → bị prune (query = 0 hàng). **4797ed0b (min mới) SỐNG
  ở đúng max−604800** (sched 1795865751 = 1796470551−604800 chính xác) → luật
  "<" dẫn **14–3 (17 đợt)**; thắng lại sau lần thua duy nhất đợt 234
  (ac333976 bị prune); đợt 235/236 luật "<" cũng thắng (02a70b43 / 29d27415
  sống ở biên).
- **Mô hình "min = max − 604.800" GIỮ** (span 604.800 s chính xác; 1 run rời
  cửa sổ do cửa sổ dịch — 29d27415); cơ chế prune VẪN CHƯA XÁC ĐỊNH chi tiết.
- Thống kê bảng (đọc tươi ~11:43Z): vcut_runs **56 hàng** [1795865751,
  1796470551] (was 56 [1795854951, 1796459751]; +1 vào, −1 prune, net 0);
  heartbeat_runs **229 hàng** [1795866650, 1796469650] (was 229 [1795857650,
  1796460650]; +5 vào, −5 prune, net 0 — KHÔNG có hàng HB nào ở
  [1795864850, 1795865751) nên cửa sổ HB thật [1795864850, 1796469650] cũng
  229 hàng); dr_runs **67 hàng** với sched ≥ 1795865751 [1795867200,
  1796119200] (was 69 với sched ≥ 1795854951; −2 do biên cửa sổ dịch, max
  KHÔNG ĐỔI); events **1.547 hàng**, min_eid 11.910 (was 11.869, +41),
  max_eid 13.456 (was 13.424, +32; net −9 = −41 prune đầu thấp + 32 mới);
  terminal_signals **31 hàng** (was 31; +1 mới là signal run 917d0ef6
  @1796469869, −1 prune đầu thấp; max ts 1796469869).

## §8. DR — VẪN TẮT (T56-237 chưa xuất hiện trên đĩa)

- Job `deterministic-doctor`: **enabled=false** (đọc tươi 11:43Z 05/12) —
  KHÔNG ĐỔI so với T7-236 §S5. next_run_at_utc 1796288400 (09:00:00Z 03/12 —
  ĐÃ QUÁ HẠN); last_run/last_success 1796119200 (10:00:00Z 01/12); fails 0;
  updated 1796298100; blocked NULL.
- DR job_runs: **67 hàng** với sched ≥ 1795865751, max sched 1796119200 —
  KHÔNG có run DR mới (was 69 hàng — −2 do biên cửa sổ dịch, max KHÔNG ĐỔI).
- **round237-t56/ CHƯA TỒN TẠI** lúc T7 kiểm (~11:45Z): chưa có POSTBOOT
  #187/#188 của T56-237; hồi sinh DR (nếu có) thuộc T56-237/parent, T7 chỉ
  theo dõi (KHÔNG tự bật — cần parent/main agent).
- Hồi sinh VẪN BỊ CHẶN đối với T7 (không có đường ghi: cron tools cấm + không
  CLI + DB chỉ đọc); cần parent/main agent bật enabled=true cho job
  deterministic-doctor qua quản lý job của scheduler. Bảo vệ đồng bộ VẪN XONG
  (25/26 job cùng source vẫn chạy — theo T56-233; T7-237 không kiểm lại, ghi
  theo hồ sơ).

## §9. Gate W1/DECODE — T7-237: 0 vi phạm (kiểm gate 7 marker trước MỖI lần ghi)

- **W1: 0 vi phạm.** Không quan sát cửa W1 nào trong lúc T7 làm việc (không
  thấy W1-ACTIVE ở bất kỳ lần kiểm nào 11:43–11:49Z).
- **DECODE: 0 lần ghi của T7 rơi vào cửa.** T7 không quan sát marker
  DECODE-MEASURING nào trong các lần kiểm gate. Mọi lần ghi (appendix237.py +
  chạy lại ra appendix237.txt, LIMITS này + .done + paths) đều kiểm gate 7
  marker sạch trong CÙNG 1 lệnh exec với lệnh ghi (abort nếu marker hiện),
  theo quy tắc mới từ 235 (kiểm theo từng pha/lần chạy) + bài học
  F-234-T7-1/T7-2 (không dùng file tool riêng cho lần ghi).
- **Về bài học F-236-T4-13** ("không gộp kiểm gate + ghi trong cùng 1 exec"):
  trường hợp T4 là tiến trình quét dài 65 s chạy xuyên qua biên marker — lần
  kiểm đến quá muộn để chặn ghi. Các lần ghi của T7 đều là heredoc <1 s
  (kiểm → ghi cách nhau <1 s, không có bước dài ở giữa) nên kiểm-gộp-ghi là
  chặt nhất có thể đối với T7; T7 áp dụng đúng tinh thần bài học (không để
  bước dài nằm giữa kiểm và ghi) và kiểm lại marker sau mỗi lần ghi.
- **T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE; KHÔNG tự phán thay parent.**
  Parent phán ở §14.2-237 (chuỗi DECODE 39 theo (h)-236).
- Các lần kiểm gate của T7 (7 marker: repo W1-ACTIVE + hidden W1-ACTIVE +
  round237-t4 W1-ACTIVE + round237-t4 DECODE-MEASURING + hidden
  DECODE-MEASURING + repo DECODE-MEASURING + repo hidden_files
  DECODE-MEASURING): 11:43:01Z SẠCH (lúc bắt đầu — boot #188 xác minh);
  11:48:45Z SẠCH (ghi appendix237.py); 11:48:49Z SẠCH (chạy appendix237.py ra
  appendix237.txt, 115 check 0 FAIL); ghi LIMITS này + .done + paths — kiểm
  gate sạch trong CÙNG 1 lệnh exec với lệnh ghi (abort nếu marker hiện).

## §10. Sự kiện ngoại lệ — signal/result_summary của run 917d0ef6 mang narrative pre-fill #38 (LỖI THỜI)

- **Signal + result_summary của run 917d0ef6 MANG NARRATIVE PRE-FILL #38:**
  "Parent ghi §14.2-236: aggregate 81.293 B / 01a7ed29, 19 bullet (a)–(s)";
  "Nền ổn định: agg-234 3ecd4bd9, agg-235 69282eb7, GAP c191d6fc không đổi;
  tổng điền sẵn giữ 35"; "(q) T10-236 = 10, parent-236 = 11". Đây là bản
  GIẢ MẠO (pre-fill #38, viết 11:23:52Z) — **KHÔNG PHẢI bản parent**.
- **Giải thích — LỖI THỜI, không phải mạo danh mới:** signal được ghi lúc
  finished 11:24:29Z — TRƯỚC khi parent viết lại aggregate-236 lúc 11:36:34Z
  (93.820 B / `414df610`, 17 bullet (a)–(q)). Worker (run 917d0ef6) chỉ thấy
  bản pre-fill trên đĩa lúc nó kết thúc và tóm tắt theo đó. GAP §165 xác
  nhận: parent KHÔNG có lượt nào trong run 917d0ef6; bản parent là 93.820 B /
  `414df610`; tổng điền sẵn 37 → 38; đợt sạch GIỮ 22; chuỗi khớp parent-236
  = 11.
- **Phần ĐÚNG trong signal:** "Lật agg-235 lúc 09:23:41Z = đợt viết-lại-sau-
  khi-đóng thứ 9" — KHỚP hồ sơ parent (GAP §165). T7 ghi nhận: bản tóm tắt
  của worker lẫn lộn đúng/sai theo thời điểm ghi — kiểm từng khẳng định độc
  lập, đừng chấp nhận hay bác bỏ cả gói.
- **T7 KHÔNG PHÁN XỬ thêm:** T7 không dùng signal làm nền; nền chính thức
  của T7-237 là §14.2-236 BẢN PARENT (93.820 B / `414df610`, 17 bullet), T7
  xác minh md5 trực tiếp 2 lần trong đợt này (lúc bắt đầu và trước khi viết
  LIMITS này — đều KHỚP). Parent phán xử nếu cần.
- **GAP tăng trong đợt 237:** 1.668.249 B / `5f602483` → 1.692.759 B /
  `dec055a5`, mtime 11:44:48Z; §164/§165 còn nguyên nội dung parent, CHƯA có
  §166 — T01-237 đang làm việc trên GAP; KHÔNG có dấu hiệu lật (3 aggregate
  234/235/236 đều giữ md5 parent: 006b7c5d / bb7c312c / 414df610). T01-237
  chưa nộp cờ lúc T7 kiểm (~11:47Z).

## §11. Ghi chú + nguồn

- Boot #188 xác minh trực tiếp trên đĩa (btime 1796469992, boot_id
  `c46bc7b6-ea81-4391-a1fd-c8ac37e7e260`); #187 sống 7.006 s; reboot #187→#188
  không lên kế hoạch, xảy ra trong KHE GIỮA 2 đợt; không có reboot mới trong
  lúc T7 làm việc (kiểm lại boot_id ngay trước khi viết LIMITS: vẫn c46bc7b6).
- Nguồn chuẩn: §14.2-236 BẢN PARENT (17 bullet (a)–(q), aggregate 93.820 B /
  `414df610`, parent viết lại — mtime 11:36:34Z); T7 dùng (c)/(e)/(f)/(q)/
  (r)/(s) làm chuẩn. Đợt 236 KHÔNG phải đợt sạch (P2 tone 1/56 vượt + 2 vi
  phạm DECODE + O8 WebKit FAIL — theo (r)-236); tổng điền sẵn = 38; đợt sạch
  GIỮ 22 (theo (r)-236); chuỗi khớp parent-236 = 11 (theo GAP §165).
- Hạn nộp cờ: trước ~14:00Z 05/12/2026 (hạn cứng đợt 14:35:51Z). T7 nộp cờ lúc
  ~11:49Z 05/12/2026 — trong hạn.
- File đổi: `docs/PHASE9_ROUND237_T7_LIMITS.md` + `.done` (0 B) + evidence
  `hidden_files/round237-t7/appendix237.py` + `appendix237.txt` (115 check,
  0 FAIL). Paths: `phase9-round237-t7.txt` (2 entry). KHÔNG PUSH.
