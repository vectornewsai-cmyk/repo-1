# PHASE 9 — ĐỢT 206: T2 — (m) + FULL + EPERM + blind walk + (m) #56 (luồng NỀN)

Đợt 206 mở lượt cron 18:35:51 +07 28/11/2026 (= 11:35:51Z), run 217 (4797ed0b).
Boot mới #140 (`fc4892ae-7ad1-45f0-9adc-b235e81b9e9b`, btime 11:13:26Z) xảy ra
TRƯỚC khi đợt mở (sau khi đợt 205 đóng 11:12Z 1m26s). Hạn cờ ~14:00Z, hạn cứng
14:35:51Z. KHÔNG PUSH.
Nguồn quyết duy nhất: aggregate 205 THẬT docs/PHASE9_ROUND205_LIMITS.md (74.724 B,
md5 `ba445baa…`); §14.2-205 là quyết của main-chat parent. Aggregate 204 THẬT:
53.362 B, md5 `9e93a3cc…`, §14.2 SẠCH (lần sạch thứ mười). KHÔNG trích bản giả
aggregate 204 (57.310 B, md5 `140c0a53…`) — đã cách ly tại
hidden_files/round204-fabricated-0904Z/.
W1-ACTIVE: kiểm CẢ HAI đường (hidden_files/round206-t4/W1-ACTIVE và
~/workspace/repo-1/W1-ACTIVE) trước mọi việc nặng — 0 vi phạm (xem §6).

## §0. Tóm tắt verdicts (T2-206)

- **(m) #138 FINAL DƯƠNG** (+37,550242 s thô; hiệu chỉnh drift mọi cách đọc đều
  trong cửa [btime+33 s, btime+49,8 s]). **(m) #139 FINAL 0** (cụm requeue
  +31,624 s, dưới biên dưới 1,376 s; hiệu chỉnh mọi cách đọc đều dưới 33 s).
  n ứng viên 63/68 → **64/70**.
- **(m) #140 THÔ 0** (+50,082021 s, ngoài biên trên chỉ 0,282 s — mỏng nhất từng
  đo; hiệu chỉnh drift tươi STRADDLE biên 49,8 s, khoảng T01/202 đều TRONG) —
  đề xuất FINAL 0 theo số thô + drift tươi, NHƯNG KHÔNG ROBUST; parent quyết
  cuối. Nếu 0 được chấp nhận: n ứng viên 64/70 → **64/71** (65/71 nếu đảo
  thành 1).
- **FULL179: n=179, mean 1h53'04", median 1h57'56", p10=1725,00 s,
  p90=11714,20 s** (từ FULL178 biến thể (a) + gap #139→#140 = 7.156 s, đã kiểm
  chứng từ epoch thô). **B-#134 = TRUE dưới CẢ HAI cách đọc** — đề xuất chuỗi B
  GIỮ 1 (parent quyết).
- **EPERM probe #125 + sweep #125: sóng TẮT** (probe ok=2 fail=0; sweep 227 file,
  chỉ 1 file hit là chính log sweep205 tự trích, 0 sóng thật).
- **Blind walk: CERT/FULL GIỮ 76/91.** Merged 14.586 second-marks; U max 9.316 s
  KHÔNG đổi; witness #87–#139: 0 THẬT; hole-recheck lần 49: mọi lỗ NEW=0;
  evidence-check: 41-list 0/41, 349-list 0/349, 0 mới; #100 vẫn 0/6.
- **(m) #56 lần thứ 48: 5 hướng mới 206–210 (W 0, D 0); tổng 210 hướng, vẫn
  CONDITIONAL.** File: 331 file trong D, max 20:15:33.130Z, 0 exec-log.
- **F-206-T2-MEM — MEMORY.md BỊ SỬA trong lúc đợt 206 chạy:** ~11:50Z, 3 mục
  Đợt 202/203/204 bị XÓA (Đợt 205 còn nguyên). T2-206 KHÔNG sửa MEMORY.md.
  Nội dung không mất (nhật ký ngày 28/11 + file khôi phục đợt 205 + aggregate
  204 THẬT) — cần parent/main agent khôi phục.
- **Yên #73 / live #24:** T4-206 chưa đóng lúc T2 viết cờ (poll-t4.log tới
  12:05Z; chưa có windows.md) — lấy dữ kiện cuối từ LIMITS T4 khi nó về.
  **FULL PASS:** chưa xác định được lúc T2 đóng (chân yên + O8 chưa có;
  harness P4-206 chạy 1: 54/55, chạy 2 CHỜ P1/P2/P3 đóng cờ).

## §1. (m) #138 FINAL / #139 FINAL / #140 THÔ + FULL179 + B-#134

Nguồn DB tươi: `scheduler.events` (event_seq = eid), truy vấn ~11:37–11:42Z 28/11
trên boot #140. Cửa (m) = [btime+33 s, btime+49,8 s] (quy ước đứng).
Drift tươi boot #140 (curl + browser UA, 2×5 mẫu 11:38:45–11:40:03Z; urllib bị
Cloudflare 403 — F-205-T2-10): khoảng gộp **−0,125..+0,647 s** (run1 S1 +0,060,
S2 −0,125, S3 −0,097, S4 −0,120, S5 −0,124; run2 S1 −0,119, S2 +0,647, S3 +0,518,
S4 +0,324, S5 +0,177; RTT 0,94–1,47 s; Date粒度 1 s). Gần 0 — đồng hồ local
~đồng bộ trên boot #140 (khác +0,504..+1,152 s trên boot #139). Hiệu chỉnh =
thô − drift; kiểm cả 3 cách đọc: drift tươi, khoảng T01 (+1..+2 s), khoảng
đợt 202 (0,56–2,51 s).

### #138 — FINAL DƯƠNG (CUỐI)

- btime 07:13:16Z (epoch 1795849996, boot `c19e6a98`); eid 11839 requeued
  07:13:53.550242Z run 215 (02a70b43) = **+37,550242 s**; dispatched eid 11840
  +37,800013 s; reattached eid 11841 +38,041562 s. Event cuối trước eid 11838
  succeeded 07:00:00.316464Z; lặng 833,233778 s; ID liên tục.
- Cửa (m) [07:13:49Z, 07:14:05.8Z): 3 event (chỉ cụm); cửa rộng [07:12, 07:16Z):
  6 event (cụm + trio heartbeat 11842–11844 lúc 07:15:34Z).
- Biên: dưới 4,550 s / trên 12,250 s. Hiệu chỉnh: tươi 36,90–37,68 s;
  T01 35,55–36,55 s; khoảng 202: 35,04–36,99 s — **cả ba đều trong cửa**.
  KHỚP T2-205 từng số.
- n ứng viên: 63/68 → **64/69**.

### #139 — FINAL 0 (CUỐI)

- btime 09:14:10Z (epoch 1795857250, boot `f05ecfa6-426d-4d9d-a6e4-2ac2a00ed18d`);
  eid 11869 requeued 09:14:41.623996Z run 216 (29d27415) = **+31,623996 s**;
  dispatched eid 11870 +31,911404 s; reattached eid 11871 +31,995499 s.
  Event cuối trước eid 11868 succeeded 09:00:00.355906Z; lặng 881,268090 s;
  ID liên tục. 0 event trong cửa [09:14:43Z, 09:14:59.8Z); cửa rộng
  [09:13, 09:17Z): 6 event (cụm + trio 11872–11874 lúc 09:15:34Z).
- Cụm nằm **1,376 s DƯỚI biên dưới**; hiệu chỉnh: tươi 30,98–31,75 s;
  T01 29,62–30,62 s; khoảng 202: 29,11–31,06 s — **cả ba đều dưới 33 s**;
  vững trước mọi hiệu chỉnh drift và bất định btime (~±0,3 s).
  KHỚP T2-205 từng số.
- n ứng viên: 64/69 → **64/70**.

### #140 — THÔ 0, boot mới TRƯỚC đợt 206 (FINAL thuộc T2-206 + parent)

- Ngoài brief gốc nhưng T01-206 giao ("Phân loại CUỐI thuộc T2-206 + parent").
  btime **11:13:26Z** (epoch 1795864406, boot `fc4892ae-7ad1-45f0-9adc-b235e81b9e9b`);
  T01-206 survey XÁC NHẬN 9 nguồn tươi. T2-206 đo trực tiếp đầu boot 11:43:38Z:
  journal entry đầu 11:13:44Z (+18 s); /proc/1 mtime 11:13:43.955Z (+17,955 s);
  `who -b` Nov 28 11:13 → SYSFC48 = 11:13:44Z (đã thêm vào UNION-B, §3).
- eid 11896 requeued 11:14:16.082021Z run 216 (29d27415) = **+50,082021 s**;
  dispatched eid 11897 +50,166083 s; reattached eid 11898 +50,223711 s.
  Event cuối trước eid 11895 succeeded 11:00:00.282603Z; lặng 855,799418 s;
  ID liên tục. 0 event trong cửa [11:13:59Z, 11:14:15.8Z).
- **THÔ 0 — ngoài biên trên chỉ 0,282 s (mỏng nhất từng đo).** Hiệu chỉnh:
  tươi (−0,125..+0,647) → 49,435–50,207 s — STRADDLE biên 49,8 (trung vị
  −0,019 → 50,101 s ngoài 0,301 s; trung bình +0,114 → 49,968 s ngoài 0,168 s);
  T01 (+1..+2) → 48,08–49,08 s TRONG; khoảng 202 (0,56–2,51) → 47,57–49,52 s
  TRONG. Bất định btime ~±0,3 s (T01 đọc uptime: boot_est = btime −0,61/−0,12 s)
  cũng straddle.
- **Đề xuất: FINAL 0 (theo số thô + trung vị/trung bình drift tươi đều ngoài,
  dù sát) — NHƯNG KHÔNG ROBUST, parent quyết cuối.** Nếu parent nặng khoảng
  drift T01/202 hơn phép đo tươi trên boot #140 thì đảo thành 1.
  T01-206 đo độc lập (m) #140 THÔ = 0, KHỚP (F-206-T01-1 cảnh báo biên mỏng hơn
  sai số đồng hồ local ~1 s).
- n ứng viên: 64/70 → **64/71** nếu 0 được chấp nhận (65/71 nếu đảo thành 1).

### Gaps + FULL179 + B-#134

- Gaps (s): #133→#134 1.988; #134→#135 7.301; #135→#136 7.377; #136→#137 15.050;
  #137→#138 6.753; #138→#139 7.254; #139→#140 **7.156**.
- Gap #134→#135 = 7.301 s đã kiểm chứng độc lập từ epoch thô: #134 1795813515;
  #135 1795820816 (1795820816 − 1795813515 = 7.301). Gap #139→#140 = 7.156 s:
  #139 1795857250; #140 1795864406 (1795864406 − 1795857250 = 7.156).
- **FULL179 (script hidden_files/round206-t2/m-check206.py, EXIT=0, mọi assert
  khớp): n=179, mean 1h53'04", median 1h57'56", p10=1725,00 s, p90=11714,20 s;
  sd 1h03'32"; min 0h00'55"; max 5h58'13"; trong 90–150' = 97; <60' = 35;
  >180' = 23; >240' = 10.** Tính từ FULL178 biến thể (a) của (d)-205 THẬT
  (FULL177 + gap #133→#134 = 1.988 s) + gap #139→#140 = 7.156 s. FULL178 tái
  tạo đúng số parent-205 (d) (p10 1719,75 / p90 11747,30; mean 6781 s; median
  7072 s); gap 5.826 s bị bỏ qua KHÔNG nằm trong chuỗi (biến thể (a) đúng).
- **B-#134 = TRUE dưới CẢ HAI cách đọc:** công thức parent FULL179, neo #133
  btime 20:32:07Z 27/11 (epoch 1795811527), band [21:00:52Z, 23:47:21Z];
  btime #134 21:05:15Z (epoch 1795813515) trong band, biên dưới 263 s /
  trên 9.726 s. Quy ước n FULL178 band [21:00:46Z, 23:47:54Z], biên 269/9.759 s.
  Gap kiểm 1.988 s so với p10 1.725 / p90 11.714,20 s — trong khoảng.
  **Đề xuất chuỗi B GIỮ 1** (tiền lệ: B-#132 TRUE → GIỮ 1; B-#133 FALSE →
  GIỮ 1; parent quyết).
- Tốc độ reboot tới #140: 215 reboot / 422,92 h = 1 per 118,0 phút.
- Marker `/home/hatch/.config/vcut-persistence-marker`: 239 B,
  md5 `cb7102c0cd6ea296759d9a5293159492`, mtime 2026-11-20 11:39:47Z —
  KHÔNG ĐỔI, sống sót qua #139 VÀ #140. Marker 88 theo (e)-205 — parent quyết.
- Counting-A trong #113/#114/#115 vẫn KHÔNG tính được (btime #106 chưa biết);
  chuỗi GIỮ 7.
- Runs (scheduler.job_runs, tươi): run 216 (29d27415, sched 08:35:51Z)
  SUCCEEDED 11:19:04Z, started_at viết lại 11:14:16Z (= requeue eid 11896,
  sau boot #140); CA thuộc T7-206. Run 217 (4797ed0b, sched 11:35:51Z)
  RUNNING — lượt mở đợt 206.

## §2. EPERM — probe #125 + sweep #125: sóng TẮT

- **Probe #125: 11:40:31Z, boot fc4892ae, tmp+ws ok=2 fail=0**
  (script round206-t2/eperm-probe206.py). Heartbeat eperm-probe-v2.heartbeat
  cập nhật (n=125); bằng chứng hidden_files/eperm-probe-ws-125.txt.
  Probe #124: 09:26:30Z boot f05ecfa6 ok=2 fail=0.
- **Sweep #125** (round206-t2/eperm-sweep206.py, log eperm-sweep206.log),
  cửa [probe #124 09:26:30Z, probe #125 11:40:31Z], EXIT=0. **227** file *.log
  có mtime trong cửa; chỉ 1 file có hit — chính `eperm-sweep205.log`
  (7 lần: "CẢNH BÁO" 2, "Operation not permitted" 2, "sóng EPERM đã tắt" 3 —
  tự trích output sweep205). **0 sóng thật — wave OFF.**

## §3. Blind walk — CERT/FULL GIỮ 76/91

Working dir hidden_files/round206-t2/; script adapt từ round205-t2 (ast.parse OK).
B0 = 2026-11-21T11:15:18Z (đứng); B1 = 2026-11-28T11:45:59Z (lúc chạy gen);
cửa 622.181 s. Gen EXIT=0 (W1 clear cả hai đường trước mỗi scope, waits=0).

- **Gen:** repo-1 9.455 file (205: 9.325) / hidden_files 19.727 (19.340) /
  outside 32.585 (32.418) / tmp 962 (1.950 — /tmp tmpfs bị xóa ở reboot #140,
  tiền lệ F-205-T2-5) / fifth scope 15 (24).
  stderr 1 dòng (find: `/home/hatch/.stagged-uploads`: Permission denied —
  như đợt 204/205).
- **Merged** (blind206-merged.py, EXIT=0): unique second-marks **14.586**
  (205: 14.266). FILE (thô): R max 1.344 s OPEN / S max 3.235 s OPEN /
  T max 627 s CLOSED / U max **9.316 s OPEN** — giống hệt đợt 205.
- **Content** (blind206-content.py, EXIT=0): UNION-A: R 1.222 s OPEN /
  S 662 s CLOSED / T 38 s CLOSED / U 9.316 s OPEN. UNION-B: R 1.211 s OPEN /
  S 591 s CLOSED / U **8.372 s OPEN** — giống hệt 205. Nội dung trong đuôi U:
  replay-watch-205 224 dòng / replay-watch-206 13 dòng;
  ram-sampler-205 92 dòng / ram-sampler-206 8 dòng.
  SYSFC48 = 11:13:44Z (#140 head, T2-206 đo trực tiếp 11:43:38Z: journal +18 s,
  /proc/1 +17,955 s) đã thêm vào UNION-B. SYS cho #138-head vẫn KHÔNG thêm —
  không có phép đo head trực tiếp (tiền lệ F-187-T2-3; T01-206 xác nhận không
  survey tươi được nữa).
- **Sessions** (blind206-sessions.py, EXIT=0): 301 exec-log có mtime trong cửa
  (205: 270); bỏ qua 29 log marker của chính T2-206 (205: 25). U-tail
  [11:26:52..11:45:59]: repo-1=50 / hidden_files=166 / outside=82 /
  tmp=953 / fifthscope=0 (205: 50/280/63/1950/3; tmp=953 do /tmp tmpfs bị xóa
  ở reboot #140 — F-206-T2-5).
- **Witness** (witness206.py, EXIT=0): 295 exec-log (205: 264); bỏ qua 26 log
  quote-marker (205: 22). Nhảy witness #87–#139 (witness = parent #87–#140):
  #87–#126: 1 mỗi cái; #127: 2; #128: 3; #129: 3; #130: 5; #131: 3; #132: 2;
  #133: 6; #134: 2; #135: 5; #136: 2; #137: 4; #138: 3; **#139 (mới, =
  parent #140): 3**. **0 THẬT** — 3 log của #139 giống hệt #138: 2 log dài hạn
  (proc_cb092ddc9b61 mtime 01:06:02Z; proc_b5aeb95bdb7a mtime 00:50:02Z — đều
  trước btime) + proc_d987db5e6dce (log kiểm W1/md5 của T2-205, trích lịch mở
  08:35:51Z + hạn cứng 11:35:51Z — mtime 09:22:14Z, trước btime).
- **Hole-recheck lần thứ 49** (hole-recheck206.py, EXIT=0): whole-tree 79.245
  file có mtime trong khoảng hợp (205: 78.625); marks đã biết 14.266
  (từ list đợt 205). **Mọi lỗ NEW=0**, gồm H-U26 kiểm lần #5 (inside=0) và
  H-E1-88 lần thứ 48 (inside=324, float-trap=324, NEW=0). Không cần thêm lỗ
  mới (U max không widen quá 9.316 s).
- **Evidence-check** (evidence-check206.py, EXIT=0): 41-list 0/41 hiện diện,
  0 mới mất từ 205; 349-list 0/349 hiện diện, 0 mới mất từ 205.
  #100 survivor `proc_34889a901a7e` vẫn MISSING — **bộ chứng cứ #100: 0/6**
  (file cuối cùng mất giữa đợt 193 và 194). ĐÃ SỬA bug trong script gốc:
  `new_missing`/`new349` trước đây so sánh tập với chính nó (luôn 0) — nay so
  đúng missing206 vs missing205 (F-206-T2-3).
- **CERT/FULL GIỮ 76/91** (U max không đổi 9.316 s; không có khoảng trống mới
  nào vượt ngưỡng).

## §4. (m) #56 — lần thứ 48, 5 hướng mới 206–210, tổng 210, vẫn CONDITIONAL

W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217];
D = [19:04:44Z, 20:22:43Z] 20/11/2026 = [1795201484, 1795206163].

- **5 hướng MỚI (206–210), tất cả W 0, D 0** (mỗi hướng đã kiểm chưa dùng bằng
  grep 0 hit trong mọi `round*-t2/m56-*.py`, cả tên có schema lẫn tên trần,
  TRƯỚC khi truy vấn — F-194-T2-2; tổng số dòng đã kiểm TRƯỚC khi đếm —
  F-202-T2-2): (ccvi) `ideas.bandit_fold_state updated_at` (tổng 1 dòng);
  (ccvii) `ideas.idea_anchors created_at` (tổng 2); (ccviii)
  `ideas.explore_policy updated_at` (tổng 1); (ccix) `ideas.idea_quality
  scored_at` (tổng 18); (ccx) `feed.prompt_seed seeded_at_ms` (tổng 1;
  cửa ms [1795203200000, 1795203218000]). **Tổng 210 hướng,
  vẫn CONDITIONAL.**
- **3 lần thử bảng RỖNG (KHÔNG tính):** `ideas.discovery_pool_history
  created_at` (0 dòng); `feed.surface_state first_fetched_at_ms` (0 dòng);
  `spaces.shares created_at` (0 dòng). Loại TRƯỚC khi truy vấn:
  `health.record_values` / `health.sample_values` — không có cột timestamp;
  `agent.compactions` — đã dùng (cli, đợt 37); `podcasts.feed` — đã dùng
  (2 file nhắc).
- Kiểm lại (chỉ W): (clxvi) `agent.message_mailbox accepted_at` W 0 (D giữ 1,
  sau purge); (clxx) `agent.agent_message_token_usage created_at` (bigint
  epoch giây, truy vấn bằng số nguyên 1795203200–1795203218) W 0 (D giữ 0).
- Phần file (m56-206.py, EXIT=0): (vii) **331 file** có mtime trong D
  (như đợt 203/204/205), max mtime **20:15:33.130Z** (max đã biết 20:19:34Z);
  (viii) **0 exec-log** có mtime trong D; (vii-b) file 20:16:00–20:17:00Z:
  trống; (vii-c) file 20:19:30–20:19:40Z: trống.
- Bài học giữ: danh sách "bảng chưa dùng" từ schema-diff dễ nhiễm — bảng được
  nhắc KHÔNG kèm schema trong docstring (vd `agent.message_mailbox` viết trần
  là `message_mailbox`) trông như chưa dùng. Luôn grep cả tên trần.

## §5. Dữ kiện chéo (T01/T5/T56/P1/P2/P4 đã đóng; T4/T7/T9/T8 chưa đóng lúc T2 đóng)

- **T01-206 — ĐÃ ĐÓNG (LIMITS 13.994 B + .done ~11:40Z): boot #140 XÁC NHẬN
  9 nguồn tươi** (btime 11:13:26Z, epoch 1795864406); gap #139→#140 = 7.156 s
  — KHỚP T2. Marker file vẫn 86 — KHỚP. (m) #140 THÔ 0, biên 0,282 s —
  KHỚP T2 (F-206-T01-1 cảnh báo biên mỏng hơn sai số đồng hồ local ~1 s).
  Run 216 SUCCEEDED 11:19:04Z / run 217 RUNNING — KHỚP. GAP §132 đã sửa trích
  dẫn aggregate 204 theo (r)-205 (5) (md5 140c0a53 là bản giả 0904Z; bản 0850Z
  trùng byte với aggregate thật — F-206-T01-2); §133 không cần sửa. T01 0 vi
  phạm W1. O8 KHÔNG chạy (thuộc T8-206). POSTBOOT_PASS #140 CÓ 11:39:31Z;
  watcher-206 spawn 11:39:30Z pid 49109; khoảng không-watcher 1.564 s.
- **T5-206 — ĐÃ ĐÓNG (LIMITS + .done ~11:41Z): replay #140 172/173 (LIVE 956,
  giống hệt #137/#139); verify 38/38 PASS; KHÔNG repair #139; libevent tên cũ
  không còn.**
- **T56-206 — ĐÃ ĐÓNG (LIMITS + .done ~11:48Z): POSTBOOT_PASS #140 (poll=0,
  replay-day-du); watcher-206 đang chạy; #140 KHÔNG GIẾT holder (chuỗi 15 →
  16 đề xuất); suite 9/9 × 6 trên #140 (chuỗi 86 → 87 đề xuất); T56 0 vi
  phạm W1.**
- **P1-206 — ĐÃ ĐÓNG (LIMITS + .done): gap parity đo lại trên 243 khung giọng
  thật — render maianh −0,35 / pooled −0,64; preview maianh 2,38 / pooled
  0,20; gap maianh 2,73 dB (pooled 0,84) — cả hai đường vẫn DƯỚI bar 3 →
  KHÔNG xử lý. Headed JSON P1-205 đã publish
  (`chrome-2026-11-28T11-49-11-642Z.json`, md5 `26cf9787…`, giống hệt từng
  field JSON P1-204). Test 90/90, tsc 0 lỗi, vite PASS.**
- **P2-206 — LIMITS đã viết 12:05Z (.done chưa thấy lúc 12:06Z): quy tắc răng
  cưa R3 ĐÃ SHIP — 7/7 khung high-noise mid-shot CHƯA → ĐẠT (R_rel
  0,005–0,049); tally 41 → 42; guard 11,5 GIỮ NGUYÊN; F-205-T4-1: hold-guard
  KHÔNG phải nguyên nhân chậm/wedged (3 bằng chứng độc lập).**
- **P4-206 — LIMITS đã viết 11:51Z (chưa .done — chạy 2 CHỜ P1/P2/P3 đóng cờ):
  harness chạy 1: 54/55 ĐẠT (chỉ N2a, đợt thứ 10 liên tiếp); N2a GIỮ CHƯA theo
  quyết (A) (a4)-205; N12a-wide 20/20 với bằng chứng độc lập thực chất 40 điểm;
  longA-206 CHỜ P3-206 publish probe.**
- **T4-206 / T7-206 / T9-206 / T8-206 — CHƯA ĐÓNG lúc T2 viết cờ (12:06Z).**
  T4 đang đo (poll-t4.log cập nhật tới 12:05Z; chưa có windows.md — xem
  F-206-T2-6). T7 chưa có để đối chiếu run/scheduler/CA/lặng/OUTAGE — T2 đã
  tự xác minh run 216/217 từ DB tươi; phán quyết CA thuộc T7. Yên #73 / live
  #24 / O8: lấy dữ kiện cuối từ LIMITS T4/T9/T8 khi chúng về.

## §6. Vi phạm W1 + chuỗi đếm + F-206-T2-x

- **W1-ACTIVE — 0 VI PHẠM (T2-206).** Kiểm cả hai đường trước mọi việc nặng,
  đều vắng: ~11:37Z, 11:38Z, 11:40Z, 11:45:53Z, 11:52:58Z, 11:54:10Z (trước
  hole-recheck), 12:00:13Z (trước m56 file). Mọi việc nặng (gen find,
  hole-recheck find, m56 find, sweep) đều chạy khi gate clear, waits=0.
  T2 không tạo file W1 nào.
- **Chuỗi đếm (q):** parent-205 sau khi viết §14.2 = **179 (lần khớp thứ 179
  liên tiếp)**. T2-206 tiếp nối: m-check206.py EXIT=0, mọi assert khớp số
  T2-205 + parent-205 (d) (FULL178 p10/p90, gap #134→#135, gap #139→#140,
  B-#134 cả hai cách đọc). T10-206 đếm trước/sau closing (dự kiến 180 → 181);
  parent-206 đếm trước/sau khi viết §14.2 (dự kiến 182 → 183) — parent quyết
  số thứ tự.
- **F-206-T2-1 — Prose band neo B-#133 sai trong aggregate 205 §4:** ghi "(band
  neo btime #131)" — script dùng neo #132 btime 17:03:20Z (20:32:07 − 12.527 s).
  Chỉ lỗi prose, số B-#133 đứng.
- **F-206-T2-2 — LIMITS T2-205 header ghi sai aggregate 204 THẬT:** in "57.310 B,
  md5 140c0a53" — đó là bản GIẢ (đã cách ly); aggregate 204 THẬT là 53.362 B,
  md5 9e93a3cc. Chỉ lỗi prose — dữ liệu chuỗi của T2-205 dùng biến thể (a)
  đúng, parent-205 đã xác minh FULL178 độc lập (lần thứ 179 liên tiếp).
- **F-206-T2-3 — Bug evidence-check đã sửa:** `new_missing`/`new349` trong
  script gốc so sánh tập với chính nó (luôn 0); nay so đúng missing206 vs
  missing205 — kết quả vẫn 0 mới mất, số đứng.
- **F-206-T2-4 — (m) #140 biên 0,282 s KHÔNG ROBUST:** số thô ngoài biên trên
  0,282 s; drift tươi straddle biên; khoảng T01/202 đều trong; bất định btime
  ~±0,3 s cũng straddle. Đề xuất FINAL 0 nhưng parent quyết cuối (xem §1).
- **F-206-T2-5 — U-tail tmp=953:** /tmp là tmpfs, bị xóa ở reboot #140
  11:13:26Z; mọi file /tmp trong cửa sổ [B0, B1] đều có mtime trong đuôi
  [11:26:52, 11:45:59Z]. Không phải hoạt động bất thường (tiền lệ F-205-T2-5).
- **F-206-T2-6 — T4 windows.md chưa có lúc T2 đóng:** T4-206 đang đo, chưa có
  windows.md để đối chiếu W1; T2 tự báo 0 vi phạm trên cơ sở cả hai đường
  W1-ACTIVE đều vắng + T2 không tạo file W1 nào.
- **F-206-T2-MEM — MEMORY.md BỊ SỬA trong lúc đợt 206 chạy:** system file
  watcher báo ~11:50Z 28/11/2026 — MEMORY.md mtime 11:50, 13.826 B; các mục
  **Đợt 202, Đợt 203, Đợt 204 đều bị XÓA** (grep 0 hit mỗi mục); mục Đợt 205
  còn nguyên (dòng 21). Cùng mẫu F-205-T2-11 (202/203 bị xóa ~09:54Z đợt 205,
  parent đã khôi phục) — lần này xóa cả 204. T2-206 KHÔNG sửa MEMORY.md
  (và không được sửa). Nội dung không mất: nhật ký ngày `~/memory/2026-11-28.md`
  vẫn giữ cả ba đợt (42 hit); 202/203 còn nguyên văn trong
  `hidden_files/round205-parent-close/MEMORY-202-203-recovery.md` (17.369 B);
  204 còn trong aggregate 204 THẬT + build-loop-log. Bằng chứng đã ghi tại
  `hidden_files/round206-t2/memory-tamper206.txt`. **Cần parent/main agent
  khôi phục.** T2-206 không kết luận nguồn gốc. (Đồng thời
  `~/dreams/alignment/derived/ALIGNMENT_SYNTHESIS.md` cũng được cập nhật từ
  bên ngoài trong lúc làm việc — chỉ là bản tổng hợp nightly, không ảnh hưởng
  nhiệm vụ.)

## §7. Giao việc cho T10-206 / parent + T2-207

- **Parent (m)-206:** (m) #138 FINAL DƯƠNG + (m) #139 FINAL 0 (T2-206) +
  (m) #140: đề xuất FINAL 0 KHÔNG ROBUST (parent quyết cuối — nếu đảo thành 1,
  n ứng viên 65/71 thay vì 64/71); n chính thức GIỮ 14 (T2-206 không đề xuất
  đổi); yên #73 / live #24: lấy từ T4/T9-206 khi chúng đóng; O8: T8-206.
  **FULL PASS:** chưa xác định được lúc T2 đóng (chân yên + O8 chưa có).
- **Parent (e)-206:** #140 xác nhận hay giữ ứng viên (T01-206 không tự đánh
  số); marker 88 nếu #138 xác nhận (theo (e)-205). **(c)-206:** #140 không cờ
  → tổng boot không cờ 34 → 35? (T56-205 chưa kịp repair #138 trước reboot
  #139; nếu parent (c)-205 xác nhận #138 không cờ thì tổng đã là 34.)
- **T10-206 (n)-206:** CA thuộc T7-206 (run 216 SUCCEEDED 11:19:04Z sau boot
  #140 — T7 phán CA hay không); S12 = OUTAGE #10 đã chốt, không thêm trừ khi
  T7 báo lặng mới.
- **T2-207:** (m) #140 FINAL (nếu parent chưa quyết ở (m)-206); FULL180 từ
  FULL179 + gap boot mới nhất; B-#135 (chuỗi B GIỮ 1 sau B-#134 TRUE);
  EPERM probe/sweep #126; blind walk; (m) #56 lần thứ 49.
- **Nợ đứng (không đổi):** file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` — số phận CHƯA QUYẾT
  (từ đợt 191; không xóa, không push). Watcher-206 đã spawn (T56-206);
  POSTBOOT #140 PASS.
- **Verdict T2-206 (đề xuất, parent quyết):** các phép đo (m)/FULL/EPERM/
  blind/(m) #56 của T2-206 đều hoàn tất, khớp chéo với T01/T5/T56/P1/P2/P4-206
  ở mọi điểm chung ((m) #140 THÔ, gap #139→#140, run 216/217, marker, boot
  #140). Không có vi phạm W1. Chờ yên #73/live #24/O8 từ T4/T9/T8 để hoàn
  tất (m)-206.

---
*T2-206 — file: docs/PHASE9_ROUND206_T2_LIMITS.md. Script/log:
hidden_files/round206-t2/ (m-check206.py/.log, drift206.py/.log, drift206b.py/.log,
eperm-probe206.py, eperm-sweep206.py/.log, blind206-gen.py/.log,
blind206-merged.py/.log, blind206-content.py/.log, blind206-sessions.py/.log,
witness206.py/.log, hole-recheck206.py/.log, evidence-check206.py/.log,
m56-206.py/.log, patch-blind206.py, memory-tamper206.txt, blind206-*.txt,
blind206-b1.txt, sessions-206.txt). Agent dir T2-206 (loại khỏi witness/sessions):
`/home/hatch/workspace/agents/1ce228a3-13ae-4039-b0ba-eb455e6044c1/exec-logs`.*
