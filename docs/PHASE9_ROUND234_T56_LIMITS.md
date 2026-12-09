# PHASE9_ROUND234_T56_LIMITS.md — T56-234: WATCHER/INFRA (WATCHER-234 + POSTBOOT #184 + REDO ĐÃ ĐÓNG WONTFIX + PRUNE 105 + DR VẪN TẮT)

Đợt 234 — Editing Core, Audio Mixer (đợt thứ 44 theo hướng mới). Mở lượt cron 09:35 +07 05/12/2026 trên boot #184; hạn cứng 12:35:51 +07 05/12/2026 (05:35:51Z). Reboot #183 → #184 không lên kế hoạch 02:55:35Z (thứ 4 liên tiếp; #183 sống 7.620 s) trong lúc T10-233 đóng sổ.

## §0. Verdict

**CHẤP NHẬN CÓ ĐIỀU KIỆN (DR chưa hồi sinh — bị chặn, xem §5).** Watcher-234 chạy (pid 148234, START 03:40:40Z, boot #184); POSTBOOT #184 PASS poll0, mode replay-day-du (cờ 315 B / `e005b257`); REDO: F-226-T8-9 ĐÃ ĐÓNG WONTFIX-by-design bởi parent (f)-233 — KHÔNG live test, KHÔNG cài lại unit; kiểm tra nhất quán trên #184: unit file còn (md5 `63c77cea`) nhưng chuỗi runtime chết (logind/dbus/user@0 inactive, linger + symlink /root mất) — ĐÚNG như nguyên nhân gốc đã chứng minh, KHÔNG có bằng chứng mới; prune 105: xóa 2 file, queue 59 → 57, tồn đọng 30 → 28; STALE GIỮ 15; ENOSPC #184 thô 37 dòng @03:42:07Z (FINAL thuộc T2-234). **KHÔNG PUSH.**

## §1. Watcher-234 + POSTBOOT #184

- Spawn 03:40:40Z, pid **148234**, script `hidden_files/round234-t56/replay-watch-234.sh` (adapt từ bản 233: boot #184, END 05:35:51Z = 1796448951). Khoảng không-watcher 233→234 = **45m05s** (watcher-233 chết cùng reboot 02:55:35Z; không có watcher nào trên #184 cho tới watcher-234).
- Poll đầu 03:40:40Z: dpkg **1.519 dòng** / `e0c58b0b`, đóng băng từ 03:00:05Z, cache 175, lists 37, gst_sys 269, apt=[] dpkg=[] → REPLAY_DONE ngay poll đầu → postboot check-only (poll0) exit=0 (hoàn tất 03:40:40Z).
- **POSTBOOT #184 PASS poll0, mode replay-day-du.** Cờ 315 B / `e005b257`, ghi 03:40:40Z; cờ cũ #183 (c934e821, 324 B / `d27b4276` — KHỚP số T56-233) lưu `POSTBOOT_PASS-c934e821`. Bản đóng băng dpkg.log #184: `dpkg-log-1519-frozen-e0c65b44.log`, 112.599 B / `e0c58b0b` (khớp live).
- Replay #184: **CHẠY THẬT** (sơ bộ — chính thức thuộc T5-234). Bằng chứng: dpkg.log viết 02:56:20–03:00:05Z (1.519 dòng, 220 dòng "status installed"), rồi đóng băng 40+ phút không proc — khác #183 (chỉ 2 dòng startup rồi đình trệ 20 phút, phải early-repair). NEED 13/13 PASS — xác minh độc lập 2 lần: postboot check-only chạy tay exit=0 lúc ~03:27Z (trước khi spawn watcher) + poll0 của watcher 03:40:40Z.

## §2. REDO — ĐÃ ĐÓNG WONTFIX, KHÔNG live test (ghi nhận theo (f)-233)

- Parent (f)-233: **ĐÓNG F-226-T8-9 WONTFIX-by-design (REDO-unit)** + công nhận coordinator-spawn-sau-reboot là cơ chế REDO chính thức. T56-234 **KHÔNG thử live test REDO-unit, KHÔNG cài lại unit** — đúng brief.
- Kiểm tra nhất quán trên #184 (chỉ đọc, 03:43Z — KHÔNG phải live test): unit file `/home/hatch/.config/systemd/user/t56-redo-after-reboot.service` còn, md5 `63c77cea` KHÔNG ĐỔI (sống qua reboot nhờ /home); logind/dbus/user@0 đều **inactive**; `/var/lib/systemd/linger/` KHÔNG TỒN TẠI; `/root/.config/systemd/user/` KHÔNG TỒN TẠI; marker `t56-redo-request` VẮNG (watcher-233 đã gỡ ở END / chết cùng reboot).
- Tất cả đúng như nguyên nhân gốc đã chứng minh ở F-233-T56-7 (overlay upper trên tmpfs /run, chỉ /home persists) — **KHÔNG có bằng chứng mới đổi kết luận; cờ GIỮ ĐÓNG, không tự mở lại.**

## §3. NEED list + STALE + ENOSPC #184 thô

- NEED postboot **13 package, KHÔNG ĐỔI** từ 233 (11 cũ + libwebkitgtk-6.0-4 + libgtk-4-media-gstreamer); poll0 #184 PASS 13/13 ngay lần đầu, không repair.
- STALE: `vite-lock-v2.log` ACQ **1.148**, REL **1.133**, ACQ−REL = **15 — GIỮ 15** (chốt lúc 03:42Z; lúc T4 attempt3 giữ lock 03:35:50–03:39:52Z số tạm 16, sau RELEASED 03:39:52Z về 15; +10 ACQ / +10 REL so với 233 là các cặp ACQ/REL của T4 đợt 234).
- ENOSPC #184 (thô prefreeze, FINAL thuộc T2-234): **37 dòng** "No space left on device" trong journal -b @03:42:07Z (đang tăng: 25 @~03:28Z → 32 @03:35:56Z → 37 @03:42:07Z; đầu 02:57:24Z; toàn home-assistant-ensure.service, lỗi inotify watch cgroup). Số prefreeze, không tự cộng vào chuỗi.

## §4. Prune 105 — xóa 2, queue 59 → 57, tồn đọng 30 → 28

- Queue trước: 59 file (`vite.lock.queue/`). 58 sau prune 104 + **1 file thật mới** cooldown-t8-round233 (birth 02:09:51Z, mtime 02:24:24Z); cooldown-t4 chỉ là re-touch file cũ (birth 15/11, mtime 03:39:52Z — lúc T4 RELEASED), không phải file mới.
- Quy tắc đứng: chỉ xóa file có mốc (mtime+168h) RƠI TRONG ĐỢT 233 (23:35:51Z 04/12–02:35:51Z 05/12). **2 file thỏa → XÓA** (03:42:34Z, gate 6 đường sạch): cooldown-t01-round203 (mtime 27/11 23:59:39Z, expiry 04/12 23:59:39Z), cooldown-t8-round203 (mtime 28/11 01:23:14Z, expiry 05/12 01:23:14Z).
- Queue sau: **57**. Tồn đọng quá mốc 168h: **30 → 28** (GIỮ NGUYÊN, chờ điều phối quyết bulk).
- Bằng chứng: `prune-candidates.txt` (1.245 B), `prune-deleted.txt` (43 B), `prune-time.txt` (03:42:34Z).

## §5. DR hồi sinh — VẪN TẮT (F-233-T56-5 GIỮ MỞ; parent/main agent phải bật)

- Snapshot hàng job (muse.db, 03:32Z 05/12 — **KHÔNG ĐỔI so với T56-233**): deterministic-doctor, interval@1h, UTC, enabled=false, consecutive_failures=0, blocked_* NULL, dispatch_override NULL, last_run/last_success 1796119200 (10:00:00Z 01/12, succeeded), next_run_at_utc 1796288400 (ĐÃ QUA — 09:00:00Z 03/12, scheduler không tiến nữa khi job tắt), updated_at_utc 1796298100. source_path `.../system-cron.d/hourly/deterministic-doctor__interval@1h.md` (file VẮNG), source_hash "".
- Bảo vệ đồng bộ XÁC MINH LẠI 03:32Z: 26 job nguồn system-cron.d — **25 job enabled=true VẪN CHẠY** (last_run tươi, vd feed-pulse-09 1796438514 = 02:41:54Z), CHỈ deterministic-doctor tắt — dù toàn bộ thư mục system-cron.d vắng. → File nguồn vắng KHÔNG tắt job; hàng job là định nghĩa duy nhất có hiệu lực. KHÔNG tạo lại file nguồn.
- **BẬT enabled=true: VẪN KHÔNG THỰC HIỆN ĐƯỢC bởi T56-234.** Đường ghi đã kiểm ở 233 vẫn đứng: (1) cron tools — parent CẤM + system cron jobs không sửa được bằng tool; (2) không có CLI quản lý job trong /opt/hatch/bin; (3) không có skill quản lý scheduler job; (4) muse.db chỉ đọc SELECT — ghi trực tiếp DB là bypass không được ủy quyền, KHÔNG làm. **Cần parent/main agent bật enabled=true cho job deterministic-doctor qua quản lý job của scheduler** (chỉ đổi enabled=false→true; giữ nguyên mọi trường khác). Kiểm chứng sau khi bật (theo T7-233): next_run_at_utc phải tiến tới slot :00 kế tiếp trong 1 giờ; job_runs row xuất hiện ở slot :00 đó, status succeeded; lần chạy đầu là warm-up, không tính vào chuỗi lành.
- Trạng thái DR lúc đóng cờ T56-234: **VẪN TẮT** (enabled=false). T56-234 KHÔNG tự bật lại qua bất kỳ đường vòng nào. Nợ parent/main agent thực hiện bước bật; T7 các đợt sau theo dõi enabled + next_run_at_utc hằng ngày tuần đầu theo (e)-232.

## §6. Flags / findings

- **F-234-T56-1 (MỚI):** reboot #183→#184 02:55:35Z không lên kế hoạch (thứ 4 liên tiếp); boot #183 sống 7.620 s; giết watcher-233 + T10-233 đang đóng sổ (không lần ghi nào của T10 đang chạy, theo log-233).
- **F-234-T56-2 (MỚI):** replay #184 chạy thật, POSTBOOT PASS poll0 không cần repair — khác #183 phải early-repair (2 dòng startup rồi đình trệ 20 phút).
- **F-234-T56-3 (MỚI):** DR vẫn tắt — F-233-T56-5 giữ mở; snapshot DB không đổi từ 233 (enabled=false, next 1796288400, last 1796119200).
- **F-234-T56-4 (MỚI):** ENOSPC #184 thô 37 dòng @03:42:07Z và đang tăng — prefreeze, FINAL thuộc T2-234.
- **F-234-T56-5 (MỚI):** khoảng không-watcher 45m05s trên #184 (02:55:35Z → 03:40:40Z); replay vẫn chạy thật nên không ảnh hưởng postboot — nhưng T4 attempt1/2 chạy trước khi watcher lên, không có watcher giám sát replay trong 45 phút đầu.
- **F-234-T56-6 (MỚI):** 2 lần ghi bị ABORT đúng luật vì gate mở — lần 1: script watcher ~03:29Z vì W1a mở 03:28:29Z (T4-234 attempt1–3); lần 2: ghi LIMITS ~03:44Z vì DECODE-MEASURING mở 03:44:18Z (P3 pass smoke/long; cửa đóng ~03:53Z). Gate hoạt động đúng thiết kế, 0 vi phạm (xem §7).
- **Gate:** mọi lần ghi trong đợt đều kiểm đủ **6 đường** trong CÙNG lệnh với lần ghi (W1-ACTIVE repo-1, hidden_files/W1-ACTIVE, round234-t4/W1-ACTIVE, DECODE-MEASURING hidden_files, DECODE-MEASURING repo-1, round234-t4/DECODE-MEASURING). 2 lần ghi bị abort đúng luật (script watcher ~03:29Z, W1a; LIMITS ~03:44Z, DECODE); các lần ghi đã thực hiện (spawn 03:40:40Z, freeze+prune 03:42:34Z, LIMITS/.done/paths/log) đều gate sạch 6/6. Watcher log() 0 lần skip W1 tới lúc đóng cờ (khởi động sau khi W1 đóng). **0 lần ghi trong cửa W1/DECODE. T56-234 tự báo: 0 vi phạm.**

## §7. Files

- LIMITS: `docs/PHASE9_ROUND234_T56_LIMITS.md` (+ `.done` 0 B); paths: `~/workspace/repo-1-push/paths-loop/phase9-round234-t56.txt`
- Evidence (`hidden_files/round234-t56/`): `replay-watch-234.sh` (11.234 B / `4856c6ad`), `replay-watch-234.log`, `nohup.log` (0 B), `POSTBOOT_PASS` (315 B / `e005b257`) + `POSTBOOT_PASS-c934e821` (324 B / `d27b4276`), `t5-postboot-poll0-e0c65b44.log` (816 B / `674d2364`), `dpkg-log-1519-frozen-e0c65b44.log` (112.599 B / `e0c58b0b`), `prune-candidates.txt` (1.245 B), `prune-deleted.txt` (43 B), `prune-time.txt`
- REDO bền (không đổi): `/home/hatch/.config/systemd/user/t56-redo-after-reboot.service` (md5 `63c77cea`); marker `t56-redo-request` VẮNG trên #184
