# PHASE9_ROUND264_T2_LIMITS.md
# T2-264 — (m) / ENOSPC / Replay — ĐỢT 264
# Mở đợt: 05:35:51Z 09/12/2026 (12:35:51 +07 09/12). Nộp: ~07:21Z (sau GO DECODE-264 06:58:58Z, xem §10).
# Boot lúc nộp: #237, boot_id 992b3191-8f8b-4345-87d9-e8898dd6fe56, btime 1796795384 = 05:49:44Z
#   (boot #235 ĐÃ CHẾT 05:23:52Z (reboot #55, TRƯỚC khi đợt 264 mở) → (m) #235 FINAL-eligible;
#    boot #236 ĐÃ CHẾT 05:49:44Z (reboot #56, GIỮA đợt 264, trong cửa DECODE) → (m) #236 FINAL-eligible
#    + ENOSPC #236 FINAL-eligible (mở rộng ngoài brief — xem §5);
#    boot #237 ĐANG SỐNG → (m) #237 RAW = 1, xem §1.)
# MỌI phán quyết dưới đây là ĐỀ XUẤT cho parent — parent phán ở §14.2-264.
# Không tự nhận là quyết của parent. Không push GitHub, không release/tag.
# Kiểm MARKER trước MỌI lần ghi (6 đường: 3 W1 + 3 DECODE, round264-t4);
# mọi lần ghi trong đợt này đều qua gate264.require_clear() ngay trước open().
# Neo parent-263 (§14.2-263 bản parent thật, agg 66.356 B / f6d26ea0, ĐỢT SẠCH #44):
# r263 = 14/31/31/28; 204–263 = 762/3.194/2.998/2.954; n (m) 122/145;
# ENOSPC chuỗi 135 / set 80 / consecutive 70 (sau #231/#232 UNDETERMINED);
# chuỗi FULL 6 (sau #230 FULL FINAL; #231 UNDETERMINED); OUTAGE tổng GIỮ 23,
# gap max toàn cục 1.799,930 s (cửa sổ 259); CA #95 = KHÔNG TÍNH (cf-final 14 s);
# chuỗi nhạy 7 → 8; SUCCEEDED 18 → 19; F-218 47 → 48; (c2) GIỮ 11.
# Phạm vi brief T2-264: (m) #235 FINAL + ENOSPC #233/#234/#235,
# Replay #232, gap chéo cửa sổ 263, đính chính (p)(8)-263 (kiểm thời điểm kết thúc process).
# MỞ RỘNG (§1/§5 — boot #236 chết GIỮA đợt theo #56, trong lúc T2-264 đang làm việc):
# (m) #236 = 0 FINAL + ENOSPC #236 = UNDETERMINED FINAL (tiền lệ T2-262 phán
# ENOSPC #231 + T2-263 phán (m) #234 khi boot chết giữa đợt; parent quyết có
# chấp nhận phần mở rộng hay giao lại T2-265).
# KHÔNG PHÁN LẠI (brief + parent (d)/(e)/(f)/(h)-263): (m) #232 = 1 FINAL,
# (m) #233 = 1 FINAL, (m) #234 = 0 FINAL, ENOSPC #231/#232 = UNDETERMINED FINAL,
# Replay #230 = FULL FINAL, Replay #231 = UNDETERMINED, CA #94/#95 = KHÔNG TÍNH
# — parent đã phán; T2-264 chỉ xác minh độc lập + ghi nhận (§1/§2/§6/§7/§9).
# CẬP NHẬT KHẨN (parent, lượt này): reboot #55 xác minh độc lập bởi T1/T01/T7 +
# parent kiểm trực tiếp /proc/stat — T2-264 kiểm độc lập KHỚP TỪNG SỐ (§0):
# #235 sống 5.405 s, chết TRƯỚC khi đợt 264 mở → (m) #235 FINAL-eligible,
# ENOSPC #235 close ~05:30Z MẤT theo #55 (§4). REBOOT #56 (05:49:44Z) xảy ra
# SAU cập nhật khẩn — T2-264 xác minh độc lập (§0b), parent CHƯA phán #56.

## §0. BOOT #235 ĐÃ CHẾT, #236 ĐÃ CHẾT, #237 ĐANG SỐNG — REBOOT #55 + #56 (XÁC MINH ĐỘC LẬP, PARENT CHƯA PHÁN THẬT/KHÔNG)
- **REBOOT #55 (#235→#236, 05:23:52Z):** kiểm trực tiếp lúc ~05:38–05:39Z:
  `uptime -s` = 05:23:52Z, `/proc/stat` btime 1796793832, boot_id
  `93a78179-24fb-4e81-b172-28d6d37c8005`, `journalctl --list-boots` chỉ idx 0 =
  #236 (first entry 05:24:09Z), `/proc/1` 05:24:09.129499794Z, kernel
  7.0.0-56-generic (GIỮ, không đổi). #235 sống **5.405 s** (90m05s;
  03:53:47Z → 05:23:52Z). Xảy ra SAU khi parent đóng 263 (đọc §14.2 lúc
  05:07:47Z), TRƯỚC khi đợt 264 mở (05:35:51Z) **11m59s**. Parent (b)-263 ghi
  "Không có reboot #55" — đúng tới kiểm 04:56:37Z của parent; #55 xảy ra sau đó.
  T01-264 §1/§2 + T7-264 §1 + T9-264 §0/§7 xác minh độc lập KHỚP TỪNG SỐ
  (btime, boot_id, 5.405 s, kernel, journal #235 mất/reset).
- **REBOOT #56 (#236→#237, 05:49:44Z) — MỚI, GIỮA ĐỢT 264, TRONG CỬA DECODE:**
  kiểm trực tiếp lúc ~05:51–05:53Z: `uptime -s` = 05:49:44Z, `/proc/stat`
  btime 1796795384, boot_id `992b3191-8f8b-4345-87d9-e8898dd6fe56`,
  `journalctl --list-boots` chỉ idx 0 = #237 (first entry 05:50:08Z),
  `/proc/1` 05:50:08.482005155Z, kernel 7.0.0-56-generic (GIỮ). #236 sống
  **1.552 s** (25m52s; 05:23:52Z → 05:49:44Z). Xảy ra TRONG cửa DECODE-264
  (DECODE-MEASURING vẫn HIEN lúc 05:51Z) — giết waiter của T2 (SIGTERM
  ~05:50Z), daemon lan 1 của 264 trên #236, watcher kiếp 8 của T56-264,
  run 4cc87e3e (bị requeue lên #237 — §1), /tmp lần 4 (xem §10), và NGẮT
  DECODE-264 đang chạy (P3-264 chạy lại/tiếp tục sau #56; GO bị trễ — T2 nộp
  sau GO mới). T2 chỉ xác minh sự kiện boot; parent phán #56 THẬT/KHÔNG ở
  §14.2-264. Chưa có luồng nào khác xác minh #56 lúc T2 chốt (T01/T7/T9-264
  nộp TRƯỚC #56).
- **/tmp WIPE lần 3 tại #55 + lần 4 tại #56 (T2 kiểm trực tiếp):** `find /tmp`
  (maxdepth 1 + 2) = **0 file cũ hơn btime mới sau mỗi lần** — mọi entry /tmp
  đều ≥ btime boot hiện tại. KHỚP T01-264 §2 ("chỉ còn file mới sau btime").
  Đính chính nhỏ — T9-264 §0 ghi "/tmp KHONG bi wipe hoan toan theo #55"
  (dẫn chứng `count-264-draft.py` mtime 05:38Z): file đó tạo SAU #55 nên không
  chứng minh được gì về wipe — chỉ sai câu chữ, không đổi verdict nào (xem §9).
- **#55 giết:** daemon lan 2 của 263 (5 process pid 2299–2303, mẫu cuối
  05:22:43Z, KHÔNG linger sau btime — khác #54 linger +37 s; T9-264 §7),
  driver-235 (close ~05:30Z mất — §4), watcher kiếp 7 của T56-263, T8 waiter,
  /tmp. **#56 giết:** daemon lan 1 của 264 trên #236, driver-236 (mid/close
  mất — §5), watcher kiếp 8 (poll cuối 05:47:10Z), run 4cc87e3e, waiter T2,
  /tmp, DECODE-264 đang chạy. Không có run nào của đợt 264 đang chạy lúc #55
  (đợt 264 chưa mở).
- Boot #237 ĐANG SỐNG lúc nộp → (m) #237 chỉ ghi RAW = 1 (§1, cho T2-265).

## §1. (m) #235 = 1 — FINAL (ĐỀ XUẤT) + (m) #236 = 0 — FINAL (ĐỀ XUẤT) + (m) #237 RAW = 1 (CHO T2-265)
- **(m) #235 = 1 — FINAL (đề xuất):** triple (kiểm độc lập qua muse.db,
  KHỚP TỪNG SỐ với parent (d)-263; KIỂM LẠI sau #56 bằng query eids
  14386–14428 — 43 dòng, liên tục, KHÔNG hole): eid 14402
  `requeued_after_restart` @03:54:43.240219Z + eid 14403 `dispatched`
  @03:54:43.360121Z + eid 14404 `reattached_after_restart` @03:54:43.431048Z,
  run `73bcb82d-ad5d-4173-9871-5c10f0d7b092` (run mở đợt 263, job vcut-build-loop).
  Legs python-verified vs btime #235 1796788427 (= 03:53:47Z): **56,240 / 56,360 /
  56,431 ms** (56,240.219 / 56,360.121 / 56,431.048 ms).
  Truy vấn toàn cửa sổ #235 [03:53:47Z, 05:23:52Z): đúng **2** sự kiện recovery
  (`requeued/reattached`) — chính là triple trên, 1 run duy nhất (73bcb82d).
  Không có sự kiện recovery MUỘN nào cho run 73bcb82d sau eid 14404 trong cửa
  sổ #235 (kiểm tới eid 14417 lúc 05:15:34Z — event cuối trước #55).
  Truy vấn `scheduler.job_runs` (trước #56) — **0** run có `started_at_utc <
  1796793832` VÀ (`finished_at_utc IS NULL` HOẶC `finished_at_utc >
  1796793832`): không run nào đang chạy lúc #55 bị requeue lên #236.
  Run 73bcb82d: **SUCCEEDED, finished 1796792850 (= 05:07:30Z), claimed
  (worker_claimed_at_utc) 1796792836, started 1796788483 (= 03:54:43Z, đổi từ
  1796783751 lúc requeue), attempt 1, cf-final 14 s** (T2 kiểm trực tiếp
  `scheduler.job_runs` + eid 14414 `succeeded` @05:07:30.460032Z — KHỚP parent
  (h)-263 từng số). Run finished trên #235, **982 s (16m22s) TRƯỚC khi #235
  chết** 05:23:52Z. CA #95 (run 73bcb82d) thuộc parent — T2 KHÔNG phán lại
  (xem §7/§9).
  #235 chết 05:23:52Z (reboot #55; #235 sống 5.405 s) → FINAL-eligible.
  **→ (m) #235 = 1 FINAL (đề xuất). n (m) 122/145 → 123/146 nếu parent chấp nhận.**
  T7-264 kiểm lại độc lập KHỚP TỪNG SỐ (triple + legs + cửa sổ #235 chỉ đúng
  1 triple; n 122/145 → 123/146 — xem §9).
- **(m) #236 = 0 — FINAL (đề xuất; boot chết GIỮA đợt theo #56 — tiền lệ T2-263
  phán (m) #234 = 0 FINAL khi #234 chết giữa đợt theo #54; T2-262 phán
  (m) #231 FINAL khi #231 chết giữa đợt theo #51):** truy vấn
  `scheduler.events` — **0** sự kiện `requeued_after_restart` /
  `reattached_after_restart` trong cửa sổ #236 [05:23:52Z, 05:49:44Z):
  các event trong cửa sổ (eids 14418 → 14425, 8 event) là reconciled /
  dispatched / succeeded bình thường, không recovery (eid 14419 `dispatched`
  run mở đợt 264 4cc87e3e @05:35:51.125665Z — dispatch mới, KHÔNG phải
  requeue; eids 14420–14425 là 2 heartbeat run ngắn). Truy vấn
  `scheduler.job_runs` sau #56: event recovery duy nhất sau #56 là triple
  14426/14427/14428 cho run 4cc87e3e (xem (m) #237 dưới) — không có run nào
  khác bị requeue lên #237, và không có run nào được requeue LÊN #236
  (requeue duy nhất liên quan #236 là run 4cc87e3e RỜI #236 sang #237).
  #236 chết 05:49:44Z (reboot #56; #236 sống 1.552 s) → FINAL-eligible.
  **→ (m) #236 = 0 FINAL (đề xuất). n (m) 123/146 → 123/147 nếu parent
  chấp nhận** (0 không đổi tử số, chỉ +1 mẫu số theo quy ước đứng).
- **(m) #237 RAW = 1 — CHƯA FINAL (boot còn sống; T2-265 phán FINAL khi #237 chết):**
  triple (kiểm độc lập qua muse.db sau #56): eid 14426
  `requeued_after_restart` @05:50:47.785866Z + eid 14427 `dispatched`
  @05:50:48.024859Z + eid 14428 `reattached_after_restart` @05:50:48.109498Z,
  run `4cc87e3e-5d28-44e2-968e-fe5774ade814` (run mở đợt 264 — chính run của
  worker này). Legs python-verified vs btime #237 1796795384 (= 05:49:44Z):
  **63,786 / 64,025 / 64,109 ms** (63,785.866 / 64,024.859 / 64,109.498 ms;
  requeue 63,786 s sau #56). `job_runs`: run 4cc87e3e status `running`,
  attempt 1, started 1796795448 (= 05:50:48Z, đổi từ 1796794551 lúc requeue),
  finished NULL, claimed 1796794551 (= sched, KHÔNG đổi).
  **→ (m) #237 RAW = 1 (chưa FINAL).** CA #96 (run 4cc87e3e) thuộc
  T7-264/T7-265 — T2 KHÔNG phán.

## §2. ENOSPC #233 = UNDETERMINED — FINAL (ĐỀ XUẤT)
- **ALL LOST — không có driver nào chạy trên #233:** không có script
  driver-233 trong kit round263-t9; grep boot_id `9ca26ded` = **0 hit** trong
  toàn kit round263-t9 + round262-t9; T9-263 START.txt (02:39:41Z): "ENOSPC
  #233 ALL LOST (no driver on #233)". T9-263 relaunch daemon thẳng lên #234
  sau #53.
- **Đính chính brief T2-264:** brief ghi "#233 (relaunch 3 @23:40:30Z? — kiểm
  lại số liệu gốc)" — con số **3 @23:40:30Z KHÔNG phải của #233**; đó là
  relaunch-262-231 (driver T9-262 lan 1, boot `d958ab63`, T2-263 §3 đã phán
  ENOSPC #231 UNDETERMINED). #233: **0 điểm đo** (không relaunch, không mid,
  không close).
- Giá trị lúc chết (02:03:14Z) không xác định được → verdict UNDETERMINED theo
  tiền lệ #228/#229/#230/#231/#232 (parent (e)-262/(e)-263).
- **Chuỗi 135 → 136; set 80 → 81; consecutive 70 → 71.**
  (Từ neo parent-263 (e) sau #232: chuỗi 135 / set 80 / consecutive 70.)
- EDQUOT #233 = **0 lần mới đo được** (không có driver nào đo trước khi #233
  chết). KHÔNG gộp EDQUOT vào chuỗi ENOSPC (parent (e)-262/(e)-263).

## §3. ENOSPC #234 = UNDETERMINED — FINAL (ĐỀ XUẤT)
- Điểm đo (driver T9-263 lan 1, T2 kiểm trực tiếp `driver.out` +
  `headroom-log.txt` trong kit round263-t9): relaunch-263-234 = **3**
  @02:39:41Z (boot=1590cd9a, headroom = **0**, cap 30.000, ceiling 64.256) →
  mid-263-234 = **43** @03:26:02Z (headroom = **0**; DEFERRED 16× bởi DECODE,
  first-blocked 03:10:02Z, gate-clear 03:26:02Z; tăng +40 trong ~46 phút).
- **close: KHÔNG ĐO ĐƯỢC** — close-263-234 (~05:30Z theo script
  `t9-263-driver-234.sh` dòng 63: `HM = "05:30"`) KHÔNG CHẠY: driver-234 chết
  03:53:47Z theo reboot #54, trước mốc close ~96 phút. `driver.out` (721 B,
  mtime 04:26:02Z = dòng mid-263-235) không có dòng close-263-234 nào; grep
  toàn `round263-t9/` không thấy dòng `close-263-234` nào ngoài script (chỉ
  HẸN mốc). T9-263 xác nhận độc lập (START.txt 02:39:41Z: "close MẤT theo #54"
  — xem T2-263 §4).
- Giá trị cuối đo được trên #234 = **43** (@03:26:02Z); giá trị lúc chết
  (03:53:47Z) không xác định được → verdict UNDETERMINED theo cùng tiền lệ như §2.
- **Chuỗi 136 → 137; set 81 → 82; consecutive 71 → 72.**
  (Từ §2 sau #233: chuỗi 136 / set 81 / consecutive 71.)
- EDQUOT #234 = **0 lần mới đo được** (không có số liệu EDQUOT riêng cho #234
  trong kit; parent (e)-263 chỉ ghi EDQUOT 0 lần mới trên #235).

## §4. ENOSPC #235 = UNDETERMINED — FINAL (ĐỀ XUẤT)
- Điểm đo (driver T9-263 lan 2, T2 kiểm trực tiếp `driver.out` +
  `headroom-log.txt`): relaunch-263-235 = **0** @03:55:40Z (boot=a7258278,
  headroom = **0**, cap 30.000, ceiling 64.256) → mid-263-235 = **27**
  @04:26:02Z (headroom = **0**; tăng +27 trong ~30 phút).
- **close: KHÔNG ĐO ĐƯỢC** — close-263-235 (~05:30Z theo script
  `t9-263-driver-235.sh` dòng 60: `HM = "05:30"`) KHÔNG CHẠY: driver-235
  (pid 2303, lan 2 của 263) chết ~05:23:52Z theo reboot #55, trước mốc close
  ~6 phút. `driver.out` dừng ở mid-263-235 (mtime 04:26:02Z); grep toàn
  `round263-t9/` + `round264-t9/` không thấy dòng `close-263-235` nào ngoài
  script (chỉ HẸN mốc). T9-264 xác nhận độc lập (START.txt 05:39:16Z +
  LIMITS §6: "ENOSPC #235 close ~05:30Z MAT (driver-235 chet ~05:23:52Z
  truoc moc close)"; T9 kiểm trực tiếp driver.out 05:38Z — KHỚP T2).
- Giá trị cuối đo được trên #235 = **27** (@04:26:02Z); giá trị lúc chết
  (05:23:52Z) không xác định được → verdict UNDETERMINED theo cùng tiền lệ như §2/§3.
- **Chuỗi 137 → 138; set 82 → 83; consecutive 72 → 73.**
  (Từ §3 sau #234: chuỗi 137 / set 82 / consecutive 72.)
- EDQUOT #235 = **0 lần mới** (T8-263 kiểm journal #235 lúc 04:20:47Z —
  T8-263 §10; parent (e)-263 đã ghi). Journal #235 nay ĐÃ MẤT theo #55 nên
  T2-264 không kiểm lại được từ đĩa — ghi nhận theo T8 + parent (e)-263.
  KHÔNG gộp EDQUOT vào chuỗi ENOSPC.
- Phụ — 22 dòng "No space left" trong journal #235 (T8-263 §10: lần đầu
  @03:55:46Z, boot+1m59s): đó là sự kiện ENOSPC (inotify), KHÔNG phải EDQUOT.
  Nhất quán với driver: 22 dòng lúc T8 kiểm 04:20:47Z → 27 @04:26:02Z (+5
  trong 315 s ≈ 0,95/phút, khớp tốc độ 0 → 27 trong 30m22s).

## §5. ENOSPC #236 = UNDETERMINED — FINAL (ĐỀ XUẤT; MỞ RỘNG NGOÀI BRIEF — PARENT QUYẾT)
- **Phạm vi:** brief T2-264 chỉ giao ENOSPC #233/#234/#235; (q)-263 giao
  "ENOSPC #236 → T2-265 (relaunch-264-236 = 2 @05:39:16Z; mid-264-236 ~06:11Z;
  close-264-236 ~08:30Z — driver-236 đang chạy)". **Hoàn cảnh đã đổi:** #236
  ĐÃ CHẾT 05:49:44Z theo #56, GIỮA đợt 264, trong lúc T2-264 đang làm việc —
  mid (~06:11Z) + close (~08:30Z) KHÔNG BAO GIỜ chạy được nữa; mọi điểm đo đã
  cố định. T2-264 phán luôn để parent quyết ở §14.2-264 (khỏi chờ T2-265 kiểm
  lại cùng một bằng chứng đã chết). **Tiền lệ ủng hộ phán trong đợt:** T2-262
  phán ENOSPC #231 = UNDETERMINED FINAL khi #231 chết giữa đợt 262 theo #51;
  T2-263 phán (m) #234 = 0 FINAL khi #234 chết giữa đợt 263 theo #54.
  **Tiền lệ ngược (để parent cân nhắc):** T2-263 HOÃN ENOSPC #234 sang T2-264
  dù driver-234 đã chết theo #54. Nếu parent muốn giữ quy ước hoãn đó, giao
  lại ENOSPC #236 cho T2-265 — verdict dưới đây vẫn đứng nguyên về nội dung.
- Điểm đo (driver T9-264 lan 1, T2 kiểm trực tiếp `driver.out` +
  `headroom-log.txt` trong kit round264-t9, KIỂM LẠI sau #56): relaunch-264-236
  = **2** @05:39:16Z (boot=93a78179, headroom = **0**, cap 30.000, ceiling
  64.256).
- **mid/close: KHÔNG ĐO ĐƯỢC** — mid-264-236 (~06:11Z) + close-264-236
  (~08:30Z) KHÔNG CHẠY: driver-236 chết 05:49:44Z theo reboot #56, trước cả
  hai mốc. `driver.out` round264-t9 chỉ có 2 dòng (driver-236 start +
  relaunch-264-236); grep toàn `round264-t9/` không thấy dòng `mid-264-236` /
  `close-264-236` nào ngoài script `t9-264-driver-236.sh` (chỉ HẸN mốc).
  T9-264 nộp TRƯỚC #56 nên chưa xác nhận — T2-264 là nguồn duy nhất cho §5
  (kiểm trực tiếp sau #56).
- Giá trị cuối đo được trên #236 = **2** (@05:39:16Z); giá trị lúc chết
  (05:49:44Z) không xác định được → verdict UNDETERMINED theo cùng tiền lệ như §2/§3/§4.
- **Chuỗi 138 → 139; set 83 → 84; consecutive 73 → 74.**
  (Từ §4 sau #235: chuỗi 138 / set 83 / consecutive 73.)
- **Nếu parent chấp nhận cả §2+§3+§4+§5: chuỗi ENOSPC 135 → 139; set 80 → 84;
  consecutive 70 → 74** (4 boot UNDETERMINED liên tiếp). Nếu parent chỉ chấp
  nhận §2+§3+§4 (giao #236 lại T2-265): chuỗi 135 → 138; set 80 → 83;
  consecutive 70 → 73.
- EDQUOT #236 = **0 lần mới đo được** (driver-236 chỉ sống 10m28s, 0 điểm đo
  EDQUOT riêng trong kit).

## §6. Replay #232 = FULL — FINAL (ĐỀ XUẤT; T5-264 LÀ THẨM QUYỀN — XEM CAVEAT)
- **Bracket replay #232 (T56-262 §1, T2-264 ghi nhận):** (boot+58s, boot+6m26s]
  = 23:55:04Z (`startup packages configure`) → 00:00:32Z (`libc-bin` cuối,
  gstreamer1.0-tools 00:00:28Z); dpkg 2 → 1.569 dòng md5 `f5ed89d2`;
  cache 192; lists 37; gst 0 → 269; **KHÔNG repair** (replay tự đủ — nhanh
  nhất từ trước tới nay: 6m26s tới libc-bin cuối, vs #230: 14m41s).
  Số học kiểm lại: 58 s / 386 s = 6m26s / 507 s = 8m27s / 1.992 s = 33m12s —
  KHỚP T56-262 §1.
- **Xác minh độc lập của T2-264 trên đĩa (không qua T56/T5; KIỂM LẠI sau #56 —
  file trong hidden_files, không mất theo wipe):**
  (a) `replay-watch-262.log` (kiếp 5+6, pid 6715, spawn 23:42:39Z trên #231;
  164 dòng / md5 `f901449a` — KHỚP T2-263 §6): **147 poll viết** boot=f0926429
  (#232), **TẤT CẢ giống hệt nhau** (dpkg 1.569/md5 `f5ed89d2`, apt=[] apt2=[]
  dpkg=[], gst 269, cache 192, lists 37) — **0 lệch**. REPLAY_DONE 00:27:18Z
  boot+33m12s (dòng 13). Phân bố: poll đầu 00:27:18Z (= chính poll
  REPLAY_DONE) + 2 poll 00:31:19Z/00:35:20Z trong khe GO–W1 + 144 poll từ
  00:35:50Z; poll cuối 01:47:50Z — **linger +29 s sau #52** (btime #233
  01:47:21Z), nội dung giống hệt (T56-262 §3 + T5-263 DRAFT đã ghi "linger
  +29 s"; T2-264 đếm lại KHỚP: 3 + 144 = 147). Ổn định 00:27:18Z → 01:47:20Z
  (poll cuối chắc chắn trước reboot; ~80 phút) — verdict KHÔNG đổi dù có tính
  hay bỏ dòng linger.
  (b) md5 trực tiếp 5 file `round262-t56/`: cờ `POSTBOOT_PASS-f0926429`
  1.080 B / `0695831e` (ghi 00:39:57Z — KHỚP T8-263/T2-263 §8); verify
  `t56-postboot-verify-f0926429.log` + poll2
  `t56-postboot-poll2-f0926429.log` + watcher check-only
  `t5-postboot-poll0-f0926429.log` (00:27:19Z, ngay sau REPLAY_DONE):
  **816 B / `680acbda`, ba nguồn byte-identical**; poll0
  `t56-postboot-poll0-f0926429.log` 1.073 B / `561854b4` (FAIL lúc replay
  live). Lưu ý: verify/poll2/poll0(t56) mtime 00:39:40Z (chạy lại/copy lúc
  00:39:40Z — nội dung byte-identical với check-only 00:27:19Z); mốc "verify
  PASS 00:02:33Z boot+8m27s" là dữ liệu T56-262 §1 (dòng 77), không suy lại
  được từ mtime file — T2 ghi nhận như dữ liệu của T56, không phải bằng chứng
  quyết định.
  (c) dpkg.log #232 ĐÃ MẤT theo #52 (file hiện tại thuộc #237) nên bracket
  không đếm lại được từ đĩa — bằng chứng còn lại: watcher log (147 poll,
  0 lệch) + poll0/verify/poll2/check-only trên đĩa + bracket T56-262 §1
  (cùng mẫu caveat #230 ở T2-263 §5(c) — parent (f)-263 đã chấp nhận FULL).
- **Lists 37 — KHÔNG đổi verdict:** lists #232 = 37, khác #230 (64) nhưng
  theo T5-260 §1c + parent (f)-260, lists không phải tiêu chí ổn định
  (các boot FULL trước: #224: 32, #225: 71, #221: 75, #226: 37, #227: 37,
  #229: 64, #230: 64).
- **CAVEAT — T5-264 CHƯA NỘP LIMITS chính thức lúc T2-264 chốt — kit
  round264-t5 chỉ có `t5-264-analyze.py` + wait scripts (05:53Z); không có
  DRAFT nào của T5-264 để đối chiếu.** T5-263 cũng CHƯA BAO GIỜ nộp LIMITS
  chính thức (chỉ có DRAFT 58.596 B — T2-263 §5/§6; T5-263 DRAFT phán Replay
  #232 = FULL, KHỚP T2-264 từng verdict). Nếu bản chính thức của T5-264 phán
  khác, parent lấy T5-264 làm chuẩn (T5 là thẩm quyền Replay).
- **→ Replay #232 = FULL FINAL (đề xuất). Chuỗi FULL 6 → 7.**
  POSTBOOT #232 = PASS FINAL thuộc parent (g)-263 đã phán (T56-263 xác nhận).
- **Replay #233 / #234 / #236 — KHÔNG thuộc brief T2-264 (T5 phán; T2 chỉ ghi
  dữ kiện):** Replay #233 = KHÔNG CÓ SỐ LIỆU (0 watcher poll trên #233 —
  T5-263 DRAFT). Replay #234: watcher kiếp 7: 51 poll #234, cuối 03:54:17Z
  dpkg 889, replay CHƯA XONG lúc #234 chết (T56-263 §4 + T2-263 §8) — T5-264
  phán. Replay #236: watcher kiếp 8 (`replay-watch-264.log`, 17 dòng): spawn
  05:41:38Z pid 82913 boot=93a78179, init dpkg 1569/md5 `3e244c05`, cache 180,
  lists 37, gst 269; poll cuối 05:47:10Z (dpkg 1569, ổn định) — CHẾT theo #56
  → T5-265/T2-265 phán.

## §7. GAP CHÉO CỬA SỔ 263 — KHÔNG CÓ OUTAGE MỚI
- **Cửa sổ đầy đủ đợt 263 [02:35:51Z, 05:35:51Z): 32 event eids 14386 → 14417,
  liên tục, KHÔNG hole** (T2 đếm trực tiếp; kiểm mở rộng tới eid 14418/14419
  lúc 05:35:51Z — reconciled + dispatched run mở đợt 264 — vẫn liên tục;
  KIỂM LẠI sau #56 bằng query eids 14386–14428 — 43 dòng, KHỚP từng timestamp).
  Gap max TRONG cửa sổ: **1.799,908 s** (eid 14392 → 14393,
  02:45:34.163146Z → 03:15:34.071637Z) **< ngưỡng 1.900 s**. Các gap lớn tiếp:
  1.579,898 s (14407→14408); 1.579,883 s (14395→14396); 1.316,342 s
  (14413→14414); 1.250,650 s (14404→14405); 549,111 s (14401→14402, chứa
  reboot #54); 483,599 s (14414→14415); 363,077 s (14386→14387); 219,674 s
  (14398→14399); 219,628 s (14410→14411); 219,413 s (14389→14390). Tất cả đều
  là cadence `reconciled` thưa bình thường của scheduler (không có run nào được
  lên lịch trong khoảng trống) — KHÔNG phải outage.
- Gap max cửa sổ 263 (1.799,908 s) nhỏ hơn gap max toàn cục 1.799,930 s
  (cửa sổ 259, parent (h)-260) đúng **0,022 s** — gap max toàn cục KHÔNG đổi.
- **CA #95 (GHI NHẬN — PARENT ĐÃ PHÁN Ở (h)-263):** run 73bcb82d SUCCEEDED,
  sched 1796783751, claimed 1796792836, finished 1796792850,
  **cf-final = 14 s < 60** (luật CA đứng: cf ≥ 60 mới TÍNH). Chuỗi nhạy
  **7 → 8**; chuỗi SUCCEEDED **18 → 19**; họ CA GIỮ 57; **F-218 47 → 48**
  (case #48 = 73bcb82d); chuỗi liên tiếp 27 → 28; (c2) GIỮ 11 (14 s ngoài
  khoảng 5..9 s). T2 kiểm lại trực tiếp `scheduler.job_runs` + eid 14414 —
  KHỚP parent (h)-263 từng số. T2-264 KHÔNG phán lại CA #95 và KHÔNG cộng
  thêm: parent (h)-262 đã phán 6 → 7 / 17 → 18 (đã chốt ở 262); CA #95 ở
  (h)-263 mới là 7 → 8 / 18 → 19 (bài học 262 — T2-262 §7 cộng đôi).
- **Gap chéo cửa sổ (reboot transitions):** #54: 14401 `succeeded`
  @03:45:34.129424Z (#234) → 14402 `requeued` @03:54:43.240219Z (#235) =
  549,111 s (btime #235 03:53:47Z nằm trong); #55: 14417 `succeeded`
  @05:15:34.117220Z (#235) → 14418 `reconciled` @05:35:51.072193Z (#236) =
  1.216,955 s (btime #236 05:23:52Z nằm trong; downtime 05:15:34Z →
  05:23:52Z = 498,0 s không có event vì không có run nào được lên lịch —
  run tiếp theo là run mở đợt 264 05:35:51Z). Cả hai đều < 1.900 s và đều giải
  thích được bằng reboot + cadence scheduler — **không gap nào là outage**.
  (Gap chứa #56: 14425 `succeeded` @05:45:34.163062Z → 14426 `requeued`
  @05:50:47.785866Z = 313,623 s — thuộc cửa sổ 264, T7-264/T2-265 kiểm;
  T2-264 ghi nhận: < 1.900 s.)
- **→ OUTAGE KHÔNG MỚI (tổng GIỮ 23).** T7-264 phán chính thức trên cửa sổ
  đầy đủ đợt 264; T2 chỉ tự kiểm chéo, không thay quyền T7.

## §8. ĐÍNH CHÍNH (p)(8)-263 — XÁC MINH THỜI ĐIỂM KẾT THÚC PROCESS (BRIEF T2-264 MỤC 5)
- Parent (p)(8)-263: T2-263 §8 "#54 killed attempt1" có vẻ SAI (attempt1 kết
  thúc 03:44:25Z exit 0 TRƯỚC #54 ~03:53:47Z).
- T2-264 kiểm trực tiếp trên đĩa (`chain-t4.log` round263-t4, dòng 464–466;
  KIỂM LẠI sau #56 — file trong hidden_files, không mất theo wipe):
  "vite-lock-v2: ĐÃ NHẢ (thread=t4 2026-12-09T03:44:25Z, giữ 216s)";
  "W1-ACTIVE xoa 2026-12-09T03:44:25Z tag=attempt1-1590cd9a rc=0";
  "== T4 attempt1-1590cd9a run-attempt exit=0 2026-12-09T03:44:25Z".
  File `attempt-done-attempt1-1590cd9a` mtime 03:44:25.410187616Z. Analyzers
  chạy 03:44:25Z → 03:44:48Z (ngoài cửa sổ attempt, rc-run-attempt=0).
- **→ XÁC NHẬN: W1 attempt1-1590cd9a kết thúc 03:44:25Z exit 0 (lượt hợp lệ),
  9m22s TRƯỚC #54 (03:53:47Z). "#54 killed attempt1" là SAI — lúc #54 xảy ra
  không còn process attempt nào để giết.** #54 giết: P1 F rep2 giữa seek, P2
  pan-c attempt 1, T56 harness run 1 giữa cr 85m4, T8 waiter, T9 daemon run 1,
  /tmp (theo (b)-263 — T2-264 không kiểm lại từng process này, chỉ xác minh
  attempt1 theo brief).
- **Bài học đứng: kiểm thời điểm kết thúc process (log + mtime file done)
  trước khi kết luận "bị reboot giết".**

## §9. ĐỐI CHIẾU CÁC LUỒNG KHÁC (đọc lần cuối ~07:21Z, sau GO DECODE-264 06:58:58Z)
- **T01-264 (ĐÃ NỘP, LIMITS 6.630 B / `4f60bce3`, .done — nộp TRƯỚC #56):**
  survey #236 (btime 1796793832, boot_id `93a78179…`, uptime/journal/`/proc/1`/
  kernel — KHỚP T2 §0 từng số); GAP §191 appended ~05:40:25Z (2.301.153 B /
  `225a8a37`, header dòng 3523, 20 bullet; §190 nguyên vẹn, chỉ đính chính
  TRONG §191 theo (p)(3)/(p)(16)-263); #235 survey 12/12 KHÔNG đầy đủ
  (journal mất) — Marker #235 CHƯA cộng; /tmp WIPE lần 3 (KHỚP T2 §0);
  T01 lưu ý `/tmp/count-264-draft.py` (8.108 B, mtime 05:38Z) — T10-264 kiểm
  nguồn gốc (đối chiếu mẫu kit mạo danh các đợt trước). T01 KHÔNG kiểm #56
  (nộp trước #56).
- **T1-264 (ĐÃ NỘP, LIMITS 15.730 B / `02b88392`, .done — nộp TRƯỚC #56):**
  backfill đọc #13 — revert VẪN ĐỨNG (lần thứ 10 liên tiếp NULL sau REVERT
  #2); phantom 15 → 14 (run 4568858f ĐÃ BỊ PRUNE, không phải lật trạng thái);
  sub-60 W264 = 33 run / tổng cf 415 (32/401 + run 73bcb82d cf 14 — KHỚP CA #95
  parent-263); T1 không phán lại CA.
- **T7-264 (ĐÃ NỘP, LIMITS 25.938 B / `9b47426e`, .done — nộp TRƯỚC #56):**
  CA #96 CHƯA PHÁN (run 4cc87e3e đang chạy — nay run đã bị requeue lên #237
  theo #56, T7-265/parent phán khi run kết thúc); (m) #235 đối chiếu KHỚP
  parent (d)-263 từng số (triple + legs + cửa sổ #235 chỉ đúng 1 triple;
  n 122/145 → 123/146 — KHỚP T2 §1); DECODE tự kiểm 0 F; #55 xác minh trực
  tiếp KHỚP brief cập nhật. T7 KHÔNG phán lại (m) #232 / #233 / #234 + CA #95.
  T7 KHÔNG kiểm #56 (nộp trước #56) — (m) #236/#237 thuộc T2-264/T2-265.
- **T9-264 (ĐÃ NỘP LIMITS 15.483 B / `78c9553c` — .done chưa thấy lúc T2 đọc
  05:53Z; nộp TRƯỚC #56):** daemon lan 1 trên #236 START 05:39:16Z; ENOSPC
  #235 close MẤT theo #55 (KHỚP T2 §4); ENOSPC #236 relaunch 2 @05:39:16Z
  (T2-264 phán UNDETERMINED ở §5 sau khi #236 chết); pin #235 số liệu đầy đủ
  88 mẫu / 12 CEIL, run dài nhất 9 → T5-265 phán (T9 KHÔNG phán trước); khe
  mù #55 sampler 993 s; pin #234 đề xuất KHÔNG GHIM (T5-264 phán). Đính chính
  nhỏ — T9-264 §0 "/tmp KHONG bi wipe hoan toan" SAI câu chữ (xem §0); không
  đổi verdict nào.
- **T5-264 (CHƯA NỘP LIMITS lúc T2 chốt — kit chỉ có `t5-264-analyze.py` +
  wait scripts 05:53Z):** thẩm quyền Replay #232/#233/#234 + pin #234 FINAL +
  RAM-min 263 đầy đủ + B2 #74 / live #82. T2-264 phán Replay #232 độc lập từ
  đĩa (xem §6 + CAVEAT). T5-263 DRAFT (58.596 B) phán Replay #232 = FULL —
  KHỚP T2-264.
- **T56-264 (CHƯA NỘP — kit đã dựng; watcher kiếp 8 spawn 05:41:38Z pid 82913
  boot=93a78179, init dpkg 1569/md5 `3e244c05`, cache 180, lists 37, gst 269;
  poll cuối 05:47:10Z — CHẾT theo #56):** POSTBOOT #235 FINAL + POSTBOOT
  #236 thuộc T56-264 (T2 không phán). Cờ POSTBOOT #236 trên đĩa:
  `POSTBOOT_PASS-93a78179` 1.097 B / `8c0085a2` (05:41Z). Cờ POSTBOOT #235:
  1.328 B / `46300636` (T01 kiểm lại 05:38:46Z — KHỚP (p)(10)-263).
- **P3-264 (ĐÃ NỘP, LIMITS 55.651 B / `424787f6`, .done):** DECODE-264 S1
  [05:47:35Z, 05:49:32Z] BỊ #56 NGẮT 05:49:44Z (12 s sau khi S1 xong); rerun
  D1c, **GO 06:58:58Z** (5/5 OK att1; marker GO 06:58:58Z). T2 nộp SAU GO
  (xem §10). **T4-264 (CHƯA NỘP):** gate264.sh trỏ đúng
  round264-t4 (6 marker); monitor poll #2/#3 05:41Z boot=93a78179,
  decode-flag=0 (trước #56; monitor im lặng sau #56 lúc T2 kiểm 05:53Z).
  **T8-264/T10-264 (CHƯA NỘP lúc T2 chốt).**
- **Ghi chú cho T2-265:** (m) #237 RAW = 1 (§1 — triple 14426/27/28, legs
  63,786/64,025/64,109 ms; run 4cc87e3e) + ENOSPC #237 (T9-265 relaunch driver
  trên #237; T2-264 không có số liệu) + Replay #233 (0 dữ liệu — T5 phán) +
  Replay #234 (watcher kiếp 7: 51 poll, cuối 03:54:17Z dpkg 889, chưa xong lúc
  #234 chết — T5 phán) + Replay #236 (watcher kiếp 8 chết theo #56, poll cuối
  05:47:10Z dpkg 1569 ổn định — T5-265/T2-265 phán) + pin #235 (T5-265 phán;
  số liệu T9-264 §3.8: 88 mẫu, 12 CEIL, run dài nhất 9) + POSTBOOT #235 FINAL
  (T56-264 xác nhận) + (m) #237 FINAL khi #237 chết.
  Neo chuỗi nếu parent chấp nhận §1+§2+§3+§4+§5+§6: n (m) 123/147; ENOSPC 139 /
  set 84 / consecutive 74; FULL 7 (nếu T5-264 phán khác §6 thì parent lấy
  T5-264 làm chuẩn); OUTAGE tổng GIỮ 23. (Nếu parent giao ENOSPC #236 lại
  T2-265: ENOSPC 138 / set 83 / consecutive 73; n (m) vẫn 123/147.)
  **Tổng live đúng của 261 đầy đủ là 8.523** (parent (p)(6)-262 đính chính;
  "8.637" trong T5-262 §5b/§11 + T4-262 §0 là SAI do đếm đôi 114 mẫu frozen)
  — T2-264 KHÔNG lặp lại con số sai này; đối chiếu RAM-min/B2/live với
  T5-264/T9-264 theo 8.523.

## §10. KIT + CỜ NỘP
- Kit `hidden_files/round264-t2/` (chọn lọc): gate264.py (gate 6 marker,
  round264-t4); write-limits264.py (writer kèm gate); m232-verify264.log
  (log xác minh: triple muse.db, legs, gap, ENOSPC, Replay #232 + đính chính
  (p)(8)-263 + reboot #55/#56 + /tmp WIPE).
- Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND264_T2_LIMITS.md`, (2) cùng tên +
  `.done` (0 B, tạo SAU khi LIMITS chốt), (3)
  `repo-1-push/paths-loop/phase9-round264-t2.txt` (NUL-delimited, trailing NUL,
  chỉ file text — LIMITS + .done).
- Gate tuân thủ: mọi lần ghi trong đợt này đều qua gate264.require_clear()
  ngay trước open(). Nháp LIMITS + log xác minh soạn trong /tmp TRƯỚC GO
  (trong cửa DECODE, ghi trung gian chỉ ra /tmp theo luật); LIMITS viết
  SAU GO DECODE-264 — DECODE-264 S1 [05:47:35Z, 05:49:32Z], BỊ #56 NGẮT
  05:49:44Z; rerun D1c, GO 06:58:58Z (P3 LIMITS 55.651 B / `424787f6`,
  07:20:44Z).
- **Provenance — /tmp WIPE lần 4 tại #56 (ghi trung thực):** reboot #56
  (05:49:44Z) WIPE /tmp lần 4 — toàn bộ nháp LIMITS (26.010 B, không còn mục chờ, soạn
  05:44–05:45Z) + log xác minh + gate264.py + write-limits264.py + waiter
  của T2 đều mất (cùng mẫu #51 ở T2-262 §9(b), #54 ở T2-263 §9). T2 viết lại
  cả năm từ context của chính T2 + **KIỂM LẠI TOÀN BỘ số sau #56** (query
  muse.db eids 14386–14428 KHỚP từng timestamp; driver.out/watcher log/
  chain-t4.log trong hidden_files không mất theo wipe — kiểm lại trực tiếp
  05:52–05:53Z): mọi số trước #56 giữ nguyên; số mới sau #56 ((m) #236 = 0,
  (m) #237 RAW = 1, ENOSPC #236, #56) kiểm mới hoàn toàn. Không số liệu nào
  bịa thêm.
- Ghi chú cho parent (không thuộc brief T2-264, parent xử lý ở main chat):
  (a) (m) #235 = 1 FINAL + (m) #236 = 0 FINAL (§1) + ENOSPC #233/#234/#235/
  #236 = UNDETERMINED FINAL (§2/§3/§4/§5) + Replay #232 = FULL FINAL (§6) là
  đề xuất FINAL — parent quyết ở §14.2-264. (b) Reboot #55/#56 parent CHƯA
  phán THẬT/KHÔNG (T01/T7/T9/T2 xác minh #55 độc lập KHỚP TỪNG SỐ: btime
  1796793832, boot_id 93a78179…, #235 sống 5.405 s, kernel GIỮ; #56 chỉ T2
  xác minh độc lập lúc này: btime 1796795384, boot_id 992b3191…, #236 sống
  1.552 s, kernel GIỮ). (c) (m) #237 RAW = 1 — T2-265 phán FINAL khi #237
  chết. (d) `/tmp/count-264-draft.py` (8.108 B, mtime 05:38Z) — T01-264 §5
  lưu ý, T10-264 kiểm nguồn gốc (đối chiếu mẫu kit mạo danh các đợt trước);
  file này cũng đã mất theo wipe #56 (chỉ còn trong ghi nhận của T01).
  (e) T5-263 CHƯA BAO GIỜ nộp LIMITS chính thức (chỉ DRAFT) — parent lưu ý
  khi lấy T5 làm chuẩn Replay (T5-264 chưa nộp lúc T2 chốt).
