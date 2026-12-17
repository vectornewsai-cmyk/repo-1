# PHASE9_ROUND291_T01_LIMITS.md — T01 đợt 291: GAP §217 (§14.2-290 verbatim) + survey boot hiện tại/#289

Đợt 291 mở 08:35:51Z 13/12/2026 (15:35:51 +07); FREEZE 10:35Z; hạn cứng 11:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-290 §14.2 (đặc biệt (q)) + LIMITS T01-290 trên đĩa: aggregate 51.561 B / md5 `cf596f6783d2975a9ef4ee2e909aa0f5`, 144 dòng, §14.2 header dòng 126, 17 bullet (a)–(q) dòng 128–144, mtime 07:28:46Z 13/12; (q) parent-290 = 113, giao T01-291: GAP §217 (§14.2-290 verbatim) + survey boot. GAP trước append: 2.869.671 B / `e900bfefd1db88062a848948b498c4f0`, 4.123 dòng (§216 đã append đợt trước, khớp (g)-290).
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §217 verbatim 17/17 bullet §14.2-290 bằng script đọc trực tiếp trên đĩa, append 08:37:23Z 13/12 TRƯỚC cửa DECODE-291.
  - Assert TRƯỚC ghi: aggregate 51.561 B / `cf596f67…`; GAP 2.869.671 B / `e900bfef…`, 4.123 dòng.
  - GAP SAU append: **2.887.224 B / md5 `50d6f1a26fc1d61c0fb0949644536497`, 4.146 dòng**; header §217 dòng 4125, bullet verbatim dòng 4127–4143, 3 bullet T01 (reboot/survey/nguồn) dòng 4144–4146.
  - Kiểm khớp sau ghi: prefix 4.123 dòng đầu GAP không đổi (assert trong script ghi, PASS); kiểm lại độc lập ngay sau ghi: 17 dòng 4127–4143 == 17 bullet §14.2-290 từng ký tự (PASS), đúng 1 header §217. (Assert hậu-kiểm trong script ghi dùng sai chỉ số dòng nên báo lỗi sau khi ghi đã xong; kiểm lại với chỉ số đúng PASS — không ghi thêm lần nào.)
- Mọi lần ghi đều kèm gate-check `|| exit 1` thật sự trong cùng lệnh, kiểm MỌI đường marker DECODE/W1 được giao + biến thể MEASURING (`repo-1/DECODE-ACTIVE`, `hidden_files/DECODE-ACTIVE`, `/tmp/DECODE-ACTIVE`, `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `/tmp/W1-ACTIVE`, `repo-1/hidden_files/{W1,DECODE}-ACTIVE`, `hidden_files/round291-t4/{DECODE,W1}-ACTIVE`, `repo-1/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`, `/tmp/DECODE-MEASURING`, `hidden_files/round291-t4/{DECODE,W1}-MEASURING`); gate CLEAR mọi lần (append + LIMITS + paths + .done).

## Survey boot (BÁO CÁO SỰ KIỆN — parent/T10-291 phán THẬT/đánh số; T56-291/T2-291 phán POSTBOOT/(m) FINAL)

- **Reboot mới sau khi parent đóng 290:** boot #289 (btime 07:11:12Z 13/12, boot_id `60392758-ac92-4867-b7c0-26ea4b55e695` theo (b)-290) → boot hiện tại btime 1797150906 = **08:35:06Z 13/12**, boot_id **`0fb50db0-77ee-47e0-ba54-75d1565067ac`** (`uptime -s` + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 08:36:34Z–08:37:00Z — khớp lời giao, kiểm trực tiếp không tin sẵn).
- Xảy ra SAU khi parent đóng 290 (aggregate mtime 07:28:46Z) và **45 s TRƯỚC** lúc đợt 291 mở (08:35:51Z) — đuôi cửa W290 [05:35:51Z, 08:35:51Z). /tmp WIPE mới (birth /tmp 08:35:23Z). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile).
- #289 sống **5.034 s (1h23m54s)**; nhịp #107→#108 5.913 s (đời #288), #108→boot hiện tại 5.034 s. Đánh số suy ra **boot #290 / reboot #109** theo chuỗi #289/#108 của (b)-290 — T01 chỉ báo cáo, không phán chính thức.
- Boot hiện tại: kernel GIỮ 7.0.0-56-generic. dpkg.log lúc đo: **2 dòng / 94 B / md5 `5924e4ce1c0db0d74b45a2446c2b8666`**, mtime 08:35:40Z — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-291 phán). Cache apt 0 file .deb lúc đo; `gst-inspect-1.0` KHÔNG CÓ lúc đo; cờ POSTBOOT chưa kiểm thấy lúc đo.
- #289 từ hồ sơ: (g)-290 POSTBOOT #288 = PASS/OBSERVE-ONLY (dpkg 1.569/gst_sys 269, poll0 exit=0) → T56-291 phán FINAL, #289 chưa có watcher/gen kế; (d)-290 (m) #288 FINAL + #289 chưa đo → T2-291 (boot #289 đã chết 08:35:06Z); (f)-290 pin/Replay #288/#289 thuộc T5-291.

## Giới hạn / không làm

- KHÔNG tự phán đợt 290 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot chính thức.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-290 trên đĩa + đo boot trực tiếp.
- KHÔNG viết §14.2, KHÔNG sửa MEMORY.md/AGENTS.md/log. KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND291_T01_LIMITS.md`.
