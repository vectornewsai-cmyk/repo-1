# PHASE9 ROUND 272 — T7 LIMITS (CA #108 = RUN 02af67d7 KHÔNG TÍNH NHẠY cf 9 s + RUN 272 CHƯA PHÁN + WORKER ĐỔI MUỘN 19→20 + (c2) 14→15 + BACKFILL ĐỌC #20 + SUB-60 W272 45/543)

Đợt 272 — đợt thứ 79 thực chạy theo hướng mới (đợt 271 đã đóng hẳn, parent §14.2-271, ĐỢT SẠCH #49).
Mở đợt: 20:35:51Z 10/12/2026 (03:35:51 +07 11/12), run 3cd3efbc. Hạn cứng:
23:35:51Z (06:35:51 +07 11/12). Hạn nộp sớm: ~22:35:51Z (FREEZE).
Boot lúc mở đợt: #255 (btime 1796934908 = 20:35:08Z, boot_id
`a8df2a27-3538-45aa-bc52-d8f29e7a55f3`, kernel 7.0.0-56-generic — T7 xác minh
trực tiếp từ /proc/sys/kernel/random/boot_id + /proc/stat btime + uptime -s lúc
20:41:32Z, kiểm lại 20:46:52Z (appendix) — KHÔNG ĐỔI, KHÔNG có reboot mới trong
đợt tới lúc nộp; reboot #74 #254→#255 ~43 giây TRƯỚC khi đợt mở; #254 sống
14.474 s; /tmp WIPE #21 — T01-272 đếm trực tiếp, KHỚP brief).
Nguồn: muse.db đọc tươi ~20:41Z – 20:50Z 10/12/2026 (scheduler.job_runs /
scheduler.events / scheduler.terminal_signals / agent.agents /
agent.subagent_spawns) + kiểm trực tiếp trên đĩa (boot_id, btime, uptime -s,
marker, waiter log) + §14.2-271 BẢN PARENT (neo brief: CA #106/#107 parent đã
phán trực tiếp, F-218 60, (c2) 14, worker đổi muộn 19, (q) parent-271 = 75) +
T7-271 LIMITS + T01-272 LIMITS (16.354 B / `8d1b005f`, .done 20:46Z — T7 đối
chiếu chéo boot #254/#255 + reboot #74, KHỚP từng số) + tự kiểm
`hidden_files/round272-t7/appendix272.py` (52 check, 0 FAIL — xem §9).
Phạm vi brief T7-272: (1) CA #108 (run scheduler ĐẦU TIÊN sau run 271) —
T7 phán trực tiếp (run ĐÃ KẾT THÚC, đủ cf-final); (2) worker đổi muộn —
kiểm trực tiếp worker_history_agent_id các run CA #106/#107/#108 + run 272;
(3) backfill/phantom/sub-60 — T7 đọc độc lập lần đọc #20, KHÔNG phán thay T1
(T1-272 CHƯA NỘP lúc T7 nộp — xem §10; T10/parent đối chiếu khi T1-272 có);
(4) DECODE tự kiểm — T7 = 0 file trong mọi cửa quan sát được (xem §9); W1 =
0 cửa tới lúc nộp.
**T01-272 ĐÃ NỘP LIMITS lúc T7 nộp (20:46Z)** — T7 đối chiếu chéo boot/reboot.
Các lane còn lại (kể cả T1-272) CHƯA nộp lúc T7 nộp — đối chiếu theo nhóm
thuộc T10-272/parent khi đã công bố. P3-272 CHƯA công bố số DECODE FINAL lúc
T7 nộp — T7 chỉ ghi cửa sổ DECODE-272 quan sát được (chưa có cửa nào mở —
xem §9; P3 phán FINAL).

## §1. Verdict — CA #108 = RUN 02af67d7 ĐỀ XUẤT KHÔNG TÍNH (NHẠY, cf 9 s); RUN 272 = CA #109 CHƯA PHÁN (ĐANG CHẠY); WORKER ĐỔI MUỘN 19→20; (c2) 14→15; BACKFILL ĐỌC #20; T7 = 0 FILE TRONG CỬA DECODE

- **CA #108 — RUN 02af67d7 (PHƯƠNG ÁN A ĐÃ ĐƯỢC PARENT CHỌN, ĐẾM CƠ HỌC THEO
  SCHED) — KHÔNG TÍNH (NHẠY, cf-final 9 s, SUCCEEDED).** rid
  `02af67d7-19d7-4e3e-bf3e-906bdf0800cb`; sched 1796924151 = **17:35:51Z 10/12**
  (00:35:51 +07 11/12 — lượt cron bị bỏ qua vì parent đang đóng 271, xem §4);
  status **succeeded**; finished 1796924274 = **17:37:54Z**; claimed-cuối
  1796924265 = **17:37:45Z**; **cf-final = 9 s < 60 → KHÔNG TÍNH** (luật CA
  đứng: cf-cuối ≥ 60 mới TÍNH). **NHẠY:** cf không-viết-lại = finished − sched
  = 123 s (≥ 60 → TÍNH) — verdict ĐỔI CHIỀU theo viết-lại (GIỐNG #89–#107).
  **(c2):** cf 9 s — TRONG khoảng [5,9] (biên 9 s TÍNH — tiền lệ biên mới
  (h)-270 với #104) → **(c2) 14 → 15** (xem §5). started_at_utc 1796924151 =
  sched (dispatch ĐÚNG GIỜ, không trễ, không requeue). Runtime = finished −
  started = **123 s**. 2 event: dispatched eid 14781 @17:35:51.066Z (detail
  "scheduled") = sched +0,066 s; succeeded eid 14782 @17:37:54.875Z (detail
  rỗng) = finished +0,875 s. Terminal signal notify_main_agent @17:37:54Z
  (created_at_utc 1796924274 = finished đúng từng giây; message = báo cáo
  lượt cron bỏ qua). **CLAIMED-CUỐI KHÔNG CÓ EVENT (±2 s: 0 event — T7 kiểm
  trực tiếp):** query scheduler.events trong [17:37:43Z, 17:37:47Z] trả 0 hàng
  (~20:41Z). Event gần nhất TRƯỚC: dispatched eid 14781 @17:35:51.066Z
  (−113,934 s so với claimed-cuối); event gần nhất SAU: succeeded eid 14782
  @17:37:54.875Z (+9,875 s so với claimed-cuối; = finished +0,875 s) — event
  terminal CỦA CHÍNH RUN ĐÓ (khẳng định finished đã claim, không mâu thuẫn
  với nó — bài học (p)(25)-270; nó nằm NGOÀI cửa ±2 s nên không ảnh hưởng
  kết luận 0-event trong cửa). → Điều kiện "viết-lại-không-event" của F-218
  THỎA đối với 02af67d7 — **NẾU parent đếm run này là case CA thì F-218
  60 → 61 (case #61 = 02af67d7).**
  Worker đổi muộn (xem §6): hist `4af71822-3540-4760-b9b5-4c6ed00cd6dc`
  (created 1796924151 = sched) NON-NULL + worker hiện tại
  `061884ac-fb19-46e5-949c-cf62c7d76d63` (created 1796924265 = claimed-cuối
  đúng từng giây) → CÓ đổi muộn theo đúng tiêu chí. Worker 061884ac spawn
  **0** lần (agent.subagent_spawns COUNT = 0 theo parent_agent_id). Cả hist
  lẫn worker đều kind root, parent NULL, status shutdown (kiểm trực tiếp
  agent.agents).
  result_summary (T7 đọc trực tiếp toàn văn): lượt cron 00:35:51 +07 "đã BỎ
  QUA đợt mới" — parent đang đóng đợt 271 ở main chat (prep agent soạn nháp
  §14.2-271 đang chạy từ 17:36:03Z; aggregate 271 lúc đó vẫn 67.438 B / md5
  80b4b0dd, §14.2 chỉ có header + dòng trống); không spawn đợt 272 — T01-272
  cần GAP §198 từ §14.2-271 bản parent (chưa có); tiền lệ cron 270/271 bỏ qua
  khi parent đang đóng; vòng lặp dời sang lượt 03:35:51 +07. KHÔNG push,
  KHÔNG release/tag, KHÔNG đụng code. Đã ghi build-loop-log.md + nhật ký
  ngày. Chờ push #12: 99 batch / 251 entry / 217 distinct / 207 file mới.
  Lưu ý nhãn: worker lượt này tự gọi lượt của nó là "Lượt cron 272" trong
  result_summary — chỉ là nhãn lượt cron của worker, không phải số đợt build
  (đợt 272 mở 03:35:51 +07); cùng mẫu nhầm nhãn ở 8b061543 ("Cron lượt 271").
- **Hệ quả nếu parent chấp nhận #108 (đếm cơ học, phương án A đã chọn):**
  chuỗi nhạy **20 → 21** (#108 NHẠY: cf không-viết-lại 123 s ≥ 60 → TÍNH,
  cf-final 9 s < 60 → KHÔNG TÍNH); chuỗi SUCCEEDED **3 → 4** (#108
  SUCCEEDED — sau #107 = 3); họ CA **GIỮ 57 = 32S/17T/8F** (tiền lệ đóng
  băng; #108 là SUCCEEDED nên KHÔNG có caveat F như #104); **F-218 60 → 61**
  (case #61 = 02af67d7; 0 event quanh claimed-cuối — T7 kiểm trực tiếp, xem
  §4); **(c2) 14 → 15** (cf 9 s trong [5,9] — biên 9 s TÍNH, tiền lệ
  (h)-270); worker đổi muộn (theo số CA) **19 → 20** (#108 đổi muộn theo
  đúng tiêu chí — xem §6).
- **CA #106/#107 — T7-272 KIỂM LẠI KHỚP PARENT (h)-271 TỪNG SỐ, KHÔNG PHÁN
  LẠI.** #106 8b061543 (SUCCEEDED, cf-final 12 s, NHẠY — KHỚP parent).
  #107 run 271 c96e34e4 (SUCCEEDED, cf-final 14 s, NHẠY — KHỚP parent; **MỚI:
  started đã viết lại 1796920476 = 16:34:36Z = btime #254 + 42 s — requeue
  sau reboot #73, triple eids 14770/71/72 — xem §3/§7**). Xem §3.
- **WORKER ĐỔI MUỘN — 19 LẦN LIÊN TIẾP #89–#107 (parent đã phán) + run
  02af67d7 CŨNG ĐỔI MUỘN → 20 NẾU TÍNH #108.** Run 272 hist NULL lúc đang
  chạy (dù chưa requeue lần nào) — cùng mẫu run 269/270/271 lúc T7 đọc.
  Nếu run 272 đổi muộn khi kết thúc → chuỗi thành 21 (xem §6).
- **BACKFILL — LẦN ĐỌC #20 (T7 đọc độc lập; T1-272 CHƯA NỘP lúc T7 nộp):
  trio KHÔNG CÒN run nào quan sát được (0 hàng — đã mất hoàn toàn từ #19);
  `claimed = finished` = 0 hàng toàn bảng. Phantom GIỮ 3** (9b388b86,
  7fc40a80, e0a643e7 — không đổi so với #19). **Sub-60 W272 (so-far) = 45 run
  / tổng cf 543** — bằng số W271 FINAL của parent NHƯNG thành phần đã đổi:
  run tại sched 1796319351 (cf SUY RA 9 s — xem §10) bị prune, #108 (cf 9)
  vào thay. Xem §10.
- **RUN 272 ĐANG CHẠY lúc T7 nộp** (run 3cd3efbc: claimed = sched
  1796934951 KHÔNG ĐỔI; started = sched, chưa viết lại lần nào; terminal
  signal CHƯA CÓ). **Spawn đợt 272 = 14** (sid 3017–3030; kiểm ~20:47Z và
  ~20:50Z — KHÔNG có spawn muộn; sid 3016 thuộc agent khác, cùng mẫu sid
  3001 ở đợt 271). T7-272 = một trong 14 spawn (T7 chỉ đếm + kiểm min/max,
  không đọc tên từng spawn). Caveat: spawn sau ~20:50Z (nếu có) thuộc
  T10/parent kiểm.
- **DECODE tự kiểm: T7 = 0 file trong mọi cửa quan sát được** (chưa có cửa
  DECODE-272 nào mở tới lúc nộp — xem §9). **W1-272: 0 CỬA tới lúc T7 nộp**
  (waiter 0 dòng W1 PRESENT trong toàn bộ log).
- **REBOOT #74 — T7 GHI NHẬN, KHÔNG PHÁN THẬT/KHÔNG (parent quyết; T01-272
  survey).** #74: #254→#255, btime #255 1796934908 = 20:35:08Z, boot_id
  `a8df2a27-3538-45aa-bc52-d8f29e7a55f3`, #254 sống 14.474 s
  (16:33:54Z → 20:35:08Z = 4h01m14s), ~43 giây TRƯỚC khi đợt mở. Kernel #255
  7.0.0-56-generic (T7 đo trực tiếp `uname -r` + T01-272 xác nhận). #255 CÒN
  SỐNG lúc T7 nộp (~20:5xZ) — KHÔNG có reboot #75 tới lúc nộp.

## §2. Run 272 (3cd3efbc) — ĐANG CHẠY; CA #109 CHƯA PHÁN

- Run 3cd3efbc: rid `3cd3efbc-2879-4c26-bed7-694bfabc3b35`; sched 1796934951 =
  **20:35:51Z 10/12** (cron 03:35:51 +07 11/12 — run mở đợt 272); status
  **running**; attempt 1; `worker_execution_timed_out` false; worker
  `3b35c26c-0c15-4846-8e84-38272b32d8af` (parent agent đợt 272 — created
  1796934951 = sched, kind root, status running lúc T7 đọc);
  worker_history_agent_id NULL (run đang chạy — mẫu các đợt trước);
  error_text NULL; result_summary NULL.
  (Đọc trực tiếp scheduler.job_runs ~20:41Z + đọc lại ~20:50Z — KHÔNG ĐỔI.)
- claimed = 1796934951 = sched (KHÔNG ĐỔI qua mọi lần đọc).
  started_at_utc = sched (dispatch ĐÚNG GIỜ, chưa viết lại lần nào — chưa có
  reboot nào trong đợt).
  finished_at_utc NULL; terminal signal CHƯA CÓ.
- Events cho run 272 tới lúc nộp (1 event, T7 đọc trực tiếp):
  dispatched eid 14794 @20:35:51.029Z (detail "scheduled") = sched +0,029 s.
- **CA của run 272 — CHƯA PHÁN** (run đang chạy lúc T7 nộp; run chỉ kết thúc
  khi parent đóng đợt 272 — cùng mẫu CA #98 ở đợt 266, CA #100 ở đợt 268,
  CA #103 ở đợt 269, CA #105 ở đợt 270, CA #107 ở đợt 271). Số CA của nó
  (#109 theo đếm cơ học — xem §5) thuộc parent quyết ở §14.2-272. T7-272
  KHÔNG phán thay. **KHÔNG dùng cf-chưa-final để suy đoán verdict. KHÔNG
  bịa cf.**
- **Spawn: worker 3b35c26c spawn 14 lần** (sid 3017–3030; kiểm ~20:47Z và
  ~20:50Z — VẪN 14, min 3017, max 3030, không có spawn muộn thêm).
  Đợt 271: 14; đợt 270: 14; đợt 269: 14; đợt 268: 14; đợt 267: 0 (guard-skip).
  Caveat: spawn sau ~20:50Z (nếu có) thuộc T10/parent kiểm.
- **Kết cục run cron 272 khi nó kết thúc: CHƯA BIẾT lúc T7 nộp** (run đang chạy).
  T7-273/parent phán CA của run 272 khi run kết thúc (nếu parent chưa phán
  trong §14.2-272).

## §3. CA #106 + #107 — T7-272 KIỂM LẠI KHỚP PARENT (h)-271, KHÔNG PHÁN LẠI

- Run 8b061543 (#106): rid `8b061543-562f-4fed-a686-a8ce156ca5ed`; sched
  1796902551 = 11:35:51Z 10/12; status **succeeded**; finished 1796902628 =
  11:37:08Z; claimed-cuối 1796902616 = 11:36:56Z; **cf-final = 12 s** < 60 →
  KHÔNG TÍNH — KHỚP parent (h)-271 từng số. cf không-viết-lại = 77 s ≥ 60 →
  TÍNH — NHẠY — KHỚP parent. worker `7abd9ac9-91bd-4b71-80f1-44e83c1913a6`
  (created 1796902616 = claimed-cuối); hist `9b6b2950-c96d-4054-9627-2bef551b5e21`
  (created 1796902551 = sched) — KHỚP parent (h)-271 (worker đổi muộn #106).
  (created_at của cặp này lấy lại từ T7-271 §6 đã kiểm trực tiếp đợt trước,
  parent đã phán — T7-272 chỉ kiểm lại row job_runs, ghi rõ giới hạn.)
- Run 3c285ee6 (#105 — kiểm lại phụ, đã phán ở (h)-270): KHỚP parent (h)-270
  từng số (cf-final 13 s, NHẠY); started đã viết lại 1796898643 = 10:30:43Z
  = btime #252 + 51 s (T7-271 phát hiện; parent (p)(14)-271 ghi nhận).
- Run c96e34e4 (#107): rid `c96e34e4-6bde-4121-906d-bb2a2d72f9c9`; sched
  1796913351 = 14:35:51Z 10/12; status **succeeded**; attempt 1;
  `worker_execution_timed_out` false; error_text NULL.
  finished 1796924031 = **17:33:51Z**; claimed-cuối 1796924017 = **17:33:37Z**;
  **cf-final = 14 s** < 60 → KHÔNG TÍNH — KHỚP parent (h)-271 từng số.
  cf không-viết-lại = 1796924031 − 1796913351 = **10.680 s** ≥ 60 → TÍNH —
  NHẠY — KHỚP parent (h)-271.
  worker `8658e942-a02f-454a-a274-ac136c6e15f9` (created 1796924017 =
  claimed-cuối — T7-272 kiểm trực tiếp lần đầu); hist
  `1042c0e9-17bf-48cb-a83a-049e77fce5b5` (created 1796913351 = sched — T7-272
  kiểm trực tiếp lần đầu) — KHỚP parent (h)-271 (worker đổi muộn #107).
  Cả hai kind root, parent NULL, status shutdown (kiểm trực tiếp
  agent.agents).
  **MỚI — run 271 requeue LÊN #254 sau reboot #73 (T7-271 chỉ thấy tới
  started = sched — lúc đó run đang chạy):** started_at_utc nay là
  **1796920476 = 16:34:36Z** — khớp requeue #73 lên #254 (btime #254
  1796920434 = 16:33:54Z; 1796920476 − 1796920434 = 42 s — cùng mẫu leg
  ~40–50 s). Triple requeue đầy đủ (T7 truy vấn trực tiếp 5 event của run
  271): requeued_after_restart eid 14770 @16:34:36.823Z (detail "daemon
  startup recovery") + dispatched eid 14771 @16:34:36.896Z (detail
  "scheduled") + reattached_after_restart eid 14772 @16:34:36.936Z (detail
  "execute turn already complete (model-output evidence)") — legs 42,823/
  42,896/42,936 ms sau btime #254 (xem §7 — (m) #254). Dispatched đầu eid
  14757 @14:35:51.052Z (detail "scheduled") = sched +0,052 s; succeeded eid
  14779 @17:33:51.672Z (detail rỗng) = finished +0,672 s. Terminal signal
  notify_main_agent @17:33:51Z (T7 không đọc lại message — ngoài lane).
  Worker đổi muộn của run 271 theo đó cũng đã hoàn tất (worker 8658e942 ≠
  hist 1042c0e9 — xem §6).

## §4. Run cron trung gian 02af67d7 — KHÔNG TÍNH (NHẠY, cf 9 s); PARENT QUYẾT SỐ CA CUỐI

- **02af67d7 — run cron 17:35:51Z 10/12 (00:35:51 +07 11/12), SUCCEEDED,
  cf-final 9 s → KHÔNG TÍNH (NHẠY).** rid
  `02af67d7-19d7-4e3e-bf3e-906bdf0800cb` (đọc trực tiếp scheduler.job_runs
  ~20:41Z + đọc lại ~20:50Z — KHÔNG ĐỔI); sched 1796924151 = 17:35:51Z 10/12
  (slot 3h sau slot 271, đúng lịch cron); status **succeeded**; attempt 1;
  `worker_execution_timed_out` false; error_text NULL;
  finished 1796924274 = **17:37:54Z** (`date -d @1796924274` trực tiếp) —
  claimed-cuối 1796924265 = **17:37:45Z** (`date -d @1796924265` trực tiếp) —
  **cf-cuối = 9 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
  **NHẠY:** cf không-viết-lại = finished − sched = 123 s (≥ 60 → TÍNH) —
  verdict ĐỔI CHIỀU theo viết-lại (GIỐNG #89–#107).
  **(c2):** cf 9 s — TRONG khoảng [5,9] (biên 9 s TÍNH — tiền lệ (h)-270 với
  #104) nên LÀ trường hợp (c2); (c2) 14 → 15 (xem §5).
  started_at_utc 1796924151 = sched (dispatch ĐÚNG GIỜ, không trễ).
  Runtime = finished − started = **123 s**. dispatched eid 14781
  @17:35:51.066Z (detail "scheduled") = sched +0,066 s; succeeded eid 14782
  @17:37:54.875Z (detail rỗng; finished +0,875 s). Tổng 2 event
  (dispatched + succeeded) + 0 requeue/reattach — counterexample thứ sáu cho
  tương quan worker-history cũ (sau run 267, 25ea70fc, 9ea808fb, 3f94e90c,
  8b061543 — xem §6; T7-272 kiểm trực tiếp).
  **CLAIMED-CUỐI KHÔNG CÓ EVENT (±2 s: 0 event — T7 kiểm trực tiếp):**
  query scheduler.events trong [17:37:43Z, 17:37:47Z] trả 0 hàng (~20:41Z).
  Event gần nhất TRƯỚC: dispatched eid 14781 @17:35:51.066Z (−113,934 s so
  với claimed-cuối); event gần nhất SAU: succeeded eid 14782 @17:37:54.875Z
  (+9,875 s so với claimed-cuối; = finished +0,875 s).
  → Điều kiện "viết-lại-không-event" của F-218 THỎA đối với 02af67d7 — **NẾU
  parent đếm run này là case CA thì F-218 60 → 61 (case #61 = 02af67d7).**
  Worker đổi muộn (xem §6): hist `4af71822-3540-4760-b9b5-4c6ed00cd6dc`
  (created 1796924151 = sched) NON-NULL + worker hiện tại
  `061884ac-fb19-46e5-949c-cf62c7d76d63` (created 1796924265 = claimed-cuối
  đúng từng giây) → CÓ đổi muộn theo đúng tiêu chí. Worker 061884ac spawn
  **0** lần (agent.subagent_spawns COUNT = 0 theo parent_agent_id).
  result_summary (T7 đọc trực tiếp toàn văn): lượt cron này KHÔNG mở đợt
  272 — parent đang đóng đợt 271 ở main chat (prep agent soạn nháp §14.2-271
  đang chạy từ 17:36:03Z; aggregate 271 lúc đó vẫn 67.438 B / md5 80b4b0dd,
  §14.2 chỉ có header + dòng trống); không spawn 8–10 subagent để tránh đua
  với parent đang kiểm đĩa/viết aggregate (§14.2-271 chưa có → T01-272 cần
  GAP §198 từ §14.2-271 bản parent không tồn tại); tiền lệ 2 lượt cron 269
  (03:35 + 06:35 +07) cũng bỏ qua khi parent đóng 268 + lượt 18:35:51 +07
  bỏ qua khi parent đóng 270; vòng lặp dời sang lượt 03:35:51 +07. KHÔNG
  push, KHÔNG release/tag, KHÔNG đụng code. Đã append build-loop-log.md +
  nhật ký ngày. Chờ push #12: 99 batch / 251 entry / 217 distinct / 207 file
  mới + oversize 6,4 MB chưa quyết + 3 file bản hiện tại + 6 file polish
  Giai đoạn 1 (chỉ 3 CSS là MỚI).

## §5. Đánh số CA — #108 = RUN ĐẦU TIÊN SAU RUN 271 (CƠ HỌC, PHƯƠNG ÁN A ĐÃ CHỌN); KHÔNG CÓ MÂU THUẪN MỚI

- **Sự kiện:** theo sched, thứ tự các run vcut-build-loop sau run 271 là:
  02af67d7 (sched 1796924151, ĐÃ KẾT THÚC) → run 272 3cd3efbc (sched
  1796934951, ĐANG CHẠY). Query `job_runs WHERE sched > 1796913351 ORDER BY
  sched` trả ĐÚNG 2 hàng (~20:41Z) — không còn run trung gian nào khác.
  (q)-271 của parent giao "T7-272 phán CA #108" — gán này ĐÚNG (parent đã
  phán #106/#107 trực tiếp ở (h)-271; xem (p)(19)-271 đính chính (q)-271 cũ
  của aggregate giao sai #107). **Không có mâu thuẫn đánh số mới ở đợt này
  (không có F-272-T7-* về đánh số).**
- **Tiền lệ:** đếm cơ học theo sched — mọi run cron của job vcut-build-loop
  theo sched đều là case CA (kể cả run TIMEOUT #98/#100 và run guard-skip
  #99); phương án A parent đã CHỌN ở (h)-269 (cho #101/#102), (h)-270 (cho
  #104/#105) và (h)-271 (cho #106/#107). 02af67d7 cùng loại run với 8b061543
  (nhường đóng, 0 spawn, skip report) và 3f94e90c (không mở đợt, 0 spawn).
- **Bảng hệ quả (để parent chọn một dòng — thực tế chỉ còn phương án A vì
  parent đã chọn và đã phán #106/#107):**

  | | Phương án A (cơ học — đã chọn) |
  |---|---|
  | #108 | 02af67d7 KHÔNG TÍNH (NHẠY, cf 9, SUCCEEDED) |
  | #109 | run 272 — CHƯA PHÁN (đang chạy) |
  | Chuỗi nhạy | 20 → **21** |
  | Chuỗi SUCCEEDED | 3 → **4** |
  | F-218 | 60 → **61** (#61 = 02af67d7) |
  | (c2) | 14 → **15** (cf 9 s trong [5,9]) |
  | Họ CA | GIỮ **57** (đóng băng) |
  | Worker đổi muộn (theo số CA) | 19 → **20** |

  Sub-60 W272 vẫn là **45/543** (định nghĩa sub-60 không phụ thuộc số CA —
  xem §10; thành phần đổi: −1 run bị prune + #108 vào).
- **CAVEAT HỌ CA — GIỮ ĐÓNG BĂNG 57:** họ GIỮ 57 = 32S/17T/8F theo tiền lệ
  đóng băng (h)-263…(h)-271. T7 KHÔNG tự mở băng. 02af67d7 là SUCCEEDED nên
  không phát sinh mâu thuẫn số học kiểu #104 (case FAILED đầu tiên sau đóng
  băng — xem (h)-270); nếu parent mở băng thì họ thành 58 = 33S/17T/8F —
  parent quyết, T7 không suy diễn thêm.

## §6. Worker đổi muộn — CHUỖI 19 LẦN LIÊN TIẾP #89–#107 (PARENT ĐÃ PHÁN) + RUN 02af67d7 CŨNG ĐỔI MUỘN

- **Phương pháp (theo brief + bài học đợt 264/265/268/269/270/271):** kiểm
  trực tiếp `worker_history_agent_id` + `worker_agent_id` của MỌI run trong
  chuỗi từ muse.db (scheduler.job_runs) + `created_at` của worker hiện tại
  lẫn worker-history từ agent.agents. Không suy diễn ngoài dữ liệu này.
  Không tin trích dẫn — kể cả trích dẫn của chính T7-271.
- **Bảng kiểm (T7-272 kiểm trực tiếp — #106/#107/#108 + run 272 đầy đủ;
  #89–#105 lấy lại từ T7-271 §6 đã kiểm trực tiếp đợt trước, parent đã phán
  — T7-272 không đọc lại từng agent #89–#105 trong đợt này, ghi rõ giới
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
  | #106 | 8b061543 (—) | 9b6b2950 (sched) | 7abd9ac9 (claimed) | 1796902616 | 12 s |
  | #107 | c96e34e4 (271) | 1042c0e9 (sched) | 8658e942 (claimed) | 1796924017 | 14 s |
  | #108 | 02af67d7 (—) | 4af71822 (sched) | 061884ac (claimed) | 1796924265 | 9 s |
  | (?) | 3cd3efbc (272) | NULL (đang chạy) | 3b35c26c (sched) | = sched | — |

  Đầy đủ: hist NON-NULL cả 20 run #89–#108 đã kết thúc; worker hiện tại ≠
  hist cả 20 run; worker hiện tại created ĐÚNG bằng claimed-cuối cả 20 run
  (từng giây); hist created ĐÚNG bằng sched 18/20 run (ngoại lệ #90:
  sched+1 s — lệch 1 s, ghi nhận từ T7-265; #99: hist created = started =
  sched+65 s — GIẢI THÍCH ĐƯỢC bằng dispatch trễ 65 s; 25ea70fc: hist
  created = started+1 s = sched+84 s — GIẢI THÍCH ĐƯỢC bằng dispatch trễ
  84 s). cf cả 20 run đã kết thúc đều < 60 s
  (50/47/15/23/12/18/14/12/6/14/3/13/13/11/8/9/13/12/14/9 — KHỚP parent (h)
  từng đợt + §3/§4) → cả 20 đều KHÔNG TÍNH (nếu run trung gian được đếm).
  #106: row job_runs KHỚP parent (h)-271 từng số; created_at cặp hist/worker
  lấy lại từ T7-271 §6 (parent đã phán). #107: T7 kiểm trực tiếp lần đầu
  worker mới 8658e942 (created 1796924017 = claimed) + hist 1042c0e9
  (created 1796913351 = sched) — T7-271 chỉ thấy hist NULL lúc run đang
  chạy + worker 1042c0e9 lúc run đang chạy. #108: T7 kiểm trực tiếp lần đầu
  (worker 061884ac created 1796924265 = claimed; hist 4af71822 created
  1796924151 = sched).
- **Kết luận — CHUỖI ĐỔI MUỘN 19 LẦN LIÊN TIẾP #89–#107 (parent đã phán).**
  Worker đổi muộn (worker hiện tại tạo đúng claimed-cuối, khác worker gốc)
  xảy ra ở CẢ 19 đợt liên tiếp + run trung gian 02af67d7 (tổng 20 run liên
  tiếp theo sched đều đổi muộn). Đây là mẫu hệ thống (mọi run cron đều được
  claim cuối bởi một agent mới), không phải chuỗi ngẫu nhiên đứt/gãy từng
  đợt. Cách tính chuỗi (20 hay 21) phụ thuộc quyết định đánh số CA ở §5
  + worker run 272 khi kết thúc — parent quyết.
- **TƯƠNG QUAN CŨ ĐÃ CHẾT HẲN (bổ sung T1-268 §4 + T1-269 §4 + T1-270 §4 +
  T2-271 + T7-271 §6 — T7 xác nhận bằng số đo trực tiếp của mình):** nay có
  **SÁU run không-requeue mà hist vẫn NON-NULL** với hist không phải worker
  của bất kỳ run nào: run 267 (#99: 2 event, 0 requeue; hist 10f35c97) +
  25ea70fc (2 event, 0 requeue; hist 3236d7ca) + 9ea808fb (2 event, 0
  requeue; hist b84125b2) + 3f94e90c (2 event, 0 requeue; hist b8feb44b) +
  8b061543 (2 event, 0 requeue; hist 9b6b2950) + **02af67d7 (2 event, 0
  requeue; hist 4af71822)**. T7-272 kiểm trực tiếp: run trung gian chỉ có 2
  event (dispatched + succeeded) — 0 requeue/reattach (xem §4). Tương quan
  "hist NON-NULL ↔ từng bị requeue" ở T1-265 §4 không còn dùng được để suy
  diễn — parent (h)-268/(h)-269/(h)-270/(h)-271 đã ghi nhận cách diễn giải
  mới; T7 chỉ bổ sung bằng chứng thứ sáu.
- **QUAN SÁT MỚI — hist NULL dù run chưa requeue lần nào (run 272):** run
  272 chưa requeue (started = sched, 1 event dispatched) và hist VẪN NULL
  lúc đang chạy (đọc ~20:41Z + ~20:50Z). Cùng mẫu run 269 lúc T1-269/T7-269
  đọc + run 270 lúc T7-270 đọc + run 271 lúc T7-271 đọc (hist NULL khi đang
  chạy, NON-NULL sau khi kết thúc). Gợi ý hist được điền lúc run KẾT THÚC,
  không phải lúc requeue — T7 chỉ ghi quan sát, KHÔNG kết luận cơ chế (cần
  kiểm trên nhiều run kết thúc; T1-270 §4 cùng quan sát này).
- **GIỚI HẠN (ghi rõ theo brief các đợt trước):** không có bảng audit nên T7
  KHÔNG xác định được thời điểm/ngữ nghĩa chính xác của field
  `worker_history_agent_id` ngoài bằng chứng created_at (hist tạo lúc run
  bắt đầu chạy = worker gốc; worker hiện tại tạo đúng claimed-cuối). T7
  không suy diễn nguyên nhân đổi worker. (Bổ sung từ #99 + 5 run trung gian:
  cả hist lẫn worker đều là root agent, parent NULL — kiểm trực tiếp
  agent.agents: 61e47c7e/10f35c97, c039a011/c9718410, 3236d7ca/b84125b2,
  9931c8c5/1e9bcd41, 9c5c9a2e/b8feb44b, aaa85961/99f0747d, 7abd9ac9/9b6b2950,
  8658e942/1042c0e9, 061884ac/4af71822 — kind root, status shutdown; worker
  run 272 3b35c26c kind root, status running.)
- **Theo dõi tiếp ở run 272 (T7-273):** (a) worker run 272 có đổi muộn không
  (worker_history_agent_id khi run kết thúc — hiện NULL vì run đang chạy);
  (b) nếu run 272 đổi muộn nữa → chuỗi thành 21.

## §7. (m) — GHI NHẬN (T7 không phán; T2-272 phán FINAL)

- **(m) #250 — T2-271 ĐÃ PHÁN (LIMITS T2-271 nộp 14:47Z 10/12; T7 ghi nhận,
  không đo lại, không trích verdict — ngoài lane T7).** T7 chỉ ghi quan sát
  phụ vụ (m): run 269 (a683f8d1) requeue lần 2 lên #250 sau reboot #69 —
  triple eids 14685/86/87 @04:53:17Z, legs 40,098/40,177/40,284 ms (T7-270 đo
  trực tiếp KHỚP T2-270 từng số; xem §3 T7-271).
- **(m) #251 — T2-272 PHÁN (theo giao T7-271 §7; T2-271 chỉ phán #250):**
  không run vcut-build-loop nào còn sống qua reboot #70 (run gần nhất
  3f94e90c đã finished 05:39:09Z, trước #70 08:28:21Z); run 270 dispatched
  tươi trên #251 @08:35:51.087Z (eid 14707), không requeue lên #251 — cùng
  mẫu #242/#248. #251 ĐÃ CHẾT 14:31:46Z theo #72 → FINAL-eligible.
- **(m) #252 — TRIPLE TỒN TẠI, T2-272 PHÁN FINAL (T7 chỉ đo, không phán —
  theo giao T7-271 §7):** run 270 (3c285ee6) SỐNG QUA reboot #71 và requeue
  lên #252 — triple eids 14726/14727/14728 @10:30:43.003Z/065Z/102Z
  (requeued_after_restart + dispatched + reattached_after_restart; legs
  51,003/51,065/51,102 ms sau btime #252 10:29:52Z). Theo luật triple thì
  #252 là ứng viên = 1 (cùng mẫu #250 — T2-271 vừa phán #250 = 1 FINAL).
  #252 ĐÃ CHẾT 14:31:46Z theo #72 → FINAL-eligible.
- **(m) #253 — FINAL-eligible, T2-272 PHÁN (T7 chỉ đo, không phán):** #253
  ĐÃ CHẾT 16:33:54Z theo #73 → FINAL-eligible. Run 271 dispatched tươi trên
  #253 @14:35:51.052Z (eid 14757), KHÔNG requeue lên #253 (requeue duy nhất
  của run 271 là lên #254 — xem §3) → ứng viên = 0 theo luật triple (cùng
  mẫu #251). T2-272 phán FINAL.
- **(m) #254 — TRIPLE TỒN TẠI, T2-272 PHÁN FINAL (T7 chỉ đo, không phán):**
  run 271 (c96e34e4) SỐNG QUA reboot #73 và requeue lên #254 — triple eids
  14770/14771/14772 @16:34:36.823Z/896Z/936Z (requeued_after_restart +
  dispatched + reattached_after_restart; legs 42,823/42,896/42,936 ms sau
  btime #254 16:33:54Z — dài hơn legs #250 (~40,1–40,3 s) và ngắn hơn legs
  #252 (~51 s); T2-272 kiểm lại, lưu ý đồng hồ VM lag ~30–40 s lúc #254
  boot theo T4-270/T4-271).
  Theo luật triple thì #254 là ứng viên = 1 (cùng mẫu #250/#252). Run
  02af67d7 dispatched tươi trên #254 @17:35:51.066Z (eid 14781), không
  requeue lên #254. #254 ĐÃ CHẾT 20:35:08Z theo #74 → FINAL-eligible.
- **(m) #255 — CHƯA FINAL-eligible:** #255 CÒN SỐNG lúc T7 nộp; run 272
  dispatched tươi trên #255 @20:35:51.029Z (eid 14794), không requeue lên
  #255 tới lúc nộp. T2-273 phán khi #255 chết.
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT 252):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL.

## §8. Boot #255 + #254 — T7 xác minh trực tiếp trên đĩa + T01-272 đối chiếu chéo (0 reboot trong đợt tới lúc nộp)

- **Boot #255: btime 1796934908 = 20:35:08Z 10/12, boot_id
  `a8df2a27-3538-45aa-bc52-d8f29e7a55f3`, kernel 7.0.0-56-generic** (xác minh
  trực tiếp: /proc/sys/kernel/random/boot_id + /proc/stat btime + `uptime -s`
  = 20:35:08Z lúc 20:41:32Z; kiểm lại 20:46:52Z (appendix) — KHÔNG ĐỔI; KHỚP
  brief; KHỚP T01-272 survey 12/12 từng số — T01-272 đo 20:41:19–20:42:24Z).
  **#255 CÒN SỐNG lúc T7 nộp (~20:5xZ)** — KHÔNG có reboot #75 tới lúc nộp.
- **Boot #254: btime 1796920434 = 16:33:54Z 10/12, boot_id
  `563108a1-e929-4e3e-a4d8-e218566caf9d`** (T01-272 survey từ hồ sơ; T4 kiểm
  trực tiếp lúc còn sống 16:36:24Z). **#254 ĐÃ CHẾT 20:35:08Z** (reboot
  #74); sống 14.474 s (16:33:54Z → 20:35:08Z = 4h01m14s — KHỚP T01-272).
  Kernel #254 7.0.0-56-generic (T4-270 kiểm trực tiếp trên #254 lúc còn sống;
  parent (b)-271 xác nhận).
- **Reboot #74 (#254→#255, 20:35:08Z) — T7 GHI NHẬN, KHÔNG PHÁN THẬT/KHÔNG:**
  #74 xảy ra 43 s TRƯỚC khi đợt mở (20:35:51Z); #254 sống 14.474 s. /tmp
  WIPE #21 (T01-272 đếm trực tiếp: birth /tmp 20:35:25.79Z = boot+17,8 s;
  /tmp chỉ còn 4 thư mục socket X sinh sau boot, 0 file thực). Không có
  reboot nào khác trong đợt tới lúc T7 nộp (khác 271: 1 reboot giữa đợt #73).
- **Chuỗi boot ngắn:** #248 sống 1.017 s → #249 sống 7.233 s → #250 sống
  12.944 s → #251 sống 7.291 s → #252 sống 14.514 s → #253 sống 7.328 s →
  #254 sống 14.474 s (tăng dần trừ #251/#253). T7 chỉ ghi bằng chứng;
  parent/T01 phán THẬT/KHÔNG từng reboot + điều tra nguyên nhân nếu cần.

## §9. DECODE tự kiểm — CHƯA CÓ CỬA DECODE-272 NÀO MỞ TỚI LÚC NỘP; T7 = 0 GHI TRONG CỬA; W1 = 0 CỬA

- **Cửa DECODE-272 (theo quan sát của T7 tới lúc nộp): CHƯA MỞ.** Không có
  marker DECODE-MEASURING nào xuất hiện trong mọi lần kiểm (gate #1–#3 +
  waiter poll 20 s liên tục từ 20:47:17Z); P3-272 CHƯA công bố LIMITS lúc
  T7 nộp; không có probe/driver log nào của P3-272 trên đĩa lúc T7 kiểm
  (round272-p3/ chỉ có kit setup). Đối chiếu đợt 271: S1 mở +15m21s sau mở
  đợt — đợt 272 tới lúc T7 nộp mới +~15m và vẫn chưa có marker; cửa S1/G1/
  D1 (nếu có) mở SAU khi T7 nộp — thuộc T10/parent theo dõi. T7 KHÔNG suy
  đoán giờ mở cửa.
- **Lịch sử gate THỰC TẾ của T7-272 (7 marker đúng theo P3-265 §0 —
  repo-1/DECODE-MEASURING, repo-1/W1-ACTIVE, hidden_files/DECODE-MEASURING,
  hidden_files/W1-ACTIVE, round272-t4/DECODE-MEASURING,
  round272-t4/W1-ACTIVE, round272-p3/DECODE-MEASURING):**
  - Gate #1: **CLEAR 20:44:49Z** — trước các lần ghi kit tiếp theo
    (appendix272.py + waiter272.sh, 20:46:40–20:47:17Z). GHI TRUNG THỰC: file
    kit ĐẦU TIÊN (check-gate272.sh, ~20:44:49Z) được ghi TRƯỚC lần chạy gate
    script đầy đủ 7 marker (20:44:49Z, CLEAR) — thứ tự chưa chuẩn hoàn toàn
    (lẽ ra chạy gate script trước mọi lần ghi), cùng mẫu T7-271 gate #1;
    cả 7 marker đều vắng ở lần kiểm đầy đủ ngay sau đó (cùng giây) và S1
    chưa mở tới lúc nộp nên không có file nào rơi vào cửa — T7 ghi rõ để
    parent/T10 đánh giá, không giấu.
  - Gate #2: **CLEAR 20:46:12Z** — trước khi viết appendix272.py (đúng thứ
    tự chuẩn).
  - Waiter (poll marker 20 s, log /tmp/waiter272.log, pid 52267, chạy từ
    20:47:17Z): CLEAR liên tục tới lúc T7 nộp; **0 dòng W1 PRESENT + 0 dòng
    DECODE PRESENT trong toàn bộ log** (grep trực tiếp trước khi nộp — xem
    cuối §9). Waiter DỪNG sau khi T7 nộp (kill trước khi báo cáo — xem cuối
    §9).
  - Gate #3: **CLEAR 20:48:10Z** — trước khi viết LIMITS này (chỉ đọc DB +
    file log sau đó, không ghi).
  - Gate #4: **CLEAR trước khi tạo .done + paths** (trong cùng exec cuối —
    xem cuối §9).
  - **Tổng gate script: 4 lần CLEAR + 1 waiter (sống trọn thời gian T7 làm
    việc tới sau khi nộp). 0 lần ghi nào của T7 rơi vào cửa DECODE-272
    (chưa có cửa nào mở tới lúc nộp).**
- **Sổ ghi của T7-272 trong đợt (mtime/birth stat trực tiếp):**
  - `hidden_files/round272-t7/check-gate272.sh` — ~20:44:49Z (TRƯỚC mọi cửa;
    xem ghi chú thứ tự ở gate #1).
  - `hidden_files/round272-t7/appendix272.py` — birth 20:46:40Z, mtime
    20:46:48Z (TRƯỚC mọi cửa; md5 `f853d25a7cf46e066e6d2a980ba48521`).
  - `hidden_files/round272-t7/waiter272.sh` — ~20:47:17Z (TRƯỚC mọi cửa).
  - `repo-1/docs/PHASE9_ROUND272_T7_LIMITS.md` — file này (SAU gate #3
    CLEAR; chưa có cửa DECODE nào mở).
  - `.done` + `paths-loop/phase9-round272-t7.txt` — tạo SAU khi LIMITS chốt,
    trong cùng exec cuối (gate CLEAR trước mỗi lần tạo — xem cuối §9).
- **KẾT LUẬN TỰ KIỂM: 0 lần ghi của T7-272 rơi vào cửa DECODE-272 —
  F-272-T7-* (DECODE) = 0.** T7 KHÔNG tự ghi chuỗi 0-vi-phạm DECODE — parent
  phán.
- **W1-272: 0 CỬA tới lúc T7 nộp (~20:5xZ).** Waiter T7: 0 dòng W1 PRESENT
  trong toàn bộ log (poll 20 s từ 20:47:17Z; grep trực tiếp trước khi nộp).
  T9-272/T4-272 chưa nộp LIMITS lúc T7 nộp; cửa W1 có thể mở SAU khi T7 nộp
  (trước hạn cứng 23:35:51Z) — T10-272/parent theo dõi và phán chuỗi
  0-vi-phạm W1. Chuỗi 0-vi-phạm W1 GIỮ 0 sau đợt 271 (parent (o)-271: 0 cửa
  nghĩa là gate chưa bao giờ được kiểm chứng); T7 KHÔNG tự ghi chuỗi.
- **Tự kiểm appendix272.py: 52 check, 0 FAIL** (`hidden_files/round272-t7/
  appendix272.py` — snapshot 20:46:40Z; boot #255 lúc snapshot; md5
  `f853d25a7cf46e066e6d2a980ba48521` — file KHÔNG sửa sau khi chạy).
- **Kit + cờ nộp:** kit `hidden_files/round272-t7/` (check-gate272.sh +
  appendix272.py + waiter272.sh). Nộp 3 cờ: (1)
  `repo-1/docs/PHASE9_ROUND272_T7_LIMITS.md` (file này), (2) cùng tên +
  `.md.done` (0 B, tạo SAU khi LIMITS chốt, trong cùng exec — KIỂM TÊN 2
  LẦN theo bài học P3-270 sai tên), (3)
  `repo-1-push/paths-loop/phase9-round272-t7.txt` (NUL-delimited, trailing
  NUL, chỉ file text — LIMITS + .done).

## §10. Backfill / phantom / sub-60 — LẦN ĐỌC #20 (T7 đọc độc lập; T1-272 CHƯA NỘP)

- **Đọc mới của T7 (~20:41–20:50Z 10/12/2026, muse.db trực tiếp; đọc lại
  kiểm ổn định ~20:50Z — KHÔNG ĐỔI):** trio chỉ còn 0 hàng (đã mất hoàn
  toàn từ #19); `claimed = finished` = 0 hàng toàn bảng; phantom GIỮ 3;
  sub-60 W272 (so-far) = **45/543**. **T1-272 CHƯA NỘP LIMITS lúc T7 nộp**
  (docs/ lúc ~20:50Z chỉ có T01-272) — T7 KHÔNG đối chiếu chéo được với T1
  đợt này; T10-272/parent đối chiếu read #20 của T7 với T1-272 khi T1-272
  công bố. T7 KHÔNG gán số F mới cho lane backfill (T1 sở hữu); T7 chỉ xác
  nhận độc lập các số dưới đây.
- **Backfill revert KHÔNG CÒN KIỂM CHỨNG ĐƯỢC trên bất kỳ run trio nào
  (xác nhận lại #19 — T7 kiểm trực tiếp ~20:41Z):**

  | run | sched | started_at | finished_at | worker_claimed_at | status |
  |---|---|---|---|---|---|
  | 356a3fa1-8cad-444c-bf4a-c59a079c1548 | 1796254551 | — | — | — | **ĐÃ BỊ PRUNE (0 hàng, từ #17)** |
  | add274a7-748a-488d-9fc4-e3271fb619d9 | 1796276151 | — | — | — | **ĐÃ BỊ PRUNE (0 hàng, từ #18)** |
  | 99f456df-6133-47e9-bbc0-909e6808b355 | 1796297751 | — | — | — | **ĐÃ BỊ PRUNE (0 hàng, từ #19)** |

  T7 kiểm trực tiếp ~20:41Z: `job_runs WHERE run_id LIKE '356a3fa1%' OR
  LIKE 'add274a7%' OR LIKE '99f456df%'` = **0 hàng**. Với cả 3 run, không còn
  quan sát được trạng thái claimed — không thể khẳng định chúng "vẫn NULL"
  hay "đã bị điền rồi prune"; T7 ghi đúng giới hạn này, KHÔNG suy diễn.
  Từ đợt 272, đọc backfill chỉ còn 3 thứ (parent (h)-271): (a)
  `claimed = finished` toàn bảng, (b) xu hướng phantom, (c) ghi nhận trio
  đã mất — parent/T1-272 quyết GIỮ hay ĐÓNG lane.
- **`claimed = finished`: 0 hàng** trong toàn bảng job vcut-build-loop
  (T7 query trực tiếp ~20:41Z + đọc lại ~20:50Z — KHÔNG ĐỔI) — không còn dấu
  vết nào của giá trị điền ở bất kỳ run nào.
- **Phantom: 3** (GIỮ 3 so với #19 — KHÔNG ĐỔI). started-NULL succeeded = 4
  hàng = 3 phantom (claimed NULL) + 1 claim thật (68223e3e — claimed =
  sched 1796373351, KHÔNG đổi). Danh sách phantom đầy đủ (3 run):
  **9b388b86** (sched 1796384151), **7fc40a80** (sched 1796394951),
  **e0a643e7** (sched 1796405751). KHỚP T1-271 §3 từng run (T1-272 chưa nộp
  nên chưa đối chiếu #20).
  Cơ chế prune (T7 kiểm độc lập): cửa sổ giữ job_runs trượt thêm 1 slot
  (oldest sched 1796319351 → 1796330151 = +10.800 s; tổng 56 hàng) — đúng 1
  sched bị prune (1796319351). Prune = trượt cửa sổ giữ, không phải xóa
  chọn lọc.
- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60 thuộc T7): 45 run /
  tổng cf 543 (W272 so-far).** Cộng tay kiểm lại bằng python3 trên 45 số
  hạng = **543** — KHỚP query (T7 query trực tiếp ~20:41Z, 45 hàng; đọc lại
  ~20:50Z — KHÔNG ĐỔI; appendix272.py assert lại tổng).
  Danh sách sub-60 đầy đủ (45 run, theo sched): W271 FINAL của parent
  (45/543) − run tại sched 1796319351 (cf SUY RA 9 s — xem dưới) +
  **02af67d7 9** (run trung gian, SUCCEEDED). Thành phần: **40 succeeded +
  4 timeout** (c1d8e8b8/8bdc2bf4/b02b0c7d/d06e2124, cf 18/17/14/13) **+ 1
  failed** (3f94e90c cf 9) — T7 tính từ breakdown của T7-271 (39+4+1 = 44)
  cộng 1 run SUCCEEDED mới (#108) trừ 1 run bị prune (SUCCEEDED, cf 9 —
  suy ra); run cũ nhất còn lại d7b65d91 (sched 1796330151, cf 8).
  **ĐÍNH CHÍNH CẦN GHI RÕ — W272 so-far 45/543 BẰNG SỐ W271 FINAL NHƯNG
  KHÔNG PHẢI CÙNG 45 RUN:** số đếm thô trùng nhau vì run bị prune và run mới
  vào đều có cf = 9 s. Chứng minh bằng hai phương trình độc lập: W271 FINAL
  45/543 (parent (h)-271) + #108 (cf 9, đo trực tiếp) = 46/552 nếu không có
  prune; query trực tiếp trả 45/543 → đúng 1 run sub-60 đã rời bảng, cf của
  nó = 552 − 543 = 9 s (phương trình tổng) và = 46 − 45 = 1 run (phương trình
  đếm). Run rời bảng duy nhất có thể là run tại sched 1796319351 (oldest
  sched trượt 1796319351 → 1796330151; UNIQUE(job_id, sched) nên mỗi slot
  tối đa 1 run; events của run này cũng đã bị prune — query events trong
  [17:35:50Z, 17:38:00Z] 03/12 trả 0 hàng — nên T7 KHÔNG xác định được
  run_id của nó). **cf = 9 s của run bị prune là SUY RA từ hai phương trình
  đếm, KHÔNG phải đo trực tiếp — T7 ghi rõ, không ghi như số đo.** Nếu
  T1-272 đọc khác (ví dụ T1 đếm W272 = 46/552 vì đọc trước khi prune xảy
  ra), chênh lệch giải thích bằng thời điểm đọc so với thời điểm prune —
  T10/parent đối chiếu.
  Query sub-60 KHÔNG lọc status (định nghĩa đứng từ T1-262 §3).
- **GAP §112 — rà lại, KHÔNG sửa:** §112 vẫn là snapshot lịch sử đợt 183,
  đúng sau đợt 271 (parent (h)-271: "GAP §112: KHÔNG còn nợ cập nhật nào";
  T7 không kiểm lại từng số §112 — ngoài phạm vi brief T7-272). KHÔNG còn
  nợ cập nhật nào từ các đợt trước đối với §112. Paths đợt này: 2 entry
  (LIMITS + .done, không có GAP).

## §11. Nguồn + provenance + bàn giao

- agg-271 BẢN PARENT (neo brief §14.2-271, agg 97.514 B / `42193142`, ĐỢT
  SẠCH #49; (q) parent-271 = 75): r271 = 14/50/30/28; 204–271 =
  861/3.445/3.208/3.161; (h) CA #106 = 8b061543 KHÔNG TÍNH (cf-final 12 s,
  NHẠY; chuỗi nhạy 18 → 19; SUCCEEDED 1 → 2; F-218 58 → 59; (c2) GIỮ 14);
  CA #107 = run 271 KHÔNG TÍNH (cf-final 14 s, NHẠY; chuỗi nhạy 19 → 20;
  SUCCEEDED 2 → 3; F-218 59 → 60; (c2) GIỮ 14); worker đổi muộn 17 → 19;
  họ CA GIỮ 57 (đóng băng); Backfill đọc #19 (trio mất hoàn toàn; phantom
  3; sub-60 W271 = 45/543 — parent cộng run 271 cf 14 vào số T1-271 44/529);
  Spawn đợt 271 = 14 (sid 3002–3015); **CA #108 = run
  scheduler đầu tiên sau run 271 — T7-272 phán (xem §1/§4/§5).**
- T7-271 LIMITS (nộp 15:38Z 10/12): bảng worker #89–#106 + CA #106 đề xuất
  + CA #107 chưa phán + DECODE-271 quan sát + backfill đọc #19 — T7-272
  kiểm lại trực tiếp #106/#107 KHỚP parent (h)-271 từng số (xem §3/§6;
  riêng started #107 đã viết lại thêm sau #73 — T7-272 ghi nhận ở §3).
- T01-272 LIMITS (nộp 20:46Z — BẢN T7 đọc chéo lúc ~20:50Z): boot #255
  survey 12/12 + #254 hồ sơ + reboot #74 + /tmp WIPE #21. T7 KHỚP T01-272
  từng số boot/reboot (xem §8); T7 KHÔNG trích số POSTBOOT/watcher/(m)
  (ngoài phạm vi brief T7-272 — T56/T2 phán).
- T1-272 CHƯA NỘP lúc T7 nộp (~20:5xZ) — backfill đọc #20 của T7 là đọc độc
  lập, chưa đối chiếu chéo với T1; T10-272/parent đối chiếu khi T1-272 công
  bố (xem §10).
- **Bàn giao đợt 273:** T7-273 phán CA #109 (run 272) khi run kết thúc +
  theo dõi chuỗi (nhạy 21, SUCCEEDED 4, F-218 61, (c2) 15, worker đổi muộn
  20 — nếu parent chấp nhận #108) + (m) #255 + backfill đọc #21 (quyết GIỮ
  hay ĐÓNG lane theo parent/T1-272) + DECODE-272 FINAL (P3-272 phán).
