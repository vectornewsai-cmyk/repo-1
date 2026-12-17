# PHASE9_ROUND293_T01_LIMITS.md — T01 đợt 293: GAP §219 (§14.2-292 verbatim) + survey boot hiện tại/#292

Đợt 293 mở 14:35:51Z 13/12/2026 (21:35:51 +07); FREEZE 16:35Z; hạn cứng 17:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-292 §2 + §14.2 (đặc biệt (g)(q)) + LIMITS T01-292 trên đĩa: aggregate 50.558 B / md5 `9741763a819aa5b65d47adfb68c7c81c`, 141 dòng, §14.2 header dòng 123, 17 bullet (a)–(q) dòng 125–141, mtime 13:21:47Z 13/12; (q) parent-292 = 117, giao T01-293: GAP §219 (§14.2-292 verbatim) + survey boot; (g)-292: GAP §218 đã append, GAP 2.904.836 B / `a5390a96`, 4.169 dòng. GAP trước append khớp (g): 2.904.836 B / `a5390a969d123d594d657054a9a325bc`, 4.169 dòng.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §219 verbatim 17/17 bullet §14.2-292 bằng script đọc trực tiếp trên đĩa, append 14:37:18Z 13/12 TRƯỚC cửa DECODE-293.
  - Assert TRƯỚC ghi: aggregate 50.558 B / `9741763a…`; GAP 2.904.836 B / `a5390a96…`, 4.169 dòng; 17 bullet đúng thứ tự (a)–(q); chưa có header §219.
  - GAP SAU append: **2.922.657 B / md5 `3b0b2aada70b8c131fc65d001d8f0f8e`, 4.192 dòng**; header §219 dòng 4171, bullet verbatim dòng 4173–4189, 3 bullet T01 (reboot/survey/nguồn) dòng 4190–4192.
  - Kiểm khớp sau ghi: prefix 2.904.836 B đầu GAP md5 vẫn `a5390a96…` (nguyên vẹn); 17 dòng 4173–4189 == 17 bullet §14.2-292 từng ký tự (PASS); đúng 1 header §219.
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 + biến thể MEASURING (`repo-1/DECODE-ACTIVE`, `hidden_files/DECODE-ACTIVE`, `/tmp/DECODE-ACTIVE`, `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `/tmp/W1-ACTIVE`, `repo-1/hidden_files/{W1,DECODE}-ACTIVE`, `hidden_files/round293-t4/{DECODE,W1}-ACTIVE`, `repo-1/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`, `/tmp/DECODE-MEASURING`, `repo-1/W1-MEASURING`, `hidden_files/W1-MEASURING`, `/tmp/W1-MEASURING`, `hidden_files/round293-t4/{DECODE,W1}-MEASURING`); gate CLEAR mọi lần (append + LIMITS + paths + .done).

## Survey boot (BÁO CÁO SỰ KIỆN — parent/T10-293 phán THẬT/đánh số; T56-293/T2-293 phán POSTBOOT/(m) FINAL)

- **Reboot mới sau khi parent đóng 292:** boot #292 (btime 11:33:42Z 13/12, boot_id `33648f3b-0c5e-43fe-9449-fb08ae65fc72` theo (b)-292) → boot hiện tại btime 1797172508 = **14:35:08Z 13/12**, boot_id **`002c376c-8ae0-4905-9939-3da91723111d`** (`uptime -s` + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 14:36:44Z–14:37:03Z — khớp lời giao, kiểm trực tiếp không tin sẵn).
- Xảy ra SAU khi parent đóng 292 (aggregate mtime 13:21:47Z) và **43 s TRƯỚC** lúc đợt 293 mở (14:35:51Z) — đuôi cửa W292 [11:35:51Z, 14:35:51Z). /tmp WIPE mới (birth /tmp 14:35:25Z). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile).
- #292 sống **10.886 s (3h01m26s)**; nhịp #110→#111 5.468 s (đời #291), #111→boot hiện tại 10.886 s. Đánh số suy ra **boot #293 / reboot #112** theo chuỗi #292/#111 của (b)-292 — T01 chỉ báo cáo, không phán chính thức.
- Boot hiện tại: kernel GIỮ 7.0.0-56-generic. dpkg.log lúc đo: **2 dòng / 94 B / md5 `18d2de1a9415a2ec4fb88e7588014fd0`**, mtime 14:35:40Z — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-293 phán). Cache apt 0 file .deb lúc đo; `gst-inspect-1.0` KHÔNG CÓ lúc đo; cờ POSTBOOT chưa kiểm thấy lúc đo.
- #292 từ hồ sơ: (g)-292 POSTBOOT #290 = FAIL/STALL FINAL, #291 = KHÔNG PASS FINAL-trên-quan-sát, #292 = REPLAY_DONE nhưng poll0 FAIL GST (dpkg 1.688/gst_sys 118, thiếu isomp4 + gstreamer1.0-plugins-bad/-gl/-libav) → T56-293 phán FINAL, watcher gen 56 spawn 11:38:14Z trên #292; (d)-292 (m) #292 = 0 quan sát, boot còn sống lúc nộp → T2-293 phán FINAL khi boot chết (boot #292 đã chết 14:35:08Z); pin/Replay #292 thuộc T5-293.

## Giới hạn / không làm

- KHÔNG tự phán đợt 292 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot chính thức.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-292 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2, KHÔNG sửa MEMORY.md/AGENTS.md/log. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND293_T01_LIMITS.md`.
