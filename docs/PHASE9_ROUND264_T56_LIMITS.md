# T56-264 — POSTBOOT / HARNESS / STALE / WATCHER — ĐỢT 264

- Đợt mở: 05:35:51Z 09/12/2026 (12:35:51 +07). Hạn cứng: 08:35:51Z. Nộp: 07:33Z (sau hạn nộp sớm ~07:35:51Z vài phút — do repair #237 + chờ DECODE run 3 GO).
- Boot lúc mở: #235 (btime 1796788427 = 03:53:47Z, boot_id a7258278-...). Boot lúc nộp: **#237** (btime 1796795384 = 05:49:44Z, boot_id 992b3191-...).
- Neo: r263 = 14/31/31/28; 204–263 = **762/3.194/2.998/2.954**; DECODE 130; STALE 25; Marker 154; (q) parent-263 = 61.
- Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round264-t56/` (xây từ round263-t56: 27 file script/py/mjs, không copy log/JSON/flag; bash -n OK, python ast OK, node --check OK; sửa tay: boot_id đầy đủ 93a78179-24fb-4e81-b172-28d6d37c8005 rồi re-baseline lại sang #237 992b3191-8f8b-4345-87d9-e8898dd6fe56 / btime 1796795384 cho 4 driver harness + watcher header viết lại hoàn toàn; END 08:35:51Z, prune-133, verify-prune OPEN/CLOSE 05:35:51Z/08:35:51Z 09/12 + LO/HI 05:35:51Z/08:35:51Z 02/12).
- **TBD: 0.**

## §1. POSTBOOT — #235 FINAL, #236 FINAL, #237 PASS (repair tay, chưa FINAL)

### #235 — PASS → FINAL
- Flag `POSTBOOT_PASS-a7258278` nguyên vẹn sau khi #235 chết: **1.328 B / md5 `46300636`** (đo trực tiếp 05:38Z + đo lại 05:56Z — khớp (p)(10)-263; "1.329 B" của T56-263 là SAI; T01-264 đo độc lập khớp).
- #235 chết 05:23:52Z (reboot #55; parent + T1/T01 xác minh độc lập) → **#235 = PASS FINAL**.

### #236 — PASS → FINAL
- poll0 PASS 05:40:56Z (boot+17m04s), exit 0: `t56-postboot-poll0-93a78179.log` **816 B / md5 `b9fcbb42`** (wrapper/libs/GST/apt 13/13 PASS; KẾT LUẬN: ĐỦ ĐIỀU KIỆN chạy WebKit). Replay #236 đã xong TRƯỚC poll0 (dpkg 05:35:41–05:37:53Z, 2m12s; libwebkitgtk 2.52.6-0ubuntu0.24.04.2 + xdg-dbus-proxy; libc-bin 2.39-0ubuntu8.13 cuối; cache 180; lists 37; GST 269).
- poll2 05:41:09Z, exit 0: `t56-postboot-poll2-93a78179.log` **byte-identical poll0** (cùng md5 `b9fcbb42`).
- Selfcheck: `smoke/selfcheck-postboot-264t56-boot93a78179.txt` **929 B / md5 `0766e594`** (6/6 lib, GST 269, dpkg 1569, cache 180, lists 37, MemAvailable 1.182 MB, Balloon 5.407.012 kB lúc 05:40Z).
- Flag `POSTBOOT_PASS-93a78179` nguyên vẹn sau khi #236 chết: **1.097 B / md5 `8c0085a2`** (đo trực tiếp 05:41Z + đo lại 05:56Z) → **#236 = PASS FINAL**.
- ENOSPC #236: journal ghi 2 lần @ 05:36:17Z + 05:37:18Z (trong lúc replay; home-assistant-ensure.service inotify "No space left on device") — T2-264 phán UNDETERMINED FINAL (xem §10).

### #237 — PASS sau repair tay (chưa FINAL — còn sống lúc nộp)
- poll0 FAIL 05:56:37Z (boot+6m53s), exit 1: `t56-postboot-poll0-992b3191.log` **1.146 B / md5 `1eeef260`** — cùng dạng #234/#235 (5 lib thiếu, GST 0, 13/13 apt). Lúc chạy, DECODE đang mở nên file chỉ ghi ra /tmp rồi copy vào kit sau khi quota mở lại (xem §13).
- Selfcheck trước repair: 990 B (lưu `smoke/selfcheck-postboot-264t56-boot992b3191-pre-repair.txt`): 0/6 lib, GST 0, dpkg 2, cache **0** (.deb — KHÁC #235: cache 123 sống qua reboot; lần này cache TRỐNG), lists 3, MemAvailable 1.045 MB, Balloon 4.343.024 kB lúc 05:56Z. Marker hold nên chưa ghi vào kit lúc đó (đúng thiết kế F-254-T8-1).
- recheck FAIL 06:15:32Z (boot+25m48s), exit 1: `t56-postboot-recheck-992b3191.log` **byte-identical poll0** (cùng md5 `1eeef260`); dpkg vẫn 2 dòng, không apt nào, cache 0.
- **Repair (manual --repair, tiền lệ boot #45 / #234)**: gate CLEAR 06:59:32Z, rc=0, 06:59:32–07:14:20Z (**14m48s**): `apt-get update` OK (lists 3 → 75, cache 0 → 69; mirror chậm ~12 phút — tiền lệ #47 ~12 phút, #235 ~10 phút) + cài 13 gói; GST symlink → debroot (269 file, vá tạm K1 — KHÁC #235/#236: thư mục thật từ apt); dpkg 2 → **889 dòng** (md5 `543eab51` — trùng số dòng #234: 889); cache 0 → 123; lists 3 → 75; gst 0 → 269; libc-bin cài 2.39-0ubuntu8.12 (lưu ý: #235/#236 cài .13). Log: `t56-postboot-repair-992b3191.log` 1.992 B / md5 `09cc4f6d` + bản copy apt `t5-postboot-repair-apt-992b3191.log` (59.896 B). Không có marker W1/DECODE trong lúc repair (DECODE GO 06:58:58Z; W1 chưa mở).
- verify PASS 07:14:34Z (boot+1h24m50s), exit 0: `t56-postboot-verify-992b3191.log` **907 B / md5 `6123d999`** (wrapper/libs/GST/apt 13/13 PASS; KẾT LUẬN: ĐỦ ĐIỀU KIỆN chạy WebKit).
- poll2 07:14:43Z, exit 0: `t56-postboot-poll2-992b3191.log` **byte-identical verify** (cùng md5 `6123d999`).
- Selfcheck sau repair: 977 B / md5 `5313ba8c` (6/6 lib, GST 269, libgst* 79, MemAvailable 1.712 MB, Balloon 4.332.060 kB lúc 07:14:48Z).
- Flag `POSTBOOT_PASS-992b3191`: **1.832 B / md5 `8c8c2827`**, viết 07:15Z sau gate CLEAR → **#237 = PASS, CHƯA FINAL** (còn sống lúc nộp).
- Lưu ý chéo: T2-264 phán (m) #236 = 0 FINAL (xem §10); (m) là chỉ số riêng, không phải POSTBOOT; không mâu thuẫn với POSTBOOT #236 = PASS FINAL ở đây.

## §2. CHUỖI BOOT — #235 → #236 → #237 (2 reboot trong đợt: #55 trước khi mở, #56 giữa đợt)

- Kernel giữ **7.0.0-56-generic** suốt đợt.
- **#235**: btime 1796788427 = 03:53:47Z, boot_id `a7258278-1fa8-4bb8-a2e3-01990d43d69f`; chết 05:23:52Z (reboot **#55**, TRƯỚC khi đợt 264 mở 12m01s; parent/T1/T01 xác minh độc lập, parent CHƯA phán THẬT/KHÔNG); sống **5.405 s** (1h30m05s).
- **#236**: btime 1796793832 = 05:23:52Z, boot_id `93a78179-24fb-4e81-b172-28d6d37c8005`; chết **~05:49:44Z** (reboot **#56**, GIỮA đợt — phát hiện 05:55:56Z qua btime mới; parent CHƯA phán); sống **1.552 s** (25m52s).
- **#237** (hiện tại): btime 1796795384 = 05:49:44Z, boot_id `992b3191-8f8b-4345-87d9-e8898dd6fe56`; /proc/1 start 05:50:08Z (+24 s); journal chỉ idx 0 = #237; wtmp bắt đầu 05:50:08Z; /tmp bị wipe; dpkg.log reset 2 dòng.
- **ĐÍNH CHÍNH (p)(10)-263**: T56-263 ghi "POSTBOOT #235 flag 1.329 B" SAI — đúng **1.328 B / `46300636`** (T56-264 + T01-264 đo trực tiếp, khớp nhau).
- T01-264 đối chiếu khớp: #55, #235 sống 5.405 s, boot #236, cờ #235 1.328 B / `46300636`, cờ #234 1.489 B (T01-264 LIMITS 6.630 B / `4f60bcec`).

## §3. REPLAY — #236 XONG NHANH (2m12s); #237 ĐÌNH TRỆ 1h09m48s (F-264-T56-2)

### Replay #236 — tự hoàn thành, không repair
- 05:35:41–05:37:53Z (boot+11m49s → boot+14m01s): dpkg 2 → 1.569 dòng (md5 `3e244c05` — khác `f1997cad` của #235 do timestamp trong log); gói cuối libwebkitgtk-6.0-4 2.52.6-0ubuntu0.24.04.2 + xdg-dbus-proxy; libc-bin 2.39-0ubuntu8.13; cache 180; lists 37 (THẤP hơn 71 ở #235 — chỉ có lists azure noble-backports; postboot apt VẪN PASS 13/13); GST 0 → 269 (thư mục THẬT từ apt).
- ENOSPC #236: 2 lần @ 05:36:17Z + 05:37:18Z (xem §1).

### Replay #237 — đình trệ (F-264-T56-2)
- **F-264-T56-2 (MỚI): replay #237 đình trệ — 0 hoạt động apt từ boot (05:49:44Z) tới lúc repair tay (06:59:32Z), tức 1h09m48s** (tiền lệ F-263-T56-1: #234 đình trệ 92+ phút rồi repair tay — #237 chưa tới 92 phút thì đã repair vì đợt cần môi trường WebKit gấp). Trong suốt thời gian đó: dpkg.log đóng băng 2 dòng (md5 `e9012b84`), cache 0, lists 3, GST 0, không apt-get/dpkg nào.
- Khác #236 (bắt đầu boot+11m49s) và #235 (boot+59s). ENOSPC #237: journal ghi 15 lần tới 07:32Z (đầu 05:52:45Z, lặp ~60–70 s/lần; home-assistant-ensure.service inotify) — T2-264 phán (ENOSPC #237 chưa phán lúc T2 nộp; xem §10).
- Watcher gen 10 MONITOR_ONLY nên không tự repair; STALL-OBSERVED không kịp ghi (cửa DECODE mở suốt tới 06:58:58Z; repair tay bắt đầu 06:59:32Z trước poll tiếp theo của watcher — xem §4).

### Balloon / MemAvailable (ghi từng lần đo theo giờ, không trung bình)
- #236 selfcheck 05:40Z: avail 1.182 MB / Balloon 5.407.012 kB.
- #237 selfcheck trước repair 05:56Z: avail 1.045 MB / Balloon 4.343.024 kB; 06:06Z: avail 1.898.848 kB / Balloon 4.871.716 kB; sau repair 07:14:48Z: avail 1.712 MB / Balloon 4.332.060 kB.

## §4. WATCHER — gen 8 chết theo #55; gen 9 chết (nguyên nhân chưa ngã ngũ); gen 10 đang chạy trên #237

- **Gen 8** (pid 2789, trên #235): chết theo #55; poll cuối 05:22:26Z; log `replay-watch-263.log` (kit round263-t56).
- **Gen 9** (pid 82913, spawn 05:41:38Z trên #236, gate CLEAR): START boot 93a78179, init dpkg 1569 md5 `3e244c05`, cache 180, lists 37, gst 269. **REPLAY_DONE 05:41:38Z** + check-only poll0 exit 0 (file `t5-postboot-poll0-93a78179.log` 816 B / md5 `b9fcbb42` — byte-identical verify) + OBSERVE-ONLY 05:41:39Z. Poll cuối 05:47:10Z; **chết trong khoảng 05:47:10Z–05:51:12Z** — không có dòng NEWBOOT/END/STOP.
- **ĐÍNH CHÍNH BRIEF + (k)-263 (quan trọng)**: brief T56-264 + cập nhật khẩn của parent ghi "gen 7 đang chạy trên #235 — spawn gen 8 trên #236" (theo (k)-263: "gen 6 chết theo #54; gen 7 đang chạy trên #235") — **SAI SO VỚI ĐĨA**: T56-263 LIMITS §4 ghi rõ gen 6 (pid 3615) chết theo **#52**, gen 7 (pid 154100, spawn 02:45:31Z trên #234) chết theo **#54**, gen 8 (pid 2789, spawn 03:56:07Z) đang chạy trên #235 lúc T56-263 nộp. Nguồn nhầm lẫn: header script `replay-watch-263.sh` ghi "kiep 7" (viết cho gen 7 trên #234) nhưng được tái dùng nguyên trạng khi spawn gen 8 — đọc header sẽ tưởng gen 7 đang chạy. Kiếp T56-264 spawn trên #236 là **gen 9** (pid 82913), không phải gen 8. Parent KHÔNG spawn lại theo nhãn sai — watcher gen 9 đã chạy đúng.
- **F-264-T56-1 (MỚI): gen 9 chết — NGUYÊN NHÂN CHƯA NGÃ NGŨ (turn-end vs #56).** Bằng chứng: poll cuối 05:47:10Z; DECODE mở 05:47:35Z nên mọi poll sau đó đều bị nuốt (không log được — không biết watcher còn sống tới lúc nào); turn của T56 kết thúc bằng `muse.nothing_to_do` ~05:49:3xZ; reboot #56 lúc 05:49:44Z; kiểm 05:51:12Z: /proc/82913 đã mất; vòng chờ DECODE của T56 (proc_93f6ffe2ec65) bị SIGTERM sau 81 s — **chứng minh runtime CÓ dọn process nền khi turn kết thúc**. Hai ứng viên (turn-end ~05:49:3xZ, #56 05:49:44Z) cách nhau < 1 phút, không phân biệt được từ đĩa. **Bài học đứng (thận trọng): KHÔNG kết thúc lượt khi còn process nền (watcher/harness) cần sống — giữ lượt sống bằng exec foreground có yield; process nền không chắc sống qua turn-end trong môi trường subagent này.**
- **Gen 10** (pid 3459, spawn lại 05:51:35Z — ĐÃ ở trên #237 sau #56, T56 chưa biết lúc spawn): header script vẫn ghi "kiep 9" (không giết để sửa comment — process đang khỏe); đang chạy; START/poll đầu bị DECODE nuốt (log() bỏ qua trong cửa); poll đầu tiên ghi được 05:52:36Z: boot=992b3191, dpkg 2, md5 `e9012b84`, cache 0, lists 3, GST 0 + W1-SKIP-SUMMARY (bỏ qua 4 dòng trong cửa). Sau đó mọi poll bị DECODE nuốt (đúng thiết kế) cho tới khi DECODE đóng 06:58:58Z; từ đó poll mỗi 30 s (dpkg 2 → 221 → 888 → 889 trong lúc repair; ổn định 889 md5 `543eab51` từ ~07:14:18Z). Log lúc nộp: 87 dòng. Chưa ghi REPLAY_DONE cho #237 (done=0 lúc spawn vì ALREADY-PASS kiểm tên literal `POSTBOOT_PASS` không khớp cờ có hậu tố; replay xong bằng repair tay chứ không phải replay hệ thống — watcher chỉ quan sát; sẽ log REPLAY_DONE ở poll ổn định đầu tiên sau khi dpkg ổn định — hành vi có chủ ý).
- Lưu ý: gen 10 spawn trong lúc DECODE mở (05:51:35Z, marker từ run 1 của P3) — START lines bị nuốt, không ảnh hưởng chức năng.

## §5. HARNESS — chạy trên #237: 5/5 KHÔNG FAIL, ALL DONE 07:30:19Z

### Cửa đo trong đợt
- **DECODE S1-264**: mở lần 1 05:47:35Z (P3, trên #236, long profile); driver run 1: 05:51:25Z (trên #237) long att1 CHƯA OK, marker GO 05:52:09Z (trap); run 2: 05:53:01Z, long OK att1 05:58:13Z, normal-a 06:04Z, normal-c 06:07Z, normal-d 06:09Z, marker GO ~06:11Z; run 3: 06:14:38Z, long OK att1 06:20:02Z, normal-a 06:29:39Z, normal-b OK 06:42:37Z, normal-c OK 06:50:21Z, normal-d 06:55:11Z, marker **GO 06:58:58Z**. T56 không ghi gì vào repo-1/kit trong cửa (chỉ /tmp: poll0/selfcheck/recheck #237).
- **W1-264**: chưa mở lúc T56 nộp (07:33Z). T4 chưa nộp .done lúc này.

### Chạy duy nhất — trên #237: 5/5 KHÔNG FAIL, ALL DONE 07:30:19Z
- Driver pid 59809, launch 07:16:25Z (gate CLEAR; CHECK-FRESH-OK; BOOT-CHECK-OK sau khi re-baseline driver sang #237 — xem dưới; Xvfb:199 của T56). Chạy TRƯỚC T8 (T8 chưa chạy lại sau fail-loud 05:40Z — xem §10).
- **ALL DONE 07:30:19Z — 5/5 KHÔNG FAIL**, `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`:
  - wk 84l10 KHÔNG FAIL 07:18:40Z (E4 PASS, ct=4, ended=true); wk 85m4 KHÔNG FAIL 07:21:38Z (P5 PASS, seek kẹt dài nhất 1 mẫu ~0,2 s, extraEvents=[]); cr 84l10 KHÔNG FAIL 07:23:10Z (E4 PASS, ct=3,972); cr 85m4 KHÔNG FAIL 07:25:56Z (P5 PASS, seek kẹt dài nhất 0 mẫu); cr 86n2 KHÔNG FAIL 07:30:12Z (P6 KHÔNG-KẸT, 0 restart; P4-lần3 PASS).
- JSON (tiền tố boot992b3191, đều ok=True): wk 84l10 **43.351 B**, wk 85m4 **113.263 B**, cr 84l10 **45.401 B**, cr 85m4 **171.347 B**, cr 86n2 **207.803 B**. Log từng phase trong `smoke/attempt1/` (run-webkit-84l10.log 3.786 B, run-webkit-85m4.log 4.433 B, run-chromium-84l10.log 2.734 B, run-chromium-85m4.log 4.226 B, run-chromium-86n2-hb128.log 6.865 B).
- Live summary: `smoke/run-webkit-summary.txt` **23.828 B / md5 `03beae33`**; snapshot trong attempt1: 23.631 B / md5 `1629ad01` (cùng ALL DONE + 5 dòng KHÔNG FAIL). Phase-gate: **18 dòng, 18 PASS / 0 FAIL** (`smoke/phase-gate-264t56.log`).
- Vite hold: tất cả đã REL (REL cuối 07:30:19Z, hold_s=243, cr 86n2).
- **Re-baseline driver sang #237 (bắt buộc sau #56)**: 4 script (run-webkit-264t56.sh, run-webkit-264t56-5pha.sh, run-chromium-264t56.sh, o8-driver-264t56.sh) đổi EXPECT_BOOT 93a78179-24fb-4e81-b172-28d6d37c8005 → 992b3191-8f8b-4345-87d9-e8898dd6fe56, EXPECT_BTIME 1796793832 → 1796795384, tiền tố JSON boot93a78179 → boot992b3191, comment boot #236 → #237; bash -n OK cả 4. Không re-baseline thì driver dừng ngay ở BOOT-CHECK (F-226-T8-10).
- Fixture rebuild sau #56 wipe /tmp (07:15:21Z, TRƯỚC harness, DECODE đã GO): md5 khớp kỳ vọng đợt 125 (hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549`; m4/n2 copy byte-identical); blend media nguyên (ocean-a50 `f1e277f0`, slov-a085 `f4c35a6a`).
- Harness chạy HOÀN TOÀN NGOÀI W1 (W1 chưa mở lúc nộp) — driver giữ phase theo marker nên nếu W1 mở giữa chừng, phase sau sẽ chờ gate (F-235-T8-1); không xảy ra trong lượt này.

### Đối chiếu T8-264 (chưa nộp lúc T56 nộp — chưa đối chiếu được)
- T8 driver bị FAIL-LOUD dừng 05:40:23Z (`smoke/attempt1/run-webkit-summary.txt` 192 B: "check-fresh-264t8.py khong ton tai") DÙ file đã có từ 05:39:31Z (15.551 B) — có vẻ driver chạy đua với lúc kit build chưa copy xong file (T8 tự xử lý; T56 chỉ đối chiếu). T8 chưa chạy lại harness lúc 07:32Z (chỉ có summary fail-loud trong attempt1). Sau khi #237 repair xong (07:14:20Z), T8 có thể chạy lại — kết quả của T8 (nếu có) sẽ do T8/T10 đối chiếu; T56 không chờ.

## §6. CHUỖI (đề xuất — parent quyết)

- **86n2-clean: 9 → 10 (đề xuất)** — cr 86n2 PASS trên #237 (P6 KHÔNG-KẸT, 0 restart); parent (m)-263 đã phán 8 → 9.
- **Stall 85m4 (P1-phaseA): KHÔNG tái diễn — đợt sạch thứ 10 (đề xuất, chờ T8/P1 xác nhận extraCount)** — phía T56: wk 85m4 + cr 85m4 đều KHÔNG FAIL, P5 PASS cả 2, JSON ok=True. (m)-263: đợt sạch thứ 9.
- **84l10-clean: GIỮ 0 (đề xuất)** — T56 wk 84l10 PASS trên #237 (07:18:40Z, E4 PASS, sau verify PASS 07:14:34Z) NHƯNG **KHÔNG phục hồi chuỗi** theo (m)-263: chuỗi theo OWNER T8; T8 chưa chạy wk 84l10 đợt này (fail-loud 05:40Z, chưa chạy lại). Chuỗi chỉ tăng lại khi T8 tự PASS wk 84l10.
- Các chuỗi khác theo §14.2-263 (tone 17 → 18, O8 12 → 13...) do P2/T8 phán; T56 chỉ đối chiếu harness.

## §7. BỘ KIỂM (suites) — chạy trên #236, gate CLEAR từng lần (TRƯỚC quota chặn)

- fail-loud: **29 PASS / 0 FAIL / 0 SKIP**, rc=0 (05:42:39–05:42:42Z; chạy TRƯỚC harness theo F-262-T56-11). Bằng chứng: `smoke/test-fail-loud-264t56.out` (2.321 B / md5 `04a3943a`).
- bootcheck-waiter: **16/0/0**; o8gate: **9/0**; waiter-glob: **21/0/0** (05:42–05:48Z; waiter-glob chậm do 3 case deadline +5 s). Log trong `smoke/` (`test-bootcheck-waiter-264t56.log` 2.972 B, `test-o8gate-glob-264t56.log` 7.066 B, `test-waiter-glob-264t56.log` 1.351 B).
- Cell-health: xem §1 (libs/GST/dpkg qua postboot check) + §3 (Balloon/MemAvailable).

## §8. STALE / PRUNE — GIỮ 25 / Prune 133: 0 ứng viên

- **STALE GIỮ 25** (re-check `--stale-only` 07:31:45Z, sau harness): ACQ **1.439**, REL **1.414**, orphans **25**, unmatched REL 0, possible running holds 0.
  - Neo lấy từ quyết (g) đợt trước (STALE 25 — parent-263), KHÔNG từ LIMITS của T56 (bài học 247).
  - **KHÔNG có orphan mới đợt 264** mặc dù có reboot #56: lúc #56 (05:49:44Z) chưa luồng nào giữ vite lock (T8 chưa acquire lần nào; P3 không dùng vite lock; T4 chưa mở W1; T56 lần ACQ đầu 07:16:29Z). ACQ/REL tăng +5/+5 đúng bằng 5 phase harness của T56.
  - Orphan mới nhất vẫn là t56-round263 03:53:51Z port 5490 (như 263).
  - Bằng chứng: `stale264-check.txt` **1.442 B / md5 `25cb5268`**.
- **Prune 133**: queue 73 trước/sau, 0 candidate (python + find đồng ý), 0 deleted, overdue >168h **GIỮ 35**. Bounds OK (open-168h 2026-12-02T05:35:51Z, close-168h 2026-12-02T08:35:51Z).

## §9. MARKER — 154 → 155

- **Marker 154 → 155** (chỉ +#236; #237 còn sống lúc nộp nên chưa đếm; T01-264 ghi "#235 CHƯA cộng (parent (g)-263: chưa survey 12/12)" — parent quyết ở §14.2-264).

## §10. QUAN SÁT KHÁC

1. **T2-264 đã phán (đối chiếu)**: (m) #236 = 0 FINAL; ENOSPC #236 = UNDETERMINED FINAL; ENOSPC #235 close ~05:30Z MẤT theo #55; REBOOT #56 (05:49:44Z) xảy ra — T2-264 LIMITS đã nộp. T56 đối chiếu khớp: (m) #236 là chỉ số riêng (khác POSTBOOT #236 = PASS FINAL); ENOSPC #236 T56 ghi 2 lần @ 05:36:17Z + 05:37:18Z.
2. **T8 fail-loud race**: xem §5 (driver T8 chạy trước khi kit build xong?).
3. **P3 DECODE 3 lần chạy driver trong đợt** (run 1 lỗi att1, run 2 OK long, run 3 full pass) — do #56 giết run 1 giữa chừng + run 2 kết thúc không rõ GO trong log (marker GO ~06:11Z không có dòng log tương ứng).
4. **Thứ tự chạy đảo (T8 trước → T56 trước)**: T8 bị fail-loud dừng nên T56 chạy harness trước; driver T56 giữ phase theo marker (F-235-T8-1) nên an toàn nếu W1 mở giữa chừng.
5. **MEMORY.md**: T56 KHÔNG sửa; không phát hiện sửa ngoài trong lượt này (không kiểm tra chuyên sâu — ghi nhận).
6. **Các luồng khác đã nộp** (lúc T56 nộp 07:33Z): P1, P3, T01, T1, T2, T7, T9. Chưa nộp: P2, P4, T4, T5, T8, T10.
7. **Không có kit worker mạo danh đợt này** (không phát hiện file kit lạ; chỉ có quota chặn như §13).

## §11. CHỈ MỤC BẰNG CHỨNG (kit round264-t56)

- Postboot #236: `t56-postboot-poll0-93a78179.log` 816 B / `b9fcbb42`; `t56-postboot-poll2-93a78179.log` 816 B / `b9fcbb42` (byte-identical poll0); `POSTBOOT_PASS-93a78179` 1.097 B / `8c0085a2`.
- Postboot #237: `t56-postboot-poll0-992b3191.log` 1.146 B / `1eeef260`; `t56-postboot-recheck-992b3191.log` 1.146 B / `1eeef260` (byte-identical poll0); `t56-postboot-repair-992b3191.log` 1.992 B / `09cc4f6d`; `t5-postboot-repair-apt-992b3191.log` 59.896 B; `t56-postboot-verify-992b3191.log` 907 B / `6123d999`; `t56-postboot-poll2-992b3191.log` 907 B / `6123d999` (byte-identical verify); `POSTBOOT_PASS-992b3191` 1.832 B / `8c8c2827`.
- Postboot #235: `POSTBOOT_PASS-a7258278` 1.328 B / `46300636` (kit round263-t56).
- Selfcheck: `smoke/selfcheck-postboot-264t56-boot93a78179.txt` 929 B / `0766e594`; `smoke/selfcheck-postboot-264t56-boot992b3191-pre-repair.txt` 990 B; `smoke/selfcheck-postboot-264t56-boot992b3191.txt` 977 B / `5313ba8c` (sau repair).
- Harness: `smoke/run-webkit-summary.txt` 23.828 B / `03beae33`; `smoke/attempt1/` — JSON (boot992b3191: 43.351 / 113.263 / 45.401 / 171.347 / 207.803 B), đều ok=True + log từng phase + snapshot summary 23.631 B / `1629ad01`; `smoke/phase-gate-264t56.log` 18 dòng (18 PASS / 0 FAIL).
- Suites: `smoke/test-fail-loud-264t56.out` 2.321 B / `04a3943a`; `smoke/test-bootcheck-waiter-264t56.log` 2.972 B; `smoke/test-o8gate-glob-264t56.log` 7.066 B; `smoke/test-waiter-glob-264t56.log` 1.351 B.
- STALE: `stale264-check.txt` 1.442 B / `25cb5268`.
- Watcher: `replay-watch-264.log` 87 dòng (lúc 07:32Z; gen 10 đang chạy, pid 3459).
- Kit build: `build-kit-264t56.sh` (bản sed từ 263; watcher header viết lại hoàn toàn).
- Bản nháp LIMITS lưu ở /tmp đã thay bằng bản chính thức này (nội dung nháp cũ giữ trong /tmp/t56-264-run/PHASE9_ROUND264_T56_LIMITS-DRAFT.md — chỉ khác ở §13/quota + §5 harness chưa chạy lúc viết nháp).

## §12. NỘP

- (a) POSTBOOT: #235 PASS FINAL; #236 PASS FINAL; #237 PASS (chưa FINAL — repair tay, xem §1).
- (b) Reboot: #55 CHƯA PHÁN; #56 CHƯA PHÁN (giữa đợt, giết gen 9?/P3 run 1 + mọi process trên #236 — xem F-264-T56-1).
- (c) Harness: **5/5 KHÔNG FAIL**, ALL DONE 07:30:19Z trên #237.
- (d) STALE **25** (GIỮ — không orphan mới).
- (e) Marker **154 → 155**.
- (f) F-264-T56-1: gen 9 chết, nguyên nhân chưa ngã ngũ (turn-end vs #56). F-264-T56-2: replay #237 đình trệ 1h09m48s, 0 apt (đã repair tay xong).
- (g) Chuỗi đề xuất: 86n2-clean 9 → 10; stall 85m4 đợt sạch thứ 10 (chờ T8/P1 xác nhận); **84l10-clean GIỮ 0** (T56 PASS không phục hồi theo (m)-263).
- (h) TBD: **0**.
- (i) 3 cờ nộp: (1) `docs/PHASE9_ROUND264_T56_LIMITS.md` (file này); (2) `docs/PHASE9_ROUND264_T56_LIMITS.md.done` (0 byte, sau khi LIMITS chốt); (3) `~/workspace/repo-1-push/paths-loop/phase9-round264-t56.txt` (NUL-delimited, đường dẫn TƯƠNG ĐỐI, trailing NUL, chỉ 2 entry LIMITS + .done).

## §13. QUOTA CHẶN GHI 06:12Z → ĐƯỢC DỌN ~07:14Z (đã xử lý xong, không còn chặn)

- **Triệu chứng**: từ ~06:12Z, MỌI ghi vào /home/hatch đều lỗi `Disk quota exceeded` (EDQUOT): tạo file mới (kit + repo-1/docs) VÀ append file đã có đều fail. Ghi vào /tmp (tmpfs 512M, riêng biệt) vẫn OK. Ghi cuối cùng thành công 05:52:36Z (watcher ghi W1-SKIP-SUMMARY); ghi đầu tiên thất bại 06:12:10Z.
- **Nguyên nhân**: quota btrfs (qgroup/subvolume) chạm trần, KHÔNG phải hết đĩa: /dev/mapper/rv 150G, đã dùng 103G, còn trống 48G (69%). hidden_files 73G (các đợt cũ chiếm phần lớn; round264-* chỉ ~90 MB). `btrfs` CLI không có trên máy nên không đọc được số quota cụ thể.
- **Ảnh hưởng lúc bị chặn**: KHÔNG viết được LIMITS/.done/paths; KHÔNG copy được poll0/selfcheck/recheck #237 vào kit; watcher gen 10 không append được log (vẫn chạy nhưng câm — log dừng ở 05:52:36Z trong lúc bị chặn, ghi lại được sau khi quota mở); harness KHÔNG chạy được (vite lock acquire + JSON/summary flush đều cần ghi /home/hatch); STALE/prune không chạy được. T56 đã lưu bản nháp LIMITS + bằng chứng #237 vào /tmp (tmpfs) để không mất số liệu.
- **Không bị chặn**: /var + /usr nằm trên overlay (7,5G, dùng 1%) — repair #237 bằng apt VẪN LÀM ĐƯỢC (ghi /var, /usr) và đã làm xong 07:14:20Z (xem §1).
- **Được dọn**: kiểm 07:14:53Z — ghi lại được (DOCS-WRITE-OK, KIT-WRITE-OK); đĩa về 83G đã dùng / 68G trống (56%); hidden_files 73G → 52G (dọn ~20G). T56 KHÔNG xóa file nào — người dọn là T9 (theo giao (q)-263 "Dọn/tăng disk quota") hoặc tiến trình nền khác; parent xác nhận nguồn khi đóng sổ.
- **Hậu quả còn lại**: không có — mọi bằng chứng đã copy đủ vào kit (§11); harness/STALE/prune chạy xong sau khi quota mở (§5, §8). Bản nháp /tmp giữ lại làm vết (xem §11).
