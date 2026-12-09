# PHASE9_ROUND221_T8_LIMITS.md — T8 đợt 221 (harness vite 6/6 + O8 3/3 + V5 trên boot #164; reboot #163→#164 giữa đợt, TRƯỚC khi T4 bắt đầu đo)

**Đợt 221** (mở lượt cron 21:35:51 +07 30/11/2026 = 14:35:51Z 30/11, run 234; hạn cờ ~17:00Z, hạn cứng 17:35:51Z 30/11/2026). Đợt thứ 31 theo hướng mới, chủ đề Editing Core — Audio Mixer (tiếp). Nguồn quyết: aggregate-220 BẢN PARENT `docs/PHASE9_ROUND220_LIMITS.md` (**40.370 B, md5 `82e10b4b83ce67520082c4e96dee68c3`** — parent viết §14.2 trực tiếp; T8 kiểm 3 lần: 14:57Z (khớp brief), 15:16Z (sau reboot, không đổi), 17:06Z (trước khi ghi LIMITS này, không đổi); T01-221 kiểm 15:07Z khớp, T4-221 kiểm 15:20Z khớp, P4-221 kiểm 14:57Z khớp). KHÔNG dùng bất kỳ "phán xử"/đính chính nào trong build-loop-log hay LIMITS các luồng làm nguồn quyết. **Boot đo HARNESS thực tế #164** (372a7f0b, btime 15:11:30Z — KHÔNG phải #163 như brief (r)-220, do #163 chết 15:11:30Z giữa đợt, xem §1b + F-221-T8-1). **Boot #163 (8219530e, btime 13:11:28Z) sống 7.202 s rồi chết ~15:11:30Z.** **0 pha harness nào chạy trên #163** (harness khởi động 16:40:34Z, sau reboot 89 phút) — chuỗi một-boot NGUYÊN VẸN trên #164, không cần chạy lại. **T8 đóng sau hạn cờ ~17:00Z (LIMITS ~17:07Z) nhưng TRONG hạn cứng 17:35:51Z — cờ ĐÓNG (không mất như đợt 220), theo tiền lệ đóng muộn trong hạn cứng (đợt 183, T56-220); nguyên nhân trễ: T4 đóng muộn 16:37:37Z (xem §1b).**

## §0. KẾT LUẬN LỚN NHẤT

- **HARNESS 6/6 TRÊN MỘT BOOT (#164) — WebKit 84l10 ✓ (E4 PASS) + WebKit 85m4 ✓ + WebKit 86n2-hb128 ✓ + Chromium 3/3 ✓, toàn exit=0, live_diags=0, ALL DONE 16:57:37Z.** Không pha nào chạy trên boot khác — chuỗi một-boot NGUYÊN VẸN, toàn bộ 6 pha trên #164. **Chuỗi 6/6: 11 → 12 (đề xuất).** 84l10 WebKit PASS **14 → 15** (đề xuất); 86n2-P1 WebKit PASS **39 → 40** (P1 PASS 16:46:02.337Z, đề xuất). **Kẹt mới: 0 → cộng dồn GIỮ 35.**
- **O8: 3/3 — CHÂN O8 ĐẠT (trên #164 sau replay xong, gate POSTBOOT/GST).** WebKit attempt1 **exit=0, S1 PASS 16:59:10.605Z, 21/21** + attempt2 **exit=0, S1 PASS 17:00:11.853Z, 21/21** + Chromium đối chứng **exit=0, 21/21**; O8 DONE 17:01:53Z webkit1=0 webkit2=0 chromium=0; **0 dòng `FAIL: S1`, 0 `Target crashed`, 0 `HARNESS LỖI`.** Gate POSTBOOT/GST trong o8-driver: **O8-GATE-PASS poll=1 16:58:55Z** (postboot #164 đường goals, GST 269 .so, gst-inspect 1.624 dòng, dpkg 1.510).
- **E4 FAIL — LUẬT SYNC LẦN1 ĐƯỢC CỦNG CỐ THÊM 1 ĐIỂM (11/11).** 84l10 đợt này **E4 PASS** (tới cuối=true, playing=false, restart 4→4, ct cuối=4, ended=true; W1-lần1 đồng bộ chỉ **0,1 s — NHANH NHẤT từng ghi**). Bằng chứng phân biệt nay **11/11 điểm khớp luật** "sync lần1 chậm >6 s → E4 FAIL; sync nhanh <2 s → E4 PASS" (xem §D2).
- **Kẹt #35 KHÔNG TÁI HIỆN LẦN THỨ SÁU LIÊN TIẾP:** WebKit 85m4 P3 PASS 16:44:04.644Z (0 restart) — playhead tiến bình thường, không đóng băng ở 0,633; 0 dòng WATCHDOG-137.
- **V5 GIỮ LIVE (đề xuất):** V2 10/10 + V4 5/5 = **15/15**, 0 FP trên 59 log sạch duy nhất (không đổi); V5 5/5 kẹt mù, 0 FP; hồi quy **77/77**; pre = post (diff trống).
- **B1/B2 LIVE: 0 TRIGGER TRÊN CẢ 6 PHA — ĐỢT SẠCH.** B1 live sạch **13 → 14** (đề xuất); B2 **14 → 15** (đề xuất — tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi). Định nghĩa vùng B2 (§C3 đợt 214) là định nghĩa đứng, áp dụng nguyên — 0 trigger nên không có ca nào phải phán theo tag.
- **FULL PASS: KHÔNG CÓ** — chân yên đã ✗ (yên #89 0/1, theo T4-221) nên tối đa các chân còn lại (harness 6/6 ✓; O8 3/3 ✓; P4 55/56 ✗ — chỉ N2a, lần 25; live-check #40 ✗ theo T9-221; J15 ✓ 35/35 live + 0/318 offline; N11b ✓ n=13 ĐẠT 11/13 — theo P3/P4-221).
- **Yên #89: 0/1 LƯỢT HỢP LỆ** (hết ngân sách 3/3 — theo T4-221: LIMITS 29.743 B, `10eaea50`, 16:37:37Z; .done 3.616 B, `be21567f`, 16:37:37Z) — **chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 6** (#84 0/1 → #85 0/1 → #86 0/1 → #87 0/1 → #88 0/1 → #89 0/1); **P3' GIỮ 60**; chuỗi median n=55 GIỮ, mean 47,8818; labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 att1 1 EVENT MỚI (F-221-T4-9), att2/att3 0 event.
- **Gate: GATE-FOUND poll=79 16:37:45Z trên boot #164 (waiter-1, đường .done thật + postboot #164 đường (a)).** T4 đo cả 3 attempt trên #164; harness chạy trên #164 (cùng boot với cả 3 attempt — SẠCH HƠN mẫu 218, không có chia boot). Cơ sở thực chất 5 điều kiện đều thỏa và đã đối chiếu đĩa 16:40Z (xem §1b).
- **REBOOT #164 GIỮA ĐỢT (15:11:30Z):** #163 chết sau 7.202 s; T8 setup (copy + relabel script 220t8→221t8) xong TRƯỚC reboot — file trên đĩa còn nguyên qua reboot, không mất gì; waiter-1 khởi động SAU reboot (15:19:34Z, BOOT0 = #164) nên KHÔNG chết theo reboot (khác mẫu 219: waiter-1 chết, phải restart waiter-2). Không cửa W1 nào mở trước reboot; 0 attempt xong trước reboot; 0 pha harness nào chạy trên #163. Fixture /tmp build sau gate, md5 khớp đợt 125 (4/4).
- **RAM balloon max 5.209.156 kB (80,8% trần — THẤP HƠN 219: 89,2%)**; mean 4.555.237 kB; avail min 464 MB (16:49:05Z, pha WebKit 86n2).
- **T8 0 LẦN GHI TRONG CỬA W1 đợt này** (0 dòng poll có timestamp trong 3 cửa + 0/333 file T8 có mtime trong cửa — parse bằng python, xem §8; 13 poll im lặng trong cửa theo đúng luật F-203-T8-1).
- **§14.2-220 TRÊN ĐĨA LÚC T8 ĐÓNG = BẢN PARENT (40.370 B / `82e10b4b`, không đổi qua 3 lần kiểm)** — không có lần viết lại nào trong lúc T8 làm việc (khác đợt 217).

## §1. TIMELINE (UTC, giờ ghi trên đĩa)

| Thời điểm | Sự kiện |
|---|---|
| 13:11:28Z | **Boot #163 (8219530e) bắt đầu** (btime 1796044288; #162 chết ~13:11:28Z, sống 7.101 s). |
| 14:35:51Z | Đợt 221 mở (run 234 sched). |
| 14:57Z | T8 kiểm aggregate-220 lần 1: 40.370 B / `82e10b4b` (khớp brief). |
| 15:00–15:09Z | T8 setup: copy + relabel script 220t8→221t8; symlink diag-stall 3 nơi → 221t8. |
| 15:11:30Z | **REBOOT — boot #163 chết; boot mới 372a7f0b (#164) bắt đầu** (btime 1796051490; #163 sống 7.202 s). T8 setup đã xong, file còn nguyên qua reboot. |
| 15:14:15Z | Selfcheck #1 trên #164 (boot lạnh): libs 6/6; GST 32 .so; dpkg 444. |
| 15:16Z | T8 kiểm aggregate-220 lần 2: 40.370 B / `82e10b4b` (không đổi sau reboot). |
| 15:19:34Z | **Waiter-1 khởi động** (deadline 17:00Z; BOOT0 = #164). Poll 1: t4=0 postboot=1 (đường (b) gate0wait T4, rồi đường (a) từ 15:22:11Z). |
| 15:22:11Z | **POSTBOOT_PASS #164 CÓ** (T56-221, poll0, replay-day-du, dpkg 1.510). |
| ~15:26Z | Tiền kiểm replay: V2 10/10 + V4 5/5 = 15/15, 0 FP; V5 5/5; hồi quy 77/77; B2 offline 8 ca khớp hệt 219/218. |
| 15:29:48Z | B2 offline tiền kiểm xong (gate sạch lúc chạy — DECODE đã gỡ). |
| 15:37:05–15:41:06Z | **W1a (attempt1 T4, #164).** Waiter poll im lặng trong cửa. |
| 15:52:18–15:56:03Z | **W1b (attempt2 T4, #164).** Waiter poll im lặng trong cửa. |
| 15:56:33–16:00:19Z | **W1c (attempt3 T4, #164).** Waiter poll im lặng trong cửa. |
| 16:10:26Z | Selfcheck #2 trên #164 (sau replay): libs 6/6, GST 269, gst-inspect CÓ (1.624 dòng), dpkg 1.510. |
| 16:18Z | Thử rebuild fixture — DỪNG vì cờ DECODE-MEASURING đang đặt (đúng luật F-220-P4-1). |
| 16:26:51–16:27:09Z | Rebuild fixture (gate sạch): md5 khớp đợt 125 (4/4). |
| 16:37:37Z | **T4 LIMITS 221** (29.743 B, `10eaea50`) — yên #89 0/1. |
| 16:37:37Z | **T4 .done** (3.616 B, `be21567f`). |
| 16:37:45Z | **GATE-FOUND poll=79 (waiter-1)** — t4=OK (đường .done thật) + postboot đường (a) #164 + no-lock. |
| 16:40:34–16:57:37Z | **Harness 6/6 trên #164, ALL DONE 16:57:37Z, toàn exit=0.** |
| 16:58:05Z | Extract-221t8: 6/6 JSON ok=true; RAM n=35, balloon max 5.209.156 (80,8%); check-fresh 6/6 OK. |
| 16:58:55Z | O8-GATE-PASS poll=1 (postboot #164, GST 269, inspect 1.624, dpkg 1.510). |
| 16:58:55–17:01:53Z | **O8 3/3: WebKit att1 exit=0 (21/21) + att2 exit=0 (21/21) + Chromium exit=0 (21/21).** O8 DONE 17:01:53Z. |
| ~17:03Z | Hậu kiểm replay (pre = post, diff trống) + B2 offline 8/8 khớp hệt + xác minh W1 của T8 (§8). |
| ~17:06Z | Kiểm aggregate-220 lần 3: 40.370 B / `82e10b4b` không đổi; quét mạo danh (§V). |
| ~17:07Z | T8 đóng LIMITS này (sau hạn cờ ~17:00Z, TRONG hạn cứng 17:35:51Z). |

## §1b. GATE + WAITER + REBOOT (parse log, không đếm bằng mắt)

- **Waiter kiểm đúng đường .done thật (F-215-T8-1 đã sửa, giữ nguyên đợt này):** `FLAG_T4=/home/hatch/workspace/repo-1/docs/PHASE9_ROUND221_T4_LIMITS.md.done` + nhánh GATE-FOUND ghi thêm `stat` + `md5sum` của file .done thật (đối chiếu đĩa trong log). **Bằng chứng sửa vẫn có tác dụng:** waiter poll 79 đã thấy t4=OK ngay khi .done ghi xong 16:37:37Z (8 s trước poll — poll 60 s/lần).
- **Waiter-1 (15:19:34Z–16:37:45Z, boot #164): 79 lần poll thử, 66 dòng poll ghi + 13 poll im lặng trong cửa** (đúng luật F-203-T8-1: không ghi file nào trong lúc W1-ACTIVE tồn tại). **Tổng: 66 dòng poll ghi + GATE-FOUND poll=79 16:37:45Z; 0 dòng poll có timestamp trong 3 cửa W1** (parse python đối chiếu windows.md T4: W1a 15:37:05–15:41:06Z, W1b 15:52:18–15:56:03Z, W1c 15:56:33–16:00:19Z). **WAIT-DEADLINE: False** (gate gặp trước deadline 17:00Z). **REBOOT: False trong log waiter** — đúng vì waiter-1 khởi động SAU reboot (BOOT0 = #164); reboot được ghi rõ ở đây và §1 + F-221-T8-1, không giấu. **KHÁC mẫu 219: đợt này KHÔNG cần waiter-2** (không có waiter nào chết theo reboot — waiter-1 sinh sau reboot).
- **Cơ sở thực chất để chạy harness 16:40:34Z (T8 quyết, parent/T10 phán cuối):** (1) T4 LIMITS đã đóng băng trên đĩa (yên #89 0/1, ngân sách 3/3 dùng hết, không còn attempt live nào có thể chạy — cả 3 attempt đều xong 16:00:19Z); (2) 0 W1 mở (cả 3 cửa đã đóng, marker đã xóa, watcher T4 thoát); (3) vite lock TRỐNG lúc 16:40Z (0 ticket + 66 cooldown); (4) POSTBOOT #164 = 1 (ghi 15:22:11Z, poll0, replay-day-du — xem §C6); (5) selfcheck #2 trên #164: libs 6/6 + GST 269 plugin (thư mục thật, không qua symlink debroot) + gst-inspect CÓ 1.624 dòng + libgst* 79 (xem §C6). **Cùng mẫu đợt 214/215/216/218/219** (gate phán HỢP LỆ về thực chất ở (g1)-214/(g1)-215/(g1)-216/(g1)-218/(g1)-219) — **với 1 điểm TỐT HƠN mẫu 219: GST hệ thống là thư mục thật 269 plugin (không phải symlink → debroot như #161) + gst-inspect CÓ.**
- **Hệ quả ghi rõ, không giấu:** harness đợt này chạy trên boot #164, CÙNG boot với cả 3 attempt của T4. Reboot xảy ra TRƯỚC khi T4 mở cửa đầu tiên nên chuỗi một-boot của CẢ yên lẫn HARNESS nguyên vẹn; O8 cũng chạy trên #164 sau replay xong (xem §A). POSTBOOT #164 là cờ replay-đầy-đủ (khác #161 repair đợt 219). Verdict replay #164 thuộc T5-222 (T5-221 chỉ quan sát live đầy đủ 5 chân).
- Postboot trên boot #164 = 1 theo đường (a) `round221-t56/POSTBOOT_PASS` (watcher-221 respawn, poll0 15:22:11Z, replay-day-du, dpkg 1.510, verify độc lập byte-identical md5 `aff50cb7` — theo T56-221). Đường (b) cũng đã thỏa từ trước (gate0wait T4 15:18:26Z: "KET LUAN: DU DIEU KIEN chay WebKit" trên #164). Cờ #163 lưu POSTBOOT_PASS-8219530e (T56-221 kiểm lại byte-identical md5 `6ec20ac9`).

## §A. O8 — 3/3, CHÂN O8 ĐẠT (trên #164 sau replay xong — gate POSTBOOT/GST)

- **O8 3/3 đợt này: WebKit attempt1 exit=0 + attempt2 exit=0, Chromium đối chứng exit=0, 21/21 pass cả ba lần.** Driver O8 (`o8-driver-221t8.sh`, relabel 220t8→221t8 + fallback gate thêm round220-t56; gate POSTBOOT/GST giữ nguyên từ 220; probe S1 `o8-s1-probe-221t8.mjs` md5 `5629780f` — y hệt 209–220; `eperm-retry.mjs` md5 `7817da4b` — y hệt 209–220) chạy SAU harness (ALL DONE 16:57:37Z), trên boot **#164** (sau replay xong, POSTBOOT #164 CÓ cờ):
  | Attempt | Thời gian | exit | Kết quả |
  |---|---|---|---|
  | **Gate POSTBOOT/GST** | 16:58:55Z | — | **O8-GATE-PASS poll=1** — postboot=1 (goals `round221-t56/POSTBOOT_PASS`), gst_so=269, inspect=1624, dpkg=1510 |
  | WebKit attempt1 | 16:58:55–16:59:58Z | 0 | **PASS: S1** 16:59:10.605Z; **21/21 pass, 0 fail**; JSON 10.356 B |
  | WebKit attempt2 | 16:59:58–17:00:57Z | 0 | **PASS: S1** 17:00:11.853Z; **21/21 pass, 0 fail**; JSON 10.356 B |
  | Chromium đối chứng | 17:00:57–17:01:53Z | 0 | **PASS: S1** (theo JSON); **21/21 pass, 0 fail**; JSON 12.476 B |
  O8 DONE 17:01:53Z webkit1=0 webkit2=0 chromium=0 (driver). `PASS: S1` 6 dòng (3 lần chạy × 2 — log driver + JSON); `FAIL: S1` 0 dòng; `Target crashed` 0 dòng; `HARNESS LỖI` 0 dòng. Probe S1 KHÔNG chạy (chỉ chạy khi attempt1 FAIL — attempt1 PASS nên bỏ qua theo đúng driver).
- O8 3/3: chân O8 của FULL PASS ĐẠT (221: 3/3; 220: MẤT CỜ (không có số); 219: 3/3; 218: 3/3; 217: 1/3; 216: 3/3; 215: 3/3; 214: 3/3; 213: 3/3; 212: 3/3; 211: 3/3; 210: 3/3; 209: 0/3; 208: 3/3). **T01-221 KHÔNG chạy O8** (giao (r)-209 giữ nguyên); P4-221 không chạy O8.
- **Không chạy thí nghiệm GST đợt này** (nợ ĐÃ TRẢ đợt 212 — xem §D3).

## §D. KẸT #35 THEO DÕI + E4 FAIL — PHÂN TÍCH (theo (g1)-220 thật)

### D1. Kẹt #35 không tái hiện lần thứ sáu liên tiếp (WebKit 85m4 đợt 221 PASS)

- P1 PASS 16:42:57Z (đồng bộ 0,7 s — xem log pha); P2 PASS; P3: element đồng bộ sau 11,5 s (playhead=11,8, ct=11,801) lúc 16:43:44.150Z, sampleFor P3-control tiến đều 16,467 → 17,533 (elapsed 5–10 s) rồi tiếp tục tiến; P3 PASS 16:44:04.644Z (0 restart) — playhead tiến bình thường, không đóng băng ở 0,633; 0 dòng WATCHDOG-137; check-fresh OK (maxspan=5s, maxgap=10s). **KẾT QUẢ: KHÔNG FAIL 16:45:05.968Z, exit=0.** Kẹt #35 (đợt 214: waitForPlaySync P3 đóng băng playhead=0.633/ct=0.233, V2 bắt live @140 s via=wd) **không tái hiện** — đúng kỳ vọng của một kẹt flake theo họ H3 (đã xảy ra 1 lần ở 1 call-site, không lặp lại ngay sáu đợt sau).
- **Kẹt #35 ĐÃ VÀO corpus V2 từ đợt 215** (replay-1c + replay-f-fix + replay-wallclock: V2 10/10, #35 bắt @140 s trong replay, khớp live đợt 214). Đợt này không thêm entry mới vào corpus.

### D2. E4 FAIL — LUẬT SYNC LẦN1 ĐƯỢC CỦNG CỐ THÊM 1 ĐIỂM (11/11)

- **Đợt 221: E4 PASS 16:42:17.188Z** — tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=4 → sau 3 s=4, ct cuối=4, ended=true, errors=0. W1-lần1 đồng bộ sau **0,1 s** (playhead=0,7, ct=1,633) — NHANH NHẤT từng ghi (xem F-221-T8-3); W1-lần2 1,3 s; W1-lần3 0,7 s.
- **Bảng đối chiếu 11 điểm dữ liệu (cùng script pha, cùng cây từ đợt 212):**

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
  | **221** | **0,1 s** | **PASS (ct=4, ended=true, restart 4→4)** | Lần chạy WebKit đầu tiên trên #164, boot đã 89 phút tuổi lúc harness chạy, GST replay xong 15:22:11Z |

- **Luật phân biệt: sync lần1 chậm >6 s → E4 FAIL; sync nhanh <2 s → E4 PASS — 11/11 điểm khớp, không có ngoại lệ.** Cả 2 lần FAIL đều có W1 ×3 PASS + W2 PASS (fail chỉ ở E4 — assertion `ended` không latch khi clip 4 s chạm cuối sau chuỗi restart); cả 2 lần FAIL đều có playhead kẹt/chậm quanh 3.5–3.9 trong lúc chờ E4. Đợt 221 là điểm PASS thứ 9 liên tiếp với sync nhanh, củng cố luật.
- **Kết luận T8 (parent phán cuối): E4 FAIL là FLAKE do cold-start / đồng bộ lần đầu chậm (WebKit/GST chưa ấm), KHÔNG phải lỗi code thật.** Không sửa code ship; không cần chạy lại chẩn đoán đợt này (221 PASS đã là bằng chứng chạy lại tự nhiên — cùng script, cùng cây, chỉ khác boot/tuổi boot). Nếu E4 FAIL tái hiện ở một đợt có sync lần1 NHANH (<2 s) thì kết luận này bị bác và phải điều tra lại như lỗi thật.
- E4 FAIL không tạo trigger B1/B2 (check-fresh pha 84l10 đợt 221: OK maxspan=0s wd=0 maxgap=15s) — fail verdict, không phải stall. Đợt 221: check-fresh 84l10 OK maxspan=0s wd=0 maxgap=15s.
- 84l10 fail/kẹt (WebKit) nay **5/43 ≈ 12%** (192 #28 stall W2, 198 #31 stall W1-lần3, 201 E4 FAIL flake, 203 #32 stall startPlaying, 214 E4 FAIL flake — cộng thêm 215 PASS + 216 PASS + 217 PASS + 218 PASS + 219 PASS + 221 PASS). E4 là call-site duy nhất lặp lại trong họ fail/kẹt 84l10, nhưng cả 2 lần đều khớp luật sync-chậm ở trên.
- Chromium 84l10 đợt này E4 PASS (ct cuối=3,959, ended=true, restart 6→6) — đối chứng cùng clip, cùng boot. W1-lần1 Chromium đồng bộ nhanh; W1×3 delta đều +1.

### D3. Nợ thí nghiệm GST — ĐÃ TRẢ, KHÔNG CÒN NỢ

- (k)-208 THẬT + (k)-212: thí nghiệm GST ĐÃ CHẠY đợt 212 + giả thuyết ĐƯỢC XÁC NHẬN; nợ 3 đợt (209/210/211) ĐÃ TRẢ; nợ nay 0. **T8-221 KHÔNG chạy thí nghiệm GST mới.**
- Theo dõi thêm (plugin nào trong 269 .so là thiết yếu) là TÙY CHỌN — **T8-221 KHÔNG làm** (harness đã 6/6 + O8 3/3 + đóng sổ trong hạn cứng sau reboot #164; đổi tên thư mục GST hệ thống trong lúc các luồng khác đang chạy WebKit là rủi ro không cần thiết). Nợ tùy chọn này KHÔNG có hạn, giao đợt sau nếu còn cần.

## §2. HARNESS 6/6 — TRÊN BOOT #164 DUY NHẤT

Driver đầy đủ `run-webkit-221t8.sh` (copy `run-webkit-220t8.sh`, relabel; chạy 6 pha WebKit + Chromium trong một driver): Xvfb riêng :199 + RAM sampler nền 30 s/lần + GATE-CHECK trước mỗi pha (T4 không giữ lock cả 6 pha).

| # | Engine / pha | Thời gian | exit | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 16:40:38–16:42:19Z | 0 | `KHÔNG FAIL` 16:42:19.477Z; **E4 PASS** (xem §D2); live_diags=0 |
| 2 | WebKit 85m4 | 16:42:35–16:45:07Z | 0 | `KHÔNG FAIL` 16:45:05.968Z; kẹt #35 không tái hiện; live_diags=0 |
| 3 | WebKit 86n2-hb128 | 16:45:22–16:49:36Z | 0 | `KHÔNG FAIL` 16:49:28.580Z; **P1 PASS 16:46:02.337Z**; live_diags=0 |
| 4 | Chromium 84l10 | 16:49:51–16:51:03Z | 0 | `KHÔNG FAIL` 16:50:55.064Z; live_diags=0 |
| 5 | Chromium 85m4 | 16:51:18–16:53:29Z | 0 | `KHÔNG FAIL` 16:53:23.069Z; live_diags=0 |
| 6 | Chromium 86n2-hb128 | 16:53:45–16:57:37Z | 0 | `KHÔNG FAIL` 16:57:31.956Z; live_diags=0 |

- Report JSON 6/6 `ok=true` (`finishedAt` khớp giờ KHÔNG FAIL tới mili-giây: 16:42:19.453Z vs .477Z — lệch 24 ms; 16:45:05.966Z vs .968Z — lệch 2 ms; 16:49:28.575Z vs .580Z — lệch 5 ms; 16:50:55.062Z vs .064Z — lệch 2 ms; 16:53:23.065Z vs .069Z — lệch 4 ms; 16:57:31.951Z vs .956Z — lệch 5 ms; cùng mẫu đợt 215/216/217/218/219). GATE-CHECK trước mỗi pha: 6/6 `T4 khong giu lock` — 0 chồng lấn với attempt T4 (harness chạy SAU T4.done + POSTBOOT #164; xem §1b). WATCHDOG-137: 0 dòng trong cả 6 log; LIVE-DIAG-189: 0 lần; FRESH-CONTENT-189: 0 lần; B1-TRIGGER-199: 0 lần; stall dirs: [] (không có).
- **Kẹt mới: 0 → cộng dồn GIỮ 35.** **Harness 6/6 — chuỗi 6/6: 11 → 12 (đề xuất)** (tiền lệ (g1)-209: đợt 6/6 thì chuỗi +1; lần 6/6 gần nhất: đợt 219 — đợt 220 MẤT CỜ nên không tính). 84l10 WebKit PASS 14 → 15 (đề xuất); 86n2-P1 WebKit PASS 39 → 40 (đề xuất).
- RAM sampler `ram-221t8-webkit.log` (driver duy nhất — không có ram log Chromium riêng như 210): n=35 dòng. Balloon min 3.858.724 / **max 5.209.156 kB (80,8% trần — THẤP HƠN 219: 89,2%)** / mean 4.555.237 kB; avail min 464 MB (16:49:05Z, pha WebKit 86n2, load1 1,30) / max 1.962 MB. Max balloon lúc 16:48:35Z (cuối pha WebKit 86n2, avail 581 MB, load1 1,35).
- Quan sát nhỏ (không phải lỗi sản phẩm): P6-wait 18 dòng CẢ 2 engine (WebKit 86n2: 18 dòng; Chromium 86n2: 18 dòng — 219: 18+18); P6 chạy ĐỦ 90 s cả 2 engine — bằng nhau đợt này nên không còn chênh lệch nhịp lấy mẫu như F-218-T8-4.

## §B. H3 — 0 dữ liệu mới đợt này (kẹt #35 không tái hiện; O8 WebKit PASS 2/2)

- Kẹt #35 không tái hiện nên H3 không có thêm bằng chứng ủng hộ hay phản bác đợt này. Giả thuyết H3 GIỮ NGUYÊN với 3 call-site (#33 resetPlayhead0, #34 sampleFor P5-phaseB-long, #35 waitForPlaySync P3). Phân biệt với #179: #179 là lớp V4 (0 dòng HB128 trong lúc kẹt — im lặng); #33/#34/#35 là lớp V2 (HB128 chảy đều — đóng băng nội dung).
- O8 WebKit PASS 2/2 đợt này KHÔNG phải kẹt H3 (không có dòng HB128 nào đóng băng — S1 PASS ngay, phát bình thường; xem §A). Không phải H1 (T4 đã đóng, poller thoát, 0 attempt lúc harness chạy 16:40:34Z), không phải H2 (ENOSPC — dpkg.log #164 1.510 dòng ổn định sau replay; ENOSPC #164 = 82 xem T9-221).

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

Cây lúc đóng: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt 221 (ổn định từ đợt 212; 0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #164 không đổi file repo).

### §C2. B2 offline (chạy trên 8 ca — 7 ca cũ KHỚP HỆT đợt 214/215/216/217/218/219 + 1 ca #35 đã có từ 214; chạy tiền kiểm ~15:29Z + chạy lại hậu kiểm ~17:03Z, kết quả hệt nhau)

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

Chạy với `--now=<last_ts thật> --until=<last_ts thật>` (tiền lệ 209–220; xem F-216-T8-6 — phải truyền timestamp thật, không truyền chữ "last_ts"). Diff vs log B2 offline đợt 220: KHÔNG ĐỔI (8/8 ca khớp hệt — ca waitforplaysync chính là chữ ký kẹt #35).

### §C3. B1 / B2 live — 0 trigger trên 6 pha (check-fresh `--now` / `--until=<last_ts thật>` sau từng pha)

| Pha | Kết quả | maxspan | wd | maxgap | HB128 (đếm thô) |
|---|---|---|---|---|---|
| WebKit 84l10 | OK (E4 PASS) | 0s | 0 | 15s | 8 |
| WebKit 85m4 | OK | 5s | 0 | 10s | 20 |
| WebKit 86n2-hb128 | OK | 85s | 0 | 10s | 39 |
| Chromium 84l10 | OK | 0s | 0 | 10s | 5 |
| Chromium 85m4 | OK | 10s | 0 | 9s | 19 |
| Chromium 86n2-hb128 | OK | 85s | 0 | 9s | 39 |

- **B1 live: 0 trigger → đợt SẠCH; chuỗi live sạch 13 → 14 (đề xuất)** (tiền lệ (g2)-212: đợt sạch +1; các đợt có trigger thì chuỗi đứng yên — 213/214 GIỮ 8; đợt 220 MẤT CỜ nên không tính). P6-wait 18 dòng (pha WebKit 86n2) + 18 dòng (pha Chromium 86n2) — P6 chạy ĐỦ 90 s cả 2 engine.
- **B2 — ĐỊNH NGHĨA VÙNG (đứng, theo (g2)-213 + T8 §C3 đợt 214, parent chấp nhận ở (g2)-214 thật):** B2 = tập hợp MỌI tag HB128 mà harness phát ra trong lúc chạy + kẹt mù không tag (V4/V5) trong lúc chạy harness. **Bất kỳ trigger V2/V4/V5 nào trong lúc chạy harness đều tính vào B2.** Đợt này 0 trigger → không có ca nào phải phán theo tag → **B2 14 → 15 (đề xuất)** (tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi; 213/214 có kẹt trong vùng nên GIỮ 9; 215 sạch → 9 → 10; 216 sạch → 10 → 11; 217 sạch → 11 → 12; 218 sạch → 12 → 13; 219 sạch → 13 → 14).
- **B2 dữ kiện #32: 270 spike (toàn bộ trên #164 — theo T9-221).** Đây là B2 của T9 (load1 spike), khác B2 vùng của T8 ở trên — hai khái niệm cùng tên, không lẫn.
- Ghi chú đếm: HB128 cột trên là số dòng `[HB128]` đếm thô bằng grep trong log pha (gồm cả dòng sampleFor E4 — xem F-221-T8-5); 84l10 WebKit 8 (219: 6 theo phương pháp đếm cũ), 85m4 20 (219: 19), 86n2 WebKit 39 (219: 38) — chênh lệch là khác phương pháp đếm, không phải trigger, không đổi verdict. maxgap 9–15 s (219: 8–15 s) — cùng lớp nhiễu nhịp lấy mẫu.

### §C4. V2 / V4 / V5 — replay trên log sạch (tiền kiểm ~15:26Z + hậu kiểm ~17:03Z, không thêm entry mới)

- **V2 (f''): 10/10 kẹt** (lớp HB128 chạy) — không đổi so với 220 (đã gồm kẹt #35 từ đợt 215). **V4: 5/5 kẹt mù** — không đổi. **V2+V4: 15/15 kẹt, 0 FP trên 59 log sạch duy nhất** (không đổi; KHÔNG thêm entry mới). Pre-check = post-check, diff trống cả 3 script.
- **V5: 5/5 kẹt mù** (179-ket-85m4, 180-ket-86n2-std, 192-ket-84l10, 197-ket-85m4, 198-ket-84l10) — phát hiện sớm hơn V4-live 598–673 s; không fire 10/10 kẹt lớp V2 (nay gồm 214-ket-85m4) — đúng thiết kế. **0 FP trên 59 log sạch duy nhất.**
- Hồi quy check-fresh-221t8.py vs 197t8.py: **77/77 log KHỚP HỆT** (không đổi so với 220 — không thêm entry log mới vào tập hồi quy đợt này; log 221 sẽ vào tập từ đợt sau theo quy trình).

### §C5. V5 GIỮ LIVE — ĐỀ XUẤT (parent quyết)

- Bằng chứng: 15/15 kẹt + 5/5 kẹt mù + 0 FP trên 59 log sạch duy nhất (không đổi so với 220) + hồi quy 77/77 + **harness 6/6 sạch, 0 trigger live + O8 3/3**. **Đề xuất: V5 GIỮ LIVE.** Không có bằng chứng nào chống lại V5 đợt này.

### §C6. Debroot / selfcheck / cell mới (boot #164)

- Selfcheck #1 15:14:15Z (#164 — boot lạnh, sau reboot): libs 6/6 CÓ; gst-inspect VANG (gstreamer1.0-tools chưa cài); plugin dir 32 .so (thư mục thật, chưa replay); libgst* 75; libgstreamer-1.0.so.0 CÓ; gst-plugin-scanner VANG; dpkg.log 444 dòng; cache 174; lists 39. Balloon 4.637.304 kB.
- **Selfcheck #2 16:10:26Z (#164 — sau replay, trước harness): libs 6/6 CÓ; gst-inspect CÓ (1.624 dòng); plugin dir 269 .so (thư mục thật — KHÔNG qua symlink debroot, khác #161 đợt 219); libgst* 79; libgstreamer-1.0.so.0 CÓ; gst-plugin-scanner VANG; dpkg.log 1.510 dòng; cache 174; lists 39.** Balloon 3.599.612 kB.
- Selfcheck #1 và #2 cùng boot #164 nên CÙNG tên file (`selfcheck-postboot-221t8-boot372a7f0b.txt`) — #2 đã ghi đè #1 (`: > "$OUT"` đầu script); kết quả #1 chỉ còn trong LIMITS này §C6 (đã ghi đủ số liệu lúc chạy) — cùng mẫu 219 (F-212-T8-1).
- **GST #164 lúc harness: thư mục hệ thống THẬT 269 .so (apt), KHÔNG phải symlink → debroot** (theo gate0wait T4 15:18:26Z: "thư mục thật (apt)"; file plugin hệ thống=269, debroot=269). T56-221 kiểm độc lập PASS (replay-day-du, verify byte-identical md5 `aff50cb7`). gst-plugin-scanner vẫn VANG trên #164 (không phân biệt kẹt/pass — tiền lệ F-197-T8-1).
- **Boot #163 (lúc mở đợt): GST hệ thống thật 269 .so, gst-inspect CÓ (1.624 dòng)** — replay #163 cài 13:25:10Z (T56-220; POSTBOOT_PASS #163 poll0, replay-day-du, dpkg 1.510). **Replay #163 CHẠY THẬT** (T5-221 verdict chính thức đợt này). KHÔNG có symlink GST → debroot trên #163 lúc mở đợt (thư mục thật).
- **Replay #164: T5-221 quan sát live ĐẦY ĐỦ 5 chân (172+2, live 956 = snapshot 0 lệch)** — verdict chính thức thuộc T5-222. Postboot check PASS đầy đủ (wrapper/libs/GST/apt) + verify độc lập byte-identical — đủ điều kiện chạy WebKit theo đúng tiêu chí check.
- Postboot độc lập T8 ~16:10Z (#164): libs CÓ + GST thật 269 plugin + node + vite + Xvfb + minibrowser-gtk trong webkit-2388 + chromium-1254 → **ĐỦ ĐIỀU KIỆN chạy WebKit + Chromium** (hệ thống lúc đó đã 269 plugin thật).
- Balloon ~5,21 GB max lúc harness (16:48:35Z); max sampler 5.209.156 kB (80,8% trần) — thấp hơn 219 (89,2%) và 216 (87,2%).

## §E. CHECKLIST CHO AGGREGATE (đề xuất — parent/T10 quyết)

- **(a)** Harness **6/6** trên boot #164 (WebKit 84l10 E4 PASS + WebKit 85m4 PASS + WebKit 86n2-hb128 PASS + Chromium 3/3 PASS — 16:40:34–16:57:37Z); O8 **3/3** (WebKit 21/21 ×2 + Chromium 21/21 — trên #164 sau replay xong, xem §A); **kẹt #35 KHÔNG tái hiện lần thứ sáu liên tiếp + ĐÃ VÀO corpus V2 từ đợt 215** (V2 10/10); yên #89 **0/1 LƯỢT HỢP LỆ** (T4-221: att1 #164 median 97,0 ms LOP B VI PHẠM B1+B2; att2 #164 median 77,0 ms LOP B ĐẠT 5/5 nhưng median >60; att3 #164 median 80,0 ms LOP B VI PHẠM B2). P4 harness 55/56 ×3, chỉ N2a (lần 25 — P4-221: LIMITS 39.723 B, .done 2.846 B, đóng ~16:53Z; verdict CHẤP NHẬN CÓ ĐIỀU KIỆN; run1+run2 trên #163, run3 trên #164). P3-221: J15 live 35/35, offline 0/318, N11b n=13 ĐẠT 11/13 (P3-221: LIMITS 25.763 B, .done 649 B; verdict CHẤP NHẬN CÓ ĐIỀU KIỆN; **ĐÍNH CHÍNH: P3-221 ghi median n=13 là 2,601 s là SAI theo P4-221 — đó là median n=12; median n=13 đúng là 2,610 s**). P1-221: solo 39/39 + dry-run 43/43, E10 xác nhận MỘT PHẦN giả thuyết (a)-220, nợ đuôi GIỮ sang 222 (P1-221: LIMITS 37.503 B, .done 144 B; verdict CHẤP NHẬN; F-221-P1-1 tự báo tsc+vite trong W1b). P2-221: vid ≤0,044 dB 20/20 (ĐẠT), tone max 0,048915 dB — 0/56 ô vượt 0,049 dB, LẦN ĐẦU tone sạch hoàn toàn kể từ 217 (P2-221: LIMITS 42.843 B, .done 373 B).
- **(b)** **FULL PASS: KHÔNG CÓ** — chân yên đã ✗ (0/1) nên không đủ 5 chân (harness 6/6 ✓; O8 3/3 ✓; P4 55/56 ✗ — chỉ N2a; live-check #40 ✗ theo T9-221; J15 ✓; N11b ✓). Chuỗi full pass: GIỮ 0 (chờ parent/T10).
- **(g1)** Chuỗi 6/6 **11 → 12** (đợt 6/6 — lần đầu kể từ 219; đợt 220 MẤT CỜ nên không tính; tiền lệ (g1)-209); 84l10 WebKit PASS **14 → 15**; 86n2-P1 WebKit PASS **39 → 40**; kẹt mới 0 → cộng dồn **GIỮ 35**. E4 FAIL: **FLAKE ĐỨNG** (phân tích §D2 — luật sync lần1: chậm >6 s → FAIL, nhanh <2 s → PASS, 11/11 điểm khớp; parent phán cuối). **Gate: GATE-FOUND poll=79 16:37:45Z (waiter-1, đường .done thật + postboot #164 đường (a))** — xem §1b. **Boot đo thực tế #164 (btime 15:11:30Z), không phải #163 như brief — reboot 15:11:30Z giữa đợt, TRƯỚC khi T4 mở cửa đầu tiên. Yên #89 + harness 6/6 + O8 3/3 đều HOÀN TOÀN trên #164 (cùng boot với cả 3 attempt T4 — sạch hơn mẫu 218).**
- **(g2)** B1 live 0 trigger → đợt SẠCH, chuỗi live sạch **13 → 14** (đề xuất); B2 **14 → 15** (đề xuất — tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi). B2 dữ kiện #32 = 270 spike (toàn bộ trên #164 — theo T9-221).
- **(j1)** V5 GIỮ LIVE; **(j2)** N2a: theo P4-221 (GIỮ CHƯA ĐẠT, lần 25).
- **(k)** Nợ thí nghiệm GST **ĐÃ TRẢ từ đợt 212, nợ nay 0** — T8-221 không chạy thí nghiệm mới; theo dõi thêm (plugin nào thiết yếu) là tùy chọn, không làm đợt này (xem §D3). **Nợ mới: KHÔNG. Chống-mất-cờ đợt 221: waiter khởi động sau reboot (BOOT0 = #164) + T8 viết LIMITS + .done TRƯỚC hạn cứng dù trễ hạn cờ — cờ ĐÓNG, không mất (khác đợt 220).**
- **(m)** Yên #89 **0/1 LƯỢT HỢP LỆ** (hết ngân sách 3/3; att1 #164 20/20 exit 0 median 97,0 ms LOP B VI PHẠM B1+B2; att2 #164 20/20 exit 0 median 77,0 ms LOP B ĐẠT 5/5 nhưng median >60; att3 #164 20/20 exit 0 median 80,0 ms LOP B VI PHẠM B2 — theo T4-221). **Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 6** (#84 0/1 → #85 0/1 → #86 0/1 → #87 0/1 → #88 0/1 → #89 0/1); **P3' GIỮ 60** (theo T4-221); chuỗi median n=55 GIỮ, mean 47,8818. Labellag (b) 0 occ — chuỗi 0 occ GIỮ 0 (đề xuất, theo T4-221). Lag5 att1 1 EVENT MỚI (F-221-T4-9), att2/att3 0 event (theo T4-221). **B2 #32 = 270 spike + live-check #40 KHÔNG ĐẠT** (theo T9-221). **(m) FINAL #161 = 0, robust STRONG (CONDITIONAL chờ T10-221); n 77/89 → 77/90 (CONDITIONAL)** — theo T2-221; FINAL #162 sơ bộ = 1; FINAL #163 sơ bộ = 1. Boot #163 (8219530e, btime 13:11:28Z) chết ~15:11:30Z, sống 7.202 s; boot #164 (372a7f0b, btime 15:11:30Z) là boot hiện tại, T01-221 survey #163 (XÁC NHẬN) + GAP §148 (T01-221 đã đóng — GAP §148 xem T01-221; T01 đóng TRƯỚC reboot nên không survey #164). Holder GIỮ 0; harness (A) theo T56-221. ENOSPC: theo T56/T9-221 (#163 FINAL KHÔNG XÁC ĐỊNH — số cuối biết 81 @15:03:42Z; #164 = 82 @16:48:51Z; chuỗi 67 → 68 đề xuất).
- **(n)** Boot đo #164 (372a7f0b, btime 15:11:30Z); 0 pha harness nào chạy trên boot khác (#163 đã chết trước khi harness chạy — reboot 15:11:30Z). **Số run/CA/OUTAGE/lặng/E-247: T7-221 ĐÃ ĐÓNG lúc T8 đóng — T10 lấy từ T7-221, T8 không tự đặt số** (T7-221: run 233 TIMEOUT; CA #51 TÍNH (cf-cuối 224 s); SUCCEEDED 1 → 0; OUTAGE không mới, gap max 1.579,897 s — dưới ngưỡng 1.580 s chỉ 0,103 s; ngưỡng GIỮ NGUYÊN).
- **(p)** **T8 0 VI PHẠM W1 đợt này** (0 dòng poll có timestamp trong 3 cửa W1 + 0/333 file T8 có mtime trong cửa — parse python, xem §8; mọi lần ghi khác của T8 đều NGOÀI cả 3 cửa: setup 15:00–15:09Z + selfcheck #1 15:14:15Z + tiền kiểm replay ~15:26Z + B2 offline tiền kiểm 15:29:48Z — trước W1a 15:37:05Z; selfcheck #2 16:10:26Z + rebuild fixture 16:26:51Z + harness 16:40:34–16:57:37Z + extract 16:58:05Z + O8 16:58:55–17:01:53Z + hậu kiểm ~17:03Z — sau W1c đóng 16:00:19Z; lần thử rebuild 16:18Z DỪNG vì DECODE đang đặt, không ghi gì). **T4 đề xuất 1 VI PHẠM (F-221-P1-1 — P1 tự báo tsc + vite build trong W1b; P3 có ứng viên vi phạm nhẹ W1b nhưng guard chặn, 0 decode trong cửa — chờ T10/parent phán cả hai); parent/T10 phán ở §14.1(p1)-221; T8 chỉ xác minh phần mình: 0 lần ghi trong cửa.** Chuỗi 0 vi phạm **GIỮ 0 (đề xuất — đã về 0 từ đợt 220 theo (r)-220; T4 đề xuất 0 → 0)**. **GATE: GATE-FOUND poll=79 16:37:45Z (waiter-1, đường .done thật + postboot #164)** — xem §1b.
- **(q)** T8 đóng góp: 1 LIMITS này (scripts/logs/JSON O8 + JSON harness + 0 thư mục diag kẹt — không có kẹt đợt này — là bằng chứng trên đĩa tại `hidden_files/round221-t8/` (repo), KHÔNG stage — tiền lệ 19 đợt liên tiếp (201–220, trừ 220 mất cờ không có LIMITS để stage); xem §9). **T9-221 + T7-221 + T5-221 + T56-221 + T2-221 + P1/P2/P3/P4-221 ĐÃ ĐÓNG lúc T8 đóng** — số ENOSPC/E-247/B2 #32/live-check #40/run/CA/OUTAGE lấy từ các luồng đó (ghi rõ nguồn từng số ở §E). Chuỗi (q) theo brief: T10-221 trước 238 → sau 239; điều phối-221 = 240; parent-221 trước 240 → sau 241 (parent-220 = 239; tổng điền sẵn 26; đợt sạch 17 — xem §V; T10/parent quyết cuối).

## §F. DIAG W2-SETUP — KHÔNG CHẠY (không có kẹt)

- Không có kẹt đợt này (harness 6/6, 0 trigger) → `run-diag-84l10-w2setup-221t8.sh` / `build-84l10-w2setup-hb128.py` không cần chạy. Script giữ nguyên từ 220 (build md5 `646e17ec` KHÔNG ĐỔI; run-diag md5 đo lại đợt này, xem §5). Chẩn đoán E4 đã có đủ từ log 84l10 (HB128 + W1-lần1 sync 0,1 s) + đối chiếu 201/212/213/214/215/216/217/218/219 (xem §D2). O8 WebKit PASS 2/2 — không cần chẩn đoán crash (xem §A).

## §5. CÂY LÚC ĐÓNG + MD5 SCRIPT 221T8 (đo lại từ đĩa đợt này)

- Cây: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52; `apps/web/scripts/clicktest-87o8-mask-track-headed.mjs` c8acd72e — KHÔNG ĐỔI trong cả đợt (0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #164 không đổi file repo). GHI CHÚ: `psolaWorkletSource.ts` nằm ở `apps/web/src/lib/psolaWorkletSource.ts` (không phải `apps/web/src/` như §C1 các đợt trước ghi tắt) — md5 c31e0b52 (KHÔNG ĐỔI so với 219), T10 đối chiếu.
- Script 221t8 (md5 8 ký tự đầu, ĐO LẠI lúc đóng — relabel 220t8→221t8 đổi nội dung tự trỏ nên md5 khác 220t8 dù logic KHÔNG ĐỔI, ngoại trừ các mục ghi rõ): check-fresh `e02190a8`, diag-stall `7201613c`, extract `25bde833`, wait-t4-t5 `11bec161` (**ĐỔI — FLAG_T4 sang ROUND221 + deadline 14:00Z → 17:00Z + POSTBOOT fallback thêm round220-t56**), wait-t4-t5-late `108f05d3` (cùng sửa, deadline 17:35Z), run-webkit `f03833ef`, run-chromium `34b15aa6` (không chạy đợt này — Chromium chạy trong run-webkit), replay-1c `a3dc5a7c`, replay-f-fix `e620bf39`, replay-wallclock `f4a9d39a` (LOGS dùng chung, không thêm entry mới — md5 đổi chỉ do relabel), build-w2setup `646e17ec` (KHÔNG ĐỔI), selfcheck `c88ffbfe`, o8-driver `2a600c41` (**ĐỔI — thêm round220-t56 vào fallback gate POSTBOOT**), o8-s1-probe `5629780f` (KHÔNG ĐỔI), eperm-retry `7817da4b` (KHÔNG ĐỔI), gst-exp `2f08d48c` (KHÔNG CHẠY đợt này — nợ đã trả), planb-b2-offline `87d97b0f` (ĐỔI — relabel; 8 ca không đổi nội dung), launch-test `89f25ff8`, verify-163 `550b1b4a`, run-diag-84l10-w2setup `76021862`, run-diag-84l10-rerun `5185937a`, run-control-86n2-std `aacc6e43`, run-pilot-86n2-hb128 `81298526`, run-pilot-chromiumonly `fae58a33`, rebuild-fixtures `390b4e72`. GHI CHÚ: (1) run-chromium-221t8.sh là driver Chromium-riêng (di sản cell #124) — KHÔNG chạy đợt này (Chromium chạy trong run-webkit); (2) selfcheck OUT ghi file riêng theo boot_id (F-212-T8-1) — đợt này chỉ có 1 file trên đĩa (`selfcheck-postboot-221t8-boot372a7f0b.txt` #164) vì selfcheck #1 và #2 cùng boot #164 — #2 đã ghi đè #1; kết quả #1 chỉ còn trong LIMITS này §C6; (3) extract SUM đọc CẢ 2 summary với fallback 1 file (F-211-T8-1); (4) deadline waiter đổi 14:00Z → 17:00Z, waiter-late 14:35Z → 17:35Z; (5) waiter-1 KHÔNG CHẾT theo reboot #164 (khởi động sau reboot — xem F-221-T8-1); runtime restart KHÔNG giết monitor gate của T8 đợt này (waiter sinh sau reboot).
- Symlink `t8-diag-stall.sh` → `diag-stall-221t8.sh` ở cả 3 nơi (apps/web/scripts/, goals hidden_files/, round221-t8/) — đã kiểm bằng `readlink` lúc setup.

## §6. DỌN DẸP + KIỂM CUỐI (extract-221t8.py, chạy ~16:58Z)

- ps sót T8 (Xvfb :199 / MiniBrowser / WebKitWebProcess + clicktest T8): **0**; clicktest T8: 0. X11 files: 1 (X193 — KHÔNG phải của T8; X199 của T8 đã unlink trong trap cleanup của driver).
- Lock `vite-lock-v2`: **TRỐNG** (harness nhả sau pha cuối 16:57:37Z; O8 driver nhả trong trap cleanup 17:01:53Z); hàng đợi: 0 ticket + 67 cooldown (lúc extract; 66 cooldown lúc kiểm O8).
- Boot lúc extract: `372a7f0b` | btime 1796051490 — **boot #164 (boot đo harness; boot #163 đã chết 15:11:30Z — xem §1b)**.
- Waiter: 66 dòng poll ghi trong log + GATE-FOUND True (poll=79, 16:37:45Z) + WAIT-DEADLINE False; REBOOT False trong log waiter (waiter-1 khởi động sau reboot — reboot ghi ở §1/§1b/F-221-T8-1, không giấu).
- GST sau O8: **thư mục GST hệ thống THẬT, 269 .so** (kiểm 16:58:55Z trong O8-GATE: gst_so=269; gst-inspect 1.624 dòng — xem §C6); lock đã nhả.
- **.done viết SAU KHI LIMITS đóng băng** — không sửa LIMITS sau .done (quy tắc đứng).

## §7. GIỚI HẠN (những gì T8 KHÔNG làm / KHÔNG biết)

- T8 không đo lại P1/P2/P3/P4 (đó là việc của các luồng P — xem LIMITS P1–P4-221). T8 chỉ xác minh harness/O8/V2/V4/V5/B1/B2 + phân tích kẹt #35 + E4 FAIL.
- T8 không xác định số run/CA/OUTAGE/lặng (T7-221 đã đóng lúc T8 đóng — T10 lấy từ T7-221); không xác định ENOSPC/E-247/B2 #32/live-check #40 (T9-221 đã đóng lúc T8 đóng — T10 lấy từ T9-221); không xác định (m) FINAL (T2-221 đã đóng — T10 lấy từ T2-221).
- T01-221 survey #163 — T8 không tự đặt số #164 là ỨNG VIÊN hay XÁC NHẬN (parent/T10 quyết); T01-221 đóng TRƯỚC reboot nên không survey #164; T5-221 chỉ quan sát live replay #164 (verdict thuộc T5-222).
- gst-plugin-scanner VANG trên #164 (xem §C6) — không phân biệt kẹt/pass (harness chạy qua GST hệ thống thật 269 plugin; O8 chạy qua LD_LIBRARY_PATH debroot + thư mục GST 269 plugin thật; xem §C6 + F-219-T8-2); không phải lỗi mới (tiền lệ F-197-T8-1, F-218-T8-2).
- T8 không phán nguồn gốc §14.2-220 (không có tranh chấp đợt này — aggregate-220 bản parent ổn định qua 3 lần kiểm; xem §V) — chỉ ghi bằng chứng kiểm trên đĩa; phán xử gate §1b thuộc T10-221/parent.
- T8 không phán FULL PASS 5 chân (xem §E (b)) — chỉ đề xuất các chân của T8 đạt (harness 6/6 + O8 3/3) + chân yên ✗; parent/T10 phán.
- T8 không phán các sự kiện W1 của luồng khác trong cửa W1 đợt 221 (F-221-P1-1 P1 tự báo + ứng viên W1b của P3 — parent phán ở §14.1(p1)-221); T8 chỉ xác minh phần mình: 0 lần ghi trong cửa. T8 cũng KHÔNG phán F-221-T4-8 (3 process `find` chưa xác định chủ trong W1a — theo T4-221): process duy nhất của T8 trong W1a là waiter-1 poll trong bộ nhớ (0 lần ghi — 4 poll im lặng đúng luật); T8 không chạy process `find` nào trong đợt (lần chạy python gần nhất của T8 trước W1a là tiền kiểm replay ~15:26Z; lần tiếp theo là selfcheck #2 16:10:26Z).
- T8 không kết luận nguyên nhân gốc của reboot #164 (chỉ có bằng chứng trên đĩa §1b + F-221-T8-1) — T01/T56-221 survey boot #164.
- T8 không phán POSTBOOT #164 có chấp nhận làm gate (a) không — T56 đề xuất chấp nhận (replay-day-du); parent quyết ở §14.2-221. T8 chỉ ghi: harness 6/6 + O8 3/3 trên #164 CHỨNG MINH thực nghiệm môi trường đủ chạy.

## §8. LỖI MỚI + NỢ CŨ

- **F-221-T8-1 (reboot #164 lúc 15:11:30Z giữa đợt — MỚI, ghi nhận):** #163 chết ~15:11:30Z (sống 7.202 s), TRƯỚC khi T4 mở cửa đầu tiên (W1a mở 15:37:05Z). Hậu quả: (a) T8 setup (copy + relabel) xong TRƯỚC reboot — file trên đĩa còn nguyên qua reboot, không mất gì (khác 219: /tmp fixture chưa build nên không mất; khác 218: fixture mất theo reboot); (b) waiter-1 khởi động SAU reboot (15:19:34Z, BOOT0 = #164) — KHÔNG chết theo reboot, KHÔNG cần waiter-2 (khác 219: waiter-1 chết ở poll 25, phải restart waiter-2); (c) T4 poller + watcher respawn sau reboot (theo windows.md T4 15:20Z), yên #89 đo HOÀN TOÀN trên #164; (d) selfcheck #1 15:14:15Z ghi lại trạng thái boot lạnh #164 (GST 32 .so, dpkg 444) — bằng chứng replay chưa chạy lúc đó; replay #164 xong 15:22:11Z. Bài học: **khởi động waiter SAU khi boot ổn định (hoặc kiểm boot_id ngay trước khi start waiter) tránh waiter chết theo reboot** — đợt này làm đúng nhờ setup xong trước reboot + waiter start sau reboot; nếu waiter đã start trước reboot thì phải restart như 219 (F-192-T8-1).
- **F-221-T8-2 (cờ DECODE-MEASURING nằm ở goals hidden_files, KHÔNG phải repo hidden_files — MỚI, ghi nhận, chưa ngã ngũ mức độ):** P4-220 §9 ghi cờ là `hidden_files/DECODE-MEASURING` (đường repo) nhưng file thật đợt 221 nằm ở `~/workspace/goals/capcut-clone-video-editor/hidden_files/DECODE-MEASURING` (tạo 15:22Z, P3 đo decode). T8 kiểm CẢ HAI đường trước mọi lần ghi/chạy nặng nên lần thử rebuild fixture 16:18Z đã DỪNG đúng (cờ CÓ ở đường goals) — không vi phạm. Giao đợt sau: T10/T4 chuẩn hoá đường cờ DECODE trong brief các luồng (một đường duy nhất, ghi rõ) để luồng chỉ kiểm một đường không bị sót.
- **F-221-T8-3 (W1-lần1 sync 0,1 s — NHANH NHẤT từng ghi — MỚI, ghi nhận, không phải lỗi):** WebKit 84l10 đợt này W1-lần1 đồng bộ sau 0,1 s (playhead=0,7, ct=1,633), nhanh hơn kỷ lục cũ 0,7 s (201 chạy lại, 212, 217, 219). E4 PASS (ct cuối=4, ended=true, restart 4→4). Luật sync lần1 nay 11/11 điểm khớp (xem §D2). Không điều tra thêm — sync nhanh là tín hiệu tốt (boot #164 đã 89 phút tuổi lúc harness chạy, GST replay xong).
- **F-221-T8-4 (balloon max 80,8% trần — THẤP HƠN 219 — MỚI, ghi nhận, không phải lỗi):** max 5.209.156 kB (80,8%), thấp hơn 219 (89,2%) và 216 (87,2%); avail min 464 MB (16:49:05Z, pha WebKit 86n2). Harness vẫn 6/6, 0 trigger; không có OOM/timeout. Theo dõi tiếp — nếu balloon vượt ~92% thì cân nhắc giảm tải song song lúc harness chạy.
- **F-221-T8-5 (HB128 đếm thô chênh so với cột HB128 của 219 — MỚI, ghi nhận, không phải lỗi):** số dòng `[HB128]` đếm thô bằng grep trong log pha: 8/20/39/5/19/39 (219: 6/19/38/5/19/39 theo phương pháp đếm cũ — không gồm dòng sampleFor E4). Chênh lệch là khác phương pháp đếm (log 84l10 có 2 dòng sampleFor E4), không phải trigger; check-fresh 6/6 OK, wd=0. T8 ghi rõ phương pháp đếm ở §C3 để đợt sau đối chiếu đúng.
- **F-221-T8-6 (T8 đóng SAU hạn cờ ~17:00Z — MỚI, ghi nhận, không mất cờ):** LIMITS đóng ~17:07Z (sau hạn cờ ~7 phút, trong hạn cứng 17:35:51Z). Nguyên nhân: T4 đóng muộn 16:37:37Z (37 phút sau W1c đóng 16:00:19Z — do T4 bắt đầu muộn sau reboot + phân tích 3 attempt), đẩy harness (16:40–16:57Z) + O8 (16:58–17:01Z) + hậu kiểm sang sau 17:00Z. Cờ VẪN ĐÓNG trong hạn cứng (khác đợt 220: mất cờ hoàn toàn). Bài học: khi T4 đóng sau ~16:30Z thì T8 KHÔNG THỂ kịp hạn cờ ~17:00Z với đủ 6 pha + O8 (cần ~25 phút sau gate) — điều phối cân nhắc nới hạn cờ T8 hoặc chấp nhận đóng muộn trong hạn cứng theo tiền lệ.
- **F-220-T8-1 KHÔNG LẶP LẠI (mất cờ vì waiter không báo lại):** đợt này waiter-1 sống xuyên suốt tới GATE-FOUND poll=79 + T8 viết LIMITS + .done đầy đủ — cơ chế chống-mất-cờ (waiter + deadline + viết LIMITS dù trễ hạn cờ) đã phát huy tác dụng.
- **F-219-T8-1 LẶP LẠI MỘT PHẦN (reboot giết waiter + watcher + /tmp fixture):** đợt này reboot #164 giết watcher-221 của T56 (respawn 15:22:11Z) + poller/watcher T4 — nhưng waiter-1 của T8 KHÔNG chết (khởi động sau reboot); /tmp fixture build sau gate nên không mất gì.
- **F-219-T8-2 KHÔNG LẶP LẠI HOÀN TOÀN (gst-inspect VANG + GST symlink → debroot):** đợt này gst-inspect CÓ (1.624 dòng) + GST hệ thống là thư mục THẬT 269 plugin (xem §C6); chỉ gst-plugin-scanner vẫn VANG (không phân biệt kẹt/pass).
- **F-218-T8-3 KHÔNG LẶP LẠI (gate O8 sai đường HF):** đợt này O8-GATE-PASS ngay poll=1 (16:58:55Z) — đường goals đã đúng từ đầu.
- **F-218-T8-4 KHÔNG LẶP LẠI (P6-wait Chromium 20 dòng vs WebKit 18 dòng):** đợt này P6-wait 18/18 cả hai engine — bằng nhau, không còn chênh lệch.
- **F-218-T8-5 LẶP LẠI MỘT PHẦN (HB128/maxgap chênh):** vẫn có chênh nhẹ (F-221-T8-5) nhưng cùng lớp nhiễu nhịp lấy mẫu, không đổi verdict.
- **F-217-T8-1 KHÔNG LẶP LẠI (O8 WebKit crash):** O8 WebKit PASS 2/2 đợt này (xem §A).
- **F-217-T8-2 KHÔNG LẶP LẠI (aggregate bị viết lại giữa đợt):** aggregate-220 bản parent ổn định qua 3 lần kiểm (14:57Z, 15:16Z, 17:06Z), không có lần viết lại nào trong lúc T8 làm việc.
- **F-217-T8-3 KHÔNG LẶP LẠI HOÀN TOÀN (E4 ct cuối khác đợt trước):** WebKit E4 ct cuối=4/ended=true (giống 216/218/219); Chromium E4 ct cuối=3,959/ended=true (khác 219: 3,929/ended=false) — biến thiên lấy mẫu cuối, không phải tín hiệu.
- **F-216-T8-1 LẶP LẠI MỘT PHẦN (reboot giết waiter-1 + watcher + /tmp fixture):** đợt này reboot #164 giết watcher T56 + poller/watcher T4 — đã respawn; waiter-1 T8 không chết; fixture build sau gate nên không mất gì.
- **F-216-T8-2 KHÔNG LẶP LẠI (waiter poll linger sau reboot):** đợt này không có poll nào sau reboot mà không thuộc waiter-1 (waiter-1 khởi động sau reboot; log duy nhất, không có linger).

## §9. STAGE — CHỈ LIMITS NÀY (tiền lệ 19 đợt 201–220)

- Stage file `phase9-round221-t8.txt` (NUL-delimited) chỉ liệt kê 1 file text: `docs/PHASE9_ROUND221_T8_LIMITS.md`. Scripts/logs/JSON harness + JSON O8 + 0 thư mục diag kẹt là bằng chứng trên đĩa tại `hidden_files/round221-t8/` (repo), KHÔNG stage — tiền lệ 19 đợt liên tiếp (201–220, trừ đợt 220 T8 mất cờ nên không có LIMITS để stage). **.done viết SAU LIMITS, không sửa LIMITS sau .done.**

## §V. QUÉT MẠO DANH + NGUỒN GỐC (ghi nhận, không phán)

- Aggregate-220 bản parent 40.370 B / `82e10b4b` ổn định qua 3 lần kiểm của T8 (14:57Z, 15:16Z, 17:06Z) + kiểm chéo T01-221 (15:07Z), T4-221 (15:20Z), P4-221 (14:57Z) — không có lần viết lại nào trong lúc T8 làm việc. T8 KHÔNG viết §14.2-220; §14.2-220 do parent viết trực tiếp (lượt handoff 18:23 +07 30/11, theo (q)-220).
- T8 không phát hiện script đếm giả mạo mới trong lúc làm việc (không kiểm `/tmp/count-*-parent.py` mới — ngoài phạm vi T8; T10/parent kiểm khi đóng đợt). Mọi quyết (a)–(r) ở §E đều là ĐỀ XUẤT của T8 — parent/T10 phán cuối ở §14.2-221.
