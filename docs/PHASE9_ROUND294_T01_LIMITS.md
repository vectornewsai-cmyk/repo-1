# PHASE9_ROUND294_T01_LIMITS.md — T01 đợt 294: GAP §220 (§14.2-293 verbatim) + survey boot hiện tại/#294

Đợt 294 mở 17:35:51Z 13/12/2026 (00:35:51 +07 14/12); FREEZE 19:35Z; hạn cứng 20:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-293 §14.2 (đặc biệt (g)(q)) + LIMITS T01-293 trên đĩa: aggregate 54.961 B / md5 `7f4485767ca44520d01529a92172966d`, 131 dòng, §14.2 header dòng 113, 17 bullet (a)–(q) dòng 115–131, mtime 16:33:56Z 13/12; (q) parent-293 = 119, giao T01-294: GAP §220 (§14.2-293 verbatim) + survey boot; (g)-293: GAP §219 đã append, GAP 2.922.657 B / `3b0b2aad`, 4.192 dòng. GAP trước append khớp (g): 2.922.657 B / `3b0b2aada70b8c131fc65d001d8f0f8e`, 4.192 dòng.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §220 verbatim 17/17 bullet §14.2-293 bằng script đọc trực tiếp trên đĩa, append 17:37:47Z 13/12 TRƯỚC cửa DECODE-294.
  - Assert TRƯỚC ghi: aggregate 54.961 B / `7f448576…`; GAP 2.922.657 B / `3b0b2aad…`, 4.192 dòng; 17 bullet đúng thứ tự (a)–(q); chưa có header §220.
  - GAP SAU append: **2.940.690 B / md5 `12f2af8eec3cffb5770a1f4fcaa52b88`, 4.215 dòng**; header §220 dòng 4194, bullet verbatim dòng 4196–4212, 3 bullet T01 (reboot/survey/nguồn) dòng 4213–4215.
  - Kiểm khớp sau ghi: prefix 2.922.657 B đầu GAP md5 vẫn `3b0b2aad…` (nguyên vẹn); 17 dòng 4196–4212 == 17 bullet §14.2-293 từng ký tự (PASS); đúng 1 header §220.
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 + biến thể MEASURING (`repo-1/DECODE-ACTIVE`, `hidden_files/DECODE-ACTIVE`, `/tmp/DECODE-ACTIVE`, `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `/tmp/W1-ACTIVE`, `repo-1/hidden_files/{W1,DECODE}-ACTIVE`, `hidden_files/round294-t4/{DECODE,W1}-ACTIVE`, `repo-1/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`, `/tmp/DECODE-MEASURING`, `repo-1/W1-MEASURING`, `hidden_files/W1-MEASURING`, `/tmp/W1-MEASURING`, `repo-1/hidden_files/{W1,DECODE}-MEASURING`, `hidden_files/round294-t4/{DECODE,W1}-MEASURING`); gate CLEAR mọi lần (append + LIMITS + paths + .done). Tự khai: T01 không có process redirect stdout nào còn sống; lần thử append đầu tiên bị gate-check tự chặn do lỗi logic vòng lặp (chưa ghi byte nào, GAP md5 nguyên trạng đã kiểm) rồi chạy lại với gate đúng.

## Survey boot (BÁO CÁO SỰ KIỆN — parent/T10-294 phán THẬT/đánh số; T56-294/T2-294 phán POSTBOOT/(m) FINAL)

- **Reboot mới sau khi parent đóng 293:** boot #294 (btime 16:02:12Z 13/12, boot_id `c97ba2d7-0ea9-4f66-a524-e965911b5ee0` theo (b)-293) → boot hiện tại btime 1797183305 = **17:35:05Z 13/12**, boot_id **`d67b0731-22cb-4518-9e6b-0ed344bd6fcf`** (`uptime -s` + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 17:36:52Z 13/12 — khớp lời giao, kiểm trực tiếp không tin sẵn).
- Xảy ra SAU khi parent đóng 293 (aggregate mtime 16:33:56Z) và **46 s TRƯỚC** lúc đợt 294 mở (17:35:51Z) — đuôi cửa W293 [14:35:51Z, 17:35:51Z). /tmp WIPE mới (birth /tmp 17:35:23Z). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile).
- #294 sống **5.573 s (1h32m53s)**; nhịp #112→#113 5.224 s (đời #293), #113→boot hiện tại 5.573 s. Đánh số suy ra **boot #295 / reboot #114** theo chuỗi #294/#113 của (b)-293 — T01 chỉ báo cáo, không phán chính thức.
- Boot hiện tại: kernel GIỮ 7.0.0-56-generic. dpkg.log lúc 17:37:03Z: **1.097 dòng / 81.340 B / md5 `f87a861292070cfb02cd450f3e9eff61`**, vẫn đang lớn (83.819 B lúc 17:37:09Z) — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-294 phán). Cache apt 180 file .deb lúc đo; `gst-inspect-1.0` KHÔNG CÓ lúc đo; cờ POSTBOOT chưa kiểm thấy lúc đo.
- #294 từ hồ sơ: (g)-293 POSTBOOT #292 = KHÔNG PASS FINAL, #293 replay tiến thật (dpkg 2 → 1.768) nhưng chưa REPLAY_DONE/poll0 trước khi boot chết → T56-294 phán FINAL, #294 chưa có watcher/gen kế trong hồ sơ; (d)-293 (m) #293 = 0 quan sát, boot đã chết giữa đợt → T2-294 phán FINAL, #294 chưa đo (m); pin/Replay #293/#294 thuộc T5-294.

## Giới hạn / không làm

- KHÔNG tự phán đợt 293 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot chính thức.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-293 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2, KHÔNG sửa MEMORY.md/AGENTS.md/log. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND294_T01_LIMITS.md`.
