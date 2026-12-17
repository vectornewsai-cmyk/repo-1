# PHASE9_ROUND272_T56_LIMITS.md — T56 đợt 272: POSTBOOT / watcher / STALE / O8 / suites

Đợt 272 mở 20:35:51Z 10/12/2026 (03:35:51 +07 11/12); hạn cứng 23:35:51Z (06:35:51 +07 11/12); FREEZE ~22:35:51Z.
Nộp 23:13Z (SAU FREEZE — T56 nộp muộn vì reboot #75/#76 + W1 của T4 + vòng lặp spawn lỗi pgrep; xem §1/§3/§9).
Neo đợt 271 ĐÃ ĐÓNG (parent, 00:52 +07 11/12, ĐỢT SẠCH #49): r271 = 14/50/30/28; 204–271 = 861/3.445/3.208/3.161.
Aggregate 271: 97.514 B / md5 `42193142cb236f03e5805747df0d6cda`. (q) parent-271 = 75.
Boot lúc mở đợt: #255 (btime 1796934908 = 20:35:08Z; reboot #74 #254→#255 ~43 giây TRƯỚC khi đợt mở). /tmp WIPE #21 lúc mở đợt.
REBOOT #75 GIỮA ĐỢT: #255→#256 lúc 21:05:43Z (btime #256 = 1796936743; boot_id bc5b4d1e-bcea-40ac-8b3f-dd837aa124ad;
kernel 7.0.0-56-generic GIỮ). #255 sống 1.835 s (30m35s). /tmp WIPE #22 (birth /tmp 21:06:00.73Z = boot+17,7 s).
REBOOT #76 CUỐI ĐỢT: #256→#257 lúc 23:06:25Z (btime #257 = 1796943985; boot_id 255405e3-c3a8-4cec-8075-adcdf29b59fd;
kernel 7.0.0-56-generic GIỮ). #256 sống 7.242 s (2h0m42s). /tmp WIPE #23 (birth /tmp 23:06:43.34Z = boot+18,3 s).
DECODE-272: marker 20:52:22Z (smoke) → driver 20:55:50Z → GO 21:40:09Z (driver khởi động lại 21:09:34Z trên #256 sau #75).
T56: 0 F mới trong đợt. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock.

## §1. TÓM TẮT
- **POSTBOOT: #253 = PASS FINAL; #254 = PASS FINAL; #255 = PASS FINAL; #256 = PASS FINAL** (chết theo #76 —
  verdict viết 23:08Z sau reboot); **#257 = PASS (chưa FINAL — còn sống; gen 25 đang quan sát, poll0 chờ replay xong).**
  #251/#252 = PASS FINAL (parent (g)-271; không phán lại). #250 KHÔNG PASS (đã đóng).
- **Watcher: gen 24 (pid 67687, spawn 22:53:34Z trên #256) CHẾT THEO REBOOT #76; gen 25 (pid 2265, spawn 23:09:07Z
  trên #257, setsid nohup) ĐANG CHẠY** — START 23:09:07Z, init dpkg 2 dòng (replay #257 đang chạy), poll0 chờ
  REPLAY_DONE. Gen 23 chết theo #75. Khoảng không-watcher: (a) 16:33:54Z → 20:51:03Z (~4h17m); (b) 21:05:43Z →
  22:53:34Z = 1h47m51s; (c) 23:06:25Z → 23:09:07Z = 2m42s.
- **O8: 3/3 PASS — WebKit att1 21/21 (22:57:41Z), WebKit att2 21/21 (22:58:42Z), Chromium 21/21 (22:59:42Z);
  O8 DONE 22:59:42Z webkit1=0 webkit2=0 chromium=0; PHASE-GATE-TONG-KET: kiem=8 hold=0 mid-window=0.**
  T8-272 O8 KHÔNG CHẠY (gate postboot #256 không có bằng chứng lúc T8 poll 22:15–22:16Z; CHUAN chặn vì 85m4=1)
  nên O8 của T56 là phép đo O8 DUY NHẤT đợt này. Bundle DpsjYYVi đo O8 lần đầu: 21/21 cả 3 run.
  (Parent phán chuỗi O8 ở §14.2-272; T8 đề xuất GIỮ 14 vì T8 không chạy — parent đối chiếu với 3/3 của T56.)
- **STALE: 29 (3 lần đếm: 29 / 29 / 29).** Lần 2 ghi 30 orphan nhưng 1 là lock vite O8 đang chạy → thật vẫn 29.
  Prune-141: xóa 1 file (cooldown-t8-round228); queue 88 → 87.
- **Suites: 73 PASS / 2 FAIL / 0 SKIP** (271: 76/76). fail-loud 29/0/0; waiter-glob 21/0/0 (boot test=bc5b4d1e);
  bootcheck-waiter 14/2/0 — 2 FAIL là HARNESS STALE (extract script mặc định EXPECT_BOOT #255, boot hiện tại
  #257; đã verify đúng bằng env override: rc=0 + BOOT-CHECK-OK cả hai engine); o8gate-glob 9/0.
- **Harness 5 pha: KHÔNG CHẠY LẠI** (T8 run 1 trên #256, ALL DONE 22:12:05Z: 4/5 exit=0 — xem §5.2).
- **DECODE-272: 291 → 292 (1 F)** = S1 0 + G1 1 + D1a 0 (theo P3-272). **F-271-T56-1 KHÔNG tái phát: 0 file kit T56
  trong cửa** (P3: "Repo-1 đổi trong cửa DECODE: 3 file → 0 file"; scan 21:41:56–21:42:48Z, 264.851 file).
- **F mới của T56 đợt này: 0 F.** (Vòng chờ gen 24 lỗi pgrep tự-match — lỗi công cụ, không phải F lane; xem §3 cuối.)

## §2. POSTBOOT
### §2.1. Boot #253 — PASS FINAL
- Cờ `round271-t56/POSTBOOT_PASS-ce8080be` kiểm trực tiếp trên đĩa ~20:42Z: 1.379 B /
  md5 `f4461fdc08dbf97800add351a599aa89`, mtime 15:35:55Z — KHỚP T56-271 §2.
- poll0/poll2 816 B / `5eb27311` exit 0; selfcheck 929 B / `0bb43eb4`.
- #253 chết theo #73 → FINAL-eligible → FINAL. Verdict file:
  `round272-t56/POSTBOOT_FINAL-ce8080be-T56-272.txt` — 528 B / `284186c2aa270c7cabe292045717fb4b` / 21:48Z.
### §2.2. Boot #254 — PASS FINAL (theo check-only T4, cùng cơ sở như #252 ở 271)
- KHÔNG có cờ `POSTBOOT_PASS-563108a1` nào trên đĩa (T56 + T01-272 find độc lập 20:42Z cùng kết quả).
- Bằng chứng: `round271-t4/poll-t4.log` — poll #145 16:36:31Z exit=1 (dpkg 1.379, apt=2, replay đang chạy);
  #146–#148 exit=1; **lật 0 ở poll #149 16:39:32Z** (gate0=T4-check-only, dpkg 1.569, apt=0, RAM 1.241 MB,
  load1 0,57); exit=0 GIỮ LIÊN TỤC #149→#176 (16:39:32Z→16:59:52Z, 28 poll).
- **7 log gate0wait i2-149..173 byte-identical, 816 B / md5 `e1e3c624151c14e9ce39854240435459`**,
  kết luận "DU DIEU KIEN chay WebKit (boot 2026-12-10 16:33:54)" (md5sum trực tiếp cả 7 lúc 20:44Z).
- Log i2-145 là FAIL cuối (869 B / `1633e09d`, "CHUA DU — libwebkitgtk-6.0-4 chưa cài").
- #254 chết theo #74 (btime #255 20:35:08Z) → FINAL-eligible → FINAL. Verdict file:
  `round272-t56/POSTBOOT_FINAL-563108a1-T56-272.txt` — 942 B / `3b7d0171e4c43acdc33943e233213e63` / 21:48Z.
### §2.3. Boot #255 — PASS FINAL (chết theo reboot #75 — FINAL-eligible)
- btime 1796934908 = 20:35:08Z; boot_id `a8df2a27-3538-45aa-bc52-d8f29e7a55f3`; kernel 7.0.0-56-generic GIỮ.
- **Sống 1.835 s** (20:35:08Z → 21:05:43Z, chết theo reboot #75) → FINAL-eligible.
- Replay xong: dpkg.log 1.569 dòng / md5 `e59b15fa`, entry đầu 20:35:41Z (boot+33s, theo T01-272 §1),
  entry cuối/mtime cuối 20:37:44Z (boot+2m36s, gọi cuối trigproc libc-bin 2.39-0ubuntu8.13);
  ổn định qua 2 lần đo (20:43Z + 20:44Z); cache 182.deb, lists 37, GST 269.so.
- poll0 `t5-postboot-poll0-a8df2a27.log` 816 B / md5 `3104b26891ec1d46f1562082af13479a`, exit 0,
  mtime 20:51:04Z (boot+15m56s). poll2 `t56-postboot-poll2-a8df2a27.log` 816 B / cùng md5, exit 0,
  mtime 20:52:06Z — **byte-identical poll0** (chạy sau poll0 62 s).
- Selfcheck `smoke/selfcheck-postboot-272t56-boota8df2a27.txt` 929 B /
  md5 `a9bcf641d20e2956ef8a5e50c9b5afe1`, mtime 20:52:11Z (6/6 lib, GST 1624/269, libgst* 79,
  dpkg 1569, cache 182, lists 37, MemAvailable 2383 MB, Balloon 4.103.008 kB; gst-plugin-scanner VANG,
  gst-inspect-1.0 CO; dmesg "Operation not permitted", journalctl "-- No entries --").
- Cả poll0/poll2/selfcheck đều viết TRƯỚC khi marker smoke lên 20:52:22Z, gate CLEAR từng lần.
  Kit trên đĩa SỐNG SÓT reboot #75 (md5 kiểm lại 21:14Z: poll0/poll2 `3104b268`, selfcheck `a9bcf641` — KHỚP).
- **Cờ `POSTBOOT_PASS-a8df2a27` VIẾT 21:44Z: 1.459 B / md5 `dc0778afb340f517d969d0c21b055155`.**
  Lần thử viết 20:54:02Z bị gate-check chặn ĐÚNG (DECODE-MEASURING đã lên 20:52:22Z ở cả 2 đường) —
  không phải F, gate hoạt động đúng. Verdict file:
  `round272-t56/POSTBOOT_FINAL-a8df2a27-T56-272.txt` — 769 B / `64b3b403cc8ddca8a52f83eaa6c06fff` / 21:48Z.
- Corroboration độc lập: T4-272 poller i1 trên #255, polls #8–#12 (20:49:18Z→20:52:19Z)
  postboot_exit=0 liên tục, gate0=T4-check-only, dpkg 1569, tree YES 30fe95fd; log gate0wait i1-9
  "DU DIEU KIEN chay WebKit (boot 2026-12-10 20:35:08)".
### §2.4. Boot #256 — PASS FINAL (chết theo reboot #76 — FINAL-eligible)
- btime 1796936743 = 21:05:43Z; boot_id `bc5b4d1e-bcea-40ac-8b3f-dd837aa124ad`; kernel 7.0.0-56-generic GIỮ.
- **Sống 7.242 s** (21:05:43Z → 23:06:25Z, chết theo reboot #76) → FINAL-eligible.
- T56 xác minh trực tiếp 21:13Z: `date -d @1796936743` = 21:05:43Z; uptime -s 21:05:43Z (up 7 min @21:13:14Z);
  journalctl --list-boots chỉ idx 0 = bc5b4d1e; `last reboot` 21:06 still running; /tmp birth 21:06:00.73Z.
- Replay #256: dpkg.log **1.569 dòng / md5 `3b6840351e6f8b30f9e8c5c16ac33300`**, entry đầu 21:06:32Z (boot+49s),
  entry cuối 21:17:29Z (boot+11m46s, 10m57s; gọi cuối trigproc libc-bin 2.39-0ubuntu8.13); cache 182; lists 71
  (tăng sau `apt-get update` của replay); gst 269; KHÔNG repair, KHÔNG đình trệ. Lúc 21:14:39Z replay vẫn ở
  pha index refresh (`apt-get update` pid 836 đang chạy, dpkg 2 dòng) — xong 21:17:29Z.
- poll0 `t5-postboot-poll0-bc5b4d1e.log` 816 B / md5 `e5b119095cc60da99861d70b2beef523`, exit 0,
  mtime 22:53:35Z (boot+1h47m52s; do gen 24 chạy lúc REPLAY_DONE).
- Selfcheck `smoke/selfcheck-postboot-272t56-bootbc5b4d1e.txt` 929 B /
  md5 `3125bf4987deca1691be7fb26a5baad2`, mtime 22:54:42Z (6/6 lib, GST 1624/269, libgst* 79,
  dpkg 1569, cache 182, lists 71, MemAvailable 2992 MB, Balloon 2.599.012 kB; gst-plugin-scanner VANG,
  gst-inspect-1.0 CO; dmesg "Operation not permitted", journalctl "-- No entries --").
  Lần chạy đầu 21:49:39Z bị MARKER-HOLD (W1 attempt3 của T4) — kết quả chỉ ở /tmp, copy vào kit lúc 22:54:42Z
  khi gate CLEAR (cùng số liệu).
- Cờ `POSTBOOT_PASS-bc5b4d1e` ĐÃ VIẾT 22:55Z: 1.253 B / md5 `1019ca4dd2a00767471c531d281d8d39`
  (nội dung theo mẫu cờ #255; "chưa FINAL — #256 còn sống lúc viết"). Cờ này MỞ ROUTE O8 cho #256
  (gate O8 poll=1 22:56:39Z postboot=1 — xem §5.1; T8 kill driver O8 của họ 22:16:23Z vì lúc đó chưa có cờ).
- Corroboration độc lập: T4 poller trên #256 — poll #75 (21:40:41Z) check-only ngay sau GO: postboot_exit=0,
  gate0=T4-check-only (log postboot-t4-272-gate0wait-i2-75.log); poll #76 (21:44:53Z) pb_age=1.
- O8 trên #256 (T56): 3/3 PASS 21/21 (xem §5.1). Verdict file:
  `round272-t56/POSTBOOT_FINAL-bc5b4d1e-T56-272.txt` — 831 B / `4cec02fadff0b169607295d4430c151b` / 23:08Z
  (viết sau reboot #76).
### §2.5. Boot #257 — PASS (chưa FINAL — còn sống; gen 25 đang quan sát)
- btime 1796943985 = 23:06:25Z; boot_id `255405e3-c3a8-4cec-8075-adcdf29b59fd`; kernel 7.0.0-56-generic GIỮ.
- T56 xác minh trực tiếp 23:08Z: `date -d @1796943985` = 23:06:25Z; uptime -s 23:06:25Z (up 0 min @23:07:25Z);
  /tmp birth 23:06:43.34Z = boot+18,3 s (WIPE #23); dpkg.log 2 dòng / md5 `d768aa6d5ffcc281fc96cd5937612c1f`
  (replay mới bắt đầu, apt pid 824 đang chạy lúc 23:09:07Z).
- Gen 25 (pid 2265, spawn 23:09:07Z) đang quan sát: init_lines=2, init_md5=d768aa6d, cache 182, lists 3,
  gst_sys 0 (chưa cài — replay đang chạy). REPLAY_DONE + poll0 #257 thuộc T56-273 (replay chưa xong lúc nộp).

## §3. WATCHER
- Gen 22 (pid 23264, spawn 14:50:37Z trên #253) chết theo #73; poll cuối 16:34:18Z (đồng hồ #253)
  vs btime #254 16:33:54Z (+24 s biểu kiến do lệch đồng hồ xuyên-boot, tiền lệ F-265-T56-1).
  Log gen 22 `replay-watch-271.log` 16.676 B, mtime cuối 16:34:18Z; 2 W1-SKIP-SUMMARY
  (smoke 6 poll + driver 73 poll).
- Khoảng không-watcher (a): ~16:33:54Z → 20:51:03Z = 4h17m09s (bao toàn bộ #254 + đầu #255).
- **Gen 23 lần spawn đầu: pid 54439, 20:49:59Z** (nohup, stdout→/dev/null; kiểm ps trước: không watcher nào).
  START line ghi SAI NHÃN "REPLAY-WATCH-271-START" (chuỗi START trong script copy từ 271 không được sed đổi)
  nhưng mọi giá trị ĐÚNG #255. REPLAY_DONE 20:49:59Z + OBSERVE-ONLY 20:49:59Z.
- **Gen 23 respawn sạch: pid 55463, 20:51:03Z** (kill 54439 → sửa nhãn START → bảo tồn log đầu thành
  `replay-watch-272-first-start-271label.log` → spawn lại; gate CLEAR trước mỗi bước). START line đúng:
  `REPLAY-WATCH-272-START 2026-12-10T20:51:03Z pid=55463 boot=a8df2a27 btime=2026-12-10 20:35:08Z
  end=2026-12-10T23:35:51Z interval=30s... init_lines=1569 init_md5=e59b15fa init_mtime=20:37:44Z
  cache=182 lists=37 gst_sys=269`. REPLAY_DONE 20:51:03Z; "postboot poll0 exit=0 (hoan tat 2026-12-10T20:51:04Z)";
  OBSERVE-ONLY 20:51:04Z. Polls tiếp 20:51:34Z, 20:52:04Z.
- **Gen 23 CHẾT THEO REBOOT #75 (21:05:43Z) — NGUYÊN NHÂN ĐÃ NGÃ NGŨ, KHÔNG PHẢI F.**
  Log cuối 20:55:35Z (W1-SKIP-SUMMARY, 6 poll smoke bị nuốt); T56 phát hiện chết lúc 21:07:03Z
  (`ps -p 55463` trống; log 10 dòng, 1.458 B / md5 `7ef475c6226917df524dfd96ec59d823`, mtime cuối 20:55:35Z).
  Bằng chứng chết theo reboot: (a) không có dấu hiệu chết trước 21:05:43Z (im lặng trong cửa driver là đúng
  thiết kế — poll bị nuốt, không ghi); (b) reboot #75 giết MỌI process (wait-loop của chính T56 cũng bị
  SIGTERM 21:06:33Z; /tmp wipe 21:06:00Z); (c) mọi process lane khác "sống" lúc 21:09Z đều là RESTART
  sau reboot (pid thấp: T4 poller 2326, T9 marker-watch 3080, P3 driver 3177 — pid counter reset).
  Cùng mẫu gen 22 chết theo #73 (không phải F).
- **Gen 24 (pid 67687, spawn 22:53:34Z trên #256, setsid nohup) — CHẾT THEO REBOOT #76 (23:06:25Z), KHÔNG PHẢI F.**
  START line đúng `REPLAY-WATCH-272-START 2026-12-10T22:53:34Z pid=67687 boot=bc5b4d1e btime=2026-12-10 21:05:43Z ...`;
  MONITOR 22:53:34Z ("CHUA PASS — dpkg 1569 dong, dong bang tu 21:17:29Z, cache 182, lists 71, gst_sys 269");
  poll 22:53:35Z (md5 `3b684035`); REPLAY_DONE 22:53:35Z; "postboot poll0 exit=0 (hoan tat 2026-12-10T22:53:35Z)";
  OBSERVE-ONLY 22:53:35Z; polls tiếp 22:54:05Z, 22:54:35Z, ... 23:06:37Z (md5 `3b684035` ổn định).
  Log cuối 23:06:37Z theo đồng hồ #256 (lệch ~12 s so với btime #257 23:06:25Z — cùng mẫu lệch đồng hồ xuyên-boot
  như gen 22; xem T4-272 §2.7: lệch ~10 s giữa #255/#256).
  Khoảng không-watcher (b): 21:05:43Z → 22:53:34Z = 1h47m51s (reboot #75 + chờ GO + khe W1 của T4).
- **Gen 25 (pid 2265, spawn 23:09:07Z trên #257, setsid nohup) ĐANG CHẠY.**
  START `REPLAY-WATCH-272-START 2026-12-10T23:09:07Z pid=2265 boot=255405e3 btime=2026-12-10 23:06:25Z
  end=2026-12-10T23:35:51Z interval=30s early_repair_at_boot+900s frozen>=600s init_lines=2
  init_md5=d768aa6d init_mtime=23:07:09Z cache=182 lists=3 gst_sys=0`;
  MONITOR 23:09:07Z ("CHUA PASS — dpkg 2 dong, dong bang tu 23:07:09Z, cache 182, lists 3, gst_sys 0");
  poll 23:09:07Z (dpkg_lines=2, md5=d768aa6d, apt=[824], gst_sys=0).
  Khoảng không-watcher (c): 23:06:25Z → 23:09:07Z = 2m42s.
  REPLAY_DONE + poll0 #257 thuộc T56-273 (replay #257 chưa xong lúc nộp).
- **Vòng lặp spawn gen 24 lỗi pgrep tự-match (22:52:23Z, KHÔNG phải F lane — lỗi công cụ của T56):**
  vòng chờ nền (spawn 21:49Z) dùng `pgrep -f replay-watch-272.sh` — pattern này match CHÍNH command line
  của vòng lặp (pid 27382, bash -c chứa toàn bộ script) nên vòng lặp tưởng watcher đã chạy, chỉ kiểm log
  5 s/lần, timeout sau 62 phút (22:52:23Z) mà không spawn lần nào. Sửa: dùng
  `pgrep -f 'replay-watch-272\.sh$'` (anchor cuối dòng — chỉ match process có cmdline KẾT THÚC bằng script)
  — spawn tay 22:53:34Z thành công ngay. Bài học: pgrep -f trong vòng lặp nền phải anchor hoặc loại trừ
  pid của chính vòng lặp. Không ghi gì sai, không mất dữ liệu trong 62 phút này (verdicts đã viết xong
  21:48Z bằng vòng lặp riêng; gen 24 chỉ trễ thêm ~4 phút so với khi vòng lặp đúng chạy — không đáng kể).
- Các vết nhãn khác: OBSERVE-ONLY trong log ghi "watcher-271" (chuỗi log trong script không được sed đổi);
  selfcheck output header "T56-271 selfcheck"; gate-check lần đầu echo "GATE-CHECK-271T56"
  (đã sửa thành 272T56 từ 20:48:46Z); comment MONITOR_ONLY "Dot 271" (đã sửa thành Dot 272).
  Nhãn END/STOP trong script đã sửa 271→272 trên đĩa (sed cùng độ dài; tiến trình đang chạy đọc inode cũ
  nên không ảnh hưởng).
- Kit watcher: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round272-t56/replay-watch-272.sh`
  (header viết lại hoàn toàn cho 272; body giữ logic 271; `bash -n` OK; MONITOR_ONLY=1; W1_PATHS đủ
  round272-t4/round272-p3 + lịch sử round270/268/265/264).

## §4. KIT round272-t56 (đã tạo, gate CLEAR từng bước; SỐNG SÓT reboot #75 và #76)
- Vị trí: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round272-t56/` (30+ entry).
  Copy từ round271-t56 + sed: `271t56→272t56`, `round271→round272`, `ce8080be→a8df2a27` (+ full boot_id),
  `1796913106→1796934908`, `t56-round271→t56-round272`, `stale271→stale272`, `17:35:51→23:35:51`,
  `16:35:51→22:35:51`, `14:35:51→20:35:51`. `bash -n` OK cho mọi `.sh`. File `replay-watch-271.sh`
  ban đầu quên đổi tên → đã `mv` thành `replay-watch-272.sh`.
- Các sửa tay sau sed (đều có gate-check trước): LOG `replay-watch-271.log→272.log`; TMP8 selfcheck
  `/tmp/t56-271-run→t56-272-run`; echo gate-check 271T56→272T56; header replay-watch viết lại hoàn toàn
  bằng python splice (26 dòng); prune script `verify-prune-stale-272.py` — OPEN/CLOSE/LO/HI dạng
  `datetime(..., 14, 35, 51,...)` KHÔNG được sed đổi (sed chỉ khớp `14:35:51` có dấu hai chấm) → đã sửa
  bằng python thay chuỗi chính xác (OPEN 2026-12-10 20:35:51Z, CLOSE 23:35:51Z, LO/HI 03/12 20:35:51–23:35:51Z;
  find -newermt đã đúng nhờ sed); nhãn prune 139→141 (docstring + cand_txt + prune-time); ast OK.
  Bài học ghi lại: script copy phải kiểm MỌI dạng thời gian (cả dạng comma), không chỉ `HH:MM:SS`.
- `verify-prune-stale-272.py` bounds: cửa 272 [20:35:51Z, 23:35:51Z] → mtime [03/12 20:35:51Z, 03/12 23:35:51Z];
  prune 141.
- Các script O8/harness đã re-baseline #255 lúc đầu đợt: EXPECT_BOOT `a8df2a27-3538-45aa-bc52-d8f29e7a55f3`,
  EXPECT_BTIME 1796934908. **Sau #75, O8 chạy bằng env override** `T8_EXPECT_BOOT=bc5b4d1e-...` /
  `T8_EXPECT_BTIME=1796936743` (không sửa script — env override có sẵn trong mọi script O8/harness).

## §5. O8 / BUNDLE / HARNESS
### §5.1. O8 — 3/3 PASS (phép đo O8 DUY NHẤT đợt này)
- Bundle mới: `apps/web/dist/assets/index-DpsjYYVi.js` **1.861.649 B / md5 `9ef8c5314366fa61f4aed292d8bc0b60`,
  mtime 20:48:40Z**. Nguồn: P1-271 build cuối đợt 271 từ source có (a') + consts baseline (file build đã mất
  theo reboot #73); **P1-272 rebuild từ source HIỆN TẠI lúc 20:48:40Z (TRƯỚC smoke), md5 KHỚP `9ef8c531`
  → cùng bundle, đã verify tái hiện** (P1-272 §3.3). Khác DSS_eF7i (1.861.653 B / `2fd52e17`, mtime 08:48:21Z;
  chênh −4 B). Đường dist đúng là `apps/web/dist/assets/` (lần đầu kiểm nhầm `repo-1/dist/` — không tồn tại).
- **KHÔNG lệch tree/bundle kiểu 271:** `apps/web/src/preview.tsx` md5 `30fe95fd98e6b68e289245945d1c19c5`,
  mtime 16:02:46Z — GIỮ NGUYÊN từ đợt 270 (tree-md5 `30fe95fd`). O8 driver chạy vite dev server (source),
  không chạy file dist trực tiếp.
- O8 driver (`o8-driver-272t56.sh`, env override sang #256): vite lock `t56-round272` port 5560 (1800 s);
  webkit:189 (port 5560, debug 9658), chromium:197 (port 5554, debug 9656); TMP8 `/tmp/t56-272-run`;
  gate POSTBOOT chấp nhận cờ `POSTBOOT_PASS*` cho boot hiện tại HOẶC poll log chứa 'KET LUAN: DU DIEU KIEN'.
  Thứ tự: webkit att1 → probe S1 nếu FAIL → webkit att2 → chromium. Timeout 480 s mỗi lần.
- **Kết quả (HOÀN TẤT 22:59:42Z):** BOOT-CHECK-OK (#256, khớp kỳ vọng); O8-GATE poll=1 postboot=1
  (cờ POSTBOOT_PASS-bc5b4d1e), gst_so=269, inspect=1624, dpkg=1569 → O8-GATE-PASS 22:56:39Z; lock vite
  t56-round272 port 5560 acquire 22:56:39Z, nhả 22:59:43Z (hold 184 s). WebKit att1 exit=0 **21/21 pass**
  (22:57:41Z); att2 exit=0 **21/21 pass** (22:58:42Z) — bỏ qua probe S1 (att1 PASS). Chromium exit=0
  **21/21 pass** (22:59:42Z). **Tổng: KẾT QUẢ CLICK-TEST O8: 21/21 pass, 0 fail, 0 note.
  O8 DONE 22:59:42Z webkit1=0 webkit2=0 chromium=0. PHASE-GATE-TONG-KET O8: kiem=8 hold=0 mid-window=0.**
  S1 (auto-proxy) PASS cả ba run (checked=true → false, Playwright mouse click lần 2).
  Driver start 22:56:39Z (gate PASS, T4 không giữ lock, load5=0,26).
- Xvfb:197 mồ côi (pid 69505, theo (q)-271): **ĐÃ CHẾT theo #74** (ps 20:43Z: không còn Xvfb nào).
  T8-272 kit đã có (round272-t8, o8-driver-272t8.sh...); T8 chạy harness trên :199 (claim trước).
- Lưu ý CHUAN: driver đọc `smoke/run-webkit-summary.txt` của T8 (`webkit: 84l10=0 85m4=1 86n2=-1`) —
  chuan thay thế (đòi 85m4=0) BỊ CHẶN theo T8 §6.0; driver T56 vẫn chạy (gate postboot qua) — ghi đúng
  kết quả driver trả về, parent phán CHUAN/O8 chuỗi. S2 trackPanel/maskPanel: có ảnh chụp
  (o8w-s3-mask-panel.png, o8w-s5-track-attached.png webkit; o8-s3-mask-panel.png, o8-s5-track-attached.png
  chromium) + `o8-track-35-65.json` (464 B) cả hai engine.
### §5.2. Harness 5 pha — KHÔNG CHẠY LẠI (T8 đã chạy run 1 trên #256)
- T8 run 1, ALL DONE 22:12:05Z: **4/5 exit=0** — webkit 84l10 E4 PASS, chromium 84l10 E4 PASS,
  chromium 85m4 PASS, chromium 86n2 P6 KHÔNG-KẸT; webkit 85m4 exit=1 — CHỈ P2 W7-TÁI-HIỆN +1
  natural-end, P5 PASS 10 mẫu ~2,0 s, 0 restart do stall (không phải stall thật).
  T56 không chạy lại (không đủ giờ sau reboot #75 + W1 T4 attempt1–3 + reboot #76; fixtures /tmp/l10,
  /tmp/m4, /tmp/n2 đã rebuild xong sau WIPE #22 — clip h `fbaa3d1a5b32301c78a07221315382c0`
  byte-identical ở cả 3, clip g `a1fb8549165c526cf89b69e6cdcfeba3` ở /tmp/l10 — KHỚP 271 từng số).
  Claim:199: T8 claim trước (tiền lệ 271); T56 không claim (không chạy harness).
### §5.3. Suites (fail-loud TRƯỚC harness — bài học F-262-T56-11; chạy sau O8 vì O8 ưu tiên giờ)
- fail-loud: **29/0/0** (271: 30/0/0 — script 272 có 29 check; 2 check cuối log: "T4 run-chromium-272t56.sh
  chiều dương: FC_FAIL giữ 0", "T5 replay-wallclock dừng + FAIL-LOUD khi thiếu check-fresh").
- waiter-glob (boot test=bc5b4d1e): **21/0/0** (khớp 271; 2 check cuối log: "W8b waiter GATE-NOT-MET voi
  poll CHUA DU", "W8c waiter GATE-NOT-MET voi poll PASS nhung prefix sai").
- bootcheck-waiter: **14/2/0** — FAIL W2 (webkit bootcheck đúng boot, rc=1) + FAIL C2 (chromium bootcheck
  đúng boot, rc=1). **NGUYÊN NHÂN: HARNESS STALE, không phải lỗi sản phẩm** — extract script
  `bootcheck-webkit-extract.sh` / `bootcheck-chromium-extract.sh` mặc định EXPECT_BOOT/EXPECT_BTIME = #255
  (a8df2a27 / 1796934908, re-baseline lúc đầu đợt); boot hiện tại lúc chạy test là #256 (lần 1, 23:02Z)
  rồi #257 (lần 2, 23:11Z) nên "đúng boot" theo mặc định không khớp boot thật → BOOT-MISMATCH → rc=1.
  ĐÃ VERIFY ĐÚNG bằng env override (23:12:39Z): `T8_EXPECT_BOOT=255405e3-... T8_EXPECT_BTIME=1796943985`
  → webkit rc=0 + BOOT-CHECK-OK, chromium rc=0 + BOOT-CHECK-OK. Cơ chế bootcheck hoạt động đúng trên #257.
  (271: 16/0/0 — lúc đó boot hiện tại trùng mặc định.)
- o8gate-glob: **9/0** (khớp 271; G1..G8, G3/G4 thay bằng G3'/G4' iso khi POSTBOOT thật tồn tại).
- **Tổng suites: 73 PASS / 2 FAIL (harness stale) / 0 SKIP** (271: 76/76).
  Lưu ý: exec suites gốc bị gián đoạn bởi reboot #76 (runtime restart 23:06:25Z) sau khi xong fail-loud +
  waiter-glob; bootcheck-waiter + o8gate-glob chạy lại tay 23:10–23:11Z (bootcheck re-run 2 lần, kết quả
  giống hệt nhau 14/2/0).

## §6. STALE (3 lần đếm, read-only 2 lần đầu; lần 3 kèm prune)
- Lần 1 (20:56:31Z, read-only inline, KHÔNG ghi file — đang trong cửa DECODE): **ACQ 1.532, REL 1.503,
  ACQ-REL 29, orphans 29, unmatched REL 0, running holds 0 → STALE thật = 29.** So với 271 lần 3
  (ACQ 1.532 / REL 1.502): ACQ +0, REL +1 — đúng 1 REL mới là t8-round271 (RELEASED 16:13:53Z hold_s=479).
  Orphan mới nhất y hệt 271 (t8-round268 09/12 19:25:22Z port 5490); newest ACQ t8-round271 16:05:54Z port 5560.
- Lần 2 (22:57:20Z, read-only `--stale-only`): **ACQ 1.542 / REL 1.512 / orphans 30, running holds 1** —
  orphan mới là lock vite t56-round272 port 5560 của driver O8 đang chạy (22:56:39Z) → **STALE thật VẪN 29**.
  Newest REL: t8-round272 22:16:23Z (79).
- Lần 3 (23:04:23Z, kèm prune-141): **ACQ 1.542 / REL 1.513 / ACQ-REL 29, orphans 29, unmatched REL 0,
  running holds 0 → STALE thật = 29** (khớp lần 1; lần 2 dư 1 do lock O8 đang sống — REL 22:59:43Z
  t56-round272 184 s đã đóng lock đó). Newest orphan: t8-round268 09/12 19:25:22Z port 5490 (y hệt 271).
  Newest ACQ: t56-round272 22:56:39Z port 5560 (lock O8). 29 orphan liệt kê trong `stale272-check.txt`
  (1.641 B; cũ nhất s3-round116 14/11 21:40:51Z port 5590).
- **Prune-141 (23:04:23Z): queue 88 → 87; candidates 1 (cooldown-t8-round228, 2026-12-03T22:34:37Z);
  overdue (>168h) 36; DELETED 1 file (cooldown-t8-round228).** "Prune 141" là số thứ tự lần prune,
  KHÔNG phải số file xóa. Bằng chứng: `prune-candidates.txt` / `prune-deleted.txt` / `prune-time.txt`.

## §7. DECODE-272 (đối chiếu P3-272 — đã nộp 22:13Z)
- Marker DECODE-MEASURING đặt **20:52:22.147Z** (cả 2 đường goals hidden_files + repo-1, cùng giây;
  script `run-smoke272.sh` của P3). Smoke đóng trong (20:55:27Z, 20:55:35Z] (probe log "DECODE-END rebuild #4...
  exit=0 20:55:27"; watcher W1-SKIP-SUMMARY 20:55:35Z sau 6 poll bị nuốt).
- Smoke (S1): marker 20:52:22Z, JSON done 20:54:28Z, script exit 20:55:27Z, exit=0, att1, trên #255.
  JSON smoke: 1.999 record (recCount 1.998), first decode 14.004 ms.
- Driver-272 (lần 1) bắt đầu **20:55:50Z**; log lúc 21:00:51Z: "long att1 xong exit=0 / long OK att1".
  **Driver lần 1 CHẾT theo reboot #75 (21:05:43Z)** — chưa tới GO.
- **Driver-272 KHỞI ĐỘNG LẠI 21:09:34Z trên #256** (driver-272.log: "driver-272 bat dau, boot
  bc5b4d1e-bcea-40ac-8b3f-dd837aa124ad, load 1.63 1.26 0.58 3/657 3180"; "MARKER DECODE-MEASURING DAT
  (driver-272 bat dau, go khi TOAN BO driver xong)"). Marker mtime 21:09:34Z (đặt lại).
- **GO 21:40:09Z** (driver-272.log: "MARKER DECODE-MEASURING GO (trap, driver-272 ket thuc/bi kill)").
  Driver (D1a): **5/5 OK att1**, single driver, **REBOOT #75 giữa pass a** (F-272-P3-1). long OK 21:00:51 (#255)
  + **21:14:39 (chạy lại att1 trên #256)**, a OK 21:23:18, b OK 21:28:58, c OK 21:35:20, d OK 21:40:09.
  Marker xóa (cả hai dòng GO cùng giây, như 270/271). Sampler ON 21:23:23 (early-rate long 9/12 + a 1/6 =
  10/18 = 55,6% — sampler BAO CẢ pass b, khác 271 lỡ b).
- **DECODE scan:** chạy 21:41:56–21:42:48Z (1m47s sau GO), 264.851 file, stderr rỗng.
  **DECODE: 291 → 292 (1 F)** = S1 0 + G1 1 + D1a 0.
- **F-271-T56-1 KHÔNG tái phát:** P3-272 §1: "Repo-1 đổi trong cửa DECODE: 3 file → **0 file**" — 0 file kit
  T56 trong cửa. (Mọi lần ghi pre-GO của T56 đều trước 20:52:22Z, gate CLEAR; lần thử viết cờ 20:54:02Z
  bị gate chặn đúng. Sau GO, W1 của T4 attempt1 lên 21:40:41Z — T56 chỉ viết trong khe W1 (verdicts 21:48Z)
  hoặc sau khi W1 xuống hẳn (cờ #256 22:55Z, O8 22:56Z).)
- **GO GIẢ (S1→D1a) — T8 bắt được, T56 không ghi gì trong khe:** marker vắng lúc T8 kiểm 20:55:46Z
  (chỉ ~3,5 phút sau S1 mở 20:52:22Z) nhưng HIỆN LẠI lúc kiểm 20:56:06Z — S1 xong ~20:55:46Z, driver
  khởi động lại 20:55:50Z và ĐẶT LẠI marker. Bài học (o)-270 đứng: chỉ kết luận GO khi có GO trong log P3
  + vắng liên tục + gate-check PASS.
- Marker leftover đã biết (KHÔNG phải marker sống, đã được parent xác minh ở đợt 271):
  `round269-t4/ckpt-test-269/kit/DECODE-MEASURING`, 0 B, mtime 03:32:54Z 10/12 — không nằm trong đường kiểm gate.
- P3-272 kit đã có (round272-p3); T10-272 kit đã có (count-272-t10.py, merge-272-push12.py...);
  T4-272 kit đã có, poller chạy từ 20:43Z (restart sau #75, pid 2326; chết theo #76, T4 đã nộp).

## §8. W1 SAU GO (T4 attempt1–3 — chặn mọi ghi của T56 tới ~21:53Z)
- W1 attempt1 lên 21:40:41Z (ngay sau GO 21:40:09Z) — T56 thử viết verdicts 21:41:10Z bị gate chặn ĐÚNG.
  Verdicts viết được 21:48:57Z trong khe giữa attempt2-done và attempt3-start (vòng lặp nền gate-check 2 s/lần).
- W1 attempt2 lên ~21:44:58Z (5 s sau khi cờ #255 viết xong 21:44:53Z); attempt3 lên ~21:49:0xZ.
  T4: 3 attempt đều KHÔNG hợp lệ (tickCost 75,0/69,0/70,0 ms > 60); 0 lượt hợp lệ; Yên #136 0 lượt hợp lệ.
- Vòng lặp spawn gen 24 (21:49Z) timeout 22:52:23Z vì lỗi pgrep tự-match (xem §3 cuối) — gen 24 spawn tay
  22:53:34Z ngay khi phát hiện. Sau đó W1 xuống hẳn; T56 viết cờ #256 (22:55Z) + chạy O8 (22:56–22:59Z)
  + suites + STALE + LIMITS trong cửa sạch tới reboot #76 (23:06:25Z).

## §9. REBOOT / /tmp (chỉ BÁO CÁO SỰ KIỆN — parent quyết THẬT/KHÔNG ở §14.2)
- **Reboot #75: #255 → #256, 21:05:43Z** (btime #256 = 1796936743; boot_id bc5b4d1e-bcea-40ac-8b3f-dd837aa124ad;
  kernel 7.0.0-56-generic GIỮ). T56 xác minh trực tiếp 21:13Z: `date -d @1796936743` = 21:05:43Z;
  uptime -s 21:05:43Z (up 7 min @21:13:14Z); `cat /proc/sys/kernel/random/boot_id` = bc5b4d1e...;
  journalctl --list-boots chỉ idx 0 = bc5b4d1e; `last reboot` 21:06 still running; wtmp begins 21:06:00.
- #75 xảy ra GIỮA driver DECODE (driver lần 1 chạy 20:55:50Z → chết 21:05:43Z; driver khởi động lại 21:09:34Z
  trên #256). T56 không phán reboot THẬT/KHÔNG; không phán ảnh hưởng DECODE (P3 quyết — F-272-P3-1).
- **#255 sống 1.835 s** (20:35:08Z → 21:05:43Z = 30m35s). #254 sống 14.474 s; #253 sống 7.328 s.
- **/tmp WIPE #22** (birth /tmp 21:06:00.73Z = boot+17,7 s; mẫu wipe #21: boot+17,8 s). Hậu quả:
  bản nháp LIMITS gốc 25.563 B MẤT (khôi phục từ context + viết lại 26.221 B); fixtures /tmp/l10, /tmp/m4,
  /tmp/n2 MẤT (rebuild sau GO — md5 khớp 271); nháp T5-272 (`t5-272-LIMITS-DRAFT.md` trong /tmp) MẤT
  (T5 tự viết lại + chạy lại phân tích, số khớp); /tmp lúc 21:11Z chỉ còn 12 item.
- **Reboot #76: #256 → #257, 23:06:25Z** (btime #257 = 1796943985; boot_id 255405e3-c3a8-4cec-8075-adcdf29b59fd;
  kernel 7.0.0-56-generic GIỮ). T56 xác minh trực tiếp 23:08Z: `date -d @1796943985` = 23:06:25Z;
  uptime -s 23:06:25Z (up 0 min @23:07:25Z); boot_id = 255405e3...; /tmp birth 23:06:43.34Z = boot+18,3 s.
- #76 xảy ra SAU O8 DONE (22:59:42Z) và SAU khi mọi lane khác đã nộp (T56 đang chạy suites thì runtime restart).
  Giết: watcher gen 24 (log cuối 23:06:37Z theo đồng hồ #256), exec suites của T56 (gián đoạn — fail-loud +
  waiter-glob đã xong, bootcheck + o8gate chạy lại tay sau đó), vòng chờ/runtime của T56.
  T56 không phán reboot THẬT/KHÔNG; không phán ảnh hưởng (parent quyết).
- **#256 sống 7.242 s** (21:05:43Z → 23:06:25Z = 2h0m42s).
- **/tmp WIPE #23** (birth /tmp 23:06:43.34Z = boot+18,3 s). Hậu quả: bản nháp LIMITS 32.890 B
  (viết lại sau WIPE #22, cập nhật tới 23:05Z) MẤT lần 2 — LIMITS này viết lại trực tiếp sang docs/
  từ context agent + bằng chứng trên đĩa (kit sống sót cả hai reboot). /proc/1 start [không kiểm lúc nộp —
  ghi nhận thiếu này; parent/T56-273 bổ sung nếu cần].
- Không có reboot #77 lúc 23:13Z (boot vẫn #257).

## §10. ĐỐI CHIẾU CHÉO CÁC LANE (đã đọc, KHÔNG xung đột với T56)
### §10.1. T1-272 / T7-272 (đã nộp, LIMITS +.done trên đĩa)
- **T01-272** (LIMITS +.done ~20:46Z, 16.354 B / `8d1b005f`): survey #255 12/12 KHỚP T56 từng số (btime/boot_id/
  kernel; replay xong: dpkg 1.569/`e59b15fa`, entry đầu 20:35:41Z = boot+33s, entry cuối 20:37:44Z,
  cache 182; apt/history.log 39.457 B, 52 Start-Date); survey #254 từ hồ sơ KHỚP (sống 14.474 s;
  POSTBOOT #254 PASS check-only T4 poll #149, 28 poll #149–#176, KHÔNG cờ); #74 chỉ BÁO CÁO SỰ KIỆN;
  GAP §198 append 20:45:20Z TRƯỚC S1 (GAP 2.511.919 B/`9c1b884d` → 2.546.553 B/`c09e8e34`; 3.674→3.696 dòng;
  §198 header dòng 3675; 17 bullet diff verbatim OK); neo 271 tái hiện KHỚP bằng script đếm của chính parent;
  KHÔNG có kit mạo danh parent đợt 272 (kiểm 20:43Z); 0 F.
  **Lưu ý: T01 nộp TRƯỚC reboot #75 nên không bao #75/#256 — survey #256/#257 là việc của T56 (§2.4/§2.5).**
- **T7-272** (LIMITS 45.042 B +.done, ~20:52Z): CA #108 = run 02af67d7 KHÔNG TÍNH (NHẠY, cf-final 9 s, SUCCEEDED);
  (c2) 14→15; F-218 60→61 (đề xuất, case #61 = 02af67d7); worker đổi muộn 19→20; run 272 = CA #109 CHƯA PHÁN
  (đang chạy); backfill đọc #20 (trio 0, `claimed=finished` 0, phantom 3, sub-60 W272 so-far 45/543);
  spawn 14 sid 3017–3030; DECODE 0 file (nộp trước S1 mở); W1 0 cửa. Xác minh boot #255/#254 + #74 +
  /tmp wipe #21 trực tiếp — KHỚP T01/T56.
- **T1-272** (LIMITS 30.153 B +.done, ~20:52Z): backfill đọc #20 (trio 0/3, `claimed=finished` 0, phantom 3,
  sub-60 W272 TẠM 45/543 CHƯA CHỐT); **ĐỀ XUẤT ĐÓNG lane backfill** (parent quyết FINAL ở §14.2-272; bàn giao
  tripwire `claimed=finished` cho T7 giữ từ 273); **F-272-T1-1** (mâu thuẫn đánh số CA: 02af67d7 = #108,
  run 272 = #109 theo phương án A — KHỚP phán #108 của T7); **F-272-T1-2** (caveat: c3b5a9be bị prune trong
  cửa 14:41Z→20:42Z bao trùm giờ parent đóng 271 — nếu prune SAU giờ đóng thì snapshot W271 thật là 46/552,
  không phải 45/543; parent quyết neo); spawn 14 sid 3017–3030; 0 F.
- **P1-272** (LIMITS 9.089 B +.done, mtime 20:50:42Z — lúc đầu là BẢN NHÁP, §0 "CHƯA ĐÓNG"; đã nộp +.done sau):
  arm N = K + gaussian (preregister, CHƯA CHẠY); object-fit fix thiết kế xong, CHƯA LÀM, cần verify O8 (T8);
  tone DpsjYYVi CHƯA ĐO; FPS CHƯA ĐO. Neo: K 16,69 (tốt nhất), M stab10 17,01 / stab9v 16,58 (tốt nhất);
  bar H1 pooled stab10 ≤ 15.
- T4-272: poller i1 + monitor chạy từ 20:43Z/20:44Z, restart sau #75 (poller pid 2326 lúc 21:09Z).
  T9-272: sampler/b2watch/marker-watch/t9-272-driver-255.sh chạy từ 20:45Z, restart sau #75 (marker-watch
  pid 3080, b2watch pid 3081 lúc 21:09Z; marker-watch.log mtime 21:09:27Z).
  T2/T5/T8/P2/P3/P4 đã nộp lúc kiểm cuối (P3 driver xong 21:40:09Z; T5 nộp 21:47Z).
### §10.1b. T2-272 / T4-272 / T5-272 / T8-272 — ĐÃ ĐỌC SAU GO (đối chiếu, KHÔNG xung đột)
- **T2-272** (nộp 21:40Z, TRƯỚC FREEZE): (m) #252 = 1 FINAL (MỚI — triple eids 14726/14727/14728, run 270
  3c285ee6, legs 51.003/51.065/51.102 s — CHƯA ĐƯỢC QUAN SÁT trong 271); (m) #254 = 1 FINAL (eids
  14770/14771/14772, run 271 c96e34e4, legs 42.823/42.896/42.936 — KHỚP parent (d)-271 từng số);
  (m) #251/#253/#255 = 0 FINAL; (m) #256 = 1 QUAN SÁT, CHƯA FINAL (triple eids 14804/14805/14806,
  run 272 3cd3efbc, legs 46.215/46.320/46.379 s; run 272 chưa terminal — T2-273 phán FINAL).
  ENOSPC #255 = 1/3 KHÔNG HOÀN THÀNH (driver bị #75 kill trước mid). Reboot #75: CHỈ BÁO CÁO SỰ KIỆN
  (parent quyết THẬT/KHÔNG). Gap quanh #75: 831,745 s (eid 14803 @20:52:37Z → 14804 @21:06:29Z, < 1.900 s
  — không phải outage theo ngưỡng). /tmp WIPE #22 (0 item tiền-boot, đếm 21:08:39Z).
- **T4-272**: poller i1 chết sau #30 (21:05:53Z, đồng hồ #255), resume #31 (21:07:29Z, #256) — khoảng
  trống ~1,5 phút ≈ 2 poll không đo được; checkpoint giữ trọn #1–#30, 0 mất. Lệch đồng hồ xuyên-boot ~10 s.
  Tổng 77 poll (#1–#77, 2 boot), lock=khong cả 77; gate0=T4-check-only ở #4–#12 (9 poll) + #75–#77
  (3 poll); check-only chạy 5 lần (#4, #5, #9, #75, #77). Poll #75 (21:40:41Z) check-only ngay sau GO:
  postboot_exit=0 — corroboration độc lập cho poll0 #256 của T56. 3 attempt đều KHÔNG hợp lệ
  (tickCost 75,0/69,0/70,0 ms > 60); 0 lượt hợp lệ; Yên #136 0 lượt hợp lệ (xem P3).
  LƯU Ý: T4 ghi "t5flag=chua-co suốt 77 poll (T56 không viết POSTBOOT_PASS cho boot đang chạy)" — ĐÚNG
  lúc T4 viết, nhưng ĐÃ LỖI THỜI sau khi T56 viết POSTBOOT_PASS-bc5b4d1e 22:55Z (1.253 B / `1019ca4d`).
- **T5-272** (nộp 21:47Z): DECODE marker 20:55:50Z, GO 21:40:09Z; reboot #75 trong DECODE; /tmp WIPE #22
  xóa nháp + script phân tích — viết lại + chạy lại, số KHỚP bản trước từng số. T5 KHÔNG phán POSTBOOT
  #253 FINAL (giao T56-272); chỉ ghi bằng chứng đã kiểm độc lập (cờ 1.379 B / `f4461fdc`, poll0/poll2
  816 B / `5eb27311`). 0 F mới.
- **T8-272** (nộp 22:21Z): harness run 1 #256 ALL DONE 22:12:05Z, 4/5 exit=0 (xem §5.2); O8 KHÔNG CHẠY
  (gate poll 1–2 postboot=0 — "T56 idle từ 21:48Z, không POSTBOOT_PASS-bc5b4d1e / poll bc5b4d1e nào"
  — ĐÚNG lúc T8 kiểm 22:05–22:14Z; T56 đã có poll0 + cờ #256 lúc 22:53–22:55Z, sau khi T8 kill driver
  22:16:23Z để nhả vite lock). Đề xuất chuỗi: O8 GIỮ 14; 84l10-clean 1 → 2; 86n2-clean 15 → 16;
  stall 85m4 sạch đợt thứ 17. P1 object-fit fix CHƯA XONG (không STATUS-fix.txt lúc 21:57Z/22:14Z).
### §10.2. Quan sát ngoài lane (ghi 1 dòng, không điều tra thêm)
- (a) `git status` trong repo-1 báo "not a git repository" (kiểm 20:5xZ); không có `.git` trong repo-1 hay ~/workspace.
- (b) Vết nhãn copy-271 trong kit (xem §3 cuối): OBSERVE-ONLY "watcher-271", selfcheck header "T56-271 selfcheck",
  gate-check echo "GATE-CHECK-271T56" (đã sửa), comment MONITOR_ONLY "Dot 271" (đã sửa).
- (c) **Reboot #75 giết cả wait-loop nền của T56** (SIGTERM 21:06:33Z — đúng lúc reboot; không phải lỗi vòng chờ).
  Bài học: vòng chờ nền dài có thể chết theo reboot; kiểm trạng thái bằng exec ngắn rời rạc sau mỗi sự kiện.
- (d) **Reboot #76 giết exec suites của T56** (runtime restart 23:06:25Z) — exec bị gián đoạn giữa chừng, không có
  kết quả cuối xác nhận; T56 chạy lại 2 suite còn thiếu bằng tay (23:10–23:11Z) và ghi rõ lần nào chạy lại.
- (e) **Bản nháp LIMITS mất 2 lần theo 2 lần wipe /tmp** (#22 xóa bản 25.563 B; #23 xóa bản 32.890 B).
  Bài học: nháp dài trong /tmp không sống qua reboot — sau mỗi reboot, viết lại LIMITS trực tiếp sang docs/
  càng sớm càng tốt thay vì nuôi nháp /tmp; kit trên đĩa (hidden_files) sống sót cả hai reboot và là
  nguồn khôi phục chính.

## §11. EVIDENCE (md5/size/mtime trên đĩa — kiểm lúc chốt 23:13Z)
- `round271-t56/POSTBOOT_PASS-ce8080be` — 1.379 B / `f4461fdc08dbf97800add351a599aa89` / mtime 15:35:55Z.
- `round271-t4/poll-t4.log` (poll #145–#176 #254) + 7 log gate0wait i2-149..173 — 816 B /
  `e1e3c624151c14e9ce39854240435459`; i2-145 FAIL cuối 869 B / `1633e09d`.
- `round272-t56/t5-postboot-poll0-a8df2a27.log` — 816 B / `3104b26891ec1d46f1562082af13479a` / 20:51:04Z.
- `round272-t56/t56-postboot-poll2-a8df2a27.log` — 816 B / `3104b26891ec1d46f1562082af13479a` / 20:52:06Z.
- `round272-t56/smoke/selfcheck-postboot-272t56-boota8df2a27.txt` — 929 B /
  `a9bcf641d20e2956ef8a5e50c9b5afe1` / 20:52:11Z.
- `round272-t56/POSTBOOT_PASS-a8df2a27` — 1.459 B / `dc0778afb340f517d969d0c21b055155` / 21:44Z.
- `round272-t56/POSTBOOT_FINAL-ce8080be-T56-272.txt` — 528 B / `284186c2aa270c7cabe292045717fb4b` / 21:48Z.
- `round272-t56/POSTBOOT_FINAL-563108a1-T56-272.txt` — 942 B / `3b7d0171e4c43acdc33943e233213e63` / 21:48Z.
- `round272-t56/POSTBOOT_FINAL-a8df2a27-T56-272.txt` — 769 B / `64b3b403cc8ddca8a52f83eaa6c06fff` / 21:48Z.
- `round272-t56/replay-watch-272.log` — gen 23: 1.458 B / `7ef475c6226917df524dfd96ec59d823` / 20:55:35Z
  (10 dòng; REPLAY_DONE 20:51:03Z; W1-SKIP-SUMMARY 20:55:35Z); gen 24: START 22:53:34Z pid 67687,
  REPLAY_DONE 22:53:35Z, poll cuối 23:06:37Z (đồng hồ #256); gen 25: START 23:09:07Z pid 2265
  [md5/size lúc parent đọc — log đang ghi tiếp].
- `round272-t56/replay-watch-272-first-start-271label.log` — 1.247 B / 20:50Z (log đầu gen 23, nhãn 271).
- `round272-t56/t5-postboot-poll0-bc5b4d1e.log` — 816 B / `e5b119095cc60da99861d70b2beef523` / 22:53:35Z.
- `round272-t56/smoke/selfcheck-postboot-272t56-bootbc5b4d1e.txt` — 929 B /
  `3125bf4987deca1691be7fb26a5baad2` / 22:54:42Z.
- `round272-t56/POSTBOOT_PASS-bc5b4d1e` — 1.253 B / `1019ca4dd2a00767471c531d281d8d39` / 22:55Z.
- `round272-t56/POSTBOOT_FINAL-bc5b4d1e-T56-272.txt` — 831 B / `4cec02fadff0b169607295d4430c151b` / 23:08Z.
- O8: `o8-driver-272t56.log` — `24286675cfc58387385c2dbfb7a5e098` (2.590 B);
  `phase-gate-272t56.log` — `0e2d25c4058a9caa1381c4d0a34eaf51` (10 dòng);
  `o8-webkit/o8w-clicktest-report-attempt1.json` — 10.255 B / `53ec0257dd193827df1760aee300f39d`;
  `o8-webkit/o8w-clicktest-report-attempt2.json` — 10.255 B / `c73159668be90ab1e5c445d6eac62878`;
  `o8-chromium/o8-clicktest-report-chromium.json` — 12.617 B / `593df717a488c89c9d7b7ac3a5d9e8e4`.
- STALE: `stale272-check.txt` — 1.641 B (23:04:23Z); `prune-candidates.txt` / `prune-deleted.txt` /
  `prune-time.txt` (23:04:23Z).
- Suites: fail-loud 29/0/0; waiter-glob 21/0/0; bootcheck-waiter 14/2/0 (log re-run `/tmp/bootcheck-272t56-rerun.log`
  — /tmp, có thể mất theo reboot sau; kết quả đã ghi trong LIMITS này); o8gate-glob 9/0.
  Verify W2/C2 bằng env override: `smoke/bootcheck-w2-verify257-sum.txt` + `smoke/bootcheck-c2-verify257-sum.txt`
  (BOOT-CHECK-OK cả hai, 23:12:39Z).

## §12. SỐ NỘP
- Nộp 23:13Z (giờ UTC; 06:13 +07 11/12/2026) — SAU FREEZE ~22:35:51Z, TRƯỚC hạn cứng 23:35:51Z.
  Lý do muộn: reboot #75 (21:05:43Z) + W1 T4 attempt1–3 (tới ~21:53Z) + vòng lặp spawn gen 24 lỗi pgrep
  (timeout 22:52:23Z) + reboot #76 (23:06:25Z) gián đoạn exec suites. T10/parent đối chiếu: T56 là lane
  cuối nộp đợt 272 (mọi lane khác đã nộp +.done trước 22:21Z).
- POSTBOOT: #253 FINAL, #254 FINAL, #255 FINAL, #256 FINAL (4 verdict files); #257 PASS (chưa FINAL).
- Watcher: gen 22 (chết #73), gen 23 (chết #75), gen 24 (chết #76), gen 25 đang chạy trên #257.
- O8: 3/3 PASS 21/21 (webkit att1/att2 + chromium) — phép đo O8 duy nhất đợt 272.
- STALE: 29 (3 lần đếm khớp). Prune-141: xóa 1 file (cooldown-t8-round228); queue 88 → 87.
- Suites: 73 PASS / 2 FAIL (harness stale, đã verify đúng) / 0 SKIP.
- Harness 5 pha: không chạy lại (T8 run 1: 4/5).
- DECODE: 291 → 292 (1 F); F-271-T56-1 không tái phát (0 file trong cửa).
- F mới của T56: 0 F.
- 3 cờ: (1) `docs/PHASE9_ROUND272_T56_LIMITS.md`; (2) `.done` 0 byte cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round272-t56.txt`.
