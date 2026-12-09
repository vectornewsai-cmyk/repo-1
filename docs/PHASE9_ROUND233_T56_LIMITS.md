# PHASE9_ROUND233_T56_LIMITS.md — T56-233: WATCHER/INFRA (WATCHER-233 + POSTBOOT #183 + POSTBOOT #181/#182 TỪ HỒ SƠ ĐÓNG BĂNG + REDO NGUYÊN NHÂN GỐC + PRUNE 104 + DR HỒI SINH — BỊ CHẶN)

Đợt 233 — Editing Core, Audio Mixer (đợt thứ 43 theo hướng mới). Mở lượt cron 06:35 +07 05/12/2026 (run c2d2b185). Hạn cứng 09:35:51 +07 05/12/2026 (02:35:51Z). Boot #182 lúc mở (bcc1b226, btime 1796427596 = 23:39:56Z) → REBOOT KHÔNG LÊN KẾ HOẠCH 00:48:35Z → boot #183 (c934e821, btime 1796431715).

## §0. Verdict

**CHẤP NHẬN CÓ ĐIỀU KIỆN (DR chưa hồi sinh — bị chặn, xem §5).** Watcher-233 chạy (pid 14350, START 01:10:04Z, boot #183); POSTBOOT #183 PASS poll1 sau repair-sớm (cờ 324 B / `d27b4276`, mode repair-som-quyet-h); POSTBOOT #181 + #182 = UNDETERMINED (từ hồ sơ đóng băng — không poll, không dpkg freeze); REDO: live test THẤT BẠI lần 5 (reboot #182→#183 00:48:35Z) — NGUYÊN NHÂN GỐC ĐÃ CHỨNG MINH (overlay upper trên tmpfs /run, chỉ /home persists); NEED list postboot 11 → 13 package (thêm 2 WebKitGTK — lỗ T5-232, đã PASS poll1); prune 104: 0 file xóa, queue GIỮ 58, tồn đọng 21 → 29; STALE GIỮ 15; ENOSPC #183 thô prefreeze 59 dòng @01:18:57Z (FINAL thuộc T2-233). **KHÔNG PUSH.**

## §1. Watcher-233 + POSTBOOT #183

- Spawn 01:10:04Z, pid **14350**, script `hidden_files/round233-t56/replay-watch-233.sh` (adapt từ bản 232: boot #183, END 02:35:51Z = 1796438151). Khoảng không-watcher 232→233 = **15h27m04s** (watcher-232 chết theo reboot 09:43:00Z 04/12; không có watcher nào trên #181/#182 cho tới watcher-233).
- Poll đầu 01:10:04Z: dpkg 2 dòng / `cf7d7f27`, đóng băng từ 00:49:28Z, cache 0, lists 5, gst_sys 0, apt=[] dpkg=[] → replay hệ thống CHƯA chạy thật trên #183 (chỉ 2 dòng startup 00:49:28Z) → EARLY-REPAIR TRIGGER ngay (boot_age 1289 s, frozen 1236 s).
- Verify form-B check-only exit=1 (01:10:04Z) → --repair chạy (apt-get update pid 14525 ~01:10–01:17Z, rồi install) → poll1 sau repair exit=0 (hoàn tất 01:21:23Z): dpkg 889 dòng, cache 123, lists 75, gst_sys 269.
- **POSTBOOT #183 PASS poll1, mode repair-som-quyet-h.** Cờ 324 B / `d27b4276`, ghi 01:21:24Z; cờ cũ #180 (e94fd474) lưu `POSTBOOT_PASS-e94fd474`. Bản đóng băng dpkg.log #183: `dpkg-log-889-frozen-c934e821.log`, 67.503 B / `6784a76f` (khớp live). Poll sau đó ổn định (889 dòng, md5 `6784a76f`, gst 269, không apt/dpkg proc).
- Replay #183: HỆ THỐNG KHÔNG ĐẦY ĐỦ, watcher repair bù (sơ bộ — chính thức thuộc T5-234). Bằng chứng: hệ thống chỉ viết 2 dòng startup rồi đình trệ 20 phút (00:49:28Z–01:10:04Z, không proc); repair cài bù lên 889 dòng, đủ NEED 13.

## §2. POSTBOOT #181 + #182 — từ hồ sơ đóng băng (UNDETERMINED)

### #182 (chết 00:48:35Z, sống 2.919 s)

- Bằng chứng đóng băng: dpkg.log sóng-1: **1.694 dòng, 23:41:46Z–00:20:50Z**, đóng băng 00:20:50Z–00:48:35Z (28 phút, không proc) — T56-233 đọc trực tiếp 00:48Z (trước reboot); cả 2 gói WebKitGTK đã cài trên #182 (dpkg -l 00:48Z: libwebkitgtk-6.0-4 2.52.6 ii, libgtk-4-media-gstreamer 4.14.5 ii); P2/P3 chạy probe WebKit thật trên #182 (pan233a/b/c 00:43–00:45Z, tsc-suite233.log, probe longA — đều trên #182).
- NHƯNG: không watcher nào trên #182, không poll postboot, không dpkg freeze, không đếm GST/NEED → **POSTBOOT #182 = UNDETERMINED (fail-closed, chính thức).** Bằng chứng trên chỉ nói replay sóng-1 đã chạy + WebKit hoạt động, không thay thế poll.

### #181 (chết 23:39:56Z, sống 50.216 s)

- Bằng chứng đóng băng: T9-232 daemon chạy trên #181 09:59:04Z–10:41:22Z (43 mẫu/sampler; RAM min 429.604 kB; ENOSPC 14→48; B2 128 spike; E-247 suýt chạm 99,09% @10:29:06Z); P3/P4 harness 55/56 ×3 trên #181 (WebKit hoạt động); T4 yên attempt2/3 không chạy (gate không mở lại).
- NHƯNG: không watcher, không dpkg freeze, không poll postboot → **POSTBOOT #181 = UNDETERMINED (fail-closed, chính thức).**

## §3. REDO — live test THẤT BẠI lần 5 + NGUYÊN NHÂN GỐC ĐÃ CHỨNG MINH

### 3a. Live test #5: reboot #182→#183 00:48:35Z — THẤT BẠI

- Unit không kích hoạt: `t56-redo.log` 0 dòng mới sau 09:27:58Z (dòng cuối vẫn là test B đợt 232); watcher không respawn (không watcher nào chạy trên #183 cho tới khi T56-233 spawn tay 01:10:04Z); marker lúc reboot vẫn trỏ round232 (END 1796384151 đã qua) — script REDO nếu chạy cũng sẽ thấy END quá hạn và xóa marker.
- Cơ chế lúc reboot: trên #182, logind/dbus/user@0 đều CHƯA BAO GIỜ được start tay (T56-232 chỉ start trên #180; #181/#182 không có T56 nào start lại), linger /var đã reset, symlink /root đã mất (xác minh 00:40Z: `/root/.config/systemd/user/` KHÔNG TỒN TẠI). Không có bất kỳ mắt xích nào còn đứng lúc reboot → thất bại lần 5 là tất yếu, không phải bất ngờ.

### 3b. Nguyên nhân gốc — CHỨNG MINH ở mức filesystem (F-233-T56-7)

- `/` là overlay với upperdir=`/run/hatch/overlay/upper`; /run là tmpfs → toàn bộ lớp ghi của rootfs nằm trên tmpfs, bị xóa ở mỗi reboot. /home, /root, /etc, /var đều cùng device 42 (overlay) — không có mount riêng cho /home; /home persists nhờ host khôi phục (hành vi đã chứng minh: file /home sống qua 3 reboot #180→#181→#182→#183, file /etc//var//root mất).
- Hệ quả: KHÔNG CÓ thay đổi nào ngoài /home có thể sống qua reboot trên VM này — unit /etc, enable-symlink /root, linger /var, enable logind/dbus, crontab đều vô nghĩa về lâu dài. 4 mắt xích gãy của F-232-T56-7 chỉ là 4 triệu chứng của MỘT sự thật cấu trúc này.
- Kết luận: REDO-dạng-systemd-unit KHÔNG THỂ tự kích hoạt sau reboot trên VM này — không phải do cấu hình sai mà do kiến trúc VM. Cơ chế duy nhất bền là trigger ngoài VM: scheduler/parent phát hiện boot mới và spawn lại watcher (đúng cách watcher-233 đã được spawn đợt này). Đề xuất parent: ĐÓNG F-226-T8-9 theo hướng WONTFIX-by-design (REDO-unit) và công nhận coordinator-spawn-sau-reboot là cơ chế REDO chính thức; giữ script `t56-redo-after-reboot.sh` + unit làm công cụ spawn tay (đã chứng minh chạy đúng khi chuỗi được start tay — xem §3c).

### 3c. Chuỗi start tay trên #183 — KHÔI PHỤC + kiểm thử PASS 2/2 (01:17:37Z–01:18:10Z)

- logind/dbus/user@0: start tay 01:17:37Z, nay active (cả 3). Linger: enable-linger root OK (`/var/lib/systemd/linger/root` có). Symlink /root tái tạo + enable OK (is-enabled → enabled; symlink default.target.wants tạo).
- Lưu ý kỹ thuật: `systemctl --user` cần `XDG_RUNTIME_DIR=/run/user/0` + `DBUS_SESSION_BUS_ADDRESS=unix:path=/run/user/0/bus` (shell exec không có sẵn — lần thử đầu fail "No medium found", lần 2 với env thì OK). Ghi lại cho đời sau.
- Test A — unit start 01:18:06Z: log `REDO-SAME-BOOT boot=c934e821 (khong doi) — khong spawn` — đúng (cùng boot, không spawn sai). Test B — guard 01:18:08Z (marker tạm BOOT8=deadbeef): log `REDO-ALREADY-RUNNING watcher dang chay — khong spawn` — đúng (boot đổi nhưng watcher đã chạy). Marker thật khôi phục ngay (BOOT8=c934e821, END 1796438151). Unit file md5 `63c77cea` KHÔNG ĐỔI (sống qua 2 reboot).
- Cảnh báo: toàn bộ trạng thái này là runtime-only, sẽ mất ở reboot tiếp theo (trừ file trong /home + marker). Lần reboot tới, REDO lại thất bại trừ khi parent/coordinator spawn lại — đã nêu ở §3b.

## §4. NEED list postboot 11 → 13 (+ STALE + ENOSPC #183 thô)

- NEED mới (dòng 752 `vcut-webkit-postboot-check.sh`, md5 `94805dfb`): 13 package = 11 cũ + libwebkitgtk-6.0-4 + libgtk-4-media-gstreamer. 2 thông điệp "11 package" → "13 package" (dòng 755, 817) + comment ghi lỗ T5-232. Poll1 #183 PASS với NEED-13 ngay lần repair đầu (log: "PASS apt: đủ 13 package WebKit/GST (kể cả libevdev2, Q7 đợt 114; +2 WebKitGTK, đợt 233)" + "KET LUAN: DU DIEU KIEN chay WebKit").
- STALE: `vite-lock-v2.log` ACQ 1.138, REL 1.123, ACQ−REL = **15 — GIỮ 15** (tăng +1/+1 so với 232 là cặp ACQ/REL của t4 đợt 232; 0 chu kỳ lock mới trong đợt 233 tới lúc đóng cờ).
- ENOSPC #183 (thô prefreeze, FINAL thuộc T2-233): **59 dòng** "No space left on device" trong journal -b @01:18:57Z (đang tăng; đầu 00:50:32Z; phần lớn home-assistant-ensure.service, gồm 2 dòng từ unit t56-redo lúc test 01:18:05/08Z — inotify watch cgroup thất bại ngay cả với service systemd). Số prefreeze, không tự cộng vào chuỗi.

## §5. DR hồi sinh — BỊ CHẶN (không có đường ghi; parent/main agent phải bật)

- Snapshot hàng job (muse.db, 01:2xZ 05/12 — KHÔNG ĐỔI so với T7-232 §8.3): deterministic-doctor, interval@1h, UTC, enabled=false, consecutive_failures=0, blocked_* NULL, dispatch_override NULL, last_run/last_success 1796119200 (10:00:00Z 01/12, succeeded), next_run_at_utc 1796288400 (ĐÃ QUA — 09:00:00Z 03/12, scheduler không tiến nữa khi job tắt), updated_at_utc 1796298100. source_path `.../system-cron.d/hourly/deterministic-doctor__interval@1h.md` (file VẮNG), source_hash "".
- Kiểm logic đồng bộ (theo (e)-232 + T7 §8.4 bước 6): 26 job nguồn system-cron.d — 25 job enabled=true VẪN CHẠY (feed-pulse-00..23 + profile-image, last_run tươi), CHỈ deterministic-doctor tắt — dù toàn bộ thư mục system-cron.d vắng. → File nguồn vắng KHÔNG tắt job; đồng bộ KHÔNG xóa/tắt job vì thiếu file (bằng chứng: 25 job cùng nguồn vẫn chạy). Hàng job là định nghĩa duy nhất có hiệu lực; file là bản sao chỉ-đọc. KHÔNG tạo lại file nguồn (rủi ro (b)-T7: hiệu ứng đồng bộ không xác minh được; giữ hàng job làm định nghĩa duy nhất + ghi caveat này).
- **BẬT enabled=true: KHÔNG THỰC HIỆN ĐƯỢC bởi T56-233.** Đường ghi đã kiểm: (1) cron tools — parent CẤM + namespace cron nói rõ system cron jobs "cannot be added, updated, disabled, or removed with this tool" (runtime-managed); (2) không có CLI quản lý job nào trong /opt/hatch/bin (hatch-doctor chỉ có `run` kiểm tra trạng thái; hatch là daemon binary; hatch-rescuectl chỉ restart-component/emit-flare/emit-codex-session; hatch-healthd là metrics daemon); (3) không có skill quản lý scheduler job (skill_search 0 kết quả phù hợp); (4) muse.db chỉ đọc SELECT — không có đường ghi; ghi trực tiếp DB là bypass không được ủy quyền, KHÔNG làm. **Cần parent/main agent bật qua đường quản lý job của scheduler** (job id `deterministic-doctor`, chỉ đổi enabled=false→true; giữ nguyên mọi trường khác). Kiểm chứng sau khi bật (T7-233): next_run_at_utc phải tiến tới slot :00 kế tiếp trong 1 giờ; job_runs row xuất hiện ở slot :00 đó, status succeeded; lần chạy đầu là warm-up, không tính vào chuỗi lành (rủi ro (c)-T7: last_success đã ~3,6 ngày).
- Trạng thái DR lúc đóng cờ T56-233: VẪN TẮT (enabled=false). T56-233 KHÔNG tự bật lại qua bất kỳ đường vòng nào. Nợ parent/main agent thực hiện bước bật; T7 các đợt sau theo dõi enabled + next_run_at_utc hằng ngày tuần đầu theo (e)-232.

## §6. Prune 104 — 0 file xóa, queue GIỮ 58, tồn đọng 21 → 29

- Queue trước: 58 file (`vite.lock.queue/`). Quy tắc đứng: chỉ xóa file có mốc (mtime+168h) RƠI TRONG ĐỢT TRƯỚC (đợt 232: 08:35:51Z–11:35:51Z 04/12). Tính chính xác bằng script: **0 file thỏa → 0 file xóa** (01:18:41Z, gate 4 đường sạch). Queue sau: 58.
- Tồn đọng quá mốc 168h: **29 file** (21 cũ + 8 mới qua mốc kể từ prune 103: cooldown-t01-round200/201/202/202-probe/203, cooldown-t8-round200/201/202). GIỮ NGUYÊN (tồn đọng, chờ điều phối quyết bulk). Không có file cooldown mới trong đợt 233 tính tới lúc prune.
- Bằng chứng: `prune-candidates.txt`, `prune-deleted.txt`, `prune-time.txt` (01:18:41Z).

## §7. Flags / findings

- **F-233-T56-1 (MỚI):** reboot #182→#183 00:48:35Z không lên kế hoạch (boot #182 sống 2.919 s) — P3 phải RESUME-233B 00:59:09Z trên #183 (smoke giữ từ #182); các luồng khác cũng bị giết giữa chừng.
- **F-233-T56-2 (MỚI):** dpkg.log #183 chỉ 2 dòng startup 00:49:28Z rồi đình trệ 20 phút (không apt/dpkg proc) — replay hệ thống KHÔNG chạy thật trên #183; watcher early-repair bù (889 dòng, 01:21:23Z).
- **F-233-T56-3 (MỚI):** POSTBOOT #181 + #182 = UNDETERMINED (từ hồ sơ đóng băng — không poll, không dpkg freeze); bằng chứng chức năng (WebKit chạy được) không thay thế poll.
- **F-233-T56-4 (MỚI):** NEED list postboot 11 → 13 (thêm libwebkitgtk-6.0-4 + libgtk-4-media-gstreamer) — vá lỗ T5-232; PASS poll1 ngay lần repair đầu.
- **F-233-T56-5 (MỚI):** DR hồi sinh BỊ CHẶN — không có đường ghi cho T56 (cron tools cấm + không quản được system job; không CLI; DB chỉ đọc). Cần parent/main agent bật enabled=true qua quản lý job của scheduler.
- **F-233-T56-6 (MỚI):** `systemctl --user` cần XDG_RUNTIME_DIR=/run/user/0 + DBUS_SESSION_BUS_ADDRESS (shell exec không có sẵn — lần đầu fail "No medium found").
- **F-233-T56-7 (MỚI):** NGUYÊN NHÂN GỐC REDO — overlay upper trên tmpfs /run (chỉ /home persists, host khôi phục); không thay đổi nào ngoài /home sống qua reboot. Đề xuất: đóng F-226-T8-9 WONTFIX-by-design (REDO-unit), công nhận coordinator-spawn-sau-reboot là cơ chế REDO chính thức.
- **F-233-T56-8 (MỚI):** live test REDO THẤT BẠI lần 5 (00:48:35Z) — lần thứ 3 liên tiếp kể từ khi cài lại ở vị trí bền (lần 3: 09:43:00Z, lần 4: 23:39:56Z, lần 5: 00:48:35Z).
- **Gate:** mọi lần ghi trong đợt (spawn watcher, cập nhật marker, sửa NEED, prune, ghi LIMITS, test unit) đều kiểm đủ 4 đường trước khi ghi; 2 lần ghi bị abort đúng luật vì DECODE mở (chuỗi REDO tay ~01:11Z; .done/paths/log ~01:36Z); 2 lần setup script assert sai (gates sạch, không ghi gì — lỗi kiểm tra của T56, đã sửa, không ảnh hưởng dữ liệu). Watcher bỏ qua log poll trong cửa W1 (tóm tắt khi cửa đóng — xem replay-watch-233.log).

## §8. Files

- LIMITS: `docs/PHASE9_ROUND233_T56_LIMITS.md` (+ `.done` 0 B); paths: `~/workspace/repo-1-push/paths-loop/phase9-round233-t56.txt`
- Evidence (`hidden_files/round233-t56/`): `replay-watch-233.sh` (md5 `4207a412`), `replay-watch-233.log`, `nohup.log`, `POSTBOOT_PASS` (324 B / `d27b4276`) + `POSTBOOT_PASS-e94fd474`, `t5-postboot-poll1-c934e821.log`, `t5-postboot-repair-c934e821.log`, `t5-postboot-repair-apt-c934e821.log` (59.126 B), `dpkg-log-889-frozen-c934e821.log` (67.503 B / `6784a76f`), `repaired-c934e821`, `prune-candidates.txt`, `prune-deleted.txt`, `prune-time.txt`
- NEED sửa: `repo-1/apps/web/scripts/vcut-webkit-postboot-check.sh` (md5 `94805dfb`; NEED 13 package)
- REDO bền: `/home/hatch/.config/systemd/user/t56-redo-after-reboot.service` (md5 `63c77cea`, không đổi); marker `t56-redo-request` (BOOT8=c934e821, END 1796438151)
