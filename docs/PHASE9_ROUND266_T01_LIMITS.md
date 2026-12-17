# PHASE9_ROUND266_T01_LIMITS.md — T01-266 (boot survey + GAP §192 + §193 + O8/verify)

Đợt 266 — lượt cron 18:35:51 +07 09/12/2026 (mở 11:35:51Z). Hạn cứng 14:35:51Z (21:35:51 +07). Nộp trước hạn nộp sớm. 0 TBD.

## §0. Tóm tắt

- **Boot #239: survey 12/12 ĐẦY ĐỦ, đo trực tiếp 11:38:57–11:41:45Z (trước #59).** Btime 1796809845 = 09:50:45Z, boot_id `41c46b4e-6863-486c-8105-88e578ea3a4c`, kernel GIỮ 7.0.0-56-generic. Marker: #239 ĐỦ ĐIỀU KIỆN cộng — parent quyết ở §14.2-266. #239 chết 11:53:52Z theo #59 (sau khi survey xong).
- **Boot #240: survey 12/12 ĐẦY ĐỦ, đo trực tiếp 11:55:21–11:56:07Z (kiểm nhanh sau #59) + 12:34:48Z (đầy đủ, theo cập nhật khẩn của parent).** Btime 1796817232 = 11:53:52Z, boot_id `09416c60-d2ad-48d9-bf85-4e96d0104f2d`, kernel GIỮ 7.0.0-56-generic. Marker: #240 ĐỦ ĐIỀU KIỆN cộng — parent quyết ở §14.2-266.
- **Reboot #58 = THẬT theo parent (b)-265** — T01-266 chỉ báo lại verdict, KHÔNG phán lại. **Reboot #59 (#239→#240, ~11:53:52Z) — T01-266 chỉ BÁO CÁO sự kiện, KHÔNG phán THẬT/KHÔNG**; parent quyết ở §14.2-266 (parent xác minh độc lập trên đĩa lúc 12:34:10Z).
- **GAP §192 + §193: ĐÃ APPEND 12:36Z** (header §192 dòng 3544, §193 dòng 3565; GAP 2.301.153 B / `225a8a37` → 2.368.746 B / `8a185378`; 3.543 → 3.585 dòng). Trích CHỈ từ §14.2-264/-265 bản parent thật (md5 kiểm trên đĩa TRƯỚC khi trích); KHÔNG trích kit prep; KHÔNG tự phán đợt sạch/pre-fill.
- **Runtime restart gián đoạn session chờ của T01-266 (~11:54:34Z, sleep bị SIGTERM theo #59)** — kiểm lại đĩa trực tiếp sau restart (btime/boot_id/GAP/aggs/draft đều khớp kết quả cũ), không tin kết quả cũ.
- **Không có kit mạo danh parent đợt 266** (kiểm 12:35Z — xem §6).

## §1. Survey boot #239 (đang sống lúc đo — đo trực tiếp 11:38:57–11:41:45Z)

Đọc trực tiếp, KHÔNG qua trung gian. 12/12 nguồn khớp nhau:

| # | Nguồn | Giá trị |
|---|---|---|
| 1 | `/proc/stat` btime | 1796809845 = 09:50:45Z (kiểm 3 lần: 11:38:57Z, 11:41:36Z, 11:41:45Z — không đổi, KHÔNG có reboot #59) |
| 2 | `/proc/sys/kernel/random/boot_id` | 41c46b4e-6863-486c-8105-88e578ea3a4c |
| 3 | `uptime -s` | 2026-12-09 09:50:45 |
| 4 | `uptime` | up 1:48 @11:38:57Z; up 1:50 @11:41:36Z (khớp 09:50:45Z) |
| 5 | `/proc/uptime` | 6.491,69 s @11:38:57Z → 09:50:45Z; 6.650,45 s @11:41:36Z → 09:50:45Z; 6.659,63 s @11:41:45Z → 09:50:45Z |
| 6 | `stat /proc/1` | Modify 2026-12-09 09:51:03.427998472 +0000 (+18,4 s sau btime — cùng mẫu #238 +18,4 s) |
| 6b | `/proc/1/stat` starttime | 1750 tick, CLK_TCK=100 → 17,5 s sau boot → 09:51:02,5Z ≈ 09:51:03Z (khớp stat) |
| 7 | `uname -r` | 7.0.0-56-generic (GIỮ) |
| 8 | `journalctl --list-boots` | chỉ idx 0 = 41c46b4e… (#239); `journalctl -b -1` trống ("No journal boot entry found") |
| 9 | Journal entry sớm nhất #239 | 09:51:03Z "Journal started" |
| 10 | `last reboot` | 1 dòng: system boot 7.0.0-56-generic Wed Dec 9 09:51 still running |
| 11 | wtmp begins | Wed Dec 9 09:51:03 2026 (`who -b`: system boot Dec 9 09:51) |
| 12 | Cờ POSTBOOT #239 | `round265-t56/POSTBOOT_PASS-41c46b4e` **1.298 B / md5 `7988b1dfdfa36668cc37d7522e50c82f`**, mtime 09:58:12Z (khớp (g)-265) |

- Đối chiếu độc lập: parent kiểm trực tiếp /proc/stat + boot_id + uptime -s lúc 11:18Z (btime 1796809845, boot_id 41c46b4e) — KHỚP từng số với survey này; T10-265 kiểm btime lúc đóng 11:14:42Z.
- #239 chết 11:53:52Z theo #59 — survey xong TRƯỚC khi #239 chết (11:41:45Z). Marker: #239 ĐỦ ĐIỀU KIỆN cộng — parent quyết ở §14.2-266.

## §2. Survey boot #240 (đo trực tiếp 11:55:21–11:56:07Z kiểm nhanh + 12:34:48Z đầy đủ)

12/12 nguồn khớp nhau (hai lần đo độc lập khớp từng số):

| # | Nguồn | Giá trị |
|---|---|---|
| 1 | `/proc/stat` btime | 1796817232 = 11:53:52Z (kiểm 11:55:21Z, 11:56:07Z, 12:06:47Z, 12:21:53Z, 12:34:48Z, 12:35:14Z, 12:37:01Z — không đổi, KHÔNG có reboot #60) |
| 2 | `/proc/sys/kernel/random/boot_id` | 09416c60-d2ad-48d9-bf85-4e96d0104f2d |
| 3 | `uptime -s` | 2026-12-09 11:53:52 |
| 4 | `uptime` | up 2 min @11:56:07Z; up 40 min @12:34:48Z (khớp 11:53:52Z) |
| 5 | `/proc/uptime` | 134,66 s @11:56:07Z → 11:53:52Z; 2.456,06 s @12:34:48Z → 11:53:52Z; 2.461,07 s @12:34:53Z → 11:53:52Z (chênh 5,01 s đúng 5 s giữa hai lần đo) |
| 6 | `stat /proc/1` | Modify 2026-12-09 11:54:16.398853983 +0000 (+24,4 s sau btime — cùng mẫu #237 +24,5 s) |
| 6b | `/proc/1/stat` starttime | 2392 tick, CLK_TCK=100 → 23,92 s sau boot → 11:54:15,9Z ≈ 11:54:16Z (khớp stat) |
| 7 | `uname -r` | 7.0.0-56-generic (GIỮ) |
| 8 | `journalctl --list-boots` | chỉ idx 0 = 09416c60… (#240); `journalctl -b -1` trống ("No journal boot entry found") |
| 9 | Journal entry sớm nhất #240 | 11:54:16Z "Journal started" |
| 10 | `last reboot` | 1 dòng: system boot 7.0.0-56-generic Wed Dec 9 11:54 still running |
| 11 | wtmp begins | Wed Dec 9 11:54:16 2026 (`who -b`: system boot Dec 9 11:54) |
| 12 | Cờ POSTBOOT #240 | `round266-t56/POSTBOOT_PASS-09416c60` **1.288 B / md5 `3755a24523372ed4e5361eff6022dda3`**, mtime 12:32:32Z (T56-266 tạo; kiểm trực tiếp 12:34:48Z) |

- Marker: #240 ĐỦ ĐIỀU KIỆN cộng (12/12 đầy đủ) — parent quyết ở §14.2-266.
- Ghi chú: lần đo 11:55–11:56Z ngay sau #59 (btime/boot_id/uptime -s/journal/wtmp/kernel) khớp lần đo đầy đủ 12:34:48Z từng số — không có reboot #60 giữa hai lần đo.

## §3. Reboot #58 / #59 — báo cáo (parent phán cuối)

### #58 (#238→#239, 09:50:45Z) — THẬT theo parent (b)-265 (T01-266 báo lại, KHÔNG phán lại)
- Btime #239 1796809845, boot_id `41c46b4e-6863-486c-8105-88e578ea3a4c` (parent kiểm trực tiếp /proc/stat + boot_id lúc 11:18Z); #238 sống 7.251 s (07:49:54Z → 09:50:45Z = 2h00m51s); kernel GIỮ 7.0.0-56-generic; /tmp WIPE lần 6; xảy ra SAU GO DECODE-265 (09:23:53Z), TRƯỚC FREEZE (10:35:51Z); giết daemon lan 1 của T9 (linger tới 09:50:51Z, +6 s), watcher kiếp 11 của T56, poller i1 của T4 (poll #88 là poll cuối trên #238), waiter W1 của P1, volkey run 4 attempt 1 của P2 (bắt đầu 09:50:15Z); lệch đồng hồ giữa 2 boot ~40–45 s.
- T01-266 kiểm lại trực tiếp 11:38:57Z + 11:41:36Z + 11:41:45Z: btime vẫn 1796809845, boot_id vẫn 41c46b4e — KHỚP parent (b)-265.

### #59 (#239→#240, ~11:53:52Z) — T01-266 BÁO CÁO SỰ KIỆN, KHÔNG PHÁN THẬT/KHÔNG (parent quyết ở §14.2-266)
- Btime #240 1796817232, boot_id `09416c60-d2ad-48d9-bf85-4e96d0104f2d` (T01-266 kiểm trực tiếp 11:55:21Z + 12:34:48Z; parent xác minh độc lập trên đĩa lúc 12:34:10Z theo cập nhật khẩn); #239 sống 7.387 s (09:50:45Z → 11:53:52Z = 2h03m07s: 1796817232 − 1796809845); kernel GIỮ 7.0.0-56-generic; journal/wtmp reset theo #59 (chỉ còn idx 0 = #240, first entry 11:54:16Z).
- Xảy ra TRONG D1-266 (S1-266 mở 11:49:20Z theo marker DECODE-MEASURING; GO 12:30:44Z); giết session chờ của T01-266 (sleep bị SIGTERM ~11:54:34Z — runtime restart, xem §7) + driver D1 của P3 (driver-266 khởi động lại 11:56:38Z trên #240, chạy lại long/normal-a/b/c/d att1 đều exit=0, GO 12:30:44Z "ket thuc binh thuong").
- T01-266 KHÔNG phán #59 THẬT/KHÔNG — parent phán ở §14.2-266.

## §4. GAP §192 + §193 — ĐÃ APPEND 12:36Z (sau GO DECODE-266 12:30:44Z)

- Điều kiện append (theo brief): §14.2-264 VÀ §14.2-265 BẢN PARENT THẬT đã có trên đĩa lúc trích (md5 kiểm TRƯỚC khi trích, KHÔNG trích kit prep).
  - Aggregate-264: `docs/PHASE9_ROUND264_LIMITS.md` **92.504 B / md5 `521533d3…`**, 164 dòng, §14.2 header dòng 142, 17 bullet (a)–(q) dòng 144–160 (định dạng `(a) **…**`, không có "- " đầu dòng — khác 265). T10-264 đóng 08:20:05Z với §14.2 TRỐNG; parent ĐÓNG lượt main-chat 15:43 +07 09/12, swap 08:43:09–08:43:18Z. ĐỢT SẠCH #45, tổng điền sẵn GIỮ 41, (q) parent-264 = 63.
  - Aggregate-265: `docs/PHASE9_ROUND265_LIMITS.md` **SAU SWAP 100.870 B / md5 `e4ad042a…`**, 201 dòng, §14.2 header dòng 180, 17 bullet (a)–(q) dòng 182–198 (định dạng `- **(a) …**`). T10-265 đóng 11:14:42Z với §14.2 TRỐNG; parent ĐÓNG lượt main-chat 18:17 +07 09/12, swap xong 11:27:26Z. ĐỢT SẠCH #46, tổng điền sẵn GIỮ 41, (q) parent-265 = 65.
- Append 12:36Z (sau GO, không ghi file nào trong S1+G1 hay D1): GAP 2.301.153 B / `225a8a37`, 3.543 dòng → **2.368.746 B / `8a185378`**, 3.585 dòng (+42 dòng). §192 header dòng 3544 (3544–3564, 21 dòng), §193 header dòng 3565 (3565–3585, 21 dòng); mỗi § = 17 bullet (a)–(q) + 2 bullet T01 + 1 dòng nguồn; §190 (dòng 3502) + §191 (dòng 3523) nguyên vẹn.
- Nháp draft (`hidden_files/round266-t01/gap-append-266-draft.md`, 66.981 B) viết 11:47:34Z — TRƯỚC khi S1-266 mở 11:49:20Z (marker DECODE-MEASURING mtime 11:49:20.04Z) → SẠCH, không F. Ba chỗ sửa lúc append (trong bộ nhớ, KHÔNG ghi file trong D1): (1) bullet Reboot #59 cập nhật sự kiện #59 (bản nháp ghi "CHƯA CÓ tới 11:41:45Z" — đúng lúc viết nháp, SAI lúc append nên phải sửa); (2) "~11:5xZ" → 12:36Z (2 chỗ); (3) bullet Survey #239 thêm "#239 chết 11:53:52Z theo #59 (survey xong TRƯỚC khi #239 chết)".
- Đính chính ghi TRONG §192 (theo mẫu §191 giữ lỗi cũ + đính chính tại chỗ): (q)-264 chứa cụm SAI "dpkg #236 đã 1.569 từ #235, log sống qua #55" — giữ nguyên câu trích + ghi CẢNH BÁO theo parent (p)(1)-265 (replay #236 chạy MỚI hoàn toàn TRÊN #236, md5 `3e244c05` ≠ `f1997cad`).
- Đính chính số dòng aggregate-264: PARENT-NOTE-264 ghi "165 dòng" — đĩa kiểm 164 dòng (python splitlines = newlines = 164); chênh 1 do đếm dòng cuối, không ảnh hưởng nội dung; GAP ghi 164 dòng theo đĩa (aggregate-263 kiểm cùng phương pháp = 225 dòng, khớp GAP §191).
- §192 T01 bullets: Reboot #58 (báo lại verdict parent) + Survey #239. §193 T01 bullets: Reboot #59 (báo cáo sự kiện, không phán) + Đối chiếu neo 265.

## §5. Đối chiếu neo 265 (cho T10-266)

- r265 = 14/33/33/31; 204–265 = 790/3.260/3.059/3.015; (q) parent-265 = 65 — KHỚP parent (c)-265 từng số (đối chiếu trực tiếp với §14.2-265 bản parent thật đã kiểm md5; KHÔNG đếm lại từ đầu).
- Neo parent-264 tái hiện đúng: r264 = 14/33/33/30; 204–264 = 776/3.227/3.028/2.984; (q) parent-264 = 63.
- Chờ push #12: đợt 264 + 265 = 28 batch / 66 entry / 64 đường dẫn / 61 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx).

## §6. Không có kit mạo danh parent đợt 266 (kiểm 12:35Z)

- Không có thư mục `round266-parent*` nào trong `hidden_files/` (chỉ có `round266-p1`, `round266-p2`, `round266-p2-postfix`, `round266-p3`, `round266-p4`, `round266-t1`, `round266-t10`, `round266-t2`, `round266-t4`, `round266-t5`, `round266-t56`, `round266-t7`, `round266-t8`, `round266-t9` + `round266-t01` của T01).
- `build-loop-log.md`: KHÔNG có mục "Đợt 266" nào (grep 12:37Z, 0 hit). `~/memory/2026-12-09.md`: KHÔNG có mục "Đợt 266" nào (grep 12:37Z, 0 hit). Không có mục mạo danh "Đợt 266 — ĐÓNG".
- T01-266 KHÔNG đụng `hidden_files/round264-parent-close-REAL-PARENT/` hay `round265-parent-close-REAL-PARENT/` (chỉ đọc).

## §7. Ghi chú khác + Cờ nộp

- **DECODE-266 (ghi nhận, P3 phán):** S1 mở 11:49:20Z (marker DECODE-MEASURING mtime 11:49:20.04Z — TRỄ so với mốc dự kiến 11:46:28Z); D1 bị #59 ngắt (driver-266 khởi động lại 11:56:38Z trên #240, ghi "CANH BAO: marker DECODE da co truoc khi driver bat dau (stale...)" rồi tiếp tục); GO 12:30:44Z ("driver-266 ket thuc binh thuong", long/normal-a/b/c/d att1 đều exit=0). T01-266 KHÔNG ghi file nào trong S1+G1 hay D1 (nháp draft 11:47:34Z trước S1; GAP append + LIMITS/.done/paths sau GO).
- **Runtime restart (~11:54Z):** session chờ của T01-266 bị gián đoạn (sleep 900 s bị SIGTERM ~11:54:34Z, trùng #59); sau restart, T01-266 kiểm lại đĩa trực tiếp: btime/boot_id mới (#240), GAP md5 `225a8a37` không đổi, aggregate-264/265 md5 không đổi, draft 66.981 B nguyên vẹn — không tin kết quả cũ (bài học (p)(23)-265).
- **Lỗi thao tác của T01-266 khi append GAP:** script append lần đầu dừng ở assertion đếm "- **" (đếm chuỗi con = 41 do (p)-264 trích dẫn `"- **"` trong text, không phải 40 bullet) — GAP CHƯA bị ghi gì (assertion dừng trước khi mở file ghi); sửa assertion thành đếm dòng bắt đầu bằng "- **" (= 40) rồi chạy lại, append thành công 12:36Z.
- **Cập nhật khẩn của parent (12:34:10Z):** parent xác minh độc lập #59 trên đĩa và yêu cầu survey #240 12/12 + ghi #59 vào LIMITS — đã làm ở §2/§3; GAP §192 + §193 không đổi theo yêu cầu (trừ bullet Reboot #59 đã cập nhật sự kiện #59 trước khi append).
- T01-266 KHÔNG viết §14.2, không sửa MEMORY.md/AGENTS.md, không push, không release/tag, không code giả/mock, không copy `chrome-userdata`, không dùng `pkill -f`.

## §8. Cờ nộp

1. `docs/PHASE9_ROUND266_T01_LIMITS.md` (file này).
2. `docs/PHASE9_ROUND266_T01_LIMITS.md.done` — 0 byte, tạo SAU lần sửa LIMITS cuối cùng.
3. `~/workspace/repo-1-push/paths-loop/phase9-round266-t01.txt` — NUL-delimited, trailing NUL, 2 entry text: `PHASE9_GAP_ANALYSIS.md`, `docs/PHASE9_ROUND266_T01_LIMITS.md` (GAP + LIMITS; KHÔNG binary, KHÔNG dist/, KHÔNG chrome-userdata).
