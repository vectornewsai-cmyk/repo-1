# PHASE9_ROUND281_T56_LIMITS.md — T56 đợt 281: POSTBOOT / watcher / STALE / O8 / suites

Đợt 281 mở 02:35:51Z 12/12/2026 (09:35:51 +07); hạn cứng 05:35:51Z; FREEZE ~04:35:51Z.
Neo đợt 280 ĐÃ ĐÓNG (parent, KHÔNG SẠCH, chuỗi sạch dừng #52): r280 = 14/33/33/30;
204–280 = 986/3.731/3.471/3.424. Aggregate 280: 47.391 B / md5 `b9d99d1a`. (q) parent-280 = 93.
Đã đọc aggregate 280 §14.2 (g)/(m)/(q) + LIMITS T56-280 trước khi làm.
Boot lúc mở #273: btime 1797042906 = 02:35:06Z 12/12 (reboot khả năng #92, 45 s trước
khi đợt mở); boot_id `af33f0dc-9e15-49fc-b835-2fa70720de9f`; kernel 7.0.0-56-generic GIỮ —
tự xác minh trực tiếp. #271/#272 đã chết trước khi đợt mở.
**REBOOT GIỮA CỬA DECODE:** boot mới #274 btime 1797045106 = 03:11:46Z,
boot_id `7b3f9312-19cc-42e9-8785-934d0c16a00c` (khả năng reboot #93, parent phán) —
giết watcher gen 39 + cắt driver DECODE; P3 resume pass d, GO 03:19:57Z.
DECODE-281 (P3): marker S1 02:44:34Z, driver 02:47:41Z, GO **03:19:57Z** (5/5 OK att1,
d resume sau reboot). W1: KHÔNG MỞ tính tới lúc T56 chốt (~03:48Z).
KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, không binary trong batch.
Mọi lần ghi của T56 đều có gate-check `|| exit 1` thật sự ngay trước; suite stdout ra /tmp,
không ghi log vào cây khi marker lên (bootcheck chạy sau GO — xem §5.3/§7).
KHÔNG redirect stdout vào cây repo (bài học F-277).

## §1. TÓM TẮT
- **POSTBOOT: #271 = PASS FINAL** (chết theo reboot #91 00:51:41Z, sống 4.596 s;
  dpkg 1.569/`d082b602`, gst 269, cache 180, lists 37, poll0 exit=0 23:44:12–13Z,
  selfcheck lib 6/6 — xem §2.1); **#272 = PASS FINAL** (chết 02:35:06Z, sống 6.205 s;
  không watcher T56 trên #272 nhưng T4 poll #96–#101: dpkg 2 → 1.569,
  postboot_exit=0 từ poll #101 00:57:00Z — §2.2); **#273 = PASS FINAL (caveat:
  không poll0 trực tiếp)** (chết giữa DECODE 03:11:46Z, sống 2.200 s; watcher gen 39
  poll cuối ghi được 02:44:19Z dpkg 1.569/`ea552286`, gst 269, cache 180, lists 37
  trước marker 02:44:34Z — §2.3); **#274 (hiện tại) = PASS QUAN SÁT** —
  dpkg 2/cache 180/lists 3/gst 0 lúc gen 40 spawn 03:20:31Z (apt-get update đang chạy),
  replay chạy từ ~03:21:32Z → **1.569/`a0fab2e8`** 03:33:14Z, gst 269, cache 180,
  lists 37; REPLAY_DONE + poll0 **exit=0** 03:33:45–47Z; selfcheck cuối 03:47:53Z
  lib **6/6**, plugin dir 269, libgst* 79, dpkg 1.569.
  #270 FAIL/STALL FINAL + #269 PASS FINAL + #268 KHÔNG PASS FINAL + #267 FAIL/STALL
  FINAL giữ nguyên.
- **Watcher: gen 38** dừng ghi 00:49:13Z trên #271 (không END, 2m28s trước reboot #91),
  chết hẳn theo #91; **gen 39** (pid 8669, spawn 02:38:17Z trên #273, gate PASS 2/2,
  ps kiểm trước spawn không watcher nào chạy) poll tới 02:44:19Z rồi log bị nuốt trong
  cửa DECODE, chết theo reboot giữa cửa 03:11:46Z; **gen 40** (pid 4742, spawn
  03:20:31Z trên #274 sau GO, gate PASS 2/2) REPLAY_DONE + poll0 exit=0 03:33:45–47Z,
  đang chạy, poll `1569/a0fab2e8` ổn định, END 05:35:51Z.
  Khoảng không-watcher (poll ghi được): gen 38 → gen 39: 00:49:13Z → 02:38:17Z =
  **1h49m04s** (đuôi #271 + toàn bộ #272 + đầu #273); gen 39 → gen 40:
  02:44:19Z → 03:20:31Z = **36m12s** (phần lớn là cửa DECODE nuốt log + reboot;
  chết → spawn lại = 03:11:46Z → 03:20:31Z = 8m45s, chờ GO).
- **O8 cross-check: 3/3 run 21/21 PASS — KHỚP T8.** T8 harness ALL DONE 03:38:28Z
  (webkit 84l10=0 85m4=0 86n2=-1; chromium 0/0/0); T8 O8 lock 03:39:58Z port 5560,
  3/3 21/21, nhả 03:43:32Z (hold 214 s). T56 (SAU T8, đúng thứ tự lane): gate PASS 2/2
  03:43:46Z, O8-GATE poll=1 **postboot=1 (poll-PASS (iii) poll0-7b3f9312), gst_so=269,
  gst_deb=269, inspect=1624, dpkg=1569**; WebKit attempt1 exit=0 03:45:32Z 21/21,
  attempt2 exit=0 03:46:36Z 21/21, Chromium exit=0 03:47:38Z 21/21; lock nhả sạch
  hold 231 s. Chuẩn FULL PASS/chuỗi O8 thuộc T8/parent phán, T56 không phán chuỗi.
  Bundle dist `index-DtJ4oPfW.js` 1.863.147 B / md5 `9f3ebdd6` GIỮ (mtime 02:39Z);
  preview.tsx md5 `e6ebd44b` (đổi từ `3bff56a0` của 280), styles.css `6252a9a3` giữ nguyên.
- **STALE: 30 → 31** (lần 1: ACQ 1.615/REL 1.584/orphans 31, 0 possible-running →
  **31 thật**; lần 2 sau O8: ACQ 1.622/REL 1.591/orphans 31, 0 possible-running →
  **31 thật**; tăng do orphan t4 00:49:30Z port 5187 — attempt bị reboot #91 giết —
  qua ngưỡng 1h, không orphan mới thật).
  Prune-148: **1 candidate, 1 xóa** (`cooldown-t8-round234`, mtime 05/12 04:35:50Z,
  python = find); queue 100 → 99; overdue (>168h) 36.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob 9/0 +
  waiter-glob 21/0/0 chạy trước marker; bootcheck-waiter chạy sau GO trên #274:
  **16/0/0**; xem §5.3).
- **Harness 5 pha: KHÔNG CHẠY LẠI** (T8 ALL DONE 03:38:28Z, xem §5.2).
- **DECODE-281: S1 marker 02:44:34Z, driver 02:47:41Z, reboot giữa cửa 03:11:46Z,
  resume 03:13:05Z, GO 03:19:57Z.** Scan P3: D1a 15 file (14 P3 + 1 caveat T9),
  G2 2 file P3, D1b 5 file P3, repo-1 0 file — **không file T56 nào trong cửa**;
  watcher gen 39 log bị nuốt trong cửa (log đứng 02:44:19Z → gen 40 START 03:20:31Z,
  không W1-SKIP-SUMMARY vì gen 39 chết theo reboot). **Ứng viên caveat/F của T56: 0.**

## §2. POSTBOOT
### §2.1. Boot #271 — PASS FINAL (chết theo reboot #91)
- btime 1797032105 = 23:35:05Z 11/12; boot_id `5621a351-a246-4e1f-8f0a-1a7bbb9f6239`;
  sống 4.596 s (23:35:05Z → 00:51:41Z).
- Bằng chứng 280: replay chạy ngay, dpkg 475 dòng 23:37:40Z → **1.569/`d082b602`**
  23:43:42Z, gst_sys 269, cache 180, lists 37; gen 38 REPLAY_DONE + poll0 exit=0
  23:44:12–13Z; selfcheck 00:17:45Z lib 6/6, gst-inspect 1.624, plugin dir 269.
  Gen 38 dừng ghi 00:49:13Z (không END, 2m28s trước reboot) poll cuối `1569/d082b602`
  ổn định; T4 poll #95 00:49:30Z postboot_exit=0, dpkg 1.569.
- Verdict: `round281-t56/POSTBOOT_FINAL-5621a351-T56-281.txt` 750 B / `4d29343f`.
### §2.2. Boot #272 — PASS FINAL (chết 02:35:06Z)
- btime 1797036701 = 00:51:41Z 12/12; boot_id `75f3a05a-3cde-419f-9dab-52b74b9ce455`;
  sống 6.205 s (00:51:41Z → 02:35:06Z).
- Không watcher T56 trên #272 (gen 38 chết theo #91, T56-280 đã nộp trước reboot;
  grep poll boot=75f3a05a trong replay-watch-280 = 0, khớp T5-281). Bằng chứng trực
  tiếp từ T4 `poll-t4.log` poll #96–#103: dpkg_lines 2 (00:53:12Z) → 340 → 880 →
  1.397 → **1.569** (00:56:14Z); postboot_exit=1 poll #96–#100, **=0 từ poll #101
  00:57:00Z**, gate0 T4-check-only đạt và giữ qua 3 attempt (poll #102/#103
  postboot_exit=0, dpkg 1.569); `dpkg-lines-before-attempt1-75f3a05a.txt` = 1.569.
  Replay chạy trọn trong ~5 phút — khác mẫu stall #270.
- Verdict: `round281-t56/POSTBOOT_FINAL-75f3a05a-T56-281.txt` 626 B / `fd5a34e1`.
### §2.3. Boot #273 — PASS FINAL, caveat không poll0 trực tiếp (chết giữa DECODE)
- btime 1797042906 = 02:35:06Z; boot_id `af33f0dc-9e15-49fc-b835-2fa70720de9f`;
  sống 2.200 s (02:35:06Z → 03:11:46Z).
- Gen 39 spawn 02:38:17Z init_lines=508 cache=54 lists=37 gst_sys=32, apt đang chạy;
  dpkg tăng đều 508 → 720 (02:39:47Z) → 1.191/gst 269 (02:40:48Z) → **1.569/`ea552286`**
  02:44:19Z, gst_sys 269, cache 180, lists 37 (apt còn chạy ở poll cuối ghi được).
  Marker DECODE 02:44:34Z nuốt log watcher sau đó; bootcheck suite cố ý hoãn sau GO
  nên không có poll0/selfcheck trên #273 (GO chỉ đến 03:19:57Z trên #274).
  Replay đạt đủ 1.569 dòng + gst 269 + cache 180 trước marker — PASS FINAL với
  caveat trên (parent quyết nếu muốn hạ xuống KHÔNG PASS vì thiếu poll0).
- Verdict: `round281-t56/POSTBOOT_FINAL-af33f0dc-T56-281.txt` 743 B / `1185febd`.
### §2.4. Boot #274 (hiện tại) — PASS QUAN SÁT, chưa FINAL
- btime 1797045106 = 03:11:46Z; boot_id `7b3f9312-19cc-42e9-8785-934d0c16a00c`;
  kernel GIỮ. Startup dpkg 03:12:34Z (2 dòng); lúc gen 40 spawn 03:20:31Z:
  dpkg 2, cache 180, lists 3, gst_sys 0, apt-get update (pid 822) đang chạy —
  dấu hiệu stall ban đầu giống #270 nhưng replay bắt đầu ~03:21:32Z
  (dpkg 12, lists 37) và chạy chậm hơn thường lệ: 133 (03:22:02Z) → 552
  (03:26:38Z) → 1.191/gst 269 (03:29:10Z) → **1.569/`a0fab2e8`** 03:33:14Z,
  cache 180, lists 37, apt rỗng 03:33:45Z.
  **REPLAY_DONE + postboot poll0 exit=0 03:33:45–47Z**
  (`t5-postboot-poll0-7b3f9312.log`: PASS libs, GST plugin hệ thống 269 = debroot 269,
  PASS apt 13 package, KẾT LUẬN ĐỦ ĐIỀU KIỆN WebKit).
- Selfcheck đầu 03:22:09Z (trước replay xong): lib 0/6, gst-inspect VẮNG, dpkg 133 —
  ghi nhận trung thực trạng thái giữa replay. Selfcheck cuối 03:47:53Z
  (`smoke/selfcheck-postboot-281t56-boot7b3f9312.txt` 929 B / `983d759a`):
  lib **6/6**, gst-inspect CÓ, plugin dir 269, libgst* 79, dpkg 1.569,
  Balloon 4.319.100 kB.
- #274 còn sống — FINAL thuộc T56-282.
### §2.5. Boot cũ — giữ nguyên
- #270 FAIL/STALL FINAL, #269 PASS FINAL, #268 KHÔNG PASS FINAL (không đủ bằng
  chứng), #267 FAIL/STALL FINAL; #266/#265/#264 PASS FINAL + #263/#261 FAIL FINAL +
  #262/#260/#259/#258 PASS FINAL (parent (g)-280). Không phán lại.

## §3. WATCHER
- **Gen 38** (pid 10500, #271): poll cuối 00:49:13Z `1569/d082b602`, không END —
  dừng ghi 2m28s trước reboot #91, nguyên nhân chưa xác minh; chết hẳn theo #91.
- **Gen 39** (pid 8669, spawn 02:38:17Z trên #273, gate PASS 2/2, ps kiểm trước spawn
  không watcher nào chạy): START init_lines=508 cache=54 lists=37 gst_sys=32;
  poll cuối ghi được 02:44:19Z `1569/ea552286`; log bị nuốt trong cửa DECODE từ
  marker 02:44:34Z; chết theo reboot giữa cửa 03:11:46Z, không END/W1-SKIP-SUMMARY.
- **Gen 40** (pid 4742, spawn 03:20:31Z trên #274 sau GO 03:19:57Z, gate PASS 2/2):
  START init_lines=2 cache=180 lists=3 gst_sys=0; REPLAY_DONE + poll0 exit=0
  03:33:45–47Z; poll ổn định `1569/a0fab2e8`; END 05:35:51Z. Log
  `round281-t56/replay-watch-281.log` (chung gen 39 + gen 40).
- Khoảng không-watcher (poll ghi được): 00:49:13Z → 02:38:17Z = **1h49m04s**;
  02:44:19Z → 03:20:31Z = **36m12s**.

## §4. KIT round281-t56
- Copy scripts từ round280-t56 (chỉ scripts, bỏ artifact chạy); re-baseline
  EXPECT_BOOT #273 (af33f0dc/1797042906) ở o8-driver + run-webkit/chromium
  (cả 3 dạng), rồi re-baseline lại #274 (7b3f9312/1797045106) sau reboot giữa DECODE
  + GO (gate PASS 2/2 trước khi sửa); giờ mở 02:35:51, FREEZE 04:35:51, hạn cứng
  05:35:51. Gate-check/phase-gate/marker-gate/wait-gate/watcher W1_PATHS bổ sung
  round281 bên cạnh round280 + lịch sử; o8-driver glob POSTBOOT bổ sung
  round281-t56/t5 + round280-t56/t5 (hai danh sách đồng nhất, o8gate-glob 9/0 xác
  nhận); header replay-watch viết lại cho 281/gen 39.
  Bounds prune-148 cả hai dạng: OPEN 12/12 02:35:51, CLOSE 12/12 05:35:51,
  LO/HI 05/12 02:35:51 / 05/12 05:35:51 + find-strings khớp, assert qua
  (sửa find-string LO còn sót ngày 04/12 từ kit 280 trước khi chạy; nhãn prune
  trong script sửa 146 → 148 — kit 280 ghi nhãn 146 trong khi LIMITS 280 là
  prune-147).

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check — 3/3 run 21/21 PASS, khớp T8 (SAU T8)
- Bundle: `index-DtJ4oPfW.js` **1.863.147 B / md5 `9f3ebdd67c10a3b3dff20269aeecd1ca`**
  GIỮ (mtime 02:39Z); preview.tsx `e6ebd44b`, styles.css `6252a9a3` giữ.
  Driver chạy vite dev (source).
- Thứ tự: T8 harness ALL DONE 03:38:28Z → T8 O8 lock 03:39:58Z port 5560, 3/3 21/21,
  nhả 03:43:32Z (hold 214 s) → T56 gate PASS 2/2 03:43:46Z, lock t56-round281 port 5560.
- **Kết quả T56:** BOOT-CHECK-OK (#274); O8-GATE poll=1 postboot=1
  (poll-PASS (iii) `t5-postboot-poll0-7b3f9312.log`), gst_so=269, gst_deb=269,
  inspect=1624, dpkg=1569 — O8-GATE-PASS ngay poll đầu. WebKit attempt1 exit=0
  03:45:32Z **21/21**, attempt2 exit=0 03:46:36Z **21/21**, Chromium exit=0
  03:47:38Z **21/21**; lock nhả sạch hold 231 s (`o8-281t56.log` / `68661b19`).
  Khớp T8 3/3 21/21 — parent/T8 phán chuỗi.
### §5.2. Harness 5 pha — không chạy lại
- T8 ALL DONE 03:38:28Z: webkit 84l10=0 85m4=0 86n2=-1; chromium 84l10=0
  85m4=0 86n2=0.
### §5.3. Suites — 75/0/0 (bootcheck chạy sau GO, không ghi log vào cây khi marker lên)
- fail-loud **29/0/0** (xong 02:38:51Z, trước marker); o8gate-glob **9/0**
  (02:39:03Z); waiter-glob **21/0/0** (boot test=af33f0dc, xong 02:43:10Z, trước
  marker 02:44:34Z); bootcheck-waiter **cố ý hoãn tới sau GO** — GO đến 03:19:57Z
  trên #274 sau reboot giữa cửa, kit đã re-baseline EXPECT_BOOT #274, chạy
  **16/0/0** (xong 03:22:04Z). Tổng **75 PASS / 0 FAIL / 0 SKIP**.
  Stdout suites ra /tmp, copy về smoke/ sau gate CLEAR (bài học F-277 đã áp;
  /tmp bị xóa theo reboot nên stdout 3 suite đầu chỉ còn bản copy trong smoke/).

## §6. STALE / PRUNE-148
- Lần 1 (02:43:27Z, trước marker): ACQ 1.615/REL 1.584/orphans 31,
  possible-running 0, newest orphan t4 00:49:30Z port 5187 → **STALE thật 31**.
- Prune-148 (02:43:27Z): bounds OK (05/12 02:35:51 → 05/12 05:35:51); queue 100 → 99;
  candidates 1 (python = find: `cooldown-t8-round234` mtime 05/12 04:35:50Z);
  overdue 36; DELETED 1.
- Lần 2 (03:47:47Z, sau O8, --stale-only): ACQ 1.622/REL 1.591/orphans 31,
  possible-running 0, newest orphan t4 00:49:30Z port 5187,
  newest REL t56-round281 hold 231 s → **STALE 31 qua 281 (30 → 31 do orphan cũ
  qua ngưỡng 1h, không orphan mới thật)**.

## §7. DECODE-281 / W1 (đối chiếu P3 — số F do P3/T10/parent quyết)
- Cửa P3: S1 [02:44:34Z, 02:46:36Z], G1 [02:46:36Z, 02:47:41Z],
  D1a [02:47:41Z, 03:12:05Z] (reboot 03:11:46Z cắt driver),
  G2 [03:12:05Z, 03:13:05Z] (marker stale trên đĩa), D1b [03:13:05Z, 03:19:57Z],
  GO **03:19:57Z** (5/5 OK att1, d resume sau reboot).
- T56: mọi ghi đều trước marker 02:44:34Z hoặc sau GO 03:19:57Z; bootcheck suite
  hoãn sau GO nên không còn log suite ghi trong cửa; watcher gen 39 log bị nuốt
  trong cửa và chết theo reboot (không W1-SKIP-SUMMARY). Scan P3 không liệt kê
  file T56 nào trong S1/D1a/G2/D1b (D1a: 14 P3 + 1 caveat T9; repo-1 0 file).
  **Ứng viên tự báo: không có.**
- W1 không mở tính tới lúc chốt; nếu W1 mở sau khi T56 nộp, mtime
  LIMITS/.done/paths đối chiếu marker attempt thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG)
- **#92 (khả năng): #272 → #273, 02:35:06Z 12/12** (45 s trước đợt mở; #272 sống
  6.205 s; boot_id af33f0dc…; kernel giữ nguyên). Nhịp: #91→#92 1h43m25s.
- **#93 (khả năng): #273 → #274, 03:11:46Z 12/12, GIỮA cửa DECODE** (#273 sống
  2.200 s; boot_id 7b3f9312…; giết watcher gen 39 + cắt driver DECODE lúc chờ
  pass d; P3 resume 03:13:05Z, GO 03:19:57Z). Nhịp: #92→#93 36m40s.
  Nguyên nhân chưa xác minh. Không reboot nào khác tính tới lúc chốt (~03:48Z).

## §9. ĐỐI CHIẾU CHÉO (đã nộp LIMITS +.done lúc T56 chốt)
- **8/12 lane còn lại đã nộp** (P1/P3/T01/T1/T2/T5/T7/T8; còn P2/P4/T4/T9
  chưa thấy cờ lúc chốt). T8 harness/O8 khớp §5 từng số (ALL DONE 03:38:28Z,
  O8 3/3 21/21, hold 214 s); P3 DECODE/GO/boot.num=273→274 khớp §7/đầu file;
  T2/T01/T5 đánh số #273/#274 + reboot #92/#93 khớp §8; T5-281 ghi không bằng
  chứng dpkg trực tiếp trên #272 — T56 bổ sung bằng chứng T4 poll #96–#101 (§2.2).
  Chi tiết từng lane thuộc T10 đối chiếu.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-5621a351 (750 B/`4d29343f`) + POSTBOOT_FINAL-75f3a05a
  (626 B/`fd5a34e1`) + POSTBOOT_FINAL-af33f0dc (743 B/`1185febd`) trong
  `round281-t56/`, viết gate CLEAR.
- `replay-watch-281.log` gen 39 (poll cuối 02:44:19Z `1569/ea552286`) + gen 40
  (REPLAY_DONE + poll0 exit=0 03:33:45–47Z); `t5-postboot-poll0-7b3f9312.log`;
  selfcheck-7b3f9312 929 B/`983d759a` lib 6/6.
- O8: `o8-281t56.log` / `68661b19`, gate poll=1 postboot=1/gst 269/
  inspect 1624/dpkg 1569, 3/3 21/21, lock hold 231 s; T8 O8 3/3 21/21 hold 214 s.
  Harness T8 ALL DONE 03:38:28Z (webkit 0/0/-1, chromium 0/0/0).
- STALE/prune: prune-candidates/deleted/time (queue 100 → 99, 1 xóa);
  stale281-check.txt + stale281-recheck.txt (31 thật).
- Suites: 29/21/9/16 = 75/0/0 (log trong `smoke/test-*-281t56*.log`).
- Bundle DtJ4oPfW 1.863.147 B/`9f3ebdd6`; preview.tsx `e6ebd44b`; styles.css `6252a9a3`.

## §11. SỐ NỘP
- Nộp trước FREEZE ~04:35:51Z. POSTBOOT #271 PASS FINAL; #272 PASS FINAL
  (bằng chứng T4 poll); #273 PASS FINAL caveat không poll0; #274 PASS QUAN SÁT
  (dpkg 1.569, gst 269, lib 6/6, poll0 exit=0 — chưa FINAL).
- Watcher gen 38 dừng ghi trước reboot #91; gen 39 chết theo reboot giữa DECODE;
  gen 40 đang chạy trên #274; khoảng không-watcher 1h49m04s + 36m12s.
- O8 cross-check 3/3 run 21/21 PASS khớp T8; harness T8 webkit 0/0/-1 chromium 0/0/0.
- STALE 30 → 31; prune-148 1 xóa queue 100 → 99. Suites 75/0/0.
  DECODE GO 03:19:57Z; T56 0 ứng viên caveat/F. W1 không mở tính tới lúc chốt.
- 3 cờ: (1) `docs/PHASE9_ROUND281_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round281-t56.txt`.
