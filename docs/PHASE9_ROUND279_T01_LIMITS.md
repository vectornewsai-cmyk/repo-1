# PHASE9_ROUND279_T01_LIMITS.md — T01 đợt 279: GAP §205 + survey boot hiện tại/#267/#268

Đợt 279 mở 20:35:51Z 11/12/2026 (03:35:51 +07 12/12); hạn cứng 23:35:51Z; FREEZE ~22:35:51Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG binary.

## §1. Append GAP §205 — trích §14.2-278 bản parent, verbatim 17/17

- Aggregate-278 kiểm TRƯỚC khi trích: `docs/PHASE9_ROUND278_LIMITS.md` — 46.261 B / md5
  `f27969a7a5fdfbbd1129cb752aa89725` / 150 dòng (khớp brief/MEMORY từng số).
- §14.2 header dòng 131; 17 bullet (a)–(q) dòng 133–149; (g) ghi GAP §204 đã append verbatim 17/17
  (2.678.839 B / `d55add27` / 3.838 dòng — kiểm trên đĩa khớp), (q) parent-278 = 89 giao T01-279
  GAP §205 + survey boot. Trích bằng script đọc trực tiếp trên đĩa (assert size/md5 aggregate + GAP
  trước khi ghi), KHÔNG trích kit prep, KHÔNG tự phán đợt sạch/pre-fill.
- GAP sau append: 2.695.230 B / md5 `d4531a71efef47220f236912dbc0ac67` / 3.862 dòng
  (trước: 2.678.839 B / `d55add270aafa1b7677f2c93dc4f6484` / 3.838 dòng — khớp §204 từng số);
  §205 header dòng 3840; diff trích VERBATIM-MATCH-17/17 (đọc lại 17 bullet từ GAP,
  so với aggregate dòng 133–149 từng dòng).
- Append 20:38:31Z, TRƯỚC cửa DECODE-279 (gate CLEAR lúc append — xem §3).
- §205 gồm thêm 4 bullet T01-279: Reboot sau khi parent đóng 278, Survey #267/#268/boot hiện tại,
  Đối chiếu neo 278, Nguồn của §205.

## §2. Survey boot hiện tại (sống, đo trực tiếp) + #267/#268 (hồ sơ)

### §2.1. Boot hiện tại (kế tiếp #268) — đo trực tiếp ~20:37Z

- btime 1797021113 = 2026-12-11 20:31:53Z; boot_id `1fec3d06-4dcc-441b-87ed-747bb9e39aec`
  (`uptime -s` 2026-12-11 20:31:53, `/proc/sys/kernel/random/boot_id`, btime /proc/stat — khớp brief);
  kernel GIỮ 7.0.0-56-generic; uptime ~5 phút lúc đo; /tmp birth 20:32:09,376Z = boot+16,4 s (WIPE mới).
- dpkg.log: mới 2 dòng / 94 B / md5 `97027f8aa5b162be721912252158f130`, cả hai dòng
  `startup packages configure` lúc 20:35:41Z (boot+228 s) — replay CHƯA xong lúc đo;
  ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-279 phán).
- cache /var/cache/apt 180 file .deb lúc đo (T01-278 đo 0 trên boot #267 — ghi nhận nguyên trạng,
  không suy nguyên nhân); `gst-inspect-1.0` KHÔNG CÓ lúc đo.
- Cờ POSTBOOT boot hiện tại: chưa kiểm thấy lúc đo (T56-279 phán).
- Boot hiện tại còn sống lúc đo cuối ~20:38Z. Đánh số suy ra #269 / reboot #88 theo chuỗi
  #268/#87 của (b)-278 — parent/T10-279 phán chính thức, T01-279 chỉ báo cáo sự kiện.

### §2.2. #268 — hồ sơ (đã chết; KHÔNG phán (m)/POSTBOOT FINAL — T2-279/T56-279 phán)

- btime 19:37:36Z; boot_id `afd2460e-b2cb-497c-9be3-041fd24e4cca` (parent (b)-278);
  kernel GIỮ 7.0.0-56-generic; chết 20:31:53Z; sống 3.257 s (54m17s).
- (q)-278 giao T56-279 POSTBOOT #268 quan sát + T5-279 pin/Replay #267/#268 + T2-279 (m) #268 —
  nay #268 đã chết, các lane đó phán FINAL trên toàn bộ đời #268.

### §2.3. #267 — hồ sơ (đã chết; KHÔNG phán (m)/POSTBOOT FINAL — T2-279/T56-279 phán)

- btime 1797010343 = 17:32:23Z; boot_id `e5d35a51-1acd-4b96-956c-f88ba71f604b` (parent (b)-278);
  chết 19:37:36Z; sống 7.513 s (2h05m13s).
- (g)-278 ghi POSTBOOT #267 = FAIL/STALL QUAN SÁT (replay không chạy, dpkg 2 dòng, selfcheck 0/6);
  (d)-278 giao T2-279 phán (m) #267 FINAL, (q)-278 giao T56-279 POSTBOOT #267 FINAL.

### §2.4. Reboot sau khi parent đóng 278 — BÁO CÁO SỰ KIỆN (parent/T10-279 phán THẬT/KHÔNG)

- #268 → boot hiện tại, btime 1797021113 = 20:31:53Z, boot_id `1fec3d06-…`; xảy ra SAU khi parent
  đóng đợt 278 (02:46 +07 12/12 = 19:46Z, aggregate mtime 19:46:12Z) và TRƯỚC khi đợt 279 mở
  (20:35:51Z, boot mới trước mở 3m58s) — không đụng cửa đo nào của đợt 278;
  /tmp WIPE mới (birth /tmp 20:32:09,376Z = boot+16,4 s).
- Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile chỉ giữ boot hiện tại).
- Nhịp reboot: #86→#87 2h05m13s; #87→boot hiện tại 54m17s.

## §3. Gate-check (trước MỖI lần ghi, `|| exit 1` thật sự)

- Trước append GAP (20:38:31Z): lệnh ghi kèm `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
  — gate CLEAR, append chạy. DECODE-279 CHƯA CHẠY lúc T01-279 nộp.
- Trước khi viết LIMITS này + paths + .done: kiểm lại cùng gate-check `|| exit 1` trong từng lệnh ghi.

## §4. Đối chiếu neo 278 (đếm lại độc lập)

- Chạy mới đúng script đếm của chính parent `rr278-count.py`
  (`round278-parent-close-REAL-PARENT/`) — output IDENTICAL với `rr278-count.out` của parent
  (diff rỗng): r278 = 14/33/33/30; 111–278 = 1.895/5.593/4.990/4.771;
  204–278 = 958/3.665/3.411/3.364; 1–278 = 2.543/11.463/7.754/7.754 — KHỚP parent (c)-278/(q)-278
  từng số; (q) parent-278 = 89.

## §5. Kiểm cuối trên đĩa (kiểm read-only sau lần sửa LIMITS cuối; .done tạo sau lần sửa này)

- GAP: 2.695.230 B / `d4531a71efef47220f236912dbc0ac67` / 3.862 dòng; §205 header dòng 3840;
  17 bullet verbatim khớp aggregate-278 dòng 133–149 (diff VERBATIM-MATCH-17/17).
- Paths `phase9-round279-t01.txt`: 2 entry NUL-delimited (GAP + LIMITS này), chỉ file text.
- .done tên đúng `PHASE9_ROUND279_T01_LIMITS.md.done`, 0 B, tạo SAU lần sửa LIMITS cuối
  (xem mtime trong báo cáo T01-279).
- LIMITS này: size/mtime/md5 cuối kiểm trên đĩa — xem báo cáo T01-279 (không ghi md5 của chính file này
  trong file để tránh vòng tự tham chiếu; mọi số khác trong §5 đã kiểm trên đĩa sau lần sửa cuối).
