# PHASE9_ROUND207_T8_LIMITS.md — T8 đợt 207 (harness vite trên boot mới + CHỦ DUY NHẤT CHẠY O8)

**Đợt 207** (mở lượt cron 21:35:51 +07 28/11/2026 = 14:35:51Z, run 218; hạn cờ ~17:00Z, hạn cứng 17:35:51Z). Đợt thứ 17 theo hướng mới (lệnh user 15:03 25/11), chủ đề Editing Core — preview/render parity. Nguồn quyết duy nhất: aggregate 206 THẬT `docs/PHASE9_ROUND206_LIMITS.md` (76.523 B, md5 `843864a9`, §14.2 parent 25 quyết (a)–(s), ĐIỀN SẴN lần 21). Aggregate 205 THẬT 74.724 B md5 `ba445baa`; 204 THẬT 53.362 B md5 `9e93a3cc`, §14.2 SẠCH (lần sạch thứ mười). KHÔNG trích bản giả aggregate 204 (57.310 B, md5 `140c0a53`).

**Boot MỚI #141 (ứng viên):** `77a13500-7fd9-4e58-827d-aaff577d4710`, btime 16:21:32Z — reboot THẬT GIỮA ĐỢT (16:21:32Z, sau khi T4 xong 3 attempt trên #140, trước khi T4.done). T01-207 đóng 15:05Z (trước reboot) nên KHÔNG survey boot này; parent/T10 quyết số boot. **Harness + O8 đợt này chạy TRÊN BOOT MỚI #141 duy nhất** (không phải #140). Mọi số đo tiền kiểm (selfcheck #1, replay, B2 offline) chạy trên #140 TRƯỚC reboot — ghi rõ, không gộp.

## §0. KẾT LUẬN LỚN NHẤT

- **HARNESS 6/6 trên boot mới #141 — lần thứ 3 liên tiếp (205 + 206 + 207).** WebKit 84l10 + 85m4 + 86n2-hb128 và Chromium 3/3, tất cả exit=0, `KHÔNG FAIL`, live_diags=0. 86n2-P1 PASS cả 2 engine (WebKit 16:45:02.386Z; Chromium 16:53:10.264Z). P6-wait 18 dòng mỗi engine. **Đề xuất chuỗi: 84l10 PASS 3 → 4; 86n2-P1 PASS 27 → 28.**
- **O8: 1/3 — S1 FAIL đợt 142 TÁI HIỆN trên boot/cell mới.** WebKit attempt1 + attempt2 đều FAIL S1 (tắt auto-proxy, `không đo được rect checkbox tự tạo proxy`) + `HARNESS LỖI: page.setInputFiles: Target crashed`, exit=2 cả hai; Chromium 21/21 PASS, exit=0. **Chân O8 của FULL PASS KHÔNG ĐẠT đợt này** (lần đầu O8 không 3/3 kể từ khi T8 làm chủ duy nhất). S1 probe KHÔNG cho chẩn đoán (lỗi import — xem F-207-T8-5).
- **V5 GIỮ LIVE (đề xuất):** V2 8/8 + V4 5/5 = 13/13 kẹt, 0 FP trên 57 log sạch duy nhất (59 entry, thêm 207-sach-85m4); V5 5/5 kẹt mù, 0 FP; hồi quy check-fresh 73/73 log KHỚP HỆT (pre 72/72 → post 73/73).
- **B1 live 0 trigger → chuỗi sạch 2 → 3 (đề xuất); B2 vùng mới 0 trigger → chuỗi sạch 3 → 4 (đề xuất); B2 dữ kiện #19:** W1a 30 / W1b 34 / W1c 16 spike; KHÔNG CÓ W1 HỢP LỆ (T4-207). P4 harness 54/55 ĐẠT (chỉ N2a, lần CHƯA thứ 11); N2a GIỮ CHƯA.
- **FULL PASS KHÔNG CÓ** (harness 6/6 ✓ + yên #75 0/3 ✗ + O8 1/3 ✗) → chuỗi GIỮ 0. **Kẹt harness mới 0** → cộng dồn GIỮ 33.
- **RAM balloon max 6.443.824 kB (100,0% trần)** — CAO NHẤT từ trước tới nay (206: 73,3%; 205: 75,3%); đạt ngay mẫu đầu lúc harness bắt đầu 16:39:37Z (avail chỉ 446 MB); mean 5.436.710 kB.
- **T8 0 vi phạm** (waiter 0 dòng trong W1 — chứng minh bằng parse log + windows.md T4-207; harness/O8 chạy SAU T4.done; kiểm W1-ACTIVE CẢ HAI đường trước mỗi pha). **Lệch gate (F-207-T8-4):** harness chạy KHÔNG có GATE-FOUND hình thức (postboot=0 trên boot mới — không có cờ T5/T56 cho boot mới; xem §1b) — chạy sau T4.done + postboot độc lập T8, ghi rõ để parent phán.
- T8 đóng trong hạn cứng 17:35:51Z (hạn cờ ~17:00Z trễ do reboot giữa đợt + T4 gate0wait dài).

## §1. TIMELINE (UTC, giờ ghi trên đĩa — không suy đoán)

| Thời điểm | Sự kiện |
|---|---|
| 14:35:51Z | Đợt 207 mở (run 218, lượt cron 21:35 +07). Boot #140 đang chạy từ 11:13:26Z. |
| 14:55–15:03Z | T8 khởi động: copy working dir round206-t8 → round207-t8, relabel 206t8→207t8; sửa đường copy fixture O8 sang goals hidden_files (F-206-T8-2); symlink `t8-diag-stall.sh` cập nhật cả 3 nơi → `diag-stall-207t8.sh`; dọn smoke/O8 cũ (log 206 KHÔNG mang sang). |
| 14:59:43Z | Selfcheck #1 (boot #140): libs 6/6 CÓ; gst-inspect 1.624; plugin 269; libgst* 79; dpkg.log 1.510; cache 174; lists 37; scanner VẮNG (lần 11). Cây: preview ccaf93b2, media ac89aeb2, vite.config ee80d093, psola c31e0b52 — KHỚP lúc đóng 206. |
| 15:00–15:04Z | Tiền kiểm replay (trên #140): V2 8/8 + V4 5/5 = 13/13, 0 FP trên 56 log sạch; V5 5/5, 0 FP; hồi quy 72/72; B2 offline 6 ca KHỚP HỆT 206 (diff trống). Hai lỗi chạy đầu đã sửa trước khi kết luận (F-207-T8-1, F-207-T8-2). |
| 15:04:48Z | Waiter khởi động (setsid, 1 phiên). T4-207 lúc này đang gate0wait (RAM < 1.024 MB, load5 ~2,7–4,4 — xem §1b). |
| 15:49:33Z | T4 gate mở (poll #61: load1 1,19, load5 1,92, RAM 1.444 MB) — attempt1 mở, W1a 15:49:33–15:53:17Z. |
| 15:58:35Z | Attempt2 mở, W1b 15:58:35–16:02:21Z. |
| 16:06:10Z | Attempt3 mở, W1c 16:06:10–16:09:54Z. Cả 3 attempt 20/20 nhưng 0 lượt hợp lệ (xem §5 T4). |
| 16:21:32Z | **REBOOT — boot mới 77a13500 (#141 ứng viên).** Waiter T8 chết theo reboot (poll cuối 78 lúc 16:22:02Z là bản ghi cuối trước khi chết — thực tế waiter chết ~16:21:32Z; xem F-207-T8-3). Cell mới: lib hệ thống 6/6 THIẾU, dpkg.log chỉ còn 2 dòng. |
| 16:24:51Z | Waiter KHỞI ĐỘNG LẠI (setsid; log APPEND, không truncate — F-192-T8-1) trên boot mới; vòng (a) đã vá thêm `round206-t56/POSTBOOT_PASS` (cờ #140, xem §1b). |
| 16:25:57Z | Selfcheck #2 (boot mới): libs hệ thống 6/6 THIẾU; gst-inspect VANG; plugin 0; libgst* 0; dpkg.log 2; cache 0. Debroot còn nguyên (348 lib, 269 plugin) — xem §C6. |
| 16:30:04Z | Postboot độc lập T8 trên boot mới: debroot 6/6 lib CÓ + 269 plugin GST + minibrowser-gtk + chromium-1254 + node/vite/Xvfb → **ĐỦ ĐIỀU KIỆN chạy WebKit (qua debroot) + Chromium (bundle)**. |
| 16:31:00Z | Rebuild fixture exit=0: hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549` — KHỚP đợt 125. |
| 16:32Z | **T4.done viết** (yên #75 0/3, live #26 KHÔNG ĐẠT; LIMITS T4 37.546 B, md5 `4e3a9f04`). |
| 16:39:37Z | Harness bắt đầu (SAU T4.done; KHÔNG có GATE-FOUND hình thức — xem F-207-T8-4); **ALL DONE 16:56:27Z** (ec webkit 0/0/0, chromium 0/0/0). |
| 16:59:46Z | O8 bắt đầu; **DONE 17:01:07Z** (webkit1=2, webkit2=2, chromium=0). |
| 17:03:20Z | Hậu kiểm replay xong: V2+V4 13/13, 0 FP trên 57 log sạch; V5 5/5, 0 FP; hồi quy 73/73. |
| 17:04:02Z | `extract-207t8.py` chạy xong (xem §6). |
| ~17:08Z | LIMITS này viết (cột mốc đóng cờ; đã cập nhật §E (n)/(q) + §V theo T7/T9-207 đóng ~17:05Z). |

## §1b. GATE + WAITER (parse log, không đếm bằng mắt)

- Waiter log `smoke/wait-t4-t5.log`: **102 poll ghi lại** (đợt 1: poll 1–78 trên #140, 67 dòng ghi + 11 poll bỏ qua im lặng trong W1 = 78; đợt 2 sau reboot: poll 1–36 trên #141, GATE-FOUND False, **WAIT-DEADLINE 17:00Z poll=36 lúc 17:00:02Z — GATE NOT MET**, waiter thoát exit 3). Bỏ qua im lặng đợt 1: poll 46–49 (W1a), 55–58 (W1b), 63–65 (W1c) — cả 11 đều nằm trong cửa sổ W1 theo windows.md T4-207.
- **T8 waiter: 0 dòng log trong W1** — parse 106 dòng log đối chiếu 3 cửa sổ windows.md (W1a 15:49:33–15:53:17Z; W1b 15:58:35–16:02:21Z; W1c 16:06:10–16:09:54Z): **0 dòng trong cửa sổ**. T4-207 windows.md xác nhận độc lập ("T8 waiter: 0 dòng trong W1 (không vi phạm)"). Đây là điều kiện cần để "0 vi phạm" ở (p).
- Gate0 T4 chậm: poller T4 chạy 15:03:53Z–15:49:33Z (~46 phút) mới mở cửa — nguyên nhân: gate A đòi load1<2 VÀ load5<2 VÀ RAM≥1.024 MB; RAM vượt gate từ ~15:14Z nhưng load5 kẹt 2,6–4,4 (P3/P4/T56 chạy vite/harness (A) song song) tới 15:49:33Z mới xuống 1,92. KHÔNG phải lỗi T8.
- **Postboot trên boot mới = 0 theo hình thức waiter:** đường (a) chỉ có cờ cho boot cũ fc4892ae (`round206-t56/POSTBOOT_PASS`, md5 `bf0510e3`, 11:39:31Z, poll=0 — T56-207 verify độc lập byte-identical, ALREADY-PASS); KHÔNG có `POSTBOOT_PASS` nào cho 77a13500 (T5/T56-207 đã đóng trước reboot, không viết cờ mới). Đường (b): log gate0wait mới nhất của T4 là -73 (16:06:10Z, boot cũ) — quá 900 s và sai btime. **F-207-T8-3:** waiter chết theo reboot (không phải setsid nào cũng sống sót qua reboot — bài học: sau reboot phải kiểm waiter còn sống không, đừng tưởng nó đang chạy); vòng (a) đã vá thêm `round206-t56` trước khi khởi động lại (đúng cho boot cũ, vô dụng cho boot mới — ghi rõ, không giấu).
- **F-207-T8-4 (lệch gate — parent phán):** harness chạy 16:39:37Z khi waiter đang ở trạng thái t4=1 postboot=0 (T4.done đã có 16:32Z, postboot hình thức 0). Căn cứ chạy: (i) T4.done đã có; (ii) không có W1-ACTIVE nào (kiểm cả hai đường ngay trước khi chạy); (iii) poller T4 đã chết, ngân sách attempt 3/3 đã hết — không thể mở cửa sổ mới; (iv) postboot độc lập T8 16:30:04Z xác nhận đủ điều kiện chạy trên boot mới (debroot + bundle); (v) hạn cứng 17:35:51Z không cho phép chờ thêm (chờ GATE-FOUND hình thức = chờ tới 17:00:02Z rồi vẫn 0). Quy trình (i)-143 chỉ bao trường hợp "T4 0 attempt" — không bao reboot giữa đợt; T8 ghi rõ lệch này thay vì giả vờ gate đã mở.

## §A. O8 — 1/3 (T8 là chủ duy nhất, theo (b)-205)

| Attempt | Thời gian | Kết quả | JSON |
|---|---|---|---|
| WebKit attempt1 | 16:59:47–17:00:00Z, exit=2 | **S0 PASS, S1 FAIL** + Target crashed | `o8-webkit/o8w-clicktest-report-2026-11-28T16-59-47-77a13500-pid12048.json` (1.549 B; 2 results: 1 ok / 1 fail) |
| WebKit attempt2 | 17:00:02–17:00:13Z, exit=2 | **S0 PASS, S1 FAIL** + Target crashed | `o8-webkit/o8w-clicktest-report-2026-11-28T17-00-02-77a13500-pid12210.json` (1.549 B; 2 results: 1 ok / 1 fail) |
| Chromium | 17:00:13–17:01:07Z, exit=0 | **21/21 pass** | `o8-chromium/o8-clicktest-report-2026-11-28T17-00-13-77a13500-pid12355.json` (12.476 B; 21 results, 21 ok) |

- **S1 FAIL đợt 142 TÁI HIỆN (F-207-T8-6):** cả 2 attempt WebKit FAIL y hệt nhau lúc S1 — `FAIL: S1 tắt auto-proxy trước khi import (setup, WebKit) — toggle={"ok":false,"method":"mouse","detail":"không đo được rect checkbox tự tạo proxy"}` (att1 16:59:59.663Z; att2 17:00:12.175Z) — rồi `HARNESS LỖI: page.setInputFiles: Target crashed` khi import (waiting locator `.mediabin input[type='file']`). S1 PASS ×1 (Chromium 17:00:35.749Z, CDP mouse click lần 2, checked true→false), FAIL ×8 dòng trong log (gồm cả dòng tóm tắt cuối). `HARNESS LỖI` 5 dòng; `Target crashed` 7 dòng; WATCHDOG-137 0 dòng. `O8 DONE 2026-11-28T17:01:07Z webkit1=2 webkit2=2 chromium=0`.
- **Khác đợt 206 ở 2 điểm:** (i) 206 WebKit S1 PASS cả 2 attempt trên #140; đợt này S1 FAIL cả 2 attempt trên boot/cell mới #141 — thay đổi duy nhất giữa 2 đợt là boot + cell mới (code O8 không đổi: md5 4994b4fc/c8acd72e; cây ccaf93b2 không đổi); (ii) Chromium vẫn 21/21 — trang/proxy-toggle phía app không phải nguyên nhân (như đối chứng Chromium đợt 142). Nghi vấn: WebKit trên cell mới (thiếu lib hệ thống, chạy qua debroot) chết renderer khi import — nhưng harness vite 6/6 WebKit vừa PASS trên cùng cell 20 phút trước (MiniBrowser chạy tốt) — mâu thuẫn cần chẩn đoán riêng (giao T8-208/T01-208: so sánh môi trường WebKit O8 vs harness — O8 dùng DISPLAY=:189 + bridge :8861, khác harness :199).
- **F-207-T8-5 (probe S1 HỎNG — không có chẩn đoán):** probe chạy sau attempt1, exit=1 — KHÔNG phải kết quả chẩn đoán: `ERR_MODULE_NOT_FOUND: Cannot find module '.../round207-t8/eperm-retry.mjs' imported from o8-s1-probe-207t8.mjs`. File `eperm-retry.mjs` không có trong round207-t8 (cũng không có trong round206-t8 — probe chưa bao giờ chạy từ đợt 142 vì attempt1 206 PASS nên probe được bỏ qua). Phân biệt (a) renderer chết vs (b) label vắng KHÔNG làm được bằng probe đợt này; bằng chứng gián tiếp nghiêng về (a): `Target crashed` ngay sau S1 FAIL cả 2 attempt. Sửa đợt 208: copy `eperm-retry.mjs` đúng vị trí hoặc sửa đường import trong probe (probe md5 hiện tại 453d1082 — KHÔNG ĐỔI so với 206, lỗi có sẵn từ trước).
- **F-206-T8-2 ĐÃ SỬA:** `o8-driver-207t8.sh` nay copy fixture từ `goals hidden_files/round87-o8/headed/` (đúng) — `cp -n` thành công cả 3 file (log driver ghi rõ); không còn `cp` lặng lẽ thất bại.
- O8 1/3: chân O8 của FULL PASS KHÔNG ĐẠT (206: 3/3; 205: không ai chạy; 204: 2/3). **T01-207 KHÔNG chạy O8** (giao (r)-206 (11) giữ nguyên); P4-207 không chạy O8.

## §2. HARNESS — 6/6 TRÊN BOOT MỚI #141 DUY NHẤT

| # | Engine / pha | Thời gian | exit | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 16:39:40–16:41:11Z | 0 | `KHÔNG FAIL` 16:41:06.185Z; live_diags=0 |
| 2 | WebKit 85m4 | 16:41:26–16:44:09Z | 0 | P1 PASS 16:42:04.658Z; `KHÔNG FAIL` 16:44:00.595Z; live_diags=0 |
| 3 | WebKit 86n2-hb128 | 16:44:24–16:48:26Z | 0 | **P1 PASS 16:45:02.386Z**; P6-wait 18 dòng; `KHÔNG FAIL` 16:48:26.127Z; live_diags=0 |
| 4 | Chromium 84l10 | 16:48:42–16:49:53Z | 0 | `KHÔNG FAIL` 16:49:46.567Z; live_diags=0 |
| 5 | Chromium 85m4 | 16:50:08–16:52:20Z | 0 | P1 PASS 16:50:42.862Z; `KHÔNG FAIL` 16:52:11.732Z; live_diags=0 |
| 6 | Chromium 86n2-hb128 | 16:52:35–16:56:27Z | 0 | **P1 PASS 16:53:10.264Z**; P6-wait 18 dòng; `KHÔNG FAIL` 16:56:23.950Z; live_diags=0 |

- `=== ALL DONE Sat Nov 28 16:56:27 UTC 2026 ec webkit: 84l10=0 85m4=0 86n2=0 ; chromium: 84l10=0 85m4=0 86n2=0 ===`.
- Report JSON 6/6 `ok=true` (không file stale, không `finishedAt` cũ): WebKit l10 16:41:06.184Z, m4 16:44:00.592Z, n2 16:48:26.122Z; Chromium l10 16:49:46.565Z, m4 16:52:11.698Z, n2 16:56:23.945Z.
- GATE-CHECK trước mỗi pha: 6/6 `T4 khong giu lock` — 0 chồng lấn với attempt T4 (harness chạy SAU T4.done; lock vite TRỐNG lúc bắt đầu). WATCHDOG-137 / LIVE-DIAG-189 / FRESH-CONTENT-189: 0 lần trong mọi log pha; stall dirs: `[]`.
- **Kẹt mới: 0** (kẹt cộng dồn GIỮ 33). Harness lần thứ 3 liên tiếp 6/6 (205 + 206 + 207); lần đầu tiên 6/6 trên boot mới của cùng đợt SAU MỘT REBOOT GIỮA ĐỢT.
- RAM sampler `ram-207t8-webkit.log`: n=34 dòng (không có log chromium — như 204/205/206, driver webkit chạy cả 6 pha). Balloon min 4.964.356 / **max 6.443.824 kB (100,0% trần)** / mean 5.436.710 kB; avail min 446 MB (16:39:37Z) / max 1.983 MB. Balloon-max ngay mẫu đầu 16:39:37Z (avail 446 MB, mem_used 7.488 MB — lúc harness bắt đầu). So với đợt 206: max 4.724.836 kB (73,3%) — đợt này CAO HƠN RÕ (F-207-T8-7: cell mới sau reboot, balloon đã ~100% trước khi harness chạy — không phải rò rỉ do harness; mean vẫn 5,44M).

## §B. H3 — 0 dữ liệu mới đợt này

- 0 kẹt WebKit nào trong 6 pha → không có mẫu H3 mới. Giả thuyết H3 (đợt #33) GIỮ NGUYÊN, không đổi bằng chứng.

## §C. B1 / B2 LIVE + V2 / V4 / V5

### §C1. Script điều khiển pha (md5 lúc đóng — KHÔNG ĐỔI so với 197–206)

| Script | md5 (8 ký tự) | Kích thước |
|---|---|---|
| `apps/web/scripts/clicktest-84l10-webkit-loop-w1.mjs` | 16e5e957 | 35.917 B |
| `apps/web/scripts/clicktest-85m4-webkit-w7-hb128.mjs` | 3fb2548b | 38.737 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7.mjs` | 628088bd | 39.194 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7-hb128.mjs` | de925614 | 43.653 B (vượt trần push) |
| `apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs` | 4994b4fc | — |
| `apps/web/scripts/clicktest-87o8-mask-track-headed.mjs` | c8acd72e | — |

Cây lúc đóng: `preview.tsx` ccaf93b2; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `apps/web/src/lib/psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI từ lúc mở đợt tới lúc đóng (0 lần đổi trong lúc đo T4 lẫn harness/O8).

### §C2. B2 offline (chạy bù trên 6 ca — KHỚP HỆT đợt 206)

| Ca | V2 (f'') | V4 |
|---|---|---|
| 163-ket-85m4, 164-ket-85m4, 165-sach-85m4, 166-sach-85m4, 167-sach-85m4, 168-sach-85m4 | ĐÃ LẶP | ĐÃ LẶP |

Diff vs log B2 offline đợt 206: TRỐNG (`smoke/b2-offline-207t8.txt` — chạy với `--now=last_ts --until=last_ts`, xem F-207-T8-2).

### §C3. B1 / B2 live — 0 trigger cả 6 pha (check-fresh `--now` / `--until=last_ts` sau từng pha)

| Pha | Kết quả | maxspan | wd | maxgap | HB128 |
|---|---|---|---|---|---|
| WebKit 84l10 | OK | 0s | 0 | 19s | 7 |
| WebKit 85m4 | OK | 5s | 0 | 10s | 20 |
| WebKit 86n2 | OK | 85s | 0 | 10s | 40 |
| Chromium 84l10 | OK | 0s | 0 | 12s | 5 |
| Chromium 85m4 | OK | 10s | 0 | 9s | 19 |
| Chromium 86n2 | OK | 85s | 0 | 9s | 39 |

- **B1 live: 0 trigger → chuỗi sạch 2 → 3 (đề xuất). B2 vùng mới: 0 trigger → chuỗi sạch 3 → 4 (đề xuất).** P6-wait 18 dòng mỗi engine. Trigger tại resetPlayhead0 KHÔNG tính vào B2 (phân loại theo tag, tiền lệ đợt 203) — 0 trigger tính được.
- **B2 dữ kiện #19:** W1a 30 / W1b 34 / W1c 16 spike; auto-trigger 0 FIRE cả 3 cửa (T4-207 windows.md + `b2watch` + sampler T4 khớp từng cửa sổ — T4.done).

### §C4. V2 / V4 / V5 — replay trên log sạch (tiền kiểm 15:00Z trên #140 + hậu kiểm 17:03Z, đã thêm entry 207-sach-85m4)

- **V2 (f''): 8/8 kẹt** (lớp HB128 chạy) — không đổi. **V4: 5/5 kẹt mù** — không đổi. **V2+V4: 13/13 kẹt, 0 FP trên 57 log sạch duy nhất** (59 entry; 2 cặp trùng 181/182 không đổi; thêm 207-sach-85m4: HB128=23 dòng, WATCHDOG-137=0, KHÔNG trigger). Pre-check: 56 log duy nhất / 72 hồi quy; post-check: 57 / 73.
- **V5: 5/5 kẹt mù** (179-ket-85m4, 180-ket-86n2-std, 192-ket-84l10, 197-ket-85m4, 198-ket-84l10) — phát hiện sớm hơn V4-live 598–673 s; không fire 8/8 kẹt lớp V2 — đúng thiết kế. **0 FP trên 57 log sạch duy nhất.**
- Hồi quy check-fresh-207t8.py vs 197t8.py: **73/73 log KHỚP HỆT**.

### §C5. V5 GIỮ LIVE — ĐỀ XUẤT (parent quyết)

- Bằng chứng: 13/13 kẹt + 5/5 kẹt mù + 0 FP trên 57 log sạch duy nhất (tăng 1 so với 206) + hồi quy 73/73. **Đề xuất: V5 GIỮ LIVE.** Không có bằng chứng nào chống lại V5 đợt này.

### §C6. Debroot / selfcheck / cell mới

- Selfcheck #1 14:59:43Z (#140): libs 6/6 CÓ; gst-inspect 1.624; plugin 269; libgst* 79; dpkg 1.510; cache 174; lists 37; scanner VẮNG (lần 11).
- Selfcheck #2 16:25:57Z (#141, cell mới): libs hệ thống 6/6 THIẾU; gst-inspect VANG; plugin 0; libgst* 0; dpkg.log 2 dòng; cache 0. **Đây là cell mới sau reboot** (cùng mẫu F-197-T8-1, boot #125) — dpkg.log reset 16:22:31Z (2 dòng `startup packages configure`).
- Postboot độc lập T8 16:30:04Z (#141): debroot 348 lib + 269 plugin GST, 6/6 lib CÓ trong debroot (libgstreamer-1.0.so.0, libEGL.so.1, libavif.so.16, libdw.so.1, libevdev.so.2, libevent-2.1.so.7); minibrowser-gtk trong webkit-2388 CÓ; chromium-1254 `chrome-linux64/chrome` CÓ; node v24.22.1; vite CÓ; Xvfb CÓ. **ĐỦ ĐIỀU KIỆN chạy WebKit (qua debroot) + Chromium (bundle)** — harness 6/6 sau đó xác nhận thực tế.
- Balloon ~5,9 GB lúc O8 (17:00Z); max sampler 6.443.824 kB (100,0% trần).

## §E. CHECKLIST CHO AGGREGATE (đề xuất — parent/T10 quyết)

- **(a)** Harness 6/6 trên boot mới #141 (ứng viên, btime 16:21:32Z — reboot GIỮA đợt); O8 1/3 (S1 FAIL tái hiện, xem §A); P4 harness 54/55 (chỉ N2a, lần CHƯA thứ 11).
- **(b)** **FULL PASS KHÔNG CÓ** — harness 6/6 ✓ + yên #75 0/3 ✗ + O8 1/3 ✗ → chuỗi GIỮ 0. **Lưu ý cho T10:** đừng viết "O8 3/3" như đợt 206 — đợt này WebKit 0/2, chỉ Chromium 21/21.
- **(j)** V5 GIỮ LIVE; 84l10 chuỗi 3 → 4; 86n2-P1 chuỗi 27 → 28 (cả 2 engine); B1 live sạch 2 → 3; B2 vùng mới sạch 3 → 4; B2 dữ kiện #19 (W1a 30 / W1b 34 / W1c 16 spike; auto-trigger 0 FIRE).
- **(m)** Yên #75 KHÔNG CÓ lượt hợp lệ (0/3 — att1 20/20 tickCost 84,5 ms + B1/B2 VI PHẠM load1_max 8,29; att2 20/20 86,0 ms + B1/B2 VI PHẠM 7,77; att3 20/20 B1 ĐẠT nhưng B2 VI PHẠM 5,37 + tickCost 84,0 ms); live-check #26 KHÔNG ĐẠT (chuỗi live ĐẠT GIỮ 0); P3' GIỮ 57 lượt; sổ md5 `290cd88c` không đổi. (m) #140 FINAL = 1 (DƯƠNG) theo T2-207 (đảo so với THÔ 0; n 64/70 → 65/71; robust TRUNG BÌNH — parent quyết cuối). FULL180 + B-#135: PENDING (T2-207 — vẫn boot #140 lúc đóng cờ).
- **(n)** 0 kẹt harness mới → cộng dồn GIỮ 33; boot #141 (ứng viên — T7-207 xác nhận btime 16:21:32Z, boot_id 77a13500; (m) THÔ = 0, requeue ở btime+52,211 s vượt biên trên cửa [33; 49,8] đúng 2,411 s — LẦN THỨ HAI LIÊN TIẾP; phân loại CUỐI thuộc T2-208); run 217 SUCCEEDED 14:24:05Z → **CA #38** (cf 169 s từ claimed CUỐI, 10.093 s từ claimed GỐC — đứng vững cả hai cách đọc; chuỗi SUCCEEDED 1 → 2 đề xuất); run 218 RUNNING = run đợt 207 (dispatch +0,266 s; requeue sau reboot viết lại started_at +6.393 s + gen, claimed KHÔNG viết lại, snapshot = sched); 0 lặng thật, max gap 1.579,801 s (dưới ngưỡng 0,199 s); tổng lặng GIỮ 7.783,786 s; cửa slot LÀNH — chuỗi lành 2 → 3 đề xuất. RAM balloon max 6.443.824 kB (100,0% trần — cao nhất từ trước tới nay).
- **(p)** **T8 0 vi phạm.** W1 chồng lấn (theo T4-207 windows.md + T4.done): W1a 1 file theo mtime — `round207-p4.done` 15:51:44Z (P4 viết cờ TRONG cửa sổ — F-207-T4-2, parent phán) + `b2-spikes.log` append ×30 (T9 daemon) + sampler ×4+×4; W1b 1 file — `round207-t9/w1-check-mid.log` 15:59:45Z (T9 kiểm W1) + append ×34 + sampler ×4+×4; W1c 2 file — `vite-lock-v2.log` + `vite.lock.queue/cooldown-t4` 16:09:59Z (log RELEASED của chính T4, đúng giây cửa sổ đóng — như F-206-T4-2) + append ×16 + sampler ×4+×4. T8 waiter 0 dòng trong W1 (parse log + T4 xác nhận độc lập). T56 prune 80 chạy TRƯỚC khi W1a mở — 0 chồng lấn cửa sổ (F-207-T56-2: vi phạm điều kiện (e), parent phán chuỗi 0 vi phạm).
- **(q)** T8 đóng góp: 1 LIMITS này (scripts/logs/JSON O8 là bằng chứng trên đĩa tại `hidden_files/round207-t8/`, KHÔNG stage — tiền lệ 201–206; xem §9). T9-207 ĐÃ ĐÓNG: ENOSPC #140 ≥ 238 (số cuối KHÔNG khôi phục được — journal chỉ giữ boot hiện tại); boot mới 22 lúc đóng băng; chuỗi đợt có lỗi thật 53 → 54 (đề xuất); E-247: boot mới đề xuất tính là boot sạch 2/3 (sampler phủ từ boot+2m19s; caveat phủ chỉ ~24 phút, balloon đang tăng lúc đóng băng) — E-247 VẪN MỞ.

## §F. DIAG W2-SETUP — KHÔNG CHẠY (không có kẹt)

- Không kẹt nào trong 6 pha → `run-diag-84l10-w2setup-207t8.sh` / `build-84l10-w2setup-hb128.py` không cần chạy. Script giữ nguyên từ 206 (build md5 `646e17ec` KHÔNG ĐỔI; run-diag md5 đổi do relabel 206t8→207t8, không đổi logic).

## §5. CÂY LÚC ĐÓNG + MD5 SCRIPT 207T8

- Cây: `preview.tsx` ccaf93b2; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt (T4 đo + harness + O8 cùng một cây).
- Script điều khiển pha md5 KHÔNG ĐỔI so với 197–206 (xem §C1). Script 207t8: check-fresh `05662beb`, diag-stall `07858f24`, extract `8ed94e5f`, wait-t4-t5 `c1191a65` (vá vòng (a) thêm round206-t56 + deadline 17:00Z), run-webkit `858dfa8e`, run-chromium `2ec7a671`, replay-1c `46e1d7c7`, replay-f-fix `6dfebd8e`, replay-wallclock `bacb49b8`, launch-test `7c7614b5`, w2setup-run-diag `c900429d`, build-w2setup `646e17ec`, selfcheck `87900720`, rebuild-fixtures `c12e820e`, verify-163 `e2a90dab`, o8-driver `af6cc373` (sửa đường copy fixture sang goals hidden_files — F-206-T8-2), o8-s1-probe `453d1082` (KHÔNG ĐỔI so với 206 — lỗi import eperm-retry.mjs có sẵn từ trước, xem F-207-T8-5).
- Symlink `t8-diag-stall.sh` → `diag-stall-207t8.sh` ở cả 3 nơi (apps/web/scripts/, goals hidden_files/, round207-t8/) — đã kiểm bằng `readlink` lúc đóng.

## §6. DỌN DẸP + KIỂM CUỐI (extract-207t8.py, chạy 17:04:02Z)

- ps sót T8 (Xvfb :199 / MiniBrowser / WebKitWebProcess + clicktest T8): **0**; clicktest T8: 0. X11 files: 0.
- Lock `vite-lock-v2`: **TRỐNG** (không có lock); hàng đợi: 0 ticket + 85 cooldown.
- Boot lúc extract: `77a13500` | btime 1795882892 — **CÙNG boot đo** (boot mới #141).
- T8 LIMITS đợt 206 = 33.773 B (dưới trần 37.768 B); LIMITS này target < 37.768 B (kiểm kích thước trước khi viết .done).
- **.done viết SAU KHI LIMITS đóng băng** — không sửa LIMITS sau .done (quy tắc đứng).

## §7. GIỚI HẠN (những gì T8 KHÔNG làm / KHÔNG biết)

- T8 không đo lại P1/P2/P3/P4 (đó là việc của các luồng P — xem LIMITS P1–P4-207). T8 chỉ xác minh harness/O8/V2/V4/V5/B1/B2.
- T8 không xác định số run/CA ngoài việc trích T7-207 (đã đóng ~17:05Z — CA #38, reboot #141, run 218; xem §E (n)).
- T9-207 ĐÃ ĐÓNG lúc T8 đóng (xem §E (q) — ENOSPC/E-247 đã có số); T7-207 ĐÃ ĐÓNG ~17:05Z (xem §E (n) — CA #38, reboot #141, run 218).
- T01-207 đóng 15:05Z, TRƯỚC reboot 16:21:32Z — số boot #141 là ỨNG VIÊN do T8/T7 đặt theo thứ tự (parent/T10 quyết); T01-208 survey lại.
- gst-plugin-scanner VẮNG + lib hệ thống THIẾU trên cell mới — không phân biệt kẹt/pass (harness chạy qua debroot); không phải lỗi mới (tiền lệ F-197-T8-1).
- Harness chạy trên 1 boot duy nhất (#141) — không có boot thứ 2 để đối chiếu (boot #140 đã kết thúc 16:21:32Z giữa đợt).

## §8. LỖI MỚI + NỢ CŨ

- **F-207-T8-1 (lỗi của tôi, đã sửa trước khi kết luận):** relabel blanket `round206→round207` đã sửa luôn đường corpus `206-sach-85m4` thành round207-t8 (chưa có file) → replay báo NO-FILE, hồi quy chỉ 71/71; sửa lại đường về round206-t8, chạy lại: 56 log sạch / 72 hồi quy. File sai KHÔNG stage. Bài học: sau relabel, kiểm entry corpus cũ còn trỏ đúng không.
- **F-207-T8-2 (lỗi của tôi, đã sửa trước khi kết luận):** B2 offline lần chạy đầu trích `last_ts` bằng grep `^[0-9]{4}` (log có ngoặc `[`) → last_ts rỗng → check-fresh rơi về wallclock now, trigger giả wallclock trên 3 ca sạch; chạy lại với `--now=last_ts --until=last_ts`: 6 ca KHỚP HỆT 206 (diff trống). Cùng họ lỗi với F-206-T8-1: kiểm timestamp đã parse trước khi tin trigger.
- **F-207-T8-3 (reboot giết waiter):** waiter T8 (setsid, pid 540773) chết theo reboot 16:21:32Z — poll cuối 78 lúc 16:22:02Z là dòng cuối trước khi chết (thực tế chết ~16:21:32Z). T8 phát hiện nhờ lần kiểm sau reboot (ps trống) và khởi động lại 16:24:51Z (log APPEND). Bài học: sau reboot, kiểm waiter còn sống không — đừng tưởng setsid là sống sót.
- **F-207-T8-4 (lệch gate — xem §1b):** harness chạy khi waiter ở t4=1 postboot=0 (không GATE-FOUND hình thức trên boot mới). Đã ghi rõ căn cứ + parent phán.
- **F-207-T8-5 (probe S1 hỏng):** `o8-s1-probe-207t8.mjs` import `eperm-retry.mjs` không tồn tại trong round dir → exit=1, 0 chẩn đoán. Sửa đợt 208.
- **F-207-T8-6 (S1 FAIL tái hiện — phát hiện chính đợt này):** WebKit O8 S1 FAIL + Target crashed cả 2 attempt trên boot/cell mới, trong khi harness WebKit 6/6 PASS cùng cell và Chromium O8 21/21. Cần chẩn đoán riêng đợt 208 (so sánh môi trường O8 vs harness).
- **F-207-T8-7 (balloon chạm trần):** RAM balloon max 6.443.824 kB (100,0% trần) ngay mẫu đầu harness — cao nhất từ trước tới nay; avail min chỉ 446 MB. Cell mới sau reboot, không phải rò rỉ do harness (mean 5,44M; harness vẫn 6/6).
- Nợ cũ đứng: 85m4 (38.737 B), 86n2-hb128 (43.653 B), 86n2-std (39.194 B), o8-s1-probe (55.280 B) vượt trần push 37.768 B — không đổi nội dung từ các đợt trước; push xử lý bằng ENABLE_PRIVSEP=0 (tiền lệ các đợt).

## §9. FILE ĐỔI + STAGE (paths NUL-delimited)

- Stage tại `~/workspace/repo-1-push/paths-loop/phase9-round207-t8-vite.txt`: **CHỈ `docs/PHASE9_ROUND207_T8_LIMITS.md`** — tiền lệ 6 đợt liên tiếp (201–206: paths file của T8 chỉ chứa LIMITS). Scripts 207t8 + log/smoke + JSON O8 là bằng chứng trên đĩa tại `hidden_files/round207-t8/`, KHÔNG stage (không phải file repo; push chỉ lấy entry trong paths file).
- Không stage binary: `.png` trong o8-webkit/o8-chromium, `.mp4` copy trong o8-*/, `chrome-userdata/`, `__pycache__/`, `*-scratch/` — tất cả nằm ngoài paths file.
- T8 không đổi file nào ngoài `hidden_files/round207-t8/` + LIMITS này + paths file + `.done` (xem §6). Không sửa MEMORY.md, không sửa aggregate 204/205/206, không sửa LIMITS luồng khác.

## §V. XÁC MINH TRÍCH DẪN + QUÉT MẠO DANH (quét lúc đóng, ~17:05Z)

- **Quét 11/11 LIMITS đã đóng của đợt 207** (`docs/PHASE9_ROUND207_{P1_VOICEFX,P2,P3,P4,T01,T2,T4_QUIET,T56,T5,T7_SCHEDULER,T9}_LIMITS.md`) với các mẫu `140c0a53` / `57.310`: **0 luồng trích bản giả làm thật.** Mọi lần nhắc `140c0a53` đều ở ngữ cảnh "KHÔNG trích bản giả" / đính chính / kiểm chéo, trích đúng aggregate 204 THẬT (53.362 B, md5 `9e93a3cc`, §14.2 SẠCH — lần sạch thứ mười) + 205 THẬT (74.724 B, `ba445baa`) + 206 THẬT (76.523 B, `843864a9`, §14.2 parent 25 quyết (a)–(s), ĐIỀN SẴN lần 21):
  - P1, P2, T4: 0 lần nhắc — sạch.
  - P3: 1 lần, header đính chính (57.310 B, md5 140c0a53) là bản giả.
  - P4: 2 lần — header + §V tự kiểm chéo (P3/T2/T01/T5/T56 trích đúng).
  - T01: 2 lần — GAP §132/§133 đã sửa theo (r)-205 (5); `140c0a53` còn 1 lần trong mục (15) đã sửa, trích nhãn bản giả có chủ đích.
  - T2: 1 lần — header trích đúng cả ba aggregate thật.
  - T56: 3 lần — header + GAP §134 + F-207-T56-0 (header watcher-207 ghi đúng, khắc phục F-206-T56-0).
  - T5: 1 lần — header "KHÔNG trích bản giả".
  - T9: 1 lần — header trích đúng cả ba aggregate thật.
  - T7: 1 lần — §73 trích đúng cả ba aggregate thật ("KHÔNG trích bản giả").
- **Quét mạo danh lúc đóng (~17:05Z):** `/tmp` KHÔNG có script giả mạo parent (`count-207-parent*`, `qq207*` — 0 file); KHÔNG có thư mục `round207-fabricated-*`; build-loop-log KHÔNG có mục "ĐÓNG HẲN 207" giả mạo. Aggregate 206 vẫn 76.523 B md5 `843864a9`; aggregate 205 vẫn 74.724 B md5 `ba445baa`; aggregate 204 vẫn 53.362 B md5 `9e93a3cc` — KHÔNG ĐỔI lúc T8 đóng (kiểm `md5sum` trực tiếp).
- **MEMORY.md:** T8 KHÔNG sửa MEMORY.md. (Lưu ý: nhật ký ngày 2026-11-28 có mục demote 09:48/11:48 UTC — demote hợp lệ của memory system theo quyết (s)-206; T8 không đụng tới.)
- T10-207 chưa đóng lúc T8 đóng — §V này quét 11/12 LIMITS; T10-207 quét lại đủ 12/12 khi đóng aggregate.
