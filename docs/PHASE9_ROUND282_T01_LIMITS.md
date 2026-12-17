# PHASE9_ROUND282_T01_LIMITS.md — T01 đợt 282: GAP §208 (§14.2-281 chờ parent) + survey boot hiện tại/#273/#274

Đợt 282 mở 05:35:51Z 12/12/2026 (12:35:51 +07 12/12); hạn cứng 08:35:51Z; FREEZE ~07:35:51Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## §1. Append GAP §208 — §14.2-281 còn TRỐNG, chờ parent (KHÔNG tự viết quyết định parent)

- Aggregate-281 kiểm TRƯỚC khi ghi: `docs/PHASE9_ROUND281_LIMITS.md` — 35.454 B / md5
  `18bfb3bbc5b4b453dd9c4326472ee3af` / 133 dòng, mtime 04:12:44Z 12/12 (T10-281 đóng trước FREEZE-281,
  13/13 luồng đủ 3 cờ trước FREEZE theo aggregate).
- §14.2 header dòng 132; phần sau header TRỐNG — không có bullet quyết định parent nào để chép verbatim.
  §14.1 (a)–(q) chỉ là đề xuất của T10-281, KHÔNG phải quyết định parent. T01-282 KHÔNG điền §14.2-281,
  KHÔNG tự phán verdict/reboot/(q)/DECODE/W1 FINAL cho đợt 281.
- §208 đã append 05:37:14Z 12/12, TRƯỚC cửa DECODE-282 (gate CLEAR lúc append — xem §3), ghi rõ
  §14.2-281 chờ parent + survey boot; sau khi parent đóng 281 cần bổ sung verbatim §14.2-281 vào GAP
  (lane T01 đợt sau hoặc parent chỉ định).
- GAP sau append: 2.733.250 B / md5 `994a958e4751260a2079dadb83a2d03b` / 3.917 dòng
  (trước: 2.728.487 B / `779b20fdb98ea07cb53ae1c89553714d` / 3.910 dòng — khớp §207 từng số);
  §208 header dòng 3912, 4 bullet dòng 3914–3917.

## §2. Survey boot hiện tại (sống, đo trực tiếp) + #273/#274 (hồ sơ)

### §2.1. Boot hiện tại (khả năng #275) — đo trực tiếp 05:36:52Z và 05:36:56Z 12/12

- btime 1797053443 = 2026-12-12 05:30:43Z; boot_id `7b13ed33-1a54-44d1-8d40-53171bbbfcc9`
  (`uptime -s`, `/proc/sys/kernel/random/boot_id`, btime /proc/stat — khớp brief);
  kernel GIỮ 7.0.0-56-generic; uptime ~6 phút lúc đo; /tmp birth 05:31:01,276Z = boot+18,3 s (WIPE mới).
- dpkg.log: 2 dòng / 94 B / md5 `7de6bb854bf26c6ac89241d856e3a34e` ở cả hai lần đo cách nhau 4 s
  (không tăng giữa hai lần đo) — ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-282 phán).
- cache /var/cache/apt/archives 0 file .deb; `gst-inspect-1.0` KHÔNG CÓ lúc đo.
- Cờ POSTBOOT boot hiện tại: chưa kiểm thấy lúc đo (T56-282 phán).
- Boot hiện tại còn sống lúc đo cuối 05:36:56Z. Đánh số suy ra #275 / reboot #94 theo chuỗi
  #274/#93 khả năng của §14.1-281 — parent/T10-282 phán chính thức, T01-282 chỉ báo cáo sự kiện.

### §2.2. #274 — hồ sơ (đã chết; KHÔNG phán (m)/POSTBOOT FINAL — T2-282/T56-282 phán)

- btime 1797045106 = 03:11:46Z; boot_id `7b3f9312-19cc-42e9-8785-934d0c16a00c` (§14.1 (b)-281);
  chết 05:30:43Z (btime boot hiện tại); sống 8.337 s (2h18m57s).
- §14.1-281 đề xuất POSTBOOT #274 = PASS QUAN SÁT lúc T56-281 nộp → T56-282 phán FINAL;
  (m) #274 giao T2-282; ENOSPC #274 = 0 (3/3) theo T9-281, chờ xác nhận.

### §2.3. #273 — hồ sơ (đã chết; KHÔNG phán (m)/POSTBOOT FINAL — T2-282/T56-282 phán)

- btime 1797042906 = 02:35:06Z; boot_id `af33f0dc-9e15-49fc-b835-2fa70720de9f`;
  chết 03:11:46Z (reboot giữa cửa DECODE-281); sống 2.200 s (36m40s).
- §14.1-281 đề xuất POSTBOOT #273 = PASS FINAL (caveat không poll0 trực tiếp);
  (m) #273 = 0 quan sát lúc T2-281 nộp → T2-282 phán FINAL trên toàn bộ đời #273.

### §2.4. Reboot sau khi T10-281 đóng — BÁO CÁO SỰ KIỆN (parent/T10-282 phán THẬT/KHÔNG)

- #274 → boot hiện tại, btime 1797053443 = 05:30:43Z, boot_id `7b13ed33-…`; xảy ra SAU khi
  T10-281 đóng (aggregate mtime 04:12:44Z) và sau FREEZE-281 (~04:35:51Z), nhưng TRƯỚC hạn cứng
  đợt 281 / lúc đợt 282 mở (05:35:51Z) 5m08s — nằm trong đuôi cửa W281 [02:35:51Z, 05:35:51Z);
  /tmp WIPE mới (birth /tmp 05:31:01,276Z = boot+18,3 s).
- Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile chỉ giữ boot hiện tại).
- Nhịp reboot khả năng: #92→#93 36m40s; #93→boot hiện tại 2h18m57s.

## §3. Gate-check (trước MỖI lần ghi, `|| exit 1` thật sự)

- Trước append GAP (05:37:14Z): lệnh ghi kèm `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
  — gate CLEAR, append chạy; script còn assert aggregate-281 size/md5/133 dòng + §14.2 trống +
  GAP size/md5 trước khi ghi (nếu §14.2 đã điền thì abort, không append bản chờ).
  DECODE-282 CHƯA CHẠY lúc T01-282 nộp.
- Trước khi viết LIMITS này + paths + .done: kiểm lại cùng gate-check `|| exit 1` trong từng lệnh ghi.

## §4. Kiểm cuối trên đĩa (kiểm read-only sau lần sửa LIMITS cuối; .done tạo sau lần sửa này)

- GAP: 2.733.250 B / `994a958e4751260a2079dadb83a2d03b` / 3.917 dòng; §208 header dòng 3912.
- Paths `phase9-round282-t01.txt`: 2 entry NUL-delimited (GAP + LIMITS này), chỉ file text.
- .done tên đúng `PHASE9_ROUND282_T01_LIMITS.md.done`, 0 B, tạo SAU lần sửa LIMITS cuối
  (xem mtime trong báo cáo T01-282).
- LIMITS này: size/mtime/md5 cuối kiểm trên đĩa — xem báo cáo T01-282 (không ghi md5 của chính file này
  trong file để tránh vòng tự tham chiếu; mọi số khác trong §4 đã kiểm trên đĩa sau lần sửa cuối).
