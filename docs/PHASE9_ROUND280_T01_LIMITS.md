# PHASE9_ROUND280_T01_LIMITS.md — T01 đợt 280: GAP §206 + survey boot hiện tại/#269/#270

Đợt 280 mở 23:35:51Z 11/12/2026 (06:35:51 +07 12/12); hạn cứng 02:35:51Z 12/12; FREEZE ~01:35:51Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## §1. Append GAP §206 — trích §14.2-279 bản parent, verbatim 17/17

- Aggregate-279 kiểm TRƯỚC khi trích: `docs/PHASE9_ROUND279_LIMITS.md` — 47.362 B / md5
  `dbf31c97d20903a6cc7614e9a9b56fcd` / 151 dòng (khớp brief/MEMORY từng số).
- §14.2 header dòng 132; 17 bullet (a)–(q) dòng 134–150; (q) parent-279 = 91 giao T01-280
  GAP §206 + survey boot. Trích bằng script đọc trực tiếp trên đĩa (assert size/md5 aggregate + GAP
  trước khi ghi), KHÔNG trích kit prep, KHÔNG tự phán đợt sạch/pre-fill.
- GAP sau append: 2.711.824 B / md5 `50a0b2f9e6b9bbb6a7d551fba854c016` / 3.886 dòng
  (trước: 2.695.230 B / `d4531a71efef47220f236912dbc0ac67` / 3.862 dòng — khớp §205 từng số);
  §206 header dòng 3864; diff trích VERBATIM-MATCH-17/17 (đọc lại 17 bullet từ GAP,
  so với aggregate dòng 134–150 từng dòng).
- Append 23:38:16Z 11/12, TRƯỚC cửa DECODE-280 (gate CLEAR lúc append — xem §3).
- §206 gồm thêm 4 bullet T01-280: Reboot sau khi parent đóng 279, Survey #269/#270/boot hiện tại,
  Đối chiếu neo 279, Nguồn của §206.

## §2. Survey boot hiện tại (sống, đo trực tiếp) + #269/#270 (hồ sơ)

### §2.1. Boot hiện tại (kế tiếp #270) — đo trực tiếp ~23:37–23:38Z 11/12

- btime 1797032105 = 2026-12-11 23:35:05Z; boot_id `5621a351-a246-4e1f-8f0a-1a7bbb9f6239`
  (`uptime -s` 2026-12-11 23:35:05, `/proc/sys/kernel/random/boot_id`, btime /proc/stat — khớp brief);
  kernel GIỮ 7.0.0-56-generic; uptime ~3 phút lúc đo; /tmp birth 23:35:22,253Z = boot+17,3 s (WIPE mới).
- dpkg.log: 521 dòng / 38.322 B / md5 `1e67507a6973b18d2798aaabec82342e` lúc 23:37:59Z và ĐANG TĂNG
  (462 dòng / 33.999 B lúc 23:37:35Z) — replay đang chạy, chưa xong lúc đo;
  ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-280 phán).
- cache /var/cache/apt 55 file .deb lúc đo (T01-279 đo 180 trên boot #269 — ghi nhận nguyên trạng,
  không suy nguyên nhân); `gst-inspect-1.0` KHÔNG CÓ lúc đo.
- Cờ POSTBOOT boot hiện tại: chưa kiểm thấy lúc đo (T56-280 phán).
- Boot hiện tại còn sống lúc đo cuối ~23:38Z. Đánh số suy ra #271 / reboot #90 theo chuỗi
  #270/#89 của (b)-279 — parent/T10-280 phán chính thức, T01-280 chỉ báo cáo sự kiện.

### §2.2. #270 — hồ sơ (đã chết; KHÔNG phán (m)/POSTBOOT FINAL — T2-280/T56-280 phán)

- btime 1797024897 = 21:34:57Z; boot_id `991811fd-7902-4bea-9a2d-07643f51ebdc` (parent (b)-279);
  kernel GIỮ 7.0.0-56-generic; chết 23:35:05Z; sống 7.208 s (2h00m08s).
- (g)-279 ghi POSTBOOT #270 = FAIL/STALL QUAN SÁT; (q)-279 giao T56-280 POSTBOOT #270 FINAL +
  T5-280 pin/Replay #269/#270 + T2-280 (m) #270 — nay #270 đã chết, các lane đó phán FINAL
  trên toàn bộ đời #270.

### §2.3. #269 — hồ sơ (đã chết; KHÔNG phán (m) FINAL — T2-280 phán)

- btime 1797021113 = 20:31:53Z; boot_id `1fec3d06-4dcc-441b-87ed-747bb9e39aec` (parent (b)-279);
  chết 21:34:57Z; sống 3.784 s (1h03m04s).
- (g)-279 ghi POSTBOOT #269 = PASS FINAL; (d)-279 ghi (m) #269 = 0 QUAN SÁT,
  T2-280 phán FINAL trên toàn bộ đời #269.

### §2.4. Reboot sau khi parent đóng 279 — BÁO CÁO SỰ KIỆN (parent/T10-280 phán THẬT/KHÔNG)

- #270 → boot hiện tại, btime 1797032105 = 23:35:05Z, boot_id `5621a351-…`; xảy ra SAU khi parent
  đóng đợt 279 (05:29 +07 12/12 = 22:29Z, aggregate mtime 22:29:46Z) và TRƯỚC khi đợt 280 mở
  (23:35:51Z, boot mới trước mở 46 s) — không đụng cửa đo nào của đợt 279;
  /tmp WIPE mới (birth /tmp 23:35:22,253Z = boot+17,3 s).
- Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile chỉ giữ boot hiện tại).
- Nhịp reboot: #88→#89 1h03m04s; #89→boot hiện tại 2h00m08s.

## §3. Gate-check (trước MỖI lần ghi, `|| exit 1` thật sự)

- Trước append GAP (23:38:16Z): lệnh ghi kèm `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
  — gate CLEAR, append chạy. DECODE-280 CHƯA CHẠY lúc T01-280 nộp.
- Trước khi viết LIMITS này + paths + .done: kiểm lại cùng gate-check `|| exit 1` trong từng lệnh ghi.

## §4. Đối chiếu neo 279 (đếm lại độc lập)

- Chạy mới đúng script đếm của chính parent `rr279-count.py`
  (`round279-parent-close-REAL-PARENT/`) — output IDENTICAL với `rr279-count.out` của parent
  (diff rỗng): r279 = 14/33/33/30; 111–279 = 1.909/5.626/5.020/4.801;
  204–279 = 972/3.698/3.441/3.394; 1–279 = 2.557/11.496/7.784/7.784 — KHỚP parent (c)-279/(q)-279
  từng số; (q) parent-279 = 91.

## §5. Kiểm cuối trên đĩa (kiểm read-only sau lần sửa LIMITS cuối; .done tạo sau lần sửa này)

- GAP: 2.711.824 B / `50a0b2f9e6b9bbb6a7d551fba854c016` / 3.886 dòng; §206 header dòng 3864;
  17 bullet verbatim khớp aggregate-279 dòng 134–150 (diff VERBATIM-MATCH-17/17).
- Paths `phase9-round280-t01.txt`: 2 entry NUL-delimited (GAP + LIMITS này), chỉ file text.
- .done tên đúng `PHASE9_ROUND280_T01_LIMITS.md.done`, 0 B, tạo SAU lần sửa LIMITS cuối
  (xem mtime trong báo cáo T01-280).
- LIMITS này: size/mtime/md5 cuối kiểm trên đĩa — xem báo cáo T01-280 (không ghi md5 của chính file này
  trong file để tránh vòng tự tham chiếu; mọi số khác trong §5 đã kiểm trên đĩa sau lần sửa cuối).
