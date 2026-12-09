# PHASE9 ROUND 234 — T7 LIMITS (CA / OUTAGE / (m)-thô / DR-theo-dõi)

Đợt 234 — đợt thứ 44 theo hướng mới (Editing Core — Audio Mixer tiếp).
Mở lượt cron 09:35 +07 05/12/2026 (run 7f614cad) trên boot #184.
Boot hiện tại #184 (btime 1796439335 = 02:55:35Z, boot_id `e0c65b44-…` — T7 xác minh
trực tiếp từ /proc/stat + /proc/sys/kernel/random/boot_id; khớp (f)-233).
Nguồn: muse.db đọc tươi 03:26–03:58Z 05/12/2026 (job_runs / events / jobs /
terminal_signals). Phương pháp kế thừa appendix233.py (chuỗi A, DISP, l2f
appendix209). Tự kiểm đầy đủ trong `hidden_files/round234-t7/appendix234.py`
(107 check, 0 FAIL) + `appendix234.txt`.

## §1. Verdict — CA #65 KHÔNG TÍNH (đề xuất); OUTAGE MỚI: KHÔNG

- **CA #65 KHÔNG TÍNH (đề xuất — T7-234).** Run c2d2b185 SUCCEEDED, cf-cuối
  **8 s < 60** (finished 1796438155 = 02:35:55Z 05/12; claimed-cuối 1796438147).
  Họ CA **GIỮ 52 = 28S/16T/8F**. SUCCEEDED chain **3 → 4** (c2d2b185 SUCCEEDED
  sau run 264 SUCCEEDED; phantom 265/266/267 KHÔNG tính — tiền lệ (e)-227 /
  (e)-228: "chuỗi thực thi, không tính phantom"; đếm phantom theo status là
  SAI LỆCH). **Verdict NHẠY lần thứ 4 liên tiếp** (chuỗi 3 → 4): viết-lại thì
  cf = 8 s (KHÔNG TÍNH); không viết-lại thì cf = 10.445 s (dispatch) hoặc
  6.390 s (requeue) — cả hai ≥ 60 (TÍNH). Parent quyết ở §14.2-234.
- **OUTAGE MỚI — KHÔNG.** Cửa sổ đợt 233 (dispatch run c2d2b185 →
  dispatch run 7f614cad, 10.444,812 s = 2h54m05s): 35 event, 13 nhóm,
  12 gap l2f, **gap max 1.799,996 s**, **0 gap > 1.900 s**. SQL lag() độc lập
  1.799,995597 s KHỚP l2f. Gap max là nhịp danh nghĩa HB→HB (chu kỳ 1.800 s).
  Slot-lành KHÔNG LÀNH (HB 6/6 đúng giờ, DR 0/3, FP 3/3 đúng giờ; chuỗi 0 → 0).
  Lũy kế HB 862 → 868, DR 482 → 482.
- **(m) thô:** #182 **RỖNG** (kiểm lại — vẫn rỗng, xem §4); #183
  **50,191 / 50,269 / 50,300 ms** (đã có từ T7-233 → T2-234 FINAL #183);
  **#184 thô 43,015 / 43,101 / 43,147 ms (MỚI — cho T2-235)**.
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-234 đã bắt đầu trên đĩa — POSTBOOT #184 PASS 03:40Z — nhưng
  LIMITS chưa viết lúc T7 đóng cờ; hồi sinh BỊ CHẶN đối với T7, cần parent/main
  agent bật).
- **TỰ BÁO F-234-T7-1 + F-234-T7-2 (2 ứng cử viên vi phạm DECODE — xem §9):** appendix234.py
  ghi gốc ~03:46Z trong cửa DECODE #1 (mở ~03:44:17–19Z, đóng ~03:52:23Z) và LIMITS này mtime 04:01:07Z trong cửa DECODE #2 (mở 03:59:40Z, đóng ~04:03:35Z);
  cả hai đều là check-then-write race (công cụ ghi trễ ~2 phút sau lệnh ghi). T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE. Parent phán
  (DECODE 22 → 22/23/24 nếu tính cả hai). W1: 0 vi phạm.

## §2. CA #65 — run c2d2b185 SUCCEEDED, cf-cuối 8 s → KHÔNG TÍNH (NHẠY)

- Run c2d2b185: rid `c2d2b185-2c6d-4ab4-8517-6f19dc66aeda`; sched 1796427351 =
  23:35:51Z 04/12 (cron 06:35:51 +07 — run mở đợt 233); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker
  `e33a25e1-d1b0-4844-b16a-336fdc3560fb`; gen `cron_boot_5f08169b…` (boot #183 —
  gen sau requeue; gen gốc `40e75e43…` theo T7-233).
- finished 1796438155 = 02:35:55Z 05/12 — **4 s SAU budget-end** 1796438151 =
  02:35:51Z (= hạn cứng đợt 233). claimed-cuối 1796438147 — 4 s TRƯỚC
  budget-end. **cf-cuối = 8 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60
  mới TÍNH; tiền lệ CA #50/#56 — áp luật máy móc).
- Dispatch trễ: dispatched eid 13318 @1796427710.222 = sched +359,222 s (đuôi
  outage đợt 232). Requeue sau reboot #183: eid 13335 @1796431765.191 =
  btime #183 + 50,191 s (1 leg duy nhất — xem §4 (m) #183). Không có
  dispatched/reattached event nào sau requeue. Succeeded event eid 13351
  @finished + 0,005 s.
- **Terminal signal TỒN TẠI: `nothing_to_report` @1796438154** (1 s trước
  finished) — worker sống đến cuối và báo cáo bình thường, KHÁC run 264
  (không có signal — worker chết trước khi gửi). result_summary NULL (không
  có ghi chú "Skipped... out of tokens" như run 264).
- **Đã viết-lại:** claimed-cuối 1796438147 ≠ dispatch 1796427710 — claimed
  được viết lại về cuối (finished − 8 s). Không có event nào tại claimed
  (event gần nhất: succeeded eid 13351 @+8,005 s; reattached eid 13337
  @−6.381,7 s) → **trường hợp viết-lại-không-event thứ 17 (F-218)** — xem §6.
- **NHẠY (lần thứ 4 liên tiếp, chuỗi 3 → 4):** viết-lại thì cf = 8 s
  (KHÔNG TÍNH); không viết-lại thì cf = 10.445 s (dispatch) hoặc 6.390 s
  (requeue) — cả hai ≥ 60 (TÍNH). Nhánh (c2) mẫu thứ 4: requeue + chạy dài
  sau reattach (reattach 00:49:25Z → finished 02:35:55Z, cách 6.390 s) →
  claimed viết lại về finished − 8 s; mẫu (c2) trước: 260 (6.423 s),
  262 (1.342 s), 263 (4.209 s). Tiền lệ gần nhất cùng giá trị cf: CA #57
  (run 239 SUCCEEDED, cf 8 s, KHÔNG TÍNH, nhạy lần thứ 2 lúc đó).
- Flag: KHÔNG (flag_disp −363,222 s; flag_sched −4 s — claimed 4 s trước
  budget-end). Họ CA GIỮ 52 = 28S/16T/8F. SUCCEEDED chain 3 → 4.
  Parent quyết ở §14.2-234 (cả verdict lẫn chuỗi nhạy).

## §3. Cửa sổ CA 7 ngày — 55 run; chuỗi A 19 dòng (6S/9T/4F, tổng 10.486)

- Cửa sổ định nghĩa [max−604800, max] = [1795833351, 1796438151] (max = sched
  run 7f614cad, đang chạy). **55 run** (was 56 — 2 prune + 1 vào − 1 chưa tạo
  (268)). Span max−min = **594.000 s** (KHÔNG còn 604.800 — mô hình KHÔNG
  phục hồi, xem §7).
- Min mới 02a70b43 (1795844151); max mới 7f614cad (1796438151); sched tăng
  chặt. Run 268 (sched 1796416551) VẪN KHÔNG CÓ HÀNG job_runs (xem §3.1).
- Chuỗi A (cf ≥ 60, không cancelled): **19 dòng, 6S/9T/4F, tổng 10.486**
  (was 21 dòng, 6S/10T/5F, tổng 13.489 — trừ 2 dòng rời cửa sổ: 5bebdace
  cf 121 + ac333976 cf 2.882; c2d2b185 cf 8 không vào A). AX (gồm cancelled):
  20 dòng, tổng 11.618 (was 22 / 14.621). Sub-60 (không cancelled): **16 run,
  tổng 190** (was 12 / 182 — thêm 3 phantom trễ được backfill claimed cf 0 +
  c2d2b185 cf 8). Tổng cf toàn cửa sổ: **11.808** (= 10.486 + 190 + 1.132).
- Flag: theo dispatch 1 run (4bbe1671 +180,158 — KHÔNG ĐỔI); theo sched
  6 run (a0227141 +358; 4bbe1671 +679; 0e4c4886 +944; c3b94057 +104;
  76b53138 +145; 2b7decfc +457 — KHÔNG ĐỔI). c2d2b185 KHÔNG flag (−363,222 /
  −4). 7f614cad KHÔNG flag (−10.800,034 / −10,796). 3 run backfill KHÔNG flag
  (flag_sched −10.440 / −10.442 / −10.442).

### §3.1. Phantom 18 + run 268 VẪN KHÔNG CÓ HÀNG (điều tra)

- Phantom (claimed null): **18** = 15 cũ 241–258 + 265/266/267. (Trong họ
  241–258, 3 run 253/255/257 nay đã có claimed do backfill — xem §3.2 —
  nên số phantom claimed-null giảm từ 21 (đợt 233) xuống 18 mà không có run
  nào rời cửa sổ.)
- Phantom mới: 265/266/267 (9b388b86 / 7fc40a80 / e0a643e7 — không worker,
  không dispatch/claim). Run 266 finished muộn +1.056 s (phantom viết muộn —
  giống 253/255/257 +358/+360 s). Run 265/267 finished = sched (+0 s).
- Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm
  số CA (run c2d2b185 = CA #65).
- **Run 268 (sched 1796416551 = 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG
  job_runs** — hiện tượng mới kéo dài sang đợt 234. Điều tra (T7-234):
  query job_runs theo scheduled_for_utc=1796416551 trên MỌI job_id = 0 hàng;
  không có event nào trong slot 20:35:51Z 04/12 (nằm trong gap #25 đợt 232,
  17:35:51Z → 23:41:41Z, 21.950,907 s); scheduler chết trong slot nên KHÔNG
  TẠO hàng, và không backfill sau khi hồi sinh (run c2d2b185 sched 23:35:51Z
  CÓ hàng). Kết luận: **hàng 268 KHÔNG BAO GIỜ được tạo** (khác phantom —
  phantom CÓ hàng); không thể khôi phục từ DB; parent/T10 ghi nhận. Run 268
  KHÔNG đếm là phantom, không chiếm số CA.

### §3.2. MỚI — backfill claimed trên 3 phantom trễ (253/255/257)

- Snapshot T7-233 (00:40Z 05/12): claimed NULL cả 3 run 253 (356a3fa1), 255
  (add274a7), 257 (99f456df). Đọc tươi T7-234 (03:26Z): **claimed = finished**
  cả 3 (cf = 0). Cả 3 đều là phantom "viết muộn" (finished = sched +358 /
  +360 s — xem S2c-266-late đợt 233).
- Giá trị backfill: claimed mới = finished CHÍNH XÁC (khác mẫu worker
  viết-lại finished − 5..8 s). Cơ chế CHƯA XÁC ĐỊNH (không có audit trail:
  job_runs không có updated_at; reconciled event không mang run_id); chỉ 3
  phantom "viết muộn" bị ảnh hưởng, 15 phantom còn lại vẫn claimed NULL.
- **KHÔNG đếm vào F-218** (không worker — backfill phía scheduler, khác cơ
  chế worker viết-lại; parent/T10 phán). Không ảnh hưởng verdict CA (cf 0 <
  60, sub-60) và không ảnh hưởng chuỗi A (cả 3 chưa từng thuộc A).

## §4. OUTAGE — cửa sổ đợt 233: KHÔNG CÓ MỚI (gap max 1.799,996 s)

- Cửa sổ: dispatch run c2d2b185 (eid 13318 @1796427710.222) → dispatch run
  7f614cad (eid 13352 @1796438155.034). Span **10.444,812 s = 2h54m05s**
  (slot bình thường — không hấp thu slot skip, khác cửa sổ 15h06m đợt 232).
- Events: **35 event** (eid 13318–13352), **13 nhóm, 12 gap l2f**:
  [0,021 / 219,976 / 1.799,947 / 1.579,971 / 219,730 / 231,013 / 1.568,753 /
  1.579,907 / 219,810 / 1.799,996 / 1.216,924 / 3,979].
  **Gap max 1.799,996 s; 0 gap > 1.900 s; 2 gap > 1.600 s** (1.799,947 /
  1.799,996 — nhịp danh nghĩa). SQL lag() độc lập: **1.799,995597 s — KHỚP
  l2f** (raw max = grouped max — gap không có event bên trong).
- Nhóm HB [13317, 13319] cắt ngang cutoff (dispatched trước 0,003 s,
  succeeded sau 0,021 s) — ghi riêng như đợt 233; không ảnh hưởng gap max
  theo cả hai cách gộp.
- Đánh giá thực chất: gap lớn nhất 1.799,996 s LÀ nhịp danh nghĩa HB→HB
  (chu kỳ 1.800 s; đợt 233: gap danh nghĩa lớn nhất 1.799,938 s). Các gap
  ~1.579 s / ~220 s là nhịp FP/HB xen kẽ. **OUTAGE MỚI — KHÔNG** (lần đầu
  không có outage mới kể từ đợt 232; 4 outage đợt 232 đã được parent đếm
  ở (e)-233).
- Slot-health: HB **6/6 đúng giờ** (finished = sched − 316 s; +1 succeeded
  cắt ngang cutoff thuộc slot 23:20:50Z); DR **0/3 slot** (00:00/01:00/02:00Z
  — chết); FP **3/3 đúng giờ** (feed-pulse-06/07/08; finished = sched).
  Cửa sổ **KHÔNG LÀNH** (DR 0/3) — chuỗi slot-lành **0 → 0 (GIỮ 0)**.
  Lũy kế HB **862 → 868** (6 run); DR **482 → 482** (GIỮ — 0 run).
  Ngưỡng 1.900 s: đợt 234 là đợt THỨ NĂM áp dụng đầy đủ (230, 231, 232,
  233, 234).

## §5. (m) thô — #182 RỖNG (kiểm lại) + #183 (có sẵn) + #184 MỚI

- **(m) #182 RỖNG — kiểm lại, VẪN RỖNG.** Không có event requeue nào mới
  cho c2d2b185 (chỉ 5 event: dispatch 13318 + requeue/dispatch/reattached
  #183 + succeeded 13351); dispatch 13318 @+114,222 s sau btime #182 là
  FIRST dispatch, không phải leg requeue (không có worker nào để requeue —
  run dispatch 114 s SAU khi #182 boot). T2-234 ghi nhận #182 không có (m).
- **(m) #183 thô 50,191 / 50,269 / 50,300 ms** (đã có từ T7-233 → T2-234
  FINAL #183): requeue eid 13335 @+50,191 s; dispatched eid 13336 @+50,269 s;
  reattached eid 13337 @+50,300 s (sau btime 1796431715).
- **(m) #184 thô 43,015 / 43,101 / 43,147 ms (MỚI — cho T2-235):** requeue
  eid 13359 @1796439378.015 = btime #184 + 43,015 s; dispatched eid 13360
  @+43,101 s; reattached eid 13361 @+43,147 s (run 7f614cad — bị requeue sau
  reboot #184; started 1796439378; gen `cron_boot_3bc617d0…`; claimed GIỮ
  1796438155). (m) #184 **NHANH HƠN #183 7,176 ms** (43,015 vs 50,191 ms) —
  scheduler hồi sinh nhanh hơn sau reboot #184.
- Tuổi thọ: #183 sống **7.620 s** (00:48:35Z → 02:55:35Z); #182 sống 4.119 s
  (đã biết). (m) #181 thô 61,357 ms (1 leg — đã có, cho T2-234 FINAL #181).

## §6. F-218 — trường hợp thứ 17 viết-lại-không-event; chuỗi 0 → 1

- Tổng trường hợp viết-lại-không-event **16 → 17** (run c2d2b185 MỚI).
  claimed-cuối 1796438147 không có event nào (event gần nhất: succeeded eid
  13351 @+8,005 s; reattached eid 13337 @−6.381,7 s).
- 17 trường hợp tích lũy: 228, 229, 230, 232, 233, 234, 235, 236, 237, 238,
  239, 259, 260, 261, 262, 263; nay thêm c2d2b185 = 17.
- **Chuỗi liên tiếp 0 → 1** (run 264 ĐỨT chuỗi 5 (259–263); c2d2b185 là
  trường hợp mới, khởi động lại chuỗi). Run 264 VẪN KHÔNG phải trường hợp
  (claimed = dispatch; event dispatched eid 13256 @claimed+0,066 s TỒN TẠI).
- 3 run backfill (§3.2) KHÔNG đếm vào F-218 (xem §3.2).

## §7. F-219 — prune TIỀN; luật "<" THUA lần đầu sau 11 lần đúng

- **5bebdace (min đợt 233) ĐÃ BỊ PRUNE — dự báo T7-233 đúng, lần thứ 12
  liên tiếp** (5 run rời cửa sổ đợt 233 đều đã prune; nay thêm 5bebdace).
- **ac333976 (ở max−604800 của cửa sổ mới) ĐÃ BỊ PRUNE — luật "<" THUA:**
  run ở max−604800 (ac333976, sched 1795833351 = 1796438151−604800 chính
  xác) bị prune → luật "<" dẫn **11–3 (14 đợt)**; lần đầu luật "<" thua kể
  từ khi theo dõi. Mô hình "min = max − 604.800" KHÔNG được phục hồi
  (span 594.000 s; 2 run biên đều bị prune); cơ chế prune VẪN CHƯA XÁC ĐỊNH.
- Thống kê bảng (đọc tươi ~03:37Z): vcut_runs **55 hàng** [1795844151,
  1796438151] (was 56); heartbeat_runs **224 hàng** [1795843250, 1796437250]
  (was 226; −2); dr_runs **73 hàng** [1795845600, 1796119200] (was 76; −3,
  max KHÔNG ĐỔI); events **1.554 hàng**, min_eid 11.811 (was 11.771, +40),
  max_eid 13.364 (was 13.337, +27); terminal_signals **30 hàng** (was 30;
  count GIỮ — 1 cũ prune + 1 mới là signal run c2d2b185 @1796438154).

## §8. DR — VẪN TẮT (enabled=false; T56-234 đã bắt đầu, LIMITS chưa viết)

- Job `deterministic-doctor`: **enabled=false** (đọc tươi 03:37Z 05/12) —
  KHÔNG ĐỔI so với T7-233 §S5. next_run_at_utc 1796288400 (09:00:00Z 03/12 —
  ĐÃ QUÁ HẠN); last_run/last_success 1796119200 (10:00:00Z 01/12); fails 0;
  updated 1796298100; blocked NULL.
- DR job_runs: **73 hàng, max sched 1796119200 — KHÔNG có run DR mới**
  (was 76 hàng — prune 3 ở đầu thấp).
- **T56-234 đã bắt đầu trên đĩa** lúc T7 kiểm (03:44Z): `round234-t56/`
  có POSTBOOT_PASS #184 (03:40Z) + watcher đang chạy; LIMITS chưa viết lúc
  T7 đóng cờ — hồi sinh DR (nếu có) thuộc T56-234/parent, T7 chỉ theo dõi
  (KHÔNG tự bật — cần parent/main agent).
- Hồi sinh VẪN BỊ CHẶN đối với T7 (không có đường ghi: cron tools cấm +
  không CLI + DB chỉ đọc); cần parent/main agent bật enabled=true cho job
  deterministic-doctor qua quản lý job của scheduler. Bảo vệ đồng bộ VẪN
  XONG (25/26 job cùng source vẫn chạy — theo T56-233; T7-234 không kiểm
  lại, ghi theo hồ sơ).

## §9. Gate W1/DECODE — TỰ BÁO F-234-T7-1 + F-234-T7-2 (ứng cử viên vi phạm DECODE)

- **F-234-T7-1 — TỰ BÁO (ứng cử viên vi phạm DECODE, parent phán):**
  file `hidden_files/round234-t7/appendix234.py` — lần ghi GỐC (tạo file)
  mtime trong phút 03:46Z, rơi TRONG cửa DECODE đợt 234 (mở ~03:44:17–19Z
  theo flagwatch của P2-234 — dòng FLAG-HIEN đầu 03:44:19.633Z; đóng
  ~03:52:23Z theo driver-234.log của P3-234 — long att1 xong 03:52:23Z).
  Check-then-write race, cùng mẫu F-233-T4-10 / F-232-P3-1: T7 kiểm gate
  6 marker SẠCH lúc 03:44:16Z, marker DECODE xuất hiện 1–3 s sau đó, lần
  ghi đáp ~03:46Z (file tool trễ ~2 phút sau lệnh ghi). File hiện tại trên
  đĩa (sau `sed -i` sửa 1 lỗi đánh máy lúc 03:54:50Z, khe sạch — đã kiểm
  gate trước) có mtime 03:58:41Z, nhưng lần ghi gốc đã rơi vào cửa.
  **T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE; KHÔNG tự phán vi phạm thay
  parent.** Parent phán ở §14.2-234 (DECODE 22 → 22/23 nếu tính).
- **F-234-T7-2 — TỰ BÁO (ứng cử viên vi phạm DECODE, parent phán):**
  chính LIMITS này — mtime 04:01:07.752Z, rơi TRONG cửa DECODE #2 (mở
  03:59:40.664Z theo mtime file marker — P3-234 chạy longA-normal-a; đóng
  ~04:03:35Z theo driver-234.log). Check-then-write race lần 2: T7 kiểm gate
  6 marker SẠCH lúc 03:58:55Z, marker xuất hiện 45 s sau đó, lần ghi đáp
  04:01:07Z (file tool trễ ~2 phút sau lệnh ghi — cùng độ trễ như F-234-T7-1).
  Parent phán ở §14.2-234 (DECODE 22 → 22/23/24 nếu tính cả hai).
- **W1: 0 vi phạm.** Cửa W1a đợt 234 (T4-234 attempt3, 03:35:37–03:39:54Z):
  T7 chờ cửa đóng rồi mới ghi (lần ghi đầu sau cửa là appendix234.py —
  xem F-234-T7-1 trên, thuộc cửa DECODE chứ không phải W1). Mọi lần ghi
  sau đó (sửa appendix 03:54:50Z, chạy lại 03:54:50Z, vá S10 03:58:41Z,
  LIMITS này kiểm sạch 03:58:55Z nhưng đáp trong cửa #2 (xem F-234-T7-2).
- Các lần kiểm gate của T7 (6 marker: repo W1-ACTIVE + hidden W1-ACTIVE +
  round234-t4 W1-ACTIVE + hidden DECODE-MEASURING + repo hidden_files
  DECODE-MEASURING + repo DECODE-MEASURING): 03:43:53Z SẠCH; 03:44:16Z
  SẠCH (marker DECODE xuất hiện 1–3 s sau — race, xem trên); 03:46:55Z
  DECODE HIỆN → KHÔNG GHI (hoãn chạy appendix); 03:49:03Z DECODE HIỆN →
  KHÔNG GHI; 03:52:12Z DECODE HIỆN → KHÔNG GHI; 03:54:13Z SẠCH; 03:54:21Z
  SẠCH (chạy appendix); 03:54:50Z SẠCH (sửa + chạy lại appendix);
  03:58:41Z SẠCH (vá S10 + chạy lại); 03:58:55Z SẠCH (kiểm trước khi ghi
  LIMITS — marker DECODE #2 xuất hiện 03:59:40Z, 45 s sau; LIMITS đáp 04:01:07Z
  trong cửa, xem F-234-T7-2); 04:01:18Z DECODE HIỆN (ghi nhận sau khi LIMITS đã
  đáp); 04:04:49Z SẠCH (cửa #2 đóng ~04:03:35Z); 04:06:14Z SẠCH (tạo .done +
  stage paths); lần sửa LIMITS này kiểm gate ngay trước khi ghi trong cùng 1
  lệnh exec.
- Bài học từ F-233-T7-1 (LIMITS T7-233 mtime 01:26:13Z trong W1a, parent
  phán VI PHẠM): kiểm gate trước MỌI lần ghi KHÔNG đủ khi công cụ ghi trễ —
  lần này T7 kiểm đúng quy trình nhưng file tool trễ ~2 phút làm lần ghi
  rơi vào cửa mở sau đó. T7 tự báo thay vì tự ghi 0-vi phạm.
  Lần 2 (F-234-T7-2) lặp lại đúng mẫu: kiểm sạch 03:58:55Z, marker 03:59:40Z,
  ghi đáp 04:01:07Z. Bài học thêm: công cụ ghi file (muse.write) trễ ~2 phút
  trong phiên này — các file nhỏ còn lại (.done, paths, sửa LIMITS) T7 ghi bằng
  exec trong cùng 1 lệnh với kiểm gate, không dùng muse.write nữa.

## §10. Ghi chú + nguồn

- Boot #184 xác minh trực tiếp trên đĩa (btime 1796439335, boot_id
  `e0c65b44-bbbb-402a-bce2-096e986f1bce`); #183 sống 7.620 s; reboot #183→#184
  không lên kế hoạch thứ 4 liên tiếp, xảy ra trong lúc T10-233 đóng (không
  phải trong lúc T7-234 làm việc — không có reboot mới trong lúc T7 làm việc;
  kiểm lại btime trước khi viết LIMITS: vẫn 1796439335).
- Nguồn chuẩn: §14.2-233 BẢN PARENT (19 bullet (a)–(s), aggregate 66.301 B /
  `8eb3ae5a`, parent viết 03:23Z); T7 dùng (c)/(e)/(f)/(q)/(r)/(s) làm chuẩn.
  Đợt 233 = ĐỢT SẠCH THỨ 25; tổng điền sẵn GIỮ 32 (theo (r)-233).
- MEMORY.md mục Đợt 231 VẪN theo bản 17 bullet giả — parent đính chính sau;
  T7 KHÔNG tự sửa MEMORY.md. Aggregate-233 và mọi file đợt cũ KHÔNG sửa.
  T7 KHÔNG viết §14.2 (thuộc parent).
- Hạn nộp cờ: trước ~12:00 +07 05/12/2026 (hạn cứng đợt 12:35:51 +07).
  T7 nộp cờ lúc 04:01:07Z (11:01 +07) theo mtime LIMITS gốc — trong hạn;
  bản sửa LIMITS (bổ sung F-234-T7-2) đáp trong khe sạch sau 04:04:49Z, vẫn
  trong hạn.
- File đổi: `docs/PHASE9_ROUND234_T7_LIMITS.md` + `.done` (0 B) + evidence
  `hidden_files/round234-t7/appendix234.py` + `appendix234.txt` (108 check,
  0 FAIL). Paths: `phase9-round234-t7.txt` (2 entry). KHÔNG PUSH.
