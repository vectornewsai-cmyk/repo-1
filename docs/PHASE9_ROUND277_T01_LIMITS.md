# PHASE9_ROUND277_T01_LIMITS.md — T01 đợt 277: GAP §203 + survey boot hiện tại/#264

Đợt 277 mở 14:35:51Z 11/12/2026 (21:35:51 +07); hạn cứng 17:35:51Z; FREEZE ~16:35:51Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## §1. Append GAP §203 — trích §14.2-276 bản parent THẬT, verbatim 17/17

- Aggregate-276 kiểm TRƯỚC khi trích: `docs/PHASE9_ROUND276_LIMITS.md` — 47.614 B / md5
  `fea28d5373b8925bd2c127a7d9ef4c1e` / 148 dòng (khớp brief/MEMORY từng số).
- §14.2 header dòng 129; 17 bullet (a)–(q) dòng 131–147; trích bằng script đọc trực tiếp trên đĩa
  (assert size/md5 aggregate + GAP trước khi ghi), KHÔNG trích kit prep,
  KHÔNG tự phán đợt sạch/pre-fill.
- GAP sau append: 2.665.924 B / md5 `d04717ff03918c9c838468538aeeea00` / 3.814 dòng
  (trước: 2.648.153 B / `25d5b02448f8af4f655df25d398f630c` / 3.790 dòng — khớp §202 từng số);
  §203 header dòng 3792; diff trích VERBATIM-MATCH-17/17 (đọc lại 17 bullet từ GAP dòng 3794–3810,
  so với aggregate dòng 131–147 từng dòng).
- Append 14:37:32Z, TRƯỚC cửa DECODE-277 (gate CLEAR lúc append — xem §3).
- §203 gồm thêm 4 bullet T01-277: Reboot sau khi parent đóng 276, Survey #264/boot hiện tại,
  Đối chiếu neo 276, Nguồn của §203.

## §2. Survey boot hiện tại (sống, đo trực tiếp) + #264 (hồ sơ)

### §2.1. Boot hiện tại (kế tiếp #264) — đo trực tiếp ~14:37Z

- btime 1796999699 = 2026-12-11 14:34:59Z; boot_id `04d6cb04-1ded-4095-b59a-3db2c07b84c9`
  (`uptime -s` 2026-12-11 14:34:59, `/proc/sys/kernel/random/boot_id`, btime /proc/stat — khớp brief);
  kernel GIỮ 7.0.0-56-generic; uptime ~2 phút lúc đo.
- dpkg.log: mới 2 dòng / 94 B / md5 `bf3f7ac40dc9472f5dde0ec91ceb9276`, cả hai dòng
  `startup packages configure` lúc 14:35:46–47Z (boot+47–48 s) — replay CHƯA xong lúc đo;
  ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-277 phán).
- cache 214 file .deb; `gst-inspect-1.0` KHÔNG CÓ lúc đo.
- Cờ POSTBOOT boot hiện tại: chưa kiểm thấy lúc đo (T56-277 phán).
- Boot hiện tại còn sống lúc đo cuối ~14:37Z. Đánh số boot (#265?) và reboot (#84?) để parent/T10-277
  phán — T01-277 chỉ báo cáo sự kiện.

### §2.2. #264 — hồ sơ (đã chết; KHÔNG phán (m) FINAL — T2-277 phán)

- btime 13:10:24Z; boot_id `9ce9044c-dedf-496c-8736-857765cdcf67` (parent (b)-276);
  kernel GIỮ 7.0.0-56-generic; chết 14:34:59Z; sống 5.075 s (13:10:24Z → 14:34:59Z = 1h24m35s).
- (m) #264 chưa có phán QUAN SÁT/FINAL trong §14.2-276 (chỉ #263 = 0 QUAN SÁT — T2-277 phán FINAL
  trên toàn bộ đời #263 theo (d)/(q)-276); ENOSPC/POSTBOOT #264 để T2-277/T56-277 phán.

### §2.3. Reboot sau khi parent đóng 276 — BÁO CÁO SỰ KIỆN (parent/T10-277 phán THẬT/KHÔNG)

- #264 → boot hiện tại, btime 1796999699 = 14:34:59Z, boot_id `04d6cb04-…`; xảy ra SAU khi parent
  đóng đợt 276 (21:19 +07 = 14:19Z) và TRƯỚC khi đợt 277 mở (14:35:51Z) — không đụng cửa đo nào
  của đợt 276; /tmp WIPE mới (birth /tmp 14:35:22,353Z = boot+23,4 s).
- Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile chỉ giữ boot hiện tại).
- Nhịp reboot: #82→#83 1h39m58s; #83→boot hiện tại 1h24m35s.

## §3. Gate-check (trước MỖI lần ghi, `|| exit 1` thật sự)

- Trước append GAP (14:37:32Z): lệnh ghi kèm `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
  — gate CLEAR, append chạy. DECODE-277 CHƯA CHẠY lúc T01-277 nộp.
- Trước khi viết LIMITS này + paths + .done: kiểm lại cùng gate-check `|| exit 1` trong từng lệnh ghi.

## §4. Đối chiếu neo 276 (đếm lại độc lập)

- Chạy mới đúng script đếm của chính parent `rr276-count.py`
  (`round276-parent-close-REAL-PARENT/`) — output IDENTICAL với `rr276-count.out` của parent
  (diff rỗng): r276 = 14/33/33/30; 204–276 = 930/3.599/3.351/3.304;
  111–276 = 1.867/5.527/4.930/4.711; 1–276 = 2.515/11.397/7.694/7.694 — KHỚP parent (c)-276/(q)-276
  từng số; (q) parent-276 = 85.

## §5. Kiểm cuối trên đĩa (kiểm read-only sau lần sửa LIMITS cuối; .done tạo sau lần sửa này)

- GAP: 2.665.924 B / `d04717ff03918c9c838468538aeeea00` / 3.814 dòng; §203 header dòng 3792;
  17 bullet verbatim khớp aggregate-276 dòng 131–147 (diff VERBATIM-MATCH-17/17).
- Paths `phase9-round277-t01.txt`: 2 entry NUL-delimited (GAP + LIMITS này), chỉ file text.
- .done 0 B, tạo SAU lần sửa LIMITS cuối (xem mtime trong báo cáo T01-277).
- LIMITS này: size/mtime/md5 cuối kiểm trên đĩa — xem báo cáo T01-277 (không ghi md5 của chính file này
  trong file để tránh vòng tự tham chiếu; mọi số khác trong §5 đã kiểm trên đĩa sau lần sửa cuối).
