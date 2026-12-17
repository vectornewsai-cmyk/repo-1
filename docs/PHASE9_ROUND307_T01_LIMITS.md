# PHASE9_ROUND307_T01_LIMITS.md — T01 đợt 307: GAP §233 (§14.2-306 verbatim + footer) + survey boot #319/boot hiện tại

Đợt 307 mở sched 14:35:51Z 15/12/2026 (21:35:51 +07); FREEZE 16:35Z; hạn cứng 17:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-306 §14.2 (đặc biệt (q) bàn giao) + §2 T01-306 + LIMITS T01-306 trên đĩa: aggregate 31.488 B / md5 `98d7426ad2bc9684a1ec5b8de6586180`, 114 dòng, footer dòng 94, §14.2 header dòng 96, 17 bullet (a)–(q) dòng 98–114, mtime 11:57:05Z 15/12; (q) parent-306 = 145, giao T01-307: GAP §233 (§14.2-306 verbatim) + survey boot f9fb0759/ba reboot. (g)-306: GAP §232 đã append, GAP 3.181.888 B / `0a267146`, 4.501 dòng. GAP trước append khớp: 3.181.888 B / `0a26714665419e2119347482a7d2d7b6`, 4.501 dòng.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §233 verbatim 17/17 bullet §14.2-306 + footer dòng 94 bằng script đọc trực tiếp trên đĩa, append 14:42:52Z 15/12.
  - Assert TRƯỚC ghi: aggregate 31.488 B / `98d7426a…`; GAP 3.181.888 B / `0a267146…`, 4.501 dòng; 17 bullet đúng thứ tự (a)–(q); footer đúng tiền tố `Batch stage / Tổng batch: đợt 306`; chưa có header §233; boot_id khớp đo trực tiếp.
  - GAP SAU append: **3.199.337 B / md5 `dd613c1e25712bd70cb8087298db9846`, 4.525 dòng** (thêm 17.449 B / 24 dòng); header §233 dòng 4503, bullet verbatim dòng 4505–4521, footer verbatim dòng 4522, 3 bullet T01 (reboot/survey/nguồn) dòng 4523–4525.
  - Kiểm khớp sau ghi: prefix 3.181.888 B đầu GAP nguyên vẹn byte-từng-byte (PASS); 17 dòng 4505–4521 == 17 bullet §14.2-306 từng ký tự (PASS); dòng 4522 == footer aggregate dòng 94 từng ký tự (PASS); đúng 1 header §233.
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 + biến thể MEASURING (464 đường: 4 gốc repo-1/goals-hidden//tmp/workspace × {DECODE,W1}-{ACTIVE,MEASURING} cộng biến thể `round307-{t4,p3,t01}`, `round307`, `round306-{t4,p3}`, `round306` ở cả hai vị trí tiền/hậu tố, cả dạng `-` và `.`), kiểm lại ngay trước ghi trong script append và sau ghi; gate CLEAR mọi lần ghi (append GAP + LIMITS + paths + .done). Tự khai ứng viên trung thực: 0 ứng viên ghi-trong-cửa; không lần ghi nào bị marker thật chặn; T01 không có process redirect stdout nào còn sống.

## Survey boot (BÁO CÁO SỰ KIỆN — parent/T10-307 phán số thứ tự; T56-307/T2-307 phán POSTBOOT/(m) FINAL)

- **Reboot mới sau boot #319:** #319 (btime/`uptime -s` 11:43:19Z 15/12, boot_id `f9fb0759-6b1b-43f4-b90e-53159807909d` theo (b)-306; parent-306 kiểm trực tiếp còn sống ở lượt đóng, aggregate mtime 11:57:05Z) đã chết sau đóng 306, trước lượt mở đợt 307 → boot hiện tại btime 1797339459 = **12:57:39Z 15/12**, boot_id **`9d3ee1eb-e967-463f-bba9-25ac317702d7`** (`uptime -s` 2026-12-15 12:57:39 + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 14:42:08Z/14:42:52Z 15/12 — kiểm trực tiếp không tin sẵn, khớp brief worker lúc mở đợt).
- Nếu không có boot trung gian không ghi nhận, #319 chết lúc **12:57:39Z 15/12**, sống theo btime **4.460 s (1h14m20s)**; chỉ khoanh được #319 còn sống lúc parent đóng 306 (~11:57Z, aggregate mtime 11:57:05Z) và đã chết trước 12:57:39Z — giờ chết chính xác trong khoảng (~11:57Z, 12:57:39Z] chưa xác minh được. /tmp WIPE mới (birth /tmp 2026-12-15 12:57:57.294069186 +0000). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile). T01 chỉ báo cáo sự kiện/số đo trực tiếp, **parent phán số thứ tự reboot/boot**.
- Ba reboot 306 từ hồ sơ (b)-306: #317 tiền tố `5f6c474f` btime 08:35:00Z, #318 tiền tố `86e9300e` btime 09:34:43Z giữa DECODE, #319 `f9fb0759…` btime 11:43:19Z sau hạn cứng — cả ba đã chết trước 12:57:39Z. Boot hiện tại: kernel GIỮ 7.0.0-56-generic. dpkg.log lúc đo 14:42:08Z: **1.569 dòng / 116.105 B / md5 `7428378cc4a982f31d09fbcc539b7cef`** (mtime 13:15:19Z) — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-307 phán). Cache apt 180 file .deb lúc đo; `gst-inspect-1.0` CÓ trên PATH (`/usr/bin/gst-inspect-1.0`) lúc đo; cờ POSTBOOT T01 không kiểm (T56-307 phán).
- (g)-306: POSTBOOT #315 = PASS FINAL, #316 không bằng chứng PASS, #317 CHUA DU, #318 PASS quan sát qua replay đầy đủ 1.569/269 và boot #318 đã chết → FINAL thuộc T56-307, POSTBOOT/watcher gen75 boot hiện tại cũng thuộc T56-307; (d)-306 (m) #315 = 0 FINAL, #316 = 1 FINAL, #317/#318/#319 chưa phán và nay đã chết → T2-307 phán tiếp; pin/Replay #317/#318 thuộc T5-307.

## Giới hạn / không làm

- KHÔNG tự phán đợt 306 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot/boot chính thức. Giờ chết #319 chỉ khoanh (~11:57Z, 12:57:39Z]; chưa loại trừ boot trung gian không ghi nhận.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-306 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2-307, KHÔNG sửa MEMORY.md/AGENTS.md/log. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND307_T01_LIMITS.md`.
