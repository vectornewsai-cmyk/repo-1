# PHASE9_ROUND283_T01_LIMITS.md — T01 đợt 283: bổ sung verbatim §14.2-281 (§208) + GAP §209 (§14.2-282) + survey boot hiện tại/#276

Đợt 283 mở 08:35:51Z 12/12/2026 (15:35:51 +07 12/12); hạn cứng 11:35:51Z; FREEZE ~10:35:51Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## §1. Bổ sung verbatim §14.2-281 vào GAP §208 + append GAP §209 (§14.2-282)

- Đọc docs/PHASE9_ROUND282_T01_LIMITS.md + aggregate-282 §14.2 (g) ("GAP §208 đã append —
  chờ verbatim §14.2-281, T01-283 bổ sung") và (q) ("T01-283: bổ sung verbatim §14.2-281
  vào GAP + GAP §209 + survey boot") trước khi ghi.
- Aggregate-281 kiểm TRƯỚC khi ghi: `docs/PHASE9_ROUND281_LIMITS.md` — 46.817 B / md5
  `1c1d26f83808e6731bfcd2c7d249e39b` / 150 dòng, mtime 07:34:00Z 12/12 (parent đã đóng 281
  muộn cùng lượt đóng 282); §14.2 header dòng 132, 17 bullet (a)–(q) dòng 134–150.
- Aggregate-282 kiểm TRƯỚC khi ghi: `docs/PHASE9_ROUND282_LIMITS.md` — 41.871 B / md5
  `7c8eb6757ddc44e469f79d512bf82cbb` / 142 dòng, mtime 07:34:00Z 12/12; §14.2 header
  dòng 124, 17 bullet (a)–(q) dòng 126–142.
- Append 08:36:55Z 12/12, TRƯỚC cửa DECODE-283 (gate CLEAR lúc append — xem §3), bằng script
  đọc trực tiếp trên đĩa (assert size/md5 cả hai aggregate + GAP trước khi ghi; assert đúng
  17 bullet (a)–(q) mỗi aggregate): (1) "Bổ sung §208" — verbatim 17/17 bullet §14.2-281,
  §208 gốc (ghi lúc §14.2-281 còn trống) giữ nguyên làm hồ sơ; (2) GAP §209 đợt 282 —
  verbatim 17/17 bullet §14.2-282 + bullet reboot/survey boot + bullet nguồn.
  Kiểm lại sau append: 17/17 bullet 281 và 17/17 bullet 282 khớp verbatim từng dòng trong GAP.
- GAP sau append: 2.762.223 B / md5 `d5d3d713917689cdc0e3a38466ee900b` / 3.962 dòng
  (trước: 2.733.250 B / `994a958e4751260a2079dadb83a2d03b` / 3.917 dòng — khớp §208 từng số);
  header bổ sung §208 dòng 3919, header §209 dòng 3941.

## §2. Survey boot hiện tại (sống, đo trực tiếp) + #276 (hồ sơ)

### §2.1. Boot hiện tại (khả năng #277) — đo trực tiếp 08:36:23Z, 08:36:38Z, 08:36:45Z, 08:36:58Z 12/12

- btime 1797064499 = 2026-12-12 08:34:59Z; boot_id `fbb07eeb-e9ab-4a32-a2ce-990f4c2b60b8`
  (`uptime -s`, `/proc/sys/kernel/random/boot_id`, btime /proc/stat — khớp brief);
  kernel GIỮ 7.0.0-56-generic; uptime ~1 phút lúc đo; /tmp birth 08:35:22,108Z = boot+23,1 s
  (WIPE mới).
- dpkg.log: 2 dòng / 94 B / md5 `9f53af25a82c26b6b8e8f04f92fe2144` ở hai lần đo 08:36:38Z và
  08:36:45Z (không tăng giữa hai lần đo) — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT
  (T56-283 phán).
- cache /var/cache/apt/archives 0 file .deb; `gst-inspect-1.0` KHÔNG CÓ lúc đo.
- Cờ POSTBOOT boot hiện tại: chưa kiểm thấy lúc đo (T56-283 phán).
- Boot hiện tại còn sống lúc đo cuối 08:36:58Z. Đánh số suy ra #277 / reboot #96 theo chuỗi
  #276/#95 của (b)-282 — parent/T10-283 phán chính thức, T01-283 chỉ báo cáo sự kiện.

### §2.2. #276 — hồ sơ (đã chết; KHÔNG phán (m)/POSTBOOT FINAL — T2-283/T56-283 phán)

- btime 07:02:22Z; boot_id `a2b16c9f-2e48-4875-851f-0de3c0677af5` ((b)-282);
  chết 08:34:59Z (btime boot hiện tại); sống 5.557 s (1h32m37s).
- (g)-282: POSTBOOT #276 = CHƯA PASS QUAN SÁT → T56-283 phán FINAL; (m) #276 thuộc T2-283;
  ENOSPC #276 = 0 (2/3 lúc nộp, điểm close thuộc T9-283).

### §2.3. Reboot sau khi parent đóng 282 — BÁO CÁO SỰ KIỆN (parent/T10-283 phán THẬT/KHÔNG)

- #276 → boot hiện tại, btime 1797064499 = 08:34:59Z, boot_id `fbb07eeb-…`; xảy ra SAU khi
  parent đóng 282 (aggregate mtime 07:34:00Z) và 52 s TRƯỚC hạn cứng đợt 282 / lúc đợt 283
  mở (08:35:51Z) — nằm trong đuôi cửa W282 [05:35:51Z, 08:35:51Z); /tmp WIPE mới
  (birth /tmp 08:35:22,108Z = boot+23,1 s).
- Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile chỉ giữ boot hiện tại).
- Nhịp reboot: #94→#95 1h31m39s; #95→boot hiện tại 1h32m37s.

## §3. Gate-check (trước MỖI lần ghi, `|| exit 1` thật sự)

- Trước append GAP (08:36:55Z): lệnh ghi kèm `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
  — gate CLEAR, append chạy; script còn assert size/md5 aggregate-281 + aggregate-282 + GAP
  và 17 bullet (a)–(q) mỗi aggregate trước khi ghi. DECODE-283 CHƯA CHẠY lúc T01-283 nộp.
- Trước khi viết LIMITS này + paths + .done: kiểm lại cùng gate-check `|| exit 1` trong từng lệnh ghi.

## §4. Kiểm cuối trên đĩa (kiểm read-only sau lần sửa LIMITS cuối; .done tạo sau lần sửa này)

- GAP: 2.762.223 B / `d5d3d713917689cdc0e3a38466ee900b` / 3.962 dòng; bổ sung §208 header
  dòng 3919, §209 header dòng 3941; verbatim 17/17 (§14.2-281) + 17/17 (§14.2-282) đã kiểm.
- Paths `phase9-round283-t01.txt`: 2 entry NUL-delimited (GAP + LIMITS này), chỉ file text.
- .done tên đúng `PHASE9_ROUND283_T01_LIMITS.md.done`, 0 B, tạo SAU lần sửa LIMITS cuối
  (xem mtime trong báo cáo T01-283).
- LIMITS này: size/mtime/md5 cuối kiểm trên đĩa — xem báo cáo T01-283 (không ghi md5 của
  chính file này trong file để tránh vòng tự tham chiếu; mọi số khác trong §4 đã kiểm trên
  đĩa sau lần sửa cuối).
