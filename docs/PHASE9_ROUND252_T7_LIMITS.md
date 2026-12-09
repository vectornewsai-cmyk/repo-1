# PHASE9 ROUND 252 — T7 LIMITS (CA / OUTAGE)

Đợt 252 — đợt thứ 60 thực chạy theo hướng mới (mở lượt cron 00:35:51 +07 08/12/2026,
run 572f86ef, trên boot #213; reboot #212→#213 lần 32 lúc 17:34:27Z, 1m24s TRƯỚC
khi mở đợt).
Boot hiện tại #213 (btime 1796664867 = 17:34:27Z, boot_id `8cdb2242-…` — T7 xác minh
trực tiếp từ /proc/uptime + /proc/sys/kernel/random/boot_id + /proc/stat btime;
T01-252 xác minh độc lập — KHỚP T7 từng số, xem §12).
Nguồn: muse.db đọc tươi 17:40Z – 17:52Z 07/12/2026 (job_runs / scheduler.events / jobs /
terminal_signals / subagent_spawns / agents) + kiểm lại run mở đợt + boot lúc 17:48Z
(run 572f86ef VẪN running, boot VẪN #213 — xem §14) + đọc lại events 2 lần sau dispatch
run 252 (event xuất hiện muộn — xem §14).
Phương pháp kế thừa appendix251.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round252-t7/appendix252.py`
(190 check, 0 FAIL) + `appendix252.txt`.

## §1. Verdict — CA #83 KHÔNG TÍNH (NHẠY, T7-252 phán); CA #84 CHƯA PHÁN; OUTAGE KHÔNG MỚI

- **CA #83 = run 141d2dde SUCCEEDED cf 10 s → KHÔNG TÍNH (NHẠY) — T7-252 PHÁN**
  (parent giao ở brief T7-252; run đã finished SUCCEEDED lúc T7 kiểm — phán ngay).
  Họ CA **GIỮ 56 = 31S/17T/8F** (không thêm dòng vì KHÔNG TÍNH); chuỗi SUCCEEDED
  **6 → 7** (tiền lệ #79: SUCCEEDED KHÔNG TÍNH vẫn nối chuỗi); chuỗi nhạy
  **0 → 1** (verdict nhạy — cf viết-lại 10 s KHÔNG TÍNH, cf không viết-lại 10.578 s
  TÍNH; verdict đổi chiều theo viết-lại).
  F-218 trường hợp thứ 36 = 141d2dde (ĐỀ XUẤT — parent quyết ở §14.2-252; ĐIỀU KIỆN:
  #34 = 22eb6192 phải được parent chấp nhận ở §14.2-250 đóng lại + #35 = 3e98bcf4
  phải được parent chấp nhận ở §14.2-251 trước);
  (c2) GIỮ 11 (cf 10 s ngoài khoảng 5..9 s). Parent quyết ở §14.2-252.
- **CA #84 = run 572f86ef (run mở đợt 252) — CHƯA PHÁN** (đang chạy; dispatched đúng giờ
  +0,111 s; kiểm lại 17:48Z VẪN running — T7-253 phán khi run kết thúc).
- **OUTAGE: KHÔNG MỚI trong cửa sổ đợt 251 ĐẦY ĐỦ.** Gap max **1.799,952 s**
  < ngưỡng 1.900 s (thiếu 100,048 s mới chạm ngưỡng); SQL lag() độc lập 1.799,95216 s
  — KHỚP l2f. Tổng outage **GIỮ 22**. HB **6/6 đúng giờ**, FP **3/3 slot đúng giờ**
  (KHÔNG chạy-trung đợt này — mỗi slot chỉ 1 run), DR **0/3 slot** — cửa sổ
  **KHÔNG LÀNH** (DR 0/3 — tiền lệ đợt 233/246/248/249/250/251); chuỗi slot-lành
  **0 → 0**. Lũy kế HB 981 → 987, DR 482 → 482.
  Kiểm lại cả cửa sổ T7-251 (xem §6): cửa sổ 250 hồi tố gap max VẪN 1.799,965 s;
  cả 2 đều KHÔNG MỚI.
  **TIỀN ĐỀ BRIEF ĐÚNG ĐỢT NÀY:** brief ghi đúng §14.2-251 CHƯA CÓ (agg-251 53.434 B /
  `3b25d89d`, §14.2 TRỐNG) + boot #213 (btime 1796664867 = 17:34:27Z, reboot lần 32)
  + CA #82 T7-251 phán + OUTAGE 251 của T7-251 — T7 kiểm trên đĩa KHỚP cả 4
  (xem §6/§13/§14).
- **(m) thô:** #212 **46,281 / 46,382 / 46,450 ms** (boot #212 ĐÃ CHẾT 17:34:27Z →
  FINAL-eligible theo luật của T2 — T2-252 quyết FINAL; #211 bây giờ cũng
  FINAL-eligible vì boot #211 đã chết 15:36:00Z — T2-252 quyết FINAL #211);
  #213 **RỖNG** (0 requeue; boot ĐANG SỐNG → CHƯA FINAL-eligible).
  T7 ÁP DỤNG luật FINAL của T2 từ đợt này (xem §7): run finished KHÔNG đóng cửa sổ
  boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL — T2-251 đã bác nhận
  "(m) #211 FINAL-eligible" của T7-251 vì lúc đó boot #211 còn sống.
  n (m): T2-251 §1: (m) #210 = 0 GIỮ 106/123; (m) #211 = 1 sẽ → 107/124 khi được
  final hoá — CHỜ parent quyết ở §14.2-251; T7 không quyết n.
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-252 đang làm việc trên POSTBOOT #213).
- **F-218: 35 → 36** (case #36 = 141d2dde, ĐỀ XUẤT — phụ thuộc #34/#35); **chuỗi 15 → 16**;
  **(c2) GIỮ 11** (không có trường hợp mới).
- **F-219: luật "<" THẮNG** (c3b94057 ở đúng biên max−604800 KHÔNG BỊ PRUNE) —
  **25–5 → 26–5**; mô hình cửa sổ "min = max − 604800" **GIỮ** (span 604.800 s, đợt thứ 6 liên tiếp).
- **Gate T7-252: 0 vi phạm W1/DECODE của T7** (0 cửa DECODE, 0 cửa W1 quan sát được
  trong lúc T7 làm việc — xem §14).
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #83 — run 141d2dde SUCCEEDED, cf-cuối 10 s → KHÔNG TÍNH (NHẠY) — T7-252 PHÁN

- Run 141d2dde: rid `141d2dde-4608-4b25-9836-450af6ad48b7`; sched 1796654151 =
  14:35:51Z 07/12 (cron 21:35:51 +07 07/12 — run mở đợt 251); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `38732348-b0e1-40e5-ab62-00083197bdc6` (parent agent — worker của lượt mở đợt 251) →
  worker HIỆN TẠI `f7c91886-d338-4fe2-b966-5df6b4992305` (xem dưới — worker ĐỔI
  CÓ event requeue); gen `cron_boot_9d974ad6a790467bb1fda22aa1b56eee` (boot #212 —
  gen ĐÃ ĐỔI sau requeue, khác 1e82a1cb của boot #211 lúc dispatch).
- finished 1796664729 = **17:32:09Z 07/12** (date -u -d @1796664729 — xem §14) —
  claimed-cuối 1796664719 = 17:31:59Z — 10 s TRƯỚC finished.
  **cf-cuối = 10 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
  **NHẠY:** cf không viết-lại = finished − sched = 10.578 s (≥ 60 → TÍNH) —
  verdict ĐỔI chiều theo viết-lại (tiền lệ #79 cf 7 s / #80 cf 6 s).
  Chuỗi nhạy 0 → 1; chuỗi SUCCEEDED 6 → 7; họ CA GIỮ 56 = 31S/17T/8F.
- Dispatch đúng giờ: dispatched eid 13979 @1796654151.117 = sched +0,117 s.
  Requeue sau reboot #212: requeued_after_restart eid 13989 @15:36:46.281Z
  (detail "daemon startup recovery") + dispatched eid 13990 @15:36:46.382Z +
  reattached_after_restart eid 13991 @15:36:46.450Z
  (detail "execute turn already complete (model-output evidence)").
  Succeeded event eid 14010 @finished + 0,562 s.
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796664729**
  (= finished + 0 s; producer f7c91886, gen 9d974ad6… — worker MỚI sau đổi)
  — message = result_summary (xem dưới); signal_type GIỐNG 3e98bcf4
  (`notify_main_agent`), KHÁC 22eb6192 (`nothing_to_report`).
  result_summary KHÔNG NULL lần này — nội dung mô tả ĐÚNG đợt 251 (T10 đóng 17:27Z;
  11/12 cờ — P3 MẤT; agg-251 §14.2 TRỐNG; agg-250 đã đóng lại bởi parent 98.104 B /
  `c99e4373`, PRE-FILL #41; GAP §178 đã append; r251 12/34/34/30; chờ push 204–251 =
  596/2.787/2.625/2.581) — KHỚP brief T7-252 + agg-251 trên đĩa. T7 CHỈ dùng summary
  làm corroboration, KHÔNG dùng làm nguồn số — mọi số đếm lấy từ muse.db + đĩa
  (xem §13/§14). KHÁC summary của 3e98bcf4 ở đợt 251 (khẩu hiệu SAI "đóng sạch #33 /
  aggregate 92.412 B / ecaea838" — do cùng tiến trình điền sẵn viết).
  error_text NULL.
- **Worker ĐỔI CÓ event** (giống 3e98bcf4, 22eb6192; khác be881850 đổi KHÔNG event):
  requeued/dispatched/reattached eid 13989/90/91 sau reboot #212 + gen ĐỔI
  (1e82a1cb… → 9d974ad6…). Reboot #212 xảy ra GIỮA ĐỢT (run đang chạy) nên giải thích
  được đổi worker + viết lại started/gen. Worker MỚI f7c91886: created_at =
  1796664719 (= claimed-cuối của 141d2dde) — MẪU LẶP LẠI LẦN 8; status shutdown;
  updated_at = 1796664729 (= finished). Worker GỐC 38732348: created_at = 1796654151
  (= sched); status shutdown; updated_at = 1796664719 (= claimed-cuoi).
  `worker_history_agent_id` = 38732348 (worker GỐC — lịch sử ghi đúng).
- **Spawn:** worker GỐC spawn 13 lần — cả 13 @1796654418 (sched+267 s; 12 luồng đợt 251
  + T10-251 closer, parent spawn 1 loạt lúc mở đợt — khớp agg-251 §0.1 "12 luồng +
  T10 = 13th"). Worker MỚI spawn 0 lần — đổi worker không sinh luồng mới.
  Cả 13 spawn ghi dưới parent 38732348 (worker GỐC) DÙ worker_agent_id của run đã đổi
  sang f7c91886 trước khi run kết thúc — attribution spawn GIỮ worker gốc
  (giống đợt 245/246/247/248/249/250/251).
- **F-218 trường hợp thứ 36 (ĐỀ XUẤT):** claimed-cuối 1796664719 không có event nào —
  event gần nhất: succeeded HB eid 14009 @−984,904 s, succeeded eid 14010 @+10,562 s
  (xem §9). **KHÔNG phải trường hợp (c2):** cf 10 s NGOÀI khoảng 5..9 s; (c2) GIỮ 11.

## §3. CA #84 — run 572f86ef (run mở đợt 252) — ĐANG CHẠY, CHƯA PHÁN

- Run 572f86ef: rid `572f86ef-8a77-4406-ace7-36e2af515419`; sched 1796664951 =
  17:35:51Z 07/12 (cron 00:35:51 +07 08/12 — run mở đợt 252); status **running**;
  attempt 1; `worker_execution_timed_out` false; worker
  `3cfa22ff-2f9a-44d4-8f4d-4138a7268696` (parent agent — worker của lượt mở đợt 252,
  chính là worker của T7-252); gen `cron_boot_ae01c0e9577a4f04ab4b5c213ff3bc5b`
  (boot #213 — gen MỚI của #213, khác gen #212 9d974ad6…).
- started_at_utc = sched (KHÔNG bị viết-lại — chưa có requeue; dispatch tươi trên #213);
  claimed VẪN = sched (1796664951, chưa viết-lại — run đang chạy).
- Dispatch đúng giờ: dispatched eid 14012 @1796664951.111 = sched +0,111 s;
  reconciled eid 14011 @+0,061 s.
- Terminal-signal CHƯA CÓ, result_summary NULL (run đang chạy) — T7-253 kiểm lại.
- **CA #84 = run 572f86ef — CHỜ T7-253 phán khi run kết thúc** (số CA tiếp theo sau #83).
  Run KHÔNG flag (−10.800,111/−10.800 — claimed = sched).
- LƯU Ý: event dispatch eid 14011/14012 XUẤT HIỆN NHANH lần này — lượt đọc đầu ~17:41Z
  (5–6 phút sau dispatch) ĐÃ thấy cả 2 event (@17:35:51Z); đọc lại ~17:48Z max_eid
  14015 (event MỚI FP-00 đợt 252, không phải event muộn của cửa sổ 251).
  Bài học (p)-249 VẪN được áp dụng: T7 đọc lại trước khi chốt OUTAGE.

## §4. Cửa sổ 7 ngày (CA) — 56 run, span đúng 604.800 s

- Cửa sổ [max−604800, max] = [1796060151, 1796664951] (max = sched run 572f86ef, đang chạy).
  56 run; sched tăng chặt; min mới c3b94057 (sched 1796060151 = max − 604.800 CHÍNH XÁC —
  ở đúng biên, VẪN CÓ HÀNG — xem §10).
- Thay đổi so với cửa sổ đợt 251: −1 ra (56e6314b, sched 1796049351 < min mới, BỊ PRUNE
  khỏi DB — 0 hàng) + 1 vào (572f86ef, run mở đợt 252); 141d2dde cập nhật
  finished/claimed/started (SUCCEEDED cf 10 s — T7-252 PHÁN ở §2).
- Chuỗi A (cf ≥ 60, không cancelled): **10 dòng (was 11 — −1: 56e6314b cf 280 ra khỏi
  cửa sổ; 141d2dde cf 10 không vào A)**; thành phần **5S/4T/1F** (was 5S/4T/2F —
  −1 FAILED); tổng cf **8.450** (was 8.730: −280).
  AX (= A đợt này — không có cancelled cf ≥ 60 trong cửa sổ): 10 dòng / 8.450.
- Sub-60: **24 run / 209** (was 23 run / 199 — +1: 141d2dde cf 10 vào sub-60).
- **Tổng cf toàn cửa sổ: 8.659** (= 8.450 + 209; chuyển: 8.929 − 280 + 10).
- Flag: flag-theo-dispatch VẪN chỉ 1 run (8ca661ca +110,971 s — DUY NHẤT, KHÔNG ĐỔI);
  flag-theo-sched VẪN 4 run (c3b94057 +104, 76b53138 +145, 2b7decfc +457, 8ca661ca +111).
  141d2dde KHÔNG flag (−232,117/−232); 572f86ef KHÔNG flag (−10.800,111/−10.800).
  0 run có claimed nhưng KHÔNG có entry DISP.

## §5. Phantom 21 + run 268 VẪN KHÔNG CÓ HÀNG + 56e6314b BỊ PRUNE

- **21 phantom claimed-null (GIỮ — tập hợp giống hệt đợt 246/247/248/249/250/251):**
  15 phantom cũ 241–258 + 3 phantom bị xóa claimed đợt 246 (356a3fa1/add274a7/99f456df
  VẪN claimed-null, không backfill) + phantom 265/266/267 (9b388b86/7fc40a80/e0a643e7).
  Run 266 finished muộn +1.056 s; run 265/267 finished = sched (+0 s).
  Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm số CA.
- **Run 268 (sched 1796416551, 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG job_runs**
  (query theo scheduled_for_utc = 0 hàng, đọc tươi 17:44Z; parent GHI NHẬN ở (l)-242).
  Run 268 KHÔNG đếm là phantom (không có hàng để phán) — ghi riêng, không chiếm số CA.
- **56e6314b BỊ PRUNE:** query job_runs theo run_id LIKE = 0 hàng (đọc tươi 17:44Z) —
  rời khỏi cửa sổ (sched 1796049351 < min mới 1796060151) nên prune là đúng lượt;
  KHÔNG phải test F-219 đợt này (test đợt này là c3b94057 ở đúng biên MỚI — xem §10).
  cf2d626f / 5515853a / 3c2d601b / eede250a VẪN 0 hàng — các lần prune đợt 248/249/250/251 đúng.

## §6. OUTAGE — cửa sổ đợt 251 ĐẦY ĐỦ: KHÔNG MỚI (gap max 1.799,952 s)

- Cửa sổ dispatch đợt 251: [14:35:51Z, 17:35:51Z) = [1796654151, 1796664951) —
  2h59m59,995s (10.799,995 s; 1 slot 3h; cả hai dispatch đều đúng giờ +0,117/+0,111 s).
- **35 event** (eid 13978–14012, đọc tươi 17:41Z + đọc lại 17:48Z); **13 nhóm**;
  eid liên tục 13978–14012, timestamp tăng chặt theo eid — ledger đầy đủ, không mất
  event giữa. Cutoff: nhóm [14011, 14012] cắt ngang cutoff cuối (reconciled 14011
  @1796664951.061, 0,051 s trước dispatch 572f86ef) — 14011 thuộc cửa sổ này theo quy
  ước nhóm (giống các đợt trước); nhóm đầu [13978, 13979] đơn (reconciled 13978
  @1796654151.068 thuộc cửa sổ 251 — T7-251 đã đếm ở cửa sổ 250).
- **12 gap last-to-first:** 362,968 / 220,051 / 1.799,533 / 1.271,629 / 307,825 /
  219,518 / 1.799,869 / 1.579,918 / 219,818 / 1.799,952 / 995,467 / 221,498.
- **Gap max 1.799,952 s < ngưỡng 1.900 s** (thiếu 100,048 s mới chạm ngưỡng) —
  **KHÔNG CÓ OUTAGE MỚI.** 0 gap vượt ngưỡng 1.900 s; 3 gap vượt ngưỡng CŨ 1.600 s
  (1.799,533 / 1.799,869 / 1.799,952 — cả 3 là nhịp danh nghĩa HB 30 phút, KHÔNG phải
  outage; gap 1.579,918 DƯỚI 1.600 s). SQL lag() độc lập 1.799,95216 s — KHỚP l2f.
- **Tổng outage GIỮ 22** (KHÔNG MỚI đợt này; parent quyết ở §14.2-252). Đợt 252 là đợt
  THỨ HAI MƯƠI MỐT có verdict OUTAGE của T7 (230, 231, 232, 233, 234, 235, 236, 237,
  240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252 — 238/239 mất lượt).
- Reboot #211→#212 (btime 15:36:00Z) NẰM TRONG gap 1.271,629 s (HB 15:15:34Z →
  requeued 141d2dde 15:36:46Z) — scheduler hồi sinh NHANH: event đầu sau reboot là
  requeued_after_restart eid 13989 @15:36:46Z, chỉ btime + 46,281 s; KHÔNG có slot HB
  nào mất quanh reboot (HB 496866e3 @15:15:34Z trước, HB 3e0a51ea @15:45:34Z sau —
  cả hai đúng giờ). KHÔNG có im lặng trước reboot lần này (khác OUTAGE #22).
- 3 gap ~1.799 s (HB 14:45:34Z → HB 15:15:34Z; HB 15:45:34Z → HB 16:15:34Z;
  HB 16:45:34Z → HB 17:15:34Z): nhịp danh nghĩa HB 30 phút — KHÔNG phải outage
  (dưới ngưỡng ~100 s). Gap 1.579,918 s (HB 16:15:34Z → FP-23 16:41:54Z): khoảng yên
  trước FP. Gap 995,467 s (HB 17:15:34Z → succeeded 141d2dde 17:32:09Z): run kết thúc
  ngay sau HB. Gap 221,498 s (succeeded 141d2dde → dispatch 572f86ef): khoảng yên
  trước khi run mới dispatch — event dispatch đọc lại 2 lần, đã có đủ.
  Gap 362,968 s (dispatch 141d2dde → FP-21): khoảng yên đầu cửa sổ.
- **Khe sampler 101 s của T9 KHÔNG phải OUTAGE:** T9-252 top sampler gap 101 s
  (15:35:48Z → 15:37:29Z, đổi boot #211→#212) là khe của sampler T9 quanh reboot —
  scheduler gap cùng khoảng chỉ 1.271,629 s, dưới ngưỡng; T7 KHÔNG phán OUTAGE từ
  sampler gap của T9 (bài học đứng ở brief T7-251/T7-252).
- **Kiểm lại cửa sổ T7-251 (hồi tố):** đọc lại eid 13943–13979 (17:46Z): 37 event,
  timestamp KHỚP T7-251 từng số — KHÔNG có event xuất hiện muộn bên trong cửa sổ 250.
  Gap max cửa sổ 250 ĐẦY ĐỦ VẪN 1.799,965 s < 1.900 s — KHÔNG CÓ OUTAGE MỚI hồi tố.
  Tổng outage GIỮ 22 — xác nhận lần 2 (cửa sổ 250 hồi tố + cửa sổ 251 đầy đủ).

## §7. (m) thô — #212: 46,281 / 46,382 / 46,450 ms (FINAL-eligible); #213: RỖNG

- **(m) #212 THÔ: 46,280.734 / 46,381.967 / 46,450.455 ms** (làm tròn: **46,281 /
  46,382 / 46,450 ms**; btime NGUYÊN 1796657760 = 15:36:00Z; requeue eid 13989 /
  dispatched eid 13990 / reattached eid 13991 — run 141d2dde ĐÃ FINISHED SUCCEEDED +
  boot #212 ĐÃ CHẾT → **FINAL-eligible theo luật của T2; T2-252 quyết FINAL #212**).
  Leg 1 46,281 ms — KHÔNG phải chậm nhất (kỷ lục #205 64,553 ms GIỮ; #212 nhanh hơn
  #211 9,267 ms ở leg 1).
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT NÀY):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL. T2-251 ĐÃ BÁC
  nhận "(m) #211 FINAL-eligible" của T7-251 (§7) vì lúc đó boot #211 CÒN SỐNG —
  T7-252 ghi nhận bất đồng này và áp dụng luật của T2: #212 (boot chết) →
  FINAL-eligible; #213 (boot sống) → CHƯA FINAL-eligible.
- **(m) #211 BÂY GIỜ CŨNG FINAL-eligible:** boot #211 ĐÃ CHẾT 15:36:00Z (reboot
  #211→#212 lần 31, GIỮA ĐỢT 251) — T2-251 đề xuất #211 = 1 TẠM THỜI vì lúc nộp boot
  còn sống; T2-252 quyết FINAL #211 (boot đã chết). T7 chỉ giao tính FINAL-eligible,
  KHÔNG phán FINAL.
- **(m) #213 RỖNG (SO FAR):** 0 event requeued_after_restart trong [btime #213, hiện tại]
  = [1796664867, ~17:52Z] (kiểm độc lập đợt này) — T7-252 CHỈ giao số thô + tính RỖNG,
  KHÔNG phán FINAL. **#213 CHƯA FINAL-eligible:** boot #213 ĐANG SỐNG
  (btime 1796664867, boot_id 8cdb2242 ổn định) — theo luật của T2, cửa sổ boot vẫn mở;
  T2-252 KHÔNG thể phán FINAL #213 đợt này. KHÔNG có run vcut nào đang chạy lúc reboot
  #213 (141d2dde finished 17:32:09Z; run kế tiếp dispatch 17:35:51Z) — không thể có
  requeue lúc boot; (m) #213 RỖNG (so far) là kết quả đúng, không phải thiếu dữ liệu.
- Ledger requeue: 20 event (was 19 — +1 mới cho #212: eid 13989; dispatched/reattached
  không đếm vào ledger requeue); không có event nào cho #198, #201, #204, #207, #208,
  #210, #213.
- **n (m):** T2-251 §1: (m) #210 = 0 GIỮ 106/123 (điều kiện: parent chấp nhận ở
  §14.2-250 đóng lại); (m) #211 = 1 sẽ → 107/124 khi được final hoá — CHỜ PARENT
  QUYẾT ở §14.2-251; T7 chỉ giao số thô + tính FINAL-eligible/RỖNG, KHÔNG quyết n.
- Boot: #211 sống 7.250 s (2h00m50s); #212 sống 7.107 s (1h58m27s); #213 uptime lúc
  snapshot xem §12. Reboot #211→#212 lần 31 (15:36:00Z, GIỮA ĐỢT 251, run 141d2dde đang
  chạy) + reboot #212→#213 lần 32 (17:34:27Z, 1m24s TRƯỚC khi mở đợt 252) — KHÔNG lên
  kế hoạch (số thứ tự T10-251/T01-252 xác nhận từ chuỗi survey; T7 chỉ xác minh btime +
  boot_id trực tiếp).

## §8. DR — VẪN TẮT

- deterministic-doctor enabled=false (đọc tươi 17:44Z 07/12) — KHÔNG ĐỔI so với
  T7-237 §S5 / T7-240 / T7-241 / T7-242 / T7-243 / T7-244 / T7-245 / T7-246 /
  T7-247 / T7-248 / T7-249 / T7-250 / T7-251.
- next_run_at_utc 1796288400 (09:00:00Z 03/12 — ĐÃ QUÁ HẠN); last_run/last_success
  1796119200 (10:00:00Z 01/12); KHỚP snapshot T7-251.
- DR job_runs: 17 hàng với sched trong [1796060151, 1796664951], max sched 1796119200,
  min 1796061600 — KHÔNG có run DR mới (was 20 hàng — −3 do biên cửa sổ dịch
  (sched 1796050800/1796054400/1796058000 rời dưới biên mới); max KHÔNG ĐỔI).
- round252-t56/ TỒN TẠI lúc T7 kiểm (~17:52Z) — T56-252 đang làm việc trên POSTBOOT #213
  (poll0-213-meta.txt + t56-postboot-poll0-8cdb2242.log; T7 chỉ ghi nhận, không phán
  thay T56).
- Hồi sinh VẪN BỊ CHẶN đối với T7 (không có đường ghi: cron tools cấm + không CLI +
  DB chỉ đọc); cần parent/main agent bật enabled=true cho job deterministic-doctor
  qua quản lý job của scheduler.

## §9. F-218 — 35 → 36 (case #36 = 141d2dde, ĐỀ XUẤT); chuỗi 15 → 16; (c2) GIỮ 11

- **Tổng trường hợp viết-lại-không-event 35 → 36** (case #36 = 141d2dde — ĐỀ XUẤT của
  T7-252; parent quyết ở §14.2-252; ĐIỀU KIỆN: #34 = 22eb6192 phải được parent chấp nhận
  ở §14.2-250 đóng lại + #35 = 3e98bcf4 phải được parent chấp nhận ở §14.2-251 trước —
  T7-250 đề xuất #34, T7-251 đề xuất #35, parent đang quyết).
- **141d2dde là trường hợp thứ 36 (ĐỀ XUẤT):** claimed-cuối 1796664719 không có event
  nào — event gần nhất: succeeded HB eid 14009 @−984,904 s, succeeded eid 14010
  @+10,562 s (xem §2).
- **KHÔNG ĐẾM LẠI 22eb6192/3e98bcf4:** T7-250 đề xuất #34 = 22eb6192, T7-251 đề xuất
  #35 = 3e98bcf4, parent ĐANG QUYẾT ở §14.2-250 đóng lại / §14.2-251; T7-252 chỉ kiểm
  lại độc lập (KHÔNG ĐỔI — xem §4), không đếm thêm. Bài học nháp sai đợt 247
  (xem §14 đợt 248): một run không được đếm 2 lần; đối chiếu số F-218/(c2) với quyết
  (c) của đợt TRƯỚC trước khi ghi.
- 36 trường hợp tích lũy (33 số parent-adopted + 1 đề xuất #34 đang chờ + 1 đề xuất #35
  đang chờ + 1 đề xuất #36 mới): 228, 229, 230, 232, 233, 234, 235, 236, 237, 238, 239,
  259, 260, 261, 262, 263, c2d2b185, 7f614cad, c1d8e8b8, 917d0ef6, 4b8f96db, 7d25f2d2,
  fd0e55a1, 7b70952e, e3573788, 73f196fd, 91a1de22, 8ca661ca = 28, 3568b51d = 29,
  d93170b1 = 30, 01f9f23f = 31, fa6949e4 = 32, be881850 = 33 (parent-adopted ở 248),
  22eb6192 = 34 (ĐỀ XUẤT ở 250, CHỜ PARENT), 3e98bcf4 = 35 (ĐỀ XUẤT ở 251, CHỜ PARENT),
  141d2dde = 36 (MỚI ở 252, ĐỀ XUẤT) — 661f01ed KHÔNG được parent tính là trường hợp
  (xem §14 đợt 248).
- Run 264 VẪN KHÔNG phải trường hợp (claimed = dispatch; event dispatched eid 13256
  @claimed+0,066 s TỒN TẠI).
- **Chuỗi liên tiếp 15 → 16** (tại 141d2dde — ĐỀ XUẤT; KHỚP §14.2-249 (c) về neo 13 +
  T7-250 đề xuất 14 + T7-251 đề xuất 15).
- **(c2) GIỮ 11:** 141d2dde cf 10 s KHÔNG phải trường hợp (c2) (ngoài khoảng 5..9 s);
  không có trường hợp (c2) mới đợt này. 11 trường hợp (c2): c2d2b185 −8 s; 917d0ef6 −7 s;
  4b8f96db −8 s; fd0e55a1 −6 s; 7b70952e −9 s; e3573788 −7 s; 73f196fd −5 s;
  3568b51d −8 s; d93170b1 −7 s; fa6949e4 −7 s; be881850 −6 s (KHÔNG ĐỔI so với T7-251).
  KHOẢNG (c2) GIỮ 5..9 s (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự mở rộng —
  fail-closed; 91a1de22 sub-5 VẪN NGOÀI (c2); 01f9f23f sub-5 VẪN NGOÀI (c2);
  141d2dde cf 10 VẪN NGOÀI (c2)).
- Run 572f86ef chưa có claimed-cuối (đang chạy) — KHÔNG phải trường hợp F-218/(c2) lúc
  này; T7-253 kiểm lại khi run kết thúc.

## §10. F-219 — c3b94057 Ở ĐÚNG BIÊN KHÔNG BỊ PRUNE; luật "<" THẮNG; mô hình min GIỮ

- c3b94057 (sched 1796060151) Ở ĐÚNG BIÊN max−604800 (1796664951 − 604.800 = 1796060151,
  CHÍNH XÁC) VA VẪN CÓ HÀNG job_runs (1 hàng, timeout) — KHÔNG BỊ PRUNE (kiểm trực tiếp
  theo cửa sổ 7 ngày lúc ~17:40Z).
- **Luật "<" THẮNG lần này — dàn 25–5 → 26–5 (30 đợt); thắng lần thứ 6 liên tiếp**
  (đợt 247 thắng với eede250a; đợt 248 thắng với 3c2d601b; đợt 249 thắng với 5515853a;
  đợt 250 thắng với cf2d626f; đợt 251 thắng với 56e6314b; đợt 252 thắng với c3b94057).
- **Mô hình "min = max − 604.800" GIỮ đợt này** (span 604.800 s — min hiện tại c3b94057
  1796060151 = max − 604.800, đúng biên; đợt thứ 6 liên tiếp giữ mô hình sau khi VỠ ở
  đợt 246).
- 56e6314b BỊ PRUNE khỏi DB (0 hàng) — rời khỏi cửa sổ (sched 1796049351 < min mới) nên
  prune là đúng lượt; KHÔNG phải test F-219 đợt này (test đợt này là c3b94057 ở đúng
  biên MỚI).
- Thống kê: vcut_runs 56 hàng [1796060151, 1796664951] (was 56 [1796049351, 1796654151];
  −1 ra (56e6314b) + 1 vào (572f86ef), net 0; 141d2dde cập nhật finished/claimed/started);
  heartbeat_runs 224 hàng (was 224; +6 mới − 6 rời khỏi cửa sổ, net 0 — xem §11;
  GROUP BY sched trong cửa sổ mới = 0 hàng trùng; min 1796061050, max 1796664050;
  0 hàng dưới biên mới); dr_runs 17 hàng [1796061600, 1796119200] (was 20; −3 do biên
  cửa sổ dịch, max KHÔNG ĐỔI); scheduler.events 1.354 hàng, min_eid 12.662 (was 12.617,
  +45), max_eid 14.015 (was 13.982, +33); net −12 = −45 prune đầu thấp + 33 mới
  (đọc tươi 17:44Z — gồm 35 event cửa sổ 251 đầy đủ, eids 13978–14012; đọc lại 17:48Z
  max_eid 14.015 — event mới FP-00 đợt 252); terminal_signals 32 hàng (was 32;
  +1 mới = signal 141d2dde @1796664729, −1 prune = signal 56e6314b, net 0;
  max ts 1796664729).

## §11. Slot-lành — cửa sổ 251 ĐẦY ĐỦ: HB 6/6 đúng giờ / DR 0/3 / FP 3/3 — KHÔNG LÀNH

- **HB cửa sổ 251 ĐẦY ĐỦ: 6 run — 6/6 đúng giờ** (finished = sched − 316 s: slot
  14:50:50Z fc044e08, 15:20:50Z 496866e3, 15:50:50Z 3e0a51ea, 16:20:50Z c4b0396a,
  16:50:50Z 757844ee, 17:20:50Z c06b9107) + 0 trễ + 0 mất.
- **DR cửa sổ 251 ĐẦY ĐỦ: 0/3 slot** (15:00/16:00/17:00Z) — chết (DR VẪN TẮT;
  job_runs DR trong cửa sổ = 0 hàng).
- **FP cửa sổ 251 ĐẦY ĐỦ: 3 slot — 3/3 slot đúng giờ** (feed-pulse-21/22/23;
  finished = sched) + 0 trễ + 0 mất. LƯU Ý: FP KHÔNG chạy-trung đợt này — mỗi slot
  chỉ 1 run (FP-21 1a799a41, FP-22 db355ed9, FP-23 f8c04fa9; mỗi slot 1 dispatched +
  1 succeeded) — KHÁC đợt 250 (FP-18 chạy-trung 2 run); slot FP tính 1 lần,
  VẪN đúng giờ.
- **Cửa sổ 251 ĐẦY ĐỦ KHÔNG LÀNH** (HB 6/6 + FP 3/3 + DR 0/3 + KHÔNG outage — DR chết;
  tiền lệ đợt 233/246/248/249/250/251: cùng hồ sơ HB 6/6 + DR 0/3 + FP 3/3, cùng
  KHÔNG LÀNH) — **chuỗi slot-lành 0 → 0 (GIỮ 0)**.
- Lũy kế HB 981 → 987 (6 run mới trong cửa sổ: 6 đúng giờ); DR 482 → 482 (GIỮ — 0 run).
- HB 7 ngày 224 → 224: chuyển +6 mới (6 run HB cửa sổ 251) − 6 rời khỏi cửa sổ
  (6 hàng HB có sched trong [1796050250, 1796060151) — 1796050250/1796052050/1796053850/
  1796055650/1796057450/1796059250; GROUP BY sched 0 trùng; min mới 1796061050,
  max 1796664050).

## §12. Boot #213 (xác minh trực tiếp trên đĩa) + #212 (7.107 s) + #211 (7.250 s)

- **Boot #213: btime 1796664867 = 17:34:27Z 07/12, boot_id
  `8cdb2242-17ec-47a2-befb-2a4d490ff604`** (xác minh trực tiếp: /proc/uptime +
  /proc/sys/kernel/random/boot_id + /proc/stat btime lúc ~17:40Z + kiểm lại 17:52Z;
  uptime −s = 17:34:27Z KHỚP btime nguyên 1796664867; T01-252 xác minh độc lập —
  xem §13). boot_id 8cdb2242 ỔN ĐỊNH từ ~17:40Z đến lúc T7-252 nộp cờ — KHÔNG có
  reboot nào sau #213.
- T7-252 bắt đầu trên boot #213 (không sống qua reboot — reboot #213 xảy ra 17:34:27Z,
  TRƯỚC khi mở đợt 252 1m24s; giống T7-251 bắt đầu trên #211).
- **Boot #212: btime 1796657760 = 15:36:00Z 07/12, boot_id
  `a43f3892-2c12-48d8-ae0f-36e2bac5e82c`** (T56-251 kiểm trực tiếp + T01-251 selfcheck
  độc lập; T7-252 kiểm lại selfcheck trực tiếp — xem §13); sống 7.107 s (1h58m27s);
  chết 17:34:27Z theo reboot #213.
- **Boot #211: btime 1796650510 = 13:35:10Z 07/12, boot_id
  `8b9ff158-f8c7-4146-9949-5870c66e1ce2`** (T7-251 kiểm trực tiếp + T01-251 xác minh
  độc lập); sống 7.250 s (2h00m50s); chết 15:36:00Z theo reboot #212.
- #210 sống 7.426 s; #211 sống 7.250 s (2h00m50s); #212 sống 7.107 s (1h58m27s);
  #213 uptime lúc snapshot xem đầu file appendix. Reboot #211→#212 lần 31 +
  #212→#213 lần 32 — KHÔNG lên kế hoạch (số thứ tự T10-251/T01-252 xác nhận).
- KHÔNG có reboot nào nữa trong lúc T7-252 làm việc (boot_id 8cdb2242 ổn định từ lúc
  bắt đầu 17:40Z đến lúc viết LIMITS).

## §13. Nguồn + provenance (agg-251 BẢN T10 + GAP §178 + T2-251 + cảnh báo điền sẵn)

- **agg-251 BẢN T10 (KHÔNG PHẢI bản parent): 53.434 B / `3b25d89d`, 206 dòng,
  §14.2 TRỐNG HOÀN TOÀN (chỉ có tiêu đề)** — T7 xác minh md5/size trực tiếp lúc đọc;
  T10-251 đóng 17:27Z; r251 = 12/34/34/30; 111–251 = 1.533/4.715/4.205/3.988;
  204–251 = 596/2.787/2.625/2.581; 1–251 = 2.181/10.585/6.971/6.971; (q) T10-251 = 36.
  agg-251 §0.1: 12 luồng + T10 = 13th — KHỚP 13 spawn của worker 38732348 (xem §2);
  P3-251 MẤT (không LIMITS — T10-251 kiểm 3 lần).
- **T7 KHÔNG trích bất kỳ khẳng định nào về "parent" trong file khác** — §14.2-251
  TRỐNG khi T7 đọc; parent đang đóng 251 ở main chat; mọi quyết (a)–(r) thuộc parent
  ở §14.2-252, T7 chỉ đề xuất (c)/(d)/(g)/(p)/(q) theo đúng phạm vi.
- result_summary của run 141d2dde mô tả đúng đợt 251 (xem §2) — T7 chỉ dùng làm
  corroboration, KHÔNG dùng làm nguồn số; khác summary của 3e98bcf4 ở đợt 251 (khẩu
  hiệu SAI "đóng sạch #33 / aggregate 92.412 B / ecaea838" — do cùng tiến trình
  điền sẵn viết; T7-251 đã ghi nhận làm bằng chứng, KHÔNG dùng làm nguồn).
- **GAP §178 (đợt 250) của T01-251 — GAP 1.965.980 B / `265f0e9e` (3.282 dòng, tới §178
  — khớp agg-251 §0.1 + T10-251; T01-252 CHƯA append §179 lúc T7 kiểm; §178 ghi rõ
  nguồn: §14.2-250 bản parent THẬT; KHÔNG có dấu hiệu lật).**
- **T2-251 LIMITS (350 dòng):** (m) #210 = 0 FINAL (đề xuất); (m) #211 = 1 TẠM THỜI,
  CHƯA FINAL (đề xuất) + BÁC nhận "(m) #211 FINAL-eligible" của T7-251 — T7-252
  ÁP DỤNG luật của T2 từ đợt này (xem §7); n (m) có điều kiện 106/123 → 107/124 —
  CHỜ PARENT QUYẾT ở §14.2-251.
- **T56-251 LIMITS §16:** btime #212 1796657760 = 15:36:00Z, boot_id a43f3892 — nguồn
  btime #212 cho (m) #212 (xem §7); T01-251 selfcheck boot-a43f3892 corroboration
  độc lập (btime 1796657760, uptime −s 15:36:00Z — T7 kiểm trực tiếp file).
- **T01-252 ĐÃ có selfcheck:** selfcheck-postboot-252t01-boot-8cdb2242.txt (17:40:58Z)
  KHỚP T7 từng số: btime #213 1796664867 = 17:34:27Z, boot_id
  8cdb2242-17ec-47a2-befb-2a4d490ff604, uptime −s 17:34:27Z — ĐỐI CHIẾU ĐỘC LẬP,
  không đổi file LIMITS.
- **T7 KHÔNG ĐỤNG tới thư mục round251-parent-close/** (parent đang đóng lại đợt 251
  trong đó); KHÔNG viết aggregate-251, KHÔNG viết §14.2-251, KHÔNG viết §14.2-252,
  KHÔNG sửa MEMORY.md / HEARTBEAT.md, KHÔNG tự xưng parent.
- Bàn giao (m)-251 → đợt 252 (GAP §178 + agg-251 T10): (m) #211/#212 → T2-252 quyết
  FINAL (boot #211/#212 ĐÃ CHẾT — xem §7); CA #83 → T7-252 (run 141d2dde vẫn chạy lúc
  đóng 251 — T7-252 PHÁN NGAY vì run đã finished lúc kiểm); POSTBOOT #212 PASS
  (đề xuất T56-251) → parent quyết; survey #213 → T01-252 — KHỚP brief T7-252.
- **Ổn định nền (kiểm trực tiếp trên đĩa):** aggregate-251 ỔN ĐỊNH ở trạng thái T10:
  53.434 B / `3b25d89d`, 206 dòng (§14.2 TRỐNG — khớp brief T7-252; T7 xác minh md5 trực
  tiếp; parent đang đóng lại — T7 KHÔNG viết vào file này). aggregate-250 ỔN ĐỊNH SAU
  KHI ĐÓNG LẠI: 98.104 B / `c99e4373`, 253 dòng (bản parent — khớp (o)-250 + GAP §178;
  T7 xác minh md5 trực tiếp ở đợt 252). GAP ỔN ĐỊNH: 1.965.980 B / `265f0e9e` (§178 mới
  nhất của T01-251 — khớp agg-251 T10; T01-252 CHƯA append §179 lúc T7 kiểm).

## §14. Sự kiện ngoại lệ — đổi worker CÓ event + created_at lần 8 + FP đơn + luật FINAL của T2 + gate

- **ĐỔI WORKER CÓ EVENT (141d2dde):** worker 38732348 → f7c91886 kèm
  requeue/dispatched/reattached eid 13989/90/91 sau reboot #212 + gen ĐỔI
  (1e82a1cb… → 9d974ad6…) — GIỐNG 3e98bcf4 (đổi CÓ event requeue sau reboot #211) và
  22eb6192, KHÁC be881850 (đổi KHÔNG event, gen KHÔNG đổi). Reboot #212 xảy ra GIỮA
  ĐỢT (run đang chạy) nên giải thích được đổi worker + viết lại started/gen. T7 ghi
  nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **created_at của worker sau đổi = claimed-cuối của run — MẪU LẶP LẠI LẦN 8:**
  f29bf0d4 = 1796588415 (661f01ed); 1cef24ca = claimed-cuối (8ca661ca);
  0256e5ba = 1796609397 (d93170b1); ca3a6e14 = 1796619044 (fa6949e4);
  172a1380 = 1796628372 (be881850); 4da69408 = 1796642099 (22eb6192);
  40a69fc6 = 1796652702 (3e98bcf4); f7c91886 = 1796664719 (141d2dde).
  T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **ĐỌC GIỜ BẰNG LỆNH date:** finished 141d2dde 1796664729 = 17:32:09Z; claimed
  1796664719 = 17:31:59Z; started 1796657806 = 15:36:46Z; btime #212 1796657760 =
  15:36:00Z; btime #213 1796664867 = 17:34:27Z; dispatch 572f86ef 1796664951 =
  17:35:51Z (date −u −d @<epoch> kiểm trực tiếp). Mọi mốc giờ trong LIMITS này đều qua
  date −u −d @<epoch>, không tính nhầm (bài học đợt 246/247/248/249/250/251).
- **GHI CHÚ ĐẾM sub-60:** W251 23 run / 199; W252 24 run / 209 (GIỮ +1: 141d2dde cf 10
  vào sub-60) — số lượng +1, tổng +10; đếm thủ công từng cf KHỚP script (xem §4).
  Tổng cf 8.929 → 8.659 (−280 + 10). Chuỗi A 11 → 10 (bớt 56e6314b cf 280).
- **HB 7 NGÀY 224 → 224 (net 0):** +6 mới (6 run HB cửa sổ 251) − 6 rời khỏi cửa sổ
  (6 hàng HB có sched trong [1796050250, 1796060151) — 1796050250/1796052050/1796053850/
  1796055650/1796057450/1796059250; GROUP BY sched 0 trùng; min mới 1796061050,
  max 1796664050). So sánh: T7-251 ghi chuyển 224 → 224 (net 0) — lần này net 0 vì
  đủ 6 hàng rời khỏi cửa sổ.
- **EVENT DISPATCH RUN 252 XUẤT HIỆN NHANH:** lượt đọc đầu ~17:41Z (5–6 phút sau
  dispatch) ĐÃ thấy eid 14011 reconciled @17:35:51.061 + eid 14012 dispatched
  @17:35:51.111; đọc lại ~17:48Z max_eid 14015 (event MỚI FP-00 đợt 252, không phải
  event muộn của cửa sổ 251). Bài học (p)-249 VẪN được áp dụng: T7 đọc lại trước khi
  chốt OUTAGE.
- **ĐỌC LẠI 2 LẦN TRƯỚC KHI CHỐT:** lượt đọc ~17:41Z thấy tới eid 14013; đọc lại
  ~17:48Z max_eid 14015 (FP-00 @17:41:54Z — event MỚI của đợt 252, NẰM NGOÀI cửa sổ
  251); event trong cửa sổ 251 (eid 13978–14012) KHÔNG ĐỔI giữa 2 lần đọc (eid liên
  tục, timestamp đơn điệu).
- **FP KHÔNG CHẠY-TRÙNG Ở ĐỢT 251 (ĐÃ XÁC NHẬN):** mỗi slot FP chỉ 1 run — FP-21
  1a799a41, FP-22 db355ed9, FP-23 f8c04fa9 (mỗi slot 1 dispatched + 1 succeeded) —
  KHÁC đợt 250 (FP-18 chạy-trung 2 run); KHÔNG ảnh hưởng verdict OUTAGE (nằm trong
  cửa sổ, gap vẫn < 1.900 s).
- **TIỀN ĐỀ BRIEF ĐÚNG ĐỢT NÀY:** brief T7-252 ghi đúng §14.2-251 CHƯA CÓ (agg-251
  53.434 B / `3b25d89d`, §14.2 TRỐNG) + boot #213 (btime 1796664867 = 17:34:27Z,
  reboot lần 32) + CA #82 T7-251 PHÁN + OUTAGE 251 của T7-251 — T7 kiểm trên đĩa
  KHỚP cả 4 (agg-251 md5/size/dòng; boot #213 btime/boot_id; CA #82 finished/claimed
  KHÔNG ĐỔI; OUTAGE cửa sổ 250 hồi tố gap max VẪN 1.799,965 s). KHÁC đợt 250 (brief sai
  tiền đề cửa sổ — xem §14 đợt 250).
- **BẤT ĐỒNG T2-251 ĐƯỢC GHI NHẬN VÀ ÁP DỤNG:** T2-251 §1 bác nhận "(m) #211
  FINAL-eligible" của T7-251 (boot còn sống lúc đó) — T7-252 áp dụng luật của T2
  (boot chết mới FINAL-eligible) cho (m) #212/#213 ở §7; (m) #211 bây giờ cũng
  FINAL-eligible vì boot #211 đã chết 15:36:00Z — T2-252 quyết FINAL #211,
  T7 không phán thay T2.
- **APPENDIX TỰ SỬA 1 LỖI SỐ TRƯỚC KHI CHẠY:** S1b-c3b94057-min ghi flag_disp −400,211
  (số tính nhầm — chép nhầm từ 56e6314b đợt 251) — đúng là −0,660 (tính lại bằng python
  trước khi chạy appendix: claimed 1796071055 − (disp 1796060255,660 + 10800) = −0,660).
  Lỗi bị bắt bằng FAIL của script, sửa xong chạy lại 190/190 PASS.
- **Các lần kiểm gate của T7 (8+ marker: repo W1-ACTIVE + repo DECODE-MEASURING + repo
  docs W1-ACTIVE + repo docs DECODE-MEASURING + hidden W1-ACTIVE + hidden
  DECODE-MEASURING + round252-*/W1-ACTIVE + round252-*/DECODE-MEASURING): ~17:40Z–18:00Z
  SẠCH** (lúc bắt đầu + đọc DB + viết appendix chunk 1–5 + viết LIMITS); 0 lần kiểm
  THẤY marker HIỆN; 0 BLOCKED. T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán
  (chuỗi DECODE do parent giữ).
- **W1: 0 cửa quan sát được trong lúc T7 làm việc** (không có cửa W1 nào mở). T7 KHÔNG
  tự ghi chuỗi 0-vi phạm DECODE — parent phán (chuỗi DECODE do parent giữ).
- **KIỂM LẠI SAU KHI CHẠY APPENDIX:** run 572f86ef VẪN running (finished NULL — kiểm lại
  muse.db trước khi nộp cờ); boot VẪN #213 (boot_id 8cdb2242) — không có reboot mới
  trong lúc chờ; T01-252/T2-252 CHƯA nộp LIMITS lúc T7 nộp cờ — đối chiếu đầy đủ đợi
  T2-252 nộp; T2-252 phán FINAL (m) #211/#212, T7 chỉ giao số thô + tính
  FINAL-eligible/RỖNG.
- **ĐỐI CHIẾU T2:** (m) #212 thô của T7 (46,281/46,382/46,450 ms) CHỜ T2-252 quyết FINAL;
  (m) #213 RỖNG của T7 (0 requeue) — boot ĐANG SỐNG nên CHƯA FINAL-eligible;
  (m) #211 của T7-251 (55,548/55,713/55,814 ms) BÂY GIỜ FINAL-eligible (boot #211 đã
  chết) — T2-252 quyết FINAL #211; T2-252 chưa công bố số (m) của mình lúc T7 nộp cờ
  (không có LIMITS T2-252) — đối chiếu đầy đủ đợi T2-252 nộp.
