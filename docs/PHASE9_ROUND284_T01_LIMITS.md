# PHASE9_ROUND284_T01_LIMITS.md — T01 đợt 284: GAP §210 (§14.2-283 verbatim) + survey boot hiện tại/#278

Đợt 284 mở 11:35:51Z 12/12/2026 (18:35:51 +07 12/12); hạn cứng 14:35:51Z; FREEZE ~13:35:51Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## §1. Append GAP §210 — verbatim §14.2-283

- Đọc docs/PHASE9_ROUND283_T01_LIMITS.md + aggregate-283 §14.2 (b) ("Reboot #96 + #97 đều
  THẬT"), (g) ("GAP §208 bổ sung verbatim §14.2-281 + §209 verbatim §14.2-282") và (q)
  ("T01-284 GAP §210 verbatim §14.2-283") trước khi ghi.
- Aggregate-283 kiểm TRƯỚC khi ghi (assert trong script append): `docs/PHASE9_ROUND283_LIMITS.md`
  — 38.184 B / md5 `fd47f7f8fead2a2f7d2035dc5b54cbda` / 141 dòng, mtime 10:25:37Z 12/12;
  §14.2 header dòng 123, 17 bullet (a)–(q) dòng 125–141.
- GAP trước append (assert): 2.762.223 B / md5 `d5d3d713917689cdc0e3a38466ee900b` / 3.962 dòng
  — khớp (g)-283 từng số.
- Append 11:36:55Z 12/12, TRƯỚC cửa DECODE-284 (gate CLEAR lúc append — xem §3), bằng script
  đọc trực tiếp trên đĩa (assert size/md5 aggregate + GAP và đúng 17 bullet (a)–(q) trước khi
  ghi): GAP §210 đợt 283 — verbatim 17/17 bullet §14.2-283 + bullet reboot/survey boot +
  bullet nguồn.
- Kiểm lại sau append: 17/17 bullet (a)–(q) khớp verbatim từng dòng trong GAP (so sánh trực
  tiếp segment §210 với dòng 125–141 của aggregate, từng bullet True).
- GAP sau append: 2.774.023 B / md5 `391308d614e4d70f87b53537c0e556e3` / 3.985 dòng;
  header §210 dòng 3964.

## §2. Survey boot hiện tại (sống, đo trực tiếp) + #278 (hồ sơ)

### §2.1. Boot hiện tại (khả năng #279) — đo trực tiếp 11:36:31Z–11:36:59Z 12/12

- btime 1797075209 = 2026-12-12 11:33:29Z; boot_id `397c96f1-ff17-4079-bb4c-c9fa08d296e1`
  (`uptime -s`, `/proc/sys/kernel/random/boot_id`, btime /proc/stat — khớp brief);
  kernel GIỮ 7.0.0-56-generic; /tmp birth 11:33:47,075Z = boot+18,1 s (WIPE mới).
- dpkg.log đang tăng trong lúc đo: 73 dòng / 4.878 B / md5 `75bf69571a7cd14ab48ad2a6dca7371a`
  (11:36:38Z) → 133 dòng / 9.477 B / `675f53c639150b9b55b07a76ff6378ff` (11:36:42Z) →
  252 dòng / 18.546 B / `98d2686c68ccedbaaef8572b4245d1fb` (11:36:55Z, giữ nguyên ở
  11:36:59Z) — replay apt có vẻ đang chạy, ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT
  (T56-284 phán).
- cache /var/cache/apt/archives 180 file .deb; `gst-inspect-1.0` KHÔNG CÓ lúc đo.
- Cờ POSTBOOT boot hiện tại: chưa kiểm thấy lúc đo (T56-284 phán).
- Boot hiện tại còn sống lúc đo cuối 11:36:59Z. Đánh số suy ra #279 / reboot #98 theo chuỗi
  #278/#97 của (b)-283 — parent/T10-284 phán chính thức, T01-284 chỉ báo cáo sự kiện.

### §2.2. #278 — hồ sơ (đã chết; KHÔNG phán (m)/POSTBOOT FINAL — T2-284/T56-284 phán)

- btime 1797066073 = 09:01:13Z; boot_id `0fdc00b1-e4ce-4088-a870-7e18e816632d` ((b)-283);
  chết 11:33:29Z (btime boot hiện tại); sống 9.136 s (2h32m16s).
- (g)-283: POSTBOOT #278 = PASS QUAN SÁT (poll0 exit 0 09:28:31Z) → T56-284 phán FINAL;
  (d)-283: (m) #277/#278 giao T2-284 phán FINAL; (e)-283: ENOSPC #278 = 0 (3/3) ĐÃ ĐÓNG.

### §2.3. Reboot sau khi parent đóng 283 — BÁO CÁO SỰ KIỆN (parent/T10-284 phán THẬT/KHÔNG)

- #278 → boot hiện tại, btime 1797075209 = 11:33:29Z, boot_id `397c96f1-…`; xảy ra SAU khi
  parent đóng 283 (aggregate mtime 10:25:37Z) và 2m22s TRƯỚC hạn cứng đợt 283 / lúc đợt 284
  mở (11:35:51Z) — nằm trong đuôi cửa W283 [08:35:51Z, 11:35:51Z); /tmp WIPE mới
  (birth /tmp 11:33:47,075Z = boot+18,1 s).
- Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile chỉ giữ boot hiện tại).
- Nhịp reboot: #96→#97 26m14s (1.574 s); #97→boot hiện tại 2h32m16s (9.136 s).

## §3. Gate-check (trước MỖI lần ghi, `|| exit 1` thật sự, cùng lệnh ghi)

- Trước append GAP (11:36:55Z): lệnh ghi kèm `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
  — gate CLEAR, append chạy; script còn assert size/md5 aggregate-283 + GAP và 17 bullet
  (a)–(q) trước khi ghi. DECODE-284 CHƯA CHẠY lúc T01-284 nộp.
- Trước khi viết LIMITS này + paths + .done: kiểm lại cùng gate-check `|| exit 1` trong từng
  lệnh ghi (gate-check và ghi cùng một lệnh, bài học F-283-P2-1).

## §4. Kiểm cuối trên đĩa (kiểm read-only sau lần sửa LIMITS cuối; .done tạo sau lần sửa này)

- GAP: 2.774.023 B / `391308d614e4d70f87b53537c0e556e3` / 3.985 dòng; §210 header dòng 3964;
  verbatim 17/17 (§14.2-283) đã kiểm khớp từng dòng.
- Paths `phase9-round284-t01.txt`: 2 entry NUL-delimited (GAP + LIMITS này), chỉ file text.
- .done tên đúng `PHASE9_ROUND284_T01_LIMITS.md.done`, 0 B, tạo SAU lần sửa LIMITS cuối
  (xem mtime trong báo cáo T01-284).
- LIMITS này: size/mtime/md5 cuối kiểm trên đĩa — xem báo cáo T01-284 (không ghi md5 của
  chính file này trong file để tránh vòng tự tham chiếu; mọi số khác trong §4 đã kiểm trên
  đĩa sau lần sửa cuối).
