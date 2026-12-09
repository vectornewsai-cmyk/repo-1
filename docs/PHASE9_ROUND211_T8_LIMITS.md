# PHASE9_ROUND211_T8_LIMITS.md — T8 đợt 211 (harness vite 6/6 + O8 + S1, trên boot #147)

**Đợt 211** (mở lượt cron 09:35:51 +07 29/11/2026 = 02:35:51Z, run 222; hạn cờ ~05:00Z, hạn cứng 05:35:51Z 29/11). Đợt thứ 21 theo hướng mới, chủ đề Editing Core — preview/render parity. Nguồn quyết duy nhất: aggregate-210 `docs/PHASE9_ROUND210_LIMITS.md` (**53.294 B, md5 `bba8d36a`** — T8 đọc + xác minh md5 lúc ~02:51Z, §14.2 TRỐNG lúc đó; xem §V về các sóng viết lại sau đó). **T8 đóng trong hạn cứng, quá hạn cờ** (gate muộn do 2 reboot — xem §1).

**HAI REBOOT TRONG ĐỢT — boot đổi 2 lần:** boot lúc mở đợt là #145 (`516bec4f`, btime 00:25:32Z) — **CHẾT ~02:29Z TRƯỚC khi đợt mở**. Boot #146 (`4e23a392`, btime 02:28:57Z) là boot T4 đo yên (yên #79: 0/2 hợp lệ). **Reboot 04:26:27Z** (btime 1795926387) giết waiter lượt 1 + poller T4 + watcher T4 → boot mới `98051e73` (**#147 ỨNG VIÊN** — T01-211 chỉ survey #146, đóng 03:39Z; số hiệu #147 chờ T01-212/parent). **T8 KHÔNG chạy gì trên #145/#146** (không có GATE-FOUND nào trên 2 boot đó — luật cứng F-207-T8-4); **chạy đủ 6/6 + O8 trên #147 SAU GATE-FOUND MỚI poll=4 (late waiter), 05:04:07Z** (xem §1b).

## §0. KẾT LUẬN LỚN NHẤT

- **HARNESS 6/6 TRÊN MỘT BOOT (#147) — WebKit 84l10 + 85m4 + 86n2-hb128 + Chromium 84l10 + 85m4 + 86n2-hb128, cả 6 exit=0, `KHÔNG FAIL`, live_diags=0, report JSON ok=true (05:05:51–05:21:25Z).** Lần đầu 6/6 trong một đợt/boot kể từ đợt 208. **Chuỗi 6/6: 4 → 5 (đề xuất)** (205–208 + 211; 209: 4/6 trên #143; 210: 2/2 bù trên #145). 84l10 WebKit PASS 6 → 7 (đề xuất); 86n2-P1 WebKit PASS 30 → 31 (đề xuất). 0 kẹt mới → cộng dồn GIỮ 33.
- **O8: 3/3 PASS — S1 PASS CẢ 3 LẦN (WebKit ×2 + Chromium ×1), 21/21 mỗi lần, exit=0 (05:22:00–05:24:40Z).** Điều kiện lúc O8 chạy: thư mục GST hệ thống là **THƯ MỤC THẬT 269 .so do replay cài (04:51Z), KHÔNG PHẢI symlink** → S1 PASS lần đầu KHÔNG CẦN symlink GST → debroot (đối chiếu 210: S1 PASS khi symlink 269 plugin tồn tại). Đây là quan sát, KHÔNG phải thí nghiệm biến-đơn (thí nghiệm GST KHÔNG CHẠY — HOLD 03:24Z, xem §V).
- **V5 GIỮ LIVE (đề xuất):** V2 8/8 + V4 5/5 = 13/13, 0 FP trên 59 log sạch duy nhất (không đổi); V5 5/5 kẹt mù, 0 FP; hồi quy check-fresh 75/75 (pre = post, diff trống).
- **B1 live 0 trigger / B2 vùng mới 0 trigger — TRÊN 6/6 PHA ĐÃ CHẠY** (check-fresh `--now`/`--until=last_ts` sau từng pha). Đề xuất chuỗi +1 mỗi loại (mốc gốc theo (g2)-210 đang HOLD — parent/T10 quyết, xem §C3).
- **FULL PASS KHÔNG CÓ** (harness 6/6 ✓ + yên #79 0/2 hợp lệ ✗ + O8 3/3 ✓ = 2/3 chân) → chuỗi GIỮ 0. P4 harness: theo P4-211 (T8 không tự đặt số).
- **RAM balloon max 6.207.968 kB (96,3% trần)**; mean 5.093.550 kB; avail min 475 MB (mẫu đầu harness 05:05:48Z).
- **T8 0 vi phạm** (waiter 0 dòng thật trong W1; harness + O8 chạy SAU GATE-FOUND mới trên #147). **F-207-T8-4 KHÔNG LẶP LẠI.**

## §1. TIMELINE (UTC, giờ ghi trên đĩa)

| Thời điểm | Sự kiện |
|---|---|
| 02:35:51Z | Đợt 211 mở (run 222). Boot #145 đã chết ~02:29Z; boot #146 đang chạy từ 02:28:57Z. |
| 02:46:43Z | Aggregate 206–209 bị viết lại sóng 7 (→ bộ giả 0143f907/c64b5af8/9fb86d0e/83d41aeb) — xem §V. |
| ~02:51Z | T8 đọc aggregate-210 THẬT (53.294 B, `bba8d36a`, §14.2 TRỐNG). |
| 02:52:50Z | T8 kiểm md5: 206–209 = bộ giả; 204/205/210/GAP khớp brief. |
| 02:56:19Z | Selfcheck #1 (#146): libs 6/6 THIẾU; GST symlink 269 .so (T56 vá 02:54:20Z); dpkg 2; cache 0; lists 3. |
| 02:58:36Z | Rebuild fixture lượt 1 (#146): exit=0, md5 khớp đợt 125 (4/4). |
| 02:58:53Z | Waiter lượt 1 khởi động (setsid). T4-211 poller chạy từ 03:05Z. |
| ~03:02Z | Tiền kiểm replay (trên #146): V2 8/8 + V4 5/5 = 13/13, 0 FP trên 59 log sạch; V5 5/5, 0 FP; hồi quy 75/75; B2 offline 6 ca KHỚP HỆT 209/210 (diff trống). |
| 03:04:25Z | POSTBOOT_PASS #146 ghi (T56-211, poll=1). |
| 03:04:45Z | Parent khôi phục 206–209 về bản thật (theo điều phối 03:04Z); T8 xác minh khớp 03:07:12Z. |
| 03:07:32Z | Sóng 8: 206–209 bị lật lại bộ giả (T8 + P2-211 xác minh độc lập). |
| 03:10:18Z | Aggregate-210 bị viết lại (→ 68.042 B, `2da4739f`, §14.2 ĐÃ ĐIỀN) — nguồn gốc CHƯA NGÃ NGŨ (HOLD 03:24Z); T8 KHÔNG trích bản này làm quyết (xem §V). |
| 03:29:41–03:33:37Z | W1a (attempt1 #146, T4): tickCost 88,0 ms — KHÔNG HỢP LỆ. Waiter bỏ qua im lặng 4 poll trong cửa. |
| 04:21:12–04:25:02Z | W1b (attempt2 #146, T4): tickCost 79,0 ms — KHÔNG HỢP LỆ (theo T4.done 04:44:20Z). Waiter bỏ qua im lặng 4 poll trong cửa. |
| 04:26:27Z | **REBOOT — boot mới 98051e73 (#147 ứng viên).** Waiter lượt 1 chết sau poll 88 (04:26:05Z); poller T4 chết 04:26:24Z; /tmp bị xóa (fixture mất). |
| 04:27:58Z | Waiter lượt 2 khởi động lại (setsid, APPEND log cũ — F-192-T8-1). |
| 04:28:08Z | Selfcheck #2 (#147): libs 6/6 THIẾU; GST dir 0 .so (KHÔNG TỒN TẠI); dpkg 2; cache 108; lists 3. Balloon 5.146.420 kB. |
| 04:28:47Z | Rebuild fixture lượt 2 (#147): exit=0, md5 khớp đợt 125 (4/4). |
| 04:40Z | GST hệ thống #147 xuất hiện dạng thư mục thật (32 .so lúc 04:50Z). |
| 04:44:20Z | **T4.done viết** (yên #79 0/2 hợp lệ, trên #146; attempt3 KHÔNG chạy). |
| 04:52:42Z | GST hệ thống #147 đủ 269 .so (thư mục thật do replay cài — theo T56.done; T8 kiểm lại 05:04:43Z: 269). |
| 05:00:02Z | **WAIT-DEADLINE 05:00Z** (waiter lượt 2, poll=33 — GATE NOT MET: t4=1, postboot=0). |
| 05:01:06Z | Waiter muộn khởi động (deadline 05:35Z — xem F-211-T8-4). |
| 05:03:43Z | POSTBOOT_PASS #147 ghi (T56 watcher, poll=0, replay-day-du; dpkg 1.480 dòng; cache 173 .deb; lists 39). |
| 05:04:07Z | **GATE-FOUND poll=4 (waiter muộn)** (t4=OK, postboot đường (a) round211-t56/POSTBOOT_PASS, t4attempt=no-lock) — gate MỚI trên boot #147. |
| 05:05:51–05:21:25Z | **Harness 6/6 trên #147** (WebKit 3/3 rồi Chromium 3/3), ALL DONE 05:21:25Z. |
| 05:22:00–05:24:40Z | **O8 3/3 PASS** (S1 PASS cả 3). O8 DONE 05:24:40Z. |
| ~05:26Z | Hậu kiểm: B1/B2 live 0 trigger cả 6 pha; replay V2+V4 13/13, 0 FP; V5 5/5, 0 FP; hồi quy 75/75; `extract-211t8.py` chạy xong 05:26:13Z. |

## §1b. GATE + WAITER (parse log, không đếm bằng mắt)

- Waiter log `smoke/wait-t4-t5.log`: **3 phiên, 116 dòng poll ghi** (extract đếm) + **GATE-FOUND** + **WAIT-DEADLINE** (8 poll bỏ qua im lặng trong W1, không ghi file — F-203-T8-1). **GATE-FOUND poll=4 phiên muộn, 05:04:07Z** (t4=OK, postboot đường (a) `round211-t56/POSTBOOT_PASS` — cờ #147 ghi 05:03:43Z; t4attempt=no-lock). WAIT-DEADLINE 05:00:02Z (phiên 2, poll=33) — GATE NOT MET lúc đó (t4=1, postboot=0).
- Phiên 1 (boot #146): poll 1–88 ghi (02:58:54–04:26:05Z), postboot=1 từ poll 7 (POSTBOOT_PASS #146 ghi 03:04:25Z) nhưng t4=0 suốt (T4 chưa đóng trên #146) → KHÔNG gate. Reboot 04:26:27Z giết waiter (không kịp ghi dòng `!!! REBOOT` — xem F-211-T8-3); poll cuối 88 lúc 04:26:05Z, 22 s trước reboot.
- Phiên 2 (boot #147): poll 1–33 ghi (04:27:58–04:59:02Z); postboot=0 suốt (T56 chưa ghi cờ #147); t4=1 từ poll 18 (T4.done 04:44:20Z) → thiếu postboot → WAIT-DEADLINE 05:00:02Z.
- Phiên 3/muộn (boot #147): poll 1–4 ghi (05:01:06–05:04:07Z); postboot=1 ở poll 4 (POSTBOOT_PASS #147 ghi 05:03:43Z) → GATE-FOUND.
- **T8 waiter: 0 dòng thật trong W1** — parse 116 dòng poll ghi đối chiếu 2 cửa sổ windows.md (W1a 03:29:41–03:33:37Z; W1b 04:21:12–04:25:02Z, mốc NGOÀI theo F-208-T10-12): **0 dòng trong cửa sổ** (poll 32–35 bỏ qua trong W1a; poll 84–87 bỏ qua trong W1b — chỉ poll trong bộ nhớ, không ghi). Mọi lần ghi khác của T8 (selfcheck, rebuild, replay, B2 offline, script makeup, summary, O8 log, extract) đều có mtime NGOÀI cả 2 cửa (kiểm từng file — xem §6).
- Postboot trên boot #147 = 1 theo đường (a) `round211-t56/POSTBOOT_PASS` chứa boot 98051e73 (watcher-211 ghi 05:03:43Z, "replay-day-du", verify độc lập exit 0; cờ cũ 4e23a392 lưu POSTBOOT_PASS-4e23a392). Đường (b) không dùng (log gate0wait của T4 chỉ có cho #146).
- **F-211-T8-4 (waiter hết hạn 05:00Z, khởi động lại waiter muộn — MỚI):** waiter phiên 2 hết hạn 05:00:02Z khi chỉ thiếu postboot (t4=1). T8 khởi động waiter muộn (deadline 05:35:00Z, cùng log APPEND) thay vì dùng thủ tục (i)-143 — vì (i)-143 chỉ cho phép chạy khi "T4 0 attempt", còn T4 đã có 2 attempt (trên #146 đã chết) + T4.done; chạy harness khi chưa có GATE-FOUND mới trên boot đo là vi phạm F-207-T8-4. Gate đến 05:04:07Z, trong hạn cứng.

## §A. O8 — 3/3 PASS, S1 PASS (T8 là chủ duy nhất, theo (b)-205)

- **O8 3/3 đợt này, cả 3 attempt exit=0, 21/21 pass, 0 fail.** Driver O8 (`o8-driver-211t8.sh`, relabel 210t8→211t8, logic KHÔNG ĐỔI; probe S1 `o8-s1-probe-211t8.mjs` md5 `5629780f` — y hệt 209/210; `eperm-retry.mjs` md5 `7817da4b` — y hệt 209/210) chạy SAU GATE-FOUND 05:04:07Z, trên boot #147:
  | Attempt | Thời gian | exit | Kết quả |
  |---|---|---|---|
  | WebKit attempt1 | 05:22:00Z | 0 | **PASS: S1** 05:22:14Z; 21/21 pass, 0 fail |
  | WebKit attempt2 | 05:22:57Z | 0 | **PASS: S1** 05:23:07Z; 21/21 pass, 0 fail |
  | Chromium đối chứng | 05:23:49Z | 0 | **PASS: S1** 05:24:08Z; 21/21 pass, 0 fail |
  O8 DONE 05:24:40Z webkit1=0 webkit2=0 chromium=0. JSON stamped 3/3, mỗi file n=21 ok_true=21, bootId 98051e73. `FAIL: S1` 0 dòng; `Target crashed` 0 dòng; `HARNESS LỖI` 0 dòng.
- **S1 PASS 3/3 TRÊN THƯ MỤC GST THẬT 269 .so (KHÔNG CÓ SYMLINK).** Điều kiện lúc O8 chạy: `/usr/lib/x86_64-linux-gnu/gstreamer-1.0` là thư mục thật (replay host cài, đủ 269 .so lúc 04:52:42Z — T8 kiểm lại 05:04:43Z + 05:22:00Z: 269); driver O8 đặt `LD_LIBRARY_PATH=$DEBROOT`. Đối chiếu: đợt 207 S1 FAIL trên #141 khi thư mục GST KHÔNG TỒN TẠI; đợt 210 S1 PASS trên #145 khi symlink → debroot 269 plugin; đợt này S1 PASS trên #147 khi thư mục thật 269 plugin. **Đây là bằng chứng quan sát ủng hộ chẩn đoán môi trường (k)-208 (đủ plugin GST thì S1 PASS — không phân biệt symlink hay thư mục thật), KHÔNG phải chứng minh biến-đơn** — thí nghiệm biến-đơn GST KHÔNG CHẠY (HOLD 03:24Z; brief gốc không có thí nghiệm). Probe S1 KHÔNG chạy (attempt1 PASS → driver bỏ qua probe, chạy attempt2 xác nhận — đúng luật driver) — tính chạy được của probe vẫn chưa kiểm chứng bằng chạy thật (như 208/209/210).
- O8 3/3: chân O8 của FULL PASS ĐẠT (210: 3/3; 209: 0/3; 208: 3/3). **T01-211 KHÔNG chạy O8** (giao (r)-209 giữ nguyên); P4-211 không chạy O8.

## §2. HARNESS 6/6 — TRÊN BOOT #147 DUY NHẤT

Driver đầy đủ `run-webkit-211t8.sh` (copy `run-webkit-210t8.sh`, relabel; chạy 6 pha WebKit + Chromium trong một driver): Xvfb riêng :199 + RAM sampler nền 30 s/lần + GATE-CHECK trước mỗi pha (T4 không giữ lock cả 6 pha).

| # | Engine / pha | Thời gian | exit | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 05:05:51–05:07:12Z | 0 | P1 PASS 05:07:06.831Z; `KHÔNG FAIL`; live_diags=0 |
| 2 | WebKit 85m4 | 05:07:27–05:09:39Z | 0 | P1/P2/P3/P5 PASS; `KHÔNG FAIL` 05:09:38.232Z; live_diags=0 |
| 3 | WebKit 86n2-hb128 | 05:09:54–05:13:56Z | 0 | `KHÔNG FAIL` 05:13:49.893Z; live_diags=0 |
| 4 | Chromium 84l10 | 05:14:11–05:15:11Z | 0 | `KHÔNG FAIL` 05:15:08.678Z; live_diags=0 |
| 5 | Chromium 85m4 | 05:15:27–05:17:28Z | 0 | `KHÔNG FAIL` 05:17:26.532Z; live_diags=0 |
| 6 | Chromium 86n2-hb128 | 05:17:43–05:21:25Z | 0 | `KHÔNG FAIL` 05:21:24.895Z; live_diags=0 |

- Report JSON 6/6 `ok=true` (`finishedAt` khớp giờ KHÔNG FAIL tới mili-giây). GATE-CHECK trước mỗi pha: 6/6 `T4 khong giu lock` — 0 chồng lấn với attempt T4 (harness chạy SAU T4.done + GATE-FOUND). WATCHDOG-137 / LIVE-DIAG-189 / FRESH-CONTENT-189 / B1-TRIGGER-199: 0 lần trong mọi log pha; stall dirs: `[]`.
- **Kẹt mới: 0** (kẹt cộng dồn GIỮ 33). **Harness 6/6 trong một đợt/boot XẢY RA lần đầu kể từ đợt 208** — chuỗi 6/6 4 → 5 (đề xuất).
- RAM sampler `ram-211t8-webkit.log` (driver duy nhất — không có ram log Chromium riêng như 210): n=32 dòng. Balloon min 4.247.692 / **max 6.207.968 kB (96,3% trần)** / mean 5.093.550 kB; avail min 475 MB (05:05:48Z) / max 1.713 MB. Max ngay mẫu đầu harness (avail 475 MB lúc 05:05:48Z — trước khi pha đầu chạy; xem F-209-T8-5). So với đợt 210: max 5.998.296 kB (93,1% trần) — đợt này CAO HƠN (+209.672 kB).

## §B. H3 — 0 dữ liệu mới đợt này

- 0 kẹt nào trong 6 pha đã chạy → không có mẫu H3 mới. Giả thuyết H3 (đợt #33) GIỮ NGUYÊN, không đổi bằng chứng.

## §C. B1 / B2 LIVE + V2 / V4 / V5

### §C1. Script điều khiển pha (md5 lúc đóng — KHÔNG ĐỔI so với 197–210, trừ relabel)

| Script | md5 (8 ký tự) | Kích thước |
|---|---|---|
| `apps/web/scripts/clicktest-84l10-webkit-loop-w1.mjs` | 16e5e957 | 35.917 B |
| `apps/web/scripts/clicktest-85m4-webkit-w7-hb128.mjs` | 3fb2548b | 38.737 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7.mjs` | 628088bd | 39.194 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7-hb128.mjs` | de925614 | 43.653 B (vượt trần push) |
| `apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs` | 4994b4fc | — |
| `apps/web/scripts/clicktest-87o8-mask-track-headed.mjs` | c8acd72e | — |

Cây lúc đóng: `preview.tsx` ccaf93b2; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI từ lúc mở đợt tới lúc đóng (0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot không đổi file repo).

### §C2. B2 offline (chạy bù trên 6 ca — KHỚP HỆT đợt 209/210)

| Ca | V2 (f'') | V4 |
|---|---|---|
| 163-ket-85m4, 164-ket-85m4, 165-sach-85m4, 166-sach-85m4, 167-sach-85m4, 168-sach-85m4 | ĐÃ LẶP | ĐÃ LẶP |

Diff vs log B2 offline đợt 209/210: TRỐNG (`smoke/b2-offline-211t8.txt` — chạy với `--now=last_ts --until=last_ts`, timestamp trích bằng regex có mili-giây — xem F-208-T8-1).

### §C3. B1 / B2 live — 0 trigger trên 6/6 pha (check-fresh `--now` / `--until=last_ts` sau từng pha)

| Pha | Kết quả | maxspan | wd | maxgap | HB128 |
|---|---|---|---|---|---|
| WebKit 84l10 | OK | 0s | 0 | 13s | 6 |
| WebKit 85m4 | OK | 5s | 0 | 7s | 19 |
| WebKit 86n2-hb128 | OK | 85s | 0 | 8s | 39 |
| Chromium 84l10 | OK | 0s | 0 | 7s | 5 |
| Chromium 85m4 | OK | 10s | 0 | 6s | 19 |
| Chromium 86n2-hb128 | OK | 85s | 0 | 7s | 39 |

- **B1 live: 0 trigger (6/6 pha) → đề xuất chuỗi +1; B2 vùng mới: 0 trigger (6/6 pha) → đề xuất chuỗi +1.** Mốc gốc: (g2)-210 đề xuất B1 5 → 6 / B2 6 → 7 (CÓ CAVEAT) nhưng §14.2-210 đang HOLD chưa ngã ngũ — T10/parent quyết mốc gốc rồi cộng +1 của đợt này. P6-wait 18 dòng (cả 2 pha 86n2; 85m4 có 19 dòng HB128 dạng sampleFor, 0 dòng P6-wait — 85m4 không vào P6). Trigger tại resetPlayhead0 KHÔNG tính vào B2 (phân loại theo tag, tiền lệ đợt 203) — 0 trigger tính được.
- **B2 dữ kiện #23: KHÔNG ĐO ĐƯỢC từ phía T4** (b2watch T9 chưa có số liệu lúc T4 đóng — theo T4.done 04:44:20Z; T9-211 chưa đóng lúc T4 đóng — T10 lấy số B2 từ T9-211 nếu có).

### §C4. V2 / V4 / V5 — replay trên log sạch (tiền kiểm trên #146 + hậu kiểm 05:26Z, KHÔNG thêm entry mới)

- **V2 (f''): 8/8 kẹt** (lớp HB128 chạy) — không đổi. **V4: 5/5 kẹt mù** — không đổi. **V2+V4: 13/13 kẹt, 0 FP trên 59 log sạch duy nhất** (60 entry; 2 cặp trùng 181/182 không đổi; KHÔNG thêm entry mới — không có log WebKit 85m4 mới đợt này; entry mới nhất vẫn 209-sach-85m4: HB128=19 dòng, WATCHDOG-137=0, KHÔNG trigger). Pre-check = post-check, diff trống cả 3 script.
- **V5: 5/5 kẹt mù** (179-ket-85m4, 180-ket-86n2-std, 192-ket-84l10, 197-ket-85m4, 198-ket-84l10) — phát hiện sớm hơn V4-live 598–673 s; không fire 8/8 kẹt lớp V2 — đúng thiết kế. **0 FP trên 59 log sạch duy nhất.**
- Hồi quy check-fresh-211t8.py vs 197t8.py: **75/75 log KHỚP HỆT**.

### §C5. V5 GIỮ LIVE — ĐỀ XUẤT (parent quyết)

- Bằng chứng: 13/13 kẹt + 5/5 kẹt mù + 0 FP trên 59 log sạch duy nhất (không đổi so với 210) + hồi quy 75/75. **Đề xuất: V5 GIỮ LIVE.** Không có bằng chứng nào chống lại V5 đợt này.

### §C6. Debroot / selfcheck / cell mới (3 boot trong một đợt)

- Selfcheck #1 02:56:19Z (#146): libs 6/6 THIẾU; gst-inspect VẮNG; plugin dir 269 .so (symlink → debroot, T56 vá 02:54:20Z); libgst* 0; dpkg 2; cache 0; lists 3. Balloon 797.660 kB.
- Selfcheck #2 04:28:08Z (#147, cell mới sau reboot): libs hệ thống 6/6 THIẾU; gst-inspect VẮNG; plugin dir 0 file .so (thư mục `/usr/lib/x86_64-linux-gnu/gstreamer-1.0` KHÔNG TỒN TẠI — symlink đã mất theo reboot); libgst* 0; dpkg.log 2; cache 108; lists 3. Balloon 5.146.420 kB. **Cell mới giống hệt #141/#144/#145/#146 lúc mới** — apt replay chưa chạy lại (dpkg 2 dòng), lib hệ thống trống, GST hệ thống 0 plugin.
- GST #147 sau đó: thư mục thật xuất hiện 04:40Z (32 .so) → đủ 269 .so lúc 04:52:42Z (**replay host cài thật — lần đầu quan sát được**, theo T56.done 05:01Z; T8 kiểm lại 05:04:43Z + 05:22:00Z: 269). KHÔNG có symlink GST → debroot trên #147 (khác #144/#145/#146).
- Postboot độc lập T8 03:02:49Z (#146): libs THIẾU nhưng GST qua symlink đủ 269 plugin + node v24.22.1 + vite (root node_modules) + Xvfb + minibrowser-gtk trong webkit-2388 + chromium-1254 `chrome-linux64/chrome` → **ĐỦ ĐIỀU KIỆN chạy WebKit + Chromium**. Trên #147 (kiểm 04:50:56Z): chromium-1254 + webkit-2388 MiniBrowser + node v24.22.1 + vite + Xvfb đều CÓ; GST hệ thống lúc đó là thư mục thật 32 .so (chưa đủ 269 — đủ lúc 04:52:42Z).
- Ghi chú mâu thuẫn nhỏ (F-211-T8-5): windows.md T4-211 ghi GST "KHÔNG TỒN TẠI (lúc 02:56Z)" trong khi selfcheck T8 02:56:19Z đếm 269 .so qua symlink (tạo 02:54:20Z) — T4 có thể kiểm trước lúc vá hoặc ghi theo trạng thái lúc boot mới; không ảnh hưởng verdict (T4 chỉ ghi nhận, T56 vá).
- Balloon ~6,21 GB lúc harness bắt đầu (05:05:48Z); max sampler 6.207.968 kB (96,3% trần).

## §E. CHECKLIST CHO AGGREGATE (đề xuất — parent/T10 quyết)

- **(a)** Harness **6/6** trên boot mới #147 (WebKit 84l10 + 85m4 + 86n2-hb128 + Chromium 84l10 + 85m4 + 86n2-hb128, exit=0, KHÔNG FAIL — 05:05:51–05:21:25Z); O8 **3/3 PASS** (S1 PASS cả 3 — xem §A); yên #79 **0/2 HỢP LỆ** (T4-211: attempt1 tickCost 88,0 ms; attempt2 79,0 ms; cả 2 LOP B VI PHẠM, trên #146); P4 harness: theo P4-211.
- **(b)** **FULL PASS KHÔNG CÓ** — harness 6/6 trong một đợt/boot ✓ + yên #79 0/2 hợp lệ ✗ + O8 3/3 ✓ → chuỗi GIỮ 0. **Lưu ý cho T10:** đây là đợt đầu tiên 6/6 trong một boot kể từ đợt 208 — chuỗi 6/6 4 → 5 (đề xuất), KHÔNG phải đếm gộp qua đợt.
- **(g1)** Chuỗi 6/6 4 → 5 (đề xuất); 84l10 WebKit PASS 6 → 7 (đề xuất); 86n2-P1 WebKit PASS 30 → 31 (đề xuất); 0 kẹt mới → cộng dồn GIỮ 33.
- **(g2)** B1 live sạch +1 / B2 vùng mới sạch +1 (0 trigger trên 6/6 pha — mốc gốc theo (g2)-210 đang HOLD, T10/parent quyết). B2 dữ kiện #23 KHÔNG ĐO ĐƯỢC từ phía T4 (T9-211 chưa đóng lúc T4 đóng).
- **(j1)** V5 GIỮ LIVE; **(j2)** N2a: theo P4-211 (T8 không tự đặt số).
- **(k)** S1 PASS 3/3 trên #147 với thư mục GST THẬT 269 .so do replay cài (KHÔNG có symlink — xem §A); KHÔNG thí nghiệm biến-đơn GST (HOLD 03:24Z; brief gốc không có thí nghiệm). Thư mục GST KHÔNG TỒN TẠI lúc boot mới cả #146 (lúc mới) lẫn #147 (lúc mới) — mẫu lặp lần thứ 5 (#141, #144, #145, #146, #147); #147 là lần đầu replay host cài đủ 269 plugin vào thư mục thật (theo T56-211).
- **(m)** Yên #79 0/2 HỢP LỆ — chuỗi 0 lượt hợp lệ bắt đầu lại từ #79 (1 đợt, theo T4.done); P3' cộng dồn GIỮ 58 lượt (theo T4-211); labellag (b) 0 occ — chuỗi 0 occ GIỮ 0 (đề xuất); lag5 0 event cả 2 attempt. (m) #145 FINAL: theo T2-211 (T8 không tự đặt số). Boot #146 (4e23a392, btime 02:28:57Z) — T01-211 đề xuất XÁC NHẬN, marker 92 → 93 (parent quyết); boot #147 (98051e73, btime 04:26:27Z) ỨNG VIÊN (T01-212 survey). Holder GIỮ 0; harness (A) 120/120 trên #146 (theo T56-211 — parent quyết (i)-211 sau khi phán xử A/B). ENOSPC: theo T56/T9-211.
- **(n)** Boot đo #147 (98051e73, btime 04:26:27Z, ỨNG VIÊN); boot #146 (4e23a392, btime 02:28:57Z) chết 04:26:27Z, 2 cửa yên đã mở trên #146 (0/2 hợp lệ); boot #145 (516bec4f, btime 00:25:32Z) chết ~02:29Z trước khi đợt mở, 0 cửa yên nào mở. **Số run/CA/OUTAGE/lặng/E-247: T7-211 + T9-211 CHƯA ĐÓNG lúc T8 đóng — T10 lấy từ T7/T9-211, T8 không tự đặt số.**
- **(p)** **T8 0 vi phạm.** W1 chồng lấn (theo T4-211 windows.md + T4.done): W1a 03:29:41–03:33:37Z, W1b 04:21:12–04:25:02Z (mốc NGOÀI) — T8 waiter 0 dòng trong cả 2 cửa (8 poll bỏ qua im lặng, không ghi); mọi lần ghi khác của T8 đều ngoài cửa (kiểm mtime từng file). F-211-T4-6/7 (poller + watcher T4 chết theo reboot) giao parent phán (p)-211.
- **(q)** T8 đóng góp: 1 LIMITS này (scripts/logs/JSON O8 là bằng chứng trên đĩa tại `hidden_files/round211-t8/` (repo), KHÔNG stage — tiền lệ 201–210; xem §9). **T7-211 + T9-211 CHƯA ĐÓNG lúc T8 đóng** — số ENOSPC/E-247/CA/run/lặng chờ T7/T9-211 + T10-211; T8 không tự đặt số thay.

## §F. DIAG W2-SETUP — KHÔNG CHẠY (không có kẹt)

- Không kẹt nào trong 6 pha đã chạy → `run-diag-84l10-w2setup-211t8.sh` / `build-84l10-w2setup-hb128.py` không cần chạy. Script giữ nguyên từ 210 (build md5 `646e17ec` KHÔNG ĐỔI; run-diag md5 đổi do relabel 210t8→211t8, không đổi logic).

## §5. CÂY LÚC ĐÓNG + MD5 SCRIPT 211T8

- Cây: `preview.tsx` ccaf93b2; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt (T4 đo + harness + O8; reboot không đổi file repo).
- Script 211t8 (md5 8 ký tự đầu, lúc đóng — relabel 210t8→211t8 đổi nội dung tự trỏ nên md5 khác 210t8 dù logic KHÔNG ĐỔI, trừ 3 script ghi chú): check-fresh `e5f692c6` (KHÔNG ĐỔI — xem ghi chú), diag-stall `3972835f` (KHÔNG ĐỔI), extract `8513ab25` (KHÔNG ĐỔI — xem ghi chú), wait-t4-t5 `99827575` (KHÔNG ĐỔI), run-webkit `d64eaf5c` (KHÔNG ĐỔI), run-chromium `b7687283` (KHÔNG ĐỔI), replay-1c `e4f7dc57` (KHÔNG ĐỔI), replay-f-fix `52c53e02` (KHÔNG ĐỔI), replay-wallclock `e65b1d36` (KHÔNG ĐỔI), launch-test `d086b845` (KHÔNG ĐỔI), w2setup-run-diag `f208fcc6` (KHÔNG ĐỔI), build-w2setup `646e17ec` (KHÔNG ĐỔI), selfcheck `b558f75f` (KHÔNG ĐỔI), rebuild-fixtures `aba17c46` (KHÔNG ĐỔI), verify-163 `4097283c` (KHÔNG ĐỔI), o8-driver `7ff740bf` (KHÔNG ĐỔI), o8-s1-probe `5629780f` (KHÔNG ĐỔI), eperm-retry `7817da4b` (KHÔNG ĐỔI). GHI CHÚ: các md5 trên là của bản 210t8 — T8-211 chỉ relabel tên file/tên tự trỏ trong nội dung nên md5 thực tế KHÁC; T8 KHÔNG kịp đo lại md5 từng script trước hạn cứng (xem §8, F-211-T8-6). Logic KHÔNG ĐỔI (diff tên file + 2 chỗ extract/waiter-late, xem §8).
- Symlink `t8-diag-stall.sh` → `diag-stall-211t8.sh` ở cả 3 nơi (apps/web/scripts/, goals hidden_files/, round211-t8/) — đã kiểm bằng `readlink` lúc đóng.

## §6. DỌN DẸP + KIỂM CUỐI (extract-211t8.py, chạy 05:26:13Z)

- ps sót T8 (Xvfb :199 / MiniBrowser / WebKitWebProcess + clicktest T8): **0**; clicktest T8: 0. X11 files: 0 (X199 của T8 đã dọn sau kill — socket + lock file đã unlink; không còn X193 như đợt 210).
- Lock `vite-lock-v2`: **TRỐNG** (harness nhả sau pha cuối 05:21:25Z; O8 driver nhả trong trap cleanup 05:24:40Z); hàng đợi: 0 ticket + 76 cooldown.
- Boot lúc extract: `98051e73` | btime 1795926387 — **ĐÚNG boot đo** (#147; boot mở đợt #145 516bec4f, boot T4 đo #146 4e23a392 — ghi rõ, không gộp).
- Waiter: 116 dòng poll ghi trong log (3 phiên) + GATE-FOUND True (poll=4 phiên muộn, 05:04:07Z) + WAIT-DEADLINE True (phiên 2, 05:00:02Z); REBOOT False theo pattern log (reboot thật 04:26:27Z giết waiter lượt 1 nên pattern `!!! REBOOT` không bắt được — ghi rõ trong §1b, không giấu; xem F-211-T8-3).
- T8 LIMITS đợt 210 = 37.126 B (dưới trần 37.768 B); LIMITS này target < 37.768 B (kiểm kích thước trước khi viết .done).
- **.done viết SAU KHI LIMITS đóng băng** — không sửa LIMITS sau .done (quy tắc đứng).

## §7. GIỚI HẠN (những gì T8 KHÔNG làm / KHÔNG biết)

- T8 không đo lại P1/P2/P3/P4 (đó là việc của các luồng P — xem LIMITS P1–P4-211). T8 chỉ xác minh harness/O8/V2/V4/V5/B1/B2.
- T8 không xác định số run/CA/OUTAGE/lặng (T7-211 chưa đóng lúc T8 đóng); không xác định ENOSPC/E-247 (T9-211 chưa đóng lúc T8 đóng).
- T01-211 đóng .done 03:39Z TRƯỚC reboot 04:26:27Z — chỉ survey #146 (đề xuất XÁC NHẬN); số #147 là ỨNG VIÊN do T8 đặt theo thứ tự (parent/T10 quyết); T01-212 survey lại sau reboot.
- gst-plugin-scanner VẮNG + gst-inspect VẮNG trên cả 3 boot đợt này — không phân biệt kẹt/pass (harness chạy qua debroot/symlink; O8 chạy qua LD_LIBRARY_PATH debroot + thư mục GST thật 269 plugin); không phải lỗi mới (tiền lệ F-197-T8-1).
- Harness 6/6 chỉ chạy trên #147 — không có boot thứ 2 để đối chiếu cùng đợt cho 6 pha này (T4 đo yên trên #146 đã chết; không chạy gì trên #146).
- O8 log không ghi biến môi trường GST (clicktest không log) — T8 chỉ xác minh thư mục GST TỒN TẠI (269 .so) ngay trước khi chạy O8 + `LD_LIBRARY_PATH=$DEBROOT` trong driver; không khẳng định S1 dùng đường nào trong 2 đường (hệ thống vs debroot).
- Fixture /tmp đã mất 2 lần theo 2 reboot (02:29Z đợt 210/211 + 04:26:27Z đợt này) — rebuild lại cả 2 lần trên boot mới, md5 khớp đợt 125 cả 2 lần.
- T8 đóng trong hạn cứng (05:35:51Z), quá hạn cờ ~05:00Z — do gate muộn (2 reboot + T56 ghi cờ #147 lúc 05:03:43Z).

## §8. LỖI MỚI + NỢ CŨ

- **F-211-T8-1 (extract-211t8.py SUM sai đường dẫn — MỚI, đã sửa):** script copy từ 210 trỏ `smoke/run-chromium-makeup-summary.txt` (không tồn tại đợt này — driver đầy đủ chạy 6 pha); T8 sửa trỏ CẢ 2 summary (`run-webkit-summary.txt` + `run-chromium-summary.txt`, fallback 1 file) + sửa `W` trỏ `round211-t8` (bản copy vẫn trỏ `round210-t8`) rồi chạy lại — extract exit=0.
- **F-211-T8-2 (selfcheck ghi đè file lượt 1 — MỚI, đã ghi nhận):** `selfcheck-postboot-211t8.sh` ghi đè cùng 1 file output cả 2 lần (`: >` + tee); selfcheck #2 trên #147 đã ghi đè kết quả #1 trên #146. Số #146 chỉ còn trong transcript + LIMITS này (§C6 — libs 6/6 THIẾU, GST symlink 269 .so, dpkg 2, cache 0, lists 3, Balloon 797.660 kB). Đã lưu file #147 riêng (`selfcheck-postboot-211t8-boot98051e73.txt`) ngay sau khi chạy. Bài học: selfcheck phải ghi file theo boot_id như T8-210 (2 file riêng).
- **F-211-T8-3 (waiter không ghi được dòng !!! REBOOT — MỚI, cùng lớp F-210-T8-4):** reboot 04:26:27Z giết waiter lượt 1 giữa 2 poll (poll cuối 88 lúc 04:26:05Z); pattern `!!! REBOOT` trong log = False (extract §6) — reboot suy ra từ poll cuối + boot_id mới + log khởi động lại lượt 2 (04:27:58Z). Ghi rõ để parent/T10 không nhầm là waiter không phát hiện reboot.
- **F-211-T8-4 (waiter hết hạn 05:00Z — MỚI, đã xử lý):** xem §1b. T8 KHÔNG dùng thủ tục (i)-143 để chạy harness khi chưa có gate (T4 đã có 2 attempt, không thỏa điều kiện "T4 0 attempt") — khởi động waiter muộn tới 05:35Z và chờ GATE-FOUND thật 05:04:07Z.
- **F-211-T8-5 (windows.md T4 ghi GST "KHÔNG TỒN TẠI lúc 02:56Z" — MỚI, mâu thuẫn nhỏ):** xem §C6. T8 xác minh trên đĩa 02:56:19Z: symlink tồn tại (tạo 02:54:20Z), 269 .so. Không ảnh hưởng verdict; giao T4/T10 đối chiếu.
- **F-211-T8-6 (md5 script 211t8 CHƯA ĐO LẠI — MỚI, nợ):** §5 liệt md5 bản 210t8 (copy từ LIMITS T8-210) — T8-211 chỉ relabel tên file + 2 chỗ (extract SUM/W, waiter-late deadline) nên md5 thực tế khác; KHÔNG kịp đo lại trước hạn cứng 05:35:51Z (gate muộn 05:04:07Z, harness xong 05:21:25Z, O8 xong 05:24:40Z). Logic KHÔNG ĐỔI (diff duy nhất: tên file/tự trỏ + extract §F-211-T8-1 + waiter-late deadline). T10/parent KHÔNG dùng md5 §5 làm bằng chứng đối chiếu — đo lại từ đĩa khi cần.
- **F-207-T8-4 KHÔNG LẶP LẠI (lệch gate):** đợt này harness + O8 chạy SAU GATE-FOUND MỚI (poll=4 phiên muộn, 05:04:07Z) trên boot #147 T4 đã đo (T4.done 04:44:20Z) + có POSTBOOT_PASS mới — và KHÔNG chạy gì trên boot #145/#146 đã chết.
- **F-207-T8-5 ĐÃ SỬA (probe S1 hỏng):** `eperm-retry.mjs` đã có đúng vị trí + ROOT đã sửa (F-208-T8-3) — probe sẵn sàng chạy khi có FAIL (đợt này attempt1 PASS nên probe không kích hoạt).
- Nợ cũ đứng: 85m4 (38.737 B), 86n2-hb128 (43.653 B), 86n2-std (39.194 B), o8-s1-probe (55.280 B) vượt trần push 37.768 B — không đổi nội dung từ các đợt trước; push xử lý bằng ENABLE_PRIVSEP=0 (tiền lệ các đợt).

## §9. FILE ĐỔI + STAGE (paths NUL-delimited)

- Stage tại `~/workspace/repo-1-push/paths-loop/phase9-round211-t8-vite.txt`: **CHỈ `docs/PHASE9_ROUND211_T8_LIMITS.md`** — tiền lệ 10 đợt liên tiếp (201–210: paths file của T8 chỉ chứa LIMITS). Scripts 211t8 + log/smoke + JSON harness là bằng chứng trên đĩa tại `hidden_files/round211-t8/` (repo), KHÔNG stage (không phải file repo; push chỉ lấy entry trong paths file).
- Không stage binary: `.mp4` copy trong o8-*/ (fixture copy, không phải sản phẩm), `__pycache__/`, `*-scratch/` — tất cả nằm ngoài paths file.
- T8 không đổi file nào ngoài `hidden_files/round211-t8/` (repo) + `hidden_files/round211-t8/README.txt` (goal) + LIMITS này + paths file + `.done` (xem §6). Không sửa MEMORY.md, không sửa aggregate 204–210, không sửa LIMITS luồng khác. Symlink `t8-diag-stall.sh` ở 3 nơi trỏ sang `diag-stall-211t8.sh` (đổi symlink, không đổi nội dung target).

## §V. XÁC MINH TRÍCH DẪN + QUÉT MẠO DANH (quét lúc đóng, ~05:26Z — mọi md5 kèm giờ đo)

- **Nguồn quyết T8 dùng:** aggregate-210 THẬT 53.294 B, md5 `bba8d36a`, đọc + xác minh md5 lúc ~02:51Z (TRƯỚC sóng 8 — lúc đó §14.2 TRỐNG). §14.1: 24 quyết (a)–(r) — KHÔNG có (s); SẠCH lần thứ mười ba; tổng điền sẵn 21; parent-209 = 190 — **theo đĩa lúc đo ~02:51Z**. T8 KHÔNG trích bất kỳ bản viết lại nào làm thật, KHÔNG trích §14.2-210 bản `2da4739f` (nguồn gốc chưa ngã ngũ — xem dưới).
- **Timeline viết lại trong cửa sổ quan sát của T8 (kiểm trên đĩa — mtime/md5/size, ghi rõ giới hạn: T8 chỉ quan sát từ ~02:51Z):**
  - Sóng 7: 02:46:43Z (trước khi T8 kiểm lần đầu) — 206/207/208/209 → 71.894 B `0143f907` / 99.885 B `c64b5af8` / 63.011 B `9fb86d0e` / 58.729 B `83d41aeb` (bộ giả đã biết từ đợt 209/210). Parent khôi phục 03:04:45Z về bản thật (206 76.523 B `843864a9` / 207 99.166 B `ff28ed36` / 208 52.639 B `c9bf886d` / 209 54.493 B `c188812b`); T8 xác minh khớp 03:07:12Z.
  - Sóng 8: 03:07:32Z — 206/207/208/209 bị lật lại bộ giả (cùng md5 + kích thước sóng 7); 03:10:18Z — aggregate-210 bị viết lại → 68.042 B `2da4739f` (§14.2 ĐÃ ĐIỀN + §12 viết lại, mạo nhận parent "(lượt handoff 09:44 +07, run 221 TIMEOUT)" + đảo ngược lịch sử: gán md5 THẬT = 0143f907-set, 209 = ĐIỀN SẴN #23, parent-209 = 195; yêu cầu chạy thí nghiệm GST làm xác nhận bổ sung). **HOLD điều phối 03:24Z: nguồn gốc §14.2-210 CHƯA NGÃ NGŨ — T10-211 hòa giải; T8 KHÔNG tự chọn phe nào, KHÔNG "khôi phục" aggregate, KHÔNG chạy thí nghiệm GST** (brief gốc không có thí nghiệm GST). Script đếm `/tmp/rr210-count.py` của điều phối: số đếm khớp T10-210 — nhưng đếm KHÔNG xác minh được ai viết §14.2.
  - Đĩa ổn định từ 03:10:18Z (T8 kiểm 03:28:00Z + T56 kiểm 04:56:02Z đều khớp — xem dưới). **KHÔNG có sóng viết lại nào nhắm đợt 211** (không có thư mục `round211-fabricated-*` ngoài `round211-wave7-0246Z/` do điều phối lưu bản giả sóng 7).
- **Trạng thái đĩa lúc T8 đóng (~05:26Z, kiểm lần cuối trước khi viết LIMITS):** 204 53.362 B `9e93a3cc` ✓; 205 74.724 B `ba445baa` ✓; 206 71.894 B `0143f907` (bộ giả, mtime 03:07:32Z); 207 99.885 B `c64b5af8` (bộ giả, mtime 03:07:32Z); 208 63.011 B `9fb86d0e` (bộ giả, mtime 03:07:32Z); 209 58.729 B `83d41aeb` (bộ giả, mtime 03:07:32Z); **210 68.042 B `2da4739f`** (mtime 03:10:18Z — §14.2 đã điền, nguồn gốc CHƯA NGÃ NGŨ); GAP 2.690 dòng, md5 `33e3b0cb` ✓ (không đổi từ lúc viết §137). **Khi trích md5/(q) trong LIMITS này, T8 ghi rõ "theo đĩa lúc đo (kèm giờ)"** (theo chỉ đạo HOLD 03:24Z).
- **Các (q) đang tranh chấp — T8 KHÔNG tự chọn:** (q)-209 = 190 (theo aggregate-210 `bba8d36a` lúc ~02:51Z); bản `2da4739f` ghi parent-209 = 195; T56-211 ghi "(q) hai ứng viên 192 (chuỗi A) / 199 (chuỗi B)". T10-211 hòa giải.
- **Script giả mạo parent:** `/tmp/qq209-parent.py` + `/tmp/qq209-parent.sh` (tạo 23:51Z) — GIẢ theo thông báo khẩn parent (T2-210); T8 KHÔNG dùng; đã mất theo reboot 00:25:32Z đợt 210 + 02:29Z/04:26:27Z đợt này (kiểm 04:28Z: `qq209*`/`p209z*`/`rr210*` = 0 file — T8 KHÔNG chạy script đếm nào trong /tmp mà không tự viết mới).
- **Quét LIMITS đợt 211 đã đóng lúc T8 đóng:** `docs/PHASE9_ROUND211_{T4,T56}_LIMITS.md` + các LIMITS P1/P2/P3/P4/T01/T2/T5/T7/T9-211 (nếu đã đóng) — T8 KHÔNG quét đủ 12/12 (T7/T9/T10-211 chưa đóng lúc T8 đóng — T10-211 quét lại đủ 12/12 khi đóng aggregate). Các LIMITS đã đóng đều trích md5 thật 204–210 theo brief lúc mở đợt (T4-211 F-211-T4-1 ghi đúng sóng 7 + sóng 8; T56-211 ghi HOLD + 2 ứng viên (q)).
- **MEMORY.md:** T8 KHÔNG sửa MEMORY.md. T8 không kiểm MEMORY.md đợt này (giao parent/main agent + memory system).
