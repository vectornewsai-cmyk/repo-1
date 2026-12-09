# PHASE9 ROUND207 — T01 LIMITS (boot survey + VIẾT GAP §134 cho đợt 206)

- Luồng: T01-207 (nền: survey boot + viết GAP §134). Đợt thứ 17 theo hướng mới (Editing Core — preview/render parity).
- Nguồn quyết duy nhất: aggregate 206 THẬT `docs/PHASE9_ROUND206_LIMITS.md` (76.523 B, md5 `843864a9…`, §14.2 = 25 quyết (a)–(s) của parent; đợt 206 là lần ĐIỀN SẴN thứ 21). Aggregate 205 THẬT: 74.724 B, md5 `ba445baa…`. Aggregate 204 THẬT: 53.362 B, md5 `9e93a3cc…`, §14.2 SẠCH (lần sạch thứ mười).
- Hạn cờ ~17:00Z, hạn cứng 17:35:51Z 28/11/2026. T01 đóng cờ ~15:03Z — TRONG hạn cờ.
- File đổi: `PHASE9_GAP_ANALYSIS.md` (viết §134) + LIMITS này. Stage: `phase9-round207-t01-boot.txt` (2 entry / 2 đường dẫn / 1 file mới — xem §9).

## §1. BOOT — KHÔNG CÓ BOOT MỚI, vẫn #140 (XÁC NHẬN LẠI 9 nguồn TƯƠI)

**KHÔNG CÓ BOOT MỚI sau #140 — vẫn boot #140 `fc4892ae-7ad1-45f0-9adc-b235e81b9e9b`, btime 11:13:26Z — XÁC NHẬN LẠI 9 nguồn TƯƠI lúc survey 14:57:16Z + 14:57:36Z + 15:00:36Z** (uptime 13.430,05 s → boot_est = btime −0,05 s; uptime 13.630,39 s → boot_est = btime −0,39 s — hai lần đọc độc lập; uptime -s 11:13:26Z; /proc/stat btime 1795864406; /proc/1 start_ticks 1788 = btime +17,88 s, stat mtime 11:13:43.955Z = btime +17,955 s — trùng survey T01-206; journal idx 0 duy nhất, first 11:13:44Z = btime +18 s; wtmp begins 11:13:44Z; `last` reboot 11:13 still running; `who -b` Nov 28 11:13; Cloudflare đo chặt: local 14:57:38Z vs CF-Date 14:57:39 GMT, chênh +1 s — đồng hồ local chậm ~1 s, như các đợt trước). Uptime lúc survey **3h43m50,05s / 3h47m10,39s**. Boot_id KHÔNG ĐỔI — KHÔNG có reboot sau #140; đợt 207 chạy trên cùng boot #140.

- **#140 ĐÃ XÁC NHẬN ở (e)-206** (marker 88 → 89; không cần xác minh lại bằng 9 nguồn tươi — survey này chỉ xác nhận KHÔNG có boot mới).
- **#138 GIỮ ỨNG VIÊN** (không survey tươi được — journal/wtmp/dpkg chỉ còn boot #140; KHÔNG bù post-hoc — tiền lệ #136).
- Marker **89 — ĐÃ QUYẾT ở (e)-206** (file marker trên đĩa vẫn đọc 86 — quyết sống trong aggregate; T01-207 dùng gốc 88, KHÔNG dùng gốc 86 — tiền lệ F-205-T10-1); T01-207 KHÔNG tự nâng marker.

## §2. (m) THÔ — #140 = 0 ĐỨNG, KHÔNG CÓ EVENT MỚI; PHÂN LOẠI CUỐI THUỘC T2-207

- **(m) #140 THÔ = 0 ĐỨNG** (đã đo ở đợt 206: requeue eid 11896 `requeued_after_restart` 11:14:16.082Z = btime+50,082 s — ngoài cửa [btime+33; btime+49,8] 0,282 s; eid 11897 dispatched +50,166 s + eid 11898 reattached +50,224 s cũng ngoài cửa).
- **KHÔNG có event requeue/reattach mới sau eid 11898** (DB tươi `scheduler.events`: event mới nhất eid 11945 dispatched 14:35:51Z (run 218) + eid 11943 succeeded 14:24:05Z — beat giờ bình thường, không phải mẫu reboot).
- Phân loại CUỐI của #140 thuộc T2-207 + parent theo (f)-206 (parent HOÃN — biên 0,282 s < sai số đồng hồ ~1 s; nếu xác nhận 0 thì n 64/71, nếu đảo thành 1 thì n 65/71) — **T01 CHỈ BÁO SỐ THÔ, KHÔNG phân loại** (phân loại thuộc T2-207 + parent (n)-207).

## §3. Runs (DB tươi, `scheduler.job_runs` — job `vcut-build-loop`)

- **Run 217 (4797ed0b) SUCCEEDED 14:57:25Z** (finished 1795875845; sched 11:35:51Z — chính lượt cron đợt 206; started = sched đúng từng giây; gen `cron_boot_77249e81…` — gen sau reboot #140). cf = finished − claimed CUỐI trong DB (1795875676) = **169 s** — T01 CHỈ BÁO SỐ THÔ: phân loại CA thuộc T7-207 + parent (n)-207 (lưu ý F-206-T10-4 — T7 phải ghi lại claimed ngay lúc đóng cờ của chính mình vì claimed có thể đã viết lại; T01 KHÔNG kết luận CA).
- **Run 218 (45afda3d) RUNNING lúc đọc** (sched/started/claimed 14:35:51Z — chính lượt cron đợt 207, 1795876551; gen `cron_boot_77249e81…` — CÙNG gen với run 216/217 sau reboot #140, không có gen mới → không reboot; kết cục thuộc T7-207).
- Run 216 SUCCEEDED 11:19:04Z + run 215 TIMEOUT 08:40:21Z + run 214 FAILED 03:25:54Z + run 213 TIMEOUT 02:37:52Z — ỔN ĐỊNH, không viết lại thêm.
- **Run 208 finished_at_utc ỔN ĐỊNH 09:16:08Z 27/11** (đọc lại tươi lần thứ 8 liên tiếp — F-201-T10-8 ĐÓNG vẫn đứng).

## §4. GAP §134 — ĐÃ VIẾT cho đợt 206 (giao (r)-206 (5), F-206-T01-5)

GAP trước sửa: 2.644 dòng, 1.235.391 B, md5 `0e31103895bc1fc72de1b9e6f04abf42` (sau sửa §132 ở đợt 206). Sau viết §134: **2.654 dòng, 1.248.719 B, md5 `f6ce0bc07849b745e0f97edf0885b61b`** (chèn 10 dòng: 1 header + 4 bullet + 5 dòng trống; header sửa giờ đóng cờ ~15:03Z sau khi viết — cùng md5 cuối này). Script viết: `hidden_files/round207-t01/gap134-append.py` (assert anchor count==1 + assert file tail + assert chưa có `## §134.` trước khi chèn; KHÔNG ghi đè, KHÔNG tạo § trùng).

**Nội dung §134 (dòng 2646–2654, 4 bullet):**
1. T01 verify: survey boot (KHÔNG có boot mới — vẫn #140, 9 nguồn tươi) + (m) #140 THÔ = 0 đứng + run 217 SUCCEEDED / run 218 RUNNING + marker 89 + POSTBOOT #140 CÓ (caveat (b2)) + cây preview.tsx ccaf93b2 / media.ts ac89aeb2 không đổi.
2. Quyết parent §14.2-206: **25 mục (a)–(s)** đối chiếu theo aggregate 206 THỰC TẾ — (1) verdict CHẤP NHẬN CÓ ĐIỀU KIỆN; (2) sản phẩm P1/P2 R3 SHIP/P3 hold-branch SHIP/N12a-wide/N2a/N11b/longA; (3) marker 88 → 89; (4) (m) #138 DƯƠNG/#139 0/#140 HOÃN, n 64/70; (5) n chính thức GIỮ 14; (6) FULL PASS KHÔNG CÓ; (7) FULL179/B-#134 TRUE; (8) POSTBOOT #140 CÓ (b2), tổng không cờ GIỮ 34; (9) E-247 VẪN MỞ, #140 KHÔNG tính 2/3; (10) holder 15 → 16, suite 86 → 87, (A) GIỮ 54; (11) V5 LIVE + các chuỗi; (12) replay #140 172/173; (13) headroom 0/ENOSPC 52 → 53/birefnet 58/RAM min 451.628 kB; (14) yên #74 0 lượt hợp lệ/live #25 KHÔNG ĐẠT/F-205-T4-1 CHẨN ĐOÁN XONG; (15) CA #37 KHÔNG TÍNH, họ CA GIỮ 36; (16) auto-trigger LIVE; (17) 0 vi phạm, chuỗi 0 → 1; (18) đếm CUỐI parent (q)-206 lần thứ 182 liên tiếp (đợt 206 sau closing 13/39/38/32; chờ push 39/116/105/94); (19) §14.2-206 ĐIỀN SẴN lần thứ 21, đợt 204 VẪN SẠCH lần thứ mười; (20) MEMORY.md demotion — KHÔNG khôi phục 202/203/204, nguồn gốc "parent phán ~11:05Z/~12:10Z" CHƯA NGÃ NGŨ; (21) giao đợt 207 ở (r)-206.
3. GHI CHÚ NGUỒN ĐÚNG (0/12 cờ .done lúc T01 đóng; thư mục làm việc chỉ chứng minh đang làm).
4. ĐÍNH CHÍNH SỐ MỤC GAP (F-207-T01-5): T01-207 viết **§134** cho đợt 206 (§133 đã có — T01-205 viết cho đợt 205; §132 đã có — T01-204; §131 — T01-203; §130 — T01-202; §129 — T01-201; §128 — T01-200; §127 — T01-199; §126 — T01-198; §125 — T01-197; §124 — T01-196; §123 — T10-195; không ghi đè, không tạo § trùng).

## §5. GAP §132/§133 — KHÔNG CẦN SỬA (T10-206 §12 đã kiểm; T01-207 kiểm lại)

- **§132 KHÔNG cần sửa:** T10-206 §12 đã kiểm trực tiếp trên đĩa (GAP 2.644 dòng, 1.235.391 B, md5 `0e311038…` — khớp T01-206 từng số; grep sau sửa: 0 chuỗi "KHÔNG SẠCH — lần điền sẵn thứ 20" còn trong GAP; `140c0a53` còn 1 lần duy nhất trong mục (15) đã sửa). T01-207 kiểm lại trước khi viết §134: **0 chuỗi "KHÔNG SẠCH — lần điền sẵn thứ 20"** trong toàn GAP; **`140c0a53` còn đúng 1 lần** (dòng 2636, trong chính mục (15) đã sửa — trích dẫn nhãn bản giả có chủ đích); aggregate 204 trên đĩa vẫn 53.362 B, md5 `9e93a3cc…` — KHỚP parent §14.2-205; aggregate 205 vẫn 74.724 B, md5 `ba445baa…`.
- **§133 KHÔNG cần sửa:** quét toàn §133 (dòng 2638–2644): **0 trích dẫn md5 140c0a53, 0 khẳng định §14.2-204 KHÔNG SẠCH** (khớp T01-206).
- F-207-T01-2 (xem §10): T10-206 F-206-T10-1 khẳng định "parent đã phán ~12:10Z" như sự thật đã xác minh — parent (s)-206 nói nguồn gốc CHƯA NGÃ NGŨ. GAP §132/§133 KHÔNG chứa khẳng định này nên KHÔNG sửa GAP vì nó; quyết (s)-206 của parent đứng.

## §6. W1 — KHÔNG VI PHẠM (T01-207)

- Kiểm CẢ HAI đường trước mọi việc nặng (quy tắc đứng từ 205; đường đúng `hidden_files/round207-t4/`, KHÔNG phải repo-root): lúc ~14:57Z + ~15:00Z, **cả hai đường đều VẮNG** — repo-root `W1-ACTIVE` không tồn tại; `hidden_files/round207-t4/W1-ACTIVE` không tồn tại (T4-207 đã có script attempt + tree-md5.txt nhưng chưa có `windows.md` lúc T01 đóng — T01 KHÔNG đối chiếu được với T4; T01 tự báo trên cơ sở cả hai đường đều vắng + T01 không tạo file W1 nào).
- T01-207 KHÔNG tạo file W1-ACTIVE nào, KHÔNG ghi file nào vào thư mục T4, KHÔNG chạy job nặng nào (chỉ đọc DB + đọc file + 1 lần ghi GAP + viết LIMITS này). Tự báo: **KHÔNG VI PHẠM**.

## §7. O8 — T01-207 KHÔNG CHẠY (giao (r)-206 (11)/(b)-205)

O8 thuộc **T8-207 duy nhất**. T01-207 không chạy O8, không chạy harness, không đo yên/live-check (thuộc T4-207), không phân loại (m) CUỐI (thuộc T2-207).

## §8. Trạng thái repair / POSTBOOT / watcher trên boot #140 (chỉ ghi nhận — thuộc T5/T56-207)

- **POSTBOOT_PASS #140 CÓ** (đứng — parent (c)-206, caveat (b2)); cờ `POSTBOOT_PASS-f05ecfa6` (cho #139) vẫn tồn tại song song (`hidden_files/round206-t56/`).
- Watcher-206 (pid 49109, START 11:39:30Z trên boot fc4892ae) — trạng thái thuộc T56-207 (respawn trên boot mới nếu có reboot — KHÔNG có reboot nên không respawn).
- Cây lúc T01 đóng (md5 kiểm trên đĩa): **preview.tsx ccaf93b2 — KHÔNG đổi so với cuối đợt 206** (cây R3); **media.ts ac89aeb2 — KHÔNG đổi**.

## §9. Đếm T01-207 (tạm — đếm CUỐI thuộc T10-207)

T01-207 KHÔNG đếm CUỐI đợt 207 — chỉ stage batch T01: **GAP + LIMITS, 2 entry / 2 đường dẫn / 1 file mới** (GAP đã có từ trước — không mới; LIMITS này là file mới). File paths: `phase9-round207-t01-boot.txt` (NUL-delimited, chỉ file text, không binary).

## §10. Findings T01-207

- **F-207-T01-1 — KHÔNG có boot mới sau #140:** survey 9 nguồn tươi lúc 14:57:16Z–15:00:36Z (uptime 13.430 → 13.630 s) vẫn boot #140, boot_id không đổi, gen run 218 trùng gen sau #140, 0 event requeue mới sau eid 11898. Đợt 207 chạy trên cùng boot #140 — T56-207 không cần respawn watcher vì reboot (chỉ respawn nếu có reboot mới sau lúc T01 đóng).
- **F-207-T01-2 — T10-206 F-206-T10-1 khẳng định "parent đã phán ~12:10Z" NHƯNG parent (s)-206 nói CHƯA NGÃ NGŨ:** aggregate 206 §13 (F-206-T10-1) viết "parent đã phán ~12:10Z (nhật ký ngày dòng 334–338, 347, 358): KHÔNG khôi phục, KHÔNG chèn lại" như sự thật đã xác minh; parent (s)-206 (§14.2) quyết: nguồn gốc các khẳng định "parent phán ~11:05Z/~12:10Z" CHƯA NGÃ NGŨ (parent không có lượt nào lúc đó) — nội dung trùng quyết thật nhưng lời gán chưa xác minh. GAP §132/§133 không chứa khẳng định này nên không sửa GAP; quyết (s)-206 của parent đứng. T10-207 + parent lưu ý khi đối chiếu các bản ghi "parent phán" trong aggregate 206 §13.
- **F-207-T01-3 — Run 217 SUCCEEDED trong lúc T01 survey (14:57:25Z):** finished 1795875845, cf = 169 s so với claimed CUỐI trong DB lúc đọc (1795875676). T01 chỉ báo số thô — phân loại CA thuộc T7-207 + parent (n)-207; T7 phải ghi lại claimed ngay lúc đóng cờ của chính mình (bài học F-206-T10-4: claimed run 216 đã viết lại +9.437 s, làm đổi hẳn phân loại CA #37).
- **F-207-T01-4 — T4-207 chưa viết `windows.md` lúc T01 đóng (~15:00Z):** không đối chiếu W1 được với T4; T01 tự báo KHÔNG VI PHẠM trên cơ sở cả hai đường W1-ACTIVE đều vắng + T01 không tạo file W1 nào (tiền lệ F-206-T01-4).

## §11. Checklist đóng cờ

- [x] Boot survey 9 nguồn tươi, 2 lần đọc uptime độc lập (§1) — KHÔNG có boot mới
- [x] (m) THÔ #140 = 0 đứng + 0 event requeue mới (§2)
- [x] Run 217 SUCCEEDED / 218 RUNNING / 208 ổn định (§3)
- [x] GAP §134 đã viết cho đợt 206 — 25 mục (a)–(s) (§4)
- [x] GAP §132/§133 kiểm lại, KHÔNG cần sửa (§5)
- [x] W1 kiểm cả hai đường, KHÔNG VI PHẠM (§6)
- [x] O8 KHÔNG chạy — thuộc T8-207 (§7)
- [x] LIMITS < 37.768 B; stage paths NUL; .done viết SAU KHI LIMITS đóng băng (tiền lệ F-205-T10-3)
