# T56-225 — WATCHER / POSTBOOT / PRUNE (REDO lần 2)

## §0. Nguồn đã kiểm (04:00Z, trước khi viết)

| Nguồn | Kích thước | md5 | Kết luận |
|---|---|---|---|
| aggregate-220 | 40.370 B | `82e10b4b` | Khớp brief |
| aggregate-221 | 49.381 B | `4e2d74e6` | Khớp brief |
| aggregate-222 | 47.705 B | `1f78e6ba` | Khớp brief |
| aggregate-223 | 58.614 B | `33caa827` | Khớp brief |
| aggregate-224 (§14.2-224 bản parent) | 59.224 B | `b9a1833b` | Khớp brief |
| GAP (sau §152) | 1.540.043 B / 2.907 dòng | `da0ecc2e` | **CHẤP NHẬN theo quyết parent** — append §152 hợp pháp của T01-225 (T7-225 xác minh độc lập khớp từng byte; §150/§151 nguyên vẹn). KHÔNG khôi phục về `31b740e3`. |

Không dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết.

**Verdict: CHẤP NHẬN.** Cờ POSTBOOT #170 đã ghi, watcher-225 đang chạy, prune 96 phần 1 xong.

## §1. Redo — vì sao có lần 2

T56-225 gốc hoàn thành 03:54:22Z nhưng DỪNG trước khi viết LIMITS/.done/paths vì GAP đổi md5 lúc 03:46:48Z (`31b740e3` → `da0ecc2e`). Gốc chẩn đoán đúng: chỉ là T01-225 append §152 (khối §152 md5 `87cb99f4…` = byte-identical `section152.md`; §150/§151 nguyên vẹn; nội dung khẳng định đúng mọi điểm §14.2-224) và xin parent quyết. Parent quyết: chấp nhận GAP `da0ecc2e` làm nguồn.

Redo này dùng lại toàn bộ bằng chứng gốc trên đĩa (tự xác minh lại từng file — xem §2–§5), làm nốt 2 việc gốc chưa làm (bản sao frozen dpkg-786 + verify độc lập poll1 cho #170), rồi viết LIMITS + .done + paths. KHÔNG chạy lại postboot đã xong, KHÔNG spawn lại watcher đang chạy (pid 9747).

## §2. Watcher-225 + POSTBOOT #170 — nợ F-224-T8-5 ĐÃ TRẢ

- **Watcher-225: pid 9747, START 03:29:14Z, boot #170.** Xác minh redo 03:56:18Z: pid còn sống (elapsed 27:04 lúc đó), script `replay-watch-225.sh`, log `replay-watch-225.log` (30 dòng lúc kiểm).
- **Khoảng không-watcher 224→225 = 7.820 s** (poll cuối watcher-224 01:18:54Z → START watcher-225 03:29:14Z) — **dài nhất từng ghi**. Boot #169 (btime 1796087919 = 01:18:39Z, boot_id `07f147c2`) sống trọn 7.271 s KHÔNG có watcher/POSTBOOT nào — đúng như (h)-224 cảnh báo. Nợ F-224-T8-5 (respawn watcher + postboot sau reboot giữa đợt) ĐÃ TRẢ ở đợt này, nhưng khoảng trống 7.820 s là bài học (xem F-225-T56-2).
- **Boot #170: btime 1796095190 = 03:19:50Z, boot_id `460e2ba4-6d7e-4370-bf6e-b16fb752265e`** (xác minh độc lập redo: `/proc/stat` btime + `/proc/sys/kernel/random/boot_id` + POSTBOOT_PASS + survey T01-225 12/12 nguồn khớp). **#169 chết ~03:19:50Z, sống 7.271 s, KHÔNG BAO GIỜ được xác nhận chính thức** (không có survey T01 trong đời #169). **#170 chưa xác nhận chính thức** (chờ T01-226 / parent quyết marker 110 → 111 lúc đóng 225).
- **POSTBOOT #170 — FLAG-WRITTEN 03:51:51Z**, mode `repair-som-quyet-h`, poll=1. File `hidden_files/round225-t56/POSTBOOT_PASS`: **324 B, md5 `9aa21d05d5758af527428d8b7bac940d`** (xác minh redo). Nội dung: `boot 460e2ba4-… (btime 2026-12-01 03:19:50Z; watcher-225) — repair-som-quyet-h: dpkg 786 dong; cache 109 .deb; lists 75; postboot PASS poll1 doc lap exit 0 luc 2026-12-01T03:51:51Z; POSTBOOT_PASS moi ghi 2026-12-01T03:51:51Z poll=1 (repair-som-quyet-h); co cu c71cef72 luu POSTBOOT_PASS-c71cef72`.
- **Repair exit=0; poll1 exit=0 (hoàn tất 03:51:51Z).** Poll1: PASS wrapper K1, PASS libs (đủ 5: libevent/libEGL/libavif/libdw/libevdev), PASS GST (isomp4 + libav qua symlink → debroot), PASS apt (đủ 11 gói WebKit/GST, kể cả libevdev2) — **KẾT LUẬN: ĐỦ ĐIỀU KIỆN chạy WebKit**. Log: `t5-postboot-poll1-460e2ba4.log` (8 dòng PASS/KẾT LUẬN), `t5-postboot-repair-460e2ba4.log`, `t5-postboot-repair-apt-460e2ba4.log` (54.226 B).
- **dpkg.log 786 dòng, md5 `e2b495c7`** (đóng băng — 9 poll 03:52:21Z → 03:56:22Z cùng md5); cache 109, lists 75, gst_sys 269. Lưu ý: dpkg.log reset theo reboot (2 dòng, md5 `65f3cfcb` lúc boot #170 mới lên — T01-225 §11); repair cài gói đưa lên 786 dòng. Đây là cơ chế replay của T5, không phải số liệu bất thường.
- **Tổng thời gian trigger → cờ: 16 phút 31 s** (03:35:20Z → 03:51:51Z; #168 chỉ ~1 phút) — **F-225-T56-1**: `apt-get update` mirror cogentco.com chậm (~11 phút) + install ~5 phút.
- **Cờ cũ #168 giữ nguyên** tại `POSTBOOT_PASS-c71cef72` (324 B, md5 `8a39fd62` — xác minh redo).
- **Gate T8 đã mở:** POSTBOOT #170 đủ → T8-225 chạy được harness 6/6 (parent đã báo T8 lúc ~03:55Z; T8 tự kiểm lại file cờ trước khi chạy).

### §2.1. Verify độc lập (redo làm nốt)

- **Bản sao frozen dpkg.log:** `dpkg-log-786-frozen-460e2ba4.log` — **786 dòng, md5 đầy đủ `e2b495c709171d3fa1c227b07ede51d8`** (khớp 8 ký tự đầu `e2b495c7` của watcher). Lưu ý phương pháp: "dpkg 786 dòng" = số dòng `/var/log/dpkg.log`, KHÔNG phải `dpkg -l` (hiện 895 dòng / 890 gói `ii` — chỉ số khác, đừng nhầm).
- **Chạy lại postboot check-only độc lập 03:58:42Z:** script `apps/web/scripts/vcut-webkit-postboot-check.sh` (không tham số, đúng như watcher poll1), **exit=0**, PASS wrapper / PASS libs / PASS GST / PASS apt, KẾT LUẬN đủ điều kiện WebKit — khớp từng dòng với poll1 gốc. Log: `t5-postboot-poll1-verify-redo-460e2ba4.log`.

## §3. Prune 96 — phần 1 XONG (queue 63 → 62)

- **Phần 1 XONG:** `cooldown-t0-round182` xóa 03:34:20Z (GATE-OK lần đầu; mtime 2026-11-24 03:00:57Z, mốc 168h 2026-12-01 03:00:57Z — ĐÃ QUA mốc lúc mở đợt 225). Bằng chứng: `prune-deleted.txt` (`removed '…/vite.lock.queue/cooldown-t0-round182'`), `prune-time.txt` (`2026-12-01T03:34:20Z`), `waiter-prune96-part1.log`, `waiter-prune96-part1.sh`.
- **Queue 63 → 62 — xác minh độc lập redo:** đếm trực tiếp `vite.lock.queue/` = **62 entries, toàn `cooldown-*`** (không còn ticket/acq/rel nào đang chờ).
- **Phần 2 không spawn** (hết hạn 06:00:18Z, sau hạn cứng 05:35:51Z) — script adapt sẵn (`adapt-waiter-96.py`, `waiter-prune96-part2.sh`), **sang prune 97 (đợt 226)**.

## §4. Số đứng — xác minh độc lập từ `vite-lock-v2.log`

| Chỉ số | Giá trị | Cách xác minh |
|---|---|---|
| TICKET | 1.095 | `grep -c TICKET` |
| ACQUIRED | 1.083 | `grep -c ACQUIRED` |
| RELEASED | 1.069 | `grep -c RELEASED` |
| COOLDOWN | 509 | `grep -c COOLDOWN` |
| **STALE-LOCK** | **14** | `grep -c STALE-LOCK`; ACQ−REL = 1.083 − 1.069 = **14 ✓** |
| STALE-TICKET | 1 | `grep -c STALE-TICKET` (theo dõi riêng, không tính vào chuỗi đứng — chuẩn (o)-223) |

- **STALE đứng = 14** (chỉ STALE-LOCK), GIỮ nguyên so với đợt 224.
- Sự kiện lock cuối: `t4 ACQUIRED 00:34:01Z port=5187`, `t4 RELEASED 00:37:35Z hold_s=214` (từ đợt 224) — **không có sự kiện lock mới nào trong đợt 225 tới lúc đóng cờ**.
- Marker boot `~/.config/vcut-persistence-marker` **không đổi** (`cb7102c0`, 239 B — theo T01-225 §10).
- **(A) 59 / green-suite 87 — GIỮ** (theo sổ T56-225 gốc; không đổi trong đợt).

## §5. ENOSPC thô #170 — prefreeze, FINAL thuộc T2-225

- T01-225 (03:30:34Z): journal ENOSPC ("No space left on device", `home-assistant-ensure.service`, inotify) **8 dòng** — prefreeze.
- Redo đếm lại 03:59:11Z: `journalctl -b | grep -c 'No space left on device'` = **33 dòng** (service retry ~70 s/lần: 03:21:53Z, 03:23:03Z, 03:24:13Z, … — số đếm tăng theo thời gian, là số thô đang chạy). Mẫu: `Failed to add control inotify watch descriptor for control group /system.slice/home-assistant-ensure.service: No space left on device`.
- **Đây là số thô prefreeze, KHÔNG phải FINAL.** FINAL #170 thuộc T2-225 (đối chiếu prefreeze #169/#170 theo quy tắc đứng).

## §6. Kỷ luật W1 / DECODE — 0 vi phạm

- **W1: 0 lần ghi trong cửa** (cả gốc lẫn redo — kiểm gate trước mỗi lần ghi; log chỉ ghi ngoài cửa W1). Marker `W1-ACTIVE` vắng lúc viết LIMITS (04:00:16Z).
- **DECODE: 0 lần ghi trong cửa.** Cửa DECODE-MEASURING mở 03:33:14Z–~03:43:37Z (theo T01-225 — đã chặn append §152 ~10 phút, xử lý đúng luật); marker vắng lúc redo viết LIMITS (04:00:16Z). Mọi lần ghi của redo (frozen dpkg, log verify, LIMITS, .done, paths) đều sau khi cửa đóng + kiểm marker trước.

## §7. Findings mới

- **F-225-T56-1 — Postboot #170 chậm 16m31s (trigger → cờ):** `apt-get update` mirror cogentco.com chậm ~11 phút + install ~5 phút. #168 chỉ ~1 phút. Không ảnh hưởng kết quả (poll1 PASS), nhưng T8 phải chờ gate lâu — lần sau cân nhắc đổi mirror hoặc warm cache trước.
- **F-225-T56-2 — Khoảng không-watcher 7.820 s (dài nhất từng ghi):** watcher-224 chết cùng reboot #169 (01:18:39Z); watcher-225 chỉ START 03:29:14Z (lúc đợt 225 mở, sau khi parent spawn T56). Boot #169 sống trọn 7.271 s không watcher/POSTBOOT. Nợ quy trình: watcher đợt sau phải spawn NGAY khi đợt mở (hoặc có cơ chế respawn tự động theo reboot, không chờ T56 mở luồng).

## §8. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND225_T56_LIMITS.md` (xem md5 ở .done).
- `.done`: `hidden_files/round225-t56/.done` + `docs/PHASE9_ROUND225_T56_LIMITS.md.done`.
- Paths: `phase9-round225-t56.txt` (NUL-delimited, 1 entry: LIMITS).
- Evidence tại `hidden_files/round225-t56/`: `POSTBOOT_PASS` (324 B / `9aa21d05`), `POSTBOOT_PASS-c71cef72` (324 B / `8a39fd62`), `replay-watch-225.sh` + `replay-watch-225.log`, `dpkg-log-786-frozen-460e2ba4.log` (786 dòng / `e2b495c709…`), `t5-postboot-poll1-460e2ba4.log`, `t5-postboot-poll1-verify-redo-460e2ba4.log`, `t5-postboot-repair-460e2ba4.log`, `t5-postboot-repair-apt-460e2ba4.log`, `t5-postboot-verify-460e2ba4.log`, `prune-deleted.txt`, `prune-time.txt`, `prune-candidates.txt`, `waiter-prune96-part1.sh` + `.log`, `waiter-prune96-part2.sh`, `adapt-waiter-96.py`, `repaired-460e2ba4`, `nohup.log`, `nohup-waiter-p1.log`.

## §9. (q) — chuỗi đếm (theo brief)

T10-225 trước 254 → sau 255; điều phối-225 = 256; parent-225 trước 256 → sau 257.

Không push GitHub.
