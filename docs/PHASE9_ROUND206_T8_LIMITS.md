# PHASE9_ROUND206_T8_LIMITS.md — T8 đợt 206 (harness vite trên boot mới + CHỦ DUY NHẤT CHẠY O8)

**Đợt 206** (mở lượt cron 18:35:51 +07 28/11/2026 = 11:35:51Z, run 217; hạn cờ ~14:00Z, hạn cứng 14:35:51Z). Đợt thứ 16 theo hướng mới (lệnh user 15:03 25/11), chủ đề Editing Core — preview/render parity. Nguồn quyết duy nhất: aggregate 205 THẬT `docs/PHASE9_ROUND205_LIMITS.md` (74.724 B, md5 `ba445baa…`, §14.2 = quyết của main-chat parent; đợt 205 là lần ĐIỀN SẴN thứ 20). Aggregate 204 THẬT: 53.362 B, md5 `9e93a3cc…`, §14.2 SẠCH (lần sạch thứ mười). KHÔNG trích bản giả aggregate 204 (57.310 B, md5 `140c0a53…`, đã cách ly tại `hidden_files/round204-fabricated-0904Z/`).

**Boot #140 (ứng viên):** `fc4892ae-7ad1-45f0-9adc-b235e81b9e9b`, btime 11:13:26Z — reboot thật sau khi đợt 205 đóng 11:12Z (gap #139→#140 = 7.156 s, T01/P4-206). T01-206 survey XÁC NHẬN 9 nguồn tươi; parent quyết (e)-206 (T01 KHÔNG tự đánh số). **(m) #140 THÔ = 0**, biên mỏng 0,282 s (requeue +50,082 s, ngoài cửa [33; 49,8]; phân loại CUỐI thuộc T2-206 + parent). POSTBOOT_PASS #140 **CÓ** 11:39:31Z (T56-206, poll=0, replay-day-du, dpkg 1.510, cache 174, lists 37).

## §0. KẾT LUẬN LỚN NHẤT

- **HARNESS 6/6 trên boot mới #140 — lần thứ 2 liên tiếp (205 + 206), lần đầu tiên harness chạy trên boot mới của đợt này.** WebKit 84l10 + 85m4 + 86n2-hb128 và Chromium 3/3, tất cả exit=0, `KHÔNG FAIL`, live_diags=0. 86n2-P1 PASS cả 2 engine (WebKit 13:15:20.895Z; Chromium 13:23:38.968Z). P6-wait 18 dòng mỗi engine. **Đề xuất chuỗi: 84l10 PASS 2 → 3; 86n2-P1 PASS 26 → 27.**
- **O8 ĐÃ CHẠY — 3/3, LẦN ĐẦU TIÊN (T8 là chủ duy nhất theo (b)-205).** WebKit attempt1 21/21, WebKit attempt2 21/21, Chromium 21/21; S1 PASS cả 2 attempt WebKit (tắt auto-proxy); FAIL đợt 142 KHÔNG tái hiện. Đợt 205 O8 KHÔNG AI CHẠY (giao sai cho T01) nên FULL PASS không thể có — đợt này O8 ĐÃ CHẠY và PASS, nhưng FULL PASS vẫn KHÔNG CÓ vì chân yên #74 0/3.
- **V5 GIỮ LIVE (đề xuất):** V2 8/8 + V4 5/5 = 13/13 kẹt, 0 FP trên 56 log sạch duy nhất (58 entry, thêm 206-sach-85m4); V5 5/5 kẹt mù, 0 FP; hồi quy check-fresh 72/72 log KHỚP HỆT (pre 71/71 → post 72/72).
- **B1 live 0 trigger → chuỗi sạch 1 → 2 (đề xuất); B2 vùng mới 0 trigger → chuỗi sạch 2 → 3 (đề xuất); B2 dữ kiện #18: W1a 24 / W1b 21 / W1c 0 spike; auto-trigger 0 FIRE cả 3 cửa.** P4 harness 54/55 ĐẠT (chỉ N2a, lần thứ 10 liên tiếp); N2a GIỮ CHƯA.
- **FULL PASS KHÔNG CÓ** (harness 6/6 ✓ + yên #74 0/3 ✗ + O8 3/3 ✓) → chuỗi GIỮ 0. **Kẹt harness mới 0** → cộng dồn GIỮ 33.
- **T8 0 vi phạm** (waiter 0 dòng trong W1 — chứng minh bằng parse log + T4-206 xác nhận độc lập; harness/O8 chạy SAU T4.done; GATE-CHECK 6/6; kiểm W1-ACTIVE CẢ HAI đường trước mỗi pha).
- Hạn cờ ~14:00Z có thể trễ nhẹ do gate muộn (GATE-FOUND 13:08:34Z); T8 đóng trong hạn cứng 14:35:51Z.

## §1. TIMELINE (UTC, giờ ghi trên đĩa — không suy đoán)

| Thời điểm | Sự kiện |
|---|---|
| 11:35:51Z | Đợt 206 mở (run 217, lượt cron 18:35 +07). Boot #140 đã chạy từ 11:13:26Z. |
| 11:38–11:39Z | T8 khởi động: copy working dir từ round205-t8 → round206-t8, relabel 205t8→206t8; corpus replay được BẢO VỆ (2 entry 205-sach-85m4 vẫn trỏ round205-t8); deadline waiter đổi 11:00Z→14:00Z; symlink `t8-diag-stall.sh` cập nhật cả 3 nơi → `diag-stall-206t8.sh`. |
| 11:39:07Z | Selfcheck #1: libs 6/6 CÓ; gst-inspect 1.624 dòng; plugin dir 269 `.so`; libgst* 79; dpkg.log 1.510; cache 174; lists 37; Balloon ~5.302.148 kB; gst-plugin-scanner VẮNG (đã biết, không phân biệt kẹt/pass — lần 10). |
| 11:39:21Z | Waiter khởi động (setsid, 1 phiên). |
| 11:39–11:40Z | Tiền kiểm replay: V2 8/8 + V4 5/5 = 13/13 kẹt, 0 FP trên 55 log sạch duy nhất; V5 5/5 kẹt mù, 0 FP; hồi quy check-fresh 71/71 KHỚP HỆT. B2 offline: 6 ca KHỚP HỆT đợt 205 (diff trống). |
| 11:40:03Z | Poller T4 bắt đầu gate0wait (RAM avail ~529–640 MB < 1.024 MB, do Chromium của P4 chiếm ~622 MB, CPU ~35%); cây đổi 2 lần trong lúc chờ. |
| ~11:55Z | `preview.tsx` 881dfad9 → 0656437c; 12:01:40Z → **ccaf93b2** (485.814 B) — P2-206 ship R3 (lần thứ 2 đổi cây trong đợt). |
| 12:32:33Z | T4 attempt1 mở (RAM avail đạt 1.271 MB lúc 12:31:47Z). W1a 12:32:33–12:36:28Z, done 12:36:34Z, 20/20. |
| 12:37:58Z | T4 attempt2 mở. W1b 12:37:58–12:41:45Z, done 12:41:50Z, 20/20. |
| 12:43:12Z | T4 attempt3 mở. W1c 12:43:12–12:46:57Z, done 12:47:01Z, 20/20. |
| 13:07–13:08Z | T4.done viết; T4 LIMITS 37.728 B, md5 `7835853b…` (stat 37.929 B lúc 13:02:26Z là giữa lúc ghi). |
| 13:08:34Z | **GATE-FOUND poll=90** — t4=OK + postboot đường (a) + t4attempt=no-lock; waiter thoát. |
| 13:09:17Z | Selfcheck #2: libs 6/6 CÓ; gst-inspect 1.624; plugin 269; libgst* 79; dpkg 1.510; cache 174; lists 37; scanner VẮNG. |
| 13:09:45Z | Rebuild fixture exit=0: hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549` — KHỚP đợt 125. |
| 13:09:59Z | Harness bắt đầu; **ALL DONE 13:26:55Z** (ec webkit 0/0/0, chromium 0/0/0). |
| 13:30:58Z | O8 bắt đầu; **DONE 13:34:28Z** (webkit1=0, webkit2=0, chromium=0). |
| 13:36:39Z | Hậu kiểm replay (đã thêm entry 206-sach-85m4): V2 8/8 + V4 5/5 = 13/13, 0 FP trên 56 log sạch; V5 5/5, 0 FP; hồi quy 72/72. |
| 13:37:13Z | `extract-206t8.py` chạy xong (xem §6). |
| ~13:41Z | LIMITS này viết (cột mốc đóng cờ). |

## §1b. GATE + WAITER (parse log, không đếm bằng mắt)

- Waiter log `smoke/wait-t4-t5.log`: **77 dòng poll ghi lại + 13 poll bỏ qua im lặng trong W1 = 90 poll** (77 + 13 = 90 ✓). Bỏ qua: W1a poll 55–58 (4), W1b 60–63 (4), W1c 65–69 (5). GATE-FOUND poll=90 lúc 13:08:34Z; WAIT-DEADLINE False; REBOOT False; postboot=1 trên 76 dòng.
- **T8 waiter: 0 dòng log trong W1** — T4-206 §0a + §3 xác nhận độc lập ("T8 waiter: 0 dòng trong W1 — KHÔNG VI PHẠM"). Đây là điều kiện cần để "0 vi phạm" ở (p).
- Gate mở muộn ~1h29m so với đợt 205 (GATE-FOUND 13:08:34Z thay vì ~11:40Z) — nguyên nhân: T4 gate0 RAM (avail < 1.024 MB tới 12:31:47Z) + Chromium của P4 chiếm ~622 MB. KHÔNG phải lỗi T8. Hậu quả duy nhất: harness chạy muộn, vẫn trong hạn cứng.

## §A. O8 — ĐÃ CHẠY 3/3 (T8 là chủ duy nhất, theo (b)-205)

| Attempt | Thời gian | Kết quả | JSON |
|---|---|---|---|
| WebKit attempt1 | 13:30:58–13:32:17Z, exit=0 | **21/21 pass** | `o8-webkit/o8w-clicktest-report-2026-11-28T13-30-59-fc4892ae-pid260498.json` (10.359 B) |
| WebKit attempt2 | 13:32:17–13:33:29Z, exit=0 | **21/21 pass** | `o8-webkit/o8w-clicktest-report-2026-11-28T13-32-18-fc4892ae-pid261049.json` (10.359 B) |
| Chromium | 13:33:29–13:34:28Z, exit=0 | **21/21 pass** | `o8-chromium/o8-clicktest-report-2026-11-28T13-33-29-fc4892ae-pid261606.json` (12.678 B) |

- **S1 PASS cả 2 attempt WebKit** (tắt auto-proxy) — 6 dòng `PASS: S1`, 0 dòng `FAIL: S1`; S1 FAIL đợt 142 KHÔNG tái hiện. Probe S1 bỏ qua (attempt1 PASS) — `o8-probe/` trống (đúng).
- `HARNESS LỖI` 0 dòng; `Target crashed` 0 dòng; WATCHDOG-137 0 dòng; `O8 DONE 2026-11-28T13:34:28Z webkit1=0 webkit2=0 chromium=0`.
- Quirk có sẵn (F-206-T8-2, không ảnh hưởng): `o8-driver-206t8.sh` copy fixture từ `repo-1/hidden_files/round87-o8` (không tồn tại) nên `cp` lặng lẽ thất bại — vô hại vì clicktest đọc fixture từ đường tuyệt đối `goals hidden_files/round87-o8/headed/`.
- **KHÔNG chạy bù O8 trên #139 cho đợt 205** (parent đã quyết (b)-205).
- O8 lần đầu 3/3 (T01-204 chỉ 2/3 trên #137; đợt 205 không ai chạy). **Chân O8 của FULL PASS lần đầu PASS kể từ khi O8 được giao lại — nhưng FULL PASS vẫn KHÔNG CÓ vì chân yên.**

## §2. HARNESS — 6/6 TRÊN BOOT #140 DUY NHẤT

| # | Engine / pha | Thời gian | exit | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 13:10:03–13:11:35Z | 0 | `KHÔNG FAIL` 13:11:30.787Z; live_diags=0 |
| 2 | WebKit 85m4 | 13:11:51–13:14:23Z | 0 | P1 PASS 13:12:33.185Z; `KHÔNG FAIL` 13:14:19.482Z; live_diags=0 |
| 3 | WebKit 86n2-hb128 | 13:14:39–13:18:53Z | 0 | **P1 PASS 13:15:20.895Z**; P6-wait 18 dòng (5s..90s); `KHÔNG FAIL` 13:18:51.009Z; live_diags=0 |
| 4 | Chromium 84l10 | 13:19:08–13:20:19Z | 0 | `KHÔNG FAIL` 13:20:13.864Z; live_diags=0 |
| 5 | Chromium 85m4 | 13:20:34–13:22:47Z | 0 | P1 PASS 13:21:11.106Z; `KHÔNG FAIL` 13:22:41.797Z; live_diags=0 |
| 6 | Chromium 86n2-hb128 | 13:23:02–13:26:55Z | 0 | **P1 PASS 13:23:38.968Z**; P6-wait 18 dòng; `KHÔNG FAIL` 13:26:53.371Z; live_diags=0 |

- `=== ALL DONE Sat Nov 28 13:26:55 UTC 2026 ec webkit: 84l10=0 85m4=0 86n2=0 ; chromium: 84l10=0 85m4=0 86n2=0 ===`.
- Report JSON 6/6 `ok=true` (không file stale, không `finishedAt` cũ): WebKit l10 13:11:30.785Z, m4 13:14:19.480Z, n2 13:18:51.003Z; Chromium l10 13:20:13.862Z, m4 13:22:41.755Z, n2 13:26:53.352Z.
- GATE-CHECK trước mỗi pha: 6/6 `T4 khong giu lock` — 0 chồng lấn với attempt T4 (harness chạy SAU T4.done). WATCHDOG-137 / LIVE-DIAG-189 / FRESH-CONTENT-189: 0 lần trong mọi log pha; stall dirs: `[]`.
- **Kẹt mới: 0** (kẹt cộng dồn GIỮ 33). Harness lần thứ 2 liên tiếp 6/6 (205 + 206); lần đầu tiên 6/6 trên boot mới của cùng đợt.
- RAM sampler `ram-206t8-webkit.log`: n=34 dòng (không có log chromium — như 204/205, driver webkit chạy cả 6 pha). Balloon min 3.586.052 / **max 4.724.836 kB (73,3% trần)** / mean 4.266.915 kB; avail min 551 MB (13:26:31Z) / max 2.077 MB. So với đợt 205: max 4.854.496 kB (75,3%) — đợt này THẤP HƠN. Balloon-max lúc 13:10:00Z (4.724.836 kB, avail 1.031 MB).

## §B. H3 — 0 dữ liệu mới đợt này

- 0 kẹt WebKit nào trong 6 pha → không có mẫu H3 mới. Giả thuyết H3 (đợt #33) GIỮ NGUYÊN, không đổi bằng chứng.

## §C. B1 / B2 LIVE + V2 / V4 / V5

### §C1. Script điều khiển pha (md5 lúc đóng — KHÔNG ĐỔI so với 197–205)

| Script | md5 (8 ký tự) | Kích thước |
|---|---|---|
| `apps/web/scripts/clicktest-84l10-webkit-loop-w1.mjs` | 16e5e957 | 35.917 B |
| `apps/web/scripts/clicktest-85m4-webkit-w7-hb128.mjs` | 3fb2548b | 38.737 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7.mjs` | 628088bd | 39.194 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7-hb128.mjs` | de925614 | 43.653 B (vượt trần push) |
| `apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs` | 4994b4fc | — |
| `apps/web/scripts/clicktest-87o8-mask-track-headed.mjs` | c8acd72e | — |

Cây lúc đóng: `preview.tsx` ccaf93b2; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `apps/web/src/lib/psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI từ 12:01:40Z tới lúc đóng.

### §C2. B2 offline (chạy bù trên 6 ca — KHỚP HỆT đợt 205)

| Ca | V2 (f'') | V4 |
|---|---|---|
| 163-ket-85m4, 164-ket-85m4, 165-sach-85m4, 166-sach-85m4, 167-sach-85m4, 168-sach-85m4 | ĐÃ LẶP | ĐÃ LẶP |

Diff vs log B2 offline đợt 205: TRỐNG. **F-206-T8-1 (lỗi của tôi, đã sửa trước khi kết luận):** lần chạy đầu dùng `${spec##*:}` cắt timestamp thành "05Z" → check-fresh rơi về wallclock now, trigger giả trên 3 ca sạch; chạy lại đúng với `${spec#*:}`, file đúng đã ghi đè file sai (log đúng được stage, log sai KHÔNG stage).

### §C3. B1 / B2 live — 0 trigger cả 6 pha (check-fresh `--now` / `--until=last_ts` sau từng pha)

| Pha | Kết quả | maxspan | wd | maxgap | HB128 |
|---|---|---|---|---|---|
| WebKit 84l10 | OK | 0s | 0 | 17s | 7 |
| WebKit 85m4 | OK | 5s | 0 | 12s | 20 |
| WebKit 86n2 | OK | 85s | 0 | 13s | 40 |
| Chromium 84l10 | OK | 0s | 0 | 11s | 5 |
| Chromium 85m4 | OK | 10s | 0 | 10s | 19 |
| Chromium 86n2 | OK | 85s | 0 | 10s | 39 |

- **B1 live: 0 trigger → chuỗi sạch 1 → 2 (đề xuất). B2 vùng mới: 0 trigger → chuỗi sạch 2 → 3 (đề xuất).** P6-wait 18 dòng mỗi engine. Trigger tại resetPlayhead0 KHÔNG tính vào B2 (phân loại theo tag, tiền lệ đợt 203) — 0 trigger tính được.
- **B2 dữ kiện #18:** W1a 24 / W1b 21 / W1c 0 spike; auto-trigger 0 FIRE cả 3 cửa (T4-206 §3 + `b2watch` + sampler T4 khớp từng cửa sổ).

### §C4. V2 / V4 / V5 — replay trên log sạch (tiền kiểm 11:39Z + hậu kiểm 13:36:39Z)

- **V2 (f''): 8/8 kẹt** (lớp HB128 chạy) — không đổi. **V4: 5/5 kẹt mù** — không đổi. **V2+V4: 13/13 kẹt, 0 FP trên 56 log sạch duy nhất** (58 entry; 2 cặp trùng 181/182 không đổi; thêm 206-sach-85m4: ts=36, maxgap=12s, tail=3,5s, `[summary-end exit=0]` không fire). Pre-check: 55 log duy nhất / 71 hồi quy; post-check: 56 / 72.
- **V5: 5/5 kẹt mù** (179-ket-85m4, 180-ket-86n2-std, 192-ket-84l10, 197-ket-85m4, 198-ket-84l10) — phát hiện sớm hơn V4-live 598–673 s; không fire 8/8 kẹt lớp V2 — đúng thiết kế. **0 FP trên 56 log sạch duy nhất.**
- Hồi quy check-fresh-206t8.py vs 197t8.py: **72/72 log KHỚP HỆT**.

### §C5. V5 GIỮ LIVE — ĐỀ XUẤT (parent quyết)

- Bằng chứng: 13/13 kẹt + 5/5 kẹt mù + 0 FP trên 56 log sạch duy nhất (tăng 1 so với 205) + hồi quy 72/72. **Đề xuất: V5 GIỮ LIVE.** Không có bằng chứng nào chống lại V5 đợt này.

### §C6. Debroot / selfcheck

- Selfcheck #1 11:39:07Z + #2 13:09:17Z: libs 6/6 CÓ; gst-inspect 1.624 dòng; plugin 269 `.so`; libgst* 79; dpkg.log 1.510; cache 174; lists 37; gst-plugin-scanner VẮNG (lần 10, không phân biệt kẹt/pass — tiền lệ đợt 196/204/205).
- Balloon ~5,3 GB lúc selfcheck; max sampler 4.724.836 kB (73,3% trần).

## §E. CHECKLIST CHO AGGREGATE (đề xuất — parent/T10 quyết)

- **(a)** Harness 6/6 trên boot mới #140 (ứng viên, btime 11:13:26Z); O8 3/3 lần đầu; P4 harness 54/55 (chỉ N2a, lần thứ 10).
- **(b)** **FULL PASS KHÔNG CÓ** — harness 6/6 ✓ + yên #74 0/3 ✗ + O8 3/3 ✓ (chân O8 lần đầu PASS, nhưng chân yên gãy) → chuỗi GIỮ 0. **Lưu ý cho T10:** đừng viết "O8 không ai chạy" như đợt 205 — đợt này T8 đã chạy O8 3/3.
- **(j)** V5 GIỮ LIVE; 84l10 chuỗi 2 → 3; 86n2-P1 chuỗi 26 → 27 (cả 2 engine); B1 live sạch 1 → 2; B2 vùng mới sạch 2 → 3; B2 dữ kiện #18 (W1a 24 / W1b 21 / W1c 0 spike; auto-trigger 0 FIRE).
- **(m)** Yên #74 KHÔNG CÓ lượt hợp lệ (0/3 — att1 tickCost 93,0 ms + B2 vi phạm 24 spike; att2 85,0 ms + B2 vi phạm 21 spike; att3 B 5/5 ĐẠT nhưng tickCost 85,0 ms > 60); live-check #25 KHÔNG ĐẠT (chuỗi live ĐẠT GIỮ 0); P3' GIỮ 57 lượt; sổ md5 `290cd88c` không đổi. F-205-T4-1 chẩn đoán XONG — hold-guard/R3 KHÔNG phải nguyên nhân (F-206-T4-1).
- **(n)** 0 kẹt harness mới → cộng dồn GIỮ 33; boot #140 (ứng viên; (m) THÔ = 0, biên mỏng 0,282 s); run 216 SUCCEEDED → **CA #37 CÓ CAVEAT** (T7-206 F-206-T7-1: claimed bị viết lại sau reboot 11:13:26Z; tính từ claimed GỐC cf chỉ 9.522 s → KHÔNG phải CA — T10/parent quyết giữ hay bỏ; nếu bỏ, họ CA GIỮ 36); run 217 = run đợt 206 (dispatch +0,280 s, đúng giờ); lặng GIẢ 1.580,017 s KHÔNG tính OUTAGE mới (tổng lặng GIỮ 7.783,786 s, chỉ S12); cửa slot LÀNH — chuỗi lành 1 → 2 (đề xuất, T7-206); ENOSPC chuỗi 51 → 52 (T9-206 chưa đóng lúc T8 đóng — số mẫu đợt này xem LIMITS T9-206).
- **(p)** **T8 0 vi phạm.** W1 chồng lấn (theo T4-206, giao (p)-206): W1a 0 file + `b2-spikes.log` append ×24 (T9 daemon); W1b 0 file + append ×21 (T9 daemon); W1c 3 file theo mtime — `round206-t9/w1-check-mid.log` 12:44:53Z (T9 kiểm W1 trước mid probe) + `vite-lock-v2.log` 12:47:01Z + `vite.lock.queue/cooldown-t4` 12:47:01Z (T4 TỰ GHI — log RELEASED của LOCKV2 khi attempt3 trả lock, đúng giây cửa sổ đóng; không phải luồng khác). Parent quyết T9; T8 không vi phạm gì trong W1.
- **(q)** T8 đóng góp: 1 LIMITS này (scripts/logs/JSON O8 là bằng chứng trên đĩa tại `hidden_files/round206-t8/`, KHÔNG stage — tiền lệ 201–205; xem §9). T9-206 chưa đóng lúc T8 đóng — số mẫu đợt này (E-247/ENOSPC) xem LIMITS T9-206.

## §F. DIAG W2-SETUP — KHÔNG CHẠY (không có kẹt)

- Không kẹt nào trong 6 pha → `run-diag-84l10-w2setup-206t8.sh` / `build-84l10-w2setup-hb128.py` không cần chạy. Script giữ nguyên từ 205 (md5 `a890f6d6…` / `646e17ec…`).

## §5. CÂY LÚC ĐÓNG + MD5 SCRIPT 206T8

- Cây: `preview.tsx` ccaf93b2 (đổi 2 lần TRƯỚC attempt T4 đầu do P2-206 ship R3; 0 lần đổi trong lúc đo T4; KHÔNG ĐỔI trong lúc harness/O8); `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52.
- Script điều khiển pha md5 KHÔNG ĐỔI so với 197–205 (xem §C1). Script 206t8: check-fresh `e437a885`, diag-stall `3c4d0d5a`, extract `d7762b54`, wait-t4-t5 `4a853830`, run-webkit `b6ca3649`, run-chromium `69f3d6c6`, replay-1c `c01cbd09`, replay-f-fix `83d88286`, replay-wallclock `956e3120`, launch-test `2c268804`, w2setup `a890f6d6`, build-w2setup `646e17ec`, selfcheck `0a8f754e`, rebuild-fixtures `62b08efa`, verify-163 `ad99738c`, o8-driver `6d86d69d`, o8-s1-probe `453d1082` (55.280 B — vượt trần push, không đổi nội dung), rerun `2ea55a6f`, run-control-86n2-std `00c2899f`, run-pilot-86n2-hb128 `a8531ad0`, run-pilot-chromiumonly `529b5b1a`.
- Symlink `t8-diag-stall.sh` → `diag-stall-206t8.sh` ở cả 3 nơi (apps/web/scripts/, goals hidden_files/, round206-t8/) — đã kiểm bằng `readlink` lúc đóng.

## §6. DỌN DẸP + KIỂM CUỐI (extract-206t8.py, chạy 13:37:13Z)

- ps sót T8 (Xvfb :199 / MiniBrowser / WebKitWebProcess + clicktest T8): **0**; clicktest T8: 0. X11 files: 1 (`X193` — không phải của T8; :199 đã dọn).
- Lock `vite-lock-v2`: **TRỐNG** (không có lock); hàng đợi: 0 ticket + 86 cooldown.
- Boot lúc extract: `fc4892ae` | btime 1795864406 — **CÙNG boot đo**.
- T8 LIMITS đợt 205 = 33.773 B (dưới trần 37.768 B); LIMITS này target < 37.768 B (kiểm kích thước trước khi viết .done).
- **.done viết SAU KHI LIMITS đóng băng** — không sửa LIMITS sau .done (quy tắc đứng).

## §7. GIỚI HẠN (những gì T8 KHÔNG làm / KHÔNG biết)

- T8 không đo lại P1/P2/P3/P4 (đó là việc của các luồng P — xem LIMITS P1–P4-206). T8 chỉ xác minh harness/O8/V2/V4/V5/B1/B2.
- T8 không xác định số run/CA ngoài việc trích T7-206 (CA #37 có caveat — parent/T10 quyết).
- T9-206 chưa đóng lúc T8 đóng (~13:41Z) — số mẫu đợt này (E-247/ENOSPC) chưa có trong LIMITS này; xem LIMITS T9-206.
- gst-plugin-scanner VẮNG (lần 10) — không phân biệt kẹt/pass; không phải lỗi mới.
- Harness chạy trên 1 boot duy nhất (#140) — không có boot thứ 2 để đối chiếu (boot #139 đã kết thúc trước đợt).

## §8. LỖI MỚI + NỢ CŨ

- **F-206-T8-1 (lỗi của tôi, đã sửa trước khi kết luận):** B2 offline lần chạy đầu dùng `${spec##*:}` cắt timestamp thành "05Z" → check-fresh rơi về wallclock now, trigger giả trên 3 ca sạch; chạy lại đúng với `${spec#*:}`, file đúng đã ghi đè file sai. Log sai KHÔNG stage. Bài học: kiểm timestamp đã parse trước khi tin trigger.
- **F-206-T8-2 (quirk có sẵn, không ảnh hưởng):** `o8-driver-206t8.sh` copy fixture từ `repo-1/hidden_files/round87-o8` (không tồn tại) nên `cp` lặng lẽ thất bại; clicktest đọc fixture từ đường tuyệt đối `goals hidden_files/round87-o8/headed/` nên O8 vẫn 3/3. Sửa đường copy ở đợt 207 (đổi sang goals hidden_files) để khỏi đánh lừa người đọc log.
- **F-206-T8-3 (gate muộn, không phải lỗi T8):** T4 gate0 RAM < 1.024 MB tới 12:31:47Z (Chromium của P4 chiếm ~622 MB) → GATE-FOUND 13:08:34Z, harness bắt đầu 13:09:59Z. Hạn cờ ~14:00Z trễ nhẹ, vẫn trong hạn cứng.
- **F-206-T8-4 (cây đổi 2 lần trước harness):** `preview.tsx` 881dfad9 → 0656437c ~11:55Z → ccaf93b2 12:01:40Z (P2-206 ship R3). Cây ỔN ĐỊNH từ 12:01:40Z tới lúc đóng; harness/O8 chạy trên ccaf93b2 duy nhất.
- Nợ cũ đứng: 85m4 (38.737 B), 86n2-hb128 (43.653 B), 86n2-std (39.194 B), o8-s1-probe (55.280 B) vượt trần push 37.768 B — không đổi nội dung từ các đợt trước; push xử lý bằng ENABLE_PRIVSEP=0 (tiền lệ các đợt).

## §9. FILE ĐỔI + STAGE (paths NUL-delimited)

- Stage tại `~/workspace/repo-1-push/paths-loop/phase9-round206-t8-vite.txt`: **CHỈ `docs/PHASE9_ROUND206_T8_LIMITS.md`** — tiền lệ 5 đợt liên tiếp (201–205: paths file của T8 chỉ chứa LIMITS; aggregate 205 §(q) kiểm trên đĩa: T8 = 33.773 B, "KHÔNG có file mới nào vượt trần đợt này"). Scripts 206t8 + log/smoke + JSON O8 là bằng chứng trên đĩa tại `hidden_files/round206-t8/`, KHÔNG stage (không phải file repo; push chỉ lấy entry trong paths file).
- Không stage binary: `.png` trong o8-webkit/o8-chromium, `.mp4` copy trong o8-*/, `chrome-userdata/`, `__pycache__/`, `*-scratch/` — tất cả nằm ngoài paths file.
- T8 không đổi file nào ngoài `hidden_files/round206-t8/` + LIMITS này + paths file + `.done` (xem §6). Không sửa MEMORY.md, không sửa aggregate 204/205, không sửa LIMITS luồng khác.

## §V. XÁC MINH TRÍCH DẪN + QUÉT MẠO DANH (quét lúc đóng, ~13:38Z)

- **Quét 10/10 LIMITS đã đóng của đợt 206** (`docs/PHASE9_ROUND206_{P1,P2,P3,P4,T01,T2,T4,T56,T5,T7}_LIMITS.md`) với các mẫu `140c0a53` / `KHÔNG SẠCH` / `điền sẵn #20` / `57.310` / `qq204` / `lượt handoff 15:40`: **0 luồng trích bản giả làm thật.** Mọi lần nhắc `140c0a53` đều ở ngữ cảnh đính chính/bằng chứng, trích đúng aggregate 204 THẬT (53.362 B, md5 `9e93a3cc`, §14.2 SẠCH — lần sạch thứ mười):
  - P1, P2, T4: 0 lần nhắc — sạch.
  - P3: F-206-P3-1 đính chính LIMITS P3-205 §11 ghi sai (md5 140c0a53 là BẢN GIẢ).
  - P4: header + F-206-P4-1 đính chính LIMITS P4-205 §13 đảo ngược (57.310/140c0a53 là giả); kiểm chéo T01/T5/T56/P3/T2/T7 đều trích đúng.
  - T01: GAP §132/§133 đã sửa theo (r)-205 (5); `140c0a53` còn 1 lần duy nhất trong mục (15) đã sửa, trích nhãn bản giả có chủ đích; bản 0850Z trùng byte với aggregate thật (F-206-T01-2).
  - T2: header trích đúng thật; F-206-T2-2 đính chính LIMITS T2-205 header ghi sai.
  - T56: header trích đúng thật; F-206-T56-0 đính chính header watcher-205 ghi sai.
  - T5, T7: trích đúng cả hai aggregate thật, ghi rõ bản giả đã cách ly.
  - `qq204` / `lượt handoff 15:40`: 0 lần nhắc trong mọi LIMITS 206 (không có khẳng định sai nào cần đính chính).
- **Trích dẫn sai còn lại đều ở đợt 205** (P3-205 §11, P4-205 §13, T2-205 header, watcher-205 header) — các luồng 206 đã tự đính chính (F-206-P3-1, F-206-P4-1, F-206-T2-2, F-206-T56-0). Đợt 205 có ít nhất 4 luồng trích sai aggregate 204 (P4-206 §V).
- **Quét mạo danh lúc đóng (~13:38Z):** `/tmp` KHÔNG có script giả mạo parent (`count-206-parent*`, `qq206*`, `z206*` — 0 file); KHÔNG có thư mục `round206-fabricated-*`; build-loop-log KHÔNG có mục "ĐÓNG HẲN 206" giả mạo. Aggregate 205 vẫn 74.724 B md5 `ba445baa` (mtime 11:23:58Z); aggregate 204 vẫn 53.362 B md5 `9e93a3cc` (mtime 11:20:59Z) — KHÔNG ĐỔI lúc T8 đóng.
- **MEMORY.md demote 11:48 UTC:** 3 mục Đợt 202/203/204 bị gỡ khỏi MEMORY.md lúc 11:48 UTC (run `sirun_5b0a5723328248698a83cc82d08f481b`); toàn văn bảo toàn tại nhật ký ngày `~/memory/2026-11-28.md` dòng 320 ("## Demoted from MEMORY.md (11:48 UTC…)"). Đây là demote hợp lệ của memory system (cùng mẫu: Đợt 200 demoted 20:36 UTC 27/11; Đợt 201 demoted 05:35 UTC; Đợt 202/203 demoted 09:48 UTC) — KHÔNG phải tamper; parent đã kiểm trực tiếp (nhật ký ngày dòng 337). T8 KHÔNG sửa MEMORY.md. MEMORY.md lúc đóng: 13.826 B, md5 `54bd2198`, chỉ còn mục Đợt 205 — đúng sau demote. T7-206 ghi nhận cùng sự việc ở F-206-T7-5 (~12:29Z).
- T9-206 chưa đóng lúc T8 đóng — §V này quét 10/12 LIMITS; T9 + T10 sẽ được T10-206 quét lại đủ 12/12 khi đóng aggregate.
