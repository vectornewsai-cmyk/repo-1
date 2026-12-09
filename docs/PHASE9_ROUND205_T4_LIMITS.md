# PHASE9_ROUND205_T4_LIMITS.md

**Đợt:** 205. **Luồng:** T4 — đo lượt yên WebKit #73 trên boot
f05ecfa6 — 0 LƯỢT HỢP LỆ (0/3 attempt hợp lệ)
+ **#73 KHÔNG CÓ LƯỢT HỢP LỆ — 0/3 attempt hợp lệ
  (attempt1 wedged 17/20; attempt2 wedged 14/20 +
  B2 vi phạm; attempt3 20/20 NHƯNG tickCost median
  67,0 ms > 60). Chuỗi lượt yên hợp lệ 1 → 0
  (ĐỀ XUẤT — parent quyết cuối)** — đứt sau #72
  (đợt 204, chuỗi 0 → 1).
+ **BOOT ĐO: f05ecfa6 (btime 09:14:10Z; số hiệu
  #139 ứng viên theo T01-205 survey 9 nguồn tươi —
  parent quyết (e)-205).** POSTBOOT_PASS
  round205-t56 CÓ 09:37:01Z (poll=0, replay-đầy-
  đủ, dpkg 1510, cache 174, lists 37).
  **0 reboot trong phiên đo (1 boot duy nhất;
  F-202-T4-1 KHÔNG tái diễn).**
+ **LIVE-CHECK #24: KHÔNG ĐẠT (ĐỀ XUẤT) — KHÔNG
  CÓ cửa sổ hợp lệ, chuỗi live ĐẠT 1 → 0
  (ĐỀ XUẤT).** B2 dữ kiện #17: **KHÔNG CÓ W1
  HỢP LỆ** (W1a 0 spike nhưng attempt wedged,
  W1b 8 spike, W1c 5 spike — xem §3).
  Auto-trigger 0 FIRE cả 3 cửa sổ.
+ **P3' CỘNG DỒN KHÔNG ĐỔI — 57 lượt hợp lệ:
  P1 249/253, P2 244/244, P3-A1 213/253, P3'
  211/225 occ = 151/154 distinct-seq, P7
  147/147.** Sổ as-of-204 md5 `290cd88c`
  KHÔNG ĐỔI (không thăng cấp sổ đợt này).
  Labellag (b): chuỗi 0 occ **1 → 0 (ĐỀ XUẤT)**
  (không có lượt hợp lệ).
+ **CÂY ĐỔI GIỮA ĐỢT — NGUYÊN NHÂN CHẬM/WEDGED
  NGHI VẤN (F-205-T4-1):** preview.tsx
  25dcc7cc → 881dfad9 lúc 09:23:41Z do P2-205
  ship hold-guard (chỉ P2 sửa file này đợt này);
  tree-md5.txt cập nhật 09:29:24Z sau khi cây ổn
  định >5 phút. Cả 3 attempt chậm (tickCost
  median 104,0 / 77,0 / 67,0 ms) — chậm NHẤT ở
  attempt1 dù tải THẤP NHẤT.
+ **W1-ACTIVE: tạo/xóa đúng cả 3 attempt**
  (xóa 09:52:46Z / 09:56:30Z / 10:00:26Z).
  Đường đầy đủ: `hidden_files/round205-t4/
  W1-ACTIVE` (KHÔNG phải `~/workspace/repo-1/
  W1-ACTIVE` — kiểm CẢ HAI đường trước mọi việc
  nặng + lúc đóng; cả hai đều KHÔNG còn).
+ **FULL PASS: chân lượt yên KHÔNG CÓ đợt này**
  (0 lượt hợp lệ #73; chân O8 + harness thuộc
  T01/T8-205).
**Ngày:** 28/11/2026 (lượt cron 15:35 +07 28/11 =
08:35:51Z). **Boot đo:** f05ecfa6
(1 boot duy nhất; 39 poll thật + 3 attempt).

## 0. Verdict tổng

- **#73 KHÔNG CÓ LƯỢT HỢP LỆ — 0/3 attempt hợp
  lệ.** Attempt1 17/20 wedged (lớp B ĐẠT 5/5
  nhưng probe không xong); attempt2 14/20 wedged
  + lớp B2 VI PHẠM + tickCost median 77,0 ms;
  attempt3 20/20 + lớp B ĐẠT 5/5 NHƯNG tickCost
  median 67,0 ms > 60 → **KHÔNG hợp lệ. Ngân
  sách dùng 3/3; poller thoát sau attempt3
  10:00:52Z (exit 11 — hết ngân sách).**
  Chuỗi lượt yên hợp lệ 1 → 0 (ĐỀ XUẤT).
- **(c2) lượt attempt3 (KHÔNG hợp lệ): [200]**
  (1/1; P1 YẾU n=1 p=0,198; P3-A1 YẾU n=1 <4 —
  CHƯA KẾT LUẬN theo DEF §5; P3' ĐẠT 1/1;
  P7 ĐÚNG). **Seq 200 MỚI so với sổ** (chưa có
  trong seen_c2 as-of-204) — NHƯNG lượt không
  hợp lệ nên KHÔNG cộng dồn, chỉ quan sát.
- **Labellag (b): 0 occ ≥5f cả 3 attempt** (quan
  sát: att1 n=110/166, att2 n=54/232, att3
  n=128/508) — không có lượt hợp lệ nên
  **chuỗi 0 occ 1 → 0 (ĐỀ XUẤT)**.
- **B2 DỮ KIỆN #17: KHÔNG CÓ W1 HỢP LỆ** — W1a
  0 spike, W1b 8 spike, W1c 5 spike (b2watch +
  sampler T4 khớp từng cửa sổ). **Live-check #24
  KHÔNG ĐẠT (ĐỀ XUẤT)** — chuỗi live ĐẠT 1 → 0.
- **0 VI PHẠM PHÍA T4** (không script nặng nào
  trong lúc gate0wait; không probe dpkg nào trong
  cả phiên; launch-test riêng KHÔNG chạy đợt này
  — F-201-T4-5 đứng). Chồng lấn ghi nhận trong
  W1: **W1a 1 file + W1b 1 file + W1c 1 file
  (F-205-T4-2)** — giao (p)-205. **T8 waiter: 0
  dòng trong W1** (KHÔNG VI PHẠM — xem §3).
- **Cây lúc đo:** `apps/web/src/preview.tsx` md5
  `881dfad9` trong cả 3 attempt (0 lần đổi trong
  lúc đo; đổi 1 lần TRƯỚC attempt đầu, 09:23:41Z,
  do P2-205); lúc đóng cờ vẫn `881dfad9`.
- **Cờ:** `hidden_files/round205-t4.done` viết lúc
  đóng, CÓ NỘI DUNG. **Boot lúc viết cờ là
  f05ecfa6 — CÙNG boot đo.**

## 0b. Pre-flight check — QUY TẮC ĐỨNG (quyết (t) đợt 158 + bổ sung tới F-201-T4-5)

Chạy **trước mọi attempt, trước khi mở poller**
(09:22Z), ghi vào `hidden_files/round205-t4/
preflight-205.txt`.

- **md5 khớp hệt bản đợt 204:** b.json `078938cf…`,
  probe `4291e539…`, vite T4 `e3e874e1…`, sổ
  as-of-204 md5 `290cd88c` (occ 211/225, distinct
  151/154, valid_rounds_p3 45, non_dat_in_union
  [260, 364, 498]). **Tree lúc mở:** preview.tsx
  `25dcc7cc` (đọc trực tiếp ~09:22Z) — **ĐỔI
  09:23:41Z → 881dfad9 do P2-205 ship hold-guard
  (chỉ P2 sửa file này — P2-205 LIMITS §5);
  tree-md5.txt ĐÃ CẬP NHẬT 881dfad9 lúc 09:29:24Z
  sau khi cây ổn định >5 phút (poll #3–#9 đều
  ghi 881dfad9), theo tiền lệ đợt 204.**
- **10/10 analyzer** có mặt; `bash -n` OK 5 script
  T4; `py_compile` OK 12 file py + copy script;
  media `stripes-nonperiodic.mp4` có mặt
  (`apps/web/public/`); không có `vite.lock`,
  không có `attempt-done-*`.
  **Playwright-core (npm): KHÔNG tìm thấy** (như
  đợt 204 — launch test dùng MiniBrowser trực
  tiếp).
- **Deadline epoch KIỂM TRƯỚC KHI KHỞI ĐỘNG:**
  `2026-11-28 10:30:00 UTC` → **1795861800**
  (hạn cờ ~11:00Z = 1795863600, hạn cứng
  11:35:51Z = 1795865751); test poll header
  deadline đúng `10:30:00Z` — 0 chuỗi sót
  (F-199-T4-1 KHÔNG tái diễn).
- **Copy-forward 204 → 205 (script python thay thế
  có neo, KHÔNG sed global):** deadline `07:30Z
  28/11` → `10:30Z 28/11`; hạn cờ/cứng →
  `11:00Z`/`11:35:51Z`; T5FLAG chính
  `round205-t56/` + fallback `round204-t56/`;
  `T4-204a` → `T4-205a`; `WebKit #72` → `#73`;
  glob `round203-*` → `round204-*`. Lỗi neo 0 lần.
  **WIRE p1p3p7 ĐÃ CÓ SẴN trong
  run-analyzers-205.sh — chỉ assert (1 lần),
  KHÔNG chen lại.**
  **W1-ACTIVE ĐÃ WIRE vào run-attempt-205.sh:**
  tạo ngay sau `touch marker`, xóa ngay sau
  LOCKV2 trả về + trong trap EXIT. `bash -n` OK
  sau sửa. **W1-ACTIVE KIỂM CẢ HAI ĐƯỜNG trước
  mọi việc nặng (quy tắc đứng (p)-204):**
  `hidden_files/round205-t4/W1-ACTIVE` + 
  `~/workspace/repo-1/W1-ACTIVE` — cả hai đều
  KHÔNG TỒN TẠI lúc mở (09:18Z + 09:22Z).
- **`cp` (KHÔNG dùng `cp -a` — tránh EPERM
  ownership F-170-T4-1):** chỉ copy 22 file làm
  việc (không copy log/JSON kết quả đợt 204).
- **Freeze check (F-164-T4-1):** `round204-t4` còn
  **0 file làm việc** mtime ≥ 08:35:51Z (đợt 205
  mở).
- **GATE0 LÚC MỞ: T5 CHƯA CÓ + CHECK-ONLY FAIL.**
  round205-t56/ mới tạo (09:21Z, rỗng — T56-205
  đang chuẩn bị replay-watch-205.sh);
  round204-t56/ POSTBOOT_PASS là của boot CŨ
  a7ca9a1b (05:51:57Z) — KHÔNG khớp boot hiện tại
  f05ecfa6. **Check-only postboot chạy tay exit=1
  FAIL** (xem `preflight-postboot-205.log`): GST
  FAIL (isomp4 + libav thiếu), apt thiếu 11
  package — replay đang cài dần. Poller chờ theo
  thiết kế (như đợt 204: T56 repair xong mới mở
  cửa). F-200-T4-1 KHÔNG tái diễn (đây là chờ
  repair, không phải thiếu sót).
- **F-201-T4-5 đứng:** launch-test chỉ chạy khi có
  cờ `--launch-test`; gate0wait không có dòng
  launch là đúng thiết kế. **Launch-test riêng
  KHÔNG chạy đợt này**; launch chứng minh bằng
  attempt 20/20 trên WebKit 27.2 (attempt3).
- **X11 lúc mở: `/tmp/.X11-unix/` TRỐNG** — 0 X
  server đang chạy.
- **RAM lúc mở ~650–777 MB avail (09:22Z — các
  luồng khác đang chạy nặng, boot mới 09:14Z);
  load1 ~5,16–6,94 lúc mở.** Poller chờ gate A
  đúng thiết kế.
- **T9-205 đã chạy lúc T4 mở:** `b2watch.sh`
  (pid 12138, từ 09:20Z) +
  `sampler-autotrigger.py --live` (pid 12137, từ
  09:20Z) — dữ kiện B2/live có sẵn. T56-205:
  replay-watch-205.sh (pid 27359, từ 09:21Z).
- **DEF §5 (quyết (m)-202, (m)-203):** P3-A1 cấp
  lượt yêu cầu n≥4 cho phán p<0,01; ở n<4,
  P3-A1 cấp lượt là CHƯA KẾT LUẬN (không phải
  SAI). Áp dụng đợt 205 cho attempt3 (n=1 — xem
  §7).
- **F-176-T4-2 / F-185-T4-2: KHÔNG TÁI DIỄN.**

## 1. Poller — 39 poll thật (1 test + 38), 3 lần cửa mở, 0 reboot

- **Test (POLL_TEST=1), 1 poll, boot f05ecfa6
  (09:22:47Z):** RAM 777 MB, load1 6,94/load5
  2,66, lock=khong, blockers=1, gate0=khong-dat
  (T5 cu + postboot exit=1), t5flag=cu, apt=1,
  dpkg 2 → **TEST-POLL-OK exit 7 đúng thiết kế.**
  Header deadline đúng 10:30:00Z — 0 chuỗi sót.
- **Poller instance 2 — boot f05ecfa6, 38 poll
  (09:22:48Z–09:56:52Z), 3 lần cửa mở:** RAM
  ≥1024: **33/38** (min 754, max 2892 MB);
  **<500: 0/38**; load1<2: 15/38; load5<2:
  **3/38**; gate0: **T4-check-only 3, T5 19**,
  khong-dat 16 (poll #1–#16, trước khi
  check-only PASS poll #17 09:34:59Z; gate0 T5
  từ poll #20, sau POSTBOOT_PASS ghi 09:37:01Z);
  lock=khong 38; blockers>0: 1 poll; apt>0: 18
  poll; dpkg 2→1510 (replay cài dần qua polls
  #16–#19: 1131 → 1182 → 1368 → 1510).
  **Load5 kẹt 2,72–5,60 tới poll #35** (poll #35
  load5 đúng 2,72 — KHÔNG <2 nên cửa chưa mở;
  poll #36 load5 1,94 mới mở).
- **Cửa mở 3 lần:** poll #36 09:49:20Z (RAM 1714
  MB, load1 1,51, load5 1,94, lock=khong,
  blockers=0, apt=0, gate0=T5) → attempt1; poll
  #37 09:53:27Z (RAM 2697 MB, load1 1,59, load5
  1,72) → attempt2 (mở lại ngay sau analyzer
  attempt1 — gate vẫn mở); poll #38 09:56:52Z
  (RAM 2579 MB, load1 1,88, load5 1,91) →
  attempt3. Poller thoát sau attempt3 không hợp
  lệ lúc 10:00:52Z (exit 11 — hết ngân sách 3/3).
- **Phân rã 39 dòng poll thật (1 test + 38):**
  RAM≥1024: 33/39; RAM<500: **0/39**.
  load1<2: 15/39; load5<2: 3/39.
  **"gan-mo" (3 điều kiện load/RAM): 3** = 0 lần
  kẹt gan-mo + đúng 3 lần mở cửa thật (#36, #37,
  #38). gate0: T5=19, T4-check-only=3,
  khong-dat=17 (gồm test). blockers>0: 2 poll
  (gồm test). apt>0: 19 poll (gồm test). dpkg
  2→1510.
- **0 reboot trong phiên đo** (boot duy nhất
  f05ecfa6 từ lúc mở poller tới lúc đóng cờ).

## 2. Attempt — 3 attempt (ngân sách dùng 3/3), 0 lượt hợp lệ

- **attempt1-f05ecfa6: 17/20 WEDGED (exit=2) —
  KHÔNG hợp lệ, KHÔNG tính verdict.** Cửa sổ:
  marker 09:49:20Z → attempt-done 09:52:46Z
  (inner-end 09:52:38Z, probe_exit=2; vite lock
  giữ 206 s; W1-ACTIVE xóa 09:52:46Z). JSON
  1.676.414 B (partial); flip wallMs 33.901 ms.
  **tickCost:** tổng n=275 median **104,0** p90
  189,0 max 391 min 31; hậu flip+2000ms n=174
  median 112,0. BlendTick/pass 12,9; rAF/pass
  median 23 (16–29). webkit=27,2, pageErrs=[].
  **Trang wedged sau pass 17:** cả 3 fetch
  partial (tickCost/blendTick/c2DrawLog) timeout
  30 s sau pass — giữ dữ kiện cũ (tickCost
  n=275, blendTick n=219, c2 n=530), ghi partial
  JSON rồi thoát (không chạy pass tiếp theo).
  **Lớp B: ĐẠT 5/5** (B1 load5 cuối 1,60; B2
  load1_max 2,96; B3 ĐẠT; **B4 ĐẠT (dpkg delta
  0)**; **B5 ĐẠT (RAM min 925 MB, 0 mẫu <500;
  10/95 mẫu <1024 — cảnh báo)**) — nhưng probe
  không xong 20/20 nên lượt KHÔNG hợp lệ.
  **(c2) = 0** — không có seq để tính
  P1/P3-A1/P7 (không phải SAI/ĐÚNG).
  **Labellag (b) quan sát: 0 occ ≥5f** cả hai
  chiều (n=110 / n=166, max 1f) — lượt không
  hợp lệ nên KHÔNG cộng chuỗi. **Perpass (16
  pass có dữ kiện):** median 73,0–121,5 ms
  (không pass nào ≤60); load1 mean theo pass
  TĂNG rồi giảm; RAM mean GIẢM. Tương quan
  median~load1_mean r=−0,43; median~RAM_mean
  r=−0,70 (chỉ mô tả). (Xem F-205-T4-1.)
- **attempt2-f05ecfa6: 14/20 WEDGED (exit=2) +
  B2 VI PHẠM — KHÔNG hợp lệ, KHÔNG tính
  verdict.** Cửa sổ: marker 09:53:28Z →
  attempt-done 09:56:30Z (inner-end 09:56:25Z,
  probe_exit=2; vite lock giữ 181 s; W1-ACTIVE
  xóa 09:56:30Z). JSON 1.680.285 B (partial);
  flip wallMs 38.492 ms.
  **tickCost:** tổng n=284 median **77,0** p90
  113,0 max 287 min 28; hậu flip+2000ms n=178
  median 74,0. tBlend gap median 118,0 (p90
  268,0, max 2081). BlendTick/pass 16,1;
  rAF/pass median 28 (19–33). webkit=27,2,
  pageErrs=[]. **Trang wedged sau pass 14**
  (cả 3 fetch partial timeout 30 s; tickCost
  n=284, blendTick n=226, c2 n=547).
  **Lớp B: B1 ĐẠT** (load5 cuối 1,87);
  **B2 VI PHẠM (sampler load1_max 4,47)**; B3
  ĐẠT; **B4 ĐẠT (dpkg delta 0)**; **B5 ĐẠT
  (RAM min 1623 MB, 0 mẫu <1024)**.
  **(c2) = 0** — không có seq để tính
  P1/P3-A1/P7. **Labellag (b): 0 occ ≥5f** cả
  hai chiều (n=54 / n=232, max 4f) — quan sát,
  không cộng chuỗi. **Perpass (13 pass):**
  median **42,5–114,0 ms**; tương quan r=−0,22
  / −0,55 (chỉ mô tả). Chậm CÓ tải một phần
  (load1_max 4,47 — xem F-205-T4-3).
- **attempt3-f05ecfa6: 20/20 (exit=0) + lớp B
  ĐẠT 5/5 NHƯNG tickCost median 67,0 ms > 60 —
  KHÔNG hợp lệ, KHÔNG tính verdict.** Cửa sổ:
  marker 09:56:53Z → attempt-done 10:00:26Z
  (inner-end 10:00:23Z, probe_exit=0; vite lock
  giữ 213 s; W1-ACTIVE xóa 10:00:26Z). JSON
  2.811.997 B; flip wallMs 28.902 ms.
  **tickCost:** tổng n=517 median **67,0** p90
  91,0 max 188 min 27; hậu flip+2000ms n=391
  median 66,0. tBlend gap median 105,0 (p90
  170,6, max 2224). BlendTick/pass 20,7;
  rAF/pass median 30 (26–37). webkit=27,2,
  pageErrs=[]. **Lớp B 5/5 ĐẠT:** B1 (load5 cuối
  1,77); B2 (load1_max 3,45); B3 (không reboot);
  B4 (dpkg delta 0); **B5 ĐẠT (RAM min 1476 MB,
  0 mẫu <1024)**. **(c2) = 1 seq [200]**
  (coverage 1/1) → P1 YẾU 1/1 (p=0,198 — n=1
  <3); P2 (không tính riêng); **P3-A1 YẾU 1/1
  (p=0,246 — n=1 <4 nên CHƯA KẾT LUẬN theo DEF
  §5, xem §7)**; **P3' ĐẠT 1/1** (stall 3);
  **P7 ĐÚNG** (0 entry trễ ≥+1f; đối chứng
  0/390). **Labellag (b): 0 occ ≥5f** cả hai
  chiều (skippedLatest=1 n=128, max 4f;
  skippedLatest=0 n=508, max 4f) — quan sát,
  không cộng chuỗi (lượt không hợp lệ).
  **Perpass (20 pass):** median 36,0–80,5 ms
  (chỉ 3 pass ≤60: 36,0 / 48,5 / 51,0);
  load1 mean theo pass 2,39–3,45; RAM mean
  1478–2001 MB. Tương quan r=−0,36 / +0,26
  (chỉ mô tả).
- **Ngân sách dùng 3/3; poller thoát 10:00:52Z
  exit 11 (hết ngân sách, không có lượt hợp
  lệ).** W2/W3 là attempt2/attempt3 (đã dùng
  hết, không còn retry).

## 3. B2 spike / đối chiếu sampler T9 + kiểm chứng live + chồng lấn + W1-ACTIVE

- **KIỂM B2 — DỮ KIỆN #17 (cách đếm (j)-200: mỗi
  đợt = 1): KHÔNG CÓ W1 HỢP LỆ.** Watcher T9
  (b2watch.sh, poll load1 mỗi 2 s, ghi spike
  khi load1 ≥ 3,0; mỗi spike ghi boot_id):
  **W1a: 0 spike** (09:49:20–09:52:46Z, boot
  f05ecfa6); **W1b: 8 spike** (09:53:28–
  09:56:30Z; max 4,47 lúc 09:54:51Z); **W1c: 5
  spike** (09:56:53–10:00:26Z; max 3,45 lúc
  09:57:37Z). Sampler T4 xác nhận độc lập từng
  cửa sổ: W1a load1_max 2,96; W1b load1_max
  4,47; W1c load1_max 3,45. Tổng log T9 lúc
  kiểm: 164 spike trên boot f05ecfa6 (đếm lúc
  ~10:07Z; T9 vẫn chạy nên tổng còn tăng sau
  khi T4 đóng). T4 chỉ báo số, KHÔNG tự quyết
  tách.
- **B2 SPIKE — NGUYÊN NHÂN (xem F-205-T4-3):**
  W1b max 4,47 lúc 09:54:51Z do WebKitWebProces
  52,5% + chrome 26,6% (P3 longA renderer pid
  112969) + MiniBrowser 20,2% của probe T4;
  W1c max 3,45 lúc 09:57:37Z do WebKitWebProces
  58,6% + chrome 26,4% + MiniBrowser 24,7%.
  Chrome P3 là renderer chạy nền dài (profile
  longA-300s), có mặt trong ps-before/after cả
  3 attempt — không phải launch trong W1.
- **AUTO-TRIGGER LIVE — 0 FIRE CẢ 3 CỬA SỔ.**
  Live `dry_run=False guard=6291456 consec=2`
  (T9-205). Mẫu autotrigger trong các cửa sổ:
  W1a 3 mẫu (09:50:27 load1 1,99; 09:51:27
  load1 1,35; 09:52:27 load1 1,00; avail max
  1.757.596 kB); W1b 4 mẫu (09:53:27 load1
  1,59; 09:54:27 load1 1,64; 09:55:27 load1
  2,60; 09:56:27 load1 1,55; avail max
  2.767.092 kB); W1c 3 mẫu TRONG cửa sổ
  (09:57:27 load1 2,56; 09:58:27 load1 2,65;
  09:59:27 load1 1,50; avail max 1.944.368 kB)
  — **tất cả trigger=watch, consec=0: 0 FIRE /
  0 WOULD-FIRE.** Max avail mọi cửa sổ <
  guard 6.291.456 kB. (Mẫu 10:00:27Z nằm 1 s
  SAU attempt-done attempt3 nên KHÔNG tính vào
  W1c.)
- **QUYẾT (p) — KIỂM CHỨNG LIVE LẦN 24: KHÔNG
  ĐẠT (F-205-T4-4, ĐỀ XUẤT — chuỗi live ĐẠT
  1 → 0).** Áp ĐÚNG định nghĩa (p)-192 như đã
  áp ở #19 (đợt 200), #20 (đợt 201), #21 (đợt
  202) và #23 (đợt 204) — đợt này **KHÔNG CÓ
  cửa sổ hợp lệ** (attempt3 20/20 nhưng tickCost
  67,0 > 60; attempt1/2 wedged) nên KHÔNG ĐẠT
  — W1a 0 spike + 0 FIRE cũng không cứu được
  vì attempt1 không hợp lệ. T9-205 xác nhận độc
  lập sau (T9 chưa đóng lúc T4 đóng).
- **W1-ACTIVE: tạo/xóa đúng cả 3 attempt:**
  W1a tạo 09:49:20Z, xóa 09:52:46Z; W1b tạo
  09:53:28Z, xóa 09:56:30Z; W1c tạo 09:56:53Z,
  xóa 10:00:26Z (xóa ngay sau LOCKV2 trả về;
  trap EXIT là dự phòng thứ hai). **Kiểm lúc
  đóng (cả hai đường): file KHÔNG còn tồn tại**
  (`hidden_files/round205-t4/W1-ACTIVE` +
  `~/workspace/repo-1/W1-ACTIVE`).
- **CHỒNG LẤN — LIỆT KÊ ĐẦY ĐỦ THEO CỬA SỔ (kiểm
  file hidden_files mtime trong cửa sổ, loại
  round205-t4 — cùng phương pháp đợt 204, mtime
  cuối nên là cận dưới):**
  **W1a (09:49:20–09:52:46Z) — 1 file
  (F-205-T4-2):** `round205-t56/
  churn-delays-f05ecfa6.txt` 09:50:19Z (T56).
  **W1b (09:53:28–09:56:30Z) — 1 file
  (F-205-T4-2):** `round205-p4/
  parity205-report-run1.json` 09:55:17Z (P4)
  + job `tsc --noEmit` + `parity205-run-test.
  mjs` (pid 146245) trong ps-before/after W1b
  (khớp file report P4 cùng cửa sổ).
  **W1c (09:56:53–10:00:26Z) — 1 file
  (F-205-T4-2):** `round205-t9/b2-spikes.log`
  09:57:52Z (daemon T9 — ghi log đứng).
  Giao T2/P1/P2/P3/P4/T56/parent phán (p)-205
  (theo quy tắc tinh chỉnh (p)-200: ghi file hay
  workload nặng trong cửa sổ mới tính).
  **0 file round204-* nào bị sửa trong cả 3 W1**
  (check glob đợt trước trong t4-attempt-inner.sh
  — kết quả trống cả 3 lần).
  **ps-before/after W1 — waiter T8:** launcher
  `wait-t4-t5-205t8.sh` (pid 35720) CÓ MẶT trong
  ps-before/after cả 3 attempt — NHƯNG log
  waiter `repo-1/hidden_files/round205-t8/smoke/
  wait-t4-t5.log` có **0 dòng trong W1** (35
  dòng toàn phiên; poll cuối 44 lúc 10:05:35Z
  — sau khi T4 đóng). **T8 waiter KHÔNG VI
  PHẠM** (0 ghi file trong W1 — tiền lệ
  (p)-203). **Shell giám sát của parent trong
  W1:** các shell chỉ-đọc (tail/ls/grep, sleep
  480/60, vòng kiểm T4 procs/W1/.done) của
  parent-agent xuất hiện trong ps-before/after
  cả 3 attempt — 0 ghi file, 0 workload nặng:
  **ghi nhận, KHÔNG VI PHẠM**.
  **Sampler live T9 trong W1:** `b2watch.sh` +
  `sampler-autotrigger.py --live` — daemon
  đứng; theo (p)-200 KHÔNG VI PHẠM.
  **ps-before W1b: chrome P3 longA renderer
  (pid 112969, profile longA-300s)** — chạy nền
  dài, có mặt cả 3 attempt (xem F-205-T4-3).
- **T56 REPAIR — 0 CHỒNG TRONG W1**
  (POSTBOOT_PASS f05ecfa6 ghi 09:37:01Z, TRƯỚC
  marker đầu 09:49:20Z; dpkg delta 0 trong cả
  3 cửa sổ; apt=0 ở cả 3 poll mở cửa). Verify
  trước cửa attempt đầu — KHÔNG tính vi phạm
  (tiền lệ (p)-199).
- **Ghi trong các cửa sổ attempt: CHỈ CÓ GHI
  CỦA CÁC LUỒNG KHÁC (xem trên).**
  `run-analyzers-205.sh` chạy NGOÀI cửa sổ cả
  3 lần.

## 4. Replay/postboot + 0 reboot trong phiên

- **Boot f05ecfa6 (btime 09:14:10Z; số hiệu #139
  ứng viên — T01-205 survey 9 nguồn tươi lúc
  09:28:55Z; gap #138→#139 = 7.254 s; marker 87,
  88 nếu #138 xác nhận — parent quyết
  (e)-205). POSTBOOT_PASS MỚI ĐÃ CÓ 09:37:01Z**
  (T56-205; T4 chỉ ghi nhận): "boot
  f05ecfa6-426d-4d9d-a6e4-2ac2a00ed18d (btime
  2026-11-28 09:14:10Z; watcher-205) —
  replay-day-du: dpkg 1510 dong; cache 174 .deb;
  lists 37; postboot PASS poll0 doc lap exit 0
  luc 2026-11-28T09:37:01Z; POSTBOOT_PASS moi ghi
  2026-11-28T09:37:01Z poll=0 (replay-day-du); co
  cu a7ca9a1b luu POSTBOOT_PASS-a7ca9a1b".
  **Hồ sơ dpkg/cache/lists KHÁC #137 (1510/174/
  37 so với 1510/174/71 — lists khác) — boot mới,
  replay đầy đủ.** Caveat (b1)/(b2) thuộc parent
  quyết (c)-205.
- **T01-205 survey:** script `boot-survey-205t01.sh`
  ghi "#139 candidate (fresh)"; file survey liệt
  kê boot f05ecfa6. **T4 KHÔNG tự gán số hiệu**
  — số hiệu + (m) thuộc T01/T2-205; parent quyết
  (e)-205.
  **(m) #139 THÔ = 0** (T2-205: fresh DB reads
  ~09:22–09:23Z; phân loại CUỐI thuộc T2-205 +
  parent).
- **Check-only của T4:** FAIL lúc mở (09:22Z,
  replay chưa xong) → PASS từ poll #17 (gate0
  T4-check-only từ poll #17, 09:34:59Z; gate0 T5
  từ poll #20). F-200-T4-1 KHÔNG tái diễn (chờ
  repair theo thiết kế).
- **Watcher-205:** T4 không theo dõi trực tiếp
  trạng thái watcher — thuộc T56-205 báo cáo
  (replay-watch-205.sh có mặt 09:21Z;
  watcher-204 chết theo reboot #139).

## 5. Bằng chứng + files

- **LIMITS này:**
  `docs/PHASE9_ROUND205_T4_LIMITS.md`.
- **Script snapshot để stage (trong repo
  `apps/web/scripts/` — md5 khớp bản làm việc ở
  `hidden_files/round205-t4/`):**
  `poll-wait-t4-205.sh` (613c532f), `run-attempt-205.sh`
  (1e57e1d9), `run-analyzers-205.sh` (6b4deb3c),
  `distinct-seq-205.py` (ba955cab).
  **KHÔNG stage lại probe** (byte-identical đợt
  148–204, md5 `4291e539…`), **`t4-attempt-inner.sh`
  / `check-classb-t4.sh`** (theo mẫu 149–204: chỉ
  stage 4 script trên), **`b.json`** (md5
  `078938cf…`) và **`stats-205.py`** (helper làm
  việc).
- **Script làm việc (hidden_files, không stage):**
  5 script T4 + 10 analyzer `analyze-t4-*.py` +
  `vite.t4-temp.config.mjs` + `b.json` + probe +
  `tree-md5.txt` (881dfad9) + `stats-205.py` +
  `distinct-seq-205.py` + `distinct-seq-ledger.json`
  (as-of-204, md5 `290cd88c` — KHÔNG ĐỔI) +
  `distinct-seq-ledger-204.json` (cơ sở as-of-204)
  + `preflight-205.txt` + `preflight-postboot-205.log`
  + `round205-t4-copy.py`.
- **Log/evidence (hidden_files/round205-t4/, không
  stage):** `poll-t4.log` (38 poll + 3 lần CỬA
  MỞ #36/#37/#38), `poll-t4.nohup.log` +
  `poll-test-205.log` (1 test poll +
  TEST-POLL-OK exit 7), `chain-t4.log` (start
  poller + 3 lần CỬA MỞ + 3 attempt + poller
  thoát 10:00:52Z exit 11),
  `postboot-t4-205-gate0wait-*.log` (check-only
  mỗi 4 poll), `stats-205-output.txt`,
  `windows.md` (3 cửa sổ W1a/W1b/W1c),
  `preview-b-f3-flip-webkit-t4-attempt1-f05ecfa6.json`
  (1.676.414 B, partial 17/20),
  `preview-b-f3-flip-webkit-t4-attempt2-f05ecfa6.json`
  (1.680.285 B, partial 14/20),
  `preview-b-f3-flip-webkit-t4-attempt3-f05ecfa6.json`
  (2.811.997 B, 20/20),
  `load-mid-t4-attempt*-f05ecfa6.log` (sampler
  n=95/85/103),
  `analyze-t4-attempt*-f05ecfa6-*.txt` (10 file
  mỗi attempt — gồm `p1p3p7` chạy TỰ ĐỘNG),
  `coverage-check-attempt*-f05ecfa6.txt`
  (att1 (c2)=0; att2 (c2)=0; att3 1/1),
  `classb-t4-attempt*-f05ecfa6.txt`,
  `ps-before/after-t4-attempt*-f05ecfa6.txt`,
  `dpkg-lines-before-` +
  `apt-history-before-attempt*-*.txt` (B4: dpkg
  1510→1510 cả 3 lần). **3 JSON attempt (0 hợp
  lệ). 0 process T4 sống lúc đóng** (poller
  thoát 10:00:52Z; vite :5187 kill, curl 000; 0
  Xvfb/MiniBrowser/WebProcess T4).

## 6. Sai số F-205-T4-1..4 + nợ cũ

- **F-205-T4-1 — TRANG WEDGED 2/3 ATTEMPT +
  TICKCOST CHẬM CẢ 3 LƯỢT TRÊN CÂY MỚI (MỚI).**
  Attempt1 wedged sau pass 17, attempt2 sau
  pass 14 (cả 3 fetch partial timeout 30 s sau
  pass — giữ dữ kiện cũ, ghi partial JSON rồi
  thoát); attempt3 thoát wedged nhưng median
  67,0 ms > 60. Cả 3 median 104,0 / 77,0 /
  67,0 ms — đều vượt 60 (đợt 204: 52,0 / 90,0 /
  47,0 — chỉ att2 vượt). **Chậm KHÔNG theo
  tải:** attempt1 chậm NHẤT (104,0 ms) dù tải
  THẤP NHẤT (load1_max 2,96, lớp B ĐẠT 5/5);
  attempt3 median 67,0 ms với load1_max 3,45.
  Cây đổi 25dcc7cc → 881dfad9 lúc 09:23:41Z do
  P2-205 ship hold-guard (chỉ P2 sửa
  preview.tsx đợt này — P2-205 LIMITS §5; P1
  sửa dH3 lõi ở file khác). Nghi vấn: reorder
  motion/σ̂ làm tick loop chậm + wedged — giao
  P2/T10 chẩn đoán; T4 KHÔNG kết luận nhân quả
  từ 1 đợt.
- **F-205-T4-2 — CHỒNG LẤN W1 ÍT NHẤT TỪ TRƯỚC
  TỚI NAY (MỚI, theo chiều tốt).** 1 file/cửa
  sổ (T56 churn-delays 09:50:19Z; P4 parity
  report 09:55:17Z; T9 b2-spikes.log 09:57:52Z)
  so với 14+4+2 đợt 204. T4: 0 vi phạm.
- **F-205-T4-3 — B2 SPIKE TỰ-TẢI + CHROME P3
  DÀI (MỚI).** W1b max 4,47 lúc 09:54:51Z do
  WebKitWebProces 52,5% + MiniBrowser 20,2%
  của probe T4 + chrome P3 longA 26,6%
  (renderer chạy nền dài); W1c max 3,45 tương
  tự. Tiền lệ F-204-T4-3. Chrome P3 có mặt
  trong ps-before/after cả 3 attempt.
- **F-205-T4-4 — LIVE #24 KHÔNG ĐẠT VÌ KHÔNG
  CÓ CỬA SỔ HỢP LỆ (MỚI).** Không phải do
  spike/FIRE (W1a 0 spike + 0 FIRE) mà do
  không attempt nào hợp lệ (wedged ×2 + tickCost
  67,0). Chuỗi live ĐẠT 1 → 0 (đề xuất).
- **Nợ cũ:** F-204-T4-1 → KHÔNG tái diễn dạng
  đó (att1 B ĐẠT 5/5 nhưng wedged — xem
  F-205-T4-1); F-204-T4-2 → F-205-T4-1 (chậm
  toàn lượt trở lại, cả 3 attempt, lần này
  KHÔNG do tải); F-204-T4-3 → F-205-T4-3 (B2
  spike tự-tải tiếp diễn + chrome P3);
  F-204-T4-4 → F-205-T4-2 (chồng lấn giảm mạnh:
  1+1+1 file); F-204-T4-5 → KHÔNG tái diễn (RAM
  min phiên 754 MB, 0 poll <500; sampler att1
  min 925); F-204-T4-6 → F-205-T4-4 (live KHÔNG
  ĐẠT trở lại); F-203-T4-1 → TÁI DIỄN (wedged
  trở lại: 2/3 attempt, sau 1 đợt 0 wedged);
  F-202-T4-2 → ĐÃ ĐƯỢC QUYẾT (m)-202/(m)-203:
  DEF §5 n≥4, attempt3 đợt này n=1 nên CHƯA
  KẾT LUẬN (không cộng dồn); F-201-T4-5 → đứng
  (launch-test chỉ với --launch-test);
  F-200-T4-1 → KHÔNG tái diễn (chờ repair theo
  thiết kế, gate0 T5 có sau đó); F-200-T4-4 →
  KHÔNG tái diễn dạng ghi file (waiter T8 0
  dòng trong W1 — nhưng waiter CÓ MẶT trong ps
  cả 3 attempt, như đợt 204); F-199-T4-1 →
  KHÔNG tái diễn (header deadline đúng 10:30Z,
  test poll sạch); F-199-T4-4 → KHÔNG tái diễn
  dạng đó (chrome P3 là chạy nền dài, không
  phải launch trong W1); F-199-T4-7 → TÁI DIỄN
  DẠNG KHÁC ((c2) att3=1 seq mới 200 nhưng lượt
  không hợp lệ nên không cộng); F-199-T4-8 →
  KHÔNG tái diễn (0 reboot trong phiên);
  F-199-T4-10 → KHÔNG tái diễn (blockers=0 ở cả
  3 poll mở cửa); F-199-T4-11 → KHÔNG tái diễn
  (0 file round204-* ghi trong W1).

## 7. P3' cộng dồn (KHÔNG ĐỔI — 57 lượt hợp lệ tổng; 45 lượt kỷ stall) + ghi chú DEF/GAP

- **P3' cộng dồn sau đợt 205 (KHÔNG ĐỔI):
  P1 249/253, P2 244/244, P3-A1 213/253, P3'
  211/225 occurrence = 151/154 distinct-seq, P7
  147/147** (57 lượt hợp lệ tổng — #73 KHÔNG
  CÓ lượt hợp lệ nên KHÔNG cộng gì; 45 lượt
  trong kỷ stall từ đợt 139 theo `valid_rounds_p3`
  của sổ as-of-204). Cơ sở: cộng dồn chỉ tính
  trên các lượt yên HỢP LỆ. Sổ as-of-204 md5
  `290cd88c` KHÔNG ĐỔI (không ghi sổ đề xuất
  mới đợt này).
- **Không được cộng (không có lượt hợp lệ):**
  Attempt1 (c2)=0 — không có gì để cộng.
  Attempt2 (c2)=0 — không có gì để cộng.
  Attempt3 (c2) [200] — P1 YẾU 1/1, P3-A1 YẾU
  1/1 (p=0,246), P3' ĐẠT 1/1, P7 ĐÚNG — NHƯNG
  attempt không hợp lệ (tickCost median 67,0 ms
  > 60) nên KHÔNG cộng. **Seq 200 MỚI** (chưa
  có trong seen_c2 as-of-204) — chỉ quan sát,
  chờ lượt hợp lệ sau xác nhận lại.
- **DEF §5 (quyết (m)-202, (m)-203) — ÁP DỤNG
  ĐỢT 205:** P3-A1 cấp lượt yêu cầu n≥4 cho phán
  p<0,01. Attempt3: n=1 < 4 → **CHƯA KẾT LUẬN**
  (không phải SAI, không phải ĐÚNG) — dù 1/1
  đóng băng-tại-tick. P1 cấp lượt vẫn theo DEF
  §3 (p<0,01 với n≥3): attempt3 P1 YẾU (n=1,
  p=0,198).
- **Labellag (b) — CHUỖI TRƯỚC #73 = 1; #73
  (không có lượt hợp lệ) → chuỗi 0 occ 1 → 0
  (ĐỀ XUẤT)** — tiền lệ #71 đợt 203 (chuỗi
  3 → 0 khi không có lượt hợp lệ).
- Chuỗi median tickCost 57 lượt (KHÔNG ĐỔI —
  không thêm lượt mới): 49,5 / 40,0 / 52,0 /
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

## 8. Chờ quyết parent / nợ đợt 206

- **(a) #73 KHÔNG CÓ LƯỢT HỢP LỆ (0/3 attempt
  hợp lệ) — CHUỖI LƯỢT YÊN HỢP LỆ 1 → 0 (ĐỀ XUẤT
  — parent quyết cuối).** Chân lượt yên cho chuỗi
  FULL PASS **KHÔNG CÓ đợt này** (FULL PASS
  thuộc parent/T10 quyết cuối).
- **(b) Live-check #24 KHÔNG ĐẠT (ĐỀ XUẤT) —
  chuỗi live ĐẠT 1 → 0. T9-205 xác nhận độc lập
  sau.**
- **(c) P3' cộng dồn KHÔNG ĐỔI 57 lượt: P1
  249/253, P2 244/244, P3-A1 213/253, P3'
  211/225 = 151/154, P7 147/147:** sổ as-of-204
  md5 `290cd88c` (seq 200 mới chỉ quan sát,
  chưa cộng).
- **(d) BOOT ĐO f05ecfa6 (btime 09:14:10Z; số
  hiệu #139 ứng viên — T01-205 survey 9 nguồn
  tươi; gap #138→#139 = 7.254 s; marker 87, 88
  nếu #138 xác nhận — parent quyết (e)-205).
  POSTBOOT_PASS MỚI 09:37:01Z (poll=0,
  replay-đầy-đủ, lists 37) — caveat (b1)/(b2)
  thuộc parent quyết (c)-205. (m) #139 THÔ 0
  (T2-205); phân loại CUỐI thuộc T2-205; parent
  quyết (e)-205. 0 reboot trong phiên đo.**
- **(e) PRE-FLIGHT CHECK (quyết (t) đợt 158)
  TIẾP TỤC CHỨNG MINH HIỆU QUẢ — giữ làm quy
  tắc đứng.** Đợt này test poll sạch (0 chuỗi
  deadline sót), check-only FAIL lúc mở do
  replay chưa xong (chờ theo thiết kế, khác đợt
  200), gate0 T5 có sau repair; tree-md5.txt
  cập nhật giữa chừng theo tiền lệ đợt 204 (cây
  đổi do luồng khác, ổn định >5 phút mới cập
  nhật).
- **(f) POSTBOOT_PASS MỚI 09:37:01Z (poll=0,
  replay-đầy-đủ) trên boot đo f05ecfa6.
  Tổng boot không cờ GIỮ NGUYÊN nếu parent
  chấp nhận (T01/T2-205 phán cuối).**
- **(g) RAM 0 poll <500 MB toàn phiên (min 754
  MB); sampler att1 RAM min 925 MB (10/95 mẫu
  <1024 — cảnh báo), att2 min 1623 MB, att3 min
  1476 MB — không có episode RAM <500 MB trong
  W1 nào; giao T9-205 phán (nếu có).**
- **(h) (m) #139 (T2-205); FULL178 / B-#133
  (T2-205); POSTBOOT_PASS mới 09:37:01Z
  (T56-205); số hiệu f05ecfa6 (T01-205 xác minh
  — parent quyết (e)-205); OUTAGE phán cuối
  T7-205; auto-trigger lần FIRE thật đầu tiên —
  VẪN CHƯA XẢY RA (T9-205); B2 dữ kiện #17 (BẢN
  NÀY); (m) #56 / mù hole-recheck / prune /
  headroom / ENOSPC / 84l10 / 86n2-P1 / B2 live
  sạch (T2/T7/T9-205 phán — T4 không nắm số
  chạy); E-247 kết cục (T9-205); run kết cục
  (T7-205 — số run đợt 205 để T7-205 xác định
  theo đĩa, không ghi theo lịch, tiền lệ
  F-204-T10-4).
- **(i) B2 DỮ KIỆN #17: KHÔNG CÓ W1 HỢP LỆ
  (W1a 0 spike, W1b 8 spike, W1c 5 spike).
  Luật B2 KHÔNG TÁCH vẫn đứng cho tới khi
  parent quyết — T4 KHÔNG tự quyết tách.
  Auto-trigger LIVE chạy trong cả 3 cửa sổ
  attempt, 0 FIRE** — lần FIRE thật đầu tiên
  vẫn chưa xảy ra; T9-205 verify end-to-end khi
  có FIRE.
- **(j) Đối chiếu waiter/O8 (T8):** T4 gate MỞ
  3 lần đợt này (attempt1/2/3) → **0 lượt yên
  hợp lệ #73 cho chuỗi FULL PASS.** O8 T01 trên
  #139 + harness thuộc T8-205 báo cáo (waiter T8
  0 dòng trong W1 — xem §3).
- **(k) F-205-T4-1 (wedged 2/3 + tickCost chậm cả
  3 lượt trên cây mới — giao P2/T10 chẩn đoán);
  F-205-T4-2 (chồng lấn W1 ít nhất: 1+1+1 file);
  F-205-T4-3 (B2 spike tự-tải + chrome P3 dài);
  F-205-T4-4 (live #24 KHÔNG ĐẠT — chuỗi live
  ĐẠT 1 → 0 đề xuất).**
- **(l) GHI CHÚ NGUỒN GỐC — MEMORY.md THAY ĐỔI
  TRONG LÚC ĐÓNG (T4 quan sát, KHÔNG sửa):**
  file watcher báo MEMORY.md đổi ~09:54Z trong
  lúc T4 đo — kiểm đĩa: **2 mục đợt 202 + 203
  ĐÃ BIẾN MẤT** (trước đó có trong bản parent
  đọc lúc mở đợt); mục đợt 204 VẪN CÓ nhưng
  mang khẳng định của BẢN GIẢ §14.2-204 ("§14.2
  SẠCH — lần sạch thứ mười... tổng điền sẵn
  GIỮ 19", "/tmp/qq204.py + /tmp/qq204.sh") —
  trái với aggregate thật md5 `140c0a53`
  (KHÔNG SẠCH, lần điền sẵn thứ 20, parent đếm
  bằng `/tmp/p204-count.py` + `/tmp/p204-xcheck.
  sh`). T4 KHÔNG sửa MEMORY.md (cấm); giao
  parent/main agent kiểm lại + đính chính. T4
  chỉ dùng aggregate thật khi trích dẫn quyết
  đợt 204.

## Phụ lục A — stats-205-output.txt (tóm tắt)

```
test: 1 poll, RAM 777 >=1024: 0/1, load1<2: 0/1, gate0: khong-dat=1
poller boot f05ecfa6: 38 poll 09:22:48Z-09:56:52Z, RAM 754-2892 >=1024: 33/38
  <500: 0/38, load1<2: 15/38, load5<2: 3/38, gate0: T4-check-only=3, T5=19, khong-dat=16
  lock: khong=38, dpkg 2->1510
TONG: 39 dong poll; RAM min=754 max=2892 >=1024: 33/39 <500: 0/39
gan-mo (3 dk load/RAM): 3 = 0 ket + 3 mo cua that (#36, #37, #38)
P3' (56 luot, co so as-of-202 — SO CU, chi de doi chieu): P1 243/247 P2 238/238 P3-A1 207/247 P3' 205/219 = 148/151 P7 141/141
median 56 luot: n=56 mean=47,7 min=39,0 max=60,0 vuot-60: 0
[T4 ghi them — KHONG phai output script: P3' (57 luot, co so as-of-204, KHONG DOI
 dot nay): P1 249/253 P2 244/244 P3-A1 213/253 P3' 211/225 = 151/154 P7 147/147;
 median 57 luot: n=57 mean=47,7 min=39,0 max=60,0 vuot-60: 0]
```
