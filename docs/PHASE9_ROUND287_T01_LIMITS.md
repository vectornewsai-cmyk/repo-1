# PHASE9_ROUND287_T01_LIMITS.md — T01 đợt 287: GAP §213 (§14.2-286 verbatim) + survey boot hiện tại/#282

Đợt 287 mở 20:35:51Z 12/12/2026 (03:35:51 +07 13/12); hạn cứng 23:35:51Z; FREEZE 22:35:51Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## §1. Append GAP §213 — verbatim §14.2-286

- Đọc docs/PHASE9_ROUND286_LIMITS.md §2 (T01-286: GAP §212, GAP sau append
  2.805.555 B / `04bbadab`, 4.031 dòng) + §14.2 (g) ("GAP §212 đã append
  (T01, 17:37:36Z) — GAP 2.805.555 B / 04bbadab, 4.031 dòng, §212 header dòng
  4010, verbatim 17/17") và (q) ("T01-287: GAP §213 (§14.2-286 verbatim) +
  survey boot") trước khi ghi.
- Aggregate-286 kiểm TRƯỚC khi ghi (assert trong script append):
  `docs/PHASE9_ROUND286_LIMITS.md` — 43.119 B / md5 `d559dfbe3d504a79d37c4b3f5777cac0`
  / 140 dòng, mtime 19:20:10Z 12/12; §14.2 header dòng 122, 17 bullet (a)–(q) dòng
  124–140.
- GAP trước append (assert): 2.805.555 B / md5 `04bbadab15208c9f73f1d59a1864a1b4` /
  4.031 dòng — khớp §2/§14.2 (g)-286 từng số.
- Append 20:36:59Z 12/12, TRƯỚC cửa DECODE-287 (gate CLEAR lúc append — xem §3), bằng
  script đọc trực tiếp trên đĩa (assert size/md5 aggregate + GAP và đúng 17 bullet
  (a)–(q) trước khi ghi): GAP §213 đợt 286 — verbatim 17/17 bullet §14.2-286 + bullet
  reboot/survey boot + bullet nguồn.
- Kiểm lại sau append: 17/17 bullet (a)–(q) khớp verbatim từng dòng trong GAP (so sánh
  trực tiếp segment §213 với dòng 124–140 của aggregate, verbatim True 17/17).
- GAP sau append: 2.821.250 B / md5 `016cacfa1f8da7ef02804b262433a908` / 4.054 dòng;
  header §213 dòng 4033.

## §2. Survey boot hiện tại (sống, đo trực tiếp) + #282 (hồ sơ)

### §2.1. Boot hiện tại (khả năng #283) — đo trực tiếp 20:36:36Z–20:36:51Z 12/12

- btime 1797107707 = 2026-12-12 20:35:07Z; boot_id `63cc1f8f-d52a-4889-b51f-37b4a5075ba1`
  (`uptime -s`, `/proc/sys/kernel/random/boot_id`, btime /proc/stat — khớp brief
  20:35:07Z / `63cc1f8f`); kernel GIỮ 7.0.0-56-generic; /tmp birth
  20:35:25,386Z = boot+18,4 s (WIPE mới).
- dpkg.log: 2 dòng / 94 B / md5 `8a558f2fd7606c288daf5452e560b78a` (mtime 20:35:42Z),
  không đổi giữa hai lần đo 20:36:45Z và 20:36:51Z — ghi nhận nguyên trạng, KHÔNG phán
  replay/POSTBOOT (T56-287 phán).
- cache /var/cache/apt/archives 0 file .deb; `gst-inspect-1.0` KHÔNG CÓ lúc đo.
- Cờ POSTBOOT boot hiện tại: chưa kiểm thấy lúc đo (T56-287 phán).
- Boot hiện tại còn sống lúc đo cuối 20:36:51Z (kiểm lại 20:37:01Z: uptime -s vẫn
  20:35:07Z, boot_id không đổi). Đánh số suy ra #283 / reboot #102 theo chuỗi #282/#101
  của (b)-286 — parent/T10-287 phán chính thức, T01-287 chỉ báo cáo sự kiện.

### §2.2. #282 — hồ sơ (đã chết; KHÔNG phán (m)/POSTBOOT FINAL — T2-287/T56-287 phán)

- btime 1797096831 = 17:33:51Z; boot_id `192c7eb0-a3a7-4c87-9c7a-da60deec0860` ((b)-286);
  chết 20:35:07Z (btime boot hiện tại); sống 10.876 s (3h01m16s).
- (g)-286: POSTBOOT #282 = CHƯA PASS / STALL quan sát (dpkg 2/gst 0, 71 poll)
  → T56-287 phán FINAL; (d)-286: (m) #282 = 0 quan sát giao T2-287 phán FINAL khi
  #282 chết; (e)-286: ENOSPC #282 = 0 (3/3) ĐÃ ĐÓNG.

### §2.3. Reboot sau khi parent đóng 286 — BÁO CÁO SỰ KIỆN (parent/T10-287 phán THẬT/KHÔNG)

- #282 → boot hiện tại, btime 1797107707 = 20:35:07Z, boot_id `63cc1f8f-…`; xảy ra SAU
  khi parent đóng 286 (aggregate mtime 19:20:10Z) và 44 s TRƯỚC hạn cứng đợt 286 / lúc
  đợt 287 mở (20:35:51Z) — nằm trong đuôi cửa W286 [17:35:51Z, 20:35:51Z); /tmp WIPE mới
  (birth /tmp 20:35:25,386Z = boot+18,4 s).
- Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile chỉ giữ boot hiện tại).
- Nhịp reboot: #100→#101 1h57m22s (7.042 s, đời #281); #101→boot hiện tại 3h01m16s
  (10.876 s).

## §3. Gate-check (trước MỖI lần ghi, `|| exit 1` thật sự, cùng lệnh ghi)

- Trước append GAP (20:36:59Z): lệnh ghi kèm
  `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
  — gate CLEAR, append chạy; script còn assert size/md5 aggregate-286 + GAP và 17 bullet
  (a)–(q) trước khi ghi. DECODE-287 CHƯA CHẠY lúc T01-287 nộp.
- Trước khi viết LIMITS này + paths + .done: kiểm lại cùng gate-check `|| exit 1` trong
  từng lệnh ghi (gate-check và ghi cùng một lệnh, bài học F-283-P2-1/F-284-P2).

## §4. Kiểm cuối trên đĩa (kiểm read-only sau lần sửa LIMITS cuối; .done tạo sau lần sửa này)

- GAP: 2.821.250 B / `016cacfa1f8da7ef02804b262433a908` / 4.054 dòng; §213 header dòng
  4033; verbatim 17/17 (§14.2-286) đã kiểm khớp từng dòng.
- Paths `phase9-round287-t01.txt`: 2 entry NUL-delimited (GAP + LIMITS này), chỉ file text.
- .done tên đúng `PHASE9_ROUND287_T01_LIMITS.md.done`, 0 B, tạo SAU lần sửa LIMITS cuối
  (xem mtime trong báo cáo T01-287).
- LIMITS này: size/mtime/md5 cuối kiểm trên đĩa — xem báo cáo T01-287 (không ghi md5 của
  chính file này trong file để tránh vòng tự tham chiếu; mọi số khác trong §4 đã kiểm
  trên đĩa sau lần sửa cuối).
