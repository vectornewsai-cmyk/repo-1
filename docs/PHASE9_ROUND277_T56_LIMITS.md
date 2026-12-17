# PHASE9_ROUND277_T56_LIMITS.md — T56 đợt 277: POSTBOOT / watcher / STALE / O8 / suites

Đợt 277 mở 14:35:51Z 11/12/2026 (21:35:51 +07); hạn cứng 17:35:51Z; FREEZE ~16:35:51Z.
Neo đợt 276 ĐÃ ĐÓNG (parent, KHÔNG SẠCH, chuỗi sạch dừng #52): r276 = 14/33/33/30;
204–276 = 930/3.599/3.351/3.304. Aggregate 276: 47.614 B / md5 `fea28d53`. (q) parent-276 = 85.
Đã đọc aggregate 276 §14.2 (g)/(m)/(q) + LIMITS T56-276 trước khi làm.
Boot lúc mở #265: btime 1796999699 = 14:34:59Z (reboot #84, 52 s trước khi đợt mở);
boot_id `04d6cb04-1ded-4095-b59a-3db2c07b84c9`; kernel 7.0.0-56-generic GIỮ — tự xác minh trực tiếp.
**Reboot #85 giữa DECODE: 15:10:56Z → boot #266** (`79f32260-32b3-4ff2-966d-f67166648a1d`,
btime 1797001856) — giết watcher gen 33 + driver DECODE đoạn 1; P3 chạy lại driver đoạn 2.
DECODE-277 (P3): marker 14:43:54Z, smoke done 14:46:12Z, driver đoạn 1 14:47:16Z trên #265
(long/a OK, reboot cắt pass b), đoạn 2 15:12:10Z trên #266, **GO 15:41:48Z** (5/5 OK att1 đoạn 2).
W1: KHÔNG MỞ lần nào tính tới lúc T56 chốt (~16:10Z) — kiểm trực tiếp + gate-check PASS mọi lần ghi.
KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, không binary trong batch.
Mọi lần ghi của T56 đều có gate-check `|| exit 1` thật sự ngay trước, TRỪ sự cố suites §7
(2 log suite bị redirect ghi trong S1 — tự báo ứng viên F, parent phán).

## §1. TÓM TẮT
- **POSTBOOT: #263 = FAIL FINAL** (chết theo #83; 276 ghi FAIL QUAN SÁT — verdict file mới);
  **#264 = PASS FINAL** (chết theo #84; bằng chứng T4 poll 68 poll postboot_exit=0/dpkg 1.569,
  caveat đuôi mù 20m18s, không watcher T56 trên #264);
  **#265 = PASS FINAL (caveat)** (chết theo #85 giữa DECODE; dpkg 1.569/gst 269 đọc trực tiếp,
  không poll0 vì watcher bị nuốt trong DECODE rồi chết theo reboot);
  **#266 (hiện tại) = PASS QUAN SÁT** (replay mẫu chuẩn 1.569/269/213/37, poll0 exit=0
  15:42:20Z, selfcheck 6/6 — chưa FINAL, còn sống). #262 PASS FINAL + #261 FAIL FINAL +
  #260/#259/#258 PASS FINAL giữ nguyên.
- **Watcher: gen 32** (pid 8496, #263) poll cuối 13:10:44Z không END — chết theo reboot #83;
  **gen 33** (pid 6768, spawn 14:38:39Z trên #265) poll cuối ghi được 14:43:47Z rồi bị cửa
  DECODE nuốt, chết theo reboot #85; **gen 34** (pid 16819, spawn 15:42:20Z trên #266 sau GO)
  ĐANG CHẠY, REPLAY_DONE + poll0 exit=0 ngay khi spawn. Khoảng không-watcher:
  13:10:44Z → 14:38:39Z = **1h27m55s** (toàn bộ đời #264 + đầu #265) và
  14:43:47Z (poll cuối gen 33) → 15:42:20Z (gen 34) = **58m33s** (gồm cửa DECODE + reboot #85;
  gen 33 còn sống tới 15:10:56Z nhưng log bị nuốt).
- **O8 cross-check: 3/3 PASS trên #266** — WebKit att1 21/21 (exit 16:07:38Z), att2 21/21
  (16:08:48Z), Chromium 21/21 (16:09:51Z); **O8 DONE 16:09:51Z webkit1=0 webkit2=0 chromium=0.**
  SAU T8 verify (harness ALL DONE 16:00:17Z 5/5 exit=0; T8 O8 DONE 16:05:10Z
  webkit1=**1** webkit2=0 chromium=0 — att1 20/21, E0 FAIL websocket refused, att2 + chromium
  21/21) — thứ tự đúng thiết kế lane. Gate cả hai poll=1 qua poll-PASS của chính T56
  (t5-postboot-poll0-79f32260.log), gst_so=269/inspect=1.624/dpkg=1.569 KHỚP từng số;
  att2/chromium 21/21 khớp; KHÁC duy nhất att1 (T56 21/21 vs T8 20/21 E0) — cross-check cho
  thấy E0 của T8 là nhiễu websocket thoáng qua, không hồi quy. Bundle dist mới
  `index-Hc_mF8-U.js` 1.862.418 B / md5 `ec41680e` (P1 build 14:42:11Z);
  preview.tsx md5 `ba5d29b9`, styles.css `6252a9a3` giữ nguyên.
- **STALE: GIỮ 29** (lần 1: orphans 30 − 1 hold T8 đang chạy = 29 thật; lần 2 sau O8:
  ACQ 1.586/REL 1.557/orphans 29, running 0). Prune-146: 0 candidate, 0 xóa;
  queue 93 → 93; overdue (>168h) 36.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + waiter-glob 21/0/0 chạy trước
  marker; bootcheck-waiter 16/0/0 + o8gate-glob 9/0 chạy lại sau GO — lần đầu bị marker
  DECODE chặn giữa chừng, xem §7).
- **Harness 5 pha: KHÔNG CHẠY LẠI** (T8 run trên #266, ALL DONE 16:00:17Z: 5/5 exit=0
  HOÀN CHỈNH, webkit 86n2=-1 skip thiết kế — xem §5.2).
- **DECODE-277: P3 đề xuất 300 → 302** (2 nguyên nhân P1+P4 trong S1; parent quyết).
  **T56 tự báo ứng viên F:** 2 log suite (bootcheck + o8gate) mtime 14:44:07Z trong S1
  [14:43:54Z, 14:46:12Z] do redirect của lệnh suites đang chạy khi marker lên — nội dung
  chỉ là thông báo MARKER-HOLD/gate-FAIL, nhưng file có ghi trong cửa. Parent phán.
- **F mới của T56 đợt này: 1 ứng viên tự báo (trên), chờ parent.**

## §2. POSTBOOT
### §2.1. Boot #263 — FAIL FINAL (chết theo reboot #83)
- btime 1796988626 = 11:30:26Z; boot_id `1dedbcc6-6fa4-4524-b496-597a6d432450`; sống 5.998 s.
- Bằng chứng T56-276 + parent (g)-276 FAIL QUAN SÁT: dpkg 1.729 dòng / md5 `8013112c`,
  cache 203, lists 30, gst_sys 119; poll0 exit=1 12:22:26Z (thiếu libEGL.so.1 + 4 package);
  selfcheck lib 5/6; gen 32 poll ổn định `1729/8013112c` tới poll cuối 13:10:44Z, không END.
  T5-277 Replay #263 FAIL FINAL corroborate từng số (97 poll ổn định).
- Verdict: `round277-t56/POSTBOOT_FINAL-1dedbcc6-T56-277.txt` 577 B / `892e0002` / 15:44Z.
### §2.2. Boot #264 — PASS FINAL (chết theo reboot #84; caveat đuôi mù)
- btime 13:10:24Z; boot_id `9ce9044c-dedf-496c-8736-857765cdcf67`; sống 5.075 s
  (13:10:24Z → 14:34:59Z). KHÔNG watcher T56 trên #264 (gen 32 chết theo #83, gen 33 spawn
  trên #265) — bằng chứng từ T4-276: poll dpkg_lines 2 → 73 (#136) → 1.449 (#139) →
  **1.569 (#141, 13:24:29Z)**; **68 poll liên tiếp #141–#208 postboot_exit=0 +
  dpkg_lines=1569** tới 14:14:41Z; poll0 T4 i2-141 816 B / `5b1d1fe8` KET LUAN DU DIEU KIEN,
  gst hệ thống 269, đủ 13 package. Mẫu chuẩn đứng vững 50m12s poll.
- Caveat: đuôi mù 14:14:41Z → 14:34:59Z (20m18s) không quan sát (T4 hết hạn chờ 14:15Z);
  T5-277 Replay #264 KHÔNG QUAN SÁT (sampler) — khác trục với POSTBOOT poll của T4.
- Verdict: `round277-t56/POSTBOOT_FINAL-9ce9044c-T56-277.txt` 620 B / `99ae2265` / 15:44Z.
### §2.3. Boot #265 — PASS FINAL (caveat; chết theo reboot #85 giữa DECODE)
- btime 1796999699 = 14:34:59Z; boot_id `04d6cb04-1ded-4095-b59a-3db2c07b84c9`; sống 2.157 s.
- Gen 33 quan sát đầu replay: START 14:38:39Z init dpkg 2 dòng (startup 14:35:46/47Z,
  cache 214, lists 3, gst_sys 0, apt=[826]); poll 14:43:16Z lists 28 apt/dpkg đang chạy;
  poll cuối ghi được 14:43:47Z dpkg 73 / md5 `02e1cb2f` — rồi marker DECODE 14:43:54Z nuốt log.
- T56 đọc trực tiếp 14:52:39Z: **dpkg.log 1.569 dòng, entry cuối libc-bin 2.39-0ubuntu8.13
  14:51:30Z (boot+16m31s), gst_sys 269, cache 211, lists 28** — mẫu chuẩn như #262/#264/#266.
- Caveat: KHÔNG poll0/selfcheck sau replay (watcher bị nuốt trong DECODE, chết theo reboot
  #85 trước GO 15:41:48Z); không cờ POSTBOOT_PASS ghi. Verdict dựa trên dpkg/gst đọc trực tiếp.
- Verdict: `round277-t56/POSTBOOT_FINAL-04d6cb04-T56-277.txt` 700 B / `0ffa1ed5` / 15:44Z.
### §2.4. Boot #266 (hiện tại) — PASS QUAN SÁT, chưa FINAL
- btime 1797001856 = 15:10:56Z; boot_id `79f32260-32b3-4ff2-966d-f67166648a1d`; kernel GIỮ.
  Startup dpkg 15:11:46/47Z (boot+50/51 s); lúc kiểm 15:24Z dpkg 2 dòng, cache 211, lists 3,
  gst_sys 0 (replay chưa chạy, DECODE đang chạy — không spawn watcher trong cửa).
- Replay xong trong cửa DECODE: dpkg **1.569 dòng**, entry cuối libc-bin 15:30:49Z
  (boot+19m53s), gst_sys 269. Gen 34 spawn sau GO 15:42:20Z: init_lines=1569
  init_md5=`0601b07b` cache=213 lists=37 gst_sys=269 → REPLAY_DONE + **poll0 exit=0**
  15:42:20Z (`t5-postboot-poll0-79f32260.log` 816 B / `8d2f886d`: PASS libs, gst 269/269,
  đủ 13 package, KET LUAN DU DIEU KIEN) + OBSERVE-ONLY (MONITOR_ONLY, không ghi cờ).
- Selfcheck 15:44:13Z (`smoke/selfcheck-postboot-277t56-boot79f32260.txt` 929 B / `05ba9401`):
  lib 6/6, GST inspect 1.624, plugin dir 269, libgst* 79, dpkg 1569, cache 213, lists 37,
  MemAvailable 609 MB, Balloon 3.641.872 kB; gst-plugin-scanner VẮNG, gst-inspect CÓ.
- Ổn định: gen 34 poll `1569/0601b07b` liên tục 15:42:20Z → lúc chốt. Route O8 mở qua
  poll-PASS này (T8 + T56 cùng dùng, §5.1). #266 còn sống — FINAL khi chết (T56-278).
### §2.5. Boot cũ — giữ nguyên
- #262 PASS FINAL, #261 FAIL FINAL, #260/#259/#258 PASS FINAL (parent (g)-276). Không phán lại.

## §3. WATCHER
- **Gen 32** (pid 8496, spawn 11:39:12Z trên #263): poll cuối 13:10:44Z, không END —
  chết theo reboot #83 (timestamp poll cuối sau btime #264 ghi sổ 20 s — bất thường
  timestamp 18–22 s T5-277 cũng ghi; không đổi verdict).
- **Gen 33** (pid 6768, spawn 14:38:39Z trên #265, gate PASS 2/2, ps kiểm trước spawn
  không watcher nào chạy): START init_lines=2 cache=214 lists=3 gst_sys=0; poll tới
  14:43:47Z (dpkg 73) rồi cửa DECODE nuốt; chết theo reboot #85 15:10:56Z, không END.
- **Gen 34** (pid 16819, spawn 15:42:20Z trên #266 sau DECODE GO, gate PASS 2/2):
  REPLAY_DONE + poll0 exit=0 ngay khi spawn; poll ổn định `1569/0601b07b`; END 17:35:51Z.
  Log chung `round277-t56/replay-watch-277.log` (73 dòng lúc kiểm 16:10Z, đang ghi tiếp).
- Khoảng không-watcher: 13:10:44Z → 14:38:39Z = 1h27m55s; poll-ghi được
  14:43:47Z → 15:42:20Z = 58m33s (gen 33 sống tới 15:10:56Z nhưng log bị nuốt trong DECODE).

## §4. KIT round277-t56
- Copy scripts từ round276-t56 (chỉ scripts, bỏ artifact chạy) + sed 276→277;
  re-baseline EXPECT_BOOT #265 lúc copy, rồi **#266 sau reboot #85** (o8-driver/run-webkit/
  run-webkit-5pha/run-chromium: 79f32260/1797001856); giờ mở 14:35:51, FREEZE 16:35:51,
  hạn cứng 17:35:51. Gate-check/phase-gate/watcher W1_PATHS bổ sung round276 bên cạnh
  round277 + round275/274; o8-driver glob POSTBOOT bổ sung round276-t56/t5 (hai danh sách
  đồng nhất, o8gate-glob 9/0 xác nhận); header replay-watch viết lại cho 277/gen 33
  (gen 34 spawn lại cùng script sau reboot — header ghi gen 33, log START ghi pid/boot thật).
- Bounds prune-146 cả hai dạng: OPEN 14:35:51, CLOSE 17:35:51, LO/HI 04/12 14:35:51 /
  17:35:51 + find-strings khớp, assert qua.

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check — 3/3 PASS trên #266 (SAU T8, đúng thứ tự lane)
- Bundle: `index-Hc_mF8-U.js` **1.862.418 B / md5 `ec41680ed970c9fe7257f3068af10cda`**
  (mtime 14:42:11Z, P1 build trong đợt; thay CFSnJYnR của 276); preview.tsx `ba5d29b9`
  (đổi từ `230e9209`), styles.css `6252a9a3` giữ. Driver chạy vite dev (source).
- Thứ tự: T8 harness ALL DONE 16:00:17Z → T8 O8 DONE 16:05:10Z (webkit1=1 att1 20/21
  E0 websocket, att2 21/21, chromium 21/21; gate poll-PASS T56 16:00:44Z) →
  T56 gate PASS 2/2 16:06:34Z, lock t56-round277 port 5560, nhả 16:09:51Z (hold 197 s).
- **Kết quả:** BOOT-CHECK-OK (#266); O8-GATE poll=1 postboot=1 (poll-PASS (iii)),
  gst_so=269, inspect=1.624, dpkg=1.569 → O8-GATE-PASS 16:06:35Z. WebKit att1 exit=0
  **21/21** (16:07:38Z, JSON 10.255 B); att2 exit=0 **21/21** (16:08:48Z, JSON 10.255 B);
  Chromium exit=0 **21/21** (16:09:51Z, JSON 12.611 B). **O8 DONE 16:09:51Z
  webkit1=0 webkit2=0 chromium=0.** Phase-gate 8 kiểm / 0 hold / 0 mid-window.
- Đối chiếu T8: att2 21/21 = 21/21 (JSON 10.253 vs 10.255 B), chromium 21/21 = 21/21,
  gate/gst/inspect/dpkg/preview.tsx KHỚP; KHÁC att1 — T8 20/21 (E0: websocket
  ws://127.0.0.1:5560 refused ×3, JSON 10.901 B) vs T56 21/21 trọn vẹn.
  E0 là nhiễu thoáng qua; chuẩn FULL PASS của T8 owner thuộc T8/parent phán, T56 không phán chuỗi.
### §5.2. Harness 5 pha — không chạy lại
- T8 trên #266, ALL DONE 16:00:17Z: **5/5 exit=0 HOÀN CHỈNH** (webkit 84l10/85m4=0,
  86n2=-1 skip; chromium 84l10/85m4/86n2=0); phase-gate 17/0/0.
### §5.3. Suites — 75/0/0 (hai suite chạy lại sau GO)
- fail-loud **29/0/0** (14:38:51Z, trước marker); waiter-glob **21/0/0** (boot test=04d6cb04,
  xong 14:43:04Z, trước marker 14:43:54Z); bootcheck-waiter lần đầu 11/0/4 SKIP
  MARKER-HOLD 14:44:07Z → chạy lại sau GO **16/0/0** (15:42:31Z); o8gate-glob lần đầu
  gate-FAIL chặn 14:44:07Z → chạy lại **9/0** (15:43:46Z). Tổng **75 PASS / 0 FAIL / 0 SKIP**.

## §6. STALE / PRUNE-146
- Lần 1 (15:44:01Z): ACQ 1.580/REL 1.550/orphans 30, running holds 1
  (t8-round277 acquire 15:43:28Z port 5390, harness đang chạy) → **STALE thật 29**.
- Prune-146 (15:44:07Z): bounds OK (04/12 14:35:51 → 17:35:51); queue 93 → 93;
  candidates 0 (python [] = find []); overdue 36; DELETED 0.
- Lần 2 (16:10:00Z, sau O8): ACQ 1.586/REL 1.557/orphans 29, running 0,
  orphan mới nhất t8-round268 09/12 (y hệt 273–276), newest REL t56-round277 hold 197 s
  → **STALE GIỮ 29 qua 277**.

## §7. DECODE-277 / W1 (đối chiếu P3 — số F do P3/T10/parent quyết)
- Cửa P3: S1 [14:43:54Z, 14:46:12Z], G1 [14:46:12Z, 14:47:16Z], D1a [14:47:16Z, 15:41:48Z]
  (54m32s, gồm reboot #85 + driver chạy lại đoạn 2, GO 15:41:48Z). P3 đề xuất **302**
  (2 nguyên nhân P1+P4 trong S1; alternatives 300/301).
- **T56 tự báo:** lệnh suites spawn 14:38:51Z (gate PASS lúc đó) chạy xuyên marker;
  redirect shell ghi `smoke/test-bootcheck-waiter-277t56.log` + `smoke/test-o8gate-glob-277t56.log`
  mtime **14:44:07Z trong S1** — nội dung là MARKER-HOLD/gate-FAIL notice (suite tự chặn
  đúng thiết kế, không ghi khối tổng), nhưng 2 file có mtime trong cửa do redirect của T56.
  Ứng viên F theo nguyên nhân (1 lệnh suites), parent phán; không giấu, không sửa mtime.
  Ngoài 2 file đó: mọi ghi của T56 đều trước marker 14:43:54Z hoặc sau GO 15:41:48Z;
  watcher gen 33 log bị nuốt trong cửa (poll cuối 14:43:47Z, 7 s trước marker).
- W1 không mở tính tới lúc chốt; nếu W1 mở sau khi T56 nộp, mtime LIMITS/.done/paths
  đối chiếu marker attempt thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG)
- **#84: #264 → #265, 14:34:59Z** (52 s trước đợt mở; #264 sống 5.075 s).
- **#85: #265 → #266, 15:10:56Z** (giữa DECODE D1a đoạn 1; #265 sống 2.157 s;
  giết gen 33 + driver đoạn 1; marker stale còn nguyên, P3 chạy lại driver đoạn 2).
  Nhịp: #83→#84 1h24m35s; #84→#85 35m57s. Kernel giữ nguyên. Nguyên nhân chưa xác minh.

## §9. ĐỐI CHIẾU CHÉO (đã nộp LIMITS +.done lúc T56 chốt)
- **P1/P3/T01/T1/T2/T5/T7-277 đã nộp.** P3 DECODE/GO/reboot khớp §7 từng số;
  T5 Replay #263 FAIL FINAL khớp, Replay #264 không-quan-sát (trục sampler) không xung đột
  POSTBOOT #264 PASS qua T4 poll (§2.2). T8 chưa nộp LIMITS lúc chốt (harness/O8 §5 đã đối
  chiếu từ log); P2/P4/T4/T9 chưa nộp lúc chốt — T10 đối chiếu.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-1dedbcc6 (577 B/`892e0002`), -9ce9044c (620 B/`99ae2265`),
  -04d6cb04 (700 B/`0ffa1ed5`) trong `round277-t56/`, viết 15:44Z gate CLEAR.
- `replay-watch-277.log` gen 33+34 (73 dòng lúc 16:10Z, đang ghi); poll0-79f32260
  816 B/`8d2f886d` exit 0; selfcheck-79f32260 929 B/`05ba9401`.
- O8: `o8-277t56.log` 21.175 B/`c26926ac`; JSON att1/att2 10.255 B, chromium 12.611 B;
  lock hold 197 s. T8 O8 DONE 16:05:10Z webkit1=1 webkit2=0 chromium=0.
- STALE/prune: `stale277-check.txt`, prune-candidates/deleted/time (queue 93, 0 xóa).
- Suites log trong `smoke/test-*-277t56.log`: 29/21/16/9 = 75/0/0.
- Bundle Hc_mF8-U 1.862.418 B/`ec41680e`; preview.tsx `ba5d29b9`; styles.css `6252a9a3`.

## §11. SỐ NỘP
- Nộp trước FREEZE ~16:35:51Z. POSTBOOT #263 FAIL FINAL, #264 PASS FINAL (caveat đuôi mù),
  #265 PASS FINAL (caveat không poll0), #266 PASS QUAN SÁT (poll0 exit=0, selfcheck 6/6).
- Watcher gen 33 chết theo reboot #85, gen 34 đang chạy trên #266.
- O8 cross-check 3/3 PASS 21/21 sau T8 (att1 T8 20/21 E0 là nhiễu); harness T8 5/5.
- STALE GIỮ 29; prune-146 0 xóa queue 93. Suites 75/0/0. DECODE P3 đề xuất 302;
  T56 tự báo 1 ứng viên F (2 log suite trong S1). W1 không mở tính tới lúc chốt.
- 3 cờ: (1) `docs/PHASE9_ROUND277_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round277-t56.txt`.
