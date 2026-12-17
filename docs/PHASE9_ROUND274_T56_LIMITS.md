# PHASE9_ROUND274_T56_LIMITS.md — T56 đợt 274: POSTBOOT / watcher / STALE / O8 / suites

Đợt 274 mở 05:35:51Z 11/12/2026 (12:35:51 +07); hạn cứng 08:35:51Z (15:35:51 +07); FREEZE ~07:35:51Z.
Neo đợt 273 ĐÃ ĐÓNG (parent, ĐỢT SẠCH #51): r273 = 14/31/31/29; 204–273 = 889/3.507/3.265/3.218.
Aggregate 273: 91.204 B / md5 `2785ec8d`. (q) parent-273 = 79.
Boot lúc mở đợt: #260 (btime 1796965661 = 05:07:41Z; boot_id f4abdf9b-baed-40e1-aa40-66cfa48b0f25;
reboot #79 #259→#260 ~28m10s TRƯỚC khi đợt mở). /tmp WIPE #26 (birth /tmp 05:07:58.96Z = boot+17,9 s;
1 item lúc mở đợt: `rr273-count-draft.py` leftover 273 — theo P3-274).
REBOOT #80 GIỮA ĐỢT: #260→#261 lúc 07:06:48Z (btime #261 = 1796972808; boot_id
eab773e5-46cd-43d5-8a33-d06d45dcf8a5; kernel 7.0.0-56-generic GIỮ). #260 sống 7.147 s (1h59m07s).
/tmp WIPE #27 (birth /tmp 07:07:04.83Z = boot+16,8 s). #80 xảy ra 18 s SAU khi O8 cross-check của T56
xong (DONE 07:06:30Z) — số đo O8/harness không bị ảnh hưởng.
DECODE-274: marker 05:52:42Z (smoke) → smoke exit=0 05:55:46Z → driver-274 05:56:13Z (marker đặt lại)
→ long OK 06:01:16Z, a OK 06:10:52Z, b OK 06:15:42Z, c OK 06:21:18Z, d OK 06:27:08Z → GO 06:27:08Z (5/5 OK att1).
W1 T4 attempt1–3: 06:28:40Z → ~06:41Z (marker xuống trước 06:41:27Z).
T56: 0 F mới trong đợt. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock.
LIMITS này viết TRỰC TIẾP sang docs/ (không nháp /tmp — bài học (p)(19)-272).

## §1. TÓM TẮT
- **POSTBOOT: #259 = PASS FINAL; #258 = PASS FINAL (kiểm lại, giữ nguyên); #260 = PASS FINAL
  (#260 chết theo #80 giữa đợt — phán FINAL ngay đợt này); #261 = ĐANG QUAN SÁT (gen 29; replay
  chưa xong lúc viết, xem §2.4).**
- **Watcher: gen 26 (pid 21055, #258) CHẾT THEO #78; gen 27 (pid 3282, #259) CHẾT THEO #79;
  gen 28 (pid 70430, spawn 05:52:31Z trên #260) CHẾT THEO #80; gen 29 (pid 2535, spawn 07:08:21Z
  trên #261) ĐANG CHẠY. ĐÍNH CHÍNH brief giao việc + (q)-273 ("watcher gen 27"): gen 27 ĐÃ TỒN TẠI
  trên #259 (T56-273 §3) — watcher đợt 274 là gen 28 (trên #260) rồi gen 29 (trên #261).**
  Khoảng không-watcher: (a) 05:07:41Z (#79 giết gen 27) → 05:52:31Z (gen 28) = 44m50s;
  (b) 07:06:48Z (#80 giết gen 28) → 07:08:21Z (gen 29) = 1m33s.
- **O8 cross-check: 3/3 PASS — WebKit att1 21/21 (07:04:24Z), WebKit att2 21/21 (07:05:28Z),
  Chromium 21/21; O8 DONE 07:06:30Z webkit1=0 webkit2=0 chromium=0; PHASE-GATE 8/8 VANG.
  SAU T8 verify (T8 DONE 07:01:32Z, cũng 3/3 21/21) — thứ tự đúng thiết kế lane.
  Bundle DA3R7cKv xác minh bằng rebuild từ source hiện tại: 1.861.794 B /
  md5 `2ae285d9c9916a07b478cbd5914fb3ab` — TRÙNG 272/273 (xem §5.1).**
- **STALE: 29 (4 lần đếm: 29 / 29 / 29 / 29 — lần 1–3 là 30 orphan trừ 1 lock T8 đang sống;
  lần 4 là 29 orphan, 0 running hold).** Prune-143: xóa 1 file (cooldown-t8-round231);
  queue 88 → 87.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (273: 73/2/0). fail-loud 29/0/0 (lần đầu 28/1 — FAIL là
  Xvfb :199 của T8-274 đang chạy song song, kiểm chứng bằng ps; chạy lại khi :199 trống 29/0/0);
  waiter-glob 21/0/0 (boot test=f4abdf9b); bootcheck-waiter 16/0/0 (W2/C2 PASS — kit đã
  re-baseline #260 ngay lúc copy, mẫu harness-stale 272/273 không tái phát); o8gate-glob 9/0.
- **Harness 5 pha: KHÔNG CHẠY LẠI** (T8 run 1 trên #260, ALL DONE 06:56:20Z: 5/5 exit=0 HOÀN CHỈNH
  — xem §5.2).
- **DECODE-274: số F chờ P3-274** (P3 đã nộp LIMITS; T10 đối chiếu). **T56 = 0 file trong cửa
  DECODE và trong W1** (mọi lần ghi của T56 đều trước marker 05:52:42Z hoặc sau GO 06:27:08Z +
  W1 xuống ~06:41Z; trong cửa chỉ spawn gen 28 trước marker — log watcher tự nuốt theo thiết kế).
- **F mới của T56 đợt này: 0 F.** (Lỗi assert prune-143 lần đầu do datetime() dạng comma không
  được sed đổi — script tự chặn, 0 file xóa sai; xem §6.)

## §2. POSTBOOT
### §2.1. Boot #259 — PASS FINAL (chết theo reboot #79 — FINAL-eligible)
- btime 1796958386 = 03:06:26Z; boot_id `efb47299-e6c6-48f7-a056-dc5761fff48d`; kernel 7.0.0-56-generic GIỮ.
- **Sống 7.275 s** (03:06:26Z → 05:07:41Z = 2h01m15s, chết theo reboot #79) → FINAL-eligible.
- Cờ `POSTBOOT_PASS-efb47299` viết 03:44Z: 1.941 B / md5 `560a351085c55c1761fab00129678d1e`
  (lúc #259 còn sống; gate CLEAR).
- REPLAY_DONE #259: 03:11:22Z (gen 27 log) — dpkg 1569 dòng, md5 9e8c383e, gst_sys 269, cache 182, lists 37.
- poll0 `t5-postboot-poll0-efb47299.log` 816 B / md5 `a75bf975f2f247d533ad9e76c543f28e`, exit 0,
  mtime 03:11:22Z; "KET LUAN: DU DIEU KIEN chay WebKit (boot 2026-12-11 03:06:26)".
- Selfcheck `round273-t56/smoke/selfcheck-postboot-273t56-bootefb47299.txt` 929 B /
  md5 `ea9128b6ae1a1bc129a2be6d72955fa6` (đo 03:43Z, gate CLEAR; 6/6 lib, GST 1624/269,
  libgst* 79, dpkg 1569, cache 182, lists 37, MemAvailable 885 MB, Balloon 4.547.100 kB;
  gst-plugin-scanner VANG, gst-inspect-1.0 CO).
- Ổn định: gen 27 polls md5 9e8c383e liên tục 03:10:52Z → 05:07:53Z (176 poll, mỗi 30 s,
  apt=[] dpkg=[]); 0 poll lệch md5; log 198 dòng, KHÔNG có dòng END — chết theo #79.
  **Dị thường đồng hồ: poll cuối 05:07:53Z (đồng hồ trước-reboot) SAU btime #260 (05:07:41Z) 12 s —
  lệch bước xuyên-boot, trong dung sai F-265-T56-1 (16–40 s); T01-274 §2.4 độc lập ghi nhận cùng
  giải thích (đồng hồ cũ chạy nhanh hơn boot mới); KHÔNG phải bằng chứng watcher sống sót qua reboot.**
- Corroboration độc lập: T01-274 survey #259 (btime/boot_id/kernel/replay/REPLAY_DONE/md5 cờ
  KHỚP từng số; T01 kiểm lại md5 cờ); T8-273 harness + O8 chạy trên #259 (4/5 exit=0;
  O8 3/3 21/21) dùng cờ này; T2-274 phán (m) #259 = 1 FINAL (triple tồn tại, run 273 terminal
  SUCCEEDED, boot đã chết).
- **Đính chính: T2-274 §1 ghi "#259 sống 7.235 s" là SAI — đúng 7.275 s
  (1796965661−1796958386 = 7.275 s = 2h01m15s); T01-274 §2.2 + T7-274 đều ghi 7.275 s.**
- Verdict file: `round274-t56/POSTBOOT_FINAL-efb47299-T56-274.txt` — 2.075 B /
  `d1314eb0be1a529d474b61a97ad27d23` / 06:43:34Z (gate CLEAR 06:43:34Z).

### §2.2. Boot #258 — kiểm lại: PASS FINAL giữ nguyên (chết theo #78)
- btime 1796956433 = 02:33:53Z; boot_id `2829eaa7-51b5-47e1-ab3e-5c26264d4920`; sống 1.953 s.
- Bằng chứng trên đĩa không đổi: cờ `POSTBOOT_PASS-2829eaa7` 1.572 B /
  md5 `dcaf5115879be1087205efd91bdf0157` / viết 03:03:42Z; poll0 816 B /
  md5 `05044f2274446ef3e47ba7c227c15a94` / 02:48:59Z exit 0; selfcheck 929 B /
  md5 `32afbb9197ff6e5871bcaa7be1160651`; verdict `POSTBOOT_FINAL-2829eaa7-T56-273.txt`
  1.564 B / `2778fbc5cd738c83920d9069ac5dff2b` / 03:43:36Z (T56-273 phán FINAL; T01-274 kiểm
  lại trên đĩa khớp). Không phán lại, không viết cờ hồi.

### §2.3. Boot #260 — PASS FINAL (chết theo reboot #80 giữa đợt — FINAL-eligible)
- btime 1796965661 = 05:07:41Z; boot_id `f4abdf9b-baed-40e1-aa40-66cfa48b0f25`; kernel GIỮ.
- **Sống 7.147 s** (05:07:41Z → 07:06:48Z = 1h59m07s, chết theo reboot #80) → FINAL-eligible.
- T56 xác minh trực tiếp 05:40Z: uptime -s 05:07:41Z; boot_id = f4abdf9b…; journalctl --list-boots
  chỉ idx 0 = f4abdf9b (first entry 05:07:59Z); `last reboot` 05:07 still running;
  /tmp birth 05:07:58.96Z = boot+17,9 s (WIPE #26). Khớp T01-274 survey §2.1 + T2-274 từng số.
- Replay xong: dpkg.log **1.569 dòng / md5 `49a295b3`** (md5 đầy đủ `49a295b335e5846c0df0b3cf37fb0c85`
  theo T01-274), entry đầu 05:08:31Z (boot+50 s), entry cuối 05:21:03Z (boot+13m22s, gọi cuối
  trigproc libc-bin 2.39-0ubuntu8.13); cache 182; lists 37 (không tăng sau apt-get update —
  giống #258/#259, khác #256/#257 lists 71); gst 269. KHÔNG repair.
- poll0 `t5-postboot-poll0-f4abdf9b.log` 816 B / md5 `f5de442e3ff6085258088730cf097286`, exit 0,
  mtime 05:52:32Z (boot+44m51s; chạy bởi gen 28, REPLAY_DONE 05:52:31Z).
  **poll0 chạy 10 s TRƯỚC khi marker DECODE-274 lên (05:52:42Z) — gate CLEAR tại thời điểm đó
  (gate-check spawn-gen28 PASS 2/2 05:52:24Z).**
- Selfcheck `smoke/selfcheck-postboot-274t56-bootf4abdf9b.txt` 929 B /
  md5 `e63de14636ae30eed82144c22e71f39a` (đo 06:41:39Z, gate CLEAR — sau GO 06:27:08Z + W1 xuống;
  6/6 lib, GST 1624/269, libgst* 79, dpkg 1569, cache 182, lists 37, MemAvailable 2445 MB,
  Balloon 4.167.896 kB; gst-plugin-scanner VANG, gst-inspect-1.0 CO; dmesg "Operation not permitted",
  journalctl "-- No entries --").
- **Cờ `POSTBOOT_PASS-f4abdf9b` VIẾT 06:42:30Z: 1.732 B / md5 `bc8257da5888a635b1a801a7a14d2804`**
  (lúc #260 còn sống; gate CLEAR 06:42:30Z). Cờ này MỞ ROUTE O8 cho #260 — T8-274 O8-GATE-PASS
  06:58:23Z dùng đúng cờ này; T56 O8-GATE poll=1 postboot=1 dùng đúng cờ này 07:03:15Z.
- Ổn định: gen 28 polls md5 49a295b3 liên tục 05:52:31Z → 07:06:53Z (59 poll ghi được, mỗi 30 s,
  apt=[] dpkg=[]; 90 dòng poll bị nuốt trong cửa DECODE/W1 — tóm tắt W1-SKIP-SUMMARY 6+61+8+8+7);
  0 poll lệch md5; log không có dòng END — chết theo #80.
  Dị thường đồng hồ: poll cuối 07:06:53Z (đồng hồ trước-reboot) SAU btime #261 (07:06:48Z) 5 s —
  lệch xuyên-boot, cùng mẫu gen 27 (12 s); KHÔNG phải watcher sống sót.
- Corroboration độc lập: T01-274 survey #260 (btime/boot_id/kernel/replay md5 49a295b3…/
  cache 182 KHỚP từng số); T8-274 harness ALL DONE 06:56:20Z (5/5 exit=0) + O8 DONE 07:01:32Z
  (3/3 21/21) trên #260 dùng cờ này; T56 O8 cross-check DONE 07:06:30Z (3/3 21/21);
  T2-274 phán (m) #260 = 0 QUAN SÁT (T2-275 phán FINAL trên toàn bộ đời #260).
- Verdict file: `round274-t56/POSTBOOT_FINAL-f4abdf9b-T56-274.txt` — 2.032 B /
  `830d7e54b94f9ec66a64b8e184361c66` / 07:08:42Z (gate CLEAR 07:08:42Z).

### §2.4. Boot #261 — ĐANG QUAN SÁT (gen 29; replay chưa xong lúc chốt)
- btime 1796972808 = 07:06:48Z; boot_id `eab773e5-46cd-43d5-8a33-d06d45dcf8a5`; kernel GIỮ.
- T56 xác minh trực tiếp 07:08Z: uptime -s 07:06:48Z; boot_id = eab773e5…; journalctl --list-boots
  chỉ idx 0 = eab773e5 (first entry 07:07:05Z); `last reboot` 07:07 still running;
  /tmp birth 07:07:04.83Z = boot+16,8 s (WIPE #27; /tmp trống).
- Replay lúc spawn gen 29 (07:08:21Z): dpkg 2 dòng (entry đầu 07:07:31Z = boot+43 s), apt=[821]
  đang chạy, cache 182, lists 3, gst_sys 0. Replay #261 chậm hơn #259/#260: apt-get update chạy
  ~07:07–07:19Z (fetch index qua mạng), dpkg bắt đầu tăng 07:19:52Z (73 dòng) → 208 (07:20:52Z)
  → 483 (07:26:53Z) → 627 (07:29:23Z), lists 19, cache 195, gst_sys 0 — **chưa đạt 1.569 dòng
  lúc T56 chốt (~07:30Z, trước FREEZE)**. Gen 29 tiếp tục poll tới END 08:35:51Z và sẽ tự latch
  REPLAY_DONE + chạy poll0 khi replay xong; **cờ POSTBOOT_PASS-eab773e5 + selfcheck #261 chưa
  viết** (route O8 cho #261 còn đóng tới khi T56-275 viết cờ — bàn giao §12).

## §3. WATCHER
- **Gen 26 (pid 21055, spawn 02:48:59Z trên #258, setsid nohup) — CHẾT THEO REBOOT #78
  (03:06:26Z), KHÔNG PHẢI F.** (Bàn giao (q)-273 yêu cầu ghi rõ gen 26 kết thúc ra sao — tóm lại
  từ T56-273 §3, bằng chứng trên đĩa không đổi.) START line `REPLAY-WATCH-273-START
  2026-12-11T02:48:59Z pid=21055 boot=2829eaa7 btime=2026-12-11 02:33:53Z end=2026-12-11T05:35:51Z
  interval=30s … init_lines=1569 init_md5=4aa6919f cache=182 lists=37 gst_sys=269`;
  REPLAY_DONE + poll0 exit=0 + OBSERVE-ONLY đều 02:48:59Z; polls md5 4aa6919f ổn định
  02:48:59Z → 03:05:02Z (log cuối); poll 03:05:32Z trở đi bị nuốt bởi cửa DECODE (marker lên
  03:05:07Z) rồi chết theo #78. Không có dòng END, W1-SKIP-SUMMARY chưa kịp ghi trước reboot.
  Cùng mẫu gen 23 chết theo #75, gen 24 chết theo #76.
- Khoảng không-watcher (a): 05:07:41Z (#79 giết gen 27) → 05:52:31Z (gen 28) = 44m50s
  (bao khoảng giữa đợt 273 đóng 05:00:50Z và đợt 274 mở 05:35:51Z + đầu #260).
- **Gen 27 (pid 3282, spawn ~03:08:51Z trên #259, setsid nohup) — CHẾT THEO REBOOT #79
  (05:07:41Z), KHÔNG PHẢI F.** Dòng START bị nuốt bởi cửa DECODE-273 (marker lên 03:07:45Z);
  REPLAY_DONE 03:11:22Z + poll0 exit=0 + OBSERVE-ONLY (ghi trong khe marker vắng);
  W1-SKIP-SUMMARY 03:41:00Z (58 dòng bị nuốt trong DECODE-273); polls md5 9e8c383e ổn định tới
  poll cuối 05:07:53Z (đồng hồ trước-reboot; dị thường 12 s, xem §2.1). Log
  `round273-t56/replay-watch-273.log` 24.589 B / 198 dòng / mtime 05:07:53Z; KHÔNG có dòng END.
  Bằng chứng chết theo reboot: (a) không dấu hiệu chết trước 05:07:41Z (poll đều 30 s tới cuối);
  (b) reboot #79 giết mọi process (/tmp WIPE #26 05:07:58Z; pid 3282 không còn lúc kiểm 05:52Z);
  (c) T01-274 §2.2/§2.4 độc lập ghi nhận gen 27 chết theo #79 + dị thường đồng hồ.
- **ĐÍNH CHÍNH brief giao việc T56-274 + (q)-273 ("watcher gen 27"):** gen 27 ĐÃ TỒN TẠI trên #259
  (T56-273 §3, log trên đĩa). Watcher đợt 274 là **gen 28** trên #260, rồi **gen 29** trên #261.
  T01-274 §2.1 cũng dự kiến đúng số này ("chưa có gen 28 lúc đo 05:43Z"). Không spawn thêm một
  "gen 27" thứ hai.
- **Gen 28 (pid 70430, spawn 05:52:31Z trên #260, setsid nohup) — CHẾT THEO REBOOT #80
  (07:06:48Z), KHÔNG PHẢI F.** START line `REPLAY-WATCH-274-START 2026-12-11T05:52:31Z pid=70430
  boot=f4abdf9b btime=2026-12-11 05:07:41Z end=2026-12-11T08:35:51Z interval=30s …
  init_lines=1569 init_md5=49a295b3 init_mtime=05:21:03Z cache=182 lists=37 gst_sys=269`;
  MONITOR + poll + REPLAY_DONE + poll0 exit=0 + OBSERVE-ONLY đều 05:52:31–32Z (10 s TRƯỚC marker
  DECODE-274 lên 05:52:42Z). Poll ghi được 05:56:03Z trong khe smoke-END (05:55:46Z) →
  driver-đặt-lại-marker (05:56:13Z) + W1-SKIP-SUMMARY "6 dòng" (cửa smoke) — khe marker vắng,
  KHÔNG phải GO giả bị kết luận sai (bài học (o)-270 đứng: watcher không kết luận GO, chỉ poll).
  Sau GO 06:27:08Z: poll 06:27:11Z + W1-SKIP-SUMMARY "61 dòng" (cửa driver). W1 T4 attempt1–3:
  W1-SKIP-SUMMARY 8 (06:32:42Z) + 8 (06:37:13Z) + 7 (06:41:14Z). Tổng bị nuốt 90 dòng, ghi được
  59 poll md5 49a295b3 ổn định; poll cuối 07:06:53Z (đồng hồ trước-reboot; dị thường 5 s, xem
  §2.3); KHÔNG có dòng END. Log `round274-t56/replay-watch-274.log` (gen 28 + gen 29 cùng ghi,
  cùng mẫu gen 26+27 chung log 273).
- Khoảng không-watcher (b): 07:06:48Z (#80 giết gen 28) → 07:08:21Z (gen 29) = 1m33s.
- **Gen 29 (pid 2535, spawn 07:08:21Z trên #261, setsid nohup) ĐANG CHẠY.** START line
  `REPLAY-WATCH-274-START 2026-12-11T07:08:21Z pid=2535 boot=eab773e5 btime=2026-12-11 07:06:48Z
  end=2026-12-11T08:35:51Z interval=30s … init_lines=2 init_md5=18071375 init_mtime=07:07:31Z
  cache=182 lists=3 gst_sys=0`; MONITOR "CHUA PASS — dpkg 2 dong"; polls mỗi 30 s, apt=[821]
  đang chạy (replay #261 chưa xong lúc chốt — xem §2.4).
- Kit watcher: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round274-t56/replay-watch-274.sh`
  (header viết lại hoàn toàn cho 274; body giữ logic 273; `bash -n` OK; MONITOR_ONLY=1;
  W1_PATHS đủ round274-t4/round274-p3 + lịch sử round273/270/268/265/264).

## §4. KIT round274-t56 (đã tạo, gate CLEAR từng bước; SỐNG SÓT reboot #80)
- Vị trí: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round274-t56/`.
  Copy từ round273-t56 + sed: `273t56→274t56`, `round273→round274`, `t56-273→t56-274`,
  `2829eaa7→f4abdf9b` (+ full boot_id #260), `1796956433→1796965661`,
  `05:35:51→08:35:51` (trước), `02:35:51→05:35:51`, `04:35:51→07:35:51`,
  `stale273→stale274`, `prune-142→prune-143`. Xóa artifact chạy của 273 (logs/evidence/cờ cũ/
  smoke outputs) khỏi bản copy — chỉ giữ scripts; header replay-watch viết lại hoàn toàn bằng
  python splice.
- **Sửa nhãn stale tồn đọng từ 272/273 (cosmetic, đã ghi nhận để sửa đợt này):** selfcheck header
  "T56-271 selfcheck" → "T56-274 selfcheck"; o8-driver "T56-271 O8" → "T56-274 O8";
  `TMP8=/tmp/t56-268-run` → `/tmp/t56-274-run` (o8-driver/run-chromium/run-webkit/phase-gate).
- **Re-baseline EXPECT_BOOT sang #260 ngay lúc copy** (`f4abdf9b-…` / 1796965661) trong
  o8-driver/run-webkit/run-webkit-5pha/run-chromium/replay-watch — bootcheck-waiter W2/C2 PASS
  không cần env override (khác 272/273: 14/2/0 harness stale → 274: 16/0/0).
- **Bẫy mới bắt được (xem §6): `datetime()` dạng comma** (`datetime(2026, 12, 11, 2, 35, 51)`)
  trong verify-prune-stale-274.py không được sed dạng colon (`02:35:51`) đổi — bounds giữ nguyên
  cửa 273 trong khi find-strings đã sang cửa 274; assert python-vs-find chặn trước khi xóa,
  0 file xóa sai. Bài học 273 ("kiểm MỌI dạng ngày-giờ") mở rộng: kiểm cả dạng comma của
  datetime(), không chỉ chuỗi colon/find.

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check — 3/3 PASS (SAU T8 verify, đúng thứ tự lane)
- Bundle: `apps/web/dist/assets/index-DA3R7cKv.js` **1.861.794 B / md5 `2ae285d9c9916a07b478cbd5914fb3ab`**
  (mtime dist/ 05:49:37Z — lane khác refresh dist/ trong lúc setup 274; nội dung không đổi)
  — TRÙNG bundle 272/273.
- **Xác minh source = DA3R7cKv bằng rebuild độc lập của T56 (~07:09Z, sau GO): `npx vite build
  --outDir /tmp/t56-274-verify-rebuild` từ source HIỆN TẠI → `index-DA3R7cKv.js` 1.861.794 B /
  md5 `2ae285d9…` — TRÙNG TỪNG SỐ.** Cơ sở: preview.tsx md5 `fc77a247` (kiểm trực tiếp 07:02Z),
  styles.css md5 `6252a9a3` — giữ nguyên từ 272. O8 driver chạy vite dev server (source), không
  chạy file dist trực tiếp (tiền lệ 272).
- Thứ tự: T8 O8 DONE 07:01:32Z (3/3 21/21; O8-GATE-PASS 06:58:23Z dùng cờ POSTBOOT_PASS-f4abdf9b
  của T56) → T56 cross-check start 07:03:15Z (gate-check PASS 2/2 07:03:15Z; "T4 khong giu lock,
  load5=1.83"). KHÔNG đua lock: T8 xong 07:01:32Z, T56 acquire 07:03:15Z, nhả 07:06:30Z (giữ 195 s).
- O8 driver (`o8-driver-274t56.sh`, re-baseline #260, không cần env override): vite lock
  `t56-round274` port 5560; TMP8 `/tmp/t56-274-run` (đã sửa nhãn); gate POSTBOOT chấp nhận cờ
  `POSTBOOT_PASS*` cho boot hiện tại HOẶC poll log chứa 'KET LUAN: DU DIEU KIEN'. Thứ tự:
  webkit att1 → probe S1 nếu FAIL → webkit att2 → chromium. Timeout 480 s mỗi lần.
- **Kết quả (HOÀN TẤT 07:06:30Z):** BOOT-CHECK-OK (#260, khớp kỳ vọng); O8-GATE poll=1 postboot=1
  (cờ POSTBOOT_PASS-f4abdf9b), gst_so=269, gst_deb=269, inspect=1624, dpkg=1569 → O8-GATE-PASS
  07:03:15Z; lock t56-round274 port 5560 acquire 07:03:15Z, nhả 07:06:30Z (hold 195 s).
  WebKit att1 exit=0 **21/21 pass** (07:04:24Z, JSON 10.259 B); att2 exit=0 **21/21 pass**
  (07:05:28Z, JSON 10.258 B) — bỏ qua probe S1 (att1 PASS). Chromium exit=0 **21/21 pass**
  (JSON 12.623 B). **Tổng: KẾT QUẢ CLICK-TEST O8: 21/21 pass, 0 fail, 0 note.
  O8 DONE 07:06:30Z webkit1=0 webkit2=0 chromium=0. PHASE-GATE 8/8 VANG (07:06:31Z).**
  Reboot #80 xảy ra 07:06:48Z — 18 s sau DONE, không ảnh hưởng số đo.
- Đối chiếu T8: T8 O8 DONE 07:01:32Z webkit1=0 webkit2=0 chromium=0, 21/21 cả ba run —
  **KHỚP T56 từng số** (cross-check xác nhận, không mâu thuẫn). T8 đề xuất chuỗi O8 15 → 16,
  84l10-clean 3 → 4, 86n2-clean 17 → 18 (parent quyết; T56 cross-check xác nhận số đo nền).
- Lưu ý CHUAN: driver đọc `smoke/run-webkit-summary.txt` của T8 (`webkit: 84l10=0 85m4=0
  86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`) — chuan thay thế (đòi 85m4=0) không bị chặn
  (85m4=0 cả hai engine); ghi đúng kết quả driver trả về, parent phán CHUAN/chuỗi.
### §5.2. Harness 5 pha — KHÔNG CHẠY LẠI (T8 đã chạy run 1 trên #260)
- T8 run 1, ALL DONE 06:56:20Z: **5/5 exit=0 HOÀN CHỈNH** — webkit 84l10=0 (E4 PASS),
  webkit 85m4=0, chromium 84l10=0 (E4 PASS), chromium 85m4=0, chromium 86n2=0 (P6 KHÔNG-KẸT);
  webkit 86n2 = -1 (skip theo thiết kế). Phase-gate T8: 17 kiểm / 0 hold / 0 mid-window.
  T56 không chạy lại (harness của T8 là phép đo duy nhất đợt này; tiền lệ 273).
  Claim :199: T8 claim trước (06:43:11Z); T56 không claim (không chạy harness).
### §5.3. Suites (fail-loud TRƯỚC harness — bài học F-262-T56-11; chạy sau GO vì DECODE/W1 chặn ghi)
- fail-loud lần đầu (~06:45Z): **28/1/0** — FAIL duy nhất "T2 Xvfb :199 vẫn chạy sau khi driver
  dừng". **NGUYÊN NHÂN: artifact chạy song song, không phải lỗi fail-loud/sản phẩm** — Xvfb :199
  (pid 96342, start 06:43:11Z) là con của `run-webkit-274t8-5pha.sh` (pid 96283) của T8-274 đang
  chạy harness (kiểm bằng ps 06:45:50Z); driver T2 của T56 đã exit=1 ở pre-check trước Xvfb
  (summary ghi FAIL-LOUD, không ALL DONE — các PASS T2 khác đều xanh). Check `pgrep -f 'Xvfb :199'`
  không phân biệt được Xvfb của T8 với Xvfb do driver T56 rò rỉ; ở 273 check PASS chỉ vì T8 chưa
  bắt đầu harness lúc T56 chạy fail-loud. **Chạy lại sau reboot #80 (:199 trống) 07:08:53Z:
  29/0/0** — xác nhận artifact, cơ chế fail-loud đúng.
- waiter-glob (boot test=f4abdf9b): **21/0/0** (khớp 273; 2 check cuối log: "W8b waiter
  GATE-NOT-MET voi poll CHUA DU", "W8c waiter GATE-NOT-MET voi poll PASS nhung prefix sai").
- bootcheck-waiter: **16/0/0** — W0/W1/W2/W3/C0/C1/C2 + G1–G6 + H1 + M1a/M1b đều PASS.
  W2/C2 ("đúng boot") PASS trực tiếp vì kit đã re-baseline EXPECT_BOOT sang #260 lúc copy —
  mẫu harness-stale 272/273 (14/2/0 + verify bằng env override) không tái phát; không cần
  env override đợt này.
- o8gate-glob: **9/0** (khớp 273; G1..G8, G3/G4 thay bằng G3'/G4' iso khi POSTBOOT thật tồn tại).
- **Tổng suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29 + waiter-glob 21 + bootcheck-waiter 16
  + o8gate-glob 9; lần đầu fail-loud 28/1 là artifact song song đã chứng minh + chạy lại sạch).
  Lưu ý: suites chạy 06:44–06:51Z sau GO + W1 xuống; fail-loud chạy lại 07:08:53Z sau #80.

## §6. STALE (4 lần đếm bằng script; lần 1 --stale-only, lần 2 full kèm prune-143, lần 3–4 --stale-only)
- Lần 1 (06:43:49Z, `--stale-only`, gate PASS): **ACQ 1.556 / REL 1.526 / ACQ-REL 30, orphans 30,
  unmatched REL 0, running holds 1 → STALE thật = 29.** Orphan mới nhất là lock vite
  t8-round274 port 5390 của T8 harness đang chạy (ACQ 06:43:14Z) → trừ lock đang sống, thật vẫn 29.
  So với 273 lần 4 (ACQ 1.545 / REL 1.516): ACQ +11, REL +10.
- **Prune-143 — LẦN ĐẦU LỖI, SỬA RỒI CHẠY LẠI:** lần chạy full đầu (06:44Z, gate PASS) assert
  `MISMATCH python vs find` — python tìm 0 candidate, find tìm 1 (cooldown-t8-round231) — vì
  bounds datetime() dạng comma trong script vẫn là cửa 273 (OPEN 02:35:51Z/CLOSE 05:35:51Z/
  LO-HI 04/12 02:35:51–05:35:51Z; sed dạng colon không đổi dạng comma) trong khi find-strings đã
  sang cửa 274 ([04/12 05:35:51Z, 04/12 08:35:51Z]). Assert chặn TRƯỚC khi xóa → **0 file bị xóa
  sai**. Đã sửa 4 dòng datetime() sang cửa 274 (OPEN 11/12 05:35:51Z, CLOSE 11/12 08:35:51Z,
  LO 04/12 05:35:51Z, HI 04/12 08:35:51Z) rồi chạy lại 06:44:38Z (gate PASS 2/2):
  **bounds OK (open-168h = 2026-12-04T05:35:51Z, close-168h = 2026-12-04T08:35:51Z);
  queue 88 → 87; candidates 1 (cooldown-t8-round231, 2026-12-04T07:10:31Z);
  overdue (>168h) 36; DELETED 1 file (cooldown-t8-round231).** "Prune 143" là số thứ tự lần
  prune, KHÔNG phải số file xóa. Bằng chứng: `prune-candidates.txt` / `prune-deleted.txt` /
  `prune-time.txt`.
- Lần 2 (06:44:38Z, full run kèm prune-143): **ACQ 1.556 / REL 1.526 / orphans 30, running holds 1
  → STALE thật = 29** (khớp lần 1; `stale274-check.txt` 1.680 B; orphan cũ nhất s3-round116
  14/11 21:40:51Z port 5590 — y hệt 273; orphan thật mới nhất trừ lock sống: t8-round268
  09/12 19:25:22Z port 5490 — y hệt 273).
- Lần 3 (06:52:01Z, `--stale-only`, sau suites): **ACQ 1.559 / REL 1.529 / orphans 30,
  running holds 1 → STALE thật = 29** (lock sống t8-round274 port 5490 ACQ 06:49:57Z).
- Lần 4 (07:07:51Z, `--stale-only`, sau O8 + reboot #80): **ACQ 1.562 / REL 1.533 / ACQ-REL 29,
  orphans 29, unmatched REL 0, running holds 0 → STALE thật = 29.** Newest ACQ t56-round274
  port 5560 07:03:15Z, newest REL t56-round274 hold 195 s 07:06:30Z (O8 cross-check của T56);
  orphan mới nhất t8-round268 09/12 19:25:22Z port 5490. **STALE GIỮ 29 qua 274.**

## §7. DECODE-274 (đối chiếu P3-274 — P3 đã nộp LIMITS +.done; số F do P3/T10 quyết)
- Marker DECODE-MEASURING đặt **05:52:42.52Z** (cả 2 đường goals hidden_files + repo-1, cùng giây;
  smoke P3). Smoke: app ready 05:52:55Z (bundle DA3R7cKv), DECODE-END rebuild #3/#4/#5,
  **exit=0 05:55:46Z** trên #260.
- Driver-274 bắt đầu **05:56:13Z** trên #260; log: "driver-274 bat dau, boot
  f4abdf9b-baed-40e1-aa40-66cfa48b0f25, load 3.62 6.56 5.50 4/507 72515"; "MARKER
  DECODE-MEASURING DAT (driver-274 bat dau, go khi TOAN BO driver xong)". Marker đặt lại 05:56:13Z.
- **GO 06:27:08Z** (driver-274.log: "MARKER DECODE-MEASURING GO (driver-274 ket thuc binh thuong)"
  + dòng trap cùng giây). Driver: **5/5 OK att1**, single driver, không reboot giữa DECODE
  (khác 273: #78 giữa smoke). long OK 06:01:16Z, a OK 06:10:52Z, b OK 06:15:42Z,
  c OK 06:21:18Z, d OK 06:27:08Z. Marker xóa (GO cùng giây cả hai đường, như 270–273).
- **Khe marker vắng smoke→driver (05:55:46Z → 05:56:13Z, ~27 s):** gen 28 ghi poll 05:56:03Z +
  W1-SKIP-SUMMARY "6 dòng" trong khe này (gate CLEAR tại thời điểm đó theo log() của watcher).
  Không phải GO giả bị kết luận sai: driver đặt lại marker 05:56:13Z, GO thật 06:27:08Z;
  bài học (o)-270 đứng (cùng mẫu khe 03:10:47Z → 03:11:26Z ở 273).
- Marker leftover đã biết (KHÔNG phải marker sống, parent xác minh từ 271):
  `round269-t4/ckpt-test-269/kit/DECODE-MEASURING`, 0 B, mtime 03:32:54Z 10/12 — không nằm
  trong đường kiểm gate.
- **T56 = 0 file trong cửa DECODE:** mọi lần ghi của T56 đều trước marker 05:52:42Z (kit copy/sed
  05:46–05:52Z, spawn gen 28 05:52:31Z, poll0 05:52:32Z) hoặc sau GO 06:27:08Z + W1 xuống
  ~06:41Z (selfcheck/cờ/verdict/STALE/prune/suites/O8). Trong cửa chỉ có log watcher tự nuốt
  (90 dòng bị nuốt, §3) + poll khe-marker-vắng 05:56:03Z (gate CLEAR lúc đó). **F-272-T56-1
  không tái phát.**
- Gate-check của T56 trong đợt: spawn-gen28 PASS 05:52:24Z; selfcheck thử 05:53:27Z FAIL đúng
  (DECODE đang lên — không ghi); postGO thử 06:31:12Z FAIL đúng (W1 đang lên — không ghi);
  mọi lần ghi sau đều có gate-check PASS 2/2 ngay trước.

## §8. W1 SAU GO (T4 attempt1–3 — chặn mọi ghi của T56 tới ~06:41Z)
- W1 lên 06:28:40.09Z (3 đường cùng giây: repo-1/W1-ACTIVE, goals hidden_files/W1-ACTIVE,
  round274-t4/W1-ACTIVE) — ngay sau DECODE GO 06:27:08Z. T56 thử selfcheck 06:31:12Z bị
  GATE-FAIL đúng (không ghi gì).
- T4 attempt1–3 chạy tới ~06:41Z (poll-t4.log: CHECK-FILES attempt3, preview.tsx md5=fc77a247
  == tree-md5.txt; REL t4 hold 234 s 06:41:08Z). W1 xuống hẳn trước 06:41:27Z; T56 chạy
  selfcheck (06:41:39Z) + viết cờ #260 (06:42:30Z) + verdict #259 (06:43:34Z) + STALE/prune/
  suites trong cửa sạch. Yên #138 + W1 FINAL thuộc T4-274 (chưa nộp LIMITS lúc T56 chốt;
  T10 đối chiếu).

## §9. REBOOT / /tmp (chỉ BÁO CÁO SỰ KIỆN — parent quyết THẬT/KHÔNG ở §14.2)
- **Reboot #79: #259 → #260, 05:07:41Z** (btime #260 = 1796965661; boot_id
  f4abdf9b-baed-40e1-aa40-66cfa48b0f25; kernel 7.0.0-56-generic GIỮ). T56 xác minh trực tiếp
  05:40Z: uptime -s 05:07:41Z; boot_id = f4abdf9b…; journalctl --list-boots chỉ idx 0 = f4abdf9b
  (first entry 05:07:59Z); `last reboot` 05:07 still running; wtmp begins 05:07:59Z.
  #79 xảy ra SAU khi T10-273 đóng (05:00:50Z), ~28m10s TRƯỚC khi đợt 274 mở (05:35:51Z) —
  ngoài cửa đo của các lane 273 (parent (p)(21)-273), không đổi số đo/verdict 273.
  T56 không phán reboot THẬT/KHÔNG.
- **#259 sống 7.275 s** (03:06:26Z → 05:07:41Z = 2h01m15s). #258 sống 1.953 s; #257 sống 12.448 s.
- **/tmp WIPE #26** (birth /tmp 05:07:58.96Z = boot+17,9 s). /tmp lúc mở đợt còn 1 item
  (`rr273-count-draft.py` leftover 273 — theo P3-274; T56 kiểm lúc 05:40Z thấy đúng file này).
  Nháp LIMITS không mất gì (T56 viết trực tiếp sang docs/).
- **Reboot #80: #260 → #261, 07:06:48Z** (btime #261 = 1796972808; boot_id
  eab773e5-46cd-43d5-8a33-d06d45dcf8a5; kernel GIỮ). T56 phát hiện qua gate-check stale-4
  07:07:51Z (boot_id đã đổi) và xác minh trực tiếp 07:08Z: uptime -s 07:06:48Z;
  boot_id = eab773e5…; journalctl chỉ idx 0 = eab773e5 (first entry 07:07:05Z);
  `last reboot` 07:07 still running; wtmp begins 07:07:04Z.
- #80 xảy ra SAU khi mọi đo của T8/T56 xong (T8 harness ALL DONE 06:56:20Z, T8 O8 DONE
  07:01:32Z, T56 O8 cross-check DONE 07:06:30Z — reboot 18 s sau) — không đổi số đo O8/harness.
  Giết: watcher gen 28 (log cuối 07:06:53Z đồng hồ trước-reboot), Xvfb :199 của T8 (đã xong),
  mọi process lane còn chạy lúc đó (P1/P2/P4/T4 chưa nộp LIMITS lúc #80 — ảnh hưởng thuộc các
  lane đó/T10/parent). T56 không phán reboot THẬT/KHÔNG.
- **#260 sống 7.147 s** (05:07:41Z → 07:06:48Z = 1h59m07s).
- **/tmp WIPE #27** (birth /tmp 07:07:04.83Z = boot+16,8 s; /tmp trống lúc kiểm 07:08Z).
  Hậu quả với T56: /tmp/t56-274-run (TMP8) + rebuild-verify output mất theo wipe nếu tạo trước
  #80 — rebuild-verify của T56 chạy ~07:09Z SAU #80 nên còn nguyên lúc chốt; kết quả đã ghi
  trong LIMITS này (§5.1).

## §10. ĐỐI CHIẾU CHÉO CÁC LANE (đã đọc, KHÔNG xung đột với T56 trừ đính chính ghi rõ)
### §10.1. Đã nộp LIMITS +.done lúc T56 chốt: T01/T1/T2/T5/T7/T9/P3/T8
- **T01-274** (LIMITS +.done): GAP §200 append verbatim 17/17 (GAP 2.605.974 B /
  md5 `592662b7…` / 3.742 dòng); survey #260 05:41–05:43Z KHỚP T56 từng số (btime/boot_id/kernel;
  replay dpkg 1569 / md5 `49a295b3…`, entry đầu 05:08:31Z, cuối 05:21:03Z; cache 182);
  "cờ POSTBOOT #260 CHƯA CÓ (T56-274 phán); watcher CHƯA CÓ trên #260 (gen 27 chết theo #79;
  chưa có gen 28 lúc đo 05:43Z)" — đúng tại thời điểm đo (gen 28 spawn 05:52:31Z);
  survey #259/#258 hồ sơ KHỚP T56 (kể cả md5 cờ kiểm lại); §2.4 dị thường poll cuối gen 27 —
  cùng giải thích lệch đồng hồ với T56 §2.1.
- **T1-274** (LIMITS +.done): backfill lane ĐÃ ĐÓNG, không đọc mới; sub-60 W274 TẠM 46/567
  (94cbe5fa cf 5 bị prune; W273 FINAL neo 47/572 theo (h)-273, caveat F-274-T1-1 về thời điểm
  prune); spawn đợt 274 = 14 spawn, sid 3047–3060.
- **T2-274** (LIMITS +.done, nộp ~05:46Z TRƯỚC FREEZE): (m) #259 = 1 FINAL (triple eids
  14862/14863/14864, legs 47,512/47,599/47,641 s, run 273 terminal SUCCEEDED — KHỚP parent
  (d)-273 từng số); (m) #260 = 0 QUAN SÁT chưa FINAL; n đề xuất 139/169 → 140/170 (số trước đợt
  ghi đúng 139/169, không lặp lại lỗi (p)(1)-273); ENOSPC #258 = 1/3 UNDETERMINED xác nhận,
  #259 = NO DATA (0/3) FINAL; OUTAGE cửa 273 KHÔNG outage (gap max 1.800,007 s < 1.900 s),
  tổng GIỮ 32. **Đính chính: T2 §1 ghi "#259 sống 7.235 s" là SAI — đúng 7.275 s (xem §2.1).**
- **T5-274** (LIMITS +.done): pin #256 KĐDK FINAL + pin #258 KHÔNG GHIM FINAL + Replay #257
  FULL FINAL (chuỗi FULL 17→18 nếu parent chấp nhận) + E-247 GIỮ 24 + RAM-min 273 ĐẦY ĐỦ
  306.600/292.208 + B2 #83 = 233 + live #91 KHÔNG ĐẠT 10.090 + birefnet 273 0 WOULD-FIRE.
- **T7-274** (LIMITS +.done): CA #112 = run 274 CHƯA PHÁN (đang chạy); CA #111 kiểm lại KHỚP
  parent cf 17 s; tripwire backfill (a) = 0; sub-60 W274 TẠM 46/567 (khớp T1); #259 sống
  7.275 s (khớp T56/T01, khác T2).
- **T9-274** (LIMITS +.done): pin #258 KHÔNG GHIM (khớp T5 tuyệt đối); pin #259 HỒ SƠ đề xuất
  KHÔNG GHIM (biên mỏng nhất từng phán); RAM-min 273/B2 #83/live #91 khớp T5 tuyệt đối;
  ENOSPC #259 NO DATA khớp T2 tuyệt đối; ENOSPC #260 = 0 (3/3) ĐÃ ĐÓNG (driver-260 done
  06:41:31Z); daemon lan 273b chết theo #79, lan 274 chạy trên #260 (trước #80); sampler v2
  ON 7 → 8.
- **P3-274** (LIMITS +.done): lane DECODE/N11b/(A)/drift; kit copy + pool pre-check khớp 273;
  DECODE-274 theo §7 của T56 (marker 05:52:42Z, GO 06:27:08Z, 5/5 OK att1) — số F do P3/T10.
- **T8-274** (LIMITS +.done): harness 5/5 exit=0 HOÀN CHỈNH trên #260 (ALL DONE 06:56:20Z);
  O8 3/3 21/21 (DONE 07:01:32Z, gate qua cờ POSTBOOT_PASS-f4abdf9b của T56); F-268-T8-3 HẾT
  (đứt chuỗi 5 đợt); đề xuất chuỗi O8 15→16, 84l10-clean 3→4, 86n2-clean 17→18; reboot #80
  07:06:48Z sau khi đo xong (giữa lúc T8 viết LIMITS) — khớp T56 §9 từng số; T8 0 F trong
  DECODE-274. **Lưu ý (q)-273 giao "T8-274: harness/O8 trên #259" — #259 đã chết 05:07:41Z
  trước khi đợt mở; T8 chạy trên #260 (boot sống), đúng thực tế; ghi nhận như trượt chữ của (q).**
### §10.2. Chưa nộp lúc T56 chốt (T10 đối chiếu khi các lane nộp)
- P1-274, P2-274, P4-274, T4-274: LIMITS chưa có trên đĩa lúc T56 chốt (kit đã có; P1 bench-274-p,
  P2 kfvol, T4 LIMITS-DRAFT trong kit). Yên #138/W1 FINAL (T4), tone/đồng hồ (P2), arm P (P1),
  N2a/PAIRS (P4) là các phán còn thiếu cho §14.2-274. Reboot #80 (07:06:48Z) có thể đã giết
  việc đang chạy của các lane này — T10/parent đối chiếu.
### §10.3. Quan sát ngoài lane (ghi 1 dòng, không điều tra thêm)
- (a) `git status` trong repo-1 báo "not a git repository" (tiền lệ 272/273); không có `.git`.
- (b) Bẫy datetime() dạng comma trong script copy (xem §4/§6) — mở rộng bài học prune-142.
- (c) Dị thường đồng hồ xuyên-boot lặp lại ở cả #79 (12 s) và #80 (5 s): poll cuối của watcher
  ghi sau btime boot mới; giải thích lệch bước đồng hồ (F-265-T56-1), T01-274 §2.4 đồng thuận.
- (d) fail-loud T2 check `pgrep -f 'Xvfb :199'` cho dương tính giả khi T8 harness chạy song song
  (xem §5.3) — giới hạn thiết kế test, đã chứng minh bằng ps + chạy lại sạch 29/0/0.

## §11. EVIDENCE (md5/size/mtime trên đĩa — kiểm lúc chốt)
- `round273-t56/replay-watch-273.log` (gen 26+27) — 24.589 B / 198 dòng / mtime 05:07:53Z
  (gen 26 START 02:48:59Z pid 21055; gen 27 REPLAY_DONE 03:11:22Z; poll cuối 05:07:53Z; 0 dòng END).
- `round273-t56/POSTBOOT_PASS-efb47299` — 1.941 B / `560a351085c55c1761fab00129678d1e` / 03:44Z.
- `round273-t56/t5-postboot-poll0-efb47299.log` — 816 B / `a75bf975f2f247d533ad9e76c543f28e` / 03:11:22Z.
- `round274-t56/POSTBOOT_FINAL-efb47299-T56-274.txt` — 2.075 B /
  `d1314eb0be1a529d474b61a97ad27d23` / 06:43:34Z.
- `round273-t56/POSTBOOT_PASS-2829eaa7` — 1.572 B / `dcaf5115879be1087205efd91bdf0157` / 03:03:42Z;
  `round273-t56/POSTBOOT_FINAL-2829eaa7-T56-273.txt` — 1.564 B /
  `2778fbc5cd738c83920d9069ac5dff2b` / 03:43:36Z.
- `round274-t56/replay-watch-274.log` (gen 28+29) — gen 28 START 05:52:31Z pid 70430,
  REPLAY_DONE 05:52:31Z, poll cuối 07:06:53Z, 0 dòng END; gen 29 START 07:08:21Z pid 2535
  [size/md5 lúc parent đọc sẽ khác — log đang ghi tiếp].
- `round274-t56/t5-postboot-poll0-f4abdf9b.log` — 816 B / `f5de442e3ff6085258088730cf097286` / 05:52:32Z.
- `round274-t56/smoke/selfcheck-postboot-274t56-bootf4abdf9b.txt` — 929 B /
  `e63de14636ae30eed82144c22e71f39a` / 06:41:39Z.
- `round274-t56/POSTBOOT_PASS-f4abdf9b` — 1.732 B / `bc8257da5888a635b1a801a7a14d2804` / 06:42:30Z.
- `round274-t56/POSTBOOT_FINAL-f4abdf9b-T56-274.txt` — 2.032 B /
  `830d7e54b94f9ec66a64b8e184361c66` / 07:08:42Z.
- O8: `o8-274t56.log` — 21.131 B / `12037b6956f527045dde592172e6b10b` (07:06:31Z);
  `phase-gate-274t56.log` — 1.581 B / `c832697293f449c484b067ced709d975`;
  `o8-webkit/o8w-clicktest-report-attempt1.json` — 10.259 B / `24fac784ed168f56d3e831a900884519`;
  `o8-webkit/o8w-clicktest-report-attempt2.json` — 10.258 B / `35fc4246c588514300ab79d8b6aa8df5`;
  `o8-chromium/o8-clicktest-report-chromium.json` — 12.623 B / `27563ac2df4b4d3a7131062bf1041ad0`.
  Vite lock: t56-round274 ACQUIRED 07:03:15Z port 5560, RELEASED 07:06:30Z hold 195 s.
- T8 O8 (đối chiếu): `round274-t8/o8-274t8.log` O8 DONE 07:01:32Z webkit1=0 webkit2=0 chromium=0;
  O8-GATE-PASS 06:58:23Z dùng cờ POSTBOOT_PASS-f4abdf9b của T56.
- STALE: `stale274-check.txt` — 1.680 B (06:44:38Z); `prune-candidates.txt` (233 B) /
  `prune-deleted.txt` (32 B) / `prune-time.txt` (34 B) (06:44:38Z).
- Suites: fail-loud 29/0/0 (chạy lại 07:08:53Z; lần đầu 28/1 artifact Xvfb :199 của T8);
  waiter-glob 21/0/0 (boot test=f4abdf9b); bootcheck-waiter 16/0/0; o8gate-glob 9/0.
  Log: `smoke/test-fail-loud-274t56.log` (lần đầu) + `smoke/test-fail-loud-274t56-rerun.log`,
  `smoke/test-waiter-glob-274t56.log`, `smoke/test-bootcheck-waiter-274t56.log`,
  `smoke/test-o8gate-glob-274t56.log`.
- Bundle DA3R7cKv: dist `index-DA3R7cKv.js` 1.861.794 B / `2ae285d9c9916a07b478cbd5914fb3ab`;
  rebuild verify của T56 → /tmp/t56-274-verify-rebuild/assets/index-DA3R7cKv.js — cùng md5/size
  (/tmp — có thể mất theo reboot sau; kết quả đã ghi trong LIMITS này).

## §12. SỐ NỘP
- Nộp ~07:30Z (giờ UTC; 14:30 +07 11/12/2026) — TRƯỚC FREEZE ~07:35:51Z, TRƯỚC hạn cứng
  08:35:51Z. Không nộp muộn: DECODE (05:52–06:27Z) + W1 (06:28–06:41Z) + harness/O8 T8
  (06:43–07:01Z) + O8 cross-check (07:03–07:06Z) đều trong giờ; reboot #80 (07:06:48Z) chỉ
  cắt POSTBOOT #261 (replay chưa xong), không cắt số đo nào.
- POSTBOOT: #259 FINAL, #258 FINAL (kiểm lại), #260 FINAL (3 verdict files: #259 + #260 mới,
  #258 của 273); #261 đang quan sát (gen 29 chạy tới END 08:35:51Z; cờ/selfcheck #261 bàn giao
  T56-275 — route O8 cho #261 còn đóng tới khi cờ được viết).
- Watcher: gen 26 (chết #78), gen 27 (chết #79), gen 28 (chết #80), gen 29 đang chạy trên #261.
  Đính chính số gen của brief/(q)-273 (xem §3).
- O8: 3/3 PASS 21/21 (webkit att1/att2 + chromium) — cross-check SAU T8, KHỚP T8 từng số.
- STALE: 29 (4 lần đếm). Prune-143: xóa 1 file (cooldown-t8-round231); queue 88 → 87.
- Suites: 75 PASS / 0 FAIL / 0 SKIP.
- Harness 5 pha: không chạy lại (T8 run 1: 5/5 HOÀN CHỈNH).
- DECODE: số F chờ P3-274/T10; T56 = 0 file trong cửa DECODE/W1; F-272-T56-1 không tái phát.
- F mới của T56: 0 F.
- 3 cờ: (1) `docs/PHASE9_ROUND274_T56_LIMITS.md`; (2) `.done` 0 byte cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round274-t56.txt`.
*Kiểm cờ sau khi nộp (07:30Z, trước FREEZE): LIMITS 40142 B / md5 56c59022bca8bfce6a7bb510a1acfd25 / mtime 2026-12-11T07:30:02Z (size/mtime: toàn file; md5: của nội dung trên dòng footer này — kiểm bằng: head -n -1 file | md5sum).*
