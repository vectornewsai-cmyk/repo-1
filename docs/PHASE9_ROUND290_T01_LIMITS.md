# PHASE9_ROUND290_T01_LIMITS.md — T01 đợt 290: GAP §216 (§14.2-289 verbatim) + survey boot hiện tại/#287

Đợt 290 mở 05:35:51Z 13/12/2026 (12:35:51 +07); FREEZE 07:35Z; hạn cứng 08:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-289 §2 + §14.2 trên đĩa: 50.110 B / md5 `69b609e79cc749b07203574d35a87cc1`, 143 dòng, §14.2 header dòng 125, 17 bullet (a)–(q) dòng 127–143, mtime 04:42:05Z 13/12. §2 ghi GAP §215 đã append đợt trước (GAP 2.852.628 B / `8e595aef`, 4.100 dòng) — khớp đĩa lúc mở đợt.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §216 verbatim 17/17 bullet §14.2-289 bằng script đọc trực tiếp trên đĩa, append 05:37:27Z 13/12 TRƯỚC cửa DECODE-290.
  - Assert TRƯỚC ghi: aggregate 50.110 B / `69b609e7…`; GAP 2.852.628 B / `8e595aef29a74407b4dd503643542859`, 4.100 dòng.
  - GAP SAU append: **2.869.671 B / md5 `e900bfefd1db88062a848948b498c4f0`, 4.123 dòng**; header §216 dòng 4102, bullet verbatim dòng 4104–4120, 3 bullet T01 (reboot/survey/nguồn) dòng 4121–4123.
  - Kiểm khớp từng dòng sau ghi trong cùng script: 4.100 dòng đầu GAP không đổi (prefix bytes nguyên vẹn); 17 dòng 4104–4120 == 17 bullet §14.2-289 từng ký tự (assert, PASS).
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI 8 đường marker DECODE/W1 (`/tmp/W1-ACTIVE`, `/tmp/DECODE-MEASURING`, `repo-1/W1-ACTIVE`, `repo-1/DECODE-MEASURING`, `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`, `hidden_files/round290-t4/W1-ACTIVE`, `hidden_files/round290-t4/DECODE-MEASURING` — theo bài học (p)(9)-289 gate chỉ /tmp là lỗ hổng); gate CLEAR mọi lần (append + LIMITS + paths + .done).

## Survey boot (BÁO CÁO SỰ KIỆN — parent/T10-290 phán THẬT/đánh số; T56-290/T2-290 phán POSTBOOT/(m) FINAL)

- **Reboot mới sau khi parent đóng 289:** boot #287 (btime 03:25:31Z 13/12, boot_id `f2190a67-2e7b-4a26-a46e-33a72198d70c` theo (b)-289) → boot hiện tại btime 1797139959 = **05:32:39Z 13/12**, boot_id **`8342a40f-2f18-4727-a2e5-d5da3771fc1c`** (`uptime -s` + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 05:36:32Z–05:37:10Z).
- Xảy ra SAU khi parent đóng 289 (aggregate mtime 04:42:05Z) và **192 s TRƯỚC** lúc đợt 290 mở (05:35:51Z) — đuôi cửa W289 [02:35:51Z, 05:35:51Z) 13/12. /tmp WIPE mới (birth /tmp 05:32:57Z). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile).
- #287 sống **7.628 s (2h07m08s)**; nhịp #106→boot hiện tại 7.628 s (trước đó #105→#106 3.039 s). Đánh số suy ra **boot #288 / reboot #107** theo chuỗi #287/#106 của (b)-289 — T01 chỉ báo cáo, không phán chính thức.
- Boot hiện tại: kernel GIỮ 7.0.0-56-generic. dpkg.log lúc đo 05:36:32Z–05:37:10Z: **2 dòng / 94 B / md5 `30a959f285a3a930894a5ad1dea9c012`**, mtime 05:35:41Z — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-290 phán). Cache apt 180 file .deb; `gst-inspect-1.0` KHÔNG CÓ lúc đo; cờ POSTBOOT chưa kiểm thấy lúc đo.
- #287 từ hồ sơ: (g)-289 POSTBOOT #287 = PASS/OBSERVE-ONLY (dpkg 1.569/gst_sys 269, poll0 exit=0) → T56-290 phán FINAL/STALL; (d)-289 (m) #287 chưa đo → T2-290 (boot đã chết 05:32:39Z); (f)-289 pin/Replay #286/#287 thuộc T5-290.

## Giới hạn / không làm

- KHÔNG tự phán đợt 289 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot chính thức.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-289 trên đĩa + đo boot trực tiếp.
- KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND290_T01_LIMITS.md`.
