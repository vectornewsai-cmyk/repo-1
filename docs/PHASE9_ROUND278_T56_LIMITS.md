# PHASE9_ROUND278_T56_LIMITS.md — T56 đợt 278: POSTBOOT / watcher / STALE / O8 / suites

Đợt 278 mở 17:35:51Z 11/12/2026 (00:35:51 +07 12/12); hạn cứng 20:35:51Z; FREEZE ~19:35:51Z.
Neo đợt 277 ĐÃ ĐÓNG (parent, KHÔNG SẠCH, chuỗi sạch dừng #52): r277 = 14/33/33/30;
204–277 = 944/3.632/3.381/3.334. Aggregate 277: 45.347 B / md5 `f440b31e`. (q) parent-277 = 87.
Đã đọc aggregate 277 §14.2 (g)/(m)/(q) + LIMITS T56-277 trước khi làm.
Boot lúc mở #267: btime 1797010343 = 17:32:23Z (reboot #86, 3m28s trước khi đợt mở);
boot_id `e5d35a51-1acd-4b96-956c-f88ba71f604b`; kernel 7.0.0-56-generic GIỮ — tự xác minh trực tiếp.
#266 (79f32260) đã chết theo reboot #86; đánh số #267/reboot #86 tự xác minh từ neo 277.
DECODE-278 (P3): marker 17:44:08Z, driver 17:47:07Z, **GO 18:15:29Z** (5/5 OK att1, không reboot).
W1: KHÔNG MỞ lần nào tính tới lúc T56 chốt (~18:58Z) — kiểm trực tiếp + gate-check PASS mọi lần ghi.
KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, không binary trong batch.
Mọi lần ghi của T56 đều có gate-check `|| exit 1` thật sự ngay trước, TRỪ sự cố suites §7
(1 log suite mtime trong S1 do script tự ghi — tự báo ứng viên caveat, parent phán).
KHÔNG redirect stdout vào cây repo (bài học F-277): suites chạy stdout ra tool, không `>` vào repo.

## §1. TÓM TẮT
- **POSTBOOT: #266 = PASS FINAL** (chết theo reboot #86; caveat đuôi mù 50m35s, xem §2.1);
  **#267 (hiện tại) = FAIL/STALL QUAN SÁT** — replay KHÔNG chạy: dpkg.log đứng 2 dòng từ
  startup 17:35:41Z tới lúc chốt (~18:58Z, boot+~86m), cache 0, lists 5, gst_sys 0,
  selfcheck lib **0/6**, STALL-OBSERVED 18:15:47Z (frozen 2.406 s). Chưa FINAL, còn sống;
  T56-279 phán FINAL khi chết (hoặc PASS nếu replay chạy muộn). #265/#264 PASS FINAL +
  #263/#261 FAIL FINAL + #262/#260/#259/#258 PASS FINAL giữ nguyên.
- **Watcher: gen 34** (pid 16819, #266) poll cuối ghi được 16:41:48Z, không END — ngừng ghi
  trước reboot #86 (nguyên nhân chưa xác minh, W1-277 đã đóng 16:22:03Z);
  **gen 35** (pid 11550, spawn 17:39:07Z trên #267) ĐANG CHẠY, poll `2/ce72da6b` ổn định,
  STALL-OBSERVED sau GO. Khoảng không-watcher (poll ghi được): 16:41:48Z → 17:39:07Z
  = **57m19s** (gồm đuôi #266 50m35s + đầu #267 6m44s).
- **O8 cross-check: 1/3 run pass trên #267 — KHỚP T8 từng exit.** T8: harness ALL DONE
  18:33:27Z 5/5 exit=0; O8 DONE 18:47:36Z webkit1=**2** webkit2=**2** chromium=0
  (webkit timeout chờ project mẫu tự load, JSON 677 B; chromium 21/21).
  T56 (SAU T8, đúng thứ tự lane): O8 DONE 18:57:54Z **webkit1=2 webkit2=2 chromium=0**;
  chromium 21/21 (JSON 12.620 B vs T8 12.618 B); webkit att1 exit=2 S1 FAIL + Target crashed
  (JSON 1.512 B), probe exit=2, att2 exit=2 timeout load project mẫu (JSON 678 B).
  Gate cả hai poll=1 qua thay thế chuẩn harness-6/6-on-boot (F-245-T8-1, summary T8),
  gst_so=269 (debroot)/inspect=0/dpkg=2 KHỚP từng số; preview.tsx `91146d94` khớp.
  Cross-check xác nhận: webkit O8 fail cả 2 att ở cả hai lane trên boot lạnh #267
  (POSTBOOT stall) — không phải nhiễu một lane; chromium + harness webkit vẫn xanh.
  Chuẩn FULL PASS/chuỗi O8 thuộc T8/parent phán, T56 không phán chuỗi.
  Bundle dist mới `index-Bi4c_brg.js` 1.863.273 B / md5 `0afdb30f` (mtime 17:41:26Z);
  preview.tsx md5 `91146d94` (đổi từ `ba5d29b9`), styles.css `6252a9a3` giữ nguyên.
- **STALE: GIỮ 29** (lần 1: orphans 30 − 1 hold T8 đang chạy = 29 thật; lần 2 sau O8:
  ACQ 1.595/REL 1.566/orphans 29, running 0). Prune-146: 0 candidate, 0 xóa;
  queue 95 → 95; overdue (>168h) 36.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + waiter-glob 21/0/0 +
  o8gate-glob 9/0 chạy trước marker; bootcheck-waiter lần đầu 11/0/4 SKIP MARKER-HOLD
  → chạy lại sau GO 16/0/0).
- **Harness 5 pha: KHÔNG CHẠY LẠI** (T8 run trên #267, ALL DONE 18:33:27Z: 5/5 exit=0
  HOÀN CHỈNH, webkit 86n2=-1 skip thiết kế — xem §5.2).
- **DECODE-278: P3 đề xuất GIỮ 302 (0 F, 1 caveat T9)**. **T56 tự báo ứng viên caveat:**
  1 log suite (bootcheck) mtime 17:44:59Z trong S1 [17:44:08Z, 17:46:04Z] do script
  tự ghi log khi marker lên giữa chừng — nội dung chỉ là MARKER-HOLD/SKIP, stdout
  KHÔNG redirect vào cây repo. Parent phán (tiền lệ caveat 0 F (n)-277).
- **F mới của T56 đợt này: 1 ứng viên caveat tự báo (trên), chờ parent.**

## §2. POSTBOOT
### §2.1. Boot #266 — PASS FINAL (chết theo reboot #86; caveat đuôi mù)
- btime 1797001856 = 15:10:56Z; boot_id `79f32260-32b3-4ff2-966d-f67166648a1d`;
  sống 8.487 s (15:10:56Z → 17:32:23Z).
- Bằng chứng 277: replay xong trong DECODE (dpkg 1.569 dòng, entry cuối libc-bin
  15:30:49Z boot+19m53s, gst_sys 269, cache 213, lists 37); gen 34 spawn sau GO
  15:42:20Z REPLAY_DONE + poll0 exit=0 + selfcheck 6/6 15:44:13Z; poll ổn định
  `1569/0601b07b` liên tục 15:42:20Z → 16:41:48Z (~59m28s).
- Caveat: đuôi mù 16:41:48Z → 17:32:23Z (50m35s) — gen 34 ngừng ghi, không END,
  nguyên nhân chưa xác minh (W1-277 đóng 16:22:03Z nên không phải cửa nuốt log);
  mẫu chuẩn đã đứng vững trước đó, không đổi verdict.
- Verdict: `round278-t56/POSTBOOT_FINAL-79f32260-T56-278.txt` 787 B / `a08e6fdf` / 18:18Z.
### §2.2. Boot #267 (hiện tại) — FAIL/STALL QUAN SÁT, chưa FINAL
- btime 1797010343 = 17:32:23Z; boot_id `e5d35a51-1acd-4b96-956c-f88ba71f604b`; kernel GIỮ.
  Startup dpkg 17:35:41Z (boot+3m18s, 2 dòng); gen 35 spawn 17:39:07Z init_lines=2
  init_md5=`ce72da6b` cache=0 lists=5 gst_sys=0 — replay chưa chạy.
- Đứng yên toàn bộ cửa DECODE và sau GO: poll `2/ce72da6b` không đổi; **STALL-OBSERVED
  18:15:47Z** (boot_age 2.604 s, frozen 2.406 s, MONITOR-ONLY không repair);
  W1-SKIP-SUMMARY 119 dòng poll bị nuốt trong cửa DECODE.
- Selfcheck 18:18:07Z (`smoke/selfcheck-postboot-278t56-boote5d35a51.txt` 990 B / `e31a29a1`):
  lib **0/6** (libgstreamer/libEGL/libavif/libdw/libevdev/libevent đều THIẾU),
  gst-inspect VẮNG, plugin dir 0, libgst* 0, dpkg 2, cache 0, lists 5,
  MemAvailable 1.714 MB, Balloon 3.189.932 kB.
- Tới lúc chốt (~18:58Z, boot+~86m): dpkg vẫn 2 dòng, 0 apt/dpkg proc — replay không
  tự chạy. Khác #266 (replay xong boot+~20m). #267 còn sống — FINAL thuộc T56-279;
  nếu replay chạy muộn và poll0 PASS thì verdict đổi theo bằng chứng mới.
### §2.3. Boot cũ — giữ nguyên
- #265/#264 PASS FINAL, #263/#261 FAIL FINAL, #262/#260/#259/#258 PASS FINAL
  (parent (g)-277). Không phán lại.

## §3. WATCHER
- **Gen 34** (pid 16819, spawn 15:42:20Z trên #266): poll cuối ghi được 16:41:48Z,
  không END — ngừng ghi ~50m35s trước reboot #86, nguyên nhân chưa xác minh.
- **Gen 35** (pid 11550, spawn 17:39:07Z trên #267, gate PASS 2/2, ps kiểm trước spawn
  không watcher nào chạy): START init_lines=2 cache=0 lists=5 gst_sys=0;
  poll ổn định `2/ce72da6b`; STALL-OBSERVED 18:15:47Z sau GO; END 20:35:51Z.
  Log `round278-t56/replay-watch-278.log` (đang ghi tiếp).
- Khoảng không-watcher (poll ghi được): 16:41:48Z → 17:39:07Z = **57m19s**.

## §4. KIT round278-t56
- Copy scripts từ round277-t56 (chỉ scripts, bỏ artifact chạy) + sed 277→278;
  re-baseline EXPECT_BOOT #267 (o8-driver/run-webkit/run-webkit-5pha/run-chromium:
  e5d35a51/1797010343); giờ mở 17:35:51, FREEZE 19:35:51, hạn cứng 20:35:51.
  Gate-check/phase-gate/watcher W1_PATHS bổ sung round277 bên cạnh round278 +
  round276/275/274; o8-driver glob POSTBOOT bổ sung round277-t56/t5 (hai danh sách
  đồng nhất 44 dir, o8gate-glob 9/0 xác nhận); header replay-watch viết lại cho
  278/gen 35. Bounds prune-146 cả hai dạng: OPEN 17:35:51, CLOSE 20:35:51,
  LO/HI 04/12 17:35:51 / 20:35:51 + find-strings khớp, assert qua.

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check — 1/3 run pass trên #267 (SAU T8, đúng thứ tự lane)
- Bundle: `index-Bi4c_brg.js` **1.863.273 B / md5 `0afdb30f8108ed35dc6ae6fe16d342a0`**
  (mtime 17:41:26Z; thay Hc_mF8-U của 277); preview.tsx `91146d94`, styles.css
  `6252a9a3` giữ. Driver chạy vite dev (source).
- Thứ tự: T8 harness ALL DONE 18:33:27Z → T8 O8 DONE 18:47:36Z (webkit1=2 att1
  timeout load mẫu JSON 677 B, probe exit=2, att2 exit=2 JSON 677 B, chromium 21/21
  JSON 12.618 B; gate harness-6/6-on-boot 18:34:02Z) → T56 gate PASS 2/2 18:48:18Z,
  lock t56-round278 port 5560, nhả 18:57:55Z (hold 576 s).
- **Kết quả T56:** BOOT-CHECK-OK (#267); O8-GATE poll=1 postboot=1
  (harness-6/6-on-boot, summary T8), gst_so=269 (debroot), inspect=0, dpkg=2 →
  O8-GATE-PASS 18:48:19Z. WebKit att1 exit=**2** 18:48:34Z (S1 FAIL không đo được
  rect checkbox + Target crashed, JSON 1.512 B); probe exit=2 18:52:43Z;
  att2 exit=**2** 18:56:52Z (timeout chờ project mẫu tự load, JSON 678 B);
  Chromium exit=0 **21/21** 18:57:54Z (JSON 12.620 B). **O8 DONE 18:57:54Z
  webkit1=2 webkit2=2 chromium=0.** Phase-gate 10 kiểm / 0 hold / 0 mid-window.
- Đối chiếu T8: exit cả 3 run KHỚP (2/2/0); chromium 21/21 = 21/21;
  gate/gst/inspect/dpkg/preview.tsx KHỚP từng số. KHÁC hình thái webkit att1
  (T8 timeout load mẫu 0 bước vs T56 S1 FAIL + Target crashed) — cùng kết cục
  exit=2 trên boot lạnh; att2 cả hai timeout load mẫu. Không hồi quy chromium;
  webkit O8 fail là thật ở cả hai lane, gắn với POSTBOOT stall #267 (lib 0/6)
  — parent/T8 phán chuỗi, T56 không phán.
### §5.2. Harness 5 pha — không chạy lại
- T8 trên #267, ALL DONE 18:33:27Z: **5/5 exit=0 HOÀN CHỈNH** (webkit 84l10/85m4=0,
  86n2=-1 skip; chromium 84l10/85m4/86n2=0); phase-gate 17/0/0.
### §5.3. Suites — 75/0/0 (một suite chạy lại sau GO)
- fail-loud **29/0/0** (17:39:28Z, trước marker); waiter-glob **21/0/0**
  (boot test=e5d35a51, xong 17:43:37Z, trước marker 17:44:08Z); o8gate-glob
  **9/0** (17:43:51Z, 44 dir); bootcheck-waiter lần đầu 11/0/4 SKIP MARKER-HOLD
  17:44:59Z → chạy lại sau GO **16/0/0** (18:17:40Z). Tổng **75 PASS / 0 FAIL / 0 SKIP**.
  Stdout suites KHÔNG redirect vào cây repo (bài học F-277 đã áp).

## §6. STALE / PRUNE-146
- Lần 1 (18:17:50Z): ACQ 1.589/REL 1.559/orphans 30, running holds 1
  (t8-round278 acquire 18:17:39Z port 5390, harness đang chạy) → **STALE thật 29**.
- Prune-146 (18:17:50Z): bounds OK (04/12 17:35:51 → 20:35:51); queue 95 → 95;
  candidates 0 (python [] = find []); overdue 36; DELETED 0.
- Lần 2 (18:58:13Z, sau O8, --stale-only): ACQ 1.595/REL 1.566/orphans 29, running 0,
  orphan mới nhất t8-round268 09/12 (y hệt 273–277), newest REL t56-round278 hold 576 s
  → **STALE GIỮ 29 qua 278**.

## §7. DECODE-278 / W1 (đối chiếu P3 — số F do P3/T10/parent quyết)
- Cửa P3: S1 [17:44:08Z, 17:46:04Z], G1 [17:46:04Z, 17:47:07Z] (63 s),
  D1a [17:47:07Z, 18:15:29Z] (28m22s, GO 18:15:29Z, 5/5 OK att1, không reboot).
  P3 đề xuất **GIỮ 302** (0 F, 1 caveat T9; parent quyết).
- **T56 tự báo:** lệnh bootcheck-waiter spawn 17:43:59Z (gate PASS lúc đó) chạy xuyên
  marker 17:44:08Z; script tự ghi `smoke/test-bootcheck-waiter-278t56.log`
  mtime **17:44:59Z trong S1** — nội dung là MARKER-HOLD/SKIP notice + 11 PASS trước
  marker (suite tự chặn đúng thiết kế), stdout không redirect vào cây repo.
  Ứng viên caveat theo tiền lệ (n)-277 (0 F), parent phán; không giấu, không sửa mtime.
  Ngoài file đó: mọi ghi của T56 đều trước marker 17:44:08Z hoặc sau GO 18:15:29Z;
  watcher gen 35 log bị nuốt trong cửa (119 dòng, W1-SKIP-SUMMARY 18:15:47Z).
- W1 không mở tính tới lúc chốt; nếu W1 mở sau khi T56 nộp, mtime LIMITS/.done/paths
  đối chiếu marker attempt thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG)
- **#86: #266 → #267, 17:32:23Z** (3m28s trước đợt mở; #266 sống 8.487 s;
  boot_id e5d35a51…; kernel giữ nguyên). Nhịp: #85→#86 2h21m27s.
  Không reboot giữa đợt tính tới lúc chốt. Nguyên nhân chưa xác minh.

## §9. ĐỐI CHIẾU CHÉO (đã nộp LIMITS +.done lúc T56 chốt)
- **P1/P2/P3/P4/T01/T1/T2/T5/T7/T8-278 đã nộp.** P3 DECODE/GO khớp §7 từng số;
  T8 harness/O8 khớp §5 từng exit (webkit 2/2, chromium 21/21, gate harness-6/6,
  POSTBOOT #267 chưa PASS 0/6 lib — khớp §2.2). T4/T9 chưa nộp lúc chốt — T10 đối chiếu.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-79f32260 (787 B/`a08e6fdf`) trong `round278-t56/`, viết 18:18Z gate CLEAR.
- `replay-watch-278.log` gen 35 (đang ghi); STALL-OBSERVED 18:15:47Z;
  selfcheck-e5d35a51 990 B/`e31a29a1` lib 0/6.
- O8: `o8-278t56.log` 13.325 B/`44d4d573`; JSON webkit att1 1.512 B, att2 678 B,
  chromium 12.620 B; lock hold 576 s. T8 O8 DONE 18:47:36Z webkit1=2 webkit2=2 chromium=0.
- STALE/prune: prune-candidates/deleted/time (queue 95, 0 xóa); stale re-check 18:58:13Z.
- Suites: 29/21/9/16 = 75/0/0 (log trong `smoke/test-*-278t56.log`).
- Bundle Bi4c_brg 1.863.273 B/`0afdb30f`; preview.tsx `91146d94`; styles.css `6252a9a3`.

## §11. SỐ NỘP
- Nộp trước FREEZE ~19:35:51Z. POSTBOOT #266 PASS FINAL (caveat đuôi mù);
  #267 FAIL/STALL QUAN SÁT (dpkg 2, lib 0/6, STALL-OBSERVED — chưa FINAL).
- Watcher gen 34 ngừng ghi 16:41:48Z, gen 35 đang chạy trên #267; khoảng không-watcher 57m19s.
- O8 cross-check 1/3 khớp T8 từng exit (webkit 2/2, chromium 21/21); harness T8 5/5.
- STALE GIỮ 29; prune-146 0 xóa queue 95. Suites 75/0/0. DECODE P3 đề xuất GIỮ 302;
  T56 tự báo 1 ứng viên caveat (1 log suite trong S1). W1 không mở tính tới lúc chốt.
- 3 cờ: (1) `docs/PHASE9_ROUND278_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round278-t56.txt`.
