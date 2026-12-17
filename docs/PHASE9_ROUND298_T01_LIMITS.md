# PHASE9_ROUND298_T01_LIMITS.md — T01 đợt 298: GAP §224 (§14.2-297 verbatim + footer) + survey boot khả năng #303/#304

Đợt 298 mở 08:35:51Z 14/12/2026 (15:35:51 +07 14/12); FREEZE 10:35Z; hạn cứng 11:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-297 §14.2 (đặc biệt (b)(d)(g)(p)(q)) + LIMITS T01-297 trên đĩa: aggregate 57.977 B / md5 `e18b8300b855394629363b883571aaa9`, 132 dòng, footer dòng 112, §14.2 header dòng 114, 17 bullet (a)–(q) dòng 116–132, mtime 07:37:06Z 14/12; (q) parent-297 = 127, giao T01-298: GAP §224 (§14.2-297 verbatim) + survey boot (428fff07 chết 07:31:52Z, ae1de9bb); (g)-297: GAP §223 đã append, GAP 2.996.119 B / `d4fd6eba`, 4.285 dòng. GAP trước append khớp (g): 2.996.119 B / `d4fd6eba7bd2e99b1a2d712991ec1842`, 4.285 dòng.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §224 verbatim 17/17 bullet §14.2-297 + footer dòng 112 bằng script đọc trực tiếp trên đĩa, append 08:37:25Z 14/12 TRƯỚC cửa DECODE-298.
  - Assert TRƯỚC ghi: aggregate 57.977 B / `e18b8300…`; GAP 2.996.119 B / `d4fd6eba…`, 4.285 dòng; 17 bullet đúng thứ tự (a)–(q); footer đúng tiền tố `Batch stage / Tổng batch: đợt 297`; chưa có header §224.
  - GAP SAU append: **3.015.685 B / md5 `17d651af7d13b46aebae20a40d4c6fcc`, 4.309 dòng**; header §224 dòng 4287, bullet verbatim dòng 4289–4305, footer verbatim dòng 4306, 3 bullet T01 (reboot/survey/nguồn) dòng 4307–4309.
  - Kiểm khớp sau ghi: prefix 2.996.119 B đầu GAP md5 vẫn `d4fd6eba…` (nguyên vẹn); 17 dòng 4289–4305 == 17 bullet §14.2-297 từng ký tự (PASS); dòng 4306 == footer aggregate dòng 112 từng ký tự (PASS); đúng 1 header §224.
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 + biến thể MEASURING (`repo-1/{DECODE,W1}-{ACTIVE,MEASURING}`, `repo-1/hidden_files/{DECODE,W1}-{ACTIVE,MEASURING}`, `hidden_files/{DECODE,W1}-{ACTIVE,MEASURING}` của goals, `/tmp/{DECODE,W1}-{ACTIVE,MEASURING}`, `hidden_files/round298-t4/{DECODE,W1}-{ACTIVE,MEASURING}`, `hidden_files/round298-p3/{DECODE,W1}-{ACTIVE,MEASURING}`, `repo-1/hidden_files/round298-{t4,p3}/{DECODE,W1}-{ACTIVE,MEASURING}`, `/tmp/round298-{t4,p3}/{DECODE,W1}-{ACTIVE,MEASURING}`, `hidden_files/round297-t4/{DECODE,W1}-{ACTIVE,MEASURING}`, `hidden_files/round298/{DECODE,W1}-{ACTIVE,MEASURING}`, `repo-1/hidden_files/round298/{DECODE,W1}-{ACTIVE,MEASURING}`); gate CLEAR mọi lần ghi thành công (append + LIMITS + paths + .done). Tự khai ứng viên trung thực: 0 ứng viên ghi-trong-cửa; không lần ghi nào bị marker thật chặn; T01 không có process redirect stdout nào còn sống; không lần thử ghi thất bại nào đợt này.

## Survey boot (BÁO CÁO SỰ KIỆN — parent/T10-298 phán THẬT/đánh số; T56-298/T2-298 phán POSTBOOT/(m) FINAL)

- **Reboot mới sau khi parent đóng 297:** boot #303 (btime 07:31:52Z 14/12, boot_id `ae1de9bb-28a8-4c53-9a11-74a359003bb7` theo (b)-297) → boot hiện tại btime 1797237308 = **08:35:08Z 14/12**, boot_id **`a9b2b1fe-e5a0-4c53-ad95-ecc8b39d8883`** (`uptime -s` + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 08:36:47Z–08:37:04Z 14/12 — kiểm trực tiếp không tin sẵn).
- Nếu không có boot trung gian không ghi nhận, #303 chết lúc **08:35:08Z**, sống **3.796 s (1h03m16s)**; nhịp đời #302 17.816 s, khả năng #303 3.796 s. Xảy ra SAU khi parent đóng 297 (aggregate mtime 07:37:06Z) và **43 s TRƯỚC** lúc đợt 298 mở (08:35:51Z). /tmp WIPE mới (birth /tmp 08:35:25Z). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile). Đánh số suy ra **boot khả năng #304 / reboot khả năng #123** theo chuỗi #303/#122 của (b)-297 — T01 chỉ báo cáo, không phán chính thức.
- Boot hiện tại: kernel GIỮ 7.0.0-56-generic. dpkg.log lúc append 08:37:25Z: **1.204 dòng / 89.345 B / md5 `460ea587ce62166bce1635eac5a4d6bd`** — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-298 phán). Cache apt 180 file .deb lúc đo; `gst-inspect-1.0` KHÔNG CÓ lúc đo; cờ POSTBOOT chưa kiểm thấy lúc đo.
- #302/#303 từ hồ sơ: (g)-297 POSTBOOT #300 = KHÔNG PASS FINAL, #301 = KHÔNG PASS/KHÔNG QUAN SÁT FINAL-trên-quan-sát, #302 replay tiến xa (dpkg 1.770/gst_sys 119) CHƯA PASS và boot đã chết 07:31:52Z → FINAL thuộc T56-298, #303 chưa phán và khả năng đã chết 08:35:08Z → T56-298 phán FINAL #302/#303 + boot hiện tại/watcher gen kế; (d)-297 (m) #299 = 0 FINAL, #300 = 1 FINAL, #301 = 1 FINAL, n 160/212, #302 = 0 quan sát lúc T2 nộp và boot đã chết → T2-298 phán FINAL #302 + #303; pin/Replay #302/#303 thuộc T5-298.

## Giới hạn / không làm

- KHÔNG tự phán đợt 297 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot chính thức. Khả năng #303 chết 08:35:08Z / #304 là suy ra từ btime boot hiện tại, chưa loại trừ boot trung gian không ghi nhận.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-297 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2, KHÔNG sửa MEMORY.md/AGENTS.md/log. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND298_T01_LIMITS.md`.
