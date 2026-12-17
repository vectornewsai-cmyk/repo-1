# PHASE9_ROUND286_T01_LIMITS.md — T01 đợt 286: GAP §212 (§14.2-285 verbatim) + survey boot hiện tại/#281

Đợt 286 mở 17:35:51Z 12/12/2026 (00:35:51 +07 13/12); hạn cứng 20:35:51Z; FREEZE 19:35:51Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## §1. Append GAP §212 — verbatim §14.2-285

- Đọc docs/PHASE9_ROUND285_LIMITS.md §2 (T01-285: GAP §211, GAP sau append
  2.789.427 B / `42b00551`, 4.008 dòng) + §14.2 (g) ("GAP §211 đã append verbatim
  §14.2-284 (2.789.427 B / `42b00551`, 4.008 dòng)") và (q) ("T01-286: GAP §212
  (§14.2-285 verbatim) + survey boot") trước khi ghi.
- Aggregate-285 kiểm TRƯỚC khi ghi (assert trong script append):
  `docs/PHASE9_ROUND285_LIMITS.md` — 43.298 B / md5 `e191a4d73572934f3b1ce002b0510caf`
  / 141 dòng, mtime 16:17:01Z 12/12; §14.2 header dòng 123, 17 bullet (a)–(q) dòng
  125–141.
- GAP trước append (assert): 2.789.427 B / md5 `42b00551e65e3270164de3f035dfd627` /
  4.008 dòng — khớp §2/§14.2 (g)-285 từng số.
- Append 17:37:36Z 12/12, TRƯỚC cửa DECODE-286 (gate CLEAR lúc append — xem §3), bằng
  script đọc trực tiếp trên đĩa (assert size/md5 aggregate + GAP và đúng 17 bullet
  (a)–(q) trước khi ghi): GAP §212 đợt 285 — verbatim 17/17 bullet §14.2-285 + bullet
  reboot/survey boot + bullet nguồn. Sau append sửa 1 dòng trống thừa trước header
  §212 cho khớp tiền lệ §211 (gate-check `|| exit 1` cùng lệnh, assert md5 trước sửa;
  verbatim kiểm lại sau sửa vẫn 17/17).
- Kiểm lại sau append: 17/17 bullet (a)–(q) khớp verbatim từng dòng trong GAP (so sánh
  trực tiếp segment §212 với dòng 125–141 của aggregate, từng bullet True).
- GAP sau append: 2.805.555 B / md5 `04bbadab15208c9f73f1d59a1864a1b4` / 4.031 dòng;
  header §212 dòng 4010.

## §2. Survey boot hiện tại (sống, đo trực tiếp) + #281 (hồ sơ)

### §2.1. Boot hiện tại (khả năng #282) — đo trực tiếp 17:37:31Z–17:37:36Z 12/12

- btime 1797096831 = 2026-12-12 17:33:51Z; boot_id `192c7eb0-a3a7-4c87-9c7a-da60deec0860`
  (`uptime -s`, `/proc/sys/kernel/random/boot_id`, btime /proc/stat — khớp brief);
  kernel GIỮ 7.0.0-56-generic; /tmp birth 17:34:08,886Z = boot+17,9 s (WIPE mới).
- dpkg.log: 2 dòng / 94 B / md5 `f172a5b3599e90abf895a1ff24fe9724`, không đổi giữa hai
  lần đo 17:37:31Z và 17:37:36Z — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT
  (T56-286 phán).
- cache /var/cache/apt/archives 0 file .deb; `gst-inspect-1.0` KHÔNG CÓ lúc đo.
- Cờ POSTBOOT boot hiện tại: chưa kiểm thấy lúc đo (T56-286 phán).
- Boot hiện tại còn sống lúc đo cuối 17:37:36Z (kiểm lại 17:37:42Z: uptime -s vẫn
  17:33:51Z, boot_id không đổi). Đánh số suy ra #282 / reboot #101 theo chuỗi #281/#100
  của (b)-285 — parent/T10-286 phán chính thức, T01-286 chỉ báo cáo sự kiện.

### §2.2. #281 — hồ sơ (đã chết; KHÔNG phán (m)/POSTBOOT FINAL — T2-286/T56-286 phán)

- btime 1797089789 = 15:36:29Z; boot_id `8f7fdd54-5585-4ae5-a80b-2292bd30a20b` ((b)-285);
  chết 17:33:51Z (btime boot hiện tại); sống 7.042 s (1h57m22s).
- (g)-285: POSTBOOT #281 = CHƯA PASS / STALL quan sát (dpkg 2/gst 0/cache 0,
  STALL-OBSERVED 15:51:58Z) → T56-286 phán FINAL; (d)-285: (m) #280 giao T2-286 phán
  FINAL, #281 chưa phán; (e)-285: ENOSPC #281 chưa có driver.

### §2.3. Reboot sau khi parent đóng 285 — BÁO CÁO SỰ KIỆN (parent/T10-286 phán THẬT/KHÔNG)

- #281 → boot hiện tại, btime 1797096831 = 17:33:51Z, boot_id `192c7eb0-…`; xảy ra SAU
  khi parent đóng 285 (aggregate mtime 16:17:01Z) và 120 s TRƯỚC hạn cứng đợt 285 / lúc
  đợt 286 mở (17:35:51Z) — nằm trong đuôi cửa W285 [14:35:51Z, 17:35:51Z); /tmp WIPE mới
  (birth /tmp 17:34:08,886Z = boot+17,9 s).
- Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile chỉ giữ boot hiện tại).
- Nhịp reboot: #99→#100 1h01m22s (3.682 s, đời #280); #100→boot hiện tại 1h57m22s
  (7.042 s).

## §3. Gate-check (trước MỖI lần ghi, `|| exit 1` thật sự, cùng lệnh ghi)

- Trước append GAP (17:37:36Z): lệnh ghi kèm
  `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
  — gate CLEAR, append chạy; script còn assert size/md5 aggregate-285 + GAP và 17 bullet
  (a)–(q) trước khi ghi. Sửa dòng trống thừa sau append cũng cùng gate-check. DECODE-286
  CHƯA CHẠY lúc T01-286 nộp.
- Trước khi viết LIMITS này + paths + .done: kiểm lại cùng gate-check `|| exit 1` trong
  từng lệnh ghi (gate-check và ghi cùng một lệnh, bài học F-283-P2-1/F-284-P2).

## §4. Kiểm cuối trên đĩa (kiểm read-only sau lần sửa LIMITS cuối; .done tạo sau lần sửa này)

- GAP: 2.805.555 B / `04bbadab15208c9f73f1d59a1864a1b4` / 4.031 dòng; §212 header dòng
  4010; verbatim 17/17 (§14.2-285) đã kiểm khớp từng dòng.
- Paths `phase9-round286-t01.txt`: 2 entry NUL-delimited (GAP + LIMITS này), chỉ file text.
- .done tên đúng `PHASE9_ROUND286_T01_LIMITS.md.done`, 0 B, tạo SAU lần sửa LIMITS cuối
  (xem mtime trong báo cáo T01-286).
- LIMITS này: size/mtime/md5 cuối kiểm trên đĩa — xem báo cáo T01-286 (không ghi md5 của
  chính file này trong file để tránh vòng tự tham chiếu; mọi số khác trong §4 đã kiểm
  trên đĩa sau lần sửa cuối).
