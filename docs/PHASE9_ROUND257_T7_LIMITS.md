# PHASE9 ROUND 257 — T7 LIMITS (CA / OUTAGE + bằng chứng backfill claimed)

Đợt 257 — đợt thứ 65 thực chạy theo hướng mới (mở lượt cron 15:35:51 +07 08/12/2026,
run d617361b, trên boot #221; reboot #220→#221 lần 40 lúc 07:40:26Z, 55m25s TRƯỚC
khi mở đợt; KHÔNG có reboot mới trong đợt 257 tính đến lúc T7 nộp cờ — xem §12/§14).
Boot hiện tại #221 (btime 1796715626 = 07:40:26Z, boot_id `f881ee35-…` — T7 xác minh
trực tiếp từ /proc/uptime + /proc/sys/kernel/random/boot_id + /proc/stat btime lúc 08:41:58Z
+ kiểm lại 09:20:56Z; journalctl idx 0 = `f881ee35…`, first entry 07:40:43Z; T01-258/T56-258
sẽ xác minh độc lập).
Boot lúc mở đợt #221 (btime 1796715626 = 07:40:26Z — KHÔNG ĐỔI từ lúc mở đợt; parent (c)-256
xác minh độc lập: btime 1796715626, boot_id `f881ee35-…`, #220 sống 7.219 s — KHỚP T7 từng số).
Nguồn: muse.db đọc tươi ~08:40Z – 08:47Z 08/12/2026 (job_runs / scheduler.events / jobs /
terminal_signals / subagent_spawns / agents) + đọc lại ~09:20:56Z trước khi nộp cờ
(run d617361b, cửa sổ OUTAGE 256, boot, spawns, event muộn — bài học (p)-249)
+ kiểm trực tiếp trên đĩa (boot_id, btime, agg-256 BẢN PARENT, GAP §183, T1-257).
Phương pháp kế thừa appendix256.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round257-t7/appendix257.py`
(151 check, 0 FAIL — xem cuối appendix) + `appendix257.txt`.

## §1. Verdict — CA #88 KHÔNG TÍNH (PARENT ĐÃ QUYẾT — T7-257 KIỂM LẠI); CA #89 CHƯA PHÁN; OUTAGE KHÔNG MỚI; BACKFILL CLAIMED VẪN REVERT; KHÔNG CÓ REBOOT MỚI

- **CA #88 = run 0ba28ac4 SUCCEEDED cf 12 s → KHÔNG TÍNH — PARENT ĐÃ QUYẾT
  ở (h)-256; T7-257 KIỂM LẠI ĐỘC LẬP KHỚP TỪNG SỐ (không phán lại).**
  Họ CA **GIỮ 57 = 32S/17T/8F** (không thêm dòng vì CA #89 chưa phán); chuỗi SUCCEEDED
  **11 → 12** (parent quyết); chuỗi nhạy **0 → 1** (parent quyết; verdict KHÔNG TÍNH —
  cf viết-lại 12 s KHÔNG TÍNH, cf không viết-lại 10.145 s cũng KHÔNG TÍNH — verdict KHÔNG nhạy lần này).
  F-218 trường hợp thứ 41 = 0ba28ac4 (**ADOPTED** ở (h)-256 — KHÔNG phải đề xuất mới);
  (c2) GIỮ 11 (cf 12 s ngoài khoảng 5..9 s). Parent quyết ở §14.2-256.
- **CA #89 = run d617361b (run mở đợt 257) — CHƯA PHÁN** (đang chạy; dispatched đúng giờ
  +0,218 s; kiểm lại ~09:20:56Z VẪN running; started = claimed = sched — T7-258/parent phán khi run kết thúc).
  T7-257 KHÔNG thể phán trong đợt này: run là worker của chính lượt mở đợt 257, chỉ kết
  thúc khi parent đóng đợt 257 (sau hạn nộp sớm của T7) — cùng mẫu như CA #88 ở đợt 256
  (T7-256 ghi CHƯA PHÁN, parent phán ở (h)-256).
- **OUTAGE: KHÔNG MỚI trong cửa sổ đợt 256 ĐẦY ĐỦ (parent quyết ở §14.2-257).**
  Gap max **1.799,922 s < ngưỡng 1.900 s** (dưới ngưỡng 100,078 s); SQL lag() độc lập 1.799,922016 s
  — KHỚP l2f. Gap max là nhịp danh nghĩa HB 30 phút (HB 07:45:34Z → HB 08:15:34Z), KHÔNG phải
  outage. Tổng outage **GIỮ 23**.
  HB **6/6 đúng giờ**, FP **3/3 slot có run**, DR **0/3 slot** — cửa sổ
  **KHÔNG LÀNH** (DR 0/3 — tiền lệ đợt 233/246/248/249/250/251/252/253/254/255/256);
  chuỗi slot-lành **0 → 0**. Lũy kế HB 1.011 → 1.017, DR 482 → 482.
  Kiểm lại cả cửa sổ T7-256 (xem §6): cửa sổ 255 hồi tố gap max VẪN 2.145,240 s;
  KHÔNG có event xuất hiện muộn bên trong cửa sổ 255.
  **TIỀN ĐỀ BRIEF ĐÚNG ĐỢT NÀY (PHẦN LỚN):** brief ghi đúng agg-256 bản parent thật (102.606 B /
  `730ab427`, ĐỢT SẠCH #37, (q) parent-256 = 47) + boot #221 (btime 1796715626 =
  07:40:26Z, boot_id f881ee35-…) + CA #88 KHÔNG TÍNH (cf 12 s, parent phán ngay) +
  OUTAGE #23 của T7-256 — T7 kiểm trên đĩa KHỚP cả 4 (xem §6/§13/§14).
  BỔ SUNG CỦA T7 (brief không nhắc — T7 đếm lại từ DB tươi): sub-60 W257 đúng = 26 run / 236
  (brief chỉ ghi neo W256 26/232 — T7 đính chính số 27/250 của T1 là số cũ, xem §5);
  F-219 29–5 → 30–5; (m) #221 thô 46,209/46,261/46,319 ms; KHÔNG CÓ OUTAGE MỚI cửa sổ 256.
- **(m) thô:** #220 **57,199 / 57,337 / 57,376 ms = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-256**
  (T7-257 không phán lại); #221 **46,209 / 46,261 / 46,319 ms** (boot #221 VẪN SỐNG →
  CHƯA FINAL-eligible — T2-258 quyết khi #221 chết); #218 = 1 FINAL / #219 = 0 FINAL —
  PARENT ĐÃ QUYẾT ở (d)-256 (T7-257 không phán lại).
  n (m): (d)-256: **113/131 GIỮ** (chưa có phán FINAL mới — #221 cho T2-258 quyết).
- **BACKFILL CLAIMED VẪN REVERT:** claimed của 3 run 356a3fa1/add274a7/99f456df
  VẪN NULL ở đợt 257 (đọc ~08:40Z; T1-257 đọc #6 08:40Z KHỚP T7) — lần đọc thứ 6 liên tiếp NULL sau khi ĐƯỢC ĐIỀN
  (= finished, cf 0) ở đợt 253 (đọc 20:39Z); KHÔNG có backfill lại trong đợt 257.
  Phantom **GIỮ 21**; sub-60 **26 run / 232 → 236** (−1 run c51c499b cf 8 rời cửa sổ;
  +1 run 0ba28ac4 cf 12 vào sub-60; net số lượng 0, tổng +4). KHÔNG đổi verdict CA nào. T7 ghi nhận như quan sát + bằng chứng đầy đủ
  (xem §5/§14), không suy diễn cơ chế — parent/T1 quyết.
  **ĐÍNH CHÍNH T1-257 (nhỏ — xem §13/§14):** T1-257 §2 bảng thời gian ghi W256 sub-60 "27 / 250" —
  đó là SỐ CỦA T1-256 (đã bị parent (n)(3)-256 đính chính thành 26/232); §3 của T1-257 dùng số đúng 26/232
  để đối chiếu — bảng §2 không nhất quán với §3, chỉ là trình bày, không đổi verdict nào.
  **ĐÍNH CHÍNH T7 (tự phát hiện — xem §14):** bản nháp appendix257.py ghi sai giờ finished/claimed
  của 0ba28ac4 là 08:31:36Z/08:31:24Z (cộng nhầm +400 s); giờ đúng là 08:24:56Z/08:24:44Z
  (date -u -d @<epoch> + T1-257 §3 xác nhận) — đã sửa TRƯỚC S1, cf = 12 s không đổi.
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-257 chưa nộp LIMITS lúc T7 nộp cờ — T7 chỉ ghi nhận).
- **F-218: 40 → 41** (case #41 = 0ba28ac4, ADOPTED ở (h)-256 — KHÔNG phải đề xuất mới);
  **chuỗi 20 → 21** (parent quyết); **(c2) GIỮ 11** (không có trường hợp mới).
- **F-219: luật "<" THẮNG** (210e4d88 ở đúng biên max−604800 KHÔNG BỊ PRUNE) —
  **29–5 → 30–5** (đề xuất — parent quyết ở §14.2-257); mô hình cửa sổ "min = max − 604800" **GIỮ** (lần 11 liên tiếp).
- **KHÔNG CÓ REBOOT MỚI trong đợt 257** (boot #221 ổn định từ lúc mở đợt 08:35:51Z đến lúc T7 nộp cờ
  ~09:21Z; btime vẫn 1796715626, kiểm 08:41:58Z + 09:20:56Z; parent (c)-256: không có #41 tính đến T10 đóng 08:12:56Z).
  **Reboot #38 = DI CHUYỂN PHIÊN (parent (b)-256 đã quyết)** — #218 sống thật ~5.595 s tới ~05:14:19Z,
  KHÔNG chết 04:42:43Z như T7-256 ghi; chuỗi reboot VẪN ĐẾM #38; (m) #218 VẪN = 1 FINAL — xem §12/§14.
- **Gate T7-257: 0 vi phạm W1/DECODE của T7 quan sát được** (marker SẠCH lúc bắt đầu +
  đọc DB + viết appendix TRƯỚC S1; 0 lần ghi file nào trong S1/D1 — bài học F-256-T7-1;
  kiểm lại sau D1 ~09:20:56Z marker vẫn sạch rồi mới nộp cờ — xem §14).
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #88 — run 0ba28ac4 SUCCEEDED, cf-cuối 12 s → KHÔNG TÍNH — PARENT ĐÃ QUYẾT; T7-257 KIỂM LẠI

- Run 0ba28ac4: rid `0ba28ac4-2970-4577-a82a-ae8851ac5c1c`; sched 1796708151 =
  05:35:51Z 08/12 (cron 12:35:51 +07 08/12 — run mở đợt 256); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `21f3c6b2-da83-4cd3-87fa-fd20f7159e09` (parent agent — worker của lượt mở đợt 256,
  chính là worker của T7-256) → worker HIỆN TẠI `5dddbee5-…` (xem dưới — worker ĐỔI
  CÓ triple requeue sau reboot #40); gen HIỆN TẠI `cron_boot_36bcf0deb3414cfd8fdbdde5156dc343`
  (boot #221 — gen ĐỔI sau reboot #40, khác 369dc233 của boot #220 lúc sau reboot #39).
- finished 1796718296 = **08:24:56Z 08/12** (date -u -d @1796718296 — xem §14) —
  claimed-cuối 1796718284 = 08:24:44Z — 12 s TRƯỚC finished.
  **cf-cuối = 12 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
  **KHÔNG NHẠY:** cf không viết-lại = finished − sched = 10.145 s (< 60 → KHÔNG TÍNH) —
  verdict KHÔNG đổi chiều theo viết-lại (KHÁC #87 cf 64 s — verdict TÍNH cả hai cách).
  Chuỗi nhạy 0 → 1 (parent quyết); chuỗi SUCCEEDED 11 → 12; họ CA 57 = 32S/17T/8F GIỮ — TẤT CẢ PARENT ĐÃ QUYẾT ở (h)-256.
- Dispatch đúng giờ: dispatched eid 14144 @1796708151.038 = sched +0,038 s;
  reconciled eid 14143 @+0,021 s.
  Requeue sau reboot #39: requeued_after_restart eid 14145 @05:41:04.199Z
  (detail "daemon startup recovery") + dispatched eid 14146 @05:41:04.337Z
  (detail "scheduled") + reattached_after_restart eid 14147 @05:41:04.376Z
  (detail "re-keyed waiter on active execute turn").
  Requeue sau reboot #40: requeued_after_restart eid 14166 @07:41:12.209Z
  (detail "daemon startup recovery") + dispatched eid 14167 @07:41:12.261Z
  (detail "scheduled") + reattached_after_restart eid 14168 @07:41:12.319Z
  (detail "execute turn already complete (model-output evidence)").
  **ĐỔI WORKER CÓ EVENT lần này** (KHÁC 31ae1aea sau reboot #38: đổi worker KHÔNG event — xem §14).
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796718295**
  (= finished − 1 s; producer 5dddbee5, gen 36bcf0de — worker MỚI sau đổi, gen MỚI #221)
  — message = result_summary (xem dưới); signal_type GIỐNG 5d8d1aaa/88536d4e/31ae1aea
  (`notify_main_agent`), KHÁC 22eb6192 (`nothing_to_report`).
  result_summary KHÔNG NULL lần này — nội dung mô tả ĐÚNG TRẠNG THÁI T10 của đợt 256 (T10-256c đóng;
  r256 = 14/38/38/35; 204–256 = 663/2.979/2.796/2.752; 1–256 = 2.248/10.777/7.142/7.142;
  agg-256 bản T10 80.761 B / `67829a69`, 976 dòng, §14.2 TRỐNG; "(q) T10-256 = 46").
  Đây là SỐ T10 (trước khi parent viết §14.2 — bản parent 102.606 B / `730ab427`, 994 dòng,
  §14.2 đầy, (q) = 47) — KHÔNG sai so với trạng thái T10; T7 chỉ dùng summary làm corroboration,
  KHÔNG dùng làm nguồn số — mọi số đếm lấy từ muse.db + đĩa (xem §13/§14).
  **LƯU Ý:** summary ghi "Hai reboot giữa đợt: #39 (#218→#219, ~04:42:43Z) và #40 (#219→#220, ~07:40:26Z)"
  — DANH SỐ LỆCH 1 so với T7/parent (đúng: #38 = #218→#219 04:42:43Z, #39 = #219→#220 05:40:07Z,
  #40 = #220→#221 07:40:26Z — parent (b)/(c)-256); cả hai mục đều gán sai cặp boot
  (mục "#40" gán (#219→#220) cho mốc 07:40:26Z — thực ra là #220→#221). Parent (b)/(c)-256 là chuẩn.
  error_text RỖNG.
- **Worker ĐỔI CÓ EVENT (MẪU KHÁC 31ae1aea — xem §14):** requeue sau reboot #40 đổi worker
  21f3c6b2 → 5dddbee5 + viết lại started (1796708464 → 1796715672) + viết lại claimed
  (sched → 1796718284) + đổi gen (369dc233 → 36bcf0de) — CÓ triple event eid 14166/14167/14168.
  KHÁC 31ae1aea sau reboot #38 (đổi worker + viết lại claimed + KHÔNG event).
  Reboot #40 xảy ra GIỮA ĐỢT (run đang chạy) nên giải thích được đổi worker + viết lại claimed.
  Worker MỚI 5dddbee5: created_at = 1796718285 (= claimed-cuối + 1 s — MẪU LỆCH 1 s, lần 13; xem §14);
  status shutdown; updated_at = 1796718296 (= finished). Worker GỐC 21f3c6b2: created_at = 1796708151
  (= sched); status shutdown; updated_at = 1796718285 (= created_at của worker MỚI).
  `worker_history_agent_id` = 21f3c6b2 (worker GỐC — lịch sử ghi đúng).
- **Spawn:** worker GỐC spawn 16 lần — 14 @1796708349 (sched+198 s; 14 luồng đợt 256 —
  khớp agg-256 §14.1 + summary; gồm T7-256 child 760367b9) + 1 @1796708498
  (05:41:38Z, child 1b3c2f91 — 34 s sau triple requeue #39) + 1 @1796708829
  (05:47:09Z, child dae6f316 — SAU lần đếm của T7-256 (~05:45Z); T10-257 đối chiếu là luồng nào).
  Worker MỚI spawn 0 lần — đổi worker không sinh luồng mới.
  Cả 16 spawn đều ghi dưới parent 21f3c6b2 (worker GỐC).
- **F-218 trường hợp thứ 41 = 0ba28ac4 (ADOPTED ở (h)-256 — KHÔNG phải đề xuất mới):**
  claimed-cuối 1796718284 không có event nào — event gần nhất: succeeded b8f0b6ca eid 14177
  @−549,912 s, succeeded eid 14178 @+12,179 s (xem §9).
  **KHÔNG phải trường hợp (c2):** cf 12 s NGOÀI khoảng 5..9 s; (c2) GIỮ 11.

## §3. CA #89 — run d617361b (run mở đợt 257) — ĐANG CHẠY, CHƯA PHÁN

- Run d617361b: rid `d617361b-e8c1-4821-9ce9-1b606cd227ed` (T1-257 §4); sched 1796718951 =
  08:35:51Z 08/12 (cron 15:35:51 +07 08/12 — run mở đợt 257); status **running**;
  attempt 1; `worker_execution_timed_out` false; worker
  `c95fa4ea-5490-4a69-a51f-1678810551ba` (parent agent — worker của lượt mở đợt 257,
  chính là worker của T7-257); gen `cron_boot_36bcf0deb3414cfd8fdbdde5156dc343`
  (boot #221).
- started_at_utc = sched (KHÔNG bị viết-lại lúc dispatch tươi trên #221);
  claimed VẪN = sched (1796718951, chưa viết-lại — run đang chạy).
- Dispatch đúng giờ: dispatched eid 14180 @1796718951.218 = sched +0,218 s;
  reconciled eid 14179 @+0,188 s (CHẬM HƠN bình thường +0,02–0,07 s — ghi nhận, vẫn < 1 s).
- Terminal-signal CHƯA CÓ, result_summary NULL (run đang chạy) — T7-258 kiểm lại.
- **CA #89 = run d617361b — CHỜ T7-258/parent phán khi run kết thúc** (số CA tiếp theo sau #88).
  Run KHÔNG flag (−10.800,218/−10.800 — claimed = sched).
- **ĐỌC LẠI SAU D1 (~09:20:56Z):** run d617361b VẪN running (finished NULL);
  started/claimed/worker/gen KHÔNG ĐỔI (started = sched, claimed = sched, worker c95fa4ea,
  gen 36bcf0de) — KHÔNG có reboot nào trong đợt 257 tính đến lúc đọc lại; CA #89 VẪN CHƯA PHÁN
  (run chỉ kết thúc khi parent đóng đợt 257).
- Spawn: worker c95fa4ea spawn 14 lần — 14 @1796719159/1796719160 (sched+208/+209 s; 14 luồng đợt 257 —
  BẰNG 14 luồng của đợt 255/256; gồm T7-257 child f0a72565; đối chiếu agg-257 §14.1 khi T10 nộp).
  Kiểm lại sau D1: VẪN 14 spawn, không có spawn muộn thêm.

## §4. Cửa sổ 7 ngày (CA) — 56 run, span đúng 604.800 s

- Cửa sổ [max−604800, max] = [1796114151, 1796718951] (max = sched run d617361b, đang chạy).
  56 run; sched tăng chặt; min mới 210e4d88 (sched 1796114151 = max − 604.800 CHÍNH XÁC —
  ở đúng biên, VẪN CÓ HÀNG — xem §10).
- Thay đổi so với cửa sổ đợt 256: −1 ra (c51c499b, sched 1796103351 < min mới, rời khỏi
  cửa sổ — VÀ ĐÃ BỊ PRUNE, 0 hàng lúc đọc ~08:46Z) + 1 vào (d617361b, run mở đợt 257); 0ba28ac4 cập nhật
  finished/claimed/started (SUCCEEDED cf 12 s — PARENT ĐÃ PHÁN KHÔNG TÍNH ở (h)-256, T7-257 KIỂM LẠI ở §2);
  3 run backfill claimed VẪN NULL (356a3fa1/add274a7/99f456df — xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **8 dòng (GIỮ — không đổi so với W256)**; thành phần **6S/2T/0F** (GIỮ);
  tổng cf **7.804** (GIỮ).
  AX (= A đợt này — không có cancelled cf ≥ 60 trong cửa sổ): 8 dòng / 7.804.
- Sub-60: **26 run / 236** (was 26 run / 232 — số lượng GIỮ, tổng +4: −8 (c51c499b cf 8 rời cửa sổ) + 12 (0ba28ac4 cf 12 vào sub-60)).
- **Tổng cf toàn cửa sổ: 8.040** (= 7.804 + 236; chuyển: 8.036 − 8 + 12 + 0).
- Flag: flag-theo-dispatch VẪN chỉ 1 run (8ca661ca +110,971 s — DUY NHẤT, KHÔNG ĐỔI);
  flag-theo-sched **1 run** (chỉ còn 8ca661ca +111).
  210e4d88 (min mới) KHÔNG flag (−10.800,079/−10.800); 0ba28ac4 KHÔNG flag (−667,038/−667);
  d617361b KHÔNG flag (−10.800,218/−10.800).
  3 run revert CÓ finished NHƯNG KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → loại khỏi
  FD/FS (flag_sched không xác định vì claimed NULL).

## §5. Phantom 21 GIỮ + run 268 VẪN KHÔNG CÓ HÀNG + c51c499b RỜI CỬA SỔ VÀ ĐÃ BỊ PRUNE + BACKFILL CLAIMED VẪN REVERT

- **21 phantom claimed-null (GIỮ — giống hệt đợt 254/255/256):**
  15 phantom cũ 241–258 + phantom 265/266/267 (9b388b86/7fc40a80/e0a643e7)
  + 3 run revert (356a3fa1/add274a7/99f456df — chen ở vị trí 12/14/16 trong danh sách phantom).
  Run 266 finished muộn +1.056 s; run 265/267 finished = sched (+0 s).
  Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm số CA.
- **BACKFILL CLAIMED VẪN REVERT — BẰNG CHỨNG ĐỢT 257 (cho T1-257/parent):** claimed của 356a3fa1/add274a7/99f456df
  VẪN NULL trong đợt 257 (đọc ~08:40Z; T1-257 đọc #6 08:40Z KHỚP T7) sau khi ĐƯỢC ĐIỀN (= finished, cf 0) ở đợt 253
  (đọc 20:39Z) và VỀ NULL ở đợt 254 (đọc 23:44Z) — KHÔNG có backfill lại trong đợt 257.
  started_at VẪN NULL (không đổi); finished KHÔNG ĐỔI. Chỉ claimed đổi (có → NULL ở đợt 254, rồi GIỮ NULL ở đợt 255/256/257).
  Ảnh hưởng đợt 257: phantom GIỮ 21 (không đổi so với đợt 256); sub-60 26 → 26 run / 232 → 236
  (chỉ do c51c499b rời cửa sổ + 0ba28ac4 finish — 3 run revert vẫn NULL nên không đổi); KHÔNG đổi verdict CA nào. T7 ghi nhận như quan sát + bằng chứng đầy đủ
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
  (T1-257 đọc #6 08:40Z KHỚP T7 từng số — xem §13).
  Khoảng revert: 20:39Z–23:44Z 07/12. Không có event nào ghi lại việc điền/revert claimed
  (3 run chỉ có succeeded gốc eid 13033/13061/13080 @finished+0,5–0,7 s). Sự kiện bất thường
  DUY NHẤT trong khoảng revert: requeue/reattach 5d8d1aaa sau reboot #215 (21:38:36Z; eid 14055/14057) — TƯƠNG QUAN
  THỜI GIAN, KHÔNG PHẢI BẰNG CHỨNG CƠ CHẾ. T7 KHÔNG suy diễn — parent/T1 quyết.
- **ĐÍNH CHÍNH T1-257 (1 điểm nhỏ — xem §1/§13/§14):**
  T1-257 §2 bảng thời gian ghi W256 sub-60 "27 / 250" — đó là SỐ CỦA T1-256 (đã bị parent (n)(3)-256
  đính chính thành 26/232); §3 của T1-257 dùng số đúng 26/232 để đối chiếu (232 − 8 + 12 = 236 — KHỚP T7).
  Bảng §2 không nhất quán với §3 — chỉ là trình bày, không đổi verdict nào.
  Trio NULL + phantom 21 + run 268 + claimed = finished 0 hàng của T1-257 KHỚP T7 — chỉ 1 điểm trên là lệch.
- **Run 268 (sched 1796416551, 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG job_runs**
  (query theo scheduled_for_utc = 0 hàng, đọc tươi ~08:46Z; parent GHI NHẬN ở (l)-242).
  Run 268 KHÔNG đếm là phantom (không có hàng để phán) — ghi riêng, không chiếm số CA.
- **c51c499b RỜI CỬA SỔ VÀ ĐÃ BỊ PRUNE (lúc đọc đầu):** query job_runs theo run_id = 0 hàng (đọc tươi ~08:46Z) —
  rời khỏi cửa sổ (sched 1796103351 < min mới 1796114151) và prune ĐÃ chạy tới nó
  (KHÁC 76b53138 ở đợt 255: còn hàng lúc T7-255 đọc 02:40Z, prune chạy sau ~03:42Z).
  **KIỂM LẠI trước khi nộp cờ: c51c499b = 0 HÀNG (xem §14).**
  Cửa sổ 7 ngày tính theo sched, không phụ thuộc prune — không ảnh hưởng đếm.
  2b7decfc / 76b53138 / c3b94057 / 56e6314b / cf2d626f / 5515853a / 3c2d601b / eede250a VẪN 0 hàng — các lần prune đợt 248/249/250/251/252/253/254/255/256 đúng.

## §6. OUTAGE — cửa sổ đợt 256 ĐẦY ĐỦ: KHÔNG MỚI (gap max 1.799,922 s)

- Cửa sổ dispatch đợt 256: [05:35:51Z, 08:35:51Z 08/12) = [1796708151, 1796718951] —
  2h59m59,994s (10.799,994 s; 1 slot 3h; cả hai dispatch đều đúng giờ +0,038/+0,218 s).
- **36 event** (eid 14143–14178, đọc tươi ~08:41Z + đọc lại ~09:20:56Z); **13 nhóm**;
  eid liên tục 14143–14178, timestamp tăng chặt theo eid — ledger đầy đủ, không mất
  event giữa. Cutoff: nhóm [14143, 14144] cắt ngang cutoff đầu (reconciled 14143
  @1796708151.021, 0,021 s sau dispatch 0ba28ac4) — 14143 thuộc cửa sổ này theo quy
  ước nhóm (giống các đợt trước); event kế tiếp (reconciled d617361b eid 14179 @1796718951.188)
  NẰM NGOÀI cửa sổ theo cutoff < 08:35:51Z.
- **12 gap last-to-first:** 313,161 / 49,821 / 219,806 / 1.799,557 / 1.579,702 / 219,775 /
  1.799,732 / 1.537,710 / 41,874 / 219,374 / **1.799,922** / 562,092.
- **Gap max 1.799,922 s < ngưỡng 1.900 s** (dưới ngưỡng 100,078 s) —
  **KHÔNG CÓ OUTAGE MỚI (parent quyết ở §14.2-257).** 0 gap vượt ngưỡng 1.900 s;
  3 gap vượt ngưỡng CŨ 1.600 s (1.799,557 / 1.799,732 / 1.799,922 — cả 3 là nhịp danh nghĩa HB 30 phút, KHÔNG phải
  outage). SQL lag() độc lập 1.799,922016 s — KHỚP l2f
  (eid 14175, `reconciled` 08:15:34.031Z).
  **Im lặng scheduler dài nhất:** từ succeeded HB eid 14174 @07:45:34.109Z đến reconciled HB eid 14175
  @08:15:34.031Z — 29m59,922s không có event nào (nhịp HB 30 phút — KHÔNG phải outage).
  Im lặng KHÔNG chứa reboot nào (reboot #40 07:40:26Z ở TRƯỚC gap dài nhất; KHÔNG có reboot nào trong đợt 257).
- **Tổng outage GIỮ 23.** Đợt 257 là đợt
  THỨ 26 có verdict OUTAGE của T7 (230, 231, 232, 233, 234, 235, 236, 237,
  240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255, 256, 257 — 238/239 mất lượt).
- Reboot #40 (btime 07:40:26Z) NẰM TRONG gap 1.537,710 s (HB succeeded 07:15:34Z →
  requeue triple 07:41:12Z) — scheduler hồi sinh NHANH: event đầu sau reboot là
  requeue eid 14166 @07:41:12Z, chỉ btime + 46 s; HB 07:50:50Z đúng giờ
  (finished = sched − 316 s); KHÔNG có slot HB nào mất quanh reboot #40.
  KHÔNG có im lặng trước reboot #40 lần này (khác OUTAGE #22).
  Reboot #39 (btime 05:40:07Z) NẰM TRONG gap 313,161 s (dispatch 0ba28ac4 05:35:51Z →
  requeue triple 05:41:04Z) — scheduler hồi sinh NHANH: triple ngay sau reboot (btime + 57 s).
  3 gap ~1.799 s (HB 05:45:34Z → HB 06:15:34Z; HB 06:45:34Z → HB 07:15:34Z; HB 07:45:34Z → HB 08:15:34Z): nhịp danh nghĩa HB 30 phút — KHÔNG phải outage
  (dưới ngưỡng ~100 s). Gap 1.579,702 s (HB 06:15:34Z → FP-13 06:41:54Z): khoảng yên trước FP.
  Gap 1.537,710 s (HB 07:15:34Z → requeue triple 07:41:12Z): khoảng yên trước requeue sau reboot #40.
  Gap 562,092 s (HB 08:15:34Z → succeeded 0ba28ac4 08:24:56Z):
  run kết thúc sau HB — KHÔNG phải outage. Gap 313,161 s (dispatch 0ba28ac4 → requeue triple #39): khoảng yên đầu cửa sổ.
  Gap 219,806 s (FP-12 → HB 05:45:34Z), 219,775 s (FP-13 → HB 06:45:34Z) và 219,374 s (FP-14 → HB 07:45:34Z): khoảng yên FP→HB.
  Gap 49,821 s (triple #39 → FP-12) và 41,874 s (triple #40 → FP-14): FP ngay sau requeue.
- **Khe sampler của T9 KHÔNG phải OUTAGE:** T7 KHÔNG phán OUTAGE từ sampler gap của T9
  (bài học đứng ở brief T7-254/T7-255/T7-256); T9-257 tự báo cáo sampler gap nếu có —
  đối chiếu khi T9 nộp.
- **Kiểm lại cửa sổ T7-256 (hồi tố):** đọc lại eid 14110–14142 (~08:41Z + ~09:20:56Z): 33 event,
  event đầu tiên ≥ 05:35:51Z vẫn là eid 14143 — KHÔNG có event xuất hiện muộn bên trong cửa sổ 255;
  SQL lag() max VẪN 2.145,239684 s @eid 14140 — KHỚP appendix256 EV255 từng số.
  Gap max cửa sổ 255 ĐẦY ĐỦ VẪN 2.145,240 s > 1.900 s — OUTAGE #23 của T7-256 VẪN ĐÚNG (parent (h)-256 ĐÃ QUYẾT).
  Tổng outage GIỮ 23 (KHÔNG MỚI từ cửa sổ 256 đầy đủ; cửa sổ 255 hồi tố KHÔNG MỚI).
- **Đọc lại cửa sổ 256 lần 2 (~09:20:56Z, trước khi nộp cờ):** eid 14143–14178, 36 event,
  timestamp KHỚP appendix257 EV256 từng số — KHÔNG có event xuất hiện muộn; gap max VẪN
  1.799,922 s; tổng outage GIỮ 23 — xác nhận lần 2.

## §7. (m) thô — #220 = 1 FINAL (parent (d)-256); #221 thô cho T2-258: 46,209 / 46,261 / 46,319 ms (CHƯA FINAL-eligible)

- **(m) #220 THÔ: 57,199 / 57,337 / 57,376 ms** (làm tròn; btime NGUYÊN 1796708407 = 05:40:07Z;
  requeue eid 14145 @05:41:04.199Z / dispatched eid 14146 @05:41:04.337Z / reattached eid 14147 @05:41:04.376Z
  — run 0ba28ac4 ĐÃ FINISHED SUCCEEDED + boot #220 ĐÃ CHẾT 07:40:26Z (reboot #40) →
  **1 FINAL — PARENT ĐÃ QUYẾT ở (d)-256; T7-257 KHÔNG phán lại, chỉ ghi nhận**).
  Cửa sổ #220 ĐẦY ĐỦ [05:40:07Z, 07:40:26Z) chỉ có 1 bộ triple (2 event requeue/reattach
  eid 14145/14147 + 1 dispatched eid 14146, run 0ba28ac4) — KHÔNG có event requeue/reattach
  nào khác trong cửa sổ (query trực tiếp scheduler.events ~08:41Z) — nên (m) #220 = 1 theo số thô.
  Leg 1 57,199 ms — CHẬM HƠN #218 (53,755 ms) ở leg 1.
- **(m) #221 THÔ (cho T2-258): 46,209 / 46,261 / 46,319 ms** (làm tròn; btime NGUYÊN 1796715626 =
  07:40:26Z; requeue eid 14166 @07:41:12.209Z / dispatched eid 14167 @07:41:12.261Z /
  reattached eid 14168 @07:41:12.319Z — run 0ba28ac4 ĐÃ FINISHED SUCCEEDED + boot #221 VẪN SỐNG →
  CHƯA FINAL-eligible; T2-258 quyết khi #221 chết).
  Leg 1 46,209 ms — NHANH NHẤT trong 3 boot gần nhất (#220: 57,199 ms; #218: 53,755 ms; #219: KHÔNG CÓ TRIPLE).
  Cửa sổ #221 ĐẾN NAY [07:40:26Z, ...) chỉ có 1 bộ triple (eid 14166/14167/14168, run 0ba28ac4) —
  KHÔNG có event requeue/reattach nào khác (query trực tiếp scheduler.events ~08:41Z + đọc lại ~09:20:56Z;
  event tiếp theo là FP-15 eid 14181–14183 @08:41:54Z, không phải requeue) — nên (m) #221 RAW = 1 theo số thô.
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT 252):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL.
- **(m) #218 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-256** (triple eids 14122/14124/14125,
  legs 53,755/53,818/53,873 ms LÀM TRÒN; (b)-256: #218 chết ~05:14:19Z theo DI CHUYỂN PHIÊN, không phải 04:42:43Z —
  (m) #218 VẪN = 1 FINAL). T7-257 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #219 = 0 FINAL — PARENT ĐÃ QUYẾT ở (d)-256** (0 sự kiện requeue/reattach trong
  cửa sổ ĐẦY ĐỦ [04:42:43Z, 05:40:07Z); T7 lưu ý worker đổi + claimed viết lại không event — T2 đã kiểm, vẫn 0).
  T7-257 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #217 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-255** (triple eids 14100/14101/14102,
  legs 57,178/57,258/57,333 ms LÀM TRÒN). T7-257 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #216 = 0 FINAL — PARENT ĐÃ QUYẾT ở (d)-254** (0 sự kiện requeue/reattach trong
  cửa sổ ĐẦY ĐỦ [23:34:44Z, 01:43:34Z); boot #216 ĐÃ CHẾT 01:43:34Z nên FINAL-eligible ngay).
  T7-257 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #215 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-254** (triple eids 14055/14056/14057,
  legs 55,879/56,035/56,149 ms LÀM TRÒN). T7-257 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- Ledger requeue: 27 event (was 26 — +1 cho #221: eid 14166; #220: eid 14145; #219: 0 event;
  dispatched/reattached không đếm vào ledger requeue); không có event nào cho #198, #201, #204, #207, #208,
  #210, #213, #216, #219.
- **n (m):** (d)-256: n 113/131 GIỮ (chưa có phán FINAL mới — #221 cho T2-258 quyết).
- Boot: #214 sống 7.331 s (2h02m11s); #215 sống 6.968 s (1h56m08s); #216 sống 7.730 s
  (2h08m50s — DÀI NHẤT trong 6 boot gần nhất); #217 sống 7.050 s (1h57m30s — chết 03:41:04Z
  theo reboot #37); #218 sống ~5.595 s THẬT (DI CHUYỂN PHIÊN — (b)-256; btime #219 04:42:43Z chỉ là
  bản ghi boot mới, không phải mốc chết thật); #219 sống 3.444 s (57m24s — NGẮN NHẤT trong chuỗi gần đây);
  #220 sống 7.219 s (2h00m19s — chết 07:40:26Z theo reboot #40);
  #221 uptime lúc snapshot xem đầu file appendix. Reboot #218→#219 lần 38 +
  #219→#220 lần 39 + #220→#221 lần 40 — KHÔNG lên kế hoạch
  (số thứ tự T10-256/T01-256 xác nhận từ chuỗi survey; T7 chỉ xác minh btime + boot_id trực tiếp).

## §8. DR — VẪN TẮT

- deterministic-doctor enabled=false (đọc tươi ~08:44Z 08/12) — KHÔNG ĐỔI so với
  T7-237 §S5 / T7-240 / T7-241 / T7-242 / T7-243 / T7-244 / T7-245 / T7-246 /
  T7-247 / T7-248 / T7-249 / T7-250 / T7-251 / T7-252 / T7-253 / T7-254 / T7-255 / T7-256.
- next_run_at_utc 1796288400 (09:00:00Z 03/12 — ĐÃ QUÁ HẠN); last_run/last_success
  1796119200 (10:00:00Z 01/12); KHỚP snapshot T7-256.
- DR job_runs: 2 hàng với sched trong [1796114151, 1796718951], max sched 1796119200,
  min 1796115600 — KHÔNG có run DR mới (was 5 hàng — −3 do biên cửa sổ dịch
  (sched 1796104800/1796108400/1796112000 rời dưới biên mới); max KHÔNG ĐỔI).
- round257-t56/ CHƯA TỒN TẠI lúc T7 kiểm (~08:41Z) — T56-257 chưa bắt đầu hoặc chưa tạo kit dir
  (T7 chỉ ghi nhận, không phán thay T56).
- Hồi sinh VẪN BỊ CHẶN đối với T7 (không có đường ghi: cron tools cấm + không CLI +
  DB chỉ đọc); cần parent/main agent bật enabled=true cho job deterministic-doctor
  qua quản lý job của scheduler.

## §9. F-218 — 40 → 41 (case #41 = 0ba28ac4, ADOPTED ở (h)-256); chuỗi 20 → 21 (parent quyết); (c2) GIỮ 11

- **Tổng trường hợp viết-lại-không-event 40 → 41** (case #41 = 0ba28ac4 — PARENT ĐÃ QUYẾT
  ở (h)-256; KHÔNG có trường hợp mới đợt này — run d617361b đang chạy, chưa có
  claimed-cuối; T7-258 kiểm lại khi run kết thúc).
- **0ba28ac4 là trường hợp thứ 41 (ADOPTED):** claimed-cuối 1796718284 không có event
  nào — event gần nhất: succeeded b8f0b6ca eid 14177 @−549,912 s, succeeded eid 14178
  @+12,179 s (xem §2).
- **KHÔNG ĐẾM LẠI 0ba28ac4:** parent ĐÃ QUYẾT #41 ở (h)-256; T7-257 chỉ kiểm lại độc lập
  (KHÔNG ĐỔI — xem §1/§4), không đếm thêm.
  Bài học nháp sai đợt 247 + cảnh báo (n)-252: một run không được đếm 2 lần; đối chiếu
  số F-218/(c2) với quyết (c) của đợt TRƯỚC trước khi ghi — T7-257 đối chiếu (h)-256:
  F-218 40 → 41, (c2) GIỮ 11, F-219 28–5 → 29–5.
- 41 trường hợp tích lũy (41 số parent-adopted, KHÔNG còn đề xuất chờ): 228, 229, 230,
  232, 233, 234, 235, 236, 237, 238, 239, 259, 260, 261, 262, 263, c2d2b185, 7f614cad,
  c1d8e8b8, 917d0ef6, 4b8f96db, 7d25f2d2, fd0e55a1, 7b70952e, e3573788, 73f196fd, 91a1de22,
  8ca661ca = 28, 3568b51d = 29, d93170b1 = 30, 01f9f23f = 31, fa6949e4 = 32, be881850 = 33
  (parent-adopted ở 248), 22eb6192 = 34 (parent-adopted ở (c)-249), 3e98bcf4 = 35
  (parent-adopted ở (c)-250), 141d2dde = 36 (parent-adopted ở (c)-251), 572f86ef = 37
  (parent-adopted ở (c)-252), 5d8d1aaa = 38 (parent-adopted ở (c)-253), 88536d4e = 39
  (parent-adopted ở (c)-254), 31ae1aea = 40 (parent-adopted ở (l)-255), 0ba28ac4 = 41
  (parent-adopted ở (h)-256) — 661f01ed KHÔNG được parent tính là trường hợp
  (xem §14 đợt 248).
- Run 264 VẪN KHÔNG phải trường hợp (claimed = dispatch; event dispatched eid 13256
  @claimed+0,066 s TỒN TẠI).
- **Chuỗi liên tiếp 20 → 21** (parent quyết ở (h)-256, tại 0ba28ac4; KHÔNG có trường hợp mới
  đợt này nên chuỗi GIỮ 21 cho đến khi có trường hợp mới).
- **(c2) GIỮ 11:** 0ba28ac4 cf 12 s KHÔNG phải trường hợp (c2) (ngoài khoảng 5..9 s);
  không có trường hợp (c2) mới đợt này. 11 trường hợp (c2): c2d2b185 −8 s; 917d0ef6 −7 s;
  4b8f96db −8 s; fd0e55a1 −6 s; 7b70952e −9 s; e3573788 −7 s; 73f196fd −5 s;
  3568b51d −8 s; d93170b1 −7 s; fa6949e4 −7 s; be881850 −6 s (KHÔNG ĐỔI so với T7-256).
  KHOẢNG (c2) GIỮ 5..9 s (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự mở rộng —
  fail-closed; 91a1de22 sub-5 VẪN NGOÀI (c2); 01f9f23f sub-5 VẪN NGOÀI (c2);
  0ba28ac4 cf 12 VẪN NGOÀI (c2); 3 run backfill-revert (claimed NULL) VẪN NGOÀI (c2) — revert không
  tạo trường hợp (c2) mới).
- Run d617361b chưa có claimed-cuối (đang chạy) — KHÔNG phải trường hợp F-218/(c2) lúc
  này; T7-258 kiểm lại khi run kết thúc.

## §10. F-219 — 210e4d88 Ở ĐÚNG BIÊN KHÔNG BỊ PRUNE; luật "<" THẮNG; mô hình min GIỮ

- 210e4d88 (sched 1796114151) Ở ĐÚNG BIÊN max−604800 (1796718951 − 604.800 = 1796114151,
  CHÍNH XÁC) VÀ VẪN CÓ HÀNG job_runs (1 hàng, succeeded) — KHÔNG BỊ PRUNE (kiểm trực tiếp
  theo cửa sổ 7 ngày lúc ~08:40Z).
- **Luật "<" THẮNG lần này — dàn 29–5 → 30–5 (34 đợt; ĐỀ XUẤT — parent quyết ở §14.2-257);
  thắng lần thứ 11 liên tiếp** (đợt 247 thắng với eede250a; đợt 248 thắng với 3c2d601b;
  đợt 249 thắng với 5515853a; đợt 250 thắng với cf2d626f; đợt 251 thắng với 56e6314b;
  đợt 252 thắng với c3b94057; đợt 253 thắng với 8876fe84; đợt 254 thắng với 76b53138;
  đợt 255 thắng với 2b7decfc; đợt 256 thắng với c51c499b; đợt 257 thắng với 210e4d88).
- **Mô hình "min = max − 604.800" GIỮ đợt này** (span 604.800 s — min hiện tại 210e4d88
  1796114151 = max − 604.800, đúng biên; đợt thứ 11 liên tiếp giữ mô hình sau khi VỠ ở
  đợt 246).
- c51c499b RỜI KHỎI cửa sổ (sched 1796103351 < min mới) VÀ ĐÃ BỊ PRUNE (0 hàng — đọc trực tiếp
  ~08:46Z); KHÔNG phải test F-219 đợt này (test đợt này là 210e4d88 ở đúng
  biên MỚI); T7-257 kiểm lại trước khi nộp cờ (xem §14).
- Thống kê: vcut_runs 56 hàng [1796114151, 1796718951] (was 56 [1796103351, 1796708151];
  −1 ra (c51c499b) + 1 vào (d617361b), net 0; 0ba28ac4 cập nhật finished/claimed/started;
  3 run backfill-revert claimed VẪN NULL);
  heartbeat_runs 224 hàng (was 224; +6 mới − 6 rời khỏi cửa sổ, net 0 — xem §11;
  GROUP BY sched trong cửa sổ mới = 224 distinct / 224 hàng, 0 trùng; min 1796115050, max 1796718050
  trong cửa sổ 257; 0 hàng dưới biên mới — 6 hàng rời ĐÃ BỊ PRUNE khỏi DB);
  dr_runs 2 hàng [1796115600, 1796119200] (was 5; −3 do biên
  cửa sổ dịch, max KHÔNG ĐỔI); scheduler.events 1.306 hàng, min_eid 12.878 (was 12.836, +42),
  max_eid 14.183 (was 14.150, +33); net −9 = −42 prune đầu thấp + 33 mới
  (đọc tươi ~08:46Z — gồm 36 event cửa sổ 256 đầy đủ, eid 14143–14178 + 5 event sau cửa sổ,
  eid 14179–14183); terminal_signals 32 hàng (was 32;
  +1 mới = signal 0ba28ac4 @1796718295, −1 prune, net 0;
  max ts 1796718295).
  **ĐỌC LẠI sau D1 (~09:20:56Z):** scheduler.events 1.303 hàng, min_eid 12.887 (+9 prune),
  max_eid 14.189 (+6 mới: FP-15 + 2 HB); net −3 so với lần đọc đầu.

## §11. Slot-lành — cửa sổ 256 ĐẦY ĐỦ: HB 6/6 đúng giờ / DR 0/3 / FP 3/3 — KHÔNG LÀNH

- **HB cửa sổ 256 ĐẦY ĐỦ: 6 run — 6/6 đúng giờ** (6 run finished = sched − 316 s;
  0 trễ + 0 mất: slot 05:50:50Z f261cdfa, 06:20:50Z 83ede0a8, 06:50:50Z 812420fd,
  07:20:50Z 68ec519d, 07:50:50Z c473df0c, 08:20:50Z b8f0b6ca).
- **DR cửa sổ 256 ĐẦY ĐỦ: 0/3 slot** (06:00/07:00/08:00Z) — chết (DR VẪN TẮT;
  job_runs DR trong cửa sổ = 0 hàng).
- **FP cửa sổ 256 ĐẦY ĐỦ: 3 slot — 3/3 slot có run** (feed-pulse-12/13/14;
  finished = sched cho cả 3; KHÔNG chạy-trung đợt này — mỗi slot chỉ 1 run) + 0 mất.
  FP-12 dispatch +0,2 s ngay sau triple requeue #39 (05:41:04Z) — hồi sinh kịp slot FP.
- **Cửa sổ 256 ĐẦY ĐỦ KHÔNG LÀNH** (HB 6/6 + FP 3/3 + DR 0/3 — DR chết;
  tiền lệ đợt 233/246/248/249/250/251/252/253/254/255/256: cùng hồ sơ HB 6/6 + DR 0/3 + FP 3/3, cùng
  KHÔNG LÀNH — đợt này HB 6/6 (tốt hơn đợt 255: 5/6) NHƯNG VẪN KHÔNG LÀNH vì DR 0/3) — **chuỗi slot-lành 0 → 0 (GIỮ 0)**.
- Lũy kế HB 1.011 → 1.017 (6 run mới trong cửa sổ, cả 6 đúng giờ); DR 482 → 482 (GIỮ — 0 run).
- HB 7 ngày 224 → 224: chuyển +6 mới (6 run HB cửa sổ 256) − 6 rời khỏi cửa sổ
  (6 slot HB có sched trong [1796103351, 1796114151) — 1796104250/1796106050/1796107850/1796109650/
  1796111450/1796113250, suy từ lưới 30 phút; GROUP BY sched 224 distinct / 224 hàng, 0 trùng;
  min mới 1796115050, max 1796718050). KHÁC đợt 256: 6 hàng rời ĐÃ BỊ PRUNE khỏi DB
  (tổng số HB trong DB = 224, min 1796115050) — prune HB chạy giữa 05:40Z và 08:41Z 08/12.

## §12. Boot #221 (xác minh trực tiếp trên đĩa) + #220 (7.219 s) + #219 (3.444 s) + DI CHUYỂN PHIÊN #38

- **Boot #221: btime 1796715626 = 07:40:26Z 08/12, boot_id
  `f881ee35-0a9c-43a0-89a6-27e500ad62c3`** (xác minh trực tiếp: /proc/uptime +
  /proc/sys/kernel/random/boot_id + /proc/stat btime lúc 08:41:58Z + kiểm lại 09:20:56Z;
  uptime −s = 07:40:26Z KHỚP btime nguyên 1796715626; journalctl --list-boots idx 0 = f881ee35,
  first entry 07:40:43Z; T01-258/T56-258 sẽ xác minh độc lập).
  boot_id f881ee35 ỔN ĐỊNH từ 08:41:58Z đến lúc T7-257 nộp cờ — KHÔNG có reboot nào sau #221.
- **Boot #220: btime 1796708407 = 05:40:07Z 08/12, boot_id
  `c913aebb-8dce-4d0b-bde0-46f61e0e716d`** (T7-256 kiểm trực tiếp + parent (c)-256 xác minh độc lập
  — KHỚP T7); **#220 ĐÃ CHẾT 07:40:26Z** (reboot #40);
  sống 7.219 s (2h00m19s — parent (n)(8)-256 đính chính số 7.208 s của T4).
- T7-257 bắt đầu trên boot #221 (không sống qua reboot — reboot #220→#221 lần 40 xảy ra 07:40:26Z,
  TRƯỚC khi mở đợt 257 55m25s; giống T7-256 bắt đầu trên #220 sau reboot #39).
- **Boot #219: btime 1796704963 = 04:42:43Z 08/12, boot_id
  `99a7080d-69c9-4479-a00a-acd8c616f5c8`** (T7-256 kiểm trực tiếp + T01-256 survey 12/12 — KHỚP T7);
  sống 3.444 s (57m24s — NGẮN NHẤT trong chuỗi gần đây); chết 05:40:07Z theo reboot #39.
- **DI CHUYỂN PHIÊN #38 (parent (b)-256 ĐÃ QUYẾT — CẢ HAI CÓ THỂ ĐÚNG):** #218 KHÔNG chết 04:42:43Z —
  host #218 chạy mồ côi tới ~05:14:19Z, sống thật ~5.595 s; bằng chứng: 4 daemon + run 31ae1aea
  SUCCEEDED 04:59:51Z không requeue/reattach + không triple sau btime #219; parent kiểm muse.db:
  run 31ae1aea CHỈ CÓ 4 event (dispatch 02:35:51Z + triple 03:41:57Z cho #218) — KHÔNG có requeue
  nào sau 04:42:43Z dù run còn chạy tới 04:59:51Z; nếu #218 chết thật lúc 04:42:43Z thì scheduler
  phải requeue run đang chạy. Hệ quả: (m) #218 = 1 FINAL; mọi timestamp #218 trong LIMITS-255 là giờ thật;
  (m) #219 = 0 FINAL; pin #218 phân tích theo mốc chết ~05:14:19Z; chuỗi reboot VẪN ĐẾM #38
  (có bản ghi boot mới #219 btime 04:42:43Z; #218 sống mồ côi là chồng lấn, tiền lệ đợt 210).
  Số boot #219/#220/#221 KHÔNG tranh cãi; chỉ tranh cãi #218 CHẾT lúc nào — parent đã phán.
  T7-257 GHI NHẬN quyết parent, KHÔNG tranh luận lại; T7-256 ghi "#218 chết 04:42:43Z, sống 3.699 s"
  là SAI VỀ MỐC CHẾT theo parent (b)-256 (bản ghi boot #219 btime 1796704963 = 04:42:43Z vẫn đúng).
- **Boot #218: btime 1796701264 = 03:41:04Z 08/12, boot_id
  `2cea4bb9-d461-4ba9-be92-71c71f847e85`** (T7-255 kiểm trực tiếp + parent xác minh 03:47Z +
  T01-256 xác minh chuỗi btime — KHỚP T7); sống ~5.595 s THẬT (DI CHUYỂN PHIÊN — (b)-256);
  chết ~05:14:19Z (mồ côi).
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
  #218 sống ~5.595 s THẬT (DI CHUYỂN PHIÊN — (b)-256); #219 sống 3.444 s (57m24s — NGẮN NHẤT trong chuỗi gần đây);
  #220 sống 7.219 s (2h00m19s); #221 uptime lúc snapshot xem đầu file appendix.
  Reboot #218→#219 lần 38 (04:42:43Z — DI CHUYỂN PHIÊN) +
  #219→#220 lần 39 (05:40:07Z) + #220→#221 lần 40 (07:40:26Z) — KHÔNG lên kế hoạch
  (số thứ tự T10-256/T01-256 xác nhận).
- KHÔNG có reboot nào trong đợt 257 tính đến lúc T7-257 nộp cờ (boot_id f881ee35 ổn định
  từ 08:41:58Z đến 09:20:56Z; parent (c)-256: không có #41 tính đến T10 đóng 08:12:56Z).

## §13. Nguồn + provenance (agg-256 BẢN PARENT + GAP §183 + T1-257 + cảnh báo điền sẵn)

- **agg-256 BẢN PARENT (KHÔNG PHẢI bản T10): 102.606 B / `730ab427`, 994 dòng,
  §14.2 đầy 17 bullet (a)–(q), ĐỢT SẠCH #37, tổng điền sẵn GIỮ 41, (q) parent-256 = 47**
  — T7 xác minh md5/size/dòng trực tiếp lúc đọc; parent đóng 15:34 +07 08/12 (08:34Z);
  r256 = 14/38/38/35; 111–256 = 1.600/4.907/4.376/4.159; 204–256 = 663/2.979/2.796/2.752;
  1–256 = 2.248/10.777/7.142/7.142.
  agg-256 §14.1: r256 = 14/38/38/35 (14 batch luồng + closing) — khớp 14 spawn
  đầu của worker 21f3c6b2; spawn muộn #15 (1b3c2f91 @05:41:38Z) + #16 (dae6f316 @05:47:09Z) là 2 luồng
  muộn — T10-257 đối chiếu (xem §2).
- **T7 KHÔNG trích bất kỳ khẳng định nào về "parent" trong file khác** — §14.2-256
  là bản parent THẬT (xác minh md5/size trực tiếp); mọi quyết (a)–(q) thuộc parent
  ở §14.2-257, T7 chỉ đề xuất (c)/(d)/(g)/(p)/(q) theo đúng phạm vi.
- result_summary của run 0ba28ac4 mô tả đúng trạng thái T10 của đợt 256 (xem §2) — KHÔNG SAI
  so với trạng thái T10 (agg-256 bản T10 80.761 B / `67829a69`, 976 dòng, §14.2 TRỐNG;
  "(q) T10-256 = 46" là số của T10 — parent đếm độc lập thành 47) — T7 chỉ dùng làm corroboration, KHÔNG dùng
  làm nguồn số; khác summary của 88536d4e ở đợt 254 (4 điểm sai so với quyết parent).
  **NHƯNG summary ghi SAI danh số reboot** (xem §2): "#39 (#218→#219, ~04:42:43Z)" và "#40 (#219→#220, ~07:40:26Z)" —
  lệch 1 số + gán sai cặp boot; parent (b)/(c)-256 là chuẩn.
- **GAP §183 (đợt 256) — GAP 2.097.486 B / `5c171868` (3.378 dòng, tới §183
  — khớp agg-256 parent; §183 ghi rõ nguồn: §14.2-256 bản parent THẬT; KHÔNG có dấu hiệu lật).**
  GAP KHÔNG ĐỔI trong lúc T7 làm việc (lúc T7 bắt đầu ~08:40Z và lúc nộp cờ ~09:21Z đều
  2.097.486 B / `5c171868`, §183) — T01-257 CHƯA append §184 lúc T7 nộp cờ.
- **T01-257 CHƯA nộp LIMITS lúc T7 nộp cờ** — đối chiếu đầy đủ đợi T01-257 nộp
  (GAP §184 từ §14.2-256 bản parent thật — bàn giao (q)-256).
- **T1-257 ĐÃ nộp LIMITS ~08:41Z (10.634 B / `573ea45c`):** revert VẪN ĐỨNG — cả 3 run vẫn NULL
  claimed ở lần đọc #6; phantom 21; run 268 VẪN KHÔNG CÓ HÀNG; claimed = finished 0 hàng.
  T1 KHỚP T7 từng số VỀ TRIO + SUB-60 (26 run / 236 — T1 cộng tay khớp query).
  **NHƯNG T1-257 CÓ 1 LỖI NHỎ (xem §5):** §2 bảng thời gian ghi W256 sub-60 "27 / 250" là SỐ CỦA T1-256
  (đã bị parent (n)(3)-256 đính chính thành 26/232); §3 của T1-257 dùng số đúng 26/232 để đối chiếu.
  T7 đính chính — parent quyết.
  T1-257 cũng ghi nhận: 3 run ngoài vcut-build-loop (b8f0b6ca + c473df0c heartbeat, cf51193e feed-pulse-14)
  có claimed NULL nhưng started = finished — claimed-NULL cũng xảy ra ở run có started, không chỉ phantom —
  KHỚP quan sát của T7 (HB runs không có claimed).
- **T2-256 LIMITS (18.152 B / `706572b6` — theo agg-256 §7):** (m) #218 = 1 FINAL / #219 = 0 FINAL /
  #220 = 1 FINAL — parent (d)-256 CHẤP NHẬN; T7-257 lấy neo (m) từ quyết parent (d)-256.
  T2-257 CHƯA nộp LIMITS lúc T7 nộp cờ — đối chiếu đầy đủ đợi T2-257 nộp
  (bàn giao (q)-256: T2-257 phán (m) #221 FINAL + ENOSPC #220/#221 + Replay #221).
- **T56-256:** POSTBOOT #218 PASS FINAL / #219 FAIL FINAL / #220 PASS FINAL — parent (g)-256 QUYẾT;
  STALE GIỮ 21 — parent (g)-256 QUYẾT. T56-257 CHƯA nộp LIMITS lúc T7 nộp cờ — đối chiếu đầy đủ đợi T56-257 nộp
  (bàn giao (q)-256: T56-257 xác nhận POSTBOOT #221 FINAL + STALE).
- **T5-256:** pin #218 = KHÔNG GHIM (đề xuất, T5/T9 đồng thuận) — parent (f)-256 CHẤP NHẬN;
  Replay #218 FULL FINAL / #219 CHƯA BẮT ĐẦU — parent (f)-256 QUYẾT; E-247 GIỮ 11.
  T5-257 CHƯA nộp LIMITS lúc T7 nộp cờ — đối chiếu đầy đủ đợi T5-257 nộp
  (bàn giao (q)-256: T5-257 phán Replay #220 FULL + (m) #221).
- **T7 KHÔNG ĐỤNG tới thư mục round256-parent-close-REAL/ (của parent) hay round256-parent-close/ (của worker);**
  KHÔNG viết aggregate-256, KHÔNG viết §14.2-256, KHÔNG viết §14.2-257, KHÔNG sửa MEMORY.md /
  HEARTBEAT.md, KHÔNG tự xưng parent.
- Bàn giao (m)-256 → đợt 257 (GAP §183 + agg-256 parent): (m) #220 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-256
  (không bàn giao lại); CA #88 → T7-257 KIỂM LẠI (run 0ba28ac4 đã finished lúc kiểm — parent ĐÃ PHÁN KHÔNG TÍNH, T7 chỉ kiểm lại);
  POSTBOOT #220 PASS FINAL — PARENT ĐÃ QUYẾT ở (g)-256; POSTBOOT #221 CHƯA CÓ → T56-257 xác nhận;
  survey #221 → T01-257 (chưa nộp); backfill claimed 3 run → T1-257/parent
  quyết cơ chế (nay có thêm bằng chứng VẪN REVERT lần đọc #6 — xem §5/§14).
- **Ổn định nền (kiểm trực tiếp trên đĩa):** aggregate-256 ỔN ĐỊNH ở trạng thái parent:
  102.606 B / `730ab427`, 994 dòng (§14.2 đầy (a)–(q) — khớp brief T7-257; T7 xác minh md5
  trực tiếp; T7 KHÔNG viết vào file này). aggregate-255 ỔN ĐỊNH SAU KHI ĐÓNG:
  52.981 B / `f4cdeb44` (bản parent — khớp (o)-256 + GAP §183).
  GAP KHÔNG ĐỔI TRONG LÚC T7 LÀM VIỆC: 2.097.486 B / `5c171868` (§183, lúc T7 bắt đầu ~08:40Z
  và lúc nộp cờ ~09:21Z — T01-257 chưa append §184).

## §14. Sự kiện ngoại lệ — đổi worker CÓ event + created_at lệch 1 s + backfill claimed VẪN REVERT + đính chính giờ của T7 + gate

- **ĐỔI WORKER CÓ EVENT (0ba28ac4 sau reboot #40):** worker 21f3c6b2 → 5dddbee5 kèm
  triple requeue/dispatched/reattached eid 14166/14167/14168 @07:41:12Z + viết lại started
  (1796708464 → 1796715672) + viết lại claimed (sched → 1796718284) + đổi gen (369dc233 → 36bcf0de).
  KHÁC 31ae1aea sau reboot #38 (đổi worker + viết lại claimed + KHÔNG event) và KHÁC 0ba28ac4 sau reboot #39
  (started viết lại + gen đổi NHƯNG worker KHÔNG đổi VÀ claimed KHÔNG viết lại — mẫu giống reboot #37).
  F-218 case #41 chỉ tính PHẦN claimed-cuối không event (1796718284 — KHÔNG có event nào ±1 s);
  triple 07:41:12Z không phải event của claimed-cuối. T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1/T2 quyết.
- **created_at CỦA WORKER SAU ĐỔI = claimed-cuối + 1 s — MẪU LẦN 13, LỆCH 1 s:**
  5dddbee5 created_at = 1796718285, claimed-cuối 0ba28ac4 = 1796718284 (trước đó 12 lần đều KHỚP CHÍNH XÁC:
  f29bf0d4 = 1796588415 (661f01ed); 1cef24ca = claimed-cuối (8ca661ca); 0256e5ba = 1796609397 (d93170b1);
  ca3a6e14 = 1796619044 (fa6949e4); 172a1380 = 1796628372 (be881850); 4da69408 = 1796642099 (22eb6192);
  40a69fc6 = 1796652702 (3e98bcf4); f7c91886 = 1796664719 (141d2dde); 6ec04e65 = 1796675070 (572f86ef);
  2ce67264 = 1796684621 (5d8d1aaa); 5f7feb7e = 1796695988 (88536d4e); 22260392 = 1796705927 (31ae1aea)).
  21f3c6b2 updated_at = 1796718285 (= created_at của 5dddbee5) — bàn giao worker xảy ra 1796718285,
  claimed viết 1 s trước (1796718284). T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **BACKFILL CLAIMED VẪN REVERT — BẰNG CHỨNG ĐẦY ĐỦ (để parent/T1 quyết cơ chế):**
  (1) T7-252 đọc 17:44Z: claimed 3 run = NULL;
  (2) T7-253 đọc 20:39Z: claimed = finished (cf 0) — parent (c)-253 ADOPTED
  phantom 21 → 18, sub-60 24 → 28;
  (3) T7-254 đọc 23:44Z: claimed = NULL TRỞ LẠI (finished/started KHÔNG ĐỔI);
  (4) T7-255 đọc ~02:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại;
  (5) T7-256 đọc ~05:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) + T1-256 đọc #5 05:40Z KHỚP — KHÔNG có backfill lại;
  (6) T7-257 đọc ~08:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) + T1-257 đọc #6 08:40Z KHỚP — KHÔNG có backfill lại.
  Khoảng revert: 20:39Z–23:44Z 07/12. Không có event nào ghi lại việc điền/revert claimed
  (chỉ 3 succeeded gốc eid 13033/13061/13080). claimed = finished: 0 hàng trong toàn bảng.
  T7 KHÔNG suy diễn cơ chế, KHÔNG đổi verdict CA nào — parent/T1 quyết.
- **ĐÍNH CHÍNH GIỜ CỦA T7 (tự phát hiện khi đối chiếu T1-257 + kiểm date):**
  bản nháp appendix257.py ghi sai giờ finished/claimed của 0ba28ac4 là 08:31:36Z/08:31:24Z (cộng nhầm +400 s);
  giờ đúng là finished 08:24:56Z, claimed 08:24:44Z (date -u -d @1796718296/@1796718284 kiểm trực tiếp;
  T1-257 §3 xác nhận finished 08:24:56Z). Đã sửa appendix257.py + chạy lại TRƯỚC S1 (08:46:24Z,
  141 PASS, 0 FAIL, không còn "08:31"); cf = 12 s KHÔNG ĐỔI; mọi số khác không ảnh hưởng.
  Bài học: mọi mốc giờ trong LIMITS đều qua `date -u -d @<epoch>` — T7-257 đã kiểm lại toàn bộ mốc giờ
  trong file này bằng date (xem S12-date-readings trong appendix).
- **ĐÍNH CHÍNH OFFSET F-218 (tự phát hiện khi kiểm lại toàn bộ số trước khi nộp cờ):**
  bản nộp đầu ghi sai offset event gần nhất trước claimed-cuối 0ba28ac4 là −550,096 s (cộng nhầm phần lẻ);
  số đúng là −549,912 s (1796718284 − 1796717734,088 = 549,912 s — succeeded b8f0b6ca eid 14177).
  Đã sửa ở §2 + §9 trước khi nộp cờ chính thức; bằng chứng F-218 KHÔNG ĐỔI (không có event nào trong ±1 s
  quanh claimed-cuối — event gần nhất vẫn cách 549,912 s / 12,179 s).
- **DI CHUYỂN PHIÊN #38 (parent (b)-256):** T7-256 ghi "#218 chết 04:42:43Z, sống 3.699 s" — SAI VỀ MỐC CHẾT
  theo parent (b)-256 (#218 sống thật ~5.595 s tới ~05:14:19Z); bản ghi boot #219 btime 1796704963 = 04:42:43Z
  VẪN ĐÚNG; chuỗi reboot VẪN ĐẾM #38; (m) #218 VẪN = 1 FINAL. T7-257 ghi nhận quyết parent, không tranh luận lại.
- **ĐÍNH CHÍNH T1-257 (1 điểm nhỏ):** T1-257 §2 bảng thời gian ghi W256 sub-60 "27 / 250" — đó là SỐ CỦA T1-256
  (đã bị parent (n)(3)-256 đính chính thành 26/232); §3 của T1-257 dùng số đúng 26/232 để đối chiếu
  (232 − 8 + 12 = 236 — KHỚP T7). Bảng §2 không nhất quán với §3 — chỉ là trình bày, không đổi verdict nào.
  T7 đính chính — parent quyết.
- **ĐÍNH CHÍNH T01-256 (nhắc lại từ (n)-256 — T7-257 không kiểm lại):** T01-256 ghi SAI "KHÔNG có reboot mới
  trong đợt 256 tính đến 05:44Z" (§4) + "btime không đổi qua các lần đọc 05:40:39Z, 05:41:59Z" (§2/selfcheck) —
  SAI (reboot #39 lúc 05:40:07Z; parent (n)(4)-256 đã đính chính).
- **Gate T7-257 (10 marker: repo W1-ACTIVE + repo DECODE-MEASURING + repo docs W1-ACTIVE + repo docs DECODE-MEASURING + repo hidden W1-ACTIVE + repo hidden DECODE-MEASURING + goal hidden W1-ACTIVE + goal hidden DECODE-MEASURING + round257-t7/W1-ACTIVE + round257-t7/DECODE-MEASURING): ~08:40Z–08:46Z SẠCH (lúc bắt đầu + đọc DB + viết appendix TRƯỚC S1); trong S1/D1 [~08:48:06Z, ~09:20:21Z] T7 KHÔNG GHI FILE NÀO (chỉ đọc: T1-257 + date-check + sleep-chờ); kiểm lại sau D1 ~09:20:56Z marker VẪN SẠCH rồi mới nộp cờ. Bài học F-256-T7-1 (appendix256.txt sinh trong S1, birth 05:50:15Z) đã được áp dụng: appendix257.py + appendix257.txt viết xong 08:45:37Z, TRƯỚC S1. T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán (chuỗi DECODE do parent giữ).**
- **W1: 0 cửa quan sát được trong lúc T7 làm việc** (marker W1-ACTIVE VẮNG ở mọi lần quét: ~08:40Z, ~08:46Z, ~09:20:56Z — nếu T4-257 đo trong khoảng giữa các lần quét thì T4 tự báo cáo). T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.
- **ĐỌC LẠI TRƯỚC KHI CHỐT (bài học (p)-249):** đọc lại events cửa sổ 256 + run d617361b + boot + spawns trước khi nộp cờ (~09:20:56Z) — run d617361b VẪN running, KHÔNG ĐỔI; run 0ba28ac4 KHÔNG ĐỔI; events cửa sổ 256 KHÔNG ĐỔI (36 event, gap max VẪN 1.799,922 s); boot #221 KHÔNG ĐỔI, KHÔNG có reboot #41; spawns c95fa4ea VẪN 14; max eid 14189 (+6 mới sau cửa sổ: FP-15 + 2 HB); scheduler.events 1.303 hàng (min 12.887, max 14.189) — kết quả ghi ở S13 trong appendix.
