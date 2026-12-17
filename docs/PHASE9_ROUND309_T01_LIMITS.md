# PHASE9_ROUND309_T01_LIMITS.md — T01 đợt 309: GAP §235 (§14.2-308 verbatim + footer) + survey boot fb8d0a5b/reboot sau ghi

Đợt 309 mở sched 20:35:51Z 15/12/2026 (03:35:51 +07 16/12); FREEZE 22:35Z; hạn cứng 23:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-308 §14.2 (đặc biệt (q) bàn giao) + §2 T01-308 + LIMITS T01-308 trên đĩa: aggregate 35.944 B / md5 `12920f842d152a5d79d6d17e7bd76b79`, 112 dòng, footer dòng 92, §14.2 header dòng 94, 17 bullet (a)–(q) dòng 96–112, mtime 20:05:57Z 15/12; (q) parent-308 = 149, giao T01-309: GAP §235 (§14.2-308 verbatim) + survey boot fb8d0a5b/reboot sau ghi. (g)-308: GAP §234 đã append, GAP 3.216.744 B / `bfb4afec`, 4.549 dòng. GAP trước append khớp: 3.216.744 B / `bfb4afece15246e82d2f8026474cdc3d`, 4.549 dòng.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §235 verbatim 17/17 bullet §14.2-308 + footer dòng 92 bằng script đọc trực tiếp trên đĩa (stdin, không để lại script), append 20:44:17Z 15/12.
  - Assert TRƯỚC ghi: aggregate 35.944 B / `12920f84…`; GAP 3.216.744 B / `bfb4afec…`, 4.549 dòng; 17 bullet đúng thứ tự (a)–(q); footer đúng tiền tố `Batch stage / Tổng batch: đợt 308`; chưa có header §235; boot_id khớp đo trực tiếp `4c389910-0d7c-46a3-9169-79290fef5c4e`.
  - GAP SAU append: **3.234.331 B / md5 `9b4afe339b8a70f317a5cb8713f29363`, 4.573 dòng** (thêm 17.587 B / 24 dòng); header §235 dòng 4551, bullet verbatim dòng 4553–4569, footer verbatim dòng 4570, 3 bullet T01 (reboot/survey/nguồn) dòng 4571–4573.
  - Kiểm khớp sau ghi: prefix 3.216.744 B đầu GAP nguyên vẹn byte-từng-byte (PASS); 17 dòng 4553–4569 == 17 bullet §14.2-308 từng ký tự (PASS); dòng 4570 == footer aggregate dòng 92 từng ký tự (PASS); đúng 1 header §235.
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 + biến thể MEASURING (464 đường: 4 gốc repo-1/goals-hidden//tmp/workspace × {DECODE,W1}-{ACTIVE,MEASURING} cộng biến thể `round309-{t4,p3,t01}`, `round309`, `round308-{t4,p3}`, `round308` ở cả hai vị trí tiền/hậu tố, cả dạng `-` và `.`), kiểm lại ngay trước ghi trong script append; gate CLEAR mọi lần ghi (append GAP + LIMITS + paths + .done). Tự khai ứng viên trung thực: 0 ứng viên ghi-trong-cửa; không lần ghi nào bị marker thật chặn; T01 không có process redirect stdout nào còn sống.

## Survey boot (BÁO CÁO SỰ KIỆN — parent phán số thứ tự; T56-309/T2-309 phán POSTBOOT/(m) FINAL)

- **Hai reboot sau boot #322:** #322 (`bc0490d0-a2c8-4653-b068-a3a74516fc37`, btime 17:43:11Z 15/12 theo (b)-308) đã chết trước boot `fb8d0a5b` (`uptime -s` 19:55:15Z 15/12 — parent-308 kiểm trực tiếp ở lượt đóng, (b)/(p)(3)-308; aggregate-308 birth=mtime 19:55:11Z, mtime cuối 20:05:57Z); `fb8d0a5b` nay cũng đã chết trước boot hiện tại btime 1797366899 = **20:34:59Z 15/12**, boot_id **`4c389910-0d7c-46a3-9169-79290fef5c4e`** (`uptime -s` 2026-12-15 20:34:59 + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 20:42:59Z và 20:44:17Z 15/12 — khớp boot lúc worker mở đợt 309; kiểm trực tiếp không tin sẵn).
- Nếu không có boot trung gian không ghi nhận: #322 sống theo btime **7.924 s (2h12m04s)** (17:43:11Z → 19:55:15Z), `fb8d0a5b` sống **2.384 s (39m44s)** (19:55:15Z → 20:34:59Z); giờ chết chính xác của từng boot chưa xác minh được, chưa loại trừ boot trung gian không ghi nhận. /tmp WIPE mới (birth /tmp 2026-12-15 20:35:16.773737247 +0000). Kernel hiện tại **7.0.0-57-generic** (đổi từ 7.0.0-56-generic ở (b)-308). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile). T01 chỉ báo cáo sự kiện/số đo trực tiếp, **parent phán số thứ tự reboot/boot**.
- Reboot #141 từ hồ sơ (b)-308 THẬT: #321 `796822de` chết trong (17:38:02Z, 17:43:11Z] → #322 `bc0490d0` btime 17:43:11Z 15/12 — nay cả #322 lẫn `fb8d0a5b` đều đã chết. dpkg.log lúc đo 20:42:59Z: **2 dòng / 94 B / md5 `70ea6f68a2eaa8229a86c2e0fd688219`** (mtime 20:37:16Z) — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-309 phán). Cache apt 0 file .deb lúc đo; `gst-inspect-1.0` KHÔNG có trên PATH lúc đo; cờ POSTBOOT T01 không kiểm (T56-309 phán).
- (g)-308: POSTBOOT #320/#321 = PASS FINAL, bc0490d0 PASS quan sát → FINAL thuộc T56-309, POSTBOOT/watcher gen77 boot hiện tại cũng thuộc T56-309; (d)-308 (m) #319 = 1 FINAL, #320 = 0 FINAL, #321 = 1 FINAL, bc0490d0 = 1 quan sát chưa tính và nay đã chết → T2-309 phán tiếp; pin/Replay bc0490d0 thuộc T5-309.

## Giới hạn / không làm

- KHÔNG tự phán đợt 308 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot/boot chính thức. Giờ chết #322/`fb8d0a5b` chỉ khoanh theo btime boot kế; chưa loại trừ boot trung gian không ghi nhận.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-308 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2-309, KHÔNG sửa MEMORY.md/AGENTS.md/log. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND309_T01_LIMITS.md`.
