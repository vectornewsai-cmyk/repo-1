# T56-269 — O8 cross-check / POSTBOOT / watcher / STALE / F-268-T56-1/2 / Xvfb :199 — ĐỢT 269

# Nộp: 04:27:40Z 10/12/2026 (11:27:40 +07). Đợt mở 02:35:51Z 10/12/2026 (09:35:51 +07); hạn cứng 05:35:51Z; hạn nộp cờ ~04:35:51Z (FREEZE).
# Boot lúc mở đợt: #248, btime 1796870107 = 02:35:07Z, boot_id be72c7f7-f8fc-4e1b-89f4-3b987929946e (reboot #67 ~44 s trước khi đợt mở; T1-269 + T2-269 xác minh trực tiếp, KHỚP brief).
# Reboot TRONG đợt: #68 (#248→#249, 02:52:04Z) — #248 sống 1.017 s; #249 bb895581-e9fb-434c-bca7-c4625ccea1d0, btime 1796871124 = 02:52:04Z, còn sống lúc nộp.
# Cách đánh số CHUẨN P4 đợt 268 (parent (p)-268 (7)/(25)): #247 = 9018aeb3, #248 = be72c7f7, #249 = bb895581 — giữ đúng từ đầu, không lệch +1.
# DECODE-269: S1/D1 mở 02:50:04Z (P3); D1 mở lại 02:54:02Z sau #68; GO 03:29:41Z (trap). T56 KHÔNG ghi file nào trong cửa (xem §7).

## §1. Verdict (tóm tắt — MỘT BẢN DUY NHẤT, không header stale; bài học (p)-268 (22))

- **POSTBOOT #247 = PASS FINAL (T56-269 phán; T5-269 §1b phán cùng):** cờ `round268-t56/POSTBOOT_PASS-9018aeb3` 1.278 B / md5 `0c07735428183b8236cf324614b6be6e`, mtime 20:15:13.986Z; Replay DONE 20:05:14Z + poll0 DU DIEU KIEN 20:05:15Z; triple poll byte-identical 816 B / `594c8a57` (t56-poll0 20:14:30Z = t56-poll2 20:14:09Z = t5-poll0 20:05:15Z — kiểm lại md5 trực tiếp đợt này, KHỚP T56-268 từng số); #247 chết 02:35:07Z theo #67, sống 24.026 s → FINAL-eligible. Parent (g)-268 đã ghi PASS CHƯA FINAL; T56-269 phán FINAL khi #247 chết — nay #247 đã chết.
- **POSTBOOT #248 = KHÔNG PASS, ĐÃ ĐÓNG:** replay XONG (dpkg 1.569 dòng, gói cuối libc-bin 02:37:59Z boot+2m52s, md5 `b1ec271b`, cache 180, lists 39, GST 269) NHƯNG KHÔNG CÓ poll0/poll2/selfcheck/cờ nào — marker DECODE mở 02:50:04Z, rồi #68 giết #248 lúc 02:52:04Z trước khi T56 kịp poll (T5-269 §1d xác nhận cùng: không watcher, không cờ, replay không quan sát được; kit T5-269 trống lúc kiểm 02:55Z). Replay xong mà chưa kiểm chứng thì KHÔNG PASS — T56 không phán PASS trên dữ kiện chưa đo.
- **POSTBOOT #249 = PASS (chưa FINAL — #249 còn sống lúc viết):** cờ mới `round269-t56/POSTBOOT_PASS-bb895581`, **1.295 B / md5 `a6a799d31846e34533f47c4877da7612`**, mtime **03:33:25Z** (bản sửa số replay — xem §2). poll0 = poll2 = t5-poll0: **816 B / `0eb113bf`**, exit 0, `DU DIEU KIEN`; selfcheck 929 B / `b35debcddfa6dcf6d8d447fadcc3e9ac`. Replay DONE 02:58:29Z, watcher REPLAY_DONE 03:30:02Z. T5-269 §1d kiểm độc lập KHỚP từng số (cờ 1.295 B / `a6a799d3` / 03:33:25Z).
- **O8 cross-check: 2/3 PASS (webkit1=1, webkit2=0, chromium=0) — DONE 03:59:39Z trên #249, bundle mới index-a5iXP8B5.js.** Gate PASS poll 1 (03:55:29Z) bằng cờ POSTBOOT #249. S2 TrackPanel: `maskPanel=true, trackPanel=true` ở CẢ 3 attempt — gốc F-268-T8-4 ĐÃ SỬA (xem §5). Attempt1 exit=1 chỉ vì E0 (WebSocket vite refused ×3 — lỗi môi trường, không phải sản phẩm); attempt2 + chromium đều 21/21. T8 (owner) đang chạy harness, chưa nộp LIMITS — T56 KHÔNG phán chuỗi O8/84l10/86n2; owner quyết.
- **Harness 5 pha (T56): ALL DONE 03:53:16Z (14m37s) — ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0** — FULL PASS (webkit 86n2=-1 = skip theo thiết kế, F-259-T8-1). Đối chứng độc lập cho T8 khi họ xong. Xem §5.3.
- **Xvfb :199 — CƠ CHẾ BÁO HIỆU ĐÃ TRIỂN KHAI + CHẠY THẬT (xem §4):** T8-269 viết `xvfb-199-claim.sh` + `test-claim.sh` 02:50Z; T56-269 CHẤP NHẬN làm cơ chế chung duy nhất (bản helper riêng của T56 đã xóa ngay khi phát hiện bản T8); test 6/6 PASS (03:36Z); nối vào cả 3 driver T56 dùng :199. Sản xuất: T56 claim 03:38:44Z → nhả 03:53:16Z; T8 claim 03:53:21Z (5 s sau) — serialize đúng, KHÔNG còn xung đột kiểu 20:01–20:03Z đợt 268.
- **STALE GIỮ 29 (số thô 30 gồm 1 running hold của T8 đang chạy):** ACQ 1.508, REL 1.478, orphans thô 30 (04:05:49Z) — lock t8-round269 04:04:36Z port 5490 VẪN ĐANG GIỮ (driver T8 pid 40963 sống, vite listen pid 72784) nên KHÔNG phải orphan. Prune 138 chạy xong 04:05:49Z, deleted []. Xem §8.
- **F-268-T56-1: KHÔNG tái phát trong 269** — gen 20 spawn stdout→/dev/null, KHÔNG tạo file spawn log nào (không còn gì để truncate); watcher log birth 02:53:51Z trong khe marker HẠ, 3 dòng đầu bị nuốt đúng luật (xem §3/§7).
- **F-268-T56-2: XÁC NHẬN NỘI DUNG lần sửa 18:38:15Z (xem §7.3)** — re-baseline script #244→#245 để spawn gen 17; KHÔNG đổi logic fix. Byte-diff chính xác KHÔNG khôi phục được (file đã viết lại 2 lần sau đó) — ghi rõ giới hạn này, không giả vờ đã diff.
- **Suites: fail-loud 29/1/0 (T2 DƯƠNG TÍNH GIẢ — T8 giữ :199), waiter-glob 21/0/0, bootcheck-waiter 16/0/0, o8gate-glob 9/0/0.** Xem §6.
- **Reboot #67/#68: T56 KHÔNG phán THẬT/KHÔNG (parent quyết, tiền lệ #58–#66).** /tmp WIPE tổng 15 sau #68 (T5-269 §21 xác nhận; T2-269 §7 xác nhận). Xem §9.

## §2. POSTBOOT — #247 FINAL, #248 KHÔNG PASS, #249 PASS (chưa FINAL)

### #247 — PASS FINAL (xác nhận độc lập + T5-269 §1b + T2-269)
- Cờ `round268-t56/POSTBOOT_PASS-9018aeb3`: **1.278 B / md5 `0c07735428183b8236cf324614b6be6e`**, mtime 20:15:13.986851217Z (kiểm trực tiếp đợt này; T5-269 kiểm trực tiếp KHỚP từng số; T2-269 §0 KHỚP).
- Triple poll byte-identical, kiểm lại md5 trực tiếp đợt này: `t56-postboot-poll0-9018aeb3.log` = `t56-postboot-poll2-9018aeb3.log` = `t5-postboot-poll0-9018aeb3.log` — **816 B / `594c8a571807d4b2e1b7628a10d8dd01`**, exit 0, `DU DIEU KIEN`.
- Replay #247: dpkg 19:55:41Z (boot+60s) → 1.569 dòng 20:04:16Z, md5 `30033a70`; watcher gen 19 REPLAY_DONE 20:05:14Z + poll0 20:05:15Z (T5-269 §1b đếm lại 61 poll sau đó đều `1569/30033a70`, apt=[]).
- #247 chết **02:35:07Z theo #67, sống 24.026 s** (6h40m26s; T1-269 §4 + T2-269 §0 + T5-269 §1b nhất trí) → FINAL-eligible. Parent (g)-268 ghi PASS CHƯA FINAL vì lúc đó #247 còn sống; T56-269 phán **FINAL**.

### #248 — KHÔNG PASS, ĐÃ ĐÓNG (replay xong nhưng chưa từng được poll)
- Boot_id `be72c7f7-f8fc-4e1b-89f4-3b987929946e`, btime 1796870107 = 02:35:07Z (T1-269 kiểm trực tiếp 02:42Z, KHỚP brief; T2-269 §0 KHỚP).
- Replay #248 XONG: dpkg 1.569 dòng, gói cuối libc-bin 2.39-0ubuntu8.13 **02:37:59Z (boot+2m52s)**, md5 toàn log `b1ec271b98fc557b5757d198496558d9`, cache 180, lists 39, GST 269, 0 apt/dpkg sau đó (kiểm 02:43:26Z).
- KHÔNG CÓ poll0/poll2/selfcheck/cờ nào của T56 (marker DECODE mở 02:50:04Z — mọi ghi bị chặn đúng luật; #68 giết #248 lúc 02:52:04Z). T5-269 §1d xác nhận cùng: không watcher, không cờ, replay không quan sát được; kit T5-269 trống lúc T56 kiểm 02:55Z. T5-269 KHÔNG phán POSTBOOT #248 (ngoài bàn giao của họ) — parent quyết trên cơ sở "replay xong, chưa poll".
- #248 chết **02:52:04Z theo #68, sống 1.017 s** (16m57s; T1-269 §4 + T2-269 §0 nhất trí).

### #249 — PASS (chưa FINAL — #249 còn sống lúc viết)
- Boot_id `bb895581-e9fb-434c-bca7-c4625ccea1d0`, btime 1796871124 = 02:52:04Z (kiểm trực tiếp nhiều lần, KHỚP T1-269/T2-269/T5-269).
- Replay #249 XONG: dpkg.log dòng đầu 02:52:56Z (boot+52s, `startup packages configure`) → **1.569 dòng 02:58:29Z (boot+6m25s, 5m33s)**, gói cuối libc-bin 2.39-0ubuntu8.13, md5 `36635bdca656a8469216f51776fc8495`, cache 180, lists 39, GST 269 (thư mục thật từ apt), KHÔNG repair, KHÔNG stall. T5-269 §1d kiểm độc lập: md5 ổn định qua 2 lần đọc cách nhau 30 s (~03:10Z).
- Watcher gen 20: REPLAY_DONE 03:30:02Z + check-only t5-postboot-poll0 exit=0 + OBSERVE-ONLY 03:30:02Z (xem §3).
- poll0 (T56, 03:32:22Z) = poll2 (T56, 03:32:33Z) = t5-poll0 (watcher, 03:30:02Z): **816 B / `0eb113bf583d596476a461bf57911176`**, exit 0, `KET LUAN: DU DIEU KIEN chay WebKit (boot 2026-12-10 02:52:04)`.
- Selfcheck #249 (03:32Z): **929 B / `b35debcddfa6dcf6d8d447fadcc3e9ac`**: 6/6 lib, GST 1624/269 plugin.so, libgst* 79, dpkg 1569, cache 180, lists 39, MemAvailable 1.744 MB, Balloon 3.369.960 kB.
- Cờ `round269-t56/POSTBOOT_PASS-bb895581`: **1.295 B / md5 `a6a799d31846e34533f47c4877da7612`**, mtime **03:33:25Z** (T5-269 §1d kiểm trực tiếp 03:37Z KHỚP từng số). LƯU Ý ĐÍNH CHÍNH: bản cờ viết lần đầu 03:33:14Z ghi sai mốc replay ("02:52:47Z boot+43s / 5m42s" — số này T56 tự điền chưa kiểm); T56 phát hiện ngay khi đối chiếu `head -1 /var/log/dpkg.log` (02:52:56Z) và SỬA cờ trước khi ai khác đọc (bản cuối: 02:52:56Z boot+52s / 5m33s; md5 đổi `97183c0d` → `a6a799d3`, size giữ 1.295 B). Ghi rõ để parent khỏi nhầm 2 md5.
- #249 còn sống lúc viết → PASS, chưa FINAL (T56-270/T5-270 phán FINAL khi #249 chết).

## §3. Watcher replay-269 (kit round269-t56; MONITOR-ONLY)

- Kit dựng từ round268-t56: copy 27 file script/py/mjs, đổi tên + sed (268→269, boot →#248 rồi →#249 sau #68, deadline 20:35:51→05:35:51, prune-137→138); `bash -n`/`python ast`/`node --check` OK cả 2 lần. Header watcher VIẾT LẠI HOÀN TOÀN cho 269 (tiền lệ F-244-T56-9) + sửa lại sau #68 cho đúng #249 (gen 20 spawn trên #249, không phải #248 như kế hoạch ban đầu).
- **Gen 19 (pid 4290, spawn 19:57:41Z trên #247) KHÔNG chết theo reboot — TỰ KẾT THÚC ở hạn cứng** (REPLAY-WATCH-268-END 20:36:20Z 09/12, poll cuối 20:35:50Z). **Khoảng KHÔNG-watcher 20:36:20Z 09/12 → 02:53:20Z 10/12 = 6h17m00s** trên #247/#248 — cờ POSTBOOT #247 đã viết 20:15:13Z TRƯỚC khoảng trống nên verdict #247 không mất; không có quan sát STALL/REPLAY nào cho #247 sau 20:36:20Z và cho #248 trước gen 20. Ghi nhận, không phán thêm.
- **Gen 20 (pid 2103, spawn 02:53:20Z — TRÊN #249, không phải #248):** lúc spawn (02:53:20Z) #68 đã xảy ra 76 s trước (02:52:04Z) — T56 spawn sau khi kiểm boot trực tiếp? KHÔNG: T56 spawn theo kế hoạch #248 mà KHÔNG kiểm lại boot_id trước spawn (lỗi quy trình nhỏ — may mắn là watcher đọc boot live nên tự thích ứng sang #249; header script ghi "#248" nên STALE đối với gen đang chạy — KHÔNG sửa header trong lúc DECODE mở, xem §7). Spawn stdout→/dev/null (bài học F-268-T56-1) — KHÔNG tạo file spawn log nào.
- Gen 20 trong cửa DECODE: START + 2 poll đầu bị nuốt (marker PRESENT từ 02:54:02Z; 3 dòng bị nuốt — W1-SKIP-SUMMARY 02:53:51Z). Poll đầu nhìn thấy 02:53:50Z: dpkg 265 dòng, md5 `df99938d`, apt=[3082] đang cài, gst_sys=32, cache 180, lists 39 — replay #249 ĐANG CHẠY.
- **REPLAY_DONE 03:30:02Z** (dpkg 1.569, md5 `36635bdc`, GST 269, cache 180, lists 39) + postboot poll0 exit=0 (03:30:02Z) + OBSERVE-ONLY 03:30:02Z + **W1-SKIP-SUMMARY 03:30:02Z: "da bo qua 132 dong log poll trong cua W1 (khong ghi)"** — 132 poll bị nuốt đúng trong cửa DECODE (02:54:02Z–03:29:41Z), dòng REPLAY_DONE chỉ xuất hiện SAU GO — cơ chế fix F-265-T56-2 chạy đúng trên #249 (latch chỉ khi ghi được).
- Sau GO, poll mỗi 30 s, tất cả `1569/36635bdc`, apt=[] — ổn định tới lúc nộp (poll cuối kiểm 04:06:54Z). Log `replay-watch-269.log` 9.885 B lúc 04:07:24Z; birth 02:53:51.011Z (xem §7).
- ĐÍNH CHÍNH ĐÁNH SỐ GEN (cho parent/T10 đối chiếu): T5-269 gọi pid 4290 là "gen 18" và pid 2103 là "gen 19" — LỆCH −1 so với T56. Số của T56 là liên tục theo header watcher + các dòng START trong log (gen 15 pid 145778, gen 16 pid 3639, gen 17 pid 3770, gen 18 pid 4368, gen 19 pid 4290, gen 20 pid 2103). T5 bỏ sót 1 gen trong chuỗi đếm của họ (có thể gen 16 spawn 18:29:35Z không có dòng START trong log vì bị nuốt trong D1b — xem LIMITS-268 §3). Dùng số của T56 làm chuẩn; parent quyết nếu cần.

## §4. Cơ chế báo hiệu trước khi chiếm Xvfb :199 — ĐÃ TRIỂN KHAI + CHẠY THẬT

- **T8-269 đã viết trước (02:50Z):** `hidden_files/xvfb-199/xvfb-199-claim.sh` (6.464 B) + `test-claim.sh` (2.115 B) — T56 phát hiện lúc 03:35Z khi tự viết helper riêng. **T56 CHẤP NHẬN bản của T8 làm cơ chế chung DUY NHẤT; bản helper riêng `xvfb-199-signal-269t56.sh` (viết 03:35Z, scheme `<lane>.claim`) đã XÓA ngay** — không để 2 scheme song song.
- Thiết kế chung (T8): file claim `claim-<thread>-<boot8>.txt` trong `hidden_files/xvfb-199/` (tồn tại qua reboot); nội dung thread/display/boot/btime/xvfb_pid/driver_pid/started_utc/expect_end_utc. `acquire <thread> [wait_secs=1500] [expect_min=30] [driver_pid]`: quét claim cùng boot; claim boot khác = stale, xóa; holder sống (xvfb_pid hoặc driver_pid còn alive) → CHỜ poll 15 s tới hết wait_secs rồi exit 2; không claim nhưng `pgrep Xvfb :199` thấy process sống (driver cũ) → cũng CHỜ; hết người giữ → tạo claim NGUYÊN TỬ (mkdir mutex + mv), in đường dẫn claim, exit 0. `release <claimfile>` trong trap EXIT. KHÔNG kill Xvfb của luồng khác trong bất kỳ trường hợp nào. Fallback pgrep + mutex mkdir + driver_pid truyền tường minh (tránh bẫy `$$` trong `$(...)`) là 3 điểm mạnh hơn bản nháp của T56 (bản nháp chỉ kiểm pid claim + tuổi 1800 s, không có mutex/pgrep-fallback).
- **Kiểm chứng test: `test-claim.sh` 6/6 PASS (T56 chạy lại 03:36Z trên #249, ~10 s):** T1 acquire OK (claim tạo, driver_pid sống); T2 acquire lần 2 TIMEOUT đúng rc=2 sau ~10 s; T3 release xóa claim; T4 acquire lại OK; T5 status liệt kê đúng; T6 cleanup xóa claim.
- **Nối driver:** T8 đã nối vào `run-webkit-269t8-5pha.sh` (acquire t8-269, wait 1500 s, release trong cleanup, cập nhật xvfb_pid sau khi Xvfb lên). T56 nối vào cả 3 driver dùng :199 (`run-webkit-269t56.sh`, `run-webkit-269t56-5pha.sh`, `run-chromium-269t56.sh`): acquire `t56-round269` wait 600 s trước `Xvfb :199`, cập nhật xvfb_pid sau khi Xvfb lên, release trong `cleanup()` (trap EXIT); BUSY-ABORT thì exit 1, không chạy pha nào. O8 driver dùng :189/:197 nên không cần. `PROTOCOL.md` trong `hidden_files/xvfb-199/` đã viết lại theo bản T8 (T56 sửa 1 từ Hán-Việt lạc vào bản đầu).
- **Kiểm chứng sản xuất (mạnh hơn test):** T56 claim 03:38:44Z (`claim-t56-round269-bb895581.txt`) → Xvfb :199 pid 32054 → nhả khi harness xong 03:53:16Z (claim file đã biến mất, kiểm 04:07Z); **T8 claim 03:53:21Z (5 s sau)** — serialize đúng, KHÔNG còn xung đột kiểu 20:01–20:03Z đợt 268 (khi đó T8 FAIL khởi động vì không có cơ chế chờ). Vite lock v2 vẫn là lớp serialize riêng cho vite server (port 5560/5554/5390), độc lập với cơ chế này.
- Hạn chế còn lại (ghi rõ): driver T8 cũ (nếu có bản sao chưa nối helper) vẫn có thể chạy đè — T8-269 đã nối vào driver 5pha; các driver khác của T8 do T8 tự chịu trách nhiệm. Cơ chế này serialize :199, KHÔNG serialize vite lock (đã có lock v2 riêng).

## §5. O8 cross-check + harness 5 pha (MỘT MỤC DUY NHẤT — không header stale)

### §5.1 O8 cross-check (T56) — 2/3 PASS, DONE 03:59:39Z trên #249
- Bundle: `dist/assets/index-a5iXP8B5.js` **1.861.463 B / md5 `7e02af2ef8c601a2cc8308550f1ce9f9`**, dist build 02:47Z (khớp T1-269 §5.4). Nguồn fix: `Inspector.tsx` mtime 01:53:54Z 10/12 (phiên polish main-chat — TRƯỚC khi đợt mở; xem MEMORY.md: "sửa luôn gốc hồi quy O8 đợt 268: TrackPanel giờ hiện ở tab Video"). Fix: `<TrackPanel />` ở tab Video mặc định (dòng 635–639, comment "Đợt 269...") + giữ nguyên ở tab Hoạt ảnh (dòng 1029).
- Gate PASS ngay poll 1 (**03:55:29Z**) bằng cờ POSTBOOT #249 (không cần chuẩn thay thế): postboot=1 (`.../round269-t56/POSTBOOT_PASS-bb895581`), gst_so=269, inspect=1624, dpkg=1569. T8 chạy harness SONG SONG (claim :199 + vite 5390 từ 03:53:21Z) — O8 của T56 dùng :189/:197 + vite 5560/5554, không tranh :199; vite lock riêng từng port.
- **webkit attempt1 exit=1 (03:57:10Z): 20/21 pass, 1 fail** — FAIL duy nhất E0 (không lỗi JS/pageerror/crash): `WebSocket connection to 'ws://127.0.0.1:5560/' failed: Connection refused` ×3. Đây là lỗi môi trường (vite WS/HMR chưa sẵn lúc attempt1 chạy — T8 vừa acquire vite 5390 + máy đang tải), KHÔNG phải lỗi sản phẩm: S2 TrackPanel PASS, S5 gắn quỹ đạo PASS (13 điểm).
- S1 probe sau attempt1: exit=0 (03:57:31Z) — page load được, Playwright mouse click lần 2 OK, store alive (clipCount 3, mediaCount 2, browserVersion 27.2, url http://127.0.0.1:5560/).
- **webkit attempt2 exit=0 (03:58:31Z): 21/21 pass, 0 fail** — E0 PASS lần này (WS nối được). **chromium exit=0 (03:59:39Z): 21/21 pass, 0 fail** — S2 TrackPanel PASS, S5 gắn quỹ đạo qua UI TrackPanel bằng file input thật PASS (13 điểm, first {t:0,x:0.35,y:0.5}, last {t:6,x:0.65,y:0.5}).
- **O8 DONE 03:59:39Z: webkit1=1 webkit2=0 chromium=0.** S2 ở CẢ 3 attempt: `maskPanel=true, trackPanel=true` — gốc F-268-T8-4 (TrackPanel vắng ở tab Video) ĐÃ SỬA trên bundle mới. Log: `o8-269t56.log` 24.601 B / `6c39b0dd` + `smoke/o8-269t56-run1-stdout.log` 4.159 B. JSON riêng: `o8-webkit/o8w-clicktest-report-attempt1.json` (10.931 B, 20/21) / `attempt2.json` (10.284 B, 21/21) / `o8-chromium/o8-clicktest-report-chromium.json` (12.631 B, 21/21).
- T8 (owner) đang chạy harness (claim :199 từ 03:53:21Z, chưa nộp LIMITS lúc T56 đóng) — T56 chỉ đối chứng, KHÔNG tự cộng chuỗi O8/84l10/86n2; owner quyết ý nghĩa của 2/3 này (đặc biệt attempt1 E0 có tính là fail sản phẩm hay flaky môi trường — T56 ghi: retry PASS ngay, cùng bundle, cùng gate).

### §5.2 T8 (owner) — đang chạy, kết quả chờ T8 nộp
- T8 re-baseline driver sang #249 (EXPECT_BOOT=bb895581... — kiểm trực tiếp); claim :199 03:53:21Z, Xvfb pid 51453, driver pid 40963; vite lock port 5390 (acquire 03:53:21Z, wait 1 s). Harness đang chạy lúc T56 đóng (chromium 84l10 released 04:04:21Z, đang giữ port 5490 từ 04:04:36Z). **Cập nhật lúc nộp (~04:27Z): driver T8 pid 40963 đã GONE (kiểm 04:15:29Z), claim :199 đã nhả — harness T8 XONG sau thời điểm đếm STALE; T8 LIMITS chưa nộp lúc T56 đóng.** T56 KHÔNG đụng :199 / vite lock của T8 trong lúc họ chạy.

### §5.3 Harness 5 pha (T56) — ALL DONE 03:53:16Z, FULL PASS
- **Khôi phục fixtures:** chạy `rebuild-fixtures-269t56.sh` 03:38:17Z (39 s, rc=0) — md5 KHỚP kỳ vọng đợt 125 (h `fbaa3d1a`, g `a1fb8549`); clip h-30s byte-identical ở cả 3 thư mục /tmp/l10, /tmp/m4, /tmp/n2. (Bài học 268: fixtures /tmp mất sau mỗi reboot — #68 wipe 15 đã xóa bản cũ; T56 rebuild SAU #68, TRƯỚC harness.)
- **Chạy 03:38:39–03:53:16Z (14m37s), timeout 900 không chạm, rc=0: ALL DONE — ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0.** Từng pha exit=0, live_diags=0: webkit 84l10 (03:38:44–03:41:40Z), webkit 85m4 (03:41:55–03:44:38Z), chromium 84l10 (03:44:53–03:46:05Z), chromium 85m4 (03:46:20–03:48:45Z), chromium 86n2-hb128 (03:49:00–03:53:16Z). PHASE-GATE-TONG-KET: kiem=17 hold=0 mid-window=0. BOOT-CHECK-OK #249 (đã re-baseline sau #68); CHECK-FRESH-OK.
- Claim :199 acquire 03:38:44Z (`claim-t56-round269-bb895581.txt`) + release khi xong (file đã biến mất, kiểm 04:07Z) — xem §4. Vite lock t56-round269 port 5390 (acquire 03:38:44Z, wait 0 s); các pha sau dùng port riêng theo driver.
- Log: `smoke/run-webkit-269t56-5pha-stdout.log` 23.198 B. (Summary `smoke/run-webkit-summary.txt` — driver flush về kit khi xong; xem §11.)

## §6. Suites (chạy sau GO, trên #249)

- **fail-loud: 29 PASS / 1 FAIL / 0 SKIP, rc=1** (04:00:17Z) — log 2.359 B / `ceee82a0`. FAIL duy nhất dòng 12: `T2 Xvfb :199 vẫn chạy sau khi driver dừng` — **DƯƠNG TÍNH GIẢ** (T8 giữ :199 từ 03:53:21Z, claim live, Xvfb pid 51453; driver được test không khởi động Xvfb đó — cùng chữ ký đợt 266/268). Mọi nhánh FAIL LOUD khác PASS.
- **waiter-glob: 21 PASS / 0 FAIL / 0 SKIP, rc=0** — log 1.351 B / `5d1b7703` (boot test=bb895581). W0–W8c đầy đủ.
- **bootcheck-waiter: 16 PASS / 0 FAIL / 0 SKIP, rc=0** — log 2.972 B / `34d0f5bc` (04:0xZ, trên #249). W0/C0, W1/W2/W3, C1/C2, G1–G6, H1, M1a/M1b — TẤT CẢ PASS.
- **o8gate-glob: 9 PASS / 0 FAIL, rc=0** — log 7.702 B / `751a82ed`. G1..G8 (G3/G4 thay bằng G3'/G4' iso khi POSTBOOT thật tồn tại — cờ #249 đã có nên fake-flag không chen được; đúng thiết kế).
- Lưu ý: `test-bootcheck-waiter` còn chứa tên file giả `PHASE9_ROUND263_T4_LIMITS.md.done` trong fake dir (stale từ template cũ) — chỉ là dữ kiện giả trong test, không ảnh hưởng kết quả. `selfcheck-postboot-269t56.sh` còn `TMP8=/tmp/t56-268-run` (tên stale 268) — chỉ là thư mục tạm /tmp, `mkdir -p` tự tạo lại sau wipe; không sửa để tránh đụng test.

## §7. DECODE-269 (theo P3; T56 tự kiểm) + F-268-T56-2

- S1/D1-269: marker đặt **02:50:04Z** (log marker-watch T9: PRESENT liên tục 02:50:17–02:52:37Z); driver P3 bị #68 giết, restart trên **#249 02:54:02Z** ("MARKER DECODE-MEASURING DAT (driver-269 bat dau, go khi TOAN BO driver xong)"); **GO 03:29:41Z** (trap, driver-269 kết thúc/bị kill). T4-269 poller i1 đã chạy (checkpoint /var/tmp — triển khai mới đợt này, xem T4-269).
- **T56 KHÔNG ghi file nào trong cửa:** kit copy + sed + sửa header watcher xong 02:41–02:48Z (TRƯỚC S1 02:50:04Z); spawn gen 20 (02:53:20Z) stdout→/dev/null, không tạo file; watcher log birth **02:53:51.011Z** — TRONG KHE MARKER HẠ (marker mất sau #68 02:52:04Z, đặt lại 02:54:02Z; W1-SKIP-SUMMARY 02:53:51Z chứng minh gate CLEAR lúc đó); 3 dòng đầu bị nuốt không chạm đĩa; mọi ghi sau GO (poll0/poll2/selfcheck/cờ/protocol/test/harness/O8/suites/STALE) đều sau 03:29:41Z. P3/P4 quét quyết định; T56 chỉ báo cáo sự kiện.
- F-268-T56-1 (đã TÍNH ở (n)-268): spawn.log truncate 0 B 18:29:35Z trong D1b — KHÔNG tái phát đợt này (không có file spawn log nào được tạo; xem §1/§3).
- T5-269 §6a: bản T5 viết nháp ở /tmp trong lúc marker PRESENT, nộp sau GO — cùng mẫu T56 (nháp trong kit sau GO). P3-269 đã nộp LIMITS lúc T56 đóng (kiểm 04:07Z); P1-269 LIMITS có nhưng CHƯA .done (17.291 B, 04:07Z).

### §7.3 F-268-T56-2 — XÁC NHẬN NỘI DUNG lần sửa script 18:38:15Z trong D1c (parent yêu cầu ở (n)-268)
- **Tôi đã sửa gì:** re-baseline `replay-watch-268.sh` từ boot **#244 → #245** để restart watcher sau reboot #64: `EXPECT_BOOT e2b6becf → b7c32f06`, `EXPECT_BTIME 1796840714 → 1796841382`, header comment đổi sang #245 (btime 18:36:22Z, STALL boot+900s = 18:51:22Z), giữ nguyên toàn bộ logic fix F-265-T56-2 (log()/log_tail_has()/nhánh STALL/REPLAY/W1_PATHS — fix đã có từ build kit 17:45Z, không đụng tới trong lần sửa này).
- **Tại sao:** gen 16 (trên #244) chết theo #64 lúc 18:36:22Z; watcher mới (gen 17) PHẢI baselined đúng boot đang sống (#245) mới tính đúng boot_age/frozen và STALL threshold — chạy với EXPECT cũ (#244) thì boot_age sai +668 s và STALL latch sai giờ.
- **Bằng chứng (3 lớp, độc lập):**
  1. Dump P4 `round268-p4/scratch/birth-scan268-all.txt` dòng 99775 + `decode-scan268-out.txt` dòng 45: file `replay-watch-268.sh` birth 1796838327 (= 17:45:27Z), **mtime 1796841495 = 18:38:15Z, size 21.436 B** — KHỚP (n)-268 từng số (bằng chứng DUY NHẤT còn lại của lần ghi; file đã viết lại 19:29:38Z → 22.543 B rồi 19:57:41Z → 23.338 B).
  2. Hành vi runtime của gen 17 chứng minh EXPECT đã là #245: STALL-OBSERVED 19:11:53Z ghi `boot=b7c32f06 boot_age=2131s` — 2.131 s = 19:11:53Z − 18:36:22Z (btime #245); nếu EXPECT còn là #244 (btime 18:25:14Z) thì boot_age phải là 2.799 s. Poll gen 17 thấy dpkg #245 đúng md5 `c170166a` (2 dòng).
  3. Hồ sơ đương thời của chính T56 (LIMITS-268 §3): gate-check chặn spawn lần đầu 18:38:22Z (MARKER-HOLD), spawn lại stdout→/dev/null **18:38:46Z — 31 s sau lần sửa 18:38:15Z**, trên #245, pid 3770; LIMITS-268 §4.1 ghi việc re-baseline driver sang #245 trong cùng khung giờ.
- **Giới hạn trung thực: byte-diff CHÍNH XÁC của lần sửa 18:38:15Z KHÔNG khôi phục được** — bản 21.436 B đã bị ghi đè 2 lần (19:29:38Z gen 18 re-baseline #245→#246, +1.107 B; 19:57:41Z gen 19 re-baseline #246→#247, +795 B — cả hai lần sau đều là re-baseline cùng mẫu: EXPECT + header, không đổi logic). Nội dung trên là tái cấu trúc từ bằng chứng (1)+(2)+(3), không phải diff trực tiếp. Parent phán trên cơ sở này.
- D1c mở 18:38:03Z (P3 restart driver trên #245 sau #64) — lần sửa 18:38:15Z nằm 12 s SAU khi cửa mở; lần sửa là ghi tay trong cửa (đã TÍNH F ở (n)-268). T56 không tranh cãi verdict này; chỉ xác nhận nội dung như parent yêu cầu.

## §8. STALE / prune — STALE GIỮ 29; PRUNE 138 XONG (deleted [])

- Đếm chính thức **04:05:49Z** (`verify-prune-stale-269.py` → `stale269-check.txt` 1.689 B; GATE CLEAR lúc chạy): **ACQ 1.508, REL 1.478, ACQ-REL 30, orphans thô 30, unmatched REL 0, possible running holds 1.**
- **STALE GIỮ 29 (không tăng):** orphans thô 30 gồm 1 running hold — lock **`t8-round269` 04:04:36Z port 5490** (ACQUIRED 04:04:36Z, chưa REL vì T8 ĐANG GIỮ: driver pid 40963 sống, vite listen pid 72784 trên 127.0.0.1:5490, T8 summary ghi "chromium 84l10 released 04:04:21Z" rồi acquire tiếp). Trừ hold đang chạy này, orphans thật = 29 = số sau 268 (không có orphan mới nào chết theo reboot trong đợt 269 — #67/#68 không giết lock nào đang giữ vì T8/T56 đều chưa acquire lock nào trước #68). Orphan cũ nhất: s3-round116 14/11 (giữ như 266/268). Danh sách 30 dòng đầy đủ trong `stale269-check.txt` (29 orphan + 1 running hold).
- Lần đếm này KHÁC mẫu 268: ở 268, orphan 19:25:22Z cũng được gắn cờ "possible running hold" nhưng process đã chết theo #65 nên là orphan thật; ở 269, hold 04:04:36Z có process SỐNG + port LISTEN nên KHÔNG phải orphan — phân biệt bằng `ps` + `ss`, không chỉ tuổi lock.
- **Prune 138: CHẠY XONG 04:05:49Z.** Bounds OK (open-168h 03/12 02:35:51Z, close-168h 03/12 05:35:51Z); queue 82 → 82; candidates python [] / find []; overdue (>168h) 35 nhưng không đủ điều kiện xóa; **deleted []**. Evidence: `prune-candidates.txt`, `prune-deleted.txt`, `prune-time.txt` (đều "prune-138 at 2026-12-10T04:05:49Z"). Bản sao đếm STALE gốc giữ nguyên ở `stale269-check-0405.txt` (sao lúc 04:15Z trước khi thử đếm lại).
- **Đếm lại STALE lúc ~04:16Z BỊ GATE BLOCKED** (W1-ACTIVE của T4-269 mở 04:14:59Z cho attempt1/2/3, tới 04:26Z) — script từ chối ghi trong cửa W1, đúng luật; T56 KHÔNG ép đếm lại. Số chính thức vẫn là đếm 04:05:49Z (ACQ 1.508 / REL 1.478 / GIỮ 29). T8 đã nhả claim :199 ~04:15Z (sau thời điểm đếm) — hold 04:04:36Z được trừ đúng lúc đếm, không cần đếm lại để "xác nhận" (số tại thời điểm đếm là số của thời điểm đó).
- Script prune đã sửa ĐÚNG trước khi chạy (bài học 268): OPEN/CLOSE/LO/HI số (datetime) sửa tay sang 10/12 02:35:51/05:35:51 + 03/12; `-newermt` sang 2026-12-03; nhãn prune-137→138; docstring "round 268 window"→"round 269 window". Assertion F-247-T56-8 không kích (bounds khớp ngay lần đầu).

## §9. Reboot #67/#68 + lệch đồng hồ + /tmp wipe (T56 KHÔNG phán THẬT/KHÔNG)

- **#67 (#247→#248, 02:35:07Z):** ~44 s TRƯỚC khi đợt mở; #247 sống 24.026 s. T1-269 xác minh trực tiếp 02:42Z (btime + boot_id KHỚP brief); T2-269 §0 KHỚP; T5-269 §1b KHỚP. THẬT/KHÔNG: parent quyết (tiền lệ #58–#66).
- **#68 (#248→#249, 02:52:04Z):** GIỮA đợt, trong lúc T2/T1 đang viết LIMITS; #248 sống 1.017 s. Phát hiện: watcher gen 20 poll đầu thấy boot đổi (02:53:50Z); T1 phát hiện khi kiểm lại btime 02:58:33Z; T2 kiểm lại 02:56:55Z. Giết: driver P3 (restart 02:54:02Z), mọi tiến trình trên #248, fixtures /tmp (wipe 15). THẬT/KHÔNG: parent/T2-269 quyết (T1 KHÔNG phán).
- **Lệch đồng hồ:** gen 20 spawn 02:53:20Z (ps lstart) nhưng poll đầu 02:53:50Z thấy dpkg 265 dòng — không có mốc lệch đo được đợt này (không có poll nào ghi giờ cũ sau reboot; watcher log không có dòng nào mang giờ boot cũ). Không suy diễn số lệch.
- **/tmp WIPE tổng 15 sau #68** (13 sau #66 → 14 sau #67 → 15 sau #68; T5-269 §21 + T2-269 §7 xác nhận; kiểm trực tiếp: mọi file /tmp đều ≥02:52Z, file cũ nhất 02:52:31Z sau #68; `/tmp/waiter269.log` + `/tmp/waiter269.sh` của T7-269 tạo 02:44:01Z trên #248 đã mất theo #68).
- **Watcher gen 20 header STALE (ghi nhận, không sửa trong cửa):** header ghi "#248" cho boot hiện tại vì viết trước #68; gen đang chạy quan sát #249 (boot live). Đã ghi rõ ở LIMITS này thay vì sửa script đang chạy (sửa script trong cửa DECODE = F-268-T56-2 tái phát).

## §10. Tham chiếu chéo + đính chính

### §10.1 T1-269 / T2-269 / T5-269 / T01-269 / T7-269 (đã nộp lúc T56 đóng; T8 + P1-chưa-.done + P4 + P3-chưa-đối-chiếu-hết)
- **T1-269** (đã nộp): #248 KHỚP brief (kiểm 02:42Z); #68 phát hiện 02:58:33Z; (m) #248 KHÔNG CÓ triple (cùng mẫu #242); (m) #249 triple mới legs 50,170/50,245/50,280 ms (eids 14664/65/66 @02:52:54Z); hồi quy v4: NGUYÊN NHÂN ĐÃ XÁC ĐỊNH — rect preview đổi 1449x815 (266) → 1406x791 (268) do layout v4; F-269-T1-2 (đặt vấn đề đánh số CA: 25ea70fc/9ea808fb xen giữa → run 269 có thể là CA #103, mâu thuẫn (q)-268; T7/parent quyết); F-269-T1-3 (guard QY2RDq0S đã lỗi thời trước khi đợt mở — dist nay là index-a5iXP8B5.js 1.861.463 B / 7e02af2e, KHỚP đo của T56); T1 KHÔNG phán #67/#68 THẬT/KHÔNG, KHÔNG phán CA.
- **T2-269** (đã nộp): (m) #242 FINAL (đề xuất) + ENOSPC #242/#247 + OUTAGE cửa 268; #247 chết 02:35:07Z theo #67; #68 xảy ra trong lúc viết; wipe #14/#15; run 269 requeue lên #249 sau #68. T2 KHÔNG phán #67/#68 THẬT/KHÔNG (thuộc T1/T01/parent).
- **T5-269** (đã nộp): POSTBOOT #247 PASS FINAL (KHỚP T56); Replay #242 FULL FINAL; pin #241 GHIM + #242/#244/#245/#246 KHÔNG GHIM + #243 KĐDK (FINAL); E-247 +8 → 21 (đề xuất); RAM-min 268 ĐẦY ĐỦ 343.740/351.832; dpkg #249 md5 `36635bdca656a8469216f51776fc8495` KHỚP T56. ĐÍNH CHÍNH: T5 đánh số gen watcher lệch −1 (pid 4290 = "gen 18", pid 2103 = "gen 19"; đúng là gen 19/gen 20 theo T56 — xem §3); T5 ghi spawn gen 20 "~02:53:50Z" — đúng ra spawn 02:53:20Z (ps lstart), 02:53:50Z là poll đầu nhìn thấy.
- **T01-269 / T7-269** (đã nộp — chưa đối chiếu chi tiết; T01 owns GAP §195 + survey #247; T7 owns CA/muse.db, không thuộc phạm vi T56). **P3-269 + P4-269 đã nộp LIMITS + .done (kiểm 04:15Z)**; **P1-269** LIMITS + .done đã có lúc 04:15Z (17.291 B); **T8-269** harness xong ~04:15Z, chưa nộp lúc T56 đóng; **T4-269** chạy attempt1/2/3 trong cửa W1 04:14:59–04:26Z (attempt-done-attempt3 04:26Z), gate CLEAR 04:27:00Z.
- **Đính chính của T56 đợt này:** (a) Cờ #249 bản đầu ghi sai mốc replay (02:52:47Z/5m42s) — đã sửa trước khi ai khác đọc (bản cuối 02:52:56Z/5m33s, md5 `97183c0d`→`a6a799d3`; xem §2). (b) Header watcher gen 20 ghi "#248" — STALE sau #68, không sửa trong cửa (xem §9). (c) Comment boot trong 3 driver ghi "#245 (mở 19:26:23Z...)" — đã sửa sang #249 sau GO (xem §4/§11). (d) Comment o8-driver ghi "Dot 268 GIU glob..." — đã sửa sang "Dot 269..." sau GO. (e) `PROTOCOL.md` bản đầu của T56 có 1 từ Hán-Việt lạc ("truyền显式") — đã sửa thành "truyền tường minh". (f) Bản nháp helper :199 riêng của T56 đã xóa sau khi phát hiện bản T8 — giữ 1 cơ chế chung (xem §4).

## §11. Evidence index (kit round269-t56; mọi file text, trừ .png/.mp4 trong o8-*/ là media/test-data của driver)

- `POSTBOOT_PASS-bb895581` — 1.295 B / `a6a799d31846e34533f47c4877da7612`, mtime 03:33:25Z (#249 PASS; T5 kiểm trực tiếp KHỚP).
- `t56-postboot-poll0-bb895581.log` / `t56-postboot-poll2-bb895581.log` / `t5-postboot-poll0-bb895581.log` — 816 B / `0eb113bf` (exit 0, DU DIEU KIEN, #249; cả 3 byte-identical).
- `smoke/selfcheck-postboot-269t56-bootbb895581.txt` — 929 B / `b35debcddfa6dcf6d8d447fadcc3e9ac` (03:32Z, #249).
- `replay-watch-269.log` — 9.885 B lúc 04:07:24Z (gen 20; REPLAY_DONE 03:30:02Z; W1-SKIP 3 + 132; birth 02:53:51.011Z).
- `replay-watch-269.sh` — watcher (fix F-265-T56-2 đã áp; header gen 20/#249 — ghi "#248" STALE, xem §9; bash -n OK).
- `xvfb-199-signal-269t56.sh` — ĐÃ XÓA (helper riêng trùng bản T8; xem §4 — không còn trong kit).
- `smoke/run-webkit-269t56-5pha-stdout.log` — 23.198 B (harness ALL DONE 03:53:16Z).
- `smoke/run-webkit-summary.txt` — summary harness (driver flush về kit khi xong).
- `o8-269t56.log` — 24.601 B / `6c39b0dd` (O8 DONE 03:59:39Z 1/0/0) + `smoke/o8-269t56-run1-stdout.log` 4.159 B.
- `o8-webkit/o8w-clicktest-report-attempt1.json` (10.931 B, 20/21) / `o8-webkit/o8w-clicktest-report-attempt2.json` (10.284 B, 21/21) / `o8-chromium/o8-clicktest-report-chromium.json` (12.631 B, 21/21).
- `smoke/test-fail-loud-269t56.log` — 2.359 B / `ceee82a0` (29/1/0, T2 FP).
- `smoke/test-waiter-glob-269t56.log` — 1.351 B / `5d1b7703` (21/0/0, boot test=bb895581).
- `smoke/test-bootcheck-waiter-269t56.log` — 2.972 B / `34d0f5bc` (16/0/0, trên #249).
- `smoke/test-o8gate-glob-269t56.log` — 7.702 B / `751a82ed` (9/0/0).
- `stale269-check.txt` — 1.689 B (ACQ 1.508 / REL 1.478 / orphans thô 30, GIỮ 29).
- `prune-candidates.txt` / `prune-deleted.txt` / `prune-time.txt` — prune-138, 04:05:49Z, deleted [].
- `verify-prune-stale-269.py` — 7.x kB (bounds + nhãn 138 đã sửa; python ast OK).
- `run-webkit-269t56.sh` / `run-chromium-269t56.sh` / `run-webkit-269t56-5pha.sh` / `o8-driver-269t56.sh` — đã re-baseline #249 (bb895581/1796871124) + nối claim :199 (3 driver harness), bash -n OK.
- `test-bootcheck-waiter-269t56.sh` / `test-o8gate-glob-269t56.sh` / `test-waiter-glob-269t56.sh` / `test-fail-loud-269t56.sh` — suites (bash -n OK).
- `rebuild-fixtures-269t56.sh` — fixtures (h `fbaa3d1a`, g `a1fb8549`).
- `t56-269-limits-draft.md` — bản nháp này (trong kit, không để /tmp).
- Ngoài kit: `hidden_files/xvfb-199/PROTOCOL.md` (2.7–3.0 kB, viết lại theo bản T8) + `hidden_files/xvfb-199/xvfb-199-claim.sh` + `test-claim.sh` (của T8-269, 02:50Z; test 6/6 PASS do T56 chạy lại 03:36Z).

## §12. Nộp

- LIMITS này: `docs/PHASE9_ROUND269_T56_LIMITS.md` (xem md5 + mtime ở §12.1 sau khi copy) + `.done` 0 B (tạo SAU khi LIMITS chốt) + `~/workspace/repo-1-push/paths-loop/phase9-round269-t56.txt` (NUL-delimited, chỉ file text).
- Nộp TRƯỚC hạn mềm ~04:35:51Z (FREEZE); TRƯỚC hạn cứng 05:35:51Z.
- Kiểm cuối trước khi nộp: gate CLEAR (marker-gate rc=0); boot lúc nộp #249 (kiểm trực tiếp — xem §12.1); MEMORY.md KHÔNG sửa (T56 không đụng MEMORY.md); watcher gen 20 còn sống (poll 04:06:54Z).

### §12.1 Số nộp
- Giờ nộp: **04:27:40Z 10/12/2026** (11:27:40 +07 10/12); boot lúc nộp **#249** (bb895581-e9fb-434c-bca7-c4625ccea1d0, btime 1796871124 — kiểm trực tiếp).
- LIMITS: `docs/PHASE9_ROUND269_T56_LIMITS.md` (file này) — **xem md5 + size ở báo cáo nộp của T56-269** (file không tự ghi md5 của chính nó).
- .done: `docs/PHASE9_ROUND269_T56_LIMITS.md.done` — **0 B**, tạo SAU lần sửa LIMITS cuối.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round269-t56.txt` — **NUL-delimited, trailing NUL, 2 entry (LIMITS + .done), đường dẫn TƯƠNG ĐỐI**.
