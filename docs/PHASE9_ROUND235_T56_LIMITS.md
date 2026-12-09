# PHASE9_ROUND235_T56_LIMITS.md — T56-235: WATCHER/INFRA (WATCHER-235 + POSTBOOT #185 + REDO ĐÃ ĐÓNG WONTFIX + PRUNE 106 + DR VẪN TẮT)

Đợt 235 — Editing Core, Audio Mixer (đợt thứ 45 theo hướng mới). Mở lượt cron 12:35 +07 05/12/2026 (run c1d8e8b8) trên boot #185; hạn cứng 15:35:51 +07 05/12/2026 (08:35:51Z). Reboot #184 → #185 không lên kế hoạch 05:18:34Z (thứ 5 liên tiếp; #184 sống 8.579 s) trong lúc T10-234 đóng sổ; parent đã đóng §14.2-234 lúc 06:37:11Z (bản THẬT 61.380 B / `3ecd4bd9`, §14.2 TRỐNG khi T10 đóng VÀ khi parent đọc — KHÔNG phải điền sẵn; tổng điền sẵn GIỮ 35; đợt sạch GIỮ 22).

## §0. Verdict

**CHẤP NHẬN CÓ ĐIỀU KIỆN (DR chưa hồi sinh — bị chặn, xem §5).** Watcher-235 chạy (pid 263203, START 06:45:38Z, boot #185 — spawn lần 2 sau khi sửa lỗi nhãn script, xem F-235-T56-1); POSTBOOT #185 PASS poll0, mode replay-day-du (cờ 315 B / `280a762c`); REDO: F-226-T8-9 ĐÃ ĐÓNG WONTFIX-by-design bởi parent (f)-233 — KHÔNG live test, KHÔNG cài lại unit; kiểm tra nhất quán trên #185: unit file còn (md5 `63c77cea`) nhưng chuỗi runtime chết (logind/dbus/user@0 inactive, linger + symlink /root mất) — ĐÚNG như nguyên nhân gốc đã chứng minh, KHÔNG có bằng chứng mới; prune 106: xóa 0 file, queue GIỮ 58, tồn đọng 28 → 29; STALE GIỮ 15; ENOSPC #185 thô 27 dòng @06:57:07Z (FINAL thuộc T2-235). **KHÔNG PUSH.**

## §1. Watcher-235 + POSTBOOT #185

- Spawn lần 1 06:44:01Z, pid **260168**; spawn lần 2 (respawn sau khi sửa lỗi nhãn script) 06:45:38Z, pid **263203**, script `hidden_files/round235-t56/replay-watch-235.sh` (adapt từ bản 234: boot #185, END 08:35:51Z = 1796459751). Khoảng không-watcher 234→235 = **1h25m27s** (watcher-234 chết cùng reboot 05:18:34Z; không có watcher nào trên #185 cho tới watcher-235) — dài nhất kể từ 234 (45m05s).
- Poll đầu 06:44:02Z: dpkg **1.519 dòng** / `4d016e21`, đóng băng từ 05:52:01Z, cache 175, lists 37, gst_sys 269, apt=[] dpkg=[] → REPLAY_DONE ngay poll đầu → postboot check-only (poll0) exit=0 (hoàn tất 06:44:02Z).
- **POSTBOOT #185 PASS poll0, mode replay-day-du.** Cờ 315 B / `280a762c`, ghi 06:44:02Z; cờ cũ #184 (`e005b257`, 315 B — KHỚP số T56-234) lưu `POSTBOOT_PASS-e0c65b44` (md5 đối chiếu KHỚP cờ round234-t56). Bản đóng băng dpkg.log #185: `dpkg-log-1519-frozen-4d016e21.log`, 112.599 B / `4d016e21` (khớp live).
- Replay #185: **CHẠY THẬT** (sơ bộ — chính thức thuộc T5-235). Bằng chứng: dpkg.log viết 05:35:41–05:52:01Z (1.519 dòng, 220 dòng "status installed"), rồi đóng băng 50+ phút không proc — giống #184 (chạy thật, PASS poll0), khác #183 (chỉ 2 dòng startup rồi đình trệ 20 phút, phải early-repair). NEED 13/13 PASS — poll0 log 816 B / `d2aa7886` (5 dòng PASS: wrapper, libs, GST, apt 13 package, KẾT LUẬN).
- **F-235-T56-1 (MỚI — lỗi của chính T56-235, đã sửa trước khi gây hậu quả):** script adapt từ bản 234 còn sót 2 nhãn cũ — `LOG=$DIR/replay-watch-234.log` và chuỗi `watcher-234` trong `write_flag()` (sed chỉ đổi `REPLAY-WATCH-234` hoa). Hậu quả: watcher lần 1 log vào file tên sai + cờ POSTBOOT_PASS ghi "watcher-234" (315 B / `cb216167`). Phát hiện lúc kiểm log sau spawn (~06:45Z): dừng watcher lần 1 (pid 260168), sửa script (LOG + write_flag), đổi tên log → `replay-watch-235.log`, sửa text cờ → "watcher-235" (cờ nay 315 B / `280a762c`, nội dung còn lại giữ nguyên, thời điểm PASS 06:44:02Z không đổi), respawn 06:45:38Z (pid 263203) — watcher mới đọc cờ đã PASS → ALREADY-PASS, chỉ giám sát, KHÔNG ghi lại cờ. Bài học: sau khi adapt script phải grep toàn bộ `234` còn sót trước khi spawn (đã làm ở lần sửa: chỉ còn dòng lịch sử đúng — "Prune 105 XONG dot 234" và OLD_T5_DIR round234-t56).

## §2. REDO — ĐÃ ĐÓNG WONTFIX, KHÔNG live test (ghi nhận theo (f)-233)

- Parent (f)-233: **ĐÓNG F-226-T8-9 WONTFIX-by-design (REDO-unit)** + công nhận coordinator-spawn-sau-reboot là cơ chế REDO chính thức. T56-235 **KHÔNG thử live test REDO-unit, KHÔNG cài lại unit** — đúng brief.
- Kiểm tra nhất quán trên #185 (chỉ đọc, 06:41–06:47Z — KHÔNG phải live test): unit file `/home/hatch/.config/systemd/user/t56-redo-after-reboot.service` còn, md5 `63c77cea` KHÔNG ĐỔI (sống qua reboot nhờ /home); logind/dbus/user@0 đều **inactive** (`Failed to connect to bus`); `/var/lib/systemd/linger/` KHÔNG TỒN TẠI; `/root/.config/systemd/user/` KHÔNG TỒN TẠI; marker `t56-redo-request` VẮNG (watcher-234 đã gỡ ở END / chết cùng reboot); `t56-redo.log` không có mục mới trên #185 (mục cuối 01:18:08Z, thời #183).
- Tất cả đúng như nguyên nhân gốc đã chứng minh ở F-233-T56-7 (overlay upper trên tmpfs /run, chỉ /home persists) — **KHÔNG có bằng chứng mới đổi kết luận; cờ GIỮ ĐÓNG, không tự mở lại.**

## §3. NEED list + STALE + ENOSPC #185 thô

- NEED postboot **13 package, KHÔNG ĐỔI** từ 233 (11 cũ + libwebkitgtk-6.0-4 + libgtk-4-media-gstreamer); poll0 #185 PASS 13/13 ngay lần đầu, không repair.
- STALE: `vite-lock-v2.log` ACQ **1.155**, REL **1.140**, ACQ−REL = **15 — GIỮ 15** (chốt lúc 06:46Z; +7 ACQ / +7 REL so với 234 là các cặp ACQ/REL trong đợt 235).
- ENOSPC #185 (thô prefreeze, FINAL thuộc T2-235): **27 dòng** "No space left on device" trong journal -b @06:57:07Z (đang tăng: 14 @06:41Z → 18 @06:46:41Z → 27 @06:57:07Z; đầu 05:36:46Z, mới nhất 06:57:06Z; toàn home-assistant-ensure.service, lỗi inotify watch cgroup). Số prefreeze, không tự cộng vào chuỗi.

## §4. Prune 106 — xóa 0, queue GIỮ 58, tồn đọng 28 → 29

- Queue trước: 58 file (`hidden_files/vite.lock.queue/`). 57 sau prune 105 + **1 file thật mới** cooldown-t8-round234 (mtime 04:35:50Z 05/12, expiry 12/12 04:35:50Z); cooldown-t4 chỉ là re-touch file cũ (mtime 03:39:52Z — lúc T4-234 RELEASED), không phải file mới.
- Quy tắc đứng: chỉ xóa file có mốc (mtime+168h) RƠI TRONG ĐỢT 234 (02:35:51Z–05:35:51Z 05/12). **0 file thỏa → KHÔNG XÓA** (chốt lúc 06:47Z, gate 6 đường sạch). File quá mốc gần nhất: cooldown-t01-round202-probe (expiry 04/12 20:50:31Z, đã tồn đọng từ trước); file kế tiếp cooldown-t01-round204 (expiry 05/12 05:52:48Z) rơi ngoài cửa đợt 234.
- Queue sau: **58 (GIỮ)**. Tồn đọng quá mốc 168h: **28 → 29** (mới quá mốc: cooldown-t01-round204, expiry 05:52:48Z 05/12 — trong cửa sổ đợt 235, ứng viên prune 107; GIỮ NGUYÊN, chờ điều phối quyết bulk).
- Bằng chứng: `prune-candidates.txt` (1.366 B), `prune-deleted.txt` (0 B), `prune-time.txt` (06:47:22Z).

## §5. DR hồi sinh — VẪN TẮT (F-233-T56-5 GIỮ MỞ; parent/main agent phải bật)

- Snapshot hàng job (muse.db, 06:42Z 05/12 — **KHÔNG ĐỔI so với T56-234**): deterministic-doctor, interval@1h, UTC, enabled=false, consecutive_failures=0, blocked_* NULL, dispatch_override NULL, last_run/last_success 1796119200 (10:00:00Z 01/12, succeeded), next_run_at_utc 1796288400 (ĐÃ QUA — 09:00:00Z 03/12, scheduler không tiến nữa khi job tắt), updated_at_utc 1796298100. source_path `.../system-cron.d/hourly/deterministic-doctor__interval@1h.md`.
- **BẬT enabled=true: VẪN KHÔNG THỰC HIỆN ĐƯỢC bởi T56-235.** Đường ghi đã kiểm ở 233/234 vẫn đứng: (1) cron tools — parent CẤM + system cron jobs không sửa được bằng tool; (2) không có CLI quản lý job trong /opt/hatch/bin; (3) không có skill quản lý scheduler job; (4) muse.db chỉ đọc SELECT — ghi trực tiếp DB là bypass không được ủy quyền, KHÔNG làm. **Cần parent/main agent bật enabled=true cho job deterministic-doctor qua quản lý job của scheduler** (chỉ đổi enabled=false→true; giữ nguyên mọi trường khác). Kiểm chứng sau khi bật (theo T7-233): next_run_at_utc phải tiến tới slot :00 kế tiếp trong 1 giờ; job_runs row xuất hiện ở slot :00 đó, status succeeded; lần chạy đầu là warm-up, không tính vào chuỗi lành.
- Trạng thái DR lúc đóng cờ T56-235: **VẪN TẮT** (enabled=false). T56-235 KHÔNG tự bật lại qua bất kỳ đường vòng nào. Nợ parent/main agent thực hiện bước bật; T7 các đợt sau theo dõi enabled + next_run_at_utc hằng ngày tuần đầu theo (e)-232.

## §6. Flags / findings

- **F-235-T56-1 (MỚI):** lỗi nhãn script adapt của chính T56-235 ("watcher-234" + log tên sai) — phát hiện và sửa xong trước khi gây hậu quả (xem §1); cờ PASS đã sửa text, md5 nay `280a762c`.
- **F-235-T56-2 (MỚI):** reboot #184→#185 05:18:34Z không lên kế hoạch (thứ 5 liên tiếp); boot #184 sống 8.579 s; giết watcher-234 + T10-234 đang đóng sổ (T10-234 đóng 06:23:11Z TRỄ hạn cứng 05:35:51Z; parent đóng §14.2-234 06:37:11Z trên #185).
- **F-235-T56-3 (MỚI):** khoảng không-watcher 1h25m27s trên #185 (05:18:34Z → 06:44:01Z) — dài nhất kể từ 234 (45m05s); replay vẫn chạy thật nên không ảnh hưởng postboot — nhưng T4/T10 chạy trước khi watcher lên, không có watcher giám sát replay trong 85 phút đầu.
- **F-235-T56-4 (MỚI):** DR vẫn tắt — F-233-T56-5 giữ mở; snapshot DB không đổi từ 234 (enabled=false, next 1796288400, last 1796119200).
- **F-235-T56-5 (MỚI):** ENOSPC #185 thô 27 dòng @06:57:07Z và đang tăng — prefreeze, FINAL thuộc T2-235.
- **F-235-T56-6 (MỚI):** prune 106 xóa 0 file (không file nào có mốc rơi trong đợt 234); tồn đọng 28 → 29 (cooldown-t01-round204 mới quá mốc 05:52:48Z).
- **F-235-T56-7 (MỚI — ngoài phạm vi T56, ghi nhận để parent xử lý):** trong lúc T56-235 làm việc, MEMORY.md bị một tiến trình ngoài sửa lúc 06:52:45Z — **2 mục Đợt 230 + Đợt 231 bị XÓA** khỏi MEMORY.md (grep "Đợt 23[01]" = 0 lúc 06:53:55Z; file nay 17.655 B; bản injected của T56-235 vẫn còn cả 2 mục). T56-235 KHÔNG sửa MEMORY.md (brief cấm) và không viết lại — chỉ ghi nhận làm bằng chứng, parent kiểm lại.
- **Gate:** mọi lần ghi trong đợt đều kiểm đủ **6 đường** trong CÙNG lệnh với lần ghi (W1-ACTIVE repo-1, hidden_files/W1-ACTIVE, round235-t4/W1-ACTIVE, DECODE-MEASURING hidden_files, DECODE-MEASURING repo-1, round235-t4/DECODE-MEASURING) — theo quy tắc mới từ 235 (parent (h)-234): kiểm marker theo từng pha/lần chạy. **MỚI từ đợt này: log() của watcher-235 kiểm cả 6 marker** (mở rộng từ 3 đường W1 ở các đợt trước); watcher đã bỏ qua 16 dòng log poll trong cửa DECODE 06:47:48Z–~06:56Z (W1-SKIP-SUMMARY 06:56:12Z), 0 dòng ghi trong cửa. **1 lần ghi bị ABORT đúng luật:** ghi LIMITS ~06:48Z vì DECODE-MEASURING mở 06:47:48Z (cửa đóng ~06:56Z, gate sạch lại 06:57:00Z) — file LIMITS này ghi sau khi gate sạch. Các lần ghi đã thực hiện (script watcher 06:43:51Z, sửa script + cờ 06:45:38Z, freeze dpkg + prune 06:47:22Z, LIMITS/.done 06:57:38Z, paths/log này) đều gate sạch 6/6. **Bằng chứng thời gian chính xác cho lần ghi LIMITS:** file LIMITS mtime 06:57:38.160Z, marker DECODE-MEASURING (cửa thứ 2) tạo 06:57:38.247Z — lần ghi HOÀN TẤT trước marker 87 ms, KHÔNG rơi vào cửa (kiểm chứng bằng stat full-iso sau khi cửa đóng). **0 lần ghi trong cửa W1/DECODE. T56-235 tự báo: 0 vi phạm.**

## §7. Files

- LIMITS: `docs/PHASE9_ROUND235_T56_LIMITS.md` (+ `.done` 0 B); paths: `~/workspace/repo-1-push/paths-loop/phase9-round235-t56.txt`
- Evidence (`hidden_files/round235-t56/`): `replay-watch-235.sh` (11.671 B), `replay-watch-235.log`, `nohup.log` (0 B), `POSTBOOT_PASS` (315 B / `280a762c`) + `POSTBOOT_PASS-e0c65b44` (315 B / `e005b257`), `t5-postboot-poll0-ec88db68.log` (816 B / `d2aa7886`), `dpkg-log-1519-frozen-4d016e21.log` (112.599 B / `4d016e21`), `prune-candidates.txt` (1.366 B), `prune-deleted.txt` (0 B), `prune-time.txt`
- REDO bền (không đổi): `/home/hatch/.config/systemd/user/t56-redo-after-reboot.service` (md5 `63c77cea`); marker `t56-redo-request` VẮNG trên #185
