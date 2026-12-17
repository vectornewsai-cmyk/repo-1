# PHASE9_ROUND276_T01_LIMITS.md — T01 đợt 276: GAP §202 + survey boot hiện tại/#262

Đợt 276 mở 11:35:51Z 11/12/2026 (18:35:51 +07); hạn cứng 14:35:51Z (21:35:51 +07); FREEZE ~13:35:51Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock.

## §1. Append GAP §202 — trích §14.2-275 bản parent THẬT, verbatim 17/17

- Aggregate-275 kiểm TRƯỚC khi trích: `docs/PHASE9_ROUND275_LIMITS.md` — 45.819 B / md5
  `d995ea4028ecb93a06273df0e47a1b40` / 151 dòng (khớp brief/MEMORY từng số).
- §14.2 header dòng 132; 17 bullet (a)–(q) dòng 134–150; trích bằng script đọc trực tiếp trên đĩa
  (`/tmp/append-202.py`, assert size/md5 aggregate + GAP trước khi ghi), KHÔNG trích kit prep,
  KHÔNG tự phán đợt sạch/pre-fill.
- GAP sau append: 2.648.153 B / md5 `25d5b02448f8af4f655df25d398f630c` / 3.790 dòng
  (trước: 2.630.619 B / `30abd223` / 3.766 dòng — khớp brief từng số); §202 header dòng 3768;
  diff trích VERBATIM-MATCH-17/17 (đọc lại 17 bullet từ GAP dòng 3770–3786, so với aggregate từng dòng).
- Append 11:38:17Z, TRƯỚC cửa DECODE-276 (gate CLEAR lúc append — xem §3), như đợt 275.
- §202 gồm thêm 4 bullet T01-276: Reboot sau khi parent đóng 275, Survey #262/boot hiện tại,
  Đối chiếu neo 275, Nguồn của §202.

## §2. Survey boot hiện tại (sống, đo trực tiếp) + #262 (hồ sơ)

### §2.1. Boot hiện tại (kế tiếp #262) — đo trực tiếp 11:37Z

- btime 1796988626 = 2026-12-11 11:30:26Z; boot_id `1dedbcc6-6fa4-4524-b496-597a6d432450`
  (`uptime -s` 2026-12-11 11:30:26, `/proc/sys/kernel/random/boot_id`, btime /proc/stat — khớp brief);
  kernel GIỮ 7.0.0-56-generic; uptime ~7 phút lúc 11:37Z.
- dpkg.log: mới 2 dòng / 94 B / md5 `e0358f2f950dd3b1bf3446369807539f`, cả hai dòng
  `startup packages configure` lúc 11:35:41Z (boot+5m15s) — replay CHƯA xong lúc đo;
  ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-276 phán).
- cache 210 file .deb; `gst-inspect-1.0` KHÔNG CÓ lúc đo.
- Cờ POSTBOOT boot hiện tại: CHƯA CÓ lúc đo (không file POSTBOOT_*1dedbcc6*; T56-276 phán).
- Watcher gen kế tiếp (sau gen 31): chưa có lúc đo.
- Boot hiện tại còn sống lúc đo cuối 11:37Z. Đánh số boot (#263?) và reboot (#82?) để parent/T10-276 phán —
  T01-276 chỉ báo cáo sự kiện.

### §2.2. #262 — hồ sơ (đã chết; KHÔNG phán (m) FINAL — T2-276 phán)

- btime 1796980050 = 09:07:30Z; boot_id `8dabb4a4-c1ea-4f1c-9c21-fe72376ac974`;
  kernel GIỮ 7.0.0-56-generic; chết 11:30:26Z; sống 8.576 s (09:07:30Z → 11:30:26Z = 2h22m56s).
- Cell ĐÃ REPLAY: watcher gen 31 poll cuối 10:52:14Z ghi dpkg_lines=1569, md5 dpkg `a82c4930`,
  gst_sys=269, cache=210, lists=37.
- POSTBOOT #262: PASS chưa FINAL (parent (g)-275) — cờ `POSTBOOT_PASS-8dabb4a4` 1.752 B /
  `f6f7f1b181fdaee8298f37ac26452f91` (T01-276 kiểm lại md5 trên đĩa, khớp); #262 đã chết nên
  T56-276 phán FINAL.
- Watcher gen 31 (spawn 09:51:55Z trên #262): log `round275-t56/replay-watch-275.log`
  18.394 B / 147 dòng, poll cuối 10:52:14Z, KHÔNG có dòng END — dừng theo cái chết của #262.
- ENOSPC #262 = 0 (3/3) ĐÃ ĐÓNG (parent (e)-275). (m) #262 chờ phán FINAL trên toàn bộ đời.

### §2.3. Reboot sau khi parent đóng 275 — BÁO CÁO SỰ KIỆN (parent/T10-276 phán THẬT/KHÔNG)

- #262 → boot hiện tại, btime 1796988626 = 11:30:26Z, boot_id `1dedbcc6-…`; xảy ra SAU khi parent
  đóng đợt 275 (10:49Z) và TRƯỚC khi đợt 276 mở (11:35:51Z) — không đụng cửa đo nào của đợt 275;
  /tmp WIPE mới (birth /tmp 11:30:43.348Z = boot+17,3 s).
- Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile chỉ giữ boot hiện tại).
- Nhịp reboot: #80→#81 2h00m42s; #81→boot hiện tại 2h22m56s.

## §3. Gate-check (trước MỖI lần ghi, `|| exit 1` thật sự)

- Trước append GAP (11:38:17Z): lệnh ghi kèm `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
  — gate CLEAR, append chạy. DECODE-276 CHƯA CHẠY lúc T01-276 nộp.
- Trước khi viết LIMITS này + paths + .done: kiểm lại cùng gate-check `|| exit 1` trong từng lệnh ghi.

## §4. Đối chiếu neo 275 (đếm lại độc lập)

- Chạy mới đúng script đếm của chính parent `rr275-count.py`
  (`round275-parent-close-REAL-PARENT/`) — output IDENTICAL với `rr275-count.out` của parent
  (diff rỗng): r275 = 14/31/31/29; 204–275 = 916/3.566/3.321/3.274;
  111–275 = 1.853/5.494/4.900/4.681; 1–275 = 2.501/11.364/7.664/7.664 — KHỚP parent (c)-275/(q)-275
  từng số; (q) parent-275 = 83.

## §5. Kiểm cuối trên đĩa (kiểm read-only sau lần sửa LIMITS cuối; .done tạo sau lần sửa này)

- GAP: 2.648.153 B / `25d5b02448f8af4f655df25d398f630c` / 3.790 dòng; §202 header dòng 3768;
  17 bullet verbatim khớp aggregate-275 dòng 134–150 (diff VERBATIM-MATCH-17/17).
- Paths `phase9-round276-t01.txt`: 2 entry NUL-delimited (GAP + LIMITS này), chỉ file text.
- .done 0 B, tạo SAU lần sửa LIMITS cuối (xem mtime trong báo cáo T01-276).
- LIMITS này: size/mtime/md5 cuối kiểm trên đĩa — xem báo cáo T01-276 (không ghi md5 của chính file này
  trong file để tránh vòng tự tham chiếu; mọi số khác trong §5 đã kiểm trên đĩa sau lần sửa cuối).
