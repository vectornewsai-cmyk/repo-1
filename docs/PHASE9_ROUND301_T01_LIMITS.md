# PHASE9_ROUND301_T01_LIMITS.md — T01 đợt 301: GAP §227 (§14.2-300 verbatim + footer) + survey boot #307/#308/boot hiện tại

Đợt 301 mở 17:35:51Z 14/12/2026 (00:35:51 +07 15/12); FREEZE 19:35Z; hạn cứng 20:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.
Bản LIMITS này nộp tại `hidden_files/round301-t01/T01_LIMITS.md` theo brief, đồng thời stage bản sao giống hệt tại `docs/PHASE9_ROUND301_T01_LIMITS.md` (paths 2 entry như T01-300).

## Việc đã làm

- Đọc aggregate-300 §14.2 (đặc biệt (b)(d)(g)(p)(q)) + LIMITS T01-300 trên đĩa: aggregate 63.731 B / md5 `fe300e009ce947409e36419890754af0`, 115 dòng, footer dòng 95, §14.2 header dòng 97, 17 bullet (a)–(q) dòng 99–115, mtime 16:36:53Z 14/12; (q) parent-300 = 133, giao T01-301: GAP §227 (§14.2-300 verbatim) + survey boot (172c9691 chết 16:15:26Z + e3604290), brief bổ sung boot mới 17:35:05Z/45de28aa ngay trước đợt 301; (g)-300: GAP §226 đã append, GAP 3.054.819 B / `57adac63`, 4.357 dòng. GAP trước append khớp (g): 3.054.819 B / `57adac639bb8a42759fe9a75c2e86318`, 4.357 dòng.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §227 verbatim 17/17 bullet §14.2-300 + footer dòng 95 bằng script đọc trực tiếp trên đĩa, append 17:37:04Z 14/12 TRƯỚC cửa DECODE-301.
  - Assert TRƯỚC ghi: aggregate 63.731 B / `fe300e00…`; GAP 3.054.819 B / `57adac63…`, 4.357 dòng; 17 bullet đúng thứ tự (a)–(q); footer đúng tiền tố `Batch stage / Tổng batch: đợt 300`; chưa có header §227; boot_id/btime khớp đo trực tiếp.
  - GAP SAU append: **3.074.960 B / md5 `09d30a40f16ac2097d3d36450426aaad`, 4.381 dòng**; header §227 dòng 4359, bullet verbatim dòng 4361–4377, footer verbatim dòng 4378, 3 bullet T01 (reboot/survey/nguồn) dòng 4379–4381.
  - Kiểm khớp sau ghi: prefix 3.054.819 B đầu GAP md5 vẫn `57adac63…` (nguyên vẹn, so byte-từng-byte PASS); 17 dòng 4361–4377 == 17 bullet §14.2-300 từng ký tự (PASS); dòng 4378 == footer aggregate dòng 95 từng ký tự (PASS); đúng 1 header §227.
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 + biến thể MEASURING (100 đường: `repo-1/{DECODE,W1}-{ACTIVE,MEASURING}`, `repo-1/hidden_files/{DECODE,W1}-{ACTIVE,MEASURING}`, `hidden_files/{DECODE,W1}-{ACTIVE,MEASURING}` của goals, `/tmp/{DECODE,W1}-{ACTIVE,MEASURING}`, cộng các biến thể `round301-{t4,p3,t01}`, `round301`, `round300-{t4,p3}`, `round300` dưới cả ba gốc goals-hidden/repo-1-hidden//tmp), kiểm lại ngay trước ghi trong script append; gate CLEAR mọi lần ghi thành công (append GAP + LIMITS + paths + .done). Tự khai ứng viên trung thực: 0 ứng viên ghi-trong-cửa; không lần ghi nào bị marker thật chặn; T01 không có process redirect stdout nào còn sống.

## Survey boot (BÁO CÁO SỰ KIỆN — parent/T10-301 phán THẬT/đánh số; T56-301/T2-301 phán POSTBOOT/(m) FINAL)

- **Reboot mới sau khi parent đóng 300:** boot #308 (btime 16:15:26Z 14/12, boot_id `e3604290-3b93-4ee0-b748-600fdecd7708` theo (b)-300; #307 `172c9691-d270-419a-8492-5756ebadc2ef` chết 16:15:26Z, sống 6.018 s) → boot hiện tại btime 1797269705 = **17:35:05Z 14/12**, boot_id **`45de28aa-6886-4573-a7c3-df7a22ea6c15`** (`uptime -s` + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 17:36:29Z–17:37:04Z 14/12 — kiểm trực tiếp không tin sẵn).
- Nếu không có boot trung gian không ghi nhận, #308 chết lúc **17:35:05Z**, sống **4.779 s (1h19m39s)**; nhịp đời #307 6.018 s, khả năng #308 4.779 s. Xảy ra SAU khi parent đóng 300 (aggregate mtime 16:36:53Z) và **46 s TRƯỚC** lúc đợt 301 mở (17:35:51Z). /tmp WIPE mới (birth /tmp 17:35:23Z). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile). Đánh số suy ra **boot khả năng #309 / reboot khả năng #128** theo chuỗi #308/#127 của (b)-300 — T01 chỉ báo cáo, không phán chính thức.
- Boot hiện tại: kernel GIỮ 7.0.0-56-generic. dpkg.log lúc append 17:37:04Z: **2 dòng / 94 B / md5 `c6f9128c6c999e6fdd55e4c8a5639591`** — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-301 phán); lưu ý dpkg.log chỉ 2 dòng `startup packages configure` 17:35:40Z, khác hẳn 1.569 dòng của các boot trước — postboot/replay có thể chưa chạy xong lúc đo, T56-301 phán. Cache apt 0 file .deb lúc đo; `gst-inspect-1.0` KHÔNG có trên PATH lúc đo; cờ POSTBOOT T01 không kiểm (T56-301 phán).
- #307/#308 từ hồ sơ: (g)-300 POSTBOOT #306 = PASS FINAL, #307 POSTBOOT PASS quan sát (dpkg 1.569/gst_sys 269, poll0 exit=0) và boot đã chết 16:15:26Z → FINAL thuộc T56-301, boot hiện tại/watcher gen68 cũng thuộc T56-301; (d)-300 (m) #305 = 0 FINAL, #306 = 1 FINAL, n 162/217, #307 = 0 quan sát và boot đã chết 16:15:26Z, #308 còn sống lúc parent đóng và khả năng đã chết 17:35:05Z → T2-301 phán FINAL #307/#308; pin/Replay #307 thuộc T5-301.

## Giới hạn / không làm

- KHÔNG tự phán đợt 300 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot chính thức. Khả năng #308 chết 17:35:05Z / #309 là suy ra từ btime boot hiện tại, chưa loại trừ boot trung gian không ghi nhận.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-300 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2-301, KHÔNG sửa MEMORY.md/AGENTS.md/log. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND301_T01_LIMITS.md`.
