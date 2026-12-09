# PHASE9_ROUND204_T4_WEBKIT_QUIET72_LIMITS.md

**Đợt:** 204. **Luồng:** T4 — đo lượt yên WebKit #72 trên boot
a7ca9a1b — 1 LƯỢT HỢP LỆ (attempt3)
+ **#72 CÓ LƯỢT HỢP LỆ — 1/3 attempt hợp lệ
  (attempt3; attempt1 B1/B2/B5 vi phạm, attempt2
  B2 vi phạm + tickCost 90,0 ms). Chuỗi lượt yên
  hợp lệ 0 → 1 (ĐỀ XUẤT — parent quyết cuối)** —
  nối lại sau khi đứt ở #71 (đợt 203).
+ **BOOT ĐO: a7ca9a1b (btime 05:20:43Z; số hiệu
  #137 ứng viên theo T01-204 survey 9 nguồn tươi —
  parent quyết (e)-204).** POSTBOOT_PASS
  round204-t56 CÓ 05:51:57Z (poll=0, replay-đầy-
  đủ, dpkg 1510, cache 174, lists 71).
  **0 reboot trong phiên đo (1 boot duy nhất;
  F-202-T4-1 KHÔNG tái diễn).**
+ **LIVE-CHECK #23: ĐẠT (ĐỀ XUẤT) — W1c là cửa sổ
  hợp lệ, 0 spike B2 (b2watch + sampler T4 khớp),
  auto-trigger 0 FIRE. Chuỗi live ĐẠT 0 → 1
  (ĐỀ XUẤT).** B2 dữ kiện #16: **W1c HỢP LỆ**
  (W1a 24 spike, W1b 15 spike, W1c 0 spike — xem
  §3). Lần đầu có W1 hợp lệ kể từ đợt 202.
+ **P3' CỘNG DỒN MỚI 57 lượt hợp lệ: P1 249/253,
  P2 244/244, P3-A1 213/253, P3' 211/225
  occ = 151/154 distinct-seq, P7 147/147.** Sổ
  đề xuất as-of-204 md5 `290cd88c` (sổ gốc
  as-of-202 `50f10815` KHÔNG đổi).
  Labellag (b): chuỗi 0 occ **0 → 1 (ĐỀ XUẤT)**.
+ **DEF §5 n≥4 (quyết (m)-202, (m)-203) — LẦN ĐẦU
  ĐẠT TRÊN LƯỢT HỢP LỆ:** attempt3 P3-A1 6/6,
  p=0,000088 < 0,01 — ĐÃ ĐỦ ngưỡng n=6 VÀ attempt
  HỢP LỆ nên ĐƯỢC cộng dồn (khác attempt2 đợt 203:
  n=4 đạt nhưng lượt không hợp lệ nên không cộng).
  Attempt1 P3-A1 SAI (2/5, p=0,42 — quan sát, lượt
  không hợp lệ nên không cộng); attempt2 (c2)=0.
+ **W1-ACTIVE: tạo/xóa đúng cả 3 attempt** (xóa
  06:08:42Z / 06:16:39Z / 06:21:17Z). Kiểm lúc
  đóng: file KHÔNG còn tồn tại.
+ **FULL PASS: chân lượt yên CÓ đợt này**
  (attempt3 hợp lệ trên #137; chân O8 2/3 theo
  T01-204; harness thuộc T8-204).
**Ngày:** 28/11/2026 (lượt cron 12:35 +07 28/11 =
05:35:51Z, run 215). **Boot đo:** a7ca9a1b
(1 boot duy nhất; 36 poll thật + 3 attempt).

## 0. Verdict tổng

- **#72 CÓ LƯỢT HỢP LỆ — attempt3 (1/3 attempt hợp
  lệ).** Attempt1 20/20 NHƯNG lớp B VI PHẠM
  (B1 load5 cuối 2,62; B2 load1_max 5,56; B5 RAM
  min 477 MB); attempt2 20/20 NHƯNG lớp B2 VI
  PHẠM (load1_max 4,91) + tickCost median 90,0 ms
  > 60; attempt3 20/20 + lớp B ĐẠT 5/5 + tickCost
  median 47,0 ms ≤ 60 → **HỢP LỆ. Ngân sách dùng
  3/3; poller thoát sau attempt3 hợp lệ lúc
  06:21:40Z.** Chuỗi lượt yên hợp lệ 0 → 1
  (ĐỀ XUẤT).
- **(c2) lượt hợp lệ (attempt3): [172, 195, 246,
  296, 420, 471]** (6/6 P1 ĐÚNG, P2 ĐÚNG, P3-A1
  ĐÚNG p=0,000088, P3' ĐẠT 6/6, P7 ĐÚNG).
  **3 seq MỚI được cộng: [172, 246, 296]**
  (195/420/471 đã có trong sổ). Sổ đề xuất
  as-of-204 md5 `290cd88c` (xem §7).
- **Labellag (b): chuỗi 0 occ 0 → 1 (ĐỀ XUẤT)** —
  lượt hợp lệ attempt3 có 0 occ ≥5f cả hai chiều
  (skippedLatest=1 n=128 + skippedLatest=0 n=604);
  attempt1 quan sát 6 occ ≥5f (chỉ ở
  skippedLatest=0), attempt2 quan sát 0 occ —
  cả hai đều là lượt không hợp lệ, KHÔNG cộng
  chuỗi.
- **B2 DỮ KIỆN #16: CÓ W1 HỢP LỆ (W1c)** — W1a
  24 spike, W1b 15 spike, W1c 0 spike (b2watch +
  sampler T4 khớp từng cửa sổ). **Live-check #23
  ĐẠT (ĐỀ XUẤT)** — chuỗi live ĐẠT 0 → 1.
- **0 VI PHẠM PHÍA T4** (không script nặng nào
  trong lúc gate0wait; không probe dpkg nào trong
  cả phiên; launch-test riêng KHÔNG chạy đợt này
  — F-201-T4-5 đứng). Chồng lấn ghi nhận trong
  W1: **W1a 14 file + W1b 4 file + W1c 2 file
  (F-204-T4-4)** — giao (p)-204. **T8 waiter: 0
  dòng trong W1** (KHÔNG VI PHẠM — xem §3).
- **Cây lúc đo:** `apps/web/src/preview.tsx` md5
  `25dcc7cc` trong cả 3 attempt (0 lần cập nhật
  tree-md5); lúc đóng cờ vẫn `25dcc7cc`.
- **Cờ:** `hidden_files/round204-t4.done` viết lúc
  đóng, CÓ NỘI DUNG. **Boot lúc viết cờ là
  a7ca9a1b — CÙNG boot đo.**

## 0b. Pre-flight check — QUY TẮC ĐỨNG (quyết (t) đợt 158 + bổ sung tới F-201-T4-5)

Chạy **trước mọi attempt, trước khi mở poller**
(05:44Z), ghi vào `hidden_files/round204-t4/
preflight-204.txt`.

- **md5 khớp hệt bản đợt 203:** b.json `078938cf…`,
  probe `4291e539…`, vite T4 `e3e874e1…`, sổ
  as-of-202 md5 `50f10815` (occ 205/219, distinct
  148/151, valid_rounds_p3 44, non_dat_in_union
  [260, 364, 498]). **Tree:** preview.tsx lúc mở
  poller là `25dcc7cc` (đọc trực tiếp ~05:44Z;
  ĐÃ ĐỔI so với cuối đợt 202 — 477a0eac →
  25dcc7cc lúc 00:40:22Z đợt 203, sau khi poller
  T4-203 thoát, do luồng khác; tree-md5.txt ĐÃ
  CẬP NHẬT 25dcc7cc).
- **10/10 analyzer** có mặt; `bash -n` OK 5 script
  T4; `py_compile` OK 12 file py + copy script;
  media `stripes-nonperiodic.mp4` có mặt; không có
  `vite.lock`, không có `attempt-done-*`.
  **Playwright-core (npm): KHÔNG tìm thấy** (như
  đợt 203 — launch test dùng MiniBrowser trực
  tiếp).
- **Deadline epoch KIỂM TRƯỚC KHI KHỞI ĐỘNG:**
  `2026-11-28 07:30:00 UTC` → **1795851000**
  (hạn cờ ~08:00Z = 1795852800, hạn cứng
  08:35:51Z = 1795854951); test poll header
  deadline đúng `07:30:00Z` — 0 chuỗi sót
  (F-199-T4-1 KHÔNG tái diễn).
- **Copy-forward 203 → 204 (script python thay thế
  có neo, KHÔNG sed global):** deadline `01:30Z
  28/11` → `07:30Z 28/11`; hạn cờ/cứng →
  `08:00Z`/`08:35:51Z`; T5FLAG chính
  `round204-t56/` + fallback `round203-t56/`;
  `T4-203a` → `T4-204a`; `WebKit #71` → `#72`;
  glob `round202-*` → `round203-*`. Lỗi neo 0 lần.
  **WIRE p1p3p7 ĐÃ CÓ SẴN trong
  run-analyzers-204.sh — chỉ assert (1 lần),
  KHÔNG chen lại.**
  **W1-ACTIVE ĐÃ WIRE vào run-attempt-204.sh
  (nhiệm vụ T4 đợt 202, giữ nguyên):** tạo ngay
  sau `touch marker`, xóa ngay sau LOCKV2 trả về
  + trong trap EXIT. `bash -n` OK sau sửa.
- **`cp` (KHÔNG dùng `cp -a` — tránh EPERM
  ownership F-170-T4-1):** chỉ copy 22 file làm
  việc (không copy log/JSON kết quả đợt 203).
- **Freeze check (F-164-T4-1):** `round203-t4` còn
  **0 file làm việc** mtime ≥ 05:35:51Z (đợt 204
  mở).
- **GATE0 LÚC MỞ: T5 CHƯA CÓ + CHECK-ONLY FAIL.**
  round204-t56/ mới tạo (05:44Z, rỗng — T56-204
  đang chuẩn bị replay-watch-204.sh);
  round203-t56/ POSTBOOT_PASS là của boot CŨ
  8ea1f5e3 (23:55:18Z) — KHÔNG khớp boot hiện tại
  a7ca9a1b. **Check-only postboot chạy tay exit=1
  FAIL** (xem `preflight-postboot-204.log`): GST
  FAIL (isomp4 + libav thiếu), apt thiếu 11
  package — replay đang cài dần. Poller chờ theo
  thiết kế (như đợt 200: T56 repair xong mới mở
  cửa). F-200-T4-1 KHÔNG tái diễn (đây là chờ
  repair, không phải thiếu sót).
- **F-201-T4-5 đứng:** launch-test chỉ chạy khi có
  cờ `--launch-test`; gate0wait không có dòng
  launch là đúng thiết kế. **Launch-test riêng
  KHÔNG chạy đợt này**; launch chứng minh bằng
  attempt 20/20 trên WebKit 27.2.
- **X11 lúc mở: `/tmp/.X11-unix/` TRỐNG** — 0 X
  server đang chạy.
- **RAM lúc mở ~778–1.289 MB avail (05:41–05:44Z
  — các luồng khác đang chạy nặng); load1
  ~1,42–2,76 lúc mở.** Poller chờ gate A đúng
  thiết kế.
- **T9-204 đã chạy lúc T4 mở:** `b2watch.sh`
  (pid 3349, từ 05:43Z) +
  `sampler-autotrigger.py --live` (pid 3348, từ
  05:43Z) — dữ kiện B2/live có sẵn. T56-204:
  replay-watch-204.sh + gen-watcher-204.py có mặt
  (05:44Z).
- **DEF §5 (quyết (m)-202, (m)-203):** P3-A1 cấp
  lượt yêu cầu n≥4 cho phán p<0,01; ở n<4,
  P3-A1 cấp lượt là CHƯA KẾT LUẬN (không phải
  SAI). W1c KHÔNG tính là cửa sổ hợp lệ — KHÔNG
  ÁP DỤNG đợt này vì W1c thuộc lượt HỢP LỆ
  (attempt3). Áp dụng đợt 204 (xem §7).
- **F-176-T4-2 / F-185-T4-2: KHÔNG TÁI DIỄN.**

## 1. Poller — 36 poll thật (1 test + 35), 3 lần cửa mở, 0 reboot

- **Test (POLL_TEST=1), 1 poll, boot a7ca9a1b
  (05:45:16Z):** RAM 778 MB, load1 1,62/load5
  1,44, lock=khong, blockers=0, gate0=khong-dat
  (T5 cu + postboot exit=1), t5flag=cu, apt=1,
  dpkg 2 → **TEST-POLL-OK exit 7 đúng thiết kế.**
  Header deadline đúng 07:30:00Z — 0 chuỗi sót.
- **Poller instance 2 — boot a7ca9a1b, 35 poll
  (05:45:25Z–06:17:48Z), 3 lần cửa mở:** RAM
  ≥1024: **31/35** (min 711, max 3105 MB);
  **<500: 0/35**; load1<2: 20/35; load5<2:
  **10/35**; gate0: **T4-check-only 1, T5 26**,
  khong-dat 8 (poll #1–#8, trước khi
  POSTBOOT_PASS ghi 05:51:57Z; poll #9 gate0
  T4-check-only PASS, từ poll #10 gate0 T5
  PASS); lock=co 8 (T01-204 giữ lock O8 pid
  5148 port 5560, polls #3–#10 — T01-204 ghi
  #4–#10 trong .done, T4 đo được #3–#10; 0
  chồng lấn), khong 27; blockers>0: 8 poll;
  apt>0: 8 poll; dpkg 2→1510 (replay cài dần
  qua polls #4–#9: 52 → 466 → 1122 → 1329 →
  1377 → 1510).
  **Load5 kẹt 2,00–4,55 trong 26 poll đầu**
  (poll #26 load5 đúng 2,08 — KHÔNG <2 nên cửa
  chưa mở; poll #27 load5 1,80 mới mở).
- **Cửa mở 3 lần:** poll #27 06:05:07Z (RAM 2005
  MB, load1 0,63, load5 1,80, lock=khong,
  blockers=0, apt=0, gate0=T5) → attempt1; poll
  #33 06:12:49Z (RAM 1168 MB, load1 0,94, load5
  1,74) → attempt2 (mở lại ngay sau analyzer
  attempt1 — gate vẫn mở); poll #35 06:17:48Z
  (RAM 2484 MB, load1 0,99, load5 1,82) →
  attempt3. Poller thoát sau attempt3 hợp lệ
  lúc 06:21:40Z (không dùng exit 11 — có lượt
  hợp lệ).
- **Phân rã 36 dòng poll thật (1 test + 35):**
  RAM≥1024: 31/36; RAM<500: **0/36**.
  load1<2: 21/36; load5<2: 11/36.
  **"gan-mo" (3 điều kiện load/RAM): 6** = 3 lần
  kẹt gan-mo (#2, #3, #5 — chặn bởi gate0/apt/
  lock) + đúng 3 lần mở cửa thật (#27, #33,
  #35). gate0: T5=26, T4-check-only=1,
  khong-dat=9 (gồm test). blockers>0: 8 poll.
  apt>0: 9 poll (gồm test). dpkg 2→1510.
- **0 reboot trong phiên đo** (boot duy nhất
  a7ca9a1b từ lúc mở poller tới lúc đóng cờ).

## 2. Attempt — 3 attempt (ngân sách dùng 3/3), 1 lượt hợp lệ

- **attempt1-a7ca9a1b: 20/20 NHƯNG lớp B VI PHẠM
  (B1/B2/B5) — KHÔNG hợp lệ, KHÔNG tính verdict.**
  Cửa sổ: marker 06:05:07Z → attempt-done
  06:08:42Z (inner-end 06:08:35Z, probe_exit=0;
  vite lock giữ 215 s; W1-ACTIVE xóa 06:08:42Z).
  JSON 3.153.068 B; flip wallMs 28.063 ms.
  **tickCost:** tổng n=543 median **52,0** p90
  86,0 max 171 min 27; hậu flip+2000ms n=403
  median 51,0. BlendTick/pass 21,7; rAF/pass
  median 34 (30–43). webkit=27.2, pageErrs=[].
  **Lớp B: B1 VI PHẠM** (load5 cuối 2,62);
  **B2 VI PHẠM (sampler load1_max 5,56)**; B3
  ĐẠT; **B4 ĐẠT (dpkg delta 0)**; **B5 VI PHẠM
  (RAM min 477 MB, 1 mẫu <500; 26/101 mẫu
  <1024 — cảnh báo)**. **(c2) = 5 occ [121, 121,
  170, 340, 362]** (4 distinct) → P1 ĐÚNG 5/5
  (p=0,00017); P2 ĐÚNG 5/5 (p=0,00014); **P3-A1
  SAI 2/5 (p=0,42 — n=5 ≥ 4 nên phán được theo
  DEF §5; chỉ là quan sát)**; **P3' KHÔNG ĐẠT
  tròn 3/5** (stall 1, 1, 8, 3, 5); **P7 ĐÚNG**
  (0 entry trễ ≥+1f; đối chứng 0/402). Coverage
  5/5. **Labellag (b) quan sát: 6 occ ≥5f** (chỉ
  ở skippedLatest=0, n=498, max 11f = 367 ms;
  skippedLatest=1: 0 occ, n=150) — lượt không
  hợp lệ nên KHÔNG cộng chuỗi. **Perpass (20
  pass):** median 35,0–86,5 ms; load1 mean theo
  pass TĂNG 1,03 → 4,53 (pass 1–9); RAM mean
  GIẢM 1391 → ~1057 MB. Tương quan median~
  load1_mean r=−0,09; median~RAM_mean r=−0,11
  (chỉ mô tả). (Xem F-204-T4-1.)
- **attempt2-a7ca9a1b: 20/20 NHƯNG lớp B2 VI PHẠM
  + tickCost median 90,0 ms > 60 — KHÔNG hợp lệ,
  KHÔNG tính verdict.** Cửa sổ: marker 06:12:49Z
  → attempt-done 06:16:39Z (inner-end 06:16:34Z,
  probe_exit=0; vite lock giữ 230 s; W1-ACTIVE
  xóa 06:16:39Z). JSON 2.321.493 B; flip wallMs
  34.145 ms.
  **tickCost:** tổng n=405 median **90,0** p90
  110,0 max 237 min 29; hậu flip+2000ms n=304
  median 90,0. tBlend gap median 158,0 (p90
  208,7, max 5794). BlendTick/pass 16,1;
  rAF/pass median 26 (21–30). webkit=27.2,
  pageErrs=[]. **Lớp B: B1 ĐẠT** (load5 cuối
  2,08); **B2 VI PHẠM (sampler load1_max 4,91)**;
  B3 ĐẠT; **B4 ĐẠT (dpkg delta 0)**; **B5 ĐẠT
  (RAM min 875 MB, 0 mẫu <500; 13/109 mẫu
  <1024)**. **(c2) = 0** — không có seq để tính
  P1/P3-A1/P7 (không phải SAI/ĐÚNG).
  **Labellag (b): 0 occ ≥5f** cả hai chiều
  (n=138 / n=352) — quan sát, không cộng chuỗi.
  **Perpass (20 pass):** median **85,0–97,5 ms
  — chậm CẢ 20 pass** (load1 mean theo pass lên
  tới 4,86 ở pass 20; RAM mean ~985 MB ở pass
  20); tương quan r=−0,20 / +0,23 (chỉ mô tả).
  Chậm CÓ tải — khác F-203-T4-2 (xem F-204-T4-2).
- **attempt3-a7ca9a1b: 20/20 + lớp B ĐẠT 5/5 +
  tickCost median 47,0 ms ≤ 60 — LƯỢT HỢP LỆ
  #72.** Cửa sổ: marker 06:17:48Z →
  attempt-done 06:21:17Z (inner-end 06:21:12Z,
  probe_exit=0; vite lock giữ 209 s; W1-ACTIVE
  xóa 06:21:17Z). JSON 3.326.443 B; flip wallMs
  27.125 ms.
  **tickCost:** tổng n=613 median **47,0** p90
  73,8 max 108 min 27; hậu flip+2000ms n=450
  median 46,0. tBlend gap median 88,0 (p90
  114,0, max 1659). BlendTick/pass 24,7;
  rAF/pass median 36 (29–40). webkit=27.2,
  pageErrs=[]. **Lớp B 5/5 ĐẠT:** B1 (load5 cuối
  1,49); B2 (load1_max 2,41); B3 (không reboot);
  B4 (dpkg delta 0); **B5 ĐẠT (RAM min 1287 MB,
  0 mẫu <1024)**. **(c2) = 6 seq [172, 195, 246,
  296, 420, 471]** (lag +1f cả sáu) → P1 ĐÚNG 6/6
  (p=0,000010); P2 ĐÚNG 6/6 (p=0,0000092);
  **P3-A1 ĐÚNG 6/6 (p=0,000088 < 0,01 — ĐÃ ĐỦ
  ngưỡng n=6 theo DEF §5 (m)-202/(m)-203, VÀ
  attempt HỢP LỆ nên ĐƯỢC cộng dồn)**; **P3'
  ĐẠT 6/6** (stall 4, 3, 6, 5, 5, 4); **P7 ĐÚNG**
  (0 entry trễ ≥+1f; đối chứng 0/448). Coverage
  6/6. **Labellag (b): 0 occ ≥5f** cả hai chiều
  (skippedLatest=1 n=128, max 3f; skippedLatest=0
  n=604, max 4f) → **chuỗi 0 occ 0 → 1 (ĐỀ XUẤT)**.
  **Perpass (20 pass):** median 39,0–57,0 ms
  (không pass nào vượt 60); load1 mean theo pass
  1,51–1,67; RAM mean 1514–1752 MB. Tương quan
  r=−0,27 / +0,23 (chỉ mô tả).
- **Ngân sách dùng 3/3; poller thoát 06:21:40Z
  sau attempt3 hợp lệ (không phải exit 11).**
  W2/W3 là attempt2/attempt3 (đã dùng hết, không
  còn retry).

## 3. B2 spike / đối chiếu sampler T9 + kiểm chứng live + chồng lấn + W1-ACTIVE

- **KIỂM B2 — DỮ KIỆN #16 (cách đếm (j)-200: mỗi
  đợt = 1): CÓ W1 HỢP LỆ (W1c).** Watcher T9
  (b2watch.sh, poll load1 mỗi 2 s, ghi spike
  khi load1 ≥ 3,0; mỗi spike ghi boot_id):
  **W1a: 24 spike** (06:05:07–06:08:42Z, boot
  a7ca9a1b; max 5,56 lúc 06:06:21Z); **W1b: 15
  spike** (06:12:49–06:16:39Z; max 4,91 lúc
  06:14:30Z); **W1c: 0 spike** (06:17:48–
  06:21:17Z). Sampler T4 xác nhận độc lập từng
  cửa sổ: W1a load1_max 5,56; W1b load1_max
  4,91; W1c load1_max 2,41. Tổng log T9 lúc
  kiểm: 142 spike trên boot a7ca9a1b (đếm lúc
  ~06:30Z; T9 vẫn chạy nên tổng còn tăng sau
  khi T4 đóng). T4 chỉ báo số, KHÔNG tự quyết
  tách.
- **AUTO-TRIGGER LIVE — 0 FIRE CẢ 3 CỬA SỔ.**
  Live `dry_run=False guard=6291456 consec=2`
  (T9-204). Mẫu autotrigger trong các cửa sổ:
  W1a 4 mẫu (06:05:18 load1 1,02; 06:06:18
  load1 5,26; 06:07:18 load1 3,18; 06:08:18
  load1 2,78; avail max 1.383.604 kB); W1b 4
  mẫu (06:13:19 load1 1,27; 06:14:19 load1 4,25;
  06:15:19 load1 2,70; 06:16:19 load1 2,02;
  avail max 1.445.332 kB); W1c 3 mẫu (06:18:19
  load1 1,51; 06:19:19 load1 2,25; 06:20:19
  load1 1,07; avail max 1.874.188 kB) — **tất
  cả trigger=watch, consec=0: 0 FIRE / 0
  WOULD-FIRE.** Max avail mọi cửa sổ <
  guard 6.291.456 kB. (Mẫu 06:21:19Z nằm 2 s
  SAU attempt-done attempt3 nên KHÔNG tính vào
  W1c.)
- **QUYẾT (p) — KIỂM CHỨNG LIVE LẦN 23: ĐẠT
  (F-204-T4-6, ĐỀ XUẤT — chuỗi live ĐẠT 0 → 1).**
  Áp ĐÚNG định nghĩa (p)-192 như đã áp ở #19
  (đợt 200), #20 (đợt 201) và #21 (đợt 202) —
  đợt này **CÓ cửa sổ hợp lệ W1c** (attempt3
  hợp lệ, 0 spike B2, auto-trigger 0 FIRE) nên
  ĐẠT — lần đầu ĐẠT kể từ #21 đợt 202. T9-204
  xác nhận độc lập sau (T9 chưa đóng lúc T4
  đóng).
- **W1-ACTIVE: tạo/xóa đúng cả 3 attempt:**
  W1a tạo 06:05:07Z, xóa 06:08:42Z; W1b tạo
  06:12:49Z, xóa 06:16:39Z; W1c tạo 06:17:48Z,
  xóa 06:21:17Z (xóa ngay sau LOCKV2 trả về;
  trap EXIT là dự phòng thứ hai). **Kiểm lúc
  đóng: file KHÔNG còn tồn tại.**
- **CHỒNG LẤN — LIỆT KÊ ĐẦY ĐỦ THEO CỬA SỔ (kiểm
  file hidden_files mtime trong cửa sổ, loại
  round204-t4 — cùng phương pháp đợt 203, mtime
  cuối nên là cận dưới):**
  **W1a (06:05:07–06:08:42Z) — 14 file
  (F-204-T4-4):** `round204-p2/overwrite-204-p2-
  0600Z/` ×5 (`parityHarness204-deint-motion.ts`
  + `-deint.ts` + `-denoise.ts` + `-psola.ts` +
  `patch204-0601Z.log`) 06:05:50Z;
  `round204-p2/recovery-patch-204.log` +
  `recovery-rename-204.log` 06:06:12Z;
  `round204-p3/sim204-starved2-C3-real-adv-
  sources.json` + `.wav` + `-hold-sources.json`
  + `-hold.wav` + `-summary.json` 06:06:16–
  06:06:17Z; `round204-p1/scratch/
  render204ship.mjs` + `verify-core204.mjs`
  06:07:24Z.
  **W1b (06:12:49–06:16:39Z) — 4 file
  (F-204-T4-4):** `round204-p3.done` 06:15:20Z;
  `parity204/parity204-report.json` +
  `round204-p4/scratch/parity204-run2.log`
  06:15:35Z; `round204-p4/probe204-starved-
  n11.json` 06:16:18Z — 3 file P4 thuộc
  F-204-P4-1 (tự báo, xem đính chính dưới).
  **W1c (06:17:48–06:21:17Z) — 2 file
  (F-204-T4-4):** `round204-p2/
  enhancePreview204.bundle.mjs` 06:18:13Z;
  `round204-p2/probe-204-p2b.mjs` 06:19:31Z.
  Giao T2/P1/P2/P3/P4/T56/parent phán (p)-204
  (theo quy tắc tinh chỉnh (p)-200: ghi file hay
  workload nặng trong cửa sổ mới tính).
- **ĐÍNH CHÍNH F-204-P4-1 (T4 kiểm chứng trên
  đĩa): "quy ước đợt 203 = repo-root" LÀ NHỚ
  SAI.** T4-203 VÀ T4-204 đều đặt W1-ACTIVE tại
  `hidden_files/round<N>-t4/W1-ACTIVE` (chỉ
  tạo/xóa `$W/W1-ACTIVE`); P4-203 (§6) cũng
  kiểm đúng `round203-t4/W1-ACTIVE`. Đường
  repo-root KHÔNG BAO GIỜ là vị trí W1 của T4
  (P2 `find` toàn repo-1 + hidden_files 06:29Z:
  0 file). Ghi chú "203: repo-root" trong LIMITS
  P2-204 §8 là SAI. **Quy tắc đứng từ đợt 205:**
  trước mọi việc nặng kiểm **CẢ HAI đường**
  W1-ACTIVE; T4 ghi ĐẦY ĐỦ đường dẫn W1 trong
  header LIMITS + windows.md từ đợt 205 (gốc rễ:
  LIMITS T4-203/204 chỉ ghi tên trần "W1-ACTIVE").
  P4 báo guard P3-204 có cùng lỗ hổng (T4 chưa
  kiểm code P3). **Tác động:** harness P4 KHÔNG
  gây vi phạm B attempt2 (4,91 lúc ~06:14:30Z,
  TRƯỚC harness 06:15:03Z; load lúc harness
  2,70–3,22 < 4) — verdict KHÔNG ĐỔI; vi phạm
  kỷ luật W1 chờ parent phán (p)-204.
  **0 file
  round203-* nào bị sửa trong cả 3 W1** (check
  glob đợt trước trong t4-attempt-inner.sh —
  kết quả trống cả 3 lần).
  **ps-before/after W1 — waiter T8:** launcher
  `wait-t4-t5-204t8.sh` (pid 4107) CÓ MẶT trong
  ps-before/after cả 3 attempt (khác đợt 203:
  không thấy waiter) — NHƯNG log waiter
  `wait-t4-t5.log` có **0 dòng trong W1**: các
  poll 22–24 (trong W1a), 29–32 (trong W1b),
  34–37 (trong W1c) VẮNG HOÀN TOÀN — waiter im
  lặng trong lúc T4 giữ lock; dòng kề gần nhất:
  poll 21 06:04:58Z, poll 25 06:08:59Z (17 s
  sau W1a), poll 28 06:11:59Z, poll 33 06:16:59Z
  (20 s sau W1b), poll 38 06:21:59Z (42 s sau
  W1c). **T8 waiter KHÔNG VI PHẠM** (0 ghi file
  trong W1 — tiền lệ (p)-203).
  **Shell giám sát của parent trong W1:** các
  shell chỉ-đọc (tail/ls/grep, sleep 115/600/
  900) của parent-agent xuất hiện trong
  ps-before/after cả 3 attempt (pid 6940
  watch-loop T8, 39353, 51871, 41322) — 0 ghi
  file, 0 workload nặng: **ghi nhận, KHÔNG VI
  PHẠM**.
  **Sampler live T9 trong W1:** `b2watch.sh` +
  `sampler-autotrigger.py --live` — daemon
  đứng; theo (p)-200 KHÔNG VI PHẠM.
  **ps-before W1b: 0 Chrome / 0 node tsc-test /
  0 vite preview** (không phải của T4) — chỉ
  thấy daemon đứng T9 + shell giám sát trên.
- **T56 REPAIR — 0 CHỒNG TRONG W1**
  (POSTBOOT_PASS a7ca9a1b ghi 05:51:57Z, TRƯỚC
  marker đầu 06:05:07Z; dpkg delta 0 trong cả
  3 cửa sổ; apt=0 ở cả 3 poll mở cửa). Verify
  trước cửa attempt đầu — KHÔNG tính vi phạm
  (tiền lệ (p)-199).
- **Ghi trong các cửa sổ attempt: CHỈ CÓ GHI
  CỦA CÁC LUỒNG KHÁC (xem trên).**
  `run-analyzers-204.sh` chạy NGOÀI cửa sổ cả
  3 lần.

## 4. Replay/postboot + 0 reboot trong phiên

- **Boot a7ca9a1b (btime 05:20:43Z; số hiệu #137
  ứng viên — T01-204 survey 9 nguồn tươi lúc
  05:43:22Z + 05:45:31Z; gap #136→#137 = 15.050
  s; marker 85, 86 nếu #135 xác nhận — parent
  ĐÃ QUYẾT (e)-203, 87 nếu #136 xác nhận —
  parent quyết (e)-204). POSTBOOT_PASS MỚI ĐÃ CÓ
  05:51:57Z** (T56-204; T4 chỉ ghi nhận): "boot
  a7ca9a1b (btime 2026-11-28 05:20:43Z;
  watcher-204) — replay-day-du: dpkg 1510 dong;
  cache 174 .deb; lists 71; postboot PASS poll0
  doc lap exit 0 luc 2026-11-28T05:51:57Z;
  POSTBOOT_PASS moi ghi 2026-11-28T05:51:57Z
  poll=0 (replay-day-du); co cu 8ea1f5e3 luu
  POSTBOOT_PASS-8ea1f5e3". **Hồ sơ dpkg/cache/
  lists KHÁC #135/#136 (1510/174/71 so với
  777/108/75) — boot mới, replay đầy đủ.**
  Caveat (b1)/(b2) thuộc parent quyết (c)-204.
- **T01-204 survey:** script `boot-survey-204t01.sh`
  ghi "#137 candidate (fresh)"; file survey liệt
  kê boot a7ca9a1b. **T4 KHÔNG tự gán số hiệu**
  — số hiệu + (m) thuộc T01/T2-204; parent quyết
  (e)-204. **#136 KHÔNG survey 9 nguồn tươi
  được nữa** (journal/wtmp/dpkg mất theo reboot
  #137; bằng chứng còn lại: T8/T9-203 bắt trực
  tiếp + DB (m) THÔ + marker).
  **(m) #137 THÔ = 0** (T01-204: 0 event trong
  cửa [05:21:16; 05:21:32,8Z]; phân loại CUỐI
  thuộc T2-204 + parent).
- **Check-only của T4:** FAIL lúc mở (05:44Z,
  replay chưa xong) → PASS từ poll #9 (gate0
  T4-check-only từ poll #9, 05:51:31Z; gate0 T5
  từ poll #10). F-200-T4-1 KHÔNG tái diễn (chờ
  repair theo thiết kế).
- **Watcher-204:** T4 không theo dõi trực tiếp
  trạng thái watcher — thuộc T56-204 báo cáo
  (replay-watch-204.sh có mặt 05:44Z;
  watcher-203 chết theo reboot #137).
- **Đính chính (r)-203:** đợt 204 mở ở **run 215
  RUNNING** (sched/started 05:35:51Z đúng giờ),
  KHÔNG phải run 214 như (r)-203 giao (run 214
  FAILED 03:25:54Z; run 213 TIMEOUT 02:37:52Z —
  T01-204 đo từ DB tươi). **(m) boot a7ca9a1b
  THÔ 0 (T2-204); INSIDE (T2-204).**

## 5. Bằng chứng + files

- **LIMITS này:**
  `docs/PHASE9_ROUND204_T4_QUIET_LIMITS.md`.
- **Script snapshot để stage (trong repo
  `apps/web/scripts/` — md5 khớp bản làm việc ở
  `hidden_files/round204-t4/`):**
  `poll-wait-t4-204.sh` (1cfcd084), `run-attempt-204.sh`
  (28065c70), `run-analyzers-204.sh` (95dfb330),
  `distinct-seq-204.py` (7ba209aa).
  **KHÔNG stage lại probe** (byte-identical đợt
  148–203, md5 `4291e539…`), **`t4-attempt-inner.sh`
  / `check-classb-t4.sh`** (theo mẫu 149–203: chỉ
  stage 4 script trên), **`b.json`** (md5
  `078938cf…`) và **`stats-204.py`** (helper làm
  việc).
- **Script làm việc (hidden_files, không stage):**
  5 script T4 + 10 analyzer `analyze-t4-*.py` +
  `vite.t4-temp.config.mjs` + `b.json` + probe +
  `tree-md5.txt` (25dcc7cc) + `stats-204.py` +
  `distinct-seq-204.py` + `distinct-seq-ledger.json`
  (as-of-202, md5 `50f10815` — KHÔNG ĐỔI) +
  `distinct-seq-ledger-202.json` (cơ sở as-of-202)
  + `distinct-seq-ledger-204-proposed.json`
  (ĐỀ XUẤT as-of-204, md5 `290cd88c`) +
  `preflight-204.txt` + `preflight-postboot-204.log`
  + `round204-t4-copy.py`.
- **Log/evidence (hidden_files/round204-t4/, không
  stage):** `poll-t4.log` (35 poll + 3 lần CỬA
  MỞ #27/#33/#35), `poll-t4.nohup.log` +
  `poll-test-204.log` (1 test poll +
  TEST-POLL-OK exit 7), `chain-t4.log` (start
  poller + 3 lần CỬA MỞ + 3 attempt + poller
  thoát 06:21:40Z),
  `postboot-t4-204-gate0wait-*.log` (check-only
  mỗi 4 poll), `stats-204-output.txt`,
  `windows.md` (3 cửa sổ W1a/W1b/W1c),
  `preview-b-f3-flip-webkit-t4-attempt1-a7ca9a1b.json`
  (3.153.068 B),
  `preview-b-f3-flip-webkit-t4-attempt2-a7ca9a1b.json`
  (2.321.493 B),
  `preview-b-f3-flip-webkit-t4-attempt3-a7ca9a1b.json`
  (3.326.443 B),
  `load-mid-t4-attempt*-a7ca9a1b.log` (sampler
  n=101/109/100),
  `analyze-t4-attempt*-a7ca9a1b-*.txt` (10 file
  mỗi attempt — gồm `p1p3p7` chạy TỰ ĐỘNG),
  `coverage-check-attempt*-a7ca9a1b.txt`
  (att1 5/5; att2 (c2)=0; att3 6/6),
  `classb-t4-attempt*-a7ca9a1b.txt`,
  `ps-before/after-t4-attempt*-a7ca9a1b.txt`,
  `dpkg-lines-before-` +
  `apt-history-before-attempt*-*.txt` (B4: dpkg
  1510→1510 cả 3 lần). **3 JSON attempt (1 hợp
  lệ). 0 process T4 sống lúc đóng** (poller
  thoát 06:21:40Z; vite :5187 kill, curl 000; 0
  Xvfb/MiniBrowser/WebProcess T4).

## 6. Sai số F-204-T4-1..6 + nợ cũ

- **F-204-T4-1 — ATTEMPT1 VI PHẠM 3 LỚP B CÙNG
  LÚC (MỚI).** 20/20 nhưng B1 (load5 cuối 2,62)
  + B2 (load1_max 5,56) + B5 (RAM min 477 MB)
  cùng vi phạm — lượt 20/20 vẫn không hợp lệ.
  Load1 mean theo pass tăng suốt lượt (1,03 →
  4,53); RAM mean giảm (1391 → ~1057 MB).
  Tiền lệ: đợt 203 attempt2 chỉ vi phạm 1 lớp
  (B2); đợt này attempt1 vi phạm 3 lớp.
- **F-204-T4-2 — ATTEMPT2 CHẬM TOÀN LƯỢT CÓ TẢI
  (MỚI).** tickCost median 90,0 ms cả 20 pass
  (85,0–97,5 ms) TRONG KHI load1_max 4,91, load1
  mean pass 20 = 4,86 — chậm CÓ tải, khác
  F-203-T4-2 (chậm 117,0 ms KHÔNG do tải).
  (c2)=0 nên không có dữ kiện P1/P3-A1 nào từ
  lượt này.
- **F-204-T4-3 — B2 SPIKE TỰ-TẢI CẢ 2 ATTEMPT
  ĐẦU (MỚI).** W1a max 5,56 lúc 06:06:21Z do
  chính WebKitWebProces (72,3% CPU) +
  MiniBrowser (31,6%) của probe T4; W1b max
  4,91 lúc 06:14:30Z do MainThread (56,4%) +
  WebKitWebProces (53,0%) + MiniBrowser (21,5%)
  của probe T4 — tiền lệ B2 #8 đợt 196 +
  F-203-T4-3. Probe tự đẩy mình vượt ngưỡng B2
  ở cả 2 attempt đầu; attempt3 (load thấp) mới
  thoát ngưỡng.
- **F-204-T4-4 — CHỒNG LẤN W1 CẢ 3 CỬA SỔ
  (MỚI).** W1a 14 file (P2 ×7 đầu cửa sổ
  06:05:50–06:06:12Z; P3 ×5; P1 ×2) + W1b 4
  file (P3 .done; parity204-report.json; P4 ×2)
  + W1c 2 file (P2 ×2). Giao (p)-204. T4-204:
  0 vi phạm. W1c chỉ 2 file — ít chồng lấn
  nhất trong 3 cửa sổ, và là cửa sổ duy nhất
  hợp lệ.
- **F-204-T4-5 — RAM THẤP KÉO DÀI (MỚI).**
  Poll RAM min 711 MB (poll #32, 06:12:03Z);
  attempt1 sampler RAM min 477 MB (1 mẫu <500),
  26/101 mẫu <1024 MB; attempt2 min 875 MB
  (13/109 mẫu <1024); attempt3 min 1287 MB (0
  mẫu <1024). Cửa chỉ mở khi RAM hồi ≥1168 MB.
  Nối F-203-T4-5 (RAM thấp đợt 203: min 892).
- **F-204-T4-6 — LIVE-CHECK #23 ĐẠT (MỚI).**
  W1c hợp lệ + 0 spike B2 + auto-trigger 0 FIRE
  → ĐẠT theo định nghĩa (p)-192; chuỗi live ĐẠT
  0 → 1 (ĐỀ XUẤT). B2 dữ kiện #16: CÓ W1 hợp lệ
  (W1c) — lần đầu kể từ đợt 202.
- **Nợ cũ:** F-203-T4-1 → KHÔNG tái diễn (3/3
  attempt exit=0, 20/20, 0 wedged); F-203-T4-2
  → F-204-T4-2 (chậm toàn lượt trở lại ở att2,
  nhưng lần này CÓ tải); F-203-T4-3 →
  F-204-T4-3 (B2 spike tự-tải tiếp diễn, cả 2
  attempt đầu); F-203-T4-4 → F-204-T4-4 (chồng
  lấn W1 tiếp diễn, cả 3 cửa sổ); F-203-T4-5 →
  F-204-T4-5 (RAM thấp kéo dài); F-203-T4-6 →
  F-204-T4-6 (live ĐẠT trở lại); F-202-T4-2 →
  ĐÃ ĐƯỢC QUYẾT (m)-202/(m)-203: DEF §5 n≥4,
  attempt3 đợt này là minh chứng đầu tiên n≥4
  ĐẠT TRÊN LƯỢT HỢP LỆ (n=6, p=0,000088) nên
  ĐƯỢC cộng dồn; F-201-T4-5 → đứng
  (launch-test chỉ với --launch-test);
  F-200-T4-1 → KHÔNG tái diễn (chờ repair theo
  thiết kế, gate0 T5 có sau đó); F-200-T4-4 →
  KHÔNG tái diễn dạng ghi file (waiter T8 0
  dòng trong W1 — nhưng waiter CÓ MẶT trong ps
  cả 3 attempt, khác đợt 203); F-199-T4-1 →
  KHÔNG tái diễn (header deadline đúng 07:30Z,
  test poll sạch); F-199-T4-4 → KHÔNG tái diễn
  (0 Chrome trong W1 lúc ps-before); F-199-T4-7
  → KHÔNG tái diễn ((c2) attempt3=6 — lượt hợp
  lệ có seq mới); F-199-T4-8 → KHÔNG tái diễn
  (0 reboot trong phiên); F-199-T4-10 → KHÔNG
  tái diễn (blockers=0 ở cả 3 poll mở cửa);
  F-199-T4-11 → KHÔNG tái diễn (0 file
  round203-* ghi trong W1).

## 7. P3' cộng dồn (MỚI — 57 lượt hợp lệ tổng; 45 lượt kỷ stall) + helper đọc sổ + ghi chú DEF/GAP

- **P3' cộng dồn sau đợt 204 (MỚI):
  P1 249/253, P2 244/244, P3-A1 213/253, P3'
  211/225 occurrence = 151/154 distinct-seq, P7
  147/147** (57 lượt hợp lệ tổng — #72 CÓ lượt
  hợp lệ attempt3 nên CỘNG 6 seq; 45 lượt trong
  kỷ stall từ đợt 139 theo `valid_rounds_p3`
  của sổ đề xuất). Cơ sở: cộng dồn chỉ tính trên
  các lượt yên HỢP LỆ.
- **Đóng góp lượt #72 (attempt3, HỢP LỆ): (c2)
  [172, 195, 246, 296, 420, 471]** — P1 ĐÚNG 6/6,
  P2 ĐÚNG 6/6, P3-A1 ĐÚNG 6/6 (p=0,000088),
  P3' ĐẠT 6/6, P7 ĐÚNG — **3 seq MỚI được cộng:
  [172, 246, 296]** (195/420/471 đã có trong
  sổ). Sổ đề xuất as-of-204 md5 `290cd88c`
  (`distinct-seq-ledger-204-proposed.json` —
  sổ gốc as-of-202 KHÔNG đổi).
- **Không được cộng (lượt không hợp lệ):**
  Attempt1 (c2) [121, 121, 170, 340, 362] — P1
  ĐÚNG 5/5, P2 ĐÚNG 5/5, P3-A1 SAI 2/5
  (p=0,42), P3' 3/5, P7 ĐÚNG — NHƯNG attempt
  không hợp lệ (B1/B2/B5 vi phạm) nên KHÔNG
  cộng. Attempt2 (c2)=0 — không có gì để cộng.
- **DEF §5 (quyết (m)-202, (m)-203) — ÁP DỤNG
  ĐỢT 204:** P3-A1 cấp lượt yêu cầu n≥4 cho phán
  p<0,01. Attempt3: n=6, 6/6 đóng băng-tại-tick,
  p=0,000088 < 0,01 → **ĐÚNG — LẦN ĐẦU ĐẠT TRÊN
  LƯỢT HỢP LỆ** (minh chứng quy tắc n≥4 đúng ở
  mức cộng dồn thật; attempt2 đợt 203 chỉ đạt ở
  mức quan sát). Attempt1: n=5, 2/5 đóng băng-
  tại-tick, p=0,42 → **SAI (quan sát)** — nhưng
  attempt không hợp lệ nên không cộng, không
  ảnh hưởng sổ. Attempt2: n=0 → **KHÔNG CÓ GÌ
  ĐỂ PHÁN** (không phải SAI, không phải ĐÚNG).
  P1 cấp lượt vẫn theo DEF §3 (p<0,01 với n≥3):
  attempt3 P1 ĐÚNG (n=6, p=0,000010); attempt1
  P1 ĐÚNG ở mức quan sát (n=5, p=0,00017).
- **Labellag (b) — CHUỖI TRƯỚC #72 = 0; #72
  (lượt hợp lệ, 0 occ ≥5f) → chuỗi 0 occ 0 → 1
  (ĐỀ XUẤT)** — tiền lệ #70 đợt 202 (chuỗi
  2 → 3 khi lượt hợp lệ 0 occ).
- Chuỗi median tickCost 57 lượt (MỚI — thêm
  47,0 của attempt3): 49,5 / 40,0 / 52,0 /
  47,5 / 44,0 / 54,0 / 40,0 / 56,0 / 39,5 /
  40,0 / 58,0 / 59,0 / 41,0 / 47,0 / 49,0 /
  55,0 / 58,0 / 60,0 / 39,0 / 60,0 / 40,0 /
  41,0 / 41,0 / 44,5 / 44,0 / 44,0 / 42,0 /
  53,0 / 57,0 / 43,0 / 59,0 / 56,0 / 53,5 /
  40,0 / 43,0 / 46,0 / 44,5 / 41,0 / 46,0 /
  50,0 / 45,0 / 49,5 / 44,0 / 50,0 / 44,0 /
  43,5 / 45,0 / 39,0 / 42,0 / 42,0 / 53,0 /
  47,0 / 55,0 / 55,0 / 50,5 / 52,0 / 47,0 ms
  (tổng 2720,5; TB 47,7 ms; min 39,0, max 60,0;
  0 lượt vượt 60).

## 8. Chờ quyết parent / nợ đợt 205

- **(a) #72 CÓ LƯỢT HỢP LỆ (attempt3 — 1/3 attempt
  hợp lệ) — CHUỖI LƯỢT YÊN HỢP LỆ 0 → 1 (ĐỀ XUẤT
  — parent quyết cuối).** Chân lượt yên cho chuỗi
  FULL PASS **CÓ đợt này** (attempt3 hợp lệ trên
  #137; FULL PASS thuộc parent/T10 quyết cuối —
  chân O8 2/3 theo T01-204, chân harness thuộc
  T8-204).
- **(b) Live-check #23 ĐẠT (ĐỀ XUẤT) — chuỗi live
  ĐẠT 0 → 1. T9-204 xác nhận độc lập sau.**
- **(c) P3' cộng dồn MỚI 57 lượt: P1 249/253,
  P2 244/244, P3-A1 213/253, P3' 211/225 =
  151/154, P7 147/147:** sổ đề xuất as-of-204
  md5 `290cd88c` (3 seq mới [172, 246, 296]).
  **Chờ parent/T10 quyết:** ghi nhận thăng cấp
  sổ (sổ gốc as-of-202 giữ nguyên tới khi parent
  chấp nhận).
- **(d) BOOT ĐO a7ca9a1b (btime 05:20:43Z; số
  hiệu #137 ứng viên — T01-204 survey 9 nguồn
  tươi; gap #136→#137 = 15.050 s; marker 85, 86
  nếu #135 xác nhận — parent ĐÃ QUYẾT (e)-203,
  87 nếu #136 xác nhận). POSTBOOT_PASS MỚI
  05:51:57Z (poll=0, replay-đầy-đủ, lists 71)
  — caveat (b1)/(b2) thuộc parent quyết
  (c)-204. (m) #137 THÔ 0 (T01-204); phân loại
  CUỐI thuộc T2-204; parent quyết (e)-204.
  0 reboot trong phiên đo.
  (m) a7ca9a1b THÔ 0 (T2-204); INSIDE (T2-204).**
- **(e) PRE-FLIGHT CHECK (quyết (t) đợt 158)
  TIẾP TỤC CHỨNG MINH HIỆU QUẢ — giữ làm quy
  tắc đứng.** Đợt này test poll sạch (0 chuỗi
  deadline sót), check-only FAIL lúc mở do
  replay chưa xong (chờ theo thiết kế, khác đợt
  200), gate0 T5 có sau repair.
- **(f) POSTBOOT_PASS MỚI 05:51:57Z (poll=0,
  replay-đầy-đủ) trên boot đo a7ca9a1b.
  Tổng boot không cờ GIỮ NGUYÊN nếu parent
  chấp nhận (T01/T2-204 phán cuối).**
- **(g) RAM 0 poll <500 MB toàn phiên (min 711
  MB); sampler att1 RAM min 477 MB (1 mẫu <500),
  att2 min 875 MB, att3 min 1287 MB — không có
  episode RAM <500 MB trong W1c (lượt hợp lệ);
  giao T9-204 phán (nếu có).**
- **(h) (m) #137 (T2-204); INSIDE (T2-204);
  POSTBOOT_PASS mới 05:51:57Z (T56-204); số
  hiệu a7ca9a1b (T01-204 xác minh — parent
  quyết (e)-204); OUTAGE phán cuối T7-204;
  auto-trigger lần FIRE thật đầu tiên — VẪN
  CHƯA XẢY RA (T9-204); B2 dữ kiện #16 (BẢN
  NÀY); (m) #56 / mù hole-recheck / prune /
  headroom / ENOSPC / 84l10 / 86n2-P1 / B2 live
  sạch (T2/T7/T9-204 phán — T4 không nắm số
  chạy); E-247 kết cục (T9-204); run kết cục
  (T7-204 — run 213 TIMEOUT, run 214 FAILED,
  run 215 RUNNING là lượt cron đợt 204).
  Đính chính (r)-203: đợt 204 mở ở run 215,
  KHÔNG phải run 214.**
- **(i) B2 DỮ KIỆN #16: CÓ W1 HỢP LỆ (W1c).
  Luật B2 KHÔNG TÁCH vẫn đứng cho tới khi
  parent quyết — T4 KHÔNG tự quyết tách.
  Auto-trigger LIVE chạy trong cả 3 cửa sổ
  attempt, 0 FIRE** — lần FIRE thật đầu tiên
  vẫn chưa xảy ra; T9-204 verify end-to-end khi
  có FIRE.
- **(j) Đối chiếu waiter/O8 (T8):** T4 gate MỞ
  3 lần đợt này (attempt1/2/3) → **1 lượt yên
  hợp lệ #72 cho chuỗi FULL PASS.** O8 T01 trên
  #137: WebKit FAIL ×1 + PASS 21/21 + Chromium
  PASS 21/21 = 2/3 (T01-204 báo cáo — chân O8
  KHÔNG 3/3); O8 T8 + harness thuộc T8-204 báo
  cáo (waiter T8 0 dòng trong W1 — xem §3).
- **(k) F-204-T4-1 (attempt1 vi phạm 3 lớp B cùng
  lúc); F-204-T4-2 (attempt2 chậm toàn lượt CÓ
  tải — tickCost median 90,0 ms); F-204-T4-3
  (B2 spike tự-tải cả 2 attempt đầu —
  WebKitWebProces 72,3%/53,0%); F-204-T4-4
  (chồng lấn W1 cả 3 cửa sổ — 14 + 4 + 2 file);
  F-204-T4-5 (RAM thấp kéo dài); F-204-T4-6
  (live #23 ĐẠT — chuỗi live ĐẠT 0 → 1 đề xuất;
  B2 #16 CÓ W1 hợp lệ).**

## Phụ lục A — stats-204-output.txt (tóm tắt)

```
test: 1 poll, RAM 778 >=1024: 0/1, load1<2: 1/1, gate0: khong-dat=1
poller boot a7ca9a1b: 35 poll 05:45:25Z-06:17:48Z, RAM 711-3105 >=1024: 31/35
  <500: 0/35, load1<2: 20/35, load5<2: 10/35, gate0: T4-check-only=1, T5=26, khong-dat=8
  lock: co=8 (T01-204 O8 polls #3-#10), khong=27, dpkg 2->1510
TONG: 36 dong poll; RAM min=711 max=3105 >=1024: 31/36 <500: 0/36
gan-mo (3 dk load/RAM): 6 = 3 ket (#2, #3, #5) + 3 mo cua that (#27, #33, #35)
P3' (56 luot, co so as-of-202): P1 243/247 P2 238/238 P3-A1 207/247 P3' 205/219 = 148/151 P7 141/141
median 56 luot: n=56 mean=47,7 min=39,0 max=60,0 vuot-60: 0
[T4 tinh them sau attempt3 hop le — KHONG phai output script:
 P3' (57 luot): P1 249/253 P2 244/244 P3-A1 213/253 P3' 211/225 = 151/154 P7 147/147;
 median 57 luot: n=57 mean=47,7 min=39,0 max=60,0 vuot-60: 0]
```
