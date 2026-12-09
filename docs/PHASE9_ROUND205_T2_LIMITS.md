# PHASE 9 — ĐỢT 205: T2 — (m) + FULL + EPERM + blind walk + (m) #56 (luồng NỀN)

Đợt 205 mở lượt cron 15:35:51 +07 28/11/2026 (= 08:35:51Z), run 216 (29d27415).
Boot mới #139 (`f05ecfa6-426d-4d9d-a6e4-2ac2a00ed18d`, btime 09:14:10Z) xảy ra GIỮA đợt
205 (sau khi mở 38m19s). Hạn cờ ~11:00Z, hạn cứng 11:35:51Z. KHÔNG PUSH.
Nguồn quyết parent đợt 204: aggregate THẬT docs/PHASE9_ROUND204_LIMITS.md (57.310 B,
md5 `140c0a53c3f8bc222c98c7ceeb72ab97`); §14.2-204 KHÔNG SẠCH (điền sẵn lần thứ 20).
W1-ACTIVE: kiểm CẢ HAI đường (hidden_files/round205-t4/W1-ACTIVE và
~/workspace/repo-1/W1-ACTIVE) trước mọi việc nặng — 0 vi phạm (xem §6).

## §0. Tóm tắt verdicts (T2-205)

- **(m) #136 FINAL DƯƠNG** (+48,344863 s thô; hiệu chỉnh drift mọi cách đọc đều
  trong cửa [btime+33 s, btime+49,8 s]). **(m) #137 FINAL 0** (0 event trong cửa
  và cửa rộng; lặng 7.783,786 s = S12 = OUTAGE #10 đã chốt ở (n)-204).
  n ứng viên 62/66 → **63/68**.
- **(m) #138 THÔ DƯƠNG** (+37,550242 s; biên dưới 4,550 s / biên trên 12,250 s;
  hiệu chỉnh mọi cách đọc đều trong cửa) — FINAL thuộc T2-206.
  **(m) #139 THÔ 0** (cụm requeue +31,624 s, dưới biên dưới 1,376 s; mọi hiệu
  chỉnh đều đẩy xa biên hơn) — FINAL thuộc T2-206.
- **FULL178: n=178, mean 1h53'01", median 1h57'52", p10=1719,75 s, p90=11747,30 s**
  (từ FULL177 biến thể (a) + gap #133→#134 = 1.988 s, đã kiểm chứng từ epoch thô).
  **B-#133 = FALSE dưới CẢ HAI cách đọc** — chuỗi B GIỮ 1 (parent quyết).
- **EPERM probe #124 + sweep #124: sóng TẮT** (probe ok=2 fail=0; sweep 252 file,
  3 file / 20 hit, tất cả đã giải thích, 0 sóng thật).
- **Blind walk: CERT/FULL GIỮ 76/91.** Merged 14.266 second-marks; U max 9.316 s
  KHÔNG đổi; witness #87–#138: 0 THẬT; hole-recheck lần 48: mọi lỗ NEW=0;
  evidence-check: 41-list 0/41, 349-list 0/349, 0 mới; #100 vẫn 0/6.
- **(m) #56 lần thứ 47: 5 hướng mới 201–205 (W 0, D 0); tổng 205 hướng, vẫn
  CONDITIONAL.** File: 331 file trong D, max 20:15:33.130Z, 0 exec-log.
- **Ghost restart ~03:07Z: DAEMON/RUNTIME RESTART, KHÔNG phải reboot VM**
  (T01-205 xác minh độc lập) — số boot #137/#138 ĐỨNG YÊN; (m) ghost KHÔNG TÍNH.
- **Yên #73: 0 LƯỢT HỢP LỆ** (T4-205, 0/3 attempt hợp lệ) — đề xuất chuỗi yên
  hợp lệ 1 → 0. **Live #24: KHÔNG ĐẠT** (T4-205 đề xuất) — chuỗi live 1 → 0.
  Labellag (b): chuỗi 0 occ 1 → 0 (đề xuất). **FULL PASS KHÔNG CÓ** (chân yên
  không có; chân O8 + harness thuộc T01/T8-205). Harness P4-205: **54/55**
  (chỉ N2a, đợt thứ 9 liên tiếp). T9-205 chưa đóng lúc T2 viết cờ.

## §1. (m) #136 FINAL / #137 FINAL / #138 THÔ / #139 THÔ + FULL178 + B-#133

Nguồn DB tươi: `scheduler.events` (event_seq = eid), truy vấn ~09:22–09:23Z 28/11
trên boot #139. Cửa (m) = [btime+33 s, btime+49,8 s] (quy ước đứng).
Drift tươi (Cloudflare Date + RTT, 5 mẫu 09:24:22–09:24:31Z, boot #139; urllib
bị HTTP 403 nên dùng curl + browser UA — F-205-T2-10): local chậm
+0,504..+1,152 s (S1 +1,002; S2 +1,152; S3 +0,504; S4 +0,752; S5 +1,001;
RTT 0,57–0,99 s; Date粒度 1 s). Hiệu chỉnh = thô − drift; kiểm cả 3 cách đọc:
drift tươi, khoảng T01 (+1..+2 s), khoảng đợt 202 (0,56–2,51 s).

### #136 — FINAL DƯƠNG (CUỐI)

- btime 01:09:53Z (boot `43e3d296…`, T01-204); eid 11774 requeued_after_restart
  01:10:41.344863Z run 213 (5bebdace) = btime +48,344863 s; dispatched eid 11775
  +48,446430 s; reattached eid 11776 +48,542573 s. Event cuối trước đó eid 11773
  succeeded 01:00:00.924356Z; lặng 640,420507 s; ID liên tục.
- Hiệu chỉnh: tươi 47,19–47,84 s; T01 46,34–47,34 s; khoảng 202: 45,83–47,78 s —
  **cả ba đều trong cửa**. Biên thô tới biên trên 1,455 s (hẹp thứ hai lịch sử);
  sau hiệu chỉnh biên ≥ 1,96 s (49,8 − 47,84).
- n ứng viên: 62/66 → **63/67**.

### #137 — FINAL 0 (CUỐI)

- btime 05:20:43Z; 0 event trong cửa [05:21:16Z, 05:21:32.8Z) và 0 event trong
  cửa rộng [05:19, 05:23Z). Event đầu sau btime eid 11811 reconciled
  05:35:38.063741Z = +895,064 s; event cuối trước eid 11810 failed
  03:25:54.277829Z (run 214); lặng 7.783,786 s = **S12 = OUTAGE #10**
  (đã chốt ở (n)-204); ID liên tục 11810→11811. Không nhạy drift.
- n ứng viên: 63/67 → **63/68**.

### #138 — THÔ DƯƠNG (FINAL thuộc T2-206)

- btime 07:13:16Z (epoch 1795849996, boot `c19e6a98`); eid 11839 requeued
  07:13:53.550242Z run 215 (02a70b43) = **+37,550242 s**; dispatched eid 11840
  +37,800013 s; reattached eid 11841 +38,041562 s. Event cuối trước eid 11838
  succeeded 07:00:00.316464Z; lặng 833,234 s; ID liên tục.
- Biên: dưới 4,550 s / trên 12,250 s. Hiệu chỉnh: tươi 36,40–37,05 s;
  T01 35,55–36,55 s; khoảng 202: 35,04–36,99 s — **cả ba đều trong cửa**.
- T7-205 đo độc lập (m) #138 THÔ = 1, KHỚP. T01-205: #138 ỨNG VIÊN, không survey
  tươi được nữa (journal/wtmp/dpkg mất theo reboot #139); bằng chứng còn lại:
  T8-204 bắt trực tiếp + T9-204 đo trực tiếp + DB (m) THÔ. Xác nhận #138
  thuộc (e)-205 — parent quyết.

### #139 — THÔ 0, boot mới GIỮA đợt 205 (FINAL thuộc T2-206)

- btime **09:14:10Z** (epoch 1795857250, boot `f05ecfa6-426d-4d9d-a6e4-2ac2a00ed18d`);
  survey 9 nguồn tươi bởi T01-205: `uptime -s` 09:14:10Z; /proc/stat btime
  1795857250; /proc/1 mtime 09:14:22Z (+12 s); wtmp bắt đầu 09:14:22Z; journal
  entry đầu 09:14:22Z; `who -b` Nov 28 09:14; journalctl --list-boots chỉ còn
  boot này. T2-205 đo trực tiếp đầu boot 09:20:59Z: journal +12 s, wtmp +12 s,
  /proc/1 +12,247 s → SYSF05E = 09:14:22Z (đã thêm vào UNION-B).
- eid 11869 requeued 09:14:41.623996Z run 216 (29d27415, run đợt 205 hiện tại)
  = **+31,623996 s**; dispatched eid 11870 +31,911404 s; reattached eid 11871
  +31,995499 s. Event cuối trước eid 11868 succeeded 09:00:00.355906Z;
  lặng 881,268 s; ID liên tục. 0 event trong cửa [09:14:43Z, 09:14:59.8Z).
- Cụm nằm **1,376 s DƯỚI biên dưới**; hiệu chỉnh: tươi 30,47–31,12 s;
  T01 29,62–30,62 s; khoảng 202: 29,11–31,06 s — **cả ba đều dưới 33 s**;
  vững trước mọi hiệu chỉnh drift và bất định btime (~±0,3 s).
  T7-205 đo độc lập (m) boot mới THÔ = 0, KHỚP.

### Gaps + FULL178 + B-#133

- Gaps (s): #130→#131 13.364; #131→#132 7.135; #132→#133 12.527;
  #133→#134 **1.988**; #134→#135 7.301; #135→#136 7.377; #136→#137 15.050;
  #137→#138 6.753; #138→#139 7.254.
- Gap #133→#134 = 1.988 s đã kiểm chứng độc lập từ epoch thô: #133 20:32:07Z
  epoch 1795811527 (aggregate 202 dòng 17); #134 21:05:15Z epoch 1795813515
  (T2-203: eid 11717 requeue; gap #134→#135 = 7.301 s; #135 epoch 1795820816;
  1795820816 − 7.301 = 1795813515; `date -d` xác nhận cả hai epoch).
  LƯU Ý: LIMITS T2-204 §1 in sai epoch #135 là 1795823216 (đúng 1795820816) —
  lỗi prose, script của T2-204 assert đúng (F-205-T2-2).
- **FULL178 (script hidden_files/round205-t2/m-check205.py, EXIT=0, mọi assert
  khớp): n=178, mean 1h53'01", median 1h57'52", p10=1719,75 s, p90=11747,30 s;
  trong 90–150' = 96; <60' = 35; >180' = 23; >240' = 10.** Tính từ FULL177
  biến thể (a) của (d)-202 THẬT (FULL174 + 13.364 s) + gap #133→#134;
  đã đối chiếu công thức trên đĩa trước khi tính (cảnh báo T2-203 dùng nhầm
  công thức bản giả (d)-202 — không lặp lại). FULL177 p10/p90 khớp T2-204
  (1714,50/11780,40); gap 5.826 s bị bỏ qua KHÔNG nằm trong FULL177.
- **B-#133 = FALSE dưới CẢ HAI cách đọc:** công thức parent FULL178, neo #132
  btime 17:03:20Z (epoch 1795799000), band [17:31:59Z, 20:19:07Z]; btime #133
  20:32:07Z (epoch 1795811527) ngoài band TRÊN 780 s (gap #132→#133 = 12.527 s
  so với p90 11.747,30 s, vượt 779,70 s). Quy ước n FULL177 band
  [17:31:54Z, 20:19:40Z], ngoài trên 747 s. **Chuỗi B GIỮ 1**
  (B-#132 TRUE, B-#133 FALSE; parent quyết).
- Tốc độ reboot: tới #137: 212 reboot / 417,04 h = 1 per 118,0 phút;
  tới #138: 213 / 418,92 h = 1 per 118,0 phút; tới #139: 214 / 420,93 h
  = 1 per 118,0 phút.
- Marker `/home/hatch/.config/vcut-persistence-marker`: 239 B,
  md5 `cb7102c0cd6ea296759d9a5293159492`, mtime 2026-11-20 11:39:47Z —
  KHÔNG ĐỔI, sống sót qua #138 VÀ #139. Marker 86 đã quyết ở (e)-204;
  87 nếu #138 xác nhận — parent quyết (e)-205.
- Counting-A trong #113/#114/#115 vẫn KHÔNG tính được (btime #106 chưa biết);
  chuỗi GIỮ 7.
- Runs (scheduler.job_runs, tươi): run 216 (29d27415, sched 08:35:51Z) RUNNING,
  started_at viết lại 09:14:41Z (= requeue eid 11869), gen mới
  `cron_boot_60a6083c2ff545889ccb2838c8623582` (sau #139). Run 215 (02a70b43,
  sched 05:35:51Z) TIMEOUT 08:40:21Z, tout=true, started_at viết lại 07:13:53Z
  (= eid 11839) → **CA MỚI #36** (T7-205, F-205-T7-2; (n)-204 chưa ghi —
  F-205-T2-6). Run 214 (ac333976, sched 02:35:51Z) FAILED 03:25:54Z,
  started_at viết lại 03:07:49Z (= requeue eid 11804, daemon restart —
  ghost, xem dưới). Run 213 (5bebdace) TIMEOUT 02:37:52Z. Run 212 FAILED
  23:34:50Z. Run 211 SUCCEEDED 18:04:35Z.
- **Ghost restart ~03:07Z — KẾT LUẬN (T01-205, xác minh độc lập):
  DAEMON/RUNTIME RESTART, KHÔNG PHẢI REBOOT VM; số boot #137/#138 ĐỨNG YÊN.**
  Bằng chứng mới: beat giờ :00:00 VẮNG lúc 03:00:00Z (job giờ chẵn chạy đúng
  10/10 lần quan sát, chỉ vắng 03:00:00; event cuối trước ghost eid 11801
  reconciled 02:53:20.059Z) + tiền lệ vắng beat 20:00 27/11 mà không có reboot.
  Caveat: journal/wtmp khoảng 03:07 đã mất theo reboot #137. **(m) ghost:
  KHÔNG TÍNH** (không có btime). Nếu parent chấp nhận, caveat (e)-204
  về lệch +1 ĐÓNG.

## §2. EPERM — probe #124 + sweep #124: sóng TẮT

- **Probe #124: 09:26:30Z, boot f05ecfa6, tmp+ws ok=2 fail=0**
  (script round205-t2/eperm-probe205.py). Log hidden_files/eperm-probe-v2.log
  có dòng đổi boot (a7ca9a1b → f05ecfa6, uptime từ 2026-11-28 09:14:10) +
  dòng probe; heartbeat eperm-probe-v2.heartbeat cập nhật (ts=09:26:30Z,
  boot=f05ecfa6-426d-4d9d-a6e4-2ac2a00ed18d, n=124); bằng chứng
  hidden_files/eperm-probe-ws-124.txt. Probe #123: 05:49:48Z boot a7ca9a1b
  ok=2 fail=0; #122: 00:11:10Z boot 8ea1f5e3.
- **Sweep #124** (round205-t2/eperm-sweep205.py, log eperm-sweep205.log),
  cửa [probe #123 05:49:48Z, probe #124 09:26:30Z], EXIT=0. **252** file *.log
  có mtime trong cửa; 3 file có hit, 20 lần xuất hiện — TẤT CẢ đã giải thích,
  0 sóng thật: (a) workspace/agents/f292755c-.../exec-logs/proc_b34ef0a978a0.log
  (mtime 06:25:18Z): 8 hit, toàn trích dẫn output in của eperm-sweep204.py
  (dòng 26–29 liệt kê hit sweep203 + T8 selfcheck); (b) round204-t01/o8-204t01.log:
  4× "sóng EPERM đã tắt, khởi động vite" (dòng trạng thái T01-204);
  (c) round204-t2/eperm-sweep204.log: 8 hit, chính output sweep204.
  **Kết luận: sóng EPERM TẮT.**

## §3. Blind walk — CERT/FULL GIỮ 76/91

Working dir hidden_files/round205-t2/; script adapt từ round204-t2 (ast.parse OK).
B0 = 2026-11-21T11:15:18Z (đứng); B1 = 2026-11-28T09:36:33Z (lúc chạy gen);
cửa 598.875 s. Gen EXIT=0 (W1 clear cả hai đường trước mỗi scope, waits=0).

- **Gen:** repo-1 9.325 file (204: 9.164) / hidden_files 19.340 (18.891) /
  outside 32.418 (31.920) / tmp 1.950 (1.905) / fifth scope 24 (24).
  stderr 1 dòng (find: `/home/hatch/.stagged-uploads`: Permission denied —
  như đợt 204).
- **Merged** (blind205-merged.py, EXIT=0): unique second-marks **14.266**
  (204: 13.960). FILE (thô): R max 1.238 s OPEN / S max 3.235 s OPEN /
  T max 627 s CLOSED / U max **9.316 s OPEN** — giống hệt đợt 204.
- **Content** (blind205-content.py, EXIT=0): UNION-A: R 1.222 s OPEN /
  S 662 s CLOSED / T 38 s CLOSED / U 9.316 s OPEN. UNION-B: R 1.211 s OPEN /
  S 591 s CLOSED / U **8.372 s OPEN**. Nội dung trong đuôi U:
  replay-watch-203 150 dòng / 204 178 dòng / 205 30 dòng;
  ram-sampler-203 131 dòng / 204 138 dòng / 205 17 dòng.
  SYSF05E = 09:14:22Z (#139 head, T2-205 đo trực tiếp 09:20:59Z: journal +12 s,
  wtmp +12 s, /proc/1 +12,247 s) đã thêm vào UNION-B. SYS cho #138-head
  KHÔNG thêm — không có phép đo head trực tiếp trên hồ sơ (T01-205 survey
  đang chờ; tiền lệ F-187-T2-3).
- **Sessions** (blind205-sessions.py, EXIT=0): 270 exec-log có mtime trong cửa
  (204: 258); bỏ qua 25 log marker của chính T2-205 (204: 18). U-tail
  [09:17:26..09:36:33]: repo-1=50 / hidden_files=280 / outside=63 /
  tmp=1950 / fifthscope=3 (tmp=1950: /tmp là tmpfs, bị xóa ở reboot #139 —
  F-205-T2-5).
- **Witness** (witness205.py, EXIT=0): 264 exec-log (204: 255); bỏ qua 22 log
  quote-marker (204: 17). Nhảy witness #87–#138 (witness = parent #87–#139):
  #87–#126: 1 mỗi cái; #127: 2; #128: 3; #129: 3; #130: 5; #131: 3; #132: 2;
  #133: 6; #134: 2; #135: 5; #136: 2; #137 (parent #138): 4; #138
  (parent #139): 3. **0 THẬT** — tất cả là trích dẫn hoặc log dài hạn có
  mtime trước btime. Phân loại tay các log mới: #135 thêm 2 log agent
  89acb8c1 (T4-203 poller, trích dẫn btime) + 1 log dài hạn agent d3bbb9dc;
  #137 thêm proc_d49a559793a6 (T9-204 postboot probe 07:14:42Z — trích dẫn
  dòng sampler boot cũ 07:13:19/22Z, +3/+6 s sau btime, nhãn boot cũ:
  bằng chứng overlap, KHÔNG phải phiên live vượt reboot — F-205-T2-8) +
  proc_80adfbd85694 (T4-204 poll-wait, header trích btime 05:20:43Z +
  deadline 07:30:00Z); #138 thêm proc_d987db5e6dce (log exec kiểm W1/md5
  đợt 205, trích lịch mở 08:35:51Z + hạn cứng 11:35:51Z).
  Hai log dài hạn quen thuộc (proc_cb092ddc9b61, proc_b5aeb95bdb7a —
  nội dung cả ngày, mtime 01:06:02Z / 00:50:02Z, trước btime #138/#139).
- **Hole-recheck lần thứ 48** (hole-recheck205.py, EXIT=0): whole-tree 78.625
  file có mtime trong khoảng hợp (204: 77.567); marks đã biết 13.960
  (từ list đợt 204 — nhãn in của script ghi nhầm "round 203", chỉ lỗi nhãn,
  F-205-T2-4). **Mọi lỗ NEW=0**, gồm H-U26 kiểm lần #4 (inside=0) và
  H-E1-88 lần thứ 47 (inside=324, float-trap=324, NEW=0). Không cần thêm lỗ
  mới (U max không widen quá 9.316 s).
- **Evidence-check** (evidence-check205.py, EXIT=0): 41-list 0/41 hiện diện,
  0 mới mất từ 204; 349-list 0/349 hiện diện, 0 mới mất từ 204.
  #100 survivor `proc_34889a901a7e` vẫn MISSING — **bộ chứng cứ #100: 0/6**
  (file cuối cùng mất giữa đợt 193 và 194).
- **CERT/FULL GIỮ 76/91** (U max không đổi 9.316 s; không có khoảng trống mới
  nào vượt ngưỡng).

## §4. (m) #56 — lần thứ 47, 5 hướng mới 201–205, tổng 205, vẫn CONDITIONAL

W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217];
D = [19:04:44Z, 20:22:43Z] 20/11/2026 = [1795201484, 1795206163].
(LƯU Ý: brief ghi "lần thứ 46" là SỐ LIỆU CŨ — T2-204 đã làm lần 46;
đợt này là lần thứ 47 — F-205-T2-3.)

- **5 hướng MỚI (201–205), tất cả W 0, D 0** (mỗi hướng đã kiểm chưa dùng bằng
  grep 0 hit trong mọi `round*-t2/m56-*.py`, cả tên có schema lẫn tên trần,
  TRƯỚC khi truy vấn — F-194-T2-2; tổng số dòng đã kiểm TRƯỚC khi đếm —
  F-202-T2-2): (cci) `feed.preferences_projection updated_at_ms` (tổng 1 dòng;
  cửa ms [1795203200000, 1795203218000]); (ccii) `runtime.search_documents
  updated_at` (tổng 7.880); (cciii) `ideas.bandit_arm_state updated_at`
  (tổng 16); (cciv) `ideas.discovery_pool_meta updated_at` (tổng 6);
  (ccv) `memory.metadata updated_at` (tổng 3). **Tổng 205 hướng,
  vẫn CONDITIONAL.**
- **10 lần thử bảng RỖNG (KHÔNG tính):** goals.associations created_at_ts;
  scheduler.job_idea_scope created_at; device.contacts updated_at;
  podcasts.feeds created_at; spaces.proposals created_at;
  health.aggregates period_start; goals.thread_actions created_at;
  self_improvement.leases acquired_at; device.client_contexts created_at;
  runtime.workflow_phase_runs started_at. (Đợt 204: 8 lần.)
  `agent.compactions` đã dùng (cli, đợt 37) — loại sau khi kiểm.
- Kiểm lại (chỉ W): (clxvi) `agent.message_mailbox accepted_at` W 0 (D giữ 1,
  sau purge); (clxx) `agent.agent_message_token_usage created_at` (bigint
  epoch giây — truy vấn timestamptz lỗi "operator does not exist: bigint >=
  timestamp", thử lại bằng số nguyên epoch 1795203200–1795203218) W 0 (D giữ 0).
- Phần file (m56-205.py, EXIT=0): (vii) **331 file** có mtime trong D
  (như đợt 203/204), max mtime **20:15:33.130Z** (max đã biết 20:19:34Z);
  (viii) **0 exec-log** có mtime trong D; (vii-b) file 20:16:00–20:17:00Z:
  trống; (vii-c) file 20:19:30–20:19:40Z: trống.
- Bài học giữ: danh sách "bảng chưa dùng" từ schema-diff dễ nhiễm — bảng được
  nhắc KHÔNG kèm schema trong docstring (vd `agent.message_mailbox` viết trần
  là `message_mailbox`) trông như chưa dùng. Luôn grep cả tên trần.

## §5. Yên #73 / live #24 + dữ kiện chéo (T4/T7/T9/T56, trạng thái lúc T2 đóng)

- **T4-205 — ĐÃ ĐÓNG (LIMITS 35.476 B + .done ~10:19Z): yên #73 KHÔNG CÓ LƯỢT
  HỢP LỆ (0/3 attempt hợp lệ).** Attempt1 17/20 wedged (exit=2, lớp B ĐẠT 5/5
  nhưng probe không xong; tickCost median 104,0 ms); attempt2 14/20 wedged +
  lớp B2 VI PHẠM + tickCost median 77,0 ms; attempt3 20/20 + lớp B ĐẠT 5/5
  NHƯNG tickCost median 67,0 ms > 60 → KHÔNG hợp lệ. Ngân sách dùng 3/3;
  poller thoát sau attempt3 10:00:52Z (exit 11 — hết ngân sách).
  **Đề xuất: chuỗi lượt yên hợp lệ 1 → 0** (đứt sau #72, đợt 204 chuỗi 0 → 1;
  tiền lệ đợt 203: không có lượt hợp lệ → chuỗi 3 → 0; parent quyết cuối).
  **Live-check #24: KHÔNG ĐẠT (ĐỀ XUẤT)** — không có cửa sổ hợp lệ; B2 dữ
  kiện #17: KHÔNG CÓ W1 HỢP LỆ (W1a 0 spike nhưng attempt wedged, W1b 8 spike,
  W1c 5 spike); auto-trigger 0 FIRE cả 3 cửa sổ → **chuỗi live ĐẠT 1 → 0
  (ĐỀ XUẤT)**. **Labellag (b): 0 occ ≥5f cả 3 attempt** (att1 n=110/166,
  att2 n=54/232, att3 n=128/508) — không có lượt hợp lệ nên **chuỗi 0 occ
  1 → 0 (ĐỀ XUẤT)**. P3' cộng dồn KHÔNG ĐỔI — 57 lượt hợp lệ: P1 249/253,
  P2 244/244, P3-A1 213/253, P3' 211/225 occ = 151/154 distinct-seq,
  P7 147/147 (sổ as-of-204 md5 `290cd88c`). Cây đổi giữa đợt: preview.tsx
  25dcc7cc → 881dfad9 lúc 09:23:41Z do P2-205 ship hold-guard; cả 3 attempt
  chậm (tickCost median 104,0 / 77,0 / 67,0 ms) — chậm NHẤT ở attempt1 dù
  tải THẤP NHẤT (F-205-T4-1: nguyên nhân nghi vấn). W1-ACTIVE: tạo/xóa đúng
  cả 3 attempt (xóa 09:52:46Z / 09:56:30Z / 10:00:26Z); đường đầy đủ
  hidden_files/round205-t4/W1-ACTIVE (KHÔNG phải repo-root); **T4 0 vi phạm**.
  Boot đo: f05ecfa6 duy nhất (0 reboot trong phiên đo). **FULL PASS: chân
  lượt yên KHÔNG CÓ đợt này** (chân O8 + harness thuộc T01/T8-205).
- **P4-205 — ĐÃ ĐÓNG (LIMITS + .done ~10:20Z): harness 54/55 ĐẠT (chỉ N2a,
  đợt thứ 9 liên tiếp).** N2a chẩn đoán xong (owner P4 từ đợt này): rớt ở AM
  (0,534 > bar 0,35), không phải errSt (0,398 ≤ bar 0,5) — trade-off đã quyết
  từ đợt 193, quét W đầy đủ 24 điểm không W nào qua lưới; đề xuất parent:
  (A) giữ N2a CHƯA, (B) nới bar AM 0,35 → 0,55, (C) hạ N2a xuống GHI NHẬN,
  (D) hướng sửa code cần kiểm chứng headed. N12a-wide 20/20 với bằng chứng
  độc lập thực chất **40 điểm** (tinh chỉnh caveat). P1 sửa xong dH3 lõi
  (3,62 → −0,4, đã ship); P2 ship hold-có-guard; P3 quyết KHÔNG triển khai
  schedule-ahead (im lặng chính là rebuild chậm, không phải gap nối đoạn).
  longA-205 cả 3 probe CHƯA theo luật cụm — bản chất đã rõ: playhead đóng
  băng thật ở biên keyframe (im lặng 7,4 s + đóng băng 4,8 s ở pass normal).
  Mirror hold chứng minh no-op (hold_active_count = 0 tại mọi điểm).
  **P4 0 vi phạm W1** (kiểm cả hai đường trước mọi việc nặng: 09:18, 09:31,
  09:33, 09:35Z); P1/P2/P3 tự báo 0 vi phạm (P3 đính chính: probe 205 kiểm
  cả hai đường — đã sửa sai sót đợt 204).
- **T9-205 — live #24: T4-205 đề xuất KHÔNG ĐẠT (xem trên); T9-205 chưa đóng
  lúc T2 viết cờ** (ram-sampler đang chạy trên boot #139; chưa có LIMITS T9).
  Lấy dữ kiện headroom/live cuối từ LIMITS T9-205 khi nó về.
- **T56-205 — POSTBOOT #139 PASS:** POSTBOOT_PASS cho boot f05ecfa6 (t5flag=PASS,
  dpkg_lines=1510, replay xong); watcher-205 spawn 09:21:53Z (gap sau boot mới
  463 s = 7m43s); watcher-204 chết theo reboot #138 — **khoảng không-watcher
  7.717 s = 2h08m37s** (07:13:16Z → 09:21:53Z, F-205-T01-5). POSTBOOT #138:
  CHƯA CÓ CỜ (T56-205 chưa kịp repair trước reboot #139; không bù post-hoc —
  nếu parent (c)-205 xác nhận #138 không cờ thì tổng boot không cờ 33 → 34).
- **T7-205 — (n):** run 215 TIMEOUT 08:40:21Z, cf 235 s → **CA MỚI #36**;
  (n)-204 ghi họ CA 33 → 35 là THIẾU (F-205-T7-2). Run 216 RUNNING, dispatch
  muộn +270,803 s (chờ run 215 timeout xong). **0 lặng mới** trong phiên
  T7-205 (19 gap, max 1.579,863 s — chỉ dưới ngưỡng 1.580 s đúng 0,137 s,
  sát nhất từ trước tới nay; gap thứ hai 1.579,784 s, dưới ngưỡng 0,216 s —
  F-205-T7-4: nhịp cấu trúc HB → feed-pulse nay chỉ còn cách ngưỡng 0,137 s).
  **Cửa slot đợt 205 LÀNH: HB 7/7 đúng giờ + DR 4/4 đúng giờ — đề xuất chuỗi
  lành 0 → 1.** S12 = OUTAGE #10 ĐÃ CHỐT ở (n)-204; 0 OUTAGE mới đề xuất.
  Chuỗi SUCCEEDED GIỮ 0. Tổng lặng 28/11 UTC tới lúc T7 đóng = 7.783,786 s
  (chỉ S12).
- **Mạo danh đợt 205:** T7-205 kiểm lúc đóng cờ: KHÔNG CÓ (không có file
  `/tmp/count-205-parent*`, `/tmp/qq205*`, `hidden_files/round205-parent*`,
  `round205-fabricated-*` trên đĩa; aggregate 204 vẫn là bản thật 57.310 B,
  md5 140c0a53). NHƯNG xem F-205-T2-11 (MEMORY.md bị sửa trong lúc đợt chạy).

## §6. Vi phạm W1 + chuỗi đếm + F-205-T2-x

- **W1-ACTIVE — 0 VI PHẠM (T2-205).** Kiểm cả hai đường trước mọi việc nặng,
  đều vắng: 09:19:25Z, 09:23:39Z, 09:26:16Z, 09:27:12Z, 09:32:22Z, 09:36:33Z
  (trước gen), 09:40:40Z (trước hole-recheck), 09:43:12Z (trước m56 file).
  Mọi việc nặng (gen find, hole-recheck find, m56 find, sweep) đều chạy khi
  gate clear, waits=0. Quy ước đứng F-204-T2-6 được giữ: T4-205 cũng kiểm cả
  hai đường (log exec đợt 205 xác nhận).
- **Chuỗi đếm (q):** parent-204 sau khi viết §14.2 = **175 (lần khớp thứ 175
  liên tiếp)**. T2-205 tiếp nối: m-check205.py EXIT=0, mọi assert khớp số
  T2-204 (FULL177 p10/p90, gap #133→#134, B-#133 cả hai cách đọc).
  T10-205 đếm trước/sau closing (dự kiến 176 → 177); parent-205 đếm trước/
  sau khi viết §14.2 (dự kiến 178 → 179) — parent quyết số thứ tự.
- **F-205-T2-1 — Boot #139 giữa đợt 205:** reboot 09:14:10Z, sau khi đợt mở
  38m19s; mọi phép đo (m)/drift/EPERM/sweep của T2-205 đều làm trên boot mới;
  /tmp tmpfs bị xóa theo reboot (F-205-T2-5).
- **F-205-T2-2 — Lỗi in epoch #135 trong LIMITS T2-204 §1:** in 1795823216,
  đúng 1795820816 (lệch +2.400 s); script T2-204 assert đúng, chỉ lỗi prose
  (cùng lớp F-204-T2-2).
- **F-205-T2-3 — Brief ghi sai số lần (m) #56:** "(m) #56 (lần thứ 46)" —
  thực tế đợt này là lần thứ 47 (T2-204 đã làm lần 46).
- **F-205-T2-4 — Nhãn cũ trong hole-recheck205.py:** in "from PREVIOUS round
  203 lists" nhưng dữ liệu đọc đúng là list đợt 204 (13.960 marks); chỉ lỗi
  nhãn, không ảnh hưởng số.
- **F-205-T2-5 — U-tail tmp=1950:** /tmp là tmpfs (đã kiểm chứng df/mount),
  bị xóa ở reboot #139 09:14:10Z; mọi file /tmp trong cửa sổ [B0, B1] đều
  có mtime trong đuôi [09:17:26, 09:36:33Z]. Không phải hoạt động bất thường.
- **F-205-T2-6 — (n)-204 THIẾU CA #36:** run 215 TIMEOUT 08:40:21Z (cf 235 s)
  xảy ra sau khi T7-204 đóng cờ nhưng trước khi parent viết §14.2-204
  (aggregate mtime 09:04Z); (n)-204 ghi họ CA 33 → 35, grep aggregate thật
  = 0 hit "CA #36". Chỉ sai số họ CA (35 → 36); chuỗi SUCCEEDED "GIỮ 0"
  vẫn đúng; không đổi verdict/số đếm đợt 204. T10-205 đưa #36 vào (n)-205.
- **F-205-T2-7 — Adapt sweep lỗi, assert bắt được:** eperm-sweep205.py lần đầu
  adapt sai W0=W1=09:26:30Z (sed double-replace) — assert W0<W1 bắt được
  trước khi chạy; đã sửa bằng muse.edit thành W0=05:49:48Z, W1=09:26:30Z
  (tiền lệ F-163-T2-3).
- **F-205-T2-8 — Witness #137 trích dòng sampler boot cũ:** proc_d49a559793a6
  (T9-204 postboot probe 07:14:42Z) chứa dòng sampler boot a7ca9a1b lúc
  07:13:19/22Z (+3/+6 s sau btime #138, nhãn boot cũ) — bằng chứng overlap
  (sampler/watcher chạy qua btime với nhãn cũ), KHÔNG phải phiên live vượt
  reboot; phân loại: trích dẫn.
- **F-205-T2-9 — (m) #139 sát biên dưới:** cụm requeue +31,624 s, dưới biên
  dưới 1,376 s; mọi hiệu chỉnh drift đều đẩy xa biên hơn; vững trước bất
  định btime ~±0,3 s. FINAL thuộc T2-206.
- **F-205-T2-10 — Drift đo bằng curl:** urllib bị Cloudflare HTTP 403 nên
  dùng curl + browser UA; 5 mẫu 09:24:22–09:24:31Z, RTT 0,57–0,99 s,
  Date粒度 1 s; local chậm +0,504..+1,152 s.
- **F-205-T2-11 — MEMORY.md BỊ SỬA trong lúc đợt 205 đang chạy:** system
  watcher báo trong khoảng ~09:47–09:57Z — 2 bullet "Đợt 202" và "Đợt 203"
  bị XÓA khỏi ~/MEMORY.md. T2-205 KHÔNG sửa MEMORY.md (và không được sửa).
  Nội dung bị xóa vẫn còn trong nhật ký ngày 28/11 + build-loop-log nên
  thông tin không mất. **Parent đã ghi nhận trong nhật ký ngày (~10:05Z,
  lượt cron 15:35):** P4-205 phát hiện lúc 09:54Z (F-205-P4-3); parent đã
  xác minh trên đĩa; tiến trình xóa chưa xác định; văn bản gốc 2 dòng đã lưu
  tại `hidden_files/round205-parent-close/MEMORY-202-203-recovery.md`;
  main agent khôi phục bằng cách chèn lại (parent bị cấm sửa MEMORY.md).
  T2-205 không kết luận nguồn gốc.

## §7. Giao việc cho T10-205 / parent + T2-206

- **T10-205 (n)-205:** đưa CA #36 vào (họ CA 33 → 36; nguồn T7-205, không
  phải (n)-204 — F-205-T2-6). S12 = OUTAGE #10 đã chốt, không thêm.
- **Parent (e)-205:** #138 GIỮ ỨNG VIÊN hay xác nhận từ bằng chứng gián tiếp
  (T8/T9-204 trực tiếp + DB (m) THÔ DƯƠNG + T01-205)? Marker 87 nếu xác nhận.
  (c)-205: #138 không cờ → tổng boot không cờ 33 → 34?
  **(m)-205:** #136 FINAL DƯƠNG + #137 FINAL 0 (T2-205) + yên #73 0 lượt hợp
  lệ / live #24 KHÔNG ĐẠT / labellag (b) 0 occ — chuỗi 1 → 0 cả ba (đề xuất
  T4-205, §5); T9-205 chưa đóng — lấy dữ kiện cuối từ LIMITS T9 khi nó về.
  **FULL PASS KHÔNG CÓ** (chân yên không có — T4-205).
- **T2-206:** (m) #138 FINAL + (m) #139 FINAL; FULL179 từ FULL178 + gap
  #134→#135 (7.301 s); B-#134 (chuỗi B GIỮ 1 sau B-#133 FALSE);
  EPERM probe/sweep #125; blind walk; (m) #56 lần thứ 48.
- **Nợ đứng (không đổi):** file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` — số phận CHƯA QUYẾT
  (từ đợt 191; không xóa, không push). Watcher-205 đã spawn (T56-205);
  POSTBOOT #139 PASS.
- **Verdict T2-205 (đề xuất, parent quyết):** các phép đo (m)/FULL/EPERM/
  blind/(m) #56 của T2-205 đều hoàn tất, khớp chéo với T01/T7-205 ở mọi điểm
  chung ((m) #138/#139 THÔ, CA #36, ghost = daemon restart, boot #139).
  Không có vi phạm W1. Chờ yên #73/live #24 từ T4/T9 để hoàn tất (m)-205.

---
*T2-205 — file: docs/PHASE9_ROUND205_T2_LIMITS.md. Script/log:
hidden_files/round205-t2/ (m-check205.py/.log, drift205.py, drift205b.py,
eperm-probe205.py, eperm-sweep205.py/.log, blind205-gen.py/.log,
blind205-merged.py/.log, blind205-content.py/.log, blind205-sessions.py/.log,
witness205.py/.log, hole-recheck205.py/.log, evidence-check205.py/.log,
m56-205.py/.log). Agent dir T2-205 (loại khỏi witness/sessions):
`/home/hatch/workspace/agents/d33ca978-c168-484b-b668-ae4dcd71044a/exec-logs`.*
