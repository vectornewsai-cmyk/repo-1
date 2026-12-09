# Đợt 205 T8 — HARNESS 6/6 TRÊN BOOT #139 (ỨNG VIÊN); V5 GIỮ LIVE; FULL PASS KHÔNG CÓ (yên 0/3 + O8 KHÔNG CHẠY); REBOOT #139 GIỮA ĐỢT

Ngày: 28/11/2026 (đợt 205 mở lượt cron 15:35:51 +07 = 08:35:51Z, run 216; T8 mở ~09:18Z, đóng ~10:5xZ — TRONG hạn cờ ~11:00Z và hạn cứng 11:35:51Z).
Phạm vi: (1) harness trên boot mới nhất; (2) V5 live tiếp (theo (j)-204); (3) B1/B2 live; (4) V2/V4/V5 replay; (5) O8 — KHÔNG CHẠY (xem §A — T01-205 KHÔNG chạy O8, khác giao); (6) xác minh trích dẫn §14.2-204 + quét mạo danh lúc đóng cờ — xem §V.
**Nguồn đứng:** §14.2 aggregate 204 BẢN THẬT (parent viết trực tiếp, lượt cron 15:35 +07 28/11; aggregate 57.310 B, md5 `140c0a53c3f8bc222c98c7ceeb72ab97`; §14.2 KHÔNG SẠCH — lần điền sẵn thứ 20). Các mốc parent dùng: (r)(8) T8-205 harness + xác minh trích dẫn; (j) V5 GIỮ LIVE (V2 8/8 + V4 5/5 = 13/13 kẹt, 0 FP trên 54 log sạch); 84l10 chuỗi 1 → 2; 86n2-P1 chuỗi 25 → 26; B2 vùng mới sạch 1 → 2; B1 live sạch 0 → 1; (b) FULL PASS đòi cả 3 chân trên CÙNG MỘT boot.
**Reboot giữa đợt:** VM reboot 09:14:10Z (boot #138 `c19e6a98` → boot mới `f05ecfa6`, ứng viên #139, gap #138→#139 = 7.254 s), 38m19s SAU khi đợt mở 08:35:51Z. Lượt spawn đầu (08:35Z) bị giết TRƯỚC khi ghi file/cờ đợt 205 nào (trên đĩa 0 file round205 lúc T8 mở 09:18Z) — các luồng khởi động lại ~09:19–09:21Z. T8 KHÔNG mất dữ kiện (chưa viết gì trước reboot); script T8 đã relabel sau reboot.

## 0. Kết luận ngắn — HARNESS 6/6 TRÊN 1 BOOT #139; KHÔNG KẸT MỚI; FULL PASS KHÔNG CÓ; V5 GIỮ LIVE

- **BOOT #139 (ỨNG VIÊN, T01-205 XÁC NHẬN 9 nguồn tươi) `f05ecfa6` (btime 09:14:10Z)** — POSTBOOT_PASS #139 CÓ 09:37:01Z (T56-205, poll=0, replay-day-du, dpkg 1510, cache 174, lists 37). Harness trên #139, 1 boot duy nhất: WebKit 84l10 PASS + 85m4 PASS + 86n2 PASS; Chromium 3/3 PASS. **6/6 — LẦN ĐẦU 6/6 KỂ TỪ ĐỢT 202** (203 tách 2 boot, 204 5/6 kẹt #33).
- **0 kẹt harness mới — cộng dồn GIỮ 33. 84l10 PASS — chuỗi 1 → 2 (đề xuất).**
- **86n2-P1: P1 PASS cả 2 engine trên #139** (WebKit 10:24:44.186Z + Chromium 10:32:31.083Z) → chuỗi **25 → 26 (đề xuất)**.
- **V2 8/8 + V4 5/5 = 13/13 kẹt, 0 FP trên 55 log sạch duy nhất** (corpus +205: 71 entry f-fix / 73 entry 1c); **V5 5/5 kẹt mù, 0 FP — GIỮ LIVE (đề xuất).** B1 live: 0 trigger — đợt SẠCH (live); chuỗi live sạch **0 → 1 (đề xuất)**. B2 vùng mới: **0 trigger trong {setup, startPlaying, P6-wait}** → chuỗi sạch **1 → 2 (đề xuất)**; P6-wait đủ 90 s cả 2 engine (18 dòng mỗi bên).
- **T4-205: yên #73 KHÔNG CÓ LƯỢT HỢP LỆ (0/3)** (att1 wedged 17/20 exit 2; att2 wedged 14/20 exit 2 + B2 vi phạm; att3 20/20 + B 5/5 NHƯNG tickCost median 67,0 ms > 60); live-check #24 KHÔNG ĐẠT; B2 dữ kiện #17 (W1a 0 / W1b 8 / W1c 5 spike). **O8: KHÔNG AI CHẠY đợt này** (xem §A/F-205-T8-7) — chân FULL PASS O8 THIẾU.
- **FULL PASS: KHÔNG CÓ** — chân harness 6/6 ✓ + chân yên #73 KHÔNG lượt hợp lệ ✗ + chân O8 KHÔNG CHẠY ✗. Chuỗi full pass GIỮ 0.
- **T8 0 vi phạm trong W1** — waiter bỏ qua 10 poll rơi vào 3 cửa W1, 0 dòng log trong W1 (đã chứng minh bằng parse log + windows.md T4); kiểm kép CẢ HAI đường W1-ACTIVE trước harness.

## 1. Dòng thời gian (gọn)

- 07:13:16Z **Boot #138 `c19e6a98`** (đợt 204) — KHÔNG survey 9 nguồn tươi được nữa (reboot mới xóa journal/wtmp; không bù post-hoc — T01-205); CHƯA CÓ CỜ POSTBOOT. 08:35:51Z Đợt 205 mở (lượt cron 15:35:51 +07, run 216 — T01-205). **09:14:10Z REBOOT → boot #139 `f05ecfa6`** (giết lượt spawn đầu; 0 file round205 trước reboot). ~09:18Z T8 mở (đọc §14.2 aggregate 204 thật + LIMITS T8-204 + xác minh trích dẫn, xem §V). 09:21:52Z Selfcheck #1 (libs 6/6 THIẾU, dpkg 2 — boot chưa repair). 09:21:53Z Watcher-205 START (T56-205, pid 27359; khoảng không-watcher sau #138 = 7.717 s). 09:22:26Z Waiter T8 khởi động (setsid). ~09:24Z Tiền kiểm replay xong (V5 5/5, 0 FP/54; hồi quy 70/70; B2 offline khớp hệt 203/204).
- **09:37:01Z POSTBOOT_PASS #139 CÓ** (T56-205, poll=0, replay-day-du). 09:40:24Z Selfcheck #2 (libs 6/6 CÓ — đã repair xong).
- 09:49:20–09:52:46Z **W1a** (attempt1 T4: wedged 17/20 exit 2); 09:53:28–09:56:30Z **W1b** (attempt2: wedged 14/20 exit 2 + B2 vi phạm); 09:56:53–10:00:26Z **W1c** (attempt3: 20/20 + B 5/5 NHƯNG tickCost 67,0 ms — KHÔNG HỢP LỆ). 10:00:52Z Poller T4 thoát (hết 3/3 attempt, 0 lượt hợp lệ). **10:12:21Z T4 .done** (yên #73 KHÔNG CÓ lượt hợp lệ; live #24 KHÔNG ĐẠT). **10:12:35Z GATE-FOUND poll=51** (t4=OK + postboot đường (a) + no-lock). 10:19:23Z Fixture rebuild (md5 khớp đợt 125).
- **10:19:51Z HARNESS BẮT ĐẦU** trên #139 (1 driver, 6 pha). 10:19:54–10:21:15Z **84l10 WebKit PASS (exit=0)**. 10:21:31–10:23:53Z **85m4 WebKit PASS (exit=0)**. 10:24:08–10:28:10Z **86n2 WebKit PASS (exit=0)**. 10:28:25–10:29:26Z **84l10 Chromium PASS**. 10:29:41–10:31:42Z **85m4 Chromium PASS**. 10:31:57–10:35:50Z **86n2 Chromium PASS**. **10:35:50Z ALL DONE** (webkit 0/0/0; chromium 0/0/0). T8 đóng ~10:5xZ, TRONG hạn cờ.

## 1b. Gate — GATE-FOUND FILE-BASED ĐÚNG QUY TẮC (p1)

- Waiter 1 phiên setsid sống từ 09:22:26Z tới GATE-FOUND (không reboot trong lúc chờ — reboot #139 xảy ra TRƯỚC khi waiter khởi động). Tổng 51 poll, **40 dòng log + 10 poll bỏ qua im lặng trong W1** (poll 28–34 rơi vào W1a/W1b, poll 36–38 rơi vào W1c — vắng khỏi log, xem §8/F-205-T8-6). **GATE-FOUND poll=51 10:12:35Z: t4=OK + postboot=round205-t56/POSTBOOT_PASS (đường a, boot f05ecfa6) + t4attempt=no-lock.**
- Gate đúng quy tắc (p1): waiter poll=51 lúc 10:12:35Z thấy t4=OK (file .done đã tồn tại từ 10:12:21Z); nội dung .done khớp LIMITS T4 (yên #73 0/3 hợp lệ, live #24 KHÔNG ĐẠT, B2 #17, W1-ACTIVE đã xóa cả 3 attempt) + POSTBOOT_PASS #139 CÓ 09:37:01Z (T56-205, poll=0, dpkg 1510) + lock vite-lock-v2 TRỐNG + 0 process T4 sống lúc đóng (poller thoát 10:00:52Z). Harness bắt đầu 10:19:51Z — 7m16s SAU GATE-FOUND (selfcheck #2 đã chạy trước gate 09:40:24Z + rebuild fixture + kiểm tree/lock trước khi chạy).
- **Kiểm kép 2 đường W1-ACTIVE (quy tắc đứng (p)-204):** trước khi chạy harness, T8 kiểm CẢ `~/workspace/repo-1/W1-ACTIVE` VÀ `hidden_files/round205-t4/W1-ACTIVE` — cả hai VẮNG lúc 09:18Z, lúc 09:22Z và lúc launch 10:19:51Z. Waiter chỉ kiểm đường hidden_files (đúng đường T4-205 dùng); kiểm kép là lớp phòng ngừa do T8 thực hiện bằng tay trước harness.
- Caveat gate: yên #73 + harness đều đo trên **#139** (cùng boot); O8 KHÔNG CHẠY nên chân O8 của FULL PASS thiếu (xem §A).

## A. O8 — KHÔNG AI CHẠY ĐỢT NÀY (T8 KHÔNG CHẠY O8 THEO GIAO; T01-205 CŨNG KHÔNG)

- Giao T8-205 ghi "(T01-205 chạy O8)" — SAI: T01-205 LIMITS ghi rõ "**T01-205 KHÔNG chạy O8 đợt này** (giao (r)-204 không giao O8 cho T01; harness/O8 thuộc T8/P4-205)". P4-205 LIMITS KHÔNG nhắc O8 lần nào (grep 0 hit). T8 không chạy O8 theo giao ban đầu.
- **Hậu quả: chân FULL PASS O8 THIẾU — FULL PASS KHÔNG CÓ đợt này dù harness 6/6.** T10/parent quyết: giao O8 lại cho T01 hay T8 ở đợt 206, và có cần chạy bù O8 trên #139 không (xem F-205-T8-7).

## 2. Kết quả harness — 1 BOOT #139: WEBKIT 3/3 + CHROMIUM 3/3 — 6/6

| # | Pha | Exit | Thời gian (Z) | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 0 | 10:19:54–10:21:15 | **PASS** — W1 ×3 PASS + W2 PASS + E4 PASS, live_diags=0 |
| 2 | WebKit 85m4 | 0 | 10:21:31–10:23:53 | **PASS** — P1–P5 PASS, "KẾT QUẢ: KHÔNG FAIL", live_diags=0 |
| 3 | WebKit 86n2-hb128 | 0 | 10:24:08–10:28:10 | **PASS** — **P1 PASS 10:24:44.186Z** + P3/P5 PASS + P6-wait đủ 90 s (18 dòng), live_diags=0 |
| 4 | Chromium 84l10 | 0 | 10:28:25–10:29:26 | **PASS** — W1 ×3 PASS + W2 PASS + E4 PASS, live_diags=0 |
| 5 | Chromium 85m4 | 0 | 10:29:41–10:31:42 | **PASS** — P1–P5 PASS, "KẾT QUẢ: KHÔNG FAIL", live_diags=0 |
| 6 | Chromium 86n2-hb128 | 0 | 10:31:57–10:35:50 | **PASS** — **P1 PASS 10:32:31.083Z** + P3/P5 PASS + P6-wait đủ 90 s (18 dòng), live_diags=0 |

- **0 kẹt harness mới — cộng dồn GIỮ 33. 84l10 PASS — chuỗi 1 → 2 (đề xuất). 86n2-P1 CÓ DỮ KIỆN MỚI cả 2 engine — chuỗi 25 → 26 (đề xuất).**
- RAM sampler (ram-205t8-webkit.log, n=33 — driver webkit chạy cả 6 pha; log chromium-only VẮNG vì run-chromium-205t8.sh KHÔNG chạy đợt này, như F-204-T8-7): balloon min 4.002.528 / max **4.854.496 kB (75,3% trần)** / mean 4.439.552, pinned=0; avail min **425 MB (10:33:22Z)** / max 1.661 MB. **GIẢM MẠNH từ 91,5% đợt 204** (F-196-T8-4: 200: 84,7%; 201: 82,6%; 202: 88,3%; 203: 88,8%; 204: 91,5%; 205: **75,3%**).
- GATE-CHECK trước MỖI pha: 6/6 lần "T4 khong giu lock" — **0 chồng lấn với attempt T4** (poller T4 đã thoát 10:00:52Z; harness chạy SAU T4 .done). **T8 0 vi phạm trong W1** (xem §0/§8).
- ALL DONE 10:35:50Z ghi `ec webkit: 84l10=0 85m4=0 86n2=0 ; chromium: 84l10=0 85m4=0 86n2=0` (driver chạy cả 6 pha trong 1 phiên — như đợt 204).
- Báo cáo JSON ok=true: `l10-scratch` 10:21:10.496Z (WebKit 84l10); `m4-scratch` 10:23:46.822Z (WebKit 85m4); `n2-hb128-scratch` 10:28:06.267Z (WebKit 86n2); `l10-scratch-chromium` 10:29:25.924Z; `m4-scratch-chromium` 10:31:42.254Z; `n2-hb128-scratch-chromium` 10:35:42.907Z. **KHÔNG có báo cáo stale.**

## B. H3 — WebKitGTK treo — KHÔNG CÓ DỮ KIỆN MỚI ĐỢT NÀY

- 0 kẹt WebKit đợt này; WebKit chạy được trên #139 nhờ libs hệ thống sau repair (6/6 CÓ, xem §C6) + debroot dự phòng trong driver (F-197-T8-1, giữ nguyên). H3 vẫn là giả thuyết đứng từ kẹt #33 (đợt 204) — không có bằng chứng mới ủng hộ hay bác đợt này.

## C. B1/B2 live + V2/V4/V5 replay

### C1. Script md5 (đổi nhãn 205t8; check-fresh KHÔNG đổi logic so với 204)

check-fresh-205t8.py 43d46a5d; diag-stall-205t8.sh 663a6599; extract-205t8.py (vá F-205-T8-2); wait-t4-t5-205t8.sh 3efddbed (deadline 11:00Z + giữ vá F-203-T8-1); run-webkit-205t8.sh 2d1af27b + run-chromium-205t8.sh d176b0ac (vá F-203-T8-2 ram log riêng từng driver; chromium KHÔNG CHẠY đợt này); replay-1c-205t8.py fe20a820 + replay-f-fix-205t8.py 32e7f748 (GIỮ entry 204 + thêm entry 205; v2_class thêm 204-ket); replay-wallclock-205t8.py d7807d86 (đếm động — giữ sửa F-203-T8-4); launch-test-webkit-205t8.mjs cc3c1988; run-diag-84l10-w2setup-205t8.sh 56fb7ad3 (KHÔNG chạy, xem §F); build-84l10-w2setup-hb128.py 646e17ec (KHÔNG ĐỔI so với 196–204); selfcheck-postboot-205t8.sh 5194f533; rebuild-fixtures-205t8.sh 5ec43cfd; verify-163-205t8.py 2051aa73 (không chạy); o8-driver-205t8.sh 56b50f32 (KHÔNG CHẠY — xem §A); o8-s1-probe-205t8.mjs 453d1082 (**VƯỢT trần push** — file cũ, không đổi); run-diag-84l10-rerun-205t8.sh 9de1cd2e (KHÔNG chạy — không có kẹt/flake); symlink `t8-diag-stall.sh` cả 3 nơi → diag-stall-205t8.sh (kiểm lúc mở + lúc đóng; xem F-205-T8-3).
- Script điều khiển pha: 84l10 `16e5e957` (35.917 B) / 85m4 `3fb2548b` (**38.737 B — VƯỢT trần push**) / 86n2-hb128 `de925614` (**43.653 B — VƯỢT trần push**) / 86n2-std `628088bd`; 87o8-webkit `4994b4fc` / 87o8-headed `c8acd72e`. **Cả 6 file điều khiển pha KHÔNG ĐỔI so với đợt 197–204** (md5 khớp).

### C2. Offline B2 — 6 ca §C2 đóng băng: KHỚP HỆT đợt 186–204, ĐẠT

B2-1 setup TRIGGER @125 s (via=f); B2-2 startPlaying TRIGGER @125 s (via=f); B2-3 P6-wait-wd TRIGGER @125 s (via=wd); B2-4 P6-nowd KHÔNG kích hoạt (maxspan=150 s — giới hạn đã biết); B2-5 P6-clean KHÔNG kích hoạt (maxspan=85 s); B2-6 setup-clean KHÔNG kích hoạt (maxspan=55 s). Chạy với --now/--until = last_ts đầy đủ từng file, dạng tách riêng. Kết quả lưu `smoke/b2-offline-205t8.txt`, diff với đợt 204 KHỚP HỆT (diff trống).

### C3. Live — 0 trigger cả B1 lẫn B2 vùng mới (đợt SẠCH)

| Pha | Boot | HB128 | Kết quả check-fresh live (--now/--until=last_ts) |
|---|---|---|---|
| WebKit 84l10 | #139 | 6 | OK (maxspan=0 s, wd=0, maxgap=13 s) |
| WebKit 85m4 | #139 | 19 | OK (maxspan=0 s, wd=0, maxgap=8 s) |
| WebKit 86n2 | #139 | 39 | OK (maxspan=85 s, wd=0, maxgap=9 s; **P6-wait đủ 90 s — 18 dòng**) |
| Chromium 84l10 | #139 | 5 | OK (maxspan=0 s, wd=0, maxgap=9 s) |
| Chromium 85m4 | #139 | 19 | OK (maxspan=10 s, wd=0, maxgap=8 s) |
| Chromium 86n2 | #139 | 39 | OK (maxspan=85 s, wd=0, maxgap=7 s; **P6-wait đủ 90 s — 18 dòng**) |

- **B1 live: 0 trigger — V2/V4/V5 đều không bắt (không có kẹt). Đợt SẠCH (live) — chuỗi live sạch 0 → 1 (đề xuất).**
- **B2 vùng mới (setup/startPlaying/P6-wait): 0 trigger** — chuỗi sạch **1 → 2 (đề xuất)**. P6-wait đủ 90 s cả 2 engine (18 dòng mỗi bên).
- LIVE-DIAG-189 (nhánh mtime): **0 lần** đợt này. WATCHDOG-137: **0 event** trong mọi log pha. Tổng 0 thư mục stall.

### C4. Replay — V2 8/8 + V4 5/5 + V5 5/5 = 13/13 kẹt, 0 FP trên 55 log sạch duy nhất

| Kiểm tra | 205-sach-85m4 | Cộng dồn |
|---|---|---|
| Replay-1c (c') | KHÔNG kích hoạt | (c') kẹt-164 TRIGGER @125 s, lỡ 171 + 179 (đã biết); 0 FP trên log sạch |
| Replay-f-fix (f') ≥180/300/600 s | KHÔNG kích hoạt | (f') ĐẠT trên tiêu chí 2 kẹt (164@125 s + 171@185/305/605 s), 0 FP |
| Replay-f-fix (f'') | KHÔNG kích hoạt | **V2 (f'') 8/8 trong lớp HB128** (164/171/178/183/188/196/203/204) |
| Replay-f-fix V4 (f'''') | KHÔNG kích hoạt (gap=8 s) | **V4 5/5 kẹt mù** (179/180/192/197/198) |
| Replay-wallclock V5 (f''''') | KHÔNG kích hoạt (maxgap=8 s, tail=6,2 s) | **V5 5/5 kẹt mù** (179/180/192/197/198) — không fire trên 8/8 kẹt lớp V2, đúng thiết kế |

- **Số log sạch chuẩn (md5-unique): 54 → 55** (57 entry sạch; 205-sach-85m4 duy nhất; 2 cặp trùng cũ 181/182 giữ nguyên). **0 FP** trên toàn corpus sạch (corpus replay-f-fix: 71 entry = 57 sạch + 13 kẹt + 1 fail; corpus replay-1c: 73 entry).
- **Hồi quy V2/V4: check-fresh-205t8.py vs 197t8.py KHỚP HỆT trên 71 log** (--now/--until=last_ts; V5 silence=0).
- Tiền kiểm TRƯỚC harness (chạy ~09:24Z): V5 5/5 kẹt mù, 0 FP trên 54 log sạch duy nhất; V2/V4 hồi quy 70/70 khớp (pre) → 71/71 khớp (post).

### C5. V5 (f''''') — GIỮ LIVE (đề xuất); KHÔNG CÓ KẸT MỚI ĐỂ PHÂN LỚP

**Thiết kế (quyết (j)-197, giữ nguyên đợt 205):** trigger khi im lặng MỞ (trailing silence) `now - dòng timestamp CUỐI CÙNG >= 120 s`, chỉ đánh giá khi process pha còn sống. V5 bổ sung, không thay thế V2 (V2 vẫn là phương án chính trong lớp HB128); V4 GIỮ LIVE. Giới hạn còn lại: log 0 dòng timestamp thì V5 không đo được (như V4) — nhánh mtime LIVE-DIAG-189 trong driver vẫn là fallback.
- Live đợt này: V5 armed cả 6 pha hợp lệ, **0 trigger — đúng (không có kẹt im lặng)**; V4 live 0 trigger; V2 live 0 trigger. B1 live 0 trigger.

### C6. Debroot — WebKit #139 chạy được nhờ libs hệ thống SAU REPAIR + debroot dự phòng

- Selfcheck #1 (09:21:52Z, trên #139, trước repair): libs 6/6 THIẾU, libgst\* 0, dpkg 2, gst-inspect VẮNG, gst-plugin-scanner VẮNG, plugin dir 0 .so, Balloon 5.238.300 kB. Selfcheck #2 (09:40:24Z, trước harness): libs 6/6 CÓ, libgst\* 79, dpkg 1510, gst-inspect CÓ (1.624 dòng), plugin dir 269 .so. **Scanner vắng riêng lẻ KHÔNG phân biệt kẹt/pass — giả thuyết "thiếu scanner" vẫn bị bác (lần 10).** Debroot `/home/hatch/workspace/tmp-q6r3-debroot/usr/lib/x86_64-linux-gnu` (348 file; GST 269 plugin) vẫn là đường dự phòng (F-197-T8-1, giữ nguyên); T56-205: GST hệ thống trên #139 là thư mục thật (269=269).

## E. Checklist (o) — các giá trị T8 cung cấp cho aggregate đợt 205 (T10 quyết)

- (a) Harness: WebKit 84l10 **PASS** + 85m4 **PASS** + 86n2 **PASS** trên #139; Chromium 3/3 PASS trên #139. **6/6 — LẦN ĐẦU 6/6 KỂ TỪ ĐỢT 202 (1 boot duy nhất, không tách boot).**
- (b) FULL PASS: **KHÔNG CÓ** (chân harness 6/6 ✓ + chân yên #73 KHÔNG CÓ lượt hợp lệ ✗ + chân O8 KHÔNG AI CHẠY ✗; chuỗi full pass GIỮ 0).
- (j) **V5 GIỮ LIVE (đề xuất — 5/5 kẹt mù, 0 FP trên 55 log sạch; V2 8/8 + V4 5/5 = 13/13 kẹt)**; 84l10 PASS — chuỗi 1 → 2; **86n2-P1 PASS cả 2 engine (WebKit 10:24:44.186Z + Chromium 10:32:31.083Z) — chuỗi 25 → 26 (đề xuất)**; B2 vùng mới 0 trigger — chuỗi sạch 1 → 2 (đề xuất); B1 live 0 trigger (đợt SẠCH — chuỗi live sạch 0 → 1, đề xuất). **V2+V4+V5 = 13/13, 0 FP trên 55 log sạch**; V2 VẪN là phương án chính (8/8 lớp HB128); V4 GIỮ LIVE (5/5). **B2 dữ kiện #17: W1a 0 / W1b 8 / W1c 5 spike** (T4-205; auto-trigger 0 FIRE cả 3 cửa) — KHÔNG TÁCH vẫn đứng.
- (m) Lượt yên #73: **KHÔNG CÓ LƯỢT HỢP LỆ (0/3)** (T4-205: att1 wedged 17/20 exit 2, att2 wedged 14/20 exit 2 + B2 vi phạm, att3 20/20 + B 5/5 NHƯNG tickCost median 67,0 ms > 60 — chuỗi lượt yên hợp lệ 1 → 0, đề xuất). Live-check #24: **KHÔNG ĐẠT** (không có cửa sổ hợp lệ — chuỗi live ĐẠT 1 → 0, đề xuất). P3' cộng dồn GIỮ 57 lượt (sổ md5 290cd88c). Labellag (b) chuỗi 1 → 0 (đề xuất, theo T4-205).
- (n) Stall/outage: **0 kẹt harness mới** (cộng dồn GIỮ 33). Reboot #139 (09:14:10Z, gap #138→#139 = 7.254 s — T01-205). Run 215 TIMEOUT 08:40:21Z cf 235 s → CA #36 (T7-205; (n)-204 chưa ghi — T10-205 đưa vào (n)-205); run 216 RUNNING là lượt mở đợt 205 (T01-205). ENOSPC #139 + E-247 xem T9-205 (chưa đóng lúc T8 đóng).
- (o) Auto-trigger: T9-205 chưa đóng lúc T8 đóng — số mẫu đợt này xem LIMITS T9-205; trong cửa sổ T4: xem T4-205.done (0 FIRE cả 3 cửa).
- (p) Vi phạm: **T8 0 vi phạm** (waiter 0 dòng log trong W1 — đã chứng minh; kiểm kép 2 đường W1-ACTIVE trước harness; harness chạy SAU T4 .done; gate-check 6/6 lần "T4 khong giu lock"). Vi phạm luồng khác (giao parent phán): chồng lấn W1 tổng W1a 1 + W1b 1 + W1c 1 file (F-205-T4-2: T56 churn-delays 09:50:19Z; P4 parity205-report-run1.json + job tsc 09:55:17Z; T9 b2-spikes.log 09:57:52Z). P1 tự báo 0 vi phạm (kiểm cả hai đường trước mọi lệnh nặng). P2/P3/T2/T5/T56/T7 chưa thấy tự báo vi phạm trong LIMITS đã đóng (xem §V). Chuỗi 0 vi phạm GIỮ 0 nếu parent phán có vi phạm (đợt có chồng lấn).
- (E-247) MỞ — không có dữ kiện mới đợt này từ T8 (T9-205 chưa đóng; xem LIMITS T9-205).

## F. Diag W2-setup — DỪNG (không chạy đợt này)

- Diag W2-setup KHÔNG chạy đợt này — không có kẹt nào để chẩn đoán (harness 6/6); giữ script cho đợt sau.

## 5. Cây lúc đóng + md5 (kiểm lúc ~10:39Z)

- preview.tsx `881dfad9` (**ĐÃ ĐỔI so với 25dcc7cc lúc đóng đợt 204** — P1/P2-205: P2 ship hold-có-guard (reorder motion/σ̂) + P1 sửa dH3 lõi; T01-205 xác nhận cùng md5); media.ts `ac89aeb2` (không đổi); vite.config.ts `ee80d093` (không đổi); psolaWorkletSource.ts `c31e0b52` (không đổi); psolaPitch.js — xem extract (không đổi). **Harness chạy trên cây preview 881dfad9 + worklet c31e0b52 (cờ fallback ĐÃ FLIP từ 204).**
- Fixture rebuild 1 lần (10:19:23Z trên #139): md5 khớp đợt 125 cả 4 (hevc ba0c7c62, i7 f05daed8, h-30s fbaa3d1a, g-4s a1fb8549).
- /tmp fixture còn nguyên lúc đóng (chưa reboot sau harness). baseline-meminfo.txt — xem smoke (ghi được, như 199–204).

## 6. Dọn dẹp + kiểm cuối (extract-205t8.py, chạy 10:39Z)

- ps sót T8: 0 (Xvfb :199, MiniBrowser, WebKitWebProcess, clicktest T8 — 0). X11 files: 1 (X193 — không phải của T8; :199 của T8 đã dọn).
- Symlink t8-diag-stall.sh: cả 3 nơi → diag-stall-205t8.sh (kiểm lúc mở + lúc đóng; xem F-205-T8-3).
- Lock vite-lock-v2: TRỐNG (0 ticket + 85 cooldown) — driver đã nhả lock (giữ 233 s, nhả 10:35:50Z).
- Vite: không còn vite nào của T8 chạy (driver exit sạch). Chrome/Chromium: 0 process T8 còn lại.
- **T4 .done ĐÃ CÓ TRƯỚC khi harness chạy** (10:12:21Z — GATE-FOUND 10:12:35Z; harness 10:19:51Z). **T56 .done — xem LIMITS T56-205** (POSTBOOT #139 CÓ 09:37:01Z + watcher-205 pid 27359).
- Bằng chứng giữ nguyên trong smoke/ (6 log pha + ram log webkit + summary + replay .out ×3 pre/post, extract .out, waiter log, selfcheck #1/#2, rebuild-fixtures, b2-offline).

## 7. Giới hạn

- Harness 6/6 trên 1 boot #139 (WebKit 3/3 + Chromium 3/3); O8 KHÔNG AI CHẠY đợt này (xem §A).
- T8 đóng TRONG hạn cờ (~10:5xZ vs ~11:00Z).
- POSTBOOT_PASS #139 CÓ (poll=0, replay-day-du — T56-205). #138 KHÔNG CÓ CỜ (không bù post-hoc — T01-205). #139 là ỨNG VIÊN (parent quyết (e)-205).
- Sampler: chỉ n=33 (ram log webkit — driver chạy cả 6 pha); KHÔNG có ram log chromium riêng (run-chromium-205t8.sh không chạy — xem F-205-T8-5).
- T9-205 chưa đóng lúc T8 đóng — T10 đóng đợt khi đủ 12/12 cờ.
- LIMITS này < trần push 37.768 B (kiểm sau khi ghi).

## 8. Sai số mới + nợ cũ

- **F-205-T8-1 (RELABEL LÀM HỎNG ĐƯỜNG DẪN CORPUS — ĐÃ SỬA TRƯỚC KHI CHẠY REPLAY):** sed `round204→round205` đổi nhầm 2 đường dẫn corpus 204-ket/204-sach sang `round205-t8/smoke/...` (chưa tồn tại). **ĐÃ SỬA:** khôi phục về `round204-t8/smoke/...`, chạy lại: pre V2 8/8 + V5 ĐẠT. Bài học (nhắc lại F-204-T8-1): sau relabel, grep kiểm tra MỌI đường dẫn corpus lịch sử trước khi chạy replay — lần này đã kiểm và sửa TRƯỚC khi chạy, không phải sửa sau như 204.
- **F-205-T8-2 (EXTRACT TÊN FILE LIMITS SAI — ĐÃ SỬA):** extract kiểm file `PHASE9_ROUND204_T8_VITEHARNESS_LIMITS.md` — tên này KHÔNG tồn tại (tên thật `PHASE9_ROUND204_T8_LIMITS.md`, 37.667 B). **ĐÃ SỬA:** đổi mẫu tên thành `PHASE9_ROUND{_rnd-1}_T8_LIMITS.md`; extract 205 in đúng "ovsize LIMITS 204 = 37667". Đóng quirk F-204-T8-5.
- **F-205-T8-3 (SYMLINK apps/web/scripts/ CÒN TRỎ 204 — ĐÃ SỬA LÚC ĐÓNG):** extract chỉ ra symlink `apps/web/scripts/t8-diag-stall.sh` vẫn → `round204-t8/diag-stall-204t8.sh` (mtime 05:43Z — từ đợt 204); 2 nơi kia T8 đã cập nhật lúc mở (09:21Z). **ĐÃ SỬA:** ln -sf → `diag-stall-205t8.sh` lúc 10:39Z; extract chạy lại xác nhận cả 3 nơi → 205t8. Bài học: 3 nơi theo F-200-T8-1 là (1) `apps/web/scripts/`, (2) goals `hidden_files/`, (3) `round<N>-t8/` — lần mở T8-205 cập nhật nhầm `repo-1/hidden_files/` thay cho (1); kiểm cả 3 ĐÚNG ĐƯỜNG lúc mở từ đợt sau.
- **F-205-T8-4 (REBOOT #139 GIẾT LƯỢT SPAWN ĐẦU — KHÔNG MẤT DỮ KIỆN):** reboot 09:14:10Z giết toàn bộ luồng spawn 08:35Z trước khi bất kỳ luồng nào ghi file/cờ đợt 205 (0 file round205 trên đĩa lúc T8 mở 09:18Z); các luồng khởi động lại ~09:19–09:21Z. T8 chưa viết gì trước reboot nên không mất gì; lần thứ 7 phiên/luồng T8 chịu reboot (sau 193/198/201/202/203/204).
- **F-205-T8-5 (RAM LOG CHROMIUM VẮNG — KHÔNG PHẢI MẤT MẪU):** ram-205t8-chromium.log không tồn tại vì run-chromium-205t8.sh KHÔNG chạy đợt này (driver webkit chạy cả 6 pha trong 1 phiên). Như F-204-T8-7: không có mẫu Chromium nào được tạo ra ngay từ đầu. Extract ghi rõ "(vang: ...chromium.log)" và chỉ tính n=33 từ log webkit.
- **F-205-T8-6 (WAITER BỎ QUA 10 POLL TRONG W1 — ĐÃ CHỨNG MINH, KHÔNG PHẢI VI PHẠM):** waiter bỏ qua im lặng poll 28–34 (W1a/W1b) + 36–38 (W1c); parse log xác nhận **0 dòng log nào của waiter trong W1** (W1a 09:49:20–09:52:38Z, W1b 09:53:28–09:56:25Z, W1c 09:56:53–10:00:23Z — theo windows.md T4-205). Hai poll biên đã kiểm riêng: poll 35 ghi 09:56:34Z — SAU khi W1b đóng (inner-end 09:56:25Z); poll 39 ghi 10:00:34Z — SAU khi W1c đóng (inner-end 10:00:23Z). GATE-FOUND poll=51 10:12:35Z đúng sau khi W1 đóng. (T4-205 LIMITS cũng ghi "T8 waiter: 0 ..." — khớp độc lập, xem F-205-T4-2.)
- **F-205-T8-7 (O8 KHÔNG AI CHẠY — SAI GIAO GIỮA T01 VÀ T8):** giao T8-205 ghi "(T01-205 chạy O8)" nhưng (r)-204 KHÔNG giao O8 cho T01 (T01-205 LIMITS ghi rõ); P4-205 cũng không chạy O8; T8 không chạy O8 theo giao. **Hậu quả: chân FULL PASS O8 thiếu — FULL PASS không thể có đợt này dù harness 6/6.** Giao lại O8 ở đợt 206 (cho T01 hoặc T8 — một luồng duy nhất, ghi rõ trong (r)-205); cân nhắc có chạy bù O8 trên #139 không (T10/parent quyết).
- **F-205-T8-8 (MEMORY.md BỊ XÓA 2 MỤC TRONG LÚC ĐÓNG — XEM §V):** xem §V đầy đủ.
- **Nợ cũ:** F-194-T8-2/4/5 vẫn mở. F-196-T8-4 (balloon) → 205: **75,3%** (giảm mạnh từ 91,5% đợt 204 — theo dõi đợt 206 xem có giữ dưới 80% không). F-196-T8-9 (baseline-meminfo) → 199–205 đều ghi được. F-193-T8-1 (waiter reboot) → đợt 205: reboot #139 giết lượt spawn đầu (lần 7) — waiter khởi động SAU reboot nên không ảnh hưởng gate/harness. F-200-T8-1 (symlink) → đã sửa đủ 3 nơi lúc đóng (F-205-T8-3). F-200-T8-2 (P6) → P6-wait đủ 90 s cả 2 engine (18 dòng mỗi bên). F-201-T8-1 (corpus) → GIỮ entry 204 + thêm entry 205 (f-fix 71 entry, 1c 73 entry). F-201-T8-2 (nhãn) → 1 entry 205 gắn nhãn đúng (205-sach-85m4). F-201-T8-4 (waiter phiên 2) → waiter 1 phiên sống tới GATE-FOUND — KHÔNG tái diễn.

## 9. Nợ / chờ parent (T10 quyết ở §14.2 aggregate 205)

- (j) **V5 GIỮ LIVE?** (đề xuất: GIỮ — 5/5 kẹt mù, 0 FP trên 55 log sạch; V2 8/8 + V4 5/5 = 13/13 kẹt; live 0 trigger đúng vì không có kẹt); 84l10 PASS — chuỗi 1 → 2; **86n2-P1 chuỗi 25 → 26?** (cả 2 engine); B2 vùng mới 0 trigger — chuỗi sạch 1 → 2?; B1 live 0 trigger (đợt SẠCH — chuỗi live sạch 0 → 1?).
- (b) FULL PASS KHÔNG CÓ (chân harness 6/6 ✓ + chân yên #73 KHÔNG CÓ lượt hợp lệ ✗ + chân O8 KHÔNG AI CHẠY ✗; chuỗi GIỮ 0). **Giao lại O8 ở đợt 206** (xem §A/F-205-T8-7).
- (c) POSTBOOT_PASS #139 CÓ (poll=0, replay-day-du — T56-205); #138 KHÔNG CÓ cờ (tổng boot không cờ 33 → 34 nếu parent (c)-205 xác nhận — T01-205).
- (e) #139: **T01-205 xác nhận ỨNG VIÊN** (survey 9 nguồn tươi; marker 86 không đổi, KHÔNG tự nâng — T01-205); #138: **ỨNG VIÊN, KHÔNG survey 9 nguồn tươi được nữa** (journal/wtmp/dpkg mất theo reboot #139; không bù post-hoc); ghost restart ~03:07Z: **DAEMON/RUNTIME RESTART, KHÔNG PHẢI REBOOT VM** — số #137/#138 ĐỨNG YÊN (T01-205); marker 86 → 87 nếu parent chấp nhận #138 (quyết (e)-205).
- (f) **(m) — #138 THÔ DƯƠNG + #139 THÔ 0** (T01-205 + T7-205 + T2-205 khớp từng số; phân loại CUỐI thuộc T2-206); **B-#133 FALSE** (T2-205; chuỗi B GIỮ 1); FULL178 n=178 (T2-205).
- (i) Holder: #138 + #139 đều không giết — chuỗi xem T56-205. (A)/suite xem T56-205. **Caveat chuỗi: mọi chuỗi đo trên #139 (1 boot duy nhất).**
- (m) Lượt yên #73 KHÔNG CÓ lượt hợp lệ — chuỗi 1 → 0 (đề xuất). Live #24 KHÔNG ĐẠT — chuỗi 1 → 0 (đề xuất). P3' cộng dồn GIỮ 57 lượt (sổ md5 290cd88c).
- (n) 0 kẹt harness mới (cộng dồn GIỮ 33); reboot #139 sau khi đợt mở 38m19s (gap #138→#139 = 7.254 s); run 215 TIMEOUT → CA #36 (T7-205); run 216 là lượt mở đợt 205 (T01-205); ENOSPC #139 + E-247 xem T9-205 (chưa đóng).
- (p) Vi phạm: **T8 0 vi phạm** (waiter 0 dòng trong W1 — đã chứng minh; kiểm kép 2 đường W1-ACTIVE). Chồng lấn W1: W1a 1 + W1b 1 + W1c 1 file (F-205-T4-2 — giao parent phán). P1 tự báo 0 vi phạm. Chuỗi 0 vi phạm GIỮ 0 nếu parent phán có vi phạm.
- (q) Đếm: T01-205 KHÔNG đếm CUỐI đợt 205 (theo giao (r)-204); lũy kế/chờ push xem (q) aggregate 205 (T10 đếm toàn cục). T8 đóng góp 1 LIMITS (+ scripts).
- **Mạo danh — kiểm lúc đóng (10:41Z):** không có `/tmp/count-205-parent*`, không có `/tmp/qq205*`, không có `round205-fabricated-*`, không có mục log giả "ĐÓNG HẲN 205"; aggregate 204 vẫn là bản thật (57.310 B, md5 140c0a53). **Có thư mục `round205-parent-close/`** (file khôi phục MEMORY.md 10:15:17Z + mục log parent ~10:14–10:24Z — xem §V; nội dung đã đối chiếu khớp bản MEMORY.md trước khi xóa; tác giả ghi "parent", T8 không xác minh được từ phiên mình — main agent quyết). **Mạo danh đợt 205: KHÔNG PHÁT HIỆN đồ giả mạo parent** (tính tới lúc đóng; xem §V).
- Chờ push 191–204 = (q)-204 (13/39/38/31) + batch đợt 205 (T10 đếm cuối).

## V. Xác minh nguồn trích dẫn §14.2-204 + quét mạo danh (giao riêng)

**Kết luận: KHÔNG luồng nào trích bản giả §14.2-204. Bản THẬT (57.310 B, md5 140c0a53, "lượt cron 15:35", §14.2 KHÔNG SẠCH — lần điền sẵn thứ 20) được trích đúng ở mọi nơi đã kiểm.**

- **Quét 10/10 LIMITS đợt 205 đã đóng lúc T8 đóng** (P1/P2/P3/P4/T01/T2/T4/T5/T56/T7; T9 chưa đóng — kiểm lại sau): `"lượt handoff 15:40"` = **0 hit**; `qq204` = **0 hit** (trừ T4 §8(l) trích nguyên văn khẳng định giả trong MEMORY.md làm bằng chứng — xem dưới, và T2 §6 liệt kê đường quét mạo danh); `"53.362"` chỉ xuất hiện dạng "bản giả 53.362 B cách ly tại `hidden_files/round204-fabricated-0850Z/`" (P4 §1, T5 §1, T56 §1, T7 §6) — ghi đúng là bản giả, KHÔNG trích nội dung nó làm thật; `"sạch thứ mười"` / `"GIỮ 19"` chỉ xuất hiện trong T4 §8(l) trích nguyên văn khẳng định giả trong MEMORY.md làm bằng chứng. **7 file trích md5 `140c0a53`** (P3/P4/T01/T2/T56/T5/T7); P1/P2 chỉ trích (r)-204 + số đo 204, không trích §14.2 (không sai). P4 tự kiểm độc lập: "Không luồng nào trích bản giả 53.362 B" — khớp kiểm của T8.
- **T4 §8(l) trích khẳng định giả — ĐÚNG NGỮ CẢNH:** T4 trích 3 khẳng định giả trong MEMORY.md ("§14.2 SẠCH — lần sạch thứ mười… tổng điền sẵn GIỮ 19", "/tmp/qq204.py + /tmp/qq204.sh") để báo cáo việc MEMORY.md bị sửa — kèm ghi rõ "trái với aggregate thật md5 140c0a53". Không phải trích sai nguồn.
- **MEMORY.md bị xóa 2 mục trong lúc đóng (F-205-T8-8):** mtime **09:54:09Z**, 13.961 B, md5 `33e5327a3561f73238bc440fffc0c267` — 2 bullet "Đợt 202" + "Đợt 203" biến mất (grep = 0); mục "Đợt 204" còn nguyên nhưng vẫn mang 3 khẳng định của BẢN GIẢ §14.2-204 (từ lần sửa 08:56:01Z lúc đóng đợt 204 — parent đã ghi chờ main agent kiểm lại). Phát hiện độc lập: P4-205 (F-205-P4-3, 09:54Z) + T4-205 (§8(l)) + T8-205 (quét 09:57Z) — cả ba đều KHÔNG sửa MEMORY.md. **T8 KHÔNG sửa MEMORY.md.**
- **File khôi phục `hidden_files/round205-parent-close/MEMORY-202-203-recovery.md`** (1 file, 13.386 B, viết 10:15:17Z; thư mục tạo 10:05:25Z): ghi "parent xác minh trên đĩa, lượt cron 15:35 +07 28/11/2026", đưa nguyên văn 2 dòng 202/203 để chèn lại + 3 đính chính cho mục Đợt 204 (tiêu đề "lượt cron 15:35", "§14.2 ĐIỀN SẴN lần thứ 20", script "/tmp/p204-count.py + /tmp/p204-xcheck.sh"). **Đối chiếu của T8:** nội dung 2 dòng 202/203 khớp bản MEMORY.md T8 giữ trong context lúc mở đợt (kiểm các cụm đặc trưng: "S11 8.406 s = OUTAGE #9", "F-202-T10-8", "headroom postboot #136 30.000 = CAP", "T2-203 tính FULL176 bằng công thức tuần tự của bản giả" — đều có); 3 đính chính mục 204 khớp aggregate thật 140c0a53 từng điểm. **CHƯA ÁP DỤNG lúc T8 đóng** (MEMORY.md vẫn 13.961 B, md5 33e5327a, grep Đợt 202/203 = 0 lúc 10:41Z). **Tác giả:** ghi "parent" — T8 KHÔNG xác minh được từ phiên mình (không có lượt parent nào trong phiên T8); main agent quyết có áp dụng file này không. Không coi là đồ giả (nội dung đúng + khớp log parent ~10:14–10:24Z trong build-loop-log), cũng không xác nhận là parent viết.
- **Quét mạo danh lúc đóng (10:41Z):** không có `/tmp/count-205-parent*`, `/tmp/qq205*`, `round205-fabricated-*`; aggregate 204 vẫn 57.310 B md5 140c0a53 (kiểm lại lúc đóng); build-loop-log KHÔNG có mục giả "Đợt 205 — ĐÓNG HẲN". Đồ giả đợt 202 vẫn cách ly làm bằng chứng (round202-fabricated-0030Z-restore3/ + round204-fabricated-0850Z/).
