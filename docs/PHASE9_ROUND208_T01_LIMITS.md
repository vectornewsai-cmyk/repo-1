# PHASE9 ROUND208 — T01 LIMITS (boot survey + VIẾT GAP §135 cho đợt 207)

- Luồng: T01-208 (nền: survey boot + viết GAP §135). Đợt thứ 18 theo hướng mới (Editing Core — preview/render parity).
- Nguồn quyết duy nhất: aggregate 207 THẬT `docs/PHASE9_ROUND207_LIMITS.md` (99.166 B, md5 `ff28ed36…`, §14.2 = 25 quyết (a)–(s) của parent; đợt 207 là lần SẠCH thứ mười một). Aggregate 206 THẬT: 76.523 B, md5 `843864a9…` (§14.2 ĐIỀN SẴN lần thứ 21). Aggregate 205 THẬT: 74.724 B, md5 `ba445baa…`. Aggregate 204 THẬT: 53.362 B, md5 `9e93a3cc…`, §14.2 SẠCH (lần sạch thứ mười).
- Hạn cờ ~20:00Z, hạn cứng 20:35:51Z 28/11/2026. T01 đóng cờ ~18:21Z — TRONG hạn cờ.
- File đổi: `PHASE9_GAP_ANALYSIS.md` (viết §135) + LIMITS này. Stage: `phase9-round208-t01-boot.txt` (2 entry / 2 đường dẫn / 1 file mới — xem §9).

## §1. BOOT — #141 XÁC NHẬN (9 nguồn TƯƠI, đối chiếu T7/T8/T9-207)

**Boot #141 `77a13500-7fd9-4e58-827d-aaff577d4710`, btime 16:21:32Z — XÁC NHẬN 9 nguồn TƯƠI lúc survey 18:14:47Z + 18:16:06Z** (uptime 6.795,03 s → boot_est = btime +0,03 s; uptime 6.873,63 s → boot_est = btime +0,37 s — hai lần đọc độc lập; /proc/stat btime 1795882892; /proc/1 start_ticks 1803 = btime +18,03 s, stat mtime 16:21:50Z = btime +18 s; journal idx 0 duy nhất, first 16:21:51Z = btime +19 s (first msg journald 1795882911.03 = btime +19,03 s); wtmp begins 16:21:50Z; `last` reboot 16:21 still running; `who -b` Nov 28 16:21; Cloudflare đo chặt: local 18:16:07Z vs CF-Date 18:16:08 GMT, chênh +1 s — đồng hồ local chậm ~1 s, như các đợt trước). Uptime lúc survey **1h53m15,03s / 1h54m33,63s**. Boot_id KHÔNG ĐỔI so với T7/T8/T9-207 — **đối chiếu khớp từng số:** T7-207 §5 (btime 1795882892, boot_id 77a13500, journal first 16:21:51Z, wtmp 16:21:50Z, gap #140→#141 18.486 s, không có boot xen giữa #140 → #141); T8-207 (harness + O8 chạy trên #141 duy nhất, cell mới sau reboot); T9-207 (reboot giết 4 daemon, khởi động lại 16:23:51Z bằng setsid nohup; sampler gap 152/156 s đã giải thích).

- **#141 ĐÃ XÁC NHẬN ở (e)-207** (marker 89 → 90; không cần xác minh lại bằng 9 nguồn tươi ở đợt sau — survey này là xác nhận độc lập lần thứ hai, sau T7/T8/T9-207).
- **#140 ĐÃ XÁC NHẬN ở (e)-206** (marker 88 → 89); **#138 GIỮ ỨNG VIÊN** (không survey tươi được — journal/wtmp chỉ còn boot #141; KHÔNG bù post-hoc — tiền lệ #136).
- Marker **90 — ĐÃ QUYẾT ở (e)-207** (file marker trên đĩa vẫn đọc 86 — quyết sống trong aggregate; T01-208 dùng gốc 89, KHÔNG dùng gốc 86 — tiền lệ F-205-T10-1); T01-208 KHÔNG tự nâng marker.

## §2. (m) THÔ — #141 = 0 ĐỨNG, KHÔNG CÓ EVENT MỚI; #140 FINAL = 1; PHÂN LOẠI CUỐI THUỘC T2-208

- **(m) #141 THÔ = 0 ĐỨNG** (đã đo ở đợt 207: requeue eid 11973 `requeued_after_restart` 16:22:24.211Z = btime+52,211 s — ngoài cửa [btime+33; btime+49,8] 2,411 s; eid 11974 dispatched +52,322 s + eid 11975 reattached +52,421 s cũng ngoài cửa).
- **KHÔNG có event requeue/reattach mới sau eid 11975** (DB tươi `scheduler.events`: event mới nhất eid 12002 lúc 18:15:34Z — beat giờ bình thường, không phải mẫu reboot; truy vấn riêng `requeued_after_restart`/`reattached_after_restart` từ 16:22:00Z chỉ trả 2 dòng eid 11973/11975).
- **#140 FINAL = 1** (parent (f)-207 chấp nhận phân loại CUỐI của T2-207 — đảo so với THÔ 0; n 64/70 → 65/71).
- Phân loại CUỐI của #141 thuộc T2-208 + parent theo (f)-207 (parent HOÃN — requeue vượt biên trên 2,411 s; T2-208 tính FULL180 cho B-#135) — **T01 CHỈ BÁO SỐ THÔ, KHÔNG phân loại** (phân loại thuộc T2-208 + parent (n)-208).

## §3. Runs (DB tươi, `scheduler.job_runs` — job `vcut-build-loop`)

- **Run 218 (45afda3d) SUCCEEDED 17:10:59Z** (finished 1795885859; sched 14:35:51Z — chính lượt cron đợt 207; started 1795882944 — đã viết lại +6.393 s sau requeue; gen `cron_boot_46cb8a19…` — gen sau reboot #141). cf = finished − claimed CUỐI trong DB (1795885847) = **12 s** — T01 CHỈ BÁO SỐ THÔ: phân loại CA thuộc T7-208 + parent (n)-208 (lưu ý F-208-T01-1 — claimed đã viết lại +9.296 s sau snapshot của T7-207 lúc đóng cờ (sched 1795876551 → 1795885847); T7-208 đối chiếu theo snapshot = sched, xem §10).
- **Run 219 (1c621326…) RUNNING lúc đọc** (sched/started 17:35:51Z — chính lượt cron đợt 208, 1795887351; gen `cron_boot_46cb8a19…` — gen sau reboot #141, không có gen mới → không reboot sau #141; claimed 1795887352; kết cục thuộc T7-208).
- Run 217 SUCCEEDED 14:24:05Z + run 216 SUCCEEDED 11:19:04Z + run 215 TIMEOUT 08:40:21Z + run 214 FAILED 03:25:54Z — ỔN ĐỊNH, không viết lại thêm.
- **Run 208 finished_at_utc ỔN ĐỊNH 09:16:08Z 27/11** (đọc lại tươi lần thứ 9 liên tiếp — F-201-T10-8 ĐÓNG vẫn đứng).

## §4. GAP §135 — ĐÃ VIẾT cho đợt 207 (giao (r)-207 (5), F-207-T01-5)

GAP trước sửa: 2.654 dòng, 1.248.719 B, md5 `f6ce0bc07849b745e0f97edf0885b61b` (sau sửa §132 ở đợt 206 — khớp T01-207 từng số). Sau viết §135: **2.664 dòng, 1.267.064 B, md5 `036e271b8cac8c60b6fc62fbfe20805e`** (chèn 10 dòng: 1 header + 4 bullet + 5 dòng trống; script `hidden_files/round208-t01/gap135-append.py`, assert anchor count==1 + assert file tail + assert chưa có `## §135.` trước khi chèn; KHÔNG ghi đè, KHÔNG tạo § trùng).

**Nội dung §135 (dòng 2656–2664, 4 bullet):**
1. T01 verify: survey boot (#141 XÁC NHẬN 9 nguồn tươi + đối chiếu T7/T8/T9-207 khớp từng số) + (m) #141 THÔ = 0 đứng + #140 FINAL = 1 + run 218 SUCCEEDED (cf 12 s, claimed viết lại +9.296 s) / run 219 RUNNING + run 208 ổn định lần 9 + marker 90 + POSTBOOT #141 CHƯA CÓ cờ (tổng không cờ GIỮ 34) + cây preview.tsx ccaf93b2 / media.ts ac89aeb2 không đổi + KHÔNG chạy O8.
2. Quyết parent §14.2-207: **25 mục (a)–(s)** đối chiếu theo aggregate 207 THỰC TẾ — (1) verdict CHẤP NHẬN CÓ ĐIỀU KIỆN; (2) sản phẩm P3 R2 SHIP/P2 không đổi hằng số/P1 gap parity không xử lý/N12a-wide/N2a lần 11/longA-207 luật cụm/N11b GIỮ NỢ; (3) marker 89 → 90; (4) (m) #140 FINAL 1/#141 THÔ 0 HOÃN, n 65/71; (5) n chính thức GIỮ 14; (6) FULL PASS KHÔNG CÓ; (7) FULL179 ĐỨNG, FULL180 + B-#135 PENDING; (8) POSTBOOT #141 CHƯA CÓ cờ, tổng không cờ GIỮ 34; (9) E-247 VẪN MỞ, sàn 5 → 6, #141 KHÔNG tính 2/3; (10) holder GIỮ 16 (chờ xác minh qua #141), suite GIỮ 87, (A) 54 → 55; (11) V5 LIVE + các chuỗi; (12) replay #140 FULL, không repair #140; (13) headroom 0/ENOSPC 53 → 54/birefnet 59/RAM min 388.800 kB + áp dụng điểm "pre-freeze" cho T9; (14) yên #75 0 lượt hợp lệ/live #26 KHÔNG ĐẠT/F-205-T4-1 CHẨN ĐOÁN XONG (được củng cố); (15) CA #38 GIỮ, họ CA 36 → 37 — ĐÍNH CHÍNH của parent (đề xuất T10 "37 → 38" là SAI — đếm trùng run 217); (16) auto-trigger LIVE; (17) P4 VI PHẠM NHẸ, chuỗi 0 vi phạm 1 → 0; (18) đếm CUỐI parent (q)-207 lần thứ 185 liên tiếp (đợt 207 sau closing 13/36/35/32; chờ push 52/152/137/126); (19) §14.2-207 SẠCH — lần sạch thứ mười một (179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 207); tổng điền sẵn GIỮ 21; (20) MEMORY.md KHÔNG ĐỔI, mâu thuẫn "parent phán ~12:10Z" VẪN CHƯA NGÃ NGŨ; (21) giao đợt 208 ở (r)-207.
3. GHI CHÚ NGUỒN ĐÚNG (0/12 cờ .done lúc T01 đóng; thư mục làm việc chỉ chứng minh đang làm).
4. ĐÍNH CHÍNH SỐ MỤC GAP (F-208-T01-5): T01-208 viết **§135** cho đợt 207 (§134 đã có — T01-207 viết cho đợt 206; §133 đã có — T01-205 viết cho đợt 205; §132 đã có — T01-204; §131 — T01-203; §130 — T01-202; §129 — T01-201; §128 — T01-200; §127 — T01-199; §126 — T01-198; §125 — T01-197; §124 — T01-196; §123 — T10-195; không ghi đè, không tạo § trùng).

## §5. GAP §132/§133/§134 — KHÔNG CẦN SỬA (T10-207 §12 đã kiểm; T01-208 kiểm lại)

- **§132/§133/§134 KHÔNG cần sửa:** T01-208 kiểm lại trước khi viết §135: **0 chuỗi "KHÔNG SẠCH — lần điền sẵn thứ 20"** trong toàn GAP; **`140c0a53` còn đúng 1 lần** (dòng 2636, trong chính mục đính chính §132 — trích dẫn nhãn bản giả có chủ đích); aggregate 204 trên đĩa vẫn 53.362 B, md5 `9e93a3cc…` — KHỚP parent §14.2-205; aggregate 205 vẫn 74.724 B, md5 `ba445baa…`; aggregate 206 vẫn 76.523 B, md5 `843864a9…`.
- F-207-T01-2 vẫn đứng (xem §10): T10-206 F-206-T10-1 khẳng định "parent đã phán ~12:10Z" như sự thật đã xác minh — parent (s)-206/(s)-207 nói nguồn gốc CHƯA NGÃ NGŨ. GAP §132/§133/§134 KHÔNG chứa khẳng định này nên KHÔNG sửa GAP vì nó; quyết (s)-207 của parent đứng.

## §6. W1 — KHÔNG VI PHẠM (T01-208)

- Kiểm CẢ HAI đường trước mọi việc nặng (quy tắc đứng từ 205; đường đúng `hidden_files/round208-t4/`, KHÔNG phải repo-root): lúc ~18:16Z + ~18:20Z, **cả hai đường đều VẮNG** — repo-root `W1-ACTIVE` không tồn tại; `hidden_files/round208-t4/W1-ACTIVE` không tồn tại (T4-208 đã có script attempt + tree-md5.txt nhưng chưa có `windows.md` lúc T01 đóng — T01 KHÔNG đối chiếu được với T4; T01 tự báo trên cơ sở cả hai đường đều vắng + T01 không tạo file W1 nào).
- T01-208 KHÔNG tạo file W1-ACTIVE nào, KHÔNG ghi file nào vào thư mục T4, KHÔNG chạy job nặng nào (chỉ đọc DB + đọc file + 1 lần ghi GAP + viết LIMITS này). Tự báo: **KHÔNG VI PHẠM**.

## §7. O8 — T01-208 KHÔNG CHẠY (giao (r)-207 (11)/(b)-205)

O8 thuộc **T8-208 duy nhất**. T01-208 không chạy O8, không chạy harness, không đo yên/live-check (thuộc T4-208), không phân loại (m) CUỐI (thuộc T2-208).

## §8. Trạng thái repair / POSTBOOT / watcher trên boot #141 (chỉ ghi nhận — thuộc T5/T56-208)

- **POSTBOOT_PASS #141 CHƯA CÓ cờ hình thức** (đứng — parent (c)-207; tổng boot không cờ GIỮ 34 chờ T56-208 respawn watcher + POSTBOOT trên #141).
- Watcher-208 — trạng thái thuộc T56-208 (spawn NGAY khi mở theo (r)-207 (8); khoảng không-watcher đợt 207 đã 1.554 s).
- Cây lúc T01 đóng (md5 kiểm trên đĩa): **preview.tsx ccaf93b2 — KHÔNG đổi so với cuối đợt 206/207** (cây R3); **media.ts ac89aeb2 — KHÔNG đổi**.

## §9. Đếm T01-208 (tạm — đếm CUỐI thuộc T10-208)

T01-208 KHÔNG đếm CUỐI đợt 208 — chỉ stage batch T01: **GAP + LIMITS, 2 entry / 2 đường dẫn / 1 file mới** (GAP đã có từ trước — không mới; LIMITS này là file mới). File paths: `phase9-round208-t01-boot.txt` (NUL-delimited, chỉ file text, không binary).

## §10. Findings T01-208

- **F-208-T01-1 — Run 218 claimed VIẾT LẠI +9.296 s sau snapshot của T7-207 (mẫu F-207-T7-1 tiếp diễn):** lúc T7-207 đóng cờ (~17:05Z), claimed run 218 = 1795876551 (= sched, snapshot §2 T7-207); lúc T01 đọc DB tươi (~18:15Z), claimed = 1795885847 (= finished − 12 s), finished 1795885859 (17:10:59Z), cf vs claimed CUỐI = 12 s. Không có reboot mới sau #141 (gen run 219 trùng gen sau #141; 0 event requeue/reattach mới sau eid 11975), không có event nào giải thích thời điểm viết lại 17:10:47Z trong khoảng T7-207 đóng → run 218 finish — cùng mẫu F-207-T7-1 (run 217 claimed viết lại +9.924 s mà không reboot/requeue/event). T01 chỉ báo số thô — phân loại CA thuộc T7-208 + parent (n)-208; T7-208 đối chiếu claimed run 218 theo snapshot = sched của T7-207 (giao (r)-207 (10)); hai cách đọc TRÁI NHAU lần này: từ claimed GỐC (sched) cf = 9.308 s (≥ 60), từ claimed CUỐI cf = 12 s (< 60) — khác #38 (cả hai cách đọc đều ≥ 60) và khác #37 (viết lại làm cf TĂNG qua ngưỡng; lần này viết lại làm cf GIẢM qua ngưỡng); T7-208 + parent quyết.
- **F-208-T01-2 — Boot #141 được xác nhận độc lập lần thứ hai:** T7/T8/T9-207 đã xác minh btime/boot_id/journal/wtmp trong đợt 207; T01-208 survey lại 9 nguồn tươi trên cùng boot (không có boot mới sau #141 — gen run 219 trùng gen sau #141, 0 event requeue mới) và khớp từng số. Không còn nghi ngờ số hiệu #141.
- **F-208-T01-3 — T4-208 chưa viết `windows.md` lúc T01 đóng (~18:21Z):** không đối chiếu W1 được với T4; T01 tự báo KHÔNG VI PHẠM trên cơ sở cả hai đường W1-ACTIVE đều vắng + T01 không tạo file W1 nào (tiền lệ F-207-T01-4).

## §11. Checklist đóng cờ

- [x] Boot survey 9 nguồn tươi, 2 lần đọc uptime độc lập (§1) — #141 XÁC NHẬN, đối chiếu T7/T8/T9-207
- [x] (m) THÔ #141 = 0 đứng + 0 event requeue mới + #140 FINAL = 1 (§2)
- [x] Run 218 SUCCEEDED / 219 RUNNING / 208 ổn định lần 9 (§3)
- [x] GAP §135 đã viết cho đợt 207 — 25 mục (a)–(s) (§4)
- [x] GAP §132/§133/§134 kiểm lại, KHÔNG cần sửa (§5)
- [x] W1 kiểm cả hai đường, KHÔNG VI PHẠM (§6)
- [x] O8 KHÔNG chạy — thuộc T8-208 (§7)
- [x] LIMITS < 37.768 B; stage paths NUL; .done viết SAU KHI LIMITS đóng băng (tiền lệ F-205-T10-3)
