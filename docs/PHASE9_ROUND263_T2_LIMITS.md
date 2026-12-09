# PHASE9_ROUND263_T2_LIMITS.md
# T2-263 — (m) / ENOSPC / Replay — ĐỢT 263
# Mở đợt: 02:35:51Z 09/12/2026 (09:35:51 +07 09/12). Nộp: ~03:59Z (sau GO DECODE-263 03:25:11Z + W1 chết theo #54; xem §9).
# Boot lúc nộp: #235, boot_id a7258278-1fa8-4bb8-a2e3-01990d43d69f, btime 1796788427 = 03:53:47Z
#   (boot #232 ĐÃ CHẾT 01:47:21Z (reboot #52, parent (b)-262 phán REBOOT THẬT) → (m) #232 FINAL-eligible;
#    boot #233 ĐÃ CHẾT ~02:03:14Z (reboot #53 — T01-263 xác minh độc lập, parent CHƯA phán #53) → (m) #233 FINAL-eligible;
#    boot #234 ĐÃ CHẾT 03:53:47Z (reboot #54 GIỮA ĐỢT, parent CHƯA phán #54) → (m) #234 FINAL-eligible;
#    (m) #235 RAW = 1, xem §2.)
# MỌI phán quyết dưới đây là ĐỀ XUẤT cho parent — parent phán ở §14.2-263.
# Không tự nhận là quyết của parent. Không push GitHub, không release/tag.
# Kiểm MARKER trước MỌI lần ghi (6 đường: 3 W1 + 3 DECODE, round263-t4);
# mọi lần ghi trong đợt này đều qua gate263.require_clear() ngay trước open().
# Neo parent-262 (§14.2-262 bản parent thật, agg 58.449 B / b89f5c74, ĐỢT SẠCH #43):
# r262 = 14/30/30/29; 204–262 = 748/3.163/2.970/2.926; n (m) 120/142;
# ENOSPC chuỗi 133 / set 78 / consecutive 68 (sau #228/#229/#230 UNDETERMINED);
# chuỗi FULL 5 (sau #229 FULL FINAL); OUTAGE tổng GIỮ 23, gap max toàn cục 1.799,930 s;
# CA #94 = KHÔNG TÍNH (cf-final 18 s); chuỗi nhạy 6 → 7; SUCCEEDED 17 → 18;
# F-218 46 → 47; (c2) GIỮ 11.
# Phạm vi brief T2-263: (m) #232 FINAL + (m) #233 FINAL, ENOSPC #231/#232,
# Replay #230/#231, gap chéo cửa sổ 262. Cộng thêm §2: (m) #234 = 0 FINAL
# (boot #234 chết giữa đợt theo #54 — tiền lệ T2-262 phán (m) #231 FINAL khi
# #231 chết giữa đợt theo #51) + (m) #235 RAW = 1 (cho T2-264 — run 263 bị
# requeue sau #54). Cộng thêm §4: handoff ENOSPC #233/#234/#235.
# KHÔNG PHÁN LẠI (brief + parent (d)/(h)-262): (m) #230 = 1 FINAL,
# (m) #231 = 0 FINAL và CA #94 = KHÔNG TÍNH — parent đã phán; T2-263 chỉ
# xác minh độc lập + ghi nhận (§1/§2/§7). Bài học 262 (parent (p)(5)-262):
# T2-262 §7 cộng đôi chuỗi nhạy/SUCCEEDED (ghi 6→7/17→18 trong khi
# parent-261 đã phán 5→6/16→17) — T2-263 đối chiếu chuỗi với quyết (h)-262,
# một CA không được đếm 2 lần.

## §0. BOOT #232, #233 VÀ #234 ĐÃ CHẾT, #235 ĐANG SỐNG — VERDICT #232/#233/#234 FINAL-ELIGIBLE
- Kiểm trực tiếp lúc ~02:38–02:39Z (trước #54): `uptime -s` = 02:03:14Z, boot_id
  `1590cd9a-6ab3-4870-b090-83fc54fbc5d7` (KHỚP brief), `journalctl --list-boots`
  chỉ còn idx 0 = #234 (first entry 02:03:31Z). Boot #234 btime 1796781794.
- **REBOOT #53 (xác minh độc lập, parent CHƯA phán THẬT/KHÔNG):**
  #233 ĐÃ CHẾT ~02:03:14Z; boot mới #234, btime 1796781794 = 02:03:14Z.
  #233 sống 953 s (15m53s — 1796781794 − 1796780841). T01-263 xác minh độc lập KHỚP
  từng số (survey #234 12/12 + gap190-draft: btime, boot_id, `uptime -s`,
  `who -b`, journal chỉ idx 0, `/proc/1` 02:03:31.72Z, wtmp begins 02:03:31Z,
  /tmp WIPE). #53 xảy ra TRONG lượt parent đóng 262 (sau kiểm ổn định
  01:55:20Z của parent, trước/trong lúc parent swap 02:10:06Z — theo
  gap190-draft của T01-263). T2 chỉ ghi nhận btime/boot_id + (m) #234 RAW (§2);
  parent phán #53 THẬT/KHÔNG ở §14.2-263.
- **REBOOT #54 GIỮA ĐỢT (mới — xác minh độc lập 03:54–03:55Z, parent CHƯA phán
  THẬT/KHÔNG):** #234 ĐÃ CHẾT 03:53:47Z; boot mới #235, btime 1796788427 =
  03:53:47Z, boot_id `a7258278-1fa8-4bb8-a2e3-01990d43d69f` (kiểm trực tiếp:
  `uptime -s` = 03:53:47Z, `/proc/stat` btime 1796788427, `journalctl
  --list-boots` chỉ idx 0 = #235, first entry 03:54:05Z). #234 sống 6.633 s
  (110m33s; 02:03:14Z → 03:53:47Z). #54 xảy ra SAU GO DECODE-263 (03:25:11Z),
  trong lúc W1-263 đang mở (attempt1-1590cd9a chạy từ 03:40Z) — giết attempt
  W1 + toàn bộ daemon lan 1 của T9-263 + watcher kiếp 7 của T56-263 (chưa spawn
  lúc đó) + WIPE /tmp lần 2 trong đợt (xem §9). T01-263 ĐÃ NỘP LIMITS trước #54
  nên KHÔNG survey #235 — T01-264 survey #235 (parent quyết #54 ở §14.2-263).
- Boot #232 ĐÃ CHẾT 01:47:21Z (reboot #52, parent (b)-262: REBOOT THẬT) →
  (m) #232 FINAL-eligible (§1); ENOSPC #232 FINAL-eligible (§4);
  Replay #232 thuộc T2-264 (dữ kiện T56-262 §1/§3 + T5-263 DRAFT — xem §8/§9).
- Boot #233 ĐÃ CHẾT ~02:03:14Z (reboot #53) → (m) #233 FINAL-eligible (§2);
  ENOSPC #233 thuộc T2-264 (KHÔNG có driver nào trên #233 — xem §4/§9).
- Boot #234 ĐÃ CHẾT 03:53:47Z (reboot #54) → (m) #234 FINAL-eligible (§2);
  ENOSPC #234 thuộc T2-264 (relaunch 3, mid 43, close MẤT theo #54 — xem §4).
- Boot #235 CÒN SỐNG lúc nộp → (m) #235 chỉ ghi RAW = 1 (§2).
  Run mở đợt 263 `73bcb82d-ad5d-4173-9871-5c10f0d7b092` (job vcut-build-loop):
  dispatched eid 14386 @02:35:51.084360Z trên #234; **bị requeue lên #235**
  sau #54 (triple 14402/14403/14404 @03:54:43Z — xem §2). CA đợt 263 → T7-263
  phán khi run kết thúc (run còn chạy lúc T2 nộp).

## §1. (m) #232 = 1 — FINAL (ĐỀ XUẤT)
- Triple (kiểm độc lập qua muse.db, KHỚP TỪNG SỐ với parent (d)-262):
  eid 14357 `requeued_after_restart` @23:54:59.952236Z +
  eid 14358 `dispatched` @23:55:00.043951Z +
  eid 14359 `reattached_after_restart` @23:55:00.106550Z,
  run `31032eed-8f2a-4a81-922c-e080f2167ede` (run mở đợt 262, job vcut-build-loop).
  Legs python-verified vs btime #232 1796774046 (= 23:54:06Z): **53,952 / 54,044 / 54,107 ms**
  (tính trực tiếp từ timestamp muse.db: 53,952.236 / 54,043.951 / 54,106.550 ms).
- Truy vấn toàn cửa sổ #232 [23:54:06Z, 01:47:21Z): đúng **2** sự kiện recovery
  (`requeued/reattached`) — chính là triple trên, 1 run duy nhất (31032eed).
  Không có sự kiện recovery MUỘN nào cho run 31032eed sau eid 14359
  trong cửa sổ #232 (kiểm lại tới eid 14377 lúc 01:45:34Z — event cuối
  trước #52; triple tiếp theo là eid 14378 @01:48:07Z, thuộc #233, xem §2).
- Run 31032eed: dispatched lại eid 14358 @23:55:00.043951Z (restart trên #232);
  **succeeded, finished 1796781396 (= 01:56:36Z), claimed (worker_claimed_at_utc)
  1796781378, started 1796780887 (= 01:48:07Z, đổi từ 1796773151 lúc requeue #52),
  attempt 1, cf-final 18 s** (T2 kiểm trực tiếp `scheduler.job_runs` + eid 14381
  `succeeded` @01:56:36.205312Z — KHỚP parent (h)-262 từng số).
  CA #94 (run 31032eed) thuộc parent — T2 KHÔNG phán lại (xem §7).
- #232 chết 01:47:21Z (reboot #52; #232 sống 6.795 s) → FINAL-eligible.
- **→ (m) #232 = 1 FINAL (đề xuất). n (m) 120/142 → 121/143 nếu parent chấp nhận.**

## §2. (m) #233 = 1 — FINAL (ĐỀ XUẤT) + (m) #234 = 0 — FINAL (ĐỀ XUẤT) + (m) #235 RAW = 1 (CHO T2-264)
- **(m) #230 = 1 FINAL + (m) #231 = 0 FINAL: PARENT-262 ĐÃ PHÁN Ở (d); T2-263
  KHÔNG PHÁN LẠI** — chỉ ghi nhận + đồng thuận sau khi kiểm độc lập
  (triple #232 ở §1 cùng phương pháp; triple #230/#231 đã kiểm ở T2-262 §1/§2;
  T01-263 gap190-draft trích lại đúng (d)-262).
- **(m) #233 = 1 — FINAL (đề xuất):** triple (kiểm độc lập qua muse.db,
  KHỚP TỪNG SỐ với parent (d)-262): eid 14378 `requeued_after_restart`
  @01:48:07.210705Z + eid 14379 `dispatched` @01:48:07.262978Z +
  eid 14380 `reattached_after_restart` @01:48:07.295993Z,
  run `31032eed-8f2a-4a81-922c-e080f2167ede` (cùng run mở đợt 262 — bị requeue
  lần thứ hai, sau #51 rồi #52; run đang chạy xuyên cả hai reboot).
  Legs python-verified vs btime #233 1796780841 (= 01:47:21Z):
  **46,211 / 46,263 / 46,296 ms** (46,210.705 / 46,262.978 / 46,295.993 ms).
  Btime #233 1796780841: parent kiểm `/proc/stat` trong lượt đóng 262
  (parent (b)-262); T01-263 xác minh độc lập qua survey #234 + gap190-draft
  (#233 sống 953 s, 01:47:21Z → 02:03:14Z) — KHỚP.
- Truy vấn toàn cửa sổ #233 [01:47:21Z, 02:03:14Z): đúng **2** sự kiện recovery
  — chính là triple trên, 1 run duy nhất (31032eed). Không có recovery nào khác.
- #233 chết ~02:03:14Z (reboot #53; #233 sống 953 s) → FINAL-eligible.
  **→ (m) #233 = 1 FINAL (đề xuất). n (m) 121/143 → 122/144 nếu parent chấp nhận.**
  Đây là lần đầu hai boot liên tiếp cùng (m) = 1 trên cùng một run (31032eed
  bị requeue sau #51 rồi #52 — run sống xuyên 3 boot #231 → #232 → #233,
  finished 01:56:36Z trên #233).
- **(m) #234 = 0 — FINAL (đề xuất; boot chết giữa đợt theo #54):** truy vấn
  `scheduler.events` — **0** sự kiện `requeued_after_restart` /
  `reattached_after_restart` trong cửa sổ #234 [02:03:14Z, 03:53:47Z):
  các event trong cửa sổ (eids 14386 → 14401) là reconciled / dispatched /
  succeeded bình thường, không recovery. Truy vấn `scheduler.job_runs` —
  0 run có `started_at_utc < 1796781794` VÀ (`finished_at_utc IS NULL` HOẶC
  `finished_at_utc > 1796781794`) mà chưa finished trước #53: run 31032eed
  finished 01:56:36Z (6m38s TRƯỚC #53); run mở đợt 263 `73bcb82d` dispatched
  02:35:51Z, 32m37s SAU #53, KHÔNG bị requeue trên #234. T01-263 xác minh
  độc lập KHỚP (gap190-draft: "KHÔNG có triple requeue quanh #53").
  #234 chết 03:53:47Z (reboot #54; #234 sống 6.633 s) → FINAL-eligible
  (tiền lệ T2-262 phán (m) #231 FINAL khi #231 chết giữa đợt theo #51).
  **→ (m) #234 = 0 FINAL (đề xuất). n (m) 122/144 → 122/145 nếu parent
  chấp nhận** (0 không đổi tử số, chỉ +1 mẫu số theo quy ước đứng).
- **(m) #235 RAW = 1 — CHƯA FINAL (boot còn sống; T2-264 phán FINAL khi #235 chết):**
  triple (kiểm độc lập qua muse.db sau #54, 03:54Z): eid 14402
  `requeued_after_restart` @03:54:43.240219Z + eid 14403 `dispatched`
  @03:54:43.360121Z + eid 14404 `reattached_after_restart` @03:54:43.431048Z,
  run `73bcb82d-ad5d-4173-9871-5c10f0d7b092` (run mở đợt 263 — chính run của
  worker này). Legs python-verified vs btime #235 1796788427 (= 03:53:47Z):
  **56,240 / 56,360 / 56,431 ms** (56,240.219 / 56,360.121 / 56,431.048 ms).
  `job_runs`: run 73bcb82d status `running`, attempt 1,
  started 1796788483 (= 03:54:43Z, đổi từ 1796783751 lúc requeue),
  finished NULL, claimed 1796783751 (= sched, KHÔNG đổi).
  **→ (m) #235 RAW = 1 (chưa FINAL).**

## §3. ENOSPC #231 = UNDETERMINED — FINAL (ĐỀ XUẤT)
- Điểm đo (driver T9-262 lan 1, T2 kiểm trực tiếp `driver.out` +
  `headroom-log.txt` trong kit round262-t9): relaunch-262-231 = **3**
  @23:40:30Z (boot=d958ab63, headroom = **0**, cap 30.000, ceiling 64.256).
- **mid/close: KHÔNG ĐO ĐƯỢC** — mid-262-231 (~01:05Z) + close-262-231 (~02:30Z)
  MẤT theo #51: driver-231 (pid 3204) chết 23:54:06Z theo reboot #51, trước cả
  hai mốc. `driver.out` (592 B, mtime 01:35Z = FREEZE merge) dừng ở
  relaunch-262-232/mid-262-232 — không có dòng close-262-231 nào; grep toàn
  `round262-t9/` + `round262-t56/` + `round262-t5/` không thấy dòng
  `close-262-231` nào ngoài script `t9-262-driver-231.sh` + `START.txt`
  (cả hai chỉ HẸN mốc close). Journal #231 ĐÃ MẤT theo #51.
- Giá trị cuối đo được trên #231 = **3** (@23:40:30Z); giá trị lúc chết
  (23:54:06Z) không xác định được → verdict UNDETERMINED theo tiền lệ
  #228/#229/#230 (parent (e)-262).
- **Chuỗi 133 → 134; set 78 → 79; consecutive 68 → 69.**
  (Từ neo parent-262 (e) sau #230: chuỗi 133 / set 78 / consecutive 68.)
- EDQUOT #231 = **0 lần mới đo được** (không có driver nào đo trước khi
  #231 chết). KHÔNG gộp EDQUOT vào chuỗi ENOSPC (parent (e)-262).

## §4. ENOSPC #232 = UNDETERMINED — FINAL (ĐỀ XUẤT)
- Điểm đo (driver T9-262 lan 2, T2 kiểm trực tiếp `driver.out` +
  `headroom-log.txt`): relaunch-262-232 = **18** @00:35:33Z (boot=f0926429,
  headroom = **2**, cap 30.000, ceiling 64.256; DEFERRED 39× — marker DECODE
  cũ sót lại + W1; gate-clear 00:35:33Z) → mid-262-232 = **43** @01:05:16Z
  (headroom = **0**; tăng +25 trong ~30 phút, cadence ~72 s).
- **close: KHÔNG ĐO ĐƯỢC** — close-262-232 (~02:30Z) KHÔNG CHẠY:
  driver-232 (pid 4086, lan 2, chạy từ /tmp) chết 01:47:21Z theo reboot #52,
  trước mốc close ~43 phút. `driver.out` dừng ở mid-262-232 (mtime 01:35Z);
  grep toàn `round262-t9/` + `round262-t56/` + `round262-t5/` không thấy dòng
  `close-262-232` nào ngoài script + `START.txt` (chỉ HẸN mốc). `ps` lúc
  02:40Z: process driver-232 ĐÃ CHẾT (0 kết quả). T9-263 xác nhận độc lập
  (START.txt 02:39:41Z: "ENOSPC #232 close LOST (driver-232 died ~01:47:21Z
  with #52, before close ~02:30Z)").
- Giá trị cuối đo được trên #232 = **43** (@01:05:16Z); giá trị lúc chết
  (01:47:21Z) không xác định được → verdict UNDETERMINED theo cùng tiền lệ như §3.
- **Chuỗi 134 → 135; set 79 → 80; consecutive 69 → 70.**
  (Từ §3 sau #231: chuỗi 134 / set 79 / consecutive 69.)
- EDQUOT #232 = **0 lần mới đo được** (parent (e)-262). Nếu parent chấp nhận
  cả §3+§4: **chuỗi ENOSPC 133 → 135; set 78 → 80; consecutive 68 → 70**
  (2 boot UNDETERMINED liên tiếp).
- **Handoff ENOSPC #233/#234/#235 (cho T2-264):** ENOSPC #233 = ALL LOST —
  không có driver nào chạy trên #233 (T9-263 START.txt xác nhận; T9-263
  relaunch daemon thẳng lên #234 sau #53); dự kiến UNDETERMINED.
  ENOSPC #234: driver-234 (T9-263) relaunch-263-234 = **3** @02:39:41Z
  (boot=1590cd9a, headroom 0) → mid-263-234 = **43** @03:26:02Z
  (boot=1590cd9a — T2 kiểm trực tiếp `driver.out` round263-t9 sau #54);
  close MẤT theo #54 (driver-234 chết 03:53:47Z); dự kiến UNDETERMINED.
  ENOSPC #235: driver-235 (T9-263 relaunch sau #54) relaunch-263-235 = **0**
  @03:55:40Z (boot=a7258278 — T2 kiểm trực tiếp `driver.out` round263-t9
  sau #54); mid/close thuộc T2-264.

## §5. Replay #230 = FULL — FINAL (ĐỀ XUẤT; T5-263 LÀ THẨM QUYỀN — XEM CAVEAT)
- **Bracket replay #230 (T56-261 §1, T2-263 ghi nhận):** (boot+1m55s, boot+14m41s]
  = 21:49:38Z (`startup packages configure`) → 22:02:24Z (`libc-bin` cuối,
  gstreamer1.0-tools 22:02:19Z); dpkg 2 → 1.569 dòng md5 `80bcaef1`;
  cache 181 → 192; lists 3 → 64; gst 0 → 269; **KHÔNG repair**
  (replay tự đủ — nhanh hơn #229: 14m41s vs 22m02s tới libc-bin cuối).
- **Xác minh độc lập của T2-263 trên đĩa (không qua T56/T5):**
  (a) `replay-watch-261.log` (kiếp 4, pid 5166, spawn 21:50:37Z trên #230):
  **178 poll** boot=6dba31e3; **153 poll SAU REPLAY_DONE 22:03:14Z, TẤT CẢ
  giống hệt nhau** (dpkg 1.569/md5 `80bcaef1`, apt=[] apt2=[] dpkg=[],
  gst 269, cache 192, lists 64) — 0 lệch (tính cả poll @22:03:14Z đúng
  thời điểm REPLAY_DONE); 25 poll TRƯỚC REPLAY_DONE: 24 lệch + 1 khớp
  @22:02:44Z; tổng poll ổn định = **154**. Poll cuối 23:26:30Z (linger
  453 s TRƯỚC #50 — cùng khoảng im lặng daemon trước #50, xem T2-262 §3).
  Ổn định 22:03:14Z → 23:26:30Z (~83 phút). Log 240 dòng / md5 `4967f75c`
  — KHỚP T56-262 §3.
  **Đính chính số đếm — T5-262 §7/§1a ghi "178 poll viết, 24 lệch TRƯỚC
  REPLAY_DONE, 152 poll SAU REPLAY_DONE 0 lệch" là CỘNG SAI** (24 + 152 =
  176 ≠ 178): đúng 25 trước (24 lệch + 1 khớp @22:02:44Z) + 153 sau
  (0 lệch) = 178; tổng ổn định 154 (không phải 152). T2-263 đếm lại trực
  tiếp từ log (poll @22:03:14Z đúng mốc REPLAY_DONE là poll thứ 153 sau)
  — KHỚP đính chính của T5-263 DRAFT §1a. Verdict FULL KHÔNG đổi.
  (b) md5 trực tiếp 5 file `round261-t56/`: verify
  `t56-postboot-verify-6dba31e3.log` 816 B / `fb3aaeb9` (PASS, 22:07Z) +
  poll2 `t56-postboot-poll2-6dba31e3.log` 816 B / `fb3aaeb9` + watcher
  check-only `t5-postboot-poll0-6dba31e3.log` 816 B / `fb3aaeb9` —
  **ba nguồn byte-identical**; poll0 `t56-postboot-poll0-6dba31e3.log`
  1.146 B / `6a7f3b18` (FAIL lúc replay live); cờ `POSTBOOT_PASS-6dba31e3`
  1.129 B / `d6f5c57f` (ghi 22:07:44Z) — **KHỚP parent (p)(7)-262**
  (đính chính số/md5 cờ: "956 B / 7d6115fa" là cờ #226). KHỚP T56-261 §1
  + T5-262 §7 từng số.
  (c) dpkg.log #230 ĐÃ MẤT theo #50 (file hiện tại thuộc #235) nên bracket
  không đếm lại được từ đĩa — bằng chứng còn lại: watcher log (178 poll,
  153 sau REPLAY_DONE 0 lệch) + poll0/verify/poll2/check-only trên đĩa +
  bracket T56-261 §1 (cùng mẫu caveat #229 ở T2-262 §5 — parent (f)-262
  đã chấp nhận FULL).
- **Lists 64 — KHÔNG đổi verdict:** lists #230 = 64, khác #232 (37) nhưng
  theo T5-260 §1c + parent (f)-260, lists không phải tiêu chí ổn định
  (các boot FULL trước: #224: 32, #225: 71, #221: 75, #226: 37, #227: 37,
  #229: 64).
- **CAVEAT — T5-263 CHƯA NỘP LIMITS chính thức lúc T2-263 chốt — chỉ có DRAFT
  (58.596 B, `PHASE9_ROUND263_T5_LIMITS-DRAFT.md` trong kit round263-t5, T2 đọc
  trực tiếp; T5 viết lại nháp sau #54, mtime 03:55Z): T5-263 DRAFT phán Replay
  #230 = FULL + Replay #231 = KHÔNG XÁC ĐỊNH ĐƯỢC — KHỚP T2-263 từng verdict
  (§5/§6). Nếu bản chính thức của T5-263 khác nháp, parent lấy T5-263 làm
  chuẩn (T5 là thẩm quyền Replay).**
- **→ Replay #230 = FULL FINAL (đề xuất). Chuỗi FULL 5 → 6.**
  POSTBOOT #230 = PASS FINAL thuộc parent (g)-262 đã phán (T56-262 xác nhận).

## §6. Replay #231 = KHÔNG CÓ SỐ LIỆU HOÀN TẤT — KHÔNG XÁC ĐỊNH ĐƯỢC (ĐỀ XUẤT)
- **Replay #231 VẪN CHẠY ở quan sát cuối, boot chết trước khi có bằng chứng
  hoàn tất:**
  (a) `replay-watch-262.log` (kiếp 5, pid 6715, spawn 23:42:39Z trên #231):
  START 23:42:39Z boot=d958ab63, init dpkg 2 dòng md5 `a2fe4cab`,
  cache 192, lists 3, gst 0. **8 poll viết** 23:42:39Z → 23:49:45Z; 7 poll
  đầu dpkg 2 dòng (apt-get pid 1791 đang chạy, replay kẹt ở pha configure);
  poll cuối 23:49:45Z dpkg **1.388** dòng md5 `f8b6ca33`, apt=[17746],
  gst 269, cache 192, lists 66 — replay ĐANG CHẠY, CHƯA XONG.
  **KHÔNG có dòng REPLAY_DONE nào cho boot=d958ab63** (dòng REPLAY_DONE
  duy nhất trong log là cho f0926429 #232, 00:27:18Z). Log 164 dòng /
  md5 `f901449a` (T2 md5sum trực tiếp).
  (b) Grep toàn bộ kit round262-t56: **0** cờ `POSTBOOT_PASS-d958ab63`,
  0 verify, 0 poll1/poll2 cho #231. poll0
  `t56-postboot-poll0-d958ab63.log` 1.146 B / `f45a268a` (FAIL 23:42:15Z,
  boot+8m12s — KHỚP T56-262 §1).
  (c) T56-262 §1: dpkg **1.449** dòng lúc 23:50:33Z, apt-get pid 18899 vẫn
  chạy — T2-263 KHÔNG đếm lại được từ đĩa (dpkg.log #231 ĐÃ MẤT theo #51;
  file hiện tại thuộc #235); con số phù hợp quỹ đạo watcher
  (1.388 @23:49:45Z → 1.449 @23:50:33Z, +61 dòng trong 48 s) nên ghi nhận.
- Boot #231 chết 23:54:06Z — **đuôi mù 3m33s (261 s)** sau quan sát cuối
  (23:50:33Z); không có bằng chứng nào cho thấy replay hoàn tất trong đuôi
  mù đó (watcher kiếp 5 chết theo #51; các poll trong cửa D1a [23:49:46Z, ...]
  bị bỏ qua không ghi — vắng poll sau 23:49:45Z là do skip cửa DECODE,
  KHÔNG phải bằng chứng replay xong).
- **→ Replay #231 = KHÔNG XÁC ĐỊNH ĐƯỢC (UNDETERMINED — đề xuất).**
  Chuỗi FULL KHÔNG tính #231 (tiền lệ #228 ở T5-262 §1c / parent (f)-262:
  boot không có verdict xác định không làm gãy chuỗi).
  **Lưu ý cho parent — hai cách đọc:** (i) UNDETERMINED (T2 đề xuất):
  replay đang chạy ở quan sát cuối + đuôi mù 261 s không loại trừ khả năng
  hoàn tất — T5-263 DRAFT: "đuôi mù 261 s đủ dài để replay hoàn tất theo tốc
  độ đo được"; cùng mẫu POSTBOOT #231 = UNDETERMINED (parent (g)-262: chỉ
  poll0 FAIL, không verify). (ii) KHÔNG FULL: quan sát cuối cho thấy chưa
  xong + 0 bằng chứng hoàn tất — nếu parent chọn cách đọc này, chuỗi FULL
  **GÃY 5 → 0** (thay vì 5 → 6). T2-263 ghi rõ cả hai; T5-263 là thẩm quyền
  Replay — nếu T5-263 phán khác, parent lấy T5-263 làm chuẩn.
- **CAVEAT — T5-263 CHƯA NỘP LIMITS chính thức lúc T2-263 chốt — chỉ có DRAFT
  (58.596 B, T2 đọc trực tiếp; xem §5): T5-263 DRAFT phán Replay #231 =
  KHÔNG XÁC ĐỊNH ĐƯỢC — KHỚP T2-263. Nếu bản chính thức khác nháp, parent
  lấy T5-263 làm chuẩn.**

## §7. GAP CHÉO CỬA SỔ 262 — KHÔNG CÓ OUTAGE MỚI
- **Cửa sổ đầy đủ đợt 262 [23:35:51Z, 02:35:51Z): 37 event eids 14349 → 14385,
  liên tục, KHÔNG hole** (T2 đếm trực tiếp; kiểm mở rộng tới eid 14386 lúc
  02:35:51Z — dispatched run mở đợt 263 — vẫn liên tục). Gap max TRONG cửa sổ:
  **1.799,692 s** (eid 14368 → 14369, 00:45:34.368541Z → 01:15:34.060953Z)
  **< ngưỡng 1.900 s**. Các gap lớn tiếp: 1.580,019 s (14362→14363);
  1.579,867 s (14371→14372); 1.233,982 s (14359→14360); 1.217,132 s
  (14384→14385); 1.137,600 s (14381→14382, chứa reboot #53); 565,854 s
  (14356→14357, chứa reboot #51); 508,909 s (14380→14381). Tất cả đều là
  cadence `reconciled` thưa bình thường của scheduler (không có run nào được
  lên lịch trong khoảng trống) — KHÔNG phải outage.
- Gap max cửa sổ 262 (1.799,692 s) nhỏ hơn gap max toàn cục 1.799,930 s
  (cửa sổ 259, parent (h)-260) đúng **0,238 s** — gap max toàn cục KHÔNG đổi.
- **CA #94 (GHI NHẬN — PARENT ĐÃ PHÁN Ở (h)-262):** run 31032eed SUCCEEDED,
  sched 1796772951, claimed 1796781378, finished 1796781396,
  **cf-final = 18 s < 60** (luật CA đứng: cf ≥ 60 mới TÍNH). Chuỗi nhạy
  **6 → 7**; chuỗi SUCCEEDED **17 → 18**; họ CA GIỮ 57 = 32S/17T/8F;
  **F-218 46 → 47** (case #47 = 31032eed); chuỗi liên tiếp 26 → 27;
  (c2) GIỮ 11. T2 kiểm lại trực tiếp `scheduler.job_runs` + eid 14381 —
  KHỚP parent (h)-262 từng số. T2-263 KHÔNG phán lại CA #94 và KHÔNG cộng
  thêm: parent (h)-261 đã phán 5 → 6 / 16 → 17 (đã chốt ở 261); CA #94 ở
  (h)-262 mới là 6 → 7 / 17 → 18 (bài học 262 — T2-262 §7 cộng đôi).
- **Gap chéo cửa sổ (reboot transitions):** #51: 14356 `succeeded`
  @23:45:34.098603Z (#231) → 14357 `requeued` @23:54:59.952236Z (#232) =
  565,854 s (btime #232 23:54:06Z nằm trong); #52: 14377 `succeeded`
  @01:45:34.297632Z (#232) → 14378 `requeued` @01:48:07.210705Z (#233) =
  152,913 s (btime #233 01:47:21Z nằm trong); #53: 14381 `succeeded`
  @01:56:36.205312Z (#233) → 14382 `reconciled` @02:15:33.805459Z (#234) =
  1.137,600 s (btime #234 02:03:14Z nằm trong; downtime 01:56:36Z →
  02:03:14Z = 398,795 s không có event vì không có run nào được lên lịch —
  run tiếp theo là heartbeat 02:15:33Z). Cả ba đều < 1.900 s và đều giải
  thích được bằng reboot + cadence scheduler — **không gap nào là outage**.
- **→ OUTAGE KHÔNG MỚI (tổng GIỮ 23).** T7-263 phán chính thức trên cửa sổ
  đầy đủ đợt 263; T2 chỉ tự kiểm chéo, không thay quyền T7.

## §8. ĐỐI CHIẾU CÁC LUỒNG KHÁC (đọc lần cuối 03:57Z, sau #54)
- **T01-263 (ĐÃ NỘP, LIMITS 52.300 B / `d64b0801`, .done):** survey #234 12/12 +
  gap190-draft (T2 đọc trực tiếp): btime #234 1796781794, boot_id
  `1590cd9a-6ab3-4870-b090-83fc54fbc5d7`, #233 sống **953 s** (15m53s),
  (m) #234 RAW = 0, không run nào đang chạy lúc #53 — KHỚP T2 §0/§2 từng số.
  T01 KHÔNG phán reboot #53 THẬT/KHÔNG (parent quyết). **Đính chính (1) —
  gap190-draft ghi "#233 sống 5.833 s" là SAI SỐ HỌC** (đúng 953 s =
  1796781794 − 1796780841; chính LIMITS T01-263 dòng 10/71/183/191 ghi đúng
  953 s — chỉ bản nháp GAP sai; T01 sửa trước khi append GAP §190).
  Boot #233: btime 1796780841, boot_id `9ca26ded-11bf-414a-b92f-b064f475b3f0`
  (T01-263 LIMITS dòng 10, trích parent kiểm `/proc/stat` trong lượt đóng 262).
  T01-263 nộp trước #54 nên KHÔNG survey #235 — T01-264 survey #235.
- **T7-263 (ĐÃ NỘP, LIMITS 26.202 B / `2d6f5967`, .done):** CA #95 CHƯA PHÁN
  (run 73bcb82d đang chạy; T7-264/parent phán khi run kết thúc); CA #94
  KHÔNG TÍNH kiểm lại KHỚP parent (h)-262 (cf 18 s; nhạy 6 → 7; SUCCEEDED
  17 → 18; F-218 46 → 47; (c2) GIỮ 11 — KHÔNG cộng đôi, xem §7); (m) #232/#233
  kiểm lại độc lập KHỚP parent (d)-262 từng số (triple + legs + cửa sổ chỉ
  đúng 1 triple mỗi boot; n (m) 120/142 → 121/143 → 122/144) — KHỚP T2 §1/§2
  từng số. T7 dùng nhãn "triple #52" (= requeue sau #51 = triple (m) #232
  của T2) và "triple #53" (= requeue sau #52 = triple (m) #233 của T2).
  **Đính chính (2) — T7-263 §5 ghi boot #233 là boot_id `f0926429-...` là
  SAI NHÃN** (`f0926429` là boot_id của #232 — chính T7 §5 bullet sau ghi
  đúng cho #232); đúng boot #233 là `9ca26ded-11bf-414a-b92f-b064f475b3f0`
  (T01-263 LIMITS dòng 10). Chỉ sai nhãn trong văn bản — legs/triple/verdict
  của T7 không đổi. T7 tự đính chính 1 lỗi số học của chính mình trong §3
  (finished tính nhầm 01:43:16Z → đúng 01:56:36Z; cf vẫn 18 s).
  T7-263 nộp trước #54 — CA #95 vẫn CHƯA PHÁN (run 73bcb82d bị requeue sau
  #54, vẫn running; T7-264 phán khi run kết thúc).
- **T1-263 (ĐÃ NỘP, LIMITS 12.536 B / `e76ca7e6`, .done):** backfill đọc #12 —
  revert VẪN ĐỨNG (lần thứ 9 liên tiếp NULL sau REVERT #2); phantom 16 → 15
  (run 5e330e79 bị PRUNE, không phải lật trạng thái); sub-60 W263 = 32 run /
  tổng cf 401 (đừng lấy nhầm W262 = 31/383); run 31032eed cf 18 — KHỚP
  verdict CA #94 của parent-262, T1 không phán lại. **Đính chính (3) —
  T1-263 §3 ghi sai giờ run 31032eed:** "started 1796780887 (= 02:28:07Z)",
  "claimed 1796781378 (= 02:36:18Z)", "finished 1796781396 (= 02:36:36Z)"
  đều **+40 phút** (đúng: 01:48:07Z / 01:56:18Z / 01:56:36Z — T2/T7 kiểm
  trực tiếp từ timestamp ISO); và "requeue sau reboot #53" là **SAI NHÃN**
  (requeue 01:48:07Z là sau reboot #52; #53 lúc 02:03:14Z không chạm run này
  vì run đã finished 01:56:36Z). cf 18 s vẫn đúng (hiệu số không đổi) —
  verdict CA #94 KHÔNG TÍNH không đổi.
- **T5-263 (CHƯA NỘP LIMITS chính thức lúc T2 chốt — chỉ có DRAFT 58.596 B,
  `PHASE9_ROUND263_T5_LIMITS-DRAFT.md`, T2 đọc trực tiếp; nháp viết lại sau
  #54, mtime 03:55Z):** Replay #230 = FULL (đề xuất FINAL; chuỗi FULL 5 → 6) +
  Replay #231 = KHÔNG XÁC ĐỊNH ĐƯỢC (đề xuất; chuỗi FULL GIỮ 6) — KHỚP T2 §5/§6
  từng verdict; T5 đính chính số đếm T5-262 (25 trước + 153 sau = 178, ổn định
  154 — xem §5(a)). Pin #231 = KHÔNG GHIM (đề xuất FINAL; 0 CEIL, 15 mẫu
  main/13 mẫu live, mẫu cuối 61,21%/58,00% CEIL, gap 38,79%/42,00%; C1–C4 ĐẠT);
  pin #232 = KĐDK; pin #233 = KHÔNG CÓ SỐ LIỆU. E-247 GIỮ 11. RAM-min 262 đầy
  đủ = 311.584 main / 316.380 live (= frozen, 0 mẫu sau freeze). B2 #73 đầy
  đủ = 480 (= frozen; #231 111 + #232 369). Live #81 đầy đủ = KHÔNG ĐẠT
  (113 mẫu; tổng live = 8.523 + 113 = 8.636 — đúng tổng live #81 của parent
  (f)-262, KHÁC tổng live 261 đầy đủ 8.523; đừng lấy nhầm). ENOSPC #231/#232/#233:
  T5 chỉ ghi nhận số thô (relaunch 3 / 18 → 43 / ALL LOST) — chờ T2-263 phán
  FINAL. (m) #234 RAW = 0 (T01 xác minh). T5 DRAFT cũng bàn giao Replay #232
  cho T2-264/T5-264 (watcher kiếp 6: 147 poll, 0 lệch khỏi 1.569/`f5ed89d2`;
  REPLAY_DONE 00:27:18Z) — KHỚP handoff §8 của T2.
- **T9-263 (CHƯA NỘP LIMITS lúc T2 chốt):** daemon lan 1 trên #234 (START 02:39:41Z;
  sampler pid 4669, b2watch 4670, autotrigger-live 4671, marker-watch 4672,
  driver-234 pid 4673); driver-234 relaunch-263-234 = **3** @02:39:41Z
  (headroom 0 — T2 kiểm trực tiếp `driver.out`); ENOSPC #232 close LOST +
  ENOSPC #233 ALL LOST (xác nhận độc lập cho §4). **Caveat nhỏ — T9-263
  START.txt ghi btime "1796775794": SAI số epoch** (đúng 1796781794 =
  02:03:14Z; giờ đọc được + boot_id `1590cd9a` đều đúng; lệch 6.000 s —
  chỉ sai con số trong văn bản, không đổi verdict nào). **Sau #54 (T2 kiểm
  03:55Z):** driver-234 mid-263-234 = **43** @03:26:02Z; driver-235 đã
  relaunch 03:55:40Z (relaunch-263-235 = **0**); daemon lan 1 chết theo #54.
- **T56-263 (CHƯA NỘP LIMITS lúc T2 chốt):** watcher kiếp 7 respawn 03:56:07Z
  trên #235 (pid 2789, boot=a7258278, init dpkg 2 / `79e0aab3`, cache 123,
  lists 3, gst 0 — T2 kiểm trực tiếp `replay-watch-263.log`, 57 dòng /
  md5 `4dff13d4`); log chứa 51 poll #234, cuối 03:54:17Z dpkg **889** dòng
  (replay #234 CHƯA XONG lúc #234 chết — T5-264 phán); cờ
  `POSTBOOT_PASS-1590cd9a` 1.489 B (ghi 03:39Z) + verify 907 B (03:39Z) có
  trên đĩa — T56-263 xác nhận POSTBOOT #234 FINAL. Dữ kiện Replay #232
  T5-263 DRAFT đã kiểm: REPLAY_DONE 00:27:18Z boot+33m12s, 147 poll 0 lệch
  (xem handoff dưới).
- **T4-263 (CHƯA NỘP LIMITS lúc T2 chốt):** W1-263 ĐÃ MỞ lúc 03:40:53Z (cả 3
  marker W1-ACTIVE PRESENT; attempt1-1590cd9a chạy từ 03:40Z) nhưng **#54
  giết attempt1 lúc 03:53:47Z** — lúc T2 chốt (03:57Z) không còn process
  attempt nào, không còn marker W1/DECODE nào (gate CLEAR). Yên #128 + W1
  thuộc T4-263 (T4 relaunch sau #54 hay không — T4-263/T10 quyết).
  **gate263.sh ĐÃ SỬA — trỏ đúng round263-t4** (`W="$H/round263-t4"`, dòng 7;
  kiểm 6 marker như gate262) — đính chính (p)(12)-262 đã xong (T4-262 dùng
  gate262.sh trỏ nhầm round261-t4).
- **P3-263 (ĐÃ NỘP, LIMITS + .done):** DECODE-263: S1 [02:45:23Z, 02:48:21Z],
  driver bắt đầu 02:48:25Z (trong G1), GO **03:25:11Z**; đề xuất DECODE
  129 → 130 (1 F — T9 qua D1; parent phán). T2 nộp sau GO (xem §9).
- **T10-263 (đang chạy):** kit có count-263-prelim.txt + count-263-t10.py
  (đếm sơ bộ); aggregate 263 chưa có lúc T2 chốt.
- **Ghi chú cho T2-264:** (m) #235 RAW = 1 (§2 — triple 14402/03/04, legs
  56,240/56,360/56,431 ms; run 73bcb82d) + (m) #234 = 0 FINAL (T2-263 đề xuất,
  §2 — T2-264 KHÔNG phán lại) + ENOSPC #234 (relaunch-263-234 = 3 @02:39:41Z,
  mid-263-234 = 43 @03:26:02Z, close MẤT theo #54 — dự kiến UNDETERMINED) +
  ENOSPC #235 (relaunch-263-235 = 0 @03:55:40Z; mid/close thuộc T2-264) +
  Replay #232/#233 (T5-264 phán; dữ kiện #232: T56-262 §1/§3 — bracket
  (boot+58s, boot+6m26s] = 23:55:04Z → 00:00:32Z, dpkg 2 → 1.569 `f5ed89d2`,
  cache 192, lists 37, gst 0 → 269, KHÔNG repair; verify PASS 00:02:33Z
  boot+8m27s md5 `680acbda`, poll2 + watcher check-only byte-identical; cờ
  POSTBOOT_PASS-f0926429 1.080 B / `0695831e`; watcher kiếp 6 REPLAY_DONE
  00:27:18Z boot+33m12s, 147 poll 0 lệch — T5-263 DRAFT; dữ kiện #233:
  KHÔNG CÓ SỐ LIỆU — 0 watcher poll trên #233 — T5-263 DRAFT) + Replay #234
  (T5-264 phán; watcher kiếp 7: 51 poll #234, cuối 03:54:17Z dpkg 889,
  replay chưa xong lúc #234 chết) + pin #234 (T5-264) + POSTBOOT #234
  (T56-263 xác nhận FINAL; cờ 1.489 B 03:39Z) + (m) #235 FINAL khi #235 chết.
  Neo chuỗi nếu parent chấp nhận §1+§2+§3+§4+§5: n (m) 122/145; ENOSPC 135 /
  set 80 / consecutive 70; FULL 6 (nếu parent chọn cách đọc (ii) ở §6 thì
  FULL GÃY 5 → 0); OUTAGE tổng GIỮ 23.
  **Tổng live đúng của 261 đầy đủ là 8.523** (parent (p)(6)-262 đính chính;
  "8.637" trong T5-262 §5b/§11 + T4-262 §0 là SAI do đếm đôi 114 mẫu frozen)
  — T2-263 KHÔNG lặp lại con số sai này; đối chiếu RAM-min/B2/live với
  T5-263/T9-263 theo 8.523.

## §9. KIT + CỜ NỘP
- Kit `hidden_files/round263-t2/` (chọn lọc): gate263.py (gate 6 marker,
  round263-t4); write-limits263.py (writer kèm gate); m230-verify263.log
  (log xác minh: triple muse.db, legs, gap, ENOSPC, Replay #230/#231 +
  addendum #54).
- Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND263_T2_LIMITS.md`, (2) cùng tên +
  `.done` (0 B, tạo SAU khi LIMITS chốt), (3)
  `repo-1-push/paths-loop/phase9-round263-t2.txt` (NUL-delimited, trailing NUL,
  chỉ file text — LIMITS + .done).
- Gate tuân thủ: mọi lần ghi trong đợt này đều qua gate263.require_clear()
  ngay trước open(). Nháp LIMITS + log xác minh soạn trong /tmp TRƯỚC GO
  (trong cửa DECODE, ghi trung gian chỉ ra /tmp theo luật); LIMITS viết
  SAU GO DECODE-263 (03:25:11Z) — W1-263 mở 03:40Z rồi CHẾT theo #54
  (03:53:47Z); lúc nộp không còn marker nào (gate CLEAR).
- **Provenance — /tmp WIPE + REBOOT #54 (ghi trung thực):** reboot #54
  (03:53:47Z) giết waiter của T2 (SIGTERM ~03:54Z) và WIPE /tmp — bản nháp
  LIMITS + log xác minh + gate263.py + write-limits263.py gốc đều mất
  (cùng mẫu #51 ở T2-262 §9(b)); T2 viết lại cả bốn từ context của chính T2
  (nội dung gốc của T2, không số liệu mới bịa thêm; mọi số đã kiểm lại sau
  #54 hoặc giữ nguyên từ lần kiểm trước wipe: legs #232/#233/gap/ENOSPC/
  Replay #230/#231 kiểm trực tiếp 02:38–02:41Z trước wipe; (m) #234/#235,
  boot #235, driver-234/235, watcher kiếp 7 kiểm lại mới 03:54–03:57Z sau
  #54 — xem log xác minh).
- Ghi chú cho parent (không thuộc brief T2-263, parent xử lý ở main chat):
  (a) (m) #232 = 1 FINAL + (m) #233 = 1 FINAL + (m) #234 = 0 FINAL (đề xuất)
  là verdict FINAL T2-263 phán trọn vẹn trong đợt này (§1/§2); ENOSPC
  #231/#232 = UNDETERMINED FINAL (§3/§4) và Replay #230 = FULL FINAL (§5)
  là đề xuất FINAL — parent quyết ở §14.2-263. (b) Replay #231 KHÔNG XÁC
  ĐỊNH ĐƯỢC (§6) — hai cách đọc cho parent (UNDETERMINED giữ chuỗi FULL
  5 → 6; KHÔNG FULL gãy chuỗi 5 → 0); T5-263 là thẩm quyền Replay (chỉ có
  DRAFT lúc T2 chốt). (c) Reboot #53/#54 parent CHƯA phán THẬT/KHÔNG
  (T01-263 xác minh #53 độc lập; T2-263 xác minh #54 độc lập). (d) (m) #235
  RAW = 1 — T2-264 phán FINAL khi #235 chết. (e) MEMORY.md bị sửa ngoài
  lần 5 lúc ~03:0xZ (mục đợt 243 bị xóa — T2 chỉ ghi nhận, không đụng
  MEMORY.md; parent kiểm lại theo mẫu các lần trước).
