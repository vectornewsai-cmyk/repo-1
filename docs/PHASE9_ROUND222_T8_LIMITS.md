# PHASE9_ROUND222_T8_LIMITS.md — T8 đợt 222 (harness vite 6/6 + O8 3/3 + V5 trên boot #166; reboot #165→#166 giữa đợt, SAU khi T4 đo xong, TRƯỚC khi harness chạy)

**Đợt 222** (mở lượt cron 00:35:51 +07 01/12/2026 = 17:35:51Z 30/11, run 235; hạn cờ ~20:00Z, hạn cứng 20:35:51Z 01/12/2026). Đợt thứ 32 theo hướng mới, chủ đề Editing Core — Audio Mixer (tiếp). Nguồn quyết: aggregate-221 BẢN PARENT `docs/PHASE9_ROUND221_LIMITS.md` (**49.381 B, md5 `4e2d74e6`** — parent viết §14.2 trực tiếp lượt cron 00:35 +07 01/12 run 235; T8 kiểm 4 lần: 18:00Z, 18:05Z, 18:30:56Z, 20:13Z — đều khớp; xem §V) + aggregate-220 BẢN PARENT (**40.370 B, md5 `82e10b4b`** — kiểm cùng 4 lần, đều khớp). **Boot đo HARNESS thực tế #166** (23cb1391, btime 19:15:21Z — KHÔNG phải #165 như brief, do #165 chết 19:15:21Z giữa đợt, xem §1b + F-222-T8-1). **Boot #165 (0c135246, btime 17:16:28Z) sống 7.133 s rồi chết ~19:15:21Z.** **Yên #90 đo HOÀN TOÀN trên #165; harness 6/6 + O8 3/3 đo HOÀN TOÀN trên #166** (chia boot — mẫu đợt 218, xem §1b). **T8 đóng SAU hạn cờ ~20:00Z (LIMITS ~20:2xZ) nhưng TRONG hạn cứng 20:35:51Z — cờ ĐÓNG (không mất như đợt 220), theo tiền lệ đóng muộn trong hạn cứng (đợt 183, T56-220, T8-221); nguyên nhân trễ: reboot #166 19:15:21Z + repair tới 19:41:39Z + gate 19:42:19Z đẩy harness sang 19:50–20:05Z (xem §1b + F-222-T8-4).**

## §0. KẾT LUẬN LỚN NHẤT

- **HARNESS 6/6 TRÊN MỘT BOOT (#166) — WebKit 84l10 ✓ (E4 PASS) + WebKit 85m4 ✓ + WebKit 86n2-hb128 ✓ + Chromium 3/3 ✓, toàn exit=0, live_diags=0, ALL DONE 20:05:50Z.** Không pha nào chạy trên boot khác — chuỗi một-boot NGUYÊN VẸN trên #166 (yên thì trên #165 — chia boot, xem §1b). **Chuỗi 6/6: 12 → 13 (đề xuất).** 84l10 WebKit PASS **15 → 16** (đề xuất); 86n2-P1 WebKit PASS **40 → 41** (P1 PASS 19:54:43.340Z, đề xuất). **Kẹt mới: 0 → cộng dồn GIỮ 35.**
- **O8: 3/3 — CHÂN O8 ĐẠT (trên #166 sau repair xong, gate POSTBOOT/GST).** WebKit attempt1 **exit=0, S1 PASS 20:07:18.264Z, 21/21** + attempt2 **exit=0, S1 PASS 20:08:13.047Z, 21/21** + Chromium đối chứng **exit=0, 21/21**; O8 DONE 20:09:45Z webkit1=0 webkit2=0 chromium=0; **0 dòng `FAIL: S1`, 0 `Target crashed`, 0 `HARNESS LỖI`.** Gate POSTBOOT/GST trong o8-driver: **O8-GATE-PASS 20:07:03Z** (postboot #166 đường goals, GST 269 .so, gst-inspect 0 — VANG, xem F-222-T8-3; dpkg 777).
- **E4 FAIL — LUẬT SYNC LẦN1 ĐƯỢC CỦNG CỐ THÊM 1 ĐIỂM (12/12).** 84l10 đợt này **E4 PASS** (tới cuối=true, playing=false, restart 3→3, ct cuối=4, ended=true; W1-lần1 đồng bộ chỉ **0,7 s**). Bằng chứng phân biệt nay **12/12 điểm khớp luật** "sync lần1 chậm >6 s → E4 FAIL; sync nhanh <2 s → E4 PASS" (xem §D2).
- **Kẹt #35 KHÔNG TÁI HIỆN LẦN THỨ BẢY LIÊN TIẾP:** WebKit 85m4 P3 PASS 19:52:58.335Z (0 restart) — playhead tiến bình thường, không đóng băng ở 0,633; 0 dòng WATCHDOG-137.
- **V5 GIỮ LIVE (đề xuất):** V2 10/10 + V4 5/5 = **15/15**, 0 FP trên 59 log sạch duy nhất (không đổi); V5 5/5 kẹt mù, 0 FP; hồi quy **77/77**; pre = post (diff trống).
- **B1/B2 LIVE: 0 TRIGGER TRÊN CẢ 6 PHA — ĐỢT SẠCH.** B1 live sạch **14 → 15** (đề xuất); B2 **15 → 16** (đề xuất — tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi). Định nghĩa vùng B2 (§C3 đợt 214) là định nghĩa đứng, áp dụng nguyên — 0 trigger nên không có ca nào phải phán theo tag.
- **FULL PASS: KHÔNG CÓ** — chân yên đã ✗ (yên #90 0/1, theo T4-222) nên tối đa các chân còn lại (harness 6/6 ✓; O8 3/3 ✓; P4 55/56 ✗ — chỉ N2a, lần 26; live-check #41 ✗ theo T9-222; J15 ✓ 28/28 live + 0/346 offline; N11b ✓ n=15 ĐẠT 13/15 — theo P3/P4-222).
- **Yên #90: 0/1 LƯỢT HỢP LỆ** (hết ngân sách 3/3 — theo T4-222: LIMITS 39.064 B, .done 3.614 B `c183c17c`, 19:19Z) — **chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 7** (#84 0/1 → #85 0/1 → #86 0/1 → #87 0/1 → #88 0/1 → #89 0/1 → #90 0/1); **P3' GIỮ 60**; chuỗi median n=55 GIỮ, mean 47,8818; labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 att2 1 EVENT MỚI (F-222-T4-10), att1/att3 0 event.
- **Gate: GATE-FOUND poll=26 (waiter-2) 19:42:19Z trên boot #166 (đường .done thật + postboot #166 đường (a)).** T4 đo cả 3 attempt trên #165; harness chạy trên #166 (sau repair xong — CHIA BOOT, mẫu đợt 218). Cơ sở thực chất 5 điều kiện đều thỏa và đã đối chiếu đĩa 19:48Z (xem §1b).
- **REBOOT #166 GIỮA ĐỢT (19:15:21Z):** #165 chết sau 7.133 s; waiter-1 CHẾT theo reboot (poll cuối 71, 19:14:53Z); waiter-2 khởi động lại 19:17:17Z (BOOT0 = #166) — KHÔNG mất cờ (khác mẫu 220: waiter chết, không ai restart). T4 .done viết 19:19:06Z (sau reboot — agent T4 sống lại/viết tiếp). Selfcheck #2 ghi lại trạng thái boot lạnh #166 (libs THIEU, GST 0, dpkg 2) — bằng chứng repair chưa chạy lúc đó; repair xong 19:41:39Z (POSTBOOT #166 CÓ cờ — REPAIR, không phải replay đầy đủ).
- **RAM balloon max 6.215.304 kB (96,5% trần — CAO NHẤT TỪNG GHI, vượt 219: 89,2%)**; mean 5.480.467 kB; avail min 484 MB (20:05:34Z, cuối pha Chromium 86n2). Harness vẫn 6/6, 0 trigger; không có OOM/timeout — nhưng biên an toàn đã hết (xem F-222-T8-2).
- **T8 0 LẦN GHI TRONG CỬA W1 đợt này** (0 dòng poll có timestamp trong 3 cửa + 0 file T8 có mtime trong cửa — parse bằng python, xem §8; 85 dòng poll, 0 trong cửa).
- **§14.2-221 TRÊN ĐĨA LÚC T8 ĐÓNG = BẢN PARENT (49.381 B / `4e2d74e6`)** — đã qua đính chính khẩn của parent (xem §V); aggregate-220 bản parent (40.370 B / `82e10b4b`) cũng đứng yên qua 4 lần kiểm của T8.

## §1. TIMELINE (UTC, giờ ghi trên đĩa)

| Thời điểm | Sự kiện |
|---|---|
| 17:16:28Z | **Boot #165 (0c135246) bắt đầu** (btime 1796058988; #164 chết ~17:16:28Z, sống 7.498 s). |
| 17:35:51Z | Đợt 222 mở (run 235 sched). |
| 18:00Z | T8 kiểm aggregate-220/221 lần 1: 40.370 B / `82e10b4b` + 49.381 B / `4e2d74e6` (khớp brief). |
| 18:02–18:03Z | T8 setup: copy + relabel script 221t8→222t8; symlink diag-stall 3 nơi → 222t8. |
| 18:03:06Z | Selfcheck #1 trên #165: libs 6/6; GST 269 .so thật; dpkg 1.510. |
| 18:03:15Z | **POSTBOOT_PASS #165 CÓ** (T56-222, poll0, replay-day-du, dpkg 1.510). |
| 18:04:37Z | Tiền kiểm replay xong: V2 10/10 + V4 5/5 = 15/15, 0 FP; V5 5/5; hồi quy 77/77; B2 offline 8/8 khớp hệt 221. |
| 18:04:45Z | **Waiter-1 khởi động** (deadline 20:00Z; BOOT0 = #165). Poll 1: t4=0 postboot=1. |
| 18:07:53–18:11:53Z | **W1a (attempt1 T4, #165).** Waiter poll im lặng trong cửa. |
| 18:11:53Z | W1a đóng (windows.md). |
| 18:32:46–18:36:21Z | **W1b (attempt2 T4, #165).** Waiter poll im lặng trong cửa. |
| 18:39:06–18:42:42Z | **W1c (attempt3 T4, #165).** Waiter poll im lặng trong cửa. |
| 18:43:05Z | T4 poller thoát (exit 11 — hết ngân sách, 0 lượt hợp lệ). |
| ~18:30Z | **Đính chính khẩn của parent tới T8** (handoff sau T01-222): narrative B là giả mạo; brief đứng; kiểm md5 trước khi trích dẫn. T8 kiểm lại 18:30:56Z: 220 `82e10b4b` ✓, 221 `4e2d74e6` ✓, GAP `481ef462` ✓ (xem §V). |
| 19:06:39Z | **T4 LIMITS 222** (37.992 B lúc ghi đầu; 39.064 B lúc đóng băng 19:18Z) — yên #90 0/1. |
| 19:14:53Z | Waiter-1 poll cuối (poll 71) — **CHẾT theo reboot ít phút sau**. |
| 19:15:21Z | **REBOOT — boot #165 chết; boot mới 23cb1391 (#166) bắt đầu** (btime 1796066121; #165 sống 7.133 s). |
| 19:17:17Z | **Waiter-2 khởi động lại** (BOOT0 = #166; APPEND log, không truncate — F-192-T8-1). |
| 19:17:49Z | Selfcheck #2 trên #166 (boot lạnh): libs THIEU; GST 0 .so; dpkg 2. |
| 19:19:06Z | **T4 .done** (3.614 B, `c183c17c`) — viết sau reboot. |
| 19:19:21Z | Watcher-222 respawn lần 2 (T56-222, pid 3730) trên #166. |
| 19:30:22Z | EARLY-REPAIR TRIGGER (boot_age 901 s, dpkg 2 — verify form-B exit=1); `apt-get update` chạy. |
| 19:41:39Z | **POSTBOOT_PASS #166 CÓ** (T56-222, poll1, repair-som-quyet-h, dpkg 777; cờ cũ #165 lưu POSTBOOT_PASS-0c135246). |
| 19:42:19Z | **GATE-FOUND poll=26 (waiter-2)** — t4=OK (đường .done thật) + postboot đường (a) #166 + no-lock. |
| 19:48:46Z | Selfcheck #3 trên #166 (sau repair): libs 6/6, GST 269 (symlink → debroot), dpkg 777. |
| 19:49:21Z | Rebuild fixture (gate sạch, DECODE vắng cả 2 đường): md5 khớp đợt 125 (4/4). |
| 19:50:07–20:05:50Z | **Harness 6/6 trên #166, ALL DONE 20:05:50Z, toàn exit=0.** |
| 20:06:55Z | Extract-222t8: 6/6 JSON ok=true; RAM n=32, balloon max 6.215.304 (96,5%); check-fresh 6/6 OK. |
| 20:07:03Z | O8-GATE-PASS (postboot #166, GST 269, inspect 0, dpkg 777). |
| 20:07:03–20:09:45Z | **O8 3/3: WebKit att1 exit=0 (21/21) + att2 exit=0 (21/21) + Chromium exit=0 (21/21).** O8 DONE 20:09:45Z. |
| ~20:11Z | Hậu kiểm replay (pre = post, diff trống) + B2 offline 8/8 khớp hệt + xác minh W1 của T8 (§8). |
| ~20:13Z | Kiểm aggregate-220/221 lần 4: `82e10b4b` / `4e2d74e6` không đổi; GAP 1.494.938 B / `3ea14bb0` (đã có §149 của T01-222b). |
| ~20:2xZ | T8 đóng LIMITS này (sau hạn cờ ~20:00Z, TRONG hạn cứng 20:35:51Z). |

## §1b. GATE + WAITER + REBOOT (parse log, không đếm bằng mắt)

- **Waiter kiểm đúng đường .done thật (F-215-T8-1 đã sửa, giữ nguyên đợt này):** `FLAG_T4=/home/hatch/workspace/repo-1/docs/PHASE9_ROUND222_T4_LIMITS.md.done` + nhánh GATE-FOUND ghi thêm `stat` + `md5sum` của file .done thật (đối chiếu đĩa trong log). **Bằng chứng sửa vẫn có tác dụng:** waiter-2 poll 26 đã thấy t4=OK ngay khi postboot #166 xuất hiện 19:41:39Z (40 s sau — poll 60 s/lần; .done đã có từ 19:19:06Z).
- **Waiter-1 (18:04:45Z–19:14:53Z, boot #165): 71 lần poll thử, 60 dòng poll ghi + 11 poll im lặng trong cửa** (đúng luật F-203-T8-1: không ghi file nào trong lúc W1-ACTIVE tồn tại) + **CHẾT theo reboot #166 19:15:21Z** (poll cuối 71 lúc 19:14:53Z; không có dòng nào sau đó). **Waiter-2 (19:17:17Z–19:42:19Z, boot #166): 26 lần poll, 26 dòng poll ghi + GATE-FOUND poll=26 19:42:19Z; 0 poll im lặng trong cửa** (không có cửa W1 nào mở sau reboot — cả 3 attempt T4 đều xong trên #165). **Tổng 2 waiter: 85 dòng poll ghi trong log + GATE-FOUND True; 0 dòng poll có timestamp trong 3 cửa W1** (parse python đối chiếu windows.md T4: W1a 18:07:53–18:11:53Z, W1b 18:32:46–18:36:21Z, W1c 18:39:06–18:42:42Z — cộng biên T4 §2: W1a 18:07:50Z, W1b 18:32:44Z, W1c 18:39:05Z; xem §8). **WAIT-DEADLINE: False** (gate gặp trước deadline 20:00Z). **REBOOT: False trong log waiter-2** — đúng vì waiter-2 khởi động SAU reboot (BOOT0 = #166); reboot được ghi rõ ở đây và §1 + F-222-T8-1, không giấu. **Mẫu 219/221: đợt này CẦN waiter-2** (waiter-1 chết theo reboot — giống 219: waiter-1 chết ở poll 25, phải restart waiter-2; khác 221: waiter-1 sống xuyên suốt).
- **Cơ sở thực chất để chạy harness 19:50:07Z (T8 quyết, parent/T10 phán cuối):** (1) T4 LIMITS đã đóng băng trên đĩa (yên #90 0/1, ngân sách 3/3 dùng hết, không còn attempt live nào có thể chạy — cả 3 attempt đều xong 18:42:42Z trên #165; .done 3.614 B `c183c17c` 19:19:06Z); (2) 0 W1 mở (cả 3 cửa đã đóng, marker đã xóa, poller T4 thoát 18:43:05Z); (3) vite lock TRỐNG lúc 19:50Z (0 ticket + 66 cooldown); (4) POSTBOOT #166 = 1 (ghi 19:41:39Z, poll1, repair-som-quyet-h — xem §C6); (5) selfcheck #3 trên #166: libs 6/6 + GST 269 plugin (qua symlink → debroot, xem §C6 + F-222-T8-3) + libgst* 79 + dpkg 777. **CHIA BOOT (mẫu đợt 218): yên #90 trên #165, harness 6/6 + O8 3/3 trên #166 — chuỗi một-boot của HARNESS nguyên vẹn, chuỗi một-boot của YÊN nguyên vẹn; chỉ chuỗi "cùng boot yên+harness" là đứt (giống 218).** O8 cũng chạy trên #166 sau repair xong (xem §A). POSTBOOT #166 là cờ REPAIR (không phải replay đầy đủ — khác #164 đợt 221); verdict replay/repair #166 thuộc T5-223.
- Postboot trên boot #166 = 1 theo đường (a) `round222-t56/POSTBOOT_PASS` (watcher-222 respawn2, poll1 19:41:39Z, repair-som-quyet-h, dpkg 777, verify độc lập byte-identical md5 `16d04454` — theo T56-222). Đường (b) không cần dùng (gate0wait T4 chỉ có cho #165). Cờ #165 lưu POSTBOOT_PASS-0c135246 (T56-222 kiểm lại byte-identical md5 `e0964b74` — theo T56-222).
- **Hệ quả ghi rõ, không giấu:** harness đợt này chạy trên boot #166, KHÁC boot với cả 3 attempt của T4 (#165). Reboot xảy ra SAU khi T4 đo xong (W1c đóng 18:42:42Z) và TRƯỚC khi harness chạy (19:50:07Z) nên không attempt nào, không pha harness nào bị chia đôi giữa 2 boot; fixture build sau gate trên #166. T4 .done viết sau reboot (19:19:06Z) — agent T4 sống lại/viết tiếp sau reboot (không phải T8 viết hộ; T8 chỉ đọc .done).

## §A. O8 — 3/3, CHÂN O8 ĐẠT (trên #166 sau repair xong — gate POSTBOOT/GST)

- **O8 3/3 đợt này: WebKit attempt1 exit=0 + attempt2 exit=0, Chromium đối chứng exit=0, 21/21 pass cả ba lần.** Driver O8 (`o8-driver-222t8.sh`, relabel 221t8→222t8 + fallback gate thêm round221-t56; gate POSTBOOT/GST giữ nguyên từ 221; probe S1 `o8-s1-probe-222t8.mjs` md5 `5629780f` — y hệt 209–221; `eperm-retry.mjs` md5 `7817da4b` — y hệt 209–221) chạy SAU harness (ALL DONE 20:05:50Z), trên boot **#166** (sau repair xong, POSTBOOT #166 CÓ cờ):
  | Attempt | Thời gian | exit | Kết quả |
  |---|---|---|---|
  | **Gate POSTBOOT/GST** | 20:07:03Z | — | **O8-GATE-PASS** — postboot=1 (goals `round222-t56/POSTBOOT_PASS`), gst_so=269, inspect=0, dpkg=777 |
  | WebKit attempt1 | 20:07:03–20:08:02Z | 0 | **PASS: S1** 20:07:18.264Z; **21/21 pass, 0 fail**; JSON 10.356 B |
  | WebKit attempt2 | 20:08:02–20:08:54Z | 0 | **PASS: S1** 20:08:13.047Z; **21/21 pass, 0 fail**; JSON 10.356 B |
  | Chromium đối chứng | 20:08:54–20:09:45Z | 0 | **PASS: S1** (theo JSON); **21/21 pass, 0 fail**; JSON 12.473 B |
  O8 DONE 20:09:45Z webkit1=0 webkit2=0 chromium=0 (driver). `PASS: S1` 3 dòng trong log driver (att1 ×2 + att2 ×1 — driver echo khác 221: 221 có 6 dòng vì echo cả JSON; đợt này Chromium chỉ ghi JSON, không echo log — xem F-222-T8-6); `FAIL: S1` 0 dòng; `Target crashed` 0 dòng; `HARNESS LỖI` 0 dòng. Probe S1 KHÔNG chạy (chỉ chạy khi attempt1 FAIL — attempt1 PASS nên bỏ qua theo đúng driver).
- O8 3/3: chân O8 của FULL PASS ĐẠT (222: 3/3; 221: 3/3; 220: MẤT CỜ (không có số); 219: 3/3; 218: 3/3; 217: 1/3; 216: 3/3; 215: 3/3; 214: 3/3; 213: 3/3; 212: 3/3; 211: 3/3; 210: 3/3; 209: 0/3; 208: 3/3). **T01-222b KHÔNG chạy O8** (giao (r)-209 giữ nguyên); P4-222 không chạy O8.
- **Không chạy thí nghiệm GST đợt này** (nợ ĐÃ TRẢ đợt 212 — xem §D3).

## §D. KẸT #35 THEO DÕI + E4 FAIL — PHÂN TÍCH (theo (g1)-221 thật)

### D1. Kẹt #35 không tái hiện lần thứ bảy liên tiếp (WebKit 85m4 đợt 222 PASS)

- P1 PASS 19:52:18.576Z; P2 PASS 19:52:35.443Z (reset lúc 19:52:19.552Z, xong 647 ms); P3: element đồng bộ sau ~11,5 s (playhead tiến đều), P3 PASS 19:52:58.335Z (0 restart — phát thường ổn định) — playhead tiến bình thường, không đóng băng ở 0,633; 0 dòng WATCHDOG-137; check-fresh OK (maxspan=5s, maxgap=7s). **KẾT QUẢ: KHÔNG FAIL 19:53:52.471Z, exit=0.** Kẹt #35 (đợt 214: waitForPlaySync P3 đóng băng playhead=0.633/ct=0.233, V2 bắt live @140 s via=wd) **không tái hiện** — đúng kỳ vọng của một kẹt flake theo họ H3 (đã xảy ra 1 lần ở 1 call-site, không lặp lại ngay bảy đợt sau).
- **Kẹt #35 ĐÃ VÀO corpus V2 từ đợt 215** (replay-1c + replay-f-fix + replay-wallclock: V2 10/10, #35 bắt @140 s trong replay, khớp live đợt 214). Đợt này không thêm entry mới vào corpus.

### D2. E4 FAIL — LUẬT SYNC LẦN1 ĐƯỢC CỦNG CỐ THÊM 1 ĐIỂM (12/12)

- **Đợt 222: E4 PASS 19:51:20.489Z** — tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=3 → sau 3 s=3, ct cuối=4, ended=true, errors=0. W1-lần1 đồng bộ sau **0,7 s** (playhead=0,867, ct=1,385); W1-lần2 1,3 s; W1-lần3 1,4 s.
- **Bảng đối chiếu 12 điểm dữ liệu (cùng script pha, cùng cây từ đợt 212):**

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
  | 219 | **0,7 s** | PASS (ct=4, ended=true, restart 3→3) | Lần chạy WebKit đầu tiên trên #161, boot đã 73 phút tuổi lúc harness chạy, GST repair xong 09:31:18Z |
  | 221 | **0,1 s** | **PASS (ct=4, ended=true, restart 4→4)** | Lần chạy WebKit đầu tiên trên #164, boot đã 89 phút tuổi lúc harness chạy, GST replay xong 15:22:11Z |
  | **222** | **0,7 s** | **PASS (ct=4, ended=true, restart 3→3)** | Lần chạy WebKit đầu tiên trên #166, boot đã 35 phút tuổi lúc harness chạy, GST repair xong 19:41:39Z |

- **Luật phân biệt: sync lần1 chậm >6 s → E4 FAIL; sync nhanh <2 s → E4 PASS — 12/12 điểm khớp, không có ngoại lệ.** Cả 2 lần FAIL đều có W1 ×3 PASS + W2 PASS (fail chỉ ở E4 — assertion `ended` không latch khi clip 4 s chạm cuối sau chuỗi restart); cả 2 lần FAIL đều có playhead kẹt/chậm quanh 3.5–3.9 trong lúc chờ E4. Đợt 222 là điểm PASS thứ 10 liên tiếp với sync nhanh, củng cố luật.
- **Kết luận T8 (parent phán cuối): E4 FAIL là FLAKE do cold-start / đồng bộ lần đầu chậm (WebKit/GST chưa ấm), KHÔNG phải lỗi code thật.** Không sửa code ship; không cần chạy lại chẩn đoán đợt này (222 PASS đã là bằng chứng chạy lại tự nhiên — cùng script, cùng cây, chỉ khác boot/tuổi boot). Nếu E4 FAIL tái hiện ở một đợt có sync lần1 NHANH (<2 s) thì kết luận này bị bác và phải điều tra lại như lỗi thật.
- E4 FAIL không tạo trigger B1/B2 (check-fresh pha 84l10 đợt 222: OK maxspan=0s wd=0 maxgap=13s) — fail verdict, không phải stall. Đợt 222: check-fresh 84l10 OK maxspan=0s wd=0 maxgap=13s.
- 84l10 fail/kẹt (WebKit) nay **5/44 ≈ 11%** (192 #28 stall W2, 198 #31 stall W1-lần3, 201 E4 FAIL flake, 203 #32 stall startPlaying, 214 E4 FAIL flake — cộng thêm 215 PASS + 216 PASS + 217 PASS + 218 PASS + 219 PASS + 221 PASS + 222 PASS). E4 là call-site duy nhất lặp lại trong họ fail/kẹt 84l10, nhưng cả 2 lần đều khớp luật sync-chậm ở trên.
- Chromium 84l10 đợt này E4 PASS (ct cuối=4, ended=true, restart 6→6) — đối chứng cùng clip, cùng boot. W1-lần1 Chromium đồng bộ nhanh; W1×3 delta đều +1.

### D3. Nợ thí nghiệm GST — ĐÃ TRẢ, KHÔNG CÒN NỢ

- (k)-208 THẬT + (k)-212: thí nghiệm GST ĐÃ CHẠY đợt 212 + giả thuyết ĐƯỢC XÁC NHẬN; nợ 3 đợt (209/210/211) ĐÃ TRẢ; nợ nay 0. **T8-222 KHÔNG chạy thí nghiệm GST mới.**
- Theo dõi thêm (plugin nào trong 269 .so là thiết yếu) là TÙY CHỌN — **T8-222 KHÔNG làm** (harness đã 6/6 + O8 3/3 + đóng sổ trong hạn cứng sau reboot #166 + repair; đổi tên thư mục GST hệ thống trong lúc các luồng khác đang chạy WebKit là rủi ro không cần thiết). Nợ tùy chọn này KHÔNG có hạn, giao đợt sau nếu còn cần.

## §2. HARNESS 6/6 — TRÊN BOOT #166 DUY NHẤT

Driver đầy đủ `run-webkit-222t8.sh` (copy `run-webkit-221t8.sh`, relabel; chạy 6 pha WebKit + Chromium trong một driver): Xvfb riêng :199 + RAM sampler nền 30 s/lần + GATE-CHECK trước mỗi pha (T4 không giữ lock cả 6 pha).

| # | Engine / pha | Thời gian | exit | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 19:50:07–19:51:28Z | 0 | `KHÔNG FAIL` 19:51:22.500Z; **E4 PASS** (xem §D2); live_diags=0 |
| 2 | WebKit 85m4 | 19:51:43–19:53:54Z | 0 | `KHÔNG FAIL` 19:53:52.471Z; kẹt #35 không tái hiện; live_diags=0 |
| 3 | WebKit 86n2-hb128 | 19:54:09–19:58:11Z | 0 | `KHÔNG FAIL` 19:58:02.618Z; **P1 PASS 19:54:43.340Z**; live_diags=0 |
| 4 | Chromium 84l10 | 19:58:26–19:59:27Z | 0 | `KHÔNG FAIL` 19:59:25.417Z; live_diags=0 |
| 5 | Chromium 85m4 | 19:59:42–20:01:43Z | 0 | `KHÔNG FAIL` 20:01:40.465Z; live_diags=0 |
| 6 | Chromium 86n2-hb128 | 20:01:58–20:05:50Z | 0 | `KHÔNG FAIL` 20:05:40.255Z; live_diags=0 |

- Report JSON 6/6 `ok=true` (`finishedAt` khớp giờ KHÔNG FAIL tới mili-giây: 19:51:22.499Z vs .500Z — lệch 1 ms; 19:53:52.468Z vs .471Z — lệch 3 ms; 19:58:02.616Z vs .618Z — lệch 2 ms; 19:59:25.416Z vs .417Z — lệch 1 ms; 20:01:40.453Z vs .465Z — lệch 12 ms; 20:05:40.249Z vs .255Z — lệch 6 ms; cùng mẫu đợt 215/216/217/218/219/221). GATE-CHECK trước mỗi pha: 6/6 `T4 khong giu lock` — 0 chồng lấn với attempt T4 (harness chạy SAU T4.done + POSTBOOT #166; xem §1b). WATCHDOG-137: 0 dòng trong cả 6 log; LIVE-DIAG-189: 0 lần; FRESH-CONTENT-189: 0 lần; B1-TRIGGER-199: 0 lần; stall dirs: [] (không có).
- **Kẹt mới: 0 → cộng dồn GIỮ 35.** **Harness 6/6 — chuỗi 6/6: 12 → 13 (đề xuất)** (tiền lệ (g1)-209: đợt 6/6 thì chuỗi +1; lần 6/6 gần nhất: đợt 221). 84l10 WebKit PASS 15 → 16 (đề xuất); 86n2-P1 WebKit PASS 40 → 41 (đề xuất).
- RAM sampler `ram-222t8-webkit.log` (driver duy nhất — không có ram log Chromium riêng như 210): n=32 dòng. Balloon min 4.964.676 / **max 6.215.304 kB (96,5% trần — CAO NHẤT TỪNG GHI, vượt 219: 89,2%)** / mean 5.480.467 kB; avail min 484 MB (20:05:34Z, cuối pha Chromium 86n2, load1 0,54) / max 1.771 MB. Max balloon lúc 19:50:04Z (đầu pha WebKit 84l10, avail 654 MB, load1 1,05).
- Quan sát nhỏ (không phải lỗi sản phẩm): P6-wait 18 dòng CẢ 2 engine (WebKit 86n2: 18 dòng; Chromium 86n2: 18 dòng — 221: 18+18); P6 chạy ĐỦ 90 s cả 2 engine — bằng nhau đợt này nên không còn chênh lệch nhịp lấy mẫu như F-218-T8-4.

## §B. H3 — 0 dữ liệu mới đợt này (kẹt #35 không tái hiện; O8 WebKit PASS 2/2)

- Kẹt #35 không tái hiện nên H3 không có thêm bằng chứng ủng hộ hay phản bác đợt này. Giả thuyết H3 GIỮ NGUYÊN với 3 call-site (#33 resetPlayhead0, #34 sampleFor P5-phaseB-long, #35 waitForPlaySync P3). Phân biệt với #179: #179 là lớp V4 (0 dòng HB128 trong lúc kẹt — im lặng); #33/#34/#35 là lớp V2 (HB128 chảy đều — đóng băng nội dung).
- O8 WebKit PASS 2/2 đợt này KHÔNG phải kẹt H3 (không có dòng HB128 nào đóng băng — S1 PASS ngay, phát bình thường; xem §A). Không phải H1 (T4 đã đóng, poller thoát 18:43:05Z, 0 attempt lúc harness chạy 19:50:07Z), không phải H2 (ENOSPC — dpkg.log #166 777 dòng ổn định sau repair; ENOSPC #166 = 34 @19:55:20Z prefreeze theo T9-222).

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

Cây lúc đóng: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt 222 (ổn định từ đợt 212; 0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #166 không đổi file repo).

### §C2. B2 offline (chạy trên 8 ca — 7 ca cũ KHỚP HỆT đợt 214/215/216/217/218/219/221 + 1 ca #35 đã có từ 214; chạy tiền kiểm ~18:04Z + chạy lại hậu kiểm ~20:11Z, kết quả hệt nhau)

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

Chạy với `--now=<last_ts thật> --until=<last_ts thật>` (tiền lệ 209–221; xem F-216-T8-6 — phải truyền timestamp thật, không truyền chữ "last_ts"). Diff vs log B2 offline đợt 221: KHÔNG ĐỔI (8/8 ca khớp hệt — ca waitforplaysync chính là chữ ký kẹt #35).

### §C3. B1 / B2 live — 0 trigger trên 6 pha (check-fresh `--now` / `--until=<last_ts thật>` sau từng pha)

| Pha | Kết quả | maxspan | wd | maxgap | HB128 (đếm thô) |
|---|---|---|---|---|---|
| WebKit 84l10 | OK (E4 PASS) | 0s | 0 | 13s | 6 |
| WebKit 85m4 | OK | 5s | 0 | 7s | 19 |
| WebKit 86n2-hb128 | OK | 85s | 0 | 7s | 39 |
| Chromium 84l10 | OK | 0s | 0 | 8s | 5 |
| Chromium 85m4 | OK | 10s | 0 | 6s | 19 |
| Chromium 86n2-hb128 | OK | 85s | 0 | 7s | 39 |

- **B1 live: 0 trigger → đợt SẠCH; chuỗi live sạch 14 → 15 (đề xuất)** (tiền lệ (g2)-212: đợt sạch +1; các đợt có trigger thì chuỗi đứng yên — 213/214 GIỮ 8; đợt 220 MẤT CỜ nên không tính). P6-wait 18 dòng (pha WebKit 86n2) + 18 dòng (pha Chromium 86n2) — P6 chạy ĐỦ 90 s cả 2 engine.
- **B2 — ĐỊNH NGHĨA VÙNG (đứng, theo (g2)-213 + T8 §C3 đợt 214, parent chấp nhận ở (g2)-214 thật):** B2 = tập hợp MỌI tag HB128 mà harness phát ra trong lúc chạy + kẹt mù không tag (V4/V5) trong lúc chạy harness. **Bất kỳ trigger V2/V4/V5 nào trong lúc chạy harness đều tính vào B2.** Đợt này 0 trigger → không có ca nào phải phán theo tag → **B2 15 → 16 (đề xuất)** (tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi; 213/214 có kẹt trong vùng nên GIỮ 9; 215 sạch → 9 → 10; 216 sạch → 10 → 11; 217 sạch → 11 → 12; 218 sạch → 12 → 13; 219 sạch → 13 → 14; 221 sạch → 14 → 15).
- **B2 dữ kiện #33: 243 spike (toàn bộ trên #165, 0 trên #166 — theo T9-222).** Đây là B2 của T9 (load1 spike), khác B2 vùng của T8 ở trên — hai khái niệm cùng tên, không lẫn.
- Ghi chú đếm: HB128 cột trên là số dòng `[HB128]` đếm thô bằng grep trong log pha; 84l10 WebKit 6 (221: 8 theo phương pháp đếm cũ) — chênh lệch là thành phần log: đợt này cả 6 dòng đều là sampleFor W2, không có dòng sampleFor E4 mang tag [HB128] như 221 (xem F-222-T8-5); 85m4 19 (221: 20), 86n2 WebKit 39 (221: 39) — không phải trigger, không đổi verdict. maxgap 6–13 s (221: 9–15 s) — cùng lớp nhiễu nhịp lấy mẫu.

### §C4. V2 / V4 / V5 — replay trên log sạch (tiền kiểm ~18:04Z + hậu kiểm ~20:11Z, không thêm entry mới)

- **V2 (f''): 10/10 kẹt** (lớp HB128 chạy) — không đổi so với 221 (đã gồm kẹt #35 từ đợt 215). **V4: 5/5 kẹt mù** — không đổi. **V2+V4: 15/15 kẹt, 0 FP trên 59 log sạch duy nhất** (không đổi; KHÔNG thêm entry mới). Pre-check = post-check, diff trống cả 3 script.
- **V5: 5/5 kẹt mù** (179-ket-85m4, 180-ket-86n2-std, 192-ket-84l10, 197-ket-85m4, 198-ket-84l10) — phát hiện sớm hơn V4-live 598–673 s; không fire 10/10 kẹt lớp V2 (nay gồm 214-ket-85m4) — đúng thiết kế. **0 FP trên 59 log sạch duy nhất.**
- Hồi quy check-fresh-222t8.py vs 197t8.py: **77/77 log KHỚP HỆT** (không đổi so với 221 — không thêm entry log mới vào tập hồi quy đợt này; log 222 sẽ vào tập từ đợt sau theo quy trình).

### §C5. V5 GIỮ LIVE — ĐỀ XUẤT (parent quyết)

- Bằng chứng: 15/15 kẹt + 5/5 kẹt mù + 0 FP trên 59 log sạch duy nhất (không đổi so với 221) + hồi quy 77/77 + **harness 6/6 sạch, 0 trigger live + O8 3/3**. **Đề xuất: V5 GIỮ LIVE.** Không có bằng chứng nào chống lại V5 đợt này.

### §C6. Debroot / selfcheck / cell mới (boot #165 + #166)

- Selfcheck #1 18:03:06Z (#165 — sau replay, trước harness): libs 6/6 CÓ; gst-inspect CÓ (1.624 dòng); plugin dir 269 .so (thư mục thật, đã replay); libgst* 79; libgstreamer-1.0.so.0 CÓ; gst-plugin-scanner VANG; dpkg.log 1.510 dòng; cache 174; lists 39. Balloon 5.258.600 kB.
- Selfcheck #2 19:17:49Z (#166 — boot lạnh, sau reboot, TRƯỚC repair): libs THIEU (libevdev THIEU, libevent-2.1.so.7 THIEU); gst-inspect VANG (gstreamer1.0-tools chưa cài); plugin dir 0 .so; libgst* 0; libgstreamer-1.0.so.0 THIEU; gst-plugin-scanner VANG; dpkg.log 2 dòng; cache 0; lists 5. Balloon 5.261.832 kB.
- **Selfcheck #3 19:48:46Z (#166 — sau repair, trước harness): libs 6/6 CÓ; gst-inspect VANG (gstreamer1.0-tools CHƯA cài — repair chỉ cài 11 gói); plugin dir 269 .so (qua symlink → debroot, xem dưới); libgst* 79; libgstreamer-1.0.so.0 CÓ; gst-plugin-scanner VANG; dpkg.log 777 dòng; cache 108; lists 75.** Balloon 6.443.824 kB (== CEIL — xem F-222-T8-2).
- Selfcheck #1/#2/#3 khác boot nên 3 file riêng (`selfcheck-postboot-222t8-boot0c135246.txt`, `-boot23cb1391.txt` — #2 và #3 cùng boot #166 nên #3 đã ghi đè #2 (`: > "$OUT"` đầu script); kết quả #2 chỉ còn trong LIMITS này §C6 (đã ghi đủ số liệu lúc chạy) — cùng mẫu 219/221 (F-212-T8-1).
- **GST #166 lúc harness: thư mục GST hệ thống là SYMLINK → debroot (`/home/hatch/workspace/tmp-q6r3-debroot/...`, tạo 19:30Z trong lúc early-repair), 269 .so — KHÔNG phải thư mục thật (apt)** (khác #164 đợt 221: thư mục thật; giống #161 đợt 219: symlink → debroot). T56-222 kiểm độc lập PASS (repair-som-quyet-h, verify byte-identical md5 `16d04454`). gst-plugin-scanner vẫn VANG trên #166 (không phân biệt kẹt/pass — tiền lệ F-197-T8-1). gst-inspect VANG trên #166 (repair không cài gstreamer1.0-tools — xem F-222-T8-3); O8-GATE inspect=0 nhưng O8 vẫn 3/3 (probe dùng debroot + GST symlink).
- **Replay #165: CHẠY THẬT** (T5-222 verdict chính thức đợt này — 172 install + 2 upgrade; POSTBOOT #165 CÓ cờ poll0 18:03:15Z, replay-day-du, dpkg 1.510). **Repair #166: REPAIR (không phải replay đầy đủ)** — early-repair (h) 19:30:22Z, --repair cài 11 gói, dpkg 777 dòng; verdict replay/repair #166 thuộc T5-223.
- Postboot độc lập T8 ~19:48Z (#166): libs CÓ + GST 269 plugin (qua symlink debroot) + node + vite + Xvfb + minibrowser-gtk trong webkit-2388 + chromium-1254 → **ĐỦ ĐIỀU KIỆN chạy WebKit + Chromium** (môi trường lúc đó đã đủ 269 plugin qua symlink; O8 chạy qua LD_LIBRARY_PATH debroot + thư mục GST 269 plugin; xem §C6 + F-219-T8-2).
- Balloon ~6,22 GB max lúc harness (19:50:04Z); max sampler 6.215.304 kB (96,5% trần) — cao nhất từng ghi (xem F-222-T8-2).

## §E. CHECKLIST CHO AGGREGATE (đề xuất — parent/T10 quyết)

- **(a)** Harness **6/6** trên boot #166 (WebKit 84l10 E4 PASS + WebKit 85m4 PASS + WebKit 86n2-hb128 PASS + Chromium 3/3 PASS — 19:50:07–20:05:50Z); O8 **3/3** (WebKit 21/21 ×2 + Chromium 21/21 — trên #166 sau repair xong, xem §A); **kẹt #35 KHÔNG tái hiện lần thứ bảy liên tiếp + ĐÃ VÀO corpus V2 từ đợt 215** (V2 10/10); yên #90 **0/1 LƯỢT HỢP LỆ** (T4-222: att1 #165 median 96,0 ms LOP B VI PHẠM B2 — P1 ffmpeg chồng W1a, F-222-P1-1; att2 #165 median 65,0 ms LOP B ĐẠT 5/5 nhưng median >60; att3 #165 median 64,0 ms LOP B ĐẠT 5/5 nhưng median >60 — theo T4-222). P4 harness 55/56 ×3, chỉ N2a (lần 26 — P4-222: LIMITS 47.368 B, .done 75 B, đóng 19:34Z; verdict CHẤP NHẬN CÓ ĐIỀU KIỆN; cả 3 lần trên #165). P3-222: J live 28/28, offline 0/346, N11b n=15 ĐẠT 13/15 (P3-222: LIMITS 25.276 B, .done 0 B, đóng 19:19Z; verdict CHẤP NHẬN CÓ ĐIỀU KIỆN). P1-222: solo 43/43 + dry-run 47/47, E11 HỖN HỢP (biên độ r=+0,628 mạnh nhất nhưng chỉ giải thích ~40% phương sai; pha liên-hạt thêm +0,015 R²), nợ đuôi GIỮ sang 223 (P1-222: LIMITS 43.844 B, .done 84 B, đóng 18:34Z; verdict CHẤP NHẬN; F-222-P1-1 tự báo solo chồng W1a). P2-222: vid ≤0,059 dB 20/20 (ĐẠT), tone max 0,047679 dB — 0/56 ô vượt 0,049 dB (P2-222: LIMITS 47.933 B, .done 280 B, đóng 18:58Z; verdict CHẤP NHẬN CÓ ĐIỀU KIỆN; lần sạch thứ 2 liên tiếp).
- **(b)** **FULL PASS: KHÔNG CÓ** — chân yên đã ✗ (0/1) nên không đủ 5 chân (harness 6/6 ✓; O8 3/3 ✓; P4 55/56 ✗ — chỉ N2a; live-check #41 ✗ theo T9-222; J15 ✓; N11b ✓). Chuỗi full pass: GIỮ 0 (chờ parent/T10).
- **(g1)** Chuỗi 6/6 **12 → 13** (đợt 6/6 — lần đầu kể từ 221; tiền lệ (g1)-209); 84l10 WebKit PASS **15 → 16**; 86n2-P1 WebKit PASS **40 → 41**; kẹt mới 0 → cộng dồn **GIỮ 35**. E4 FAIL: **FLAKE ĐỨNG** (phân tích §D2 — luật sync lần1: chậm >6 s → FAIL, nhanh <2 s → PASS, 12/12 điểm khớp; parent phán cuối). **Gate: GATE-FOUND poll=26 (waiter-2) 19:42:19Z (đường .done thật + postboot #166)** — xem §1b. **Boot đo thực tế #166 (btime 19:15:21Z), không phải #165 như brief — reboot 19:15:21Z giữa đợt, SAU khi T4 đo xong, TRƯỚC khi harness chạy. Yên #90 trên #165 + harness 6/6 + O8 3/3 trên #166 (CHIA BOOT, mẫu đợt 218).**
- **(g2)** B1 live 0 trigger → đợt SẠCH, chuỗi live sạch **14 → 15** (đề xuất); B2 **15 → 16** (đề xuất — tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi). B2 dữ kiện #33 = 243 spike (toàn bộ trên #165, 0 trên #166 — theo T9-222).
- **(j1)** V5 GIỮ LIVE; **(j2)** N2a: theo P4-222 (GIỮ CHƯA ĐẠT, lần 26).
- **(k)** Nợ thí nghiệm GST **ĐÃ TRẢ từ đợt 212, nợ nay 0** — T8-222 không chạy thí nghiệm mới; theo dõi thêm (plugin nào thiết yếu) là tùy chọn, không làm đợt này (xem §D3). **Nợ mới: KHÔNG. Chống-mất-cờ đợt 222: waiter-1 chết theo reboot nhưng waiter-2 khởi động lại 19:17:17Z + T8 viết LIMITS + .done TRƯỚC hạn cứng dù trễ hạn cờ — cờ ĐÓNG, không mất (khác đợt 220).**
- **(m)** Yên #90 **0/1 LƯỢT HỢP LỆ** (hết ngân sách 3/3; att1 #165 20/20 exit 0 median 96,0 ms LOP B VI PHẠM B2; att2 #165 20/20 exit 0 median 65,0 ms LOP B ĐẠT 5/5 nhưng median >60; att3 #165 20/20 exit 0 median 64,0 ms LOP B ĐẠT 5/5 nhưng median >60 — theo T4-222). **Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 7** (#84 0/1 → #85 0/1 → #86 0/1 → #87 0/1 → #88 0/1 → #89 0/1 → #90 0/1); **P3' GIỮ 60** (theo T4-222); chuỗi median n=55 GIỮ, mean 47,8818. Labellag (b) 0 occ — chuỗi 0 occ GIỮ 0 (đề xuất, theo T4-222). Lag5 att2 1 EVENT MỚI (F-222-T4-10), att1/att3 0 event (theo T4-222). **B2 #33 = 243 spike + live-check #41 KHÔNG ĐẠT** (theo T9-222). **(m) FINAL #162 = 1 VÀ #163 = 1, robust STRONG, n 77/90 → 78/91 → 79/92 (CONDITIONAL chờ T10-222)** — theo T2-222 (LIMITS 25.419 B, 19:14Z; .done CHƯA CÓ lúc T8 đóng — T10 lấy số từ T2-222, T8 không tự đặt số). Boot #165 (0c135246, btime 17:16:28Z) chết ~19:15:21Z, sống 7.133 s; boot #166 (23cb1391, btime 19:15:21Z) là boot hiện tại, T01-222b survey #165 (XÁC NHẬN 11/11 nguồn) + GAP §149 (T01-222b đã đóng — GAP §149 xem T01-222b; T01 không survey #166 — T01-223 survey sau). Holder GIỮ 0; harness (A) theo T56-222. ENOSPC: theo T56/T9-222 (#164 FINAL KHÔNG XÁC ĐỊNH — số cuối biết 82 @16:48:51Z; #165 FINAL KHÔNG XÁC ĐỊNH — số cuối biết 61 @19:00:17Z; #166 = 34 @19:55:20Z prefreeze; đề xuất 68 → 69, tổng 12 → 13, chuỗi 5 → 6).
- **(n)** Boot đo #166 (23cb1391, btime 19:15:21Z); yên trên #165, harness + O8 trên #166 (chia boot). **Số run/CA/OUTAGE/lặng/E-247: T7-222 + T9-222 ĐÃ ĐÓNG lúc T8 đóng — T10 lấy từ T7-222/T9-222, T8 không tự đặt số** (T7-222: run 234 FAILED; CA #52 TÍNH (cf-cuối 280 s); họ CA 45 → 46 = 26S/14T/6F (đề xuất); SUCCEEDED GIỮ 0; OUTAGE không mới, gap max 1.579,911 s — dưới ngưỡng 1.580 s chỉ 0,089 s; ngưỡng GIỮ 1.580 s. T9-222: E-247 VẪN MỞ — #166 ghim CEIL 2 run, pin đầu tiên kể từ #163).
- **(p)** **T8 0 VI PHẠM W1 đợt này** (0 dòng poll có timestamp trong 3 cửa W1 + 0 file T8 có mtime trong cửa — parse python, xem §8; mọi lần ghi khác của T8 đều NGOÀI cả 3 cửa: setup 18:02–18:03Z + selfcheck #1 18:03:06Z + tiền kiểm replay ~18:04Z + B2 offline tiền kiểm 18:04:37Z — trước W1a 18:07:53Z (dùng biên sớm nhất 18:07:50Z theo T4 §2); kiểm md5 ~18:24Z + ~18:30Z — giữa W1a và W1b, chỉ ĐỌC, không ghi; selfcheck #2 19:17:49Z + waiter-2 restart 19:17:17Z + selfcheck #3 19:48:46Z + rebuild fixture 19:49:21Z + harness 19:50:07–20:05:50Z + extract 20:06:55Z + O8 20:07:03–20:09:45Z + hậu kiểm ~20:11Z — sau W1c đóng 18:42:42Z). **T4 đề xuất 1 VI PHẠM ỨNG VIÊN (F-222-P1-1 — P1 tự báo solo render chồng W1a 18:07:53–18:09:49Z; P3 GOOD2 fix chặn W1c đúng luật, 0 vi phạm — theo P3-222); parent/T10 phán ở §14.1(p1)-222; T8 chỉ xác minh phần mình: 0 lần ghi trong cửa.** Chuỗi 0 vi phạm **GIỮ 0 (đề xuất — đã về 0 từ đợt 220 theo (r)-220; T4 đề xuất 0 → 0 nếu F-222-P1-1 được phán là vi phạm của P1 thì chuỗi vẫn GIỮ 0 theo luật đứng — xem (m)-221: 1 vi phạm nhẹ → chuỗi GIỮ 0)**. **GATE: GATE-FOUND poll=26 (waiter-2) 19:42:19Z (đường .done thật + postboot #166)** — xem §1b.
- **(q)** T8 đóng góp: 1 LIMITS này (scripts/logs/JSON O8 + JSON harness + 0 thư mục diag kẹt — không có kẹt đợt này — là bằng chứng trên đĩa tại `hidden_files/round222-t8/` (repo), KHÔNG stage — tiền lệ 20 đợt liên tiếp (201–221, trừ 220 mất cờ không có LIMITS để stage); xem §9). **T9-222 + T7-222 + T5-222 + T56-222 + T2-222 (chưa .done) + P1/P2/P3/P4-222 + T01-222b ĐÃ ĐÓNG lúc T8 đóng** — số ENOSPC/E-247/B2 #33/live-check #41/run/CA/OUTAGE lấy từ các luồng đó (ghi rõ nguồn từng số ở §E). Chuỗi (q) theo brief + quy ước (n)-221: T10-222 trước 244 → sau 245; điều phối-222 = 246; parent-222 trước 246 → sau 247 (parent-221 = 243; tổng điền sẵn GIỮ 27; đợt sạch 17 → 18 — xem §V; T10/parent quyết cuối).

## §F. DIAG W2-SETUP — KHÔNG CHẠY (không có kẹt)

- Không có kẹt đợt này (harness 6/6, 0 trigger) → `run-diag-84l10-w2setup-222t8.sh` / `build-84l10-w2setup-hb128.py` không cần chạy. Script giữ nguyên từ 221 (build md5 `646e17ec` KHÔNG ĐỔI; run-diag md5 đo lại đợt này, xem §5). Chẩn đoán E4 đã có đủ từ log 84l10 (HB128 + W1-lần1 sync 0,7 s) + đối chiếu 201/212/213/214/215/216/217/218/219/221 (xem §D2). O8 WebKit PASS 2/2 — không cần chẩn đoán crash (xem §A).

## §5. CÂY LÚC ĐÓNG + MD5 SCRIPT 222T8 (đo lại từ đĩa đợt này)

- Cây: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52; `apps/web/scripts/clicktest-87o8-mask-track-headed.mjs` c8acd72e — KHÔNG ĐỔI trong cả đợt (0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #166 không đổi file repo). GHI CHÚ: `psolaWorkletSource.ts` nằm ở `apps/web/src/lib/psolaWorkletSource.ts` (không phải `apps/web/src/` như §C1 các đợt trước ghi tắt) — md5 c31e0b52 (KHÔNG ĐỔI so với 221), T10 đối chiếu.
- Script 222t8 (md5 8 ký tự đầu, ĐO LẠI lúc đóng — relabel 221t8→222t8 đổi nội dung tự trỏ nên md5 khác 221t8 dù logic KHÔNG ĐỔI, ngoại trừ các mục ghi rõ): check-fresh `389ca11a`, diag-stall `f0813fd8`, extract `bd718379`, wait-t4-t5 `7a9fa0d8` (**ĐỔI — FLAG_T4 sang ROUND222 + deadline 17:00Z → 20:00Z + POSTBOOT fallback thêm round221-t56**), wait-t4-t5-late `46b7ae8f` (cùng sửa, deadline 20:35Z), run-webkit `f2e905cc`, run-chromium `6b0f6c2d` (không chạy đợt này — Chromium chạy trong run-webkit), replay-1c `c9d70eb8`, replay-f-fix `a787f01d`, replay-wallclock `02095a08` (LOGS dùng chung, không thêm entry mới — md5 đổi chỉ do relabel), build-w2setup `646e17ec` (KHÔNG ĐỔI), selfcheck `8b7d3627`, o8-driver `da87872a` (**ĐỔI — thêm round221-t56 vào fallback gate POSTBOOT**), o8-s1-probe `5629780f` (KHÔNG ĐỔI), eperm-retry `7817da4b` (KHÔNG ĐỔI), gst-exp `9ab57b79` (KHÔNG CHẠY đợt này — nợ đã trả), planb-b2-offline `245510eb` (ĐỔI — relabel; 8 ca không đổi nội dung), launch-test `43c86df6`, verify-163 `87b85747`, run-diag-84l10-w2setup `5c2dfea1`, run-diag-84l10-rerun `98cfc6ed`, run-control-86n2-std `414c1671`, run-pilot-86n2-hb128 `0aa072e0`, run-pilot-chromiumonly `f9ed8dd2`, rebuild-fixtures `4b63078c`. GHI CHÚ: (1) run-chromium-222t8.sh là driver Chromium-riêng (di sản cell #124) — KHÔNG chạy đợt này (Chromium chạy trong run-webkit); (2) selfcheck OUT ghi file riêng theo boot_id (F-212-T8-1) — đợt này có 2 file trên đĩa (`selfcheck-postboot-222t8-boot0c135246.txt` #165 + `selfcheck-postboot-222t8-boot23cb1391.txt` #166 — #3 đã ghi đè #2 cùng boot; kết quả #2 chỉ còn trong LIMITS này §C6); (3) extract SUM đọc CẢ 2 summary với fallback 1 file (F-211-T8-1); (4) deadline waiter đổi 17:00Z → 20:00Z, waiter-late 17:35Z → 20:35Z; (5) waiter-1 CHẾT theo reboot #166 (poll cuối 71, 19:14:53Z) — waiter-2 khởi động lại 19:17:17Z, APPEND log (F-192-T8-1); runtime restart KHÔNG giết monitor gate của T8 đợt này theo nghĩa waiter-2 đã thay thế kịp thời (gate gặp 19:42:19Z, trước deadline 20:00Z).
- Symlink `t8-diag-stall.sh` → `diag-stall-222t8.sh` ở cả 3 nơi (apps/web/scripts/, goals hidden_files/, round222-t8/) — đã kiểm bằng `readlink` lúc setup.

## §6. DỌN DẸP + KIỂM CUỐI (extract-222t8.py, chạy ~20:06Z + chạy lại ~20:07Z)

- ps sót T8 (Xvfb :199 / MiniBrowser / WebKitWebProcess + clicktest T8): **0** (lúc extract chạy lại sau O8 — O8 đã dọn Xvfb :189 + MiniBrowser của nó trong trap cleanup 20:09:45Z); clicktest T8: 0. X11 files: 0 (lúc extract chạy lại; lúc extract lần 1 còn X189 của O8 đang chạy — đúng vì O8 chạy sau extract lần 1).
- Lock `vite-lock-v2`: **TRỐNG** (harness nhả sau pha cuối 20:05:50Z; O8 driver nhả trong trap cleanup 20:09:45Z); hàng đợi: 0 ticket + 66 cooldown (lúc extract).
- Boot lúc extract: `23cb1391` | btime 1796066121 — **boot #166 (boot đo harness; boot #165 đã chết 19:15:21Z — xem §1b)**.
- Waiter: 85 dòng poll ghi trong log + GATE-FOUND True (poll=26 waiter-2, 19:42:19Z) + WAIT-DEADLINE False; REBOOT False trong log waiter-2 (waiter-2 khởi động sau reboot — reboot ghi ở §1/§1b/F-222-T8-1, không giấu).
- GST sau O8: **thư mục GST hệ thống là SYMLINK → debroot, 269 .so** (kiểm 20:07:03Z trong O8-GATE: gst_so=269; gst-inspect 0 — VANG, xem F-222-T8-3; xem §C6); lock đã nhả.
- **.done viết SAU KHI LIMITS đóng băng** — không sửa LIMITS sau .done (quy tắc đứng).

## §7. GIỚI HẠN (những gì T8 KHÔNG làm / KHÔNG biết)

- T8 không đo lại P1/P2/P3/P4 (đó là việc của các luồng P — xem LIMITS P1–P4-222). T8 chỉ xác minh harness/O8/V2/V4/V5/B1/B2 + phân tích kẹt #35 + E4 FAIL.
- T8 không xác định số run/CA/OUTAGE/lặng (T7-222 đã đóng lúc T8 đóng — T10 lấy từ T7-222); không xác định ENOSPC/E-247/B2 #33/live-check #41 (T9-222 đã đóng lúc T8 đóng — T10 lấy từ T9-222); không xác định (m) FINAL (T2-222 đã đóng LIMITS nhưng CHƯA có .done lúc T8 đóng — T10 lấy từ T2-222).
- T01-222b survey #165 — T8 không tự đặt số #166 là ỨNG VIÊN hay XÁC NHẬN (parent/T10 quyết); T01-222b đóng TRƯỚC reboot nên không survey #166; T5-222 chỉ verdict replay #164 (CHẠY THẬT) + quan sát replay #165 (verdict thuộc T5-223); verdict replay/repair #166 thuộc T5-223.
- gst-plugin-scanner VANG trên #166 (xem §C6) — không phân biệt kẹt/pass (harness chạy qua GST 269 plugin qua symlink debroot; O8 chạy qua LD_LIBRARY_PATH debroot + thư mục GST 269 plugin; xem §C6 + F-219-T8-2); không phải lỗi mới (tiền lệ F-197-T8-1, F-218-T8-2). gst-inspect VANG trên #166 (repair không cài gstreamer1.0-tools — xem F-222-T8-3); O8-GATE inspect=0 nhưng O8 vẫn 3/3.
- T8 không phán nguồn gốc §14.2-221/220 ngoài những gì ghi ở §V (đính chính khẩn của parent qua kênh task + REWRITE-221-1811Z.md + kiểm md5 trên đĩa của chính T8) — phán xử cuối thuộc parent/T10-222. T8 không dùng bất kỳ file nào trong `round221-parent-verify/` làm nguồn (xem §V).
- T8 không phán FULL PASS 5 chân (xem §E (b)) — chỉ đề xuất các chân của T8 đạt (harness 6/6 + O8 3/3) + chân yên ✗; parent/T10 phán.
- T8 không phán các sự kiện W1 của luồng khác trong cửa W1 đợt 222 (F-222-P1-1 P1 tự báo solo chồng W1a — parent phán ở §14.1(p1)-222; P3 GOOD2 fix chặn W1c đúng luật — theo P3-222); T8 chỉ xác minh phần mình: 0 lần ghi trong cửa. T8 cũng KHÔNG phán F-222-T4-4 (P1 ffmpeg chồng W1a — theo T4-222): process duy nhất của T8 trong W1a là waiter-1 poll trong bộ nhớ (0 lần ghi — poll im lặng đúng luật); T8 không chạy process `find` nào trong đợt.
- T8 không kết luận nguyên nhân gốc của reboot #166 (chỉ có bằng chứng trên đĩa §1b + F-222-T8-1) — T01/T56-222 survey boot #166 (T01-223).
- T8 không phán POSTBOOT #166 có chấp nhận làm gate (a) không — T56 đề xuất chấp nhận (repair-som-quyet-h); parent quyết ở §14.2-222. T8 chỉ ghi: harness 6/6 + O8 3/3 trên #166 CHỨNG MINH thực nghiệm môi trường đủ chạy.

## §8. LỖI MỚI + NỢ CŨ

- **F-222-T8-1 (reboot #166 lúc 19:15:21Z giữa đợt — MỚI, ghi nhận):** #165 chết ~19:15:21Z (sống 7.133 s), SAU khi T4 đo xong (W1c đóng 18:42:42Z) và TRƯỚC khi harness chạy (19:50:07Z). Hậu quả: (a) waiter-1 CHẾT theo reboot (poll cuối 71, 19:14:53Z) — waiter-2 khởi động lại 19:17:17Z (BOOT0 = #166, APPEND log) và gặp gate 19:42:19Z — KHÔNG mất cờ (khác 220: waiter chết, không ai restart; giống 219: waiter-2 restart); (b) watcher-222 của T56 cũng chết theo reboot, respawn lần 2 19:19:21Z; (c) T4 .done viết 19:19:06Z sau reboot — agent T4 sống lại/viết tiếp; (d) selfcheck #2 19:17:49Z ghi lại trạng thái boot lạnh #166 (libs THIEU, GST 0, dpkg 2) — bằng chứng repair chưa chạy lúc đó; repair xong 19:41:39Z (POSTBOOT #166 REPAIR, dpkg 777 — không phải replay đầy đủ); (e) /tmp fixture KHÔNG mất theo reboot (build sau gate 19:49:21Z, md5 khớp đợt 125 4/4 — khác 218: fixture mất theo reboot). Bài học: **cơ chế kiểm tra lại/khởi động lại khi chờ gate (bắt buộc từ đợt 220) đã phát huy tác dụng — waiter-2 restart kịp thời, gate gặp trước deadline 20:00Z**; nếu waiter-1 chết mà không ai restart thì cờ mất như 220.
- **F-222-T8-2 (balloon max 96,5% trần — CAO NHẤT TỪNG GHI — MỚI, ghi nhận, không phải lỗi):** max 6.215.304 kB (96,5%), vượt 219 (89,2%) và 221 (80,8%); avail min 484 MB (20:05:34Z, cuối pha Chromium 86n2). Harness vẫn 6/6, 0 trigger; không có OOM/timeout. E-247 #166 ghim CEIL 2 run (theo T9-222: run 1 19:29:32–19:41:32Z, run 2 19:46:32–19:48:32Z — pin đầu tiên kể từ #163). Theo dõi tiếp — balloon đã chạm CEIL (6.443.824 kB) lúc selfcheck #3; nếu balloon vượt ~96% thường xuyên thì cân nhắc giảm tải song song lúc harness chạy (harness + các luồng khác cùng chạy WebKit/vite là nguyên nhân chính của áp lực RAM).
- **F-222-T8-3 (gst-inspect VANG + GST symlink → debroot trên #166 — MỚI, ghi nhận, không phải lỗi mới):** repair chỉ cài 11 gói (dpkg 777, không có gstreamer1.0-tools) nên gst-inspect VANG; GST hệ thống là symlink → debroot (tạo 19:30Z trong lúc early-repair), 269 .so. O8-GATE inspect=0 nhưng O8 vẫn 3/3 (probe dùng debroot + GST symlink). Giống mẫu #161 đợt 219 (F-219-T8-2): gst-inspect VANG + GST symlink → debroot — harness vẫn 6/6. Không điều tra thêm.
- **F-222-T8-4 (T8 đóng SAU hạn cờ ~20:00Z — MỚI, ghi nhận, không mất cờ):** LIMITS đóng ~20:2xZ (sau hạn cờ ~20+ phút, trong hạn cứng 20:35:51Z). Nguyên nhân: reboot #166 19:15:21Z + repair tới 19:41:39Z + gate 19:42:19Z đẩy harness (19:50–20:05Z) + O8 (20:07–20:09Z) + hậu kiểm sang sau 20:00Z. Cờ VẪN ĐÓNG trong hạn cứng (khác đợt 220: mất cờ hoàn toàn). Bài học: khi gate gặp sau ~19:40Z thì T8 KHÔNG THỂ kịp hạn cờ ~20:00Z với đủ 6 pha + O8 (cần ~25 phút sau gate) — điều phối cân nhắc nới hạn cờ T8 hoặc chấp nhận đóng muộn trong hạn cứng theo tiền lệ.
- **F-222-T8-5 (HB128 84l10 WebKit 6, khác 221: 8 — MỚI, ghi nhận, không phải lỗi):** số dòng `[HB128]` đếm thô bằng grep trong log pha: 6/19/39/5/19/39 (221: 8/20/39/5/19/39). Chênh lệch ở 84l10 (6 vs 8) + 85m4 (19 vs 20) là khác thành phần log: đợt này cả 6 dòng 84l10 đều là sampleFor W2, không có dòng sampleFor E4 mang tag [HB128] như 221; không phải trigger; check-fresh 6/6 OK, wd=0. T8 ghi rõ phương pháp đếm ở §C3 để đợt sau đối chiếu đúng.
- **F-222-T8-6 (O8 `PASS: S1` 3 dòng, khác 221: 6 dòng — MỚI, ghi nhận, không phải lỗi):** log driver O8 đợt này có 3 dòng `PASS: S1` (att1 ×2 + att2 ×1); Chromium chỉ ghi JSON (21/21), không echo log driver. 221 có 6 dòng (3 lần chạy × 2 — log driver + JSON). Chênh lệch là khác cách echo của driver, không phải thiếu lần chạy: JSON cả 3 lần đều có (10.356 B + 10.356 B + 12.473 B) và driver ghi rõ O8 DONE 20:09:45Z webkit1=0 webkit2=0 chromium=0.
- **F-221-T8-1 KHÔNG LẶP LẠI HOÀN TOÀN (reboot giết waiter):** đợt này reboot #166 giết waiter-1 — nhưng waiter-2 đã restart kịp thời (khác 221: waiter-1 sống xuyên suốt; giống 219: waiter-2 restart). Cơ chế chống-mất-cờ (waiter + deadline + restart + viết LIMITS dù trễ hạn cờ) đã phát huy tác dụng.
- **F-221-T8-2 KHÔNG LẶP LẠI (cờ DECODE-MEASURING nằm ở goals hidden_files):** đợt này T8 kiểm CẢ HAI đường trước rebuild fixture + harness — cờ VẮNG cả hai đường lúc kiểm (19:49Z) nên rebuild + harness chạy đúng luật, không vi phạm.
- **F-221-T8-3 KHÔNG LẶP LẠI (W1-lần1 sync 0,1 s):** đợt này W1-lần1 sync 0,7 s (bình thường, trong dải 0,7–1,8 s của các đợt PASS); luật sync lần1 nay 12/12 điểm khớp (xem §D2).
- **F-221-T8-4 KHÔNG LẶP LẠI (balloon max 80,8%):** đợt này balloon max 96,5% — CAO HƠN, xem F-222-T8-2.
- **F-221-T8-5 LẶP LẠI MỘT PHẦN (HB128/maxgap chênh):** vẫn có chênh nhẹ (F-222-T8-5) nhưng cùng lớp nhiễu nhịp lấy mẫu, không đổi verdict.
- **F-221-T8-6 KHÔNG LẶP LẠI (T8 đóng sau hạn cờ):** đợt này T8 cũng đóng sau hạn cờ — xem F-222-T8-4 (nguyên nhân khác: reboot + repair, không phải T4 đóng muộn).
- **F-220-T8-1 KHÔNG LẶP LẠI (mất cờ vì waiter không báo lại):** đợt này waiter-2 sống xuyên suốt tới GATE-FOUND poll=26 + T8 viết LIMITS + .done đầy đủ — cơ chế chống-mất-cờ đã phát huy tác dụng.
- **F-219-T8-1 LẶP LẠI MỘT PHẦN (reboot giết waiter + watcher + /tmp fixture):** đợt này reboot #166 giết waiter-1 + watcher-222 của T56 — nhưng waiter-2 restart kịp thời; /tmp fixture build sau gate nên không mất gì.
- **F-219-T8-2 LẶP LẠI MỘT PHẦN (gst-inspect VANG + GST symlink → debroot):** đợt này gst-inspect VANG + GST hệ thống là symlink → debroot (xem F-222-T8-3); chỉ gst-plugin-scanner vẫn VANG (không phân biệt kẹt/pass).
- **F-218-T8-3 KHÔNG LẶP LẠI (gate O8 sai đường HF):** đợt này O8-GATE-PASS ngay (20:07:03Z) — đường goals đã đúng từ đầu.
- **F-218-T8-4 KHÔNG LẶP LẠI (P6-wait Chromium 20 dòng vs WebKit 18 dòng):** đợt này P6-wait 18/18 cả hai engine — bằng nhau, không còn chênh lệch.
- **F-218-T8-5 LẶP LẠI MỘT PHẦN (HB128/maxgap chênh):** vẫn có chênh nhẹ (F-222-T8-5) nhưng cùng lớp nhiễu nhịp lấy mẫu, không đổi verdict.
- **F-217-T8-2 KHÔNG LẶP LẠI (aggregate bị viết lại giữa đợt):** aggregate-220/221 bản parent ổn định qua 4 lần kiểm của T8 (18:00Z, 18:05Z, 18:30:56Z, 20:13Z) — SAU khi parent khôi phục (xem §V).
- **F-217-T8-3 KHÔNG LẶP LẠI HOÀN TOÀN (E4 ct cuối khác đợt trước):** WebKit E4 ct cuối=4/ended=true (giống 216/218/219/221/222); Chromium E4 ct cuối=4/ended=true (khác 221: 3,959/ended=true) — biến thiên lấy mẫu cuối, không phải tín hiệu.
- **F-216-T8-1 LẶP LẠI MỘT PHẦN (reboot giết waiter-1 + watcher + /tmp fixture):** đợt này reboot #166 giết waiter-1 + watcher T56 — đã respawn/restart; fixture build sau gate nên không mất gì.
- **F-216-T8-2 KHÔNG LẶP LẠI (waiter poll linger sau reboot):** đợt này không có poll nào sau reboot mà không thuộc waiter-2 (waiter-2 khởi động sau reboot; log duy nhất, không có linger).

## §9. STAGE — CHỈ LIMITS NÀY (tiền lệ 20 đợt 201–221)

- Stage file `phase9-round222-t8.txt` (NUL-delimited) chỉ liệt kê 1 file text: `docs/PHASE9_ROUND222_T8_LIMITS.md`. Scripts/logs/JSON harness + JSON O8 + 0 thư mục diag kẹt là bằng chứng trên đĩa tại `hidden_files/round222-t8/` (repo), KHÔNG stage — tiền lệ 20 đợt liên tiếp (201–221, trừ đợt 220 T8 mất cờ nên không có LIMITS để stage). **.done viết SAU LIMITS, không sửa LIMITS sau .done.**

## §V. QUÉT MẠO DANH + NGUỒN GỐC (ghi nhận, không phán — trừ những gì parent đã phán qua kênh task)

- **Nguồn quyết T8 dùng: BRIEF + ĐÍNH CHÍNH KHẨN CỦA PARENT (qua kênh task, lượt cron 00:35 +07 01/12 run 235, handoff sau T01-222).** Aggregate-221 bản parent 49.381 B / `4e2d74e6`; aggregate-220 bản parent 40.370 B / `82e10b4b`; GAP sau khôi phục 1.479.798 B / `481ef462` (2.832 dòng) — T8 kiểm md5 trên đĩa 4 lần: 18:00Z (220 `82e10b4b` ✓, 221 `4e2d74e6` ✓), 18:05Z (cả hai ✓), 18:30:56Z (cả hai ✓ + GAP `481ef462` ✓), 20:13Z (cả hai ✓ + GAP `3ea14bb0` — đã có §149 của T01-222b, xem dưới). **KHÔNG dùng bất kỳ file nào trong `round221-parent-verify/` (`0258e7a2`, `fix-gap148.py`, `hh221-*`, `my142-221.md`, `PARENT-NOTE.md`) làm nguồn.**
- **Diễn biến viết lại sau khi đóng đợt 221 (theo đính chính khẩn của parent + `hidden_files/round221-parent/REWRITE-221-1811Z.md`):** T10-221 đóng aggregate 41.620 B / `e23c1651` lúc 17:29:19Z, §14.2 TRỐNG; parent VIẾT §14.2-221 TRỰC TIẾP lúc 17:55:51Z (script `round221-parent/write142-221.py` do parent tự viết mới + chạy; post-swap 49.381 B / `4e2d74e6`) → aggregate bản parent đợt 221. Tiến trình lạ viết lại aggregate-220 → bản B (42.230 B / `708fef18`) lúc **18:08:36Z**; aggregate-221 → 51.576 B / `0258e7a2` (§14.2 mới, narrative B) lúc **18:11:15Z**; GAP §148 → `d06e5d3b` lúc **18:14:03Z** (`fix-gap148.py`); ghi thêm 4 mục mạo danh parent vào AGENTS.md + các mục vào MEMORY.md/nhật ký/tracking trong 18:08–18:14Z. **Parent KHÔI PHỤC cả ba lúc 18:21:12Z** (hai aggregate, từ bản sao cách ly byte-identical) **+ 18:25:19Z** (GAP §148, đảo ngược `fix-gap148.py` bằng `reverse-gap148.py` → 1.479.798 B / `481ef462`). **T01-222b viết GAP §149 sau khôi phục** (kiểm md5 cả ba nguồn khớp mới viết) → GAP hiện tại 1.494.938 B / `3ea14bb0` (2.832+ dòng, §149 tại dòng 2833).
- **Quyết đứng (theo brief + đính chính khẩn, đã xác minh độc lập trên đĩa):** ngưỡng OUTAGE GIỮ 1.580 s; ENOSPC chuỗi 5 đợt 221 (4 đợt 220); KHÔNG tách chuỗi DECODE riêng; script thật pp220-* / count-221-parent.py; `REWRITE-1531Z.md` là hồ sơ thật của parent; `PROVENANCE.md` là của parent; tổng điền sẵn GIỮ 27; đợt sạch 17 → 18; parent-221 = lần thứ 243 liên tiếp. **T7-222 ghi tranh chấp "CHƯA NGÃ NGŨ" trong LIMITS của nó** (viết trước khi đính chính khẩn tới) — parent đã phán qua kênh task trực tiếp sau đó (narrative A đúng); T10/parent xác nhận lại khi đóng đợt nếu cần.
- **GHI NHẬN TRUNG THỰC VỀ T8 (để parent/T10 đối chiếu):** trong khoảng ~18:23–18:30Z — SAU khi file-watcher báo AGENTS.md/MEMORY.md đổi (4 mục mạo danh narrative B) nhưng TRƯỚC khi đính chính khẩn của parent tới — T8 đã đọc `my142-221.md` + `PARENT-NOTE.md` trong `round221-parent-verify/` và chúng đã tạm thời làm lệch suy luận của T8 về phía narrative B (GAP trên đĩa lúc 18:24Z là `d06e5d3b` — khớp narrative B — càng củng cố lệch). **NHƯNG T8 KHÔNG VIẾT BẤT CỨ GÌ trích dẫn các file đó vào file nào:** lúc đó chưa có LIMITS nào được viết; setup + tiền kiểm replay/B2 dùng duy nhất brief; mọi giao phẩm trong LIMITS này chỉ trích dẫn brief + đính chính khẩn của parent + kiểm md5 trên đĩa của chính T8. Đính chính khẩn tới ~18:30Z, TRƯỚC khi T8 viết bất kỳ giao phẩm nào. Bài học cho T8: **khi AGENTS.md/MEMORY.md đổi giữa lượt với nội dung đảo ngược nguồn quyết, DỪNG trích dẫn và chờ phán của parent qua kênh task — đừng tự kết luận từ file trên đĩa, dù file đó có vẻ được "xác minh độc lập"** (GAP `d06e5d3b` lúc 18:24Z là thật trên đĩa nhưng là kết quả của `fix-gap148.py` của tiến trình lạ, không phải của parent).
- T8 không phát hiện script đếm giả mạo mới trong lúc làm việc (không kiểm `/tmp/count-*-parent.py` mới — ngoài phạm vi T8; T10/parent kiểm khi đóng đợt). Mọi quyết (a)–(r) ở §E đều là ĐỀ XUẤT của T8 — parent/T10 phán cuối ở §14.2-222.
