# PHASE9_ROUND284_T56_LIMITS.md — T56 đợt 284: POSTBOOT / watcher / STALE / O8 / suites

Đợt 284 mở 11:35:51Z 12/12/2026 (18:35:51 +07); hạn cứng 14:35:51Z; FREEZE ~13:35:51Z.
Neo đợt 283: aggregate §14.2 (g) POSTBOOT #276/#277 KHÔNG PASS FINAL, #278 PASS QUAN SÁT,
STALE 31 → 32; (m) O8 FULL PASS cả hai lane, chuỗi 19 → 20; (q) parent-283 = 99, giao
T56-284: POSTBOOT #278 FINAL + watcher gen 45 + O8 cross-check trọn + STALE.
Đã đọc LIMITS T56-283 + §14.2 (g)/(m)/(q).
Boot đổi 11:33:29Z (142 s trước đợt mở): boot_id `397c96f1-ff17-4079-bb4c-c9fa08d296e1`,
btime 1797075209, kernel 7.0.0-56-generic GIỮ — khả năng #279/reboot #98, #278 chết;
tự xác minh trực tiếp, khớp T2-284/T5-284, parent phán FINAL.
DECODE-284 (P3): marker 11:43:33Z, driver 11:46:39Z, GO **12:20:31Z** (5/5 OK att1).
W1: KHÔNG MỞ tính tới lúc chốt. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock,
không binary trong batch. Mọi lần ghi của T56 đều có gate-check `|| exit 1` thật sự
cùng lệnh; suite/O8 stdout ra /tmp, không ghi log vào cây khi marker lên.
KHÔNG redirect stdout vào cây repo (bài học F-277).

## §1. TÓM TẮT
- **POSTBOOT: #278 = PASS FINAL** (chết 11:33:29Z, sống 9.136 s; gen 44 REPLAY_DONE +
  poll0 exit=0 09:28:30–31Z, 94 poll dpkg 1.569/gst 269 tới poll cuối ghi được
  10:26:21Z, đuôi mù 4.028 s do lan dừng giữa đời boot — PASS đã chứng minh trước đó;
  khớp T5-284 Replay #278 FULL FINAL-trên-quan-sát);
  **#279 (hiện tại) = PASS QUAN SÁT** (gen 45 spawn 11:37:49Z giữa replay init
  dpkg 444/gst 32, replay leo 531 → 881 → 1.256 → 1.392 → 1.462 → 1.536 → 1.569,
  gst 269 từ 11:39:50Z, REPLAY_DONE + poll0 exit=0 11:42:21–23Z, lists 39,
  dpkg md5 `5305ddbc`; selfcheck 11:40:51Z lib 6/6 plugin 269).
  #277/#276 KHÔNG PASS FINAL + boot cũ giữ nguyên (§2.3).
- **Watcher: gen 44** dừng ghi 10:26:21Z trên #278 (không END, lan dừng giữa đời boot
  lần thứ sáu theo T5-284), chết hẳn theo reboot khả năng #98; **gen 45** (pid 7869,
  spawn 11:37:49Z trên #279, gate PASS 2/2, ps kiểm trước spawn không watcher nào chạy)
  đang chạy, END 14:35:51Z. Khoảng không-watcher (poll ghi được):
  gen 44 → gen 45: 10:26:21Z → 11:37:49Z = **1h11m28s** (4.288 s).
- **O8 cross-check: HOÀN TẤT TRỌN VẸN — FULL PASS cả hai lane.**
  T8 harness ALL DONE 12:40:10Z (webkit 84l10=0 85m4=0 86n2=-1; chromium 0/0/0);
  T8 O8 att1 21/21 + att2 21/21 + chromium 21/21, lock hold 200 s (12:40:25–12:43:45Z).
  T56 (SAU T8, đúng thứ tự lane): gate PASS 2/2 12:45:41Z, O8-GATE poll=1
  **postboot=1 (poll-PASS (iii), file poll0 T56), gst_so=269, gst_deb=269,
  inspect=1624, dpkg=1569**; WebKit att1 21/21 exit 0 12:46:48Z, att2 21/21 exit 0
  12:47:55Z, Chromium 21/21 exit 0 12:48:58Z, lock hold 197 s. Chuẩn FULL PASS/chuỗi
  O8 thuộc T8/parent phán, T56 không phán chuỗi.
  Bundle dist `index-DXaPSjKo.js` 1.863.178 B / md5 `d756f41b` GIỮ từ 283;
  preview.tsx md5 `8cba2399` (đổi từ `e6ebd44b` đợt 283 — lane khác sửa trong đợt,
  driver chạy vite dev source).
- **STALE: GIỮ 32** (lần 1 11:40:27Z trước marker: ACQ 1.642/REL 1.610/orphans 32,
  possible-running 0 → **32 thật**, orphan mới nhất vẫn `t56-round282` 06:53:48Z
  port 5560; lần 2 sau O8 12:49:34Z --stale-only: ACQ 1.649/REL 1.617/orphans 32 →
  **32 GIỮ**). Prune-149: **1 candidate, 1 xóa** (`cooldown-t8-round237`,
  mtime 05/12 14:17:52Z, python = find); queue 102 → 101; overdue (>168h) 36.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob 9/0 +
  waiter-glob 21/0/0 chạy trước marker; bootcheck-waiter bị marker cắt 11:43:33Z
  (13/1/1 SKIP marker-hold), chạy lại sau GO trên #279: **16/0/0**; xem §5.3).
- **Harness 5 pha: KHÔNG CHẠY LẠI** (T8 ALL DONE 12:40:10Z, xem §5.2).
- **DECODE-284: marker 11:43:33Z, driver 11:46:39Z, GO 12:20:31Z (5/5 OK).**
  T56: mọi ghi trước marker hoặc sau GO; bootcheck hoãn sau GO; watcher gen 45 log
  bị nuốt trong cửa (poll ghi được tới trước marker, tiếp tục sau GO).
  **Ứng viên caveat/F của T56: 0** (số F do P3/T10/parent quyết).

## §2. POSTBOOT
### §2.1. Boot #278 — PASS FINAL (chết 11:33:29Z)
- btime 1797066073 = 09:01:13Z; boot_id `0fdc00b1-e4ce-4088-a870-7e18e816632d`;
  sống 9.136 s (09:01:13Z → 11:33:29Z); kernel GIỮ.
- Gen 44 spawn 09:28:30Z sau GO-283 init dpkg 1.569/cache 180/lists 37/gst_sys 269;
  REPLAY_DONE + poll0 exit=0 09:28:30–31Z (`t5-postboot-poll0-0fdc00b1.log` round283-t56:
  PASS libs, GST hệ thống 269/debroot 269, PASS isomp4+libav, PASS apt 13 package,
  KẾT LUẬN ĐỦ ĐIỀU KIỆN); selfcheck 09:28:49Z lib 6/6, plugin 269, inspect 1.624.
  94 poll dpkg 1.569/gst 269 đứng yên tới poll cuối ghi được 10:26:21Z; watcher dừng
  cùng lan ~10:26Z, không END, mù 4.028 s tới giờ chết (lan dừng giữa đời boot lần
  thứ sáu — T5-284). Khớp T5-284 §1b từng số.
- Verdict: **PASS FINAL** (PASS chứng minh đầy đủ trên quan sát trước đuôi mù; tiền lệ
  #274 PASS/FULL FINAL-trên-quan-sát). `round284-t56/POSTBOOT_FINAL-0fdc00b1-T56-284.txt`
  806 B / `536e8754`.
### §2.2. Boot #279 (hiện tại) — PASS QUAN SÁT
- btime 1797075209 = 11:33:29Z; boot_id `397c96f1-ff17-4079-bb4c-c9fa08d296e1`;
  kernel GIỮ. Replay đang chạy lúc gen 45 spawn 11:37:49Z (init dpkg 444/`a007d960`/
  cache 180/lists 39/gst_sys 32, apt đang chạy); poll leo dpkg 531 (11:38:49Z) →
  881 → 1.256 (gst 269 từ 11:39:50Z) → 1.392 → 1.462 → 1.536 → 1.569 (11:41:51Z);
  REPLAY_DONE + poll0 exit=0 11:42:21–23Z (`t5-postboot-poll0-397c96f1.log`:
  PASS libs, GST hệ thống 269/debroot 269, PASS isomp4+libav, PASS apt 13 package,
  KẾT LUẬN ĐỦ ĐIỀU KIỆN; dpkg md5 `5305ddbc`, lists 39 — khác #278 `7ddba428`/37).
  Selfcheck 11:40:51Z (giữa replay) lib 6/6, plugin dir 269, gst-inspect còn VẮNG
  lúc đó, dpkg 1.462, Balloon 4.394.724 kB; O8-GATE 12:45:42Z inspect=1624 xác nhận
  gst-inspect đã có sau replay. #279 còn sống — FINAL thuộc T56-285.
### §2.3. Boot cũ — giữ nguyên
- #277 KHÔNG PASS FINAL, #276 KHÔNG PASS FINAL (FAIL/STALL trên quan sát),
  #275 KHÔNG PASS FINAL (THIẾU-GÓI), #274 PASS FINAL, #273 PASS FINAL (caveat không
  poll0), #272/#271 PASS FINAL, #270 FAIL/STALL FINAL, #269 PASS FINAL,
  #268 KHÔNG PASS FINAL, #267 FAIL/STALL FINAL (aggregate 283 §14.2 (g)).
  Không phán lại.

## §3. WATCHER
- **Gen 44** (pid 15563, #278): poll cuối 10:26:21Z dpkg 1.569, không END — dừng cùng
  lan ~10:26Z giữa đời boot (T5-284: lần thứ sáu lan dừng giữa đời boot còn sống),
  chết hẳn theo reboot khả năng #98 11:33:29Z.
- **Gen 45** (pid 7869, spawn 11:37:49Z trên #279, gate PASS 2/2, ps kiểm trước spawn
  không watcher nào chạy): START init_lines=444 cache=180 lists=39 gst_sys=32;
  REPLAY_DONE + poll0 exit=0 11:42:21–23Z; log bị nuốt trong cửa DECODE từ marker
  11:43:33Z tới GO 12:20:31Z; đang chạy; END 14:35:51Z.
  Log `round284-t56/replay-watch-284.log`.
- Khoảng không-watcher (poll ghi được): 10:26:21Z → 11:37:49Z = **1h11m28s**.

## §4. KIT round284-t56
- Copy scripts từ round283-t56 (chỉ scripts, bỏ artifact chạy); re-baseline
  EXPECT_BOOT #279 (397c96f1/1797075209) ở o8-driver + run-webkit/chromium/5pha;
  giờ mở 11:35:51, FREEZE 13:35:51, hạn cứng 14:35:51. Gate-check/phase-gate/
  marker-gate/wait-gate/watcher W1_PATHS bổ sung round284 bên cạnh round283 + lịch sử;
  o8-driver glob POSTBOOT bổ sung round284-t56/t5 + giữ round283-t56/t5 (hai danh sách
  đồng nhất, o8gate-glob 9/0 xác nhận); header replay-watch viết lại cho 284/gen 45;
  waiter deadline 14:35; lock O8 đổi t56-round284, TMP8 /tmp/t56-284-run,
  summary harness đọc cả round284-t8 + round283-t8.
  Bounds prune-149 cả hai dạng: OPEN 12/12 11:35:51, CLOSE 12/12 14:35:51,
  LO/HI 05/12 11:35:51 / 05/12 14:35:51 + find-strings khớp, assert qua.
  bash -n + py_compile OK. Kit dựng xong ~11:37Z, trước marker 11:43:33Z;
  mọi sửa kit đều gate PASS 2/2 trước ghi.

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check — HOÀN TẤT TRỌN VẸN, FULL PASS (SAU T8)
- Bundle: `index-DXaPSjKo.js` **1.863.178 B / md5 `d756f41b60a599b2ae99c1e1791aceb3`**
  GIỮ từ 283; preview.tsx `8cba2399` (đổi trong đợt). Driver chạy vite dev (source).
- Thứ tự: T8 harness ALL DONE 12:40:10Z → T8 O8 lock 12:40:25Z port 5560
  (att1 21/21, att2 21/21, chromium 21/21), nhả 12:43:45Z (hold 200 s) →
  T56 gate PASS 2/2 12:45:41Z, lock t56-round284 port 5560.
- **Kết quả T56:** BOOT-CHECK-OK (#279); O8-GATE poll=1 postboot=1
  (poll-PASS (iii), file `t5-postboot-poll0-397c96f1.log`), gst_so=269, gst_deb=269,
  inspect=1624, dpkg=1569 — O8-GATE-PASS ngay poll đầu 12:45:42Z. WebKit att1 21/21
  exit 0 12:46:48Z (JSON 10.255 B), att2 21/21 exit 0 12:47:55Z (JSON 10.255 B),
  Chromium 21/21 exit 0 12:48:58Z (JSON 12.620 B); O8 DONE webkit1=0 webkit2=0
  chromium=0, lock hold 197 s, phase-gate kiem=8 hold=0. Khớp T8 từng số
  (gate poll-PASS cùng file poll0, gst 269, inspect 1624, dpkg 1569; cả hai lane
  21/21×3). Parent/T8 phán chuỗi O8.
### §5.2. Harness 5 pha — không chạy lại
- T8 ALL DONE 12:40:10Z: webkit 84l10=0 85m4=0 86n2=-1; chromium 84l10=0
  85m4=0 86n2=0 (summary round284-t8).
### §5.3. Suites — 75/0/0 (bootcheck hoãn sau GO, không ghi log vào cây khi marker lên)
- fail-loud **29/0/0** (11:38:15–22Z, trước marker); o8gate-glob **9/0**
  (11:38:22–28Z); waiter-glob **21/0/0** (boot test=397c96f1, 11:38:28–11:42:30Z);
  bootcheck-waiter chạy 11:42:30Z, **marker DECODE lên 11:43:33Z giữa suite** —
  marker-hold tự chặn ghi, kết quả 13 PASS / 1 FAIL / 1 SKIP rc=1, chỉ in stdout —
  chạy lại sau GO 12:20:31Z trên #279: **16/0/0** (xong 12:22:22Z).
  Tổng **75 PASS / 0 FAIL / 0 SKIP**. Stdout suites ra /tmp (bài học F-277 đã áp).

## §6. STALE / PRUNE-149
- Lần 1 (11:40:27Z, trước marker): ACQ 1.642/REL 1.610/orphans 32,
  possible-running 0, newest orphan t56-round282 06:53:48Z port 5560 →
  **STALE thật 32 GIỮ**.
- Prune-149 (11:40:27Z): bounds OK (05/12 11:35:51 → 05/12 14:35:51); queue 102 → 101;
  candidates 1 (python = find: `cooldown-t8-round237` mtime 05/12 14:17:52Z);
  overdue 36; DELETED 1.
- Lần 2 (12:49:34Z, sau O8, --stale-only): ACQ 1.649/REL 1.617/orphans 32,
  possible-running 0, newest REL t56-round284 hold 197 s → **STALE thật vẫn 32**.

## §7. DECODE-284 / W1 (đối chiếu P3 — số F do P3/T10/parent quyết)
- Cửa P3: marker 11:43:33Z (hidden_files + repo-1), driver 11:46:39Z,
  long OK 11:51:50Z, a 12:00:41Z, b 12:06:27Z, c 12:13:17Z, d/GO **12:20:31Z**
  (5/5 OK att1).
- T56: mọi ghi đều trước marker 11:43:33Z hoặc sau GO 12:20:31Z; bootcheck suite bị
  marker-hold chặn ghi khi marker lên giữa suite và chạy lại sau GO; watcher gen 45
  log bị nuốt trong cửa. **Ứng viên tự báo: không có.**
- W1 không mở tính tới lúc chốt; nếu W1 mở sau khi T56 nộp, mtime
  LIMITS/.done/paths đối chiếu marker attempt thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG)
- **#98 (khả năng): #278 → #279, 11:33:29Z 12/12** (142 s trước đợt mở; #278 sống
  9.136 s; boot_id 397c96f1…; kernel giữ nguyên; giết watcher gen 44 vốn đã dừng
  ghi từ 10:26:21Z). Nhịp: #97→#98? 2h32m16s. Nguyên nhân chưa xác minh.
  Không reboot nào khác tính tới lúc chốt (~12:50Z).

## §9. ĐỐI CHIẾU CHÉO (đã nộp LIMITS +.done lúc T56 chốt)
- **8/12 lane còn lại đã nộp** (P1/P3/T01/T1/T2/T5/T7/T9; còn P2/P4/T4/T8 chưa thấy
  cờ lúc chốt — T8 harness/O8 đã xong trên đĩa). T8 harness/O8 khớp §5 từng số
  (ALL DONE 12:40:10Z, att1/att2/chromium 21/21, hold 200 s); T2/T5 đánh số
  #279/reboot khả năng #98 + #278 sống 9.136 s + gen 44 dừng 10:26:21Z khớp
  §2/§3/§8; P3 DECODE/GO khớp §7. Chi tiết từng lane thuộc T10 đối chiếu.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-0fdc00b1 (806 B/`536e8754`) trong `round284-t56/`,
  viết gate CLEAR trước marker.
- `replay-watch-284.log` gen 45 (START 11:37:49Z trên 397c96f1, REPLAY_DONE +
  poll0 exit=0 11:42:21–23Z); `t5-postboot-poll0-397c96f1.log` (PASS, KẾT LUẬN
  ĐỦ ĐIỀU KIỆN); selfcheck-397c96f1 lib 6/6 plugin 269 (giữa replay).
- O8: gate poll=1 postboot=1/gst 269/inspect 1624/dpkg 1569; att1/att2/chromium
  21/21 exit 0 (JSON att1/att2 10.255 B, chromium 12.620 B); T8 O8 21/21×3 hold 200 s.
  Harness T8 ALL DONE 12:40:10Z (webkit 0/0/-1, chromium 0/0/0).
- STALE/prune: prune-candidates/deleted/time (queue 102 → 101, 1 xóa);
  stale284-check.txt + stale284-check2.txt (32 orphans, 0 possible-running).
- Suites: 29/21/9/16 = 75/0/0 (log trong `smoke/` + stdout /tmp/t56-284-run/).
- Bundle DXaPSjKo 1.863.178 B/`d756f41b` GIỮ; preview.tsx `8cba2399`.

## §11. SỐ NỘP
- Nộp trước FREEZE ~13:35:51Z. POSTBOOT #278 PASS FINAL (poll0 exit=0, 94 poll,
  mù 4.028 s); #279 PASS QUAN SÁT (dpkg 1.569/gst 269, poll0 exit=0, lib 6/6).
- Watcher gen 44 dừng cùng lan 10:26Z; gen 45 đang chạy trên #279;
  khoảng không-watcher 1h11m28s.
- O8 cross-check HOÀN TẤT TRỌN VẸN FULL PASS (att1/att2/chromium 21/21;
  T8 cũng 21/21×3); harness T8 webkit 0/0/-1 chromium 0/0/0.
- STALE GIỮ 32; prune-149 1 xóa queue 102 → 101. Suites 75/0/0.
  DECODE GO 12:20:31Z; T56 0 ứng viên caveat/F. W1 không mở tính tới lúc chốt.
- 3 cờ: (1) `docs/PHASE9_ROUND284_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round284-t56.txt`.
