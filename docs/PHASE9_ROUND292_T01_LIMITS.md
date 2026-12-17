# PHASE9_ROUND292_T01_LIMITS.md — T01 đợt 292: GAP §218 (§14.2-291 verbatim) + survey boot hiện tại/#291

Đợt 292 mở 11:35:51Z 13/12/2026 (18:35:51 +07); FREEZE 13:35Z; hạn cứng 14:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-291 §14.2 (đặc biệt (q)) + LIMITS T01-291 trên đĩa: aggregate 49.983 B / md5 `e37217d8054c6188d7795066dde6ddd1`, 142 dòng, §14.2 header dòng 124, 17 bullet (a)–(q) dòng 126–142, mtime 10:09:45Z 13/12; (q) parent-291 = 115, giao T01-292: GAP §218 (§14.2-291 verbatim) + survey boot. GAP trước append: 2.887.224 B / `50d6f1a26fc1d61c0fb0949644536497`, 4.146 dòng (§217 đã append đợt trước, khớp (g)-291).
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §218 verbatim 17/17 bullet §14.2-291 bằng script đọc trực tiếp trên đĩa, append 11:37:29Z 13/12 TRƯỚC cửa DECODE-292.
  - Assert TRƯỚC ghi: aggregate 49.983 B / `e37217d8…`; GAP 2.887.224 B / `50d6f1a2…`, 4.146 dòng; 17 bullet đúng thứ tự (a)–(q); chưa có header §218.
  - GAP SAU append: **2.904.836 B / md5 `a5390a969d123d594d657054a9a325bc`, 4.169 dòng**; header §218 dòng 4148, bullet verbatim dòng 4150–4166, 3 bullet T01 (reboot/survey/nguồn) dòng 4167–4169.
  - Kiểm khớp sau ghi độc lập: prefix 2.887.224 B đầu GAP md5 vẫn `50d6f1a2…` (nguyên vẹn); 17 dòng 4150–4166 == 17 bullet §14.2-291 từng ký tự (PASS); đúng 1 header §218.
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 + biến thể MEASURING (`repo-1/DECODE-ACTIVE`, `hidden_files/DECODE-ACTIVE`, `/tmp/DECODE-ACTIVE`, `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `/tmp/W1-ACTIVE`, `repo-1/hidden_files/{W1,DECODE}-ACTIVE`, `hidden_files/round292-t4/{DECODE,W1}-ACTIVE`, `repo-1/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`, `/tmp/DECODE-MEASURING`, `hidden_files/round292-t4/{DECODE,W1}-MEASURING`); gate CLEAR mọi lần (append + LIMITS + paths + .done).

## Survey boot (BÁO CÁO SỰ KIỆN — parent/T10-292 phán THẬT/đánh số; T56-292/T2-292 phán POSTBOOT/(m) FINAL)

- **Reboot mới sau khi parent đóng 291:** boot #291 (btime 10:02:34Z 13/12, boot_id `1e4a2f3f-d3f8-4544-9763-8e33d4060ecc` theo (b)-291) → boot hiện tại btime 1797161622 = **11:33:42Z 13/12**, boot_id **`33648f3b-0c5e-43fe-9449-fb08ae65fc72`** (`uptime -s` + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 11:36:39Z–11:37:01Z — khớp lời giao, kiểm trực tiếp không tin sẵn).
- Xảy ra SAU khi parent đóng 291 (aggregate mtime 10:09:45Z) và **129 s TRƯỚC** lúc đợt 292 mở (11:35:51Z) — đuôi cửa W291 [08:35:51Z, 11:35:51Z). /tmp WIPE mới (birth /tmp 11:34:04Z). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile).
- #291 sống **5.468 s (1h31m08s)**; nhịp #109→#110 5.248 s (đời #290), #110→boot hiện tại 5.468 s. Đánh số suy ra **boot #292 / reboot #111** theo chuỗi #291/#110 của (b)-291 — T01 chỉ báo cáo, không phán chính thức.
- Boot hiện tại: kernel GIỮ 7.0.0-56-generic. dpkg.log lúc đo: **2 dòng / 94 B / md5 `cfe44592424d857ce10a575747015454`**, mtime 11:35:46Z — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-292 phán). Cache apt 0 file .deb lúc đo; `gst-inspect-1.0` KHÔNG CÓ lúc đo; cờ POSTBOOT chưa kiểm thấy lúc đo.
- #291 từ hồ sơ: (g)-291 POSTBOOT #290 = STALL-OBSERVED (dpkg 2/gst_sys 0, frozen 2.301 s) → T56-292 phán FINAL, #291 chưa có watcher/gen kế; (d)-291 (m) #290 chờ FINAL + #291 chưa đo → T2-292 (boot #291 đã chết 11:33:42Z); (f)-291 pin/Replay #290/#291 thuộc T5-292.

## Giới hạn / không làm

- KHÔNG tự phán đợt 291 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot chính thức.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-291 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2, KHÔNG sửa MEMORY.md/AGENTS.md/log. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND292_T01_LIMITS.md`.
