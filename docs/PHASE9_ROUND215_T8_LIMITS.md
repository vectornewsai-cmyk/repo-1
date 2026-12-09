# PHASE9_ROUND215_T8_LIMITS.md — T8 đợt 215 (harness vite 6/6 + O8 + V5 + kẹt #35 vào corpus + E4 FAIL phân tích, trên boot #153)

**Đợt 215** (mở lượt cron 21:35:51 +07 29/11/2026 = 14:35:51Z, run 226; hạn cờ ~17:00Z, hạn cứng 17:35:51Z 29/11). Đợt thứ 25 theo hướng mới, chủ đề Editing Core — Audio Mixer (tiếp). Nguồn quyết: aggregate-214 `docs/PHASE9_ROUND214_LIMITS.md` (**73.859 B, md5 `de6942e7`** — §14.2-214 do parent viết trực tiếp lượt handoff run 225 + parent lượt cron run 226 đính chính (q) 214→215 và boot #151→#152; **§14.2-214 SẠCH — lần sạch thứ 16; tổng điền sẵn GIỮ 23; parent-214 = 215**). **Boot đo THỰC TẾ #153** (4b695790, btime 16:29:44Z — KHÔNG phải #152 như brief, do reboot giữa đợt, xem §1b). **T8 đóng 17:06Z — QUÁ hạn cờ ~17:00Z vài phút, TRONG hạn cứng 17:35:51Z** (chậm do reboot #153 16:29:44Z + T4 đóng muộn 16:31:40Z; harness vẫn đủ 6/6 + O8 3/3).

## §0. KẾT LUẬN LỚN NHẤT

- **HARNESS 6/6 TRÊN MỘT BOOT (#153) — WebKit 84l10 ✓ (E4 PASS) + WebKit 85m4 ✓ + WebKit 86n2-hb128 ✓ + Chromium 84l10 ✓ + 85m4 ✓ + 86n2-hb128 ✓, toàn exit=0, live_diags=0, ALL DONE 16:52:00Z.** Không pha nào chạy trên boot khác — chuỗi một-boot NGUYÊN VẸN, toàn bộ 6 pha trên #153. **Chuỗi 6/6: 6 → 7 (đề xuất — lần 6/6 đầu tiên kể từ đợt 212).** 84l10 WebKit PASS **9 → 10** (đề xuất); 86n2-P1 WebKit PASS **34 → 35** (P1 PASS 16:40:54Z, đề xuất). **Kẹt mới: 0 → cộng dồn GIỮ 35.**
- **E4 FAIL — KẾT LUẬN: FLAKE (phân tích §D, parent phán cuối).** 84l10 đợt này **E4 PASS** (tới cuối=true, playing=false, restart 3→3, ct=4, ended=true; W1-lần1 đồng bộ chỉ **1,8 s**). Bằng chứng phân biệt: cả 2 lần E4 FAIL (201, 214) đều có W1-lần1 đồng bộ CHẬM (9,9 s / 6,5 s); mọi lần E4 PASS đều đồng bộ NHANH (201 chạy lại 0,7 s; 212: 0,7 s; 213: 1,0 s; 215: 1,8 s) — 6/6 điểm dữ liệu khớp luật "sync lần1 chậm >6 s → E4 FAIL". Không phải lỗi code thật; không sửa code.
- **Kẹt #35 KHÔNG TÁI HIỆN:** WebKit 85m4 PASS (exit=0, 16:40:04Z), 0 watchdog, 0 trigger. **Kẹt #35 ĐÃ VÀO corpus V2 đợt này** (replay-1c + replay-f-fix + replay-wallclock: V2 9/9 → **10/10**, #35 bắt @140 s trong replay, khớp live đợt 214).
- **O8: 3/3 PASS — S1 PASS CẢ 3 LẦN (WebKit ×2 + Chromium ×1), 21/21 mỗi lần, exit=0 (16:56:18Z + 16:57:12Z + 16:58:03Z; DONE 16:58:03Z).** Trên thư mục GST thật 269 .so (replay #153 cài 16:33:20Z) — KHÔNG symlink.
- **V5 GIỮ LIVE (đề xuất):** V2 10/10 + V4 5/5 = **15/15**, 0 FP trên 59 log sạch duy nhất (không đổi); V5 5/5 kẹt mù, 0 FP; hồi quy **77/77**; pre = post (diff trống).
- **B1/B2 LIVE: 0 TRIGGER TRÊN CẢ 6 PHA — ĐỢT SẠCH.** B1 live sạch **8 → 9** (đề xuất); B2 **9 → 10** (đề xuất — tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi). Định nghĩa vùng B2 (§C3 đợt 214) là định nghĩa đứng, áp dụng nguyên — 0 trigger nên không có ca nào phải phán theo tag.
- **FULL PASS: 3 CHÂN CỦA T8 ĐẠT** (harness 6/6 ✓ + yên #83 1/1 ✓ theo T4-215 + O8 3/3 ✓); theo định nghĩa 5 chân đợt 195 còn chân parity P4 + live-check T9 — T8 không tự phán FULL PASS, parent/T10 phán (P4-215 đã đóng, T9-215 chưa đóng lúc T8 đóng).
- **Yên #83: 1/1 LƯỢT HỢP LỆ** (attempt3 median 53,0 ms, 20/20 exit 0, LOP B ĐẠT 5/5 — theo T4-215: LIMITS 24.860 B, `4e492bdd`, 16:30:58Z; .done 1.430 B, `e990c856`, 16:31:40Z) — **chuỗi 0 lượt hợp lệ ĐỨT** (#81 0/1 → #82 0/1 → #83 1/1); **P3' 59 → 60**; chuỗi median n=54 → 55, mean 47,8818.
- **GATE: GATE-FOUND poll=2 16:33:23Z trên boot #153 (waiter-2) — waiter ĐÃ SỬA kiểm đúng đường .done thật (F-215-T8-1).** T4 đo trên #152, harness chạy trên #153 — cùng mẫu đợt 214 (T4 #150 → harness #151), gate phán HỢP LỆ về thực chất theo tiền lệ (g1)-214 (xem §1b; parent/T10 phán cuối).
- **REBOOT #153 GIỮA ĐỢT (16:29:44Z):** #152 chết sau 1h59m12s (7.152 s); waiter-1 chết theo reboot; T4 LIMITS bản nháp ghi "không có reboot" đã được T4 viết lại sau reboot (xem F-215-T8-3); /tmp fixture mất 2 lần trong đợt (sau #152 mở đợt + sau #153) — rebuild 2 lần, md5 khớp đợt 125 cả 2 lần (4/4).
- **RAM balloon max 5.584.076 kB (86,7% trần)**; mean 5.238.726 kB; avail min 643 MB (16:51:45Z, pha Chromium 86n2).
- **T8 0 LẦN GHI TRONG CỬA W1 đợt này** (61 dòng waiter có timestamp, 0 dòng trong 3 cửa — parse bằng python, xem §8). Bài học F-213-T8-1 đã rút: kiểm gate tươi trước MỌI lệnh ghi.
- **§14.2-214 ĐÃ ĐƯỢC DÙNG LÀM NGUỒN QUYẾT DUY NHẤT** (73.859 B, `de6942e7`, SẠCH lần 16 — T8 kiểm live lúc bắt đầu ~15:13Z khớp brief; aggregate không đổi từ lúc T8 đọc tới lúc đóng 17:06Z, xem §V).

## §1. TIMELINE (UTC, giờ ghi trên đĩa)

| Thời điểm | Sự kiện |
|---|---|
| 14:30:32Z | **Boot #152 (e8612c45) bắt đầu** (btime; #151 chết ~14:30:32Z, sống 2h03m07s). |
| 14:35:51Z | Đợt 215 mở (run 226 sched). |
| ~15:13Z | T8 setup: copy + relabel script 214t8→215t8; symlink diag-stall 3 nơi → 215t8; thêm kẹt #35 vào corpus V2 (replay-1c + replay-f-fix + wallclock dùng chung LOGS). |
| 15:15:48Z | **POSTBOOT_PASS #152 CÓ** (T56-215, poll=0, replay-day-du, dpkg 1.510). |
| 15:20:44Z | Selfcheck #1 trên #152: libs 6/6 CÓ; gst-inspect 1.624 dòng; plugin dir 269 .so. |
| ~15:20Z | Rebuild fixture lần 1 (sau reboot #152 mở đợt): md5 khớp đợt 125 (4/4). |
| ~15:21Z | Tiền kiểm replay: V2 10/10 + V4 5/5 = 15/15, 0 FP; V5 5/5; hồi quy 77/77; B2 offline 8 ca đúng kỳ vọng. |
| 15:22:14Z | Waiter-1 khởi động (deadline 17:00Z). Poll 1: t4=0 postboot=1 (#152). |
| 15:39:22–15:43:12Z | **W1a (attempt1 T4, #152).** Waiter poll im lặng trong cửa (không ghi). |
| 15:45:53–15:49:28Z | **W1b (attempt2 T4, #152).** Waiter poll im lặng trong cửa. |
| 15:57:14–16:00:39Z | **W1c (attempt3 T4, #152).** Waiter poll im lặng trong cửa. |
| 16:01:17Z | Poller T4 thoát — attempt3 HỢP LỆ (20/20, LOP B 5/5, median 53,0 ms). |
| 16:29:21Z | Waiter-1 poll cuối 68 (t4=0 postboot=1). |
| 16:29:44Z | **REBOOT GIỮA ĐỢT — boot #152 chết; boot mới 4b695790 (#153).** Waiter-1 chết theo reboot; T56 watcher-215 chết; /tmp fixture mất lần 2. |
| 16:29:52Z | **T4 LIMITS bản nháp** (24.002 B, `9859c816`) — ghi "không có reboot" (STALE, xem F-215-T8-3). |
| 16:30:58Z | **T4 LIMITS bản cuối** (24.860 B, `4e492bdd`) — viết lại sau reboot, khớp .done. |
| 16:31:40Z | **T4 .done CÓ** (1.430 B, `e990c856`) — yên #83 1/1. |
| 16:31Z | Watcher-215 respawn (T56-215); replay-watch #153 chạy. |
| 16:32:22Z | Waiter-2 khởi động lại trên #153 (APPEND log, không truncate). Poll 1: t4=1 postboot=0. |
| ~16:33Z | Rebuild fixture lần 2 (sau reboot #153): md5 khớp đợt 125 (4/4). Selfcheck #2 trên #153: libs 6/6, GST 269, gst-inspect 1.624. |
| 16:33:20Z | **POSTBOOT_PASS #153 CÓ** (T56-215, poll=0, replay-day-du). |
| 16:33:23Z | **GATE-FOUND poll=2 (waiter-2)** — t4=OK (đường .done thật) + postboot đường (a) + no-lock. |
| 16:36:02Z | **Đối chiếu đĩa độc lập của T8 trước harness** (5 điều kiện thực chất đều thỏa — xem §1b). |
| 16:36:17–16:37:38Z | WebKit 84l10 exit=0 (**E4 PASS**, sync 1,8 s). |
| 16:37:53–16:40:04Z | WebKit 85m4 exit=0 PASS (kẹt #35 không tái hiện). |
| 16:40:20–16:44:21Z | WebKit 86n2-hb128 exit=0 PASS (**P1 PASS 16:40:54Z**). |
| 16:44:36–16:52:00Z | Chromium 84l10 + 85m4 + 86n2-hb128 exit=0 PASS ×3. **ALL DONE 16:52:00Z — harness 6/6.** |
| 16:55:19–16:58:03Z | **O8 3/3 PASS** (S1 PASS cả 3, 21/21 mỗi lần). O8 DONE 16:58:03Z. |
| ~17:00Z | Hậu kiểm replay (pre = post, diff trống). |
| 17:06Z | T8 đóng LIMITS này (quá hạn cờ ~17:00Z vài phút, TRONG hạn cứng 17:35:51Z). |

## §1b. GATE + WAITER + REBOOT (parse log, không đếm bằng mắt)

- **F-215-T8-1 — SỬA WAITER KIỂM ĐÚNG ĐƯỜNG .done THẬT (theo (g1)-214):** waiter-214 kiểm `FLAG_T4=$HF/round214-t4.done` = `goals/hidden_files/round214-t4.done` — file này **KHÔNG BAO GIỜ tồn tại** (kiểm 15:13Z: vắng ở cả goals lẫn repo hidden_files) nên waiter-2 đợt 214 báo t4=0 suốt 12:29:36Z–13:23:55Z dù `docs/PHASE9_ROUND214_T4_LIMITS.md.done` vẫn tồn tại (1.500 B, 12:24Z). **Waiter-215 đã sửa:** `FLAG_T4=/home/hatch/workspace/repo-1/docs/PHASE9_ROUND215_T4_LIMITS.md.done` + nhánh GATE-FOUND ghi thêm `stat` + `md5sum` của file .done thật (đối chiếu đĩa trong log). **Bằng chứng sửa có tác dụng ngay:** waiter-2 poll 1 (16:32:23Z) đã báo **t4=1** — .done T4-215 vừa ghi 16:31:40Z được thấy ngay lập tức; waiter cũ sẽ vẫn báo t4=0. T8-215 cũng đối chiếu đĩa độc lập trước harness (16:36:02Z): LIMITS T4 24.860 B / `4e492bdd` khớp nội dung .done; .done 1.430 B / `e990c856`; POSTBOOT #153 chứa boot 4b695790.
- **Waiter-1 (15:22:14Z–16:29:21Z, boot #152): 68 poll, t4=0 postboot=1 suốt.** t4=0 là ĐÚNG lúc đó (T4 chưa ghi .done — LIMITS T4 chỉ đóng băng 16:29:52Z/16:30:58Z, sau poll cuối). Poll trong W1a/W1b/W1c chỉ chạy trong bộ nhớ, không ghi (đúng luật F-203-T8-1): các poll trong cửa vắng khỏi log (suy từ số poll: poll 18 lúc 15:39:18Z → poll 22 lúc 15:43:18Z; poll 31 lúc 15:52:18Z → poll 32 lúc 15:53:18Z — các poll giữa im lặng trong W1a/W1b). **Chết theo reboot 16:29:44Z** (poll cuối 68 lúc 16:29:21Z, 23 s trước reboot).
- **Waiter-2 (16:32:22Z–16:33:23Z, boot #153): 2 poll, GATE-FOUND poll=2.** Poll 1: t4=1 postboot=0 (POSTBOOT #153 chưa có — replay-watch mới respawn 16:31Z); poll 2 (16:33:23Z): t4=OK postboot=đường (a) T56 POSTBOOT_PASS. Tổng log waiter: **58 dòng "poll " + 61 dòng có timestamp, 0 dòng trong 3 cửa W1** (parse python đối chiếu windows.md T4: W1a 15:39:22–15:43:12Z, W1b 15:45:53–15:49:28Z, W1c 15:57:14–16:00:39Z). **GATE-FOUND: CÓ (poll=2 waiter-2, 16:33:23Z). WAIT-DEADLINE: False** (gate gặp trước deadline 17:00Z). **REBOOT: False trong log waiter-2** (khởi động mới trên boot mới nên không ghi dòng `!!! REBOOT` — reboot được ghi rõ ở đây và §1, không giấu; waiter-1 cũng không ghi dòng REBOOT vì chết trước khi kịp poll sau reboot).
- **Vì sao T4 LIMITS có 2 bản:** bản nháp 24.002 B (`9859c816`, 16:29:52Z — 8 s SAU btime #153 16:29:44Z) do agent T4 ghi ngay khi VM vừa lên lại, nội dung §1 ghi "Không có reboot nào GIỮA đợt 215" (xem F-215-T8-3); bản cuối 24.860 B (`4e492bdd`, 16:30:58Z) viết lại sau đó, khớp .done 16:31:40Z (1.430 B, `e990c856` — .done trích đúng "LIMITS: 24860 B, md5 4e492bdd"). T8 dùng bản cuối làm số đĩa chính thức; T10 kiểm lại.
- **Cơ sở thực chất để chạy harness 16:36:17Z (T8 quyết, parent/T10 phán cuối):** (1) T4 LIMITS đã đóng băng trên đĩa (yên #83 1/1, ngân sách 3/3 dùng hết, không còn attempt live nào có thể chạy — cả 3 attempt đều trên #152, xong 16:01:17Z); (2) 0 W1 mở (cả 3 cửa đã đóng ngoài, marker đã xóa); (3) vite lock TRỐNG lúc 16:36:02Z (T4 không giữ lock); (4) POSTBOOT #153 = 1 (ghi 16:33:20Z, poll=0, replay-day-du); (5) selfcheck #2 trên #153: libs 6/6 + debroot 269 plugin + gst-inspect 1.624 dòng. **Cùng mẫu đợt 214** (T4 đo #150 → harness #151, parent phán GATE-FOUND về thực chất ở (g1)-214) — chỉ khác: lần này waiter TÌM THẤY .done thật (nhờ sửa F-215-T8-1), không phải chạy trên cơ sở thực chất thay cho gate.
- **Hệ quả ghi rõ, không giấu:** harness đợt này chạy trên boot #153, KHÁC boot T4 đo (#152). Chuỗi một-boot của HARNESS vẫn nguyên vẹn (cả 6 pha trên #153); chỉ quan hệ "cùng boot với T4" là đứt do reboot sau khi T4 đo xong (16:29:44Z, sau attempt3 16:01:17Z). T4 LIMITS §1 ghi "Không có reboot nào GIỮA đợt 215" là SAI sau 16:29:44Z — T8 không tự sửa LIMITS T4; T10/parent ghi nhận.
- Postboot trên boot #153 = 1 theo đường (a) `round215-t56/POSTBOOT_PASS` chứa boot 4b695790 (watcher-215 ghi 16:33:20Z, "replay-day-du", dpkg 1510 dòng). Đường (b) không dùng (gate0wait của T4 chỉ có cho #152, mốc cũ). Cờ cũ #152 lưu POSTBOOT_PASS-e8612c45.

## §A. O8 — 3/3 PASS, S1 PASS (GST CÓ; T8 là chủ duy nhất, theo (b)-205)

- **O8 3/3 đợt này, cả 3 attempt exit=0, 21/21 pass, 0 fail.** Driver O8 (`o8-driver-215t8.sh`, relabel 214t8→215t8, logic KHÔNG ĐỔI; probe S1 `o8-s1-probe-215t8.mjs` md5 `5629780f` — y hệt 209/210/211/212/213/214; `eperm-retry.mjs` md5 `7817da4b` — y hệt 209–214) chạy SAU harness (ALL DONE 16:52:00Z), trên boot #153:
  | Attempt | Thời gian | exit | Kết quả |
  |---|---|---|---|
  | WebKit attempt1 | 16:55:19–16:56:18Z | 0 | **PASS: S1** 16:55:35.155Z; 21/21 pass, 0 fail |
  | WebKit attempt2 | 16:56:19–16:57:12Z | 0 | **PASS: S1** 16:56:29.845Z; 21/21 pass, 0 fail |
  | Chromium đối chứng | 16:57:12–16:58:03Z | 0 | **PASS: S1** 16:57:32.428Z; 21/21 pass, 0 fail |
  O8 DONE 16:58:03Z webkit1=0 webkit2=0 chromium=0. JSON stamped 3/3, mỗi file n=21 ok_true=21, bootId 4b695790. `FAIL: S1` 0 dòng; `Target crashed` 0 dòng; `HARNESS LỖI` 0 dòng; `PASS: S1` 6 dòng (3 attempt × 2 — log + JSON).
- **S1 PASS 3/3 TRÊN THƯ MỤC GST THẬT 269 .so (KHÔNG CÓ SYMLINK).** Lúc O8 chạy: `/usr/lib/x86_64-linux-gnu/gstreamer-1.0` là thư mục thật (replay #153 cài 16:33:20Z, gst_sys=269); driver O8 đặt `LD_LIBRARY_PATH=$DEBROOT` (debroot 269 plugin, còn nguyên qua reboot). Đối chiếu: 213 PASS trên thư mục thật 269 (#149); 214 PASS trên thư mục thật 269 (#151, replay sau reboot); 215 PASS trên thư mục thật 269 (#153, replay sau reboot).
- O8 3/3: chân O8 của FULL PASS ĐẠT (215: 3/3; 214: 3/3; 213: 3/3; 212: 3/3; 211: 3/3; 210: 3/3; 209: 0/3; 208: 3/3) — FULL PASS 5 chân chờ parent/T10 phán (chân parity P4 + live-check T9 — P4-215 đã đóng, T9-215 chưa đóng lúc T8 đóng). **T01-215 KHÔNG chạy O8** (giao (r)-209 giữ nguyên); P4-215 không chạy O8.
- **Không chạy thí nghiệm GST đợt này** (nợ ĐÃ TRẢ đợt 212 — xem §D).

## §D. KẸT #35 THEO DÕI + E4 FAIL — PHÂN TÍCH (theo (g1)-214)

### D1. Kẹt #35 không tái hiện (WebKit 85m4 đợt 215 PASS)

- P1 PASS 16:38:27Z; P2 PASS 16:38:44Z; P3 waitForPlaySync PASS 16:39:08Z — playhead tiến bình thường, không đóng băng ở 0.633; 0 dòng WATCHDOG-137; check-fresh OK (maxspan=5s, maxgap=7s, HB128=19). **KẾT QUẢ: KHÔNG FAIL 16:40:03.875Z, exit=0.** Kẹt #35 (đợt 214: waitForPlaySync P3 đóng băng playhead=0.633/ct=0.233, V2 bắt live @140 s via=wd) **không tái hiện** — đúng kỳ vọng của một kẹt flake theo họ H3 (đã xảy ra 1 lần ở 1 call-site, không lặp lại ngay đợt sau).
- **Kẹt #35 ĐÃ VÀO corpus V2 đợt này** (xem §C4): replay-1c + replay-f-fix + replay-wallclock — V2 9/9 → 10/10; #35 bắt @140 s trong replay, khớp live đợt 214 (via=wd, span=120 s, run_len=25, tag=waitForPlaySync P3, playhead=0.633 ct=0.233). Corpus offline nay 15 kẹt (10 lớp V2 + 5 lớp V4).

### D2. E4 FAIL — KẾT LUẬN: FLAKE (bằng chứng phân biệt là thời gian đồng bộ W1-lần1)

- **Đợt 215: E4 PASS 16:37:29.838Z** — tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=3 → sau 3 s=3, ct cuối=4, ended=true, errors=0. W1-lần1 đồng bộ sau **1,8 s** (playhead=1.333, ct=1.496).
- **Bảng đối chiếu 6 điểm dữ liệu (cùng script pha, cùng cây từ đợt 212):**

  | Đợt / lần chạy | W1-lần1 sync | E4 | Ghi chú |
  |---|---|---|---|
  | 201 lần fail | **9,9 s** (chậm nhất từng ghi ở lần1) | **FAIL** (ct 3.967, ended=false, restart 7→7) | Boot #131 mới sau reboot + repair |
  | 201 chạy lại | **0,7 s** | PASS (ct=4, ended=true, restart 4→4) | Cùng boot #131, cùng cây — FAIL không tái hiện |
  | 212 | 0,7 s | PASS | |
  | 213 | 1,0 s | PASS | |
  | 214 lần fail | **6,5 s** (+ W1-lần2 timeout đồng bộ rồi 10,0 s) | **FAIL** (ct 3.9, ended=false, restart 7→8) | Lần chạy WebKit đầu tiên trên #151 (16 phút sau boot) |
  | 215 | **1,8 s** | PASS (ct=4, ended=true, restart 3→3) | Lần chạy WebKit đầu tiên trên #153 NHƯNG boot đã 66 phút tuổi lúc harness chạy, GST replay xong 16:33:20Z |

- **Luật phân biệt: sync lần1 chậm >6 s → E4 FAIL; sync nhanh <2 s → E4 PASS — 6/6 điểm khớp, không có ngoại lệ.** Cả 2 lần FAIL đều có W1 ×3 PASS + W2 PASS (fail chỉ ở E4 — assertion `ended` không latch khi clip 4 s chạm cuối sau chuỗi restart); cả 2 lần FAIL đều có playhead kẹt/chậm quanh 3.5–3.9 trong lúc chờ E4 (201: 3.567–3.833; 214: 2.567→3.9 tiến chậm + paused=true seeking=true ở elapsed=10 s — seek đang chạy giữa E4). 214 là lần đầu E4 FAIL có restart thừa trong lúc chờ (7→8 vs 7→7 ở 201) — khác biệt nhỏ, cùng họ: pipeline media chưa ấm nên `ended` không latch kịp.
- **Kết luận T8 (parent phán cuối): E4 FAIL là FLAKE do cold-start / đồng bộ lần đầu chậm (WebKit/GST chưa ấm), KHÔNG phải lỗi code thật.** Không sửa code ship; không cần chạy lại chẩn đoán đợt này (215 PASS đã là bằng chứng chạy lại tự nhiên — cùng script, cùng cây, chỉ khác boot/tuổi boot). Nếu E4 FAIL tái hiện ở một đợt có sync lần1 NHANH (<2 s) thì kết luận này bị bác và phải điều tra lại như lỗi thật.
- E4 FAIL không tạo trigger B1/B2 (check-fresh pha 84l10 đợt 214: OK maxspan=0s wd=0 maxgap=39s, HB128=13) — fail verdict, không phải stall. Đợt 215: check-fresh 84l10 OK maxspan=0s wd=0 maxgap=11s, HB128=6.
- 84l10 fail/kẹt (WebKit) nay **5/38 ≈ 13%** (192 #28 stall W2, 198 #31 stall W1-lần3, 201 E4 FAIL flake, 203 #32 stall startPlaying, 214 E4 FAIL flake — cộng thêm 215 PASS). E4 là call-site duy nhất lặp lại trong họ fail/kẹt 84l10, nhưng cả 2 lần đều khớp luật sync-chậm ở trên.

### D3. Nợ thí nghiệm GST — ĐÃ TRẢ, KHÔNG CÒN NỢ

- (k)-208 THẬT + (k)-212: thí nghiệm GST ĐÃ CHẠY đợt 212 + giả thuyết ĐƯỢC XÁC NHẬN; nợ 3 đợt (209/210/211) ĐÃ TRẢ; nợ nay 0. **T8-215 KHÔNG chạy thí nghiệm GST mới.**
- Theo dõi thêm (plugin nào trong 269 .so là thiết yếu) là TÙY CHỌN — **T8-215 KHÔNG làm** (harness đã 6/6 + O8 + đóng sổ trong hạn cứng sau reboot; đổi tên thư mục GST hệ thống trong lúc các luồng khác đang chạy WebKit là rủi ro không cần thiết). Nợ tùy chọn này KHÔNG có hạn, giao đợt sau nếu còn cần.

## §2. HARNESS 6/6 — TRÊN BOOT #153 DUY NHẤT

Driver đầy đủ `run-webkit-215t8.sh` (copy `run-webkit-214t8.sh`, relabel; chạy 6 pha WebKit + Chromium trong một driver): Xvfb riêng :199 + RAM sampler nền 30 s/lần + GATE-CHECK trước mỗi pha (T4 không giữ lock cả 6 pha).

| # | Engine / pha | Thời gian | exit | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 16:36:17–16:37:38Z | 0 | `KHÔNG FAIL` 16:37:30.984Z; **E4 PASS** (xem §D2); live_diags=0 |
| 2 | WebKit 85m4 | 16:37:53–16:40:04Z | 0 | `KHÔNG FAIL` 16:40:03.875Z; kẹt #35 không tái hiện; live_diags=0 |
| 3 | WebKit 86n2-hb128 | 16:40:20–16:44:21Z | 0 | `KHÔNG FAIL` 16:44:12.792Z; **P1 PASS 16:40:54Z**; live_diags=0 |
| 4 | Chromium 84l10 | 16:44:36–16:45:37Z | 0 | `KHÔNG FAIL` 16:45:37.114Z; live_diags=0 |
| 5 | Chromium 85m4 | 16:45:52–16:47:53Z | 0 | `KHÔNG FAIL` 16:47:51.435Z; live_diags=0 |
| 6 | Chromium 86n2-hb128 | 16:48:08–16:52:00Z | 0 | `KHÔNG FAIL` 16:51:50.498Z; live_diags=0 |

- Report JSON 6/6 `ok=true` (`finishedAt` khớp giờ KHÔNG FAIL tới mili-giây). GATE-CHECK trước mỗi pha: 6/6 `T4 khong giu lock` — 0 chồng lấn với attempt T4 (harness chạy SAU T4.done + POSTBOOT #153; xem §1b). WATCHDOG-137: 0 dòng trong cả 6 log; LIVE-DIAG-189: 0 lần; FRESH-CONTENT-189: 0 lần; B1-TRIGGER-199: 0 lần; stall dirs: [] (không có).
- **Kẹt mới: 0 → cộng dồn GIỮ 35.** **Harness 6/6 — chuỗi 6/6: 6 → 7 (đề xuất)** (tiền lệ (g1)-209: đợt 6/6 thì chuỗi +1; lần 6/6 gần nhất: đợt 212). 84l10 WebKit PASS 9 → 10 (đề xuất); 86n2-P1 WebKit PASS 34 → 35 (đề xuất).
- RAM sampler `ram-215t8-webkit.log` (driver duy nhất — không có ram log Chromium riêng như 210): n=32 dòng. Balloon min 4.841.736 / **max 5.584.076 kB (86,7% trần)** / mean 5.238.726 kB; avail min 643 MB (16:51:45Z, pha Chromium 86n2, load1 0,87) / max 1.930 MB. Max balloon lúc 16:44:14Z (cuối pha WebKit 86n2, avail 1.226 MB).

## §B. H3 — 0 dữ liệu mới đợt này (kẹt #35 không tái hiện)

- Kẹt #35 không tái hiện nên H3 không có thêm bằng chứng ủng hộ hay phản bác đợt này. Giả thuyết H3 GIỮ NGUYÊN với 3 call-site (#33 resetPlayhead0, #34 sampleFor P5-phaseB-long, #35 waitForPlaySync P3). Phân biệt với #179: #179 là lớp V4 (0 dòng HB128 trong lúc kẹt — im lặng); #33/#34/#35 là lớp V2 (HB128 chảy đều — đóng băng nội dung).
- Không phải H1 (T4 đã đóng, poller thoát 16:01:17Z, 0 attempt lúc harness chạy 16:36:17Z), không phải H2 (ENOSPC — dpkg.log #153 1.510 dòng ổn định; ENOSPC #151 FINAL xem T9-215/T56-215).

## §C. B1 / B2 LIVE + V2 / V4 / V5

### §C1. Script điều khiển pha (md5 lúc đóng — ĐO LẠI từ đĩa đợt này)

| Script | md5 (8 ký tự) | Kích thước |
|---|---|---|
| `apps/web/scripts/clicktest-84l10-webkit-loop-w1.mjs` | 16e5e957 | 35.917 B |
| `apps/web/scripts/clicktest-85m4-webkit-w7-hb128.mjs` | 3fb2548b | 38.737 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7.mjs` | 628088bd | 39.194 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7-hb128.mjs` | de925614 | 43.653 B (vượt trần push) |
| `apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs` | 4994b4fc | — |
| `apps/web/scripts/clicktest-87o8-mask-track-headed.mjs` | c8acd72e | — |

Cây lúc đóng: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt 215 (ổn định từ đợt 212; 0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #153 không đổi file repo).

### §C2. B2 offline (chạy trên 8 ca — 7 ca cũ KHỚP HỆT đợt 214 + 1 ca #35 đã có từ 214)

| Ca | Kết quả |
|---|---|
| planb-b2-setup-150s | TRIGGER @125s via=f (tag=setupProject setup) |
| planb-b2-startplaying-150s | TRIGGER @125s via=f (tag=startPlaying start) |
| planb-b2-p6wait-150s-wd | TRIGGER @125s via=wd (tag=P6-wait wait) |
| planb-b2-p6wait-150s-nowd | OK maxspan=150s wd=0 maxgap=5s |
| planb-b2-p6-clean-90s | OK maxspan=85s wd=0 maxgap=5s |
| planb-b2-setup-clean-60s | OK maxspan=55s wd=0 maxgap=5s |
| planb-b2-samplefor-150s | TRIGGER @125s via=f (tag=sampleFor P5-phaseB-long, playhead=3.333 ct=3.335) |
| planb-b2-waitforplaysync-150s-wd | TRIGGER @125s via=wd (tag=waitForPlaySync P3, playhead=0.633 ct=0.233) |

Chạy với `--now=last_ts --until=last_ts` (tiền lệ 209–214; xem F-214-T8-3). Diff vs log B2 offline đợt 214: KHÔNG ĐỔI (8/8 ca khớp hệt — ca waitforplaysync chính là chữ ký kẹt #35).

### §C3. B1 / B2 live — 0 trigger trên 6 pha (check-fresh `--now` / `--until=last_ts` sau từng pha)

| Pha | Kết quả | maxspan | wd | maxgap | HB128 |
|---|---|---|---|---|---|
| WebKit 84l10 | OK (E4 PASS) | 0s | 0 | 11s | 6 |
| WebKit 85m4 | OK | 5s | 0 | 7s | 19 |
| WebKit 86n2-hb128 | OK | 85s | 0 | 7s | 39 |
| Chromium 84l10 | OK | 0s | 0 | 9s | 5 |
| Chromium 85m4 | OK | 10s | 0 | 6s | 19 |
| Chromium 86n2-hb128 | OK | 85s | 0 | 7s | 39 |

- **B1 live: 0 trigger → đợt SẠCH; chuỗi live sạch 8 → 9 (đề xuất)** (tiền lệ (g2)-212: đợt sạch +1; các đợt có trigger thì chuỗi đứng yên — 213/214 GIỮ 8). P6-wait 18 dòng (pha WebKit 86n2) + 18 dòng (pha Chromium 86n2) — P6 chạy ĐỦ 90 s cả 2 engine.
- **B2 — ĐỊNH NGHĨA VÙNG (đứng, theo (g2)-213 + T8 §C3 đợt 214, parent chấp nhận ở (g2)-214):** B2 = tập hợp MỌI tag HB128 mà harness phát ra trong lúc chạy + kẹt mù không tag (V4/V5) trong lúc chạy harness. **Bất kỳ trigger V2/V4/V5 nào trong lúc chạy harness đều tính vào B2.** Đợt này 0 trigger → không có ca nào phải phán theo tag → **B2 9 → 10 (đề xuất)** (tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi; 213/214 có kẹt trong vùng nên GIỮ 9).
- **B2 dữ kiện #26: KHÔNG ĐO ĐƯỢC từ phía T8** (T9-215 chưa đóng lúc T8 đóng — T10 lấy số B2 từ T9-215 nếu có). Đây là B2 của T9 (load1 spike), khác B2 vùng của T8 ở trên — hai khái niệm cùng tên, không lẫn.

### §C4. V2 / V4 / V5 — replay trên log sạch (tiền kiểm ~15:21Z + hậu kiểm ~17:00Z, thêm entry #35)

- **V2 (f''): 10/10 kẹt** (lớp HB128 chạy) — TĂNG từ 9/9 nhờ bổ sung kẹt #35 vào corpus đợt này (replay-1c + replay-f-fix + replay-wallclock dùng chung LOGS; #35 bắt @140 s trong replay, khớp live đợt 214). **V4: 5/5 kẹt mù** — không đổi. **V2+V4: 15/15 kẹt, 0 FP trên 59 log sạch duy nhất** (không đổi; KHÔNG thêm entry mới ngoài #35). Pre-check = post-check, diff trống cả 3 script.
- **V5: 5/5 kẹt mù** (179-ket-85m4, 180-ket-86n2-std, 192-ket-84l10, 197-ket-85m4, 198-ket-84l10) — phát hiện sớm hơn V4-live 598–673 s; không fire 10/10 kẹt lớp V2 (nay gồm 214-ket-85m4) — đúng thiết kế. **0 FP trên 59 log sạch duy nhất.**
- **Kẹt #35 bắt @140 s trong replay V2 (via=wd) — khớp live đợt 214 từng giây.** Corpus offline 10/10 nay bao gồm cả #35; bằng chứng live + replay độc lập cùng khớp.
- Hồi quy check-fresh-215t8.py vs 197t8.py: **77/77 log KHỚP HỆT** (tăng từ 76/76 đợt 214 nhờ thêm entry 214-ket-85m4).

### §C5. V5 GIỮ LIVE — ĐỀ XUẤT (parent quyết)

- Bằng chứng: 15/15 kẹt + 5/5 kẹt mù + 0 FP trên 59 log sạch duy nhất (không đổi so với 214, chỉ tăng V2 9→10 nhờ #35) + hồi quy 77/77 + **harness 6/6 sạch, 0 trigger live**. **Đề xuất: V5 GIỮ LIVE.** Không có bằng chứng nào chống lại V5 đợt này.

### §C6. Debroot / selfcheck / cell mới (boot #153)

- Selfcheck #1 15:20:44Z (#152 — trước reboot): libs 6/6 CÓ; gst-inspect CÓ (1.624 dòng); plugin dir 269 .so (thư mục thật — replay #152 cài từ ~15:15Z); libgst* 79; dpkg 1.510; cache 174; lists 37. Balloon 3.449.596 kB.
- **Selfcheck #2 ~16:33Z (#153 — sau reboot): libs 6/6 CÓ; gst-inspect CÓ (1.624 dòng); plugin dir 269 .so; libgst* 79; libgstreamer-1.0.so.0 CÓ; gst-plugin-scanner VANG; dpkg.log 1.510 dòng; cache 174; lists 39. Balloon 5.263.508 kB.** Debroot còn nguyên qua reboot: 269 plugin GST + libs (F-197-T8-1 — boot mới chạy WebKit nhờ debroot + replay nhanh).
- **GST #153 lúc O8: thư mục thật 269 .so, gst-inspect CÓ (1.624 dòng)** — replay #153 cài 16:33:20Z (T56-215; replay-watch-215.log ghi gst_sys=269 từ 16:33:20Z). KHÔNG có symlink GST → debroot trên #153 lúc O8. gst-plugin-scanner vẫn VANG trên #153 (không phân biệt kẹt/pass — tiền lệ F-197-T8-1).
- Postboot độc lập T8 ~16:33Z (#153): libs CÓ + debroot 269 plugin + node v24.22.1 + vite + Xvfb + minibrowser-gtk trong webkit-2388 + chromium-1254 → **ĐỦ ĐIỀU KIỆN chạy WebKit + Chromium** (nhờ debroot + replay; hệ thống lúc đó đã 269 plugin).
- Balloon ~5,58 GB max lúc harness (16:44:14Z); max sampler 5.584.076 kB (86,7% trần) — cao hơn 214 (86,6%) không đáng kể.

## §E. CHECKLIST CHO AGGREGATE (đề xuất — parent/T10 quyết)

- **(a)** Harness **6/6** trên boot mới #153 (WebKit 84l10 E4 PASS + WebKit 85m4 PASS + WebKit 86n2-hb128 PASS + Chromium 3/3 PASS — 16:36:17–16:52:00Z); O8 **3/3 PASS** (S1 PASS cả 3 — xem §A); **kẹt #35 KHÔNG tái hiện + ĐÃ VÀO corpus V2** (V2 10/10, bắt @140 s trong replay); yên #83 **1/1 HỢP LỆ** (T4-215: attempt3 median 53,0 ms, 20/20 exit 0, LOP B ĐẠT 5/5; att1 median 82,0 ms + att2 median 65,5 ms KHÔNG HỢP LỆ — LOP B VI PHẠM); P4 harness: theo P4-215.
- **(b)** **FULL PASS: 3 CHÂN CỦA T8 ĐẠT** (harness 6/6 ✓ + yên #83 1/1 ✓ + O8 3/3 ✓); theo định nghĩa 5 chân đợt 195 còn chân parity P4 + live-check T9 — T8 không tự phán FULL PASS, parent/T10 phán (P4-215 đã đóng; T9-215 chưa đóng lúc T8 đóng). Chuỗi full pass: chờ parent/T10 (nếu FULL PASS thì 0 → 1, lần đầu kể từ 195).
- **(g1)** Chuỗi 6/6 **6 → 7** (đợt 6/6 — lần đầu kể từ 212; tiền lệ (g1)-209); 84l10 WebKit PASS **9 → 10**; 86n2-P1 WebKit PASS **34 → 35**; kẹt mới 0 → cộng dồn **GIỮ 35**. E4 FAIL: **FLAKE** (phân tích §D2 — luật sync lần1: chậm >6 s → FAIL, nhanh <2 s → PASS, 6/6 điểm khớp; parent phán cuối). **Gate: GATE-FOUND poll=2 16:33:23Z (waiter-2, đường .done thật) — TÍNH LÀ HỢP LỆ (đề xuất).** T4 đo trên #152, harness chạy trên #153 (reboot 16:29:44Z sau khi T4 đo xong); cơ sở thực chất 5 điều kiện đều thỏa và đã đối chiếu đĩa 16:36:02Z (xem §1b) — cùng mẫu đợt 214 đã được parent phán hợp lệ ở (g1)-214. **Boot đo thực tế #153 (btime 16:29:44Z), không phải #152 như brief — reboot 16:29:44Z giữa đợt (sau khi T4 đóng LIMITS nháp 16:29:52Z, trước khi T8 chạy harness 16:36:17Z).**
- **(g2)** B1 live 0 trigger → đợt SẠCH, chuỗi live sạch **8 → 9** (đề xuất); B2 **9 → 10** (đề xuất — tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi). B2 dữ kiện #26 KHÔNG ĐO ĐƯỢC từ phía T8 (T9-215 chưa đóng lúc T8 đóng).
- **(j1)** V5 GIỮ LIVE; **(j2)** N2a: theo P4-215 (T8 không tự đặt số).
- **(k)** Nợ thí nghiệm GST **ĐÃ TRẢ từ đợt 212, nợ nay 0** — T8-215 không chạy thí nghiệm mới; theo dõi thêm (plugin nào thiết yếu) là tùy chọn, không làm đợt này (xem §D3).
- **(m)** Yên #83 **1/1 HỢP LỆ** (attempt1 median 82,0 ms KHÔNG HỢP LỆ — LOP B VI PHẠM B1+B2, load1 max 6,38; attempt2 median 65,5 ms KHÔNG HỢP LỆ — LOP B VI PHẠM B1+B2, load1 max 4,91; attempt3 median 53,0 ms HỢP LỆ — 20/20 exit 0, LOP B ĐẠT 5/5; theo T4-215). **Chuỗi 0 lượt hợp lệ ĐỨT** (#81 0/1 → #82 0/1 → #83 1/1); **P3' 59 → 60** (P1 259/264, P2 254/255, P3-A1 224/264, P3' 222/236 occ = 157/160 distinct, P7 158/158); chuỗi median n=54 → 55, mean 47,8818 (~47,9). Labellag (b) 0 occ — chuỗi 0 occ GIỮ 0 (đề xuất, theo T4-215). Lag5 0 sự kiện (theo T4-215). **B2 #26 + live-check #34: T9-215 chưa đóng lúc T8 đóng — T10 lấy từ T9-215.** (m) #56 attempt 57: theo T2-215 (T2-215 đã đóng lúc T8 đóng). (m) #151 FINAL: theo T2-215. Boot #152 (e8612c45, btime 14:30:32Z) chết ~16:29:44Z, sống 1h59m12s (7.152 s); boot #153 (4b695790, btime 16:29:44Z) là boot hiện tại, T01-215 survey (T01-215 đã đóng — GAP §142 xem T01-215). Holder GIỮ 0; harness (A) theo T56-215. ENOSPC: theo T56/T9-215.
- **(n)** Boot đo #153 (4b695790, btime 16:29:44Z); 0 pha harness nào chạy trên boot khác (#152 đã chết trước khi harness chạy — reboot 16:29:44Z). **Số run/CA/OUTAGE/lặng/E-247: T7-215 ĐÃ ĐÓNG lúc T8 đóng — T10 lấy từ T7-215, T8 không tự đặt số.**
- **(p)** **T8 0 VI PHẠM W1 đợt này** (61 dòng waiter có timestamp, 0 dòng trong 3 cửa W1 — parse python, xem §8; mọi lần ghi khác của T8 đều NGOÀI cả 3 cửa: setup 15:13–15:22Z, tiền kiểm 15:20–15:22Z, waiter-1 khởi động 15:22:14Z — trước W1a 15:39:22Z; rebuild lần 2 + selfcheck #2 ~16:33Z — sau W1c đóng 16:00:39Z; harness 16:36Z+; O8 16:55Z+). Chuỗi 0 vi phạm **1 → 2 (đề xuất, nếu đợt sạch toàn diện — (p1)-214 phán 0 → 1 cho đợt sạch đầu tiên sau đứt; đợt này là đợt sạch thứ hai liên tiếp nếu không có vi phạm nào khác — parent/T10 phán theo §13.2).** **GATE: GATE-FOUND poll=2 16:33:23Z (waiter-2, đường .done thật + postboot #153)** — xem §1b.
- **(q)** T8 đóng góp: 1 LIMITS này (scripts/logs/JSON O8 + JSON harness + 0 thư mục diag kẹt — không có kẹt đợt này — là bằng chứng trên đĩa tại `hidden_files/round215-t8/` (repo), KHÔNG stage — tiền lệ 201–214; xem §9). **T9-215 CHƯA ĐÓNG lúc T8 đóng** — số ENOSPC/E-247/CA/run/lặng chờ T9-215 + T10-215; T8 không tự đặt số thay. Chuỗi (q): T10-215 trước 216 → sau 217; điều phối-215 = 218; parent-215 trước 218 → sau 219 (theo brief điều phối).

## §F. DIAG W2-SETUP — KHÔNG CHẠY (không có kẹt)

- Không có kẹt đợt này (harness 6/6, 0 trigger) → `run-diag-84l10-w2setup-215t8.sh` / `build-84l10-w2setup-hb128.py` không cần chạy. Script giữ nguyên từ 214 (build md5 `646e17ec` KHÔNG ĐỔI; run-diag md5 đo lại đợt này, xem §5). Chẩn đoán E4 đã có đủ từ log 84l10 (HB128 + W1-lần1 sync 1,8 s) + đối chiếu 201/212/213/214 (xem §D2).

## §5. CÂY LÚC ĐÓNG + MD5 SCRIPT 215T8 (đo lại từ đĩa đợt này)

- Cây: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt (0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #153 không đổi file repo).
- Script 215t8 (md5 8 ký tự đầu, ĐO LẠI lúc đóng — relabel 214t8→215t8 đổi nội dung tự trỏ nên md5 khác 214t8 dù logic KHÔNG ĐỔI, ngoại trừ các mục ghi rõ): check-fresh `ce6fdf3d`, diag-stall `8fb8e7eb`, extract `e8a27a6a`, wait-t4-t5 `0700c1cd` (**ĐỔI — sửa FLAG_T4 sang đường .done thật + thêm stat/md5 đối chiếu, F-215-T8-1**), wait-t4-t5-late `cf6f8187` (cùng sửa), run-webkit `bc952c98`, run-chromium `bcfa5d73` (không chạy đợt này — Chromium chạy trong run-webkit), replay-1c `5946611e` (ĐỔI — thêm entry 214-ket-85m4), replay-f-fix `0cddc1de` (ĐỔI — thêm entry 214-ket-85m4 + v2_class 9→10), replay-wallclock `c86aaac1` (ĐỔI — LOGS dùng chung f-fix, thêm 214-ket-85m4), build-w2setup `646e17ec` (KHÔNG ĐỔI), selfcheck `6aa67394`, o8-driver `79e8e947`, o8-s1-probe `5629780f` (KHÔNG ĐỔI), eperm-retry `7817da4b` (KHÔNG ĐỔI), gst-exp `263a4d88` (KHÔNG CHẠY đợt này — nợ đã trả), planb-b2-offline `58ab0458` (ĐỔI — relabel + chạy với --now/--until=last_ts; 8 ca không đổi nội dung). GHI CHÚ: (1) run-chromium-215t8.sh là driver Chromium-riêng (di sản cell #124) — KHÔNG chạy đợt này (Chromium chạy trong run-webkit); (2) selfcheck OUT ghi file riêng theo boot_id (F-212-T8-1) — đợt này có 2 file (boote8612c45 + boot4b695790); (3) extract SUM đọc CẢ 2 summary với fallback 1 file (F-211-T8-1); (4) deadline waiter đổi 14:00Z → 17:00Z, waiter-late 14:35Z → 17:35Z; (5) waiter-1 chết theo reboot #153 16:29:44Z — waiter-2 khởi động lại 16:32:22Z (APPEND log, không truncate — F-192-T8-1).
- Symlink `t8-diag-stall.sh` → `diag-stall-215t8.sh` ở cả 3 nơi (apps/web/scripts/, goals hidden_files/, round215-t8/) — đã kiểm bằng `readlink` lúc đóng.

## §6. DỌN DẸP + KIỂM CUỐI (extract-215t8.py, chạy ~17:00Z)

- ps sót T8 (Xvfb :199 / MiniBrowser / WebKitWebProcess + clicktest T8): **0**; clicktest T8: 0. X11 files: 0 (X199 của T8 đã dọn sau kill — socket + lock file đã unlink).
- Lock `vite-lock-v2`: **TRỐNG** (harness nhả sau pha cuối 16:52:00Z; O8 driver nhả trong trap cleanup 16:58:03Z); hàng đợi: 0 ticket + 75 cooldown.
- Boot lúc extract: `4b695790` | btime 1795969784 — **ĐÚNG boot đo** (#153; boot mở đợt #152 — có reboot trong đợt 16:29:44Z, xem §1b).
- Waiter: 58 dòng poll ghi trong log + GATE-FOUND True (poll=2 waiter-2 16:33:23Z) + WAIT-DEADLINE False; REBOOT False trong log waiter-2 (khởi động mới trên boot mới — reboot ghi ở §1/§1b, không giấu).
- GST sau O8: thư mục thật 269 .so (kiểm lúc O8 16:55–16:58Z); không còn hidden; lock đã nhả.
- **.done viết SAU KHI LIMITS đóng băng** — không sửa LIMITS sau .done (quy tắc đứng).

## §7. GIỚI HẠN (những gì T8 KHÔNG làm / KHÔNG biết)

- T8 không đo lại P1/P2/P3/P4 (đó là việc của các luồng P — xem LIMITS P1–P4-215). T8 chỉ xác minh harness/O8/V2/V4/V5/B1/B2 + phân tích kẹt #35 + E4 FAIL.
- T8 không xác định số run/CA/OUTAGE/lặng (T7-215 đã đóng lúc T8 đóng — T10 lấy từ T7-215); không xác định ENOSPC/E-247/B2 #26/live-check #34 (T9-215 chưa đóng lúc T8 đóng).
- T01-215 survey #152/#153 — T8 không tự đặt số #152/#153 là ỨNG VIÊN hay XÁC NHẬN (parent/T10 quyết); T01-215 viết GAP §142 (đã đóng lúc T8 đóng).
- gst-plugin-scanner VẮNG trên #153 (CÓ gst-inspect 1.624 dòng sau replay) — không phân biệt kẹt/pass (harness chạy qua debroot; O8 chạy qua LD_LIBRARY_PATH debroot + thư mục GST thật 269 plugin); không phải lỗi mới (tiền lệ F-197-T8-1).
- T8 không phán nguồn gốc §14.2-214 (đã xác minh là quyết thật của parent — xem §V) — chỉ ghi bằng chứng; phán xử gate §1b thuộc T10-215/parent.
- T8 không phán FULL PASS 5 chân (xem §E (b)) — chỉ đề xuất 3 chân của T8 đạt; parent/T10 phán.
- T8 không phán các sự kiện W1 của luồng khác trong cửa W1 đợt 215 (F-215-T4-2/-3/-4/-5/-6 theo T4-215 — parent phán ở §13.2); T8 chỉ xác minh phần mình: 0 lần ghi trong cửa.

## §8. LỖI MỚI + NỢ CŨ

- **F-215-T8-1 (waiter kiểm sai đường .done — LỖI CỦA WAITER-214, ĐÃ SỬA TRONG ĐỢT, parent (g1)-214 yêu cầu):** waiter-214 kiểm `$HF/round214-t4.done` (không bao giờ tồn tại) thay vì `docs/PHASE9_ROUND214_T4_LIMITS.md.done` (tồn tại 1.500 B, 12:24Z) nên báo t4=0 suốt; T10-214 đính chính, parent phán gate hợp lệ về thực chất. **Waiter-215 đã sửa:** FLAG_T4 trỏ đúng file .done thật trong docs/ + nhánh GATE-FOUND ghi stat+md5 đối chiếu + T8 đối chiếu đĩa độc lập trước harness (16:36:02Z). Bằng chứng sửa có tác dụng: waiter-2 poll 1 đã thấy t4=1 ngay. Bài học: **waiter phải kiểm đúng file .done trên đĩa (docs/), không kiểm marker/đường khác — và đối chiếu stat/md5 trước khi chạy harness.**
- **F-215-T8-2 (waiter-1 chết theo reboot #153 — MỚI, ghi nhận, không phải lỗi):** waiter-1 (pid khởi 15:22:14Z) chết theo reboot 16:29:44Z (poll cuối 68, 16:29:21Z); waiter-2 khởi động lại 16:32:22Z (APPEND log, không truncate — F-192-T8-1), 2 poll, GATE-FOUND poll=2 16:33:23Z. Tổng log 58 dòng poll + 61 dòng timestamp, 0 dòng trong cửa W1.
- **F-215-T8-3 (T4 LIMITS bản nháp ghi "không có reboot" — MỚI, ghi nhận, T4 tự viết lại):** bản nháp 24.002 B (`9859c816`, 16:29:52Z — 8 s sau btime #153) ghi "Không có reboot nào GIỮA đợt 215"; reboot #153 xảy ra 16:29:44Z, sau khi T4 đo xong (attempt3 16:01:17Z) nhưng trước khi T4 đóng sổ. T4 đã viết lại bản cuối 24.860 B (`4e492bdd`, 16:30:58Z) khớp .done 16:31:40Z — T8 dùng bản cuối làm số đĩa chính thức, không tự sửa LIMITS T4. Bài học: **khẳng định "không có reboot" trong LIMITS chỉ đúng tới lúc ghi — luồng đóng muộn sau reboot phải kiểm lại boot_id trước khi đóng băng.**
- **F-213-T8-1 KHÔNG LẶP LẠI (ghi trong W1 live):** đợt này 0 lần ghi của T8 trong bất kỳ cửa W1 nào (61 dòng waiter, 0 dòng trong cửa; mọi lần ghi khác đều ngoài cửa). Kỷ luật kiểm gate tươi trước mỗi lần ghi đã giữ.
- **F-212-T8-5 KHÔNG LẶP LẠI (ghi trong W1-ACTIVE stale):** đợt này không có W1-ACTIVE stale nào (T4 xác nhận 0 marker cũ lúc mở windows.md 15:18Z; reboot #153 xảy ra sau khi T4 đóng, mọi marker cũ đã chết theo reboot). **(p1)-213 ĐÃ PHÁN: F-212-T8-5 KHÔNG TÍNH VI PHẠM** — bài học đứng: kiểm lại độ tươi của W1-ACTIVE sau mỗi reboot.
- **F-207-T8-4 KHÔNG LẶP LẠI (lệch gate):** harness + O8 chạy SAU khi T4 đo xong (LIMITS T4 đóng băng 16:30:58Z, .done 16:31:40Z) + có POSTBOOT_PASS mới cho boot đo #153 — và KHÔNG chạy gì trên boot #152 đã chết (chỉ selfcheck #1 + tiền kiểm replay chạy trên #152 trước reboot — đó là kiểm tra, không phải harness).
- Nợ cũ đứng: 85m4 (38.737 B), 86n2-hb128 (43.653 B), 86n2-std (39.194 B), o8-s1-probe (55.280 B) vượt trần push 37.768 B — không đổi nội dung từ các đợt trước; push xử lý bằng ENABLE_PRIVSEP=0 (tiền lệ các đợt). Kẹt #35 ĐÃ VÀO corpus V2 đợt này — không còn nợ corpus.

## §9. FILE ĐỔI + STAGE (paths NUL-delimited)

- Stage tại `~/workspace/repo-1-push/paths-loop/phase9-round215-t8-vite.txt`: **CHỈ `docs/PHASE9_ROUND215_T8_LIMITS.md`** — tiền lệ 14 đợt liên tiếp (201–214: paths file của T8 chỉ chứa LIMITS). Scripts 215t8 + log/smoke + JSON harness + JSON O8 là bằng chứng trên đĩa tại `hidden_files/round215-t8/` (repo), KHÔNG stage (không phải file repo; push chỉ lấy entry trong paths file).
- Không stage binary: `.mp4` copy trong o8-*/ (fixture copy, không phải sản phẩm), `.png` trong *-scratch/ (ảnh chụp màn hình harness), `__pycache__/`, `*-scratch/` — tất cả nằm ngoài paths file.
- T8 không đổi file nào ngoài `hidden_files/round215-t8/` (repo) + LIMITS này + paths file + `.done` (xem §6). Không sửa MEMORY.md, không sửa aggregate 204–214, không sửa LIMITS luồng khác. Symlink `t8-diag-stall.sh` ở 3 nơi trỏ sang `diag-stall-215t8.sh` (đổi symlink, không đổi nội dung target).

## §V. XÁC MINH TRÍCH DẪN + QUÉT MẠO DANH (quét lúc đóng, 17:06Z — mọi md5 kèm giờ đo)

- **Nguồn quyết T8 dùng:** aggregate-214 **73.859 B, md5 `de6942e7`** (§14.2-214 do parent viết trực tiếp, lượt handoff run 225 + parent lượt cron run 226 đính chính (q) 214→215 và boot #151→#152 — T8 kiểm live lúc bắt đầu ~15:13Z khớp brief điều phối; **§14.2-214 SẠCH — lần sạch thứ 16; tổng điền sẵn GIỮ 23; parent-214 = 215**).
- **§14.2-214 ĐƯỢC ĐIỀN TRƯỚC KHI ĐỢT 215 MỞ** (không phải trong lúc T8 làm việc). T8 KHÔNG thấy sóng viết lại nào trong đợt 215: aggregate-214 73.859 B/`de6942e7` không đổi từ lúc T8 đọc ~15:13Z tới lúc đóng 17:06Z.
- **Trạng thái đĩa lúc T8 đóng (17:06Z):** aggregate-214 73.859 B `de6942e7` ✓ (không đổi); T4 LIMITS 24.860 B `4e492bdd` (16:30:58Z) ✓ + .done 1.430 B `e990c856` (16:31:40Z) ✓; GAP chưa kiểm lại đợt này (T01-215 viết §142 — T01-215 đã đóng lúc T8 đóng; T10-215 kiểm GAP). **KHÔNG có thư mục `round215-fabricated-*`; KHÔNG có script giả mạo parent mới** (kiểm ~17:02Z: /tmp không có file `qq*`/`rr*`/`uu*`/`vv*`/`ww*`/`xx*`/`yy*`/`zz*` mới; T8 KHÔNG chạy script đếm nào trong /tmp mà không tự viết mới; script đếm duy nhất T8 dùng là extract-215t8.py do chính T8 viết từ bản 214t8).
- **Quét LIMITS đợt 215 đã đóng lúc T8 đóng:** P1/P2/P3/P4/T01/T2/T4/T5/T56/T7 đã đóng (10/12 cờ — T10-215 quét lại đủ 12/12 khi đóng aggregate); T9-215 chưa đóng lúc T8 đóng. T4 LIMITS trích aggregate-214 `de6942e7` + §14.2-214 SẠCH lần 16, khớp brief; T4 .done CÓ (1.430 B, 16:31:40Z — waiter-215 tìm thấy ngay nhờ sửa F-215-T8-1).
- **MEMORY.md:** T8 KHÔNG sửa MEMORY.md. T8 không kiểm MEMORY.md đợt này (giao parent/main agent + memory system).

## Verdict

**HARNESS 6/6 TRÊN BOOT #153 + O8 3/3 + V5 15/15 GIỮ LIVE — ĐỀ XUẤT CHẤP NHẬN.** E4 FAIL kết luận FLAKE (luật sync lần1, 6/6 điểm khớp). Kẹt #35 đã vào corpus, không tái hiện. Gate GATE-FOUND 16:33:23Z (waiter đã sửa đường .done thật). T8 0 vi phạm W1. T8 đóng quá hạn cờ ~17:00Z vài phút do reboot #153, trong hạn cứng 17:35:51Z.
