# PHASE9_ROUND299_T01_LIMITS.md — T01 đợt 299: GAP §225 (§14.2-298 verbatim + footer) + survey boot khả năng #304/#305

Đợt 299 mở 11:35:51Z 14/12/2026 (18:35:51 +07 14/12); FREEZE 13:35Z; hạn cứng 14:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-298 §14.2 (đặc biệt (b)(d)(g)(p)(q)) + LIMITS T01-298 trên đĩa: aggregate 56.782 B / md5 `4f57e80d3937da3bf54a52e8126b560a`, 131 dòng, footer dòng 111, §14.2 header dòng 113, 17 bullet (a)–(q) dòng 115–131, mtime 10:16:58Z 14/12; (q) parent-298 = 129, giao T01-299: GAP §225 (§14.2-298 verbatim) + survey boot (ae1de9bb chết 08:35:08Z + a9b2b1fe); (g)-298: GAP §224 đã append, GAP 3.015.685 B / `17d651af`, 4.309 dòng. GAP trước append khớp (g): 3.015.685 B / `17d651af7d13b46aebae20a40d4c6fcc`, 4.309 dòng.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §225 verbatim 17/17 bullet §14.2-298 + footer dòng 111 bằng script đọc trực tiếp trên đĩa, append 11:37:54Z 14/12 TRƯỚC cửa DECODE-299.
  - Assert TRƯỚC ghi: aggregate 56.782 B / `4f57e80d…`; GAP 3.015.685 B / `17d651af…`, 4.309 dòng; 17 bullet đúng thứ tự (a)–(q); footer đúng tiền tố `Batch stage / Tổng batch: đợt 298`; chưa có header §225; boot_id/btime khớp đo trực tiếp.
  - GAP SAU append: **3.034.910 B / md5 `70fb12b531d2b56a45cf1a0b99633f1f`, 4.333 dòng**; header §225 dòng 4311, bullet verbatim dòng 4313–4329, footer verbatim dòng 4330, 3 bullet T01 (reboot/survey/nguồn) dòng 4331–4333.
  - Kiểm khớp sau ghi: prefix 3.015.685 B đầu GAP md5 vẫn `17d651af…` (nguyên vẹn); 17 dòng 4313–4329 == 17 bullet §14.2-298 từng ký tự (PASS); dòng 4330 == footer aggregate dòng 111 từng ký tự (PASS); đúng 1 header §225.
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 + biến thể MEASURING (`repo-1/{DECODE,W1}-{ACTIVE,MEASURING}`, `repo-1/hidden_files/{DECODE,W1}-{ACTIVE,MEASURING}`, `hidden_files/{DECODE,W1}-{ACTIVE,MEASURING}` của goals, `/tmp/{DECODE,W1}-{ACTIVE,MEASURING}`, `hidden_files/round299-t4/{DECODE,W1}-{ACTIVE,MEASURING}`, `hidden_files/round299-p3/{DECODE,W1}-{ACTIVE,MEASURING}`, `repo-1/hidden_files/round299-{t4,p3}/{DECODE,W1}-{ACTIVE,MEASURING}`, `/tmp/round299-{t4,p3}/{DECODE,W1}-{ACTIVE,MEASURING}`, `hidden_files/round298-t4/{DECODE,W1}-{ACTIVE,MEASURING}`, `hidden_files/round299/{DECODE,W1}-{ACTIVE,MEASURING}`, `repo-1/hidden_files/round299/{DECODE,W1}-{ACTIVE,MEASURING}`), kiểm lại ngay trước ghi trong script append; gate CLEAR mọi lần ghi thành công (append + LIMITS + paths + .done). Tự khai ứng viên trung thực: 0 ứng viên ghi-trong-cửa; không lần ghi nào bị marker thật chặn; T01 không có process redirect stdout nào còn sống; không lần thử ghi thất bại nào đợt này.

## Survey boot (BÁO CÁO SỰ KIỆN — parent/T10-299 phán THẬT/đánh số; T56-299/T2-299 phán POSTBOOT/(m) FINAL)

- **Reboot mới sau khi parent đóng 298:** boot #304 (btime 08:35:08Z 14/12, boot_id `a9b2b1fe-e5a0-4c53-ad95-ecc8b39d8883` theo (b)-298; #303 `ae1de9bb-28a8-4c53-9a11-74a359003bb7` chết 08:35:08Z) → boot hiện tại btime 1797248101 = **11:35:01Z 14/12**, boot_id **`716b1899-9988-4fd2-88d1-9bab6ff0ea8d`** (`uptime -s` + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 11:36:45Z–11:37:54Z 14/12 — kiểm trực tiếp không tin sẵn).
- Nếu không có boot trung gian không ghi nhận, #304 chết lúc **11:35:01Z**, sống **10.793 s (2h59m53s)**; nhịp đời #303 3.796 s, khả năng #304 10.793 s. Xảy ra SAU khi parent đóng 298 (aggregate mtime 10:16:58Z) và **50 s TRƯỚC** lúc đợt 299 mở (11:35:51Z). /tmp WIPE mới (birth /tmp 11:35:24Z). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile). Đánh số suy ra **boot khả năng #305 / reboot khả năng #124** theo chuỗi #304/#123 của (b)-298 — T01 chỉ báo cáo, không phán chính thức.
- Boot hiện tại: kernel GIỮ 7.0.0-56-generic. dpkg.log lúc append 11:37:54Z: **720 dòng / 53.178 B / md5 `a5a4929c3bda88c71956912428089966`** — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-299 phán). Cache apt 180 file .deb lúc đo; `gst-inspect-1.0` KHÔNG CÓ lúc đo; cờ POSTBOOT chưa kiểm thấy lúc đo.
- #303/#304 từ hồ sơ: (g)-298 POSTBOOT #302 = KHÔNG PASS FINAL, #303 = KHÔNG PASS/KHÔNG QUAN SÁT FINAL-trên-quan-sát, #304 POSTBOOT PASS quan sát (dpkg 1.569/gst_sys 269) và khả năng đã chết 11:35:01Z → FINAL thuộc T56-299, boot hiện tại/watcher gen kế cũng thuộc T56-299; (d)-298 (m) #302 = 0 FINAL, #303 = 1 FINAL, n 161/214, #304 = 0 quan sát lúc T2 nộp và khả năng đã chết → T2-299 phán FINAL #304; pin/Replay #304 thuộc T5-299.

## Giới hạn / không làm

- KHÔNG tự phán đợt 298 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot chính thức. Khả năng #304 chết 11:35:01Z / #305 là suy ra từ btime boot hiện tại, chưa loại trừ boot trung gian không ghi nhận.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-298 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2, KHÔNG sửa MEMORY.md/AGENTS.md/log. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND299_T01_LIMITS.md`.
