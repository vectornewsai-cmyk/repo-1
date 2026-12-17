# PHASE9_ROUND303_T01_LIMITS.md — T01 đợt 303: GAP §229 (§14.2-302 verbatim + footer) + survey boot #312/boot hiện tại

Đợt 303 mở 23:35:51Z 14/12/2026 (06:35:51 +07 15/12); FREEZE 01:35Z 15/12; hạn cứng 02:35Z 15/12.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.
Bản LIMITS này nộp tại `hidden_files/round303-t01/T01_LIMITS.md` theo brief, đồng thời stage bản sao giống hệt tại `docs/PHASE9_ROUND303_T01_LIMITS.md` (paths 2 entry như T01-302).

## Việc đã làm

- Đọc aggregate-302 §14.2 (đặc biệt (b)(d)(g)(p)(q)) + LIMITS T01-302 trên đĩa: aggregate 62.827 B / md5 `993895f5218a277b5c22e7198f2be10c`, 115 dòng, footer dòng 95, §14.2 header dòng 97, 17 bullet (a)–(q) dòng 99–115, mtime 22:30:29Z 14/12; (q) parent-302 = 137, giao T01-303: GAP §229 (§14.2-302 verbatim) + survey boot (5077fc1e chết 21:35:56Z + 22cd3e57), brief bổ sung boot mới b1fccf62 btime 23:28:55Z (22cd3e57 chết lúc nào); (g)-302: GAP §228 đã append, GAP 3.096.479 B / `2aff1f2d`, 4.405 dòng. GAP trước append khớp (g): 3.096.479 B / `2aff1f2d9179d654e58393532c06a611`, 4.405 dòng.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §229 verbatim 17/17 bullet §14.2-302 + footer dòng 95 bằng script đọc trực tiếp trên đĩa, append 23:37:04Z 14/12 TRƯỚC cửa DECODE-303.
  - Assert TRƯỚC ghi: aggregate 62.827 B / `993895f5…`; GAP 3.096.479 B / `2aff1f2d…`, 4.405 dòng; 17 bullet đúng thứ tự (a)–(q); footer đúng tiền tố `Batch stage / Tổng batch: đợt 302`; chưa có header §229; boot_id/btime khớp đo trực tiếp.
  - GAP SAU append: **3.117.914 B / md5 `4f83e465874f158e15d6f1dae250c111`, 4.429 dòng**; header §229 dòng 4407, bullet verbatim dòng 4409–4425, footer verbatim dòng 4426, 3 bullet T01 (reboot/survey/nguồn) dòng 4427–4429.
  - Kiểm khớp sau ghi: prefix 3.096.479 B đầu GAP md5 vẫn `2aff1f2d…` (nguyên vẹn, so byte-từng-byte PASS); 17 dòng 4409–4425 == 17 bullet §14.2-302 từng ký tự (PASS); dòng 4426 == footer aggregate dòng 95 từng ký tự (PASS); đúng 1 header §229.
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 + biến thể MEASURING (128 đường: `repo-1/{DECODE,W1}-{ACTIVE,MEASURING}`, `repo-1/hidden_files/{DECODE,W1}-{ACTIVE,MEASURING}`, `hidden_files/{DECODE,W1}-{ACTIVE,MEASURING}` của goals, `/tmp/{DECODE,W1}-{ACTIVE,MEASURING}`, cộng các biến thể `round303-{t4,p3,t01}`, `round303`, `round302-{t4,p3}`, `round302` dưới cả bốn gốc repo-1/repo-1-hidden/goals-hidden//tmp), kiểm lại ngay trước ghi trong script append; gate CLEAR mọi lần ghi thành công (append GAP + LIMITS + paths + .done). Tự khai ứng viên trung thực: 0 ứng viên ghi-trong-cửa; không lần ghi nào bị marker thật chặn; T01 không có process redirect stdout nào còn sống.

## Survey boot (BÁO CÁO SỰ KIỆN — parent/T10-303 phán THẬT/đánh số; T56-303/T2-303 phán POSTBOOT/(m) FINAL)

- **Reboot mới sau boot #312:** #312 (btime 21:35:56Z 14/12, boot_id `22cd3e57-ba42-49ed-ae17-73e3f4181805` theo (b)-302; #311 `5077fc1e-67ed-435b-a25a-80dbc626946a` chết 21:35:56Z, sống 9.382 s) → boot hiện tại btime 1797290935 = **23:28:55Z 14/12**, boot_id **`b1fccf62-1889-4fd0-983e-2637c601f4b3`** (`uptime -s` + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 23:36:28Z–23:37:04Z 14/12 — kiểm trực tiếp không tin sẵn, khớp brief).
- Nếu không có boot trung gian không ghi nhận, #312 chết lúc **23:28:55Z**, sống **6.779 s (1h52m59s)**; nhịp đời #311 9.382 s, khả năng #312 6.779 s. Thời điểm 23:28:55Z nằm SAU mtime aggregate-302 (22:30:29Z) và 6m56s TRƯỚC khi đợt 303 mở (23:35:51Z), nên không có trong §14.2-302 ((b)-302 ghi parent kiểm trực tiếp boot hiện tại #312, uptime -s 21:35:56Z ở lượt đóng) — T01 chỉ báo cáo nguyên trạng, parent/T10-303 phán. /tmp WIPE mới (birth /tmp 2026-12-14 23:29:14.901836027 +0000). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile). Đánh số suy ra **boot khả năng #313 / reboot khả năng #132** theo chuỗi #312/#131 của (b)-302 — T01 chỉ báo cáo, không phán chính thức.
- Boot hiện tại: kernel GIỮ 7.0.0-56-generic. dpkg.log lúc đo 23:36:36Z: **2 dòng / 94 B / md5 `4e3f1c8c116f01be050dba0487fc4b48`** — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-303 phán); lưu ý dpkg.log chỉ 2 dòng `startup packages configure` 23:35:41Z, khác hẳn 1.569 dòng của boot #312 PASS quan sát — postboot/replay có thể chưa chạy xong lúc đo, T56-303 phán. Cache apt 180 file .deb lúc đo; `gst-inspect-1.0` KHÔNG có trên PATH lúc đo; cờ POSTBOOT T01 không kiểm (T56-303 phán).
- #311/#312 từ hồ sơ: (g)-302 POSTBOOT #311 = KHÔNG PASS FINAL, #312 POSTBOOT PASS quan sát (1.569/269, poll0b exit=0) và khả năng boot đã chết 23:28:55Z → FINAL thuộc T56-303, boot hiện tại/watcher gen71 cũng thuộc T56-303; (d)-302 (m) #311 = 0 quan sát và boot đã chết 21:35:56Z, #312 còn sống lúc parent đóng và khả năng đã chết 23:28:55Z → T2-303 phán FINAL #311/#312; pin/Replay #311 thuộc T5-303.

## Giới hạn / không làm

- KHÔNG tự phán đợt 302 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot chính thức. Khả năng #312 chết 23:28:55Z / #313 là suy ra từ btime boot hiện tại, chưa loại trừ boot trung gian không ghi nhận.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-302 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2-303, KHÔNG sửa MEMORY.md/AGENTS.md/log. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND303_T01_LIMITS.md`.
