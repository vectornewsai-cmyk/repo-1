# PHASE9 ROUND 274 — T7 LIMITS (CA #112 = RUN 274 CHƯA PHÁN — ĐANG CHẠY + CA #111 KIỂM LẠI KHỚP PARENT cf 17 s + TRIPWIRE (a) 0 + SUB-60 W274 TẠM 46/567)

Đợt 274 — đợt thứ 81 thực chạy theo hướng mới (đợt 273 đã đóng hẳn, parent §14.2-273, ĐỢT SẠCH #51).
Mở đợt: 05:35:51Z 11/12/2026 (12:35:51 +07), run 3616131d. Hạn cứng:
08:35:51Z (15:35:51 +07). Hạn nộp sớm: ~07:35:51Z (FREEZE).
Boot lúc mở đợt: #260 (btime 1796965661 = 05:07:41Z, boot_id
`f4abdf9b-baed-40e1-aa40-66cfa48b0f25`, kernel 7.0.0-56-generic — T7 xác minh
trực tiếp từ /proc/sys/kernel/random/boot_id + /proc/stat btime + uptime -s lúc
05:40:20Z — KHÔNG ĐỔI tới lúc nộp; reboot #79 #259→#260 SAU khi T10-273 đóng
05:00:50Z; #259 sống 7.275 s; /tmp WIPE #26 — theo log đóng 273, T01-274
chưa nộp lúc T7 nộp nên T7 không đối chiếu chéo WIPE đợt này).
Nguồn: muse.db đọc tươi ~05:40Z – 05:43Z 11/12/2026 (scheduler.job_runs /
scheduler.events / scheduler.terminal_signals / agent.agents /
agent.subagent_spawns) + kiểm trực tiếp trên đĩa (boot_id, btime, uptime -s,
marker, waiter log) + §14.2-273 BẢN PARENT (neo brief: CA #110/#111 parent đã
phán trực tiếp, F-218 64, (c2) 16, nhạy 24, worker đổi muộn 23, (q)
parent-273 = 79, sub-60 W273 FINAL 47/572) + T7-273 LIMITS + T1-273 LIMITS
(sub-60 W273 TẠM 46/555 + công thức chốt 47/(555+Y)) + tự kiểm
`hidden_files/round274-t7/appendix274.py` (40 check, 0 FAIL — xem §9).
Phạm vi brief T7-274: (1) CA #112 — run 274 ĐANG CHẠY nên T7 KHÔNG phán
trong file này (xem §1/§2 — cùng mẫu #111 ở đợt 273, #109 ở 272, #107 ở
271); (2) kiểm lại CA #111 khớp parent (h)-273 từng số (xem §3); (3)
phương án A cho các CA sau (xem §4); (4) tripwire backfill (a) — 1 COUNT
của claimed = finished mỗi lần đọc CA (lane backfill vẫn ĐÓNG — chỉ đếm,
không mở lại lane, không đọc backfill); (5) sub-60 W274 TẠM.
**T01-274 CHƯA NỘP LIMITS lúc T7 nộp (~05:45Z)** — T7 đối chiếu chéo
boot/reboot với T01 khi T01 công bố (T10-274/parent đối chiếu). Các lane
còn lại CHƯA nộp lúc T7 nộp — đối chiếu theo nhóm thuộc T10-274/parent
khi đã công bố. P3-274 CHƯA công bố số DECODE FINAL lúc T7 nộp — T7 chỉ
ghi cửa sổ DECODE-274 quan sát được (chưa có cửa nào mở — xem §8; P3 phán
FINAL).

## §1. Verdict — CA #112 = RUN 274 CHƯA PHÁN (ĐANG CHẠY); CA #111 KIỂM LẠI KHỚP PARENT (cf 17 s, NHẠY, KHÔNG TÍNH); TRIPWIRE (a) 0; T7 = 0 FILE TRONG CỬA DECODE

- **CA #112 — RUN 274 (3616131d) CHƯA PHÁN (RUN ĐANG CHẠY; cf-final CHƯA
  TỒN TẠI).** rid `3616131d-350d-49b2-9db0-b6fde5995f67`; sched 1796967351 =
  **05:35:51Z 11/12** (cron 12:35:51 +07 — run mở đợt 274); status
  **running**; finished NULL; claimed = started = sched (CHƯA viết lại lần
  nào); hist NULL; worker `a23cbea9-e0fb-4de6-a699-22451277a042` (parent
  agent đợt 274 — created 1796967351 = sched, kind root, status running
  lúc T7 đọc). **T7-274 KHÔNG phán CA #112 trong file này** — không có
  cf-final để đo (finished NULL), KHÔNG dùng cf-chưa-final để suy đoán
  verdict, KHÔNG bịa cf. Parent phán ở §14.2-274 khi run kết thúc (cùng mẫu
  parent phán #111 trực tiếp ở §14.2-273 vì run 273 đã xong 05:04:46Z
  trước khi parent swap; cùng mẫu T7-273/T7-272/T7-271 để CA của run đang
  chạy cho parent). Số CA **#112 theo đếm cơ học** — query sched >
  1796956551 trả ĐÚNG 2 hàng (273, 274), không có run trung gian (xem §4);
  brief đợt này giao đúng số run (khác (q)-272 sai ở đợt 273 — không có
  F đánh số mới).
- **CA #111 — RUN 273 (99c0263c) T7-274 KIỂM LẠI KHỚP PARENT (h)-273 TỪNG
  SỐ, KHÔNG PHÁN LẠI.** SUCCEEDED, cf-final **17 s** < 60 → KHÔNG TÍNH;
  cf không-viết-lại 8.935 s ≥ 60 → NHẠY; (c2) cf 17 ∉ [5,9] → (c2) GIỮ 16;
  worker đổi muộn → chuỗi 21 → 23 KHỚP parent; **F-218 case #64 = run 273**
  (0 event ±2 s quanh claimed-cuối — T7 kiểm trực tiếp, xem §3) → F-218
  62 → 64 KHỚP parent. Xem §3.
- **Chuỗi sau khi parent phán #110 + #111 (T7-274 kiểm lại số học):**
  nhạy **22 → 24** (#110 → 23, #111 → 24); SUCCEEDED **5 → 7** theo số
  học (cả #110 và #111 đều SUCCEEDED — parent (h)-273 không nêu riêng
  chuỗi này; T7 ghi số học để parent xác nhận, xem §5); F-218 **62 → 64**;
  (c2) **15 → 16** (#110 cf 9 ∈ [5,9]; #111 cf 17 không cộng); worker đổi
  muộn **21 → 23**; họ CA **GIỮ 57** (đóng băng).
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #2 (T7 đếm độc lập):
  `claimed = finished` = 0 hàng toàn bảng job vcut-build-loop** (xem §9).
  Lane backfill vẫn ĐÓNG — T7 không đọc trio, không đếm phantom.
- **SUB-60 W274 (TẠM) = 46 run / tổng cf 567** — W273 FINAL 47/572 −
  94cbe5fa (cf 5, ĐÃ BỊ PRUNE) = 46/567; run 274 đang chạy, chưa vào danh
  sách. Công thức chốt: khi run 274 xong với cf-final Y, W274 =
  47/(567+Y) trừ prune thêm nếu có. Xem §9.
- **RUN 274 ĐANG CHẠY lúc T7 nộp** (claimed = sched 1796967351 KHÔNG ĐỔI;
  started = sched, chưa viết lại lần nào; terminal signal CHƯA CÓ).
  **Spawn đợt 274 = 14** (sid 3047–3060; kiểm ~05:42Z — sid 3046 thuộc
  agent khác, cùng mẫu sid 3031 ở đợt 273). T7-274 = một trong 14 spawn
  (T7 chỉ đếm + kiểm min/max, không đọc tên từng spawn). Caveat: spawn sau
  ~05:43Z (nếu có) thuộc T10/parent kiểm.
- **DECODE tự kiểm: T7 = 0 file trong mọi cửa DECODE quan sát được** (chưa
  có cửa DECODE-274 nào mở tới lúc T7 nộp — xem §8). **W1-274: 0 cửa tới
  lúc T7 nộp** (T4 phán FINAL). **F-274-T7-* = 0 tự báo đợt này.**
- **REBOOT #79 — T7 GHI NHẬN, KHÔNG PHÁN THẬT/KHÔNG (parent quyết; T01-274
  survey).** #79: #259→#260, btime #260 1796965661 = 05:07:41Z, boot_id
  `f4abdf9b-baed-40e1-aa40-66cfa48b0f25`, #259 sống 7.275 s
  (03:06:26Z → 05:07:41Z — btime #259 theo log đóng 273; T01-274 xác nhận
  chính xác khi nộp). #79 xảy ra 28 phút 10 giây SAU khi T10-273 đóng
  (05:00:50Z) và TRƯỚC khi đợt 274 mở (05:35:51Z). **#260 CÒN SỐNG lúc T7
  nộp (~05:45Z)** — KHÔNG có reboot #80 tới lúc nộp.

## §2. Run 274 (3616131d) — ĐANG CHẠY; CA #112 CHƯA PHÁN

- Run 3616131d: rid `3616131d-350d-49b2-9db0-b6fde5995f67`; sched 1796967351 =
  **05:35:51Z 11/12** (cron 12:35:51 +07 — run mở đợt 274; sched này đúng
  như brief giao, không đoán số run); status **running**; attempt 1;
  `worker_execution_timed_out` false; worker
  `a23cbea9-e0fb-4de6-a699-22451277a042` (parent agent đợt 274 — created
  1796967351 = sched, kind root, status running lúc T7 đọc);
  worker_history_agent_id NULL (run đang chạy — mẫu các đợt trước);
  error_text NULL; result_summary NULL.
  (Đọc trực tiếp scheduler.job_runs ~05:40Z — KHÔNG ĐỔI qua lần đọc kiểm
  lại của appendix ~05:44Z.)
- claimed = 1796967351 = sched (KHÔNG ĐỔI qua mọi lần đọc).
  started_at_utc = sched (dispatch ĐÚNG GIỜ, chưa viết lại lần nào — chưa có
  reboot nào trong đợt).
  finished_at_utc NULL; terminal signal CHƯA CÓ (COUNT = 0).
- Events cho run 274 tới lúc nộp (1 event, T7 đọc trực tiếp):
  dispatched eid 14897 @05:35:51.207Z (detail "scheduled") = sched +0,207 s.
- **CA của run 274 — CHƯA PHÁN** (run đang chạy lúc T7 nộp; run chỉ kết thúc
  khi parent đóng đợt 274 — cùng mẫu CA #111 ở đợt 273, CA #109 ở đợt 272,
  CA #107 ở đợt 271, CA #105 ở đợt 270, CA #103 ở đợt 269, CA #100 ở đợt
  268, CA #98 ở đợt 266). Số CA của nó (**#112 theo đếm cơ học** — xem §4;
  brief đợt này giao đúng, không sai đánh số như (q)-272) thuộc parent
  quyết ở §14.2-274. T7-274 KHÔNG phán thay. **KHÔNG dùng cf-chưa-final để
  suy đoán verdict. KHÔNG bịa cf.**
- **Spawn: worker a23cbea9 spawn 14 lần** (sid 3047–3060; kiểm ~05:42Z —
  min 3047, max 3060; sid 3046 thuộc agent khác `e033d2dd-59b9-46f1-
  ac13-c851d51657ac`, child `feab3b60-ac36-48a1-bc3e-b36cb1a769db` — cùng
  agent với sid 3031 ở đợt 273 và cùng mẫu sid 3016 ở đợt 272).
  Đợt 273: 14; đợt 272: 14; đợt 271: 14; đợt 270: 14; đợt 269: 14; đợt 268:
  14; đợt 267: 0 (guard-skip). Caveat: spawn sau ~05:43Z (nếu có) thuộc
  T10/parent kiểm.
- **Kết cục run cron 274 khi nó kết thúc: CHƯA BIẾT lúc T7 nộp** (run đang
  chạy). T7-275/parent phán CA của run 274 (#112) khi run kết thúc (nếu
  parent chưa phán trong §14.2-274).

## §3. CA #111 — T7-274 KIỂM LẠI KHỚP PARENT (h)-273, KHÔNG PHÁN LẠI

- Run 99c0263c (#111): rid `99c0263c-03cc-484f-8525-c555abbd4f3b`; sched
  1796956551 = 02:35:51Z 11/12; status **succeeded**; attempt 1;
  `worker_execution_timed_out` false; error_text NULL.
  finished 1796965486 = **05:04:46Z**; claimed-cuối 1796965469 =
  **05:04:29Z**; **cf-final = 17 s** < 60 → KHÔNG TÍNH — KHỚP parent
  (h)-273 từng số. cf không-viết-lại = 1796965486 − 1796956551 =
  **8.935 s** ≥ 60 → TÍNH — NHẠY — KHỚP parent (h)-273.
  **(c2):** cf 17 s — NGOÀI khoảng [5,9] → KHÔNG phải trường hợp (c2);
  (c2) GIỮ 16 — KHỚP parent (h)-273 (chỉ #110 cf 9 s cộng).
  started_at_utc nay là **1796958433 = 03:07:13Z** — khớp requeue #78 lên
  #259 (btime #259 03:06:26Z theo log đóng 273; triple eids 14862/63/64
  @03:07:13.512/599/640Z — legs 47,512/47,599/47,640 ms sau btime #259;
  xem §6). Runtime sau requeue = finished − started = **7.053 s**.
  (Row job_runs đọc trực tiếp đợt này ~05:40Z; T7-273 chỉ thấy tới started
  = sched lúc run đang chạy.)
  worker `5b7feb7d-0a88-45d7-a25b-041be800e601` (created 1796965469 =
  claimed-cuối — T7-274 kiểm trực tiếp lần đầu); hist
  `681d8ed9-7450-4d6a-9ce4-c4ee82d776fa` (created 1796956551 = sched — T7-274
  kiểm trực tiếp lần đầu; chính là worker gốc lúc run 273 đang chạy mà
  T7-273 đã ghi) — KHỚP parent (h)-273 (worker đổi muộn #111). Cả hai kind
  root, parent NULL, status shutdown (kiểm trực tiếp agent.agents).
  Worker 5b7feb7d spawn **0** lần (agent.subagent_spawns COUNT = 0 theo
  parent_agent_id — cùng mẫu worker 7849a881 của #110: skip-report worker,
  0 spawn).
  Events cho run 273 (5 event, T7 đọc trực tiếp): dispatched eid 14849
  @02:35:51.031Z (detail "scheduled") = sched +0,031 s; requeued_after_
  restart eid 14862 @03:07:13.512Z (detail "daemon startup recovery");
  dispatched eid 14863 @03:07:13.599Z (detail "scheduled");
  reattached_after_restart eid 14864 @03:07:13.640Z (detail "execute turn
  already complete (model-output evidence)"); succeeded eid 14886
  @05:04:46.164Z (detail rỗng) = finished +0,164 s. Tổng 5 event — 1
  requeue duy nhất (#78), 0 requeue thêm.
  Terminal signal run 273: created_at_utc 1796965486 = finished đúng từng
  giây; producer = worker 5b7feb7d (worker mới, không phải worker gốc).
  **0 event ±2 s quanh claimed-final run 273** (query scheduler.events
  trong [05:04:27Z, 05:04:31Z] trả 0 hàng — T7-274 kiểm trực tiếp, KHỚP
  parent (h)-273) → điều kiện "viết-lại-không-event" của F-218 THỎA đối
  với run 273 — **case #64 = run 273; F-218 62 → 64 KHỚP parent**.
  Event gần nhất TRƯỚC claimed-cuối: reattached eid 14864 @03:07:13.640Z
  (−7.035,36 s so với claimed-cuối); event gần nhất SAU: succeeded eid
  14886 @05:04:46.164Z (+17,164 s so với claimed-cuối; = finished +0,164 s)
  — event terminal CỦA CHÍNH RUN ĐÓ (khẳng định finished đã claim, không
  mâu thuẫn với nó — bài học (p)(25)-270; nó nằm NGOÀI cửa ±2 s nên không
  ảnh hưởng kết luận 0-event trong cửa).
  result_summary (T7 đọc trực tiếp toàn văn): T10-273 đóng đợt 273 lúc
  12:02 +07 (trước hạn cứng 12:35:51 +07); 13/13 lane nộp đủ 3 cờ;
  aggregate 67.122 B / md5 `3b8e52ca` / 155 dòng, §14.2 TRỐNG THẬT; r273 =
  14/31/31/29; 204–273 = 889/3.507/3.265/3.218; push #12 gộp 127 batch /
  313 entry / 275 distinct / 264 file mới; arm O bác, H1 vẫn mở;
  object-fit fix ĐÃ VERIFY B + O8; tone ĐẠT, (A) phục hồi 0→1; T10 đề xuất
  ĐỢT SẠCH #51 — parent quyết FINAL ở §14.2-273. KHỚP log đóng 273 từng
  số (T7 không trích lại toàn văn ở đây vì dài — đã đọc trực tiếp qua DB).

## §4. Đánh số CA — #112 = RUN ĐẦU TIÊN SAU RUN 273 (CƠ HỌC, PHƯƠNG ÁN A ĐÃ CHỌN); KHÔNG CÓ RUN TRUNG GIAN ĐỢT NÀY

- **Sự kiện:** theo sched, thứ tự các run vcut-build-loop sau run 273 là:
  run 274 3616131d (sched 1796967351, ĐANG CHẠY) — và chỉ có nó. Query
  `job_runs WHERE job_id = 'vcut-build-loop' AND sched > 1796956551
  ORDER BY sched` trả ĐÚNG 2 hàng vcut (~05:40Z): run 273 + run 274 —
  không còn run trung gian nào khác.
  (q)-273 của parent giao "T7-274 phán CA #112 (run 274)" — gán này ĐÚNG
  (khác (q)-272 giao sai #110 ở đợt 273 — xem F-273-T7-1; đợt này không
  có run trung gian như 1c04f90e/02af67d7/8b061543 nên không phát sinh
  mâu thuẫn đánh số; T7 xác minh trực tiếp từ DB thay vì tin brief).
- **Tiền lệ:** đếm cơ học theo sched — mọi run cron của job vcut-build-loop
  theo sched đều là case CA (kể cả run TIMEOUT #98/#100 và run guard-skip
  #99); phương án A parent đã CHỌN ở (h)-269 (cho #101/#102), (h)-270 (cho
  #104/#105), (h)-271 (cho #106/#107), (h)-272 (cho #108/#109) và (h)-273
  (cho #110/#111 — parent phán cả hai trực tiếp).
- **Bảng hệ quả (để parent chọn một dòng — thực tế chỉ còn phương án A vì
  parent đã chọn và đã phán #106–#111 theo đúng cách này):**

  | | Phương án A (cơ học — đã chọn) |
  |---|---|
  | #112 | run 274 — CHƯA PHÁN (đang chạy) |
  | Chuỗi nhạy | 24 (sau #111; #112 chưa cộng) |
  | Chuỗi SUCCEEDED | 7 (sau #111, theo số học §5; #112 chưa cộng) |
  | F-218 | 64 (sau #111; #112 chưa cộng) |
  | (c2) | 16 (sau #111; #112 chưa cộng) |
  | Họ CA | GIỮ **57** (đóng băng) |
  | Worker đổi muộn (theo số CA) | 23 (sau #111; #112 chưa cộng) |

  Sub-60 W274 TẠM vẫn là **46/567** (định nghĩa sub-60 không phụ thuộc số
  CA — xem §9; run 274 chưa xong nên chưa vào danh sách).
- **CAVEAT HỌ CA — GIỮ ĐÓNG BĂNG 57:** họ GIỮ 57 = 32S/17T/8F theo tiền lệ
  đóng băng (h)-263…(h)-273. T7 KHÔNG tự mở băng. Run 273 là SUCCEEDED nên
  không phát sinh mâu thuẫn số học kiểu #104 (case FAILED đầu tiên sau đóng
  băng — xem (h)-270); nếu parent mở băng thì họ thành 59 = 34S/17T/8F
  (cả #110 và #111 đều SUCCEEDED) — parent quyết, T7 không suy diễn thêm.

## §5. Worker đổi muộn — CHUỖI 23 LẦN LIÊN TIẾP #89–#111 (PARENT ĐÃ PHÁN) + RUN 274 THEO DÕI

- **Phương pháp (theo brief + bài học đợt 264/265/268/269/270/271/272/273):**
  kiểm trực tiếp `worker_history_agent_id` + `worker_agent_id` của run
  trong chuỗi từ muse.db (scheduler.job_runs) + `created_at` của worker hiện
  tại lẫn worker-history từ agent.agents. Không suy diễn ngoài dữ liệu này.
  Không tin trích dẫn — kể cả trích dẫn của chính T7-273.
- **Bảng kiểm (T7-274 kiểm trực tiếp — #111 + run 274 đầy đủ; #89–#110
  lấy lại từ T7-273 §6 đã kiểm trực tiếp đợt trước, parent đã phán —
  T7-274 không đọc lại từng agent #89–#110 trong đợt này, ghi rõ giới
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
  | #111 | 99c0263c (273) | 681d8ed9 (sched) | 5b7feb7d (claimed) | 1796965469 | 17 s |
  | (?) | 3616131d (274) | NULL (đang chạy) | a23cbea9 (sched) | = sched | — |

  Đầy đủ: hist NON-NULL cả 23 run #89–#111 đã kết thúc; worker hiện tại ≠
  hist cả 23 run; worker hiện tại created ĐÚNG bằng claimed-cuối cả 23 run
  (từng giây); hist created ĐÚNG bằng sched 21/23 run (ngoại lệ #90:
  sched+1 s — lệch 1 s, ghi nhận từ T7-265; #99: hist created = started =
  sched+65 s — GIẢI THÍCH ĐƯỢC bằng dispatch trễ 65 s; 25ea70fc: hist
  created = started+1 s = sched+84 s — GIẢI THÍCH ĐƯỢC bằng dispatch trễ
  84 s). cf cả 23 run đã kết thúc đều < 60 s
  (50/47/15/23/12/18/14/12/6/14/3/13/13/11/8/9/13/12/14/9/11/9/17 — KHỚP
  parent (h) từng đợt + §3) → cả 23 đều KHÔNG TÍNH (nếu run trung gian được
  đếm). #111: T7 kiểm trực tiếp lần đầu (worker 5b7feb7d created
  1796965469 = claimed; hist 681d8ed9 created 1796956551 = sched).
- **Kết luận — CHUỖI ĐỔI MUỘN 23 LẦN LIÊN TIẾP #89–#111 (parent đã phán).**
  Worker đổi muộn (worker hiện tại tạo đúng claimed-cuối, khác worker gốc)
  xảy ra ở CẢ 23 run liên tiếp theo sched. Đây là mẫu hệ thống (mọi run
  cron đều được claim cuối bởi một agent mới), không phải chuỗi ngẫu nhiên
  đứt/gãy từng đợt. Cách tính chuỗi (23 hay 24) phụ thuộc worker run 274
  khi kết thúc — parent quyết.
- **Chuỗi SUCCEEDED — SỐ HỌC CỦA T7, PARENT XÁC NHẬN:** (h)-272 parent nêu
  SUCCEEDED 3 → 4 (#108), 4 → 5 (#109). T7-273 đề xuất 5 → 6 (#110).
  #111 cũng SUCCEEDED (xem §3) → **5 → 7** theo số học. Parent (h)-273
  KHÔNG nêu riêng chuỗi SUCCEEDED trong log đóng (chỉ nêu nhạy 22→24,
  worker 21→23, F-218 62→64, (c2) 15→16) — T7 ghi số học ở đây để parent
  xác nhận ở §14.2-274, KHÔNG tự coi là đã phán.
- **TƯƠNG QUAN CŨ ĐÃ CHẾT HẲN (T7 xác nhận bằng số đo trực tiếp của mình):**
  nay có **TÁM run không-requeue mà hist vẫn NON-NULL** với hist không
  phải worker của bất kỳ run nào: run 267 (#99) + 25ea70fc + 9ea808fb +
  3f94e90c + 8b061543 + 02af67d7 + 1c04f90e + **99c0263c KHÔNG thuộc nhóm
  này (run 273 CÓ requeue #78 — xem §3; nhóm tám là 7 run trên + run
  272 #109? — T7 đính chính: 7 run không-requeue đã liệt kê ở T7-273 §6
  vẫn đúng; run 273 có requeue nên không cộng vào nhóm này)**. Tương quan
  "hist NON-NULL ↔ từng bị requeue" ở T1-265 §4 không còn dùng được để suy
  diễn — parent (h)-268…(h)-273 đã ghi nhận cách diễn giải mới; T7 chỉ bổ
  sung bằng chứng (run 273: hist 681d8ed9 NON-NULL sau khi kết thúc dù lúc
  đang chạy hist NULL — cùng mẫu các run trước).
- **QUAN SÁT MỚI — hist NULL dù run chưa requeue lần nào (run 274):** run
  274 chưa requeue (started = sched, 1 event dispatched) và hist VẪN NULL
  lúc đang chạy (đọc ~05:40Z). Cùng mẫu run 269/270/271/272/273 lúc T7 đọc
  (hist NULL khi đang chạy, NON-NULL sau khi kết thúc). Gợi ý hist được
  điền lúc run KẾT THÚC, không phải lúc requeue — T7 chỉ ghi quan sát,
  KHÔNG kết luận cơ chế.
- **GIỚI HẠN (ghi rõ theo brief các đợt trước):** không có bảng audit nên T7
  KHÔNG xác định được thời điểm/ngữ nghĩa chính xác của field
  `worker_history_agent_id` ngoài bằng chứng created_at (hist tạo lúc run
  bắt đầu chạy = worker gốc; worker hiện tại tạo đúng claimed-cuối). T7
  không suy diễn nguyên nhân đổi worker. (Bổ sung từ #99 + 7 run trung gian
  + #111: cả hist lẫn worker đều là root agent, parent NULL — kiểm trực
  tiếp agent.agents: 5b7feb7d/681d8ed9 kind root, status shutdown; worker
  run 274 a23cbea9 kind root, status running.)
- **Theo dõi tiếp ở run 274 (T7-275):** (a) worker run 274 có đổi muộn không
  (worker_history_agent_id khi run kết thúc — hiện NULL vì run đang chạy);
  (b) nếu run 274 đổi muộn nữa → chuỗi thành 24.

## §6. (m) — GHI NHẬN (T7 không phán; T2-274 phán FINAL)

- **(m) #259 — CHƯA PHÁN, T2-274 PHÁN FINAL (T7 chỉ đo, không phán — theo
  giao (q)-273):** run 273 SỐNG QUA reboot #78 và requeue lên #259 —
  triple eids 14862/63/64 @03:07:13.512/599/640Z (requeued_after_restart +
  dispatched + reattached_after_restart; legs 47,512/47,599/47,640 ms sau
  btime #259 03:06:26Z — btime #259 theo log đóng 273, T01-274 xác nhận
  chính xác khi nộp; T7-274 đo trực tiếp triple từ DB). Theo luật triple
  thì #259 là ứng viên = 1 (cùng mẫu #250/#252/#254/#256/#257). #259 ĐÃ
  CHẾT 05:07:41Z theo #79 → FINAL-eligible. T2-274 phán FINAL.
- **(m) #260 — CHƯA FINAL-eligible:** #260 CÒN SỐNG lúc T7 nộp; run 274
  dispatched tươi trên #260 @05:35:51.207Z (eid 14897), không requeue lên
  #260 tới lúc nộp. T2-275 phán khi #260 chết.
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT 252):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL.

## §7. Boot #260 + #259 — T7 xác minh trực tiếp trên đĩa (0 reboot trong đợt tới lúc nộp)

- **Boot #260: btime 1796965661 = 05:07:41Z 11/12, boot_id
  `f4abdf9b-baed-40e1-aa40-66cfa48b0f25`, kernel 7.0.0-56-generic** (xác minh
  trực tiếp: /proc/sys/kernel/random/boot_id + /proc/stat btime + `uptime -s`
  = 05:07:41Z lúc 05:40:20Z; kiểm lại lúc nộp (~05:45Z) — KHÔNG ĐỔI;
  KHỚP brief; KHỚP log đóng 273 (p)(21)-273).
  **#260 CÒN SỐNG lúc T7 nộp (~05:45Z)** — KHÔNG có reboot #80 tới lúc nộp.
- **Boot #259: btime 03:06:26Z 11/12 (theo log đóng 273; T01-274 xác nhận
  chính xác khi nộp), boot_id `efb47299…` (theo (p)(21)-273).** **#259 ĐÃ
  CHẾT 05:07:41Z** (reboot #79); sống 7.275 s (03:06:26Z → 05:07:41Z =
  2h01m15s). Kernel #259 7.0.0-56-generic (theo hồ sơ các đợt trước;
  T01-274 xác nhận).
- **Reboot #79 (#259→#260, 05:07:41Z) — T7 GHI NHẬN, KHÔNG PHÁN THẬT/KHÔNG:**
  #79 xảy ra 28 phút 10 giây SAU khi T10-273 đóng (05:00:50Z) và 28 phút
  10 giây TRƯỚC khi đợt 274 mở (05:35:51Z). /tmp WIPE #26 (theo log đóng
  273 — T01-274 chưa nộp nên T7 không đối chiếu chéo WIPE đợt này).
  Không có reboot nào khác trong đợt tới lúc T7 nộp.
- **Chuỗi boot ngắn (tính lại từ btime đã công bố):** #248 sống 1.017 s →
  #249 sống 7.233 s → #250 sống 12.944 s → #251 sống 7.291 s → #252 sống
  14.514 s → #253 sống 7.328 s → #254 sống 14.474 s → #255 sống 1.835 s →
  #256 sống 7.242 s → #257 sống 12.448 s → #258 sống 1.953 s → **#259
  sống 7.275 s**. (#258/#259 tính từ btime của T01-273 §1 + log đóng 273;
  #248–#257 lấy lại từ T7-273 §8, parent đã phán.) T7 chỉ ghi bằng chứng;
  parent/T01 phán THẬT/KHÔNG từng reboot + điều tra nguyên nhân nếu cần.

## §8. DECODE tự kiểm — CHƯA CÓ CỬA NÀO MỞ TỚI LÚC NỘP; T7 = 0 GHI TRONG CỬA DECODE; W1 = 0 CỬA

- **Cửa DECODE-274: CHƯA MỞ tới lúc T7 nộp (~05:45Z).** Không có marker
  DECODE-MEASURING nào trên đĩa ở mọi lần gate check (xem dưới). **T7 = 0
  file trong cửa DECODE-274** (chưa có cửa — không thể có ghi trong cửa).
  P3-274 CHƯA công bố LIMITS lúc T7 nộp; cửa S1/G1/D1 (nếu có, sau khi T7
  nộp) thuộc T10/parent theo dõi; P3 phán DECODE FINAL. T7 KHÔNG suy đoán
  giờ mở/đóng của cửa sau khi nộp.
- **Lịch sử gate THỰC TẾ của T7-274 (3 lần kiểm script đầy đủ 8 đường dẫn
  theo P3-265 §0 + round274-p3/W1-ACTIVE bổ sung — repo-1/DECODE-MEASURING,
  repo-1/W1-ACTIVE, hidden_files/DECODE-MEASURING,
  hidden_files/W1-ACTIVE, round274-t4/DECODE-MEASURING,
  round274-t4/W1-ACTIVE, round274-p3/DECODE-MEASURING,
  round274-p3/W1-ACTIVE):**
  - Gate #1 (kiểm chính xác 8 đường dẫn, 05:40:20Z): **CLEAR** — cả 8 marker
    đều absent. Sau gate này T7 mới ghi file kit đầu tiên (thư mục
    round274-t7, ~05:43Z — ĐÚNG thứ tự chuẩn, khác T7-273 gate #1).
  - Gate #2 (kiểm chính xác 8 đường dẫn, 05:44:31Z): **CLEAR** — trước khi
    chạy appendix274.py (40 check, 0 FAIL) + khởi động waiter.
  - Waiter (poll marker 20 s, log `hidden_files/round274-t7/waiter274.log`,
    pid 48353, chạy từ ~05:44:57Z): tới lúc T7 nộp, **0 dòng PRESENT** (chưa
    có marker nào lên — T7 kiểm trực tiếp trước khi nộp). Các dòng PRESENT
    (nếu có sau này) là append của monitor daemon — caveat daemon-append
    0 F theo tiền lệ poller-log 271/272.
  - Gate #3 (gate script đầy đủ, 05:44:57Z): **CLEAR** — NGAY TRƯỚC khi phát
    lệnh viết LIMITS bản đầu (theo đúng bài học F-273-T7-2: kiểm gate NGAY
    TRƯỚC khi ghi LIMITS lần đầu; T7-273 chỉ kiểm gate trước lệnh ghi 4
    phút rồi cửa W1-1 mở giữa lúc ghi).
  - **Tổng gate script: 3 lần kiểm (3 CLEAR + 0 BLOCKED) + 1 waiter (đang
    chạy lúc nộp). 0 lần ghi công việc nào của T7-274 rơi vào cửa DECODE
    hay cửa W1 — vì chưa có cửa nào mở tới lúc nộp.**
- **Sổ ghi của T7-274 trong đợt (mtime/birth stat trực tiếp):**
  - `hidden_files/round274-t7/` (thư mục kit) — tạo ~05:43Z (SAU gate #1
    CLEAR; đúng thứ tự chuẩn).
  - `hidden_files/round274-t7/check-gate274.sh` — ~05:43Z (SAU gate #1
    CLEAR).
  - `hidden_files/round274-t7/appendix274.py` — ~05:43Z (SAU gate #1
    CLEAR).
  - `hidden_files/round274-t7/waiter274.sh` — ~05:43Z (SAU gate #1
    CLEAR).
  - `hidden_files/round274-t7/waiter274.log` — CHƯA TỒN TẠI trên đĩa (waiter
    pid 48353 chỉ append khi có marker PRESENT; 0 dòng PRESENT tới lúc nộp
    nên chưa có lần append nào — T7 kiểm trực tiếp `ls` kit lúc ~05:49Z).
  - `repo-1/docs/PHASE9_ROUND274_T7_LIMITS.md` — file này: bản đầu mtime
    ~05:45Z (SAU gate #3 CLEAR 05:44:57Z; chưa có cửa nào mở tới lúc nộp).
  - `.done` + `paths-loop/phase9-round274-t7.txt` — tạo SAU lần sửa LIMITS
    cuối, trong cùng exec cuối (gate CLEAR trước mỗi lần tạo — xem cuối §8;
    mtime xác minh ở báo cáo cuối).
- **KẾT LUẬN TỰ KIỂM: 0 lần ghi công việc của T7-274 rơi vào cửa DECODE-274
  hay cửa W1-274 — F-274-T7-* = 0.** T7 KHÔNG tự ghi chuỗi 0-vi-phạm
  DECODE/W1 — parent phán.
- **W1-274: 0 CỬA tới lúc T7 nộp** (không marker W1-ACTIVE nào lên ở mọi
  lần gate check + waiter 0 dòng PRESENT). Nếu T4 mở cửa W1 sau khi T7 nộp
  (trước hạn cứng 08:35:51Z) thì thuộc T10-274/parent theo dõi. T7 nộp khi
  không còn marker nào lúc nộp.
- **Tự kiểm appendix274.py: 40 check, 0 FAIL** (`hidden_files/round274-t7/
  appendix274.py` — snapshot 05:43Z; boot #260 lúc snapshot; file KHÔNG
  sửa sau khi chạy).
- **Kit + cờ nộp:** kit `hidden_files/round274-t7/` (check-gate274.sh +
  appendix274.py + waiter274.sh + waiter274.log). Nộp 3 cờ: (1)
  `repo-1/docs/PHASE9_ROUND274_T7_LIMITS.md` (file này), (2) cùng tên +
  `.md.done` (0 B, tạo SAU khi LIMITS chốt, trong cùng exec — KIỂM TÊN 2
  LẦN theo bài học P3-270 sai tên), (3)
  `repo-1-push/paths-loop/phase9-round274-t7.txt` (NUL-delimited, trailing
  NUL, chỉ file text — LIMITS + .done).

## §9. Backfill tripwire (a) + sub-60 — LẦN ĐẾM #2 SAU KHI LANE ĐÓNG (T7 đếm độc lập; T1-274 CHƯA NỘP)

- **Tripwire (a) — LẦN ĐẾM #2 (T7 đếm ~05:41Z 11/12/2026, muse.db trực tiếp):
  `claimed = finished` = 0 hàng toàn bảng job vcut-build-loop.** Lane
  backfill vẫn ĐÓNG theo (h)-272 (parent chấp nhận đề xuất T1 sau đọc #20:
  trio 0/3, xác nhận lần thứ 2 liên tiếp; revert không còn kiểm chứng được
  trên bất kỳ run trio nào; phantom GIỮ 3 chỉ còn là xu hướng). T7 KHÔNG
  đọc lại trio (brief cấm), KHÔNG gán số F mới cho lane backfill (T1 sở
  hữu); T7 chỉ xác nhận độc lập tripwire (a) = 0. **T1-274 CHƯA NỘP LIMITS
  lúc T7 nộp** — T10-274/parent đối chiếu tripwire #2 của T7 với T1-274 khi
  T1-274 công bố (nếu T1 đọc khác, chênh lệch giải thích bằng thời điểm đọc
  so với thời điểm prune — cùng mẫu §9 đợt 273).
- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60 thuộc T7): 46 run /
  tổng cf 567 (W274 TẠM).** Cộng tay kiểm lại bằng python3 trên 46 số
  hạng = **567** — KHỚP query (T7 query trực tiếp ~05:41Z, 46 hàng; SUM
  query trực tiếp trong muse.db cũng ra **46 / 567** — xác nhận độc lập,
  không phụ thuộc chép tay; appendix274.py assert lại tổng).
  Danh sách sub-60 đầy đủ (46 run, theo sched): W273 FINAL của parent
  (47/572) − run tại sched 1796351751 (94cbe5fa, cf 5 — xem dưới).
  Thành phần: **41 succeeded + 4 timeout** (c1d8e8b8/8bdc2bf4/b02b0c7d/
  d06e2124, cf 18/17/14/13) **+ 1 failed** (3f94e90c cf 9) — T7 tính từ
  breakdown của T1-273 (41+4+1 = 46 sau khi trừ 94cbe5fa SUCCEEDED).
  Run cũ nhất còn lại 70303ecd (sched 1796362551, cf 5).
  **ĐÍNH CHÍNH CẦN GHI RÕ — W274 TẠM 46/567 = W273 FINAL 47/572 TRỪ ĐÚNG
  1 RUN BỊ PRUNE:** số đếm thô giảm vì run bị prune có cf 5. Chứng minh
  bằng hai phương trình độc lập: W273 FINAL 47/572 (parent (h)-273) −
  run bị prune = 46/567 → đúng 1 run sub-60 đã rời bảng, cf của nó =
  572 − 567 = 5 s (phương trình tổng) và = 47 − 46 = 1 run (phương trình
  đếm). Run rời bảng duy nhất có thể là run tại sched 1796351751 (oldest
  sched trượt 1796351751 → 1796362551; UNIQUE(job_id, sched) nên mỗi slot
  tối đa 1 run; T1-273 §3 ghi run cũ nhất còn lại lúc đó là 94cbe5fa,
  cf 5 — KHỚP đúng 5 s suy ra). **94cbe5fa ĐÃ BỊ PRUNE — T7 kiểm trực tiếp:
  query job_runs theo run_id = 0 hàng lúc ~05:42Z.** Tổng hàng job
  vcut-build-loop GIỮ 56 (oldest sched 1796362551, newest 1796967351 =
  run 274 — cửa sổ trượt: +1 run mới (274) −1 run bị prune (94cbe5fa)).
  **cf = 5 s của run bị prune là ĐO TRỰC TIẾP từ danh sách sub-60 của
  T1-273 (không phải suy ra như cf 8 s của d7b65d91 ở đợt 273).**
  Nếu T1-274 đọc khác (ví dụ T1 đếm W274 = 47/572 vì đọc trước khi prune
  xảy ra), chênh lệch giải thích bằng thời điểm đọc so với thời điểm prune
  — T10/parent đối chiếu.
  Query sub-60 KHÔNG lọc status (định nghĩa đứng từ T1-262 §3).
- **W274 CHƯA CHỐT:** run 274 (3616131d, sched 1796967351) đang chạy
  (started = claimed = sched, finished NULL, status running — xem §2).
  Khi run 274 xong với cf-final Y, **W274 = 47/(567+Y) trừ prune thêm
  nếu có** — parent cộng Y lúc đóng (cùng mẫu parent cộng run 273 cf 17
  vào W273 ở (h)-273; T1-273 §3 cùng công thức cho W273 TẠM).
- **GAP §112 — rà lại, KHÔNG sửa:** §112 vẫn là snapshot lịch sử đợt 183,
  đúng sau đợt 273 (parent (h)-273 không nêu nợ cập nhật nào cho §112;
  T7 không kiểm lại từng số §112 — ngoài phạm vi brief T7-274). KHÔNG còn
  nợ cập nhật nào từ các đợt trước đối với §112. Paths đợt này: 2 entry
  (LIMITS + .done, không có GAP).
- **ĐÍNH CHÍNH T7-273 §6 (cách đếm nhóm không-requeue — T7-274 phát hiện
  khi kiểm lại #111):** T7-273 §6 ghi "BẢY run không-requeue mà hist vẫn
  NON-NULL" (run 267 + 25ea70fc + 9ea808fb + 3f94e90c + 8b061543 + 02af67d7
  + 1c04f90e) — ĐÚNG 7 run; run 273 (99c0263c) CÓ requeue (#78) nên KHÔNG
  thuộc nhóm này — T7-274 ghi rõ ở §5 trên để đợt sau không cộng nhầm run
  273 thành run thứ tám. Không ảnh hưởng verdict nào (chỉ là cách đếm
  nhóm bằng chứng cho tương quan đã chết).

## §10. Nguồn + provenance + bàn giao

- agg-273 BẢN PARENT (neo brief §14.2-273, agg 91.204 B / `2785ec8d`, ĐỢT
  SẠCH #51; (q) parent-273 = 79): r273 = 14/31/31/29; 204–273 =
  889/3.507/3.265/3.218; (h) CA #110 = 1c04f90e KHÔNG TÍNH (cf-final 9 s,
  NHẠY; chuỗi nhạy 22 → 23; SUCCEEDED 5 → 6 đề xuất; F-218 62 → 63;
  (c2) 15 → 16); CA #111 = run 273 KHÔNG TÍNH (cf-final 17 s, NHẠY;
  chuỗi nhạy 23 → 24; SUCCEEDED 6 → 7 theo số học; F-218 63 → 64; (c2)
  GIỮ 16); worker đổi muộn 21 → 23; họ CA GIỮ 57 (đóng băng); (m) #257 =
  1 FINAL, #258 = 0 FINAL (n → 139/169); #259 = 1 QUAN SÁT; OUTAGE #31 +
  #32 TÍNH (tổng 30 → 32); DECODE 292 → 294 (2 F, S1 theo marker); W1 1
  vi phạm (F-273-P2-1 TÍNH; chuỗi 0-vi-phạm gãy 1 → 0); sub-60 W273 FINAL
  = 47/572; Spawn đợt 273 = 14 (sid 3032–3045); reboot #77/#78 THẬT;
  reboot #79 (boot #260) lúc 05:07:41Z sau khi T10 đóng; **(q)-273 giao
  "T7-274 phán CA #112 (run 274)" — GIAO ĐÚNG (T7 xác minh trực tiếp từ
  DB: không có run trung gian; xem §4).**
- T7-273 LIMITS (nộp ~03:5xZ 11/12): bảng worker #89–#110 + CA #110 đề xuất
  + CA #111 chưa phán + DECODE-273 quan sát + F-273-T7-2 ứng viên (LIMITS
  bản đầu rơi vào cửa W1-1 — parent (o)-273 phán caveat thủ tục 0 F) +
  backfill tripwire (a) lần đếm #1 = 0 — T7-274 kiểm lại trực tiếp #111
  KHỚP parent (h)-273 từng số (xem §3/§5); riêng started #111 đã viết lại
  thêm sau #78 — T7-274 ghi nhận ở §3; đính chính cách đếm nhóm
  không-requeue của T7-273 §6 ở §9.
- T1-273 LIMITS (nộp ~03:43Z): sub-60 W273 TẠM 46/555 + công thức chốt
  47/(555+Y) + prune d7b65d91/b2611e28 — T7-274 dùng đúng công thức này cho
  W274 TẠM (xem §9); T1-273 KHÔNG tự đếm tripwire (a) — đó là việc của T7
  từ đợt 273.
- T01-274 CHƯA NỘP lúc T7 nộp (~05:45Z) — boot #260/#259 + /tmp WIPE #26
  của T7 là xác minh trực tiếp trên đĩa + log đóng 273, chưa đối chiếu
  chéo với T01; T10-274/parent đối chiếu khi T01-274 công bố (xem §7).
- **Bàn giao đợt 275:** T7-275 phán CA #112 (run 274) khi run kết thúc +
  theo dõi chuỗi (nhạy 24, SUCCEEDED 7 theo số học, F-218 64, (c2) 16,
  worker đổi muộn 23 — nếu parent chấp nhận #111) + (m) #260 + tripwire
  backfill (a) lần đếm #3 + sub-60 W275 + DECODE-274 FINAL (P3-274 phán).
