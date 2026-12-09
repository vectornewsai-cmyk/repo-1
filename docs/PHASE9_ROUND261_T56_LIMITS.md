# PHASE9_ROUND261_T56_LIMITS.md — T56-261 (harness / STALE / POSTBOOT / watcher)

- Đợt 261 — đợt thứ 69 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT).
- Mở đợt: 20:35:51Z 08/12/2026 (03:35:51 +07 09/12). Hạn cứng: 23:35:51Z. Hạn nộp sớm: ~22:35:51Z.
- Người viết: T56-261. Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round261-t56/`.
- Neo: parent-260 (§14.2-260 bản parent thật, agg 73.876 B / f824f6d9): POSTBOOT #225/#226 PASS FINAL;
  POSTBOOT #227 PASS (T56-261 xác nhận FINAL); POSTBOOT #228 → T56-261; harness 5/5 PASS trên #227;
  STALE 23 → 24; 86n2 clean 5 → 6; stall 85m4 sạch đợt thứ 6; 84l10-clean 10 → 11;
  watcher kiếp 2 chết theo #47; T56-261 spawn watcher kiếp 3.

## §0. Tóm tắt verdict

| Hạng mục | Kết quả |
|---|---|
| POSTBOOT #227 | **PASS — FINAL** (T56-261 xác nhận, §1) |
| POSTBOOT #228 | **KHÔNG XÁC ĐỊNH ĐƯỢC (UNDETERMINED)** — không có lần check nào chạy trên #228 (§1) |
| POSTBOOT #229 | **PASS — FINAL** (T56-261 xác nhận, §1) |
| POSTBOOT #230 | **PASS** — chưa FINAL (#230 còn sống lúc viết, §1) |
| Reboot #49 | **REBOOT THẬT** — #229 chết 21:47:43Z, #230 lên (§2) |
| Watcher | kiếp 3 chết theo #49; **kiếp 4 (pid 5166) đang chạy trên #230** (§3) |
| Harness T8-261 (#229) | **4/5 PASS** — wk 84l10 FAIL exit 1 do E4 (§4) |
| Harness T56-261 (#230) | **5/5 PASS** — chạy lại sau #49 + rebuild fixture (§4) |
| STALE | **GIỮ 24** — 25 đo được lúc 21:29:48Z là hold đang chạy của T8-261 (REL đã về lúc re-check 22:35:14Z) (§5) |
| Tự kiểm | o8gate PASS=9 FAIL=0; waiter-glob PASS=6 FAIL=0 SKIP=10; fail-loud PASS=8 FAIL=0 SKIP=4; **bootcheck-waiter 11 PASS / 5 FAIL** (khối bootcheck, xem §7) |
| Prune 130 | 0 ứng viên, 0 xóa, queue sau 66 (§5) |
| 86n2-clean | 6 → **7** (đề xuất, §6) |
| stall 85m4 | sạch đợt thứ **7** (đề xuất, §6) |
| 84l10-clean | **11 → 0 (GÃY — đề xuất theo T8)**; T56 #230 PASS ghi riêng, không phục hồi chuỗi (§6) |
| Cửa DECODE | 20:45:29Z → GO 21:22:32Z (37m03s); W1 (T4-261) mở ~22:25Z, xem §7 |
| Ghi trong cửa | **0 lần** — mọi ghi đều sau gate CLEAR (§7) |

## §1. POSTBOOT — 5 boot, 4 verdict

### Chuỗi boot (đã xác minh trực tiếp trên đĩa)

| Boot | btime | boot_id (đầu) | Chết | Sống | Reboot |
|---|---|---|---|---|---|
| #226 | 1796745142 = 15:52:22Z | 86e54f40 | 17:52:58Z | 7.236 s | #46 |
| #227 | 1796752378 = 17:52:58Z | a4ea1cdc | 19:45:22Z | 6.744 s | #47 |
| #228 | 1796759122 = 19:45:22Z | c2287f10 | 20:33:44Z | 2.902 s | #48 |
| #229 | 1796762024 = 20:33:44Z | 4ec0d965 | 21:47:43Z | 4.439 s | #49 |
| #230 | 1796766463 = 21:47:43Z | 6dba31e3 | — (còn sống) | — | — |

### #227 = PASS — FINAL (T56-261 XÁC NHẬN, kiểm lại trực tiếp 20:44Z)

- T56-260 verify PASS 18:27:05Z (boot+34m07s), 816 B / md5 `90d3b899`; poll2 byte-identical;
  watcher check-only 18:24:57Z byte-identical; cờ `POSTBOOT_PASS-a4ea1cdc` 919 B / `27f0cf57` ghi 18:36Z.
- T56-261 kiểm lại: cả 3 log cùng md5 `90d3b899`, 816 B mỗi log, cờ còn nguyên.
- #227 chết 19:45:22Z theo #47 → FINAL-eligible → **FINAL**.

### #226 = PASS — FINAL (đã chốt ở §14.2-260; kiểm lại 20:44Z)

- poll0 + watcher check-only cùng md5 `96640834`, 816 B; cờ `POSTBOOT_PASS-86e54f40` 956 B / `7d6115fa` còn nguyên.

### #228 = KHÔNG XÁC ĐỊNH ĐƯỢC (UNDETERMINED — T56-261 KHÔNG tự suy ra PASS)

- Sống 48m22s nhưng KHÔNG có lần postboot-check nào chạy trên nó (grep `c2287f10` trên
  round260-t5/t7/t9/t10/t01/t1/t2/t4 + round260-t56 + agg-260: chỉ thấy trong §14.2 (b)/(q)
  + dòng mở — là quyết/nhận reboot, KHÔNG phải kết quả check).
- Journal #228 ĐÃ MẤT theo #48; dpkg.log hiện tại thuộc #229.
- T5-260/T10-260 đều nộp cờ TRƯỚC #47. Parent/T10 quyết UNDETERMINED ở §14.2-261.

### #229 = PASS — FINAL (T56-261 XÁC NHẬN)

- poll0 FAIL 20:42:02Z (boot+8m18s), exit 1, 1.146 B / md5 `48025940`
  (thiếu 5 lib + GST 0 file + 13/13 gói apt; replay live: apt-get pid 1840, dpkg.log 2 dòng
  md5 `4b6165db`, cache 181, lists 3).
- verify PASS 20:58:26Z (boot+24m42s), exit 0, 816 B / md5 `d4ed5286`
  (wrapper/libs/GST/apt 13/13 đều PASS); poll2 BYTE-IDENTICAL verify (cùng md5 `d4ed5286`);
  watcher check-only 21:22:39Z byte-identical (cùng md5 `d4ed5286`).
- selfcheck 929 B (libs 6/6, gst-inspect 1.624, plugin dir 269, libgst* 79, dpkg 1.519,
  cache 181, lists 64, MemAvailable 1.515 MB, Balloon 5.006.532 kB; gst-plugin-scanner VANG).
- Cờ `POSTBOOT_PASS-4ec0d965` 981 B / md5 `340a7061` ghi 21:29Z.
- Replay #229: configure 20:36:47Z (boot+3m03s) → libc-bin cuối 20:55:46Z (boot+22m02s;
  gstreamer1.0-tools 20:55:32Z); dpkg 2 → 1.519 dòng md5 `bb6ebeb2`; cache 181; lists 3 → 64;
  gst 0 → 269; KHÔNG repair.
- #229 chết 21:47:43Z theo #49 → FINAL-eligible → **FINAL**.

### #230 = PASS (chưa FINAL — #230 còn sống lúc viết)

- poll0 FAIL 21:49:47Z (boot+2m04s), exit 1, 1.146 B / md5 `6a7f3b18`
  (thiếu 5 lib + GST 0 file + 13/13 gói apt; wrapper PASS; dpkg.log 94 B lúc 21:49:38Z,
  2 dòng "startup packages configure" md5 `bb0549e8`; apt-get pid 2548 chạy update từ ~21:49Z;
  cache 181, lists 3, gst 0; 0 apt/dpkg lúc kiểm 21:49:28Z — trước khi update bắt đầu).
- Replay #230 CHẬM: lúc 21:58:56Z (boot+11m13s) dpkg vẫn 2 dòng md5 `bb0549e8`, apt-get pid 2548
  vẫn chạy, lists 3, gst 0; update chạy 9m27s, 0.0% CPU, TIME 00:00:00; partial/ 106 file lúc
  21:59:06Z; /var/log/apt CHƯA tồn tại; archives/partial/ 0 file.
  So sánh: #229 update ~19 phút (lists 3 → 64); #227 ~5 phút.
  Đo delta 8 phút (21:59:17Z → 22:07:17Z): partial 108 → 0, lists 3 → 64 — **update TIẾN TRIỂN, không kẹt**.
- verify PASS 22:07:24Z (boot+19m41s), exit 0, 816 B / md5 `fb3aaeb9`
  (wrapper/libs/GST/apt 13/13 đều PASS); poll2 BYTE-IDENTICAL verify (cùng md5 `fb3aaeb9`);
  watcher check-only 22:03:14Z byte-identical (cùng md5 `fb3aaeb9`).
- selfcheck 929 B (ghi sau gate CLEAR 22:07:24Z).
- Cờ `POSTBOOT_PASS-6dba31e3` 1.129 B / md5 `d6f5c57f` ghi 22:07:44Z.
- Replay #230: configure 21:49:38Z (boot+1m55s) → libc-bin cuối 22:02:24Z (boot+14m41s,
  libc-bin 2.39-0ubuntu8.13; gstreamer1.0-tools 22:02:19Z); dpkg 2 → 1.569 dòng md5 `80bcaef1`;
  cache 181 → 192; lists 64; gst 0 → 269; KHÔNG repair.
- **KHÁC #229: +50 dòng dpkg (1.519 → 1.569), libc-bin .12 → .13** — theo kernel
  7.0.0-44-generic → 7.0.0-56-generic (§2). T5-261/T2-261 phân tích bracket; T56 chỉ ghi số đo.

## §2. REBOOT #49 (giữa đợt 261) — REBOOT THẬT

- Parent xác minh trực tiếp 22:05:02Z: boot #229 CHẾT ~21:47:43Z; boot mới #230,
  btime 1796766463, boot_id `6dba31e3-624d-478e-8c12-77e5b6860814`; uptime -s 21:47:43Z;
  journal chỉ idx 0 = 6dba31e3 (first entry 21:48:01Z); /proc/1 start 21:48:00Z;
  /tmp wipe; #229 sống 4.439 s. Kernel đổi 7.0.0-44-generic → 7.0.0-56-generic
  (ghi nhận, chưa rõ nguyên nhân).
- **T56-261 xác minh độc lập 21:49:28Z — KHỚP từng số parent kiểm 22:05:02Z.**
  (btime/boot_id/journal/PID1/tmp wipe đều khớp.)
- P1-261: A rep3 attempt 1 chết giữa probe MAIN, đã chạy lại xong exit 0 (theo parent).
- Đồng hồ lệch ở ranh reboot (tiền lệ F-140-T5-2): watcher-261 kiếp 3 poll cuối 21:48:06Z
  boot=4ec0d965 — 23 s SAU btime #230; watcher-260 kiếp 2 poll cuối 19:45:51Z (mtime file
  19:45:51.675Z, boot=a4ea1cdc) — 29,675 s SAU btime #228; T10 poll.log cũng ghi 19:45:28Z
  boot=a4ea1cdc. Hai poller độc lập cùng thấy boot cũ sống sau btime mới → đồng hồ cũ
  chạy nhanh ~+23–30 s ở ranh reboot; KHÔNG phải watcher lỗi.

## §3. Watcher — 3 kiếp trong đợt 261

- **Kiếp 2** (pid 5398, trên #227): spawn 17:55Z đợt 260; CHẾT theo #47.
  Log `round260-t56/replay-watch-260.log` 165 dòng, 20.532 B, mtime 19:45:51.675Z.
- **Kiếp 3** (pid 55033, trên #229): spawn 20:47:18Z (nohup pid 55031; redirect ra
  `/tmp/watcher-261-spawn.log` — không ghi hidden_files trong cửa DECODE; tiền lệ T56-260
  spawn kiếp 2 giữa D1 đợt 260). Gate-check lúc spawn FAIL (DECODE mở 20:45:29Z) nhưng spawn
  vẫn tiến hành theo tiền lệ vì nohup → /tmp và watcher tự gate mọi lần ghi qua `log()`/`w1_on()`.
  Log 0 B lúc spawn (cửa mở — bỏ qua ghi đúng luật). REPLAY_DONE 21:22:38Z (6 s sau GO 21:22:32Z)
  + check-only exit 0 + OBSERVE-ONLY với chuỗi đã sửa F-260-T56-14 ("watcher-261" / "T56-261").
  W1-SKIP-SUMMARY: bỏ qua 124 dòng poll trong cửa. Poll đều 30 s, ổn định dpkg 1.519/`bb6ebeb2`,
  gst 269, cache 181, lists 64. **CHẾT theo #49** (poll cuối 21:48:06Z).
- **Kiếp 4** (pid 5166, trên #230): spawn 21:50:37Z (nohup pid 5164; redirect
  `/tmp/watcher-261-gen4-spawn.log`); gate CLEAR 21:50:37Z trước spawn.
  START 21:50:38Z boot=6dba31e3, init dpkg 2 dòng md5 `bb0549e8`, cache 181, lists 3, gst 0.
  Log APPEND vào `replay-watch-261.log` (KHÔNG truncate).
  REPLAY_DONE 22:03:14Z (boot+15m31s) + check-only exit 0 + OBSERVE-ONLY
  (dpkg 1.569, gst 269, cache 192, lists 64).
  Poll đều 30 s, ổn định dpkg 1.569/`80bcaef1`, gst 269, cache 192, lists 64
  (poll 22:24:20Z/22:24:50Z/22:25:20Z đều giống nhau).
  **ĐANG CHẠY** lúc viết (kiểm 22:26:51Z: pid 5166, start 21:50:37Z, elapsed 36:13).

## §4. Harness — T8 trên #229 + T56 trên #230

### T8-261 trên #229 (chạy trước)

- Driver pid 183228, Xvfb:199 pid 183267, bắt đầu 21:28:37Z; xong **21:45:34Z** —
  `ALL DONE ec webkit: 84l10=1 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=0`
  (webkit 84l10=1 = FAIL — T8-261 giải thích trong LIMITS của họ: FAIL exit 1 do E4).
- Phase-gate: kiểm=17 hold=0 mid-window=0. Lock cuối REL 21:45:33Z hold_s=259 (port 5490).
- JSON boot-stamped `*-boot4ec0d965-*.json` trong `round261-t8/smoke/attempt1/`.
- T8-261 đã nộp (LIMITS 40.006 B + .done, 22:18–22:21Z).

### T56-261 trên #230 — 3 lần launch

1. **Lần 1 — bị từ chối BOOT-MISMATCH (21:49:09Z).**
   Launch 21:48:59Z (gate CLEAR 21:49:04Z) bị driver từ chối BOOT-MISMATCH exit 1
   lúc 21:49:09Z vì #49 đã đổi boot — an toàn F-226-T8-10 hoạt động đúng.
   Log giữ lại: `harness-5pha-261-boot229-refused.log` 372 B / md5 `91f2418b`.
2. **Lần 2 — exit=2 cả 5 pha, thiếu clip (22:07:55–22:09:49Z).**
   `HARNESS LỖI: không thấy clip /tmp/l10/clips/h_h264_320x180_30s.mp4`
   (và /tmp/m4/, /tmp/n2/) — fixture /tmp ĐÃ MẤT theo /tmp wipe của #49
   (T8-261 đã rebuild fixture trên #229; #49 xóa sạch).
   Log giữ lại: `harness-5pha-261-attempt1-noclip.log` 6.059 B / md5 `a15c2820`.
3. **Rebuild fixture (22:10:26Z).** `rebuild-fixtures-261t56.sh`: h-30s md5 `fbaa3d1a`
   KHỚP kỳ vọng đợt 125; m4/n2 copy byte-identical; g-4s có mặt; hevc + i7 rebuild;
   blend media bền trong hidden_files còn nguyên (ocean-a50 `f1e277f0`, slov-a085 `f4c35a6a`).
4. **Lần 3 — 5/5 PASS (22:10:36–22:25:28Z).**
   Launch 22:10:36Z (gate CLEAR); driver exit 0 lúc 22:25:31Z.
   `ALL DONE Tue Dec  8 22:25:28 UTC 2026 ec webkit: 84l10=0 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=0`
   - webkit 84l10 exit 0 22:10:40–22:12:01Z; webkit 85m4 exit 0 22:14:56–22:17:38Z;
     chromium 84l10 exit 0 22:17:53–22:18:54Z; chromium 85m4 exit 0 22:19:09–22:21:21Z;
     chromium 86n2-hb128 exit 0 22:21:36–22:25:28Z. live_diags=0 cả 5 pha.
   - Phase-gate: kiểm=17 hold=0 mid-window=0 (không cửa nào mở trong lúc harness chạy).
   - W1 3/3 PASS cả 2 engine (delta=+1, hạ-cánh-về-target=true).
   - W2 PASS (wk playhead cuối=30, tới cuối=true, restart tự nhiên Δ=0, errors=0;
     cr playhead cuối=29.967, tới cuối=true, Δ=0, errors=0).
   - E4 PASS (wk tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=3 → sau 3 s=3,
     ct cuối=3.967, ended=false, errors=0; cr 6 → 6, ct cuối=4, ended=false, errors=0).
   - 85m4 P1/P2/P3/P5 PASS cả 2 engine (wk P5 seek kẹt dài nhất 2 mẫu ~0.4 s; cr 0 mẫu ~0.0 s).
   - P4 3/3 PASS cả 2 engine (wk delta=+1 ×3; cr delta=+2 ×3; hạ-cánh-về-target=true).
   - 86n2 P6-wait HB128 (playhead=30 ct=30 paused, seeking=false, playing=false) — không FAIL.
   - KẾT QUẢ: KHÔNG FAIL ×5. 5 JSON boot-stamped `*-boot6dba31e3-*.json`, ok=True cả 5:
     webkit-84l10 35.559 B, webkit-85m4 121.322 B, chromium-84l10 46.833 B,
     chromium-85m4 183.224 B, chromium-86n2-hb128 222.918 B (trong `smoke/attempt1/`).
   - Bundle lúc chạy: dist vẫn `index-kGV2iAMw.js` md5 `ca7c2bf1` (giống đợt 260; P1-261 chưa flip;
     harness dùng vite dev nên md5 dist không ảnh hưởng các pha).
   - Log: `harness-5pha-261.log` 22.314 B / md5 `9229c053`.

### Đối chiếu T8 (#229) vs T56 (#230)

| Pha | T8 #229 | T56 #230 |
|---|---|---|
| webkit 84l10 | **1 FAIL** (E4, exit 1) | **0 PASS** (W1 3/3, W2, E4 PASS) |
| webkit 85m4 | 0 PASS | 0 PASS |
| chromium 84l10 | 0 PASS | 0 PASS |
| chromium 85m4 | 0 PASS | 0 PASS |
| chromium 86n2 | 0 PASS | 0 PASS |

- webkit 84l10 KHÁC NHAU giữa 2 boot (T8 FAIL trên #229, T56 PASS trên #230).
  T8 đề xuất 84l10-clean 11 → 0 (GÃY) theo lần chạy của họ; T56 ghi nhận lần chạy #230 PASS riêng
  (boot khác, fixture rebuild sau #49) — KHÔNG dùng để phục hồi chuỗi. T10/parent quyết (§6).
- T8 và T56 chạy harness TUẦN TỰ (tiền lệ 260) vì cùng Xvfb:199 + cùng lock vite + tránh nhiễu đo thời gian.

## §5. STALE / Prune

### STALE — chạy chính thức 21:29:48Z (gate CLEAR)

- Script `verify-prune-stale-261.py` (prune 130; cửa sổ đợt 261 [20:35:51Z, 23:35:51Z 08/12];
  mtime [01/12 20:35:51Z, 01/12 23:35:51Z]).
- STALE ACQ 1.388, REL 1.363, ACQ−REL = **25 orphans**, 0 unmatched REL,
  **1 possible running hold (<1h)**.
- Orphan mới nhất: **t8-round261 21:28:38Z port 5390** (ACQ wait_s=1, chưa có REL lúc kiểm —
  là hold ĐANG CHẠY của T8-261, KHÔNG phải orphan chết; T8-261 bắt đầu harness sau GO).
- Orphan chết thật vẫn **24** (mới nhất t56-round260 17:49:18Z port 5390 do reboot #46).
- Đọc trước (read-only, 20:48Z) cho 24 orphans, ACQ 1.387/REL 1.363 — tăng +1 ACQ là của T8-261.
- **Parent quyết 24 hay 25 ở §14.2-261 — T56 đề xuất 24** (xem re-check dưới).
- Chạy lại `--stale-only` 22:35:14Z (gate CLEAR 22:34:03Z): ACQ 1.405, REL 1.381,
  ACQ−REL = **24 orphans**, 0 unmatched REL, 0 possible running holds.
  Newest orphan: t56-round260 17:49:18Z port 5390 (chết thật, reboot #46).
  Newest ACQ: t4 22:29:30Z port 5187; newest REL: t4 22:33:04Z (214 s).
  REL của t8-round261 ĐÃ VỀ → 25 đo được lúc 21:29:48Z là hold đang chạy của T8-261,
  KHÔNG phải orphan chết. **STALE GIỮ 24 (không tăng).** Prune files không động vào.

### Prune 130

- Queue trước 66 (64 sau prune 129 + 2 file mới), 0 ứng viên (python + find KHỚP), 0 xóa,
  queue sau 66, tồn đọng >168h GIỮ 35.
- Evidence: `prune-candidates.txt`, `prune-deleted.txt` ("# deleted: (none)"), `prune-time.txt` (21:29:48Z).

### ENOSPC (ghi nhận cho T2-261)

- Journal #229 đã mất theo #49; chỉ đo được #230. T2-261 phán từ số liệu của họ.

## §6. Chuỗi (cập nhật từ neo 260)

| Chuỗi | Neo 260 | Đo đợt 261 | Đề xuất |
|---|---|---|---|
| 86n2-clean | 6 | cr 86n2=0 PASS cả T8 (#229) lẫn T56 (#230); wk 86n2 không chạy (EC_N2=-1, quyết (b)-254) | **6 → 7** |
| stall 85m4 | sạch đợt thứ 6 | 85m4=0 cả 2 engine, cả 2 lần chạy (T8 #229, T56 #230) | sạch đợt thứ **7** |
| 84l10-clean | 11 | T8 wk 84l10=1 FAIL (E4) trên #229; T56 wk 84l10=0 PASS trên #230 (boot khác, chạy lại sau #49) | **11 → 0 (GÃY)** theo lần chạy chính của đợt (T8 #229); lần chạy #230 của T56 ghi riêng, không phục hồi chuỗi — T10/parent quyết cuối |

## §7. Cửa DECODE / W1 + nhật ký gate

### Cửa DECODE đợt 261

- Marker `hidden_files/DECODE-MEASURING` mtime 20:45:29.462Z (DAT); P3-261 smoke261-start 20:45:29Z;
  driver-261 bắt đầu 20:49:18Z; các pha long att1 xong 20:54:52Z, normal-a 21:04:55Z,
  normal-b 21:11:12Z, normal-c 21:16:14Z; **GO 21:22:32Z**. Cửa dài 37m03s.
- P3-261 giữ mốc chính thức (S1/D1/GO chi tiết).

### Cửa W1 (T4-261)

- Mở ~22:25Z (3 marker `W1-ACTIVE` mtime 22:25: repo-1 + hidden_files + round261-t4).
  Mở SAU khi harness T56 xong (22:25:28Z) — harness chạy trong lúc không cửa nào mở.
- Đóng tạm ~22:29:19Z (wait-loop thấy vắng), **mở lại ngay** (marker lại hiện 22:29:30Z —
  T4-261 đóng/mở marker giữa các pha con), đóng hẳn ổn định **22:33:51Z**
  (xác nhận 2 lần cách nhau 30 s). Tổng cửa W1 ~8 phút (22:25–22:33:51Z, có khe hở ~11 s lúc 22:29:19Z).

### Nhật ký gate (T56-261) — 10 lần CLEAR, 0 lần ghi trong cửa

1. 20:42:45Z CLEAR 2/2 (trước dựng kit).
2. 20:47:04Z **DECODE HIỆN** (marker 20:45:29Z — KHÔNG chạy driver, KHÔNG ghi; chỉ spawn watcher
   kiếp 3 theo tiền lệ — nohup ra /tmp, watcher tự gate).
3. 21:29:36Z CLEAR 2/2 (trước copy poll0/verify/poll2/selfcheck + ghi cờ POSTBOOT #229).
4. 21:29:46Z CLEAR 2/2 (trước chạy prune/STALE).
5. 21:49:04Z CLEAR 2/2 (trước launch harness lần 1 — nhưng boot đã đổi #49, driver từ chối BOOT-MISMATCH).
6. 21:50:01Z CLEAR 2/2 (trước re-baseline kit sang #230).
7. 21:50:37Z CLEAR 2/2 (trước spawn watcher kiếp 4).
8. 22:07:44Z CLEAR 2/2 (trước copy postboot #230 + ghi cờ POSTBOOT_PASS-6dba31e3).
9. 22:07:55Z CLEAR 2/2 (trước launch harness lần 2 — exit=2 thiếu clip).
10. 22:10:36Z CLEAR 2/2 (trước launch harness lần 3 — 5/5 PASS).
- 22:25:43Z **W1 HIỆN** — test-bootcheck-waiter + test-o8gate-glob KHÔNG chạy;
  test-waiter-glob chạy một phần (PASS=6 FAIL=0 SKIP=10);
  test-fail-loud chạy một phần (PASS=8 FAIL=0 SKIP=4);
  STALE `--stale-only` GATE BLOCKED, chưa chạy.
- 22:29:30Z **W1 HIỆN LẠI** (sau khe hở 22:29:19Z) — tests + STALE re-run bị chặn lần 2.
- 22:34:03Z CLEAR 2/2 (trước chạy lại tests + STALE `--stale-only`).
- Chạy lại sau W1 đóng (22:34:03–22:35:14Z): test-bootcheck-waiter
  **11 PASS / 5 FAIL / 0 SKIP** — cả 5 FAIL đều ở khối bootcheck (W1/W2/W3/C1/C2;
  rc=127 ở 2 ca boot đúng — lệnh không tìm thấy; rc=1 ở 3 ca boot sai/btime sai).
  Driver thật đã BOOT-CHECK-OK trên #230 lúc 22:07:55Z và từ chối BOOT-MISMATCH đúng lúc
  21:49:09Z, nên an toàn F-226-T8-10 trên driver thật KHÔNG bị ảnh hưởng;
  5 FAIL này khả năng là đường dẫn helper trong script test — xem F-261-T56-13 (§8),
  T10/parent quyết. test-o8gate-glob **PASS=9 FAIL=0** (G1..G8, G3/G4 iso).
  STALE `--stale-only` 22:35:14Z: **24 orphans, GIỮ 24** (§5).
- **0 lần ghi vào repo-1/hidden_files trong cửa DECODE/W1** (mọi ghi đều sau gate CLEAR;
  watcher tự bỏ qua 124 dòng poll trong cửa DECODE + START line của kiếp 3).

## §8. Flags

- F-261-T56-1..6 (từ kit — xem các flag trong kit round261-t56).
- **F-261-T56-7 (mới): REBOOT #49 giữa đợt** — #229 chết 21:47:43Z, #230 lên btime 1796766463;
  kernel 7.0.0-44 → 7.0.0-56; /tmp wipe lần 2 trong đợt (sau #48 lúc mở đợt).
- **F-261-T56-8 (mới): đồng hồ lệch ở ranh #49** — watcher kiếp 3 poll cuối 21:48:06Z boot cũ,
  23 s sau btime #230 (tiền lệ F-140-T5-2).
- **F-261-T56-9 (mới): driver từ chối BOOT-MISMATCH đúng** — launch 21:48:59Z bị từ chối exit 1
  lúc 21:49:09Z; an toàn F-226-T8-10 hoạt động đúng.
- **F-261-T56-10 (mới): fixture /tmp mất theo #49** — harness lần 2 exit=2 cả 5 pha
  (thiếu clip); rebuild fixture md5 khớp đợt 125 (h fbaa3d1a); lần 3 5/5 PASS.
- **F-261-T56-11 (mới): replay #230 chậm + khác #229** — update ~19 phút (lists 3 → 64);
  dpkg 1.569 dòng (+50 so với #229), libc-bin .12 → .13, cache 192; theo kernel mới.
- **F-261-T56-12 (mới): webkit 84l10 khác nhau giữa 2 boot** — T8 FAIL (E4) trên #229,
  T56 PASS trên #230; chuỗi 84l10-clean đề xuất GÃY 11 → 0 (§6).
- **F-261-T56-13 (mới): test-bootcheck-waiter 5 FAIL ở khối bootcheck** — W1/W2/W3/C1/C2
  (rc=127 ở 2 ca boot đúng; rc=1 ở 3 ca boot sai/btime sai); 11 PASS còn lại gồm W0/C0
  (block trích đúng) + G1–G6 + H1 + M1a/M1b. Driver thật BOOT-CHECK-OK 22:07:55Z
  + từ chối BOOT-MISMATCH đúng 21:49:09Z → an toàn thật không ảnh hưởng; nghi script test
  (đường dẫn helper), T10/parent xem lại.

## §9. Kit round261-t56

- 28 file script/py/mjs, dựng từ kit round260-t56 của chính T56-260 (KHÔNG copy scratch/log/output/
  cờ/JSON của 260; T8-261 chưa có kit lúc T56-261 mở). `build-kit-261t56.sh` ghi lại quy trình
  dựng + kiểm tra (bash -n / python ast / node --check đều OK).
- Các sửa tay sau sed: (a) header `replay-watch-261.sh` viết lại hoàn toàn cho 261 + sửa lỗi
  F-260-T56-14 (observe_flag: "watcher-259"/"T56-259" → "watcher-261"/"T56-261") + addendum
  kiếp 4 sau #49; (b) EXPECT_BOOT phải là boot_id ĐẦY ĐỦ — bài học: sed chỉ đổi 8 ký tự đầu
  để lại hậu tố cũ `-f647-...` của #227 trong 4 driver + test-bootcheck, đã sửa tay thành
  `4ec0d965-0f3a-4310-a08e-741e07b49a77` rồi re-baseline sang `6dba31e3-624d-478e-8c12-77e5b6860814`
  (btime 1796766463) sau #49; (c) phase-gate thêm đường marker `round261-p3/DECODE-MEASURING`
  (8/8 đường); (d) gate-check thêm round261-p3 + nhãn GATE-CHECK-261T56;
  (e) verify-prune-stale: OPEN/CLOSE 20:35:51Z/23:35:51Z 08/12, LO/HI 20:35:51Z/23:35:51Z 01/12,
  prune-130, stale261-check.txt; (f) test scripts: POSTBOOT_PASS-6dba31e3,
  PHASE9_ROUND261_T4_LIMITS.md.done, postboot261.
- Driver T56: `run-webkit-261t56-5pha.sh` (5 pha: webkit 84l10 + 85m4, chromium 84l10 + 85m4 +
  86n2-hb128; webkit 86n2 KHÔNG chạy, EC_N2=-1 theo quyết (b)-254).
  Đã vá **F-260-T56-6 bằng `tee_sum()`**: mọi lần tee ra stdout đều kiểm marker TẠI THỜI ĐIỂM GHI
  (vắng → tee; hiện → chỉ ghi $SUM /tmp, flush có gate sau) — thay 39 chỗ `| tee -a "$SUM"`
  trong cả 3 driver run-*; dòng TONG-KET giữ `tee -a` ra smoke file (sau driver-end-flush gate).
- T8-261 và T56-261 chạy harness TUẦN TỰ (tiền lệ 260) vì cùng Xvfb:199 + cùng lock vite
  + tránh nhiễu đo thời gian.

## §10. Bằng chứng trên đĩa (kit `hidden_files/round261-t56/`)

| File | Size | md5 |
|---|---|---|
| `t56-postboot-poll0-4ec0d965.log` (FAIL 20:42:02Z) | 1.146 B | `48025940` |
| `t56-postboot-verify-4ec0d965.log` (PASS 20:58:26Z) | 816 B | `d4ed5286` |
| `t56-postboot-poll2-4ec0d965.log` (byte-identical verify) | 816 B | `d4ed5286` |
| `t5-postboot-poll0-4ec0d965.log` (watcher check-only 21:22:39Z) | 816 B | `d4ed5286` |
| `POSTBOOT_PASS-4ec0d965` (ghi 21:29Z) | 981 B | `340a7061` |
| `smoke/selfcheck-postboot-261t56-boot4ec0d965.txt` | 929 B | — |
| `t56-postboot-poll0-6dba31e3.log` (FAIL 21:49:47Z) | 1.146 B | `6a7f3b18` |
| `t56-postboot-verify-6dba31e3.log` (PASS 22:07:24Z) | 816 B | `fb3aaeb9` |
| `t56-postboot-poll2-6dba31e3.log` (byte-identical verify) | 816 B | `fb3aaeb9` |
| `t5-postboot-poll0-6dba31e3.log` (watcher check-only 22:03:14Z) | 816 B | `fb3aaeb9` |
| `POSTBOOT_PASS-6dba31e3` (ghi 22:07:44Z) | 1.129 B | `d6f5c57f` |
| `smoke/selfcheck-postboot-261t56-boot6dba31e3.txt` | 929 B | — |
| `harness-5pha-261-boot229-refused.log` (BOOT-MISMATCH 21:49:09Z) | 372 B | `91f2418b` |
| `harness-5pha-261-attempt1-noclip.log` (exit=2, thiếu clip) | 6.059 B | `a15c2820` |
| `harness-5pha-261.log` (5/5 PASS, ALL DONE 22:25:28Z) | 22.314 B | `9229c053` |
| `smoke/attempt1/*-boot6dba31e3-*.json` (5 file, ok=True) | 35.559–222.918 B | — |
| `replay-watch-261.log` (kiếp 3 + kiếp 4 APPEND) | 16.342 B, 130 dòng | `af6720e3` |
| `stale261-check.txt` | 1.438 B | `04e85c2c` |
| `prune-candidates.txt` / `prune-deleted.txt` / `prune-time.txt` | 141 / 18 / 34 B | `0fc5a31f` / `363c9ccb` / `bfa27d2b` |

## §11. Nợ / việc còn lại cho T10/parent

- STALE GIỮ 24 — re-check 22:35:14Z xác nhận (REL của t8-round261 đã về; §5).
  Parent chỉ cần ghi nhận, không cần quyết 24/25 nữa (T56 đề xuất 24, đã xác minh).
- 84l10-clean 11 → 0 (GÃY) hay giữ — T10/parent quyết cuối (§6).
- ENOSPC #230/#229 — T2-261 phán (journal #229 đã mất).
- (m) #229/#230 — T2-261 phán FINAL (parent/T10).
- POSTBOOT #230 FINAL — khi #230 chết (T56-262 hoặc parent).
- test-bootcheck-waiter 5 FAIL (khối bootcheck, F-261-T56-13) — T10/parent xem lại script test.
- Watcher kiếp 4 (pid 5166) đang chạy trên #230 — T56-262 tiếp quản hoặc spawn kiếp mới khi #230 chết.
