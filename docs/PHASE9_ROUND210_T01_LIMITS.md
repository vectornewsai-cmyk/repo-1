# PHASE9_ROUND210_T01_LIMITS.md — T01 đợt 210: survey boot #144 + VIẾT GAP §137 cho đợt 209

**Verdict survey: BOOT #144 `4726fa6a` XÁC NHẬN (ĐỀ XUẤT — parent quyết (e)-210), marker 92 → 93 (ĐỀ XUẤT).** GAP §137 đã viết vào `PHASE9_GAP_ANALYSIS.md` (dòng 2678, +17.822 B) theo §14.2 aggregate 209 **THẬT** (49.998 B, md5 `1e180efc`) mà T01 đã đọc trọn vẹn TRƯỚC khi aggregate bị viết lại trong lúc T01 đang làm việc (xem §5 — F-210-T01-3). T01 đóng cờ 00:07Z, trong hạn cờ ~02:00Z, trong hạn cứng 02:35:51Z 29/11/2026.

## §1. Survey boot #144 — 10 nguồn tươi độc lập

Boot ứng viên theo (e)-209: `4726fa6a-cc0a-4009-b691-5392ef509949`, btime 22:26:00Z, epoch 1795904760. Survey lúc 23:59:14Z + 00:00:56Z + 00:01:52Z 29/11/2026:

| # | Nguồn | Kết quả | Khớp btime? |
|---|---|---|---|
| 1 | `/proc/sys/kernel/random/boot_id` | `4726fa6a-cc0a-4009-b691-5392ef509949` | ✓ đúng ID ứng viên |
| 2 | `/proc/stat` btime | 1795904760 = 2026-11-28 22:26:00Z | ✓ |
| 3 | `uptime -s` | 2026-11-28 22:26:00 | ✓ |
| 4 | `who -b` | system boot Nov 28 22:26 | ✓ |
| 5 | `journalctl --list-boots` | idx 0 DUY NHẤT, first 22:26:19Z, last 23:58:36Z | ✓ (+19 s) |
| 6 | `/proc/uptime` lần 1 | 5.696,11 s @ epoch 1795910456 → boot_est = btime CHÍNH XÁC | ✓ (0 s lệch) |
| 7 | `/proc/uptime` lần 2 | 5.751,93 s @ epoch 1795910512 → boot_est = btime CHÍNH XÁC | ✓ (0 s lệch, độc lập) |
| 8 | `/proc/1` start | Sat Nov 28 22:26:18 = btime +18 s; stat mtime 22:26:18.708Z = btime +18,708 s | ✓ |
| 9 | `last` reboot / wtmp | reboot 22:26 still running; wtmp begins 22:26:18Z = btime +18 s | ✓ |
| 10 | Cloudflare Date | local 00:01:52Z vs CF-Date 00:01:54 GMT — local chậm ~1–2 s (1 lần đo, có độ trễ lệnh, chỉ ước lượng) | ~ (như các đợt trước) |

- Uptime lúc survey: ~1h34m56s / ~1h35m52s.
- Gap #143 → #144 = 1795904760 − 1795897414 = **7.346 s (2h02m26s)**.
- **Không có boot xen giữa #143 và #144** (bằng chứng gián tiếp): T7-209/T9-209 đóng trên #143; T10-209 kiểm 23:19:40Z thấy boot hiện tại đã là 4726fa6a. Caveat: journal/wtmp chỉ giữ boot hiện tại nên không chứng minh trực tiếp trong cửa 20:23:34–22:26:00Z (cùng caveat §136); T7-210 đối chiếu độc lập qua event run 220/221.
- Caveat đồng hồ F-209-T8-2 (lệch ~30 s qua reboot — log pha Chromium ghi 22:26:30Z) KHÔNG ảnh hưởng btime: btime khớp 10 nguồn.
- **#143 ĐÃ XÁC NHẬN ở (e)-209** (marker 91 → 92). **Marker 92 → 93 là ĐỀ XUẤT** (parent quyết (e)-210; file marker trên đĩa vẫn đọc 86 — quyết sống trong aggregate; T01-210 dùng gốc 92, KHÔNG dùng gốc 86 — tiền lệ F-205-T10-1; T01-210 KHÔNG tự nâng marker).
- **POSTBOOT_PASS #144 CHƯA CÓ CỜ lúc T01 đóng** (T56-210 đang làm: `gen-watcher-210.py` + `replay-watch-210.sh` đã có trên đĩa, chưa có .done; POSTBOOT #144 thuộc parent (c)-210). POSTBOOT #143 CÓ (đứng — parent (c)-209).
- Cây lúc T01 đóng (md5 kiểm trên đĩa): `apps/web/src/preview.tsx` **ccaf93b2 — KHÔNG đổi** so với cuối đợt 206/207/208/209 (cây R3); `apps/web/src/media.ts` **ac89aeb2 — KHÔNG đổi**.
- T01-210 KHÔNG chạy O8 đợt này (giao (r)-209: O8 thuộc T8-210 duy nhất).

## §2. (m) THÔ #144 — chỉ báo số thô, KHÔNG phân loại

- **(m) #144 THÔ = 0** (đã có ở aggregate 209: requeue eid 12060 22:26:51.426Z = btime+51,426 s, vượt biên trên cửa [btime+33; btime+49,8] 1,626 s — y hệt #143, chênh 0,001 s). Phân loại FINAL thuộc T2-210 + parent — T01 KHÔNG phân loại.
- Chuỗi VƯỢT biên trên lần thứ năm liên tiếp (#140 +0,282 → #141 +2,411 → #142 +6,759 → #143 +1,627 → #144 +1,626) — đã ghi ở (m)-209; T2-210 xem xét khi phân loại FINAL.

## §3. GAP §137 — đã viết cho đợt 209

- Vị trí: `PHASE9_GAP_ANALYSIS.md` dòng 2678; GAP sau khi viết: 2.690 dòng, 1.303.356 B, md5 `33e3b0cb20a1e5edf15c08cd2b64fcd9` (trước khi viết: 2.676 dòng, md5 `d43803c975fb5883849a25dc4d66a005`).
- Nguồn quyết duy nhất: §14.2 aggregate 209 **THẬT** (49.998 B, md5 `1e180efc`, parent viết trực tiếp lượt cron 06:35 +07 29/11 run 221, SẠCH lần thứ mười ba, tổng điền sẵn GIỮ 21, parent-209 = 190) — T01 đọc trọn vẹn 23:59–00:02Z, trước khi bản này bị viết lại (xem §5). §137 trích đủ 24 bullet quyết (a)–(r) + ghi 1 bullet nguồn gốc.
- **F-210-T01-1 (ĐẾM QUYẾT — hòa giải):** brief parent nói "26 quyết (a)–(r)" nhưng §14.2 THẬT có **24 bullet quyết** (a)–(r), 6 chữ tách thành 2 (d, g, j, n, o, p) + 1 bullet nguồn gốc = 25 bullet; §14.1-209 có đúng 24 câu (a)–(r). Hòa giải: đếm riêng 3 điểm con (i)/(ii)/(iii) trong (p2) thì được 26. T01 trích đủ 24 bullet nguyên văn; T10-210/parent xác nhận cách đếm.
- **F-210-T01-2 (MÂU THUẪN NỘI BỘ TRONG DÒNG NGUỒN GỐC §14.2 THẬT):** dòng nguồn gốc viết "lần sạch thứ mười ba (179, 183, 191, 195, 197, 198, 199, 202, 203, 204, **206**, 207, 208, 209)" — danh sách có **14 mục** trong khi tự xưng "mười ba", VÀ chứa **206** — trái bản ghi đứng (brief parent + MEMORY.md: **206 = ĐIỀN SẴN #21**; sạch = 179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 207, 208, 209 = 13 đợt). T01 trích nguyên văn 24 quyết (nội dung quyết KHÔNG bị ảnh hưởng — chỉ dòng nguồn gốc mâu thuẫn); giao parent/T10-210 đính chính dòng nguồn gốc.
- **F-210-T01-4 (SỐ MỤC GAP):** §137 cho đợt 209 (§136 đã có — T01-209 viết cho đợt 208; §135 T01-208/207; §134 T01-207/206; §133 T01-205; §132 T01-204; §131 T01-203; §130 T01-202; §129 T01-201; §128 T01-200; §127 T01-199; §126 T01-198; §125 T01-197; §124 T01-196; §123 T10-195; không ghi đè, không tạo § trùng).

## §4. W1 — kiểm trước MỌI lần ghi

- T4-210 **CHƯA công bố `windows.md`** lúc T01 đóng (không có thư mục `round210-t4`; kiểm 23:59Z, 00:02:53Z, 00:05:20Z, 00:07:36Z). **KHÔNG có cửa yên nào được công bố → không thể vi phạm.** Mọi lần ghi của T01 (bản sao bằng chứng 00:05:20Z, GAP §137 ~00:06Z, LIMITS này, paths, .done) đều sau một lần kiểm W1 tươi.
- 0/12 cờ `.done` đợt 210 lúc T01 đóng. Thư mục làm việc đã có: P1/P2/P3/P4/T56/T8 (chưa `.done`); chưa có T2/T4/T5/T7/T9/T10.
- **T01-210: 0 vi phạm W1** (không có cửa nào mở; không ghi nào trong cửa yên).

## §5. CẢNH BÁO NGUỒN — F-210-T01-3: aggregate 209 THẬT BỊ VIẾT LẠI TRONG LÚC T01 ĐANG SURVEY

- Timeline đo trực tiếp: 23:59:14Z — **49.998 B, md5 `1e180efc`** (khớp brief parent); 00:02:17Z — vẫn `1e180efc`; 00:03:26Z — **ĐÃ ĐỔI: 57.176 B, md5 `22c10da1`, mtime 00:02:28Z**; 00:04:36Z — **đổi tiếp: 58.729 B, md5 `83d41aeb`, mtime 00:04:26Z**; ổn định ở 58.729 B tới 00:07:36Z. Viết lại ÍT NHẤT 2 lần trong ~2 phút, ngay giữa lúc T01 đang làm việc — leo thang mới (viết lại TRONG LÚC luồng đang đọc, không chỉ giữa các lượt; tiếp nối vụ 208 bị viết trong lúc parent đang đóng).
- Nội dung bản viết lại (T01 đọc bản 57.176 B lúc 00:04:03Z — KHÔNG trích làm nguồn quyết): header đổi thành "24 quyết của parent (lượt handoff 06:41 +07...)" — trái brief parent (06:59) mô tả bản 49.998 B / lượt cron 06:35 run 221; (q) đổi script đếm thành `/tmp/qq209-parent.py + /tmp/qq209-parent.sh` — cùng mẫu "qq" giả mạo F-209-T8-4 (parent thật dùng `p209z-*`, còn nguyên trong /tmp + `round209-parent-close/`); (q) đổi chuỗi đếm thành "195", gốc "parent-208 = 191" — trái (q)-209 THẬT (parent-209 = 190, parent-208 = 188); (k) ĐẢO NGƯỢC (k)-208 THẬT (khẳng định (k)-208 thật yêu cầu thí nghiệm GST, gọi §12 aggregate 209 là giả) — trái brief + trái (k)-208 THẬT; (q) đảo ngược lịch sử 206/207/208 (206 SẠCH #11 md5 0143f907; 207/208 ĐIỀN SẴN #21/#22 md5 c64b5af8/9fb86d0e; tổng điền sẵn 22; sạch 11) — trái bản ghi đứng VÀ trái kiểm đĩa trực tiếp của T01 lúc 00:04:51Z (206 `843864a9`, 207 `ff28ed36`, 208 `c9bf886d` — KHÔNG ĐỔI so với brief; chỉ 209 bị đổi; 204 `9e93a3cc` + 205 `ba445baa` cũng không đổi).
- Bằng chứng lưu: bản sao bản viết lại lúc 00:04:26Z (58.729 B, md5 `83d41aeb`) tại `hidden_files/round209-fabricated-0002Z/aggregate-209-rewritten-000426Z.md`; script `qq209-parent.py/sh` còn trong /tmp (đối chiếu `p209z-*` thật); thư mục `round207-fabricated-2110Z/` + `round208-fabricated-2115Z/` (mtime 23:45:31Z 28/11) chứa `aggregate-207/208-rewritten-*.md` — T01 không xác định được tác giả, chỉ ghi nhận sự tồn tại + mtime.
- T01 KHÔNG tự khôi phục aggregate 209 (task cấm sửa aggregate cũ — giao parent khôi phục từ bản thật). **Bản sao bản thật KHÔNG còn trên đĩa — GAP §137 là bản ghi đầy đủ duy nhất của 24 quyết thật mà T01 đã đọc nguyên văn trước khi viết lại.** Parent/T10-210 đối chiếu với bản parent đã viết + brief 06:59.
- §137 viết HOÀN TOÀN theo §14.2 THẬT đã đọc 23:59–00:02Z (md5 `1e180efc`) — KHÔNG trích một chữ nào từ bản viết lại.

## §6. Đếm + batch stage

- Đếm đợt 209 thuộc T10-209 + parent (q)-209 (T01-210 KHÔNG đếm CUỐI).
- Batch T01-210: **2 entry / 2 đường dẫn / 1 file mới** — GAP §137 (sửa) + LIMITS này (mới). Paths NUL-delimited tại `~/workspace/repo-1-push/paths-loop/phase9-round210-t01-boot.txt`. Không code, không binary, không push.
- T01-210 KHÔNG sửa MEMORY.md, KHÔNG sửa aggregate cũ (chỉ append GAP §137), KHÔNG code giả/mock.

## §7. Ghi chú phương pháp + giới hạn

- Đồng hồ local chậm ~1–2 s so với Cloudflare (1 lần đo) — mọi mốc btime đều khớp tuyệt đối qua 10 nguồn nên sai số đồng hồ không ảnh hưởng kết luận xác nhận boot.
- "Không có boot xen giữa #143 → #144" là bằng chứng gián tiếp (journal/wtmp chỉ giữ boot hiện tại) — T7-210 đối chiếu độc lập qua event run 220/221.
- GAP §137 chứa các điểm giao việc từ (r)-209 cho các luồng đợt 210 chưa đóng — T10-210 đính chính nếu sai; nguồn đúng là LIMITS từng luồng (tiền lệ T10-193 đính chính GAP §120).
