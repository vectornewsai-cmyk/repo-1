# ROUND 307 — T7 LIMITS (CA #145 RUN SCHED 08:35:51Z ĐỀ XUẤT KHÔNG TÍNH NHẠY cf 5 TIMEOUT, (c2) 41 → 42; CA #144 XÁC NHẬN PHÁN FINAL PARENT §14.2(h)-306; TRIPWIRE (a) ĐẾM #35 = 0; SUB-60 SỐNG 56/536)

Đợt 307 mở sched 14:35:51Z 15/12/2026; FREEZE 16:35Z; hạn cứng
17:35Z. Boot hiện tại: btime 1797339459 = 12:57:39Z 15/12,
boot_id `9d3ee1eb-e967-463f-bba9-25ac317702d7`, kernel
7.0.0-56-generic — T7 xác minh trực tiếp uptime -s + boot_id +
/proc/stat btime lúc ~14:40Z. Boot cuối đợt 306 theo
§14.2(b)-306 là #319 (f9fb0759, btime 11:43:19Z) — boot hiện
tại khác boot_id nên khả năng reboot kế/boot kế; đánh số
chính thức thuộc T01-307/T2-307/parent, T7 chỉ ghi số đo,
không loại trừ boot trung gian. Nguồn: muse.db đọc tươi
~14:42Z 15/12/2026 (scheduler.job_runs / scheduler.events /
scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md + bảng con) +
kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND306_LIMITS.md §14.2(h)(q) + §5 (parent phán
FINAL #144 KHÔNG TÍNH nhạy cf 6 SUCCEEDED, (c2) 40 → 41,
nhạy 57, SUCCEEDED 9, F-218 97, worker đổi muộn 56, họ 57,
backfill ĐÓNG tripwire #34 = 0, W306 FINAL 56/592 caveat
prune d617361b cf 50 → 55/542; (q) parent-306 = 145; giao
T7-307 phán CA #145 run sched 08:35:51Z + tripwire đếm #35)
+ docs/PHASE9_ROUND306_T7_LIMITS.md (hồ sơ #145 chưa phán,
tripwire #34 = 0, sub-60 sống 56/592) + tự kiểm
`hidden_files/round307-t7/appendix307.py` (21 check, 0 FAIL).
Mọi phán dưới đây là ĐỀ XUẤT của lane, parent phán FINAL.
KHÔNG PUSH.

## §1. Verdict đề xuất — #145 KHÔNG TÍNH (NHẠY cf 5 TIMEOUT); #144 KHỚP §14.2(h)-306; #146 ĐÃ KẾT THÚC CHƯA PHÁN, #147 ĐANG CHẠY; TRIPWIRE #35 = 0; SUB-60 SỐNG 56/536

- **CA #145 — RUN SCHED 08:35:51Z KHÔNG TÍNH (NHẠY,
  cf-final 5 s, TIMEOUT) — ĐỀ XUẤT parent phán FINAL.**
  rid `768cabf5-bf2e-43b0-88a6-b53876d1722c`; sched
  1797323751 = 08:35:51Z 15/12; started-cuối 1797327442 =
  09:37:22Z (requeue sau restart, xem §2); claimed-cuối
  1797334885 = 11:41:25Z; finished 1797334890 =
  11:41:30Z; **cf-final = 5 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] →
  (c2) 41 → 42); cf không-viết-lại = finished − sched =
  11.139 s (≥ 60 → NHẠY). Chi tiết §2.
- **Chuỗi sau #145 — ĐỀ XUẤT:** nhạy **57 → 58**;
  SUCCEEDED **GIỮ 9** (status timeout, không phải
  succeeded); F-218 **97 → 98**; (c2) **41 → 42**;
  worker đổi muộn **56 → 57**; họ CA **GIỮ đóng băng 57**.
- **CA #144 — KHÔNG TÍNH (NHẠY, cf-final 6 s, SUCCEEDED) —
  XÁC NHẬN khớp phán FINAL parent §14.2(h)-306 từng số.**
  rid `f576c024-d39f-45d8-b0b1-6db077e3c635`; sched
  1797312951 = 05:35:51Z 15/12; claimed-cuối 1797322260 =
  08:11:00Z; finished 1797322266 = 08:11:06Z; cf-final 6 s;
  cf không-viết-lại 9.315 s; timeout false; hist
  `638257c2-3f82-46c4-a8fe-f7ff57e959e3` ≠ worker
  `a44bd6cf-f5d8-469e-a117-ab946438603d`. Chuỗi parent chốt
  sau #144: nhạy 57, SUCCEEDED 9, F-218 97, (c2) 41,
  worker 56, họ 57 — T7 kiểm lại 0 lệch.
- **CA #146 — RUN SCHED 11:35:51Z ĐÃ KẾT THÚC, CHƯA PHÁN**
  (ngoài giao việc đợt này; hồ sơ §2 bàn giao T7-308/parent).
  rid `990183a9-cf44-4cfa-9209-ee6ed53b481e`; sched
  1797334551 = 11:35:51Z; claimed-cuối 1797335633 =
  11:53:53Z; finished 1797335669 = 11:54:29Z; cf-final
  36 s; cf không-viết-lại 1.118 s; status succeeded;
  timeout false. Số #146 theo phương án A cơ học: sched
  05:35/08:35/11:35/14:35 cách nhau đúng 10.800 s mỗi cặp,
  không run trung gian.
- **CA #147 — RUN SCHED 14:35:51Z (đợt 307) ĐANG CHẠY,
  CHƯA PHÁN.** rid `3b7601cf-dc5b-4ac2-ba11-4ae74014ac12`;
  sched = started = claimed = 1797345351 = 14:35:51Z 15/12;
  finished NULL; status running; attempt 1; worker
  `2d59f7b9-31e6-49c0-925a-abdec1a63c27` (created = claimed,
  root, depth 0, running lúc đọc); hist NULL.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #35:
  `claimed = finished` = 0 hàng** toàn bảng job
  vcut-build-loop (tổng 57 hàng; oldest sched 1796740551,
  newest 1797345351 = run sched-14:35). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom.
  Xem §6.
- **SUB-60: W306 FINAL = 56/592 — XÁC NHẬN khớp
  §14.2(h)-306.** Đếm sống lúc T7-307 đọc (~14:42Z):
  **56/536** = 56/592 + run sched-08:35 cf-final 5 (1/5)
  + run sched-11:35 cf-final 36 (1/36) − prune 2 hàng
  thuộc sub-60 cf 50 + cf 47 (2/97). Run sched-14:35 chưa
  finished nên chưa vào sub-60. W307 thuộc T1-307/parent.
- **Prune giữa hai đợt:** tổng GIỮ 57 dù +2 run
  (sched 11:35 + 14:35) kể từ lần đọc T7-306, oldest sched
  1796718951 → 1796740551 (+21.600 = 2 bước) — **2 hàng đã
  prune, cả hai thuộc sub-60: d617361b cf 50 (đúng caveat
  §14.2(h)-306) + hàng kế cf 47**. Hàng cũ nhất nay là
  83213d9b (sched 1796740551, cf 15, THUỘC sub-60) —
  prune tiếp chạm 83213d9b sẽ trừ sub-60 sống −1/−15; hai
  hàng kế cf 23 (ec9fe94c) / cf 12 (5a986a49) đều thuộc
  sub-60.
- **Spawn đợt 307 = 13** (sid 3556–3568, parent worker
  2d59f7b9; created đầu 1797345580 = claimed +229 s; kiểm
  ~14:42Z, spawn sau đó thuộc T10/parent).
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi
  trong cửa; F-307-T7-* = 0 tự báo.** Xem §5.
- **Boot hiện tại (btime 12:57:39Z) CÒN SỐNG lúc T7 nộp.**

## §2. Phán CA #145 (run sched 08:35:51Z) + xác nhận CA #144 + hồ sơ #146

- **#145** rid `768cabf5-bf2e-43b0-88a6-b53876d1722c`;
  sched 1797323751 = 08:35:51Z 15/12; status **timeout**;
  started-cuối 1797327442 = 09:37:22Z (sau requeue, dưới
  đây); claimed-cuối 1797334885 = 11:41:25Z; finished
  1797334890 = 11:41:30Z; **cf-final = 5 s** (< 60 → KHÔNG
  TÍNH; ∈ [5,9] → (c2) 41 → 42); cf không-viết-lại =
  finished − sched = 11.139 s (≥ 60 → NHẠY);
  worker_execution_timed_out **true**; attempt 1.
  Events (5): dispatched eid 15852 @08:38:25Z
  (epoch 1797323905 = sched +154) "scheduled";
  requeued_after_restart eid 15862 @09:37:22Z "daemon
  startup recovery"; dispatched eid 15863 @09:37:22Z
  "scheduled"; reattached_after_restart eid 15864
  @09:37:22Z "execute turn already complete (model-output
  evidence)"; timeout eid 15889 @11:41:31Z
  (epoch 1797334891 = finished +1) "Ran out of its 10800s
  time budget before finishing". Query đếm event epoch
  ∈ [claimed−2, claimed+2] = [1797334883, 1797334887] =
  **0** → F-218 cộng. hist
  `314a705e-fe08-4de4-ba85-9bc432f3dcf9` (created
  1797323905 = sched +154, updated = claimed-cuối
  1797334885, root/shutdown) ≠ worker
  `1c671d9e-2bc5-488c-a80e-f782ed479299` (created =
  claimed-cuối, updated = finished, root/shutdown) →
  worker đổi muộn cộng. Terminal signal
  `notify_main_agent_failed` @1797334890 (= finished),
  producer = worker 1c671d9e.
- **Chuỗi cộng dồn #145 đề xuất:** nhạy 57→58;
  SUCCEEDED GIỮ 9 (timeout); F-218 97→98; (c2) 41→42
  (cf 5 ∈ [5,9]); worker đổi muộn 56→57; họ CA GIỮ đóng
  băng 57 (caveat họ ở T7-282 §4 vẫn để parent, parent
  giữ 57 ở §14.2(h)-306).
- **#144 xác nhận:** như §1 — khớp §14.2(h)-306 từng số,
  0 lệch.
- **#146 hồ sơ chưa phán:** rid
  `990183a9-cf44-4cfa-9209-ee6ed53b481e`; sched 1797334551
  = 11:35:51Z; status succeeded; started-cuối 1797335271;
  claimed-cuối 1797335633; finished 1797335669; cf-final
  36 s; cf không-viết-lại 1.118 s; timeout false; attempt
  1. Events (5): dispatched eid 15890 @1797334891
  (= sched −660, trước sched — ghi nguyên số đo, không
  suy cơ chế); requeued_after_restart eid 15891
  @1797335268; dispatched eid 15893 @1797335272;
  reattached_after_restart eid 15895 @1797335273;
  succeeded eid 15897 @1797335669 (= finished). Event
  epoch ∈ [claimed−2, claimed+2] = 0 (T7 đếm trực tiếp).
  hist `4a2cb973-d59e-49d0-815b-6fdbf494c9f7` (created
  1797334891, updated 1797335637, root/shutdown) ≠ worker
  `ccd6a2c0-c9c9-42ef-b3ce-206d1264aaa8` (created
  1797335639 = claimed +6, updated 1797335668,
  root/shutdown) — worker created lệch claimed +6 s ghi
  nguyên, phán thuộc T7-308/parent.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched: sched-05:35 f576c024 (1797312951) →
  sched-08:35 768cabf5 (1797323751) → sched-11:35
  990183a9 (1797334551) → sched-14:35 3b7601cf
  (1797345351), mỗi cặp cách đúng 10.800 s. (q)-306 giao
  "T7-307: phán CA #145 (run sched 08:35:51Z) + tripwire
  đếm #35"; run đó đã timeout trước khi đợt 307 mở nên T7
  phán đề xuất FINAL ở §1–§2, xác nhận #144 đã FINAL ở
  §14.2(h)-306, ghi hồ sơ #146 đã kết thúc chưa phán và
  #147 chưa phán. Gán số xác minh từ DB.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-306
  cho #101–#144; mọi run cron theo sched đều là case CA.

  | | Phương án A (đề xuất T7-307) |
  |---|---|
  | #144 | run sched-05:35 SUCCEEDED cf 6 — KHÔNG TÍNH (NHẠY) — FINAL §14.2(h)-306, T7 xác nhận |
  | #145 | run sched-08:35 TIMEOUT cf 5 — KHÔNG TÍNH (NHẠY) — đề xuất, parent phán FINAL |
  | #146 | run sched-11:35 SUCCEEDED cf 36 — CHƯA PHÁN (hồ sơ §2) |
  | #147 | run sched-14:35 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 58 |
  | SUCCEEDED | GIỮ 9 |
  | F-218 | 98 |
  | (c2) | 42 |
  | Họ CA | GIỮ 57 (đóng băng) |
  | Worker đổi muộn | 57 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 57 đề xuất ở §2 (#145 hist created =
  sched +154, worker created = claimed-cuối, khác nhau,
  root/shutdown; run có requeue/reattach sau restart
  09:37:22Z ghi nguyên số đo, không suy cơ chế). Run
  sched-14:35: hist NULL lúc đang chạy; worker hiện tại
  created = claimed = sched. Nếu khi kết thúc worker ≠
  hist và worker created = claimed-cuối → chuỗi thành 58;
  parent quyết. Giới hạn đứng: không bảng audit, không
  suy diễn cơ chế.
- (m) boot #317/#318/#319/khả-năng-boot-kế thuộc T2-307
  theo (q)-306. Run sched-14:35 dispatched trên boot hiện
  tại (btime 12:57:39Z, trước sched), chưa requeue tới
  lúc nộp; boot hiện tại còn sống nên chưa FINAL-eligible.
  T7 chỉ đo, không phán.
- **Boot hiện tại: btime 1797339459 = 12:57:39Z 15/12,
  boot_id `9d3ee1eb-e967-463f-bba9-25ac317702d7`, kernel
  7.0.0-56-generic.** Boot cuối đợt 306 theo §14.2(b)-306
  là #319 (f9fb0759, btime 11:43:19Z) — boot hiện tại khác
  boot_id nên khả năng reboot kế/boot kế, đánh số chính
  thức thuộc T01/T2/parent. Boot còn sống lúc nộp;
  0 reboot trong đợt tới lúc nộp (btime trước sched).

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (32 đường: repo-1 + hidden_files
  + /tmp + repo-1/hidden_files + hidden_files/round307-t4
  + hidden_files/round307-p3 + hidden_files/round306-t4 +
  hidden_files/round306-p3, mỗi nơi DECODE-ACTIVE +
  W1-ACTIVE + DECODE-MEASURING + W1-MEASURING) — kiểm vắng
  mặt trong cùng lệnh ghi ở mọi lần ghi của T7-307 bằng
  vòng lặp `{ [ ! -e "$m" ] || exit 1; }` từng marker
  (không in cảnh báo rồi ghi tiếp):
  - Gate #1: cùng exec mkdir kit + ghi appendix307.py +
    chạy appendix (21 check, 0 FAIL) 14:44:37Z — CLEAR
    32/32.
  - Gate #2: cùng exec ghi LIMITS này — CLEAR 32/32
    (thời điểm ở báo cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths, sau lần sửa
    LIMITS cuối (mtime ở báo cáo cuối).
  T7-307 KHÔNG chạy waiter (tránh log daemon-append trong
  cửa như caveat 271/272/275/276).
- **Tự khai process redirect stdout:** T7-307 không khởi
  process nền/redirect stdout nào còn sống; mọi lệnh chạy
  tiền cảnh và kết thúc trong cùng exec.
- Sổ ghi T7-307: hidden_files/round307-t7/appendix307.py
  (sau gate #1 CLEAR); file LIMITS này
  (docs/PHASE9_ROUND307_T7_LIMITS.md); .done + paths
  tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 —
  F-307-T7-* = 0.** Cửa mở sau khi T7 nộp thuộc
  T10/parent/P3/T4 phán FINAL. T7 không tự ghi chuỗi
  0-vi-phạm.

## §6. Tripwire (a) đếm #35 + prune + sub-60

- **Tripwire (a) đếm #35 (~14:42Z, muse.db trực tiếp,
  đúng 1 COUNT hợp lệ): claimed = finished = 0 hàng**
  toàn bảng job vcut-build-loop (57 hàng; oldest sched
  1796740551, newest 1797345351 = run sched-14:35), COUNT
  với `FILTER (WHERE worker_claimed_at_utc =
  finished_at_utc)` = 0. Đợt 273 đếm #1 = 0 … 306 #34 = 0
  (chuỗi đầy đủ ở T7-300 §6 + T7-301 §6 + T7-302 §6 +
  T7-303 §6 + T7-304 §6 + T7-305 §6 + T7-306 §6), đợt này
  #35 = 0. Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng
  (không đếm lại, không đọc trio).
- **Prune:** tổng GIỮ 57 dù +2 run kể từ lần đọc T7-306,
  oldest sched 1796718951 → 1796740551 (+21.600) — 2 hàng
  bị prune, cả hai thuộc sub-60 (cf 50 d617361b đúng
  caveat §14.2(h)-306 + cf 47 hàng kế). Hàng cũ nhất nay
  là 83213d9b cf 15 thuộc sub-60 — prune tiếp sẽ chạm
  sub-60 −1/−15; hai hàng kế cf 23/cf 12 đều thuộc sub-60.
- **Sub-60:** W306 FINAL **56/592** xác nhận khớp
  §14.2(h)-306. Đếm sống nay **56/536** = FINAL + run
  sched-08:35 cf-final 5 (1/5) + run sched-11:35 cf-final
  36 (1/36) − prune 2 hàng sub-60 (2/97), run sched-14:35
  chưa finished. W307 thuộc T1-307/parent (công thức:
  sống 56/536, run sched-14:35 cf-final Z < 60 →
  57/(536+Z); Z ≥ 60 → 56/536; trừ prune nếu chạm hàng
  sub-60 trước lúc chốt — hàng cũ nhất 83213d9b cf 15
  thuộc sub-60 nên prune kế tiếp trừ 1/15).

## §7. Nguồn + bàn giao

- Aggregate 306 §14.2 bản parent: neo chuỗi nhạy 57 /
  SUCCEEDED 9 / F-218 97 / (c2) 41 / worker 56 / họ 57 /
  tripwire #34 = 0 / W306 FINAL 56/592 / (q) parent-306 =
  145 — T7-307 xác nhận khớp từng số bằng muse.db tươi,
  0 lệch.
- T7-306 LIMITS: hồ sơ #145 chưa phán lúc đó + tripwire
  #34 — nay #145 phán đề xuất ở §1–§2 và #144 đã FINAL ở
  §14.2(h)-306 được T7-307 xác nhận độc lập.
- **Bàn giao đợt 308:** T7-308/parent phán CA #146 (run
  sched 11:35:51Z, rid
  `990183a9-cf44-4cfa-9209-ee6ed53b481e`, sched
  1797334551, hồ sơ §2) + CA #147 (run sched 14:35:51Z)
  khi kết thúc theo phương án A + tripwire (a) đếm #36 +
  theo dõi chuỗi đề xuất (nhạy 58, SUCCEEDED 9, F-218 98,
  (c2) 42, worker 57, họ 57) + sub-60 sống 56/536
  (83213d9b cf 15 nay là hàng cũ nhất toàn bảng, prune
  tiếp chạm sub-60 −1/−15).
- Kit: hidden_files/round307-t7/appendix307.py. Nộp 3 cờ:
  LIMITS này (docs/PHASE9_ROUND307_T7_LIMITS.md) +
  PHASE9_ROUND307_T7_LIMITS.md.done (0 B, sau lần sửa
  cuối) + paths-loop/phase9-round307-t7.txt
  (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done).
  KHÔNG PUSH.
