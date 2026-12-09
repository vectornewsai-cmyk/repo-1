# [2026-12-08T03:53:45.334Z] GATE255 clear before write docs/PHASE9_ROUND255_T2_LIMITS.md (waits=0, final re-check clean)
# PHASE9_ROUND255_T2_LIMITS.md

# T2-255 — (m) / ENOSPC / Evidence / Blind / EPERM / Hole

- Đợt 255 mở 02:35:51Z 08/12/2026 (09:35:51 +07); hạn cứng 05:35:51Z; nộp sớm ~04:35:51Z.
- Boot lúc mở đợt #217 (btime 1796694214 = 01:43:34Z, boot_id `379e674f-5ecc-4db4-8977-46935999bfcd`).
  **Reboot #37 GIỮA ĐỢT 255 lúc 03:41:04Z** (btime 1796701264, boot_id `2cea4bb9-d461-4ba9-be92-71c71f847e85`) —
  boot #217 sống 7.050 s; boot hiện tại #218. Reboot xảy ra SAU khi cửa DECODE đóng (03:29:39Z).
- Neo: §14.2-254 bản parent thật trên đĩa (agg-254 99.705 B / `f1b8a0d3`, ĐỢT SẠCH #35,
  (q) parent-254 = 43). Mọi số đợt 254 trong LIMITS này lấy từ §14.2-254 bản parent thật.

## §0. Tóm tắt verdict (parent quyết FINAL ở §14.2-255)

- **(m) #217 = 1 — PHÁN FINAL** (boot #217 ĐÃ CHẾT 03:41:04Z, cửa sổ đầy đủ; T7-255 giao FINAL cho
  T2-255, xem §9). n (m) 110/127 → **111/128**.
- **(m) #218 = 1 — THÔ** (boot #218 CÒN SỐNG; triple đã có, legs 53,755/53,818/53,873 ms).
- **ENOSPC #215 = UNDETERMINED — FINAL** (chuỗi 117 → 118; set 62 → 63; liên tiếp 52 → 53).
- **ENOSPC #216 = UNDETERMINED — FINAL** (chuỗi 118 → 119; set 63 → 64; liên tiếp 53 → 54).
- **(m) #56 attempt 94 = +0** (tổng GIỮ 222, VẪN CONDITIONAL, lần thứ 33 liên tiếp, đợt 62–94).
- **Blind #94: không lỗ mới** (R/S/U OPEN đã biết, T CLOSED).
- **EPERM #170: sóng TẮT** (lần thứ 34 liên tiếp; 73 hit, tất cả lành tính, đã xác minh từng dòng).
- **Evidence #117 = 0/6; Hole #50 = 0 lỗ mới thật** (H-U26 NEW=74 = file .deb đã biết).
- **DECODE 255: T2 tự đếm 0 lần ghi trong S1/G1/D1; 0 lần ghi trong bất kỳ cửa W1 nào** (W1: 0 cửa).
- **CA #87 = CHƯA PHÁN** (run 31ae1aea đang chạy — T7-255 §1/§3; chờ T7-256).

## §1. (m) #217 FINAL = 1; (m) #218 THÔ = 1

### (m) #217 — PHÁN FINAL

- Boot #217 btime 1796694214 = 01:43:34Z, CHẾT 03:41:04Z (reboot #37, btime #218 1796701264).
  Cửa sổ đầy đủ [01:43:34Z, 03:41:04Z) — kiểm lại bằng muse.db NGAY TRƯỚC KHI VIẾT LIMITS
  (lúc ~03:50Z): chỉ 2 sự kiện recovery trong cửa sổ:
  - eid 14100 `requeued_after_restart` @01:44:31.178201Z, run `88536d4e-ed07-4cc8-8cbc-3a1993d157bf`
  - eid 14102 `reattached_after_restart` @01:44:31.333124Z, cùng run
  - (eid 14101 `dispatched` @01:44:31.258195Z — không phải sự kiện recovery, chỉ làm chân giữa triple)
- Legs (python-verified vs btime 1796694214): **57,178 / 57,258 / 57,333 ms** — KHỚP T7-255 §1
  (T7 đọc ~03:42Z, sau reboot) và KHỚP số thô T2-255 đọc lúc boot còn sống.
- Run 88536d4e: sched 1796686551, started 1796694271, claimed 1796695988, finished 1796696005
  (02:13:25Z), status SUCCEEDED — chính là CA #86 mà parent-254 đã quyết KHÔNG TÍNH (cf 17 s).
- Sổ cái (ledger) lúc kiểm ~03:50Z: 33 requeued + 31 reattached = 64 (cùng tổng như T2-254 đọc,
  +1 cặp mới 14122/14125, −1 cặp cũ bị purge, danh tính cặp bị purge không xác định được);
  31 cặp cân bằng + 2 lone requeue (eid 12887 run 210e4d88, eid 13269 run 68223e3e — cả hai
  VẪN TỒN TẠI, xác minh lại ~03:50Z).
- **Phán: (m) #217 = 1 — FINAL. n (m) 110/127 → 111/128.** Boot đã chết trong đợt 255 nên
  FINAL-eligible NGAY (tiền lệ T2-254 phán #215 FINAL sau khi boot #215 chết; T7-255 §14 ghi rõ
  "T2-255 quyết FINAL #217"). Kiểm lại cửa sổ đầy đủ lần 2 lúc 03:54Z (sau khi parent xác nhận
  reboot trên đĩa 03:47Z): vẫn chỉ 2 sự kiện 14100/14102 — không có sự kiện muộn nào. Journal
  #217 ĐÃ MẤT (`journalctl --list-boots` chỉ còn #218 lúc 03:54Z) — không đếm lại được từ
  journal, nhưng cửa sổ (m) đã đóng (boot chết) nên verdict không đổi.

### (m) #218 — THÔ (cho T2-256 / parent quyết FINAL sau khi #218 chết)

- Boot #218 btime 1796701264 = 03:41:04Z, CÒN SỐNG lúc T2-255 nộp.
- Triple đã có (kiểm muse.db ~03:50Z): eid 14122 `requeued_after_restart` @03:41:57.754822Z,
  eid 14124 `dispatched` @03:41:57.817854Z, eid 14125 `reattached_after_restart` @03:41:57.872630Z,
  run `31ae1aea-2e97-4f46-80af-a5cc7fc7e573` (run mở đợt 255).
- Legs (python-verified vs btime 1796701264): **53,755 / 53,818 / 53,873 ms** — KHỚP T7-255 §14
  (T7 đọc độc lập).
- Run 31ae1aea: sched 1796697351 (02:35:51Z = mở đợt 255), started 1796701317 (03:41:57Z, trên
  boot #218 sau reboot #37), claimed 1796697351, finished NULL, status `running` (kiểm ~03:50Z).
- **Phán THÔ: (m) #218 = 1 (chưa FINAL).** T2-256 kiểm lại cửa sổ đầy đủ sau khi #218 chết.

## §2. ENOSPC #215 FINAL = UNDETERMINED

- Chuỗi điểm đo (đã đối chiếu đầy đủ):
  - relaunch-253 = **0** @21:40:42Z (T9-253 driver, boot #215).
  - **16 lần @22:02Z** — NGUỒN ĐÃ LÀM RÕ: T56-253 §1 dòng 26 (`docs/PHASE9_ROUND253_T56_LIMITS.md`) —
    số dòng `home-assistant-ensure.service: Failed to add control inotify watch descriptor...:
    No space left on device` trong journal #215, đếm tới 22:01:56Z. Handoff T5 ghi "16 lần @22:02Z"
    là ĐÚNG, nguồn là T56-253 (không phải T5-254). T2-255 xác minh trực tiếp trên đĩa.
  - mid-253 = **23** @22:10:04Z (T9-253 `driver.out`).
  - close-253: KHÔNG ĐO ĐƯỢC — driver đóng băng ~23:25:36Z (T5-254 §2c); không có dòng close nào
    trong driver.out.
  - Journal #215 ĐÃ MẤT (`journalctl --list-boots` chỉ còn #217/#218 lúc T2-255 kiểm) — không thể
    đếm lại độc lập; phán từ 3 điểm trên + bằng chứng journal mất (cùng mẫu T2-254 phán #214).
- Dãy nhất quán: 0 (21:40:42Z) → 16 (22:02Z) → 23 (22:10:04Z) — tăng đơn điệu, không mâu thuẫn.
- **Phán: ENOSPC #215 = UNDETERMINED — FINAL. Chuỗi 117 → 118; set 62 → 63; liên tiếp 52 → 53.**
- ĐÍNH CHÍNH: nháp T56-254 ghi "T2-254 phán ENOSPC #215" là SAI QUY — T2-254 chỉ phán #214
  (xem LIMITS-254 §2); #215 được phán LẦN ĐẦU ở đây, bởi T2-255.

## §3. ENOSPC #216 FINAL = UNDETERMINED

- Chuỗi điểm đo (đã đối chiếu đầy đủ):
  - Driver T9-254: open-254 = **4** @23:40:29Z; mid-254 = **53** @01:10:12Z
    (`round254-t9/driver.out`).
  - T56-254 §1: journal #216 **5** @23:42Z → **31** @00:36:49Z.
  - close-254: KHÔNG CÓ DÒNG NÀO trong driver.out — driver chết cùng reboot #36 01:43:34Z
    (FREEZE 01:12:00Z đã ghi trong T5-254).
  - Journal #216 ĐÃ MẤT (cùng lý do §2) — không đếm lại độc lập được.
- **Phán: ENOSPC #216 = UNDETERMINED — FINAL. Chuỗi 118 → 119; set 63 → 64; liên tiếp 53 → 54.**
- Bối cảnh cho 256 (KHÔNG phải verdict của đợt này): ENOSPC #217 — open-255 = **47** @02:39:30Z
  (boot #217, T9-255 driver.out); relaunch-255 = **1** @03:43:16Z (boot #218, sau reboot #37);
  mid-255 chưa kịp chạy (driver chết cùng reboot #37). T2-256 phán FINAL #217.

### ENOSPC #217 — CHỐT ĐIỂM ĐO (bổ sung sau khi parent xác nhận reboot 03:47Z)

- Hai lần đếm ĐỘC LẬP, cùng giá trị **47**, cách nhau 14 s:
  - T9-255 driver: open-255 = **47** @02:39:30Z (enospc=47, inotify=47, failed=47; headroom 0,
    ceiling 63.737 — `driver.out` + `headroom-log.txt`).
  - T01-255 §2: **47 lần lúc 02:39:44Z** (đếm trực tiếp `journalctl --boot=0 | grep -ciE
    'enospc|no space left on device'` = 47; grep inotify cũng 47 — cùng 47 dòng; dòng đầu
    01:45:40Z; cadence ~70 s).
- **KHÔNG có điểm đo nào thêm trên #217:** driver T9-255 chết cùng reboot #37 trước mid-255
  (mid-255 hẹn 04:10Z, trên #218); T9-255 DRAFT (03:47Z) xác nhận open-255 = 47 là "điểm duy
  nhất trên #217". Journal #217 ĐÃ MẤT (chỉ còn #218 lúc 03:54Z) — không đếm lại được; hai lần
  đếm độc lập trên là hồ sơ cuối cho T2-256 phán FINAL #217.
- relaunch-255 = **1** @03:43:16Z (boot #218; headroom 0, ceiling 64.256) — thuộc #218, T2-256.

## §4. (m) #56 attempt 94 = +0 — TỔNG GIỮ 222, VẪN CONDITIONAL

- Truy vấn DB (muse.db, ~02:47Z 08/12/2026, boot #217): 18 W-counts ALL = 0
  (15 UNION ALL + 3 resume_projection: created-as-s 0, created-as-ms 0, updated_at 0).
  W = [1795203200, 1795203217) = 2026-11-20T19:33:20Z–19:33:37Z.
- Tổng tươi: thread_actions 11.665 → **11.732** (+67); message_threads 1.054 → **1.061** (+7);
  spaces.user_state 4 (=); embedding_models 1; client_rendering 1; null_state_seed 1;
  chat_preferences 1; message_mailbox 4.528 → **4.637** (+109); token_usage 0 (=);
  agent_message_token_usage 2.576 → **2.607** (+31); resume_projection 79.273 → **79.883** (+610).
- Min/max: thread_actions 2026-10-17T10:01:08Z → 2026-12-08T02:37:19Z; message_threads
  2026-10-17T10:01:03Z → 2026-12-08T02:37:08Z; token_usage min/max NULL; message_mailbox max
  accepted_at 2026-12-08T02:38:48Z; amtu max 1796697507; rp max created_at 1796697507,
  max updated_at 2026-12-08T02:38:48Z.
- File-based (`m56-255.log`, 51.433 B stdout, md5 `e8319410deeec70764b023302f401d40`, chạy
  ~03:47Z): (vii) **330** file mtime trong D, danh sách byte-identical với đợt 254
  (341/341 dòng body trùng khớp cả thứ tự + nội dung; chỉ khác dòng DONE 255 vs 254 + dòng gate
  header đầu log 254); (viii) **0** exec-log trong D; max mtime trong D 2026-11-20T20:15:33.130Z;
  (vii-b)/(vii-c) trống.
- ADDENDUM 94 đã append vào `m56-255.py` (03:48:01Z, gate CLEAR).
- **KẾT LUẬN: attempt 94 = +0. TỔNG GIỮ 222, STILL CONDITIONAL (lần thứ 33 liên tiếp, đợt 62–94).**

## §5. Blind #94 — KHÔNG LỖ MỚI

- B1 = 1796700871 = 2026-12-08T03:34:31Z (gen sau D1, gate CLEAR); cửa sổ 1.441.153 s.
- Danh sách (đếm + md5): repo-1 **15.577** file (`cf3f9853e6f9ba3598c61f6ab66d421a`);
  hidden_files **55.097** (`60501bb603fbc9e5dc50cc4400bff4d5`); outside **81.513**
  (`2deb62a135d6269392c219c8a063fd8d`); tmp **720** (`8a8b6bc317b528c77dd2aeb3c25d19fe`);
  `blind255-b1.txt` md5 `fd79b968e74b7d8242391aa4d1b56759`.
- Fifthscope **35** file (254: 34, +1). Merged unique second-marks **37.649** (254: 36.758, +891).
- Segments: R OPEN (1.344 s), S OPEN (3.235 s), T CLOSED (627 s), U OPEN (43.248 s).
  UNION-A: R OPEN (1.222 s), S CLOSED (817 s), T CLOSED (38 s), U OPEN.
  UNION-B: R OPEN (1.211 s), S CLOSED (591 s), U OPEN; R VARIANT UNION-B OPEN (1.211 s).
- Sessions: **724** exec-log trong cửa sổ (254: 676, +48); 67 own-session marker đã bỏ qua;
  jump witness #64–#86 = 23×1 (`proc_b566fa11c6e0.log`); R/S/T = 0, U = 724;
  U-tail [03:15:24–03:34:31Z]: repo-1=4 / hidden_files=80 / outside=927 / tmp=38 / fifthscope=0.
  `sessions-255.txt` md5 `1daa007126d35035471c6973556d6b64`.
- Witness: **728** exec-log (254: 685, +43); 67 quote-marker đã bỏ qua; #87–#162 = 2
  (`proc_645409cd8fd7` + `proc_b566fa11c6e0`); #163–#170 = 2 (`proc_a0fe19a64a41` +
  `proc_b566fa11c6e0`).
- Rewalk254: **597** vs 676 gốc (−79, purge); body byte-identical với `sessions-254.txt`
  (chỉ khác dòng đếm); md5 `fee3c4a9d230d0449cca9ef8095dc851`.
- Tmp: 720 = 623 node-compile-cache + 97 non-cache (254: 743 = 619 + 124).
- **Blind #94: không lỗ mới. R/S/U OPEN đã biết, T CLOSED.**

## §6. EPERM #170 — SÓNG TẮT (lần thứ 34 liên tiếp)

- Probe #170: 03:34:48Z, boot #217 379e674f, btime 1796694214, ok=2 fail=0, heartbeat n=170.
  Epoch 1796700888 (xác minh bằng cả `date -d` và python). W0 = 1796690035 (probe #169 ts
  00:33:55Z, xác minh cả hai cách). W1 = 1796700888 đã điền sẵn trong `eperm-sweep255.py`.
- Sweep (chạy 03:48Z): cửa sổ [1796690035, 1796700888]; 426 file *.log có mtime trong cửa sổ;
  5 file có hit; tổng **73** lần xuất hiện; **0× "sóng EPERM vẫn bật"**.
  - `round254-p1/run-A.log`: 20× "CẢNH BÁO"; `run-B.log`: 17×; `run-C.log`: 22× —
    đều là cảnh báo video "raw frame shaky720/..." (đã xác minh từng dòng, cùng mẫu đợt 254).
  - `round254-t2/eperm-sweep254.log`: 5× "CẢNH BÁO" + 2× "Operation not permitted" + 4×
    "sóng EPERM đã tắt" — quote-of-quote (trích kết quả sweep cũ), không phải sự kiện mới.
  - `round255-t8/archive-254/o8-255t8.log`: 3× "sóng EPERM đã tắt" — khẳng định của T8 rằng
    sóng đã tắt ("sóng EPERM đã tắt, khởi động vite").
- **Kết luận: sóng EPERM VẪN TẮT — lần thứ 34 liên tiếp (đợt 137–170).**

## §7. Evidence #117 = 0/6; Hole #50 = 0 lỗ mới thật

### Evidence #117 (kiểm chỉ đọc ~02:42Z + chạy script 03:48Z)

- 41-list: present **0** / MISSING 41; NEW vs 253 = 0, NEW vs 254 = 0.
- 349-list: present **0** / MISSING 349; NEW vs 253 = 0, NEW vs 254 = 0.
- Survivor #100 `proc_34889a901a7e` VẪN MISSING; `proc_e606d7b4f921` + `proc_e0c4ed13d7cd` missing.
- **Evidence #117 = 0/6.** File: `evidence-check255-41missing.txt`, `-missing.txt`, `-349.txt`,
  `-newmissing.txt` (1 B) + `evidence-check255.log` (2.723 B).

### Hole #50 (chạy 03:48:44Z)

- 36 cửa sổ; 35/36 NEW=0. Duy nhất H-U26 NEW=74 — cùng 74 file `.deb` đã biết
  (mtime 2026-11-27T18:55:00.000Z, mtime đóng gói, KHÔNG phải hoạt động thật), giống đợt 253/254.
- Known merged marks 21.111 s; #88 base 557 s; 184.050 file có mtime trong union range
  (254: 176.232, +7.818).
- `holerecheck255-all.txt` 29.412.942 B, md5 `5ddcaf271209ef11048f0906f6ba4710` (copy 03:48:54Z,
  gate CLEAR, md5 khớp cả hai đầu).
- **Hole #50 = 0 lỗ mới thật.**

## §8. DECODE 255 — tự quét của T2 (ghi sau D1, 03:49–03:52Z)

- Cửa thật (từ log P3-255, KHỚP P3-255 §13 + P4-255 §3.2):
  - S1 [02:47:02Z, 02:50:28Z] = 3m26s. Smoke attempt 1 chết 02:47:02Z (chromium-1255 ENOENT —
    bản 1255 không còn trong cache playwright); attempt 2 đo thật [02:47:21Z, 02:50:28Z], exit=0.
  - G1 [02:50:28Z, 02:50:54Z] = 26 s.
  - D1 [02:50:54Z, 03:29:39Z] = 38m45s (driver 5/5 OK att1; marker GO 03:29:39Z).
  - Probes: long 02:56:06Z, normal-a 03:04:40Z, normal-b 03:12:44Z, normal-c ~03:20Z,
    normal-d ~03:28Z — tất cả exit=0 att1. Markers CLEAR lúc 03:31:19Z.
- Quét mtime của T2 (epochs xác minh bằng cả `date -d` và python; xem ghi chú cuối §8):
  - S1 [02:47:02, 02:50:28]: repo-1 **2** file — `docs/PHASE9_ROUND255_T01_LIMITS.md`
    (birth 02:44:34Z, mtime 02:47:12Z — T01 còn viết LIMITS khi S1 mở) +
    `benchmarks/reverse255/audio-probe-255.mjs` (birth = mtime 02:47:19Z — P3 sửa đường dẫn
    chromium-1254); hidden_files **9** — P1 7 file (run-tests255.sh, stabilizePreview255P1.test.ts,
    patch-lib-255.md, patch-preview-255.md, LIMITS-255-DRAFT.md,
    clicktest-enhance-preview255-pipe.mjs, wait-gate255.sh; birth+mtime đều trong S1) +
    T8 1 (`run-webkit-255t8-5pha.sh`, birth = mtime 02:48:36Z) + P3 1 (smoke json, 02:49:29Z).
  - S1 SỐNG [02:47:21, 02:50:28] (attempt 2): repo-1 **0** file — hòa giải với "repo-1: 0" của
    P3 (P4-255 L3): cả 2 file repo-1 trên rơi vào [02:47:02, 02:47:21), lúc attempt 1 đã chết,
    không có phép đo sống nào.
  - G1: repo-1 **0**; hidden_files **1** — P3 `probe-255-longA-normal-smoke.log`
    (mtime 02:50:28.051Z, giây biên S1/G1 — cùng mẫu 254).
  - D1: repo-1 **0**; hidden_files **13** — TẤT CẢ của P3 (5 probe log + 4 audio-probe json +
    driver-255-nohup.out + early-rate-watcher255-nohup.out + early-rate255.log + SAMPLER255-ON);
    non-P3 trong D1 lúc T2 quét (03:50Z) = **0**. P3 quét 03:39–03:40Z thấy T7 3 file với mtime
    D1 (appendix255.py 03:21:29Z, appendix255.txt 03:21:55Z, LIMITS-draft.md 03:22:03Z) —
    cả 3 đã được T7 sửa lại SAU D1 (mtime nay 03:44:47Z / 03:47:21Z / 03:47:15Z) nên quét của T2
    không còn thấy (xem P4-255 L4; P4 quét 03:43:32Z thấy 2/3).
  - dist/: **0** file đổi trong S1+D1 (KHỚP P3-255 + P4-255). dist build lại 03:34:29Z SAU D1
    (bundle mới `index-DG2okmXj.js`, do luồng khác — ngoài cửa đo).
- **T2 tự đếm: 0 lần ghi trong S1; 0 lần ghi trong G1; 0 lần ghi trong D1.** Lần ghi đầu tiên của
  T2 sau GO: adapt 03:33:58Z, probe #170 03:34:48Z, blind-gen 03:35:34Z — tất cả SAU D1.
- Cửa W1 (T4 đo yên #120): **0 cửa** tính tới lúc T2 nộp — T4 vẫn poll chờ gate0 (poller khởi động
  lại 03:42:41Z trên boot #218 sau reboot #37; chưa attempt nào chạy trong đợt 255).
  **0 lần ghi của T2 trong bất kỳ cửa W1 nào.**
- GHI CHÚ TRUNG THỰC: lần quét S1 đầu của T2 (03:49Z) dùng sai epoch (1796696822/1796697028 =
  02:27:02–02:30:28Z, lệch 20 phút) — phát hiện nhờ `dd254-count.py` (mtime 02:29:53Z) rơi vào
  cửa sai; đã chạy lại ngay với epoch xác minh bằng cả `date -d` và python. Lần quét sai chỉ đọc
  (find), không ghi file nào. Quét birth dùng `stat -c %W` (KHÔNG dùng `find -newerBt`).

## §9. Đối chiếu luồng khác (lúc T2 nộp, ~03:53Z)

- **T7-255** (56.447 B, nộp 03:47Z): CA #87 = CHƯA PHÁN (run 31ae1aea đang chạy — chờ T7-256);
  (m) #217 legs 57,178/57,258/57,333 ms KHỚP T2; (m) #218 legs 53,755/53,818/53,873 ms KHỚP T2;
  reboot #37 03:41:04Z xác minh độc lập; T7 ghi rõ "T2-255 quyết FINAL #217". T7 cũng xác minh
  CA #86 KHÔNG TÍNH (parent đã quyết).
- **T5-255** (37.757 B, nộp 03:35Z — TRƯỚC reboot #37): replay #217 CHƯA BẮT ĐẦU lúc 03:32:21Z
  (boot+1h48m47s; dpkg.log 2 dòng md5 `3a5a0405`, 0 apt chạy; 12 lần poll tay KHỚP watcher);
  POSTBOOT #217 poll0 FAIL, poll1 CHƯA CÓ (T56 chưa nộp); pin #216 ĐỀ XUẤT KHÔNG GHIM (parent quyết).
- **P3-255** (35.215 B, nộp 03:43Z): cửa S1/G1/D1 KHỚP T2; dist 0 đổi trong S1+D1 KHỚP T2;
  P3 tự nhận là luồng duy nhất ghi trong cửa DECODE (đã hòa giải L3/L4 ở §8).
- **P4-255** (21.669 B, nộp 03:50Z): quét birth toàn cây bằng `stat -c %W` trên 390.988 file;
  S1/G1/D1 KHỚP T2 sau hòa giải L3 (2 file repo-1 trong [02:47:02, 02:47:21)) và L4 (T7 3 file D1);
  W1 0 cửa KHỚP T2.
- **T01** (37.579 B, 02:47Z) + **T1** (18.119 B, 02:44Z) đã nộp.
- **CHƯA NỘP lúc T2 sửa LIMITS (~03:55Z): T56, T4, P1, P2.** Nhưng scratch T56-255 đã có:
  poll1-217 FAIL (exit 1 — repair exit 0 nhưng reboot #37 giết trước khi poll1 độc lập kịp chạy
  trên #217); POSTBOOT #218 = PASS (ĐỀ XUẤT, chưa FINAL — poll1 PASS 03:48:51Z, REPLAY_DONE
  03:48:22Z, replay #218 bracket (boot+0m57s, boot+6m37s], dpkg 1.519 dòng md5 `ec794bd7`).
  Replay #217 KHÔNG CHẠY (T5-255 + T01-255 khớp); replay #218 ĐÃ CHẠY.
- **T8-255 ĐÃ KẾT THÚC LƯỢT TRƯỚC KHI NỘP CỜ** (không có LIMITS T8-255 trong docs) — parent đã
  spawn **T8-255b** tiếp nối (chưa có thư mục/số liệu lúc T2 sửa LIMITS ~03:55Z). T10 đối chiếu
  sau khi các luồng còn lại nộp.

## §10. Bàn giao cho 256

- **ENOSPC #217 → T2-256 phán FINAL** (điểm: open-255 = 47 @02:39:30Z trên #217;
  relaunch-255 = 1 @03:43:16Z trên #218; + điểm journal của T56-255).
- **(m) #218 FINAL → T2-256 / parent** sau khi boot #218 chết (thô đã có ở §1: triple
  14122/14124/14125, legs 53,755/53,818/53,873 ms).
- **CA #87 → T7-256** phán khi run 31ae1aea kết thúc (run đang chạy, xem §1).
- **Replay #217 → T5-256** (CHƯA BẮT ĐẦU lúc 03:32:21Z; T56-255 poll tay tiếp; replay #218 ĐÃ
  CHẠY — bracket (boot+0m57s, boot+6m37s], dpkg 1.519 dòng — T5-256 phán FINAL sau khi #218 chết).
- **POSTBOOT #217 → T56-255 / parent §14.2-255** (poll0 FAIL; poll1-217 FAIL exit 1 — repair exit
  0 nhưng reboot #37 giết trước khi poll1 độc lập kịp chạy trên #217; POSTBOOT #218 = PASS ĐỀ
  XUẤT — T56-256 xác nhận FINAL khi #218 chết).
- **Backfill claimed bị revert** (3 run 356a3fa1/add274a7/99f456df trở lại NULL trong đợt 254) —
  T1-255 đã nhận quyết cơ chế (bàn giao (p)-254); T2-256 đọc lại claimed/finished trước khi phán,
  không dùng số đọc cũ (bài học đợt 254).
- **(q) T2-255 đề xuất: parent-255 = 44** (parent-254 = 43, +1 — parent xác nhận/sửa ở §14.2-255).

## §11. Files + nhật ký gate của T2-255

- Script (adapt 254→255, `adapt255.py`, chạy 03:33:58Z gate CLEAR; sed 254→255 làm hỏng 1 chỗ
  boot_id + vài nhãn, đã sửa tay ~16 chỗ, asserts PASS lần chạy thứ 2): `round255-t2/` —
  `adapt255.py`, `gate255.py`, `gate-write-255.py`, `write-limits255.py`, `blind255-gen.py`,
  `blind255-merged.py`, `blind255-content.py`, `blind255-sessions.py`, `witness255.py`,
  `sessions-rewalk254.py`, `m56-255.py` (+ ADDENDUM 94 append 03:48:01Z gate CLEAR),
  `eperm-probe255.py`, `eperm-sweep255.py`, `evidence-check255.py`, `hole-recheck255.py`.
- Evidence trên đĩa (`round255-t2/` trừ khi ghi khác): `blind255-b1.txt` (03:34:31Z),
  `blind255-{repo-1,hidden_files,outside,tmp}.txt` (03:35–03:39Z), `blind255-fifthscope.txt`,
  `sessions-255.txt` (md5 `1daa0071…`), `sessions-rewalk254.txt` (md5 `fee3c4a9…`),
  `eperm-sweep255.log` (03:48Z), `eperm-probe-v2.log` (log chung `hidden_files/` — probe #170
  03:34:48Z ok=2 fail=0 + boot-change 0253524d → 379e674f), `evidence-check255.log` + 4 txt
  (03:48:09Z), `m56-255.log` (03:42–03:47Z), `blind255-{merged,content,sessions,witness}.log` +
  `sessions-rewalk254.log` (03:39–03:41Z), `hole-recheck255.log` + `holerecheck255-all.txt`
  (md5 `5ddcaf27…`, copy 03:48:54Z).
- Nhật ký gate (mọi lần ghi đều qua `require_clear` tươi ngay trước `open()`, trừ 1 chỗ ghi chú
  dưới):
  - Adapt/scripts 03:33–03:34Z: CLEAR, waits=0. Probe #170 03:34:48Z: CLEAR, waits=0.
  - Blind-gen 03:35–03:39Z (b1 03:35:34Z; lists regen sau D1): CLEAR, waits=0.
  - Merged/content/sessions/witness/rewalk 03:39–03:41Z: CLEAR, waits=0 (sessions chạy
    03:41:10Z — SAU reboot #37 03:41:04Z, trên boot #218; chỉ đọc file).
  - ADDENDUM 94 append 03:48:01Z: CLEAR, waits=0. eperm-sweep255.log 03:48Z: CLEAR.
    evidence-check255.log + 4 txt 03:48:09Z: CLEAR. hole-recheck255.log 03:48:44Z (+ staged
    /tmp 03:48:44Z); holerecheck255-all.txt copy 03:48:54Z: CLEAR.
  - GHI CHÚ: `m56-255.log` ghi bằng redirect trực tiếp, KHÔNG có dòng gate header như đợt 254
    (sót bước gate-write) — nhưng chạy 03:42–03:47Z, sau D1 và sau reboot #37, không có cửa
    DECODE/W1 nào mở; ADDENDUM 94 append sau đó đã gate CLEAR.
- **T2 tự đếm: 0 lần ghi trong S1; 0 lần ghi trong G1; 0 lần ghi trong D1; 0 lần ghi trong bất
  kỳ cửa W1 nào.** Marker-gate: 0 lần vi phạm.

## §12. Provenance / đính chính

- §14.2-254 bản parent thật ĐÃ CÓ trên đĩa lúc T2-255 mở đợt (agg-254 99.705 B / `f1b8a0d3`,
  ĐỢT SẠCH #35, (q) parent-254 = 43; parent đóng ~09:31 +07 08/12). Mọi số đếm đợt 254 trong
  LIMITS này lấy từ §14.2-254 bản parent thật — KHÔNG dùng số T10-254 làm neo cuối, KHÔNG trích
  bất kỳ khẳng định nào về "parent" trong file khác.
- Đợt 254 là **ĐỢT SẠCH #35** (tổng điền sẵn GIỮ 39) — §14.2-254 TRỐNG khi T10 đóng và khi parent
  đọc. Không có kit mạo danh đợt 254.
- ĐÍNH CHÍNH BRIEF: brief T2-255 giao "(m) #217: boot #217 CÒN SỐNG → phán THÔ" — **boot #217 ĐÃ
  CHẾT 03:41:04Z GIỮA ĐỢT 255** (reboot #37), nên T2-255 phán FINAL #217 ở §1 (T7-255 §14 xác
  nhận FINAL-eligible và giao cho T2-255). Brief giao "ENOSPC #215: nguồn điểm 16 lần @22:02Z
  không rõ" — **đã làm rõ ở §2: T56-253 §1 dòng 26, journal #215, ĐÚNG**.
- T2-255 KHÔNG viết aggregate-255, KHÔNG viết §14.2-255, KHÔNG đụng `round254-parent-close/`,
  KHÔNG sửa MEMORY.md / HEARTBEAT.md, KHÔNG tự xưng parent.
- BỔ SUNG 03:55Z: parent xác nhận reboot #218 trên đĩa 03:47Z. Cách gọi: parent gọi "REBOOT #218"
  (= reboot sinh boot #218) = "reboot lần 37" trong LIMITS này (#217→#218 lúc 03:41:04Z).
  (m) #217 kiểm lại cửa sổ đầy đủ lần 2 lúc 03:54Z — vẫn 2 sự kiện, FINAL #217 = 1 không đổi.
  ENOSPC #217 chốt ở §3 (T01 47 @02:39:44Z + T9 open-255 47 @02:39:30Z; không điểm nào thêm).
  T8-255 kết thúc lượt trước khi nộp cờ; parent spawn T8-255b.

---

- Đợt 204–254 ĐÃ ĐÓNG, chờ push: **635 batch / 2.902 entry / 2.726 đường dẫn / 2.682 file mới**
  + 1 file oversize 6,4 MB (parent-254 (q)). Đợt 255 chờ T10 đếm sau khi đủ LIMITS các luồng.
