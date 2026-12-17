# PHASE9_ROUND295_T01_LIMITS.md — T01 đợt 295: GAP §221 (§14.2-294 verbatim) + survey boot hiện tại/#296

Đợt 295 mở 20:35:51Z 13/12/2026 (03:35:51 +07 14/12); FREEZE 22:35Z; hạn cứng 23:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-294 §14.2 (đặc biệt (b)(d)(f)(g)(p)(q)) + LIMITS T01-294 trên đĩa: aggregate 56.803 B / md5 `29f25138ff49f3c8e849dbb1e9c519fc`, 131 dòng, §14.2 header dòng 113, 17 bullet (a)–(q) dòng 115–131, mtime 19:17:54Z 13/12; (q) parent-294 = 121, giao T01-295: GAP §221 (§14.2-294 verbatim) + survey boot; (g)-294: GAP §220 đã append, GAP 2.940.690 B / `12f2af8e`, 4.215 dòng. GAP trước append khớp (g): 2.940.690 B / `12f2af8eec3cffb5770a1f4fcaa52b88`, 4.215 dòng.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §221 verbatim 17/17 bullet §14.2-294 bằng script đọc trực tiếp trên đĩa, append 20:37:38Z 13/12 TRƯỚC cửa DECODE-295.
  - Assert TRƯỚC ghi: aggregate 56.803 B / `29f25138…`; GAP 2.940.690 B / `12f2af8e…`, 4.215 dòng; 17 bullet đúng thứ tự (a)–(q); chưa có header §221.
  - GAP SAU append: **2.959.003 B / md5 `ea9e8948c94d6e533d4862b527b754b2`, 4.238 dòng**; header §221 dòng 4217, bullet verbatim dòng 4219–4235, 3 bullet T01 (reboot/survey/nguồn) dòng 4236–4238.
  - Kiểm khớp sau ghi: prefix 2.940.690 B đầu GAP md5 vẫn `12f2af8e…` (nguyên vẹn); 17 dòng 4219–4235 == 17 bullet §14.2-294 từng ký tự (PASS); đúng 1 header §221.
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 + biến thể MEASURING (`repo-1/DECODE-ACTIVE`, `hidden_files/DECODE-ACTIVE`, `/tmp/DECODE-ACTIVE`, `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `/tmp/W1-ACTIVE`, `repo-1/hidden_files/{W1,DECODE}-ACTIVE`, `hidden_files/round295-t4/{DECODE,W1}-ACTIVE`, `hidden_files/round294-t4/{DECODE,W1}-ACTIVE`, `repo-1/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`, `/tmp/DECODE-MEASURING`, `repo-1/W1-MEASURING`, `hidden_files/W1-MEASURING`, `/tmp/W1-MEASURING`, `repo-1/hidden_files/{W1,DECODE}-MEASURING`, `hidden_files/round295-t4/{DECODE,W1}-MEASURING`, `hidden_files/round294-t4/{DECODE,W1}-MEASURING`); gate CLEAR mọi lần (append + LIMITS + paths + .done). Tự khai: T01 không có process redirect stdout nào còn sống; không lần ghi nào bị gate chặn.

## Survey boot (BÁO CÁO SỰ KIỆN — parent/T10-295 phán THẬT/đánh số; T56-295/T2-295 phán POSTBOOT/(m) FINAL)

- **Reboot mới sau khi parent đóng 294:** boot #296 (btime 18:00:21Z 13/12, boot_id `2f5e76e4-e24c-4dfe-9fa9-439bab7fa5c9` theo (b)-294) → boot hiện tại btime 1797194101 = **20:35:01Z 13/12**, boot_id **`affda28f-930b-458b-aa1e-c78c310f5299`** (`uptime -s` + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 20:36:43Z 13/12 — kiểm trực tiếp không tin sẵn).
- Xảy ra SAU khi parent đóng 294 (aggregate mtime 19:17:54Z) và **50 s TRƯỚC** lúc đợt 295 mở (20:35:51Z) — đuôi cửa W294 [17:35:51Z, 20:35:51Z). /tmp WIPE mới (birth /tmp 20:35:23Z). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile).
- #296 sống **9.280 s (2h34m40s)**; nhịp #114→#115 1.516 s (đời #295), #115→boot hiện tại 9.280 s. Đánh số suy ra **boot #297 / reboot #116** theo chuỗi #296/#115 của (b)-294 — T01 chỉ báo cáo, không phán chính thức.
- Boot hiện tại: kernel GIỮ 7.0.0-56-generic. dpkg.log lúc 20:37:14Z: **2 dòng / 94 B / md5 `ef102256f99f2ab22b144ba64c1a6f1a`** (2 dòng startup packages configure 20:35:47Z/20:35:48Z) — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-295 phán). Cache apt 0 file .deb lúc đo; `gst-inspect-1.0` KHÔNG CÓ lúc đo; cờ POSTBOOT chưa kiểm thấy lúc đo.
- #295/#296 từ hồ sơ: (g)-294 POSTBOOT #293 = KHÔNG PASS FINAL, #294 = PASS FINAL, #295 = PASS FINAL, #296 PASS-trên-quan-sát → T56-295 phán FINAL #296 (nay đã chết) + boot hiện tại/watcher gen kế; (d)-294 (m) #295 = 0 quan sát, boot đã chết giữa đợt 294 → T2-295 phán FINAL, #296 chưa đo (m) lúc đóng 294 và nay đã chết → T2-295 phán; pin/Replay #295/#296 thuộc T5-295.

## Giới hạn / không làm

- KHÔNG tự phán đợt 294 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot chính thức.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-294 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2, KHÔNG sửa MEMORY.md/AGENTS.md/log. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND295_T01_LIMITS.md`.
