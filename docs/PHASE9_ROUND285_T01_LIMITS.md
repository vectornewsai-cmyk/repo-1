# PHASE9_ROUND285_T01_LIMITS.md — T01 đợt 285: GAP §211 (§14.2-284 verbatim) + survey boot hiện tại/#279

Đợt 285 mở 14:35:51Z 12/12/2026 (21:35:51 +07 12/12); hạn cứng 17:35:51Z; FREEZE ~16:35:51Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## §1. Append GAP §211 — verbatim §14.2-284

- Đọc docs/PHASE9_ROUND284_T01_LIMITS.md + aggregate-284 §14.2 (g) ("GAP §210 đã append
  (T01, 11:36:55Z) — GAP 2.774.023 B / 391308d6, 3.985 dòng, §210 header dòng 3964,
  verbatim 17/17") và (q) ("T01-285: GAP §211 (§14.2-284 verbatim) + survey boot")
  trước khi ghi.
- Aggregate-284 kiểm TRƯỚC khi ghi (assert trong script append):
  `docs/PHASE9_ROUND284_LIMITS.md` — 41.972 B / md5 `769ee67fdefa23709dce575073f36f90`
  / 140 dòng, mtime 13:19:13Z 12/12; §14.2 header dòng 122, 17 bullet (a)–(q) dòng
  124–140.
- GAP trước append (assert): 2.774.023 B / md5 `391308d614e4d70f87b53537c0e556e3` /
  3.985 dòng — khớp (g)-284 từng số.
- Append 14:36:46Z 12/12, TRƯỚC cửa DECODE-285 (gate CLEAR lúc append — xem §3), bằng
  script đọc trực tiếp trên đĩa (assert size/md5 aggregate + GAP và đúng 17 bullet
  (a)–(q) trước khi ghi): GAP §211 đợt 284 — verbatim 17/17 bullet §14.2-284 + bullet
  reboot/survey boot + bullet nguồn.
- Kiểm lại sau append: 17/17 bullet (a)–(q) khớp verbatim từng dòng trong GAP (so sánh
  trực tiếp segment §211 với dòng 124–140 của aggregate, từng bullet True).
- GAP sau append: 2.789.427 B / md5 `42b00551e65e3270164de3f035dfd627` / 4.008 dòng;
  header §211 dòng 3987.

## §2. Survey boot hiện tại (sống, đo trực tiếp) + #279 (hồ sơ)

### §2.1. Boot hiện tại (khả năng #280) — đo trực tiếp 14:36:33Z–14:36:38Z 12/12

- btime 1797086107 = 2026-12-12 14:35:07Z; boot_id `c5dd0fcf-b62f-4b89-b09b-fba0da6ea22f`
  (`uptime -s`, `/proc/sys/kernel/random/boot_id`, btime /proc/stat — khớp brief);
  kernel GIỮ 7.0.0-56-generic; /tmp birth 14:35:24,244Z = boot+17,2 s (WIPE mới).
- dpkg.log: 2 dòng / 94 B / md5 `930519fcebb5deb9e63bf538be786a8f`, mtime 14:35:42Z,
  không đổi giữa hai lần đo 14:36:33Z và 14:36:38Z — ghi nhận nguyên trạng, KHÔNG phán
  replay/POSTBOOT (T56-285 phán).
- cache /var/cache/apt/archives 180 file .deb; `gst-inspect-1.0` KHÔNG CÓ lúc đo.
- Cờ POSTBOOT boot hiện tại: chưa kiểm thấy lúc đo (T56-285 phán).
- Boot hiện tại còn sống lúc đo cuối 14:36:38Z (kiểm lại 14:36:50Z: uptime -s vẫn
  14:35:07Z, boot_id không đổi). Đánh số suy ra #280 / reboot #99 theo chuỗi #279/#98
  của (b)-284 — parent/T10-285 phán chính thức, T01-285 chỉ báo cáo sự kiện.

### §2.2. #279 — hồ sơ (đã chết; KHÔNG phán (m)/POSTBOOT FINAL — T2-285/T56-285 phán)

- btime 1797075209 = 11:33:29Z; boot_id `397c96f1-ff17-4079-bb4c-c9fa08d296e1` ((b)-284);
  chết 14:35:07Z (btime boot hiện tại); sống 10.898 s (3h01m38s).
- (g)-284: POSTBOOT #279 = PASS QUAN SÁT (REPLAY_DONE + poll0 exit=0 11:42:21–23Z) →
  T56-285 phán FINAL; (d)-284: (m) #279 = 0 quan sát → T2-285 phán FINAL khi #279 chết;
  (e)-284: ENOSPC #279 = 0 (3/3) ĐÃ ĐÓNG.

### §2.3. Reboot sau khi parent đóng 284 — BÁO CÁO SỰ KIỆN (parent/T10-285 phán THẬT/KHÔNG)

- #279 → boot hiện tại, btime 1797086107 = 14:35:07Z, boot_id `c5dd0fcf-…`; xảy ra SAU
  khi parent đóng 284 (aggregate mtime 13:19:13Z) và 44 s TRƯỚC hạn cứng đợt 284 / lúc
  đợt 285 mở (14:35:51Z) — nằm trong đuôi cửa W284 [11:35:51Z, 14:35:51Z); /tmp WIPE mới
  (birth /tmp 14:35:24,244Z = boot+17,2 s).
- Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile chỉ giữ boot hiện tại).
- Nhịp reboot: #97→#98 2h32m16s (9.136 s); #98→boot hiện tại 3h01m38s (10.898 s).

## §3. Gate-check (trước MỖI lần ghi, `|| exit 1` thật sự, cùng lệnh ghi)

- Trước append GAP (14:36:46Z): lệnh ghi kèm
  `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
  — gate CLEAR, append chạy; script còn assert size/md5 aggregate-284 + GAP và 17 bullet
  (a)–(q) trước khi ghi. DECODE-285 CHƯA CHẠY lúc T01-285 nộp.
- Trước khi viết LIMITS này + paths + .done: kiểm lại cùng gate-check `|| exit 1` trong
  từng lệnh ghi (gate-check và ghi cùng một lệnh, bài học F-283-P2-1/F-284-P2).

## §4. Kiểm cuối trên đĩa (kiểm read-only sau lần sửa LIMITS cuối; .done tạo sau lần sửa này)

- GAP: 2.789.427 B / `42b00551e65e3270164de3f035dfd627` / 4.008 dòng; §211 header dòng
  3987; verbatim 17/17 (§14.2-284) đã kiểm khớp từng dòng.
- Paths `phase9-round285-t01.txt`: 2 entry NUL-delimited (GAP + LIMITS này), chỉ file text.
- .done tên đúng `PHASE9_ROUND285_T01_LIMITS.md.done`, 0 B, tạo SAU lần sửa LIMITS cuối
  (xem mtime trong báo cáo T01-285).
- LIMITS này: size/mtime/md5 cuối kiểm trên đĩa — xem báo cáo T01-285 (không ghi md5 của
  chính file này trong file để tránh vòng tự tham chiếu; mọi số khác trong §4 đã kiểm
  trên đĩa sau lần sửa cuối).
