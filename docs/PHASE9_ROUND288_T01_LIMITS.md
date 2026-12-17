# PHASE9_ROUND288_T01_LIMITS.md — T01 đợt 288: GAP §214 (§14.2-287 verbatim) + survey boot hiện tại/#284

Đợt 288 mở 23:35:51Z 12/12/2026 (06:35:51 +07 13/12); FREEZE 01:35Z 13/12; hạn cứng 02:35Z 13/12.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## §1. Append GAP §214 — verbatim §14.2-287

- Đọc docs/PHASE9_ROUND287_LIMITS.md §2 (T01-287: GAP §213, GAP sau append
  2.821.250 B / `016cacfa`, 4.054 dòng) + §14.2 (g) ("GAP §213 đã append
  (T01, 20:36:59Z) — GAP 2.821.250 B / 016cacfa, 4.054 dòng, §213 header dòng
  4033, verbatim 17/17") và (q) ("T01-288: GAP §214 (§14.2-287 verbatim) +
  survey boot") trước khi ghi.
- Aggregate-287 kiểm TRƯỚC khi ghi (assert trong script append):
  `docs/PHASE9_ROUND287_LIMITS.md` — 43.164 B / md5 `7d892b2b49ec05bc8c9c448a12ae886e`
  / 141 dòng, mtime 22:18:55Z 12/12; §14.2 header dòng 123, 17 bullet (a)–(q) dòng
  125–141.
- GAP trước append (assert): 2.821.250 B / md5 `016cacfa1f8da7ef02804b262433a908` /
  4.054 dòng — khớp §2/§14.2 (g)-287 từng số.
- Append 23:37:27Z 12/12, TRƯỚC cửa DECODE-288 (gate CLEAR lúc append — xem §3), bằng
  script đọc trực tiếp trên đĩa (assert size/md5 aggregate + GAP và đúng 17 bullet
  (a)–(q) trước khi ghi): GAP §214 đợt 287 — verbatim 17/17 bullet §14.2-287 + bullet
  reboot/survey boot + bullet nguồn.
- Kiểm lại sau append: 17/17 bullet (a)–(q) khớp verbatim từng dòng trong GAP (so sánh
  trực tiếp segment §214 dòng 4058–4074 với dòng 125–141 của aggregate, verbatim
  True 17/17; lần in đầu trong script append lệch chỉ số 1 dòng, kiểm lại read-only
  ngay sau đó khớp 17/17).
- GAP sau append: 2.836.628 B / md5 `35d44631084040eca1f38fad6eda18de` / 4.077 dòng;
  header §214 dòng 4056.

## §2. Survey boot hiện tại (sống, đo trực tiếp) + #284 (hồ sơ)

### §2.1. Boot hiện tại (khả năng #285) — đo trực tiếp 23:37:01Z–23:37:33Z 12/12

- btime 1797118467 = 2026-12-12 23:34:27Z; boot_id `2111f9e5-5dac-460f-86ab-2495887b8207`
  (`uptime -s`, `/proc/sys/kernel/random/boot_id`, btime /proc/stat — khớp brief
  23:34:27Z / `2111f9e5`); kernel GIỮ 7.0.0-56-generic; /tmp mtime 23:35:46,487Z
  (WIPE mới).
- dpkg.log: 2 dòng / 94 B / md5 `74ed8e1dd0e4fe6aa143ff12a773d0ce` (mtime 23:35:42Z),
  không đổi giữa các lần đo 23:37:14Z và 23:37:33Z — ghi nhận nguyên trạng, KHÔNG phán
  replay/POSTBOOT (T56-288 phán).
- cache /var/cache/apt/archives 56 file .deb lúc đo; `gst-inspect-1.0` KHÔNG CÓ lúc đo.
- Cờ POSTBOOT boot hiện tại: chưa kiểm thấy lúc đo (T56-288 phán).
- Boot hiện tại còn sống lúc đo cuối 23:37:33Z (uptime -s vẫn 23:34:27Z, boot_id
  không đổi). Đánh số suy ra #285 / reboot #104 theo chuỗi #284/#103 của (b)-287 —
  parent/T10-288 phán chính thức, T01-288 chỉ báo cáo sự kiện.

### §2.2. #284 — hồ sơ (đã chết; KHÔNG phán (m)/POSTBOOT FINAL — T2-288/T56-288 phán)

- btime 21:29:25Z; boot_id `2e3fa8ba-2b54-4baa-b8fe-942d0ffdd938` ((b)-287);
  chết 23:34:27Z (btime boot hiện tại); sống 7.502 s (2h05m02s).
- (g)-287: POSTBOOT #284 = CHƯA PASS / replay dở dang (dpkg 419/gst 2)
  → T56-288 phán FINAL; (d)-287 giao (m) #283 FINAL cho T2-288 khi #283 đã chết
  21:29:25Z.

### §2.3. Reboot sau khi parent đóng 287 — BÁO CÁO SỰ KIỆN (parent/T10-288 phán THẬT/KHÔNG)

- #284 → boot hiện tại, btime 1797118467 = 23:34:27Z, boot_id `2111f9e5-…`; xảy ra SAU
  khi parent đóng 287 (aggregate mtime 22:18:55Z) và 84 s TRƯỚC lúc đợt 288 mở
  (23:35:51Z) — nằm trong đuôi cửa W287 [20:35:51Z, 23:35:51Z); /tmp WIPE mới
  (mtime /tmp 23:35:46,487Z).
- Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile chỉ giữ boot hiện tại).
- Nhịp reboot: #102→#103 54m18s (3.258 s, đời #283); #103→boot hiện tại 2h05m02s
  (7.502 s, đời #284).

## §3. Gate-check (trước MỖI lần ghi, `|| exit 1` thật sự, cùng lệnh ghi)

- Trước append GAP (23:37:27Z): lệnh ghi kèm
  `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
  — gate CLEAR, append chạy; script còn assert size/md5 aggregate-287 + GAP và 17 bullet
  (a)–(q) trước khi ghi. DECODE-288 CHƯA CHẠY lúc T01-288 nộp.
- Trước khi viết LIMITS này + paths + .done: kiểm lại cùng gate-check `|| exit 1` trong
  từng lệnh ghi (gate-check và ghi cùng một lệnh, bài học F-283-P2-1/F-284-P2).

## §4. Kiểm cuối trên đĩa (kiểm read-only sau lần sửa LIMITS cuối; .done tạo sau lần sửa này)

- GAP: 2.836.628 B / `35d44631084040eca1f38fad6eda18de` / 4.077 dòng; §214 header dòng
  4056; verbatim 17/17 (§14.2-287) đã kiểm khớp từng dòng.
- Paths `phase9-round288-t01.txt`: 2 entry NUL-delimited (GAP + LIMITS này), chỉ file text.
- .done tên đúng `PHASE9_ROUND288_T01_LIMITS.md.done`, 0 B, tạo SAU lần sửa LIMITS cuối
  (xem mtime trong báo cáo T01-288).
- LIMITS này: size/mtime/md5 cuối kiểm trên đĩa — xem báo cáo T01-288 (không ghi md5 của
  chính file này trong file để tránh vòng tự tham chiếu; mọi số khác trong §4 đã kiểm
  trên đĩa sau lần sửa cuối).
