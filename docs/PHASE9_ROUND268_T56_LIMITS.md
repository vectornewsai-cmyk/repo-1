# T56-268 — O8 cross-check / POSTBOOT / fix F-265-T56-2 — ĐỢT 268

# Nộp: 20:19Z 09/12/2026 (03:19 +07 10/12). Đợt mở 17:35:51Z 09/12/2026 (00:35:51 +07 10/12); hạn cứng 20:35:51Z; hạn nộp cờ ~19:35:51Z — NỘP TRỄ so với hạn mềm (do #65/#66 + chờ T8 + chạy lại suites + harness 2 lần + O8 2 lần; xem §5/§6).
# Boot lúc mở đợt: #242, btime 1796837706 = 17:35:06Z, boot_id b062a815-f7c5-41fe-a1a7-28f72747e7d8 (reboot #61 ~45 s trước khi đợt mở). Boot lúc viết nháp: #247, btime 1796846081 = 19:54:41Z, boot_id 9018aeb3-3a0e-4a0e-9709-98e82104ac5d (kiểm trực tiếp 19:55:57Z).
# 5 REBOOT TRONG ĐỢT: #62 (#242→#243, 17:52:26Z), #63 (#243→#244, 18:25:14Z), #64 (#244→#245, 18:36:22Z), #65 (#245→#246, 19:26:23Z), #66 (#246→#247, 19:54:41Z) — T56 KHÔNG phán THẬT/KHÔNG (parent quyết ở §14.2-268; xem §9). #61 xảy ra ~45 s TRƯỚC khi đợt mở, không thuộc đợt.
# /tmp WIPE 5 lần trong đợt (#62, #63, #64, #65, #66) = wipe 9, 10, 11, 12, 13 (tổng cuối 266 là 8 → 13; theo T4-268 §1 + quan sát T56). Nháp LIMITS cũ (/tmp/t56-268-limits-draft.md, 21.527 B) + script unit test fix (/tmp/t56-268-test-fix.sh) MẤT theo #65 — bản này viết lại trong kit round268-t56, từ evidence trên đĩa + tóm tắt lượt trước.
# ĐÍNH CHÍNH SỐ BOOT (quan trọng — xem §10.4): bản nháp đầu của T56 đánh số boot lệch +1 sau #242 (gọi e2b6becf là #243, b7c32f06 là #244, 71f03a97 là #245) và bỏ sót boot #243 (ece0fe8). Số đúng theo T01-268 (survey 12/12 từng boot) + T4-268 §1 (nhất trí): #243 = ece0fe8 (btime 1796838746), #244 = e2b6becf (1796840714), #245 = b7c32f06 (1796841382), #246 = 71f03a97 (1796844383). Mọi giá trị btime/boot_id/md5 trong bản này đều giữ nguyên — chỉ sửa số boot, số reboot, và tuổi thọ. (T01 viết boot_id #243 là "eece0fe8", T4 viết "ece0fe8" — một bên gõ thừa/thiếu 1 chữ "e"; btime 1796838746 là mốc phân biệt chắc chắn.)

## §1. Verdict (tóm tắt)

- **POSTBOOT #240 = PASS FINAL (xác nhận độc lập):** cờ `round266-t56/POSTBOOT_PASS-09416c60` 1.288 B / md5 `3755a24523372ed4e5361eff6022dda3`, mtime 12:32:32Z; #240 chết 13:50:21Z theo #60 (parent đã phán THẬT), sống 6.989 s. KHỚP T2-268 §6 từng số.
- **POSTBOOT #241 = KHÔNG PASS, ĐÃ ĐÓNG:** không cờ; T4-266 §1: btime 1796824221, poll #151–#179 postboot_exit=1, dpkg 2 dòng, apt=0; #241 chết 17:35:06Z theo #61, sống 13.485 s. KHỚP T2-268 §6.
- **POSTBOOT #242 = PASS FINAL (xác nhận độc lập):** cờ mới `round268-t56/POSTBOOT_PASS-b062a815`, **1.231 B / md5 `29d9f5aa4a3409d55270e523cfb09a17`**, viết **17:51:35Z** (TRƯỚC S1-268 mở 17:51:55Z). poll0 = poll2 = watcher poll0: 816 B / `be086b1f`, exit 0. Selfcheck 929 B / `36a8e00a` (17:51:10Z): 6/6 lib, GST 1624/269 plugin.so, libgst* 79, dpkg 1569, cache 180, lists 39, MemAvailable 1.964 MB, Balloon 4.324.832 kB. Replay: dpkg 17:35:42Z (boot+36s) → 1.569 dòng 17:38:14Z (2m32s), gói cuối libc-bin 2.39-0ubuntu8.13, md5 `d3696407`, không repair/stall. #242 chết **17:52:26Z theo #62, sống 1.040 s** (17m20s) → FINAL-eligible (cờ viết khi boot còn sống, boot đã chết sau đó; T01-268 §1: survey 12/12 đầy đủ, "ĐỦ ĐIỀU KIỆN cộng").
- **POSTBOOT #243 = KHÔNG PASS, ĐÃ ĐÓNG:** không cờ (T01-268 §2 kiểm 17:53:54Z + 17:56:48Z: chỉ có cờ của #242). T4-268: postboot_exit=1, dpkg 2 dòng, apt=0 suốt poll trên #243. #243 chết **18:25:14Z theo #63, sống 1.968 s** (32m48s). T56 KHÔNG có watcher nào trên #243 (gen 15 chết theo #62; gen 16 spawn 18:29:35Z đã sang #244) — phán KHÔNG PASS dựa trên T01 (không cờ) + T4 (postboot_exit=1), parent quyết.
- **POSTBOOT #244 = KHÔNG PASS, ĐÃ ĐÓNG:** không cờ; replay không bao giờ xong (dpkg 2 dòng tới 18:32:28Z; apt-get update pid 836 chạy chậm 18:28Z, không tới được pha cài); không poll nào của T56. T4-268: postboot_exit=1 trên #244. #244 chết **18:36:22Z theo #64, sống 668 s** (11m08s).
- **POSTBOOT #245 = KHÔNG PASS, ĐÃ ĐÓNG:** poll0/poll2 exit 1 `CHUA DU`, **1.146 B / md5 `75264c5a08288cd5ab1c5de66a5c8ca9`** (19:18:31Z): thiếu libevent-2.1.so.7, libEGL.so.1, libavif.so.16, libdw.so.1, libevdev.so.2; gstreamer-1.0 không tồn tại; 13 gói chưa cài. Selfcheck 990 B / `aaba92e256842d115af641f0d5e2393e` (dpkg 2, cache 0, lists 3, MemAvailable 1.180 MB, Balloon 3.699.192 kB). Replay stall — STALL-OBSERVED 19:11:53Z (xem §3). #245 chết **19:26:23Z theo #65, sống 3.001 s** (50m01s). KHÔNG có cờ.
- **POSTBOOT #246 = KHÔNG PASS, ĐÃ ĐÓNG:** poll0 19:29:03Z exit 1 `CHUA DU`, **1.146 B / md5 `fc10b60dd8263a6edc5f9f9a9687fe14`**; selfcheck 990 B / `d1eb27257895af5ef1f8074bdcd28b48` (dpkg 2, Balloon 4.428.068 kB); dpkg 2 dòng md5 `6956be52`, cache 0, lists 5, GST 0, không apt/dpkg chạy. Watcher gen 18 quan sát tới 19:55:04Z (dpkg vẫn 2 dòng); STALL-OBSERVED cho #246 KHÔNG ĐƯỢC GHI (boot+15m = 19:41:23Z — gen 18 đang chờ thì #66 giết). #246 chết **19:54:41Z theo #66, sống 1.698 s** (28m18s). KHÔNG có cờ.
- **POSTBOOT #247 = PASS (chưa FINAL — #247 còn sống lúc viết):** cờ mới `round268-t56/POSTBOOT_PASS-9018aeb3`, **1.278 B / md5 `0c07735428183b8236cf324614b6be6e`**, viết **20:15:13Z**. Replay xong 20:04:16Z (dpkg 1.569, md5 `30033a70`); watcher REPLAY_DONE 20:05:14Z + poll0 exit=0; poll0 = poll2 = t5-poll0: **816 B / `594c8a57`**, exit 0, `DU DIEU KIEN`; selfcheck 929 B / `6eca4b0c` (6/6 lib, GST 269, libgst* 79, dpkg 1569, cache 180, lists 37). Xem §2.
- **O8 cross-check: CHẠY ĐƯỢC ở lần 2 nhưng 0/3 (webkit1=2, webkit2=2, chromium=2)** — gate qua 20:14:00Z nhờ harness 6/6 (chuẩn thay thế F-245-T8-1); cả 3 attempt fail cùng lỗi `page.setInputFiles: Timeout 30000ms exceeded` (30 s); S1 probe PASS (xem §5.1b). T8 chạy O8 driver song song (20:14Z) — có thể tranh chấp, chưa chứng minh. Chuỗi O8/84l10/86n2 theo owner T8; T56 KHÔNG tự cộng.
- **Harness 5 pha (T56): LẦN 2 ALL DONE 20:13:23Z — ec Y HỆT T8** (webkit 84l10=0, 85m4=0, 86n2=-1; chromium 84l10=0, 85m4=0, 86n2=0) — đối chứng FULL PASS cho T8. Xem §5.3.
- **STALE 27 → 29 (chính thức):** ACQ 1.481, REL 1.452, orphans 29 (19:36:28Z) — +2 orphan mới, cả hai `t8-round268` (17:51:55Z port 5390 + 19:25:22Z port 5490), đều chết theo reboot không REL. Prune 137 chạy xong 19:36:28Z (deleted 0) — xem §8.
- **Fix F-265-T56-2 — ĐÃ ÁP + KIỂM CHỨNG THẬT → ĐỀ XUẤT ĐÓNG phần fix** (xem §4.3: STALL-OBSERVED #245 latch đúng sau GO; 108 dòng poll bị nuốt đúng trong DECODE; unit test 11/11 trước #65 — script mất theo wipe, evidence sản xuất còn đủ).
- **Fake boot + timeout waiter: ĐÃ SỬA + KIỂM CHỨNG — test-bootcheck-waiter 16/16 PASS, 69 s** (đợt 266 treo 15m47s ở G1). Xem §4.1.
- **Lỗ danh sách thư mục O8 driver: ĐÃ SỬA + KIỂM CHỨNG — test-o8gate-glob 9/9 PASS** (G5/G5b: round265-t56/t5 có trong cả hai danh sách). Xem §4.2.
- **F mới của T56 đợt này: F-268-T56-1 (T56 TỰ BÁO — chờ parent/T10 phán)** — file spawn log bị truncate 0 B lúc 18:29:35Z trong cửa marker (xem §7.3). Không mất bằng chứng (file đã rỗng từ gen 15). T4-268 quét DECODE thấy đúng 1 mtime của T56 ở MW-4 (xem §10.2).
- **Nộp trễ hạn mềm:** do #65 (19:26:23Z) giết waiter-glob chạy lại + T8 chiếm :199 tới sau GO + chạy lại 4 suites. Hạn cứng 20:35:51Z vẫn giữ được.

## §2. POSTBOOT — #240 FINAL, #241 KHÔNG PASS, #242 PASS FINAL, #243/#244/#245 KHÔNG PASS, #246 chưa kết luận

### #240 — PASS FINAL (xác nhận độc lập, cùng T2-268)
- Cờ `round266-t56/POSTBOOT_PASS-09416c60`: **1.288 B / md5 `3755a24523372ed4e5361eff6022dda3`**, mtime 12:32:32Z; #240 chết 13:50:21Z theo #60 (parent đã phán THẬT), sống 6.989 s. KHỚP T2-268 §6 từng số (xem §10).

### #241 — KHÔNG PASS, ĐÃ ĐÓNG
- `find *fde9d008*` trên toàn hidden_files/ + repo-1/ rỗng (không cờ). T4-266 §1: btime 1796824221, poll #151–#179 postboot_exit=1, dpkg 2 dòng, apt=0. #241 chết 17:35:06Z theo #61, sống 13.485 s. KHỚP T2-268 §6.

### #242 — PASS FINAL (xác nhận độc lập)
- Cờ `round268-t56/POSTBOOT_PASS-b062a815`: **1.231 B / md5 `29d9f5aa4a3409d55270e523cfb09a17`**, viết **17:51:35Z** (TRƯỚC S1-268 mở 17:51:55Z — mọi lần ghi của T56 trước S1 đều hợp lệ). T01-268 §1 kiểm trực tiếp cờ lúc 17:53:54Z: birth+mtime 17:51:35.134968868Z, KHỚP.
- poll0 = poll2 = watcher poll0: **816 B / `be086b1f`**, exit 0 (poll0 17:50:57Z boot+15m51s; poll2 17:51:07Z; watcher poll0 17:49:59Z).
- Selfcheck 929 B / `36a8e00a` (17:51:10Z): 6/6 lib, GST 1624/269 plugin.so, libgst* 79, dpkg 1569, cache 180, lists 39, MemAvailable 1.964 MB, Balloon 4.324.832 kB.
- Replay #242: dpkg 17:35:42Z (boot+36s) → 1.569 dòng 17:38:14Z (2m32s), gói cuối libc-bin 2.39-0ubuntu8.13, md5 `d3696407`, không repair/stall.
- #242 chết **17:52:26Z theo #62, sống 1.040 s** (17m20s). Kernel GIỮ 7.0.0-56-generic. T01-268: survey 12/12 đầy đủ, "ĐỦ ĐIỀU KIỆN cộng" — parent quyết ở §14.2-268.

### #243 — KHÔNG PASS, ĐÃ ĐÓNG (T01 + T4; T56 không có watcher trên boot này)
- Boot_id `ece0fe8-2f72-4a80-8bfe-e564ed4eb88f` (T01 viết "eece0fe8" — xem ghi chú đầu file), btime 1796838746 = 17:52:26Z. T01-268 §2 survey 12/12 đầy đủ (đo 17:53:54Z + 17:56:48Z): CHƯA CÓ cờ lúc đó. T4-268: postboot_exit=1, dpkg 2 dòng, apt=0 suốt poll trên #243.
- #243 chết **18:25:14Z theo #63, sống 1.968 s** (32m48s). T56 không có watcher nào trên #243: gen 15 chết theo #62 (17:52:26Z); gen 16 spawn 18:29:35Z đã sang #244. Khoảng trống quan sát 17:52:26Z–18:29:35Z là hệ quả của #62 giết watcher đúng lúc S1 mở — ghi nhận, không phán thêm.

### #244 — KHÔNG PASS, ĐÃ ĐÓNG
- Boot_id `e2b6becf-568f-4d09-becc-7d4a8ee65a2b`, btime 1796840714 = 18:25:14Z. T01-268 §3 survey 12/12 đầy đủ (đo 18:27:14Z + 18:28:19Z): CHƯA CÓ cờ. T4-268: postboot_exit=1 trên #244.
- Replay không bao giờ xong (dpkg 2 dòng tới 18:32:28Z; apt-get update pid 836 chạy chậm 18:28Z, không tới được pha cài); không poll nào của T56 (gen 16 spawn 18:29:35Z trên #244 nhưng mọi poll bị nuốt trong DECODE, chết theo #64). #244 chết **18:36:22Z theo #64, sống 668 s** (11m08s).

### #245 — KHÔNG PASS, ĐÃ ĐÓNG (đo trực tiếp 2 lần, sau GO)
- Boot_id `b7c32f06-5bfb-4639-8caf-2b2a8c5cbb52`, btime 1796841382 = 18:36:22Z. T01-268 §4 survey 12/12 đầy đủ (đo 18:37:32Z + 18:38:15Z + 18:38:28Z): CHƯA CÓ cờ lúc 19:19Z (T01 ghi "T56 đã có poll log b7c32f06, chưa có cờ PASS").
- poll0 19:18:31Z exit 1 + poll2 (sleep 9 s) exit 1, **byte-identical 1.146 B / `75264c5a08288cd5ab1c5de66a5c8ca9`**: `KET LUAN: CHUA DU`. Thiếu: libevent-2.1.so.7, libEGL.so.1, libavif.so.16, libdw.so.1, libevdev.so.2; `/usr/lib/x86_64-linux-gnu/gstreamer-1.0` không tồn tại; 13 gói chưa cài (libevent-2.1-7t64, gstreamer1.0-plugins-base/good/bad/ugly/gl/libav/x, libavif16, libgstreamer1.0-0, libevdev2, libwebkitgtk-6.0-4, libgtk-4-media-gstreamer).
- Selfcheck #245: **990 B / `aaba92e256842d115af641f0d5e2393e`** (dpkg 2, cache 0, lists 3, MemAvailable 1.180 MB, Balloon 3.699.192 kB; dmesg read failed: Operation not permitted — như mọi selfcheck).
- Replay #245 KHÔNG BAO GIỜ CHẠY: dpkg.log 2 dòng (18:37:13–18:37:14Z, 94 B, md5 `c170166a`), apt/dpkg = 0 process từ 19:15Z; STALL-OBSERVED 19:11:53Z (boot_age 2.131 s, frozen 2.079 s, dpkg 2 dòng) — xem §3. #245 chết **19:26:23Z theo #65, sống 3.001 s** (50m01s). KHÔNG có cờ.

### #246 — KHÔNG PASS, ĐÃ ĐÓNG
- Boot_id `71f03a97-180d-4196-a33b-d688baac104f`, btime 1796844383 = 19:26:23Z. T4-268 §1: đang sống lúc T4 đóng (~19:34Z); chưa có apt replay (dpkg 2 dòng, apt=0), chưa có cờ POSTBOOT_PASS.
- poll0 19:29:03Z exit 1 `CHUA DU`, **1.146 B / md5 `fc10b60dd8263a6edc5f9f9a9687fe14`** (cùng khuôn 1.146 B như #245 — cùng lý do: chưa cài gì). Selfcheck #246: **990 B / `d1eb27257895af5ef1f8074bdcd28b48`** (dpkg 2, Balloon 4.428.068 kB). dpkg 2 dòng md5 `6956be52` (mtime 19:27:32Z, boot+69s), cache 0, lists 5, GST 0, không apt/dpkg chạy.
- Watcher gen 18: STALL-OBSERVED #246 latch đúng lúc boot+900s (19:41:23Z, boot_age 900 s, frozen 831 s). #246 chết **19:54:41Z theo #66, sống 1.698 s** (28m18s). KHÔNG có cờ.

### #247 — PASS (chưa FINAL — #247 còn sống lúc viết cờ)
- Boot_id `9018aeb3-3a0e-4a0e-9709-98e82104ac5d`, btime 1796846081 = 19:54:41Z. T4-268 §1 (viết trước #66) không có #247; T56 đo trực tiếp.
- Replay #247: dpkg 19:55:41Z (boot+60s) → **1.569 dòng 20:04:16Z** (boot+9m35s, 8m35s), gói cuối libc-bin 2.39-0ubuntu8.13, md5 `30033a70`, cache 180, lists 37, GST 269 — KHÔNG repair, KHÔNG stall (chậm hơn #242 2m32s — replay khởi động muộn + apt chậm). Watcher gen 19: REPLAY_DONE 20:05:14Z + postboot poll0 exit=0 (hoàn tất 20:05:15Z) + OBSERVE-ONLY 20:05:15Z.
- poll0 (T56, 20:14:30Z) = poll2 (T56, 20:14:09Z) = t5-poll0 (watcher, 20:05:15Z): **816 B / `594c8a57`**, exit 0, `KET LUAN: DU DIEU KIEN chay WebKit`. (poll2 chạy trước poll0 21 s — cả hai sau khi replay xong 20:05:14Z.)
- Selfcheck #247 (tươi, sau replay): **929 B / `6eca4b0c`** (20:14:30Z): 6/6 lib, GST 1624/269 plugin.so, libgst* 79, dpkg 1569, cache 180, lists 37, MemAvailable 575 MB, Balloon 5.404.344 kB. (Selfcheck cũ 975 B / `e0c26ef8` lúc 19:57Z là số đo tạm khi dpkg đang tăng — đã thay bằng bản tươi này.)
- Cờ `round268-t56/POSTBOOT_PASS-9018aeb3`: **1.278 B / md5 `0c07735428183b8236cf324614b6be6e`**, viết **20:15:13Z** (gate CLEAR). #247 còn sống lúc viết → PASS, chưa FINAL (parent/T56-269 phán FINAL khi #247 chết).

## §3. Watcher replay-268 (kit round268-t56; MONITOR-ONLY)

- Kit dựng từ round266-t56: copy 28 file script/py/mjs, đổi tên + sed (266→268, boot 09416c60→b062a815, btime→1796837706); `bash -n`/`python ast`/`node --check` OK. Sau đó re-baseline driver sang #245 (b7c32f06) rồi #246 (71f03a97) (xem §4.1).
- **Gen 15** (pid 145778, spawn 17:49:58Z trên #242): REPLAY_DONE 17:49:58Z poll 1 + OBSERVE-ONLY 17:49:59Z (postboot poll0 exit 0); chết theo **#62** (17:52:26Z); log dừng 17:52:59Z (đồng hồ boot cũ — xem §9). Gate đúng trong S1 (nuốt đúng 1 poll; W1-SKIP-SUMMARY 17:52:29Z: "da bo qua 1 dong log poll").
- **Gen 16** (pid 3639, spawn 18:29:35Z trên **#244**): chết theo **#64**; log KHÔNG có dòng nào cho #244 (mọi poll bị nuốt trong DECODE tái mở — gate đúng). Spawn này chính là F-268-T56-1 (xem §7.3).
- **Gen 17** (pid 3770, spawn **18:38:46Z** trên **#245**, stdout/stderr → /dev/null): chết theo **#65**; **STALL-OBSERVED #245 19:11:53Z** (boot_age 2.131 s, frozen 2.079 s, dpkg_lines=2 — MONITOR-ONLY: KHONG repair) + **W1-SKIP-SUMMARY 19:11:53Z: "da bo qua 108 dong log poll trong cua W1 (khong ghi)"** — 108 lần ghi bị chặn đúng trong cửa DECODE, dòng STALL chỉ latch SAU GO (19:11:29Z) khi ghi được. Đây là bằng chứng sản xuất của fix F-265-T56-2 (xem §4.3). Poll cuối 19:27:04Z (đồng hồ boot cũ, ~41 s trước btime #246 19:26:23Z — lệch đồng hồ #65 ~41 s, xem §9).
- **Gen 18** (pid 4368, spawn **19:29:38Z** trên **#246**, stdout/stderr → /dev/null): chết theo **#66** (19:54:41Z); poll cuối 19:55:04Z (đồng hồ boot cũ, ~23 s sau btime #247 19:54:41Z — lệch đồng hồ #66 ~23 s, xem §9). Suốt đời gen 18, dpkg #246 vẫn 2 dòng (md5 `6956be52` ổn định); **STALL-OBSERVED #246 đã latch đúng lúc boot+900s: 19:41:23Z** (boot_age 900 s, frozen 831 s, dpkg_lines=2) — nhánh STALL của fix F-265-T56-2 chạy đúng cả hai boot #245 và #246.
- **Gen 19** (pid 4290, spawn **19:57:41Z** trên **#247**, stdout/stderr → /dev/null): đang chạy. Poll đầu 19:57:42Z: replay #247 ĐANG CHẠY (dpkg 444 dòng, apt pid 4228, cache 49, lists 37, gst_sys 32). **REPLAY_DONE 20:05:14Z** (dpkg 1.569, md5 `30033a70`, GST 269, cache 180, lists 37) + postboot poll0 exit=0 (20:05:15Z) + OBSERVE-ONLY 20:05:15Z — nhánh REPLAY của fix F-265-T56-2 chạy đúng (latch chỉ khi REPLAY_DONE ghi được + OBSERVE-ONLY kiểm trước). Header script đã cập nhật cho gen 19/#247 (bash -n OK).
- Log chung: `replay-watch-268.log` (đang tăng mỗi 30 s; 7.954 B lúc 19:38:20Z).
- Lưu ý: dòng STALL-OBSERVED #245 ghi "bao T56-268/T5-267" — chuỗi "T5-267" là STALE (đợt 267 bị bỏ qua, không có T5-267; đúng ra là T5-268). Lỗi cosmetic trong 1 dòng log, không sửa (script đang chạy gen 18 — sửa header cho 269; xem §10.3). Comment header watcher + driver vẫn ghi "#245" cho boot 71f03a97 — thực ra là **#246** (số boot sửa ở bản nháp này; EXPECT_BOOT/BTIME trong code là đúng).

## §4. Fix — F-265-T56-2 + fake boot + lỗ danh sách thư mục O8 driver

### §4.1 Fake boot + timeout waiter — ĐÃ SỬA, KIỂM CHỨNG 16/16
- `test-bootcheck-waiter-268t56.sh`: fake boot lấy theo boot hiện tại (boot_id + btime đọc trực tiếp lúc test chạy); `T8_WAIT_DEADLINE=23:59` → `+120` ở 5 case G1/G2/G3/G5/G6 (G4 giữ +5); sửa comment W2 stale. Fake tự thích ứng khi boot đổi (#244/#245/#246).
- **Kết quả (chạy lại sau GO, 19:21:12Z, 69 s, trên #245): 16 PASS / 0 FAIL / 0 SKIP, rc=0** — log 2.972 B / `aeb471638a20a5ceaef582aa553f3e06`. W0/C0 (trích block), W1/W2/W3, C1/C2 (bootcheck), G1–G6 (waiter + fake boot + timeout cứng), H1, M1a/M1b — TẤT CẢ PASS. Đợt 266: 7 PASS + G1 treo 15m47s (bị kill) — fix đã gỡ treo.
- Lần chạy đầu (19:19:04Z): 14 PASS / **2 FAIL (W2, C2)** — nguyên nhân: driver còn baselined #242 (EXPECT_BOOT b062a815/btime 1796837706) trong khi boot đã là #245 → BOOT-MISMATCH đúng thiết kế (fail-closed), KHÔNG phải lỗi bootcheck. Đã re-baseline 4 driver sang #245 (sed boot_id + btime + sửa comment boot) rồi chạy lại → 16/16. Sau #65, re-baseline tiếp sang **#246 (71f03a97-180d-4196-a33b-d688baac104f, btime 1796844383)** cho cả 4 driver (run-webkit/run-chromium/5pha/o8-driver), bash -n OK.
- Lưu ý: `wait-gate-268t56.sh` mặc định `T8_WAIT_DEADLINE:-20:35` là stale từ 266, trùng hợp bằng đúng hạn cứng 268 — không sửa, ghi nhận cho T56-269 kiểm lại.

### §4.2 Lỗ danh sách thư mục O8 driver — ĐÃ SỬA, KIỂM CHỨNG 9/9
- `o8-driver-268t56.sh`: bổ sung `round265-t56`/`round265-t5` vào CẢ HAI danh sách `for d in` (POSTBOOT + (iii)); 2 danh sách vẫn đồng nhất. Sửa comment header cho đúng 268.
- **Kết quả: test-o8gate-glob 9 PASS / 0 FAIL, rc=0** — log 7.384 B / `411f803d3775723dcb904141a536886c`. G3 PASS lần này (fake `POSTBOOT_PASS-248test` xếp trước cờ thật `POSTBOOT_PASS-b062a815` theo thứ tự glob: '2' < 'b' — đúng như dự đoán; đợt 266 G3 là artifact do cờ thật chưa có). G5/G5b kiểm glob + đồng nhất 2 danh sách — PASS. T8-268 đã chạy test này 17:47:00Z: **9 PASS / 0 FAIL** (G6 của T8 dùng file giả trong kit T56 theo thiết kế template, đã cleanup sạch).

### §4.3 Fix F-265-T56-2 — ĐÃ ÁP, KIỂM CHỨNG THẬT → ĐỀ XUẤT ĐÓNG PHẦN FIX
- Trong `replay-watch-268.sh`: (1) `log()` báo lỗi ghi — trả 1 + `log_write_fail` +1 + `LOG-WRITE-FAIL` ra stderr khi `printf >>` thất bại; (2) helper `log_tail_has()` kiểm dòng trong 5 dòng cuối log; (3) nhánh STALL chỉ latch khi skipped_w1 không đổi VÀ dòng có trong đuôi log (thay guard F-245-T56-18); (4) nhánh REPLAY chỉ chạy check-only + latch khi `REPLAY_DONE` thật sự ghi được, thêm kiểm `OBSERVE-ONLY` trước khi latch; (5) `WRITE-FAIL-SUMMARY` cạnh `W1-SKIP-SUMMARY`; (6) W1_PATHS đủ đường đợt hiện tại (round268-t4/round268-p3 qua sed + round265/264 lịch sử). Header watcher viết lại hoàn toàn cho 268 (tiền lệ F-244-T56-9).
- **Kiểm chứng unit (trước #65): `/tmp/t56-268-test-fix.sh` (trích hàm THẬT từ watcher): 11 PASS / 0 FAIL** (ghi thất bại → không latch; cửa mở → không latch; ghi được → latch; REPLAY cả hai chiều). **Script này MẤT theo #65 /tmp wipe** — không còn file để đối chiếu; ghi nhận ở đây theo kết quả đã chạy.
- **Kiểm chứng sản xuất (mạnh hơn unit):** gen 17 trên #245 — 108 dòng poll bị nuốt đúng trong cửa DECODE (W1-SKIP-SUMMARY 19:11:53Z), dòng STALL-OBSERVED chỉ xuất hiện SAU GO 19:11:29Z (19:11:53Z, boot_age 2.131 s, frozen 2.079 s) — tức latch chỉ khi ghi được, đúng cơ chế mới. Gen 15 trên #242 — REPLAY_DONE + OBSERVE-ONLY latch đúng (17:49:58–17:49:59Z, trước S1).
- **Đề xuất: ĐÓNG phần fix của F-265-T56-2** (cơ chế đã đóng ở (g)-266; fix đã áp + kiểm chứng cả unit lẫn sản xuất trong đợt 268).

## §5. O8 cross-check + harness 5 pha

### §5.1 O8 cross-check (T56) — KHÔNG CHẠY ĐƯỢC (GATE-FAIL do postboot)
- Attempt duy nhất 19:30:10–19:33:10Z trên **#246** (driver đã re-baseline sang 71f03a97/1796844383): BOOT-CHECK-OK; lock acquire 19:30:13Z (dọn lock stale của T8 — owner pid 21484 chết theo #65, không vite trên 5490, curl 000, boot đổi, tuổi 290 s — XÓA lock stale và thử lại); O8-GATE POSTBOOT/GST 3 poll (19:30:14Z, 19:31:15Z, 19:32:16Z) đều `postboot=0 (none) gst_so=269 gst_deb=269 inspect=0 dpkg=2`.
- **Bị timeout 180 s của tôi giết (rc=124, 19:33:10Z)** trước GATE-FAIL 45 phút của driver (driver sẽ poll tới ~20:15Z rồi ABORT exit 4 — tôi không chờ đủ 45 phút). Lock nhả sạch 19:33:10Z (giữ 177 s); `vite sau release: curl5560=200 curl5554=000000` (vite P1 trên 5560 vẫn sống). **KHÔNG attempt O8 nào chạy (webkit1/webkit2/chromium đều chưa bắt đầu).**
- Giải thích `gst_so=269`: O8-GATE tính `max(live, debroot)` — live `/usr/lib/x86_64-linux-gnu/gstreamer-1.0/` KHÔNG TỒN TẠI (0), debroot `/home/hatch/workspace/tmp-q6r3-debroot/.../gstreamer-1.0/` có 269 .so (file T5 để lại từ đợt trước, sống qua reboot vì nằm dưới ~/workspace). Điều kiện qua gate là `postboot=1 AND gst_so>=200` — postboot=0 nên gate từ chối ĐÚNG, dù gst_so=269. Không phải bug gate; ghi rõ để parent khỏi nhầm 269 = GST sống.
- Log: `o8-268t56.log` 1.262 B (19:33:10Z); `o8-lock.log` (acquire/release + dọn stale).
- **Kết luận: O8 cross-check CHẠY ĐƯỢC ở lần 2 nhưng 0/3 (webkit1=2, webkit2=2, chromium=2)** — cả 3 attempt fail cùng 1 lỗi (`page.setInputFiles: Timeout 30000ms exceeded`, 30 s), trong khi S1 probe (page load + click + store) PASS. Chuỗi O8/84l10/86n2 theo owner T8; T56 chỉ đối chứng, KHÔNG tự cộng. T8 đang chạy O8 driver của họ song song (20:14Z) — có thể tranh chấp tài nguyên, chưa chứng minh được; parent/T8 quyết.

### §5.1b O8 cross-check lần 2 (chạy lại sau harness 6/6) — GATE QUA, 0/3
- Chạy 20:13:58–20:16:59Z trên **#247** (timeout 360 s của tôi không chạm; driver tự kết thúc rc=0). O8-GATE **PASS ngay poll 1 (20:14:00Z)** qua chuẩn thay thế F-245-T8-1: postboot=1 từ `t5-postboot-poll0-9018aeb3.log` (poll-PASS, (iii)) + gst_so=269, inspect=1624, dpkg=1569. (Lưu ý: lúc gate chạy, cờ POSTBOOT_PASS-9018aeb3 chưa được viết (20:15:13Z) — gate qua bằng poll-PASS (iii), không phải bằng cờ (a).)
- **O8 DONE 20:16:59Z: webkit1=2 webkit2=2 chromium=2.** webkit attempt1 exit=2 (20:15:02Z), attempt2 exit=2 (20:16:17Z), chromium exit=2 (20:16:59Z) — CẢ 3 cùng lỗi `page.setInputFiles: Timeout 30000ms exceeded` (30 s). JSON riêng: o8w-clicktest-report-attempt1.json (4.021 B), attempt2 (4.021 B), o8-clicktest-report-chromium.json (4.835 B).
- S1 probe sau attempt1: exit=0 (20:15:17Z) — page load được, Playwright mouse click lần 2 OK, store alive (clipCount 3, mediaCount 2, 3 clip, browserVersion 27.2, url http://127.0.0.1:5560/). Lỗi chỉ ở bước setInputFiles (upload file qua input) — là lỗi mức harness/test-automation, chưa chứng minh là lỗi sản phẩm (app vẫn load + click + store bình thường).
- **T8 chạy O8 driver của họ SONG SONG** (o8-driver-268t8.sh, bắt đầu 20:14Z, pid 161925 — cùng lúc attempt1 của T56 chạy 20:14:00–20:15:02Z). Hai driver cùng dùng :199/vite lock (lock nối tiếp từng attempt, nhưng Xvfb + vite server dùng chung) — tranh chấp tài nguyên CÓ THỂ góp phần gây timeout setInputFiles, chưa chứng minh được. Lần 1 (19:30Z, T8 không chạy O8) thì gate từ chối nên không có số đối chiếu. Parent/T8 quyết ý nghĩa của 0/3 này cho chuỗi O8.
- Lock nhả sạch 20:16:59Z (giữ ~3 phút); `vite sau release: curl5560=000000 curl5554=000000` (vite P1 trên 5560 đã tắt lúc nào đó giữa 19:33Z (curl 200) và 20:16:59Z — T56 không tắt nó; ghi nhận).
- Log: `o8-268t56.log` 13.365 B (cả 2 lần chạy) + `smoke/o8-268t56-run2-stdout.log` 4.016 B.

### §5.2 T8 (owner) — đang chạy lại sau #65, kết quả chờ T8 nộp
- Attempt 1 (19:16Z, run-webkit-268t8-5pha.sh, :199, trên #245): bị #65 giết 19:26:23Z, chưa xong. Orphan lock `t8-round268` 19:25:22Z port 5490 (xem §8).
- Attempt 2 (19:31Z, cùng driver, :199, trên #246): **ALL DONE 19:49:20Z** — `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0` (webkit 86n2=-1 = skip theo thiết kế, F-259-T8-1; còn lại 0 = PASS). Webkit E4 PASS 19:36:19Z; lock release 19:36:24Z giữ 192 s; chromium 85m4 release 19:44:34Z giữ 159 s. T8 có selfcheck cho cả 3 boot (`selfcheck-postboot-268t8-boot71f03a97.txt` đã có). T8 chưa nộp LIMITS lúc 20:04Z (harness xong 19:49:20Z).
- T56 KHÔNG đụng :199 / vite lock trong lúc T8 chạy (bài học 266).

### §5.3 Harness 5 pha (T56) — LẦN 1 FAIL NHANH (thiếu clip do #66 wipe); LẦN 2 ĐANG CHẠY
- **Waiter nền (19:45Z) BỊ LỖI + BỊ GIẾT:** waiter chờ T8 xong bằng `pgrep -f 'run-webkit-268t8-5pha.sh'` — chuỗi này CŨNG khớp chính dòng lệnh của waiter (tự khớp) nên điều kiện GO không bao giờ đúng; waiter chờ tới 19:55:40Z thì bị #66 giết (SIGTERM, 559 s, không output). LỖI CỦA T56 (pgrep tự khớp) — bài học cho 269: kiểm pgrep bằng pid cụ thể hoặc pattern loại trừ chính mình. T8 thực ra đã xong 19:49:20Z (xem §5.2) — waiter không phát hiện.
- **Lần 1 (19:56:55–19:58:55Z, trên #247): ALL DONE nhưng ec=2 CẢ 5 PHA** (webkit 84l10=2, 85m4=2, 86n2=-1; chromium 84l10=2, 85m4=2, 86n2=2; driver rc=0): nguyên nhân DUY NHẤT — `HARNESS LỖI: không thấy clip /tmp/l10/clips/h_h264_320x180_30s.mp4` (tương tự /tmp/m4, /tmp/n2) — clip test bị #66 wipe (wipe 13) khỏi /tmp. CHECK-FRESH-OK + BOOT-CHECK-OK + Xvfb :199 + vite lock đều chạy đúng; mỗi pha fail sau ~10 s ở bước kiểm clip. Log: `smoke/run-webkit-summary.txt` 7.209 B + `smoke/run-webkit-268t56-5pha-stdout.log` 6.057 B.
- **Khôi phục fixtures:** chạy `rebuild-fixtures-268t56.sh` 20:00:31–20:00:58Z (27 s, rc=0) — md5 KHỚP kỳ vọng đợt 125 (h `fbaa3d1a`, g `a1fb8549`, hevc `ba0c7c62`, i7 `f05daed8`); clip h-30s byte-identical ở cả 3 thư mục /tmp/l10, /tmp/m4, /tmp/n2.
- **Lần 2: ALL DONE 20:13:23Z (12m17s) — ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0 — Y HỆT T8** (attempt 2 của T8, 19:49:20Z). Đối chứng FULL PASS cho T8 (owner). Log: `smoke/run-webkit-summary.txt` (ghi đè lần 1 — lần 1 chỉ còn trong stdout log) + `smoke/run-webkit-268t56-5pha-stdout2.log`.
- Driver 5pha dùng `CF="$T8/check-fresh-268t56.py"` (bản copy trong kit, md5 `265fd8f4`) — KHÔNG dùng `/tmp/precheck-t8/` (đường dẫn đó chỉ xuất hiện trong test fail-loud T2/T3 khi test giả lập file vắng bằng cách override T8; driver thật không cần khôi phục gì sau wipe #65). Driver 5pha chạy WebKit NHỜ debroot (`LD_LIBRARY_PATH` + `GST_PLUGIN_PATH` → `/home/hatch/workspace/tmp-q6r3-debroot/...`) nên chạy được trên #246 dù postboot FAIL — cùng cơ chế T8 đang dùng (webkit E4 PASS 19:36:19Z).
- Nếu harness lần 2 đạt 6/6 trên #247 + selfcheck #247 đã có (975 B / `e0c26ef8`) → chuẩn thay thế F-245-T8-1 thỏa, O8-GATE có thể qua ở lần chạy lại — T56 sẽ thử chạy lại O8 driver sau harness NẾU còn ≥12 phút tới hạn cứng; nếu không kịp → báo kết quả harness, O8 để 269/parent quyết từ T8.

## §6. Suites (chạy sau GO)

- **fail-loud: lần 1: 29/0/0, rc=0** (17:51:36–17:51:40Z, trước S1; không có dương tính giả Xvfb như 266). **Chạy lại sau GO: 28 PASS / 1 FAIL, rc=1** — file `.out` 2.316 B / `48d36ac8d97ab39716d4bbebaea79f03` (19:22:43Z). FAIL duy nhất: `T2 Xvfb :199 vẫn chạy sau khi driver dừng` — **DƯƠNG TÍNH GIẢ** (T8 giữ :199 từ 19:16Z; driver được test không khởi động Xvfb đó — cùng chữ ký như đợt 266). Mọi nhánh FAIL LOUD khác PASS (missing/broken/smoke, cả hai driver, cả hai chiều).
- **waiter-glob: lần 1: 11 PASS / 0 FAIL / 7 SKIP, rc=2** (log 2.812 B / `ded4c43f`): W0–W3 PASS; W4–W8c SKIP do D1 mở 17:54:41Z giữa chừng. **Chạy lại lần 1: bị #65 giết (SIGTERM, 238 s)** — log dở 1.214 B, tới W8b, W0–W8b đều PASS. **Chạy lại lần 2 (HOÀN CHỈNH): 21 PASS / 0 FAIL / 0 SKIP, rc=0** — log 1.351 B / `acc989a9d2bda48899d66aa63cccc003` (19:34:03Z, boot test=71f03a97 = #246). W0–W8c đầy đủ.
- **bootcheck-waiter: 16 PASS / 0 FAIL / 0 SKIP, rc=0** (69 s, 19:21:12Z, trên #245) — log 2.972 B / `aeb471638a20a5ceaef582aa553f3e06`. Xem §4.1.
- **o8gate-glob: 9 PASS / 0 FAIL, rc=0** — log 7.384 B / `411f803d3775723dcb904141a536886c`. Xem §4.2.

## §7. DECODE-268 (theo P3; T56 tự kiểm)

- S1-268: marker đặt **17:51:55Z** (log P3-268), T9 marker-watch quan sát PRESENT đầu 17:52:08Z, gỡ ~17:52:2xZ. Mọi lần ghi của T56 trước đó đều TRƯỚC S1: cờ #242 17:51:35Z, fail-loud 17:51:36–17:51:40Z, watcher poll 17:51:29Z.
- **#62 giết driver P3 lúc 17:52:26Z** (S1 vừa mở 31 s); driver restart trên **#243**, D1-268 mở lại **17:54:41Z**; driver bị **#63** giết (trap GO **18:25:52Z** — giờ cũ, xem §9); driver restart trên **#244 18:27:55Z**; bị **#64** giết (trap GO **18:36:55Z** — giờ cũ); driver restart trên **#245 18:38:03Z** (boot b7c32f06, "go khi TOÀN BỘ driver xong"). **GO 19:11:29Z** (trap, driver-268 kết thúc/bị kill). Marker vắng 5 phút liên tiếp → **GO-CLEAR-X5 19:16:16Z** (waiter nền của T56, 5/5 clear). T4-268 ghi GO ~19:12:00Z (mốc marker-watch của họ — xem §10.2).
- Khoảng trống marker 17:57:16Z chỉ là gap giữa các pha D1 (không phải GO) — bài học: waiter GO phải yêu cầu vắng marker 5 phút liên tiếp (đã áp cho waiter v4).
- Cửa chính thức do P3-268 §13.2 định nghĩa (P3 chưa nộp LIMITS lúc viết nháp). T9 marker-watch.log là nguồn mốc marker (PRESENT/CLEAR mỗi ~20 s).
- T4-268 quét DECODE (279.116 file mtime / 279.118 birth, rc=0): **T4 = 0 file trong mọi cửa; repo-1 = 0 file trong mọi cửa**; MW-1 0/0/0; MW-2 P3 2 mtime + 1 birth (smoke); MW-3 P3 3 + 5; **MW-4 T56 1 mtime + P3 1 birth** (1 mtime của T56 = F-268-T56-1, xem §7.3); MW-5 P3 16 + 9. T4 KHÔNG đề xuất số DECODE mới (cần S1/G1/D1 chính thức của P3; T10/parent đối chiếu lại khi P3 nộp).

### §7.3 F-268-T56-1 (T56 TỰ BÁO — chờ parent/T10 phán)
- File `round268-t56/replay-watch-268-spawn.log` bị truncate (0 B) lúc **18:29:35.135Z** trong lúc marker DECODE hiện (P3 đặt lại marker 18:27:55Z khi restart driver trên #244 sau #63); gate-check của chính tôi 1 s trước (18:29:34Z) trả MARKER-HOLD rc=1 nhưng lệnh spawn không nối điều kiện nên vẫn chạy với stdout → spawn log trong kit (khác gen 14 ở 266 dùng stdout→/dev/null). Watcher log() gate đúng (0 lần ghi log trong cửa). File chỉ là spawn log 0 byte (đã rỗng từ gen 15 — không mất bằng chứng), không phải deliverable. T4-268 quét thấy đúng 1 mtime này của T56 ở MW-4.
- Bài học đã áp dụng và kiểm chứng: spawn gen 17 lần đầu bị gate chặn đúng (MARKER-HOLD 18:38:22Z, không spawn, spawn.log mtime không đổi 18:29:35Z); spawn lại bằng stdout→/dev/null 18:38:46Z. Gen 18 spawn thẳng stdout→/dev/null 19:29:38Z (DECODE có thể mở lại bất cứ lúc nào).

## §8. STALE / prune — ĐẾM CHÍNH THỨC XONG; PRUNE 137 XONG (deleted 0)

- Đếm chính thức **19:36:28Z** (`verify-prune-stale-268.py` → `stale268-check.txt` 1.640 B; GATE CLEAR lúc chạy): **ACQ 1.481, REL 1.452, ACQ-REL 29, orphans 29, unmatched REL 0, possible running holds 1.**
- **STALE 27 → 29 (+2):** 2 orphan mới đều `t8-round268` — **17:51:55Z port 5390** (lock harness T8 trước #62, chết theo #62 không REL) và **19:25:22Z port 5490** (lock harness T8 attempt 1 trên #245, chết theo #65 không REL). Orphan 19:25:22Z được script gắn cờ "possible running hold" (<1h) nhưng process đã chết theo #65 — là orphan thật về bản chất. Orphan cũ nhất: s3-round116 14/11 (giữ như 266). Danh sách 29 orphan đầy đủ trong `stale268-check.txt`.
- Lần đếm trước (19:35:46Z): orphans 30, running holds 2 — sau đó T8 release 1 lock (19:36:24Z, giữ 192 s) nên còn 29. Số orphan dao động theo tiến độ harness T8 — đếm 19:36:28Z là số chốt.
- **Prune 137: CHẠY XONG 19:36:28Z.** Bounds OK (open-168h 02/12 17:35:51Z, close-168h 02/12 20:35:51Z); queue 80 → 80; candidates python [] / find []; overdue (>168h) 35 nhưng không đủ điều kiện xóa; **deleted []**. Evidence: `prune-candidates.txt`, `prune-deleted.txt`, `prune-time.txt` (đều "prune-137 at 2026-12-09T19:36:28Z").
- **Đính chính script prune (2 lỗi copy từ 266, đều đã sửa trước khi chạy prune):** (a) LO/HI trong code là 02/12 11:35:51Z–14:35:51Z (sai −6h so với open-168h 17:35:51Z–20:35:51Z; docstring ghi đúng, code sai) — assertion F-247-T56-8 bắt được ở lần chạy đầu (19:35:46Z, `open-168h MISMATCH`, fail-closed trước khi xóa gì); đã sửa LO/HI về 17:35:51Z–20:35:51Z rồi chạy lại. (b) Số prune hardcode "135" trong script + file evidence (copy từ 266) — đã sửa thành **137** (cả script lẫn 2 file evidence; nội dung/số liệu giữ nguyên, chỉ sửa nhãn).

## §9. Reboot #62/#63/#64/#65 + lệch đồng hồ (T56 KHÔNG phán THẬT/KHÔNG)

- **#62 (#242→#243, 17:52:26Z):** #242 sống 1.040 s. Giết watcher gen 15, driver P3 (S1 vừa mở 31 s), session chờ của T01 (runtime restart). Lệch đồng hồ: T4 ước tính ~20–25 s (poller #9 cuối trên #242 ghi 17:52:46Z giờ cũ vs btime mới 17:52:26Z); poll cuối gen 15 của T56 ghi 17:52:59Z giờ cũ → lệch ~33 s tại thời điểm đó (hai ước tính khác nhau do thời điểm đo khác nhau / đồng hồ trôi — xem §10.4).
- **#63 (#243→#244, 18:25:14Z):** #243 sống 1.968 s. Giết driver P3 (trap GO 18:25:52Z giờ cũ), waiter GO v2 của T56 (SIGTERM). Lệch ~20 s (T4: marker-watch PRESENT cuối giờ cũ 18:36:42Z vs btime mới 18:36:22Z — mốc này thực ra là của #64; xem §10.4).
- **#64 (#244→#245, 18:36:22Z):** #244 sống 668 s. Giết watcher gen 16, driver P3 (trap GO 18:36:55Z giờ cũ), waiter GO v3 của T56 (SIGTERM). Lệch chưa đo chính xác (T4).
- **#65 (#245→#246, 19:26:23Z):** #245 sống 3.001 s. Giết watcher gen 17, harness 5 pha attempt 1 của T8 (chạy từ 19:16Z, chưa xong), waiter-glob chạy lại của T56 (SIGTERM, 238 s). Lệch ~41 s (poll cuối gen 17 ghi 19:27:04Z giờ cũ vs btime #246 19:26:23Z giờ mới).
- **#66 (#246→#247, 19:54:41Z):** #246 sống 1.698 s. Giết watcher gen 18, waiter cho 5pha của T56 (SIGTERM, 559 s — waiter lỗi tự khớp pgrep, xem §5.3), clip test harness trong /tmp (wipe 13). Lệch ~23 s (poll cuối gen 18 ghi 19:55:04Z giờ cũ vs btime #247 19:54:41Z giờ mới). /tmp WIPE lần 13.
- **T56 KHÔNG phán #62/#63/#64/#65/#66 THẬT/KHÔNG** — parent quyết ở §14.2-268 (như mọi reboot trước). Ghi nhận: cả 5 reboot đều xảy ra trong đợt, 2 trong cửa DECODE (#62, #63), 1 sau GO (#65), 1 giữa D1 (#64), 1 sau GO (#66).

## §10. Tham chiếu chéo + F mới + đính chính

### §10.1 T2-268 (nộp 17:48:01Z, 24.985 B, TRƯỚC #62)
- (m) #240 = 1 FINAL (đề xuất); (m) #241 = 1 FINAL (NGOÀI brief, cùng run triple thứ 2); n (m) 126/150 → 128/152 nếu chấp nhận cả hai; ENOSPC #240 = 0 FINAL; OUTAGE cửa 266 KHÔNG MỚI (tổng GIỮ 23); OUTAGE ứng viên #24 trong cửa sổ 267 (gap 4.803,312 s, eid 14545→14546; run feed-pulse-23 trễ 3.223 s) — T2 KHÔNG PHÁN, chuyển parent quyết; POSTBOOT #240 FINAL + #241 KHÔNG PASS (§6, KHỚP T56 từng số). T2 chưa phán gì về #242 trở đi (nộp trước #62).

### §10.2 T01-268 / T4-268 / T7-268 (đã nộp) — T8/P3 chưa nộp lúc 19:47Z
- **T01-268** (nộp 19:23:57Z, 20.452 B): survey 12/12 đầy đủ cho #242 (17:41:18–17:41:45Z), #243 (17:53:54Z + 17:56:48Z), #244 (18:27:14Z + 18:28:19Z), #245 (18:37:32Z + 18:38:15Z + 18:38:28Z); kernel GIỮ 7.0.0-56-generic cả 4 boot; POSTBOOT #242 PASS (cờ 1.231 B / `29d9f5aa`, birth+mtime 17:51:35.135Z — KHỚP T56); #243/#244/#245 CHƯA CÓ cờ. T01 chỉ báo cáo reboot, KHÔNG phán THẬT/KHÔNG.
- **T4-268** (nộp 19:38:43Z, 29.354 B — trễ hạn mềm ~3 phút): Yên #132: 0 LƯỢT HỢP LỆ (gate0 không đạt suốt đợt: postboot_exit=1 trên #243/#244/#245; gate A kẹt); W1-268: 0 cửa, chuỗi 0-vi-phạm đề xuất GIỮ 0; F-266-T4-2 ĐÃ SỬA GỐC (đề xuất ĐÓNG); F-264-T4-1 TÁI PHÁT 2 lần (#63, #64 — mất ~42 + ~11–12 poll; GIỮ MỞ); DECODE-268 quét tạm thời: T4 = 0 file, repo-1 = 0 file, MW-4 T56 1 mtime (F-268-T56-1); GO ~19:12:00Z theo marker-watch của T4 (P3 trap 19:11:29Z — xem §7); poller KHÔNG resume sau #65 (hồ sơ tới poll #73).
- **T7-268** (đã nộp — chưa đối chiếu chi tiết; T7 owns CA/muse.db, không thuộc phạm vi T56).
- T1-268 đã nộp xong (17:47Z).
- Đợt 267 đã bị bỏ qua vì chốt chặn `round-in-progress.md` còn tồn tại (đợt main-chat triển khai giao diện v4) — không có kit round267; T56-268 làm luôn phần 267 còn nợ (POSTBOOT #240 FINAL, fix F-265-T56-2, watcher relaunch).

### §10.3 Đính chính / ghi nhận thêm
- (a) Dòng STALL-OBSERVED #245 ghi "bao T56-268/T5-267" — "T5-267" stale (đợt 267 không tồn tại); đúng ra là T5-268. Cosmetic trong 1 dòng log; sửa header cho 269.
- (b) Prune script: LO/HI sai −6h + nhãn "prune-135" (xem §8) — đã sửa trước khi prune chạy; assertion F-247-T56-8 bắt lỗi (a) đúng thiết kế.
- (c) Nháp LIMITS cũ + script unit test fix mất theo #65 /tmp wipe (xem đầu file) — bản LIMITS này viết lại trong kit; kết quả unit test 11/11 ghi theo trí nhớ lượt trước, evidence sản xuất (§4.3) còn đủ trên đĩa.
- (d) `wait-gate-268t56.sh` mặc định `T8_WAIT_DEADLINE:-20:35` stale từ 266 (trùng hợp bằng hạn cứng 268) — ghi nhận cho T56-269.
- (e) O8-GATE `gst_so=269` là số debroot, không phải GST sống (xem §5.1) — ghi rõ để tránh nhầm.
- (f) MEMORY.md + nhật ký ngày: kiểm trước khi nộp (xem §12) — T56 KHÔNG sửa MEMORY.md. MEMORY.md 19.962 B, mtime 16:36:18Z (trước khi T56 bắt đầu đóng); nhật ký 10/12 chỉ có mục mở đợt 268 — không có sửa ngoài trong lúc T56 đóng (kiểm 19:46Z).
- (g) **Waiter pgrep tự khớp (lỗi của T56, xem §5.3):** `pgrep -f 'run-webkit-268t8-5pha.sh'` khớp chính dòng lệnh của waiter → GO không bao giờ đúng. Bài học cho 269: kiểm tiến trình bằng pid cụ thể hoặc pattern loại trừ chính mình (`pgrep -f 'pattern' | grep -v $$`).
- (h) **Harness 5pha lần 1 fail vì clip /tmp bị #66 wipe:** fixtures test nằm ở /tmp nên mất sau mỗi reboot — phải chạy `rebuild-fixtures-268t56.sh` (có sẵn trong kit, 27 s, md5 khớp kỳ vọng đợt 125) SAU mỗi reboot TRƯỚC khi chạy harness. T56 lần 1 không rebuild nên 5 pha fail nhanh ec=2.

### §10.4 Đính chính SỐ BOOT — bản nháp đầu của T56 sai, đã sửa ở bản này (chi tiết)
- Bản nháp đầu (viết trước khi đọc T01/T4) đánh số: e2b6becf = #243, b7c32f06 = #244, 71f03a97 = #245; gọi #62 = 18:25:14Z, #63 = 18:36:22Z, #64 = 19:26:23Z; tuổi thọ #242 = 3.008 s, #243 = 668 s, #244 = 3.001 s; /tmp wipe 9 = #61. TẤT CẢ đều lệch +1: T56 đã bỏ sót reboot #62 lúc 17:52:26Z (giết gen 15 đúng lúc S1 mở) và boot #243 (ece0fe8) sống 17:52:26Z–18:25:14Z.
- Số đúng (T01-268 survey 12/12 + T4-268 §1, nhất trí từng btime/boot_id): #242 b062a815 (1.040 s) → #62 → #243 ece0fe8 (1.968 s) → #63 → #244 e2b6becf (668 s) → #64 → #245 b7c32f06 (3.001 s) → #65 → #246 71f03a97 (đang sống). Reboot trong đợt: #62, #63, #64, #65 (4 lần). /tmp wipe trong đợt: 9 = #62, 10 = #63, 11 = #64, 12 = #65.
- Hệ quả: gen 16 spawn trên #244 (không phải #243); gen 17 spawn trên #245 (không phải #244), STALL-OBSERVED là của #245; gen 18 spawn trên #246; O8 attempt + waiter-glob đầy đủ + bootcheck 16/16 đều trên #245/#246 theo mốc thời gian (ghi rõ trong từng mục). Mọi giá trị btime/boot_id/md5/số đo đều giữ nguyên — chỉ số boot/reboot/tuổi thọ được sửa.
- Mâu thuẫn nhỏ còn tồn tại (ghi nhận, không tự quyết): (i) boot_id #243: T01 viết "eece0fe8", T4 viết "ece0fe8" — một bên gõ thừa/thiếu 1 chữ "e" (btime 1796838746 thống nhất). (ii) Lệch đồng hồ #62: T4 ước ~20–25 s (poller #9 ghi 17:52:46Z giờ cũ), poll cuối gen 15 của T56 ghi 17:52:59Z giờ cũ → ~33 s. (iii) T4 ghi lệch #63 ~20 s nhưng mốc họ trích (marker-watch PRESENT cuối 18:36:42Z giờ cũ vs btime 18:36:22Z giờ mới) thực ra là mốc của #64, không phải #63 — lệch #63 chưa có mốc sạch, lệch #64 chưa đo. Parent/T10 đối chiếu lại từ marker-watch + driver log theo từng boot.

## §11. Evidence index (kit round268-t56; mọi file text, trừ file .mp4/.json trong o8-probe là media/test-data của driver)

- `POSTBOOT_PASS-b062a815` — 1.231 B / `29d9f5aa4a3409d55270e523cfb09a17`, mtime 17:51:35Z (#242 PASS; T01 kiểm trực tiếp 17:53:54Z).
- `t56-postboot-poll0-b062a815.log` / `t56-postboot-poll2-b062a815.log` — 816 B / `be086b1f` (exit 0, #242).
- `smoke/selfcheck-postboot-268t56-bootb062a815.txt` — 929 B / `36a8e00a` (17:51:10Z, #242).
- `t56-postboot-poll0-b7c32f06.log` / `t56-postboot-poll2-b7c32f06.log` — 1.146 B / `75264c5a08288cd5ab1c5de66a5c8ca9` (exit 1, CHUA DU, #245).
- `smoke/selfcheck-postboot-268t56-bootb7c32f06.txt` — 990 B / `aaba92e256842d115af641f0d5e2393e` (#245).
- `POSTBOOT_PASS-9018aeb3` — 1.278 B / `0c07735428183b8236cf324614b6be6e`, mtime 20:15:13Z (#247 PASS).
- `t56-postboot-poll0-9018aeb3.log` / `t56-postboot-poll2-9018aeb3.log` / `t5-postboot-poll0-9018aeb3.log` — 816 B / `594c8a57` (exit 0, DU DIEU KIEN, #247; cả 3 byte-identical).
- `smoke/selfcheck-postboot-268t56-boot9018aeb3.txt` — 929 B / `6eca4b0c` (20:14:30Z, tươi sau replay, #247). (Bản tạm 975 B / `e0c26ef8` lúc 19:57Z đã bị ghi đè — chỉ bản tươi này có giá trị.)
- `smoke/run-webkit-summary.txt` — 30.445 B (harness lần 2 ALL DONE 20:13:23Z).
- `smoke/run-webkit-268t56-5pha-stdout.log` — 6.057 B (harness lần 1, ec=2, thiếu clip).
- `smoke/run-webkit-268t56-5pha-stdout2.log` — 22.229 B (harness lần 2, ALL DONE).
- `smoke/o8-268t56-run2-stdout.log` — 4.016 B (O8 lần 2, O8 DONE 20:16:59Z 2/2/2).
- `o8-webkit/o8w-clicktest-report-attempt1.json` (4.021 B) / `o8-webkit/o8w-clicktest-report-attempt2.json` (4.021 B) / `o8-chromium/o8-clicktest-report-chromium.json` (4.835 B) — JSON riêng từng attempt O8 (cả 3 exit=2, setInputFiles timeout).
- `replay-watch-268.log` — 18.021 B lúc 20:18:18Z (gen 15/16/17/18/19; STALL-OBSERVED #245 19:11:53Z + #246 19:41:23Z; REPLAY_DONE #242 17:49:58Z + #247 20:05:14Z; W1-SKIP 1 + 108).
- `replay-watch-268.sh` — watcher (fix F-265-T56-2 đã áp; header gen 18/#246; bash -n OK).
- `replay-watch-268-spawn.log` — 0 B (F-268-T56-1; xem §7.3).
- `smoke/test-fail-loud-268t56.out` — 2.316 B / `48d36ac8d97ab39716d4bbebaea79f03` (28/1, T2 FP).
- `smoke/test-waiter-glob-268t56.log` — 1.351 B / `acc989a9d2bda48899d66aa63cccc003` (21/0/0, boot test=71f03a97 = #246).
- `smoke/test-bootcheck-waiter-268t56.log` — 2.972 B / `aeb471638a20a5ceaef582aa553f3e06` (16/0/0, trên #245).
- `smoke/test-o8gate-glob-268t56.log` — 7.384 B / `411f803d3775723dcb904141a536886c` (9/0/0).
- `o8-268t56.log` — 13.365 B (cả 2 lần chạy: lần 1 19:30:10–19:33:10Z trên #246, 3 gate poll, rc=124; lần 2 20:13:58–20:16:59Z trên #247, GATE-PASS 20:14:00Z + O8 DONE 2/2/2).
- `o8-lock.log` — lock acquire (dọn stale T8 pid 21484) + release 19:33:10Z (177 s).
- `stale268-check.txt` — 1.640 B (ACQ 1.481 / REL 1.452 / orphans 29).
- `prune-candidates.txt` / `prune-deleted.txt` / `prune-time.txt` — prune-137, 19:36:28Z, deleted [].
- `verify-prune-stale-268.py` — 7.115 B (LO/HI + nhãn 137 đã sửa; python ast OK).
- `run-webkit-268t56.sh` / `run-chromium-268t56.sh` / `run-webkit-268t56-5pha.sh` / `o8-driver-268t56.sh` — đã re-baseline #246 (71f03a97/1796844383), bash -n OK. (Comment trong file vẫn ghi "#245" cho boot này — sai số boot, EXPECT trong code đúng; xem §10.4.)
- `test-bootcheck-waiter-268t56.sh` / `test-o8gate-glob-268t56.sh` / `test-waiter-glob-268t56.sh` / `test-fail-loud-268t56.sh` — suites (bash -n OK).
- `t56-268-limits-draft.md` — bản nháp này (trong kit, không để /tmp).

## §12. Nộp

- LIMITS này: `docs/PHASE9_ROUND268_T56_LIMITS.md` (xem md5 + mtime ở §12.1 sau khi copy) + `.done` 0 B (tạo SAU khi LIMITS chốt) + `~/workspace/repo-1-push/paths-loop/phase9-round268-t56.txt` (NUL-delimited, chỉ file text).
- Nộp TRỄ so với hạn mềm ~19:35:51Z (do #65/#66 + chờ T8 + chạy lại suites + harness 2 lần + O8 2 lần); TRƯỚC hạn cứng 20:35:51Z.
- Kiểm cuối trước khi nộp: gate CLEAR (marker-gate rc=0); MEMORY.md 19.962 B mtime 16:36:18Z (không sửa ngoài trong lúc đóng); boot lúc nộp #247 (kiểm trực tiếp — xem §12.1).

### §12.1 Số nộp
- Giờ nộp: **20:20Z 09/12/2026** (03:20 +07 10/12); boot lúc nộp **#247** (9018aeb3-3a0e-4a0e-9709-98e82104ac5d, btime 1796846081 — kiểm trực tiếp).
- LIMITS: `docs/PHASE9_ROUND268_T56_LIMITS.md` (file này) — **48.288 B** (sau lần sửa §12.1 cuối, 20:20:39Z; md5 xem báo cáo nộp của T56-268 — theo tiền lệ 266, file không tự ghi md5 của chính nó).
- .done: `docs/PHASE9_ROUND268_T56_LIMITS.md.done` — **0 B**, tạo SAU lần sửa LIMITS cuối.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round268-t56.txt` — **75 B / md5 `06f08597d24c2039804ae62a1e41f380`**, NUL-delimited, trailing NUL, 2 entry (LIMITS + .done), đường dẫn TƯƠNG ĐỐI.
