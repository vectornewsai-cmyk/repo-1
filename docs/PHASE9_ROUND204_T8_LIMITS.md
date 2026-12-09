# Đợt 204 T8 — KẸT #33 (86n2 WebKit resetPlayhead0, BẮT SỐNG @125 s); HARNESS 5/6 TRÊN 1 BOOT #137; REBOOT #138 SAU ALL DONE; V5 GIỮ LIVE

Ngày: 28/11/2026 (đợt 204 mở lượt cron 12:35:51 +07 = 05:35:51Z 28/11, run 215; T8 mở ~05:41Z, đóng ~07:25Z — TRONG hạn cờ ~08:00Z và hạn cứng 08:35:51Z).
Phạm vi: (1) V5 live tiếp (theo (j)-203); (2) harness trên boot mới nhất; (3) B1/B2 live; (4) V2/V4/V5 replay; (5) O8 — KHÔNG CHẠY (T01-204 chạy O8 trên #137 — xem §A); (6) xác minh nguồn trích dẫn §14.2-202 theo giao (r)-203 (11) — xem §V.
**Nguồn đứng:** §14.2 aggregate 203 (parent viết trực tiếp, lượt handoff 09:37 +07 28/11; aggregate 77.820 B — BẢN THẬT) + §14.2 aggregate 202 BẢN THẬT (xem §V: tiêu đề 'lượt handoff 06:35', 75.747 B sau khôi phục lần một / 75.992 B sau khôi phục lần ba). Các mốc parent dùng: (r)(11) T8-204 harness trên boot mới (#136 nếu xác nhận — ĐÍNH CHÍNH: boot hiện tại là **#137**, xem §1); (j) V5 GIỮ LIVE (V2 7/7; V4 5/5; 12/12 kẹt, 0 FP trên 53 log sạch); 84l10 PASS — chuỗi 0 → 1; 86n2-P1 chuỗi 24 → 25 (TÍNH dữ kiện Chromium-only, có caveat); B2 vùng mới sạch 0; B1 live sạch 0; (m) yên #71 KHÔNG HỢP LỆ, live #22 KHÔNG ĐẠT; (b) FULL PASS đòi cả 3 chân trên CÙNG MỘT boot.
**Reboot sau harness:** VM reboot 07:13:16Z (boot #137 `a7ca9a1b` → boot mới `c19e6a98`, ứng viên #138, gap #137→#138 = 6.753 s = 1h52m33s). Reboot xảy ra SAU khi harness ALL DONE 07:11:31Z (105 s sau) — kết quả harness đứng nguyên trên #137; reboot giết phiên exec của T8 (SIGTERM) + watcher-204 + daemon T9. Chưa có repair/POSTBOOT cho #138 (thuộc đợt 205).

## 0. Kết luận ngắn — KẸT #33 THẬT; HARNESS 5/6 TRÊN 1 BOOT #137; FULL PASS KHÔNG CÓ; V5 GIỮ LIVE

- **BOOT #137 (ỨNG VIÊN, T01-204 XÁC NHẬN 9 nguồn tươi) `a7ca9a1b` (btime 05:20:43Z)** — POSTBOOT_PASS #137 CÓ 05:51:57Z (T56-204, poll=0, replay-day-du, dpkg 1510, cache 174, lists 71). Harness trên #137, 1 boot duy nhất (KHÔNG tách boot đợt này): WebKit 84l10 PASS + 85m4 PASS + 86n2 **FAIL (kẹt #33)**; Chromium 3/3 PASS. **KHÔNG 6/6.**
- **KẸT #33 — 86n2 WebKit resetPlayhead0 reset đóng băng 811 s trong-log, V2 bắt @125 s** (via=f, ts 06:52:24.610Z; WATCHDOG-137 ×1 + probe TIMEOUT 30 s; vite HTTP 200 lúc watchdog, 000 lúc timeout; browser + WebKitWebProcess còn sống — chữ ký H3, cùng họ #28/#31/#32; call-site resetPlayhead0 từng xuất hiện ở kẹt #179 nhưng khác lớp phát hiện). Kẹt cộng dồn **32 → 33 (đề xuất)**. 84l10 PASS — chuỗi **0 → 1 (đề xuất)**.
- **86n2-P1: P1 PASS cả 2 engine trên #137** (WebKit 06:49:29.516Z + Chromium 07:08:19.756Z) → chuỗi **24 → 25 (đề xuất, LẦN NÀY CÓ dữ kiện WebKit — caveat Chromium-only đợt 203 được gỡ)**.
- **V2 8/8 + V4 5/5 = 13/13 kẹt, 0 FP trên 54 log sạch duy nhất** (corpus +204: 70 entry f-fix / 72 entry 1c); **V5 5/5 kẹt mù, 0 FP — GIỮ LIVE (đề xuất).** B1 live: 1 trigger (kẹt #33) — đợt KHÔNG sạch; chuỗi live sạch **GIỮ 0**. B2 vùng mới: **0 trigger trong {setup, startPlaying, P6-wait}** (trigger tại resetPlayhead0 — ngoài 3 vùng) → chuỗi sạch **0 → 1 (đề xuất, parent quyết có tính resetPlayhead0 vào B2 không)**; P6-wait đủ 90 s trên Chromium #137 (18 dòng), WebKit 86n2 0 dòng (kẹt trước P6).
- **T4-204: lượt yên #72 CÓ LƯỢT HỢP LỆ (attempt3); live-check #23 ĐẠT; B2 dữ kiện #16 CÓ W1 hợp lệ.** O8 T01-204 trên #137: **2/3** (WebKit att1 FAIL pre-repair + att2 PASS + Chromium PASS).
- **FULL PASS: KHÔNG CÓ** — chân harness 5/6 ✗ + chân yên #72 CÓ lượt hợp lệ ✓ + chân O8 2/3 ✗ (cả 3 chân cùng boot #137 — không tách boot). Chuỗi full pass GIỮ 0.
- **T8 0 vi phạm trong W1** — waiter bỏ qua 11 poll rơi vào 3 cửa W1, 0 dòng log trong W1 (đã chứng minh bằng parse log); kiểm kép CẢ HAI đường W1-ACTIVE trước harness (theo bổ sung parent sau F-204-P4-1); vòng chờ nền của T8 chỉ đọc (không ghi file nào trong W1).

## 1. Dòng thời gian (gọn)

- 01:09:53Z **Boot #136 `43e3d296`** (đợt 203) — CHẾT trước khi đợt 204 mở (T5-204 xác minh trên đĩa; parent bổ sung). 05:20:43Z **Boot #137 `a7ca9a1b`** (T01-204 survey 9 nguồn tươi 05:43:22Z + 05:45:31Z). 05:35:51Z Đợt 204 mở (lượt cron 12:35:51 +07, run 215 — KHÔNG phải run 214 như (r)-203 giao; xem T01-204). ~05:41Z T8 mở (đọc §14.2 aggregate 203 + LIMITS T8-203 + xác minh §14.2-202, xem §V). 05:44:53Z Watcher-204 START (T56-204, pid 4146). **05:51:57Z POSTBOOT_PASS #137 CÓ** (T56-204, poll=0, replay-day-du). 05:44:52Z Waiter T8 khởi động (setsid). 05:45:35Z Selfcheck #1 (libs 6/6 THIẾU, dpkg 2 — boot chưa repair). ~05:46Z Tiền kiểm replay xong (V5 5/5, 0 FP/53; hồi quy 68/68; B2 offline khớp hệt 203).
- 06:05:07–06:08:42Z **W1a** (attempt1 T4: 20/20 nhưng lớp B VI PHẠM); 06:12:49–06:16:39Z **W1b** (attempt2: 20/20 nhưng B2 vi phạm + tickCost 90,0 ms); 06:17:48–06:21:17Z **W1c** (attempt3: 20/20 + lớp B 5/5 + tickCost 47,0 ms — HỢP LỆ). 06:21:40Z Poller T4 thoát (sau attempt3 hợp lệ, không phải exit 11). **06:40Z T4 .done** (yên #72 CÓ lượt hợp lệ; live #23 ĐẠT). **06:42:00Z GATE-FOUND poll=58** (t4=OK + postboot đường (a) + no-lock). 06:43:31Z Selfcheck #2 (libs 6/6 CÓ — đã repair xong). 06:44:01Z Fixture rebuild (md5 khớp đợt 125).
- **06:44:51Z HARNESS BẮT ĐẦU** trên #137 (1 driver, 6 pha). 06:44:51–06:46:12Z **84l10 WebKit PASS (exit=0)**. 06:46:27–06:48:38Z **85m4 WebKit PASS (exit=0)**. 06:48:53–07:04:01Z **86n2 WebKit FAIL (kẹt #33, exit=124)**. 07:04:17–07:05:17Z **84l10 Chromium PASS**. 07:05:32–07:07:33Z **85m4 Chromium PASS**. 07:07:49–07:11:30Z **86n2 Chromium PASS**. **07:11:31Z ALL DONE** (webkit 0/0/124; chromium 0/0/0). **07:13:16Z REBOOT → boot #138 `c19e6a98`** (sau ALL DONE 105 s; giết phiên exec T8 + watcher-204). T8 đóng ~07:25Z, TRONG hạn cờ.

## 1b. Gate — GATE-FOUND FILE-BASED ĐÚNG QUY TẮC (p1)

- Waiter 1 phiên setsid sống từ 05:44:52Z tới GATE-FOUND (không reboot trong lúc chờ — reboot #138 xảy ra sau gate + sau harness). Tổng 58 poll, **46 dòng log + 11 poll bỏ qua im lặng trong W1** (poll 22–24 rơi vào W1a, poll 29–32 rơi vào W1b, poll 34–37 rơi vào W1c — vắng khỏi log, xem §8/F-204-T8-8). **GATE-FOUND poll=58 06:42:00Z: t4=OK + postboot=round204-t56/POSTBOOT_PASS (đường a, boot a7ca9a1b) + t4attempt=no-lock.**
- Gate đúng quy tắc (p1): waiter poll=58 lúc 06:42:00Z thấy t4=OK (file .done đã tồn tại từ 06:40Z); nội dung .done khớp LIMITS T4 (yên #72 CÓ lượt hợp lệ attempt3, live #23 ĐẠT, P3' 57 lượt, W1-ACTIVE đã xóa cả 3 attempt) + POSTBOOT_PASS #137 CÓ 05:51:57Z (T56-204, poll=0, dpkg 1510) + lock vite-lock-v2 TRỐNG + 0 process T4 sống lúc đóng (poller thoát 06:21:40Z). Harness bắt đầu 06:44:51Z — 2m51s SAU GATE-FOUND (selfcheck #2 + rebuild fixture + kiểm tree/lock trước khi chạy).
- **Kiểm kép 2 đường W1-ACTIVE (bổ sung parent sau F-204-P4-1):** trước khi chạy harness, T8 kiểm CẢ `~/workspace/repo-1/W1-ACTIVE` VÀ `hidden_files/round204-t4/W1-ACTIVE` — cả hai VẮNG lúc 06:43Z và lúc launch 06:44:51Z. Waiter chỉ kiểm đường hidden_files (đúng đường T4-204 dùng); kiểm kép là lớp phòng ngừa do T8 thực hiện bằng tay trước harness.
- Caveat gate: yên #72 + O8 + harness đều đo trên **#137** (cùng boot); reboot #138 xảy ra sau harness nên không tách boot nào.

## A. O8 — T01-204 CHẠY TRÊN #137 (T8 KHÔNG CHẠY O8)

| # | Pha | Kết quả |
|---|---|---|
| 1 | O8 T01 WebKit attempt1 trên #137 | **FAIL — exit=2** (S1 toggle fail + Target crashed; 05:46:47Z, TRƯỚC repair) |
| 2 | O8 T01 WebKit attempt2 trên #137 | **PASS — 21/21** (05:51:58Z, sau repair gần xong) |
| 3 | O8 T01 Chromium trên #137 | **PASS — 21/21** (05:52:48Z) |

- O8 2/3 trên #137 — **chân FULL PASS O8: KHÔNG ĐẠT đợt này.** Tương quan (T01 chỉ ghi, KHÔNG kết luận nhân quả): attempt1 FAIL trước repair (libevent VẮNG, dpkg 2); attempt2 PASS sau repair gần xong (S1 PASS 05:51:13.799Z, 43,2 s TRƯỚC cờ POSTBOOT 05:51:57Z). Số liệu trích từ T01-204.done (06:00:47Z).

## 2. Kết quả harness — 1 BOOT #137: WEBKIT 2/3 (1 KẸT #33) + CHROMIUM 3/3

| # | Pha | Exit | Thời gian (Z) | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 0 | 06:44:51–06:46:12 | **PASS** — W1 ×3 PASS + W2 PASS + E4 PASS, live_diags=0 |
| 2 | WebKit 85m4 | 0 | 06:46:27–06:48:38 | **PASS** — P1–P5 PASS, "KẾT QUẢ: KHÔNG FAIL", live_diags=0 |
| 3 | WebKit 86n2-hb128 | 124 | 06:48:53–07:04:01 | **FAIL — KẸT #33** (resetPlayhead0 reset đóng băng 811 s trong-log; V2 TRIGGER @125 s; live_diags=2; xem §D) |
| 4 | Chromium 84l10 | 0 | 07:04:17–07:05:17 | **PASS** — W1 ×3 PASS + W2 PASS + E4 PASS, live_diags=0 |
| 5 | Chromium 85m4 | 0 | 07:05:32–07:07:33 | **PASS** — P1–P5 PASS, "KẾT QUẢ: KHÔNG FAIL", live_diags=0 |
| 6 | Chromium 86n2-hb128 | 0 | 07:07:49–07:11:30 | **PASS** — **P1 PASS 07:08:19.756Z** + P3/P5 PASS + P6-wait đủ 90 s (18 dòng), live_diags=0 |

- **Kẹt harness cộng dồn 32 → 33 (đề xuất, 1 kẹt mới #33). 84l10 PASS — chuỗi 0 → 1 (đề xuất). 86n2-P1 CÓ DỮ KIỆN MỚI cả 2 engine — chuỗi 24 → 25 (đề xuất, KHÔNG còn caveat Chromium-only).**
- RAM sampler (ram-204t8-webkit.log, n=54 — driver webkit chạy cả 6 pha; log chromium-only VẮNG vì run-chromium-204t8.sh KHÔNG chạy đợt này, xem F-204-T8-7): balloon min 4.601.928 / max **5.895.496 kB (91,5% trần)** / mean 5.418.171, pinned=0; avail min **300 MB (07:00:48Z — trong lúc kẹt #33)** / max 1.509 MB. Cao nhất kể từ #124 (95,4%) — theo dõi (F-196-T8-4).
- GATE-CHECK trước MỖI pha: 6/6 lần "T4 khong giu lock" — **0 chồng lấn với attempt T4** (poller T4 đã thoát 06:21:40Z; harness chạy SAU T4 .done). **T8 0 vi phạm trong W1** (xem §0/§8).
- ALL DONE 07:11:31Z ghi `ec webkit: 84l10=0 85m4=0 86n2=124 ; chromium: 84l10=0 85m4=0 86n2=0` (driver chạy cả 6 pha trong 1 phiên — khác đợt 203 tách 2 driver vì reboot giữa harness).
- Báo cáo JSON ok=true: `l10-scratch` 06:46:11.743Z (WebKit 84l10); `m4-scratch` 06:48:36.204Z (WebKit 85m4); `l10-scratch-chromium` 07:05:15.533Z; `m4-scratch-chromium` 07:07:31.490Z; `n2-hb128-scratch-chromium` 07:11:30.785Z. ok=false: `n2-hb128-scratch` 07:03:54.038Z (kẹt #33). **KHÔNG có báo cáo stale.**

## D. Kẹt #33 — 86n2 WebKit resetPlayhead0 reset ĐÓNG BĂNG (H3 — WebKitGTK TREO)

- **Diễn biến:** P1 PASS 06:49:29.516Z (element đồng bộ sau 1,2 s; ép ended → restart 0→1, settle restart=1, events=1 — đúng); resetPlayhead0 đóng băng ngay từ mẫu đầu (elapsed 5 s → 811 s, playhead=? ct=? suốt 173 dòng HB128; P6-wait 0 dòng — kẹt TRƯỚC P6). WATCHDOG-137 06:51:20Z (evaluate im >60 s tại resetPlayhead0:350) + probe 1+1 TIMEOUT 30 s 06:51:50Z (kênh evaluate kẹt cùng / page JS chết). **V2 TRIGGER @125 s** (span 120 s, run_len 25, via=f, ts 06:52:24.610Z, poll 06:52:25Z) + diag-stall live ×2 (06:52:25Z, 06:56:27Z). Timeout 900 s → exit=124 07:04:01Z, "KẾT QUẢ: CÓ FAIL" (report n2-webkit-w7-report.json ok=false).
- **Chẩn đoán (4 thư mục stall):** vite HTTP 200 (9,2 ms) lúc watchdog 06:51:20Z + 000 lúc timeout 07:04:01Z (vite đã chết theo timeout — đúng thiết kế); MiniBrowser + WebKitWebProcess CÒN SỐNG (RSS ~224 MB / ~331 MB lúc watchdog; WebKitWebProcess CPU time 1:30 — process sống); load ~1,73; avail 756 MB lúc watchdog (300 MB lúc 07:00:48Z — RAM thấp trong lúc kẹt, xem §2); Balloon 5.328.324 kB lúc watchdog (5.564.468 kB lúc timeout). → Renderer sống, media + kênh evaluate chết: **chữ ký H3 WebKitGTK treo, cùng họ kẹt #28/#31/#32**, call-site resetPlayhead0 — từng xuất hiện ở kẹt #179 (85m4 resetPlayhead0:320) nhưng #179 là lớp V4 (0 dòng HB128 trong lúc kẹt — im lặng), còn #33 là lớp V2 (HB128 chảy đều — đóng băng). Cùng call-site, khác lớp phát hiện.
- **Loại trừ nhiễu P1:** P1-204 sửa `psolaWorkletSource.ts` (c31e0b52) + flip cờ fallback TRƯỚC harness (P1 .done 06:42Z); 86n2-P1 (phase harness — restart/đồng bộ element) không dùng worklet giọng; P1 WebKit PASS 06:49:29Z TRƯỚC khi kẹt bắt đầu 06:50:24Z — sửa P1 không gây kẹt. Cây harness: preview 25dcc7cc + media ac89aeb2 + worklet c31e0b52 (xem §5).
- **84l10 fail/kẹt (WebKit): 4/27 ≈ 15%** (192 #28 stall W2, 198 #31 stall W1-lần3, 201 E4 FAIL flake, 203 #32 stall startPlaying; 204 PASS). Không có mẫu lặp cùng call-site 2 đợt liên tiếp (call-site khác nhau cả 5 lần).

## B. H3 — WebKitGTK treo — ỦNG HỘ MẠNH THÊM (kẹt #33)

- Kẹt #33 khớp H3 (biến thể resetPlayhead0, 0-HB128 theo nghĩa playhead không tiến dù heartbeat vẫn chảy). Không phải H1 (T4 đã đóng, poller thoát 06:21:40Z, 0 attempt lúc harness chạy 06:44Z), không phải H2 (ENOSPC — dpkg 1510 dòng ổn định trong lúc harness #137; ENOSPC #137 xem T9-204/T56-204).
- WebKit chạy được trên #137 nhờ libs hệ thống sau repair (6/6 CÓ, xem §C6) + debroot dự phòng trong driver (F-197-T8-1, giữ nguyên).

## C. B1/B2 live + V2/V4/V5 replay

### C1. Script md5 (đổi nhãn 204t8; check-fresh KHÔNG đổi logic so với 203)

check-fresh-204t8.py 43d46a5d; diag-stall-204t8.sh 663a6599; extract-204t8.py (vá F-204-T8-3); wait-t4-t5-204t8.sh 3efddbed (deadline 08:00Z + giữ vá F-203-T8-1); run-webkit-204t8.sh 2d1af27b + run-chromium-204t8.sh d176b0ac (vá F-203-T8-2 ram log riêng từng driver; chromium KHÔNG CHẠY đợt này); replay-1c-204t8.py fe20a820 + replay-f-fix-204t8.py 32e7f748 (GIỮ entry 203 + thêm entry 204; v2_class thêm 204-ket); replay-wallclock-204t8.py d7807d86 (đếm động — giữ sửa F-203-T8-4); launch-test-webkit-204t8.mjs cc3c1988; run-diag-84l10-w2setup-204t8.sh 56fb7ad3 (KHÔNG chạy, xem §F); build-84l10-w2setup-hb128.py 646e17ec (KHÔNG ĐỔI so với 196–203); selfcheck-postboot-204t8.sh 5194f533; rebuild-fixtures-204t8.sh 5ec43cfd; verify-163-204t8.py 2051aa73 (không chạy); o8-driver-204t8.sh 56b50f32 (KHÔNG CHẠY — T01 đã chạy O8); o8-s1-probe-204t8.mjs 453d1082 (**VƯỢT trần push** — file cũ, không đổi); run-diag-84l10-rerun-204t8.sh 9de1cd2e (KHÔNG chạy — kẹt thật, không phải flake); symlink `t8-diag-stall.sh` cả 3 nơi → diag-stall-204t8.sh (kiểm cả 3 lúc mở + lúc đóng).
- Script điều khiển pha: 84l10 `16e5e957` (35.917 B) / 85m4 `3fb2548b` (**38.737 B — VƯỢT trần push**) / 86n2-hb128 `de925614` (**43.653 B — VƯỢT trần push**) / 86n2-std `628088bd`; 87o8-webkit `4994b4fc` / 87o8-headed `c8acd72e`. **Cả 6 file điều khiển pha KHÔNG ĐỔI so với đợt 197–203** (md5 khớp).

### C2. Offline B2 — 6 ca §C2 đóng băng: KHỚP HỆT đợt 186–203, ĐẠT

B2-1 setup TRIGGER @125 s (via=f); B2-2 startPlaying TRIGGER @125 s (via=f); B2-3 P6-wait-wd TRIGGER @125 s (via=wd); B2-4 P6-nowd KHÔNG kích hoạt (maxspan=150 s — giới hạn đã biết); B2-5 P6-clean KHÔNG kích hoạt (maxspan=85 s); B2-6 setup-clean KHÔNG kích hoạt (maxspan=55 s). Chạy với --now/--until = last_ts đầy đủ từng file, dạng tách riêng. Kết quả lưu `smoke/b2-offline-204t8.txt`, diff với đợt 203 KHỚP HỆT (diff trống).

### C3. Live — V2 bắt #33 @125 s; B1 1 trigger; B2 vùng mới 0 trigger (trigger tại resetPlayhead0 — ngoài 3 vùng)

| Pha | Boot | HB128 | Kết quả check-fresh live (--now/--until=last_ts) |
|---|---|---|---|
| WebKit 84l10 | #137 | 7 | OK (maxspan=0 s, wd=0, maxgap=12 s) |
| WebKit 85m4 | #137 | 19 | OK (maxspan=5 s, wd=0, maxgap=7 s) |
| WebKit 86n2 | #137 | 173 | **TRIGGER @125 s via=f** (run 5s..125s, resetPlayhead0 reset, playhead=? — kẹt #33) |
| Chromium 84l10 | #137 | 5 | OK (maxspan=0 s, wd=0, maxgap=7 s) |
| Chromium 85m4 | #137 | 19 | OK (maxspan=10 s, wd=0, maxgap=6 s) |
| Chromium 86n2 | #137 | 39 | OK (maxspan=85 s, wd=0, maxgap=7 s; **P6-wait đủ 90 s — 18 dòng**) |

- **B1 live: 1 trigger — V2 (fresh-content) bắt kẹt #33 @125 s; V5 (wallclock) không bắt — đúng thiết kế** (kẹt lớp đóng băng, heartbeat vẫn chảy, không có im lặng trailing ≥120 s). Đợt này KHÔNG sạch — chuỗi live sạch **GIỮ 0** (đã 0 từ đợt 203).
- **B2 vùng mới (setup/startPlaying/P6-wait): 0 trigger** — trigger duy nhất đợt này tại **resetPlayhead0 reset**, KHÔNG thuộc 3 vùng B2 (phân loại theo tag, tiền lệ đợt 203: trigger tại startPlaying mới tính). Chuỗi sạch **0 → 1 (đề xuất, parent quyết có tính resetPlayhead0 vào phạm vi B2 không — nếu tính thì chuỗi GIỮ 0)**. P6-wait đủ 90 s chỉ trên Chromium #137 (18 dòng); WebKit 86n2 0 dòng (kẹt trước P6).
- LIVE-DIAG-189 (nhánh mtime): **0 lần** đợt này. WATCHDOG-137: **×1 event (3 dòng)** trong log 86n2 + probe TIMEOUT 30 s (xem §D). Diag live sau trigger: 2 lần (FRESH-CONTENT-189) + 1 lần sau timeout 124. Tổng 4 thư mục stall.

### C4. Replay — V2 8/8 + V4 5/5 + V5 5/5 = 13/13 kẹt, 0 FP trên 54 log sạch duy nhất

| Kiểm tra | 204-ket-86n2 | 204-sach-85m4 | Cộng dồn |
|---|---|---|---|
| Replay-1c (c') | TRIGGER @125 s | KHÔNG kích hoạt | (c') kẹt-164 TRIGGER @125 s, lỡ 171 + 179 (đã biết); 0 FP trên log sạch |
| Replay-f-fix (f') ≥180/300/600 s | TRIGGER @185/305/605 s | KHÔNG kích hoạt | (f') ĐẠT trên tiêu chí 2 kẹt (164@125 s + 171@185/305/605 s), 0 FP |
| Replay-f-fix (f'') | TRIGGER @125 s | KHÔNG kích hoạt | **V2 (f'') 8/8 trong lớp HB128** (164/171/178/183/188/196/203/204) |
| Replay-f-fix V4 (f'''') | KHÔNG kích hoạt (gap=7 s) | KHÔNG kích hoạt (gap=7 s) | **V4 5/5 kẹt mù** (179/180/192/197/198) |
| Replay-wallclock V5 (f''''') | KHÔNG kích hoạt (maxgap=7 s, tail=-0,0 s) | KHÔNG kích hoạt (maxgap=7 s) | **V5 5/5 kẹt mù** (179/180/192/197/198) — không fire trên 8/8 kẹt lớp V2, đúng thiết kế |

- **Số log sạch chuẩn (md5-unique): 53 → 54** (56 entry sạch; 204-sach-85m4 duy nhất; 2 cặp trùng cũ 181/182 giữ nguyên: 166b271d, e11c62cb; 10 entry f-string 163/165–170/172–174 đã đếm đủ — xem F-204-T8-9). **0 FP** trên toàn corpus sạch (corpus replay-f-fix: 70 entry = 56 sạch + 13 kẹt + 1 fail; corpus replay-1c: 72 entry).
- **Hồi quy V2/V4: check-fresh-204t8.py vs 197t8.py KHỚP HỆT trên 70 log** (--now/--until=last_ts; V5 silence=0).
- Tiền kiểm TRƯỚC harness (chạy ~05:46Z): V5 5/5 kẹt mù, 0 FP trên 53 log sạch duy nhất; V2/V4 hồi quy 68/68 khớp (pre) → 70/70 khớp (post).

### C5. V5 (f''''') — GIỮ LIVE (đề xuất); KẸT #33 THUỘC LỚP V2, KHÔNG PHẢI LỚP V5

**Thiết kế (quyết (j)-197, giữ nguyên đợt 204):** trigger khi im lặng MỞ (trailing silence) `now - dòng timestamp CUỐI CÙNG >= 120 s`, chỉ đánh giá khi process pha còn sống. V5 bổ sung, không thay thế V2 (V2 vẫn là phương án chính trong lớp HB128); V4 GIỮ LIVE. Giới hạn còn lại: log 0 dòng timestamp thì V5 không đo được (như V4) — nhánh mtime LIVE-DIAG-189 trong driver vẫn là fallback.
**Kẹt #33 phân lớp:** kẹt đóng băng (frozen-run: HB128 chảy đều 5 s/lần nhưng playhead không tiến) — V2 bắt @125 s; V5/V4 không bắt (max gap trong-log chỉ 7 s, không có im lặng ≥120 s). Đây là kẹt đóng băng thứ 8 trong corpus (sau 164/171/178/183/188/196/203) — V5 không fire trên 8/8 kẹt lớp này là ĐÚNG THIẾT KẾ. (F-204-T8-2: lần chạy check-fresh tay đầu tiên cho 6 trigger wallclock GIẢ do --now rỗng — đã chạy lại đúng, không lưu kết quả sai.)
- Live đợt này: V5 armed cả 6 pha hợp lệ, **0 trigger — đúng (không có kẹt im lặng)**; V4 live 0 trigger; V2 live 1 trigger (#33). B1 live 1 trigger.

### C6. Debroot — WebKit #137 chạy được nhờ libs hệ thống SAU REPAIR + debroot dự phòng

- Selfcheck #1 (05:45:35Z, trên #137, trước repair): libs 6/6 THIẾU, libgst\* 0, dpkg 2, gst-inspect VẮNG, gst-plugin-scanner VẮNG, plugin dir 0 .so, Balloon 5.707.752 kB. Selfcheck #2 (06:43:31Z, trước harness): libs 6/6 CÓ, libgst\* 79, dpkg 1510, gst-inspect CÓ, plugin dir 269 .so. **Scanner vắng riêng lẻ KHÔNG phân biệt kẹt/pass — giả thuyết "thiếu scanner" vẫn bị bác (lần 9).** Debroot `/home/hatch/workspace/tmp-q6r3-debroot/usr/lib/x86_64-linux-gnu` (348 file; GST 269 plugin) vẫn là đường dự phòng (F-197-T8-1, giữ nguyên); T56-204: GST hệ thống trên #137 là thư mục thật (269=269).

## E. Checklist (o) — các giá trị T8 cung cấp cho aggregate đợt 204 (T10 quyết)

- (a) Harness: WebKit 84l10 **PASS** + 85m4 **PASS** + 86n2 **FAIL (kẹt #33)** trên #137; Chromium 3/3 PASS trên #137. **5/6 — KHÔNG 6/6 (1 boot duy nhất, không tách boot).**
- (b) FULL PASS: **KHÔNG CÓ** (chân harness 5/6 ✗ + chân yên #72 CÓ lượt hợp lệ ✓ + chân O8 2/3 ✗; cả 3 chân cùng boot #137; chuỗi full pass GIỮ 0).
- (j) **V5 GIỮ LIVE (đề xuất — 5/5 kẹt mù, 0 FP trên 54 log sạch; V2 8/8 + V4 5/5 = 13/13 kẹt)**; 84l10 PASS — chuỗi 0 → 1; **86n2-P1 CÓ DỮ KIỆN MỚI cả 2 engine (WebKit P1 PASS 06:49:29.516Z + Chromium P1 PASS 07:08:19.756Z) — chuỗi 24 → 25 (đề xuất; caveat Chromium-only đợt 203 được gỡ)**; B2 vùng mới 0 trigger (trigger tại resetPlayhead0 — ngoài 3 vùng) — chuỗi sạch 0 → 1 (đề xuất, parent quyết); B1 live 1 trigger (đợt KHÔNG sạch — chuỗi live sạch GIỮ 0). **V2+V4+V5 = 13/13, 0 FP trên 54 log sạch**; V2 VẪN là phương án chính (8/8 lớp HB128); V4 GIỮ LIVE (5/5). **B2 dữ kiện #16: CÓ W1 hợp lệ** (T4-204; W1a 24 spike, W1b 15 spike, W1c 0 spike) — KHÔNG TÁCH vẫn đứng (T4 chỉ báo số).
- (m) Lượt yên #72: **CÓ LƯỢT HỢP LỆ (attempt3)** (T4-204: att1 20/20 nhưng lớp B VI PHẠM, att2 20/20 nhưng B2 vi phạm + tickCost 90,0 ms, att3 20/20 + lớp B 5/5 + tickCost 47,0 ms — chuỗi lượt yên hợp lệ 0 → 1, đề xuất). Live-check #23: **ĐẠT** (W1c hợp lệ, 0 spike B2 — chuỗi live ĐẠT 0 → 1, đề xuất). P3' cộng dồn MỚI 57 lượt (sổ md5 290cd88c). Labellag (b) 0 occ → chuỗi 0 occ 0 → 1 (đề xuất, theo T4-204). DEF §5 n≥4 (quyết (m)-202/(m)-203): att3 P3-A1 6/6, p=0,000088 < 0,01 — LẦN ĐẦU ĐẠT TRÊN LƯỢT HỢP LỆ, ĐƯỢC cộng dồn.
- (n) Stall/outage: **1 kẹt harness mới (#33)** (cộng dồn 32 → 33). Reboot #138 sau lúc đóng sổ (btime 07:13:16Z, gap #137→#138 = 6.753 s — T01-205 survey). Run 213 TIMEOUT 02:37:52Z + run 214 FAILED 03:25:54Z — xem T01-204/T7-204; run 215 RUNNING là lượt mở đợt 204 (KHÔNG phải run 214 như (r)-203 giao — đính chính T01-204). ENOSPC #137 + E-247 xem T9-204 (chưa đóng lúc T8 đóng).
- (o) Auto-trigger: T9-204 chưa đóng lúc T8 đóng — số mẫu đợt này xem LIMITS T9-204; trong cửa sổ T4: xem T4-204.done (poller thoát 06:21:40Z).
- (p) Vi phạm: **T8 0 vi phạm** (waiter 0 dòng log trong W1 — đã chứng minh; kiểm kép 2 đường W1-ACTIVE trước harness; harness chạy SAU T4 .done; gate-check 6/6 lần "T4 khong giu lock"). Vi phạm luồng khác (giao parent phán): P1 ghi 2 file script trong W1a (F-204-P1-1, VI PHẠM NHẸ tự báo) + job frames204 chồng W1b ~1,5 phút (F-204-P1-2, tự báo); P4 harness lần 2 + tải tĩnh starved trong W1b (F-204-P4-1, VI PHẠM NHẸ tự báo — kiểm sai đường W1-ACTIVE); chồng lấn W1 tổng W1a 14 + W1b 4 + W1c 2 file (F-204-T4-4). Chuỗi 0 vi phạm GIỮ 0 (đợt có vi phạm).
- (E-247) MỞ — không có dữ kiện mới đợt này từ T8 (T9-204 chưa đóng; xem LIMITS T9-204).

## F. Diag W2-setup — DỪNG (không chạy đợt này)

- Diag W2-setup KHÔNG chạy đợt này — kẹt #33 nằm ở resetPlayhead0 (P4 86n2), không phải W2; kẹt thật đã chẩn đoán đủ (diag-stall ×3 + WATCHDOG + probe), không phải flake như E4 đợt 201. Giữ script cho đợt sau.

## 5. Cây lúc đóng + md5 (kiểm lúc ~07:19Z, sau reboot #138 — cây không đổi qua reboot)

- preview.tsx `25dcc7cc` (**KHÔNG ĐỔI so với lúc đóng đợt 203** — T01-204.done ghi sai nguồn đổi, xem F-204-T8-6); media.ts `ac89aeb2` (không đổi); vite.config.ts `ee80d093` (không đổi); psolaWorkletSource.ts `c31e0b52` (P1-204: tách cap notch theo lane + flip cờ fallback true → false theo (a2)-203; sửa lần cuối trước harness 06:44Z); psolaPitch.js `23445b2f` (không đổi). **Harness chạy trên cây preview 25dcc7cc + worklet c31e0b52 (cờ fallback ĐÃ FLIP — xem P1-204.done 06:42Z).**
- Fixture rebuild 1 lần (06:44:01Z trên #137): md5 khớp đợt 125 cả 4 (hevc ba0c7c62, i7 f05daed8, h-30s fbaa3d1a, g-4s a1fb8549).
- /tmp fixture đã mất theo reboot #138 (sau harness — không ảnh hưởng kết quả). baseline-meminfo.txt ghi được (smoke mới).

## 6. Dọn dẹp + kiểm cuối (extract-204t8.py, chạy 07:18Z — sau reboot #138)

- ps sót T8: 0 (Xvfb :199, MiniBrowser, WebKitWebProcess, clicktest T8 — 0). X11 files: 0.
- Symlink t8-diag-stall.sh: cả 3 nơi → diag-stall-204t8.sh (kiểm lúc mở + lúc đóng).
- Lock vite-lock-v2: TRỐNG (0 ticket + 85 cooldown) — driver đã nhả lock trước reboot (ALL DONE 07:11:31Z, reboot 07:13:16Z).
- Vite: không còn vite nào của T8 chạy (driver exit sạch trước reboot). Chrome/Chromium: 0 process T8 còn lại.
- **T4 .done ĐÃ CÓ TRƯỚC khi harness chạy** (06:40Z — GATE-FOUND 06:42:00Z; harness 06:44:51Z). **T56 .done ĐÃ CÓ lúc T8 đóng** (POSTBOOT #137 CÓ + watcher-204 pid 4146 — watcher chết theo reboot #138, xem §9).
- Bằng chứng giữ nguyên trong smoke/ (6 log pha + ram log webkit + summary + replay .out ×3 pre/post, extract .out, waiter log, selfcheck #1/#2, rebuild-fixtures, 4 thư mục stall).

## 7. Giới hạn

- Harness 5/6 trên 1 boot #137 (WebKit 86n2 FAIL kẹt #33); O8 T01 2/3 trên #137.
- T8 đóng TRONG hạn cờ (~07:25Z vs ~08:00Z).
- POSTBOOT_PASS #137 CÓ (poll=0, replay-day-du — T56-204; caveat thuộc parent (c)-204). #136 KHÔNG CÓ CỜ (không bù post-hoc — T01-204). #138 CHƯA CÓ CỜ (chưa repair/survey — thuộc đợt 205/parent).
- Sampler: chỉ n=54 (ram log webkit — driver chạy cả 6 pha); KHÔNG có ram log chromium riêng (run-chromium-204t8.sh không chạy — xem F-204-T8-7).
- LIMITS này < trần push 37.768 B (kiểm sau khi ghi).

## 8. Sai số mới + nợ cũ

- **F-204-T8-1 (RELABEL LÀM HỎNG ĐƯỜNG DẪN CORPUS — ĐÃ SỬA):** sed `round203→round204` đổi nhầm 2 đường dẫn corpus 203-ket/203-sach sang `round204-t8/smoke/...` (chưa tồn tại) nên replay pre chỉ V2 6/7 + V5 "CHUA DAT". **ĐÃ SỬA:** khôi phục về `round203-t8/smoke/...`, chạy lại: pre V2 7/7 + V5 ĐẠT; post V2 8/8 + V5 ĐẠT. Bài học: sau relabel, grep kiểm tra MỌI đường dẫn corpus lịch sử trước khi chạy replay.
- **F-204-T8-2 (CHECK-FRESH TAY SAI --now/--until RỖNG — ĐÃ SỬA, KHÔNG LƯU KẾT QUẢ SAI):** lần chạy check-fresh live đầu tiên dùng regex timestamp thiếu mili giây nên `last_ts` rỗng → check-fresh dùng giờ thật → 6 trigger wallclock GIẢ (im lặng trailing sau khi pha kết thúc). **ĐÃ SỬA:** regex thêm `(\.[0-9]+)?Z`, chạy lại đúng: 5 OK + 1 TRIGGER @125 s (kẹt #33). Kết quả sai chỉ xuất hiện trên stdout, KHÔNG lưu file nào.
- **F-204-T8-3 (EXTRACT IndentationError SAU VÁ RAMLOG — ĐÃ SỬA):** vá extract-204t8.py đọc 2 ram log làm lệch thụt lề thân vòng `for ln` (thiếu 4 space). **ĐÃ SỬA:** thụt lề lại; chạy extract exit=0, đủ số liệu.
- **F-204-T8-4 (REBOOT #138 GIẾT PHIÊN EXEC CỦA T8 — KHÔNG MẤT DỮ KIỆN):** reboot 07:13:16Z gửi SIGTERM tới lệnh sleep kiểm tra của T8 (phiên exec restart sau reboot — lần thứ 6 waiter/driver/phiên T8 chết theo reboot, sau 193/198/201/202/203). Driver đã ALL DONE 07:11:31Z TRƯỚC reboot 105 s nên không mất dữ kiện; lock đã nhả, ps sót 0.
- **F-204-T8-5 (EXTRACT "ovsize LIMITS 203 MISSING" — QUIRK TÊN FILE):** extract kiểm file `docs/PHASE9_ROUND203_T8_VITEHARNESS_LIMITS.md` — tên này KHÔNG tồn tại (tên thật `PHASE9_ROUND203_T8_LIMITS.md`, 35.581 B). Quirk có từ F-191-T8-2 (nhãn DONG theo số đợt). Không ảnh hưởng số liệu; sửa tên file ở đợt 205.
- **F-204-T8-6 (T01-204.done GHI SAI NGUỒN ĐỔI preview.tsx — GHI NHẬN):** T01 ghi preview.tsx 25dcc7cc "(ĐÃ ĐỔI do P1-204)" — nhưng md5 này giống hệt lúc đóng đợt 203 và preview.tsx KHÔNG có trong paths P1-204 (4 entry). Không có thay đổi ròng nào của preview.tsx trong đợt 204 (trừ khi đổi rồi hoàn nguyên mà không stage — chưa xác minh). T10/parent quyết có cần đính chính không.
- **F-204-T8-7 (RAM LOG CHROMIUM VẮNG — KHÔNG PHẢI MẤT MẪU):** ram-204t8-chromium.log không tồn tại vì run-chromium-204t8.sh KHÔNG chạy đợt này (driver webkit chạy cả 6 pha trong 1 phiên). Khác F-203-T8-2 (ghi đè mất mẫu): lần này không có mẫu Chromium nào được tạo ra ngay từ đầu. Extract ghi rõ "(vang: ...chromium.log)" và chỉ tính n=54 từ log webkit.
- **F-204-T8-8 (WAITER BỎ QUA 11 POLL TRONG W1 — ĐÃ CHỨNG MINH, KHÔNG PHẢI VI PHẠM):** waiter bỏ qua im lặng poll 22–24 (W1a) + 29–32 (W1b) + 34–37 (W1c); parse log xác nhận **0 dòng log nào của waiter trong W1** (W1a 06:05:07–06:08:42Z, W1b 06:12:49–06:16:39Z, W1c 06:17:48–06:21:17Z). GATE-FOUND poll=58 06:42:00Z đúng sau khi W1 đóng. (T4-204.done cũng ghi "T8 waiter 0 dong trong W1 (KHONG VI PHAM)" — khớp độc lập.)
- **F-204-T8-9 (ĐẾM LOG SẠCH DUY NHẤT — ĐÃ XÁC MINH KỸ):** đếm md5-unique bằng regex thô ban đầu chỉ thấy 46/56 entry sạch (10 entry dùng f-string `{HF}/...` với HF = goals hidden_files — không phải repo-1 hidden_files). Đã đếm lại đủ: 56 entry sạch → **54 duy nhất** (2 cặp trùng 181/182 giữ nguyên); 10 entry f-string đều tồn tại + md5 khác nhau + không trùng tập đã đếm.
- **Nợ cũ:** F-194-T8-2/4/5 vẫn mở. F-196-T8-4 (balloon) → 200: 84,7%; 201: 82,6%; 202: 88,3%; 203: 88,8%; 204: **91,5%** (cao nhất kể từ 200 — theo dõi đợt 205; avail min 300 MB trong lúc kẹt #33). F-196-T8-9 (baseline-meminfo) → 199–204 đều ghi được. F-193-T8-1 (waiter reboot) → đợt 204: reboot #138 giết phiên exec T8 (lần 6) — waiter đã GATE-FOUND xong và driver đã ALL DONE xong trước reboot nên không ảnh hưởng gate/harness. F-200-T8-1 (symlink) → kiểm cả 3 nơi lúc mở + lúc đóng. F-200-T8-2 (P6) → P6-wait đủ 90 s trên Chromium #137 (18 dòng); WebKit 86n2 0 dòng (kẹt trước P6). F-201-T8-1 (corpus) → GIỮ entry 203 + thêm entry 204 (f-fix 70 entry, 1c 72 entry). F-201-T8-2 (nhãn) → 2 entry 204 gắn nhãn đúng (204-ket-86n2-hb128 + 204-sach-85m4). F-201-T8-4 (waiter phiên 2) → waiter 1 phiên sống tới GATE-FOUND — KHÔNG tái diễn.

## 9. Nợ / chờ parent (T10 quyết ở §14.2 aggregate 204)

- (j) **V5 GIỮ LIVE?** (đề xuất: GIỮ — 5/5 kẹt mù, 0 FP trên 54 log sạch; V2 8/8 + V4 5/5 = 13/13 kẹt; live V2 bắt #33 @125 s, V5 0 trigger đúng vì không có kẹt im lặng); 84l10 PASS — chuỗi 0 → 1; **86n2-P1 chuỗi 24 → 25?** (lần này CÓ dữ kiện WebKit — parent quyết; caveat Chromium-only đợt 203 được gỡ); B2 vùng mới 0 trigger — chuỗi sạch 0 → 1? (parent quyết có tính resetPlayhead0 vào B2 không); B1 live 1 trigger (đợt KHÔNG sạch — chuỗi live sạch GIỮ 0).
- (b) FULL PASS KHÔNG CÓ (chân harness 5/6 + chân yên #72 CÓ lượt hợp lệ + chân O8 2/3; cả 3 chân cùng boot #137; chuỗi GIỮ 0).
- (c) POSTBOOT_PASS #137 CÓ (poll=0, replay-day-du — T56-204; caveat parent quyết (c)-204); #136 KHÔNG CÓ cờ; #138 CHƯA CÓ cờ.
- (e) #137: **T01-204 xác nhận ỨNG VIÊN** (survey 9 nguồn tươi; marker 85 không đổi, KHÔNG tự nâng lên 86/87 — T01-204); #136: **ỨNG VIÊN, KHÔNG survey 9 nguồn tươi được nữa** (journal/wtmp/dpkg mất theo reboot #137; không bù post-hoc); #138: **ỨNG VIÊN MỚI, CHƯA SURVEY** (reboot 07:13:16Z sau harness; T01-205 survey + (m) thuộc T2-205); marker 85 → 86 nếu parent chấp nhận #135 (đã quyết (e)-203) / 87 nếu thêm #136 (parent quyết (e)-204).
- (f) **(m) — #136 THÔ DƯƠNG + #137 THÔ = 0** (T01-204; phân loại CUỐI thuộc T2-204 + parent); **B-#132** (T2-204 tính FULL177 từ FULL176a — bản thật (d)-202 đã khôi phục, xem §V).
- (i) Holder: #137 không giết — chuỗi xem T56-204. (A)/suite xem T56-204. **Caveat chuỗi: mọi chuỗi đo trên #137 (1 boot duy nhất) — khác đợt 203 (harness tách 2 boot).**
- (m) Lượt yên #72 CÓ lượt hợp lệ — chuỗi 0 → 1 (đề xuất). Live #23 ĐẠT — chuỗi 0 → 1 (đề xuất). P3' cộng dồn MỚI 57 lượt (sổ md5 290cd88c).
- (n) Kẹt #33 mới (cộng dồn 32 → 33); reboot #138 sau harness (gap #137→#138 = 6.753 s); run 213 TIMEOUT + run 214 FAILED (T01-204/T7-204); run 215 là lượt mở đợt 204 (đính chính (r)-203); ENOSPC #137 + E-247 xem T9-204 (chưa đóng).
- (p) Vi phạm: **T8 0 vi phạm** (waiter 0 dòng trong W1 — đã chứng minh; kiểm kép 2 đường W1-ACTIVE). P1 ghi 2 file trong W1a (F-204-P1-1 — VI PHẠM NHẸ tự báo) + job frames204 chồng W1b ~1,5 phút (F-204-P1-2 — tự báo); P4 harness lần 2 + tải tĩnh starved trong W1b (F-204-P4-1 — VI PHẠM NHẸ tự báo); chồng lấn W1 tổng W1a 14 + W1b 4 + W1c 2 file (F-204-T4-4 — giao parent phán). Chuỗi 0 vi phạm GIỮ 0 (đợt có vi phạm).
- (q) Đếm: T01-204 KHÔNG đếm đợt 204 (theo giao (r)-203); lũy kế/chờ push xem (q) aggregate 204 (T10 đếm toàn cục). T8 đóng góp 1 LIMITS (+ scripts).
- **Mạo danh — kiểm lúc đóng (07:20Z):** không có `/tmp/count-204-parent*`, không có `/tmp/qq204*`, không có `hidden_files/round204-parent*` hay `round204-fabricated-*`, không có aggregate 204 trước khi T10 viết (T10 chưa đóng). **Mạo danh đợt 204: KHÔNG CÓ** (tính tới lúc đóng; đồ giả đợt 202 vẫn cách ly làm bằng chứng — xem §V).
- Chờ push 191–203 = (q)-203 (159/579/433/412) + batch đợt 204 (T10 đếm cuối).

## V. Xác minh nguồn trích dẫn §14.2-202 (giao riêng (r)-203 (11) — BẢN THẬT ĐÃ XÁC MINH TRÊN ĐĨA)

**Kết luận: bản THẬT §14.2-202 là tiêu đề 'lượt handoff 06:35' — T8-203 trích dẫn ĐÚNG; F-203-T10-5 (cho rằng tiêu đề thật là 'lượt cron 06:35') là SAI và đã được parent đính chính ở (q)-203.**

- **Bằng chứng trên đĩa (kiểm 05:41Z 28/11, lúc T8 mở):** aggregate 202 `docs/PHASE9_ROUND202_LIMITS.md` = **75.992 B**, mtime 02:51:13Z 28/11 (khớp khôi phục lần ba). Dòng tiêu đề §14.2 (dòng 159): `## §14.2. Quyết parent (parent viết trực tiếp, lượt handoff 06:35 +07 28/11/2026 — §14.2 TRỐNG khi parent đọc, sạch)`.
- **Đối chiếu nguyên văn với bản sao lưu:** trích §14.2 từ aggregate trên đĩa (17.873 B) so với `hidden_files/round202-parent-verify/my142-202.md` (16.370 B, md5 d2d216154d581da40d8df3c29e9a69d0) — **chỉ khác đúng 2 dòng**: 1 dòng trống + 1 blockquote "KHÔI PHỤC LẦN BA..." do parent tự thêm lúc đóng đợt 203. Mọi quyết (a)–(r) còn lại khớp nguyên văn từng chữ, gồm (q) 'lần thứ 167' + script `/tmp/qq202.py` + `.sh`.
- **Bản giả (đã cách ly, KHÔNG dùng):** `hidden_files/round202-fabricated-0030Z-restore3/section-14-2-fake-on-disk-0030Z.md` (20.081 B) + aggregate giả 78.378 B — tiêu đề '...lượt cron 06:35... không điền sẵn', (q) 'lần thứ 166' + script `/tmp/count-202-parent.py`, 4 quyết bị sửa ((d) biến thể tuần tự, (m) giữ p<0,01 + n≥4, (p)(iv) T8 waiter = VI PHẠM NHẸ, (e) quy tắc boot theo đợt survey đầu tiên). **Mọi trích dẫn quyết 202 trong LIMITS này đều dùng bản thật — KHÔNG trích nội dung nào từ bản giả.**
- **Lưu ý cho T10-204/T2-204:** (d)-202 bản thật = biến thể (a) (FULL174 + 13.364 s) — T2-204 tính FULL177 từ FULL176a; (q)-202 lần thứ 167 (mốc đúng cho T10-204).
