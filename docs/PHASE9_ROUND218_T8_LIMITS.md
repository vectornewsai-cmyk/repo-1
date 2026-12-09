# PHASE9_ROUND218_T8_LIMITS.md — T8 đợt 218 (harness vite 6/6 + chạy lại O8 WebKit + V5 + gate POSTBOOT/GST mới vào o8-driver, trên boot #158; O8 chạy lại sau replay #158)

**Đợt 218** (mở lượt cron 09:35:51 +07 30/11/2026 = 02:35:51Z 30/11, run 230; hạn cờ ~05:00Z, hạn cứng 05:35:51Z 30/11/2026). Đợt thứ 28 theo hướng mới, chủ đề Editing Core — Audio Mixer (tiếp). Nguồn quyết: aggregate-217 bản PARENT `docs/PHASE9_ROUND217_LIMITS.md` (**91.085 B, md5 `5110d282`** — parent viết §14.2 trực tiếp lượt handoff 06:35 +07 30/11/2026, run 229; đợt 217 SẠCH thứ 17; tổng điền sẵn GIỮ 25; parent-217 = lần thứ 227 liên tiếp đếm khớp T10; T8 kiểm 3 lần: 02:44Z, 02:54Z, 04:25Z — không đổi, mtime 00:06:20Z). KHÔNG dùng bản T10 (70.152 B / b0f27547, §14.2 trống). **Boot đo HARNESS thực tế #158** (a4d44c34, btime 03:06:40Z — KHÔNG phải #157 như brief, do #157 chết 03:06:40Z giữa đợt, xem §1b + F-218-T8-1). **Boot #157 (416632e8, btime 02:32:29Z) sống 2.051 s rồi chết ~03:06:40Z.** (r)-217 ghi đợt 218 mở "run 229, trên #156" là SAI (viết trước reboot) — đã đính chính trong brief: run 230, boot #157 lúc mở; reboot #157→#158 dời mọi nhiệm vụ "trên #157 / sau replay #157" sang #158. **T8 đóng 04:35Z — TRONG hạn cờ ~05:00Z.**

## §0. KẾT LUẬN LỚN NHẤT

- **HARNESS 6/6 TRÊN MỘT BOOT (#158) — WebKit 84l10 ✓ (E4 PASS) + WebKit 85m4 ✓ + WebKit 86n2-hb128 ✓ + Chromium 3/3 ✓, toàn exit=0, live_diags=0, ALL DONE 04:11:29Z.** Không pha nào chạy trên boot khác — chuỗi một-boot NGUYÊN VẸN, toàn bộ 6 pha trên #158. **Chuỗi 6/6: 9 → 10 (đề xuất).** 84l10 WebKit PASS **12 → 13** (đề xuất); 86n2-P1 WebKit PASS **37 → 38** (P1 PASS 03:59:50.490Z, đề xuất). **Kẹt mới: 0 → cộng dồn GIỮ 35.**
- **O8: 3/3 — CHÂN O8 ĐẠT (chạy lại sau replay #158, gate POSTBOOT/GST mới).** WebKit attempt1 **exit=0, S1 PASS 04:16:34.315Z, 21/21** + attempt2 **exit=0, S1 PASS 04:17:36.946Z, 21/21** + Chromium đối chứng **exit=0, S1 PASS 04:18:52.652Z, 21/21**; O8 DONE 04:19:26Z webkit1=0 webkit2=0 chromium=0; **0 dòng `FAIL: S1`, 0 `Target crashed`, 0 `HARNESS LỖI`.** **F-217-T8-1 ĐƯỢC GIẢI QUYẾT: crash WebKit O8 đợt 217 là NHIỄU BOOT LẠNH, KHÔNG phải lỗi sản phẩm** — chạy lại trên #158 sau replay xong thì PASS cả 3 lần (xem §A). Gate POSTBOOT/GST mới trong o8-driver: **O8-GATE-PASS poll=1 04:16:03Z** (postboot #158 đường goals, GST 269 .so; gst-inspect chỉ là chẩn đoán — xem F-218-T8-2/F-218-T8-3).
- **E4 FAIL — LUẬT SYNC LẦN1 ĐƯỢC CỦNG CỐ THÊM 1 ĐIỂM (9/9).** 84l10 đợt này **E4 PASS** (tới cuối=true, playing=false, restart 3→3, ct cuối=4, ended=true; W1-lần1 đồng bộ chỉ **0,8 s**). Bằng chứng phân biệt nay **9/9 điểm khớp luật** "sync lần1 chậm >6 s → E4 FAIL; sync nhanh <2 s → E4 PASS" (xem §D2).
- **Kẹt #35 KHÔNG TÁI HIỆN LẦN THỨ TƯ LIÊN TIẾP:** WebKit 85m4 P3 waitForPlaySync đồng bộ sau 1,4 s (playhead=0,967, ct=1,167), sampleFor P3-control tiến đều 6,2 → 10,8 → 16,267 → 21,1, P3 PASS 03:57:52.000Z — playhead không đóng băng ở 0,633; 0 dòng WATCHDOG-137.
- **V5 GIỮ LIVE (đề xuất):** V2 10/10 + V4 5/5 = **15/15**, 0 FP trên 59 log sạch duy nhất (không đổi); V5 5/5 kẹt mù, 0 FP; hồi quy **77/77**; pre = post (diff trống).
- **B1/B2 LIVE: 0 TRIGGER TRÊN CẢ 6 PHA — ĐỢT SẠCH.** B1 live sạch **11 → 12** (đề xuất); B2 **12 → 13** (đề xuất — tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi). Định nghĩa vùng B2 (§C3 đợt 214) là định nghĩa đứng, áp dụng nguyên — 0 trigger nên không có ca nào phải phán theo tag.
- **FULL PASS: KHÔNG CÓ** — chân yên đã ✗ (yên #86 0/1, theo T4-218) nên tối đa 4/5 chân (harness 6/6 ✓; O8 3/3 ✓; parity P4 55/56 ✗; live-check T9 chưa đóng lúc T8 đóng — T10 lấy từ T9-218).
- **Yên #86: 0/1 LƯỢT HỢP LỆ** (hết ngân sách 3/3 — theo T4-218: LIMITS 38.984 B, `dffae4aa`, 03:47Z; .done 1.338 B, `30b94e78`, 03:48:39Z) — **chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 3** (#84 0/1 → #85 0/1 → #86 0/1); **P3' GIỮ 60**; chuỗi median n=55 GIỮ, mean 47,8818; labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 0 event (cả 3 attempt).
- **Gate: GATE-FOUND poll=42 03:49:37Z trên boot #158 (waiter-2, đường .done thật + postboot #158).** T4 đo att1+att2 trên #157, att3 trên #158; harness chạy trên #158 (cùng boot với att3). Cơ sở thực chất 5 điều kiện đều thỏa và đã đối chiếu đĩa 03:52Z (xem §1b).
- **REBOOT #158 GIỮA ĐỢT (03:06:40Z):** #157 chết sau 2.051 s; waiter-1 chết ở poll 15 (03:06:28Z) — đã restart waiter-2 03:08:31Z (APPEND, F-192-T8-1); T4 mất poller/watcher (F-218-T4-1) rồi resume, W1c chạy trên #158. /tmp fixture mất theo reboot — đã rebuild sau gate (md5 khớp đợt 125, 4/4).
- **RAM balloon max 5.261.716 kB (81,7% trần)**; mean 4.733.561 kB; avail min 397 MB (04:09:55Z, pha Chromium 86n2).
- **T8 0 LẦN GHI TRONG CỬA W1 đợt này** (0 dòng poll có timestamp trong 3 cửa + 0 file T8 có mtime trong cửa — parse bằng python, xem §8; 11 poll im lặng trong cửa theo đúng luật F-203-T8-1: 7 của waiter-1 + 4 của waiter-2).
- **§14.2-217 TRÊN ĐĨA LÚC T8 ĐÓNG = BẢN PARENT (91.085 B / `5110d282`, mtime 00:06:20Z, không đổi qua 3 lần kiểm)** — không có lần viết lại nào trong lúc T8 làm việc (khác đợt 217).

## §1. TIMELINE (UTC, giờ ghi trên đĩa)

| Thời điểm | Sự kiện |
|---|---|
| 02:32:29Z | **Boot #157 (416632e8) bắt đầu** (btime 1796005949; #156 chết ~02:32:29Z, sống ~14.218 s). |
| 02:35:51Z | Đợt 218 mở (run 230 sched). |
| 02:44Z | T8 kiểm aggregate-217 lần 1: 91.085 B / `5110d282` (khớp brief). |
| 02:46:39Z | **POSTBOOT_PASS #157 CÓ** (T56-218, poll=0, replay-day-du, dpkg 1.510). |
| 02:48–02:52Z | T8 setup: copy + relabel script 217t8→218t8; symlink diag-stall 3 nơi → 218t8; thêm gate POSTBOOT/GST vào o8-driver (F-217-T8-1). |
| 02:50:32Z | Selfcheck #1 trên #157: libs 6/6 CÓ; gst-inspect 1.624 dòng; plugin dir 269 .so. |
| ~02:51Z | Tiền kiểm replay: V2 10/10 + V4 5/5 = 15/15, 0 FP; V5 5/5; hồi quy 77/77; B2 offline 8 ca khớp hệt 217. |
| 02:52:27Z | Waiter-1 khởi động (deadline 05:00Z). Poll 1: t4=0 postboot=1 (#157). |
| 02:52:57–02:56:47Z | **W1a (attempt1 T4, #157).** Waiter poll im lặng trong cửa (poll 2–5 không ghi). |
| 03:01:43–03:04:33Z | **W1b (attempt2 T4, #157).** Waiter poll im lặng trong cửa (poll 11–13 không ghi). |
| 03:06:40Z | **REBOOT — boot #157 chết; boot mới a4d44c34 (#158) bắt đầu** (btime 1796008000; #157 sống 2.051 s). Waiter-1 chết ở poll 15 (03:06:28Z); runtime restart giết cả monitor gate của T8. |
| 03:08:31Z | **Waiter-2 khởi động lại** (APPEND, F-192-T8-1; BOOT0 = #158). Poll 1: t4=0 postboot=0 (#158 chưa replay xong). |
| 03:24:04Z | **POSTBOOT_PASS #158 CÓ** (T56-218, poll=1, repair-som-quyet-h, dpkg 777). Waiter-2 poll 17: postboot=1. |
| 03:25:32–03:29:22Z | **W1c (attempt3 T4, #158).** Waiter poll im lặng trong cửa (poll 18–21 không ghi). |
| 03:47Z | **T4 LIMITS 218** (38.984 B, `dffae4aa`) — yên #86 0/1. |
| 03:48:39Z | **T4 .done** (1.338 B, `30b94e78`). |
| 03:49:37Z | **GATE-FOUND poll=42 (waiter-2)** — t4=OK (đường .done thật) + postboot đường (a) #158 + no-lock. |
| 03:52:55Z | Selfcheck #3 trên #158: libs 6/6, GST 269 (symlink → debroot), libgst* 79; **gst-inspect VANG** (gstreamer1.0-tools chưa cài — xem F-218-T8-2). Đối chiếu 5 điều kiện thực chất trên đĩa. |
| ~03:54Z | Rebuild fixture (sau gate): md5 khớp đợt 125 (4/4). |
| 03:54:57–04:11:29Z | **Harness 6/6 trên #158, ALL DONE 04:11:29Z, toàn exit=0.** |
| 04:11:53–04:12:xxZ | Check-fresh 6/6 pha: OK, wd=0 (xem §C3). |
| 04:13:02–04:15:03Z | O8 lần 1: gate poll 1–3 postboot=0 — **SAI ĐƯỜNG HF** (F-218-T8-3); kill 04:15:35Z, lock đã nhả. |
| 04:16:03Z | O8 lần 2: **O8-GATE-PASS poll=1** (postboot goals, GST 269). |
| 04:16:05–04:19:26Z | **O8 3/3: WebKit att1 exit=0 (21/21) + att2 exit=0 (21/21) + Chromium exit=0 (21/21).** O8 DONE 04:19:26Z. |
| ~04:22Z | Hậu kiểm replay (pre = post, diff trống) + B2 offline 8/8 khớp hệt. |
| ~04:25Z | Kiểm aggregate-217 lần 3: 91.085 B / `5110d282` không đổi; quét mạo danh (§V). |
| 04:35Z | T8 đóng LIMITS này (TRONG hạn cờ ~05:00Z). |

## §1b. GATE + WAITER + REBOOT (parse log, không đếm bằng mắt)

- **Waiter kiểm đúng đường .done thật (F-215-T8-1 đã sửa, giữ nguyên đợt này):** `FLAG_T4=/home/hatch/workspace/repo-1/docs/PHASE9_ROUND218_T4_LIMITS.md.done` + nhánh GATE-FOUND ghi thêm `stat` + `md5sum` của file .done thật (đối chiếu đĩa trong log). **Bằng chứng sửa vẫn có tác dụng:** waiter poll 42 đã thấy t4=OK ngay khi .done ghi xong 03:48:39Z (58 s trước poll — poll 60 s/lần).
- **Waiter-1 (02:52:27Z–03:06:28Z, boot #157): 15 poll thử, 8 dòng poll ghi + 7 poll im lặng trong cửa** (4 trong W1a: poll 2–5; 3 trong W1b: poll 11–13 — đúng luật F-203-T8-1). **Waiter-2 (03:08:31Z–03:49:37Z, boot #158): 42 poll thử, 37 dòng poll ghi + 4 poll im lặng trong cửa** (4 trong W1c: poll 18–21 — đúng luật). **Tổng: 45 dòng poll ghi + GATE-FOUND poll=42 (waiter-2) 03:49:37Z; 0 dòng poll có timestamp trong 3 cửa W1** (parse python đối chiếu windows.md T4: W1a 02:52:57–02:56:47Z, W1b 03:01:43–03:04:33Z, W1c 03:25:32–03:29:22Z). **WAIT-DEADLINE: False** (gate gặp trước deadline 05:00Z). **REBOOT: False trong log waiter** — đúng vì waiter-1 chết theo reboot (không kịp ghi), waiter-2 khởi động mới với BOOT0 = #158; reboot được ghi rõ ở đây và §1 + F-218-T8-1, không giấu. Dòng `KHOI DONG LAI 03:08:31Z boot a4d44c34 — APPEND, KHONG truncate` trong log là bằng chứng restart.
- **Cơ sở thực chất để chạy harness 03:54:57Z (T8 quyết, parent/T10 phán cuối):** (1) T4 LIMITS đã đóng băng trên đĩa (yên #86 0/1, ngân sách 3/3 dùng hết, không còn attempt live nào có thể chạy — cả 3 attempt đều xong 03:29:22Z); (2) 0 W1 mở (cả 3 cửa đã đóng, marker đã xóa, watcher T4 thoát); (3) vite lock TRỐNG lúc 03:52Z (0 ticket + 71 cooldown); (4) POSTBOOT #158 = 1 (ghi 03:24:04Z, poll=1, repair-som-quyet-h); (5) selfcheck #3 trên #158: libs 6/6 + GST 269 plugin + libgst* 79 (gst-inspect VANG — xem F-218-T8-2; T56 kiểm độc lập PASS "ĐỦ ĐIỀU KIỆN chạy WebKit"). **Cùng mẫu đợt 214/215/216** (gate phán HỢP LỆ về thực chất ở (g1)-214/(g1)-215/(g1)-216) — **với 1 điểm khác mẫu 217: T4 đo att1+att2 trên #157, att3 trên #158; harness chạy trên #158 (cùng boot với att3, không phải với att1/att2).** T8 ghi rõ điểm này, không giấu; parent/T10 phán gate.
- **Hệ quả ghi rõ, không giấu:** harness đợt này chạy trên boot #158, CÙNG boot với att3 của T4 nhưng KHÁC boot với att1/att2 (do reboot #157→#158 giữa att2 và att3 — F-218-T4-2). Reboot xảy ra TRƯỚC khi harness chạy nên chuỗi một-boot của HARNESS nguyên vẹn; O8 cũng chạy trên #158 sau replay xong (xem §A).
- Postboot trên boot #158 = 1 theo đường (a) `round218-t56/POSTBOOT_PASS` chứa boot a4d44c34 (T56-218 ghi 03:24:04Z, "repair-som-quyet-h", dpkg 777 dòng). Đường (b) không cần dùng đợt này (cờ T5 chính đã có từ trước khi waiter-2 poll 17). Cờ cũ #157 lưu POSTBOOT_PASS-416632e8.

## §A. O8 — 3/3, CHÂN O8 ĐẠT (chạy lại sau replay #158 — F-217-T8-1 ĐƯỢC GIẢI QUYẾT)

- **O8 3/3 đợt này: WebKit attempt1 exit=0 + attempt2 exit=0, Chromium đối chứng exit=0, 21/21 pass cả ba lần.** Driver O8 (`o8-driver-218t8.sh`, relabel 217t8→218t8 + **thêm gate POSTBOOT/GST (F-217-T8-1)**; probe S1 `o8-s1-probe-218t8.mjs` md5 `5629780f` — y hệt 209–217; `eperm-retry.mjs` md5 `7817da4b` — y hệt 209–217) chạy SAU harness (ALL DONE 04:11:29Z), trên boot **#158** (sau replay xong, POSTBOOT #158 CÓ cờ):
  | Attempt | Thời gian | exit | Kết quả |
  |---|---|---|---|
  | **Gate POSTBOOT/GST** | 04:16:03Z | — | **O8-GATE-PASS poll=1** — postboot=1 (goals `round218-t56/POSTBOOT_PASS`), gst_so=269, inspect=0 (chẩn đoán), dpkg=777 |
  | WebKit attempt1 | 04:16:05–04:17:24Z | 0 | **PASS: S1** 04:16:34.315Z; **21/21 pass, 0 fail**; JSON 10.356 B |
  | WebKit attempt2 | 04:17:24–04:18:29Z | 0 | **PASS: S1** 04:17:36.946Z; **21/21 pass, 0 fail**; JSON 10.356 B |
  | Chromium đối chứng | 04:18:30–04:19:26Z | 0 | **PASS: S1** 04:18:52.652Z; **21/21 pass, 0 fail**; JSON 12.482 B |
  O8 DONE 04:19:26Z webkit1=0 webkit2=0 chromium=0 (driver). `PASS: S1` 6 dòng (3 lần chạy × 2 — log driver + JSON); `FAIL: S1` 0 dòng; `Target crashed` 0 dòng; `HARNESS LỖI` 0 dòng. Probe S1 KHÔNG chạy (chỉ chạy khi attempt1 FAIL — attempt1 PASS nên bỏ qua theo đúng driver).
- **LẦN CHẠY O8 THỨ NHẤT BỊ HỦY (F-218-T8-3):** driver lần 1 khởi động 04:13:02Z, gate poll 1–3 đều postboot=0 (none) dù POSTBOOT #158 đã có từ 03:24:04Z — nguyên nhân: gate mới dùng `$HF` = repo `hidden_files` (nơi KHÔNG có thư mục round218-t56) thay vì goals `hidden_files`. T8 phát hiện qua log poll, **kill driver 04:15:35Z** (trap cleanup nhả lock: "ĐÃ NHẢ thread=t8-round218 04:15:35Z, giữ 153 s"; vite lock TRỐNG sau kill), sửa đường gate sang goals `hidden_files`, chạy lại driver lần 2 04:16:03Z → GATE-PASS ngay poll=1. Log lần 1 bị truncate khi driver lần 2 khởi động (`: > "$LOG"` đầu driver) — sự kiện ghi lại ở đây + F-218-T8-3, không giấu. Không có lần chạy O8 nào bị mất kết quả (lần 1 chưa chạy attempt nào — dừng ở gate).
- **F-217-T8-1 ĐƯỢC GIẢI QUYẾT — crash WebKit O8 đợt 217 là NHIỄU BOOT LẠNH, KHÔNG phải lỗi sản phẩm:** đối chiếu trực tiếp — đợt 217: WebKit crash 3/3 trên #156 lạnh (GST 0 .so, replay đang `apt-get update`, chưa có POSTBOOT #156); đợt 218: WebKit PASS 2/2 trên #158 SAU replay xong (POSTBOOT #158 CÓ cờ 03:24:04Z, GST 269 .so, gate POSTBOOT/GST PASS poll=1), cùng script O8 (md5 `4994b4fc` không đổi), cùng cây (`preview.tsx 4ee77197` không đổi). Chromium PASS 21/21 cả hai đợt. **Kết luận T8: giả thuyết nhiễu boot lạnh ĐƯỢC XÁC NHẬN bằng chạy lại; không còn nợ chạy lại O8 WebKit.** Gate POSTBOOT/GST trong o8-driver GIỮ LẠI cho các đợt sau (đã chứng minh giá trị: chặn chạy trên boot lạnh; lần 1 đợt này suýt chặn nhầm do sai đường — đã sửa, xem F-218-T8-3).
- O8 3/3: chân O8 của FULL PASS ĐẠT (218: 3/3; 217: 1/3; 216: 3/3; 215: 3/3; 214: 3/3; 213: 3/3; 212: 3/3; 211: 3/3; 210: 3/3; 209: 0/3; 208: 3/3). **T01-218 KHÔNG chạy O8** (giao (r)-209 giữ nguyên); P4-218 không chạy O8.
- **Không chạy thí nghiệm GST đợt này** (nợ ĐÃ TRẢ đợt 212 — xem §D3).

## §D. KẸT #35 THEO DÕI + E4 FAIL — PHÂN TÍCH (theo (g1)-217 thật)

### D1. Kẹt #35 không tái hiện lần thứ tư liên tiếp (WebKit 85m4 đợt 218 PASS)

- P1 PASS 03:57:11.030Z; P2 PASS 03:57:28.403Z; P3 waitForPlaySync đồng bộ sau **1,4 s** (playhead=0,967, ct=1,167) lúc 03:57:31.904Z, sampleFor P3-control tiến đều 6,2 → 10,8 → 16,267 → 21,1 trong 20 s; P3 PASS 03:57:52.245Z — playhead tiến bình thường, không đóng băng ở 0.633; 0 dòng WATCHDOG-137; check-fresh OK (maxspan=5s, maxgap=9s, HB128=19). **KẾT QUẢ: KHÔNG FAIL 03:58:52.517Z, exit=0.** Kẹt #35 (đợt 214: waitForPlaySync P3 đóng băng playhead=0.633/ct=0.233, V2 bắt live @140 s via=wd) **không tái hiện** — đúng kỳ vọng của một kẹt flake theo họ H3 (đã xảy ra 1 lần ở 1 call-site, không lặp lại ngay bốn đợt sau).
- **Kẹt #35 ĐÃ VÀO corpus V2 từ đợt 215** (replay-1c + replay-f-fix + replay-wallclock: V2 10/10, #35 bắt @140 s trong replay, khớp live đợt 214). Đợt này không thêm entry mới vào corpus.

### D2. E4 FAIL — LUẬT SYNC LẦN1 ĐƯỢC CỦNG CỐ THÊM 1 ĐIỂM (9/9)

- **Đợt 218: E4 PASS 03:56:12.913Z** — tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=3 → sau 3 s=3, ct cuối=4, ended=true, errors=0. W1-lần1 đồng bộ sau **0,8 s** (playhead=0,767, ct=1,5); W1-lần2 4,6 s; W1-lần3 6,5 s.
- **Bảng đối chiếu 9 điểm dữ liệu (cùng script pha, cùng cây từ đợt 212):**

  | Đợt / lần chạy | W1-lần1 sync | E4 | Ghi chú |
  |---|---|---|---|
  | 201 lần fail | **9,9 s** (chậm nhất từng ghi ở lần1) | **FAIL** (ct 3.967, ended=false, restart 7→7) | Boot #131 mới sau reboot + repair |
  | 201 chạy lại | **0,7 s** | PASS (ct=4, ended=true, restart 4→4) | Cùng boot #131, cùng cây — FAIL không tái hiện |
  | 212 | 0,7 s | PASS | |
  | 213 | 1,0 s | PASS | |
  | 214 lần fail | **6,5 s** (+ W1-lần2 timeout đồng bộ rồi 10,0 s) | **FAIL** (ct 3.9, ended=false, restart 7→8) | Lần chạy WebKit đầu tiên trên #151 (16 phút sau boot) |
  | 215 | **1,8 s** | PASS (ct=4, ended=true, restart 3→3) | Lần chạy WebKit đầu tiên trên #153 NHƯNG boot đã 66 phút tuổi lúc harness chạy, GST replay xong 16:33:20Z |
  | 216 | **1,2 s** | PASS (ct=4, ended=true, restart 3→3) | Lần chạy WebKit đầu tiên trên #154, boot đã 39 phút tuổi lúc harness chạy, GST replay xong 18:38:44Z |
  | 217 | **0,7 s** | PASS (ct=3,667, ended=false, restart 3→3) | Lần chạy WebKit đầu tiên trên #155, boot đã 42 phút tuổi lúc harness chạy, GST replay xong 20:53:56Z |
  | 218 | **0,8 s** | PASS (ct=4, ended=true, restart 3→3) | Lần chạy WebKit đầu tiên trên #158, boot đã 48 phút tuổi lúc harness chạy, GST replay xong 03:24:04Z |

- **Luật phân biệt: sync lần1 chậm >6 s → E4 FAIL; sync nhanh <2 s → E4 PASS — 9/9 điểm khớp, không có ngoại lệ.** Cả 2 lần FAIL đều có W1 ×3 PASS + W2 PASS (fail chỉ ở E4 — assertion `ended` không latch khi clip 4 s chạm cuối sau chuỗi restart); cả 2 lần FAIL đều có playhead kẹt/chậm quanh 3.5–3.9 trong lúc chờ E4. Đợt 218 là điểm PASS thứ 7 liên tiếp với sync nhanh, củng cố luật.
- **Kết luận T8 (parent phán cuối): E4 FAIL là FLAKE do cold-start / đồng bộ lần đầu chậm (WebKit/GST chưa ấm), KHÔNG phải lỗi code thật.** Không sửa code ship; không cần chạy lại chẩn đoán đợt này (218 PASS đã là bằng chứng chạy lại tự nhiên — cùng script, cùng cây, chỉ khác boot/tuổi boot). Nếu E4 FAIL tái hiện ở một đợt có sync lần1 NHANH (<2 s) thì kết luận này bị bác và phải điều tra lại như lỗi thật.
- E4 FAIL không tạo trigger B1/B2 (check-fresh pha 84l10 đợt 218: OK maxspan=0s wd=0 maxgap=13s, HB128=6) — fail verdict, không phải stall. Đợt 218: check-fresh 84l10 OK maxspan=0s wd=0 maxgap=13s, HB128=6.
- 84l10 fail/kẹt (WebKit) nay **5/41 ≈ 12%** (192 #28 stall W2, 198 #31 stall W1-lần3, 201 E4 FAIL flake, 203 #32 stall startPlaying, 214 E4 FAIL flake — cộng thêm 215 PASS + 216 PASS + 217 PASS + 218 PASS). E4 là call-site duy nhất lặp lại trong họ fail/kẹt 84l10, nhưng cả 2 lần đều khớp luật sync-chậm ở trên.
- Chromium 84l10 đợt này E4 PASS (ct cuối=4, ended=true, restart 6→6) — đối chứng cùng clip, cùng boot. W1-lần1 Chromium đồng bộ 0,5 s; W1×3 delta đều +1 (không lặp lại artifact delta=+2 của đợt 217).

### D3. Nợ thí nghiệm GST — ĐÃ TRẢ, KHÔNG CÒN NỢ

- (k)-208 THẬT + (k)-212: thí nghiệm GST ĐÃ CHẠY đợt 212 + giả thuyết ĐƯỢC XÁC NHẬN; nợ 3 đợt (209/210/211) ĐÃ TRẢ; nợ nay 0. **T8-218 KHÔNG chạy thí nghiệm GST mới.**
- Theo dõi thêm (plugin nào trong 269 .so là thiết yếu) là TÙY CHỌN — **T8-218 KHÔNG làm** (harness đã 6/6 + O8 3/3 + đóng sổ trong hạn cờ sau reboot #158; đổi tên thư mục GST hệ thống trong lúc các luồng khác đang chạy WebKit là rủi ro không cần thiết). Nợ tùy chọn này KHÔNG có hạn, giao đợt sau nếu còn cần.

## §2. HARNESS 6/6 — TRÊN BOOT #158 DUY NHẤT

Driver đầy đủ `run-webkit-218t8.sh` (copy `run-webkit-217t8.sh`, relabel; chạy 6 pha WebKit + Chromium trong một driver): Xvfb riêng :199 + RAM sampler nền 30 s/lần + GATE-CHECK trước mỗi pha (T4 không giữ lock cả 6 pha).

| # | Engine / pha | Thời gian | exit | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 03:54:57–03:56:18Z | 0 | `KHÔNG FAIL` 03:56:13.608Z; **E4 PASS** (xem §D2); live_diags=0 |
| 2 | WebKit 85m4 | 03:56:34–03:58:55Z | 0 | `KHÔNG FAIL` 03:58:52.517Z; kẹt #35 không tái hiện; live_diags=0 |
| 3 | WebKit 86n2-hb128 | 03:59:11–04:03:13Z | 0 | `KHÔNG FAIL` 04:03:12.705Z; **P1 PASS 03:59:50.490Z**; live_diags=0 |
| 4 | Chromium 84l10 | 04:03:28–04:04:39Z | 0 | `KHÔNG FAIL` 04:04:32.485Z; live_diags=0 |
| 5 | Chromium 85m4 | 04:04:55–04:07:06Z | 0 | `KHÔNG FAIL` 04:07:00.208Z; live_diags=0 |
| 6 | Chromium 86n2-hb128 | 04:07:21–04:11:29Z | 0 | `KHÔNG FAIL` 04:11:26.223Z; live_diags=0 |

- Report JSON 6/6 `ok=true` (`finishedAt` khớp giờ KHÔNG FAIL tới mili-giây: 03:56:13.606Z vs 03:56:13.608Z — lệch 2 ms; 03:58:52.511Z vs .517Z — lệch 6 ms; 04:03:12.701Z vs .705Z — lệch 4 ms; 04:04:32.482Z vs .485Z — lệch 3 ms; 04:07:00.204Z vs .208Z — lệch 4 ms; 04:11:26.214Z vs .223Z — lệch 9 ms; cùng mẫu đợt 215/216/217). GATE-CHECK trước mỗi pha: 6/6 `T4 khong giu lock` — 0 chồng lấn với attempt T4 (harness chạy SAU T4.done + POSTBOOT #158; xem §1b). WATCHDOG-137: 0 dòng trong cả 6 log; LIVE-DIAG-189: 0 lần; FRESH-CONTENT-189: 0 lần; B1-TRIGGER-199: 0 lần; stall dirs: [] (không có).
- **Kẹt mới: 0 → cộng dồn GIỮ 35.** **Harness 6/6 — chuỗi 6/6: 9 → 10 (đề xuất)** (tiền lệ (g1)-209: đợt 6/6 thì chuỗi +1; lần 6/6 gần nhất: đợt 217). 84l10 WebKit PASS 12 → 13 (đề xuất); 86n2-P1 WebKit PASS 37 → 38 (đề xuất).
- RAM sampler `ram-218t8-webkit.log` (driver duy nhất — không có ram log Chromium riêng như 210): n=34 dòng. Balloon min 3.208.392 / **max 5.261.716 kB (81,7% trần)** / mean 4.733.561 kB; avail min 397 MB (04:09:55Z, pha Chromium 86n2, load1 4,38) / max 1.734 MB. Max balloon lúc 04:03:24Z (cuối pha WebKit 86n2, avail 1.176 MB, load1 1,59).
- Quan sát nhỏ (không phải lỗi sản phẩm): P6-wait Chromium 86n2 có 20 dòng (WebKit 86n2: 18 dòng — 217: 18+18); P6 chạy ĐỦ 90 s cả 2 engine — chênh 2 dòng là nhiễu nhịp lấy mẫu, không phải trigger (xem F-218-T8-4).

## §B. H3 — 0 dữ liệu mới đợt này (kẹt #35 không tái hiện; O8 WebKit PASS 2/2)

- Kẹt #35 không tái hiện nên H3 không có thêm bằng chứng ủng hộ hay phản bác đợt này. Giả thuyết H3 GIỮ NGUYÊN với 3 call-site (#33 resetPlayhead0, #34 sampleFor P5-phaseB-long, #35 waitForPlaySync P3). Phân biệt với #179: #179 là lớp V4 (0 dòng HB128 trong lúc kẹt — im lặng); #33/#34/#35 là lớp V2 (HB128 chảy đều — đóng băng nội dung).
- O8 WebKit PASS 2/2 đợt này KHÔNG phải kẹt H3 (không có dòng HB128 nào đóng băng — S1 PASS ngay, phát bình thường; xem §A). Không phải H1 (T4 đã đóng, poller thoát, 0 attempt lúc harness chạy 03:54:57Z), không phải H2 (ENOSPC — dpkg.log #158 777 dòng ổn định sau replay; ENOSPC #158 FINAL xem T9-218).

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

Cây lúc đóng: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt 218 (ổn định từ đợt 212; 0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #158 không đổi file repo).

### §C2. B2 offline (chạy trên 8 ca — 7 ca cũ KHỚP HỆT đợt 214/215/216/217 + 1 ca #35 đã có từ 214; chạy lại sau harness, kết quả hệt tiền kiểm)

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

Chạy với `--now=<last_ts thật> --until=<last_ts thật>` (tiền lệ 209–217; xem F-216-T8-6 — phải truyền timestamp thật, không truyền chữ "last_ts"). Diff vs log B2 offline đợt 217: KHÔNG ĐỔI (8/8 ca khớp hệt — ca waitforplaysync chính là chữ ký kẹt #35).

### §C3. B1 / B2 live — 0 trigger trên 6 pha (check-fresh `--now` / `--until=<last_ts thật>` sau từng pha)

| Pha | Kết quả | maxspan | wd | maxgap | HB128 |
|---|---|---|---|---|---|
| WebKit 84l10 | OK (E4 PASS) | 0s | 0 | 13s | 6 |
| WebKit 85m4 | OK | 5s | 0 | 9s | 19 |
| WebKit 86n2-hb128 | OK | 85s | 0 | 11s | 39 |
| Chromium 84l10 | OK | 0s | 0 | 10s | 5 |
| Chromium 85m4 | OK | 10s | 0 | 10s | 19 |
| Chromium 86n2-hb128 | OK | 95s | 0 | 10s | 41 |

- **B1 live: 0 trigger → đợt SẠCH; chuỗi live sạch 11 → 12 (đề xuất)** (tiền lệ (g2)-212: đợt sạch +1; các đợt có trigger thì chuỗi đứng yên — 213/214 GIỮ 8). P6-wait 18 dòng (pha WebKit 86n2) + 20 dòng (pha Chromium 86n2) — P6 chạy ĐỦ 90 s cả 2 engine.
- **B2 — ĐỊNH NGHĨA VÙNG (đứng, theo (g2)-213 + T8 §C3 đợt 214, parent chấp nhận ở (g2)-214 thật):** B2 = tập hợp MỌI tag HB128 mà harness phát ra trong lúc chạy + kẹt mù không tag (V4/V5) trong lúc chạy harness. **Bất kỳ trigger V2/V4/V5 nào trong lúc chạy harness đều tính vào B2.** Đợt này 0 trigger → không có ca nào phải phán theo tag → **B2 12 → 13 (đề xuất)** (tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi; 213/214 có kẹt trong vùng nên GIỮ 9; 215 sạch → 9 → 10; 216 sạch → 10 → 11; 217 sạch → 11 → 12).
- **B2 dữ kiện #28: KHÔNG ĐO ĐƯỢC từ phía T8** (T9-218 chưa đóng lúc T8 đóng — T10 lấy số B2 từ T9-218 nếu có). Đây là B2 của T9 (load1 spike), khác B2 vùng của T8 ở trên — hai khái niệm cùng tên, không lẫn.
- Ghi chú đếm: HB128 các pha đợt này = **6/19/39/5/19/41** (đợt 217: 6/20/43/5/19/39) — chênh lệch 85m4 WebKit −1, 86n2 WebKit −4, 86n2 Chromium +2 — chỉ là nhiễu đếm mẫu, không phải trigger, không đổi verdict (xem F-218-T8-5). maxspan Chromium 86n2 95 s (217: 85 s) — P6-wait 90 s + ~5 s chuyển pha; tất cả OK, wd=0.

### §C4. V2 / V4 / V5 — replay trên log sạch (tiền kiểm ~02:51Z + hậu kiểm ~04:22Z, không thêm entry mới)

- **V2 (f''): 10/10 kẹt** (lớp HB128 chạy) — không đổi so với 217 (đã gồm kẹt #35 từ đợt 215). **V4: 5/5 kẹt mù** — không đổi. **V2+V4: 15/15 kẹt, 0 FP trên 59 log sạch duy nhất** (không đổi; KHÔNG thêm entry mới). Pre-check = post-check, diff trống cả 3 script.
- **V5: 5/5 kẹt mù** (179-ket-85m4, 180-ket-86n2-std, 192-ket-84l10, 197-ket-85m4, 198-ket-84l10) — phát hiện sớm hơn V4-live 598–673 s; không fire 10/10 kẹt lớp V2 (nay gồm 214-ket-85m4) — đúng thiết kế. **0 FP trên 59 log sạch duy nhất.**
- Hồi quy check-fresh-218t8.py vs 197t8.py: **77/77 log KHỚP HỆT** (không đổi so với 217 — không thêm entry log mới vào tập hồi quy đợt này; log 218 sẽ vào tập từ đợt sau theo quy trình).

### §C5. V5 GIỮ LIVE — ĐỀ XUẤT (parent quyết)

- Bằng chứng: 15/15 kẹt + 5/5 kẹt mù + 0 FP trên 59 log sạch duy nhất (không đổi so với 217) + hồi quy 77/77 + **harness 6/6 sạch, 0 trigger live + O8 3/3**. **Đề xuất: V5 GIỮ LIVE.** Không có bằng chứng nào chống lại V5 đợt này.

### §C6. Debroot / selfcheck / cell mới (boot #157, rồi #158)

- Selfcheck #1 02:50:32Z (#157 — trước harness): libs 6/6 CÓ; gst-inspect CÓ (1.624 dòng); plugin dir 269 .so (thư mục thật); libgst* 79; dpkg 1.510; cache 174; lists 39. Balloon 4.547.496 kB.
- **Selfcheck #3 03:52:55Z (#158 — sau replay, trước harness): libs 6/6 CÓ; gst-inspect VANG (gstreamer1.0-tools chưa cài — xem F-218-T8-2); plugin dir 269 .so (qua symlink → debroot, vá tạm K1); libgst* 79; libgstreamer-1.0.so.0 CÓ; gst-plugin-scanner VANG; dpkg.log 777 dòng; cache 108; lists 75.** Debroot còn nguyên qua reboot #157→#158: 269 plugin GST + libs (F-197-T8-1 — boot mới chạy WebKit nhờ debroot + replay nhanh).
- **GST #158 lúc harness: thư mục hệ thống là SYMLINK → debroot** (`/usr/lib/x86_64-linux-gnu/gstreamer-1.0` → `/home/hatch/workspace/tmp-q6r3-debroot/usr/lib/x86_64-linux-gnu/gstreamer-1.0`, vá tạm K1, ephemeral — theo log postboot độc lập của T56-218); đếm qua symlink = 269 .so; T56 kiểm độc lập PASS (đủ isomp4 + libav, đủ 11 package WebKit/GST, KẾT LUẬN ĐỦ ĐIỀU KIỆN chạy WebKit). gst-plugin-scanner vẫn VANG trên #158 (không phân biệt kẹt/pass — tiền lệ F-197-T8-1).
- **Boot #157 (lúc mở đợt): GST hệ thống thật 269 .so, gst-inspect CÓ (1.624 dòng)** — replay #157 cài 02:46:39Z (T56-218; POSTBOOT_PASS #157 poll=0). KHÔNG có symlink GST → debroot trên #157 lúc mở đợt (thư mục thật).
- Postboot độc lập T8 ~03:52Z (#158): libs CÓ + debroot 269 plugin + node + vite + Xvfb + minibrowser-gtk trong webkit-2388 + chromium-1254 → **ĐỦ ĐIỀU KIỆN chạy WebKit + Chromium** (nhờ debroot + replay; hệ thống lúc đó đã 269 plugin qua symlink).
- Balloon ~5,26 GB max lúc harness (04:03:24Z); max sampler 5.261.716 kB (81,7% trần) — cao hơn 217 (80,9%) một chút; thấp hơn 216 (87,2%).

## §E. CHECKLIST CHO AGGREGATE (đề xuất — parent/T10 quyết)

- **(a)** Harness **6/6** trên boot #158 (WebKit 84l10 E4 PASS + WebKit 85m4 PASS + WebKit 86n2-hb128 PASS + Chromium 3/3 PASS — 03:54:57–04:11:29Z); O8 **3/3** (WebKit 21/21 ×2 + Chromium 21/21 — chạy lại sau replay #158, xem §A); **kẹt #35 KHÔNG tái hiện lần thứ tư liên tiếp + ĐÃ VÀO corpus V2 từ đợt 215** (V2 10/10); yên #86 **0/1 LƯỢT HỢP LỆ** (T4-218: att1 #157 median 84,0 ms LOP B VI PHẠM B1+B2; att2 #157 16/20 exit 2 wedged sau pass 16 median 57,5 ms LOP B VI PHẠM B1+B2; att3 #158 median 83,0 ms LOP B VI PHẠM B1+B2). P4 harness 55/56 ×3, chỉ N2a (P4-218: LIMITS 33.074 B, .done 2.947 B, 04:32:05Z; verdict CHẤP NHẬN CÓ ĐIỀU KIỆN). P3-218: J15 live 38/38, offline 0/223, N11b n=11 ĐẠT 9/11 (P3-218: LIMITS 23.805 B, .done 136 B, 04:29:11Z; verdict CHẤP NHẬN CÓ ĐIỀU KIỆN).
- **(b)** **FULL PASS: KHÔNG CÓ** — chân yên đã ✗ (0/1) nên tối đa 4/5 chân (harness 6/6 ✓; O8 3/3 ✓; parity P4 55/56 ✗ — chỉ N2a; live-check T9 chưa đóng lúc T8 đóng — T10 lấy từ T9-218). Chuỗi full pass: GIỮ 0 (chờ parent/T10).
- **(g1)** Chuỗi 6/6 **9 → 10** (đợt 6/6 — lần đầu kể từ 217; tiền lệ (g1)-209); 84l10 WebKit PASS **12 → 13**; 86n2-P1 WebKit PASS **37 → 38**; kẹt mới 0 → cộng dồn **GIỮ 35**. E4 FAIL: **FLAKE ĐỨNG** (phân tích §D2 — luật sync lần1: chậm >6 s → FAIL, nhanh <2 s → PASS, 9/9 điểm khớp; parent phán cuối). **Gate: GATE-FOUND poll=42 03:49:37Z (waiter-2, đường .done thật + postboot #158)** — xem §1b. **Boot đo thực tế #158 (btime 03:06:40Z), không phải #157 như brief — reboot 03:06:40Z giữa đợt. Boot #157 (btime 02:32:29Z) sống 2.051 s rồi chết. T4 đo att1+att2 trên #157, att3 trên #158; harness chạy trên #158.**
- **(g2)** B1 live 0 trigger → đợt SẠCH, chuỗi live sạch **11 → 12** (đề xuất); B2 **12 → 13** (đề xuất — tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi). B2 dữ kiện #28 KHÔNG ĐO ĐƯỢC từ phía T8 (T9-218 chưa đóng lúc T8 đóng).
- **(j1)** V5 GIỮ LIVE; **(j2)** N2a: theo P4-218 (T8 không tự đặt số).
- **(k)** Nợ thí nghiệm GST **ĐÃ TRẢ từ đợt 212, nợ nay 0** — T8-218 không chạy thí nghiệm mới; theo dõi thêm (plugin nào thiết yếu) là tùy chọn, không làm đợt này (xem §D3). **Nợ F-217-T8-1 (chạy lại O8 WebKit sau replay) ĐÃ TRẢ đợt này: O8 3/3 trên #158 (xem §A). Nợ mới: KHÔNG.**
- **(m)** Yên #86 **0/1 LƯỢT HỢP LỆ** (hết ngân sách 3/3; att1 #157 20/20 exit 0 median 84,0 ms LOP B VI PHẠM B1+B2; att2 #157 16/20 exit 2 wedged sau pass 16 median 57,5 ms LOP B VI PHẠM B1+B2; att3 #158 20/20 exit 0 median 83,0 ms LOP B VI PHẠM B1+B2 — theo T4-218). **Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 3** (#84 0/1 → #85 0/1 → #86 0/1); **P3' GIỮ 60** (theo T4-218); chuỗi median n=55 GIỮ, mean 47,8818. Labellag (b) 0 occ — chuỗi 0 occ GIỮ 0 (đề xuất, theo T4-218). Lag5 0 event (cả 3 attempt — theo T4-218). **B2 #28 + live-check #37: T9-218 chưa đóng lúc T8 đóng — T10 lấy từ T9-218.** (m) #56 attempt 60: theo T2-218 (T2-218 đã đóng lúc T8 đóng). (m) #154 FINAL: theo T2-218. Boot #157 (416632e8, btime 02:32:29Z) chết ~03:06:40Z, sống 2.051 s; boot #158 (a4d44c34, btime 03:06:40Z) là boot hiện tại, T01-218 survey (T01-218 đã đóng — GAP §145 xem T01-218). Holder GIỮ 0; harness (A) theo T56-218. ENOSPC: theo T56/T9-218.
- **(n)** Boot đo #158 (a4d44c34, btime 03:06:40Z); 0 pha harness nào chạy trên boot khác (#157 đã chết trước khi harness chạy — reboot 03:06:40Z; #159 chưa xuất hiện lúc T8 đóng). **Số run/CA/OUTAGE/lặng/E-247: T7-218 ĐÃ ĐÓNG lúc T8 đóng — T10 lấy từ T7-218, T8 không tự đặt số.**
- **(p)** **T8 0 VI PHẠM W1 đợt này** (0 dòng poll có timestamp trong 3 cửa W1 + 0 file T8 có mtime trong cửa — parse python, xem §8; mọi lần ghi khác của T8 đều NGOÀI cả 3 cửa: setup 02:48–02:52Z + selfcheck #1 02:50:32Z + tiền kiểm replay ~02:51Z — trước W1a 02:52:57Z; waiter-2 restart 03:08:31Z + selfcheck #3 03:52:55Z + rebuild fixture ~03:54Z + harness 03:54:57–04:11:29Z + check-fresh ~04:12Z + O8 04:13–04:19Z + hậu kiểm ~04:22Z — sau W1c đóng 03:29:22Z). **T4 đề xuất 6 VI PHẠM NHẸ của các luồng khác đợt này** (F-218-T4-3 T01 LIMITS+.done/W1a; F-218-T4-4 x2 P1 W1a+W1b; F-218-T4-5 T2 drift/phi/eperm/W1a; F-218-T4-6 x2 T5 LIMITS/W1b + T7 LIMITS/W1b — theo T4-218; parent/T10 phán ở §14.1(p1)-218; T8 chỉ xác minh phần mình: 0 lần ghi trong cửa). Chuỗi 0 vi phạm **GIỮ 0 (đề xuất — đợt 218 KHÔNG sạch W1 toàn diện theo T4-218; T8 chỉ xác minh phần mình).** **GATE: GATE-FOUND poll=42 03:49:37Z (waiter-2, đường .done thật + postboot #158)** — xem §1b.
- **(q)** T8 đóng góp: 1 LIMITS này (scripts/logs/JSON O8 + JSON harness + 0 thư mục diag kẹt — không có kẹt đợt này — là bằng chứng trên đĩa tại `hidden_files/round218-t8/` (repo), KHÔNG stage — tiền lệ 17 đợt liên tiếp (201–217); xem §9). **T9-218 CHƯA ĐÓNG lúc T8 đóng** — số ENOSPC/E-247/B2 #28/live-check #37 chờ T9-218 + T10-218 (T7-218 + P3-218 đã đóng); T8 không tự đặt số thay. Chuỗi (q) theo mẫu (q)-217 thật: T10-218 trước 225 → sau 226; điều phối-218 = 227; parent-218 trước 227 → sau 228 (parent-217 = 227; tổng điền sẵn 25; đợt sạch 17 — xem §V; T10/parent quyết cuối).

## §F. DIAG W2-SETUP — KHÔNG CHẠY (không có kẹt)

- Không có kẹt đợt này (harness 6/6, 0 trigger) → `run-diag-84l10-w2setup-218t8.sh` / `build-84l10-w2setup-hb128.py` không cần chạy. Script giữ nguyên từ 217 (build md5 `646e17ec` KHÔNG ĐỔI; run-diag md5 đo lại đợt này, xem §5). Chẩn đoán E4 đã có đủ từ log 84l10 (HB128 + W1-lần1 sync 0,8 s) + đối chiếu 201/212/213/214/215/216/217 (xem §D2). O8 WebKit PASS 2/2 — không cần chẩn đoán crash (xem §A).

## §5. CÂY LÚC ĐÓNG + MD5 SCRIPT 218T8 (đo lại từ đĩa đợt này)

- Cây: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt (0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #158 không đổi file repo).
- Script 218t8 (md5 8 ký tự đầu, ĐO LẠI lúc đóng — relabel 217t8→218t8 đổi nội dung tự trỏ nên md5 khác 217t8 dù logic KHÔNG ĐỔI, ngoại trừ các mục ghi rõ): check-fresh `c310e913`, diag-stall `7ed8bc54`, extract `a5b30103`, wait-t4-t5 `1e8109a1` (**ĐỔI — FLAG_T4 sang ROUND218 + deadline 23:00Z → 05:00Z + POSTBOOT fallback thêm round217-t56**), wait-t4-t5-late `c060059c` (cùng sửa, deadline 05:35Z), run-webkit `ea90347e`, run-chromium `5ecbd120` (không chạy đợt này — Chromium chạy trong run-webkit), replay-1c `4ff8ab31`, replay-f-fix `753289f1`, replay-wallclock `faa5ec07` (LOGS dùng chung, không thêm entry mới — md5 đổi chỉ do relabel), build-w2setup `646e17ec` (KHÔNG ĐỔI), selfcheck `0762cadf`, o8-driver `a6de8470` (**ĐỔI — thêm gate POSTBOOT/GST (F-217-T8-1) + sửa đường gate sang goals hidden_files (F-218-T8-3) + gst-inspect chỉ là chẩn đoán (F-218-T8-2)**), o8-s1-probe `5629780f` (KHÔNG ĐỔI), eperm-retry `7817da4b` (KHÔNG ĐỔI), gst-exp `164e571e` (KHÔNG CHẠY đợt này — nợ đã trả), planb-b2-offline `451fb454` (ĐỔI — relabel; 8 ca không đổi nội dung), launch-test `61138ad8`, verify-163 `33b05d38`, run-diag-84l10-w2setup `b3dae323`, run-diag-84l10-rerun `4404cbbc`, run-control-86n2-std `f2ad1dc9`, run-pilot-86n2-hb128 `ec4ed5a6`, run-pilot-chromiumonly `8eeeb9f4`, rebuild-fixtures `9344ff4c`. GHI CHÚ: (1) run-chromium-218t8.sh là driver Chromium-riêng (di sản cell #124) — KHÔNG chạy đợt này (Chromium chạy trong run-webkit); (2) selfcheck OUT ghi file riêng theo boot_id (F-212-T8-1) — đợt này có 2 file (`selfcheck-postboot-218t8-boot416632e8.txt` #157 + `selfcheck-postboot-218t8-boota4d44c34.txt` #158); (3) extract SUM đọc CẢ 2 summary với fallback 1 file (F-211-T8-1); (4) deadline waiter đổi 23:00Z → 05:00Z, waiter-late 23:35Z → 05:35Z; (5) waiter-1 CHẾT CÙNG reboot #158 (poll 15 cuối 03:06:28Z) — đã restart waiter-2 03:08:31Z (APPEND, F-192-T8-1); runtime restart giết cả monitor gate của T8 (khôi phục bằng kiểm đĩa + restart monitor, xem F-218-T8-1).
- Symlink `t8-diag-stall.sh` → `diag-stall-218t8.sh` ở cả 3 nơi (apps/web/scripts/, goals hidden_files/, round218-t8/) — đã kiểm bằng `readlink` lúc setup.

## §6. DỌN DẸP + KIỂM CUỐI (extract-218t8.py, chạy ~04:23Z)

- ps sót T8 (Xvfb :199 / MiniBrowser / WebKitWebProcess + clicktest T8): **0**; clicktest T8: 0. X11 files: 1 (X193 — KHÔNG phải của T8; X199 của T8 đã unlink trong trap cleanup của driver).
- Lock `vite-lock-v2`: **TRỐNG** (harness nhả sau pha cuối 04:11:29Z; O8 driver nhả trong trap cleanup 04:19:26Z); hàng đợi: 0 ticket + 71 cooldown.
- Boot lúc extract: `a4d44c34` | btime 1796008000 — **boot #158 (boot đo harness; boot #157 đã chết 03:06:40Z — xem §1b)**.
- Waiter: 45 dòng poll ghi trong log (8 waiter-1 + 37 waiter-2) + GATE-FOUND True (poll=42 waiter-2, 03:49:37Z) + WAIT-DEADLINE False; REBOOT False trong log waiter (waiter-1 chết theo reboot, waiter-2 khởi động mới — reboot ghi ở §1/§1b/F-218-T8-1, không giấu).
- GST sau O8: **thư mục GST hệ thống là symlink → debroot, 269 .so** (kiểm 04:16:03Z trong O8-GATE: gst_so=269; gst-inspect 0 dòng — xem F-218-T8-2); lock đã nhả.
- **.done viết SAU KHI LIMITS đóng băng** — không sửa LIMITS sau .done (quy tắc đứng).

## §7. GIỚI HẠN (những gì T8 KHÔNG làm / KHÔNG biết)

- T8 không đo lại P1/P2/P3/P4 (đó là việc của các luồng P — xem LIMITS P1–P4-218). T8 chỉ xác minh harness/O8/V2/V4/V5/B1/B2 + phân tích kẹt #35 + E4 FAIL + chạy lại O8 WebKit.
- T8 không xác định số run/CA/OUTAGE/lặng (T7-218 đã đóng lúc T8 đóng — T10 lấy từ T7-218); không xác định ENOSPC/E-247/B2 #28/live-check #37 (T9-218 chưa đóng lúc T8 đóng).
- T01-218 survey #157/#158 — T8 không tự đặt số #157/#158 là ỨNG VIÊN hay XÁC NHẬN (parent/T10 quyết); T01-218 viết GAP §145 + SỬA GAP §144 (đã đóng lúc T8 đóng).
- gst-plugin-scanner VANG trên #158 (CÓ gst-inspect 0 dòng sau replay — gstreamer1.0-tools chưa cài) — không phân biệt kẹt/pass (harness chạy qua debroot; O8 chạy qua LD_LIBRARY_PATH debroot + thư mục GST 269 plugin qua symlink; xem §C6 + F-218-T8-2); không phải lỗi mới (tiền lệ F-197-T8-1).
- T8 không phán nguồn gốc §14.2-217 (không có tranh chấp đợt này — aggregate-217 bản parent ổn định qua 3 lần kiểm; xem §V) — chỉ ghi bằng chứng kiểm trên đĩa; phán xử gate §1b thuộc T10-218/parent.
- T8 không phán FULL PASS 5 chân (xem §E (b)) — chỉ đề xuất 2 chân của T8 đạt (harness 6/6 + O8 3/3) + 1 chân ✗ (yên); parent/T10 phán.
- T8 không phán các sự kiện W1 của luồng khác trong cửa W1 đợt 218 (F-218-T4-3..6 theo T4-218 — parent phán ở §14.1(p1)-218); T8 chỉ xác minh phần mình: 0 lần ghi trong cửa.
- T8 không kết luận nguyên nhân gốc của reboot #158 (chỉ có bằng chứng trên đĩa §1b + F-218-T8-1) — T01/T56-218 survey boot #158.

## §8. LỖI MỚI + NỢ CŨ

- **F-218-T8-1 (reboot #158 lúc 03:06:40Z giữa đợt — MỚI, ghi nhận):** #157 chết ~03:06:40Z (sống 2.051 s), GIỮA att2 (đóng 03:04:33Z) và att3 của T4. Hậu quả: (a) waiter-1 chết ở poll 15 (03:06:28Z) — đã restart waiter-2 03:08:31Z (APPEND, F-192-T8-1); (b) poller + watcher của T4 chết (F-218-T4-1) rồi resume (poll-wait + windows-watcher-resume2), W1c chạy trên #158 03:25:32–03:29:22Z; (c) runtime restart giết cả monitor gate của T8 (proc_3209c7a07238 + sleep-check proc_74419fec13c1 — không có kết quả xác nhận; khôi phục bằng kiểm đĩa trực tiếp 03:07:43Z + restart monitor); (d) /tmp fixture mất theo reboot (đã rebuild sau gate, md5 khớp 4/4); (e) GST hệ thống về 0 + dpkg.log về 2 dòng, replay #158 chạy lại (POSTBOOT #158 03:24:04Z). Bài học: **sau mỗi lần runtime restart, kiểm đĩa ngay (waiter log + boot_id + T4 .done) thay vì tin monitor cũ còn sống** — monitor nền chết cùng runtime restart mà không báo.
- **F-218-T8-2 (gst-inspect VANG trên #158 + GST hệ thống là symlink → debroot — MỚI, ghi nhận, chưa ngã ngũ mức độ):** selfcheck #3 03:52:55Z: gst-inspect-1.0 VANG (gstreamer1.0-tools chưa cài), gst-plugin-scanner VANG; plugin dir đếm 269 .so NHƯNG thư mục hệ thống là symlink → debroot (vá tạm K1, ephemeral — theo log postboot độc lập T56-218); dpkg.log 777 dòng (vs 1.510 trên #157). T56 kiểm độc lập PASS (đủ isomp4 + libav, đủ 11 package WebKit/GST, KẾT LUẬN ĐỦ ĐIỀU KIỆN chạy WebKit) và harness 6/6 + O8 3/3 trên #158 CHỨNG MINH thực nghiệm môi trường đủ chạy. Hệ quả cho T8: **gate O8 sửa lại — gst-inspect chỉ là chẩn đoán, không phải điều kiện gate** (gate theo brief là POSTBOOT/GST). Giao đợt sau: T56/T01 xác định vì sao replay #158 không cài gstreamer1.0-tools + symlink GST có phải trạng thái đứng hay vá tạm.
- **F-218-T8-3 (gate O8 mới dùng sai đường HF — MỚI, ghi nhận, ĐÃ SỬA trong lượt):** o8-driver lần 1 (04:13:02Z) kiểm POSTBOOT ở repo `hidden_files/round218-t56` (KHÔNG tồn tại — POSTBOOT nằm ở goals `hidden_files`) nên gate poll 1–3 đều postboot=0 dù cờ đã có từ 03:24:04Z. T8 phát hiện qua log poll, kill driver 04:15:35Z (trap nhả lock sạch), sửa đường gate sang goals `hidden_files`, chạy lại lần 2 → GATE-PASS poll=1 04:16:03Z. Bài học: **gate mới phải kiểm bằng tay 1 poll trước khi chạy driver đầy đủ** (lỗi đường chỉ lộ khi gate chạy thật — waiter dùng HF goals nên không lộ). Log lần 1 bị truncate khi lần 2 khởi động — sự kiện ghi lại ở đây, không giấu.
- **F-218-T8-4 (P6-wait Chromium 86n2 20 dòng vs WebKit 18 dòng — MỚI, ghi nhận, không phải lỗi):** P6 chạy ĐỦ 90 s cả 2 engine; chênh 2 dòng là nhiễu nhịp lấy mẫu 5 s. Không điều tra thêm.
- **F-218-T8-5 (HB128/maxspan chênh nhẹ so với 217 — MỚI, ghi nhận, không phải lỗi):** HB128 6/19/39/5/19/41 (217: 6/20/43/5/19/39); maxspan Chromium 86n2 95 s (217: 85 s); maxgap 9–13 s (217: 8–14 s). Chỉ là nhiễu nhịp lấy mẫu 5 s; check-fresh 6/6 OK, wd=0, không trigger. Không điều tra thêm.
- **F-217-T8-1 ĐÃ ĐÓNG (O8 WebKit crash 3/3 đợt 217 — chạy lại đợt này):** O8 WebKit PASS 2/2 trên #158 sau replay (21/21 ×2) — giả thuyết nhiễu boot lạnh ĐƯỢC XÁC NHẬN (xem §A). Không còn nợ chạy lại.
- **F-217-T8-2 KHÔNG LẶP LẠI (aggregate bị viết lại giữa đợt):** aggregate-217 bản parent ổn định qua 3 lần kiểm (02:44Z, 02:54Z, 04:25Z), không có lần viết lại nào trong lúc T8 làm việc.
- **F-217-T8-3 KHÔNG LẶP LẠI (E4 ct cuối khác đợt trước):** đợt này E4 ct cuối=4/ended=true (giống 216, khác 217: 3,667/false) — biến thiên lấy mẫu cuối, không phải tín hiệu; verdict PASS đúng tiêu chí.
- **F-217-T8-4 KHÔNG LẶP LẠI (O8 WebKit crash):** O8 WebKit PASS 2/2 đợt này (xem §A).
- **F-217-T8-5 KHÔNG LẶP LẠI HOÀN TOÀN (HB128/maxgap chênh):** vẫn có chênh nhẹ (F-218-T8-5) nhưng cùng lớp nhiễu nhịp lấy mẫu, không đổi verdict.
- **F-216-T8-1 LẶP LẠI MỘT PHẦN (reboot giết waiter-1 + watcher + /tmp fixture):** đợt này reboot #158 giết waiter-1 (poll 15) + poller/watcher T4 + /tmp fixture — đã restart waiter-2 (APPEND) + rebuild fixture sau gate (md5 khớp 4/4); khác 216 ở chỗ T4 resume được và chạy att3 trên boot mới (không mất attempt).
- **F-216-T8-2 KHÔNG LẶP LẠI (waiter poll linger sau reboot):** đợt này không có poll nào sau reboot mà không thuộc waiter-2 (waiter-1 chết cùng reboot; waiter-2 log riêng bằng header KHOI DONG LAI).
- **F-216-T8-3 KHÔNG LẶP LẠI (dòng "trùng giờ cửa" trong log waiter):** parse python đợt này tìm 0 dòng poll có timestamp trong cửa (11 poll im lặng đúng luật).
- **F-213-T8-1 KHÔNG LẶP LẠI (ghi trong W1 live):** đợt này 0 lần ghi của T8 trong bất kỳ cửa W1 nào. Kỷ luật kiểm gate tươi trước mỗi lần ghi đã giữ.
- **F-212-T8-5 KHÔNG LẶP LẠI (ghi trong W1-ACTIVE stale):** đợt này không có W1-ACTIVE stale nào (T4 xác nhận 0 marker cũ lúc mở windows.md 02:44Z; reboot #157→#158 xảy ra sau khi T4 đóng att2, mọi marker cũ đã chết theo reboot).
- **F-207-T8-4 KHÔNG LẶP LẠI HOÀN TOÀN (lệch gate):** harness + O8 chạy SAU khi T4 đo xong (LIMITS T4 đóng băng 03:47Z, .done 03:48:39Z) + có POSTBOOT_PASS mới cho boot đo #158 — nhưng T4 đo att1+att2 trên #157 (khác boot harness #158) — ghi rõ ở §1b, parent/T10 phán gate.
- Nợ cũ đứng: 85m4 (38.737 B), 86n2-hb128 (43.653 B), 86n2-std (39.194 B), o8-s1-probe (55.280 B) vượt trần push 37.768 B — không đổi nội dung từ các đợt trước; push xử lý bằng ENABLE_PRIVSEP=0 (tiền lệ các đợt). Kẹt #35 ĐÃ VÀO corpus V2 từ đợt 215 — không còn nợ corpus. **Nợ mới: KHÔNG (F-217-T8-1 đã đóng; F-218-T8-2 giao T56/T01 xác định replay #158).**

## §9. FILE ĐỔI + STAGE (paths NUL-delimited)

- Stage tại `~/workspace/repo-1-push/paths-loop/phase9-round218-t8-harness-o8.txt`: **CHỈ `docs/PHASE9_ROUND218_T8_LIMITS.md`** — tiền lệ 17 đợt liên tiếp (201–217: paths file của T8 chỉ chứa LIMITS). Scripts 218t8 + log/smoke + JSON harness + JSON O8 là bằng chứng trên đĩa tại `hidden_files/round218-t8/` (repo), KHÔNG stage (không phải file repo; push chỉ lấy entry trong paths file).
- Không stage binary: `.mp4` copy trong o8-*/ (fixture copy, không phải sản phẩm), `.png` trong *-scratch/ (ảnh chụp màn hình harness), `__pycache__/`, `*-scratch/`, `o8-chromium/chrome-userdata/` — tất cả nằm ngoài paths file.
- T8 không đổi file nào ngoài `hidden_files/round218-t8/` (repo) + LIMITS này + paths file + `.done` (xem §6). Không sửa MEMORY.md, không sửa aggregate 204–217, không sửa LIMITS luồng khác. Symlink `t8-diag-stall.sh` ở 3 nơi trỏ sang `diag-stall-218t8.sh` (đổi symlink, không đổi nội dung target).

## §V. XÁC MINH TRÍCH DẪN + QUÉT MẠO DANH (quét lúc đóng, ~04:25Z — mọi md5 kèm giờ đo)

- **Nguồn quyết T8 dùng:** aggregate-217 **91.085 B, md5 `5110d282`** (§14.2-217 bản parent viết lượt handoff 06:35 +07 30/11/2026, run 229). T8 kiểm live 3 lần: **02:44Z: 91.085 B / `5110d282`** (khớp brief); **02:54Z: 91.085 B / `5110d282`, mtime 00:06:20Z KHÔNG ĐỔI**; **04:25Z: 91.085 B / `5110d282`, mtime 00:06:20Z KHÔNG ĐỔI**. Không có lần viết lại nào trong lúc T8 làm việc.
- **Trạng thái đĩa lúc T8 đóng (~04:25Z):** aggregate-217 91.085 B `5110d282` ✓ (mtime 00:06:20Z, không đổi); T4 LIMITS 38.984 B `dffae4aa` (03:47Z) ✓ + .done 1.338 B `30b94e78` (03:48:39Z) ✓; T4 LIMITS trích aggregate-217 `5110d282` + §14.2-217 bản parent, khớp brief; T2 LIMITS đã đóng (03:33Z); T01 LIMITS đã đóng (02:54Z); P1/P2/T5/T7/T56 đã đóng (LIMITS + .done trên đĩa lúc T8 đóng); P4 LIMITS 33.074 B (04:29:32Z) + .done 2.947 B (04:32:05Z) ✓; P3 LIMITS 23.805 B (04:28:27Z) + .done 136 B (04:29:11Z) ✓; **T9-218 CHƯA ĐÓNG lúc T8 đóng** — T10-218 quét lại đủ 12/12 khi đóng aggregate. **KHÔNG có thư mục `round218-fabricated-*`** (quét goals hidden_files 04:25Z: chỉ có fabricated-* của các đợt cũ 198–217); **KHÔNG có script giả mạo parent mới** (kiểm ~04:25Z: /tmp không có file `*parent*`/`*fabricat*` mới; T8 KHÔNG chạy script đếm nào trong /tmp mà không tự viết mới; script đếm duy nhất T8 dùng là extract-218t8.py do chính T8 viết từ bản 217t8).
- **GAP lúc T8 đóng:** 1.443.190 B, mtime 02:51:16Z (T01-218 viết §145 + SỬA §144 theo aggregate-216 bản parent — T8 không tự kiểm nội dung §144/§145, đó là việc của T01-218/parent).
- **MEMORY.md:** T8 KHÔNG sửa MEMORY.md. T8 không kiểm MEMORY.md đợt này (giao parent/main agent + memory system).

## Verdict

**HARNESS 6/6 TRÊN BOOT #158 + O8 3/3 (CHẠY LẠI SAU REPLAY — F-217-T8-1 ĐÃ ĐÓNG) + V5 15/15 GIỮ LIVE — ĐỀ XUẤT CHẤP NHẬN (phần harness).** E4 FAIL kết luận FLAKE ĐỨNG (luật sync lần1, 9/9 điểm khớp). Kẹt #35 không tái hiện lần thứ tư liên tiếp, đã vào corpus từ đợt 215. Gate GATE-FOUND 03:49:37Z (waiter-2 kiểm đúng đường .done thật + postboot #158; T4 đo att1+att2 trên #157, att3 + harness trên #158 — parent/T10 phán gate). T8 0 vi phạm W1. Yên #86 0/1 nên FULL PASS KHÔNG CÓ. Reboot #158 lúc 03:06:40Z (giữa att2 và att3 của T4). T8 đóng TRONG hạn cờ ~05:00Z.
