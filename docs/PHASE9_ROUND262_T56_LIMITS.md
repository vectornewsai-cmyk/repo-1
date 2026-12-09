# PHASE9_ROUND262_T56_LIMITS.md — T56-262 (harness / STALE / POSTBOOT / watcher)

- Đợt 262 — đợt thứ 70 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT).
- Mở đợt: 23:35:51Z 08/12/2026 (06:35:51 +07 09/12). Hạn cứng: 02:35:51Z. Hạn nộp sớm: ~01:35:51Z.
- Người viết: T56-262. Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round262-t56/`.
- Neo: parent-261 (§14.2-261 bản parent thật, agg 103.059 B / a51f51d0): POSTBOOT #227/#229 PASS FINAL;
  POSTBOOT #228 UNDETERMINED; POSTBOOT #230 PASS (chưa FINAL — T56-262 xác nhận FINAL khi #230 chết);
  harness T8-261 4/5 trên #229 (wk 84l10 FAIL E4), T56-261 5/5 trên #230; STALE GIỮ 24;
  86n2-clean 6 → 7; stall 85m4 sạch đợt thứ 7; 84l10-clean 11 → 0 (GÃY); watcher kiếp 4 (pid 5166)
  đang chạy trên #230; reboot #48/#49 REBOOT THẬT; (m) #230 RAW = 1 (T2-262 phán FINAL khi #230 chết).

## §0. Tóm tắt verdict

| Hạng mục | Kết quả |
|---|---|
| POSTBOOT #230 | **PASS — FINAL** (T56-262 xác nhận, §1; đính chính (g)-261: cờ là 1.129 B / `d6f5c57f`, KHÔNG phải 956 B / `7d6115fa`) |
| POSTBOOT #231 | **KHÔNG XÁC ĐỊNH ĐƯỢC (UNDETERMINED)** — chỉ có poll0 FAIL + selfcheck, không lần verify/pass nào (§1) |
| POSTBOOT #232 | **PASS** — chưa FINAL (#232 còn sống lúc viết, §1) |
| Reboot #50 | **REBOOT THẬT** — #230 chết ~23:34:03Z, #231 lên (§2) |
| Reboot #51 | **REBOOT THẬT** — #231 chết ~23:54:06Z, #232 lên, giữa cửa DECODE S1-262 (§2) |
| Watcher | kiếp 4 chết TRƯỚC #50 (poll cuối 23:26:30Z, nguyên nhân chưa rõ); kiếp 5 chết theo #51; **kiếp 6 (pid 3615) đang chạy trên #232** (§3) |
| Harness T8-262 (#232) | **5/5 PASS** — ALL DONE 00:59:11Z, ec webkit 84l10=0 85m4=0 86n2=-1; chromium 84l10=0 85m4=0 86n2=0; 5/5 JSON ok=True (§4) |
| Harness T56-262 (#232) | **5/5 PASS** — ALL DONE 01:16:38Z, cùng ec; 5/5 JSON ok=True (§4) |
| STALE | **GIỮ 24** — lần chính 00:47:47Z đo 25 (24 chết + 1 hold đang chạy của T8); re-check 01:20:00Z đo 24, 0 hold đang chạy (§5) |
| Tự kiểm | bootcheck-waiter **16 PASS / 0 FAIL / 0 SKIP** (F-261-T56-13 ĐÃ SỬA + CHỨNG MINH, §7); o8gate **PASS=9 FAIL=0**; waiter-glob **PASS=21 FAIL=0 SKIP=0**; fail-loud lần 1 **24 PASS / 5 FAIL** (T2 nhiễm Xvfb :199 của T8; T3/T4 cùng lớp lỗi F-261-T56-13, đã sửa F-262-T56-2 + chứng minh trên /tmp); fail-loud **chạy lại 01:19:34Z: 30 PASS / 0 FAIL / 0 SKIP, rc=0** (§7) |
| Prune 131 | 0 ứng viên, 0 xóa, queue sau 69 (§5) |
| Cửa DECODE | S1 lần 1 [23:46:08Z, ~23:49:1xZ] CHẾT theo #51; S1 lần 2 (restart) [23:56:05Z, 00:27:10Z] (31m05s, 5/5 pha OK att1); W1 (T4-262) [00:27:26Z, ~00:35:34Z] (~8 phút) |
| Ghi trong cửa | **0 lần ghi vào repo-1/kit trong cửa DECODE/W1** — mọi ghi đều sau gate CLEAR; trong cửa chỉ ghi ra /tmp (§7) |

## §1. POSTBOOT — 3 boot, 3 verdict

### Chuỗi boot (đã xác minh trực tiếp trên đĩa)

| Boot | btime | boot_id (đầu) | Chết | Sống | Reboot |
|---|---|---|---|---|---|
| #230 | 1796766463 = 21:47:43Z | 6dba31e3 | ~23:34:03Z | 6.380 s | #50 |
| #231 | 1796772843 = 23:34:03Z | d958ab63 | ~23:54:06Z | 1.203 s | #51 |
| #232 | 1796774046 = 23:54:06Z | f0926429 | — (còn sống) | — | — |

### #230 = PASS — FINAL (T56-262 XÁC NHẬN, kiểm lại trực tiếp 23:39Z)

- T56-261 verify PASS 22:07:24Z (boot+19m41s), 816 B / md5 `fb3aaeb9`; poll2 byte-identical;
  watcher check-only 22:03:14Z byte-identical; poll0 FAIL 21:49:47Z, 1.146 B / md5 `6a7f3b18`.
- T56-262 kiểm lại: cả 3 log cùng md5 `fb3aaeb9`, 816 B mỗi log; cờ `POSTBOOT_PASS-6dba31e3`
  **1.129 B / `d6f5c57f`** (mtime 22:07:44Z) còn nguyên.
- **ĐÍNH CHÍNH (g)-261:** parent (g)-261 ghi cờ #230 là "956 B / 7d6115fa" — SAI. Đó là số của cờ
  #226 (`POSTBOOT_PASS-86e54f40` 956 B / `7d6115fa`, xem §1 LIMITS 261). Số đúng của cờ #230
  là 1.129 B / `d6f5c57f` — khớp T56-261 LIMITS §1 + §10 và kiểm trực tiếp trên đĩa của T56-262.
  Nội dung verdict (PASS) không đổi, chỉ số kích thước/md5 bị ghi nhầm.
- #230 chết ~23:34:03Z theo #50 → FINAL-eligible → **FINAL**.

### #231 = KHÔNG XÁC ĐỊNH ĐƯỢC (UNDETERMINED — T56-262 KHÔNG tự suy ra PASS)

- Sống 20m03s nhưng KHÔNG có lần postboot-check PASS nào: poll0 FAIL 23:42:15Z (boot+8m12s),
  exit 1, 1.146 B / md5 `f45a268a` (thiếu 5 lib + GST 0 file + 13/13 gói apt; wrapper PASS;
  replay live: apt-get update pid 1791 từ 23:36Z, dpkg.log 2 dòng md5 `a2fe4cab`, cache 192, lists 3).
- Selfcheck T56-262 23:43:04Z, 992 B / md5 `d4747d4c` (6/6 lib THIẾU, GST 0, dpkg 2 dòng,
  cache 192, lists 3, MemAvailable 1.030 MB, Balloon 4.333.312 kB); selfcheck T8-262 23:42:38Z,
  1.141 B (cùng nội dung); selfcheck T01-262 (không phải postboot-check).
- Grep toàn bộ kit round262-* (`POSTBOOT_PASS-d958ab63`, `*postboot*verify*`,
  `*postboot*poll1*`, `*postboot*poll2*`, nội dung "DU DIEU KIEN" trong log postboot):
  **0 kết quả** — không cờ, không verify, không poll1/poll2 nào cho #231.
- Replay #231 vẫn chạy lúc #231 chết 23:54:06Z (dpkg 1.449 dòng lúc 23:50:33Z, apt-get pid 18899).
- Journal #231 ĐÃ MẤT theo #51; dpkg.log hiện tại thuộc #232.
- T5-262 draft (trước #51) cũng chỉ ghi #231 "CÒN SỐNG", không phán POSTBOOT #231.
- Parent/T10 quyết UNDETERMINED ở §14.2-262 (tiền lệ #228 ở §14.2-261).

### #232 = PASS (chưa FINAL — #232 còn sống lúc viết)

- poll0 FAIL 23:56:02Z (boot+1m56s), exit 1, 1.073 B / md5 `561854b4`
  (thiếu 3 lib — libevent/libavif/libevdev — + GST 32 file + **10/13** gói apt; wrapper PASS;
  libEGL/libdw/libgstreamer đã có; replay live: apt-get pid 3203, dpkg.log 265 dòng, cache 192, lists 3).
  (Lưu ý: cờ ghi lúc đầu "9/13" là SAI — đếm lại từ log: 10 gói thiếu; đã sửa thành 10/13 lúc 00:39:57Z.)
- selfcheck 23:56:09Z (boot+2m03s), 976 B / md5 `5afb60f9` (6/6 lib CO, plugin dir 32 .so,
  libgst* 34, dpkg 327 dòng, cache 192, lists 37, MemAvailable 1.403 MB, Balloon 4.994.420 kB).
  Ghi ra /tmp trước (MARKER-HOLD do DECODE đang mở — đúng luật F-254-T8-1), copy về kit sau gate CLEAR 00:39:40Z.
- verify PASS 00:02:33Z (boot+8m27s), exit 0, 816 B / md5 `680acbda`
  (wrapper/libs/GST/apt 13/13 đều PASS); poll2 BYTE-IDENTICAL verify (cùng md5 `680acbda`,
  chạy 00:02:39Z); watcher check-only 00:27:19Z byte-identical (cùng md5 `680acbda`).
- Cờ `POSTBOOT_PASS-f0926429` 1.080 B / md5 `0695831e` ghi 00:39:57Z (sau 1 lần sửa số gói apt).
- Replay #232 NHANH NHẤT từ trước tới nay: configure 23:55:04Z (boot+58s) → libc-bin cuối
  00:00:32Z (boot+6m26s, libc-bin 2.39-0ubuntu8.13; gstreamer1.0-tools 00:00:28Z);
  dpkg 2 → 1.569 dòng md5 `f5ed89d2`; cache 192; lists 37 (khác #230: 64 — verify vẫn PASS 13/13);
  gst 0 → 269; KHÔNG repair. So sánh: #229 ~22m02s, #230 ~14m41s tới libc-bin cuối.
- **KHÁC #231:** poll0 #232 chỉ thiếu 3 lib (không phải 5) + GST đã có 32 file lúc boot+1m56s —
  replay #232 khởi động nhanh hơn hẳn (dpkg 265 dòng lúc poll0, so với 2 dòng trên #231 cùng tuổi boot).

## §2. REBOOT #50 + #51 — REBOOT THẬT (cả hai)

### #50 (#230→#231, ~23:34:03Z — 108 s TRƯỚC khi đợt 262 mở)

- T01-262 xác minh độc lập (brief giao); T5-262 kiểm lại btime/boot_id khớp brief lúc 23:39Z.
- T56-262 xác minh: btime #231 1796772843 = 23:34:03Z; boot_id `d958ab63-1583-47fc-94fe-8807e119545d`;
  #230 sống 6.380 s (21:47:43Z → 23:34:03Z); /tmp wipe (0 file cũ hơn btime lúc 23:39Z);
  kernel GIỮ 7.0.0-56-generic (khác #49: không đổi kernel).
- Chuỗi reboot không lên kế hoạch 49 → 50.

### #51 (#231→#232, ~23:54:06Z — 18m15s SAU khi đợt mở, 4m20s SAU khi S1-262 mở lần 1)

- T56-262 phát hiện 23:55:13Z (sau khi runtime restart làm gián đoạn lượt chờ): dpkg.log reset
  về 2 dòng, watcher kiếp 5 mất, /tmp wipe.
- T56-262 xác minh độc lập 23:55:20–23:55:47Z: btime #232 1796774046 = 23:54:06Z;
  boot_id `f0926429-392a-43d9-b74e-780ad611928a`; `uptime -s` = 23:54:06Z;
  journal chỉ idx 0 = #232 (first entry 23:54:24Z); /proc/1 start 23:54:23Z (+17 s sau btime —
  cùng mẫu #46/#47/#49); `last reboot` 1 dòng; wtmp begins 23:54:24Z; /tmp wipe
  (không còn /tmp/l10/clips — fixture T8 rebuild 23:42:29Z đã mất); #231 sống 1.203 s
  (23:34:03Z → 23:54:06Z, 20m03s — boot ngắn nhất kể từ #228: 2.902 s).
  Kernel GIỮ 7.0.0-56-generic.
- #51 GIẾT cửa DECODE S1-262 lần 1 giữa chừng: P3 driver-262 (lần 1) bắt đầu 23:49:46Z trên #231,
  chết theo #51 khi long att1 chưa xong (log dừng ở 23:49:46Z, không có GO). P3-262 restart
  driver trên #232 lúc 23:56:05Z (xem §7).
- #51 GIẾT watcher kiếp 5 + runtime session chờ của T56-262 (exec sleep 900 s mất kết quả xác nhận —
  lệnh sleep không có side-effect, không cần khôi phục; xem §7).
- Chuỗi reboot không lên kế hoạch 49 → 50 → 51.
- (m) #231 + ENOSPC #231 + Replay #231: T2-262/T5-262 phán (T56 chỉ ghi số đo; parent đã phán
  (m) #230 RAW = 1 ở (d)-261 — T2-262 phán FINAL khi #230 chết, KHÔNG phán lại (m) #228/#229).

## §3. Watcher — 3 kiếp trong đợt 262

- **Kiếp 4** (pid 5166, trên #230): spawn 21:50:37Z đợt 261; **CHẾT TRƯỚC #50 — poll cuối
  23:26:30Z, KHÔNG có dòng END/STOP** (log `round261-t56/replay-watch-261.log` 240 dòng,
  29.802 B, md5 `4967f75c`, mtime 23:26:30.777Z). Nguyên nhân chết chưa rõ — journal #230
  mất theo #50, không xác minh được; watcher đã chết trước khi #50 xảy ra ~7,5 phút
  (không phải "chết theo #50" như brief mở đợt giả định — đính chính theo đĩa).
  T56-261 LIMITS §10 ghi log 130 dòng lúc 22:36Z; watcher chạy tiếp tới 23:26:30Z (240 dòng).
- **Kiếp 5** (pid 6715, trên #231): spawn 23:42:39Z (nohup; redirect `/tmp/watcher-262-gen5-spawn.log`);
  gate CLEAR 23:42:38Z trước spawn. START 23:42:39Z boot=d958ab63, init dpkg 2 dòng
  md5 `a2fe4cab`, cache 192, lists 3, gst 0. Log `replay-watch-262.log` (file mới của đợt 262).
  Poll đều 30 s (8 poll viết: 23:42:39Z → 23:49:45Z); W1-SKIP-SUMMARY 23:49:45Z: bỏ qua 7 dòng
  poll trong cửa DECODE smoke [23:46:08Z, ~23:49:1xZ]. **CHẾT theo #51** (poll cuối viết 23:49:45Z).
- **Kiếp 6** (pid 3615, trên #232): spawn ~23:56:10Z (nohup; redirect `/tmp/watcher-262-gen6-spawn.log`);
  KHÔNG gate-check trước spawn (marker DECODE lần 1 còn hiện — stale lúc đó, driver đã chết theo #51;
  spawn theo tiền lệ T56-260/261 spawn giữa cửa DECODE: nohup ra /tmp, watcher tự gate mọi lần ghi
  qua `log()`/`w1_on()`). START line bị bỏ qua (marker hiện — đúng luật).
  REPLAY_DONE 00:27:18Z (boot+33m12s; dpkg 1.569, gst 269, cache 192, lists 37) + check-only
  exit 0 (hoàn tất 00:27:19Z) + OBSERVE-ONLY — chạy trong khe 8 s giữa DECODE GO 00:27:10Z
  và W1 mở 00:27:26Z. W1-SKIP-SUMMARY 00:27:19Z: bỏ qua **116 dòng** (đếm gộp: mỗi poll trong cửa
  vừa bỏ qua dòng log vừa hoãn REPLAY_DONE — 2 đếm/vòng sau khi replay ổn định ~00:00:32Z;
  tương đương ~62 vòng poll, khớp thời gian cửa DECODE [23:56:05Z, 00:27:10Z]).
  W1-SKIP-SUMMARY 00:31:19Z (7 dòng) + 00:35:20Z (7 dòng) — W1 nhấp nháy 2 khe hở ngắn
  (mẫu 261: W1 đóng/mở giữa các pha con); poll viết lại liên tục từ 00:35:50Z
  (W1 đóng hẳn ~00:35:34Z khi T4 xong attempt2).
  Poll ổn định dpkg 1.569/`f5ed89d2`, gst 269, cache 192, lists 37 (từ 00:27:18Z).
  **ĐANG CHẠY** lúc viết (kiểm 00:41:50Z: pid 3615, start ~23:56:10Z).

## §4. Harness — T8 5/5 + T56 5/5 trên #232

### T8-262 trên #232 (chạy trước, tuần tự — tiền lệ 260/261)

- Launch 00:44:46Z (`run-webkit-262t8-5pha.sh`, driver pid 45247; Xvfb :199 pid 45278 +
  Xvfb :196 pid 45479 — 2 Xvfb: :199 cho webkit 1440x900, :196 cho chromium 2560x1440).
- **5/5 PASS — ALL DONE 00:59:11Z**, ec webkit 84l10=0 85m4=0 86n2=-1; chromium 84l10=0 85m4=0 86n2=0;
  5/5 JSON ok=True; 5/5 pha "KHÔNG FAIL" (wk 84l10 00:46:42Z, wk 85m4 00:50:35Z,
  cr 84l10 00:52:07Z, cr 85m4 00:54:36Z, cr 86n2 00:59:07Z). PHASE-GATE-TONG-KET: kiem=17 hold=0 mid-window=0.
- Fixture /tmp: T8 rebuild 23:42:29Z trên #231 (md5 khớp đợt 125) — MẤT theo #51;
  T56-262 rebuild lại trên #232 lúc 23:56:59Z (md5 khớp — xem dưới).
- T8-262 chưa nộp LIMITS lúc T56 viết (01:20Z); T8 giữ số đo chi tiết (E4 webkit, tickCost, RAM-min...).
  Đối chiếu chéo: **T8 5/5 KHỚP T56 5/5** (cùng boot #232, cùng ec, cùng ok=True).

### T56-262 trên #232 — 5/5 PASS (chạy sau T8, launch 01:01:26Z)

- Launch 01:01:26Z (gate CLEAR 01:01:26Z; driver pid 62502; Xvfb :199/:196 đều rảnh sau khi T8 xong —
  Xvfb :196 mồ côi của T8 (pid 59892) tự thoát trước khi T56 launch, không cần kill).
- **5/5 PASS — ALL DONE 01:16:38Z**, ec webkit: 84l10=0 85m4=0 86n2=-1 (KHÔNG chạy, quyết (b)-254);
  chromium: 84l10=0 85m4=0 86n2=0. 5/5 pha "KHÔNG FAIL" (wk 84l10 01:02:48Z, wk 85m4 01:06:08Z,
  cr 84l10 01:07:36Z, cr 85m4 01:10:00Z — P5 PASS, seek kẹt dài nhất 0 mẫu — cr 86n2 01:16:38Z).
  5/5 JSON ok=True. PHASE-GATE-TONG-KET: kiem=17 hold=0 mid-window=0.
- Fixture rebuild 23:56:59Z (chỉ ghi /tmp): h-30s md5 `fbaa3d1a` KHỚP kỳ vọng đợt 125;
  g-4s `a1fb8549`; m4/n2 copy byte-identical; hevc + i7 rebuild; blend media bền trong hidden_files
  còn nguyên (ocean-a50 `f1e277f0`, slov-a085 `f4c35a6a`). Kiểm lại trước launch 01:01:26Z:
  h-30s `fbaa3d1a`, g-4s `a1fb8549` — KHỚP.
- **CAVEAT (F-262-T56-11):** file `smoke/attempt1/run-webkit-summary.txt` (23.848 B — bản snapshot
  $SUM cuối harness) bị test fail-loud T2 ghi đè lúc 01:19:28Z thành 194 B (chỉ còn dòng FAIL-LOUD).
  Cơ chế: driver đơn pha cũng `cp "$SUM" attempt1/run-webkit-summary.txt` (dòng 63);
  test T2 chỉ sao lưu/khôi phục live summary `smoke/run-webkit-summary.txt` (24.045 B —
  ĐÃ KHÔI PHỤC byte-identical, chứa ALL DONE + PHASE-GATE-TONG-KET). Kết quả 5/5 KHÔNG ảnh hưởng:
  chứng minh bằng 5 JSON ok=True + `harness-5pha-262.log` (22.158 B, copy về kit TRƯỚC khi chạy
  fail-loud) + live summary + 5 log pha. Đề xuất 263: T2 sao lưu cả attempt1 snapshot,
  hoặc chạy fail-loud TRƯỚC harness.

## §5. STALE / Prune

### STALE — chạy chính thức 00:47:47Z (gate CLEAR 00:47:46Z)

- Script `verify-prune-stale-262.py` (prune 131; cửa sổ đợt 262 [23:35:51Z 08/12, 02:35:51Z 09/12];
  mtime [01/12 23:35:51Z, 02/12 02:35:51Z]).
- STALE ACQ 1.409, REL 1.384, ACQ−REL = **25 orphans**, 0 unmatched REL,
  **1 possible running hold (<1h)**.
- Orphan mới nhất: **t8-round262 00:47:06Z port 5490** (ACQ wait_s=15, chưa có REL lúc kiểm —
  là hold ĐANG CHẠY của T8-262, KHÔNG phải orphan chết; T8 bắt đầu harness 00:44:46Z,
  REL gần nhất của t8-round262 là 00:46:50Z hold_s=125 rồi ACQ lại 00:47:06Z).
- Orphan chết thật vẫn **24** (mới nhất t56-round260 17:49:18Z port 5390 do reboot #46 — như 261).
- **Parent quyết 24 hay 25 ở §14.2-262 — T56 đề xuất 24** (re-check dưới xác minh sau khi REL về).
- Re-check `--stale-only` 01:20:00Z (gate CLEAR 01:19:59Z): STALE ACQ 1.418, REL 1.394,
  ACQ−REL = **24 orphans**, 0 unmatched REL, **0 possible running holds (<1h)**.
  Orphan mới nhất: t56-round260 17:49:18Z port 5390 (chết theo reboot #46 — như 261).
  REL mới nhất: t56-round262 01:16:38Z hold_s=222 (chính harness T56-262 vừa xong).
  **→ STALE GIỮ 24** (lần chính đo 25 vì hold của T8 chưa REL; nay REL đã về, 24).

### Prune 131

- Queue trước 69 (66 sau prune 130 + 3 file mới), 0 ứng viên (python + find KHỚP), 0 xóa,
  queue sau 69, tồn đọng >168h GIỮ 35.
- Evidence: `prune-candidates.txt`, `prune-deleted.txt` ("# deleted: (none)"), `prune-time.txt` (00:47:48Z).

### ENOSPC (ghi nhận cho T2-262)

- Journal #231 đã mất theo #51; chỉ đo được #232. T2-262 phán từ số liệu của họ.

## §6. Chuỗi (cập nhật từ neo 261 — cả 2 harness 5/5 trên #232)

| Chuỗi | Neo 261 | Đo đợt 262 | Đề xuất |
|---|---|---|---|
| 86n2-clean | 7 | T8 cr 86n2 PASS + T56 cr 86n2 PASS (cùng #232) | **7 → 8** |
| stall 85m4 | sạch đợt thứ 7 | T8 85m4 PASS + T56 85m4 PASS (T56: P5 PASS, seek kẹt 0 mẫu) | **sạch đợt thứ 8** |
| 84l10-clean | 0 (GÃY ở 261) | T8 wk 84l10 PASS (ok=True, KHÔNG FAIL) + T56 wk 84l10 PASS (ok=True, KHÔNG FAIL) — cả hai owner đều PASS trên cùng boot #232 | **0 → 1** (tính lại từ 1 — tiền lệ 179: đợt sạch đầu tiên sau khi đứt) |

## §7. Cửa DECODE / W1 + nhật ký gate

### Cửa DECODE đợt 262 — 2 lần mở (do #51)

- **Lần 1 (chết theo #51):** smoke bắt đầu 23:46:08Z (marker `hidden_files/DECODE-MEASURING`
  chạm lần đầu — S1 tính từ đây theo tiền lệ 261); driver-262 bắt đầu 23:49:46Z trên #231;
  marker bị gỡ lúc smoke xong ~23:49:1xZ rồi đặt lại 23:49:46Z cho driver (khe hở ≤34 s —
  watcher poll 23:49:45Z ĐƯỢC VIẾT trong khe hở này). Driver lần 1 chết theo #51 (log dừng 23:49:46Z).
- **Lần 2 (restart trên #232 — lần đo chính):** driver bắt đầu 23:56:05Z, marker đặt lại
  23:56:05.937Z; long att1 xong 00:01:21Z exit 0; normal-a 00:09:30Z; normal-b 00:15:08Z;
  normal-c 00:22:01Z; normal-d 00:27:10Z; **GO 00:27:10Z** (trap gỡ marker khi driver kết thúc).
  Cửa lần 2 dài 31m05s. P3-262 giữ mốc chính thức (S1/G1/D1/GO chi tiết).
- T56-262 KHÔNG ghi repo-1/kit trong cả 2 lần mở (chỉ ghi /tmp: poll0/selfcheck/verify/poll2 #232,
  rebuild fixtures, draft LIMITS + flag). Lần duy nhất gate FAIL là 23:49:53Z (splice header
  watcher — ĐÃ DỪNG, không ghi; xem nhật ký dưới).

### Cửa W1 (T4-262)

- Mở 00:27:26Z (3 marker `W1-ACTIVE` cùng mtime 00:27:26.47Z: repo-1 + hidden_files + round262-t4),
  16 s sau DECODE GO. Đóng hẳn ~00:35:34–00:35:50Z (T4 attempt2-f0926429 xong 00:35:34Z,
  20/20, class B ĐẠT 5/5, tickCost median 54,0 ms — LƯỢT HỢP LỆ theo poll-t4.log;
  watcher poll viết lại liên tục từ 00:35:50Z). Tổng cửa W1 ~8 phút, có 2 khe hở ngắn
  (watcher W1-SKIP-SUMMARY 00:31:19Z + 00:35:20Z, mỗi lần 7 dòng — mẫu nhấp nháy như 261).
- T4-262 chưa nộp LIMITS lúc T56 viết; T4 giữ mốc W1 chính thức.

### Nhật ký gate (T56-262)

1. 23:40:51Z CLEAR 2/2 (trước dựng kit — gate-check 261).
2. 23:42:14Z CLEAR 2/2 (trước poll0 #231).
3. 23:42:38Z CLEAR 2/2 (trước spawn watcher kiếp 5).
4. 23:43:03Z CLEAR 2/2 (trước selfcheck #231 — lần 2, sau khi mkdir smoke/).
5. 23:49:53Z **DECODE HIỆN** (marker 23:49:46Z — splice header watcher KHÔNG chạy, KHÔNG ghi).
6. 23:56:02–00:02:39Z: poll0/verify/poll2 #232 + selfcheck #232 — chỉ ghi /tmp (marker DECODE lần 2
   đang mở; selfcheck tự MARKER-HOLD, không copy về kit).
7. 00:39:03Z CLEAR 2/2 (sau W1 đóng — trước copy postboot #232 + ghi cờ POSTBOOT_PASS-f0926429).
8. 00:39:40Z CLEAR 2/2 (trước copy 4 file postboot/selfcheck #232 về kit).
9. 00:39:57Z CLEAR 2/2 (trước sửa số gói apt trong cờ #232 9/13 → 10/13).
10. 00:40:22Z CLEAR 2/2 (trước splice header watcher + re-baseline kit sang #232).
11. 00:40:41Z CLEAR 2/2 (trước test-bootcheck-waiter — 16/0/0).
12. 00:42:00Z CLEAR 2/2 (trước 3 test suite còn lại — o8gate 9/0, waiter-glob 21/0/0,
    fail-loud lần 1 24/5/0).
13. 00:47:46Z CLEAR 2/2 (trước STALE + prune 131).
14. 01:01:26Z CLEAR 2/2 (trước launch harness T56-262 — gate-check trong lệnh launch).
15. 01:19:25Z CLEAR 2/2 (trước copy `harness-5pha-262.log` về kit).
16. 01:19:59Z CLEAR 2/2 (trước STALE re-check `--stale-only`).
- **0 lần ghi vào repo-1/kit trong cửa DECODE/W1** (mọi ghi đều sau gate CLEAR;
  watcher tự bỏ qua 7 dòng poll trong cửa smoke + 116 dòng trong cửa DECODE lần 2 +
  14 dòng trong cửa W1; spawn watcher kiếp 6 giữa cửa DECODE lần 2 theo tiền lệ —
  nohup ra /tmp, watcher tự gate).

### Tự kiểm — F-261-T56-13 ĐÃ SỬA (F-262-T56-1) + F-262-T56-2

- **F-261-T56-13 — NGUYÊN NHÂN ĐÃ XÁC MINH (không còn là "nghi"):** test-bootcheck-waiter 261
  FAIL 5/16 ở khối bootcheck vì bản trích BOOT-CHECK gọi `tee_sum` — hàm này định nghĩa ở
  dòng 44 driver, NGOÀI khối trích (marker BOOT-CHECK-START/END). Bản trích thiếu `tee_sum` +
  `marker_list_now` (phase-gate) nên: ca boot đúng (W2/C2) `echo ... | tee_sum` → rc=127;
  ca boot sai (W1/W3/C1) `echo ... | tee_sum; exit 1` → pipeline lỗi nhưng `exit 1` vẫn chạy
  → rc=1, BOOT-MISMATCH không vào được $SUM. KHỚP TỪNG SỐ với báo cáo 261 (rc=127 ở 2 ca đúng,
  rc=1 ở 3 ca sai). Driver thật KHÔNG ảnh hưởng: BOOT-CHECK-OK 22:07:55Z + từ chối BOOT-MISMATCH
  đúng 21:49:09Z trên #230.
- **SỬA (F-262-T56-1):** test-bootcheck-waiter trích thêm định nghĩa THẬT (G_PHASE +
  T8_MARKER_PATHS + `marker_list_now` từ phase-gate + `tee_sum` từ driver) vào đầu bản trích,
  không dùng stub. Chứng minh trên /tmp trước khi chạy suite: đúng boot rc=0 + BOOT-CHECK-OK;
  sai boot rc=1 + BOOT-MISMATCH. Suite sau sửa: **16 PASS / 0 FAIL / 0 SKIP** (rc=0, 00:40:41–00:41:50Z).
- **F-262-T56-2 (cùng lớp lỗi):** test-fail-loud lần 1 **24 PASS / 5 FAIL / 0 SKIP** (rc=1).
  4 FAIL (T3 webkit/chromium + T4 webkit/chromium: "dừng nhưng không ghi FAIL-LOUD" /
  "SUM không ghi FAIL-LOUD") cùng nguyên nhân: khối pre-check + vòng poll trích ra gọi `tee_sum`
  ngoài khối → FAIL-LOUD không vào $SUM (kill node + FC_FAIL=1 vẫn đúng). Đã sửa như F-262-T56-1
  (thêm định nghĩa thật vào đầu bản trích) + thêm `TMP8=/tmp/t56-262-run` vào subshell T3
  (trước đó TMP8 trống → test ghi 3 file rác ra `/`: check-fresh-compile-err.log,
  check-fresh-smoke-empty.log, check-fresh-smoke-out.log — đã xóa).
  Chứng minh T3 case (b) trên /tmp: rc=1 + FAIL-LOUD-CHECK-FRESH-MISSING trong $SUM.
  FAIL còn lại (T2 "Xvfb :199 vẫn chạy"): **NHIỄM từ harness T8-262** — T8 launch Xvfb :199
  lúc 00:44:47Z, đúng lúc test T2 kiểm tra (test chạy 00:42:00–00:46:15Z); `pgrep -f 'Xvfb :199'`
  bắt trúng Xvfb đang chạy của T8, không phải của driver test.
- **CHẠY LẠI toàn bộ suite 01:19:34Z** (sau khi cả 2 harness xong, Xvfb :199/:196 đều rảnh):
  **PASS=30 FAIL=0 SKIP=0, rc=0** — T2 sạch (không còn Xvfb :199), T3/T4 sạch sau sửa F-262-T56-2.
  Bằng chứng: `smoke/test-fail-loud-262t56-rerun.out` (md5 `2e53f5ae`, xem §10).
  (Lần 1: 24/5/0 — tổng 29 check; lần 2: 30/0/0 — tổng 30 check; chênh 1 check là do
  lần 1 có 1 nhánh T3/T4 không chạy tới vì lỗi `tee_sum` sớm — nay chạy đủ.)
- **CAVEAT chạy lại:** test T2 ghi đè `smoke/attempt1/run-webkit-summary.txt` (23.848 B → 194 B,
  chỉ còn dòng FAIL-LOUD) — xem F-262-T56-11 (§4, §8). Live summary đã khôi phục byte-identical.
- test-o8gate-glob **PASS=9 FAIL=0** (G1..G8, rc=0). test-waiter-glob **PASS=21 FAIL=0 SKIP=0** (rc=0).

## §8. Flags

- F-262-T56-1 (mới): **F-261-T56-13 ĐÃ SỬA + CHỨNG MINH** — nguyên nhân: bản trích BOOT-CHECK
  thiếu `tee_sum` + `marker_list_now` (xem §7). Suite 16/0/0.
- F-262-T56-2 (mới): **test-fail-loud T3/T4 cùng lớp lỗi** — khối trích thiếu `tee_sum`;
  đã sửa + chứng minh T3 trên /tmp; chạy lại sau harness T8. T2 nhiễm Xvfb :199 của T8.
- F-262-T56-3 (mới): **REBOOT #51 giữa đợt** — #231 chết ~23:54:06Z, #232 lên btime 1796774046;
  kernel GIỮ 7.0.0-56; /tmp wipe lần 3 trong đợt (sau #50 lúc mở đợt + #49 đợt 261);
  giết DECODE S1 lần 1 + watcher kiếp 5 + runtime session chờ của T56.
- F-262-T56-4 (mới): **POSTBOOT #231 UNDETERMINED** — không lần verify/pass nào (xem §1).
- F-262-T56-5 (mới): **replay #232 NHANH NHẤT** — (boot+58s, boot+6m26s], verify PASS boot+8m27s
  (xem §1); lists chỉ 37 (khác #230: 64) nhưng verify PASS 13/13.
- F-262-T56-6 (mới): **watcher kiếp 4 chết TRƯỚC #50** — poll cuối 23:26:30Z, không END/STOP,
  nguyên nhân chưa rõ (journal #230 mất); brief mở đợt giả định "chết theo #50" là SAI (xem §3).
- F-262-T56-7 (mới): **DECODE S1-262 mở 2 lần** — lần 1 chết theo #51, lần 2 restart trên #232
  5/5 pha OK att1 (xem §7).
- F-262-T56-8 (mới): **(g)-261 ghi nhầm số cờ POSTBOOT #230** — 956 B / `7d6115fa` là số của cờ #226;
  cờ #230 đúng là 1.129 B / `d6f5c57f` (xem §1).
- F-262-T56-9 (mới): **test-fail-loud T3 ghi 3 file rác ra `/`** — do TMP8 trống trong subshell test
  (đã xóa + sửa test thêm TMP8; xem §7).
- F-262-T56-10 (mới): **runtime restart làm mất kết quả chờ** — exec sleep 900 s của T56 bị gián đoạn
  theo #51 (không side-effect, không cần khôi phục; xem §7).
- F-262-T56-11 (mới): **test fail-loud T2 ghi đè snapshot attempt1** — driver đơn pha cũng
  `cp "$SUM" attempt1/run-webkit-summary.txt` (dòng 63) nên T2 chạy sau harness hủy bản snapshot
  23.848 B (thành 194 B FAIL-LOUD); test chỉ sao lưu/khôi phục live summary `smoke/run-webkit-summary.txt`
  (24.045 B, đã khôi phục byte-identical). Đề xuất 263: T2 sao lưu cả attempt1 snapshot,
  hoặc chạy fail-loud TRƯỚC harness. Kết quả harness 5/5 không ảnh hưởng (5 JSON + harness log +
  live summary còn nguyên).

## §9. Kit round262-t56

- 27 file script/py/mjs, dựng từ kit round261-t56 của chính T56-261 (KHÔNG copy scratch/log/output/
  cờ/JSON của 261). `build-kit-262t56.sh` ghi lại quy trình dựng + kiểm tra (bash -n / python ast /
  node --check đều OK). Re-baseline sang #232 sau #51 (EXPECT_BOOT `f0926429-...`, btime 1796774046).
- Sửa tay sau sed: (a) header `replay-watch-262.sh` viết lại hoàn toàn cho 262 (lần 2 cho kiếp 6/#232 +
  reboot #51) + MONITOR_ONLY #232; (b) test-bootcheck-waiter thêm định nghĩa thật vào bản trích
  (F-262-T56-1); (c) test-fail-loud thêm định nghĩa thật + TMP8 (F-262-T56-2);
  (d) verify-prune-stale: OPEN/CLOSE 23:35:51Z 08/12 / 02:35:51Z 09/12, LO/HI 23:35:51Z 01/12 /
  02:35:51Z 02/12, prune-131, stale262-check.txt; (e) gate-check/phase-gate/marker-gate round262;
  (f) smoke/ tạo tay (script selfcheck không mkdir).
- Driver T56: `run-webkit-262t56-5pha.sh` (5 pha: webkit 84l10 + 85m4, chromium 84l10 + 85m4 +
  86n2-hb128; webkit 86n2 KHÔNG chạy, EC_N2=-1 theo quyết (b)-254). Đã có `tee_sum()` (F-260-T56-6).
- T8-262 và T56-262 chạy harness TUẦN TỰ (tiền lệ 260/261) vì cùng Xvfb + cùng lock vite +
  tránh nhiễu đo thời gian.

## §10. Bằng chứng trên đĩa (kit `hidden_files/round262-t56/`)

| File | Size | md5 |
|---|---|---|
| `t56-postboot-poll0-d958ab63.log` (FAIL 23:42:15Z, #231) | 1.146 B | `f45a268a` |
| `smoke/selfcheck-postboot-262t56-bootd958ab63.txt` (#231) | 992 B | `d4747d4c` |
| `t56-postboot-poll0-f0926429.log` (FAIL 23:56:02Z, #232) | 1.073 B | `561854b4` |
| `t56-postboot-verify-f0926429.log` (PASS 00:02:33Z) | 816 B | `680acbda` |
| `t56-postboot-poll2-f0926429.log` (byte-identical verify) | 816 B | `680acbda` |
| `t5-postboot-poll0-f0926429.log` (watcher check-only 00:27:19Z) | 816 B | `680acbda` |
| `smoke/selfcheck-postboot-262t56-bootf0926429.txt` (#232) | 976 B | `5afb60f9` |
| `POSTBOOT_PASS-f0926429` (ghi 00:39:57Z) | 1.080 B | `0695831e` |
| `POSTBOOT_PASS-6dba31e3` (cờ #230, round261-t56 — kiểm lại) | 1.129 B | `d6f5c57f` |
| `replay-watch-262.log` (kiếp 5 + kiếp 6 APPEND, 108 dòng) | 13.396 B | `9dc1add3` |
| `smoke/test-bootcheck-waiter-262t56.log` (16/0/0) | 1.755 B | `e259068e` |
| `smoke/test-o8gate-glob-262t56.log` (9/0) | 3.533 B | `1c19e6d4` |
| `smoke/waiter-g1..g6-out.txt` (test-waiter-glob 21/0/0 — 6 file, không có log tổng) | — | — |
| `smoke/test-fail-loud-262t56-rerun.out` (lần 2: 30/0/0, rc=0) | 2.364 B | `2e53f5ae` |
| `harness-5pha-262.log` (ALL DONE 01:16:38Z, 5/5) | 22.158 B | `589cd6b9` |
| `smoke/run-webkit-summary.txt` (live, khôi phục byte-identical sau T2) | 24.045 B | `80f1440a` |
| `smoke/attempt1/run-webkit-summary.txt` (**BỊ T2 GHI ĐÈ** — chỉ còn FAIL-LOUD, xem F-262-T56-11) | 194 B | `17b11bc4` |
| `smoke/attempt1/webkit-84l10-bootf0926429-l10-webkit-loop-w1-report.json` (ok=True) | 32.564 B | `63fd655a` |
| `smoke/attempt1/webkit-85m4-bootf0926429-m4-webkit-w7-report.json` (ok=True) | 96.045 B | `cc6433bb` |
| `smoke/attempt1/chromium-84l10-bootf0926429-l10-webkit-loop-w1-report.json` (ok=True) | 46.328 B | `58a2e239` |
| `smoke/attempt1/chromium-85m4-bootf0926429-m4-webkit-w7-report.json` (ok=True) | 183.821 B | `172e6f84` |
| `smoke/attempt1/chromium-86n2-hb128-bootf0926429-n2-webkit-w7-report.json` (ok=True) | 221.398 B | `715f980c` |
| `smoke/phase-gate-262t56.log` (kiem=17 hold=0 mid-window=0) | 2.619 B | `897f2b37` |
| `stale262-check.txt` (re-check 01:20:00Z: ACQ 1418 / REL 1394 / 24 orphans) | 1.392 B | `5aaf1054` |
| `prune-candidates.txt` / `prune-deleted.txt` / `prune-time.txt` | 141 / 18 / 34 B | `b6d83c8c` / `363c9ccb` / `0ae0c1a8` |

## §11. Nợ / việc còn lại cho T10/parent

- STALE GIỮ 24 — đã xác minh bằng re-check (01:20:00Z: 24 orphans, 0 hold đang chạy).
- 86n2-clean 7 → 8 / stall 85m4 sạch đợt thứ 8 / 84l10-clean 0 → 1 — T56 đề xuất ở §6 (parent quyết).
- ENOSPC #231/#232 + Replay #231/#232 + (m) #231 — T2-262/T5-262 phán (T56 chỉ ghi số đo).
- POSTBOOT #232 FINAL — khi #232 chết (T56-263 hoặc parent).
- POSTBOOT #231 UNDETERMINED — parent quyết ở §14.2-262 (tiền lệ #228).
- Đính chính (g)-261 (số cờ #230) — parent ghi nhận (xem §1, F-262-T56-8).
- Watcher kiếp 6 (pid 3615) đang chạy trên #232 — T56-263 tiếp quản hoặc spawn kiếp mới khi #232 chết.
- Fail-loud: chạy TRƯỚC harness ở đợt 263, hoặc T2 sao lưu cả attempt1 snapshot (F-262-T56-11).
- T8-262 chưa nộp LIMITS lúc T56 viết (01:20Z) — đối chiếu chéo T8/T56 đã làm từ file trên đĩa
  (T8 5/5 = T56 5/5, cùng ec); T10 đối chiếu lại khi T8 nộp.
