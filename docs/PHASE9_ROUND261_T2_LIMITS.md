# [GATE261 clear before write /home/hatch/workspace/repo-1/docs/PHASE9_ROUND261_T2_LIMITS.md (submit T2-261 LIMITS) (waits=0, final re-check clean)]
# PHASE9_ROUND261_T2_LIMITS.md
# T2-261 — (m) / ENOSPC / Replay — ĐỢT 261
# Mở đợt: 20:35:51Z 08/12/2026 (03:35:51 +07 09/12). Nộp: ~20:44Z 08/12/2026.
# Boot lúc nộp: #229, boot_id 4ec0d965-0f3a-4310-a08e-741e07b49a77, btime 1796762024 = 20:33:44Z
#   (boot #229 CÒN SỐNG lúc nộp — (m) #229 chỉ ghi RAW = 0; T2-262 phán FINAL khi #229 chết.)
# MỌI phán quyết dưới đây là ĐỀ XUẤT cho parent — parent phán ở §14.2-261.
# Không tự nhận là quyết của parent. Không push GitHub, không release/tag.
# Kiểm MARKER trước MỌI lần ghi (6 đường: 3 W1 + 3 DECODE, round261-t4);
# mọi lần ghi trong đợt này đều qua gate261.require_clear() ngay trước open(), waits=0 trừ khi ghi rõ.
# Neo parent-260 (§14.2-260 bản parent thật, agg 73.876 B / f824f6d9, ĐỢT SẠCH #41):
# r260 = 14/32/32/29; 204–260 = 720/3.107/2.916/2.872; n (m) 118/138;
# ENOSPC chuỗi 128 / set 73 / consecutive 63 (sau #225 UNDETERMINED);
# chuỗi FULL 3 (sau #226 FULL FINAL); OUTAGE tổng GIỮ 23, gap max 1.799,930 s.
# Phạm vi brief T2-261: (m) #228 FINAL, (m) #229 RAW, ENOSPC #226/#227,
# Replay #227, gap chéo cửa sổ 260 (kể cả gap trong-run #46→#47 6.742,94 s).
# KHÔNG PHÁN LẠI (brief + parent (d)/(h)-260): (m) #227 = 1 FINAL và
# CA #92 = KHÔNG TÍNH — parent đã phán; T2-261 chỉ xác minh độc lập + ghi nhận (§2/§7).

## §0. BOOT #228 ĐÃ CHẾT, #229 ĐANG SỐNG — BA VERDICT #228/#227 FINAL-ELIGIBLE
- Kiểm trực tiếp lúc ~20:39–20:43Z: `uptime -s` = 20:33:44Z, boot_id
  `4ec0d965-0f3a-4310-a08e-741e07b49a77` (KHỚP brief), `journalctl --list-boots`
  chỉ còn idx 0 = #229 (first entry 20:34:07Z). Boot #228 ĐÃ CHẾT 20:33:44Z
  (reboot #48, #228→#229) → (m) #228 FINAL-eligible (§1).
- Boot #227 ĐÃ CHẾT 19:45:22Z (reboot #47, #227→#228, parent (b)-260:
  REBOOT THẬT) → Replay #227 FINAL-eligible (§6); ENOSPC #226/#227
  FINAL-eligible (§4/§5 — cả hai boot đều đã chết trước mốc close).
- Boot #229 CÒN SỐNG lúc nộp → (m) #229 chỉ ghi RAW = 0 (§3).
  Run mở đợt 261 `5a986a49-868b-4017-8a36-a6fffdc47854` (job vcut-build-loop):
  dispatched eid 14317 @20:35:51.093731Z, sched = started = claimed =
  1796762151, status `running`, finished NULL (T2 kiểm trực tiếp
  `scheduler.job_runs` lúc ~20:42Z). CA đợt 261 → T7-261 phán khi run kết thúc.

## §1. (m) #228 = 1 — FINAL (ĐỀ XUẤT)
- Triple (kiểm độc lập qua muse.db, KHỚP TỪNG SỐ với parent (d)-260):
  eid 14309 `requeued_after_restart` @19:46:07.991705Z +
  eid 14310 `dispatched` @19:46:08.076769Z +
  eid 14311 `reattached_after_restart` @19:46:08.119684Z,
  run `ec9fe94c-3f65-4eb6-8a36-098cd57d456b` (run mở đợt 260, job vcut-build-loop).
  Legs python-verified vs btime #228 1796759122 (= 19:45:22Z): **45,992 / 46,077 / 46,120 ms**
  (tính trực tiếp từ timestamp muse.db: 45,991.705 / 46,076.769 / 46,119.684 ms).
- Truy vấn toàn cửa sổ [19:45:22Z, 20:42:36Z): đúng **2** sự kiện recovery
  (`requeued/reattached`) — chính là triple trên, 1 run duy nhất (ec9fe94c).
  Không có sự kiện recovery MUỘN nào cho run ec9fe94c sau eid 14311
  (kiểm lại tới eid mới nhất 14320). Các `dispatched`/`succeeded` khác
  trong cửa sổ đều là run ngắn succeeded trong vài chục ms — không phải recovery.
- Dãy eid trong cửa sổ [17:35:51Z, 20:42:36Z): 14281 → 14320, liên tục
  40 event, KHÔNG hole (T2 đếm trực tiếp — xem §8).
- Run ec9fe94c: dispatched lại eid 14310 @19:46:08.076769Z (restart trên #228);
  **succeeded, finished 1796759840 (= 19:57:20Z), claimed 1796759817,
  cf-final 23 s** (T2 kiểm trực tiếp `scheduler.job_runs` + eid 14312
  `succeeded` @19:57:20.763170Z — KHỚP parent (h)-260 từng số).
  CA #92 (run ec9fe94c) thuộc parent — T2 KHÔNG phán lại (xem §7).
- #228 chết 20:33:44Z (reboot #48; #228 sống 2.902 s) → FINAL-eligible.
- **→ (m) #228 = 1 FINAL (đề xuất). n (m) 118/138 → 119/139 nếu parent chấp nhận.**

## §2. (m) #227 = 1 — FINAL: PARENT-260 ĐÃ PHÁN Ở (d); T2-261 XÁC MINH ĐỘC LẬP, KHÔNG PHÁN LẠI
- Parent-260 (d): **(m) #227 = 1 FINAL** (n (m) 117/137 → 118/138).
  T2-261 KHÔNG tự nhận mình là người phán #227 FINAL.
- **Xác minh độc lập của T2-261 (truy vấn mới trong đợt này):** triple
  eid 14288 `requeued_after_restart` @17:53:44.890659Z +
  eid 14289 `dispatched` @17:53:44.975043Z +
  eid 14290 `reattached_after_restart` @17:53:45.049468Z, run ec9fe94c;
  legs vs btime #227 1796752378 (= 17:52:58Z): **46,891 / 46,975 / 47,049 ms**
  (46,890.659 / 46,975.043 / 47,049.468 ms tính trực tiếp) — KHỚP parent (d)-260
  từng số. #227 chết 19:45:22Z (reboot #47) → FINAL-eligible đã đủ.
- **→ (m) #227 = 1 FINAL (parent đã phán; T2-261 đồng thuận sau khi kiểm
  độc lập). n (m) GIỮ 118/138 sau #227** (đã đếm trong 118/138 của parent-260).

## §3. (m) #229 RAW = 0 — CHƯA FINAL (boot còn sống; T2-262 phán FINAL khi #229 chết)
- **Không có run nào đang chạy lúc reboot #48 (20:33:44Z):** truy vấn
  `scheduler.job_runs` — 0 run có `started_at_utc < 1796762024` VÀ
  (`finished_at_utc IS NULL` HOẶC `finished_at_utc > 1796762024`).
  Run cuối trước #48: `130a4cf8` succeeded 20:15:34Z (eid 14315);
  run ec9fe94c đã succeeded từ 19:57:20Z (xem §1).
- **Không có sự kiện recovery nào trên #229:** cửa sổ [20:33:44Z, 20:42:36Z)
  chỉ có eid 14316 `reconciled` @20:35:51.038486Z + eid 14317 `dispatched`
  @20:35:51.093731Z (run mở đợt 261 `5a986a49`, xem §0) + eid 14318
  `reconciled` @20:41:54.070955Z + eid 14319/14320 `dispatched`/`succeeded`
  run ngắn `1faaead0` @20:41:54.137971Z/.355991Z. **0** `requeued_after_restart` /
  `reattached_after_restart`.
- **→ (m) #229 RAW = 0 (chưa FINAL). n (m) GIỮ 118/138 tới khi parent
  chấp nhận (m) #228 = 1 FINAL (khi đó 118/138 → 119/139); #229 không cộng
  vào n (m) dù phán FINAL (0 không đổi tử số/mẫu số theo quy ước đứng).**

## §4. ENOSPC #226 = UNDETERMINED — FINAL (ĐỀ XUẤT)
- Điểm đo (driver T9-259 driver-226 + driver T9-260, T2 kiểm trực tiếp file):
  relaunch-259-226 = **0** @15:55:08Z (baseline sạch) → close-259-226 = **19**
  @17:30:10Z (headroom = **5**, cap 30.000, ceiling 64.256) →
  open-260 = relaunch-260-226 = **26** @17:41:05Z (headroom = **0**).
  T2-260 đo độc lập: **24** @~17:39Z → **25** @17:40:06Z → **26** @17:41:16Z
  (KHỚP T9-260 từng số). T5-260 đo độc lập (theo T10-260 §14.1): mốc cuối
  **32** @17:47:59Z — T2-261 KHÔNG xác minh lại được (journal #226 ĐÃ MẤT
  theo #46); điểm này chỉ củng cố xu hướng tăng, không đổi verdict.
- **close: KHÔNG ĐO ĐƯỢC** — #226 chết 17:52:58Z (reboot #46 THẬT,
  parent (b)-260), TRƯỚC mốc mid ~19:05Z và mốc close ~20:30Z; driver
  T9-260 chết cùng #46; journal #226 ĐÃ MẤT. Grep toàn `round260-t9/` +
  `round261-t9/` không thấy điểm đo ENOSPC #226 nào sau 17:47:59Z.
  Giá trị cuối đo được trên #226 = **32** (@17:47:59Z, theo T5) / **26**
  (theo driver T9, @17:41:05Z); giá trị lúc chết (17:52:58Z) không xác
  định được → verdict UNDETERMINED theo tiền lệ
  #215/#216/#217/#218/#219/#220/#221/#222/#223/#224/#225.
- **Chuỗi 128 → 129; set 73 → 74; consecutive 63 → 64.**
  (Từ neo parent-260 (e) sau #225: chuỗi 128 / set 73 / consecutive 63.)
- Headroom #226: 5 @17:30:10Z → 0 @17:41:05Z (pool đầy lại khi ENOSPC tăng
  19 → 26). EDQUOT #226 = **0** (parent (e)-260). Trần inotify đo trực tiếp
  trên #226: **64.256** (T2-260 §4, KHỚP neo parent-259 (e)).

## §5. ENOSPC #227 = UNDETERMINED — FINAL (ĐỀ XUẤT)
- Điểm đo (driver T9-260 driver-227, T2 kiểm trực tiếp `driver.out`):
  relaunch-260-227 = **19** @18:40:22Z (headroom = **0**, ceiling 64.256) →
  mid-260-227 = **33** @19:05:04Z (headroom = **0**).
  Điểm độc lập khác: T56-260 §10: **0** @17:54Z → **6** @18:06Z (mở #227);
  T5-260 đo độc lập (theo T10-260 §14.1): **29** @18:59:03Z — hai điểm này
  T2-261 KHÔNG xác minh lại được (journal #227 ĐÃ MẤT theo #47); dãy
  0 → 6 → 19 → 29 → 33 khớp cadence ~70 s, củng cố xu hướng tăng,
  không đổi verdict.
- **close: KHÔNG ĐO ĐƯỢC** — #227 chết 19:45:22Z (reboot #47 THẬT,
  parent (b)-260), TRƯỚC mốc close ~20:30Z; driver-227 chết cùng #47
  (`driver.out` dừng ở mid-260-227; `driver-227-nohup.out` trống);
  journal #227 ĐÃ MẤT. Grep toàn `round260-t9/` + `round261-t9/` không
  thấy điểm đo ENOSPC #227 nào sau 19:05:04Z. Giá trị cuối đo được trên
  #227 = **33** (@19:05:04Z); giá trị lúc chết (19:45:22Z) không xác định
  được → verdict UNDETERMINED theo cùng tiền lệ như §4.
- **Chuỗi 129 → 130; set 74 → 75; consecutive 64 → 65.**
  (Từ §4 sau #226: chuỗi 129 / set 74 / consecutive 64.)
- EDQUOT #227 = **0** (parent (e)-260). Disk /home/hatch: xem T9-261
  (T2-261 không đo lại — không thuộc brief).

## §6. Replay #227 = FULL — FINAL (ĐỀ XUẤT; T5-261 LÀ THẨM QUYỀN — XEM CAVEAT)
- **Bracket replay #227 (T56-260 §1, T2-261 ghi nhận):** (boot+0m51s, boot+5m31s]
  = 17:53:49Z (`startup packages configure`) → 17:58:29Z (`libc-bin` cuối,
  dpkg 1.519 dòng md5 `499cae61`); cache 181 → 181 (SỐNG qua reboot #46);
  lists 3 → 37; gst 0 → 269; **KHÔNG repair** (replay tự đủ — nhanh hơn
  hẳn #226: 5m31s vs 14m23s; #225: 22m43s).
- **Xác minh độc lập của T2-261 trên đĩa (không qua T56):**
  (a) `replay-watch-260.log`: **143 poll** trên #227, TẤT CẢ giống hệt nhau
  (dpkg 1.519/md5 `499cae61`, apt=[] apt2=[] dpkg=[], gst 269, cache 181,
  lists 37) — 0 lệch; REPLAY_DONE #227 18:24:57Z (dpkg 1.519/`499cae61`,
  gst 269, cache 181, lists 37) + check-only exit 0; poll cuối 19:45:51Z
  (linger 29 s SAU btime #228 — cùng mẫu #45/#46). Ổn định 17:58:29Z →
  19:45:51Z (~1h47m). (b) md5 trực tiếp 5 file `round260-t56/`:
  verify `t56-postboot-verify-a4ea1cdc.log` 816 B / `90d3b899` (PASS,
  18:27:05Z, boot+34m07s) + poll2 `t56-postboot-poll2-a4ea1cdc.log` 816 B /
  `90d3b899` + watcher check-only `t5-postboot-poll0-a4ea1cdc.log` 816 B /
  `90d3b899` — **ba nguồn byte-identical**; poll0
  `t56-postboot-poll0-a4ea1cdc.log` 1.040 B / `f95d733c` (FAIL lúc replay
  live, 17:54:51Z, boot+1m53s); cờ `POSTBOOT_PASS-a4ea1cdc` 919 B /
  `27f0cf57` (ghi 18:36Z) có trên đĩa. KHỚP T56-260 từng số.
  (c) dpkg.log #227 ĐÃ MẤT theo #47 (file hiện tại thuộc #229) nên bracket
  không đếm lại được từ đĩa — bằng chứng còn lại: watcher log (143 poll,
  0 lệch) + poll0/verify/poll2/check-only trên đĩa + bracket T56-260 §1
  (cùng mẫu caveat #226 ở T56-260 §10 — T2-260 §6 đã chấp nhận mẫu này).
- **Lists 37 — KHÔNG đổi verdict:** lists #227 = 37, BẰNG ĐÚNG #226
  (parent (f)-260 đã chấp nhận FULL) và #222; theo T5-260 §1c + parent
  (f)-260, lists không phải tiêu chí ổn định (các boot FULL trước: #224: 32,
  #225: 71, #221: 75, #226: 37). Điểm "boot sống" trong quan điểm QUAN SÁT
  của T2-260 §6 nay KHÔNG CÒN (#227 đã chết 19:45:22Z).
- **CAVEAT — T5-261/T56-261 CHƯA NỘP lúc T2-261 chốt:** kit `round261-t5/` và
  `round261-t56/` CHƯA TỒN TẠI lúc kiểm lần cuối ~20:42Z (trong đợt 261 mới
  chỉ T1-261 nộp LIMITS). T2-261 phán FULL dựa trên dữ liệu T56-260 + kiểm
  độc lập trên (§6a–c), theo đúng tiền lệ parent (f)-260 cho #226
  (T5+T56 đồng thuận FULL; T2 giữ QUAN SÁT chỉ vì lists + boot sống — cả hai
  điểm nay đều không còn). **Nếu T5-261 phán khác, parent lấy T5-261 làm chuẩn**
  (T5 là thẩm quyền Replay — cùng mẫu T2-260 §8 khi T5-260 chưa nộp).
- **→ Replay #227 = FULL FINAL (đề xuất). Chuỗi FULL 3 → 4.**
  POSTBOOT #227 = PASS (đề xuất, nay FINAL-eligible) thuộc T56-261 xác nhận
  (parent (g)-260).

## §7. CA #92 (GHI NHẬN — PARENT ĐÃ PHÁN) + (m) #228 (ĐỀ XUẤT FINAL)
- **CA #92 = KHÔNG TÍNH (parent-260 (h) đã phán — T2-261 KHÔNG phán lại):**
  run ec9fe94c SUCCEEDED, sched 1796751351, claimed 1796759817, finished
  1796759840, **cf-final = 23 s < 60** (luật CA đứng: cf ≥ 60 mới TÍNH).
  Chuỗi nhạy 4 → 5; chuỗi SUCCEEDED 15 → 16; họ CA GIỮ 57 = 32S/17T/8F;
  **F-218 44 → 45** (case #45 = ec9fe94c); chuỗi liên tiếp 24 → 25;
  (c2) GIỮ 11. T2 kiểm lại trực tiếp `scheduler.job_runs` + eid 14312 —
  KHỚP parent (h)-260 từng số.
- **(m) #228 = 1 FINAL (đề xuất):** xem §1.

## §8. GAP CHÉO CỬA SỔ 260 — KHÔNG CÓ OUTAGE MỚI
- **Cửa sổ đầy đủ đợt 260 [17:35:51Z, 20:35:51Z): 37 event eids 14281 → 14317,
  liên tục, KHÔNG hole** (T2 đếm trực tiếp; kiểm mở rộng tới eid 14320 lúc
  20:42:36Z vẫn liên tục). Gap max trong cửa sổ: **1.799,608 s**
  (eid 14299 → 14300, 18:45:34.437853Z → 19:15:34.045735Z) **< ngưỡng 1.900 s**.
  Các gap lớn tiếp: 1.579,971 s (14302→14303); 1.579,799 s (14293→14294);
  1.309,108 s (14290→14291); 1.216,881 s (14315→14316, chứa #48);
  1.093,304 s (14312→14313); 672,643 s (14311→14312); 490,203 s (14287→14288,
  chứa #46). Tất cả đều là cadence `reconciled` thưa bình thường của scheduler
  (không có run nào được lên lịch trong khoảng trống) — KHÔNG phải outage.
- **Gap trong-run #46→#47 = 6.742,942 s — KHÔNG PHẢI OUTAGE:**
  eid 14290 `reattached_after_restart` #46 @17:53:45.049468Z →
  eid 14309 `requeued_after_restart` #47 @19:46:07.991705Z
  (KHỚP brief 6.742,94 s). Đây là khoảng thời gian run ec9fe94c SỐNG trên
  #227 giữa hai lần reboot — **18 event** (14291→14308) xảy ra BÊN TRONG
  khoảng này (5 run ngắn succeeded + reconciled đều đặn), run không hề
  gián đoạn. Đối chiếu: #227 sống 17:52:58Z → 19:45:22Z = **6.744 s**;
  6.744 − 47,049 s (reattach sau btime #227) + 45,992 s (requeue sau btime
  #228) = 6.742,943 s — khớp 6.742,942 s trong sai số làm tròn 0,001 s.
  Gap này đo TUỔI THỌ boot #227, không đo khoảng trống đo.
- **Gap chéo cửa sổ (reboot transitions):** #46: 14287 `succeeded`
  @17:45:34.688Z (#226) → 14288 `requeued` @17:53:44.891Z (#227) = 490,203 s
  (btime #227 17:52:58Z nằm trong); #47: 14305 `succeeded` @19:41:54.180Z
  (#227) → 14306 `reconciled` @19:45:34.035Z (#228) = 219,855 s (btime #228
  19:45:22Z nằm trong; lưu ý 14306/14307/14308 @19:45:34Z đã chạy TRÊN #228,
  12 s sau btime); #48: 14315 `succeeded` @20:15:34.158Z (#228) → 14316
  `reconciled` @20:35:51.038Z (#229) = 1.216,881 s (btime #229 20:33:44Z nằm
  trong; downtime 20:15:34Z → 20:33:44Z = 1.089,842 s không có event vì
  không có run nào được lên lịch — run tiếp theo là run mở đợt 261 lúc
  20:35:51Z). Cả ba đều < 1.900 s và đều giải thích được bằng reboot +
  cadence scheduler — **không gap nào là outage**.
- **→ OUTAGE KHÔNG MỚI (tổng GIỮ 23).** Gap max neo 1.799,930 s (cửa sổ 259,
  parent (h)-260) vẫn là gap max toàn cục. T7-261 phán chính thức trên cửa
  sổ đầy đủ đợt 261; T2 chỉ tự kiểm chéo, không thay quyền T7.
- Chuỗi reboot không lên kế hoạch 45 → 46 → 47 → **48** (#48: #228→#229,
  20:33:44Z, 2m07s TRƯỚC khi đợt 261 mở; #228 sống 2.902 s — ngắn nhất kể
  từ #226/#227; run ec9fe94c KHÔNG bị requeue theo #48 vì đã succeeded
  19:57:20Z — khác #46/#47).

## §9. ĐỐI CHIẾU CÁC LUỒNG KHÁC (đọc lần cuối ~20:43Z)
- **T1-261 (đã nộp, LIMITS + .done):** T2 chưa đối chiếu số chi tiết —
  T1 là thẩm quyền backfill/claimed; T2 chỉ ghi nhận run 5a986a49
  `running` KHỚP T1 về trạng thái (xem §0/§3).
- **T5-261 (CHƯA NỘP — kit chưa tồn tại lúc T2 chốt):** đối chiếu
  Replay #227 + pin #227 chưa làm được trực tiếp. T2 tự kiểm Replay #227
  bằng dữ liệu T56-260 + xác minh độc lập trên đĩa (xem §6); T5-261 là
  thẩm quyền phán Replay #227 — nếu T5-261 phán khác, parent lấy T5-261
  làm chuẩn. Pin #227 thuộc T5-261/T9-261 (parent (f)-260: balloon leo tới
  88,73% CEIL @19:33:56Z — ứng viên GHIM đầu tiên kể từ #224).
- **T56-261 (CHƯA NỘP — kit chưa tồn tại lúc T2 chốt):** POSTBOOT #227
  FINAL + POSTBOOT #228 + watcher kiếp 3 (kiếp 2 pid 5398 chết theo #47)
  thuộc T56-261. T2 đã dùng dữ liệu T56-260 (watcher kiếp 2 + poll0/verify/
  poll2/check-only + cờ POSTBOOT_PASS-a4ea1cdc) cho §6.
- **T9-261 (đang chạy — kit + driver đã chạy):** driver-229 start 20:40:46Z,
  relaunch-261-229 = **4** @20:40:46Z (boot 4ec0d965 — ENOSPC #229 đã tăng
  ngay từ boot+7m02s; cho T2-262, không thuộc brief T2-261). Pin #227/#228
  + RAM-min 260 đầy đủ thuộc T9-261 (chưa nộp lúc T2 chốt — T2 KHÔNG phán pin).
- **T7-261 / T01-261 / T4-261 / T8-261 / T10-261:** chưa nộp LIMITS lúc T2 chốt.
  **T2 tự kiểm OUTAGE chéo (không thay quyền T7):** xem §8 — gap max
  1.799,608 s < 1.900 s → KHÔNG có tín hiệu OUTAGE trong cửa sổ 260.
- **Ghi chú cho T2-262:** (m) #229 RAW = 0 (§3) + ENOSPC #228 KHÔNG CÓ
  ĐIỂM ĐO (không có driver nào chạy trên #228 — T9-260 driver-227 chết
  theo #47, T9-261 driver-229 start 20:40:46Z trên #229; journal #228 ĐÃ
  MẤT — T2-262 tự xác minh/quyết, dự kiến UNDETERMINED theo tiền lệ) +
  Replay #228 → T5-262/T56-262 + ENOSPC #229: relaunch-261-229 = 4
  @20:40:46Z (T9-261 driver.out) — phán FINAL khi #229 chết.
  Neo chuỗi nếu parent chấp nhận §4/§5: ENOSPC 130 / set 75 /
  consecutive 65; FULL 4; n (m) 119/139 nếu parent chấp nhận §1.

## §10. KIT + CỜ NỘP
- Kit `hidden_files/round261-t2/` (chọn lọc): gate261.py (gate 6 marker,
  round261-t4); write-limits261.py (writer kèm gate); m228-verify261.log
  (log xác minh: triple muse.db, legs, watcher parse, ENOSPC, Replay #227).
- Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND261_T2_LIMITS.md`, (2) cùng tên +
  `.done` (0 B, tạo SAU khi LIMITS chốt), (3)
  `repo-1-push/paths-loop/phase9-round261-t2.txt` (NUL-delimited, trailing NUL,
  chỉ file text — LIMITS + .done).
- Ghi chú cho parent (không thuộc brief T2-261, parent xử lý ở main chat):
  (a) (m) #228 = 1 FINAL (đề xuất) là verdict FINAL duy nhất T2-261 phán
  trọn vẹn trong đợt này (§1); ENOSPC #226/#227 = UNDETERMINED FINAL
  (§4/§5) và Replay #227 = FULL FINAL (§6) là đề xuất FINAL — parent quyết
  ở §14.2-261. (b) (m) #229 RAW = 0 (§3) — lần đầu tiên (m) RAW = 0 kể từ
  chuỗi reboot #45/#46/#47 (không có run nào đang chạy lúc #48). (c) T5-261/
  T56-261 chưa nộp lúc T2 chốt — caveat ở §6: nếu T5-261 phán Replay #227
  khác, parent lấy T5-261 làm chuẩn. (d) n (m) sau đợt này GIỮ 118/138 nếu
  parent chấp nhận (m) #228 = 1 FINAL → 119/139; chuỗi ENOSPC 130 / set 75 /
  consecutive 65 nếu parent chấp nhận §4+§5; chuỗi FULL 4 nếu parent chấp
  nhận §6.
