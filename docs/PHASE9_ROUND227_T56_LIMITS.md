# T56-227 — WATCHER / POSTBOOT #172 + #173 / PRUNE 98

## §0. Nguồn đã kiểm (lúc mở đợt, trước khi viết gì + kiểm lại trước khi viết cờ)

| Nguồn | Kích thước | md5 | Kết luận |
|---|---|---|---|
| aggregate-220 (§14.2-220 bản parent) | 42.230 B | `708fef18…` | Khớp brief |
| aggregate-221 (§14.2-221 bản parent) | 51.576 B | `0258e7a2…` | Khớp brief |
| aggregate-222 (§14.2-222 bản parent) | 43.004 B | `7044a2ed…` | Khớp brief |
| aggregate-223 (§14.2-223 bản parent) | 58.225 B | `82964e95…` | Khớp brief |
| aggregate-224 (§14.2-224 bản parent) | 64.039 B | `306a214b…` | Khớp brief |
| aggregate-225 (§14.2-225 bản parent) | 46.629 B | `bc290ee2…` | Khớp brief |
| aggregate-226 (§14.2-226 bản parent) | 54.459 B | `0af70ac3…` | Khớp brief |
| GAP (pre-§154, lúc mở) | 1.534.003 B | `46838cd5…` | Khớp brief (2.903 dòng) |
| GAP (sau §154, lúc đóng cờ) | 1.541.235 B | `79c8fa63…` | Append §154 HỢP PHÁP (xem §0.1) |

Kiểm lại trước khi viết cờ (10:43Z): cả 7 aggregate + GAP đều giữ nguyên md5 trên — KHÔNG có lật nguồn nào trong đợt. Tranh chấp tác giả ĐÃ NGÃ NGŨ từ (q)-223: narrative của parent là ĐÚNG. KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết.

### §0.1. GAP §154 — append HỢP PHÁP của T01-227 (xác minh 08:40–08:42Z)

GAP lúc mở đợt: 1.534.003 B / `46838cd5c9882a98212f93c5a33797aa` / 2.903 dòng; sau append §154 (T01-227, 08:39:40Z): **1.541.235 B / `79c8fa637b909c65e5024868fd42c086` / 2.911 dòng**, §154 ở dòng 2905. T56 xác minh độc lập: khối §154 (từ `## §154.` tới cuối file) **byte-identical với `hidden_files/round227-t01/section154.md`** (7.231 B, md5 `dc029479` cả hai); 1.534.003 + 1 + 7.231 = 1.541.235 ✓. Script `append154.py` của T01-227 tự kiểm pre-state đúng `46838cd5` / 1.534.003 B / 2.903 dòng + đối chiếu 15 điểm quyết parent trong section + chặn 4 nội dung bị bác ("74 → 75", "CHƯA NGÃ NGŨ", "đợt sạch thứ 20", "parent-226 = 260") — xem T01-227 LIMITS §2. **Đây là append hợp pháp của luồng trong đợt, KHÔNG phải viết lại sau khi đóng.** Điều phối xác nhận 08:40Z (handoff): GAP mới làm nguồn khi trích GAP. Nội dung §154 đối chiếu §14.2-226 bản parent — KHỚP (T01-227 §3), kể cả (q) parent-226 = 263 (xem §9).

**Verdict: CHẤP NHẬN.** Watcher-227 chạy (2 instance, 2 boot), POSTBOOT #172 + #173 đã ghi + xác minh độc lập, prune 98 XONG 3 phần.

## §1. Watcher-227 v1 + POSTBOOT #172 — nợ F-226-T8-9 ĐÃ TRẢ (phần #172)

- **Watcher-227 v1: pid 300071, START 08:39:10Z, boot #172.** Spawn 97 s sau khi nhận brief (handoff 08:37:33Z) — trễ do handoff, không phải do T56.
- **Khoảng không-watcher 226→227 = 4.383 s** (poll cuối watcher-226 v2 07:26:07Z → START watcher-227 08:39:10Z) — dài hơn 1.488 s đợt trước, chủ yếu là khoảng chết giữa hai đợt (T56-226 đóng cờ 07:18Z; đợt 227 mở 08:35:51Z theo lịch cron). Không có T56 REDO nào giữa hai đợt (T8-226 §7 cũng ghi "không có T56 REDO nào được spawn tới 08:07:16Z"). Xem F-227-T56-2.
- **Boot #172: btime 1796109936 = 07:25:36Z, boot_id `11d65114-e662-4d31-9e15-8bab439d8480`** (xác minh độc lập: `/proc/stat` btime + `/proc/sys/kernel/random/boot_id` + POSTBOOT_PASS). **#171 chết ~07:25:36Z, sống 7.295 s** (05:24:01Z → 07:25:36Z). **#171 ĐÃ XÁC NHΝ** (marker 111 → 112). Lưu ý: T8-226 §5 ghi #171 sống 7.291 s — lệch 4 s (ước lượng thời điểm chết khác nhau); T56 dùng 7.295 s tính từ hai btime.
- **Watcher-226 v2 chết theo reboot:** poll cuối 07:26:07Z (log mtime 07:26:08Z), KHÔNG có dòng END. Poll cuối mang timestamp 31 s SAU btime #172 — lệch đồng hồ qua reboot (đồng hồ boot cũ chạy nhanh hơn boot mới ~31 s); watcher chắc chắn chết theo reboot (không process nào sống sót, ps lúc mở đợt 0 watcher). Cùng mẫu lệch lặp lại ở reboot #173 (xem §2).
- **POSTBOOT #172 — FLAG-WRITTEN 08:39:11Z**, mode `replay-day-du`, poll=0. File `hidden_files/round227-t56/POSTBOOT_PASS`: **315 B, md5 `cd362ca6261f09c47e8bc18373834731`**. Nội dung: `boot 11d65114-e662-4d31-9e15-8bab439d8480 (btime 2026-12-01 07:25:36Z; watcher-227) — replay-day-du: dpkg 1519 dong; cache 175 .deb; lists 30; postboot PASS poll0 doc lap exit 0 luc 2026-12-01T08:39:11Z; POSTBOOT_PASS moi ghi 2026-12-01T08:39:11Z poll=0 (replay-day-du); co cu 5a83b732 luu POSTBOOT_PASS-5a83b732`.
- **Poll0: exit=0 (hoàn tất 08:39:11Z).** PASS wrapper K1, PASS libs (đủ 5: libevent/libEGL/libavif/libdw/libevdev), PASS GST (isomp4 + libav qua thư mục thật; 269 plugin hệ thống = 269 debroot), PASS apt (đủ 11 gói WebKit/GST, kể cả libevdev2) — **KẾT LUẬN: ĐỦ ĐIỀU KIỆN chạy WebKit**. Log: `t5-postboot-poll0-11d65114.log` (8 dòng PASS/KẾT LUẬN).
- **Verify độc lập (T56 chạy lại check-only 08:42:08Z): exit=0**, PASS wrapper / PASS libs / PASS GST / PASS apt, KẾT LUẬN đủ điều kiện WebKit — byte-identical với poll0 gốc. Log: `t5-postboot-poll0-verify-227-11d65114.log`.
- **Cờ cũ #171 giữ nguyên** tại `POSTBOOT_PASS-5a83b732` (315 B, md5 `0347e08f3c9d9c38f93d48776ddb6cc0` — khớp đúng md5 POSTBOOT_PASS đợt 226).
- **dpkg.log 1519 dòng, md5 `ddde626d`** (đóng băng từ 07:38:44Z — watcher v1 xác nhận ổn định ngay poll đầu; bản sao frozen `dpkg-log-1519-frozen-11d65114.log` cùng md5); cache 175, lists 30, gst_sys 269.
- **Replay #172 = REPLAY (quan sát sơ bộ — verdict chính thức thuộc T5-227).** Host os-intent replay tự cài lại các gói đã ghi (dpkg.log reset theo reboot 07:25:36Z, 2 dòng → 1519 dòng lúc 07:38:44Z); watcher chỉ chờ dpkg ổn định rồi chạy poll0. **Tổng thời gian boot → cờ: 73m35s** (07:25:36Z → 08:39:11Z — dài vì đợt 227 mở muộn 70 phút sau reboot, không phải vì replay chậm; replay của host xong từ 07:38:44Z).
- **Gate T8/T4 đã mở (bằng chứng dùng cờ):** poller T4-227 ghi `t5flag=PASS(t5src=227-t56/POSTBOOT_PASS)`, `gate0=T5(.../round227-t56/POSTBOOT_PASS)`, `postboot_exit=0` (poll #4–#6, 08:53:32–08:55:04Z) — T4 dùng POSTBOOT #172 làm gate đo yên attempt2 (LUỘT HỢP LỆ 09:20:22Z). T8-227 bắt đầu 08:40–08:41Z (o8-driver, smoke, wait-gate); O8 driver dừng vì BOOT-MISMATCH (kỳ vọng 00000000, F-226-T8-10 — lỗi setup của T8, không phải do gate).

## §2. Reboot #173 giữa đợt — watcher v2 + POSTBOOT #173 (repair)

- **Reboot #172 → #173: btime 1796117145 = 09:25:45Z, boot_id `ea6a7aec-fac7-4d03-92ff-4103eed5ade4`** (xác minh độc lập). **#172 sống 7.209 s** (07:25:36Z → 09:25:45Z). Xác nhận #172 (marker 112 → 113) thuộc parent lúc đóng 227 — T01-227 đề xuất chờ POSTBOOT #172 PASS (đã PASS 08:39:11Z).
- **Watcher-227 v1 chết theo reboot:** poll cuối 09:25:53Z (log mtime ~09:25:53Z), KHÔNG có dòng END; poll cuối mang timestamp 8 s SAU btime #173 — lại lệch đồng hồ qua reboot (mẫu thứ hai liên tiếp). Sleep chờ của T56 bị SIGTERM theo reboot (không ảnh hưởng watcher/waiter — chúng là process riêng).
- **Watcher-227 v2: pid 3250, START 09:27:12Z, boot #173** — respawn 87 s sau btime reboot (43 s sau khi T56 phát hiện lúc kiểm lại 09:26:29Z). **Khoảng không-watcher thứ hai = 79 s** (poll cuối v1 09:25:53Z → START v2 09:27:12Z). V2 dùng nguyên script `replay-watch-227.sh` (END 11:35:51Z còn hiệu lực; xử lý NEWBOOT có sẵn).
- **Trạng thái #173 lúc respawn:** dpkg.log RESET 2 dòng / md5 `93f43eb0` (mtime 09:26:26Z, "startup packages configure"), cache 0, lists 5, gst_sys 0, 0 proc apt/dpkg. **Host replay KHÔNG chạy trên #173** — dpkg giữ nguyên 2 dòng tới 09:41:14Z (khác #171/#172, nơi host replay chạy trong vài phút).
- **EARLY-REPAIR TRIGGER 09:41:14Z** (đúng luật script: boot_age 929 s ≥ 900 s + frozen 888 s ≥ 600 s + lines 2 < 100 + 0 proc). Verify form-B trước: check-only exit=1 (thiếu 5 lib + GST + 11 gói apt — đúng như kỳ vọng boot lạnh). `--repair` exit=0 (09:41:14Z → 09:53:47Z, ~12m33s; apt log 710 dòng — cài thật: libgupnp-igd, libnice10, gstreamer-plugins-bad, libc-bin triggers...). Poll1 sau repair exit=0 (dpkg 786, cache 109, lists 68, gst_sys 269).
- **POSTBOOT #173 — FLAG-WRITTEN 09:53:47Z**, mode `repair-som-quyet-h`, poll=1. File `POSTBOOT_PASS`: **324 B, md5 `59f7723be23de029b7bfa0eb39916d16`**. Nội dung: `boot ea6a7aec-fac7-4d03-92ff-4103eed5ade4 (btime 2026-12-01 09:25:45Z; watcher-227) — repair-som-quyet-h: dpkg 786 dong; cache 109 .deb; lists 68; postboot PASS poll1 doc lap exit 0 luc 2026-12-01T09:53:47Z; POSTBOOT_PASS moi ghi 2026-12-01T09:53:47Z poll=1 (repair-som-quyet-h); co cu 11d65114 luu POSTBOOT_PASS-11d65114`.
- **Poll1: exit=0.** PASS wrapper K1, PASS libs (đủ 5), PASS GST (isomp4 + libav qua symlink → debroot, 269 = 269), PASS apt (đủ 11 gói) — **KẾT LUẬN: ĐỦ ĐIỀU KIỆN chạy WebKit**. Log: `t5-postboot-poll1-ea6a7aec.log`.
- **Verify độc lập (T56 chạy lại check-only 09:54:44Z): exit=0**, byte-identical với poll1 gốc. Log: `t5-postboot-poll1-verify-227-ea6a7aec.log`.
- **Cờ cũ #172 giữ nguyên** tại `POSTBOOT_PASS-11d65114` (315 B, md5 `cd362ca6…` — khớp đúng md5 POSTBOOT_PASS #172); cờ #171 giữ tại `POSTBOOT_PASS-5a83b732` (`0347e08f…`).
- **dpkg.log 786 dòng, md5 `a2caa61f`** (bản sao frozen `dpkg-log-786-frozen-ea6a7aec.log` cùng md5, ghi 09:54:45Z).
- **Replay #173 = REPAIR (quan sát sơ bộ — verdict chính thức thuộc T5-227).** Điểm khác #171/#172: lần này host KHÔNG replay — repair là `--repair` của T56 (qua watcher), không phải replay của host. **Tổng thời gian boot → cờ: 28m02s** (09:25:45Z → 09:53:47Z).
- **Gate #173 đã mở:** T8-227 lấy lock 10:25:34Z, RELEASED 10:28:12Z (hold 158 s) trên #173 — harness chạy trên #173 sau POSTBOOT (chi tiết thuộc T8-227 LIMITS). P3-227 resume c/d trên #173 sau SIGTERM driver gốc ~09:26Z.
- **Watcher v2 còn sống lúc đóng cờ** (pid 3250, poll cuối 10:42:54Z, dpkg 786/a2caa61f ổn định). Watcher chỉ sống trong đợt 227 (END 11:35:51Z); T56-228 PHẢI spawn watcher-228 kip thời sau 11:35:51Z.

## §3. Prune 98 — XONG 3 phần (queue 63 → 61)

**Đính chính brief:** brief ghi "prune 98 (queue 62 → 61)". Đếm trực tiếp lúc mở đợt (08:41:36Z): queue = **63** (không phải 62) — file mới `cooldown-t8-round226` (T8-226 lấy 3 chu kỳ lock sau khi T56-226 đóng cờ 07:18Z). Và liệt kê đầy đủ mtime cho thấy **3 file** tới mốc 168h trong/trước đợt 227, không phải 1. Prune 98 xóa cả 3:

| Phần | File | mtime | Mốc 168h | Xóa lúc | Queue |
|---|---|---|---|---|---|
| 1 | `cooldown-t0-round184` | 2026-11-24 08:48:57.953891327Z | 2026-12-01 08:48:57Z | 2026-12-01T08:54:06Z | 63 → 62 |
| 2 | `cooldown-t8-round183` | 2026-11-24 07:04:15.217017036Z | 2026-12-01 07:04:15Z | 2026-12-01T08:57:20Z | 62 → 61 |
| 3 | `cooldown-t8-round184` | 2026-11-24 10:41:52.253283557Z | 2026-12-01 10:41:52Z | 2026-12-01T10:42:24Z | 62 → 61* |

\* Giữa phần 2 và phần 3 có 1 file mới `cooldown-t8-round227` (mtime 2026-12-01 10:28:12Z — chu kỳ lock T8-227 10:25:34–10:28:12Z) nên queue 61 → 62 trước phần 3, rồi 62 → 61 sau phần 3. **Queue cuối đợt: 61.** File tiếp theo: `cooldown-t0-round185`, mốc 2026-12-01 11:46:41Z — SAU hạn cứng 11:35:51Z → sang prune 99, đợt 228.

- **Phần 1 (t0-round184):** mục tiêu xóa mốc +6s = 08:49:03Z; xóa thực tế 08:54:06Z (**trễ 5m03s**). Hai nguyên nhân: (a) cửa DECODE của P3-227 mở 08:45Z–~08:50:33Z — waiter v1 CHO đúng luật hợp nhất §7.2.4 (xem §6); (b) lỗi gate F-227-T56-1 (xem dưới). Waiter v2 (pid 321554, START 08:54:06Z) GATE-OK ngay (W1 vắng cả 3 đường, DECODE vắng, 0 attempt, lock COOLDOWN = tự do) rồi xóa. Bằng chứng: `prune-deleted.txt`, `prune-time.txt` (08:54:06Z), `prune-candidates.txt`, `waiter-prune98.log`, `waiter-prune98-v2.sh`.
- **Phần 2 (t8-round183) — file sót của đợt 226:** mốc 07:04:15Z rơi TRONG đợt 226 (mở 05:35:51Z, hạn cứng 08:35:51Z) nhưng T56-226 bỏ sót — §2 của T56-226 ghi sai "file tiếp theo: cooldown-t0-round184" (bỏ qua t8-round183 dù mtime 07:04:15Z < 08:48:57Z). T56-227 xóa bù bằng lệnh rm trực tiếp có kiểm gate trong cùng lệnh (W1 vắng, DECODE vắng, 0 attempt, lock COOLDOWN = tự do) lúc 08:57:20Z. Queue 62 → 61.
- **Phần 3 (t8-round184):** waiter v3 (pid 327373, START 08:57:38Z, BOOT0=11d65114) chết theo reboot #173; waiter v4 (pid 3341, START 09:27:22Z, BOOT0=ea6a7aec) thay thế, xóa 10:42:24Z (mốc +32s — KHÔNG phải +6s như mẫu câu trong script LINE; lệch 26 s do chu kỳ sleep 30 s trôi — timestamp 10:42:24Z trong LINE là bản ghi đúng). Queue 62 → 61. Waiter v4 DONE 10:42:24Z, đã thoát.
- **F-227-T56-1 — Lỗi gate waiter v1 (T56 tự phát hiện + tự sửa):** gate v1 chỉ chấp nhận dòng cuối log là RELEASED; dòng cuối lúc đó là COOLDOWN (`t8-round226 COOLDOWN wait 14967ms port=5490`, 07:27:18Z) nên gate KHÔNG BAO GIỜ xanh — v1 ghi 6 GATE-FAIL (08:51:03–08:53:33Z) rồi sẽ chờ tới HARD 11:35:51Z mới thoát 5. Bằng chứng COOLDOWN là trạng thái kết thúc chu kỳ (sau RELEASED) nhưng có/không tùy chu kỳ: `t8-round225` 05:02:18Z + 05:06:27Z và `t4` attempt3 06:55:28Z KHÔNG có dòng COOLDOWN; `t8-round226` cả 3 chu kỳ ĐỀU có. Đợt 226 qua gate nhờ dòng cuối tình cờ là RELEASED. V2 sửa: dòng cuối RELEASED *HOẶC* COOLDOWN đều là "lock tự do"; chỉ FAIL khi dòng cuối là TICKET/ACQUIRED. Đã xác minh sống: v2 xóa phần 1 ngay khi spawn; v4 xóa phần 3 ngay khi tới mốc. **Đây là lỗi liveness (không xóa được), KHÔNG phải vi phạm W1/DECODE** — v1 không ghi/xóa gì trong lúc marker hiện (xem §6).

## §4. Số đứng — xác minh độc lập từ `vite-lock-v2.log`

| Chỉ số | Lúc mở (08:41Z) | Lúc đóng (10:43Z) | Thay đổi |
|---|---|---|---|
| TICKET | 1.111 | 1.120 | +9 |
| ACQUIRED | 1.099 | 1.108 | +9 |
| RELEASED | 1.085 | 1.094 | +9 |
| COOLDOWN | 518 | 523 | +5 |
| **STALE-LOCK** | **14** | **14** | 0 |
| STALE-TICKET | 1 | 1 | 0 |

- **STALE đứng = 14** (chỉ STALE-LOCK), GIỮ nguyên so với đợt 226. ACQ−REL = 1.108 − 1.094 = **14 ✓**. 9 chu kỳ lock mới trong đợt 227 (T4 attempt1/2, T8-227, P3 và các luồng khác); COOLDOWN chỉ +5 vì 4 chu kỳ không có dòng COOLDOWN (mẫu tùy chu kỳ — xem §3, F-227-T56-1).
- Sự kiện lock cuối lúc đóng cờ: `t8-round227 RELEASED hold_s=158` 10:28:12Z — không có lock đang giữ.
- Marker boot `~/.config/vcut-persistence-marker` **không đổi** (`cb7102c0cd6ea296759d9a5293159492`, 239 B — khớp T01-225 §10 / T56-226 §3).
- **(A) 59 / green-suite 87 — GIỮ** (không có chạy sạch 120/120 mới nào trên #172/#173 để làm căn cứ +1 — tiền lệ 211; T56 không chạy harness).

## §5. ENOSPC thô — prefreeze, FINAL thuộc T2

### #172 (chết 09:25:45Z — journal MẤT theo reboot)

- T56 đếm lại: 08:42:08Z = **36 dòng** (dòng đầu 07:27:27Z); 08:54:47Z = **47 dòng**; lúc 08:55:43Z = **48 dòng** (dòng cuối 08:55:22Z). Service retry ~70 s/lần. Mẫu: `Failed to add control inotify watch descriptor for control group /system.slice/home-assistant-ensure.service: No space left on device`.
- **Journal của #172 đã MẤT** (volatile — `journalctl --list-boots` sau reboot chỉ còn #173) nên số FINAL #172 KHÔNG đếm lại được từ journal nữa; dãy 36 → 47 → 48 trên là bản ghi cuối cùng còn lại. **FINAL #172 thuộc T2-228/parent quyết** (T2-227 chỉ làm #171: UNDETERMINED, chuỗi 74→75 — xem T2-227 LIMITS §2). Đây là số thô prefreeze, KHÔNG phải FINAL.

### #173 (đang chạy)

- T56 đếm lại: 09:54:48Z = **24 dòng** (dòng đầu 09:27:32Z, 107 s sau btime); lúc đóng cờ ~10:43Z = **67 dòng** (dòng cuối 10:42:52Z). Service retry ~67–70 s/lần — cùng nhịp #172. Đây là số thô prefreeze lúc đóng cờ T56; FINAL #173 thuộc T2-228.

## §6. Kỷ luật W1 / DECODE — 0 vi phạm

- **W1: 2 cửa trên #172, 0 cửa trên #173.** Cửa 1 ≈09:12:5x–09:16:21Z (T4-227 attempt1); cửa 2 09:16:24–09:19:57Z (T4-227 attempt2, LUỘT HỢP LỆ 09:20:22Z). Watcher-227 v1 **bỏ qua đúng 14 dòng log poll** (7 + 7), ghi 2 dòng `W1-SKIP-SUMMARY` (09:16:21Z, 09:20:21Z). **0 dòng log nào của watcher rơi trong cửa W1.** Trên #173 chưa có cửa W1 nào (T4 đã đóng cờ; T8/P3 không mở W1).
- **DECODE: 2 cửa trên #172** (P3-227: smoke ~08:42:29–~08:44Z; normal-long 08:45Z–~08:50:33–08:51:03Z — P3 đặt/gỡ cờ đúng (o2)-218 quanh mỗi probe). Watcher ghi **15 dòng poll trong cửa DECODE** (4 + 11) — **miễn trừ (a) §7.4** (log của lớp đo lường đứng: replay-watch append theo cadence — đã phán 0 vi phạm ở (p)-204..208 + (p2)-212). Không có dữ liệu đo nào của T56 ghi trong cửa. Trên #173, P3 resume c/d có đặt cờ DECODE quanh probe (theo script run-normal-once); T56 không ghi gì trong lúc cờ hiện (mọi lần ghi đều kiểm gate trước — xem dưới).
- **Mọi lần ghi của T56 (15 lần) đều kiểm gate trong cùng lệnh trước khi phát lệnh** (CA BA đường W1 + DECODE-MEASURING; luật hợp nhất T2-226 §7.1.1): (1) script watcher-227 08:38:5xZ; (2) spawn watcher v1 08:39:10Z; (3) script waiter v1 08:41:59Z; (4) spawn waiter v1 08:42:02Z; (5) verify poll0 #172 08:42:08Z; (6) script waiter v2 08:54:01Z; (7) spawn waiter v2 08:54:06Z; (8) đóng băng dpkg #172 08:54:47Z; (9) rm phần 2 prune 08:57:20Z (+ kiểm lại marker ngay trước rm); (10) script waiter v3 08:57:27Z; (11) spawn waiter v3 08:57:38Z; (12) spawn watcher v2 09:27:12Z; (13) script waiter v4 09:27:20Z; (14) spawn waiter v4 09:27:22Z; (15) verify poll1 #173 + đóng băng dpkg #173 09:54:44–45Z. **0 lần ghi nào phát ra trong lúc marker hiện.**
- Lưu ý mốc 08:42:08Z: lệnh verify poll0 phát ra trước khi cửa DECODE smoke mở 08:42:29Z (21 s sau) — hành vi phát lệnh là sạch theo §7.1.2.
- **F-227-T56-1 KHÔNG phải vi phạm W1/DECODE** (xem §3): v1 chờ đúng luật khi DECODE hiện (3 chu kỳ GATE-FAIL bị log() bỏ qua trong cửa DECODE, suy từ mốc vòng lặp 08:49:33/08:50:03/08:50:33Z; DECODE gỡ giữa 08:50:33Z và 08:51:03Z), và không xóa gì khi gate chưa xanh. Lỗi chỉ làm chậm prune, đã sửa ở v2.
- **Chuỗi (nền cho 228 — parent phán ở §14.2-227; T56 không tự phán):** W1 0 vi phạm mới trong đợt 227; nền sau (i)-226 là **0** (F-226-T4-1/F-226-P4-5 VI PHẠM đã đưa chuỗi từ 2 về 0) → **chuỗi W1 0 vi phạm GIỮ 0**. DECODE riêng **GIỮ 5** (0 vi phạm mới).

## §7. Findings mới

- **F-227-T56-1 — Lỗi gate waiter: dòng cuối COOLDOWN bị coi là "lock đang giữ".** Xem §3. Đã sửa ở v2 (RELEASED/COOLDOWN đều tự do) + xác minh sống 2 lần xóa. Bài học: gate "lock tự do" phải liệt kê đủ các trạng thái kết thúc của chu kỳ, không chỉ RELEASED — COOLDOWN có/không tùy chu kỳ là hành vi đã biết của lock log nhưng chưa ai ghi thành luật; T56-228 kiểm lại gate này khi viết waiter mới.
- **F-227-T56-2 — Khoảng không-watcher 4.383 s + 79 s.** Gap 1 (07:26:07Z → 08:39:10Z) chủ yếu là khoảng chết giữa hai đợt (T56-226 đóng 07:18Z; đợt 227 mở 08:35:51Z); spawn chỉ 97 s sau handoff. Gap 2 (09:25:53Z → 09:27:12Z) là respawn sau reboot #173. Đề xuất đứng (nhắc lại F-198-T5-1): cần T56 REDO trực sau mỗi reboot giữa đợt, không chờ lượt cron sau — cả hai reboot đợt 226/227 đều giết watcher mà không có ai spawn lại cho tới lượt sau (07:26Z → 08:39Z; 09:25Z → 09:27Z lần này là nhanh nhờ T56 đang thức).
- **F-227-T56-3 — Luật hợp nhất §7.2.4 kiểm chứng sống lần đầu:** DECODE mở đúng lúc mốc prune 08:49:03Z → waiter v1 CHO thay vì xóa (6 GATE-FAIL log + 3 chu kỳ bị bỏ qua trong cửa). Khác hẳn F-226-T56-1 (waiter cũ thấy DECODE hiện vẫn xóa). Luật mới hoạt động đúng thiết kế.
- **F-227-T56-4 — Aggregate-226 §7 (T7-226) vẫn mang nhận định (q) từ baseline đảo ngược:** "(q) neo của brief đợt 226 là ĐÚNG (T10-226 257→258; điều phối-226 = 259; parent-226 259→260). Bản giả ghi 260→261/262/262→263 là SAI +2 — KHÔNG dùng." — TRÁI với §14.2-226 (q) của parent (parent-226 = 263; T10-226 260→261; điều phối 262; parent 262→263). T7-226 viết từ brief đảo ngược của đợt 226; aggregate-226 đã đóng nên KHÔNG sửa — **T10-227 phải dùng (q) parent, không dùng §7.** Xem §9.
- **F-227-T56-5 — Reboot #173 giữa đợt: host KHÔNG replay, journal volatile mất theo reboot.** (a) dpkg.log giữ 2 dòng suốt 09:26–09:41Z — host os-intent replay không chạy trên #173 (khác #171/#172); POSTBOOT #173 phải nhờ `--repair` của watcher (repair-som-quyet-h), không phải REPLAY. T5-227 phán verdict replay #173. (b) Journal volatile: `journalctl --list-boots` sau reboot chỉ còn #173 — số ENOSPC FINAL #172 không đếm lại được (xem §5). (c) P3-227 resume c/d trên #173 vẫn để `BOOT_NUM=172` trong script header (nhãn cũ — việc của P3, không ảnh hưởng gate).
- **Nợ .done đợt 226 — ĐÃ XÁC MINH, để parent/T10-227 quyết:** (q)-226 ghi ".done của P1/T56/T9 tồn tại trên đĩa nhưng không có trong paths file của chính luồng — nợ đợt 227". T56-227 xác minh: cả ba `.done` đều tồn tại tại `docs/PHASE9_ROUND226_*_LIMITS.md.done` (P1, T56, T9) nhưng vắng trong `phase9-round226-{p1,t56,t9}.txt` (chỉ liệt kê LIMITS + code). T56-227 KHÔNG tự thêm vào paths đợt 226 (đổi số đếm đã đóng — T10-226 đã đếm 65 entry) — để parent/T10-227 quyết cách stage muộn lúc push (file riêng hoặc ghi nhận). Thêm nữa: chỉ T56 có bản sao hidden (`.done` 713 B); P1/T9 không có bản sao hidden — cũng là nợ "ghi cả bản sao hidden_files" từ (q)-225.
- **3 chu kỳ lock T8-226 sau khi T56-226 đóng cờ (giải thích queue 62 → 63):** 07:23:15Z (hold 81 s), 07:24:52Z (hold 121 s — T8 nhả tay 07:26:53Z sau reboot), 07:27:08Z (hold 10 s — harness attempt 2, T8 kill khi phát hiện boot mới). Xem T8-226 LIMITS §5. File mới `cooldown-t8-round226` từ 3 chu kỳ này.

## §8. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND227_T56_LIMITS.md` (xem md5 ở .done).
- `.done`: `hidden_files/round227-t56/.done` (0 B) + `docs/PHASE9_ROUND227_T56_LIMITS.md.done` (0 B).
- Paths: `phase9-round227-t56.txt` (NUL-delimited, 2 entry: LIMITS + docs .done).
- Evidence tại `hidden_files/round227-t56/`: `POSTBOOT_PASS` (#173, 324 B / `59f7723b`), `POSTBOOT_PASS-11d65114` (#172, 315 B / `cd362ca6`), `POSTBOOT_PASS-5a83b732` (#171, 315 B / `0347e08f`), `replay-watch-227.sh` + `replay-watch-227.log` (208 poll, 2 FLAG-WRITTEN, 2 W1-SKIP-SUMMARY), `dpkg-log-1519-frozen-11d65114.log` (1519 dòng / `ddde626d`), `dpkg-log-786-frozen-ea6a7aec.log` (786 dòng / `a2caa61f`), `t5-postboot-poll0-11d65114.log` + `t5-postboot-poll0-verify-227-11d65114.log` (identical), `t5-postboot-verify-ea6a7aec.log` + `t5-postboot-repair-ea6a7aec.log` + `t5-postboot-repair-apt-ea6a7aec.log` (710 dòng) + `t5-postboot-poll1-ea6a7aec.log` + `t5-postboot-poll1-verify-227-ea6a7aec.log` (identical), `repaired-ea6a7aec` (0 B), `waiter-prune98.sh` (v1) + `waiter-prune98-v2.sh` + `waiter-prune98-v3.sh` + `waiter-prune98-v4.sh` + `waiter-prune98.log`, `prune-deleted.txt` (2 dòng rm), `prune-time.txt` (3 mốc), `prune-candidates.txt` (3 dòng prune 98), `nohup.log`, `nohup-v2.log`, `nohup-waiter-p98.log`, `nohup-waiter-p98v2.log`, `nohup-waiter-p98v3.log`, `nohup-waiter-p98v4.log`.

## §9. (q) — chuỗi đếm (theo brief + §14.2-226 (q) của parent)

T10-227 trước 263 → sau 264; điều phối-227 = 265; parent-227 trước 265 → sau 266.

**Căn cứ:** parent-226 = lần thứ 263 liên tiếp (§14.2-226 (q), parent xác minh độc lập 2 phương pháp: T10-226 trước 260 → sau 261; điều phối-226 = 262; parent-226 trước 262 → sau 263). T10-227 trước = parent-226 sau = 263. **KHÔNG dùng** §14.1 (q) của T10-226 ("257→258/259/259→260", SAI −3 — xây trên parent-225 = 257 của bản điền sẵn #31 thay vì 259 thật) **hay** bản điền sẵn #32 ("260", SAI −3) **hay** §7 của aggregate-226 (T7-226, xem F-227-T56-4).

Không push GitHub.
