# PHASE9_ROUND311_T01_LIMITS.md — T01 đợt 311: GAP §237 (§14.2-310 verbatim + footer) + survey boot a3cc344b/reboot sau ghi

Đợt 311 mở sched 05:35:51Z 16/12/2026 (12:35:51 +07); FREEZE 07:35Z; hạn cứng 08:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-310 §14.2 (đặc biệt (q) bàn giao) + LIMITS T01-310 trên đĩa: aggregate 37.041 B / md5 `c6ee35a8c5cc2bed3b0456b8d4c8b524`, 112 dòng, footer dòng 92, §14.2 header dòng 94, 17 bullet (a)–(q) dòng 96–112, mtime 04:29:05Z 16/12; (q) parent-310 = 153, giao T01-311: GAP §237 (§14.2-310 verbatim) + survey boot 11f004e3/reboot sau ghi (brief worker cập nhật: boot hiện tại a3cc344b). (g)-310: GAP §236 đã append, GAP 3.251.927 B / `8266476c`, 4.597 dòng. GAP trước append khớp: 3.251.927 B / `8266476ced4d8b33a8e93b6d828385bc`, 4.597 dòng.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §237 verbatim 17/17 bullet §14.2-310 + footer dòng 92 bằng script đọc trực tiếp trên đĩa (stdin, không để lại script), append 05:40:18Z 16/12.
  - Assert TRƯỚC ghi: aggregate 37.041 B / `c6ee35a8…`; GAP 3.251.927 B / `8266476c…`, 4.597 dòng; 17 bullet đúng thứ tự (a)–(q); footer đúng tiền tố `Batch stage / Tổng batch: đợt 310`; chưa có header §237; boot_id khớp đo trực tiếp `a3cc344b-c4a8-4d20-9b72-60f7cb5fb020`.
  - GAP SAU append: **3.269.075 B / md5 `f58696995a7c6c18b7a3149baac14e3d`, 4.621 dòng** (thêm 17.148 B / 24 dòng); header §237 dòng 4599, bullet verbatim dòng 4601–4617, footer verbatim dòng 4618, 3 bullet T01 (reboot/survey/nguồn) dòng 4619–4621.
  - Kiểm khớp sau ghi: prefix 3.251.927 B đầu GAP nguyên vẹn byte-từng-byte (PASS); 17 dòng 4601–4617 == 17 bullet §14.2-310 từng ký tự (PASS); dòng 4618 == footer aggregate dòng 92 từng ký tự (PASS); đúng 1 header §237.
  - Tự khai: lần chạy append đầu abort TRƯỚC khi ghi do assert md5 đầy đủ của aggregate trong script T01 gõ sai hậu tố (GAP không đổi, kiểm lại size/md5 nguyên trạng trước lần chạy thứ hai thành công) — không phải ứng viên ghi-trong-cửa.
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 + biến thể MEASURING (2.816 đường: 4 gốc repo-1/goals-hidden//tmp/workspace × {DECODE,W1}-{ACTIVE,MEASURING} cả dạng `-` và `_`, cộng biến thể `round311-{t4,p3,t01}`, `round311`, `round310-{t4,p3}`, `round310` ở cả hai vị trí tiền/hậu tố, cả dạng `-`/`.`/`_`, cả dạng ẩn `.` và hậu tố `.marker`), kiểm lại ngay trước ghi trong script append/write; gate CLEAR mọi lần ghi (append GAP + LIMITS + paths + .done). Tự khai ứng viên trung thực: 0 ứng viên ghi-trong-cửa; không lần ghi nào bị marker thật chặn; T01 không có process redirect stdout nào còn sống.

## Survey boot (BÁO CÁO SỰ KIỆN — parent phán số thứ tự; T56-311/T2-311 phán POSTBOOT/(m) FINAL)

- **Boot #326 đã chết, boot hiện tại mới:** #326 (`11f004e3-7921-444b-8888-b805e0310888`, btime 01:53:24Z 16/12 theo (b)-310, parent-310 kiểm trực tiếp ở lượt đóng; aggregate-310 mtime cuối 04:29:05Z 16/12) nay đã chết trước boot hiện tại btime 1797398099 = **05:14:59Z 16/12**, boot_id **`a3cc344b-c4a8-4d20-9b72-60f7cb5fb020`** (`uptime -s` 2026-12-16 05:14:59 + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 05:37:24Z, 05:39:07Z và ngay trước append 05:40:18Z 16/12 — khớp boot lúc worker mở đợt 311; kiểm trực tiếp không tin sẵn).
- Nếu không có boot trung gian không ghi nhận: #326 sống theo btime **12.095 s (3h21m35s)** (01:53:24Z → 05:14:59Z 16/12); giờ chết chính xác của #326 chưa xác minh được, chưa loại trừ boot trung gian không ghi nhận. /tmp WIPE mới (birth /tmp 2026-12-16 05:15:16.397998919 +0000). Kernel hiện tại **7.0.0-57-generic** (GIỮ như (b)-310). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile — `journalctl --list-boots` lúc đo chỉ còn boot hiện tại a3cc344b, first entry 05:15:16Z 16/12, không còn journal của #326). T01 chỉ báo cáo sự kiện/số đo trực tiếp, **parent phán số thứ tự reboot/boot**.
- Reboot #145 từ hồ sơ (b)-310 THẬT: #325 045ef44a → #326 11f004e3 btime 01:53:24Z 16/12 — nay #326 cũng đã chết. dpkg.log lúc đo 05:39:07Z: **2 dòng / 94 B / md5 `2307d15467a3e1d2b7dfb7057a1570e7`** (mtime 05:35:40Z) — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-311 phán). Cache apt 0 file .deb lúc đo; `gst-inspect-1.0` KHÔNG có trên PATH lúc đo; cờ POSTBOOT T01 không kiểm (T56-311 phán).
- (g)-310: POSTBOOT #324 = KHÔNG PASS FINAL, #325 = PASS FINAL qua repair quan sát, boot 11f004e3 PASS qua repair quan sát → FINAL thuộc T56-311, POSTBOOT/watcher gen79 boot hiện tại cũng thuộc T56-311; (d)-310 (m) #324 = 0 FINAL, #325 = 1 FINAL → n (m) 172/236, #326 = 0 quan sát nay đã chết → T2-311 phán tiếp; pin/Replay #325/#326 thuộc T5-311.

## Giới hạn / không làm

- KHÔNG tự phán đợt 310 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot/boot chính thức. Giờ chết #326 chỉ khoanh theo btime boot kế; chưa loại trừ boot trung gian không ghi nhận; journal của #326 không còn đọc được (volatile, chỉ còn boot hiện tại).
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-310 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2-311, KHÔNG sửa MEMORY.md/AGENTS.md/log/aggregate. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND311_T01_LIMITS.md`. Mọi phán trong file này là ĐỀ XUẤT, parent FINAL.
