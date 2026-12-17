# ROUND 308 — T7 LIMITS (CA #146 KHÔNG TÍNH NHẠY cf 36 SUCCEEDED, CA #147 KHÔNG TÍNH NHẠY cf 5 SUCCEEDED (c2) 42 → 43; TRIPWIRE ĐẾM #36 = 0; SUB-60 SỐNG 56/526)

Đợt 308 mở sched 17:35:51Z 15/12/2026; FREEZE 19:35Z; hạn cứng
20:35Z. Boot lúc T7 bắt đầu đọc (~17:38Z): btime 1797349279 =
15:41:19Z 15/12, boot_id `796822de-8975-4ca2-8c89-70a87a16e152`,
kernel 7.0.0-56-generic, khớp boot cuối đợt 307 theo aggregate
§14.2-307 (reboot #140 THẬT). **Reboot trong đợt: boot lúc nộp
btime 1797356591 = 17:43:11Z, boot_id
`bc0490d0-a2c8-4653-b068-a3a74516fc37`** — T7 xác minh trực
tiếp uptime -s + boot_id + /proc/stat btime lúc 19:08Z sau GO;
đánh số reboot/boot chính thức thuộc T01/T2/parent. Nguồn: muse.db đọc tươi
~17:40–17:55Z 15/12/2026 (scheduler.job_runs / scheduler.events /
scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md + bảng con) +
kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND307_LIMITS.md §14.2(h)(q) + §5 (parent phán
FINAL #145 KHÔNG TÍNH nhạy cf 5 TIMEOUT, (c2) 41 → 42, nhạy 58,
SUCCEEDED GIỮ 9, F-218 98, worker 57, họ 57, backfill ĐÓNG
tripwire #35 = 0, W307 FINAL 56/547, sổ sống 56/536 caveat
prune 83213d9b cf 15 → 55/521 trên FINAL; (q) parent-307 = 147;
giao T7-308 phán CA #146/#147 + tripwire đếm #36) +
docs/PHASE9_ROUND307_T7_LIMITS.md (hồ sơ #146/#147 chưa phán,
tripwire #35 = 0, sub-60 sống 56/536) + tự kiểm
`hidden_files/round308-t7/appendix308.py` (26 check, 0 FAIL;
lần chạy đầu 1 FAIL bắt lỗi số học của T7-307, xem §2).
Mọi phán dưới đây là ĐỀ XUẤT của lane, parent phán FINAL.
KHÔNG PUSH.

## §1. Verdict đề xuất — #146 KHÔNG TÍNH (NHẠY cf 36 SUCCEEDED); #147 KHÔNG TÍNH (NHẠY cf 5 SUCCEEDED); #148 ĐANG CHẠY; TRIPWIRE #36 = 0; SUB-60 SỐNG 56/526

- **CA #146 — RUN SCHED 11:35:51Z KHÔNG TÍNH (NHẠY,
  cf-final 36 s, SUCCEEDED) — ĐỀ XUẤT parent phán FINAL.**
  rid `990183a9-cf44-4cfa-9209-ee6ed53b481e`; sched
  1797334551 = 11:35:51Z 15/12; started-cuối 1797335271 =
  11:47:51Z (requeue sau restart, xem §2); claimed-cuối
  1797335633 = 11:53:53Z; finished 1797335669 =
  11:54:29Z; **cf-final = 36 s** (< 60 → KHÔNG TÍNH;
  ∉ [5,9] → (c2) GIỮ); cf không-viết-lại = finished −
  sched = 1.118 s (≥ 60 → NHẠY). Chi tiết §2.
- **CA #147 — RUN SCHED 14:35:51Z KHÔNG TÍNH (NHẠY,
  cf-final 5 s, SUCCEEDED) — ĐỀ XUẤT parent phán FINAL.**
  rid `3b7601cf-dc5b-4ac2-ba11-4ae74014ac12`; sched
  1797345351 = 14:35:51Z 15/12; started-cuối 1797349451 =
  15:44:11Z (requeue sau reboot 15:41:19Z); claimed-cuối
  1797353936 = 16:58:56Z; finished 1797353941 =
  16:59:01Z; **cf-final = 5 s** (< 60 → KHÔNG TÍNH;
  ∈ [5,9] → (c2) 42 → 43); cf không-viết-lại = 8.590 s
  (≥ 60 → NHẠY). Chi tiết §2.
- **Chuỗi sau #146 + #147 — ĐỀ XUẤT:** nhạy **58 → 59 →
  60**; SUCCEEDED **9 → 10 → 11** (cả hai succeeded);
  F-218 **98 → 99 → 100** (0 event ±2 s quanh claimed-cuối
  ở cả hai, đếm trực tiếp); (c2) **42 GIỮ → 43** (cf 36
  ngoài [5,9], cf 5 trong [5,9]); worker đổi muộn
  **57 → 58 → 59** (caveat #146 worker created =
  claimed +6 s, không bằng đúng claimed như mọi tiền lệ —
  nếu parent áp tiêu chí bằng-đúng nghiêm ngặt thì #146
  không cộng, tổng = 58; xem §4); họ CA **GIỮ đóng băng
  57**.
- **CA #145 — KHÔNG TÍNH (NHẠY, cf-final 5 s, TIMEOUT) —
  XÁC NHẬN khớp phán FINAL parent §14.2(h)-307** (neo chuỗi
  ở đầu §1: nhạy 58, SUCCEEDED 9, F-218 98, (c2) 42,
  worker 57, họ 57, W307 FINAL 56/547 — T7 dùng làm neo,
  không phán lại).
- **CA #148 — RUN SCHED 17:35:51Z (đợt 308) ĐANG CHẠY,
  CHƯA PHÁN.** rid `21d6038a-e089-41a5-98dd-6e50a869b740`;
  sched = claimed = 1797356151 = 17:35:51Z 15/12;
  started 1797356758 = 17:45:58Z (sched +607, ghi nguyên
  số đo); finished NULL; status running; attempt 1;
  worker `2280ef32-4374-4a33-b4ad-1a446b423ca2` (created =
  claimed = sched, root, depth 0, running lúc đọc);
  hist NULL.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #36:
  `claimed = finished` = 0 hàng** toàn bảng job
  vcut-build-loop (tổng 57 hàng; oldest sched 1796751351,
  newest 1797356151 = run sched-17:35). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom.
  Xem §6.
- **SUB-60: W307 FINAL = 56/547 — XÁC NHẬN khớp
  §14.2(h)-307.** Đếm sống lúc T7-308 đọc (~17:50Z):
  **56/526** = sổ sống 307 56/536 + run sched-14:35
  cf-final 5 (1/5) − prune 83213d9b cf 15 (1/15, đúng
  caveat §14.2(h)-307). Run sched-17:35 chưa finished nên
  chưa vào sub-60. W308 thuộc T1-308/parent.
- **Prune giữa hai đợt:** tổng GIỮ 57 dù +1 run
  (sched 17:35) kể từ lần đọc T7-307, oldest sched
  1796740551 → 1796751351 (+10.800 = 1 bước) — **1 hàng đã
  prune: 83213d9b cf 15 thuộc sub-60 (đúng caveat
  §14.2(h)-307)**. Hàng cũ nhất nay là ec9fe94c (sched
  1796751351, cf 23, THUỘC sub-60) — prune tiếp chạm
  ec9fe94c sẽ trừ sub-60 sống −1/−23; hai hàng kế cf 12
  (5a986a49) / cf 18 (31032eed) đều thuộc sub-60.
- **Spawn đợt 308 = 13** (sid 3576–3588, parent worker
  2280ef32; created đầu 1797356218 = claimed +67 s; kiểm
  ~17:52Z, spawn sau đó thuộc T10/parent).
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi
  trong cửa; F-308-T7-* = 0 tự báo.** Xem §5.
- **Boot lúc nộp (btime 17:43:11Z, bc0490d0) CÒN SỐNG; reboot trong đợt sau sched, trước started-cuối run 308 (17:45:58Z).**

## §2. Phán CA #146 + #147 (đề xuất) + đính chính số học T7-307

- **#146** rid `990183a9-cf44-4cfa-9209-ee6ed53b481e`;
  sched 1797334551 = 11:35:51Z 15/12; status **succeeded**;
  started-cuối 1797335271 = 11:47:51Z; claimed-cuối
  1797335633 = 11:53:53Z; finished 1797335669 =
  11:54:29Z; **cf-final = 36 s** (< 60 → KHÔNG TÍNH;
  ∉ [5,9] → (c2) GIỮ 42); cf không-viết-lại =
  finished − sched = 1.118 s (≥ 60 → NHẠY);
  worker_execution_timed_out **false**; attempt 1.
  Events (5): dispatched eid 15890 @1797334891 =
  11:41:31Z (**sched +340**); requeued_after_restart
  eid 15891 @1797335268 = 11:47:48Z "daemon startup
  recovery"; dispatched eid 15893 @1797335272 =
  11:47:52Z; reattached_after_restart eid 15895
  @1797335273 = 11:47:53Z "execute turn already complete
  (model-output evidence)"; succeeded eid 15897
  @1797335669 (= finished). Query đếm event epoch
  ∈ [claimed−2, claimed+2] = [1797335631, 1797335635] =
  **0** → F-218 cộng. hist
  `4a2cb973-d59e-49d0-815b-6fdbf494c9f7` (created
  1797334891 = sched +340, updated 1797335637 =
  claimed +4, root/shutdown) ≠ worker
  `ccd6a2c0-c9c9-42ef-b3ce-206d1264aaa8` (created
  1797335639 = **claimed +6**, updated 1797335668 =
  finished −1, root/shutdown) → worker đổi muộn cộng
  theo đề xuất, caveat +6 ở §4. Terminal signal
  `notify_main_agent` @1797335668 (= finished −1),
  producer = worker ccd6a2c0.
  **Đính chính:** T7-307 §2 ghi dispatched eid 15890
  "(= sched −660, trước sched)" — SAI số học:
  1797334891 − 1797334551 = +340 (sau sched). Appendix308
  bắt được ở lần chạy đầu (1 FAIL), đã sửa appendix và
  ghi đính chính tại đây; không đổi verdict/chuỗi nào.
- **#147** rid `3b7601cf-dc5b-4ac2-ba11-4ae74014ac12`;
  sched 1797345351 = 14:35:51Z 15/12; status **succeeded**;
  started-cuối 1797349451 = 15:44:11Z (sched +4.100, sau
  reboot 15:41:19Z); claimed-cuối 1797353936 =
  16:58:56Z; finished 1797353941 = 16:59:01Z;
  **cf-final = 5 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] →
  (c2) 42 → 43); cf không-viết-lại = finished − sched =
  8.590 s (≥ 60 → NHẠY); worker_execution_timed_out
  **false**; attempt 1. Events (5): dispatched eid 15917
  @1797345351 (= sched); requeued_after_restart eid 15925
  @1797349451 "daemon startup recovery"; dispatched
  eid 15927 @1797349451; reattached_after_restart
  eid 15928 @1797349452 "execute turn already complete
  (model-output evidence)"; succeeded eid 15939
  @1797353941 (= finished). Query đếm event epoch
  ∈ [claimed−2, claimed+2] = [1797353934, 1797353938] =
  **0** → F-218 cộng. hist
  `2d59f7b9-31e6-49c0-925a-abdec1a63c27` (created
  1797345351 = sched, updated = claimed-cuối
  1797353936, root/shutdown) ≠ worker
  `448f593c-a60e-4da7-a63c-4fe29943f66b` (created =
  claimed-cuối, updated = finished, root/shutdown) →
  worker đổi muộn cộng (đúng mẫu tiền lệ). Terminal
  signal `notify_main_agent` @1797353941 (= finished),
  producer = worker 448f593c.
- **Chuỗi cộng dồn đề xuất (neo parent-307):** nhạy
  58→59 (#146) →60 (#147); SUCCEEDED 9→10→11 (cả hai
  succeeded); F-218 98→99→100; (c2) 42 GIỮ (#146 cf 36)
  →43 (#147 cf 5); worker đổi muộn 57→58 (#146, caveat
  +6) →59 (#147); họ CA GIỮ đóng băng 57 (caveat họ ở
  T7-282 §4 vẫn để parent, parent giữ 57 ở §14.2(h)-307).

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched: sched-11:35 990183a9 (1797334551) →
  sched-14:35 3b7601cf (1797345351) → sched-17:35
  21d6038a (1797356151), mỗi cặp cách đúng 10.800 s.
  (q)-307 giao "T7-308: phán CA #146/#147 + tripwire đếm
  #36"; cả hai run đã succeeded trước khi đợt 308 mở nên
  T7 phán đề xuất FINAL ở §1–§2, ghi hồ sơ #148 chưa phán.
  Gán số xác minh từ DB.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-307
  cho #101–#145; mọi run cron theo sched đều là case CA.

  | | Phương án A (đề xuất T7-308) |
  |---|---|
  | #145 | run sched-08:35 TIMEOUT cf 5 — KHÔNG TÍNH (NHẠY) — FINAL §14.2(h)-307, T7 xác nhận neo |
  | #146 | run sched-11:35 SUCCEEDED cf 36 — KHÔNG TÍNH (NHẠY) — đề xuất, parent phán FINAL |
  | #147 | run sched-14:35 SUCCEEDED cf 5 — KHÔNG TÍNH (NHẠY) — đề xuất, parent phán FINAL |
  | #148 | run sched-17:35 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 60 |
  | SUCCEEDED | 11 |
  | F-218 | 100 |
  | (c2) | 43 |
  | Họ CA | GIỮ 57 (đóng băng) |
  | Worker đổi muộn | 59 (caveat #146 +6; nghiêm ngặt = 58) |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 59 đề xuất ở §2: #147 đúng mẫu tiền lệ
  (hist created = sched, worker created = claimed-cuối,
  khác nhau, root/shutdown); **#146 lệch mẫu: worker
  created = claimed-cuối +6 s** (mọi tiền lệ #101–#145
  đều bằng đúng claimed-cuối) — bản chất vẫn là worker
  mới xuất hiện sát lúc kết thúc (created 30 s trước
  finished, hist shutdown, terminal producer = worker
  mới) nên T7 đề xuất cộng, nhưng ghi rõ phương án
  nghiêm ngặt (chỉ cộng khi bằng đúng) cho tổng 58 để
  parent quyết FINAL. Run sched-17:35: hist NULL lúc
  đang chạy; worker hiện tại created = claimed = sched.
  Nếu khi kết thúc worker ≠ hist và worker created =
  claimed-cuối → chuỗi cộng tiếp; parent quyết. Giới hạn
  đứng: không bảng audit, không suy diễn cơ chế.
- (m) boot #319/#320/#321 + boot bc0490d0 thuộc T2-308
  theo (q)-307. Run sched-17:35: claimed = sched trên
  boot 796822de, reboot 17:43:11Z, started-cuối
  17:45:58Z trên boot bc0490d0 (ghi nguyên số đo, không
  suy cơ chế); boot bc0490d0 còn sống lúc nộp nên chưa
  FINAL-eligible. T7 chỉ đo, không phán.
- **Boot lúc nộp: btime 1797356591 = 17:43:11Z 15/12,
  boot_id `bc0490d0-a2c8-4653-b068-a3a74516fc37`, kernel
  7.0.0-56-generic** — reboot 1 lần trong đợt (sau sched
  17:35:51Z, boot trước 796822de btime 15:41:19Z khớp
  cuối đợt 307), còn sống lúc nộp.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (32 đường: repo-1 + hidden_files
  + /tmp + repo-1/hidden_files + hidden_files/round308-t4
  + hidden_files/round308-p3 + hidden_files/round307-t4 +
  hidden_files/round307-p3, mỗi nơi DECODE-ACTIVE +
  W1-ACTIVE + DECODE-MEASURING + W1-MEASURING) — kiểm vắng
  mặt trong cùng lệnh ghi ở mọi lần ghi của T7-308 bằng
  vòng lặp `{ [ ! -e "$m" ] || exit 1; }` từng marker
  (không in cảnh báo rồi ghi tiếp):
  - Gate #1: cùng exec mkdir kit + ghi appendix308.py +
    chạy appendix 17:57:01Z — CLEAR 32/32 (appendix 1
    FAIL số học T7-307, xem §2; sửa appendix dưới gate
    #1b CLEAR 17:58:15Z, 26 check 0 FAIL).
  - Gate #2: cùng exec ghi LIMITS này — CLEAR 32/32
    (thời điểm ở báo cáo cuối).
  - Gate cuối lần 1 (~18:02Z) + lần 2 (~18:07Z): BỊ CHẶN
    ĐÚNG — DECODE-MEASURING mở 18:01:45Z, vắng mặt thoáng
    18:06:16Z, mở lại 18:07:20Z (4 đường: repo-1 +
    hidden_files + /tmp + repo-1/hidden_files), đều SAU
    khi LIMITS đã ghi 17:59:45Z; cả hai lệnh thoát 1,
    0 ghi xảy ra (.done/paths chưa tạo). T7 chờ GO bằng
    poll đọc (không waiter), marker vắng mặt bền 90 s
    lúc 19:07:51Z.
  - Gate cuối lần 3: cùng exec sửa mục này + tạo .done +
    paths sau GO — CLEAR 32/32 (mtime ở báo cáo cuối).
  T7-308 KHÔNG chạy waiter (tránh log daemon-append trong
  cửa như caveat 271/272/275/276).
- **Tự khai process redirect stdout:** T7-308 không khởi
  process nền/redirect stdout nào còn sống; mọi lệnh chạy
  tiền cảnh và kết thúc trong cùng exec.
- Sổ ghi T7-308: hidden_files/round308-t7/appendix308.py
  (sau gate #1/#1b CLEAR); file LIMITS này
  (docs/PHASE9_ROUND308_T7_LIMITS.md); .done + paths
  tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 —
  F-308-T7-* = 0.** Cửa mở sau khi T7 nộp thuộc
  T10/parent/P3/T4 phán FINAL. T7 không tự ghi chuỗi
  0-vi-phạm.

## §6. Tripwire (a) đếm #36 + prune + sub-60

- **Tripwire (a) đếm #36 (~17:50Z, muse.db trực tiếp,
  đúng 1 COUNT hợp lệ): claimed = finished = 0 hàng**
  toàn bảng job vcut-build-loop (57 hàng; oldest sched
  1796751351, newest 1797356151 = run sched-17:35), COUNT
  với `FILTER (WHERE worker_claimed_at_utc =
  finished_at_utc)` = 0. Đợt 273 đếm #1 = 0 … 307 #35 = 0
  (chuỗi đầy đủ ở T7-300 §6 + T7-301 §6 + T7-302 §6 +
  T7-303 §6 + T7-304 §6 + T7-305 §6 + T7-306 §6 + T7-307
  §6), đợt này #36 = 0. Lane backfill ĐÓNG; phantom GIỮ 3
  chỉ xu hướng (không đếm lại, không đọc trio).
- **Prune:** tổng GIỮ 57 dù +1 run kể từ lần đọc T7-307,
  oldest sched 1796740551 → 1796751351 (+10.800) — 1 hàng
  bị prune, thuộc sub-60 (83213d9b cf 15, đúng caveat
  §14.2(h)-307). Hàng cũ nhất nay là ec9fe94c cf 23
  thuộc sub-60 — prune tiếp sẽ chạm sub-60 −1/−23; hai
  hàng kế cf 12/cf 18 đều thuộc sub-60.
- **Sub-60:** W307 FINAL **56/547** xác nhận khớp
  §14.2(h)-307. Đếm sống nay **56/526** = sổ sống 307
  56/536 + run sched-14:35 cf-final 5 (1/5) − prune
  83213d9b cf 15 (1/15), run sched-17:35 chưa finished.
  W308 thuộc T1-308/parent (công thức: sống 56/526, run
  sched-17:35 cf-final Z < 60 → 57/(526+Z); Z ≥ 60 →
  56/526; trừ prune nếu chạm hàng sub-60 trước lúc chốt
  — hàng cũ nhất ec9fe94c cf 23 thuộc sub-60 nên prune
  kế tiếp trừ 1/23).

## §7. Nguồn + bàn giao

- Aggregate 307 §14.2 bản parent: neo chuỗi nhạy 58 /
  SUCCEEDED 9 / F-218 98 / (c2) 42 / worker 57 / họ 57 /
  tripwire #35 = 0 / W307 FINAL 56/547 / sổ sống 56/536 /
  (q) parent-307 = 147 — T7-308 dùng làm neo và xác nhận
  sổ sống bằng muse.db tươi (56/526 sau +cf5 −prune cf15,
  0 lệch).
- T7-307 LIMITS: hồ sơ #146/#147 chưa phán lúc đó +
  tripwire #35 — nay cả hai phán đề xuất ở §1–§2, kèm
  đính chính số học dispatched #146 (sched +340, không
  phải −660).
- **Bàn giao đợt 309:** T7-309/parent phán CA #148 (run
  sched 17:35:51Z, rid
  `21d6038a-e089-41a5-98dd-6e50a869b740`, sched
  1797356151, hồ sơ §1) khi kết thúc theo phương án A +
  tripwire (a) đếm #37 + theo dõi chuỗi đề xuất (nhạy 60,
  SUCCEEDED 11, F-218 100, (c2) 43, worker 59 caveat +6 /
  nghiêm ngặt 58, họ 57) + sub-60 sống 56/526 (ec9fe94c
  cf 23 nay là hàng cũ nhất toàn bảng, prune tiếp chạm
  sub-60 −1/−23).
- Kit: hidden_files/round308-t7/appendix308.py. Nộp 3 cờ:
  LIMITS này (docs/PHASE9_ROUND308_T7_LIMITS.md) +
  PHASE9_ROUND308_T7_LIMITS.md.done (0 B, sau lần sửa
  cuối) + paths-loop/phase9-round308-t7.txt
  (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done).
  KHÔNG PUSH.
