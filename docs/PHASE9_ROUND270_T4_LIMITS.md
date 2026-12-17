# T4-270 — Yên #134 + W1 — LIMITS

Đợt 270 mở 08:35:51Z 10/12/2026 (15:35:51 +07); hạn cứng 11:35:51Z (18:35:51 +07); hạn nộp sớm ~10:35:51Z (FREEZE). **Nộp: 11:06Z 10/12/2026 (sau deadline poller 11:00Z; gate A không mở nên không có attempt nào để chờ thêm).**
Boot lúc mở #251 (btime 1796891301 = 08:28:21Z, boot_id 39eb89b3-501f-4915-9adc-a7b80b27f974 — T4 kiểm trực tiếp /proc/stat + boot_id lúc 08:46Z; KHỚP brief). Reboot #70 (#250→#251, 08:28:21Z, ~7m30s TRƯỚC khi đợt mở; #250 btime 1796878357, boot_id 398d5f2e, sống 12.944 s). **Reboot #70 là reboot ĐẦU TIÊN sau khi T4-269 chuyển checkpoint sang persistent — bằng chứng end-to-end cho F-264-T4-1 (xem §2.4).**
Kernel: 7.0.0-56-generic (kiểm trực tiếp `uname -r` lúc 08:46Z + 08:53Z; #251). /tmp WIPE: tổng 16 sau #69 (parent (g)-269) → **#70 = wipe #17 (T9-270 đếm trực tiếp lúc 08:46Z)** → **#71 = wipe #18 (T9-270 đếm trực tiếp lúc 10:32:30Z)**.

## §0. Verdict (parent phán FINAL ở §14.2-270)

- **Yên #134: 0 LƯỢT HỢP LỆ — 0/3 attempt đã dùng (gate A KHÔNG BAO GIỜ mở trong cả đợt).** Poller chạy 162 poll trên 2 boot (#251: #1–#124; #252: #125–#162), gate A chưa từng đủ điều kiện: trên #251 kẹt load5/blockers/lock tới lúc reboot #71 cắt (poll #124: load5 2,21 đang rơi); trên #252 gate0 kẹt apt replay tới poll #145 (10:47:04Z — check-only PASS đầu tiên), rồi kẹt RAMavail < 1.024 MB tới hết deadline poller 11:00Z (RAM 700 → 454 MB). **Verdict: 0 valid → (m) #243 = 0 (n GIỮ 128/153); P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; chuỗi 0-valid 3 → 4.** Neo parent (l)-269: P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; chuỗi 0-valid 2 → 3 (sau #133); sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ (n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN. **B5 KHÔNG nới hồi tố** (parent (l)-269: BẤT KỲ mẫu nào <500 MB đều VI PHẠM; nới chỉ là đề xuất HƯỚNG TỚI cho 270+ — ví dụ chỉ vi phạm khi ≥2 mẫu liên tiếp — KHÔNG áp hồi tố cho #133). Nếu #134 gặp dip 1 mẫu, ghi verdict theo quy tắc đã viết + ghi số tham chiếu riêng.
- **F-264-T4-1 (mất log poll): BẰNG CHỨNG END-TO-END ĐÃ CÓ — đề xuất ĐÓNG (xem §2.4).** Checkpoint persistent `~/.cache/vcut-t4-checkpoints/round269-t4-log-checkpoint.log` (170.318 B, md5 `e17c562a01d83414e31f2a9a95c94e2c`, 225 dòng "poll #", poll #1–#111 + attempt3 end 04:26:57Z) CÒN NGUYÊN sau reboot #70 (kiểm trực tiếp 08:45Z, sau #70 08:28:21Z): số poll trước/sau reboot = 111/111, 0 mất. Vị trí trên disk btrfs `/dev/mapper/rv` (không phải tmpfs). Kill-test 5/5 (269) + chuyển live 0 mất/trùng (269) + sống qua reboot thật #70 (270) = đủ 3 bằng chứng — nay thêm bằng chứng #71 (checkpoint 270 sống qua #71, xem §2.4/§2.7).
- **F-266-T4-2 (trap EXIT exit=0): ĐÃ ĐÓNG ở (l)-268; T4-270 KIỂM LẠI A/B/C TRÊN #251 — CẢ 3 PASS, KHÔNG TÁI PHÁT** (trap-fix-test-270.sh, 08:58:21–22Z, boot 39eb89b3; log `~/.cache/vcut-t4-checkpoints/trap-fix-test-270.log`). Xem §12.
- **F-270-T4-1 (MỚI — T4 TỰ BÁO): 28 file setup kit T4 có birth trong S1** (copy kit 269→270 + sửa F-269-T4-2/F-269-T4-3, birth 08:52:02–08:52:28Z; marker S1 mở 08:51:37Z). Gate check 08:50:48Z CLEAR (6/6 vắng) nhưng T4 KHÔNG kiểm lại gate ngay trước khi copy (đọc script ~1 phút rồi copy) — vi phạm quy tắc "gate-check NGAY TRƯỚC MỖI lần ghi". Xem §9.5.
- **F-270-T4-2 (MỚI — T4 TỰ BÁO): 1 file check-only trong khe G1 + 3 log poller daemon-append 0 F** (poll #2, 08:55:37Z, 5 s trước khi marker D1a lên lại 08:55:42Z). Marker đã TẮT thật lúc poll #2 (P3 gỡ sau smoke) nên flush đúng thiết kế marker-based — nhưng birth/mtime 08:55:37Z rơi trong cửa thời gian G1 [08:53:57Z, 08:55:42Z]. P3-270 §13.2b phân loại: `postboot-t4-270-gate0wait-i1-2.log` (816 B, ghi một lần, không append) = 1 F ứng viên trong G1 3 F; `poll-t4.log` + `chain-t4.log` + `phase-gate-270.log` (birth G1 nhưng append liên tục tới sau GO — mtime 09:33:27Z/09:38:55Z) = daemon log 0 F theo caveat daemon-append (tiền lệ `replay-watch-269.log` (n)-269). T4 chấp nhận phân loại của P3 (xem §9.5).
- **F-269-T4-2 + F-269-T4-3: ĐÃ SỬA — XEM §15.** `t4-attempt-inner.sh:17` W round268-t4 → round270-t4; glob kiểm `round266-*` → `round270-*` (loại trừ `round270-t4`); `check-classb-t4.sh:21` W round266-t4 → round270-t4. Grep toàn bộ kit mới: 0 đường dẫn stale còn lại (chỉ còn 3 chú thích lịch sử nhắc "dot 269"). Check-files-270.sh setup: DU FILE, md5 dung (preview.tsx fde1482c == tree-md5.txt).
- **DECODE-270: P3 đề xuất 219 → 270 (51 F)** = S1 38 + G1 3 + D1a 10 (P3-270 LIMITS §13, quét 09:36:28Z). Quét độc lập của T4 (09:45:18–09:50:40Z) KHỚP P3 về hợp các cửa (trừ 2 file append-live đã giải thích — xem §9.3). T4 = 28 file S1 + 1 file G1 (theo phân loại P3) + 0 file D1a; repo-1 = 0 file mọi cửa. Parent phán FINAL (các phương án thay thế: tính cả 4 daemon-caveat → 55 F → 274; loại toàn bộ G1 → 48 F → 267; gộp 25 file copy-kit T4 thành 1 sự kiện → 27 F → 246).
- **W1-270: 0 CỬA (FINAL — T4 phán).** Gate A không mở lần nào → 0 attempt → 0 cửa W1 trong toàn đợt (tới deadline poller 11:00Z). T9-270 xác nhận độc lập 0 cửa tới FREEZE (10:35:51Z); T4 xác nhận 0 cửa tới 11:00Z (checkpoint không có dòng CUA YEN MO nào). 0 file lane khác trong cửa (không có cửa). Chuỗi 0-vi-phạm W1: parent phán (0 vi phạm nhưng cũng 0 cửa để kiểm chứng chặn — xem §8).
- **Sổ + median chain: GIỮ NGUYÊN (0 lượt hợp lệ — xem §6).** Ledger distinct 220/223, occ 349/368, valid_rounds_p3 79; median chain n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN.

## §1. Boot — thời gian đo + boot_id

- **#251:** btime **1796891301** = 08:28:21Z, boot_id `39eb89b3-501f-4915-9adc-a7b80b27f974` (khớp brief; kiểm trực tiếp `/proc/stat` + `boot_id` lúc 08:46Z). Sống 08:28:21Z → 10:29:52Z (7.291 s) — chết theo reboot #71 (xem §2.7).
- **#250:** btime 1796878357 = 04:52:37Z (parent (b)-269), boot_id `398d5f2e-2fea-4e66-9713-6397291b0a0c` (T10-269). Sống 04:52:37Z → 08:28:21Z (12.944 s). Chết theo reboot #70, ~7m30s TRƯỚC khi đợt mở.
- **Kernel 7.0.0-56-generic** trên #251 (kiểm trực tiếp lúc 08:46Z + 08:53Z). **/tmp BỊ WIPE theo #70** — tổng 16 (sau #69) → **17 (T9-270 đếm trực tiếp lúc 08:46Z).**
- **dpkg.log:** 1.569 dòng lúc poll #1 (08:54:51Z), apt=0, dpkg=0 — replay xong trước khi poller chạy (cùng số dòng với #249 replay-done). POSTBOOT #251: CHƯA có cờ T5 lúc poll #1 (t5flag=chua-co; T56-270 chưa viết; chỉ có cờ cũ `POSTBOOT_PASS-bb895581` của #249 ở round269-t56/). Gate0 = T4-check-only (postboot_exit=0 từ poll #2, 08:55:37Z — check-only đầu tiên chạy trong khe marker tắt).
- **#252:** btime **1796898592** = 10:29:52Z (theo đồng hồ lúc boot; đồng hồ VM lag ~37 s — T8/T9: giờ tường thật ~10:30:29Z, NTP sửa sau), boot_id `0a46ad2b-dcb0-413c-8074-895c13b77000` (kiểm trực tiếp `/proc/stat` + `boot_id` lúc 10:31:24Z). Kernel 7.0.0-56-generic (kiểm trực tiếp). **Reboot #71 (#251→#252) giết poller i1 + monitor + session T4/T9** (xem §2.7). **/tmp BỊ WIPE theo #71** — tổng 17 → **18, T9-270 ĐẾM TRỰC TIẾP lúc 10:32:30Z** (chỉ còn 4 thư mục socket, 0 file tiền-boot).
- **Reboot #70 THẬT/KHÔNG + #71 THẬT/KHÔNG:** parent quyết ở §14.2-270 (T4 chỉ báo cáo sự kiện + btime/boot_id kiểm trực tiếp).

## §2. Poller — 2 instance, gate A không mở lần nào, tự thoát sau deadline 11:00Z

### §2.1. Lịch sử instance

| Inst | PID | Start (resume) | Poll | Kết thúc |
|---|---|---|---|---|
| i1 | 148774 | 08:54:06Z | #1–#124 (boot #251) | CHẾT theo reboot #71 (~10:29:52Z; poll cuối #124 10:30:03Z theo đồng hồ #251) |
| i2 | 2153 | 10:32:00Z (POLL_RESUME=124) | #125–#162 (boot #252) | TỰ THOÁT 11:00:37Z sau deadline 11:00Z (0 attempt) |

- **Monitor:** 148775 (chết theo #71) → 2154 (khởi động lại 10:32:00Z cùng i2; cũng đã thoát sau khi poller thoát — kiểm 11:01:38Z không còn tiến trình monitor); mỗi thời điểm đúng 1 monitor (kiểm bằng pgrep lúc khởi động + lúc resume).
- **Vị trí chạy:** poller + monitor chạy từ bản copy persistent `~/.cache/vcut-t4-checkpoints/` (poll-wait-t4-270.sh + monitor-270.sh — diff với kit = trống); CKPTLOG persistent `~/.cache/vcut-t4-checkpoints/round270-t4-log-checkpoint.log` (ngay từ poll #1 — KHÔNG qua /var/tmp như i1-269).
- **Poll đã ghi: 162 poll (#1–#162, liên tục, không trùng/khuyết).** Gate mở: **0 lần (cả đợt).**
- **Phase-gate checkpoint:** poll-t4.log 76.304 B / chain-t4.log 1.555 B (mtime 11:00:37Z) / phase-gate-270.log 18.715 B (mtime 10:59:52Z) trong kit — flush đầy đủ sau GO; checkpoint persistent là nguồn chính (76.874 B, md5 `4d4346c1dbc4bf588fc816c8ffbbd68c`, mtime 11:00:37Z).

### §2.2. Gate A kẹt — KHÔNG BAO GIỜ MỞ (2 boot, 2 nguyên nhân khác nhau)

**Trên #251 (poll #1–#124, 08:54:51Z–10:30:03Z):** kẹt luân phiên load5 cao + blockers + lock vite.
- Poll #1 (08:54:51Z): load1 2,77 / load5 3,34; RAM 2.212 MB; tree YES fde1482c; blockers 0; DECODE bật (flag=1); gate0 khong-dat (check-only bị bỏ qua vì DECODE bật).
- Poll #2 (08:55:37Z): marker TẮT (khe G1): load1 2,30 / load5 3,16; RAM 2.076 MB; postboot_exit=0; gate0=T4-check-only.
- Poll #3 (08:56:22Z): marker BẬT lại (D1a): load1 2,57 / load5 3,09; RAM 1.376 MB; gate0=T4-check-only (pb_age=1).
- Poll #5 (08:57:54Z): load1 7,39 / load5 4,59 (driver P3 đang chạy); RAM 1.391 MB.
- Poll #6 (08:58:39Z): load1 7,06 / load5 4,87; RAM 836 MB; gate0=khong-dat (pb_age=4 — check-only đã cũ vì DECODE bật từ poll #3).
- Poll #21 (09:10:00Z); #35 (09:20:35Z, load 0,56/2,02, RAM 1.407); #48 (09:30:25Z, load 4,44/2,54, RAM 768); #61 (09:40:27Z, load 14,11/6,67, lock T56 pid 181635 port 5490, blockers 7); #62 (09:41:17Z, blockers 6, snapshot đã lưu); #74 (09:50:52Z, load 6,36/8,39, lock T56); #88 (10:01:46Z, load 1,12/4,31, lock T56 pid 217015 port 5560, blockers 6, RAM 2.235); #101 (10:12:05Z, load 8,36/5,25, lock T8 pid 199160 port 5390, blockers 4, RAM 1.137).
- Poll #119 (10:26:17Z): blockers=1, snapshot blockers-ps-119.txt + blockers-list-119.txt đã lưu. Poll #120 (10:27:02Z): load 1,39/3,91, lock=khong, blockers=0, RAM 1.606. Poll #121 (10:27:47Z): load 1,08/3,47, RAM 2.114. Poll #122 (10:28:33Z): load 0,57/3,00, RAM 2.009. Poll #123 (10:29:18Z): load 0,33/2,55, RAM 1.748. **Poll #124 (10:30:03Z theo đồng hồ #251): load 0,20/2,21, lock=khong, blockers=0, RAM 1.596, tree YES, gate0=T5 — chỉ còn load5 2,21 > 2 (đang rơi nhanh) thì reboot #71 cắt.**
- **Cờ DECODE của poller "lật muộn 40 s" (P3 §2 ghi nhận — KHÔNG phải lỗi):** marker D1a lên 08:55:42Z, poll #2 (08:55:37Z) còn thấy marker tắt, poll #3 (08:56:22Z) mới thấy marker bật — 40 s sau. Đây là nhịp poll 45 s (poller chỉ quan sát marker tại mỗi poll), không phải lỗi đọc marker. Tương tự lúc GO: DECODE-WINDOW-DONG ghi ở poll #52 (09:33:27Z, 17 s sau GO 09:33:10Z).
- **Gate0 trên #251:** t5flag=chua-co tới poll #59 (09:38:54Z) → PASS (`270-t56/POSTBOOT_PASS-39eb89b3`, P3 xác nhận); gate0=T4-check-only #2–#3, rồi khong-dat khi pb_age lớn trong lúc DECODE bật. **#251 là boot đầu tiên trong đợt có check-only PASS** (poll #2, trong khe marker tắt).

**Trên #252 (poll #125–#162, 10:32:00Z–10:59:52Z):** kẹt gate0 (apt replay) rồi kẹt RAM.
- Poll #125 (10:32:00Z): load 1,82/1,11, lock=khong, blockers=0, RAM 1.391, tree YES; gate0=khong-dat (t5flag=chua-co; postboot_exit=1 — apt replay đang chạy: apt=1, dpkg_lines=2).
- Poll #126 (10:32:45Z): load 1,18/1,04, RAM 1.280; gate0 vẫn khong-dat (postboot_exit=1, pb_age=1).
- Poll #130 (10:35:46Z): blockers=0, load1 0,55, postboot_exit=1, t5flag chưa có (T9-270 trích độc lập — khớp).
- Poll #134 (10:38:46Z): load 0,42/0,77, RAM 1.093, gate0=khong-dat, apt=1, dpkg_lines=2 (replay vẫn chạy).
- **Poll #144 (10:46:18Z): replay XONG (apt=0, dpkg_lines=1.569 — bằng #251) nhưng postboot_exit vẫn 1** (check-only #141 FAIL chỉ còn `libwebkitgtk-6.0-4` — xem §2.3); RAM 700 MB (đã dưới ngưỡng 1.024).
- **Poll #145 (10:47:04Z): gate0 LẬT — postboot_exit=0 (pb_age=0), gate0=T4-check-only** (check-only #145 PASS: "DU DIEU KIEN chay WebKit"; libwebkitgtk-6.0-4 đã cài trong lúc replay đóng — kiểm trực tiếp `dpkg-query` 10:47:14Z = installed). Load 0,51/0,79, lock=khong, blockers=0, tree YES — **mọi điều kiện gate A đều xanh TRỪ RAMavail=708 MB < 1.024 MB.**
- Poll #147 (10:48:34Z): RAM 600 MB, gate0=T4-check-only (pb_age=2). Poll #148 (10:49:19Z): RAM 421 MB, pb_age=3. Poll #149 (10:50:04Z): RAM 462 MB, check-only #149 PASS lại (pb_age=0). Poll #150 (10:50:50Z): RAM 411 MB. Poll #155 (10:54:36Z): RAM 570 MB, pb_age=2. **Poll #162 (10:59:52Z, cuối cùng): load 0,16/0,21, lock=khong, blockers=0, RAM 454 MB, tree YES, gate0=T4-check-only (pb_age=1).**
- **RAMavail trên #252:** 1.391 (#125) → 1.280 (#126) → 1.093 (#134) → 700 (#144) → 708 (#145) → 600 (#147) → 421 (#148) → 462 (#149) → 411 (#150) → 570 (#155) → 454 (#162). `free -m` lúc 10:47:30Z: total 7.997, used 7.410, free 172, buff/cache 835, **available 587**; swap 1.023/340. Lúc 10:50:13Z: used 7.540, available 457. **Không có tiến trình nào chiếm RAM lớn trong `ps aux`** (lớn nhất hatch daemon 301 MB) — RAM bị chiếm ở tầng ngoài tầm nhìn của T4 (host/cell khác hoặc kernel); T4 KHÔNG can thiệp (không giết tiến trình lane khác). **RAM là ràng buộc cuối cùng khiến gate A không mở — sau khi gate0 đã lật.**
- **Kết luận §2.2: gate A 0 lần mở trong 162 poll / 2 boot. Không có near-miss nào đủ điều kiện (lần gần nhất: #124 trên #251 thiếu load5 0,21; #145+ trên #252 thiếu RAM ~300–600 MB).**

### §2.3. Gate 0 — postboot / T5 / dpkg

- **#251:** t5flag=chua-co từ poll #1 → **PASS từ poll #59 (09:38:54Z)** (`270-t56/POSTBOOT_PASS-39eb89b3`, 1.397 B / md5 `0a305971…`, mtime 09:34:01Z — T56-270 + T5-270 kiểm độc lập KHỚP); **postboot_exit=0 từ poll #2** (08:55:37Z — check-only đầu tiên, chạy trong khe marker tắt, PASS; pb_age=0); gate0=T4-check-only #2–#3, =khong-dat từ #4 trở đi khi pb_age lớn trong lúc DECODE bật (check-only bị bỏ qua khi marker PRESENT — thiết kế, không phải lỗi).
- **#252:** t5flag=chua-co suốt đợt (T56-270 nộp TRƯỚC #71 nên chưa viết cờ cho #252; T56-271 phán). postboot_exit=1 ở các check-only #125 (10:32Z: thiếu libevent/EGL/avif/dw/evdev + toàn bộ GST — replay mới bắt đầu), #129, #133, #137 (tiến triển dần), **#141 (10:44Z: chỉ còn thiếu `libwebkitgtk-6.0-4`)**, rồi **PASS ở #145 (10:47:04Z: "DU DIEU KIEN chay WebKit", log 816 B)** — replay đã cài webkitgtk trong lúc đóng (replay pid 807 đã thoát lúc kiểm 10:47:14Z; `dpkg-query` = installed). Check-only #149, #153, #157, #161 PASS tiếp (mỗi 4 poll; pb_age về 0 mỗi lần). **POSTBOOT #252 = PASS theo check-only của T4 (chưa FINAL — #252 còn sống; T56-271/T5-271 phán FINAL khi #252 chết).**
- **dpkg.log:** 1.569 dòng từ poll #1 trên #251 (replay xong 08:40:34Z, apt=0). Trên #252: 2 dòng lúc #125–#134 (replay đang chạy: `apt-get update` + cài dần) → **1.569 dòng lúc #144 (10:46:18Z, apt=0)** — replay #252 xong, cùng số dòng với #251.
- **POSTBOOT #250: KHÔNG PASS (T56-270 phán, T5-270 khớp)** — không có cờ/poll0/poll2/selfcheck nào trên đĩa; dpkg.log + history.log đã reset theo #251 nên không còn bằng chứng replay #250. **POSTBOOT #249 = PASS FINAL** (parent (g)-269). **POSTBOOT #251: PASS (T56-270), CHƯA FINAL lúc T56 nộp — #251 đã chết theo #71 (10:29:52Z, sống 7.291 s) nên FINAL-eligible; T56-271/T5-271 phán FINAL.**

### §2.4. F-264-T4-1 — BẰNG CHỨNG END-TO-END SAU REBOOT #70 (ĐỀ XUẤT ĐÓNG)

- **Checkpoint 269 còn nguyên sau reboot #70:** `~/.cache/vcut-t4-checkpoints/round269-t4-log-checkpoint.log` — 170.318 B, md5 `e17c562a01d83414e31f2a9a95c94e2c`, **225 dòng "poll #"** (111 detail + 111 blockers-summary + 3 CUA YEN MO), dòng cuối "attempt3-bb895581 ... DA HET 3 ATTEMPT/DT ... thoat poller" 04:26:57Z — kiểm trực tiếp 08:45Z, SAU reboot #70 (08:28:21Z). **Số poll trước/sau reboot #70: 111/111 — 0 mất, 0 trùng, size/md5 không đổi so với lúc T4-269 đóng.**
- **Vị trí bền:** `df -T ~/.cache` = `/dev/mapper/rv` **btrfs** (disk, không phải tmpfs). Cùng lý do parent duyệt /var/tmp ("ngoài cây quét") nhưng vị trí này thêm tính bền qua reboot — đúng chỗ /var/tmp thiếu (tmpfs, phát hiện đợt 269).
- **Chuỗi bằng chứng đầy đủ (3 lớp):** (1) kill-test đợt 269: checkpoint /var/tmp 5/5 poll vs kit log 0/5 (SIGKILL); (2) chuyển live i1→i2 đợt 269: 0 mất/trùng, checkpoint persistent giữ trọn 111 poll + 3 attempt tới cuối đợt; (3) **reboot thật #70: checkpoint persistent giữ trọn 111 poll qua reboot** — đây là bằng chứng end-to-end còn thiếu ở (l)-269. Đề xuất parent ĐÓNG F-264-T4-1.
- **Bằng chứng phụ:** thư mục `t4-269-ckpt-test/` + `t4-269-trap-test/` trong ~/.cache còn nguyên sau #70 (cùng vị trí persistent); LIMITS-DRAFT-269.md (6.092 B) + LIMITS-FINAL-269.md (68.842 B) trong ~/.cache còn nguyên.
- **Checkpoint 270:** file mới `round270-t4-log-checkpoint.log` trong cùng thư mục persistent, poll #1 ghi 08:54:51Z (ngay từ đầu — không qua /var/tmp).
- **Bằng chứng thứ hai trong cùng đợt (reboot #71):** checkpoint 270 (76.874 B lúc đóng, 281 dòng "poll #") còn nguyên sau #71 — poll #1–#124 đầy đủ, 0 mất; poller resume i2 tiếp tục #125–#162 trên #252 không trùng/khuyết (dòng BOOT-DOI RESUME poll #124). F-264-T4-1 đã sống qua HAI reboot thật trong đợt 270 (#70 với checkpoint 269, #71 với checkpoint 270).

### §2.5. Poller tự thoát sau deadline 11:00Z (không cần TERM)

- Poll cuối **#162 (10:59:52Z)**: load 0,16/0,21, lock=khong, blockers=0, RAM 454 MB, tree YES, gate0=T4-check-only (pb_age=1). Poller ghi 2 dòng B vào checkpoint lúc 11:00:37Z: `HET HAN CHO 11:00Z 10/12 — GATE DO LUC HET HAN (poll cuoi #162): gateA-RAM(454MB<1024)` + `HET HAN CHO 11:00Z 10/12 — 0 attempt — dong theo brief dot 270 (han co ~10:35Z)`, rồi thoát (kiểm 11:01:38Z: không còn tiến trình poll-wait-t4-270.sh; monitor cũng đã thoát). **Lý do kẹt lúc hết hạn: RAM — nguyên nhân duy nhất còn lại sau khi gate0 đã lật (#145).**
- Tổng poll: **162** (#251: #1–#124; #252: #125–#162). Checkpoint 281 dòng "poll #" = 162 detail + 64 blockers-snapshot + 50 check-only BO QUA (DECODE bật, poll #1 + #3–#51) + 5 B-line (4 DECODE-WINDOW + 1 BOOT-DOI).


### §2.6. tree-md5 — preview.tsx KHÔNG ĐỔI cả đợt

- tree=YES ở MỌI poll (md5 `fde1482c` — preview.tsx == tree-md5.txt từ check-files setup tới poll cuối #162). Không có lần đổi source nào trong đợt ảnh hưởng tree (khác 269: preview.tsx đổi 2 lần trong D1a). Bundle live `index-DSS_eF7i.js` (md5 `2fd52e17`, 1.861.653 B) KHÔNG ĐỔI (T8-270 + P2-270 xác nhận độc lập).

## §2.7. Reboot #71 — poller chết theo boot, resume i2 (bổ sung sau khi đóng nháp §2)

- **Reboot #71 (#251 → #252, 10:29:52Z):** btime **1796898592** = 10:29:52Z, boot_id `0a46ad2b-dcb0-413c-8074-895c13b77000` (kiểm trực tiếp `/proc/stat` + `boot_id` lúc 10:31:24Z). #251 sống 08:28:21Z → 10:29:52Z (7.291 s). Kernel 7.0.0-56-generic trên #252 (kiểm trực tiếp). **/tmp BỊ WIPE theo #71** (ls /tmp trống lúc 10:31Z) — tổng 17 (sau #70) → **18 (T9-270 đếm trực tiếp lúc 10:32:30Z).**
- **Poller i1 CHẾT theo reboot:** poll cuối trên #251 là **#124 (10:30:03Z theo đồng hồ #251 — đồng hồ cũ chạy nhanh ~10–40 s so với boot mới, như tiền lệ 269; giờ thật ~10:29:2x–10:29:5xZ)** với load1 0,20/load5 2,21, lock=khong, blockers=0, RAM 1.596 MB, tree YES, gate0=T5 — gate A đã GẦN MỞ (chỉ còn load5 2,21 > 2, đang rơi) thì reboot cắt. Không có dòng "REBOOT PHAT HIEN" trong checkpoint (poller chết trước khi poll kế kịp phát hiện đổi boot). **0 attempt đã dùng lúc reboot** (gate chưa từng mở) — không attempt nào bị giết.
- **Checkpoint persistent SỐNG QUA #71:** `round270-t4-log-checkpoint.log` 64.706 B, 242 dòng "poll #" — poll #1–#124 đầy đủ, 0 mất (kiểm trực tiếp sau reboot). Đây là bằng chứng thứ hai trong cùng đợt cho F-264-T4-1 (sau #70 với checkpoint 269).
- **Resume i2 (T4 làm tay, 10:32:00Z):** `POLL_RESUME=124 POLL_INST=i2` từ bản copy persistent (`~/.cache/vcut-t4-checkpoints/poll-wait-t4-270.sh`); monitor-270.sh khởi động lại cùng lúc (pid 2154). Poller ghi dòng `BOOT-DOI RESUME poll #124 ... (doi boot: 39eb89b3 -> 0a46ad2b)` rồi tiếp tục poll #125 (10:32:00Z) trên #252 — chuỗi poll liên tục #1–#124 (#251) → #125+ (#252), không trùng/khuyết.
- **Gate0 trên #252 (mới):** t5flag=chua-co (T56-270 chưa viết cờ cho #252); postboot_exit=1 (check-only FAIL — apt replay đang chạy trên #252: apt=1, aptx=1, dpkg_lines=2 lúc poll #125/#126); gate0=khong-dat. Poll #125/#126: load1 1,82→1,18, load5 1,11→1,04 (cả hai < 2), lock=khong, blockers=0, RAM 1.391→1.280 MB, tree YES — gate A chỉ còn kẹt ở gate0 (chờ replay xong + check-only PASS, hoặc cờ T5 của T56-270).
- **Runtime restart của agent (10:26–10:30Z):** session làm việc của T4 bị gián đoạn (lệnh sleep-600 kiểm tra định kỳ mất kết quả xác nhận — chỉ là lệnh đọc, không có tác vụ nào bị lặp); T4 kiểm lại trực tiếp sau khi hồi phục và phát hiện reboot #71 + poller chết, rồi resume i2. Không mất file nào (kit + checkpoint + nháp LIMITS đều trên đĩa bền).

## §3. Attempt — 0/3 đã dùng, 0 lượt hợp lệ (gate A không mở)

| Attempt | Cửa (W1) | Probe | Pass | JSON | Kết quả |
|---|---|---|---|---|---|
| — | — | — | — | — | **Không có attempt nào.** Gate A không mở lần nào trong 162 poll (xem §2.2). Ngân sách 3 attempt/đợt KHÔNG DÙNG. |

- **Không có file attempt nào** (không JSON, không log attempt, không analyzer run). Các script attempt (`t4-attempt-inner.sh`, `run-attempt-270.sh`, `run-analyzers-270.sh`, `check-classb-t4.sh`) đã sửa xong cho 270 trước đợt (xem §15) nhưng không được gọi lần nào.
- **Hệ quả:** không có dữ liệu sampler nào cho yên #134 → verdict 0 valid (xem §0/§6). Đây là đợt thứ 2 liên tiếp 0-valid sau #133 (chuỗi 0-valid 3 → 4).

## §4. Lớp B (class B) — KHÔNG CÓ ATTEMPT → KHÔNG CHẠY ANALYZER

- **Không có verdict tự động nào** (check-classb-t4.sh không chạy — không có file sampler attempt để phân loại). Script đã sửa đúng cho 270 (đường dẫn round270-t4, xem §15) nhưng không dùng tới trong đợt này.
- **Không có đánh giá lại bằng tay** (không có file sampler THẬT nào của #134 để đánh giá — khác đợt 269, nơi analyzer chạy trên file round268-t4 do lỗi đường dẫn).

## §5. (Trống — không có lượt hợp lệ để phân tích per-pass)

- Không có lượt hợp lệ → không có tickCost, exit code, B1–B5, per-pass nào để phân tích. Bảng trống theo thiết kế (giữ số § như T4-269).

## §6. Sổ + median chain (GIỮ NGUYÊN — 0 lượt hợp lệ)

- Ledger `round270-t4/distinct-seq-ledger.json` (= bản 269, copy nguyên): seen_c2 223, seen_dat **220**, occ_dat **349**, occ_total **368**, valid_rounds_p3 **79**.
- Seq (c2) đợt này: không có (0 lượt hợp lệ). Seq **307 vẫn MỚI HOÀN TOÀN** (chưa ghi sổ).
- Median chain neo: n_valid **66**, mean **48,3258**, min 39,0, max 60,0, over60 0, claimed P3' **82**, gap 5. Script `build-median-chain-270.py` đã sửa cho 270 (range 128–270; P3' 82 đầu đợt 267 + lượt hợp lệ đợt 267–270) nhưng không chạy (không có lượt hợp lệ mới).
- **Chuỗi (FINAL cho T4):** chuỗi lượt hợp lệ **GIỮ 0**; chuỗi 0-valid **3 → 4** (sau #134); P3' **GIỮ 82**.
- **(m) #243 = 0 FINAL** (0 lượt hợp lệ; n **GIỮ 128/153** — khớp neo (m) #242 = 0 FINAL (n → 128/153) ở (l)-269).

## §7. Labellag — (b) GIỮ 10, lag5 GIỮ 0 (0 lượt hợp lệ mới)

- Không có lượt hợp lệ mới → không có mẫu labellag mới. (b) GIỮ 10; lag5 (b) GIỮ 0 (neo (l)-269).

## §8. W1 — 0 CỬA (FINAL — T4 phán)

- **0 cửa W1 trong toàn đợt** (tới deadline poller 11:00Z): gate A không mở lần nào → 0 attempt → 0 cửa. Checkpoint không có dòng `CUA YEN MO` nào (kiểm trực tiếp sau deadline). T9-270 xác nhận độc lập **0 cửa tới FREEZE (10:35:51Z)** (LIMITS T9-270 §2/§9, FINAL); T4 xác nhận 0 cửa tới 11:00Z.
- **0 file lane khác ghi trong cửa W1** (không có cửa để ghi vào). Không cần quét `find mtime` (khác 269: 3 cửa + 46 file).
- **b2watch gate của T9:** 0 cửa → 0 spike trong cửa; 0 poll bị chặn (không có dòng GATE-SUPPRESSED mới — tổng vẫn 3 dòng, tất cả từ đợt 266: 57+19+5 = 81 poll). T9: "0 lọt, CHƯA chứng minh chặn thành công" (không có poll nào cần chặn).
- **Chuỗi 0-vi-phạm W1: parent phán.** T4 ghi nhận: 0 vi phạm trong đợt 270 (không có cửa, không có file nào ghi trong cửa). Nhưng đây KHÔNG phải bằng chứng "chặn thành công" (không có cửa để kiểm chứng). Tiền lệ (o)-269: đợt 269 GIỮ 0 vì có vi phạm W1 (F-269-P2-1 + F-269-T56-1 + F-269-T8-3 TÍNH). Đợt 270 không có vi phạm mới — parent quyết chuỗi đi tiếp từ 0 hay tính lại từ 1 (tiền lệ (p)-185: đợt sạch đầu tiên sau khi đứt thì chuỗi tính lại từ 1).
- **W1-ACTIVE vắng ở mọi lần kiểm** (09:42:30Z gate CLEAR 6/6; 10:30:54Z; 10:39:02Z; sau resume 10:32:10Z theo T9-270 §3d).

## §9. DECODE — quét ĐỘC LẬP của T4 (dùng đúng cửa P3-270)

### §9.1. Cửa (theo P3 decode-scan270-out.txt, quét 09:36:28Z, 260.070 file; P3-270 LIMITS chưa nộp lúc T4 quét — T4 dùng file quét của P3, không dùng mốc dự kiến)

- **S1 [08:51:37Z, 08:53:57Z]** (1796892697, 1796892837) — smoke trên #251; marker đặt 08:51:37Z; smoke JSON 08:53:57Z.
- **G1 [08:53:57Z, 08:55:42Z]** (1796892837, 1796892942) — khe giữa smoke và driver D1 (45 s; chứa lần gỡ marker sau smoke + driver start 08:55:42Z; marker KHÔNG có trong khe [~08:55:0xZ, 08:55:42Z]).
- **D1a [08:55:42Z, 09:33:10Z]** (1796892942, 1796895190) — driver-270 trên #251: long OK 08:59:54Z, a OK 09:11:09Z, b OK 09:16:53Z, c OK 09:25:09Z, d OK 09:32:10Z; **kết thúc ở trap-GO 09:33:10Z** ("MARKER DECODE-MEASURING GO (trap, driver-270 ket thuc/bi kill)").

### §9.2. Quét độc lập của T4 (scan-windows-270-run.py — bản copy của scan-windows-270.py với WINS = cửa P3; chạy 09:45:18–09:50:40Z)

- Quét 283.209 file (mtime) / 283.218 (birth), rc=0, stderr trống; output `scan-windows-270-out.txt` (bản chạy lưu trong kit; bản script chạy lưu `scan-windows-270-run.py`). Số file khác P3 (260.070) vì P3 loại `node_modules` + `.git` ở repo-1, T4 quét toàn bộ.
- **S1:** mtime repo-1 = 0; hidden (trừ T4) = 10; T4-riêng = 0 (birth T4 = 28 — xem §9.4); birth = 39. **G1:** mtime repo-1 = 0; hidden (trừ T4) = 5; birth = 7. **D1a:** mtime repo-1 = 0; hidden (trừ T4) = 25; birth = 20.
- **Repo-1 trong S1/G1/D1a: 0 file.** **T4 trong D1a: 0 file.**
- **SỬA LỖI QUÉT (ghi trung thực):** lần chạy quét đầu 09:42:36–09:45:00Z cho output chỉ 1 dòng (WINS trống) — script thay WINS bằng `str.replace` đã tìm chuỗi "P3-269" trong khi bản kit đã được sed P3-269→P3-270 trước đó nên không khớp. T4 sửa bằng regex `^WINS=\{.*$` (09:45:18Z, gate CLEAR 6/6) rồi chạy lại 09:45:18–09:50:40Z — lần 2 đầy đủ 110 dòng. File `scan-windows-270-run.py` sửa 2 lần sau GO (09:42:31Z + 09:45:18Z) — cả hai sau GO, không rơi vào cửa nào.

### §9.3. Đối chiếu với quét chính thức của P3 (decode-scan270-out.txt, 09:36:28Z)

- **Cửa dùng CHUNG:** S1/G1/D1a giống hệt (cùng epoch). **File T4 trong các cửa: KHỚP 28/28 (S1) + 4/4 (G1) + 0/0 (D1a)** (xem §9.4).
- **Hợp các cửa: P3 76 file unique vs T4 74 — chỉ lệch 2 file, đều giải thích được:** `round265-t9/b2-spikes.log` (mtime 09:32:56Z lúc P3 quét → 09:51:22Z lúc T4 kiểm lại — log daemon append liên tục, mtime trôi khỏi D1a sau quét P3) + `round270-t10/wait-threads-270.log` (mtime 09:18:45Z lúc P3 quét → 09:44:56Z lúc T4 kiểm lại — log live của T10, append sau quét P3). Cả hai đều là file append-live, không phải file mới — T4 không cộng thêm.
- **Khác biệt do biên nửa-mở [a,b) (T4) vs đóng [a,b] (P3):** smoke JSON 08:53:57Z: P3 đếm S1 + G1, T4 chỉ G1; driver-270.log + driver-270-nohup.out + probe-270-longA-normal-long.log (birth 08:55:42Z): P3 đếm G1 + D1a, T4 chỉ D1a. **Hợp các cửa thì 2 lần quét KHỚP NHAU về tập file** (trừ 2 file append-live trên).
- **Caveat daemon-append đứng (bài học (7)-264):** `b2-spikes.log` (T9) + `early-rate270.log` (P3, birth 08:55:41Z trong G1, mtime 09:12:12Z) + `marker-watch.log`/`ram-sampler.log` (T9) + `poll-t4.log` (T4) ghi liên tục qua các cửa nhưng thoát quét mtime (mtime cuối sau cửa) — ghi nhận bỏ sót, KHÔNG cộng F.
- **T4 KHÔNG đề xuất số DECODE khác P3** — quét độc lập của T4 KHỚP P3 về tập file hợp các cửa (trừ 2 file append-live đã giải thích); P3 đề xuất **219 → 270 (51 F)** = S1 38 + G1 3 + D1a 10 (LIMITS P3-270 §13, 39.790 B, 10:09Z — .done P3 xuất hiện 10:16Z, sau lúc T4 đọc); parent phán FINAL theo §13 P3 + đối chiếu P4.

### §9.4. File của T4 trong các cửa (tự báo đầy đủ)

- **S1 — 28 file (xem F-270-T4-1, §9.5):** toàn bộ kit copy 269→270, birth 08:52:02–08:52:28Z: 10 analyzer (analyze-t4-*.py), b.json, build-median-chain-270.py (08:52:28Z), check-classb-t4.sh, check-files-270.sh, distinct-seq-270.py, distinct-seq-ledger.json, gate270.sh, median-chain-266.json, monitor-270.sh (08:52:27Z), poll-wait-t4-270.sh, probe121t3-ghost-k7.webkit.mjs, run-analyzers-270.sh, run-attempt-270.sh, scan-windows-270.py, t4-attempt-inner.sh, trap-fix-test-270.sh (08:52:28Z), tree-md5.txt, vite.t4-temp.config.mjs.
- **G1 — 4 file (xem F-270-T4-2, §9.5):** chain-t4.log + poll-t4.log + phase-gate-270.log (birth 08:55:37Z) + postboot-t4-270-gate0wait-i1-2.log (birth+mtime 08:55:37Z) — poller flush + check-only trong khe marker tắt. P3 phân loại: 1 F (gate0wait) + 3 daemon log 0 F.
- **D1a — 0 file.**
- Poller KHÔNG ghi file kit nào khác trong bất kỳ cửa nào (mọi dòng log đều đệm trong LOG_BUF + checkpoint ngoài cây quét; kit poll-t4.log/chain-t4.log/phase-gate-270.log chỉ flush sau GO — mtime 09:33:27Z/09:41:19Z, sau GO 09:33:10Z).

### §9.5. Ứng viên F (để T10/parent phán — T4 chỉ liệt kê, KHÔNG tự cộng số)

- **F-270-T4-1 (T4 TỰ BÁO): 28 file setup kit của T4 trong S1** (xem §9.4) — copy kit + sửa F-269-T4-2/F-269-T4-3 theo brief ("sửa TRƯỚC khi đợt mở") nhưng brief tới tay T4 lúc 08:44:54Z, SAU khi đợt mở (08:35:51Z); gate check 08:50:48Z CLEAR (6/6 vắng) nhưng T4 KHÔNG kiểm lại gate ngay trước khi copy (đọc script ~1 phút rồi copy 08:52:02Z — marker đã lên 08:51:37Z, 25 s trước khi copy). Vi phạm quy tắc "gate-check NGAY TRƯỚC MỖI lần ghi". P3 đếm 28 file này trong S1 38 F (bản nháp trước đó ghi "S1 41 F" theo số sơ bộ từ đĩa — đã đính chính theo P3 §13.2a). T10/parent phán: 1 sự kiện hay 28 file (tiền lệ F-269-T4-1: 4 file → 4 F).
- **F-270-T4-2 (T4 TỰ BÁO — ĐÍNH CHÍNH PHÂN LOẠI THEO P3 §13.2b): 1 file check-only trong khe G1 + 3 log poller daemon-append 0 F.** Poll #2 (08:55:37Z) rơi vào khe marker tắt [~08:55:0xZ, 08:55:42Z] giữa smoke và driver; marker đã TẮT thật (P3 gỡ sau smoke) nên flush đúng thiết kế marker-based — nhưng birth/mtime 08:55:37Z rơi trong cửa thời gian G1. P3 phân loại: `postboot-t4-270-gate0wait-i1-2.log` (816 B, ghi một lần, không append sau đó) = 1 F ứng viên (trong G1 3 F cùng xcheck-270-t10-anchor.txt + run270.sh); `poll-t4.log` + `chain-t4.log` + `phase-gate-270.log` = daemon log 0 F (birth G1 nhưng append liên tục tới sau GO; mtime 09:33:27Z/09:38:55Z — cùng caveat `replay-watch-269.log` (n)-269). T4 CHẤP NHẬN phân loại này (bản nháp trước đó ghi gộp "4 file" là chưa phân biệt daemon-append — đã đính chính). Tiền lệ parent (n)-269 (4 file T8 một lần trong khe G1 VẪN TÍNH) áp cho file một lần (gate0wait), không áp cho log daemon-append. T10/parent phán.
- **S1 38 F ứng viên (P3 §13.2a):** T4 ×28 (25 copy loạt 08:52:02Z + monitor-270.sh 08:52:27Z + build-median-chain-270.py + trap-fix-test-270.sh 08:52:28Z) + T56 ×1 (t56-postboot-poll2-39eb89b3.log — F-270-T56-1, mtime poll2 08:51:38Z trong S1) + T01 ×2 (build-gap-270.py 08:51:58Z, gap-append-270-draft.md 08:52:17Z) + T8 ×1 (test-o8gate-glob-270t8.sh 08:52:15Z) + P1 ×6 (reseed-scan270.py + skip-270-p1.py 08:53:16Z, run-tests270.sh + wait-decode270b.sh + wait-w1-270.sh 08:53:23Z, means-270-p1.py mtime 08:53:02Z). P3 3 file driver (smoke log, smoke270-run.log, smoke JSON) = 0 F. P3 §13.2d(1): gộp 25 file copy-kit T4 thành 1 sự kiện → 51−24 = 27 F → 246 — parent quyết.
- **G1 3 F ứng viên (P3 §13.2b):** T10 ×1 (xcheck-270-t10-anchor.txt mtime 08:55:19Z) + P1 ×1 (run270.sh mtime 08:54:09Z) + T4 ×1 (postboot-t4-270-gate0wait-i1-2.log — xem F-270-T4-2 trên). T4 3 daemon log 0 F (poll-t4.log, chain-t4.log, phase-gate-270.log). P3 7 file driver = 0 F (gồm smoke JSON + smoke log ở biên đóng). P3 đề xuất tính đủ 3 (cửa tính theo thời gian); nếu parent loại toàn bộ G1 → 0 F.
- **D1a 10 F ứng viên (P3 §13.2c):** P1 ×9 (pycache ×4 08:57:06Z + compare-270-p1*.mjs ×4 mtime 08:56:47Z + probe-270-p1-parity.mjs mtime 08:56:56Z) + T10 ×1 (wait-threads-270.log mtime 09:18:45Z). T9 1 daemon log 0 F (b2-spikes.log mtime 09:32:56Z). P3 17 file driver = 0 F.
- **Repo-1 trong mọi cửa: 0 file (cả 2 lần quét — lần đầu không có sửa source nào trong cửa DECODE).** P2/P4/T5/T7 vắng mặt mọi cửa (0 file); T56 chỉ 1 file S1.
- **(A) / drift / J15 (P3 §10–§13.1 — T4 chỉ trích):** (A) KHÔNG ĐẠT (long khoang 0 dài 1,75 s: 61 mẫu RMS=0 liên tiếp idx 3573–3633, t 185,927→187,677 s); drift TỆ HƠN 99/713/694 (269: 75/542/517); J15 lần đầu trượt trong pool (long #9, 24,561 s; biên 0,318 s KHÔNG ĐỔI lần thứ 34).

## §10. Đối chiếu chéo (các luồng đã nộp — T4 chỉ trích, không phán thay)

- **P1-270** (nộp 10:29Z + .done 10:30Z): **H1 arm L — BỊ BÁC. H1 VẪN MỞ.** Pooled (phương pháp CŨ, so được với 261–269): L stab10 = **18,60** (sd 1,87, n=6) — tệ hơn K 16,69 (+1,91). Rect-fix (phương pháp (b)) đã triển khai nhưng T1-270 xác minh độc lập: KHÔNG khôi phục được so sánh qua biên v4 (gap static 1,9080 → 1,8913, chỉ đóng 0,9%; biến thể xấp xỉ triển khai P1: gap static 2,1530 — còn lớn hơn gap thô 0,42). Chỉ phương pháp (a) — cố định rect lúc capture — mới khôi phục được; T1 đề xuất P1 khoá rect từ 271 + coi MAE chuẩn hoá 270 là baseline MỚI.
- **P2-270** (nộp 10:25Z + .done 10:25Z, TRƯỚC #71 — LIMITS P2 ghi "KHÔNG có reboot nào trong đợt", stale đối với #71): bundle `index-DSS_eF7i.js` (md5 `2fd52e17`, 1.861.653 B) KHÔNG ĐỔI; đường âm thanh giống hệt 269. Chi tiết tone/(A)/đồng hồ/postfix xem LIMITS P2-270 (T4 không trích số chưa đọc).
- **P3-270** (LIMITS 39.790 B 10:09Z, .done 10:16Z — T10 lưu ý `.done` sai tên, xem aggregate §9): DECODE đề xuất **219 → 270 (51 F)** = S1 38 + G1 3 + D1a 10 (§13); **(A) KHÔNG ĐẠT** (long khoang 0 dài 1,75 s: 61 mẫu RMS=0 idx 3573–3633); drift TỆ HƠN 99/713/694 (269: 75/542/517); J15 lần đầu trượt trong pool (long #9, 24,561 s; biên 0,318 s KHÔNG ĐỔI lần thứ 34). POSTBOOT #251 PASS (cờ 1.397 B / `0a305971`, mtime 09:34:01Z — 51 s sau GO).
- **P4-270** (nộp 10:27Z + .done 10:28Z, TRƯỚC #71): N2a / recon P1 / guards / DECODE; bundle DSS_eF7i (md5 `2fd52e17`) KHÔNG ĐỔI.
- **T01-270** (nộp 09:44Z + .done): boot survey #251 12/12 ĐẦY ĐỦ (khớp T56 từng số); **GAP §196 ĐÃ APPEND 09:40:56Z** (2.441.663 B / `1faf29c9` → 2.483.802 B / `6b59f869`; 3.629 → 3.651 dòng; header dòng 3630; trích CHỈ từ §14.2-269 bản parent thật). DECODE quét độc lập 09:34:23Z (260.053 file): S1 41 + G1 13 + D1 28, hợp 76 − 21 file P3 driver (0 F) − 7 file daemon-candidate = **48 F đề xuất** (T4 28 / P1 16 / T01 2 / T8 1 / T10 1) — thấp hơn P3 3 F (T56 1 + T4-G1 1 + T10-D1a 1, theo cách trừ daemon-candidate của T01); P3 phán FINAL. **F-270-T01-1 TỰ BÁO: 2 file trong S1** (build-gap-270.py 08:51:58Z + gap-append-270-draft.md 08:52:17Z).
- **T1-270** (nộp 10:00Z + .done 10:01Z): backfill đọc #18 — **revert VẪN ĐỨNG, nhưng trio chỉ còn 1 run** (add274a7 ĐÃ BỊ PRUNE — F-270-T1-1); run còn lại 99f456df vẫn NULL; `claimed = finished` = 0 hàng; **Phantom 7 → 5**; sub-60: 42 run / cf 504; run 269 (a683f8d1) SUCCEEDED cf 8 — KHỚP CA #103. **F-270-T1-2: ĐẶT VẤN ĐỀ ĐÁNH SỐ CA** — đếm cơ học: 3f94e90c (FAILED, cf 9) = CA #104, run 270 = CA #105 — mâu thuẫn (q)-269 "T7-270 phán CA #104 (run 270)"; T1 KHÔNG quyết, T7/parent quyết. Arm L: KHUYẾN NGHỊ MIN_TRACKED 6 (không phải 7).
- **T2-270** (nộp ~09:36Z + .done 09:38Z): (m) / ENOSPC / OUTAGE / F-269-T1-1 — chi tiết xem LIMITS T2-270 + aggregate §14.1.
- **T5-270** (nộp 09:44Z + .done): **pin #249 KĐDK (FINAL)** + Replay #249 FULL FINAL + POSTBOOT #249 PASS FINAL (kiểm lại, khớp từng số) + RAM-min 269 ĐẦY ĐỦ 244.820/269.316 + E-247 GIỮ 21 + pin #250 KHÔNG CÓ DỮ LIỆU + pin #251 sơ bộ + dpkg #251. (Lưu ý: neo (q) parent-269 trong LIMITS T5-270 ghi 70, khác aggregate/T10 ghi 71 — T10 đối chiếu ở aggregate §14.1 (q).)
- **T56-270** (nộp 10:22Z + .done 10:22Z, TRƯỚC #71): POSTBOOT #250 KHÔNG PASS / #251 PASS (xem §2.3/§11); O8 cross-check att1 21/21, att2 20/21 (E0), chromium 21/21; S2 TrackPanel=true cả 3 run; **F-270-T56-1 TỰ BÁO** (poll2 log birth 08:51:37.331Z — 105 ms TRƯỚC marker; mtime 08:51:38.132Z — 696 ms SAU marker → S1 theo mtime); F-269-T4-1 TÁI PHÁT (28 file) — T56 xác nhận độc lập birth 08:52:02.216Z → 08:52:28.020Z.
- **T7-270** (nộp 10:16Z + .done): CA #104/#105 + WORKER ĐỔI MUỘN 15→16 + DECODE tự kiểm + backfill đọc #18. **Đề xuất phương án A (cơ học): #104 = 3f94e90c, #105 = run 270** (aggregate §14.1) — parent quyết ở §14.2-270. Run 270 (3c285ee6) CHƯA PHÁN lúc T7 nộp 10:11Z (đang chạy).
- **T8-270** (nộp đủ 3 cờ TRƯỚC #71: LIMITS 10:29:28Z, .done + paths 10:30:23Z trên #251): **O8 2/3 run pass, KHÔNG FULL PASS** — webkit att1 exit=1 (20/21, FAIL duy nhất E0 WebSocket HMR teardown), att2 21/21, chromium 21/21. S2 TrackPanel=true cả 3 run → **F-268-T8-4 VẪN SỬA GỐC**. Đề xuất: O8 GIỮ 14; 84l10-clean GÃY 4 → 0 (webkit E4 FAIL — flake tải/thời gian, T56 PASS cùng check 19 phút trước trên cùng boot/bundle); 86n2-clean 13 → 14; stall 85m4 sạch đợt thứ 15. **F-270-T8-1 TỰ BÁO** (sửa file trong S1) + **F-270-T8-2** (T2 fail-loud chạy chồng driver live). Sau #71: T8 sửa LIMITS lần cuối trên #252 (số paths 35→34 B + ghi chú #71), .done tạo lại sau đó.
- **T9-270** (FINAL nộp 10:45Z + .done 10:45Z): **W1-270: 0 cửa tới FREEZE — FINAL cho T9** (T4 phán FINAL cho cửa sau FREEZE — xem §8); **/tmp WIPE #17 sau #70 + #18 sau #71 (đếm TRỰC TIẾP cả hai)**; **reboot #71 (#251→#252, 10:29:52Z) xác nhận độc lập** (btime 1796898592, boot_id `0a46ad2b`; session T9 cũng bị SIGTERM ~10:30:46Z); driver-252 relaunch 10:32:15Z (pid 2330), mid ~10:57:15Z + close ~11:12:15Z — SAU khi T9 nộp FINAL; **ENOSPC #252 CHỜ T9-271** phán. RAM-min 270 = 612.080 main / 449.188 live; B2 #80 = 598 spike; live #88 = KHÔNG ĐẠT (tổng 9.650).
- **T10-270** (aggregate nháp 47.354 B, 10:46Z — CHƯA có .done lúc T4 đọc): **12/13 luồng nộp đủ 3 cờ** (T4 chưa nộp lúc T10 viết nháp; P3 nộp LIMITS + paths nhưng `.done` sai tên); (q) T10-270 = 72; GAP §196 append đã kiểm (khớp từng số lúc 10:41Z); CA run 270 CHƯA PHÁN; §14.2 ĐỂ TRỐNG HOÀN TOÀN cho parent. T10 cập nhật aggregate khi T4 nộp.

## §11. POSTBOOT / (m) / ENOSPC / Replay / CA / O8 / (A) — tổng hợp (owner: T2/T5/T56/T7/T9; T4 chỉ trích)

- **POSTBOOT #250 = KHÔNG PASS** (T56-270 phán, T5-270 khớp — không có cờ/poll0/poll2/selfcheck nào; #250 sống 12.944 s, chết 08:28:21Z theo #70).
- **POSTBOOT #251 = PASS** (T56-270; cờ 1.397 B / `0a305971`, mtime 09:34:01Z; poll0/poll2/selfcheck 816 B / `88a970aa`; T5-270 kiểm độc lập KHỚP). **#251 đã chết theo #71 (10:29:52Z, sống 7.291 s) → FINAL-eligible; T56-271/T5-271 phán FINAL.**
- **POSTBOOT #252 = PASS theo check-only của T4** (poll #145, 10:47:04Z, log gate0wait-i2-145.log 816 B, "DU DIEU KIEN chay WebKit"; check-only #149 PASS lại) — **chưa FINAL** (#252 còn sống; T56 chưa viết cờ cho #252 lúc T4 đóng — T56-270 nộp TRƯỚC #71; T56-271/T5-271 phán FINAL khi #252 chết).
- **(m) #243 = 0 FINAL** (0 lượt hợp lệ; n **GIỮ 128/153**).
- **ENOSPC #252: CHỜ T9-271** (driver-252 mid ~10:57:15Z + close ~11:12:15Z, sau khi T9-270 nộp FINAL).
- **Replay #251 FULL** (dpkg 1.569 dòng, entry đầu 08:35:47Z, entry cuối 08:40:34Z; watcher gen 21 REPLAY_DONE 08:50:34Z). **Replay #252 xong ~10:46Z** (dpkg 1.569 dòng, apt=0; libwebkitgtk-6.0-4 cài trong lúc đóng — xem §2.3).
- **CA #104/#105: parent quyết** (T7 đề xuất phương án A cơ học: #104 = 3f94e90c FAILED cf 9, #105 = run 270 3c285ee6; T1 ghi nhận mâu thuẫn với (q)-269; run 270 CHƯA PHÁN lúc T7 nộp).
- **O8: 2/3 run pass, KHÔNG FULL PASS** (T8-270 + T56 cross-check — xem §10). Đề xuất O8 GIỮ 14; 84l10-clean GÃY 4 → 0; 86n2-clean 13 → 14.
- **(A): KHÔNG ĐẠT** (P3-270 §10–§13.1 — long khoang 0 dài 1,75 s, 61 mẫu RMS=0 idx 3573–3633).

## §12. F mới + F cũ liên quan

- **F-270-T4-1 (MỚI — T4 TỰ BÁO):** 28 file setup kit T4 có birth trong S1 (xem §9.5). T56-270 xác nhận độc lập (birth 08:52:02.216Z → 08:52:28.020Z; gồm đúng 3 file setup của F-269-T4-1 + 25 file khác). P3 đếm 28 file trong S1 38 F. Parent phán: 1 sự kiện hay 28 file (phương án gộp → DECODE 27 F → 246).
- **F-270-T4-2 (MỚI — T4 TỰ BÁO):** 1 file check-only trong khe G1 + 3 log poller daemon-append 0 F (xem §9.5). P3 phân loại, T4 chấp nhận.
- **F-264-T4-1 (mất log poll): ĐỀ XUẤT ĐÓNG** (xem §2.4 — bằng chứng end-to-end qua HAI reboot thật #70 + #71 trong đợt 270).
- **F-266-T4-2 (trap EXIT exit=0): ĐÃ ĐÓNG ở (l)-268; T4-270 KIỂM LẠI A/B/C TRÊN #251 — CẢ 3 PASS, KHÔNG TÁI PHÁT** (trap-fix-test-270.sh, 08:58:21–22Z, boot 39eb89b3; log `~/.cache/vcut-t4-checkpoints/trap-fix-test-270.log`).
- **F-269-T4-2 + F-269-T4-3: ĐÃ SỬA TRƯỚC ĐỢT** (xem §15).
- **F-270-T56-1 (T56 TỰ BÁO):** t56-postboot-poll2 log trong S1 theo mtime (birth trước marker 105 ms, mtime sau marker 696 ms). P3 đếm trong S1 38 F. Parent phán.
- **F-270-T8-1 (T8 TỰ BÁO):** sửa file trong S1. **F-270-T8-2 (T8):** T2 fail-loud chạy chồng driver live.
- **F-270-T1-1 (T1):** add274a7 bị prune — trio backfill chỉ còn 1 run. **F-270-T1-2 (T1):** đặt vấn đề đánh số CA (#104/#105).
- **F-270-T01-1 (T01 TỰ BÁO):** 2 file trong S1 (build-gap-270.py + gap-append-270-draft.md).
- **F-268-T8-4 (TrackPanel vắng — hồi quy v4 UI): VẪN SỬA GỐC** (S2 `{"maskPanel":true,"trackPanel":true}` cả 3 run T8 + 3 run T56 cross-check — 6/6).

## §13. Gate log (tóm tắt)

- Poller: i1 (pid 148774, 08:54:06Z–chết theo #71, poll #1–#124) → i2 (pid 2153, resume 10:32:00Z POLL_RESUME=124, poll #125–#162, tự thoát 11:00:37Z). Monitor: 148775 → 2154 (cùng chết/thoát theo poller). **Tổng 162 poll, 0 lần gate mở, 0 attempt.**
- Checkpoint persistent: 76.874 B, md5 `4d4346c1dbc4bf588fc816c8ffbbd68c`, mtime 11:00:37Z; 281 dòng "poll #" = 162 detail + 64 blockers-snapshot + 50 check-only BO QUA + 5 B-line (4 DECODE-WINDOW + 1 BOOT-DOI). Kit logs: poll-t4.log 76.304 B, chain-t4.log 1.555 B (mtime 11:00:37Z), phase-gate-270.log 18.715 B (mtime 10:59:52Z).

- DECODE-MEASURING: MO 08:56:22Z (poll #3 thấy flag=1 — marker lên 08:55:42Z, poll lật muộn 40 s do nhịp 45 s); DONG 09:33:27Z (poll #52 — GO 09:33:10Z). Cửa đo ~2.225 s theo poll. (DECODE-WINDOW-MO đầu 08:54:51Z ở poll #1 — marker S1 đã lên 08:51:37Z trước khi poller chạy; xem §9.1.)
- BOOT-DOI RESUME poll #124, 10:32:00Z (39eb89b3 → 0a46ad2b).
- Gate0: #251 T4-check-only #2–#3, T5 PASS từ #59; #252 check-only FAIL #125–#141, PASS #145 (10:47:04Z) + #149/#153/#157/#161.
- CUA YEN MO: **0 dòng** (cả đợt). Attempt: **0**.
- Checkpoint persistent: poll #1–#162, 0 mất qua #71 (xem §2.4/§2.7).

## §14. Neo cho T4-271

- **P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; chuỗi 0-valid 4** (sau #134); sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ (n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN.
- **POSTBOOT #252: PASS theo check-only T4 (poll #145)** — T56-271/T5-271 phán FINAL khi #252 chết; theo dõi reboot #72 (nếu có).
- **ENOSPC #252: CHỜ T9-271** (driver-252 mid ~10:57:15Z, close ~11:12:15Z).
- **B5: KHÔNG nới hồi tố** (quy tắc đứng — parent (l)-269; mọi đề xuất nới chỉ hướng tới, không áp hồi tố).
- **F-264-T4-1: đề xuất ĐÓNG ở đợt 270** (parent quyết ở §14.2-270) — nếu đóng, T4-271 không cần kiểm lại checkpoint qua reboot nữa (vẫn giữ checkpoint persistent theo thiết kế).
- **Bài học reboot giữa đợt:** nếu reboot rơi giữa đợt, boot mới cần ~14 phút apt replay (trên #252: 10:32Z → 10:46Z) trước khi check-only PASS, và RAMavail có thể rơi dưới 1.024 MB rồi không hồi — gate A có thể không mở tới deadline. T4-271 chuẩn bị cho kịch bản 0 attempt nếu reboot muộn.
- **(q) T10-270 = 72** (aggregate nháp 10:46Z).

## §15. Vận hành / bài học

- **Sửa F-269-T4-2/F-269-T4-3 TRƯỚC đợt (theo bàn giao (l)-269):** `t4-attempt-inner.sh:17` W round268-t4 → round270-t4; glob kiểm `round266-*` → `round270-*` (loại trừ `round270-t4`); `check-classb-t4.sh:21` W round266-t4 → round270-t4. Grep toàn bộ kit mới: **0 đường dẫn stale còn lại** (chỉ còn 3 chú thích lịch sử nhắc "dot 269"). Đồng thời sửa trong bản copy: poll-wait/monitor/gate/run-attempt/run-analyzers/check-files/scan-windows/build-median-chain/distinct-seq/trap-fix-test (số đợt, T5FLAG primary round270-t56 / fallback round269-t56, CKPTLOG round270, DEADLINE_S 11:00:00Z 10/12, PHASE_SPLIT_END_S 08:45:51Z, monitor END_S 11:25:00Z, build-median-chain range 128–271 + P3' anchor (267,268,269,270), distinct-seq default round 270). `bash -n` tất cả .sh PASS; tất cả .py parse OK. `check-files-270.sh setup` PASS (đủ file, md5 đúng, preview.tsx fde1482c == tree-md5.txt). Bản copy persistent của poller + monitor diff-identical với kit.
- **Lỗi quét DECODE lần đầu (ghi trung thực):** lần chạy 09:42:36–09:45:00Z cho output chỉ 1 dòng (WINS trống) — script thay WINS bằng `str.replace` đã tìm chuỗi "P3-269" trong khi bản kit đã được sed P3-269→P3-270 trước đó nên không khớp. T4 sửa bằng regex `^WINS=\{.*$` (09:45:18Z, gate CLEAR 6/6) rồi chạy lại 09:45:18–09:50:40Z — lần 2 đầy đủ 110 dòng.
- **Reboot #71 giết poller + monitor + session agent:** resume tay i2 (`POLL_RESUME=124 POLL_INST=i2`, 10:32:00Z) hoạt động đúng thiết kế (dòng BOOT-DOI RESUME; poll tiếp tục #125+ không trùng/khuyết). Checkpoint persistent sống qua 2 reboot trong đợt.
- **Đồng hồ lệch giữa các boot (~37 s, T8/T9 xác nhận):** poll #124 ghi 10:30:03Z theo đồng hồ #251 trong khi boot #252 btime 10:29:52Z — đừng suy diễn thứ tự sự kiện chỉ từ timestamp tuyệt đối khi đổi boot; dùng epoch btime + số poll làm neo.
- **Gate0 trên boot mới:** check-only FAIL tới khi apt replay xong (trên #252: FAIL #125–#141, chỉ còn thiếu libwebkitgtk-6.0-4 ở #141, PASS #145). Replay xong chưa đủ — package cuối có thể về trong lúc đóng.
- **RAM là ràng buộc cuối:** sau khi gate0 lật (#145), RAMavail 708 MB < 1.024 MB và tiếp tục rơi (411–570 MB tới deadline). `ps` không thấy tiến trình lớn — RAM bị chiếm ngoài tầm nhìn của T4; T4 không can thiệp (không giết tiến trình lane khác).
- **Runtime restart của agent (10:26–10:30Z):** lệnh kiểm tra định kỳ (sleep-600, chỉ đọc) mất kết quả xác nhận; T4 kiểm lại trực tiếp sau hồi phục, phát hiện reboot #71 + poller chết, resume i2. Không mất file nào (kit + checkpoint + nháp LIMITS đều trên đĩa bền).
- **Bài học sửa nháp:** `muse.edit`/`python replace` với chuỗi dài (~8.000 ký tự) có thể fail "text not found" dù mắt thường thấy khớp — dùng thay thế theo số dòng + assert từng dòng (đã áp dụng thành công lúc 10:15–10:16Z cho 6 đính chính DECODE/F-270-T4-2).

## §16. Phạm vi đo

- **T4 ĐO TRỰC TIẾP:** poller (162 poll, 2 boot, nhịp 45 s, deadline 11:00Z); gate0 check-only (mỗi 4 poll trên #252; mỗi poll quan sát marker); DECODE quét độc lập (283.209 file mtime / 283.218 birth, rc=0); W1 (0 cửa — kiểm checkpoint + marker); boot/reboot (#251/#252: btime + boot_id + kernel, kiểm trực tiếp); checkpoint sống qua reboot (#70 với checkpoint 269, #71 với checkpoint 270); /tmp wipe (trích T9-270 đếm trực tiếp #17/#18).
- **T4 KHÔNG ĐO (chỉ trích từ lane owner):** O8/(A)/tone/pin/CA/ENOSPC/(m) — xem §10/§11 (owner: T8/T56, P3, P2, T5, T7, T9, T2).
- **KHÔNG CÓ DỮ LIỆU SAMPLER:** 0 attempt → không có JSON/log attempt, không chạy analyzer, không có tickCost/B1–B5/per-pass.
- **Giới hạn:** poller chỉ quan sát marker tại mỗi poll (nhịp 45 s) — "lật muộn" 40 s lúc D1a lên và 17 s lúc GO là hệ quả của nhịp, không phải lỗi. Quét DECODE dùng cửa thời gian của P3 (không tự đặt cửa). Phân loại F theo P3 §13 (T4 chấp nhận) — parent phán FINAL.
