# PHASE9_ROUND268_T01_LIMITS.md — T01-268 (boot survey + GAP §194 + DECODE S1/D1 + neo 266)

Đợt 268 — lượt cron 00:35:51 +07 10/12/2026 (mở 17:35:51Z 09/12/2026). Hạn cứng 20:35:51Z (03:35:51 +07 10/12). Nộp trước hạn nộp sớm ~19:35:51Z. 0 TBD.

## §0. Tóm tắt

- **Boot #242: survey 12/12 ĐẦY ĐỦ, đo trực tiếp 17:41:18–17:41:45Z.** Btime 1796837706 = 17:35:06Z, boot_id `b062a815-f7c5-41fe-a1a7-28f72747e7d8`, kernel GIỮ 7.0.0-56-generic — KHỚP dự kiến trong brief từng số (kiểm chứng độc lập, không tin mù). #242 chết 17:52:26Z theo #62, sống 1.040 s. POSTBOOT #242 = PASS (cờ 1.231 B / `29d9f5aa`, birth+mtime 17:51:35.135Z) → FINAL-eligible, parent/T56-269 phán FINAL.
- **Boot #243: survey 12/12 ĐẦY ĐỦ, đo trực tiếp 17:53:54Z + 17:56:48Z.** Btime 1796838746 = 17:52:26Z, boot_id `eece0fe8-2f72-4a80-8bfe-e564ed4eb88f`, kernel GIỮ. #243 chết 18:25:14Z theo #63, sống 1.968 s. POSTBOOT #243: CHƯA CÓ cờ.
- **Boot #244: survey 12/12 ĐẦY ĐỦ, đo trực tiếp 18:27:14Z + 18:28:19Z.** Btime 1796840714 = 18:25:14Z, boot_id `e2b6becf-568f-4d09-becc-7d4a8ee65a2b`, kernel GIỮ. #244 chết 18:36:22Z theo #64, sống 668 s. POSTBOOT #244: CHƯA CÓ cờ.
- **Boot #245: survey 12/12 ĐẦY ĐỦ, đo trực tiếp 18:37:32Z + 18:38:15Z + 18:38:28Z.** Btime 1796841382 = 18:36:22Z, boot_id `b7c32f06-5bfb-4639-8caf-2b2a8c5cbb52`, kernel GIỮ. #245 vẫn sống lúc kiểm cuối 19:19:14Z. POSTBOOT #245: CHƯA CÓ cờ lúc 19:19Z (T56 đã có poll log b7c32f06, chưa có cờ PASS).
- **Reboot #61/#62/#63/#64 — T01-268 chỉ BÁO CÁO sự kiện, KHÔNG phán THẬT/KHÔNG** (parent quyết ở §14.2-268); #60 = THẬT theo parent (b)-266 (chỉ báo lại). #61 xảy ra ~45 s TRƯỚC khi đợt mở; #62/#63/#64 xảy ra TRONG đợt 268, mỗi lần giết driver DECODE và session chờ của T01-268 (3 lần runtime restart — kiểm lại đĩa trực tiếp sau mỗi lần, không tin kết quả cũ).
- **GAP §194: ĐÃ APPEND 19:20:25Z** (sau GO DECODE cuối 19:11:29Z; GAP 2.368.746 B / `8a185378` → 2.402.621 B / `d2cd6a9a503a639fd28c43d3cc9a5abf`; 3.585 → 3.607 dòng; §194 header dòng 3586). Trích CHỈ từ §14.2-266 bản parent thật (md5 kiểm trên đĩa TRƯỚC khi trích); KHÔNG trích kit prep; KHÔNG tự phán đợt sạch/pre-fill.
- **DECODE-268: T01-268 0 F.** Draft GAP viết 17:45:02.963Z — TRƯỚC S1 att1 (17:51:55Z) → SẠCH. GAP append + LIMITS/.done/paths viết SAU GO cuối 19:11:29Z → SẠCH. W1-ACTIVE vắng lúc viết (kiểm 18:29:25Z + 19:19:14Z).
- **Neo 266 tái hiện KHỚP TỪNG SỐ** bằng đúng script đếm của parent (`pp266-count.py`, chạy mới 17:48:17Z): r266 = 14/32/32/29; 111–266 = 1.741/5.220/4.668/4.451; 204–266 = 804/3.292/3.088/3.044; 1–266 = 2.389/11.090/7.434/7.434; (q) parent-266 = 67.
- **Không có kit mạo danh parent đợt 268** (kiểm 19:21Z — xem §9). Chốt chặn `round-in-progress.md`: KHÔNG tồn tại lúc mở đợt (nhật ký ngày ghi đợt main-chat Giai đoạn 1 đã xong 23:34 +07 09/12).

## §1. Survey boot #242 (đang sống lúc đo — đo trực tiếp 17:41:18–17:41:45Z)

Đọc trực tiếp, KHÔNG qua trung gian. 12/12 nguồn khớp nhau:

| # | Nguồn | Giá trị |
|---|---|---|
| 1 | `/proc/stat` btime | 1796837706 = 17:35:06Z (kiểm 17:41:18Z, 17:41:34Z, 17:41:45Z — không đổi, KHÔNG có reboot #62) |
| 2 | `/proc/sys/kernel/random/boot_id` | b062a815-f7c5-41fe-a1a7-28f72747e7d8 |
| 3 | `uptime -s` | 2026-12-09 17:35:06 |
| 4 | `uptime` | up 6 min @17:41:34Z (khớp 17:35:06Z) |
| 5 | `/proc/uptime` | 387,75 s @17:41:34Z → 17:35:06,25Z; 399,08 s @17:41:45Z → 17:35:05,92Z |
| 6 | `stat /proc/1` | Modify 2026-12-09 17:35:24.395972702 +0000 (+18,4 s sau btime — cùng mẫu #239 +18,4 s) |
| 6b | `/proc/1/stat` starttime | 1787 tick, CLK_TCK=100 → 17,87 s sau boot → 17:35:23,87Z ≈ 17:35:24Z (khớp stat) |
| 7 | `uname -r` | 7.0.0-56-generic (GIỮ) |
| 8 | `journalctl --list-boots` | chỉ idx 0 = b062a815… (#242); `journalctl -b -1` trống ("No journal boot entry found") |
| 9 | Journal entry sớm nhất #242 | 17:35:24Z "Journal started" |
| 10 | `last reboot` | 1 dòng: system boot 7.0.0-56-generic Wed Dec 9 17:35 still running |
| 11 | wtmp begins | Wed Dec 9 17:35:24 2026 (`who -b`: system boot Dec 9 17:35) |
| 12 | Cờ POSTBOOT #242 | `round268-t56/POSTBOOT_PASS-b062a815` **1.231 B / md5 `29d9f5aa4a3409d55270e523cfb09a17`**, birth+mtime 17:51:35.134968868Z (T56-268 tạo trên #242, kiểm trực tiếp 17:53:54Z) |

- Đối chiếu dự kiến trong brief: btime 1796837706, boot_id b062a815…, `uptime -s` 17:35:06Z — KHỚP TỪNG SỐ (kiểm chứng độc lập).
- #242 chết 17:52:26Z theo #62 — survey xong TRƯỚC khi #242 chết (17:41:45Z). Marker: #242 ĐỦ ĐIỀU KIỆN cộng (12/12 đầy đủ + POSTBOOT PASS) — parent quyết ở §14.2-268.

## §2. Survey boot #243 (đo trực tiếp 17:53:54Z + 17:56:48Z, sau #62)

12/12 nguồn khớp nhau (hai lần đo độc lập khớp từng số):

| # | Nguồn | Giá trị |
|---|---|---|
| 1 | `/proc/stat` btime | 1796838746 = 17:52:26Z (kiểm 17:53:54Z, 17:56:48Z — không đổi, KHÔNG có reboot #63) |
| 2 | `/proc/sys/kernel/random/boot_id` | eece0fe8-2f72-4a80-8bfe-e564ed4eb88f |
| 3 | `uptime -s` | 2026-12-09 17:52:26 |
| 4 | `uptime` | up 1 min @17:53:54Z; up 4 min @17:56:48Z (khớp 17:52:26Z) |
| 5 | `/proc/uptime` | 88,59 s @17:53:54Z → 17:52:25,4Z; 262,05 s @17:56:48Z → 17:52:25,95Z (chênh 173,46 s đúng 174 s giữa hai lần đo) |
| 6 | `stat /proc/1` | Modify 2026-12-09 17:52:49.225918185 +0000 (+23,2 s sau btime) |
| 6b | `/proc/1/stat` starttime | 2296 tick, CLK_TCK=100 → 22,96 s sau boot → 17:52:48,96Z ≈ 17:52:49Z (khớp stat) |
| 7 | `uname -r` | 7.0.0-56-generic (GIỮ) |
| 8 | `journalctl --list-boots` | chỉ idx 0 = eece0fe8… (#243); `journalctl -b -1` trống ("No journal boot entry found") |
| 9 | Journal entry sớm nhất #243 | 17:52:49Z "Journal started" |
| 10 | `last reboot` | 1 dòng: system boot 7.0.0-56-generic Wed Dec 9 17:52 still running |
| 11 | wtmp begins | Wed Dec 9 17:52:49 2026 (`who -b`: system boot Dec 9 17:52) |
| 12 | Cờ POSTBOOT #243 | CHƯA CÓ cờ (chỉ có cờ của #242 trong `round268-t56/` lúc 17:53:54Z và 17:56:48Z) |

- #243 chết 18:25:14Z theo #63, sống 1.968 s (17:52:26Z → 18:25:14Z = 32m48s). Marker: #243 survey 12/12 đầy đủ nhưng CHƯA CÓ cờ POSTBOOT — parent quyết ở §14.2-268.

## §3. Survey boot #244 (đo trực tiếp 18:27:14Z + 18:28:19Z, sau #63)

12/12 nguồn khớp nhau (hai lần đo độc lập khớp từng số):

| # | Nguồn | Giá trị |
|---|---|---|
| 1 | `/proc/stat` btime | 1796840714 = 18:25:14Z (kiểm 18:27:14Z, 18:28:19Z — không đổi, KHÔNG có reboot #64) |
| 2 | `/proc/sys/kernel/random/boot_id` | e2b6becf-568f-4d09-becc-7d4a8ee65a2b |
| 3 | `uptime -s` | 2026-12-09 18:25:14 |
| 4 | `uptime` | up 2 min @18:27:14Z (khớp 18:25:14Z) |
| 5 | `/proc/uptime` | 120,16 s @18:27:14Z → 18:25:13,8Z; 184,81 s @18:28:19Z → 18:25:14,2Z (chênh 64,65 s đúng 65 s giữa hai lần đo) |
| 6 | `stat /proc/1` | Modify 2026-12-09 18:25:38.017495700 +0000 (+24,0 s sau btime) |
| 6b | `/proc/1/stat` starttime | 2355 tick, CLK_TCK=100 → 23,55 s sau boot → 18:25:37,55Z ≈ 18:25:38Z (khớp stat) |
| 7 | `uname -r` | 7.0.0-56-generic (GIỮ) |
| 8 | `journalctl --list-boots` | chỉ idx 0 = e2b6becf… (#244); `journalctl -b -1` trống ("No journal boot entry found") |
| 9 | Journal entry sớm nhất #244 | 18:25:38Z "Journal started" |
| 10 | `last reboot` | 1 dòng: system boot 7.0.0-56-generic Wed Dec 9 18:25 still running |
| 11 | wtmp begins | Wed Dec 9 18:25:38 2026 (`who -b`: system boot Dec 9 18:25) |
| 12 | Cờ POSTBOOT #244 | CHƯA CÓ cờ (chỉ có cờ của #242 trong `round268-t56/` lúc 18:27:14Z và 18:28:19Z) |

- #244 chết 18:36:22Z theo #64, sống 668 s (18:25:14Z → 18:36:22Z = 11m08s). Marker: #244 survey 12/12 đầy đủ nhưng CHƯA CÓ cờ POSTBOOT — parent quyết ở §14.2-268.

## §4. Survey boot #245 (đo trực tiếp 18:37:32Z + 18:38:15Z + 18:38:28Z, sau #64)

12/12 nguồn khớp nhau (ba lần đo độc lập khớp từng số):

| # | Nguồn | Giá trị |
|---|---|---|
| 1 | `/proc/stat` btime | 1796841382 = 18:36:22Z (kiểm 18:37:32Z, 18:38:15Z, 18:38:28Z — không đổi, KHÔNG có reboot #65) |
| 2 | `/proc/sys/kernel/random/boot_id` | b7c32f06-5bfb-4639-8caf-2b2a8c5cbb52 |
| 3 | `uptime -s` | 2026-12-09 18:36:22 |
| 4 | `uptime` | up 1 min @18:37:32Z và @18:38:15Z (khớp 18:36:22Z) |
| 5 | `/proc/uptime` | 70,05 s @18:37:32Z → 18:36:21,95Z; 112,82 s @18:38:15Z → 18:36:22,18Z; 125,25 s @18:38:28Z → 18:36:22,75Z |
| 6 | `stat /proc/1` | Modify 2026-12-09 18:36:40.352431572 +0000 (+18,4 s sau btime — cùng mẫu #239/#242 +18,4 s) |
| 6b | `/proc/1/stat` starttime | 1751 tick, CLK_TCK=100 → 17,51 s sau boot → 18:36:39,51Z ≈ 18:36:40Z (khớp stat) |
| 7 | `uname -r` | 7.0.0-56-generic (GIỮ) |
| 8 | `journalctl --list-boots` | chỉ idx 0 = b7c32f06… (#245); `journalctl -b -1` trống ("No journal boot entry found") |
| 9 | Journal entry sớm nhất #245 | 18:36:40Z "Journal started" |
| 10 | `last reboot` | 1 dòng: system boot 7.0.0-56-generic Wed Dec 9 18:36 still running |
| 11 | wtmp begins | Wed Dec 9 18:36:40 2026 (`who -b`: system boot Dec 9 18:36) |
| 12 | Cờ POSTBOOT #245 | CHƯA CÓ cờ lúc 19:19:14Z (T56 đã có poll log `t56-postboot-poll0-b7c32f06.log` + `t56-postboot-poll2-b7c32f06.log`, chưa có cờ PASS) |

- #245 vẫn sống lúc kiểm cuối 19:19:14Z (btime/boot_id xác nhận lại, KHÔNG có #65). Marker: #245 survey 12/12 đầy đủ nhưng CHƯA CÓ cờ POSTBOOT lúc đo — parent quyết ở §14.2-268.

## §5. Reboot #61 / #62 / #63 / #64 — báo cáo (parent phán cuối)

### #60 (#240→#241, 13:50:21Z) — THẬT theo parent (b)-266 (T01-268 báo lại, KHÔNG phán lại)
- #60: #240→#241, btime #241 1796824221 = 13:50:21Z, boot_id `fde9d008-9f87-4355-bfe2-d37f541b9298`, #240 sống 6.989 s, kernel giữ 7.0.0-56-generic, /tmp WIPE lần 8, SAU FREEZE-266, giết attempt3 của T4 + daemon lan 3 của T9 + poller i5 của T4 + watcher gen 14 của T56 (theo (b)-266).

### #61 (#241→#242, 17:35:06Z) — T01-268 BÁO CÁO SỰ KIỆN, KHÔNG PHÁN THẬT/KHÔNG (parent quyết ở §14.2-268)
- Btime #242 1796837706, boot_id `b062a815-f7c5-41fe-a1a7-28f72747e7d8` (T01-268 kiểm trực tiếp 17:41:18Z); #241 sống 13.485 s (13:50:21Z → 17:35:06Z); kernel GIỮ 7.0.0-56-generic; xảy ra ~45 s TRƯỚC khi đợt 268 mở (17:35:51Z); /tmp WIPE chưa xác minh trực tiếp cho #61.

### #62 (#242→#243, 17:52:26Z) — T01-268 BÁO CÁO SỰ KIỆN, KHÔNG PHÁN THẬT/KHÔNG (parent quyết ở §14.2-268)
- Btime #243 1796838746, boot_id `eece0fe8-2f72-4a80-8bfe-e564ed4eb88f` (T01-268 kiểm trực tiếp 17:53:54Z); #242 sống 1.040 s (17:35:06Z → 17:52:26Z = 17m20s); kernel GIỮ 7.0.0-56-generic; /tmp WIPE (file `/tmp/waiter268.log` tạo 17:45:35Z trên #242 đã mất lúc kiểm 17:53:40Z); xảy ra TRONG đợt 268, giữa S1 att1 và att2; giết session chờ của T01-268 (sleep 1500 s bị SIGTERM, runtime restart ~17:53:41Z — xem §9). Smoke att1 exit=1 lúc 17:52:14Z, TRƯỚC #62 12 s — KHÔNG phải do #62 giết.

### #63 (#243→#244, 18:25:14Z) — T01-268 BÁO CÁO SỰ KIỆN, KHÔNG PHÁN THẬT/KHÔNG (parent quyết ở §14.2-268)
- Btime #244 1796840714, boot_id `e2b6becf-568f-4d09-becc-7d4a8ee65a2b` (T01-268 kiểm trực tiếp 18:27:14Z); #243 sống 1.968 s (17:52:26Z → 18:25:14Z = 32m48s); kernel GIỮ 7.0.0-56-generic; xảy ra TRONG D1a DECODE (driver chạy từ 17:57:34Z, long + normal-a att1 OK, đang chạy normal-b); giết driver-268 D1a (GO trap 18:25:52Z) + session chờ của T01-268 (sleep 1200 s bị SIGTERM, runtime restart ~18:26:22Z — xem §9); /tmp WIPE chưa xác minh trực tiếp cho #63 (không còn file /tmp nào mang mtime cửa #243 để đối chiếu).

### #64 (#244→#245, 18:36:22Z) — T01-268 BÁO CÁO SỰ KIỆN, KHÔNG PHÁN THẬT/KHÔNG (parent quyết ở §14.2-268)
- Btime #245 1796841382, boot_id `b7c32f06-5bfb-4639-8caf-2b2a8c5cbb52` (T01-268 kiểm trực tiếp 18:37:32Z); #244 sống 668 s (18:25:14Z → 18:36:22Z = 11m08s); kernel GIỮ 7.0.0-56-generic; xảy ra TRONG D1b DECODE (driver chạy lại từ 18:27:55Z, long att1 OK 18:33:19Z, đang chạy normal-a); giết driver-268 D1b (GO trap 18:36:55Z) + session chờ của T01-268 (sleep 1500 s bị SIGTERM, runtime restart ~18:37:17Z — xem §9); /tmp WIPE (không còn `/tmp/waiter268*.log` nào lúc 18:37:32Z; T7 đã khởi động lại waiter mới `waiter268c` trên #245 lúc 18:28:08Z — xem §8).

## §6. GAP §194 — ĐÃ APPEND 19:20:25Z (sau GO DECODE cuối 19:11:29Z)

- Điều kiện append (theo brief): §14.2-266 BẢN PARENT THẬT đã có trên đĩa lúc trích (md5 kiểm TRƯỚC khi trích, KHÔNG trích kit prep).
  - Aggregate-266: `docs/PHASE9_ROUND266_LIMITS.md` **107.942 B / md5 `85af5269`, 211 dòng (wc -l; python splitlines 212 do dòng trống cuối), §14.2 header dòng 190, 17 bullet (a)–(q) dòng 192–208** (định dạng `- (a) **…**`). T10-266 TIMEOUT ở hạn cứng 14:35:51Z trước 3 bước cơ học cuối; parent ĐÓNG lượt main-chat 22:05 +07 09/12, hoàn tất closing paths (67 B / `c58055cb`) + aggregate `.done` (0 B) lúc 14:38Z sau gate-check. ĐỢT SẠCH #47, tổng điền sẵn GIỮ 41, (q) parent-266 = 67.
- Append 19:20:25Z (sau GO cuối, không ghi file nào trong S1/G1/D1 — xem §8): GAP 2.368.746 B / `8a185378`, 3.585 dòng → **2.402.621 B / `d2cd6a9a503a639fd28c43d3cc9a5abf`**, 3.607 dòng (+22 dòng). §194 header dòng 3586 (3586–3607, 22 dòng); mỗi §194 = 17 bullet (a)–(q) + 3 bullet T01 + 1 dòng nguồn; §192 (dòng 3544) + §193 (dòng 3565) nguyên vẹn.
- Nháp draft (`hidden_files/round268-t01/gap-append-268-draft.md`, 31.864 B) viết 17:45:02.963970417Z — TRƯỚC khi S1-268 att1 mở 17:51:55Z (marker DECODE-MEASURING set 17:51:55Z; waiter T7-268 ghi marker=0 lúc 17:45:35Z) → SẠCH, không F. Bốn chỗ sửa lúc append (trong bộ nhớ, KHÔNG ghi file trong D1): (1) bullet Survey #242 cập nhật POSTBOOT #242 PASS + thêm survey #243/#244/#245 (xem §1–§4); (2) bullet Reboot thêm sự kiện #62/#63/#64 (xem §5); (3) bullet Nguồn cập nhật giờ append 19:20:25Z + GO cuối 19:11:29Z (GO trap 18:25:52Z do #63 + 18:36:55Z do #64); (4) không đổi nội dung trích (a)–(q) — giữ nguyên từng chữ từ §14.2-266.
- §194 T01 bullets: Reboot #60/#61/#62/#63/#64 (báo lại verdict parent cho #60, báo cáo sự kiện #61–#64) + Survey #242/#243/#244/#245 + Đối chiếu neo 266.

## §7. Đối chiếu neo 266 (cho T10-268)

- Neo 266 tái hiện KHỚP TỪNG SỐ bằng đúng script đếm của parent (`hidden_files/round266-parent-close-REAL-PARENT/pp266-count.py`, chạy mới 17:48:17Z trên đĩa; output khớp `pp266-count.out` của parent từng số):
  - r265 (neo): 14/33/33/31; 111–265 = 1.727/5.188/4.639/4.422; 204–265 = 790/3.260/3.059/3.015; 1–265 = 2.375/11.058/7.405/7.405.
  - **r266 = 14/32/32/29** (thread-only 13/30/30/27, closing +1/+2/+2/+2; per-file: closing 2, P1 5, P2 1, P3 3, P4 5, T01 2, T1 1, T2 2, T4 2, T5 2, T56 2, T7 2, T8 1, T9 2 — đếm độc lập từ file paths KHỚP từng số; 0 missing live, 0 EXCLUDED, 3 không-mới: GAP, `apps/web/src/lib/stabilizePreview.ts`, `apps/web/src/preview.tsx`).
  - **111–266 = 1.741/5.220/4.668/4.451; 204–266 = 804/3.292/3.088/3.044; 1–266 = 2.389/11.090/7.434/7.434.**
  - **(q) parent-266 = 67** (parent-265 = 65 → T10-266 = 66 → parent-266 = 67).
- Ghi chú phương pháp (bài học tái hiện): đếm thô bằng set-dedup KHÔNG dùng EXCLUDED=40 + lọc tồn tại dưới repo-1 cho ra đường dẫn distinct cao hơn (204–266: 3.130 thay vì 3.088; 111–266: 4.713 thay vì 4.668; 1–266: 7.479 thay vì 7.434) — chênh đúng 40 EXCLUDED + 2/5 missing-live; batches/entries/mới khớp từng số ngay cả với đếm thô. Số parent đứng (script parent + shell xcheck khớp T10).
- Chờ push #12: đợt 264 + 265 + 266 = 42 batch / 98 entry / 93 đường dẫn distinct / 90 file mới + 1 file oversize 6,4 MB (chưa quyết) + 3 file GAP + `stabilizePreview.ts` + `preview.tsx` BẢN HIỆN TẠI.

## §8. DECODE-268 (ghi nhận; P3 phán chính thức)

- **S1 (smoke): 2 attempt.** Att1 [17:51:55Z, 17:52:14Z] exit=1 FAILED (marker set 17:51:55Z, app ready 17:52:07Z, clip thêm 17:52:12Z, Node exit=1 17:52:14Z — TRƯỚC #62 12 s); att2 [17:53:54Z, 17:57:12Z] exit=0 trên #243 (marker set 17:53:54Z). Draft GAP của T01-268 (birth 17:45:02.963Z) TRƯỚC cả hai attempt → **0 F cho T01 qua S1**.
- **G1:** [17:57:12Z, 17:57:34Z] (smoke att2 exit=0 → driver bắt đầu). T01-268 không ghi file nào trong G1.
- **D1a:** [17:57:34Z, 18:25:52Z] driver lan 1 trên #243: long att1 OK 18:02:50Z, normal-a att1 OK 18:10:47Z, bị #63 giết giữa normal-a và normal-b → GO trap 18:25:52Z ("driver-268 ket thuc/bi kill").
- **D1b:** [18:27:55Z, 18:36:55Z] driver lan 2 trên #244: long att1 OK 18:33:19Z, bị #64 giết khi đang chạy normal-a → GO trap 18:36:55Z. Marker DAT lại 18:27:55Z (waiter268c ghi marker=1 lúc 18:28:08Z).
- **D1c:** [18:38:03Z, 19:11:29Z] driver lan 3 trên #245: long OK 18:43:07Z, normal-a OK 18:48:47Z, normal-b OK 18:56:41Z, normal-c OK 19:04:35Z, normal-d OK 19:11:29Z → **GO cuối 19:11:29Z ("driver-268 ket thuc binh thuong")** + dòng GO trap cùng giây (trap chạy sau khi driver thoát bình thường). Marker gỡ sau GO. T01-268 không ghi file nào trong D1a/D1b/D1c.
- **T01-268 viết file:** (1) draft GAP 17:45:02.963Z (trước S1); (2) GAP append 19:20:25Z (sau GO cuối 19:11:29Z); (3) LIMITS/.done/paths sau GO cuối (xem §10). **0 F cho T01 qua mọi cửa DECODE-268.** W1-ACTIVE vắng lúc viết (kiểm 18:29:25Z + 19:19:14Z — không có marker ở repo-1, hidden_files, hay round268-t4).
- Caveat: quét F chính thức thuộc về P3-268 (decode-scan268.py) — P3 xác nhận số F cuối; T01 chỉ tự báo phần của mình.

## §9. Ghi chú khác + Cờ nộp

- **Runtime restart ×3 trong đợt 268 (theo #62/#63/#64):** session chờ của T01-268 bị gián đoạn 3 lần — sleep 1500 s (~17:53:41Z, theo #62), sleep 1200 s (~18:26:22Z, theo #63), sleep 1500 s (~18:37:17Z, theo #64); mỗi lần T01-268 kiểm lại đĩa trực tiếp sau restart (btime/boot_id/GAP md5/draft đều khớp kết quả cũ, trừ boot mới sau reboot) — không tin kết quả cũ (bài học (p)(23)-265). Ba sleep session đều KHÔNG có kết quả cuối xác nhận; không lặp lại thao tác đã bị chặn — chỉ kiểm đĩa trực tiếp.
- **Không có kit mạo danh parent đợt 268 (kiểm 19:21Z):** không có thư mục `round268-parent*` nào trong `hidden_files/` (chỉ có các kit parent của đợt cũ tới `round266-parent-close-REAL-PARENT/`); `build-loop-log.md`: KHÔNG có mục "Đợt 268" nào (grep 19:21Z, 0 hit); nhật ký ngày `2026-12-10.md` chỉ có mục "Đợt 268 — MỞ (cron worker, 00:35:51 +07 10/12/2026)" — mục MỞ đợt hợp lệ, nội dung đã kiểm: chốt chặn không còn, 14 luồng, neo 266, chờ push #12 — KHÔNG có mục mạo danh "Đợt 268 — ĐÓNG". T01-268 KHÔNG đụng `hidden_files/round266-parent-close-REAL-PARENT/` (chỉ đọc script đếm + output).
- T01-268 KHÔNG viết §14.2, không sửa MEMORY.md/AGENTS.md, không push, không release/tag, không code giả/mock, không copy `chrome-userdata`, không dùng `pkill -f`.

## §10. Cờ nộp

1. `docs/PHASE9_ROUND268_T01_LIMITS.md` (file này).
2. `docs/PHASE9_ROUND268_T01_LIMITS.md.done` — 0 byte, tạo SAU lần sửa LIMITS cuối cùng.
3. `~/workspace/repo-1-push/paths-loop/phase9-round268-t01.txt` — NUL-delimited, trailing NUL, 2 entry text: `PHASE9_GAP_ANALYSIS.md`, `docs/PHASE9_ROUND268_T01_LIMITS.md` (GAP + LIMITS; KHÔNG binary, KHÔNG dist/, KHÔNG chrome-userdata).
