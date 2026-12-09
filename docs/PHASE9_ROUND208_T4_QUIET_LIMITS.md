# PHASE9_ROUND208_T4_LIMITS.md — T4 đợt 208 (RÚT GỌN, F-207-T10-10)

**Đợt:** 208. **Luồng:** T4 — đo lượt yên WebKit #76 trên boot
dca512b6 (#142 ỨNG VIÊN) — 0 LƯỢT HỢP LỆ (0/3).
**#76 KHÔNG CÓ LƯỢT HỢP LỆ:** att1 17/20 WEDGED + B2 vi phạm +
tickCost 77,0 ms; att2 20/20 NHƯNG B2 vi phạm + tickCost 79,0 ms;
att3 20/20 + B1–B5 ĐẠT 5/5 NHƯNG tickCost 80,0 ms > 60.
Chuỗi lượt yên hợp lệ GIỮ 0 (ĐỀ XUẤT) — đã 0 từ #73 (đợt 205);
đợt thứ 4 liên tiếp 0 lượt hợp lệ.
**BOOT ĐO: dca512b6 (btime 18:27:55Z; #142 ỨNG VIÊN — T01-208
xác nhận số hiệu).** Reboot 18:27:55Z GIỮA ĐỢT: poller cũ chết
theo reboot (13 poll trên #141, 0 attempt); poller mới khởi
động lại 18:32:24Z trên boot mới, poll lại từ #1. POSTBOOT #142
CÓ (T56-208 — gate0=T5 từ poll #8 instance 3). 0 reboot trong
phiên đo trên boot mới.
**LIVE-CHECK #27: KHÔNG ĐẠT (ĐỀ XUẤT)** — không có cửa sổ hợp
lệ, chuỗi live ĐẠT GIỮ 0. B2 dữ kiện #20: W1a 23 spike, W1b 21,
W1c 0 spike. Auto-trigger 0 FIRE cả 3 cửa sổ.
**P3' KHÔNG ĐỔI — 57 lượt:** P1 249/253, P2 244/244, P3-A1
213/253, P3' 211/225 occ = 151/154 distinct-seq, P7 147/147.
Sổ as-of-206 md5 `290cd88c` KHÔNG ĐỔI. Labellag (b): 0 occ cả
3 attempt — chuỗi 0 occ GIỮ 0 (ĐỀ XUẤT).
**CÂY KHÔNG ĐỔI — ccaf93b2** (preview.tsx, 37/37 poll + 3
attempt, 0 lần đổi).
**W1-ACTIVE: tạo/xóa đúng cả 3 attempt** (xóa 18:45:23Z /
18:52:53Z / 18:59:29Z). Đường đầy đủ:
`hidden_files/round208-t4/W1-ACTIVE` (KHÔNG phải
`~/workspace/repo-1/W1-ACTIVE` — kiểm CẢ HAI đường trước mọi
việc nặng + lúc đóng; cả hai đều KHÔNG còn).
**FULL PASS: chân lượt yên KHÔNG CÓ** (0 lượt hợp lệ #76; chân
O8 + harness thuộc T8-208 — O8-208 CHƯA CHẠY lúc T4 đóng).
**Ngày:** 28/11/2026 (lượt cron 00:35 +07 29/11 = 17:35:51Z).

## 0. Verdict tổng

- **#76 KHÔNG CÓ LƯỢT HỢP LỆ (0/3).** Ngân sách dùng 3/3;
  poller thoát 19:00:03Z. Chuỗi lượt yên hợp lệ GIỮ 0 (ĐỀ
  XUẤT). **1 attempt wedged** (att1 — lần đầu wedged kể từ
  #73; #74/#75 đều 20/20).
- **(c2) quan sát (KHÔNG cộng dồn): att1 (c2)=0; att2 (c2)=0;
  att3 (c2)=1 seq [288] (ĐÃ CÓ trong sổ — không phải seq mới;
  đề xuất nếu hợp lệ: distinct 151/154 KHÔNG ĐỔI, occ 211/225
  → 212/226; P1 YẾU 1/1, P3-A1 1/1 (n=1 <4 nên CHƯA KẾT LUẬN
  theo DEF §5), P3' ĐẠT 1/1 (stall 7), P7 ĐÚNG).**
- **Labellag (b): 0 occ ≥5f cả 3 attempt.** Chuỗi 0 occ GIỮ 0.
- **B2 #20: W1a 23 / W1b 21 / W1c 0 spike** (b2watch; sampler
  T4 khớp từng cửa sổ: max 5,02/5,50/1,43). **Live #27 KHÔNG
  ĐẠT (ĐỀ XUẤT).**
- **0 VI PHẠM PHÍA T4** (không script nặng trong lúc gate0wait;
  không probe dpkg; launch-test riêng KHÔNG chạy — F-201-T4-5
  đứng). Chồng lấn trong W1: **W1a 6 file** (T56 harness-end +
  stdout + resume.sh; T2.done 18:44:10Z — F-208-T4-2; T10
  progress.md 18:45:17Z) + append ×23; **W1b 7 file** (T56
  chunk3.out + resume-end/start + stdout; P3 watcher2.out +
  driver2.out + run-normal-after-w1.sh) + append ×21; **W1c
  2 file** (T56 resume4-end.txt đúng giây mở cửa + stdout; P3
  driver2.out) + append ×0 — giao (p)-208. **T8 waiter: 0
  dòng trong W1** (KHÔNG VI PHẠM — xem §3).
- **Cờ:** `hidden_files/round208-t4.done` viết lúc đóng, CÓ NỘI
  DUNG. **Boot lúc viết cờ là dca512b6 — CÙNG boot đo.**

## 0b. Pre-flight (quyết (t) đợt 158; ghi ở preflight-208.txt)

- md5 khớp hệt đợt 207: b.json `078938cf`, probe `4291e539`,
  vite T4 `e3e874e1`, sổ as-of-206 `290cd88c`. Tree lúc mở:
  preview.tsx `ccaf93b2` — KHÔNG ĐỔI cả đợt.
- 10/10 analyzer; `bash -n` OK 5 script; `py_compile` OK 12 py
  + copy script; media `stripes-nonperiodic.mp4` có mặt; không
  `vite.lock`, không `attempt-done-*`. Playwright-core (npm):
  KHÔNG tìm thấy (như đợt 207).
- Deadline epoch: `2026-11-28 19:30:00 UTC` → **1795894200**
  (hạn cờ ~20:00Z, hạn cứng 20:35:51Z); test poll header đúng
  `19:30:00Z` — 0 chuỗi sót (F-199-T4-1 KHÔNG tái diễn).
- Copy-forward 207 → 208 (python thay thế có neo, KHÔNG sed
  global): deadline 16:30Z → 19:30Z; hạn cờ/cứng → 20:00Z /
  20:35:51Z; T5FLAG chính `round208-t56/` + fallback
  `round207-t56/`; `T4-207a` → `T4-208a`; `WebKit #75` → `#76`;
  glob `round206-*` → `round207-*`. 0 lỗi neo. WIRE p1p3p7 ĐÃ
  CÓ SẴN trong run-analyzers-208.sh — chỉ assert (1 lần).
  W1-ACTIVE ĐÃ WIRE vào run-attempt-208.sh; kiểm CẢ HAI đường
  trước mọi việc nặng — cả hai KHÔNG TỒN TẠI lúc mở.
- `cp` (KHÔNG `cp -a` — tránh EPERM F-170-T4-1): chỉ copy 22
  file làm việc. Freeze check: `round207-t4` 0 file mtime ≥
  17:35:51Z (đợt 208 mở).
- **GATE0 LÚC MỞ: CHƯA ĐẠT.** Không cờ T5 nào cho #141 (cờ
  chính round208-t56 CHƯA CÓ; fallback round207-t56 là cờ #140
  — gate0 đòi boot_id khớp + mtime ≥ btime nên KHÔNG tính);
  check-only FAIL lúc mở (thiếu 11 package, apt replay đang
  chạy — xem §4). F-200-T4-1 KHÔNG tái diễn.
- F-201-T4-5 đứng (launch-test chỉ với cờ `--launch-test`;
  launch-test riêng KHÔNG chạy). X11 lúc mở: `/tmp/.X11-unix/`
  TRỐNG (khác đợt 207: có X193). RAM lúc mở ~855–1046 MB;
  load1 tăng vọt 7–13 trong lúc apt replay + P1 render.
- T9-208 đã chạy lúc T4 mở poller mới (b2watch + sampler +
  live, khởi động lại 18:30Z sau reboot). T56-208 respawn
  watcher sau reboot; POSTBOOT #142 CÓ từ poll #8 instance 3.
- DEF §5 (quyết (m)-202, (m)-203): P3-A1 cấp lượt cần n≥4;
  n<4 là CHƯA KẾT LUẬN. Áp dụng cho att3 (n=1).
- F-176-T4-2 / F-185-T4-2: KHÔNG TÁI DIỄN.

## 1. Poller — 37 dòng poll thật (1 test + 36), 2 instance, 1 reboot, 3 lần cửa mở

- **Test (POLL_TEST=1), 1 poll, boot 77a13500 (18:18:36Z):**
  RAM 1116 MB, load1 9,00/load5 4,01, lock=khong, blockers=0,
  gate0=khong-dat, postboot_exit=1, apt=1, dpkg 2 →
  **TEST-POLL-OK exit 7 đúng thiết kế.**
- **Instance 2 — boot 77a13500 (#141), 13 poll
  (18:18:52–18:28:05Z), 0 lần cửa mở:** RAM 497–1978 MB,
  ≥1024: 8/13; <500: 1/13 (poll #3, 933 MB); load1<2: 0/13;
  load5<2: 0/13; gate0 khong-dat=13 (không cờ T5 cho #141 +
  check-only FAIL); lock=khong 13; blockers>0: 3 poll; apt=1
  cả 13; dpkg 2→2. **Poller CHẾT theo reboot 18:27:55Z**
  (poll cuối #13 18:28:05Z; 0 attempt trên #141).
- **REBOOT 18:27:55Z — boot mới dca512b6 (#142 ỨNG VIÊN).**
  Poller mới khởi động lại 18:32:24Z (setsid + nohup), poll
  lại từ #1. 13 poll trên #141 KHÔNG tính vào đợt đo #76.
- **Instance 3 — boot dca512b6, 23 poll (18:32:24–18:55:44Z),
  3 lần cửa mở:** RAM 1517–3391 MB, ≥1024: 23/23; <500: 0/23;
  load1<2: 13/23; load5<2: 3/23 (cửa mở nhờ load5 vừa dưới 2:
  1,87/1,88/1,88); gate0: T5=16 (từ poll #8 — POSTBOOT #142),
  T4-check-only=3 (poll #5–#7), khong-dat=4 (poll #1–#4);
  lock=khong 23; blockers=0 cả 23; apt>0: 6 poll đầu (replay
  cài nốt tới dpkg 1510); dpkg 612→1510.
- **Cửa mở 3 lần (instance 3):** poll #14 18:42:14Z (RAM 1573
  MB, load1 1,09, load5 1,87) → att1; poll #19 18:49:03Z
  (RAM 1965 MB, load1 0,96, load5 1,88) → att2; poll #23
  18:55:44Z (RAM 2209 MB, load1 0,94, load5 1,88) → att3.
  Poller thoát sau att3 không hợp lệ lúc 19:00:03Z (hết ngân
  sách 3/3).
- **Phân rã 37 dòng poll:** RAM≥1024: 32/37; RAM<500: 1/37;
  load1<2: 13/37; load5<2: 3/37; "gan-mo": 3 = 0 kẹt + 3 mở
  cửa thật. gate0: T5=16, T4-check-only=3, khong-dat=18.
  blockers>0: 3 poll (đều instance 2). apt>0: 20 poll.
- **0 reboot trong phiên đo trên boot mới.**

## 2. Attempt — 3 attempt, 0 lượt hợp lệ

- **att1-dca512b6: 17/20 WEDGED (exit=2) + B2 VI PHẠM +
  tickCost 77,0 ms — KHÔNG hợp lệ.** Marker 18:42:14Z →
  attempt-done 18:45:23Z (inner-end 18:45:17Z, probe_exit=2;
  W1-ACTIVE xóa 18:45:23Z). JSON 2.077.492 B (partial); flip
  wallMs 34.414 ms. tickCost n=364 median **77,0** p90 100,0
  max 206 min 30; hậu flip+2000ms n=257 median 78,0. tBlend
  gap median 118,0 (p90 196,0, max 2649). BlendTick/pass 17,2;
  rAF/pass median 27 (22–33). webkit=27,2, pageErrs=[].
  **B: B1 ĐẠT** (load5 cuối 2,46); **B2 VI PHẠM** (load1_max
  5,02); B3 ĐẠT; **B4 ĐẠT** (dpkg delta 0); **B5 ĐẠT** (RAM
  min 1119 MB, 0 mẫu <500; 0/88 mẫu <1024). **(c2)=0.
  Labellag (b): 0 occ ≥5f.** Perpass: pass 1 median 69,5 ms
  (load1 mean 1,45). Cả 3 fetch (tickCost, blendTick,
  c2DrawLog) TIMEOUT 30 s sau pass 17 — trang wedged, probe
  tự thoát sau khi ghi partial JSON.
- **att2-dca512b6: 20/20 (exit=0) + B2 VI PHẠM + tickCost
  79,0 ms — KHÔNG hợp lệ.** Marker 18:49:03Z →
  attempt-done 18:52:53Z (inner-end 18:52:45Z, probe_exit=0;
  W1-ACTIVE xóa 18:52:53Z). JSON 2.442.682 B; flip wallMs
  34.414 ms. tickCost n=423 median **79,0** p90 102,0 max 178
  min 30; hậu flip+2000ms n=323 median 77,0. tBlend gap median
  124,0 (p90 205,0, max 3060). BlendTick/pass 16,6; rAF/pass
  median 27 (23–35). webkit=27,2, pageErrs=[].
  **B: B1 ĐẠT** (load5 cuối 2,37); **B2 VI PHẠM** (load1_max
  5,50); B3/B4/B5 ĐẠT (B4 dpkg delta 0; B5 RAM min 1129 MB,
  0 mẫu <500). **(c2)=0. Labellag (b): 0 occ ≥5f.** Perpass:
  pass 1 median 83,0 ms (load1 mean 1,15); pass 20 median
  80,0 ms (load1 mean 5,44 — spike cuối lượt).
- **att3-dca512b6: 20/20 (exit=0) + B ĐẠT 5/5 NHƯNG tickCost
  80,0 ms > 60 — KHÔNG hợp lệ.** Marker 18:55:45Z →
  attempt-done 18:59:29Z (inner-end 18:59:25Z, probe_exit=0;
  W1-ACTIVE xóa 18:59:29Z). JSON 2.352.845 B; flip wallMs
  31.473 ms. tickCost n=416 median **80,0** p90 104,5 max 202
  min 30; hậu flip+2000ms n=294 median 81,0. tBlend gap median
  125,0 (p90 223,6, max 3211). BlendTick/pass 16,2; rAF/pass
  median 25 (18–34). webkit=27,2, pageErrs=[].
  **B 5/5 ĐẠT:** B1 (load5 cuối 1,41); **B2 (load1_max 1,43)**;
  B3; B4 (dpkg delta 0); **B5 (RAM min 1186 MB, 0 mẫu <500)**.
  **(c2)=1 seq [288]** (coverage 1/1) → P1 YẾU 1/1 (p=0,419);
  P3-A1 1/1 (p=0,325 — n=1 <4 nên CHƯA KẾT LUẬN theo DEF §5);
  **P3' ĐẠT 1/1** (stall 7); **P7 ĐÚNG** (0 entry trễ ≥+1f;
  đối chứng 0/293). **Seq 288 ĐÃ CÓ trong sổ** (đề xuất nếu
  hợp lệ: distinct 151/154 KHÔNG ĐỔI, occ 211/225 → 212/226).
  **Labellag (b): 0 occ ≥5f.** Perpass: pass 1 median 71,0 ms
  (load1 mean 1,17); pass 20 median 88,0 ms (load1 mean 0,42
  — gần như rảnh mà vẫn 88 ms). **Att3 là bằng chứng
  sạch-nhưng-chậm thứ ba liên tiếp** (xem §6).
- **Ngân sách dùng 3/3; poller thoát 19:00:03Z.**

## 3. B2 / live / chồng lấn / W1-ACTIVE

- **B2 DỮ KIỆN #20: W1a 23 spike, W1b 21 spike, W1c 0 spike**
  (b2watch T9; max 5,02/5,50/—; sampler T4 khớp từng cửa sổ:
  load1_max 5,02/5,50/1,43). **W1c là cửa sổ B2 sạch đầu tiên
  kể từ att3 #74** (B 5/5). T4 chỉ báo số, KHÔNG tự quyết tách.
- **Nguyên nhân spike (xem F-208-T4-3):** chrome P3-206 longA
  (pid 225366, 31,1% CPU đợt 207) **ĐÃ CHẾT theo reboot #142**
  — không còn trong ps-before/after cả 3 attempt;
  privsep-test-fu đợt 207 cũng không còn. Không có process
  nặng của luồng khác trong ps-before/after att1/att2 (chỉ
  vite + WebKit/MiniBrowser của chính T4 + sampler T9). Spike
  att1/att2 nhiều khả năng là tự-tải — T4 không phân bổ % CPU
  theo process vì ps snapshot không có cột CPU (ghi nhận giới
  hạn phương pháp).
- **AUTO-TRIGGER LIVE — 0 FIRE CẢ 3 CỬA SỔ** (T9-208,
  `dry_run=False guard=6291456 consec=2`). W1a 3 mẫu (load1
  3,70/3,70/2,33; avail max 1.413.388 kB); W1b 4 mẫu (0,89/
  3,80/4,14/2,24; avail max 1.694.104 kB); W1c 4 mẫu (1,31/
  0,57/0,72/1,38; avail max 1.808.436 kB) — tất cả
  trigger=watch, consec=0: **0 FIRE / 0 WOULD-FIRE.** Max
  avail mọi cửa sổ < guard 6.291.456 kB. (Tổng mẫu live 44 lúc
  kiểm; T9-208 xác nhận độc lập sau — T9 chưa đóng lúc T4 đóng.)
- **LIVE #27: KHÔNG ĐẠT (F-208-T4-4, ĐỀ XUẤT — chuỗi live ĐẠT
  GIỮ 0).** Áp ĐÚNG định nghĩa (p)-192 như #25/#26 — **KHÔNG
  CÓ cửa sổ hợp lệ** (att1 wedged + B2, att2 B2, att3 tickCost
  > 60) nên KHÔNG ĐẠT — W1c B2 sạch (0 spike) + 0 FIRE cũng
  không cứu được vì attempt3 tickCost vi phạm cổng 60 ms.
- **W1-ACTIVE: tạo/xóa đúng cả 3 attempt** (18:42:14Z→
  18:45:23Z; 18:49:03Z→18:52:53Z; 18:55:45Z→18:59:29Z; xóa
  ngay sau LOCKV2 trả về; trap EXIT dự phòng). **Kiểm lúc
  đóng (cả hai đường): file KHÔNG còn.**
- **CHỒNG LẤN (mtime, loại round208-t4; append daemon kiểm bằng
  nội dung; giao (p)-208):**
  **W1a (18:42:14–18:45:23Z) — 6 file:** `round208-t56/
  harness-end.txt` 18:42:18Z + `round208-t56/
  harness-run-208-stdout.log` append (MONITOR-END 18:42:15Z)
  + `round208-t56/run-harness-208-resume.sh` 18:43:25Z (T56 —
  harness (A) chunk 3 DỪNG đúng luật vì gate mở/lock T4 giữ;
  chỉ marker kết thúc + script resume + log append rơi vào
  W1a) + `round208-t2.done` 18:44:10Z (T2 — F-208-T4-2) +
  `round208-t10/progress.md` 18:45:17Z (T10 — đúng giây
  inner-end) + `round208-t9/b2-spikes.log` append ×23 (T9
  daemon) + sampler append (T9 daemon).
  **W1b (18:49:03–18:52:53Z) — 7 file:** `round208-t56/
  chunk3.out` 18:49:05Z (kết quả chunk 61-90 PASS=30 — chunk 3
  chạy TRƯỚC W1b, file kết quả ghi vào 2 s sau khi W1b mở) +
  `round208-t56/harness-resume-end.txt` +
  `round208-t56/harness-resume-start.txt` (cả hai 18:49:11Z;
  resume bắt đầu 18:47:19Z, chunk 4 DỪNG đúng luật — chỉ marker
  + log resume rơi vào W1b) + `round208-t56/
  harness-resume-208-stdout.log` append + `round208-p3/
  watcher2.out` 18:49:30Z (P3 kiểm W1, thấy W1-ACTIVE đang mở
  — log kiểm tra tuân thủ) + `round208-p3/driver2.out`
  18:52:27Z + `round208-p3/run-normal-after-w1.sh` 18:52:22Z
  (P3 TẠO script chờ W1 đóng rồi mới chạy watcher — file
  script được tạo TRONG W1b) + `b2-spikes.log` append ×21 +
  sampler append (T9 daemon).
  **W1c (18:55:45–18:59:29Z) — 2 file:** `round208-t56/
  harness-resume4-end.txt` 18:55:45Z (đúng giây W1c mở —
  chunk 4 (91-120) chạy 18:53:54–18:55:39Z, TRƯỚC khi W1c mở,
  PASS 30/30; chỉ marker kết thúc resume rơi vào đúng giây mở
  cửa) + `round208-t56/harness-resume4-208-stdout.log` append
  (MONITOR-END 18:55:41Z — TRƯỚC W1c; chỉ mtime file rơi vào
  W1c) + `round208-p3/driver2.out` 18:57:57Z (P3 kiểm W1 —
  log kiểm tra tuân thủ) + `b2-spikes.log` append ×0 + sampler
  append (T9 daemon).
  **Caveat:** vite-lock-v2.log chỉ hiện mtime cuối nên lần ghi
  ở cuối W1a/W1b không thấy bằng mtime — T4 ghi nhận từ nội
  dung log, không giấu. **0 file round207-* nào bị sửa trong
  cả 3 W1.** **T8 waiter: 0 dòng trong W1** (log
  `repo-1/hidden_files/round208-t8/smoke/wait-t4-t5.log`, 35
  dòng; poll 18:42:10Z trước W1a 4 s, 18:46:10Z sau W1a,
  18:55:10Z trước W1c 35 s — KHÔNG VI PHẠM, tiền lệ
  (p)-203/204/205/206/207). **T56-208 KHÔNG prune đợt này**
  (không có file prune tới lúc T4 đóng — đối chiếu lại khi T56
  đóng; F-207-T56-2 không tái diễn). Sampler live T9 trong W1
  là daemon đứng — theo (p)-200 KHÔNG VI PHẠM.
- **T56 REPAIR — 0 CHỒNG TRONG W1** (POSTBOOT_PASS dca512b6
  ghi TRƯỚC marker đầu 18:42:14Z — poll #8 instance 3,
  18:37:41Z; dpkg delta 0 cả 3 cửa sổ; apt=0 ở cả 3 poll mở
  cửa — tiền lệ (p)-199). `run-analyzers-208.sh` chạy NGOÀI
  cửa sổ cả 3 lần.

## 4. Replay/postboot + reboot #142

- **Boot #141 77a13500 (btime 16:21:32Z; ĐÃ XÁC NHẬN theo
  (e)-207, marker 90):** T4 mở poller 18:18:51Z, 13 poll, 0
  attempt; **reboot 18:27:55Z** giết poller + mọi process
  đợt 208 (T9 daemon khởi động lại 18:30Z; T8 waiter log
  APPEND sau reboot — như F-207-T8-3). (m) #141 FINAL thuộc
  T2-208 + parent (theo (f)-207: #141 THÔ 0, requeue +52,211 s).
- **Boot #142 dca512b6 (btime 18:27:55Z; ỨNG VIÊN — T01-208
  xác nhận số hiệu; parent quyết (e)-208). POSTBOOT #142 CÓ**
  (T56-208: round208-t56/POSTBOOT_PASS, T4 thấy PASS từ poll
  #8 instance 3, 18:37:41Z). **Gate0 dùng T5 từ poll #8**
  (poll #5–#7 dùng check-only dự phòng, PASS). Check-only:
  FAIL lúc mở (thiếu 11 package, apt replay đang chạy) → PASS
  từ poll #5 instance 3 (18:35:25Z) → PASS suốt phiên đo.
  F-200-T4-1 KHÔNG tái diễn.
- **Apt replay trên boot mới:** dpkg.log 612 → 1510 dòng trong
  lúc poller chạy (cài nốt tới đủ bộ 1510 như #140); apt=0 từ
  poll #7 instance 3. T5-208 repair: GST symlink lại debroot
  (269 file) trên #141; trên #142 selfcheck T8-208 18:32:04Z
  ghi lib 6/6 CÓ, GST plugin dir 32 file .so (khác #141 lúc
  16:25Z: 6/6 THIẾU, 0 plugin — xem §9).
- **Watcher-208:** respawn sau reboot (T56-208); khoảng
  không-watcher sau reboot #142 ≈ 2–3 phút (T9 daemon khởi
  động lại 18:30Z; watcher T56 xem T56-208).
- **Run 219 = run của đợt 208** (mở lượt cron 00:35 +07 29/11
  = 17:35:51Z; kết cục thuộc T7-208).

## 5. Bằng chứng + files

- **LIMITS này:** `docs/PHASE9_ROUND208_T4_QUIET_LIMITS.md`.
- **Script snapshot để stage (trong repo `apps/web/scripts/` —
  md5 khớp bản làm việc ở `hidden_files/round208-t4/`):**
  `poll-wait-t4-208.sh`, `run-attempt-208.sh`,
  `run-analyzers-208.sh`, `distinct-seq-208.py`.
  **KHÔNG stage lại probe** (byte-identical đợt 148–208, md5
  `4291e539`), **`t4-attempt-inner.sh` / `check-classb-t4.sh`**
  (theo mẫu 149–207: chỉ stage 4 script trên), **`b.json`**
  (md5 `078938cf`) và **`stats-208.py`** (helper làm việc).
- **Script làm việc (hidden_files, không stage):** 5 script T4 +
  10 analyzer `analyze-t4-*.py` + `vite.t4-temp.config.mjs` +
  `b.json` + probe + `tree-md5.txt` (ccaf93b2) + `stats-208.py`
  + `distinct-seq-208.py` + `distinct-seq-ledger.json`
  (as-of-206, md5 `290cd88c` — KHÔNG ĐỔI) +
  `distinct-seq-ledger-207.json` (cơ sở as-of-207) +
  `distinct-seq-ledger-208-proposed-att3.json` (đề xuất att3:
  distinct 151/154 KHÔNG ĐỔI, occ 211/225 → 212/226; seq 288
  ĐÃ CÓ trong sổ) + `preflight-208.txt` +
  `preflight-postboot-208.log` + `round208-t4-copy.py` +
  `windows.md` + `s1-diagnosis-208.md` (chẩn đoán S1 FAIL O8
  đầy đủ — xem §9).
- **Log/evidence (hidden_files/round208-t4/, không stage):**
  `poll-t4.log` (37 dòng poll + 3 lần CỬA MỞ #14/#19/#23
  instance 3), `poll-t4.nohup.log` + `poll-t4.nohup2.log`
  (poller instance 3), `poll-test-208.log` (1 test poll +
  TEST-POLL-OK exit 7), `chain-t4.log` (start poller ×2 +
  reboot + 3 lần CỬA MỞ + 3 attempt + poller thoát 19:00:03Z),
  `postboot-t4-208-gate0wait-*.log` (check-only mỗi 4 poll),
  `stats-208-output.txt`, `windows.md` (3 cửa sổ W1a/W1b/W1c),
  `preview-b-f3-flip-webkit-t4-attempt1-dca512b6.json`
  (2.077.492 B, 17/20 WEDGED),
  `preview-b-f3-flip-webkit-t4-attempt2-dca512b6.json`
  (2.442.682 B, 20/20),
  `preview-b-f3-flip-webkit-t4-attempt3-dca512b6.json`
  (2.352.845 B, 20/20),
  `load-mid-t4-attempt*-dca512b6.log` (sampler n=88/107/107),
  `analyze-t4-attempt*-dca512b6-*.txt` (10 file mỗi attempt —
  gồm `p1p3p7` chạy TỰ ĐỘNG),
  `coverage-check-attempt*-dca512b6.txt` (att1 (c2)=0; att2
  (c2)=0; att3 1/1), `classb-t4-attempt*-dca512b6.txt`,
  `ps-before/after-t4-attempt*-dca512b6.txt`,
  `dpkg-lines-before-` + `apt-history-before-attempt*-*.txt`
  (B4: dpkg 1510→1510 cả 3 lần). **3 JSON attempt (0 hợp lệ).
  0 process T4 sống lúc đóng** (poller thoát 19:00:03Z; vite
  :5187 DOWN, curl 000; 0 Xvfb/MiniBrowser/WebProcess T4).

## 6. Sai số F-208-T4-1..5 + nợ cũ

- **F-208-T4-1 — #76 0 LƯỢT HỢP LỆ, ĐỢT THỨ 4 LIÊN TIẾP
  (MỚI).** #73 → #74 → #75 → #76 (0/3 cả 4 đợt). tickCost
  median 77,0/79,0/80,0 ms (4 đợt liền mọi attempt >60; chuỗi
  57 lượt hợp lệ: mean 47,7 ms, max 60,0 — 0 lượt vượt 60).
  Bằng chứng mới #76: att3 pass 20 load1 mean 0,42 mà median
  vẫn 88,0 ms; att2 pass 1 load1 mean 1,15 mà median 83,0 ms;
  att1 pass 1 load1 mean 1,45 mà median 69,5 ms. Chậm không
  gắn với cây (0 lần đổi cây) và không gắn với boot (chậm y
  hệt trên boot mới #142) — củng cố chẩn đoán F-205-T4-1
  (chậm/wedged nội tại renderer WebKit + cell 1,5 CPU chia sẻ).
  Điểm MỚI: att1 WEDGED trở lại (17/20) sau 2 đợt 20/20; att3
  B 5/5 sạch nhưng tickCost vẫn 80 ms — cổng 60 ms nay là rào
  duy nhất.
- **F-208-T4-2 — T2 .done GHI TRONG W1a (MỚI).**
  `round208-t2.done` mtime 18:44:10Z, trong W1a
  (18:42:14–18:45:23Z). T2 tự báo LIMITS 18:43:27 (trước khi
  ghi .done) — KHÔNG thấy T2 kiểm windows.md trước khi ghi
  .done (cùng mẫu P4-207, F-207-T4-2). T4 chỉ ghi SỰ KIỆN,
  KHÔNG tự phán vi phạm — parent phán (p)-208. Lưu ý: .done là
  file cờ nhỏ (cùng lớp với w1-check-mid.log của T9 — parent
  phán KHÔNG VI PHẠM ở (p)-206); khác ở chỗ .done không phải
  log kiểm tra tuân thủ và có thể chờ 2 phút sau W1c.
- **F-208-T4-3 — B2 SPIKE: CHROME P3-206 LONGA ĐÃ CHẾT THEO
  REBOOT, SPIKE VẪN CÓ (MỚI).** Chrome renderer pid 225366 +
  họ crashpad không còn trong ps-before/after cả 3 attempt
  (chết theo reboot #142); privsep-test-fu đợt 207 cũng không
  còn. Nhưng B2 vẫn vi phạm att1/att2 (load1_max 5,02/5,50) —
  nhiều khả năng là tự-tải (WebKit + MiniBrowser + vite của
  chính T4). Giới hạn: ps snapshot không có cột CPU nên T4
  không phân bổ % theo process. W1c 0 spike (load1_max 1,43)
  cho thấy khi máy thật sự rảnh thì B2 sạch.
- **F-208-T4-4 — LIVE #27 KHÔNG ĐẠT VÌ KHÔNG CÓ CỬA SỔ HỢP LỆ
  (MỚI).** Không phải do spike/FIRE (W1c B2 sạch + 0 FIRE) mà
  do không attempt nào hợp lệ (att1 wedged, att2 B2, att3
  tickCost > 60). Chuỗi live ĐẠT GIỮ 0.
- **F-208-T4-5 — POLLER CHẾT THEO REBOOT, PHẢI KHỞI ĐỘNG LẠI
  TAY (MỚI).** Reboot 18:27:55Z giết poller instance 2 (13
  poll, 0 attempt); T4 phát hiện qua poll-t4.log đứng yên +
  ps trống, khởi động lại poller 18:32:24Z (setsid + nohup)
  trên boot mới. Bài học: sau reboot giữa đợt, kiểm tra poller
  còn sống không trước khi kết luận "đang chờ gate" — poller
  không tự sống lại sau reboot (cùng lớp F-207-T8-3: waiter T8
  chết theo reboot).
- **Nợ cũ:** F-207-T4-1 → F-208-T4-1 (0 lượt hợp lệ đợt thứ 4
  liên tiếp); **F-207-T4-2 → F-208-T4-2** (lần này T2 .done
  trong W1a — P4-207 đã sửa, T2-208 mắc lại; chồng lấn 6+7+2
  file theo mtime); **F-207-T4-3 → F-208-T4-3** (chrome dài đã
  chết, spike vẫn có — tự-tải); **F-207-T4-4 → F-208-T4-4**
  (live KHÔNG ĐẠT trở lại); **F-207-T4-5 → KHÔNG tái diễn**
  (RAM <500 chỉ 1/37 poll, đều trên boot cũ #141; B5 ĐẠT cả 3
  attempt); **F-206-T4-6 → KHÔNG tái diễn** (0 lần đổi cây);
  **F-205-T4-1 → ĐÃ CHẨN ĐOÁN XONG, được củng cố bởi #76**
  (att3 pass 20 load 0,42 mà vẫn 88,0 ms; chậm y hệt trên boot
  mới #142); **F-203-T4-1 → TÁI DIỄN DẠNG WEDGED** (att1
  17/20, cả 3 fetch timeout sau pass 17); **F-202-T4-2 → ĐÃ
  ĐƯỢC QUYẾT DEF §5:** att3 P3-A1 1/1 (n=1 CHƯA KẾT LUẬN);
  **F-201-T4-5 → đứng; F-200-T4-1 → KHÔNG tái diễn**
  (check-only PASS từ poll #5 instance 3); **F-200-T4-4 →
  KHÔNG tái diễn** (waiter T8 0 dòng trong W1); **F-199-T4-1
  → KHÔNG tái diễn** (header deadline đúng 19:30Z);
  **F-199-T4-4 → KHÔNG tái diễn** (chrome P3 dài đã chết theo
  reboot); **F-199-T4-7 → TÁI DIỄN DẠNG KHÁC** ((c2) att3 seq
  288 đã có trong sổ, không cộng).

## 7. P3' cộng dồn (KHÔNG ĐỔI — 57 lượt; 45 lượt kỷ stall) + DEF

- **P3' sau đợt 208 (KHÔNG ĐỔI): P1 249/253, P2 244/244,
  P3-A1 213/253, P3' 211/225 occ = 151/154 distinct-seq, P7
  147/147** (57 lượt — #76 KHÔNG CÓ lượt hợp lệ nên KHÔNG
  cộng gì). Sổ as-of-206 md5 `290cd88c` KHÔNG ĐỔI.
- **Không được cộng:** att1 (c2)=0; att2 (c2)=0. Att3 (c2)
  [288] — P1 YẾU 1/1, P3-A1 1/1 (n=1 CHƯA KẾT LUẬN), P3' ĐẠT
  1/1, P7 ĐÚNG — **seq 288 ĐÃ CÓ trong sổ** (đề xuất nếu hợp
  lệ: distinct → 151/154 KHÔNG ĐỔI, occ → 212/226; file đề
  xuất distinct-seq-ledger-208-proposed-att3.json). Tất cả chỉ
  quan sát, chờ lượt hợp lệ sau xác nhận lại.
- **DEF §5 (quyết (m)-202, (m)-203):** P3-A1 cấp lượt cần n≥4.
  Att3: n=1 < 4 → **CHƯA KẾT LUẬN**. P1 cấp lượt theo DEF §3
  (p<0,01 với n≥3): att3 YẾU 1/1 (p=0,419).
- **Labellag (b) — CHUỖI TRƯỚC #76 = 0; #76 (không có lượt
  hợp lệ) → chuỗi 0 occ GIỮ 0 (ĐỀ XUẤT)** — tiền lệ #71 đợt
  203 (chuỗi 3 → 0) và #73 đợt 205 (chuỗi 1 → 0). (b) occ đợt
  này: att1 0, att2 0, att3 0 — chỉ quan sát.
- Chuỗi median tickCost 57 lượt (KHÔNG ĐỔI — không thêm lượt
  mới): 49,5 / 40,0 / 52,0 / 47,5 / 44,0 / 54,0 / 40,0 / 56,0
  / 39,5 / 40,0 / 58,0 / 59,0 / 41,0 / 47,0 / 49,0 / 55,0 /
  58,0 / 60,0 / 39,0 / 60,0 / 40,0 / 41,0 / 41,0 / 44,5 /
  44,0 / 44,0 / 42,0 / 53,0 / 57,0 / 43,0 / 59,0 / 56,0 /
  53,5 / 40,0 / 43,0 / 46,0 / 44,5 / 41,0 / 46,0 / 50,0 /
  45,0 / 49,5 / 44,0 / 50,0 / 44,0 / 43,5 / 45,0 / 39,0 /
  42,0 / 42,0 / 53,0 / 47,0 / 55,0 / 55,0 / 50,5 / 52,0 /
  47,0 ms (tổng 2720,5; TB 47,7 ms; min 39,0, max 60,0; 0 lượt
  vượt 60).

## 8. Chờ quyết parent / nợ đợt 209

- **(a) #76 KHÔNG CÓ LƯỢT HỢP LỆ (0/3) — CHUỖI LƯỢT YÊN HỢP
  LỆ GIỮ 0 (ĐỀ XUẤT).** Chân lượt yên cho FULL PASS **KHÔNG
  CÓ đợt này** (FULL PASS thuộc parent/T10 quyết cuối).
- **(b) Live-check #27 KHÔNG ĐẠT (ĐỀ XUẤT) — chuỗi live ĐẠT
  GIỮ 0. T9-208 xác nhận độc lập sau (T9 chưa đóng lúc T4
  đóng).**
- **(c) P3' KHÔNG ĐỔI 57 lượt: P1 249/253, P2 244/244, P3-A1
  213/253, P3' 211/225 = 151/154, P7 147/147:** sổ as-of-206
  md5 `290cd88c` (seq 288 đã có trong sổ, occ đề xuất 212/226
  chưa cộng).
- **(d) BOOT ĐO dca512b6 (btime 18:27:55Z; #142 ỨNG VIÊN —
  T01-208 xác minh số hiệu; parent quyết (e)-208). POSTBOOT
  #142 CÓ (T56-208). (m) #141 THÔ 0 HOÃN phân loại CUỐI sang
  T2-208 (theo (f)-207); (m) #142 THÔ thuộc T2-208/T01-208
  (reboot 18:27:55Z — T4 chỉ ghi giờ, không tự gán số hiệu).
  0 reboot trong phiên đo trên boot mới.**
- **(e) PRE-FLIGHT CHECK (quyết (t) đợt 158) TIẾP TỤC CHỨNG
  MINH HIỆU QUẢ — giữ làm quy tắc đứng.** Test poll sạch (0
  chuỗi deadline sót), check-only PASS từ poll #5 instance 3,
  gate0 T5 từ poll #8; tree-md5.txt KHÔNG PHẢI cập nhật giữa
  chừng (0 lần đổi cây).
- **(f) POSTBOOT #142 ĐÃ CÓ (T56-208). Tổng boot không cờ
  (T01/T2-208 phán cuối).**
- **(g) RAM 1/37 poll <500 MB toàn phiên (min 497 MB, poll #3
  instance 2 trên boot cũ #141); sampler att1 RAM min 1119 MB,
  att2 min 1129 MB, att3 min 1186 MB — 0 mẫu RAM <500 MB trong
  W1 nào; giao T9-208 phán (nếu có).**
- **(h) (m) #141 FINAL (T2-208); (m) #142 THÔ (T2-208/T01-208);
  FULL180 / B-#135 (T2-208 đã tính — xem T2 LIMITS 18:43:27);
  POSTBOOT #142 (T56-208); số hiệu dca512b6 (T01-208 xác minh
  — parent quyết (e)-208); OUTAGE phán cuối T7-208;
  auto-trigger lần FIRE thật đầu tiên — VẪN CHƯA XẢY RA (T9-208);
  B2 dữ kiện #20 (BẢN NÀY); (m) #56 lần 50 / mù hole-recheck /
  prune / headroom / ENOSPC / 84l10 / 86n2-P1 / B2 live sạch
  (T2/T7/T9-208 phán); E-247 kết cục (T9-208); run kết cục
  (T7-208 xác định theo đĩa, tiền lệ F-204-T10-4).**
- **(i) B2 DỮ KIỆN #20: W1a 23 spike, W1b 21 spike, W1c 0 spike
  (b2watch + sampler T4 khớp từng cửa sổ). Luật B2 KHÔNG TÁCH
  vẫn đứng cho tới khi parent quyết — T4 KHÔNG tự quyết tách.
  Auto-trigger LIVE chạy trong cả 3 cửa sổ attempt, 0 FIRE**
  — lần FIRE thật đầu tiên vẫn chưa xảy ra; T9-208 verify
  end-to-end khi có FIRE.
- **(j) Đối chiếu waiter/O8 (T8):** T4 gate MỞ 3 lần đợt này
  → **0 lượt yên hợp lệ #76 cho chuỗi FULL PASS.** O8 +
  harness thuộc T8-208 báo cáo (waiter T8 0 dòng trong W1 —
  xem §3; O8-208 CHƯA CHẠY lúc T4 đóng; T8 chưa đóng lúc T4
  đóng).
- **(k) F-208-T4-1 (#76 0 lượt hợp lệ đợt thứ 4 liên tiếp);
  F-208-T4-2 (T2 .done trong W1a — parent phán); F-208-T4-3
  (chrome P3 dài đã chết, spike vẫn có — tự-tải); F-208-T4-4
  (live #27 KHÔNG ĐẠT — chuỗi live ĐẠT GIỮ 0); F-208-T4-5
  (poller chết theo reboot, khởi động lại tay).**
- **(l) GHI CHÚ NGUỒN GỐC — T4 chỉ dùng aggregate 207 THẬT khi
  trích dẫn quyết đợt 207 (99.166 B, md5 `ff28ed36`, §14.2
  parent 25 quyết (a)–(s), SẠCH lần thứ mười một). T4 KHÔNG sửa
  MEMORY.md, KHÔNG sửa aggregate/GAP.**

## 9. Chẩn đoán S1 FAIL O8 (đối chiếu file — cùng T8-208; chi tiết: s1-diagnosis-208.md)

- **O8-207 WebKit attempt1 (boot #141):** vite :5560 + bridge
  :8861 OK; webkit 27.2 launch 16:59:52Z; S0 PASS 16:59:59.596Z;
  **S1 FAIL 16:59:59.663Z — chỉ 67 ms sau S0** (`không đo được
  rect checkbox tự tạo proxy`); sau đó `setInputFiles: Target
  crashed`. Attempt2 lặp y hệt. Chromium 21/21 PASS cùng boot.
- **Đối chiếu môi trường (xác minh từ code):** O8-WebKit và
  harness-WebKit CÙNG Playwright `webkit.launch({headless:false})`
  v27.2, cùng code O8, cùng cây ccaf93b2. Khác nhau: (i)
  **GST_PLUGIN_SYSTEM_PATH: O8 = hệ thống (/usr/lib/...) —
  harness = DEBROOT_GST (269 plugin)**; O8 KHÔNG set
  GST_PLUGIN_PATH; (ii) DISPLAY :189 (O8, Xvfb do node spawn)
  vs :199 (harness, Xvfb do shell spawn); (iii) bridge :8861
  chỉ O8 có; (iv) chỉ O8 làm toggleCheckboxTo + setInputFiles.
- **Bằng chứng hệ thống:** selfcheck T8-207 16:25:57Z trên #141:
  lib 6/6 THIẾU, GST plugin dir 0 file .so. Trên boot mới #142,
  selfcheck T8-208 18:32:04Z: lib 6/6 CÓ, GST plugin dir 32 file
  .so — hệ thống đã đủ lib sau apt replay.
- **Kết luận T4 (chưa phải phán cuối):** nghiêng về **(a)
  renderer chết** (S0 evaluate thành công rồi 67 ms sau S1
  evaluate null cả hai lần + Target crashed ngay sau; lặp y hệt
  2 attempt; 206 trên #140 đủ lib thì PASS cả 2). **(b) label
  vắng** chưa loại được (chưa có log PAGE-CRASH, chưa đo
  MediaBin mount xong chưa). **Nghi phạm môi trường mạnh nhất:
  GST hệ thống trống** — O8 là luồng WebKit DUY NHẤT trỏ GST về
  thư mục hệ thống trống. DISPLAY :189 vs :199 và bridge :8861
  khó là nguyên nhân (vite + bridge OK, S0 evaluate OK).
- **Kiểm chứng giao T8-208:** (1) chạy O8-WebKit với MỘT biến
  đổi duy nhất GST_PLUGIN_SYSTEM_PATH=DEBROOT_GST — PASS thì
  xác nhận nghi phạm GST; (2) probe S1 đã sửa (eperm-retry.mjs
  đã có trong round208-t8) phân biệt (a)/(b); (3) ghi trạng thái
  apt/lib hệ thống ĐÚNG lúc O8 chạy — nếu O8-208 PASS trên #142
  (đủ lib) thì ủng hộ giả thuyết lib hệ thống. **O8-208 CHƯA
  CHẠY lúc T4 đóng** (T8 chờ T4.done) — phán cuối thuộc T8-208.

## Phụ lục A — stats-208-output.txt (tóm tắt)

```
test: 1 poll, RAM 1116 >=1024: 1/1, load1<2: 0/1, gate0: khong-dat=1
instance 2 (#141): 13 poll 18:18:52Z-18:28:05Z, RAM 497-1978 >=1024: 8/13
  <500: 1/13, load1<2: 0/13, load5<2: 0/13, gate0: khong-dat=13
  lock: khong=13, dpkg 2->2 (CHET THEO REBOOT 18:27:55Z, 0 attempt)
instance 3 (dca512b6): 23 poll 18:32:24Z-18:55:44Z, RAM 1517-3391 >=1024: 23/23
  <500: 0/23, load1<2: 13/23, load5<2: 3/23, gate0: T5=16, T4-check-only=3, khong-dat=4
  lock: khong=23, dpkg 612->1510
TONG: 37 dong poll; RAM min=497 max=3391 >=1024: 32/37 <500: 1/37
gan-mo: 3 = 0 ket + 3 mo cua that (#14 18:42:14Z, #19 18:49:03Z, #23 18:55:44Z instance 3)
[T4 ghi them — KHONG phai output script: P3' 57 luot, co so as-of-206, KHONG DOI:
 P1 249/253 P2 244/244 P3-A1 213/253 P3' 211/225 = 151/154 P7 147/147;
 median 57 luot: n=57 mean=47,7 min=39,0 max=60,0 vuot-60: 0]
```
