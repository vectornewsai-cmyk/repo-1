# [GATE260 clear before write /home/hatch/workspace/repo-1/docs/PHASE9_ROUND260_T2_LIMITS.md (submit T2-260 LIMITS) (waits=0, final re-check clean)]
# PHASE9_ROUND260_T2_LIMITS.md
# T2-260 — (m) / ENOSPC / Replay — ĐỢT 260
# Mở đợt: 17:35:51Z 08/12/2026 (00:35:51 +07 09/12). Nộp: ~17:42Z 08/12/2026.
# Boot lúc nộp: #226, boot_id 86e54f40-e21d-45a5-a8e8-a037757c5afb, btime 1796745142 = 15:52:22Z
#   (boot #226 CÒN SỐNG lúc nộp — (m) #226 / ENOSPC #226 / Replay #226 CHƯA FINAL-eligible;
#   xem §0. T2-261 phán FINAL khi #226 chết.)
# MỌI phán quyết dưới đây là ĐỀ XUẤT cho parent — parent phán ở §14.2-260.
# Không tự nhận là quyết của parent. Không push GitHub, không release/tag.
# Kiểm MARKER trước MỌI lần ghi (6 đường: 3 W1 + 3 DECODE, round260-t4);
# mọi lần ghi trong đợt này đều qua gate260.require_clear() ngay trước open(), waits=0 trừ khi ghi rõ.
# Neo parent-259: agg-259 71.751 B / md5 51c66d3e, ĐỢT SẠCH #40, (q) parent-259 = 53;
# r259 = 14/31/31/28; 204–259 = 706/3.075/2.887/2.843; n (m) 116/136.
# Phạm vi brief T2-260: (m) #226 FINAL (khi #226 chết), ENOSPC #225/#226, Replay #226,
# đối chiếu T5-260 (Replay #226 + (m) #226) và T9-260 (pin).
# ĐÍNH CHÍNH BRIEF QUAN TRỌNG (xem §2/§5/§7): parent-259 §14.2 (d)/(f)/(h) ĐÃ PHÁN
# (m) #225 = 0 FINAL, Replay #225 = FULL FINAL, CA #91 = KHÔNG TÍNH — T2-260
# xác minh độc lập + ghi nhận, KHÔNG phán lại ba mục này. Chỉ ENOSPC #225 là
# T2-260 phán (đề xuất) FINAL trong đợt này; (m) #226 + ENOSPC #226 + Replay #226
# chỉ ghi RAW/QUAN SÁT vì #226 còn sống lúc nộp (xem §0).

## §0. BOOT #226 CÒN SỐNG LÚC NỘP — BA VERDICT #226 CHƯA FINAL-ELIGIBLE
- Kiểm trực tiếp lúc ~17:41Z: `uptime -s` = 15:52:22Z, boot_id
  `86e54f40-e21d-45a5-a8e8-a037757c5afb` (KHỚP brief + parent (d)-259),
  `journalctl --list-boots` chỉ còn idx 0 = #226 (first entry 15:52:40Z).
  Không có reboot #46 tới lúc nộp.
- Hệ quả đứng (như (m) #225 ở T2-259 §7): boot còn sống → cửa sổ chưa đóng →
  (m) #226 chỉ ghi RAW = 1 (§1), ENOSPC #226 chỉ ghi QUAN SÁT (§4),
  Replay #226 chỉ ghi QUAN SÁT (§6). **T2-261 phán FINAL cả ba khi #226 chết.**
- Run mở đợt 260 `ec9fe94c-3f65-4eb6-8a36-098cd57d456b` (job vcut-build-loop):
  dispatched eid 14281 @17:35:51.107562Z, sched = claimed = started =
  1796751351, status `running`, finished NULL (T2 kiểm trực tiếp
  `scheduler.job_runs` lúc ~17:39Z). CA đợt 260 → T7-260 phán khi run kết thúc.

## §1. (m) #226 RAW = 1 — CHƯA FINAL (boot còn sống; T2-261 phán FINAL khi #226 chết)
- Triple (kiểm độc lập qua muse.db, KHỚP TỪNG SỐ với parent (d)-259):
  eid 14264 `requeued_after_restart` @15:53:07.832413Z +
  eid 14265 `dispatched` @15:53:07.941036Z +
  eid 14266 `reattached_after_restart` @15:53:07.979353Z,
  run `83213d9b-0d64-4c8f-b163-2eb090206984` (run mở đợt 259, job vcut-build-loop).
  Legs python-verified vs btime 1796745142: **45,832 / 45,941 / 45,979 ms**
  (tính trực tiếp từ timestamp muse.db: 45,832.413 / 45,941.036 /
  45,979.353 ms — làm tròn theo quy ước đứng).
- Truy vấn toàn cửa sổ quan sát được [15:52:22Z, 17:35:51Z): đúng **2** sự kiện
  recovery (`requeued/reattached`) — chính là triple trên, 1 run duy nhất
  (83213d9b). Không có sự kiện recovery MUỘN nào cho run 83213d9b sau eid
  14266 (kiểm lại tới eid mới nhất 14281). Các `dispatched`/`succeeded` khác
  trong cửa sổ đều là run ngắn succeeded trong vài chục ms — không phải recovery.
- Dãy eid trong cửa sổ [15:52:22Z, 17:41:16Z): 14264 → 14281, liên tục
  18 event, KHÔNG hole (T2 đếm trực tiếp — xem §8).
- Run 83213d9b: dispatched eid 14265 @15:53:07.941036Z (restart trên #226);
  **succeeded, finished 1796750507 (= 17:21:47Z), claimed 1796750492,
  cf-final 15 s** (T2 kiểm trực tiếp `scheduler.job_runs` + eid 14279
  `succeeded` @17:21:47.344006Z — KHỚP parent (h)-259 từng số).
  CA #91 (run 83213d9b) thuộc parent — T2 KHÔNG phán lại (xem §7).
- **→ (m) #226 RAW = 1 (chưa FINAL). n (m) GIỮ 116/136 tới khi parent
  chấp nhận (m) #226 = 1 FINAL (khi đó 116/136 → 117/137).**

## §2. (m) #225 = 0 — FINAL: PARENT-259 ĐÃ PHÁN Ở (d); T2-260 XÁC MINH ĐỘC LẬP, KHÔNG PHÁN LẠI
- Parent-259 (d): **(m) #225 = 0 FINAL** (n (m) 116/135 → 116/136).
  T2-260 KHÔNG tự nhận mình là người phán #225 FINAL.
- **Xác minh độc lập của T2-260 (truy vấn mới trong đợt này):** toàn cửa sổ
  đầy đủ [14:27:44Z, 15:52:22Z): **0** sự kiện `requeued_after_restart` /
  `reattached_after_restart` — truy vấn [14:27:44Z, 17:35:51Z) chỉ trả đúng
  2 sự kiện recovery, cả hai đều là triple #226 (eid 14264/14266).
  KHỚP T5-259b §1e (17 event eids 14247→14263 liên tục, 0 recovery) +
  parent (d)-259 từng số. Không có run nào đang chạy lúc 14:27:44Z
  (run cuối trước #44 succeeded 14:15:34Z; run 83213d9b dispatch 14:35:51Z).
- **→ (m) #225 = 0 FINAL (parent đã phán; T2-260 đồng thuận sau khi kiểm
  độc lập). n (m) GIỮ 116/136 sau #225** (đã đếm trong 116/136 của parent-259).

## §3. ENOSPC #225 = UNDETERMINED — FINAL (ĐỀ XUẤT)
- Điểm đo (driver T9-259, `round259-t9/driver.out`, boot #225 ba3acf6f,
  T2 kiểm trực tiếp file — md5 `c5814547`, 6 dòng):
  open-259 = **6** @14:42:35Z + relaunch-259-225 = **6** @14:42:36Z
  (enospc = inotify = failed = 6; headroom = 0, ceiling 64.256).
  T2-259 đo độc lập: **4** @~14:39Z (toàn inotify).
  T56-259 đo độc lập: **3** @14:40Z → **6** @14:42:40Z → **41** @15:43:57Z
  (cadence ~70 s, KHỚP mẫu #221/#222/#224 — xem T56-259 §1).
- **close: KHÔNG ĐO ĐƯỢC** — #225 chết ~15:52:22Z (reboot #45 THẬT,
  parent (b)-259), TRƯỚC mốc mid ~16:05Z và mốc close ~17:30Z; driver
  pid 9644 chết cùng #45; journal #225 ĐÃ MẤT (`journalctl --list-boots`
  lúc T2 kiểm chỉ còn idx 0 = #226). Grep toàn `round259-t9/` +
  `round260-t9/` không thấy điểm đo ENOSPC #225 nào sau 15:43:57Z.
  Giá trị cuối đo được trên #225 = **41** (@15:43:57Z); giá trị lúc chết
  (15:52:22Z) không xác định được → verdict UNDETERMINED theo tiền lệ
  #215/#216/#217/#218/#219/#220/#221/#222/#223/#224.
- **Chuỗi 127 → 128; set 72 → 73; consecutive 62 → 63.**
  (Từ neo parent-259 (e) sau #224: chuỗi 127 / set 72 / consecutive 62.)
- Headroom #225: **0** ở mọi điểm đo (cap 30.000, ceiling 64.256) —
  pool watch ĐÃ ĐẦY. EDQUOT #225 = **0** (T56-259 xác nhận tới lúc nộp cờ
  15:43:57Z). Disk /home/hatch 50G trống (67%) lúc ~17:41Z — KHÔNG ĐỔI
  so với 50G lúc T56-259 nộp (T9-259 đo 51G lúc 14:49Z).

## §4. ENOSPC #226 — QUAN SÁT (KHÔNG FINAL: boot còn sống, số vẫn tăng)
- Điểm đo (driver T9-259 driver-226 + driver T9-260, T2 kiểm trực tiếp):
  relaunch-259-226 = **0** @15:55:08Z (baseline sạch — journal #226 mới;
  headroom = 0) → close-259-226 = **19** @17:30:10Z (driver-226 done
  17:30:10Z; headroom = **5**, cap 30.000, ceiling 64.256) →
  open-260 = relaunch-260-226 = **26** @17:41:05Z (T9-260 driver.out;
  headroom = **0**).
- T2 đo độc lập (journalctl -b 0, toàn inotify, cùng mẫu
  `home-assistant-ensure.service: Failed to add control inotify watch
  descriptor ... No space left on device`): **24** @~17:39Z → **25**
  @17:40:06Z → **26** @17:41:16Z — KHỚP T9-260 từng số (26 @17:41:05Z).
  Lần ENOSPC đầu trên #226 @15:55:26Z; cadence ~70 s, KHỚP mẫu #225.
- **KHÔNG phán FINAL:** boot #226 còn sống, ENOSPC vẫn tăng từng phút
  (19 → 26 trong 11 phút); giá trị lúc chết chưa biết → T2-261 phán
  FINAL khi #226 chết (dự kiến UNDETERMINED nếu close lại không đo được,
  theo tiền lệ — T2-261 quyết).
- Headroom: 5 @17:30:10Z → 0 @17:41:05Z (pool đầy lại khi ENOSPC tăng
  19 → 26). EDQUOT #226 = **0** (journalctl -b 0 lúc ~17:41Z).
  Trần inotify đo trực tiếp trên #226: **64.256** (KHỚP neo parent-259 (e)).
- **Chuỗi/set/consecutive CHƯA +1 cho #226** (chờ T2-261 phán FINAL;
  nếu parent chấp nhận #225 UNDETERMINED ở §3: chuỗi 128 / set 73 /
  consecutive 63).

## §5. Replay #225 = FULL — FINAL: PARENT-259 ĐÃ QUYẾT Ở (f); T2-260 XÁC MINH ĐỘC LẬP, KHÔNG PHÁN LẠI
- Parent-259 (f): "Replay #225 = FULL FINAL". T2-260 xác minh độc lập
  trên đĩa (không phán lại):
- Watcher-259 (T56-259, pid 5219): `replay-watch-259.log` (82 dòng,
  md5 `ee0b890e`): REPLAY_DONE **15:20:07Z** (dpkg 1.519/`28492877`,
  gst 269, cache 181, lists 71) + **66 poll ổn định** 15:20:07Z →
  15:52:58Z, TẤT CẢ giống hệt nhau (dpkg 1.519/`28492877`, gst 269,
  cache 181, lists 71, apt=[] apt2=[] dpkg=[]). T2 đếm trực tiếp
  `grep -c "poll dpkg_lines"` = **76** (10 poll đầu dpkg 2/`50297488` +
  66 poll sau REPLAY_DONE) — KHỚP T5-259b §1f từng số. Poll cuối
  15:52:58Z — 36 s SAU btime #226 (watcher linger theo #45).
- T2 md5sum trực tiếp 4 file (KHỚP T5-259b §1f từng số):
  poll0 `t56-postboot-poll0-ba3acf6f.log` 1.146 B / `46e68e1b` (exit 1,
  FAIL lúc replay live); verify `t56-postboot-verify-ba3acf6f.log`
  816 B / `10612a80` (PASS); poll2 `t56-postboot-poll2-ba3acf6f.log`
  816 B / `10612a80`; watcher check-only `t5-postboot-poll0-ba3acf6f.log`
  816 B / `10612a80` — **ba nguồn byte-identical**. Cờ
  `POSTBOOT_PASS-ba3acf6f` 728 B / `b3719cd4` có trên đĩa.
- **→ Replay #225 = FULL FINAL (parent đã phán; T2-260 đồng thuận sau khi
  kiểm độc lập). Chuỗi FULL GIỮ 2 sau #225** (0 → 1 → 2 theo (f)-259;
  #226 chưa cộng — xem §6).

## §6. Replay #226 — QUAN SÁT (KHÔNG đề xuất FULL FINAL lúc này; T5-260 là thẩm quyền, T2-261 chốt)
- **Đo trực tiếp trên #226 lúc ~17:40Z (cùng phương pháp watcher-259):**
  dpkg.log **1.519 dòng, md5 `5d40cf56`**, mtime 16:06:45Z — ĐÓNG BĂNG từ
  16:06:45Z (boot+14m23s); hoạt động apt đầu 15:53:11Z (boot+49s,
  "startup packages configure"); "startup archives unpack" 16:04:58Z;
  cài cuối `libwebkitgtk-6.0-4` 16:06:45Z. **0 apt/dpkg đang chạy**
  (ps trực tiếp lúc ~17:40Z). Ổn định ~94 phút (16:06:45Z → 17:41Z).
- cache = **181** .deb (KHỚP #225); gst_sys =
  `ls /usr/lib/x86_64-linux-gnu/gstreamer-1.0/ | wc -l` = **269**
  (KHỚP #225); libs đã cài: `libwebkitgtk-6.0-4` 2.52.6 + 
  `libgtk-4-media-gstreamer` 4.14.5 (dpkg -l: `ii` cả hai).
- **LỆCH MỞ — lists = 37, KHÁC 71 lúc REPLAY_DONE của #225:**
  `ls /var/lib/apt/lists/ | wc -l` = 37 (chỉ có `mirror.cogentco.com`
  + auxfiles/lock/partial; KHÔNG có `azure.archive.ubuntu.com` dù
  `ubuntu.sources` cấu hình CẢ HAI URI). Trên #225 lists đi 3 → 71
  (34 file/mirror × 2 + 3 = 71); trên #226 chỉ fetch 1 mirror (34 + 3
  = 37). Lists dir mtime 16:04:55Z — apt-get update #226 chỉ lấy 1
  mirror (hoặc azure lỗi — không có log update còn lại để xác minh).
  Hai mirror phục vụ cùng bộ Ubuntu archive nên tập package CÓ THỂ
  vẫn đủ (dpkg 1.519 dòng + libs đủ là bằng chứng), nhưng lệch số
  lists là khác biệt đo được so với trạng thái REPLAY_DONE của #225 —
  T2-260 KHÔNG tự kết luận FULL.
- **Đối chiếu T56-260 (watcher-260, spawn 17:40:57Z, pid 182741):**
  init state KHỚP TỪNG SỐ với T2 (dpkg 1.519/`5d40cf56`, mtime
  16:06:45Z, cache 181, lists 37, gst 269) + postboot check-only
  exit 0 @17:40:58Z (`replay-watch-260.log` — T2 đọc trực tiếp).
  T56-260 là nguồn xác nhận POSTBOOT #226; T5-260 là thẩm quyền phán
  Replay #226.
- **→ Replay #226: QUAN SÁT — replay CÓ VẺ hoàn tất (dpkg đóng băng
  94 phút, đủ libs, 0 apt/dpkg chạy), NHƯNG lists 37 ≠ 71 + boot còn
  sống → KHÔNG đề xuất FULL FINAL lúc này. Chuỗi FULL GIỮ 2. T5-260
  phán (xem §8); T2-261 chốt FINAL khi #226 chết.**

## §7. CA #91 (GHI NHẬN — PARENT ĐÃ PHÁN) + (m) #226 (QUAN SÁT)
- **CA #91 = KHÔNG TÍNH (parent-259 (h) đã phán — T2-260 KHÔNG phán lại):**
  run 83213d9b SUCCEEDED, sched 1796740551, claimed 1796750492, finished
  1796750507, **cf-final = 15 s < 60** (luật CA đứng: cf ≥ 60 mới TÍNH).
  Chuỗi nhạy 3 → 4; chuỗi SUCCEEDED 14 → 15; họ CA GIỮ 57 = 32S/17T/8F;
  **F-218 43 → 44** (case #44 = 83213d9b); chuỗi liên tiếp 23 → 24;
  (c2) GIỮ 11. T2 kiểm lại trực tiếp `scheduler.job_runs` + eid 14279 —
  KHỚP parent (h)-259 từng số.
- **(m) #226 RAW = 1 (quan sát, cho T2-261):** xem §1.

## §8. ĐỐI CHIẾU CÁC LUỒNG KHÁC (đọc lần cuối ~17:41Z)
- **T1-260 (đã nộp, LIMITS + .done):** T2 chưa đối chiếu số chi tiết
  (ngoài brief) — T1 là thẩm quyền backfill/claimed; T2 chỉ ghi nhận
  run 83213d9b SUCCEEDED KHỚP T1 về trạng thái (xem §1/§7).
- **T5-260 (CHƯA NỘP lúc T2 chốt — thư mục round260-t5 còn trống):**
  đối chiếu Replay #226 + (m) #226 chưa làm được trực tiếp. T2 tự kiểm
  Replay #226 bằng phương pháp watcher (xem §6); T5-260 là thẩm quyền
  phán Replay #226 — nếu T5-260 phán khác, parent lấy T5-260 làm chuẩn.
- **T9-260 (đang chạy — kit + driver đã chạy):** driver.out
  open-260 = relaunch-260-226 = **26** @17:41:05Z (KHỚP T2 từng số,
  xem §4); pin #226 + RAM-min 259 đầy đủ thuộc T9-260 (chưa nộp lúc
  T2 chốt — T2 KHÔNG phán pin).
- **T56-260 (đang chạy):** watcher-260 pid 182741 spawn 17:40:57Z trên
  #226 (END 20:35:51Z); init state KHỚP T2 từng số (xem §6);
  postboot check-only exit 0 @17:40:58Z. POSTBOOT #225 FINAL +
  POSTBOOT #226 + STALE thuộc T56-260.
- **T7-260 / T01-260 / T4-260 / T8-260:** chưa nộp LIMITS lúc T2 chốt.
  **T2 tự kiểm OUTAGE chéo (không thay quyền T7):** cửa sổ quan sát
  [15:52:22Z, 17:41:16Z), 18 event eids 14264 → 14281 liên tục, KHÔNG
  hole; gap max **1.799,930 s** (eid 14275 → 14276) < ngưỡng 1.900 s;
  gap tới cuối cửa sổ 0,034 s → **KHÔNG có tín hiệu OUTAGE trong cửa
  sổ quan sát được** (T7-260 phán chính thức trên cửa sổ đầy đủ đợt 260).
- **Ghi chú cho T2-261:** (m) #226 RAW = 1 (§1) + ENOSPC #226 quan sát
  (§4: relaunch 0 @15:55:08Z, close-259-226 19 @17:30:10Z, live 26
  @17:41:16Z, headroom 0) + Replay #226 quan sát (§6: dpkg 1.519/
  `5d40cf56`, lists 37 ≠ 71 — chờ T5-260 phán) — phán FINAL cả ba khi
  #226 chết. Neo chuỗi nếu parent chấp nhận §3: ENOSPC 128 / set 73 /
  consecutive 63; FULL GIỮ 2; n (m) 116/136 (→ 117/137 nếu (m) #226 = 1
  FINAL được chấp nhận).

## §9. KIT + CỜ NỘP
- Kit `hidden_files/round260-t2/` (chọn lọc): gate260.py (gate 6 marker,
  round260-t4); write-limits260.py (writer kèm gate); m226-verify260.log
  (log xác minh: triple muse.db, legs, watcher parse, ENOSPC, Replay #226).
- Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND260_T2_LIMITS.md`, (2) cùng tên +
  `.done` (0 B, tạo SAU khi LIMITS chốt), (3)
  `repo-1-push/paths-loop/phase9-round260-t2.txt` (NUL-delimited, trailing NUL,
  chỉ file text — LIMITS + .done).
- Ghi chú cho parent (không thuộc brief T2-260, parent xử lý ở main chat):
  (a) brief giao "T2-260 phán (m) #226 FINAL" — KHÔNG làm được lúc nộp vì
  #226 CÒN SỐNG; T2-260 chỉ ghi RAW = 1 đã kiểm độc lập + chờ T2-261 phán
  FINAL (cùng mẫu (m) #225 ở T2-259). (b) Tương tự, ENOSPC #226 + Replay
  #226 chỉ ghi QUAN SÁT (boot còn sống; Replay thêm lệch lists 37 ≠ 71).
  (c) ENOSPC #225 = UNDETERMINED (đề xuất FINAL) là verdict FINAL duy
  nhất T2-260 phán trong đợt này. (d) n (m) sau đợt này GIỮ 116/136 nếu
  parent chấp nhận (m) #226 RAW = 1 (chưa FINAL); chuỗi ENOSPC 128 /
  set 73 / consecutive 63 nếu parent chấp nhận §3; chuỗi FULL GIỮ 2.
