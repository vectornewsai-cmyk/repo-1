# PHASE9_ROUND308_T01_LIMITS.md — T01 đợt 308: GAP §234 (§14.2-307 verbatim + footer) + survey boot 796822de/hai reboot #139/#140

Đợt 308 mở sched 17:35:51Z 15/12/2026 (00:35:51 +07 16/12); FREEZE 19:35Z; hạn cứng 20:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-307 §14.2 (đặc biệt (q) bàn giao) + §2 T01-307 + LIMITS T01-307 trên đĩa: aggregate 33.535 B / md5 `2306a67abfcbb1c0d1d90a6d3c45cdc7`, 113 dòng, footer dòng 93, §14.2 header dòng 95, 17 bullet (a)–(q) dòng 97–113, mtime 17:01:02Z 15/12; (q) parent-307 = 147, giao T01-308: GAP §234 (§14.2-307 verbatim) + survey boot 796822de/hai reboot. (g)-307: GAP §233 đã append, GAP 3.199.337 B / `dd613c1e`, 4.525 dòng. GAP trước append khớp: 3.199.337 B / `dd613c1e25712bd70cb8087298db9846`, 4.525 dòng.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §234 verbatim 17/17 bullet §14.2-307 + footer dòng 93 bằng script đọc trực tiếp trên đĩa, append 17:53:56Z 15/12.
  - Assert TRƯỚC ghi: aggregate 33.535 B / `2306a67a…`; GAP 3.199.337 B / `dd613c1e…`, 4.525 dòng; 17 bullet đúng thứ tự (a)–(q); footer đúng tiền tố `Batch stage / Tổng batch: đợt 307`; chưa có header §234; boot_id khớp đo trực tiếp.
  - GAP SAU append: **3.216.744 B / md5 `bfb4afece15246e82d2f8026474cdc3d`, 4.549 dòng** (thêm 17.407 B / 24 dòng); header §234 dòng 4527, bullet verbatim dòng 4529–4545, footer verbatim dòng 4546, 3 bullet T01 (reboot/survey/nguồn) dòng 4547–4549.
  - Kiểm khớp sau ghi: prefix 3.199.337 B đầu GAP nguyên vẹn byte-từng-byte (PASS); 17 dòng 4529–4545 == 17 bullet §14.2-307 từng ký tự (PASS); dòng 4546 == footer aggregate dòng 93 từng ký tự (PASS); đúng 1 header §234.
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 + biến thể MEASURING (464 đường: 4 gốc repo-1/goals-hidden//tmp/workspace × {DECODE,W1}-{ACTIVE,MEASURING} cộng biến thể `round308-{t4,p3,t01}`, `round308`, `round307-{t4,p3}`, `round307` ở cả hai vị trí tiền/hậu tố, cả dạng `-` và `.`), kiểm lại ngay trước ghi trong script append và sau ghi; gate CLEAR mọi lần ghi (append GAP + LIMITS + paths + .done). Tự khai ứng viên trung thực: 0 ứng viên ghi-trong-cửa; không lần ghi nào bị marker thật chặn; T01 không có process redirect stdout nào còn sống.

## Survey boot (BÁO CÁO SỰ KIỆN — parent/T10-308 phán số thứ tự; T56-308/T2-308 phán POSTBOOT/(m) FINAL)

- **Reboot mới sau boot #321:** #321 (`796822de-8975-4ca2-8c89-70a87a16e152`, btime/`uptime -s` 15:41:19Z 15/12 theo (b)-307; parent-307 kiểm trực tiếp còn sống ở lượt đóng, aggregate mtime 17:01:02Z; T01-308 đo trực tiếp còn sống 17:38:02Z 15/12, sau sched mở đợt 308 17:35:51Z) đã chết trong khoảng (17:38:02Z, 17:43:11Z] 15/12 → boot hiện tại btime 1797356591 = **17:43:11Z 15/12**, boot_id **`bc0490d0-a2c8-4653-b068-a3a74516fc37`** (`uptime -s` 2026-12-15 17:43:11 + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 17:53:56Z 15/12 — kiểm trực tiếp không tin sẵn; boot đã đổi ngay trong lúc T01-308 đang đọc hồ sơ, giữa hai lần đo 17:38:02Z và 17:50:42Z).
- Nếu không có boot trung gian không ghi nhận, #321 sống theo btime **7.312 s (2h01m52s)**; chỉ khoanh được #321 còn sống 17:38:02Z và đã chết trước 17:43:11Z — giờ chết chính xác trong khoảng (17:38:02Z, 17:43:11Z] chưa xác minh được. /tmp WIPE mới (birth /tmp 2026-12-15 17:43:34.844437346 +0000). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile). T01 chỉ báo cáo sự kiện/số đo trực tiếp, **parent phán số thứ tự reboot/boot**.
- Hai reboot 307 từ hồ sơ (b)-307 đều THẬT: #139 #319 `f9fb0759` chết (~11:57Z, 12:57:39Z] → #320 `9d3ee1eb` btime 12:57:39Z 15/12; #140 #320 → #321 `796822de-8975-4ca2-8c89-70a87a16e152` btime 15:41:19Z 15/12 giữa DECODE — cả #320 lẫn #321 nay đã chết. Boot hiện tại: kernel GIỮ 7.0.0-56-generic. dpkg.log lúc đo 17:53:56Z: **2 dòng / 94 B / md5 `c8d42d479a29c6ca1b69530ffc8a6727`** (mtime 17:45:44Z) — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-308 phán). Cache apt 180 file .deb lúc đo; `gst-inspect-1.0` KHÔNG có trên PATH lúc đo; cờ POSTBOOT T01 không kiểm (T56-308 phán).
- (g)-307: POSTBOOT #318 = PASS FINAL, #320 + #321 PASS quan sát → FINAL thuộc T56-308, POSTBOOT/watcher gen76 boot hiện tại cũng thuộc T56-308; (d)-307 (m) #317 = 0 FINAL, #318 = 1 FINAL, #319 = 1 quan sát chưa tính, #320/#321 chưa phán và nay đã chết → T2-308 phán tiếp; pin/Replay #320/#321 thuộc T5-308.

## Giới hạn / không làm

- KHÔNG tự phán đợt 307 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot/boot chính thức. Giờ chết #321 chỉ khoanh (17:38:02Z, 17:43:11Z]; chưa loại trừ boot trung gian không ghi nhận.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-307 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2-308, KHÔNG sửa MEMORY.md/AGENTS.md/log. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND308_T01_LIMITS.md`.
