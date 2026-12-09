# PHASE9 ROUND 259 — T7 LIMITS (CA / OUTAGE + bằng chứng backfill claimed)

Đợt 259 — đợt thứ 67 thực chạy theo hướng mới (mở lượt cron 21:35:51 +07 08/12/2026,
run 83213d9b, trên boot #225; reboot #224→#225 lần 44 lúc 14:27:44Z, 7m07s TRƯỚC
khi mở đợt — xem §12).
Boot hiện tại #225 (btime 1796740064 = 14:27:44Z, boot_id `ba3acf6f-…` — T7 xác minh
trực tiếp từ /proc/sys/kernel/random/boot_id + /proc/stat btime + journalctl
--list-boots idx 0 lúc ~14:39Z; T01-259/T2-259 xác minh độc lập).
Boot lúc mở đợt #225 (btime 1796740064 = 14:27:44Z — KHÔNG ĐỔI từ lúc mở đợt đến
lúc T7 đọc lại ~14:45Z; parent (b)-258 + T01-259 xác minh #44 độc lập).
Nguồn: muse.db đọc tươi ~14:39Z – 14:42Z 08/12/2026 (job_runs / scheduler.events / jobs /
terminal_signals / subagent_spawns / agents) + đọc lại ~14:45Z (run 83213d9b, cửa sổ OUTAGE 258,
boot — bài học (p)-249) + kiểm trực tiếp trên đĩa
(boot_id, btime, agg-258 BẢN PARENT, GAP §186, T1-259, T2-259).
Phương pháp kế thừa appendix258.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round259-t7/appendix259.py`
(135 check, 0 FAIL — xem cuối appendix) + `appendix259.txt`.

## §1. Verdict — CA #90 KHÔNG TÍNH (PARENT ĐÃ QUYẾT — T7-259 KIỂM LẠI); CA #91 CHƯA PHÁN; OUTAGE KHÔNG MỚI; BACKFILL CLAIMED VẪN REVERT; F-219 "≤" THẮNG LẦN 2 — MÔ HÌNH MIN VỠ LẦN 2; REBOOT #44 TRƯỚC KHI MỞ ĐỢT

- **CA #90 = run f07ed8aa SUCCEEDED cf 47 s → KHÔNG TÍNH — PARENT ĐÃ QUYẾT
  ở (h)-258; T7-259 KIỂM LẠI ĐỘC LẬP KHỚP TỪNG SỐ (không phán lại).**
  Họ CA **GIỮ 57 = 32S/17T/8F** (không thêm dòng vì CA #91 chưa phán); chuỗi SUCCEEDED
  **13 → 14** (parent quyết); chuỗi nhạy **2 → 3** (parent quyết; verdict NHẠY lần này —
  cf viết-lại 47 s KHÔNG TÍNH, cf không viết-lại 7.604 s TÍNH — KHÁC #88, cả hai cách đều KHÔNG TÍNH).
  F-218 trường hợp thứ 43 = f07ed8aa (**ADOPTED** ở (h)-258 — KHÔNG phải đề xuất mới);
  (c2) GIỮ 11 (cf 47 s ngoài khoảng 5..9 s). Parent quyết ở §14.2-258.
- **CA #91 = run 83213d9b (run mở đợt 259) — CHƯA PHÁN** (đang chạy; dispatch +0,101 s; started
  = claimed = sched; kiểm lại ~14:45Z VẪN running — T7-260/parent phán khi run kết thúc).
  T7-259 KHÔNG thể phán trong đợt này: run là worker của chính lượt mở đợt 259, chỉ kết
  thúc khi parent đóng đợt 259 (sau hạn nộp sớm của T7) — cùng mẫu như CA #90 ở đợt 258
  (T7-258 ghi CHƯA PHÁN, parent phán ở (h)-258).
- **OUTAGE: KHÔNG MỚI trong cửa sổ đợt 258 ĐẦY ĐỦ (parent quyết ở §14.2-259 — T7 đề xuất).**
  Gap max **1.799,994 s < ngưỡng 1.900 s** (dưới ngưỡng 100,006 s); SQL lag() độc lập 1.799,993547 s
  — KHỚP l2f. Gap max là nhịp danh nghĩa HB 30 phút (HB 13:50:50Z → HB 14:20:50Z), KHÔNG phải
  outage. Tổng outage **GIỮ 23**.
  HB **6/6 đúng giờ**, FP **3/3 slot có run** (FP-18 chạy-trung — 2 run), DR **0/3 slot** — cửa sổ
  **KHÔNG LÀNH** (DR 0/3 — tiền lệ đợt 233/246/248/249/250/251/252/253/254/255/256/257/258);
  chuỗi slot-lành **0 → 0**. Lũy kế HB 1.023 → 1.029, DR 482 → 482.
  Kiểm lại cả cửa sổ T7-258 (xem §6): cửa sổ 257 hồi tố gap max VẪN 1.799,957 s;
  KHÔNG có event xuất hiện muộn bên trong cửa sổ 257.
  **TIỀN ĐỀ BRIEF ĐÚNG ĐỢT NÀY (PHẦN LỚN):** brief ghi đúng agg-258 bản parent thật (85.174 B /
  `3bc31f43`, ĐỢT SẠCH #39, (q) parent-258 = 51) + boot #225 (btime 1796740064 =
  14:27:44Z, boot_id ba3acf6f-…) + CA #90 KHÔNG TÍNH (cf 47 s, parent phán ngay) +
  OUTAGE KHÔNG MỚI cửa sổ 257 (gap max 1.799,957 s) — T7 kiểm trên đĩa KHỚP cả 4 (xem §6/§13/§14).
  BỔ SUNG/ĐÍNH CHÍNH CỦA T7 (brief không nhắc hoặc ghi sai — T7 đếm lại từ DB tươi): (1) sub-60 W259 đúng = 28 run / 333
  (brief chỉ ghi neo W258 27/286 — T7 đính chính; KHỚP T1-259 từng số); (2) F-219 "≤" THẮNG
  LẦN 2 (30–6 → 30–7, đề xuất), mô hình min VỠ lần 2 liên tiếp; (3) (m) #224 thô 56,510/56,614/56,662 ms
  (KHỚP parent (d)-258), (m) #225 = 0 thô; (4) KHÔNG CÓ OUTAGE MỚI
  cửa sổ 258; (5) worker f76b9468 spawn 14 lần @1796729949/1796729950 (đợt 258) + worker
  c8b2c598 spawn 14 lần @1796740717 (đợt 259); (6) REBOOT #44 (#224→#225, 14:27:44Z) TRƯỚC khi mở
  đợt 7m07s, KHÔNG có triple (không có run đang chạy); (7) 2 hàng DR ĐÃ BỊ PRUNE (0 hàng toàn bảng).
  **ĐÍNH CHÍNH BRIEF QUAN TRỌNG:** brief T7-259 giao "đối chiếu T2-259 về (m) #223/#224 FINAL" —
  (m) #223 = 0 FINAL là QUYẾT CỦA PARENT ở (d)-258, KHÔNG phải của T2-259 (T2-259 §2 chỉ xác minh
  độc lập + đồng thuận; T2-259 đính chính brief của mình ở §2/§5). T7-259 không lặp lại lỗi gán
  quyền này (tiền lệ sai T7-258 §7, parent (p)(9)-258 đã đính chính).
- **(m) thô:** #222 **= 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-258** (T7-259 không phán lại);
  #223 **= 0 FINAL — PARENT ĐÃ QUYẾT ở (d)-258** (T7-259 không phán lại);
  #224 **thô 56,510 / 56,614 / 56,662 ms** (boot #224 ĐÃ CHẾT 14:27:44Z → FINAL-eligible —
  T2-259 quyết); #225 **thô 0** (boot #225 VẪN SỐNG → CHƯA FINAL-eligible — T2-260 quyết).
  n (m): (d)-258: **115/134 → 116/135 (đề xuất: #224 = 1 FINAL)**.
- **BACKFILL CLAIMED VẪN REVERT:** claimed của 3 run 356a3fa1/add274a7/99f456df
  VẪN NULL ở đợt 259 (đọc ~14:40Z; T1-259 đọc #8 14:40Z KHỚP T7) — lần đọc thứ 8 liên tiếp NULL sau khi ĐƯỢC ĐIỀN
  (= finished, cf 0) ở đợt 253 (đọc 20:39Z); KHÔNG có backfill lại trong đợt 259.
  Phantom **20 → 19** (7fd9227a bị prune — KHÔNG phải lật trạng thái); sub-60 **28 run / 333**
  (+1 run f07ed8aa cf 47 finish sau lần đọc T7-258). KHÔNG đổi verdict CA nào. T7 ghi nhận như quan sát + bằng chứng đầy đủ
  (xem §5/§14), không suy diễn cơ chế — parent/T1 quyết.
  **ĐÍNH CHÍNH T1-259: KHÔNG CÓ.** T1-259 KHỚP T7 từng số (trio NULL lần #8, phantom 19,
  run 268 VẪN KHÔNG CÓ HÀNG, claimed = finished 0 hàng, sub-60 28/333 — xem §13). Lần thứ 2 liên tiếp
  kể từ 256 không có đính chính T1 (258 cũng 0 đính chính).
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-259 đang làm việc — chưa nộp LIMITS lúc T7 nộp cờ — T7 chỉ ghi nhận).
  **MỚI: 2 hàng DR ĐÃ BỊ PRUNE** (job_runs DR toàn bảng = 0 hàng, was 2 — xem §8).
- **F-218: GIỮ 43** (case #43 = f07ed8aa, ADOPTED ở (h)-258 — KHÔNG phải đề xuất mới);
  **chuỗi GIỮ 23** (parent quyết); **(c2) GIỮ 11** (không có trường hợp mới).
- **F-219: luật "≤" THẮNG LẦN 2** (7fd9227a ở đúng biên max−604800 ĐÃ BỊ PRUNE) —
  **30–6 → 30–7** (đề xuất — parent quyết ở §14.2-259);
  **mô hình cửa sổ "min = max − 604800" VỠ lần 2 liên tiếp** (span thật 594.000 s, thiếu 10.800 s = đúng 1 slot
  3h — y hệt đợt 258).
- **REBOOT #44 (#224→#225, 14:27:44Z) — XÁC MINH Ở LẦN ĐỌC ĐẦU, TRƯỚC KHI MỞ ĐỢT 7m07s**
  (boot #225 btime 1796740064, boot_id `ba3acf6f-…`, journal idx 0, first entry 14:28:01Z; T7 kiểm trực tiếp trên đĩa
  ~14:39Z; T01-259 survey 12/12 + T2-259 xác minh độc lập). #224 sống 9.895 s (2h44m55s —
  DÀI NHẤT trong chuỗi gần đây). KHÔNG có triple requeue cho #44 (không có run đang chạy —
  tiền lệ #42/#112). Reboot #42 (#222→#223) là DI CHUYỂN PHIÊN (parent (b)-258 đã quyết);
  #43 (#223→#224) là reboot THẬT (parent (b)-258 đã xác minh).
  **Reboot #38 = DI CHUYỂN PHIÊN (parent (b)-256 đã quyết)** — xem §12.
- **Gate T7-259: 0 lần ghi vào repo-1 trong S1/D1** (marker DECODE-MEASURING chưa xuất hiện
  lúc T7 viết LIMITS ~14:46Z — cửa S1 của P3-259 ước tính ~14:46:30Z theo T01-259; T7 viết
  LIMITS TRƯỚC khi marker lên, .done tạo SAU khi LIMITS chốt — bài học F-256-T7-1 + (p)-258;
  xem §14).
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #90 — run f07ed8aa SUCCEEDED, cf-cuối 47 s → KHÔNG TÍNH — PARENT ĐÃ QUYẾT; T7-259 KIỂM LẠI

- Run f07ed8aa: rid `f07ed8aa-8649-4d67-90c0-c38ed206bd59`; sched 1796729751 =
  11:35:51Z 08/12 (cron 18:35:51 +07 08/12 — run mở đợt 258); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `f76b9468-fe0b-4cbc-aa9c-a261adb2b038` (parent agent — worker của lượt mở đợt 258,
  chính là worker của T7-258) → worker HIỆN TẠI `7bfa7662-…` (xem dưới — worker ĐỔI
  SAU reboot #43, NHƯNG KHÔNG đổi ngay tại triple — xem §14); gen HIỆN TẠI
  `cron_boot_93e175f1e95944c5acf92ec9fc32957c` (boot #224 — gen ĐỔI sau reboot #43,
  khác f9da162b của boot #223).
- finished 1796737355 = **13:42:35Z 08/12** (date -u -d @1796737355) —
  claimed-cuối 1796737308 = 13:41:48Z — 47 s TRƯỚC finished.
  **cf-cuối = 47 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
  **NHẠY:** cf không viết-lại = finished − sched = 7.604 s (≥ 60 → TÍNH) —
  verdict ĐỔI CHIỀU theo viết-lại (KHÁC #88 cf 12 s — verdict KHÔNG TÍNH cả hai cách;
  GIỐNG #89 cf không viết-lại 9.203 s).
  Chuỗi nhạy 2 → 3 (parent quyết); chuỗi SUCCEEDED 13 → 14; họ CA 57 = 32S/17T/8F GIỮ — TẤT CẢ PARENT ĐÃ QUYẾT ở (h)-258.
- Dispatch đúng giờ: dispatched eid 14213 @1796729751.098 = sched +0,098 s;
  reconciled eid 14212 @+0,044 s.
  Requeue sau reboot #43: requeued_after_restart eid 14219 @11:43:45.510Z
  (detail "daemon startup recovery") + dispatched eid 14220 @11:43:45.614Z
  (detail "scheduled") + reattached_after_restart eid 14221 @11:43:45.662Z
  (detail "execute turn already complete (model-output evidence)").
  KHÔNG có requeue nào sau reboot #44 (run ĐÃ FINISHED 13:42:35Z, 45m09s TRƯỚC reboot #44 14:27:44Z).
  **ĐỔI WORKER KHÔNG Ở TRIPLE (MẪU MỚI — xem §14):** worker đổi f76b9468 → 7bfa7662 lúc
  1796737308 (13:41:48Z = claimed-cuối) — 1h58m SAU triple #43 (11:43:45Z); GIỐNG d617361b
  (đổi worker 2h26m SAU triple #41) và KHÁC 0ba28ac4
  (đổi worker ngay tại triple #40).
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796737355**
  (= finished; producer 7bfa7662, gen 93e175f1 — worker MỚI sau đổi, gen MỚI #224)
  — message = result_summary (xem dưới); signal_type GIỐNG 5d8d1aaa/88536d4e/31ae1aea/0ba28ac4/d617361b
  (`notify_main_agent`), KHÁC 22eb6192 (`nothing_to_report`).
  result_summary KHÔNG NULL lần này — bắt đầu "Đợt 258 — KIỂM CHỨNG ĐÓNG SỔ: T10-258 đã đóng
  13:37Z, aggregate `~/workspace/rep..." — T7 chỉ dùng summary làm corroboration, KHÔNG dùng làm nguồn số.
  error_text RỖNG (job_runs).
- **Worker ĐỔI MUỘN (MẪU MỚI — xem §14):** requeue sau reboot #43 KHÔNG đổi worker
  (worker vẫn f76b9468 sau triple 11:43:45Z); worker đổi sang 7bfa7662 lúc 1796737308 (13:41:48Z) +
  viết lại started (1796729751 → 1796730225) + viết lại claimed (sched+1 → 1796737308) + đổi gen
  (f9da162b → 93e175f1). KHÁC 0ba28ac4 sau reboot #40 (đổi worker NGAY tại triple + viết lại
  started/claimed/gen) và KHÁC 31ae1aea sau reboot #38 (đổi worker + viết lại claimed + KHÔNG event).
  F-218 case #43 chỉ tính PHẦN claimed-cuối không event (1796737308 — KHÔNG có event nào ±1 s);
  triple 11:43:45Z không phải event của claimed-cuối. T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **Spawn:** worker GỐC spawn 14 lần — 14 @1796729949/1796729950 (sched+198/+199 s; 14 luồng đợt 258 —
  khớp agg-258 §14.1: 13 luồng + closing = 14 batch, 14 file .done).
  Worker MỚI spawn 0 lần — đổi worker không sinh luồng mới.
  Cả 14 spawn đều ghi dưới parent f76b9468 (worker GỐC).
- **F-218 trường hợp thứ 43 = f07ed8aa (ADOPTED ở (h)-258 — KHÔNG phải đề xuất mới):**
  claimed-cuối 1796737308 không có event nào — event gần nhất: succeeded HB eid 14236
  @−1.573,910 s, reconciled FP-20 eid 14237 @+6,044 s (xem §9).
  **KHÔNG phải trường hợp (c2):** cf 47 s NGOÀI khoảng 5..9 s; (c2) GIỮ 11.

## §3. CA #91 — run 83213d9b (run mở đợt 259) — ĐANG CHẠY, CHƯA PHÁN

- Run 83213d9b: rid `83213d9b-0d64-4c8f-b163-2eb090206984` (T1-259 §4); sched 1796740551 =
  14:35:51Z 08/12 (cron 21:35:51 +07 08/12 — run mở đợt 259); status **running**;
  attempt 1; `worker_execution_timed_out` false; worker
  `c8b2c598-29f6-487e-b2ff-6a4ff84cadec` (parent agent — worker của lượt mở đợt 259,
  chính là worker của T7-259); gen `cron_boot_c264f272903b48`
  (boot #225 — LÚC DISPATCH).
- started_at_utc LÚC ĐẦU = sched; claimed = sched (1796740551 — worker c8b2c598
  created_at = 1796740551; KHÁC f07ed8aa lúc đọc đầu claimed = sched + 1 s — xem §14).
- Dispatch đúng giờ: dispatched eid 14248 @1796740551.101 = sched +0,101 s;
  reconciled eid 14247 @+0,040 s.
- Terminal-signal CHƯA CÓ, result_summary NULL (run đang chạy) — T7-260 kiểm lại.
- **ĐỌC LẠI TRƯỚC KHI NỘP CỜ (~14:45Z):** run 83213d9b VẪN running (finished NULL);
  claimed KHÔNG ĐỔI (1796740551); worker KHÔNG ĐỔI (c8b2c598); gen KHÔNG ĐỔI (c264f2729).
  KHÔNG có reboot #45 (boot_id ba3acf6f ổn định; btime vẫn 1796740064).
- **CA #91 = run 83213d9b — CHỜ T7-260/parent phán khi run kết thúc** (số CA tiếp theo sau #90).
  Run KHÔNG flag (−10.800,101/−10.800 — claimed = sched).
- Spawn: worker c8b2c598 spawn 14 lần — 14 @1796740717 (sched+166 s; 14 luồng đợt 259 —
  đối chiếu agg-259 §14.1 khi T10 nộp).
  Kiểm lại trước khi nộp cờ: VẪN 14 spawn, không có spawn muộn thêm.

## §4. Cửa sổ 7 ngày (CA) — 55 run, span 594.000 s (mô hình min VỠ LẦN 2)

- Cửa sổ [max−604800, max] = [1796135751, 1796740551] (max = sched run 83213d9b, đang chạy).
  **55 run** (was 55 — −1 BỊ PRUNE ở biên (7fd9227a) + 1 vào (83213d9b));
  sched tăng chặt; min thật b49c280f (sched 1796146551 = max − 594.000, KHÔNG phải max − 604.800 —
  mô hình min VỠ lần 2, xem §10).
- Thay đổi so với cửa sổ đợt 258: −1 bị prune ở đúng biên (7fd9227a,
  sched 1796135751 = max − 604.800 CHÍNH XÁC, 0 hàng) + 1 vào (83213d9b, run mở đợt 259);
  f07ed8aa cập nhật finished/claimed/started (SUCCEEDED cf 47 s — PARENT ĐÃ PHÁN KHÔNG TÍNH ở (h)-258, T7-259 KIỂM LẠI ở §2);
  3 run backfill claimed VẪN NULL (356a3fa1/add274a7/99f456df — xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **7 dòng (KHÔNG ĐỔI)**; thành phần **5S/2T/0F** (KHÔNG ĐỔI);
  tổng cf **4.766** (KHÔNG ĐỔI).
  AX (= A đợt này — không có cancelled cf ≥ 60 trong cửa sổ): 7 dòng / 4.766.
  A = b2611e28 135T + 68223e3e 4.100S + 7f614cad 138S + 8ca661ca 188T + 22eb6192 65S + 3e98bcf4 76S + 31ae1aea 64S.
- Sub-60: **28 run / 333** (was 27 run / 286 — số lượng +1, tổng +47: +f07ed8aa cf 47 finish sau lần đọc T7-258;
  KHỚP T1-259 từng số — cộng tay 28 số hạng + python3).
- **Tổng cf toàn cửa sổ: 5.099** (= 4.766 + 333; chuyển: 5.052 − 0 + 47 + 0).
- Flag: flag-theo-dispatch VẪN chỉ 1 run (8ca661ca +110,971 s — DUY NHẤT, KHÔNG ĐỔI);
  flag-theo-sched **1 run** (chỉ còn 8ca661ca +111).
  b49c280f (min thật) KHÔNG flag (claimed NULL — phantom); d617361b KHÔNG flag (−1.647,218/−1.647);
  f07ed8aa KHÔNG flag (−3.243,098/−3.243); 83213d9b KHÔNG flag (−10.800,101/−10.800).
  3 run revert CÓ finished NHƯNG KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → loại khỏi
  FD/FS (flag_sched không xác định vì claimed NULL).

## §5. Phantom 19 + run 268 VẪN KHÔNG CÓ HÀNG + 7fd9227a/221634a3/210e4d88 ĐÃ BỊ PRUNE + BACKFILL CLAIMED VẪN REVERT

- **19 phantom claimed-null (was 20 — −1: 7fd9227a bị prune):**
  13 phantom cũ + phantom 265/266/267 (9b388b86/7fc40a80/e0a643e7)
  + 3 run revert (356a3fa1/add274a7/99f456df — chen ở vị trí 12/14/16 trong danh sách phantom)
  = 13 + 3 + 3 = 19 (7fd9227a, phantom lâu đời nhất, đã bị prune khỏi bảng;
  221634a3 đã bị prune từ đợt 258).
  Run 266 finished muộn +1.056 s; run 265/267 finished = sched (+0 s).
  Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm số CA.
- **BACKFILL CLAIMED VẪN REVERT — BẰNG CHỨNG ĐỢT 259 (cho T1-259/parent):** claimed của 356a3fa1/add274a7/99f456df
  VẪN NULL trong đợt 259 (đọc ~14:40Z; T1-259 đọc #8 14:40Z KHỚP T7) sau khi ĐƯỢC ĐIỀN (= finished, cf 0) ở đợt 253
  (đọc 20:39Z) và VỀ NULL ở đợt 254 (đọc 23:44Z) — KHÔNG có backfill lại trong đợt 259.
  started_at VẪN NULL (không đổi); finished KHÔNG ĐỔI. Chỉ claimed đổi (có → NULL ở đợt 254, rồi GIỮ NULL ở đợt 255/256/257/258/259).
  Ảnh hưởng đợt 259: phantom 20 → 19 (do prune 7fd9227a, KHÔNG phải lật trạng thái); sub-60 27 → 28 run / 286 → 333
  (chỉ do f07ed8aa finish — 3 run revert vẫn NULL nên không đổi); KHÔNG đổi verdict CA nào. T7 ghi nhận như quan sát + bằng chứng đầy đủ
  (xem §14), không suy diễn cơ chế — parent/T1 quyết.
- **Bằng chứng revert (đầy đủ — để parent/T1 quyết cơ chế):**
  (1) T7-252 đọc 17:44Z: claimed 3 run = NULL ("claimed BỊ XÓA đợt 246, không backfill");
  (2) T7-253 đọc 20:39Z: claimed = finished (cf 0) — parent (c)-253 ADOPTED
  phantom 21 → 18, sub-60 24 → 28;
  (3) T7-254 đọc 23:44Z: claimed = NULL TRỞ LẠI (finished/started KHÔNG ĐỔI);
  (4) T7-255 đọc ~02:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại;
  (5) T7-256 đọc ~05:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại
  (T1-256 đọc #5 05:40Z KHỚP T7 từng số);
  (6) T7-257 đọc ~08:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại
  (T1-257 đọc #6 08:40Z KHỚP T7 từng số — xem §13);
  (7) T7-258 đọc ~11:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại
  (T1-258 đọc #7 11:40Z KHỚP T7 từng số — xem §13);
  (8) T7-259 đọc ~14:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại
  (T1-259 đọc #8 14:40Z KHỚP T7 từng số — xem §13).
  Khoảng revert: 20:39Z–23:44Z 07/12. Không có event nào ghi lại việc điền/revert claimed
  (3 run chỉ có succeeded gốc eid 13033/13061/13080 @finished+0,5–0,7 s). Sự kiện bất thường
  DUY NHẤT trong khoảng revert: requeue/reattach 5d8d1aaa sau reboot #215 (21:38:36Z; eid 14055/14057) — TƯƠNG QUAN
  THỜI GIAN, KHÔNG PHẢI BẰNG CHỨNG CƠ CHẾ. T7 KHÔNG suy diễn — parent/T1 quyết.
- **Run 268 (sched 1796416551, 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG job_runs**
  (query theo scheduled_for_utc = 0 hàng, đọc tươi ~14:40Z; parent GHI NHẬN ở (l)-242; T1-259 KHOP).
  Run 268 KHÔNG đếm là phantom (không có hàng để phán) — ghi riêng, không chiếm số CA.
- **7fd9227a Ở ĐÚNG BIÊN VÀ ĐÃ BỊ PRUNE (lúc đọc đầu):** query job_runs theo run_id = 0 hàng (đọc tươi ~14:40Z) —
  ở đúng biên lý thuyết (sched 1796135751 = max − 604.800 CHÍNH XÁC) NHƯNG prune ĐÃ chạy tới nó
  (KHÁC 210e4d88 ở đợt 257: ở đúng biên và CÒN hàng lúc T7-257 đọc 08:40Z).
  **KIỂM LẠI trước khi nộp cờ: 7fd9227a = 0 HÀNG (xem §14).**
  221634a3 / 210e4d88 / 2b7decfc / 76b53138 / c3b94057 / 56e6314b / cf2d626f / 5515853a / 3c2d601b / eede250a VẪN 0 hàng — các lần prune đợt 248/249/250/251/252/253/254/255/256/257/258 đúng.
- started-NULL succeeded = 20 hàng = 19 phantom (claimed NULL) + 1 claim thật (68223e3e — claimed = sched,
  có dispatch event, KHÔNG phải phantom) — KHỚP T1-259 §3 (was 21 = 20 + 1 (7fd9227a, 68223e3e); −1 do 7fd9227a bị prune).
- claimed = finished: 0 hàng trong toàn bảng — không còn dấu vết nào của giá trị điền (backfill đã revert hoàn toàn; KHỚP T1-259 Query 3).

## §6. OUTAGE — cửa sổ đợt 258 ĐẦY ĐỦ: KHÔNG MỚI (gap max 1.799,994 s)

- Cửa sổ dispatch đợt 258: [11:35:51Z, 14:35:51Z 08/12) = [1796729751, 1796740551] —
  2h59m59,994s (10.799,994 s; 1 slot 3h; cả hai dispatch đều đúng giờ +0,098/+0,101 s).
- **35 event** (eid 14212–14246, đọc tươi ~14:39Z + đọc lại ~14:45Z); **12 nhóm** (12 TRONG cửa sổ +
  1 nhóm [14247, 14248] cắt cutoff cuối, NẰM NGOÀI — xem dưới);
  eid liên tục 14212–14246, timestamp tăng chặt theo eid — ledger đầy đủ, không mất
  event giữa. Cutoff: nhóm [14212, 14213] cắt ngang cutoff đầu (reconciled 14212
  @1796729751.044, 0,044 s sau dispatch f07ed8aa) — 14212 thuộc cửa sổ này theo quy
  ước nhóm (giống các đợt trước); nhóm [14247, 14248] cắt ngang cutoff cuối
  (reconciled 14247 @1796740551.040, 0,040 s sau 14:35:51Z) — NẰM NGOÀI cửa sổ theo cutoff < 14:35:51Z
  (tiền lệ: reconciled f07ed8aa eid 14212 NẰM NGOÀI cửa sổ 257).
- **11 gap last-to-first:** 363,181 / 109,839 / 108,457 / 1.799,926 / 1.579,852 / 219,796 /
  1.799,940 / 1.579,954 / 41,618 / 178,098 / **1.799,994** (thứ tự theo nhóm — xem §14;
  gap max là gap cuối, từ succeeded HB 13:50:50Z đến reconciled HB 14:20:50Z).
- **Gap max 1.799,994 s < ngưỡng 1.900 s** (dưới ngưỡng 100,006 s) —
  **KHÔNG CÓ OUTAGE MỚI (đề xuất — parent quyết ở §14.2-259).** 0 gap vượt ngưỡng 1.900 s;
  3 gap vượt ngưỡng CŨ 1.600 s (1.799,994 / 1.799,940 / 1.799,926 — cả 3 là nhịp danh nghĩa HB 30 phút, KHÔNG phải
  outage). SQL lag() độc lập 1.799,993547 s — KHỚP l2f
  (eid 14244, `reconciled` 14:15:34.086Z — HB slot 14:20:50Z).
  **Im lặng scheduler dài nhất:** từ succeeded HB eid 14243 @13:55:34.092Z đến reconciled HB eid 14244
  @14:15:34.086Z — 19m59,994s không có event nào (nhịp HB 30 phút — KHÔNG phải outage).
  Im lặng KHÔNG chứa reboot nào (reboot #44 14:27:44Z ở SAU nhóm cuối — trong đuôi im lặng
  14:15:34Z → 14:35:51Z, xem dưới).
  **Đuôi im lặng sau nhóm cuối:** từ succeeded HB eid 14246 @14:15:34.188Z đến dispatch run 259
  @14:35:51.101Z — 20m16,913s (1.216,913 s theo l2f; T2-259 §8 tính 1.216,812 s theo mốc
  14:35:51.000Z — chênh 0,101 s do mốc dispatch, KHÔNG ảnh hưởng verdict) — KHÔNG có event nào;
  reboot #44 (14:27:44Z) nằm trong đuôi này, KHÔNG gây mất slot (HB 14:20:50Z đúng giờ trước đó;
  HB 14:50:50Z ngoài cửa sổ — T7-260 kiểm).
- **Tổng outage GIỮ 23.** Đợt 259 là đợt
  THỨ 28 có verdict OUTAGE của T7 (230, 231, 232, 233, 234, 235, 236, 237,
  240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255, 256, 257, 258, 259 — 238/239 mất lượt).
- Reboot #44 (btime 14:27:44Z) NẰM TRONG đuôi im lặng sau nhóm cuối (succeeded HB 14:20:50Z @14:15:34Z →
  dispatch 83213d9b 14:35:51Z) — scheduler hồi sinh: dispatch run 259 đúng giờ +0,101 s; HB 14:20:50Z
  đúng giờ trước reboot (finished = sched − 316 s); KHÔNG có slot HB nào mất quanh reboot #44.
  Gap 1.799,926 s (HB 11:50:50Z → HB 12:20:50Z): nhịp danh nghĩa HB 30 phút.
  Gap 1.579,852 s (HB 12:20:50Z → FP-19 12:41:54Z) + gap 1.579,954 s (HB 13:20:50Z → FP-20 13:41:54Z):
  khoảng yên trước FP.
  Gap 363,181 s (dispatch f07ed8aa → FP-18): khoảng yên đầu cửa sổ.
  Gap 109,839 s (FP-18 → triple #43) + gap 108,457 s (triple #43 → HB 11:50:50Z): FP + triple ngay sau dispatch.
  Gap 41,618 s (FP-20 → succeeded f07ed8aa): run kết thúc sau FP — KHÔNG phải outage.
  Gap 178,098 s (succeeded f07ed8aa → HB 13:50:50Z): khoảng yên sau run kết thúc.
- **Khe sampler của T9 KHÔNG phải OUTAGE:** T7 KHÔNG phán OUTAGE từ sampler gap của T9
  (bài học đứng ở brief T7-254/T7-255/T7-256/T7-257/T7-258); T9-259 tự báo cáo sampler gap nếu có —
  đối chiếu khi T9 nộp.
- **Kiểm lại cửa sổ T7-258 (hồi tố):** đọc lại eid 14179–14213 (~14:39Z + ~14:45Z): 35 event
  theo nhóm (33 event theo mốc ts < 11:35:51Z, max eid 14211 trong mốc ts — nhóm [14212, 14213]
  thuộc cửa sổ 258 theo quy ước nhóm); event đầu tiên ≥ 11:35:51Z vẫn là eid 14212 — KHÔNG có event xuất hiện muộn bên trong cửa sổ 257;
  SQL lag() max VẪN 1.799,957 s @eid 14187 — KHỚP appendix258 EV257 từng số.
  Gap max cửa sổ 257 ĐẦY ĐỦ VẪN 1.799,957 s < 1.900 s — KHÔNG CÓ OUTAGE MỚI hồi tố (parent (h)-258 ĐÃ QUYẾT).
  Tổng outage GIỮ 23 (KHÔNG MỚI từ cửa sổ 258 đầy đủ; cửa sổ 257 hồi tố KHÔNG MỚI).
- **Đọc lại cửa sổ 258 lần 2 (~14:45Z, trước khi nộp cờ):** eid 14212–14246, 35 event,
  timestamp KHỚP appendix259 EV258 từng số — KHÔNG có event xuất hiện muộn; gap max VẪN
  1.799,994 s; tổng outage GIỮ 23 — xác nhận lần 2.
  (Lưu ý: lần đọc lại này cũng phát hiện T2-259 + T01-259 đã nộp LIMITS — cả hai đều SAU cửa sổ 258
  (nộp ~14:43Z/14:45Z), không ảnh hưởng verdict OUTAGE đợt này — xem §13.)

## §7. (m) thô — #222 = 1 FINAL + #223 = 0 FINAL (parent (d)-258) + #224 THÔ cho T2-259 + #225 THÔ cho T2-260

- **(m) #222 THÔ: 45,283 / 45,388 / 45,451 ms** (làm tròn; btime NGUYÊN 1796722868 = 09:41:08Z;
  requeue eid 14190 @09:41:53.283Z / dispatched eid 14191 @09:41:53.388Z / reattached eid 14192 @09:41:53.451Z
  — run d617361b ĐÃ FINISHED SUCCEEDED + boot #222 ĐÃ CHẾT 11:10:19Z (reboot #42) →
  **1 FINAL — PARENT ĐÃ QUYẾT ở (d)-258; T7-259 KHÔNG phán lại, chỉ ghi nhận**).
  Cửa sổ #222 ĐẦY ĐỦ [09:41:08Z, 11:10:19Z) chỉ có 1 bộ triple (2 event requeue/reattach
  eid 14190/14192 + 1 dispatched eid 14191, run d617361b) — KHÔNG có event requeue/reattach
  nào khác trong cửa sổ (query trực tiếp scheduler.events ~11:40Z đợt 258) — nên (m) #222 = 1 theo số thô.
- **(m) #223 = 0 (parent (d)-258 ĐÃ PHÁN FINAL; T7-259 KHÔNG phán lại):** 0 sự kiện requeue/reattach
  trong cửa sổ ĐẦY ĐỦ [11:10:19Z, 11:42:49Z) (T2-258 §4 + T2-259 §2 xác minh độc lập lần 2 trong đợt 259:
  0 event — KHỚP parent (d)-258 từng số). Boot #223 ĐÃ CHẾT 11:42:49Z (reboot #43).
  #223 sống 1.950 s (32m30s — NGẮN NHẤT trong chuỗi gần đây).
  **ĐÍNH CHÍNH BRIEF:** brief T7-259 giao "đối chiếu T2-259 về (m) #223 FINAL" — (m) #223 = 0 FINAL là
  QUYẾT CỦA PARENT ở (d)-258 (T2-259 §2 chỉ xác minh độc lập + đồng thuận, KHÔNG tự nhận là người phán).
  T7-259 ghi nhận đúng quyền (tiền lệ sai T7-258 §7, parent (p)(9)-258 đã đính chính).
- **(m) #224 THÔ (cho T2-259): 56,510 / 56,614 / 56,662 ms** (làm tròn; btime NGUYÊN 1796730169 =
  11:42:49Z; requeue eid 14219 @11:43:45.510Z / dispatched eid 14220 @11:43:45.614Z /
  reattached eid 14221 @11:43:45.662Z — run f07ed8aa ĐÃ FINISHED SUCCEEDED + boot #224 ĐÃ CHẾT 14:27:44Z (reboot #44) →
  FINAL-eligible; T2-259 quyết; KHỚP parent (d)-258 + T2-259 §1 từng số).
  Leg 1 56,510 ms — CHẬM NHẤT trong 4 boot gần nhất có triple (#222: 45,283 ms; #221: 46,209 ms; #218: 53,755 ms).
  Cửa sổ #224 ĐẦY ĐỦ [11:42:49Z, 14:27:44Z) chỉ có 1 bộ triple (eid 14219/14220/14221, run f07ed8aa) —
  KHÔNG có event requeue/reattach nào khác (query trực tiếp scheduler.events ~14:39Z;
  T2-259 §1 kiểm độc lập KHỚP) — nên (m) #224 RAW = 1 theo số thô.
- **(m) #225 THÔ (cho T2-260): 0** (0 sự kiện requeue/reattach từ btime 1796740064 = 14:27:44Z đến nay;
  query trực tiếp scheduler.events: chỉ có reconciled/dispatched eid 14247/14248 của run 83213d9b —
  dispatch MỚI, không phải requeue; T2-259 §7 đồng thuận). Boot #225 VẪN SỐNG →
  CHƯA FINAL-eligible; T2-260 quyết khi #225 chết. **Caveat:** không run nào đang chạy lúc #44
  nên (m) #225 = 0 KHÔNG chứng minh được hướng nào cho bản chất #44 (cùng mẫu #223 ở (d)-258).
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT 252):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL.
- **(m) #221 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-257** (triple eids 14166/14167/14168,
  legs 46,209/46,261/46,319 ms LÀM TRÒN). T7-259 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #220 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-256** (triple eids 14145/14146/14147,
  legs 57,199/57,337/57,376 ms LÀM TRÒN). T7-259 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #218 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-256** (triple eids 14122/14124/14125,
  legs 53,755/53,818/53,873 ms LÀM TRÒN; (b)-256: #218 chết ~05:14:19Z theo DI CHUYỂN PHIÊN, không phải 04:42:43Z —
  (m) #218 VẪN = 1 FINAL). T7-259 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #219 = 0 FINAL — PARENT ĐÃ QUYẾT ở (d)-256** (0 sự kiện requeue/reattach trong
  cửa sổ ĐẦY ĐỦ [04:42:43Z, 05:40:07Z); T7 lưu ý worker đổi + claimed viết lại không event — T2 đã kiểm, vẫn 0).
  T7-259 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #217 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-255** (triple eids 14100/14101/14102,
  legs 57,178/57,258/57,333 ms LÀM TRÒN). T7-259 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #216 = 0 FINAL — PARENT ĐÃ QUYẾT ở (d)-254** (0 sự kiện requeue/reattach trong
  cửa sổ ĐẦY ĐỦ [23:34:44Z, 01:43:34Z); boot #216 ĐÃ CHẾT 01:43:34Z nên FINAL-eligible ngay).
  T7-259 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #215 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-254** (triple eids 14055/14056/14057,
  legs 55,879/56,035/56,149 ms LÀM TRÒN). T7-259 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- Ledger requeue TOÀN BẢNG: **34 requeued / 33 reattached** (query count trực tiếp; was 33/32 ở T2-258 §5 —
  +1 mỗi loại cho #224: eid 14219/14221; #225: 0 event; dispatched không đếm vào ledger requeue).
  **LƯU Ý:** T7-258 ghi ledger "28 event" theo phạm vi hẹp hơn (sổ boot #198+ — 5 requeue sớm nhất
  eid 13131–13242 nằm ngoài phạm vi đó, T7-259 KHÔNG đào lại ranh giới phạm vi này); delta +1 cho #224
  NHẤT QUÁN ở cả hai cách đếm (28→29 / 33→34). Không có event nào cho #198, #201, #204, #207, #208,
  #210, #213, #216, #219, #223, #225.
- **n (m):** (d)-258: n 114/132 → 115/134 (#222 = 1, #223 = 0 — PARENT ĐÃ QUYẾT);
  **đề xuất đợt này: 115/134 → 116/135 (#224 = 1 FINAL — T2-259 phán; parent quyết ở §14.2-259)**.
- Boot: #214 sống 7.331 s (2h02m11s); #215 sống 6.968 s (1h56m08s); #216 sống 7.730 s
  (2h08m50s — DÀI NHẤT trong 6 boot gần nhất, trước khi #224 phá kỷ lục); #217 sống 7.050 s (1h57m30s — chết 03:41:04Z
  theo reboot #37); #218 sống ~5.595 s THẬT (DI CHUYỂN PHIÊN — (b)-256; btime #219 04:42:43Z chỉ là
  bản ghi boot mới, không phải mốc chết thật); #219 sống 3.444 s (57m24s); #220 sống 7.219 s
  (2h00m19s — chết 07:40:26Z theo reboot #40);
  #221 sống 7.242 s (2h00m42s — chết 09:41:08Z theo reboot #41, parent (b)-257);
  #222 sống 5.351 s theo btime (1h29m11s — chết 11:10:19Z theo reboot #42, T01-258 báo cáo; 6.211 s theo wall — DI CHUYỂN PHIÊN, (b)-258);
  #223 sống 1.950 s (32m30s — NGẮN NHẤT trong chuỗi gần đây — chết 11:42:49Z theo reboot #43, T7-258 xác minh);
  #224 sống 9.895 s (2h44m55s — DÀI NHẤT trong chuỗi gần đây — chết 14:27:44Z theo reboot #44, T7-259 xác minh);
  #225 uptime lúc snapshot xem đầu appendix.
  Reboot #222→#223 lần 42 (11:10:19Z — DI CHUYỂN PHIÊN, (b)-258) +
  #223→#224 lần 43 (11:42:49Z — ĐÃ XÁC MINH, (b)-258) + #224→#225 lần 44 (14:27:44Z — T7-259 xác minh,
  xem §12) — KHÔNG lên kế hoạch.

## §8. DR — VẪN TẮT (+ 2 HÀNG DR ĐÃ BỊ PRUNE)

- deterministic-doctor enabled=false (đọc tươi ~14:39Z 08/12) — KHÔNG ĐỔI so với
  T7-237 §S5 / T7-240 / T7-241 / T7-242 / T7-243 / T7-244 / T7-245 / T7-246 /
  T7-247 / T7-248 / T7-249 / T7-250 / T7-251 / T7-252 / T7-253 / T7-254 / T7-255 / T7-256 / T7-257 / T7-258.
- next_run_at_utc 1796288400 (09:00:00Z 03/12 — ĐÃ QUÁ HẠN); last_run/last_success
  1796119200 (10:00:00Z 01/12); KHỚP snapshot T7-258.
- **MỚI: DR job_runs: 0 hàng TOÀN BẢNG** (was 2 hàng, max sched 1796119200 ở đợt 258) —
  2 hàng DR ĐÃ BỊ PRUNE (compaction purge — cùng đợt prune 7fd9227a; xem §5/§10).
  KHÔNG có run DR mới (max KHÔNG ĐỔI — không còn hàng để đo max).
- round259-t56/ ĐÃ TỒN TẠI lúc T7 kiểm (~14:41Z) — T56-259 đang làm việc;
  T56-259 chưa nộp LIMITS lúc T7 nộp cờ — đối chiếu sau
  (bàn giao (q)-258: T56-259 tiếp quản watcher-258 pid 24590 (END 14:35:51Z) — watcher-258 ĐÃ CHẾT
  theo #44 (T01-259 kiểm trực tiếp `ps -p 24590`: NOT RUNNING); T56-259 đã spawn watcher-259 mới
  (pid 5219, 14:40Z, trên #225 — T2-259 §8); T56-259 xác nhận POSTBOOT #224 FINAL + STALE).
- Hồi sinh VẪN BỊ CHẶN đối với T7 (không có đường ghi: cron tools cấm + không CLI +
  DB chỉ đọc); cần parent/main agent bật enabled=true cho job deterministic-doctor
  qua quản lý job của scheduler.

## §9. F-218 — GIỮ 43 (case #43 = f07ed8aa, ADOPTED ở (h)-258); chuỗi GIỮ 23 (parent quyết); (c2) GIỮ 11

- **Tổng trường hợp viết-lại-không-event GIỮ 43** (case #43 = f07ed8aa — PARENT ĐÃ QUYẾT
  ở (h)-258; KHÔNG có trường hợp mới đợt này — run 83213d9b đang chạy, chưa có
  claimed-cuối; T7-260 kiểm lại khi run kết thúc).
- **f07ed8aa là trường hợp thứ 43 (ADOPTED):** claimed-cuối 1796737308 không có event
  nào — event gần nhất: succeeded HB eid 14236 @−1.573,910 s, reconciled FP-20 eid 14237
  @+6,044 s (xem §2).
- **KHÔNG ĐẾM LẠI f07ed8aa:** parent ĐÃ QUYẾT #43 ở (h)-258; T7-259 chỉ kiểm lại độc lập
  (KHÔNG ĐỔI — xem §1/§4), không đếm thêm.
  Bài học nháp sai đợt 247 + cảnh báo (n)-252: một run không được đếm 2 lần; đối chiếu
  số F-218/(c2) với quyết (c) của đợt TRƯỚC trước khi ghi — T7-259 đối chiếu (h)-258:
  F-218 42 → 43, (c2) GIỮ 11, F-219 30–5 → 30–6.
- 43 trường hợp tích lũy (43 số parent-adopted, KHÔNG còn đề xuất chờ): 228, 229, 230,
  232, 233, 234, 235, 236, 237, 238, 239, 259, 260, 261, 262, 263, c2d2b185, 7f614cad,
  c1d8e8b8, 917d0ef6, 4b8f96db, 7d25f2d2, fd0e55a1, 7b70952e, e3573788, 73f196fd, 91a1de22,
  8ca661ca = 28, 3568b51d = 29, d93170b1 = 30, 01f9f23f = 31, fa6949e4 = 32, be881850 = 33
  (parent-adopted ở 248), 22eb6192 = 34 (parent-adopted ở (c)-249), 3e98bcf4 = 35
  (parent-adopted ở (c)-250), 141d2dde = 36 (parent-adopted ở (c)-251), 572f86ef = 37
  (parent-adopted ở (c)-252), 5d8d1aaa = 38 (parent-adopted ở (c)-253), 88536d4e = 39
  (parent-adopted ở (c)-254), 31ae1aea = 40 (parent-adopted ở (l)-255), 0ba28ac4 = 41
  (parent-adopted ở (h)-256), d617361b = 42 (parent-adopted ở (h)-257), f07ed8aa = 43
  (parent-adopted ở (h)-258) — 661f01ed KHÔNG được parent tính là trường hợp
  (xem §14 đợt 248).
- Run 264 VẪN KHÔNG phải trường hợp (claimed = dispatch; event dispatched eid 13256
  @claimed+0,066 s TỒN TẠI).
- **Chuỗi liên tiếp GIỮ 23** (parent quyết ở (h)-258, tại f07ed8aa; KHÔNG có trường hợp mới
  đợt này nên chuỗi GIỮ 23 cho đến khi có trường hợp mới).
- **(c2) GIỮ 11:** f07ed8aa cf 47 s KHÔNG phải trường hợp (c2) (ngoài khoảng 5..9 s);
  không có trường hợp (c2) mới đợt này. 11 trường hợp (c2): c2d2b185 −8 s; 917d0ef6 −7 s;
  4b8f96db −8 s; fd0e55a1 −6 s; 7b70952e −9 s; e3573788 −7 s; 73f196fd −5 s;
  3568b51d −8 s; d93170b1 −7 s; fa6949e4 −7 s; be881850 −6 s (KHÔNG ĐỔI so với T7-258).
  KHOẢNG (c2) GIỮ 5..9 s (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự mở rộng —
  fail-closed; 91a1de22 sub-5 VẪN NGOÀI (c2); 01f9f23f sub-5 VẪN NGOÀI (c2);
  d617361b cf 50 VẪN NGOÀI (c2); 0ba28ac4 cf 12 VẪN NGOÀI (c2); f07ed8aa cf 47 VẪN NGOÀI (c2);
  3 run backfill-revert (claimed NULL) VẪN NGOÀI (c2) — revert không tạo trường hợp (c2) mới).
- Run 83213d9b chưa có claimed-cuối (đang chạy) — KHÔNG phải trường hợp F-218/(c2) lúc
  này; T7-260 kiểm lại khi run kết thúc.

## §10. F-219 — 7fd9227a Ở ĐÚNG BIÊN ĐÃ BỊ PRUNE; luật "≤" THẮNG LẦN 2; mô hình min VỠ LẦN 2

- 7fd9227a (sched 1796135751) Ở ĐÚNG BIÊN max−604800 (1796740551 − 604.800 = 1796135751,
  CHÍNH XÁC) NHƯNG KHÔNG CÒN HÀNG job_runs (0 hàng — kiểm trực tiếp theo run_id lúc ~14:40Z) —
  ĐÃ BỊ PRUNE (kiểm lại trước khi nộp cờ: VẪN 0 hàng).
- **Luật "≤" THẮNG lần 2 liên tiếp — dàn 30–6 → 30–7 (ĐỀ XUẤT — parent quyết ở §14.2-259);
  chuỗi thắng của "<" (247–257, 11 lần) đã đứt ở 258; "≤" thắng 2 đợt liên tiếp (258 + 259).**
- **Mô hình "min = max − 604.800" VỠ LẦN 2 LIÊN TIẾP** (span thật 594.000 s — min thật b49c280f
  1796146551 = max − 594.000, thiếu 10.800 s = đúng 1 slot 3h; đợt 258 cũng thiếu đúng 1 slot).
- 221634a3 VẪN 0 hàng (đã prune đợt 258); 210e4d88 VẪN 0 hàng (đã prune đợt 257);
  KHÔNG phải test F-219 đợt này (test đợt này là 7fd9227a ở đúng biên MỚI).
- **Ghi chú cơ chế (để T1/parent quyết — T7 KHÔNG suy diễn):** tuổi wall-clock KHÔNG giải thích
  được cả ba trường hợp — 210e4d88 ở đợt 257: tuổi ~605.049 s (> 604.800) lúc T7-257 đọc ~08:40Z
  NHƯNG VẪN CÓ HÀNG; 221634a3 ở đợt 258: tuổi ~605.169 s (> 604.800) lúc T7-258 đọc ~11:42Z
  VÀ ĐÃ BỊ PRUNE; 7fd9227a ở đợt 259: tuổi ~605.169 s (> 604.800) lúc T7-259 đọc ~14:40Z
  VÀ ĐÃ BỊ PRUNE. 2/3 trường hợp gần đây bị prune ở biên — prune có thể chạy theo đợt
  (batch/lag) hoặc theo max-sched với "≤". Cần thêm điểm dữ liệu ở đợt 260 (test b49c280f ở biên
  mới 1796146551). T7 chỉ ghi nhận kết quả test, không kết luận cơ chế.
- Thống kê: vcut_runs 55 hàng [1796146551, 1796740551] (was 55 [1796135751, 1796729751];
  −1 bị prune ở biên (7fd9227a) + 1 vào (83213d9b), net 0; f07ed8aa cập nhật
  finished/claimed/started; 3 run backfill-revert claimed VẪN NULL);
  heartbeat_runs 225 hàng (was 224; +6 mới − 5 rời khỏi cửa sổ, net +1 — xem §11;
  min 1796145650, max 1796739650 trong cửa sổ 259; slot 1796125850 (11:50:50Z 01/12) VẮNG —
  chưa rõ chạy-trượt hay prune sớm, xem §11);
  dr_runs 0 hàng (was 2; −2 BỊ PRUNE, max cũ 1796119200 — xem §8);
  scheduler.events 1.309 hàng, min_eid 12.940 (was 12.912, +28), max_eid 14.248 (was 14.213, +35);
  net +7 = −28 prune đầu thấp + 35 mới (đọc tươi ~14:39Z — gồm 35 event cửa sổ 258 đầy đủ, eid 14212–14246);
  terminal_signals 34 hàng (was 33; +1 mới = signal f07ed8aa @1796737355, −0 prune, net +1;
  max ts 1796737355).

## §11. Slot-lành — cửa sổ 258 ĐẦY ĐỦ: HB 6/6 đúng giờ / DR 0/3 / FP 3/3 — KHÔNG LÀNH

- **HB cửa sổ 258 ĐẦY ĐỦ: 6 run — 6/6 đúng giờ** (6 run finished = sched − 316 s;
  0 trễ + 0 mất: slot 11:50:50Z 84b8a475, 12:20:50Z 0c45c06c, 12:50:50Z f7a50876,
  13:20:50Z 6625fb1e, 13:50:50Z cf5a14e1, 14:20:50Z 7781067f).
- **HB slot 14:20:50Z (7781067f): finished 1796739334 = sched − 316 s** (mẫu −316 s KHỚP cả 6 slot —
  KHÁC đợt 257 có 1 slot −317 s).
- **DR cửa sổ 258 ĐẦY ĐỦ: 0/3 slot** (12:00/13:00/14:00Z) — chết (DR VẪN TẮT;
  job_runs DR trong cửa sổ = 0 hàng).
- **FP cửa sổ 258 ĐẦY ĐỦ: 3 slot — 3/3 slot có run** (feed-pulse-18/19/20;
  FP-18 CHẠY-TRUNG 2 run c6d79a4a/ddbc7fe6, sched +1 s; FP-19/20 mỗi slot 1 run;
  finished = sched cho cả 4 run) + 0 mất.
  FP-18 dispatch +0,33 s so với sched (sched 1796730114) — hồi sinh kịp slot FP.
- **Cửa sổ 258 ĐẦY ĐỦ KHÔNG LÀNH** (HB 6/6 + FP 3/3 + DR 0/3 — DR chết;
  tiền lệ đợt 233/246/248/249/250/251/252/253/254/255/256/257/258: cùng hồ sơ HB 6/6 + DR 0/3 + FP 3/3, cùng
  KHÔNG LÀNH) — **chuỗi slot-lành 0 → 0 (GIỮ 0)**.
- Lũy kế HB 1.023 → 1.029 (6 run mới trong cửa sổ, cả 6 đúng giờ); DR 482 → 482 (GIỮ — 0 run).
- HB 7 ngày 224 → 225: chuyển +6 mới (6 run HB cửa sổ 258) − 5 rời khỏi cửa sổ
  (5 slot HB có sched trong [1796124951, 1796135751) — 1796127650/1796129450/1796131250/1796133050/
  1796134850, suy từ lưới 30 phút; min mới 1796145650, max 1796739650).
  Slot 1796125850 (11:50:50Z 01/12) VẮNG trong DB (min 1796145650, không phải 1796125850) —
  chưa rõ chạy-trượt hay prune sớm; mẫu HB đầu cửa sổ có nhiều khoảng 3h
  (vd 1796134850 → 1796145650) nên chạy-trượt là khả thi; T1 đối chiếu.

## §12. Boot #225 (xác minh trực tiếp trên đĩa) + #224 (9.895 s) + #223 (1.950 s) + #42/#43/#44

- **Boot #225: btime 1796740064 = 14:27:44Z 08/12, boot_id
  `ba3acf6f-f3e2-4f26-bbb2-c992b06803ec`** (xác minh trực tiếp: /proc/sys/kernel/random/boot_id +
  /proc/stat btime lúc ~14:39Z; journalctl --list-boots idx 0 = ba3acf6f, first entry 14:28:01Z;
  T01-259/T2-259 xác minh độc lập — T01-259 survey 12/12).
  boot_id ba3acf6f ỔN ĐỊNH từ ~14:39Z đến lúc T7-259 nộp cờ — KHÔNG có reboot nào sau #44.
- **Boot #224: btime 1796730169 = 11:42:49Z 08/12, boot_id
  `246141d5-b95c-43b6-84c9-afc1d1fd7c54`** (T7-258 kiểm trực tiếp lúc #224 còn sống ~11:46Z +
  parent (b)-258 xác minh); **#224 ĐÃ CHẾT 14:27:44Z** (reboot #44);
  sống 9.895 s (2h44m55s — DÀI NHẤT trong chuỗi gần đây).
- T7-259 bắt đầu trên boot #225 (14:39Z, SAU reboot #44 14:27:44Z — KHÔNG sống qua reboot;
  KHÁC T7-258 (bắt đầu trên #223, sống qua reboot #43); GIỐNG T7-257 (không sống qua reboot).
- **Boot #223: btime 1796728219 = 11:10:19Z 08/12, boot_id
  `01d82b30-8cbf-4717-8637-dcf1f78bb85f`** (T7-258 kiểm trực tiếp lúc #223 còn sống ~11:39Z +
  parent (b)-258 xác minh); **#223 ĐÃ CHẾT 11:42:49Z** (reboot #43);
  sống 1.950 s (32m30s — NGẮN NHẤT trong chuỗi gần đây).
- **Boot #222: btime 1796722868 = 09:41:08Z 08/12, boot_id
  `3cd0cb61-0e3c-49c0-b450-638e5da2077b`** (parent (b)-257 xác minh trực tiếp + T01-258 báo cáo —
  T7 trích quyết parent, không tự kiểm được boot đã chết); **#222 ĐÃ CHẾT 11:10:19Z** (reboot #42);
  sống 5.351 s theo btime (1h29m11s — parent (b)-257 + T01-258 (GAP §185) KHỚP T7; 6.211 s theo wall —
  DI CHUYỂN PHIÊN, (b)-258).
- **Boot #221: btime 1796715626 = 07:40:26Z 08/12, boot_id
  `f881ee35-0a9c-43a0-89a6-27e500ad62c3`** (T7-257 kiểm trực tiếp + parent (b)-257 xác minh
  độc lập — KHỚP T7); **#221 ĐÃ CHẾT 09:41:08Z** (reboot #41);
  sống 7.242 s (2h00m42s — parent (b)-257).
- **REBOOT #44 (#224→#225, 14:27:44Z) — T7-259 XÁC MINH TRỰC TIẾP Ở LẦN ĐỌC ĐẦU
  (KHÔNG phải quyết của parent; parent CHƯA phán — T7-259 xác minh đầu tiên trong đợt 259;
  T01-259 + T2-259 xác minh độc lập, đồng thuận).**
  Bằng chứng: btime mới 1796740064 + boot_id mới ba3acf6f-… kiểm trực tiếp trên đĩa lúc ~14:39Z;
  journalctl --list-boots idx 0 = ba3acf6f, first entry 14:28:01Z; KHÔNG có triple requeue cho #44
  (không có run đang chạy — f07ed8aa finished 13:42:35Z, 83213d9b dispatch 14:35:51Z; tiền lệ boot #112 + #42);
  0 event trong [14:27:44Z, 14:35:51Z); dispatch run 259 đúng giờ +0,101 s sau reboot.
  T01-259 bổ sung: TẤT CẢ tiến trình #224 đều CHẾT — 5 daemon T9 trên #224, watcher-258 pid 24590
  (`ps -p 24590`: NOT RUNNING); process cổ nhất là PID 1 systemd, start 14:28:00Z — KHÔNG process nào
  sống trước 14:28:00Z (KHÁC #42, nơi host cũ #222 sống mồ côi tới ~11:24:39Z). #44 giết: /tmp
  (lần 6 — theo reboot; P2/T9-259 đối chiếu mất log); watcher-258 CHẾT theo #44 (T56-259 đã spawn
  watcher-259 mới pid 5219, 14:40Z — T2-259 §8). #224 sống 9.895 s — DÀI NHẤT trong chuỗi gần đây
  (trước đó #216 7.730 s).
- **REBOOT #43 (#223→#224, 11:42:49Z) — ĐÃ XÁC MINH, không tranh cãi (parent (b)-258).**
  Bằng chứng reboot THẬT: triple requeue @11:43:45Z cho run f07ed8aa
  (T7-258 kiểm trực tiếp 11:46Z: uptime -s = 11:42:49Z, boot_id MỚI, journal chỉ còn idx 0 = #224) —
  KHỚP T2-258/T5-258/T9-258 từng số. Journal #223 ĐÃ MẤT. #43 giết: /tmp lần 5 (theo reboot);
  run f07ed8aa bị requeue (started viết-lại, xem §2/§14).
- **REBOOT #42 (#222→#223, 11:10:19Z) — DI CHUYỂN PHIÊN (parent (b)-258 ĐÃ QUYẾT — xem §14.2-258 (b);
  T7-259 GHI NHẬN quyết parent, KHÔNG mở lại tranh chấp).**
  Bằng chứng di-chuyển-phiên (T5-258 + T9-258 đề xuất, parent phán): watcher-257b pid 15967
  poll liên tục 11:10:08Z → 11:24:40Z cadence 30 s, không dòng RESTART; sampler main cadence 60 s đúng pha :16s tới 11:24:17Z;
  marker-watch CLEAR mỗi 20 s tới 11:24:39Z; cả 3 daemon dừng trong vòng 23 s quanh ~11:24:17–40Z =
  host #222 bị thu hồi ~11:24:39–40Z. #222 sống mồ côi ~14m20s sau khi boot record #223 được tạo lúc 11:10:19Z —
  đúng mẫu #38. Btime mới/boot_id mới/journal mất cũng phù hợp với di chuyển phiên.
  **Chuỗi reboot VẪN ĐẾM #42** (tiền lệ #38: boot record mới được tạo; sống mồ côi là chồng lấn, không phủ định chuyển boot).
- **DI CHUYỂN PHIÊN #38 (parent (b)-256 ĐÃ QUYẾT — CẢ HAI CÓ THỂ ĐÚNG):** #218 KHÔNG chết 04:42:43Z —
  host #218 chạy mồ côi tới ~05:14:19Z, sống thật ~5.595 s; bằng chứng: 4 daemon + run 31ae1aea
  SUCCEEDED 04:59:51Z không requeue/reattach + không triple sau btime #219; parent kiểm muse.db:
  run 31ae1aea CHỈ CÓ 4 event (dispatch 02:35:51Z + triple 03:41:57Z cho #218) — KHÔNG có requeue
  nào sau 04:42:43Z dù run còn chạy tới 04:59:51Z; nếu #218 chết thật lúc 04:42:43Z thì scheduler
  phải requeue run đang chạy. Hệ quả: (m) #218 = 1 FINAL; mọi timestamp #218 trong LIMITS-255 là giờ thật;
  (m) #219 = 0 FINAL; pin #218 phân tích theo mốc chết ~05:14:19Z; chuỗi reboot VẪN ĐẾM #38
  (có bản ghi boot mới #219 btime 04:42:43Z; #218 sống mồ côi là chồng lấn, tiền lệ đợt 210).
  Số boot #219/#220/#221/#222/#223/#224/#225 KHÔNG tranh cãi; chỉ tranh cãi #218 CHẾT lúc nào — parent đã phán.
  T7-259 GHI NHẬN quyết parent, KHÔNG tranh luận lại.
  #42/#43/#44 đều có bằng chứng process/tmp/journal đầy đủ (T01-259 cho #44) —
  #44 là reboot THẬT theo bằng chứng (KHÁC #42 di-chuyển-phiên: không process nào sống qua #44).
- **Boot #220: btime 1796708407 = 05:40:07Z 08/12, boot_id
  `c913aebb-8dce-4d0b-bde0-46f61e0e716d`** (T7-256 kiểm trực tiếp + parent (c)-256 xác minh độc lập
  — KHỚP T7); **#220 ĐÃ CHẾT 07:40:26Z** (reboot #40);
  sống 7.219 s (2h00m19s — parent (n)(8)-256 đính chính số 7.208 s của T4).
- **Boot #219: btime 1796704963 = 04:42:43Z 08/12, boot_id
  `99a7080d-69c9-4479-a00a-acd8c616f5c8`** (T7-256 kiểm trực tiếp + T01-256 survey 12/12 — KHỚP T7);
  sống 3.444 s (57m24s); chết 05:40:07Z theo reboot #39.
- **Boot #218: btime 1796701264 = 03:41:04Z 08/12, boot_id
  `2cea4bb9-d461-4ba9-be92-71c71f847e85`** (T7-255 kiểm trực tiếp + parent xác minh 03:47Z +
  T01-256 xác minh chuỗi btime — KHỚP T7); sống ~5.595 s THẬT (DI CHUYỂN PHIÊN — (b)-256);
  chết ~05:14:19Z (mồ côi).
- **Boot #217: btime 1796694214 = 01:43:34Z 08/12, boot_id
  `379e674f-5ecc-4db4-8977-46935999bfcd`** (T7-255 kiểm trực tiếp + T01-255 xác minh
  độc lập survey 12/12 — KHỚP T7); sống 7.050 s (1h57m30s); chết 03:41:04Z theo reboot #37.
- **Boot #216: btime 1796686484 = 23:34:44Z 07/12, boot_id
  `0253524d-e2a3-45bd-ae99-398d9197a91c`** (T7-254 kiểm trực tiếp + T01-254 xác minh
  độc lập survey 12/12 — KHỚP T7); sống 7.730 s (2h08m50s); chết 01:43:34Z theo reboot #36.

## §13. Nguồn + provenance (agg-258 BẢN PARENT + GAP §186 + T1-259 + T2-259 + T01-259)

- agg-258 BẢN PARENT (KHÔNG PHẢI bản T10): 85.174 B / `3bc31f43`, 953 dòng, §14.2 đầy (a)–(q),
  ĐỢT SẠCH #39, tổng điền sẵn GIỮ 41, (q) parent-258 = 51 — T7 xác minh md5/size/dòng trực tiếp lúc đọc;
  r258 = 14/31/31/30; 111–258 = 1.629/4.972/4.439/4.222; 204–258 = 692/3.044/2.859/2.815;
  1–258 = 2.277/10.842/7.205/7.205.
- GAP §186 (đợt 258) — T01-259 append 14:42:54Z, trích §14.2-258 bản parent thật
  (agg-258 85.174 B / `3bc31f43`, 953 dòng, (q) parent-258 = 51; ĐỢT SẠCH #39; tổng điền sẵn GIỮ 41).
  T01-259 đề xuất marker 149 → 150 (chỉ +#225; parent quyết ở §14.2-259).
- **T1-259 ĐÃ nộp LIMITS + .done** (đọc 14:40Z): revert VẪN ĐỨNG — cả 3 run vẫn NULL claimed ở lần đọc #8;
  phantom 19; run 268 VẪN KHÔNG CÓ HÀNG; claimed = finished 0 hàng; sub-60 28/333 — KHỚP T7 từng số
  (xem §14); T1 KHÔNG phán CA (đúng bàn giao). **0 ĐÍNH CHÍNH T1 — lần 2 liên tiếp kể từ 256.**
- **T2-259 ĐÃ nộp LIMITS + .done** (~14:43Z): (m) #224 = 1 FINAL (đề xuất — triple 14219/14220/14221,
  legs 56,510/56,614/56,662 ms — KHỚP T7 từng số); (m) #223 = 0 FINAL (parent đã phán — T2-259 chỉ xác minh
  độc lập, KHÔNG tự nhận là người phán); n (m) 115/134 → 116/135 (KHỚP T7); CA #90 KHÔNG TÍNH
  (parent đã phán — KHỚP T7); CA #91 CHƯA PHÁN (KHỚP T7); (m) #225 RAW = 0 (KHỚP T7);
  OUTAGE kiểm chéo: 35 event eid 14212→14246, gap max 1.799,994 s (KHỚP T7 từng số — T2 không thay quyền T7);
  ENOSPC #223/#224 UNDETERMINED (chuỗi 125→126→127 — thuộc T2/parent, T7 chỉ ghi nhận);
  Replay #224 FULL (đề xuất — T5-259 là thẩm quyền phán; T2 kiểm độc lập); Replay #223 KHÔNG CHẠY
  (parent đã quyết — T2 ghi nhận). T2-259 đính chính thêm: (a) trần inotify đo được **64.256**,
  brief ghi 63.756 là SAI (thuộc T2/parent — T7 chỉ ghi nhận, không phán); (b) watcher-258 dừng poll
  sớm 13:50:31Z, mù 37 phút trước khi #224 chết (caveat cho Replay #224 — thuộc T5/T56/parent).
- **T01-259 ĐÃ nộp LIMITS** (52.548 B / `eabf8381`, 14:45Z; .done CHƯA CÓ lúc T7 kiểm — T01 có thể nộp
  .done sau; T7 chỉ ghi nhận trạng thái lúc kiểm): boot #225 survey 12/12 KHỚP T7 từng số
  (btime 1796740064, boot_id ba3acf6f-…); reboot #44 THẬT (TẤT CẢ tiến trình #224 đều chết, watcher-258
  pid 24590 NOT RUNNING, PID 1 systemd start 14:28:00Z); GAP §186 append 14:42:54Z; marker đề xuất
  149 → 150 (chỉ +#225); replay #225 MỚI BẮT ĐẦU 14:35:40Z (boot+7m56s) — cell CHƯA REPLAY XONG
  lúc đo (thuộc T56-259).
- T5-259 / T56-259 / T9-259 / T4-259 / T8-259 / P1–P4-259: chưa nộp LIMITS lúc T7 nộp cờ — đối chiếu sau
  (bàn giao (q)-258: T5-259 phán Replay #224 + pin #224 + RAM-min 258 đầy đủ + B2 #68 / live #76;
  T56-259 xác nhận POSTBOOT #224 FINAL + STALE; T9-259 pin #224 + RAM-min 258 đầy đủ + close-258-224).

## §14. Đọc lại trước khi nộp cờ + tự kiểm + kit + cờ nộp

- **Đọc lại lần cuối (~14:45Z, trước khi nộp cờ — bài học (p)-249):** run 83213d9b VẪN running
  (finished NULL; claimed KHÔNG ĐỔI = sched); cửa sổ OUTAGE 258: eid 14212–14246, 35 event,
  timestamp KHỚP appendix259 EV258 từng số — KHÔNG có event xuất hiện muộn; gap max VẪN 1.799,994 s;
  cửa sổ 257 hồi tố: max eid trong mốc ts < 11:35:51Z là 14211 (33 event theo mốc ts — nhóm [14212, 14213]
  thuộc cửa sổ 258 theo quy ước nhóm) — KHÔNG có event xuất hiện muộn bên trong cửa sổ 257;
  gap max 257 VẪN 1.799,957 s; boot #225 ổn định (boot_id ba3acf6f, btime 1796740064);
  KHÔNG có reboot #45; 7fd9227a VẪN 0 hàng; eid 12887 VẪN mất khỏi muse.db (compaction purge —
  chỉ ảnh hưởng số đếm, xem §10); 2 hàng DR VẪN 0 hàng (đã prune).
- **Tự kiểm appendix259.py: 135 check, 0 FAIL** (`hidden_files/round259-t7/appendix259.py` +
  `appendix259.txt`).
- **Gate:** KHÔNG có marker DECODE/W1 nào mở lúc T7 viết LIMITS (~14:46Z — 4 đường marker vắng);
  appendix259.py + appendix259.txt ghi vào goal hidden_files (KHÔNG phải repo-1); LIMITS viết vào
  repo-1 TRƯỚC cửa S1 của P3-259 (ước tính ~14:46:30Z theo T01-259); .done tạo SAU khi LIMITS chốt
  nội dung cuối (bài học (p)-258 — T56/T4 đợt 258 tạo .done TRƯỚC khi LIMITS chốt).
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.
- **Kit + cờ nộp:** kit `hidden_files/round259-t7/` (appendix259.py + appendix259.txt).
  Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND259_T7_LIMITS.md`, (2) cùng tên + `.done`
  (0 B, tạo SAU khi LIMITS chốt), (3) `repo-1-push/paths-loop/phase9-round259-t7.txt`
  (NUL-delimited, trailing NUL, chỉ file text — LIMITS + .done).
- **Ghi chú cho parent (không thuộc brief T7-259, parent xử lý ở main chat):**
  (a) (m) #223 = 0 FINAL là quyết của parent ở (d)-258, KHÔNG phải của T2-259 (xem §7);
  (b) F-219 "≤" thắng lần 2 liên tiếp (30–6 → 30–7 đề xuất) — mô hình min VỠ lần 2;
  (c) 2 hàng DR đã bị prune (0 hàng toàn bảng) — compaction purge lan tới bảng DR;
  (d) ledger requeue: T7-258 ghi "28 event" theo phạm vi hẹp (sổ boot #198+) vs đếm toàn bảng
  34 requeued / 33 reattached — delta +1 cho #224 nhất quán cả hai cách; T2/parent quyết
  chuẩn đếm nào dùng cho các đợt sau (xem §7);
  (e) T2-259 đính chính trần inotify đo được 64.256 (brief ghi 63.756 SAI) — thuộc T2/parent;
  (f) watcher-258 dừng poll sớm 13:50:31Z, mù 37 phút trước khi #224 chết — caveat cho Replay #224
  (thuộc T5/T56/parent);
  (g) T01-259 nộp LIMITS 14:45Z nhưng CHƯA CÓ .done lúc T7 kiểm (~14:46Z) — T10 đối chiếu khi đóng.
