# T56-228 — WATCHER / POSTBOOT #175 (đề xuất) + PRUNE 99

## §0. Nguồn đã kiểm (lúc mở đợt, trước khi viết gì + kiểm lại trước khi viết cờ)

| Nguồn | Kích thước | md5 | Kết luận |
|---|---|---|---|
| aggregate-227 (§14.2-227 bản parent) | 105.561 B | `c2ec0f08…` | Khớp brief |
| GAP (pre-§156, lúc mở) | 1.549.162 B | `48ef7da2…` | Khớp brief (2.919 dòng) |
| GAP (sau §156, lúc đóng cờ) | 1.555.669 B | `6eb7fcdfe0a…` | Append §156 HỢP PHÁP (xem §0.1) |
| aggregate-226 (§14.2-226 bản parent) | 54.459 B | `0af70ac3…` | Kiểm lại cho F-227-T56-4 (xem §7) |

Kiểm lại trước khi viết cờ (21:22Z): aggregate-227 + GAP đều giữ nguyên md5 trên — KHÔNG có lật nguồn nào trong đợt. Tranh chấp tác giả ĐÃ NGÃ NGŨ từ (q)-223: narrative của parent là ĐÚNG. KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết.

### §0.1. GAP §156 — append HỢP PHÁP của T01-228 (xác minh 20:51Z)

GAP lúc mở đợt: 1.549.162 B / `48ef7da218d7c8887641ccef30ec3ba0` / 2.919 dòng; sau append §156 (T01-228, ~20:51Z): **1.555.669 B / `6eb7fcdfe0a406d29b0e663a639e9be4` / 2.926 dòng** (+6.507 B, +7 dòng), §155 còn nguyên ở dòng 2913, §156 ở dòng 2920. T56 xác minh độc lập bằng đối chiếu nội dung (KHÔNG có file section156 riêng trên đĩa để so byte-identical — T01-228 không có thư mục round228-t01; đây là caveat, không phải nghi vấn): mọi số §156 giao với đếm độc lập của T56 đều KHỚP — dpkg 1.519 dòng md5 `80538a0a`, marker `cb7102c0` 239 B, ENOSPC 11 dòng @ 20:48:27Z (nằm giữa đếm của T56: 7 @ 20:44Z và 14 @ 20:51:37Z), boot_id/btime #174/#175, parent-227 = 267, số đếm đợt 227 = 13/112/112/111. Nội dung §156: survey 2 boot mới + đính chính dòng cuối §155 + trạng thái mở đợt 228 (12/12 luồng đã spawn). **Đây là append hợp pháp của luồng trong đợt, KHÔNG phải viết lại sau khi đóng.** Số hiệu boot #174/#175 là ĐỀ XUẤT của T01-228, parent quyết lúc đóng 228 — T56 dùng kèm chú thích "(đề xuất)" trong toàn bộ cờ này.

**Verdict: CHẤP NHẬN.** Watcher-228 chạy, POSTBOOT #175 đã ghi + xác minh độc lập, prune 99 XONG 1 phần, REDO sau reboot TRIỂN KHAI XONG.

## §1. Watcher-228 + POSTBOOT #175 (đề xuất)

- **Watcher-228: pid 47939, START 21:11:32Z, boot #175 (đề xuất).** Spawn ~35 phút sau khi nhận brief (handoff giao 20:38Z) — trễ do cửa DECODE 20:48:03Z + 2 cửa W1 21:02:29–21:10:20Z chặn mọi lần ghi của T56 (xem §6), không phải do T56 chậm.
- **Khoảng không-watcher 227→228 = 58h24m08s** (poll cuối watcher-227 v2 10:47:24Z 01/12 → START watcher-228 21:11:32Z 03/12) — dài nhất từng ghi (vượt 4.383 s đợt 227). Nguyên nhân: không có đợt nào chạy 01–03/12 (token reset; đợt 227 đóng muộn ~18:00Z 03/12) + watcher-227 v2 chết không có dòng END (xem F-228-T56-2).
- **Boot #175 (đề xuất): btime 1796330077 = 20:34:37Z 03/12, boot_id `19114ccf-6283-4c84-9e4b-0c588eb6c2c6`** (xác minh độc lập: `/proc/stat` btime + `/proc/sys/kernel/random/boot_id` + journal idx 0 duy nhất). **#174 chết ~20:34:37Z, sống 10.934 s** (17:32:23Z → 20:34:37Z).
- **Host replay CÓ chạy trên #175:** dpkg.log reset 2 dòng 20:35:42Z ("startup packages configure") → 1.519 dòng lúc 20:38:05Z; apt history.log 52 entry 20:36:23–20:38:04Z (toàn bộ entry 03/12 đều trong khung này). Khác #173 (host không replay).
- **POSTBOOT #175 — FLAG-WRITTEN 21:11:32Z**, mode `replay-day-du`, poll=0. File `hidden_files/round228-t56/POSTBOOT_PASS`: **315 B, md5 `77fac86ab335e66a9b80ee63e8f2b6b5`**. Nội dung: `boot 19114ccf-6283-4c84-9e4b-0c588eb6c2c6 (btime 2026-12-03 20:34:37Z; watcher-228) — replay-day-du: dpkg 1519 dong; cache 175 .deb; lists 37; postboot PASS poll0 doc lap exit 0 luc 2026-12-03T21:11:32Z; POSTBOOT_PASS moi ghi 2026-12-03T21:11:32Z poll=0 (replay-day-du); co cu ea6a7aec luu POSTBOOT_PASS-ea6a7aec`.
- **Poll0: exit=0 (hoàn tất 21:11:32Z — ngay poll đầu, dpkg đã đóng băng 33 phút nên stable=1 ngay).** PASS wrapper K1, PASS libs (đủ 5: libevent/libEGL/libavif/libdw/libevdev), PASS GST (isomp4 + libav qua thư mục thật; 269 plugin hệ thống = 269 debroot), PASS apt (đủ 11 gói WebKit/GST, kể cả libevdev2) — **KẾT LUẬN: ĐỦ ĐIỀU KIỆN chạy WebKit**. Log: `t5-postboot-poll0-19114ccf.log` (790 B).
- **Verify độc lập (T56 chạy lại check-only 21:17:34Z): exit=0**, PASS wrapper / PASS libs / PASS GST / PASS apt, KẾT LUẬN đủ điều kiện WebKit — byte-identical với poll0 gốc (790 B cả hai). Log: `t5-postboot-poll0-verify-228-19114ccf.log`.
- **Cờ cũ #173 giữ nguyên** tại `POSTBOOT_PASS-ea6a7aec` (324 B, md5 `59f7723b…` — khớp đúng md5 POSTBOOT_PASS #173 đợt 227); cờ #172 giữ tại `POSTBOOT_PASS-11d65114` và cờ #171 tại `POSTBOOT_PASS-5a83b732` trong `round227-t56` (đã kiểm tồn tại lúc đóng cờ).
- **dpkg.log 1519 dòng, md5 `80538a0a`** (bản sao frozen `dpkg-log-1519-frozen-19114ccf.log` cùng md5, 112.599 B, ghi 21:17:34Z); cache 175, lists 37, gst_sys 269.
- **Replay #175 = REPLAY (quan sát sơ bộ — verdict chính thức thuộc T5-228).** **Tổng thời gian boot → cờ: 36m55s** (20:34:37Z → 21:11:32Z — dài vì đợt 228 mở muộn 1 phút sau reboot nhưng T56 bị chặn ghi tới 21:11Z, không phải vì replay chậm; replay của host xong từ 20:38:05Z).
- **Watcher còn sống lúc đóng cờ** (pid 47939, 16 poll @ 21:19:18Z, dpkg 1519/`80538a0a` ổn định, 0 W1-SKIP). Watcher chỉ sống trong đợt 228 (END 23:35:51Z); T56-229 PHẢI spawn watcher-229 kịp thời sau 23:35:51Z. Việc T4-228/P3-228 dùng POSTBOOT #175 làm gate thuộc LIMITS của các luồng đó.

## §2. Boot #174 — KHÔNG có POSTBOOT (nợ, không đếm lại được)

- **#174 (đề xuất): boot_id `e89d21fc-1eac-47f6-94c9-2e90b04ce560`, btime 1796319143 = 17:32:23Z 03/12, sống 10.934 s** (→ 20:34:37Z). Trong đời nó chỉ có run c3b5a9be (retry đóng 227) chạy 17:35:51Z–20:37:28Z (theo §156).
- **KHÔNG còn bằng chứng nào để viết POSTBOOT cho #174:** journal volatile đã mất theo reboot (`journalctl --list-boots` chỉ còn #175); apt history.log ngày 03/12 có 0 entry trong khung 17:32–20:34Z (cả 52 entry đều 20:36–20:38Z của #175) — host KHÔNG replay trên #174 (cùng mẫu #173, khác #171/#172/#175); dpkg.log reset theo reboot #175; `/tmp/l8-postboot-apt.log` không còn. Tiền lệ #169: không xác nhận chính thức, chỉ đánh số theo chuỗi.
- **Đính chính (§156): #173 sống 201.998 s** (09:25:45Z 01/12 → 17:32:23Z 03/12 ≈ 56,1 giờ), KHÔNG phải 7.209 s — 7.209 s là tuổi thọ của #172 (07:25:36Z → 09:25:45Z 01/12). Brief T56-228 (viết trước §156) chưa có số này; header watcher-228 đã sửa theo §156 trước khi spawn.

## §3. Prune 99 — XONG 1 phần (queue 61 → 60)

| Phần | File | mtime | Mốc 168h | Xóa lúc | Queue |
|---|---|---|---|---|---|
| 1 | `cooldown-t0-round185` | 2026-11-24 11:46:41.102107219Z | 2026-12-01 11:46:41Z | 2026-12-03T21:13:06Z | 61 → 60 |

- **Phần 1 (t0-round185):** mốc ĐÃ QUA từ đợt 227 (đợt 228 là đợt đầu tiên sau khoảng dừng 01–03/12). Waiter (pid 48055, START 21:11:36Z, TARGET = spawn +90 s) GATE-OK 21:13:06Z (W1 vắng cả 3 đường, DECODE vắng, 0 attempt, lock `t4 RELEASED hold_s=209` 21:10:20Z) rồi xóa. Bằng chứng: `prune-deleted.txt`, `prune-time.txt` (21:13:06Z), `prune-candidates.txt`, `waiter-prune99.log`. Waiter DONE 21:13:06Z, đã thoát. **Queue cuối đợt (lúc đóng cờ): 60.**
- **TỒN ĐỌNG — 21 file khác cũng đã quá mốc trước khi đợt 228 mở** (do không có đợt nào chạy 01–03/12). T56-228 CHỈ xóa file brief chỉ định (prune 99 = t0-round185), KHÔNG xóa tồn đọng — để điều phối quyết (xóa dồn 21 file trong một lượt sẽ đổi queue 60 → 39 và phá nhịp đánh số prune 1 file/lượt). Danh sách đầy đủ (mtime → mốc 168h):
  - t8-round185: 11-24 12:22:57 → 12-01 12:22:57Z
  - t0-round186: 11-24 18:01:22 → 12-01 18:01:22Z; t8-round186: 11-24 18:49:45 → 12-01 18:49:45Z
  - t0-round187: 11-24 21:01:19 → 12-01 21:01:19Z; t8-round187: 11-24 21:48:49 → 12-01 21:48:49Z
  - t0-round188: 11-25 00:15:45 → 12-02 00:15:45Z; t8-round188: 11-25 02:04:09 → 12-02 02:04:09Z
  - t0-round189: 11-25 03:21:02 → 12-02 03:21:02Z; t8-round189: 11-25 03:44:45 → 12-02 03:44:45Z
  - t01-round191: 11-25 08:51:44 → 12-02 08:51:44Z; t8-round191: 11-25 09:48:44 → 12-02 09:48:44Z
  - t01-round192: 11-25 15:01:09 → 12-02 15:01:09Z; t8-round192: 11-25 17:04:58 → 12-02 17:04:58Z
  - t01-round193: 11-25 21:07:41 → 12-02 21:07:41Z; t8-round193: 11-25 22:11:07 → 12-02 22:11:07Z
  - t01-round194: 11-26 03:17:31 → 12-03 03:17:31Z; t8-round194: 11-26 04:16:34 → 12-03 04:16:34Z
  - t01-round195: 11-26 08:46:54 → 12-03 08:46:54Z; t8-round195: 11-26 09:56:12 → 12-03 09:56:12Z
  - t01-round196: 11-26 14:48:54 → 12-03 14:48:54Z; t8-round196: 11-26 16:47:56 → 12-03 16:47:56Z
- **2 mốc rơi TRONG đợt 228:** `cooldown-t01-round197` (mtime 11-26 20:50:33Z → mốc 12-03 20:50:33Z, đã qua trong lúc T56 bị chặn ghi — KHÔNG xóa trong đợt này) và `cooldown-t8-round197` (mtime 11-26 22:17:58Z → mốc 12-03 22:17:58Z, trước hạn cứng 23:35:51Z). Cả hai là ứng viên prune 100/101 cho T56-229 / điều phối quyết theo quy trình đứng.

## §4. Số đứng — xác minh độc lập từ `vite-lock-v2.log`

| Chỉ số | Lúc mở (20:40Z) | Lúc đóng (21:19Z) | Thay đổi |
|---|---|---|---|
| TICKET | 1.120 | 1.122 | +2 |
| ACQUIRED | 1.108 | 1.110 | +2 |
| RELEASED | 1.094 | 1.096 | +2 |
| COOLDOWN | 523 | 524 | +1 |
| **STALE-LOCK** | **14** | **14** | 0 |
| STALE-TICKET | 1 | 1 | 0 |

- **STALE đứng = 14** (chỉ STALE-LOCK), GIỮ nguyên so với đợt 227. ACQ−REL = 1.110 − 1.096 = **14 ✓**. 2 chu kỳ lock mới trong đợt 228, đều của T4: #1 21:02:29Z TICKET/ACQUIRED → 21:06:36Z RELEASED (hold 247 s) → 21:06:38Z COOLDOWN; #2 21:06:51Z TICKET/ACQUIRED (wait 13 s) → 21:10:20Z RELEASED (hold 209 s), KHÔNG có dòng COOLDOWN (mẫu tùy chu kỳ — xem F-227-T56-1).
- Sự kiện lock cuối lúc đóng cờ: `t4 RELEASED hold_s=209` 21:10:20Z — không có lock đang giữ.
- Marker boot `~/.config/vcut-persistence-marker` **không đổi** (`cb7102c0cd6ea296759d9a5293159492`, 239 B — khớp T01-225 §10 / T56-226 §3 / T56-227 §4 / GAP §156).
- **(A) 59 / green-suite 87 — GIỮ** (không có chạy sạch 120/120 mới nào trên #174/#175 để làm căn cứ +1 — tiền lệ 211; T56 không chạy harness).

## §5. ENOSPC thô — prefreeze, FINAL thuộc T2

### #175 (đang chạy — đề xuất)

- T56 đếm lại: 20:44Z = **7 dòng** (dòng đầu 20:36:32Z = btime +115 s); 20:48:27Z = **11 dòng** (theo §156 — khớp chuỗi); 20:51:37Z = **14 dòng**; 20:55:49Z = **17 dòng**; ~21:15Z = **35 dòng**; 21:19:18Z = **38 dòng**; 21:22:10Z = **40 dòng** (dòng cuối ~21:21Z); 21:29:00Z = **47 dòng**. Service retry ~60–70 s/lần — cùng nhịp #172/#173. **Tất cả đều là `home-assistant-ensure.service`** (0 dòng ngoài service này). Đây là số thô prefreeze lúc đóng cờ T56; FINAL #175 thuộc T2-229.

### #174 (chết 20:34:37Z — không đếm được)

- Không có observer nào trong đời #174 (không watcher, journal mất, dpkg reset, 0 apt activity). Số ENOSPC FINAL #174 KHÔNG khôi phục được; T2-228/parent quyết (ghi nhận là không xác định được, không phải 0).

### #172 / #173 (journal MẤT theo reboot — nhắc lại ranh giới)

- #172: dãy thô cuối cùng của T56-227: 36 → 47 → 48 dòng; FINAL #172 thuộc T2-228.
- #173: dãy thô cuối cùng của T56-227: 24 → 67 dòng @ 10:43Z 01/12 (chưa phải FINAL — #173 sống tiếp tới 17:32:23Z 03/12); FINAL #173 thuộc T2-228. T56 KHÔNG tự phán FINAL nào (xem F-228-T56-5).

## §6. Kỷ luật W1 / DECODE — 2 cửa W1, 3 cửa DECODE + 2 lần ghi trễ gate (tự phát hiện)

- **W1: 2 cửa, đều của T4-228.** Cửa 1: 21:02:29–21:06:36Z (hold 247 s); cửa 2: 21:06:51–21:10:20Z (hold 209 s), cách cửa 1 chỉ 15 s. Watcher-228 spawn 21:11:32Z — SAU khi cả hai cửa đóng — nên **0 dòng log poll nào của watcher rơi trong cửa W1** (0 W1-SKIP-SUMMARY @ 21:19:18Z, 16 poll). Trên #174 không có cửa W1 nào được quan sát (không watcher).
- **DECODE: 4 cửa (P3-228).** Cửa 1: 20:48:03–~20:56:42Z; cửa 2: 21:13:10–~21:17:24Z; cửa 3: 21:18:07–~21:22:00Z; cửa 4: 21:23:47–~21:28:02Z. Watcher ghi poll trong cửa DECODE #2/#3/#4 — **miễn trừ (a) §7.4** (log của lớp đo lường đứng: replay-watch append theo cadence — đã phán 0 vi phạm ở (p)-204..208 + (p2)-212). Không có dữ liệu đo nào của T56 ghi trong cửa. Các lần ghi của T56 đều kiểm gate trước (trừ 2 lần trễ ghi ở F-228-T56-1 dưới đây); 2 lần lệnh verify bị gate chặn đúng luật (xem dưới).
- **F-228-T56-1 — 3 lần ghi trễ gate (T56 tự phát hiện + tự báo cáo; 0 ảnh hưởng đo lường).** (1) 20:48:14Z: file `t56-redo-after-reboot.sh` (3.173 B) ghi lúc cửa DECODE #1 đã mở 11 s (mở 20:48:03Z) — do muse.write dựa vào gate-check lúc 20:47Z thay vì kiểm trong cùng lệnh (file patch228.py ghi 20:48:02Z, ~0,6 s TRƯỚC khi cửa mở, là sạch). (2) ~21:02:5xZ: lệnh test REDO bị gate chặn đúng ở đoạn đầu (W1 #1 mở 21:02:29Z), nhưng cấu trúc `;`/`&&` để 2 lệnh `printf` ghi marker test chạy tiếp trong cửa W1 #1. (3) 21:23:58Z: file LIMITS này landing 11 s sau khi cửa DECODE #4 mở (21:23:47Z) — lệnh muse.write phát ra lúc gate sạch (kiểm 21:22:10Z) nhưng file 24.070 B landing chậm, lọt vào cửa. Cùng căn nguyên: ghi bằng file-tool sau một lần kiểm rời, không kiểm trong cùng lệnh. Cả hai lần ghi đều vào file bookkeeping riêng của T56 trong `hidden_files/` (không luồng đo nào đọc; không chạm dữ liệu đo, dpkg, decode hay lock log; không chạy việc nặng nào trong cửa) — **0 ảnh hưởng đo lường**. Bằng chứng: marker test còn nguyên sau đó; `t56-redo.log` KHÔNG tồn tại cho tới lần chạy lại sạch 21:10:37Z (rlog của redo script tự bỏ qua ghi khi marker hiện — kỷ luật gate trong script hoạt động đúng). Đã sửa quy trình ngay trong đợt: mọi lần ghi sau đó đều guard-then-act trong CÙNG lệnh (`[ kiểm tra ] || exit 1; <ghi>`); không dùng `;` trước lần ghi sau gate-check. **Việc 2 lần trễ này có tính là VI PHẠM W1/DECODE trong chuỗi hay không — T56 trình bày sự thật, KHÔNG tự phán; parent quyết ở §14.2-228.**
- **Mọi lần ghi/việc nặng của T56 trong đợt (15 lần, kèm trạng thái gate):** (1) mkdir + cp script 20:47Z — gate sạch ✓; (2) muse.write patch228.py 20:48:02Z — gate sạch ✓ (0,6 s trước khi DECODE mở); (3) muse.write t56-redo-after-reboot.sh 20:48:14Z — TRỄ GATE (F-228-T56-1/1); (4) lệnh patch ~20:48:4xZ — gate FAIL → abort, không ghi ✓; (5) sửa header + chạy patch ~20:57Z — gate sạch ✓; (6) fix228b 21:01:54Z — gate sạch ✓; (7) test REDO ~21:02:5xZ — gate FAIL ở đoạn đầu nhưng 2 printf test-marker chạy tiếp trong W1 #1 (F-228-T56-1/2); (8) test REDO chạy lại 21:10:37Z — gate sạch ✓ (3/3 PASS); (9) marker thật + cài unit 21:10:5xZ — gate sạch ✓; (10) spawn watcher 21:11:32Z — gate sạch ✓; (11) spawn waiter 21:11:36Z — gate sạch ✓; (12) lệnh verify poll0 ~21:13:4xZ — gate FAIL (DECODE #2) → abort, không ghi ✓; (13) verify poll0 + đóng băng dpkg 21:17:34Z — gate sạch ✓; (14) viết LIMITS 21:23:58Z — TRỄ GATE (F-228-T56-1/3, xem dưới); (15) .done + paths 21:29:00Z — gate sạch ✓. **0 lần chạy việc nặng nào (probe/chạy đo) phát ra trong lúc marker hiện.**
- **Chuỗi (nền cho 229 — parent phán ở §14.2-228; T56 không tự phán):** W1 0 vi phạm mới trong đợt 228 (trừ F-228-T56-1 chờ parent phán); nền sau (s)-227 là chuỗi 0 vi phạm **1** (F-227-T4-8/F-227-T4-12/F-227-P4-6/F-227-T56-1 đều KHÔNG vi phạm → 0 → 1). DECODE riêng **6** sau (s)-227 (F-227-P2-1 VI PHẠM → 5 → 6); 0 vi phạm DECODE mới trong đợt 228.

## §7. Findings mới

- **F-228-T56-1 — 3 lần ghi trễ gate (tự phát hiện + tự báo cáo).** Xem §6. Bài học: gate-check phải gắn với chính lệnh ghi (cùng lệnh, `|| exit 1`), không dựa vào lần kiểm của lệnh trước — cửa có thể mở trong khoảng trống vài chục giây giữa hai lệnh; và không bao giờ để `;` nối tiếp sau một gate-check khi phần sau còn ghi.
- **F-228-T56-2 — Khoảng không-watcher ~58h, dài nhất từng ghi.** Watcher-227 v2 (pid 3250) poll cuối 10:47:24Z 01/12 (223 poll), KHÔNG có dòng END — chết không rõ nguyên nhân (không phải theo END 11:35:51Z; không journal để tra). Khoảng trống kéo dài vì không có đợt nào chạy 01–03/12. REDO sau reboot (xem dưới) chỉ xử lý reboot GIỮA đợt — khoảng trống GIỮA các đợt vẫn cần lượt cron spawn T56 kịp thời; đề xuất đứng (nhắc lại F-198-T5-1): giữ nhịp spawn watcher ngay đầu mỗi đợt, không để trễ 35 phút như đợt này (phần lớn do cửa đo chặn ghi — là đúng luật, nhưng khoảng trống vẫn dài).
- **F-228-T56-3 — 4 lỗi patch script chuyển vòng (tự phát hiện bằng diff/grep + tự sửa TRƯỚC khi spawn — KHÔNG ảnh hưởng vận hành).** (a) `OLD_T5_DIR` trỏ nhầm round228-t56 (lỗi thứ tự: global `227`→`228` đổi cả dòng `round226`→`round227` vừa sửa) — hậu quả nếu không sửa: cờ cũ #173 không được copy sang `POSTBOOT_PASS-ea6a7aec`. (b) pgrep `run-attempt-227` — chuỗi thật là `[r]un-attempt-227` (không có `run-` liền nhau) nên replace không khớp — waiter đã kiểm nhầm attempt (may là không có attempt nào chạy lúc prune nên không ảnh hưởng kết quả). (c) LINE= vẫn là text prune 98 (regex viết khớp text MỚI `prune 99` thay vì text CŨ `prune 98`, + escape thừa) — file prune-candidates đã suýt ghi sai mtime/mốc. (d) START log ghi target cũ 2026-12-01T10:41:58Z (chỉ sai text log; biến TARGET đã đúng). Đã sửa bằng `fix228b.py` (assert từng chỗ) + verify bằng diff/grep/`bash -n`; `patch228.py` giữ nguyên làm bằng chứng (không sửa lại để khỏi xóa dấu vết). Bài học: patch script chuyển vòng phải được diff ĐẦY ĐỦ trước khi spawn — T56-228 đã diff nhưng đọc sót 3 chỗ, chỉ phát hiện khi grep lại sau SYNTAX-OK.
- **F-228-T56-4 — Aggregate-226 §7 (T7-226) vẫn mang nhận định (q) từ baseline đảo ngược: XÁC NHẬN LẠI, KHÔNG dùng làm nguồn.** §14.2-227 (q) bản parent (aggregate-227 105.561 B / `c2ec0f08`, đã kiểm md5): parent-226 = lần thứ 263 (T10-226 260→261; điều phối 262; parent 262→263). §7 của aggregate-226 ghi "(q) neo của brief đợt 226 là ĐÚNG (T10-226 257→258; điều phối-226 = 259; parent-226 259→260)" là SAI −3 (xây trên parent-225 = 257 của bản điền sẵn #31 thay vì 259 thật). Aggregate-226 đã đóng nên KHÔNG sửa — **T10-228 phải dùng (q) parent, không dùng §7.** Xem §9.
- **F-228-T56-5 — Ranh giới trách nhiệm FINAL ENOSPC (mở rộng F-227-T56-5).** (a) Host KHÔNG replay trên #174 (0 apt activity trong đời boot; tiền lệ #173). (b) Journal volatile mất theo reboot nên FINAL #172/#173 không đếm lại được từ journal — thuộc T2-228; T56 chỉ giữ dãy thô prefreeze (xem §5). (c) FINAL #175 thuộc T2-229; T56 chỉ ghi số thô prefreeze tới lúc đóng cờ (40 dòng @ 21:22:10Z). T56 KHÔNG tự phán FINAL nào.
- **F-228-T56-6 — T4-228 mở 2 cửa W1 liên tiếp cách nhau 15 s** (RELEASED #1 21:06:36Z → TICKET #2 21:06:51Z); chu kỳ #2 KHÔNG có dòng COOLDOWN (mẫu đã biết). Waiter prune 99 chờ qua cả hai cửa (GATE-OK 21:13:06Z). Không ảnh hưởng gì thêm — chỉ ghi nhận nhịp đo yên dày của T4 đầu đợt.
- **REDO sau reboot — TRIỂN KHAI XONG (nợ F-226-T8-9 phần còn lại).** Script `hidden_files/t56-redo-after-reboot.sh` (3.173 B) + marker `hidden_files/t56-redo-request` (md5 `8bfa26ea`) + unit `/etc/systemd/system/t56-redo-after-reboot.service` (md5 `8c435192`, **enabled**, `systemd-analyze verify` OK). Luật respawn: chỉ khi marker còn hiệu lực + chưa qua END + boot ĐÃ ĐỔI so với lúc spawn + chưa có watcher chạy; cùng-boot watcher chết thì KHÔNG respawn (để T56 xử lý tay); marker quá END thì dọn ở lần boot sau; marker giả (SCRIPT/ROUND_DIR không khớp mẫu `*/round<N>-t56/replay-watch-<N>.sh`) thì từ chối, giữ marker làm bằng chứng; script đọc marker bằng grep/sed, KHÔNG source (chống marker giả chứa shell code); log chỉ ghi khi W1 + DECODE đều vắng. Test 3/3 PASS lúc 21:10:37Z (no-marker im lặng exit 0; expired → dọn marker; bad script → từ chối). Hạn chế: **CHƯA test sống qua reboot thật** (không thể reboot cell để test); `KillMode=none` bị systemd-analyze cảnh báo deprecated (nhưng CẦN để watcher sống sau khi oneshot thoát — ghi nhận để xem lại sau); T56-229 kiểm lại unit còn enabled + marker còn hiệu lực lúc mở đợt.
- **Nợ .done đợt 226 — NHẮC LẠI, chưa có quyết mới:** (q)-226 ghi ".done của P1/T56/T9 tồn tại trên đĩa nhưng không có trong paths file của chính luồng". T56-227 đã xác minh (xem LIMITS-227 §7). Đợt 228: T56-228 KHÔNG tự thêm vào paths đợt 226 — để parent/T10-228 quyết cách stage muộn lúc push. Thêm nữa: đợt 228 này T56 nộp đủ cả `.done` trong paths (2 entry: LIMITS + docs `.done`) theo tiền lệ 227.

## §8. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND228_T56_LIMITS.md` (xem md5 ở .done).
- `.done`: `hidden_files/round228-t56/.done` (0 B) + `docs/PHASE9_ROUND228_T56_LIMITS.md.done` (0 B).
- Paths: `phase9-round228-t56.txt` (NUL-delimited, 2 entry: LIMITS + docs .done).
- Evidence tại `hidden_files/round228-t56/`: `POSTBOOT_PASS` (#175, 315 B / `77fac86a`), `POSTBOOT_PASS-ea6a7aec` (#173, 324 B / `59f7723b`), `replay-watch-228.sh` (14.496 B) + `replay-watch-228.log` (16 poll @ 21:19:18Z, 1 FLAG-WRITTEN, 0 W1-SKIP), `dpkg-log-1519-frozen-19114ccf.log` (1519 dòng / `80538a0a`, 112.599 B), `t5-postboot-poll0-19114ccf.log` + `t5-postboot-poll0-verify-228-19114ccf.log` (identical, 790 B), `waiter-prune99.sh` (4.106 B) + `waiter-prune99.log`, `prune-deleted.txt` + `prune-time.txt` + `prune-candidates.txt`, `patch228.py` + `fix228b.py`, `nohup.log` + `nohup-waiter-prune99.log`.
- REDO: `hidden_files/t56-redo-after-reboot.sh` (3.173 B) + `hidden_files/t56-redo-request` (md5 `8bfa26ea`) + `hidden_files/t56-redo.log` (2 dòng test 21:10:37Z) + `/etc/systemd/system/t56-redo-after-reboot.service` (md5 `8c435192`, enabled).

## §9. (q) — chuỗi đếm (theo §14.2-227 (q) của parent)

T10-228 trước 267 → sau 268; điều phối-228 = 269; parent-228 trước 269 → sau 270.

**Căn cứ:** parent-227 = lần thứ 267 liên tiếp (§14.2-227 (q), parent xác minh độc lập 2 phương pháp: T10-227 trước 264 → sau 265; điều phối-227 = 266; parent-227 trước 266 → sau 267). T10-228 trước = parent-227 sau = 267. **KHÔNG dùng** §14.1 (q) của T10-227 **hay** bản điền sẵn (cả 12 luồng đợt 227 đều brief sai −1 — xem §14.2-227 (a)) **hay** §7 của aggregate-226 (T7-226, xem F-228-T56-4).

Không push GitHub.
