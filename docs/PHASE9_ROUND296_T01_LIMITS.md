# PHASE9_ROUND296_T01_LIMITS.md — T01 đợt 296: GAP §222 (§14.2-295 verbatim) + survey boot hiện tại/#299

Đợt 296 mở 23:35:51Z 13/12/2026 (06:35:51 +07 14/12); FREEZE 01:35Z; hạn cứng 02:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-295 §14.2 (đặc biệt (b)(d)(g)(p)(q)) + LIMITS T01-295 trên đĩa: aggregate 55.040 B / md5 `bba18e122cd0eb03a173c128d85a0053`, 131 dòng, §14.2 header dòng 113, 17 bullet (a)–(q) dòng 115–131, mtime 22:41:33Z 13/12; (q) parent-295 = 123, giao T01-296: GAP §222 (§14.2-295 verbatim) + survey boot; (g)-295: GAP §221 đã append, GAP 2.959.003 B / `ea9e8948`, 4.238 dòng. GAP trước append khớp (g): 2.959.003 B / `ea9e8948c94d6e533d4862b527b754b2`, 4.238 dòng.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §222 verbatim 17/17 bullet §14.2-295 bằng script đọc trực tiếp trên đĩa, append 23:37:37Z 13/12 TRƯỚC cửa DECODE-296.
  - Assert TRƯỚC ghi: aggregate 55.040 B / `bba18e12…`; GAP 2.959.003 B / `ea9e8948…`, 4.238 dòng; 17 bullet đúng thứ tự (a)–(q); chưa có header §222.
  - GAP SAU append: **2.976.798 B / md5 `a4509e3fcb0b0c6e92b6d889c52c0a78`, 4.261 dòng**; header §222 dòng 4240, bullet verbatim dòng 4242–4258, 3 bullet T01 (reboot/survey/nguồn) dòng 4259–4261.
  - Kiểm khớp sau ghi: prefix 2.959.003 B đầu GAP md5 vẫn `ea9e8948…` (nguyên vẹn); 17 dòng 4242–4258 == 17 bullet §14.2-295 từng ký tự (PASS); đúng 1 header §222.
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 + biến thể MEASURING (`repo-1/DECODE-ACTIVE`, `hidden_files/DECODE-ACTIVE`, `/tmp/DECODE-ACTIVE`, `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `/tmp/W1-ACTIVE`, `repo-1/hidden_files/{W1,DECODE}-ACTIVE`, `hidden_files/round296-t4/{DECODE,W1}-ACTIVE`, `hidden_files/round295-t4/{DECODE,W1}-ACTIVE`, `repo-1/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`, `/tmp/DECODE-MEASURING`, `repo-1/W1-MEASURING`, `hidden_files/W1-MEASURING`, `/tmp/W1-MEASURING`, `repo-1/hidden_files/{W1,DECODE}-MEASURING`, `hidden_files/round296-t4/{DECODE,W1}-MEASURING`, `hidden_files/round295-t4/{DECODE,W1}-MEASURING`); gate CLEAR mọi lần ghi thành công (append + LIMITS + paths + .done). Tự khai: lần thử append đầu tiên tự chặn do lỗi logic vòng lặp gate của chính T01 (`[ -e ] && …` trả 1 khi marker vắng → `|| exit 1` kích hoạt), 0 byte ghi, GAP nguyên vẹn 2.959.003 B / `ea9e8948…` kiểm lại trước khi sửa gate sang dạng `if` và append thành công; T01 không có process redirect stdout nào còn sống; không lần ghi nào bị marker thật chặn.

## Survey boot (BÁO CÁO SỰ KIỆN — parent/T10-296 phán THẬT/đánh số; T56-296/T2-296 phán POSTBOOT/(m) FINAL)

- **Reboot mới sau khi parent đóng 295:** boot #298 (btime 22:09:39Z 13/12, boot_id `865e7e35-9019-4b5b-bb02-093885132c26` theo (b)-295) → boot hiện tại btime 1797204908 = **23:35:08Z 13/12**, boot_id **`1e9f2640-91b8-4579-b140-72df87a49d6c`** (`uptime -s` + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 23:36:41Z–23:36:57Z 13/12 — kiểm trực tiếp không tin sẵn).
- Xảy ra SAU khi parent đóng 295 (aggregate mtime 22:41:33Z) và **43 s TRƯỚC** lúc đợt 296 mở (23:35:51Z) — đuôi cửa W295 [20:35:51Z, 23:35:51Z). /tmp WIPE mới (birth /tmp 23:35:25Z). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile).
- #298 sống **5.129 s (1h25m29s)**; nhịp #116→#117 5.678 s (đời #297), #117→boot hiện tại 5.129 s. Đánh số suy ra **boot #299 / reboot #118** theo chuỗi #298/#117 của (b)-295 — T01 chỉ báo cáo, không phán chính thức.
- Boot hiện tại: kernel GIỮ 7.0.0-56-generic. dpkg.log lúc 23:36:57Z: **2 dòng / 94 B / md5 `988b12747be0fc74bbec9528ce5b1d13`** (2 dòng startup packages configure 23:35:41Z) — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-296 phán). Cache apt 0 file .deb lúc đo; `gst-inspect-1.0` KHÔNG CÓ lúc đo; cờ POSTBOOT chưa kiểm thấy lúc đo.
- #297/#298 từ hồ sơ: (g)-295 POSTBOOT #296 = PASS FINAL, #297 CHƯA PASS — REPLAY STALL (dpkg 2/gst_sys 0 suốt đời quan sát, boot đã chết 22:09:39Z nên FINAL thuộc T56-296), #298 chưa phán → T56-296 phán FINAL #297/#298 + boot hiện tại/watcher gen kế; (d)-295 (m) #297 = 0 quan sát, boot đã chết giữa đợt 295 → T2-296 phán FINAL, #298 chưa đo (m) lúc đóng 295 và nay đã chết → T2-296 phán; pin/Replay #297/#298 thuộc T5-296.

## Giới hạn / không làm

- KHÔNG tự phán đợt 295 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot chính thức.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-295 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2, KHÔNG sửa MEMORY.md/AGENTS.md/log. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND296_T01_LIMITS.md`.
