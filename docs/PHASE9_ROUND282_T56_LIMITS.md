# PHASE9_ROUND282_T56_LIMITS.md — T56 đợt 282: POSTBOOT / watcher / STALE / O8 / suites

Đợt 282 mở 05:35:51Z 12/12/2026 (12:35:51 +07); hạn cứng 08:35:51Z; FREEZE ~07:35:51Z.
Neo đợt 281: aggregate §14.1 (35.454 B / mtime 04:12:44Z, §14.2 còn TRỐNG khi T56 đọc),
(q) T10-281 = 94, parent-281 đề xuất 95. Đã đọc §14.1 + (q) + LIMITS T56-281 trước khi làm.
Boot lúc mở khả năng #275: btime 1797053443 = 05:30:43Z (reboot khả năng #94, 308 s trước
đợt mở), boot_id `7b13ed33-1a54-44d1-8d40-53171bbbfcc9`, kernel 7.0.0-56-generic GIỮ —
tự xác minh trực tiếp; #273/#274 đã chết. Đánh số khớp T2-282/T5-282, parent phán FINAL.
**REBOOT GIỮA O8 CROSS-CHECK:** boot mới khả năng #276 btime 1797058942 = 07:02:22Z,
boot_id `a2b16c9f-2e48-4875-851f-0de3c0677af5` (reboot khả năng #95) — giết O8 driver T56
(attempt1 đang chạy) + watcher gen 41; gen 42 spawn lại 07:04:06Z trên boot mới.
DECODE-282 (P3): marker S1 05:42:32Z, driver 05:45:45Z, GO **06:22:33Z** (5/5 OK att1:
long/normal-a/b/c/d). W1: KHÔNG MỞ tính tới lúc T56 chốt (~07:05Z).
KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, không binary trong batch.
Mọi lần ghi của T56 đều có gate-check `|| exit 1` thật sự ngay trước; suite stdout ra /tmp,
không ghi log vào cây khi marker lên (bootcheck hoãn sau GO — xem §5.3/§7).
KHÔNG redirect stdout vào cây repo (bài học F-277).

## §1. TÓM TẮT
- **POSTBOOT: #274 = PASS FINAL** (chết 05:30:43Z, sống 8.337 s; gen 40 REPLAY_DONE +
  poll0 exit=0 03:33:45–47Z, dpkg 1.569/`a0fab2e8`, gst 269, selfcheck lib 6/6; poll cuối
  04:26:28Z, đuôi mù 3.855 s do lan/watcher dừng 04:26Z giữa đời boot — §2.1);
  **#275 = KHÔNG PASS FINAL** (chết 07:02:22Z, sống 5.499 s; gen 41 REPLAY_DONE 06:59:34Z
  dpkg **1.751**/gst_sys **110**/cache 178/lists 37, apt rỗng, nhưng **poll0 exit=1:
  FAIL apt thiếu gstreamer1.0-plugins-bad + gstreamer1.0-plugins-ugly**, GST hệ thống
  110 vs debroot 269 — replay kết thúc mà thiếu 2 gói, không phải stall — §2.2);
  **#276 (hiện tại) = CHƯA PASS QUAN SÁT** (gen 42 spawn 07:04:06Z init dpkg 2/cache 0/
  lists 3/gst 0; selfcheck 07:04Z lib 6/6, gst-inspect VẮNG, plugin dir 0, dpkg 2).
  #273 PASS FINAL (caveat không poll0) + #272/#271 PASS FINAL + #270 FAIL/STALL FINAL +
  #269 PASS FINAL + #268 KHÔNG PASS FINAL + #267 FAIL/STALL FINAL giữ nguyên.
- **Watcher: gen 40** dừng ghi 04:26:28Z trên #274 (không END, cùng lan dừng — lần thứ tư
  lan dừng giữa đời boot còn sống theo T5-282), chết hẳn theo reboot #94;
  **gen 41** (pid 7644, spawn 05:38:00Z trên #275, gate PASS 2/2, ps kiểm trước spawn
  không watcher nào chạy) poll tới 05:42:02Z rồi log bị nuốt trong cửa DECODE
  (SKIP 80 dòng), resume 06:22:43Z dpkg 663, REPLAY_DONE + poll0 exit=1 06:59:34Z,
  poll cuối 07:03:05Z (log) `1751/48c68f87`, chết theo reboot giữa O8 07:02:22Z;
  **gen 42** (pid 3322, spawn 07:04:06Z trên #276, gate PASS 2/2) đang chạy, END 08:35:51Z.
  Khoảng không-watcher (poll ghi được): gen 40 → gen 41: 04:26:28Z → 05:38:00Z =
  **1h11m32s** (đuôi #274 + đầu #275); gen 41 → gen 42: 07:03:05Z → 07:04:06Z = **61 s**
  (reboot cắt, spawn lại ngay sau khi phát hiện).
- **O8 cross-check: KHÔNG HOÀN TẤT — reboot cắt giữa attempt1.** T8 harness ALL DONE
  06:41:27Z (webkit 84l10=0 85m4=0 86n2=-1; chromium 0/0/0); T8 O8 KHÔNG FULL
  (att1 exit=124 timeout, att2 21/21, chromium 21/21, lock hold 645 s — T8-282 đã nộp).
  T56 (SAU T8, đúng thứ tự lane): gate PASS 2/2 06:53:47Z, O8-GATE poll=1
  **postboot=1 (harness-6/6-on-boot, summary T8), gst_so=269, gst_deb=269, inspect=0,
  dpkg=1631**; WebKit attempt1 start 06:53:49Z: S0/S1/S2-import PASS, **S2 thêm clip W
  FAIL 07:01:59Z** (`page.setInputFiles: Target page, context or browser has been
  closed` — reboot 07:02:22Z giết browser/driver; JSON attempt1 1.862 B giữ riêng).
  Attempt2 + Chromium KHÔNG chạy được trước FREEZE trên boot mới (postboot #276 chưa đủ,
  kit EXPECT_BOOT #275). Chuẩn FULL PASS/chuỗi O8 thuộc T8/parent phán, T56 không phán chuỗi.
  Bundle dist `index-DXaPSjKo.js` 1.863.178 B / md5 `d756f41b` (mtime 05:40Z, đổi từ
  DtJ4oPfW của 281); preview.tsx md5 `e6ebd44b` GIỮ, styles.css `6252a9a3` GIỮ.
- **STALE: 31 GIỮ** (lần 1 sau GO: ACQ 1.625/REL 1.594/orphans 31, 0 possible-running →
  **31 thật**; lần 2 sau reboot: ACQ 1.632/REL 1.600/orphans 32, 1 possible-running =
  chính lock O8 T56 `t56-round282` 06:53:48Z port 5560 bị reboot giết chưa REL (<1h) →
  **STALE thật vẫn 31**).
  Prune-149: **1 candidate, 1 xóa** (`cooldown-t8-round235`, mtime 05/12 08:33:01Z,
  python = find); queue 101 → 100; overdue (>168h) 36.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob 9/0 +
  waiter-glob 21/0/0 chạy trước marker; bootcheck-waiter bị gate chặn 05:42:40Z khi
  marker lên, chạy sau GO trên #275: **16/0/0**; xem §5.3).
- **Harness 5 pha: KHÔNG CHẠY LẠI** (T8 ALL DONE 06:41:27Z, xem §5.2).
- **DECODE-282: S1 marker 05:42:32Z, driver 05:45:45Z, GO 06:22:33Z (5/5 OK att1).**
  T56: mọi ghi trước marker hoặc sau GO; bootcheck hoãn sau GO; watcher gen 41 log bị
  nuốt trong cửa (SKIP 80 dòng, summary 06:22:44Z). **Ứng viên caveat/F của T56: 0**
  (số F do P3/T10/parent quyết).

## §2. POSTBOOT
### §2.1. Boot #274 — PASS FINAL (chết 05:30:43Z)
- btime 1797045106 = 03:11:46Z; boot_id `7b3f9312-19cc-42e9-8785-934d0c16a00c`;
  sống 8.337 s (03:11:46Z → 05:30:43Z).
- Bằng chứng 281: gen 40 REPLAY_DONE 03:33:45Z dpkg 1.569/`a0fab2e8`, gst 269,
  cache 180, lists 37; poll0 exit=0 03:33:45–47Z; selfcheck 03:47:53Z lib 6/6,
  plugin dir 269, dpkg 1.569. Poll cuối ghi được 04:26:28Z `1569/a0fab2e8` ổn định,
  không END — watcher dừng cùng lan 04:26Z, đuôi mù 3.855 s tới giờ chết (khớp T5-282
  Replay #274 FULL FINAL-trên-quan-sát, 110 poll/85 poll FULL).
- Verdict: `round282-t56/POSTBOOT_FINAL-7b3f9312-T56-282.txt` 693 B / `ce767d6a`.
### §2.2. Boot #275 — KHÔNG PASS FINAL (chết 07:02:22Z)
- btime 1797053443 = 05:30:43Z; boot_id `7b13ed33-1a54-44d1-8d40-53171bbbfcc9`;
  sống 5.499 s (05:30:43Z → 07:02:22Z); kernel GIỮ.
- Gen 41 spawn 05:38:00Z init dpkg 2/cache 0/lists 3/gst_sys 0, apt-get update đang
  chạy (pid 829) — cache 0 khác #274 (180), replay phải tải lại. Poll cuối trước marker
  05:42:02Z dpkg 2; trong cửa DECODE replay chạy (dpkg 133 lúc 05:51Z, 663 lúc GO
  06:22:43Z gst_sys 4 cache 95, 933 lúc 06:40Z, 1.225 lúc 06:44Z, 1.528 lúc 06:48Z —
  vượt mốc 1.569 của các boot trước). **REPLAY_DONE 06:59:34Z: dpkg 1.751, gst_sys 110,
  cache 178, lists 37, apt rỗng; postboot poll0 exit=1** (`t5-postboot-poll0-7b13ed33.log`:
  PASS libs, GST hệ thống 110/debroot 269, PASS isomp4+libav, **FAIL apt: chưa cài
  gstreamer1.0-plugins-bad + gstreamer1.0-plugins-ugly**, KẾT LUẬN CHƯA ĐỦ).
  Selfcheck giữa replay 06:24:29Z: lib 6/6, gst-inspect VẮNG, plugin dir 4, dpkg 663.
  Poll cuối 07:03:05Z (log) `1751/48c68f87` ổn định, apt rỗng; reboot 07:02:22Z cắt
  watcher, không END.
- Verdict: **KHÔNG PASS FINAL** — replay kết thúc (apt rỗng, dpkg ổn định) mà thiếu
  2 gói GST bad/ugly; khác mẫu stall #270 (dpkg đứng thấp) và khác PASS #274.
  `round282-t56/POSTBOOT_FINAL-7b13ed33-T56-282.txt` 748 B / `5b5fe8d0`. Parent quyết
  nếu muốn phân loại riêng (vd FAIL/THIẾU-GÓI) thay vì KHÔNG PASS.
### §2.3. Boot #276 (hiện tại) — CHƯA PASS QUAN SÁT
- btime 1797058942 = 07:02:22Z; boot_id `a2b16c9f-2e48-4875-851f-0de3c0677af5`;
  kernel GIỮ. Gen 42 spawn 07:04:06Z init dpkg 2/cache 0/lists 3/gst_sys 0.
  Selfcheck 07:04Z: lib 6/6, gst-inspect VẮNG, plugin dir 0, dpkg 2, Balloon 5.190.892 kB.
  #276 còn sống — FINAL thuộc T56-283.
### §2.4. Boot cũ — giữ nguyên
- #273 PASS FINAL (caveat không poll0), #272/#271 PASS FINAL, #270 FAIL/STALL FINAL,
  #269 PASS FINAL, #268 KHÔNG PASS FINAL, #267 FAIL/STALL FINAL; #266/#265/#264 PASS
  FINAL + #263/#261 FAIL FINAL + #262/#260/#259/#258 PASS FINAL (parent (g)-280).
  Không phán lại.

## §3. WATCHER
- **Gen 40** (pid 4742, #274): poll cuối 04:26:28Z `1569/a0fab2e8`, không END — dừng
  cùng lan 04:26Z giữa đời boot (T5-282: lần thứ tư lan dừng giữa đời boot còn sống),
  chết hẳn theo reboot #94 05:30:43Z.
- **Gen 41** (pid 7644, spawn 05:38:00Z trên #275, gate PASS 2/2, ps kiểm trước spawn
  không watcher nào chạy): START init_lines=2 cache=0 lists=3 gst_sys=0; poll cuối
  trước marker 05:42:02Z; log bị nuốt trong cửa DECODE, resume 06:22:43Z dpkg 663 +
  W1-SKIP-SUMMARY 80 dòng 06:22:44Z; REPLAY_DONE + poll0 exit=1 06:59:34Z; poll cuối
  07:03:05Z (log) `1751/48c68f87`; chết theo reboot giữa O8 07:02:22Z, không END.
- **Gen 42** (pid 3322, spawn 07:04:06Z trên #276, gate PASS 2/2): START init_lines=2
  cache=0 lists=3 gst_sys=0; đang chạy; END 08:35:51Z. Log `round282-t56/replay-watch-282.log`
  (chung gen 41 + gen 42).
- Khoảng không-watcher (poll ghi được): 04:26:28Z → 05:38:00Z = **1h11m32s**;
  07:03:05Z → 07:04:06Z = **61 s**.

## §4. KIT round282-t56
- Copy scripts từ round281-t56 (chỉ scripts, bỏ artifact chạy); re-baseline
  EXPECT_BOOT #275 (7b13ed33/1797053443) ở o8-driver + run-webkit/chromium/5pha
  (cả 4 dạng); giờ mở 05:35:51, FREEZE 07:35:51, hạn cứng 08:35:51. Gate-check/
  phase-gate/marker-gate/wait-gate/watcher W1_PATHS bổ sung round282 + round281 bên
  cạnh round280 + lịch sử; o8-driver glob POSTBOOT bổ sung round282-t56/t5 +
  round281-t56/t5 (hai danh sách đồng nhất, o8gate-glob 9/0 xác nhận); header
  replay-watch viết lại cho 282/gen 41; waiter deadline 08:35, T4 .done = round281-t4.
  Bounds prune-149 cả hai dạng: OPEN 12/12 05:35:51, CLOSE 12/12 08:35:51,
  LO/HI 05/12 05:35:51 / 05/12 08:35:51 + find-strings khớp, assert qua.
  bash -n + py_compile OK. Kit dựng xong 05:37Z, trước marker 05:42:32Z.

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check — KHÔNG HOÀN TẤT (reboot cắt attempt1, SAU T8)
- Bundle: `index-DXaPSjKo.js` **1.863.178 B / md5 `d756f41b60a599b2ae99c1e1791aceb3`**
  (mtime 05:40Z, đổi từ DtJ4oPfW 281); preview.tsx `e6ebd44b` GIỮ, styles.css
  `6252a9a3` GIỮ. Driver chạy vite dev (source).
- Thứ tự: T8 harness ALL DONE 06:41:27Z → T8 O8 lock 06:41:52Z port 5560
  (att1 exit=124, att2 21/21, chromium 21/21), nhả 06:52:37Z (hold 645 s) →
  T56 gate PASS 2/2 06:53:47Z, lock t56-round282 port 5560.
- **Kết quả T56:** BOOT-CHECK-OK (#275); O8-GATE poll=1 postboot=1
  (harness-6/6-on-boot, summary T8), gst_so=269, gst_deb=269, inspect=0, dpkg=1631 —
  O8-GATE-PASS ngay poll đầu 06:53:49Z. WebKit attempt1 start 06:53:49Z: S0 PASS
  06:54:09Z, S1 PASS 06:54:12Z, S2-import PASS 06:54:14Z, **S2 thêm clip W FAIL
  07:01:59Z** (browser đóng — reboot 07:02:22Z; JSON attempt1 1.862 B,
  `o8-webkit/o8w-clicktest-report-attempt1.json`). Driver chết theo reboot trước
  probe/attempt2/Chromium; stdout /tmp mất theo reboot, bằng chứng còn JSON + o8-webkit/
  + o8-probe/ trên đĩa. Lock t56-round282 chưa REL (orphan possible-running ở §6).
  Không chạy lại trước FREEZE: boot #276 postboot chưa đủ + kit EXPECT_BOOT #275.
  Khớp T8 ở gate (poll=1, gst 269, inspect=0); T8 att1 cũng exit=124 — parent/T8 phán chuỗi.
### §5.2. Harness 5 pha — không chạy lại
- T8 ALL DONE 06:41:27Z: webkit 84l10=0 85m4=0 86n2=-1; chromium 84l10=0
  85m4=0 86n2=0 (T8-282: F-268-T8-3 tái hiện 2/15, P2 W7 không tái hiện, W2 PASS).
### §5.3. Suites — 75/0/0 (bootcheck hoãn sau GO, không ghi log vào cây khi marker lên)
- fail-loud **29/0/0** (xong 05:38:22Z, trước marker); o8gate-glob **9/0**
  (05:38:33Z); waiter-glob **21/0/0** (boot test=7b13ed33, xong 05:42:40Z);
  bootcheck-waiter **bị gate-check chặn 05:42:40Z** (marker DECODE lên 05:42:32Z,
  gate FAIL lần 1, không chạy, không ghi) — chạy sau GO 06:22:33Z trên #275:
  **16/0/0** (xong 06:24:07Z). Tổng **75 PASS / 0 FAIL / 0 SKIP**.
  Stdout suites ra /tmp, copy về smoke/ sau gate CLEAR (bài học F-277 đã áp;
  stdout O8 /tmp mất theo reboot 07:02:22Z, đã ghi rõ ở §5.1).

## §6. STALE / PRUNE-149
- Lần 1 (06:24:17Z, sau GO): ACQ 1.625/REL 1.594/orphans 31, possible-running 0,
  newest orphan t4 00:49:30Z port 5187 → **STALE thật 31**.
- Prune-149 (06:24:17Z): bounds OK (05/12 05:35:51 → 05/12 08:35:51); queue 101 → 100;
  candidates 1 (python = find: `cooldown-t8-round235` mtime 05/12 08:33:01Z);
  overdue 36; DELETED 1.
- Lần 2 (07:04:21Z, sau reboot, --stale-only): ACQ 1.632/REL 1.600/orphans 32,
  possible-running 1 (t56-round282 06:53:48Z port 5560 — lock O8 của chính T56 bị
  reboot giết, chưa REL), newest REL t8-round282 hold 645 s → **STALE thật vẫn 31
  (31 GIỮ qua 282; orphan mới là possible-running <1h, chưa qua ngưỡng STALE)**.

## §7. DECODE-282 / W1 (đối chiếu P3 — số F do P3/T10/parent quyết)
- Cửa P3: marker S1 05:42:32Z (hidden_files + repo-1), driver 05:45:45Z,
  GO **06:22:33Z** (5/5 OK att1: long 05:51:00Z, normal-a 05:58:36Z,
  normal-b 06:06:43Z, normal-c 06:17:31Z, normal-d 06:22:33Z).
- T56: mọi ghi đều trước marker 05:42:32Z hoặc sau GO 06:22:33Z; bootcheck suite bị
  gate chặn khi marker lên và hoãn sau GO nên không còn log suite ghi trong cửa;
  watcher gen 41 log bị nuốt trong cửa (SKIP 80 dòng, summary sau GO).
  **Ứng viên tự báo: không có.**
- W1 không mở tính tới lúc chốt; nếu W1 mở sau khi T56 nộp, mtime
  LIMITS/.done/paths đối chiếu marker attempt thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG)
- **#94 (khả năng): #274 → #275, 05:30:43Z 12/12** (308 s trước đợt mở; #274 sống
  8.337 s; boot_id 7b13ed33…; kernel giữ nguyên). Nhịp: #93?→#94? 2h18m57s.
- **#95 (khả năng): #275 → #276, 07:02:22Z 12/12, GIỮA O8 cross-check T56**
  (#275 sống 5.499 s; boot_id a2b16c9f…; giết O8 driver attempt1 + watcher gen 41;
  gen 42 spawn lại 07:04:06Z). Nhịp: #94?→#95? 1h31m39s.
  Nguyên nhân chưa xác minh. Không reboot nào khác tính tới lúc chốt (~07:05Z).

## §9. ĐỐI CHIẾU CHÉO (đã nộp LIMITS +.done lúc T56 chốt)
- **10/12 lane còn lại đã nộp** (P1/P2/P3/P4/T01/T1/T2/T5/T7/T8; còn T4/T9 chưa thấy
  cờ lúc chốt). T8 harness/O8 khớp §5 từng số (ALL DONE 06:41:27Z, att1 124,
  att2 + chromium 21/21, hold 645 s); T2/T5 đánh số #275/reboot #94 + #274 sống
  8.337 s + gen 40 dừng 04:26:28Z khớp §2/§3/§8; P3 DECODE/GO khớp §7.
  Chi tiết từng lane thuộc T10 đối chiếu.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-7b3f9312 (693 B/`ce767d6a`) + POSTBOOT_FINAL-7b13ed33
  (748 B/`5b5fe8d0`) trong `round282-t56/`, viết gate CLEAR.
- `replay-watch-282.log` gen 41 (REPLAY_DONE + poll0 exit=1 06:59:34Z, poll cuối
  07:03:05Z `1751/48c68f87`) + gen 42 (START 07:04:06Z trên a2b16c9f);
  `t5-postboot-poll0-7b13ed33.log` (FAIL thiếu bad/ugly);
  selfcheck-7b13ed33 974 B lib 6/6 plugin 4; selfcheck-a2b16c9f lib 6/6 plugin 0.
- O8: gate poll=1 postboot=1/gst 269/inspect 0/dpkg 1631; attempt1 JSON 1.862 B
  (S0/S1/S2-import PASS, S2-add FAIL 07:01:59Z do reboot); T8 O8 att1 124,
  att2 + chromium 21/21 hold 645 s. Harness T8 ALL DONE 06:41:27Z
  (webkit 0/0/-1, chromium 0/0/0).
- STALE/prune: prune-candidates/deleted/time (queue 101 → 100, 1 xóa);
  stale282-check.txt (lần 2: 32 orphans, 1 possible-running t56-round282).
- Suites: 29/21/9/16 = 75/0/0 (log trong `smoke/test-*-282t56*.log` + stdout copy).
- Bundle DXaPSjKo 1.863.178 B/`d756f41b`; preview.tsx `e6ebd44b`; styles.css `6252a9a3`.

## §11. SỐ NỘP
- Nộp trước FREEZE ~07:35:51Z. POSTBOOT #274 PASS FINAL; #275 KHÔNG PASS FINAL
  (REPLAY_DONE dpkg 1.751/gst 110, poll0 exit=1 thiếu bad/ugly); #276 CHƯA PASS
  QUAN SÁT (dpkg 2, gst 0, lib 6/6).
- Watcher gen 40 dừng cùng lan 04:26Z; gen 41 chết theo reboot giữa O8;
  gen 42 đang chạy trên #276; khoảng không-watcher 1h11m32s + 61 s.
- O8 cross-check KHÔNG HOÀN TẤT (reboot cắt attempt1; gate PASS poll=1;
  T8 att1 124, att2 + chromium 21/21); harness T8 webkit 0/0/-1 chromium 0/0/0.
- STALE 31 GIỮ; prune-149 1 xóa queue 101 → 100. Suites 75/0/0.
  DECODE GO 06:22:33Z; T56 0 ứng viên caveat/F. W1 không mở tính tới lúc chốt.
- 3 cờ: (1) `docs/PHASE9_ROUND282_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round282-t56.txt`.
