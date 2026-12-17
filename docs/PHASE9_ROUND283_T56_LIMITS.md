# PHASE9_ROUND283_T56_LIMITS.md — T56 đợt 283: POSTBOOT / watcher / STALE / O8 / suites

Đợt 283 mở 08:35:51Z 12/12/2026 (15:35:51 +07); hạn cứng 11:35:51Z; FREEZE ~10:35:51Z.
Neo đợt 282: aggregate §14.2 (g) POSTBOOT #274 PASS FINAL / #275 KHÔNG PASS FINAL
(THIẾU-GÓI) / #276 CHƯA PASS QUAN SÁT, STALE GIỮ 31; (m) O8 KHÔNG FULL PASS cả hai
lane, O8 GIỮ 19; (q) parent-282 = 97, giao T56-283: POSTBOOT #276 FINAL + watcher
gen 43 + O8 cross-check trọn + STALE. Đã đọc LIMITS T56-282 + §14.2 (g)/(m)/(q).
Boot lúc mở khả năng #277: btime 1797064499 = 08:34:59Z (reboot khả năng #96, 52 s
trước đợt mở, #276 chết), boot_id `fbb07eeb-e9ab-4a32-a2ce-990f4c2b60b8`, kernel
7.0.0-56-generic GIỮ — tự xác minh trực tiếp; khớp T2-283/T5-283, parent phán FINAL.
**REBOOT GIỮA DECODE:** boot mới khả năng #278 btime 1797066073 = 09:01:13Z, boot_id
`0fdc00b1-e4ce-4088-a870-7e18e816632d` (reboot khả năng #97) — giết watcher gen 43 +
driver P3 (resume 09:02:20Z); gen 44 spawn lại 09:28:30Z sau GO trên boot mới.
DECODE-283 (P3): marker S1 08:44:02Z, driver 08:47:14Z, long OK 08:52:55Z, reboot
09:01:13Z, resume a/b/c/d, GO **09:28:07Z** (5/5 OK). W1: KHÔNG MỞ tính tới lúc chốt.
KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, không binary trong batch.
Mọi lần ghi của T56 đều có gate-check `|| exit 1` thật sự ngay trước; suite/O8 stdout
ra /tmp, không ghi log vào cây khi marker lên (bootcheck hoãn sau GO — §5.3).
KHÔNG redirect stdout vào cây repo (bài học F-277).

## §1. TÓM TẮT
- **POSTBOOT: #276 = KHÔNG PASS FINAL** (chết 08:34:59Z, sống 5.557 s; gen 42 64 poll
  dpkg đứng yên 2/gst 0, STALL-OBSERVED 07:17:38Z, poll cuối 07:35:41Z, mù 3.558 s —
  FAIL/STALL trên quan sát, khớp T5-283 Replay #276 FAIL/KHÔNG FULL FINAL-trên-quan-sát);
  **#277 = KHÔNG PASS FINAL** (chết 09:01:13Z giữa DECODE, sống 1.574 s; gen 43 init
  dpkg 2/cache 0/lists 5/gst 0, selfcheck lib **0/6**, dpkg vẫn 2 lúc kiểm 08:54Z,
  không REPLAY_DONE/poll0 quan sát được); **#278 (hiện tại) = PASS QUAN SÁT** (gen 44
  spawn 09:28:30Z init dpkg 1.569/cache 180/lists 37/gst 269, REPLAY_DONE + poll0
  exit=0 09:28:30–31Z, selfcheck lib 6/6 plugin 269 inspect 1.624).
  #275 KHÔNG PASS FINAL (THIẾU-GÓI) + #274 PASS FINAL + boot cũ giữ nguyên (§2.4).
- **Watcher: gen 42** dừng ghi 07:35:41Z trên #276 (không END, cùng lan dừng ~07:35Z),
  chết hẳn theo reboot #96; **gen 43** (pid 7582, spawn 08:38:00Z trên #277, gate PASS
  2/2, ps kiểm trước spawn không watcher nào chạy) poll ghi được tới 08:43:34Z rồi log
  bị nuốt trong cửa DECODE, chết theo reboot giữa DECODE 09:01:13Z; **gen 44** (pid
  15563, spawn 09:28:30Z trên #278, gate PASS 2/2) đang chạy, END 11:35:51Z.
  Khoảng không-watcher (poll ghi được): gen 42 → gen 43: 07:35:41Z → 08:38:00Z =
  **1h02m19s**; gen 43 → gen 44: 08:43:34Z → 09:28:30Z = **44m56s** (gồm cửa DECODE
  nuốt log + reboot + chờ GO mới spawn lại).
- **O8 cross-check: HOÀN TẤT TRỌN VẸN — FULL PASS cả hai lane** (282 bị reboot cắt).
  T8 harness ALL DONE 09:47:49Z (webkit 84l10=0 85m4=0 86n2=-1; chromium 0/0/0); T8 O8
  att1 21/21 + att2 21/21 + chromium 21/21, lock hold 194 s (09:49:28–09:52:42Z).
  T56 (SAU T8, đúng thứ tự lane): gate PASS 2/2 09:53:04Z, O8-GATE poll=1
  **postboot=1 (poll-PASS (iii), file poll0 T56), gst_so=269, gst_deb=269,
  inspect=1624, dpkg=1569**; WebKit att1 21/21 exit 0 09:54:10Z, att2 21/21 exit 0
  09:55:20Z, Chromium 21/21 exit 0 09:56:26Z, lock hold 202 s. Chuẩn FULL PASS/chuỗi
  O8 thuộc T8/parent phán, T56 không phán chuỗi.
  Bundle dist `index-DXaPSjKo.js` 1.863.178 B / md5 `d756f41b` GIỮ từ 282;
  preview.tsx md5 `e6ebd44b` GIỮ.
- **STALE: 31 → 32** (lần 1 sau GO 09:30:21Z: ACQ 1.632/REL 1.600/orphans 32,
  possible-running 0 → **32 thật**; orphan mới nhất vẫn `t56-round282` 06:53:48Z
  port 5560 — lock O8 T56-282 bị reboot giết, nay đã quá ngưỡng 1h nên tính STALE;
  lần 2 sau O8 09:56:34Z --stale-only: ACQ 1.639/REL 1.607/orphans 32 → **32 GIỮ**).
  Prune-149: **1 candidate, 1 xóa** (`cooldown-t8-round236`, mtime 05/12 11:11:39Z,
  python = find); queue 101 → 100; overdue (>168h) 36.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob 9/0 +
  waiter-glob 21/0/0 chạy trước marker; bootcheck-waiter bị marker cắt 08:44:10Z
  (11/0/4 SKIP marker-hold), chạy lại sau GO trên #278: **16/0/0**; xem §5.3).
- **Harness 5 pha: KHÔNG CHẠY LẠI** (T8 ALL DONE 09:47:49Z, xem §5.2).
- **DECODE-283: S1 marker 08:44:02Z, driver 08:47:14Z, GO 09:28:07Z (5/5 OK,
  resume sau reboot giữa cửa).** T56: mọi ghi trước marker hoặc sau GO; bootcheck
  hoãn sau GO; watcher gen 43 log bị nuốt trong cửa. **Ứng viên caveat/F của T56: 0**
  (số F do P3/T10/parent quyết).

## §2. POSTBOOT
### §2.1. Boot #276 — KHÔNG PASS FINAL (chết 08:34:59Z)
- btime 1797058942 = 07:02:22Z; boot_id `a2b16c9f-2e48-4875-851f-0de3c0677af5`;
  sống 5.557 s (07:02:22Z → 08:34:59Z); kernel GIỮ.
- Gen 42 spawn 07:04:06Z init dpkg 2/cache 0/lists 3/gst_sys 0; **64 poll dpkg_lines
  đứng yên 2, gst_sys 0, cache 0, apt/dpkg rỗng mọi poll**; STALL-OBSERVED
  07:17:38Z (boot_age 916 s, frozen 849 s, monitor-only, không repair); poll cuối
  07:35:41Z, watcher dừng cùng lan ~07:35Z, không END, mù 3.558 s tới giờ chết.
  Không REPLAY_DONE, không poll0. Selfcheck 07:04Z lib 6/6, gst-inspect VẮNG,
  plugin dir 0, dpkg 2 (T56-282 §2.3). Khớp T5-283 §1b từng số.
- Verdict: **KHÔNG PASS FINAL** (FAIL/STALL trên quan sát — replay không khởi động
  trong 64 poll/31,5 phút; đuôi mù ghi nhận). `round283-t56/POSTBOOT_FINAL-a2b16c9f-T56-283.txt`
  878 B / `b2ae3097`.
### §2.2. Boot #277 — KHÔNG PASS FINAL (chết 09:01:13Z giữa DECODE)
- btime 1797064499 = 08:34:59Z; boot_id `fbb07eeb-e9ab-4a32-a2ce-990f4c2b60b8`;
  sống 1.574 s (08:34:59Z → 09:01:13Z); kernel GIỮ.
- Gen 43 spawn 08:38:00Z init dpkg 2/cache 0/lists 5/gst_sys 0, init_mtime 08:35:47Z.
  Selfcheck 08:38:26Z: lib **0/6** (khác 6/6 các boot trước lúc spawn), gst-inspect
  VẮNG, plugin dir 0, dpkg 2, Balloon 4.567.780 kB. Poll ghi được 12 dòng tới
  08:43:34Z dpkg 2/gst 0; marker DECODE lên 08:44:02Z nên log bị nuốt; kiểm độc lập
  08:54Z dpkg vẫn 2, gst 0, 0 proc apt/dpkg. Không REPLAY_DONE/poll0 quan sát được;
  watcher chết theo reboot 09:01:13Z, không END.
- Verdict: **KHÔNG PASS FINAL** (FAIL/STALL trên quan sát — replay không khởi động
  tới ít nhất 08:54Z, ~19 phút sau boot; đoạn cuối 08:54Z–09:01:13Z không có watcher
  ghi được do cửa DECODE). `round283-t56/POSTBOOT_FINAL-fbb07eeb-T56-283.txt`
  992 B / `4ccf5d9e`.
### §2.3. Boot #278 (hiện tại) — PASS QUAN SÁT
- btime 1797066073 = 09:01:13Z; boot_id `0fdc00b1-e4ce-4088-a870-7e18e816632d`;
  kernel GIỮ. Replay chạy trong lúc DECODE resume (dpkg.log mtime 09:06:57Z).
  Gen 44 spawn 09:28:30Z sau GO init dpkg 1.569/`7ddba428`/cache 180/lists 37/
  gst_sys 269; REPLAY_DONE + poll0 exit=0 09:28:30–31Z (`t5-postboot-poll0-0fdc00b1.log`:
  PASS libs, GST hệ thống 269/debroot 269, PASS isomp4+libav, PASS apt 13 package,
  KẾT LUẬN ĐỦ ĐIỀU KIỆN). Selfcheck 09:28:49Z lib 6/6, plugin dir 269, inspect 1.624,
  dpkg 1.569, Balloon 4.922.328 kB. #278 còn sống — FINAL thuộc T56-284.
### §2.4. Boot cũ — giữ nguyên
- #275 KHÔNG PASS FINAL (THIẾU-GÓI), #274 PASS FINAL, #273 PASS FINAL (caveat không
  poll0), #272/#271 PASS FINAL, #270 FAIL/STALL FINAL, #269 PASS FINAL,
  #268 KHÔNG PASS FINAL, #267 FAIL/STALL FINAL (aggregate 282 §14.2 (g)).
  Không phán lại.

## §3. WATCHER
- **Gen 42** (pid 3322, #276): poll cuối 07:35:41Z dpkg 2, không END — dừng cùng lan
  ~07:35Z giữa đời boot (T5-283: lần thứ năm lan dừng giữa đời boot còn sống),
  chết hẳn theo reboot #96 08:34:59Z.
- **Gen 43** (pid 7582, spawn 08:38:00Z trên #277, gate PASS 2/2, ps kiểm trước spawn
  không watcher nào chạy): START init_lines=2 cache=0 lists=5 gst_sys=0; poll ghi
  được tới 08:43:34Z; log bị nuốt trong cửa DECODE từ marker 08:44:02Z; chết theo
  reboot giữa DECODE 09:01:13Z, không END.
- **Gen 44** (pid 15563, spawn 09:28:30Z trên #278 sau GO, gate PASS 2/2): START
  init_lines=1569 cache=180 lists=37 gst_sys=269; REPLAY_DONE + poll0 exit=0 ngay
  poll đầu; đang chạy; END 11:35:51Z. Log `round283-t56/replay-watch-283.log`
  (chung gen 43 + gen 44).
- Khoảng không-watcher (poll ghi được): 07:35:41Z → 08:38:00Z = **1h02m19s**;
  08:43:34Z → 09:28:30Z = **44m56s**.

## §4. KIT round283-t56
- Copy scripts từ round282-t56 (chỉ scripts, bỏ artifact chạy); re-baseline
  EXPECT_BOOT #277 (fbb07eeb/1797064499) ở o8-driver + run-webkit/chromium/5pha,
  sau reboot giữa DECODE re-baseline lại #278 (0fdc00b1/1797066073) sau GO;
  giờ mở 08:35:51, FREEZE 10:35:51, hạn cứng 11:35:51. Gate-check/phase-gate/
  marker-gate/wait-gate/watcher W1_PATHS bổ sung round283 bên cạnh round282 + lịch sử;
  o8-driver glob POSTBOOT bổ sung round283-t56/t5 + round282-t56/t5 (hai danh sách
  đồng nhất, o8gate-glob 9/0 xác nhận); header replay-watch viết lại cho 283/gen 43;
  waiter deadline 11:35, T4 .done = round282-t4; lock O8 đổi t56-round283,
  TMP8 /tmp/t56-283-run, summary harness đọc cả round283-t8 + round282-t8.
  Bounds prune-149 cả hai dạng: OPEN 12/12 08:35:51, CLOSE 12/12 11:35:51,
  LO/HI 05/12 08:35:51 / 05/12 11:35:51 + find-strings khớp, assert qua.
  bash -n + py_compile OK. Kit dựng xong ~08:38Z, trước marker 08:44:02Z;
  sửa kit sau GO (EXPECT_BOOT #278, lock, TMP8, summary path, prune W1_PATHS)
  đều gate PASS 2/2 trước ghi.

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check — HOÀN TẤT TRỌN VẸN, FULL PASS (SAU T8)
- Bundle: `index-DXaPSjKo.js` **1.863.178 B / md5 `d756f41b60a599b2ae99c1e1791aceb3`**
  GIỮ từ 282; preview.tsx `e6ebd44b` GIỮ. Driver chạy vite dev (source).
- Thứ tự: T8 harness ALL DONE 09:47:49Z → T8 O8 lock 09:49:28Z port 5560
  (att1 21/21, att2 21/21, chromium 21/21), nhả 09:52:42Z (hold 194 s) →
  T56 gate PASS 2/2 09:53:04Z, lock t56-round283 port 5560.
- **Kết quả T56:** BOOT-CHECK-OK (#278); O8-GATE poll=1 postboot=1
  (poll-PASS (iii), file `t5-postboot-poll0-0fdc00b1.log`), gst_so=269, gst_deb=269,
  inspect=1624, dpkg=1569 — O8-GATE-PASS ngay poll đầu 09:53:05Z. WebKit att1 21/21
  exit 0 09:54:10Z (JSON 10.255 B), att2 21/21 exit 0 09:55:20Z (JSON 10.255 B),
  Chromium 21/21 exit 0 09:56:26Z; O8 DONE webkit1=0 webkit2=0 chromium=0,
  lock hold 202 s. Khớp T8 từng số (gate poll-PASS cùng file poll0, gst 269,
  inspect 1624, dpkg 1569; cả hai lane 21/21×3). Parent/T8 phán chuỗi O8.
### §5.2. Harness 5 pha — không chạy lại
- T8 ALL DONE 09:47:49Z: webkit 84l10=0 85m4=0 86n2=-1; chromium 84l10=0
  85m4=0 86n2=0 (summary round283-t8, BOOT-CHECK-OK #278).
### §5.3. Suites — 75/0/0 (bootcheck hoãn sau GO, không ghi log vào cây khi marker lên)
- fail-loud **29/0/0** (xong 08:38:45Z, trước marker); o8gate-glob **9/0**
  (08:38:57Z); waiter-glob **21/0/0** (boot test=fbb07eeb, xong 08:43:04Z);
  bootcheck-waiter chạy 08:43:09Z, **marker DECODE lên 08:44:02Z giữa suite** —
  marker-hold tự chặn ghi, kết quả 11 PASS / 0 FAIL / 4 SKIP rc=2, chỉ in stdout —
  chạy lại sau GO 09:28:07Z trên #278: **16/0/0** (xong 09:30:06Z).
  Tổng **75 PASS / 0 FAIL / 0 SKIP**. Stdout suites ra /tmp (bài học F-277 đã áp;
  stdout 3 suite đầu mất theo reboot 09:01:13Z, kết quả còn trong log smoke/ +
  transcript; stdout bootcheck chạy lại đã copy về smoke/).

## §6. STALE / PRUNE-149
- Lần 1 (09:30:21Z, sau GO): ACQ 1.632/REL 1.600/orphans 32, possible-running 0,
  newest orphan t56-round282 06:53:48Z port 5560 → **STALE thật 32 (31 → 32;
  orphan 282 nay quá ngưỡng 1h)**.
- Prune-149 (09:30:21Z): bounds OK (05/12 08:35:51 → 05/12 11:35:51); queue 101 → 100;
  candidates 1 (python = find: `cooldown-t8-round236` mtime 05/12 11:11:39Z);
  overdue 36; DELETED 1.
- Lần 2 (09:56:34Z, sau O8, --stale-only): ACQ 1.639/REL 1.607/orphans 32,
  possible-running 0, newest REL t56-round283 hold 202 s → **STALE thật vẫn 32**.

## §7. DECODE-283 / W1 (đối chiếu P3 — số F do P3/T10/parent quyết)
- Cửa P3: marker S1 08:44:02Z (hidden_files + repo-1), driver 08:47:14Z,
  long OK 08:52:55Z, **reboot 09:01:13Z giữa cửa**, resume 09:02:20Z
  (a 09:11:10Z, b 09:17:27Z, c 09:23:04Z, d 09:28:07Z), GO **09:28:07Z** (5/5 OK).
- T56: mọi ghi đều trước marker 08:44:02Z hoặc sau GO 09:28:07Z; bootcheck suite bị
  marker-hold chặn ghi khi marker lên giữa suite và chạy lại sau GO; watcher gen 43
  log bị nuốt trong cửa. **Ứng viên tự báo: không có.**
- W1 không mở tính tới lúc chốt; nếu W1 mở sau khi T56 nộp, mtime
  LIMITS/.done/paths đối chiếu marker attempt thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG)
- **#96 (khả năng): #276 → #277, 08:34:59Z 12/12** (52 s trước đợt mở; #276 sống
  5.557 s; boot_id fbb07eeb…; kernel giữ nguyên). Nhịp: #95→#96? 1h32m37s.
- **#97 (khả năng): #277 → #278, 09:01:13Z 12/12, GIỮA DECODE-283**
  (#277 sống 1.574 s; boot_id 0fdc00b1…; giết watcher gen 43 + driver P3,
  P3 resume 09:02:20Z, gen 44 spawn lại 09:28:30Z sau GO). Nhịp: #96?→#97? 26m14s.
  Nguyên nhân chưa xác minh. Không reboot nào khác tính tới lúc chốt (~09:57Z).

## §9. ĐỐI CHIẾU CHÉO (đã nộp LIMITS +.done lúc T56 chốt)
- **7/12 lane còn lại đã nộp** (P1/P3/T01/T1/T2/T5/T7; còn P2/P4/T4/T8/T9 chưa thấy
  cờ lúc chốt — T8 harness/O8 đã xong trên đĩa). T8 harness/O8 khớp §5 từng số
  (ALL DONE 09:47:49Z, att1/att2/chromium 21/21, hold 194 s); T2/T5 đánh số
  #277/reboot #96 + #276 sống 5.557 s + gen 42 dừng 07:35:41Z khớp §2/§3/§8;
  P3 DECODE/GO/reboot giữa cửa khớp §7. Chi tiết từng lane thuộc T10 đối chiếu.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-a2b16c9f (878 B/`b2ae3097`) + POSTBOOT_FINAL-fbb07eeb
  (992 B/`4ccf5d9e`) trong `round283-t56/`, viết gate CLEAR sau GO.
- `replay-watch-283.log` gen 43 (START 08:38:00Z trên fbb07eeb, poll cuối ghi được
  08:43:34Z) + gen 44 (START 09:28:30Z trên 0fdc00b1, REPLAY_DONE + poll0 exit=0);
  `t5-postboot-poll0-0fdc00b1.log` (PASS, KẾT LUẬN ĐỦ ĐIỀU KIỆN);
  selfcheck-fbb07eeb lib 0/6 plugin 0; selfcheck-0fdc00b1 lib 6/6 plugin 269.
- O8: gate poll=1 postboot=1/gst 269/inspect 1624/dpkg 1569; att1/att2/chromium
  21/21 exit 0 (JSON att1/att2 10.255 B); T8 O8 21/21×3 hold 194 s.
  Harness T8 ALL DONE 09:47:49Z (webkit 0/0/-1, chromium 0/0/0).
- STALE/prune: prune-candidates/deleted/time (queue 101 → 100, 1 xóa);
  stale283-check.txt (lần 1: 32 orphans, 0 possible-running).
- Suites: 29/21/9/16 = 75/0/0 (log trong `smoke/test-*-283t56*.log` + stdout copy).
- Bundle DXaPSjKo 1.863.178 B/`d756f41b` GIỮ; preview.tsx `e6ebd44b` GIỮ.

## §11. SỐ NỘP
- Nộp trước FREEZE ~10:35:51Z. POSTBOOT #276 KHÔNG PASS FINAL (STALL, dpkg 2,
  mù 3.558 s); #277 KHÔNG PASS FINAL (dpkg 2, lib 0/6, chết giữa DECODE);
  #278 PASS QUAN SÁT (dpkg 1.569/gst 269, poll0 exit=0, lib 6/6).
- Watcher gen 42 dừng cùng lan 07:35Z; gen 43 chết theo reboot giữa DECODE;
  gen 44 đang chạy trên #278; khoảng không-watcher 1h02m19s + 44m56s.
- O8 cross-check HOÀN TẤT TRỌN VẸN FULL PASS (att1/att2/chromium 21/21;
  T8 cũng 21/21×3); harness T8 webkit 0/0/-1 chromium 0/0/0.
- STALE 31 → 32; prune-149 1 xóa queue 101 → 100. Suites 75/0/0.
  DECODE GO 09:28:07Z; T56 0 ứng viên caveat/F. W1 không mở tính tới lúc chốt.
- 3 cờ: (1) `docs/PHASE9_ROUND283_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round283-t56.txt`.
