# PHASE9_ROUND297_T01_LIMITS.md — T01 đợt 297: GAP §223 (§14.2-296 verbatim + footer) + survey boot khả năng #301/#302

Đợt 297 mở 02:35:51Z 14/12/2026 (09:35:51 +07 14/12); FREEZE 04:35Z; hạn cứng 05:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-296 §14.2 (đặc biệt (b)(d)(g)(p)(q)) + LIMITS T01-296 trên đĩa: aggregate 57.970 B / md5 `7651759f431e5544ae9d3b3dff986b3f`, 132 dòng, footer dòng 112, §14.2 header dòng 114, 17 bullet (a)–(q) dòng 116–132, mtime 01:22:43Z 14/12; (q) parent-296 = 125, giao T01-297: GAP §223 (§14.2-296 verbatim) + survey boot; (g)-296: GAP §222 đã append, GAP 2.976.798 B / `a4509e3f`, 4.261 dòng. GAP trước append khớp (g): 2.976.798 B / `a4509e3fcb0b0c6e92b6d889c52c0a78`, 4.261 dòng.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §223 verbatim 17/17 bullet §14.2-296 + footer dòng 112 bằng script đọc trực tiếp trên đĩa, append 02:37:16Z 14/12 TRƯỚC cửa DECODE-297.
  - Assert TRƯỚC ghi: aggregate 57.970 B / `7651759f…`; GAP 2.976.798 B / `a4509e3f…`, 4.261 dòng; 17 bullet đúng thứ tự (a)–(q); footer đúng tiền tố `Batch stage / Tổng batch: đợt 296`; chưa có header §223.
  - GAP SAU append: **2.996.119 B / md5 `d4fd6eba7bd2e99b1a2d712991ec1842`, 4.285 dòng**; header §223 dòng 4263, bullet verbatim dòng 4265–4281, footer verbatim dòng 4282, 3 bullet T01 (reboot/survey/nguồn) dòng 4283–4285.
  - Kiểm khớp sau ghi: prefix 2.976.798 B đầu GAP md5 vẫn `a4509e3f…` (nguyên vẹn); 17 dòng 4265–4281 == 17 bullet §14.2-296 từng ký tự (PASS); dòng 4282 == footer aggregate dòng 112 từng ký tự (PASS); đúng 1 header §223.
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 + biến thể MEASURING (`repo-1/{DECODE,W1}-{ACTIVE,MEASURING}`, `repo-1/hidden_files/{DECODE,W1}-{ACTIVE,MEASURING}`, `hidden_files/{DECODE,W1}-{ACTIVE,MEASURING}` của goals, `/tmp/{DECODE,W1}-{ACTIVE,MEASURING}`, `hidden_files/round297-t4/{DECODE,W1}-{ACTIVE,MEASURING}`, `hidden_files/round297-p3/{DECODE,W1}-{ACTIVE,MEASURING}`, `repo-1/hidden_files/round297-{t4,p3}/{DECODE,W1}-{ACTIVE,MEASURING}`, `/tmp/round297-{t4,p3}/{DECODE,W1}-{ACTIVE,MEASURING}`, `hidden_files/round296-t4/{DECODE,W1}-{ACTIVE,MEASURING}`); gate CLEAR mọi lần ghi thành công (append + LIMITS + paths + .done). Tự khai ứng viên trung thực: 0 ứng viên ghi-trong-cửa; không lần ghi nào bị marker thật chặn; T01 không có process redirect stdout nào còn sống; không lần thử ghi thất bại nào đợt này.

## Survey boot (BÁO CÁO SỰ KIỆN — parent/T10-297 phán THẬT/đánh số; T56-297/T2-297 phán POSTBOOT/(m) FINAL)

- **Reboot mới sau khi parent đóng 296:** boot khả năng #301 (btime 01:18:54Z 14/12, boot_id `223f5341-46f5-4901-a8fd-aeac4c892d83` theo (b)-296) → boot hiện tại btime 1797215696 = **02:34:56Z 14/12**, boot_id **`428fff07-6846-4a84-8cb0-b5ad27c3e683`** (`uptime -s` + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 02:36:43Z–02:36:56Z 14/12 — kiểm trực tiếp không tin sẵn).
- Nếu không có boot trung gian không ghi nhận, #301 chết lúc **02:34:56Z**, sống **4.562 s (1h16m02s)**; nhịp đời #299 2.289 s, #300 3.937 s, khả năng #301 4.562 s. Xảy ra SAU khi parent đóng 296 (aggregate mtime 01:22:43Z) và **55 s TRƯỚC** lúc đợt 297 mở (02:35:51Z) — đuôi cửa W296 [23:35:51Z, 02:35:51Z). /tmp WIPE mới (birth /tmp 02:35:14Z). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile). Đánh số suy ra **boot khả năng #302 / reboot khả năng #121** theo chuỗi #301/#120 của (b)-296 — T01 chỉ báo cáo, không phán chính thức.
- Boot hiện tại: kernel GIỮ 7.0.0-56-generic. dpkg.log lúc 02:36:56Z: **2 dòng / 94 B / md5 `92dc729d79d54a0d1f9342dc482bb725`** (2 dòng startup packages configure 02:35:41Z) — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-297 phán). Cache apt 0 file .deb lúc đo; `gst-inspect-1.0` KHÔNG CÓ lúc đo; cờ POSTBOOT chưa kiểm thấy lúc đo.
- #299/#300/#301 từ hồ sơ: (g)-296 POSTBOOT #297 = KHÔNG PASS FINAL, #298 KHÔNG PASS, #299 KHÔNG PASS (gen61 stall trọn đời), #300 replay đang tiến CHƯA PASS và boot đã chết 01:18:54Z → FINAL thuộc T56-297, #301 chưa phán và khả năng đã chết 02:34:56Z → T56-297 phán FINAL #300/#301 + boot hiện tại/watcher gen kế; (d)-296 (m) #299 = 0 quan sát, #300/#301 chưa phán FINAL, cả ba boot nay đã chết → T2-297 phán; pin/Replay #299/#300 thuộc T5-297, #301 T5-297 kiểm thêm.

## Giới hạn / không làm

- KHÔNG tự phán đợt 296 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot chính thức. Khả năng #301 chết 02:34:56Z / #302 là suy ra từ btime boot hiện tại, chưa loại trừ boot trung gian không ghi nhận.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-296 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2, KHÔNG sửa MEMORY.md/AGENTS.md/log. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND297_T01_LIMITS.md`.
