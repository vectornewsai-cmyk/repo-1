# PHASE9_ROUND278_T01_LIMITS.md — T01 đợt 278: GAP §204 + survey boot hiện tại/#266

Đợt 278 mở 17:35:51Z 11/12/2026 (00:35:51 +07 12/12); hạn cứng 20:35:51Z; FREEZE ~19:35:51Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## §1. Append GAP §204 — trích §14.2-277 bản parent, verbatim 17/17

- Aggregate-277 kiểm TRƯỚC khi trích: `docs/PHASE9_ROUND277_LIMITS.md` — 45.347 B / md5
  `f440b31ed67c9570e82972778ce82a0c` / 152 dòng (khớp brief/MEMORY từng số).
- §14.2 header dòng 133; 17 bullet (a)–(q) dòng 135–151; (g) ghi GAP §203 đã append verbatim 17/17
  (2.665.924 B / `d04717ff` / 3.814 dòng — kiểm trên đĩa khớp), (q) parent-277 = 87 giao T01-278
  GAP §204 + survey boot. Trích bằng script đọc trực tiếp trên đĩa (assert size/md5 aggregate + GAP
  trước khi ghi), KHÔNG trích kit prep, KHÔNG tự phán đợt sạch/pre-fill.
- GAP sau append: 2.678.839 B / md5 `d55add270aafa1b7677f2c93dc4f6484` / 3.838 dòng
  (trước: 2.665.924 B / `d04717ff03918c9c838468538aeeea00` / 3.814 dòng — khớp §203 từng số);
  §204 header dòng 3816; diff trích VERBATIM-MATCH-17/17 (đọc lại 17 bullet từ GAP dòng 3818–3834,
  so với aggregate dòng 135–151 từng dòng).
- Append 17:37:53Z, TRƯỚC cửa DECODE-278 (gate CLEAR lúc append — xem §3).
- §204 gồm thêm 4 bullet T01-278: Reboot sau khi parent đóng 277, Survey #266/boot hiện tại,
  Đối chiếu neo 277, Nguồn của §204.

## §2. Survey boot hiện tại (sống, đo trực tiếp) + #266 (hồ sơ)

### §2.1. Boot hiện tại (kế tiếp #266) — đo trực tiếp ~17:37Z

- btime 1797010343 = 2026-12-11 17:32:23Z; boot_id `e5d35a51-1acd-4b96-956c-f88ba71f604b`
  (`uptime -s` 2026-12-11 17:32:23, `/proc/sys/kernel/random/boot_id`, btime /proc/stat — khớp brief);
  kernel GIỮ 7.0.0-56-generic; uptime ~5 phút lúc đo.
- dpkg.log: mới 2 dòng / 94 B / md5 `ce72da6b023d4f90c49ac4ddefaafe2b`, cả hai dòng
  `startup packages configure` lúc 17:35:41Z (boot+198 s) — replay CHƯA xong lúc đo;
  ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-278 phán).
- cache /var/cache/apt 0 file .deb lúc đo (T01-277 đo 214 trên boot #265 — ghi nhận nguyên trạng,
  không suy nguyên nhân); `gst-inspect-1.0` KHÔNG CÓ lúc đo.
- Cờ POSTBOOT boot hiện tại: chưa kiểm thấy lúc đo (T56-278 phán).
- Boot hiện tại còn sống lúc đo cuối ~17:37Z. Đánh số suy ra #267 / reboot #86 theo chuỗi
  #266/#85 của (b)-277 — parent/T10-278 phán chính thức, T01-278 chỉ báo cáo sự kiện.

### §2.2. #266 — hồ sơ (đã chết; KHÔNG phán (m) FINAL — T2-278 phán)

- btime 1797001856 = 15:10:56Z; boot_id `79f32260-32b3-4ff2-966d-f67166648a1d` (parent (b)-277);
  kernel GIỮ 7.0.0-56-generic; chết 17:32:23Z; sống 8.487 s (15:10:56Z → 17:32:23Z = 2h21m27s).
- (g)-277 ghi POSTBOOT #266 = PASS QUAN SÁT; (d)-277 giao T2-278 phán (m) #265 FINAL + #266,
  (q)-277 giao T56-278 POSTBOOT #266 FINAL khi đã chết — nay #266 đã chết, hai lane đó phán.

### §2.3. Reboot sau khi parent đóng 277 — BÁO CÁO SỰ KIỆN (parent/T10-278 phán THẬT/KHÔNG)

- #266 → boot hiện tại, btime 1797010343 = 17:32:23Z, boot_id `e5d35a51-…`; xảy ra SAU khi parent
  đóng đợt 277 (23:40 +07 = 16:40Z, aggregate mtime 16:40:09Z) và TRƯỚC khi đợt 278 mở
  (17:35:51Z, boot mới trước mở 3m28s) — không đụng cửa đo nào của đợt 277;
  /tmp WIPE mới (birth /tmp 17:32:40,372Z = boot+17,4 s).
- Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile chỉ giữ boot hiện tại).
- Nhịp reboot: #84→#85 35m57s; #85→boot hiện tại 2h21m27s.

## §3. Gate-check (trước MỖI lần ghi, `|| exit 1` thật sự)

- Trước append GAP (17:37:53Z): lệnh ghi kèm `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
  — gate CLEAR, append chạy. DECODE-278 CHƯA CHẠY lúc T01-278 nộp.
- Trước khi viết LIMITS này + paths + .done: kiểm lại cùng gate-check `|| exit 1` trong từng lệnh ghi.

## §4. Đối chiếu neo 277 (đếm lại độc lập)

- Chạy mới đúng script đếm của chính parent `rr277-count.py`
  (`round277-parent-close-REAL-PARENT/`) — output IDENTICAL với `rr277-count.out` của parent
  (diff rỗng): r277 = 14/33/33/30; 111–277 = 1.881/5.560/4.960/4.741;
  204–277 = 944/3.632/3.381/3.334; 1–277 = 2.529/11.430/7.724/7.724 — KHỚP parent (c)-277/(q)-277
  từng số; (q) parent-277 = 87.

## §5. Kiểm cuối trên đĩa (kiểm read-only sau lần sửa LIMITS cuối; .done tạo sau lần sửa này)

- GAP: 2.678.839 B / `d55add270aafa1b7677f2c93dc4f6484` / 3.838 dòng; §204 header dòng 3816;
  17 bullet verbatim khớp aggregate-277 dòng 135–151 (diff VERBATIM-MATCH-17/17).
- Paths `phase9-round278-t01.txt`: 2 entry NUL-delimited (GAP + LIMITS này), chỉ file text.
- .done 0 B, tạo SAU lần sửa LIMITS cuối (xem mtime trong báo cáo T01-278).
- LIMITS này: size/mtime/md5 cuối kiểm trên đĩa — xem báo cáo T01-278 (không ghi md5 của chính file này
  trong file để tránh vòng tự tham chiếu; mọi số khác trong §5 đã kiểm trên đĩa sau lần sửa cuối).
