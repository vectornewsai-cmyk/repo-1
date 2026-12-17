# PHASE9_ROUND305_T01_LIMITS.md — T01 đợt 305: GAP §231 (§14.2-304 verbatim + footer) + survey boot #314/boot hiện tại

Đợt 305 mở sched 05:35:51Z 15/12/2026 (12:35:51 +07); FREEZE 07:35Z; hạn cứng 08:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-304 §14.2 (đặc biệt (q) bàn giao) + §2 T01-304 + LIMITS T01-304 trên đĩa: aggregate 69.266 B / md5 `8b87364263f6e200cf6cfabd30a462a4`, 133 dòng, footer dòng 113, §14.2 header dòng 115, 17 bullet (a)–(q) dòng 117–133, mtime 04:20:23Z 15/12; (q) parent-304 = 141, giao T01-305: GAP §231 (§14.2-304 verbatim) + survey boot (9657dc45, btime lệch). (g)-304: GAP §230 đã append, GAP 3.139.348 B / `1b3d34f5`, 4.453 dòng. GAP trước append khớp: 3.139.348 B / `1b3d34f5afb08fce7c4174ee9875a330`, 4.453 dòng.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §231 verbatim 17/17 bullet §14.2-304 + footer dòng 113 bằng script đọc trực tiếp trên đĩa, append 05:39:03Z 15/12 TRƯỚC cửa DECODE-305.
  - Assert TRƯỚC ghi: aggregate 69.266 B / `8b873642…`; GAP 3.139.348 B / `1b3d34f5…`, 4.453 dòng; 17 bullet đúng thứ tự (a)–(q); footer đúng tiền tố `Batch stage / Tổng batch: đợt 304`; chưa có header §231; boot_id/btime khớp đo trực tiếp.
  - GAP SAU append: **3.160.720 B / md5 `810cb08d8296bbed2833bf5bbcf2eef4`, 4.477 dòng**; header §231 dòng 4455, bullet verbatim dòng 4457–4473, footer verbatim dòng 4474, 3 bullet T01 (reboot/survey/nguồn) dòng 4475–4477.
  - Kiểm khớp sau ghi: prefix 3.139.348 B đầu GAP nguyên vẹn byte-từng-byte (PASS); 17 dòng 4457–4473 == 17 bullet §14.2-304 từng ký tự (PASS); dòng 4474 == footer aggregate dòng 113 từng ký tự (PASS); đúng 1 header §231.
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 + biến thể MEASURING (240 đường: 4 gốc repo-1/repo-1-hidden/goals-hidden//tmp × {DECODE,W1}-{ACTIVE,MEASURING} cộng biến thể `round305-{t4,p3,t01}`, `round305`, `round304-{t4,p3}`, `round304` ở cả hai vị trí tiền/hậu tố), kiểm lại ngay trước ghi trong script append; gate CLEAR mọi lần ghi thành công (append GAP + LIMITS + paths + .done). Tự khai ứng viên trung thực: 0 ứng viên ghi-trong-cửa; không lần ghi nào bị marker thật chặn; T01 không có process redirect stdout nào còn sống.

## Survey boot (BÁO CÁO SỰ KIỆN — parent/T10-305 phán số thứ tự; T56-305/T2-305 phán POSTBOOT/(m) FINAL)

- **Reboot mới sau boot #314:** #314 (btime/`uptime -s` 00:12:28Z 15/12 — btime lệch suspend theo phán (b)-304, mốc chết #313 theo log daemon; boot_id `9657dc45-e658-4513-a30d-6e7c653c7850` theo (b)-304) đã chết trước lượt mở đợt 305 → boot hiện tại btime 1797312466 = **05:27:46Z 15/12**, boot_id **`ac2d010b-ff5e-4c17-ac53-0d1bb59f8ce7`** (`uptime -s` 2026-12-15 05:27:46 + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 05:39:03Z 15/12 — kiểm trực tiếp không tin sẵn, khớp brief worker lúc mở đợt).
- Nếu không có boot trung gian không ghi nhận, #314 chết lúc **05:27:46Z 15/12**, sống theo btime **18.918 s (5h15m18s)** — nhưng btime #314 đã được phán lệch suspend ở (b)-304 nên tuổi đời thật không suy từ btime được; chỉ khoanh được #314 còn sống suốt đợt 304 (mọi số đo đợt 304 trên 9657dc45 duy nhất, parent kiểm boot lúc đóng ~04:20Z) và đã chết trước 05:27:46Z. /tmp WIPE mới (birth /tmp 2026-12-15 05:28:09.503818489 +0000). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile). T01 chỉ báo cáo sự kiện/số đo trực tiếp, **parent phán số thứ tự reboot/boot**.
- Boot hiện tại: kernel GIỮ 7.0.0-56-generic. dpkg.log lúc đo 05:39:03Z: **2 dòng / 94 B / md5 `ee7269975321ba6c377c6b148f629341`** — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-305 phán). Cache apt 0 file .deb lúc đo; `gst-inspect-1.0` KHÔNG có trên PATH lúc đo; cờ POSTBOOT T01 không kiểm (T56-305 phán).
- #314 từ hồ sơ: (g)-304 POSTBOOT #313 = PASS FINAL, #314 POSTBOOT PASS quan sát (1.569/269, poll0b exit=0 03:14:04Z, REPLAY_DONE 03:13:28Z) và boot đã chết → FINAL thuộc T56-305, boot hiện tại/watcher gen73 cũng thuộc T56-305; (d)-304 (m) #314 = 0 quan sát và boot đã chết → T2-305 phán FINAL #314; pin/Replay #314 thuộc T5-305.

## Giới hạn / không làm

- KHÔNG tự phán đợt 304 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot/boot chính thức. Tuổi đời #314 theo btime không dùng được vì btime lệch suspend theo (b)-304; chưa loại trừ boot trung gian không ghi nhận.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-304 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2-305, KHÔNG sửa MEMORY.md/AGENTS.md/log. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND305_T01_LIMITS.md`.
