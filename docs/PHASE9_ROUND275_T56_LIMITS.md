# PHASE9_ROUND275_T56_LIMITS.md — T56 đợt 275: POSTBOOT / watcher / STALE / O8 / suites

Đợt 275 mở 08:35:51Z 11/12/2026 (15:35:51 +07); hạn cứng 11:35:51Z (18:35:51 +07); FREEZE ~10:35:51Z.
Neo đợt 274 ĐÃ ĐÓNG (parent, ĐỢT SẠCH #52): r274 = 13/28/28/27; 204–274 = 902/3.535/3.292/3.245.
Aggregate 274: 78.178 B / md5 `f7f587fd`. (q) parent-274 = 81. Đã đọc LIMITS T56-274 +
aggregate 274 §14.2 (g)(m)(q) trước khi làm.
Boot lúc mở đợt: #261 (btime 1796972808 = 07:06:48Z; boot_id eab773e5-46cd-43d5-8a33-d06d45dcf8a5;
reboot #80 #260→#261 giữa đợt 274). /tmp WIPE #27 (birth /tmp 07:07:04.83Z = boot+16,8 s).
REBOOT #81 GIỮA ĐỢT: #261→#262 lúc 09:07:30Z (btime #262 = 1796980050; boot_id
8dabb4a4-c1ea-4f1c-9c21-fe72376ac974; kernel 7.0.0-56-generic GIỮ) — GIỮA cửa DECODE-275
(driver lần 1 trên #261 đã xong long/a/b, đang normal-c). #261 sống 7.242 s (2h00m42s).
/tmp WIPE #28 (birth /tmp 09:07:47.72Z = boot+17,7 s).
DECODE-275: marker 08:46:12Z (smoke) → driver lần 1 08:49:09Z trên #261 (long OK 08:54:06Z,
a OK 08:59:40Z, b OK 09:04:32Z) → reboot #81 09:07:30Z cắt normal-c → driver rerun
09:08:50Z trên #262 (cảnh báo marker stale, đặt lại) → long OK 09:14:01Z, a OK 09:19:55Z,
b OK 09:26:34Z, c OK 09:32:56Z, d OK 09:38:36Z → GO 09:38:36Z (5/5 OK att1 trên rerun).
W1: lên 09:38:53Z, xuống trước 09:51:46Z (T4 attempt trên #262 sau GO).
T56: 0 F mới trong đợt. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock.
Mọi lần ghi của T56 đều có gate-check `|| exit 1` thật sự ngay trước (bài học F-274-T9-1/
F-274-P3-1). LIMITS này viết TRỰC TIẾP sang docs/ (không nháp /tmp).

## §1. TÓM TẮT
- **POSTBOOT: #261 = FAIL FINAL** (chết theo #81 giữa đợt — phán FINAL ngay đợt này;
  2 poll FAIL byte-identical + selfcheck lib 3/6 GST 0); **#262 = PASS** (poll0 exit=0 +
  selfcheck 6/6, cờ POSTBOOT_PASS-8dabb4a4 viết 09:52Z lúc #262 còn sống — chưa FINAL,
  FINAL khi #262 chết); **#260/#259/#258 = PASS FINAL giữ nguyên** (parent (g)-274).
  Brief giao "POSTBOOT #261 FINAL khi #261 chết; hiện ĐANG QUAN SÁT" — #261 đã chết
  09:07:30Z nên phán FINAL, và verdict là FAIL chứ không phải PASS: replay #261 xong
  nhưng thiếu package (dpkg 1.608, gst_sys=0), route O8 qua cờ/poll trên #261 đóng cả đời.
  KHÔNG viết cờ PASS giả cho #261, KHÔNG repair (MONITOR_ONLY; repair thuộc T5 xử lý tay,
  không ai chạy).
- **Watcher: gen 29 (pid 2535, spawn 07:08:21Z trên #261) KẾT THÚC SẠCH theo END hạn cứng
  đợt 274 (REPLAY-WATCH-274-END 08:36:00Z) — KHÔNG còn chạy lúc đợt 275 mở, KHÔNG chết
  theo reboot; gen 30 (pid 111367, spawn 08:38:34Z trên #261) CHẾT THEO REBOOT #81;
  gen 31 (pid 25032, spawn 09:51:55Z trên #262) ĐANG CHẠY.** Đánh số đúng: gen 27 đã tồn
  tại trên #259, gen 28 trên #260 (đính chính (p)(4)-274); đợt 275 là gen 30 rồi gen 31.
  Khoảng không-watcher: (a) 08:36:00Z (gen 29 END) → 08:38:34Z (gen 30) = 2m34s;
  (b) 09:07:30Z (#81 giết gen 30) → 09:51:55Z (gen 31) = 44m25s (DECODE rerun + W1 chặn
  spawn — gate-check `|| exit 1` không cho spawn trong cửa; không spawn lén).
- **O8 cross-check: 3/3 PASS trên #262 — WebKit att1 21/21 (exit 10:15:17Z), WebKit att2
  21/21 (exit 10:16:22Z), Chromium 21/21; O8 DONE 10:17:23Z webkit1=0 webkit2=0
  chromium=0. SAU T8 verify (T8 O8 DONE 10:13:28Z, cũng 3/3 21/21, gate qua cờ
  POSTBOOT_PASS-8dabb4a4 của T56) — thứ tự đúng thiết kế lane, KHỚP T8 từng số.
  Bundle DA3R7cKv 1.861.794 B / md5 `2ae285d9c9916a07b478cbd5914fb3ab` không đổi;
  preview.tsx md5 `fc77a247`, styles.css md5 `6252a9a3` giữ nguyên từ 272.**
- **STALE: GIỮ 29 (3 lần đếm: 29 / 29 / 29).** Prune-144: 0 candidate, 0 xóa;
  queue 89 → 89; overdue (>168h) 36.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (khớp 274) — fail-loud 29/0/0 (chạy TRƯỚC harness,
  Xvfb :199 trống — bài học F-262-T56-11; không tái phát dương tính giả 274);
  waiter-glob 21/0/0 (boot test=eab773e5); bootcheck-waiter 16/0/0 (re-baseline #261 lúc
  copy kit); o8gate-glob 9/0. Suites chạy 08:39–08:45Z, TRƯỚC marker DECODE 08:46:12Z.
- **Harness 5 pha: KHÔNG CHẠY LẠI** (T8 run 1 trên #262, ALL DONE 10:08:42Z: 5/5 exit=0
  HOÀN CHỈNH — xem §5.2).
- **DECODE-275: số F chờ P3-275/T10** (P3 đã nộp LIMITS +.done). **T56 = 0 file trong cửa
  DECODE và trong W1** (mọi lần ghi trước marker 08:46:12Z hoặc sau GO 09:38:36Z + W1
  xuống; watcher gen 30 poll cuối 08:46:11Z, poll trong cửa tự nuốt theo thiết kế;
  gen 31 spawn sau W1 xuống).
- **F mới của T56 đợt này: 0 F.**

## §2. POSTBOOT
### §2.1. Boot #261 — FAIL FINAL (chết theo reboot #81 giữa DECODE — FINAL-eligible)
- btime 1796972808 = 07:06:48Z; boot_id `eab773e5-46cd-43d5-8a33-d06d45dcf8a5`; kernel GIỮ.
- **Sống 7.242 s** (07:06:48Z → 09:07:30Z = 2h00m42s, chết theo reboot #81).
- Replay xong nhưng THIẾU package: dpkg.log **1.608 dòng / md5 `082b57b6da4bdb9cd0787e27b4300bde`**,
  entry đầu 07:07:31Z (boot+43 s), entry cuối 07:38:55Z (xdg-dbus-proxy), đóng băng từ đó
  tới lúc chết; cache 154; lists 19; gst_sys 0 xuyên suốt. Khác mẫu chuẩn
  1.569/269/182/37 của #257–#260 (và #262: 1.569/269/210/37). Ledger replay #261 cài
  tập khác (fonts, libjavascriptcoregtk-6.0-1, xdg-dbus-proxy — không có GST/WebKitGTK).
- REPLAY_DONE #261: 07:39:55Z (gen 29 log) — dpkg 1608, gst_sys=0, cache=154, lists=19;
  poll0 exit=1, log ghi "REPLAY_DONE nhung postboot FAIL (exit=1) — KHONG ghi co, cho T5
  xu ly tay". Không ai repair; dpkg đóng băng 07:38:55Z → 09:07:30Z chứng minh replay
  ĐÃ XONG mà thiếu, không phải replay chưa xong.
- poll0 gen 29 `round274-t56/t5-postboot-poll0-eab773e5.log` 1.062 B /
  md5 `4084c7c31e5316d1764614acf26c67b1` / 07:39:55Z, exit 1: FAIL libs thiếu
  libEGL.so.1 libdw.so.1; FAIL GST thư mục hệ thống không tồn tại (plugin hệ thống=0,
  debroot=269); FAIL apt chưa cài 10 package (gstreamer1.0-plugins-base/good/bad/ugly,
  gstreamer1.0-gl, gstreamer1.0-libav, gstreamer1.0-x, libgstreamer1.0-0,
  libwebkitgtk-6.0-4, libgtk-4-media-gstreamer); "KET LUAN: CHUA DU".
- poll0 gen 30 `round275-t56/t5-postboot-poll0-eab773e5.log` 1.062 B / cùng md5
  `4084c7c3…` / 08:38:34Z, exit 1 — **BYTE-IDENTICAL với poll gen 29 (diff rỗng)**.
  Tiền lệ FAIL với 2 poll byte-identical: #211 (T56-251 đề xuất FAIL, parent-251 phán
  FAIL FINAL).
- Selfcheck `smoke/selfcheck-postboot-275t56-booteab773e5.txt` 987 B /
  md5 `a820d722dbe5bacd16ede0e696b91a88` (đo 08:38:56Z, gate CLEAR; lib 3/6 — thiếu
  libgstreamer/libEGL/libdw, có libavif/libevdev/libevent-2.1.so.7; GST 0 plugin,
  libgst* 0, libgstreamer-1.0.so.0 THIẾU; dpkg 1608, cache 154, lists 19,
  MemAvailable 403 MB, Balloon 5.223.504 kB; gst-plugin-scanner VẮNG, gst-inspect-1.0 VẮNG).
- Ổn định: gen 29 polls md5 082b57b6 liên tục 07:39:55Z → 08:35:30Z (apt=[] dpkg=[])
  rồi END sạch 08:36:00Z; gen 30 polls cùng md5 08:38:34Z → 08:46:11Z (poll cuối 1 s
  trước marker DECODE 08:46:12Z; poll trong cửa DECODE/W1 bị nuốt, gen 30 chết theo
  #81 trước khi ghi W1-SKIP-SUMMARY). 0 poll lệch md5.
- Corroboration độc lập: T01-275 survey #261 08:36Z (btime/boot_id/kernel; dpkg
  1.608/md5 082b57b6, entry đầu 07:07:31Z cuối 07:38:55Z; cache 154; gst-inspect KHÔNG
  CÓ; cờ POSTBOOT chưa có; gen 29 END sạch — KHỚP từng số, T01 không phán POSTBOOT,
  giao T56-275); T5-275 ghi sự kiện replay #261 FAIL dpkg 1.608/gst 0 (không phán,
  giao T56-275); P3-275/T4-275/T8-275 đều ghi reboot #81 09:07:30Z giữa DECODE,
  #261 sống 7.242 s.
- Hệ quả: route O8 qua cờ POSTBOOT_PASS*/poll-PASS trên #261 ĐÓNG cả đời boot; harness/
  O8 đợt 275 chạy trên #262 sau reboot. Brief (q)-274 giao "T56-275: POSTBOOT #261
  FINAL khi #261 chết" — đã chết, phán FAIL FINAL; không viết cờ PASS, không repair
  hồi tố.
- Verdict file: `round275-t56/POSTBOOT_FINAL-eab773e5-T56-275.txt` — 2.290 B /
  `07addc217ded8776ac078591be91a3c1` / viết 09:52Z (gate CLEAR).

### §2.2. Boot #262 — PASS (đang sống; cờ đã viết, chưa FINAL)
- btime 1796980050 = 09:07:30Z; boot_id `8dabb4a4-c1ea-4f1c-9c21-fe72376ac974`; kernel GIỮ.
- T56 xác minh trực tiếp 09:08Z + 09:51Z: uptime -s 09:07:30Z; boot_id = 8dabb4a4…;
  /tmp birth 09:07:47.72Z = boot+17,7 s (WIPE #28).
- Replay TRỞ LẠI mẫu chuẩn: dpkg.log **1.569 dòng / md5 `a82c49300526ae98fe04ae2410312434`**,
  entry đầu 09:08:16Z (boot+46 s), entry cuối 09:14:25Z (boot+6m55s, libc-bin
  2.39-0ubuntu8.13); cache 210; lists 37; gst_sys 269. KHÔNG repair. (#261 là boot lệch
  mẫu duy nhất trong chuỗi #257–#262; nguyên nhân ledger #261 chưa xác minh được —
  journal volatile chỉ giữ boot hiện tại.)
- poll0 `t5-postboot-poll0-8dabb4a4.log` 816 B / md5 `a6e4418fa54429b5ea76e6713a8620b4`,
  exit 0, mtime 09:51:55Z (boot+44m25s; chạy bởi gen 31, REPLAY_DONE 09:51:55Z — replay
  đã xong từ 09:14:25Z, poll0 muộn vì DECODE/W1 chặn spawn watcher).
- Selfcheck `smoke/selfcheck-postboot-275t56-boot8dabb4a4.txt` 929 B /
  md5 `7ac9998663dddba5e9fd3cd401479b32` (đo 09:52:10Z, gate CLEAR; 6/6 lib,
  GST 1624/269, libgst* 79, dpkg 1569, cache 210, lists 37, MemAvailable 1617 MB,
  Balloon 4.562.608 kB; gst-plugin-scanner VẮNG, gst-inspect-1.0 CÓ).
- **Cờ `POSTBOOT_PASS-8dabb4a4` VIẾT 09:52Z: 1.752 B / md5
  `f6f7f1b181fdaee8298f37ac26452f91`** (lúc #262 còn sống; gate CLEAR). Cờ này MỞ ROUTE
  O8 cho #262 — T8-275 O8-GATE-PASS 10:10:16Z dùng đúng cờ này; T56 O8-GATE poll=1
  postboot=1 dùng đúng cờ này 10:14:13Z.
- Ổn định: gen 31 polls md5 a82c4930 từ 09:51:55Z, apt=[] dpkg=[] (log đang ghi tiếp;
  size/md5 lúc parent đọc sẽ khác).
- Corroboration: T8-275 selfcheck #262 09:52Z + harness ALL DONE 10:08:42Z (5/5) +
  O8 DONE 10:13:28Z (3/3) trên #262 dùng cờ này; P3/T4 ghi #262 btime/boot_id khớp.

### §2.3. Boot #260/#259/#258 — kiểm lại: PASS FINAL giữ nguyên
- #260 (f4abdf9b, sống 7.147 s, chết #80): cờ `POSTBOOT_PASS-f4abdf9b` 1.732 B /
  `bc8257da…`; verdict FINAL 2.032 B / `830d7e54…` (T01-275 kiểm lại md5 trên đĩa khớp).
- #259 (efb47299, sống 7.275 s, chết #79): cờ 1.941 B / `560a3510…`; verdict FINAL
  2.075 B / `d1314eb0…`. #258 (2829eaa7, sống 1.953 s, chết #78): cờ 1.572 B /
  `dcaf5115…`; verdict FINAL 1.564 B / `2778fbc5…` (T5-275 kiểm lại cờ #258/#259 khớp).
  Không phán lại, không viết cờ hồi.

## §3. WATCHER
- **Gen 29 (pid 2535, spawn 07:08:21Z trên #261, setsid nohup) — KẾT THÚC SẠCH theo END
  hạn cứng đợt 274, KHÔNG PHẢI F, KHÔNG chết theo reboot.** START init_lines=2
  init_md5=18071375 cache=182 lists=3 gst_sys=0; REPLAY_DONE 07:39:55Z dpkg 1608
  gst_sys=0 cache=154 lists=19; poll0 exit=1 FAIL; polls md5 082b57b6 ổn định tới
  08:35:30Z; dòng cuối `REPLAY-WATCH-274-END han cung 08:35:51Z` lúc 08:36:00Z.
  Log `round274-t56/replay-watch-274.log` 30.725 B / 250 dòng /
  md5 `f1288eaa3373005aa2ea6f5dce2a4390` (T01-275 + T5-275 kiểm lại khớp).
  Brief giao "watcher gen 29 (spawn 07:08:21Z trên #261 — kiểm còn chạy)": kiểm trực
  tiếp 08:37Z — pid 2535 không còn, log có dòng END — gen 29 ĐÃ KẾT THÚC SẠCH trước
  khi đợt 275 mở 9 giây (END 08:36:00Z, đợt mở 08:35:51Z, hạn cứng 274 = lúc mở 275).
- Khoảng không-watcher (a): 08:36:00Z → 08:38:34Z = 2m34s.
- **Gen 30 (pid 111367, spawn 08:38:34Z trên #261, setsid nohup) — CHẾT THEO REBOOT #81
  (09:07:30Z), KHÔNG PHẢI F.** Gate-check spawn PASS 2/2 08:38:34Z (trước marker DECODE
  08:46:12Z). START init_lines=1608 init_md5=082b57b6 init_mtime=07:38:55Z cache=154
  lists=19 gst_sys=0; REPLAY_DONE + poll0 exit=1 FAIL (byte-identical gen 29) +
  "KHONG ghi co, cho T5 xu ly tay" đều 08:38:34Z; polls md5 082b57b6 tới 08:46:11Z
  (1 s trước marker); poll trong cửa DECODE bị nuốt theo thiết kế; chết theo #81,
  không dòng END, W1-SKIP-SUMMARY chưa kịp ghi. Log `round275-t56/replay-watch-275.log`
  (gen 30 + gen 31 cùng ghi, cùng mẫu gen 28+29 chung log 274).
- Khoảng không-watcher (b): 09:07:30Z → 09:51:55Z = 44m25s. Lý do dài: DECODE rerun
  (09:08:50–09:38:36Z) + W1 (09:38:53Z → trước 09:51:46Z) chặn mọi ghi; T56 không spawn
  watcher trong cửa dù log() tự nuốt (gate-check `|| exit 1` là luật cứng đợt này;
  khác tiền lệ gen 27 spawn trong DECODE-273). Replay #262 (09:08–09:14Z) diễn ra
  không watcher quan sát trực tiếp — bằng chứng hậu kiểm dpkg.log (entry đầu/cuối,
  1.569 dòng đóng băng từ 09:14:25Z) + poll0/selfcheck sau GO; caveat ghi rõ như mẫu
  #252/#253 (watcher spawn khi replay đã xong).
- **Gen 31 (pid 25032, spawn 09:51:55Z trên #262, setsid nohup) ĐANG CHẠY.** Gate-check
  PASS 2/2 09:51:55Z. START init_lines=1569 init_md5=a82c4930 init_mtime=09:14:25Z
  cache=210 lists=37 gst_sys=269; REPLAY_DONE + poll0 exit=0 + OBSERVE-ONLY đều
  09:51:55Z; END 11:35:51Z (hạn cứng đợt 275).
- Kit watcher: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round275-t56/replay-watch-275.sh`
  (header viết lại hoàn toàn cho 275; body giữ logic 274; `bash -n` OK; MONITOR_ONLY=1;
  W1_PATHS đủ round275-t4/round275-p3 + round274 + lịch sử 273/270/268/265/264).

## §4. KIT round275-t56 (đã tạo, gate CLEAR từng bước; SỐNG SÓT reboot #81)
- Vị trí: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round275-t56/`.
  Copy scripts từ round274-t56 + sed: `274t56→275t56`, `274T56→275T56`, `round274→round275`,
  `t56-274→t56-275`, `stale274→stale275`, `prune-143→prune-144`; re-baseline EXPECT_BOOT
  sang #261 lúc copy (eab773e5/1796972808), rồi sang #262 sau reboot #81
  (8dabb4a4/1796980050) trong o8-driver/run-webkit/run-webkit-5pha/run-chromium;
  giờ: mở 08:35:51, FREEZE 10:35:51, hạn cứng 11:35:51. Chỉ giữ scripts, xóa artifact
  chạy của 274 khỏi bản copy; header replay-watch viết lại hoàn toàn.
- **Bounds prune-144 kiểm cả hai dạng** (bài học datetime() comma đợt 274): OPEN
  datetime(2026,12,11,8,35,51), CLOSE datetime(2026,12,11,11,35,51),
  LO datetime(2026,12,4,8,35,51), HI datetime(2026,12,4,11,35,51) + find-strings
  "2026-12-04 08:35:51 UTC" / "2026-12-04 11:35:51 UTC" — khớp nhau, assert qua.
- **o8-driver: bổ sung round274-t56/t5 vào danh sách glob POSTBOOT** (sed round274→275
  làm rơi thư mục 274 nơi poll0-eab773e5 nằm — cùng cơ chế F-245-T8-16; hai danh sách
  POSTBOOT_PASS* và poll đồng nhất, o8gate-glob 9/0 xác nhận) + **substitute đọc cả
  summary harness của T8** (round275-t8/smoke/run-webkit-summary.txt) vì POSTBOOT #261
  FAIL làm route cờ/poll đóng — cuối cùng không cần dùng substitute vì #262 PASS có cờ
  thật; vá giữ nguyên, điều kiện BOOT-CHECK-OK + ALL DONE + selfcheck không đổi.
- Gate-check script bổ sung đường round274-t4/p3 bên cạnh round275 (phòng marker sót).

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check — 3/3 PASS trên #262 (SAU T8 verify, đúng thứ tự lane)
- Bundle: `apps/web/dist/assets/index-DA3R7cKv.js` **1.861.794 B / md5
  `2ae285d9c9916a07b478cbd5914fb3ab`** (mtime dist/ 05:49Z — không đổi từ 272);
  preview.tsx md5 `fc77a247`, styles.css md5 `6252a9a3` giữ nguyên. O8 driver chạy vite
  dev server (source), không chạy file dist trực tiếp (tiền lệ 272). Không rebuild
  verify đợt này (source không đổi, bundle/md5 khớp 272–274; reboot #81 + lịch DECODE
  rerun không còn khe — ghi rõ, không claim đã rebuild).
- Thứ tự: T8 harness ALL DONE 10:08:42Z → T8 O8 DONE 10:13:28Z (3/3 21/21;
  O8-GATE-PASS 10:10:16Z dùng cờ POSTBOOT_PASS-8dabb4a4 của T56) → T56 cross-check
  gate-check PASS 2/2 10:14:13Z, lock t56-round275 port 5560 acquire 10:14:13Z,
  nhả 10:17:24Z (hold 191 s). KHÔNG đua lock.
- **Kết quả (HOÀN TẤT 10:17:23Z):** BOOT-CHECK-OK (#262, khớp kỳ vọng re-baseline);
  O8-GATE poll=1 postboot=1 (cờ POSTBOOT_PASS-8dabb4a4), gst_so=269, gst_deb=269,
  inspect=1624, dpkg=1569 → O8-GATE-PASS 10:14:13Z. WebKit att1 exit=0 **21/21 pass**
  (exit 10:15:17Z, JSON 10.255 B); att2 exit=0 **21/21 pass** (exit 10:16:22Z,
  JSON 10.255 B) — bỏ qua probe S1 (att1 PASS). Chromium exit=0 **21/21 pass**
  (JSON 12.611 B). **O8 DONE 10:17:23Z webkit1=0 webkit2=0 chromium=0.**
- Đối chiếu T8: T8 O8 DONE 10:13:28Z webkit1=0 webkit2=0 chromium=0, 21/21 cả ba run,
  OBJECT-FIT FIX TÁI-VERIFY O8 LẦN 3 (T8) — **KHỚP T56 từng số** (cross-check xác nhận).
  T8 ghi F-268-T8-3 TÁI HIỆN (1 lần delta +2 chromium 85m4 P4-lần2) sau 1 đợt HẾT ở
  274 — thuộc T8/parent phán chuỗi, T56 không phán.
### §5.2. Harness 5 pha — KHÔNG CHẠY LẠI (T8 đã chạy run 1 trên #262)
- T8 run 1, ALL DONE 10:08:42Z: **5/5 exit=0 HOÀN CHỈNH** — webkit 84l10=0 (E4 PASS),
  webkit 85m4=0, chromium 84l10=0, chromium 85m4=0, chromium 86n2=0 (P6 KHÔNG-KẸT);
  webkit 86n2 = -1 (skip theo thiết kế). Phase-gate T8: 17 kiểm / 0 hold / 0 mid-window.
  Harness chạy trên #262 (boot sống, POSTBOOT PASS) — không chạy được trên #261
  (POSTBOOT FAIL + reboot #81 cắt DECODE trước harness). T56 không chạy lại
  (tiền lệ 273/274).
### §5.3. Suites (chạy TRƯỚC DECODE + TRƯỚC harness — gate CLEAR 08:39–08:45Z)
- fail-loud: **29/0/0** ngay lần đầu (Xvfb :199 trống lúc chạy — dương tính giả đợt 274
  do T8 harness song song không tái phát; bài học F-262-T56-11 đứng).
- waiter-glob (boot test=eab773e5): **21/0/0** (khớp 274).
- bootcheck-waiter: **16/0/0** — W2/C2 PASS trực tiếp vì kit re-baseline EXPECT_BOOT
  sang #261 lúc copy (mẫu harness-stale 272/273 không tái phát).
- o8gate-glob: **9/0** (khớp 274; hai danh sách dir đồng nhất sau khi bổ sung round274).
- **Tổng suites: 75 PASS / 0 FAIL / 0 SKIP.** Lưu ý: suites chạy trên #261 (boot
  POSTBOOT FAIL) — suites kiểm cơ chế gate/waiter/bootcheck, không cần GST hệ thống;
  kết quả không bị #261 FAIL làm sai lệch (waiter W7 GATE-MET theo boot mặc định —
  cơ chế substitute/selfcheck, ghi đúng kết quả script trả về).

## §6. STALE (3 lần đếm bằng script; lần 1 --stale-only + prune-144 full, lần 2–3 --stale-only)
- Lần 1 (08:45:15Z, `--stale-only`, gate PASS): **ACQ 1.562 / REL 1.533 / ACQ-REL 29,
  orphans 29, unmatched REL 0, running holds 0 → STALE thật = 29** (khớp lần 4 đợt 274
  từng số; orphan mới nhất t8-round268 09/12 19:25:22Z port 5490 — y hệt 273/274).
- **Prune-144** (08:45:24Z, full, gate PASS 2/2): **bounds OK (open-168h =
  2026-12-04T08:35:51Z, close-168h = 2026-12-04T11:35:51Z); queue 89 → 89;
  candidates 0 (python [] = find []); overdue (>168h) 36; DELETED 0 file.**
  "Prune 144" là số thứ tự lần prune. Queue 89 (274 sau prune: 87; +2 entry lock mới
  đầu đợt 275 trước lúc prune). Bằng chứng: `prune-candidates.txt` / `prune-deleted.txt`
  / `prune-time.txt` / `stale275-check.txt` 1.641 B.
- Lần 2 (09:53:07Z, `--stale-only`, sau W1 xuống): **ACQ 1.565 / REL 1.536 / orphans 29,
  running holds 0 → STALE thật = 29** (ACQ/REL +3/+3 là lock T4 attempt trên #262,
  newest ACQ t4 09:47:17Z port 5187, newest REL t4 hold 232 s 09:51:09Z — đã nhả hết).
- Lần 3 (10:17:32Z, `--stale-only`, sau O8 cross-check): **ACQ 1.572 / REL 1.543 /
  orphans 29, running holds 0 → STALE thật = 29** (newest ACQ t56-round275
  10:14:13Z port 5560, newest REL t56-round275 hold 191 s 10:17:24Z — O8 của T56).
  **STALE GIỮ 29 qua 275.**

## §7. DECODE-275 (đối chiếu P3-275 — P3 đã nộp LIMITS +.done; số F do P3/T10/parent quyết)
- Marker DECODE-MEASURING đặt **08:46:12.41Z** (cả 2 đường goals hidden_files + repo-1,
  cùng giây; smoke P3). Smoke exit=0 (probe smoke json 08:48Z).
- Driver lần 1 bắt đầu **08:49:09Z trên #261**; long OK 08:54:06Z, a OK 08:59:40Z,
  b OK 09:04:32Z; **reboot #81 09:07:30Z cắt normal-c** (driver chết, marker sót lại).
- Driver rerun **09:08:50Z trên #262** (log: "CANH BAO: marker DECODE da co truoc khi
  driver bat dau (stale tu lan chay truoc/reboot?) — dat lai, tiep tuc"); long OK
  09:14:01Z, a OK 09:19:55Z, b OK 09:26:34Z, c OK 09:32:56Z, d OK 09:38:36Z.
  **GO 09:38:36Z** (driver kết thúc bình thường + trap cùng giây). Rerun 5/5 OK att1,
  single driver mỗi lần, reboot GIỮA cửa (khác 274: không reboot trong cửa; giống 273:
  #78 giữa smoke).
- **T56 = 0 file trong cửa DECODE:** mọi lần ghi của T56 đều trước marker 08:46:12Z
  (kit copy/sed 08:37–08:38Z, spawn gen 30 08:38:34Z, selfcheck #261 08:38:56Z,
  suites 08:39–08:45Z, STALE/prune-144 08:45Z, vá o8-driver 08:45:41Z) hoặc sau GO
  09:38:36Z + W1 xuống (spawn gen 31, selfcheck/cờ/verdict 09:51–09:52Z, STALE/O8).
  Trong cửa chỉ có log watcher gen 30 tự nuốt (poll cuối ghi được 08:46:11Z, 1 s trước
  marker). **F-272-T56-1 không tái phát.**
- Gate-check của T56 trong đợt: mọi lần ghi đều PASS 2/2 ngay trước với `|| exit 1`
  thật sự; không lần thử ghi nào bị chặn (T56 chủ động chờ GO + W1 xuống mới spawn
  gen 31/viết cờ).

## §8. W1 SAU GO (T4 attempt trên #262 — chặn mọi ghi của T56 tới trước 09:51:46Z)
- W1 lên 09:38:53Z (goals hidden_files + repo-1 cùng giây) — ngay sau DECODE GO
  09:38:36Z. T4 chạy 3 attempt trên #262; W1 xuống hẳn trước 09:51:46Z (newest REL
  t4 hold 232 s 09:51:09Z theo STALE lần 2). T56 spawn gen 31 (09:51:55Z) + selfcheck
  #262 + viết cờ/verdict trong cửa sạch. Yên #139/W1 FINAL thuộc T4-275 (đã nộp
  LIMITS +.done; T10 đối chiếu).

## §9. REBOOT / /tmp (chỉ BÁO CÁO SỰ KIỆN — parent quyết THẬT/KHÔNG ở §14.2)
- **Reboot #80: #260 → #261, 07:06:48Z** (parent (b)-274 đã phán THẬT). #260 sống
  7.147 s. /tmp WIPE #27.
- **Reboot #81: #261 → #262, 09:07:30Z** (btime #262 = 1796980050; boot_id
  8dabb4a4-c1ea-4f1c-9c21-fe72376ac974; kernel GIỮ). T56 phát hiện qua service restart
  lúc chờ DECODE và xác minh trực tiếp 09:08Z: uptime -s 09:07:30Z; boot_id =
  8dabb4a4…; dpkg.log 2 dòng (replay #262 bắt đầu); /tmp birth 09:07:47.72Z.
  #81 xảy ra GIỮA cửa DECODE-275 (driver lần 1 đang normal-c) — giết driver P3,
  watcher gen 30, mọi process lane còn chạy; P3 rerun driver toàn bộ trên #262.
  Nhịp reboot: #79→#80 1h59m07s; #80→#81 2h00m42s. T56 không phán reboot THẬT/KHÔNG.
- **#261 sống 7.242 s** (07:06:48Z → 09:07:30Z). #260 sống 7.147 s; #259 sống 7.275 s.
- **/tmp WIPE #28** (birth /tmp 09:07:47.72Z = boot+17,7 s). Hậu quả với T56: scratch
  suites/O8 trên #261 mất theo wipe nếu có trong /tmp — log suites đã ghi vào kit
  (smoke/) trước reboot nên còn nguyên; O8 cross-check chạy sau reboot trên #262.
  /tmp WIPE tổng 28.

## §10. ĐỐI CHIẾU CHÉO CÁC LANE (đã đọc, KHÔNG xung đột với T56 trừ đính chính ghi rõ)
### §10.1. Đã nộp LIMITS +.done lúc T56 chốt: T01/T1/T2/T5/T7/P1/P3/T4/T8
- **T01-275**: GAP §201 append verbatim 17/17 (GAP 2.630.619 B / `30abd223…` / 3.766
  dòng); survey #261 08:36Z KHỚP T56 từng số (xem §2.1); gen 29 END sạch, gen 30 chưa
  có lúc T01 đo (đúng thời điểm — gen 30 spawn 08:38:34Z).
- **T1-275, T7-275**: đã nộp +.done (sub-60/CA thuộc lane đó; không xung đột T56).
- **T2-275**: (m) #260 = 0 FINAL (n đề xuất 140/170 → 140/171); (m) #261 = 1 QUAN SÁT
  triple run 274 (legs 40,685/40,778/40,847 s) — #261 đã chết theo #81 nên T2-276 phán
  FINAL; ENOSPC #260 xác nhận 0 (3/3); OUTAGE cửa 274 không outage. #259 sống
  7.275 s ghi đúng (không lặp lỗi T2-274).
- **T5-275**: pin #259/#258 + Replay #258/#259 (thuộc T5); ghi sự kiện replay #261 FAIL
  giao T56-275 — khớp §2.1. **Đính chính nhỏ: T5 §1b ghi "gen 27 spawn 05:52:31Z trên
  #260" là SAI đánh số — đó là gen 28 (gen 27 trên #259; (p)(4)-274).** Số đo không đổi.
- **P1-275**: arm P/B-verify/tone/FPS (đã nộp +.done — P1 không thiếu cờ như 274).
- **P3-275**: DECODE/N11b/(A)/drift; reboot #81 giữa D1a, #261 sống 7.242 s — khớp §7/§9;
  số F DECODE do P3/T10/parent.
- **T4-275**: yên #139 + W1, 3 attempt trên #262 sau GO — khớp §8.
- **T8-275**: harness 5/5 HOÀN CHỈNH trên #262 (ALL DONE 10:08:42Z); O8 3/3 21/21
  (DONE 10:13:28Z, gate qua cờ POSTBOOT_PASS-8dabb4a4 của T56); object-fit fix
  TÁI-VERIFY O8 lần 3; F-268-T8-3 TÁI HIỆN; reboot #81 giữa DECODE, GO 09:38:36Z;
  T8 0 F trong DECODE/W1 — khớp T56 từng số.
### §10.2. Chưa nộp đủ cờ lúc T56 chốt (T10 đối chiếu)
- P2-275 (LIMITS chưa có trên đĩa lúc chốt), P4-275 (LIMITS có, .done chưa),
  T9-275 (LIMITS có, .done chưa). Tone/đồng hồ (P2), N2a/PAIRS (P4), daemon/ENOSPC
  #262 (T9) là các phán còn thiếu cho §14.2-275.
### §10.3. Quan sát ngoài lane (ghi 1 dòng, không điều tra thêm)
- (a) Ledger replay #261 lệch mẫu (1.608/gst 0) rồi #262 trở lại chuẩn (1.569/269) —
  nguyên nhân chưa xác minh được; hai boot liên tiếp khác ledger là sự kiện mới so với
  chuỗi #257–#260 đồng nhất.
- (b) Cache apt tăng 154 (#261) → 210 (#262) sau replay #262 (lists 19 → 37) — cache
  sống sót qua reboot, replay #262 tải thêm package GST/WebKit mà #261 không cài.
- (c) Suites T56 + T8 chạy song song trên #261 trước DECODE đều xanh; margin T8 sát
  nhất 1 s trước marker (T8 tự ghi), T56 margin cuối 08:45:41Z (31 s trước marker).

## §11. EVIDENCE (md5/size/mtime trên đĩa — kiểm lúc chốt)
- `round274-t56/replay-watch-274.log` (gen 28+29) — 30.725 B / 250 dòng /
  md5 `f1288eaa3373005aa2ea6f5dce2a4390` (gen 29 END 08:36:00Z).
- `round274-t56/t5-postboot-poll0-eab773e5.log` — 1.062 B /
  `4084c7c31e5316d1764614acf26c67b1` / 07:39:55Z exit 1.
- `round275-t56/t5-postboot-poll0-eab773e5.log` — 1.062 B / cùng md5 / 08:38:34Z
  exit 1 (byte-identical).
- `round275-t56/smoke/selfcheck-postboot-275t56-booteab773e5.txt` — 987 B /
  `a820d722dbe5bacd16ede0e696b91a88` / 08:38:56Z.
- `round275-t56/POSTBOOT_FINAL-eab773e5-T56-275.txt` — 2.290 B /
  `07addc217ded8776ac078591be91a3c1` / 09:52Z.
- `round275-t56/replay-watch-275.log` (gen 30+31) — gen 30 START 08:38:34Z pid 111367,
  poll0 FAIL 08:38:34Z, poll cuối 08:46:11Z, không END (chết #81); gen 31 START
  09:51:55Z pid 25032, REPLAY_DONE + poll0 exit=0 + OBSERVE-ONLY 09:51:55Z
  [size/md5 lúc parent đọc sẽ khác — log đang ghi tiếp].
- `round275-t56/t5-postboot-poll0-8dabb4a4.log` — 816 B /
  `a6e4418fa54429b5ea76e6713a8620b4` / 09:51:55Z exit 0.
- `round275-t56/smoke/selfcheck-postboot-275t56-boot8dabb4a4.txt` — 929 B /
  `7ac9998663dddba5e9fd3cd401479b32` / 09:52:10Z.
- `round275-t56/POSTBOOT_PASS-8dabb4a4` — 1.752 B / `f6f7f1b181fdaee8298f37ac26452f91`
  / 09:52Z.
- O8: `o8-275t56.log` — 21.121 B / `20b53884f9a429de3a6202d75f993ad4` (10:17Z);
  `phase-gate-275t56.log` 1.195 B; JSON attempt1 10.255 B, attempt2 10.255 B,
  chromium 12.611 B. Vite lock t56-round275 ACQUIRED 10:14:13Z port 5560,
  RELEASED 10:17:24Z hold 191 s.
- T8 O8 (đối chiếu): `round275-t8/o8-275t8.log` O8 DONE 10:13:28Z
  webkit1=0 webkit2=0 chromium=0; O8-GATE-PASS 10:10:16Z dùng cờ POSTBOOT_PASS-8dabb4a4.
- STALE: `stale275-check.txt` 1.641 B (08:45:25Z); prune-144 candidates/deleted/time.
- Suites: fail-loud 29/0/0; waiter-glob 21/0/0 (boot test=eab773e5);
  bootcheck-waiter 16/0/0; o8gate-glob 9/0. Log trong `smoke/test-*-275t56.log`.
- Bundle DA3R7cKv: dist `index-DA3R7cKv.js` 1.861.794 B /
  `2ae285d9c9916a07b478cbd5914fb3ab` (không rebuild verify đợt này — xem §5.1).

## §12. SỐ NỘP
- Nộp trước FREEZE ~10:35:51Z, trước hạn cứng 11:35:51Z. DECODE (08:46–09:38Z, gồm
  reboot #81 + rerun) + W1 (09:38–09:51Z) + harness/O8 T8 (09:53–10:13Z) + O8
  cross-check (10:14–10:17Z) đều trong giờ.
- POSTBOOT: #261 FAIL FINAL (verdict file mới); #262 PASS (cờ mới, chưa FINAL);
  #260/#259/#258 PASS FINAL giữ nguyên.
- Watcher: gen 29 END sạch, gen 30 chết #81, gen 31 đang chạy trên #262.
- O8: 3/3 PASS 21/21 trên #262 — cross-check SAU T8, KHỚP T8 từng số.
- STALE: GIỮ 29 (3 lần đếm). Prune-144: 0 xóa, queue 89 → 89.
- Suites: 75 PASS / 0 FAIL / 0 SKIP.
- Harness 5 pha: không chạy lại (T8 run 1 trên #262: 5/5 HOÀN CHỈNH).
- DECODE: số F chờ P3-275/T10/parent; T56 = 0 file trong cửa DECODE/W1.
- F mới của T56: 0 F.
- 3 cờ: (1) `docs/PHASE9_ROUND275_T56_LIMITS.md`; (2) `.done` 0 byte cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round275-t56.txt`.
