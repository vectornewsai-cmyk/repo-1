# PHASE9_ROUND281_T01_LIMITS.md — T01 đợt 281: GAP §207 + survey boot hiện tại/#271/#272

Đợt 281 mở 02:35:51Z 12/12/2026 (09:35:51 +07 12/12); hạn cứng 05:35:51Z; FREEZE ~04:35:51Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## §1. Append GAP §207 — trích §14.2-280 bản parent, verbatim 17/17

- Aggregate-280 kiểm TRƯỚC khi trích: `docs/PHASE9_ROUND280_LIMITS.md` — 47.391 B / md5
  `b9d99d1a02d6840a579ae2e291f09686` / 150 dòng (khớp brief từng số).
- §14.2 header dòng 132; 17 bullet (a)–(q) dòng 134–150; (q) parent-280 = 93 giao T01-281
  GAP §207 + survey boot. Trích bằng script đọc trực tiếp trên đĩa (assert size/md5 aggregate + GAP
  trước khi ghi), KHÔNG trích kit prep, KHÔNG tự phán đợt sạch/pre-fill.
- GAP sau append: 2.728.487 B / md5 `779b20fdb98ea07cb53ae1c89553714d` / 3.910 dòng
  (trước: 2.711.824 B / `50a0b2f9e6b9bbb6a7d551fba854c016` / 3.886 dòng — khớp §206 từng số);
  §207 header dòng 3888; diff trích VERBATIM-MATCH-17/17 (đọc lại 17 bullet từ GAP dòng 3890–3906,
  so với aggregate dòng 134–150 từng dòng).
- Append 02:37:10Z 12/12, TRƯỚC cửa DECODE-281 (gate CLEAR lúc append — xem §3).
- §207 gồm thêm 4 bullet T01-281: Reboot sau khi parent đóng 280, Survey #271/#272/boot hiện tại,
  Đối chiếu neo 280, Nguồn của §207.

## §2. Survey boot hiện tại (sống, đo trực tiếp) + #271/#272 (hồ sơ)

### §2.1. Boot hiện tại (kế tiếp #272) — đo trực tiếp ~02:36Z 12/12

- btime 1797042906 = 2026-12-12 02:35:06Z; boot_id `af33f0dc-9e15-49fc-b835-2fa70720de9f`
  (`uptime -s` 2026-12-12 02:35:06, `/proc/sys/kernel/random/boot_id`, btime /proc/stat — khớp brief);
  kernel GIỮ 7.0.0-56-generic; uptime ~1–2 phút lúc đo; /tmp birth 02:35:23,796Z = boot+17,8 s (WIPE mới).
- dpkg.log: 265 dòng / 19.425 B / md5 `2fd3839c6fce063121ed86a989f59efa` lúc 02:36:44Z →
  292 dòng / 21.323 B / md5 `e9549741dbb38b6de3698ff78fd61a8f` lúc 02:36:48Z và ĐANG TĂNG —
  replay đang chạy, chưa xong lúc đo; ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-281 phán).
- cache /var/cache/apt/archives 30 → 33 file .deb giữa hai lần đo; `gst-inspect-1.0` KHÔNG CÓ lúc đo.
- Cờ POSTBOOT boot hiện tại: chưa kiểm thấy lúc đo (T56-281 phán).
- Boot hiện tại còn sống lúc đo cuối ~02:36Z. Đánh số suy ra #273 / reboot #92 theo chuỗi
  #272/#91 của (b)-280 — parent/T10-281 phán chính thức, T01-281 chỉ báo cáo sự kiện.

### §2.2. #272 — hồ sơ (đã chết; KHÔNG phán (m)/POSTBOOT FINAL — T2-281/T56-281 phán)

- btime 1797036701 = 00:51:41Z; boot_id `75f3a05a-3cde-419f-9dab-52b74b9ce455` (parent (b)-280);
  kernel GIỮ 7.0.0-56-generic; chết 02:35:06Z; sống 6.205 s (1h43m25s).
- (d)-280: (m) #272 thuộc T2-281; (e)-280: ENOSPC #272 = 0 (2/3, điểm close chờ T9-281);
  (q)-280 giao T5-281 pin/Replay #271/#272 + T56-281 POSTBOOT #272 quan sát + watcher gen 39 —
  nay #272 đã chết, các lane đó phán trên toàn bộ đời #272.

### §2.3. #271 — hồ sơ (đã chết; KHÔNG phán (m)/POSTBOOT FINAL — T2-281/T56-281 phán)

- btime 1797032105 = 23:35:05Z 11/12; boot_id `5621a351-a246-4e1f-8f0a-1a7bbb9f6239` (parent (b)-280);
  chết 00:51:41Z; sống 4.596 s (1h16m36s).
- (d)-280 ghi (m) #271 = 0 QUAN SÁT → T2-281 phán FINAL trên toàn bộ đời #271;
  (g)-280 ghi POSTBOOT #271 = PASS QUAN SÁT → T56-281 phán FINAL.

### §2.4. Reboot sau khi parent đóng 280 — BÁO CÁO SỰ KIỆN (parent/T10-281 phán THẬT/KHÔNG)

- #272 → boot hiện tại, btime 1797042906 = 02:35:06Z, boot_id `af33f0dc-…`; xảy ra SAU khi parent
  đóng đợt 280 (08:26 +07 12/12 = 01:26Z, aggregate mtime 01:26:42Z) và TRƯỚC khi đợt 281 mở
  (02:35:51Z, boot mới trước mở 45 s) — không đụng cửa đo nào của đợt 280;
  /tmp WIPE mới (birth /tmp 02:35:23,796Z = boot+17,8 s).
- Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile chỉ giữ boot hiện tại).
- Nhịp reboot: #90→#91 1h16m36s; #91→boot hiện tại 1h43m25s.

## §3. Gate-check (trước MỖI lần ghi, `|| exit 1` thật sự)

- Trước append GAP (02:37:10Z): lệnh ghi kèm `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
  — gate CLEAR, append chạy. DECODE-281 CHƯA CHẠY lúc T01-281 nộp.
- Trước khi viết LIMITS này + paths + .done: kiểm lại cùng gate-check `|| exit 1` trong từng lệnh ghi.

## §4. Đối chiếu neo 280 (đếm lại độc lập)

- Chạy mới đúng script đếm của chính parent `rr280-count.py`
  (`round280-parent-close-REAL-PARENT/`) — output IDENTICAL với `rr280-count.out` của parent
  (diff rỗng): r280 = 14/33/33/30; 111–280 = 1.923/5.659/5.050/4.831;
  204–280 = 986/3.731/3.471/3.424; 1–280 = 2.571/11.529/7.814/7.814 — KHỚP parent (c)-280/(q)-280
  từng số; (q) parent-280 = 93.

## §5. Kiểm cuối trên đĩa (kiểm read-only sau lần sửa LIMITS cuối; .done tạo sau lần sửa này)

- GAP: 2.728.487 B / `779b20fdb98ea07cb53ae1c89553714d` / 3.910 dòng; §207 header dòng 3888;
  17 bullet verbatim khớp aggregate-280 dòng 134–150 (diff VERBATIM-MATCH-17/17).
- Paths `phase9-round281-t01.txt`: 2 entry NUL-delimited (GAP + LIMITS này), chỉ file text.
- .done tên đúng `PHASE9_ROUND281_T01_LIMITS.md.done`, 0 B, tạo SAU lần sửa LIMITS cuối
  (xem mtime trong báo cáo T01-281).
- LIMITS này: size/mtime/md5 cuối kiểm trên đĩa — xem báo cáo T01-281 (không ghi md5 của chính file này
  trong file để tránh vòng tự tham chiếu; mọi số khác trong §5 đã kiểm trên đĩa sau lần sửa cuối).
