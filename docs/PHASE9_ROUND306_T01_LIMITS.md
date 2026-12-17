# PHASE9_ROUND306_T01_LIMITS.md — T01 đợt 306: GAP §232 (§14.2-305 verbatim + footer) + survey boot #316/boot hiện tại

Đợt 306 mở sched 08:35:51Z 15/12/2026 (15:35:51 +07); FREEZE 10:35Z; hạn cứng 11:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-305 §14.2 (đặc biệt (q) bàn giao) + §2 T01-305 + LIMITS T01-305 trên đĩa: aggregate 67.450 B / md5 `8e359ba97c06d1428c78be824642e8b9`, 134 dòng, footer dòng 114, §14.2 header dòng 116, 17 bullet (a)–(q) dòng 118–134, mtime 08:14:12Z 15/12; (q) parent-305 = 143, giao T01-306: GAP §232 (§14.2-305 verbatim) + survey boot (1ae901f7, hai reboot quanh 305). (g)-305: GAP §231 đã append, GAP 3.160.720 B / `810cb08d`, 4.477 dòng. GAP trước append khớp: 3.160.720 B / `810cb08d8296bbed2833bf5bbcf2eef4`, 4.477 dòng.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §232 verbatim 17/17 bullet §14.2-305 + footer dòng 114 bằng script đọc trực tiếp trên đĩa, append 08:43:30Z 15/12.
  - Assert TRƯỚC ghi: aggregate 67.450 B / `8e359ba9…`; GAP 3.160.720 B / `810cb08d…`, 4.477 dòng; 17 bullet đúng thứ tự (a)–(q); footer đúng tiền tố `Batch stage / Tổng batch: đợt 305`; chưa có header §232; boot_id/btime khớp đo trực tiếp.
  - GAP SAU append: **3.181.888 B / md5 `0a26714665419e2119347482a7d2d7b6`, 4.501 dòng** (thêm 21.168 B / 24 dòng); header §232 dòng 4479, bullet verbatim dòng 4481–4497, footer verbatim dòng 4498, 3 bullet T01 (reboot/survey/nguồn) dòng 4499–4501.
  - Kiểm khớp sau ghi: prefix 3.160.720 B đầu GAP nguyên vẹn byte-từng-byte (PASS); 17 dòng 4481–4497 == 17 bullet §14.2-305 từng ký tự (PASS); dòng 4498 == footer aggregate dòng 114 từng ký tự (PASS); đúng 1 header §232.
  - Tự khai: lần append đầu 08:41:47Z (gate CLEAR) bị `OSError: [Errno 122] Disk quota exceeded`, 0 byte ghi được (GAP giữ nguyên 3.160.720 B / `810cb08d` kiểm lại ngay sau); chờ ~100 s rồi append lại thành công 08:43:30Z với assert đầy đủ từ đầu. Không ghi file nào khác trong lần EDQUOT.
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 + biến thể MEASURING (240 đường: 4 gốc repo-1/repo-1-hidden/goals-hidden//tmp × {DECODE,W1}-{ACTIVE,MEASURING} cộng biến thể `round306-{t4,p3,t01}`, `round306`, `round305-{t4,p3}`, `round305` ở cả hai vị trí tiền/hậu tố), kiểm lại ngay trước ghi trong script append; gate CLEAR mọi lần ghi thành công (append GAP + LIMITS + paths + .done). Tự khai ứng viên trung thực: 0 ứng viên ghi-trong-cửa; không lần ghi nào bị marker thật chặn; T01 không có process redirect stdout nào còn sống.

## Survey boot (BÁO CÁO SỰ KIỆN — parent/T10-306 phán số thứ tự; T56-306/T2-306 phán POSTBOOT/(m) FINAL)

- **Reboot mới sau boot #316:** #316 (btime/`uptime -s` 07:41:17Z 15/12, boot_id `1ae901f7-c731-496e-a1a4-78fdb1062bbb` theo (b)-305; parent-305 kiểm trực tiếp còn sống lúc đóng ~08:14Z) đã chết sau đóng 305, trước lượt mở đợt 306 → boot hiện tại btime 1797323700 = **08:35:00Z 15/12**, boot_id **`5f6c474f-f653-4572-99e8-cb144952544f`** (`uptime -s` 2026-12-15 08:35:00 + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 08:43:30Z 15/12 — kiểm trực tiếp không tin sẵn, khớp brief worker lúc mở đợt).
- Nếu không có boot trung gian không ghi nhận, #316 chết lúc **08:35:00Z 15/12**, sống theo btime **3.223 s (53m43s)**; chỉ khoanh được #316 còn sống lúc parent đóng 305 (~08:14Z, aggregate mtime 08:14:12Z) và đã chết trước 08:35:00Z — giờ chết chính xác trong khoảng (~08:14Z, 08:35:00Z] chưa xác minh được. /tmp WIPE mới (birth /tmp 2026-12-15 08:35:22.826597662 +0000). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile). T01 chỉ báo cáo sự kiện/số đo trực tiếp, **parent phán số thứ tự reboot/boot**.
- Boot hiện tại: kernel GIỮ 7.0.0-56-generic. dpkg.log lúc đo 08:43:30Z: **2 dòng / 94 B / md5 `9c8959cb3ad689a182d08d9cc0b5a4da`** — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-306 phán). Cache apt 0 file .deb lúc đo; `gst-inspect-1.0` KHÔNG có trên PATH lúc đo; cờ POSTBOOT T01 không kiểm (T56-306 phán).
- #316 từ hồ sơ: (g)-305 POSTBOOT #314 = PASS FINAL, #315 POSTBOOT PASS quan sát qua repair (dpkg 889/gst_sys 269, poll0b exit=0 07:24:11Z) và boot #315 đã chết → FINAL thuộc T56-306, boot hiện tại/watcher gen74 cũng thuộc T56-306; (d)-305 (m) #315 = 0 quan sát và boot đã chết → T2-306 phán FINAL #315, #316 (m) chưa phán ở 305 và nay đã chết → T2-306 phán tiếp; pin/Replay ac2d010b thuộc T5-306.

## Giới hạn / không làm

- KHÔNG tự phán đợt 305 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot/boot chính thức. Giờ chết #316 chỉ khoanh (~08:14Z, 08:35:00Z]; chưa loại trừ boot trung gian không ghi nhận.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-305 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2-306, KHÔNG sửa MEMORY.md/AGENTS.md/log. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND306_T01_LIMITS.md`.
