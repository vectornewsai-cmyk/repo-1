# [GATE262 clear before write /home/hatch/workspace/repo-1/docs/PHASE9_ROUND262_T2_LIMITS.md (submit T2-262 LIMITS) (waits=0, final re-check clean)]
# PHASE9_ROUND262_T2_LIMITS.md
# T2-262 — (m) / ENOSPC / Replay — ĐỢT 262
# Mở đợt: 23:35:51Z 08/12/2026 (06:35:51 +07 09/12). Nộp: ~00:36Z 09/12/2026
#   (sau GO DECODE-262 00:27:10Z trên #232 + W1 CLEAR 00:35:52Z; xem §9).
# Boot lúc nộp: #232, boot_id f0926429-392a-43d9-b74e-780ad611928a, btime 1796774046 = 23:54:06Z
#   (boot #230 ĐÃ CHẾT 23:34:03Z (reboot #50) → (m) #230 FINAL-eligible;
#    boot #231 ĐÃ CHẾT 23:54:06Z (reboot #51, giữa đợt) → (m) #231 FINAL-eligible, xem §2;
#    (m) #232 RAW = 1, xem §2.)
# MỌI phán quyết dưới đây là ĐỀ XUẤT cho parent — parent phán ở §14.2-262.
# Không tự nhận là quyết của parent. Không push GitHub, không release/tag.
# Kiểm MARKER trước MỌI lần ghi (6 đường: 3 W1 + 3 DECODE, round262-t4);
# mọi lần ghi trong đợt này đều qua gate262.require_clear() ngay trước open().
# Neo parent-261 (§14.2-261 bản parent thật, agg 103.059 B / a51f51d0, ĐỢT SẠCH #42):
# r261 = 14/26/26/25; 204–261 = 734/3.133/2.941/2.897; n (m) 119/140;
# ENOSPC chuỗi 130 / set 75 / consecutive 65 (sau #226/#227 UNDETERMINED);
# chuỗi FULL 4 (sau #227 FULL FINAL); OUTAGE tổng GIỮ 23, gap max toàn cục 1.799,930 s.
# Phạm vi brief T2-262: (m) #230 FINAL, ENOSPC #230, Replay #228/#229,
# gap chéo cửa sổ 261. Cộng thêm §2: (m) #231 FINAL + (m) #232 RAW
# (boot #231 chết giữa đợt theo reboot #51 — T2-262 phán FINAL vì boot chết
# trong đợt này; (m) #232 RAW = 1 cho T2-263). Cộng thêm §4: ENOSPC #228/#229
# (deferred từ T2-261 — T2-261 §9 hẹn T2-262 tự xác minh/quyết #228; T9-261 §6
# hẹn T2-261 quyết #229 nhưng T2-261 chưa phán — cả hai boot đã chết, dữ kiện đã đủ).
# KHÔNG PHÁN LẠI (brief + parent (d)/(h)-261): (m) #228 = 1 FINAL,
# (m) #229 = 0 FINAL và CA #93 = KHÔNG TÍNH — parent đã phán; T2-262 chỉ
# xác minh độc lập + ghi nhận (§2/§7).

## §0. BOOT #230 VÀ #231 ĐÃ CHẾT, #232 ĐANG SỐNG — VERDICT #230/#231 FINAL-ELIGIBLE
- Kiểm trực tiếp lúc ~23:39–23:44Z: `uptime -s` = 23:34:03Z, boot_id
  `d958ab63-1583-47fc-94fe-8807e119545d` (KHỚP brief), `journalctl --list-boots`
  chỉ còn idx 0 = #231 (first entry 23:34:26Z). Boot #230 ĐÃ CHẾT 23:34:03Z
  (reboot #50, #230→#231) → (m) #230 FINAL-eligible (§1); ENOSPC #230
  FINAL-eligible (§3 — close đã MẤT, xem §3); Replay #229 FINAL-eligible (§5).
- **REBOOT #51 GIỮA ĐỢT (mới — xác minh 23:55–23:56Z):** boot #231 ĐÃ CHẾT
  23:54:06Z; boot mới #232, btime 1796774046 = 23:54:06Z, boot_id
  `f0926429-392a-43d9-b74e-780ad611928a`, `uptime -s` = 23:54:06Z,
  `journalctl --list-boots` chỉ còn idx 0 = #232 (first entry 23:54:24Z).
  #231 sống 1.203 s (23:34:03Z → 23:54:06Z — ngắn nhất kể từ #228: 2.902 s).
  #51 xảy ra 18m15s SAU khi đợt 262 mở, cắt ngang DECODE-262 (S1 mở 23:49:46Z
  trên #231, mới chạy ~4m20s) và wipe /tmp (xem §9). T01-263 survey #231 +
  phán reboot #51 THẬT/KHÔNG (parent quyết); T2 chỉ ghi nhận btime/boot_id
  + triple muse.db (§2).
- Boot #229 ĐÃ CHẾT 21:47:43Z (reboot #49, parent (b)-261: REBOOT THẬT) →
  Replay #229 FINAL-eligible (§5); ENOSPC #229 FINAL-eligible (§4).
- Boot #228 ĐÃ CHẾT 20:33:44Z (reboot #48, parent (b)-261: REBOOT THẬT) →
  Replay #228 (§6) và ENOSPC #228 (§4) FINAL-eligible về mặt boot chết,
  nhưng KHÔNG CÓ SỐ LIỆU để phán (xem §4/§6).
- Boot #232 CÒN SỐNG lúc nộp → (m) #232 chỉ ghi RAW = 1 (§2).
  Run mở đợt 262 `31032eed-8f2a-4a81-922c-e080f2167ede` (job vcut-build-loop):
  dispatched eid 14350 @23:35:51.100973Z trên #231; **bị requeue lên #232**
  sau #51 (triple 14357/14358/14359 @23:54:59.952Z/.043Z/.106Z — xem §2).
  CA đợt 262 → T7-262 phán khi run kết thúc.

## §1. (m) #230 = 1 — FINAL (ĐỀ XUẤT)
- Triple (kiểm độc lập qua muse.db, KHỚP TỪNG SỐ với parent (d)-261):
  eid 14333 `requeued_after_restart` @21:48:34.122883Z +
  eid 14334 `dispatched` @21:48:34.185432Z +
  eid 14335 `reattached_after_restart` @21:48:34.240613Z,
  run `5a986a49-868b-4017-8ac6-a6fffdc47854` (run mở đợt 261, job vcut-build-loop).
  Legs python-verified vs btime #230 1796766463 (= 21:47:43Z): **51,123 / 51,185 / 51,241 ms**
  (tính trực tiếp từ timestamp muse.db: 51,122.883 / 51,185.432 / 51,240.613 ms).
- **ĐÍNH CHÍNH RUN-ID (mới — T2-262 phát hiện):** id thật trong muse.db
  (cả `scheduler.events` lẫn `scheduler.job_runs`) là `...8ac6...`;
  parent (d)/(h)-261 và T2-261 đều ghi `...8a36...` (sai 1 ký tự hex: `c` → `3`).
  Truy vấn `job_runs` với `8a36` trả 0 rows; với `8ac6` trả đúng 1 row.
  T5-261 draft ghi đúng `8ac6`. Số liệu triple/legs/claimed/finished KHÔNG đổi —
  chỉ id bị ghi sai trong văn bản. Parent sửa ở §14.2-262.
- Truy vấn toàn cửa sổ [21:47:43Z, 23:44:00Z): đúng **2** sự kiện recovery
  (`requeued/reattached`) — chính là triple trên, 1 run duy nhất (5a986a49).
  Không có sự kiện recovery MUỘN nào cho run 5a986a49 sau eid 14335
  (kiểm lại tới eid mới nhất 14353 lúc 23:41:55Z).
- Run 5a986a49: dispatched lại eid 14334 @21:48:34.185432Z (restart trên #230);
  **succeeded, finished 1796771435 (= 23:10:35Z), claimed (worker_claimed_at_utc)
  1796771423, started 1796766514 (= 21:48:34Z, đổi từ 1796762151 lúc requeue),
  attempt 1, cf-final 12 s** (T2 kiểm trực tiếp `scheduler.job_runs` + eid 14345
  `succeeded` @23:10:35.329227Z — KHỚP parent (h)-261 từng số).
  CA #93 (run 5a986a49) thuộc parent — T2 KHÔNG phán lại (xem §7).
- #230 chết 23:34:03Z (reboot #50; #230 sống 6.380 s) → FINAL-eligible.
- **→ (m) #230 = 1 FINAL (đề xuất). n (m) 119/140 → 120/141 nếu parent chấp nhận.**

## §2. (m) #231 = 0 — FINAL (ĐỀ XUẤT) + (m) #232 RAW = 1 (CHO T2-263)
- **(m) #228 = 1 FINAL + (m) #229 = 0 FINAL: PARENT-261 ĐÃ PHÁN Ở (d); T2-262
  KHÔNG PHÁN LẠI** — chỉ ghi nhận + đồng thuận sau khi kiểm độc lập
  (triple #230 ở §1 cùng phương pháp; triple #228/#229 đã kiểm ở T2-261 §1/§2).
- **(m) #231 = 0 — FINAL (đề xuất):** truy vấn `scheduler.events` — **0**
  sự kiện `requeued_after_restart` / `reattached_after_restart` trong cửa sổ
  #231 [23:34:03Z, 23:54:06Z). Các event trong cửa sổ (eids 14349 → 14356):
  reconciled / dispatched / succeeded bình thường, không recovery.
  Truy vấn `scheduler.job_runs` — 0 run có `started_at_utc < 1796772843` VÀ
  (`finished_at_utc IS NULL` HOẶC `finished_at_utc > 1796772843`):
  run cuối trước #50 là `5a986a49` succeeded 23:10:35Z; run mở đợt 262
  `31032eed` dispatched 23:35:51Z, 108 s SAU #50, KHÔNG bị requeue trên #231.
  T01-262 kiểm độc lập KHỚP từng điểm (không run nào chạy lúc #50; không triple
  quanh #50 — xem §8). #231 chết 23:54:06Z (reboot #51; #231 sống 1.203 s)
  → FINAL-eligible. **→ (m) #231 = 0 FINAL (đề xuất).
  n (m) 120/141 → 120/142 nếu parent chấp nhận** (0 không đổi tử số,
  chỉ +1 mẫu số theo quy ước đứng). Đây là lần thứ hai liên tiếp (m) = 0
  (#229 rồi #231 — không có run nào đang chạy lúc #48/#50).
- **(m) #232 RAW = 1 — CHƯA FINAL (boot còn sống; T2-263 phán FINAL khi #232 chết):**
  triple (kiểm độc lập qua muse.db): eid 14357 `requeued_after_restart`
  @23:54:59.952236Z + eid 14358 `dispatched` @23:55:00.043951Z +
  eid 14359 `reattached_after_restart` @23:55:00.106550Z,
  run `31032eed-8f2a-4a81-922c-e080f2167ede` (run mở đợt 262 — chính run của
  worker này). Legs python-verified vs btime #232 1796774046 (= 23:54:06Z):
  **53,952 / 54,044 / 54,107 ms** (53,952.236 / 54,043.951 / 54,106.550 ms).
  `job_runs`: run 31032eed status `running`, attempt 1,
  started 1796774100 (= 23:55:00Z, đổi từ 1796773151 lúc requeue),
  finished NULL. **→ (m) #232 RAW = 1 (chưa FINAL).**

## §3. ENOSPC #230 = UNDETERMINED — FINAL (ĐỀ XUẤT)
- Điểm đo (driver T9-261 driver-230, T2 kiểm trực tiếp `driver.out` +
  `headroom-log.txt`): relaunch-261-230 = **0** @21:49:24Z (headroom = **8.400**,
  cap 30.000, ceiling 64.256) → mid-261-230 = **14** @22:05:05Z (headroom = **0**;
  tăng +14 trong ~16 phút, cadence ~68 s — KHỚP mẫu #227: relaunch 19 → mid 33
  là +14 trong ~25 phút).
- **close: KHÔNG ĐO ĐƯỢC** — close-261-230 (~23:30Z) KHÔNG CHẠY:
  `driver.out` dừng ở mid-261-230 (mtime 22:05:06Z); grep toàn `round261-t9/` +
  `round262-t01/` + `round262-t4/` không thấy dòng `close-261-230` nào ngoài
  script `t9-261-driver-230.sh` + `START.txt` (cả hai chỉ HẸN mốc close).
  Driver-230 (pid 2312) không để lại log chết; journal #230 ĐÃ MẤT theo #50.
  T9-261 §6 hẹn "close ~23:30Z — driver-230 đang chạy" lúc T9-261 nộp — hẹn
  này KHÔNG thành hiện thực trên đĩa.
- **Quan sát mới — IM LẶNG 453 s trước #50:** mọi daemon T9/T56 trên #230 ngừng
  viết ~23:26:27–23:26:31Z (ram-sampler 23:26:27Z, marker-watch 23:26:27Z,
  replay-watch poll cuối 23:26:30Z, mtime 23:26:30.777Z); `find` toàn
  `round261-*` không file nào sửa trong (23:26:31Z, 23:35:51Z]; #50 lúc
  23:34:03Z → im lặng 453 s trước reboot. Driver-230 nhiều khả năng chết
  trong khoảng im lặng này (trước mốc close 23:30Z) — ghi nhận, không suy
  diễn nguyên nhân (VM có thể treo trước #50 — T9-262/T01-262 theo dõi;
  im lặng này KHÔNG tạo gap muse.db ≥ 1.900 s nên KHÔNG tính OUTAGE, xem §7).
- Giá trị cuối đo được trên #230 = **14** (@22:05:05Z); giá trị lúc chết
  (23:34:03Z) không xác định được → verdict UNDETERMINED theo tiền lệ
  #215/#216/#217/#218/#219/#220/#221/#222/#223/#224/#225/#226/#227.
- **Chuỗi 132 → 133; set 77 → 78; consecutive 67 → 68.**
  (Từ §4 sau #229: chuỗi 132 / set 77 / consecutive 67.)
- EDQUOT #230 = **0 lần mới đo được** (parent (e)-261). Trần inotify đo trực tiếp
  trên #230: **64.256** (headroom-log, KHỚP neo). Disk /home/hatch: xem T9-262
  (T2-262 không đo lại — không thuộc brief).

## §4. ENOSPC #228 + #229 = UNDETERMINED — FINAL (ĐỀ XUẤT; DEFERRED TỪ T2-261)
- **#228:** KHÔNG CÓ ĐIỂM ĐO — không có driver nào chạy trên #228
  (T9-260 driver-227 chết theo #47; T9-261 driver-229 start 20:40:46Z trên #229;
  toàn bộ đời #228 19:45:22Z–20:33:44Z mù daemon); journal #228 ĐÃ MẤT theo #48.
  Giá trị lúc chết không xác định được → UNDETERMINED theo cùng tiền lệ như §3.
  **Chuỗi 130 → 131; set 75 → 76; consecutive 65 → 66.**
  (Từ neo parent-261 (e) sau #227: chuỗi 130 / set 75 / consecutive 65.)
- **#229:** relaunch-261-229 = **4** @20:40:46Z (headroom = **0**, cap 30.000,
  ceiling 64.256 — T2 kiểm trực tiếp `driver.out`); mid-261-229 (~22:05Z) +
  close-261-229 (~23:30Z) MẤT theo #49 (driver-229 chết trước cả hai mốc;
  #229 chết 21:47:43Z). Giá trị cuối đo được trên #229 = **4** (@20:40:46Z);
  giá trị lúc chết (21:47:43Z) không xác định được → UNDETERMINED.
  **Chuỗi 131 → 132; set 76 → 77; consecutive 66 → 67.**
  (Từ #228: chuỗi 131 / set 76 / consecutive 66.)
- EDQUOT #228/#229 = **0 lần mới đo được** (không có driver nào đo trước khi
  hai boot chết). Nếu parent chấp nhận cả §3+§4: **chuỗi ENOSPC 130 → 133;
  set 75 → 78; consecutive 65 → 68** (3 boot UNDETERMINED liên tiếp).

## §5. Replay #229 = FULL — FINAL (ĐỀ XUẤT; T5-262 LÀ THẨM QUYỀN — XEM CAVEAT)
- **Bracket replay #229 (T56-261 §1, T2-262 ghi nhận):** (boot+3m03s, boot+22m02s]
  = 20:36:47Z (`startup packages configure`) → 20:55:46Z (`libc-bin` cuối,
  gstreamer1.0-tools 20:55:32Z); dpkg 2 → 1.519 dòng md5 `bb6ebeb2`;
  cache 181 → 181 (SỐNG qua reboot #48 — bằng #224/#225/#226/#227);
  lists 3 → 64; gst 0 → 269; **KHÔNG repair** (replay tự đủ — chậm hơn #227:
  22m02s vs 5m31s; #226: 14m23s; #225: 22m43s — xem T56-261 §1).
- **Xác minh độc lập của T2-262 trên đĩa (không qua T56):**
  (a) `replay-watch-261.log` (kiếp 3, pid 55033, spawn 20:47:18Z trên #229):
  **51 poll** 21:22:38Z → 21:48:06Z, TẤT CẢ giống hệt nhau
  (dpkg 1.519/md5 `bb6ebeb2`, apt=[] apt2=[] dpkg=[], gst 269, cache 181,
  lists 64) — 0 lệch; REPLAY_DONE #229 21:22:38Z (dpkg 1.519/`bb6ebeb2`,
  gst 269, cache 181, lists 64) + check-only exit 0; poll cuối 21:48:06Z
  (linger 23 s SAU btime #230 — cùng mẫu #45/#46/#47). Ổn định 20:55:46Z →
  21:48:06Z (~52 phút). (b) md5 trực tiếp 4 file `round261-t56/`:
  verify `t56-postboot-verify-4ec0d965.log` 816 B / `d4ed5286` (PASS,
  20:58:26Z, boot+24m42s) + poll2 `t56-postboot-poll2-4ec0d965.log` 816 B /
  `d4ed5286` + watcher check-only `t5-postboot-poll0-4ec0d965.log` 816 B /
  `d4ed5286` — **ba nguồn byte-identical**; poll0
  `t56-postboot-poll0-4ec0d965.log` 1.146 B / `48025940` (FAIL lúc replay
  live, 20:42:02Z, boot+8m18s); cờ `POSTBOOT_PASS-4ec0d965` 981 B /
  `340a7061` (ghi 21:29Z) có trên đĩa. KHỚP T56-261 từng số.
  (c) dpkg.log #229 ĐÃ MẤT theo #49 (file hiện tại thuộc #230) nên bracket
  không đếm lại được từ đĩa — bằng chứng còn lại: watcher log (51 poll,
  0 lệch) + poll0/verify/poll2/check-only trên đĩa + bracket T56-261 §1
  (cùng mẫu caveat #227 ở T2-261 §6 — parent (f)-261 đã chấp nhận FULL).
- **Lists 64 — KHÔNG đổi verdict:** lists #229 = 64, khác #227 (37) nhưng
  theo T5-260 §1c + parent (f)-260, lists không phải tiêu chí ổn định
  (các boot FULL trước: #224: 32, #225: 71, #221: 75, #226: 37, #227: 37).
- **CAVEAT — T5-262 CHƯA NỘP lúc T2-262 chốt:** kit `round262-t5/` lúc kiểm
  cuối ~23:43Z chỉ có analyze files (`t5-262-analyze-261full.*` — xem §8);
  kiểm lại 00:28Z (sau GO, trước khi nộp) vẫn CHƯA có
  `PHASE9_ROUND262_T5_LIMITS.md` trong docs (lúc đó T01/T1/T7-262 đã nộp;
  T5/T56/T9-262 chưa nộp).
  Brief nói "T5-262 phán FULL" — T2-262 KHÔNG thấy LIMITS T5-262 nào trên đĩa
  để đối chiếu trực tiếp; đề xuất FULL ở đây dựa trên dữ liệu T56-261 + kiểm
  độc lập trên (§a–c). **Nếu T5-262 phán khác, parent lấy T5-262 làm chuẩn**
  (T5 là thẩm quyền Replay — cùng mẫu T2-261 §6 khi T5-261 chưa nộp).
- **→ Replay #229 = FULL FINAL (đề xuất). Chuỗi FULL 4 → 5.**
  POSTBOOT #229 = PASS FINAL thuộc T56-261 xác nhận (parent (g)-261).

## §6. Replay #228 = KHÔNG CÓ SỐ LIỆU — KHÔNG PHÁN ĐƯỢC
- `replay-watch-261.log`: **0** dòng `boot=c2287f10` (watcher kiếp 2 chết theo
  #47; kiếp 3 spawn 20:47:18Z trên #229 — không watcher nào chạy trên #228).
- Không có lần postboot-check nào chạy trên #228 (T56-261 §1; parent (g)-261:
  POSTBOOT #228 = UNDETERMINED). Journal #228 ĐÃ MẤT theo #48; dpkg.log #228 mất.
- Toàn bộ đời #228 (19:45:22Z–20:33:44Z, 2.902 s) mù daemon — cùng mẫu pin #228
  (T5-261: KHÔNG CÓ SỐ LIỆU — KHÔNG PHÁN ĐƯỢC).
- **→ Replay #228 KHÔNG PHÁN ĐƯỢC (không có số liệu).** T2-262 KHÔNG theo
  brief "T5-262 phán FULL" cho #228 khi không có dữ liệu nào trên đĩa hỗ trợ
  FULL và T5-262 chưa nộp LIMITS (xem caveat §5). Chuỗi FULL chỉ tính #229 (§5).
  Nếu T5-262 đưa ra được dữ liệu hồi tố cho #228, parent quyết lại.

## §7. GAP CHÉO CỬA SỔ 261 — KHÔNG CÓ OUTAGE MỚI
- **Cửa sổ đầy đủ đợt 261 [20:35:51Z, 23:35:51Z): 33 event eids 14316 → 14348,
  liên tục, KHÔNG hole** (T2 đếm trực tiếp; kiểm mở rộng tới eid 14353 lúc
  23:41:55Z vẫn liên tục). Gap max TRONG cửa sổ: **1.799,349 s**
  (eid 14323 → 14324, 20:45:34.757087Z → 21:15:34.105772Z) **< ngưỡng 1.900 s**.
  Các gap lớn tiếp: 1.619,913 s (14335→14336); 1.579,889 s (14326→14327);
  1.579,734 s (14338→14339); 1.501,232 s (14344→14345); 362,977 s (14317→14318);
  298,724 s (14345→14346); 219,951 s (14329→14330). Tất cả đều là cadence
  `reconciled` thưa bình thường của scheduler (không có run nào được lên lịch
  trong khoảng trống) — KHÔNG phải outage.
- **CA #93 (GHI NHẬN — PARENT ĐÃ PHÁN):** run 5a986a49 SUCCEEDED, sched
  1796762151, claimed 1796771423, finished 1796771435, **cf-final = 12 s < 60**
  (luật CA đứng: cf ≥ 60 mới TÍNH). Chuỗi nhạy 6 → 7; chuỗi SUCCEEDED 17 → 18;
  họ CA GIỮ 57 = 32S/17T/8F; **F-218 46 → 47** (case #47 = 5a986a49);
  chuỗi liên tiếp 26 → 27; (c2) GIỮ 11. T2 kiểm lại trực tiếp
  `scheduler.job_runs` + eid 14345 — KHỚP parent (h)-261 từng số
  (trừ run-id `8a36` → `8ac6`, xem §1). T2-262 KHÔNG phán lại CA #93.
- **Gap chéo cửa sổ (reboot transitions):** #49: 14332 `succeeded`
  @21:45:34.640608Z (#229) → 14333 `requeued` @21:48:34.122883Z (#230) = 179,482 s
  (btime #230 21:47:43Z nằm trong); #50: 14348 `succeeded` @23:15:34.111454Z
  (#230) → 14349 `reconciled` @23:35:51.048920Z (#231) = 1.216,937 s
  (btime #231 23:34:03Z nằm trong; downtime 23:15:34Z → 23:34:03Z = 1.109,889 s
  không có event vì không có run nào được lên lịch — run tiếp theo là run mở
  đợt 262 lúc 23:35:51Z). Cả hai đều < 1.900 s và đều giải thích được bằng
  reboot + cadence scheduler — **không gap nào là outage**.
  (Lưu ý: gap 14348→14349 vượt biên cửa sổ — endpoint 14349 nằm đúng mốc mở
  đợt 262; T2 tính theo cùng mẫu T2-261 §8 khi tính gap 14315→14316 chứa #48
  cho cửa sổ 260.)
- **→ OUTAGE KHÔNG MỚI (tổng GIỮ 23).** Gap max neo 1.799,930 s (cửa sổ 259,
  parent (h)-260) vẫn là gap max toàn cục — gap max cửa sổ 261 (1.799,349 s)
  nhỏ hơn đúng 0,581 s. T7-262 phán chính thức trên cửa sổ đầy đủ đợt 262;
  T2 chỉ tự kiểm chéo, không thay quyền T7.
- Chuỗi reboot không lên kế hoạch 48 → 49 → 50 → **51** (#51: #231→#232,
  23:54:06Z, 18m15s SAU khi đợt 262 mở; #231 sống 1.203 s — ngắn nhất kể từ
  #228; run 31032eed (mở đợt 262) BỊ REQUEUE lên #232 sau #51 — khác #50).

## §8. ĐỐI CHIẾU CÁC LUỒNG KHÁC (đọc lần cuối ~23:56Z)
- **T1-262 (đã nộp, LIMITS + .done):** T2 chưa đối chiếu số chi tiết —
  T1 là thẩm quyền backfill/claimed; T2 chỉ ghi nhận run 31032eed
  `dispatched` eid 14350 @23:35:51.100973Z KHỚP T1 về trạng thái (xem §0/§2).
- **T01-262 (đã nộp, LIMITS + .done):** survey boot #231 12/12 + reboot #50
  xác minh độc lập (btime 1796772843, boot_id `d958ab63`, journal chỉ #231,
  `last reboot` 1 dòng, wtmp begins 23:34:26Z); #230 sống 6.380 s — KHỚP T2
  từng số. T01 ghi "KHÔNG có run nào đang chạy lúc #50" + "KHÔNG có triple
  requeue quanh #50" + "(m) #231 RAW = 0" — KHỚP T2 §2 (nay FINAL-eligible
  sau #51). T01 KHÔNG phán reboot #50 THẬT/KHÔNG (parent quyết).
- **T7-262 (đã nộp, LIMITS + .done):** OUTAGE-261 NGOÀI brief T7-262
  (parent (h)-261 đã quyết trên cửa sổ 260) — T7 không verdict OUTAGE-261;
  T2 tự kiểm chéo cửa sổ 261 ở §7, không thay quyền T7.
- **T5-262 (CHƯA NỘP LIMITS — kit round262-t5/ chỉ có analyze files lúc T2 chốt
  lần đầu 23:43Z; kiểm lại 00:28Z sau GO vẫn chưa nộp):** `t5-262-analyze-261full.out` (T2 đọc trực tiếp, KHÔNG phán
  thay T5): pin #229 KHỚP parent (f)-261 (0 CEIL, 68 mẫu, mẫu cuối 66,59%,
  gap 2.152.984 kB = 33,41%); **pin #230: 6 mẫu CEIL, runs [1,4,1],
  maxbal 6.443.824 = 100,00% CEIL, mẫu cuối 23:26:27Z 99,13%, gap 0,87%,
  tail 456 s** — T5-262 phán pin #230 + E-247 (T2 chỉ ghi nhận số liệu,
  KHÔNG phán pin); RAM-min 261 đầy đủ live = **346.636** @23:11:24Z (thay
  frozen 430.532), main GIỮ 192.348; B2 #71 đầy đủ = **526** (#229 386 +
  #230 140) — KHỚP parent (f)-261 frozen. Đối chiếu Replay #229 với T5-262
  chưa làm được trực tiếp (xem caveat §5).
- **T56-262 (kit tồn tại, CHƯA NỘP LIMITS lúc T2 chốt):** POSTBOOT #230 FINAL
  (khi #230 chết) + POSTBOOT #231 (poll0 `t56-postboot-poll0-d958ab63.log` đã
  có — nay FINAL-eligible sau #51) + Replay #230 + watcher kiếp 5 thuộc T56-262.
  T2 đã dùng dữ liệu T56-261 (watcher kiếp 3 + poll0/verify/poll2/check-only +
  cờ POSTBOOT_PASS-4ec0d965) cho §5.
- **T9-262 (đang chạy — kit + driver đã chạy):** driver-231 start 23:40:30Z
  trên #231, relaunch-262-231 = **3** (xem §3 ghi chú); daemon lan 2 đã
  relaunch trên #232 sau #51 (ram-sampler/marker-watch/b2-spikes viết tiếp);
  ENOSPC #231 + pin #230 + balloon #230 thuộc T9-262.
- **T4-262 / T8-262 / T10-262:** chưa nộp LIMITS lúc T2 chốt (T4-262 đang chạy
  cửa W1 lúc T2 nộp — W1-ACTIVE còn PRESENT 00:28Z; T2 chờ W1 CLEAR rồi mới nộp).
  **T2 tự kiểm OUTAGE chéo (không thay quyền T7):** xem §7 — gap max
  1.799,349 s < 1.900 s → KHÔNG có tín hiệu OUTAGE trong cửa sổ 261.
- **Ghi chú cho T2-263:** (m) #232 RAW = 1 (§2 — triple 14357/58/59,
  legs 53,952/54,044/54,107 ms; run 31032eed) + ENOSPC #231 (relaunch-262-231
  = 3 @23:40:30Z; mid/close MẤT theo #51 — dự kiến UNDETERMINED) + ENOSPC #232
  (driver T9-262 relaunch trên #232) + Replay #231/#232 (T5-263/T56-263 phán;
  watcher kiếp 4: 154 poll ổn định 1569/`80bcaef1` trên #230, poll cuối
  23:26:30Z — cùng khoảng im lặng 453 s trước #50, xem §3) + pin #231/#232
  (T5-263) + POSTBOOT #231 (T56-262 xác nhận FINAL) + im lặng daemon 453 s
  trước #50 (T9-262/T01-262 làm rõ nguyên nhân) + đính chính run-id
  `8a36` → `8ac6` (xem §1).
  Neo chuỗi nếu parent chấp nhận §1+§2+§3+§4+§5: n (m) 120/142; ENOSPC 133 /
  set 78 / consecutive 68; FULL 5; OUTAGE tổng GIỮ 23.

## §9. KIT + CỜ NỘP
- Kit `hidden_files/round262-t2/` (chọn lọc): gate262.py (gate 6 marker,
  round262-t4); write-limits262.py (writer kèm gate); m230-verify262.log
  (log xác minh: triple muse.db, legs, gap, ENOSPC, Replay #229/#228 + addendum #51).
- Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND262_T2_LIMITS.md`, (2) cùng tên +
  `.done` (0 B, tạo SAU khi LIMITS chốt), (3)
  `repo-1-push/paths-loop/phase9-round262-t2.txt` (NUL-delimited, trailing NUL,
  chỉ file text — LIMITS + .done).
- Gate tuân thủ: mọi lần ghi trong đợt này đều qua gate262.require_clear()
  ngay trước open(). Log xác minh + nháp LIMITS soạn TRƯỚC S1, ghi ra /tmp
  (trong cửa DECODE, ghi trung gian chỉ ra /tmp theo luật); LIMITS viết
  SAU GO DECODE-262 (gate CLEAR sau GO).
- **Provenance — /tmp WIPE + REBOOT #51 (ghi trung thực):**
  (a) S1 dự kiến ~23:45:29Z nhưng driver-262 của P3 chỉ bắt đầu 23:49:46Z
  (marker DECODE-MEASURING đặt 23:49:46.337Z); waiter T2 báo "GO" giả lúc
  23:49:32Z do marker flap trước đó (marker có mặt rồi mất trong
  [23:45Z, 23:49:32Z), driver restart) — T2 xác minh lại qua driver-262.log
  (dòng "MARKER DECODE-MEASURING DAT" 23:49:46Z) và chờ GO thật với waiter
  chống-flap (2 poll CLEAR liên tiếp). (b) Reboot #51 (23:54:06Z) giết waiter
  v2 (SIGTERM ~23:54:40Z) và WIPE /tmp — bản nháp LIMITS + log xác minh gốc
  + cả hai waiter đều mất; T2 viết lại cả hai từ context của chính T2
  (nội dung gốc của T2, không số liệu mới bịa thêm; mọi số đã kiểm lại hoặc
  giữ nguyên từ lần kiểm trước wipe — xem log xác minh). (c) DECODE-262 khởi
  động lại trên #232: driver-262 restart 23:56:05Z + marker đặt lại
  23:56:05.937Z; T2 chờ GO mới trên #232 rồi mới nộp.
- Ghi chú cho parent (không thuộc brief T2-262, parent xử lý ở main chat):
  (a) (m) #230 = 1 FINAL + (m) #231 = 0 FINAL (đề xuất) là verdict FINAL
  T2-262 phán trọn vẹn trong đợt này (§1/§2); ENOSPC #228/#229/#230 =
  UNDETERMINED FINAL (§3/§4) và Replay #229 = FULL FINAL (§5) là đề xuất
  FINAL — parent quyết ở §14.2-262. (b) Replay #228 KHÔNG PHÁN ĐƯỢC (§6) —
  trái với kỳ vọng "T5-262 phán FULL" trong brief; T5-262 chưa nộp LIMITS
  lúc T2 chốt nên chưa có dữ liệu nào hỗ trợ FULL cho #228. (c) Đính chính
  run-id `8a36` → `8ac6` (§1) — parent (d)/(h)-261 + T2-261 ghi sai 1 ký tự;
  số liệu không đổi. (d) Im lặng daemon 453 s trước #50 (§3) — lần đầu ghi
  nhận: mọi daemon ngừng viết 7,5 phút trước reboot; cần T9-262/T01-262 làm
  rõ (treo VM hay daemon chết hàng loạt). (e) n (m) sau đợt này GIỮ 119/140
  nếu parent chấp nhận (m) #230 = 1 FINAL → 120/141, chấp nhận thêm
  (m) #231 = 0 FINAL → 120/142; chuỗi ENOSPC 133 / set 78 / consecutive 68
  nếu parent chấp nhận §3+§4; chuỗi FULL 5 nếu parent chấp nhận §5.
