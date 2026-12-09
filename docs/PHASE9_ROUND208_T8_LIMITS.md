# PHASE9_ROUND208_T8_LIMITS.md — T8 đợt 208 (harness vite + CHỦ DUY NHẤT CHẠY O8 + chẩn đoán S1 FAIL)

**Đợt 208** (mở lượt cron 00:35:51 +07 29/11/2026 = 17:35:51Z, run 219 theo giao (r)-207 — T7-208 xác định số run theo đĩa; hạn cờ ~20:00Z, hạn cứng 20:35:51Z). Đợt thứ 18 theo hướng mới (lệnh user 15:03 25/11), chủ đề Editing Core — preview/render parity. Nguồn quyết duy nhất: aggregate 207 THẬT `docs/PHASE9_ROUND207_LIMITS.md` (99.166 B, md5 `ff28ed36ab97a8ecde3233acc1b870b1`, §14.2 parent 25 quyết (a)–(s), SẠCH lần thứ mười một). KHÔNG trích bản giả aggregate 204 (57.310 B, md5 `140c0a53`).

**REBOOT GIỮA ĐỢT — boot đổi #141 → #142:** boot lúc mở đợt là #141 (`77a13500`, btime 16:21:32Z, đã XÁC NHẬN ở (e)-207, marker 90). **Reboot 18:27:55Z** giữa đợt → boot mới `dca512b6-453d-4afb-9fa0-53e056e2bd01` (**#142 ỨNG VIÊN** — T01-208 xác nhận số hiệu; T01-208 đã đóng .done TRƯỚC reboot nên chỉ survey #141). **Harness + O8 đợt này chạy TRÊN BOOT MỚI #142 duy nhất** (không phải #141). Mọi số đo tiền kiểm (selfcheck #1, replay, B2 offline) chạy trên #141 TRƯỚC reboot — ghi rõ, không gộp. Nhiệm vụ (r)-207 (11) yêu cầu harness "trên boot mới #141" — boot đó đã kết thúc giữa đợt; T8 chạy trên boot mới nhất #142 thay thế (ghi rõ để parent/T10 phán).

## §0. KẾT LUẬN LỚN NHẤT

- **HARNESS 6/6 trên boot mới #142 — lần thứ 4 liên tiếp (205 + 206 + 207 + 208).** WebKit 84l10 + 85m4 + 86n2-hb128 và Chromium 3/3, tất cả exit=0, `KHÔNG FAIL`, live_diags=0. 86n2-P1 PASS cả 2 engine (WebKit 19:22:49.445Z; Chromium 19:31:39.509Z). P6-wait 19 dòng WebKit / 18 dòng Chromium. **Đề xuất chuỗi: 84l10 PASS 4 → 5; 86n2-P1 PASS 28 → 29.**
- **O8: 3/3 — S1 FAIL KHÔNG TÁI HIỆN.** WebKit attempt1 + attempt2 đều **21/21 PASS, S1 PASS** (mouse click lần 2, att1 19:36:16.235Z, att2 19:37:18.748Z), exit=0 cả hai; Chromium 21/21 PASS, exit=0. **Chân O8 của FULL PASS ĐẠT đợt này.** Probe S1 KHÔNG chạy (attempt1 PASS → driver bỏ qua probe theo thiết kế — xem §A).
- **CHẨN ĐOÁN S1 FAIL (F-207-T8-6 — phán cuối của T8): môi trường, không phải code.** Cùng code O8 (md5 `4994b4fc`), cùng cây `ccaf93b2`: đợt 207 trên #141 (lib hệ thống 6/6 THIẾU, GST 0 plugin) S1 FAIL cả 2 attempt + Target crashed; đợt này trên #142 (lib hệ thống 6/6 CÓ, GST 32 file .so) S1 PASS cả 2 attempt + 0 crash. Nghi phạm mạnh nhất: O8-WebKit là luồng WebKit DUY NHẤT hardcode `GST_PLUGIN_SYSTEM_PATH` về thư mục hệ thống (trống trên #141). (b) label vắng nay bị bác mạnh (cùng label/page PASS 2 lần WebKit + 1 lần Chromium trên #142); (a) renderer chết trên #141 vẫn là cơ chế có khả năng nhất nhưng KHÔNG còn cần phân biệt bằng probe — S1 đã PASS. Thí nghiệm biến-đơn GST=DEBROOT_GST (đề xuất T4 §9) KHÔNG chạy: đối chứng tự nhiên (đổi boot) đã biến đúng biến môi trường đó; không còn FAIL để cô lập.
- **V5 GIỮ LIVE (đề xuất):** V2 8/8 + V4 5/5 = 13/13 kẹt, 0 FP trên 58 log sạch duy nhất (60 entry, thêm 208-sach-85m4); V5 5/5 kẹt mù, 0 FP; hồi quy check-fresh 74/74 log KHỚP HỆT (pre 73/73 → post 74/74).
- **B1 live 0 trigger → chuỗi sạch 3 → 4 (đề xuất); B2 vùng mới 0 trigger → chuỗi sạch 4 → 5 (đề xuất); B2 dữ kiện #20:** W1a 23 / W1b 21 / W1c 0 spike; KHÔNG CÓ W1 HỢP LỆ (T4-208). P4 harness **55/56 ĐẠT** (chỉ N2a, lần CHƯA thứ 12, mẫu số 56 vì thêm case mới N12b).
- **FULL PASS KHÔNG CÓ** (harness 6/6 ✓ + yên #76 0/3 ✗ + O8 3/3 ✓) → chuỗi GIỮ 0. **Kẹt harness mới 0** → cộng dồn GIỮ 33.
- **RAM balloon max 6.043.868 kB (93,8% trần)**; mean 4.752.363 kB; avail min 527 MB (lúc harness bắt đầu 19:17:36Z avail 526 MB).
- **T8 0 vi phạm** (waiter 0 dòng thật trong W1 — parse log + T4-208 xác nhận độc lập; harness/O8 chạy SAU T4.done + GATE-FOUND hình thức). **F-207-T8-4 ĐÃ SỬA:** harness chạy 19:17:36Z SAU GATE-FOUND poll=48 lúc 19:17:14Z (t4=OK, postboot đường (a)) — lần này có gate hình thức trên boot mới, không lệch như đợt 207.
- T8 đóng trong hạn cứng 20:35:51Z (hạn cờ ~20:00Z trễ do reboot giữa đợt + T4 gate0wait dài + T4.done muộn 19:17Z).

## §1. TIMELINE (UTC, giờ ghi trên đĩa — không suy đoán)

| Thời điểm | Sự kiện |
|---|---|
| 17:35:51Z | Đợt 208 mở (run 219, lượt cron 00:35 +07). Boot #141 đang chạy từ 16:21:32Z. |
| 18:14–18:18Z | T8 khởi động: copy working dir round207-t8 → round208-t8, relabel 207t8→208t8 (giữ nguyên 2 dòng corpus trỏ round207-t8 — tránh F-207-T8-1); sửa probe S1 (copy `eperm-retry.mjs` + sửa ROOT `../../..`→`../..` — F-207-T8-5/F-208-T8-3); cập nhật waiter cho đợt 208 (deadline 20:00Z, thư mục round208-*); symlink `t8-diag-stall.sh` cập nhật cả 3 nơi → `diag-stall-208t8.sh`; dọn smoke/O8/scratch cũ (log 207 KHÔNG mang sang). |
| 18:18:43Z | Selfcheck #1 (boot #141): libs 6/6 THIẾU; gst-inspect VẮNG; plugin dir 269 (debroot); libgst* 0; dpkg.log 2; cache 0; lists 3; scanner VẮNG. Balloon 5.185.116 kB. Cây: preview ccaf93b2, media ac89aeb2, vite.config ee80d093, psola c31e0b52 — KHỚP lúc đóng 207. |
| 18:19–18:22Z | Tiền kiểm replay (trên #141): V2 8/8 + V4 5/5 = 13/13, 0 FP trên 57 log sạch duy nhất; V5 5/5, 0 FP; hồi quy 73/73; B2 offline 6 ca KHỚP HỆT 207 (diff trống). |
| 18:22:36Z | Waiter khởi động (setsid, 1 phiên). T4-208 lúc này đang gate0wait trên #141. |
| 18:27:55Z | **REBOOT — boot mới dca512b6 (#142 ứng viên).** Waiter T8 chết theo reboot (poll cuối 6 lúc 18:27:39Z — F-208-T8-2); poller T4 chết theo reboot (13 poll trên #141, 0 attempt — F-208-T4-5). Cell mới: lib hệ thống 6/6 CÓ (xem selfcheck #2). |
| 18:30:08Z | Waiter KHỞI ĐỘNG LẠI (setsid; log APPEND, không truncate — F-192-T8-1) trên boot mới. |
| 18:32:04Z | Selfcheck #2 (boot mới): libs hệ thống 6/6 CÓ; gst-inspect VẮNG; plugin dir 32 file .so; libgst* 75; dpkg.log 539; cache 57; lists 39. Balloon 3.864.576 kB. |
| 18:32:28Z | Postboot độc lập T8 trên boot mới: 6/6 lib CÓ (ldconfig + thư mục) + minibrowser-gtk + chromium-1254 + node v24.22.1 + vite + Xvfb → **ĐỦ ĐIỀU KIỆN chạy WebKit (qua lib hệ thống, không cần debroot) + Chromium (bundle)**. |
| 18:32–18:33Z | Rebuild fixture trên boot mới (reboot xóa /tmp): exit=0, hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549` — KHỚP đợt 125. |
| 18:37:13Z | POSTBOOT_PASS #142 do watcher-208 ghi (đường (a) — xem §1b). |
| 18:42:14Z | T4 gate mở, attempt1-dca512b6 (W1a 18:42:14–18:45:23Z, 17/20 WEDGED). |
| 18:49:03Z | Attempt2-dca512b6 (W1b 18:49:03–18:52:53Z, 20/20). |
| 18:55:45Z | Attempt3-dca512b6 (W1c 18:55:45–18:59:29Z, 20/20). Cả 3 attempt 0 lượt hợp lệ (xem §5 T4). |
| 19:00:03Z | Poller T4 thoát (đã hết 3 attempt). |
| 19:16Z | **T4 LIMITS viết** (33.360 B, md5 `78abc914`); **19:17Z T4.done viết** (yên #76 0/3, live #27 KHÔNG ĐẠT). |
| 19:17:14Z | **GATE-FOUND poll=48** (t4=OK, postboot đường (a) round208-t56/POSTBOOT_PASS, t4attempt=no-lock) — gate hình thức trên boot mới. |
| 19:17:36Z | Harness bắt đầu (SAU GATE-FOUND); **ALL DONE 19:34:57Z** (ec webkit 0/0/0, chromium 0/0/0). |
| 19:35:58Z | O8 bắt đầu; **DONE 19:39:04Z** (webkit1=0, webkit2=0, chromium=0). |
| 19:39:34Z | Hậu kiểm replay xong: V2+V4 13/13, 0 FP trên 58 log sạch; V5 5/5, 0 FP; hồi quy 74/74. |
| 19:39:46Z | `extract-208t8.py` chạy xong (xem §6). |
| ~19:5xZ | LIMITS này viết (cột mốc đóng cờ; đã cập nhật §E theo T4/P4-208; T7/T9-208 CHƯA đóng lúc T8 đóng — xem §E (n)/(q)). |

## §1b. GATE + WAITER (parse log, không đếm bằng mắt)

- Waiter log `smoke/wait-t4-t5.log`: **2 phiên, 61 dòng** (phiên 1: poll 1–6 trên #141, 7 dòng = wait-start + 6 poll; phiên 2 sau reboot: 54 dòng = 36 poll ghi + 18 dòng khác (header khởi động lại + wait-start + GATE-FOUND + 15 dòng nội dung `.done` do waiter cat vào — 11 poll bỏ qua im lặng trong W1 ghi 0 dòng). **GATE-FOUND poll=48 19:17:14Z** — `poll=48` là biến đếm `i` của phiên 2 (bắt đầu lại từ 1 sau reboot; tăng cả khi bỏ qua im lặng trong W1: 36 ghi + 11 bỏ qua + 1 lần GATE-FOUND = 48). Tổng 2 phiên = 54 lần poll (6 + 48). Ghi rõ để parent/T10 không nhầm.
- **T8 waiter: 0 dòng thật trong W1** — parse 46 dòng waiter thật (loại 15 dòng nội dung `.done` do waiter cat vào log lúc GATE-FOUND — trong đó có 1 dòng nhắc timestamp 18:44:10Z của F-208-T4-2, KHÔNG phải dòng poll) đối chiếu 3 cửa sổ windows.md (W1a 18:42:14–18:45:23Z; W1b 18:49:03–18:52:53Z; W1c 18:55:45–18:59:29Z): **0 dòng trong cửa sổ**. T4-208 xác nhận độc lập trong LIMITS ("T8 waiter: 0 dòng trong W1"). Đây là điều kiện cần để "0 vi phạm" ở (p).
- 11 poll bỏ qua im lặng (phiên 2): poll 14–16 (W1a), 20–23 (W1b), 27–30 (W1c) — cả 11 đều nằm trong cửa sổ W1 theo windows.md (F-203-T8-1: waiter chỉ poll trong bộ nhớ khi W1-ACTIVE mở, không ghi file).
- **F-208-T8-2 (reboot giết waiter — tái hiện F-207-T8-3):** waiter T8 (setsid, pid 289931) chết theo reboot 18:27:55Z — poll cuối 6 lúc 18:27:39Z; T8 phát hiện nhờ lần kiểm sau reboot (ps trống) và khởi động lại 18:30:08Z (log APPEND). Bài học đứng: sau reboot, kiểm waiter còn sống không — đừng tưởng setsid là sống sót.
- **Postboot trên boot mới = 1 theo CẢ HAI đường:** đường (a) `round208-t56/POSTBOOT_PASS` chứa `boot dca512b6-... (btime 2026-11-28 18:27:55Z; watcher-208) — replay-day-du: dpkg 1510 dòng; cache 174 .deb; lists 39; postboot PASS poll0 độc lập exit 0 lúc 2026-11-28T18:37:13Z`; đường (b) log gate0wait mới nhất của T4 (`postboot-t4-208-gate0wait-13.log`) ghi `KET LUAN: DU DIEU KIEN chay WebKit (boot 2026-11-28 18:27:55)` + GST đủ isomp4/libav (269 plugin qua symlink debroot lúc đó). Waiter ghi postboot=1 từ poll 11 (18:40:09Z).
- **F-207-T8-4 ĐÃ SỬA:** harness chạy SAU GATE-FOUND hình thức (19:17:14Z, t4=OK + postboot đường (a)) — không lặp lệch gate đợt 207. Căn cứ chạy đầy đủ: (i) T4.done đã có 19:17Z; (ii) không có W1-ACTIVE nào (kiểm cả hai đường ngay trước khi chạy); (iii) postboot độc lập T8 18:32:28Z xác nhận đủ điều kiện chạy trên boot mới; (iv) waiter ở trạng thái GATE-FOUND, không phải WAIT-DEADLINE.
- Gate0 T4 chậm: poller T4 chạy 18:32:24Z–18:42:14Z (~10 phút trên boot mới) mới mở cửa — nguyên nhân: gate A đòi load1<2 VÀ load5<2 VÀ RAM≥1.024 MB; load5 kẹt 2,05–2,49 (P/T56 chạy vite/harness (A) song song) tới 18:42:14Z mới đủ. KHÔNG phải lỗi T8. Trên #141, poller cũ 13 poll 18:18–18:28Z, 0 attempt (load1<2: 0/13, load5<2: 0/13).

## §A. O8 — 3/3 (T8 là chủ duy nhất, theo (b)-205)

| Attempt | Thời gian | Kết quả | JSON |
|---|---|---|---|
| WebKit attempt1 | 19:35:59–19:37:04Z, exit=0 | **21/21 PASS, S1 PASS** | `o8-webkit/o8w-clicktest-report-2026-11-28T19-35-59-dca512b6-pid50065.json` (10.356 B; 21 results, 21 ok) |
| WebKit attempt2 | 19:37:05–19:38:07Z, exit=0 | **21/21 PASS, S1 PASS** | `o8-webkit/o8w-clicktest-report-2026-11-28T19-37-05-dca512b6-pid50548.json` (10.356 B; 21 results, 21 ok) |
| Chromium | 19:38:08–19:39:04Z, exit=0 | **21/21 pass** | `o8-chromium/o8-clicktest-report-2026-11-28T19-38-08-dca512b6-pid51042.json` (12.473 B; 21 results, 21 ok) |

- **S1 PASS cả 2 attempt WebKit:** att1 `PASS: S1 tắt auto-proxy trước khi import (setup, WebKit) — checked=true → false, Playwright mouse click lần 2` (19:36:16.235Z); att2 y hệt (19:37:18.748Z). Chromium S1 PASS 19:38:31.895Z (CDP mouse click lần 2). `HARNESS LỖI` 0 dòng; `Target crashed` 0 dòng; `PAGE-CRASH` 0 dòng; WATCHDOG-137 0 dòng. `O8 DONE 2026-11-28T19:39:04Z webkit1=0 webkit2=0 chromium=0`.
- **S1 FAIL đợt 207 KHÔNG tái hiện — chẩn đoán (F-207-T8-6, phán cuối):** cùng code O8 (md5 `4994b4fc`/`c8acd72e`, không đổi), cùng cây `ccaf93b2`, cùng cell 1,5 CPU chia sẻ; chỉ khác boot/môi trường hệ thống. Đối chiếu: 207 trên #141 — lib hệ thống 6/6 THIẾU, GST plugin dir 0 file .so, `/usr/lib/x86_64-linux-gnu/gstreamer-1.0` không tồn tại lúc O8 chạy → S1 FAIL cả 2 attempt (67 ms sau S0 PASS) + `Target crashed` khi import. 208 trên #142 — lib hệ thống 6/6 CÓ (selfcheck #2 18:32:04Z), GST plugin dir 32 file .so, dpkg.log 539 dòng (apt replay đã chạy) → S1 PASS cả 2 attempt, 0 crash. **Nghi phạm môi trường mạnh nhất: `GST_PLUGIN_SYSTEM_PATH` hardcode trong script O8** (`clicktest-87o8-mask-track-webkit.mjs:355` — trỏ `/usr/lib/x86_64-linux-gnu/gstreamer-1.0`, thư mục hệ thống) trong khi harness WebKit trỏ `GST_PLUGIN_SYSTEM_PATH`/`GST_PLUGIN_PATH` về `DEBROOT_GST` (269 plugin) — O8 là luồng WebKit DUY NHẤT dùng đường hệ thống. (b) label/checkbox vắng khỏi DOM nay bị bác mạnh: cùng label "Tự tạo proxy" + cùng page PASS 2 lần WebKit + 1 lần Chromium trên #142, và Chromium đã PASS cả trên #141. (a) renderer chết trên #141 vẫn là cơ chế khả dĩ nhất (S0 evaluate OK rồi 67 ms sau S1 evaluate null + Target crashed ngay sau, lặp y hệt 2 attempt) nhưng không còn cần probe phân biệt — S1 đã PASS trên môi trường đủ lib.
- **Probe S1 KHÔNG chạy đợt này (theo thiết kế driver):** driver chỉ chạy probe khi attempt1 FAIL (`EC_W1 != 0`); attempt1 PASS (exit=0) nên bỏ qua probe, chạy attempt2 xác nhận. Probe đã SỬA XONG (F-207-T8-5 — xem §8): `eperm-retry.mjs` đã copy đúng vị trí trong round dir (md5 `7817da4b`) + sửa ROOT `../../..`→`../..` (F-208-T8-3) — `node --check` OK; probe CHƯA được thực thi (không có FAIL để kích hoạt) nên tính chạy được của nó vẫn là "sửa xong, chưa kiểm chứng bằng chạy thật" — ghi rõ, không mạo nhận đã test.
- **Thí nghiệm biến-đơn GST (đề xuất T4 §9) KHÔNG chạy:** T4 đề xuất chạy O8-WebKit với `GST_PLUGIN_SYSTEM_PATH=DEBROOT_GST` để cô lập nghi phạm; T8 không chạy vì (i) đối chứng tự nhiên đã biến đúng biến đó (boot #141 GST trống → #142 GST đủ, cùng code) và S1 đổi FAIL→PASS theo đúng hướng giả thuyết; (ii) không còn FAIL để cô lập trên #142 (chạy biến-đơn trên boot đã PASS không cho thêm thông tin); (iii) hạn cứng không cho phép thêm lượt O8 (~2–3 phút/lượt nhưng phải chờ lock + viết log). Nếu S1 FAIL tái hiện ở đợt sau trên boot thiếu lib, chạy biến-đơn đó ngay.
- **So sánh môi trường O8 vs harness (đối chiếu code, đã xác minh):** cùng Playwright `webkit.launch({headless:false})` v27.2 từ `/home/hatch/scratch-round63-r4/node_modules/playwright-core`, cùng cây. Khác nhau: (i) **GST: O8 = hệ thống (hardcode, không set GST_PLUGIN_PATH) — harness = DEBROOT_GST**; (ii) DISPLAY :189 (O8, Xvfb do node spawn) vs :199 (harness, Xvfb do shell spawn); (iii) bridge :8861–8869 chỉ O8 có (vite + bridge OK, S0 evaluate OK — khó là nguyên nhân); (iv) chỉ O8 làm toggleCheckboxTo + setInputFiles. DISPLAY/bridge đã bị loại trừ thực nghiệm: harness WebKit 6/6 PASS trên :199 không bridge; O8 WebKit 21/21 PASS trên :189 có bridge — cả hai đường đều PASS khi lib đủ.
- O8 3/3: chân O8 của FULL PASS ĐẠT (207: 1/3; 206: 3/3; 205: không ai chạy; 204: 2/3). **T01-208 KHÔNG chạy O8** (giao (r)-207 (11) giữ nguyên); P4-208 không chạy O8.

## §2. HARNESS — 6/6 TRÊN BOOT MỚI #142 DUY NHẤT

| # | Engine / pha | Thời gian | exit | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 19:17:40–19:19:11Z | 0 | `KHÔNG FAIL` 19:19:03.681Z; live_diags=0 |
| 2 | WebKit 85m4 | 19:19:27–19:21:49Z | 0 | P1 PASS 19:20:06.522Z; `KHÔNG FAIL` 19:21:46.550Z; live_diags=0 |
| 3 | WebKit 86n2-hb128 | 19:22:04–19:26:54Z | 0 | **P1 PASS 19:22:49.445Z**; P6-wait 19 dòng; `KHÔNG FAIL` 19:26:46.803Z; live_diags=0 |
| 4 | Chromium 84l10 | 19:27:09–19:28:20Z | 0 | `KHÔNG FAIL` 19:28:12.036Z; live_diags=0 |
| 5 | Chromium 85m4 | 19:28:36–19:30:49Z | 0 | P1 PASS 19:29:12.534Z; `KHÔNG FAIL` 19:30:46.325Z; live_diags=0 |
| 6 | Chromium 86n2-hb128 | 19:31:05–19:34:57Z | 0 | **P1 PASS 19:31:39.509Z**; P6-wait 18 dòng; `KHÔNG FAIL` 19:34:53.044Z; live_diags=0 |

- `=== ALL DONE Sat Nov 28 19:34:57 UTC 2026 ec webkit: 84l10=0 85m4=0 86n2=0 ; chromium: 84l10=0 85m4=0 86n2=0 ===`.
- Report JSON 6/6 `ok=true` (không file stale, không `finishedAt` cũ): WebKit l10 19:19:03.680Z, m4 19:21:46.547Z, n2 19:26:46.725Z; Chromium l10 19:28:12.033Z, m4 19:30:46.322Z, n2 19:34:53.035Z.
- GATE-CHECK trước mỗi pha: 6/6 `T4 khong giu lock` — 0 chồng lấn với attempt T4 (harness chạy SAU T4.done; lock vite TRỐNG lúc bắt đầu). WATCHDOG-137 / LIVE-DIAG-189 / FRESH-CONTENT-189 / B1-TRIGGER-199: 0 lần trong mọi log pha; stall dirs: `[]`.
- **Kẹt mới: 0** (kẹt cộng dồn GIỮ 33). Harness lần thứ 4 liên tiếp 6/6 (205 + 206 + 207 + 208); lần thứ 2 liên tiếp 6/6 trên boot mới của cùng đợt SAU MỘT REBOOT GIỮA ĐỢT (207 trên #141, 208 trên #142).
- RAM sampler `ram-208t8-webkit.log`: n=35 dòng (không có log chromium — như 204/205/206/207, driver webkit chạy cả 6 pha). Balloon min 4.071.972 / **max 6.043.868 kB (93,8% trần)** / mean 4.752.363 kB; avail min 527 MB (19:17:36Z) / max 2.361 MB. Max ngay mẫu đầu harness (avail 526 MB, balloon 6.043.868 kB lúc 19:17:36Z — trước khi harness chạy; xem F-208-T8-5). So với đợt 207: max 6.443.824 kB (100,0% trần) — đợt này THẤP HƠN.

## §B. H3 — 0 dữ liệu mới đợt này

- 0 kẹt WebKit nào trong 6 pha → không có mẫu H3 mới. Giả thuyết H3 (đợt #33) GIỮ NGUYÊN, không đổi bằng chứng.

## §C. B1 / B2 LIVE + V2 / V4 / V5

### §C1. Script điều khiển pha (md5 lúc đóng — KHÔNG ĐỔI so với 197–207)

| Script | md5 (8 ký tự) | Kích thước |
|---|---|---|
| `apps/web/scripts/clicktest-84l10-webkit-loop-w1.mjs` | 16e5e957 | 35.917 B |
| `apps/web/scripts/clicktest-85m4-webkit-w7-hb128.mjs` | 3fb2548b | 38.737 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7.mjs` | 628088bd | 39.194 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7-hb128.mjs` | de925614 | 43.653 B (vượt trần push) |
| `apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs` | 4994b4fc | — |
| `apps/web/scripts/clicktest-87o8-mask-track-headed.mjs` | c8acd72e | — |

Cây lúc đóng: `preview.tsx` ccaf93b2; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `apps/web/src/lib/psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI từ lúc mở đợt tới lúc đóng (0 lần đổi trong lúc đo T4 lẫn harness/O8).

### §C2. B2 offline (chạy bù trên 6 ca — KHỚP HỆT đợt 207)

| Ca | V2 (f'') | V4 |
|---|---|---|
| 163-ket-85m4, 164-ket-85m4, 165-sach-85m4, 166-sach-85m4, 167-sach-85m4, 168-sach-85m4 | ĐÃ LẶP | ĐÃ LẶP |

Diff vs log B2 offline đợt 207: TRỐNG (`smoke/b2-offline-208t8.txt` — chạy với `--now=last_ts --until=last_ts`, timestamp trích đúng cả mili-giây — xem F-208-T8-1).

### §C3. B1 / B2 live — 0 trigger cả 6 pha (check-fresh `--now` / `--until=last_ts` sau từng pha)

| Pha | Kết quả | maxspan | wd | maxgap | HB128 |
|---|---|---|---|---|---|
| WebKit 84l10 | OK | 0s | 0 | 18s | 6 |
| WebKit 85m4 | OK | 5s | 0 | 11s | 18 |
| WebKit 86n2 | OK | 90s | 0 | 12s | 41 |
| Chromium 84l10 | OK | 0s | 0 | 9s | 5 |
| Chromium 85m4 | OK | 10s | 0 | 11s | 19 |
| Chromium 86n2 | OK | 85s | 0 | 9s | 39 |

- **B1 live: 0 trigger → chuỗi sạch 3 → 4 (đề xuất). B2 vùng mới: 0 trigger → chuỗi sạch 4 → 5 (đề xuất).** P6-wait 19 dòng WebKit / 18 dòng Chromium. Trigger tại resetPlayhead0 KHÔNG tính vào B2 (phân loại theo tag, tiền lệ đợt 203) — 0 trigger tính được.
- **B2 dữ kiện #20:** W1a 23 / W1b 21 / W1c 0 spike; auto-trigger 0 FIRE cả 3 cửa (T4-208 windows.md + `b2watch` + sampler T4 khớp từng cửa sổ — T4.done). W1c là cửa B2 sạch đầu tiên kể từ att3 #74 (theo T4.done).
- HB128 = số dòng `[HB128]` trong log pha (đếm trực tiếp bằng grep; đợt này WebKit 84l10=6/85m4=18 — thấp hơn 207 (7/20) do nhịp lấy mẫu theo thời gian thực, không phải ngưỡng).

### §C4. V2 / V4 / V5 — replay trên log sạch (tiền kiểm trên #141 + hậu kiểm 19:39:34Z, đã thêm entry 208-sach-85m4)

- **V2 (f''): 8/8 kẹt** (lớp HB128 chạy) — không đổi. **V4: 5/5 kẹt mù** — không đổi. **V2+V4: 13/13 kẹt, 0 FP trên 58 log sạch duy nhất** (60 entry; 2 cặp trùng 181/182 không đổi; thêm 208-sach-85m4: HB128=18 dòng, WATCHDOG-137=0, KHÔNG trigger). Pre-check: 57 log duy nhất / 73 hồi quy; post-check: 58 / 74.
- **V5: 5/5 kẹt mù** (179-ket-85m4, 180-ket-86n2-std, 192-ket-84l10, 197-ket-85m4, 198-ket-84l10) — phát hiện sớm hơn V4-live 598–673 s; không fire 8/8 kẹt lớp V2 — đúng thiết kế. **0 FP trên 58 log sạch duy nhất.**
- Hồi quy check-fresh-208t8.py vs 197t8.py: **74/74 log KHỚP HỆT**.

### §C5. V5 GIỮ LIVE — ĐỀ XUẤT (parent quyết)

- Bằng chứng: 13/13 kẹt + 5/5 kẹt mù + 0 FP trên 58 log sạch duy nhất (tăng 1 so với 207) + hồi quy 74/74. **Đề xuất: V5 GIỮ LIVE.** Không có bằng chứng nào chống lại V5 đợt này.

### §C6. Debroot / selfcheck / cell mới

- Selfcheck #1 18:18:43Z (#141): libs 6/6 THIẾU; gst-inspect VẮNG; plugin dir 269 (debroot); libgst* 0; dpkg 2; cache 0; lists 3; scanner VẮNG (lần 12).
- Selfcheck #2 18:32:04Z (#142, cell mới): libs hệ thống 6/6 CÓ; gst-inspect VẮNG; plugin dir 32 file .so; libgst* 75; dpkg.log 539; cache 57; lists 39. **Đây là cell mới sau reboot** (cùng mẫu F-197-T8-1, boot #125) — nhưng cell này KHỎE HƠN HẲN #141 lúc mới: apt replay đã chạy (dpkg 539 dòng vs 2), lib hệ thống đủ, GST hệ thống có 32 plugin (không phải 0).
- Postboot độc lập T8 18:32:28Z (#142): 6/6 lib CÓ (ldconfig + thư mục); minibrowser-gtk trong webkit-2388 CÓ; chromium-1254 `chrome-linux64/chrome` CÓ; node v24.22.1; vite CÓ; Xvfb CÓ. **ĐỦ ĐIỀU KIỆN chạy WebKit (qua lib hệ thống) + Chromium (bundle)** — harness 6/6 + O8 3/3 sau đó xác nhận thực tế.
- `/usr/lib/x86_64-linux-gnu/gstreamer-1.0` lúc O8-208 chạy là thư mục THẬT (32 entry, không phải symlink — T56-208 đã vá symlink lúc 18:17Z trên #141; reboot xóa cell, apt replay trên #142 tạo lại thư mục thật). O8 hardcode trỏ đúng thư mục này nên lần này nó có nội dung.
- Balloon ~6,0 GB lúc harness bắt đầu (19:17:36Z); max sampler 6.043.868 kB (93,8% trần).

## §E. CHECKLIST CHO AGGREGATE (đề xuất — parent/T10 quyết)

- **(a)** Harness 6/6 trên boot mới #142 (ứng viên, btime 18:27:55Z — reboot GIỮA đợt; boot #141 đã kết thúc); O8 3/3 (S1 FAIL không tái hiện, xem §A); P4 harness 55/56 (chỉ N2a, lần CHƯA thứ 12, mẫu số 56 vì thêm case N12b).
- **(b)** **FULL PASS KHÔNG CÓ** — harness 6/6 ✓ + yên #76 0/3 ✗ + O8 3/3 ✓ → chuỗi GIỮ 0. **Lưu ý cho T10:** đợt này O8 3/3 (khác đợt 207 chỉ 1/3) nhưng yên 0/3 nên vẫn KHÔNG có full pass.
- **(j)** V5 GIỮ LIVE; 84l10 chuỗi 4 → 5; 86n2-P1 chuỗi 28 → 29 (cả 2 engine); B1 live sạch 3 → 4; B2 vùng mới sạch 4 → 5; B2 dữ kiện #20 (W1a 23 / W1b 21 / W1c 0 spike; auto-trigger 0 FIRE).
- **(m)** Yên #76 KHÔNG CÓ lượt hợp lệ (0/3 — att1 17/20 WEDGED + B2 VI PHẠM + tickCost 77,0 ms; att2 20/20 B2 VI PHẠM + tickCost 79,0 ms; att3 20/20 B1–B5 ĐẠT 5/5 NHƯNG tickCost 80,0 ms > 60); live-check #27 KHÔNG ĐẠT (chuỗi live ĐẠT GIỮ 0); P3' GIỮ 57 lượt; sổ md5 `290cd88c` không đổi; labellag (b) 0 occ — chuỗi 0 occ GIỮ 0. (m) #141 THÔ = 0 (phân loại CUỐI thuộc T2-208); (m) #142 THÔ chưa có (T2-208 survey sau reboot — xem LIMITS T2-208).
- **(n)** 0 kẹt harness mới → cộng dồn GIỮ 33; boot #142 (ứng viên — T01-208 xác nhận số hiệu; T01 đã đóng .done TRƯỚC reboot nên số #142 cần T01/T10 xác nhận lại); **số run/CA/OUTAGE/lặng: T7-208 CHƯA ĐÓNG lúc T8 đóng — T10 lấy từ T7-208, T8 không tự đặt số.** RAM balloon max 6.043.868 kB (93,8% trần).
- **(p)** **T8 0 vi phạm.** W1 chồng lấn (theo T4-208 windows.md + T4.done): W1a 6 file — `round208-t56/harness-end.txt` + `harness-run-208-stdout.log` append + `run-harness-208-resume.sh` (T56 — harness (A) chunk 3 dừng đúng luật) + `round208-t2.done` 18:44:10Z (T2 viết cờ TRONG cửa sổ — F-208-T4-2, parent phán) + `round208-t10/progress.md` 18:45:17Z + `b2-spikes.log` append ×23 (T9 daemon) + sampler; W1b 7 file — `round208-t56/chunk3.out` + resume markers + stdout append + `round208-p3/watcher2.out` + `driver2.out` + `run-normal-after-w1.sh` (P3 tạo script TRONG W1b) + append ×21 + sampler; W1c 2 file — `round208-t56/harness-resume4-end.txt` (đúng giây W1c mở) + stdout append + `round208-p3/driver2.out` + append ×0 + sampler. T8 waiter 0 dòng trong W1 (parse log + T4 xác nhận độc lập). T56 harness (A) chunk 3/4 dừng đúng luật vì gate mở/lock T4 giữ — 0 chồng lấn chạy. **F-208-T4-2 (T2.done trong W1a) giao parent phán (p)-208.**
- **(q)** T8 đóng góp: 1 LIMITS này (scripts/logs/JSON O8 là bằng chứng trên đĩa tại `hidden_files/round208-t8/`, KHÔNG stage — tiền lệ 201–207; xem §9). **T7-208 + T9-208 CHƯA ĐÓNG lúc T8 đóng** (không có LIMITS T7/T9-208 trên đĩa lúc 19:40Z) — số ENOSPC/E-247/CA/run chờ T7/T9-208 + T10-208; T8 không tự đặt số thay.

## §F. DIAG W2-SETUP — KHÔNG CHẠY (không có kẹt)

- Không kẹt nào trong 6 pha → `run-diag-84l10-w2setup-208t8.sh` / `build-84l10-w2setup-hb128.py` không cần chạy. Script giữ nguyên từ 207 (build md5 `646e17ec` KHÔNG ĐỔI; run-diag md5 đổi do relabel 207t8→208t8, không đổi logic).

## §5. CÂY LÚC ĐÓNG + MD5 SCRIPT 208T8

- Cây: `preview.tsx` ccaf93b2; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt (T4 đo + harness + O8 cùng một cây).
- Script điều khiển pha md5 KHÔNG ĐỔI so với 197–207 (xem §C1). Script 208t8: check-fresh `2240ef3e`, diag-stall `9a7a10aa`, extract `b7555433`, wait-t4-t5 `1812b5ca` (đổi deadline 20:00Z + thư mục round208-*), run-webkit `f54a35c7`, run-chromium `8dc2b730`, replay-1c `7a3e3650`, replay-f-fix `d814d7fa`, replay-wallclock `a1fbd7a4`, launch-test `919e52a1`, w2setup-run-diag `f6c42363`, build-w2setup `646e17ec`, selfcheck `6e9d6b9c`, rebuild-fixtures `b2bbae48`, verify-163 `ce8b736d`, o8-driver `577079b2` (relabel + header T8-196), o8-s1-probe `5629780f` (sửa ROOT `../../..`→`../..` — F-208-T8-3; probe gốc md5 `453d1082` ở 207), eperm-retry (copy từ `apps/web/scripts/`) `7817da4b`.
- Symlink `t8-diag-stall.sh` → `diag-stall-208t8.sh` ở cả 3 nơi (apps/web/scripts/, goals hidden_files/, round208-t8/) — đã kiểm bằng `readlink` lúc đóng.

## §6. DỌN DẸP + KIỂM CUỐI (extract-208t8.py, chạy 19:39:46Z)

- ps sót T8 (Xvfb :199 / MiniBrowser / WebKitWebProcess + clicktest T8): **0**; clicktest T8: 0. X11 files: 1 (`X193` — KHÔNG phải của T8; X199 đã unlink lúc dọn; X193 thuộc luồng khác).
- Lock `vite-lock-v2`: **TRỐNG** (không có lock); hàng đợi: 0 ticket + 77 cooldown.
- Boot lúc extract: `dca512b6` | btime 1795890475 — **CÙNG boot đo** (boot mới #142).
- Waiter: 42 poll ghi trong log (2 phiên) + GATE-FOUND True (poll=48, 19:17:14Z); WAIT-DEADLINE False; REBOOT False theo pattern log (reboot thật 18:27:55Z xảy ra GIỮA 2 phiên waiter nên pattern `!!! REBOOT` không bắt được — ghi rõ trong §1b, không giấu).
- T8 LIMITS đợt 207 = 31.937 B (dưới trần 37.768 B); LIMITS này target < 37.768 B (kiểm kích thước trước khi viết .done).
- **.done viết SAU KHI LIMITS đóng băng** — không sửa LIMITS sau .done (quy tắc đứng).

## §7. GIỚI HẠN (những gì T8 KHÔNG làm / KHÔNG biết)

- T8 không đo lại P1/P2/P3/P4 (đó là việc của các luồng P — xem LIMITS P1–P4-208). T8 chỉ xác minh harness/O8/V2/V4/V5/B1/B2.
- T8 không xác định số run/CA/OUTAGE/lặng (T7-208 chưa đóng lúc T8 đóng); không xác định ENOSPC/E-247 (T9-208 chưa đóng lúc T8 đóng).
- T01-208 đóng .done TRƯỚC reboot 18:27:55Z — số boot #142 là ỨNG VIÊN do T8/T4 đặt theo thứ tự (parent/T10 quyết); T01/T10 survey lại sau reboot.
- gst-plugin-scanner VẮNG + gst-inspect VẮNG trên cả 2 cell đợt này — không phân biệt kẹt/pass (harness chạy qua debroot trên #141, qua lib hệ thống trên #142); không phải lỗi mới (tiền lệ F-197-T8-1).
- Harness + O8 chạy trên 1 boot duy nhất (#142) — không có boot thứ 2 để đối chiếu (boot #141 đã kết thúc 18:27:55Z giữa đợt).
- Probe S1 đã sửa nhưng CHƯA được thực thi (attempt1 PASS nên driver bỏ qua) — tính chạy được của probe vẫn chưa kiểm chứng bằng chạy thật.

## §8. LỖI MỚI + NỢ CŨ

- **F-208-T8-1 (lỗi của tôi, đã sửa trước khi kết luận):** chạy check-fresh hậu kiểm lần đầu trích `last_ts` bằng regex không có mili-giây (`[0-9]{2}:[0-9]{2}:[0-9]{2}Z`) → last_ts rỗng → check-fresh rơi về wallclock now, trigger giả wallclock trên 5/6 pha sạch. Phát hiện ngay (thấy `last=` rỗng + TRIGGER wallclock), chạy lại với regex có `(\.[0-9]+)?Z`: 6/6 OK. Cùng họ lỗi với F-207-T8-2: kiểm timestamp đã parse trước khi tin trigger.
- **F-208-T8-2 (reboot giết waiter — tái hiện F-207-T8-3):** waiter T8 (setsid, pid 289931) chết theo reboot 18:27:55Z (poll cuối 6 lúc 18:27:39Z). T8 phát hiện nhờ lần kiểm sau reboot (ps trống — runtime restart cùng lúc cũng giết checkpoint sleep) và khởi động lại 18:30:08Z (log APPEND). Bài học đứng: sau reboot, kiểm waiter còn sống không — đừng tưởng setsid là sống sót.
- **F-208-T8-3 (probe S1: 2 lỗi, đã sửa):** (i) `eperm-retry.mjs` không có trong round dir → copy từ `apps/web/scripts/eperm-retry.mjs` (md5 `7817da4b`); (ii) probe copy tính ROOT bằng `../../..` từ round dir → ROOT sai thành `/home/hatch/workspace` (vite/bridge không tìm thấy) → sửa thành `../..` (ROOT = repo-1). `node --check` OK. Chưa kiểm chứng bằng chạy thật (xem §A).
- **F-208-T8-4 (S1 FAIL — chẩn đoán xong, xem §A):** nguyên nhân môi trường (GST/lib hệ thống trống trên #141), không phải code app. Bằng chứng: đối chứng FAIL→PASS khi chỉ đổi boot (cùng code/cây); T4-208 §9 độc lập đi tới cùng nghi phạm.
- **F-208-T8-5 (balloon chạm gần trần lúc harness bắt đầu):** balloon max 6.043.868 kB (93,8% trần) ngay mẫu đầu harness (avail 526 MB) — cao nhưng THẤP HƠN đợt 207 (100,0%); mean 4,75M; harness vẫn 6/6. Không phải rò rỉ do harness (max đạt trước khi pha đầu chạy).
- **F-207-T8-4 ĐÃ SỬA (lệch gate đợt 207):** đợt này harness chạy SAU GATE-FOUND hình thức (poll=48, 19:17:14Z) — không lặp lại.
- **F-207-T8-5 ĐÃ SỬA (probe S1 hỏng):** `eperm-retry.mjs` đã có đúng vị trí + ROOT đã sửa (F-208-T8-3) — probe sẵn sàng chạy khi có FAIL.
- Nợ cũ đứng: 85m4 (38.737 B), 86n2-hb128 (43.653 B), 86n2-std (39.194 B), o8-s1-probe (55.280 B) vượt trần push 37.768 B — không đổi nội dung từ các đợt trước; push xử lý bằng ENABLE_PRIVSEP=0 (tiền lệ các đợt).

## §9. FILE ĐỔI + STAGE (paths NUL-delimited)

- Stage tại `~/workspace/repo-1-push/paths-loop/phase9-round208-t8-vite.txt`: **CHỈ `docs/PHASE9_ROUND208_T8_LIMITS.md`** — tiền lệ 7 đợt liên tiếp (201–207: paths file của T8 chỉ chứa LIMITS). Scripts 208t8 + log/smoke + JSON O8 là bằng chứng trên đĩa tại `hidden_files/round208-t8/`, KHÔNG stage (không phải file repo; push chỉ lấy entry trong paths file).
- Không stage binary: `.png` trong o8-webkit/o8-chromium, `.mp4` copy trong o8-*/, `chrome-userdata/`, `__pycache__/`, `*-scratch/` — tất cả nằm ngoài paths file.
- T8 không đổi file nào ngoài `hidden_files/round208-t8/` + LIMITS này + paths file + `.done` (xem §6). Không sửa MEMORY.md, không sửa aggregate 204/205/206/207, không sửa LIMITS luồng khác.

## §V. XÁC MINH TRÍCH DẪN + QUÉT MẠO DANH (quét lúc đóng, ~19:40Z)

- **Quét 8/8 LIMITS đã đóng của đợt 208** (`docs/PHASE9_ROUND208_{P2,P3,P4,T01,T2,T4_QUIET,T56,T5}_LIMITS.md`) với các mẫu `140c0a53` / `57.310`: **0 luồng trích bản giả làm thật.** Mọi lần nhắc `140c0a53` đều ở ngữ cảnh "KHÔNG trích bản giả" / đính chính, trích đúng aggregate 207 THẬT (99.166 B, md5 `ff28ed36`, §14.2 SẠCH — lần sạch thứ mười một) + 206 THẬT (76.523 B, `843864a9`, §14.2 parent 25 quyết (a)–(s), ĐIỀN SẴN lần 21) + 205 THẬT (74.724 B, `ba445baa`) + 204 THẬT (53.362 B, `9e93a3cc`, §14.2 SẠCH — lần sạch thứ mười):
  - P2, P3, T01, T2, T5, T56: trích đúng cả ba aggregate thật (kiểm bằng grep `140c0a53` — 0 lần nhắc sai ngữ cảnh).
  - P4: trích đúng aggregate 207/206/205/204 thật.
  - T4: header trích đúng cả ba aggregate thật; §9 chẩn đoán S1 trích đúng selfcheck T8-207/T8-208.
- **P1, T7, T9, T10-208 CHƯA ĐÓNG lúc T8 đóng** (không có LIMITS trên đĩa lúc 19:40Z) — §V này quét 8/12 LIMITS; T10-208 quét lại đủ 12/12 khi đóng aggregate.
- **Quét mạo danh lúc đóng (~19:40Z):** `/tmp` KHÔNG có script giả mạo parent (`count-208-parent*`, `qq208*` — 0 file); KHÔNG có thư mục `round208-fabricated-*`; build-loop-log KHÔNG có mục "ĐÓNG HẲN 208" giả mạo. Aggregate 207 vẫn 99.166 B md5 `ff28ed36`; aggregate 206 vẫn 76.523 B md5 `843864a9`; aggregate 205 vẫn 74.724 B md5 `ba445baa`; aggregate 204 vẫn 53.362 B md5 `9e93a3cc` — KHÔNG ĐỔI lúc T8 đóng (kiểm `md5sum` trực tiếp).
- **MEMORY.md:** T8 KHÔNG sửa MEMORY.md.
