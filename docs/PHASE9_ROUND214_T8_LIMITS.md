# PHASE9_ROUND214_T8_LIMITS.md — T8 đợt 214 (harness vite 4/6 + O8 + V5 + kẹt #35, trên boot #151)

**Đợt 214** (mở lượt cron 18:35:51 +07 29/11/2026 = 11:35:51Z, run 225; hạn cờ ~14:00Z, hạn cứng 14:35:51Z 29/11). Đợt thứ 24 theo hướng mới, chủ đề Editing Core — Audio Mixer (tiếp). Nguồn quyết: aggregate-213 `docs/PHASE9_ROUND213_LIMITS.md` (**59.278 B, md5 `c938be81`** — §14.2-213 do parent viết trực tiếp, lượt handoff 18:15 +07 29/11/2026, run 224. **§14.2-213 SẠCH — lần sạch thứ 15; tổng điền sẵn GIỮ 23.** Parent đếm khớp T10-213 từng số, lần thứ 211 liên tiếp). **Boot đo THỰC TẾ #151** (24427582, btime 12:27:25Z — KHÔNG phải #150 như brief, do reboot giữa đợt, xem §1b). **T8 đóng trong hạn cờ** (LIMITS ~13:3xZ).

## §0. KẾT LUẬN LỚN NHẤT

- **HARNESS 4/6 TRÊN MỘT BOOT (#151) — WebKit 84l10 ✗ exit=1 (E4 FAIL) + WebKit 85m4 ✗ exit=124 (kẹt #35 thật) + WebKit 86n2-hb128 ✓ + Chromium 84l10 ✓ + 85m4 ✓ + 86n2-hb128 ✓.** Không pha nào chạy trên boot khác — chuỗi một-boot NGUYÊN VẸN, toàn bộ 6 pha trên #151. **Chuỗi 6/6: GIỮ 6 (không đếm là 6/6 — tiền lệ (g1)-209: đợt không 6/6 thì chuỗi ĐỨNG YÊN, không về 0).** 84l10 WebKit PASS GIỮ 9 (đợt này FAIL, không tăng); 86n2-P1 WebKit PASS 33 → 34 (đề xuất). **Kẹt mới: 1 (#35) → cộng dồn 34 → 35.**
- **KẸT #35 — V2 BẮT LIVE @140 s (via=wd):** WebKit 85m4, waitForPlaySync P3, playhead đóng băng ở 0.633 (ct 0.233) từ 12:48:36Z; WATCHDOG-137 12:49:07Z + probe 1+1 TIMEOUT 30 s 12:49:37Z; B1-TRIGGER-199 @140 s (span 120 s, run_len 25, ts 12:50:12.007Z, poll 12:50:15Z); diag-stall live ×2 (12:50:15Z, 12:54:19Z) + diag bước 4 sau timeout; timeout 900 s → exit=124 13:02:03Z. Renderer SỐNG (WebKitWebProcess RSS 380 MB, MiniBrowser 302 MB lúc watchdog), vite HTTP 200 lúc watchdog → 000 lúc timeout — **chữ ký H3 WebKitGTK treo, cùng họ kẹt #33/#34, khác call-site thứ ba (waitForPlaySync P3 vs sampleFor P5-phaseB-long vs resetPlayhead0).**
- **E4 FAIL (WebKit 84l10, exit=1 — KHÔNG phải kẹt):** W1 3/3 PASS + W2 PASS, chỉ E4 FAIL (tới cuối=false, ct cuối=3.9/4.0, ended=false, restartEndedVideo 7→8). E4 FAIL lần thứ 2 (đợt 201 + 214 — không liên tiếp). 84l10 fail/kẹt nay 5/37 ≈ 14% (4/36 qua đợt 213 — 84l10 PASS cả 10 đợt 204–213 — cộng thêm E4 FAIL đợt này).
- **O8: 3/3 PASS — S1 PASS CẢ 3 LẦN (WebKit ×2 + Chromium ×1), 21/21 mỗi lần, exit=0 (13:19:33Z + 13:20:38Z + 13:21:34Z; DONE 13:21:34Z).** Trên thư mục GST thật 269 .so (replay #151 cài ~12:31Z — lúc selfcheck #2 12:29:46Z hệ thống chỉ có 32 .so + gst-inspect VANG; lúc O8 đã 269 + gst-inspect 1.624 dòng) — KHÔNG symlink.
- **V5 GIỮ LIVE (đề xuất):** V2 9/9 + V4 5/5 = 14/14, 0 FP trên 59 log sạch duy nhất (không đổi); V5 5/5 kẹt mù, 0 FP; hồi quy 76/76; pre = post (diff trống). **Kẹt #34 ĐÃ VÀO corpus V2 đợt này** (replay-1c + replay-f-fix: V2 8/8 → 9/9; #34 bắt @130 s trong replay, khớp live đợt 213). **V2 bắt live kẹt #35 @140 s via=wd — lần bắt live thứ hai liên tiếp (sau #34 đợt 213); corpus offline vẫn 9/9 (kẹt #35 chưa vào corpus — T8-215 bổ sung).**
- **ĐỊNH NGHĨA VÙNG B2 (MỚI — theo (g2)-213, viết rõ tại §C3 để các đợt sau không phải phán lại):** B2 = tập hợp MỌI tag HB128 mà harness phát ra trong lúc chạy (setup, startPlaying, P6-wait, sampleFor <mọi pha>, waitForPlaySync <mọi pha>, và mọi tag HB128 nào khác xuất hiện trong log harness) + kẹt mù không tag (V4/V5) trong lúc chạy harness. **Bất kỳ trigger V2/V4/V5 nào trong lúc chạy harness đều tính vào B2.** Kẹt #35 (tag waitForPlaySync P3 — trong vùng) → **B2 GIỮ 9 (KHÔNG lên 10).** B1 live 1 trigger (kẹt #35) → đợt KHÔNG sạch, chuỗi live sạch GIỮ 8.
- **FULL PASS: KHÔNG CÓ** (harness 4/6 ✗ + yên #82 0/1 ✗ + O8 3/3 ✓; theo định nghĩa 5 chân đợt 195 — đề xuất 3 chân của T8 KHÔNG được chấp nhận, đã phán đợt 212). **Chuỗi GIỮ 0.**
- **Yên #82: 0/1 LƯỢT HỢP LỆ** (attempt1 median 65,0 ms, 20/20 exit 0, LOP B VI PHẠM B2; attempt2 wedged 17/20 exit 3; attempt3 20/20 pass nhưng exit 2 — F-214-T4-3, T4 khuyến nghị fail-closed → 0/1; cách đọc (ii) → 1/2, parent/T10 phán — theo T4 LIMITS 26.502 B, `ea1f80ab`, 12:23Z) — **chuỗi 0 lượt hợp lệ LẶP LẠI LẦN THỨ 2** (#81 0/1 → #82 0/1); **P3' GIỮ 59** (n=54, mean 47,8 — nếu parent chọn (ii) thì n=55, mean ~47,6).
- **RAM balloon max 5.581.516 kB (86,6% trần)**; mean 4.566.258 kB; avail min 488 MB (12:52:47Z, trong lúc kẹt #35, load1 2,84).
- **GATE KHÔNG BAO GIỜ GATE-FOUND (xem §1b — phán xử thuộc parent/T10):** T4.done VẮNG (reboot 12:27:25Z giết T4 trước khi ghi .done — LIMITS T4 đã đóng băng 12:23Z); POSTBOOT #151 CÓ (12:32:55Z, poll=0). Harness chạy trên cơ sở thực chất đã ghi rõ (T4 đo xong 3/3, 0 attempt live, 0 W1 mở, lock TRỐNG, postboot #151=1) — KHÔNG chờ tới deadline waiter 14:00Z vì sẽ không kịp hạn cứng 14:35:51Z.
- **T8 0 LẦN GHI TRONG CỬA W1 đợt này** (92 dòng waiter có timestamp, 0 dòng trong 3 cửa — parse bằng python, xem §8). Bài học F-213-T8-1 đã rút: kiểm gate tươi trước MỌI lệnh ghi.
- **§14.2-213 ĐÃ ĐƯỢC DÙNG LÀM NGUỒN QUYẾT DUY NHẤT** (59.278 B, `c938be81`, SẠCH lần 15 — T8 kiểm live lúc bắt đầu ~11:38Z khớp brief; không có sóng viết lại nào nhắm đợt 214 lúc T8 đóng, xem §V).

## §1. TIMELINE (UTC, giờ ghi trên đĩa)

| Thời điểm | Sự kiện |
|---|---|
| 10:33:17Z | **Boot #150 (73d18d5a) bắt đầu** (btime; #149 chết ~10:33:17Z). |
| 11:35:51Z | Đợt 214 mở (run 225 sched). |
| 11:38–11:42Z | T8 setup: copy + relabel script 213t8→214t8; symlink diag-stall 3 nơi → 214t8; thêm kẹt #34 vào corpus V2 (replay-1c + replay-f-fix). |
| 11:40–11:42Z | Tiền kiểm replay: V2 9/9 + V4 5/5 = 14/14, 0 FP; V5 5/5; hồi quy 76/76; B2 offline 7 ca; rebuild fixture md5 khớp đợt 125 (4/4). |
| 11:42:13Z | Waiter-1 khởi động (deadline 14:00Z). Poll 1: t4=0 postboot=1 (#150). |
| 12:01:54–12:05:32Z | **W1a (attempt1 T4, #150).** Waiter poll im lặng trong cửa (không ghi). |
| 12:07:33–12:12:33Z | **W1b (attempt2 T4, #150).** Waiter poll im lặng trong cửa. |
| 12:12:58–12:16:03Z | **W1c (attempt3 T4, #150).** Waiter poll im lặng trong cửa. |
| 12:23Z | **T4 LIMITS đóng băng** (26.502 B, `ea1f80ab`) — yên #82 0/1 (F-214-T4-3). **.done CHƯA ghi.** |
| 12:27:25Z | **REBOOT GIỮA ĐỢT — boot #150 chết; boot mới 24427582 (#151).** Waiter-1 chết theo reboot (poll cuối 46, 12:27:20Z); T4 chưa kịp ghi .done; T56 watcher-213/214 chết; /tmp fixture mất. |
| 12:29:36Z | Waiter-2 khởi động lại trên #151 (APPEND log, không truncate). Poll 1: t4=0 postboot=0. |
| 12:29:46Z | Selfcheck #2 trên #151: libs 6/6 CÓ; GST hệ thống chỉ 32 .so, gst-inspect VANG (replay chưa chạy); debroot 269 plugin còn nguyên. |
| 12:30:15Z | Rebuild fixture lần 2 (sau reboot): md5 khớp đợt 125 (4/4). |
| ~12:31Z | Replay #151 cài GST hệ thống → 269 .so (T5/T56; T8 kiểm 13:23Z: thư mục thật, gst-inspect 1.624 dòng). |
| 12:32:55Z | **POSTBOOT_PASS #151 ghi** (T56-214, poll=0, replay-day-du; watcher-214 respawn 12:28Z). Waiter poll 5+: postboot=1. |
| 12:43:16Z | **HARNESS BẮT ĐẦU trên #151** (quyết chạy trên cơ sở thực chất — xem §1b; T4.done vẫn vắng; lock TRỐNG; 0 W1 mở). |
| 12:43:20–12:46:38Z | WebKit 84l10 exit=1 (E4 FAIL). |
| 12:46:53–13:02:03Z | WebKit 85m4 exit=124 (**kẹt #35**, V2 bắt live @140 s via=wd). |
| 13:02:18–13:06:21Z | WebKit 86n2-hb128 exit=0 PASS. |
| 13:06:36–13:14:21Z | Chromium 84l10 + 85m4 + 86n2-hb128 exit=0 PASS ×3. **ALL DONE 13:14:21Z — harness 4/6.** |
| 13:18:25–13:21:34Z | **O8 3/3 PASS** (S1 PASS cả 3, 21/21 mỗi lần). O8 DONE 13:21:34Z. |
| ~13:23Z | Hậu kiểm replay (pre = post, diff trống). |
| ~13:24Z | Extract-214t8 chạy xong; waiter-2 dừng (T8 kill sau khi harness xong). |
| ~13:2xZ | T8 đóng LIMITS này (trong hạn cờ ~14:00Z). |

## §1b. GATE + WAITER + REBOOT (parse log, không đếm bằng mắt)

- **Waiter-1 (11:42:13Z–12:27:20Z, boot #150): 46 poll, t4=0 postboot=1 suốt.** Poll trong W1a/W1b/W1c chỉ chạy trong bộ nhớ, không ghi (đúng luật F-203-T8-1): poll 21–24 im lặng trong W1a, poll 27–36 im lặng trong W1b/W1c (suy từ số poll: poll 20 lúc 12:01:16Z → poll 25 lúc 12:06:16Z; poll 26 lúc 12:07:16Z → poll 37 lúc 12:18:18Z). **Chết theo reboot 12:27:25Z** (poll cuối 46 lúc 12:27:20Z, 5 s trước reboot).
- **Waiter-2 (12:29:36Z–13:23:55Z, boot #151): 55 poll, t4=0 postboot=1 từ poll 5 (12:33:37Z).** Tổng log waiter: **92 dòng timestamp, 0 dòng trong 3 cửa W1** (parse python đối chiếu windows.md T4: W1a 12:01:54–12:05:32Z, W1b 12:07:33–12:12:33Z, W1c 12:12:58–12:16:03Z). **GATE-FOUND: KHÔNG BAO GIỜ** (t4=0 suốt — .done vắng). **WAIT-DEADLINE: False** (waiter-2 bị T8 dừng 13:24:51Z sau khi harness xong, trước deadline 14:00Z). **REBOOT: False trong log waiter-2** (khởi động mới trên boot mới nên không ghi dòng `!!! REBOOT` — reboot được ghi rõ ở đây và §1, không giấu).
- **Vì sao T4.done vắng:** T4 LIMITS đóng băng 12:23Z (26.502 B, `ea1f80ab`); reboot 12:27:25Z giết tiến trình/agent T4 trong khoảng 4 phút giữa LIMITS và .done. Không có hoạt động nào của T4 sau 12:22Z (file mới nhất trong round214-t4: windows.md 12:22Z). T4 KHÔNG quay lại sau reboot (tới lúc T8 đóng, ~13:25Z, vẫn không có .done).
- **Cơ sở thực chất để chạy harness 12:43:16Z (T8 quyết, parent/T10 phán cuối):** (1) T4 LIMITS đã đóng băng trên đĩa (yên #82 0/1, ngân sách 3/3 dùng hết, cả 3 attempt trên #150 đã xong — KHÔNG còn attempt live nào có thể chạy); (2) 0 W1 mở (cả 3 cửa đã đóng ngoài, marker đã xóa); (3) vite lock TRỐNG lúc 12:43:04Z (T4 không giữ lock); (4) POSTBOOT #151 = 1 (ghi 12:32:55Z, poll=0, replay-day-du); (5) selfcheck #2 trên #151: libs 6/6 + debroot 269 plugin → đủ điều kiện chạy WebKit + Chromium; (6) chờ tới deadline waiter 14:00Z (thủ tục (i)-143 theo chữ) sẽ KHÔNG kịp hạn cứng 14:35:51Z (harness ~31 phút + O8 ~4 phút + đóng sổ). Tiền lệ (g1)-211: gate postboot + waiter là phương án dự phòng được chấp nhận khi T4 không có cửa hợp lệ — đợt này T4 có verdict đóng băng nhưng thiếu marker .done vì reboot, không phải vì chưa đo.
- **Hệ quả ghi rõ, không giấu:** harness đợt này chạy trên boot #151, KHÁC boot T4 đo (#150). Chuỗi một-boot của HARNESS vẫn nguyên vẹn (cả 6 pha trên #151); chỉ quan hệ "cùng boot với T4" là đứt do reboot sau khi T4 đóng. T10/parent phán xem gate này có tính là hợp lệ không; T8 không tự nhận GATE-FOUND.
- Postboot trên boot #151 = 1 theo đường (a) `round214-t56/POSTBOOT_PASS` chứa boot 24427582 (watcher-214 ghi 12:32:55Z, "replay-day-du", dpkg 1510 dòng). Đường (b) không dùng (gate0wait của T4 chỉ có cho #150, mốc cũ). Cờ cũ #150 lưu POSTBOOT_PASS-73d18d5a.

## §A. O8 — 3/3 PASS, S1 PASS (GST CÓ; T8 là chủ duy nhất, theo (b)-205)

- **O8 3/3 đợt này, cả 3 attempt exit=0, 21/21 pass, 0 fail.** Driver O8 (`o8-driver-214t8.sh`, relabel 213t8→214t8, logic KHÔNG ĐỔI; probe S1 `o8-s1-probe-214t8.mjs` md5 `5629780f` — y hệt 209/210/211/212/213; `eperm-retry.mjs` md5 `7817da4b` — y hệt 209/210/211/212/213) chạy SAU harness (ALL DONE 13:14:21Z), trên boot #151:
  | Attempt | Thời gian | exit | Kết quả |
  |---|---|---|---|
  | WebKit attempt1 | 13:18:26Z | 0 | **PASS: S1** 13:18:44.604Z; 21/21 pass, 0 fail |
  | WebKit attempt2 | 13:19:34Z | 0 | **PASS: S1** 13:19:48.021Z; 21/21 pass, 0 fail |
  | Chromium đối chứng | 13:20:38Z | 0 | **PASS: S1** 13:21:01.412Z; 21/21 pass, 0 fail |
  O8 DONE 13:21:34Z webkit1=0 webkit2=0 chromium=0. JSON stamped 3/3, mỗi file n=21 ok_true=21, bootId 24427582. `FAIL: S1` 0 dòng; `Target crashed` 0 dòng; `HARNESS LỖI` 0 dòng; `PASS: S1` 6 dòng (3 attempt × 2 — log + JSON).
- **S1 PASS 3/3 TRÊN THƯ MỤC GST THẬT 269 .so (KHÔNG CÓ SYMLINK).** Lúc O8 chạy: `/usr/lib/x86_64-linux-gnu/gstreamer-1.0` là thư mục thật (replay #151 cài ~12:31Z, sau selfcheck #2 12:29:46Z ghi 32 .so + gst-inspect VANG; T8 kiểm lại 13:23Z: 269 .so, gst-inspect CÓ 1.624 dòng); driver O8 đặt `LD_LIBRARY_PATH=$DEBROOT` (debroot 269 plugin, còn nguyên qua reboot). Đối chiếu: 213 PASS trên thư mục thật 269 (#149); 214 PASS trên thư mục thật 269 (#151, replay sau reboot).
- O8 3/3: chân O8 của FULL PASS ĐẠT (214: 3/3; 213: 3/3; 212: 3/3; 211: 3/3; 210: 3/3; 209: 0/3; 208: 3/3) — nhưng FULL PASS vẫn KHÔNG CÓ vì harness 4/6 + yên 0/1. **T01-214 KHÔNG chạy O8** (giao (r)-209 giữ nguyên); P4-214 không chạy O8.
- **Không chạy thí nghiệm GST đợt này** (nợ ĐÃ TRẢ đợt 212 — xem §D).

## §D. KẸT #35 (WebKit 85m4) + E4 FAIL (WebKit 84l10)

### D1. Diễn biến kẹt #35 (log `smoke/run-webkit-85m4.log`, driver `run-webkit-214t8.sh`)

- P1 PASS 12:47:09.064Z (element đồng bộ sau 0,7 s, playhead=0.367, ct=1; ép ended → restart 0→1 fired 12:47:12.450Z); P2 PASS 12:47:50.145Z (không restart dư, reset xong 738 ms, extraEvents=[]). **P3 waitForPlaySync đóng băng:** dòng HB128 P3 đầu tiên 12:47:56.948Z đã có playhead=0.233, ct=0.233 (elapsed=5s); playhead nhích 0.233 → 0.633 rồi ĐÓNG BĂNG ở 0.633/ct 0.233 từ elapsed=20s; 168 dòng HB128 waitForPlaySync P3 đều `playhead=0.633 ct=0.233` — playhead KHÔNG TIẾN thêm.
- **WATCHDOG-137 12:49:07.498Z** (evaluate im lặng >60 s tại waitForPlaySync-P3) + diag-stall live (thư mục `stall-waitForPlaySync-P3-1795956547`, devUrl thật `http://127.0.0.1:5490/`); **probe 1+1 TIMEOUT 30 s 12:49:37.504Z** (kênh evaluate kẹt cứng / page JS chết).
- **B1-TRIGGER-199 (V2 f'' live) 12:50:15Z: `TRIGGER elapsed=140s span=120s run_len=25 via=wd run=20s..140s tag=waitForPlaySync P3 playhead=0.633 ct=0.233 ts=2026-11-29T12:50:12.007Z`** + diag-stall live lần 1/2 (12:50:15Z) và lần 2/2 (12:54:19Z — cách nhau 244 s, đúng luật ≥240 s). Via=wd (không phải via=f như #34) vì watchdog đã kích hoạt trước khi span 120 s hoàn thành.
- **Timeout 900 s → exit=124 13:02:03Z** ("KẾT QUẢ: CÓ FAIL", report JSON ok=false, finishedAt 13:01:53.845Z) + diag-stall bước 4 (`stall-webkit-85m4-timeout124-1795957323`, devUrl thật).
- Chẩn đoán lúc watchdog (12:49:07Z): vite HTTP **200** (4,2 ms — vite sống); MiniBrowser RSS 302.520 KB (~295 MB) + WebKitWebProcess RSS 380.056 KB (~371 MB) (còn sống, CPU time 2:08–2:11); load 2,00/4,37/3,21; avail 1.794 MB; Balloon 4.246.968 kB. Lúc timeout: vite HTTP **000** (curl exit 7 — vite chết theo timeout, đúng thiết kế).
- **Kết luận cơ chế: renderer SỐNG, media + kênh evaluate chết — chữ ký H3 WebKitGTK treo, cùng họ kẹt #33 (đợt 204: resetPlayhead0) và #34 (đợt 213: sampleFor P5-phaseB-long), khác call-site thứ ba (waitForPlaySync P3).** Không phải H1 (T4 đã đóng, poller dừng 12:16Z, 0 attempt lúc harness chạy 12:43Z), không phải H2 (ENOSPC — dpkg.log #151 331 dòng lúc selfcheck #2, ổn định; ENOSPC #151 xem T9-214/T56-214).

### D2. E4 FAIL — WebKit 84l10, exit=1 (KHÔNG phải kẹt, KHÔNG trigger)

- W1-lần1/2/3 PASS (restartEndedVideo 0→1→2→3, hạ-cánh-về-target=true cả 3 lần); W2 PASS (playhead cuối=30, tới cuối=true, restart tự nhiên Δ=1, errors=0). **E4 FAIL 12:46:28.579Z** — tới cuối=false, playing cuối=true, restartEndedVideo tại cuối=7 → sau 3 s=8, ct cuối=3.9, ended=false, errors=0 (clip 4 s ở cuối timeline; playhead kẹt 0.767 ~2 s đầu rồi tiến chậm tới 3.9/4.0 nhưng `ended` không bao giờ bật trong lúc chờ).
- Đây là **E4 FAIL lần thứ 2** (đợt 201 ghi "E4 FAIL flake" + đợt này) — không liên tiếp (201 → 214). 84l10 fail/kẹt (WebKit) nay **5/37 ≈ 14%** (4/36 qua đợt 213 — 84l10 PASS cả 10 đợt 204–213; 192 #28 stall W2, 198 #31 stall W1-lần3, 201 E4 FAIL, 203 #32 stall startPlaying, 214 E4 FAIL). Không có mẫu lặp cùng call-site 2 đợt LIÊN TIẾP (E4 lặp sau 13 đợt) — nhưng E4 nay là call-site duy nhất lặp lại trong họ fail/kẹt 84l10 (các call-site khác mỗi cái 1 lần). T8 không tự phán flake hay lỗi thật: bằng chứng (ct 3.9/4.0 sát cuối + 1 restart thừa trong lúc chờ) giống hệt mẫu 201; parent/T10 phán.
- E4 FAIL không tạo trigger B1/B2 (check-fresh pha 84l10: OK maxspan=0s wd=0 maxgap=39s, HB128=13) — fail verdict, không phải stall.

### D3. Nợ thí nghiệm GST — ĐÃ TRẢ, KHÔNG CÒN NỢ

- (k)-208 THẬT + (k)-212: thí nghiệm GST ĐÃ CHẠY đợt 212 + giả thuyết ĐƯỢC XÁC NHẬN; nợ 3 đợt (209/210/211) ĐÃ TRẢ; nợ nay 0. **T8-214 KHÔNG chạy thí nghiệm GST mới.**
- Theo dõi thêm (plugin nào trong 269 .so là thiết yếu) là TÙY CHỌN — **T8-214 KHÔNG làm** (harness đã có kẹt #35 + E4 FAIL cần phân tích + O8 + đóng sổ trong hạn cờ; đổi tên thư mục GST hệ thống trong lúc các luồng khác đang chạy WebKit là rủi ro không cần thiết). Nợ tùy chọn này KHÔNG có hạn, giao đợt sau nếu còn cần.

## §2. HARNESS 4/6 — TRÊN BOOT #151 DUY NHẤT

Driver đầy đủ `run-webkit-214t8.sh` (copy `run-webkit-213t8.sh`, relabel; chạy 6 pha WebKit + Chromium trong một driver): Xvfb riêng :199 + RAM sampler nền 30 s/lần + GATE-CHECK trước mỗi pha (T4 không giữ lock cả 6 pha).

| # | Engine / pha | Thời gian | exit | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 12:43:20–12:46:38Z | 1 | **E4 FAIL** (xem §D2); live_diags=0 |
| 2 | WebKit 85m4 | 12:46:53–13:02:03Z | 124 | **KẸT #35 — TIMEOUT** (xem §D1); live_diags=2 |
| 3 | WebKit 86n2-hb128 | 13:02:18–13:06:21Z | 0 | `KHÔNG FAIL` 13:06:21.205Z; live_diags=0 |
| 4 | Chromium 84l10 | 13:06:36–13:07:47Z | 0 | `KHÔNG FAIL` 13:07:38.346Z; live_diags=0 |
| 5 | Chromium 85m4 | 13:08:02–13:10:13Z | 0 | `KHÔNG FAIL` 13:10:07.435Z; live_diags=0 |
| 6 | Chromium 86n2-hb128 | 13:10:29–13:14:21Z | 0 | `KHÔNG FAIL` 13:14:18.500Z; live_diags=0 |

- Report JSON 4/6 `ok=true` (`finishedAt` khớp giờ KHÔNG FAIL tới mili-giây); l10 WebKit ok=false (finishedAt 12:46:31.626Z); m4 WebKit ok=false (finishedAt 13:01:53.845Z). GATE-CHECK trước mỗi pha: 6/6 `T4 khong giu lock` — 0 chồng lấn với attempt T4 (harness chạy SAU T4.done-vắng-nhưng-LIMITS-đóng-băng + POSTBOOT #151; xem §1b). WATCHDOG-137: 3 dòng trong log 85m4, 0 ở 5 pha còn lại; LIVE-DIAG-189: 0 lần; FRESH-CONTENT-189: 2 lần (cả 2 ở pha 85m4); B1-TRIGGER-199: 1 lần (pha 85m4); stall dirs: 4 (xem §D1).
- **Kẹt mới: 1 (#35) → cộng dồn 34 → 35.** **Harness 4/6 trong một đợt/boot — chuỗi 6/6 GIỮ 6 (đề xuất)** (tiền lệ (g1)-209: đợt 4/6 "KHÔNG đếm là 6/6; chuỗi 6/6 GIỮ 4" — chuỗi đứng yên, không về 0; (g1)-213 giữ nguyên 6 qua đợt 213). Lần 6/6 gần nhất: đợt 212 (#148).
- RAM sampler `ram-214t8-webkit.log` (driver duy nhất — không có ram log Chromium riêng như 210): n=63 dòng. Balloon min 3.040.792 / **max 5.581.516 kB (86,6% trần)** / mean 4.566.258 kB; avail min 488 MB (12:52:47Z, trong lúc kẹt #35, load1 2,84) / max 2.891 MB. Max balloon lúc 13:14:19Z (pha Chromium 86n2 cuối, avail 1.186 MB).

## §B. H3 — 1 dữ liệu mới đợt này (kẹt #35)

- Kẹt #35 khớp H3 (đợt #33): renderer sống + media/evaluate chết + vite HTTP 200 lúc watchdog — cùng họ kẹt #33/#34, khác call-site thứ ba (waitForPlaySync P3). Giả thuyết H3 GIỮ NGUYÊN, thêm 1 mẫu ủng hộ (mẫu thứ 3 có diag live đầy đủ sau #33/#34). Phân biệt với #179: #179 là lớp V4 (0 dòng HB128 trong lúc kẹt — im lặng); #33/#34/#35 là lớp V2 (HB128 chảy đều — đóng băng nội dung). **Họ kẹt H3 nay có 3 call-site khác nhau** (resetPlayhead0, sampleFor P5-phaseB-long, waitForPlaySync P3) — không còn là 1 call-site duy nhất; giả thuyết "treo WebKitGTK" vẫn đứng, nhưng điểm treo di chuyển theo pha.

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

Cây lúc đóng: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt 214 (ổn định từ đợt 212; 0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #151 không đổi file repo).

### §C2. B2 offline (chạy trên 8 ca — 7 ca cũ KHỚP HỆT đợt 213 + 1 ca mới)

| Ca | Kết quả |
|---|---|
| planb-b2-setup-150s | TRIGGER @125s via=f (tag=setupProject setup) |
| planb-b2-startplaying-150s | TRIGGER @125s via=f (tag=startPlaying start) |
| planb-b2-p6wait-150s-wd | TRIGGER @125s via=wd (tag=P6-wait wait) |
| planb-b2-p6wait-150s-nowd | OK maxspan=150s wd=0 maxgap=5s |
| planb-b2-p6-clean-90s | OK maxspan=85s wd=0 maxgap=5s |
| planb-b2-setup-clean-60s | OK maxspan=55s wd=0 maxgap=5s |
| planb-b2-samplefor-150s (MỚI đợt 214) | TRIGGER @125s via=f (tag=sampleFor P5-phaseB-long, playhead=3.333 ct=3.335) |
| planb-b2-waitforplaysync-150s-wd (MỚI đợt 214) | TRIGGER @125s via=wd (tag=waitForPlaySync P3, playhead=0.633 ct=0.233) |

Chạy với `--now=last_ts --until=last_ts` (tiền lệ 209–213; log tổng hợp ghi ngày 2026-11-24 — chạy với now thật thì V5 wallclock bắt artefact vì log "cũ" 5 ngày, không phải FP thật; xem F-214-T8-3). Diff vs log B2 offline đợt 213: chỉ thêm 2 ca mới (samplefor + waitforplaysync); 6 ca cũ KHỚP HỆT.

### §C3. B1 / B2 live — 1 trigger trên 6 pha (check-fresh `--now` / `--until=last_ts` sau từng pha)

| Pha | Kết quả | maxspan | wd | maxgap | HB128 |
|---|---|---|---|---|---|
| WebKit 84l10 | OK (E4 FAIL là fail verdict, không phải stall) | 0s | 0 | 39s | 13 |
| WebKit 85m4 | **TRIGGER** elapsed=140s span=120s run_len=25 via=wd tag=waitForPlaySync P3 | — | 0 | — | 175 |
| WebKit 86n2-hb128 | OK | 85s | 0 | 10s | 39 |
| Chromium 84l10 | OK | 0s | 0 | 10s | 5 |
| Chromium 85m4 | OK | 5s | 0 | 10s | 18 |
| Chromium 86n2-hb128 | OK | 85s | 0 | 10s | 39 |

- **B1 live: 1 trigger (kẹt #35, pha WebKit 85m4) → đợt KHÔNG sạch; chuỗi live sạch GIỮ 8** (tiền lệ T8-204: "B1 live: 1 trigger (kẹt #33) — đợt KHÔNG sạch; chuỗi live sạch GIỮ 0" — chuỗi đứng yên khi có trigger, không về 0). P6-wait 18 dòng (pha WebKit 86n2) + 18 dòng (pha Chromium 86n2); 85m4 có 168 dòng HB128 waitForPlaySync P3 + 4 sampleFor P1-phaseA + 3 sampleFor P2-phaseB, 0 dòng P6-wait — 85m4 kẹt trước P6 (giống #33 ở 204 và #34 ở 213: kẹt trước P6, 0 dòng P6-wait).
- **B2 — ĐỊNH NGHĨA VÙNG (MỚI, theo (g2)-213 — parent phán sampleFor CÓ TÍNH vào B2; T8-214 viết rõ để các đợt sau không phải phán lại):**
  - **Vùng B2 = tập hợp MỌI tag HB128 mà harness phát ra trong lúc chạy.** Danh sách liệt kê (không đóng — tag mới xuất hiện trong log harness tương lai tự động thuộc vùng): `setupProject setup`, `startPlaying start`, `P6-wait wait`, `sampleFor <mọi pha>` (P1-phaseA, P2-phaseB, P3-control, P5-phaseB-long, W2, E4, P6-after-landing, …), `waitForPlaySync <mọi pha>` (P3, …), và mọi tag HB128 nào khác xuất hiện trong log harness.
  - **Kẹt mù không tag (V4/V5 — im lặng, không có dòng HB128 trong lúc kẹt) trong lúc chạy harness CŨNG tính vào B2** (nó là kẹt thật trong lần chạy harness; không có tag không có nghĩa là ngoài vùng).
  - **Bất kỳ trigger V2/V4/V5 nào trong lúc chạy harness đều tính vào B2** — không còn khái niệm "trigger ngoài vùng" đối với harness. Một trigger chỉ KHÔNG tính vào B2 khi nó xảy ra NGOÀI lần chạy harness (ví dụ: log tổng hợp offline, log của luồng khác).
  - **Lý do (nguyên tắc parent (g2)-213):** một kẹt thật trong lần chạy harness không thể loại khỏi chuỗi sạch nếu không có định nghĩa vùng bằng văn bản — và định nghĩa bằng văn bản này CHỌN bao hết, không chừa khe hở theo tag. Các đợt trước phán từng tag (sampleFor đợt 213) là vì chưa có định nghĩa này; từ đợt 214 trở đi, không phán lại theo tag nữa.
  - **Áp dụng đợt 214:** trigger duy nhất (kẹt #35, tag waitForPlaySync P3) thuộc vùng B2 → **B2 GIỮ 9 (KHÔNG lên 10).** Ca B2 offline mới (waitforplaysync-150s-wd, §C2) chứng minh vùng này phát hiện được bằng V2.
  - **Đối chiếu lịch sử theo định nghĩa mới:** #33 (resetPlayhead0, đợt 204) và #34 (sampleFor, đợt 213) đều thuộc vùng B2 theo định nghĩa này — khớp với phán xử đã có (B2 giữ nguyên qua cả hai đợt, không tăng). Định nghĩa mới KHÔNG đổi bất kỳ số B2 nào trong quá khứ; nó chỉ khóa lại để tương lai không phán lại.
- **B2 dữ kiện #25: KHÔNG ĐO ĐƯỢC từ phía T8** (b2watch T9 chưa có số liệu lúc T8 đóng — T9-214 chưa đóng; T10 lấy số B2 từ T9-214 nếu có). Đây là B2 của T9 (load1 spike), khác B2 vùng của T8 ở trên — hai khái niệm cùng tên, không lẫn.

### §C4. V2 / V4 / V5 — replay trên log sạch (tiền kiểm ~11:40Z + hậu kiểm ~13:23Z, KHÔNG thêm entry mới ngoài #34)

- **V2 (f''): 9/9 kẹt** (lớp HB128 chạy) — TĂNG từ 8/8 nhờ bổ sung kẹt #34 vào corpus đợt này (replay-1c + replay-f-fix LOGS + v2_class; #34 bắt @130 s trong replay, khớp live đợt 213). **V4: 5/5 kẹt mù** — không đổi. **V2+V4: 14/14 kẹt, 0 FP trên 59 log sạch duy nhất** (61 entry; 2 cặp trùng 181/182 không đổi; KHÔNG thêm entry mới ngoài #34 — kẹt #35 chưa vào corpus, T8-215 bổ sung). Pre-check = post-check, diff trống cả 3 script.
- **V5: 5/5 kẹt mù** (179-ket-85m4, 180-ket-86n2-std, 192-ket-84l10, 197-ket-85m4, 198-ket-84l10) — phát hiện sớm hơn V4-live 598–673 s; không fire 9/9 kẹt lớp V2 (nay gồm 213-ket-85m4) — đúng thiết kế. **0 FP trên 59 log sạch duy nhất.**
- **V2 BẮT LIVE kẹt #35 @140 s via=wd — lần bắt live thứ hai liên tiếp (sau #34 @130 s via=f đợt 213).** Corpus offline 9/9 không đổi vì #35 chưa vào corpus; bằng chứng live này độc lập với replay.
- Hồi quy check-fresh-214t8.py vs 197t8.py: **76/76 log KHỚP HỆT** (tăng từ 75/75 đợt 213 nhờ thêm entry 213-ket-85m4).

### §C5. V5 GIỮ LIVE — ĐỀ XUẤT (parent quyết)

- Bằng chứng: 14/14 kẹt + 5/5 kẹt mù + 0 FP trên 59 log sạch duy nhất (không đổi so với 213, chỉ tăng V2 8→9 nhờ #34) + hồi quy 76/76 + **V2 bắt live kẹt thật #35 @140 s via=wd**. **Đề xuất: V5 GIỮ LIVE.** Không có bằng chứng nào chống lại V5 đợt này.

### §C6. Debroot / selfcheck / cell mới (boot #151)

- Selfcheck #1 11:40:44Z (#150 — trước reboot): libs 6/6 CÓ; gst-inspect CÓ (1.624 dòng); plugin dir 269 .so (thư mục thật — replay cài từ đợt 211, còn nguyên qua reboot #149/#150); libgst* 79; dpkg 1.510; cache 174; lists 37. Balloon 3.886.404 kB.
- **Selfcheck #2 12:29:46Z (#151 — sau reboot): libs 6/6 CÓ; gst-inspect VANG (gstreamer1.0-tools chưa cài — replay chưa chạy trên #151); plugin dir 32 .so; libgst* 34; libgstreamer-1.0.so.0 CÓ; gst-plugin-scanner VANG; dpkg.log 331 dòng; cache 174; lists 37. Balloon 5.023.804 kB.** Debroot còn nguyên qua reboot: 269 plugin GST + libs (F-197-T8-1 — boot mới chạy WebKit nhờ debroot).
- **GST #151 lúc O8 (kiểm lại 13:23Z): thư mục thật 269 .so, gst-inspect CÓ (1.624 dòng)** — replay #151 cài ~12:31Z (T5/T56; replay-watch-214.log ghi gst_sys=269 từ 12:34:56Z). KHÔNG có symlink GST → debroot trên #151 lúc O8 (khác #144/#145/#146). gst-plugin-scanner vẫn VANG trên #151 (không phân biệt kẹt/pass — tiền lệ F-197-T8-1).
- Postboot độc lập T8 12:29Z (#151): libs CÓ + debroot 269 plugin + node v24.22.1 + vite + Xvfb + minibrowser-gtk trong webkit-2388 + chromium-1254 → **ĐỦ ĐIỀU KIỆN chạy WebKit + Chromium** (nhờ debroot; hệ thống lúc đó chỉ 32 plugin).
- Balloon ~5,58 GB max lúc harness (13:14:19Z); max sampler 5.581.516 kB (86,6% trần) — cao hơn 213 (81,6%).

## §E. CHECKLIST CHO AGGREGATE (đề xuất — parent/T10 quyết)

- **(a)** Harness **4/6** trên boot mới #151 (WebKit 84l10 E4 FAIL exit=1 + WebKit 85m4 kẹt #35 exit=124 — xem §D; 4 pha còn lại exit=0, KHÔNG FAIL — 12:43:20–13:14:21Z); O8 **3/3 PASS** (S1 PASS cả 3 — xem §A); **kẹt #35 V2 bắt live @140 s via=wd**; yên #82 **0/1 HỢP LỆ** (T4-214: attempt1 median 65,0 ms, 20/20 exit 0, LOP B VI PHẠM B2; attempt2 wedged 17/20 exit 3; attempt3 20/20 pass nhưng exit 2 — F-214-T4-3, T4 khuyến nghị fail-closed); P4 harness: theo P4-214.
- **(b)** **FULL PASS: KHÔNG CÓ** (theo định nghĩa 5 chân đợt 195 — harness 4/6 ✗ + yên #82 0/1 ✗; O8 3/3 ✓ là chân duy nhất đạt; live-check #33 chờ T9-214) — **chuỗi GIỮ 0.** Ghi rõ theo (b)-212 đã điền: định nghĩa 5 chân vẫn là chuẩn, không dùng cách đếm 3 chân.
- **(g1)** Chuỗi 6/6 **GIỮ 6** (đợt 4/6 — không đếm là 6/6; tiền lệ (g1)-209); 84l10 WebKit PASS **GIỮ 9** (đợt này FAIL E4, không tăng); 86n2-P1 WebKit PASS **33 → 34** (đề xuất); kẹt mới 1 → cộng dồn **34 → 35**. **Boot đo thực tế #151 (btime 12:27:25Z), không phải #150 như brief — reboot 12:27:25Z giữa đợt (sau khi T4 đóng LIMITS 12:23Z, trước khi T8 chạy harness 12:43:16Z).**
- **(g2)** B1 live 1 trigger → chuỗi live sạch **GIỮ 8** (đợt không sạch; tiền lệ T8-204); B2 theo định nghĩa vùng MỚI (§C3 — bao hết mọi tag HB128 trong lúc chạy harness + kẹt mù): trigger kẹt #35 (waitForPlaySync P3) thuộc vùng → **B2 GIỮ 9 (KHÔNG lên 10)**. B2 dữ kiện #25 KHÔNG ĐO ĐƯỢC từ phía T8 (T9-214 chưa đóng lúc T8 đóng).
- **(j1)** V5 GIỮ LIVE; **(j2)** N2a: theo P4-214 (T8 không tự đặt số).
- **(k)** Nợ thí nghiệm GST **ĐÃ TRẢ từ đợt 212, nợ nay 0** — T8-214 không chạy thí nghiệm mới; theo dõi thêm (plugin nào thiết yếu) là tùy chọn, không làm đợt này (xem §D3).
- **(m)** Yên #82 **0/1 HỢP LỆ** (attempt1 65,0 ms KHÔNG HỢP LỆ — LOP B VI PHẠM B2; attempt2 wedged 17/20; attempt3 20/20 pass nhưng exit 2 — F-214-T4-3, T4 khuyến nghị fail-closed (i) → 0/1, cách đọc (ii) → 1/2 chờ parent/T10 phán); **chuỗi 0 lượt hợp lệ LẶP LẠI LẦN THỨ 2** (#81 0/1 → #82 0/1); **P3' GIỮ 59** (n=54, mean 47,8 — nếu parent chọn (ii) thì n=55, mean ~47,6). Labellag (b) 0 lần — chuỗi 0 VẪN 0 (đề xuất, theo T4-214). Lag5 0 sự kiện (theo T4-214). **B2 #25 + live-check #33: T9-214 chưa đóng lúc T8 đóng — T10 lấy từ T9-214.** (m) #56 attempt 56: theo T2-214. (m) #149/#150 FINAL: theo T2-214 (T8 không tự đặt số). Boot #150 (73d18d5a, btime 10:33:17Z) chết ~12:27:25Z, sống ~1h54m08s; boot #151 (24427582, btime 12:27:25Z) là boot hiện tại, T01-214 survey. Holder GIỮ 0; harness (A) theo T56-214. ENOSPC: theo T56/T9-214.
- **(n)** Boot đo #151 (24427582, btime 12:27:25Z); 0 pha harness nào chạy trên boot khác (#150 đã chết trước khi harness chạy — reboot 12:27:25Z). **Số run/CA/OUTAGE/lặng/E-247: T7-214 + T9-214 CHƯA ĐÓNG lúc T8 đóng — T10 lấy từ T7/T9-214, T8 không tự đặt số.**
- **(p)** **T8 0 VI PHẠM W1 đợt này** (92 dòng waiter có timestamp, 0 dòng trong 3 cửa W1 — parse python, xem §8; mọi lần ghi khác của T8 đều NGOÀI cả 3 cửa: setup 11:38–11:42Z, tiền kiểm 11:40–11:42Z, waiter-1 khởi động 11:42:13Z — trước W1a 12:01:54Z; selfcheck #2 + rebuild lần 2 12:29–12:30Z — sau W1c đóng 12:16:03Z; harness 12:43Z+; O8 13:18Z+). Chuỗi 0 vi phạm GIỮ 0 (đã 0 từ trước). **GATE: KHÔNG GATE-FOUND chính thức** (T4.done vắng do reboot — xem §1b; parent/T10 phán gate có tính hợp lệ không).
- **(q)** T8 đóng góp: 1 LIMITS này (scripts/logs/JSON O8 + JSON harness + 4 thư mục diag kẹt là bằng chứng trên đĩa tại `hidden_files/round214-t8/` (repo), KHÔNG stage — tiền lệ 201–213; xem §9). **T7-214 + T9-214 CHƯA ĐÓNG lúc T8 đóng** — số ENOSPC/E-247/CA/run/lặng chờ T7/T9-214 + T10-214; T8 không tự đặt số thay. Chuỗi (q) ĐÚNG: T10-213 trước 208 → sau 209; parent-213 trước 210 → sau 211 (xem §V — §14.2-213 đã điền).

## §F. DIAG W2-SETUP — KHÔNG CHẠY (kẹt không phải dạng W2-setup)

- Kẹt #35 là kẹt 85m4 tại P3 (waitForPlaySync), KHÔNG phải kẹt W2-setup 84l10 → `run-diag-84l10-w2setup-214t8.sh` / `build-84l10-w2setup-hb128.py` không cần chạy. Script giữ nguyên từ 213 (build md5 `646e17ec` KHÔNG ĐỔI; run-diag md5 đo lại đợt này, xem §5). Chẩn đoán kẹt đã có đủ từ 4 thư mục stall live (watchdog + 2× freshcontent + bước 4 timeout).

## §5. CÂY LÚC ĐÓNG + MD5 SCRIPT 214T8 (đo lại từ đĩa đợt này)

- Cây: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt (0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #151 không đổi file repo).
- Script 214t8 (md5 8 ký tự đầu, ĐO LẠI lúc đóng — relabel 213t8→214t8 đổi nội dung tự trỏ nên md5 khác 213t8 dù logic KHÔNG ĐỔI, ngoại trừ các mục ghi rõ): check-fresh `ff790ce5`, diag-stall `e9a16efb`, extract `f945abad`, wait-t4-t5 `83e6da4c`, wait-t4-t5-late `c6d94a70`, run-webkit `15e6d945`, run-chromium `d8e655e2`, replay-1c `71a483a7` (ĐỔI — thêm entry 213-ket-85m4), replay-f-fix `db90b0b1` (ĐỔI — thêm entry 213-ket-85m4 + v2_class 8→9), replay-wallclock `ec549870`, build-w2setup `646e17ec` (KHÔNG ĐỔI), selfcheck `c22205a3`, o8-driver `449bbcbc`, o8-s1-probe `5629780f` (KHÔNG ĐỔI), eperm-retry `7817da4b` (KHÔNG ĐỔI), gst-exp `ad21a688` (KHÔNG CHẠY đợt này — nợ đã trả), planb-b2-offline `b785f9f5` (MỚI — thêm ca B2-7 sampleFor + B2-8 waitForPlaySync + chạy với --now/--until=last_ts). GHI CHÚ: (1) run-chromium-214t8.sh là driver Chromium-riêng (di sản cell #124) — KHÔNG chạy đợt này (Chromium chạy trong run-webkit); (2) selfcheck OUT ghi file riêng theo boot_id (F-212-T8-1) — đợt này có 2 file (boot73d18d5a + boot24427582); (3) extract SUM đọc CẢ 2 summary với fallback 1 file (F-211-T8-1); (4) deadline waiter đổi 11:00Z → 14:00Z, waiter-late 11:35Z → 14:35Z.
- Symlink `t8-diag-stall.sh` → `diag-stall-214t8.sh` ở cả 3 nơi (apps/web/scripts/, goals hidden_files/, round214-t8/) — đã kiểm bằng `readlink` lúc đóng.

## §6. DỌN DẸP + KIỂM CUỐI (extract-214t8.py, chạy ~13:24Z)

- ps sót T8 (Xvfb :199 / MiniBrowser / WebKitWebProcess + clicktest T8): **0**; clicktest T8: 0. X11 files: 0 (X199 của T8 đã dọn sau kill — socket + lock file đã unlink).
- Lock `vite-lock-v2`: **TRỐNG** (harness nhả sau pha cuối 13:14:21Z; O8 driver nhả trong trap cleanup 13:21:34Z); hàng đợi: 0 ticket + 76 cooldown.
- Boot lúc extract: `24427582` | btime 1795955245 — **ĐÚNG boot đo** (#151; boot mở đợt #150 — có reboot trong đợt 12:27:25Z, xem §1b).
- Waiter: 89 dòng poll ghi trong log + GATE-FOUND False (t4=0 — .done vắng do reboot) + WAIT-DEADLINE False (T8 dừng waiter-2 13:24:51Z sau khi harness xong); REBOOT False trong log waiter-2 (khởi động mới trên boot mới — reboot ghi ở §1/§1b, không giấu).
- GST sau O8: thư mục thật 269 .so (kiểm lại 13:23Z); không còn hidden; lock đã nhả.
- **.done viết SAU KHI LIMITS đóng băng** — không sửa LIMITS sau .done (quy tắc đứng).

## §7. GIỚI HẠN (những gì T8 KHÔNG làm / KHÔNG biết)

- T8 không đo lại P1/P2/P3/P4 (đó là việc của các luồng P — xem LIMITS P1–P4-214). T8 chỉ xác minh harness/O8/V2/V4/V5/B1/B2 + phân tích kẹt #35 + E4 FAIL.
- T8 không xác định số run/CA/OUTAGE/lặng (T7-214 chưa đóng lúc T8 đóng); không xác định ENOSPC/E-247/B2 #25/live-check #33 (T9-214 chưa đóng lúc T8 đóng).
- T01-214 survey #150/#151 — T8 không tự đặt số #150/#151 là ỨNG VIÊN hay XÁC NHẬN (parent/T10 quyết); T01-214 viết GAP §141 sau khi parent phán §14.2-213.
- gst-plugin-scanner VẮNG trên #151 (CÓ gst-inspect 1.624 dòng sau replay) — không phân biệt kẹt/pass (harness chạy qua debroot; O8 chạy qua LD_LIBRARY_PATH debroot + thư mục GST thật 269 plugin); không phải lỗi mới (tiền lệ F-197-T8-1).
- T8 không phán nguồn gốc §14.2-213 (đã xác minh là quyết thật của parent — xem §V) — chỉ ghi bằng chứng; phán xử gate §1b thuộc T10-214/parent.
- T8 không phán E4 FAIL là flake hay lỗi thật (xem §D2) và không phán cách đọc F-214-T4-3 (i)/(ii) (xem §E (m)) — cả hai thuộc parent/T10.

## §8. LỖI MỚI + NỢ CŨ

- **F-214-T8-1 (GATE KHÔNG GATE-FOUND — MỚI, ghi nhận, parent/T10 phán):** T4.done VẮNG do reboot 12:27:25Z giết T4 trước khi ghi .done (LIMITS T4 đóng băng 12:23Z); POSTBOOT #151 CÓ 12:32:55Z. Harness chạy 12:43:16Z trên cơ sở thực chất (xem §1b) thay vì chờ deadline waiter 14:00Z. Không phải lỗi của T8 (không có lần ghi nào trong W1; không chồng lấn attempt T4 — T4 đã đóng hết 3 attempt). Bài học: **khi reboot giết marker .done sau khi LIMITS đã đóng băng, ghi rõ cơ sở thực chất + giờ giấc đầy đủ, không tự nhận GATE-FOUND.**
- **F-214-T8-2 (waiter-1 chết theo reboot — MỚI, ghi nhận, không phải lỗi):** waiter-1 (pid khởi 11:42:13Z) chết theo reboot 12:27:25Z (poll cuối 46, 12:27:20Z); waiter-2 khởi động lại 12:29:36Z (APPEND log, không truncate — F-192-T8-1), 55 poll, dừng bởi T8 13:24:51Z sau khi harness xong. Tổng log 92 dòng timestamp, 0 dòng trong cửa W1.
- **F-214-T8-3 (B2 offline chạy với now thật bắt artefact V5 — MỚI, đã sửa trong đợt):** lần chạy B2 offline đầu (11:40:51Z) cho 3 ca sạch TRIGGER wallclock (silence ~409.000 s) vì log tổng hợp ghi ngày 2026-11-24 còn now thật là 2026-11-29 — artefact phương pháp, không phải FP thật. Đã sửa runner sang `--now=last_ts --until=last_ts` (tiền lệ 209–213) và chạy lại: 8 ca đúng kỳ vọng (5 TRIGGER + 3 OK). Bài học: **log tổng hợp có timestamp cũ PHẢI chạy với --now=last_ts, không bao giờ dùng now thật.**
- **F-213-T8-1 KHÔNG LẶP LẠI (ghi trong W1 live):** đợt này 0 lần ghi của T8 trong bất kỳ cửa W1 nào (92 dòng waiter, 0 dòng trong cửa; mọi lần ghi khác đều ngoài cửa). Kỷ luật kiểm gate tươi trước mỗi lần ghi đã giữ.
- **F-212-T8-5 KHÔNG LẶP LẠI (ghi trong W1-ACTIVE stale):** đợt này không có W1-ACTIVE stale nào (T4 xác nhận 0 marker cũ lúc mở windows.md; reboot #151 xảy ra giữa đợt, mọi marker cũ đã chết theo reboot). **(p1)-213 ĐÃ PHÁN: F-212-T8-5 KHÔNG TÍNH VI PHẠM** — bài học đứng: kiểm lại độ tươi của W1-ACTIVE sau mỗi reboot.
- **F-207-T8-4 KHÔNG LẶP LẠI (lệch gate):** harness + O8 chạy SAU khi T4 đo xong (LIMITS T4 đóng băng 12:23Z) + có POSTBOOT_PASS mới cho boot đo #151 — và KHÔNG chạy gì trên boot #150 đã chết (chỉ selfcheck #1 + tiền kiểm replay chạy trên #150 trước reboot — đó là kiểm tra, không phải harness).
- Nợ cũ đứng: 85m4 (38.737 B), 86n2-hb128 (43.653 B), 86n2-std (39.194 B), o8-s1-probe (55.280 B) vượt trần push 37.768 B — không đổi nội dung từ các đợt trước; push xử lý bằng ENABLE_PRIVSEP=0 (tiền lệ các đợt). Kẹt #35 chưa vào corpus V2/V4 — T8-215 bổ sung entry `214-ket-85m4` vào replay-1c/f-fix/wallclock (kẹt #34 đã bổ sung đợt này).

## §9. FILE ĐỔI + STAGE (paths NUL-delimited)

- Stage tại `~/workspace/repo-1-push/paths-loop/phase9-round214-t8-vite.txt`: **CHỈ `docs/PHASE9_ROUND214_T8_LIMITS.md`** — tiền lệ 13 đợt liên tiếp (201–213: paths file của T8 chỉ chứa LIMITS). Scripts 214t8 + log/smoke + JSON harness + JSON O8 + 4 thư mục diag kẹt là bằng chứng trên đĩa tại `hidden_files/round214-t8/` (repo), KHÔNG stage (không phải file repo; push chỉ lấy entry trong paths file).
- Không stage binary: `.mp4` copy trong o8-*/ (fixture copy, không phải sản phẩm), `.png` trong *-scratch/ (ảnh chụp màn hình harness), `__pycache__/`, `*-scratch/` — tất cả nằm ngoài paths file.
- T8 không đổi file nào ngoài `hidden_files/round214-t8/` (repo) + LIMITS này + paths file + `.done` (xem §6). Không sửa MEMORY.md, không sửa aggregate 204–213, không sửa LIMITS luồng khác. Symlink `t8-diag-stall.sh` ở 3 nơi trỏ sang `diag-stall-214t8.sh` (đổi symlink, không đổi nội dung target).

## §V. XÁC MINH TRÍCH DẪN + QUÉT MẠO DANH (quét lúc đóng, ~13:25Z — mọi md5 kèm giờ đo)

- **Nguồn quyết T8 dùng:** aggregate-213 **59.278 B, md5 `c938be81`** (§14.2-213 do parent viết trực tiếp, lượt handoff 18:15 +07 29/11/2026, run 224 — T8 kiểm live lúc bắt đầu ~11:38Z khớp brief điều phối; **§14.2-213 SẠCH — lần sạch thứ 15; tổng điền sẵn GIỮ 23; parent-213 = 211**).
- **§14.2-213 ĐƯỢC ĐIỀN TRƯỚC KHI ĐỢT 214 MỞ** (không phải trong lúc T8 làm việc — khác đợt 213, khi §14.2-212 được điền 09:04:35Z trong lúc T8 đang chạy). T8 KHÔNG thấy sóng viết lại nào trong đợt 214: aggregate-213 59.278 B/`c938be81` không đổi từ lúc T8 đọc ~11:38Z tới lúc đóng ~13:25Z.
- **Trạng thái đĩa lúc T8 đóng (~13:25Z):** aggregate-213 59.278 B `c938be81` ✓ (không đổi); T4 LIMITS 26.502 B `ea1f80ab` (12:23Z) ✓; GAP chưa kiểm lại đợt này (T01b-214 viết §141 sau khi parent phán §14.2-213 — T8 không tự đặt số GAP). **KHÔNG có thư mục `round214-fabricated-*`; KHÔNG có script giả mạo parent mới** (`qq209*`/`p209z*`/`rr210*`/`uu211*`/`vv212*`/`ww213*` trong /tmp — kiểm 13:25Z: chỉ còn file đếm của các đợt trước do parent/T10/coordinator để lại, T8 KHÔNG chạy script đếm nào trong /tmp mà không tự viết mới; script đếm duy nhất T8 dùng là extract-214t8.py do chính T8 viết từ bản 213t8).
- **Quét LIMITS đợt 214 đã đóng lúc T8 đóng:** `docs/PHASE9_ROUND214_T4_LIMITS.md` (26.502 B, md5 `ea1f80ab`, 12:23Z — T4 trích aggregate-213 `c938be81` + §14.2-213 SẠCH lần 15, khớp brief; T4.done VẮNG do reboot — xem §1b). Các luồng khác (P1/P2/P3/P4/T01/T2/T5/T56/T7/T9) chưa đóng lúc T8 đóng — T10-214 quét lại đủ 13/13 khi đóng aggregate.
- **MEMORY.md:** T8 KHÔNG sửa MEMORY.md. T8 không kiểm MEMORY.md đợt này (giao parent/main agent + memory system).
