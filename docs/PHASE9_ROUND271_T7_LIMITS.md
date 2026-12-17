# PHASE9 ROUND 271 — T7 LIMITS (CA #106 = RUN TRUNG GIAN 8b061543 + RUN 271 CHƯA PHÁN + WORKER ĐỔI MUỘN 17→18 + BACKFILL ĐỌC #19 + SUB-60 W271 44/529)

Đợt 271 — đợt thứ 78 thực chạy theo hướng mới (đợt 270 đã đóng hẳn, parent §14.2-270, KHÔNG SẠCH).
Mở đợt: 14:35:51Z 10/12/2026 (21:35:51 +07), run c96e34e4. Hạn cứng:
17:35:51Z (00:35:51 +07 11/12). Hạn nộp sớm: ~16:35:51Z (FREEZE).
Boot lúc mở đợt: #253 (btime 1796913106 = 14:31:46Z, boot_id
`ce8080be-2d4a-4c26-98f1-917a37bf4c2a`, kernel 7.0.0-56-generic — T7 xác minh
trực tiếp từ /proc/sys/kernel/random/boot_id + /proc/stat btime + uptime -s lúc
14:42:51Z, kiểm lại 15:37:23Z — KHÔNG ĐỔI, KHÔNG có reboot mới trong đợt tới lúc
nộp; reboot #72 #252→#253 ~4 phút TRƯỚC khi đợt mở; #252 sống 14.514 s).
Nguồn: muse.db đọc tươi ~14:40Z – 15:37Z 10/12/2026 (scheduler.job_runs /
scheduler.events / scheduler.terminal_signals / agent.agents /
agent.subagent_spawns) + kiểm trực tiếp trên đĩa (boot_id, btime, uptime -s,
marker, driver-271.log, probe log P3-271, file quét DECODE của P3-270) +
§14.2-270 BẢN PARENT (neo brief: CA #104/#105 parent đã phán, F-218 58,
(c2) 14, worker đổi muộn 17, (q) parent-270 = 73) + T7-270 LIMITS +
T1-271 LIMITS + T2-271 LIMITS (12.233 B, .done 14:47Z) + tự kiểm
`hidden_files/round271-t7/appendix271.py` (27 check, 0 FAIL — sau 1 lần sửa
dòng phantom, xem §9).
Phạm vi brief T7-271: (1) CA #106 (run 271) — NHƯNG T7 phát hiện một run cron
trung gian 8b061543 đã kết thúc GIỮA run 270 và run 271 (xem §1/§5,
**F-271-T7-1** — cùng mẫu F-270-T1-2); T7 trình bày ĐẦY ĐỦ cả hai phương án,
đề xuất phương án A (cơ học), PARENT QUYẾT ở §14.2-271; (2) worker đổi muộn —
kiểm trực tiếp worker_history_agent_id các run CA #104/#105/#106 + run 271;
(3) backfill/phantom/sub-60 — T7 đọc độc lập lần đọc #19, KHỚP T1-271 từng số
(xem §10); (4) DECODE tự kiểm — T7 = 0 file trong mọi cửa (xem §9); W1 = 0 cửa
tới lúc nộp.
**P1/T01/T1/T2/T5-271 ĐÃ NỘP LIMITS lúc T7 nộp (15:38Z)** — T7 đối chiếu chéo
với T1-271 (backfill/sub-60) + T2-271 (run trung gian 8b061543); các lane còn
lại đối chiếu theo nhóm thuộc T10-271/parent khi đã công bố. P3-271 CHƯA công
bố số DECODE FINAL lúc T7 nộp — T7 chỉ ghi cửa sổ DECODE-271 quan sát được
từ probe/driver log (P3 phán FINAL).

## §1. Verdict — CA #106 = RUN TRUNG GIAN 8b061543 ĐỀ XUẤT KHÔNG TÍNH (NHẠY, cf 12 s); RUN 271 = CA #107 CHƯA PHÁN (ĐANG CHẠY); WORKER ĐỔI MUỘN 17→18; BACKFILL ĐỌC #19; T7 = 0 FILE TRONG CỬA DECODE

- **CA #106 — RUN TRUNG GIAN 8b061543 (PHƯƠNG ÁN A, ĐỀ XUẤT) — KHÔNG TÍNH
  (NHẠY, cf-final 12 s, SUCCEEDED).** rid
  `8b061543-562f-4fed-a686-a8ce156ca5ed`; sched 1796902551 = **11:35:51Z 10/12**
  (18:35:51 +07 — slot 3h sau slot 270, đúng lịch cron); status **succeeded**;
  finished 1796902628 = **11:37:08Z**; claimed-cuối 1796902616 = **11:36:56Z**;
  **cf-final = 12 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
  **NHẠY:** cf không-viết-lại = finished − sched = 77 s (≥ 60 → TÍNH) —
  verdict ĐỔI CHIỀU theo viết-lại (GIỐNG #89–#105). **(c2):** cf 12 s —
  NGOÀI khoảng [5,9] → (c2) GIỮ 14 (xem §5). started_at_utc 1796902551 =
  sched (dispatch ĐÚNG GIỜ, không trễ). Runtime = finished − started =
  **77 s**. 2 event: dispatched eid 14740 @11:35:51.057Z (detail "scheduled")
  = sched +0,057 s; succeeded eid 14741 @11:37:08.342Z (detail rỗng) =
  finished +0,342 s. Terminal signal notify_main_agent @11:37:08.245Z
  (message = báo cáo lượt cron bỏ qua đợt mới vì parent đang đóng 270).
  **CLAIMED-CUỐI KHÔNG CÓ EVENT (±2 s: 0 event — T7 kiểm trực tiếp):**
  query scheduler.events trong [11:36:54Z, 11:36:58Z] trả 0 hàng (~14:40Z).
  Event gần nhất TRƯỚC: dispatched eid 14740 @11:35:51.057Z (−64,943 s so với
  claimed-cuối); event gần nhất SAU: succeeded eid 14741 @11:37:08.342Z
  (+12,342 s so với claimed-cuối; = finished +0,342 s) — event terminal CỦA
  CHÍNH RUN ĐÓ (khẳng định finished đã claim, không mâu thuẫn với nó — bài
  học (p)(25)-270; nó nằm NGOÀI cửa ±2 s nên không ảnh hưởng kết luận 0-event
  trong cửa). → Điều kiện "viết-lại-không-event" của F-218 THỎA đối với
  8b061543 — **NẾU parent đếm run này là case CA thì F-218 58 → 59
  (case #59 = 8b061543).**
  Worker đổi muộn (xem §6): hist `9b6b2950-c96d-4054-9627-2bef551b5e21`
  (created 1796902551 = sched) NON-NULL + worker hiện tại
  `7abd9ac9-91bd-4b71-80f1-44e83c1913a6` (created 1796902616 = claimed-cuối
  đúng từng giây) → CÓ đổi muộn theo đúng tiêu chí. Worker 7abd9ac9 spawn
  **0** lần (agent.subagent_spawns COUNT = 0 theo parent_agent_id). Cả hist
  lẫn worker đều kind root, parent NULL, status shutdown (kiểm trực tiếp
  agent.agents).
  result_summary (T7 đọc trực tiếp toàn văn): lượt cron 18:35:51 +07 "đã BỎ
  QUA đợt mới" — parent đang đóng đợt 270 ở main chat (prep agent soạn nháp
  §14.2-270 đang chạy; thư mục `hidden_files/round270-parent-close-REAL-PARENT/`
  vừa tạo 18:36 +07 với rr270-count.py + rr270-count.out); không spawn đợt
  271 — T01-271 cần GAP §197 từ §14.2-270 bản parent (chưa có); tiền lệ cron
  270 bỏ qua khi parent đang đóng 269; vòng lặp dời sang lượt 21:35:51 +07.
  KHÔNG push, KHÔNG release/tag, KHÔNG đụng code. Đã ghi build-loop-log.md +
  nhật ký ngày. Chờ push #12: 85 batch / 201 entry / 189 distinct / 179 file
  mới (264+265+266+268+269+270). **T2-271 xác nhận độc lập run này** (LIMITS
  T2-271 §-caveat: dispatched eid 14740 @11:35:51.057Z, succeeded eid 14741
  @11:37:08.342Z, 77 s — KHỚP T7 từng số; T2 không gán số CA — ngoài lane T2).
- **MÂU THUẪN ĐÁNH SỐ — F-271-T7-1 (T7 nêu, cùng mẫu F-270-T1-2):** (q)-270
  của parent giao "T7-271 phán CA #106" — với run 271 = #106 ngầm định —
  nhưng run vcut-build-loop 8b061543 (sched 11:35:51Z) đã kết thúc GIỮA run
  270 và run 271. Đếm cơ học theo sched (tiền lệ #99 + phương án A parent đã
  CHỌN ở (h)-269 cho #101/#102 và ở (h)-270 cho #104/#105) thì **8b061543 =
  CA #106, run 271 = CA #107**. Run 271 đang chạy → #107 CHƯA PHÁN (xem §2).
  T7 ĐỀ XUẤT phương án A — parent quyết FINAL ở §14.2-271 (xem §5).
- **Nếu parent chấp nhận phương án A cho #106:** chuỗi nhạy **18 → 19**
  (8b061543 NHẠY: cf không-viết-lại 77 s ≥ 60 → TÍNH, cf-final 12 s < 60 →
  KHÔNG TÍNH); chuỗi SUCCEEDED **1 → 2** (#106 SUCCEEDED — sau #105 = 1);
  họ CA **GIỮ 57 = 32S/17T/8F** (tiền lệ đóng băng — case mới không gia nhập
  họ đóng băng; 8b061543 là SUCCEEDED nên KHÔNG có caveat F như #104);
  **F-218 58 → 59** (case #59 = 8b061543; 0 event quanh claimed-cuối —
  T7 kiểm trực tiếp, xem §4); **(c2) GIỮ 14** (cf 12 s ngoài [5,9]);
  worker đổi muộn (theo số CA) **17 → 18** (8b061543 đổi muộn theo đúng tiêu
  chí — xem §6).
- **Nếu parent giữ (q)-270 (phương án B):** run 271 = #106 (CHƯA PHÁN —
  đang chạy); 8b061543 ghi nhận là "run cron không-đợt, không gán số CA" —
  mọi chuỗi GIỮ nguyên (nhạy 18, SUCCEEDED 1, F-218 58, (c2) 14, worker đổi
  muộn 17) cho tới khi run 271 kết thúc; nhưng khi đó cần giải thích lại vì
  sao #99/#101/#102/#104 (run cron không mở đợt, 0 spawn) lại được tính
  (xem §5). **Lưu ý:** worker của lượt 18:35:51 +07 tự gọi lượt của nó là
  "Cron lượt 271" trong result_summary — chỉ là nhãn lượt cron của worker,
  không phải số đợt build (đợt 271 mở 21:35:51 +07); nhầm nhãn này có thể là
  một phần nguyên nhân (q)-270 gán #106 cho run 271.
- **CA #104/#105 — T7-271 KIỂM LẠI KHỚP PARENT (h)-270 TỪNG SỐ, KHÔNG PHÁN
  LẠI.** #104 3f94e90c (FAILED, cf-final 9 s, hist b8feb44b created
  1796880951 = sched, worker 9c5c9a2e created 1796881140 = claimed-cuối —
  KHỚP T7-270 + parent). #105 run 270 3c285ee6 (SUCCEEDED, cf-final 13 s:
  finished 1796902210 = 11:36:50Z, claimed-cuối 1796902197 = 11:36:37Z —
  KHỚP parent (h)-270 từng số; **MỚI: started đã viết lại 1796898643 =
  10:30:43Z** = btime #252 1796898592 + 51 s — requeue sau reboot #71, cùng
  mẫu leg ~40–50 s; worker MỚI aaa85961 created 1796902197 = claimed-cuối,
  hist 99f0747d created 1796891751 = sched → **run 270 ĐỔI MUỘN — xác nhận
  chuỗi 17 của parent**; xem §6). Xem §3.
- **WORKER ĐỔI MUỘN — 17 LẦN LIÊN TIẾP #89–#105 (parent đã phán) + run
  trung gian 8b061543 CŨNG ĐỔI MUỘN → 18 NẾU TÍNH #106.** Run 271 hist NULL
  lúc đang chạy (dù chưa requeue lần nào) — cùng mẫu run 269/270 lúc T7 đọc.
  Nếu run 271 đổi muộn khi kết thúc → chuỗi thành 19 (phương án A) hay 18
  (phương án B) (xem §6).
- **BACKFILL — LẦN ĐỌC #19 (T7 đọc độc lập, KHỚP T1-271 từng số): trio
  KHÔNG CÒN run nào quan sát được — 99f456df ĐÃ BỊ PRUNE (F-271-T1-1 —
  lần prune thứ 3 chạm tới trio).** `claimed = finished` = 0 hàng toàn bảng
  (không còn dấu vết nào của giá trị điền). **Phantom 5 → 3** (prune
  99f456df + 54b0e78e — hai phantom cũ nhất còn lại, đúng mẫu cũ-trước).
  **Sub-60 W271 (so-far) = 44 run / tổng cf 529** (W270 đúng = **43/517** —
  đính chính (h)-270 ghi 42/509, xem F-271-T1-2). Xem §10.
- **RUN 271 ĐANG CHẠY lúc T7 nộp** (run c96e34e4: claimed = sched
  1796913351 KHÔNG ĐỔI; started = sched, chưa viết lại lần nào; terminal
  signal CHƯA CÓ). **Spawn đợt 271 = 14** (sid 3002–3015; kiểm ~14:43Z và
  ~15:37Z — KHÔNG có spawn muộn). sid 3001 thuộc agent khác (parent
  e033d2dd, child eff5600a, created 1796902513 = 11:35:13Z — trước slot
  11:35:51Z; không phải spawn đợt 271).
- **DECODE tự kiểm: T7 = 0 file trong mọi cửa** (kit viết TRƯỚC S1 14:51:12Z;
  1 lần sửa appendix SAU GO 15:32:33Z — xem §9). Cửa DECODE-271 quan sát:
  S1 [14:51:12Z, 14:53:28Z], G1 [14:54:26Z, 14:55:44Z] ~78 s (khe
  không-marker), D1a [14:55:44Z, 15:32:33Z], GO 15:32:33Z (driver ket thuc
  binh thuong + trap cùng giây); 5/5 pass OK att1, 1 driver instance, KHÔNG
  reboot nào trong D1a. **W1-271: 0 CỬA tới lúc T7 nộp** (waiter 0 dòng W1
  PRESENT trong toàn bộ log; poller T4 deadline — cửa sau 15:38Z (nếu có)
  thuộc T10/parent theo dõi).
- **REBOOT #72 — T7 GHI NHẬN, KHÔNG PHÁN THẬT/KHÔNG (parent quyết; T01-271
  survey).** #72: #252→#253, btime #253 1796913106 = 14:31:46Z, boot_id
  `ce8080be-2d4a-4c26-98f1-917a37bf4c2a`, #252 sống 14.514 s
  (10:29:52Z → 14:31:46Z = 4h01m54s), ~4 phút TRƯỚC khi đợt mở. Kernel #253
  7.0.0-56-generic (T7 đo trực tiếp `uname -r`). #253 CÒN SỐNG lúc T7 nộp
  (~15:38Z) — KHÔNG có reboot #73 tới lúc nộp.

## §2. Run 271 (c96e34e4) — ĐANG CHẠY; CA #107 (PHƯƠNG ÁN A) CHƯA PHÁN

- Run c96e34e4: rid `c96e34e4-6bde-4121-906d-bb2a2d72f9c9`; sched 1796913351 =
  **14:35:51Z 10/12** (cron 21:35:51 +07 — run mở đợt 271); status **running**;
  attempt 1; `worker_execution_timed_out` false; worker
  `1042c0e9-17bf-48cb-a83a-049e77fce5b5` (parent agent đợt 271 — created
  1796913351 = sched, kind root, status running lúc T7 đọc);
  worker_history_agent_id NULL (run đang chạy — mẫu các đợt trước);
  error_text NULL; result_summary NULL.
  (Đọc trực tiếp scheduler.job_runs ~14:40Z + ~15:37Z.)
- claimed = 1796913351 = sched (KHÔNG ĐỔI qua mọi lần đọc).
  started_at_utc = sched (dispatch ĐÚNG GIỜ, chưa viết lại lần nào — chưa có
  reboot nào trong đợt).
  finished_at_utc NULL; terminal signal CHƯA CÓ.
- Events cho run 271 tới lúc nộp (1 event, T7 đọc trực tiếp):
  dispatched eid 14757 @14:35:51.052Z (detail "scheduled") = sched +0,052 s.
- **CA của run 271 — CHƯA PHÁN** (run đang chạy lúc T7 nộp; run chỉ kết thúc
  khi parent đóng đợt 271 — cùng mẫu CA #98 ở đợt 266, CA #100 ở đợt 268,
  CA #103 ở đợt 269, CA #105 ở đợt 270). Số CA của nó (#107 theo phương án
  A, hay #106 theo (q)-270 — xem §5) thuộc parent quyết ở §14.2-271. T7-271
  KHÔNG phán thay. **KHÔNG dùng cf-chưa-final để suy đoán verdict. KHÔNG
  bịa cf.**
- **Spawn: worker 1042c0e9 spawn 14 lần** (sid 3002–3015; kiểm ~14:43Z và
  ~15:37Z — VẪN 14, min 3002, max 3015, không có spawn muộn thêm).
  Đợt 270: 14; đợt 269: 14; đợt 268: 14; đợt 267: 0 (guard-skip).
  T7-271 = một trong 14 spawn (sid trong khoảng 3002–3015 — T7 chỉ đếm +
  kiểm min/max, không đọc tên từng spawn). Caveat: spawn sau ~15:37Z (nếu có)
  thuộc T10/parent kiểm.
- **Kết cục run cron 271 khi nó kết thúc: CHƯA BIẾT lúc T7 nộp** (run đang chạy).
  T7-272/parent phán CA của run 271 khi run kết thúc (nếu parent chưa phán
  trong §14.2-271).

## §3. CA #104 + #105 — T7-271 KIỂM LẠI KHỚP PARENT (h)-270, KHÔNG PHÁN LẠI

- Run 3f94e90c (#104): rid `3f94e90c-d8de-40b8-86c7-bf3841522dd7`; sched
  1796880951 = 05:35:51Z 10/12; status **failed**; finished 1796881149 =
  05:39:09Z; claimed-cuối 1796881140 = 05:39:00Z; **cf-final = 9 s** < 60 →
  KHÔNG TÍNH — KHỚP parent (h)-270 từng số. cf không-viết-lại = 198 s ≥ 60 →
  TÍNH — NHẠY — KHỚP parent. worker `9c5c9a2e-a3b7-435a-853f-077f0c34c162`
  (created 1796881140 = claimed-cuối); hist `b8feb44b-da61-453b-8937-19ed9206d2ed`
  (created 1796880951 = sched) — KHỚP parent (h)-270 (worker đổi muộn #104).
- Run 3c285ee6 (#105): rid `3c285ee6-504b-4a71-a3c5-1cb56877cd2a`; sched
  1796891751 = 08:35:51Z 10/12; status **succeeded**; attempt 1;
  `worker_execution_timed_out` false; error_text NULL.
  finished 1796902210 = **11:36:50Z**; claimed-cuối 1796902197 = **11:36:37Z**;
  **cf-final = 13 s** < 60 → KHÔNG TÍNH — KHỚP parent (h)-270 từng số.
  cf không-viết-lại = 1796902210 − 1796891751 = **10.459 s** ≥ 60 → TÍNH —
  NHẠY — KHỚP parent (h)-270.
  worker `aaa85961-bd43-45fb-af21-17f9d59b3aec` (created 1796902197 =
  claimed-cuối); hist `99f0747d-f7eb-40d9-9a11-e5ca5cba3df3` (created
  1796891751 = sched) — KHỚP parent (h)-270 (worker đổi muộn #105).
  **T7-271 kiểm lại độc lập cửa F-218 của #105: 0 event trong
  [11:36:35Z, 11:36:39Z]** (query scheduler.events ~15:40Z) — KHỚP parent
  (h)-270. Event gần nhất TRƯỚC claimed-cuối: succeeded eid 14738
  @11:30:10.966Z (−386,034 s) — event terminal CỦA CHÍNH RUN #105, nằm
  TRƯỚC claimed-cuối 6,4 phút (11:30:10Z vs 11:36:37Z) — khác mẫu #104/#106
  (terminal sau claimed-cuối vài giây); không mâu thuẫn với 0-event trong
  cửa ±2 s (terminal event không nằm trong cửa). Event gần nhất SAU
  claimed-cuối: succeeded eid 14741 (run 8b061543) @11:37:08.342Z
  (+31,342 s). Terminal signal notify_main_agent @11:30:10.818Z.
  **ĐÍNH CHÍNH (T7 tự sửa sau khi truy vấn đủ 5 event của run 270):** bản
  nháp §3 ghi "event gần nhất TRƯỚC: dispatched eid 14707" là SAI —
  dispatched eid 14707 @08:35:51.087Z chỉ là event ĐẦU TIÊN của run 270,
  không phải gần claimed-cuối nhất; run 270 có 5 event gồm triple requeue
  sau #71 (xem dưới).
  **MỚI — run 270 requeue LẦN 2 lên #252 sau reboot #71 (T7-270 chỉ thấy
  tới lần 1 — lúc đó started = sched):** started_at_utc nay là **1796898643
  = 10:30:43Z** (`date -d` trực tiếp) — khớp requeue #71 lên #252 (btime
  #252 1796898592 = 10:29:52Z; 1796898643 − 1796898592 = 51 s — cùng mẫu leg
  ~40–50 s). Triple requeue đầy đủ (T7 truy vấn trực tiếp 5 event của run
  270): requeued_after_restart eid 14726 @10:30:43.003Z + dispatched eid
  14727 @10:30:43.065Z + reattached_after_restart eid 14728 @10:30:43.102Z
  — legs 51,003/51,065/51,102 ms sau btime #252 (xem §7 — (m) #252).
  Worker đổi muộn của run 270 theo đó cũng đã hoàn tất (worker
  aaa85961 ≠ hist 99f0747d — xem §6).

## §4. Run cron trung gian 8b061543 — ĐỀ XUẤT KHÔNG TÍNH (NHẠY, cf 12 s); PARENT QUYẾT SỐ CA

- **8b061543 — run cron 11:35:51Z 10/12 (18:35:51 +07), SUCCEEDED, cf-final
  12 s → ĐỀ XUẤT KHÔNG TÍNH (NHẠY).** rid
  `8b061543-562f-4fed-a686-a8ce156ca5ed` (đọc trực tiếp scheduler.job_runs
  ~14:40Z + đọc lại ~15:37Z — KHÔNG ĐỔI); sched 1796902551 = 11:35:51Z 10/12
  (slot 3h sau slot 270, đúng lịch cron); status **succeeded**; attempt 1;
  `worker_execution_timed_out` false; error_text NULL;
  finished 1796902628 = **11:37:08Z** (`date -d @1796902628` trực tiếp) —
  claimed-cuối 1796902616 = **11:36:56Z** (`date -d @1796902616` trực tiếp) —
  **cf-cuối = 12 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
  **NHẠY:** cf không-viết-lại = finished − sched = 77 s (≥ 60 → TÍNH) —
  verdict ĐỔI CHIỀU theo viết-lại (GIỐNG #89–#105).
  **(c2):** cf 12 s — NGOÀI khoảng [5,9] nên KHÔNG phải trường hợp (c2);
  (c2) GIỮ 14.
  started_at_utc 1796902551 = sched (dispatch ĐÚNG GIỜ, không trễ).
  Runtime = finished − started = **77 s**. dispatched eid 14740
  @11:35:51.057Z (detail "scheduled") = sched +0,057 s; succeeded eid 14741
  @11:37:08.342Z (detail rỗng; finished +0,342 s). Tổng 2 event
  (dispatched + succeeded) + 0 requeue/reattach — counterexample thứ năm cho
  tương quan worker-history cũ (sau run 267, 25ea70fc, 9ea808fb, 3f94e90c —
  xem §6; T2-271 cùng ghi nhận run này có 2 event).
  **CLAIMED-CUỐI KHÔNG CÓ EVENT (±2 s: 0 event — T7 kiểm trực tiếp):**
  query scheduler.events trong [11:36:54Z, 11:36:58Z] trả 0 hàng (~14:40Z).
  Event gần nhất TRƯỚC: dispatched eid 14740 @11:35:51.057Z (−64,943 s so với
  claimed-cuối); event gần nhất SAU: succeeded eid 14741 @11:37:08.342Z
  (+12,342 s so với claimed-cuối; = finished +0,342 s).
  → Điều kiện "viết-lại-không-event" của F-218 THỎA đối với 8b061543 — **NẾU
  parent đếm run này là case CA thì F-218 58 → 59 (case #59 = 8b061543).**
  Worker đổi muộn (xem §6): hist `9b6b2950-c96d-4054-9627-2bef551b5e21`
  (created 1796902551 = sched) NON-NULL + worker hiện tại
  `7abd9ac9-91bd-4b71-80f1-44e83c1913a6` (created 1796902616 = claimed-cuối
  đúng từng giây) → CÓ đổi muộn theo đúng tiêu chí. Worker 7abd9ac9 spawn
  **0** lần (agent.subagent_spawns COUNT = 0 theo parent_agent_id LIKE
  '7abd9ac9%').
  result_summary (T7 đọc trực tiếp toàn văn — KHỚP T2-271 từng chữ về bản
  chất): lượt cron này KHÔNG mở đợt 271 — parent đang đóng đợt 270 ở main
  chat (prep agent soạn nháp §14.2-270 đang chạy; thư mục
  `hidden_files/round270-parent-close-REAL-PARENT/` vừa tạo 18:36 +07 với
  rr270-count.py + rr270-count.out — parent đang tự đếm lại); không spawn
  8–10 subagent để tránh đua với parent đang kiểm đĩa/viết aggregate
  (§14.2-270 chưa có → T01-271 cần GAP §197 từ §14.2-270 bản parent không
  tồn tại); tiền lệ 2 lượt cron 269 (03:35 + 06:35 +07) cũng bỏ qua khi
  parent đóng 268; vòng lặp dời sang lượt 21:35:51 +07. KHÔNG push, KHÔNG
  release/tag, KHÔNG đụng code. Đã append build-loop-log.md + nhật ký ngày.
  Chờ push #12: 85 batch / 201 entry / 189 distinct / 179 file mới +
  oversize 6,4 MB chưa quyết + 3 file bản hiện tại + 6 file polish Giai
  đoạn 1 (chỉ 3 CSS là MỚI).

## §5. Đánh số CA — F-271-T7-1: T7 ĐỀ XUẤT PHƯƠNG ÁN A (CƠ HỌC #106/#107); PARENT QUYẾT

- **Sự kiện:** theo sched, thứ tự các run vcut-build-loop đã kết thúc sau
  run 270 là: 8b061543 (sched 1796902551) → run 271 c96e34e4 (sched
  1796913351, đang chạy). (q)-270 của parent gán "CA #106 = run 271" — gán
  này được viết TRONG lúc parent đóng đợt 270 (18:45 +07), khi run trung
  gian đã kết thúc (11:37:08Z) nhưng chưa được đưa vào bảng CA; T7-271 là
  luồng đầu tiên nêu mâu thuẫn (F-271-T7-1 — cùng mẫu F-270-T1-2 ở đợt 270).
- **Tiền lệ ủng hộ phương án A:** (h)-269 parent VỪA CHỌN phương án A cho
  cùng tình huống (25ea70fc = #101, 9ea808fb = #102 — cả hai đều là run cron
  không mở đợt build, 0 spawn); (h)-270 parent CHỌN phương án A cho run
  trung gian 3f94e90c = #104 (cùng loại run: không mở đợt, 0 spawn, skip
  report); (h)-268 parent ĐÃ tính run 267 (51ca0c5c, guard-skip, 0 spawn,
  58 s) là CA #99. 8b061543 cùng loại run với 3f94e90c (nhường đóng, 0 spawn,
  77 s, skip report) và 9ea808fb (guard-skip, 0 spawn, 167 s). Quy tắc đếm
  từ đầu vòng lặp: mọi run cron của job vcut-build-loop theo sched đều là
  case CA (kể cả run TIMEOUT #98/#100 và run guard-skip #99). Không có tiền
  lệ nào "bỏ qua" một run đã kết thúc khỏi bảng CA.
- **Lập luận cho phương án B (giữ (q)-270):** chỉ run MỞ ĐỢT mới tính là
  case CA; 8b061543 không mở đợt build nên không gán số. Điểm yếu: #99,
  #101, #102, #104 cũng không mở đợt build mà vẫn được tính — phương án B
  cần giải thích lại cả bốn (đặc biệt #104 parent vừa phán ở (h)-270 theo
  đúng quy tắc cơ học). Một điểm yếu khác của B: (q)-270 viết khi parent đã
  biết lượt 18:35:51 +07 bị bỏ qua (MEMORY.md ghi nhận) nhưng chưa kiểm
  muse.db để thấy lượt đó vẫn tạo run finished — gán số khi chưa có dữ liệu
  run trung gian trước mặt, đúng mẫu (q)-269 gán #104 cho run 270.
- **T7 ĐỀ XUẤT PHƯƠNG ÁN A** (8b061543 = #106, run 271 = #107) vì nhất quán
  với tiền lệ #99 + phương án A parent đã chọn ở (h)-269/(h)-270 + quy tắc
  đếm cơ học; (q)-270 gán #106 cho run 271 khi chưa có dữ liệu run trung
  gian trước mặt. **Đây là ĐỀ XUẤT — parent quyết FINAL ở §14.2-271.** T7
  không tự gán số FINAL.
- **Bảng hệ quả (để parent chọn một dòng, không trộn):**

  | | Phương án A (cơ học) | Phương án B (giữ (q)-270) |
  |---|---|---|
  | #106 | 8b061543 KHÔNG TÍNH (NHẠY, cf 12, SUCCEEDED) | run 271 — CHƯA PHÁN |
  | #107 | run 271 — CHƯA PHÁN | (chưa có — run 271 là #106) |
  | Chuỗi nhạy | 18 → **19** | GIỮ **18** tới khi run 271 phán |
  | Chuỗi SUCCEEDED | 1 → **2** | GIỮ **1** tới khi run 271 phán |
  | F-218 | 58 → **59** (#59 = 8b061543) | GIỮ **58** tới khi run 271 phán |
  | (c2) | GIỮ **14** (cf 12 s ngoài [5,9]) | GIỮ **14** |
  | Họ CA | GIỮ **57** (đóng băng) | GIỮ **57** (đóng băng) |
  | Worker đổi muộn (theo số CA) | 17 → **18** | GIỮ **17** |
  | Run trung gian | Có số CA, đếm vào chuỗi | Ghi nhận không-số, ngoài chuỗi |

  Dù parent chọn phương án nào: sub-60 W271 vẫn là **44/529** (định nghĩa
  sub-60 không phụ thuộc số CA — xem §10); event đổi muộn ở 8b061543 vẫn là
  sự thật trên đĩa (xem §6); F-218 #59 chỉ tồn tại nếu parent đếm run này
  là case CA.
- **CAVEAT HỌ CA — GIỮ ĐÓNG BĂNG 57:** họ GIỮ 57 = 32S/17T/8F theo tiền lệ
  đóng băng (h)-263…(h)-270. T7 KHÔNG tự mở băng. 8b061543 là SUCCEEDED nên
  không phát sinh mâu thuẫn số học kiểu #104 (case FAILED đầu tiên sau đóng
  băng — xem (h)-270); nếu parent mở băng thì họ thành 58 = 33S/17T/8F —
  parent quyết, T7 không suy diễn thêm.

## §6. Worker đổi muộn — CHUỖI 17 LẦN LIÊN TIẾP #89–#105 (PARENT ĐÃ PHÁN) + RUN TRUNG GIAN CŨNG ĐỔI MUỘN

- **Phương pháp (theo brief + bài học đợt 264/265/268/269/270):** kiểm trực
  tiếp `worker_history_agent_id` + `worker_agent_id` của MỌI run trong chuỗi
  từ muse.db (scheduler.job_runs, 15 run CA #89–#103 + run trung gian 270 +
  run 270 + run trung gian 271 + run 271) + `created_at` của worker hiện tại
  lẫn worker-history từ agent.agents. Không suy diễn ngoài dữ liệu này.
  Không tin trích dẫn — kể cả trích dẫn của chính T7-270.
- **Bảng kiểm (T7-271 kiểm trực tiếp — #104/#105/#106 + run 271 đầy đủ;
  #89–#103 lấy lại từ T7-270 §6 đã kiểm trực tiếp đợt trước, parent đã phán
  — T7-271 không đọc lại từng agent #89–#103 trong đợt này, ghi rõ giới
  hạn):**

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
  | #104 | 3f94e90c (—) | b8feb44b (sched) | 9c5c9a2e (claimed) | 1796881140 | 9 s |
  | #105 | 3c285ee6 (270) | 99f0747d (sched) | aaa85961 (claimed) | 1796902197 | 13 s |
  | #106 (?) | 8b061543 (—) | 9b6b2950 (sched) | 7abd9ac9 (claimed) | 1796902616 | 12 s |
  | (?) | c96e34e4 (271) | NULL (đang chạy) | 1042c0e9 (sched) | = sched | — |

  Đầy đủ: hist NON-NULL cả 17 run #89–#105 + run trung gian 8b061543;
  worker hiện tại ≠ hist cả 18 run đã kết thúc; worker hiện tại created ĐÚNG
  bằng claimed-cuối cả 18 run (từng giây); hist created ĐÚNG bằng sched
  16/18 run (ngoại lệ #90: sched+1 s — lệch 1 s, ghi nhận từ T7-265; #99:
  hist created = started = sched+65 s — GIẢI THÍCH ĐƯỢC bằng dispatch trễ
  65 s; 25ea70fc: hist created = started+1 s = sched+84 s — GIẢI THÍCH ĐƯỢC
  bằng dispatch trễ 84 s). cf cả 18 run đã kết thúc đều < 60 s
  (50/47/15/23/12/18/14/12/6/14/3/13/13/11/8/9/13/12 — KHỚP parent (h)
  từng đợt + §3/§4) → cả 18 đều KHÔNG TÍNH (nếu run trung gian được đếm).
  #104: hist/worker created KHỚP parent (h)-270 từng số; T7-271 chỉ kiểm
  lại, không phán lại. #105: T7 kiểm trực tiếp lần đầu worker mới aaa85961
  (created 1796902197 = claimed) + hist 99f0747d (created 1796891751 = sched)
  — T7-270 chỉ thấy hist NULL lúc run đang chạy. #106: T7 kiểm trực tiếp
  lần đầu (worker 7abd9ac9 created 1796902616 = claimed; hist 9b6b2950
  created 1796902551 = sched).
- **Kết luận — CHUỖI ĐỔI MUỘN 17 LẦN LIÊN TIẾP #89–#105 (parent đã phán).**
  Worker đổi muộn (worker hiện tại tạo đúng claimed-cuối, khác worker gốc)
  xảy ra ở CẢ 17 đợt liên tiếp + run trung gian (tổng 18 run liên tiếp
  theo sched đều đổi muộn). Đây là mẫu hệ thống (mọi run cron đều được
  claim cuối bởi một agent mới), không phải chuỗi ngẫu nhiên đứt/gãy từng
  đợt. Cách tính chuỗi (17, 18 hay 19) phụ thuộc quyết định đánh số CA ở §5
  + worker run 271 khi kết thúc — parent quyết.
- **TƯƠNG QUAN CŨ ĐÃ CHẾT HẲN (bổ sung T1-268 §4 + T1-269 §4 + T1-270 §4 +
  T2-271 — T7 xác nhận bằng số đo trực tiếp của mình):** nay có **NĂM run
  không-requeue mà hist vẫn NON-NULL** với hist không phải worker của bất
  kỳ run nào: run 267 (#99: 2 event, 0 requeue; hist 10f35c97) + 25ea70fc
  (2 event, 0 requeue; hist 3236d7ca) + 9ea808fb (2 event, 0 requeue; hist
  b84125b2) + 3f94e90c (2 event, 0 requeue; hist b8feb44b) + **8b061543
  (2 event, 0 requeue; hist 9b6b2950)**. T7-271 kiểm trực tiếp: run trung
  gian chỉ có 2 event (dispatched + succeeded) — 0 requeue/reattach (xem
  §4). Tương quan "hist NON-NULL ↔ từng bị requeue" ở T1-265 §4 không còn
  dùng được để suy diễn — parent (h)-268/(h)-269/(h)-270 đã ghi nhận cách
  diễn giải mới; T7 chỉ bổ sung bằng chứng thứ năm.
- **QUAN SÁT MỚI — hist NULL dù run chưa requeue lần nào (run 271):** run
  271 chưa requeue (started = sched, 1 event dispatched) và hist VẪN NULL
  lúc đang chạy (đọc ~14:40Z + ~15:37Z). Cùng mẫu run 269 lúc T1-269/T7-269
  đọc + run 270 lúc T7-270 đọc (hist NULL khi đang chạy, NON-NULL sau khi
  kết thúc). Gợi ý hist được điền lúc run KẾT THÚC, không phải lúc requeue
  — T7 chỉ ghi quan sát, KHÔNG kết luận cơ chế (cần kiểm trên nhiều run kết
  thúc; T1-270 §4 cùng quan sát này).
- **GIỚI HẠN (ghi rõ theo brief các đợt trước):** không có bảng audit nên T7
  KHÔNG xác định được thời điểm/ngữ nghĩa chính xác của field
  `worker_history_agent_id` ngoài bằng chứng created_at (hist tạo lúc run
  bắt đầu chạy = worker gốc; worker hiện tại tạo đúng claimed-cuối). T7
  không suy diễn nguyên nhân đổi worker. (Bổ sung từ #99 + 4 run trung gian:
  cả hist lẫn worker đều là root agent, parent NULL — kiểm trực tiếp
  agent.agents: 61e47c7e/10f35c97, c039a011/c9718410, 3236d7ca/b84125b2,
  9931c8c5/1e9bcd41, 9c5c9a2e/b8feb44b, aaa85961/99f0747d, 7abd9ac9/9b6b2950 —
  kind root, status shutdown; worker run 271 1042c0e9 kind root, status
  running.)
- **Theo dõi tiếp ở run 271 (T7-272):** (a) worker run 271 có đổi muộn không
  (worker_history_agent_id khi run kết thúc — hiện NULL vì run đang chạy);
  (b) nếu run 271 đổi muộn nữa → chuỗi thành 18 (phương án B) hay 19
  (phương án A, tính cả run trung gian).

## §7. (m) — GHI NHẬN (T7 không phán; T2-271 phán FINAL)

- **(m) #250 — T2-271 ĐÃ PHÁN (LIMITS T2-271 nộp 14:47Z; T7 ghi nhận, không
  đo lại, không trích verdict — ngoài lane T7).** T7 chỉ ghi quan sát phụ
  vụ (m): run 269 (a683f8d1) requeue lần 2 lên #250 sau reboot #69 — triple
  eids 14685/86/87 @04:53:17Z, legs 40,098/40,177/40,284 ms (T7-270 đo trực
  tiếp KHỚP T2-270 từng số; xem §3).
- **(m) #251 = 0 (quan sát sơ bộ — T2 phán khi có đủ dữ liệu; T2-271 chỉ
  phán #250):** không run vcut-build-loop
  nào còn sống qua reboot #70 (run gần nhất 3f94e90c đã finished 05:39:09Z,
  trước #70 08:28:21Z); run 270 dispatched tươi trên #251 @08:35:51.087Z
  (eid 14707), không requeue lên #251 tới lúc T7 nộp — cùng mẫu #242/#248.
  #251 ĐÃ CHẾT 14:31:46Z theo #72 → FINAL-eligible; T2-271 phán khi #251
  chết (đã nộp — xem trên).
- **(m) #252 — TRIPLE TỒN TẠI, T2-272 PHÁN FINAL (T7 chỉ đo, không phán):**
  run 270 (3c285ee6) SỐNG QUA reboot #71 và requeue lên #252 — triple eids
  14726/14727/14728 @10:30:43.003Z/065Z/102Z (requeued_after_restart +
  dispatched + reattached_after_restart; legs 51,003/51,065/51,102 ms sau
  btime #252 10:29:52Z — dài hơn legs #250 (~40 s); T2-272 kiểm lại, lưu ý
  đồng hồ VM lag ~37 s lúc #252 boot theo T4-270). **ĐÍNH CHÍNH (T7 tự
  sửa):** bản nháp §7 ghi "(m) #252 = 0" là SAI — T7 đã suy luận vội từ
  "run 270 finished sau #71" mà chưa truy vấn events; truy vấn đủ 5 event
  của run 270 cho thấy triple requeue TỒN TẠI. Theo luật triple thì #252 là
  ứng viên = 1 (cùng mẫu #250 — T2-271 vừa phán #250 = 1 FINAL); T2-272
  phán FINAL. Run 8b061543 dispatched tươi trên #252 @11:35:51.057Z (eid
  14740), không requeue lên #252. #252 ĐÃ CHẾT 14:31:46Z theo #72 →
  FINAL-eligible.
- **(m) #253 — CHƯA FINAL-eligible:** #253 CÒN SỐNG lúc T7 nộp; run 271
  dispatched tươi trên #253 @14:35:51.052Z (eid 14757), không requeue lên
  #253 tới lúc nộp. T2-272 phán khi #253 chết.
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT 252):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL.

## §8. Boot #253 + #252 — T7 xác minh trực tiếp trên đĩa (0 reboot trong đợt tới lúc nộp)

- **Boot #253: btime 1796913106 = 14:31:46Z 10/12, boot_id
  `ce8080be-2d4a-4c26-98f1-917a37bf4c2a`, kernel 7.0.0-56-generic** (xác minh
  trực tiếp: /proc/sys/kernel/random/boot_id + /proc/stat btime + `uptime -s`
  = 14:31:46Z lúc 14:42:51Z; kiểm lại 15:37:23Z — KHÔNG ĐỔI; KHỚP brief; KHỚP
  T01-271/T2-271 survey từng số). **#253 CÒN SỐNG lúc T7 nộp (~15:38Z)** —
  KHÔNG có reboot #73 tới lúc nộp.
- **Boot #252: btime 1796898592 = 10:29:52Z 10/12, boot_id
  `0a46ad2b-dcb0-413c-8074-895c13b77000`** (parent (b)-270; T4/T8/T9-270 kiểm
  trực tiếp). **#252 ĐÃ CHẾT 14:31:46Z** (reboot #72); sống 14.514 s
  (10:29:52Z → 14:31:46Z = 4h01m54s — KHỚP build-loop-log).
  Kernel #252 7.0.0-56-generic (T4-270 kiểm trực tiếp trên #252 lúc còn sống).
- **Reboot #72 (#252→#253, 14:31:46Z) — T7 GHI NHẬN, KHÔNG PHÁN THẬT/KHÔNG:**
  #72 xảy ra 245 s (~4 phút) TRƯỚC khi đợt mở (14:35:51Z); #252 sống
  14.514 s. /tmp WIPE: T9-271 đếm (T7 không đếm lại trực tiếp — ghi rõ
  nguồn). Không có reboot nào khác trong đợt tới lúc T7 nộp (khác 270: 1
  reboot giữa đợt #71).
- **Chuỗi boot ngắn:** #248 sống 1.017 s → #249 sống 7.233 s → #250 sống
  12.944 s → #251 sống 7.291 s → #252 sống 14.514 s (tăng dần trừ #251;
  #247 sống 24.026 s). T7 chỉ ghi bằng chứng; parent/T01 phán THẬT/KHÔNG
  từng reboot + điều tra nguyên nhân nếu cần.

## §9. DECODE tự kiểm — S1/G1/D1a QUAN SÁT + T7 = 0 GHI TRONG CỬA; W1 = 0 CỬA

- **Cửa DECODE-271 (theo probe-271-longA-normal-smoke.log +
  probe-271-longA-normal-long.log + driver-271.log của P3-271 — P3-271 CHƯA
  công bố LIMITS lúc T7 nộp, nhưng FILE LOG của P3 đã có nên T7 ghi được
  cửa sổ; P3-271 phán FINAL số F):**
  - S1 (smoke): marker `DECODE-MEASURING` lên 14:51:12Z (probe log: "co
    DECODE-MEASURING da dat (smoke)" 14:51:12Z; waiter T7: CLEAR 14:50:59Z
    → PRESENT 14:51:19Z) → smoke KẾT LUẬN 14:53:28Z (probe log: DECODE-END
    rebuild #1–#3 + redecode #2, records 2047, sounding 1349; KẾT LUẬN longA
    300s-gop300-720p-smoke) → smoke exit=0 14:54:26Z. **Cắt cửa S1 — theo
    cách cắt của P3 (marker lên → KẾT LUẬN, như P3-269/P3-270): S1 =
    [14:51:12Z, 14:53:28Z] ≈ 2m16s** (270: S1 ≈ 2m20s tới KẾT LUẬN).
    Marker S1 = +15m21s sau mở đợt (14:51:12Z vs 14:35:51Z) — TRỄ hơn mốc
    10 phút (14:45:51Z) đúng ~5m21s (270: S1 TRỄ ~5m46s — P3-271 giải thích
    nếu cần).
  - G1: **[14:54:26Z, 14:55:44Z] (~78 s — khe không-marker)** (waiter T7:
    PRESENT 14:54:20Z → CLEAR 14:54:40Z/14:55:00Z/14:55:20Z → PRESENT lại
    sau 14:55:44Z; khác 270: G1-270 105 s theo cách cắt P3 — P3-271 phán
    chính thức).
  - D1a: [14:55:44Z, 15:32:33Z] — driver-271 bắt đầu 14:55:44Z trên #253
    (marker DAT; boot ce8080be) → long OK att1 15:01:03Z → normal-a OK att1
    15:11:46Z → normal-b OK att1 15:17:16Z → normal-c OK att1 15:25:02Z →
    normal-d OK att1 15:32:33Z → **GO BÌNH THƯỜNG 15:32:33Z** ("MARKER
    DECODE-MEASURING GO (driver-271 ket thuc binh thuong)" + dòng trap "GO
    (trap, driver-271 ket thuc/bi kill)" cùng giây — trap chạy cả khi thoát
    bình thường, cùng mẫu 266/268/269/270). Toàn bộ 5 pass đều OK att1, 1
    driver instance duy nhất, KHÔNG reboot nào trong D1a (giống 269/270: 1
    instance sạch). D1 đợt này là D1a DUY NHẤT (không có D1b/D1c) — P3-271
    phán D1 có tính là "DUY NHẤT sạch" như 265/266/269/270 không.
- **Lịch sử gate THỰC TẾ của T7-271 (7 marker đúng theo P3-265 §0 —
  repo-1/DECODE-MEASURING, repo-1/W1-ACTIVE, hidden_files/DECODE-MEASURING,
  hidden_files/W1-ACTIVE, round271-t4/DECODE-MEASURING,
  round271-t4/W1-ACTIVE, round271-p3/DECODE-MEASURING):**
  - Gate #1: **CLEAR 14:48:40Z** — trước các lần ghi kit tiếp theo
    (appendix271.py + appendix271.txt, 14:49:01–14:49:19Z — TRƯỚC khi S1 mở
    14:51:12Z). GHI TRUNG THỰC: file kit ĐẦU TIÊN (check-gate271.sh,
    14:48:28Z) được ghi sau khi kiểm 4/7 marker bằng `ls` (14:47:51Z, đều
    vắng) nhưng TRƯỚC lần chạy gate script đầy đủ 7 marker (14:48:40Z,
    CLEAR) — thứ tự chưa chuẩn hoàn toàn (lẽ ra chạy gate script trước mọi
    lần ghi); cả 7 marker đều vắng ở lần kiểm đầy đủ ngay sau đó (12 s sau)
    và S1 chỉ mở 14:51:12Z (2m44s sau lần ghi đầu) nên không có file nào
    rơi vào cửa — T7 ghi rõ để parent/T10 đánh giá, không giấu.
  - Waiter #1 (poll marker 20 s, log /tmp/waiter271.log, pid 22493, chạy
    từ 14:49:19Z): CLEAR 14:49:19Z (lần poll đầu) → PRESENT 14:51:19Z (lần
    poll đầu thấy marker — khớp probe log marker lên 14:51:12Z) → PRESENT
    liên tục qua S1 → CLEAR 14:54:40Z/14:55:00Z/14:55:20Z (khe G1) →
    PRESENT lại từ sau 14:55:44Z qua D1a → CLEAR 15:32:40Z (GO 15:32:33Z) →
    CLEAR liên tục tới lúc T7 nộp. **Waiter #1 DỪNG sau GO (kill 15:36:45Z,
    142 dòng log). 0 dòng W1 PRESENT trong toàn bộ log** (grep trực tiếp
    ~15:36Z — xem W1 dưới).
  - Gate #2: **CLEAR 15:37:01Z** — trước khi sửa appendix271.py (sed 1 dòng
    phantom, xem dưới) — SAU GO 15:32:33Z.
  - Gate #3: **CLEAR 15:38:23Z** — trước khi viết LIMITS này (chỉ đọc DB +
    file log sau GO, không ghi).
  - **Tổng gate script: 3 lần CLEAR (14:48:40Z + 15:37:01Z + 15:38:23Z) +
    1 waiter (sống trọn đợt tới sau GO). 0 lần ghi nào của T7 rơi vào cửa
    DECODE-271 (S1/G1/D1a).**
- **Sổ ghi của T7-271 trong đợt (mtime/birth stat trực tiếp):**
  - `hidden_files/round271-t7/check-gate271.sh` — 14:48:28Z (TRƯỚC S1;
    birth = mtime).
  - `hidden_files/round271-t7/appendix271.py` — v1 birth 14:49:01Z (TRƯỚC
    S1); **sửa 1 dòng SAU GO 15:37:01Z** (sed -i thay dòng phantom 4 → 3 —
    xem đính chính dưới; sed -i tạo inode mới nên birth+mtime hiện tại đều
    15:37:01Z, SAU GO — ngoài mọi cửa).
  - `hidden_files/round271-t7/appendix271.txt` — 14:49:18Z (TRƯỚC S1).
  - `repo-1/docs/PHASE9_ROUND271_T7_LIMITS.md` — file này (SAU GO bình
    thường 15:32:33Z, gate #3 CLEAR).
  - `.done` + `paths-loop/phase9-round271-t7.txt` — tạo SAU khi LIMITS chốt,
    trong cùng exec cuối (gate CLEAR trước mỗi lần tạo — xem cuối §9).
- **KẾT LUẬN TỰ KIỂM: 0 lần ghi của T7-271 rơi vào cửa DECODE-271 —
  F-271-T7-* (DECODE) = 0.** T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent
  phán.
- **ĐÍNH CHÍNH appendix (T7 tự sửa, ghi trung thực):** appendix271.py v1
  (chạy 14:49:01Z, 27 check 0 FAIL) có 1 dòng kiểm SAI: `phantom 5->4` —
  T7 đã lấy số hàng thô started-NULL succeeded (4) làm số phantom, trong
  khi định nghĩa đứng (T7-270 §10) chỉ đếm claimed-NULL (3 phantom + 1
  claim-thật 68223e3e). Số liệu DB gốc KHÔNG sai (4 hàng = 3 + 1 — T7 đã
  truy vấn đúng); chỉ nhãn/số kỳ vọng trong script sai. Sau khi đọc chéo
  T1-271 (phantom 3, KHỚP định nghĩa), T7 sửa dòng đó thành 3 (sed 1 dòng,
  SAU GO, gate #2 CLEAR) và chạy lại: **27 check, 0 FAIL**. Số phantom
  đúng trong LIMITS này là **5 → 3** (không phải 5 → 4 như bản nháp).
- **W1-271: 0 CỬA tới lúc T7 nộp (15:38Z).** Waiter T7: 0 dòng W1 PRESENT
  trong toàn bộ log (poll 20 s từ 14:49:19Z; grep trực tiếp ~15:36Z).
  T9-271/P4-271 chưa nộp LIMITS lúc T7 nộp; poller T4 deadline — cửa W1 có
  thể mở SAU khi T7 nộp (trước hạn cứng 17:35:51Z) — T10-271/parent theo
  dõi và phán chuỗi 0-vi-phạm W1. Chuỗi 0-vi-phạm W1 GIỮ 0 sau đợt 270
  (parent (o)-270: 0 cửa nghĩa là gate chưa bao giờ được kiểm chứng);
  T7 KHÔNG tự ghi chuỗi.
- **Tự kiểm appendix271.py: 27 check, 0 FAIL** (`hidden_files/round271-t7/
  appendix271.py` + `appendix271.txt` — snapshot 14:49:18Z; boot #253 lúc
  snapshot; md5 appendix271.py sau lần sửa: xem stat cuối §9 — T7 không
  trích md5 vì file đã sửa sau GO; nội dung sửa chỉ 1 dòng phantom).
- **Kit + cờ nộp:** kit `hidden_files/round271-t7/` (check-gate271.sh +
  appendix271.py + appendix271.txt). Nộp 3 cờ: (1)
  `repo-1/docs/PHASE9_ROUND271_T7_LIMITS.md` (file này), (2) cùng tên +
  `.md.done` (0 B, tạo SAU khi LIMITS chốt, trong cùng exec — KIỂM TÊN 2
  LẦN theo bài học P3-270 sai tên), (3)
  `repo-1-push/paths-loop/phase9-round271-t7.txt` (NUL-delimited, trailing
  NUL, chỉ file text — LIMITS + .done).

## §10. Backfill / phantom / sub-60 — LẦN ĐỌC #19 (T7 đọc độc lập, KHỚP T1-271 từng số)

- **Đọc mới của T7 (~14:40–14:47Z 10/12/2026, muse.db trực tiếp):** trio chỉ
  còn 0 hàng (99f456df đã prune); `claimed = finished` = 0 hàng toàn bảng.
  T1-271 đọc cùng cửa sổ (~14:41–14:43Z) và công bố lần đọc #19 —
  **T7 KHỚP T1-271 từng số dưới đây** (hai lần đọc độc lập, cùng kết quả).
  T1-271 đã gán F-271-T1-1 (prune 99f456df) + F-271-T1-2 (đính chính sub-60
  W270) — T7 KHÔNG gán số F mới cho hai việc này (T1 sở hữu lane backfill);
  T7 chỉ xác nhận độc lập + trích đúng số F của T1.
- **Backfill revert KHÔNG CÒN KIỂM CHỨNG ĐƯỢC trên bất kỳ run trio nào
  (F-271-T1-1 — T7 xác nhận):**

  | run | sched | started_at | finished_at | worker_claimed_at | status |
  |---|---|---|---|---|---|
  | 356a3fa1-8cad-444c-bf4a-c59a079c1548 | 1796254551 | — | — | — | **ĐÃ BỊ PRUNE (0 hàng, từ #17)** |
  | add274a7-748a-488d-9fc4-e3271fb619d9 | 1796276151 | — | — | — | **ĐÃ BỊ PRUNE (0 hàng, từ #18)** |
  | 99f456df-6133-47e9-bbc0-909e6808b355 | 1796297751 | — | — | — | **ĐÃ BỊ PRUNE (0 hàng) — MỚI đợt này** |

  T7 kiểm trực tiếp ~14:40Z: `job_runs WHERE run_id LIKE '99f456df%'` =
  **0 hàng**; `scheduler.events WHERE run_id LIKE '99f456df%'` = **0 hàng**
  (cả events gốc cũng bị prune — KHỚP T1-271 Query 1b). Lần đọc #18
  (~08:52Z 10/12) run này vẫn còn hàng (claimed NULL). Prune xảy ra trong
  khoảng 08:52Z → 14:40Z 10/12 (~5h48m). **Lần prune thứ ba chạm tới trio.**
  Hệ quả phương pháp (T7 đồng ý với T1-271 §1): **revert KHÔNG CÒN kiểm
  chứng được trên bất kỳ run nào trong trio.** Với cả 3 run, không còn quan
  sát được trạng thái claimed — không thể khẳng định chúng "vẫn NULL" hay
  "đã bị điền rồi prune"; T7 ghi đúng giới hạn này, KHÔNG suy diễn. Chuỗi
  15 lần NULL liên tiếp sau REVERT #2 KẾT THÚC ở dạng quan sát được — KHÔNG
  phải vì FILL #3 (`claimed = finished` = 0 hàng toàn bảng) mà vì bằng chứng
  đã bị prune. Từ nay phương pháp đọc backfill phải đổi (T1-271 §1; parent/
  T1-272 quyết có giữ lane backfill dạng này hay đóng lane). Đây đúng là
  kịch bản T1-270 §1 đã ghi nhận trước ("khi đó trio sẽ không còn run nào
  quan sát được và phương pháp đọc backfill phải đổi").
- **`claimed = finished`: 0 hàng** trong toàn bảng job vcut-build-loop
  (T7 query trực tiếp ~14:40Z) — không còn dấu vết nào của giá trị điền ở
  bất kỳ run nào. KHỚP T1-271.
- **Phantom: 3** (GIẢM 5 → 3 so với 270 — do prune HAI run, KHÔNG phải lật
  trạng thái). started-NULL succeeded = 4 hàng = 3 phantom (claimed NULL) +
  1 claim thật (68223e3e — claimed = sched 1796373351, KHÔNG đổi).
  Hai run **99f456df, 54b0e78e ĐÃ BỊ PRUNE khỏi `job_runs`**
  (T7 query theo run_id = 0 hàng cả hai lúc ~14:40Z; 99f456df kiểm thêm
  events = 0 hàng; 54b0e78e T1-271 kiểm events = 0 hàng).
  Cả hai đều là hai phantom CŨ NHẤT còn lại ở lần đọc #18 — prune đi theo
  thứ tự cũ-trước, đúng mẫu các đợt trước. Danh sách phantom đầy đủ (3 run):
  **9b388b86** (sched 1796384151), **7fc40a80** (sched 1796394951),
  **e0a643e7** (sched 1796405751). KHỚP T1-271 §3 từng run.
  Cơ chế prune (T7 kiểm độc lập): cửa sổ giữ job_runs trượt đúng 2 slot
  (oldest sched 1796297751 → 1796319351 = +21.600 s; xem F-219) — đúng 2
  sched bị prune (1796297751 / 1796308551). Prune = trượt cửa sổ giữ, không
  phải xóa chọn lọc.
- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60 thuộc T7): 44 run /
  tổng cf 529 (W271 so-far).** Cộng tay kiểm lại bằng python3 trên 44 số
  hạng = **529** — KHỚP query (T7 query trực tiếp ~14:40Z, 44 hàng; T1-271
  Query sub-60 cũng 44 hàng / 529 — hai lần đọc độc lập khớp nhau;
  appendix271.py assert lại tổng 504 + 13 + 12 = 529).
  Danh sách sub-60 đầy đủ (44 run, theo sched): T7-270's 42 run (tổng 504)
  + **3c285ee6 13** (run 270, SUCCEEDED) + **8b061543 12** (run trung gian,
  SUCCEEDED). Thành phần: **39 succeeded + 4 timeout** (c1d8e8b8/8bdc2bf4/
  b02b0c7d/d06e2124, cf 18/17/14/13) **+ 1 failed** (3f94e90c cf 9) — T7 tính
  từ breakdown của T7-270 (37+4+1 = 42) cộng 2 run SUCCEEDED mới; KHỚP
  T1-271.
  **ĐÍNH CHÍNH QUAN TRỌNG (F-271-T1-2 — T1 sở hữu, T7 kiểm độc lập KHỚP
  từng số): (h)-270 ghi sub-60 W270 = "42 run / tổng cf 509 (487 + 9 + 13)"
  là SAI — thiếu run 269 a683f8d1 (cf 8).** Ba run kết thúc sau lần đọc #17
  là a683f8d1 (8) + 3f94e90c (9) + run 270 (13), không phải "hai run mới"
  như (p)(24)-270 viết. Số đúng: **W270 = 43 run / tổng cf 517**
  (487 + 8 + 9 + 13; 504 + 13 = 517 — python3 kiểm lại). Sai số đúng bằng
  cf của a683f8d1 (8). W271 so-far = 43 + 1 = **44 / 529** (517 + 12).
  Đối chiếu thay đổi so với T1-270 (40 / 487): 487 + 8 + 9 + 13 + 12 =
  **529**; 40 + 4 = **44** — KHỚP. Bốn run mới = đúng bốn run kết thúc sau
  lần đọc #17 (a683f8d1 SUCCEEDED; 3f94e90c FAILED; run 270 SUCCEEDED;
  8b061543 SUCCEEDED). Không có run nào bị prune khỏi sub-60 lần này (cả
  40 run cũ vẫn còn hàng; 2 run bị prune — 99f456df/54b0e78e — không thuộc
  sub-60 vì cf của chúng ≥ 60 hoặc chưa finished). **W271 (so-far) =
  44 / 529** (sẽ thành W271 FINAL khi run 271 kết thúc — T7-272/T1-272 cộng
  cf-final của run 271 nếu < 60).
  Query sub-60 KHÔNG lọc status (định nghĩa đứng từ T1-262 §3).
- **GAP §112 — rà lại, KHÔNG sửa:** §112 vẫn là snapshot lịch sử đợt 183,
  đúng sau đợt 270 (T1-270 §3 kết luận; T7 không kiểm lại từng số §112 —
  ngoài phạm vi brief T7-271). KHÔNG còn nợ cập nhật nào từ các đợt
  trước đối với §112. Paths đợt này: 2 entry (LIMITS + .done, không có GAP).

## §11. Nguồn + provenance + F-219 + đính chính các lane khác

- agg-270 BẢN PARENT (neo brief §14.2-270, agg 98.333 B / `d200b925`, đợt
  KHÔNG SẠCH; (q) parent-270 = 73): r270 = 15/35/35/31; 204–270 =
  847/3.395/3.180/3.133; (h) CA #104 = 3f94e90c KHÔNG TÍNH (cf-final 9 s,
  NHẠY; chuỗi nhạy 16 → 17; SUCCEEDED 3 → 0 GÃY; F-218 56 → 57; (c2)
  13 → 14 — biên 9 s TÍNH, TIỀN LỆ BIÊN MỚI); CA #105 = run 270 KHÔNG TÍNH
  (cf-final 13 s, NHẠY; chuỗi nhạy 17 → 18; SUCCEEDED 0 → 1; F-218
  57 → 58; (c2) GIỮ 14); worker đổi muộn 15 → 17; họ CA GIỮ 57 (đóng
  băng); Backfill VẪN REVERT (đọc #18, lần NULL thứ 15 liên tiếp sau
  REVERT #2); Phantom 7 → 5; Sub-60 W270 42 / 509 — **ĐÍNH CHÍNH: đúng là
  43 / 517 (xem §10, F-271-T1-2)**; F-219 giữ neo (h)-262; Spawn đợt 270 =
  14 (sid 2987–3000); **CA #106 = run 271 — nay mâu thuẫn F-271-T7-1
  (xem §5; parent quyết).**
- T7-270 LIMITS (nộp 10:16:28Z 10/12): bảng worker #89–#103 + CA #104/#105
  đề xuất + CA #99/#100 kiểm lại + DECODE-270 quan sát — T7-271 kiểm lại
  trực tiếp #104/#105 KHỚP parent (h)-270 từng số (xem §3/§6; riêng started
  #105 đã viết lại thêm lần 2 theo #71 — T7-271 ghi nhận ở §3).
- T1-271 LIMITS (nộp ~14:47Z — BẢN T7 đọc chéo lúc ~15:05Z): lần đọc #19 +
  F-271-T1-1 (prune 99f456df) + F-271-T1-2 (đính chính W270 43/517) + phantom
  3 + sub-60 W271 44/529. T7 KHỚP T1-271 từng số backfill/phantom/sub-60/
  run trung gian (xem §1/§4/§10); T7 KHÔNG trích số (m)/arm L/rect-fix
  (ngoài phạm vi brief T7-271).
- T2-271 LIMITS (12.233 B / `d3ca8e34`, .done 14:47Z): (m) #250 FINAL + ENOSPC
  + OUTAGE cửa 270 (T7 ghi nhận lane đã nộp, không trích verdict — xem §7);
  T2 xác nhận độc lập run trung gian 8b061543 (eids 14740/14741, 77 s —
  KHỚP T7 từng số).
- T01-271/P1-271/T5-271: đã nộp LIMITS lúc T7 nộp (T7 không đối chiếu nội
  dung — ngoài phạm vi brief).
- **F-219 — GIỮ neo (h)-262 (55 run, cửa sổ 594.000 s = 6,875 ngày; run cũ
  nhất trượt +21.600 s, run mới nhất trượt +21.600 s — cửa sổ trượt, độ dài
  không đổi).** T7 kiểm trực tiếp ~14:40Z: job_runs còn 55 hàng, min sched
  1796319351 (c3b5a9be), max sched 1796913351 (run 271), window =
  594.000 s — KHỚP neo (h)-262 về độ dài; oldest đã trượt +21.600 s so với
  đọc #18 (1796297751 → 1796319351 = 2 slot).
- **Đính chính (T7 tự ghi):** (1) appendix271.py v1 dòng phantom ghi "5->4"
  là SAI (lấy số hàng thô thay cho số claimed-NULL) → đã sửa thành 3 SAU
  GO (xem §9); số phantom đúng là 3. (2) File kit đầu tiên check-gate271.sh
  ghi trước lần chạy gate script đầy đủ 7 marker (xem §9) — thứ tự chưa
  chuẩn hoàn toàn, không có file nào rơi vào cửa. (3) T7 không tự gán số
  CA FINAL cho 8b061543 hay run 271 — parent quyết ở §14.2-271 (xem §5).
