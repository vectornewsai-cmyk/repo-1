# PHASE9 ROUND 273 — T7 LIMITS (CA #110 = RUN 1c04f90e KHÔNG TÍNH NHẠY cf 9 s + F-273-T7-1 MÂU THUẪN ĐÁNH SỐ CA + RUN 273 = #111 CHƯA PHÁN + (c2) 15→16 + TRIPWIRE (a) 0 + SUB-60 W273 46/555)

Đợt 273 — đợt thứ 80 thực chạy theo hướng mới (đợt 272 đã đóng hẳn, parent §14.2-272, ĐỢT SẠCH #50).
Mở đợt: 02:35:51Z 11/12/2026 (09:35:51 +07), run 99c0263c. Hạn cứng:
05:35:51Z (12:35:51 +07). Hạn nộp sớm: ~04:35:51Z (FREEZE).
Boot lúc mở đợt: #258 (btime 1796956433 = 02:33:53Z, boot_id
`2829eaa7-51b5-47e1-ab3e-5c26264d4920`, kernel 7.0.0-56-generic — T7 xác minh
trực tiếp từ /proc/sys/kernel/random/boot_id + /proc/stat btime + uptime -s lúc
02:41:58Z, kiểm lại 02:48:09Z (appendix) — KHÔNG ĐỔI, KHÔNG có reboot mới trong
đợt tới lúc nộp; reboot #77 #257→#258 ~118 giây TRƯỚC khi đợt mở; #257 sống
12.448 s; /tmp WIPE #24 — T01-273 đếm trực tiếp, KHỚP brief).
Nguồn: muse.db đọc tươi ~02:42Z – 02:49Z 11/12/2026 (scheduler.job_runs /
scheduler.events / scheduler.terminal_signals / agent.agents /
agent.subagent_spawns) + kiểm trực tiếp trên đĩa (boot_id, btime, uptime -s,
marker, waiter log) + §14.2-272 BẢN PARENT (neo brief: CA #108/#109 parent đã
phán trực tiếp, F-218 62, (c2) 15, worker đổi muộn 21, (q) parent-272 = 77) +
T7-272 LIMITS + T01-273 LIMITS (8.239 B / `166d27ff`, nộp 02:48Z — T7 đối
chiếu chéo boot/reboot, KHỚP từng số) + tự kiểm
`hidden_files/round273-t7/appendix273.py` (35 check, 0 FAIL — xem §9).
Phạm vi brief T7-273: (1) CA #110 — T7 phán trực tiếp run ĐÃ KẾT THÚC theo
phương án A (xem §1/§4/§5 — **F-273-T7-1: brief/(q)-272 giao #110 = run 273
là SAI đánh số; run 1c04f90e nằm giữa run 272 và run 273 theo sched nên #110
= 1c04f90e, run 273 = #111 CHƯA PHÁN**); (2) tripwire backfill (a) — 1 COUNT
của claimed = finished mỗi lần đọc CA (lane backfill đã ĐÓNG theo (h)-272 —
chỉ đếm, không mở lại lane, không đọc backfill); (3) sub-60 W273 so-far.
**T01-273 ĐÃ NỘP LIMITS lúc T7 nộp (02:48Z)** — T7 đối chiếu chéo boot/reboot.
Các lane còn lại CHƯA nộp lúc T7 nộp — đối chiếu theo nhóm thuộc T10-273/
parent khi đã công bố. P3-273 CHƯA công bố số DECODE FINAL lúc T7 nộp — T7
chỉ ghi cửa sổ DECODE-273 quan sát được (chưa có cửa nào mở — xem §9; P3 phán
FINAL).

## §1. Verdict — CA #110 = RUN 1c04f90e ĐỀ XUẤT KHÔNG TÍNH (NHẠY, cf 9 s); RUN 273 = CA #111 CHƯA PHÁN (ĐANG CHẠY); (c2) 15→16; TRIPWIRE (a) 0; T7 = 0 FILE TRONG CỬA DECODE

- **CA #110 — RUN 1c04f90e (PHƯƠNG ÁN A ĐÃ ĐƯỢC PARENT CHỌN, ĐẾM CƠ HỌC THEO
  SCHED) — KHÔNG TÍNH (NHẠY, cf-final 9 s, SUCCEEDED).** rid
  `1c04f90e-0fd3-4182-9542-f8eaf2582fa8`; sched 1796945751 = **23:35:51Z 10/12**
  (06:35:51 +07 11/12 — lượt cron bị bỏ qua vì parent đang đóng 272, xem §4);
  status **succeeded**; finished 1796945884 = **23:38:04Z**; claimed-cuối
  1796945875 = **23:37:55Z**; **cf-final = 9 s < 60 → KHÔNG TÍNH** (luật CA
  đứng: cf-cuối ≥ 60 mới TÍNH). **NHẠY:** cf không-viết-lại = finished − sched
  = 133 s (≥ 60 → TÍNH) — verdict ĐỔI CHIỀU theo viết-lại (GIỐNG #89–#109).
  **(c2):** cf 9 s — TRONG khoảng [5,9] (biên 9 s TÍNH — tiền lệ biên mới
  (h)-270 với #104) → **(c2) 15 → 16** (xem §5). started_at_utc 1796945751 =
  sched (dispatch ĐÚNG GIỜ, không trễ, không requeue). Runtime = finished −
  started = **133 s**. 2 event: dispatched eid 14830 @23:35:51.106Z (detail
  "scheduled") = sched +0,106 s; succeeded eid 14831 @23:38:04.189Z (detail
  rỗng) = finished +0,189 s. Terminal signal notify_main_agent @23:38:04Z
  (created_at_utc 1796945884 = finished đúng từng giây; producer = worker
  7849a881). **CLAIMED-CUỐI KHÔNG CÓ EVENT (±2 s: 0 event — T7 kiểm trực
  tiếp):** query scheduler.events trong [23:37:53Z, 23:37:57Z] trả 0 hàng
  (~02:43Z). Event gần nhất TRƯỚC: dispatched eid 14830 @23:35:51.106Z
  (−113,894 s so với claimed-cuối); event gần nhất SAU: succeeded eid 14831
  @23:38:04.189Z (+9,189 s so với claimed-cuối; = finished +0,189 s) — event
  terminal CỦA CHÍNH RUN ĐÓ (khẳng định finished đã claim, không mâu thuẫn
  với nó — bài học (p)(25)-270; nó nằm NGOÀI cửa ±2 s nên không ảnh hưởng
  kết luận 0-event trong cửa). → Điều kiện "viết-lại-không-event" của F-218
  THỎA đối với 1c04f90e — **NẾU parent đếm run này là case CA thì F-218
  62 → 63 (case #63 = 1c04f90e).**
  Worker đổi muộn (xem §6): hist `1a24b3c0-b265-474f-bc40-d1db972ef0fd`
  (created 1796945751 = sched) NON-NULL + worker hiện tại
  `7849a881-827c-4ca5-aff4-b2a0f1205add` (created 1796945875 = claimed-cuối
  đúng từng giây) → CÓ đổi muộn theo đúng tiêu chí. Worker 7849a881 spawn
  **0** lần (agent.subagent_spawns COUNT = 0 theo parent_agent_id). Cả hist
  lẫn worker đều kind root, parent NULL, status shutdown (kiểm trực tiếp
  agent.agents).
  result_summary (T7 đọc trực tiếp toàn văn): lượt cron 06:35:51 +07 "BỎ QUA
  ĐỢT 273: parent đang đóng đợt 272" — aggregate lúc đó 71.290 B / md5
  7dec6a28, §14.2 vẫn trống (header + dòng trống); prep agent nháp §14.2-272
  đang chạy trong main chat lúc kiểm; không spawn 8–10 luồng, không đụng code,
  không stage; đã append log skip vào build-loop-log.md và nhật ký ngày; theo
  tiền lệ các lượt 12:35:51/18:35:51/00:35:51 bỏ qua khi parent đang đóng;
  chờ push #12: 113 batch / 282 entry / 246 distinct / 235 file mới.
  Lưu ý nhãn: worker lượt này tự gọi lượt của nó là "Cron lượt 06:35:51 +07"
  trong result_summary — chỉ là nhãn lượt cron, không phải số đợt build (đợt
  273 mở 09:35:51 +07); cùng mẫu nhầm nhãn ở 8b061543 ("Cron lượt 271") và
  02af67d7 ("Lượt cron 272").
- **Hệ quả nếu parent chấp nhận #110 (đếm cơ học, phương án A đã chọn):**
  chuỗi nhạy **22 → 23** (#110 NHẠY: cf không-viết-lại 133 s ≥ 60 → TÍNH,
  cf-final 9 s < 60 → KHÔNG TÍNH); chuỗi SUCCEEDED **5 → 6** (#110
  SUCCEEDED — sau #109 = 5); họ CA **GIỮ 57 = 32S/17T/8F** (tiền lệ đóng
  băng; #110 là SUCCEEDED nên KHÔNG có caveat F như #104); **F-218 62 → 63**
  (case #63 = 1c04f90e; 0 event quanh claimed-cuối — T7 kiểm trực tiếp, xem
  §4); **(c2) 15 → 16** (cf 9 s trong [5,9] — biên 9 s TÍNH, tiền lệ
  (h)-270); worker đổi muộn (theo số CA) **21 → 22** (#110 đổi muộn theo
  đúng tiêu chí — xem §6).
- **F-273-T7-1 (mâu thuẫn đánh số CA — T7 phát hiện, parent quyết):** brief
  T7-273 và (q)-272 cùng giao "CA #110 = run 273". Theo phương án A (đếm cơ
  học theo sched — parent đã chọn ở (h)-269/(h)-270/(h)-271), run 1c04f90e
  (sched 1796945751) nằm GIỮA run 272 (#109, sched 1796934951) và run 273
  (sched 1796956551) nên **#110 = 1c04f90e, run 273 = #111**. Aggregate 272
  nhắc run_id 1c04f90e **0 lần** (grep trực tiếp; chỉ nhắc slot 06:35:51 1
  lần trong (q) về lượt bỏ qua) — cùng mẫu F-272-T1-1 (02af67d7 nằm giữa
  #107 và run 272; (q)-271 giao sai #108 vì T10-271 đóng trước khi 02af67d7
  xong). Ở đây T10-272 đóng 23:27:06Z, trước khi 1c04f90e xong 23:38:04Z;
  parent viết §14.2-272 lúc ~23:55Z (sau khi 1c04f90e xong) nhưng (q) vẫn
  gán #110 cho run 273. T7 phán #110 = 1c04f90e theo DB, trình parent chọn:
  (A) chấp nhận #110 = 1c04f90e + run 273 = #111 (khuyến nghị — đúng phương
  án A); hoặc (B) ghi đè, bỏ qua 1c04f90e khỏi đếm CA (phá tiền lệ mọi run
  cron theo sched đều là case CA, kể cả run guard-skip #99 và run trung gian
  #101/#102/#104/#106/#108).
- **CA #108/#109 — T7-273 KIỂM LẠI KHỚP PARENT (h)-272 TỪNG SỐ, KHÔNG PHÁN
  LẠI.** #108 02af67d7 (SUCCEEDED, cf-final 9 s, NHẠY — KHỚP parent; row
  job_runs đọc lại trực tiếp đợt này). #109 run 272 3cd3efbc (SUCCEEDED,
  cf-final 11 s, NHẠY — KHỚP parent; row + cặp hist/worker + 0 event ±2 s
  quanh claimed-final đều kiểm trực tiếp đợt này). Xem §3.
- **WORKER ĐỔI MUỘN — 21 LẦN LIÊN TIẾP #89–#109 (parent đã phán) + run
  1c04f90e CŨNG ĐỔI MUỘN → 22 NẾU TÍNH #110.** Run 273 hist NULL lúc đang
  chạy (dù chưa requeue lần nào) — cùng mẫu run 269/270/271/272 lúc T7 đọc.
  Nếu run 273 đổi muộn khi kết thúc → chuỗi thành 23 (xem §6).
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #1 SAU KHI LANE ĐÓNG (T7 đếm độc lập):
  `claimed = finished` = 0 hàng toàn bảng job vcut-build-loop** (xem §10).
  Trio backfill KHÔNG đọc lại (lane đã ĐÓNG — brief cấm đọc backfill; T7 chỉ
  đếm tripwire). Phantom GIỮ 3 theo (h)-272 (xu hướng, không đếm riêng).
- **SUB-60 W273 (so-far) = 46 run / tổng cf 555** — bằng số run W272 FINAL
  (46) nhưng tổng cf +1 và thành phần đã đổi: run tại sched 1796330151
  (d7b65d91, cf 8) bị prune, #110 (cf 9) vào thay. Xem §10.
- **RUN 273 ĐANG CHẠY lúc T7 nộp** (run 99c0263c: claimed = sched
  1796956551 KHÔNG ĐỔI; started = sched, chưa viết lại lần nào; terminal
  signal CHƯA CÓ). **Spawn đợt 273 = 14** (sid 3032–3045; kiểm ~02:44Z —
  KHÔNG có spawn muộn tới lúc nộp; sid 3031 thuộc agent khác, cùng mẫu sid
  3016 ở đợt 272). T7-273 = một trong 14 spawn (T7 chỉ đếm + kiểm min/max,
  không đọc tên từng spawn). Caveat: spawn sau ~02:49Z (nếu có) thuộc
  T10/parent kiểm.
- **DECODE tự kiểm: T7 = 0 file trong mọi cửa DECODE quan sát được** (cửa
  DECODE-273 S1 mở 03:05:07Z — SAU khi LIMITS bản đầu viết xong; xem §9).
  **W1-273: 3 CỬA (T4 attempt 1–3); F-273-T7-2 ỨNG VIÊN — T7 tự báo**
  (LIMITS bản đầu mtime 02:52:34Z rơi vào cửa W1-1 [02:50:02Z, ~02:53:40Z];
  gate CLEAR lúc phát lệnh ghi 02:48:19Z, cửa mở giữa lúc lệnh ghi đang
  chạy — xem §9; T4 (thẩm quyền W1)/parent phán).
- **REBOOT #77 — T7 GHI NHẬN, KHÔNG PHÁN THẬT/KHÔNG (parent quyết; T01-273
  survey).** #77: #257→#258, btime #258 1796956433 = 02:33:53Z, boot_id
  `2829eaa7-51b5-47e1-ab3e-5c26264d4920`, #257 sống 12.448 s
  (23:06:25Z → 02:33:53Z = 3h27m28s), ~118 giây TRƯỚC khi đợt mở. Kernel #258
  7.0.0-56-generic (T7 đo trực tiếp `uname -r` + T01-273 xác nhận). #258 CÒN
  SỐNG lúc T7 nộp (~02:5xZ) — KHÔNG có reboot #78 tới lúc nộp. Lưu ý btime:
  brief ghi "~02:34:1xZ" — số đo trực tiếp là 02:33:53Z (T01-273 §3 cùng
  lưu ý này).

## §2. Run 273 (99c0263c) — ĐANG CHẠY; CA #111 CHƯA PHÁN

- Run 99c0263c: rid `99c0263c-03cc-484f-8525-c555abbd4f3b`; sched 1796956551 =
  **02:35:51Z 11/12** (cron 09:35:51 +07 — run mở đợt 273); status
  **running**; attempt 1; `worker_execution_timed_out` false; worker
  `681d8ed9-7450-4d6a-9ce4-c4ee82d776fa` (parent agent đợt 273 — created
  1796956551 = sched, kind root, status running lúc T7 đọc);
  worker_history_agent_id NULL (run đang chạy — mẫu các đợt trước);
  error_text NULL; result_summary NULL.
  (Đọc trực tiếp scheduler.job_runs ~02:42Z + đọc lại ~02:44Z — KHÔNG ĐỔI.)
- claimed = 1796956551 = sched (KHÔNG ĐỔI qua mọi lần đọc).
  started_at_utc = sched (dispatch ĐÚNG GIỜ, chưa viết lại lần nào — chưa có
  reboot nào trong đợt).
  finished_at_utc NULL; terminal signal CHƯA CÓ (COUNT = 0).
- Events cho run 273 tới lúc nộp (1 event, T7 đọc trực tiếp):
  dispatched eid 14849 @02:35:51.031Z (detail "scheduled") = sched +0,031 s.
- **CA của run 273 — CHƯA PHÁN** (run đang chạy lúc T7 nộp; run chỉ kết thúc
  khi parent đóng đợt 273 — cùng mẫu CA #98 ở đợt 266, CA #100 ở đợt 268,
  CA #103 ở đợt 269, CA #105 ở đợt 270, CA #107 ở đợt 271, CA #109 ở đợt
  272). Số CA của nó (**#111 theo đếm cơ học** — xem §5; brief/(q)-272 giao
  #110 là SAI — xem F-273-T7-1 ở §1) thuộc parent quyết ở §14.2-273.
  T7-273 KHÔNG phán thay. **KHÔNG dùng cf-chưa-final để suy đoán verdict.
  KHÔNG bịa cf.**
- **Spawn: worker 681d8ed9 spawn 14 lần** (sid 3032–3045; kiểm ~02:44Z —
  VẪN 14, min 3032, max 3045, không có spawn muộn thêm; sid 3031 thuộc agent
  khác `e033d2dd-59b9-46f1-ac13-c851d51657ac`, child `ccc9546b-5968-422f-
  8946-509b999435ad` — cùng mẫu sid 3016 ở đợt 272 / sid 3001 ở đợt 271).
  Đợt 272: 14; đợt 271: 14; đợt 270: 14; đợt 269: 14; đợt 268: 14; đợt 267: 0
  (guard-skip). Caveat: spawn sau ~02:49Z (nếu có) thuộc T10/parent kiểm.
- **Kết cục run cron 273 khi nó kết thúc: CHƯA BIẾT lúc T7 nộp** (run đang
  chạy). T7-274/parent phán CA của run 273 (#111) khi run kết thúc (nếu
  parent chưa phán trong §14.2-273).

## §3. CA #108 + #109 — T7-273 KIỂM LẠI KHỚP PARENT (h)-272, KHÔNG PHÁN LẠI

- Run 02af67d7 (#108): rid `02af67d7-19d7-4e3e-bf3e-906bdf0800cb`; sched
  1796924151 = 17:35:51Z 10/12; status **succeeded**; finished 1796924274 =
  17:37:54Z; claimed-cuối 1796924265 = 17:37:45Z; **cf-final = 9 s** < 60 →
  KHÔNG TÍNH — KHỚP parent (h)-272 từng số. cf không-viết-lại = 123 s ≥ 60 →
  TÍNH — NHẠY — KHỚP parent. worker `061884ac-fb19-46e5-949c-cf62c7d76d63`
  (created 1796924265 = claimed-cuối); hist `4af71822-3540-4760-b9b5-
  4c6ed00cd6dc` (created 1796924151 = sched) — KHỚP parent (h)-272 (worker
  đổi muộn #108). (Row job_runs đọc lại trực tiếp đợt này; created_at cặp
  hist/worker lấy lại từ T7-272 §6 đã kiểm trực tiếp đợt trước, parent đã
  phán — T7-273 không đọc lại từng agent #108 trong đợt này, ghi rõ giới
  hạn.)
- Run 3cd3efbc (#109): rid `3cd3efbc-2879-4c26-bed7-694bfabc3b35`; sched
  1796934951 = 20:35:51Z 10/12; status **succeeded**; attempt 1;
  `worker_execution_timed_out` false; error_text NULL.
  finished 1796945407 = **23:30:07Z**; claimed-cuối 1796945396 = **23:30:07Z**
  (23:29:56Z — xem ghi chú dưới); **cf-final = 11 s** < 60 → KHÔNG TÍNH —
  KHỚP parent (h)-272 từng số. cf không-viết-lại = 1796945407 − 1796934951 =
  **10.456 s** ≥ 60 → TÍNH — NHẠY — KHỚP parent (h)-272.
  Ghi chú giờ: finished 1796945407 = 23:30:07Z; claimed 1796945396 =
  23:29:56Z (T7-272 §1 ghi "claimed-cuối 1796945396 = 23:30:07Z" là LỖI
  ĐÁNH MÁY giờ-phút trong file T7-272 — epoch 1796945396 đúng, cf-final 11 s
  đúng; parent (h)-272 trích đúng epoch, không lặp lỗi giờ. T7-273 ghi đúng
  ở đây.)
  worker `37ae955a-a666-44ba-a12a-1e343b2ca2ef` (created 1796945396 =
  claimed-cuối — T7-273 kiểm trực tiếp lần đầu); hist
  `3b35c26c-0c15-4846-8e84-38272b32d8af` (created 1796934951 = sched — T7-273
  kiểm trực tiếp lần đầu) — KHỚP parent (h)-272 (worker đổi muộn #109).
  Cả hai kind root, parent NULL, status shutdown (kiểm trực tiếp
  agent.agents).
  **0 event ±2 s quanh claimed-final run 272** (query events trong
  [23:29:54Z, 23:29:58Z] trả 0 hàng — T7-273 kiểm trực tiếp, KHỚP parent
  (h)-272).
  **Run 272 requeue LÊN #257 sau reboot #76 (T7-272 chỉ thấy tới started =
  sched — lúc đó run đang chạy):** started_at_utc nay là **1796944025 =
  23:07:05Z** — khớp requeue #76 lên #257 (btime #257 1796943985 =
  23:06:25Z; 1796944025 − 1796943985 = 40 s — cùng mẫu leg ~40–50 s; triple
  eids 14822/23/24 @23:07:05.675/746/783Z theo parent (d)-272 — xem §7).
  Worker đổi muộn của run 272 theo đó cũng đã hoàn tất (worker 37ae955a ≠
  hist 3b35c26c — xem §6).

## §4. Run cron trung gian 1c04f90e — KHÔNG TÍNH (NHẠY, cf 9 s); PARENT QUYẾT SỐ CA CUỐI

- **1c04f90e — run cron 23:35:51Z 10/12 (06:35:51 +07 11/12), SUCCEEDED,
  cf-final 9 s → KHÔNG TÍNH (NHẠY).** rid
  `1c04f90e-0fd3-4182-9542-f8eaf2582fa8` (đọc trực tiếp scheduler.job_runs
  ~02:42Z + đọc lại ~02:44Z — KHÔNG ĐỔI); sched 1796945751 = 23:35:51Z 10/12
  (slot 3h sau slot 272, đúng lịch cron); status **succeeded**; attempt 1;
  `worker_execution_timed_out` false; error_text NULL;
  finished 1796945884 = **23:38:04Z** (`date -d @1796945884` trực tiếp) —
  claimed-cuối 1796945875 = **23:37:55Z** (`date -d @1796945875` trực tiếp) —
  **cf-cuối = 9 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
  **NHẠY:** cf không-viết-lại = finished − sched = 133 s (≥ 60 → TÍNH) —
  verdict ĐỔI CHIỀU theo viết-lại (GIỐNG #89–#109).
  **(c2):** cf 9 s — TRONG khoảng [5,9] (biên 9 s TÍNH — tiền lệ (h)-270 với
  #104) nên LÀ trường hợp (c2); (c2) 15 → 16 (xem §5).
  started_at_utc 1796945751 = sched (dispatch ĐÚNG GIỜ, không trễ).
  Runtime = finished − started = **133 s**. dispatched eid 14830
  @23:35:51.106Z (detail "scheduled") = sched +0,106 s; succeeded eid 14831
  @23:38:04.189Z (detail rỗng; finished +0,189 s). Tổng 2 event
  (dispatched + succeeded) + 0 requeue/reattach — counterexample thứ bảy cho
  tương quan worker-history cũ (sau run 267, 25ea70fc, 9ea808fb, 3f94e90c,
  8b061543, 02af67d7 — xem §6; T7-273 kiểm trực tiếp).
  **CLAIMED-CUỐI KHÔNG CÓ EVENT (±2 s: 0 event — T7 kiểm trực tiếp):**
  query scheduler.events trong [23:37:53Z, 23:37:57Z] trả 0 hàng (~02:43Z).
  Event gần nhất TRƯỚC: dispatched eid 14830 @23:35:51.106Z (−113,894 s so
  với claimed-cuối); event gần nhất SAU: succeeded eid 14831 @23:38:04.189Z
  (+9,189 s so với claimed-cuối; = finished +0,189 s).
  → Điều kiện "viết-lại-không-event" của F-218 THỎA đối với 1c04f90e — **NẾU
  parent đếm run này là case CA thì F-218 62 → 63 (case #63 = 1c04f90e).**
  Worker đổi muộn (xem §6): hist `1a24b3c0-b265-474f-bc40-d1db972ef0fd`
  (created 1796945751 = sched) NON-NULL + worker hiện tại
  `7849a881-827c-4ca5-aff4-b2a0f1205add` (created 1796945875 = claimed-cuối
  đúng từng giây) → CÓ đổi muộn theo đúng tiêu chí. Worker 7849a881 spawn
  **0** lần (agent.subagent_spawns COUNT = 0 theo parent_agent_id).
  result_summary (T7 đọc trực tiếp toàn văn): lượt cron này KHÔNG mở đợt
  273 — parent đang đóng đợt 272 ở main chat (prep agent soạn nháp §14.2-272
  đang chạy trong main chat lúc kiểm; aggregate 272 lúc đó vẫn 71.290 B /
  md5 7dec6a28, §14.2 chỉ có header + dòng trống); không spawn 8–10 subagent
  để tránh đua với parent đang kiểm đĩa/viết aggregate (§14.2-272 chưa có →
  T01-273 cần GAP §199 từ §14.2-272 bản parent không tồn tại lúc đó); tiền lệ
  3 lượt cron 270/271/272 bỏ qua khi parent đang đóng; vòng lặp dời sang
  lượt 09:35:51 +07. KHÔNG push, KHÔNG release/tag, KHÔNG đụng code. Đã
  append build-loop-log.md + nhật ký ngày. Chờ push #12: 113 batch / 282
  entry / 246 distinct / 235 file mới + oversize 6,4 MB chưa quyết + 3 file
  GAP + stabilizePreview.ts + preview.tsx BẢN HIỆN TẠI.

## §5. Đánh số CA — #110 = RUN ĐẦU TIÊN SAU RUN 272 (CƠ HỌC, PHƯƠNG ÁN A ĐÃ CHỌN); F-273-T7-1 VỀ GIAO SAI CỦA (q)-272

- **Sự kiện:** theo sched, thứ tự các run vcut-build-loop sau run 272 là:
  1c04f90e (sched 1796945751, ĐÃ KẾT THÚC) → run 273 99c0263c (sched
  1796956551, ĐANG CHẠY). Query `job_runs WHERE job_id = 'vcut-build-loop'
  AND sched > 1796934951 ORDER BY sched` trả ĐÚNG 2 hàng vcut (~02:42Z) —
  không còn run trung gian nào khác.
  (q)-272 của parent giao "T7-273 phán CA #110 (run 273)" — gán này SAI
  (bỏ sót run trung gian 1c04f90e; xem F-273-T7-1 ở §1 — cùng mẫu (q)-271
  giao sai #107 đã được parent đính chính ở (p)(19)-271). **T7-273 phán
  #110 = 1c04f90e theo DB; run 273 = #111 CHƯA PHÁN.**
- **Tiền lệ:** đếm cơ học theo sched — mọi run cron của job vcut-build-loop
  theo sched đều là case CA (kể cả run TIMEOUT #98/#100 và run guard-skip
  #99); phương án A parent đã CHỌN ở (h)-269 (cho #101/#102), (h)-270 (cho
  #104/#105), (h)-271 (cho #106/#107) và (h)-272 (cho #108/#109).
  1c04f90e cùng loại run với 02af67d7 (nhường đóng, 0 spawn, skip report)
  và 8b061543 (không mở đợt, 0 spawn).
- **Bảng hệ quả (để parent chọn một dòng — thực tế chỉ còn phương án A vì
  parent đã chọn và đã phán #106–#109 theo đúng cách này):**

  | | Phương án A (cơ học — đã chọn) |
  |---|---|
  | #110 | 1c04f90e KHÔNG TÍNH (NHẠY, cf 9, SUCCEEDED) |
  | #111 | run 273 — CHƯA PHÁN (đang chạy) |
  | Chuỗi nhạy | 22 → **23** |
  | Chuỗi SUCCEEDED | 5 → **6** |
  | F-218 | 62 → **63** (#63 = 1c04f90e) |
  | (c2) | 15 → **16** (cf 9 s trong [5,9]) |
  | Họ CA | GIỮ **57** (đóng băng) |
  | Worker đổi muộn (theo số CA) | 21 → **22** |

  Sub-60 W273 vẫn là **46/555** (định nghĩa sub-60 không phụ thuộc số CA —
  xem §10; thành phần đổi: −1 run bị prune (cf 8) + #110 vào (cf 9)).
- **CAVEAT HỌ CA — GIỮ ĐÓNG BĂNG 57:** họ GIỮ 57 = 32S/17T/8F theo tiền lệ
  đóng băng (h)-263…(h)-272. T7 KHÔNG tự mở băng. 1c04f90e là SUCCEEDED nên
  không phát sinh mâu thuẫn số học kiểu #104 (case FAILED đầu tiên sau đóng
  băng — xem (h)-270); nếu parent mở băng thì họ thành 58 = 33S/17T/8F —
  parent quyết, T7 không suy diễn thêm.

## §6. Worker đổi muộn — CHUỖI 21 LẦN LIÊN TIẾP #89–#109 (PARENT ĐÃ PHÁN) + RUN 1c04f90e CŨNG ĐỔI MUỘN

- **Phương pháp (theo brief + bài học đợt 264/265/268/269/270/271/272):**
  kiểm trực tiếp `worker_history_agent_id` + `worker_agent_id` của MỌI run
  trong chuỗi từ muse.db (scheduler.job_runs) + `created_at` của worker hiện
  tại lẫn worker-history từ agent.agents. Không suy diễn ngoài dữ liệu này.
  Không tin trích dẫn — kể cả trích dẫn của chính T7-272.
- **Bảng kiểm (T7-273 kiểm trực tiếp — #108/#109/#110 + run 273 đầy đủ;
  #89–#107 lấy lại từ T7-272 §6 đã kiểm trực tiếp đợt trước, parent đã phán
  — T7-273 không đọc lại từng agent #89–#107 trong đợt này, ghi rõ giới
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
  | #97 | 7c03d959 (265) | 88f0ef1e (sched) | 4f4d416c (claimed) | 1796815068 | 6 s |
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
  | #109 | 3cd3efbc (272) | 3b35c26c (sched) | 37ae955a (claimed) | 1796945396 | 11 s |
  | #110 | 1c04f90e (—) | 1a24b3c0 (sched) | 7849a881 (claimed) | 1796945875 | 9 s |
  | (?) | 99c0263c (273) | NULL (đang chạy) | 681d8ed9 (sched) | = sched | — |

  Đầy đủ: hist NON-NULL cả 22 run #89–#110 đã kết thúc; worker hiện tại ≠
  hist cả 22 run; worker hiện tại created ĐÚNG bằng claimed-cuối cả 22 run
  (từng giây); hist created ĐÚNG bằng sched 20/22 run (ngoại lệ #90:
  sched+1 s — lệch 1 s, ghi nhận từ T7-265; #99: hist created = started =
  sched+65 s — GIẢI THÍCH ĐƯỢC bằng dispatch trễ 65 s; 25ea70fc: hist
  created = started+1 s = sched+84 s — GIẢI THÍCH ĐƯỢC bằng dispatch trễ
  84 s). cf cả 22 run đã kết thúc đều < 60 s
  (50/47/15/23/12/18/14/12/6/14/3/13/13/11/8/9/13/12/14/9/11/9 — KHỚP parent
  (h) từng đợt + §3/§4) → cả 22 đều KHÔNG TÍNH (nếu run trung gian được
  đếm). #108: row job_runs KHỚP parent (h)-272 từng số; created_at cặp
  hist/worker lấy lại từ T7-272 §6 (parent đã phán). #109: T7 kiểm trực tiếp
  lần đầu worker mới 37ae955a (created 1796945396 = claimed) + hist 3b35c26c
  (created 1796934951 = sched) — T7-272 chỉ thấy hist NULL lúc run đang
  chạy + worker 3b35c26c lúc run đang chạy. #110: T7 kiểm trực tiếp lần đầu
  (worker 7849a881 created 1796945875 = claimed; hist 1a24b3c0 created
  1796945751 = sched).
- **Kết luận — CHUỖI ĐỔI MUỘN 21 LẦN LIÊN TIẾP #89–#109 (parent đã phán).**
  Worker đổi muộn (worker hiện tại tạo đúng claimed-cuối, khác worker gốc)
  xảy ra ở CẢ 21 đợt liên tiếp + run trung gian 1c04f90e (tổng 22 run liên
  tiếp theo sched đều đổi muộn). Đây là mẫu hệ thống (mọi run cron đều được
  claim cuối bởi một agent mới), không phải chuỗi ngẫu nhiên đứt/gãy từng
  đợt. Cách tính chuỗi (22 hay 23) phụ thuộc quyết định đánh số CA ở §5
  + worker run 273 khi kết thúc — parent quyết.
- **TƯƠNG QUAN CŨ ĐÃ CHẾT HẲN (bổ sung T1-268 §4 + T1-269 §4 + T1-270 §4 +
  T2-271 + T7-271 §6 + T7-272 §6 — T7 xác nhận bằng số đo trực tiếp của
  mình):** nay có **BẢY run không-requeue mà hist vẫn NON-NULL** với hist
  không phải worker của bất kỳ run nào: run 267 (#99: 2 event, 0 requeue;
  hist 10f35c97) + 25ea70fc (2 event, 0 requeue; hist 3236d7ca) + 9ea808fb
  (2 event, 0 requeue; hist b84125b2) + 3f94e90c (2 event, 0 requeue; hist
  b8feb44b) + 8b061543 (2 event, 0 requeue; hist 9b6b2950) + 02af67d7 (2
  event, 0 requeue; hist 4af71822) + **1c04f90e (2 event, 0 requeue; hist
  1a24b3c0)**. T7-273 kiểm trực tiếp: run trung gian chỉ có 2 event
  (dispatched + succeeded) — 0 requeue/reattach (xem §4). Tương quan "hist
  NON-NULL ↔ từng bị requeue" ở T1-265 §4 không còn dùng được để suy diễn —
  parent (h)-268/(h)-269/(h)-270/(h)-271/(h)-272 đã ghi nhận cách diễn giải
  mới; T7 chỉ bổ sung bằng chứng thứ bảy.
- **QUAN SÁT MỚI — hist NULL dù run chưa requeue lần nào (run 273):** run
  273 chưa requeue (started = sched, 1 event dispatched) và hist VẪN NULL
  lúc đang chạy (đọc ~02:42Z + ~02:44Z). Cùng mẫu run 269 lúc T1-269/T7-269
  đọc + run 270 lúc T7-270 đọc + run 271 lúc T7-271 đọc + run 272 lúc T7-272
  đọc (hist NULL khi đang chạy, NON-NULL sau khi kết thúc). Gợi ý hist được
  điền lúc run KẾT THÚC, không phải lúc requeue — T7 chỉ ghi quan sát,
  KHÔNG kết luận cơ chế (cần kiểm trên nhiều run kết thúc; T1-270 §4 cùng
  quan sát này).
- **GIỚI HẠN (ghi rõ theo brief các đợt trước):** không có bảng audit nên T7
  KHÔNG xác định được thời điểm/ngữ nghĩa chính xác của field
  `worker_history_agent_id` ngoài bằng chứng created_at (hist tạo lúc run
  bắt đầu chạy = worker gốc; worker hiện tại tạo đúng claimed-cuối). T7
  không suy diễn nguyên nhân đổi worker. (Bổ sung từ #99 + 6 run trung gian:
  cả hist lẫn worker đều là root agent, parent NULL — kiểm trực tiếp
  agent.agents: 61e47c7e/10f35c97, c039a011/c9718410, 3236d7ca/b84125b2,
  9931c8c5/1e9bcd41, 9c5c9a2e/b8feb44b, aaa85961/99f0747d, 7abd9ac9/9b6b2950,
  8658e942/1042c0e9, 061884ac/4af71822, 37ae955a/3b35c26c, 7849a881/1a24b3c0 —
  kind root, status shutdown; worker run 273 681d8ed9 kind root, status
  running.)
- **Theo dõi tiếp ở run 273 (T7-274):** (a) worker run 273 có đổi muộn không
  (worker_history_agent_id khi run kết thúc — hiện NULL vì run đang chạy);
  (b) nếu run 273 đổi muộn nữa → chuỗi thành 23.

## §7. (m) — GHI NHẬN (T7 không phán; T2-273 phán FINAL)

- **(m) #256 — PARENT ĐÃ PHÁN FINAL NGAY ĐỢT 272 (LIMITS T2-272 + (d)-272):
  #256 = 1 FINAL.** T7 chỉ ghi quan sát phụ vụ (m): run 272 (3cd3efbc)
  requeue lên #256 sau reboot #75 — triple eids 14804/05/06 @21:06:29.215/
  320/379Z, legs 46,215/46,320/46,379 ms (parent (d)-272 đo trực tiếp KHỚP
  T2-272 từng số).
- **(m) #257 — TRIPLE ĐÃ QUAN SÁT, T2-273 PHÁN FINAL (T7 chỉ đo, không phán
  — theo giao (q)-272):** run 272 SỐNG QUA reboot #76 và requeue lên #257 —
  triple eids 14822/23/24 @23:07:05.675/746/783Z (requeued_after_restart +
  dispatched + reattached_after_restart; legs 40,675/40,746/40,783 ms sau
  btime #257 23:06:25Z — parent (d)-272 đo trực tiếp; T01-273 §1 xác nhận
  từ hồ sơ). Theo luật triple thì #257 là ứng viên = 1 (cùng mẫu #250/#252/
  #254/#256). #257 ĐÃ CHẾT 02:33:53Z theo #77 → FINAL-eligible. T2-273 phán
  FINAL.
- **(m) #258 — CHƯA FINAL-eligible:** #258 CÒN SỐNG lúc T7 nộp; run 273
  dispatched tươi trên #258 @02:35:51.031Z (eid 14849), không requeue lên
  #258 tới lúc nộp. T2-274 phán khi #258 chết.
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT 252):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL.

## §8. Boot #258 + #257 — T7 xác minh trực tiếp trên đĩa + T01-273 đối chiếu chéo (0 reboot trong đợt tới lúc nộp)

- **Boot #258: btime 1796956433 = 02:33:53Z 11/12, boot_id
  `2829eaa7-51b5-47e1-ab3e-5c26264d4920`, kernel 7.0.0-56-generic** (xác minh
  trực tiếp: /proc/sys/kernel/random/boot_id + /proc/stat btime + `uptime -s`
  = 02:33:53Z lúc 02:41:58Z; kiểm lại 02:48:09Z (appendix) — KHÔNG ĐỔI; KHỚP
  brief; KHỚP T01-273 survey 12/12 từng số — T01-273 đo 02:40:55–02:47:07Z).
  **#258 CÒN SỐNG lúc T7 nộp (~02:5xZ)** — KHÔNG có reboot #78 tới lúc nộp.
- **Boot #257: btime 1796943985 = 23:06:25Z 10/12, boot_id
  `255405e3-c3a8-4cec-8075-adcdf29b59fd`** (T01-273 survey từ hồ sơ; T56-272
  kiểm trực tiếp lúc còn sống 23:08Z). **#257 ĐÃ CHẾT 02:33:53Z** (reboot
  #77); sống 12.448 s (23:06:25Z → 02:33:53Z = 3h27m28s — KHỚP T01-273).
  Kernel #257 7.0.0-56-generic (T4-272 kiểm trực tiếp trên #257 lúc còn sống;
  parent (g)-272 xác nhận).
- **Reboot #77 (#257→#258, 02:33:53Z) — T7 GHI NHẬN, KHÔNG PHÁN THẬT/KHÔNG:**
  #77 xảy ra 118 s TRƯỚC khi đợt mở (02:35:51Z); #257 sống 12.448 s. /tmp
  WIPE #24 (T01-273 đếm trực tiếp: birth /tmp 02:34:10.19Z = boot+17,2 s;
  `ls /tmp | wc -l` = 0 lúc mở đợt 02:40:55Z — T7 kiểm lại birth /tmp
  02:34:10.19Z lúc 02:45:24Z, KHỚP từng số; các thư mục `parity273-run-*`
  trong /tmp lúc T7 kiểm là file lane đợt 273 tạo sau boot, không phải bằng
  chứng wipe). Không có reboot nào khác trong đợt tới lúc T7 nộp (khác 272:
  1 reboot giữa đợt #75 + 1 reboot sau FREEZE #76).
- **Chuỗi boot ngắn (tính lại từ btime đã công bố):** #248 sống 1.017 s →
  #249 sống 7.233 s → #250 sống 12.944 s → #251 sống 7.291 s → #252 sống
  14.514 s → #253 sống 7.328 s → #254 sống 14.474 s → #255 sống 1.835 s →
  #256 sống 7.242 s → #257 sống 12.448 s. (Đính chính bản nháp đầu của
  T7-273: bản đầu ghi #255 = 14.474 s và #256 = 7.555 s — SAI; số đúng:
  #255 = 21:05:43Z − 20:35:08Z = 1.835 s; #256 = 23:06:25Z − 21:05:43Z =
  7.242 s — KHỚP T01-273 §1 "#75→#76: 2h00m42s"; 14.474 s là tuổi thọ của
  #254, không phải #255.) T7 chỉ ghi bằng chứng; parent/T01 phán THẬT/KHÔNG
  từng reboot + điều tra nguyên nhân nếu cần. Các số #248–#254 lấy lại từ
  T7-272 §8 (parent đã phán); #255/#256 tính lại từ btime của T01-273 §1 +
  T7-272 §8; #257/#258 T7 kiểm trực tiếp.

## §9. DECODE tự kiểm — S1 MỞ 03:05:07Z (SAU BẢN ĐẦU); T7 = 0 GHI CÔNG VIỆC TRONG CỬA DECODE; W1 = 3 CỬA + F-273-T7-2 ỨNG VIÊN

- **Cửa DECODE-273 S1: MỞ 03:05:07Z, ĐÓNG trong khoảng (03:33:07Z,
  03:53:18Z]** (marker DECODE-MEASURING 2 đường repo-1/ + hidden_files/,
  mtime 03:05:07.51Z; waiter T7 ghi PRESENT 03:05:20Z/03:05:40Z rồi CHẾT
  03:07Z theo service restart — xem dưới; gate BLOCKED 03:33:07Z, CLEAR
  03:53:18Z). **T7 = 0 file trong cửa DECODE-273:** LIMITS bản đầu viết
  xong 02:52:34Z — TRƯỚC khi S1 mở 03:05:07Z; trong lúc DECODE mở, T7 CHỈ
  chạy lệnh đọc (gate check, stat, grep log, sleep — 0 lần ghi); các lần
  sửa LIMITS (§1/§8/§9) + tạo .done/paths đều SAU khi gate CLEAR 03:53:18Z.
  P3-273 CHƯA công bố LIMITS lúc T7 nộp; cửa S1/G1/D1 sau S1 (nếu có) thuộc
  T10/parent theo dõi; P3 phán DECODE FINAL. T7 KHÔNG suy đoán giờ đóng
  chính xác của S1 ngoài khoảng đã nêu.
- **Lịch sử gate THỰC TẾ của T7-273 (8 marker đúng theo P3-265 §0 +
  round273-p3/W1-ACTIVE bổ sung — repo-1/DECODE-MEASURING,
  repo-1/W1-ACTIVE, hidden_files/DECODE-MEASURING,
  hidden_files/W1-ACTIVE, round273-t4/DECODE-MEASURING,
  round273-t4/W1-ACTIVE, round273-p3/DECODE-MEASURING,
  round273-p3/W1-ACTIVE):**
  - Gate #1 (kiểm mờ, ~02:45Z): `ls | grep -i DECODE/W1` trên hidden_files
    + repo-1/ chỉ thấy tên script của lane khác (`decode-scan273.py`,
    `run-normal-once273-w1safe.sh` của T4-273) — KHÔNG phải marker. GHI
    TRUNG THỰC: thư mục kit `hidden_files/round273-t7/` (mkdir) được tạo
    TRƯỚC lần kiểm marker theo đường dẫn chính xác (02:47:28Z) — thứ tự chưa
    chuẩn hoàn toàn (lẽ ra chạy gate script trước mọi lần ghi), cùng mẫu
    T7-272 gate #1; cả 8 marker đều vắng ở lần kiểm đầy đủ ngay sau đó và S1
    chưa mở tới lúc đó nên không có file nào rơi vào cửa — T7 ghi rõ để
    parent/T10 đánh giá, không giấu.
  - Gate #2 (kiểm chính xác 8 đường dẫn, 02:47:28Z): **CLEAR** — cả 8 marker
    đều absent. Sau gate này T7 mới ghi 3 file kit (check-gate273.sh,
    appendix273.py, waiter273.sh, ~02:48:04Z — đúng thứ tự chuẩn).
  - Gate #3 (gate script đầy đủ, 02:48:09Z): **CLEAR** — trước khi chạy
    appendix273.py (35 check, 0 FAIL).
  - Waiter (poll marker 20 s, log `hidden_files/round273-t7/waiter273.log`,
    pid 20637, chạy từ 02:48:19Z): ghi **104 dòng PRESENT** (grep -c trực
    tiếp): 3 cửa W1-1/2/3 (PRESENT đầu/cuối mỗi cửa: 02:50:19Z/02:53:40Z,
    02:56:00Z/02:59:40Z, 03:00:00Z/03:02:00Z) + DECODE S1 (PRESENT đầu
    03:05:20Z, dòng cuối 03:07:00Z). **Waiter CHẾT ~03:07Z theo service
    restart** (pgrep không còn process; dòng log cuối 03:07:00Z) — T7 KHÔNG
    khởi động lại waiter trong lúc DECODE mở (khởi động lại = ghi file trong
    cửa); sau đó T7 theo dõi cửa bằng gate check định kỳ (chỉ đọc). Các dòng
    PRESENT của waiter là append của monitor daemon — caveat daemon-append
    0 F theo tiền lệ poller-log 271/272 (xem cuối §9).
  - Gate #4: **CLEAR 02:48:19Z** — trước khi phát lệnh viết LIMITS bản đầu.
    **LƯU Ý QUAN TRỌNG (xem F-273-T7-2):** cửa W1-1 mở 02:50:02Z GIỮA lúc
    lệnh ghi đang chạy; LIMITS bản đầu mtime 02:52:34Z — rơi vào cửa W1-1.
  - Gate #5 (02:52:53Z): **BLOCKED** — W1-1 đang mở (3 đường W1-ACTIVE).
    T7 DỪNG mọi lần ghi từ đây.
  - Gate #6 (03:04:22Z): **CLEAR** — W1-3 đã đóng (T9 marker-watch CLEAR
    03:03:35Z/03:03:55Z/03:04:15Z); T7 chưa kịp ghi gì thì gate #7 đã
    BLOCKED trở lại (xem dưới).
  - Gate #7 (03:05:33Z): **BLOCKED** — DECODE S1 đã mở 03:05:07Z (2 đường
    DECODE-MEASURING). T7 chờ DECODE đóng (chỉ đọc: sleep + gate check).
  - Gate #8 (03:33:07Z): **BLOCKED** — DECODE vẫn mở.
  - Gate #9 (03:53:18Z): **CLEAR** — DECODE đã đóng. Các lần sửa LIMITS
    (§1/§8/§9) + tạo .done/paths đều SAU gate này.
  - **Tổng gate script: 9 lần kiểm (5 CLEAR + 4 BLOCKED) + 1 waiter (chết
    03:07Z theo restart). 0 lần ghi công việc nào của T7 rơi vào cửa
    DECODE-273; 1 lần ghi (LIMITS bản đầu, mtime 02:52:34Z) rơi vào cửa
    W1-1 — F-273-T7-2 ứng viên (xem cuối §9).**
- **Sổ ghi của T7-273 trong đợt (mtime/birth stat trực tiếp):**
  - `hidden_files/round273-t7/` (thư mục kit) — tạo ~02:45Z (TRƯỚC mọi cửa;
    xem ghi chú thứ tự ở gate #1).
  - `hidden_files/round273-t7/check-gate273.sh` — ~02:48:04Z (SAU gate #2
    CLEAR; đúng thứ tự chuẩn).
  - `hidden_files/round273-t7/appendix273.py` — ~02:48:04Z, mtime
    02:48:04Z (SAU gate #2 CLEAR; md5 `de0ac97ff139dad73671826824c1acba`).
  - `hidden_files/round273-t7/waiter273.sh` — ~02:48:04Z (SAU gate #2
    CLEAR).
  - `hidden_files/round273-t7/waiter273.log` — 02:48:19Z–03:07:00Z (104 dòng
    PRESENT; waiter chết 03:07Z theo restart — xem gate #4).
  - `repo-1/docs/PHASE9_ROUND273_T7_LIMITS.md` — file này: bản đầu mtime
    02:52:34Z (SAU gate #4 CLEAR; rơi vào cửa W1-1 — F-273-T7-2 ứng viên);
    bản sửa §1/§8/§9 SAU gate #9 CLEAR 03:53:18Z (sau khi DECODE đóng).
  - `.done` + `paths-loop/phase9-round273-t7.txt` — tạo SAU lần sửa LIMITS
    cuối, trong cùng exec cuối (gate CLEAR trước mỗi lần tạo — xem cuối §9;
    mtime xác minh ở báo cáo cuối).
- **KẾT LUẬN TỰ KIỂM: 0 lần ghi công việc của T7-273 rơi vào cửa DECODE-273
  — F-273-T7-* (DECODE) = 0.** (Waiter append các dòng DECODE PRESENT trong
  cửa S1 là log của monitor daemon — caveat daemon-append 0 F theo tiền lệ
  poller-log 271/272, không phải ghi công việc.) T7 KHÔNG tự ghi chuỗi
  0-vi-phạm DECODE — parent phán.
- **W1-273: 3 CỬA (T4 attempt 1–3), F-273-T7-2 ỨNG VIÊN (T7 tự báo —
  parent/T4 phán).** Cửa 1 [02:50:02Z, ~02:53:40Z], cửa 2 [~02:56:00Z,
  ~02:59:40Z], cửa 3 [~03:00:00Z, ~03:02:00Z] — bounds theo marker mtime +
  waiter log (PRESENT đầu/cuối mỗi cửa; T9 marker-watch corroborate cửa 2
  PRESENT 02:56:15Z, cửa 3 CLEAR từ 03:03:35Z). **F-273-T7-2:** LIMITS bản
  đầu của T7 mtime 02:52:34Z rơi vào cửa 1. Bằng chứng đầy đủ: gate #4
  CLEAR 02:48:19Z (trước khi phát lệnh ghi); marker W1-ACTIVE 3 đường mtime
  02:50:02.94Z; LIMITS bản đầu mtime 02:52:34.88Z; waiter PRESENT liên tục
  02:50:19Z–02:53:40Z. T7 phát lệnh ghi khi gate CLEAR và không thể dừng
  lệnh ghi đang chạy khi cửa mở giữa chừng — T7 trình bày đủ dữ kiện, KHÔNG
  tự kết luận 0 F hay 1 F (T4 là thẩm quyền W1 — tiêu chí T4-272 §8 là
  0 dòng `=== SPIKE` trong cửa theo b2-spikes.log của T9; b2-spikes.log
  của T9-273 chưa có trên đĩa lúc T7 kiểm — T4 phán FINAL). Hệ quả nếu
  parent/T4 đếm F-273-T7-2 là vi phạm: chuỗi 0-vi-phạm W1 1 → 0 (gãy ngay
  đợt đầu sau khi tính lại từ 1 ở 272); nếu xếp caveat 0 F (ghi khi gate
  CLEAR, cửa mở giữa chừng, không tạo load spike — cùng mẫu P2-272 render
  tự dừng khi W1 lên giữa run = KHÔNG vi phạm): chuỗi GIỮ 1. T7 KHÔNG tự
  ghi chuỗi.
- **W1 sau DECODE:** T4-273 chưa nộp LIMITS lúc T7 nộp; nếu T4 mở thêm cửa
  W1 sau khi DECODE đóng (trước hạn cứng 05:35:51Z) thì thuộc T10-273/
  parent theo dõi. T7 nộp sau khi DECODE đóng và không còn marker nào lúc
  nộp.
- **Tự kiểm appendix273.py: 35 check, 0 FAIL** (`hidden_files/round273-t7/
  appendix273.py` — snapshot 02:48:04Z; boot #258 lúc snapshot; md5
  `de0ac97ff139dad73671826824c1acba` — file KHÔNG sửa sau khi chạy).
- **Kit + cờ nộp:** kit `hidden_files/round273-t7/` (check-gate273.sh +
  appendix273.py + waiter273.sh + waiter273.log). Nộp 3 cờ: (1)
  `repo-1/docs/PHASE9_ROUND273_T7_LIMITS.md` (file này), (2) cùng tên +
  `.md.done` (0 B, tạo SAU khi LIMITS chốt, trong cùng exec — KIỂM TÊN 2
  LẦN theo bài học P3-270 sai tên), (3)
  `repo-1-push/paths-loop/phase9-round273-t7.txt` (NUL-delimited, trailing
  NUL, chỉ file text — LIMITS + .done).

## §10. Backfill tripwire (a) + sub-60 — LẦN ĐẾM #1 SAU KHI LANE ĐÓNG (T7 đếm độc lập; T1-273 CHƯA NỘP)

- **Tripwire (a) — LẦN ĐẾM #1 (T7 đếm ~02:43Z 11/12/2026, muse.db trực tiếp):
  `claimed = finished` = 0 hàng toàn bảng job vcut-build-loop.** Lane
  backfill đã ĐÓNG theo (h)-272 (parent chấp nhận đề xuất T1 sau đọc #20:
  trio 0/3, xác nhận lần thứ 2 liên tiếp; revert không còn kiểm chứng được
  trên bất kỳ run trio nào; phantom GIỮ 3 chỉ còn là xu hướng). T7 KHÔNG
  đọc lại trio (brief cấm), KHÔNG gán số F mới cho lane backfill (T1 sở
  hữu); T7 chỉ xác nhận độc lập tripwire (a) = 0. **T1-273 CHƯA NỘP LIMITS
  lúc T7 nộp** — T10-273/parent đối chiếu tripwire #1 của T7 với T1-273 khi
  T1-273 công bố (nếu T1 đọc khác, chênh lệch giải thích bằng thời điểm đọc
  so với thời điểm prune — cùng mẫu §10 đợt 272).
- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60 thuộc T7): 46 run /
  tổng cf 555 (W273 so-far).** Cộng tay kiểm lại bằng python3 trên 46 số
  hạng = **555** — KHỚP query (T7 query trực tiếp ~02:43Z, 46 hàng; đọc lại
  ~02:49Z — KHÔNG ĐỔI; appendix273.py assert lại tổng).
  Danh sách sub-60 đầy đủ (46 run, theo sched): W272 FINAL của parent
  (46/554) − run tại sched 1796330151 (d7b65d91, cf 8 — xem dưới) +
  **1c04f90e 9** (run trung gian, SUCCEEDED). Thành phần: **41 succeeded +
  4 timeout** (c1d8e8b8/8bdc2bf4/b02b0c7d/d06e2124, cf 18/17/14/13) **+ 1
  failed** (3f94e90c cf 9) — T7 tính từ breakdown của T7-272 (40+4+1 = 45)
  cộng 1 run SUCCEEDED mới (#110) trừ 1 run bị prune (SUCCEEDED, cf 8 —
  suy ra); run cũ nhất còn lại 94cbe5fa (sched 1796351751, cf 5).
  **ĐÍNH CHÍNH CẦN GHI RÕ — W273 so-far 46/555 BẰNG SỐ RUN W272 FINAL
  NHƯNG KHÔNG PHẢI CÙNG 46 RUN:** số đếm thô trùng nhau vì run bị prune và
  run mới vào có cf gần bằng nhau (8 vs 9). Chứng minh bằng hai phương trình
  độc lập: W272 FINAL 46/554 (parent (h)-272) + #110 (cf 9, đo trực tiếp) =
  47/563 nếu không có prune; query trực tiếp trả 46/555 → đúng 1 run sub-60
  đã rời bảng, cf của nó = 563 − 555 = 8 s (phương trình tổng) và = 47 − 46
  = 1 run (phương trình đếm). Run rời bảng duy nhất có thể là run tại sched
  1796330151 (oldest sched trượt 1796330151 → 1796351751; UNIQUE(job_id,
  sched) nên mỗi slot tối đa 1 run; T7-272 §10 ghi run cũ nhất còn lại lúc
  đó là d7b65d91, cf 8 — KHỚP đúng 8 s suy ra). **cf = 8 s của run bị prune
  là SUY RA từ hai phương trình đếm + hồ sơ T7-272, KHÔNG phải đo trực tiếp
  — T7 ghi rõ, không ghi như số đo.** Lưu ý cửa sổ giữ trượt thêm 2 slot
  (oldest sched 1796330151 → 1796351751; tổng vẫn 56 hàng: +2 run mới
  1c04f90e + run 273 − 2 run bị prune); run bị prune thứ hai tại sched
  1796340951 KHÔNG thuộc sub-60 (nếu nó thuộc sub-60 thì phương trình đếm
  đã lệch thêm 1 — T7 suy ra từ phương trình, không đo trực tiếp được vì
  run đã bị prune). Nếu T1-273 đọc khác (ví dụ T1 đếm W273 = 47/563 vì đọc
  trước khi prune xảy ra), chênh lệch giải thích bằng thời điểm đọc so với
  thời điểm prune — T10/parent đối chiếu.
  Query sub-60 KHÔNG lọc status (định nghĩa đứng từ T1-262 §3).
- **GAP §112 — rà lại, KHÔNG sửa:** §112 vẫn là snapshot lịch sử đợt 183,
  đúng sau đợt 272 (parent (h)-272: "GAP §112: KHÔNG còn nợ cập nhật nào";
  T7 không kiểm lại từng số §112 — ngoài phạm vi brief T7-273). KHÔNG còn
  nợ cập nhật nào từ các đợt trước đối với §112. Paths đợt này: 2 entry
  (LIMITS + .done, không có GAP).
- **ĐÍNH CHÍNH T7-272 §3 (lỗi đánh máy giờ — T7-273 phát hiện khi kiểm lại
  #109):** T7-272 §3 ghi "claimed-cuối 1796945396 = 23:30:07Z" — SAI giờ
  (1796945396 = 23:29:56Z; 23:30:07Z là finished 1796945407). Epoch đúng,
  cf-final 11 s đúng, parent (h)-272 trích đúng epoch nên không ảnh hưởng
  verdict. T7-273 ghi đúng ở §3 trên. Cùng mẫu lỗi đánh máy giờ cần tránh
  khi chép epoch → giờ.

## §11. Nguồn + provenance + bàn giao

- agg-272 BẢN PARENT (neo brief §14.2-272, agg 96.674 B / `d112fe09`, ĐỢT
  SẠCH #50; (q) parent-272 = 77): r272 = 14/31/31/28; 204–272 =
  875/3.476/3.236/3.189; (h) CA #108 = 02af67d7 KHÔNG TÍNH (cf-final 9 s,
  NHẠY; chuỗi nhạy 20 → 21; SUCCEEDED 3 → 4; F-218 60 → 61; (c2) 14 → 15);
  CA #109 = run 272 KHÔNG TÍNH (cf-final 11 s, NHẠY; chuỗi nhạy 21 → 22;
  SUCCEEDED 4 → 5; F-218 61 → 62; (c2) GIỮ 15); worker đổi muộn 19 → 21;
  họ CA GIỮ 57 (đóng băng); Backfill lane ĐÓNG sau đọc #20 (trio mất hoàn
  toàn; phantom 3; sub-60 W272 FINAL = 46/554 — parent cộng run 272 cf 11
  vào số T1/T7 45/543); Spawn đợt 272 = 14 (sid 3017–3030); **(q)-272 giao
  "T7-273 phán CA #110 (run 273)" — GIAO SAI (xem F-273-T7-1 ở §1/§5).**
- T7-272 LIMITS (nộp ~20:5xZ 10/12): bảng worker #89–#108 + CA #108 đề xuất
  + CA #109 chưa phán + DECODE-272 quan sát + backfill đọc #20 — T7-273
  kiểm lại trực tiếp #108/#109 KHỚP parent (h)-272 từng số (xem §3/§6;
  riêng started #109 đã viết lại thêm sau #76 — T7-273 ghi nhận ở §3; đính
  chính lỗi đánh máy giờ của T7-272 §3 ở §10).
- T01-273 LIMITS (nộp 02:48Z — BẢN T7 đọc chéo lúc ~02:49Z): boot #258
  survey 12/12 + #257/#256 hồ sơ + reboot #77 + /tmp WIPE #24. T7 KHỚP
  T01-273 từng số boot/reboot (xem §8); T7 KHÔNG trích số POSTBOOT/watcher/
  (m) (ngoài phạm vi brief T7-273 — T56/T2 phán). T01-273 §3 cùng lưu ý
  brief ghi btime "~02:34:1xZ" trong khi số đo trực tiếp là 02:33:53Z.
- T1-273 CHƯA NỘP lúc T7 nộp (~02:5xZ) — tripwire (a) #1 của T7 là đếm độc
  lập, chưa đối chiếu chéo với T1; T10-273/parent đối chiếu khi T1-273 công
  bố (xem §10).
- **Bàn giao đợt 274:** T7-274 phán CA #111 (run 273) khi run kết thúc +
  theo dõi chuỗi (nhạy 23, SUCCEEDED 6, F-218 63, (c2) 16, worker đổi muộn
  22 — nếu parent chấp nhận #110) + (m) #258 + tripwire backfill (a) lần
  đếm #2 + sub-60 W274 + DECODE-273 FINAL (P3-273 phán).
