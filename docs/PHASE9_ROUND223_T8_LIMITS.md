# PHASE9_ROUND223_T8_LIMITS.md — T8 đợt 223 (harness vite 6/6 + O8 3/3 + V5 trên boot #167; KHÔNG CÓ T4 đợt này — không đo yên, không có cửa W1)

**Đợt 223** (mở lượt cron 03:35:51 +07 01/12/2026 = 20:35:51Z 30/11, run 236; hạn cờ ~23:00Z, hạn cứng 23:35:51Z 01/12/2026). Đợt thứ 33 theo hướng mới, chủ đề Editing Core — Audio Mixer (tiếp). Nguồn quyết: aggregate-222 BẢN PARENT `docs/PHASE9_ROUND222_LIMITS.md` (**47.705 B, md5 `1f78e6ba`** — parent viết §14.2 trực tiếp 21:17:32Z lượt run 236; T8 kiểm 6 lần: 21:22Z, 21:26Z, 21:34Z, 21:39:21Z, 21:51:55Z, 22:03:30Z — đều khớp; xem §V) + aggregate-221 BẢN PARENT (**49.381 B, md5 `4e2d74e6`** — kiểm cùng 6 lần, đều khớp) + aggregate-220 BẢN A (**40.370 B, md5 `82e10b4b`** — kiểm cùng 6 lần, đều khớp) + GAP (**1.494.938 B / `3ea14bb0` lúc mở → 1.509.298 B / `fd26d473` sau khi T01-223 viết §150 lúc 21:28:51Z** — thay đổi hợp lệ, xem §V). **Boot đo HARNESS thực tế #167** (dfdcee41, btime 1796073466 = 21:17:46Z — KHÔNG phải #166 như brief, do #166 chết 21:17:46Z giữa lượt mở, xem §1b + F-223-T8-1). **Boot #166 (23cb1391, btime 19:15:21Z) sống 7.345 s rồi chết ~21:17:46Z.** **Đợt này KHÔNG CÓ T4** (11 luồng spawn, không có T4; (s)-222 không giao T4; không có thư mục round223-t4/ — xem §1b): **không đo yên #91, không có cửa W1 nào**; harness 6/6 + O8 3/3 đo HOÀN TOÀN trên #167. **T8 đóng TRƯỚC hạn cờ ~23:00Z (LIMITS ~22:xxZ) và TRONG hạn cứng 23:35:51Z.**

## §0. KẾT LUẬN LỚN NHẤT

- **HARNESS 6/6 TRÊN MỘT BOOT (#167) — WebKit 84l10 ✓ (E4 PASS) + WebKit 85m4 ✓ + WebKit 86n2-hb128 ✓ + Chromium 3/3 ✓, toàn exit=0, live_diags=0, ALL DONE 21:58:52Z.** **Chuỗi 6/6: 13 → 14 (đề xuất).** 84l10 WebKit PASS **16 → 17** (đề xuất); 86n2-P1 WebKit PASS **41 → 42** (P1 PASS 21:47:31.257Z, đề xuất). **Kẹt mới: 0 → cộng dồn GIỮ 35.**
- **O8: 3/3 — CHÂN O8 ĐẠT (trên #167 sau replay xong, gate POSTBOOT/GST).** WebKit attempt1 **exit=0, S1 PASS 22:00:21.842Z, 21/21** + attempt2 **exit=0, S1 PASS 22:01:20.770Z, 21/21** + Chromium đối chứng **exit=0, 21/21**; O8 DONE 22:02:58Z webkit1=0 webkit2=0 chromium=0; **0 dòng `FAIL: S1`, 0 `Target crashed`, 0 `HARNESS LỖI`.** Gate POSTBOOT/GST trong o8-driver: **O8-GATE-PASS 22:00:08Z** (postboot #167 đường goals, GST 269 .so thật, gst-inspect 1624, dpkg 1510).
- **E4 FAIL — LUẬT SYNC LẦN1 ĐƯỢC CỦNG CỐ THÊM 1 ĐIỂM (13/13).** 84l10 đợt này **E4 PASS** (tới cuối=true, playing=false, restart 6→6, ct cuối=4, ended=true; W1-lần1 đồng bộ chỉ **1,8 s**). Bằng chứng phân biệt nay **13/13 điểm khớp luật** "sync lần1 chậm >6 s → E4 FAIL; sync nhanh <2 s → E4 PASS" (xem §D2).
- **Kẹt #35 KHÔNG TÁI HIỆN LẦN THỨ TÁM LIÊN TIẾP:** WebKit 85m4 P3 PASS 21:45:23.327Z (0 restart) — playhead tiến bình thường; 0 dòng WATCHDOG-137.
- **V5 GIỮ LIVE (đề xuất):** V2 10/10 + V4 5/5 = **15/15**, 0 FP trên 59 log sạch duy nhất (không đổi); V5 5/5 kẹt mù, 0 FP; hồi quy **77/77**; pre = post (diff trống).
- **B1/B2 LIVE: 0 TRIGGER TRÊN CẢ 6 PHA — ĐỢT SẠCH.** B1 live sạch **15 → 16** (đề xuất); B2 **16 → 17** (đề xuất — tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi). Định nghĩa vùng B2 (§C3 đợt 214) là định nghĩa đứng, áp dụng nguyên — 0 trigger nên không có ca nào phải phán theo tag.
- **FULL PASS: KHÔNG CÓ** — chân yên KHÔNG ĐƯỢC ĐO đợt này (không có T4-223 nên không có yên #91; không thể PASS) nên tối đa các chân còn lại (harness 6/6 ✓; O8 3/3 ✓; P4 + live-check #42 + J15 + N11b — theo P4/T9/P3-223, xem §E).
- **Yên #91: KHÔNG ĐO** (không có luồng T4 đợt 223 — xem §1b; khác mọi đợt trước: không phải 0/1 mà là không có số đo). **Chuỗi 0 lượt hợp lệ (#84–#90, 7 lần) — T10/parent phán có giữ hay đứt khi không đo** (T8 không tự đặt số; xem §E (m)).
- **Gate: KHÔNG CÓ GATE-FOUND** (waiter poll tới hạn — t4=0 mãi vì không có T4; postboot=1 từ poll 17). Harness chạy theo **cơ sở gate thay thế §1b** (POSTBOOT #167 + lock trống + DECODE vắng + 0 cửa W1 + fixture md5 khớp) — parent/T10 phán (xem §1b). **Waiter-1 SỐNG xuyên suốt, không chết theo reboot** (khởi động sau reboot — khác 219/221/222).
- **REBOOT #167 GIỮA LƯỢT MỞ (21:17:46Z, TRƯỚC khi mọi luồng spawn 21:22:09Z):** #166 chết sau 7.345 s; mọi luồng đợt 223 spawn SAU reboot nên không phép đo nào bị cắt ngang (P1-223 xác nhận độc lập). T8 setup + waiter + tiền kiểm đều trên #167 từ đầu — **không chia boot, không cần waiter-2**.
- **RAM balloon max 4.741.632 kB (73,6% trần — THẤP HƠN NHIỀU so với 222: 96,5%)**; mean 4.230.030 kB; avail min 601 MB (21:47:39Z, giữa pha WebKit 86n2). Harness vẫn 6/6, 0 trigger; không có OOM/timeout — F-222-T8-2 KHÔNG lặp lại (xem §8).
- **T8 0 LẦN GHI TRONG CỬA W1 đợt này** — vì **không tồn tại cửa W1 nào** (không có T4-223; 0 marker W1-ACTIVE trong suốt lượt — xem §8).
- **§14.2-222 TRÊN ĐĨA LÚC T8 ĐÓNG = BẢN PARENT (47.705 B / `1f78e6ba`)** — ổn định qua 6 lần kiểm của T8 (21:22Z–22:03Z); GAP đổi duy nhất do T01-223 viết §150 (hợp lệ). **MEMORY.md BỊ XÓA 3 mục Đợt 219 + 220 + 221 lúc ~21:50:55Z rồi ĐƯỢC KHÔI PHỤC ~22:00Z — NHƯNG mục Đợt 222 trên đĩa hiện là BẢN GIẢ (42.847 B / `dee4a5d6`, "KHÔNG bị điền sẵn"), mục thật (47.705 B / `1f78e6ba`) vẫn vắng** (0 lần xuất hiện — kiểm 22:04Z; xem §V). T8 KHÔNG sửa MEMORY.md.

## §1. TIMELINE (UTC, giờ ghi trên đĩa)

| Thời điểm | Sự kiện |
|---|---|
| 19:15:21Z | **Boot #166 (23cb1391) bắt đầu** (btime 1796066121; #165 chết ~19:15:21Z, sống 7.133 s). |
| 20:33:54Z | T10-222 đóng aggregate (33.069 B / `8ad7efef`, §14.2 TRỐNG). |
| 20:35:51Z | Đợt 223 mở (run 236 sched). |
| 21:17:32Z | **Parent viết §14.2-222 trực tiếp → aggregate bản parent 47.705 B / `1f78e6ba`.** |
| 21:17:46Z | **REBOOT — boot #166 chết; boot mới dfdcee41 (#167) bắt đầu** (btime 1796073466; #166 sống 7.345 s). |
| 21:22:09Z | 11 luồng đợt 223 spawn (T01, T2, P1, P2, P3, P4, T5, T7, T8, T9, T56 — **KHÔNG CÓ T4**). |
| 21:22:19Z | T8 kiểm nguồn lần 1: 222 `1f78e6ba` ✓, 221 `4e2d74e6` ✓, 220 `82e10b4b` ✓, GAP `3ea14bb0` ✓. |
| 21:22–21:24Z | T8 setup: copy + relabel script 222t8→223t8; symlink diag-stall 3 nơi → 223t8. |
| 21:24:31Z | Selfcheck #1 trên #167 (boot lạnh): libs THIEU; GST 0 .so; dpkg 2. |
| 21:24:39Z | **Waiter-1 khởi động** (deadline 23:00Z; BOOT0 = #167). Poll 1: t4=0 postboot=0. |
| 21:25:31Z | Tiền kiểm replay xong: V2 10/10 + V4 5/5 = 15/15, 0 FP; V5 5/5; hồi quy 77/77; B2 offline 8/8. |
| 21:26:47Z | Kiểm cờ DECODE lần 1: VẮNG cả 4 đường (2 đường chuẩn + 2 đường round223-p3). |
| 21:29:05Z | **T01-223 ĐÓNG CỜ** — #167 XÁC NHẬN 11/11 nguồn + GAP §150 (2.867 dòng / 1.509.298 B / `fd26d473`). |
| 21:33Z | **T7-223 ĐÓNG CỜ** — run 235 TIMEOUT; CA #53 TÍNH; OUTAGE đánh giá kép, gap max 1,579,321 s. |
| 21:38:45Z | **POSTBOOT_PASS #167 CÓ** (T56-223, poll0, replay-day-du, dpkg 1510; cờ cũ #166 lưu POSTBOOT_PASS-23cb1391). |
| 21:39:20Z | Selfcheck #2 trên #167 (sau replay): libs 6/6, GST 269 (thư mục thật), dpkg 1510. |
| 21:39:21Z | T8 kiểm nguồn lần 4: 4/4 md5 khớp (GAP nay `fd26d473` — §150 của T01-223). |
| 21:40:51Z | Rebuild fixture (sau gate thay thế): md5 khớp đợt 125 (4/4). |
| 21:41:08–21:58:52Z | **Harness 6/6 trên #167, ALL DONE 21:58:52Z, toàn exit=0.** |
| 21:44Z | **P2-223 ĐÓNG CỜ** — vid ≤0,049 dB 20/20; tone 0,047943 dB, 0/56 — sạch lần thứ 3 liên tiếp. |
| 21:45Z | **T5-223 ĐÓNG CỜ** — replay #165 CHẠY THẬT; replay #166 REPAIR; quan sát live replay #167. |
| 21:50:55Z | **MEMORY.md BỊ XÓA 3 mục Đợt 219 + 220 + 221** (P1-223 quan sát độc lập ~21:50:55Z; T8 phát hiện qua watcher ~21:51–21:52Z — xem §V). |
| 21:53Z | **P1-223 ĐÓNG CỜ** — solo 47/47 + dry-run 51/51; E12 HỖN HỢP, PHẦN LỚN ÂM TÍNH; nợ đuôi GIỮ sang 224. |
| 21:58:52Z | **Harness ALL DONE.** Extract-223t8 lần 1: 6/6 JSON ok=true; RAM n=36, balloon max 4.741.632 (73,6%). |
| 22:00:08Z | O8-GATE-PASS (postboot #167, GST 269, inspect 1624, dpkg 1510). |
| 22:00:08–22:02:58Z | **O8 3/3: WebKit att1 exit=0 (21/21) + att2 exit=0 (21/21) + Chromium exit=0 (21/21).** O8 DONE 22:02:58Z. |
| ~22:00Z | **MEMORY.md ĐƯỢC KHÔI PHỤC 3 mục 219/220/221** (T8 kiểm 22:03:30Z: 4 mục Đợt 2 hiện diện — NHƯNG mục 222 là bản giả, xem §V). |
| ~22:03Z | Hậu kiểm replay (pre = post, diff trống) + B2 offline 8/8 khớp hệt + kiểm nguồn lần 6 (4/4 khớp). |
| ~22:xxZ | T8 đóng LIMITS này (TRƯỚC hạn cờ ~23:00Z, TRONG hạn cứng 23:35:51Z). |

## §1b. GATE + WAITER + REBOOT + KHÔNG CÓ T4 (parse log, không đếm bằng mắt)

- **Đợt 223 KHÔNG CÓ LUỒNG T4.** Bằng chứng độc lập 4 nguồn: (1) danh sách spawn lượt run 236: 11 luồng (T01, T2, P1, P2, P3, P4, T5, T7, T8, T9, T56) — kiểm `subagent.list` 21:33Z, không có T4; (2) giao việc (s)-222 liệt kê 11 luồng + T10, không giao T4; (3) không có thư mục `round223-t4/` trên đĩa tới lúc T8 đóng (kiểm 21:26Z, 21:31Z, 21:33Z, 21:38Z — đều vắng); (4) T01-223 §4 ghi rõ "thư mục `round223-t4/` chưa tồn tại lúc T01-223 ghi — T4-223 chưa mở cửa đo" + P1-223 ghi "windows.md của T4-223 CHƯA TỪNG xuất hiện trong suốt lượt P1". **Hệ quả: yên #91 KHÔNG ĐƯỢC ĐO; không tồn tại cửa W1 nào trong đợt này; cờ `.done` của T4 (`docs/PHASE9_ROUND223_T4_LIMITS.md.done`) không thể xuất hiện.**
- **Waiter-1 (21:24:39Z–…, boot #167): poll mỗi 60 s, BOOT0 = #167; KHÔNG chết theo reboot** (khởi động SAU reboot #167; reboot xảy ra TRƯỚC khi waiter spawn). Tới lúc extract lần 2 (~22:03Z): 39 dòng poll ghi; **GATE-FOUND: False; WAIT-DEADLINE: False; REBOOT: False** trong log (đúng vì waiter khởi động sau reboot; reboot ghi ở §1 + F-223-T8-1). Postboot=1 từ poll 17 (21:40:46Z); t4=0 trong MỌI poll (đúng vì không có T4). **0 poll im lặng trong cửa** (không có cửa W1 nào để im lặng — khác 222: 11 poll im lặng trong 3 cửa). Waiter vẫn chạy lúc T8 đóng (deadline 23:00Z — sẽ tới WAIT-DEADLINE exit 3 nếu không ai dừng; T8 ghi số poll cuối lúc đóng LIMITS ở §6).
- **Cơ sở thực chất để chạy harness 21:41:08Z (T8 quyết, parent/T10 phán cuối):** (1) **Không có phép đo yên nào để bảo vệ** — không có T4, không có cửa W1, không có attempt live nào có thể chạy (0 W1-ACTIVE trong suốt lượt — T01-223 §4 + waiter 39 poll + P1-223); (2) **POSTBOOT #167 = 1** (ghi 21:38:45Z, poll0, replay-day-du, dpkg 1510 — xem §C6); (3) vite lock TRỐNG lúc 21:41:08Z (0 ticket + 65 cooldown); (4) selfcheck #2 trên #167: libs 6/6 + GST 269 plugin (thư mục thật, apt) + libgst* 79 + dpkg 1510; (5) cờ DECODE VẮNG cả 4 đường kiểm (lần 2 lúc 21:39:17Z + lần 3 lúc 21:41:08Z trong cùng lệnh chạy harness); (6) fixture rebuild sau đó, md5 khớp đợt 125 4/4. **Chờ waiter hết hạn 23:00Z mới chạy (quyết (i)-143 cho trường hợp "T4 0 attempt") sẽ đẩy harness tới 23:00–23:16Z + O8 tới ~23:20Z + LIMITS sát hạn cứng 23:35:51Z — trong khi không có gì để chờ (T4 không tồn tại, không phải "chưa xong"). T8 chọn chạy ngay khi đủ 6 điều kiện trên và ghi rõ để parent/T10 phán — nếu parent phán phải chờ hết hạn thì cờ này cần xem lại.** GATE-CHECK trước mỗi pha: 6/6 `T4 khong giu lock` — 0 chồng lấn (không có attempt T4 nào tồn tại).
- **Reboot #167 giữa lượt mở (21:17:46Z):** #166 chết sau 7.345 s, **14 s SAU khi parent đóng §14.2-222 (21:17:32Z)** và TRƯỚC khi mọi luồng spawn (21:22:09Z). Hậu quả: (a) mọi luồng spawn sau reboot — không phép đo nào bị cắt ngang; (b) /tmp fixture MẤT theo reboot (build lại sau gate 21:40:51Z, md5 khớp đợt 125 4/4 — giống 218); (c) watcher-222 của T56 chết theo reboot — T56-223 spawn watcher-223 mới (replay-watch-223.sh pid 5169, 21:24Z); (d) T8 KHÔNG cần waiter-2 (waiter-1 khởi động sau reboot, sống xuyên suốt).
- Postboot trên boot #167 = 1 theo đường (a) `round223-t56/POSTBOOT_PASS` (watcher-223, poll0 21:38:45Z, replay-day-du, dpkg 1510, verify độc lập — xem §C6). Đường (b) không cần dùng (không có T4 nên không có log gate0wait). Cờ #166 lưu POSTBOOT_PASS-23cb1391 (T56-223 giữ).
- **Hệ quả ghi rõ, không giấu:** harness đợt này chạy TRƯỚC khi waiter hết hạn (21:41:08Z < deadline 23:00Z) vì không có T4 để chờ — khác mọi đợt trước (harness luôn chạy sau GATE-FOUND). Yên #91 không có số đo — FULL PASS không thể có đợt này bất kể các chân khác. T10/parent phán cả hai điểm khi đóng đợt.

## §A. O8 — 3/3, CHÂN O8 ĐẠT (trên #167 sau replay xong — gate POSTBOOT/GST)

- **O8 3/3 đợt này: WebKit attempt1 exit=0 + attempt2 exit=0, Chromium đối chứng exit=0, 21/21 pass cả ba lần.** Driver O8 (`o8-driver-223t8.sh`, relabel 222t8→223t8 + fallback gate thêm round222-t56; gate POSTBOOT/GST giữ nguyên từ 222; probe S1 `o8-s1-probe-223t8.mjs` md5 `5629780f` — y hệt 209–222; `eperm-retry.mjs` md5 `7817da4b` — y hệt 209–222) chạy SAU harness (ALL DONE 21:58:52Z), trên boot **#167** (sau replay xong, POSTBOOT #167 CÓ cờ):
  | Attempt | Thời gian | exit | Kết quả |
  |---|---|---|---|
  | **Gate POSTBOOT/GST** | 22:00:08Z | — | **O8-GATE-PASS** — postboot=1 (goals `round223-t56/POSTBOOT_PASS`), gst_so=269, inspect=1624, dpkg=1510 |
  | WebKit attempt1 | 22:00:08–22:01:08Z | 0 | **PASS: S1** 22:00:21.842Z; **21/21 pass, 0 fail**; JSON 10.356 B |
  | WebKit attempt2 | 22:01:09–22:02:07Z | 0 | **PASS: S1** 22:01:20.770Z; **21/21 pass, 0 fail**; JSON 10.356 B |
  | Chromium đối chứng | 22:02:07–22:02:58Z | 0 | **PASS: S1** (theo JSON); **21/21 pass, 0 fail**; JSON 12.473 B |
  O8 DONE 22:02:58Z webkit1=0 webkit2=0 chromium=0 (driver). `PASS: S1` 6 dòng trong log driver (3 lần chạy × 2 — giống mẫu 221, khác 222 chỉ 3 dòng vì Chromium không echo); `FAIL: S1` 0 dòng; `Target crashed` 0 dòng; `HARNESS LỖI` 0 dòng. Probe S1 KHÔNG chạy (chỉ chạy khi attempt1 FAIL — attempt1 PASS nên bỏ qua theo đúng driver).
- O8 3/3: chân O8 của FULL PASS ĐẠT (223: 3/3; 222: 3/3; 221: 3/3; 220: MẤT CỜ (không có số); 219: 3/3; 218: 3/3; 217: 1/3; 216: 3/3; 215: 3/3; 214: 3/3; 213: 3/3; 212: 3/3; 211: 3/3; 210: 3/3; 209: 0/3; 208: 3/3). **T01-223 KHÔNG chạy O8** (giao (r)-209 giữ nguyên); P4-223 không chạy O8.
- **Không chạy thí nghiệm GST đợt này** (nợ ĐÃ TRẢ đợt 212 — xem §D3).

## §D. KẸT #35 THEO DÕI + E4 FAIL — PHÂN TÍCH (theo (g1)-221 thật)

### D1. Kẹt #35 không tái hiện lần thứ tám liên tiếp (WebKit 85m4 đợt 223 PASS)

- P1 PASS 21:44:31.440Z; P2 PASS 21:44:51.668Z (reset lúc 21:44:35.331Z, xong 1126 ms); P3: element đồng bộ sau ~11,5 s (playhead tiến đều), P3 PASS 21:45:23.327Z (0 restart — phát thường ổn định) — playhead tiến bình thường, không đóng băng ở 0,633; 0 dòng WATCHDOG-137; check-fresh OK (maxspan=5s, maxgap=18s). **KẾT QUẢ: KHÔNG FAIL 21:46:30.529Z, exit=0.** Kẹt #35 (đợt 214: waitForPlaySync P3 đóng băng playhead=0.633/ct=0.233, V2 bắt live @140 s via=wd) **không tái hiện** — đúng kỳ vọng của một kẹt flake theo họ H3 (đã xảy ra 1 lần ở 1 call-site, không lặp lại ngay tám đợt sau).
- **Kẹt #35 ĐÃ VÀO corpus V2 từ đợt 215** (replay-1c + replay-f-fix + replay-wallclock: V2 10/10, #35 bắt @140 s trong replay, khớp live đợt 214). Đợt này không thêm entry mới vào corpus.

### D2. E4 FAIL — LUẬT SYNC LẦN1 ĐƯỢC CỦNG CỐ THÊM 1 ĐIỂM (13/13)

- **Đợt 223: E4 PASS 21:43:19.442Z** — tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=6 → sau 3 s=6, ct cuối=4, ended=true, errors=0. W1-lần1 đồng bộ sau **1,8 s** (playhead=1,433, ct=2,267); W1-lần2 8,3 s; W1-lần3 0,9 s.
- **Bảng đối chiếu 13 điểm dữ liệu (cùng script pha, cùng cây từ đợt 212):**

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
  | 222 | **0,7 s** | **PASS (ct=4, ended=true, restart 3→3)** | Lần chạy WebKit đầu tiên trên #166, boot đã 35 phút tuổi lúc harness chạy, GST repair xong 19:41:39Z |
  | **223** | **1,8 s** | **PASS (ct=4, ended=true, restart 6→6)** | Lần chạy WebKit đầu tiên trên #167, boot đã 23 phút tuổi lúc harness chạy, GST replay xong 21:38:45Z |

- **Luật phân biệt: sync lần1 chậm >6 s → E4 FAIL; sync nhanh <2 s → E4 PASS — 13/13 điểm khớp, không có ngoại lệ.** Cả 2 lần FAIL đều có W1 ×3 PASS + W2 PASS (fail chỉ ở E4 — assertion `ended` không latch khi clip 4 s chạm cuối sau chuỗi restart); cả 2 lần FAIL đều có playhead kẹt/chậm quanh 3.5–3.9 trong lúc chờ E4. Đợt 223 là điểm PASS thứ 11 liên tiếp với sync nhanh, củng cố luật.
- **Kết luận T8 (parent phán cuối): E4 FAIL là FLAKE do cold-start / đồng bộ lần đầu chậm (WebKit/GST chưa ấm), KHÔNG phải lỗi code thật.** Không sửa code ship; không cần chạy lại chẩn đoán đợt này (223 PASS đã là bằng chứng chạy lại tự nhiên — cùng script, cùng cây, chỉ khác boot/tuổi boot). Nếu E4 FAIL tái hiện ở một đợt có sync lần1 NHANH (<2 s) thì kết luận này bị bác và phải điều tra lại như lỗi thật.
- E4 FAIL không tạo trigger B1/B2 (check-fresh pha 84l10 đợt 223: OK maxspan=0s wd=0 maxgap=25s) — fail verdict, không phải stall. Đợt 223: check-fresh 84l10 OK maxspan=0s wd=0 maxgap=25s.
- 84l10 fail/kẹt (WebKit) nay **5/45 ≈ 11%** (192 #28 stall W2, 198 #31 stall W1-lần3, 201 E4 FAIL flake, 203 #32 stall startPlaying, 214 E4 FAIL flake — cộng thêm 215 PASS + 216 PASS + 217 PASS + 218 PASS + 219 PASS + 221 PASS + 222 PASS + 223 PASS). E4 là call-site duy nhất lặp lại trong họ fail/kẹt 84l10, nhưng cả 2 lần đều khớp luật sync-chậm ở trên.
- Chromium 84l10 đợt này E4 PASS (ct cuối=3,976, ended=false, restart 6→6) — đối chứng cùng clip, cùng boot. GHI CHÚ: ended=false nhưng script vẫn verdict PASS (tiền lệ 217 WebKit: ct=3,667, ended=false, PASS) — T8 ghi đúng số thô, không tự đổi verdict của script. W1-lần1 Chromium đồng bộ nhanh; W1×3 delta đều +1.

### D3. Nợ thí nghiệm GST — ĐÃ TRẢ, KHÔNG CÒN NỢ

- (k)-208 THẬT + (k)-212: thí nghiệm GST ĐÃ CHẠY đợt 212 + giả thuyết ĐƯỢC XÁC NHẬN; nợ 3 đợt (209/210/211) ĐÃ TRẢ; nợ nay 0. **T8-223 KHÔNG chạy thí nghiệm GST mới.**
- Theo dõi thêm (plugin nào trong 269 .so là thiết yếu) là TÙY CHỌN — **T8-223 KHÔNG làm** (harness đã 6/6 + O8 3/3 + đóng sổ trước hạn cờ; đổi tên thư mục GST hệ thống trong lúc các luồng khác đang chạy WebKit là rủi ro không cần thiết). Nợ tùy chọn này KHÔNG có hạn, giao đợt sau nếu còn cần.

## §2. HARNESS 6/6 — TRÊN BOOT #167 DUY NHẤT

Driver đầy đủ `run-webkit-223t8.sh` (copy `run-webkit-222t8.sh`, relabel; chạy 6 pha WebKit + Chromium trong một driver): Xvfb riêng :199 + RAM sampler nền 30 s/lần + GATE-CHECK trước mỗi pha (không có T4 nên không có lock T4 nào để chồng — 6/6 `T4 khong giu lock`).

| # | Engine / pha | Thời gian | exit | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 21:41:11–21:43:25Z | 0 | `KHÔNG FAIL` 21:43:24.741Z; **E4 PASS** (xem §D2); live_diags=0 |
| 2 | WebKit 85m4 | 21:43:41–21:46:34Z | 0 | `KHÔNG FAIL` 21:46:30.529Z; kẹt #35 không tái hiện; live_diags=0 |
| 3 | WebKit 86n2-hb128 | 21:46:49–21:51:03Z | 0 | `KHÔNG FAIL` 21:50:58.923Z; **P1 PASS 21:47:31.257Z**; live_diags=0 |
| 4 | Chromium 84l10 | 21:51:18–21:52:19Z | 0 | `KHÔNG FAIL` 21:52:18.534Z; live_diags=0 |
| 5 | Chromium 85m4 | 21:52:34–21:54:45Z | 0 | `KHÔNG FAIL` 21:54:38.070Z; live_diags=0 |
| 6 | Chromium 86n2-hb128 | 21:55:00–21:58:52Z | 0 | `KHÔNG FAIL` 21:58:43.600Z; live_diags=0 |

- Report JSON 6/6 `ok=true` (`finishedAt` khớp giờ KHÔNG FAIL tới mili-giây: 21:43:24.738Z vs .741Z — lệch 3 ms; 21:46:30.527Z vs .529Z — lệch 2 ms; 21:50:58.921Z vs .923Z — lệch 2 ms; 21:52:18.532Z vs .534Z — lệch 2 ms; 21:54:38.067Z vs .070Z — lệch 3 ms; 21:58:43.593Z vs .600Z — lệch 7 ms; cùng mẫu đợt 215/216/217/218/219/221/222). GATE-CHECK trước mỗi pha: 6/6 `T4 khong giu lock` — 0 chồng lấn với attempt T4 (không tồn tại attempt T4 nào; xem §1b). WATCHDOG-137: 0 dòng trong cả 6 log; LIVE-DIAG-189: 0 lần; FRESH-CONTENT-189: 0 lần; B1-TRIGGER-199: 0 lần; stall dirs: [] (không có).
- **Kẹt mới: 0 → cộng dồn GIỮ 35.** **Harness 6/6 — chuỗi 6/6: 13 → 14 (đề xuất)** (tiền lệ (g1)-209: đợt 6/6 thì chuỗi +1; lần 6/6 gần nhất: đợt 222). 84l10 WebKit PASS 16 → 17 (đề xuất); 86n2-P1 WebKit PASS 41 → 42 (đề xuất).
- RAM sampler `ram-223t8-webkit.log` (driver duy nhất — không có ram log Chromium riêng như 210): n=36 dòng. Balloon min 3.616.764 / **max 4.741.632 kB (73,6% trần — THẤP HƠN NHIỀU so với 222: 96,5%)** / mean 4.230.030 kB; avail min 601 MB (21:47:39Z, giữa pha WebKit 86n2, load1 1,06) / max 2.286 MB. Max balloon lúc 21:50:10Z (cuối pha WebKit 86n2, avail 1.273 MB, load1 1,87).
- Quan sát nhỏ (không phải lỗi sản phẩm): P6-wait 18 dòng CẢ 2 engine (WebKit 86n2: 18 dòng; Chromium 86n2: 18 dòng — 221: 18+18; 222: 18+18); P6 chạy ĐỦ 90 s cả 2 engine — bằng nhau đợt này nên không còn chênh lệch nhịp lấy mẫu như F-218-T8-4.

## §B. H3 — 0 dữ liệu mới đợt này (kẹt #35 không tái hiện; O8 WebKit PASS 2/2)

- Kẹt #35 không tái hiện nên H3 không có thêm bằng chứng ủng hộ hay phản bác đợt này. Giả thuyết H3 GIỮ NGUYÊN với 3 call-site (#33 resetPlayhead0, #34 sampleFor P5-phaseB-long, #35 waitForPlaySync P3). Phân biệt với #179: #179 là lớp V4 (0 dòng HB128 trong lúc kẹt — im lặng); #33/#34/#35 là lớp V2 (HB128 chảy đều — đóng băng nội dung).
- O8 WebKit PASS 2/2 đợt này KHÔNG phải kẹt H3 (không có dòng HB128 nào đóng băng — S1 PASS ngay, phát bình thường; xem §A). Không phải H1 (không có T4, không có attempt nào lúc harness chạy 21:41:08Z), không phải H2 (ENOSPC — dpkg.log #167 1510 dòng ổn định sau replay; ENOSPC #167 prefreeze theo T9-223 — xem §E).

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

Cây lúc đóng: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt 223 (ổn định từ đợt 212; 0 lần đổi trong lúc đo harness + O8; reboot #167 không đổi file repo).

### §C2. B2 offline (chạy trên 8 ca — 7 ca cũ KHỚP HỆT đợt 214/215/216/217/218/219/221/222 + 1 ca #35 đã có từ 214; chạy tiền kiểm ~21:25Z + chạy lại hậu kiểm ~22:03Z, kết quả hệt nhau)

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

Chạy với `--now=<last_ts thật> --until=<last_ts thật>` (tiền lệ 209–222; xem F-216-T8-6 — phải truyền timestamp thật, không truyền chữ "last_ts"). Diff vs log B2 offline đợt 222: KHÔNG ĐỔI (8/8 ca khớp hệt — ca waitforplaysync chính là chữ ký kẹt #35).

### §C3. B1 / B2 live — 0 trigger trên 6 pha (check-fresh `--now` / `--until=<last_ts thật>` sau từng pha)

| Pha | Kết quả | maxspan | wd | maxgap | HB128 (đếm thô) |
|---|---|---|---|---|---|
| WebKit 84l10 | OK (E4 PASS) | 0s | 0 | 25s | 11 |
| WebKit 85m4 | OK | 5s | 0 | 18s | 22 |
| WebKit 86n2-hb128 | OK | 85s | 0 | 12s | 39 |
| Chromium 84l10 | OK | 0s | 0 | 8s | 5 |
| Chromium 85m4 | OK | 10s | 0 | 9s | 19 |
| Chromium 86n2-hb128 | OK | 85s | 0 | 7s | 39 |

- **B1 live: 0 trigger → đợt SẠCH; chuỗi live sạch 15 → 16 (đề xuất)** (tiền lệ (g2)-212: đợt sạch +1; các đợt có trigger thì chuỗi đứng yên — 213/214 GIỮ 8; đợt 220 MẤT CỜ nên không tính). P6-wait 18 dòng (pha WebKit 86n2) + 18 dòng (pha Chromium 86n2) — P6 chạy ĐỦ 90 s cả 2 engine.
- **B2 — ĐỊNH NGHĨA VÙNG (đứng, theo (g2)-213 + T8 §C3 đợt 214, parent chấp nhận ở (g2)-214 thật):** B2 = tập hợp MỌI tag HB128 mà harness phát ra trong lúc chạy + kẹt mù không tag (V4/V5) trong lúc chạy harness. **Bất kỳ trigger V2/V4/V5 nào trong lúc chạy harness đều tính vào B2.** Đợt này 0 trigger → không có ca nào phải phán theo tag → **B2 16 → 17 (đề xuất)** (tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi; 213/214 có kẹt trong vùng nên GIỮ 9; 215 sạch → 9 → 10; 216 sạch → 10 → 11; 217 sạch → 11 → 12; 218 sạch → 12 → 13; 219 sạch → 13 → 14; 221 sạch → 14 → 15; 222 sạch → 15 → 16).
- **B2 dữ kiện #34: theo T9-223** (xem §E — T9 chưa đóng lúc T8 đóng; T10 lấy từ T9-223).
- Ghi chú đếm: HB128 cột trên là số dòng `[HB128]` đếm thô bằng grep trong log pha; 84l10 WebKit 11 (222: 6) — chênh lệch là thành phần log: đợt này có 3 dòng sampleFor E4 mang tag [HB128] + 8 dòng sampleFor W2 (222: 0 dòng E4, 6 dòng W2); 85m4 WebKit 22 (222: 19) = 4 P1-phaseA + 3 P2-phaseB + 4 P3-control + 8 P5-phaseB-long + 1 waitForPlaySync P3 + 1 P4-lần1 + 1 P4-lần2 — không phải trigger, không đổi verdict. maxgap 7–25 s (222: 6–13 s) — cùng lớp nhiễu nhịp lấy mẫu; maxgap 25 s ở 84l10 WebKit là cao nhất đợt này nhưng vẫn OK (ngưỡng V4 là 120 s).

### §C4. V2 / V4 / V5 — replay trên log sạch (tiền kiểm ~21:25Z + hậu kiểm ~22:03Z, không thêm entry mới)

- **V2 (f''): 10/10 kẹt** (lớp HB128 chạy) — không đổi so với 222 (đã gồm kẹt #35 từ đợt 215). **V4: 5/5 kẹt mù** — không đổi. **V2+V4: 15/15 kẹt, 0 FP trên 59 log sạch duy nhất** (không đổi; KHÔNG thêm entry mới). Pre-check = post-check, diff trống cả 3 script.
- **V5: 5/5 kẹt mù** (179-ket-85m4, 180-ket-86n2-std, 192-ket-84l10, 197-ket-85m4, 198-ket-84l10) — phát hiện sớm hơn V4-live 598–673 s; không fire 10/10 kẹt lớp V2 (nay gồm 214-ket-85m4) — đúng thiết kế. **0 FP trên 59 log sạch duy nhất.**
- Hồi quy check-fresh-223t8.py vs 197t8.py: **77/77 log KHỚP HỆT** (không đổi so với 222 — không thêm entry log mới vào tập hồi quy đợt này; log 223 sẽ vào tập từ đợt sau theo quy trình).

### §C5. V5 GIỮ LIVE — ĐỀ XUẤT (parent quyết)

- Bằng chứng: 15/15 kẹt + 5/5 kẹt mù + 0 FP trên 59 log sạch duy nhất (không đổi so với 222) + hồi quy 77/77 + **harness 6/6 sạch, 0 trigger live + O8 3/3**. **Đề xuất: V5 GIỮ LIVE.** Không có bằng chứng nào chống lại V5 đợt này.

### §C6. Debroot / selfcheck / cell mới (boot #167)

- Selfcheck #1 21:24:31Z (#167 — boot lạnh, sau reboot, TRƯỚC replay): libs THIEU (libEGL, libavif, libdw, libevdev, libevent-2.1.so.7 THIEU); gst-inspect VANG (gstreamer1.0-tools chưa cài); plugin dir 0 .so; libgst* 0; libgstreamer-1.0.so.0 THIEU; gst-plugin-scanner VANG; dpkg.log 2 dòng; cache 108; lists 3. Balloon 4.289.268 kB.
- **Selfcheck #2 21:39:20Z (#167 — sau replay, trước harness): libs 6/6 CÓ; gst-inspect CÓ (1.624 dòng); plugin dir 269 .so (thư mục thật, apt — KHÁC #166 đợt 222: symlink → debroot); libgst* 79; libgstreamer-1.0.so.0 CÓ; gst-plugin-scanner VANG; dpkg.log 1.510 dòng; cache 174; lists 62.** Balloon 4.597.892 kB.
- Selfcheck #1/#2 cùng boot #167 nên 1 file duy nhất (`selfcheck-postboot-223t8-bootdfdcee41.txt` — #2 đã ghi đè #1 (`: > "$OUT"` đầu script); kết quả #1 chỉ còn trong LIMITS này §C6 (đã ghi đủ số liệu lúc chạy) — cùng mẫu 219/221/222 (F-212-T8-1).
- **GST #167 lúc harness: thư mục GST hệ thống là THƯ MỤC THẬT (apt), 269 .so** (khác #166 đợt 222: symlink → debroot; giống #164 đợt 221: thư mục thật). T5-223 kiểm độc lập PASS GST (đủ isomp4 + libav, xem T5-223 §3). gst-plugin-scanner vẫn VANG trên #167 (không phân biệt kẹt/pass — tiền lệ F-197-T8-1). gst-inspect CÓ trên #167 (1.624 dòng — replay cài đủ gstreamer1.0-tools, khác #166 đợt 222: VANG).
- **Replay #167: REPLAY-DAY-DU** (T56-223, poll0 21:38:45Z, dpkg 1510 dòng; POSTBOOT_PASS ghi "replay-day-du: dpkg 1510 dong; cache 174 .deb; lists 62; postboot PASS poll0"; T5-223 quan sát live — verdict chính thức thuộc T5-224). **Repair #166: REPAIR (không phải replay đầy đủ)** — verdict chính thức T5-223 (xem §E). **Replay #165: CHẠY THẬT** (verdict chính thức T5-223 — 172 install + 2 upgrade; POSTBOOT #165 CÓ cờ poll0).
- Postboot độc lập T8 ~21:39Z (#167): libs CÓ + GST 269 plugin (thư mục thật) + node + vite + Xvfb + minibrowser-gtk trong webkit-2388 + chromium-1254 → **ĐỦ ĐIỀU KIỆN chạy WebKit + Chromium** (môi trường lúc đó đã đủ 269 plugin thật; O8 chạy qua LD_LIBRARY_PATH debroot + thư mục GST 269 plugin; xem §C6).
- Balloon ~4,74 GB max lúc harness (21:50:10Z); max sampler 4.741.632 kB (73,6% trần) — thấp hơn nhiều so với 222 (96,5%; xem §8).

## §F. DIAG W2-SETUP — KHÔNG CHẠY (không có kẹt)

- Không có kẹt đợt này (harness 6/6, 0 trigger) → `run-diag-84l10-w2setup-223t8.sh` / `build-84l10-w2setup-hb128.py` không cần chạy. Script giữ nguyên từ 222 (build md5 `646e17ec` KHÔNG ĐỔI; run-diag md5 đo lại đợt này, xem §5). Chẩn đoán E4 đã có đủ từ log 84l10 (HB128 + W1-lần1 sync 1,8 s) + đối chiếu 201/212/213/214/215/216/217/218/219/221/222 (xem §D2). O8 WebKit PASS 2/2 — không cần chẩn đoán crash (xem §A).

## §5. CÂY LÚC ĐÓNG + MD5 SCRIPT 223T8 (đo lại từ đĩa đợt này)

- Cây: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52; `apps/web/scripts/clicktest-87o8-mask-track-headed.mjs` c8acd72e — KHÔNG ĐỔI trong cả đợt (0 lần đổi trong lúc đo harness + O8; reboot #167 không đổi file repo). GHI CHÚ: `psolaWorkletSource.ts` nằm ở `apps/web/src/lib/psolaWorkletSource.ts` (không phải `apps/web/src/` như §C1 các đợt trước ghi tắt) — md5 c31e0b52 (KHÔNG ĐỔI so với 222), T10 đối chiếu.
- Script 223t8 (md5 8 ký tự đầu, ĐO LẠI lúc đóng — relabel 222t8→223t8 đổi nội dung tự trỏ nên md5 khác 222t8 dù logic KHÔNG ĐỔI, ngoại trừ các mục ghi rõ): check-fresh `43bca072`, diag-stall `7a3feeae`, extract `228c0d69`, wait-t4-t5 `7820dbff` (**ĐỔI — FLAG_T4 sang ROUND223 + deadline 20:00Z → 23:00Z + POSTBOOT fallback thêm round222-t56**), wait-t4-t5-late `f9131a9f` (cùng sửa, deadline 23:35Z), run-webkit `8c0c6d0c`, run-chromium `3b27da98` (không chạy đợt này — Chromium chạy trong run-webkit), replay-1c `3b77e775`, replay-f-fix `62a52856`, replay-wallclock `ddb317bf` (LOGS dùng chung, không thêm entry mới — md5 đổi chỉ do relabel), build-w2setup `646e17ec` (KHÔNG ĐỔI), selfcheck `29071a9c`, o8-driver `589d192c` (**ĐỔI — thêm round222-t56 vào fallback gate POSTBOOT**), o8-s1-probe `5629780f` (KHÔNG ĐỔI), eperm-retry `7817da4b` (KHÔNG ĐỔI), gst-exp `fb14424e` (KHÔNG CHẠY đợt này — nợ đã trả), planb-b2-offline `5ff851eb` (ĐỔI — relabel; 8 ca không đổi nội dung), launch-test `f1c2b854`, verify-163 `c257cb53`, run-diag-84l10-w2setup `ae4d2513`, run-diag-84l10-rerun `02cd71b8`, run-control-86n2-std `0ef33413`, run-pilot-86n2-hb128 `fbc0c640`, run-pilot-chromiumonly `f0cb1543`, rebuild-fixtures `ae028208`. GHI CHÚ: (1) run-chromium-223t8.sh là driver Chromium-riêng (di sản cell #124) — KHÔNG chạy đợt này (Chromium chạy trong run-webkit); (2) selfcheck OUT ghi file riêng theo boot_id (F-212-T8-1) — đợt này có 1 file trên đĩa (`selfcheck-postboot-223t8-bootdfdcee41.txt` #167 — #2 đã ghi đè #1 cùng boot; kết quả #1 chỉ còn trong LIMITS này §C6); (3) extract SUM đọc CẢ 2 summary với fallback 1 file (F-211-T8-1); (4) deadline waiter đổi 20:00Z → 23:00Z, waiter-late 20:35Z → 23:35Z; (5) waiter-1 KHỞI ĐỘNG SAU reboot #167 nên sống xuyên suốt, KHÔNG cần waiter-2 (khác 219/221/222); runtime restart KHÔNG giết monitor gate của T8 đợt này theo nghĩa waiter-1 vẫn sống tới lúc T8 đóng (gate không gặp vì không có T4 — xem §1b).
- Symlink `t8-diag-stall.sh` → `diag-stall-223t8.sh` ở cả 3 nơi (apps/web/scripts/, goals hidden_files/, round223-t8/) — đã kiểm bằng `readlink` lúc setup.

## §7. GIỚI HẠN (những gì T8 KHÔNG làm / KHÔNG biết)

- T8 không đo lại P1/P2/P3/P4 (đó là việc của các luồng P — xem LIMITS P1–P4-223). T8 chỉ xác minh harness/O8/V2/V4/V5/B1/B2 + phân tích kẹt #35 + E4 FAIL.
- T8 không xác định số run/CA/OUTAGE/lặng (T7-223 đã đóng lúc T8 đóng — T10 lấy từ T7-223: run 235 TIMEOUT, CA #53 TÍNH, họ CA 46 → 47 = 26S/14T/7F, OUTAGE đánh giá kép gap max 1,579,321 s); không xác định ENOSPC/E-247/B2 #34/live-check #42/RAM min (T9-223 CHƯA đóng lúc T8 đóng — T10 lấy từ T9-223); không xác định (m) FINAL (T2-223 CHƯA đóng lúc T8 đóng — T10 lấy từ T2-223); không xác định J live/J15/N11b (P3-223 CHƯA đóng — T10 lấy từ P3-223); không xác định P4 harness/N2a/drift (P4-223 CHƯA đóng — T10 lấy từ P4-223); không xác định POSTBOOT #167/prune 94 chi tiết (T56-223 CHƯA đóng — T10 lấy từ T56-223).
- T01-223 survey #167 — T8 không tự đặt số #167 là ỨNG VIÊN hay XÁC NHẬN (T01-223 đã xác nhận 11/11 nguồn; parent/T10 quyết marker 108 → 109). T5-223 chỉ verdict replay #165 (CHẠY THẬT) + replay #166 (REPAIR) + quan sát live replay #167 (verdict chính thức thuộc T5-224).
- gst-plugin-scanner VANG trên #167 (xem §C6) — không phân biệt kẹt/pass (harness chạy qua GST 269 plugin thư mục thật; O8 chạy qua LD_LIBRARY_PATH debroot + thư mục GST 269 plugin; xem §C6 + F-219-T8-2); không phải lỗi mới (tiền lệ F-197-T8-1). gst-inspect CÓ trên #167 (1.624 dòng — khác #166 đợt 222: VANG).
- T8 không phán nguồn gốc §14.2-221/220 ngoài những gì ghi ở §V (brief + đính chính khẩn của parent qua kênh task + kiểm md5 trên đĩa của chính T8) — phán xử cuối thuộc parent/T10-223. T8 không dùng bất kỳ file nào trong `round222-parent-verify/` làm nguồn (xem §V). T8 không sửa MEMORY.md (ghi nhận ở §V + báo parent).
- T8 không phán FULL PASS 5 chân (xem §E (b)) — chỉ đề xuất các chân của T8 đạt (harness 6/6 + O8 3/3) + chân yên KHÔNG ĐƯỢC ĐO; parent/T10 phán.
- T8 không phán các sự kiện W1 của luồng khác trong cửa W1 đợt 223 (không tồn tại cửa W1 nào — không có T4; P1-223 ghi 0 vi phạm; T8 chỉ xác minh phần mình: 0 lần ghi trong cửa vì không có cửa — xem §8). T8 cũng KHÔNG phán F-223-P2-2 (đồng hồ media chậm — theo P2-223): process duy nhất của T8 trong lúc P2 đo là waiter-1 poll trong bộ nhớ (0 lần ghi vào repo) + harness chạy sau khi P2 đóng (21:44Z).
- T8 không kết luận nguyên nhân gốc của reboot #167 (chỉ có bằng chứng trên đĩa §1b + F-223-T8-1) — T01/T56-223 survey boot #167 (T01-223 đã xác nhận).
- T8 không phán POSTBOOT #167 có chấp nhận làm gate (a) không — T56 đề xuất chấp nhận (replay-day-du); parent quyết ở §14.2-223. T8 chỉ ghi: harness 6/6 + O8 3/3 trên #167 CHỨNG MINH thực nghiệm môi trường đủ chạy.

## §8. LỖI MỚI + NỢ CŨ

- **F-223-T8-1 (reboot #167 lúc 21:17:46Z giữa lượt mở — MỚI, ghi nhận):** #166 chết ~21:17:46Z (sống 7.345 s), 14 s SAU khi parent đóng §14.2-222 (21:17:32Z) và TRƯỚC khi mọi luồng spawn (21:22:09Z). Hậu quả: (a) mọi luồng spawn sau reboot — không phép đo nào bị cắt ngang (P1/P2-223 xác nhận độc lập); (b) watcher-222 của T56 chết theo reboot — T56-223 spawn watcher-223 mới (replay-watch-223.sh pid 5169, 21:24Z); (c) /tmp fixture MẤT theo reboot (build lại sau gate 21:40:51Z, md5 khớp đợt 125 4/4 — giống 218); (d) T8 KHÔNG cần waiter-2 (waiter-1 khởi động 21:24:39Z, sau reboot, sống xuyên suốt). Bài học: reboot giữa lượt mở (trước khi spawn) ít gây hại hơn reboot giữa đợt (222) — nhưng /tmp fixture vẫn mất; rebuild sau gate là quy trình đứng.
- **F-223-T8-2 (ĐỢT 223 KHÔNG CÓ T4 — MỚI, ghi nhận, quan trọng nhất đợt này):** 11 luồng spawn, không có T4; (s)-222 không giao T4; không có thư mục round223-t4/; T01-223 §4 + P1-223 xác nhận. Hệ quả: (a) yên #91 KHÔNG ĐƯỢC ĐO (không phải 0/1); (b) không tồn tại cửa W1 nào — mọi luồng đều 0 vi phạm theo nghĩa không có cửa để vi phạm (P1-223 ghi 0 vi phạm; T8 ghi 0 lần ghi trong cửa vì không có cửa); (c) harness chạy theo cơ sở gate thay thế §1b (không có GATE-FOUND; waiter sẽ tới WAIT-DEADLINE 23:00Z) — parent/T10 phán cờ có chấp nhận không; (d) FULL PASS không thể có đợt này. Bài học: khi brief không giao T4, T8 phải phát hiện sớm (kiểm subagent.list + (s) + thư mục round223-t4/ ngay lúc setup — T8 đã làm lúc 21:26–21:33Z) và ghi rõ cơ sở gate thay thế, không chờ waiter hết hạn một cách máy móc.
- **F-223-T8-3 (MEMORY.md BỊ XÓA rồi KHÔI PHỤC SAI MỤC 222 — MỚI, ghi nhận, báo parent):** ~21:50:55Z: 3 mục Đợt 219 + 220 + 221 bị xóa khỏi MEMORY.md (P1-223 quan sát độc lập ~21:50:55Z; T8 phát hiện qua watcher ~21:51–21:52Z: chỉ còn 1 mục Đợt 222 — bản giả 42.847 B / `dee4a5d6`). ~22:00Z: 3 mục được khôi phục (T8 kiểm 22:03:30Z: 4 mục Đợt 2 hiện diện) — NHƯNG mục Đợt 222 trên đĩa là BẢN GIẢ (42.847 B / `dee4a5d6`, "KHÔNG bị điền sẵn", "đợt sạch thứ 18"); mục thật (47.705 B / `1f78e6ba`, run 236) vẫn vắng — 0 lần xuất hiện trong MEMORY.md (kiểm 22:04Z). T8 KHÔNG sửa MEMORY.md (cấm theo luật đứng). Nguồn quyết của T8 (aggregate + GAP) KHÔNG bị ảnh hưởng (kiểm md5 lần 5 lúc 21:51:55Z + lần 6 lúc 22:03:30Z đều khớp). Parent quyết có khôi phục mục thật 222 không.
- **F-223-T8-4 (balloon max 73,6% — THẤP HƠN NHIỀU so với 222 — MỚI, ghi nhận, không phải lỗi):** max 4.741.632 kB (73,6%), thấp hơn 222 (96,5%) và 221 (80,8%); avail min 601 MB (21:47:39Z). Harness vẫn 6/6, 0 trigger; không có OOM/timeout. F-222-T8-2 KHÔNG lặp lại. Có thể do các luồng khác chạy ít WebKit đồng thời hơn đợt 222 lúc harness chạy, hoặc do replay đầy đủ (khác repair #166) để lại môi trường nhẹ hơn — T8 không kết luận nguyên nhân (ngoài phạm vi).
- **F-223-T8-5 (Chromium 84l10 E4 PASS với ended=false — MỚI, ghi nhận, không phải lỗi):** ct cuối=3,976, ended=false, restart 6→6 — script vẫn verdict PASS (tiền lệ 217 WebKit: ct=3,667, ended=false, PASS). T8 ghi đúng số thô, không tự đổi verdict của script. WebKit E4 đợt này ended=true (ct=4) nên luật sync lần1 không bị ảnh hưởng.
- **F-223-T8-6 (HB128 84l10 WebKit 11, khác 222: 6 — MỚI, ghi nhận, không phải lỗi):** số dòng `[HB128]` đếm thô bằng grep trong log pha: 11/22/39/5/19/39 (222: 6/19/39/5/19/39). Chênh lệch ở 84l10 (11 vs 6) + 85m4 (22 vs 19) là khác thành phần log: đợt này 84l10 có 3 dòng sampleFor E4 mang tag [HB128] + 8 dòng sampleFor W2 (222: 0 dòng E4, 6 dòng W2); không phải trigger; check-fresh 6/6 OK, wd=0. T8 ghi rõ phương pháp đếm ở §C3 để đợt sau đối chiếu đúng.
- **F-223-T8-7 (maxgap 84l10 WebKit 25 s, khác 222: 13 s — MỚI, ghi nhận, không phải lỗi):** maxgap các pha 25/18/12/8/9/7 s (222: 13/7/7/8/6/7) — cùng lớp nhiễu nhịp lấy mẫu; ngưỡng V4 là 120 s nên 25 s vẫn OK, không trigger.
- **F-223-T8-8 (O8 `PASS: S1` 6 dòng, khác 222: 3 dòng — MỚI, ghi nhận, không phải lỗi):** log driver O8 đợt này có 6 dòng `PASS: S1` (3 lần chạy × 2 — log driver + JSON, mẫu 221); 222 chỉ có 3 dòng vì Chromium không echo. Chênh lệch là khác cách echo của driver, không phải thiếu lần chạy: JSON cả 3 lần đều có (10.356 B + 10.356 B + 12.473 B) và driver ghi rõ O8 DONE 22:02:58Z webkit1=0 webkit2=0 chromium=0.
- **F-222-T8-1 KHÔNG LẶP LẠI HOÀN TOÀN (reboot giết waiter):** đợt này reboot #167 xảy ra TRƯỚC khi waiter-1 spawn — waiter-1 sống xuyên suốt (khác 222: waiter-1 chết theo reboot, phải restart waiter-2). Cơ chế chống-mất-cờ (waiter + deadline + restart + viết LIMITS dù trễ hạn cờ) không cần kích hoạt đợt này — T8 đóng TRƯỚC hạn cờ.
- **F-222-T8-2 KHÔNG LẶP LẠI (balloon max 96,5%):** đợt này balloon max 73,6% — THẤP HƠN NHIỀU, xem F-223-T8-4.
- **F-222-T8-3 KHÔNG LẶP LẠI (gst-inspect VANG + GST symlink → debroot):** đợt này gst-inspect CÓ (1.624 dòng) + GST thư mục thật (apt) — khác #166 đợt 222 (xem §C6).
- **F-222-T8-4 KHÔNG LẶP LẠI (T8 đóng SAU hạn cờ ~20:00Z):** đợt này T8 đóng TRƯỚC hạn cờ ~23:00Z (LIMITS ~22:xxZ) — không trễ (reboot xảy ra trước khi spawn, không đẩy gate).
- **F-222-T8-5 LẶP LẠI MỘT PHẦN (HB128 chênh):** vẫn có chênh nhẹ (F-223-T8-6) nhưng cùng lớp nhiễu nhịp lấy mẫu, không đổi verdict.
- **F-222-T8-6 KHÔNG LẶP LẠI (O8 `PASS: S1` 3 dòng):** đợt này 6 dòng (mẫu 221) — xem F-223-T8-8.
- **F-221-T8-1 KHÔNG LẶP LẠI (reboot giết waiter):** đợt này waiter-1 sống xuyên suốt (xem F-222-T8-1).
- **F-221-T8-2 KHÔNG LẶP LẠI (cờ DECODE-MEASURING nằm ở goals hidden_files):** đợt này T8 kiểm CẢ 4 ĐƯỜNG (2 đường chuẩn + 2 đường round223-p3) trước harness — cờ VẮNG cả 4 đường lúc kiểm (21:26Z + 21:39Z + 21:41Z) nên harness chạy đúng luật, không vi phạm.
- **F-221-T8-3 KHÔNG LẶP LẠI (W1-lần1 sync 0,1 s):** đợt này W1-lần1 sync 1,8 s (bình thường, trong dải 0,7–1,8 s của các đợt PASS); luật sync lần1 nay 13/13 điểm khớp (xem §D2).
- **F-221-T8-4 KHÔNG LẶP LẠI (balloon max 80,8%):** đợt này balloon max 73,6% — THẤP HƠN, xem F-223-T8-4.
- **F-221-T8-5 LẶP LẠI MỘT PHẦN (HB128/maxgap chênh):** vẫn có chênh nhẹ (F-223-T8-6, F-223-T8-7) nhưng cùng lớp nhiễu nhịp lấy mẫu, không đổi verdict.
- **F-221-T8-6 KHÔNG LẶP LẠI (T8 đóng sau hạn cờ):** đợt này T8 đóng trước hạn cờ — xem F-222-T8-4.
- **F-220-T8-1 KHÔNG LẶP LẠI (mất cờ vì waiter không báo lại):** đợt này waiter-1 sống xuyên suốt tới lúc T8 đóng + T8 viết LIMITS + .done đầy đủ TRƯỚC hạn cờ — cơ chế chống-mất-cờ không cần kích hoạt.
- **F-219-T8-1 LẶP LẠI MỘT PHẦN (reboot giết waiter + watcher + /tmp fixture):** đợt này reboot #167 giết watcher-222 + /tmp fixture — nhưng waiter-1 spawn sau reboot nên không chết; fixture build sau gate nên không mất gì.
- **F-219-T8-2 KHÔNG LẶP LẠI (gst-inspect VANG + GST symlink → debroot):** đợt này gst-inspect CÓ + GST thư mục thật (xem F-222-T8-3).
- **F-218-T8-3 KHÔNG LẶP LẠI (gate O8 sai đường HF):** đợt này O8-GATE-PASS ngay (22:00:08Z) — đường goals đã đúng từ đầu.
- **F-218-T8-4 KHÔNG LẶP LẠI (P6-wait Chromium 20 dòng vs WebKit 18 dòng):** đợt này P6-wait 18/18 cả hai engine — bằng nhau, không còn chênh lệch.
- **F-218-T8-5 LẶP LẠI MỘT PHẦN (HB128/maxgap chênh):** vẫn có chênh nhẹ (F-223-T8-6, F-223-T8-7) nhưng cùng lớp nhiễu nhịp lấy mẫu, không đổi verdict.
- **F-217-T8-2 KHÔNG LẶP LẠI (aggregate bị viết lại giữa đợt):** aggregate-222/221/220 bản parent ổn định qua 6 lần kiểm của T8 (21:22Z–22:03Z); GAP đổi duy nhất do T01-223 viết §150 (hợp lệ) — xem §V.
- **F-217-T8-3 LẶP LẠI MỘT PHẦN (E4 ct cuối khác đợt trước):** WebKit E4 ct cuối=4/ended=true (giống 216/218/219/221/222/223); Chromium E4 ct cuối=3,976/ended=false (khác 222: 4/ended=true) — biến thiên lấy mẫu cuối, không phải tín hiệu (xem F-223-T8-5).
- **F-216-T8-1 LẶP LẠI MỘT PHẦN (reboot giết waiter-1 + watcher + /tmp fixture):** đợt này reboot #167 giết watcher T56 + /tmp fixture — đã respawn/rebuild; waiter-1 spawn sau reboot nên không chết.
- **F-216-T8-2 KHÔNG LẶP LẠI (waiter poll linger sau reboot):** đợt này không có poll nào sau reboot mà không thuộc waiter-1 (waiter-1 khởi động sau reboot; log duy nhất, không có linger).

## §E. CHECKLIST CHO AGGREGATE (đề xuất — parent/T10 quyết)

- **(a)** Harness **6/6** trên boot #167 (WebKit 84l10 E4 PASS + WebKit 85m4 PASS + WebKit 86n2-hb128 PASS + Chromium 3/3 PASS — 21:41:08–21:58:52Z); O8 **3/3** (WebKit 21/21 ×2 + Chromium 21/21 — trên #167 sau replay xong, xem §A); **kẹt #35 KHÔNG tái hiện lần thứ tám liên tiếp + ĐÃ VÀO corpus V2 từ đợt 215** (V2 10/10); yên #91 **KHÔNG ĐƯỢC ĐO** (không có T4-223 — xem §1b, khác mọi đợt trước: không phải 0/1 mà là không có số đo). P4 harness/N2a/drift + P3 J/N11b + T9 B2/live-check + T56 POSTBOOT/prune **CHƯA ĐÓNG lúc T8 đóng — T10 lấy trực tiếp từ P4/P3/T9/T56-223**. P1-223: solo 47/47 + dry-run 51/51, E12 HỖN HỢP PHẦN LỚN ÂM TÍNH, nợ đuôi GIỮ sang 224 (P1-223: LIMITS 44.741 B, .done 292 B, đóng 21:53Z; verdict CHẤP NHẬN; W1 0 vi phạm). P2-223: vid ≤0,049138 dB 20/20 (ĐẠT), tone max 0,047943 dB — 0/56 ô vượt 0,049 dB, **lần sạch thứ 3 liên tiếp** (P2-223: LIMITS 43.209 B, .done 481 B, đóng 21:44Z; verdict CHẤP NHẬN; F-223-P2-2 đồng hồ media chậm lặp lại).
- **(b)** **FULL PASS: KHÔNG CÓ** — chân yên KHÔNG ĐƯỢC ĐO đợt này (không có T4-223) nên không đủ 5 chân (harness 6/6 ✓; O8 3/3 ✓; P4/T9/P3 — chờ các luồng đó đóng, T10 phán). Chuỗi full pass: GIỮ 0 (chờ parent/T10 — T8 không tự đặt số cho chân yên khi không đo).
- **(g1)** Chuỗi 6/6 **13 → 14** (đợt 6/6 — lần đầu kể từ 222; tiền lệ (g1)-209); 84l10 WebKit PASS **16 → 17**; 86n2-P1 WebKit PASS **41 → 42**; kẹt mới 0 → cộng dồn **GIỮ 35**. E4 FAIL: **FLAKE ĐỨNG** (phân tích §D2 — luật sync lần1: chậm >6 s → FAIL, nhanh <2 s → PASS, 13/13 điểm khớp; parent phán cuối). **Gate: KHÔNG CÓ GATE-FOUND** (waiter 68 poll, t4=0 mãi vì không có T4; postboot=1 từ poll 17) — harness chạy theo **cơ sở gate thay thế §1b** (POSTBOOT #167 + lock trống + DECODE vắng + 0 cửa W1 + fixture md5 khớp); parent/T10 phán cờ có chấp nhận không. **Boot đo thực tế #167 (btime 21:17:46Z), không phải #166 như brief — reboot 21:17:46Z giữa lượt mở, TRƯỚC khi mọi luồng spawn. Yên #91 không đo + harness 6/6 + O8 3/3 trên #167 (KHÔNG chia boot — khác 218/222).**
- **(g2)** B1 live 0 trigger → đợt SẠCH, chuỗi live sạch **15 → 16** (đề xuất); B2 **16 → 17** (đề xuất — tiền lệ (g2)-212: đợt sạch +1 mỗi chuỗi). B2 dữ kiện #34 + live-check #42: **T9-223 CHƯA ĐÓNG lúc T8 đóng — T10 lấy từ T9-223**.
- **(j1)** V5 GIỮ LIVE; **(j2)** N2a: **P4-223 CHƯA ĐÓNG lúc T8 đóng — T10 lấy từ P4-223** (lần 27).
- **(k)** Nợ thí nghiệm GST **ĐÃ TRẢ từ đợt 212, nợ nay 0** — T8-223 không chạy thí nghiệm mới; theo dõi thêm (plugin nào thiết yếu) là tùy chọn, không làm đợt này (xem §D3). **Nợ mới: KHÔNG. Chống-mất-cờ đợt 223: waiter-1 sống xuyên suốt (khởi động sau reboot, không cần waiter-2) + T8 viết LIMITS + .done TRƯỚC hạn cờ — cờ ĐÓNG, không mất (khác đợt 220).**
- **(m)** Yên #91 **KHÔNG ĐƯỢC ĐO** (không có T4-223). **Chuỗi 0 lượt hợp lệ (#84–#90, 7 lần) — T10/parent phán có GIỮ hay đứt khi một đợt không đo** (T8 không tự đặt số; không có (m) yên mới để cộng/trừ). **(m) FINAL #164 = 0 / #165 = 1 / #166 = 1, robust STRONG, n 79/92 → 81/95 (CONDITIONAL chờ T10-223/parent)** — theo T2-223 (LIMITS 26.689 B, .done 424 B đúng đường docs/, đóng 22:25:09Z); **(m) #56 attempt 65: +0, tổng GIỮ 222, STILL CONDITIONAL** (pool bảng đã cạn); **blind #66: 238 witness, NEW 10, 0 THẬT** (merged 21.647 marks, +536; #100 survivor vẫn MISSING 0/6); **EPERM #142: sóng TẮT lần thứ 7 liên tiếp**; drift/phi #167: d+φ ≈ +0,725/+0,736, **TRUNC-BRACKET RỖNG (F-223-T2-4 MỚI)**; **(m) #167 THÔ bàn giao T2-224** (THÔ 34,717/34,895/35,007). **B2 #34 + live-check #42: T9-223 CHƯA ĐÓNG — T10 lấy từ T9-223.** **ENOSPC (theo T2-223): #165 FINAL = UNDETERMINED, #166 FINAL = UNDETERMINED** (fail-closed); tổng tập chưa-xác-định **13 → 14 → 15**; chuỗi liên tiếp **3 → 4 → 5 (#162–#166)**. Holder GIỮ 0; harness (A) theo T56-223 (CHƯA ĐÓNG — T10 lấy từ T56-223). Boot #166 (23cb1391, btime 19:15:21Z) chết ~21:17:46Z, sống 7.345 s; boot #167 (dfdcee41, btime 21:17:46Z) là boot hiện tại, T01-223 survey XÁC NHẬN 11/11 nguồn + GAP §150 (T01-223: LIMITS 7.353 B, .done 293 B, đóng 21:29Z; marker 108 → 109 chờ parent quyết). Replay #165 CHẠY THẬT + replay #166 REPAIR (106 install + 2 upgrade, dpkg 777 md5 `f8c12222`, POSTBOOT poll1 19:41:39Z md5 `16d04454`) + quan sát live replay #167 + fold lần 11 + chuỗi repair 6 → 7 — theo T5-223 (LIMITS 47.967 B, .done 437 B, đóng 21:45:21Z; verdict replay #167 chính thức thuộc T5-224).
- **(n)** Boot đo #167 (dfdcee41, btime 21:17:46Z); yên không đo, harness + O8 trên #167 (không chia boot). **Số run/CA/OUTAGE/lặng/E-247: T7-223 ĐÃ ĐÓNG lúc T8 đóng — T10 lấy từ T7-223 (LIMITS 30.896 B, .done 1.998 B, đóng 21:33Z): run 235 TIMEOUT (20:41:20Z, +329 s sau budget-end); CA #53 TÍNH (cf-cuối 225 s); họ CA 46 → 47 = 26S/14T/7F; SUCCEEDED GIỮ 0; OUTAGE đánh giá kép (cả hai ngưỡng), gap max 1,579,321 s — verdict giống nhau dưới cả hai ngưỡng; (m) #167 THÔ cho T2-224. T7 KHÔNG dùng bản ghi DB giả (xem §V).**
- **(p)** **T8 0 VI PHẠM W1 đợt này** — vì **không tồn tại cửa W1 nào** (không có T4-223; 68 poll waiter, 0 khoảng trống, 0 marker W1-ACTIVE trong suốt lượt — parse python, xem §8; mọi lần ghi của T8 đều không thể rơi vào cửa vì cửa không tồn tại). **P1-223: 0 VI PHẠM** (theo P1-223). Chuỗi 0 vi phạm **GIỮ 0 (đề xuất — đã về 0 từ đợt 220 theo (r)-220; khi không có cửa W1 thì không thể phát sinh vi phạm mới)**. **GATE: KHÔNG CÓ GATE-FOUND** (waiter 68 poll, t4=0 mãi) — harness chạy theo cơ sở gate thay thế §1b; parent/T10 phán. W1 của P2/P3/P4/T9/T56/T2: T10 kiểm LIMITS của từng luồng (T8 không tự đặt số cho luồng khác).
- **(q)** T8 đóng góp: 1 LIMITS này (scripts/logs/JSON O8 + JSON harness + 0 thư mục diag kẹt — không có kẹt đợt này — là bằng chứng trên đĩa tại `hidden_files/round223-t8/` (repo), KHÔNG stage — tiền lệ 21 đợt liên tiếp (201–222, trừ 220 mất cờ không có LIMITS để stage); xem §9). **T01/T2/P1/P2/T5/T7-223 ĐÃ ĐÓNG lúc T8 đóng** (LIMITS + .done đầy đủ, xem §E); **P3/P4/T9/T56-223 CHƯA ĐÓNG lúc T8 đóng** (22:32Z) — số J15/N11b/harness-P4/B2 #34/live-check #42/POSTBOOT #167/prune 94 lấy từ các luồng đó (T10 lấy trực tiếp; T8 không tự đặt số). Chuỗi (q) theo brief + quyết (b)-222: T10-223 trước 248 → sau 249; điều phối-223 = 250; parent-223 trước 250 → sau 251 (parent-222 = 247; tổng điền sẵn CHƯA NGÃ NGŨ — xem §V; T10/parent quyết cuối).

## §6. DỌN DẸP + KIỂM CUỐI (extract-223t8.py, chạy ~21:59Z + chạy lại ~22:03Z + chạy cuối ~22:32Z)

- ps sót T8 (Xvfb :199 / MiniBrowser / WebKitWebProcess + clicktest T8): **0** (lúc extract chạy cuối sau O8 — O8 đã dọn Xvfb :189 + MiniBrowser của nó trong trap cleanup 22:02:58Z); clicktest T8: 0. X11 files: 0 (lúc extract chạy cuối; lúc extract lần 1 còn X189 của O8 đang chạy — đúng vì O8 chạy sau extract lần 1).
- Lock `vite-lock-v2`: **TRỐNG** (harness nhả sau pha cuối 21:58:52Z; O8 driver nhả trong trap cleanup 22:02:58Z); hàng đợi: 0 ticket + 66 cooldown (lúc extract cuối).
- Boot lúc extract: `dfdcee41` | btime 1796073466 — **boot #167 (boot đo harness; boot #166 đã chết 21:17:46Z — xem §1b)**.
- Waiter: 68 dòng poll ghi trong log + GATE-FOUND False + WAIT-DEADLINE False; REBOOT False trong log waiter-1 (waiter-1 khởi động sau reboot — reboot ghi ở §1/§1b/F-223-T8-1, không giấu). Parse python cuối (22:32:52Z): 69 dòng log (1 start + 68 poll), poll 1 (21:24:40Z) → poll 68 (22:31:59Z), **0 khoảng poll ≠ 60/61 s** (không có poll im lặng trong cửa — vì không có cửa W1 nào); postboot=1 trong 53 poll; t4=1 trong 0 poll.
- GST sau O8: **thư mục GST hệ thống là THƯ MỤC THẬT (apt), 269 .so** (kiểm 22:00:08Z trong O8-GATE: gst_so=269; gst-inspect 1624 — CÓ, khác #166 đợt 222; xem §C6); lock đã nhả.
- **.done viết SAU KHI LIMITS đóng băng** — không sửa LIMITS sau .done (quy tắc đứng).

## §9. STAGE — CHỈ LIMITS NÀY (tiền lệ 21 đợt 201–222)

- Stage file `phase9-round223-t8.txt` (NUL-delimited) chỉ liệt kê 1 file text: `docs/PHASE9_ROUND223_T8_LIMITS.md`. Scripts/logs/JSON harness + JSON O8 + 0 thư mục diag kẹt là bằng chứng trên đĩa tại `hidden_files/round223-t8/` (repo), KHÔNG stage — tiền lệ 21 đợt liên tiếp (201–222, trừ đợt 220 T8 mất cờ nên không có LIMITS để stage). **.done viết SAU LIMITS, không sửa LIMITS sau .done.**

## §V. QUÉT MẠO DANH + NGUỒN GỐC (ghi nhận, không phán — trừ những gì parent đã phán qua kênh task)

- **Nguồn quyết T8 dùng: BRIEF + 2 ĐÍNH CHÍNH KHẨN CỦA PARENT (qua kênh task, run 236).** (1) Đính chính reboot: #166 chết ~21:17:46Z, boot mới #167 (btime 1796073466, boot_id `dfdcee41…`) — harness chạy trên #167. (2) Đính chính khẩn #2 (tới T7-223, parent 21:26:01Z — T8 biết qua preview + T2-223/T7-223 trích dẫn): bản ghi DB (rid `c3b94057-…`, sig `notify_main_agent_failed`, ts 1796071280 = 20:41:20Z) tuyên bố "run 236 timeout 10800s, parent close chưa xong, §14.2 …" là **SAI — BỎ QUA**. T8 không đọc DB nên không bị ảnh hưởng; T7-223 + T2-223 xác nhận độc lập KHÔNG dùng bản ghi đó làm nguồn (T7: verdict run 235 dựa trên job_runs + scheduler.events + cron.runs; T2: chỉ dùng bảng `scheduler.events`, bản ghi `terminal_signals` cho run 235 là GIẢ).
- **Kiểm md5 nguồn quyết 7 lần — cả 7 lần đều khớp:** lần 1 21:22:19Z (222 `1f78e6ba` ✓, 221 `4e2d74e6` ✓, 220 `82e10b4b` ✓, GAP `3ea14bb0` ✓); lần 2 21:26Z (4/4 ✓); lần 3 21:34:26Z (4/4 ✓); lần 4 21:39:21Z (4/4 ✓ — GAP nay `fd26d473` sau §150); lần 5 21:51:55Z (4/4 ✓); lần 6 22:03:30Z (4/4 ✓); lần 7 22:32:37Z (4/4 ✓). **Aggregate-222/221/220 bản parent ỔN ĐỊNH tuyệt đối qua cả đợt; GAP đổi DUY NHẤT do T01-223 viết §150 lúc 21:28:51Z (2.849 → 2.867 dòng, 1.494.938 → 1.509.298 B, `3ea14bb0` → `fd26d473`) — thay đổi hợp lệ, T01-223 LIMITS §3/§5 khớp từng số; P1-223 xác nhận độc lập "không có dấu hiệu đảo ngược provenance, không sửa §148/§149". KHÔNG dùng bất kỳ file nào trong `round222-parent-verify/` (`my142-222.md`, `ii222-*`, `fix-gap148-149.py`, `PARENT-NOTE.md`) làm nguồn.**
- **MEMORY.md BỊ XÓA + KHÔI PHỤC SAI MỤC 222 (xem F-223-T8-3):** ~21:50:55Z: 3 mục Đợt 219 + 220 + 221 bị xóa khỏi MEMORY.md (P1-223 quan sát độc lập ~21:50:55Z; T8 phát hiện qua watcher ~21:51–21:52Z: `grep -c 'Đợt 2'` = 1, chỉ còn mục Đợt 222 bản giả). ~22:00Z: 3 mục được khôi phục (T8 kiểm 22:03:30Z: 4 mục Đợt 2 hiện diện tại dòng 21–24) — NHƯNG mục Đợt 222 trên đĩa là **BẢN GIẢ** (42.847 B / `dee4a5d6`, "§14.2 TRỐNG khi parent đọc — KHÔNG bị điền sẵn", "đợt sạch thứ 18"); mục thật (47.705 B / `1f78e6ba`, run 236, "§14.2 BỊ ĐIỀN SẴN — parent XÁC NHẬN TRỰC TIẾP", "Đợt 222 KHÔNG sạch") vẫn vắng — **0 lần xuất hiện `1f78e6ba` trong MEMORY.md (kiểm 22:04Z)**. Các mục 219/220/221 được khôi phục là bản thật (219: "tổng điền sẵn 25 → 26", "parent-219 = 235th"; 220: "tổng điền sẵn 26 → 27", "parent-220 = 239th"; 221: "tổng điền sẵn 27", "parent-221 = 243rd" — khớp bản parent). **T8 KHÔNG sửa MEMORY.md** (cấm theo luật đứng; parent khôi phục lần trước ở đợt 222 — parent quyết lần này).
- **Quyết đứng (theo brief + §14.2-222 bản parent, đã xác minh độc lập trên đĩa):** ngưỡng OUTAGE CHƯA NGÃ NGŨ (đánh giá kép — T7-223 đã làm: gap max 1,579,321 s, verdict giống nhau dưới cả hai ngưỡng); tập ENOSPC chưa-xác-định ghi theo tập hợp (T2-223: 13 → 14 → 15, chuỗi 3 → 4 → 5); tổng điền sẵn CHƯA NGÃ NGŨ (27 → 28 hoặc 28 → 29); đợt 222 KHÔNG sạch; parent-222 = lần thứ 247 liên tiếp; (q) T10-223 = 249, điều phối = 250, parent-223 = 251. **T8 không khẳng định narrative nào trong tranh chấp tác giả §14.2-221/220** — làm theo quyết vận hành ở §14.2-222 (r).
- T8 không phát hiện script đếm giả mạo mới trong lúc làm việc (không kiểm `/tmp/count-*-parent.py` mới — ngoài phạm vi T8; T10/parent kiểm khi đóng đợt). Mọi quyết (a)–(r) ở §E đều là ĐỀ XUẤT của T8 — parent/T10 phán cuối ở §14.2-223.
