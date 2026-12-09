# PHASE9_ROUND219_T8_LIMITS.md — T8 đợt 219 (harness vite 6/6 + O8 3/3 + V5 trên boot #161; reboot #160→#161 giữa đợt)

**Đợt 219** (mở lượt cron 15:35:51 +07 30/11/2026 = 08:35:51Z 30/11, run 232; hạn cờ ~11:00Z, hạn cứng 11:35:51Z 30/11/2026). Đợt thứ 29 theo hướng mới, chủ đề Editing Core — Audio Mixer (tiếp). Nguồn quyết: aggregate-218 bản PARENT `docs/PHASE9_ROUND218_LIMITS.md` (**74.792 B, md5 `0828a1a3`** — parent viết §14.2 trực tiếp; đợt 218 KHÔNG phải điền sẵn VÀ CŨNG KHÔNG PHẢI đợt sạch; tổng điền sẵn GIỮ 25; đợt sạch GIỮ 17; parent-218 = lần thứ 231 liên tiếp đếm khớp T10; T8 kiểm 3 lần: 08:45Z, 08:49Z, 10:51Z — không đổi). KHÔNG dùng bản T10-218b (59.777 B / 15df5f81) làm nguồn quyết; KHÔNG dùng bất kỳ "phán xử"/đính chính nào trong build-loop-log hay LIMITS các luồng làm nguồn quyết. **Boot đo HARNESS thực tế #161** (c40214ca, btime 09:13:45Z — KHÔNG phải #160 như brief (r)-218, do #160 chết 09:13:45Z giữa đợt, xem §1b + F-219-T8-1). **Boot #160 (59b34880, btime 08:27:11Z) sống 2.794 s rồi chết ~09:13:45Z.** **0 pha harness nào chạy trên #160** (harness khởi động 10:26:51Z, sau reboot 73 phút) — chuỗi một-boot NGUYÊN VẸN trên #161, không cần chạy lại. **T8 đóng ~10:55Z — TRONG hạn cờ ~11:00Z.**

## §0. KẾT LUẬN LỚN NHẤT

- **HARNESS 6/6 TRÊN MỘT BOOT (#161) — WebKit 84l10 ✓ (E4 PASS) + WebKit 85m4 ✓ + WebKit 86n2-hb128 ✓ + Chromium 3/3 ✓, toàn exit=0, live_diags=0, ALL DONE 10:43:11Z.** Không pha nào chạy trên boot khác — chuỗi một-boot NGUYÊN VẸN, toàn bộ 6 pha trên #161. **Chuỗi 6/6: 10 → 11 (đề xuất).** 84l10 WebKit PASS **13 → 14** (đề xuất); 86n2-P1 WebKit PASS **38 → 39** (P1 PASS 10:31:46.780Z, đề xuất). **Kẹt mới: 0 → cộng dồn GIỮ 35.**
- **O8: 3/3 — CHÂN O8 ĐẠT (trên #161 sau replay/repair xong, gate POSTBOOT/GST).** WebKit attempt1 **exit=0, S1 PASS 10:45:05.244Z, 21/21** + attempt2 **exit=0, S1 PASS 10:46:06.908Z, 21/21** + Chromium đối chứng **exit=0, S1 PASS 10:47:18.530Z, 21/21**; O8 DONE 10:47:54Z webkit1=0 webkit2=0 chromium=0; **0 dòng `FAIL: S1`, 0 `Target crashed`, 0 `HARNESS LỖI`.** Gate POSTBOOT/GST trong o8-driver: **O8-GATE-PASS poll=1 10:44:47Z** (postboot #161 đường goals, GST 269 .so; gst-inspect 0 dòng — chẩn đoán, xem F-219-T8-2).
- **E4 FAIL — LUẬT SYNC LẦN1 ĐƯỢC CỦNG CỐ THÊM 1 ĐIỂM (10/10).** 84l10 đợt này **E4 PASS** (tới cuối=true, playing=false, restart 3→3, ct cuối=4, ended=true; W1-lần1 đồng bộ chỉ **0,7 s**). Bằng chứng phân biệt nay **10/10 điểm khớp luật** "sync lần1 chậm >6 s → E4 FAIL; sync nhanh <2 s → E4 PASS" (xem §D2).
- **Kẹt #35 KHÔNG TÁI HIỆN LẦN THỨ NĂM LIÊN TIẾP:** WebKit 85m4 P3 đồng bộ sau 1,4 s (playhead=0,933, ct=1,133), P3 PASS 10:29:49.222Z — playhead không đóng băng ở 0,633; 0 dòng WATCHDOG-137.
- **V5 GIỮ LIVE (đề xuất):** V2 10/10 + V4 5/5 = **15/15**, 0 FP trên 59 log sạch duy nhất (không đổi); V5 5/5 kẹt mù, 0 FP; hồi quy **77/77**; pre = post (diff trống).
- **B1/B2 LIVE: 0 TRIGGER TRÊN CẢ 6 PHA — ĐỢT SẠCH.** B1 live sạch **12 → 13** (đề xuất); B2 **13 → 14** (đề xuất — tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi). Định nghĩa vùng B2 (§C3 đợt 214) là định nghĩa đứng, áp dụng nguyên — 0 trigger nên không có ca nào phải phán theo tag.
- **FULL PASS: KHÔNG CÓ** — chân yên đã ✗ (yên #87 0/1, theo T4-219) nên tối đa 4/5 chân (harness 6/6 ✓; O8 3/3 ✓; parity P4 55/56 ✗ — chỉ N2a; live-check T9 chưa đóng lúc T8 đóng — T10 lấy từ T9-219).
- **Yên #87: 0/1 LƯỢT HỢP LỆ** (hết ngân sách 3/3 — theo T4-219: LIMITS 25.194 B, `97c8f320`, 10:20Z; .done 3.206 B, `9d4e8c38`, 10:20:29Z) — **chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 4** (#84 0/1 → #85 0/1 → #86 0/1 → #87 0/1); **P3' GIỮ 60**; chuỗi median n=55 GIỮ, mean 47,8818; labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 0 event (cả 3 attempt).
- **Gate: GATE-FOUND poll=66 10:20:34Z trên boot #161 (waiter-2, đường .done thật + postboot #161).** T4 đo cả 3 attempt trên #161; harness chạy trên #161 (cùng boot với cả 3 attempt — SẠCH HƠN mẫu 218, không có chia boot). Cơ sở thực chất 5 điều kiện đều thỏa và đã đối chiếu đĩa 10:26Z (xem §1b).
- **REBOOT #161 GIỮA ĐỢT (09:13:45Z):** #160 chết sau 2.794 s; waiter-1 chết ở poll 25 (09:13:35Z) — đã restart waiter-2 09:15:24Z (APPEND, F-192-T8-1); T4 mất poller/watcher rồi resume 09:15:26Z (POLL_RESUME=26), yên #87 đo HOÀN TOÀN trên #161. Không cửa W1 nào mở trước reboot; 0 attempt xong trước reboot; 0 pha harness nào chạy trên #160. /tmp fixture chưa build lúc reboot nên không mất gì (build sau gate, md5 khớp đợt 125, 4/4).
- **RAM balloon max 5.747.028 kB (89,2% trần — CAO NHẤT từng ghi)**; mean 5.122.194 kB; avail min 523 MB (10:30:21Z, pha WebKit 85m4).
- **T8 0 LẦN GHI TRONG CỬA W1 đợt này** (0 dòng poll có timestamp trong 3 cửa + 0/336 file T8 có mtime trong cửa — parse bằng python, xem §8; 11 poll im lặng trong cửa theo đúng luật F-203-T8-1: 4 W1a + 3 W1b + 4 W1c).
- **§14.2-218 TRÊN ĐĨA LÚC T8 ĐÓNG = BẢN PARENT (74.792 B / `0828a1a3`, không đổi qua 3 lần kiểm)** — không có lần viết lại nào trong lúc T8 làm việc (khác đợt 217).

## §1. TIMELINE (UTC, giờ ghi trên đĩa)

| Thời điểm | Sự kiện |
|---|---|
| 08:27:11Z | **Boot #160 (59b34880) bắt đầu** (btime 1796027231; #159 chết ~08:27:11Z, sống ~12.023 s). |
| 08:35:51Z | Đợt 219 mở (run 232 sched). |
| 08:45Z | T8 kiểm aggregate-218 lần 1: 74.792 B / `0828a1a3` (khớp brief). |
| 08:47–08:49Z | T8 setup: copy + relabel script 218t8→219t8; symlink diag-stall 3 nơi → 219t8; waiter-1 khởi động 08:49:31Z (deadline 11:00Z). |
| 08:48:13Z | Selfcheck #1 trên #160: libs 6/6 CÓ; gst-inspect 1.624 dòng; plugin dir 269 .so. |
| ~08:48Z | Tiền kiểm replay: V2 10/10 + V4 5/5 = 15/15, 0 FP; V5 5/5; hồi quy 77/77; B2 offline 8 ca khớp hệt 217/218. |
| 08:49:31Z | **Waiter-1 khởi động** (deadline 11:00Z). Poll 1: t4=0 postboot=0 (#160 chưa replay xong). |
| 08:54:10Z | **POSTBOOT_PASS #160 CÓ** (T56-219, poll=0, replay-day-du, dpkg 1.510). Waiter-1 poll 6: postboot=1. |
| 09:13:35Z | Waiter-1 poll 25 cuối (t4=0 postboot=1). |
| 09:13:42Z | T4 poll #26 cuối trên #160 (gate0 chưa đạt, decode-flag=0). |
| 09:13:45Z | **REBOOT — boot #160 chết; boot mới c40214ca (#161) bắt đầu** (btime 1796030025; #160 sống 2.794 s). Waiter-1 chết ở poll 25; poller + watcher T4 chết ở poll #26. |
| 09:15:24Z | **Waiter-2 khởi động lại** (APPEND, F-192-T8-1; BOOT0 = #161). Poll 1: t4=0 postboot=0 (#161 chưa replay/repair xong). |
| 09:15:26Z | T4 poller + watcher respawn (POLL_RESUME=26 — theo windows.md T4). |
| 09:15:46Z | Selfcheck #2 trên #161: libs 0/6, GST 0 .so, dpkg 2 dòng (boot lạnh, chưa replay). |
| 09:29:01Z | **EARLY-REPAIR (h) kích hoạt trên #161** (T56-219; replay #161 KHÔNG chạy — xem §C6). |
| 09:31:18Z | **POSTBOOT_PASS #161 CÓ** (T56-219, poll=1, repair-som-quyet-h, dpkg 777). Waiter-2 poll ~16: postboot=1. |
| 09:35:57–09:39:42Z | **W1a (attempt1 T4, #161).** Waiter poll im lặng trong cửa (poll 22–25 không ghi). |
| 09:42:32–09:46:13Z | **W1b (attempt2 T4, #161).** Waiter poll im lặng trong cửa (poll 29–31 không ghi). |
| 09:52:49–09:56:35Z | **W1c (attempt3 T4, #161).** Waiter poll im lặng trong cửa (poll 39–42 không ghi). |
| 10:20:19Z | **T4 LIMITS 219** (25.194 B, `97c8f320`) — yên #87 0/1. |
| 10:20:29Z | **T4 .done** (3.206 B, `9d4e8c38`). |
| 10:20:34Z | **GATE-FOUND poll=66 (waiter-2)** — t4=OK (đường .done thật) + postboot đường (a) #161 + no-lock. |
| 10:26:01Z | Selfcheck #3 trên #161: libs 6/6, GST 269 (symlink → debroot), libgst* 79; **gst-inspect VANG** (xem F-219-T8-2). Đối chiếu 5 điều kiện thực chất trên đĩa. |
| ~10:26Z | Rebuild fixture (sau gate): md5 khớp đợt 125 (4/4). |
| 10:26:51–10:43:11Z | **Harness 6/6 trên #161, ALL DONE 10:43:11Z, toàn exit=0.** |
| 10:44:18Z | Extract-219t8: 6/6 JSON ok=true; RAM n=33, balloon max 5.747.028 (89,2%); check-fresh 6/6 OK (xem §C3). |
| 10:44:47Z | O8-GATE-PASS poll=1 (postboot #161, GST 269). |
| 10:44:48–10:47:54Z | **O8 3/3: WebKit att1 exit=0 (21/21) + att2 exit=0 (21/21) + Chromium exit=0 (21/21).** O8 DONE 10:47:54Z. |
| ~10:51Z | Hậu kiểm replay (pre = post, diff trống) + B2 offline 8/8 khớp hệt + xác minh W1 của T8 (§8). |
| ~10:51Z | Kiểm aggregate-218 lần 3: 74.792 B / `0828a1a3` không đổi; quét mạo danh (§V). |
| ~10:55Z | T8 đóng LIMITS này (TRONG hạn cờ ~11:00Z). |

## §1b. GATE + WAITER + REBOOT (parse log, không đếm bằng mắt)

- **Waiter kiểm đúng đường .done thật (F-215-T8-1 đã sửa, giữ nguyên đợt này):** `FLAG_T4=/home/hatch/workspace/repo-1/docs/PHASE9_ROUND219_T4_LIMITS.md.done` + nhánh GATE-FOUND ghi thêm `stat` + `md5sum` của file .done thật (đối chiếu đĩa trong log). **Bằng chứng sửa vẫn có tác dụng:** waiter poll 66 đã thấy t4=OK ngay khi .done ghi xong 10:20:29Z (5 s trước poll — poll 60 s/lần).
- **Waiter-1 (08:49:31Z–09:13:35Z, boot #160): 25 poll thử, 25 dòng poll ghi + 0 poll im lặng trong cửa** (không có cửa W1 nào trước reboot — đúng luật F-203-T8-1). **Waiter-2 (09:15:24Z–10:20:34Z, boot #161): 66 lần poll thử, 54 dòng poll ghi + 11 poll im lặng trong cửa** (4 trong W1a: poll 22–25; 3 trong W1b: poll 29–31; 4 trong W1c: poll 39–42 — đúng luật). **Tổng: 79 dòng poll ghi + GATE-FOUND poll=66 (waiter-2) 10:20:34Z; 0 dòng poll có timestamp trong 3 cửa W1** (parse python đối chiếu windows.md T4: W1a 09:35:57–09:39:42Z, W1b 09:42:32–09:46:13Z, W1c 09:52:49–09:56:35Z). **WAIT-DEADLINE: False** (gate gặp trước deadline 11:00Z). **REBOOT: False trong log waiter** — đúng vì waiter-1 chết theo reboot (không kịp ghi), waiter-2 khởi động mới với BOOT0 = #161; reboot được ghi rõ ở đây và §1 + F-219-T8-1, không giấu. Dòng `KHOI DONG LAI 09:15:24Z boot c40214ca — APPEND, KHONG truncate` trong log là bằng chứng restart.
- **Cơ sở thực chất để chạy harness 10:26:51Z (T8 quyết, parent/T10 phán cuối):** (1) T4 LIMITS đã đóng băng trên đĩa (yên #87 0/1, ngân sách 3/3 dùng hết, không còn attempt live nào có thể chạy — cả 3 attempt đều xong 09:56:35Z); (2) 0 W1 mở (cả 3 cửa đã đóng, marker đã xóa, watcher T4 thoát); (3) vite lock TRỐNG lúc 10:26Z (0 ticket + 68 cooldown); (4) POSTBOOT #161 = 1 (ghi 09:31:18Z, poll=1, repair-som-quyet-h — CAVEAT: cờ repair, không phải replay-đầy-đủ; xem §C6 + F-219-T8-2); (5) selfcheck #3 trên #161: libs 6/6 + GST 269 plugin + libgst* 79 (gst-inspect VANG — xem F-219-T8-2; T56 kiểm độc lập PASS "ĐỦ ĐIỀU KIỆN chạy WebKit", log verify byte-identical md5 `1877b508`). **Cùng mẫu đợt 214/215/216/218** (gate phán HỢP LỆ về thực chất ở (g1)-214/(g1)-215/(g1)-216/(g1)-218) — **với 1 điểm TỐT HƠN mẫu 218: T4 đo cả 3 attempt trên #161, harness chạy trên #161 (cùng boot với CẢ 3 attempt, không chia boot như 218).**
- **Hệ quả ghi rõ, không giấu:** harness đợt này chạy trên boot #161, CÙNG boot với cả 3 attempt của T4. Reboot xảy ra TRƯỚC khi T4 mở cửa đầu tiên nên chuỗi một-boot của CẢ yên lẫn HARNESS nguyên vẹn; O8 cũng chạy trên #161 sau repair xong (xem §A). POSTBOOT #161 là cờ repair (replay hệ thống #161 KHÔNG chạy — tiền lệ #158 đợt 218, được chấp nhận đứng cho gate (a)); parent/T10 phán cuối ở §14.2-219.
- Postboot trên boot #161 = 1 theo đường (a) `round219-t56/POSTBOOT_PASS` chứa boot c40214ca (T56-219 ghi 09:31:18Z, "repair-som-quyet-h", dpkg 777 dòng). Đường (b) không cần dùng đợt này (cờ T5 chính đã có từ trước khi waiter-2 poll 16). Cờ cũ #160 lưu POSTBOOT_PASS-59b34880 (T56 tự lưu).

## §A. O8 — 3/3, CHÂN O8 ĐẠT (trên #161 sau repair xong — gate POSTBOOT/GST)

- **O8 3/3 đợt này: WebKit attempt1 exit=0 + attempt2 exit=0, Chromium đối chứng exit=0, 21/21 pass cả ba lần.** Driver O8 (`o8-driver-219t8.sh`, relabel 218t8→219t8 + thêm round218-t56 vào fallback gate; gate POSTBOOT/GST giữ nguyên từ 218; probe S1 `o8-s1-probe-219t8.mjs` md5 `5629780f` — y hệt 209–218; `eperm-retry.mjs` md5 `7817da4b` — y hệt 209–218) chạy SAU harness (ALL DONE 10:43:11Z), trên boot **#161** (sau repair xong, POSTBOOT #161 CÓ cờ):
  | Attempt | Thời gian | exit | Kết quả |
  |---|---|---|---|
  | **Gate POSTBOOT/GST** | 10:44:47Z | — | **O8-GATE-PASS poll=1** — postboot=1 (goals `round219-t56/POSTBOOT_PASS`), gst_so=269, inspect=0 (chẩn đoán), dpkg=777 |
  | WebKit attempt1 | 10:44:48–10:45:53Z | 0 | **PASS: S1** 10:45:05.244Z; **21/21 pass, 0 fail**; JSON 10.356 B |
  | WebKit attempt2 | 10:45:54–10:46:55Z | 0 | **PASS: S1** 10:46:06.908Z; **21/21 pass, 0 fail**; JSON 10.359 B |
  | Chromium đối chứng | 10:46:55–10:47:54Z | 0 | **PASS: S1** 10:47:18.530Z; **21/21 pass, 0 fail**; JSON 12.476 B |
  O8 DONE 10:47:54Z webkit1=0 webkit2=0 chromium=0 (driver). `PASS: S1` 6 dòng (3 lần chạy × 2 — log driver + JSON); `FAIL: S1` 0 dòng; `Target crashed` 0 dòng; `HARNESS LỖI` 0 dòng. Probe S1 KHÔNG chạy (chỉ chạy khi attempt1 FAIL — attempt1 PASS nên bỏ qua theo đúng driver).
- O8 3/3: chân O8 của FULL PASS ĐẠT (219: 3/3; 218: 3/3; 217: 1/3; 216: 3/3; 215: 3/3; 214: 3/3; 213: 3/3; 212: 3/3; 211: 3/3; 210: 3/3; 209: 0/3; 208: 3/3). **T01-219 KHÔNG chạy O8** (giao (r)-209 giữ nguyên); P4-219 không chạy O8.
- **Không chạy thí nghiệm GST đợt này** (nợ ĐÃ TRẢ đợt 212 — xem §D3).

## §D. KẸT #35 THEO DÕI + E4 FAIL — PHÂN TÍCH (theo (g1)-218 thật)

### D1. Kẹt #35 không tái hiện lần thứ năm liên tiếp (WebKit 85m4 đợt 219 PASS)

- P1 PASS 10:28:45.524Z (đồng bộ 0,7 s); P2 PASS; P3 đồng bộ sau **1,4 s** (playhead=0,933, ct=1,133) lúc 10:29:28.775Z, sampleFor P3-control tiến đều 6,067 → 11,08 → 16,28 → 21,167 trong 20 s; P3 PASS 10:29:49.222Z — playhead tiến bình thường, không đóng băng ở 0,633; 0 dòng WATCHDOG-137; check-fresh OK (maxspan=5s, maxgap=10s, HB128=19). **KẾT QUẢ: KHÔNG FAIL 10:30:47.097Z, exit=0.** Kẹt #35 (đợt 214: waitForPlaySync P3 đóng băng playhead=0.633/ct=0.233, V2 bắt live @140 s via=wd) **không tái hiện** — đúng kỳ vọng của một kẹt flake theo họ H3 (đã xảy ra 1 lần ở 1 call-site, không lặp lại ngay năm đợt sau).
- **Kẹt #35 ĐÃ VÀO corpus V2 từ đợt 215** (replay-1c + replay-f-fix + replay-wallclock: V2 10/10, #35 bắt @140 s trong replay, khớp live đợt 214). Đợt này không thêm entry mới vào corpus.

### D2. E4 FAIL — LUẬT SYNC LẦN1 ĐƯỢC CỦNG CỐ THÊM 1 ĐIỂM (10/10)

- **Đợt 219: E4 PASS 10:28:10.386Z** — tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=3 → sau 3 s=3, ct cuối=4, ended=true, errors=0. W1-lần1 đồng bộ sau **0,7 s** (playhead=0,9, ct=1,5); W1-lần2 1,4 s; W1-lần3 1,2 s.
- **Bảng đối chiếu 10 điểm dữ liệu (cùng script pha, cùng cây từ đợt 212):**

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
  | **219** | **0,7 s** | **PASS (ct=4, ended=true, restart 3→3)** | Lần chạy WebKit đầu tiên trên #161, boot đã 73 phút tuổi lúc harness chạy, GST repair xong 09:31:18Z |

- **Luật phân biệt: sync lần1 chậm >6 s → E4 FAIL; sync nhanh <2 s → E4 PASS — 10/10 điểm khớp, không có ngoại lệ.** Cả 2 lần FAIL đều có W1 ×3 PASS + W2 PASS (fail chỉ ở E4 — assertion `ended` không latch khi clip 4 s chạm cuối sau chuỗi restart); cả 2 lần FAIL đều có playhead kẹt/chậm quanh 3.5–3.9 trong lúc chờ E4. Đợt 219 là điểm PASS thứ 8 liên tiếp với sync nhanh, củng cố luật.
- **Kết luận T8 (parent phán cuối): E4 FAIL là FLAKE do cold-start / đồng bộ lần đầu chậm (WebKit/GST chưa ấm), KHÔNG phải lỗi code thật.** Không sửa code ship; không cần chạy lại chẩn đoán đợt này (219 PASS đã là bằng chứng chạy lại tự nhiên — cùng script, cùng cây, chỉ khác boot/tuổi boot). Nếu E4 FAIL tái hiện ở một đợt có sync lần1 NHANH (<2 s) thì kết luận này bị bác và phải điều tra lại như lỗi thật.
- E4 FAIL không tạo trigger B1/B2 (check-fresh pha 84l10 đợt 219: OK maxspan=0s wd=0 maxgap=15s, HB128=6) — fail verdict, không phải stall. Đợt 219: check-fresh 84l10 OK maxspan=0s wd=0 maxgap=15s, HB128=6.
- 84l10 fail/kẹt (WebKit) nay **5/42 ≈ 12%** (192 #28 stall W2, 198 #31 stall W1-lần3, 201 E4 FAIL flake, 203 #32 stall startPlaying, 214 E4 FAIL flake — cộng thêm 215 PASS + 216 PASS + 217 PASS + 218 PASS + 219 PASS). E4 là call-site duy nhất lặp lại trong họ fail/kẹt 84l10, nhưng cả 2 lần đều khớp luật sync-chậm ở trên.
- Chromium 84l10 đợt này E4 PASS (ct cuối=3,929, ended=false, restart 5→5) — đối chứng cùng clip, cùng boot. W1-lần1 Chromium đồng bộ 0,5 s; W1×3 delta đều +1. **Lưu ý (F-219-T8-3):** Chromium E4 đợt này ct cuối=3,929/ended=false (khác 218: ct=4/ended=true) nhưng script vẫn verdict PASS — T8 ghi đúng số đo, không tự sửa verdict của script.

### D3. Nợ thí nghiệm GST — ĐÃ TRẢ, KHÔNG CÒN NỢ

- (k)-208 THẬT + (k)-212: thí nghiệm GST ĐÃ CHẠY đợt 212 + giả thuyết ĐƯỢC XÁC NHẬN; nợ 3 đợt (209/210/211) ĐÃ TRẢ; nợ nay 0. **T8-219 KHÔNG chạy thí nghiệm GST mới.**
- Theo dõi thêm (plugin nào trong 269 .so là thiết yếu) là TÙY CHỌN — **T8-219 KHÔNG làm** (harness đã 6/6 + O8 3/3 + đóng sổ trong hạn cờ sau reboot #161; đổi tên thư mục GST hệ thống trong lúc các luồng khác đang chạy WebKit là rủi ro không cần thiết). Nợ tùy chọn này KHÔNG có hạn, giao đợt sau nếu còn cần.

## §2. HARNESS 6/6 — TRÊN BOOT #161 DUY NHẤT

Driver đầy đủ `run-webkit-219t8.sh` (copy `run-webkit-218t8.sh`, relabel; chạy 6 pha WebKit + Chromium trong một driver): Xvfb riêng :199 + RAM sampler nền 30 s/lần + GATE-CHECK trước mỗi pha (T4 không giữ lock cả 6 pha).

| # | Engine / pha | Thời gian | exit | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 10:26:54–10:28:16Z | 0 | `KHÔNG FAIL` 10:28:12.652Z; **E4 PASS** (xem §D2); live_diags=0 |
| 2 | WebKit 85m4 | 10:28:31–10:30:53Z | 0 | `KHÔNG FAIL` 10:30:47.094Z; kẹt #35 không tái hiện; live_diags=0 |
| 3 | WebKit 86n2-hb128 | 10:31:08–10:35:10Z | 0 | `KHÔNG FAIL` 10:35:09.849Z; **P1 PASS 10:31:46.780Z**; live_diags=0 |
| 4 | Chromium 84l10 | 10:35:26–10:36:37Z | 0 | `KHÔNG FAIL` 10:36:28.929Z; live_diags=0 |
| 5 | Chromium 85m4 | 10:36:52–10:39:03Z | 0 | `KHÔNG FAIL` 10:38:55.986Z; live_diags=0 |
| 6 | Chromium 86n2-hb128 | 10:39:19–10:43:11Z | 0 | `KHÔNG FAIL` 10:43:05.038Z; live_diags=0 |

- Report JSON 6/6 `ok=true` (`finishedAt` khớp giờ KHÔNG FAIL tới mili-giây: 10:28:12.651Z vs .652Z — lệch 1 ms; 10:30:47.094Z vs .097Z — lệch 3 ms; 10:35:09.849Z vs .853Z — lệch 4 ms; 10:36:28.929Z vs .939Z — lệch 10 ms; 10:38:55.986Z vs .990Z — lệch 4 ms; 10:43:05.038Z vs .042Z — lệch 4 ms; cùng mẫu đợt 215/216/217/218). GATE-CHECK trước mỗi pha: 6/6 `T4 khong giu lock` — 0 chồng lấn với attempt T4 (harness chạy SAU T4.done + POSTBOOT #161; xem §1b). WATCHDOG-137: 0 dòng trong cả 6 log; LIVE-DIAG-189: 0 lần; FRESH-CONTENT-189: 0 lần; B1-TRIGGER-199: 0 lần; stall dirs: [] (không có).
- **Kẹt mới: 0 → cộng dồn GIỮ 35.** **Harness 6/6 — chuỗi 6/6: 10 → 11 (đề xuất)** (tiền lệ (g1)-209: đợt 6/6 thì chuỗi +1; lần 6/6 gần nhất: đợt 218). 84l10 WebKit PASS 13 → 14 (đề xuất); 86n2-P1 WebKit PASS 38 → 39 (đề xuất).
- RAM sampler `ram-219t8-webkit.log` (driver duy nhất — không có ram log Chromium riêng như 210): n=33 dòng. Balloon min 4.624.640 / **max 5.747.028 kB (89,2% trần — CAO NHẤT từng ghi, xem F-219-T8-4)** / mean 5.122.194 kB; avail min 523 MB (10:30:21Z, pha WebKit 85m4, load1 3,10) / max 1.552 MB. Max balloon lúc 10:26:51Z (đầu pha WebKit 84l10, avail 778 MB, load1 2,39).
- Quan sát nhỏ (không phải lỗi sản phẩm): P6-wait 18 dòng CẢ 2 engine (WebKit 86n2: 18 dòng; Chromium 86n2: 18 dòng — 218: 18+20); P6 chạy ĐỦ 90 s cả 2 engine — bằng nhau đợt này nên không còn chênh lệch nhịp lấy mẫu như F-218-T8-4.

## §B. H3 — 0 dữ liệu mới đợt này (kẹt #35 không tái hiện; O8 WebKit PASS 2/2)

- Kẹt #35 không tái hiện nên H3 không có thêm bằng chứng ủng hộ hay phản bác đợt này. Giả thuyết H3 GIỮ NGUYÊN với 3 call-site (#33 resetPlayhead0, #34 sampleFor P5-phaseB-long, #35 waitForPlaySync P3). Phân biệt với #179: #179 là lớp V4 (0 dòng HB128 trong lúc kẹt — im lặng); #33/#34/#35 là lớp V2 (HB128 chảy đều — đóng băng nội dung).
- O8 WebKit PASS 2/2 đợt này KHÔNG phải kẹt H3 (không có dòng HB128 nào đóng băng — S1 PASS ngay, phát bình thường; xem §A). Không phải H1 (T4 đã đóng, poller thoát, 0 attempt lúc harness chạy 10:26:51Z), không phải H2 (ENOSPC — dpkg.log #161 777 dòng ổn định sau repair; ENOSPC #161 FINAL xem T9-219).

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

Cây lúc đóng: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt 219 (ổn định từ đợt 212; 0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #161 không đổi file repo).

### §C2. B2 offline (chạy trên 8 ca — 7 ca cũ KHỚP HỆT đợt 214/215/216/217/218 + 1 ca #35 đã có từ 214; chạy lại sau harness, kết quả hệt tiền kiểm)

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

Chạy với `--now=<last_ts thật> --until=<last_ts thật>` (tiền lệ 209–218; xem F-216-T8-6 — phải truyền timestamp thật, không truyền chữ "last_ts"). Diff vs log B2 offline đợt 218: KHÔNG ĐỔI (8/8 ca khớp hệt — ca waitforplaysync chính là chữ ký kẹt #35).

### §C3. B1 / B2 live — 0 trigger trên 6 pha (check-fresh `--now` / `--until=<last_ts thật>` sau từng pha)

| Pha | Kết quả | maxspan | wd | maxgap | HB128 |
|---|---|---|---|---|---|
| WebKit 84l10 | OK (E4 PASS) | 0s | 0 | 15s | 6 |
| WebKit 85m4 | OK | 5s | 0 | 10s | 19 |
| WebKit 86n2-hb128 | OK | 85s | 0 | 10s | 38 |
| Chromium 84l10 | OK | 0s | 0 | 10s | 5 |
| Chromium 85m4 | OK | 10s | 0 | 8s | 19 |
| Chromium 86n2-hb128 | OK | 85s | 0 | 9s | 39 |

- **B1 live: 0 trigger → đợt SẠCH; chuỗi live sạch 12 → 13 (đề xuất)** (tiền lệ (g2)-212: đợt sạch +1; các đợt có trigger thì chuỗi đứng yên — 213/214 GIỮ 8). P6-wait 18 dòng (pha WebKit 86n2) + 18 dòng (pha Chromium 86n2) — P6 chạy ĐỦ 90 s cả 2 engine.
- **B2 — ĐỊNH NGHĨA VÙNG (đứng, theo (g2)-213 + T8 §C3 đợt 214, parent chấp nhận ở (g2)-214 thật):** B2 = tập hợp MỌI tag HB128 mà harness phát ra trong lúc chạy + kẹt mù không tag (V4/V5) trong lúc chạy harness. **Bất kỳ trigger V2/V4/V5 nào trong lúc chạy harness đều tính vào B2.** Đợt này 0 trigger → không có ca nào phải phán theo tag → **B2 13 → 14 (đề xuất)** (tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi; 213/214 có kẹt trong vùng nên GIỮ 9; 215 sạch → 9 → 10; 216 sạch → 10 → 11; 217 sạch → 11 → 12; 218 sạch → 12 → 13).
- **B2 dữ kiện #29: KHÔNG ĐO ĐƯỢC từ phía T8** (T9-219 chưa đóng lúc T8 đóng — T10 lấy số B2 từ T9-219 nếu có). Đây là B2 của T9 (load1 spike), khác B2 vùng của T8 ở trên — hai khái niệm cùng tên, không lẫn.
- Ghi chú đếm: HB128 các pha đợt này = **6/19/38/5/19/39** (đợt 218: 6/19/39/5/19/41) — chênh lệch 86n2 WebKit −1, 86n2 Chromium −2 — chỉ là nhiễu đếm mẫu, không phải trigger, không đổi verdict (xem F-219-T8-5). maxgap 8–15 s (218: 9–13 s) — cùng lớp nhiễu nhịp lấy mẫu.

### §C4. V2 / V4 / V5 — replay trên log sạch (tiền kiểm ~08:48Z + hậu kiểm ~10:51Z, không thêm entry mới)

- **V2 (f''): 10/10 kẹt** (lớp HB128 chạy) — không đổi so với 218 (đã gồm kẹt #35 từ đợt 215). **V4: 5/5 kẹt mù** — không đổi. **V2+V4: 15/15 kẹt, 0 FP trên 59 log sạch duy nhất** (không đổi; KHÔNG thêm entry mới). Pre-check = post-check, diff trống cả 3 script.
- **V5: 5/5 kẹt mù** (179-ket-85m4, 180-ket-86n2-std, 192-ket-84l10, 197-ket-85m4, 198-ket-84l10) — phát hiện sớm hơn V4-live 598–673 s; không fire 10/10 kẹt lớp V2 (nay gồm 214-ket-85m4) — đúng thiết kế. **0 FP trên 59 log sạch duy nhất.**
- Hồi quy check-fresh-219t8.py vs 197t8.py: **77/77 log KHỚP HỆT** (không đổi so với 218 — không thêm entry log mới vào tập hồi quy đợt này; log 219 sẽ vào tập từ đợt sau theo quy trình).

### §C5. V5 GIỮ LIVE — ĐỀ XUẤT (parent quyết)

- Bằng chứng: 15/15 kẹt + 5/5 kẹt mù + 0 FP trên 59 log sạch duy nhất (không đổi so với 218) + hồi quy 77/77 + **harness 6/6 sạch, 0 trigger live + O8 3/3**. **Đề xuất: V5 GIỮ LIVE.** Không có bằng chứng nào chống lại V5 đợt này.

### §C6. Debroot / selfcheck / cell mới (boot #160, rồi #161)

- Selfcheck #1 08:48:13Z (#160 — trước harness): libs 6/6 CÓ; gst-inspect CÓ (1.624 dòng); plugin dir 269 .so (thư mục thật); libgst* 79; dpkg 1.510; cache 174; lists 37. Balloon 5.027.676 kB.
- **Selfcheck #2 09:15:46Z (#161 — boot lạnh, sau reboot): libs 0/6 THIEU; gst-inspect VANG; plugin dir 0 .so; libgst* 0; libgstreamer-1.0.so.0 THIEU; gst-plugin-scanner VANG; dpkg.log 2 dòng; cache 0; lists 3.** Balloon 5.201.440 kB.
- **Selfcheck #3 10:26:01Z (#161 — sau repair, trước harness): libs 6/6 CÓ; gst-inspect VANG (gstreamer1.0-tools chưa cài — xem F-219-T8-2); plugin dir 269 .so (qua symlink → debroot, vá tạm K1); libgst* 79; libgstreamer-1.0.so.0 CÓ; gst-plugin-scanner VANG; dpkg.log 777 dòng; cache 108; lists 75.** Debroot còn nguyên qua reboot #160→#161: 269 plugin GST + libs (F-197-T8-1 — boot mới chạy WebKit nhờ debroot + repair nhanh).
- **GST #161 lúc harness: thư mục hệ thống là SYMLINK → debroot** (`/usr/lib/x86_64-linux-gnu/gstreamer-1.0` → `/home/hatch/workspace/tmp-q6r3-debroot/usr/lib/x86_64-linux-gnu/gstreamer-1.0`, vá tạm K1, ephemeral — theo log postboot độc lập của T56-219); đếm qua symlink = 269 .so; T56 kiểm độc lập PASS (đủ isomp4 + libav, đủ 11 package WebKit/GST, KẾT LUẬN ĐỦ ĐIỀU KIỆN chạy WebKit, log verify byte-identical md5 `1877b508`). gst-plugin-scanner vẫn VANG trên #161 (không phân biệt kẹt/pass — tiền lệ F-197-T8-1).
- **Boot #160 (lúc mở đợt): GST hệ thống thật 269 .so, gst-inspect CÓ (1.624 dòng)** — replay #160 cài 08:54:10Z (T56-219; POSTBOOT_PASS #160 poll=0, replay-day-du, dpkg 1.510). KHÔNG có symlink GST → debroot trên #160 lúc mở đợt (thư mục thật). **Replay #160 CHẠY THẬT đủ 5 chân** (T5-219 đóng 09:13:16Z, LIMITS 42.599 B / `46367ee9`, verify 136/136 PASS — theo T56-219 §2 đối chiếu).
- **Replay #161 KHÔNG chạy; POSTBOOT #161 là cờ REPAIR** (T56-219: dpkg giữ 2 dòng tới 09:29:01Z — reseed boot+510s đã qua mà chưa reseed; early-repair (h) kích hoạt 09:29:01Z, cài 11 package, dpkg lên 777 dòng, đóng băng 09:31:18Z; cache 108, lists 75, GST 269). **Caveat (ghi rõ cho parent/T10):** cờ #161 là repair, KHÔNG phải replay-đầy-đủ — khác #154/#155/#156/#157/#160 đều replay-day-du 1.510 dòng; cùng mẫu #158 repair (đợt 218, được chấp nhận đứng cho gate (a) theo (c)-218). Postboot check PASS đầy đủ (wrapper/libs/GST/apt) + verify độc lập byte-identical — đủ điều kiện chạy WebKit theo đúng tiêu chí check. Verdict replay #161 thuộc T5-220 (T5-219 đã đóng trước khi repair xong, không verdict #161).
- Postboot độc lập T8 ~10:26Z (#161): libs CÓ + debroot 269 plugin + node + vite + Xvfb + minibrowser-gtk trong webkit-2388 + chromium-1254 → **ĐỦ ĐIỀU KIỆN chạy WebKit + Chromium** (nhờ debroot + repair; hệ thống lúc đó đã 269 plugin qua symlink).
- Balloon ~5,75 GB max lúc harness (10:26:51Z); max sampler 5.747.028 kB (89,2% trần) — cao nhất từng ghi (xem F-219-T8-4); cao hơn 218 (81,7%) và 216 (87,2%).

## §E. CHECKLIST CHO AGGREGATE (đề xuất — parent/T10 quyết)

- **(a)** Harness **6/6** trên boot #161 (WebKit 84l10 E4 PASS + WebKit 85m4 PASS + WebKit 86n2-hb128 PASS + Chromium 3/3 PASS — 10:26:51–10:43:11Z); O8 **3/3** (WebKit 21/21 ×2 + Chromium 21/21 — trên #161 sau repair xong, xem §A); **kẹt #35 KHÔNG tái hiện lần thứ năm liên tiếp + ĐÃ VÀO corpus V2 từ đợt 215** (V2 10/10); yên #87 **0/1 LƯỢT HỢP LỆ** (T4-219: att1 #161 median 71,0 ms LOP B VI PHẠM B1+B2; att2 #161 median 70,5 ms LOP B ĐẠT 5/5 nhưng median >60; att3 #161 median 68,0 ms LOP B VI PHẠM B2). P4 harness 55/56 ×3, chỉ N2a (P4-219: LIMITS 38.481 B, .done 2.844 B, 10:50/10:51Z; verdict CHẤP NHẬN CÓ ĐIỀU KIỆN). P3-219: J15 live 32/32, offline 0/255, N11b n GIỮ 11 ĐẠT 9/11 (P3-219: LIMITS 24.112 B, .done 749 B, 10:14/10:15Z; verdict CHẤP NHẬN CÓ ĐIỀU KIỆN).
- **(b)** **FULL PASS: KHÔNG CÓ** — chân yên đã ✗ (0/1) nên tối đa 4/5 chân (harness 6/6 ✓; O8 3/3 ✓; parity P4 55/56 ✗ — chỉ N2a; live-check T9 chưa đóng lúc T8 đóng — T10 lấy từ T9-219). Chuỗi full pass: GIỮ 0 (chờ parent/T10).
- **(g1)** Chuỗi 6/6 **10 → 11** (đợt 6/6 — lần đầu kể từ 218; tiền lệ (g1)-209); 84l10 WebKit PASS **13 → 14**; 86n2-P1 WebKit PASS **38 → 39**; kẹt mới 0 → cộng dồn **GIỮ 35**. E4 FAIL: **FLAKE ĐỨNG** (phân tích §D2 — luật sync lần1: chậm >6 s → FAIL, nhanh <2 s → PASS, 10/10 điểm khớp; parent phán cuối). **Gate: GATE-FOUND poll=66 10:20:34Z (waiter-2, đường .done thật + postboot #161)** — xem §1b. **Boot đo thực tế #161 (btime 09:13:45Z), không phải #160 như brief — reboot 09:13:45Z giữa đợt, TRƯỚC khi T4 mở cửa đầu tiên. Yên #87 + harness 6/6 + O8 3/3 đều HOÀN TOÀN trên #161 (cùng boot với cả 3 attempt T4 — sạch hơn mẫu 218).**
- **(g2)** B1 live 0 trigger → đợt SẠCH, chuỗi live sạch **12 → 13** (đề xuất); B2 **13 → 14** (đề xuất — tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi). B2 dữ kiện #29 KHÔNG ĐO ĐƯỢC từ phía T8 (T9-219 chưa đóng lúc T8 đóng).
- **(j1)** V5 GIỮ LIVE; **(j2)** N2a: theo P4-219 (T8 không tự đặt số).
- **(k)** Nợ thí nghiệm GST **ĐÃ TRẢ từ đợt 212, nợ nay 0** — T8-219 không chạy thí nghiệm mới; theo dõi thêm (plugin nào thiết yếu) là tùy chọn, không làm đợt này (xem §D3). **Nợ F-217-T8-1 (chạy lại O8 WebKit sau replay) ĐÃ ĐÓNG từ đợt 218; đợt này O8 3/3 trên #161 sau repair (xem §A). Nợ mới: KHÔNG.**
- **(m)** Yên #87 **0/1 LƯỢT HỢP LỆ** (hết ngân sách 3/3; att1 #161 20/20 exit 0 median 71,0 ms LOP B VI PHẠM B1+B2; att2 #161 20/20 exit 0 median 70,5 ms LOP B ĐẠT 5/5 nhưng median >60; att3 #161 20/20 exit 0 median 68,0 ms LOP B VI PHẠM B2 — theo T4-219). **Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 4** (#84 0/1 → #85 0/1 → #86 0/1 → #87 0/1); **P3' GIỮ 60** (theo T4-219); chuỗi median n=55 GIỮ, mean 47,8818. Labellag (b) 0 occ — chuỗi 0 occ GIỮ 0 (đề xuất, theo T4-219). Lag5 0 event (cả 3 attempt — theo T4-219). **B2 #29 + live-check #38: T9-219 chưa đóng lúc T8 đóng — T10 lấy từ T9-219.** (m) #56 attempt 61: theo T2-219 (T2-219 đã đóng lúc T8 đóng). (m) #154 FINAL: theo T2-219. Boot #160 (59b34880, btime 08:27:11Z) chết ~09:13:45Z, sống 2.794 s; boot #161 (c40214ca, btime 09:13:45Z) là boot hiện tại, T01-219 survey (T01-219 đã đóng — GAP §146 xem T01-219). Holder GIỮ 0; harness (A) theo T56-219. ENOSPC: theo T56/T9-219.
- **(n)** Boot đo #161 (c40214ca, btime 09:13:45Z); 0 pha harness nào chạy trên boot khác (#160 đã chết trước khi harness chạy — reboot 09:13:45Z; #162 chưa xuất hiện lúc T8 đóng). **Số run/CA/OUTAGE/lặng/E-247: T7-219 ĐÃ ĐÓNG lúc T8 đóng — T10 lấy từ T7-219, T8 không tự đặt số** (T7-219: run 230 TIMEOUT; CA #49 KHÔNG TÍNH).
- **(p)** **T8 0 VI PHẠM W1 đợt này** (0 dòng poll có timestamp trong 3 cửa W1 + 0/336 file T8 có mtime trong cửa — parse python, xem §8; mọi lần ghi khác của T8 đều NGOÀI cả 3 cửa: setup 08:47–08:49Z + selfcheck #1 08:48:13Z + tiền kiểm replay ~08:48Z — trước W1a 09:35:57Z; waiter-2 restart 09:15:24Z + selfcheck #2 09:15:46Z + selfcheck #3 10:26:01Z + rebuild fixture ~10:26Z + harness 10:26:51–10:43:11Z + extract ~10:44Z + check-fresh ~10:44Z + O8 10:44:47–10:47:54Z + hậu kiểm ~10:51Z — sau W1c đóng 09:56:35Z). **T4 đề xuất 0 VI PHẠM NHẸ đợt này** (F-219-T4-3 build-loop-log W1a — file log, người viết điều phối/parent, miễn (p2); F-219-T4-4 vite-lock của chính T4 trong cả 3 cửa — bookkeeping khóa đo, miễn theo tiền lệ F-218-T4-15(a)/F-215-T4-6; F-219-T2-1/T2-2 T2 tự báo — 0 chồng lấn cửa / chỉ-đọc nhẹ; P3 session 3 việc nặng chạy sau khi W1b đóng — theo T4-219; parent/T10 phán ở §14.1(p1)-219; T8 chỉ xác minh phần mình: 0 lần ghi trong cửa). Chuỗi 0 vi phạm **0 → 1 (đề xuất — đợt sạch đầu tiên sau khi đứt; tiền lệ đợt 179/185: đợt sạch đầu tiên sau khi đứt thì chuỗi tính lại từ 1).** **GATE: GATE-FOUND poll=66 10:20:34Z (waiter-2, đường .done thật + postboot #161)** — xem §1b.
- **(q)** T8 đóng góp: 1 LIMITS này (scripts/logs/JSON O8 + JSON harness + 0 thư mục diag kẹt — không có kẹt đợt này — là bằng chứng trên đĩa tại `hidden_files/round219-t8/` (repo), KHÔNG stage — tiền lệ 18 đợt liên tiếp (201–218); xem §9). **T9-219 CHƯA ĐÓNG lúc T8 đóng** — số ENOSPC/E-247/B2 #29/live-check #38 chờ T9-219 + T10-219 (T7-219 + P3-219 + P4-219 đã đóng); T8 không tự đặt số thay. Chuỗi (q) theo brief: T10-219 trước 230 → sau 231; điều phối-219 = 232; parent-219 trước 232 → sau 233 (parent-218 = 231; tổng điền sẵn 25; đợt sạch 17 — xem §V; T10/parent quyết cuối).

## §F. DIAG W2-SETUP — KHÔNG CHẠY (không có kẹt)

- Không có kẹt đợt này (harness 6/6, 0 trigger) → `run-diag-84l10-w2setup-219t8.sh` / `build-84l10-w2setup-hb128.py` không cần chạy. Script giữ nguyên từ 218 (build md5 `646e17ec` KHÔNG ĐỔI; run-diag md5 đo lại đợt này, xem §5). Chẩn đoán E4 đã có đủ từ log 84l10 (HB128 + W1-lần1 sync 0,7 s) + đối chiếu 201/212/213/214/215/216/217/218 (xem §D2). O8 WebKit PASS 2/2 — không cần chẩn đoán crash (xem §A).

## §5. CÂY LÚC ĐÓNG + MD5 SCRIPT 219T8 (đo lại từ đĩa đợt này)

- Cây: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt (0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #161 không đổi file repo).
- Script 219t8 (md5 8 ký tự đầu, ĐO LẠI lúc đóng — relabel 218t8→219t8 đổi nội dung tự trỏ nên md5 khác 218t8 dù logic KHÔNG ĐỔI, ngoại trừ các mục ghi rõ): check-fresh `eb9ac69a`, diag-stall `539dc822`, extract `2280c85f`, wait-t4-t5 `0a252ed5` (**ĐỔI — FLAG_T4 sang ROUND219 + deadline 05:00Z → 11:00Z + POSTBOOT fallback thêm round218-t56**), wait-t4-t5-late `dbfb7e5f` (cùng sửa, deadline 11:35Z), run-webkit `7b1827f5`, run-chromium `f737d531` (không chạy đợt này — Chromium chạy trong run-webkit), replay-1c `e3184000`, replay-f-fix `63ec64f0`, replay-wallclock `27a61cc0` (LOGS dùng chung, không thêm entry mới — md5 đổi chỉ do relabel), build-w2setup `646e17ec` (KHÔNG ĐỔI), selfcheck `76ca7973`, o8-driver `f1fd82a4` (**ĐỔI — thêm round218-t56 vào fallback gate POSTBOOT**), o8-s1-probe `5629780f` (KHÔNG ĐỔI), eperm-retry `7817da4b` (KHÔNG ĐỔI), gst-exp `6bd290c5` (KHÔNG CHẠY đợt này — nợ đã trả), planb-b2-offline `e8368086` (ĐỔI — relabel; 8 ca không đổi nội dung), launch-test `affaa169`, verify-163 `d1878f61`, run-diag-84l10-w2setup `057166a4`, run-diag-84l10-rerun `5d1434d8`, run-control-86n2-std `43a554cc`, run-pilot-86n2-hb128 `f79c4e3e`, run-pilot-chromiumonly `22819483`, rebuild-fixtures `453b766b`. GHI CHÚ: (1) run-chromium-219t8.sh là driver Chromium-riêng (di sản cell #124) — KHÔNG chạy đợt này (Chromium chạy trong run-webkit); (2) selfcheck OUT ghi file riêng theo boot_id (F-212-T8-1) — đợt này có 2 file trên đĩa (`selfcheck-postboot-219t8-boot59b34880.txt` #160 + `selfcheck-postboot-219t8-bootc40214ca.txt` #161); selfcheck #2 (lạnh) và #3 (sau repair) cùng boot #161 nên CÙNG tên file — #3 đã ghi đè #2 (`: > "$OUT"` đầu script); kết quả #2 chỉ còn trong LIMITS này §C6 (đã ghi đủ số liệu lúc chạy); (3) extract SUM đọc CẢ 2 summary với fallback 1 file (F-211-T8-1); (4) deadline waiter đổi 05:00Z → 11:00Z, waiter-late 05:35Z → 11:35Z; (5) waiter-1 CHẾT CÙNG reboot #161 (poll 25 cuối 09:13:35Z) — đã restart waiter-2 09:15:24Z (APPEND, F-192-T8-1); runtime restart giết cả monitor gate của T8 (khôi phục bằng kiểm đĩa + restart monitor, xem F-219-T8-1).
- Symlink `t8-diag-stall.sh` → `diag-stall-219t8.sh` ở cả 3 nơi (apps/web/scripts/, goals hidden_files/, round219-t8/) — đã kiểm bằng `readlink` lúc setup.

## §6. DỌN DẸP + KIỂM CUỐI (extract-219t8.py, chạy ~10:44Z)

- ps sót T8 (Xvfb :199 / MiniBrowser / WebKitWebProcess + clicktest T8): **0**; clicktest T8: 0. X11 files: 1 (X193 — KHÔNG phải của T8; X199 của T8 đã unlink trong trap cleanup của driver).
- Lock `vite-lock-v2`: **TRỐNG** (harness nhả sau pha cuối 10:43:11Z; O8 driver nhả trong trap cleanup 10:47:54Z); hàng đợi: 0 ticket + 69 cooldown (lúc extract; 68 cooldown lúc kiểm O8).
- Boot lúc extract: `c40214ca` | btime 1796030025 — **boot #161 (boot đo harness; boot #160 đã chết 09:13:45Z — xem §1b)**.
- Waiter: 79 dòng poll ghi trong log (25 waiter-1 + 54 waiter-2) + GATE-FOUND True (poll=66 waiter-2, 10:20:34Z) + WAIT-DEADLINE False; REBOOT False trong log waiter (waiter-1 chết theo reboot, waiter-2 khởi động mới — reboot ghi ở §1/§1b/F-219-T8-1, không giấu).
- GST sau O8: **thư mục GST hệ thống là symlink → debroot, 269 .so** (kiểm 10:44:47Z trong O8-GATE: gst_so=269; gst-inspect 0 dòng — xem F-219-T8-2); lock đã nhả.
- **.done viết SAU KHI LIMITS đóng băng** — không sửa LIMITS sau .done (quy tắc đứng).

## §7. GIỚI HẠN (những gì T8 KHÔNG làm / KHÔNG biết)

- T8 không đo lại P1/P2/P3/P4 (đó là việc của các luồng P — xem LIMITS P1–P4-219). T8 chỉ xác minh harness/O8/V2/V4/V5/B1/B2 + phân tích kẹt #35 + E4 FAIL.
- T8 không xác định số run/CA/OUTAGE/lặng (T7-219 đã đóng lúc T8 đóng — T10 lấy từ T7-219); không xác định ENOSPC/E-247/B2 #29/live-check #38 (T9-219 chưa đóng lúc T8 đóng).
- T01-219 survey #160/#161 — T8 không tự đặt số #160/#161 là ỨNG VIÊN hay XÁC NHẬN (parent/T10 quyết); T01-219 viết GAP §146 (đã đóng lúc T8 đóng).
- gst-plugin-scanner VANG trên #161 (CÓ gst-inspect 0 dòng sau repair — gstreamer1.0-tools chưa cài) — không phân biệt kẹt/pass (harness chạy qua debroot; O8 chạy qua LD_LIBRARY_PATH debroot + thư mục GST 269 plugin qua symlink; xem §C6 + F-219-T8-2); không phải lỗi mới (tiền lệ F-197-T8-1, F-218-T8-2).
- T8 không phán nguồn gốc §14.2-218 (không có tranh chấp đợt này — aggregate-218 bản parent ổn định qua 3 lần kiểm; xem §V) — chỉ ghi bằng chứng kiểm trên đĩa; phán xử gate §1b thuộc T10-219/parent.
- T8 không phán FULL PASS 5 chân (xem §E (b)) — chỉ đề xuất 2 chân của T8 đạt (harness 6/6 + O8 3/3) + 1 chân ✗ (yên); parent/T10 phán.
- T8 không phán các sự kiện W1 của luồng khác trong cửa W1 đợt 219 (F-219-T4-3/F-219-T4-4/F-219-T2-1/F-219-T2-2/P3 session 3 theo T4-219 — parent phán ở §14.1(p1)-219); T8 chỉ xác minh phần mình: 0 lần ghi trong cửa. T8 cũng KHÔNG phán F-219-T4-8 (python3 pid 14096 29,0% một snapshot trong W1a — CHƯA XÁC ĐỊNH CHỦ): process duy nhất của T8 trong W1a là waiter-2 poll trong bộ nhớ (0 lần ghi — 4 poll im lặng đúng luật); T8 không có process python3 nào lúc 09:36:31Z (lần chạy python gần nhất của T8 là tiền kiểm replay 08:48Z; lần tiếp theo là extract 10:44Z).
- T8 không kết luận nguyên nhân gốc của reboot #161 (chỉ có bằng chứng trên đĩa §1b + F-219-T8-1) — T01/T56-219 survey boot #161.
- T8 không phán POSTBOOT #161 có chấp nhận làm gate (a) không — T56 đề xuất chấp nhận VỚI caveat repair; parent quyết ở §14.2-219. T8 chỉ ghi: harness 6/6 + O8 3/3 trên #161 CHỨNG MINH thực nghiệm môi trường đủ chạy.

## §8. LỖI MỚI + NỢ CŨ

- **F-219-T8-1 (reboot #161 lúc 09:13:45Z giữa đợt — MỚI, ghi nhận):** #160 chết ~09:13:45Z (sống 2.794 s), TRƯỚC khi T4 mở cửa đầu tiên (W1a mở 09:35:57Z). Hậu quả: (a) waiter-1 chết ở poll 25 (09:13:35Z) — đã restart waiter-2 09:15:24Z (APPEND, F-192-T8-1); (b) poller + watcher của T4 chết (poll #26 cuối 09:13:42Z) rồi resume 09:15:26Z (POLL_RESUME=26), yên #87 đo HOÀN TOÀN trên #161; (c) runtime restart giết cả monitor gate của T8 (sleep-check 420 s bị gián đoạn — không có kết quả xác nhận; khôi phục bằng kiểm đĩa trực tiếp 09:14:48Z + restart waiter); (d) /tmp fixture CHƯA build lúc reboot nên không mất gì (build sau gate 10:26:39Z, md5 khớp 4/4); (e) GST hệ thống về 0 + dpkg.log về 2 dòng, repair #161 chạy lại (POSTBOOT #161 09:31:18Z, repair — không phải replay). Bài học: **sau mỗi lần runtime restart, kiểm đĩa ngay (waiter log + boot_id + T4 .done) thay vì tin monitor cũ còn sống** — monitor nền chết cùng runtime restart mà không báo (cùng bài học F-218-T8-1).
- **F-219-T8-2 (gst-inspect VANG trên #161 + POSTBOOT #161 là cờ repair — MỚI, ghi nhận, chưa ngã ngũ mức độ):** selfcheck #3 10:26:01Z: gst-inspect-1.0 VANG (gstreamer1.0-tools chưa cài), gst-plugin-scanner VANG; plugin dir đếm 269 .so NHƯNG thư mục hệ thống là symlink → debroot (vá tạm K1, ephemeral — theo log postboot độc lập T56-219); dpkg.log 777 dòng (vs 1.510 trên #160). T56 kiểm độc lập PASS (đủ isomp4 + libav, đủ 11 package WebKit/GST, KẾT LUẬN ĐỦ ĐIỀU KIỆN chạy WebKit, log verify byte-identical md5 `1877b508`) và harness 6/6 + O8 3/3 trên #161 CHỨNG MINH thực nghiệm môi trường đủ chạy. Hệ quả cho T8: **gate O8 giữ nguyên — gst-inspect chỉ là chẩn đoán, không phải điều kiện gate** (gate theo brief là POSTBOOT/GST). Giao đợt sau: T56/T01 xác định vì sao replay #161 không chạy + symlink GST có phải trạng thái đứng hay vá tạm. Cùng mẫu F-218-T8-2 (#158).
- **F-219-T8-3 (Chromium E4 ct cuối=3,929/ended=false, khác 218 — MỚI, ghi nhận, không phải lỗi):** Chromium 84l10 đợt này E4 PASS theo script (restart 5→5) nhưng ct cuối=3,929, ended=false (218: ct=4, ended=true). T8 ghi đúng số đo, không tự sửa verdict của script; WebKit E4 đợt này ct cuối=4/ended=true (giống 216/218). Biến thiên lấy mẫu cuối, không phải tín hiệu — xem F-217-T8-3 (cùng lớp).
- **F-219-T8-4 (balloon max 5.747.028 kB = 89,2% trần — CAO NHẤT từng ghi — MỚI, ghi nhận, không phải lỗi):** cao hơn 218 (81,7%) và 216 (87,2%); avail min 523 MB (10:30:21Z, pha WebKit 85m4). Harness vẫn 6/6, 0 trigger; không có OOM/timeout. Theo dõi tiếp — nếu balloon vượt ~92% thì cân nhắc giảm tải song song lúc harness chạy.
- **F-219-T8-5 (HB128/maxgap chênh nhẹ so với 218 — MỚI, ghi nhận, không phải lỗi):** HB128 6/19/38/5/19/39 (218: 6/19/39/5/19/41); maxgap 8–15 s (218: 9–13 s). Chỉ là nhiễu nhịp lấy mẫu 5 s; check-fresh 6/6 OK, wd=0, không trigger. Không điều tra thêm.
- **F-218-T8-1 KHÔNG LẶP LẠI HOÀN TOÀN (reboot giết waiter-1 + watcher + /tmp fixture):** đợt này reboot #161 giết waiter-1 (poll 25) + poller/watcher T4 — đã restart waiter-2 (APPEND); KHÁC 218 ở chỗ /tmp fixture chưa build nên không mất gì, và T4 resume được và chạy cả 3 attempt trên boot mới (không mất attempt).
- **F-218-T8-2 LẶP LẠI (gst-inspect VANG + GST symlink → debroot):** đợt này y hệt trên #161 (xem F-219-T8-2) — mẫu repair-boot lặp lại lần thứ hai liên tiếp (#158 → #161).
- **F-218-T8-3 KHÔNG LẶP LẠI (gate O8 sai đường HF):** đợt này O8-GATE-PASS ngay poll=1 (10:44:47Z) — đường goals đã đúng từ đầu.
- **F-218-T8-4 KHÔNG LẶP LẠI (P6-wait Chromium 20 dòng vs WebKit 18 dòng):** đợt này P6-wait 18/18 cả hai engine — bằng nhau, không còn chênh lệch.
- **F-218-T8-5 LẶP LẠI MỘT PHẦN (HB128/maxgap chênh):** vẫn có chênh nhẹ (F-219-T8-5) nhưng cùng lớp nhiễu nhịp lấy mẫu, không đổi verdict.
- **F-217-T8-1 KHÔNG LẶP LẠI (O8 WebKit crash):** O8 WebKit PASS 2/2 đợt này (xem §A).
- **F-217-T8-2 KHÔNG LẶP LẠI (aggregate bị viết lại giữa đợt):** aggregate-218 bản parent ổn định qua 3 lần kiểm (08:45Z, 08:49Z, 10:51Z), không có lần viết lại nào trong lúc T8 làm việc.
- **F-217-T8-3 KHÔNG LẶP LẠI HOÀN TOÀN (E4 ct cuối khác đợt trước):** WebKit E4 ct cuối=4/ended=true (giống 216/218); chỉ Chromium E4 khác (F-219-T8-3) — biến thiên lấy mẫu cuối, không phải tín hiệu.
- **F-216-T8-1 LẶP LẠI MỘT PHẦN (reboot giết waiter-1 + watcher + /tmp fixture):** đợt này reboot #161 giết waiter-1 (poll 25) + poller/watcher T4 — đã restart waiter-2 (APPEND); khác 216 ở chỗ fixture chưa build nên không mất gì; T4 resume được và chạy att1–att3 trên boot mới (không mất attempt).
- **F-216-T8-2 KHÔNG LẶP LẠI (waiter poll linger sau reboot):** đợt này không có poll nào sau reboot mà không thuộc waiter-2 (waiter-1 chết cùng reboot; waiter-2 log riêng bằng header KHOI DONG LAI).
- **F-216-T8-3 KHÔNG LẶP LẠI (dòng "trùng giờ cửa" trong log waiter):** parse python đợt này tìm 0 dòng poll có timestamp trong cửa (11 poll im lặng đúng luật).
- **F-213-T8-1 KHÔNG LẶP LẠI (ghi trong W1 live):** đợt này 0 lần ghi của T8 trong bất kỳ cửa W1 nào. Kỷ luật kiểm gate tươi trước mỗi lần ghi đã giữ.
- **F-212-T8-5 KHÔNG LẶP LẠI (ghi trong W1-ACTIVE stale):** đợt này không có W1-ACTIVE stale nào (T4 xác nhận 0 marker cũ lúc mở windows.md; reboot #160→#161 xảy ra trước khi T4 mở cửa đầu tiên, mọi marker cũ đã chết theo reboot).
- **F-207-T8-4 KHÔNG LẶP LẠI (lệch gate):** harness + O8 chạy SAU khi T4 đo xong (LIMITS T4 đóng băng 10:20:19Z, .done 10:20:29Z) + có POSTBOOT_PASS mới cho boot đo #161 — và T4 đo cả 3 attempt trên #161 (cùng boot harness — sạch hơn mẫu 218).
- Nợ cũ đứng: 85m4 (38.737 B), 86n2-hb128 (43.653 B), 86n2-std (39.194 B), o8-s1-probe (55.280 B) vượt trần push 37.768 B — không đổi nội dung từ các đợt trước; push xử lý bằng ENABLE_PRIVSEP=0 (tiền lệ các đợt). Kẹt #35 ĐÃ VÀO corpus V2 từ đợt 215 — không còn nợ corpus. **Nợ mới: KHÔNG (F-219-T8-2 giao T56/T01 xác định replay #161 + symlink GST).**

## §9. FILE ĐỔI + STAGE (paths NUL-delimited)

- Stage tại `~/workspace/repo-1-push/paths-loop/phase9-round219-t8.txt`: **CHỈ `docs/PHASE9_ROUND219_T8_LIMITS.md`** — tiền lệ 18 đợt liên tiếp (201–218: paths file của T8 chỉ chứa LIMITS). Scripts 219t8 + log/smoke + JSON harness + JSON O8 là bằng chứng trên đĩa tại `hidden_files/round219-t8/` (repo), KHÔNG stage (không phải file repo; push chỉ lấy entry trong paths file).
- Không stage binary: `.mp4` copy trong o8-*/ (fixture copy, không phải sản phẩm), `.png` trong *-scratch/ (ảnh chụp màn hình harness), `__pycache__/`, `*-scratch/`, `o8-chromium/chrome-userdata/` — tất cả nằm ngoài paths file.
- T8 không đổi file nào ngoài `hidden_files/round219-t8/` (repo) + LIMITS này + paths file + `.done` (xem §6). Không sửa MEMORY.md, không sửa aggregate 204–218, không sửa LIMITS luồng khác. Symlink `t8-diag-stall.sh` ở 3 nơi trỏ sang `diag-stall-219t8.sh` (đổi symlink, không đổi nội dung target).

## §V. XÁC MINH TRÍCH DẪN + QUÉT MẠO DANH (quét lúc đóng, ~10:51Z — mọi md5 kèm giờ đo)

- **Nguồn quyết T8 dùng:** aggregate-218 **74.792 B, md5 `0828a1a3`** (§14.2-218 bản parent viết trực tiếp). T8 kiểm live 3 lần: **08:45Z: 74.792 B / `0828a1a3`** (khớp brief); **08:49Z: 74.792 B / `0828a1a3`, không đổi**; **10:51Z: 74.792 B / `0828a1a3`, không đổi**. Không có lần viết lại nào trong lúc T8 làm việc.
- **Trạng thái đĩa lúc T8 đóng (~10:51Z):** aggregate-218 74.792 B `0828a1a3` ✓ (không đổi); T4 LIMITS 25.194 B `97c8f320` (10:20:19Z) ✓ + .done 3.206 B `9d4e8c38` (10:20:29Z) ✓; T4 LIMITS trích aggregate-218 `0828a1a3` + §14.2-218 bản parent, khớp brief; T2 LIMITS đã đóng (09:34Z); T01 LIMITS đã đóng (08:53Z); P1/P2/T5/T7 đã đóng (LIMITS + .done trên đĩa lúc T8 đóng); P3 LIMITS 24.112 B (10:14Z) + .done 749 B (10:15Z) ✓; P4 LIMITS 38.481 B (10:50Z) + .done 2.844 B (10:51Z) ✓; T56 LIMITS 49.311 B (10:51Z) — **CHƯA CÓ .done lúc T8 đóng** (T56 vẫn đang sửa — T8 KHÔNG trích số cuối của T56, T10 lấy sau khi T56 đóng băng); **T9-219 CHƯA ĐÓNG lúc T8 đóng** — T10-219 quét lại đủ 12/12 khi đóng aggregate. **KHÔNG có thư mục `round219-fabricated-*`** (quét goals hidden_files ~10:51Z); **KHÔNG có script giả mạo parent mới** (kiểm ~10:51Z: /tmp không có file `*parent*`/`*fabricat*` mới; T8 KHÔNG chạy script đếm nào trong /tmp mà không tự viết mới; script đếm duy nhất T8 dùng là extract-219t8.py + w1verify do chính T8 viết).
- **GAP lúc T8 đóng:** T8 không tự kiểm nội dung GAP đợt này (đó là việc của T01-219/parent).
- **MEMORY.md:** T8 KHÔNG sửa MEMORY.md. T8 không kiểm MEMORY.md đợt này (giao parent/main agent + memory system).

## Verdict

**HARNESS 6/6 TRÊN BOOT #161 + O8 3/3 + V5 15/15 GIỮ LIVE — ĐỀ XUẤT CHẤP NHẬN (phần harness).** E4 FAIL kết luận FLAKE ĐỨNG (luật sync lần1, 10/10 điểm khớp). Kẹt #35 không tái hiện lần thứ năm liên tiếp, đã vào corpus từ đợt 215. Gate GATE-FOUND 10:20:34Z (waiter-2 kiểm đúng đường .done thật + postboot #161; T4 đo cả 3 attempt trên #161, harness cùng boot — sạch hơn mẫu 218). T8 0 vi phạm W1. Yên #87 0/1 nên FULL PASS KHÔNG CÓ. Reboot #161 lúc 09:13:45Z (trước khi T4 mở cửa đầu tiên; 0 pha harness nào chạy trên #160). T8 đóng TRONG hạn cờ ~11:00Z.
