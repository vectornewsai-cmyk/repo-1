# PHASE9_ROUND207_T4_LIMITS.md

**Đợt:** 207. **Luồng:** T4 — đo lượt yên WebKit #75 trên boot
fc4892ae — 0 LƯỢT HỢP LỆ (0/3 attempt hợp lệ)
+ **#75 KHÔNG CÓ LƯỢT HỢP LỆ — 0/3 attempt hợp lệ
  (attempt1 20/20 NHƯNG B1+B2 vi phạm + tickCost 84,5 ms;
  attempt2 20/20 NHƯNG B1+B2 vi phạm + tickCost 86,0 ms;
  attempt3 20/20 + B1 ĐẠT NHƯNG B2 vi phạm + tickCost 84,0 ms).
  Chuỗi lượt yên hợp lệ GIỮ 0 (ĐỀ XUẤT — parent quyết cuối)**
  — đã 0 từ #73 (đợt 205); đợt thứ 3 liên tiếp 0 lượt hợp lệ.
+ **BOOT ĐO: fc4892ae (btime 11:13:26Z; #140 ĐÃ XÁC NHẬN
  theo (e)-206, marker 88 → 89).** POSTBOOT #140 CÓ cờ từ
  đợt 206 (T56-207 ALREADY-PASS 15:01:45Z, không viết cờ
  mới; verify độc lập byte-identical md5 75f801a6).
  **0 reboot trong phiên đo (1 boot duy nhất).**
+ **LIVE-CHECK #26: KHÔNG ĐẠT (ĐỀ XUẤT) — KHÔNG CÓ cửa
  sổ hợp lệ, chuỗi live ĐẠT GIỮ 0 (ĐỀ XUẤT).** B2 dữ kiện
  #19: **KHÔNG CÓ W1 HỢP LỆ** (W1a 30 spike, W1b 34 spike,
  W1c 16 spike — xem §3). Auto-trigger 0 FIRE cả 3 cửa sổ.
+ **P3' CỘNG DỒN KHÔNG ĐỔI — 57 lượt hợp lệ:
  P1 249/253, P2 244/244, P3-A1 213/253, P3' 211/225 occ
  = 151/154 distinct-seq, P7 147/147.** Sổ as-of-206
  (= as-of-205) md5 `290cd88c` KHÔNG ĐỔI.
  Labellag (b): att1 14 occ/3 event (lag max +14f),
  att2 0 occ, att3 0 occ — quan sát; **chuỗi 0 occ
  GIỮ 0 (ĐỀ XUẤT)** (không có lượt hợp lệ).
+ **CÂY KHÔNG ĐỔI CẢ ĐỢT — #75 ĐO TRÊN CÂY ccaf93b2:**
  preview.tsx `ccaf93b2` trong 73/73 poll + cả 3 attempt
  (0 lần đổi; khác #74 đổi 2 lần trước attempt đầu).
  Chậm dai dẳng KHÔNG gắn với cây (xem §6, F-207-T4-1).
+ **W1-ACTIVE: tạo/xóa đúng cả 3 attempt**
  (xóa 15:53:22Z / 16:02:28Z / 16:09:59Z).
  Đường đầy đủ: `hidden_files/round207-t4/W1-ACTIVE`
  (KHÔNG phải `~/workspace/repo-1/W1-ACTIVE` — kiểm CẢ
  HAI đường trước mọi việc nặng + lúc đóng; cả hai đều
  KHÔNG còn).
+ **FULL PASS: chân lượt yên KHÔNG CÓ đợt này**
  (0 lượt hợp lệ #75; chân O8 + harness thuộc T8-207).
**Ngày:** 28/11/2026 (lượt cron 21:35 +07 28/11 =
14:35:51Z). **Boot đo:** fc4892ae
(1 boot duy nhất; 73 poll thật + 1 test + 3 attempt).

## 0. Verdict tổng

- **#75 KHÔNG CÓ LƯỢT HỢP LỆ — 0/3 attempt hợp lệ.**
  Attempt1 20/20 + B1 VI PHẠM (load5 cuối 2,96) + B2 VI
  PHẠM (load1_max 8,29) + tickCost median 84,5 ms;
  attempt2 20/20 + B1 VI PHẠM (load5 cuối 3,05) + B2 VI
  PHẠM (load1_max 7,77) + tickCost 86,0 ms; attempt3
  20/20 + B1 ĐẠT (load5 cuối 2,23) NHƯNG B2 VI PHẠM
  (load1_max 5,37) + tickCost 84,0 ms → **KHÔNG hợp lệ.
  Ngân sách dùng 3/3; poller thoát sau attempt3
  16:11:09Z (hết ngân sách, không có lượt hợp lệ).**
  Chuỗi lượt yên hợp lệ GIỮ 0 (ĐỀ XUẤT).
  **0 attempt wedged đợt này** (cả 3 đều 20/20 —
  như #74; nhưng cả 3 đều B2 vi phạm — tệ hơn #74,
  att3 #74 sạch B 5/5).
- **(c2) quan sát (KHÔNG cộng dồn vì không có lượt hợp
  lệ): att1 [117, 191, 271, 271] (117 + 271 MỚI);
  att2 [126] (MỚI); att3 (c2)=0.** P1/P3-A1 mọi attempt
  đều YẾU (n=1–4 — CHƯA KẾT LUẬN theo DEF §5 khi n<4);
  P3' ĐẠT 1/4, 1/1, (không tính att3); P7 ĐÚNG cả 2
  attempt có (c2) (xem §7).
- **Labellag (b): att1 14 occ ≥5f (3 event, lag max
  +14f); att2 0 occ; att3 0 occ** — quan sát, không
  cộng chuỗi (không có lượt hợp lệ). Chuỗi 0 occ
  GIỮ 0 (ĐỀ XUẤT).
- **B2 DỮ KIỆN #19: KHÔNG CÓ W1 HỢP LỆ** — W1a 30
  spike, W1b 34 spike, W1c 16 spike (b2watch + sampler
  T4 khớp từng cửa sổ, max 8,29/7,77/5,37).
  **Live-check #26 KHÔNG ĐẠT (ĐỀ XUẤT)** — chuỗi live
  ĐẠT GIỮ 0.
- **0 VI PHẠM PHÍA T4** (không script nặng nào trong lúc
  gate0wait; không probe dpkg nào trong cả phiên;
  launch-test riêng KHÔNG chạy — F-201-T4-5 đứng).
  Chồng lấn ghi nhận trong W1: **W1a 1 file
  (round207-p4.done 15:51:44Z — P4, xem F-207-T4-2) +
  b2-spikes.log append ×30 (T9 daemon); W1b 1 file
  (w1-check-mid.log — T9) + append ×34; W1c 2 file
  (vite-lock-v2.log + cooldown-t4, log RELEASED của
  chính T4 đúng giây đóng cửa) + append ×16** — giao
  (p)-207. **T8 waiter: 0 dòng trong W1** (KHÔNG VI
  PHẠM — xem §3).
- **Cây lúc đo:** `apps/web/src/preview.tsx` md5
  `ccaf93b2` trong cả 3 attempt (0 lần đổi trong lúc
  đo); lúc đóng cờ vẫn `ccaf93b2`.
- **Cờ:** `hidden_files/round207-t4.done` viết lúc
  đóng, CÓ NỘI DUNG. **Boot lúc viết cờ là
  fc4892ae — CÙNG boot đo.**

## 0b. Pre-flight check — QUY TẮC ĐỨNG (quyết (t) đợt 158 + bổ sung tới F-201-T4-5)

Chạy **trước mọi attempt, trước khi mở poller**
(15:03Z), ghi vào `hidden_files/round207-t4/
preflight-207.txt`.

- **md5 khớp hệt bản đợt 206:** b.json `078938cf`,
  probe `4291e539`, vite T4 `e3e874e1`, sổ as-of-206
  (= as-of-205) md5 `290cd88c` (occ 211/225, distinct
  151/154). **Tree lúc mở:** preview.tsx `ccaf93b2`
  (đọc trực tiếp ~15:03Z) — **KHÔNG ĐỔI cả đợt**
  (73/73 poll đều ghi ccaf93b2).
- **10/10 analyzer** có mặt; `bash -n` OK 5 script
  T4; `py_compile` OK 12 file py + copy script;
  media `stripes-nonperiodic.mp4` có mặt
  (`apps/web/public/`); không có `vite.lock`,
  không có `attempt-done-*`.
  **Playwright-core (npm): KHÔNG tìm thấy** (như
  đợt 206 — launch test dùng MiniBrowser trực tiếp).
- **Deadline epoch KIỂM TRƯỚC KHI KHỞI ĐỘNG:**
  `2026-11-28 16:30:00 UTC` → **1795883400**
  (hạn cờ ~17:00Z = 1795885200, hạn cứng
  17:35:51Z = 1795887351); test poll header
  deadline đúng `16:30:00Z` — 0 chuỗi sót
  (F-199-T4-1 KHÔNG tái diễn).
- **Copy-forward 206 → 207 (script python thay thế
  có neo, KHÔNG sed global):** deadline `13:30Z
  → 16:30Z 28/11`; hạn cờ/cứng → `17:00Z`/
  `17:35:51Z`; T5FLAG chính `round207-t56/` +
  fallback `round206-t56/`; `T4-206a` → `T4-207a`;
  `WebKit #74` → `#75`; glob `round205-*` →
  `round206-*`. 0 lỗi neo (1 lỗi neo stats đã sửa
  trong lúc copy, chạy lại 0 lỗi).
  **WIRE p1p3p7 ĐÃ CÓ SẴN trong
  run-analyzers-207.sh — chỉ assert (1 lần),
  KHÔNG chen lại.**
  **W1-ACTIVE ĐÃ WIRE vào run-attempt-207.sh:**
  tạo ngay sau `touch marker`, xóa ngay sau
  LOCKV2 trả về + trong trap EXIT. `bash -n` OK
  sau sửa. **W1-ACTIVE KIỂM CẢ HAI ĐƯỜNG trước
  mọi việc nặng (quy tắc đứng (p)-204):**
  `hidden_files/round207-t4/W1-ACTIVE` +
  `~/workspace/repo-1/W1-ACTIVE` — cả hai đều
  KHÔNG TỒN TẠI lúc mở (15:03Z).
- **`cp` (KHÔNG dùng `cp -a` — tránh EPERM
  ownership F-170-T4-1):** chỉ copy 22 file làm
  việc (không copy log/JSON kết quả đợt 206).
- **Freeze check (F-164-T4-1):** `round206-t4` còn
  **0 file làm việc** mtime ≥ 14:35:51Z (đợt 207 mở).
- **GATE0 LÚC MỞ: T5 fallback ĐÃ CÓ + CHECK-ONLY
  PASS.** round206-t56/POSTBOOT_PASS (boot
  fc4892ae, poll=0, replay-đầy-đủ, dpkg 1510,
  cache 174, lists 37) — cờ chính round207-t56
  CHƯA CÓ lúc mở (T56-207 ALREADY-PASS 15:01:45Z,
  không viết cờ mới — xem §4).
  **Check-only chạy tay exit=0 PASS**
  (xem `preflight-postboot-207.log`): GST đủ
  isomp4 + libav, apt đủ 11 package.
  F-200-T4-1 KHÔNG tái diễn.
- **F-201-T4-5 đứng:** launch-test chỉ với cờ
  `--launch-test`. **Launch-test riêng KHÔNG chạy
  đợt này**; launch chứng minh bằng attempt 20/20
  trên WebKit 27,2.
- **X11 lúc mở: `/tmp/.X11-unix/` CÓ X193** (khác
  đợt 206: trống — X server chạy từ trước; attempt
  dùng MiniBrowser trực tiếp).
- **RAM lúc mở ~931–1046 MB avail (15:03Z);
  load1 ~2,93–3,66 lúc mở.** Poller chờ gate A
  đúng thiết kế.
- **T9-207 đã chạy lúc T4 mở:** `b2watch.sh` +
  `sampler.sh` + `sampler-autotrigger.py --live`
  (pid 41561/41563 họ — đã chạy từ 14:58Z) —
  dữ kiện B2/live có sẵn. T56-207: watcher-207
  pid 538492, START 15:01:45Z.
- **DEF §5 (quyết (m)-202, (m)-203):** P3-A1 cấp
  lượt yêu cầu n≥4 cho phán p<0,01; ở n<4,
  P3-A1 cấp lượt là CHƯA KẾT LUẬN (không phải
  SAI). Áp dụng đợt 207 cho att1 (n=4: P3-A1 SAI
  0/4 — ĐỦ n nên phán SAI đứng) và att2 (n=1 —
  CHƯA KẾT LUẬN).
- **F-176-T4-2 / F-185-T4-2: KHÔNG TÁI DIỄN.**

## 1. Poller — 73 poll thật (1 test + 73), 3 lần cửa mở, 0 reboot

- **Test (POLL_TEST=1), 1 poll, boot fc4892ae
  (15:03:36Z):** RAM 1033 MB, load1 2,93/load5
  3,01, lock=khong, blockers=0, gate0=T5
  (round206-t56/POSTBOOT_PASS), postboot_exit=0,
  apt=0, dpkg 1510 → **TEST-POLL-OK exit 7 đúng
  thiết kế.** Header deadline đúng 16:30:00Z —
  0 chuỗi sót.
- **Poller instance 2 — boot fc4892ae, 73 poll
  (15:03:53Z–16:06:09Z), 3 lần cửa mở:** RAM
  ≥1024: **63/73** (min 405, max 3528 MB);
  **<500: 3/73** (chuỗi dài nhất 1 poll: #6 439 MB,
  #10 405 MB, #29 470 MB — cả 3 TRƯỚC khi cửa đầu
  mở); load1<2: 30/73; load5<2: **3/73** (load5
  cao dai dẳng — cửa mở nhờ load5 vừa dưới 2:
  1,92/1,96/1,93); gate0: **T5=73** (cả 73 poll —
  fallback round206-t56; cờ chính round207-t56
  KHÔNG TỒN TẠI cả phiên — T56 ALREADY-PASS);
  lock=khong 73; blockers=0 cả 73 poll
  (comm-based; legacy=1 ở poll #1–#2 — shell
  cha của chính poller, không tính); apt=0 cả 73;
  dpkg 1510→1510. **Cửa đầu mở muộn ~46 phút sau
  khi mở poller** (poll #61 15:49:33Z — do load5
  ≥2 suốt 60 poll đầu + RAM <1024 xen kẽ).
- **Cửa mở 3 lần:** poll #61 15:49:33Z (RAM 1444
  MB, load1 1,19, load5 1,92, lock=khong,
  blockers=0, apt=0, gate0=T5) → attempt1; poll
  #68 15:58:35Z (RAM 2237 MB, load1 1,21, load5
  1,96) → attempt2 (mở lại ngay sau analyzer
  attempt1 — gate vẫn mở); poll #73 16:06:09Z
  (RAM 2569 MB, load1 0,60, load5 1,93) →
  attempt3. Poller thoát sau attempt3 không hợp
  lệ lúc 16:11:09Z (hết ngân sách 3/3).
- **Phân rã 74 dòng poll thật (1 test + 73):**
  RAM≥1024: 64/74; RAM<500: **3/74**.
  load1<2: 30/74; load5<2: 3/74.
  **"gan-mo" (3 điều kiện load/RAM): 3** = 0 lần
  kẹt gan-mo + đúng 3 lần mở cửa thật (#61, #68,
  #73). gate0: T5=74 (gồm test). blockers>0: 0
  poll. apt>0: 0 poll. dpkg 1510→1510.
- **0 reboot trong phiên đo** (boot duy nhất
  fc4892ae từ lúc mở poller tới lúc đóng cờ).

## 2. Attempt — 3 attempt (ngân sách dùng 3/3), 0 lượt hợp lệ

- **attempt1-fc4892ae: 20/20 (exit=0) + B1 VI PHẠM
  + B2 VI PHẠM + tickCost median 84,5 ms — KHÔNG
  hợp lệ, KHÔNG tính verdict.** Cửa sổ: marker
  15:49:33Z → attempt-done 15:53:22Z (inner-end
  15:53:17Z, probe_exit=0; vite lock giữ 229 s;
  W1-ACTIVE xóa 15:53:22Z). JSON 2.151.544 B;
  flip wallMs 34.435 ms.
  **tickCost:** tổng n=388 median **84,5** p90
  110,3 max 201 min 31; hậu flip+2000ms n=271
  median 86,0. tBlend gap median 159,0 (p90
  298,6, max 2417). BlendTick/pass 15,3;
  rAF/pass median 24 (15–34). webkit=27,2,
  pageErrs=[].
  **Lớp B: B1 VI PHẠM** (load5 cuối 2,96);
  **B2 VI PHẠM (sampler load1_max 8,29)**; B3
  ĐẠT; **B4 ĐẠT (dpkg delta 0)**; **B5 ĐẠT
  (RAM min 926 MB, 0 mẫu <500; 2/108 mẫu
  <1024)**.
  **(c2) = 4 seq [117, 191, 271, 271]** (coverage
  4/4) → P1 YẾU 3/4 (p=0,193 — n=4 ≥3 nhưng
  p>0,01); P3-A1 SAI 0/4 (p=1 — n=4 ĐỦ theo DEF
  §5 nên phán SAI đứng, không phải CHƯA KẾT
  LUẬN); **P3' ĐẠT 1/4** (chỉ 117, stall 4);
  **P7 ĐÚNG** (0 entry trễ ≥+1f; đối chứng
  0/269). Seq 117 + 271 MỚI, 191 đã thấy.
  **Labellag (b): 14 occ ≥5f** (3 event, M=33/
  43/32, tBlend 66714–67223 + 87351–87813, lag
  max +14f) — quan sát, không cộng chuỗi.
  **Perpass (20 pass):** median **75,0–104,5 ms**
  (không pass nào ≤60); load1 mean theo pass
  TĂNG DẦN 1,38 → 8,01; RAM mean 1044–1198 MB.
  r=+0,13/−0,23 (chỉ mô tả).
- **attempt2-fc4892ae: 20/20 (exit=0) + B1 VI PHẠM
  + B2 VI PHẠM + tickCost median 86,0 ms — KHÔNG
  hợp lệ, KHÔNG tính verdict.** Cửa sổ: marker
  15:58:35Z → attempt-done 16:02:28Z (inner-end
  16:02:21Z, probe_exit=0; vite lock giữ 233 s;
  W1-ACTIVE xóa 16:02:28Z). JSON 2.326.999 B;
  flip wallMs 34.184 ms.
  **tickCost:** tổng n=428 median **86,0** p90
  108,0 max 197 min 31; hậu flip+2000ms n=312
  median 86,0. tBlend gap median 141,0 (p90
  217,6, max 2376). BlendTick/pass 16,9;
  rAF/pass median 26 (21–30). webkit=27,2,
  pageErrs=[].
  **Lớp B: B1 VI PHẠM** (load5 cuối 3,05);
  **B2 VI PHẠM (sampler load1_max 7,77)**; B3
  ĐẠT; **B4 ĐẠT (dpkg delta 0)**; **B5 ĐẠT
  (RAM min 976 MB, 0 mẫu <500; 7/109 mẫu
  <1024)**.
  **(c2) = 1 seq [126]** (coverage 1/1) → P1 YẾU
  1/1 (p=0,522 — n=1 <3); P3-A1 YẾU 1/1
  (p=0,332 — n=1 <4 nên CHƯA KẾT LUẬN theo DEF
  §5); **P3' ĐẠT 1/1** (stall 2); **P7 ĐÚNG**
  (0 entry trễ ≥+1f; đối chứng 0/310). **Seq 126
  MỚI** — chỉ quan sát.
  **Labellag (b): 0 occ ≥5f.**
  **Perpass (20 pass):** median **80,0–95,0 ms**
  (không pass nào ≤60); load1 mean theo pass
  TĂNG DẦN 2,73 → 7,74; RAM mean 988–1509 MB.
  r=+0,18/−0,26 (chỉ mô tả).
- **attempt3-fc4892ae: 20/20 (exit=0) + B1 ĐẠT
  NHƯNG B2 VI PHẠM + tickCost median 84,0 ms —
  KHÔNG hợp lệ, KHÔNG tính verdict.** Cửa sổ:
  marker 16:06:10Z → attempt-done 16:09:59Z
  (inner-end 16:09:54Z, probe_exit=0; vite lock
  giữ 229 s; W1-ACTIVE xóa 16:09:59Z). JSON
  2.388.031 B; flip wallMs 34.794 ms.
  **tickCost:** tổng n=423 median **84,0** p90
  103,0 max 255 min 31; hậu flip+2000ms n=302
  median 84,0. tBlend gap median 125,0 (p90
  219,8, max 3416). BlendTick/pass 17,1;
  rAF/pass median 26 (23–31). webkit=27,2,
  pageErrs=[].
  **Lớp B 4/5 ĐẠT:** B1 (load5 cuối 2,23);
  **B2 VI PHẠM (load1_max 5,37)**; B3 ĐẠT; B4
  ĐẠT (dpkg delta 0); **B5 ĐẠT (RAM min 1235
  MB, 0 mẫu <1024)**.
  **(c2) = 0** — không có seq để tính P1/P3-A1/
  P7/P3'. **Labellag (b): 0 occ ≥5f.**
  **Perpass (20 pass):** median **73,0–92,0 ms**
  (không pass nào ≤60 — dù load1 mean pass 1
  chỉ 0,49, thấp nhất đợt); load1 mean theo pass
  TĂNG DẦN 0,49 → 5,25; RAM mean 1258–1890 MB.
  r=+0,13/−0,11 (chỉ mô tả).
  **Attempt3 là bằng chứng sạch-nhưng-chậm thứ
  hai liên tiếp:** B1/B3/B4/B5 ĐẠT, pass đầu
  load1 mean 0,49 mà median vẫn 82,0 ms —
  chậm KHÔNG do tải đầu lượt (xem §6).
- **Ngân sách dùng 3/3; poller thoát 16:11:09Z
  (hết ngân sách, không có lượt hợp lệ).** W2/W3
  là attempt2/attempt3 (đã dùng hết, không còn
  retry).

## 3. B2 spike / đối chiếu sampler T9 + kiểm chứng live + chồng lấn + W1-ACTIVE

- **KIỂM B2 — DỮ KIỆN #19 (cách đếm (j)-200: mỗi
  đợt = 1): KHÔNG CÓ W1 HỢP LỆ.** Watcher T9
  (b2watch.sh, poll load1 mỗi 2 s, ghi spike
  khi load1 ≥ 3,0; mỗi spike ghi boot_id;
  tổng 298 spike trên boot fc4892ae lúc kiểm):
  **W1a: 30 spike** (15:49:33–15:53:22Z; max
  8,29 lúc 15:51:06Z); **W1b: 34 spike**
  (15:58:35–16:02:28Z; max 7,77 lúc 16:00:12Z);
  **W1c: 16 spike** (16:06:10–16:09:59Z; max
  5,37 lúc 16:07:58Z). Sampler T4 xác nhận độc
  lập từng cửa sổ: W1a load1_max 8,29; W1b
  load1_max 7,77; W1c load1_max 5,37 — KHỚP T9
  từng số. T4 chỉ báo số, KHÔNG tự quyết tách.
- **B2 SPIKE — NGUYÊN NHÂN (xem F-207-T4-3):**
  W1a max 8,29 lúc 15:51:06Z do WebKitWebProces
  64,1% + MiniBrowser 25,4% (probe T4) + chrome
  31,1% (pid 225366, P3-206 longA) + privsep-test-fu
  27,2% (pid 570784, CHƯA XÁC ĐỊNH — xem dưới)
  + hatch 12,9%; W1b max 7,77: 66,1% + 26,0% +
  31,1% (cùng pid) + 12,7%; W1c max 5,37: 67,0%
  + 26,9% + 31,1% + 12,5%. Chrome P3-206 longA
  (profile `/tmp/round206-p3-profile-longA-300s-
  gop300-720p-normal2`, renderer pid 225366 +
  3 renderer cùng họ crashpad 225159) có mặt
  trong ps-before/after cả 3 attempt + vẫn sống
  lúc đóng (elapsed 04:11:05) — chạy nền dài,
  không phải launch trong W1.
- **AUTO-TRIGGER LIVE — 0 FIRE CẢ 3 CỬA SỔ.**
  Live `dry_run=False guard=6291456 consec=2`
  (T9-207). Mẫu autotrigger trong các cửa sổ:
  W1a 4 mẫu (15:50:15 load1 1,87; 15:51:15
  load1 7,56; avail max 1.240.808 kB); W1b 4 mẫu (15:59:15
  load1 3,91; 16:00:15 load1 7,54; avail max
  1.373.692 kB); W1c 4 mẫu (16:06:15 load1 0,51;
  16:07:15 load1 2,77; avail max 2.398.160 kB)
  — **tất cả trigger=watch, consec=0: 0 FIRE /
  0 WOULD-FIRE.** Max avail mọi cửa sổ < guard
  6.291.456 kB. (Tổng mẫu live 79 lúc kiểm;
  T9-207 xác nhận độc lập sau — T9 chưa đóng lúc
  T4 đóng.)
- **QUYẾT (p) — KIỂM CHỨNG LIVE LẦN 26: KHÔNG
  ĐẠT (F-207-T4-4, ĐỀ XUẤT — chuỗi live ĐẠT
  GIỮ 0).** Áp ĐÚNG định nghĩa (p)-192 như đã
  áp ở #25 (đợt 206) — đợt này **KHÔNG CÓ
  cửa sổ hợp lệ** (cả 3 attempt B2 vi phạm)
  nên KHÔNG ĐẠT — W1c B1 ĐẠT + 0 FIRE cũng
  không cứu được vì attempt3 B2 vi phạm.
  T9-207 xác nhận độc lập sau (T9 chưa đóng lúc
  T4 đóng).
- **W1-ACTIVE: tạo/xóa đúng cả 3 attempt:**
  W1a tạo 15:49:33Z, xóa 15:53:22Z; W1b tạo
  15:58:35Z, xóa 16:02:28Z; W1c tạo 16:06:10Z,
  xóa 16:09:59Z (xóa ngay sau LOCKV2 trả về;
  trap EXIT là dự phòng thứ hai). **Kiểm lúc
  đóng (cả hai đường): file KHÔNG còn tồn tại**
  (`hidden_files/round207-t4/W1-ACTIVE` +
  `~/workspace/repo-1/W1-ACTIVE`).
- **CHỒNG LẤN — LIỆT KÊ ĐẦY ĐỦ THEO CỬA SỔ (kiểm
  file hidden_files mtime trong cửa sổ, loại
  round207-t4 — phương pháp đợt 205/206, bao
  hàm trọn giây đóng cửa; append vào log đứng
  kiểm bằng nội dung, không bằng mtime):**
  **W1a (15:49:33–15:53:22Z) — 1 file theo
  mtime (F-207-T4-2):** `round207-p4.done`
  15:51:44Z (P4 — xem dưới) + `round207-t9/
  b2-spikes.log` append ×30 spike-entry (T9
  daemon) + sampler chính/live append ×4+×4
  (T9 daemon).
  **W1b (15:58:35–16:02:28Z) — 1 file theo
  mtime:** `round207-t9/w1-check-mid.log`
  15:59:45Z (T9 — kiểm W1, thấy W1-ACTIVE của
  T4 đúng; cùng mẫu đợt 206) + `b2-spikes.log`
  append ×34 + sampler ×4+×4.
  **W1c (16:06:10–16:09:59Z) — 2 file theo
  mtime (F-207-T4-2):** `vite-lock-v2.log`
  16:09:59Z + `vite.lock.queue/cooldown-t4`
  16:09:59Z (T4 TỰ GHI — log RELEASED của
  LOCKV2 khi attempt3 trả lock, đúng giây cửa
  sổ đóng; không phải luồng khác).
  `b2-spikes.log` append ×16 trong W1c (0 spike
  thêm ngoài cửa sổ; mtime cuối 16:08:33Z nằm
  trong cửa sổ lúc kiểm) + sampler ×4+×4.
  Giao T10/parent phán (p)-207 (theo quy tắc
  tinh chỉnh (p)-200: ghi file hay workload nặng
  trong cửa sổ mới tính).
  **Caveat phương pháp (T4 tự ghi nhận):**
  vite-lock-v2.log chỉ hiện mtime cuối nên lần
  ghi ở cuối W1a (RELEASED hold_s=229,
  15:53:22Z) và W1b (hold_s=233, 16:02:28Z)
  không thấy bằng mtime — T4 ghi nhận từ nội
  dung log, không giấu.
  **0 file round206-* nào bị sửa trong cả 3 W1**
  (check glob đợt trước trong t4-attempt-inner.sh
  — kết quả trống cả 3 lần).
  **ps-before/after W1 — waiter T8:** launcher
  `wait-t4-t5-207t8.sh` — log waiter
  `repo-1/hidden_files/round207-t8/smoke/
  wait-t4-t5.log` (64 dòng toàn phiên) có **0
  dòng trong W1** (poll 16:16:01Z trở đi — sau
  khi W1c đóng). **T8 waiter KHÔNG VI PHẠM**
  (0 ghi file trong W1 — tiền lệ (p)-203/204/
  205/206).
  **T56 prune 80 (F-207-T56-2):** chạy lúc poller
  T4 đang chạy NHƯNG trước khi W1a mở (T56 đóng
  ~15:16Z; W1a mở 15:49:33Z) — **0 chồng lấn
  cửa sổ** (T56 đề xuất KHÔNG PHẢI vi phạm W1;
  parent phán (p)-207).
  **Sampler live T9 trong W1:** `b2watch.sh` +
  `sampler-autotrigger.py --live` — daemon
  đứng; theo (p)-200 KHÔNG VI PHẠM.
  **ps-before W1a/W1b/W1c: chrome P3-206 longA
  renderer (pid 225366 + họ crashpad 225159)**
  — chạy nền dài, có mặt cả 3 attempt (xem
  F-207-T4-3).
- **T56 REPAIR — 0 CHỒNG TRONG W1**
  (POSTBOOT_PASS fc4892ae ghi từ đợt 206,
  TRƯỚC marker đầu 15:49:33Z; dpkg delta 0
  trong cả 3 cửa sổ; apt=0 ở cả 3 poll mở cửa).
  Verify trước cửa attempt đầu — KHÔNG tính vi
  phạm (tiền lệ (p)-199).
- **Ghi trong các cửa sổ attempt: CHỈ CÓ GHI
  CỦA CÁC LUỒNG KHÁC (xem trên).**
  `run-analyzers-207.sh` chạy NGOÀI cửa sổ cả
  3 lần.

## 4. Replay/postboot + 0 reboot trong phiên

- **Boot fc4892ae (btime 11:13:26Z; #140 ĐÃ XÁC
  NHẬN — T01-207 survey 9 nguồn tươi; marker
  88 → 89 theo (e)-206; file marker trên đĩa
  vẫn đọc 86 — quyết sống trong aggregate).
  POSTBOOT_PASS KHÔNG VIẾT MỚI đợt này**
  (T56-207: watcher-207 ALREADY-PASS 15:01:45Z
  — cờ #140 đã có từ đợt 206, bf0510e3; T56
  verify độc lập exit=0, byte-identical log
  verify đợt 206 md5 75f801a6). **Gate0 của T4
  cả phiên dùng fallback round206-t56/
  POSTBOOT_PASS (73/73 poll T5=PASS)** — đúng
  thiết kế (0a): cờ T5 cùng boot, mtime ≥ btime.
  Caveat (b1)/(b2) thuộc parent quyết (c)-207.
- **T01-207 survey:** số hiệu #140 đã xác nhận;
  T4 KHÔNG tự gán số hiệu — số hiệu + (m) thuộc
  T01/T2-207; parent quyết (e)-207.
  **(m) #140 THÔ 0 HOÃN phân loại CUỐI sang
  T2-207** (theo (f)-206; biên mỏng 0,282 s).
- **Check-only của T4:** PASS lúc mở (15:03Z)
  → PASS suốt phiên (gate0 T5 cả 73 poll;
  check-only chạy mỗi 4 poll, pb_age luôn ≤3).
  F-200-T4-1 KHÔNG tái diễn.
- **Watcher-207:** pid 538492, START 15:01:45Z,
  END 17:35:51Z (T56-207); khoảng không-watcher
  sau đợt 206 = 1.554 s. Watcher-206 chết theo
  reboot #140 (đã biết).
- **Run 217 (4797ed0b) SUCCEEDED** (finished
  14:57:25Z — kết cục/CA thuộc T7-207; cf thô
  169 s). **Run 218 = run của đợt 207**
  (RUNNING lúc T56 đóng; kết cục thuộc T7-207).

## 5. Bằng chứng + files

- **LIMITS này:**
  `docs/PHASE9_ROUND207_T4_QUIET_LIMITS.md`.
- **Script snapshot để stage (trong repo
  `apps/web/scripts/` — md5 khớp bản làm việc ở
  `hidden_files/round207-t4/`):**
  `poll-wait-t4-207.sh`, `run-attempt-207.sh`,
  `run-analyzers-207.sh`, `distinct-seq-207.py`.
  **KHÔNG stage lại probe** (byte-identical đợt
  148–207, md5 `4291e539`), **`t4-attempt-inner.sh`
  / `check-classb-t4.sh`** (theo mẫu 149–206: chỉ
  stage 4 script trên), **`b.json`** (md5
  `078938cf`) và **`stats-207.py`** (helper làm
  việc).
- **Script làm việc (hidden_files, không stage):**
  5 script T4 + 10 analyzer `analyze-t4-*.py` +
  `vite.t4-temp.config.mjs` + `b.json` + probe +
  `tree-md5.txt` (ccaf93b2) + `stats-207.py` +
  `distinct-seq-207.py` + `distinct-seq-ledger.json`
  (as-of-206, md5 `290cd88c` — KHÔNG ĐỔI) +
  `distinct-seq-ledger-206.json` (cơ sở as-of-206)
  + `distinct-seq-ledger-207-proposed-att1.json`
  (đề xuất att1: 152/156, occ 212/229) +
  `distinct-seq-ledger-207-proposed-att2.json`
  (đề xuất att2: 152/155, occ 212/226) +
  `distinct-seq-ledger-207-proposed.json`
  (att3: 0 seq — bằng sổ gốc) +
  `preflight-207.txt` + `preflight-postboot-207.log`
  + `round207-t4-copy.py` + `windows.md`.
- **Log/evidence (hidden_files/round207-t4/, không
  stage):** `poll-t4.log` (73 poll + 3 lần CỬA
  MỞ #61/#68/#73), `poll-t4.nohup.log` +
  `poll-test-207.log` (1 test poll +
  TEST-POLL-OK exit 7), `chain-t4.log` (start
  poller + 3 lần CỬA MỞ + 3 attempt + poller
  thoát 16:11:09Z),
  `postboot-t4-207-gate0wait-*.log` (check-only
  mỗi 4 poll), `stats-207-output.txt`,
  `windows.md` (3 cửa sổ W1a/W1b/W1c),
  `preview-b-f3-flip-webkit-t4-attempt1-fc4892ae.json`
  (2.151.544 B, 20/20),
  `preview-b-f3-flip-webkit-t4-attempt2-fc4892ae.json`
  (2.326.999 B, 20/20),
  `preview-b-f3-flip-webkit-t4-attempt3-fc4892ae.json`
  (2.388.031 B, 20/20),
  `load-mid-t4-attempt*-fc4892ae.log` (sampler
  n=108/109/108),
  `analyze-t4-attempt*-fc4892ae-*.txt` (10 file
  mỗi attempt — gồm `p1p3p7` chạy TỰ ĐỘNG),
  `coverage-check-attempt*-fc4892ae.txt`
  (att1 4/4; att2 1/1; att3 (c2)=0),
  `classb-t4-attempt*-fc4892ae.txt`,
  `ps-before/after-t4-attempt*-fc4892ae.txt`,
  `dpkg-lines-before-` +
  `apt-history-before-attempt*-*.txt` (B4: dpkg
  1510→1510 cả 3 lần). **3 JSON attempt (0 hợp
  lệ). 0 process T4 sống lúc đóng** (poller
  thoát 16:11:09Z; vite :5187 DOWN, curl 000;
  0 Xvfb/MiniBrowser/WebProcess T4).

## 6. Sai số F-207-T4-1..5 + nợ cũ

- **F-207-T4-1 — #75 0 LƯỢT HỢP LỆ, ĐỢT THỨ 3
  LIÊN TIẾP (MỚI).** #73 (0/3) → #74 (0/3) →
  #75 (0/3). Chậm dai dẳng: tickCost median
  84,5/86,0/84,0 ms (3 đợt liền mọi attempt
  >60; chuỗi 57 lượt hợp lệ: mean 47,7 ms, max
  60,0 — 0 lượt vượt 60). Bằng chứng mới #75:
  att3 pass 1 load1 mean 0,49 (máy gần như rảnh
  lúc bắt đầu) mà median pass 1 vẫn 82,0 ms;
  load1 mean theo pass TĂNG DẦN trong cả 3
  attempt (1,38→8,01; 2,73→7,74; 0,49→5,25)
  nhưng tickCost median theo pass PHẲNG
  (73,0–104,5 ms; r=+0,13/+0,18/+0,13 — chỉ mô
  tả, không nhân quả). Chậm không gắn với cây
  (0 lần đổi cây đợt này) — củng cố chẩn đoán
  F-205-T4-1 (chậm/wedged nội tại renderer
  WebKit + cell 1,5 CPU chia sẻ). Điểm MỚI
  đợt này: B2 vi phạm cả 3 attempt (khác #74
  att3 sạch) — tải trong cửa sổ TĂNG (xem
  F-207-T4-3), nhưng tickCost không tăng theo
  (84–86 ms ≈ 85–93 ms của #74).
- **F-207-T4-2 — P4 .done GHI TRONG W1a (MỚI).**
  `round207-p4.done` mtime 15:51:44Z, trong
  W1a (15:49:33–15:53:22Z). P4 tự báo (§9 P4
  LIMITS): kiểm W1 11 lần, mọi lần đều vắng —
  NHƯNG lần kiểm cuối 15:47:43Z (sau tsc cuối),
  TRƯỚC khi W1a mở 15:49:33Z; P4 KHÔNG kiểm
  lại trước khi ghi .done 15:51:44Z. P4 cũng
  ghi "phán cuối về vi phạm thuộc T10-207"
  (chưa có windows.md lúc đóng). T4 chỉ ghi
  SỰ KIỆN (file + giờ + lần kiểm cuối của P4),
  KHÔNG tự phán vi phạm — parent phán (p)-207.
  Lưu ý: .done là file cờ nhỏ (cùng lớp với
  w1-check-mid.log của T9 — parent phán KHÔNG
  VI PHẠM ở (p)-206); khác ở chỗ .done không
  phải log kiểm tra tuân thủ và có thể chờ 2
  phút sau W1c.
- **F-207-T4-3 — B2 SPIKE: CHROME P3-206 LONGA
  SỐNG 4h11m + privsep-test-fu CHƯA XÁC ĐỊNH
  (MỚI, tiếp diễn F-206-T4-3).** Chrome renderer
  pid 225366 (profile longA-300s normal2, đợt
  206) + 3 renderer cùng họ crashpad 225159 vẫn
  sống lúc đóng (elapsed 04:11:05), chiếm ổn
  định 31,1% CPU trong cả 3 đỉnh spike — profile
  300 s nhưng tiến trình sống >4 giờ (P3-206
  longA không thoát sau khi đo xong). W1a max
  8,29 còn có `privsep-test-fu` pid 570784
  27,2% — tiến trình thoáng qua, KHÔNG có trong
  ps-before/after att1, KHÔNG có trong bất kỳ
  thư mục luồng đợt 207 nào (đã grep có mục
  tiêu round207-* + script repo — 0 kết quả),
  KHÔNG còn sống lúc đóng; grep toàn cây bị
  kill giữa chừng (SIGTERM) nên chưa quét hết —
  T4 KHÔNG xác định được chủ sở hữu, ghi nhận
  là CHƯA XÁC ĐỊNH.
- **F-207-T4-4 — LIVE #26 KHÔNG ĐẠT VÌ KHÔNG
  CÓ CỬA SỔ HỢP LỆ (MỚI).** Không phải do
  spike/FIRE (W1c B1 ĐẠT + 0 FIRE) mà do
  không attempt nào hợp lệ (B2 vi phạm ×3).
  Chuỗi live ĐẠT GIỮ 0.
- **F-207-T4-5 — RAM <500 MB 3/74 POLL, CỬA MỞ
  MUỘN DO LOAD5 (MỚI).** RAM min phiên 405 MB
  (poll #10); 3 poll <500 MB đều trước cửa đầu.
  Load5 ≥2 suốt 60 poll đầu — cửa đầu mở muộn
  ~46 phút sau khi mở poller (khác #74: muộn do
  RAM). B5 ĐẠT cả 3 attempt (RAM min trong W1
  926/976/1235 MB, 0 mẫu <500) — RAM thấp ngoài
  cửa sổ không làm nhiễm attempt.
- **Nợ cũ:** F-206-T4-1 → TIẾP DIỄN DẠNG MỚI
  (F-207-T4-1: 0 lượt hợp lệ đợt thứ 3 liên
  tiếp); **F-206-T4-2 → F-207-T4-2** (chồng lấn
  1+1+2 file theo mtime; lần đầu P4 .done trong
  W1); **F-206-T4-3 → F-207-T4-3** (B2 spike
  tự-tải tiếp diễn + chrome P3 dài + privsep
  chưa xác định); **F-206-T4-4 → F-207-T4-4**
  (live KHÔNG ĐẠT trở lại); **F-206-T4-5 →
  F-207-T4-5** (RAM <500 3 poll, B5 ĐẠT cả 3
  attempt); **F-206-T4-6 → KHÔNG tái diễn**
  (0 lần đổi cây đợt này); **F-205-T4-1 → ĐÃ
  CHẨN ĐOÁN XONG, được củng cố bởi #75**
  (att3 pass 1 load 0,49 mà vẫn 82,0 ms);
  **F-203-T4-1 → KHÔNG tái diễn dạng wedged**
  (0 wedged đợt này); **F-202-T4-2 → ĐÃ ĐƯỢC
  QUYẾT DEF §5:** att1 P3-A1 SAI 0/4 (n=4 đủ
  nên phán SAI đứng); att2 n=1 CHƯA KẾT LUẬN;
  **F-201-T4-5 → đứng; F-200-T4-1 → KHÔNG tái
  diễn** (check-only PASS lúc mở); **F-200-T4-4
  → KHÔNG tái diễn** (waiter T8 0 dòng trong
  W1); **F-199-T4-1 → KHÔNG tái diễn** (header
  deadline đúng 16:30Z); **F-199-T4-4 → TÁI
  DIỄN** (chrome P3 chạy nền dài, nay là chrome
  P3-206 sống 4h11m); **F-199-T4-7 → TÁI DIỄN
  DẠNG KHÁC** ((c2) att1 2 seq mới + att2 seq
  126 mới, không cộng).

## 7. P3' cộng dồn (KHÔNG ĐỔI — 57 lượt hợp lệ tổng; 45 lượt kỷ stall) + ghi chú DEF/GAP

- **P3' cộng dồn sau đợt 207 (KHÔNG ĐỔI):
  P1 249/253, P2 244/244, P3-A1 213/253, P3'
  211/225 occurrence = 151/154 distinct-seq, P7
  147/147** (57 lượt — #75 KHÔNG CÓ lượt hợp lệ
  nên KHÔNG cộng gì; 45 lượt kỷ stall từ đợt
  139). Sổ as-of-206 md5 `290cd88c` KHÔNG ĐỔI.
- **Không được cộng (không có lượt hợp lệ):**
  Attempt1 (c2) [117, 191, 271, 271] — P1 YẾU
  3/4, P3-A1 SAI 0/4 (p=1), P3' ĐẠT 1/4, P7 ĐÚNG
  — **seq 117 + 271 MỚI, 191 đã thấy** (đề xuất
  nếu hợp lệ: distinct 151/154 → 152/156, occ
  211/225 → 212/229; file đề xuất
  distinct-seq-ledger-207-proposed-att1.json).
  Attempt2 (c2) [126] — P1 YẾU 1/1, P3-A1 YẾU
  1/1 (p=0,332), P3' ĐẠT 1/1, P7 ĐÚNG —
  **seq 126 MỚI** (đề xuất nếu hợp lệ: distinct
  → 152/155, occ → 212/226; file đề xuất
  -att2.json). Attempt3 (c2)=0 — không có seq
  để tính. Gộp cả hai attempt (nếu hợp lệ):
  distinct → 154/157, occ → 213/230. Tất cả
  chỉ quan sát, chờ lượt hợp lệ sau xác nhận
  lại.
- **DEF §5 (quyết (m)-202, (m)-203) — ÁP DỤNG
  ĐỢT 207:** P3-A1 cấp lượt yêu cầu n≥4 cho phán
  p<0,01. Att1: n=4 → **SAI 0/4 đứng** (p=1).
  Att2: n=1 < 4 → **CHƯA KẾT LUẬN** (không phải
  SAI, không phải ĐÚNG). P1 cấp lượt vẫn theo
  DEF §3 (p<0,01 với n≥3): att1 YẾU 3/4
  (p=0,193), att2 YẾU 1/1 (p=0,522).
- **Labellag (b) — CHUỖI TRƯỚC #75 = 0; #75
  (không có lượt hợp lệ) → chuỗi 0 occ GIỮ 0
  (ĐỀ XUẤT)** — tiền lệ #71 đợt 203 (chuỗi
  3 → 0 khi không có lượt hợp lệ) và #73 đợt
  205 (chuỗi 1 → 0). (b) occ đợt này: att1 14
  (3 event), att2 0, att3 0 — chỉ quan sát.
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

## 8. Chờ quyết parent / nợ đợt 208

- **(a) #75 KHÔNG CÓ LƯỢT HỢP LỆ (0/3) — CHUỖI
  LƯỢT YÊN HỢP LỆ GIỮ 0 (ĐỀ XUẤT — parent quyết
  cuối).** Chân lượt yên cho chuỗi FULL PASS
  **KHÔNG CÓ đợt này** (FULL PASS thuộc parent/
  T10 quyết cuối).
- **(b) Live-check #26 KHÔNG ĐẠT (ĐỀ XUẤT) —
  chuỗi live ĐẠT GIỮ 0. T9-207 xác nhận độc lập
  sau (T9 chưa đóng lúc T4 đóng).**
- **(c) P3' cộng dồn KHÔNG ĐỔI 57 lượt: P1
  249/253, P2 244/244, P3-A1 213/253, P3'
  211/225 = 151/154, P7 147/147:** sổ as-of-206
  md5 `290cd88c` (seq 117/271/126 mới chỉ quan
  sát, chưa cộng).
- **(d) BOOT ĐO fc4892ae (btime 11:13:26Z; #140
  ĐÃ XÁC NHẬN — T01-207 survey 9 nguồn tươi;
  marker 88 → 89 theo (e)-206; file marker
  trên đĩa vẫn đọc 86). POSTBOOT_PASS KHÔNG
  VIẾT MỚI (T56 ALREADY-PASS — cờ #140 đã có
  từ đợt 206). (m) #140 THÔ 0 HOÃN phân loại
  CUỐI sang T2-207 (theo (f)-206). 0 reboot
  trong phiên đo.**
- **(e) PRE-FLIGHT CHECK (quyết (t) đợt 158)
  TIẾP TỤC CHỨNG MINH HIỆU QUẢ — giữ làm quy
  tắc đứng.** Đợt này test poll sạch (0 chuỗi
  deadline sót), check-only PASS lúc mở, gate0
  T5 fallback cả 73 poll; tree-md5.txt KHÔNG
  PHẢI cập nhật giữa chừng (0 lần đổi cây).
- **(f) POSTBOOT #140 ĐÃ CÓ cờ từ đợt 206
  (ALREADY-PASS 15:01:45Z, verify độc lập
  byte-identical md5 75f801a6). Tổng boot không
  cờ (T01/T2-207 phán cuối).**
- **(g) RAM 3/74 poll <500 MB toàn phiên (min
  405 MB); sampler att1 RAM min 926 MB (2/108
  mẫu <1024 — cảnh báo), att2 min 976 MB (7/109
  mẫu <1024), att3 min 1235 MB — 0 mẫu RAM
  <500 MB trong W1 nào; giao T9-207 phán (nếu
  có).**
- **(h) (m) #140 THÔ 0 HOÃN (T2-207); FULL180 /
  B-#135 (T2-207); POSTBOOT #140 ALREADY-PASS
  (T56-207); số hiệu fc4892ae (T01-207 xác minh
  — parent quyết (e)-207); OUTAGE phán cuối
  T7-207; auto-trigger lần FIRE thật đầu tiên —
  VẪN CHƯA XẢY RA (T9-207); B2 dữ kiện #19
  (BẢN NÀY); (m) #56 / mù hole-recheck / prune /
  headroom / ENOSPC / 84l10 / 86n2-P1 / B2 live
  sạch (T2/T7/T9-207 phán); E-247 kết cục
  (T9-207); run kết cục (T7-207 xác định theo
  đĩa, tiền lệ F-204-T10-4).
- **(i) B2 DỮ KIỆN #19: KHÔNG CÓ W1 HỢP LỆ
  (W1a 30 spike, W1b 34 spike, W1c 16 spike).
  Luật B2 KHÔNG TÁCH vẫn đứng cho tới khi
  parent quyết — T4 KHÔNG tự quyết tách.
  Auto-trigger LIVE chạy trong cả 3 cửa sổ
  attempt, 0 FIRE** — lần FIRE thật đầu tiên
  vẫn chưa xảy ra; T9-207 verify end-to-end khi
  có FIRE.
- **(j) Đối chiếu waiter/O8 (T8):** T4 gate MỞ
  3 lần đợt này (attempt1/2/3) → **0 lượt yên
  hợp lệ #75 cho chuỗi FULL PASS.** O8 + harness
  thuộc T8-207 báo cáo (waiter T8 0 dòng trong
  W1 — xem §3; T8 chưa đóng lúc T4 đóng).
- **(k) F-207-T4-1 (#75 0 lượt hợp lệ đợt thứ 3
  liên tiếp — chậm dai dẳng, củng cố F-205-T4-1);
  F-207-T4-2 (P4 .done trong W1a — parent phán);
  F-207-T4-3 (chrome P3-206 longA sống 4h11m +
  privsep-test-fu chưa xác định); F-207-T4-4
  (live #26 KHÔNG ĐẠT — chuỗi live ĐẠT GIỮ 0);
  F-207-T4-5 (RAM <500 3 poll, cửa mở muộn do
  load5).**
- **(l) GHI CHÚ NGUỒN GỐC — MEMORY.md DEMOTE
  11:48 UTC (T4 quan sát, KHÔNG sửa):** T56-207
  xác nhận Đợt 202/203/204 vắng khỏi MEMORY.md
  là ĐÚNG theo (s)-206 (demote hợp lệ 11:48
  UTC, parent quyết KHÔNG khôi phục) — không
  phải tamper. T4 KHÔNG sửa MEMORY.md. T4 chỉ
  dùng aggregate thật khi trích dẫn quyết đợt
  206 (76.523 B, md5 `843864a9`).

## Phụ lục A — stats-207-output.txt (tóm tắt)

```
test: 1 poll, RAM 1033 >=1024: 1/1, load1<2: 0/1, gate0: T5=1
poller boot fc4892ae: 73 poll 15:03:53Z-16:06:09Z, RAM 405-3528 >=1024: 63/73
  <500: 3/73 (chuoi dai nhat 1 poll), load1<2: 30/73, load5<2: 3/73, gate0: T5=73
  lock: khong=73, dpkg 1510->1510
TONG: 74 dong poll; RAM min=405 max=3528 >=1024: 64/74 <500: 3/74
gan-mo (3 dk load/RAM): 3 = 0 ket + 3 mo cua that (#61, #68, #73)
P3' (56 luot, co so as-of-202 — SO CU, chi de doi chieu): P1 243/247 P2 238/238 P3-A1 207/247 P3' 205/219 = 148/151 P7 141/141
median 56 luot: n=56 mean=47,7 min=39,0 max=60,0 vuot-60: 0
[T4 ghi them — KHONG phai output script: P3' 57 luot, co so as-of-206, KHONG DOI:
 P1 249/253 P2 244/244 P3-A1 213/253 P3' 211/225 = 151/154 P7 147/147;
 median 57 luot: n=57 mean=47,7 min=39,0 max=60,0 vuot-60: 0]
```
