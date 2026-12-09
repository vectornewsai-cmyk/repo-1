# PHASE9 ROUND 261 — T7 LIMITS (CA #93 + DECODE tự kiểm + (m) #228 đối chiếu)

Đợt 261 — đợt thứ 69 thực chạy theo hướng mới (mở lượt cron 03:35:51 +07 09/12/2026,
run 5a986a49, trên boot #229; reboot #48 (#228→#229, ~20:33:44Z) xảy ra TRƯỚC khi mở
đợt 2m07s — xem §6).
Boot hiện tại #229 (btime 1796762024 = 20:33:44Z, boot_id `4ec0d965-0f3a-4310-a08e-741e07b49a77` —
T7 xác minh trực tiếp từ /proc/sys/kernel/random/boot_id + /proc/stat btime + journalctl
--list-boots idx 0 + /proc/1 + uptime -s lúc ~20:42Z; T01-261 selfcheck 20:41:07Z +
T2-261 verify log 20:39–20:43Z xác minh độc lập, KHỚP T7).
Boot lúc mở đợt #229 (btime 1796762024 — KHÔNG ĐỔI từ lúc mở đợt đến lúc T7 đọc lại
~20:44Z; KHÔNG có reboot #49 tới lúc nộp cờ).
Nguồn: muse.db đọc tươi ~20:41Z – 20:44Z 08/12/2026 (job_runs / scheduler.events /
terminal_signals / subagent_spawns) + đọc lại run 261 ~20:44Z (bài học (p)-249) +
kiểm trực tiếp trên đĩa (boot_id, btime, journal, /proc/1) + T2-261 LIMITS +
m228-verify261.log + T01-261 selfcheck + T1-261 LIMITS + build-loop-log (parent-260, T10-260).
Phạm vi brief T7-261 (HẸP — chỉ 3 việc): (1) phán CA #93; (2) DECODE tự kiểm;
(3) đối chiếu (m) #228 với T2-261. OUTAGE-260 đầy đủ + cửa sổ 7 ngày + phantom/F-219
KHÔNG thuộc brief này (xem §8).
Tự kiểm đầy đủ trong `hidden_files/round261-t7/appendix261.py`
(54 check, 0 FAIL — xem cuối appendix) + `appendix261.txt`.

## §1. Verdict — CA #93 CHƯA PHÁN (run đang chạy); CA #92 KHÔNG TÍNH (PARENT ĐÃ QUYẾT — T7 KIỂM LẠI KHỚP); (m) #228 = 1 — T2-261 ĐỀ XUẤT FINAL, T7 KIỂM LẠI KHỚP TỪNG SỐ; DECODE TỰ KIỂM 0 F

- **CA #93 = run 5a986a49 (run mở đợt 261) — CHƯA PHÁN** (đang chạy; dispatch +0,094 s;
  started = claimed = sched; KHÔNG bị requeue bởi reboot #48 — dispatch SAU #48;
  terminal signal CHƯA CÓ; parent/T7-262 phán khi run kết thúc).
  T7-261 KHÔNG thể phán trong đợt này: run là worker của chính lượt mở đợt 261, chỉ kết
  thúc khi parent đóng đợt 261 (sau hạn nộp sớm của T7) — cùng mẫu như CA #92 ở đợt 260
  (T7-260 ghi CHƯA PHÁN, parent phán ở §14.2-260), CA #90 ở đợt 258, CA #91 ở đợt 259.
- **CA #92 = run ec9fe94c SUCCEEDED, cf-cuối 23 s → KHÔNG TÍNH — PARENT ĐÃ QUYẾT
  ở §14.2-260; T7-261 KIỂM LẠI ĐỘC LẬP KHỚP TỪNG SỐ (không phán lại).**
  Chuỗi nhạy **4 → 5** (parent quyết); chuỗi SUCCEEDED **15 → 16** (parent quyết);
  F-218 **44 → 45** (case #45 = ec9fe94c, parent quyết — T7 kiểm lại: claimed-cuối
  không có event nào trong ±1 s; xem §3); (c2) **GIỮ 11** (cf 23 s ngoài khoảng 5..9 s).
  Worker ec9fe94c ĐỔI MUỘN 366abaa6 → 7baada6f (hist giữ worker gốc) + gen ĐỔI
  39483e7a → 693f4f0a — ĐÚNG mẫu đổi muộn 3 lần gần nhất mà T7-260 §14c dự đoán.
- **(m) #228 = 1 — T2-261 ĐỀ XUẤT FINAL (§1 LIMITS T2-261); T7-261 KIỂM LẠI ĐỘC LẬP
  KHỚP TỪNG SỐ (không phán lại).** Triple eids 14309/14310/14311, legs **45,992 /
  46,077 / 46,120 ms** từ btime #228 (1796759122 = 19:45:22Z); cửa sổ #228 ĐẦY ĐỦ
  [19:45:22Z, 20:33:44Z) chỉ có đúng 1 triple; #228 ĐÃ CHẾT (reboot #48) →
  FINAL-eligible; n (m) **118/138 → 119/139** khi parent chấp nhận.
  T7 KHÔNG phán lại (m) #227 = 1 FINAL (parent §14.2-260 ĐÃ QUYẾT) — chỉ kiểm lại
  legs 46,891/46,975/47,049 ms, KHỚP T2-261/T7-260.
- **(m) #229 RAW = 0** (không có triple cho reboot #48 — không có run nào đang chạy
  lúc #48; T2-261 kiểm độc lập bằng query mạnh hơn, KHỚP T7 — xem §5).
- **DECODE tự kiểm: F-261-T7-* = 0** (gate trước MỖI lần ghi — 7 lần CLEAR, xem §9;
  KHÔNG có cửa S1/D1 nào mở trong lúc T7 viết; P3-261 chưa chạy decode-scan —
  chỉ có script, chưa có marker/log DECODE; xem §9).
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.
- **REBOOT #48 (#228→#229, 20:33:44Z) — T7 XÁC MINH TRỰC TIẾP TRÊN ĐĨA, KHỚP PARENT.**
  #228 sống 2.902 s. Loại reboot (THẬT hay DI CHUYỂN PHIÊN): parent/T01 quyết
  ở §14.2-261 (T7 chỉ xác minh sự kiện boot — xem §6).

## §2. CA #93 — run 5a986a49 (run mở đợt 261) — ĐANG CHẠY, CHƯA PHÁN

- Run 5a986a49: rid `5a986a49-868b-4017-8ac6-a6fffdc47854`; sched 1796762151 =
  20:35:51Z 08/12 (cron 03:35:51 +07 09/12 — run mở đợt 261); status **running**;
  attempt 1; `worker_execution_timed_out` false; worker
  `aaa91159-902b-4698-81d7-f050b5f918fc` (parent agent — worker của lượt mở đợt 261,
  chính là worker của T7-261); gen `cron_boot_15a884300e0e439d8da333f42375ac19`
  (boot #229 — gen MỚI).
- started_at_utc LÚC ĐẦU = sched; claimed = sched (1796762151 — KHÔNG bị viết lại;
  KHÁC ec9fe94c lúc đọc đầu claimed = sched + 1 s ở đợt 259 — xem T7-260 §3).
- Dispatch đúng giờ: dispatched eid 14317 @1796762151.094 = sched +0,094 s;
  reconciled eid 14316 @1796762151.038 = sched +0,038 s (run_id NULL — mẫu các đợt trước).
- Terminal-signal CHƯA CÓ (0 hàng — đọc ~20:42Z), result_summary NULL (run đang chạy) —
  T7-262/parent kiểm lại khi run kết thúc.
- **KHÔNG BỊ REQUEUE BỞI REBOOT #48:** dispatch 20:35:51Z SAU reboot #48 20:33:44Z
  (2m07s sau); started = claimed = sched; gen = gen boot #229; KHÔNG có event
  requeued/reattached nào cho run này (chỉ có dispatched eid 14317).
  Đối chiếu T01-261: T01 selfcheck 20:41:07Z xác nhận boot #229 (btime 1796762024) —
  KHỚP T7 (xem §10).
- **ĐỌC LẠI TRƯỚC KHI NỘP CỜ (~20:44Z):** run 5a986a49 VẪN running (finished NULL);
  claimed KHÔNG ĐỔI (1796762151); worker KHÔNG ĐỔI (aaa91159); gen KHÔNG ĐỔI (15a88430);
  attempt VẪN 1; error_text NULL. KHÔNG có reboot #49 (boot_id 4ec0d965 ổn định;
  btime vẫn 1796762024).
- **CA #93 = run 5a986a49 — CHỜ T7-262/parent phán khi run kết thúc** (số CA tiếp theo
  sau #92). Run KHÔNG flag (claimed = sched).
- Spawn: worker aaa91159 spawn 14 lần — 14 @1796762340/1796762341 (sched+189/+190 s;
  14 luồng đợt 261 — đối chiếu build-loop-log: đã spawn đủ 14 luồng P1/P2/P3/P4/T01/
  T1/T2/T4/T5/T56/T7/T8/T9/T10; spawn 2800 = e9d4a9a2 chính là T7-261).
  Kiểm lại trước khi nộp cờ: VẪN 14 spawn, không có spawn muộn thêm.

## §3. CA #92 — run ec9fe94c SUCCEEDED, cf-cuối 23 s → KHÔNG TÍNH — PARENT ĐÃ QUYẾT; T7-261 KIỂM LẠI

- Run ec9fe94c: rid `ec9fe94c-3f65-4eb6-8a36-098cd57d456b`; sched 1796751351 =
  17:35:51Z 08/12 (cron 00:35:51 +07 09/12 — run mở đợt 260); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; error_text NULL.
- finished 1796759840 = **19:57:20Z 08/12** — claimed-cuối 1796759817 = 19:56:57Z —
  23 s TRƯỚC finished. **cf-cuối = 23 s < 60 → KHÔNG TÍNH** (luật CA đứng:
  cf-cuối ≥ 60 mới TÍNH). **NHẠY:** cf không viết-lại = finished − sched = 8.489 s
  (≥ 60 → TÍNH) — verdict ĐỔI CHIỀU theo viết-lại (GIỐNG #89/#90/#91; KHÁC #88).
  Chuỗi nhạy 4 → 5 (parent quyết); chuỗi SUCCEEDED 15 → 16 (parent quyết);
  họ CA 57 = 32S/17T/8F GIỮ (parent quyết ở §14.2-260 — T7 chỉ kiểm lại, không đếm lại).
- **WORKER ĐỔI MUỘN (ĐÚNG DỰ ĐOÁN T7-260 §14c):** worker GỐC 366abaa6 →
  worker HIỆN TẠI `7baada6f-92f1-4210-965f-95bd687e3305` (worker_history_agent_id =
  366abaa6 — giữ worker gốc); gen HIỆN TẠI `cron_boot_693f4f0a42fb4295a9ea27380073ae74`
  (boot #228 — gen ĐỔI 39483e7a → c063ca9c → 693f4f0a qua #46/#47).
  T7-260 §14c dự đoán "worker đổi + claimed viết lại ở claimed-cuối (mẫu đổi muộn
  3 lần gần nhất)" — ĐÚNG: worker đổi + claimed viết lại (sched → 1796759817).
- started_at_utc 1796759168 = 19:46:08Z (ĐÃ viết lại tại triple #47; gốc 1796751351).
- Dispatch đúng giờ: dispatched eid 14281 @1796751351.108 = sched +0,108 s;
  reconciled eid 14280 @+0,073 s (xem T7-260 §2 — T7-261 không đọc lại, chỉ ghi nhận).
- Requeue sau reboot #46: requeued eid 14288 @17:53:44.891Z + dispatched eid 14289
  @17:53:44.975Z + reattached eid 14290 @17:53:45.049Z (triple #46 — xem §4).
  Requeue sau reboot #47: requeued eid 14309 @19:46:07.992Z + dispatched eid 14310
  @19:46:08.077Z + reattached eid 14311 @19:46:08.120Z (triple #47 — xem §4).
  KHÔNG có requeue nào sau reboot #48 (run finished 19:57:20Z, TRƯỚC #48 20:33:44Z).
- **Terminal signal TỒN TẠI** (T7-261 không đọc nội dung signal — chỉ ghi nhận run
  finished; parent §14.2-260 đã phán CA #92 từ finished/claimed).
  Succeeded event eid 14312 @1796759840.763Z (= finished +0,763 s).
- **F-218 trường hợp thứ 45 = ec9fe94c (PARENT ĐÃ QUYẾT ở §14.2-260 — T7-261 KIỂM LẠI
  ĐỘC LẬP, KHÔNG đếm lại):** claimed-cuối 1796759817 không có event nào —
  event gần nhất TRƯỚC: reattached eid 14311 @−648,880 s; event gần nhất SAU:
  succeeded eid 14312 @+23,763 s; trong [1796759800, 1796759841] chỉ có eid 14312.
  **KHÔNG phải trường hợp (c2):** cf 23 s NGOÀI khoảng 5..9 s; (c2) GIỮ 11.
  Bài học nháp sai đợt 247 + cảnh báo (n)-252: một run không được đếm 2 lần — T7-261
  đối chiếu quyết (h)-260 của parent: F-218 44 → 45, (c2) GIỮ 11.

## §4. (m) #228 — triple #47, kiểm lại độc lập KHỚP T2-261/T10-260 TỪNG SỐ

- **Triple #47 (run ec9fe94c ĐANG CHẠY lúc #47):** requeued eid 14309
  @1796759167.992Z (detail "daemon startup recovery") + dispatched eid 14310
  @1796759168.077Z (detail "scheduled") + reattached eid 14311 @1796759168.120Z
  (detail "execute turn already complete (model-output evidence)").
  Legs từ btime #228 (1796759122 = 19:45:22Z): **45,992 / 46,077 / 46,120 ms**
  (python-verified: 45,991705 / 46,076769 / 46,119684 s — làm tròn đúng quy ước).
- **ĐỐI CHIẾU T2-261: KHỚP TỪNG SỐ.** T2-261 LIMITS §1 (19.891 B, 20:44:16Z):
  "(m) #228 = 1 — FINAL (ĐỀ XUẤT)"; legs 45,992/46,077/46,120 ms;
  "#228 chết 20:33:44Z → FINAL-eligible"; "n (m) 118/138 → 119/139 nếu parent
  chấp nhận". T2-261 m228-verify261.log (20:39–20:43Z): eids/timestamp/legs
  KHỚP T7 đến 6 chữ số thập phân. T10-260 (build-loop-log): triple eids
  14309/14310/14311 legs 45,992/46,077/46,120 ms — KHỚP T7. **0 ĐÍNH CHÍNH.**
- **Cửa sổ #228 ĐẦY ĐỦ [19:45:22Z, 20:33:44Z) chỉ có đúng 1 triple:**
  query trực tiếp scheduler.events (requeued/reattached trong cửa sổ) trả đúng
  2 event (eid 14309 + 14311) — KHÔNG có event requeue/reattach nào khác.
  (m) #228 RAW = 1 theo số thô. #228 ĐÃ CHẾT (btime #229 tồn tại) →
  FINAL-eligible. **T2-261 phán FINAL (đề xuất); parent quyết ở §14.2-261.**
  T7-261 KHÔNG phán lại — chỉ kiểm lại độc lập (thẩm quyền T2 theo brief đợt 261).
- **(m) #227 = 1 FINAL — PARENT ĐÃ QUYẾT ở §14.2-260 (T7-261 KHÔNG phán lại).**
  T7 kiểm lại legs: triple #46 eids 14288/14289/14290 @17:53:44.891/17:53:44.975/
  17:53:45.049Z; legs từ btime #227 (1796752378): **46,891 / 46,975 / 47,049 ms** —
  KHỚP T7-260 §14b + T5-260 §8 + T2-261 verify log TỪNG SỐ.
  ĐÍNH CHÍNH BRIEF (giống mẫu T7-260 §7): brief T7-261 giao "đối chiếu (m) #228
  với T2-261" — ĐÚNG thẩm quyền; (m) #227 là quyết của parent, T2-261 KHÔNG
  phán lại (parent §14.2-260 ghi rõ "T2-261 KHÔNG phán lại"). T7-261 không lặp
  lại lỗi gán quyền (tiền lệ sai T7-258 §7, parent (p)(9)-258 đã đính chính).
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT 252):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL.
  #228 chết 20:33:44Z → FINAL-eligible ngay.
- **n (m):** parent-260: 116/136 → 118/138 (#226 = 1 FINAL + #227 = 1 FINAL);
  **đề xuất đợt này: 118/138 → 119/139 (#228 = 1 FINAL — T2-261 đề xuất, parent
  quyết ở §14.2-261).** #229 không cộng (RAW = 0 — xem §5).

## §5. (m) #229 RAW = 0 + boot #229 (xác minh trực tiếp trên đĩa)

- **(m) #229 RAW = 0:** requeue/reattach trong [btime #229, 1796762700): **0 hàng**
  (query trực tiếp ~20:42Z). KHÔNG có triple cho reboot #48 — không có run nào
  đang chạy lúc #48 (ec9fe94c finished 19:57:20Z, trước #48 2.236 s; run 261
  dispatch 20:35:51Z, sau #48 2m07s). Cửa sổ #229 VẪN MỞ — T2-262 chốt khi #229 chết.
  **ĐỐI CHIẾU T2-261: KHỚP.** T2-261 verify log kiểm bằng query mạnh hơn:
  "0 run có started_at_utc < 1796762024 AND (finished NULL OR finished >
  1796762024)"; events [20:33:44Z, 20:42:36Z): 14316 reconciled + 14317 dispatched
  (run 261) + 14318/14319/14320 (run ngắn 1faaead0 @20:41:54Z); 0 requeued/reattached.
- **Boot #229: btime 1796762024 = 20:33:44Z 08/12, boot_id
  `4ec0d965-0f3a-4310-a08e-741e07b49a77`** (xác minh trực tiếp: /proc/sys/kernel/random/boot_id +
  /proc/stat btime lúc ~20:42Z; journalctl --list-boots idx 0 = 4ec0d965, first entry 20:34:07Z,
  last entry 20:41:23Z — journal CHỈ CÒN boot hiện tại, đã reset; `uptime -s` = 20:33:44Z —
  KHỚP btime; /proc/1 mtime 20:34:06.934Z — PID 1 start ~23 s sau btime, KHỚP parent
  "PID 1 start 20:34:06Z"; T01-261 selfcheck 20:41:07Z + T2-261 verify log 20:39–20:43Z
  xác minh độc lập — KHỚP T7 từng số).
  boot_id 4ec0d965 ỔN ĐỊNH từ ~20:39Z đến lúc T7-261 nộp cờ — KHÔNG có reboot #49.
- **Boot #228: btime 1796759122 = 19:45:22Z 08/12, boot_id
  `c2287f10-…`** (T10-260 xác minh trực tiếp + parent §14.2-260; T7 trích quyết,
  không tự kiểm được boot đã chết); **#228 ĐÃ CHẾT 20:33:44Z** (reboot #48);
  sống 2.902 s (48m22s — NGẮN NHẤT trong chuỗi gần đây; #227 sống 6.744 s, #226 sống 7.236 s).
- **Boot #227: btime 1796752378 = 17:52:58Z, boot_id
  `a4ea1cdc-f647-47fb-9516-efc94bb9c6fc`** (T7-260 kiểm trực tiếp + parent xác minh);
  sống 6.744 s; chết 19:45:22Z theo reboot #47 (REBOOT THẬT, parent §14.2-260).

## §6. Reboot #48 (#228→#229, 20:33:44Z) — T7 xác minh trực tiếp trên đĩa

- **Sự kiện boot:** btime mới 1796762024 + boot_id mới 4ec0d965-… kiểm trực tiếp
  trên đĩa lúc ~20:42Z; journalctl --list-boots idx 0 = 4ec0d965, first entry 20:34:07Z;
  /proc/1 start 20:34:06.934Z; `uptime -s` = 20:33:44Z. Parent kiểm trực tiếp
  (build-loop-log, lượt mở đợt 261): btime 1796762024, boot_id 4ec0d965-…,
  PID 1 start 20:34:06Z, journal chỉ #229, wtmp begins 20:34:07Z; #228 sống 2.902 s;
  /tmp wipe. **T7 KHỚP parent từng số.**
- **KHÔNG có triple cho #48** (xem §5 — không có run đang chạy lúc #48) — KHÁC #45/#46/#47
  nơi run đang chạy BỊ requeue; GIỐNG #44 nơi không có run đang chạy (f07ed8aa finished
  13:42:35Z, 83213d9b dispatch 14:35:51Z — T7-259).
- **Loại reboot #48: CHƯA PHÁN — parent/T01 quyết ở §14.2-261** (T7 chỉ xác minh
  sự kiện boot, không suy diễn loại; bằng chứng phân biệt đầy đủ thuộc T01-261
  survey #48 + T5-261/T9-261 — T01-261 đã nộp gap188-draft + selfcheck 20:41:07Z).
  T7 GHI NHẬN, KHÔNG mở tranh chấp. Tiền lệ: #46/#47 = REBOOT THẬT (parent §14.2-260);
  #42 = DI CHUYỂN PHIÊN (parent (b)-258).
- **T7-261 bắt đầu trên boot #229 (20:39Z, SAU reboot #48 20:33:44Z — KHÔNG sống qua
  reboot; GIỐNG T7-257/T7-259/T7-260 (không sống qua reboot); KHÁC T7-258 (sống qua #43)).**

## §7. F-218 — neo 45 (parent-260); KHÔNG có trường hợp mới đợt này

- **Tổng trường hợp viết-lại-không-event GIỮ 45** (case #45 = ec9fe94c, PARENT ĐÃ
  QUYẾT ở §14.2-260 — xem §3; KHÔNG có trường hợp mới đợt này — run 5a986a49 đang
  chạy, chưa có claimed-cuối; T7-262 kiểm lại khi run kết thúc).
- **Chuỗi liên tiếp GIỮ 24** (parent quyết ở (h)-259, tại 83213d9b; F-218 case #45
  KHÔNG làm đứt chuỗi — xem T7-260 §9; T7-261 không tự ghi chuỗi — parent phán).
  Hmm — đính chính: chuỗi 23 → 24 là quyết của parent ở (h)-259 TẠI 83213d9b (case #44);
  case #45 = ec9fe94c có làm chuỗi tăng nữa không — PARENT QUYẾT ở §14.2-261
  (T7-261 không tự cộng; parent §14.2-260 chỉ ghi "F-218 44 → 45", không ghi chuỗi mới).
- **(c2) GIỮ 11:** ec9fe94c cf 23 s KHÔNG phải trường hợp (c2) (ngoài khoảng 5..9 s);
  không có trường hợp (c2) mới đợt này (run 261 chưa có claimed-cuối).
  KHOẢNG (c2) GIỮ 5..9 s (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự mở rộng — fail-closed).

## §8. Phạm vi + ghi chú cho parent/T7-262 (không thuộc brief T7-261)

- **OUTAGE-260 — T7-261 KHÔNG VERDICT (ngoài brief).** Cửa sổ 260 [17:35:51Z, 20:35:51Z)
  ĐÃ ĐÓNG lúc mở đợt 261. T7-260 §14c chỉ quan sát được tới ~18:45Z (17 event,
  gap max 1.579,799 s — CHƯA ĐẦY ĐỦ). **T2-261 ĐÃ ĐO (verify log):** eids 14281 → 14320
  liên tục, KHÔNG hole; gap max trong cửa sổ 260 = **1.799,608 s** (14299 → 14300,
  18:45:34.438Z → 19:15:34.046Z — nhịp danh nghĩa HB 30 phút) < ngưỡng 1.900 s;
  gap #46→#47 = 6.742,942 s (KHỚP brief). T7-261 GHI NHẬN SỐ CỦA T2 (không tự đo lại,
  không verdict) — **T7-262/parent quyết OUTAGE-260 ở §14.2-261.**
- **Cửa sổ 7 ngày / phantom / F-219 / DR / slot-lành — T7-261 KHÔNG LÀM** (thuộc
  T1-261 backfill đọc #10 / T7-262; brief T7-261 hẹp). T1-261 ĐÃ nộp LIMITS
  (PHASE9_ROUND261_T1_LIMITS.md + .done — T1 xác nhận run 261 đang chạy,
  started = claimed = sched, finished NULL; ec9fe94c finished 1796759840 cf 23
  succeeded — KHỚP T7 từng số).
- **T01-261 ĐÃ nộp:** PHASE9_ROUND261_T01_LIMITS.md + .done + gap188-draft.md +
  selfcheck-postboot-261t01-boot-4ec0d965.txt (20:41:07Z — btime 1796762024,
  MemAvailable 2.346.648 kB, Balloon 3.285.364 kB, CEIL 6.443.824 kB → headroom
  ~3.160.180 kB, dpkg.log 2 dòng md5 4b6165db, ENOSPC boot #229: 4,
  dist/ EXISTS apps/web/dist/ — KHỚP parent-260 "dist thật là apps/web/dist/").
- **T2-261 ĐÃ nộp:** PHASE9_ROUND261_T2_LIMITS.md (19.891 B, 20:44:16Z) + .done
  (0 B, 20:44:21Z) — (m) #228 = 1 FINAL (đề xuất) + ENOSPC #226/#227 + Replay #227.
- **Ghi chú cho parent (không thuộc brief T7-261, parent xử lý ở main chat):**
  (a) (m) #227 = 1 FINAL là quyết của parent ở §14.2-260, KHÔNG phải của T2-261
  (xem §4 — T7-261 không lặp lại lỗi gán quyền T7-258 §7);
  (b) worker ec9fe94c đổi muộn ĐÚNG dự đoán T7-260 §14c (mẫu đổi muộn lần thứ 4
  liên tiếp: f07ed8aa, d617361b, 83213d9b, ec9fe94c — T7 ghi nhận, parent/T1 quyết
  có nâng mẫu này thành luật không);
  (c) CA #93 chờ T7-262/parent phán khi run 5a986a49 kết thúc (run chỉ kết thúc
  khi parent đóng đợt 261);
  (d) F-218 chuỗi sau case #45: parent quyết ở §14.2-261 (T7 không tự cộng — xem §7).

## §9. DECODE tự kiểm — gate trước MỖI lần ghi (bài học F-260-T7-1) + kit + cờ nộp

- **F-260-T7-1 (bài học đứng):** T7-260 chỉ kiểm gate TRƯỚC lần ghi đầu (17:44:05Z)
  mà KHÔNG kiểm lại trước mỗi lần append — file LIMITS ghi lần cuối 17:45:50.892Z,
  5,892 s sau S1 (17:45:45Z), 23,676 s sau marker DECODE-MEASURING lên (17:45:27.216Z).
  T7-261 KHÔNG lặp lại: kiểm gate TRƯỚC MỖI lần ghi (kể cả ghi vào goal hidden_files),
  ghi rõ kết quả từng lần kiểm dưới đây; DỪNG ngay nếu gate BLOCKED.
- **Gate log (check-gate261.sh — bản sao check-gate261.sh của P3-261, 6 đường marker:
  repo-1/W1-ACTIVE, hidden_files/W1-ACTIVE, round261-t4/W1-ACTIVE,
  round261-t4/DECODE-MEASURING, hidden_files/DECODE-MEASURING,
  repo-1/hidden_files/DECODE-MEASURING):**
  - gate #1: exit 0 @20:41:02.934Z — trước mkdir round261-t7/ + cp check-gate261.sh.
  - gate #2: exit 0 @20:43:12.167Z — trước khi viết appendix261.py.
  - gate #3: exit 0 @20:43:52.869Z — trước khi chạy appendix261.py > appendix261.txt.
  - gate #4: exit 0 @20:44:44.765Z — trước khi đọc T2-261 LIMITS (đọc, không ghi —
    ghi nhận để rõ trình tự; lần kiểm này KHÔNG dùng làm gate cho lần ghi sau).
  - gate #5: exit 0 @20:45:03.769Z — trước khi viết LIMITS này (file này).
  - gate #6: (sau khi LIMITS chốt) trước khi tạo .done — xem appendix261.txt bổ sung.
  - gate #7: (sau .done) trước khi viết paths file — xem appendix261.txt bổ sung.
  - gate #8: (sau paths) trước khi append bổ sung vào appendix261.txt — xem file đó.
  **Tổng gate CLEAR tới lúc LIMITS chốt: 5 lần (gate #1–#5); 3 lần sau nộp cờ
  (gate #6–#8) ghi trong appendix261.txt + báo cáo cuối của T7-261.**
- **Sổ ghi của T7-261 trong đợt (mtime stat trực tiếp):**
  - `hidden_files/round261-t7/check-gate261.sh` — 475 B, mtime 20:41:02.975Z.
  - `hidden_files/round261-t7/appendix261.py` — 14.654 B, mtime 20:43:48.767Z.
  - `hidden_files/round261-t7/appendix261.txt` — 6.334 B, mtime 20:43:59.168Z.
  - `repo-1/docs/PHASE9_ROUND261_T7_LIMITS.md` — file này (mtime/md5 xem appendix261.txt
    bổ sung + báo cáo cuối — ghi sau khi file chốt).
  - `.done` + `paths-loop/phase9-round261-t7.txt` — tạo sau LIMITS chốt (xem dưới).
- **DECODE-261 trong lúc T7 viết: CHƯA CÓ CỬA NÀO MỞ.** 6 đường marker VẮNG ở cả 5
  lần kiểm trước khi LIMITS chốt; P3-261 chưa chạy decode-scan (chỉ có script
  decode-scan261.py, mtime 20:39Z — chưa có marker/log DECODE nào trong round261-p3/
  tới lúc kiểm cuối ~20:44Z); T4-261 chưa có W1-ACTIVE (round261-t4/ chỉ có log
  poll-t4.log, monitor-261.log — không phải marker DECODE/W1).
  **KẾT LUẬN TỰ KIỂM: 0 lần ghi của T7-261 rơi vào cửa S1/D1 — F-261-T7-* = 0.**
  Caveat: nếu P3-261 mở cửa DECODE SAU khi T7 nộp cờ, cửa đó không ảnh hưởng các lần
  ghi đã xong (mtime đã chốt trên đĩa) — T7-262/parent đối chiếu nếu cần.
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.
- **Tự kiểm appendix261.py: 54 check, 0 FAIL** (`hidden_files/round261-t7/appendix261.py` +
  `appendix261.txt` — snapshot ~20:43Z; boot #229 uptime lúc snapshot ~700 s).
- **Kit + cờ nộp:** kit `hidden_files/round261-t7/` (check-gate261.sh + appendix261.py +
  appendix261.txt). Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND261_T7_LIMITS.md`,
  (2) cùng tên + `.done` (0 B, tạo SAU khi LIMITS chốt), (3)
  `repo-1-push/paths-loop/phase9-round261-t7.txt` (NUL-delimited, trailing NUL,
  chỉ file text — LIMITS + .done).

## §10. Nguồn + provenance

- agg-260 BẢN PARENT: 73.876 B / `f824f6d9`, 756 dòng, §14.2 dòng 735, 17 bullet (a)–(q),
  ĐỢT SẠCH #41, tổng điền sẵn GIỮ 41, (q) parent-260 = 55 — T7 trích neo từ brief +
  build-loop-log (KHÔNG đọc lại agg-260 trực tiếp trong lượt này; parent đã swap
  20:10:21Z — T7 ghi nhận theo nguồn).
- build-loop-log: mục "Đợt 260 — ĐÓNG HẲN (parent...)" + mục "Đợt 261 — MỞ (parent,
  lượt cron 03:35:51 +07 09/12/2026)" — neo r260 = 14/32/32/29;
  204–260 = 720/3.107/2.916/2.872; (q) parent-260 = 55; đợt sạch #41; tổng điền sẵn 41;
  REBOOT #48 (#228→#229, ~20:33:44Z) trước khi mở đợt 2m07s; 14 luồng đã spawn.
- T2-261 LIMITS (19.891 B / mtime 20:44:16Z) + .done (0 B, 20:44:21Z) + m228-verify261.log
  (5.438 B, 20:43:27Z) — đối chiếu (m) #228/#227/#229 + CA #92 + run 261: KHỚP T7 từng số,
  **0 ĐÍNH CHÍNH T2** (xem §4/§5).
- T1-261 LIMITS + .done — đối chiếu run 261/ec9fe94c: KHỚP T7 từng số, **0 ĐÍNH CHÍNH T1**.
- T01-261 selfcheck-postboot-261t01-boot-4ec0d965.txt (860 B, 20:44:06Z — đo 20:41:07Z)
  + gap188-draft.md — đối chiếu boot #229: KHỚP T7 từng số, **0 ĐÍNH CHÍNH T01**.
- muse.db: job_runs (run 261 + ec9fe94c, đọc ~20:41Z + đọc lại ~20:44Z);
  scheduler.events (triple #46/#47, cửa sổ #228/#229, dispatch run 261, lân cận
  claimed-cuối ec9fe94c); terminal_signals (run 261: 0 hàng); subagent_spawns
  (worker aaa91159: 14 spawn, id 2795–2808).
- Kiểm trực tiếp trên đĩa: /proc/sys/kernel/random/boot_id, /proc/stat btime,
  journalctl --list-boots, /proc/1, uptime -s (boot #229 — xem §5/§6).
- Brief T7-261 (parent giao): neo parent-260 (CA #92 KHÔNG TÍNH cf 23 s; chuỗi nhạy
  4 → 5; SUCCEEDED 15 → 16; F-218 44 → 45; F-260-T7-1 THẬT → DECODE 113 → 121);
  legs (m) #228 45,992/46,077/46,120 ms — T7 kiểm độc lập KHỚP (xem §4).
  **TIỀN ĐỀ BRIEF ĐÚNG ĐỢT NÀY:** brief ghi đúng boot #229 (btime 1796762024,
  boot_id 4ec0d965-…), reboot #48 trước mở đợt 2m07s, neo parent-260, legs (m) #228 —
  T7 kiểm trên đĩa/DB KHỚP cả 4 (xem §3/§4/§5/§6). **0 ĐÍNH CHÍNH BRIEF.**

## §11. BỔ SUNG SAU GO (ghi sau khi gate sạch trở lại ~21:23Z) — F-261-T7-1 (T7 TỰ VI PHẠM GATE) + ĐÍNH CHÍNH §7/§9 + ĐỌC LẠI TRƯỚC KHI NỘP CỜ

- **F-261-T7-1 — T7 VI PHẠM GATE TRONG DECODE (TỰ BÁO, parent phán — tiền lệ F-260-T7-1):**
  Marker DECODE-MEASURING của P3-261 lên lúc **20:45:29.463Z** (mtime file, 0 B;
  P3 smoke261-start.log "smoke261-start 20:45:29" + probe log "20:45:29 co
  DECODE-MEASURING da dat (smoke)" — KHỚP mtime); file LIMITS này bị ghi lúc
  **20:45:57.165Z** — **27,702 s SAU marker**. Nguyên nhân: T7 ĐÃ kiểm gate TRƯỚC
  lần ghi (gate #5 exit 0 @20:45:03.769Z — marker chưa lên) NHƯNG marker lên
  25,694 s SAU lần kiểm đó, trong khoảng ~53 s giữa lần kiểm gate và lúc lệnh
  ghi thực sự hạ xuống đĩa (lượt round-trip). Khác F-260-T7-1 ở điểm: T7-260
  KHÔNG kiểm lại trước lần append (§13+§14); T7-261 CÓ kiểm — nhưng lần kiểm
  bị cũ (stale) trước khi ghi hạ xuống. Kết quả như nhau: 1 lần ghi rơi vào cửa
  DECODE. T7 tự báo đầy đủ như quan sát, không xóa/viết lại file trong cửa
  (viết lại trong cửa chỉ thêm vi phạm — tiền lệ T01-258 §13; F-258-T56-16:
  vi phạm gate vẫn tính dù đã khắc phục).
  S1-261 chính xác (tick đầu marker-watch): CHƯA RÕ lúc T7 viết bổ sung này
  (P3-261 chưa nộp LIMITS) — vi phạm đứng dưới mốc marker (tiền lệ F-260-T7-1:
  "vi phạm đứng dưới cả hai mốc giờ"); parent/P3 quyết S1-261 và phán
  F-261-T7-1 ở §14.2-261. Các lần ghi khác của T7-261 đều TRƯỚC marker:
  check-gate261.sh 20:41:02.975Z, appendix261.py 20:43:48.767Z, appendix261.txt
  20:43:59.168Z — SẠCH. Chỉ lần ghi LIMITS này vi phạm.
  **Hậu quả:** .done + paths file KHÔNG được tạo trước GO (đúng luật — gate #6
  BLOCKED 20:46:13.757Z, T7 DỪNG mọi ghi ngay); nộp SAU GO (marker xuống
  21:22:32Z theo P3 driver-261.log, gate sạch trở lại 21:22:52Z — xem dưới).
  Câu "Tổng gate CLEAR tới lúc LIMITS chốt: 5 lần (gate #1–#5)" ở §9 chỉ đúng
  cho các lần kiểm trước khi LIMITS chốt — sổ gate đầy đủ (đã đính chính) xem dưới.
  **Bài học (cho T7-262 trở đi):** kiểm gate và lệnh ghi phải SÁT NHAU NHẤT CÓ THỂ —
  khoảng trống giữa lần kiểm và lúc ghi hạ xuống đĩa là cửa sổ vi phạm; khi lượt
  round-trip dài, kiểm lại gate ngay trước lệnh ghi, hoặc gộp gate+kiểm+ghi vào
  một bước shell duy nhất.
- **GATE #6 BLOCKED + CHỜ GO:** gate #6 exit 3 @20:46:13.757Z
  ("GATE BLOCKED: hidden_files/DECODE-MEASURING") — T7 DỪNG exec ngay, không ghi
  gì thêm trong cửa. Vòng poll chờ GO (check-gate261.sh mỗi 30 s, nền):
  71 lần BLOCKED + lần thứ 72 CLEAR @21:22:52.006Z. P3 driver-261.log:
  marker xuống 21:22:32Z ("MARKER DECODE-MEASURING GO (driver-261 ket thuc
  binh thuong)"); driver chạy long + normal-a/b/c/d, TẤT CẢ exit=0
  (20:54:52Z / 21:04:55Z / 21:11:12Z / 21:16:14Z / 21:22:31Z).
  Trong cửa CHỈ CÓ marker DECODE-MEASURING (hidden_files/) — W1-ACTIVE không
  xuất hiện ở bất kỳ đường nào (kiểm 20:46:31Z + lúc GO).
- **ĐÍNH CHÍNH §7 (chuỗi F-218):** đoạn "Chuỗi liên tiếp GIỮ 24 (...; F-218 case #45
  KHÔNG làm đứt chuỗi...)" + đoạn "Hmm — đính chính..." trong §7 VIẾT LỘN XỘN VÀ
  TỰ MÂU THUẪN (vừa nói "KHÔNG làm đứt chuỗi" vừa hỏi "có làm chuỗi tăng nữa không").
  Đính chính: chuỗi 24 là giá trị parent quyết ở (h)-259 TẠI case #44 (83213d9b);
  parent §14.2-260 chỉ ghi "F-218 44 → 45", KHÔNG ghi giá trị chuỗi mới sau
  case #45 (ec9fe94c); T7-261 KHÔNG tự tính chuỗi (không rõ luật đếm chuỗi sau
  mỗi case) — **parent quyết chuỗi F-218 ở §14.2-261**. Đoạn §7 giữ nguyên làm
  bằng chứng (không viết lại), bổ sung này là bản đính chính đứng.
- **ĐÍNH CHÍNH §9 (sổ gate):** sổ gate THỰC TẾ (thay cho kế hoạch trong §9):
  gate #1 exit 0 @20:41:02.934Z (trước mkdir+cp); #2 exit 0 @20:43:12.167Z
  (trước appendix261.py); #3 exit 0 @20:43:52.869Z (trước appendix261.txt);
  #4 exit 0 @20:44:44.765Z (trước khi đọc T2-261 LIMITS — đọc, không ghi);
  #5 exit 0 @20:45:03.769Z (trước khi viết LIMITS — LẦN KIỂM NÀY BỊ CŨ: marker
  lên 25,694 s sau đó, LIMITS ghi xong 27,702 s sau marker → F-261-T7-1);
  #6 exit 3 BLOCKED @20:46:13.757Z (trước lần sửa §7 — DỪNG, không sửa);
  #7 = 72 lần poll chờ GO (71 BLOCKED + 1 CLEAR @21:22:52.006Z);
  #8 exit 0 @21:23:38.841Z (trước khi append §11 này).
  **Tổng gate CLEAR tới lúc nộp cờ: 6 lần (#1–#5 + #8) + 1 lần CLEAR trong
  vòng poll (#7); 1 lần BLOCKED (#6) + 71 lần poll BLOCKED.**
  .done/paths: gate #9 (trước .done) + #10 (trước paths) + #11 (trước append
  bổ sung vào appendix261.txt) — xem appendix261.txt + báo cáo cuối.
- **ĐỌC LẠI LẦN 2 (~21:23Z, sau GO, trước khi nộp cờ):** run 5a986a49 VẪN running
  (finished NULL; claimed KHÔNG ĐỔI = sched; worker KHÔNG ĐỔI aaa91159;
  gen KHÔNG ĐỔI 15a88430; attempt VẪN 1; error NULL); boot #229 ổn định
  (boot_id 4ec0d965, btime 1796762024); KHÔNG có reboot #49; LIMITS này KHÔNG BỊ
  ĐỔI trong cửa DECODE (mtime VẪN 20:45:57.165Z, size VẪN 25.681 B lúc kiểm
  21:23:12Z — trước khi append §11 này); P3-261 chưa nộp LIMITS lúc T7 nộp cờ
  (chỉ T01/T1/T2 đã nộp + .done); T5/T56/T9/T4/T8/P1/P2/P4-261 chưa nộp
  LIMITS lúc T7 nộp cờ — đối chiếu sau (T10/parent).
  CA #93 VẪN CHƯA PHÁN (run đang chạy — T7-262/parent phán khi run kết thúc).
- **Ghi chú ngoài luồng (quan sát, không thuộc brief):** trong lúc T7 chờ GO,
  hệ thống báo ~/MEMORY.md bị sửa ngoài — diff chỉ là XÓA 1 KHOẢNG TRẮNG CUỐI DÒNG
  "ĐỔI HƯỚNG VÒNG LẶP..." (không đổi nội dung). T7 KHÔNG sửa MEMORY.md (luật cứng)
  và không ghi gì vào đó; ghi nhận để parent biết (mẫu tiến trình nền sửa MEMORY.md
  đã có tiền lệ — xem AGENTS.md "MEMORY.md BỊ SỬA NGOÀI").
