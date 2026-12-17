# PHASE9_ROUND310_T01_LIMITS.md — T01 đợt 310: GAP §236 (§14.2-309 verbatim + footer) + survey boot 045ef44a/reboot sau ghi

Đợt 310 mở sched 02:35:51Z 16/12/2026 (09:35:51 +07); FREEZE 04:35Z; hạn cứng 05:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-309 §14.2 (đặc biệt (q) bàn giao) + §2 T01-309 + LIMITS T01-309 trên đĩa: aggregate 38.858 B / md5 `0149fb5aaaab44511afaf2725cc9d208`, 114 dòng, footer dòng 94, §14.2 header dòng 96, 17 bullet (a)–(q) dòng 98–114, mtime 22:58:52Z 15/12; (q) parent-309 = 151, giao T01-310: GAP §236 (§14.2-309 verbatim) + survey boot 045ef44a/reboot sau ghi. (g)-309: GAP §235 đã append, GAP 3.234.331 B / `9b4afe33`, 4.573 dòng. GAP trước append khớp: 3.234.331 B / `9b4afe339b8a70f317a5cb8713f29363`, 4.573 dòng.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §236 verbatim 17/17 bullet §14.2-309 + footer dòng 94 bằng script đọc trực tiếp trên đĩa (stdin, không để lại script), append 02:37:48Z 16/12.
  - Assert TRƯỚC ghi: aggregate 38.858 B / `0149fb5a…`; GAP 3.234.331 B / `9b4afe33…`, 4.573 dòng; 17 bullet đúng thứ tự (a)–(q); footer đúng tiền tố `Batch stage / Tổng batch: đợt 309`; chưa có header §236; boot_id khớp đo trực tiếp `11f004e3-7921-444b-8888-b805e0310888`.
  - GAP SAU append: **3.251.927 B / md5 `8266476ced4d8b33a8e93b6d828385bc`, 4.597 dòng** (thêm 17.596 B / 24 dòng); header §236 dòng 4575, bullet verbatim dòng 4577–4593, footer verbatim dòng 4594, 3 bullet T01 (reboot/survey/nguồn) dòng 4595–4597.
  - Kiểm khớp sau ghi: prefix 3.234.331 B đầu GAP nguyên vẹn byte-từng-byte (PASS); 17 dòng 4577–4593 == 17 bullet §14.2-309 từng ký tự (PASS); dòng 4594 == footer aggregate dòng 94 từng ký tự (PASS); đúng 1 header §236.
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 + biến thể MEASURING (928 đường: 4 gốc repo-1/goals-hidden//tmp/workspace × {DECODE,W1}-{ACTIVE,MEASURING} cộng biến thể `round310-{t4,p3,t01}`, `round310`, `round309-{t4,p3}`, `round309` ở cả hai vị trí tiền/hậu tố, cả dạng `-` và `.`, cả dạng ẩn `.`), kiểm lại ngay trước ghi trong script append/write; gate CLEAR mọi lần ghi (append GAP + LIMITS + paths + .done). Tự khai ứng viên trung thực: 0 ứng viên ghi-trong-cửa; không lần ghi nào bị marker thật chặn; T01 không có process redirect stdout nào còn sống.

## Survey boot (BÁO CÁO SỰ KIỆN — parent phán số thứ tự; T56-310/T2-310 phán POSTBOOT/(m) FINAL)

- **Boot #325 đã chết, boot hiện tại mới:** #325 (`045ef44a-4982-4e85-897f-82c21b6484ce`, btime 21:57:00Z 15/12 theo (b)-309, parent-309 kiểm trực tiếp ở lượt đóng; aggregate-309 mtime cuối 22:58:52Z 15/12) nay đã chết trước boot hiện tại btime 1797386004 = **01:53:24Z 16/12**, boot_id **`11f004e3-7921-444b-8888-b805e0310888`** (`uptime -s` 2026-12-16 01:53:24 + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 02:37:24Z và 02:37:48Z 16/12 — khớp boot lúc worker mở đợt 310; kiểm trực tiếp không tin sẵn).
- Nếu không có boot trung gian không ghi nhận: #325 sống theo btime **14.184 s (3h56m24s)** (21:57:00Z 15/12 → 01:53:24Z 16/12); giờ chết chính xác của #325 chưa xác minh được, chưa loại trừ boot trung gian không ghi nhận. /tmp WIPE mới (birth /tmp 2026-12-16 01:53:44.201803833 +0000). Kernel hiện tại **7.0.0-57-generic** (GIỮ như (b)-309). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile — `journalctl --list-boots` lúc đo chỉ còn boot hiện tại 11f004e3, first entry 01:53:44Z 16/12, không còn journal của #325). T01 chỉ báo cáo sự kiện/số đo trực tiếp, **parent phán số thứ tự reboot/boot**.
- Reboot #142/#143/#144 từ hồ sơ (b)-309 THẬT: #322 bc0490d0 → #323 fb8d0a5b btime 19:55:15Z, #323 → #324 4c389910 btime 20:34:59Z, #324 → #325 045ef44a btime 21:57:00Z 15/12 — nay #325 cũng đã chết. dpkg.log lúc đo 02:37:24Z: **2 dòng / 94 B / md5 `64511c5f5e82f4a878a85bf2a7dc44c4`** (mtime 02:13:51Z) — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-310 phán). Cache apt 0 file .deb lúc đo; `gst-inspect-1.0` KHÔNG có trên PATH lúc đo; cờ POSTBOOT T01 không kiểm (T56-310 phán).
- (g)-309: POSTBOOT bc0490d0 = PASS FINAL, fb8d0a5b không-watcher, 4c389910 KHÔNG PASS, 045ef44a PASS qua repair quan sát → FINAL thuộc T56-310, POSTBOOT/watcher gen78 boot hiện tại cũng thuộc T56-310; (d)-309 (m) #322 = 1 FINAL, #323 = 1 FINAL, #324 = 0 quan sát nay đã chết, #325 chưa đo → T2-310 phán tiếp; pin/Replay #324/#323 thuộc T5-310.

## Giới hạn / không làm

- KHÔNG tự phán đợt 309 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot/boot chính thức. Giờ chết #325 chỉ khoanh theo btime boot kế; chưa loại trừ boot trung gian không ghi nhận; journal của #325 không còn đọc được (volatile, chỉ còn boot hiện tại).
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-309 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2-310, KHÔNG sửa MEMORY.md/AGENTS.md/log. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND310_T01_LIMITS.md`.
