# PHASE9_ROUND289_T01_LIMITS.md — T01 đợt 289: GAP §215 (§14.2-288 verbatim) + survey boot hiện tại/#285

Đợt 289 mở 02:35:51Z 13/12/2026 (09:35:51 +07); FREEZE 04:35Z; hạn cứng 05:35Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## Việc đã làm

- Đọc aggregate-288 §2 + §14.2 trên đĩa: 44.525 B / md5 `c52924f1781109b9ed373efab55a3051`, 140 dòng, §14.2 header dòng 122, 17 bullet (a)–(q) dòng 124–140, mtime 01:23:22Z 13/12.
- Append GAP (`PHASE9_GAP_ANALYSIS.md`) §215 verbatim 17/17 bullet §14.2-288 bằng script đọc trực tiếp trên đĩa, append 02:37:01Z 13/12 TRƯỚC cửa DECODE-289.
  - Assert TRƯỚC ghi: aggregate 44.525 B / `c52924f1…`; GAP 2.836.628 B / `35d44631084040eca1f38fad6eda18de`, 4.077 dòng.
  - GAP SAU append: **2.852.628 B / md5 `8e595aef29a74407b4dd503643542859`, 4.100 dòng**; header §215 dòng 4079, bullet verbatim dòng 4081–4097, 3 bullet T01 (reboot/survey/nguồn) dòng 4098–4100.
  - Kiểm khớp từng dòng sau ghi trong cùng script: 4.077 dòng đầu GAP không đổi; block append khớp nguyên văn; 17 dòng 4081–4097 == 17 bullet §14.2-288 từng ký tự (assert, PASS).
- Mọi lần ghi đều kèm gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` trong cùng lệnh; gate CLEAR mọi lần (append + LIMITS + paths + .done).

## Survey boot (BÁO CÁO SỰ KIỆN — parent/T10-289 phán THẬT/đánh số; T56-289/T2-289 phán POSTBOOT/(m) FINAL)

- **Reboot mới sau khi parent đóng 288:** boot #285 (btime 23:34:27Z 12/12, boot_id `2111f9e5-5dac-460f-86ab-2495887b8207` theo (b)-288) → boot hiện tại btime 1797129292 = **02:34:52Z 13/12**, boot_id **`7af61380-9d95-448a-a6ae-2663c1148d9c`** (`uptime -s` + `/proc/sys/kernel/random/boot_id` + btime /proc/stat khớp, đo trực tiếp 02:36:32Z–02:37:03Z).
- Xảy ra SAU khi parent đóng 288 (aggregate mtime 01:23:22Z) và **59 s TRƯỚC** lúc đợt 289 mở (02:35:51Z) — đuôi cửa W288 [23:35:51Z 12/12, 02:35:51Z 13/12). /tmp WIPE mới (mtime /tmp 02:35:54,101Z). Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile).
- #285 sống **10.825 s (3h00m25s)**; nhịp #104→boot hiện tại 3h00m25s (trước đó #103→#104 7.502 s). Đánh số suy ra **boot #286 / reboot #105** theo chuỗi #285/#104 của (b)-288 — T01 chỉ báo cáo, không phán chính thức.
- Boot hiện tại: kernel GIỮ 7.0.0-56-generic. dpkg.log đang lớn lúc đo đầu (02:36:32Z: 252 dòng / 18.546 B / md5 `d3c4f65c…`, mtime 02:36:40Z) → lúc append 02:37:01Z: **292 dòng / 21.323 B / md5 `bf5d6221ce4d3e45210dfb42db4bc5ab`**, mtime 02:36:56Z, không đổi ở lần đo lại 02:37:03Z — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-289 phán). Cache apt 180 file .deb; `gst-inspect-1.0` KHÔNG CÓ lúc đo; cờ POSTBOOT chưa kiểm thấy lúc đo.
- #285 từ hồ sơ: (g)-288 POSTBOOT #285 = CHƯA PASS / replay thiếu `gstreamer1.0-plugins-bad` (dpkg 1.750/gst_sys 120) → T56-289 phán FINAL; (d)-288 giao (m) #285 FINAL cho T2-289 khi boot chết (boot đã chết 02:34:52Z).

## Giới hạn / không làm

- KHÔNG tự phán đợt 288 sạch/không, pre-fill, POSTBOOT FINAL, (m) FINAL, hay đánh số reboot chính thức.
- KHÔNG trích kit prep; nguồn duy nhất là aggregate-288 trên đĩa + đo boot trực tiếp.
- KHÔNG push. Paths stage 2 entry: `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND289_T01_LIMITS.md`.
