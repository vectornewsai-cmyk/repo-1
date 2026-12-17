# PHASE9 ROUND 270 — T7 LIMITS (CA #104/#105 + WORKER ĐỔI MUỘN 15→16 + DECODE TỰ KIỂM + BACKFILL ĐỌC #18)

Đợt 270 — đợt thứ 77 thực chạy theo hướng mới (đợt 269 đã đóng hẳn, parent §14.2-269).
Mở đợt: 08:35:51Z 10/12/2026 (15:35:51 +07), run 3c285ee6. Hạn cứng:
11:35:51Z (18:35:51 +07). Hạn nộp sớm: ~10:35:51Z (FREEZE).
Boot lúc mở đợt: #251 (btime 1796891301 = 08:28:21Z, boot_id
`39eb89b3-501f-4915-9adc-a7b80b27f974`, kernel 7.0.0-56-generic — T7 xác minh
trực tiếp từ /proc/sys/kernel/random/boot_id + /proc/stat btime + uptime -s lúc
08:46:47Z, KHỚP brief; kiểm lại 09:06Z / 09:15Z / 09:24Z / 09:34Z / 09:50Z /
10:09Z — KHÔNG ĐỔI, KHÔNG có reboot #71 tới lúc nộp; reboot #70 #250→#251
~7m30s TRƯỚC khi đợt mở; #250 sống 12.944 s).
Nguồn: muse.db đọc tươi ~08:47Z – 10:11Z 10/12/2026 (scheduler.job_runs /
scheduler.events / agent.agents / agent.subagent_spawns) + kiểm trực tiếp trên
đĩa (boot_id, btime, uptime -s, marker, driver-270.log, probe smoke log P3-270,
file quét DECODE của P3-270) + §14.2-269 BẢN PARENT (neo brief: CA #101/#102/#103
parent đã phán, F-218 56, (c2) 13, worker đổi muộn 15, (q) parent-269 = 71) +
T7-269 LIMITS + T1-270 LIMITS (44.384 B, .done 10:01Z) + T2-270 LIMITS +
T5-270 LIMITS + T9-270 LIMITS + T01-270 LIMITS + P3-270 `decode-scan270-out.txt`
(quét 09:36:28Z) + tự kiểm `hidden_files/round270-t7/appendix270.py`
(27 check, 0 FAIL).
Phạm vi brief T7-270: (1) CA #104 = run 270 — NHƯNG T1-270 nêu F-270-T1-2:
một run cron trung gian 3f94e90c chen giữa run 269 và run 270 theo sched, đếm
cơ học thì run 270 = CA #105 — T7 trình bày ĐẦY ĐỦ cả hai phương án, đề xuất
phương án A (cơ học), PARENT QUYẾT ở §14.2-270 (xem §1/§5); (2) worker đổi
muộn — kiểm trực tiếp worker_history_agent_id các run CA #89–#103 + run
trung gian + run 270; (3) DECODE tự kiểm — quét độc lập, đối chiếu với P3-270
(hợp hai lần quét như 269); (4) backfill/phantom/sub-60 — T7 đọc độc lập lần
đọc #18, KHỚP T1-270 từng số (xem §10).
**P3-270/P4-270/T4-270/T56-270/T8-270 CHƯA NỘP LIMITS lúc T7 nộp (10:11Z)**
— đối chiếu quét DECODE đầy đủ theo nhóm thuộc T10-270/parent khi các lane
đã công bố; T7 đã đối chiếu xong với FILE QUÉT của P3-270 (không chờ LIMITS
P3 vì số quét đã có trong file). P1-270 LIMITS bản 09:34Z (6.549 B) chưa có
mục tự báo DECODE (xem §9).

## §1. Verdict — CA RUN 270 CHƯA PHÁN (ĐANG CHẠY); RUN TRUNG GIAN 3f94e90c ĐỀ XUẤT KHÔNG TÍNH (NHẠY, cf 9 s); WORKER ĐỔI MUỘN 15→16; BACKFILL ĐỌC #18; DECODE TỰ KIỂM HỢP 76 FILE / 55 F ỨNG VIÊN

- **CA RUN 270 (3c285ee6) — CHƯA PHÁN (run đang chạy lúc T7 nộp, 10:11Z).**
  sched 1796891751 = 08:35:51Z; started = sched (dispatch đúng giờ);
  claimed = sched KHÔNG ĐỔI; finished NULL; hist NULL; worker `99f0747d`
  (parent agent đợt 270 — created 1796891751 = sched, kind root, status
  running lúc T7 đọc). **T10-270/parent phán khi run kết thúc. KHÔNG dùng
  cf-chưa-final để suy đoán verdict. KHÔNG bịa cf.**
- **MÂU THUẪN ĐÁNH SỐ — F-270-T1-2 (T1 nêu, T7 phân tích + đề xuất ở §5,
  PARENT QUYẾT):** (q)-269 giao "CA #104 = run 270", nhưng run
  vcut-build-loop 3f94e90c (sched 05:35:51Z 10/12) đã kết thúc GIỮA run 269
  và run 270. Đếm cơ học theo sched (tiền lệ #99 + phương án A parent đã
  CHỌN ở (h)-269 cho #101/#102) thì **3f94e90c = CA #104, run 270 = CA #105**.
  Run trung gian này FAILED, cf-final 9 s → **đề xuất KHÔNG TÍNH (NHẠY)** —
  T7 kiểm trực tiếp từng số (xem §4). **T7 ĐỀ XUẤT phương án A (cơ học:
  #104/#105)** — vì parent (h)-269 vừa chọn đúng quy tắc này cho hai run
  trung gian 25ea70fc/9ea808fb (cùng loại run: không mở đợt build, 0 spawn);
  (q)-269 gán #104 cho run 270 TRƯỚC khi T1-270 phát hiện run trung gian.
  Parent quyết ở §14.2-270; nếu parent giữ (q)-269 thì run 270 = #104 và
  3f94e90c ghi nhận không-số (xem bảng hệ quả §5).
- **Nếu parent chấp nhận phương án A cho #104:** chuỗi nhạy **16 → 17**
  (3f94e90c NHẠY: cf không-viết-lại 198 s ≥ 60 → TÍNH, cf-final 9 s < 60 →
  KHÔNG TÍNH); chuỗi SUCCEEDED **3 → 0 GÃY** (#104 FAILED — không phải
  SUCCEEDED; tiền lệ #100 TIMEOUT gãy 1 → 0 ở (h)-268); họ CA **GIỮ 57 =
  32S/17T/8F** (tiền lệ đóng băng) — **CAVEAT:** #104 là case FAILED đầu tiên
  sau khi đóng băng; NẾU "F" trong 32S/17T/8F đếm số case failed thì số học
  cho 32S/17T/9F = 58 — T7 không tự mở băng, parent quyết (xem §5);
  **F-218 56 → 57** (case #57 = 3f94e90c; 0 event quanh claimed-cuối —
  T7 kiểm trực tiếp, xem §4); **(c2) 13 → 14** (cf 9 s — XEM CAVEAT BIÊN ở §5:
  9 s là biên trên của khoảng "5..9 s" theo (c)-244; T7 không tìm được tiền
  lệ case CA nào có cf-final đúng 5 s hay 9 s để khẳng định biên bao hay mở;
  nếu parent quyết khoảng mở ở biên trên thì (c2) GIỮ 13); worker đổi muộn
  (theo số CA) **15 → 16** (3f94e90c đổi muộn theo đúng tiêu chí — xem §6).
- **Nếu parent giữ (q)-269 (phương án B):** mọi chuỗi GIỮ nguyên (nhạy 16,
  SUCCEEDED 3, F-218 56, (c2) 13, worker đổi muộn 15) cho tới khi run 270
  kết thúc; 3f94e90c ghi nhận là "run cron không-đợt, không gán số CA" —
  nhưng khi đó cần giải thích lại vì sao #99/#101/#102 (run cron không mở
  đợt, 0 spawn) lại được tính (xem §5).
- **CA #101/#102/#103 — T7-270 KIỂM LẠI KHỚP PARENT (h)-269 TỪNG SỐ, KHÔNG
  PHÁN LẠI.** #101 25ea70fc (SUCCEEDED, cf 13, hist 3236d7ca created
  1796848636 = started+1, worker c039a011 created 1796849026 = claimed);
  #102 9ea808fb (SUCCEEDED, cf 11, hist b84125b2 created 1796859351 = sched,
  worker c9718410 created 1796859507 = claimed); #103 run 269 a683f8d1
  (SUCCEEDED, cf-final 8, cf không-viết-lại 9.660, hist 1e9bcd41 created
  1796870151 = sched, worker 9931c8c5 created 1796879803 = claimed; 0 event
  trong [05:16:41Z, 05:16:45Z] — T7 kiểm trực tiếp, KHỚP parent). **MỚI:
  run 269 requeue LẦN 2 lên #250 sau reboot #69** (started viết lại
  1796878397 = btime #250 + 40 s; triple eids 14685/86/87 @04:53:17Z, legs
  40,098/40,177/40,284 ms — T2-270 đo độc lập KHỚP từng số; xem §3/§7).
  Xem §3.
- **WORKER ĐỔI MUỘN — 15 LẦN LIÊN TIẾP #89–#103 (parent đã phán) + run
  trung gian 3f94e90c CŨNG ĐỔI MUỘN → 16 NẾU TÍNH #104.** Run 270 hist NULL
  lúc đang chạy (dù chưa requeue lần nào) — cùng mẫu run 269 lúc T7-269 đọc.
  Nếu run 270 đổi muộn khi kết thúc → chuỗi thành 17 (xem §6).
- **BACKFILL — LẦN ĐỌC #18: revert VẪN ĐỨNG trên 1 run trio còn lại; run
  trio thứ hai add274a7 ĐÃ BỊ PRUNE (F-270-T1-1 — lần thứ hai prune chạm
  trio).** 99f456df vẫn NULL claimed; `claimed = finished` = 0 hàng.
  **Phantom 7 → 5** (prune add274a7 + e0389492 — 2 run cũ nhất, đúng mẫu
  cũ-trước). **Sub-60 W270 = 42 run / tổng cf 487 + 8 + 9 = 504** (40/487 +
  a683f8d1 8 + 3f94e90c 9). Xem §10 — T7 đọc độc lập, KHỚP T1-270 từng số
  (kể cả danh sách 42 run). **ĐÍNH CHÍNH NHỎ:** T1-270 ghi sub-60 gồm "38
  succeeded" — SAI, đúng là **37 succeeded + 4 timeout + 1 failed = 42**
  (T7 query GROUP BY trực tiếp; xem §10/§11).
- **RUN 270 ĐANG CHẠY lúc T7 nộp** (run 3c285ee6: claimed = sched
  1796891751 KHÔNG ĐỔI; started = sched, chưa viết lại lần nào; terminal
  signal CHƯA CÓ). **Spawn đợt 270 = 14** (sid 2987–3000; kiểm ~08:47Z,
  ~09:39Z và ~10:09Z — KHÔNG có spawn muộn).
- **DECODE tự kiểm: hợp hai lần quét (P3-270 09:36:28Z + T7-270 09:35:20Z)
  = 76 file unique / 55 F ứng viên (trừ 21 file của chính P3, 0 F theo tiền
  lệ).** Breakdown: T4 32 / P1 16 / T01 2 / T10 2 / T56 1 / T8 1 / T9 1
  (caveat daemon-append 0 F — T9 tự báo caveat, parent quyết). **T7 = 0
  file trong mọi cửa** (kit viết TRƯỚC S1 08:51:15Z; quét viết SAU GO +
  gate CLEAR 09:35:19Z; LIMITS viết SAU GO + gate #3 CLEAR 10:11:17Z —
  xem §9). T1/T2 = 0 file trong mọi cửa (kiểm chứng trên đĩa). **W1-270: 0
  cửa tới lúc T7 nộp** (waiter 0 dòng W1 PRESENT suốt đợt; T9-270 v1 cùng
  kết luận; poller T4 deadline 11:00:00Z — cửa sau 10:11Z (nếu có) thuộc
  T10/parent theo dõi).
- **REBOOT #70 — T7 GHI NHẬN, KHÔNG PHÁN THẬT/KHÔNG (parent (b)-270 quyết;
  T01-270 survey).** #70: #250→#251, btime #251 1796891301 = 08:28:21Z,
  boot_id `39eb89b3-501f-4915-9adc-a7b80b27f974`, #250 sống 12.944 s
  (04:52:37Z → 08:28:21Z = 3h35m44s), ~7m30s TRƯỚC khi đợt mở. Kernel #251
  7.0.0-56-generic (T7 đo trực tiếp `uname -r`; T01-270 cùng kết luận).
  Kernel #250 KHÔNG XÁC MINH ĐƯỢC (T01-270 cùng kết luận — không còn nguồn
  sống nào sau #70). #251 CÒN SỐNG lúc T7 nộp (~10:11Z) — KHÔNG có #71.
  /tmp WIPE #17 theo T01-270 (T7 không đếm lại trực tiếp — ghi rõ nguồn).

## §2. Run 270 (3c285ee6) — ĐANG CHẠY; CA CHƯA PHÁN (T10-270/parent khi run kết thúc)

- Run 3c285ee6: rid `3c285ee6-504b-4a71-a3c5-1cb56877cd2a`; sched 1796891751 =
  **08:35:51Z 10/12** (cron 15:35:51 +07 — run mở đợt 270); status **running**;
  attempt 1; `worker_execution_timed_out` false; worker
  `99f0747d-f7eb-40d9-9a11-e5ca5cba3df3` (parent agent đợt 270 — created
  1796891751 = sched, kind root, status running lúc T7 đọc); worker_history_agent_id NULL
  (run đang chạy — mẫu các đợt trước); error_text NULL; result_summary NULL.
  (Đọc trực tiếp scheduler.job_runs ~08:47Z + ~09:39Z + ~10:09Z.)
- claimed = 1796891751 = sched (KHÔNG ĐỔI qua mọi lần đọc).
  started_at_utc = sched (dispatch ĐÚNG GIỜ, chưa viết lại lần nào — chưa có
  reboot nào trong đợt).
  finished_at_utc NULL; terminal signal CHƯA CÓ.
- Events cho run 270 tới lúc nộp (1 event, T7 đọc trực tiếp):
  dispatched eid 14707 @08:35:51.086659Z (detail "scheduled") = sched +0,087 s.
- **CA của run 270 — CHƯA PHÁN** (run đang chạy lúc T7 nộp; run chỉ kết thúc
  khi parent đóng đợt 270 — cùng mẫu CA #98 ở đợt 266, CA #100 ở đợt 268,
  CA #103 ở đợt 269). Số CA của nó (#104 theo (q)-269, hay #105 theo đếm cơ
  học — xem §5) thuộc parent quyết ở §14.2-270. T7-270 KHÔNG phán thay.
  **KHÔNG dùng cf-chưa-final để suy đoán verdict. KHÔNG bịa cf.**
- **Spawn: worker 99f0747d spawn 14 lần** (sid 2987–3000; kiểm ~08:47Z,
  ~09:39Z và ~10:09Z — VẪN 14, min 2987, max 3000, không có spawn muộn thêm).
  Đợt 269: 14; đợt 268: 14; đợt 267: 0 (guard-skip).
  T7-270 = một trong 14 spawn (sid trong khoảng 2987–3000 — T7 chỉ đếm +
  kiểm min/max, không đọc tên từng spawn). Caveat: spawn sau ~10:09Z (nếu có)
  thuộc T10/parent kiểm.
- **Kết cục run cron 270 khi nó kết thúc: CHƯA BIẾT lúc T7 nộp** (run đang chạy).
  T7-271/parent phán CA của run 270 khi run kết thúc (nếu parent chưa phán
  trong §14.2-270).

## §3. CA #101 + #102 + #103 — T7-270 KIỂM LẠI KHỚP PARENT (h)-269, KHÔNG PHÁN LẠI

- Run 25ea70fc (#101): rid `25ea70fc-…`; sched 1796848551 = 20:35:51Z 09/12;
  status **succeeded**; finished 1796849039 = 20:43:59Z; claimed-cuối
  1796849026 = 20:43:46Z; **cf-final = 13 s** < 60 → KHÔNG TÍNH — KHỚP parent
  (h)-269 từng số. cf không-viết-lại = 488 s ≥ 60 → TÍNH — NHẠY — KHỚP parent.
  worker `c039a011-4d7c-4fe0-ab89-3522e188512b` (created 1796849026 =
  claimed-cuối); hist `3236d7ca-9efa-4691-8b5b-5465fb270a6f` (created 1796848636
  = started + 1 s) — KHỚP parent (h)-269 (worker đổi muộn #101).
- Run 9ea808fb (#102): rid `9ea808fb-…`; sched 1796859351 = 23:35:51Z 09/12;
  status **succeeded**; finished 1796859518 = 23:38:38Z; claimed-cuối
  1796859507 = 23:38:27Z; **cf-final = 11 s** < 60 → KHÔNG TÍNH — KHỚP parent
  (h)-269 từng số. cf không-viết-lại = 167 s ≥ 60 → TÍNH — NHẠY — KHỚP parent.
  worker `c9718410-5b1b-47e5-ab66-4928c5c1eee1` (created 1796859507 =
  claimed-cuối); hist `b84125b2-ba8a-480b-a09d-4de434da2e6c` (created 1796859351
  = sched) — KHỚP parent (h)-269 (worker đổi muộn #102).
- Run a683f8d1 (#103): rid `a683f8d1-4528-432d-904d-18d52edac7cd`; sched
  1796870151 = 02:35:51Z 10/12; status **succeeded**; attempt 1;
  `worker_execution_timed_out` false; error_text NULL.
  finished 1796879811 = **05:16:51Z**; claimed-cuối 1796879803 = **05:16:43Z**;
  **cf-final = 8 s** < 60 → KHÔNG TÍNH — KHỚP parent (h)-269 từng số.
  cf không-viết-lại = 1796879811 − 1796870151 = **9.660 s** ≥ 60 → TÍNH —
  NHẠY — KHỚP parent (h)-269.
  worker `9931c8c5-33cc-4023-a543-a7610b08925d` (created 1796879803 =
  claimed-cuối); hist `1e9bcd41-bbf8-43b7-a3c9-4576651bab54` (created
  1796870151 = sched) — KHỚP parent (h)-269 (worker đổi muộn #103).
  **T7-270 kiểm lại độc lập cửa F-218 của #103: 0 event trong
  [05:16:41Z, 05:16:45Z]** (query scheduler.events ~08:47Z) — KHỚP parent
  (h)-269. Event gần nhất TRƯỚC: reattached eid 14687 @04:53:17.284Z;
  event gần nhất SAU: succeeded eid 14691 @05:16:51.486Z (+8,486 s so với
  claimed-cuối; = finished +0,486 s).
- **MỚI — run 269 requeue LẦN 2 lên #250 sau reboot #69 (T7-269 chỉ thấy
  tới lần 1):** started_at_utc nay là **1796878397 = 04:53:17Z**
  (`date -d` trực tiếp) — T7-269 đọc lần cuối 1796871174 = 02:52:54Z (sau
  #68). Giá trị mới khớp requeue #69 lên #250 (btime #250 1796878357 =
  04:52:37Z; 1796878397 − 1796878357 = 40 s — cùng mẫu leg ~40–50 s).
  Triple (m) #250: requeued_after_restart eid 14685 @04:53:17.097523Z +
  dispatched eid 14686 @04:53:17.177207Z + reattached_after_restart eid
  14687 @04:53:17.284056Z (detail "daemon startup recovery" / "scheduled" /
  "execute turn already complete (model-output evidence)"). Legs **40,098 /
  40,177 / 40,284 ms** (python3 — KHỚP T2-270 từng số; xem §7).
  Tổng 8 event cho run 269 (dispatched 14657 + triple #249 eids 14664/65/66
  + triple #250 eids 14685/86/87 + succeeded 14691). F-218 case #56 =
  a683f8d1 (parent (h)-269) không đổi.

## §4. Run cron trung gian 3f94e90c — ĐỀ XUẤT KHÔNG TÍNH (NHẠY, cf 9 s); PARENT QUYẾT SỐ CA

- **3f94e90c — run cron 05:35:51Z 10/12 (12:35:51 +07), FAILED, cf-final 9 s
  → ĐỀ XUẤT KHÔNG TÍNH (NHẠY).** rid `3f94e90c-d8de-40b8-86c7-bf3841522dd7`
  (đọc trực tiếp scheduler.job_runs ~08:47Z + đọc lại ~10:09Z — KHÔNG ĐỔI);
  sched 1796880951 = 05:35:51Z 10/12 (slot 3h sau slot 269, đúng lịch cron);
  status **failed**; attempt 1; `worker_execution_timed_out` false;
  error_text "The worker reported that the work is not finished; its report
  is in the result summary."
  finished 1796881149 = **05:39:09Z** (`date -d @1796881149` trực tiếp) —
  claimed-cuối 1796881140 = **05:39:00Z** (`date -d @1796881140` trực tiếp) —
  **cf-cuối = 9 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
  **NHẠY:** cf không-viết-lại = finished − sched = 198 s (≥ 60 → TÍNH) —
  verdict ĐỔI CHIỀU theo viết-lại (GIỐNG #89–#103).
  **(c2):** cf 9 s — xem caveat biên ở §5 (đề xuất +1 nếu khoảng [5,9] bao
  biên trên; parent quyết định nghĩa).
  started_at_utc 1796880951 = sched (dispatch ĐÚNG GIỜ, không trễ).
  Runtime = finished − started = **198 s**. dispatched eid 14693
  @05:35:51.146151Z (detail "scheduled") = sched +0,146 s; failed eid 14694
  @05:39:09.353656Z (detail = error_text; finished +0,354 s). Tổng 2 event
  (dispatched + failed) + 0 requeue/reattach — counterexample thứ tư cho
  tương quan worker-history cũ (sau run 267, 25ea70fc, 9ea808fb — xem §6;
  T1-270 §4 cùng ghi nhận).
  **CLAIMED-CUỐI KHÔNG CÓ EVENT (±2 s: 0 event — T7 kiểm trực tiếp):**
  query scheduler.events trong [05:38:58Z, 05:39:02Z] trả 0 hàng (~08:47Z).
  Event gần nhất TRƯỚC: dispatched eid 14693 @05:35:51.146Z (−188,854 s so
  với claimed-cuối); event gần nhất SAU: failed eid 14694 @05:39:09.354Z
  (+9,354 s so với claimed-cuối; = finished +0,354 s).
  → Điều kiện "viết-lại-không-event" của F-218 THỎA đối với 3f94e90c — **NẾU
  parent đếm run này là case CA thì F-218 56 → 57 (case #57 = 3f94e90c).**
  Worker đổi muộn (xem §6): hist `b8feb44b-da61-453b-8937-19ed9206d2ed`
  (created 1796880951 = sched) NON-NULL + worker hiện tại
  `9c5c9a2e-a3b7-435a-853f-077f0c34c162` (created 1796881140 = claimed-cuối
  đúng từng giây) → CÓ đổi muộn theo đúng tiêu chí. Worker 9c5c9a2e spawn
  **0** lần (agent.subagent_spawns COUNT = 0 theo parent_agent_id LIKE
  '9c5c9a2e%').
  result_summary (T7 đọc trực tiếp toàn văn — KHỚP T1-270 từng chữ): lượt
  cron này KHÔNG mở đợt 270 — parent đang đóng đợt 269 ở main chat (prep
  agent vừa nộp nháp §14.2, `hidden_files/round269-parent-close-REAL-PARENT/
  my142-269-parent.md`, 41.832 B / `52155ead`, mtime 05:34Z); không spawn
  8–10 subagent để tránh đua với parent đang kiểm đĩa/viết aggregate
  (§14.2-269 chưa có → T01-270 cần GAP §196 từ §14.2-269 bản parent không
  tồn tại); tiền lệ 2 lượt cron 269 (03:35 + 06:35 +07) cũng bỏ qua khi
  parent đóng 268; vòng lặp dời sang lượt 15:35:51 +07. KHÔNG push, KHÔNG
  release/tag, KHÔNG đụng code. Đã append build-loop-log.md + nhật ký ngày.
  Chờ push #12: 70 batch / 166 entry / 155 distinct / 148 file mới +
  oversize 6,4 MB chưa quyết + 3 file bản hiện tại + 6 file polish Giai
  đoạn 1 chưa stage.

## §5. Đánh số CA — F-270-T1-2: T7 ĐỀ XUẤT PHƯƠNG ÁN A (CƠ HỌC #104/#105); PARENT QUYẾT

- **Sự kiện:** theo sched, thứ tự các run vcut-build-loop đã kết thúc sau
  run 269 là: 3f94e90c (sched 1796880951) → run 270 3c285ee6 (sched
  1796891751, đang chạy). (q)-269 của parent gán "CA #104 = run 270" — gán
  này được viết TRONG lúc parent đóng đợt 269, khi run trung gian đã kết
  thúc (05:39:09Z) nhưng chưa được đưa vào bảng CA; T1-270 là luồng đầu
  tiên nêu mâu thuẫn (F-270-T1-2).
- **Tiền lệ ủng hộ phương án A:** (h)-269 parent VỪA CHỌN phương án A cho
  cùng tình huống (25ea70fc = #101, 9ea808fb = #102 — cả hai đều là run cron
  không mở đợt build, 0 spawn); (h)-268 parent ĐÃ tính run 267 (51ca0c5c,
  guard-skip, 0 spawn, 58 s) là CA #99. 3f94e90c cùng loại run với 25ea70fc
  (nhường đóng, 0 spawn, 198 s) và 9ea808fb (guard-skip, 0 spawn, 167 s).
  Quy tắc đếm từ đầu vòng lặp: mọi run cron của job vcut-build-loop theo
  sched đều là case CA (kể cả run TIMEOUT #98/#100 và run guard-skip #99).
  Không có tiền lệ nào "bỏ qua" một run đã kết thúc khỏi bảng CA.
- **Lập luận cho phương án B (giữ (q)-269):** chỉ run MỞ ĐỢT mới tính là
  case CA; 3f94e90c không mở đợt build nên không gán số. Điểm yếu: #99,
  #101, #102 cũng không mở đợt build mà vẫn được tính — phương án B cần
  giải thích lại cả ba (đặc biệt #101/#102 parent vừa phán ở (h)-269 theo
  đúng quy tắc cơ học).
- **T7 ĐỀ XUẤT PHƯƠNG ÁN A** (3f94e90c = #104, run 270 = #105) vì nhất quán
  với tiền lệ #99 + phương án A parent đã chọn ở (h)-269 + quy tắc đếm cơ
  học; (q)-269 gán #104 cho run 270 khi chưa có dữ liệu run trung gian
  trước mặt. **Đây là ĐỀ XUẤT — parent quyết FINAL ở §14.2-270.** T7 không
  tự gán số FINAL.
- **Bảng hệ quả (để parent chọn một dòng, không trộn):**

  | | Phương án A (cơ học) | Phương án B (giữ (q)-269) |
  |---|---|---|
  | #104 | 3f94e90c KHÔNG TÍNH (NHẠY, cf 9, FAILED) | run 270 — CHƯA PHÁN |
  | #105 | run 270 — CHƯA PHÁN | (chưa có — run 270 là #104) |
  | Chuỗi nhạy | 16 → **17** | GIỮ **16** tới khi run 270 phán |
  | Chuỗi SUCCEEDED | 3 → **0 GÃY** (#104 FAILED) | GIỮ **3** tới khi run 270 phán |
  | F-218 | 56 → **57** (#57 = 3f94e90c) | GIỮ **56** tới khi run 270 phán |
  | (c2) | 13 → **14** (cf 9 s — xem caveat biên dưới) | GIỮ **13** |
  | Họ CA | GIỮ **57** (đóng băng — xem caveat dưới) | GIỮ **57** (đóng băng) |
  | Worker đổi muộn (theo số CA) | 15 → **16** | GIỮ **15** |
  | Run trung gian | Có số CA, đếm vào chuỗi | Ghi nhận không-số, ngoài chuỗi |

  Dù parent chọn phương án nào: sub-60 W270 vẫn là **42/504** (định nghĩa
  sub-60 không phụ thuộc số CA — xem §10); event đổi muộn ở 3f94e90c vẫn là
  sự thật trên đĩa (xem §6); F-218 #57 chỉ tồn tại nếu parent đếm run này
  là case CA.
- **CAVEAT (c2) — BIÊN TRÊN 9 s (T1-270 §3 hỏi, T7 kiểm):** định nghĩa đứng
  là khoảng "5..9 s" (parent QUYẾT GIỮ ở (c)-244 — T7-260 §11; T7 KHÔNG tự
  mở rộng, fail-closed). T7 kiểm các case CA #89–#103: cf trong khoảng chỉ
  có #97 (6 s) và #103 (8 s) — KHÔNG có case nào cf-final đúng 5 s hay 9 s
  để khẳng định biên bao hay mở. Ký hiệu "5..9 s" dùng xuyên suốt các đợt
  được đọc theo nghĩa thông thường là bao cả hai đầu ([5,9] trên số nguyên
  giây) — T7 ĐỀ XUẤT +1 (13 → 14) theo cách đọc này, nhưng ghi rõ: **nếu
  parent quyết khoảng mở ở biên trên thì (c2) GIỮ 13** và 3f94e90c không
  phải trường hợp (c2). Parent quyết định nghĩa biên.
- **CAVEAT HỌ CA — CASE FAILED ĐẦU TIÊN SAU KHI ĐÓNG BĂNG:** họ GIỮ 57 =
  32S/17T/8F theo tiền lệ đóng băng (h)-263…(h)-269. T7 KHÔNG tự mở băng.
  Nhưng ghi rõ cho parent: NẾU "F" trong 32S/17T/8F đếm số case failed thì
  một case FAILED mới (#104) cho số học 32S/17T/9F = 58 — mâu thuẫn với
  "GIỮ 57". Parent quyết: giữ đóng băng 57 hay mở băng thành 58 (và khi đó
  định nghĩa lại họ). T7 không có dữ liệu về định nghĩa S/T/F ngoài con số
  32S/17T/8F trong các (h) trước — không suy diễn thêm.

## §6. Worker đổi muộn — CHUỖI 15 LẦN LIÊN TIẾP #89–#103 (PARENT ĐÃ PHÁN) + RUN TRUNG GIAN CŨNG ĐỔI MUỘN

- **Phương pháp (theo brief + bài học đợt 264/265/268/269):** kiểm trực tiếp
  `worker_history_agent_id` + `worker_agent_id` của MỌI run trong chuỗi từ muse.db
  (scheduler.job_runs, 15 run CA #89–#103 + run trung gian + run 270) +
  `created_at` của worker hiện tại lẫn worker-history từ agent.agents (30 agent:
  28 của #89–#103 + 2 của run trung gian — T7-269 đã kiểm 28 agent #89–#100
  + 4 agent 2 run trung gian 269; T7-270 kiểm lại #101/#102/#103 + 2 agent
  run trung gian 270). Không suy diễn ngoài dữ liệu này. Không tin trích
  dẫn — kể cả trích dẫn của chính T7-269.
- **Bảng kiểm (T7-270 kiểm trực tiếp — #101/#102/#103 + run trung gian
  đầy đủ; #89–#100 lấy lại từ T7-269 §6 đã kiểm trực tiếp đợt trước,
  parent đã phán — T7-270 không đọc lại từng agent #89–#100 trong đợt này,
  ghi rõ giới hạn):**

  | CA | run (đợt) | hist (created) | worker hiện tại (created) | claimed-cuối | cf |
  |---|---|---|---|---|---|
  | #89 | d617361b (257) | c95fa4ea (sched) | e7936734 (claimed) | 1796728104 | 50 s |
  | #90 | f07ed8aa (258) | f76b9468 (sched+1) | 7bfa7662 (claimed) | 1796737308 | 47 s |
  | #91 | 83213d9b (259) | c8b2c598 (sched) | 16fde627 (claimed) | 1796750492 | 15 s |
  | #92 | ec9fe94c (260) | 366abaa6 (sched) | 7baada6f (claimed) | 1796759817 | 23 s |
  | #93 | 5a986a49 (261) | aaa91159 (sched) | 1138dcf7 (claimed) | 1796771423 | 12 s |
  | #94 | 31032eed (262) | 3adffb15 (sched) | 6d30df3b (claimed) | 1796781378 | 18 s |
  | #95 | 73bcb82d (263) | 1c48c66d (sched) | 1aa6f35d (claimed) | 1796792836 | 14 s |
  | #96 | 4cc87e3e (264) | 4873a84e (sched) | fb89966d (claimed) | 1796804620 | 12 s |
  | #97 | 7c03d959 (265) | 88f0ef1e (sched) | 3e513d56 (claimed) | 1796815068 | 6 s |
  | #98 | b02b0c7d (266) | 657a24b0 (sched) | 4f4d416c (claimed) | 1796827002 | 14 s |
  | #99 | 51ca0c5c (267) | 10f35c97 (started) | 61e47c7e (claimed) | 1796827071 | 3 s |
  | #100 | d06e2124 (268) | 52422882 (sched) | 9d00a834 (claimed) | 1796848622 | 13 s |
  | #101 | 25ea70fc (—) | 3236d7ca (started+1) | c039a011 (claimed) | 1796849026 | 13 s |
  | #102 | 9ea808fb (—) | b84125b2 (sched) | c9718410 (claimed) | 1796859507 | 11 s |
  | #103 | a683f8d1 (269) | 1e9bcd41 (sched) | 9931c8c5 (claimed) | 1796879803 | 8 s |
  | (?) | 3f94e90c (—) | b8feb44b (sched) | 9c5c9a2e (claimed) | 1796881140 | 9 s |
  | (?) | 3c285ee6 (270) | NULL (đang chạy) | 99f0747d (sched) | = sched | — |

  Đầy đủ: hist NON-NULL cả 15 run #89–#103 + run trung gian; worker hiện
  tại ≠ hist cả 16 run đã kết thúc; worker hiện tại created ĐÚNG bằng
  claimed-cuối cả 16 run (từng giây); hist created ĐÚNG bằng sched 14/16
  run (ngoại lệ #90: sched+1 s — lệch 1 s, ghi nhận từ T7-265; #99: hist
  created = started = sched+65 s — GIẢI THÍCH ĐƯỢC bằng dispatch trễ 65 s;
  25ea70fc: hist created = started+1 s = sched+85 s — GIẢI THÍCH ĐƯỢC bằng
  dispatch trễ 84 s). cf cả 16 run đã kết thúc đều < 60 s
  (50/47/15/23/12/18/14/12/6/14/3/13/13/11/8/9 — KHỚP parent (h) từng đợt +
  §3/§4) → cả 16 đều KHÔNG TÍNH (nếu run trung gian được đếm).
  #101/#102/#103: hist/worker created KHỚP parent (h)-269 từng số; T7-270
  chỉ kiểm lại, không phán lại. 3f94e90c: T7 kiểm trực tiếp lần đầu (worker
  9c5c9a2e created 1796881140 = claimed; hist b8feb44b created 1796880951 =
  sched — T1-270 chỉ ghi hist NON-NULL, chưa kiểm created_at; T7 bổ sung).
- **Kết luận — CHUỖI ĐỔI MUỘN 15 LẦN LIÊN TIẾP #89–#103 (parent đã phán).**
  Worker đổi muộn (worker hiện tại tạo đúng claimed-cuối, khác worker gốc)
  xảy ra ở CẢ 15 đợt liên tiếp + run trung gian (tổng 16 run liên tiếp
  theo sched đều đổi muộn). Đây là mẫu hệ thống (mọi run cron đều được
  claim cuối bởi một agent mới), không phải chuỗi ngẫu nhiên đứt/gãy từng
  đợt. Cách tính chuỗi (15, 16 hay 17) phụ thuộc quyết định đánh số CA ở §5
  + worker run 270 khi kết thúc — parent quyết.
- **TƯƠNG QUAN CŨ ĐÃ CHẾT HẲN (bổ sung T1-268 §4 + T1-269 §4 + T1-270 §4 —
  T7 xác nhận bằng số đo trực tiếp của mình):** nay có **BỐN run
  không-requeue mà hist vẫn NON-NULL** với hist không phải worker của bất
  kỳ run nào: run 267 (#99: 2 event, 0 requeue; hist 10f35c97) + 25ea70fc
  (2 event, 0 requeue; hist 3236d7ca) + 9ea808fb (2 event, 0 requeue; hist
  b84125b2) + **3f94e90c (2 event, 0 requeue; hist b8feb44b)**. T7-270 kiểm
  trực tiếp: run trung gian chỉ có 2 event (dispatched + failed) — 0
  requeue/reattach (xem §4). Tương quan "hist NON-NULL ↔ từng bị requeue"
  ở T1-265 §4 không còn dùng được để suy diễn — parent (h)-268/(h)-269 đã
  ghi nhận cách diễn giải mới; T7 chỉ bổ sung bằng chứng thứ tư.
- **QUAN SÁT MỚI — hist NULL dù run chưa requeue lần nào (run 270):** run
  270 chưa requeue (started = sched, 1 event dispatched) và hist VẪN NULL
  lúc đang chạy (đọc ~08:47Z + ~09:39Z + ~10:09Z). Cùng mẫu run 269 lúc
  T1-269/T7-269 đọc (hist NULL khi đang chạy, NON-NULL sau khi kết thúc) +
  68223e3e. Gợi ý hist được điền lúc run KẾT THÚC, không phải lúc requeue
  — T7 chỉ ghi quan sát, KHÔNG kết luận cơ chế (cần kiểm trên nhiều run kết
  thúc; T1-270 §4 cùng quan sát này).
- **GIỚI HẠN (ghi rõ theo brief các đợt trước):** không có bảng audit nên T7 KHÔNG
  xác định được thời điểm/ngữ nghĩa chính xác của field `worker_history_agent_id`
  ngoài bằng chứng created_at (hist tạo lúc run bắt đầu chạy = worker gốc;
  worker hiện tại tạo đúng claimed-cuối). T7 không suy diễn nguyên nhân đổi worker.
  (Bổ sung từ #99 + 3 run trung gian: cả hist lẫn worker đều là root agent,
  parent NULL — kiểm trực tiếp agent.agents: 61e47c7e/10f35c97,
  c039a011/c9718410, 3236d7ca/b84125b2, 9931c8c5/1e9bcd41,
  9c5c9a2e/b8feb44b — kind root, status shutdown; worker run 270 99f0747d
  kind root, status running.)
- **Theo dõi tiếp ở run 270 (T7-271):** (a) worker run 270 có đổi muộn không
  (worker_history_agent_id khi run kết thúc — hiện NULL vì run đang chạy);
  (b) nếu run 270 đổi muộn nữa → chuỗi thành 16 (phương án B) hay 17
  (phương án A, tính cả run trung gian).

## §7. (m) — GHI NHẬN (T7 không phán; T2-270/T2-271 phán FINAL)

- **(m) #242 = 0 FINAL — PARENT ĐÃ QUYẾT ở (d)-269** (n (m) 128/152 →
  128/153). T7 ghi nhận, không đếm lại.
- **(m) #243–#247 — 5 TRIPLE ĐÃ ĐO (T2-270 §1 ĐỀ XUẤT = 1 FINAL):** legs
  khớp T1/T2-269 từng số (#243 62,290/62,635/62,783; #244 58,556/58,737/
  58,835; #245 48,423/48,530/48,606; #246 61,868/62,075/62,190; #247
  56,822/56,909/56,971 ms). T2-270 đề xuất cả 5 = 1 FINAL (n (m) → 133/158
  nếu parent chấp nhận cả 5 — T2-270 §1). T7 ghi nhận, không đo lại
  (T1/T2 đã đo độc lập, khớp nhau).
- **(m) #248 = 0 FINAL (T2-270 §2 ĐỀ XUẤT):** không run vcut-build-loop nào
  còn sống qua reboot #67 (run gần nhất 9ea808fb đã finished 23:38:38Z
  09/12, trước #67 02:35:07Z); run 269 dispatched tươi trên #248
  @02:35:51.027265Z (eid 14657), không requeue lên #248 — cùng mẫu #242.
  T2-270 đề xuất 0 FINAL (n (m) 133/158 → 133/159). T7 ghi nhận, không đếm lại.
- **(m) #249 = 1 FINAL (T2-270 §2 ĐỀ XUẤT):** triple eids 14664/65/66,
  legs 50,170/50,245/50,280 ms (T1 đo, T56 xác nhận, T7-269 đo trực tiếp
  KHỚP). T2-270 đề xuất 1 FINAL (n (m) 133/159 → 134/160). T7 ghi nhận.
- **(m) #250 — TRIPLE MỚI, T7 ĐO TRỰC TIẾP (KHỚP T2-270 từng số):** run 269
  (a683f8d1) requeue lên #250 sau reboot #69: requeued eid 14685
  @04:53:17.097523Z + dispatched eid 14686 @04:53:17.177207Z + reattached eid
  14687 @04:53:17.284056Z. Btime #250 1796878357 = 04:52:37Z (parent (b)-269;
  T10-269 kiểm trực tiếp 04:53:35Z) → legs **40,098 / 40,177 / 40,284 ms**
  (python3: 40.097,523 / 40.177,207 / 40.284,056 ms). #250 ĐÃ CHẾT 08:28:21Z
  theo #70 → FINAL-eligible; T2-270 ghi quan sát (bàn giao T2-271), T2-270
  KHÔNG phán (m) #250 trong đợt này. T7 KHÔNG phán (m), chỉ đo.
- **(m) #251 = 0 (quan sát sơ bộ, T2-271 phán):** không run vcut-build-loop
  nào còn sống qua reboot #70 (run gần nhất 3f94e90c đã finished 05:39:09Z,
  trước #70 08:28:21Z); run 270 dispatched tươi trên #251 @08:35:51.086659Z
  (eid 14707), không requeue lên #251 tới lúc T7 nộp — cùng mẫu #242/#248.
  #251 CÒN SỐNG lúc T7 nộp → CHƯA FINAL-eligible; T2-271 phán khi #251 chết.
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT 252):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL.

## §8. Boot #251 + #250 — T7 xác minh trực tiếp trên đĩa (0 reboot trong đợt tới lúc nộp)

- **Boot #251: btime 1796891301 = 08:28:21Z 10/12, boot_id
  `39eb89b3-501f-4915-9adc-a7b80b27f974`, kernel 7.0.0-56-generic** (xác minh
  trực tiếp: /proc/sys/kernel/random/boot_id + /proc/stat btime + `uptime -s`
  = 08:28:21Z lúc 08:46:47Z; kiểm lại 09:06Z / 09:15Z / 09:24Z / 09:34Z /
  09:50Z / 10:09Z — KHÔNG ĐỔI; KHỚP brief; KHỚP T01-270 survey 12/12 từng
  số). **#251 CÒN SỐNG lúc T7 nộp (~10:11Z)** — KHÔNG có reboot #71 tới
  lúc nộp.
- **Boot #250: btime 1796878357 = 04:52:37Z 10/12, boot_id
  `398d5f2e-2fea-4e66-9713-6397291b0a0c`** (parent (b)-269; T10-269 kiểm trực
  tiếp 04:53:35Z; T7 ghi nhận, không đo lại — #250 đã chết trước khi đợt mở).
  **#250 ĐÃ CHẾT 08:28:21Z** (reboot #70); sống 12.944 s (04:52:37Z →
  08:28:21Z = 3h35m44s — KHỚP T01-270 + T1-270 từng số). Kernel #250 KHÔNG
  XÁC MINH ĐƯỢC (T01-270 cùng kết luận — không còn nguồn sống nào sau #70;
  T7 đo `uname -r` = 7.0.0-56-generic trên #251 đang sống, không phải #250).
- **Reboot #70 (#250→#251, 08:28:21Z) — T7 GHI NHẬN, KHÔNG PHÁN THẬT/KHÔNG:**
  #70 xảy ra 450 s (7m30s) TRƯỚC khi đợt 270 mở (08:35:51Z); #250 sống
  12.944 s. /tmp WIPE #17 theo T01-270 (T7 không đếm lại trực tiếp — ghi rõ
  nguồn; tiền lệ #69 = wipe #16). #70 giết: (T7 không có dữ liệu — T01-270/
  T1-270 survey; parent quyết). Không có reboot nào khác trong đợt tới lúc
  T7 nộp (khác 269: 1 reboot giữa đợt #68).
- **Chuỗi boot ngắn:** #248 sống 1.017 s → #249 sống 7.233 s → #250 sống
  12.944 s (tăng dần; #247 sống 24.026 s). T7 chỉ ghi bằng chứng;
  parent/T01 phán THẬT/KHÔNG từng reboot + điều tra nguyên nhân nếu cần.

## §9. DECODE tự kiểm — S1/G1/D1a QUAN SÁT + HỢP 2 LẦN QUÉT = 76 FILE / 55 F ỨNG VIÊN; T7 = 0 GHI TRONG CỬA; W1 = 0 CỬA

- **Cửa DECODE-270 (theo probe-270-longA-normal-smoke.log + driver-270.log
  của P3-270 + waiter của chính T7-270 — P3-270 CHƯA công bố LIMITS lúc T7
  nộp, nhưng FILE QUÉT của P3 đã có 09:38Z nên T7 đối chiếu được đầy đủ):**
  - S1 (smoke): marker `DECODE-MEASURING` lên 08:51:37Z (probe log: "co
    DECODE-MEASURING da dat (smoke)" 08:51:37Z; gate sạch, load 2.93 2.29
    1.37 7/493) → smoke KẾT LUẬN 08:53:57Z (probe log: DECODE-END rebuild
    #1–#3 + redecode #2, records 1980, sounding 1086; KẾT LUẬN longA
    300s-gop300-720p-smoke) → smoke exit=0 08:54:55Z → marker xuống trong
    (08:54:51Z, 08:55:11Z] (waiter T7: PRESENT 08:54:51Z; CLEAR 08:55:11Z).
    **Cắt cửa S1 — HAI CÁCH (chỉ khác 1 file, xem đối chiếu dưới):** T7 cắt
    S1 = [08:51:37Z, 08:54:55Z] (marker lên → smoke exit/marker xuống);
    P3 cắt S1 = [08:51:37Z, 08:53:57Z] (marker lên → KẾT LUẬN, như P3-269
    cắt S1 ở KẾT LUẬN 02:52:13Z). S1 ≈ 2m20s (T7) / 2m20s tính từ marker
    lên (P3: 2m20s tới KẾT LUẬN) — cùng bậc S1-269 ~2m09s tới KẾT LUẬN.
    Marker S1 = +15m46s sau mở đợt (08:51:37Z vs 08:35:51Z) — TRỄ hơn mốc
    10 phút (08:45:51Z) đúng ~5m46s (269: S1 TRỄ ~4 phút — P3-270 giải
    thích nếu cần).
  - G1: T7 [08:54:55Z, 08:55:42Z] (~47 s) / P3 [08:53:57Z, 08:55:42Z]
    (~105 s — gồm đoạn 08:53:57–08:54:55Z marker vẫn lên) — NGẮN (G1-269
    49 s theo cách cắt của P3-269; P3-270 phán chính thức; T7 chỉ ghi quan
    sát).
  - D1a: [08:55:42Z, 09:33:10Z] — driver-270 bắt đầu 08:55:42Z trên #251
    (marker DAT; boot 39eb89b3) → long OK att1 09:00:52Z → normal-a OK att1
    09:12:08Z → normal-b OK att1 09:17:53Z → normal-c OK att1 09:26:09Z →
    normal-d OK att1 09:33:09Z → **GO BÌNH THƯỜNG 09:33:10Z** ("MARKER
    DECODE-MEASURING GO (driver-270 ket thuc binh thuong)" + dòng trap "GO
    (trap, driver-270 ket thuc/bi kill)" cùng giây — trap chạy cả khi thoát
    bình thường, cùng mẫu 266/268/269). Toàn bộ 5 pass đều OK att1, 1 driver
    instance duy nhất, KHÔNG reboot nào trong D1a (khác 268: 3 instance, 2
    chết theo reboot; giống 269: 1 instance sạch). D1 đợt này là D1a DUY
    NHẤT (không có D1b/D1c) — P3-270 phán D1 có tính là "DUY NHẤT sạch" như
    265/266/269 không.
- **Lịch sử gate THỰC TẾ của T7-270 (7 marker đúng theo P3-265 §0 —
  repo-1/DECODE-MEASURING, repo-1/W1-ACTIVE, hidden_files/DECODE-MEASURING,
  hidden_files/W1-ACTIVE, round270-t4/DECODE-MEASURING,
  round270-t4/W1-ACTIVE, round270-p3/DECODE-MEASURING):**
  - Gate #1 (kit v1): **CLEAR 08:51:15Z** — trước MỌI lần ghi kit
    (check-gate270.sh + appendix270.py + appendix270.txt, đều 08:51:15Z —
    22 s TRƯỚC khi S1 mở 08:51:37Z).
  - Waiter #1 (poll marker 20 s, log /tmp/waiter270.log, pid 97784, chạy
    từ 08:51:30Z): CLEAR 08:51:30Z (lần poll đầu) → PRESENT 08:51:50Z (lần
    poll đầu thấy marker — khớp probe log marker lên 08:51:37Z) → PRESENT
    liên tục qua S1/G1/D1a → CLEAR 09:33:35Z (GO 09:33:10Z) → CLEAR liên tục
    tới lúc T7 nộp. **Waiter #1 SỐNG tới lúc T7 nộp (không bị giết; không
    có reboot trong đợt). 0 dòng W1 PRESENT trong toàn bộ log waiter**
    (grep trực tiếp ~10:09Z — xem W1 dưới).
  - Gate #2: **CLEAR 09:35:19Z** — trước khi viết script quét + chạy quét
    DECODE (scan270-t7.py + decode-scan270-t7-out.txt, quét 09:35:20Z–
    ~09:38Z, SAU GO 09:33:10Z).
  - Gate #3: **CLEAR 10:11:17Z** — trước khi viết LIMITS này (chỉ đọc DB +
    file quét sau GO, không ghi).
  - **Tổng gate script: 3 lần CLEAR (08:51:15Z + 09:35:19Z + 10:11:17Z) +
    1 waiter (sống trọn đợt). 0 lần ghi nào của T7 rơi vào cửa DECODE-270
    (S1/G1/D1a).**
- **Sổ ghi của T7-270 trong đợt (mtime/birth stat trực tiếp):**
  - `hidden_files/round270-t7/check-gate270.sh` — 08:51:15Z (TRƯỚC S1).
  - `hidden_files/round270-t7/appendix270.py` — 08:51:15Z (TRƯỚC S1; md5
    `165b53703cf66976f0d1df94ce97c234`).
  - `hidden_files/round270-t7/appendix270.txt` — 08:51:15Z (TRƯỚC S1; md5
    `a4cfbdfab84e059615593348f9f33a4e`).
  - `hidden_files/round270-t7/scan270-t7.py` — 09:35:19Z (SAU GO, gate #2
    CLEAR).
  - `hidden_files/round270-t7/decode-scan270-t7-out.txt` — 09:35:20Z–
    ~09:38Z (SAU GO, gate #2 CLEAR).
  - `repo-1/docs/PHASE9_ROUND270_T7_LIMITS.md` — file này (SAU GO bình thường
    09:33:10Z, gate #3 CLEAR).
  - `.done` + `paths-loop/phase9-round270-t7.txt` — tạo SAU khi LIMITS chốt,
    trong cùng exec cuối (gate CLEAR trước mỗi lần tạo — xem cuối §9).
- **KẾT LUẬN TỰ KIỂM: 0 lần ghi của T7-270 rơi vào cửa DECODE-270 — F-270-T7-* = 0.**
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.
- **ĐỐI CHIẾU HAI LẦN QUÉT — KHỚP HOÀN TOÀN Ở MỨC HỢP (T7 quét độc lập
  09:35:20Z, 260.064 file; P3 quét 09:36:28Z, 260.070 file; cùng phạm vi
  hidden_files toàn bộ + repo-1 trừ node_modules/.git; cùng quy ước khoang
  ĐÓNG — file ở giây biên xuất hiện ở cả hai cửa kề):**
  - T7: S1 42 / G1 11 / D1a 28 (thô, gồm file P3 + trùng biên).
    P3: S1 41 / G1 13 / D1a 28 (thô, gồm file P3 + trùng biên).
  - D1a: **KHỚP TUYỆT ĐỐI 28/28** — cùng danh sách từng file.
  - S1/G1: chênh nhau đúng 2 file, GIẢI THÍCH ĐƯỢC HẾT bằng cách cắt cửa
    khác nhau: (a) `round270-p1/run270.sh` (mtime 08:54:09Z) — T7 xếp S1
    (S1 T7 kết thúc 08:54:55Z), P3 xếp G1 (S1 P3 kết thúc 08:53:57Z);
    (b) `round270-p3/audio-probe-270-longA-300s-gop300-720p-smoke.json`
    (birth+mtime 08:53:57Z, giây biên S1/G1 của P3) — P3 liệt kê ở cả S1
    và G1, T7 chỉ liệt kê ở S1 (mtime 08:53:57Z < S1 T7 kết thúc 08:54:55Z,
    không rơi vào G1 T7 [08:54:55Z, 08:55:42Z]).
  - **HỢP (unique) CẢ HAI LẦN QUÉT: 76 file — GIỐNG HỆT NHAU** (T7: 42+11+28
    = 81 thô − 5 trùng biên = 76; P3: 41+13+28 = 82 thô − 6 trùng biên =
    76; cùng tập 76 file từng đường dẫn — T7 đối chiếu trực tiếp hai file
    quét). Chênh tổng file quét (260.064 vs 260.070 = 6 file) là file tạo
    mới giữa hai lần quét (09:35:20Z → 09:36:28Z) — không file nào trong 6
    file đó rơi vào cửa (cả hai quét đều không liệt kê thêm file cửa nào).
  - **Trừ 21 file của chính P3 (0 F theo tiền lệ (d)-268/(n)-269): 76 − 21
    = 55 F ỨNG VIÊN.** Breakdown theo lane (hợp, unique): **T4 32 / P1 16 /
    T01 2 / T10 2 / T56 1 / T8 1 / T9 1** (xem chi tiết dưới). **P3-270 CHƯA
    công bố số F đề xuất trong LIMITS lúc T7 nộp** — số 55 này là T7 tính
    từ hợp hai file quét; P3/T10/parent phán FINAL (tiền lệ 269: parent giữ
    77 F theo hợp 3 lần quét).
- **CHI TIẾT 55 F ỨNG VIÊN (theo lane, hợp unique — P3 phán FINAL từng
  file/caveat):**
  - **T4 — 32 file (S1 28 + G1 4):** S1: burst copy kit 08:52:02Z — 25 file
    (analyze-t4-*.py ×10, b.json, check-classb-t4.sh, check-files-270.sh,
    distinct-seq-270.py, distinct-seq-ledger.json, gate270.sh,
    median-chain-266.json, poll-wait-t4-270.sh, probe121t3-ghost-k7.webkit.mjs,
    run-analyzers-270.sh, run-attempt-270.sh, scan-windows-270.py,
    t4-attempt-inner.sh, tree-md5.txt, vite.t4-temp.config.mjs — birth =
    mtime = 08:52:02Z, tạo mới trong S1, 25 s sau khi S1 mở 08:51:37Z) +
    monitor-270.sh (08:52:27Z) + build-median-chain-270.py (08:52:28Z) +
    trap-fix-test-270.sh (08:52:28Z). G1: chain-t4.log + phase-gate-270.log
    + poll-t4.log (birth 08:55:37Z trong G1, mtime 09:33:27Z/09:37:21Z —
    log tạo trong G1, ghi tiếp sau GO) + postboot-t4-270-gate0wait-i1-2.log
    (birth+mtime 08:55:37Z). **GHI NHẬN:** (q)-269 giao T4-270 sửa
    F-269-T4-2/F-269-T4-3 TRƯỚC khi đợt mở (grep kit tìm `round26[0-9]-t4`)
    + quét DECODE TRƯỚC khi động vào file kit sau GO — nhưng burst copy kit
    08:52:02Z lại rơi VÀO S1 (cùng mẫu F-269-T4-1: 4 file setup trong S1).
    **T4-270 CHƯA NỘP LIMITS lúc T7 nộp** nên chưa có tự báo/giải thích
    của T4 — P3/T10/parent phán (đề xuất: 1 finding F-270-T4-1 cho burst
    copy S1 hay đếm 28 file — parent quyết cách đếm như (n)-269).
    Lưu ý: file `check-classb-t4.sh` + `t4-attempt-inner.sh` nằm trong
    burst 08:52:02Z — T4-270 có sửa 2 đường dẫn stale (F-269-T4-2/3) trong
    lần copy này hay không, T7 không kiểm nội dung (ngoài phạm vi) — T4
    tự báo.
  - **P1 — 16 file (S1 7 + D1a 9):** S1: reseed-scan270.py + skip-270-p1.py
    (birth+mtime 08:53:16Z) + run-tests270.sh + wait-decode270b.sh +
    wait-w1-270.sh (birth+mtime 08:53:23Z) + means-270-p1.py (MTIME
    08:53:02Z, birth 08:47:21Z — sửa trong S1) + run270.sh (MTIME 08:54:09Z,
    birth 08:51:25Z — sửa trong S1; file duy nhất chịu ảnh hưởng của cách
    cắt S1/G1 khác nhau). D1a: 4 file `__pycache__/*.pyc` (birth+mtime
    08:57:06Z — sinh bởi chạy python trong D1a) + compare-270-p1-seek-runB.mjs
    + compare-270-p1-seek-runL.mjs + compare-270-p1-seek.mjs +
    compare-270-p1.mjs (MTIME 08:56:47Z, birth 08:51:25Z — sửa trong D1a) +
    probe-270-p1-parity.mjs (MTIME 08:56:56Z, birth 08:51:25Z — sửa trong
    D1a). **GHI NHẬN: P1-270 LIMITS bản 09:34Z (6.549 B) KHÔNG có mục tự báo
    DECODE** — P1 có thể sửa bổ sung sau; T7 chỉ ghi mtime trên đĩa, P3/
    T10/parent phán F. **0 file repo-1 nào trong mọi cửa** (cả 16 file P1
    đều ở hidden_files — không có sửa source trong cửa DECODE đợt này,
    khác 269: 9 file repo-1 trong cửa).
  - **T01 — 2 file (S1):** build-gap-270.py (birth+mtime 08:51:58Z) +
    gap-append-270-draft.md (birth+mtime 08:52:17Z). T01-270 LIMITS nộp
    09:44Z (23.701 B) — T7 chưa đối chiếu mục tự báo DECODE của T01 (T01
    ghi GAP §196 append 09:40:56Z sau GO + gate CLEAR — ngoài cửa).
  - **T10 — 2 file (G1 1 + D1a 1):** xcheck-270-t10-anchor.txt (MTIME
    08:55:19Z trong G1, birth 08:48:26Z) + wait-threads-270.log (MTIME
    09:18:45Z trong D1a, birth 08:48:38Z). T10-270 chưa nộp LIMITS/aggregate
    lúc T7 nộp — T10 tự báo/giải thích khi đóng.
  - **T56 — 1 file (S1):** t56-postboot-poll2-39eb89b3.log (birth+mtime
    08:51:37Z–08:51:38Z — log poll postboot, tạo đúng giây S1 mở).
    T56-270 chưa nộp LIMITS lúc T7 nộp.
  - **T8 — 1 file (S1):** test-o8gate-glob-270t8.sh (birth+mtime 08:52:15Z).
    T8-270 chưa nộp LIMITS lúc T7 nộp.
  - **T9 — 1 file (D1a) — CAVEAT DAEMON-APPEND, ĐỀ XUẤT 0 F:** 
    `round265-t9/b2-spikes.log` (MTIME 09:32:56Z trong D1a, birth
    2026-12-09 08:41:45Z — log daemon b2watch ghi liên tục, append 1 dòng
    spike; KHÔNG phải ghi tay). T9-270 tự báo caveat 0 F theo tiền lệ
    (7)-264 + (n)-269 (`replay-watch-269.log` caveat 0 F) — T7 đồng ý đây là
    cùng cơ chế (log daemon liên tục; mtime kẹt trong D1a lúc quét là may
    rủi thời điểm — ở 269 không có spike nào 03:29:41–03:31:53Z nên mtime
    trôi ra ngoài D1a; ở 270 không có spike nào 09:33:10–09:36:28Z nên
    mtime còn kẹt trong D1a). **Parent quyết caveat 0 F hay tính 1 F.**
    Nếu parent tính: 55 → 56; nếu caveat: 55 → 54 (trừ dòng daemon này).
    T7 trình bày cả hai phương án, KHÔNG tự trừ.
  - **P3 — 21 file (0 F theo tiền lệ):** smoke270-run.log,
    probe-270-longA-normal-smoke.log, audio-probe-...-smoke.json (S1);
    early-rate270.log, early-rate-watcher270-nohup.out, driver-270-nohup.out,
    probe-270-longA-normal-long.log, driver-270.log (G1/D1a — trùng biên);
    audio-probe normal-long/a/b/c/d JSONs (5), probe normal-a/b/c/d logs
    (4), SAMPLER270-ON, conc270-b/c/d logs (3) (D1a). Đây là đo lường
    DECODE chính nó — không phải lane ngoài.
  - **T1/T2/P2/P4/T5/T7 — 0 file trong mọi cửa** (kiểm chứng trên đĩa từ
    hợp hai lần quét; T1/T2 đã nộp LIMITS sau GO + gate CLEAR; P2/P4/T5
    chưa nộp LIMITS lúc T7 nộp nhưng không có file nào của họ trong quét).
- **W1-270: 0 CỬA tới lúc T7 nộp (10:11Z).** Waiter T7: 0 dòng W1 PRESENT
  trong toàn bộ log (poll 20 s từ 08:51:30Z; grep trực tiếp ~10:09Z).
  T9-270 v1 (09:53Z) cùng kết luận: 0 cửa tới 09:49Z; poller T4 chạy từ
  08:54:51Z (poll 45 s, deadline 11:00:00Z, ngân sách 3 attempt), gate chưa
  mở (poll #69 09:46:48Z: blockers=3, lock t56-round270 pid 181635 port
  5490); `chain-t4.log` chưa có dòng attempt nào. **CAVEAT: cửa W1 có thể
  mở SAU khi T7 nộp (trước hạn cứng 11:35:51Z)** — T9-270 nộp bản FINAL sau
  FREEZE; T10-270/parent theo dõi và phán chuỗi 0-vi-phạm W1. Chuỗi
  0-vi-phạm W1 GIỮ 0 sau đợt 269 (có vi phạm kiểu P2/T56/T8 — xem
  (o)-269); T7 KHÔNG tự ghi chuỗi.
- **Tự kiểm appendix270.py: 27 check, 0 FAIL** (`hidden_files/round270-t7/
  appendix270.py` + `appendix270.txt` — snapshot 08:51:15Z; boot #251 lúc
  snapshot; md5 KHÔNG ĐỔI: appendix270.py `165b53703cf66976f0d1df94ce97c234`,
  appendix270.txt `a4cfbdfab84e059615593348f9f33a4e`).
- **Kit + cờ nộp:** kit `hidden_files/round270-t7/` (check-gate270.sh +
  appendix270.py + appendix270.txt + scan270-t7.py +
  decode-scan270-t7-out.txt). Nộp 3 cờ: (1)
  `repo-1/docs/PHASE9_ROUND270_T7_LIMITS.md` (file này), (2) cùng tên +
  `.done` (0 B, tạo SAU khi LIMITS chốt, trong cùng exec), (3)
  `repo-1-push/paths-loop/phase9-round270-t7.txt` (NUL-delimited, trailing
  NUL, chỉ file text — LIMITS + .done).

## §10. Backfill / phantom / sub-60 — LẦN ĐỌC #18 (T7 đọc độc lập, KHỚP T1-270 từng số)

- **Đọc mới của T7 (~08:47–08:53Z 10/12/2026, muse.db trực tiếp):** trio chỉ
  còn 1 hàng (99f456df), vẫn NULL claimed; add274a7 0 hàng. T1-270 đọc cùng
  cửa sổ (~08:52–09:00Z) và công bố lần đọc #18 — **T7 KHỚP T1-270 từng số
  dưới đây** (hai lần đọc độc lập, cùng kết quả). T7 không tự gán số lần
  đọc mới (lần đọc #18 là của T1-270 theo bàn giao; T7 chỉ xác nhận lại).
  T1-270 đọc kiểm lại cuối ~10:00Z: KHÔNG đổi (T1-270 LIMITS bản cuối
  44.384 B).
- **Backfill revert VẪN ĐỨNG trên 1 run trio còn lại (F-270-T1-1 — T7 xác
  nhận):**

  | run | sched | started_at | finished_at | worker_claimed_at | status |
  |---|---|---|---|---|---|
  | 356a3fa1-8cad-444c-bf4a-c59a079c1548 | 1796254551 | — | — | — | **ĐÃ BỊ PRUNE (0 hàng, từ #17)** |
  | add274a7-748a-488d-9fc4-e3271fb619d9 | 1796276151 | — | — | — | **ĐÃ BỊ PRUNE (0 hàng) — MỚI đợt này** |
  | 99f456df-6133-47e9-bbc0-909e6808b355 | 1796297751 | NULL | 1796298109 (= 03/12 11:41:49Z) | **NULL** | succeeded |

  Run còn lại KHÔNG ĐỔI so với lần đọc #17 (finished 1796298109;
  started_at VẪN NULL; attempt = 1 — giống hệt T1-269/T1-270).
  **add274a7 ĐÃ BỊ PRUNE — lần thứ hai prune chạm tới trio:** T7 kiểm trực
  tiếp ~08:52Z: `job_runs WHERE run_id LIKE 'add274a7%'` = **0 hàng**;
  `scheduler.events WHERE run_id LIKE 'add274a7%'` = **0 hàng** (cả events
  gốc cũng bị prune — KHỚP T1-270 Query 1b). Lần đọc #17 (~02:43Z 10/12) run
  này vẫn còn hàng (claimed NULL). Prune xảy ra trong khoảng 02:43Z →
  08:52Z 10/12 (~6h09m).
  Hệ quả phương pháp (T7 đồng ý với T1-270 §1): **revert chỉ còn kiểm chứng
  được trên 1/3 run trio.** Với 356a3fa1/add274a7, không còn quan sát được
  trạng thái claimed — không thể khẳng định chúng "vẫn NULL" hay "đã bị điền
  rồi prune"; T7 ghi đúng giới hạn này, KHÔNG suy diễn. Verdict "revert vẫn
  đứng" từ nay chỉ áp cho 99f456df. Lần đọc #18 là lần thứ mười lăm liên
  tiếp ghi NULL ổn định sau REVERT #2 (255 → … → 266 → 268 → 269 → 270;
  đợt 267 không có lần đọc T1 trên đĩa). Chưa có FILL #3.
  Dự báo prune tiếp theo: 99f456df (sched 1796297751) nay là run CŨ NHẤT
  trong bảng job_runs (xem F-219) và là phantom cũ nhất còn lại — ứng viên
  prune tiếp theo khi cửa sổ trượt; T1-271 kiểm lại. Khi đó trio sẽ không
  còn run nào quan sát được và phương pháp đọc backfill phải đổi (T1-270
  đã ghi nhận trước).
- **`claimed = finished`: 0 hàng** trong toàn bảng job vcut-build-loop
  (T7 query trực tiếp ~08:52Z) — không còn dấu vết nào của giá trị điền ở
  bất kỳ run nào. KHỚP T1-270.
- **Phantom: 5** (GIẢM 7 → 5 so với 269 — do prune HAI run, KHÔNG phải lật
  trạng thái). started-NULL succeeded = 6 hàng = 5 phantom (claimed NULL) +
  1 claim thật (68223e3e — claimed = sched 1796373351, KHÔNG đổi).
  Hai run **add274a7, e0389492 ĐÃ BỊ PRUNE khỏi `job_runs`**
  (T7 query theo run_id = 0 hàng cả hai lúc ~08:52Z; add274a7 kiểm thêm
  events = 0 hàng; e0389492 T1-270 kiểm events = 0 hàng).
  Cả hai đều là hai phantom CŨ NHẤT còn lại ở lần đọc #17 — prune đi theo
  thứ tự cũ-trước, đúng mẫu các đợt trước; lần này prune 2 run trong ~6h09m
  (so với 3 run/~9h ở #17 — T7 ghi nhận, không suy diễn nguyên nhân).
  Danh sách phantom đầy đủ (5 run): **99f456df** (trio còn lại),
  54b0e78e, 9b388b86, 7fc40a80, e0a643e7. KHỚP T1-270 §3 từng run.
  Cơ chế prune (T7 kiểm độc lập): cửa sổ giữ job_runs trượt đúng 2 slot
  (oldest sched 1796276151 → 1796297751 = +21.600 s; xem F-219) — đúng 2
  sched bị prune (1796276151 / 1796286951). Prune = trượt cửa sổ giữ, không
  phải xóa chọn lọc.
- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60 thuộc T7): 42 run /
  tổng cf 504.** Cộng tay kiểm lại bằng python3 trên 42 số hạng = **504** —
  KHỚP query (T7 query trực tiếp ~08:53Z, 42 hàng; T1-270 Query 4 cũng 42
  hàng / 504 — hai lần đọc độc lập khớp nhau; appendix270.py assert lại
  tổng 487 + 8 + 9 = 504).
  Danh sách sub-60 đầy đủ (42 run, theo sched): c3b5a9be 9, d7b65d91 8,
  94cbe5fa 5, 70303ecd 5, c2d2b185 8, c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17,
  4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5,
  91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7,
  be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12,
  d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18,
  73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, **d06e2124 13,
  25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9**.
  Đối chiếu thay đổi so với T1-269 (40 / 487): 487 + 8 + 9 = **504**;
  40 + 2 = **42** — KHỚP. Hai run mới = đúng hai run kết thúc sau lần đọc
  #17 (a683f8d1 SUCCEEDED sau #17; 3f94e90c FAILED sau #17). Không có run
  nào bị prune khỏi sub-60 lần này (cả 40 run cũ vẫn còn hàng). **W270 =
  42 / 504** (đừng lấy nhầm W269 = 40 / 487).
  Query sub-60 KHÔNG lọc status (định nghĩa đứng từ T1-262 §3): query lần
  này trả đúng 42 hàng (**37 succeeded + 4 timeout** c1d8e8b8/8bdc2bf4/
  b02b0c7d/d06e2124, cf 18/17/14/13 **+ 1 failed** 3f94e90c cf 9 — T7 query
  GROUP BY trực tiếp). **ĐÍNH CHÍNH T1-270 §3:** T1 ghi "38 succeeded" —
  SAI (38+4+1 = 43 ≠ 42); đúng là 37 succeeded. Số W270 đứng: **42/504**.
- **GAP §112 — rà lại, KHÔNG sửa:** §112 vẫn là snapshot lịch sử đợt 183,
  đúng sau đợt 269 (T1-270 §3 kết luận; T7 không kiểm lại từng số §112 —
  ngoài phạm vi brief T7-270). KHÔNG còn nợ cập nhật nào từ các đợt
  trước đối với §112. Paths đợt này: 2 entry (LIMITS + .done, không có GAP).

## §11. Nguồn + provenance + F-219 + đính chính các lane khác

- agg-269 BẢN PARENT (neo brief §14.2-269, agg 132.971 B / `52244a9d`, ĐỢT
  SẠCH #48; (q) parent-269 = 71): r269 = 14/36/36/29; 204–269 =
  832/3.360/3.148/3.102; (h) CA #101 = 25ea70fc KHÔNG TÍNH (cf-final 13 s,
  NHẠY; chuỗi nhạy 13 → 14; SUCCEEDED 0 → 1; F-218 53 → 54; (c2) GIỮ 12);
  CA #102 = 9ea808fb KHÔNG TÍNH (cf-final 11 s, NHẠY; chuỗi nhạy 14 → 15;
  SUCCEEDED 1 → 2; F-218 54 → 55; (c2) GIỮ 12); CA #103 = run 269 KHÔNG
  TÍNH (cf-final 8 s, NHẠY; chuỗi nhạy 15 → 16; SUCCEEDED 2 → 3; F-218
  55 → 56; (c2) 12 → 13); worker đổi muộn 12 → 15; họ CA GIỮ 57 (đóng
  băng); Backfill VẪN REVERT (đọc #17, lần NULL thứ 14 liên tiếp sau
  REVERT #2); Phantom 10 → 7; Sub-60 W269 40 run / tổng cf 487; F-219 giữ
  neo (h)-262; Spawn đợt 269 = 14 (sid 2972–2985); **CA #104 = run 270 —
  nay mâu thuẫn F-270-T1-2 (xem §5; parent quyết).**
- T7-269 LIMITS (nộp 03:41:51Z 10/12): bảng worker #89–#100 + CA #101/#102
  đề xuất + CA #99/#100 kiểm lại + DECODE-269 quan sát — T7-270 kiểm lại
  trực tiếp #101/#102/#103 KHỚP parent (h)-269 từng số (xem §3/§6; riêng
  started #103 đã viết lại thêm lần 2 theo #69 — T7-270 ghi nhận ở §3).
- T1-270 LIMITS (44.384 B, .done 10:01Z — BẢN CUỐI, sau 2 lần sửa: 42.167 B
  lúc 09:37Z → 44.053 B lúc 09:59Z → 44.384 B lúc 10:00Z): lần đọc #18 +
  F-270-T1-1 (prune add274a7) + F-270-T1-2 (đánh số CA) + đánh giá arm L +
  xác minh rect-fix. T7 KHỚP T1-270 từng số backfill/phantom/sub-60/(m)
  #250 legs/worker #101–#103/run trung gian (xem §6/§7/§10); T7 KHÔNG
  trích số arm L/rect-fix (ngoài phạm vi brief T7-270). **ĐÍNH CHÍNH (1):
  T1-270 §3 ghi sub-60 "38 succeeded" — SAI, đúng là 37 succeeded** (xem
  §10; T1 không sửa qua 2 lần sửa bản sau — bản cuối 10:00Z vẫn ghi 38).
- T2-270 LIMITS (27.682 B, .done 09:38Z): (m) #243–#247 = 1 FINAL (đề xuất)
  + (m) #248 = 0 FINAL + (m) #249 = 1 FINAL (đề xuất) + (m) #250 triple
  quan sát (legs KHỚP T7 từng số) + ENOSPC #248 UNDETERMINED / #249 = 0
  FINAL + OUTAGE cửa 269 (T2 phán). T7 ghi nhận, không phán thay (OUTAGE/
  ENOSPC/(m) thuộc T2/parent). T2 = 0 file trong mọi cửa DECODE (hợp hai
  lần quét — xem §9).
- T5-270 LIMITS (44.084 B, .done 09:44Z): pin #249 = KĐDK FINAL (T5 phán)
  + Replay #249 FULL FINAL + POSTBOOT #249 PASS FINAL (kiểm lại, khớp
  parent (g)-269) + RAM-min 269 ĐẦY ĐỦ 244.820/269.316 (112/112 mẫu) +
  E-247 GIỮ 21 + pin #250 KHÔNG CÓ DỮ LIỆU + pin #251 sơ bộ. T7 ghi nhận,
  không phán thay (pin/Replay/RAM-min thuộc T5/parent). **ĐÍNH CHÍNH (2):
  T5-270 header ghi "(q) parent-269 = 70" — SAI, đúng là 71**
  ((q) T10-269 = 70 → parent-269 = 71 — xem §14.2-269 (q); T5 lấy nhầm số
  của T10). **ĐÍNH CHÍNH (3) — T5-270 §6d(1): (f)-269 ghi "CEIL run 3 mẫu
  04:46:26–04:48:26Z" cho #249 — SAI; thật là 5 mẫu 04:44:26–04:48:26Z
  (main) / 04:44:22–04:48:22Z (live)** (T5 grep trực tiếp cả hai log thô:
  5 dòng `balloon_kB=6443824`; T9-270 profile + T5 analyzer + xcheck đều
  cho 5; T9-269 kiểm 04:49:05Z chỉ nhìn 3 mẫu cuối). Hướng verdict KĐDK
  không đổi (run 5 vẫn < 10, kết thúc 4 phút trước khi chết, mẫu cuối đứng
  yên) — parent sửa (f)-269 khi trích lại.
- T9-270 LIMITS (36.812 B, .done 09:53Z — BẢN v1, FINAL sau FREEZE): 0 file
  ghi tay trong cửa DECODE + b2-spikes.log caveat daemon-append 0 F (xem
  §9) + W1-270 0 cửa tới 09:49Z + F-269-T9-1/2/3 KHÔNG tái phát. T7 KHỚP
  T9-270 về file quét P3 (S1 41/G1 13/D1a 28) + cửa W1 (0 cửa) + caveat
  b2-spikes.log (cùng tiền lệ). T9-270 FINAL sau FREEZE bổ sung RAM-min
  270/B2 #80/live #88 ĐÓNG BĂNG + cửa W1 (nếu mở sau 09:49Z).
- T01-270 LIMITS (23.701 B, .done 09:44Z): boot #251 survey 12/12 + GAP
  §196 append 09:40:56Z (sau GO + gate CLEAR; GAP 2.441.663 B / `1faf29c9`
  → 2.483.802 B / `6b59f869`; 3.629 → 3.651 dòng; header §196 dòng 3630 —
  trích chỉ từ §14.2-269 bản parent thật) + /tmp WIPE #17. T7 KHỚP T01-270
  từng số boot #251/#250 (xem §8). T01 chỉ BÁO CÁO reboot #70, KHÔNG phán
  THẬT/KHÔNG — parent quyết.
- P1-270 LIMITS (6.549 B, 09:34Z — CHƯA .done lúc T7 nộp): bản sớm, chưa có
  mục tự báo DECODE (xem §9). P1 có thể sửa bổ sung sau; T7 chỉ ghi mtime
  trên đĩa lúc nộp.
- P3-270 `decode-scan270-out.txt` (quét 09:36:28Z, 260.070 file): S1 41 /
  G1 13 / D1a 28 — T7 đối chiếu trực tiếp, hợp với quét T7 = 76 unique /
  55 F ứng viên (xem §9). **LƯU Ý SUÝT LỖI:** file `decode-scan270.py` của
  P3 lúc T7 đọc (~09:34Z) vẫn mang WINDOWS của đợt 269 (1796871004…) —
  P3 đã sửa cửa thành 270 TRƯỚC khi quét (file mtime 09:36Z; header file
  quét ghi đúng cửa 270) nên output quét ĐÚNG — T7 ghi nhận để các đợt sau
  kiểm cửa quét trước khi chạy, không tính là lỗi P3.
- P3-270/P4-270/T4-270/T56-270/T8-270 CHƯA NỘP LIMITS lúc T7 nộp (10:11Z)
  — T7 đã đối chiếu xong với FILE QUÉT của P3 (không chờ LIMITS P3); đối
  chiếu đầy đủ theo nhóm (đặc biệt tự báo của T4 về burst copy S1 28 file
  + tự báo của P1 về 16 file + tự báo của T10/T56/T8/T01) thuộc
  T10-270/parent khi các lane đã công bố.
- driver-270.log (P3-270): 8 dòng — bắt đầu 08:55:42Z boot 39eb89b3, marker
  DAT 08:55:42Z, 5/5 pass OK att1 (long 09:00:52Z, normal-a 09:12:08Z,
  normal-b 09:17:53Z, normal-c 09:26:09Z, normal-d 09:33:09Z), GO bình
  thường + trap GO 09:33:10Z. P3-270 phán S1/G1/D1 chính thức + quét DECODE.
- probe-270-longA-normal-smoke.log (P3-270): gate sạch 08:51:37Z ("co
  DECODE-MEASURING da dat (smoke)"); KẾT LUẬN 08:53:57Z (records 1980,
  sounding 1086; DECODE-END rebuild #1–#3 + redecode #2); exit=0 08:54:55Z.
- **F-219 — GIỮ NEO (h)-262 (55 run, cửa sổ 594.000 s = 6,875 ngày):**
  job_runs vcut-build-loop nay có 55 run, sched cũ nhất 1796297751 (=
  99f456df), mới nhất 1796891751 (= run 270); cửa sổ 594.000 s — KHÔNG ĐỔI
  so với (h)-269 (55 run / 594.000 s); oldest trượt +21.600 s (2 slot:
  prune add274a7 1796276151 + e0389492 1796286951) và newest trượt +21.600 s
  (thêm 3f94e90c 1796880951 + run 270 1796891751) — cửa sổ trượt tịnh tiến,
  không đổi độ dài. Prune = trượt cửa sổ giữ, không phải xóa chọn lọc.
- **Tiền lệ 25ea70fc "Spawn T10-268b" (parent (p)(18)-269):** mâu thuẫn
  result_summary vs subagent_spawns = 0 + không có kit `round268-t10b/`
  VẪN CHƯA NGÃ NGŨ — không có dữ liệu mới đợt này; không ảnh hưởng verdict
  CA. T7 không mở lại.
