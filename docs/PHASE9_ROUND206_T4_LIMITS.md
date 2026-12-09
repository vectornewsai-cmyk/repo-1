# PHASE9_ROUND206_T4_LIMITS.md

**Đợt:** 206. **Luồng:** T4 — đo lượt yên WebKit #74 trên boot
fc4892ae — 0 LƯỢT HỢP LỆ (0/3 attempt hợp lệ)
+ **#74 KHÔNG CÓ LƯỢT HỢP LỆ — 0/3 attempt hợp lệ
  (attempt1 20/20 NHƯNG B2 vi phạm + tickCost 93,0 ms;
  attempt2 20/20 NHƯNG B2 vi phạm + tickCost 85,0 ms;
  attempt3 20/20 + lớp B ĐẠT 5/5 NHƯNG tickCost median
  85,0 ms > 60). Chuỗi lượt yên hợp lệ GIỮ 0
  (ĐỀ XUẤT — parent quyết cuối)** — đã 0 từ #73
  (đợt 205, chuỗi 1 → 0); đợt này vẫn 0.
+ **BOOT ĐO: fc4892ae (btime 11:13:26Z; số hiệu
  #140 ứng viên theo T01-206 survey 9 nguồn tươi —
  parent quyết (e)-206).** POSTBOOT_PASS
  round206-t56 CÓ 11:39:31Z (poll=0, replay-đầy-
  đủ, dpkg 1510, cache 174, lists 37).
  **0 reboot trong phiên đo (1 boot duy nhất;
  F-202-T4-1 KHÔNG tái diễn).**
+ **LIVE-CHECK #25: KHÔNG ĐẠT (ĐỀ XUẤT) — KHÔNG
  CÓ cửa sổ hợp lệ, chuỗi live ĐẠT GIỮ 0
  (ĐỀ XUẤT).** B2 dữ kiện #18: **KHÔNG CÓ W1
  HỢP LỆ** (W1a 24 spike, W1b 21 spike, W1c 0
  spike — xem §3). Auto-trigger 0 FIRE cả 3 cửa sổ.
+ **P3' CỘNG DỒN KHÔNG ĐỔI — 57 lượt hợp lệ:
  P1 249/253, P2 244/244, P3-A1 213/253, P3'
  211/225 occ = 151/154 distinct-seq, P7
  147/147.** Sổ as-of-205 (= as-of-204) md5
  `290cd88c` KHÔNG ĐỔI (không thăng cấp sổ đợt này).
  Labellag (b): att1 6 occ/1 event, att2 8 occ/
  1 event, att3 0 occ — quan sát; **chuỗi 0 occ
  GIỮ 0 (ĐỀ XUẤT)** (không có lượt hợp lệ).
+ **CÂY ĐỔI 2 LẦN TRƯỚC ATTEMPT ĐẦU — #74 ĐO
  TRÊN CÂY MỚI (F-206-T4-6):** preview.tsx
  881dfad9 → 0656437c (~11:55Z) → ccaf93b2
  12:01:40Z do P2-206 ship R3 (7 khung high-noise);
  tree-md5.txt cập nhật 12:09:28Z sau khi cây ổn
  định >5 phút. Cả 3 attempt chậm (tickCost
  median 93,0 / 85,0 / 85,0 ms) TRÊN CÂY MỚI —
  xem chẩn đoán F-205-T4-1 (§6).
+ **W1-ACTIVE: tạo/xóa đúng cả 3 attempt**
  (xóa 12:36:34Z / 12:41:50Z / 12:47:01Z).
  Đường đầy đủ: `hidden_files/round206-t4/
  W1-ACTIVE` (KHÔNG phải `~/workspace/repo-1/
  W1-ACTIVE` — kiểm CẢ HAI đường trước mọi việc
  nặng + lúc đóng; cả hai đều KHÔNG còn).
+ **FULL PASS: chân lượt yên KHÔNG CÓ đợt này**
  (0 lượt hợp lệ #74; chân O8 + harness thuộc
  T8-206 — T8 chưa đóng lúc T4 đóng).
**Ngày:** 28/11/2026 (lượt cron 18:35 +07 28/11 =
11:35:51Z). **Boot đo:** fc4892ae
(1 boot duy nhất; 75 poll thật + 3 attempt).

## 0. Verdict tổng

- **#74 KHÔNG CÓ LƯỢT HỢP LỆ — 0/3 attempt hợp
  lệ.** Attempt1 20/20 + lớp B2 VI PHẠM
  (load1_max 5,16) + tickCost median 93,0 ms;
  attempt2 20/20 + lớp B2 VI PHẠM (load1_max
  5,27) + tickCost median 85,0 ms; attempt3
  20/20 + lớp B ĐẠT 5/5 NHƯNG tickCost median
  85,0 ms > 60 → **KHÔNG hợp lệ. Ngân sách dùng
  3/3; poller thoát sau attempt3 12:48:04Z
  (hết ngân sách, không có lượt hợp lệ).**
  Chuỗi lượt yên hợp lệ GIỮ 0 (ĐỀ XUẤT).
  **0 attempt wedged đợt này** (cả 3 đều 20/20 —
  khác #73: 2 wedged; nhưng cả 3 đều chậm >60).
- **(c2) quan sát (KHÔNG cộng dồn vì không có
  lượt hợp lệ): att1 [253] (đã thấy trong sổ);
  att2 [133, 272] (cả hai MỚI); att3 [263 MỚI,
  288 đã thấy].** P1/P3-A1 mọi attempt đều YẾU
  (n=1–2 <3/<4 — CHƯA KẾT LUẬN theo DEF §5);
  P3' ĐẠT 1/1, 2/2, 2/2; P7 ĐÚNG cả 3 (xem §7).
- **Labellag (b): att1 6 occ ≥5f (1 event, lag
  max +15f); att2 8 occ (1 event, lag max +20f);
  att3 0 occ** — quan sát, không cộng chuỗi
  (không có lượt hợp lệ). Chuỗi 0 occ GIỮ 0
  (ĐỀ XUẤT).
- **B2 DỮ KIỆN #18: KHÔNG CÓ W1 HỢP LỆ** — W1a
  24 spike, W1b 21 spike, W1c 0 spike (b2watch +
  sampler T4 khớp từng cửa sổ). **Live-check #25
  KHÔNG ĐẠT (ĐỀ XUẤT)** — chuỗi live ĐẠT GIỮ 0.
- **0 VI PHẠM PHÍA T4** (không script nặng nào
  trong lúc gate0wait; không probe dpkg nào trong
  cả phiên; launch-test riêng KHÔNG chạy đợt này
  — F-201-T4-5 đứng). Chồng lấn ghi nhận trong
  W1: **W1a 0 file + b2-spikes.log append ×24
  (T9 daemon); W1b 0 file + append ×21; W1c 3
  file theo mtime (F-206-T4-2)** — giao (p)-206.
  **T8 waiter: 0 dòng trong W1** (KHÔNG VI PHẠM
  — xem §3).
- **Cây lúc đo:** `apps/web/src/preview.tsx` md5
  `ccaf93b2` trong cả 3 attempt (0 lần đổi trong
  lúc đo; đổi 2 lần TRƯỚC attempt đầu do P2-206
  ship R3); lúc đóng cờ vẫn `ccaf93b2`.
- **Cờ:** `hidden_files/round206-t4.done` viết lúc
  đóng, CÓ NỘI DUNG. **Boot lúc viết cờ là
  fc4892ae — CÙNG boot đo.**

## 0b. Pre-flight check — QUY TẮC ĐỨNG (quyết (t) đợt 158 + bổ sung tới F-201-T4-5)

Chạy **trước mọi attempt, trước khi mở poller**
(11:39–11:40Z), ghi vào `hidden_files/round206-t4/
preflight-206.txt`.

- **md5 khớp hệt bản đợt 205:** b.json `078938cf…`,
  probe `4291e539…`, vite T4 `e3e874e1…`, sổ
  as-of-205 (= as-of-204) md5 `290cd88c` (occ
  211/225, distinct 151/154, valid_rounds_p3 45,
  non_dat_in_union [260, 364, 498]). **Tree lúc
  mở:** preview.tsx `881dfad9` (đọc trực tiếp
  ~11:38Z) — **ĐỔI 2 lần sau đó → ccaf93b2 do
  P2-206 ship R3 (xem F-206-T4-6); tree-md5.txt
  ĐÃ CẬP NHẬT ccaf93b2 lúc 12:09:28Z sau khi cây
  ổn định >5 phút (poll #32–#39 đều ghi
  ccaf93b2), theo tiền lệ đợt 205.**
- **10/10 analyzer** có mặt; `bash -n` OK 5 script
  T4; `py_compile` OK 12 file py + copy script;
  media `stripes-nonperiodic.mp4` có mặt
  (`apps/web/public/`); không có `vite.lock`,
  không có `attempt-done-*`.
  **Playwright-core (npm): KHÔNG tìm thấy** (như
  đợt 205 — launch test dùng MiniBrowser trực
  tiếp).
- **Deadline epoch KIỂM TRƯỚC KHI KHỞI ĐỘNG:**
  `2026-11-28 13:30:00 UTC` → **1795872600**
  (hạn cờ ~14:00Z = 1795874400, hạn cứng
  14:35:51Z = 1795876551); test poll header
  deadline đúng `13:30:00Z` — 0 chuỗi sót
  (F-199-T4-1 KHÔNG tái diễn).
- **Copy-forward 205 → 206 (script python thay thế
  có neo, KHÔNG sed global):** deadline `10:30Z
  28/11` → `13:30Z 28/11`; hạn cờ/cứng →
  `14:00Z`/`14:35:51Z`; T5FLAG chính
  `round206-t56/` + fallback `round205-t56/`;
  `T4-205a` → `T4-206a`; `WebKit #73` → `#74`;
  glob `round204-*` → `round205-*`. Lỗi neo 0 lần.
  **WIRE p1p3p7 ĐÃ CÓ SẴN trong
  run-analyzers-206.sh — chỉ assert (1 lần),
  KHÔNG chen lại.**
  **W1-ACTIVE ĐÃ WIRE vào run-attempt-206.sh:**
  tạo ngay sau `touch marker`, xóa ngay sau
  LOCKV2 trả về + trong trap EXIT. `bash -n` OK
  sau sửa. **W1-ACTIVE KIỂM CẢ HAI ĐƯỜNG trước
  mọi việc nặng (quy tắc đứng (p)-204):**
  `hidden_files/round206-t4/W1-ACTIVE` +
  `~/workspace/repo-1/W1-ACTIVE` — cả hai đều
  KHÔNG TỒN TẠI lúc mở (11:39Z).
- **`cp` (KHÔNG dùng `cp -a` — tránh EPERM
  ownership F-170-T4-1):** chỉ copy 22 file làm
  việc (không copy log/JSON kết quả đợt 205).
- **Freeze check (F-164-T4-1):** `round205-t4` còn
  **0 file làm việc** mtime ≥ 11:35:51Z (đợt 206
  mở).
- **GATE0 LÚC MỞ: T5 ĐÃ CÓ + CHECK-ONLY PASS.**
  round206-t56/POSTBOOT_PASS ghi 11:39:31Z
  (boot fc4892ae, poll=0, replay-đầy-đủ, dpkg 1510,
  cache 174, lists 37).
  **Check-only chạy tay exit=0 PASS**
  (xem `preflight-postboot-206.log`): GST đủ
  isomp4 + libav, apt đủ 11 package. KHÁC đợt
  205 (FAIL lúc mở) — replay xong trước khi T4 mở.
  F-200-T4-1 KHÔNG tái diễn.
- **F-201-T4-5 đứng:** launch-test chỉ với cờ
  `--launch-test`. **Launch-test riêng KHÔNG chạy
  đợt này**; launch chứng minh bằng attempt 20/20
  trên WebKit 27,2.
- **X11 lúc mở: `/tmp/.X11-unix/` TRỐNG** — 0 X
  server đang chạy.
- **RAM lúc mở ~1305–1351 MB avail (11:39Z — các
  luồng khác đang chạy nặng, boot mới 11:13Z);
  load1 ~4,88–5,62 lúc mở.** Poller chờ gate A
  đúng thiết kế.
- **T9-206 đã chạy lúc T4 mở:** `b2watch.sh`
  (pid 41563, từ 11:38Z) + `sampler.sh` (pid
  41561, từ 11:38Z) — dữ kiện B2/live có sẵn.
  T56-206: replay-watch-206.sh (pid 49109, từ
  11:39Z).
- **DEF §5 (quyết (m)-202, (m)-203):** P3-A1 cấp
  lượt yêu cầu n≥4 cho phán p<0,01; ở n<4,
  P3-A1 cấp lượt là CHƯA KẾT LUẬN (không phải
  SAI). Áp dụng đợt 206 cho cả 3 attempt (n=1–2
  — xem §7).
- **F-176-T4-2 / F-185-T4-2: KHÔNG TÁI DIỄN.**

## 1. Poller — 75 poll thật (1 test + 74), 3 lần cửa mở, 0 reboot

- **Test (POLL_TEST=1), 1 poll, boot fc4892ae
  (11:39:47Z):** RAM 1351 MB, load1 4,88/load5
  2,59, lock=khong, blockers=0, gate0=T5
  (round206-t56/POSTBOOT_PASS), postboot_exit=0,
  apt=0, dpkg 1510 → **TEST-POLL-OK exit 7 đúng
  thiết kế.** Header deadline đúng 13:30:00Z —
  0 chuỗi sót.
- **Poller instance 2 — boot fc4892ae, 74 poll
  (11:40:03Z–12:43:11Z), 3 lần cửa mở:** RAM
  ≥1024: **49/74** (min 433, max 3032 MB);
  **<500: 4/74** (chuỗi dài nhất 3 poll);
  load1<2: 35/74; load5<2: **25/74**; gate0:
  **T5=74** (cả 74 poll — POSTBOOT_PASS có từ
  trước khi mở poller); lock=khong 74;
  blockers>0: 3 poll (#17/#28/#32, snapshot
  F-145-T4-2); apt>0: 0 poll; dpkg 1510→1510.
  **RAM kẹt 433–656 MB suốt polls #50–#66**
  (load đã <2 nhưng RAM chưa đủ 1024 — cửa mở
  muộn do RAM, không phải do tải); RAM hồi lên
  2809 MB ở poll #71 (chrome T8/P4 chạy xong)
  rồi 3023 MB ở poll #72 mới mở cửa.
- **Cửa mở 3 lần:** poll #70 12:32:33Z (RAM 1129
  MB, load1 1,79, load5 1,72, lock=khong,
  blockers=0, apt=0, gate0=T5) → attempt1; poll
  #72 12:37:58Z (RAM 3023 MB, load1 1,23, load5
  1,89) → attempt2 (mở lại ngay sau analyzer
  attempt1 — gate vẫn mở); poll #74 12:43:11Z
  (RAM 2970 MB, load1 1,17, load5 1,99) →
  attempt3. Poller thoát sau attempt3 không hợp
  lệ lúc 12:48:04Z (hết ngân sách 3/3).
- **Phân rã 75 dòng poll thật (1 test + 74):**
  RAM≥1024: 50/75; RAM<500: **4/75**.
  load1<2: 35/75; load5<2: 25/75.
  **"gan-mo" (3 điều kiện load/RAM): 3** = 0 lần
  kẹt gan-mo + đúng 3 lần mở cửa thật (#70, #72,
  #74). gate0: T5=75 (gồm test). blockers>0: 3
  poll. apt>0: 0 poll. dpkg 1510→1510.
  (77 dòng `poll #` = 74 dòng poll thật + 3 dòng
  snapshot blockers phụ #17/#28/#32.)
- **0 reboot trong phiên đo** (boot duy nhất
  fc4892ae từ lúc mở poller tới lúc đóng cờ).

## 2. Attempt — 3 attempt (ngân sách dùng 3/3), 0 lượt hợp lệ

- **attempt1-fc4892ae: 20/20 (exit=0) + B2 VI PHẠM
  + tickCost median 93,0 ms — KHÔNG hợp lệ,
  KHÔNG tính verdict.** Cửa sổ: marker 12:32:33Z
  → attempt-done 12:36:34Z (inner-end 12:36:28Z,
  probe_exit=0; vite lock giữ 241 s; W1-ACTIVE
  xóa 12:36:34Z). JSON 2.174.032 B; flip wallMs
  37.460 ms.
  **tickCost:** tổng n=376 median **93,0** p90
  141,0 max 218 min 33; hậu flip+2000ms n=288
  median 92,0. tBlend gap median 177,0 (p90
  300,2, max 3426). BlendTick/pass 14,6;
  rAF/pass median 24 (17–29). webkit=27,2,
  pageErrs=[].
  **Lớp B: B1 ĐẠT** (load5 cuối 2,02);
  **B2 VI PHẠM (sampler load1_max 5,16)**; B3
  ĐẠT; **B4 ĐẠT (dpkg delta 0)**; **B5 ĐẠT
  (RAM min 808 MB, 0 mẫu <500; 13/113 mẫu
  <1024)**.
  **(c2) = 1 seq [253]** (coverage 1/1) → P1 YẾU
  1/1 (p=0,463 — n=1 <3); P3-A1 YẾU 1/1
  (p=0,416 — n=1 <4, CHƯA KẾT LUẬN theo DEF §5); **P3' ĐẠT 1/1** (stall 5);
  **P7 ĐÚNG** (0 entry trễ ≥+1f; đối chứng
  0/287). Seq 253 ĐÃ THẤY trong sổ (không mới).
  **Labellag (b): 6 occ ≥5f** (1 event, M=39,
  tBlend 101998–102467, lag max +15f) — quan sát,
  không cộng chuỗi. **Perpass (20 pass):**
  median **84,5–106,0 ms** (không pass nào
  ≤60); load1 mean theo pass 2,84–5,13; RAM
  mean 972–1265 MB. r=−0,27/−0,21 (chỉ mô tả).
- **attempt2-fc4892ae: 20/20 (exit=0) + B2 VI PHẠM
  + tickCost median 85,0 ms — KHÔNG hợp lệ,
  KHÔNG tính verdict.** Cửa sổ: marker 12:37:58Z
  → attempt-done 12:41:50Z (inner-end 12:41:45Z,
  probe_exit=0; vite lock giữ 232 s; W1-ACTIVE
  xóa 12:41:50Z). JSON 2.307.325 B; flip wallMs
  34.748 ms.
  **tickCost:** tổng n=401 median **85,0** p90
  107,0 max 196 min 31; hậu flip+2000ms n=296
  median 84,5. tBlend gap median 129,0 (p90
  210,4, max 2774). BlendTick/pass 15,9;
  rAF/pass median 26 (21–31). webkit=27,2,
  pageErrs=[].
  **Lớp B: B1 ĐẠT** (load5 cuối ~2,2);
  **B2 VI PHẠM (sampler load1_max 5,27)**; B3
  ĐẠT; **B4 ĐẠT (dpkg delta 0)**; **B5 ĐẠT
  (RAM min 1644 MB, 0 mẫu <1024)**.
  **(c2) = 2 seq [133, 272]** (coverage 2/2) →
  P1 YẾU 2/2 (p=0,167 — n=2 <3); P3-A1 YẾU 2/2
  (p=0,089 — n=2 <4 nên CHƯA KẾT LUẬN theo DEF
  §5); **P3' ĐẠT 2/2** (stall 3, 4); **P7 ĐÚNG**
  (0 entry trễ ≥+1f; đối chứng 0/294). **Seq 133
  + 272 đều MỚI** (chưa có trong sổ as-of-205) —
  chỉ quan sát, chờ lượt hợp lệ sau xác nhận lại.
  **Labellag (b): 8 occ ≥5f** (1 event, M=42,
  tBlend 58736–59412, lag max +20f) — quan sát,
  không cộng chuỗi. **Perpass (20 pass):**
  median **78,0–93,0 ms** (không pass nào ≤60);
  load1 mean theo pass 1,26–5,26; RAM mean
  1694–2297 MB. r=−0,25/+0,39 (chỉ mô tả).
- **attempt3-fc4892ae: 20/20 (exit=0) + lớp B
  ĐẠT 5/5 NHƯNG tickCost median 85,0 ms > 60 —
  KHÔNG hợp lệ, KHÔNG tính verdict.** Cửa sổ:
  marker 12:43:12Z → attempt-done 12:47:01Z
  (inner-end 12:46:57Z, probe_exit=0; vite lock
  giữ 229 s; W1-ACTIVE xóa 12:47:01Z). JSON
  2.336.753 B; flip wallMs 34.228 ms.
  **tickCost:** tổng n=408 median **85,0** p90
  112,0 max 201 min 30; hậu flip+2000ms n=292
  median 86,0. tBlend gap median 134,0 (p90
  263,8, max 3193). BlendTick/pass 16,2;
  rAF/pass median 26 (21–32). webkit=27,2,
  pageErrs=[].
  **Lớp B 5/5 ĐẠT:** B1 (load5 cuối 1,85); B2
  (load1_max 2,31); B3 (không reboot); B4 (dpkg
  delta 0); **B5 ĐẠT (RAM min 1587 MB, 0 mẫu
  <1024)**. **(c2) = 2 seq [263, 288]**
  (coverage 2/2) → P1 YẾU 2/2 (p=0,192 — n=2
  <3); P3-A1 YẾU 1/2 (p=0,582 — n=2 <4 nên
  CHƯA KẾT LUẬN theo DEF §5); **P3' ĐẠT 2/2**
  (stall 8, 3); **P7 ĐÚNG** (0 entry trễ ≥+1f;
  đối chứng 0/290). **Seq 263 MỚI, 288 đã thấy**
  — chỉ quan sát. **Labellag (b): 0 occ ≥5f.**
  **Perpass (20 pass):** median **75,0–98,0 ms**
  (không pass nào ≤60 — dù load1 mean theo pass
  GIẢM dần 2,00 → 1,06); RAM mean 1628–2213 MB.
  r=−0,01/−0,15 (chỉ mô tả).
  **Attempt3 là bằng chứng sạch-nhưng-chậm:**
  B 5/5, load1_max 2,31, mọi pass median ≥75 ms
  — chậm KHÔNG do tải (xem §6).
- **Ngân sách dùng 3/3; poller thoát 12:48:04Z
  (hết ngân sách, không có lượt hợp lệ).** W2/W3
  là attempt2/attempt3 (đã dùng hết, không còn
  retry).

## 3. B2 spike / đối chiếu sampler T9 + kiểm chứng live + chồng lấn + W1-ACTIVE

- **KIỂM B2 — DỮ KIỆN #18 (cách đếm (j)-200: mỗi
  đợt = 1): KHÔNG CÓ W1 HỢP LỆ.** Watcher T9
  (b2watch.sh, poll load1 mỗi 2 s, ghi spike
  khi load1 ≥ 3,0; mỗi spike ghi boot_id;
  tổng 346 spike trên boot fc4892ae lúc kiểm):
  **W1a: 24 spike** (12:32:33–12:36:34Z; max
  5,16 lúc 12:33:49Z); **W1b: 21 spike**
  (12:37:58–12:41:50Z; max 5,27 lúc 12:39:25Z);
  **W1c: 0 spike** (12:43:12–12:47:01Z; max
  <3,0). Sampler T4 xác nhận độc lập từng cửa
  sổ: W1a load1_max 5,16; W1b load1_max 5,27;
  W1c load1_max 2,31 — KHỚP T9 từng số. T4 chỉ
  báo số, KHÔNG tự quyết tách.
- **B2 SPIKE — NGUYÊN NHÂN (xem F-206-T4-3):**
  W1a max 5,16 lúc 12:33:49Z do WebKitWebProces
  58,0% + MiniBrowser 22,5% (probe T4) + chrome
  34,4% (P3 longA pid 225366) + hatch 18,9%;
  W1b max 5,27 lúc 12:39:25Z: 63,4% + 26,0% +
  33,4% (cùng pid) + 18,4%. Chrome P3 là renderer
  chạy nền dài (profile longA-300s), có mặt trong
  ps-before/after cả 3 attempt — không phải
  launch trong W1.
- **AUTO-TRIGGER LIVE — 0 FIRE CẢ 3 CỬA SỔ.**
  Live `dry_run=False guard=6291456 consec=2`
  (T9-206). Mẫu autotrigger trong các cửa sổ:
  W1a 4 mẫu (12:32:43 load1 2,26; 12:33:43
  load1 4,65; 12:34:43 load1 3,21; 12:35:43
  load1 1,50; avail max 1.491.160 kB); W1b 4
  mẫu (12:38:43 load1 3,98; 12:39:43 load1 4,74;
  12:40:43 load1 2,35; 12:41:43 load1 1,10;
  avail max 2.096.888 kB); W1c 4 mẫu (12:43:43
  load1 1,71; 12:44:43 load1 1,25; 12:45:43
  load1 0,85; 12:46:43 load1 2,21; avail max
  2.086.088 kB) — **tất cả trigger=watch,
  consec=0: 0 FIRE / 0 WOULD-FIRE.** Max avail
  mọi cửa sổ < guard 6.291.456 kB. (Tổng mẫu
  live 74 lúc kiểm; T9-206 xác nhận độc lập sau
  — T9 chưa đóng lúc T4 đóng.)
- **QUYẾT (p) — KIỂM CHỨNG LIVE LẦN 25: KHÔNG
  ĐẠT (F-206-T4-4, ĐỀ XUẤT — chuỗi live ĐẠT
  GIỮ 0).** Áp ĐÚNG định nghĩa (p)-192 như đã
  áp ở #19 (đợt 200), #20 (đợt 201), #21 (đợt
  202) và #23 (đợt 204) — đợt này **KHÔNG CÓ
  cửa sổ hợp lệ** (attempt1/2 B2 vi phạm,
  attempt3 tickCost 85,0 > 60) nên KHÔNG ĐẠT —
  W1c 0 spike + 0 FIRE cũng không cứu được vì
  attempt3 không hợp lệ. T9-206 xác nhận độc
  lập sau (T9 chưa đóng lúc T4 đóng).
- **W1-ACTIVE: tạo/xóa đúng cả 3 attempt:**
  W1a tạo 12:32:33Z, xóa 12:36:34Z; W1b tạo
  12:37:58Z, xóa 12:41:50Z; W1c tạo 12:43:12Z,
  xóa 12:47:01Z (xóa ngay sau LOCKV2 trả về;
  trap EXIT là dự phòng thứ hai). **Kiểm lúc
  đóng (cả hai đường): file KHÔNG còn tồn tại**
  (`hidden_files/round206-t4/W1-ACTIVE` +
  `~/workspace/repo-1/W1-ACTIVE`).
- **CHỒNG LẤN — LIỆT KÊ ĐẦY ĐỦ THEO CỬA SỔ (kiểm
  file hidden_files mtime trong cửa sổ, loại
  round206-t4 — phương pháp đợt 205; append
  vào log đứng kiểm bằng nội dung, không bằng
  mtime):**
  **W1a (12:32:33–12:36:34Z) — 0 file theo
  mtime (F-206-T4-2)** + `round206-t9/
  b2-spikes.log` append ×24 spike-entry (T9
  daemon — ghi log đứng; mtime cuối 12:49Z nằm
  ngoài cửa sổ nên phương pháp mtime không thấy,
  như tiền lệ đợt 205).
  **W1b (12:37:58–12:41:50Z) — 0 file theo
  mtime (F-206-T4-2)** + `b2-spikes.log`
  append ×21 spike-entry (T9 daemon).
  **W1c (12:43:12–12:47:01Z) — 3 file theo
  mtime (F-206-T4-2):** `round206-t9/
  w1-check-mid.log` 12:44:53Z (T9 — kiểm W1
  trước mid probe, xem dưới); `vite-lock-v2.log`
  12:47:01Z + `vite.lock.queue/cooldown-t4`
  12:47:01Z (T4 TỰ GHI — log RELEASED của
  LOCKV2 khi attempt3 trả lock, đúng giây cửa
  sổ đóng; không phải luồng khác).
  `b2-spikes.log` append ×0 trong W1c (0 spike).
  Giao T2/P1/P2/P3/P4/T56/T9/parent phán (p)-206
  (theo quy tắc tinh chỉnh (p)-200: ghi file hay
  workload nặng trong cửa sổ mới tính).
  **0 file round205-* nào bị sửa trong cả 3 W1**
  (check glob đợt trước trong t4-attempt-inner.sh
  — kết quả trống cả 3 lần).
  **ps-before/after W1 — waiter T8:** launcher
  `wait-t4-t5-206t8.sh` — log waiter
  `repo-1/hidden_files/round206-t8/smoke/
  wait-t4-t5.log` (64 dòng toàn phiên) có **0
  dòng trong W1** (poll 12:32:31Z — 2 s TRƯỚC
  khi W1a mở; poll 12:42:31Z — sau khi W1b
  đóng; poll 12:47:32Z — sau khi W1c đóng).
  **T8 waiter KHÔNG VI PHẠM** (0 ghi file trong
  W1 — tiền lệ (p)-203/204/205). **Shell giám
  sát của parent trong W1:** các shell chỉ-đọc
  (tail/ls/grep, sleep) của parent-agent xuất
  hiện trong ps-before/after cả 3 attempt — 0
  ghi file, 0 workload nặng: **ghi nhận, KHÔNG
  VI PHẠM**.
  **Sampler live T9 trong W1:** `b2watch.sh` +
  `sampler-autotrigger.py --live` — daemon
  đứng; theo (p)-200 KHÔNG VI PHẠM.
  **T9 w1-check-mid trong W1c:** T9 kiểm W1 lúc
  12:44:30Z (thấy W1-ACTIVE của T4 đúng), KILL
  driver pid 41564 lúc 12:44:39Z để HOÃN mid
  probe ra sau W1 (không chạy probe nặng trong
  W1 — đúng quy tắc), ghi `w1-check-mid.log`
  12:44:53Z (1 file trong W1c) + đếm ENOSPC mid
  = 62 (số của T9, T9-206 báo cáo).
  **ps-before W1a/W1b/W1c: chrome P3 longA
  renderer (pid 225366, profile longA-300s)** —
  chạy nền dài, có mặt cả 3 attempt (xem
  F-206-T4-3).
- **T56 REPAIR — 0 CHỒNG TRONG W1**
  (POSTBOOT_PASS fc4892ae ghi 11:39:31Z, TRƯỚC
  marker đầu 12:32:33Z; dpkg delta 0 trong cả
  3 cửa sổ; apt=0 ở cả 3 poll mở cửa). Verify
  trước cửa attempt đầu — KHÔNG tính vi phạm
  (tiền lệ (p)-199).
- **Ghi trong các cửa sổ attempt: CHỈ CÓ GHI
  CỦA CÁC LUỒNG KHÁC (xem trên).**
  `run-analyzers-206.sh` chạy NGOÀI cửa sổ cả
  3 lần.

## 4. Replay/postboot + 0 reboot trong phiên

- **Boot fc4892ae (btime 11:13:26Z; số hiệu #140
  ứng viên — T01-206 survey 9 nguồn tươi lúc
  11:37:49Z + 11:38:08Z; gap #139→#140 =
  7.156 s; marker 88, 89 nếu #140 xác nhận —
  parent quyết (e)-206). POSTBOOT_PASS MỚI ĐÃ
  CÓ 11:39:31Z** (T56-206; T4 chỉ ghi nhận):
  "boot fc4892ae-7ad1-45f0-9adc-b235e81b9e9b
  (btime 2026-11-28 11:13:26Z; watcher-206) —
  replay-day-du: dpkg 1510 dong; cache 174 .deb;
  lists 37; postboot PASS poll0 doc lap exit 0
  luc 2026-11-28T11:39:31Z; POSTBOOT_PASS moi ghi
  2026-11-28T11:39:31Z poll=0 (replay-day-du); co
  cu f05ecfa6 luu POSTBOOT_PASS-f05ecfa6".
  **Hồ sơ dpkg/cache/lists GIỐNG HỆT #139
  (1510/174/37).** Caveat (b1)/(b2) thuộc parent
  quyết (c)-206.
- **T01-206 survey:** script `boot-survey-206t01.sh`
  ghi "#140 candidate (fresh)"; uptime lúc survey
  24m32,61s / 24m42,12s; /proc/1 start_ticks 1788
  = btime +17,88 s (cùng mẫu chenh 17 s như
  F-205-T10-2). **T4 KHÔNG tự gán số hiệu**
  — số hiệu + (m) thuộc T01/T2-206; parent quyết
  (e)-206.
  **(m) #140 THÔ = 0** (T01-206 + T2-206: requeue
  eid 11896 btime+50,082 s — NGOÀI cửa trên
  0,282 s, MỎNG NHẤT TỪNG ĐO; phân loại CUỐI
  thuộc T2-206; parent quyết (f)-206).
  **(m) #138 FINAL DƯƠNG / #139 FINAL 0**
  (T2-206); **FULL179 n=179; B-#134 = TRUE**
  dưới cả hai cách đọc (T2-206).
- **Check-only của T4:** PASS lúc mở (11:39Z,
  replay đã xong — khác đợt 205) → PASS suốt
  phiên (gate0 T5 cả 74 poll; check-only chạy
  mỗi 4 poll, pb_age luôn ≤3). F-200-T4-1 KHÔNG
  tái diễn.
- **Watcher-206:** T4 không theo dõi trực tiếp
  trạng thái watcher — thuộc T56-206 báo cáo
  (replay-watch-206.sh có mặt 11:39Z;
  watcher-205 chết theo reboot #140).
- **Run 216 (29d27415) SUCCEEDED** (finished
  11:19:04Z — lượt cron đợt 205; kết cục/CA
  thuộc T7-206). **Run 217 (4797ed0b) = run của
  đợt 206** (sched 11:35:51Z; kết cục thuộc
  T7-206).

## 5. Bằng chứng + files

- **LIMITS này:**
  `docs/PHASE9_ROUND206_T4_LIMITS.md`.
- **Script snapshot để stage (trong repo
  `apps/web/scripts/` — md5 khớp bản làm việc ở
  `hidden_files/round206-t4/`):**
  `poll-wait-t4-206.sh` (5fb678c6), `run-attempt-206.sh`
  (d56804b9), `run-analyzers-206.sh` (4de4a88d),
  `distinct-seq-206.py` (917b71ce).
  **KHÔNG stage lại probe** (byte-identical đợt
  148–205, md5 `4291e539…`), **`t4-attempt-inner.sh`
  / `check-classb-t4.sh`** (theo mẫu 149–205: chỉ
  stage 4 script trên), **`b.json`** (md5
  `078938cf…`) và **`stats-206.py`** (helper làm
  việc).
- **Script làm việc (hidden_files, không stage):**
  5 script T4 + 10 analyzer `analyze-t4-*.py` +
  `vite.t4-temp.config.mjs` + `b.json` + probe +
  `tree-md5.txt` (ccaf93b2) + `stats-206.py` +
  `distinct-seq-206.py` + `distinct-seq-ledger.json`
  (as-of-205, md5 `290cd88c` — KHÔNG ĐỔI) +
  `distinct-seq-ledger-205.json` (cơ sở as-of-205)
  + `preflight-206.txt` + `preflight-postboot-206.log`
  + `round206-t4-copy.py`.
- **Log/evidence (hidden_files/round206-t4/, không
  stage):** `poll-t4.log` (74 poll + 3 lần CỬA
  MỞ #70/#72/#74), `poll-t4.nohup.log` +
  `poll-test-206.log` (1 test poll +
  TEST-POLL-OK exit 7), `chain-t4.log` (start
  poller + 3 lần CỬA MỞ + 3 attempt + poller
  thoát 12:48:04Z),
  `postboot-t4-206-gate0wait-*.log` (check-only
  mỗi 4 poll), `stats-206-output.txt`,
  `windows.md` (3 cửa sổ W1a/W1b/W1c),
  `preview-b-f3-flip-webkit-t4-attempt1-fc4892ae.json`
  (2.174.032 B, 20/20),
  `preview-b-f3-flip-webkit-t4-attempt2-fc4892ae.json`
  (2.307.325 B, 20/20),
  `preview-b-f3-flip-webkit-t4-attempt3-fc4892ae.json`
  (2.336.753 B, 20/20),
  `load-mid-t4-attempt*-fc4892ae.log` (sampler
  n=113/109/109),
  `analyze-t4-attempt*-fc4892ae-*.txt` (10 file
  mỗi attempt — gồm `p1p3p7` chạy TỰ ĐỘNG),
  `coverage-check-attempt*-fc4892ae.txt`
  (att1 1/1; att2 2/2; att3 2/2),
  `classb-t4-attempt*-fc4892ae.txt`,
  `ps-before/after-t4-attempt*-fc4892ae.txt`,
  `dpkg-lines-before-` +
  `apt-history-before-attempt*-*.txt` (B4: dpkg
  1510→1510 cả 3 lần). **3 JSON attempt (0 hợp
  lệ). 0 process T4 sống lúc đóng** (poller
  thoát 12:48:04Z; vite :5187 kill; 0
  Xvfb/MiniBrowser/WebProcess T4).

## 6. Sai số F-206-T4-1..6 + nợ cũ

- **F-206-T4-1 — CHẨN ĐOÁN F-205-T4-1 XONG
  (ĐỒNG THUẬN P2+T4): hold-guard/R3 KHÔNG phải
  nguyên nhân chậm/wedged.** P2-206 §3 (3 căn
  cứ): (a) hiện tượng đã có TRÊN CÂY CŨ 25dcc7cc
  (đợt 203 att1 WEDGED + att3 117,0 ms với
  load1_max 1,11; đợt 204 att2 90,0 ms); (b)
  bench vi mô: phần việc mới 205 mỗi tick ≈
  0,0002 ms (0,001% của σ̂ ~25,8 ms/khung) —
  cần nặng gấp ~266.536× mới giải thích +50 ms;
  reorder không đổi số lần đọc pixel (6
  getImageData/tick); (c) không đường
  throw/wedged từ code 205 (hàm total, guard
  Number.isFinite, cache 1 entry). **T4-206 đối
  chiếu bằng #74 (bằng chứng mới):**
  cả 3 attempt chậm 93,0/85,0/85,0 ms TRÊN CÂY
  MỚI ccaf93b2 (gồm R3 — cũng chỉ ~0,0002
  ms/tick, không thêm getImageData); attempt3
  SẠCH (B 5/5, load1_max 2,31) mà median vẫn
  85,0 ms, mọi pass 75,0–98,0 ms dù load1 mean
  giảm 2,00 → 1,06 (r=−0,01); att3 loại trừ tải.
  Chậm qua 3 cây liên tiếp (25dcc7cc → 881dfad9
  → ccaf93b2) + nhiều boot — không gắn với cây
  nào. **Kết luận:** nguyên nhân có khả năng
  nhất: chậm/wedged nội tại renderer WebKit +
  cell 1,5 CPU chia sẻ (tiền lệ F-203-T4-2;
  WebKitWebProces chiếm 58–63% CPU trong spike
  B2). T4 KHÔNG kết luận nhân quả tuyệt đối từ
  đo lường — chỉ loại trừ cây/code mới bằng 2
  bằng chứng độc lập (bench vi mô P2 + #74 trên
  cây mới). Wedged là GIÁN ĐOẠN (203 có, 204
  không, 205 có, 206 không), còn chậm là DAI
  DẲNG (att2-204 90,0; att3-205 67,0; cả 3
  att-206 85,0–93,0).
- **F-206-T4-2 — CHỒNG LẤN W1 THEO MTIME 0+0+3
  (MỚI).** W1a 0 file + b2-spikes.log append ×24
  (T9 daemon); W1b 0 file + append ×21; W1c 3
  file (T9 w1-check-mid.log + 2 file log RELEASED
  của chính T4). T4: 0 vi phạm.
- **F-206-T4-3 — B2 SPIKE TỰ-TẢI + CHROME P3
  DÀI (MỚI, tiếp diễn F-205-T4-3).** W1a max
  5,16 do WebKitWebProces 58,0% + MiniBrowser
  22,5% của probe T4 + chrome P3 longA 34,4%;
  W1b max 5,27 tương tự (63,4% + 26,0% +
  33,4%). Chrome P3 có mặt trong ps-before/after
  cả 3 attempt.
- **F-206-T4-4 — LIVE #25 KHÔNG ĐẠT VÌ KHÔNG
  CÓ CỬA SỔ HỢP LỆ (MỚI).** Không phải do
  spike/FIRE (W1c 0 spike + 0 FIRE) mà do
  không attempt nào hợp lệ (B2 vi phạm ×2 +
  tickCost 85,0). Chuỗi live ĐẠT GIỮ 0.
- **F-206-T4-5 — RAM <500 MB 4/75 POLL, CỬA MỞ
  MUỘN DO RAM (MỚI).** RAM min phiên 433 MB;
  polls #50–#66 RAM 433–656 MB (load đã <2);
  cửa mở muộn ~52 phút sau khi load xuống. B5
  ĐẠT cả 3 attempt (RAM min trong W1 808/1644/
  1587 MB, 0 mẫu <500) — RAM thấp ngoài cửa sổ
  không làm nhiễm attempt.
- **F-206-T4-6 — CÂY ĐỔI 2 LẦN GIỮA ĐỢT (MỚI).**
  881dfad9 → 0656437c ~11:55Z → ccaf93b2
  12:01:40Z (P2-206 ship R3); gate (0e) chặn
  đúng thiết kế tới khi cây ổn định >5 phút;
  tree-md5.txt cập nhật 12:09:28Z (polls #32–
  #39 đều ghi ccaf93b2).
- **Nợ cũ:** F-205-T4-1 → ĐÃ CHẨN ĐOÁN XONG (xem
  F-206-T4-1, đồng thuận P2+T4);
  **F-205-T4-2/3/4 → F-206-T4-2/3/4** (chồng lấn 0+0+3;
  B2 spike tự-tải tiếp diễn + chrome P3; live KHÔNG
  ĐẠT trở lại); **F-204-T4-5/6 → F-206-T4-5/4**
  (RAM <500 4 poll, B5 ĐẠT cả 3 attempt);
  **F-203-T4-1 → KHÔNG tái diễn dạng wedged** (0
  wedged đợt này — nhưng chậm toàn lượt tiếp diễn,
  xem F-206-T4-1); **F-202-T4-2 → ĐÃ ĐƯỢC QUYẾT
  DEF §5:** cả 3 attempt n=1–2 nên CHƯA KẾT LUẬN
  (không cộng dồn); **F-201-T4-5 → đứng;
  F-200-T4-1 → KHÔNG tái diễn** (check-only PASS
  lúc mở); **F-200-T4-4 → KHÔNG tái diễn** (waiter
  T8 0 dòng trong W1); **F-199-T4-1 → KHÔNG tái
  diễn** (header deadline đúng 13:30Z);
  **F-199-T4-4 → KHÔNG tái diễn** (chrome P3 chạy
  nền dài); **F-199-T4-7 → TÁI DIỄN DẠNG KHÁC**
  ((c2) att2 2 seq mới + att3 seq 263 mới, không
  cộng); **F-199-T4-8/10/11 → KHÔNG tái diễn**
  (0 reboot; blockers=0 ở 3 poll mở cửa; 0 file
  round205-* trong W1).

## 7. P3' cộng dồn (KHÔNG ĐỔI — 57 lượt hợp lệ tổng; 45 lượt kỷ stall) + ghi chú DEF/GAP

- **P3' cộng dồn sau đợt 206 (KHÔNG ĐỔI):
  P1 249/253, P2 244/244, P3-A1 213/253, P3'
  211/225 occurrence = 151/154 distinct-seq, P7
  147/147** (57 lượt — #74 KHÔNG CÓ lượt hợp lệ
  nên KHÔNG cộng gì; 45 lượt kỷ stall từ đợt
  139). Sổ as-of-205 md5 `290cd88c` KHÔNG ĐỔI.
- **Không được cộng (không có lượt hợp lệ):**
  Attempt1 (c2) [253] — P1 YẾU 1/1, P3-A1 YẾU
  1/1 (p=0,416), P3' ĐẠT 1/1, P7 ĐÚNG — seq 253
  ĐÃ THẤY trong sổ. Attempt2 (c2) [133, 272] —
  P1 YẾU 2/2, P3-A1 YẾU 2/2 (p=0,089), P3' ĐẠT
  2/2, P7 ĐÚNG — **cả hai seq MỚI** (đề xuất
  nếu hợp lệ: distinct 151/154 → 153/156, occ
  211/225 → 213/227). Attempt3 (c2) [263, 288]
  — P1 YẾU 2/2, P3-A1 YẾU 1/2 (p=0,582), P3'
  ĐẠT 2/2, P7 ĐÚNG — **seq 263 MỚI, 288 đã
  thấy** (đề xuất nếu hợp lệ: distinct →
  152/155, occ → 213/227). Tất cả chỉ quan sát,
  chờ lượt hợp lệ sau xác nhận lại.
- **DEF §5 (quyết (m)-202, (m)-203) — ÁP DỤNG
  ĐỢT 206:** P3-A1 cấp lượt yêu cầu n≥4 cho phán
  p<0,01. Cả 3 attempt: n=1–2 < 4 → **CHƯA KẾT
  LUẬN** (không phải SAI, không phải ĐÚNG).
  P1 cấp lượt vẫn theo DEF §3 (p<0,01 với n≥3):
  cả 3 attempt P1 YẾU (n=1–2, p=0,167–0,463).
- **Labellag (b) — CHUỖI TRƯỚC #74 = 0; #74
  (không có lượt hợp lệ) → chuỗi 0 occ GIỮ 0
  (ĐỀ XUẤT)** — tiền lệ #71 đợt 203 (chuỗi
  3 → 0 khi không có lượt hợp lệ) và #73 đợt
  205 (chuỗi 1 → 0). (b) occ đợt này: att1 6,
  att2 8, att3 0 — chỉ quan sát.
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

## 8. Chờ quyết parent / nợ đợt 207

- **(a) #74 KHÔNG CÓ LƯỢT HỢP LỆ (0/3) — CHUỖI
  LƯỢT YÊN HỢP LỆ GIỮ 0 (ĐỀ XUẤT — parent quyết
  cuối).** Chân lượt yên cho chuỗi FULL PASS
  **KHÔNG CÓ đợt này** (FULL PASS thuộc parent/T10
  thuộc parent/T10 quyết cuối).
- **(b) Live-check #25 KHÔNG ĐẠT (ĐỀ XUẤT) —
  chuỗi live ĐẠT GIỮ 0. T9-206 xác nhận độc lập
  sau (T9 chưa đóng lúc T4 đóng).**
- **(c) P3' cộng dồn KHÔNG ĐỔI 57 lượt: P1
  249/253, P2 244/244, P3-A1 213/253, P3'
  211/225 = 151/154, P7 147/147:** sổ as-of-205
  md5 `290cd88c` (seq 133/272/263 mới chỉ quan
  sát, chưa cộng).
- **(d) BOOT ĐO fc4892ae (btime 11:13:26Z; số
  hiệu #140 ứng viên — T01-206 survey 9 nguồn
  tươi; gap #139→#140 = 7.156 s; marker 88, 89
  nếu #140 xác nhận — parent quyết (e)-206).
  POSTBOOT_PASS MỚI 11:39:31Z (poll=0,
  replay-đầy-đủ) — caveat (b1)/(b2) thuộc parent
  quyết (c)-206. (m) #140 THÔ 0 (biên mỏng 0,282 s
  — T2-206); parent quyết (f)-206. 0 reboot
  trong phiên đo.**
- **(e) PRE-FLIGHT CHECK (quyết (t) đợt 158)
  TIẾP TỤC CHỨNG MINH HIỆU QUẢ — giữ làm quy
  tắc đứng.** Đợt này test poll sạch (0 chuỗi
  deadline sót), check-only PASS lúc mở (replay
  xong trước), gate0 T5 cả 74 poll; tree-md5.txt
  cập nhật giữa chừng theo tiền lệ đợt 205 (cây
  đổi 2 lần do luồng khác, ổn định >5 phút mới
  cập nhật).
- **(f) POSTBOOT_PASS MỚI 11:39:31Z (poll=0,
  replay-đầy-đủ) trên boot đo fc4892ae.
  Tổng boot không cờ (T01/T2-206 phán cuối).**
- **(g) RAM 4/75 poll <500 MB toàn phiên (min 433
  MB); sampler att1 RAM min 808 MB (13/113 mẫu
  <1024 — cảnh báo), att2 min 1644 MB, att3 min
  1587 MB — 0 mẫu RAM <500 MB trong W1 nào;
  giao T9-206 phán (nếu có).**
- **(h) (m) #138 FINAL DƯƠNG / #139 FINAL 0 /
  #140 THÔ 0 (T2-206); FULL179 / B-#134 TRUE
  (T2-206); POSTBOOT_PASS mới 11:39:31Z
  (T56-206); số hiệu fc4892ae (T01-206 xác minh
  — parent quyết (e)-206); OUTAGE phán cuối
  T7-206; auto-trigger lần FIRE thật đầu tiên —
  VẪN CHƯA XẢY RA (T9-206); B2 dữ kiện #18 (BẢN
  NÀY); (m) #56 / mù hole-recheck / prune /
  headroom / ENOSPC / 84l10 / 86n2-P1 / B2 live
  sạch (T2/T7/T9-206 phán); E-247 kết cục (T9-206);
  run kết cục (T7-206 xác định theo đĩa, tiền lệ
  F-204-T10-4).
- **(i) B2 DỮ KIỆN #18: KHÔNG CÓ W1 HỢP LỆ
  (W1a 24 spike, W1b 21 spike, W1c 0 spike).
  Luật B2 KHÔNG TÁCH vẫn đứng cho tới khi
  parent quyết — T4 KHÔNG tự quyết tách.
  Auto-trigger LIVE chạy trong cả 3 cửa sổ
  attempt, 0 FIRE** — lần FIRE thật đầu tiên
  vẫn chưa xảy ra; T9-206 verify end-to-end khi
  có FIRE.
- **(j) Đối chiếu waiter/O8 (T8):** T4 gate MỞ
  3 lần đợt này (attempt1/2/3) → **0 lượt yên
  hợp lệ #74 cho chuỗi FULL PASS.** O8 + harness
  thuộc T8-206 báo cáo (waiter T8 0 dòng trong
  W1 — xem §3; T8 chưa đóng lúc T4 đóng).
- **(k) F-206-T4-1 (chẩn đoán F-205-T4-1 xong —
  đồng thuận P2+T4: hold-guard/R3 KHÔNG phải
  nguyên nhân); F-206-T4-2 (chồng lấn W1
  0+0+3 file theo mtime); F-206-T4-3 (B2 spike
  tự-tải + chrome P3 dài); F-206-T4-4 (live #25
  KHÔNG ĐẠT — chuỗi live ĐẠT GIỮ 0); F-206-T4-5
  (RAM <500 4 poll, cửa mở muộn do RAM);
  F-206-T4-6 (cây đổi 2 lần giữa đợt).**
- **(l) GHI CHÚ NGUỒN GỐC — MEMORY.md DEMOTE
  11:48 UTC (T4 quan sát, KHÔNG sửa):** 3 mục
  đợt 202/203/204 biến mất khỏi MEMORY.md lúc
  ~11:48–11:50Z; kiểm đĩa: **toàn văn 3 mục
  được BẢO TOÀN nguyên văn** trong
  `~/memory/2026-11-28.md` dưới tiêu đề "##
  Demoted from MEMORY.md (11:48 UTC, run
  sirun_5b0a5723328248698a83cc82d08f481b)" —
  demote hợp lệ của memory system (cùng mẫu:
  Đợt 201 demoted 05:35 UTC; Đợt 202/203
  demoted 09:48 UTC — xem F-205-T10-4).
  **KHÔNG phải xóa/tamper; KHÔNG khôi phục,
  KHÔNG chèn lại.** T4 chỉ dùng aggregate thật
  khi trích dẫn quyết đợt 205 (74.724 B, md5
  `ba445baa`).

## Phụ lục A — stats-206-output.txt (tóm tắt)

```
test: 1 poll, RAM 1351 >=1024: 1/1, load1<2: 0/1, gate0: T5=1
poller boot fc4892ae: 74 poll 11:40:03Z-12:43:11Z, RAM 433-3032 >=1024: 49/74
  <500: 4/74 (chuoi dai nhat 3 poll), load1<2: 35/74, load5<2: 25/74, gate0: T5=74
  lock: khong=74, dpkg 1510->1510
TONG: 75 dong poll; RAM min=433 max=3032 >=1024: 50/75 <500: 4/75
gan-mo (3 dk load/RAM): 3 = 0 ket + 3 mo cua that (#70, #72, #74)
P3' (56 luot, co so as-of-202 — SO CU, chi de doi chieu): P1 243/247 P2 238/238 P3-A1 207/247 P3' 205/219 = 148/151 P7 141/141
median 56 luot: n=56 mean=47,7 min=39,0 max=60,0 vuot-60: 0
[T4 ghi them — KHONG phai output script: P3' 57 luot, co so as-of-205, KHONG DOI:
 P1 249/253 P2 244/244 P3-A1 213/253 P3' 211/225 = 151/154 P7 147/147;
 median 57 luot: n=57 mean=47,7 min=39,0 max=60,0 vuot-60: 0]
```
