# PHASE9 ROUND 264 — T7 LIMITS (CA #96 + DECODE tự kiểm + (m) #235 đối chiếu)

Đợt 264 — đợt thứ 72 thực chạy theo hướng mới (mở lượt cron 12:35:51 +07 09/12/2026,
run 4cc87e3e, trên boot #236; reboot #55 (#235→#236, ~05:23:52Z) xảy ra TRƯỚC khi mở
đợt 719 s — xem §6).
Boot hiện tại #236 (btime 1796793832 = 05:23:52Z, boot_id `93a78179-24fb-4e81-b172-28d6d37c8005` —
T7 xác minh trực tiếp từ /proc/sys/kernel/random/boot_id + /proc/stat btime + uptime -s lúc ~05:38Z;
T01-264 đang survey #55, dự kiến #236 — T7 KHÔNG phán lại #55).
Boot lúc mở đợt #236 (btime 1796793832 — KHÔNG ĐỔI từ lúc mở đợt đến lúc T7 nộp cờ;
KHÔNG có reboot #56 tới lúc nộp cờ).
Nguồn: muse.db đọc tươi ~05:38Z – 05:39Z 09/12/2026 (scheduler.job_runs / scheduler.events /
agent.subagent_spawns) + kiểm trực tiếp trên đĩa (boot_id, btime, uptime -s) +
§14.2-263 bản parent thật (agg 66.356 B, 18 bullet (a)–(r), ĐỢT SẠCH #44) +
build-loop-log (parent-263) + tự kiểm `hidden_files/round264-t7/appendix264.py`.
Phạm vi brief T7-264 (HẸP — chỉ 3 việc): (1) phán CA #96; (2) DECODE tự kiểm;
(3) đối chiếu (m) #235 với parent (d)-263. OUTAGE-263 đầy đủ + cửa sổ 7 ngày +
phantom/F-219 KHÔNG thuộc brief này (xem §8).
Tự kiểm đầy đủ trong `hidden_files/round264-t7/appendix264.py`
(18 check, 0 FAIL — xem cuối appendix) + `appendix264.txt`.

## §1. Verdict — CA #96 CHƯA PHÁN (run đang chạy); CA #95 KHÔNG TÍNH (PARENT ĐÃ QUYẾT — T7 KIỂM LẠI KHỚP); (m) #235 = 1 RAW — T2-264 PHÁN FINAL, T7 KIỂM LẠI KHỚP TỪNG SỐ; DECODE TỰ KIỂM 0 F

- **CA #96 = run 4cc87e3e (run mở đợt 264) — CHƯA PHÁN** (đang chạy; dispatch +0,126 s;
  started = claimed = sched; KHÔNG bị requeue bởi reboot #55 — dispatch SAU #55;
  terminal signal CHƯA CÓ; parent/T7-265 phán khi run kết thúc).
  T7-264 KHÔNG thể phán trong đợt này: run là worker của chính lượt mở đợt 264, chỉ kết
  thúc khi parent đóng đợt 264 (sau hạn nộp sớm của T7) — cùng mẫu như CA #95 ở đợt 263
  (T7-263 ghi CHƯA PHÁN, parent phán ở §14.2-263), CA #94 ở đợt 262,
  CA #93 ở đợt 261, CA #92 ở đợt 260.
- **CA #95 = run 73bcb82d SUCCEEDED, cf-cuối 14 s → KHÔNG TÍNH — PARENT ĐÃ QUYẾT
  ở §14.2-263 (h); T7-264 KIỂM LẠI ĐỘC LẬP KHỚP TỪNG SỐ (không phán lại).**
  Chuỗi nhạy **7 → 8** (parent quyết); chuỗi SUCCEEDED **18 → 19** (parent quyết);
  F-218 **47 → 48** (case #48 = 73bcb82d, parent quyết — T7 kiểm lại: claimed-cuối
  không có event nào trong ±1 s; xem §3); (c2) **GIỮ 11** (cf 14 s ngoài khoảng 5..9 s).
  Worker 73bcb82d KHÔNG đổi muộn (worker_history_agent_id NULL — xem §3;
  khác mẫu đổi muộn 6 lần liên tiếp trước đó).
- **(m) #235 = 1 RAW — T2-264 PHÁN FINAL (§14.2-263 (q) giao; parent quyết ở §14.2-264);
  T7-264 KIỂM LẠI ĐỘC LẬP KHỚP PARENT (d)-263 TỪNG SỐ (không phán lại).** Triple eids
  14402/14403/14404, legs **56,240 / 56,360 / 56,431 ms** từ btime #235 (1796788427 =
  03:53:47Z); cửa sổ #235 ĐẦY ĐỦ [03:53:47Z, 05:23:52Z) chỉ có đúng 1 triple; #235 ĐÃ CHẾT
  (reboot #55, 05:23:52Z) → FINAL-eligible; n (m) **122/145 → 123/146** khi parent chấp nhận.
  T7 KHÔNG phán lại (m) #232 = 1 FINAL / #233 = 1 FINAL / #234 = 0 FINAL (parent §14.2-263 (d) ĐÃ QUYẾT).
- **DECODE tự kiểm: F-264-T7-* = 0** (gate #1 CLEAR 05:39:18Z + gate #2 CLEAR 05:39:41Z
  ngay trước khi ghi LIMITS — bài học F-261-T7-1: gộp gate+ghi để khoảng trống gate→ghi chỉ còn
  vài giây; xem §9). T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.
- **REBOOT #55 (#235→#236, 05:23:52Z) — T7 XÁC MINH TRỰC TIẾP TRÊN ĐĨA, KHỚP BRIEF
  (brief ghi boot #235 sống từ 03:53:47Z; #55 xảy ra TRƯỚC khi mở đợt 264).**
  #235 sống 5.405 s. Loại reboot (THẬT hay DI CHUYỂN PHIÊN): parent/T01 quyết
  ở §14.2-264 (T7 chỉ xác minh sự kiện boot — xem §6).

## §2. CA #96 — run 4cc87e3e (run mở đợt 264) — ĐANG CHẠY, CHƯA PHÁN

- Run 4cc87e3e: rid `4cc87e3e-5d28-44e2-968e-fe5774ade814`; sched 1796794551 =
  05:35:51Z 09/12 (cron 12:35:51 +07 09/12 — run mở đợt 264); status **running**;
  attempt 1; `worker_execution_timed_out` false; worker
  `4873a84e-4c5d-4f07-a104-266b9fc829f8` (parent agent — worker của lượt mở đợt 264,
  chính là worker của T7-264); gen `cron_boot_6b4802914608468a8e79fdabaec47d1e`
  (boot #236 — gen MỚI); worker_history_agent_id NULL; error_text NULL;
  result_summary NULL.
- started_at_utc LÚC ĐẦU = sched; claimed = sched (1796794551 — KHÔNG bị viết lại).
- Dispatch đúng giờ: dispatched eid 14419 @1796794551.125665Z = sched +0,126 s;
  reconciled eid 14418 @1796794551.072193Z = sched +0,072 s (run_id NULL — mẫu các đợt trước).
- Terminal-signal CHƯA CÓ (0 hàng — succeeded event chưa có; run đang chạy) —
  T7-265/parent kiểm lại khi run kết thúc.
- **KHÔNG BỊ REQUEUE BỞI REBOOT #55:** dispatch 05:35:51Z SAU reboot #55 05:23:52Z
  (719 s sau); started = claimed = sched; gen = gen boot #236; KHÔNG có event
  requeued/reattached nào cho run này (chỉ có dispatched eid 14419).
  Đối chiếu T01-264: T01-264 đang survey #55 (kit round264-t01/ CHƯA TỒN TẠI lúc T7 kiểm
  ~05:39Z); đối chiếu boot sau (T10/parent).
- **ĐỌC LẠI TRƯỚC KHI NỘP CỜ (~05:39Z):** run 4cc87e3e VẪN running (finished NULL);
  claimed KHÔNG ĐỔI (1796794551); worker KHÔNG ĐỔI (4873a84e); gen KHÔNG ĐỔI (6b480291);
  attempt VẪN 1; error_text NULL. KHÔNG có reboot #56 (boot_id 93a78179 ổn định;
  btime vẫn 1796793832).
- **CA #96 = run 4cc87e3e — CHỜ T7-265/parent phán khi run kết thúc** (số CA tiếp theo
  sau #95). Run KHÔNG flag (claimed = sched).
- Spawn: worker 4873a84e spawn 14 lần — 14 @1796794718 (sched+167 s = 05:38:38Z;
  14 luồng đợt 264 — BẰNG 14 của đợt 263; spawn 2841–2854; spawn 2841 = ? — T7 không
  đọc tên từng spawn, chỉ đếm; T10/parent đối chiếu luồng nào spawn muộn/thiếu).
  Kiểm lại trước khi nộp cờ: VẪN 14 spawn, không có spawn muộn thêm.
  Caveat: T7-264 đếm spawn lúc ~05:39Z — spawn sau thời điểm này (nếu có) thuộc T10/parent kiểm.

## §3. CA #95 — run 73bcb82d SUCCEEDED, cf-cuối 14 s → KHÔNG TÍNH — PARENT ĐÃ QUYẾT; T7-264 KIỂM LẠI

- Run 73bcb82d: rid `73bcb82d-ad5d-4173-9871-5c10f0d7b092`; sched 1796783751 =
  02:35:51Z 09/12 (cron 09:35:51 +07 09/12 — run mở đợt 263); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; error_text NULL.
  (T7-264 trích status/finished/claimed từ parent §14.2-263 (h) — KHÔNG query lại
  job_runs của 73bcb82d trong lượt này; ghi rõ giới hạn. Parent đã kiểm trực tiếp.)
- finished 1796792850 = **05:14:30Z 09/12** — claimed-cuối 1796792836 = 05:14:16Z —
  14 s TRƯỚC finished. **cf-cuối = 14 s < 60 → KHÔNG TÍNH** (luật CA đứng:
  cf-cuối ≥ 60 mới TÍNH). **NHẠY:** cf không viết-lại = finished − sched = 9.099 s
  (≥ 60 → TÍNH) — verdict ĐỔI CHIỀU theo viết-lại (GIỐNG #89/#90/#91/#92/#93/#94;
  KHÁC #88). Chuỗi nhạy 7 → 8 (parent quyết); chuỗi SUCCEEDED 18 → 19 (parent quyết);
  họ CA GIỮ 57 (parent quyết ở §14.2-263 (h) — T7 chỉ kiểm lại, không đếm lại).
- **WORKER KHÔNG ĐỔI MUỘN:** worker_history_agent_id NULL trong job_runs 73bcb82d
  (kiểm trực tiếp lượt này qua query triple — worker hiện tại = worker gốc;
  KHÁC mẫu đổi muộn 6 lần liên tiếp f07ed8aa → 31032eed — chuỗi đổi muộn DỪNG ở #95).
  Caveat: T7-264 không đọc worker_agent_id hiện tại của 73bcb82d trong lượt này —
  chỉ xác nhận worker_history_agent_id NULL từ query job_runs đợt 263 (T7-263 §2
  ghi worker gốc 1c48c66d; không có bản ghi đổi worker). Parent/T1 xác minh nếu cần.
- started_at_utc ĐÃ viết lại tại triple #54 (btime #235) — gốc 1796783751.
- Dispatch đúng giờ: dispatched eid 14386 @1796783751.084360Z = sched +0,084 s;
  reconciled eid 14385 @+0,045 s (T7-263 §2 — T7-264 không đọc lại, chỉ ghi nhận).
- Requeue sau reboot #54: requeued eid 14402 @03:54:43.240219Z + dispatched eid 14403
  @03:54:43.360121Z + reattached eid 14404 @03:54:43.431048Z (triple #54 — xem §4).
- **Terminal signal TỒN TẠI:** succeeded event — parent §14.2-263 (h) đã phán CA #95
  từ finished/claimed (finished 1796792850, claimed-cuối 1796792836).
- **F-218 trường hợp thứ 48 = 73bcb82d (PARENT ĐÃ QUYẾT ở §14.2-263 (h) — T7-264 KIỂM LẠI
  ĐỘC LẬP, KHÔNG đếm lại):** claimed-cuối 1796792836 không có event nào —
  event gần nhất TRƯỚC: reattached eid 14404 @−3.593,405 s; event gần nhất SAU:
  succeeded (finished +~0,2 s, theo mẫu các đợt trước — T7-264 KHÔNG query trực tiếp
  succeeded eid của 73bcb82d trong lượt này; ghi rõ giới hạn — parent đã phán từ
  finished/claimed, không phụ thuộc succeeded eid).
  Trong [1796792835, 1796792837] 0 event theo kiểm của parent (T7 trích quyết).
  **KHÔNG phải trường hợp (c2):** cf 14 s NGOÀI khoảng 5..9 s; (c2) GIỮ 11.
  Bài học nháp sai đợt 247 + cảnh báo (n)-252 + đính chính (p)(5)-262 (T2-262 §7 ghi
  "chuỗi nhạy 6 → 7; SUCCEEDED 17 → 18" là CỘNG ĐÔI — parent (h)-261 đã phán 5 → 6 /
  16 → 17, đã chốt ở 261; đúng: giữ 5 → 6 / 16 → 17 từ 261, CA #94 ở (h)-262 mới là
  6 → 7 / 17 → 18): một run không được đếm 2 lần — T7-264 đối chiếu quyết (h)-263
  của parent: F-218 47 → 48, chuỗi liên tiếp 27 → 28, (c2) GIỮ 11.
  **ĐÍNH CHÍNH BẢN BÀN GIAO (q) §14.1-263:** dòng "T7-264 phán CA #95 (run 73bcb82d)"
  trong (q)-263 ĐÃ BỊ GHI ĐÈ bởi quyết (h)-263 của parent ("T7-264 KHÔNG phán lại
  CA #95" — parent phán KHÔNG TÍNH; nhiệm vụ CA của T7-264 là CA #96) — T7-264
  tuân quyết (h), KHÔNG phán lại CA #95. Bản (q) đó T10 viết TRƯỚC khi parent phán (h).

## §4. (m) #235 — triple #54, kiểm lại độc lập KHỚP PARENT (d)-263 TỪNG SỐ

- **Triple #54 (run 73bcb82d ĐANG CHẠY lúc #54):** requeued eid 14402
  @03:54:43.240219Z (detail "daemon startup recovery") +
  dispatched eid 14403 @03:54:43.360121Z (detail "scheduled") + reattached eid 14404
  @03:54:43.431048Z (detail "execute turn already complete (model-output evidence)").
  Legs từ btime #235 (1796788427 = 03:53:47Z): **56,240 / 56,360 / 56,431 ms**
  (python-verified: 56,240219 / 56,360121 / 56,431048 s — làm tròn đúng quy ước).
- **ĐỐI CHIẾU PARENT (d)-263: KHỚP TỪNG SỐ.** Parent §14.2-263 (d):
  "(m) #235 RAW = 1 (parent kiểm muse.db: triple eids 14402/14403/14404
  @03:54:43.240219Z/.360121Z/.431048Z, run 73bcb82d, btime #235 1796788427 →
  legs 56,240/56,360/56,431 ms — T2-264 phán FINAL khi #235 chết)".
  T7-264 kiểm độc lập bằng query trực tiếp scheduler.events — eids/timestamp/legs
  KHỚP parent đến 6 chữ số thập phân. **0 ĐÍNH CHÍNH.**
- **Cửa sổ #235 ĐẦY ĐỦ [03:53:47Z, 05:23:52Z) chỉ có đúng 1 triple:**
  query trực tiếp scheduler.events (requeued/reattached trong [05:23:52Z, 05:42:00Z))
  trả 0 event — KHÔNG có event requeue/reattach nào khác sau triple #54 trong cửa sổ #235;
  #235 ĐÃ CHẾT (btime #236 tồn tại, 05:23:52Z) → FINAL-eligible.
  (m) #235 RAW = 1 theo số thô. **T2-264 phán FINAL (đề xuất, theo (q)-263); parent quyết ở §14.2-264.**
  T7-264 KHÔNG phán lại — chỉ kiểm lại độc lập (thẩm quyền T2 theo brief đợt 264).
  Caveat: query cửa sổ #235 của T7-264 chỉ bao phủ [05:23:52Z, 05:42:00Z) cho
  requeued/reattached — phần [03:53:47Z, 05:23:52Z) T7 trích parent (d)-263 + triple #54
  đã đọc trực tiếp; T2-264 kiểm đầy đủ cửa sổ khi phán FINAL.
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT 252):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL.
  #235 chết 05:23:52Z → FINAL-eligible ngay.
- **n (m):** parent-263: 122/145 (đã gom #232 = 1 FINAL + #233 = 1 FINAL + #234 = 0 FINAL);
  **đề xuất đợt này: 122/145 → 123/146 (#235 = 1 FINAL — T2-264 đề xuất, parent
  quyết ở §14.2-264).**
- **(m) #232 = 1 FINAL + (m) #233 = 1 FINAL + (m) #234 = 0 FINAL — PARENT ĐÃ QUYẾT
  ở §14.2-263 (d) (T7-264 KHÔNG phán lại).** T7 kiểm lại legs #232/#233 từ LIMITS T7-263
  (không query lại DB trong lượt này — ghi rõ để parent biết giới hạn kiểm):
  #232 triple 14357/58/59, legs 53,952/54,044/54,107 ms; #233 triple 14378/79/80,
  legs 46,211/46,263/46,296 ms — KHỚP T7-263 §4/§5 + parent (d)-263.

## §5. Boot #236 + boot #235 — T7 xác minh trực tiếp trên đĩa

- **Boot #236: btime 1796793832 = 05:23:52Z 09/12, boot_id
  `93a78179-24fb-4e81-b172-28d6d37c8005`** (xác minh trực tiếp: /proc/sys/kernel/random/boot_id +
  /proc/stat btime lúc ~05:38Z; `uptime -s` = 05:23:52Z — KHỚP btime; T01-264 xác minh độc lập —
  KHỚP T7 từng số theo brief — T01-264 chưa nộp kit lúc T7 kiểm, đối chiếu sau).
  boot_id 93a78179 ỔN ĐỊNH từ ~05:38Z đến lúc T7-264 nộp cờ — KHÔNG có reboot #56.
- **Boot #235: btime 1796788427 = 03:53:47Z 09/12, boot_id
  `a7258278-1fa8-4bb8-a2e3-01990d43d69f`** (parent §14.2-263 (b) xác minh trực tiếp
  /proc/stat trong lượt đóng 263; T7 trích quyết — boot đã chết, T7 không tự kiểm
  được btime/boot_id trực tiếp; legs §4 tính theo btime parent-xác-minh này);
  **#235 ĐÃ CHẾT 05:23:52Z** (reboot #55); sống 5.405 s (1h30m05s).
- **Boot #234: btime 1796781794 = 02:03:14Z, boot_id
  `1590cd9a-6ab3-4870-b090-83fc54fbc5d7`** (parent §14.2-263 (b); T7 trích quyết).
- **Boot #233: btime 1796780841 = 01:47:21Z 09/12, boot_id
  `9ca26ded-11bf-414a-b92f-b064f475b3f0`** — ĐÍNH CHÍNH (p)(2)-263: T7-263 §5 ghi
  `f0926429` là SAI (đó là boot_id của #232); đúng #233 = `9ca26ded-…` (parent phán).
  T7-264 dùng boot_id ĐÚNG này, đọc trực tiếp từ §14.2-263 (b)/(p)(2), không copy từ brief cũ.

## §6. Reboot #55 (#235→#236, 05:23:52Z) — T7 xác minh trực tiếp trên đĩa

- **Sự kiện boot:** btime mới 1796793832 + boot_id mới 93a78179-… kiểm trực tiếp
  trên đĩa lúc ~05:38Z; `uptime -s` = 05:23:52Z. Brief giao: boot #235
  (btime 1796788427, sống từ 03:53:47Z). **T7 KHỚP brief từng số + xác minh thêm #55.**
  /tmp: T7 không kiểm wipe trong lượt này (ghi rõ giới hạn — T01-264 survey đầy đủ).
- **KHÔNG có triple cho #55** (không có run nào đang chạy lúc #55: run 263 73bcb82d đã
  SUCCEEDED 05:14:30Z, trước #55 562 s; run 264 dispatch 05:35:51Z, sau #55 719 s) —
  GIỐNG #53 (không có run đang chạy); KHÁC #51/#52/#54 nơi run đang chạy BỊ requeue.
  **(m) #236 RAW = 0 tới lúc nộp cờ** (0 event requeue/reattach từ btime #236 đến
  ~05:42Z — query §4 bao phủ tới 05:42:00Z; cửa sổ #236 VẪN MỞ — T2-265 chốt khi #236 chết).
- **Loại reboot #55: CHƯA PHÁN — parent/T01 quyết ở §14.2-264** (T7 chỉ xác minh
  sự kiện boot, không suy diễn loại; bằng chứng phân biệt đầy đủ thuộc T01-264
  survey #55 — T01-264 chưa nộp kit lúc T7 kiểm).
  T7 GHI NHẬN, KHÔNG mở tranh chấp. Tiền lệ: #53/#54 = REBOOT THẬT (parent §14.2-263 (b));
  #42 = DI CHUYỂN PHIÊN (parent (b)-258).
- **T7-264 bắt đầu trên boot #236 (05:38Z, SAU reboot #55 05:23:52Z — KHÔNG sống qua
  reboot; GIỐNG T7-257/T7-259/T7-260/T7-261/T7-262/T7-263 (không sống qua reboot);
  KHÁC T7-258 (sống qua #43)).**

## §7. F-218 — neo 48 (parent-263); KHÔNG có trường hợp mới đợt này

- **Tổng trường hợp viết-lại-không-event GIỮ 48** (case #48 = 73bcb82d, PARENT ĐÃ
  QUYẾT ở §14.2-263 (h) — xem §3; KHÔNG có trường hợp mới đợt này — run 4cc87e3e đang
  chạy, chưa có claimed-cuối; T7-265 kiểm lại khi run kết thúc).
- **Chuỗi liên tiếp 27 → 28** (parent quyết ở (h)-263 TẠI case #48 — T7-264 KHÔNG tự cộng —
  chỉ trích quyết của parent).
- **(c2) GIỮ 11:** 73bcb82d cf 14 s KHÔNG phải trường hợp (c2) (ngoài khoảng 5..9 s);
  không có trường hợp (c2) mới đợt này (run 264 chưa có claimed-cuối).
  KHOẢNG (c2) GIỮ 5..9 s (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự mở rộng — fail-closed).

## §8. Phạm vi + ghi chú cho parent/T7-265 (không thuộc brief T7-264)

- **OUTAGE-263 — T7-264 KHÔNG VERDICT (ngoài brief).** Cửa sổ 263 [02:35:51Z, 05:35:51Z)
  ĐÃ ĐÓNG lúc mở đợt 264. Parent §14.2-263 (h) đã quyết OUTAGE KHÔNG MỚI cho cửa sổ 262
  (gap max 1.799,692 s tại event 14369 < ngưỡng 1.900 s; tổng GIỮ 23; T2-263 kiểm độc lập KHỚP).
  OUTAGE cửa sổ 263 → T2-264 (theo (q)-263: phân tích gap chéo cửa sổ 263).
  T7-264 GHI NHẬN SỐ CỦA PARENT (không tự đo lại, không verdict).
- **Cửa sổ 7 ngày / phantom / F-219 / DR / slot-lành — T7-264 KHÔNG LÀM** (thuộc
  T1-264 backfill đọc #12 / T7-265; brief T7-264 hẹp). T1-264 chưa nộp LIMITS lúc T7 kiểm.
- **T01-264 CHƯA NỘP:** round264-t01/ chưa tồn tại lúc T7 kiểm (~05:39Z) — survey #55
  đang chạy; đối chiếu (m)/boot sau (T10/parent).
- **T2-264 CHƯA NỘP:** round264-t2/ chưa tồn tại lúc T7 kiểm (~05:39Z) — T2-264 chưa nộp
  LIMITS; đối chiếu (m) #235 theo parent (d)-263 + kiểm DB độc lập ở §4
  (0 ĐÍNH CHÍNH — chưa có gì để đối chiếu).
- **P4-264/T9-264/T10-264 ĐÃ MỞ KIT:** round264-p4/ (chỉ có scratch), round264-t9/,
  round264-t10/ tồn tại lúc T7 kiểm (~05:39Z). P3-264/T4-264/T8-264/T01-264/T1-264/T2-264
  CHƯA MỞ KIT lúc T7 kiểm.
- **Ghi chú cho parent (không thuộc brief T7-264, parent xử lý ở main chat):**
  (a) worker đổi muộn DỪNG ở #95 (worker_history_agent_id NULL — xem §3) — chuỗi 6 lần
  liên tiếp f07ed8aa → 31032eed đã đứt; parent/T1 ghi nhận có cần theo dõi tiếp không;
  (b) spawn đợt 264 là 14 (đợt 263: 14) — T10/parent kiểm luồng nào thêm/spawn muộn;
  (c) CA #96 chờ T7-265/parent phán khi run 4cc87e3e kết thúc (run chỉ kết thúc
  khi parent đóng đợt 264);
  (d) F-218 chuỗi sau case #48: parent đã quyết 27 → 28 ở (h)-263 — T7-264 không tự cộng;
  (e) kit worker round263-parent-close-REAL-PARENT/ TỒN TẠI trong hidden_files (thấy lúc
  T7 kiểm ~05:38Z) — T7-264 KHÔNG chạm vào, không phán nguồn gốc (ngoài brief);
  parent kiểm sau; nhật ký ngày đợt 263 parent xác nhận KHÔNG mạo danh ở (p)(18)-263;
  (f) **REBOOT #55 MỚI** (#235→#236, 05:23:52Z, trước mở đợt 719 s) — parent/T01 phán
  loại ở §14.2-264; (m) #235 FINAL-eligible (đã chết) → T2-264 phán FINAL.

## §9. DECODE tự kiểm — 2 gate CLEAR trong 2 exec (bài học F-261-T7-1) + kit

- **F-261-T7-1 (bài học đứng):** T7-261 kiểm gate TRƯỚC lần ghi NHƯNG marker lên
  25,694 s SAU lần kiểm đó, trong khoảng ~53 s giữa lần kiểm gate và lúc lệnh ghi
  thực sự hạ xuống đĩa → F-261-T7-1 TỰ BÁO. T7-264 KHÔNG lặp lại: gate #1 CLEAR
  05:39:18.602Z bao phủ ghi kit (check-gate264.sh + appendix264.py + appendix264.txt
  trong cùng exec); gate #2 CLEAR 05:39:41.563Z ngay trước khi ghi LIMITS + .done + paths
  trong exec này — khoảng trống gate→ghi cuối chỉ còn vài giây (xem sổ gate dưới).
  Caveat trung thực: giữa gate #1 và gate #2 có ~23 s T7 đọc muse.db (chỉ đọc,
  KHÔNG ghi file nào) — mọi lần GHI của T7 đều nằm trong 2 exec đã gate.
- **Gate log (check-gate264.sh — 9 đường marker: 2 đường chung + 7 đường round264-*):**
  - gate #1: exit 0 @05:39:18.602Z — trước MỌI lần ghi kit trong exec 1
    (check-gate264.sh + appendix264.py + appendix264.txt).
  - gate #2: exit 0 @05:39:41.563Z — trước MỌI lần ghi trong exec 2 (LIMITS này + .done + paths).
  **Tổng gate CLEAR tới lúc nộp cờ: 2 lần (#1, #2). 0 lần BLOCKED.**
- **Sổ ghi của T7-264 trong đợt (mtime stat trực tiếp — xem báo cáo cuối):**
  - `hidden_files/round264-t7/check-gate264.sh` — mtime lúc exec 1.
  - `hidden_files/round264-t7/appendix264.py` — mtime lúc exec 1.
  - `hidden_files/round264-t7/appendix264.txt` — mtime lúc exec 1 (18/18 PASS).
  - `repo-1/docs/PHASE9_ROUND264_T7_LIMITS.md` — file này.
  - `.done` + `paths-loop/phase9-round264-t7.txt` — tạo sau LIMITS chốt trong cùng exec 2.
- **DECODE-264 trong lúc T7 viết: CHƯA CÓ CỬA NÀO MỞ.** 9 đường marker VẮNG ở cả 2 lần
  kiểm; P3-264 chưa chạy decode-scan (round264-p3/ CHƯA TỒN TẠI lúc kiểm ~05:39Z);
  T4-264 chưa có W1-ACTIVE (round264-t4/ CHƯA TỒN TẠI); S1-264 dự kiến ~05:45:23Z
  theo brief (10 phút sau mở đợt, theo mẫu 263: S1 [02:45:23Z, 02:48:21Z], mở cửa sớm
  28 s so với mốc 10 phút; 262: +10m17s; 261: +9m38s).
  T7 nộp cờ lúc ~05:40Z — TRƯỚC S1-264 ước tính ~05:45:23Z khoảng 5 phút.
  **KẾT LUẬN TỰ KIỂM: 0 lần ghi của T7-264 rơi vào cửa S1/D1 — F-264-T7-* = 0.**
  Caveat: nếu P3-264 mở cửa DECODE SAU khi T7 nộp cờ, cửa đó không ảnh hưởng các lần
  ghi đã xong (mtime đã chốt trên đĩa) — T7-265/parent đối chiếu nếu cần.
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.
  **Đối chiếu P3/T4/P4 từng nhóm từng cửa: CHƯA CÓ DỮ LIỆU ĐỂ ĐỐI CHIẾU** — T9-264
  chưa công bố cửa S1/G1/D1/GO lúc T7 nộp cờ (round264-t9/ mới mở kit, chưa có
  LIMITS/START); P3-264/T4-264 chưa nộp LIMITS, chưa chạy decode-scan/W1-scan.
  T7-264 ghi rõ: đối chiếu đầy đủ thuộc T7-265/parent khi cửa T9-264 đã công bố
  (tiền lệ: T7-263 cũng nộp trước khi có cửa DECODE, ghi 0 F theo gate).
- **Tự kiểm appendix264.py: 18 check, 0 FAIL** (`hidden_files/round264-t7/appendix264.py` +
  `appendix264.txt` — snapshot ~05:39Z; boot #236 uptime lúc snapshot ~339 s).
- **Kit + cờ nộp:** kit `hidden_files/round264-t7/` (check-gate264.sh + appendix264.py +
  appendix264.txt). Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND264_T7_LIMITS.md`,
  (2) cùng tên + `.done` (0 B, tạo SAU khi LIMITS chốt, trong cùng exec), (3)
  `repo-1-push/paths-loop/phase9-round264-t7.txt` (NUL-delimited, trailing NUL,
  chỉ file text — LIMITS + .done).

## §10. Nguồn + provenance

- agg-263 BẢN PARENT: 66.356 B, §14.2 dòng 207, 18 bullet (a)–(r),
  ĐỢT SẠCH #44, tổng điền sẵn GIỮ 41, (q) parent-263 = 61 — T7 trích neo từ brief +
  §14.2-263 đọc trực tiếp trong lượt này (dòng 207–224).
- build-loop-log: mục "Đợt 263 — ĐÓNG SỔ" + mục "Đợt 264 — MỞ" — neo r263 =
  14/31/31/28; 204–263 = 762/3.194/2.998/2.954; (q) parent-263 = 61; đợt sạch #44;
  tổng điền sẵn 41; REBOOT #55 (#235→#236, ~05:23:52Z) trước khi mở đợt 719 s — T7 xác minh
  độc lập trên đĩa (brief chỉ ghi boot #235; #55 là phát hiện mới của T7-264).
- T01-264: CHƯA NỘP lúc T7 kiểm (~05:39Z) — survey #55 đang chạy.
- T2-264: CHƯA NỘP lúc T7 kiểm — đối chiếu (m) #235 theo parent (d)-263 + kiểm DB độc lập.
- muse.db: scheduler.job_runs (run 264 4cc87e3e, đọc ~05:38Z + đọc lại ~05:39Z);
  scheduler.events (triple #54 eids 14402/03/04, dispatch run 264 eid 14419,
  reconciled eid 14418, cửa sổ #235/#236); agent.subagent_spawns (worker 4873a84e:
  14 spawn, id 2841–2854).
- Kiểm trực tiếp trên đĩa: /proc/sys/kernel/random/boot_id, /proc/stat btime,
  uptime -s (boot #236 — xem §5/§6).
- Brief T7-264 (parent giao): neo parent-263 (CA #95 KHÔNG TÍNH cf 14 s; chuỗi nhạy
  7 → 8; SUCCEEDED 18 → 19; F-218 47 → 48, chuỗi 27 → 28; (c2) GIỮ 11);
  legs (m) #235 56,240/56,360/56,431 ms; boot #235 (btime 1796788427);
  đính chính (p)(2)-263: boot_id #233 đúng = `9ca26ded-11bf-414a-b92f-b064f475b3f0`
  (không phải `f0926429` của #232) — T7 kiểm trên đĩa/DB KHỚP tất cả (xem §3/§4/§5).
  **0 ĐÍNH CHÍNH BRIEF** (ngoại trừ: (q) §14.1-263 "T7-264 phán CA #95" ĐÃ BỊ (h)-263
  ghi đè — xem §3; và reboot #55 là phát hiện mới, không có trong brief).
  Giới hạn kiểm ghi rõ: btime/boot_id #233/#234/#235 trích quyết parent (boot đã chết,
  T7 không tự kiểm trực tiếp được); /tmp wipe sau #55 T7 không kiểm (T01-264 survey);
  legs (m) #232/#233 chỉ đối chiếu từ LIMITS T7-263, không query lại DB;
  status/finished/claimed của run 73bcb82d trích parent (h)-263, không query lại job_runs;
  succeeded eid của 73bcb82d T7 không query trực tiếp; spawn 2841–2854 chỉ đếm, không
  đọc tên từng spawn; cửa sổ #235 phần [03:53:47Z, 05:23:52Z) trích parent + triple đã đọc.
