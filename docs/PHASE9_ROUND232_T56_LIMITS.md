# PHASE9_ROUND232_T56_LIMITS.md — T56-232: WATCHER/INFRA (WATCHER-232 + POSTBOOT #180 + REDO CÀI LẠI VỊ TRÍ BỀN + PRUNE 103)

Đợt 232 — Editing Core, Audio Mixer (đợt thứ 42 theo hướng mới). Mở lượt cron 15:35 +07 04/12/2026 (run 264). Hạn cứng 11:35:51Z 04/12/2026. Boot #180 (`e94fd474-314d-43da-a9bd-3eefc461e91c`, btime 1796368881 = 07:21:21Z).

## §0. Verdict

**CHẤP NHẬN.** Watcher-232 chạy (pid 222664, START 09:05:15Z); POSTBOOT #180 PASS poll0 exit 0, KHÔNG cần repair (cờ 315 B / `5c0244d0`, mode replay-day-du); **REDO ĐÃ CÀI LẠI Ở VỊ TRÍ BỀN** (user unit `~/.config/systemd/user/t56-redo-after-reboot.service`, file sống qua reboot) + kiểm thử đơn vị PASS (unit start → REDO-SAME-BOOT 09:27:51Z; guard ALREADY-RUNNING 09:27:58Z) — **NHƯNG chuỗi khởi động lúc boot còn 4 mắt xích gãy** (logind/dbus không tự chạy, linger ở /var reset, manager tìm unit ở /root không bền) nên reboot vẫn CHƯA chắc kích hoạt REDO; **KHÔNG reboot thử giữa đợt** (giết việc đợt 232 + kết quả đã ngã ngũ từ phân tích chuỗi) — live test reboot chờ parent quyết / reboot tự nhiên tiếp theo; prune 103: 2 file xóa, queue 60 → 58, tồn đọng 23 → 21. **KHÔNG PUSH.**

**Đính chính brief (F-232-T56-4):** brief ghi "Watcher-231 END 08:35:51Z" — SAI. Watcher-231 CHẾT theo reboot 07:21:21Z (poll cuối 07:21:28Z); nó không bao giờ tới END 08:35:51Z (đó chỉ là hạn lịch). Khoảng không-watcher = 07:21:28Z → 09:05:15Z = **1h43m47s**.

## §1. Watcher-232 + POSTBOOT #180

### Watcher-232

- Spawn 09:05:15Z, pid **222664**, script `hidden_files/round232-t56/replay-watch-232.sh` (adapt từ bản 231: boot #180, END 11:35:51Z = 1796384151). Khoảng không-watcher 231→232 = **1h43m47s** (poll cuối watcher-231 07:21:28Z → START 09:05:15Z).
- Poll đầu 09:05:15Z: dpkg 1.534 dòng / `d08c2539`, đóng băng từ 07:40:02Z, cache 180, lists 37, gst_sys 269, `apt=[] dpkg=[]` → REPLAY_DONE, chạy postboot poll0 ngay.
- Watcher CÒN SỐNG lúc đóng cờ T56 (09:23:20Z, poll dpkg 1.534 / `d08c2539`, gst_sys 269, cache 180, lists 37). Cửa W1 mở 09:08:21Z–~09:12Z: watcher bỏ qua 7 dòng log poll (tóm tắt 09:12:17Z), đúng luật hợp nhất. END 11:35:51Z.

### POSTBOOT #180 — PASS poll0, không repair

- **poll0 PASS, exit 0, hoàn tất 09:05:16Z** (`t5-postboot-poll0-e94fd474.log`): libs đủ 5 (kể cả libEGL), GST 269/269 đủ isomp4 + libav, apt đủ 11 package → `DU DIEU KIEN chay WebKit`.
- **Cờ POSTBOOT_PASS ghi 09:05:16Z, 315 B / `5c0244d0`**, mode `replay-day-du`, poll=0: `boot e94fd474-314d-43da-a9bd-3eefc461e91c (btime 2026-12-04 07:21:21Z; watcher-232) — replay-day-du: dpkg 1534 dong; cache 180 .deb; lists 37; postboot PASS poll0 doc lap exit 0 luc 2026-12-04T09:05:16Z; POSTBOOT_PASS moi ghi 2026-12-04T09:05:16Z poll=0 (replay-day-du); co cu 2da672dd luu POSTBOOT_PASS-2da672dd`. Cờ cũ #179 giữ nguyên (`POSTBOOT_PASS-2da672dd`, md5 `b91e32a7` khớp LIMITS-231).
- Replay #180: **ĐẦY ĐỦ (sơ bộ — chính thức thuộc T5-232)**. Bằng chứng: dpkg.log là log MỚI bắt đầu 07:22:07Z (replay chạy 07:22–07:40Z rồi đóng băng ở 1.534 dòng); postboot PASS ngay poll0 không cần repair — khác #179 (đình trệ ở 1.679 dòng, thiếu gói, phải repair). Bản đóng băng dpkg.log #180: `dpkg-log-1534-frozen-e94fd474.log`, 113.428 B / `d08c2539` (khớp live).
- Lists 37 = ảnh chụp giữa chừng 1 mirror (cơ chế F-230-T56-4), không phải tiêu chí pass — postboot kiểm package đã cài, không đếm lists. Xem §6.

## §2. REDO sau reboot — ĐÃ CÀI LẠI Ở VỊ TRÍ BỀN (cập nhật theo lệnh parent §14.2-231 (f)+(s))

### 2a. Live test trên #180: THẤT BẠI (kết luận cũ, đã được parent xác định — giữ nguyên)

- **Unit KHÔNG TỒN TẠI trên #180 lúc mở đợt** (xác minh: `systemctl is-enabled` → not-found, exit 4; `/etc/systemd/system/t56-redo-after-reboot.service` absent; `/etc/systemd/system/` chỉ còn file stock, 10 `.service`). Parent kiểm trực tiếp, khớp hoàn toàn.
- **Journal boot #180: 0 dòng** chứa `redo` / `t56-redo`. **t56-redo.log: dòng cuối vẫn 05:49:20Z** (dry-run REDO-SAME-BOOT trên #179) — 0 dòng mới trên #180.
- **Marker lúc mở đợt** (trước khi T56 cập nhật, ghi nhận 09:03Z): `ROUND_DIR=.../round231-t56`, `SCRIPT=.../round231-t56/replay-watch-231.sh`, `END_EPOCH=1796373351`, `BOOT8=2da672dd`. Nếu unit còn tồn tại, script REDO đã phải respawn watcher-231 lúc boot #180 (boot đổi, chưa quá END 08:35:51Z, không watcher chạy) — nó không chạy vì unit đã mất.
- **Kết luận dứt khoát: reboot 07:21:21Z KHÔNG kích hoạt REDO.**
- **Cơ chế (F-232-T56-1):** `/etc` + `/var/log` reset theo boot — dpkg.log 1.727 dòng (#179) → log mới 1.534 dòng bắt đầu 07:22:07Z (#180); chỉ home persists. Unit systemd cài trong `/etc` KHÔNG THỂ sống qua reboot trên VM này — đó là nguyên nhân gốc của F-229-T56-1 (unit mất sau mỗi reboot, không phải ai xóa).

### 2b. Cài lại ở vị trí bền — user unit dưới /home (09:26–09:27Z)

- **Unit file mới:** `/home/hatch/.config/systemd/user/t56-redo-after-reboot.service`, md5 `63c77cea` (oneshot, `After=default.target`, `ExecStart=<hidden_files>/t56-redo-after-reboot.sh`, `KillMode=none`, `WantedBy=default.target`). File nằm trong /home → **sống qua reboot** (khác unit cũ ở /etc).
- **Hạ tầng user manager phải dựng tay trong boot này** (đều là thay đổi runtime, không sống qua reboot — xem §2d): `systemd-logind` lúc mở đợt INACTIVE (dead; static, không enabled, vắng trong `multi-user.target.wants`) → T56 start tay 09:26Z, nay active; `dbus.service` cũng INACTIVE → start tay 09:26Z, nay active, socket `/run/dbus/system_bus_socket` có; `user@0.service` start 09:26Z, nay active; `systemctl --user` làm việc (22 unit loaded). Lỗi gốc khi thử start `user@0` lúc đầu: `user-runtime-dir@0.service` fail vì `systemd-user-runtime-dir` không nối được system bus (dbus chưa chạy).
- **Linger:** `loginctl enable-linger root` OK 09:27Z (`/var/lib/systemd/linger/root` có, `State=lingering`, `Linger=yes`) — nhưng file này nằm trong /var → reset theo boot (xem §2d).
- **Cản trở HOME:** user manager của UID 0 lấy HOME=/root (passwd `root:/root`), KHÔNG phải /home/hatch — `systemctl --user enable` ban đầu báo "Unit file does not exist" dù file đã có ở `/home/hatch/.config/systemd/user/` (cả `set-environment XDG_CONFIG_HOME` + daemon-reload cũng không đổi đường tìm unit). **Cách xử lý:** symlink `/root/.config/systemd/user/t56-redo-after-reboot.service` → file thật ở /home (enable OK 09:27Z, `is-enabled` → **enabled**). Symlink nằm trong /root → không bền (xem §2d). Không có user nào khác (chỉ có root; không có user `hatch`; /home/hatch chỉ là thư mục, không phải passwd home).
- **Marker đã cập nhật 09:05:15Z sang round232** (md5 `87e808b0`, BOOT8 `e94fd474`, END_EPOCH 1796384151). Script `t56-redo-after-reboot.sh` trong hidden_files còn nguyên (home persists).

### 2c. Kiểm thử (không reboot) — PASS 2/2

- **Test A — unit start (09:27:51Z):** `systemctl --user start t56-redo-after-reboot.service` → exit 0, script chạy, log `REDO-SAME-BOOT boot=e94fd474 (khong doi) — khong spawn` — đúng hành vi khi cùng boot, không spawn sai. Watcher-232 vẫn chạy.
- **Test B — guard ALREADY-RUNNING (09:27:58Z):** marker tạm BOOT8=`deadbeef` + SCRIPT thật → log `REDO-ALREADY-RUNNING watcher dang chay — khong spawn` — đúng hành vi khi boot đổi nhưng watcher đã chạy. Marker thật khôi phục ngay sau test (md5 `87e808b0` khớp).
- **Chưa kiểm được:** nhánh spawn thật khi boot đổi + không watcher chạy (cần dừng watcher-232 giữa đợt — không làm) và toàn bộ chuỗi khởi động lúc boot (cần reboot thật — xem §2e).

### 2d. Chuỗi khởi động lúc boot còn 4 mắt xích gãy (F-232-T56-7)

1. **logind không tự chạy lúc boot** — static, không enabled, vắng trong `multi-user.target.wants`; lúc mở đợt nó INACTIVE (dead), T56 phải start tay.
2. **dbus không tự chạy lúc boot** — static, không enabled; lúc mở đợt INACTIVE; `user-runtime-dir@0` fail khi dbus chưa chạy.
3. **Linger không sống qua reboot** — cờ linger nằm ở `/var/lib/systemd/linger/root`, /var reset theo boot.
4. **Manager tìm unit ở /root (không bền)** — enable-symlink nằm trong `/root/.config/systemd/user/`; file unit thật ở /home thì bền nhưng manager không tự tìm tới đó nếu thiếu symlink /root (và không có cơ chế nào tái tạo symlink lúc boot).
- Hệ quả: dù file unit đã bền, **một reboot vẫn CHƯA chắc kích hoạt REDO** — manager không tự lên, và dù lên cũng không thấy unit. Muốn REDO tự chạy sau reboot cần thêm một móc khởi động bền ngoài /home (vd parent/coordinator spawn lại watcher sau reboot — đúng cách watcher-232 đã được spawn đợt này) hoặc can thiệp boot chain của VM (ngoài phạm vi T56).

### 2e. KHÔNG reboot thử giữa đợt (F-232-T56-8)

- **Không reboot live test trong đợt này, có chủ ý.** Lý do: (1) reboot giết toàn bộ việc đang chạy của đợt 232 (harness, W1/DECODE của các luồng khác); (2) kết quả đã ngã ngũ từ phân tích chuỗi §2d — reboot lúc này gần như chắc chắn KHÔNG kích hoạt REDO (manager không tự lên), nên không chứng minh thêm được gì ngoài điều đã biết. **Live test reboot thật chờ parent quyết (reboot có chủ đích ngoài giờ đợt) hoặc reboot tự nhiên tiếp theo** — khi đó kiểm: logind/dbus có lên không, user@0 có lên không, unit có chạy không, watcher có respawn không. Nợ F-226-T8-9 VẪN MỞ.

## §3. Prune 103 — 2 file xóa, queue 60 → 58

- Queue trước prune: **60 file** (59 sau prune 102 + 1 file mới `cooldown-t8-round231`, birth 07:07:54Z 04/12). `cooldown-t4` birth 15/11 — chỉ touch lại mtime 06:22:59Z trong đợt 231, đã có trong queue từ trước. **Không có chênh lệch mới.**
- **Tồn đọng quá mốc 168h: 23 file** (21 cũ + 2 mới quá mốc: `cooldown-t01-round199`, `cooldown-t8-round199`).
- Quy tắc đứng: chỉ xóa file có mốc (mtime+168h) RƠI TRONG ĐỢT TRƯỚC (đợt 231: 05:35:51–08:35:51Z 04/12). **2 file thỏa → ĐÃ XÓA 09:07:24Z** (gate 4 đường sạch — xem §7): `cooldown-t01-round199` (mốc 05:54:24Z), `cooldown-t8-round199` (mốc 07:32:00Z).
- Queue sau: **58**; tồn đọng quá mốc còn **21 file** GIỮ NGUYÊN.
- Bằng chứng: `prune-candidates.txt`, `prune-deleted.txt`, `prune-time.txt` (09:07:24Z).

## §4. STALE — 14 → 15

- `vite-lock-v2.log`: ACQ **1.137**, REL **1.122**, ACQ−REL = **15**; TICKET 1.149. Sự kiện lock cuối: `t8-round231 ACQUIRED 07:10:46Z`, KHÔNG có RELEASED — bị reboot 07:21:21Z giết giữa hold (F-232-T56-5). **0 chu kỳ lock mới trong đợt 232** tới lúc đóng cờ T56. STALE-LOCK đứng = **15**.

## §5. ENOSPC #180 — thô prefreeze (FINAL thuộc T2-232)

- **91 dòng @ 09:06:51Z** (đếm đúng mẫu "No space left on device" trong journal `-b`). Dòng đầu 07:23:16Z = btime +115 s; dòng cuối lúc đếm 09:06:16Z (vẫn đang tăng — số prefreeze). Thành phần: 91/91 `home-assistant-ensure.service`, **0 dòng `hatch-ca-trust.path`** (khác #179 có 1 dòng).
- Số #179 thô prefreeze là 39 dòng (FINAL thuộc T2-231). Số #180 này là số thô prefreeze cho T2-232, không tự cộng vào chuỗi.

## §6. Điều tra lists 37 trên #180 (hậu F-230-T56-4)

- **Kết luận: khớp cơ chế đã biết — lists 37 là ảnh chụp giữa chừng khi mới fetch xong 1 mirror** (azure 34 + lẻ), không phải thiếu gói. Bằng chứng: postboot poll0 PASS ngay (apt đủ 11 package), replay chạy xong 07:22–07:40Z; trên #179 cũng tái diễn mẫu này (28 trước repair → 68 sau update).
- #180 có lists 37, #179 có 68 sau repair — chênh do thời điểm ảnh chụp, không phải thiếu gói. Không ảnh hưởng verdict nào.

## §7. Flags / findings

- **F-232-T56-1 (MỚI):** `/etc` + `/var/log` reset theo boot — unit REDO không thể sống qua reboot (cơ chế gốc của F-229-T56-1). Nợ parent quyết cơ chế cài lại từ home.
- **F-232-T56-2 (MỚI):** watcher-231 chết theo reboot (poll cuối 07:21:28Z, pid 248680).
- **F-232-T56-3 (MỚI):** poll cuối watcher-231 07:21:28Z = btime #180 +7 s — lệch đồng hồ lúc reboot, lần thứ 4 (11 s đợt 228, 24 s đợt 229, 20 s đợt 231, 7 s đợt 232).
- **F-232-T56-4 (MỚI):** đính chính brief — "Watcher-231 END 08:35:51Z" sai; watcher chết 07:21:21Z, END chỉ là hạn lịch.
- **F-232-T56-5 (MỚI):** STALE 14 → 15 — ACQ t8-round231 07:10:46Z không RELEASED (reboot giết giữa hold).
- **F-232-T56-6 (MỚI):** REDO cài lại ở vị trí bền — user unit `/home/hatch/.config/systemd/user/t56-redo-after-reboot.service` (md5 `63c77cea`), enabled; test đơn vị PASS 2/2 (SAME-BOOT 09:27:51Z, ALREADY-RUNNING 09:27:58Z). File unit sống qua reboot; enable-symlink ở /root thì không.
- **F-232-T56-7 (MỚI):** chuỗi khởi động lúc boot gãy 4 mắt xích — logind/dbus không tự chạy (đều static, vắng trong multi-user.target.wants), linger ở /var reset, manager tìm unit ở /root (passwd home, không bền). Cần móc khởi động bền ngoài /home hoặc parent spawn lại sau reboot.
- **F-232-T56-8 (MỚI):** KHÔNG reboot live test giữa đợt — có chủ ý (giết việc đợt 232 + kết quả đã ngã ngũ từ §2d). Live test reboot chờ parent quyết / reboot tự nhiên tiếp theo.
- **Gate:** mọi lần ghi trong đợt (spawn watcher, cập nhật marker, prune rm, ghi LIMITS, test unit, test guard) đều kiểm đủ 4 đường (W1-ACTIVE repo-1, hidden_files/W1-ACTIVE, round232-t4/W1-ACTIVE, DECODE-MEASURING) + DECODE repo-1 trong CÙNG lệnh. Lần ghi LIMITS đầu bị abort đúng luật 2 lần: cửa W1 mở 09:08:21Z (T4-232, cả 3 marker W1 cùng lúc, đóng ~09:12Z), rồi cửa DECODE mở 09:13:31Z–~09:22Z (~9 phút); chờ cả hai đóng rồi ghi lại. Watcher bỏ qua 7 dòng log poll trong cửa W1 (tóm tắt 09:12:17Z).

## §8. Files

- LIMITS: `docs/PHASE9_ROUND232_T56_LIMITS.md` (+ `.done` 0 B); paths: `~/workspace/repo-1-push/paths-loop/phase9-round232-t56.txt`
- Evidence (`hidden_files/round232-t56/`): `replay-watch-232.sh`, `replay-watch-232.log`, `t5-postboot-poll0-e94fd474.log`, `POSTBOOT_PASS` (+ `POSTBOOT_PASS-2da672dd`), `prune-candidates.txt`, `prune-deleted.txt`, `prune-time.txt`, `dpkg-log-1534-frozen-e94fd474.log`, `nohup.log`, `unit-test-time.txt`, `t56-redo-request.bak`
- REDO bền: `/home/hatch/.config/systemd/user/t56-redo-after-reboot.service` (md5 `63c77cea`); enable-symlink (không bền): `/root/.config/systemd/user/default.target.wants/t56-redo-after-reboot.service`
