# PHASE9_ROUND273_T56_LIMITS.md — T56 đợt 273: POSTBOOT / watcher / STALE / O8 / suites

Đợt 273 mở 02:35:51Z 11/12/2026 (09:35:51 +07); hạn cứng 05:35:51Z (12:35:51 +07); FREEZE ~04:35:51Z.
Nộp 04:22Z (TRƯỚC FREEZE — xem §12).
Neo đợt 272 ĐÃ ĐÓNG (parent, ĐỢT SẠCH #50): r272 = 14/31/31/28; 204–272 = 875/3.476/3.236/3.189.
Aggregate 272: 96.674 B / md5 `d112fe09`. (q) parent-272 = 77.
Boot lúc mở đợt: #258 (btime 1796956433 = 02:33:53Z; boot_id 2829eaa7-51b5-47e1-ab3e-5c26264d4920;
reboot #77 #257→#258 ~1m58s TRƯỚC khi đợt mở). /tmp WIPE #24 lúc mở đợt (birth /tmp 02:34:10.19Z = boot+17,2 s).
REBOOT #78 GIỮA ĐỢT: #258→#259 lúc 03:06:26Z (btime #259 = 1796958386; boot_id
efb47299-e6c6-48f7-a056-dc5761fff48d; kernel 7.0.0-56-generic GIỮ). #258 sống 1.953 s (32m33s).
/tmp WIPE #25 (birth /tmp 03:06:44.56Z = boot+18,6 s). #78 TRONG DECODE (marker lên 03:05:07Z, smoke đang chạy).
DECODE-273: marker 03:05:07Z (smoke) → smoke END exit=0 03:10:47Z → driver khởi động lại 03:11:26Z trên #259
→ long OK 03:16:23Z, a OK 03:23:29Z, b OK 03:29:52Z, c OK 03:35:44Z, d ~03:39Z → GO 03:40:34Z (5/5 OK att1).
T56: 0 F mới trong đợt. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock.
LIMITS này viết TRỰC TIẾP sang docs/ (không nháp /tmp — bài học (p)(19)-272).

## §1. TÓM TẮT
- **POSTBOOT: #257 = PASS FINAL; #258 = PASS FINAL** (cả hai chết theo reboot — FINAL-eligible);
  **#259 = PASS (chưa FINAL — còn sống; gen 27 đang quan sát, poll0 exit 0).**
  #253/#254/#255/#256 = PASS FINAL (T56-272; không phán lại).
- **Watcher: gen 25 KẾT THÚC SẠCH 23:36:11Z theo END hạn cứng đợt 272 (KHÔNG chết theo #77 —
  ĐÍNH CHÍNH brief giao việc + T01-273 §1, xem §3); gen 26 (pid 21055, spawn 02:48:59Z trên #258)
  CHẾT THEO REBOOT #78; gen 27 (pid 3282, spawn ~03:08:51Z trên #259, setsid nohup) ĐANG CHẠY.**
  Khoảng không-watcher: (a) 23:36:11Z → 02:48:59Z = 3h12m48s; (b) 03:06:26Z → 03:08:51Z = 2m25s.
- **O8 cross-check: 3/3 PASS — WebKit att1 21/21 (04:14:39Z), WebKit att2 21/21 (04:15:46Z),
  Chromium 21/21 (04:16:47Z); O8 DONE 04:16:48Z webkit1=0 webkit2=0 chromium=0;
  PHASE-GATE-TONG-KET: kiem=8 hold=0 mid-window=0. SAU T8 verify (T8 DONE 04:11:51Z, cũng 3/3 21/21) —
  thứ tự đúng thiết kế lane. Bundle DA3R7cKv (object-fit fix) đã xác minh bằng rebuild từ source hiện tại:
  1.861.794 B / md5 `2ae285d9c9916a07b478cbd5914fb3ab` — TRÙNG 272 (xem §5.1).**
- **STALE: 29 (4 lần đếm: 29 / 29 / 29 / 29 — lần 1 là 30 orphan trừ 1 lock T4 đang sống).**
  Prune-142: xóa 1 file (cooldown-t8-round230); queue 87 → 86.
- **Suites: 73 PASS / 2 FAIL / 0 SKIP** (272: 73/2/0). fail-loud 29/0/0; waiter-glob 21/0/0 (boot test=efb47299);
  bootcheck-waiter 14/2/0 — 2 FAIL là HARNESS STALE (extract mặc định EXPECT_BOOT #258, boot hiện tại
  #259; đã verify đúng bằng env override: rc=0 + BOOT-CHECK-OK cả hai engine); o8gate-glob 9/0.
- **Harness 5 pha: KHÔNG CHẠY LẠI** (T8 run 1 trên #259, ALL DONE 04:07:07Z: 4/5 exit=0 — xem §5.2).
- **DECODE-273: số F chờ P3-273** (P3 LIMITS CHƯA NỘP lúc T56 chốt 04:18Z; T10 quyết). **T56 = 0 file trong cửa
  DECODE** (mọi lần ghi của T56 đều trước marker 03:05:07Z hoặc sau GO 03:40:34Z; trong cửa chỉ spawn gen 27
  — không ghi file nào, log watcher tự nuốt theo thiết kế).
- **F mới của T56 đợt này: 0 F.** (Lỗi assert prune-142 do ngày find stale — script tự chặn, 0 file xóa sai; xem §6.)

## §2. POSTBOOT
### §2.1. Boot #257 — PASS FINAL (chết theo reboot #77 — FINAL-eligible)
- btime 1796943985 = 23:06:25Z; boot_id `255405e3-c3a8-4cec-8075-adcdf29b59fd`; kernel 7.0.0-56-generic GIỮ.
- **Sống 12.448 s** (23:06:25Z 10/12 → 02:33:53Z 11/12, chết theo reboot #77) → FINAL-eligible.
- REPLAY_DONE #257: 23:23:09Z (gen 25 log) — dpkg 1569 dòng, md5 ca555931, gst_sys 269, cache 182, lists 71.
- poll0 `t5-postboot-poll0-255405e3.log` (round272-t56): 816 B / md5 `8e0d6a579c5cd319bec3a6226f39dc58` /
  mtime 23:23:09Z; exit 0; "KET LUAN: DU DIEU KIEN chay WebKit (boot 2026-12-10 23:06:25)".
- Ổn định: 27 poll gen 25 md5 ca555931 liên tục 23:23:09Z → 23:35:41Z (mỗi 30 s, apt=[] dpkg=[]).
- Replay: dpkg 2 dòng (23:07:09Z, md5 d768aa6d, apt pid 824) → 1569 dòng (23:23:09Z).
- **KHÔNG có cờ `POSTBOOT_PASS-255405e3` nào trên đĩa; KHÔNG có selfcheck #257** — T56-273 KHÔNG viết cờ hồi
  cho boot đã chết; verdict FINAL dựa trên poll0 + REPLAY_DONE + polls ổn định (cùng cơ sở như #254 FINAL ở 272).
- Corroboration độc lập: KHÔNG có (T4-272 poller thoát sau attempt3 21:53:27Z, không poll trên #257).
  T2-273 phán (m) #257 = 1 FINAL từ triple độc lập (khớp (d)-272) — không phải corroboration postboot.
- Verdict file: `round273-t56/POSTBOOT_FINAL-255405e3-T56-273.txt` — 1.212 B /
  `91f35f9dfa10f9ceda9c4dd39700445a` / 02:48Z (gate CLEAR).
### §2.2. Boot #258 — PASS FINAL (chết theo reboot #78 — FINAL-eligible)
- btime 1796956433 = 02:33:53Z; boot_id `2829eaa7-51b5-47e1-ab3e-5c26264d4920`; kernel 7.0.0-56-generic GIỮ.
- **Sống 1.953 s** (02:33:53Z → 03:06:26Z, chết theo reboot #78) → FINAL-eligible.
- T56 xác minh trực tiếp 02:40–02:47Z: `date -d @1796956433` = 02:33:53Z; uptime -s 02:33:53Z;
  journalctl --list-boots chỉ idx 0 = 2829eaa7; `last reboot` 02:34 still running; /tmp birth 02:34:10.19Z.
  Khớp T01-273 survey 12/12 (02:40:55–02:47:07Z) từng số.
  Lưu ý btime: brief ghi "~02:34:1xZ" — số đo trực tiếp là 02:33:53Z (uptime -s + /proc/stat btime;
  wtmp/journal bắt đầu 02:34:10Z = boot+17 s). T01-273 §3 ghi nhận cùng chênh này.
- Replay xong: dpkg.log **1.569 dòng / md5 `4aa6919f`**, entry đầu 02:35:41Z (boot+1m48s),
  entry cuối 02:37:55Z (boot+4m02s, gọi cuối trigproc libc-bin 2.39-0ubuntu8.13);
  cache 182; lists 37 (KHÔNG tăng sau apt-get update — khác #256/#257 lists 71); gst 269.
- poll0 `t5-postboot-poll0-2829eaa7.log` 816 B / md5 `05044f2274446ef3e47ba7c227c15a94`, exit 0,
  mtime 02:48:59Z (boot+15m06s). poll0 chạy bởi gen 26 (REPLAY_DONE 02:48:59Z).
- Selfcheck `smoke/selfcheck-postboot-273t56-boot2829eaa7.txt` 929 B /
  md5 `32afbb9197ff6e5871bcaa7be1160651` (đo 02:50:09Z, MARKER-HOLD W1 — copy vào kit 03:03:22Z khi gate CLEAR;
  6/6 lib, GST 1624/269, libgst* 79, dpkg 1569, cache 182, lists 37, MemAvailable 809 MB,
  Balloon 5.307.464 kB; gst-plugin-scanner VANG, gst-inspect-1.0 CO; dmesg "Operation not permitted",
  journalctl "-- No entries --").
- **Cờ `POSTBOOT_PASS-2829eaa7` VIẾT 03:03:42Z: 1.572 B / md5 `dcaf5115879be1087205efd91bdf0157`**
  (lúc #258 còn sống; gate CLEAR 03:03:22Z). Cờ này MỞ ROUTE O8 cho #258 — T8-273 O8-GATE poll=1
  postboot=1 lúc 04:08:35Z KHÔNG dùng cờ này (boot đã đổi #259) mà dùng cờ #259 (xem §2.3).
- Ổn định: gen 26 polls md5 4aa6919f liên tục 02:48:59Z → 03:05:02Z; poll 03:05:32Z trở đi bị nuốt bởi
  cửa DECODE (marker lên 03:05:07Z) rồi chết theo #78.
- Verdict file: `round273-t56/POSTBOOT_FINAL-2829eaa7-T56-273.txt` — 1.564 B /
  `2778fbc5cd738c83920d9069ac5dff2b` / 03:43Z (gate CLEAR 03:42:46Z).
### §2.3. Boot #259 — PASS (chưa FINAL — còn sống; gen 27 đang quan sát)
- btime 1796958386 = 03:06:26Z; boot_id `efb47299-e6c6-48f7-a056-dc5761fff48d`; kernel 7.0.0-56-generic GIỮ.
- T56 xác minh trực tiếp 03:07:27Z: `date -d @1796958386` = 03:06:26Z; uptime -s 03:06:26Z (up 1 min @03:07:27Z);
  journalctl --list-boots chỉ idx 0 = efb47299; `last reboot` 03:06 still running; wtmp begins 03:06:44Z;
  /tmp birth 03:06:44.56Z = boot+18,6 s (WIPE #25).
- Replay #259: dpkg 133 dòng 03:08:25Z → **1.569 dòng / md5 `9e8c383e`** 03:10:50Z (boot+4m24s,
  gọi cuối trigproc libc-bin 2.39-0ubuntu8.13); cache 182; lists 37; gst 269. KHÔNG repair.
- REPLAY_DONE #259: 03:11:22Z (gen 27 log) — dpkg 1569 dòng, md5 9e8c383e, gst_sys 269, cache 182, lists 37.
  poll0 `t5-postboot-poll0-efb47299.log` 816 B / md5 `a75bf975f2f247d533ad9e76c543f28e`,
  exit 0, mtime 03:11:22Z (boot+4m56s); "KET LUAN: DU DIEU KIEN chay WebKit (boot 2026-12-11 03:06:26)".
  **poll0 chạy trong khe marker vắng 03:10:47Z (smoke END) → 03:11:26Z (driver ĐẶT lại marker) — gate CLEAR
  tại thời điểm đó theo chính log() của watcher (không phải GO giả: driver ĐẶT lại marker 03:11:26Z,
  GO thật 03:40:34Z; bài học (o)-270 đứng).**
- Selfcheck `smoke/selfcheck-postboot-273t56-bootefb47299.txt` 929 B /
  md5 `ea9128b6ae1a1bc129a2be6d72955fa6`, mtime 03:43Z (ghi trực tiếp, gate CLEAR;
  6/6 lib, GST 1624/269, libgst* 79, dpkg 1569, cache 182, lists 37, MemAvailable 885 MB,
  Balloon 4.547.100 kB; gst-plugin-scanner VANG, gst-inspect-1.0 CO; dmesg "Operation not permitted",
  journalctl "-- No entries --").
- **Cờ `POSTBOOT_PASS-efb47299` VIẾT 03:44Z: 1.941 B / md5 `560a351085c55c1761fab00129678d1e`**
  (gate CLEAR 03:42:46Z). Cờ này MỞ ROUTE O8 cho #259 (T8 O8-GATE poll=1 postboot=1 dùng đúng cờ này
  04:08:35Z; T56 O8-GATE poll=1 postboot=1 dùng đúng cờ này 04:13:27Z).
- Ổn định: gen 27 polls md5 9e8c383e liên tục từ 03:41:00Z (sau GO) tới lúc chốt 04:17:47Z; 58 dòng poll
  bị nuốt trong cửa DECODE, tóm tắt ở W1-SKIP-SUMMARY 03:41:00Z.

## §3. WATCHER
- Gen 25 (pid 2265, spawn 23:09:07Z trên #257) **KẾT THÚC SẠCH 23:36:11Z theo END hạn cứng đợt 272 —
  KHÔNG CHẾT THEO #77. ĐÍNH CHÍNH brief giao việc T56-273 + T01-273 §1** (cả hai ghi "chết theo #77").
  Bằng chứng trên đĩa: `round272-t56/replay-watch-272.log` 13.210 B / md5 `39a23518b4be2a3665b91f728727885f` /
  mtime 23:36:11Z; dòng cuối `2026-12-10T23:36:11Z REPLAY-WATCH-272-END han cung 23:35:51Z 10/12`;
  poll cuối 23:35:41Z; REPLAY_DONE #257 23:23:09Z + poll0 exit=0 trong cùng log. #77 xảy ra 02:33:53Z —
  ~2h57m SAU khi gen 25 đã kết thúc. Nguyên nhân kết thúc: hết hạn vòng (end=23:35:51Z), không phải reboot,
  không phải lỗi — KHÔNG PHẢI F (càng không phải F-260-T7-1).
- Khoảng không-watcher (a): 23:36:11Z → 02:48:59Z = 3h12m48s (bao toàn bộ thời gian giữa hai đợt + đầu #258).
- **Gen 26 (pid 21055, spawn 02:48:59Z trên #258, setsid nohup) — CHẾT THEO REBOOT #78 (03:06:26Z), KHÔNG PHẢI F.**
  START line đúng `REPLAY-WATCH-273-START 2026-12-11T02:48:59Z pid=21055 boot=2829eaa7 btime=2026-12-11 02:33:53Z
  end=2026-12-11T05:35:51Z interval=30s early_repair_at_boot+900s frozen>=600s init_lines=1569 init_md5=4aa6919f
  init_mtime=02:37:55Z cache=182 lists=37 gst_sys=269`;
  MONITOR 02:48:59Z ("CHUA PASS — dpkg 1569 dong, dong bang tu 02:37:55Z, cache 182, lists 37, gst_sys 269");
  poll 02:48:59Z (md5 `4aa6919f`); REPLAY_DONE 02:48:59Z; "postboot poll0 exit=0 (hoan tat 2026-12-11T02:48:59Z)";
  OBSERVE-ONLY 02:48:59Z (nhãn đúng watcher-273 / T56-273 — lỗi nhãn 271 của 272 ĐÃ SỬA);
  polls tiếp 02:49:29Z … 03:05:02Z (md5 `4aa6919f` ổn định). Log cuối 03:05:02Z (poll 03:05:32Z trở đi bị nuốt
  bởi cửa DECODE; W1-SKIP-SUMMARY chưa kịp ghi trước reboot). Không có dòng END — chết theo reboot.
  Bằng chứng chết theo reboot: (a) không dấu hiệu chết trước 03:06:26Z (im lặng trong cửa DECODE là đúng
  thiết kế); (b) reboot #78 giết mọi process (exec của chính T56 cũng bị service restart giữa chừng lúc
  ~03:07Z; /tmp wipe 03:06:44Z); (c) mọi process lane khác "sống" sau đó đều là RESTART sau reboot
  (pid cao: P3 driver 03:11:26Z, T8 harness 03:53:06Z). Cùng mẫu gen 23 chết theo #75, gen 24 chết theo #76.
- Khoảng không-watcher (b): 03:06:26Z → 03:08:51Z = 2m25s.
- **Gen 27 (pid 3282, spawn ~03:08:51Z trên #259, setsid nohup) ĐANG CHẠY** (01:08:11 elapsed lúc chốt 04:17:47Z).
  Dòng START bị nuốt bởi cửa DECODE (marker lên 03:07:45Z, log() skip theo thiết kế) — bằng chứng spawn:
  pgrep anchored `replay-watch-273\.sh$` trả pid 3282 lúc 03:08:54Z + exec của T56-273; log sau GO ghi
  REPLAY_DONE 03:11:22Z + poll0 exit=0 + OBSERVE-ONLY (đã ghi trong khe marker vắng, xem §2.3);
  W1-SKIP-SUMMARY 03:41:00Z ("da bo qua 58 dong log poll trong cua W1"); polls tiếp 03:41:00Z … 04:16:47Z
  (md5 `9e8c383e` ổn định). Log `replay-watch-273.log` 12.289 B / md5 `c27367ed592905669f3979d39d30dd03` /
  mtime 04:17:47Z (đang ghi tiếp — md5/size lúc parent đọc sẽ khác).
- Kit watcher: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round273-t56/replay-watch-273.sh`
  (header viết lại hoàn toàn cho 273; body giữ logic 272; `bash -n` OK; MONITOR_ONLY=1; W1_PATHS đủ
  round273-t4/round273-p3 + lịch sử round270/268/265/264).
  Sửa nhãn so với 272: START/END/STOP 272→273, OBSERVE-ONLY "watcher-271"→"watcher-273",
  "thuoc T56-272"→"thuoc T56-273", selfcheck header vẫn ghi "T56-271 selfcheck" (nhãn cũ trong file
  output — cosmetic, không ảnh hưởng số liệu; ghi nhận để sửa đợt sau).

## §4. KIT round273-t56 (đã tạo, gate CLEAR từng bước; SỐNG SÓT reboot #78)
- Vị trí: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round273-t56/` (30+ entry).
  Copy từ round272-t56 + sed: `272t56→273t56`, `round272→round273`, `t56-272→t56-273`,
  `a8df2a27→2829eaa7` (+ full boot_id #258), `1796934908→1796956433`,
  `23:35:51→05:35:51`, `22:35:51→04:35:51`, `20:35:51→02:35:51`, `stale272→stale273`,
  `prune-141→prune-142`. Xóa artifact chạy của 272 (logs/JSON/txt evidence/cờ cũ) khỏi bản copy —
  chỉ giữ scripts; header replay-watch viết lại hoàn toàn bằng python splice.
- Các sửa tay sau sed (đều có gate-check trước): LOG `replay-watch-272.log→273.log`;
  END_EPOCH `2026-12-10 05:35:51`→`2026-12-11 05:35:51`; nhãn START/END/STOP + OBSERVE-ONLY;
  `verify-prune-stale-273.py` — OPEN/CLOSE/LO/HI dạng comma KHÔNG được sed đổi (bài học 272 đứng) →
  đã sửa bằng python thay chuỗi chính xác (OPEN 2026-12-11 02:35:51Z, CLOSE 05:35:51Z,
  LO/HI 04/12 02:35:51–05:35:51Z); **lỗi mới bắt được: chuỗi find `-newermt` vẫn giữ ngày 2026-12-03
  (sed chỉ đổi giờ, không đổi ngày) → assert python-vs-find MISMATCH ở lần chạy prune đầu, 0 file bị xóa sai;
  đã sửa thành 2026-12-04 rồi chạy lại thành công (xem §6).** Bài học: script copy phải kiểm MỌI dạng
  ngày-giờ (cả ngày trong chuỗi find), không chỉ giờ.
- `verify-prune-stale-273.py` bounds: cửa 273 [02:35:51Z, 05:35:51Z] → mtime [04/12 02:35:51Z, 04/12 05:35:51Z];
  prune 142.
- Các script O8/harness đã re-baseline #258 lúc đầu đợt: EXPECT_BOOT `2829eaa7-51b5-47e1-ab3e-5c26264d4920`,
  EXPECT_BTIME 1796956433. **Sau #78, O8 chạy bằng env override** `T8_EXPECT_BOOT=efb47299-...` /
  `T8_EXPECT_BTIME=1796958386` (không sửa script — env override có sẵn trong mọi script O8/harness).
- Nhãn stale còn lại (cosmetic, ghi nhận): o8-driver `TMP8=/tmp/t56-268-run` (cả script 272 cũng vậy —
  mkdir -p tạo mới, không ảnh hưởng; LIMITS 272 ghi nhầm `/tmp/t56-272-run`); selfcheck header "T56-271 selfcheck";
  comment o8-driver "T56-271 O8". Không sửa script trong lúc chạy.

## §5. O8 / BUNDLE / HARNESS
### §5.1. O8 cross-check — 3/3 PASS (SAU T8 verify, đúng thứ tự lane)
- Bundle: `apps/web/dist/assets/index-DA3R7cKv.js` **1.861.794 B / md5 `2ae285d9c9916a07b478cbd5914fb3ab`,
  mtime 02:46:21Z** — TRÙNG bundle 272 (P1-273 rebuild từ source hiện tại, khớp từng số; P1 STATUS-B:
  B-verify static 2,0375, stab10 mean 16,76, 0 INVALID — fix MAE-neutral).
  Nguồn: P1-272 fix (preview.tsx + styles.css, tsc/build pass 22:19:45Z 10/12).
  **dist/ lúc T56 kiểm 02:42Z vẫn là DpsjYYVi.js; DA3R7cKv xuất hiện 02:46:21Z (lane khác copy trước W1 02:50:02Z;
  P1 KHÔNG copy dist/ — P1-273 §2.2).**
- **Xác minh source = DA3R7cKv bằng rebuild độc lập của T56 (04:12Z): `npx vite build` từ source HIỆN TẠI
  → `index-DA3R7cKv.js` 1.861.794 B / md5 `2ae285d9…` — TRÙNG TỪNG SỐ.** Cơ sở: preview.tsx md5 `fc77a247`
  (mtime 22:18:07Z — GIỮ NGUYÊN từ 272), styles.css md5 `6252a9a3` (mtime 22:18:14Z — GIỮ NGUYÊN).
  Lưu ý: P1 arm O sửa `stabilizePreview.ts` trong đợt (cờ STABILIZE_MIDRES_O, thêm code dòng 722/732/739/745;
  mtime 03:53:28Z lúc true → **false từ 03:59:06Z**); với flag=false, code mới là dead code bị bundler loại —
  rebuild chứng minh bundle không đổi. T8 build 03:50–03:52Z (lúc MIDRES_O=true) ra `index-CLLd2B_0.js`
  1.861.552 B — KHÔNG phải DA3R7cKv (đúng vì source lúc đó khác); **T8 O8 chạy 04:08:33Z — SAU khi flag về
  false (03:59:06Z) — nên T8 cũng đo trên source tương đương DA3R7cKv.** O8 driver chạy vite dev server
  (source), không chạy file dist trực tiếp (tiền lệ 272).
- Thứ tự: T8 O8 DONE 04:11:51Z (3/3 21/21; gate dùng cờ POSTBOOT_PASS-efb47299 của T56) → T56 cross-check
  start 04:13:27Z (gate-check PASS 2/2 04:13:27Z). KHÔNG đua lock: T8 nhả lock 5560 04:11:51Z (giữ 198 s);
  T56 acquire 04:13:27Z, nhả 04:16:48Z (giữ 201 s).
- O8 driver (`o8-driver-273t56.sh`, env override sang #259): vite lock `t56-round273` port 5560 (1800 s);
  webkit:189 (port 5560, debug 9658), chromium:197 (port 5554, debug 9656); TMP8 `/tmp/t56-268-run`
  (nhãn stale, xem §4); gate POSTBOOT chấp nhận cờ `POSTBOOT_PASS*` cho boot hiện tại HOẶC poll log chứa
  'KET LUAN: DU DIEU KIEN'. Thứ tự: webkit att1 → probe S1 nếu FAIL → webkit att2 → chromium. Timeout 480 s mỗi lần.
- **Kết quả (HOÀN TẤT 04:16:48Z):** BOOT-CHECK-OK (#259, khớp kỳ vọng); O8-GATE poll=1 postboot=1
  (cờ POSTBOOT_PASS-efb47299), gst_so=269, inspect=1624, dpkg=1569 → O8-GATE-PASS 04:13:27Z; lock vite
  t56-round273 port 5560 acquire 04:13:27Z, nhả 04:16:48Z (hold 201 s). WebKit att1 exit=0 **21/21 pass**
  (04:14:39Z); att2 exit=0 **21/21 pass** (04:15:46Z) — bỏ qua probe S1 (att1 PASS). Chromium exit=0
  **21/21 pass** (04:16:47Z). **Tổng: KẾT QUẢ CLICK-TEST O8: 21/21 pass, 0 fail, 0 note.
  O8 DONE 04:16:48Z webkit1=0 webkit2=0 chromium=0. PHASE-GATE-TONG-KET O8: kiem=8 hold=0 mid-window=0.**
  S1 (auto-proxy) PASS cả ba run (checked=true → false, Playwright mouse click lần 2).
  Driver start 04:13:27Z (gate PASS, T4 không giữ lock, load5 không ghi — xem log).
- Đối chiếu T8: T8 O8 DONE 04:11:51Z webkit1=0 webkit2=0 chromium=0, 21/21 cả ba run — **KHỚP T56 từng số**
  (cross-check xác nhận, không mâu thuẫn). T8 harness run 1 ALL DONE 04:07:07Z (xem §5.2).
- Xvfb:197 mồ côi (pid 69505, theo (q)-271): **ĐÃ CHẾT theo #74** (ps 20:43Z đợt 272: không còn Xvfb nào).
  T8-273 kit đã có (round273-t8, o8-driver-273t8.sh...); T8 chạy harness trên :199 (claim trước).
- Lưu ý CHUAN: driver đọc `smoke/run-webkit-summary.txt` của T8 (`webkit: 84l10=0 85m4=0 86n2=-1 ;
  chromium: 84l10=0 85m4=0 86n2=-1` — 86n2 webkit KHÔNG chạy) — chuan thay thế (đòi 85m4=0) KHÔNG bị chặn
  (85m4=0 cả hai engine); driver T56 vẫn chạy (gate postboot qua) — ghi đúng kết quả driver trả về,
  parent phán CHUAN/O8 chuỗi. S2 trackPanel/maskPanel: có ảnh chụp
  (o8w-s3-mask-panel.png, o8w-s5-track-attached.png webkit; o8-s3-mask-panel.png, o8-s5-track-attached.png
  chromium) + `o8-track-35-65.json` cả hai engine.
### §5.2. Harness 5 pha — KHÔNG CHẠY LẠI (T8 đã chạy run 1 trên #259)
- T8 run 1, ALL DONE 04:07:07Z: **4/5 exit=0** — webkit 84l10 exit=0 (03:55:56Z, W1/W2/E4 PASS),
  webkit 85m4 exit=0 (03:59:06Z), chromium 84l10 exit=0 (04:00:32Z), chromium 85m4 exit=0 (04:02:59Z),
  chromium 86n2-hb128 exit=0 (04:07:07Z, P6 KHÔNG-KẸT); webkit 86n2 = -1 (KHÔNG CHẠY — như 272).
  T56 không chạy lại (không đủ giờ sau reboot #78 + W1 T4 attempt1–3 + DECODE; fixtures /tmp/l10,
  /tmp/m4, /tmp/n2 MẤT theo WIPE #25 — chưa rebuild; harness của T8 là phép đo duy nhất đợt này).
  Claim :199: T8 claim trước (tiền lệ 272); T56 không claim (không chạy harness).
### §5.3. Suites (fail-loud TRƯỚC harness — bài học F-262-T56-11; chạy sau GO vì DECODE/W1 chặn ghi)
- fail-loud: **29/0/0** (272: 29/0/0; 2 check cuối log: "T4 run-chromium-273t56.sh
  chiều dương: FC_FAIL giữ 0", "T5 replay-wallclock dừng + FAIL-LOUD khi thiếu check-fresh").
- waiter-glob (boot test=efb47299): **21/0/0** (khớp 272; 2 check cuối log: "W8b waiter GATE-NOT-MET voi
  poll CHUA DU", "W8c waiter GATE-NOT-MET voi poll PASS nhung prefix sai").
- bootcheck-waiter: **14/2/0** — FAIL W2 (webkit bootcheck đúng boot, rc=1) + FAIL C2 (chromium bootcheck
  đúng boot, rc=1). **NGUYÊN NHÂN: HARNESS STALE, không phải lỗi sản phẩm** — extract script
  `bootcheck-webkit-extract.sh` / `bootcheck-chromium-extract.sh` mặc định EXPECT_BOOT/EXPECT_BTIME = #258
  (2829eaa7 / 1796956433, re-baseline lúc đầu đợt); boot hiện tại lúc chạy test là #259 (lần 1, 03:50Z)
  nên "đúng boot" theo mặc định không khớp boot thật → BOOT-MISMATCH → rc=1.
  ĐÃ VERIFY ĐÚNG bằng env override (03:51:06Z): `T8_EXPECT_BOOT=efb47299-... T8_EXPECT_BTIME=1796958386`
  → webkit rc=0 + BOOT-CHECK-OK, chromium rc=0 + BOOT-CHECK-OK. Cơ chế bootcheck hoạt động đúng trên #259.
  (272: 14/2/0 — cùng mẫu, lúc đó boot hiện tại #257 vs mặc định #255.)
- o8gate-glob: **9/0** (khớp 272; G1..G8, G3/G4 thay bằng G3'/G4' iso khi POSTBOOT thật tồn tại).
- **Tổng suites: 73 PASS / 2 FAIL (harness stale, đã verify đúng) / 0 SKIP** (272: 73/2/0).
  Lưu ý: suites chạy 03:44–03:51Z sau GO; waiter-glob chậm (~4 phút, timeout 120 s mỗi case).

## §6. STALE (4 lần đếm: 3 lần trước GO + 1 lần sau GO; lần 1 read-only inline, lần 2–4 bằng script)
- Lần 1 (02:50:45Z, read-only inline, KHÔNG ghi file — đang trong cửa W1): **ACQ 1.543, REL 1.513,
  ACQ-REL 30, orphans 30, unmatched REL 0, running holds 1 → STALE thật = 29.** Orphan mới là lock vite
  t4 port 5187 của T4 attempt1 đang chạy (02:50:03Z) → trừ lock đang sống, thật vẫn 29.
  So với 272 lần 3 (ACQ 1.542 / REL 1.513): ACQ +1 (lock T4 mới), REL +0.
  Orphan mới nhất (trừ lock sống): y hệt 272 (t8-round268 09/12 19:25:22Z port 5490).
- Lần 2 (03:03:55Z, `--stale-only`): **ACQ 1.545 / REL 1.516 / orphans 29, running holds 0 → STALE thật = 29.**
  Newest REL: t4 03:02:12Z (223 s — attempt3). Newest ACQ: t4 02:58:29Z port 5187.
- Lần 3 (03:04:07Z, kèm prune-142 — LẦN CHẠY ĐẦU LỖI ASSERT, xem dưới): **ACQ 1.545 / REL 1.516 /
  ACQ-REL 29, orphans 29, unmatched REL 0, running holds 0 → STALE thật = 29** (khớp lần 1–2).
  Newest orphan: t8-round268 09/12 19:25:22Z port 5490 (y hệt 272).
  29 orphan liệt kê trong `stale273-check.txt` (1.621 B; cũ nhất s3-round116 14/11 21:40:51Z port 5590).
- **Prune-142 — LẦN ĐẦU LỖI, SỬA RỒI CHẠY LẠI:** lần chạy 03:04:07Z assert
  `MISMATCH python vs find` — python tìm 1 candidate (cooldown-t8-round230, 2026-12-04T04:31:27Z),
  find tìm 0 — vì chuỗi find `-newermt` trong script vẫn giữ ngày **2026-12-03** (sed chỉ đổi giờ
  `20:35:51`→`02:35:51`, không đổi ngày) trong khi bounds đúng là **2026-12-04** (OPEN 12-11 trừ 168h).
  Assert chặn TRƯỚC khi xóa → **0 file bị xóa sai**. Đã sửa 2 chuỗi find thành 2026-12-04 rồi chạy lại
  03:04:39Z (gate PASS 2/2): **queue 87 → 86; candidates 1 (cooldown-t8-round230, 2026-12-04T04:31:27Z);
  overdue (>168h) 36; DELETED 1 file (cooldown-t8-round230).** "Prune 142" là số thứ tự lần prune,
  KHÔNG phải số file xóa. Bằng chứng: `prune-candidates.txt` / `prune-deleted.txt` / `prune-time.txt`.
- Lần 4 (03:44:10Z, `--stale-only`, SAU GO): **ACQ 1.545 / REL 1.516 / orphans 29 → STALE thật = 29**
  (không ACQ/REL mới sau 03:02:12Z — T8 chưa acquire lock nào tới lúc đó).

## §7. DECODE-273 (đối chiếu P3-273 — P3 LIMITS CHƯA NỘP lúc T56 chốt; số F chờ P3/T10)
- Marker DECODE-MEASURING đặt **03:05:07.512Z** (cả 2 đường goals hidden_files + repo-1, cùng giây;
  script `run-smoke273.sh` của P3). Smoke đóng: DECODE-END rebuild #4, exit=0 03:10:47Z, trên #258.
- **Reboot #78 (03:06:26Z) GIỮA smoke** — smoke lần 1 chết theo reboot (log dừng 03:05:26Z "da bam nguoc,
  ghi 40000 ms"); P3 khởi động lại smoke trên #259, marker ĐẶT LẠI 03:07:45Z; smoke lần 2 xong exit=0 03:10:47Z.
- Driver-273 (lần 2) bắt đầu **03:11:26Z** trên #259; log: "driver-273 bat dau, boot
  efb47299-e6c6-48f7-a056-dc5761fff48d, load 0.62 0.94 0.49 3/485 7720"; "MARKER DECODE-MEASURING DAT
  (driver-273 bat dau, go khi TOAN BO driver xong)". Marker mtime 03:11:26Z (đặt lại).
- **GO 03:40:34Z** (driver-273.log: "MARKER DECODE-MEASURING GO (trap, driver-273 ket thuc/bi kill)").
  Driver (D1a): **5/5 OK att1**, single driver, **REBOOT #78 giữa smoke** (P3 quyết F — mẫu F-272-P3-1).
  long OK 03:16:23 (#259) + a OK 03:23:29, b OK 03:29:52, c OK 03:35:44, d ~03:39
  (audio-probe normal-d.json 03:39, 5.067.760 B — driver log không in dòng "normal-d OK" riêng;
  T9-273 §1 ghi d ~03:39Z). Marker xóa (GO cùng giây cả hai đường, như 270/271/272).
  Sampler: xem P3-273 (chưa nộp).
- **GO GIẢ (S1→D1a) — T56 ghi nhận, KHÔNG vi phạm:** marker vắng trong khe 03:10:47Z (smoke END) →
  03:11:26Z (driver ĐẶT lại) — gen 27 chạy poll0 #259 03:11:22Z trong khe này (gate CLEAR tại thời điểm đó
  theo log() của watcher). Bài học (o)-270 đứng: chỉ kết luận GO khi có GO trong log P3 + vắng liên tục +
  gate-check PASS — T56 KHÔNG kết luận GO lúc 03:11:22Z (marker ĐẶT lại 03:11:26Z, GO thật 03:40:34Z).
- Marker leftover đã biết (KHÔNG phải marker sống, đã được parent xác minh ở đợt 271):
  `round269-t4/ckpt-test-269/kit/DECODE-MEASURING`, 0 B, mtime 03:32:54Z 10/12 — không nằm trong đường kiểm gate.
- **T56 = 0 file trong cửa DECODE:** mọi lần ghi của T56 đều trước marker 03:05:07Z (verdict #257 02:48Z,
  cờ #258 03:03:42Z, STALE/prune 03:03–03:04Z) hoặc sau GO 03:40:34Z (verdict #258 03:43Z, cờ #259 03:44Z,
  suites, O8). Trong cửa chỉ spawn gen 27 (03:08:51Z — process, không ghi file; log watcher tự nuốt).
  Rebuild verify DA3R7cKv 04:12Z vào /tmp (sau GO). **F-272-T56-1 KHÔNG tái phát.**
- P3-273 kit đã có (round273-p3); T10-273 kit đã có (count-273-t10.py...);
  T4-273 kit đã có, poller chạy từ 02:4xZ (attempt1–3, xem §8).

## §8. W1 SAU GO (T4 attempt1–3 — chặn mọi ghi của T56 tới ~03:03Z)
- W1 attempt1 lên 02:50:02Z — T56 thử chạy selfcheck #258 02:50:09Z bị MARKER-HOLD ĐÚNG
  (kết quả chỉ ở /tmp, copy vào kit 03:03:22Z khi gate CLEAR).
- W1 attempt1–3 đều KHÔNG hợp lệ (theo T4-273 poll-t4.log lúc T56 kiểm 03:0xZ: attempt3
  "20/20 + LOP B DAT 5/5 NHUNG tickCost median=71.0ms >60 (cong F-146-T4-1) - luot KHONG hop le,
  KHONG dung verdict"; "DA HET 3 ATTEMPT/DT, khong co luot hop le - thoat poller").
  0 lượt hợp lệ; Yên #137 0 lượt hợp lệ (theo T4 — T4 LIMITS CHƯA NỘP lúc T56 chốt, T10 đối chiếu).
- W1 xuống hẳn ~03:03Z; T56 viết cờ #258 (03:03:42Z) + STALE #2/#3 (03:03:55Z/03:04:07Z) + suites
  trong cửa sạch tới khi DECODE mở 03:05:07Z. (Suites chạy nốt 03:44–03:51Z sau GO.)

## §9. REBOOT / /tmp (chỉ BÁO CÁO SỰ KIỆN — parent quyết THẬT/KHÔNG ở §14.2)
- **Reboot #77: #257 → #258, 02:33:53Z** (btime #258 = 1796956433; boot_id 2829eaa7-51b5-47e1-ab3e-5c26264d4920;
  kernel 7.0.0-56-generic GIỮ). T56 xác minh trực tiếp 02:40Z: `date -d @1796956433` = 02:33:53Z;
  uptime -s 02:33:53Z; `cat /proc/sys/kernel/random/boot_id` = 2829eaa7...;
  journalctl --list-boots chỉ idx 0 = 2829eaa7; `last reboot` 02:34 still running; wtmp begins 02:34:10.
- #77 xảy ra ~1m58s TRƯỚC khi đợt mở (02:35:51Z). T56 không phán reboot THẬT/KHÔNG.
- **#257 sống 12.448 s** (23:06:25Z → 02:33:53Z = 3h27m28s). #256 sống 7.242 s; #255 sống 1.835 s.
- **/tmp WIPE #24** (birth /tmp 02:34:10.19Z = boot+17,2 s). Hậu quả: /tmp 0 item lúc mở đợt (theo log cron);
  nháp LIMITS không mất gì (T56 viết trực tiếp sang docs/ từ đầu đợt này).
- **Reboot #78: #258 → #259, 03:06:26Z** (btime #259 = 1796958386; boot_id efb47299-e6c6-48f7-a056-dc5761fff48d;
  kernel 7.0.0-56-generic GIỮ). T56 xác minh trực tiếp 03:07:27Z: `date -d @1796958386` = 03:06:26Z;
  uptime -s 03:06:26Z (up 1 min @03:07:27Z); boot_id = efb47299...; /tmp birth 03:06:44.56Z = boot+18,6 s.
- #78 xảy ra TRONG DECODE (marker lên 03:05:07Z; smoke lần 1 đang chạy, log dừng 03:05:26Z;
  driver khởi động lại 03:11:26Z trên #259). Giết: watcher gen 26 (log cuối 03:05:02Z),
  exec của T56 (service restart giữa chừng lúc ~03:07Z — lệnh sleep 115 s bị gián đoạn, không mất dữ liệu),
  smoke P3 lần 1, daemon lan 273 của T9, driver-258 của T9 (chết trước mid — ENOSPC #258 = 1/3 theo T9-273).
  T56 không phán reboot THẬT/KHÔNG; không phán ảnh hưởng DECODE (P3 quyết).
- **#258 sống 1.953 s** (02:33:53Z → 03:06:26Z = 32m33s).
- **/tmp WIPE #25** (birth /tmp 03:06:44.56Z = boot+18,6 s). Hậu quả: bản gốc selfcheck #258 trong
  /tmp/t56-273-run MẤT (đã copy vào kit 03:03:22Z — số liệu còn nguyên); fixtures /tmp/l10, /tmp/m4,
  /tmp/n2 MẤT (chưa rebuild — T56 không chạy lại harness); /tmp lúc 03:08Z chỉ còn 2 item.
- Không có reboot #79 lúc 04:17Z (boot vẫn #259).

## §10. ĐỐI CHIẾU CHÉO CÁC LANE (đã đọc, KHÔNG xung đột với T56)
### §10.1. T01-273 / T1-273 / T2-273 / T5-273 / T7-273 / T9-273 (đã nộp, LIMITS +.done trên đĩa)
- **T01-273** (LIMITS +.done): survey #258 12/12 KHỚP T56 từng số (btime/boot_id/kernel; replay xong;
  /tmp WIPE #24); reboot #77 chỉ BÁO CÁO SỰ KIỆN; GAP §199 append TRƯỚC S1 (VERBATIM-MATCH-17/17);
  KHÔNG có kit mạo danh parent đợt 273 (kiểm lúc mở đợt). **ĐÍNH CHÍNH: T01 §1 ghi "Gen 25 … chết theo #77"
  là SAI — gen 25 kết thúc sạch 23:36:11Z theo END hạn cứng đợt 272 (xem §3); T01 đo lúc 02:45:33Z
  "CHƯA CÓ watcher trên #258" là ĐÚNG (gen 26 spawn 02:48:59Z).**
- **T1-273** (LIMITS +.done): backfill ĐÃ ĐÓNG (chỉ tripwire — xem T7); sub-60 W273 (số T7: 46/555).
- **T2-273** (LIMITS +.done, nộp ~03:03Z, TRƯỚC FREEZE): (m) #257 = 1 FINAL (triple eids 14822/14823/14824,
  run 272 3cd3efbc, legs 40,675/40,746/40,783 s — KHỚP parent (d)-272 từng số; run 272 terminal SUCCEEDED);
  (m) #258 = 0 QUAN SÁT, CHƯA FINAL; n (m) 138/167 → 139/168 (đề xuất). ENOSPC #257 = NO DATA (0/3) FINAL
  (0 driver trên #257 — KHỚP T9-273 tuyệt đối); ENOSPC #258 chờ T2-274 (driver-258 chết trước mid).
  OUTAGE: cửa 272 KHÔNG outage (gap max 1.802,720 s < 1.900 s); cửa liên-đợt đề xuất OUTAGE #31 + #32
  (parent đánh số FINAL). Reboot #77: CHỈ BÁO CÁO SỰ KIỆN.
- **T5-273** (LIMITS +.done): pin #253 KHÔNG GHIM (xác nhận FINAL) + pin #255 KHÔNG GHIM (PHÁN FINAL);
  Replay #254 FULL FINAL (chuỗi FULL 16 → 17); E-247 23 → 24 (1 ghìm MỚI trên #256); RAM-min 272 ĐẦY ĐỦ
  302.232 main / 281.204 live (139/139, THẤP HƠN snapshot đóng băng 53.264/82.032); B2 #82 ĐẦY ĐỦ = 340;
  live #90 ĐẦY ĐỦ KHÔNG ĐẠT (tổng 9.959); birefnet 272 ĐẦY ĐỦ 0 WOULD-FIRE.
- **T7-273** (LIMITS, .done chưa thấy lúc T56 chốt): CA #110 = run 1c04f90e ĐỀ XUẤT KHÔNG TÍNH (NHẠY, cf 9 s);
  run 273 = CA #111 CHƯA PHÁN (đang chạy); (c2) 15 → 16; tripwire backfill (a) 0; sub-60 W273 46/555;
  F-273-T7-1 (mâu thuẫn đánh số CA).
- **T9-273** (LIMITS, .done chưa thấy lúc T56 chốt): pin #258 HỒ SƠ (đề xuất KHÔNG GHIM); ENOSPC #256 = 0 (3/3)
  ĐÃ ĐÓNG; ENOSPC #257 = NO DATA (0/3, FINAL — KHỚP T2-273 tuyệt đối); ENOSPC #258 = 1/3 UNDETERMINED
  (driver chết theo #78 trước mid); daemon lan 272b chết theo #76, lan 273 chết theo #78, lan 273b đang chạy
  trên #259; DECODE-273: T9 0 file ghi tay trong cửa (trừ relaunch lan 273b append-only); driver-273
  5/5 OK att1 (long 03:16:23Z, a 03:23:29Z, b 03:29:52Z, c 03:35:44Z, d ~03:39Z, GO 03:40:34Z — KHỚP T56 §7);
  b2watch 0 vi phạm tới 03:45:29Z.
### §10.1b. P1-273 / T8-273 — ĐÃ ĐỌC (đối chiếu, KHÔNG xung đột)
- **P1-273** (LIMITS prereg + kết quả một phần, chưa .done lúc T56 chốt): arm O = K + mid-res 256×144;
  B-verify run sau fix 03:44:42Z exit=0 — bundle DA3R7cKv (2ae285d9…), static 2,0375 (neo OK), stab10 mean
  16,76, 0 INVALID — fix MAE-neutral; pooled B stab10 18,31. Arm O rep2 03:58:35Z exit=0 — bundle CLLd2B_0
  (MIDRES_O=true), stab10 15,91, pooled O stab10 16,57 — **H1 VẪN MỞ, O không đạt bar**.
  P1 sửa stabilizePreview.ts trong đợt (MIDRES_O true → false 03:59:06Z) — xem §5.1 về rebuild xác minh.
- **T8-273** (chưa nộp LIMITS lúc T56 chốt; kit + log đã đọc): harness run 1 ALL DONE 04:07:07Z, 4/5 exit=0
  (webkit 84l10=0 85m4=0 86n2=-1; chromium 84l10=0 85m4=0 86n2=0); **O8 3/3 PASS 21/21, DONE 04:11:51Z**
  (webkit1=0 webkit2=0 chromium=0) — KHỚP cross-check của T56 từng số; O8-GATE dùng cờ POSTBOOT_PASS-efb47299
  của T56. T8 chưa phán chuỗi O8/84l10/86n2 lúc T56 chốt (chờ LIMITS T8).
### §10.2. Chưa nộp lúc T56 chốt (04:18Z — T10 đối chiếu khi các lane nộp)
- P2-273, P3-273, P4-273, T4-273, T8-273: LIMITS chưa có trên đĩa lúc T56 chốt.
  P3-273 (DECODE F), T4-273 (Yên #137 FINAL + W1 FINAL), T8-273 (chuỗi O8/84l10/86n2) là 3 phán còn thiếu
  cho §14.2-273. T10-273 kit đã có (count-273-t10.py...).
### §10.3. Quan sát ngoài lane (ghi 1 dòng, không điều tra thêm)
- (a) `git status` trong repo-1 báo "not a git repository" (tiền lệ 272); không có `.git` trong repo-1 hay ~/workspace.
- (b) Vết nhãn copy-272 trong kit (xem §3/§4): selfcheck header "T56-271 selfcheck", o8-driver TMP8
  `/tmp/t56-268-run`, comment "T56-271 O8" — cosmetic, đã ghi nhận.
- (c) **Reboot #78 giết exec của T56** (service restart giữa chừng lúc ~03:07Z) — exec bị gián đoạn giữa chừng,
  không có kết quả cuối xác nhận; T56 kiểm lại trạng thái bằng exec ngắn rời rạc sau đó (boot #259, kit md5,
  gen 26 chết, marker) và ghi rõ lần nào kiểm lại. Bài học (c)-272 đứng.
- (d) **Bản nháp LIMITS không mất theo wipe nào đợt này** (viết trực tiếp sang docs/ — bài học (p)(19)-272 đã áp dụng).
- (e) **Lỗi assert prune-142** (xem §6): script copy phải kiểm MỌI dạng ngày-giờ, kể cả ngày trong chuỗi find.

## §11. EVIDENCE (md5/size/mtime trên đĩa — kiểm lúc chốt 04:18Z)
- `round272-t56/replay-watch-272.log` (gen 25) — 13.210 B / `39a23518b4be2a3665b91f728727885f` / mtime 23:36:11Z
  (REPLAY_DONE #257 23:23:09Z; END 23:36:11Z).
- `round272-t56/t5-postboot-poll0-255405e3.log` — 816 B / `8e0d6a579c5cd319bec3a6226f39dc58` / 23:23:09Z.
- `round273-t56/POSTBOOT_FINAL-255405e3-T56-273.txt` — 1.212 B / `91f35f9dfa10f9ceda9c4dd39700445a` / 02:48Z.
- `round273-t56/replay-watch-273.log` — 12.289 B / `c27367ed592905669f3979d39d30dd03` / mtime 04:17:47Z
  [md5/size lúc parent đọc — log đang ghi tiếp; gen 26 START 02:48:59Z pid 21055; gen 27 REPLAY_DONE 03:11:22Z].
- `round273-t56/t5-postboot-poll0-2829eaa7.log` — 816 B / `05044f2274446ef3e47ba7c227c15a94` / 02:48:59Z.
- `round273-t56/smoke/selfcheck-postboot-273t56-boot2829eaa7.txt` — 929 B /
  `32afbb9197ff6e5871bcaa7be1160651` / 03:03:22Z.
- `round273-t56/POSTBOOT_PASS-2829eaa7` — 1.572 B / `dcaf5115879be1087205efd91bdf0157` / 03:03:42Z.
- `round273-t56/POSTBOOT_FINAL-2829eaa7-T56-273.txt` — 1.564 B / `2778fbc5cd738c83920d9069ac5dff2b` / 03:43Z.
- `round273-t56/t5-postboot-poll0-efb47299.log` — 816 B / `a75bf975f2f247d533ad9e76c543f28e` / 03:11:22Z.
- `round273-t56/smoke/selfcheck-postboot-273t56-bootefb47299.txt` — 929 B /
  `ea9128b6ae1a1bc129a2be6d72955fa6` / 03:43Z.
- `round273-t56/POSTBOOT_PASS-efb47299` — 1.941 B / `560a351085c55c1761fab00129678d1e` / 03:44Z.
- O8: `o8-driver-273t56.log` — 21.127 B / `918b4bee116c420e8243917ea6d5cfe1` (04:16Z);
  `phase-gate-273t56.log` — 1.388 B / `67f52264b0aaeb40c702c16d6a8f477f`;
  `o8-webkit/o8w-clicktest-report-attempt1.json` — 10.255 B / `a938b2c48c43b1da1d088067027d198c`;
  `o8-webkit/o8w-clicktest-report-attempt2.json` — 10.255 B / `fbcda71756f59216f2e2f73a2c4419a0`;
  `o8-chromium/o8-clicktest-report-chromium.json` — 12.620 B / `bdab437189f09a9d9b28d446b43572f4`.
  Vite lock: t56-round273 ACQUIRED 04:13:27Z port 5560, RELEASED 04:16:48Z hold 201 s.
- T8 O8 (đối chiếu): `/tmp/t8-273-run/o8-273t8.log` 21.126 B, O8 DONE 04:11:51Z webkit1=0 webkit2=0 chromium=0;
  lock t8-round273 ACQUIRED 04:08:33Z port 5560, RELEASED 04:11:51Z hold 198 s.
  (/tmp — có thể mất theo reboot sau; kết quả đã ghi trong LIMITS này + kit T8.)
- STALE: `stale273-check.txt` — 1.621 B / `ca396a38c18c3cf5758a760977a2e786` (03:44:10Z);
  `prune-candidates.txt` / `prune-deleted.txt` / `prune-time.txt` (03:04:40Z).
- Suites: fail-loud 29/0/0; waiter-glob 21/0/0 (boot test=efb47299); bootcheck-waiter 14/2/0 (log
  `smoke/test-bootcheck-waiter-273t56.log`); o8gate-glob 9/0.
  Verify W2/C2 bằng env override: `smoke/bootcheck-w2-verify259-sum.txt` + `smoke/bootcheck-c2-verify259-sum.txt`
  (BOOT-CHECK-OK cả hai, 03:51:06Z).
- Bundle DA3R7cKv: dist `index-DA3R7cKv.js` 1.861.794 B / `2ae285d9c9916a07b478cbd5914fb3ab` / mtime 02:46:21Z;
  rebuild verify của T56 → /tmp/t56-273-verify-rebuild/assets/index-DA3R7cKv.js — cùng md5/size
  (/tmp — có thể mất theo reboot sau; kết quả đã ghi trong LIMITS này).

## §12. SỐ NỘP
- Nộp 04:22Z (giờ UTC; 11:22 +07 11/12/2026) — TRƯỚC FREEZE ~04:35:51Z, TRƯỚC hạn cứng 05:35:51Z.
  Không nộp muộn (khác 272): W1 T4 + DECODE + reboot #78 đều nằm trong giờ, O8 cross-check chạy ngay sau
  T8 verify (04:11:51Z → 04:13:27Z) và xong 04:16:48Z.
- POSTBOOT: #257 FINAL, #258 FINAL (2 verdict files); #259 PASS (chưa FINAL).
- Watcher: gen 25 (kết thúc sạch 23:36:11Z), gen 26 (chết #78), gen 27 đang chạy trên #259.
- O8: 3/3 PASS 21/21 (webkit att1/att2 + chromium) — cross-check SAU T8, KHỚP T8 từng số.
- STALE: 29 (4 lần đếm). Prune-142: xóa 1 file (cooldown-t8-round230); queue 87 → 86.
- Suites: 73 PASS / 2 FAIL (harness stale, đã verify đúng) / 0 SKIP.
- Harness 5 pha: không chạy lại (T8 run 1: 4/5).
- DECODE: số F chờ P3-273; T56 = 0 file trong cửa DECODE; F-272-T56-1 không tái phát.
- F mới của T56: 0 F.
- 3 cờ: (1) `docs/PHASE9_ROUND273_T56_LIMITS.md`; (2) `.done` 0 byte cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round273-t56.txt`.
