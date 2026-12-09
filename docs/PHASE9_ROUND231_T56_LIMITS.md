# PHASE9_ROUND231_T56_LIMITS.md — T56-231: WATCHER/INFRA (WATCHER-231 + POSTBOOT #179 + REDO CÀI LẠI + PRUNE 102)

Đợt 231 — Editing Core, Audio Mixer (đợt thứ 41 theo hướng mới). Mở lượt cron 12:35 +07 04/12/2026 (run 263). Hạn cứng 08:35:51Z 04/12/2026. Boot #179 (`2da672dd-e1ee-4706-8509-ea6879672d10`, btime 1796361145 = 05:12:25Z).

## §0. Verdict

**CHẤP NHẬN.** Watcher-231 chạy (pid 248680, START 05:46:08Z); POSTBOOT #179 PASS sau repair có giám sát (poll1 exit 0 lúc 06:06:53Z, cờ 325 B / `b91e32a7`); unit REDO đã cài lại + enabled + xác minh (md5 `c4b21575`), marker đã cập nhật round231 — **thử live CHƯA CÓ** (không reboot trong đợt tới lúc đóng cờ, nợ tiếp); prune 102: 0 file xóa, queue 59 → 59, tồn đọng 21 file quá mốc GIỮ NGUYÊN. **KHÔNG PUSH.**

Đính chính quan sát của T5-231 (đã đóng cờ 06:01:45Z): apt mà T5 thấy "vẫn chạy lúc 05:47:08Z" là apt-get của **repair do chính T56 chạy** (pid 261339, bắt đầu 05:46:51Z), KHÔNG phải replay hệ thống. Bằng chứng: poll watcher 05:46:08Z ghi `apt=[] dpkg=[]`; dpkg.log đóng băng từ 05:18:27Z, 0 tiến trình apt/dpkg trước khi repair bắt đầu — replay #179 đã đình trệ, không "còn cài dở". Xem §1.

**F-231-T56-1 (MỚI, tự báo — xem §7):** các lần kiểm gate thủ công cho 7 lần ghi đầu đợt này chỉ kiểm 3 đường (thiếu `round231-t4/W1-ACTIVE`). 0 ảnh hưởng (watcher kiểm đủ 3 đường W1 mỗi 30 s, 0 lần skip trong 45 poll; log T4-231 không có lần nào nhắc W1). Đã sửa từ lần ghi thứ 9: kiểm đủ 4 đường trong CÙNG lệnh với lần ghi.

## §1. Watcher-231 + POSTBOOT #179

### Watcher-231

- Spawn 05:46:08Z, pid **248680**, script `hidden_files/round231-t56/replay-watch-231.sh` (adapt từ bản 230: boot #179, END 08:35:51Z = 1796373351). Khoảng không-watcher 230→231 = **33m15s** (poll cuối watcher-230 05:12:53Z → START 05:46:08Z).
- Poll đầu 05:46:08Z: dpkg 1.679 dòng / `ad4b4376`, đóng băng từ 05:18:27Z, cache 172, lists 28, gst_sys 119, `apt=[] dpkg=[]` → REPLAY_DONE, chạy postboot poll0 ngay.
- Watcher CÒN SỐNG lúc đóng cờ T56 (06:07:46Z, poll dpkg 1.727 / `8f644529`, gst_sys 269, cache 173, lists 68, 0 W1-SKIP trong 45 poll). END 08:35:51Z.

### POSTBOOT #179 — FAIL poll0 → repair có giám sát → PASS poll1

- **poll0 FAIL, exit 1, 05:46:08Z** (`t5-postboot-poll0-2da672dd.log`, 852 B): thiếu `libEGL.so.1`; thiếu `gstreamer1.0-plugins-bad`, `gstreamer1.0-gl`; GST 119/269 plugin (hệ thống) vs 269 debroot; dpkg 1.679 dòng đóng băng từ 05:18:27Z (~28 phút), 0 tiến trình apt/dpkg, 0 systemd job — **replay #179 ĐÌNH TRỆ** (không chạy, không phải "đang cài dần"). Watcher ghi `REPLAY_DONE nhung postboot FAIL — KHONG ghi co, cho T5 xu ly tay`, done=1 (không thử lại).
- **Repair 05:46:51Z → ~06:03Z** (`t5-postboot-repair-2da672dd.log`, 1.405 B; apt log sao chép `t5-postboot-repair-apt-2da672dd.log`, 137 dòng): `apt-get update` (timeout 1500 s; chạy ~16 phút, mirror chậm; 1 dòng `Err:39 ... Connection failed [IP: 198.19.0.1 3128]` ở noble-backports/universe nhưng update vẫn hoàn tất) rồi `apt-get install` 6 gói set up (`libegl1`, `libgstreamer-gl1.0-0`, `gstreamer1.0-gl`, `libgstreamer-plugins-bad1.0-0`, `gstreamer1.0-plugins-bad`, + trigger libc-bin). RE-CHECK trong script: libs PASS, GST PASS, apt PASS → `KET LUAN: DU DIEU KIEN chay WebKit`. Exit code của tiến trình repair không bắt trực tiếp (chạy nền nohup); bằng chứng là log kết thúc bằng 3 dòng RE-CHECK PASS + KET LUAN lúc ~06:03Z, và poll1 độc lập exit 0 xác nhận (xem dưới). Chế độ lỗi này giống boot #45 (replay đình trệ, xem header script postboot) — khác ở chỗ repair lần này cài được đủ gói qua apt (lists không trống sau update).
- **poll1 độc lập PASS, exit 0, hoàn tất 06:06:53Z** (`t5-postboot-poll1-2da672dd.log`, 790 B / `16ba731a`): libs đủ 5 (kể cả libEGL), GST 269/269 đủ isomp4 + libav, apt đủ 11 package → `DU DIEU KIEN chay WebKit`. dpkg 1.727 dòng / `8f644529` (+48 dòng so với trước repair), cache 173, lists 68.
- **Cờ POSTBOOT_PASS ghi 06:07:01Z, 325 B / `b91e32a7`**, mode `repair-som-quyet-h`, poll=1: `boot 2da672dd-e1ee-4706-8509-ea6879672d10 (btime 2026-12-04 05:12:25Z; watcher-231) — repair-som-quyet-h: dpkg 1727 dong; cache 173 .deb; lists 68; postboot PASS poll1 doc lap exit 0 luc 2026-12-04T06:06:53Z; POSTBOOT_PASS moi ghi 2026-12-04T06:07:01Z poll=1 (repair-som-quyet-h); co cu 82de4239 luu POSTBOOT_PASS-82de4239`. Cờ cũ #178 giữ nguyên (`POSTBOOT_PASS-82de4239`, md5 `97df827d` khớp LIMITS-230). Bản đóng băng dpkg.log #179: `dpkg-log-1727-frozen-2da672dd.log`, 125.338 B / `8f644529` (khớp live).
- Replay #179: **CHƯA ĐỦ DỮ KIỆN để kết luận REPLAY ĐẦY ĐỦ hay không** — replay hệ thống đình trệ ở 1.679 dòng (thiếu 2 gói + libEGL), phần còn lại do repair của T56 cài bù (48 dòng dpkg mới). Verdict chính thức thuộc T5-231 (theo (s)-230, replay #177/#178 mới là nợ T5-231; #179 T5-231 phán khi đóng 231).

## §2. REDO sau reboot — ĐÃ CÀI LẠI (nợ (l)/(s)-229 + (n)/(s)-230, lệnh parent thật)

- **Unit KHÔNG TỒN TẠI lúc mở đợt** (xác minh lần 3: `systemctl is-enabled` → not-found, exit 4; không file trong `/etc/systemd/system/`, `/usr/lib/systemd/system/`, `multi-user.target.wants/` — khớp F-229-T56-1/F-230-T56-1).
- **Cài lại 05:49:07Z** (gate 3 đường sạch — xem §8): `/etc/systemd/system/t56-redo-after-reboot.service`, oneshot, `After=multi-user.target`, `ExecStart=<hidden_files>/t56-redo-after-reboot.sh`, `KillMode=none` (cần để watcher sống sau khi oneshot thoát; cảnh báo deprecated đã biết), `WantedBy=multi-user.target`. **md5 `c4b21575`** (bản gốc đợt 228 md5 `8c435192` đã mất — bản này là viết lại, không byte-identical). `systemctl daemon-reload` OK; `systemctl enable` tạo symlink `multi-user.target.wants/t56-redo-after-reboot.service`; `systemctl is-enabled` → **enabled**, exit 0; `systemd-analyze verify` exit 0 (chỉ cảnh báo KillMode=none đã biết + 3 cảnh báo timer không liên quan: motd-news/apt-daily/apt-daily-upgrade thiếu value).
- **Marker cập nhật 05:49:14Z**: `t56-redo-request` md5 cũ `2c69b879` (khớp brief) → mới **`115e8405`** (ROUND_DIR round231-t56, SCRIPT replay-watch-231.sh, END_EPOCH 1796373351, BOOT8 `2da672dd`).
- **Dry-run script 05:49:20Z**: `REDO-SAME-BOOT boot=2da672dd (khong doi) — khong spawn`, exit 0 — marker hợp lệ, script đọc đúng, không spawn sai.
- **THỬ LIVE: CHƯA CÓ.** Không reboot nào trong đợt 231 tới lúc đóng cờ T56 (boot vẫn #179, kiểm 05:46–06:08Z). Nợ thử live chuyển tiếp — unit chỉ được chứng minh khi có reboot thật trong một đợt sau (F-226-T8-9 VẪN MỞ).

## §3. Prune 102 — 0 file xóa, queue 59 → 59

- Queue trước prune: **59 file** (đếm trực tiếp trên đĩa 05:49:34Z). Đối chiếu: 58 sau prune 101 + 1 file mới `cooldown-t8-round230` (04:31:27Z) = 59 ✓ — **không có chênh lệch mới** (xem F-230-T56-5 ở §7).
- **Tồn đọng quá mốc 168h: 21 file** (mốc muộn nhất 2026-12-03T16:47:56Z — `cooldown-t8-round196`). Quy tắc đứng: chỉ xóa file có mốc RƠI TRONG ĐỢT TRƯỚC (đợt 230: 02:35:51–05:35:51Z 04/12); **0 file thỏa** → KHÔNG XÓA. 21 file GIỮ NGUYÊN (tồn đọng, chờ điều phối quyết bulk — như T56-230).
- **Đính chính brief:** brief ghi "queue 61 → 59 sau prune 100/101" — không khớp đĩa. Thực tế: sau prune 100 queue 59 (đợt 229), sau prune 101 queue **58** (đợt 230, LIMITS-230 §3), nay 59 = 58 + 1 file mới. Số 61 trong brief không có căn cứ trên đĩa (có thể là số kỳ vọng 59+2 chưa trừ prune 101).
- Bằng chứng: `prune-candidates.txt` (2.130 B, liệt kê 21 file OVERDUE + lý do 0 xóa), `prune-deleted.txt` ("0 file xoa"), `prune-time.txt` (05:50:01Z).

## §4. STALE — GIỮ 14

- `vite-lock-v2.log`: ACQ **1.133**, REL **1.119**, ACQ−REL = **14** ✓; TICKET 1.144. Sự kiện lock cuối: `t8-round230 RELEASED hold_s=162` 04:31:27Z. **0 chu kỳ lock mới trong đợt 231** tới lúc đóng cờ T56. STALE-LOCK đứng = 14 (khớp (n)-230).

## §5. ENOSPC #179 — thô prefreeze (FINAL thuộc T2-231)

- **39 dòng @ 06:07:46Z** (đếm đúng mẫu "No space left on device" — tiền lệ F-230-T56-6). Dòng đầu 05:14:15Z = btime +110 s; dòng cuối lúc đếm 06:02:45Z. Thành phần: 38 dòng `home-assistant-ensure.service` + **1 dòng `hatch-ca-trust.path` @ 05:49:08Z**.
- **Caveat:** dòng `hatch-ca-trust.path` 05:49:08Z trùng đúng lúc T56 chạy `systemctl daemon-reload` + `enable` (05:49:07Z) — có thể do chính thao tác cài unit gây ra, không phải ENOSPC tự nhiên của boot. Đếm trước khi cài unit: 31 dòng @ 05:50:12Z đã bao gồm dòng này (đếm sau 05:49:07Z). T2-231 quyết FINAL có trừ dòng này hay không.
- Chuỗi theo (e)-230: 79 → 80 → 81 (đã quyết cho #176/#177/#178). Số #179 này là số thô prefreeze cho T2-231, không tự cộng vào chuỗi.

## §6. Điều tra lists 37 → 71 (F-230-T56-4) — ĐÃ GIẢI THÍCH

- **Kết luận: không phải lệch số — số đếm lists là ảnh chụp giữa chừng của `apt-get update` đang fetch dần theo mirror.** Trên #179 tái diễn đúng mẫu: watcher ghi lists **28** lúc 05:46:08Z (trước repair), sau repair `apt-get update` xong lists = **68**.
- Thành phần lists #179 hiện tại (68 entry kể cả lock/partial/auxfiles): azure 34 file (4 suite: noble, -updates, -security ×9 + backports ×7 — backports thiếu restricted), cogentco 27 file (3 suite ×9), nodesource 2, cli.github 2, + lock/partial/auxfiles = 3. Translation-en: 27 file. Tổng 34+27+2+2+3 = 68 ✓.
- Áp cho #178: 37 = lúc mới fetch xong 1 mirror (+ vài file lẻ), 71 = khi cả 2 mirror đã fetch xong — khớp giải thích "2 mirror (azure + cogentco)" của T5-230. **F-230-T56-4 ĐÓNG** ở mức cơ chế.
- **Caveat nhỏ còn mở:** #178 có 71, #179 có 68 — chênh 3 file (nhiều khả năng azure backports-restricted 2 file + 1 file lẻ khác; không đối chiếu được vì #178 đã chết, journal/lists mất theo reboot). Không ảnh hưởng verdict nào.

## §7. Findings + tự báo

- **F-231-T56-1 (MỚI, tự báo — gap kiểm gate thủ công):** 7 lần ghi đầu đợt này (script watcher, spawn, repair start, cài unit, marker, dry-run log, prune-txt — 05:46:08–05:50:01Z) chỉ kiểm 3 đường (`repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`), thiếu đường W1 thứ 3 (`hidden_files/round231-t4/W1-ACTIVE`) theo chuẩn 4 đường của T2. **0 ảnh hưởng:** (a) watcher kiểm đủ 3 đường W1 mỗi 30 s, 0 lần skip trong 45 poll; (b) log T4-231 (`chain-t4.log`, `poll-t4.log`) không có lần nào nhắc W1 tới 06:07Z; (c) cả 3 đường W1 đều vắng ở mọi lần kiểm 05:46–06:08Z. Đã sửa: từ lần ghi thứ 9 (poll1, dpkg copy, POSTBOOT_PASS) kiểm đủ **4 đường trong CÙNG lệnh** với lần ghi. Đây cũng là trả nợ parent ở (j)-230: "xác minh gate check của nó thực sự kiểm những đường nào" — trả lời: từ 231, gate check của T56 kiểm đúng 4 đường DECODE-MEASURING + 3× W1-ACTIVE (repo-1, hidden_files, round231-t4); các lần kiểm đầu đợt thiếu 1 đường W1 đã được ghi rõ ở đây.
  - Về F-230-T56-1(DECODE) của đợt trước: đường DECODE mà T56-230 kiểm (`hidden_files/DECODE-MEASURING`) là đúng — P3 touch đúng đường đó (xem `run-smoke230.sh` dòng 11, `run-normal-long230.sh` dòng 23). Lỗi đợt 230 là **kiểm trễ**: lần kiểm gọi là 02:50:37Z không phản ánh marker đã hiện từ 02:48:52Z (T2 thấy HIỆN 02:49:41Z + 02:54:10Z); cơ chế chính xác không xác định được từ đĩa (lệnh kiểm không được log nguyên văn). Bài học đã áp dụng ở đợt này: guard-then-act trong CÙNG lệnh + kiểm lại ngay trước khi ghi file lớn (LIMITS này kiểm 06:08:02Z, xem §8).
- **F-231-T56-2 (tự báo — pgrep tự khớp):** các lần đọc "REPAIR-STILL-RUNNING" lúc 06:04–06:05Z là DƯƠNG TÍNH GIẢ — `pgrep -f 'vcut-webkit-postboot-check'` khớp chính dòng lệnh exec của T56 (chuỗi nằm trong lệnh). Repair thực ra đã thoát ~06:03Z (log kết thúc bằng KET LUAN). Đã xác minh lại bằng mẫu bracket `[v]cut-webkit-postboot-check` → không còn tiến trình. Bài học: pgrep -f luôn dùng mẫu bracket để khỏi tự khớp.
- **F-231-T56-3 (lệch đồng hồ lúc reboot — mẫu thứ 4 liên tiếp):** poll cuối watcher-230 05:12:53Z, **28 s SAU** btime #179 (05:12:25Z). Các mẫu trước: 11 s (đợt 228), 24 s (229), 20 s (230). Host-side, chưa xác định — nợ điều phối/host (như F-230-T56-3).
- **F-230-T56-5 (queue −1 đợt 230) — không tái diễn ở 231, nguyên nhân gốc VẪN CHƯA XÁC ĐỊNH:** số học đợt này khớp hoàn toàn (58 + 1 = 59). File `cooldown-t4` được T56-230 ghi mtime 00:28:30Z, nay mtime 03:30:47Z (T4 RELEASED hold_s=170 lúc đó — file được chạm lại, không phải file mới; đã nằm trong 60 trước prune 101). Chênh −1 đợt 230 không có snapshot thư mục để đối chiếu — giữ nguyên như T56-230 đã ghi, không viết lại số đợt 230.
- **Boot #179 sống 55+ phút** (05:12:25Z → còn sống 06:08Z) — phá chuỗi boot sống ngắn #174–#178 (10.934 s / 3.861 s / 7.905 s / 7.430 s / 11.872 s). Chưa có reboot mới trong đợt 231.
- **Cửa DECODE đợt 231 (quan sát được):** #1 smoke 05:50:57–~05:54:02Z; #2 long ~05:54:02–05:58:22Z (P3-231). Mọi lần ghi của T56 đều TRƯỚC 05:50:57Z (lần ghi cuối trước cửa: prune-txt 05:50:01Z, cách cửa 56 s). **W1 đợt 231: 0 cửa quan sát được** tới lúc đóng cờ T56.
- Nợ từ (s)-230 đã trả trong đợt này: REDO cài lại + xác minh (§2), POSTBOOT #179 (§1), watcher-231 (§1), điều tra lists (F-230-T56-4, §6), đối chiếu queue (F-230-T56-5, §3/§7). Còn nợ: thử live REDO (chờ reboot thật), FINAL ENOSPC #179 (T2-231), verdict replay #179 chính thức (T5-231).

## §8. Mọi lần ghi / việc nặng của T56 trong đợt (kèm trạng thái gate)

1. 05:46:08Z — mkdir + sed script watcher-231 (3 đường sạch; thiếu đường W1 thứ 3 — F-231-T56-1) ✓/caveat.
2. 05:46:08Z — spawn watcher-231 pid 248680 (cùng lệnh; gate như (1)) ✓/caveat.
3. 05:46:51Z — chạy repair postboot nền (gate 3 đường sạch lúc phát lệnh; repair tự ghi log của nó) ✓/caveat.
4. 05:49:07Z — cài unit REDO `/etc/systemd/system/` + daemon-reload + enable (gate 3 đường sạch; thiếu đường W1 thứ 3 — F-231-T56-1) ✓/caveat.
5. 05:49:14Z — cập nhật marker `t56-redo-request` (gate 3 đường; F-231-T56-1) ✓/caveat.
6. 05:49:20Z — dry-run redo script → 1 dòng `t56-redo.log` (gate 3 đường; F-231-T56-1) ✓/caveat.
7. 05:50:01Z — 3 file prune-txt (gate 3 đường sạch; F-231-T56-1; 56 s trước khi DECODE #1 mở) ✓/caveat.
8. ~06:03Z — repair tự ghi log RE-CHECK (tiến trình repair; không phải lần ghi tay của T56).
9. 06:06:52Z — poll1 check-only → `t5-postboot-poll1-2da672dd.log` (**gate 4 đường sạch, cùng lệnh**) ✓.
10. 06:06:53Z — sao chép dpkg.log đóng băng + apt log repair (**gate 4 đường, cùng lệnh**) ✓.
11. 06:07:01Z — ghi POSTBOOT_PASS + lưu cờ cũ (**gate 4 đường, cùng lệnh**) ✓.
12. 06:08:02Z — kiểm gate 4 đường sạch ngay trước khi viết LIMITS này (xem dưới) ✓.

**0 lần chạy việc nặng nào phát ra trong lúc marker hiện; 0 lần ghi trong cửa DECODE/W1** (mọi lần ghi đều trước DECODE #1 05:50:57Z; W1 0 cửa). Sau khi LIMITS này hạ cánh: kiểm lại gate + stat mtime (xem §9) — nếu mtime hạ cánh trong cửa thì tự báo ngay theo bài học F-229-T4-17.

## §9. Giao phẩm + xác minh sau khi ghi

- LIMITS này: `docs/PHASE9_ROUND231_T56_LIMITS.md` (size/md5 xem báo cáo cuối của T56-231 cho điều phối — T10 md5 độc lập lúc đóng sổ).
- `.done`: `hidden_files/round231-t56/.done` (0 B) + `docs/PHASE9_ROUND231_T56_LIMITS.md.done` (0 B).
- Paths stage: `~/workspace/repo-1-push/paths-loop/phase9-round231-t56.txt` (2 entry NUL: LIMITS + LIMITS.md.done — theo tiền lệ 227/228/229/230).
- Evidence tại `hidden_files/round231-t56/`: `POSTBOOT_PASS` (#179, 325 B / `b91e32a7`), `POSTBOOT_PASS-82de4239` (#178, 315 B / `97df827d`), `replay-watch-231.sh` + `replay-watch-231.log` (45 poll, 0 W1-SKIP), `t5-postboot-poll0-2da672dd.log` (852 B, FAIL), `t5-postboot-repair-2da672dd.log` (1.405 B, RE-CHECK PASS) + `t5-postboot-repair-apt-2da672dd.log` (137 dòng), `t5-postboot-poll1-2da672dd.log` (790 B / `16ba731a`, exit 0), `dpkg-log-1727-frozen-2da672dd.log` (125.338 B / `8f644529`), `prune-candidates.txt` + `prune-deleted.txt` + `prune-time.txt`, `nohup.log` (0 B).
- Ngoài repo-1 (không stage): `/etc/systemd/system/t56-redo-after-reboot.service` (md5 `c4b21575`, enabled) + symlink `multi-user.target.wants/`; `hidden_files/t56-redo-request` (md5 `115e8405`); `hidden_files/t56-redo.log` (+1 dòng REDO-SAME-BOOT 05:49:20Z).
