# PHASE9_ROUND280_T56_LIMITS.md — T56 đợt 280: POSTBOOT / watcher / STALE / O8 / suites

Đợt 280 mở 23:35:51Z 11/12/2026 (06:35:51 +07 12/12); hạn cứng 02:35:51Z 12/12; FREEZE ~01:35:51Z.
Neo đợt 279 ĐÃ ĐÓNG (parent, KHÔNG SẠCH, chuỗi sạch dừng #52): r279 = 14/33/33/30;
204–279 = 972/3.698/3.441/3.394. Aggregate 279: 47.362 B / md5 `dbf31c97`. (q) parent-279 = 91.
Đã đọc aggregate 279 §14.2 (m)/(q) + LIMITS T56-279 trước khi làm.
Boot lúc mở #271: btime 1797032105 = 23:35:05Z 11/12 (reboot #90, 46s trước khi đợt mở);
boot_id `5621a351-a246-4e1f-8f0a-1a7bbb9f6239`; kernel 7.0.0-56-generic GIỮ — tự xác minh trực tiếp
(uptime -s + boot_id + btime); đánh số #271 khớp P3 `boot.num=271` mọi pass DECODE.
#269/#270 đã chết trước khi đợt mở. DECODE-280 (P3): marker 23:44:14Z, driver 23:47:14Z,
**GO 00:15:40Z** (5/5 OK att1, không reboot trong cửa). W1: KHÔNG MỞ tính tới lúc T56 chốt (~00:44Z).
KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, không binary trong batch.
Mọi lần ghi của T56 đều có gate-check `|| exit 1` thật sự ngay trước; suite stdout ra /tmp,
không ghi log vào cây khi marker lên (bootcheck chạy sau GO — xem §5.3/§7).
KHÔNG redirect stdout vào cây repo (bài học F-277).

## §1. TÓM TẮT
- **POSTBOOT: #270 = FAIL/STALL FINAL** (chết theo reboot #90 23:35:05Z, sống 7.208 s;
  dpkg 2 dòng từ startup 21:36:01Z tới poll cuối gen 37 22:30:31Z, cache 0, lists 3,
  gst_sys 0, selfcheck 22:09:47Z lib 0/6, STALL-OBSERVED 21:50:23Z; caveat trung thực:
  watcher gen 37 dừng ghi 22:30:31Z, 64m34s cuối đời #270 không có poll trực tiếp,
  không có bằng chứng PASS nào trên #270 — xem §2.1);
  **#271 (hiện tại) = PASS QUAN SÁT** — replay chạy ngay: dpkg 475 dòng lúc 23:37:40Z →
  **1.569/`d082b602`** 23:43:42Z, gst_sys 269, cache 180, lists 37; gen 38 REPLAY_DONE +
  poll0 **exit=0** 23:44:12–13Z (trước marker DECODE 23:44:14Z đúng 1s); selfcheck
  00:17:45Z lib **6/6**, gst-inspect CÓ (1.624), plugin dir 269, libgst* 79.
  #269 PASS FINAL + #268 KHÔNG PASS FINAL + #267 FAIL/STALL FINAL giữ nguyên.
- **Watcher: gen 37** dừng ghi 22:30:31Z trên #270 (không END, trước reboot #90 —
  nguyên nhân chưa xác minh), chết hẳn theo reboot #90; **gen 38** (pid 10500, spawn
  23:39:10Z trên #271, gate PASS 2/2, ps kiểm trước spawn không watcher nào chạy)
  REPLAY_DONE 23:44:12Z, đang chạy, poll `1569/d082b602` ổn định, END 02:35:51Z 12/12.
  Khoảng không-watcher (poll ghi được): 22:30:31Z → 23:39:10Z = **68m39s**
  (đuôi #270 + đầu #271).
- **O8 cross-check: 3/3 run 21/21 PASS — KHỚP T8.** T8 harness ALL DONE 00:34:03Z
  (webkit 84l10=0 85m4=0 86n2=-1; chromium 0/0/0); T8 O8 lock 00:34:18Z port 5560,
  3/3 21/21, nhả 00:38:09Z (hold 231 s). T56 (SAU T8, đúng thứ tự lane): gate PASS 2/2
  00:39:56Z, O8-GATE poll=1 **postboot=1 (poll-PASS (iii) poll0-5621a351), gst_so=269,
  gst_deb=269, inspect=1624, dpkg=1569**; WebKit attempt1 exit=0 00:41:19Z 21/21,
  attempt2 exit=0 00:42:32Z 21/21, Chromium exit=0 00:43:35Z 21/21; lock nhả sạch
  hold 219 s. Chuẩn FULL PASS/chuỗi O8 thuộc T8/parent phán, T56 không phán chuỗi.
  Bundle dist mới `index-DtJ4oPfW.js` 1.863.147 B / md5 `9f3ebdd6` (mtime 23:39Z);
  preview.tsx md5 `3bff56a0` (đổi từ `27b6205a` của 279), styles.css `6252a9a3` giữ nguyên.
- **STALE: 29 → 30** (lần 1: orphans 31 − 1 hold T8 đang chạy = 30 thật;
  lần 2 sau O8: ACQ 1.611/REL 1.581/orphans 30, 0 possible-running → **30 thật**;
  tăng do orphan t8-round279 21:25:47Z qua ngưỡng 1h, không orphan mới thật).
  Prune-147: **1 candidate, 1 xóa** (`cooldown-t8-round233`, mtime 05/12 02:24:24Z,
  python = find); queue 99 → 98; overdue (>168h) 36.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob 9/0 +
  waiter-glob 21/0/0 chạy trước marker; bootcheck-waiter chạy sau GO: lần đầu
  14/2/0 do kit EXPECT_BOOT cũ #270 — sửa kit, chạy lại **16/0/0**; xem §5.3).
- **Harness 5 pha: KHÔNG CHẠY LẠI** (T8 ALL DONE 00:34:03Z, xem §5.2).
- **DECODE-280: cửa P3 marker 23:44:14Z, driver 23:47:14Z, GO 00:15:40Z.**
  T56 không có file nào trong S1/D1a theo scan P3 (S1: 2 P3 + P1 caveat;
  D1a: 15 P3 + 2 T9 caveat; repo-1 0 file); watcher gen 38 log bị nuốt trong cửa
  (W1-SKIP-SUMMARY 5 + 56 dòng). **Ứng viên caveat/F của T56 đợt này: 0.**

## §2. POSTBOOT
### §2.1. Boot #270 — FAIL/STALL FINAL (chết theo reboot #90)
- btime 1797024897 = 21:34:57Z 11/12; boot_id `991811fd-7902-4bea-9a2d-07643f51ebdc`;
  sống 7.208 s (21:34:57Z → 23:35:05Z).
- Bằng chứng 279: dpkg.log đứng 2 dòng từ startup 21:36:01Z tới poll cuối gen 37
  22:30:31Z, cache 0, lists 3, gst_sys 0, selfcheck 22:09:47Z lib 0/6,
  STALL-OBSERVED 21:50:23Z (frozen 862 s). Replay không chạy trong phần đời có watcher.
- **Caveat:** gen 37 dừng ghi 22:30:31Z (không END, END dự kiến 23:35:51Z) nên đoạn
  22:30:31Z → 23:35:05Z (64m34s) không có poll trực tiếp; không có cờ/selfcheck/poll0
  PASS nào trên #270 trong bất kỳ thư mục lane nào đã kiểm. Verdict FAIL/STALL FINAL
  theo (q)-279 + bằng chứng trên.
- Verdict: `round280-t56/POSTBOOT_FINAL-991811fd-T56-280.txt` 717 B / `e023d352`.
### §2.2. Boot #271 (hiện tại) — PASS QUAN SÁT, chưa FINAL
- btime 1797032105 = 23:35:05Z 11/12; boot_id `5621a351-a246-4e1f-8f0a-1a7bbb9f6239`;
  kernel GIỮ. Startup dpkg 23:35:41Z; replay chạy ngay (apt pid quan sát 23:37Z,
  dpkg 475 dòng 23:37:40Z, cache 52, lists 37, gst_sys 32).
- Gen 38 spawn 23:39:10Z init_lines=621 cache=77 lists=37 gst_sys=32, apt đang chạy;
  dpkg tăng đều 621 → 1.097 (23:40:11Z, gst_sys 256) → 1.191 (gst_sys 269) →
  **1.569/`d082b602`** 23:43:42Z, cache 180, lists 37, apt rỗng.
  **REPLAY_DONE + postboot poll0 exit=0 23:44:12–13Z** (`t5-postboot-poll0-5621a351.log`:
  PASS libs, GST plugin hệ thống 269 = debroot 269, PASS apt 13 package,
  KẾT LUẬN ĐỦ ĐIỀU KIỆN WebKit) — 1s trước marker DECODE 23:44:14Z.
  Lưu ý lists=37 (vs 71 trên #269) — poll0 vẫn exit=0, ghi nhận không phán.
- Selfcheck 00:17:45Z (`smoke/selfcheck-postboot-280t56-boot5621a351.txt` 929 B /
  `f1a8e633`): lib **6/6**, gst-inspect CÓ (1.624 dòng), plugin dir 269, libgst* 79,
  dpkg 1.569, cache 180, lists 37, Balloon 3.958.576 kB.
- #271 còn sống — FINAL thuộc T56-281.
### §2.3. Boot cũ — giữ nguyên
- #269 PASS FINAL, #268 KHÔNG PASS FINAL (không đủ bằng chứng), #267 FAIL/STALL FINAL;
  #266/#265/#264 PASS FINAL + #263/#261 FAIL FINAL + #262/#260/#259/#258 PASS FINAL
  (parent (g)-279). Không phán lại.

## §3. WATCHER
- **Gen 37** (pid 8450, #270): poll cuối 22:30:31Z `2/f85643aa`, không END —
  dừng ghi 64m34s trước reboot #90, nguyên nhân chưa xác minh; chết hẳn theo #90.
- **Gen 38** (pid 10500, spawn 23:39:10Z trên #271, gate PASS 2/2, ps kiểm trước spawn
  không watcher nào chạy): START init_lines=621 cache=77 lists=37 gst_sys=32;
  REPLAY_DONE + poll0 exit=0 23:44:12–13Z; log bị nuốt trong cửa DECODE
  (W1-SKIP-SUMMARY 5 dòng 23:47:13Z + 56 dòng 00:15:52Z); poll ổn định
  `1569/d082b602`; END 02:35:51Z 12/12. Log `round280-t56/replay-watch-280.log`.
- Khoảng không-watcher (poll ghi được): 22:30:31Z → 23:39:10Z = **68m39s**.

## §4. KIT round280-t56
- Copy scripts từ round279-t56 (chỉ scripts, bỏ artifact chạy); re-baseline
  EXPECT_BOOT #271 (5621a351/1797032105) ở o8-driver + run-webkit/chromium
  (lần đầu sót 3 file run-* — bootcheck bắt được 14/2, đã sửa + chạy lại 16/0);
  giờ mở 23:35:51, FREEZE 01:35:51, hạn cứng 02:35:51 12/12. Gate-check/phase-gate/
  marker-gate/wait-gate/watcher W1_PATHS bổ sung round280 bên cạnh round279 + lịch sử;
  o8-driver glob POSTBOOT bổ sung round280-t56/t5 + round279-t56/t5 (hai danh sách
  đồng nhất, o8gate-glob 9/0 xác nhận); header replay-watch viết lại cho 280/gen 38.
  Bounds prune-147 cả hai dạng: OPEN 11/12 23:35:51, CLOSE 12/12 02:35:51,
  LO/HI 04/12 23:35:51 / 05/12 02:35:51 + find-strings khớp, assert qua.

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check — 3/3 run 21/21 PASS, khớp T8 (SAU T8)
- Bundle: `index-DtJ4oPfW.js` **1.863.147 B / md5 `9f3ebdd67c10a3b3dff20269aeecd1ca`**
  (mtime 23:39Z; thay CALLX-R9 của 279); preview.tsx `3bff56a0`, styles.css
  `6252a9a3` giữ. Driver chạy vite dev (source).
- Thứ tự: T8 harness ALL DONE 00:34:03Z → T8 O8 lock 00:34:18Z port 5560, 3/3 21/21,
  nhả 00:38:09Z (hold 231 s) → T56 gate PASS 2/2 00:39:56Z, lock t56-round280 port 5560.
- **Kết quả T56:** BOOT-CHECK-OK (#271); O8-GATE poll=1 postboot=1
  (poll-PASS (iii) `t5-postboot-poll0-5621a351.log`), gst_so=269, gst_deb=269,
  inspect=1624, dpkg=1569 — O8-GATE-PASS ngay poll đầu. WebKit attempt1 exit=0
  00:41:19Z **21/21**, attempt2 exit=0 00:42:32Z **21/21**, Chromium exit=0
  00:43:35Z **21/21**; lock nhả sạch hold 219 s (`o8-280t56.log` 21.181 B /
  `e404720d`). Khớp T8 3/3 21/21 — parent/T8 phán chuỗi.
### §5.2. Harness 5 pha — không chạy lại
- T8 ALL DONE 00:34:03Z: webkit 84l10=0 85m4=0 86n2=-1; chromium 84l10=0
  85m4=0 86n2=0.
### §5.3. Suites — 75/0/0 (bootcheck chạy sau GO, không ghi log vào cây khi marker lên)
- fail-loud **29/0/0** (23:39:39Z, trước marker); o8gate-glob **9/0** (23:39:54Z);
  waiter-glob **21/0/0** (boot test=5621a351, xong 23:44:03Z, trước marker 23:44:14Z);
  bootcheck-waiter **cố ý hoãn tới sau GO** (00:17:57Z) để không ghi log vào cây khi
  marker lên: lần đầu 14 PASS / 2 FAIL / 0 SKIP (W2/C2 BOOT-MISMATCH do kit
  run-webkit/chromium còn EXPECT_BOOT #270) → sửa kit → chạy lại **16/0/0**
  (00:20:39Z). Tổng cuối **75 PASS / 0 FAIL / 0 SKIP**.
  Stdout suites ra /tmp, copy về smoke/ sau gate CLEAR (bài học F-277 đã áp).

## §6. STALE / PRUNE-147
- Lần 1 (00:20:53Z): ACQ 1.605/REL 1.574/orphans 31, running holds 1
  (t8-round280 acquire 00:18:22Z port 5390, harness đang chạy) → **STALE thật 30**.
- Prune-147 (00:20:53Z): bounds OK (04/12 23:35:51 → 05/12 02:35:51); queue 99 → 98;
  candidates 1 (python = find: `cooldown-t8-round233`); overdue 36; DELETED 1.
- Lần 2 (00:43:53Z, sau O8, --stale-only): ACQ 1.611/REL 1.581/orphans 30,
  possible-running 0, newest orphan t8-round279 21:25:47Z port 5490,
  newest REL t56-round280 hold 219 s → **STALE 30 qua 280 (29 → 30 do orphan cũ
  qua ngưỡng 1h, không orphan mới thật)**.

## §7. DECODE-280 / W1 (đối chiếu P3 — số F do P3/T10/parent quyết)
- Cửa P3: marker 23:44:14Z, driver 23:47:14Z, GO **00:15:40Z** (5/5 OK att1,
  không reboot trong cửa; S1 [23:44:14Z, 23:46:07Z] theo marker,
  D1a [23:47:14Z, 00:15:40Z]).
- T56: mọi ghi đều trước marker 23:44:14Z hoặc sau GO 00:15:40Z; bootcheck suite
  hoãn sau GO nên không còn log suite ghi trong cửa như caveat 279; watcher gen 38
  log bị nuốt trong cửa (5 + 56 dòng, W1-SKIP-SUMMARY 23:47:13Z + 00:15:52Z).
  Scan P3 không liệt kê file T56 nào trong S1/D1a. **Ứng viên tự báo: không có.**
- W1 không mở tính tới lúc chốt; nếu W1 mở sau khi T56 nộp, mtime
  LIMITS/.done/paths đối chiếu marker attempt thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG)
- **#90: #270 → #271, 23:35:05Z 11/12** (46s trước đợt mở; #270 sống 7.208 s;
  boot_id 5621a351…; kernel giữ nguyên; giết watcher gen 37 đã dừng ghi từ 22:30:31Z).
  Nhịp: #89→#90 2h00m08s. Nguyên nhân chưa xác minh. Không reboot nào trong đợt
  tính tới lúc chốt (~00:44Z).

## §9. ĐỐI CHIẾU CHÉO (đã nộp LIMITS +.done lúc T56 chốt)
- **8/12 lane còn lại đã nộp** (P1/P3/T01/T1/T2/T5/T7/T8; còn P2/P4/T4/T9
  chưa thấy cờ lúc chốt). T8 harness/O8 khớp §5 từng số (ALL DONE 00:34:03Z,
  O8 3/3 21/21, hold 231 s); P3 DECODE/GO/boot.num=271 khớp §7/đầu file.
  Chi tiết từng lane thuộc T10 đối chiếu.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-991811fd (717 B/`e023d352`) trong `round280-t56/`,
  viết gate CLEAR.
- `replay-watch-280.log` gen 38 (REPLAY_DONE + poll0 exit=0 23:44:12–13Z);
  `t5-postboot-poll0-5621a351.log`; selfcheck-5621a351 929 B/`f1a8e633` lib 6/6.
- O8: `o8-280t56.log` 21.181 B/`e404720d`, gate poll=1 postboot=1/gst 269/
  inspect 1624/dpkg 1569, 3/3 21/21, lock hold 219 s; T8 O8 3/3 21/21 hold 231 s.
  Harness T8 ALL DONE 00:34:03Z (webkit 0/0/-1, chromium 0/0/0).
- STALE/prune: prune-candidates/deleted/time (queue 99 → 98, 1 xóa);
  stale280-check.txt + stale280-recheck.txt (30 thật).
- Suites: 29/21/9/16 = 75/0/0 (log trong `smoke/test-*-280t56.log`;
  bootcheck lần đầu 14/2 do kit, chạy lại 16/0).
- Bundle DtJ4oPfW 1.863.147 B/`9f3ebdd6`; preview.tsx `3bff56a0`; styles.css `6252a9a3`.

## §11. SỐ NỘP
- Nộp trước FREEZE ~01:35:51Z. POSTBOOT #270 FAIL/STALL FINAL (caveat watcher
  gen 37 dừng ghi 22:30:31Z); #271 PASS QUAN SÁT (dpkg 1.569, gst 269, lib 6/6,
  poll0 exit=0 — chưa FINAL).
- Watcher gen 37 dừng ghi trước reboot #90, gen 38 đang chạy trên #271;
  khoảng không-watcher 68m39s.
- O8 cross-check 3/3 run 21/21 PASS khớp T8; harness T8 webkit 0/0/-1 chromium 0/0/0.
- STALE 29 → 30; prune-147 1 xóa queue 99 → 98. Suites 75/0/0.
  DECODE GO 00:15:40Z; T56 0 ứng viên caveat/F. W1 không mở tính tới lúc chốt.
- 3 cờ: (1) `docs/PHASE9_ROUND280_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round280-t56.txt`.
