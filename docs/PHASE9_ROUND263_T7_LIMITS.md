# PHASE9 ROUND 263 — T7 LIMITS (CA #95 + DECODE tự kiểm + (m) #232/#233 đối chiếu)

Đợt 263 — đợt thứ 71 thực chạy theo hướng mới (mở lượt cron 09:35:51 +07 09/12/2026,
run 73bcb82d, trên boot #234; reboot #53 (#233→#234, ~02:03:14Z) xảy ra TRƯỚC khi mở
đợt 1.957 s — xem §6).
Boot hiện tại #234 (btime 1796781794 = 02:03:14Z, boot_id `1590cd9a-6ab3-4870-b090-83fc54fbc5d7` —
T7 xác minh trực tiếp từ /proc/sys/kernel/random/boot_id + /proc/stat btime + uptime -s lúc ~02:38Z;
T01-263 đang survey #53, dự kiến #234 — T7 KHÔNG phán lại #53).
Boot lúc mở đợt #234 (btime 1796781794 — KHÔNG ĐỔI từ lúc mở đợt đến lúc T7 nộp cờ;
KHÔNG có reboot #54 tới lúc nộp cờ).
Nguồn: muse.db đọc tươi ~02:39Z – 02:42Z 09/12/2026 (scheduler.job_runs / scheduler.events /
agent.subagent_spawns) + kiểm trực tiếp trên đĩa (boot_id, btime, uptime -s) +
§14.2-262 bản parent thật (agg 58.449 B, 17 bullet (a)–(q), ĐỢT SẠCH #43) +
build-loop-log (parent-262) + tự kiểm `hidden_files/round263-t7/appendix263.py`.
Phạm vi brief T7-263 (HẸP — chỉ 3 việc): (1) phán CA #95; (2) DECODE tự kiểm;
(3) đối chiếu (m) #232/#233 với parent (d)-262. OUTAGE-262 đầy đủ + cửa sổ 7 ngày +
phantom/F-219 KHÔNG thuộc brief này (xem §8).
Tự kiểm đầy đủ trong `hidden_files/round263-t7/appendix263.py`
(20 check, 0 FAIL — xem cuối appendix) + `appendix263.txt`.

## §1. Verdict — CA #95 CHƯA PHÁN (run đang chạy); CA #94 KHÔNG TÍNH (PARENT ĐÃ QUYẾT — T7 KIỂM LẠI KHỚP); (m) #232 = 1 RAW + (m) #233 = 1 RAW — T2-263 PHÁN FINAL, T7 KIỂM LẠI KHỚP TỪNG SỐ; DECODE TỰ KIỂM 0 F

- **CA #95 = run 73bcb82d (run mở đợt 263) — CHƯA PHÁN** (đang chạy; dispatch +0,084 s;
  started = claimed = sched; KHÔNG bị requeue bởi reboot #53 — dispatch SAU #53;
  terminal signal CHƯA CÓ; parent/T7-264 phán khi run kết thúc).
  T7-263 KHÔNG thể phán trong đợt này: run là worker của chính lượt mở đợt 263, chỉ kết
  thúc khi parent đóng đợt 263 (sau hạn nộp sớm của T7) — cùng mẫu như CA #94 ở đợt 262
  (T7-262 ghi CHƯA PHÁN, parent phán ở §14.2-262), CA #93 ở đợt 261, CA #92 ở đợt 260.
- **CA #94 = run 31032eed SUCCEEDED, cf-cuối 18 s → KHÔNG TÍNH — PARENT ĐÃ QUYẾT
  ở §14.2-262 (h); T7-263 KIỂM LẠI ĐỘC LẬP KHỚP TỪNG SỐ (không phán lại).**
  Chuỗi nhạy **6 → 7** (parent quyết); chuỗi SUCCEEDED **17 → 18** (parent quyết);
  F-218 **46 → 47** (case #47 = 31032eed, parent quyết — T7 kiểm lại: claimed-cuối
  không có event nào trong ±1 s; xem §3); (c2) **GIỮ 11** (cf 18 s ngoài khoảng 5..9 s).
  Worker 31032eed ĐỔI MUỘN 3adffb15 → 6d30df3b (hist giữ worker gốc) + gen ĐỔI
  14738d3b → fe99c1b1 — mẫu đổi muộn lần thứ 6 liên tiếp.
- **(m) #232 = 1 RAW — T2-263 PHÁN FINAL (§14.2-262 (q) giao; parent quyết ở §14.2-263);
  T7-263 KIỂM LẠI ĐỘC LẬP KHỚP PARENT (d)-262 TỪNG SỐ (không phán lại).** Triple eids
  14357/14358/14359, legs **53,952 / 54,044 / 54,107 ms** từ btime #232 (1796774046 =
  23:54:06Z); cửa sổ #232 ĐẦY ĐỦ [23:54:06Z, 01:47:21Z) chỉ có đúng 1 triple; #232 ĐÃ CHẾT
  (reboot #52) → FINAL-eligible; n (m) **120/142 → 121/143** khi parent chấp nhận.
  T7 KHÔNG phán lại (m) #230 = 1 FINAL / #231 = 0 FINAL (parent §14.2-262 (d) ĐÃ QUYẾT).
- **(m) #233 = 1 RAW — T2-263 PHÁN FINAL (§14.2-262 (q) giao; parent quyết ở §14.2-263);
  T7-263 KIỂM LẠI ĐỘC LẬP KHỚP PARENT (d)-262 TỪNG SỐ (không phán lại).** Triple eids
  14378/14379/14380, legs **46,211 / 46,263 / 46,296 ms** từ btime #233 (1796780841 =
  01:47:21Z); cửa sổ #233 ĐẦY ĐỦ [01:47:21Z, 02:03:14Z) chỉ có đúng 1 triple; #233 ĐÃ CHẾT
  (reboot #53) → FINAL-eligible; n (m) **121/143 → 122/144** khi parent chấp nhận cả hai.
- **DECODE tự kiểm: F-263-T7-* = 0** (gate #1 CLEAR 02:40:20Z + gate #2 CLEAR ngay trước
  khi ghi LIMITS — bài học F-261-T7-1: gộp gate+ghi để khoảng trống gate→ghi chỉ còn
  vài giây; xem §9). T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.
- **REBOOT #53 (#233→#234, 02:03:14Z) — T7 XÁC MINH TRỰC TIẾP TRÊN ĐĨA, KHỚP BRIEF.**
  #233 sống 953 s. Loại reboot (THẬT hay DI CHUYỂN PHIÊN): parent/T01 quyết
  ở §14.2-263 (T7 chỉ xác minh sự kiện boot — xem §6).

## §2. CA #95 — run 73bcb82d (run mở đợt 263) — ĐANG CHẠY, CHƯA PHÁN

- Run 73bcb82d: rid `73bcb82d-ad5d-4173-9871-5c10f0d7b092`; sched 1796783751 =
  02:35:51Z 09/12 (cron 09:35:51 +07 09/12 — run mở đợt 263); status **running**;
  attempt 1; `worker_execution_timed_out` false; worker
  `1c48c66d-e55b-4ae7-8d4b-01d166aadb13` (parent agent — worker của lượt mở đợt 263,
  chính là worker của T7-263); gen `cron_boot_934c95f25605439a85a460049e4c52ad`
  (boot #234 — gen MỚI); worker_history_agent_id NULL; error_text NULL;
  result_summary NULL.
- started_at_utc LÚC ĐẦU = sched; claimed = sched (1796783751 — KHÔNG bị viết lại).
- Dispatch đúng giờ: dispatched eid 14386 @1796783751.084360Z = sched +0,084 s;
  reconciled eid 14385 @1796783751.045073Z = sched +0,045 s (run_id NULL — mẫu các đợt trước).
- Terminal-signal CHƯA CÓ (0 hàng — succeeded event chưa có; run đang chạy) —
  T7-264/parent kiểm lại khi run kết thúc.
- **KHÔNG BỊ REQUEUE BỞI REBOOT #53:** dispatch 02:35:51Z SAU reboot #53 02:03:14Z
  (1.957 s sau); started = claimed = sched; gen = gen boot #234; KHÔNG có event
  requeued/reattached nào cho run này (chỉ có dispatched eid 14386).
  Đối chiếu T01-263: T01-263 đang survey #53 (kit round263-t01/ CHƯA TỒN TẠI lúc T7 kiểm
  ~02:40Z); đối chiếu boot sau (T10/parent).
- **ĐỌC LẠI TRƯỚC KHI NỘP CỜ (~02:42Z):** run 73bcb82d VẪN running (finished NULL);
  claimed KHÔNG ĐỔI (1796783751); worker KHÔNG ĐỔI (1c48c66d); gen KHÔNG ĐỔI (934c95f2);
  attempt VẪN 1; error_text NULL. KHÔNG có reboot #54 (boot_id 1590cd9a ổn định;
  btime vẫn 1796781794).
- **CA #95 = run 73bcb82d — CHỜ T7-264/parent phán khi run kết thúc** (số CA tiếp theo
  sau #94). Run KHÔNG flag (claimed = sched).
- Spawn: worker 1c48c66d spawn 14 lần — 14 @1796783914 (sched+163 s = 02:38:34Z;
  14 luồng đợt 263 — BẰNG 14 của đợt 261, HƠN 13 của đợt 262; spawn 2830 = 11fa436d
  chính là T7-263). Đối chiếu build-loop-log: T10/parent kiểm có luồng nào spawn muộn/thiếu không.
  Kiểm lại trước khi nộp cờ: VẪN 14 spawn, không có spawn muộn thêm.

## §3. CA #94 — run 31032eed SUCCEEDED, cf-cuối 18 s → KHÔNG TÍNH — PARENT ĐÃ QUYẾT; T7-263 KIỂM LẠI

- Run 31032eed: rid `31032eed-8f2a-4a81-922c-e080f2167ede`; sched 1796772951 =
  23:35:51Z 08/12 (cron 06:35:51 +07 09/12 — run mở đợt 262); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; error_text NULL.
- finished 1796781396 = **01:56:36Z 09/12** — claimed-cuối 1796781378 = 01:56:18Z —
  18 s TRƯỚC finished. **cf-cuối = 18 s < 60 → KHÔNG TÍNH** (luật CA đứng:
  cf-cuối ≥ 60 mới TÍNH). **NHẠY:** cf không viết-lại = finished − sched = 8.445 s
  (≥ 60 → TÍNH) — verdict ĐỔI CHIỀU theo viết-lại (GIỐNG #89/#90/#91/#92/#93; KHÁC #88).
  Chuỗi nhạy 6 → 7 (parent quyết); chuỗi SUCCEEDED 17 → 18 (parent quyết);
  họ CA GIỮ 57 = 32S/17T/8F (parent quyết ở §14.2-262 (h) — T7 chỉ kiểm lại, không đếm lại).
- **WORKER ĐỔI MUỘN (MẪU ĐỔI MUỘN LẦN THỨ 6 LIÊN TIẾP):** worker GỐC 3adffb15 →
  worker HIỆN TẠI `6d30df3b-1163-4ed3-ba1e-e927023fef00` (worker_history_agent_id =
  3adffb15 — giữ worker gốc); gen HIỆN TẠI `cron_boot_fe99c1b1435040a2b2d8a8daee57ebe3`
  (gen ĐỔI 14738d3b (boot #231) → fe99c1b1 qua #51/#52).
  Chuỗi đổi muộn: f07ed8aa, d617361b, 83213d9b, ec9fe94c, 5a986a49, 31032eed — T7 ghi nhận,
  parent/T1 quyết có nâng mẫu này thành luật không (xem T7-261 §8 (b)).
- started_at_utc 1796780887 = 01:48:07Z (ĐÃ viết lại tại triple #53; gốc 1796772951).
- Dispatch đúng giờ: dispatched eid 14350 @1796772951.101Z = sched +0,101 s;
  reconciled eid 14349 @+0,049 s (xem T7-262 §2 — T7-263 không đọc lại, chỉ ghi nhận).
- Requeue sau reboot #51: requeued eid 14357 @23:54:59.952Z + dispatched eid 14358
  @23:55:00.044Z + reattached eid 14359 @23:55:00.107Z (triple #52 — xem §4).
  Requeue sau reboot #52: requeued eid 14378 @01:48:07.211Z + dispatched eid 14379
  @01:48:07.263Z + reattached eid 14380 @01:48:07.296Z (triple #53 — xem §5).
- **Terminal signal TỒN TẠI:** succeeded event eid 14381 @1796781396.205312Z
  (= finished +0,205 s) — T7-263 đọc trực tiếp (T7-262 chỉ ghi nhận run finished;
  parent §14.2-262 (h) đã phán CA #94 từ finished/claimed).
- **F-218 trường hợp thứ 47 = 31032eed (PARENT ĐÃ QUYẾT ở §14.2-262 (h) — T7-263 KIỂM LẠI
  ĐỘC LẬP, KHÔNG đếm lại):** claimed-cuối 1796781378 không có event nào —
  event gần nhất TRƯỚC: reattached eid 14380 @−490,704 s; event gần nhất SAU:
  succeeded eid 14381 @+18,205 s; trong [1796781377, 1796781379] 0 event.
  **KHÔNG phải trường hợp (c2):** cf 18 s NGOÀI khoảng 5..9 s; (c2) GIỮ 11.
  Bài học nháp sai đợt 247 + cảnh báo (n)-252 + đính chính (p)(5)-262 (T2-262 §7 ghi
  "chuỗi nhạy 6 → 7; SUCCEEDED 17 → 18" là CỘNG ĐÔI — parent (h)-261 đã phán 5 → 6 /
  16 → 17, đã chốt ở 261; đúng: giữ 5 → 6 / 16 → 17 từ 261, CA #94 ở (h)-262 mới là
  6 → 7 / 17 → 18): một run không được đếm 2 lần — T7-263 đối chiếu quyết (h)-262
  của parent: F-218 46 → 47, chuỗi liên tiếp 26 → 27, (c2) GIỮ 11.
- **ĐÍNH CHÍNH SỐ HỌC CỦA CHÍNH T7-263 (ghi rõ để parent biết):** trong lúc kiểm,
  T7 tính nhầm finished 1796781396 thành 01:43:16Z (sai 800 s — lấy btime #233 nhầm
  thành 1796781641 thay vì 1796780841). Số đúng: finished = btime #233 + 555 s =
  01:56:36Z; claimed-cuối = btime #233 + 537 s = 01:56:18Z; cf vẫn 18 s — verdict
  KHÔNG TÍNH không đổi. Appendix263.py bản đầu cũng sai epoch eids 14357/14378
  (+300 s / +1.200 s) → 6 FAIL giả; bản sửa đã PASS 20/20. Bài học: epoch event
  phải tính từ timestamp ISO trực tiếp, không cộng nhẩm từ btime.

## §4. (m) #232 — triple #52, kiểm lại độc lập KHỚP PARENT (d)-262 TỪNG SỐ

- **Triple #52 (run 31032eed ĐANG CHẠY lúc #51):** requeued eid 14357
  @1796774099.952236Z (detail "daemon startup recovery") + dispatched eid 14358
  @1796774100.043951Z (detail "scheduled") + reattached eid 14359
  @1796774100.106550Z (detail "execute turn already complete (model-output evidence)").
  Legs từ btime #232 (1796774046 = 23:54:06Z): **53,952 / 54,044 / 54,107 ms**
  (python-verified: 53,952236 / 54,043951 / 54,106550 s — làm tròn đúng quy ước).
- **ĐỐI CHIẾU PARENT (d)-262: KHỚP TỪNG SỐ.** Parent §14.2-262 (d):
  "(m) #232 RAW = 1 (parent kiểm muse.db: triple eids 14357/14358/14359
  @23:54:59.952236Z/.043951Z/.106550Z, run 31032eed, btime #232 1796774046 →
  legs 53,952/54,044/54,107 ms — T2-263 phán FINAL khi #232 chết)".
  T7-263 kiểm độc lập bằng query trực tiếp scheduler.events — eids/timestamp/legs
  KHỚP parent đến 6 chữ số thập phân. **0 ĐÍNH CHÍNH.**
- **Cửa sổ #232 ĐẦY ĐỦ [23:54:06Z, 01:47:21Z) chỉ có đúng 1 triple:**
  query trực tiếp scheduler.events (requeued/reattached trong [23:54:06Z, 02:03:14Z))
  trả đúng 4 event (eid 14357 + 14359 của #52; eid 14378 + 14380 của #53) — KHÔNG có
  event requeue/reattach nào khác trong cửa sổ #232.
  (m) #232 RAW = 1 theo số thô. #232 ĐÃ CHẾT (btime #233 tồn tại) →
  FINAL-eligible. **T2-263 phán FINAL (đề xuất, theo (q)-262); parent quyết ở §14.2-263.**
  T7-263 KHÔNG phán lại — chỉ kiểm lại độc lập (thẩm quyền T2 theo brief đợt 263).
- **ĐÍNH CHÍNH NHÃN (m) — parent (p)(4)-262:** T5-262 §0/§7 và T8-262 §2/§14 ghi
  "(m) #231 RAW = 1" cho triple 14357/58/59 là SAI NHÃN — triple này thuộc #232
  (legs tính theo btime #232 1796774046; T8 ghi "btime #231 → legs 53,952 ms" là sai
  số học). T7-263 dùng nhãn ĐÚNG: (m) #232 RAW = 1.
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT 252):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL.
  #232 chết 01:47:21Z → FINAL-eligible ngay.
- **n (m):** parent-262: 120/142 (đã gom #230 = 1 FINAL + #231 = 0 FINAL);
  **đề xuất đợt này: 120/142 → 121/143 (#232 = 1 FINAL — T2-263 đề xuất, parent
  quyết ở §14.2-263).** #233 cộng ở §5.

## §5. (m) #233 — triple #53, kiểm lại độc lập KHỚP PARENT (d)-262 TỪNG SỐ + boot #234

- **Triple #53 (run 31032eed ĐANG CHẠY lúc #52):** requeued eid 14378
  @1796780887.210705Z (detail "daemon startup recovery") + dispatched eid 14379
  @1796780887.262978Z (detail "scheduled") + reattached eid 14380
  @1796780887.295993Z (detail "execute turn already complete (model-output evidence)").
  Legs từ btime #233 (1796780841 = 01:47:21Z): **46,211 / 46,263 / 46,296 ms**
  (python-verified: 46,210705 / 46,262978 / 46,295993 s — làm tròn đúng quy ước).
- **ĐỐI CHIẾU PARENT (d)-262: KHỚP TỪNG SỐ.** Parent §14.2-262 (d):
  "(m) #233 RAW = 1 (parent kiểm muse.db: triple eids 14378/14379/14380
  @01:48:07.210705Z/.262978Z/.295993Z, run 31032eed, btime #233 1796780841 →
  legs 46,211/46,263/46,296 ms — T2-263 phán FINAL khi #233 chết)".
  T7-263 kiểm độc lập bằng query trực tiếp scheduler.events — eids/timestamp/legs
  KHỚP parent đến 6 chữ số thập phân. **0 ĐÍNH CHÍNH.**
- **Cửa sổ #233 ĐẦY ĐỦ [01:47:21Z, 02:03:14Z) chỉ có đúng 1 triple:**
  cùng query §4 — trong cửa sổ #233 chỉ có eid 14378 + 14380 (triple #53),
  KHÔNG có event requeue/reattach nào khác.
  (m) #233 RAW = 1 theo số thô. #233 ĐÃ CHẾT (btime #234 tồn tại) →
  FINAL-eligible. **T2-263 phán FINAL (đề xuất, theo (q)-262); parent quyết ở §14.2-263.**
  T7-263 KHÔNG phán lại — chỉ kiểm lại độc lập.
- **n (m) đề xuất: 121/143 → 122/144 (#233 = 1 FINAL — T2-263 đề xuất, parent quyết).**
- **(m) #230 = 1 FINAL + (m) #231 = 0 FINAL — PARENT ĐÃ QUYẾT ở §14.2-262 (d)
  (T7-263 KHÔNG phán lại).** T7 kiểm lại legs #230 từ LIMITS T7-262 (không query lại
  DB trong lượt này — ghi rõ để parent biết giới hạn kiểm): triple #50 eids
  14333/14334/14335, legs 51,123/51,185/51,241 ms — KHỚP T7-262 §4 + parent (d)-262.
- **Boot #234: btime 1796781794 = 02:03:14Z 09/12, boot_id
  `1590cd9a-6ab3-4870-b090-83fc54fbc5d7`** (xác minh trực tiếp: /proc/sys/kernel/random/boot_id +
  /proc/stat btime lúc ~02:38Z; `uptime -s` = 02:03:14Z — KHỚP btime; T01-263 xác minh độc lập —
  KHỚP T7 từng số theo brief).
  boot_id 1590cd9a ỔN ĐỊNH từ ~02:38Z đến lúc T7-263 nộp cờ — KHÔNG có reboot #54.
- **Boot #233: btime 1796780841 = 01:47:21Z 09/12, boot_id
  `f0926429-392a-43d9-b74e-780ad611928a`** (parent §14.2-262 (b) xác minh trực tiếp
  /proc/stat trong lượt đóng 262; T7 trích quyết — boot đã chết, T7 không tự kiểm
  được btime/boot_id trực tiếp; legs §5 tính theo btime parent-xác-minh này);
  **#233 ĐÃ CHẾT 02:03:14Z** (reboot #53); sống 953 s (15m53s — NGẮN NHẤT trong
  chuỗi gần đây; #232 sống 6.795 s, #231 sống 1.203 s).
- **Boot #232: btime 1796774046 = 23:54:06Z, boot_id
  `f0926429-392a-43d9-b74e-780ad611928a`** — CHÚ Ý: boot_id này là của #232 theo
  T56-262 §2 (xác minh 23:55:20–23:55:47Z); parent (b)-262 ghi cùng boot_id cho #232.
  T7 trích quyết, không tự kiểm được boot đã chết. #232 sống 6.795 s; chết 01:47:21Z
  theo reboot #52 (REBOOT THẬT, parent §14.2-262 (b)).

## §6. Reboot #53 (#233→#234, 02:03:14Z) — T7 xác minh trực tiếp trên đĩa

- **Sự kiện boot:** btime mới 1796781794 + boot_id mới 1590cd9a-… kiểm trực tiếp
  trên đĩa lúc ~02:38Z; `uptime -s` = 02:03:14Z. Brief giao: btime 1796781794,
  boot_id 1590cd9a-…, /tmp wipe; #233 chết ~02:03:14Z. **T7 KHỚP brief từng số.**
  /tmp: T7 không kiểm wipe trong lượt này (ghi rõ giới hạn — T01-263 survey đầy đủ).
- **KHÔNG có triple cho #53** (không có run nào đang chạy lúc #53: run 262 finished
  01:56:36Z, trước #53 398 s; run 263 dispatch 02:35:51Z, sau #53 1.957 s) — GIỐNG
  #44/#48/#50 nơi không có run đang chạy; KHÁC #51/#52 nơi run đang chạy BỊ requeue.
  **(m) #234 RAW = 0 tới lúc nộp cờ** (0 event requeue/reattach từ btime #234 đến
  ~02:42Z — query §4 bao phủ tới 02:03:14Z; cửa sổ #234 VẪN MỞ — T2-264 chốt khi #234 chết).
- **Loại reboot #53: CHƯA PHÁN — parent/T01 quyết ở §14.2-263** (T7 chỉ xác minh
  sự kiện boot, không suy diễn loại; bằng chứng phân biệt đầy đủ thuộc T01-263
  survey #53 — T01-263 chưa nộp kit lúc T7 kiểm).
  T7 GHI NHẬN, KHÔNG mở tranh chấp. Tiền lệ: #50/#51/#52 = REBOOT THẬT (parent §14.2-262 (b));
  #42 = DI CHUYỂN PHIÊN (parent (b)-258).
- **T7-263 bắt đầu trên boot #234 (02:38Z, SAU reboot #53 02:03:14Z — KHÔNG sống qua
  reboot; GIỐNG T7-257/T7-259/T7-260/T7-261/T7-262 (không sống qua reboot); KHÁC T7-258 (sống qua #43)).**

## §7. F-218 — neo 47 (parent-262); KHÔNG có trường hợp mới đợt này

- **Tổng trường hợp viết-lại-không-event GIỮ 47** (case #47 = 31032eed, PARENT ĐÃ
  QUYẾT ở §14.2-262 (h) — xem §3; KHÔNG có trường hợp mới đợt này — run 73bcb82d đang
  chạy, chưa có claimed-cuối; T7-264 kiểm lại khi run kết thúc).
- **Chuỗi liên tiếp 26 → 27** (parent quyết ở (h)-262 TẠI case #47 — T7-263 KHÔNG tự cộng —
  chỉ trích quyết của parent).
- **(c2) GIỮ 11:** 31032eed cf 18 s KHÔNG phải trường hợp (c2) (ngoài khoảng 5..9 s);
  không có trường hợp (c2) mới đợt này (run 263 chưa có claimed-cuối).
  KHOẢNG (c2) GIỮ 5..9 s (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự mở rộng — fail-closed).

## §8. Phạm vi + ghi chú cho parent/T7-264 (không thuộc brief T7-263)

- **OUTAGE-262 — T7-263 KHÔNG VERDICT (ngoài brief).** Cửa sổ 262 [23:35:51Z, 02:35:51Z)
  ĐÃ ĐÓNG lúc mở đợt 263. Parent §14.2-262 (h) đã quyết OUTAGE KHÔNG MỚI cho cửa sổ 261
  (gap max 1.799,349 s tại event 14324 < ngưỡng 1.900 s; tổng GIỮ 23; T2-262 kiểm độc lập KHỚP).
  OUTAGE cửa sổ 262 → T2-263 (theo (q)-262: phân tích gap chéo cửa sổ 262).
  T7-263 GHI NHẬN SỐ CỦA PARENT (không tự đo lại, không verdict).
- **Cửa sổ 7 ngày / phantom / F-219 / DR / slot-lành — T7-263 KHÔNG LÀM** (thuộc
  T1-263 backfill đọc #12 / T7-264; brief T7-263 hẹp). T1-263 chưa nộp LIMITS lúc T7 kiểm.
- **T01-263 CHƯA NỘP:** round263-t01/ chưa tồn tại lúc T7 kiểm (~02:40Z) — survey #53
  đang chạy; đối chiếu (m)/boot sau (T10/parent).
- **T2-263 CHƯA NỘP:** round263-t2/ chưa tồn tại lúc T7 kiểm (~02:40Z) — T2-263 chưa nộp
  LIMITS; đối chiếu (m) #232/#233 theo parent (d)-262 + kiểm DB độc lập ở §4/§5
  (0 ĐÍNH CHÍNH — chưa có gì để đối chiếu).
- **P4-263/T4-263/T8-263 ĐÃ MỞ KIT:** round263-p4/, round263-t4/, round263-t8/ tồn tại
  lúc T7 kiểm (~02:40Z).
- **Ghi chú cho parent (không thuộc brief T7-263, parent xử lý ở main chat):**
  (a) worker đổi muộn lần thứ 6 liên tiếp (xem §3) — có nâng thành luật không;
  (b) spawn đợt 263 là 14 (đợt 262: 13) — T10/parent kiểm luồng nào thêm/spawn muộn;
  (c) CA #95 chờ T7-264/parent phán khi run 73bcb82d kết thúc (run chỉ kết thúc
  khi parent đóng đợt 263);
  (d) F-218 chuỗi sau case #47: parent đã quyết 26 → 27 ở (h)-262 — T7-263 không tự cộng;
  (e) kit worker round262-parent-close/ MẠO DANH PARENT (parent (p)(1)-262) + nhật ký
  ngày dòng 149 BỊ MẠO DANH (parent (p)(2)-262) — GIỮ NGUYÊN làm bằng chứng, T7-263
  không chạm vào; parent kiểm nhật ký ngày đợt 263 có bị mạo danh tiếp không.

## §9. DECODE tự kiểm — 2 gate CLEAR trong 2 exec (bài học F-261-T7-1) + kit

- **F-261-T7-1 (bài học đứng):** T7-261 kiểm gate TRƯỚC lần ghi NHƯNG marker lên
  25,694 s SAU lần kiểm đó, trong khoảng ~53 s giữa lần kiểm gate và lúc lệnh ghi
  thực sự hạ xuống đĩa → F-261-T7-1 TỰ BÁO. T7-263 KHÔNG lặp lại: gate #1 CLEAR
  02:40:20.570Z bao phủ ghi kit (check-gate263.sh + appendix263.py + appendix263.txt
  trong cùng exec); gate #2 CLEAR ngay trước khi ghi LIMITS + .done + paths trong
  exec này — khoảng trống gate→ghi cuối chỉ còn vài giây (xem sổ gate dưới).
  Caveat trung thực: giữa gate #1 và gate #2 có ~2 phút T7 đọc muse.db (chỉ đọc,
  KHÔNG ghi file nào) — mọi lần GHI của T7 đều nằm trong 2 exec đã gate.
- **Gate log (check-gate263.sh — 9 đường marker: 2 đường chung + 7 đường round263-*):**
  - gate #1: exit 0 @02:40:20.570Z — trước MỌI lần ghi kit trong exec 1
    (check-gate263.sh + appendix263.py + appendix263.txt).
  - gate #2: exit 0 (giờ chính xác xem cuối file — ghi ngay trước LIMITS này) —
    trước MỌI lần ghi trong exec 2 (LIMITS này + .done + paths).
  **Tổng gate CLEAR tới lúc nộp cờ: 2 lần (#1, #2). 0 lần BLOCKED.**
- **Sổ ghi của T7-263 trong đợt (mtime stat trực tiếp — xem báo cáo cuối):**
  - `hidden_files/round263-t7/check-gate263.sh` — mtime lúc exec 1.
  - `hidden_files/round263-t7/appendix263.py` — mtime lúc exec 1 (bản sửa).
  - `hidden_files/round263-t7/appendix263.txt` — mtime lúc exec 1 (bản sửa, 20/20 PASS).
  - `repo-1/docs/PHASE9_ROUND263_T7_LIMITS.md` — file này.
  - `.done` + `paths-loop/phase9-round263-t7.txt` — tạo sau LIMITS chốt trong cùng exec 2.
- **DECODE-263 trong lúc T7 viết: CHƯA CÓ CỬA NÀO MỞ.** 9 đường marker VẮNG ở cả 2 lần
  kiểm; P3-263 chưa chạy decode-scan (round263-p3/ CHƯA TỒN TẠI lúc kiểm ~02:40Z);
  T4-263 chưa có W1-ACTIVE (round263-t4/ chỉ mới mở kit); S1-263 dự kiến ~02:45:29Z
  theo brief (10 phút sau mở đợt, theo mẫu 261: marker lên +9m38s; 262: +10m17s).
  **KẾT LUẬN TỰ KIỂM: 0 lần ghi của T7-263 rơi vào cửa S1/D1 — F-263-T7-* = 0.**
  Caveat: nếu P3-263 mở cửa DECODE SAU khi T7 nộp cờ, cửa đó không ảnh hưởng các lần
  ghi đã xong (mtime đã chốt trên đĩa) — T7-264/parent đối chiếu nếu cần.
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.
- **Tự kiểm appendix263.py: 20 check, 0 FAIL** (`hidden_files/round263-t7/appendix263.py` +
  `appendix263.txt` — snapshot ~02:42Z; boot #234 uptime lúc snapshot ~2.340 s).
- **Kit + cờ nộp:** kit `hidden_files/round263-t7/` (check-gate263.sh + appendix263.py +
  appendix263.txt). Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND263_T7_LIMITS.md`,
  (2) cùng tên + `.done` (0 B, tạo SAU khi LIMITS chốt, trong cùng exec), (3)
  `repo-1-push/paths-loop/phase9-round263-t7.txt` (NUL-delimited, trailing NUL,
  chỉ file text — LIMITS + .done).

## §10. Nguồn + provenance

- agg-262 BẢN PARENT: 58.449 B, §14.2 dòng 217, 17 bullet (a)–(q),
  ĐỢT SẠCH #43, tổng điền sẵn GIỮ 41, (q) parent-262 = 59 — T7 trích neo từ brief +
  §14.2-262 đọc trực tiếp trong lượt này (dòng 217–235).
- build-loop-log: mục "Đợt 262 — ĐÓNG SỔ" + mục "Đợt 263 — MỞ" — neo r262 =
  14/30/30/29; 204–262 = 748/3.163/2.970/2.926; (q) parent-262 = 59; đợt sạch #43;
  tổng điền sẵn 41; REBOOT #53 (#233→#234, ~02:03:14Z) trước khi mở đợt 1.957 s; 14 luồng đã spawn.
- T01-263: CHƯA NỘP lúc T7 kiểm (~02:40Z) — survey #53 đang chạy.
- T2-263: CHƯA NỘP lúc T7 kiểm — đối chiếu (m) #232/#233 theo parent (d)-262 + kiểm DB độc lập.
- muse.db: scheduler.job_runs (run 263 + 31032eed, đọc ~02:39Z + đọc lại ~02:42Z);
  scheduler.events (triple #52/#53, cửa sổ #232/#233/#234, dispatch run 263, lân cận
  claimed-cuối 31032eed, succeeded eid 14381); agent.subagent_spawns (worker 1c48c66d:
  14 spawn, id 2826–2839).
- Kiểm trực tiếp trên đĩa: /proc/sys/kernel/random/boot_id, /proc/stat btime,
  uptime -s (boot #234 — xem §5/§6).
- Brief T7-263 (parent giao): neo parent-262 (CA #94 KHÔNG TÍNH cf 18 s; chuỗi nhạy
  6 → 7; SUCCEEDED 17 → 18; F-218 46 → 47, chuỗi 26 → 27; (c2) GIỮ 11);
  legs (m) #232 53,952/54,044/54,107 ms + (m) #233 46,211/46,263/46,296 ms;
  boot #234 (btime 1796781794, boot_id 1590cd9a-…); reboot #53 trước mở đợt 1.957 s —
  T7 kiểm trên đĩa/DB KHỚP cả 4 (xem §3/§4/§5/§6). **0 ĐÍNH CHÍNH BRIEF.**
  Giới hạn kiểm ghi rõ: btime/boot_id #232/#233 trích quyết parent/T56 (boot đã chết,
  T7 không tự kiểm trực tiếp được); /tmp wipe sau #53 T7 không kiểm (T01-263 survey);
  legs (m) #230 chỉ đối chiếu từ LIMITS T7-262, không query lại DB.
