# PHASE9_ROUND217_T8_LIMITS.md — T8 đợt 217 (harness vite 6/6 + O8 + V5 + theo dõi E4 FAIL, trên boot #155; O8 chạy trên boot mới #156 sau reboot)

**Đợt 217** (mở lượt cron 03:35:51 +07 30/11/2026 = 20:35:51Z 29/11, run 228; hạn cờ ~23:00Z, hạn cứng 23:35:51Z 29/11/2026). Đợt thứ 27 theo hướng mới, chủ đề Editing Core — Audio Mixer (tiếp). Nguồn quyết: aggregate-216 `docs/PHASE9_ROUND216_LIMITS.md` (**79.635 B, md5 `0f37a21d`** — bản PARENT theo brief; xem §V + F-217-T8-2 về timeline viết-lại/khôi phục aggregate-216 trong lúc T8 làm việc: bản này đã bị viết lại thành 93.286 B / `0f2bec64` lúc 21:00:09Z rồi được khôi phục về đúng 79.635 B / `0f37a21d` lúc 21:22:57Z — T8 kiểm trên đĩa 4 lần: 20:50Z, 21:04Z, 21:31Z, 22:46Z). **Boot đo HARNESS thực tế #155** (f35dcf48, btime 20:32:07Z — KHÔNG phải #154 như brief, do #154 chết ~20:32:07Z trước khi đợt mở, xem §1b). **Boot #156 mới (31177b42, btime 22:35:31Z) xuất hiện GIỮA đợt** — reboot lúc 22:35:31Z, SAU khi harness xong (22:30:49Z), TRƯỚC khi O8 chạy (22:37:07Z); O8 chạy trên #156, KHÔNG phải #155 (xem §A + F-217-T8-1). **T8 đóng ~22:5xZ — TRONG hạn cờ ~23:00Z.**

## §0. KẾT LUẬN LỚN NHẤT

- **HARNESS 6/6 TRÊN MỘT BOOT (#155) — WebKit 84l10 ✓ (E4 PASS) + WebKit 85m4 ✓ + WebKit 86n2-hb128 ✓ + Chromium 3/3 ✓, toàn exit=0, live_diags=0, ALL DONE 22:30:49Z.** Không pha nào chạy trên boot khác — chuỗi một-boot NGUYÊN VẸN, toàn bộ 6 pha trên #155. **Chuỗi 6/6: 8 → 9 (đề xuất).** 84l10 WebKit PASS **11 → 12** (đề xuất); 86n2-P1 WebKit PASS **36 → 37** (P1 PASS 22:18:53.516Z, đề xuất). **Kẹt mới: 0 → cộng dồn GIỮ 35.**
- **E4 FAIL — KẾT LUẬN FLAKE ĐỨNG (phân tích §D2, parent phán cuối).** 84l10 đợt này **E4 PASS** (tới cuối=true, playing=false, restart 3→3, ct cuối=3,667, ended=false; W1-lần1 đồng bộ chỉ **0,7 s**). Bằng chứng phân biệt nay **8/8 điểm khớp luật** "sync lần1 chậm >6 s → E4 FAIL; sync nhanh <2 s → E4 PASS" (FAIL 9,9 s/6,5 s; PASS 0,7 s/0,7 s/1,0 s/1,8 s/1,2 s/0,7 s). Ghi chú: ct cuối=3,667/ended=false khác đợt 216 (ct=4/ended=true) nhưng tiêu chí PASS của script là tới cuối + playing dừng + restart KHÔNG tăng trong 3 s chờ (dòng 528 script; `ended` tự nhiên KHÔNG ép PASS/FAIL theo dòng 37) — xem F-217-T8-3. Không sửa code.
- **Kẹt #35 KHÔNG TÁI HIỆN LẦN THỨ BA LIÊN TIẾP:** WebKit 85m4 P3 waitForPlaySync đồng bộ sau 1,4 s (playhead=1,167, ct=1,368), sampleFor P3-control tiến đều 6,1 → 21,3, P3 PASS 22:16:56.000Z — playhead không đóng băng ở 0,633; 0 dòng WATCHDOG-137.
- **O8: 1/3 — CHÂN O8 KHÔNG ĐẠT (xem §A).** Chromium đối chứng **21/21 PASS, exit=0** (S1 PASS 22:37:57.905Z). WebKit attempt1 **exit=2** 22:37:19Z + attempt2 **exit=2** 22:37:37Z + retry thủ công attempt3 **exit=2** 22:43:25Z — cả ba lần Y HỆT NHAU: FAIL S1 ("không đo được rect checkbox tự tạo proxy") rồi `page.setInputFiles: Target crashed` (chờ locator `.mediabin input[type=file]`); S1 probe exit=5, PAGE-CRASH. **NHƯNG các lần fail đều chạy trên boot mới #156 (btime 22:35:31Z) khi thư mục GST hệ thống CHƯA TỒN TẠI (replay #156 vẫn đang `apt-get update`, dpkg 2 dòng lúc 22:45:40Z) — fail bị NHIỄU bởi boot lạnh chưa replay, KHÔNG quy được cho sản phẩm.** Cần chạy lại O8 WebKit sau khi replay #156 xong (giao T8-218).
- **V5 GIỮ LIVE (đề xuất):** V2 10/10 + V4 5/5 = **15/15**, 0 FP trên 59 log sạch duy nhất (không đổi); V5 5/5 kẹt mù, 0 FP; hồi quy **77/77**; pre = post (diff trống).
- **B1/B2 LIVE: 0 TRIGGER TRÊN CẢ 6 PHA — ĐỢT SẠCH.** B1 live sạch **10 → 11** (đề xuất); B2 **11 → 12** (đề xuất — tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi). Định nghĩa vùng B2 (§C3 đợt 214) là định nghĩa đứng, áp dụng nguyên — 0 trigger nên không có ca nào phải phán theo tag.
- **FULL PASS: KHÔNG CÓ** — chân yên đã ✗ (yên #85 0/1, theo T4-217) + chân O8 ✗ (1/3) nên tối đa 3/5 chân (harness 6/6 ✓; parity P4 + live-check T9 chưa đóng lúc T8 đóng — T10 lấy từ P4-217/T9-217).
- **Yên #85: 0/1 LƯỢT HỢP LỆ** (hết ngân sách 3/3 — theo T4-217: LIMITS 33.044 B, `0af917d4`, 22:07Z; .done 1.831 B, `43bd2aef`, 22:08:39Z) — **chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 2** (#84 0/1 → #85 0/1); **P3' GIỮ 60**; chuỗi median n=55 GIỮ, mean 47,8818; labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 1 event (att1, khối đối chứng).
- **Gate: GATE-FOUND poll=75 22:09:28Z trên boot #155 (waiter kiểm đúng đường .done thật + postboot #155 đường (a)).** T4 đo trên #155 (cả 3 attempt), harness chạy trên #155 — CÙNG BOOT, không đứt như đợt 214/215/216 (không có reboot nào giữa T4 đo và harness chạy). Cơ sở thực chất 5 điều kiện đều thỏa và đã đối chiếu đĩa 22:13:11Z (xem §1b).
- **REBOOT #156 GIỮA ĐỢT (22:35:31Z):** #155 chết sau 2h03m24s (7.404 s); O8 chạy trên #156 (xem §A + F-217-T8-1). /tmp fixture mất theo reboot — đã rebuild sau gate (md5 khớp đợt 125, 4/4).
- **RAM balloon max 5.216.980 kB (80,9% trần)**; mean 4.577.358 kB; avail min 493 MB (22:25:58Z, pha Chromium 85m4).
- **T8 0 LẦN GHI TRONG CỬA W1 đợt này** (0 dòng poll có timestamp trong 3 cửa — parse bằng python, xem §8; 13 poll im lặng trong cửa theo đúng luật F-203-T8-1: 5 trong W1a + 4 trong W1b + 4 trong W1c).
- **§14.2-216 TRÊN ĐĨA LÚC T8 ĐÓNG = BẢN BRIEF (79.635 B / `0f37a21d`, mtime 21:22:57Z, không đổi từ lúc khôi phục)** — các quyết (g1)/(g2)/(j1) T8 dùng GIỐNG HỆT nhau ở cả hai bản 79.635 B và 93.286 B nên công việc T8 không đổi; tranh chấp nguồn gốc (n1)/(q)/điền-sẵn thuộc T10-217/parent phán — xem §V + F-217-T8-2.

## §1. TIMELINE (UTC, giờ ghi trên đĩa)

| Thời điểm | Sự kiện |
|---|---|
| 18:33:13Z | **Boot #154 (b076c771) bắt đầu** (btime; #153 chết ~18:33:13Z, sống 7.409 s). |
| 20:32:07Z | **REBOOT — boot #154 chết; boot mới f35dcf48 (#155) bắt đầu** (btime 1795984327; #154 sống 7.134 s = 1h58m54s). |
| 20:35:51Z | Đợt 217 mở (run 228 sched). |
| 20:45:59Z | **Aggregate-216 thành 79.635 B / `0f37a21d`** (ai viết §14.2 — TRANH CHẤP, xem §V). |
| ~20:50Z | T8 setup: copy + relabel script 216t8→217t8; symlink diag-stall 3 nơi → 217t8. |
| 20:53:56Z | **POSTBOOT_PASS #155 CÓ** (T56-217, poll=0, replay-day-du, dpkg 1.510). |
| 20:54:05Z | Selfcheck #1 trên #155: libs 6/6 CÓ; gst-inspect 1.624 dòng; plugin dir 269 .so. |
| ~20:55Z | Tiền kiểm replay: V2 10/10 + V4 5/5 = 15/15, 0 FP; V5 5/5; hồi quy 77/77; B2 offline 8 ca khớp hệt 214/215/216. Fixture /tmp đã mất theo reboot #155 (rebuild sau gate). |
| 20:55:12Z | Waiter khởi động (deadline 23:00Z). Poll 1: t4=0 postboot=1 (#155). |
| 21:00:09Z | **Aggregate-216 BỊ VIẾT LẠI → 93.286 B / `0f2bec64`** (xem §V + F-217-T8-2). |
| 21:22:57Z | **Aggregate-216 ĐƯỢC KHÔI PHỤC → 79.635 B / `0f37a21d`** (mtime; T8 kiểm lại 21:31:40Z khớp từng byte với bản 20:50Z). |
| 21:27:11–21:31:22Z | **W1a (attempt1 T4, #155).** Waiter poll im lặng trong cửa (poll 33–37 không ghi). |
| 21:35:42–21:39:28Z | **W1b (attempt2 T4, #155).** Waiter poll im lặng trong cửa (poll 42–45 không ghi). |
| 21:41:43–21:45:29Z | **W1c (attempt3 T4, #155).** Waiter poll im lặng trong cửa (poll 48–51 không ghi). |
| 22:07Z | **T4 LIMITS 217** (33.044 B, `0af917d4`) — yên #85 0/1. |
| 22:08:39Z | **T4 .done** (1.831 B, `43bd2aef`). |
| 22:09:28Z | **GATE-FOUND poll=75 (waiter)** — t4=OK (đường .done thật) + postboot đường (a) #155 + no-lock. |
| 22:13:11Z | Selfcheck #3 trên #155: libs 6/6, GST 269, gst-inspect 1.624, dpkg 1.510. Đối chiếu 5 điều kiện thực chất trên đĩa. |
| ~22:13Z | Rebuild fixture (sau gate): md5 khớp đợt 125 (4/4). |
| 22:13:57–22:30:49Z | **Harness 6/6 trên #155, ALL DONE 22:30:49Z, toàn exit=0.** |
| 22:35:31Z | **REBOOT GIỮA ĐỢT — boot #155 chết; boot mới 31177b42 (#156).** Harness đã xong; O8 chưa chạy. |
| 22:37:07–22:38:29Z | **O8 trên #156: WebKit att1 exit=2 + att2 exit=2 + Chromium exit=0 (21/21 PASS).** O8 DONE 22:38:29Z, webkit1=2 webkit2=2 chromium=0. |
| 22:43:15–22:43:25Z | O8 WebKit retry thủ công attempt3: exit=2, Y HỆT att1/att2 (Target crashed). |
| ~22:44Z | Hậu kiểm replay (pre = post, diff trống) + B2 offline 8/8 khớp hệt. |
| 22:45:40Z | Kiểm #156: GST hệ thống VẮNG (0 .so, thư mục không tồn tại); replay #156 vẫn `apt-get update` (dpkg 2 dòng) — O8 WebKit bị nhiễu bởi boot lạnh (xem §A). |
| ~22:5xZ | T8 đóng LIMITS này (TRONG hạn cờ ~23:00Z). |

## §1b. GATE + WAITER + REBOOT (parse log, không đếm bằng mắt)

- **Waiter kiểm đúng đường .done thật (F-215-T8-1 đã sửa, giữ nguyên đợt này):** `FLAG_T4=/home/hatch/workspace/repo-1/docs/PHASE9_ROUND217_T4_LIMITS.md.done` + nhánh GATE-FOUND ghi thêm `stat` + `md5sum` của file .done thật (đối chiếu đĩa trong log). **Bằng chứng sửa vẫn có tác dụng:** waiter poll 75 đã thấy t4=OK ngay khi .done ghi xong 22:08:39Z (49 s trước poll — poll 60 s/lần).
- **Waiter (20:55:12Z–22:09:28Z, boot #155 duy nhất): 75 poll thử, 61 dòng poll ghi + GATE-FOUND poll=75.** Poll 1–32: t4=0 postboot=1 suốt (POSTBOOT #155 đã có từ 20:53:56Z). **13 poll im lặng trong cửa** (5 trong W1a: poll 33–37; 4 trong W1b: poll 42–45; 4 trong W1c: poll 48–51 — đúng luật F-203-T8-1). **0 dòng poll có timestamp trong 3 cửa W1** (parse python đối chiếu windows.md T4: W1a 21:27:11–21:31:22Z, W1b 21:35:42–21:39:28Z, W1c 21:41:43–21:45:29Z). **GATE-FOUND: CÓ (poll=75, 22:09:28Z). WAIT-DEADLINE: False** (gate gặp trước deadline 23:00Z). **REBOOT: False trong log waiter** — đúng vì waiter thoát 22:09:28Z, TRƯỚC reboot #156 lúc 22:35:31Z; reboot được ghi rõ ở đây và §1, không giấu.
- **Cơ sở thực chất để chạy harness 22:13:57Z (T8 quyết, parent/T10 phán cuối):** (1) T4 LIMITS đã đóng băng trên đĩa (yên #85 0/1, ngân sách 3/3 dùng hết, không còn attempt live nào có thể chạy — cả 3 attempt đều xong 21:45:29Z); (2) 0 W1 mở (cả 3 cửa đã đóng, marker đã xóa, watcher T4 thoát); (3) vite lock TRỐNG lúc 22:13:11Z (0 ticket + 73 cooldown); (4) POSTBOOT #155 = 1 (ghi 20:53:56Z, poll=0, replay-day-du); (5) selfcheck #3 trên #155: libs 6/6 + debroot 269 plugin + gst-inspect 1.624 dòng. **Cùng mẫu đợt 214/215/216** (gate phán HỢP LỆ về thực chất ở (g1)-214/(g1)-215/(g1)-216) — và đợt này CÒN SẠCH HƠN: T4 đo và harness chạy CÙNG boot #155 (không đứt boot như 214/215/216).
- **Hệ quả ghi rõ, không giấu:** harness đợt này chạy trên boot #155, CÙNG boot T4 đo cả 3 attempt. Reboot #156 lúc 22:35:31Z xảy ra SAU khi harness xong (22:30:49Z) nên chuỗi một-boot của HARNESS nguyên vẹn; chỉ O8 là chạy trên boot mới #156 (xem §A + F-217-T8-1).
- Postboot trên boot #155 = 1 theo đường (a) `round217-t56/POSTBOOT_PASS` chứa boot f35dcf48 (watcher-217 ghi 20:53:56Z, "replay-day-du", dpkg 1510 dòng). Đường (b) không cần dùng đợt này (cờ T5 chính đã có từ trước khi waiter khởi động). Cờ cũ #154 lưu POSTBOOT_PASS-b076c771.

## §A. O8 — 1/3, CHÂN O8 KHÔNG ĐẠT (WebKit crash 3/3 trên boot mới #156 chưa replay GST)

- **O8 1/3 đợt này: WebKit attempt1 exit=2 + attempt2 exit=2, Chromium đối chứng exit=0, 21/21 pass.** Driver O8 (`o8-driver-217t8.sh`, relabel 216t8→217t8, logic KHÔNG ĐỔI; probe S1 `o8-s1-probe-217t8.mjs` md5 `5629780f` — y hệt 209–216; `eperm-retry.mjs` md5 `7817da4b` — y hệt 209–216) chạy SAU harness (ALL DONE 22:30:49Z), trên boot **#156** (reboot 22:35:31Z — xem F-217-T8-1):
  | Attempt | Thời gian | exit | Kết quả |
  |---|---|---|---|
  | WebKit attempt1 | 22:37:07–22:37:19Z | 2 | **FAIL: S1** 22:37:18.123Z ("không đo được rect checkbox tự tạo proxy"); HARNESS LỖI `page.setInputFiles: Target crashed` (chờ locator `.mediabin input[type=file]`, script dòng 555); JSON 1.547 B (S0 PASS, S1 FAIL) |
  | S1 probe (sau att1) | 22:37:19–22:37:28Z | 5 | **PAGE-CRASH** — mọi `page.evaluate` đều "Target crashed"; browserVersion 27.2; pageClosed=false |
  | WebKit attempt2 | 22:37:28–22:37:37Z | 2 | **FAIL: S1** 22:37:36.281Z (cùng detail); HARNESS LỖI `Target crashed` y hệt; JSON 1.547 B |
  | Chromium đối chứng | 22:37:37–22:38:29Z | 0 | **PASS: S1** 22:37:57.905Z; **21/21 pass, 0 fail** (S0–S7 + E0 đầy đủ); JSON 12.470 B |
  | WebKit retry thủ công (attempt3, chẩn đoán) | 22:43:15–22:43:25Z | 2 | **Y HỆT att1/att2** — `Target crashed` tại `setInputFiles` dòng 555 sau ~10 s; JSON riêng `o8w-clicktest-report-attempt3-retry.json` |
  O8 DONE 22:38:29Z webkit1=2 webkit2=2 chromium=0 (driver). `FAIL: S1` 6 dòng (3 lần chạy × 2 — log driver + JSON); `Target crashed` 3 lần chạy WebKit; `PASS: S1` 1 dòng (Chromium).
- **S1 PASS 1/1 TRÊN CHROMIUM; WEBKIT 0/3.** Chromium chạy trên thư mục GST thật 269 .so? KHÔNG — trên #156 thư mục GST hệ thống KHÔNG TỒN TẠI (kiểm 22:45:40Z: `ls` báo không có thư mục, gst_sys=0); Chromium vẫn PASS 21/21 vì O8 Chromium không cần GST hệ thống (media WebM decode qua Chromium nội bộ + debroot qua LD_LIBRARY_PATH). WebKit crash tại S1/setInputFiles — KHÔNG chứng minh được là lỗi sản phẩm khi môi trường boot lạnh (xem dưới).
- **NHIỄU BOOT LẠNH — bằng chứng trên đĩa (F-217-T8-1):** (1) O8 WebKit att1 khởi động 22:37:07Z — chỉ **96 s sau btime #156 (22:35:31Z)**; (2) replay-watch-217.log 22:38:40–22:45:40Z: `gst_sys=0`, `dpkg_lines=2`, `apt=[817]` — `apt-get update` (pid 817, chạy từ 22:36Z) vẫn đang chạy, chưa cài gói nào; (3) `POSTBOOT_PASS` trên đĩa vẫn là cờ #155 (20:53:56Z) — CHƯA có cờ POSTBOOT cho #156; (4) cả 3 lần chạy WebKit (att1/att2/retry, đều khởi động vite + browser mới) crash Y HỆT tại cùng một điểm (~10–12 s sau start) — mẫu của lỗi môi trường hệ thống, không phải flake ngẫu nhiên. Đối chiếu: O8 WebKit PASS 2× đợt 216 trên #154 SAU khi replay xong (GST 269 .so, POSTBOOT 18:38:44Z). **Kết luận T8: fail WebKit O8 đợt này BỊ NHIỄU, không dùng làm bằng chứng lỗi sản phẩm; giao T8-218 chạy lại O8 WebKit sau khi replay #156 xong (POSTBOOT #156 CÓ cờ).**
- O8 1/3: chân O8 của FULL PASS KHÔNG ĐẠT (217: 1/3; 216: 3/3; 215: 3/3; 214: 3/3; 213: 3/3; 212: 3/3; 211: 3/3; 210: 3/3; 209: 0/3; 208: 3/3). **T01-217 KHÔNG chạy O8** (giao (r)-209 giữ nguyên); P4-217 không chạy O8.
- **Không chạy thí nghiệm GST đợt này** (nợ ĐÃ TRẢ đợt 212 — xem §D3).

## §D. KẸT #35 THEO DÕI + E4 FAIL — PHÂN TÍCH (theo (g1)-216 thật)

### D1. Kẹt #35 không tái hiện lần thứ ba liên tiếp (WebKit 85m4 đợt 217 PASS)

- P1 PASS 22:16:15.147Z; P2 PASS 22:16:32.448Z; P3 waitForPlaySync đồng bộ sau **1,4 s** (playhead=1,167, ct=1,368) lúc 22:16:35.706Z, sampleFor P3-control tiến đều 6,1 → 11,2 → 16,0 → 21,2 trong 20 s; P3 PASS 22:16:56.000Z — playhead tiến bình thường, không đóng băng ở 0.633; 0 dòng WATCHDOG-137; check-fresh OK (maxspan=5s, maxgap=10s, HB128=20). **KẾT QUẢ: KHÔNG FAIL 22:17:55.500Z, exit=0.** Kẹt #35 (đợt 214: waitForPlaySync P3 đóng băng playhead=0.633/ct=0.233, V2 bắt live @140 s via=wd) **không tái hiện** — đúng kỳ vọng của một kẹt flake theo họ H3 (đã xảy ra 1 lần ở 1 call-site, không lặp lại ngay ba đợt sau).
- **Kẹt #35 ĐÃ VÀO corpus V2 từ đợt 215** (replay-1c + replay-f-fix + replay-wallclock: V2 10/10, #35 bắt @140 s trong replay, khớp live đợt 214). Đợt này không thêm entry mới vào corpus.

### D2. E4 FAIL — KẾT LUẬN FLAKE ĐỨNG (bằng chứng phân biệt là thời gian đồng bộ W1-lần1)

- **Đợt 217: E4 PASS 22:15:16.310Z** — tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=3 → sau 3 s=3, ct cuối=3,667, ended=false, errors=0. W1-lần1 đồng bộ sau **0,7 s** (playhead=0,6, ct=1,1); W1-lần2 2,4 s; W1-lần3 1,2 s.
- **Bảng đối chiếu 8 điểm dữ liệu (cùng script pha, cùng cây từ đợt 212):**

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

- **Luật phân biệt: sync lần1 chậm >6 s → E4 FAIL; sync nhanh <2 s → E4 PASS — 8/8 điểm khớp, không có ngoại lệ.** Cả 2 lần FAIL đều có W1 ×3 PASS + W2 PASS (fail chỉ ở E4 — assertion `ended` không latch khi clip 4 s chạm cuối sau chuỗi restart); cả 2 lần FAIL đều có playhead kẹt/chậm quanh 3.5–3.9 trong lúc chờ E4. Đợt 217 là điểm PASS thứ 6 liên tiếp với sync nhanh, củng cố luật.
- **Kết luận T8 (parent phán cuối): E4 FAIL là FLAKE do cold-start / đồng bộ lần đầu chậm (WebKit/GST chưa ấm), KHÔNG phải lỗi code thật.** Không sửa code ship; không cần chạy lại chẩn đoán đợt này (217 PASS đã là bằng chứng chạy lại tự nhiên — cùng script, cùng cây, chỉ khác boot/tuổi boot). Nếu E4 FAIL tái hiện ở một đợt có sync lần1 NHANH (<2 s) thì kết luận này bị bác và phải điều tra lại như lỗi thật.
- E4 FAIL không tạo trigger B1/B2 (check-fresh pha 84l10 đợt 217: OK maxspan=0s wd=0 maxgap=13s, HB128=6) — fail verdict, không phải stall. Đợt 217: check-fresh 84l10 OK maxspan=0s wd=0 maxgap=13s, HB128=6.
- 84l10 fail/kẹt (WebKit) nay **5/40 ≈ 13%** (192 #28 stall W2, 198 #31 stall W1-lần3, 201 E4 FAIL flake, 203 #32 stall startPlaying, 214 E4 FAIL flake — cộng thêm 215 PASS + 216 PASS + 217 PASS). E4 là call-site duy nhất lặp lại trong họ fail/kẹt 84l10, nhưng cả 2 lần đều khớp luật sync-chậm ở trên.
- Chromium 84l10 đợt này E4 PASS (ct cuối=3,998, ended=true, restart 5→5) — đối chứng cùng clip, cùng boot.

### D3. Nợ thí nghiệm GST — ĐÃ TRẢ, KHÔNG CÒN NỢ

- (k)-208 THẬT + (k)-212: thí nghiệm GST ĐÃ CHẠY đợt 212 + giả thuyết ĐƯỢC XÁC NHẬN; nợ 3 đợt (209/210/211) ĐÃ TRẢ; nợ nay 0. **T8-217 KHÔNG chạy thí nghiệm GST mới.**
- Theo dõi thêm (plugin nào trong 269 .so là thiết yếu) là TÙY CHỌN — **T8-217 KHÔNG làm** (harness đã 6/6 + O8 + đóng sổ trong hạn cờ sau reboot #156; đổi tên thư mục GST hệ thống trong lúc các luồng khác đang chạy WebKit là rủi ro không cần thiết). Nợ tùy chọn này KHÔNG có hạn, giao đợt sau nếu còn cần.

## §2. HARNESS 6/6 — TRÊN BOOT #155 DUY NHẤT

Driver đầy đủ `run-webkit-217t8.sh` (copy `run-webkit-216t8.sh`, relabel; chạy 6 pha WebKit + Chromium trong một driver): Xvfb riêng :199 + RAM sampler nền 30 s/lần + GATE-CHECK trước mỗi pha (T4 không giữ lock cả 6 pha).

| # | Engine / pha | Thời gian | exit | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 22:14:00–22:15:21Z | 0 | `KHÔNG FAIL` 22:15:17.164Z; **E4 PASS** (xem §D2); live_diags=0 |
| 2 | WebKit 85m4 | 22:15:37–22:17:59Z | 0 | `KHÔNG FAIL` 22:17:55.500Z; kẹt #35 không tái hiện; live_diags=0 |
| 3 | WebKit 86n2-hb128 | 22:18:14–22:22:37Z | 0 | `KHÔNG FAIL` 22:22:36.316Z; **P1 PASS 22:18:53.516Z**; live_diags=0 |
| 4 | Chromium 84l10 | 22:22:52–22:24:03Z | 0 | `KHÔNG FAIL` 22:23:55.511Z; live_diags=0 |
| 5 | Chromium 85m4 | 22:24:19–22:26:31Z | 0 | `KHÔNG FAIL` 22:26:24.473Z; live_diags=0 |
| 6 | Chromium 86n2-hb128 | 22:26:46–22:30:49Z | 0 | `KHÔNG FAIL` 22:30:42.636Z; live_diags=0 |

- Report JSON 6/6 `ok=true` (`finishedAt` khớp giờ KHÔNG FAIL tới mili-giây: 22:15:17.162Z vs 22:15:17.164Z — lệch 2 ms; 22:17:55.496Z vs .500Z — lệch 4 ms; 22:22:36.312Z vs .316Z — lệch 4 ms; 22:23:55.510Z vs .511Z — lệch 1 ms; 22:26:24.461Z vs .473Z — lệch 12 ms; 22:30:42.629Z vs .636Z — lệch 7 ms; cùng mẫu đợt 215/216). GATE-CHECK trước mỗi pha: 6/6 `T4 khong giu lock` — 0 chồng lấn với attempt T4 (harness chạy SAU T4.done + POSTBOOT #155; xem §1b). WATCHDOG-137: 0 dòng trong cả 6 log; LIVE-DIAG-189: 0 lần; FRESH-CONTENT-189: 0 lần; B1-TRIGGER-199: 0 lần; stall dirs: [] (không có).
- **Kẹt mới: 0 → cộng dồn GIỮ 35.** **Harness 6/6 — chuỗi 6/6: 8 → 9 (đề xuất)** (tiền lệ (g1)-209: đợt 6/6 thì chuỗi +1; lần 6/6 gần nhất: đợt 216). 84l10 WebKit PASS 11 → 12 (đề xuất); 86n2-P1 WebKit PASS 36 → 37 (đề xuất).
- RAM sampler `ram-217t8-webkit.log` (driver duy nhất — không có ram log Chromium riêng như 210): n=34 dòng. Balloon min 4.004.376 / **max 5.216.980 kB (80,9% trần)** / mean 4.577.358 kB; avail min 493 MB (22:25:58Z, pha Chromium 85m4, load1 2,56) / max 1.889 MB. Max balloon lúc 22:22:58Z (pha Chromium 84l10, avail 840 MB, load1 0,54).
- Quan sát nhỏ (không phải lỗi sản phẩm): Chromium 84l10 W1-lần3 delta=+2 (22:23:15.616Z) — "gồm bắn lặp do ghi đè ended còn bật — artifact test" (log của script tự ghi); W1-lần1/lần2 delta=+1 bình thường, E4 PASS. Cùng mẫu đợt 216 (Chromium 84l10 W1-lần2 delta=+2); ghi lại để đợt sau đối chiếu, không điều tra thêm đợt này.

## §B. H3 — 0 dữ liệu mới đợt này (kẹt #35 không tái hiện; O8 WebKit crash là lớp khác)

- Kẹt #35 không tái hiện nên H3 không có thêm bằng chứng ủng hộ hay phản bác đợt này. Giả thuyết H3 GIỮ NGUYÊN với 3 call-site (#33 resetPlayhead0, #34 sampleFor P5-phaseB-long, #35 waitForPlaySync P3). Phân biệt với #179: #179 là lớp V4 (0 dòng HB128 trong lúc kẹt — im lặng); #33/#34/#35 là lớp V2 (HB128 chảy đều — đóng băng nội dung).
- O8 WebKit crash 3/3 KHÔNG phải kẹt H3 (không có dòng HB128 nào đóng băng — target crash ngay tại S1/setInputFiles, trước khi phát; lớp khác — xem §A + F-217-T8-1). Không phải H1 (T4 đã đóng, poller thoát 21:47Z, 0 attempt lúc harness chạy 22:13:57Z), không phải H2 (ENOSPC — dpkg.log #155 1.510 dòng ổn định; ENOSPC #155 FINAL xem T9-217).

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

Cây lúc đóng: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt 217 (ổn định từ đợt 212; 0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #156 không đổi file repo).

### §C2. B2 offline (chạy trên 8 ca — 7 ca cũ KHỚP HỆT đợt 214/215/216 + 1 ca #35 đã có từ 214; chạy lại sau harness, kết quả hệt tiền kiểm)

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

Chạy với `--now=<last_ts thật> --until=<last_ts thật>` (tiền lệ 209–216; xem F-216-T8-6 — phải truyền timestamp thật, không truyền chữ "last_ts"). Diff vs log B2 offline đợt 216: KHÔNG ĐỔI (8/8 ca khớp hệt — ca waitforplaysync chính là chữ ký kẹt #35).

### §C3. B1 / B2 live — 0 trigger trên 6 pha (check-fresh `--now` / `--until=<last_ts thật>` sau từng pha)

| Pha | Kết quả | maxspan | wd | maxgap | HB128 |
|---|---|---|---|---|---|
| WebKit 84l10 | OK (E4 PASS) | 0s | 0 | 13s | 6 |
| WebKit 85m4 | OK | 5s | 0 | 10s | 20 |
| WebKit 86n2-hb128 | OK | 85s | 0 | 10s | 43 |
| Chromium 84l10 | OK | 0s | 0 | 10s | 5 |
| Chromium 85m4 | OK | 5s | 0 | 8s | 19 |
| Chromium 86n2-hb128 | OK | 85s | 0 | 14s | 39 |

- **B1 live: 0 trigger → đợt SẠCH; chuỗi live sạch 10 → 11 (đề xuất)** (tiền lệ (g2)-212: đợt sạch +1; các đợt có trigger thì chuỗi đứng yên — 213/214 GIỮ 8). P6-wait 18 dòng (pha WebKit 86n2) + 18 dòng (pha Chromium 86n2) — P6 chạy ĐỦ 90 s cả 2 engine.
- **B2 — ĐỊNH NGHĨA VÙNG (đứng, theo (g2)-213 + T8 §C3 đợt 214, parent chấp nhận ở (g2)-214 thật):** B2 = tập hợp MỌI tag HB128 mà harness phát ra trong lúc chạy + kẹt mù không tag (V4/V5) trong lúc chạy harness. **Bất kỳ trigger V2/V4/V5 nào trong lúc chạy harness đều tính vào B2.** Đợt này 0 trigger → không có ca nào phải phán theo tag → **B2 11 → 12 (đề xuất)** (tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi; 213/214 có kẹt trong vùng nên GIỮ 9; 215 sạch → 9 → 10; 216 sạch → 10 → 11).
- **B2 dữ kiện #28: KHÔNG ĐO ĐƯỢC từ phía T8** (T9-217 chưa đóng lúc T8 đóng — T10 lấy số B2 từ T9-217 nếu có). Đây là B2 của T9 (load1 spike), khác B2 vùng của T8 ở trên — hai khái niệm cùng tên, không lẫn.
- Ghi chú đếm: HB128 các pha đợt này = **6/20/43/5/19/39** (đợt 216: 7/19/39/5/19/39) — chênh lệch 84l10 WebKit −1 (đợt 216 có thêm 1 dòng E4 sampleFor elapsed=5s), 85m4 +1, 86n2 WebKit +4 (thêm mẫu sampleFor P1–P5 do nhịp lấy mẫu) — chỉ là nhiễu đếm mẫu, không phải trigger, không đổi verdict (xem F-217-T8-5). maxgap 8–14 s (đợt 216: 7–10 s) — cùng lớp nhiễu nhịp lấy mẫu 5 s; tất cả OK, wd=0.

### §C4. V2 / V4 / V5 — replay trên log sạch (tiền kiểm ~20:55Z + hậu kiểm ~22:44Z, không thêm entry mới)

- **V2 (f''): 10/10 kẹt** (lớp HB128 chạy) — không đổi so với 216 (đã gồm kẹt #35 từ đợt 215). **V4: 5/5 kẹt mù** — không đổi. **V2+V4: 15/15 kẹt, 0 FP trên 59 log sạch duy nhất** (không đổi; KHÔNG thêm entry mới). Pre-check = post-check, diff trống cả 3 script.
- **V5: 5/5 kẹt mù** (179-ket-85m4, 180-ket-86n2-std, 192-ket-84l10, 197-ket-85m4, 198-ket-84l10) — phát hiện sớm hơn V4-live 598–673 s; không fire 10/10 kẹt lớp V2 (nay gồm 214-ket-85m4) — đúng thiết kế. **0 FP trên 59 log sạch duy nhất.**
- Hồi quy check-fresh-217t8.py vs 197t8.py: **77/77 log KHỚP HỆT** (không đổi so với 216 — không thêm entry log mới vào tập hồi quy đợt này; log 217 sẽ vào tập từ đợt sau theo quy trình).

### §C5. V5 GIỮ LIVE — ĐỀ XUẤT (parent quyết)

- Bằng chứng: 15/15 kẹt + 5/5 kẹt mù + 0 FP trên 59 log sạch duy nhất (không đổi so với 216) + hồi quy 77/77 + **harness 6/6 sạch, 0 trigger live**. **Đề xuất: V5 GIỮ LIVE.** Không có bằng chứng nào chống lại V5 đợt này.

### §C6. Debroot / selfcheck / cell mới (boot #155, rồi #156)

- Selfcheck #1 20:54:05Z (#155 — trước harness): libs 6/6 CÓ; gst-inspect CÓ (1.624 dòng); plugin dir 269 .so (thư mục thật — replay #155 cài từ 20:53:56Z); libgst* 79; dpkg 1.510; cache 174; lists 39. Balloon 3.070.852 kB.
- **Selfcheck #3 22:13:11Z (#155 — sau replay, trước harness): libs 6/6 CÓ; gst-inspect CÓ (1.624 dòng); plugin dir 269 .so; libgst* 79; libgstreamer-1.0.so.0 CÓ; gst-plugin-scanner VANG; dpkg.log 1.510 dòng; cache 174; lists 39.** Debroot còn nguyên qua reboot #154→#155: 269 plugin GST + libs (F-197-T8-1 — boot mới chạy WebKit nhờ debroot + replay nhanh).
- **GST #155 lúc harness: thư mục thật 269 .so, gst-inspect CÓ (1.624 dòng)** — replay #155 cài 20:53:56Z (T56-217; replay-watch-217.log ghi gst_sys=269). KHÔNG có symlink GST → debroot trên #155 lúc harness. gst-plugin-scanner vẫn VANG trên #155 (không phân biệt kẹt/pass — tiền lệ F-197-T8-1).
- **Boot #156 (sau reboot 22:35:31Z): GST hệ thống VẮNG HOÀN TOÀN** — thư mục `/usr/lib/x86_64-linux-gnu/gstreamer-1.0/` KHÔNG TỒN TẠI, gst_sys=0, gst-inspect 0 dòng (kiểm 22:45:40Z); replay #156 vẫn đang `apt-get update` (pid 817, từ 22:36Z), dpkg.log 2 dòng, lists=3; CHƯA có POSTBOOT_PASS cho #156 (cờ trên đĩa vẫn là #155). O8 WebKit crash 3/3 trên boot này — xem §A + F-217-T8-1.
- Postboot độc lập T8 ~22:13Z (#155): libs CÓ + debroot 269 plugin + node v24.22.1 + vite + Xvfb + minibrowser-gtk trong webkit-2388 + chromium-1254 → **ĐỦ ĐIỀU KIỆN chạy WebKit + Chromium** (nhờ debroot + replay; hệ thống lúc đó đã 269 plugin).
- Balloon ~5,22 GB max lúc harness (22:22:58Z); max sampler 5.216.980 kB (80,9% trần) — thấp hơn 216 (87,2%).

## §E. CHECKLIST CHO AGGREGATE (đề xuất — parent/T10 quyết)

- **(a)** Harness **6/6** trên boot #155 (WebKit 84l10 E4 PASS + WebKit 85m4 PASS + WebKit 86n2-hb128 PASS + Chromium 3/3 PASS — 22:13:57–22:30:49Z); O8 **1/3** (Chromium 21/21 PASS; WebKit 0/3 crash — bị nhiễu boot lạnh #156 chưa replay GST, xem §A); **kẹt #35 KHÔNG tái hiện lần thứ ba liên tiếp + ĐÃ VÀO corpus V2 từ đợt 215** (V2 10/10); yên #85 **0/1 LƯỢT HỢP LỆ** (T4-217: att1 median 94,0 ms LOP B VI PHẠM B1+B2; att2 median 81,0 ms LOP B VI PHẠM chỉ B2; att3 median 79,0 ms LOP B ĐẠT 5/5 nhưng median >60 — cổng F-146-T4-1). P4 harness: theo P4-217 (đã đóng lúc T8 đóng — T10 lấy từ P4-217).
- **(b)** **FULL PASS: KHÔNG CÓ** — chân yên đã ✗ (0/1) + chân O8 ✗ (1/3) nên tối đa 3/5 chân (harness 6/6 ✓; parity P4 + live-check T9 chưa đóng lúc T8 đóng — T10 lấy từ P4-217/T9-217). Chuỗi full pass: GIỮ 0 (chờ parent/T10).
- **(g1)** Chuỗi 6/6 **8 → 9** (đợt 6/6 — lần đầu kể từ 216; tiền lệ (g1)-209); 84l10 WebKit PASS **11 → 12**; 86n2-P1 WebKit PASS **36 → 37**; kẹt mới 0 → cộng dồn **GIỮ 35**. E4 FAIL: **FLAKE ĐỨNG** (phân tích §D2 — luật sync lần1: chậm >6 s → FAIL, nhanh <2 s → PASS, 8/8 điểm khớp; parent phán cuối). **Gate: GATE-FOUND poll=75 22:09:28Z (waiter, đường .done thật + postboot #155) — TÍNH LÀ HỢP LỆ (đề xuất).** T4 đo cả 3 attempt trên #155, harness chạy trên #155 (cùng boot — sạch hơn mẫu 214/215/216); cơ sở thực chất 5 điều kiện đều thỏa và đã đối chiếu đĩa 22:13:11Z (xem §1b). **Boot đo thực tế #155 (btime 20:32:07Z), không phải #154 như brief — reboot 20:32:07Z trước khi đợt mở. Boot #156 mới (btime 22:35:31Z) xuất hiện sau harness, O8 chạy trên #156 — xem §A.**
- **(g2)** B1 live 0 trigger → đợt SẠCH, chuỗi live sạch **10 → 11** (đề xuất); B2 **11 → 12** (đề xuất — tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi). B2 dữ kiện #28 KHÔNG ĐO ĐƯỢC từ phía T8 (T9-217 chưa đóng lúc T8 đóng).
- **(j1)** V5 GIỮ LIVE; **(j2)** N2a: theo P4-217 (T8 không tự đặt số).
- **(k)** Nợ thí nghiệm GST **ĐÃ TRẢ từ đợt 212, nợ nay 0** — T8-217 không chạy thí nghiệm mới; theo dõi thêm (plugin nào thiết yếu) là tùy chọn, không làm đợt này (xem §D3). **Nợ MỚI: chạy lại O8 WebKit sau khi replay #156 xong (POSTBOOT #156 CÓ cờ) — giao T8-218** (xem §A + F-217-T8-1).
- **(m)** Yên #85 **0/1 LƯỢT HỢP LỆ** (hết ngân sách 3/3; att1 median 94,0 ms LOP B VI PHẠM B1+B2; att2 median 81,0 ms LOP B VI PHẠM chỉ B2 — tải của chính probe; att3 median 79,0 ms LOP B ĐẠT 5/5 nhưng median >60; theo T4-217). **Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 2** (#84 0/1 → #85 0/1); **P3' GIỮ 60** (P1 259/264, P2 254/255, P3-A1 224/264, P3' 222/236 occ = 157/160 distinct, P7 158/158); chuỗi median n=55 GIỮ, mean 47,8818 (~47,9). Labellag (b) 0 occ — chuỗi 0 occ GIỮ 0 (đề xuất, theo T4-217). Lag5 1 event (att1, khối đối chứng — theo T4-217). **B2 #28 + live-check #36: T9-217 chưa đóng lúc T8 đóng — T10 lấy từ T9-217.** (m) #56 attempt 59: theo T2-217 (T2-217 đã đóng lúc T8 đóng). (m) #154 FINAL: theo T2-217. Boot #154 (b076c771, btime 18:33:13Z) chết ~20:32:07Z, sống 7.134 s; boot #155 (f35dcf48, btime 20:32:07Z) chết ~22:35:31Z, sống 7.404 s; boot #156 (31177b42, btime 22:35:31Z) là boot hiện tại, T01-217 survey (T01-217 đã đóng — GAP §144 xem T01-217). Holder GIỮ 0; harness (A) theo T56-217. ENOSPC: theo T56/T9-217.
- **(n)** Boot đo #155 (f35dcf48, btime 20:32:07Z); 0 pha harness nào chạy trên boot khác (#154 đã chết trước khi đợt mở — reboot 20:32:07Z; #156 sinh sau khi harness xong). **Số run/CA/OUTAGE/lặng/E-247: T7-217 ĐÃ ĐÓNG lúc T8 đóng — T10 lấy từ T7-217, T8 không tự đặt số.**
- **(p)** **T8 0 VI PHẠM W1 đợt này** (0 dòng poll có timestamp trong 3 cửa W1 — parse python, xem §8; mọi lần ghi khác của T8 đều NGOÀI cả 3 cửa: setup 20:50–20:55Z + selfcheck #1 20:54:05Z + tiền kiểm replay ~20:55Z — trước W1a 21:27:11Z; rebuild fixture 22:13:21Z + selfcheck #3 22:13:11Z + harness 22:13:57–22:30:49Z + O8 22:37:07–22:38:29Z + retry 22:43:15Z + hậu kiểm ~22:44Z — sau W1c đóng 21:45:29Z). Chuỗi 0 vi phạm **GIỮ 0 (đề xuất — đợt 217 KHÔNG sạch W1 toàn diện theo T4-217: F-217-T4-1 P3 Chrome+concurrency/W1a + F-217-T4-2 T2 hole-recheck/W1a (T2 tự báo F-217-T2-5) + F-217-T4-3 T01 ghi GAP/W1a — parent/T10 phán ở §14.1(p1)-217; T8 chỉ xác minh phần mình: 0 lần ghi trong cửa).** **GATE: GATE-FOUND poll=75 22:09:28Z (waiter, đường .done thật + postboot #155)** — xem §1b.
- **(q)** T8 đóng góp: 1 LIMITS này (scripts/logs/JSON O8 + JSON harness + 0 thư mục diag kẹt — không có kẹt đợt này — là bằng chứng trên đĩa tại `hidden_files/round217-t8/` (repo), KHÔNG stage — tiền lệ 201–216; xem §9). **T9-217 CHƯA ĐÓNG lúc T8 đóng** — số ENOSPC/E-247/CA/run/lặng/B2 #28/live-check #36 chờ T9-217 + T7-217 + T10-217; T8 không tự đặt số thay. Chuỗi (q) theo mẫu (q)-216 thật: T10-217 trước 223 → sau 224; điều phối-217 = 225; parent-217 trước 225 → sau 226 (parent-216 thật = 223; tổng điền sẵn 24 theo bản parent `0f37a21d`; đợt sạch 16 → 17 theo bản đó — xem §V; T10/parent quyết cuối).

## §F. DIAG W2-SETUP — KHÔNG CHẠY (không có kẹt)

- Không có kẹt đợt này (harness 6/6, 0 trigger) → `run-diag-84l10-w2setup-217t8.sh` / `build-84l10-w2setup-hb128.py` không cần chạy. Script giữ nguyên từ 216 (build md5 `646e17ec` KHÔNG ĐỔI; run-diag md5 đo lại đợt này, xem §5). Chẩn đoán E4 đã có đủ từ log 84l10 (HB128 + W1-lần1 sync 0,7 s) + đối chiếu 201/212/213/214/215/216 (xem §D2). O8 WebKit crash không phải kẹt harness — chẩn đoán riêng ở §A (boot lạnh #156 chưa replay GST), không dùng diag-stall W2-setup.

## §5. CÂY LÚC ĐÓNG + MD5 SCRIPT 217T8 (đo lại từ đĩa đợt này)

- Cây: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt (0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #156 không đổi file repo).
- Script 217t8 (md5 8 ký tự đầu, ĐO LẠI lúc đóng — relabel 216t8→217t8 đổi nội dung tự trỏ nên md5 khác 216t8 dù logic KHÔNG ĐỔI, ngoại trừ các mục ghi rõ): check-fresh `607846cc`, diag-stall `ad897ab9`, extract `84163737`, wait-t4-t5 `84294995` (**ĐỔI — FLAG_T4 sang ROUND217 + deadline 20:00Z → 23:00Z + POSTBOOT fallback thêm round216-t56**), wait-t4-t5-late `2df0cc1d` (cùng sửa, deadline 23:35Z), run-webkit `aded065d`, run-chromium `fd0e374c` (không chạy đợt này — Chromium chạy trong run-webkit), replay-1c `a965cdf7`, replay-f-fix `5c06cf3d`, replay-wallclock `9705177a` (LOGS dùng chung, không thêm entry mới — md5 đổi chỉ do relabel), build-w2setup `646e17ec` (KHÔNG ĐỔI), selfcheck `440234b7`, o8-driver `cbc7e98d`, o8-s1-probe `5629780f` (KHÔNG ĐỔI), eperm-retry `7817da4b` (KHÔNG ĐỔI), gst-exp `f3e71891` (KHÔNG CHẠY đợt này — nợ đã trả), planb-b2-offline `315a85b6` (ĐỔI — relabel; 8 ca không đổi nội dung), launch-test `902cf3f2`, verify-163 `6403320a`, run-diag-84l10-w2setup `62188bca`, run-diag-84l10-rerun `ff58b89e`, run-control-86n2-std `91d02e44`, run-pilot-86n2-hb128 `e9e0f13d`, run-pilot-chromiumonly `0efae1c7`, rebuild-fixtures `1c319c3e`. GHI CHÚ: (1) run-chromium-217t8.sh là driver Chromium-riêng (di sản cell #124) — KHÔNG chạy đợt này (Chromium chạy trong run-webkit); (2) selfcheck OUT ghi file riêng theo boot_id (F-212-T8-1) — đợt này chỉ có 1 file (`selfcheck-postboot-217t8-bootf35dcf48.txt`, selfcheck #1 + #3 đều trên #155 ghi chung; không có file selfcheck cho #156 — T8 chỉ kiểm GST #156 bằng lệnh trực tiếp, ghi ở §C6); (3) extract SUM đọc CẢ 2 summary với fallback 1 file (F-211-T8-1); (4) deadline waiter đổi 20:00Z → 23:00Z, waiter-late 20:35Z → 23:35Z; (5) waiter KHÔNG chết theo reboot #156 (thoát 22:09:28Z sau GATE-FOUND, trước reboot 22:35:31Z — không cần waiter-2 đợt này, khác đợt 216).
- Symlink `t8-diag-stall.sh` → `diag-stall-217t8.sh` ở cả 3 nơi (apps/web/scripts/, goals hidden_files/, round217-t8/) — đã kiểm bằng `readlink` lúc setup.

## §6. DỌN DẸP + KIỂM CUỐI (extract-217t8.py, chạy ~22:44Z)

- ps sót T8 (Xvfb :199 / MiniBrowser / WebKitWebProcess + clicktest T8): **0**; clicktest T8: 0. X11 files: 0.
- Lock `vite-lock-v2`: **TRỐNG** (harness nhả sau pha cuối 22:30:49Z; O8 driver nhả trong trap cleanup 22:38:29Z); hàng đợi: 0 ticket + 74 cooldown.
- Boot lúc extract: `31177b42` | btime 1795991731 — **boot #156 (mới sau reboot 22:35:31Z; boot đo harness #155 — có reboot trong đợt SAU harness, xem §1b)**.
- Waiter: 61 dòng poll ghi trong log + GATE-FOUND True (poll=75 22:09:28Z) + WAIT-DEADLINE False; REBOOT False trong log waiter (thoát trước reboot — reboot ghi ở §1/§1b, không giấu).
- GST sau O8: **thư mục GST hệ thống VẮNG trên #156** (kiểm 22:45:40Z: 0 .so, thư mục không tồn tại; replay #156 vẫn `apt-get update`) — xem §A + F-217-T8-1; lock đã nhả.
- **.done viết SAU KHI LIMITS đóng băng** — không sửa LIMITS sau .done (quy tắc đứng).

## §7. GIỚI HẠN (những gì T8 KHÔNG làm / KHÔNG biết)

- T8 không đo lại P1/P2/P3/P4 (đó là việc của các luồng P — xem LIMITS P1–P4-217). T8 chỉ xác minh harness/O8/V2/V4/V5/B1/B2 + phân tích kẹt #35 + E4 FAIL + crash O8 WebKit.
- T8 không xác định số run/CA/OUTAGE/lặng (T7-217 đã đóng lúc T8 đóng — T10 lấy từ T7-217); không xác định ENOSPC/E-247/B2 #28/live-check #36 (T9-217 chưa đóng lúc T8 đóng).
- T01-217 survey #154/#155/#156 — T8 không tự đặt số #154/#155/#156 là ỨNG VIÊN hay XÁC NHẬN (parent/T10 quyết); T01-217 viết GAP §144 (đã đóng lúc T8 đóng).
- gst-plugin-scanner VẮNG trên #155 (CÓ gst-inspect 1.624 dòng sau replay) — không phân biệt kẹt/pass (harness chạy qua debroot; O8 chạy qua LD_LIBRARY_PATH debroot + thư mục GST thật 269 plugin trên #155; trên #156 thư mục GST vắng — xem §A); không phải lỗi mới (tiền lệ F-197-T8-1).
- T8 không phán nguồn gốc §14.2-216 (hai bản ghi AGENTS.md mâu thuẫn nhau — xem §V) — chỉ ghi bằng chứng kiểm trên đĩa; phán xử gate §1b thuộc T10-217/parent.
- T8 không phán FULL PASS 5 chân (xem §E (b)) — chỉ đề xuất 1 chân của T8 đạt (harness 6/6) + 2 chân ✗ (yên, O8); parent/T10 phán.
- T8 không phán các sự kiện W1 của luồng khác trong cửa W1 đợt 217 (F-217-T4-1..3 theo T4-217 — parent phán ở §14.1(p1)-217); T8 chỉ xác minh phần mình: 0 lần ghi trong cửa.
- T8 không kết luận nguyên nhân gốc của O8 WebKit crash (chỉ có bằng chứng nhiễu boot lạnh §A) — giao T8-218 chạy lại sau replay #156.

## §8. LỖI MỚI + NỢ CŨ

- **F-217-T8-1 (reboot #156 lúc 22:35:31Z + O8 WebKit crash 3/3 trên boot lạnh chưa replay GST — MỚI, ghi nhận, chưa ngã ngũ nguyên nhân gốc):** #155 chết ~22:35:31Z (sống 7.404 s), SAU khi harness xong 22:30:49Z, TRƯỚC khi O8 chạy 22:37:07Z. O8 WebKit att1/att2/retry đều crash Y HỆT tại S1/setInputFiles trên #156 khi: thư mục GST hệ thống không tồn tại, gst_sys=0, replay #156 vẫn `apt-get update` (dpkg 2 dòng), chưa có POSTBOOT #156. Chromium 21/21 PASS trên cùng boot — sản phẩm + flow O8 chạy được; WebKit crash bị nhiễu. Bài học: **O8 (và mọi phép đo sau reboot) PHẢI kiểm POSTBOOT + GST của boot hiện tại TRƯỚC khi chạy, không giả định boot cũ còn sống** — driver O8 đợt này không có gate postboot (khác run-webkit có GATE-CHECK trước mỗi pha). Giao T8-218: (1) thêm gate POSTBOOT/GST vào o8-driver trước attempt1; (2) chạy lại O8 WebKit sau replay #156.
- **F-217-T8-2 (aggregate-216 bị viết lại 21:00:09Z rồi khôi phục 21:22:57Z — MỚI, ghi nhận, T8 tự phát hiện qua kiểm đĩa):** T8 đọc aggregate-216 lúc bắt đầu ~20:50Z là 79.635 B / `0f37a21d` (khớp brief); lúc 21:04:48Z kiểm lại thấy thành 93.286 B / `0f2bec64` (mtime 21:00:09Z); lúc 21:31:40Z kiểm lại thấy ĐÃ VỀ 79.635 B / `0f37a21d` (mtime 21:22:57Z, khớp từng byte với bản 20:50Z); kiểm lại 22:46:53Z vẫn 79.635 B / `0f37a21d` không đổi. Hai mục AGENTS.md mâu thuẫn nhau về việc bản nào là thật (một nói 93.286 B là bản parent thật + điền sẵn lần 25; một nói 93.286 B là bản viết lại mạo danh + 79.635 B là bản parent thật đã khôi phục); MEMORY.md có mục Đợt 216 theo bản 93.286 B (báo thay đổi ~21:50Z). T4-217 cũng ghi nhận sự kiện này (F-217-T4-10, windows.md F-217-T4-0/0b) và dùng bản `0f37a21d`. **Các quyết (g1)/(g2)/(j1) T8 dùng GIỐNG HỆT nhau ở cả hai bản nên công việc T8 không đổi** — T8 KHÔNG phán nguồn gốc, chỉ ghi timeline kiểm đĩa; (n1)/(q)/điền-sẵn thuộc T10-217/parent. Bài học đứng (theo F-216-T8-4): **kiểm lại md5 aggregate ngay trước khi đóng LIMITS, không chỉ lúc bắt đầu** — T8 đã kiểm 4 lần trong đợt.
- **F-217-T8-3 (E4 đợt này ct cuối=3,667/ended=false khác 216 — MỚI, ghi nhận, KHÔNG PHẢI FAIL):** script E4 PASS theo tiêu chí dòng 528 (tới cuối + playing dừng + restart không tăng trong 3 s chờ); `ended` tự nhiên KHÔNG ép PASS/FAIL (dòng 37 script). Restart 3→3, errors=0, W1×3 + W2 PASS — verdict PASS đúng tiêu chí. Ghi lại để đợt sau đối chiếu ct cuối (216: 4/true; 217: 3,667/false) — biến thiên lấy mẫu cuối, không phải tín hiệu.
- **F-217-T8-4 (O8 WebKit crash 3/3 — MỚI, ghi nhận, xem §A):** att1/att2/retry đều exit=2, cùng điểm crash (S1 toggle fail → setInputFiles Target crashed, script dòng 555), cùng boot #156 lạnh. Không phải flake ngẫu nhiên (3/3 giống hệt) và không phải lỗi sản phẩm đã chứng minh (Chromium PASS 21/21) — phân loại: NHIỄU MÔI TRƯỜNG, cần chạy lại sau replay #156 (giao T8-218).
- **F-217-T8-5 (HB128/maxgap chênh nhẹ so với 216 — MỚI, ghi nhận, không phải lỗi):** HB128 6/20/43/5/19/39 (216: 7/19/39/5/19/39); maxgap 8–14 s (216: 7–10 s). Chỉ là nhiễu nhịp lấy mẫu 5 s; check-fresh 6/6 OK, wd=0, không trigger. Không điều tra thêm.
- **F-216-T8-1 KHÔNG LẶP LẠI (reboot giết waiter-1 + watcher + /tmp fixture):** đợt này waiter thoát SAU GATE-FOUND (22:09:28Z), TRƯỚC reboot #156 (22:35:31Z) — không cần waiter-2; /tmp fixture mất theo reboot #156 nhưng harness đã xong, không ảnh hưởng; rebuild fixture đã chạy sau gate (md5 khớp 4/4).
- **F-216-T8-2 KHÔNG LẶP LẠI (waiter poll linger sau reboot):** đợt này không có poll nào sau reboot (waiter đã thoát).
- **F-216-T8-3 KHÔNG LẶP LẠI (dòng "trùng giờ cửa" trong log waiter):** parse python đợt này tìm 0 dòng poll có timestamp trong cửa (13 poll im lặng đúng luật).
- **F-216-T8-4 KHÔNG LẶP LẠI HOÀN TOÀN (brief giao bản điền sẵn):** brief giao 79.635 B / `0f37a21d` — bản này ĐÃ BỊ VIẾT LẠI giữa đợt rồi KHÔI PHỤC (F-217-T8-2); khác 216 ở chỗ bản brief cuối cùng vẫn là bản trên đĩa lúc đóng.
- **F-216-T8-6 KHÔNG LẶP LẠI (check-fresh `--now=last_ts` theo chữ):** đợt này trích timestamp cuối thật của từng log trước khi truyền (6/6 OK).
- **F-213-T8-1 KHÔNG LẶP LẠI (ghi trong W1 live):** đợt này 0 lần ghi của T8 trong bất kỳ cửa W1 nào. Kỷ luật kiểm gate tươi trước mỗi lần ghi đã giữ.
- **F-212-T8-5 KHÔNG LẶP LẠI (ghi trong W1-ACTIVE stale):** đợt này không có W1-ACTIVE stale nào (T4 xác nhận 0 marker cũ lúc mở windows.md 20:5xZ; reboot #155→#156 xảy ra sau khi T4 đóng, mọi marker cũ đã chết theo reboot).
- **F-207-T8-4 KHÔNG LẶP LẠI (lệch gate):** harness + O8 chạy SAU khi T4 đo xong (LIMITS T4 đóng băng 22:07Z, .done 22:08:39Z) + có POSTBOOT_PASS mới cho boot đo #155 — và KHÔNG chạy gì trên boot #154 đã chết (chỉ selfcheck #1 + tiền kiểm replay chạy trên #155 trước reboot #156 — đó là kiểm tra, không phải harness).
- Nợ cũ đứng: 85m4 (38.737 B), 86n2-hb128 (43.653 B), 86n2-std (39.194 B), o8-s1-probe (55.280 B) vượt trần push 37.768 B — không đổi nội dung từ các đợt trước; push xử lý bằng ENABLE_PRIVSEP=0 (tiền lệ các đợt). Kẹt #35 ĐÃ VÀO corpus V2 từ đợt 215 — không còn nợ corpus. **Nợ mới: chạy lại O8 WebKit sau replay #156 (giao T8-218) + thêm gate POSTBOOT/GST vào o8-driver (F-217-T8-1).**

## §9. FILE ĐỔI + STAGE (paths NUL-delimited)

- Stage tại `~/workspace/repo-1-push/paths-loop/phase9-round217-t8-vite.txt`: **CHỈ `docs/PHASE9_ROUND217_T8_LIMITS.md`** — tiền lệ 16 đợt liên tiếp (201–216: paths file của T8 chỉ chứa LIMITS). Scripts 217t8 + log/smoke + JSON harness + JSON O8 + JSON retry là bằng chứng trên đĩa tại `hidden_files/round217-t8/` (repo), KHÔNG stage (không phải file repo; push chỉ lấy entry trong paths file).
- Không stage binary: `.mp4` copy trong o8-*/ (fixture copy, không phải sản phẩm), `.png` trong *-scratch/ (ảnh chụp màn hình harness), `__pycache__/`, `*-scratch/` — tất cả nằm ngoài paths file.
- T8 không đổi file nào ngoài `hidden_files/round217-t8/` (repo) + LIMITS này + paths file + `.done` (xem §6). Không sửa MEMORY.md, không sửa aggregate 204–216, không sửa LIMITS luồng khác. Symlink `t8-diag-stall.sh` ở 3 nơi trỏ sang `diag-stall-217t8.sh` (đổi symlink, không đổi nội dung target).

## §V. XÁC MINH TRÍCH DẪN + QUÉT MẠO DANH (quét lúc đóng, ~22:47Z — mọi md5 kèm giờ đo)

- **Nguồn quyết T8 dùng:** aggregate-216 **79.635 B, md5 `0f37a21d`** (§14.2-216 theo brief là bản PARENT viết lượt cron 03:35 +07 30/11/2026, run 228). T8 kiểm live 4 lần: **20:50:55Z: 79.635 B / `0f37a21d`** (khớp brief); **21:04:48Z: 93.286 B / `0f2bec64`, mtime 21:00:09Z** (bị viết lại — F-217-T8-2); **21:31:40Z: 79.635 B / `0f37a21d`, mtime 21:22:57Z** (được khôi phục, khớp từng byte với bản 20:50Z); **22:46:53Z: 79.635 B / `0f37a21d`, mtime 21:22:57Z KHÔNG ĐỔI sau khi khôi phục**. Bằng chứng giữ tại `hidden_files/round216-parent-verify/`: `aggregate-216-prefilled-run228.md` (79.635 B, 20:55Z) + `aggregate-216-rewritten-2100Z.md` (93.286 B, 21:21Z) + `my142-216.md` (20:58Z) + `zz216-count.py` / `zz216-xcheck.sh` / `zz216-xcheck2.sh` (20:47–20:53Z).
- **Tranh chấp nguồn gốc — T8 KHÔNG PHÁN, chỉ ghi bằng chứng:** AGENTS.md hiện có HAI mục mâu thuẫn trực tiếp về §14.2-216 — mục cũ khẳng định 79.635 B là bản ĐIỀN SẴN lần thứ 25 và parent đã thay bằng 93.286 B (tổng điền sẵn 24 → 25; đợt sạch GIỮ 16; (n1) hủy claimed-gốc, về lại cf-cuối); mục mới khẳng định 93.286 B là bản VIẾT LẠI mạo danh lúc 21:00:09Z và parent đã KHÔI PHỤC 79.635 B lúc 21:22:57Z (tổng điền sẵn GIỮ 24; đợt sạch 16 → 17; (n1) GIỚI HẠN CA đứng). MEMORY.md có mục Đợt 216 theo bản 93.286 B (báo thay đổi ~21:50Z). T4-217 (F-217-T4-10) đứng về phía bản `0f37a21d` là thật, với kiểm đĩa độc lập 21:31Z (khớp T8). **Điểm T8 xác minh độc lập: (g1)/(g2)/(j1) GIỐNG HỆT nhau ở cả hai bản** (T8 đọc cả hai: 20:50Z bản 79.635 B + 21:04Z bản 93.286 B — cùng text từng chữ) nên công việc T8 không đổi theo bất kỳ phía nào. (n1)/(q)/điền-sẵn/sạch thuộc T10-217/parent phán.
- **Trạng thái đĩa lúc T8 đóng (~22:47Z):** aggregate-216 79.635 B `0f37a21d` ✓ (mtime 21:22:57Z, không đổi sau khôi phục); T4 LIMITS 33.044 B `0af917d4` (22:07Z) ✓ + .done 1.831 B `43bd2aef` (22:08:39Z) ✓; T4 LIMITS trích aggregate-216 `0f37a21d` + §14.2-216 bản parent, khớp brief; T2 LIMITS đã đóng (T4 ghi 20.334 B, .done 21:48Z); T01 LIMITS đã đóng; P1/P2/P3/P4/T5/T7 đã đóng (LIMITS + .done trên đĩa lúc T8 đóng); T56 LIMITS có, .done chưa rõ; **T9-217 CHƯA ĐÓNG lúc T8 đóng** — T10-217 quét lại đủ 12/12 khi đóng aggregate. **KHÔNG có thư mục `round217-fabricated-*`; KHÔNG có script giả mạo parent mới** (kiểm ~22:44Z: /tmp không có file `*parent*`/`*fabricat*` mới ngoài `zz216-*` đã biết từ đợt 216; T8 KHÔNG chạy script đếm nào trong /tmp mà không tự viết mới; script đếm duy nhất T8 dùng là extract-217t8.py do chính T8 viết từ bản 216t8).
- **MEMORY.md:** T8 KHÔNG sửa MEMORY.md. T8 không kiểm MEMORY.md đợt này (giao parent/main agent + memory system).

## Verdict

**HARNESS 6/6 TRÊN BOOT #155 + V5 15/15 GIỮ LIVE — ĐỀ XUẤT CHẤP NHẬN (phần harness). O8 1/3 — CHÂN O8 KHÔNG ĐẠT (WebKit crash 3/3 trên boot mới #156 chưa replay GST — bị nhiễu, cần chạy lại sau replay).** E4 FAIL kết luận FLAKE ĐỨNG (luật sync lần1, 8/8 điểm khớp). Kẹt #35 không tái hiện lần thứ ba liên tiếp, đã vào corpus từ đợt 215. Gate GATE-FOUND 22:09:28Z (waiter kiểm đúng đường .done thật + postboot #155; T4 đo và harness cùng boot #155). T8 0 vi phạm W1. Yên #85 0/1 + O8 1/3 nên FULL PASS KHÔNG CÓ. Reboot #156 lúc 22:35:31Z (sau harness, trước O8). T8 đóng TRONG hạn cờ ~23:00Z.
