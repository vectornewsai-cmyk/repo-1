# PHASE9 ROUND 235 — T7 LIMITS (CA / OUTAGE / (m)-thô / DR-theo-dõi)

Đợt 235 — đợt thứ 45 theo hướng mới (Editing Core — Audio Mixer tiếp).
Mở lượt cron 12:35 +07 05/12/2026 (run c1d8e8b8) trên boot #185.
Boot hiện tại #185 (btime 1796447914 = 05:18:34Z, boot_id `ec88db68-…` — T7 xác minh
trực tiếp từ /proc/stat + /proc/sys/kernel/random/boot_id; khớp (f)-234).
Nguồn: muse.db đọc tươi 06:42–06:47Z 05/12/2026 (job_runs / events / jobs /
terminal_signals). Phương pháp kế thừa appendix234.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round235-t7/appendix235.py`
(100 check, 0 FAIL) + `appendix235.txt`.

## §1. Verdict — CA #66 TÍNH (đề xuất); OUTAGE MỚI: #18

- **CA #66 TÍNH (đề xuất — T7-235).** Run 7f614cad SUCCEEDED, cf-cuối
  **138 s ≥ 60** (finished 1796446570 = 04:56:10Z; claimed-cuối 1796446432).
  Họ CA **52 → 53 = 29S/16T/8F**. SUCCEEDED chain **4 → 5**. **KHÔNG NHẠY**
  — lần đầu từ CA #62 (viết-lại cf 138 s, không viết-lại cf 8.415/7.192 s —
  cả hai đều ≥ 60 → TÍNH); chuỗi verdict nhạy **4 → 0 (ĐỨT)**. Parent quyết
  ở §14.2-235.
- **OUTAGE MỚI — #18.** Cửa sổ đợt 234 (dispatch run 7f614cad →
  dispatch run c1d8e8b8, 10.796,006 s = 2h59m56s): 34 event, 13 nhóm,
  12 gap l2f, **gap max 2.365,668 s**, **1 gap > 1.900 s** (OUTAGE #18,
  04:56:10Z → 05:35:35Z — reboot #185 + scheduler hồi sinh trễ ~17 phút).
  SQL lag() độc lập 2.365,667713 s KHỚP l2f. Tổng outage **17 → 18**.
  Slot-lành KHÔNG LÀNH (HB 5/6 đúng giờ — 1 trễ 885 s sau reboot; DR 0/3;
  FP 3/3 đúng giờ; chuỗi 0 → 0). Lũy kế HB 868 → 874, DR 482 → 482.
- **(m) thô:** #185 **RỖNG** (MỚI — không run nào nằm ngang reboot #185,
  mẫu như #182); #184 **43,015 / 43,101 / 43,147 ms** (đã có từ T7-234 →
  T2-235 FINAL #184).
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-235 đã POSTBOOT #185 PASS 06:44:02Z — nhưng LIMITS chưa
  viết lúc T7 đóng cờ; hồi sinh BỊ CHẶN đối với T7, cần parent/main agent bật).
- **Gate T7-235: 0 vi phạm W1/DECODE của T7** (mọi lần ghi đều kiểm gate
  6 marker sạch trong CÙNG 1 lệnh exec với lệnh ghi; 2 lần ghi bị ABORT do
  DECODE-MEASURING xuất hiện giữa kiểm và ghi — 0 file ghi trong cửa; xem
  §9). T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán (chuỗi DECODE
  30 theo (h)-234).

## §2. CA #66 — run 7f614cad SUCCEEDED, cf-cuối 138 s → TÍNH (KHÔNG NHẠY)

- Run 7f614cad: rid `7f614cad-7d9e-4879-98e9-06d6ad3a183f`; sched 1796438151 =
  02:35:51Z 05/12 (cron 09:35:51 +07 — run mở đợt 234); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker
  `8b2ccabd-a730-4678-a1d2-7aa6b2cfd0f4`; gen `cron_boot_3bc617d0af…`
  (boot #184 — gen sau requeue).
- finished 1796446570 = 04:56:10Z 05/12 — **2.381 s TRƯỚC budget-end**
  1796448951 = 05:35:51Z (= hạn cứng đợt 234). claimed-cuối 1796446432 —
  2.519 s TRƯỚC budget-end. **cf-cuối = 138 s ≥ 60 → TÍNH** (luật CA đứng:
  cf-cuối ≥ 60 mới TÍNH; tiền lệ CA #50/#56 — áp luật máy móc).
- Dispatch đúng giờ: dispatched eid 13352 @1796438155.034 = sched +4,034 s
  (khác c2d2b185 trễ 359 s). Requeue sau reboot #184: eid 13359
  @1796439378.015 = btime #184 + 43,015 s (1 leg duy nhất — xem §5).
  Không có dispatched/reattached event nào sau requeue. Succeeded event
  eid 13380 @finished + 0,167 s.
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796446569** (1 s trước
  finished) — worker sống đến cuối và gửi tóm tắt cho main agent, KHÁC run
  264 (không có signal — worker chết trước khi gửi). result_summary TỒN TẠI
  (không NULL như c2d2b185) — nhưng tóm tắt trích §14.2-233 GIẢ (66.301 B /
  `8eb3ae5a`, "§14.2 do parent viết") — viết trước khi parent đóng lại 233
  (72.772 B / `e2b8822a`); chỉ là hồ sơ của run, không ảnh hưởng verdict CA.
- **Đã viết-lại:** claimed-cuối 1796446432 ≠ dispatch 1796438155 — claimed
  được viết lại về cuối (finished − 138 s). Không có event nào tại claimed
  (event gần nhất: succeeded eid 13380 @+138,167 s; reattached eid 13361
  @−7.053,853 s) → **trường hợp viết-lại-không-event thứ 18 (F-218)** — xem §6.
- **KHÔNG NHẠY (lần đầu từ CA #62, chuỗi nhạy 4 → 0):** viết-lại thì cf =
  138 s (TÍNH); không viết-lại thì cf = 8.415 s (dispatch) hoặc 7.192 s
  (requeue) — cả hai ≥ 60 (TÍNH). Verdict không phụ thuộc viết-lại. Lưu ý:
  7f614cad KHÔNG thuộc mẫu (c2) của c2d2b185 (claimed viết lại về finished −
  138 s, khác mẫu c2: finished − 5..8 s).
- Flag: KHÔNG (flag_disp −2.523,034 s; flag_sched −2.519 s — claimed 2.519 s
  trước budget-end). Họ CA 52 → 53 = 29S/16T/8F. SUCCEEDED chain 4 → 5.
  Parent quyết ở §14.2-235 (cả verdict lẫn chuỗi nhạy).

## §3. Cửa sổ CA 7 ngày — 56 run; chuỗi A 20 dòng (7S/9T/4F, tổng 10.624)

- Cửa sổ định nghĩa [max−604800, max] = [1795844151, 1796448951] (max = sched
  run c1d8e8b8, đang chạy). **56 run** (was 55 — +1 vào (c1d8e8b8), 0 prune,
  268 vẫn chưa tạo). Span max−min = **604.800 s CHÍNH XÁC** (mô hình
  "min = max − 604.800" ĐƯỢC PHỤC HỒI — xem §7).
- Min 02a70b43 (1795844151) VẪN TỒN TẠI ở đúng max−604800; max mới c1d8e8b8
  (1796448951); sched tăng chặt. Run 268 (sched 1796416551) VẪN KHÔNG CÓ HÀNG
  job_runs (xem §3.1).
- Chuỗi A (cf ≥ 60, không cancelled): **20 dòng, 7S/9T/4F, tổng 10.624**
  (was 19 dòng, 6S/9T/4F, tổng 10.486 — +1 dòng 7f614cad cf 138).
  AX (gồm cancelled): 21 dòng, tổng 11.756 (was 20 / 11.618). Sub-60 (không
  cancelled): **16 run, tổng 190** (GIỮ — không đổi). Tổng cf toàn cửa sổ:
  **11.946** (= 10.624 + 190 + 1.132).
- Flag: theo dispatch 1 run (4bbe1671 +180,158 — KHÔNG ĐỔI); theo sched
  6 run (a0227141 +358; 4bbe1671 +679; 0e4c4886 +944; c3b94057 +104;
  76b53138 +145; 2b7decfc +457 — KHÔNG ĐỔI). 7f614cad KHÔNG flag (−2.523,034 /
  −2.519). c1d8e8b8 KHÔNG flag (−10.800,040 / −10.800).

### §3.1. Phantom 18 + run 268 VẪN KHÔNG CÓ HÀNG (điều tra)

- Phantom (claimed null): **18** = 15 cũ 241–258 + 265/266/267 (GIỮ — tập hợp
  giống hệt đợt 234; KHÔNG có backfill claimed mới giữa đợt 234 và 235).
- Phantom mới: 265/266/267 (9b388b86 / 7fc40a80 / e0a643e7 — không worker,
  không dispatch/claim). Run 266 finished muộn +1.056 s (phantom viết muộn —
  giống 253/255/257 +358/+360 s). Run 265/267 finished = sched (+0 s).
- Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm
  số CA (run 7f614cad = CA #66).
- **Run 268 (sched 1796416551 = 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG
  job_runs** — query job_runs theo scheduled_for_utc=1796416551 trên MỌI
  job_id = 0 hàng (đọc tươi 06:42Z); không có event nào trong slot
  20:35:51Z 04/12 (nằm trong gap #25 đợt 232, 17:35:51Z → 23:41:41Z);
  scheduler chết trong slot nên KHÔNG TẠO hàng, và không backfill sau khi
  hồi sinh (run c2d2b185 sched 23:35:51Z CÓ hàng). Kết luận: **hàng 268
  KHÔNG BAO GIỜ được tạo** (khác phantom — phantom CÓ hàng); không thể khôi
  phục từ DB; parent/T10 ghi nhận. Run 268 KHÔNG đếm là phantom, không
  chiếm số CA.

## §4. OUTAGE — cửa sổ đợt 234: OUTAGE MỚI #18 (gap max 2.365,668 s)

- Cửa sổ: dispatch run 7f614cad (eid 13352 @1796438155.034) → dispatch run
  c1d8e8b8 (eid 13385 @1796448951.040). Span **10.796,006 s = 2h59m56s**
  (slot bình thường — không hấp thu slot skip).
- Events: **34 event** (eid 13352–13385), **13 nhóm, 12 gap l2f**:
  [358,998 / 219,834 / 643,904 / 1.155,940 / 1.580,027 / 219,356 /
  1.799,709 / 1.579,917 / 219,892 / 636,108 / **2.365,668** / 15,048].
  **Gap max 2.365,668 s; 1 gap > 1.900 s; 2 gap > 1.600 s** (1.799,709 /
  2.365,668 — gap 1.799,709 s là nhịp danh nghĩa). SQL lag() độc lập:
  **2.365,667713 s — KHỚP l2f** (raw max = grouped max — gap không có event
  bên trong).
- Nhóm [13351, 13352] cắt ngang cutoff (succeeded c2d2b185 trước 0,029 s,
  dispatch sau) — ghi riêng như đợt 233/234; 13351 thuộc cửa sổ trước.
- **OUTAGE #18 (MỚI): gap 2.365,668 s, 04:56:10Z (succeeded 7f614cad, eid
  13380) → 05:35:35Z (reconciled, eid 13381).** Reboot #185 (05:18:34Z) nằm
  GIỮA gap; scheduler chỉ hồi sinh lúc 05:35:35Z (reconciled đầu tiên sau
  reboot), trễ ~17 phút sau boot; HB slot 05:20:50Z không chạy đúng giờ
  (dispatch trễ 885 s — xem §8). Tổng outage **17 → 18** (#18 thuộc cửa sổ
  đợt 234; #14–#17 thuộc đợt 232 theo (p)-233).
- Đánh giá thực chất: gap lớn nhất 2.365,668 s KHÔNG phải nhịp danh nghĩa
  (vượt nhịp HB→HB 1.800 s tới 565,668 s) — là downtime thật của scheduler
  quanh reboot #185. Các gap ~1.580 s / ~220 s là nhịp FP/HB xen kẽ.
- Slot-health: HB **5/6 đúng giờ** (finished = sched − 316 s; 1 trễ 885 s:
  slot 05:20:50Z, sched 1796448050, finished 05:35:35Z — khôi phục sau
  reboot #185); DR **0/3 slot** (03:00/04:00/05:00Z — chết); FP **3/3 đúng
  giờ** (feed-pulse-09/10/11; finished = sched). Cửa sổ **KHÔNG LÀNH**
  (DR 0/3 + HB 5/6) — chuỗi slot-lành **0 → 0 (GIỮ 0)**. Lũy kế HB
  **868 → 874** (6 run); DR **482 → 482** (GIỮ — 0 run). Ngưỡng 1.900 s:
  đợt 235 là đợt THỨ SÁU áp dụng đầy đủ (230, 231, 232, 233, 234, 235).

## §5. (m) thô — #185 RỖNG (MỚI) + #184 (có sẵn, cho T2-235 FINAL)

- **(m) #185 RỖNG — MỚI.** Không có event requeue/reattached nào sau btime
  #185 (1796447914): event đầu tiên sau reboot là reconciled eid 13381
  @05:35:35Z, rồi dispatched HB 13382, succeeded 13383, reconciled 13384,
  dispatched c1d8e8b8 13385 — KHÔNG có leg requeue nào cho bất kỳ run nào.
  Dispatch c1d8e8b8 @btime #185 + 1.037,040 s là FIRST dispatch (started =
  sched 1796448951; gen mới `cron_boot_655791cacc…` — không phải leg requeue).
- Lý do RỖNG: run 7f614cad đã finished 04:56:10Z (TRƯỚC reboot 05:18:34Z);
  run c1d8e8b8 sched 05:35:51Z (SAU reboot) — KHÔNG có run vcut nào nằm ngang
  reboot #185 (mẫu giống #182: dispatch đầu tiên sau boot, không phải leg
  requeue). T2-235 ghi nhận #185 không có (m).
- **(m) #184 thô 43,015 / 43,101 / 43,147 ms** (đã có từ T7-234 → T2-235
  FINAL #184): requeue eid 13359 @+43,015 s; dispatched eid 13360 @+43,101 s;
  reattached eid 13361 @+43,147 s (run 7f614cad — bị requeue sau reboot #184).
- (m) #183 thô 50,191 / 50,269 / 50,300 ms (đã có — FINAL #183 =
  UNDETERMINED ở (d)-234).
- Tuổi thọ: #184 sống **8.579 s** (02:55:35Z → 05:18:34Z — khớp (f)-234);
  reboot #184→#185 không lên kế hoạch, **lần thứ 5 liên tiếp**.

## §6. F-218 — trường hợp thứ 18 viết-lại-không-event; chuỗi 1 → 2

- Tổng trường hợp viết-lại-không-event **17 → 18** (run 7f614cad MỚI).
  claimed-cuối 1796446432 không có event nào (event gần nhất: succeeded eid
  13380 @+138,167 s; reattached eid 13361 @−7.053,853 s).
- 18 trường hợp tích lũy: 228, 229, 230, 232, 233, 234, 235, 236, 237, 238,
  239, 259, 260, 261, 262, 263, c2d2b185; nay thêm 7f614cad = 18.
- **Chuỗi liên tiếp 1 → 2** (c2d2b185 là trường hợp 17, chuỗi 1; 7f614cad là
  trường hợp 18 liên tiếp, chuỗi 2). Run 264 VẪN KHÔNG phải trường hợp
  (claimed = dispatch; event dispatched eid 13256 @claimed+0,066 s TỒN TẠI).

## §7. F-219 — 02a70b43 SỐNG ở đúng max−604800; luật "<" THẮNG; span khôi phục

- **02a70b43 (min đợt 234) VẪN TỒN TẠI — luật "<" THẮNG:** run ở đúng
  max−604800 (02a70b43, sched 1795844151 = 1796448951−604800 chính xác)
  không bị prune → luật "<" dẫn **12–3 (15 đợt)**; thắng lại sau lần thua
  duy nhất đợt 234 (ac333976 bị prune).
- **Mô hình "min = max − 604.800" ĐƯỢC PHỤC HỒI** (span 604.800 s chính xác;
  0 run vcut rời cửa sổ) — lần đầu từ khi theo dõi F-219 có đợt không prune
  run vcut nào (trước đây mỗi đợt đều có ≥ 1 run rời cửa sổ); cơ chế prune
  VẪN CHƯA XÁC ĐỊNH.
- Thống kê bảng (đọc tươi ~06:45Z): vcut_runs **56 hàng** [1795844151,
  1796448951] (was 55); heartbeat_runs **230 hàng** [1795848650, 1796453450]
  (was 224; −3 prune đầu thấp + 9 mới = +6); dr_runs **72 hàng** [1795849200,
  1796119200] (was 73; −1 prune đầu thấp, max KHÔNG ĐỔI); events **1.565
  hàng**, min_eid 11.833 (was 11.771, +22), max_eid 13.397 (was 13.364, +33);
  terminal_signals **31 hàng** (was 30; +1 mới là signal run 7f614cad
  @1796446569).

## §8. DR — VẪN TẮT (enabled=false; T56-235 đã POSTBOOT #185 PASS)

- Job `deterministic-doctor`: **enabled=false** (đọc tươi 06:45Z 05/12) —
  KHÔNG ĐỔI so với T7-234 §S5. next_run_at_utc 1796288400 (09:00:00Z 03/12 —
  ĐÃ QUÁ HẠN); last_run/last_success 1796119200 (10:00:00Z 01/12); fails 0;
  updated 1796298100; blocked NULL.
- DR job_runs: **72 hàng, max sched 1796119200 — KHÔNG có run DR mới**
  (was 73 hàng — prune 1 ở đầu thấp).
- **T56-235 đã bắt đầu trên đĩa** lúc T7 kiểm (06:46Z): `round235-t56/` có
  POSTBOOT_PASS #185 (06:44:02Z, replay-đầy-đủ, poll0 độc lập exit 0) +
  POSTBOOT_PASS-e0c65b44 (cũ, #184) + watcher đang chạy; LIMITS chưa viết lúc
  T7 đóng cờ — hồi sinh DR (nếu có) thuộc T56-235/parent, T7 chỉ theo dõi
  (KHÔNG tự bật — cần parent/main agent).
- Hồi sinh VẪN BỊ CHẶN đối với T7 (không có đường ghi: cron tools cấm +
  không CLI + DB chỉ đọc); cần parent/main agent bật enabled=true cho job
  deterministic-doctor qua quản lý job của scheduler. Bảo vệ đồng bộ VẪN
  XONG (25/26 job cùng source vẫn chạy — theo T56-233; T7-235 không kiểm
  lại, ghi theo hồ sơ).

## §9. Gate W1/DECODE — T7-235: 0 vi phạm (2 lần ghi bị ABORT đúng luật)

- **W1: 0 vi phạm.** Không quan sát cửa W1 nào trong lúc T7 làm việc
  (không thấy W1-ACTIVE ở bất kỳ lần kiểm nào 06:41–07:04Z).
- **DECODE: 0 lần ghi của T7 rơi vào cửa.** Hai cửa DECODE của P3-235 được
  quan sát trong lúc T7 làm việc: #1 mở 06:47:48Z (marker DECODE-MEASURING
  xuất hiện; P3 longA-normal-long) — đóng ~06:56–06:57Z (marker gỡ, P3 sang
  phân tích); #2 mở 06:57:38Z (P3 longA-normal-a) — đóng ~07:01–07:02Z.
  **Hai lần ghi appendix235.py bị ABORT đúng luật:** lần 1 (~06:47Z, marker
  xuất hiện 06:47:48Z sau kiểm sạch 06:46:02Z); lần 2 (~06:58Z, marker mtime
  06:57:38Z sau kiểm sạch 06:57:28Z) — cả hai đều abort TRƯỚC khi ghi, 0 file
  ghi trong cửa. Ghi thành công 07:03:48Z (appendix235.py + chạy lại ra
  appendix235.txt, 100 check 0 FAIL), sửa 1 lỗi số học 07:03:58Z (xem §10),
  LIMITS này + .done + paths + log — tất cả đều kiểm gate 6 marker sạch
  trong CÙNG 1 lệnh exec với lệnh ghi (abort nếu marker hiện), theo quy tắc
  mới từ 235 (kiểm theo từng pha/lần chạy) + bài học F-234-T7-1/T7-2 (không
  dùng file tool riêng cho lần ghi).
- **T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE; KHÔNG tự phán thay parent.**
  Parent phán ở §14.2-235 (chuỗi DECODE 30 theo (h)-234).
- Các lần kiểm gate của T7 (6 marker: repo W1-ACTIVE + hidden W1-ACTIVE +
  round235-t4 W1-ACTIVE + round235-t4 DECODE-MEASURING + hidden
  DECODE-MEASURING + repo hidden_files DECODE-MEASURING): 06:41Z SẠCH (lúc
  bắt đầu — boot #185 xác minh); 06:46:02Z SẠCH; 06:47Z DECODE HIỆN → ABORT
  ghi (lần 1); 06:50:06Z DECODE HIỆN → KHÔNG GHI; 06:52:13Z DECODE HIỆN →
  KHÔNG GHI; 06:55:17Z DECODE HIỆN → KHÔNG GHI; 06:57:28Z SẠCH; 06:58Z DECODE
  HIỆN → ABORT ghi (lần 2); 07:00:32Z DECODE HIỆN → KHÔNG GHI; 07:02:33Z
  SẠCH; 07:03:48Z SẠCH (ghi appendix + chạy lại); 07:03:58Z SẠCH (sửa S4);
  07:05:44Z SẠCH (ghi LIMITS này + .done + paths + log, cùng 1 lệnh).

## §10. Ghi chú + nguồn

- Boot #185 xác minh trực tiếp trên đĩa (btime 1796447914, boot_id
  `ec88db68-5a85-4c0b-8450-d31d546227b4`); #184 sống 8.579 s; reboot #184→#185
  không lên kế hoạch thứ 5 liên tiếp, xảy ra SAU khi mọi cờ đợt 234 đã nộp,
  TRƯỚC khi T10-234 đóng; không có reboot mới trong lúc T7 làm việc (kiểm
  lại boot_id ngay trước khi viết LIMITS: vẫn ec88db68).
- **BẤT THƯỜNG GHI NHẬN (không ảnh hưởng verdict CA):** run 7f614cad finished
  04:56:10Z nhưng T10-234 `.done` mtime 06:05:41Z và T10 đóng theo aggregate
  lúc 06:23:11Z — T10-234 sống dài hơn parent run ~69–87 phút và đóng trong
  run c1d8e8b8 (mẫu trễ giống đợt 232/233); finished_at là mốc chuẩn cho CA.
- **MEMORY.md thay đổi trong lúc T7 làm việc** (06:52:45Z, nay 17.655 B):
  các mục Đợt 230/231 không còn, mục Đợt 232/233 vẫn nguyên — T7 KHÔNG sửa
  MEMORY.md; parent kiểm lại. Ghi chú cũ của T7-234 về MEMORY.md Đợt 231
  theo bản giả nay đã lỗi thời.
- **Tự sửa 1 lỗi số học trong appendix235.py:** check S4-m185-first-dispatch
  ban đầu ghi dispatch @btime + 10,037 s (SAI — 1796448951.040 − 1796447914
  = 1.037,040 s); đã sửa thành 1.037,040 s lúc 07:03:58Z (kiểm gate sạch
  trong cùng lệnh), chạy lại: 100 check, 0 FAIL.
- Nguồn chuẩn: §14.2-234 BẢN PARENT (19 bullet (a)–(s), aggregate 61.380 B /
  `3ecd4bd9`, parent viết 06:37:11Z trong run c1d8e8b8); T7 dùng (c)/(e)/(f)/
  (q)/(r)/(s) làm chuẩn. Đợt 234 KHÔNG phải đợt sạch (10 vi phạm gate + yên
  #101 không đạt); tổng điền sẵn GIỮ 35; đợt sạch GIỮ 22 (theo (r)-234).
- Hạn nộp cờ: trước ~08:00Z 05/12/2026 (hạn cứng đợt 08:35:51Z). T7 nộp cờ
  lúc 07:05:44Z (mtime LIMITS này) — trong hạn.
- File đổi: `docs/PHASE9_ROUND235_T7_LIMITS.md` + `.done` (0 B) + evidence
  `hidden_files/round235-t7/appendix235.py` + `appendix235.txt` (100 check,
  0 FAIL). Paths: `phase9-round235-t7.txt` (2 entry). KHÔNG PUSH.
