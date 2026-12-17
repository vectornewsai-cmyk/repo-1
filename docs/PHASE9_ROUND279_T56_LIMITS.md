# PHASE9_ROUND279_T56_LIMITS.md — T56 đợt 279: POSTBOOT / watcher / STALE / O8 / suites

Đợt 279 mở 20:35:51Z 11/12/2026 (03:35:51 +07 12/12); hạn cứng 23:35:51Z; FREEZE ~22:35:51Z.
Neo đợt 278 ĐÃ ĐÓNG (parent, KHÔNG SẠCH, chuỗi sạch dừng #52): r278 = 14/33/33/30;
204–278 = 958/3.665/3.411/3.364. Aggregate 278: 46.261 B / md5 `f27969a7`. (q) parent-278 = 89.
Đã đọc aggregate 278 §14.2 (g)/(m)/(q) + LIMITS T56-278 trước khi làm.
Boot lúc mở #269: btime 1797021113 = 20:31:53Z (reboot #88, 3m58s trước khi đợt mở);
boot_id `1fec3d06-4dcc-441b-87ed-747bb9e39aec`; kernel 7.0.0-56-generic GIỮ — tự xác minh trực tiếp.
#267/#268 đã chết trước khi đợt mở; reboot #89 giữa đợt 21:34:57Z (#269→#270,
boot_id `991811fd-7902-4bea-9a2d-07643f51ebdc`, btime 1797024897) — xem §2.4/§8.
DECODE-279 (P3): marker 20:44:26Z, driver 20:47:31Z, **GO 21:20:02Z** (5/5 OK att1:
long/normal-a/b/c/d, không reboot trong cửa). W1: KHÔNG MỞ tính tới lúc T56 chốt (~22:24Z).
KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, không binary trong batch.
Mọi lần ghi của T56 đều có gate-check `|| exit 1` thật sự ngay trước, TRỪ sự cố suites §7
(1 log suite mtime trong cửa DECODE do script tự ghi — tự báo ứng viên caveat, parent phán).
KHÔNG redirect stdout vào cây repo (bài học F-277).

## §1. TÓM TẮT
- **POSTBOOT: #267 = FAIL/STALL FINAL** (chết theo reboot #87; dpkg 2 dòng suốt đời,
  lib 0/6, STALL-OBSERVED 278); **#268 = KHÔNG PASS FINAL — không đủ bằng chứng**
  (sống 19:37:36Z→20:31:53Z = 3.257 s, không watcher/selfcheck/poll nào; chỉ dấu vết
  gián tiếp cache apt 180 .deb mtime thư mục 19:43:49Z; tiền lệ #250 đợt 270);
  **#269 = PASS FINAL** (replay xong trong cửa DECODE: dpkg 1.569/`01d74205`, gst_sys 269,
  cache 180, lists 71; gen 36 REPLAY_DONE + poll0 exit=0 21:20:04Z sau GO; selfcheck
  21:22:31Z lib 6/6; chết theo reboot #89 21:34:57Z, sống 3.784 s);
  **#270 (hiện tại) = FAIL/STALL QUAN SÁT** — dpkg 2 dòng từ startup 21:36:01Z tới lúc chốt
  (~22:24Z, boot+~49m), cache 0, lists 3, gst_sys 0, selfcheck lib **0/6** 22:09:47Z,
  STALL-OBSERVED 21:50:23Z (frozen 862 s). Chưa FINAL, còn sống; T56-280 phán FINAL.
  #266/#265/#264 PASS FINAL + #263/#261 FAIL FINAL + #262/#260/#259/#258 PASS FINAL giữ nguyên.
- **Watcher: gen 35** chết theo reboot #87 (poll cuối 19:37:39Z trên #267);
  **gen 36** (pid 10278, spawn 20:39:20Z trên #269) REPLAY_DONE sau GO, poll cuối
  21:35:18Z, chết theo reboot #89; **gen 37** (pid 8450, spawn 21:42:16Z trên #270)
  ĐANG CHẠY, poll `2/f85643aa` ổn định, STALL-OBSERVED 21:50:23Z.
  Khoảng không-watcher (poll ghi được): 19:37:39Z → 20:39:20Z = **61m41s** (gồm đuôi
  #267 + toàn bộ #268 + đầu #269); 21:35:18Z → 21:42:16Z = **6m58s** (đầu #270).
- **O8 cross-check: 0/3 run ở cả hai lane — KHỚP T8 từng số gate.** T8 harness ALL DONE
  21:52:41Z (webkit 84l10=0 85m4=1 86n2=-1; chromium 0/0/0 — chạy trên cả #269 lẫn #270
  sau reboot #89); T8 O8 gate poll 1–10 (21:58:49Z→22:07:51Z) postboot=0 (none),
  gst_so=269 (debroot), inspect=0, dpkg=2 → không chạy O8, nhả lock 22:08:38Z (hold 589 s).
  T56 (SAU T8, đúng thứ tự lane): gate poll 1–14 (22:09:55Z→22:22:56Z) **postboot=0,
  gst_so=269, gst_deb=269, inspect=0, dpkg=2 — khớp T8 từng số**; driver T56 chờ gate
  tối đa 45 phút nên T56 chủ động dừng driver 22:23:32Z để kịp FREEZE (lock nhả sạch,
  hold 818 s, log đã copy) — O8 không chạy vì POSTBOOT #270 chưa PASS (stall), không
  phải lỗi driver. Chuẩn FULL PASS/chuỗi O8 thuộc T8/parent phán, T56 không phán chuỗi.
  Bundle dist mới `index-CALLX-R9.js` 1.863.044 B / md5 `036751f1` (mtime 20:41:40Z);
  preview.tsx md5 `27b6205a` (đổi từ `91146d94`), styles.css `6252a9a3` giữ nguyên.
- **STALE: GIỮ 29** (lần 1: orphans 30 − 1 hold T8 đang chạy = 29 thật;
  lần 2 sau O8: ACQ 1.604/REL 1.574/orphans 30, 1 possible-running <1h → 29 thật).
  Prune-146: 0 candidate, 0 xóa; queue 97 → 97; overdue (>168h) 36.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + waiter-glob 21/0/0 +
  o8gate-glob 9/0 chạy trước marker; bootcheck-waiter lần đầu 11/0/4 SKIP MARKER-HOLD
  → chạy lại sau GO 16/0/0).
- **Harness 5 pha: KHÔNG CHẠY LẠI** (T8 ALL DONE 21:52:41Z, xem §5.2).
- **DECODE-279: cửa P3 marker 20:44:26Z, driver 20:47:31Z, GO 21:20:02Z.**
  **T56 tự báo ứng viên caveat:** 1 log suite (bootcheck) ghi trong cửa DECODE do
  script tự ghi khi marker lên giữa chừng — nội dung chỉ là MARKER-HOLD/SKIP,
  stdout KHÔNG redirect vào cây repo. Parent phán (tiền lệ caveat 0 F (n)-277/278).
- **F mới của T56 đợt này: 1 ứng viên caveat tự báo (trên), chờ parent.**

## §2. POSTBOOT
### §2.1. Boot #267 — FAIL/STALL FINAL (chết theo reboot #87)
- btime 1797010343 = 17:32:23Z; boot_id `e5d35a51-1acd-4b96-956c-f88ba71f604b`;
  sống 7.513 s (17:32:23Z → 19:37:36Z).
- Bằng chứng 278: dpkg.log đứng 2 dòng từ startup 17:35:41Z tới poll cuối gen 35
  19:37:39Z, cache 0, lists 5, gst_sys 0, selfcheck lib 0/6, STALL-OBSERVED
  18:15:47Z (frozen 2.406 s). Replay không chạy suốt đời boot.
- Verdict: `round279-t56/POSTBOOT_FINAL-e5d35a51-T56-279.txt` 421 B / `9172b26b`.
### §2.2. Boot #268 — KHÔNG PASS FINAL, không đủ bằng chứng (chết theo reboot #88)
- btime 19:37:36Z; boot_id `afd2460e-b2cb-497c-9be3-041fd24e4cca`;
  sống 3.257 s (19:37:36Z → 20:31:53Z); kernel GIỮ.
- Không watcher/selfcheck/poll nào trên #268 (sinh sau FREEZE 278, chết trước khi
  đợt 279 mở); dpkg.log đã reset theo #269. Dấu vết gián tiếp duy nhất: thư mục
  cache apt mtime 19:43:49Z và 180 .deb hiện diện khi #269 mở (cache 0 trên #267) —
  replay có thể đã tải gói trên #268 nhưng không có bằng chứng cài xong/lib 6/6.
- Theo tiền lệ #250 (đợt 270): không đủ bằng chứng thì KHÔNG PASS, đã đóng.
- Verdict: `round279-t56/POSTBOOT_FINAL-afd2460e-T56-279.txt` 596 B / `bf04d501`.
### §2.3. Boot #269 — PASS FINAL (chết theo reboot #89 giữa đợt)
- btime 1797021113 = 20:31:53Z; boot_id `1fec3d06-4dcc-441b-87ed-747bb9e39aec`;
  sống 3.784 s (20:31:53Z → 21:34:57Z). Startup dpkg 20:35:41Z (2 dòng);
  gen 36 spawn 20:39:20Z init_lines=2 cache=180 lists=3 gst_sys=0, apt đang chạy.
- Replay xong trong cửa DECODE: poll đầu tiên sau GO 21:20:04Z dpkg **1.569** dòng
  md5 `01d74205`, gst_sys **269**, cache 180, lists **71**; REPLAY_DONE + postboot
  poll0 **exit=0** 21:20:04Z; W1-SKIP-SUMMARY 132 dòng poll bị nuốt trong cửa.
- Selfcheck 21:22:31Z (`smoke/selfcheck-postboot-279t56-boot1fec3d06.txt` 929 B /
  `610467ec`): lib **6/6**, gst-inspect CÓ, plugin dir 269, libgst* 79, dpkg 1.569,
  cache 180, lists 71, Balloon 3.696.216 kB.
- Verdict: `round279-t56/POSTBOOT_FINAL-1fec3d06-T56-279.txt` 412 B / `125e2e51`.
### §2.4. Boot #270 (hiện tại) — FAIL/STALL QUAN SÁT, chưa FINAL
- btime 1797024897 = 21:34:57Z; boot_id `991811fd-7902-4bea-9a2d-07643f51ebdc`; kernel GIỮ.
  Startup dpkg 21:36:01Z (2 dòng); gen 37 spawn 21:42:16Z init_lines=2
  init_md5=`f85643aa` cache=0 lists=3 gst_sys=0, apt rỗng — replay chưa chạy.
- **STALL-OBSERVED 21:50:23Z** (boot_age 926 s, frozen 862 s, MONITOR-ONLY không repair).
- Selfcheck 22:09:47Z (`smoke/selfcheck-postboot-279t56-boot991811fd.txt` 674 B /
  `61796e56`): lib **0/6**, gst-inspect VẮNG, plugin dir 0, libgst* 0, dpkg 2,
  cache 0, lists 3. Tới lúc chốt (~22:24Z, boot+~49m): dpkg vẫn 2 dòng.
  #270 còn sống — FINAL thuộc T56-280; nếu replay chạy muộn thì verdict đổi theo bằng chứng.
### §2.5. Boot cũ — giữ nguyên
- #266/#265/#264 PASS FINAL, #263/#261 FAIL FINAL, #262/#260/#259/#258 PASS FINAL
  (parent (g)-278). Không phán lại.

## §3. WATCHER
- **Gen 35** (pid 11550, #267): poll cuối 19:37:39Z, chết theo reboot #87.
- **Gen 36** (pid 10278, spawn 20:39:20Z trên #269, gate PASS 2/2, ps kiểm trước spawn
  không watcher nào chạy): START init_lines=2 cache=180 lists=3 gst_sys=0;
  REPLAY_DONE + poll0 exit=0 21:20:04Z sau GO; poll cuối 21:35:18Z
  `1569/01d74205`, chết theo reboot #89, không END.
- **Gen 37** (pid 8450, spawn 21:42:16Z trên #270, gate PASS 2/2): START
  init_lines=2 cache=0 lists=3 gst_sys=0; poll ổn định `2/f85643aa`;
  STALL-OBSERVED 21:50:23Z; END 23:35:51Z. Log `round279-t56/replay-watch-279.log`
  (gen 36 + gen 37 cùng file, đang ghi tiếp).
- Khoảng không-watcher (poll ghi được): 19:37:39Z → 20:39:20Z = **61m41s**;
  21:35:18Z → 21:42:16Z = **6m58s**.

## §4. KIT round279-t56
- Copy scripts từ round278-t56 (chỉ scripts, bỏ artifact chạy); re-baseline
  EXPECT_BOOT #269 (1fec3d06/1797021113) rồi #270 (991811fd/1797024897) sau reboot #89;
  giờ mở 20:35:51, FREEZE 22:35:51, hạn cứng 23:35:51. Gate-check/phase-gate/
  marker-gate/wait-gate/watcher W1_PATHS bổ sung round279 bên cạnh round278 + lịch sử;
  o8-driver glob POSTBOOT bổ sung round279-t56/t5 + round278-t56/t5 (hai danh sách
  đồng nhất, o8gate-glob 9/0 xác nhận); header replay-watch viết lại cho 279/gen 36.
  Bounds prune-146 cả hai dạng: OPEN 20:35:51, CLOSE 23:35:51,
  LO/HI 04/12 20:35:51 / 23:35:51 + find-strings khớp, assert qua
  (lần chạy đầu assert LO/HI cũ bắt được lỗi kit, đã sửa + chạy lại sạch).

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check — 0/3 run ở cả hai lane, khớp từng số gate (SAU T8)
- Bundle: `index-CALLX-R9.js` **1.863.044 B / md5 `036751f14ba9ece8dc9a7db633b68522`**
  (mtime 20:41:40Z; thay Bi4c_brg của 278); preview.tsx `27b6205a`, styles.css
  `6252a9a3` giữ. Driver chạy vite dev (source).
- Thứ tự: T8 harness ALL DONE 21:52:41Z → T8 O8 lock 21:58:49Z port 5560, gate
  poll 1–10 postboot=0/gst_so=269/inspect=0/dpkg=2, nhả 22:08:38Z (hold 589 s,
  O8 không chạy) → T56 gate PASS 2/2 22:09:54Z, lock t56-round279 port 5560.
- **Kết quả T56:** BOOT-CHECK-OK (#270); O8-GATE poll 1–14 (22:09:55Z→22:22:56Z)
  postboot=0 (none), gst_so=269, gst_deb=269, inspect=0, dpkg=2 — **khớp T8 từng số**.
  Driver chờ gate tối đa 45 phút; T56 dừng driver chủ động 22:23:32Z để kịp FREEZE
  (lock nhả sạch hold 818 s, `o8-279t56.log` 2.766 B / `935f60fe` đã copy).
  O8 0/3 run ở cả hai lane vì POSTBOOT #270 stall (lib 0/6) — parent/T8 phán chuỗi.
### §5.2. Harness 5 pha — không chạy lại
- T8 ALL DONE 21:52:41Z: webkit 84l10=0 **85m4=1** 86n2=-1; chromium 84l10=0
  85m4=0 86n2=0 (harness chạy xuyên reboot #89: 84l10 webkit xong trên #269
  21:25:32Z, chạy lại trên #270 21:40:42Z).
### §5.3. Suites — 75/0/0 (một suite chạy lại sau GO)
- fail-loud **29/0/0** (20:40:05Z, trước marker); waiter-glob **21/0/0**
  (boot test=1fec3d06, xong 20:44:12Z, trước marker 20:44:26Z); o8gate-glob
  **9/0** (20:44:19Z); bootcheck-waiter lần đầu 11/0/4 SKIP MARKER-HOLD
  → chạy lại sau GO **16/0/0** (21:22:26Z). Tổng **75 PASS / 0 FAIL / 0 SKIP**.
  Stdout suites KHÔNG redirect vào cây repo (bài học F-277 đã áp).

## §6. STALE / PRUNE-146
- Lần 1 (21:23:31Z): ACQ 1.596/REL 1.566/orphans 30, running holds 1
  (t8-round279 acquire 21:21:39Z port 5390, harness đang chạy) → **STALE thật 29**.
- Prune-146 (21:23:32Z): bounds OK (04/12 20:35:51 → 23:35:51); queue 97 → 97;
  candidates 0 (python [] = find []); overdue 36; DELETED 0.
- Lần 2 (22:23:44Z, sau O8, --stale-only): ACQ 1.604/REL 1.574/orphans 30,
  possible-running 1 (t8-round279 21:25:47Z port 5490, <1h), newest REL
  t56-round279 hold 818 s → **STALE GIỮ 29 qua 279**.

## §7. DECODE-279 / W1 (đối chiếu P3 — số F do P3/T10/parent quyết)
- Cửa P3: marker 20:44:26Z, driver 20:47:31Z, GO **21:20:02Z** (5/5 OK att1,
  không reboot trong cửa; reboot #89 xảy ra 21:34:57Z sau GO).
- **T56 tự báo:** bootcheck-waiter spawn 20:44:19Z (gate PASS lúc đó) chạy xuyên
  marker 20:44:26Z; script tự ghi log suite trong cửa — nội dung là
  MARKER-HOLD/SKIP + 11 PASS trước marker (suite tự chặn đúng thiết kế),
  stdout không redirect vào cây repo. Ứng viên caveat theo tiền lệ (n)-277/278
  (0 F), parent phán; không giấu, không sửa mtime. Ngoài file đó: mọi ghi của
  T56 đều trước marker 20:44:26Z hoặc sau GO 21:20:02Z; watcher gen 36 log bị
  nuốt trong cửa (132 dòng, W1-SKIP-SUMMARY 21:20:05Z).
- W1 không mở tính tới lúc chốt; nếu W1 mở sau khi T56 nộp, mtime
  LIMITS/.done/paths đối chiếu marker attempt thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG)
- **#88: #268 → #269, 20:31:53Z** (3m58s trước đợt mở; #268 sống 3.257 s;
  boot_id 1fec3d06…; kernel giữ nguyên). Nhịp: #87→#88 54m17s.
- **#89: #269 → #270, 21:34:57Z** (giữa đợt, sau GO; #269 sống 3.784 s;
  boot_id 991811fd…; kernel giữ nguyên; giết watcher gen 36 + harness T8 đang chạy).
  Nhịp: #88→#89 1h03m04s. Nguyên nhân chưa xác minh.

## §9. ĐỐI CHIẾU CHÉO (đã nộp LIMITS +.done lúc T56 chốt)
- **12/12 lane còn lại đã nộp** (P1/P2/P3/P4/T01/T1/T2/T4/T5/T7/T8/T9).
  T8 harness/O8-gate khớp §5 từng số (postboot=0, gst 269, inspect 0, dpkg 2,
  preview.tsx `27b6205a`); P3 DECODE/GO khớp §7. Chi tiết từng lane thuộc T10 đối chiếu.

## §10. EVIDENCE
- Verdicts: POSTBOOT_FINAL-e5d35a51 (421 B/`9172b26b`), -afd2460e (596 B/`bf04d501`),
  -1fec3d06 (412 B/`125e2e51`) trong `round279-t56/`, viết gate CLEAR.
- `replay-watch-279.log` gen 36 (REPLAY_DONE 21:20:04Z) + gen 37 (STALL 21:50:23Z);
  selfcheck-1fec3d06 929 B/`610467ec` lib 6/6; selfcheck-991811fd 674 B/`61796e56` lib 0/6.
- O8: `o8-279t56.log` 2.766 B/`935f60fe`, gate poll 1–14 postboot=0, lock hold 818 s;
  T8 O8 gate poll 1–10 cùng số, hold 589 s. Harness T8 ALL DONE 21:52:41Z.
- STALE/prune: prune-candidates/deleted/time (queue 97, 0 xóa); stale re-check 22:23:44Z.
- Suites: 29/21/9/16 = 75/0/0 (log trong `smoke/test-*-279t56.log`).
- Bundle CALLX-R9 1.863.044 B/`036751f1`; preview.tsx `27b6205a`; styles.css `6252a9a3`.

## §11. SỐ NỘP
- Nộp trước FREEZE ~22:35:51Z. POSTBOOT #267 FAIL/STALL FINAL; #268 KHÔNG PASS
  FINAL (không đủ bằng chứng); #269 PASS FINAL; #270 FAIL/STALL QUAN SÁT (dpkg 2,
  lib 0/6, STALL-OBSERVED — chưa FINAL).
- Watcher gen 36 chết theo #89, gen 37 đang chạy trên #270;
  khoảng không-watcher 61m41s + 6m58s.
- O8 cross-check 0/3 run khớp T8 từng số gate; harness T8 webkit 85m4=1 còn lại 0/-1.
- STALE GIỮ 29; prune-146 0 xóa queue 97. Suites 75/0/0. DECODE GO 21:20:02Z;
  T56 tự báo 1 ứng viên caveat (1 log suite trong cửa). W1 không mở tính tới lúc chốt.
- 3 cờ: (1) `docs/PHASE9_ROUND279_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round279-t56.txt`.
