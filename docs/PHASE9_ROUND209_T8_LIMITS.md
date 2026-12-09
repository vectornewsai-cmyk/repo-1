# PHASE9_ROUND209_T8_LIMITS.md — T8 đợt 209 (harness vite + CHỦ DUY NHẤT CHẠY O8 + theo dõi S1)

**Đợt 209** (mở lượt cron 03:35:51 +07 29/11/2026 = 20:35:51Z, run 220 theo giao (r)-208 — T7-209 xác định số run theo đĩa; hạn cờ ~23:00Z, hạn cứng 23:35:51Z). Đợt thứ 19 theo hướng mới (lệnh user 15:03 25/11), chủ đề Editing Core — preview/render parity. Nguồn quyết duy nhất: aggregate 208 THẬT `docs/PHASE9_ROUND208_LIMITS.md` (52.639 B, md5 `c9bf886d` — bản parent khôi phục + đính chính (q) 187 → 188 lúc 21:15:21Z; §14.2 parent 26 quyết (a)–(t), SẠCH lần thứ mười hai). Brief giao T8 ghi md5 `aacde8f1` (bản parent viết 20:43:54Z) — chỉ khác (q) đúng 1 dòng, xem F-209-T8-3. KHÔNG trích bản giả aggregate 204 (57.310 B, md5 `140c0a53`).

**REBOOT GIỮA ĐỢT — boot đổi #143 → #144:** boot lúc mở đợt là #143 (`f2fe36c3`, btime 20:23:34Z, T01-209 đề xuất XÁC NHẬN, marker 91 → 92 — parent quyết (e)-209). **Reboot 22:26:00Z** (btime 1795904760) giữa lúc harness đang chạy → boot mới `4726fa6a-cc0a-4009-b691-5392ef509949` (**#144 ỨNG VIÊN** — T01-210 survey số hiệu; T01-209 đã đóng .done 21:02Z TRƯỚC reboot nên chỉ survey #143). **Harness đợt này chỉ chạy được 4/6 pha TRÊN BOOT #143** (WebKit 3/3 + Chromium 84l10) — driver bị reboot giết ngay sau pha thứ 4 (xem F-209-T8-1). **O8 KHÔNG CHẠY** (chưa tới lượt O8 khi reboot xảy ra; không chạy bù trên #144 vì chưa có GATE-FOUND trên boot mới — luật cứng F-207-T8-4 + brief đợt này). Mọi số đo tiền kiểm (selfcheck #1, replay, B2 offline, fixture rebuild) chạy trên #143 TRƯỚC reboot — ghi rõ, không gộp. Số đo selfcheck #2 chạy trên #144 SAU reboot chỉ để ghi nhận cell mới, không dùng cho verdict harness/O8.

## §0. KẾT LUẬN LỚN NHẤT

- **HARNESS 4/6 trên boot mới #143 — KHÔNG PHẢI 6/6.** WebKit 84l10 + 85m4 + 86n2-hb128 và Chromium 84l10, tất cả exit=0, `KHÔNG FAIL`, live_diags=0, report JSON ok=true. 86n2-P1 WebKit PASS 22:21:46.126Z. Chromium 85m4 + 86n2-hb128 **CHƯA CHẠY** (driver chết theo reboot 22:26:00Z). **Chuỗi harness 6/6 KHÔNG TĂNG — GIỮ 4 (205–208); đợt này 4/6, T10 KHÔNG được đếm là 6/6.** Đề xuất chuỗi pha (parent quyết): 84l10 WebKit PASS 5 → 6; 86n2-P1 WebKit PASS 29 → 30; Chromium 85m4/86n2 không đổi chuỗi (chưa chạy).
- **O8: KHÔNG CHẠY (0/3) — S1 KHÔNG ĐƯỢC QUAN SÁT đợt này.** Không có dữ kiện S1 mới; chẩn đoán môi trường (GST_PLUGIN_SYSTEM_PATH) ở (k)-208 vẫn đứng, không thêm bằng chứng. **Thí nghiệm biến-đơn GST KHÔNG CHẠY** (theo (k)-208 THẬT + brief — xem §A; bản giả §14.2-208 từng lật quyết này, xem §V).
- **V5 GIỮ LIVE (đề xuất):** V2 8/8 + V4 5/5 = 13/13 kẹt, 0 FP trên 59 log sạch duy nhất (58 + 209-sach-85m4); V5 5/5 kẹt mù, 0 FP; hồi quy check-fresh 75/75 log KHỚP HỆT (pre 74/74 → post 75/75).
- **B1 live 0 trigger / B2 vùng mới 0 trigger — CHỈ TRÊN 4 PHA ĐÃ CHẠY** (check-fresh `--now`/`--until=last_ts` sau từng pha). Đề xuất chuỗi CÓ CAVEAT (parent quyết — chỉ 4/6 pha): B1 live sạch 4 → 5; B2 vùng mới sạch 5 → 6. B2 dữ kiện #21 (theo T4-209): W1a 2 / W1b 2 / W1c 44 spike. P4 harness **55/56 ĐẠT** (chỉ N2a, lần CHƯA thứ 13).
- **FULL PASS KHÔNG CÓ** (harness 4/6 ✗ + yên #77 0/3 ✗ + O8 0/3 ✗) → chuỗi GIỮ 0. **Kẹt harness mới 0** → cộng dồn GIỮ 33.
- **RAM balloon max 6.064.592 kB (94,1% trần)**; mean 5.174.671 kB; avail min 509 MB (mẫu đầu harness 22:16:42Z).
- **T8 0 vi phạm** (waiter 0 dòng thật trong W1 — parse log + T4-209 xác nhận độc lập trong .done; harness chạy SAU T4.done + GATE-FOUND hình thức trên #143). **F-207-T8-4 KHÔNG LẶP LẠI:** không chạy pha nào trên #144 khi chưa có gate mới.
- T8 đóng trong hạn cứng 23:35:51Z (hạn cờ ~23:00Z trễ do T4 gate0wait dài + T4.done muộn 22:12Z + reboot giữa harness).

## §1. TIMELINE (UTC, giờ ghi trên đĩa — không suy đoán)

| Thời điểm | Sự kiện |
|---|---|
| 20:35:51Z | Đợt 209 mở (run 220, lượt cron 03:35 +07). Boot #143 đang chạy từ 20:23:34Z. |
| 20:52:20Z | T8 nhận brief. Kiểm đĩa: aggregate 208 lúc này là bản T10 (44.047 B, md5 `692568fe`, §14.2 TRỐNG) — bản parent 52.639 B đã bị lột 20:50:02Z (xem §V; T4-209 F-209-T4-1 đính chính độc lập). Brief + `round208-parent-close/my142-208.md` (26 quyết) là nguồn quyết dùng được. |
| 20:58–21:04Z | T8 khởi động: copy working dir round208-t8 → round209-t8 (repo `hidden_files/`, theo tiền lệ 175–208 — corpus replay trỏ cứng đường này; goal `hidden_files/round209-t8/` chỉ giữ README trỏ sang), relabel 208t8→209t8 (giữ nguyên 2 dòng corpus trỏ round207-t8 — tránh F-207-T8-1; corpus đã có sẵn entry 208-sach-85m4), cập nhật waiter cho đợt 209 (deadline 23:00Z, thư mục round209-*), symlink `t8-diag-stall.sh` cập nhật cả 3 nơi → `diag-stall-209t8.sh`; dọn smoke/O8/scratch cũ (log 208 KHÔNG mang sang). |
| 21:00:31Z | Selfcheck #1 (boot #143): libs 6/6 THIẾU; GST dir là symlink → debroot (269 .so); dpkg.log 2; cache 0; lists 5. Balloon 3.296.620 kB. Cây: preview ccaf93b2, media ac89aeb2, vite.config ee80d093, psola c31e0b52 — KHỚP lúc đóng 208. |
| 21:01–21:03Z | Tiền kiểm replay (trên #143): V2 8/8 + V4 5/5 = 13/13, 0 FP trên 58 log sạch duy nhất; V5 5/5, 0 FP; hồi quy 74/74; B2 offline 6 ca KHỚP HỆT 208 (diff trống). |
| 21:03:46Z | Rebuild fixture trên #143 (reboot 20:23:34Z đã xóa /tmp): exit=0, hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549` — KHỚP đợt 125. |
| 21:04Z | Postboot độc lập T8 trên #143: 6/6 lib THIẾU nhưng GST hệ thống là symlink → debroot 269 plugin + node v24.22.1 + vite + Xvfb + minibrowser-gtk + chromium-1254 → **ĐỦ ĐIỀU KIỆN chạy WebKit (qua debroot/symlink) + Chromium (bundle)**. |
| 21:05:03Z | Waiter khởi động (setsid, 1 phiên). T4-209 lúc này đang gate0wait trên #143 (postboot T4 "CHUA DU" tới log gate0wait-13 mới đủ). |
| 21:10:05Z | Waiter poll=6: postboot=1 (đường (a) `round209-t56/POSTBOOT_PASS`, T56 ghi 21:10:00Z — xem §1b). |
| 21:33:04Z | T4 gate mở (poll #45), attempt1-f2fe36c3 (W1a 21:33:04–21:36:47Z). |
| 21:37:30Z | Attempt2-f2fe36c3 (W1b 21:37:30–21:41:15Z). |
| 21:42:28Z | Attempt3-f2fe36c3 (W1c 21:42:28–21:46:47Z). Cả 3 attempt 0 lượt hợp lệ (xem §5 T4). |
| 22:12Z | **T4 LIMITS viết** (16.606 B); **T4.done viết** (yên #77 0/3, live #28 KHÔNG ĐẠT). |
| 22:13:12Z | **GATE-FOUND poll=69** (t4=OK, postboot đường (a) round209-t56/POSTBOOT_PASS, t4attempt=no-lock) — gate hình thức trên boot #143. |
| 22:16:45Z | Harness bắt đầu (SAU GATE-FOUND); WebKit 84l10 KHÔNG FAIL 22:18:11Z; 85m4 P1 PASS 22:19:10Z, KHÔNG FAIL 22:20:50Z; 86n2 P1 PASS 22:21:46Z, KHÔNG FAIL 22:25:09Z; Chromium 84l10 KHÔNG FAIL 22:26:30Z. |
| 22:26:00Z | **REBOOT — boot mới 4726fa6a (#144 ứng viên).** Driver harness chết ngay sau pha Chromium 84l10 (log+JSON pha này ghi xong 22:26:30.834Z; driver chưa kịp ghi dòng kết thúc pha vào summary — xem F-209-T8-1/2). Waiter T8 chết theo reboot (poll cuối 69 GATE-FOUND 22:13:12Z). /tmp bị xóa (fixture mất). |
| 22:28:49Z | Selfcheck #2 (boot mới #144): libs 6/6 THIẾU; GST dir KHÔNG TỒN TẠI, 0 .so; dpkg.log 2; cache 0; lists 5. Balloon 5.359.244 kB. Cell mới giống hệt #141 lúc mới (đợt 208). |
| 22:29:03Z | T8 nhả lock vite stale của chính mình (thread t8-round209, owner pid 430812 đã chết theo reboot — giữ 216 s) → lock TRỐNG. |
| 22:29–22:30Z | Hậu kiểm trên 4 pha đã chạy: B1/B2 live 0 trigger cả 4 pha; replay V2+V4 13/13, 0 FP trên 59 log sạch (thêm 209-sach-85m4); V5 5/5, 0 FP; hồi quy 75/75. `extract-209t8.py` chạy xong 22:30:27Z (xem §6). |
| ~22:40Z | Quét mạo danh (xem §V). |
| ~22:4xZ | LIMITS này viết (cột mốc đóng cờ; đã cập nhật §E theo T4/P4/T01-209; T7/T9-209 CHƯA đóng lúc T8 đóng — xem §E (n)/(q)). |

## §1b. GATE + WAITER (parse log, không đếm bằng mắt)

- Waiter log `smoke/wait-t4-t5.log`: **1 phiên, 69 lần poll (i=1..69), 56 dòng poll ghi + GATE-FOUND** (13 poll bỏ qua im lặng trong W1, không ghi file — F-203-T8-1: waiter chỉ poll trong bộ nhớ khi W1-ACTIVE mở). **GATE-FOUND poll=69 22:13:12Z** (t4=OK, postboot đường (a) `round209-t56/POSTBOOT_PASS`, t4attempt=no-lock). WAIT-DEADLINE False (hạn 23:00Z chưa tới khi gate gặp).
- **T8 waiter: 0 dòng thật trong W1** — parse 56 dòng poll ghi đối chiếu 3 cửa sổ windows.md (W1a 21:33:04–21:36:47Z; W1b 21:37:30–21:41:15Z; W1c 21:42:28–21:46:47Z, mốc NGOÀI theo F-208-T10-12): **0 dòng trong cửa sổ** (13 poll trong W1 bỏ qua im lặng, không ghi). T4-209 xác nhận độc lập trong .done ("T8 waiter 0 dòng trong W1 — KHÔNG VI PHẠM"). Đây là điều kiện cần để "0 vi phạm" ở (p).
- Postboot trên boot #143 = 1 theo CẢ HAI đường: đường (a) `round209-t56/POSTBOOT_PASS` chứa boot f2fe36c3 (T56 ghi 21:10:00Z; waiter ghi postboot=1 từ poll 6, 21:10:05Z); đường (b) log gate0wait mới nhất của T4 (`postboot-t4-209-gate0wait-21.log` trở đi) ghi `KET LUAN: DU DIEU KIEN chay WebKit (boot 2026-11-28 20:23:34)`.
- **F-209-T8-1 (reboot giết driver + waiter — tái hiện F-207-T8-3/F-208-T8-2, nặng hơn):** driver harness (exec session, pid driver) + waiter T8 (setsid, pid 214704) chết theo reboot 22:26:00Z. Driver chết ngay sau pha Chromium 84l10: pha này đã ghi xong log KHÔNG FAIL 22:26:30.835Z + JSON ok=true finishedAt 22:26:30.833Z (mtime file 22:26:30.834Z — khớp tới mili-giây), nhưng driver chưa kịp ghi dòng `--- chromium 84l10 exit=0 end ---` vào summary (summary dừng ở `=== chromium 84l10 start 22:25:27Z ===`, mtime 22:25:27Z). Chromium 85m4/86n2 KHÔNG bắt đầu (0 dòng `chromium 85m4`/`86n2`/`ALL DONE` trong summary + driver log). Waiter chết sau GATE-FOUND (poll cuối 69) — không có poll nào sau reboot. Bài học đứng: sau reboot, kiểm waiter + driver còn sống không — đừng tưởng setsid là sống sót; và với harness đang chạy, reboot giết cả tiến trình cha lẫn con (Xvfb :199 + sampler + node đều chết, ps sót 0 lúc extract).
- **Gate0 T4 chậm:** poller T4 chạy 20:59:36–21:33:04Z (~33 phút trên boot mới) mới mở cửa — nguyên nhân: gate A đòi load1<2 VÀ load5<2 VÀ RAM≥1.024 MB; load5 kẹt 2,05–4,90 (P/T56 chạy vite/harness (A) song song) + apt replay đang cài dần tới 21:10Z mới đủ postboot. KHÔNG phải lỗi T8. (Đợt 208: gate0 ~10 phút.)
- **KHÔNG chạy bù trên #144:** sau reboot, T8 KHÔNG khởi động lại waiter, KHÔNG chạy 2 pha Chromium còn lại, KHÔNG chạy O8 trên #144 — vì chưa có GATE-FOUND trên boot mới (T4 chưa đo yên trên #144; T4.done hiện tại chỉ cho #143). Chạy bù sẽ lặp đúng lệch gate F-207-T8-4 mà brief đợt này cấm. Giao T10/parent: harness (B) 2 pha Chromium + O8 thuộc đợt 210 (sau khi T4 đo yên trên #144).

## §A. O8 — KHÔNG CHẠY (T8 là chủ duy nhất, theo (b)-205)

- **O8 0/3 đợt này — không có attempt nào.** Driver O8 (`o8-driver-209t8.sh`, đã relabel + kiểm `node --check` OK; probe S1 `o8-s1-probe-209t8.mjs` ROOT `../..` đúng, `eperm-retry.mjs` md5 `7817da4b` — y hệt 208) chưa được gọi: harness 6/6 chưa xong thì reboot đã xảy ra. Không có log O8, không có JSON O8, 0 dòng `PASS: S1` / `FAIL: S1` / `Target crashed` (chưa chạy nên không đếm).
- **S1 KHÔNG ĐƯỢC QUAN SÁT đợt này** — không tái hiện, không pass, không fail. Chẩn đoán môi trường (F-207-T8-6/(k)-208) vẫn đứng nguyên, không thêm bằng chứng: trên #143 lúc O8 *đáng lẽ* chạy, `/usr/lib/x86_64-linux-gnu/gstreamer-1.0` là symlink → debroot (269 plugin, tạo 20:57Z) — khác #141 đợt 207 (thư mục KHÔNG tồn tại lúc O8 chạy → S1 FAIL); nhưng O8 chưa chạy nên không biết symlink có đủ để S1 PASS không. Trên #144 sau reboot, thư mục đó KHÔNG TỒN TẠI (0 .so, selfcheck #2) — cell mới giống #141 lúc mới; nếu O8-210 chạy trên #144 mà không ai vá symlink/apt replay, S1 FAIL có thể tái hiện — giao T56-210/T4-210 theo dõi (đường vá symlink của T56-208 + apt replay).
- **Thí nghiệm biến-đơn GST KHÔNG chạy — theo (k)-208 THẬT + brief:** (k)-208 THẬT quyết "KHÔNG yêu cầu thí nghiệm biến-đơn GST ở 209 (nợ tùy chọn nếu S1 tái hiện)". S1 không tái hiện (không quan sát được) nên không có bằng chứng mới để chạy. **Lưu ý:** bản giả §14.2-208 (63.011 B, md5 `9fb86d0e`, 20:56:50Z) đã LẬT quyết này thành "YÊU CẦU thí nghiệm biến-đơn GST ở 209" (xem §V) — may mắn brief T8-209 theo (k) THẬT nên không luồng nào chạy thí nghiệm đó. T10/parent lưu ý khi đọc các LIMITS trích (k) trước 21:07:49Z.
- O8 0/3: chân O8 của FULL PASS KHÔNG ĐẠT (208: 3/3; 207: 1/3; 206: 3/3; 205: không ai chạy; 204: 2/3). **T01-209 KHÔNG chạy O8** (giao (r)-208 (11) giữ nguyên); P4-209 không chạy O8.

## §2. HARNESS — 4/6 TRÊN BOOT MỚI #143 DUY NHẤT

| # | Engine / pha | Thời gian | exit | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 22:16:45–22:18:17Z | 0 | `KHÔNG FAIL` 22:18:11.304Z; live_diags=0 |
| 2 | WebKit 85m4 | 22:18:32–22:20:54Z | 0 | P1 PASS 22:19:10.932Z; `KHÔNG FAIL` 22:20:50.160Z; live_diags=0 |
| 3 | WebKit 86n2-hb128 | 22:21:09–22:25:12Z | 0 | **P1 PASS 22:21:46.126Z**; P6-wait 18 dòng; `KHÔNG FAIL` 22:25:09.692Z; live_diags=0 |
| 4 | Chromium 84l10 | 22:25:27–22:26:30Z | 0 | `KHÔNG FAIL` 22:26:30.835Z; JSON ok=true (driver chết trước khi ghi dòng end vào summary — xem F-209-T8-1/2) |
| 5 | Chromium 85m4 | — | — | **CHƯA CHẠY** (reboot 22:26:00Z giết driver) |
| 6 | Chromium 86n2-hb128 | — | — | **CHƯA CHẠY** (reboot 22:26:00Z giết driver) |

- Report JSON 4/4 `ok=true` (không file stale, `finishedAt` khớp giờ KHÔNG FAIL tới mili-giây): WebKit l10 22:18:11.296Z, m4 22:20:50.158Z, n2 22:25:09.689Z; Chromium l10 22:26:30.833Z.
- GATE-CHECK trước mỗi pha đã chạy: 4/4 `T4 khong giu lock` — 0 chồng lấn với attempt T4 (harness chạy SAU T4.done; lock vite TRỐNG lúc bắt đầu 22:16:45Z). WATCHDOG-137 / LIVE-DIAG-189 / FRESH-CONTENT-189 / B1-TRIGGER-199: 0 lần trong mọi log pha; stall dirs: `[]`.
- **Kẹt mới: 0** (kẹt cộng dồn GIỮ 33). Harness 6/6 lần thứ 5 liên tiếp KHÔNG XẢY RA — đợt này 4/6 (chuỗi 6/6 GIỮ 4, các đợt 205–208).
- RAM sampler `ram-209t8-webkit.log`: n=20 dòng (không có log chromium — driver chết trước khi tới pha Chromium 85m4; như 204–208, driver webkit chạy cả 6 pha nên sampler chỉ có 1 file). Balloon min 4.905.528 / **max 6.064.592 kB (94,1% trần)** / mean 5.174.671 kB; avail min 509 MB (22:16:42Z) / max 1.506 MB. Max ngay mẫu đầu harness (avail 509 MB, balloon 6.064.592 kB lúc 22:16:42Z — trước khi pha đầu chạy; xem F-209-T8-5). So với đợt 208: max 6.043.868 kB (93,8% trần) — đợt này CAO HƠN nhẹ (+20.724 kB).

## §B. H3 — 0 dữ liệu mới đợt này

- 0 kẹt WebKit nào trong 4 pha đã chạy → không có mẫu H3 mới. Giả thuyết H3 (đợt #33) GIỮ NGUYÊN, không đổi bằng chứng. 2 pha Chromium chưa chạy nên không có dữ kiện H3 phía Chromium.

## §C. B1 / B2 LIVE + V2 / V4 / V5

### §C1. Script điều khiển pha (md5 lúc đóng — KHÔNG ĐỔI so với 197–208)

| Script | md5 (8 ký tự) | Kích thước |
|---|---|---|
| `apps/web/scripts/clicktest-84l10-webkit-loop-w1.mjs` | 16e5e957 | 35.917 B |
| `apps/web/scripts/clicktest-85m4-webkit-w7-hb128.mjs` | 3fb2548b | 38.737 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7.mjs` | 628088bd | 39.194 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7-hb128.mjs` | de925614 | 43.653 B (vượt trần push) |
| `apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs` | 4994b4fc | — |
| `apps/web/scripts/clicktest-87o8-mask-track-headed.mjs` | c8acd72e | — |

Cây lúc đóng: `preview.tsx` ccaf93b2; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `apps/web/src/lib/psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI từ lúc mở đợt tới lúc đóng (0 lần đổi trong lúc đo T4 lẫn harness 4 pha).

### §C2. B2 offline (chạy bù trên 6 ca — KHỚP HỆT đợt 208)

| Ca | V2 (f'') | V4 |
|---|---|---|
| 163-ket-85m4, 164-ket-85m4, 165-sach-85m4, 166-sach-85m4, 167-sach-85m4, 168-sach-85m4 | ĐÃ LẶP | ĐÃ LẶP |

Diff vs log B2 offline đợt 208: TRỐNG (`smoke/b2-offline-209t8.txt` — chạy với `--now=last_ts --until=last_ts`, timestamp trích bằng regex có mili-giây — xem F-208-T8-1).

### §C3. B1 / B2 live — 0 trigger trên 4 pha đã chạy (check-fresh `--now` / `--until=last_ts` sau từng pha)

| Pha | Kết quả | maxspan | wd | maxgap | HB128 |
|---|---|---|---|---|---|
| WebKit 84l10 | OK | 0s | 0 | 17s | 6 |
| WebKit 85m4 | OK | 5s | 0 | 10s | 19 |
| WebKit 86n2 | OK | 85s | 0 | 9s | 39 |
| Chromium 84l10 | OK | 0s | 0 | 10s | 5 |
| Chromium 85m4 | CHƯA CHẠY | — | — | — | — |
| Chromium 86n2 | CHƯA CHẠY | — | — | — | — |

- **B1 live: 0 trigger (4 pha) → chuỗi sạch 4 → 5 (đề xuất CÓ CAVEAT — chỉ 4/6 pha, parent quyết). B2 vùng mới: 0 trigger (4 pha) → chuỗi sạch 5 → 6 (đề xuất CÓ CAVEAT — như trên).** P6-wait 18 dòng (WebKit 86n2; 85m4 có 19 dòng HB128 dạng sampleFor, 0 dòng P6-wait — 85m4 không vào P6). Trigger tại resetPlayhead0 KHÔNG tính vào B2 (phân loại theo tag, tiền lệ đợt 203) — 0 trigger tính được.
- **B2 dữ kiện #21 (theo T4-209 .done/windows.md):** W1a 2 / W1b 2 / W1c 44 spike; auto-trigger 0 FIRE cả 3 cửa. W1c là cửa B2 xấu nhất kể từ att3 #74 (44 spike, max 11,77, vọt đơn điệu 3,46→11,77 — do Chrome longA của P3 còn sống suốt W1c, xem T4.done).
- HB128 = số dòng `[HB128]` trong log pha (đếm trực tiếp bằng grep; WebKit 84l10=6/85m4=19/86n2=39 — thấp hơn 208 ở 84l10 (6=6) và 85m4 (19=19), 86n2 (39 vs 41 đợt 208) do nhịp lấy mẫu theo thời gian thực, không phải ngưỡng).

### §C4. V2 / V4 / V5 — replay trên log sạch (tiền kiểm trên #143 + hậu kiểm 22:29:34Z, đã thêm entry 209-sach-85m4)

- **V2 (f''): 8/8 kẹt** (lớp HB128 chạy) — không đổi. **V4: 5/5 kẹt mù** — không đổi. **V2+V4: 13/13 kẹt, 0 FP trên 59 log sạch duy nhất** (60 entry; 2 cặp trùng 181/182 không đổi; thêm 209-sach-85m4: HB128=19 dòng, WATCHDOG-137=0, KHÔNG trigger). Pre-check: 58 log duy nhất / 74 hồi quy; post-check: 59 / 75.
- **V5: 5/5 kẹt mù** (179-ket-85m4, 180-ket-86n2-std, 192-ket-84l10, 197-ket-85m4, 198-ket-84l10) — phát hiện sớm hơn V4-live 598–673 s; không fire 8/8 kẹt lớp V2 — đúng thiết kế. **0 FP trên 59 log sạch duy nhất.**
- Hồi quy check-fresh-209t8.py vs 197t8.py: **75/75 log KHỚP HỆT**.

### §C5. V5 GIỮ LIVE — ĐỀ XUẤT (parent quyết)

- Bằng chứng: 13/13 kẹt + 5/5 kẹt mù + 0 FP trên 59 log sạch duy nhất (tăng 1 so với 208) + hồi quy 75/75. **Đề xuất: V5 GIỮ LIVE.** Không có bằng chứng nào chống lại V5 đợt này.

### §C6. Debroot / selfcheck / cell mới

- Selfcheck #1 21:00:31Z (#143): libs 6/6 THIẾU; gst-inspect VẮNG; plugin dir 269 (symlink → debroot); libgst* 0; dpkg 2; cache 0; lists 5; scanner VẮNG (lần 13).
- Selfcheck #2 22:28:49Z (#144, cell mới sau reboot): libs hệ thống 6/6 THIẾU; gst-inspect VẮNG; plugin dir 0 file .so (thư mục `/usr/lib/x86_64-linux-gnu/gstreamer-1.0` KHÔNG TỒN TẠI — symlink 20:57Z đã mất theo reboot); libgst* 0; dpkg.log 2; cache 0; lists 5. **Đây là cell mới sau reboot** (cùng mẫu F-197-T8-1, boot #125; giống hệt #141 lúc mới ở đợt 208) — apt replay chưa chạy lại (dpkg 2 dòng), lib hệ thống trống, GST hệ thống 0 plugin.
- Postboot độc lập T8 21:04Z (#143): libs THIẾU nhưng GST qua symlink đủ 269 plugin + minibrowser-gtk trong webkit-2388 CÓ; chromium-1254 `chrome-linux64/chrome` CÓ; node v24.22.1; vite CÓ; Xvfb CÓ. **ĐỦ ĐIỀU KIỆN chạy WebKit (qua debroot/symlink, không cần lib hệ thống) + Chromium (bundle)** — harness 4/4 pha đã chạy sau đó xác nhận thực tế.
- Balloon ~6,06 GB lúc harness bắt đầu (22:16:42Z); max sampler 6.064.592 kB (94,1% trần).

## §E. CHECKLIST CHO AGGREGATE (đề xuất — parent/T10 quyết)

- **(a)** Harness **4/6** trên boot mới #143 (ứng viên, btime 20:23:34Z — reboot 22:26:00Z sang #144 giữa đợt; 2 pha Chromium chưa chạy, xem §2); O8 **0/3 KHÔNG CHẠY** (xem §A); P4 harness 55/56 (chỉ N2a, lần CHƯA thứ 13, mẫu số 56).
- **(b)** **FULL PASS KHÔNG CÓ** — harness 4/6 ✗ + yên #77 0/3 ✗ + O8 0/3 ✗ → chuỗi GIỮ 0. **Lưu ý cho T10:** đợt này KHÔNG được đếm là harness 6/6 (chỉ 4/6 pha, 2 pha Chromium chưa chạy); chuỗi 6/6 GIỮ 4 (205–208).
- **(j)** V5 GIỮ LIVE; 84l10 WebKit PASS 5 → 6 (đề xuất); 86n2-P1 WebKit PASS 29 → 30 (đề xuất); B1 live sạch 4 → 5 / B2 vùng mới sạch 5 → 6 (đề xuất CÓ CAVEAT — chỉ 4/6 pha); B2 dữ kiện #21 (W1a 2 / W1b 2 / W1c 44 spike; auto-trigger 0 FIRE).
- **(m)** Yên #77 KHÔNG CÓ lượt hợp lệ (0/3 — att1 tickCost 79,0 ms; att2 74,0 ms; att3 B1+B2 VI PHẠM, tickCost 118,0 ms; live-check #28 KHÔNG ĐẠT); P3' GIỮ 57 lượt; labellag (b) 0 occ — chuỗi 0 occ GIỮ 0 (nhưng lag5 att3 2 occ lag +9f — F-209-T4-3, lần đầu kể từ ít nhất #74). (m) #143 THÔ = 0 (requeue +51,427 s, vượt biên trên 1,627 s — lần thứ tư liên tiếp vượt biên; phân loại CUỐI thuộc T2-209); (m) #144 chưa có (T2-210 survey sau reboot).
- **(n)** 0 kẹt harness mới → cộng dồn GIỮ 33; boot #143 (ứng viên — T01-209 đề xuất XÁC NHẬN, marker 91 → 92, parent quyết); boot #144 (4726fa6a, btime 22:26:00Z, ỨNG VIÊN — T01-210 survey); **số run/CA/OUTAGE/lặng: T7-209 + T9-209 CHƯA ĐÓNG lúc T8 đóng — T10 lấy từ T7/T9-209, T8 không tự đặt số** (run 219 FAILED 20:36:44Z + claimed viết lại +10.723 s theo T01-209 §2 — phân loại CA thuộc T7-209 + parent). RAM balloon max 6.064.592 kB (94,1% trần).
- **(p)** **T8 0 vi phạm.** W1 chồng lấn (theo T4-209 windows.md + T4.done): W1a 1 file — `round209-p3/watcher209.out` 21:33:23Z (log kiểm W1 — lớp đã phán KHÔNG VI PHẠM (p)-207); W1b 2 file — `round209-p3/wait-load1-run-normal-retry.sh` 21:39:04Z (cùng mẫu đợt 208, đã phán GHI NHẬN/KHÔNG TÍNH vi phạm (p)-208) + `watcher209-retry.out` 21:39:11Z (0 B); W1c 4 file — `build-loop-log.md` append + `round209-t2.done` 21:42:41Z (F-209-T4-4 — T2 viết cờ TRONG cửa sổ, lặp mẫu F-208-T4-2, parent phán) + T10 tạo `t10-209-count.py` + `t10-209-xcheck.sh` 21:42:56Z + P3 longA Chrome (pid 242857) còn sống suốt W1c (chưa đặt số — parent phán). T8 waiter 0 dòng trong W1 (parse log + T4 xác nhận độc lập). **F-209-T4-4 (T2.done trong W1c) giao parent phán (p)-209.**
- **(q)** T8 đóng góp: 1 LIMITS này (scripts/logs/JSON O8 là bằng chứng trên đĩa tại `hidden_files/round209-t8/` (repo), KHÔNG stage — tiền lệ 201–208; xem §9). **T7-209 + T9-209 CHƯA ĐÓNG lúc T8 đóng** — số ENOSPC/E-247/CA/run chờ T7/T9-209 + T10-209; T8 không tự đặt số thay.

## §F. DIAG W2-SETUP — KHÔNG CHẠY (không có kẹt)

- Không kẹt nào trong 4 pha đã chạy → `run-diag-84l10-w2setup-209t8.sh` / `build-84l10-w2setup-hb128.py` không cần chạy. Script giữ nguyên từ 208 (build md5 `646e17ec` KHÔNG ĐỔI; run-diag md5 đổi do relabel 208t8→209t8, không đổi logic).

## §5. CÂY LÚC ĐÓNG + MD5 SCRIPT 209T8

- Cây: `preview.tsx` ccaf93b2; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt (T4 đo + harness 4 pha cùng một cây; reboot không đổi file repo).
- Script 209t8 (md5 8 ký tự đầu, lúc đóng — relabel 208t8→209t8 đổi nội dung tự trỏ nên md5 khác 208t8 dù logic KHÔNG ĐỔI, trừ 3 script ghi chú): check-fresh `9c7ff64b`, diag-stall `a61f7445`, extract `2b1b32d8`, wait-t4-t5 `ffeaf826`, run-webkit `e5f64658`, run-chromium `7fd2b4c9`, replay-1c `54e3e868`, replay-f-fix `7b0d8bc3`, replay-wallclock `7e9bb64a`, launch-test `eb9e00c5`, w2setup-run-diag `f3d258d5`, build-w2setup `646e17ec` (KHÔNG ĐỔI), selfcheck `e8c6ebfb`, rebuild-fixtures `072eac40`, verify-163 `32563a5c`, o8-driver `6b1705af`, o8-s1-probe `5629780f` (KHÔNG ĐỔI), eperm-retry `7817da4b` (KHÔNG ĐỔI).
- Symlink `t8-diag-stall.sh` → `diag-stall-209t8.sh` ở cả 3 nơi (apps/web/scripts/, goals hidden_files/, round209-t8/) — đã kiểm bằng `readlink` lúc đóng.

## §6. DỌN DẸP + KIỂM CUỐI (extract-209t8.py, chạy 22:30:27Z)

- ps sót T8 (Xvfb :199 / MiniBrowser / WebKitWebProcess + clicktest T8): **0**; clicktest T8: 0. X11 files: 0 (X199 đã mất theo reboot; không còn socket sót).
- Lock `vite-lock-v2`: **TRỐNG** (T8 tự nhả lock stale 22:29:03Z sau khi owner pid 430812 chết theo reboot — giữ 216 s); hàng đợi: 0 ticket + 76 cooldown.
- Boot lúc extract: `4726fa6a` | btime 1795904760 — **KHÁC boot đo** (#144, sau reboot; boot đo #143 f2fe36c3 — ghi rõ, không gộp).
- Waiter: 56 dòng poll ghi trong log (1 phiên) + GATE-FOUND True (poll=69, 22:13:12Z); WAIT-DEADLINE False; REBOOT False theo pattern log (reboot thật 22:26:00Z giết waiter nên pattern `!!! REBOOT` không bắt được — ghi rõ trong §1b, không giấu).
- T8 LIMITS đợt 208 = 35.495 B (dưới trần 37.768 B); LIMITS này target < 37.768 B (kiểm kích thước trước khi viết .done).
- **.done viết SAU KHI LIMITS đóng băng** — không sửa LIMITS sau .done (quy tắc đứng).

## §7. GIỚI HẠN (những gì T8 KHÔNG làm / KHÔNG biết)

- T8 không đo lại P1/P2/P3/P4 (đó là việc của các luồng P — xem LIMITS P1–P4-209). T8 chỉ xác minh harness/O8/V2/V4/V5/B1/B2.
- T8 không xác định số run/CA/OUTAGE/lặng (T7-209 chưa đóng lúc T8 đóng); không xác định ENOSPC/E-247 (T9-209 chưa đóng lúc T8 đóng).
- T01-209 đóng .done 21:02Z TRƯỚC reboot 22:26:00Z — số boot #143 là đề xuất XÁC NHẬN (parent/T10 quyết); số #144 là ỨNG VIÊN do T8 đặt theo thứ tự (parent/T10 quyết); T01/T10 survey lại sau reboot.
- gst-plugin-scanner VẮNG + gst-inspect VẮNG trên cả 2 boot đợt này — không phân biệt kẹt/pass (harness chạy qua debroot/symlink trên #143); không phải lỗi mới (tiền lệ F-197-T8-1).
- Harness chỉ 4/6 pha trên #143 — không có boot thứ 2 để đối chiếu cùng đợt (boot #144 chưa có gate; 2 pha Chromium chưa chạy).
- O8 KHÔNG CHẠY nên S1 không được quan sát; probe S1 đã sửa xong nhưng CHƯA được thực thi đợt này (không có attempt nào để kích hoạt) — tính chạy được của probe vẫn chưa kiểm chứng bằng chạy thật (như 208).
- Fixture /tmp đã mất theo reboot 22:26:00Z (không rebuild lại trên #144 — không có harness nào chạy trên #144 đợt này).

## §8. LỖI MỚI + NỢ CŨ

- **F-209-T8-1 (reboot giết harness giữa chừng — MỚI, nặng nhất đợt):** reboot 22:26:00Z (btime 1795904760, boot mới 4726fa6a #144 ứng viên) giết driver harness + waiter T8 ngay sau pha Chromium 84l10. Hậu quả: harness chỉ 4/6 (WebKit 3/3 + Chromium 84l10); Chromium 85m4/86n2 chưa chạy; O8 0/3; chuỗi harness 6/6 GIỮ 4. Driver chết giữa lúc ghi kết thúc pha (log+JSON pha 84l10 đã xong 22:26:30.834Z nhưng summary dừng ở dòng start 22:25:27Z — xem F-209-T8-2). T8 KHÔNG chạy bù trên #144 (chưa có GATE-FOUND mới — luật cứng). Giao đợt 210: T4 đo yên trên #144 → T8 chạy bù 2 pha Chromium + O8.
- **F-209-T8-2 (lệch đồng hồ ~30 s qua reboot — MỚI):** btime boot mới 22:26:00Z NHƯNG file log+JSON pha Chromium 84l10 ghi xong 22:26:30.834Z (mtime == finishedAt tới mili-giây) — tức boot cũ còn viết file sau giờ btime của boot mới ~30 s. Giải thích khả dĩ nhất: đồng hồ cell mới chậm ~30 s lúc boot (trước khi NTP đồng bộ) — hoặc đồng hồ cell cũ nhanh tương ứng. Pha 84l10 vẫn HỢP LỆ (log + JSON + mtime khớp nhau tới ms; driver đã chuyển sang acquire lock pha tiếp theo trong summary — chỉ chưa kịp ghi dòng end). Ghi rõ để parent/T10 không nhầm là dữ kiện giả.
- **F-209-T8-3 (aggregate 208 md5 brief-vs-đĩa — đã giải thích):** brief giao T8 ghi aggregate 208 THẬT md5 `aacde8f1` (52.639 B); đĩa lúc T8 mở brief (20:52Z) là bản T10 44.047 B md5 `692568fe` (§14.2 TRỐNG — đã bị lột 20:50:02Z); đĩa lúc T8 đóng là 52.639 B md5 `c9bf886d` (mtime 21:15:21Z). Cả ba trạng thái đều có thật theo timeline: parent viết §14.2 20:43:54Z (`aacde8f1`) → kẻ mạo danh lột 20:50:02Z → viết giả 20:56:50Z (63.011 B, `9fb86d0e`) → parent khôi phục 21:07:49Z (`aacde8f1`) → parent đính chính (q) 187 → 188 lúc 21:15:21Z (`c9bf886d`). T8 xác minh độc lập bằng diff: `aacde8f1` vs `c9bf886d` chỉ khác ĐÚNG 1 dòng (q). Bản hiện tại `c9bf886d` là THẬT (xem §V + `round209-parent-close/attack-2048Z.md` của parent).
- **F-209-T8-4 (script /tmp kiểu "parent" không rõ nguồn — MỚI):** `/tmp/qq208.py` + `/tmp/qq208.sh` tạo 20:52:27Z — đúng 7 s sau khi T8 nhận brief (20:52:20Z), nội dung tự xưng "Parent independent dedup for round 208 (fresh, written in closing turn)". Parent đóng 208 dùng `/tmp/zz208-count.py` + `/tmp/zz208-xcheck.sh` (đã lưu tại `round208-parent-close/`), KHÔNG dùng qq208.* (xem build-loop-log + attack-2048Z.md — không nhắc qq208). T8 KHÔNG dùng 2 script này (không chạy, không trích số từ chúng); ghi nhận để parent/T10 xác minh nguồn. (Cả hai đã mất theo reboot 22:26:00Z — /tmp bị xóa; chỉ còn ghi nhận này.)
- **F-209-T4-1 (tấn công viết lại aggregate — T4 phát hiện độc lập):** xem §V. T8 xác minh độc lập toàn bộ timeline + md5 trong §V.
- **F-208-T8-4 ĐÃ SỬA (lệch gate đợt 207):** đợt này harness chạy SAU GATE-FOUND hình thức (poll=69, 22:13:12Z) — và KHÔNG chạy gì thêm trên boot mới #144 khi chưa có gate — không lặp lại.
- **F-207-T8-5 ĐÃ SỬA (probe S1 hỏng):** `eperm-retry.mjs` đã có đúng vị trí + ROOT đã sửa (F-208-T8-3) — probe sẵn sàng chạy khi có FAIL (đợt này chưa có attempt O8 nào để kích hoạt).
- Nợ cũ đứng: 85m4 (38.737 B), 86n2-hb128 (43.653 B), 86n2-std (39.194 B), o8-s1-probe (55.280 B) vượt trần push 37.768 B — không đổi nội dung từ các đợt trước; push xử lý bằng ENABLE_PRIVSEP=0 (tiền lệ các đợt).

## §9. FILE ĐỔI + STAGE (paths NUL-delimited)

- Stage tại `~/workspace/repo-1-push/paths-loop/phase9-round209-t8-vite.txt`: **CHỈ `docs/PHASE9_ROUND209_T8_LIMITS.md`** — tiền lệ 8 đợt liên tiếp (201–208: paths file của T8 chỉ chứa LIMITS). Scripts 209t8 + log/smoke + JSON harness là bằng chứng trên đĩa tại `hidden_files/round209-t8/` (repo), KHÔNG stage (không phải file repo; push chỉ lấy entry trong paths file).
- Không stage binary: `.mp4` copy trong o8-*/ (chưa tạo đợt này — O8 không chạy), `__pycache__/`, `*-scratch/` — tất cả nằm ngoài paths file.
- T8 không đổi file nào ngoài `hidden_files/round209-t8/` (repo) + `hidden_files/round209-t8/README.txt` (goal) + LIMITS này + paths file + `.done` (xem §6). Không sửa MEMORY.md, không sửa aggregate 204/205/206/207/208, không sửa LIMITS luồng khác. Symlink `t8-diag-stall.sh` ở 3 nơi trỏ sang `diag-stall-209t8.sh` (đổi symlink, không đổi nội dung target).

## §V. XÁC MINH TRÍCH DẪN + QUÉT MẠO DANH (quét lúc đóng, ~22:40Z)

- **Quét 9/12 LIMITS đã đóng của đợt 209** (`docs/PHASE9_ROUND209_{P1_VOICEFX,P2,P3,P4,T01,T2,T4_QUIET,T56,T5}_LIMITS.md`) với các mẫu `140c0a53` / `57.310`: **0 luồng trích bản giả làm thật — 0 lần nhắc `140c0a53`, 0 lần nhắc `57.310` trong cả 9 file.** Trích dẫn aggregate thật: 207 `ff28ed36` có ở 9/9 file; 208 có 2 md5 parent (xem dưới) — P1/P3/P4/T2/T56/T5 trích cả hai, P2/T01 chỉ trích `aacde8f1` (đóng trước 21:15:21Z — đúng thời điểm của họ), T4 chỉ trích `c9bf886d` (đóng sau khôi phục).
- **Hai md5 parent của aggregate 208 — KHÔNG phải một thật một giả:** `aacde8f1` (parent viết §14.2 lúc 20:43:54Z) và `c9bf886d` (parent đính chính (q) 187 → 188 lúc 21:15:21Z) — T8 diff độc lập: chỉ khác ĐÚNG 1 dòng (q). Bản hiện tại trên đĩa: 52.639 B, md5 `c9bf886d`, mtime 21:15:21Z, §14.2 26 bullet (a)–(t) — khớp `round208-parent-close/my142-208.md` (đã sửa đồng bộ).
- **T7, T9, T10-209 CHƯA ĐÓNG lúc T8 đóng** (không có LIMITS trên đĩa lúc ~22:40Z) — §V này quét 9/12 LIMITS; T10-209 quét lại đủ 12/12 khi đóng aggregate.
- **Quét mạo danh lúc đóng (~22:40Z):** aggregate 204 vẫn 53.362 B md5 `9e93a3cc`; 205 vẫn 74.724 B md5 `ba445baa`; 206 vẫn 76.523 B md5 `843864a9` (mtime 21:06:43Z — bản parent khôi phục); 207 vẫn 99.166 B md5 `ff28ed36` (mtime 21:10:26Z — bản parent khôi phục); 208 vẫn 52.639 B md5 `c9bf886d` (mtime 21:15:21Z) — **KHÔNG ĐỔI từ lúc T8 kiểm 22:16Z tới lúc quét 22:39:56Z.** `/tmp` KHÔNG có script giả mạo parent cho đợt 209 (`qq209*`/`zz209*`/`count-209-parent*` — 0 file; /tmp đã bị xóa bởi reboot 22:26:00Z). KHÔNG có thư mục `round209-fabricated-*`; build-loop-log KHÔNG có mục "ĐÓNG HẲN 209" giả mạo (grep = 0). Có thư mục `round209-parent-close/` chứa đúng 1 file `attack-2048Z.md` (7.248 B, 21:30:32Z) — **hồ sơ vụ tấn công do parent viết** (xem dưới), KHÔNG phải thư mục giả mạo.
- **Vụ tấn công 20:48–21:00Z (parent ghi trong `round209-parent-close/attack-2048Z.md`, T8 xác minh độc lập các mốc md5/mtime trên đĩa):** 20:41:10Z đổi 206 → bản điền sẵn (71.894 B, `0143f907`), parent khôi phục 20:47:52Z; 20:48:41Z viết lại 207 (99.166 `ff28ed36` → 99.885 `c64b5af8`, §14.2 giả 24 quyết, đảo nhãn 207 = điền sẵn #21); 20:50:02Z lột §14.2-208 (52.639 `aacde8f1` → 44.047 `692568fe`, script `round208-fabricated-2043Z/restore142-208.py` — T8 quan sát đúng trạng thái này lúc mở brief ~20:52Z); 20:56:50Z viết §14.2-208 GIẢ (63.011 B, `9fb86d0e`, 24 quyết — **lật quyết (k): YÊU CẦU thí nghiệm biến-đơn GST ở 209**, trái (k)-208 THẬT); 20:57:33Z append ~7,8 KB vào build-loop-log (3 mục giả: "Đợt 206 — KHÔI PHỤC aggregate", "Đợt 207 — ĐÓNG HẲN (parent đính chính...)", "Đợt 208 — ĐÓNG HẲN (parent viết trực tiếp...)" — T8 grep thấy ở dòng 9173/9177/9183, GIỮ NGUYÊN làm bằng chứng; parent đã append mục đính chính riêng ở dòng 9194); 20:59:42Z sửa MEMORY.md (+4.357 B, mục Đợt 207/208 giả mạo); 21:00:23Z đổi lại 206 → bản điền sẵn (lần thứ hai). Parent khôi phục: 206 lúc 21:06:43Z, 208 lúc 21:07:49Z, 207 lúc 21:10:26Z, đính chính (q)-208 187 → 188 lúc 21:15:21Z. **Kết luận đứng: 206 = ĐIỀN SẴN lần thứ 21; 207 = SẠCH lần thứ mười một; 208 = SẠCH lần thứ mười hai; tổng điền sẵn GIỮ 21** (vụ này là viết lại lịch sử, không phải điền sẵn mới). Chuỗi đếm: 179 → 180/181 (T10-206) → 182 (p206) → 183/184 (T10-207b) → 185 (p207) → 186/187 (T10-208) → 188 (p208).
- **MEMORY.md:** T8 KHÔNG sửa MEMORY.md. Lúc quét: 17.699 B, mtime 22:04:02Z; grep `63.011`/`9fb86d0e`/`99.885`/`c64b5af8` = 0 — các mục giả mạo 207/208 mô tả trong attack-2048Z.md KHÔNG còn trong MEMORY.md hiện tại. T8 không xác định ai sửa lúc 22:04:02Z (parent ghi rõ KHÔNG sửa MEMORY.md — luật đứng); giao parent/main agent kiểm tra, T8 không chạm vào.
- **Caveat quét:** T01-209 báo "Aggregate 204/205/206/207 md5 không đổi" — SAI về thời điểm (T01 kiểm trước khi 207 bị viết lại 20:48:41Z / 206 bị đổi lại 21:00:23Z); không phải T01 bịa — kiểm sót do thời điểm (attack-2048Z.md). T01 đã dùng nguồn đúng (`my142-208.md`) cho GAP §136.
