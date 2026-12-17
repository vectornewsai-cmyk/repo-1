# PHASE9 ROUND 268 — T7 LIMITS (CA #99: RUN 267 TỒN TẠI — TIỀN ĐỀ BRIEF SAI + WORKER ĐỔI MUỘN 11 LIÊN TIẾP + 3 REBOOT TRONG DECODE)

Đợt 268 — đợt thứ 75 thực chạy theo hướng mới (đợt 267 BỎ QUA PHẦN BUILD — xem §2).
Mở đợt: 17:35:51Z 09/12/2026 (00:35:51 +07 10/12), run d06e2124. Hạn cứng:
20:35:51Z (03:35:51 +07 10/12). Hạn nộp sớm: ~19:35:51Z.
Boot lúc mở đợt: #242 (btime 1796837706 = 17:35:06Z, boot_id
`b062a815-f7c5-41fe-a1a7-28f72747e7d8` — T7 xác minh trực tiếp từ
/proc/sys/kernel/random/boot_id + /proc/stat btime + uptime -s lúc 17:41:49Z,
KHỚP brief; reboot #61 ~45 s TRƯỚC khi đợt mở).
**3 reboot TRONG đợt, CẢ 3 TRONG cửa DECODE-268: #62 (17:52:26Z, TRONG S1),
#63 (18:25:14Z, TRONG D1a), #64 (18:36:22Z, TRONG D1b)** — xem §8.
Nguồn: muse.db đọc tươi ~17:42Z – 19:14Z 09/12/2026 (scheduler.job_runs /
scheduler.events / agent.agents / agent.subagent_spawns) + kiểm trực tiếp trên
đĩa (boot_id, btime, uptime -s, marker, driver-268.log) + §14.2-266 BẢN PARENT
(neo brief: CA #98 KHÔNG TÍNH, F-218 50 → 51, (c2) GIỮ 12, (m) n 126/150,
(q) parent-266 = 67) + T7-266 LIMITS + build-loop-log.md (mục Đợt 267) +
tự kiểm `hidden_files/round268-t7/appendix268.py` (46 check, 0 FAIL).
Phạm vi brief T7-268: (1) CA #99 = run cron đợt 267; (2) worker đổi muộn —
kiểm trực tiếp worker_history_agent_id các run CA #89–#99; (3) DECODE tự kiểm —
đối chiếu cửa S1/G1/D1a/D1b/D1c với quan sát của chính T7; (4) đối chiếu CA #98
(T7-266 kiểm lại KHỚP từng số với parent — ở 268 chỉ ghi nhận, không phán lại).
**P3-268/P4-268/T4-268 CHƯA NỘP LIMITS lúc T7 nộp (19:14Z)** — đối chiếu quét
DECODE đầy đủ thuộc T7-269/parent (tiền lệ T7-266 §9).

## §1. Verdict — CA #99 ĐỀ XUẤT KHÔNG TÍNH (NHẠY); WORKER ĐỔI MUỘN 11 LIÊN TIẾP #89–#99; CA #98 KHỚP PARENT, KHÔNG PHÁN LẠI; 3 REBOOT TRONG DECODE; RUN 268 ĐANG CHẠY, SPAWN 14

- **CA #99 = run 51ca0c5c SUCCEEDED, cf-cuối 3 s → ĐỀ XUẤT KHÔNG TÍNH — PARENT QUYẾT
  ở §14.2-268 (T7 ĐỀ XUẤT, KHÔNG tự phán FINAL).**
  **ĐÍNH CHÍNH TIỀN ĐỀ BRIEF: run cron 267 TỒN TẠI TRÊN ĐĨA** — brief ghi "run cron 267
  KHÔNG TỒN TẠI" là SAI: `scheduler.job_runs` có đúng 1 run job vcut-build-loop
  sched 1796826951 = 14:35:51Z 09/12 (slot 267), rid
  `51ca0c5c-54db-40a3-9551-8f871018c6f6`, status **succeeded**, attempt 1,
  `worker_execution_timed_out` false, error_text NULL. Cái KHÔNG TỒN TẠI là
  **ĐỢT BUILD 267** (0 spawn, 0 batch, 0 aggregate) — lượt cron 267 chạy, kiểm
  chốt chặn, bỏ qua phần build, thoát sau 58 s (xem §2). T7 phán CA #99 trên
  run record này; việc run guard-skip có được đếm là CA case / F-218 case hay
  không — parent quyết (xem caveat §2).
  (sched 1796826951; started 1796827016 = 14:36:56Z — dispatch TRỄ 65 s;
  claimed-cuối 1796827071 = 14:37:51Z; finished 1796827074 = 14:37:54Z;
  cf-final = 3 s < 60 → KHÔNG TÍNH; cf không-viết-lại = 123 s ≥ 60 → TÍNH —
  verdict **NHẠY** (đổi chiều theo viết-lại, giống #89–#98).
  **Nếu parent chấp nhận:** chuỗi nhạy **11 → 12**; chuỗi SUCCEEDED **0 → 1**
  (#98 TIMEOUT đã gãy 21 → 0 ở (h)-266); họ CA **GIỮ 57 = 32S/17T/8F** (tiền lệ
  đóng băng (h)-263/(h)-264/(h)-265/(h)-266); **F-218 51 → 52** (case #52 =
  51ca0c5c — 0 event trong [14:37:49Z, 14:37:53Z], xem §2); chuỗi liên tiếp
  31 → 32; **(c2) GIỮ 12** (cf 3 s ngoài khoảng 5..9 s).
- **CA #98 = run b02b0c7d — T7-268 KIỂM LẠI KHỚP TỪNG SỐ VỚI PARENT (h)-266,
  KHÔNG PHÁN LẠI.** claimed-cuối 1796827002, finished 1796827016, cf-final 14 s,
  status timeout, timed_out true, hist `657a24b0` (created 1796816151 = sched),
  worker hiện tại `4f4d416c` (created 1796827002 = claimed-cuối). started ĐÃ viết
  lại LẦN 2: 1796824272 = 13:51:12Z (btime #241 + 51 s — requeue #60; T7-266 đọc
  1796817293 trước #60). Xem §3.
- **WORKER ĐỔI MUỘN — 11 LẦN LIÊN TIẾP #89–#99 (thêm #99 so với T7-266/parent-266).**
  #99: hist `10f35c97` NON-NULL (created 1796827016 = started — dispatch trễ 65 s,
  KHÔNG phải sched; xem §6) + worker hiện tại `61e47c7e` (created 1796827071 =
  claimed-cuối đúng từng giây) → #99 CÓ đổi muộn. #89–#98 kiểm lại trực tiếp
  KHỚP bảng T7-266 từng số (hist = sched 9/10, ngoại lệ #90 sched+1; worker =
  claimed cả 10). Xem bảng §6.
- **OUTAGE cửa sổ 267 — T7 CHỈ CUNG CẤP DỮ LIỆU, KHÔNG VERDICT (T2-268 phán).**
  Cửa sổ 267 [14:35:51Z, 17:35:51Z): 27 event, eids 14524–14550 LIÊN TỤC, không hole.
  **Gap max TRONG cửa sổ: 4.803,313 s** (eid 14545 → 14546, 16:15:34.285Z →
  17:35:37.598Z) **> ngưỡng 1.900 s** — ứng viên OUTAGE (xem §4). Hai gap phụ
  1.800,020 s (14533→14534) và 1.799,990 s (14542→14543) DƯỚI ngưỡng sít sao.
  Scheduler im hoàn toàn 16:15:34Z → 17:35:37Z (80 phút, mất 3 nhịp heartbeat
  16:41/16:45/17:15) — nguyên nhân chưa rõ, T2-268/parent điều tra.
- **RUN 268 ĐANG CHẠY lúc T7 nộp** (run d06e2124: claimed = sched 1796837751
  KHÔNG ĐỔI; started viết lại 2 lần theo #63/#64 — xem §5; terminal signal
  CHƯA CÓ). **Spawn đợt 268 = 14** (sid 2955–2968; kiểm ~17:44Z và kiểm lại
  ~19:13Z — KHÔNG có spawn muộn). CA #100 = run d06e2124 — CHƯA PHÁN (T7-269/parent).
- **DECODE tự kiểm: F-268-T7-* = 0** (kit viết TRƯỚC S1; 0 lần ghi của T7 rơi vào
  S1/G1/D1a/D1b/D1c; LIMITS viết SAU GO bình thường 19:11:29Z, gate #2 CLEAR —
  xem §9). T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.
  **P3/P4/T4 chưa nộp LIMITS** → đối chiếu quét S1/G1/D1 theo nhóm CHƯA CÓ DỮ LIỆU
  ĐỂ ĐỐI CHIẾU (thuộc T7-269/parent).
- **REBOOT #62/#63/#64 — T7 GHI NHẬN, KHÔNG PHÁN THẬT/KHÔNG (parent (b)-268 quyết;
  T01-268 survey).** #62: #242→#243, btime #243 1796838746 = 17:52:26Z, boot_id
  `eece0fe8-2f72-4a80-8bfe-e564ed4eb88f`, #242 sống 1.040 s (17:35:06Z → 17:52:26Z),
  TRONG S1 DECODE-268, giết waiter #1 của chính T7-268 + smoke attempt 1 của P3.
  #63: #243→#244, btime #244 1796840714 = 18:25:14Z, boot_id
  `e2b6becf-568f-4d09-becc-7d4a8ee65a2b`, #243 sống 1.968 s, TRONG D1a, giết
  driver-268 instance 1 (2/5 pass) + waiter #2 của T7. #64: #244→#245, btime #245
  1796841382 = 18:36:22Z, boot_id `b7c32f06-5bfb-4639-8caf-2b2a8c5cbb52`,
  #244 sống 668 s (11m08s), TRONG D1b, giết driver-268 instance 2 (1/5 pass) +
  waiter #3 của T7. Xem §8.

## §2. CA #99 — run 51ca0c5c SUCCEEDED, cf-cuối 3 s → ĐỀ XUẤT KHÔNG TÍNH (NHẠY)

- Run 51ca0c5c: rid `51ca0c5c-54db-40a3-9551-8f871018c6f6`; sched 1796826951 =
  **14:35:51Z 09/12** (cron 21:35:51 +07 09/12 — slot 267, đúng 3h sau slot 266);
  status **succeeded**; attempt 1; `worker_execution_timed_out` false;
  error_text NULL; result_summary NULL.
  (Đọc trực tiếp scheduler.job_runs ~17:42Z + đọc lại ~19:13Z — KHÔNG ĐỔI.)
- finished 1796827074 = **14:37:54Z 09/12** (`date -d @1796827074` trực tiếp) —
  claimed-cuối 1796827071 = **14:37:51Z** (`date -d @1796827071` trực tiếp) —
  **cf-cuối = 3 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
  **NHẠY:** cf không viết-lại = finished − sched = 123 s (≥ 60 → TÍNH) — verdict
  ĐỔI CHIỀU theo viết-lại (GIỐNG #89–#98; chuỗi nhạy 11 → 12 nếu parent chấp nhận).
  (c2) KHÔNG +1 (cf 3 s ngoài khoảng 5..9 s).
- started_at_utc ĐÃ viết lại: 1796827016 = **14:36:56Z** (`date -d` trực tiếp) —
  gốc 1796826951 (14:35:51Z); viết lại **65 s**. started − sched = 65 s;
  finished − sched = 123 s; runtime = finished − started = **58 s**.
  58 s wall-time + 0 spawn + chỉ 1 mục log (xem dưới) = khớp mẫu "kiểm chốt chặn
  rồi thoát", KHÔNG phải đợt build.
- Dispatch TRỄ 65 s — cơ chế thấy rõ trên đĩa: reconciled eid 14524
  @14:35:51.033777Z = sched +0,034 s (run_id NULL — mẫu các đợt trước) NHƯNG
  KHÔNG có dispatched ngay sau đó; dispatched eid 14526 @14:36:56.102973Z
  (detail "scheduled") = sched +65,103 s — đúng 44 ms SAU timeout signal của
  run 266 (eid 14525 @14:36:56.058526Z, run b02b0c7d — finished 1796827016 =
  14:36:56Z, khớp từng giây). Scheduler chỉ dispatch run 267 sau khi run 266
  timeout xong (hạn cứng 266 = 14:35:51Z = đúng sched 267).
  Tổng 2 event cho run này (14526 dispatched, 14527 succeeded) + 1 reconciled
  run_id NULL tại sched — KHÔNG có requeue/reattach (0 lần — khác #97/#98).
- **Terminal signal TỒN TẠI:** succeeded eid 14527 @14:37:54.499396Z (detail NULL) —
  khớp finished epoch 1796827074 = 14:37:54Z (phần giây .499396Z).
  finished − btime #241 = **2.853 s** (1796827074 − 1796824221; #241 btime
  13:50:21Z — run 267 chạy trên boot #241, TRƯỚC reboot #61).
  claimed − btime #241 = **2.850 s**.
- **CLAIMED-CUỐI KHÔNG CÓ EVENT (±2 s: 0 event — kiểm trực tiếp):**
  query scheduler.events trong [14:37:49Z, 14:37:53Z] trả 0 hàng. Event gần nhất
  TRƯỚC: dispatched eid 14526 @14:36:56.103Z (−54,897 s so với claimed-cuối);
  event gần nhất SAU: succeeded eid 14527 @14:37:54.499Z (+3,499 s so với
  claimed-cuối; = finished +0,499 s).
  → Điều kiện "viết-lại-không-event" của F-218 THỎA đối với 51ca0c5c — **NẾU
  parent đếm run guard-skip là F-218 case thì F-218 51 → 52 (case #52 =
  51ca0c5c), chuỗi liên tiếp 31 → 32.**
- **Worker đổi muộn #99 (xem §6):** hist `10f35c97-00a0-48e7-9d84-96835533cde0`
  (created 1796827016 = started/dispatch — KHÔNG phải sched, vì dispatch trễ
  65 s; hist là root agent, parent NULL, status shutdown); worker hiện tại
  `61e47c7e-f48b-4c2e-9bca-4b7b41efe07b` (created 1796827071 = claimed-cuối đúng
  từng giây; root agent, parent NULL, status shutdown). Worker 61e47c7e spawn
  **0** lần (agent.subagent_spawns COUNT = 0) — khớp "KHÔNG spawn luồng".
- **BẰNG CHỨNG LƯỢT 267 BỎ QUA PHẦN BUILD (không phải run không tồn tại):**
  build-loop-log.md mục "## Đợt 267 — BỎ QUA VÌ ĐỢT MAIN-CHAT ĐANG CHẠY
  (cron worker, 21:36 +07 09/12/2026)": chốt chặn `round-in-progress.md` TỒN TẠI
  (tạo 13:20Z / 20:20 +07 09/12, parent main-chat — triển khai giao diện v4
  Giai đoạn 1); "Lượt cron 267 KHÔNG đụng vào code, KHÔNG spawn luồng, KHÔNG
  stage batch nào, KHÔNG sửa aggregate/log nào khác ngoài mục này."
  Mục log viết 21:36 +07 = 14:36Z — NẰM TRONG runtime của run 51ca0c5c
  (14:36:56Z–14:37:54Z, cho phép sai số ghi giờ phút). Nhật ký ngày 09/12 cũng
  ghi "21:36 +07 — Lượt cron VCut đợt 267 BỎ QUA vì chốt chặn... Không đụng
  code, không spawn luồng" + "lượt cron 267 ĐÃ BỎ QUA vì chốt chặn
  round-in-progress.md còn tồn" (mục bàn giao (q)-266). Cả hai nguồn độc lập
  KHỚP run record: worker chạy, kiểm guard, thoát.
- **CAVEAT CHO PARENT (T7 nêu rõ, không tự quyết):** (i) CA framework từ trước
  tới nay đếm MỌI run cron của job (kể cả run TIMEOUT #98); chưa có tiền lệ
  run guard-skip (0 spawn, 58 s) — parent quyết CA #99 có được đếm vào họ CA /
  chuỗi nhạy / chuỗi SUCCEEDED / F-218 hay không, hay ghi nhận là "slot bỏ qua,
  không đếm". (ii) Nếu parent quyết KHÔNG ĐẾM #99: chuỗi nhạy GIỮ 11, chuỗi
  SUCCEEDED GIỮ 0 (chờ #100), họ CA GIỮ 57, F-218 GIỮ 51, chuỗi liên tiếp
  GIỮ 31, (c2) GIỮ 12 — và chuỗi worker đổi muộn vẫn cần phán riêng (xem §6:
  #99 có đổi muộn theo đúng tiêu chí đo, dù run có được đếm CA hay không).
  (iii) Dù quyết thế nào, run 51ca0c5c TỒN TẠI — mọi bản ghi sau này ghi "run
  267 không tồn tại" đều SAI so với đĩa.
- **ĐỌC LẠI TRƯỚC KHI NỘP (~19:13Z):** run 51ca0c5c VẪN succeeded (finished
  1796827074 KHÔNG ĐỔI); claimed KHÔNG ĐỔI (1796827071); worker KHÔNG ĐỔI
  (61e47c7e); hist KHÔNG ĐỔI (10f35c97); attempt VẪN 1; error_text NULL.
  KHÔNG có thêm run nào sched 1796826951 (UNIQUE job_id + scheduled_for_utc).

## §3. CA #98 — T7-268 KIỂM LẠI KHỚP PARENT (h)-266, KHÔNG PHÁN LẠI

- Run b02b0c7d: rid `b02b0c7d-4275-4557-981e-078e3d4c3783`; sched 1796816151 =
  11:35:51Z 09/12 (run mở đợt 266); status **timeout**;
  `worker_execution_timed_out` true; attempt 1; error_text NULL.
  (Đọc trực tiếp scheduler.job_runs ~17:42Z + đọc lại ~19:13Z — KHÔNG ĐỔI
  ngoài started, xem dưới.)
- finished 1796827016 = **14:36:56Z**; claimed-cuối 1796827002 = **14:36:42Z**;
  **cf-final = 14 s** < 60 → KHÔNG TÍNH — KHỚP parent (h)-266 từng số.
  cf không-viết-lại = 1796827016 − 1796816151 = **10.865 s** ≥ 60 → TÍNH —
  NHẠY, chuỗi nhạy 10 → 11 — KHỚP parent (h)-266.
  worker `4f4d416c-b8ac-43ea-8bbf-231f2f5e9f94` (created 1796827002 = claimed-cuối);
  hist `657a24b0-7ce7-42d1-994c-4fe41ce6fd30` (created 1796816151 = sched) —
  KHỚP parent (h)-266 (worker đổi muộn #98, chuỗi 10 liên tiếp #89–#98).
- started_at_utc ĐÃ viết lại LẦN 2: **1796824272 = 13:51:12Z** (`date -d` trực tiếp)
  — T7-266 đọc 1796817293 = 11:54:53Z (sau requeue #59); giá trị mới khớp
  requeue #60 (btime #241 1796824221 = 13:50:21Z; 1796824272 − 1796824221 =
  51 s — cùng mẫu leg ~51 s như #59: 1796817293 − 1796817232 = 61 s; #58:
  1796809896 − 1796809845 = 51 s). T7-268 chỉ ghi nhận lần viết lại thứ 2 này,
  không phán lại CA #98. F-218 case #51 = b02b0c7d (parent (h)-266) không đổi.

## §4. OUTAGE — cửa sổ 267: DỮ LIỆU CHO T2-268, T7 KHÔNG VERDICT

- **Cửa sổ 267 [14:35:51Z, 17:35:51Z): 27 event TRONG cửa sổ, eids 14524–14550
  LIÊN TỤC, không hole** (T7 đếm trực tiếp scheduler.events).
  Danh sách event trong cửa sổ (eid: loại @giờ, run): 14524 reconciled
  14:35:51.034Z (NULL); 14525 timeout 14:36:56.059Z (b02b0c7d — run 266);
  14526 dispatched 14:36:56.103Z (51ca0c5c — run 267); 14527 succeeded
  14:37:54.499Z (51ca0c5c); 14528 reconciled 14:41:54.050Z (NULL); 14529
  dispatched 14:41:54.080Z (ccd96054); 14530 succeeded 14:41:54.456Z
  (ccd96054); 14531 reconciled 14:45:34.066Z (NULL); 14532 dispatched
  14:45:34.088Z (57d5313e); 14533 succeeded 14:45:34.120Z (57d5313e);
  14534 reconciled 15:15:34.140Z (NULL); 14535 dispatched 15:15:34.215Z
  (82e91a9d); 14536 succeeded 15:15:34.288Z (82e91a9d); 14537 reconciled
  15:41:54.126Z (NULL); 14538 dispatched 15:41:54.166Z (fb5179f8); 14539
  succeeded 15:41:54.324Z (fb5179f8); 14540 reconciled 15:45:34.042Z (NULL);
  14541 dispatched 15:45:34.065Z (2356d67f); 14542 succeeded 15:45:34.156Z
  (2356d67f); 14543 reconciled 16:15:34.146Z (NULL); 14544 dispatched
  16:15:34.206Z (b047346a); 14545 succeeded 16:15:34.285Z (b047346a);
  14546 reconciled 17:35:37.598Z (NULL); 14547 dispatched 17:35:37.659Z
  (7986fdb8); 14548 dispatched 17:35:37.671Z (fbe185b2); 14549 succeeded
  17:35:37.710Z (fbe185b2); 14550 succeeded 17:35:37.736Z (7986fdb8).
  (Các run ccd96054/57d5313e/82e91a9d/fb5179f8/2356d67f/b047346a/7986fdb8/
  fbe185b2 là job khác — T7 chỉ liệt kê run_id, không suy diễn job.)
- **Gap TRONG cửa sổ (T7 tính từ timestamp đã liệt kê):**
  - 14527→14528: 239,551 s; 14530→14531: 219,610 s; 14539→14540: 219,717 s
    (cadence heartbeat bình thường).
  - 14533→14534: **1.800,020 s** (14:45:34.120Z → 15:15:34.140Z) — DƯỚI ngưỡng
    1.900 s đúng 99,980 s.
  - 14536→14537: 1.579,838 s; 14542→14543: **1.799,990 s** — DƯỚI ngưỡng đúng
    100,010 s.
  - 14545→14546: **4.803,313 s** (16:15:34.285Z → 17:35:37.598Z) — **VƯỢT ngưỡng
    1.900 s đúng 2.903,313 s.**
  - **Gap max TRONG cửa sổ: 4.803,313 s** (14545→14546).
- **Gap chéo cửa sổ:** 14523→14524 (mở đợt 267) — T7 không có eid 14523 trong
  lần đọc này (nằm trước cửa sổ; T2-268 đối chiếu); 14550→reconciled run 268
  (~17:35:51Z) ≈ 13,3 s — dưới ngưỡng.
- **Scheduler im 16:15:34Z → 17:35:37Z (80 phút):** nhịp heartbeat 30 phút
  (:41:54 / :45:34 / :15:34) mất 3 nhịp liên tiếp 16:41:54Z, 16:45:34Z,
  17:15:34Z — KHÔNG có event nào trong khoảng này (T7 kiểm trực tiếp: 0 event
  có created_at trong (16:15:34Z, 17:35:37Z)). Trong khoảng này KHÔNG có reboot
  (boot #241 sống từ 13:50:21Z tới 17:35:06Z — reboot #61). Nguyên nhân im
  chưa rõ — T2-268/parent điều tra (không phải việc T7).
- **OUTAGE cửa sổ 267: T7 KHÔNG VERDICT.** T2-268 phán (áp ngưỡng 1.900 s đứng
  + tiền lệ đợt 232/233: slot skip tạo gap lớn đã từng được đề xuất OUTAGE).
  Nếu T2/parent phán gap 4.803,313 s là OUTAGE MỚI thì tổng 23 → 24.
  Gap max toàn cục hiện tại 1.800,769 s (parent (e)-266) — gap này VƯỢT xa
  (4.803,313 s), T2/parent quyết có lập kỷ lục mới hay không.

## §5. Run verdicts đợt 268 — run d06e2124 ĐANG CHẠY; spawn 14

- Run d06e2124: rid `d06e2124-b0a9-4b4a-8278-b8aaca5a0121`; sched 1796837751 =
  17:35:51Z 09/12 (cron 00:35:51 +07 10/12 — run mở đợt 268); status **running**;
  attempt 1; `worker_execution_timed_out` false; worker
  `52422882-9b18-48f5-bfa1-93f2ebb2856f` (parent agent đợt 268 — created
  1796837751 = sched, kind root, status running); worker_history_agent_id NULL
  (run đang chạy — mẫu các đợt trước); error_text NULL; result_summary NULL.
  (Đọc trực tiếp scheduler.job_runs ~17:42Z + ~18:27Z + ~18:37Z + ~19:13Z.)
- claimed = 1796837751 = sched (KHÔNG ĐỔI qua mọi lần đọc).
  started_at_utc ĐÃ viết lại 2 LẦN theo 2 requeue: 1796840772 = **18:26:12Z**
  (btime #244 1796840714 + 58 s — requeue #63) → 1796841430 = **18:37:10Z**
  (btime #245 1796841382 + 48 s — requeue #64). (Lần viết lại cuối thắng —
  cùng mẫu #97/#98: started viết lại khớp thời điểm requeue.)
  finished_at_utc NULL; terminal signal CHƯA CÓ.
- **CA #100 = run d06e2124 — CHƯA PHÁN** (run đang chạy lúc T7 nộp; run chỉ kết
  thúc khi parent đóng đợt 268 — cùng mẫu CA #98 ở đợt 266). T7-268 KHÔNG phán
  thay. Parent/T7-269 phán khi run kết thúc. **KHÔNG dùng cf-chưa-final để
  suy đoán verdict.**
- **Spawn: worker 52422882 spawn 14 lần** (sid 2955–2968; kiểm ~17:44Z và kiểm
  lại ~19:13Z — VẪN 14, min 2955, max 2968, không có spawn muộn thêm).
  Đợt 267: 0 (guard-skip); đợt 266: 14; đợt 265: 15 (14 + retry T8-265b).
  T7-268 = một trong 14 spawn (sid trong khoảng 2955–2968 — T7 chỉ đếm +
  kiểm min/max, không đọc tên từng spawn). Caveat: spawn sau ~19:13Z (nếu có)
  thuộc T10/parent kiểm.
- **Kết cục run cron 268 khi nó kết thúc: CHƯA BIẾT lúc T7 nộp** (run đang chạy).
  T7-269/parent phán CA #100 khi run kết thúc.

## §6. Worker đổi muộn — CHUỖI THÀNH 11 LIÊN TIẾP #89–#99 (THÊM #99)

- **Phương pháp (theo brief + bài học đợt 264/265):** kiểm trực tiếp
  `worker_history_agent_id` + `worker_agent_id` của MỌI run trong chuỗi từ muse.db
  (scheduler.job_runs, 11 run CA #89–#99, sched 1796718951–1796826951) +
  `created_at` của worker hiện tại lẫn worker-history từ agent.agents (21 agent:
  19 của #89–#98 + 2 của #99). Không suy diễn ngoài dữ liệu này. Không tin
  trích dẫn — kể cả trích dẫn của chính T7-266.
- **Bảng kiểm (T7-268 kiểm trực tiếp — #89–#99 đầy đủ):**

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

  Đầy đủ: hist NON-NULL cả 11 run #89–#99; worker hiện tại ≠ hist cả 11 run;
  worker hiện tại created ĐÚNG bằng claimed-cuối cả 11 run (từng giây); hist created
  ĐÚNG bằng sched 9/11 run (ngoại lệ #90: sched+1 s — lệch 1 s, ghi nhận từ
  T7-265, không đổi kết luận; #99: hist created = started = sched+65 s — lệch
  65 s, GIẢI THÍCH ĐƯỢC bằng dispatch trễ 65 s: hist là agent tạo lúc run bắt
  đầu chạy thật, không phải lúc sched; xem §2). cf cả 11 run đều < 60 s
  (50/47/15/23/12/18/14/12/6/14/3 — KHỚP parent (h) từng đợt + §2) → cả 11
  đều KHÔNG TÍNH (nếu #99 được đếm).
  #98: hist 657a24b0 created 1796816151 = sched; worker 4f4d416c created
  1796827002 = claimed — KHỚP parent (h)-266 từng số; T7-268 chỉ kiểm lại,
  không phán lại.
- **Kết luận — CHUỖI ĐỔI MUỘN 11 LẦN LIÊN TIẾP #89–#99.** Worker đổi muộn (worker
  hiện tại tạo đúng claimed-cuối, khác worker gốc) xảy ra ở CẢ 11 đợt liên tiếp.
  Đây là mẫu hệ thống (mọi run cron đều được claim cuối bởi một agent mới),
  không phải chuỗi ngẫu nhiên đứt/gãy từng đợt. (Mở rộng kết luận T7-266/parent-266:
  10 → 11 liên tiếp.)
- **CAVEAT (ghi rõ theo brief):** nếu parent quyết #99 KHÔNG ĐƯỢC ĐẾM là CA case
  (vì run guard-skip — xem §2 caveat (i)/(ii)), thì chuỗi đổi muộn "được đếm"
  vẫn là 10 (#89–#98) và #99 là trường hợp đổi muộn NGOÀI CHUỖI ĐẾM — parent
  quyết cách ghi. Dù quyết thế nào, sự kiện đổi muộn ở #99 (hist NON-NULL,
  worker ≠ hist, worker tạo đúng claimed) là SỰ KIỆN TRÊN ĐĨA, không phụ thuộc
  vào quyết định đếm.
- **GIỚI HẠN (ghi rõ theo brief các đợt trước):** không có bảng audit nên T7 KHÔNG
  xác định được thời điểm/ngữ nghĩa chính xác của field `worker_history_agent_id`
  ngoài bằng chứng created_at (hist tạo lúc run bắt đầu chạy = worker gốc;
  worker hiện tại tạo đúng claimed-cuối). T7 không suy diễn nguyên nhân đổi worker.
  (Bổ sung từ #99: cả hist lẫn worker đều là root agent, parent NULL — kiểm
  trực tiếp agent.agents: 61e47c7e kind root/shutdown; 10f35c97 kind root/shutdown;
  52422882 (run 268) kind root/running.)
- **Theo dõi tiếp ở #100 (T1/T7-269):** (a) worker run 268 có đổi muộn không
  (worker_history_agent_id khi run kết thúc — hiện NULL vì run đang chạy);
  (b) 61e47c7e có phải agent đã thực hiện lượt cron 267 trong main chat không
  (đối chiếu agent_id của lượt cron — T7-268 có dữ liệu: worker 61e47c7e là root
  agent, 0 spawn, khớp mục log "cron worker, 21:36 +07" — parent đối chiếu thêm
  nếu cần); (c) nếu #100 đổi muộn nữa → chuỗi thành 12 liên tiếp (nếu #99 được đếm).

## §7. (m) — GHI NHẬN (T7 không phán; T2-268/T2-269 phán FINAL)

- **(m) #238 = 1 FINAL; (m) #239 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-266**
  (n (m) 124/148 → 126/150). T7 ghi nhận, không đếm lại.
- **(m) #240 RAW = 1 — PARENT ĐÃ QUYẾT ở (d)-266** (triple 14497/98/99, legs
  61,093/61,285/61,398 ms; #240 chết 13:50:21Z theo #60 → FINAL-eligible).
  **T2-267 phán FINAL — NHƯNG đợt 267 bị bỏ qua phần build nên T2-267 KHÔNG TỒN
  TẠI; T2-268 phán (m) #240 FINAL** (nếu chưa ai phán). T7 ghi nhận, không phán thay.
- **(m) #241: CHƯA CÓ SỐ — T2-268 phán.** #241 (btime 1796824221 = 13:50:21Z)
  chết 17:35:06Z theo #61 (btime #242 1796837706) → FINAL-eligible. T7 KHÔNG
  kiểm triple/events của #241 (ngoài phạm vi brief; T2-268 kiểm trực tiếp
  scheduler.events). Ghi nhận: run 266 timeout eid 14525 @14:36:56Z + run 267
  dispatched/succeeded eids 14526/14527 đều nằm TRONG cửa sổ sống của #241 —
  không phải triple recovery (không có requeued/reattached) nên không tạo (m)
  từ 2 event này; triple (m) #241 (nếu có) phải là requeue #61 — T2-268 kiểm.
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT 252):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL.

## §8. Boot #242 + #243 + #244 + #245 — T7 xác minh trực tiếp trên đĩa (3 reboot trong đợt)

- **Boot #242: btime 1796837706 = 17:35:06Z 09/12, boot_id
  `b062a815-f7c5-41fe-a1a7-28f72747e7d8`** (xác minh trực tiếp: /proc/sys/kernel/random/boot_id +
  /proc/stat btime lúc 17:41:49Z; `uptime -s` = 17:35:06Z — KHỚP btime;
  KHỚP brief). **#242 ĐÃ CHẾT 17:52:26Z** (reboot #62); sống 1.040 s
  (17:35:06Z → 17:52:26Z = 17m20s).
- **Boot #243: btime 1796838746 = 17:52:26Z 09/12, boot_id
  `eece0fe8-2f72-4a80-8bfe-e564ed4eb88f`** (xác minh trực tiếp lúc 17:53:48Z sau
  khi service restart — /tmp ĐÃ WIPE, waiter #1 chết theo reboot; `uptime -s` =
  17:52:26Z — KHỚP btime). **#243 ĐÃ CHẾT 18:25:14Z** (reboot #63); sống 1.968 s
  (17:52:26Z → 18:25:14Z = 32m48s).
- **Boot #244: btime 1796840714 = 18:25:14Z 09/12, boot_id
  `e2b6becf-568f-4d09-becc-7d4a8ee65a2b`** (xác minh trực tiếp lúc 18:26:30Z —
  /tmp WIPE lần 2, waiter #2 chết theo reboot; `uptime -s` = 18:25:14Z —
  KHỚP btime). **#244 ĐÃ CHẾT 18:36:22Z** (reboot #64); sống 668 s (11m08s —
  boot NGẮN NHẤT trong chuỗi #242–#245).
- **Boot #245: btime 1796841382 = 18:36:22Z 09/12, boot_id
  `b7c32f06-5bfb-4639-8caf-2b2a8c5cbb52`** (xác minh trực tiếp lúc 18:37:22Z và
  kiểm lại ~19:13Z — /tmp WIPE lần 3, waiter #3 chết theo reboot; `uptime -s` =
  18:36:22Z — KHỚP btime). **#245 CÒN SỐNG lúc T7 nộp (~19:14Z)** — KHÔNG có
  reboot #65 tới lúc nộp.
- **Reboot #61 (#241→#242, 17:35:06Z) = GHI NHẬN, KHÔNG PHÁN THẬT/KHÔNG
  (parent (b)-268 quyết; T01-268 survey).** #61 xảy ra 45 s TRƯỚC khi đợt 268 mở
  (17:35:51Z); #241 sống 13.485 s (13:50:21Z → 17:35:06Z = 3h44m45s).
  Requeue run 268 theo #61? KHÔNG — run 268 mở trên #242 với started = sched
  (1796837751) lúc đầu; started chỉ bị viết lại sau #63/#64 (xem §5).
  #61 giết: (T7 không có dữ liệu — T01-268 survey; parent quyết).
- **Reboot #62 (#242→#243, 17:52:26Z) — T7 GHI NHẬN, KHÔNG PHÁN THẬT/KHÔNG:**
  #62 giết: waiter #1 của chính T7-268 (script /tmp/waiter268.sh — chết theo
  reboot, /tmp wipe; T7 chạy lại waiter #2 trên #243 lúc 17:54:23Z) + smoke
  attempt 1 của P3 (probe log: "exit=1 17:52:14" — chết 12 s TRƯỚC btime #243;
  P3 chạy lại smoke 17:53:54Z trên #243, ghi "co DECODE-MEASURING da dat
  (smoke)") + sleep-600 của T7 (service restart ~17:53:40Z). #62 xảy ra TRONG
  S1 DECODE-268 (marker lên 17:51:56Z, reboot 17:52:26Z — 30 s sau marker lên).
  Nghịch lý thời gian: smoke chết 17:52:14Z TRƯỚC btime #243 17:52:26Z (12 s)
  — ngược chiều nghịch lý #59 (tiến trình cũ chết SAU btime mới); T7 ghi rõ
  bằng chứng, không suy diễn nguyên nhân.
- **Reboot #63 (#243→#244, 18:25:14Z) — T7 GHI NHẬN, KHÔNG PHÁN THẬT/KHÔNG:**
  #63 giết: driver-268 instance 1 (2/5 pass: long + normal-a OK; trap GO
  18:25:52Z — 38 s SAU btime #244, cùng mẫu nghịch lý #59) + waiter #2 của T7
  (chết theo reboot, /tmp wipe lần 2; T7 chạy lại waiter #3 trên #244 lúc
  18:28:08Z) + sleep-540 của T7 (service restart ~18:26:30Z). #63 xảy ra TRONG
  D1a DECODE-268 [17:57:34Z, 18:25:52Z]. Requeue run 268 lên #244 (started viết
  lại 1796840772 = btime #244 + 58 s — xem §5).
- **Reboot #64 (#244→#245, 18:36:22Z) — T7 GHI NHẬN, KHÔNG PHÁN THẬT/KHÔNG:**
  #64 giết: driver-268 instance 2 (1/5 pass: long OK; trap GO 18:36:55Z —
  33 s SAU btime #245, cùng mẫu nghịch lý #59) + waiter #3 của T7 (chết theo
  reboot, /tmp wipe lần 3; T7 chạy lại waiter #4 trên #245 lúc 18:37:45Z) +
  sleep-540 của T7 (service restart ~18:37:22Z). #64 xảy ra TRONG D1b
  DECODE-268 [18:27:55Z, 18:36:55Z]. Requeue run 268 lên #245 (started viết
  lại 1796841430 = btime #245 + 48 s — xem §5).
- **Chuỗi boot ngắn dần bất thường:** #242 sống 1.040 s → #243 sống 1.968 s →
  #244 sống 668 s (11m08s) — 3 reboot trong 64 phút, cả 3 đều rơi vào cửa
  DECODE-268 (S1/D1a/D1b). T7 chỉ ghi bằng chứng; parent/T01 phán THẬT/KHÔNG
  từng reboot + điều tra nguyên nhân nếu cần.

## §9. DECODE tự kiểm — S1/G1/D1a/D1b/D1c QUAN SÁT + 0 GHI CỦA T7 TRONG CỬA; P3/P4/T4 CHƯA NỘP NÊN CHƯA ĐỐI CHIẾU ĐƯỢC

- **Cửa DECODE-268 (theo driver-268.log + probe-268-longA-normal-smoke.log của
  P3-268 + waiter của chính T7-268 — P3-268 CHƯA công bố cửa S1/G1/D1/GO trong
  LIMITS lúc T7 nộp):**
  - S1 (smoke): marker `DECODE-MEASURING` lên trong (17:51:36Z, 17:51:56Z]
    (waiter #1 poll 20 s: CLEAR 17:51:36Z → PRESENT 17:51:56Z; marker mtime
    17:53Z sau khi P3 chạy lại smoke — xem dưới) → smoke KẾT LUẬN + exit=0
    17:57:12Z (probe log: DECODE-END rebuild #1–#4 17:56:13Z, exit=0 17:57:12Z)
    → marker xuống trong (17:57:03Z, 17:57:23Z] (waiter #2 poll: PRESENT
    17:57:03Z → CLEAR 17:57:23Z). S1 ≈ [17:51:4xZ, 17:57:1xZ] (~5–6 phút —
    DÀI HƠN S1-266 ~3 phút; P3-268 phán chính thức).
    **#62 GIỮA S1:** smoke attempt 1 chết exit=1 17:52:14Z theo #62; P3 chạy lại
    smoke 17:53:54Z trên #243 ("gate sach, load 5.37 1.53 0.53 14/479 2047" +
    "co DECODE-MEASURING da dat (smoke)") — marker mtime 17:53Z là do lần
    chạy lại này chạm lại marker; S1 KHÔNG mở lại từ đầu (marker không xuống
    rồi lên trong khoảng 17:52–17:53Z theo waiter #2 — waiter #2 chỉ bắt đầu
    poll 17:54:23Z, SAU khi smoke chạy lại; T7 ghi rõ giới hạn quan sát này).
  - G1: [~17:57:1xZ, 17:57:34Z] (~20–40 s theo waiter #2: marker XUỐNG poll
    17:57:23Z → LÊN poll 17:57:43Z; driver instance 1 bắt đầu 17:57:34Z) —
    NGẮN HƠN G1-266 (~60–70 s); P3-268 phán chính thức; T7 chỉ ghi quan sát.
  - D1a: [17:57:34Z, 18:25:52Z] — driver-268 instance 1 bắt đầu 17:57:34Z trên
    #243 (marker DAT) → long OK att1 18:02:50Z → normal-a OK att1 18:10:47Z →
    **#63 giết instance 1** → trap GO 18:25:52Z ("MARKER DECODE-MEASURING GO
    (trap, driver-268 ket thuc/bi kill)" — KHÔNG phải GO bình thường).
    D1a chỉ hoàn thành 2/5 pass.
  - D1b: [18:27:55Z, 18:36:55Z] — driver-268 instance 2 bắt đầu 18:27:55Z trên
    #244 (marker DAT; marker mtime 18:27Z) → long OK att1 18:33:19Z →
    **#64 giết instance 2** (normal-b đang chạy dở — probe normal-b log 4.093 B,
    mtime 18:25Z, KHÔNG có dòng "normal-b OK" trong driver log) → trap GO
    18:36:55Z. D1b chỉ hoàn thành 1/5 pass.
  - D1c: [18:38:03Z, 19:11:29Z] — driver-268 instance 3 bắt đầu 18:38:03Z trên
    #245 (marker DAT) → long OK att1 18:43:07Z → normal-a OK att1 18:48:47Z →
    normal-b OK att1 18:56:41Z → normal-c OK att1 19:04:35Z → normal-d OK att1
    19:11:29Z → **GO BÌNH THƯỜNG 19:11:29Z** ("MARKER DECODE-MEASURING GO
    (driver-268 ket thuc binh thuong)" + dòng trap "GO (trap, driver-268 ket
    thuc/bi kill)" cùng giây — trap chạy cả khi thoát bình thường, cùng mẫu
    266). Toàn bộ 5 pass của instance 3 đều OK att1.
    D1 đợt này CÓ 3 driver instance (2 bị reboot giết giữa chừng + 1 hoàn thành)
    — P3-268 phán D1 có tính là "DUY NHẤT sạch" như 265/266 không (266: 1 instance
    hoàn thành trên #240 sau khi instance 1 chết; 268: 2 instance chết + 1 hoàn thành).
  - Marker S1 = +15m45s sau mở đợt (17:51:4xZ vs 17:35:51Z) — TRỄ hơn mốc 10 phút
    (17:45:51Z) đúng ~6 phút (266: S1 SỚM ~30–40 s so với mốc; 268 ngược lại,
    S1 TRỄ — P3-268 giải thích nếu cần).
- **Lịch sử gate THỰC TẾ của T7-268 (6 marker đúng theo P3-265 §0 — repo-1/W1-ACTIVE,
  hidden_files/W1-ACTIVE, round268-t4/W1-ACTIVE, round268-t4/DECODE-MEASURING,
  hidden_files/DECODE-MEASURING, repo-1/DECODE-MEASURING):**
  - Gate #1 (kit v1): **CLEAR 17:42:01Z** — trước MỌI lần ghi kit (check-gate268.sh
    17:42:01Z, appendix268.py 17:45:03Z, appendix268.txt 17:45:07Z).
  - Waiter #1 (poll marker 20 s, log /tmp): marker LÊN 17:51:56Z (S1) — T7
    DỪNG ghi, chờ driver (đúng luật; bài học F-261-T7-1). **BỊ GIẾT theo reboot
    #62** (~17:52:26Z; /tmp wipe — log waiter #1 MẤT, chỉ còn bằng chứng
    poll 17:51:56Z trong output exec của T7 lúc 17:51:58Z).
  - Waiter #2 (poll 20 s, chạy lại trên #243 17:54:23Z, log /tmp): marker XUỐNG
    17:57:23Z (hết S1) → LÊN 17:57:43Z (D1a bắt đầu). **BỊ GIẾT theo reboot
    #63** (~18:25:14Z; /tmp wipe lần 2 — log waiter #2 MẤT, chỉ còn bằng chứng
    poll trong output exec của T7 lúc 18:03:35Z).
  - Waiter #3 (poll 20 s, chạy lại trên #244 18:28:08Z, log /tmp): marker LÊN
    (D1b đã mở 18:27:55Z — waiter bắt đầu SAU khi D1b mở 13 s). **BỊ GIẾT
    theo reboot #64** (~18:36:22Z; /tmp wipe lần 3 — log waiter #3 MẤT, chỉ còn
    bằng chứng poll trong output exec của T7 lúc 18:37:45Z).
  - Waiter #4 (poll 20 s, chạy lại trên #245 18:37:45Z, log /tmp): marker XUỐNG
    19:11:48Z (GO bình thường 19:11:29Z theo driver log) + NEW-GO count=4
    (2 trap-GO do reboot + 1 GO bình thường + 1 trap-GO cùng giây 19:11:29Z).
    Waiter #4 SỐNG tới lúc T7 nộp (không bị giết thêm).
  - **Gate #2: CLEAR 19:13:30Z** — trước khi viết LIMITS này (chỉ đọc DB +
    driver log sau GO, không ghi).
  - **Gate #3: CLEAR (chạy ngay trước khi tạo .done + paths — xem cuối §9).**
    **Tổng gate script: 2 lần CLEAR (17:42:01Z + 19:13:30Z) + 1 lần CLEAR nữa
    trước .done/paths + 3 waiter bị giết theo 3 reboot. 0 lần ghi nào của T7
    rơi vào cửa DECODE-268 (S1/G1/D1a/D1b/D1c).**
- **Sổ ghi của T7-268 trong đợt (mtime/birth stat trực tiếp):**
  - `hidden_files/round268-t7/check-gate268.sh` — 17:42:01Z (TRƯỚC S1).
  - `hidden_files/round268-t7/appendix268.py` — 17:45:03Z (TRƯỚC S1; md5
    `4013964606b03e34106fca664ad00e16` — KHÔNG ĐỔI qua cả 3 reboot, kiểm lại
    18:27Z + 18:37Z).
  - `hidden_files/round268-t7/appendix268.txt` — 17:45:07Z (TRƯỚC S1; md5
    `fbe405f1f30cf50bd0b41ed65d8a8320` — KHÔNG ĐỔI qua cả 3 reboot).
  - `repo-1/docs/PHASE9_ROUND268_T7_LIMITS.md` — file này (SAU GO bình thường
    19:11:29Z, gate #2 CLEAR).
  - `.done` + `paths-loop/phase9-round268-t7.txt` — tạo SAU khi LIMITS chốt,
    trong cùng exec cuối (gate #3 CLEAR trước mỗi lần tạo).
- **KẾT LUẬN TỰ KIỂM: 0 lần ghi của T7-268 rơi vào cửa DECODE-268 — F-268-T7-* = 0.**
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.
  **Đối chiếu P3/T4/P4 từng nhóm từng cửa: CHƯA CÓ DỮ LIỆU ĐỂ ĐỐI CHIẾU** —
  P3-268/P4-268/T4-268 chưa nộp LIMITS lúc T7 nộp (19:14Z — chỉ có T1/T2 đã nộp).
  T2-268 §? (chưa đọc — T7 chỉ ghi nhận sự tồn tại của T1/T2 LIMITS, không trích
  số). Đối chiếu đầy đủ thuộc T7-269/parent khi P3/P4/T4 đã công bố quét.
  W1-268: T4-268 chưa nộp LIMITS; gate #1/#2 đều CLEAR cả 2 đường W1-ACTIVE lúc
  kiểm; waiter #1–#4 KHÔNG ghi nhận lần nào W1-ACTIVE PRESENT trong suốt đợt
  (0 dòng W1 trong mọi log waiter còn đọc được — log waiter #1/#2/#3 đã mất theo
  reboot, chỉ còn bằng chứng poll marker DECODE trong output exec; T7 ghi rõ
  giới hạn này — W1 phán cuối thuộc T4/T10).
  **Caveat quan trọng:** T7 KHÔNG viết LIMITS lúc 18:27:01Z dù gate khi đó CLEAR
  (marker đã xuống sau trap-GO #63) — vì P3 khởi động lại driver instance 2
  lúc 18:27:55Z, chỉ 54 s sau lần kiểm đó. Bài học đứng: **marker xuống sau
  trap-GO do reboot KHÔNG có nghĩa cửa đã đóng — phải chờ P3 quyết/xác nhận
  không khởi động lại, hoặc chờ GO bình thường.** T7 chờ tới GO bình thường
  19:11:29Z mới viết (gate #2 CLEAR 19:13:30Z).
- **Tự kiểm appendix268.py: 46 check, 0 FAIL** (`hidden_files/round268-t7/appendix268.py` +
  `appendix268.txt` — snapshot 17:45:07Z; boot #242 lúc snapshot; md5 KHÔNG ĐỔI
  qua #62/#63/#64).
- **Kit + cờ nộp:** kit `hidden_files/round268-t7/` (check-gate268.sh + appendix268.py +
  appendix268.txt). Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND268_T7_LIMITS.md` (file này),
  (2) cùng tên + `.done` (0 B, tạo SAU khi LIMITS chốt, trong cùng exec),
  (3) `repo-1-push/paths-loop/phase9-round268-t7.txt` (NUL-delimited, trailing NUL,
  chỉ file text — LIMITS + .done).

## §10. Nguồn + provenance + F-219

- agg-266 BẢN PARENT (neo brief §14.2-266, agg 107.942 B / `85af5269`, ĐỢT SẠCH #47,
  tổng điền sẵn 41): r266 = 14/32/32/29; 204–266 = 804/3.292/3.088/3.044;
  111–266 = 1.741/5.220/4.668/4.451; 1–266 = 2.389/11.090/7.434/7.434;
  (h) CA #98 = KHÔNG TÍNH (cf-final 14 s, NHẠY, chuỗi nhạy 10 → 11; SUCCEEDED
  21 → 0 GÃY; họ CA GIỮ 57; F-218 50 → 51, chuỗi 30 → 31; (c2) GIỮ 12);
  worker đổi muộn 10 liên tiếp #89–#98; (q) parent-266 = 67; (d) (m) #238/#239
  = 1 FINAL, (m) #240 RAW = 1, n (m) 126/150; (b) #59/#60 = THẬT; (e) OUTAGE
  KHÔNG MỚI (tổng 23; gap max toàn cục mới 1.800,769 s); (q) lượt cron 267
  "ĐÃ BỎ QUA vì chốt chặn" + T7-267 phán CA #99 — **T7-268 đính chính: run 267
  TỒN TẠI (51ca0c5c, SUCCEEDED); "bỏ qua" là phần build, không phải run record
  (xem §2).**
- T7-266 LIMITS (nộp 13:09:57Z 09/12): bảng worker #89–#97 + CA #97 kiểm lại +
  CA #98 chưa phán + DECODE-266 quan sát — T7-268 kiểm lại trực tiếp KHỚP từng
  số (xem §3/§6; riêng started #98 đã viết lại lần 2 theo #60 — T7-268 ghi nhận
  ở §3).
- T1-268 LIMITS + T2-268 LIMITS: đã nộp lúc 19:13Z (T7 chỉ ghi nhận sự tồn tại,
  không trích số — CA/(m)/OUTAGE T7 đối chiếu trực tiếp muse.db).
- driver-268.log (P3-268): instance 1 bắt đầu 17:57:34Z boot eece0fe8, long +
  normal-a OK, trap GO 18:25:52Z (#63); instance 2 bắt đầu 18:27:55Z boot
  e2b6becf, long OK, trap GO 18:36:55Z (#64); instance 3 bắt đầu 18:38:03Z boot
  b7c32f06, 5/5 pass OK att1, GO bình thường + trap GO 19:11:29Z. P3-268 phán
  S1/G1/D1 chính thức + quét DECODE.
- probe-268-longA-normal-smoke.log (P3-268): DECODE-END rebuild #1–#4 17:56:13Z;
  exit=0 17:57:12Z; attempt 1 exit=1 17:52:14Z theo #62; chạy lại 17:53:54Z
  ("co DECODE-MEASURING da dat (smoke)").
- build-loop-log.md mục Đợt 267 (cron worker, 21:36 +07 09/12): chốt chặn tồn tại,
  "KHÔNG đụng vào code, KHÔNG spawn luồng, KHÔNG stage batch nào" — KHỚP run
  51ca0c5c (0 spawn, 58 s runtime). Nhật ký ngày 09/12 mục 21:36 +07 + mục bàn
  giao (q)-266: cùng nội dung — KHỚP.
- muse.db: scheduler.job_runs (run 267 51ca0c5c, đọc ~17:42Z + ~19:13Z; run 266
  b02b0c7d, đọc ~17:42Z + ~19:13Z; run 268 d06e2124, đọc ~17:42Z + ~18:27Z +
  ~18:37Z + ~19:13Z; 11 run CA #89–#99, đọc ~17:42Z); scheduler.events
  (2 event run 267 + 1 reconciled run_id NULL tại sched; 27 event cửa sổ 267
  eids 14524–14550; 0 event quanh claimed-cuối #99 [14:37:49Z, 14:37:53Z]);
  agent.agents (21 agent chuỗi #89–#99 + 61e47c7e/10f35c97/52422882: kind, parent,
  status, created_at); agent.subagent_spawns (worker 52422882: 14 spawn,
  sid 2955–2968, kiểm ~17:44Z + ~19:13Z; worker 61e47c7e: 0 spawn).
- Kiểm trực tiếp trên đĩa: /proc/sys/kernel/random/boot_id, /proc/stat btime,
  uptime -s (boot #242 lúc 17:41:49Z; #243 lúc 17:53:48Z; #244 lúc 18:26:30Z;
  #245 lúc 18:37:22Z + ~19:13Z); `date -d @epoch` cho MỌI epoch trong LIMITS này
  (finished/claimed/started/sched/btime/spawn/worker-created — xem §2/§3/§5/§6/§8);
  marker DECODE-MEASURING/W1-ACTIVE (6 đường, gate #1/#2 + waiter #1–#4 poll
  20 s); driver-268.log (grep toàn bộ 33 dòng — 4 GO line, 3 instance).
- **F-219 — GIỮ NEO (h)-262, KHÔNG cập nhật nội dung (chỉ đo mới):** F-219-T7-1 "DB chỉ giữ
  ~7 ngày lịch sử" — đo mới lượt này: scheduler.job_runs giữ **55 run**
  vcut-build-loop, sched cũ nhất 1796243751 (= 2026-12-02 20:35:51Z), mới nhất
  1796837751 → khoảng giữ **594.000 s = 6,875 ngày** (KHỚP neo ~7 ngày; KHÔNG ĐỔI
  so với T7-266 — cùng 55 run / 594.000 s, cửa sổ trượt 2 slot: cũ nhất
  1796222151 → 1796243751). Không có dữ kiện mới nào khác về F-219 trong lượt này.
  Giới hạn kiểm ghi rõ: btime/boot_id #241 trích parent (b)-266 (boot đã chết,
  T7 không tự kiểm trực tiếp được); status/finished/claimed của run 73bcb82d trở
  về trước trích T7-266 (T7-268 không query lại job_runs của các run cũ ngoài
  #97/#98/#99 — chỉ kiểm lại worker/history của chúng); spawn 2955–2968 chỉ đếm
  + kiểm min/max, không đọc tên từng spawn; gap max cửa sổ 267 T7 tính độc lập
  từ timestamp đã liệt kê (T2-268 verdict OUTAGE); 61e47c7e có phải agent thực
  hiện lượt cron 267 không — T7 có bằng chứng (root agent + 0 spawn + mục log
  "cron worker, 21:36 +07" trong runtime của run), parent đối chiếu thêm nếu cần;
  ngữ nghĩa field worker_history_agent_id — không có bảng audit, chỉ có bằng
  chứng created_at (xem §6); cửa S1/G1/D1/GO chính thức + quét DECODE của P3/P4/T4
  — P3/P4/T4 chưa công bố, T7 chỉ ghi quan sát driver log + marker log (xem §9);
  #61/#62/#63/#64 THẬT/KHÔNG — parent (b)-268 quyết; D1 có tính "DUY NHẤT sạch"
  không (3 instance, 2 chết theo reboot) — P3-268 phán; OUTAGE cửa sổ 267 —
  T2-268 phán; CA #99 có được đếm không (run guard-skip) — parent quyết (§2 caveat).
