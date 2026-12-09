# PHASE9 ROUND 262 — T7 LIMITS (CA #94 + DECODE tự kiểm + (m) #230 đối chiếu + rút ngắn poll gate)

Đợt 262 — đợt thứ 70 thực chạy theo hướng mới (mở lượt cron 06:35:51 +07 09/12/2026,
run 31032eed, trên boot #231; reboot #50 (#230→#231, ~23:34:03Z) xảy ra TRƯỚC khi mở
đợt 108 s — xem §6).
Boot hiện tại #231 (btime 1796772843 = 23:34:03Z, boot_id `d958ab63-1583-47fc-94fe-8807e119545d` —
T7 xác minh trực tiếp từ /proc/sys/kernel/random/boot_id + /proc/stat btime + journalctl
--list-boots idx 0 + /proc/1 + uptime -s lúc ~23:41Z; T01-262 xác minh #50 độc lập — T7 KHÔNG phán lại #50).
Boot lúc mở đợt #231 (btime 1796772843 — KHÔNG ĐỔI từ lúc mở đợt đến lúc T7 đọc lại
~23:42Z; KHÔNG có reboot #51 tới lúc nộp cờ).
Nguồn: muse.db đọc tươi ~23:40Z – 23:42Z 08/12/2026 (scheduler.job_runs / scheduler.events /
scheduler.terminal_signals / agent.subagent_spawns) + đọc lại run 262 ~23:42Z (bài học (p)-249) +
kiểm trực tiếp trên đĩa (boot_id, btime, journal, /proc/1) + §14.2-261 bản parent thật
(agg 103.059 B) + build-loop-log (parent-261) + poll test /tmp/polltest262.sh.
Phạm vi brief T7-262 (HẸP — chỉ 4 việc): (1) phán CA #94; (2) DECODE tự kiểm;
(3) đối chiếu (m) #230 với parent (d)-261; (4) rút ngắn poll gate — nợ 262 từ (n)-261.
OUTAGE-261 đầy đủ + cửa sổ 7 ngày + phantom/F-219 KHÔNG thuộc brief này (xem §8).
Tự kiểm đầy đủ trong `hidden_files/round262-t7/appendix262.py`
(58 check, 0 FAIL — xem cuối appendix) + `appendix262.txt`.

## §1. Verdict — CA #94 CHƯA PHÁN (run đang chạy); CA #93 KHÔNG TÍNH (PARENT ĐÃ QUYẾT — T7 KIỂM LẠI KHỚP); (m) #230 = 1 RAW — T2-262 PHÁN FINAL, T7 KIỂM LẠI KHỚP TỪNG SỐ; DECODE TỰ KIỂM 0 F; POLL GATE MỚI 1 s

- **CA #94 = run 31032eed (run mở đợt 262) — CHƯA PHÁN** (đang chạy; dispatch +0,101 s;
  started = claimed = sched; KHÔNG bị requeue bởi reboot #50 — dispatch SAU #50;
  terminal signal CHƯA CÓ; parent/T7-263 phán khi run kết thúc).
  T7-262 KHÔNG thể phán trong đợt này: run là worker của chính lượt mở đợt 262, chỉ kết
  thúc khi parent đóng đợt 262 (sau hạn nộp sớm của T7) — cùng mẫu như CA #93 ở đợt 261
  (T7-261 ghi CHƯA PHÁN, parent phán ở §14.2-261), CA #92 ở đợt 260, CA #90 ở đợt 258,
  CA #91 ở đợt 259.
- **CA #93 = run 5a986a49 SUCCEEDED, cf-cuối 12 s → KHÔNG TÍNH — PARENT ĐÃ QUYẾT
  ở §14.2-261 (h); T7-262 KIỂM LẠI ĐỘC LẬP KHỚP TỪNG SỐ (không phán lại).**
  Chuỗi nhạy **5 → 6** (parent quyết); chuỗi SUCCEEDED **16 → 17** (parent quyết);
  F-218 **45 → 46** (case #46 = 5a986a49, parent quyết — T7 kiểm lại: claimed-cuối
  không có event nào trong ±1 s; xem §3); (c2) **GIỮ 11** (cf 12 s ngoài khoảng 5..9 s).
  Worker 5a986a49 ĐỔI MUỘN aaa91159 → 1138dcf7 (hist giữ worker gốc) + gen ĐỔI
  15a88430 → a07017e3 — mẫu đổi muộn lần thứ 5 liên tiếp.
- **(m) #230 = 1 RAW — T2-262 PHÁN FINAL (§1 LIMITS T2-262, theo (q)-261); T7-262 KIỂM LẠI
  ĐỘC LẬP KHỚP PARENT (d)-261 TỪNG SỐ (không phán lại).** Triple eids 14333/14334/14335,
  legs **51,123 / 51,185 / 51,241 ms** từ btime #230 (1796766463 = 21:47:43Z); cửa sổ #230 ĐẦY ĐỦ
  [21:47:43Z, 23:34:03Z) chỉ có đúng 1 triple; #230 ĐÃ CHẾT (reboot #50) →
  FINAL-eligible; n (m) **119/140 → 120/141** khi parent chấp nhận.
  T7 KHÔNG phán lại (m) #228 = 1 FINAL / #229 = 0 FINAL (parent §14.2-261 (d) ĐÃ QUYẾT).
- **(m) #231 RAW = 0** (không có triple cho reboot #50 — không có run nào đang chạy
  lúc #50; T2-263 chốt khi #231 chết; xem §5).
- **DECODE tự kiểm: F-262-T7-* = 0** (gate #1 CLEAR trước mọi lần ghi trong 1 exec duy nhất —
  bài học F-261-T7-1: gộp gate+ghi để khoảng trống gate→ghi chỉ còn vài giây; xem §9).
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.
- **POLL GATE MỚI: 1 s (từ 5 s) + kill -9 ngay + hard cutoff sched+9m00s** — nợ 262 từ
  (n)-261. Test /tmp chứng minh: kill latency 3,020 s → 0,018 s; lần ghi cuối +2,790 s
  (trong cửa, tái hiện race F-261-P4-1) → −0,054 s (trước cửa). Caveat: 1 lần chạy thử;
  kill sau marker không bao giờ đảm bảo "trước S1" tuyệt đối — hard cutoff là lớp
  đảm bảo thứ hai (xem §9). P4-262 áp dụng (kit P4-262 chưa có lúc T7 nộp cờ).
- **REBOOT #50 (#230→#231, 23:34:03Z) — T7 XÁC MINH TRỰC TIẾP TRÊN ĐĨA, KHỚP BRIEF.**
  #230 sống 6.380 s. Loại reboot (THẬT hay DI CHUYỂN PHIÊN): parent/T01 quyết
  ở §14.2-262 (T7 chỉ xác minh sự kiện boot — xem §6).

## §2. CA #94 — run 31032eed (run mở đợt 262) — ĐANG CHẠY, CHƯA PHÁN

- Run 31032eed: rid `31032eed-8f2a-4a81-922c-e080f2167ede`; sched 1796772951 =
  23:35:51Z 08/12 (cron 06:35:51 +07 09/12 — run mở đợt 262); status **running**;
  attempt 1; `worker_execution_timed_out` false; worker
  `3adffb15-c2fe-4959-814c-8b308bf88d39` (parent agent — worker của lượt mở đợt 262,
  chính là worker của T7-262); gen `cron_boot_14738d3b108a48fca7644997c206c016`
  (boot #231 — gen MỚI).
- started_at_utc LÚC ĐẦU = sched; claimed = sched (1796772951 — KHÔNG bị viết lại;
  KHÁC 5a986a49 lúc đọc đầu claimed = sched ở đợt 261 rồi bị viết lại sau — xem §3).
- Dispatch đúng giờ: dispatched eid 14350 @1796772951.101 = sched +0,101 s;
  reconciled eid 14349 @1796772951.049 = sched +0,049 s (run_id NULL — mẫu các đợt trước).
- Terminal-signal CHƯA CÓ (0 hàng — đọc ~23:42Z), result_summary NULL (run đang chạy) —
  T7-263/parent kiểm lại khi run kết thúc.
- **KHÔNG BỊ REQUEUE BỞI REBOOT #50:** dispatch 23:35:51Z SAU reboot #50 23:34:03Z
  (108 s sau); started = claimed = sched; gen = gen boot #231; KHÔNG có event
  requeued/reattached nào cho run này (chỉ có dispatched eid 14350).
  Đối chiếu T01-262: T01 kit round262-t01/ đã tồn tại lúc T7 kiểm (~23:40Z) — T01-262
  đang survey #50; đối chiếu boot sau (T10/parent).
- **ĐỌC LẠI TRƯỚC KHI NỘP CỜ (~23:42Z):** run 31032eed VẪN running (finished NULL);
  claimed KHÔNG ĐỔI (1796772951); worker KHÔNG ĐỔI (3adffb15); gen KHÔNG ĐỔI (14738d3b);
  attempt VẪN 1; error_text NULL. KHÔNG có reboot #51 (boot_id d958ab63 ổn định;
  btime vẫn 1796772843).
- **CA #94 = run 31032eed — CHỜ T7-263/parent phán khi run kết thúc** (số CA tiếp theo
  sau #93). Run KHÔNG flag (claimed = sched).
- Spawn: worker 3adffb15 spawn 13 lần — 13 @1796773176 (sched+225 s;
  13 luồng đợt 262 — ÍT HƠN 14 của đợt 261; spawn 2815 = 35be9948 chính là T7-262).
  Đối chiếu build-loop-log: T10/parent kiểm có luồng nào spawn muộn/thiếu không.
  Kiểm lại trước khi nộp cờ: VẪN 13 spawn, không có spawn muộn thêm.

## §3. CA #93 — run 5a986a49 SUCCEEDED, cf-cuối 12 s → KHÔNG TÍNH — PARENT ĐÃ QUYẾT; T7-262 KIỂM LẠI

- Run 5a986a49: rid `5a986a49-868b-4017-8ac6-a6fffdc47854`; sched 1796762151 =
  20:35:51Z 08/12 (cron 03:35:51 +07 09/12 — run mở đợt 261); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; error_text NULL.
- finished 1796771435 = **23:23:55Z 08/12** — claimed-cuối 1796771423 = 23:23:43Z —
  12 s TRƯỚC finished. **cf-cuối = 12 s < 60 → KHÔNG TÍNH** (luật CA đứng:
  cf-cuối ≥ 60 mới TÍNH). **NHẠY:** cf không viết-lại = finished − sched = 9.284 s
  (≥ 60 → TÍNH) — verdict ĐỔI CHIỀU theo viết-lại (GIỐNG #89/#90/#91/#92; KHÁC #88).
  Chuỗi nhạy 5 → 6 (parent quyết); chuỗi SUCCEEDED 16 → 17 (parent quyết);
  họ CA 57 = 32S/17T/8F GIỮ (parent quyết ở §14.2-261 (h) — T7 chỉ kiểm lại, không đếm lại).
- **WORKER ĐỔI MUỘN (MẪU ĐỔI MUỘN LẦN THỨ 5 LIÊN TIẾP):** worker GỐC aaa91159 →
  worker HIỆN TẠI `1138dcf7-b163-436d-94de-c8bcedfa85a4` (worker_history_agent_id =
  aaa91159 — giữ worker gốc); gen HIỆN TẠI `cron_boot_a07017e3ad294ac1bb36e508db655e31`
  (boot #230 — gen ĐỔI 15a88430 → a07017e3 qua #49).
  Chuỗi đổi muộn: f07ed8aa, d617361b, 83213d9b, ec9fe94c, 5a986a49 — T7 ghi nhận,
  parent/T1 quyết có nâng mẫu này thành luật không (xem T7-261 §8 (b)).
- started_at_utc 1796766514 = 21:48:34Z (ĐÃ viết lại tại triple #50; gốc 1796762151).
- Dispatch đúng giờ: dispatched eid 14317 @1796762151.094 = sched +0,094 s;
  reconciled eid 14316 @+0,038 s (xem T7-261 §2 — T7-262 không đọc lại, chỉ ghi nhận).
- Requeue sau reboot #49: requeued eid 14333 @21:48:34.123Z + dispatched eid 14334
  @21:48:34.185Z + reattached eid 14335 @21:48:34.241Z (triple #50 — xem §4).
  KHÔNG có requeue nào sau reboot #50 (run finished 23:23:55Z, TRƯỚC #50 23:34:03Z).
- **Terminal signal TỒN TẠI** (T7-262 không đọc nội dung signal — chỉ ghi nhận run
  finished; parent §14.2-261 (h) đã phán CA #93 từ finished/claimed).
  Succeeded event eid 14345 @1796771435.329Z (= finished +0,329 s).
- **F-218 trường hợp thứ 46 = 5a986a49 (PARENT ĐÃ QUYẾT ở §14.2-261 (h) — T7-262 KIỂM LẠI
  ĐỘC LẬP, KHÔNG đếm lại):** claimed-cuối 1796771423 không có event nào —
  event gần nhất TRƯỚC: succeeded (heartbeat) eid 14344 @−1.488,902 s; event gần nhất SAU:
  succeeded eid 14345 @+12,329 s; trong [1796771422, 1796771424] 0 event.
  **KHÔNG phải trường hợp (c2):** cf 12 s NGOÀI khoảng 5..9 s; (c2) GIỮ 11.
  Bài học nháp sai đợt 247 + cảnh báo (n)-252: một run không được đếm 2 lần — T7-262
  đối chiếu quyết (h)-261 của parent: F-218 45 → 46, (c2) GIỮ 11, chuỗi liên tiếp 25 → 26.

## §4. (m) #230 — triple #50, kiểm lại độc lập KHỚP PARENT (d)-261 TỪNG SỐ

- **Triple #50 (run 5a986a49 ĐANG CHẠY lúc #50):** requeued eid 14333
  @1796766514.123Z (detail "daemon startup recovery") + dispatched eid 14334
  @1796766514.185Z (detail "scheduled") + reattached eid 14335
  @1796766514.241Z (detail "execute turn already complete (model-output evidence)").
  Legs từ btime #230 (1796766463 = 21:47:43Z): **51,123 / 51,185 / 51,241 ms**
  (python-verified: 51,122883 / 51,185432 / 51,240613 s — làm tròn đúng quy ước).
- **ĐỐI CHIẾU PARENT (d)-261: KHỚP TỪNG SỐ.** Parent §14.2-261 (d):
  "(m) #230 RAW = 1 (parent kiểm muse.db: triple eids 14333/14334/14335
  @21:48:34.122883Z/.185432Z/.240613Z, run 5a986a49, btime #230 1796766463 →
  legs 51,123/51,185/51,241 ms — T2-262 phán FINAL khi #230 chết)".
  T7-262 kiểm độc lập bằng query trực tiếp scheduler.events — eids/timestamp/legs
  KHỚP parent đến 6 chữ số thập phân. **0 ĐÍNH CHÍNH.**
- **Cửa sổ #230 ĐẦY ĐỦ [21:47:43Z, 23:34:03Z) chỉ có đúng 1 triple:**
  query trực tiếp scheduler.events (requeued/reattached trong cửa sổ) trả đúng
  2 event (eid 14333 + 14335) — KHÔNG có event requeue/reattach nào khác.
  (m) #230 RAW = 1 theo số thô. #230 ĐÃ CHẾT (btime #231 tồn tại) →
  FINAL-eligible. **T2-262 phán FINAL (đề xuất, theo (q)-261); parent quyết ở §14.2-262.**
  T7-262 KHÔNG phán lại — chỉ kiểm lại độc lập (thẩm quyền T2 theo brief đợt 262).
- **(m) #228 = 1 FINAL + (m) #229 = 0 FINAL — PARENT ĐÃ QUYẾT ở §14.2-261 (d)
  (T7-262 KHÔNG phán lại).** T7 kiểm lại legs #228: triple #47 eids 14309/14310/14311
  @19:46:07.992/.077/.120Z; legs từ btime #228 (1796759122): **45,992 / 46,077 / 46,120 ms** —
  KHỚP T7-261 §4 + T2-261 + parent (d)-261 TỪNG SỐ (đọc lại từ LIMITS T7-261, không
  query lại DB trong lượt này — ghi rõ để parent biết giới hạn kiểm).
  ĐÍNH CHÍNH BRIEF (giống mẫu T7-260 §7): brief T7-262 giao "đối chiếu (m) #230
  với T2-262" — T2-262 chưa nộp LIMITS lúc T7 kiểm (round262-t2/ chưa tồn tại) nên
  T7 đối chiếu với parent (d)-261 thay thế; KHÔNG phán lại (m) #228/#229.
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT 252):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL.
  #230 chết 23:34:03Z → FINAL-eligible ngay.
- **n (m):** parent-261: 119/140 (đã gom #228 = 1 FINAL + #229 = 0 FINAL);
  **đề xuất đợt này: 119/140 → 120/141 (#230 = 1 FINAL — T2-262 đề xuất, parent
  quyết ở §14.2-262).** #231 không cộng (RAW = 0 — xem §5).

## §5. (m) #231 RAW = 0 + boot #231 (xác minh trực tiếp trên đĩa)

- **(m) #231 RAW = 0:** requeue/reattach trong [btime #231, 23:42Z): **0 hàng**
  (query trực tiếp ~23:42Z). KHÔNG có triple cho reboot #50 — không có run nào
  đang chạy lúc #50 (5a986a49 finished 23:23:55Z, trước #50 608 s; run 262
  dispatch 23:35:51Z, sau #50 108 s). Cửa sổ #231 VẪN MỞ — T2-263 chốt khi #231 chết.
  **ĐỐI CHIẾU T2-262: CHƯA CÓ** (T2-262 chưa nộp LIMITS lúc T7 kiểm — xem §7).
- **Boot #231: btime 1796772843 = 23:34:03Z 08/12, boot_id
  `d958ab63-1583-47fc-94fe-8807e119545d`** (xác minh trực tiếp: /proc/sys/kernel/random/boot_id +
  /proc/stat btime lúc ~23:41Z; journalctl --list-boots idx 0 = d958ab63, first entry 23:34:26Z,
  last entry 23:40:50Z — journal CHỈ CÒN boot hiện tại, đã reset; `uptime -s` = 23:34:03Z —
  KHỚP btime; /proc/1 mtime 23:34:26.298Z — PID 1 start ~23 s sau btime, KHỚP mẫu #229/#230;
  T01-262 xác minh độc lập — KHỚP T7 từng số theo brief).
  boot_id d958ab63 ỔN ĐỊNH từ ~23:39Z đến lúc T7-262 nộp cờ — KHÔNG có reboot #51.
- **Boot #230: btime 1796766463 = 21:47:43Z 08/12, boot_id
  `6dba31e3-624d-478e-8c12-77e5b6860814`** (parent §14.2-261 (b) xác minh trực tiếp;
  T7 trích quyết, không tự kiểm được boot đã chết); **#230 ĐÃ CHẾT 23:34:03Z** (reboot #50);
  sống 6.380 s (1h46m20s — DÀI NHẤT trong chuỗi gần đây; #229 sống 4.439 s, #228 sống 2.902 s).
- **Boot #229: btime 1796762024 = 20:33:44Z, boot_id
  `4ec0d965-0f3a-4310-a08e-741e07b49a77`** (T7-261 kiểm trực tiếp + parent xác minh);
  sống 4.439 s; chết 21:47:43Z theo reboot #49 (REBOOT THẬT, parent §14.2-261 (b)).

## §6. Reboot #50 (#230→#231, 23:34:03Z) — T7 xác minh trực tiếp trên đĩa

- **Sự kiện boot:** btime mới 1796772843 + boot_id mới d958ab63-… kiểm trực tiếp
  trên đĩa lúc ~23:41Z; journalctl --list-boots idx 0 = d958ab63, first entry 23:34:26Z;
  /proc/1 start 23:34:26.298Z; `uptime -s` = 23:34:03Z. Brief giao: btime 1796772843,
  boot_id d958ab63-…, /tmp wipe; #230 chết ~23:34:03Z. **T7 KHỚP brief từng số.**
  /tmp lúc kiểm ~23:41Z chỉ còn 8 file, tất cả mới hơn btime (file của đợt 262 + file
  test poll của T7) — phù hợp wipe (T01-262 survey đầy đủ).
- **KHÔNG có triple cho #50** (xem §5 — không có run nào đang chạy lúc #50) — KHÁC #45/#46/#47/#49
  nơi run đang chạy BỊ requeue; GIỐNG #44/#48 nơi không có run đang chạy.
- **Loại reboot #50: CHƯA PHÁN — parent/T01 quyết ở §14.2-262** (T7 chỉ xác minh
  sự kiện boot, không suy diễn loại; bằng chứng phân biệt đầy đủ thuộc T01-262
  survey #50 — T01-262 đã mở kit round262-t01/).
  T7 GHI NHẬN, KHÔNG mở tranh chấp. Tiền lệ: #48/#49 = REBOOT THẬT (parent §14.2-261 (b));
  #42 = DI CHUYỂN PHIÊN (parent (b)-258).
- **T7-262 bắt đầu trên boot #231 (23:39Z, SAU reboot #50 23:34:03Z — KHÔNG sống qua
  reboot; GIỐNG T7-257/T7-259/T7-260/T7-261 (không sống qua reboot); KHÁC T7-258 (sống qua #43)).**

## §7. F-218 — neo 46 (parent-261); KHÔNG có trường hợp mới đợt này

- **Tổng trường hợp viết-lại-không-event GIỮ 46** (case #46 = 5a986a49, PARENT ĐÃ
  QUYẾT ở §14.2-261 (h) — xem §3; KHÔNG có trường hợp mới đợt này — run 31032eed đang
  chạy, chưa có claimed-cuối; T7-263 kiểm lại khi run kết thúc).
- **Chuỗi liên tiếp 25 → 26** (parent quyết ở (h)-261 TẠI case #46 — đính chính
  (p)(4)-261: T7-261 §7/§11 ghi "GIỮ 24" là SAI; parent (h)-260 đã ghi "chuỗi liên tiếp
  24 → 25"; chuỗi 25 đi vào đợt 261, case #46 đẩy lên 26. T7-262 KHÔNG tự cộng —
  chỉ trích quyết của parent).
- **(c2) GIỮ 11:** 5a986a49 cf 12 s KHÔNG phải trường hợp (c2) (ngoài khoảng 5..9 s);
  không có trường hợp (c2) mới đợt này (run 262 chưa có claimed-cuối).
  KHOẢNG (c2) GIỮ 5..9 s (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự mở rộng — fail-closed).

## §8. Phạm vi + ghi chú cho parent/T7-263 (không thuộc brief T7-262)

- **OUTAGE-261 — T7-262 KHÔNG VERDICT (ngoài brief).** Cửa sổ 261 [20:35:51Z, 23:35:51Z)
  ĐÃ ĐÓNG lúc mở đợt 262. Parent §14.2-261 (h) đã quyết OUTAGE KHÔNG MỚI (gap max
  1.799,608 s tại event 14300 < ngưỡng 1.900 s; tổng GIỮ 23; T2-261 kiểm độc lập KHỚP).
  T7-262 GHI NHẬN SỐ CỦA PARENT (không tự đo lại, không verdict).
- **Cửa sổ 7 ngày / phantom / F-219 / DR / slot-lành — T7-262 KHÔNG LÀM** (thuộc
  T1-262 backfill đọc #10 / T7-263; brief T7-262 hẹp). T1-262 chưa nộp LIMITS lúc T7 kiểm.
- **T01-262 ĐÃ MỞ KIT:** round262-t01/ tồn tại lúc T7 kiểm (~23:40Z) — survey #50 đang chạy;
  đối chiếu sau (T10/parent).
- **T2-262 CHƯA NỘP:** round262-t2/ chưa tồn tại lúc T7 kiểm (~23:40Z) — T2-262 chưa nộp
  LIMITS; đối chiếu (m) #230 theo parent (d)-261 + kiểm DB độc lập ở §4 (0 ĐÍNH CHÍNH
  — chưa có gì để đối chiếu).
- **P4-262 CHƯA NỘP:** round262-p4/ chưa tồn tại lúc T7 kiểm — P4-262 chưa nộp;
  nợ poll gate ghi dạng spec + test ở §9 để P4-262 áp dụng.
- **T4-262 gate262.sh CÒN TRỎ ĐƯỜNG 261 (quan sát, không thuộc brief):**
  file `hidden_files/round262-t4/gate262.sh` vẫn kiểm `$W/DECODE-MEASURING` với
  `W=round261-t4` và in nhãn "GATE-261" — nội dung là bản sao gate261.sh chưa đổi
  đường. Nó vẫn bắt được marker chung `hidden_files/DECODE-MEASURING` (mẫu 261:
  marker chỉ lên ở đó), nhưng sẽ BỎ LỠ marker nếu P3-262 đặt marker riêng trong
  round262-t4/. T7 ghi nhận để T4-262/parent sửa — T7 KHÔNG sửa file của luồng khác.
- **Ghi chú cho parent (không thuộc brief T7-262, parent xử lý ở main chat):**
  (a) worker đổi muộn lần thứ 5 liên tiếp (xem §3) — có nâng thành luật không;
  (b) spawn đợt 262 chỉ 13 (đợt 261: 14) — T10/parent kiểm luồng nào thiếu/spawn muộn;
  (c) CA #94 chờ T7-263/parent phán khi run 31032eed kết thúc (run chỉ kết thúc
  khi parent đóng đợt 262);
  (d) F-218 chuỗi sau case #46: parent đã quyết 25 → 26 ở (h)-261 — T7-262 không tự cộng.

## §9. DECODE tự kiểm — 1 exec duy nhất (bài học F-261-T7-1) + kit + rút ngắn poll gate

- **F-261-T7-1 (bài học đứng):** T7-261 kiểm gate TRƯỚC lần ghi (gate #5 exit 0
  @20:45:03.769Z) NHƯNG marker lên 25,694 s SAU lần kiểm đó, trong khoảng ~53 s giữa
  lần kiểm gate và lúc lệnh ghi thực sự hạ xuống đĩa — file LIMITS ghi 20:45:57.165Z,
  27,702 s sau marker → F-261-T7-1 TỰ BÁO. T7-262 KHÔNG lặp lại: gộp gate + TẤT CẢ
  lần ghi (kit + appendix + LIMITS + .done + paths) vào MỘT exec duy nhất — khoảng
  trống gate→ghi cuối chỉ còn vài giây (xem sổ gate dưới + appendix262.txt bổ sung).
- **Gate log (check-gate262.sh — 8 đường marker: 6 đường cũ + round262-p3/DECODE-MEASURING
  + round262-p3/W1-ACTIVE):**
  - gate #1: exit 0 — trước MỌI lần ghi trong exec duy nhất (mkdir round262-t7/ +
    check-gate262.sh + appendix262.py + appendix262.txt + LIMITS này + .done + paths).
    Giờ chính xác xem appendix262.txt bổ sung (ghi sau khi exec xong).
  - gate #2 trở đi: KHÔNG CÓ — mọi ghi xong trong cùng exec, không có lần ghi nào
    sau gate #1 quá vài giây (khác 261: 8 lần gate rời rạc). Nếu S1-262 mở SAU khi
    exec này xong, các mtime đã chốt trên đĩa không bị ảnh hưởng — T7-263/parent
    đối chiếu nếu cần.
  **Tổng gate CLEAR tới lúc nộp cờ: 1 lần (#1, bao phủ mọi lần ghi). 0 lần BLOCKED.**
- **Sổ ghi của T7-262 trong đợt (mtime stat trực tiếp — xem appendix262.txt bổ sung
  + báo cáo cuối):**
  - `hidden_files/round262-t7/check-gate262.sh` — mtime lúc exec.
  - `hidden_files/round262-t7/appendix262.py` — mtime lúc exec.
  - `hidden_files/round262-t7/appendix262.txt` — mtime lúc exec.
  - `repo-1/docs/PHASE9_ROUND262_T7_LIMITS.md` — file này.
  - `.done` + `paths-loop/phase9-round262-t7.txt` — tạo sau LIMITS chốt trong cùng exec.
- **DECODE-262 trong lúc T7 viết: CHƯA CÓ CỬA NÀO MỞ.** 8 đường marker VẮNG ở lần kiểm
  duy nhất trước khi ghi; P3-262 chưa chạy decode-scan (round262-p3/ CHƯA TỒN TẠI lúc
  kiểm ~23:40Z); T4-262 chưa có W1-ACTIVE (round262-t4/ chỉ có script + log phân tích —
  không phải marker DECODE/W1); S1-262 dự kiến ~23:45:29Z theo brief (10 phút sau mở đợt,
  theo mẫu 261: marker lên +9m38s sau mở đợt).
  **KẾT LUẬN TỰ KIỂM: 0 lần ghi của T7-262 rơi vào cửa S1/D1 — F-262-T7-* = 0.**
  Caveat: nếu P3-262 mở cửa DECODE SAU khi T7 nộp cờ, cửa đó không ảnh hưởng các lần
  ghi đã xong (mtime đã chốt trên đĩa) — T7-263/parent đối chiếu nếu cần.
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.
- **Tự kiểm appendix262.py: 58 check, 0 FAIL** (`hidden_files/round262-t7/appendix262.py` +
  `appendix262.txt` — snapshot ~23:42Z; boot #231 uptime lúc snapshot ~490 s).
- **Kit + cờ nộp:** kit `hidden_files/round262-t7/` (check-gate262.sh + appendix262.py +
  appendix262.txt). Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND262_T7_LIMITS.md`,
  (2) cùng tên + `.done` (0 B, tạo SAU khi LIMITS chốt, trong cùng exec), (3)
  `repo-1-push/paths-loop/phase9-round262-t7.txt` (NUL-delimited, trailing NUL,
  chỉ file text — LIMITS + .done).
- **RÚT NGẮN POLL GATE — NỢ 262 TỪ (n)-261 (P4-262 áp dụng; T7-262 đo + spec):**
  - Gốc: P4-261 gate poll 5 s — harness parity sống 4 s sau khi S1-261 mở (file
    parity261-runrun2-attempt1-stdout.log, birth 20:42:57Z trước S1, mtime trong S1)
    → F-261-P4-1 TÍNH (parent (n)-261: gate-race là điểm yếu quy trình — không miễn vi phạm).
  - Test tái hiện / chứng minh (`/tmp/polltest262.sh`, chạy ~23:41Z TRƯỚC S1 dự kiến,
    chỉ ghi /tmp): writer ghi mỗi 0,2 s; watcher poll marker rồi kill -9 writer ngay.
    Poll 5 s (cũ): marker→kill **3,020 s**; lần ghi cuối **+2,790 s SAU marker**
    (tái hiện đúng race: ghi rơi vào trong cửa). Poll 1 s (mới): marker→kill
    **0,018 s**; lần ghi cuối **−0,054 s TRƯỚC marker** (không có ghi trong cửa).
  - Spec mới cho P4-262 (và mọi harness chạy qua cửa DECODE): **poll 1 s** (từ 5 s)
    + **kill -9 ngay khi thấy marker** + **hard cutoff: harness tự hủy ở sched+9m00s**
    (đợt 262: 23:44:51Z — trước S1 sớm nhất ~23:45:29Z theo mẫu 261) nếu vẫn còn sống.
  - Caveat trung thực: chỉ 1 lần chạy thử mỗi poll; lần chạy 1 s gặp đúng nhịp poll
    (0,018 s là best-case, không phải trung bình); giới hạn trên lý thuyết là
    poll + kill ≈ **1,1 s** (mới) vs **5,1 s** (cũ) — vẫn có thể ghi trong cửa nếu
    flush rơi vào ~1 s đó. Kill SAU khi marker lên không bao giờ đảm bảo "trước S1"
    tuyệt đối — hard cutoff mới là lớp đảm bảo thật. P4-262 xác nhận áp dụng +
    đo lại trên harness thật ở đợt 262 (T7-263 đối chiếu).

## §10. Nguồn + provenance

- agg-261 BẢN PARENT: 103.059 B, §14.2 dòng 1093, 17 bullet (a)–(q),
  ĐỢT SẠCH #42, tổng điền sẵn GIỮ 41, (q) parent-261 = 57 — T7 trích neo từ brief +
  §14.2-261 đọc trực tiếp trong lượt này (dòng 1093–1111).
- build-loop-log: mục "Đợt 261 — ĐÓNG HẲN (parent...)" + mục "Đợt 262 — MỞ" — neo r261 =
  14/26/26/25; 204–261 = 734/3.133/2.941/2.897; (q) parent-261 = 57; đợt sạch #42;
  tổng điền sẵn 41; REBOOT #50 (#230→#231, ~23:34:03Z) trước khi mở đợt 108 s; 13 luồng đã spawn.
- T01-262: kit round262-t01/ đã tồn tại lúc T7 kiểm (~23:40Z) — survey #50 đang chạy.
- T2-262: CHƯA NỘP lúc T7 kiểm — đối chiếu (m) #230 theo parent (d)-261 + kiểm DB độc lập.
- muse.db: scheduler.job_runs (run 262 + 5a986a49, đọc ~23:40Z + đọc lại ~23:42Z);
  scheduler.events (triple #50, cửa sổ #230/#231, dispatch run 262, lân cận
  claimed-cuối 5a986a49); scheduler.terminal_signals (run 262: 0 hàng);
  agent.subagent_spawns (worker 3adffb15: 13 spawn, id 2811–2823).
- Kiểm trực tiếp trên đĩa: /proc/sys/kernel/random/boot_id, /proc/stat btime,
  journalctl --list-boots, /proc/1, uptime -s (boot #231 — xem §5/§6).
- Brief T7-262 (parent giao): neo parent-261 (CA #93 KHÔNG TÍNH cf 12 s; chuỗi nhạy
  5 → 6; SUCCEEDED 16 → 17; F-218 45 → 46, chuỗi 25 → 26; (c2) GIỮ 11);
  legs (m) #230 51,123/51,185/51,241 ms; boot #231 (btime 1796772843,
  boot_id d958ab63-…); reboot #50 trước mở đợt 108 s — T7 kiểm trên đĩa/DB KHỚP cả 4
  (xem §3/§4/§5/§6). **0 ĐÍNH CHÍNH BRIEF.**
