# PHASE9_ROUND276_T56_LIMITS.md — T56 đợt 276: POSTBOOT / watcher / STALE / O8 / suites

Đợt 276 mở 11:35:51Z 11/12/2026 (18:35:51 +07); hạn cứng 14:35:51Z (21:35:51 +07); FREEZE ~13:35:51Z.
Neo đợt 275 ĐÃ ĐÓNG (parent, KHÔNG SẠCH, chuỗi sạch dừng #52): r275 = 14/31/31/29;
204–275 = 916/3.566/3.321/3.274. Aggregate 275: 45.819 B / md5 `d995ea40`. (q) parent-275 = 83.
Đã đọc LIMITS T56-275 + aggregate 275 §14.2 (g)/(m)/(p)/(q) + §12 trước khi làm.
Boot hiện tại #263: btime 1796988626 = 11:30:26Z; boot_id `1dedbcc6-6fa4-4524-b496-597a6d432450`;
kernel 7.0.0-56-generic GIỮ — tự xác minh trực tiếp 11:37Z + 13:03Z (uptime -s + boot_id khớp brief).
Reboot #82: #262 → #263 lúc 11:30:26Z, SAU khi parent đóng 275 (aggregate mtime 10:49:58Z),
TRƯỚC khi đợt 276 mở 5m25s. #262 sống 8.576 s (2h22m56s). /tmp birth 11:30:43.35Z = boot+17,3 s (WIPE mới).
DECODE-276: marker 11:45:48.00Z (smoke P3, cả 2 đường goals hidden_files + repo-1 cùng giây) →
driver 11:48:55Z, long OK 11:54:02Z, a OK 12:03:23Z, b OK 12:10:50Z, c OK 12:17:26Z,
d OK 12:22:19Z → GO 12:22:19Z (5/5 OK att1, không reboot giữa cửa — P3-276 khớp từng số).
W1: KHÔNG MỞ lần nào tính tới lúc T56 chốt (~13:03Z) — T4 gate0 không đạt vì POSTBOOT #263 FAIL
(T4 poll #60–#92 gate0=khong-dat, postboot_exit=1; T8-276 cũng ghi W1 không xuất hiện).
T56: 0 F mới trong đợt. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock.
Mọi lần ghi của T56 đều có gate-check `|| exit 1` thật sự ngay trước (bài học F-274-T9-1/F-274-P3-1);
một lần thử ghi verdict 11:45:57Z bị gate-check CHẶN (marker DECODE vừa lên 11:45:48Z) — không ghi,
chờ GO mới viết lại. LIMITS này viết TRỰC TIẾP sang docs/ (không nháp /tmp).

## §1. TÓM TẮT
- **POSTBOOT: #262 = PASS FINAL** (chết theo #82 trước khi đợt mở; neo (g)-275 PASS chưa FINAL +
  (q)-275 giao T56-276 phán FINAL khi #262 chết — verdict file mới); **#263 = FAIL (đang QUAN SÁT,
  chưa FINAL)** — replay xong nhưng thiếu package: dpkg 1.729 dòng, gst_sys 119, poll0 exit=1
  (thiếu libEGL.so.1 + 4 package), selfcheck lib 5/6. KHÔNG viết cờ PASS giả, KHÔNG repair
  (MONITOR_ONLY; repair thuộc T5 xử lý tay, không ai chạy). **#261 = FAIL FINAL giữ**
  (parent (g)-275); **#260/#259/#258 = PASS FINAL giữ nguyên.**
- **Watcher: gen 31 (pid 25032, spawn 09:51:55Z trên #262) poll cuối 10:52:14Z, KHÔNG dòng END —
  lan 275 dừng ghi ~10:51–10:52Z GIỮA đời #262 (T5-276 xác nhận: sampler/marker-watch/replay-watch
  cùng dừng; #262 sống thêm 38m12s tới 11:30:26Z), không phải chết theo reboot; gen 32
  (pid 8496, spawn 11:39:12Z trên #263) ĐANG CHẠY.** Khoảng không-watcher:
  10:52:14Z (poll cuối gen 31) → 11:39:12Z (gen 32) = **46m58s** (gồm đuôi mù #262 38m12s +
  reboot #82 + 8m46s đầu đời #263 trước khi T56 spawn; replay #263 bắt đầu unpack 11:43:17Z,
  SAU khi gen 32 đã spawn — gen 32 quan sát trực tiếp toàn bộ replay).
- **O8 cross-check: 3/3 PASS trên #263 — WebKit att1 21/21 (exit 13:00:54Z), att2 21/21
  (exit 13:01:56Z), Chromium 21/21 (exit 13:02:57Z); O8 DONE 13:02:57Z webkit1=0 webkit2=0
  chromium=0.** SAU T8 verify (T8 O8 DONE 12:58:51Z webkit1=**124** webkit2=0 chromium=0 — 2/3,
  att1 timeout kẹt S2 import; att2 + chromium 21/21) — thứ tự đúng thiết kế lane.
  Đối chiếu từng số: att2 21/21 = 21/21, chromium 21/21 = 21/21, gate cả hai poll=1 qua thay thế
  chuẩn harness-6/6-on-boot (F-245-T8-1, POSTBOOT #263 FAIL nên route cờ/poll đóng), gst_so=269
  (debroot) / inspect=1.266 / dpkg=1.729 KHỚP; KHÁC duy nhất: att1 T56 exit=0 21/21 vs T8
  exit=124 timeout — cross-check cho thấy att1 timeout của T8 là hang thoáng qua, không hồi quy.
  Bundle dist hiện tại `index-CFSnJYnR.js` 1.861.806 B / md5 `d642632c` (P1 build 11:39Z trong đợt;
  KHÔNG ghi DA3R7cKv — đính chính (p)(2)-275; cũng không còn C8GarxbG của 275);
  preview.tsx md5 `230e9209` (đổi từ `fc77a247` của 273–275), styles.css md5 `6252a9a3` giữ nguyên.
- **STALE: GIỮ 29 (3 lần đếm: 29 / 29 / 29).** Prune-145: 0 candidate, 0 xóa;
  queue 91 → 91; overdue (>168h) 36.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (khớp 275) — fail-loud 29/0/0 (chạy TRƯỚC, Xvfb :199
  trống); waiter-glob 21/0/0 (boot test=1dedbcc6); bootcheck-waiter 16/0/0 (re-baseline #263
  lúc copy kit); o8gate-glob 9/0. Suites chạy 11:39–11:45Z, TRƯỚC marker DECODE 11:45:48Z
  (lần ghi cuối o8gate xong 11:45:20Z, prune-145 11:45:40Z — margin 8 s trước marker).
- **Harness 5 pha: KHÔNG CHẠY LẠI** (T8 run 1 trên #263, ALL DONE 12:47:19Z: 5/5 exit=0
  HOÀN CHỈNH — xem §5.2).
- **DECODE-276: số F chờ parent** (P3 đề xuất 299 → 338 vì 39 file P1 trong S1; phương án
  300/299 — thuộc P3/T10/parent). **T56 = 0 file trong cửa DECODE và W1** (W1 không mở;
  mọi lần ghi trước marker 11:45:48Z hoặc sau GO 12:22:19Z; watcher gen 32 poll cuối ghi được
  11:45:45Z, 3 s trước marker, 127 dòng poll trong cửa tự nuốt theo thiết kế,
  W1-SKIP-SUMMARY 12:22:27Z).
- **F mới của T56 đợt này: 0 F.**

## §2. POSTBOOT
### §2.1. Boot #262 — PASS FINAL (chết theo reboot #82 trước khi đợt mở — FINAL-eligible)
- btime 1796980050 = 09:07:30Z; boot_id `8dabb4a4-c1ea-4f1c-9c21-fe72376ac974`; kernel GIỮ.
- **Sống 8.576 s** (09:07:30Z → 11:30:26Z = 2h22m56s, chết theo reboot #82; parent đóng 275
  lúc aggregate mtime 10:49:58Z, #262 còn sống thêm 40m28s sau đó).
- Bằng chứng PASS lúc còn sống (T56-275, parent (g)-275 xác nhận PASS chưa FINAL):
  replay mẫu chuẩn dpkg.log **1.569 dòng / md5 `a82c49300526ae98fe04ae2410312434`**,
  entry đầu 09:08:16Z (boot+46 s), entry cuối 09:14:25Z (boot+6m55s, libc-bin 2.39-0ubuntu8.13);
  cache 210; lists 37; gst_sys 269; KHÔNG repair.
- poll0 `round275-t56/t5-postboot-poll0-8dabb4a4.log` 816 B / md5 `a6e4418fa54429b5ea76e6713a8620b4`,
  exit 0, 09:51:55Z (boot+44m25s; muộn vì DECODE rerun + W1 chặn spawn watcher đợt 275).
- Selfcheck `round275-t56/smoke/selfcheck-postboot-275t56-boot8dabb4a4.txt` 929 B /
  md5 `7ac9998663dddba5e9fd3cd401479b32` (09:52:10Z; 6/6 lib, GST 1624/269, libgst* 79,
  dpkg 1569, cache 210, lists 37, MemAvailable 1617 MB, Balloon 4.562.608 kB).
- Cờ `round275-t56/POSTBOOT_PASS-8dabb4a4` 1.752 B / md5 `f6f7f1b181fdaee8298f37ac26452f91`
  viết 09:52:37Z lúc #262 còn sống — T56-276 kiểm lại md5 trên đĩa khớp; T01-276 + T5-276
  cũng kiểm lại khớp từng số. Route O8 đợt 275 mở qua cờ này (T8 O8-GATE-PASS 10:10:16Z,
  T56 cross-check 10:14:13Z, cả hai 3/3 21/21).
- Ổn định: gen 31 121 poll md5 `a82c4930` gst_sys=269 cache=210 lists=37 từ 09:51:55Z tới
  poll cuối 10:52:14Z (T5-276 đếm trực tiếp snapshot, khớp); sau đó lan 275 dừng ghi giữa đời
  (xem §3) — đuôi mù 10:52:14Z → 11:30:26Z (2.292 s) không quan sát được, nhưng trạng thái
  FULL/PASS đã đứng vững 1,00 giờ poll liên tục + dpkg đóng băng từ boot+415 s; không cơ chế
  nào trong bằng chứng cho thấy replay hỏng ngược sau REPLAY_DONE + POSTBOOT PASS
  (caveat cùng mẫu T5-276 §1c).
- Corroboration: T5-276 Replay #262 = FULL FINAL (gen 31) + pin #262 KĐDK FINAL (đuôi mù);
  T01-276 survey #262 hồ sơ khớp (cờ md5, gen 31 poll cuối 10:52:14Z không END).
  **Đính chính nhỏ: T01-276 §2.2 ghi gen 31 "dừng theo cái chết của #262" là SAI thời điểm —
  gen 31 dừng ghi 10:52:14Z, 38m12s TRƯỚC khi #262 chết (T5-276 §0 đúng).** Số đo không đổi.
- Verdict file: `round276-t56/POSTBOOT_FINAL-8dabb4a4-T56-276.txt` — 1.855 B /
  md5 `44f8be5fe8ce3ac804924c16b3b3d4c6` / viết 12:23:02Z (gate CLEAR, sau DECODE GO;
  lần thử 11:45:57Z bị gate-check chặn vì marker DECODE — không ghi trong cửa).

### §2.2. Boot #263 — FAIL (đang sống; QUAN SÁT, chưa FINAL, không cờ, không repair)
- btime 1796988626 = 11:30:26Z; boot_id `1dedbcc6-6fa4-4524-b496-597a6d432450`; kernel GIỮ.
- T56 xác minh trực tiếp 11:37Z + 13:03Z: uptime -s 11:30:26Z; boot_id = 1dedbcc6…;
  /tmp birth 11:30:43.35Z = boot+17,3 s (WIPE mới).
- Replay LỆCH mẫu chuẩn lần nữa (khác cả #261 lẫn #262): dpkg.log **1.729 dòng /
  md5 `8013112c5c9c23fecaa79b54f39f6844`**, 2 dòng startup 11:35:41Z (boot+5m15s),
  unpack bắt đầu 11:43:17Z (boot+12m51s), entry cuối 11:53:55Z (xdg-dbus-proxy
  0.1.5-1ubuntu0.2 — cùng gói cuối như #261), đóng băng từ đó tới lúc chốt;
  cache 203; lists 30; gst_sys 119. So mẫu: #262 chuẩn 1.569/269/210/37 PASS;
  #261 1.608/0/154/19 FAIL; #263 1.729/119/203/30 FAIL một phần (có GST một phần +
  gst-inspect, thiếu libEGL + plugins-bad/gl + libwebkitgtk-6.0-4 + libgtk-4-media-gstreamer).
  KHÔNG repair. Nguyên nhân ledger lệch chưa xác minh được (journal volatile chỉ giữ boot hiện tại).
- Gen 32 quan sát trực tiếp: START 11:39:12Z init_lines=2 cache=210 lists=3 gst_sys=0;
  polls dpkg 117 (11:43:43Z) → 217 → 292 → 370 → 422 (11:45:45Z, gst_sys=31, lists=30)
  rồi cửa DECODE nuốt 127 dòng; poll đầu sau GO 12:22:26Z dpkg=1729 md5 `8013112c`
  gst_sys=119 cache=203 lists=30 → REPLAY_DONE 12:22:26Z + poll0 exit=1 +
  "REPLAY_DONE nhung postboot FAIL (exit=1) — KHONG ghi co, cho T5 xu ly tay" 12:22:26Z.
  Replay thực tế xong 11:53:55Z (dpkg đóng băng, T56 đọc trực tiếp 11:54Z: 1.729 dòng)
  — REPLAY_DONE/poll0 muộn vì cửa DECODE chặn ghi log, không phải replay chưa xong.
- poll0 `round276-t56/t5-postboot-poll0-1dedbcc6.log` 896 B /
  md5 `ae073b3cf52f903a96b8ac5de230d1c0`, exit 1, 12:22:26Z: FAIL libs thiếu libEGL.so.1;
  GST thư mục hệ thống thật, plugin hệ thống=119, debroot=269, PASS isomp4 + libav;
  FAIL apt chưa cài 4 package (gstreamer1.0-plugins-bad, gstreamer1.0-gl,
  libwebkitgtk-6.0-4, libgtk-4-media-gstreamer); "KET LUAN: CHUA DU".
- Selfcheck `round276-t56/smoke/selfcheck-postboot-276t56-boot1dedbcc6.txt` 932 B /
  md5 `30525615eefbccf4e401f720034ee998` (đo 12:23:13Z, gate CLEAR; lib 5/6 — thiếu libEGL,
  có libgstreamer/libavif/libdw/libevdev/libevent-2.1.so.7; GST inspect 1.266, plugin dir 119,
  libgst* 36, libgstreamer-1.0.so.0 CÓ; dpkg 1729, cache 203, lists 30,
  MemAvailable 1550 MB, Balloon 5.095.440 kB; gst-plugin-scanner VẮNG, gst-inspect-1.0 CÓ).
- Ổn định: gen 32 polls md5 `8013112c` liên tục 12:22:26Z → lúc chốt, apt=[] dpkg=[]
  (log đang ghi tiếp; size/md5 lúc parent đọc sẽ khác). 0 poll lệch md5 sau REPLAY_DONE.
- Hệ quả: route O8 qua cờ POSTBOOT_PASS*/poll-PASS trên #263 ĐÓNG; harness/O8 đợt 276 chạy
  qua thay thế chuẩn harness-6/6-on-boot + debroot GST 269 (T8 + T56 cùng route, §5).
  T4 gate0 không đạt vì postboot_exit=1 → W1 không mở tính tới lúc chốt (thuộc T4/parent phán).
  KHÔNG viết cờ PASS giả cho #263, KHÔNG repair (MONITOR_ONLY). #263 còn sống —
  POSTBOOT FINAL khi #263 chết (T56-277), verdict hiện tại FAIL/QUAN SÁT.
- Corroboration: T01-276 survey boot hiện tại 11:37Z (btime/boot_id khớp, cờ POSTBOOT chưa có,
  watcher gen kế tiếp chưa có lúc đo — đúng thời điểm, gen 32 spawn 11:39:12Z);
  T8-276 selfcheck #263 ×2 + ghi POSTBOOT #263 chưa PASS thiếu libEGL, O8 gate qua thay thế chuẩn;
  T4 poll postboot_exit=1 từ #60 (12:22:53Z) trở đi, dpkg_lines=1729 khớp từng số.

### §2.3. Boot #261/#260/#259/#258 — kiểm lại: giữ nguyên
- #261 (eab773e5, sống 7.242 s, chết #81): FAIL FINAL giữ (parent (g)-275; T5-276 Replay #261
  FAIL FINAL corroborate). #260 (f4abdf9b, sống 7.147 s, chết #80): PASS FINAL giữ
  (T5-276 Replay #260 FULL FINAL). #259/#258 PASS FINAL giữ (parent (g)-275).
  Không phán lại, không viết cờ hồi.

## §3. WATCHER
- **Gen 31 (pid 25032, spawn 09:51:55Z trên #262, setsid nohup) — DỪNG GHI GIỮA ĐỜI #262,
  KHÔNG PHẢI F của T56, KHÔNG chết theo reboot.** 121 poll ổn định `1569/a82c4930`
  09:51:55Z–10:52:14Z; log `round275-t56/replay-watch-275.log` 18.394 B / 147 dòng /
  md5 `ab4b87554e25c10975a449c1a0ec668a`, poll cuối 10:52:14Z, KHÔNG dòng END
  (END dự kiến 11:35:51Z = hạn cứng 275). Lan 275/275b cùng dừng ~10:51–10:52Z
  (sampler main cuối 10:51:48Z, live 10:51:44Z, marker-watch 10:52:08Z — T5-276 §0;
  aggregate 275 ghi xong 10:49:58Z, dừng lan trùng thời điểm đóng đợt; nguyên nhân
  chưa xác minh được từ đĩa). #262 sống thêm 38m12s; reboot #82 11:30:26Z giết nốt
  mọi process còn lại. Brief giao "gen 31 trên #262 đã chết theo reboot" — đính chính
  thời điểm như trên, kết luận gen kế tiếp không đổi.
- Khoảng không-watcher: 10:52:14Z → 11:39:12Z = **46m58s**.
- **Gen 32 (pid 8496, spawn 11:39:12Z trên #263, setsid nohup) ĐANG CHẠY.** Gate-check spawn
  PASS 2/2 11:39:11Z (trước marker DECODE 11:45:48Z; ps kiểm trước spawn: không watcher nào chạy).
  START init_lines=2 init_md5=e0358f2f init_mtime=11:35:41Z cache=210 lists=3 gst_sys=0;
  MONITOR "CHUA PASS"; polls quan sát replay trực tiếp (dpkg 2 → 422 trước marker,
  gst_sys 0 → 31, lists 3 → 30, apt=[827] rồi các pid apt/dpkg nối tiếp);
  poll trong cửa DECODE tự nuốt (127 dòng, W1-SKIP-SUMMARY 12:22:27Z);
  REPLAY_DONE + poll0 exit=1 FAIL 12:22:26Z; polls ổn định `1729/8013112c` từ đó;
  END 14:35:51Z (hạn cứng đợt 276). Log `round276-t56/replay-watch-276.log`
  (102 dòng lúc kiểm ~13:03Z, đang ghi tiếp).
- Kit watcher: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round276-t56/replay-watch-276.sh`
  (header viết lại hoàn toàn cho 276; body giữ logic 275; `bash -n` OK; MONITOR_ONLY=1;
  W1_PATHS đủ round276-t4/round276-p3 + round275 + round274 + lịch sử 273/270/268/265/264).

## §4. KIT round276-t56 (đã tạo, gate CLEAR từng bước)
- Vị trí: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round276-t56/`.
  Copy scripts từ round275-t56 + sed: `275t56→276t56`, `275T56→276T56`, `round275→round276`,
  `t56-275→t56-276`, `stale275→stale276`, `prune-144→prune-145`; re-baseline EXPECT_BOOT
  sang #263 (1dedbcc6/1796988626) trong o8-driver/run-webkit/run-webkit-5pha/run-chromium;
  giờ: mở 11:35:51, FREEZE 13:35:51, hạn cứng 14:35:51. Chỉ giữ scripts, xóa artifact
  chạy của 275 khỏi bản copy; header replay-watch viết lại hoàn toàn.
- **Bounds prune-145 kiểm cả hai dạng:** OPEN datetime(2026,12,11,11,35,51),
  CLOSE datetime(2026,12,11,14,35,51), LO datetime(2026,12,4,11,35,51),
  HI datetime(2026,12,4,14,35,51) + find-strings "2026-12-04 11:35:51 UTC" /
  "2026-12-04 14:35:51 UTC" — khớp nhau, assert qua.
- **o8-driver: bổ sung round275-t56/t5 vào cả hai danh sách glob POSTBOOT** (sed round275→276
  làm rơi thư mục 275 nơi cờ #262 nằm — cùng cơ chế F-245-T8-16; hai danh sách đồng nhất,
  o8gate-glob 9/0 xác nhận) + giữ substitute đọc summary harness của T8
  (round276-t8/smoke/run-webkit-summary.txt) — đợt này substitute LÀ route thật dùng
  (POSTBOOT #263 FAIL), điều kiện BOOT-CHECK-OK + ALL DONE + selfcheck không đổi.
- Gate-check script bổ sung đường round275-t4/p3 bên cạnh round276 + round274
  (phòng marker sót); verify-prune W1_PATHS bổ sung round275 tương tự.

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check — 3/3 PASS trên #263 (SAU T8 verify, đúng thứ tự lane)
- Bundle: `apps/web/dist/assets/index-CFSnJYnR.js` **1.861.806 B / md5
  `d642632c7f490603a639ba9907c68ef2`** (mtime 11:39Z — P1 build trong đợt 276, sau C8GarxbG
  của 275; đính chính (p)(2)-275 đứng: không ghi DA3R7cKv); preview.tsx md5 `230e9209`
  (đổi từ `fc77a247`), styles.css md5 `6252a9a3` giữ nguyên. O8 driver chạy vite dev server
  (source), không chạy file dist trực tiếp (tiền lệ 272–275). Không rebuild verify đợt này
  (bundle/md5 ghi nguyên trạng lúc chạy; P1/T8 là owner build/harness).
- Thứ tự: T8 harness ALL DONE 12:47:19Z → T8 O8 DONE 12:58:51Z (webkit1=124 att1 timeout,
  att2 21/21, chromium 21/21; O8-GATE-PASS 12:48:10Z qua harness-6/6-on-boot) →
  T56 cross-check gate-check PASS 2/2 12:59:38Z, lock t56-round276 port 5560 acquire
  12:59:39Z, nhả 13:02:57Z (hold 198 s). KHÔNG đua lock.
- **Kết quả (HOÀN TẤT 13:02:57Z):** BOOT-CHECK-OK (#263, khớp kỳ vọng re-baseline);
  O8-GATE poll=1 postboot=1 (harness-6/6-on-boot F-245-T8-1-standard, summary T8),
  gst_so=269, gst_deb=269, inspect=1.266, dpkg=1.729 → O8-GATE-PASS 12:59:40Z.
  WebKit att1 exit=0 **21/21 pass** (exit 13:00:54Z, JSON 10.255 B); att2 exit=0
  **21/21 pass** (exit 13:01:56Z, JSON 10.255 B) — bỏ qua probe S1 (att1 PASS).
  Chromium exit=0 **21/21 pass** (JSON 12.620 B). **O8 DONE 13:02:57Z
  webkit1=0 webkit2=0 chromium=0.** Phase-gate: 8 kiểm / 0 hold / 0 mid-window.
- Đối chiếu T8 từng số: T8 O8 DONE 12:58:51Z webkit1=124 webkit2=0 chromium=0;
  att2 21/21 (JSON 10.253 B) = T56 att2 21/21 (10.255 B, chênh 2 B do timestamp/pid);
  chromium 21/21 (12.609 B) = T56 21/21 (12.620 B); gate poll=1 harness-6/6, gst_so=269,
  inspect=1.266, dpkg=1.729 KHỚP cả hai; preview.tsx `230e9209` KHỚP cả hai log driver.
  KHÁC duy nhất: att1 — T8 exit=124 timeout 480 s kẹt S2 `page.setInputFiles` từ 12:48:25Z
  (JSON 1.861 B, probe S1 sau đó exit=0 storeAlive 0 pageErrs), T56 att1 exit=0 21/21
  trọn vẹn 74 s. Cross-check xác nhận att1 timeout là hang thoáng qua ở import WebKit,
  không hồi quy S1/S2/mask-track; nhưng chuẩn FULL PASS của T8 owner đợt này là 2/3 —
  chuỗi O8 thuộc T8/parent phán (T8 đề xuất GIỮ 17), T56 không phán chuỗi.
  F-268-T8-3 tái hiện 2 lần trong harness T8 — thuộc T8/parent, T56 không phán.
### §5.2. Harness 5 pha — KHÔNG CHẠY LẠI (T8 đã chạy run 1 trên #263)
- T8 run 1, ALL DONE 12:47:19Z: **5/5 exit=0 HOÀN CHỈNH** — webkit 84l10=0 (E4 PASS),
  webkit 85m4=0, chromium 84l10=0, chromium 85m4=0, chromium 86n2=0 (P6 KHÔNG-KẸT);
  webkit 86n2 = -1 (skip theo thiết kế). Phase-gate T8: 17 kiểm / 0 hold / 0 mid-window.
  Harness chạy trên #263 (POSTBOOT FAIL nhưng qua debroot + thay thế chuẩn; T8 launch
  12:33:41Z sau khi chờ W1 không mở). T56 không chạy lại (tiền lệ 273–275).
### §5.3. Suites (chạy TRƯỚC DECODE + TRƯỚC harness — gate CLEAR 11:39–11:45Z)
- fail-loud: **29/0/0** ngay lần đầu (Xvfb :199 trống lúc chạy; bài học F-262-T56-11 đứng).
- waiter-glob (boot test=1dedbcc6): **21/0/0** (khớp 275; W7 GATE-MET boot hiện tại).
- bootcheck-waiter: **16/0/0** — kit re-baseline EXPECT_BOOT sang #263 lúc copy.
- o8gate-glob: **9/0** (khớp 275; hai danh sách dir đồng nhất sau khi bổ sung round275).
- **Tổng suites: 75 PASS / 0 FAIL / 0 SKIP.** Suites kiểm cơ chế gate/waiter/bootcheck,
  không cần GST hệ thống; kết quả không bị POSTBOOT #263 FAIL làm sai lệch.

## §6. STALE (3 lần đếm bằng script; lần 1 --stale-only + prune-145 full, lần 2–3 --stale-only)
- Lần 1 (11:45:35Z, `--stale-only`, gate PASS): **ACQ 1.572 / REL 1.543 / ACQ-REL 29,
  orphans 29, unmatched REL 0, running holds 0 → STALE thật = 29** (khớp lần 3 đợt 275
  từng số; orphan mới nhất t8-round268 09/12 19:25:22Z port 5490 — y hệt 273–275;
  newest ACQ t56-round275 10:14:13Z, newest REL t56-round275 hold 191 s 10:17:24Z).
- **Prune-145** (11:45:40Z, full, gate PASS 2/2): **bounds OK (open-168h =
  2026-12-04T11:35:51Z, close-168h = 2026-12-04T14:35:51Z); queue 91 → 91;
  candidates 0 (python [] = find []); overdue (>168h) 36; DELETED 0 file.**
  Queue 91 (275 sau prune: 89; +2 entry lock mới trước lúc prune đợt này).
  Bằng chứng: `prune-candidates.txt` / `prune-deleted.txt` / `prune-time.txt` /
  `stale276-check.txt` 1.641 B.
- Lần 2 (12:23:19Z, `--stale-only`, sau DECODE GO): **ACQ 1.572 / REL 1.543 / orphans 29,
  running holds 0 → STALE thật = 29** (chưa lock mới nào trong cửa DECODE — T4 gate0
  không đạt, harness chưa chạy).
- Lần 3 (13:03:10Z, `--stale-only`, sau O8 cross-check): **ACQ 1.579 / REL 1.550 /
  orphans 29, running holds 0 → STALE thật = 29** (ACQ/REL +7/+7 là lock harness 5 pha
  T8 + O8 T8 + O8 T56, newest ACQ t56-round276 12:59:39Z port 5560, newest REL
  t56-round276 hold 198 s 13:02:57Z — đã nhả hết). **STALE GIỮ 29 qua 276.**

## §7. DECODE-276 (đối chiếu P3-276 — P3 đã nộp LIMITS +.done; số F do P3/T10/parent quyết)
- Marker DECODE-MEASURING đặt **11:45:48.00Z** (cả 2 đường goals hidden_files + repo-1,
  cùng giây; smoke P3). Smoke att1 exit=0, JSON done 11:47:51Z.
- Driver bắt đầu **11:48:55Z trên #263**; long OK 11:54:02Z, a OK 12:03:23Z,
  b OK 12:10:50Z, c OK 12:17:26Z, d OK 12:22:19Z. **GO 12:22:19Z** (5/5 OK att1,
  single driver, không reboot giữa cửa — khác 275 reboot #81 giữa D1a).
  Cửa: S1 [11:45:48Z, 11:47:51Z], G1 [11:47:51Z, 11:48:55Z], D1a [11:48:55Z, 12:22:19Z] (P3).
- P3 đề xuất DECODE 299 → **338** (39 file P1 ghi trong S1, kéo dài ~36 s sau marker;
  phương án 1 F theo nguyên nhân → 300, caveat lệnh-đang-bay → 299) — parent quyết FINAL,
  T56 không phán. Repo-1 đổi trong cửa: 0 file (P3).
- **T56 = 0 file trong cửa DECODE:** mọi lần ghi của T56 đều trước marker 11:45:48Z
  (kit copy/sed 11:37–11:39Z, spawn gen 32 11:39:12Z, suites 11:39–11:45Z,
  STALE/prune-145 11:45:35–11:45:40Z) hoặc sau GO 12:22:19Z (verdict/selfcheck/STALE
  12:23Z, O8 cross-check 12:59–13:02Z). Trong cửa chỉ có log watcher gen 32 tự nuốt
  (poll cuối ghi được 11:45:45Z, 3 s trước marker; 127 dòng bị nuốt, W1-SKIP-SUMMARY
  12:22:27Z). Lần thử ghi verdict 11:45:57Z bị gate-check `|| exit 1` chặn thật sự —
  không file nào được ghi. **F-272-T56-1 không tái phát.**
- Gate-check của T56 trong đợt: mọi lần ghi đều PASS 2/2 ngay trước với `|| exit 1`
  thật sự, trừ lần bị chặn trên (đúng thiết kế).

## §8. W1 (KHÔNG MỞ tính tới lúc T56 chốt)
- W1-ACTIVE không tồn tại ở bất kỳ đường nào trong suốt 11:35:51Z → lúc chốt (~13:03Z,
  kiểm trực tiếp nhiều lần + gate-check PASS 2/2 mọi lần ghi). Nguyên nhân: T4 gate0
  không đạt vì POSTBOOT #263 FAIL (postboot_exit=1, T4 poll #60 12:22:53Z → #92 12:47:18Z
  gate0=khong-dat, dpkg_lines=1729); T8 chờ W1 12:22–12:33Z rồi launch harness để kịp FREEZE
  (phase-gate + vite lock bảo vệ; T8 ghi rõ lệch nhịp). Yên #140/W1 FINAL thuộc T4-276
  (chưa nộp LIMITS lúc T56 chốt; T10 đối chiếu). Nếu W1 mở sau khi T56 nộp,
  LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.

## §9. REBOOT / /tmp (chỉ BÁO CÁO SỰ KIỆN — parent quyết THẬT/KHÔNG ở §14.2)
- **Reboot #82: #262 → #263, 11:30:26Z** (btime #263 = 1796988626;
  boot_id `1dedbcc6-6fa4-4524-b496-597a6d432450`; kernel 7.0.0-56-generic GIỮ).
  Xảy ra sau khi parent đóng 275 (aggregate mtime 10:49:58Z), trước khi đợt 276 mở
  (11:35:51Z) 5m25s — không cắt cửa đo nào của 275 hay 276. #262 sống 8.576 s.
  Nhịp reboot: #80→#81 2h00m42s; #81→#82 2h22m56s. T56 không phán reboot THẬT/KHÔNG.
- **/tmp WIPE mới** (birth /tmp 11:30:43.35Z = boot+17,3 s). Hậu quả với T56: scratch
  O8/suites đợt 275 trong /tmp mất theo wipe; log suites/O8 đã ghi vào kit nên còn nguyên.
- Lan 275 dừng ghi ~10:51–10:52Z giữa đời #262 (xem §3) — sự kiện hạ tầng/quy trình,
  nguyên nhân chưa xác minh; hệ quả: đuôi mù POSTBOOT/pin #262 (T5-276 pin KĐDK).

## §10. ĐỐI CHIẾU CHÉO CÁC LANE (đã đọc, KHÔNG xung đột với T56 trừ đính chính ghi rõ)
### §10.1. Đã nộp LIMITS +.done lúc T56 chốt: T01/T1/T2/T5/T7/P1/P2/P3/P4/T8/T9
- **T01-276**: GAP §202 append; survey boot hiện tại 11:37Z khớp T56 (btime/boot_id, cờ
  POSTBOOT chưa có, watcher chưa có lúc đo); survey #262 hồ sơ khớp trừ đính chính
  thời điểm gen 31 dừng (§2.1).
- **T5-276**: pin #260/#261 KHÔNG GHIM FINAL, pin #262 KĐDK FINAL; Replay #260 FULL FINAL,
  #261 FAIL FINAL, #262 FULL FINAL (gen 31, 121 poll — khớp T56 từng số); lan dừng ghi
  ~10:51–10:52Z giữa đời #262 — corroborate §3. POSTBOOT #262 FINAL giao T56-276 — đã phán §2.1.
- **P3-276**: DECODE marker/driver/GO khớp §7 từng số; đề xuất DECODE 338 (39 F P1 trong S1)
  chờ parent; F-276-P3-1 tự báo (segfault analysis, không ghi trong cửa).
- **T8-276**: harness 5/5 HOÀN CHỈNH trên #263 (ALL DONE 12:47:19Z); O8 2/3 (att1 timeout
  124, att2 + chromium 21/21, DONE 12:58:51Z, gate qua harness-6/6-on-boot);
  F-268-T8-3 tái hiện 2 lần; POSTBOOT #263 chưa PASS thiếu libEGL — khớp T56 từng số
  trừ att1 (cross-check T56 att1 PASS, §5.1). Đề xuất O8 GIỮ 17 thuộc T8/parent.
- **T1/T2/T7/P1/P2/P4/T9-276**: đã nộp +.done; không xung đột số đo của T56
  (bundle CFSnJYnR do P1 build 11:39Z — T56 ghi nguyên trạng §5.1).
### §10.2. Chưa nộp đủ cờ lúc T56 chốt (T10 đối chiếu)
- T4-276 (LIMITS chưa có trên đĩa lúc chốt — yên #140/W1, gate0 không đạt vì POSTBOOT #263 FAIL).
### §10.3. Quan sát ngoài lane (ghi 1 dòng, không điều tra thêm)
- (a) Ledger replay lệch mẫu 2/3 boot gần nhất (#261 FAIL 1.608/0, #262 chuẩn PASS,
  #263 FAIL một phần 1.729/119) — mẫu chuẩn không còn là mặc định; nguyên nhân chưa xác minh.
- (b) Cache apt 210 (#262) → 203 (#263) sau replay #263, lists 37 → 30 — replay #263
  cài tập khác và tiêu thụ một phần cache.
- (c) POSTBOOT FAIL chặn cả T4 gate0 (W1 không mở) lẫn route cờ/poll O8, nhưng harness/O8
  vẫn đo được qua debroot + thay thế chuẩn — nợ hạ tầng, không phải hồi quy sản phẩm đo được.

## §11. EVIDENCE (md5/size/mtime trên đĩa — kiểm lúc chốt)
- `round275-t56/replay-watch-275.log` (gen 30+31) — 18.394 B / 147 dòng /
  md5 `ab4b87554e25c10975a449c1a0ec668a` (gen 31 poll cuối 10:52:14Z, không END).
- `round275-t56/POSTBOOT_PASS-8dabb4a4` — 1.752 B / `f6f7f1b181fdaee8298f37ac26452f91` / 09:52Z.
- `round276-t56/POSTBOOT_FINAL-8dabb4a4-T56-276.txt` — 1.855 B /
  `44f8be5fe8ce3ac804924c16b3b3d4c6` / 12:23:02Z.
- `round276-t56/replay-watch-276.log` (gen 32) — START 11:39:12Z pid 8496,
  REPLAY_DONE + poll0 exit=1 12:22:26Z, W1-SKIP-SUMMARY 127 dòng 12:22:27Z
  [102 dòng lúc kiểm ~13:03Z, log đang ghi tiếp — size/md5 lúc parent đọc sẽ khác].
- `round276-t56/t5-postboot-poll0-1dedbcc6.log` — 896 B /
  `ae073b3cf52f903a96b8ac5de230d1c0` / 12:22:26Z exit 1.
- `round276-t56/smoke/selfcheck-postboot-276t56-boot1dedbcc6.txt` — 932 B /
  `30525615eefbccf4e401f720034ee998` / 12:23:13Z.
- O8: `o8-276t56.log` — 21.239 B / `1e6baf36ef0a59271f7efee818847554` (13:02Z);
  `phase-gate-276t56.log` 1.388 B; JSON attempt1 10.255 B, attempt2 10.255 B,
  chromium 12.620 B. Vite lock t56-round276 ACQUIRED 12:59:39Z port 5560,
  RELEASED 13:02:57Z hold 198 s.
- T8 O8 (đối chiếu): O8 DONE 12:58:51Z webkit1=124 webkit2=0 chromium=0;
  O8-GATE-PASS 12:48:10Z qua harness-6/6-on-boot; harness ALL DONE 12:47:19Z 5/5.
- STALE: `stale276-check.txt` 1.641 B (13:03:10Z); prune-145 candidates/deleted/time.
- Suites: fail-loud 29/0/0; waiter-glob 21/0/0 (boot test=1dedbcc6);
  bootcheck-waiter 16/0/0; o8gate-glob 9/0. Log trong `smoke/test-*-276t56.log`.
- Bundle CFSnJYnR: dist `index-CFSnJYnR.js` 1.861.806 B /
  `d642632c7f490603a639ba9907c68ef2` (P1 build 11:39Z; không rebuild verify đợt này — xem §5.1).

## §12. SỐ NỘP
- Nộp trước FREEZE ~13:35:51Z, trước hạn cứng 14:35:51Z. DECODE (11:45–12:22Z) +
  harness/O8 T8 (12:33–12:58Z) + O8 cross-check (12:59–13:02Z) đều trong giờ; W1 không mở.
- POSTBOOT: #262 PASS FINAL (verdict file mới); #263 FAIL/QUAN SÁT (poll0 exit=1,
  không cờ, không repair, chưa FINAL); #261 FAIL FINAL + #260/#259/#258 PASS FINAL giữ.
- Watcher: gen 31 dừng ghi giữa đời #262 (không END), gen 32 đang chạy trên #263;
  khoảng không-watcher 46m58s.
- O8: cross-check 3/3 PASS 21/21 trên #263 — SAU T8 (2/3, att1 timeout), att2/chromium
  khớp T8 từng số, att1 T56 PASS chứng minh timeout T8 là hang thoáng qua.
- STALE: GIỮ 29 (3 lần đếm). Prune-145: 0 xóa, queue 91 → 91.
- Suites: 75 PASS / 0 FAIL / 0 SKIP.
- Harness 5 pha: không chạy lại (T8 run 1 trên #263: 5/5 HOÀN CHỈNH).
- DECODE: số F chờ P3/T10/parent (P3 đề xuất 338); T56 = 0 file trong cửa DECODE/W1.
- F mới của T56: 0 F.
- 3 cờ: (1) `docs/PHASE9_ROUND276_T56_LIMITS.md`; (2) `.done` 0 byte cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round276-t56.txt`.
