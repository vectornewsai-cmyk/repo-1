# ROUND 310 — T7 LIMITS (CA #149 KHÔNG TÍNH NHẠY cf 11 SUCCEEDED; CA #150 TÍNH cf 166 FAILED — NGOÀI BRIEF, HỌ CAVEAT ĐÓNG BĂNG; TRIPWIRE ĐẾM #38 = 0; SUB-60 SỐNG 55/492)

Đợt 310 mở sched 02:35:51Z 16/12/2026; FREEZE 04:35Z; hạn cứng
05:35Z. Boot lúc worker mở đợt / T7 đọc (~02:37Z):
`11f004e3-7921-444b-8888-b805e0310888`, uptime -s 01:53:24Z
16/12, btime 1797386004 (kiểm trực tiếp boot_id + uptime -s +
/proc/stat). Nguồn: muse.db đọc tươi ~02:37–02:39Z 16/12/2026
(scheduler.job_runs / scheduler.events /
scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md + bảng con +
querying.md) + kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND309_LIMITS.md §14.2(h)(q) + §5 (parent phán
FINAL #148 KHÔNG TÍNH nhạy cf 8 SUCCEEDED; neo chuỗi: nhạy 61,
SUCCEEDED 12, F-218 101, (c2) 44, worker đổi muộn 60, họ CA
đóng băng 57, tripwire #37 = 0, W309 FINAL 56/526, sổ sống
56/511, caveat prune 5a986a49 cf 12; (q) parent-309 = 151;
giao T7-310 phán CA #149 + tripwire đếm #38) +
docs/PHASE9_ROUND309_T7_LIMITS.md (hồ sơ #149 chưa phán) +
tự kiểm `hidden_files/round310-t7/appendix310.py` (17 check,
0 FAIL). Mọi phán dưới đây là ĐỀ XUẤT của lane, parent phán
FINAL. KHÔNG PUSH.

**PHÁT HIỆN NGOÀI BRIEF:** giữa #149 (sched 20:35:51Z 15/12) và
run đợt 310 (sched 02:35:51Z 16/12) có đúng một run cron nữa
sched 23:35:51Z 15/12 đã FAILED cf-final 166 s — theo phương
án A cơ học đó là CA #150, run đợt 310 là #151. Brief chỉ giao
#149, nhưng bỏ qua #150 sẽ làm chuỗi sai; T7 phán đề xuất cả
#150 ở §2 và ghi hồ sơ #151 chưa phán. Parent quyết FINAL,
kể cả việc đánh số.

## §1. Verdict đề xuất — #149 KHÔNG TÍNH NHẠY cf 11; #150 TÍNH cf 166 FAILED; TRIPWIRE #38 = 0; SUB-60 SỐNG 55/492

- **CA #149 — RUN SCHED 20:35:51Z 15/12 KHÔNG TÍNH (NHẠY,
  cf-final 11 s, SUCCEEDED) — ĐỀ XUẤT parent phán FINAL.**
  rid `ee563a51-7e82-433a-840d-8bf8a2bdc099`; sched
  1797366951 = 20:35:51Z 15/12; started-cuối 1797371988 =
  21:59:48Z (requeue sau restart, §2); claimed-cuối
  1797375337 = 22:55:37Z; finished 1797375348 = 22:55:48Z;
  **cf-final = 11 s** (< 60 → KHÔNG TÍNH; ∉ [5,9] → (c2)
  GIỮ); cf không-viết-lại = finished − sched = 8.397 s
  (≥ 60 → NHẠY). Chi tiết §2.
- **Chuỗi sau #149 — ĐỀ XUẤT:** nhạy **61 → 62**;
  SUCCEEDED **12 → 13**; F-218 **101 → 102** (0 event ±2 s
  quanh claimed-cuối, đếm trực tiếp từ danh sách event);
  (c2) **GIỮ 44** (cf 11 ∉ [5,9]); worker đổi muộn
  **60 → 61** (hist ≠ worker, worker created = claimed-cuối;
  caveat: hist created = sched +176 s, không đúng mẫu
  hist = sched — tiền lệ #146 lệch +6 s parent vẫn cộng,
  parent quyết); họ CA **GIỮ đóng băng 57**.
- **CA #150 — RUN SCHED 23:35:51Z 15/12 TÍNH (cf-final
  166 s ≥ 60, FAILED, không nhạy) — ĐỀ XUẤT, NGOÀI BRIEF.**
  rid `83721f46-3976-4899-9424-98a9052874af`; sched
  1797377751 = 23:35:51Z 15/12; started 1797377869 =
  23:37:49Z (sched +118); claimed 1797377870 = 23:37:50Z
  (sched +119); finished 1797378036 = 23:40:36Z;
  **cf-final = 166 s**; cf không-viết-lại = 285 s — cả hai
  ≥ 60 → TÍNH robust cả hai cách đọc (tiền lệ #41/#42/#45);
  error: "cron worker execution turn failed: [thời gian
  chạy] database error: sqlx error: … canceling statement
  due to statement timeout"; spawn của worker = 0 (run chết
  trước khi spawn lane nào). Chi tiết §2.
- **Chuỗi sau #150 — ĐỀ XUẤT:** nhạy **GIỮ 62** (không
  nhạy); **SUCCEEDED 13 → 0 GÃY** (#150 FAILED, tiền lệ
  #104/#119); F-218 **GIỮ 102** (event dispatched đúng
  epoch claimed — claimed không viết lại không-event);
  (c2) **GIỮ 44**; worker đổi muộn **GIỮ 61** (hist NULL,
  một worker duy nhất); **họ CA: TÍNH FAILED theo luật
  cf-cuối thì 57 → 58, nhưng họ đang đóng băng 57 từ lâu
  (caveat T7-282 §4, parent giữ 57 qua mọi case sau đóng
  băng) — T7 ghi cả hai, parent quyết FINAL, không tự
  mở băng.**
- **CA #151 — RUN SCHED 02:35:51Z 16/12 (đợt 310) ĐANG
  CHẠY, CHƯA PHÁN.** rid
  `fe6c21be-20bf-4693-843e-ff5a529a2a73`; sched = started =
  claimed = 1797388551 = 02:35:51Z; finished NULL; status
  running; attempt 1; worker
  `feb64360-e7fa-4e04-8bc9-a8e0f14ab01e` (created = sched,
  running lúc đọc); hist NULL.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #38:
  `claimed = finished` = 0 hàng** toàn bảng job
  vcut-build-loop (tổng 57 hàng; oldest sched 1796783751,
  newest 1797388551 = run sched-02:35). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom.
  Xem §6.
- **SUB-60: W309 FINAL = 56/526 — XÁC NHẬN khớp
  §14.2(h)-309.** Đếm sống lúc T7-310 đọc (~02:38Z, query
  count/sum trực tiếp): **55/492** = sổ sống 309 56/511 +
  #149 cf-final 11 (1/11) + #150 cf 166 (không thuộc
  sub-60) − 2 hàng prune cf 12 + cf 18 (2/30, §6). Run
  sched-02:35 chưa finished nên chưa vào sub-60. W310
  thuộc T1-310/parent.
- **Prune giữa hai đợt:** tổng GIỮ 57 dù +2 run (sched
  23:35 + 02:35) kể từ lần đọc T7-309, oldest sched
  1796762151 → 1796783751 (+21.600 = 2 bước) — **2 hàng đã
  prune, cả hai thuộc sub-60: 5a986a49 cf 12 (đúng caveat
  §14.2(h)-309) + hàng kế cf 18**. Hàng cũ nhất nay là
  73bcb82d (sched 1796783751, cf 14, THUỘC sub-60) — prune
  tiếp chạm 73bcb82d sẽ trừ sub-60 sống −1/−14; ba hàng kế
  cf 12 / cf 6 / cf 14 đều thuộc sub-60.
- **Spawn đợt 310 = 13** (sid 3606–3618, parent worker
  feb64360; created đầu 1797388601 = claimed +50 s; kiểm
  ~02:38Z, spawn sau đó thuộc T10/parent). Spawn của
  worker #150 = 0; của worker-cuối #149 = 0.
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi
  trong cửa; F-310-T7-* = 0 tự báo.** Xem §5.
- **Boot lúc nộp (btime 01:53:24Z, 11f004e3) CÒN SỐNG lúc
  ghi; ít nhất một reboot sau boot 045ef44a (uptime -s
  21:57:00Z) mà aggregate 309 ghi — đánh số reboot/boot
  chính thức thuộc T01/T2/parent, T7 chỉ đo.**

## §2. Phán CA #149 + #150 (đề xuất)

- **#149** rid `ee563a51-7e82-433a-840d-8bf8a2bdc099`;
  sched 1797366951 = 20:35:51Z 15/12; status **succeeded**;
  started-cuối 1797371988 = 21:59:48Z; claimed-cuối
  1797375337 = 22:55:37Z; finished 1797375348 =
  22:55:48Z; **cf-final = 11 s** (< 60 → KHÔNG TÍNH;
  ∉ [5,9] → (c2) GIỮ 44); cf không-viết-lại = 8.397 s
  (≥ 60 → NHẠY); worker_execution_timed_out **false**;
  attempt 1. Events (5): dispatched eid 15977 @1797367127
  (= sched +176, claimed gốc); requeued_after_restart
  eid 15995 @1797371988 = 21:59:48Z "daemon startup
  recovery"; dispatched eid 15996 @1797371989;
  reattached_after_restart eid 15997 @1797371995 "execute
  turn already complete (model-output evidence)";
  succeeded eid 16004 @1797375349 (= finished +1). Event
  epoch ∈ [claimed−2, claimed+2] = [1797375335,
  1797375339] = **0** → F-218 cộng. hist
  `e6609563-8fd8-4244-bbc0-53e7366a8935` (created
  1797367127 = sched +176, updated = claimed-cuối,
  root/shutdown) ≠ worker
  `078f4e1e-e5e6-4512-9c7a-100b3afd40e4` (created =
  claimed-cuối 1797375337, updated = finished 1797375348,
  root/shutdown) → worker đổi muộn cộng đề xuất (caveat
  hist lệch +176 s so với mẫu hist = sched; tiền lệ #146
  lệch +6 s parent đã phán cộng ở §14.2(h)-308). Terminal
  signal `notify_main_agent` @1797375348 (= finished),
  producer = worker 078f4e1e.
- **#150** rid `83721f46-3976-4899-9424-98a9052874af`;
  sched 1797377751 = 23:35:51Z 15/12; status **failed**;
  started 1797377869 = 23:37:49Z; claimed 1797377870 =
  23:37:50Z; finished 1797378036 = 23:40:36Z;
  **cf-final = 166 s ≥ 60 → TÍNH**; cf không-viết-lại =
  285 s ≥ 60 → không nhạy, robust cả hai cách đọc;
  worker_execution_timed_out **false**; attempt 1; error
  database statement timeout (trích §1). Events (2):
  dispatched eid 16006 @1797377870 (= claimed đúng epoch);
  failed eid 16009 @1797378036 (= finished). Event ∈
  [claimed−2, claimed+2] = **1** (dispatched) → F-218
  không cộng. hist NULL; worker duy nhất
  `74157e45-7c8d-423a-90a2-5d420f092147` (created =
  claimed, updated = finished, root/shutdown, spawn 0)
  → worker đổi muộn không cộng. Không có hàng
  terminal_signals cho run này lúc đọc. Run này không mở
  được đợt nào (chết sau 285 s, spawn 0) — đó là lý do
  đợt 310 mở ở sched 02:35 thay vì 23:35; T7 ghi số đo,
  không suy cơ chế ngoài error_text.
- **Chuỗi cộng dồn đề xuất (neo parent-309):** sau #149:
  nhạy 61→62; SUCCEEDED 12→13; F-218 101→102; (c2) GIỮ
  44; worker 60→61 (caveat +176); họ GIỮ 57. Sau #150:
  nhạy GIỮ 62; SUCCEEDED 13→0 GÃY; F-218 GIỮ 102; (c2)
  GIỮ 44; worker GIỮ 61; họ 57→58 theo luật TÍNH /
  GIỮ 57 nếu đóng băng tuyệt đối — parent quyết.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched: sched-20:35 ee563a51 (1797366951) →
  sched-23:35 83721f46 (1797377751) → sched-02:35
  fe6c21be (1797388551), mỗi bước đúng 10.800 s, không run
  trung gian nào khác (8 hàng mới nhất kiểm trực tiếp).
  (q)-309 giao "T7-310: phán CA #149 + tripwire đếm #38"
  — lúc giao, #150 chưa tồn tại; nay #150 đã kết thúc
  trước khi đợt 310 mở nên T7 phán đề xuất cả hai, ghi hồ
  sơ #151 chưa phán. Gán số xác minh từ DB, không tin
  brief suông.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-309
  cho #101–#148; mọi run cron theo sched đều là case CA.

  | | Phương án A (đề xuất T7-310) |
  |---|---|
  | #148 | run sched-17:35 SUCCEEDED cf 8 — KHÔNG TÍNH (NHẠY) — FINAL §14.2(h)-309, T7 xác nhận neo |
  | #149 | run sched-20:35 SUCCEEDED cf 11 — KHÔNG TÍNH (NHẠY) — đề xuất, parent phán FINAL |
  | #150 | run sched-23:35 FAILED cf 166 — TÍNH (không nhạy) — đề xuất ngoài brief, parent phán FINAL |
  | #151 | run sched-02:35 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 62 |
  | SUCCEEDED | 13 sau #149 → 0 GÃY sau #150 |
  | F-218 | 102 |
  | (c2) | GIỮ 44 |
  | Họ CA | 57 → 58 theo luật TÍNH / GIỮ 57 đóng băng — parent quyết |
  | Worker đổi muộn | 61 (caveat hist +176 s ở #149) |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 61 đề xuất ở §2: #149 hist ≠ worker,
  worker created = claimed-cuối, cả hai root/shutdown —
  lệch mẫu duy nhất là hist created = sched +176 s (thay
  vì = sched); tiền lệ #146 lệch +6 s parent phán cộng.
  #150 không cộng (hist NULL, một worker). Run sched-02:35:
  hist NULL lúc đang chạy; worker hiện tại created =
  sched. Giới hạn đứng: không bảng audit, không suy diễn
  cơ chế.
- (m) boot 045ef44a/boot hiện tại thuộc T2-310 theo
  (q)-309. Run sched-20:35: claimed-cuối 22:55:37Z sau
  requeue 21:59:48Z; run sched-23:35: claimed sched +119 s,
  failed vì database statement timeout (ghi nguyên số đo +
  error_text, không suy cơ chế). T7 chỉ đo, không phán.
- **Boot lúc ghi: btime 1797386004 = 01:53:24Z 16/12,
  boot_id `11f004e3-7921-444b-8888-b805e0310888`** — sau
  boot 045ef44a (uptime -s 21:57:00Z 15/12, aggregate 309
  ghi), trước sched 310; còn sống lúc ghi. Đánh số
  reboot/boot chính thức thuộc T01/T2/parent.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (32 đường: repo-1 + hidden_files
  + /tmp + repo-1/hidden_files + hidden_files/round310-t4
  + hidden_files/round310-p3 + hidden_files/round309-t4 +
  hidden_files/round309-p3, mỗi nơi DECODE-ACTIVE +
  W1-ACTIVE + DECODE-MEASURING + W1-MEASURING; hai thư mục
  round310-t4/p3 chưa tồn tại lúc kiểm nên 8 đường đó vắng
  mặt hiển nhiên) — kiểm vắng mặt trong cùng lệnh ghi ở
  mọi lần ghi của T7-310 bằng vòng lặp
  `{ [ ! -e "$m" ] || exit 1; }` từng marker (không in
  cảnh báo rồi ghi tiếp):
  - Gate #0: quét đọc marker ~02:37Z — 0 marker PRESENT.
  - Gate #1: cùng exec ghi appendix310.py + LIMITS này —
    CLEAR 32/32 (thời điểm ở báo cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths — CLEAR 32/32
    (mtime ở báo cáo cuối); nếu bị chặn thì chờ GO bằng
    poll đọc (không waiter) rồi ghi lại dưới gate.
  T7-310 KHÔNG chạy waiter (tránh log daemon-append trong
  cửa như caveat 271/272/275/276).
- **Tự khai process redirect stdout:** T7-310 không khởi
  process nền/redirect stdout nào còn sống; mọi lệnh chạy
  tiền cảnh và kết thúc trong cùng exec.
- Sổ ghi T7-310: hidden_files/round310-t7/appendix310.py
  (sau gate #1 CLEAR); file LIMITS này
  (docs/PHASE9_ROUND310_T7_LIMITS.md); .done + paths
  tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 —
  F-310-T7-* = 0.** Cửa mở sau khi T7 nộp thuộc
  T10/parent/P3/T4 phán FINAL. T7 không tự ghi chuỗi
  0-vi-phạm.

## §6. Tripwire (a) đếm #38 + prune + sub-60

- **Tripwire (a) đếm #38 (~02:38Z, muse.db trực tiếp,
  đúng 1 COUNT hợp lệ): claimed = finished = 0 hàng**
  toàn bảng job vcut-build-loop (57 hàng; oldest sched
  1796783751, newest 1797388551 = run sched-02:35), COUNT
  với `FILTER (WHERE worker_claimed_at_utc =
  finished_at_utc)` = 0. Đợt 273 đếm #1 = 0 … 309 #37 = 0
  (chuỗi đầy đủ ở T7-300 §6 + … + T7-309 §6), đợt này
  #38 = 0. Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng
  (không đếm lại, không đọc trio).
- **Prune:** tổng GIỮ 57 dù +2 run kể từ lần đọc T7-309,
  oldest sched 1796762151 → 1796783751 (+21.600) — 2 hàng
  bị prune, cả hai thuộc sub-60 (cf 12 đúng caveat
  §14.2(h)-309 + cf 18). Hàng cũ nhất nay là 73bcb82d
  cf 14 thuộc sub-60 — prune tiếp sẽ chạm sub-60 −1/−14;
  ba hàng kế cf 12/cf 6/cf 14 đều thuộc sub-60.
- **Sub-60:** W309 FINAL **56/526** xác nhận khớp
  §14.2(h)-309. Đếm sống nay **55/492** (query count/sum
  cf < 60 trực tiếp) = sổ sống 309 56/511 + #149 cf-final
  11 (1/11) − prune cf 12 + cf 18 (2/30), #150 cf 166
  không thuộc sub-60, run sched-02:35 chưa finished.
  W310 thuộc T1-310/parent (công thức từ sổ sống: run
  sched-02:35 cf-final Z < 60 → 56/(492+Z); Z ≥ 60 →
  55/492; trừ prune nếu chạm hàng sub-60 trước lúc chốt —
  hàng cũ nhất 73bcb82d cf 14 thuộc sub-60 nên prune kế
  tiếp trừ 1/14).

## §7. Nguồn + bàn giao

- Aggregate 309 §14.2 bản parent: neo chuỗi nhạy 61 /
  SUCCEEDED 12 / F-218 101 / (c2) 44 / worker 60 / họ 57 /
  tripwire #37 = 0 / W309 FINAL 56/526 / sổ sống 56/511 /
  (q) parent-309 = 151 — T7-310 dùng làm neo và xác nhận
  sổ sống bằng muse.db tươi (55/492 sau +cf11 −prune
  cf12+cf18, #150 ngoài sub-60, 0 lệch).
- T7-309 LIMITS: hồ sơ #149 chưa phán lúc đó + tripwire
  #37 — nay #149 phán đề xuất ở §1–§2, kèm #150 phát hiện
  ngoài brief.
- **Bàn giao đợt 311:** T7-311/parent phán CA #151 (run
  sched 02:35:51Z 16/12, rid
  `fe6c21be-20bf-4693-843e-ff5a529a2a73`, sched
  1797388551, hồ sơ §1) khi kết thúc theo phương án A +
  tripwire (a) đếm #39 + theo dõi chuỗi đề xuất (nhạy 62,
  SUCCEEDED 0 sau gãy #150, F-218 102, (c2) 44, worker 61,
  họ 57/58 chờ parent quyết đóng băng) + sub-60 sống
  55/492 (73bcb82d cf 14 nay là hàng cũ nhất toàn bảng,
  prune tiếp chạm sub-60 −1/−14).
- Kit: hidden_files/round310-t7/appendix310.py. Nộp 3 cờ:
  LIMITS này (docs/PHASE9_ROUND310_T7_LIMITS.md) +
  PHASE9_ROUND310_T7_LIMITS.md.done (0 B, sau lần sửa
  cuối) + paths-loop/phase9-round310-t7.txt
  (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done).
  KHÔNG PUSH.
