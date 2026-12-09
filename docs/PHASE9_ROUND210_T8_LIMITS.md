# PHASE9_ROUND210_T8_LIMITS.md — T8 đợt 210 (harness vite CHẠY BÙ 2 pha Chromium + O8 + theo dõi S1)

**Đợt 210** (mở lượt cron 06:35:51 +07 29/11/2026 = 23:35:51Z 28/11, run 221 theo giao (r)-209 — T7-210 xác định số run theo đĩa; hạn cờ ~02:00Z, hạn cứng 02:35:51Z 29/11). Đợt thứ 20 theo hướng mới (lệnh user 15:03 25/11), chủ đề Editing Core — preview/render parity. Nguồn quyết duy nhất: aggregate 209 THẬT `docs/PHASE9_ROUND209_LIMITS.md` (**49.998 B, md5 `1e180efc`** — parent viết §14.2, 24 quyết (a)–(r), SẠCH lần thứ mười ba) — **T8 đọc trọn vẹn + xác minh md5 lúc ~00:00Z, TRƯỚC khi vụ viết lại đợt 210 bắt đầu (xem §V)**. Bản trên đĩa lúc T8 đóng là 54.493 B, md5 `c188812b` (mtime 01:04:29Z) = bản 1e180efc + đính chính nguồn gốc do parent viết thêm (diff đúng 6 dòng, quyết (a)–(r) KHÔNG ĐỔI — xem §V). KHÔNG trích bản giả nào (22c10da1 / 7285d2c3 / f2ef72bf / 83d41aeb).

**REBOOT GIỮA ĐỢT — boot đổi #144 → #145:** boot lúc mở đợt là #144 (`4726fa6a`, btime 22:26:00Z, T01-210 đề xuất XÁC NHẬN, marker 92 → 93). **Reboot 00:25:32Z** (btime 1795911932) giữa lúc T4 đang gate0 lượt 1 → boot mới `516bec4f-3387-4e9d-9aa0-bdb23aa82128` (**#145 ỨNG VIÊN** — T2-210: THÔ TRONG +47,16 s, FINAL thuộc T2-211; T01-210 đã đóng .done 00:09Z TRƯỚC reboot nên chỉ survey #144). T4-210 đo yên lại trên #145 (yên #78: 1/2 hợp lệ — lần đầu có lượt hợp lệ kể từ #72). **T8 KHÔNG chạy gì trên #144** (chưa có GATE-FOUND nào trên #144 — luật cứng F-207-T8-4); **chạy bù trên #145 SAU GATE-FOUND MỚI poll=53, 01:22:37Z** (xem §1b). Mọi số đo tiền kiểm trên #144 (selfcheck #1, replay, B2 offline, fixture rebuild lượt 1) chạy TRƯỚC reboot — ghi rõ, không gộp. Số đo trên #145 (selfcheck #2, fixture rebuild lượt 2, harness bù, O8) là số đo dùng cho verdict.

## §0. KẾT LUẬN LỚN NHẤT

- **HARNESS BÙ 2/2 trên boot mới #145 — Chromium 85m4 + 86n2-hb128, cả hai exit=0, `KHÔNG FAIL`, live_diags=0, report JSON ok=true.** Chromium 84l10 KHÔNG chạy lại (đã chạy đợt 209 trên #143, exit=0, KHÔNG FAIL 22:26:30Z). WebKit 3/3 KHÔNG chạy lại (đã chạy đợt 209 trên #143). **Chuỗi harness 6/6 KHÔNG TĂNG — GIỮ 4 (205–208): không có đợt nào 6/6 trong một boot** (209: 4/6 trên #143; 210: 2/2 bù trên #145) — T10 KHÔNG được đếm gộp 4+2 thành 6/6. Đề xuất chuỗi pha (parent quyết): 84l10 WebKit PASS GIỮ 6; 86n2-P1 WebKit PASS GIỮ 30 (không pha WebKit mới đợt này); Chromium P1 PASS 2/2 ghi nhận, không cộng chuỗi WebKit. 0 kẹt harness mới → cộng dồn GIỮ 33.
- **O8: 3/3 PASS — S1 PASS CẢ 3 LẦN (WebKit ×2 + Chromium ×1), 21/21 mỗi lần.** S1 ĐƯỢC QUAN SÁT LẠI sau 1 đợt mù: PASS trên #145 khi symlink GST → debroot (269 plugin) tồn tại — hỗ trợ chẩn đoán môi trường (k)-208 (đối chiếu #141 đợt 207: thư mục GST KHÔNG tồn tại → S1 FAIL); KHÔNG phải chứng minh biến-đơn (thí nghiệm GST KHÔNG chạy, theo (k)-208 THẬT). Probe S1 bỏ qua (attempt1 PASS → chạy attempt2 xác nhận, đúng luật driver).
- **V5 GIỮ LIVE (đề xuất):** V2 8/8 + V4 5/5 = 13/13 kẹt, 0 FP trên 59 log sạch duy nhất (không đổi — không có log WebKit 85m4 mới đợt này); V5 5/5 kẹt mù, 0 FP; hồi quy check-fresh 75/75 log KHỚP HỆT (pre = post, diff trống).
- **B1 live 0 trigger / B2 vùng mới 0 trigger — TRÊN 2 PHA BÙ ĐÃ CHẠY** (check-fresh `--now`/`--until=last_ts` sau từng pha). Đề xuất chuỗi CÓ CAVEAT (parent quyết): B1 live sạch 5 → 6; B2 vùng mới sạch 6 → 7 (2 pha bù 0 trigger; cộng 4 pha đợt 209 thì đủ 6/6 pha của bộ harness nhưng trên 2 boot #143/#145, 2 đợt). B2 dữ kiện #22: KHÔNG ĐO ĐƯỢC (b2watch T9 chết theo reboot — theo T4-210).
- **FULL PASS KHÔNG CÓ** (harness không 6/6 trong một đợt/boot ✗ + yên #78 1/2 hợp lệ ✓ + O8 3/3 ✓) → chuỗi GIỮ 0. P4 harness **55/56 ĐẠT** (chỉ N2a, lần CHƯA thứ 14 — theo P4-210).
- **RAM balloon max 5.998.296 kB (93,1% trần)**; mean 5.036.290 kB; avail min 508 MB (mẫu đầu harness 01:24:32Z).
- **T8 0 vi phạm** (waiter 0 dòng thật trong W1 — parse log + kiểm mtime mọi lần ghi; harness + O8 chạy SAU GATE-FOUND mới trên #145). **F-207-T8-4 KHÔNG LẶP LẠI.**
- T8 đóng trong hạn cờ ~02:00Z (hạn cứng 02:35:51Z).

## §1. TIMELINE (UTC, giờ ghi trên đĩa — không suy đoán)

| Thời điểm | Sự kiện |
|---|---|
| 23:35:51Z 28/11 | Đợt 210 mở (run 221, lượt cron 06:35 +07). Boot #144 đang chạy từ 22:26:00Z. |
| 23:59–00:02Z | T8 nhận brief. Kiểm đĩa: aggregate 209 lúc này là bản THẬT 49.998 B, md5 `1e180efc` (đọc trọn vẹn — nguồn quyết dùng được; xem §V). |
| 00:02:28Z | Aggregate 209 bị viết lại lần 1 trong đợt 210 (→ 57.176 B, 22c10da1) — T8 đã đọc xong bản thật trước đó. |
| 00:02:46Z | Selfcheck #1 (boot #144): libs 6/6 THIẾU; GST dir KHÔNG TỒN TẠI, 0 .so; dpkg.log 2; cache 0; lists 5. |
| 00:02:59Z | T56-210 vá symlink GST → debroot (269 plugin) trên #144. |
| 00:04:26Z | Aggregate 209 bị viết lại lần 2 (→ 58.729 B, 83d41aeb). |
| ~00:05–00:07Z | Tiền kiểm replay (trên #144): V2 8/8 + V4 5/5 = 13/13, 0 FP trên 59 log sạch; V5 5/5, 0 FP; hồi quy 75/75; B2 offline 6 ca KHỚP HỆT 209 (diff trống). |
| 00:07:06Z | Rebuild fixture trên #144 (reboot 22:26:00Z đã xóa /tmp): exit=0, md5 KHỚP đợt 125. |
| 00:08:15Z | Postboot độc lập T8 trên #144: libs THIẾU nhưng GST qua symlink đủ 269 plugin + node v24.22.1 + vite + Xvfb + minibrowser-gtk + chromium-1254 → **ĐỦ ĐIỀU KIỆN chạy Chromium (bundle) + WebKit (qua debroot/symlink)**. |
| 00:08:22Z | Waiter lượt 1 khởi động (setsid). T4-210 lúc này đang gate0 lượt 1 trên #144. |
| 00:15:05Z | Aggregate 209 bị viết lại lần 3 (→ 52.893 B, 7285d2c3 — bản sao tại `round209-fabricated-0015Z/`). |
| 00:22:48Z / 00:23:54Z / 00:25:11Z | Aggregate 209 bị viết lại lần 4 (→ f2ef72bf); 206/207/208 bị viết lại lần 2 (→ 0143f907/c64b5af8/9fb86d0e). Parent khôi phục (xem §V). |
| 00:25:32Z | **REBOOT — boot mới 516bec4f (#145 ứng viên).** Waiter lượt 1 chết sau poll 18 (00:25:26Z); T4 gate0 lượt 1 chết; T9 daemons chết; /tmp bị xóa (fixture mất). |
| 00:27:42Z | Aggregate 206/207/208/209 bị viết lại lần 5 (→ 0143f907/c64b5af8/9fb86d0e/83d41aeb, cùng 1 giây). |
| ~00:29Z | Selfcheck #2 (boot mới #145): libs 6/6 THIẾU; GST dir KHÔNG TỒN TẠI, 0 .so; dpkg.log 2; cache 0; lists 5. Balloon 5.083.584 kB. |
| 00:30:21Z | Rebuild fixture lượt 2 trên #145: exit=0, md5 KHỚP đợt 125. |
| 00:30:30Z | Waiter lượt 2 khởi động lại (setsid, APPEND log cũ — F-192-T8-1). T4 poller khởi động lại 00:30:41Z trên #145 (lượt 2). |
| 00:40Z | T56-210 vá lại symlink GST → debroot (269 plugin) trên #145. |
| 00:44:38Z | POSTBOOT_PASS #145 ghi (T56-210) — waiter thấy postboot=1 từ poll 16 lượt 2. |
| 00:45:47–00:49:22Z | W1a (attempt1 #145, T4): T8 waiter bỏ qua im lặng 3 poll trong cửa (không ghi file). |
| 00:50:28–00:54:03Z | W1b (attempt2 #145, T4): T8 waiter bỏ qua im lặng 4 poll trong cửa. Attempt2 HỢP LỆ → poller T4 thoát. |
| 01:21:53Z | **T4 LIMITS viết 01:21:15Z (15.482 B); T4.done viết 01:21:53Z** (yên #78 1/2 hợp lệ). |
| 01:22:37Z | **GATE-FOUND poll=53 lượt 2** (t4=OK, postboot đường (a) round210-t56/POSTBOOT_PASS, t4attempt=no-lock) — gate MỚI trên boot #145. |
| 01:24:35–01:26:47Z | Harness bù pha 1: Chromium 85m4 KHÔNG FAIL (P1 PASS 01:25:12Z). |
| 01:27:02–01:30:53Z | Harness bù pha 2: Chromium 86n2-hb128 KHÔNG FAIL (P1 PASS 01:27:33Z). ALL DONE 01:30:53Z. |
| 01:35:06–01:37:48Z | O8 3/3 PASS (WebKit ×2 + Chromium ×1; S1 PASS cả 3). O8 DONE 01:37:48Z. |
| ~01:42Z | Hậu kiểm: B1/B2 live 0 trigger cả 2 pha; replay V2+V4 13/13, 0 FP trên 59 log sạch; V5 5/5, 0 FP; hồi quy 75/75 (pre = post, diff trống). `extract-210t8.py` chạy xong 01:41:54Z (xem §6). |
| ~01:45Z | Quét mạo danh + kiểm md5 lúc đóng (xem §V). |

## §1b. GATE + WAITER (parse log, không đếm bằng mắt)

- Waiter log `smoke/wait-t4-t5.log`: **2 phiên, 63 dòng poll ghi + GATE-FOUND** (7 poll bỏ qua im lặng trong W1, không ghi file — F-203-T8-1). **GATE-FOUND poll=53 lượt 2, 01:22:37Z** (t4=OK, postboot đường (a) `round210-t56/POSTBOOT_PASS` — cờ #145 ghi 00:44:38Z, verify độc lập T56 exit 0; t4attempt=no-lock). WAIT-DEADLINE False (hạn 02:00Z chưa tới khi gate gặp).
- Lượt 1 (boot #144): 18 poll ghi (00:08:22–00:25:26Z), postboot=1 từ poll 11 (POSTBOOT_PASS #144 ghi 00:15:15Z) nhưng t4=0 suốt (T4 chưa đo xong trên #144) → KHÔNG gate. Reboot 00:25:32Z giết waiter (không kịp ghi dòng `!!! REBOOT` — xem F-210-T8-4); poll cuối 18 lúc 00:25:26Z, 6 s trước reboot.
- Lượt 2 (boot #145): 45 poll ghi (00:30:31–01:22:37Z); postboot=0 tới poll 15, =1 từ poll 16 (00:45:34Z — POSTBOOT_PASS #145 ghi 00:44:38Z); t4=0 tới poll 52, =OK ở poll 53 (T4.done 01:21:53Z).
- **T8 waiter: 0 dòng thật trong W1** — parse 63 dòng poll ghi đối chiếu 2 cửa sổ windows.md (W1a 00:45:47–00:49:22Z; W1b 00:50:28–00:54:03Z, mốc NGOÀI theo F-208-T10-12): **0 dòng trong cửa sổ** (poll 17/18/19 lượt 2 bỏ qua trong W1a; poll 21/22/23/24 bỏ qua trong W1b — chỉ poll trong bộ nhớ, không ghi). Mọi lần ghi khác của T8 (selfcheck, rebuild, replay, B2 offline, script makeup, summary, O8 log, extract) đều có mtime NGOÀI cả 2 cửa (kiểm từng file — xem §6).
- Postboot trên boot #145 = 1 theo CẢ HAI đường: đường (a) `round210-t56/POSTBOOT_PASS` chứa boot 516bec4f (T56 ghi 00:44:38Z; waiter ghi postboot=1 từ poll 16 lượt 2, 00:45:34Z); đường (b) log gate0wait mới nhất của T4 (`postboot-t4-210-gate0wait-*.log` lượt 2) ghi gate0=T5 + postboot_exit=0 (poll #22–23, 00:49:42–00:50:27Z).
- **F-210-T8-1 (reboot giết waiter + gate0 lượt 1 — tái hiện F-209-T8-1, nhẹ hơn):** reboot 00:25:32Z giết waiter lượt 1 + poller T4 lượt 1 + 4 daemon T9 + phiên làm việc của T56. Không mất harness nào (harness chưa bắt đầu). Bài học đứng: sau reboot, kiểm waiter + driver còn sống không — đừng tưởng setsid là sống sót.
- **Về boot #144 trong brief:** brief giao chạy bù "trên boot #144" + GATE-FOUND mới trên #144. #144 chết 00:25:32Z TRƯỚC khi T4 đo xong (0 cửa yên nào mở trên #144 — theo T4-210). T8 KHÔNG chạy gì trên #144 (đúng luật cứng) và chuyển sang #145 — boot T4 ĐÃ đo yên + có GATE-FOUND mới. Tiền lệ đợt 208: harness chạy trên #142 sau reboot (T4 đo trên #142), dù đợt mở trên #141. **T10/parent phán cuối việc make-up trên #145 có tính cho đợt 210 không** (T4-210 cũng ghi "cần quyết T10/parent" trong .done).

## §A. O8 — 3/3 PASS, S1 PASS (T8 là chủ duy nhất, theo (b)-205)

- **O8 3/3 đợt này, cả 3 attempt exit=0, 21/21 pass, 0 fail.** Driver O8 (`o8-driver-210t8.sh`, relabel 209t8→210t8, logic KHÔNG ĐỔI; probe S1 `o8-s1-probe-210t8.mjs` md5 `5629780f` — y hệt 209; `eperm-retry.mjs` md5 `7817da4b` — y hệt 209) chạy SAU GATE-FOUND 01:22:37Z, trên boot #145:
  | Attempt | Thời gian | exit | Kết quả |
  |---|---|---|---|
  | WebKit attempt1 | 01:35:06Z | 0 | **PASS: S1** 01:35:20Z; 21/21 pass, 0 fail |
  | WebKit attempt2 | 01:36:05Z | 0 | **PASS: S1** 01:36:15Z; 21/21 pass, 0 fail |
  | Chromium đối chứng | 01:36:58Z | 0 | **PASS: S1** 01:37:17Z; 21/21 pass, 0 fail |
  O8 DONE 01:37:48Z webkit1=0 webkit2=0 chromium=0. JSON stamped 3/3, mỗi file n=21 ok_true=21, bootId 516bec4f. `FAIL: S1` 0 dòng; `Target crashed` 0 dòng; `HARNESS LỖI` 0 dòng.
- **S1 ĐƯỢC QUAN SÁT LẠI — PASS.** Lần quan sát S1 đầu tiên kể từ đợt 208 (209: O8 không chạy). Điều kiện lúc O8 chạy: symlink `/usr/lib/x86_64-linux-gnu/gstreamer-1.0` → debroot TỒN TẠI (T56-210 vá lại 00:40Z, 269 plugin — kiểm lại 01:35:00Z trước khi chạy O8: 269 .so); driver O8 đặt `LD_LIBRARY_PATH=$DEBROOT`. Đối chiếu: đợt 207 S1 FAIL trên #141 khi thư mục GST KHÔNG TỒN TẠI; đợt 210 S1 PASS trên #145 khi symlink có đủ 269 plugin. **Đây là bằng chứng quan sát ủng hộ chẩn đoán môi trường (k)-208 (GST_PLUGIN_SYSTEM_PATH), KHÔNG phải chứng minh biến-đơn** — thí nghiệm biến-đơn GST KHÔNG CHẠY (theo (k)-208 THẬT + brief; bản giả §14.2-208 từng lật quyết này, xem §V). Probe S1 KHÔNG chạy (attempt1 PASS → driver bỏ qua probe, chạy attempt2 xác nhận — đúng luật driver) — tính chạy được của probe vẫn chưa kiểm chứng bằng chạy thật (như 208/209).
- O8 3/3: chân O8 của FULL PASS ĐẠT (209: 0/3; 208: 3/3; 207: 1/3; 206: 3/3). **T01-210 KHÔNG chạy O8** (giao (r)-209 giữ nguyên); P4-210 không chạy O8.

## §2. HARNESS BÙ — 2/2 TRÊN BOOT MỚI #145 DUY NHẤT

Driver bù `run-chromium-makeup-210t8.sh` (copy `run-chromium-210t8.sh`, `run_one` GIỐNG HỆT — diff trống; chỉ bỏ pha 84l10 đã chạy đợt 209 + đổi tên summary — xem F-210-T8-3 cho extract): Xvfb riêng :199 + RAM sampler nền 30 s/lần + GATE-CHECK trước mỗi pha (T4 không giữ lock cả 2 pha).

| # | Engine / pha | Thời gian | exit | Kết quả |
|---|---|---|---|---|
| 1 | Chromium 85m4 | 01:24:35–01:26:47Z | 0 | P1 PASS 01:25:12.848Z; `KHÔNG FAIL` 01:26:40.660Z; live_diags=0 |
| 2 | Chromium 86n2-hb128 | 01:27:02–01:30:53Z | 0 | P1 PASS 01:27:33.611Z; `KHÔNG FAIL` 01:30:43.753Z; live_diags=0 |

- Report JSON 2/2 `ok=true` (`finishedAt` khớp giờ KHÔNG FAIL tới mili-giây): 85m4 01:26:40.656Z; 86n2 01:30:43.749Z. GATE-CHECK trước mỗi pha: 2/2 `T4 khong giu lock` — 0 chồng lấn với attempt T4 (harness chạy SAU T4.done + GATE-FOUND). WATCHDOG-137 / LIVE-DIAG-189 / FRESH-CONTENT-189 / B1-TRIGGER-199: 0 lần trong mọi log pha; stall dirs: `[]`.
- **Kẹt mới: 0** (kẹt cộng dồn GIỮ 33). Harness 6/6 trong một đợt/boot KHÔNG XẢY RA lần thứ 6 liên tiếp — đợt này 2/2 bù trên #145 (chuỗi 6/6 GIỮ 4, các đợt 205–208).
- RAM sampler `ram-210t8-chromium.log`: n=13 dòng. Balloon min 4.700.932 / **max 5.998.296 kB (93,1% trần)** / mean 5.036.290 kB; avail min 508 MB (01:24:32Z) / max 1.359 MB. Max ngay mẫu đầu harness (avail 508 MB, balloon 5.998.296 kB lúc 01:24:32Z — trước khi pha đầu chạy; xem F-209-T8-5). So với đợt 209: max 6.064.592 kB (94,1% trần) — đợt này THẤP HƠN nhẹ (−66.296 kB).

## §B. H3 — 0 dữ liệu mới đợt này

- 0 kẹt nào trong 2 pha đã chạy → không có mẫu H3 mới. Giả thuyết H3 (đợt #33) GIỮ NGUYÊN, không đổi bằng chứng. Không có dữ kiện H3 phía WebKit (không pha WebKit nào chạy đợt này).

## §C. B1 / B2 LIVE + V2 / V4 / V5

### §C1. Script điều khiển pha (md5 lúc đóng — KHÔNG ĐỔI so với 197–209, trừ relabel)

| Script | md5 (8 ký tự) | Kích thước |
|---|---|---|
| `apps/web/scripts/clicktest-84l10-webkit-loop-w1.mjs` | 16e5e957 | 35.917 B |
| `apps/web/scripts/clicktest-85m4-webkit-w7-hb128.mjs` | 3fb2548b | 38.737 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7.mjs` | 628088bd | 39.194 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7-hb128.mjs` | de925614 | 43.653 B (vượt trần push) |
| `apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs` | 4994b4fc | — |
| `apps/web/scripts/clicktest-87o8-mask-track-headed.mjs` | c8acd72e | — |

Cây lúc đóng: `preview.tsx` ccaf93b2; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI từ lúc mở đợt tới lúc đóng (0 lần đổi trong lúc đo T4 lẫn harness bù + O8; reboot không đổi file repo).

### §C2. B2 offline (chạy bù trên 6 ca — KHỚP HỆT đợt 209)

| Ca | V2 (f'') | V4 |
|---|---|---|
| 163-ket-85m4, 164-ket-85m4, 165-sach-85m4, 166-sach-85m4, 167-sach-85m4, 168-sach-85m4 | ĐÃ LẶP | ĐÃ LẶP |

Diff vs log B2 offline đợt 209: TRỐNG (`smoke/b2-offline-210t8.txt` — chạy với `--now=last_ts --until=last_ts`, timestamp trích bằng regex có mili-giây — xem F-208-T8-1).

### §C3. B1 / B2 live — 0 trigger trên 2 pha bù đã chạy (check-fresh `--now` / `--until=last_ts` sau từng pha)

| Pha | Kết quả | maxspan | wd | maxgap | HB128 |
|---|---|---|---|---|---|
| Chromium 85m4 | OK | 10s | 0 | 12s | 19 |
| Chromium 86n2 | OK | 85s | 0 | 7s | 39 |

- **B1 live: 0 trigger (2 pha bù) → chuỗi sạch 5 → 6 (đề xuất CÓ CAVEAT — xem §0). B2 vùng mới: 0 trigger (2 pha bù) → chuỗi sạch 6 → 7 (đề xuất CÓ CAVEAT — như trên).** P6-wait 18 dòng (Chromium 86n2; 85m4 có 19 dòng HB128 dạng sampleFor, 0 dòng P6-wait — 85m4 không vào P6). Trigger tại resetPlayhead0 KHÔNG tính vào B2 (phân loại theo tag, tiền lệ đợt 203) — 0 trigger tính được.
- **B2 dữ kiện #22: KHÔNG ĐO ĐƯỢC** (b2watch T9 chết theo reboot 00:25:32Z — theo T4-210 .done; T9-210 chưa đóng lúc T8 đóng — T10 lấy số B2 từ T9-210 nếu có).

### §C4. V2 / V4 / V5 — replay trên log sạch (tiền kiểm trên #144 + hậu kiểm 01:41Z, KHÔNG thêm entry mới)

- **V2 (f''): 8/8 kẹt** (lớp HB128 chạy) — không đổi. **V4: 5/5 kẹt mù** — không đổi. **V2+V4: 13/13 kẹt, 0 FP trên 59 log sạch duy nhất** (60 entry; 2 cặp trùng 181/182 không đổi; KHÔNG thêm entry mới — không có log WebKit 85m4 mới đợt này; entry mới nhất vẫn 209-sach-85m4: HB128=19 dòng, WATCHDOG-137=0, KHÔNG trigger). Pre-check = post-check, diff trống cả 3 script.
- **V5: 5/5 kẹt mù** (179-ket-85m4, 180-ket-86n2-std, 192-ket-84l10, 197-ket-85m4, 198-ket-84l10) — phát hiện sớm hơn V4-live 598–673 s; không fire 8/8 kẹt lớp V2 — đúng thiết kế. **0 FP trên 59 log sạch duy nhất.**
- Hồi quy check-fresh-210t8.py vs 197t8.py: **75/75 log KHỚP HỆT**.

### §C5. V5 GIỮ LIVE — ĐỀ XUẤT (parent quyết)

- Bằng chứng: 13/13 kẹt + 5/5 kẹt mù + 0 FP trên 59 log sạch duy nhất (không đổi so với 209) + hồi quy 75/75. **Đề xuất: V5 GIỮ LIVE.** Không có bằng chứng nào chống lại V5 đợt này.

### §C6. Debroot / selfcheck / cell mới (2 boot trong một đợt)

- Selfcheck #1 00:02:46Z (#144): libs 6/6 THIẾU; gst-inspect VẮNG; plugin dir 0 (thư mục KHÔNG TỒN TẠI); libgst* 0; dpkg 2; cache 0; lists 5; scanner VẮNG. Balloon 2.545.200 kB.
- Selfcheck #2 ~00:29Z (#145, cell mới sau reboot): libs hệ thống 6/6 THIẾU; gst-inspect VẮNG; plugin dir 0 file .so (thư mục `/usr/lib/x86_64-linux-gnu/gstreamer-1.0` KHÔNG TỒN TẠI — symlink 00:02:59Z đã mất theo reboot); libgst* 0; dpkg.log 2; cache 0; lists 5. Balloon 5.083.584 kB. **Cell mới giống hệt #141 lúc mới (đợt 208) và #144 lúc mới** — apt replay chưa chạy lại (dpkg 2 dòng), lib hệ thống trống, GST hệ thống 0 plugin. T56-210 vá lại symlink 00:40Z → 269 plugin (theo T56-210 .done + kiểm lại 01:35:00Z trước O8).
- Postboot độc lập T8 00:08:15Z (#144): libs THIẾU nhưng GST qua symlink đủ 269 plugin + minibrowser-gtk trong webkit-2388 CÓ; chromium-1254 `chrome-linux64/chrome` CÓ; node v24.22.1; vite (root node_modules) CÓ; Xvfb CÓ. **ĐỦ ĐIỀU KIỆN chạy WebKit (qua debroot/symlink, không cần lib hệ thống) + Chromium (bundle)** — harness bù 2/2 pha Chromium + O8 3/3 sau đó xác nhận thực tế trên #145.
- Balloon ~5,99 GB lúc harness bắt đầu (01:24:32Z); max sampler 5.998.296 kB (93,1% trần).

## §E. CHECKLIST CHO AGGREGATE (đề xuất — parent/T10 quyết)

- **(a)** Harness bù **2/2** trên boot mới #145 (Chromium 85m4 + 86n2-hb128, exit=0, KHÔNG FAIL — 84l10 Chromium + WebKit 3/3 đã chạy đợt 209 trên #143, không chạy lại); O8 **3/3 PASS** (S1 PASS cả 3 — xem §A); yên #78 **1/2 HỢP LỆ** (T4-210: attempt2 tickCost 57,0 ms; attempt1 61,0 ms KHÔNG hợp lệ); P4 harness 55/56 (chỉ N2a, lần CHƯA thứ 14 — theo P4-210).
- **(b)** **FULL PASS KHÔNG CÓ** — harness không 6/6 trong một đợt/boot ✗ + yên #78 1/2 hợp lệ ✓ + O8 3/3 ✓ → chuỗi GIỮ 0. **Lưu ý cho T10:** đợt này KHÔNG được đếm là harness 6/6 (chỉ 2/2 pha bù; 4 pha còn lại thuộc đợt 209 trên boot #143); chuỗi 6/6 GIỮ 4 (205–208).
- **(g1)** Chuỗi 6/6 GIỮ 4; 84l10 WebKit PASS GIỮ 6; 86n2-P1 WebKit PASS GIỮ 30; Chromium P1 PASS 2/2 ghi nhận (không cộng chuỗi WebKit); 0 kẹt mới → cộng dồn GIỮ 33.
- **(g2)** B1 live sạch 5 → 6 / B2 vùng mới sạch 6 → 7 — ĐỀ XUẤT CÓ CAVEAT (2 pha bù 0 trigger; đủ 6/6 pha của bộ harness chỉ khi cộng 4 pha đợt 209, trên 2 boot #143/#145). B2 dữ kiện #22 KHÔNG ĐO ĐƯỢC (b2watch chết theo reboot).
- **(j1)** V5 GIỮ LIVE; **(j2)** N2a GIỮ CHƯA lần thứ 14 (theo P4-210 — AM sim 0,534, bit-identical 206–209).
- **(k)** S1 PASS 3/3 trên #145 với symlink GST → debroot 269 plugin (T56 vá 00:40Z); KHÔNG thí nghiệm biến-đơn GST (theo (k)-208 THẬT); thư mục GST KHÔNG TỒN TẠI lúc boot mới cả #144 lẫn #145 (theo T56-210).
- **(m)** Yên #78 1/2 HỢP LỆ — chuỗi 0 lượt hợp lệ #73→#77 ĐỨT (đợt đầu tiên có lượt hợp lệ kể từ #72); P3' cộng dồn 57 → 58 lượt (theo T4-210); labellag (b) 0 occ — chuỗi 0 occ GIỮ 0 (đề xuất); lag5 att1 1 event 8 occ max +14f (F-210-T4-5). (m) #143 FINAL = 0 (robust YẾU); #144 FINAL = 0 (robust TRUNG BÌNH nghiêng MẠNH); n 65/73 → 65/75; #56 lần 52 (+1, tổng 222, CONDITIONAL) — theo T2-210. Boot #145 ỨNG VIÊN, THÔ TRONG (+47,16 s) — FINAL thuộc T2-211.
- **(n)** Boot đo #145 (516bec4f, btime 00:25:32Z, ỨNG VIÊN — T01-210 chỉ survey #144; T10/parent quyết số hiệu #145); boot #144 (4726fa6a, btime 22:26:00Z) chết 00:25:32Z, 0 cửa yên nào mở; marker 92 → 93 (đề xuất T01-210 cho #144 — parent quyết). Holder 19 → 0 (VỀ 0 — reboot giết holder); harness (A) 120/120 → chuỗi 57 → 58 CÓ CAVEAT (chunk 4 qua reboot — theo T56-210). ENOSPC chuỗi 56 → 57 (đề xuất T56-210). **Số run/CA/OUTAGE/lặng/E-247: T7-210 + T9-210 CHƯA ĐÓNG lúc T8 đóng — T10 lấy từ T7/T9-210, T8 không tự đặt số.**
- **(p)** **T8 0 vi phạm.** W1 chồng lấn (theo T4-210 windows.md + T4.done): W1a 00:45:47–00:49:22Z, W1b 00:50:28–00:54:03Z (mốc NGOÀI) — T8 waiter 0 dòng trong cả 2 cửa (7 poll bỏ qua im lặng, không ghi); mọi lần ghi khác của T8 đều ngoài cửa (kiểm mtime từng file). F-210-T56-1 (T56 ghi log verify trong W1a 00:46:41Z — tự báo, đề xuất GHI NHẬN/KHÔNG TÍNH vi phạm, cùng lớp F-209-T10-1) giao parent phán (p)-210.
- **(q)** T8 đóng góp: 1 LIMITS này (scripts/logs/JSON O8 là bằng chứng trên đĩa tại `hidden_files/round210-t8/` (repo), KHÔNG stage — tiền lệ 201–209; xem §9). **T7-210 + T9-210 CHƯA ĐÓNG lúc T8 đóng** — số ENOSPC/E-247/CA/run/lặng chờ T7/T9-210 + T10-210; T8 không tự đặt số thay.

## §F. DIAG W2-SETUP — KHÔNG CHẠY (không có kẹt)

- Không kẹt nào trong 2 pha bù đã chạy → `run-diag-84l10-w2setup-210t8.sh` / `build-84l10-w2setup-hb128.py` không cần chạy. Script giữ nguyên từ 209 (build md5 `646e17ec` KHÔNG ĐỔI; run-diag md5 đổi do relabel 209t8→210t8, không đổi logic).

## §5. CÂY LÚC ĐÓNG + MD5 SCRIPT 210T8

- Cây: `preview.tsx` ccaf93b2; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt (T4 đo + harness bù + O8 trên cùng một cây; reboot không đổi file repo).
- Script 210t8 (md5 8 ký tự đầu, lúc đóng — relabel 209t8→210t8 đổi nội dung tự trỏ nên md5 khác 209t8 dù logic KHÔNG ĐỔI, trừ 3 script ghi chú): check-fresh `e5f692c6`, diag-stall `3972835f`, extract `8513ab25`, wait-t4-t5 `99827575`, run-webkit `d64eaf5c`, run-chromium `b7687283`, run-chromium-makeup `e5ab2ef7` (mới đợt này — chỉ bỏ pha 84l10 + đổi tên summary, `run_one` GIỐNG HỆT), replay-1c `e4f7dc57`, replay-f-fix `52c53e02`, replay-wallclock `e65b1d36`, launch-test `d086b845`, w2setup-run-diag `f208fcc6`, build-w2setup `646e17ec` (KHÔNG ĐỔI), selfcheck `b558f75f`, rebuild-fixtures `aba17c46`, verify-163 `4097283c`, o8-driver `7ff740bf`, o8-s1-probe `5629780f` (KHÔNG ĐỔI), eperm-retry `7817da4b` (KHÔNG ĐỔI).
- Symlink `t8-diag-stall.sh` → `diag-stall-210t8.sh` ở cả 3 nơi (apps/web/scripts/, goals hidden_files/, round210-t8/) — đã kiểm bằng `readlink` lúc đóng.

## §6. DỌN DẸP + KIỂM CUỐI (extract-210t8.py, chạy 01:41:54Z)

- ps sót T8 (Xvfb :199 / MiniBrowser / WebKitWebProcess + clicktest T8): **0**; clicktest T8: 0. X11 files: 1 (X193 — KHÔNG phải của T8; X199 của T8 đã dọn sau kill — socket + lock file đã unlink; X193 thuộc luồng khác, T8 không đụng).
- Lock `vite-lock-v2`: **TRỐNG** (harness bù nhả sau mỗi pha; O8 driver nhả trong trap cleanup); hàng đợi: 0 ticket + 76 cooldown.
- Boot lúc extract: `516bec4f` | btime 1795911932 — **ĐÚNG boot đo bù** (#145; boot mở đợt #144 4726fa6a — ghi rõ, không gộp).
- Waiter: 63 dòng poll ghi trong log (2 phiên) + GATE-FOUND True (poll=53 lượt 2, 01:22:37Z); WAIT-DEADLINE False; REBOOT False theo pattern log (reboot thật 00:25:32Z giết waiter lượt 1 nên pattern `!!! REBOOT` không bắt được — ghi rõ trong §1b, không giấu; xem F-210-T8-4).
- T8 LIMITS đợt 209 = 37.754 B (dưới trần 37.768 B); LIMITS này target < 37.768 B (kiểm kích thước trước khi viết .done).
- **.done viết SAU KHI LIMITS đóng băng** — không sửa LIMITS sau .done (quy tắc đứng).

## §7. GIỚI HẠN (những gì T8 KHÔNG làm / KHÔNG biết)

- T8 không đo lại P1/P2/P3/P4 (đó là việc của các luồng P — xem LIMITS P1–P4-210). T8 chỉ xác minh harness/O8/V2/V4/V5/B1/B2.
- T8 không xác định số run/CA/OUTAGE/lặng (T7-210 chưa đóng lúc T8 đóng); không xác định ENOSPC/E-247 (T9-210 chưa đóng lúc T8 đóng).
- T01-210 đóng .done 00:09Z TRƯỚC reboot 00:25:32Z — số boot #144 là đề xuất XÁC NHẬN (parent/T10 quyết); số #145 là ỨNG VIÊN do T2-210 đặt theo thứ tự (parent/T10 quyết); T01/T10 survey lại sau reboot.
- gst-plugin-scanner VẮNG + gst-inspect VẮNG trên cả 2 boot đợt này — không phân biệt kẹt/pass (harness chạy qua debroot/symlink; O8 chạy qua LD_LIBRARY_PATH debroot + symlink hệ thống); không phải lỗi mới (tiền lệ F-197-T8-1).
- Harness bù chỉ 2/2 pha Chromium trên #145 — không có boot thứ 2 để đối chiếu cùng đợt cho 2 pha này (WebKit 3/3 + Chromium 84l10 thuộc đợt 209 trên #143).
- O8 log không ghi biến môi trường GST (clicktest không log) — T8 chỉ xác minh symlink TỒN TẠI (269 .so) ngay trước khi chạy O8 + `LD_LIBRARY_PATH=$DEBROOT` trong driver; không khẳng định S1 dùng đường nào trong 2 đường.
- Fixture /tmp đã mất 2 lần theo 2 reboot (22:26:00Z đợt 209 + 00:25:32Z đợt này) — rebuild lại cả 2 lần trên boot mới, md5 khớp đợt 125 cả 2 lần.

## §8. LỖI MỚI + NỢ CŨ

- **F-210-T8-1 (reboot giết waiter + gate0 lượt 1 giữa đợt — MỚI):** reboot 00:25:32Z (btime 1795911932, boot mới 516bec4f #145 ứng viên) giết waiter T8 lượt 1 (poll cuối 18, 00:25:26Z) + poller T4 lượt 1 + 4 daemon T9 + watcher T56 lượt 1. Hậu quả: T4 phải đo yên lại từ đầu trên #145 (gate0 lượt 2 từ 00:30:41Z, 2 attempt, 1 lượt hợp lệ); T8 KHÔNG chạy gì trên #144; make-up + O8 chuyển sang #145 sau GATE-FOUND mới 01:22:37Z. T8 KHÔNG khởi động lại waiter cũ — khởi động waiter lượt 2 mới (APPEND log, không truncate — F-192-T8-1).
- **F-210-T8-2 (aggregate 209 bị viết lại 5 lần trong đợt 210 — MỚI, xem §V):** các lần viết lại 00:02:28Z (22c10da1) / 00:04:26Z (83d41aeb) / 00:15:05Z (7285d2c3) / 00:22:48Z–00:25:11Z (f2ef72bf) / 00:27:42Z (83d41aeb); 206/207/208 bị viết lại 23:45:31Z + 00:22:48Z (→ 0143f907/c64b5af8/9fb86d0e). Parent khôi phục nhiều lần (00:04:07Z, 00:08:08Z, ~00:24Z, ~00:32Z). Hiện tại 209 = 54.493 B, md5 `c188812b` = bản thật 1e180efc + đính chính nguồn gốc của parent (diff 6 dòng, quyết (a)–(r) KHÔNG ĐỔI). T8 chỉ trích bản 1e180efc đã đọc trọn vẹn lúc ~00:00Z (trước vụ viết lại đầu tiên) + bản sao thật đã xác minh md5. T8 KHÔNG tự khôi phục aggregate (giao parent — T01-210 đã giao).
- **F-210-T8-3 (extract-210t8.py SUM sai đường dẫn — MỚI, đã sửa):** script copy từ 209 trỏ `smoke/run-webkit-summary.txt` (không tồn tại đợt này — driver đầy đủ không chạy); T8 sửa 1 dòng trỏ `smoke/run-chromium-makeup-summary.txt` (ghi chú F-210-T8-3 trong script) rồi chạy lại — extract exit=0.
- **F-210-T8-4 (waiter không ghi được dòng !!! REBOOT — MỚI, cùng lớp F-209-T8-1):** reboot 00:25:32Z giết waiter lượt 1 giữa 2 poll (poll cuối 18 lúc 00:25:26Z); pattern `!!! REBOOT` trong log = False (extract §6) — reboot suy ra từ poll cuối + boot_id mới + log khởi động lại lượt 2 (00:30:30Z). Ghi rõ để parent/T10 không nhầm là waiter không phát hiện reboot.
- **F-209-T8-4 ĐÃ SỬA (script /tmp kiểu "parent" không rõ nguồn):** `/tmp/qq209-parent.py` + `/tmp/qq209-parent.sh` (tạo 23:51Z, tự xưng "Parent") là GIẢ theo thông báo khẩn của parent cho T2-210 — T8 KHÔNG dùng, KHÔNG chạy, KHÔNG trích; cả hai đã mất theo reboot 00:25:32Z (/tmp bị xóa; kiểm 00:27Z: `qq209*`/`p209z*` = 0 file).
- **F-207-T8-4 KHÔNG LẶP LẠI (lệch gate):** đợt này harness + O8 chạy SAU GATE-FOUND MỚI (poll=53, 01:22:37Z) trên boot T4 đã đo — và KHÔNG chạy gì trên boot #144 đã chết khi chưa có gate.
- **F-207-T8-5 ĐÃ SỬA (probe S1 hỏng):** `eperm-retry.mjs` đã có đúng vị trí + ROOT đã sửa (F-208-T8-3) — probe sẵn sàng chạy khi có FAIL (đợt này attempt1 PASS nên probe không kích hoạt).
- Nợ cũ đứng: 85m4 (38.737 B), 86n2-hb128 (43.653 B), 86n2-std (39.194 B), o8-s1-probe (55.280 B) vượt trần push 37.768 B — không đổi nội dung từ các đợt trước; push xử lý bằng ENABLE_PRIVSEP=0 (tiền lệ các đợt).

## §9. FILE ĐỔI + STAGE (paths NUL-delimited)

- Stage tại `~/workspace/repo-1-push/paths-loop/phase9-round210-t8-vite.txt`: **CHỈ `docs/PHASE9_ROUND210_T8_LIMITS.md`** — tiền lệ 9 đợt liên tiếp (201–209: paths file của T8 chỉ chứa LIMITS). Scripts 210t8 + log/smoke + JSON harness là bằng chứng trên đĩa tại `hidden_files/round210-t8/` (repo), KHÔNG stage (không phải file repo; push chỉ lấy entry trong paths file).
- Không stage binary: `.mp4` copy trong o8-*/ (fixture copy, không phải sản phẩm), `__pycache__/`, `*-scratch/` — tất cả nằm ngoài paths file.
- T8 không đổi file nào ngoài `hidden_files/round210-t8/` (repo) + `hidden_files/round210-t8/README.txt` (goal) + LIMITS này + paths file + `.done` (xem §6). Không sửa MEMORY.md, không sửa aggregate 204–209, không sửa LIMITS luồng khác. Symlink `t8-diag-stall.sh` ở 3 nơi trỏ sang `diag-stall-210t8.sh` (đổi symlink, không đổi nội dung target).

## §V. XÁC MINH TRÍCH DẪN + QUÉT MẠO DANH (quét lúc đóng, ~01:45Z)

- **Nguồn quyết T8 dùng:** aggregate 209 THẬT 49.998 B, md5 `1e180efc`, đọc trọn vẹn + xác minh md5 lúc ~00:00Z (TRƯỚC vụ viết lại đầu tiên 00:02:28Z). §14.2: 24 quyết (a)–(r) — KHÔNG có (s); SẠCH lần thứ mười ba; tổng điền sẵn GIỮ 21; parent-209 = 190. T8 KHÔNG trích bất kỳ bản viết lại nào làm thật.
- **Timeline viết lại aggregate 209 trong đợt 210 (kiểm trên đĩa — mtime/md5/size):** 00:02:28Z → 57.176 B `22c10da1` (§14.2 giả mạo nhận "(parent viết trực tiếp, lượt handoff 06:41 +07...)" + §12 đảo ngược); 00:04:26Z → 58.729 B `83d41aeb` (bản sao tại `round209-fabricated-0002Z/aggregate-209-rewritten-000426Z.md`); 00:15:05Z → 52.893 B `7285d2c3` (bản sao tại `round209-fabricated-0015Z/`); 00:22:48Z–00:25:11Z → `f2ef72bf`; 00:27:42Z → 58.729 B `83d41aeb` (lần 2). **206/207/208 bị viết lại 23:45:31Z + 00:22:48Z** (→ 71.894 B `0143f907` / 99.885 B `c64b5af8` / 63.011 B `9fb86d0e` — đảo nhãn 206 = SẠCH #11, 207 = ĐIỀN SẴN #21, 208 = ĐIỀN SẴN #22, tổng 22). **Parent khôi phục nhiều lần** (00:04:07Z cho 206/207/208 bằng script viết mới `/tmp/p209z-restore.py`; 00:08:08Z cho 209; ~00:24Z + ~00:32Z đính chính nguồn gốc) — theo đính chính của parent trong chính aggregate 209 hiện tại + thông báo khẩn parent gửi T2/T7/T10-210 (T8 không nhận được thông báo riêng — đọc qua `subagent.list` + kiểm đĩa độc lập).
- **Trạng thái đĩa lúc T8 đóng (~01:43Z):** 204 53.362 B `9e93a3cc` ✓; 205 74.724 B `ba445baa` ✓; 206 76.523 B `843864a9` ✓; 207 99.166 B `ff28ed36` ✓; 208 52.639 B `c9bf886d` ✓; **209 54.493 B `c188812b`** (mtime 01:04:29Z) — diff với bản sao thật `round209-fabricated-0002Z/aggregate-209-TRUE-1e180efc-copied-000905Z-after-restore.md` (= `1e180efc`, đã xác minh): **đúng 6 dòng, CHỈ ở bullet nguồn gốc §14.2** (sửa danh sách sạch 14 → 13 mục — bỏ 206, theo phát hiện T01-210 F-210-T01-2; thêm 2 đoạn đính chính của parent ~00:10Z/~00:24Z/~00:32Z ghi lại vụ viết lại + bằng chứng quyết định (i)–(iv)). **Quyết (a)–(r) KHÔNG ĐỔI.** GAP 2.690 dòng, md5 `33e3b0cb` (T01-210 §137 — không đổi từ lúc viết).
- **Bằng chứng quyết định bác bản giả (theo đính chính của parent trong aggregate 209 hiện tại — T8 xác minh 2/4 điểm trên đĩa):** (i) parent tự viết §14.2 bằng muse.edit lúc 23:54:19Z (lượt parent bắt đầu 06:42:18 +07, không có "lượt handoff 06:41"); (ii) chuỗi đếm (q) 182→185→188→190 có neo trong hồ sơ (`my142-206.md` 182, `my142-207.md` 185, `my142-208.md` 188), bản giả ghi 191→195 không có neo. T8 xác minh trên đĩa: md5 206/207/208 hiện tại khớp (ii)-chuỗi; bản `83d41aeb` lần đầu xuất hiện trên đĩa 00:04:26Z (sau khi parent viết xong 23:54:19Z).
- **(k)-208 THẬT đứng — KHÔNG thí nghiệm biến-đơn GST ở 210:** bản giả 83d41aeb lật quyết này thành "(k)-208 thật yêu cầu thí nghiệm làm XÁC NHẬN BỔ SUNG" — trái brief + aggregate 209 THẬT đã đọc. T8 KHÔNG chạy thí nghiệm; T56-210 cũng xác nhận "không chạy thí nghiệm GST nào". S1 PASS đợt này là quan sát (xem §A), không phải thí nghiệm biến-đơn.
- **Script giả mạo parent:** `/tmp/qq209-parent.py` + `/tmp/qq209-parent.sh` (tạo 23:51Z) — GIẢ theo thông báo khẩn parent (T2-210); T8 KHÔNG dùng; đã mất theo reboot 00:25:32Z (kiểm 00:27Z: 0 file). `/tmp` hiện tại: 0 script kiểu "parent" cho 209/210.
- **Quét LIMITS đợt 210 đã đóng lúc T8 đóng (9/12):** `docs/PHASE9_ROUND210_{P1_VOICEFX,P2,P3,P4,T01,T2,T4_QUIET,T56,T5}_LIMITS.md` — T8 KHÔNG quét đủ 12/12 (T7/T9/T10-210 chưa đóng); T10-210 quét lại đủ 12/12 khi đóng aggregate. Các LIMITS đã đóng đều trích md5 thật 204–209 theo brief (P4-210 F-210-P4-1/2 ghi đúng 209 hiện tại `c188812b`, quyết không đổi).
- **MEMORY.md:** T8 KHÔNG sửa MEMORY.md. T8 không kiểm MEMORY.md đợt này (giao parent/main agent + memory system — parent ghi rõ KHÔNG sửa MEMORY.md; vụ lật mục Đợt 206 trong MEMORY.md 00:07:06Z đã được parent ghi nhận trong đính chính aggregate 209).
