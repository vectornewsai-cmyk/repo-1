# PHASE9_ROUND275_T01_LIMITS.md — T01 đợt 275: GAP §201 + survey boot #261/#260

Đợt 275 mở 08:35:51Z 11/12/2026 (15:35:51 +07); hạn cứng 11:35:51Z (18:35:51 +07); FREEZE ~10:35:51Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock.

## §1. Append GAP §201 — trích §14.2-274 bản parent THẬT, verbatim 17/17

- Aggregate-274 kiểm TRƯỚC khi trích: `docs/PHASE9_ROUND274_LIMITS.md` — 78.178 B / md5
  `f7f587fdf1436ef1b6829e9383548907` / 155 dòng (khớp brief/MEMORY từng số).
- §14.2 header dòng 136; 17 bullet (a)–(q) dòng 138–154; trích bằng script đọc trực tiếp trên đĩa
  (`/tmp/append-201.py`, assert size/md5 aggregate + GAP trước khi ghi), KHÔNG trích kit prep,
  KHÔNG tự phán đợt sạch/pre-fill.
- GAP sau append: 2.630.619 B / md5 `30abd2233cc3f41cf2857d25a9243cf8` / 3.766 dòng
  (trước: 2.605.974 B / `592662b7` / 3.742 dòng); §201 header dòng 3744; diff trích
  VERBATIM-MATCH-17/17 (đọc lại 17 bullet từ GAP dòng 3746–3762, so với aggregate từng dòng).
- Append 08:37:38Z, TRƯỚC cửa DECODE-275 (gate CLEAR lúc append — xem §3), như đợt 274.
- §201 gồm thêm 4 bullet T01-275: Reboot #80, Survey #260/#261, Đối chiếu neo 274, Nguồn của §201.

## §2. Survey boot #261 (sống, đo trực tiếp) + #260 (hồ sơ)

### §2.1. #261 — đo trực tiếp 08:36Z

- btime 1796972808 = 2026-12-11 07:06:48Z; boot_id `eab773e5-46cd-43d5-8a33-d06d45dcf8a5`
  (`uptime -s` 2026-12-11 07:06:48, `/proc/sys/kernel/random/boot_id`, btime /proc/stat — khớp brief);
  kernel GIỮ 7.0.0-56-generic; uptime 1h29m lúc 08:36Z.
- dpkg.log: 1.608 dòng / md5 `082b57b6da4bdb9cd0787e27b4300bde`, entry đầu 07:07:31Z (boot+43 s),
  entry cuối 07:38:55Z, ổn định ~58 phút tới lúc đo. Khác mức 1.569 dòng của #257–#260 —
  ghi nhận nguyên trạng, KHÔNG phán replay/POSTBOOT (T56-275 phán).
- cache 154 file .deb; `gst-inspect-1.0` KHÔNG CÓ trên #261 lúc đo (watcher gen 29 ghi gst_sys=0
  xuyên suốt, cache 154 / lists 19 ở poll cuối 08:35:30Z).
- Cờ POSTBOOT #261: CHƯA CÓ lúc đo (không file POSTBOOT_*eab773e5* trong hidden_files; T56-275 phán).
- Watcher gen 29 (spawn 07:08:21Z trên #261, pid 2535) ĐÃ KẾT THÚC SẠCH theo hạn cứng đợt 274:
  log `round274-t56/replay-watch-274.log` 30.725 B / 250 dòng / md5 `f1288eaa3373005aa2ea6f5dce2a4390`,
  dòng cuối `REPLAY-WATCH-274-END` 08:36:00Z (hạn cứng 08:35:51Z). Gen 30 chưa có lúc đo.
- #261 còn sống lúc đo cuối 08:36Z.

### §2.2. #260 — hồ sơ (đã chết theo #80; KHÔNG phán (m) FINAL — T2-275 phán)

- btime 1796965661 = 05:07:41Z; boot_id `f4abdf9b-baed-40e1-aa40-66cfa48b0f25`;
  kernel GIỮ 7.0.0-56-generic; chết 07:06:48Z theo #80; sống 7.147 s (05:07:41Z → 07:06:48Z = 1h59m07s).
- Cell ĐÃ REPLAY: dpkg.log 1.569 dòng / `49a295b335e5846c0df0b3cf37fb0c85`, entry đầu 05:08:31Z
  (boot+50 s), entry cuối 05:21:03Z (T01-274 đo trực tiếp 05:41–05:43Z).
- POSTBOOT #260: PASS FINAL (parent (g)-274) — cờ `POSTBOOT_PASS-f4abdf9b` 1.732 B /
  `bc8257da5888a635b1a801a7a14d2804`; verdict `POSTBOOT_FINAL-f4abdf9b-T56-274.txt` 2.032 B /
  `830d7e54b94f9ec66a64b8e184361c66` (T01-275 kiểm lại md5 trên đĩa, khớp).
- Watcher gen 28 (pid 70430, spawn 05:52:31Z trên #260 theo dòng START của log) chết theo #80.
- (m) #260 chờ T2-275 phán FINAL trên toàn bộ đời (parent (q)-274).

### §2.3. Reboot #80 — BÁO CÁO SỰ KIỆN (parent đã phán THẬT ở (b)-274)

- #80 (#260→#261, btime 1796972808 = 07:06:48Z, boot_id `eab773e5-…`), GIỮA đợt 274 nhưng SAU mọi
  cửa đo (parent (b)-274); /tmp WIPE #27 (birth /tmp 07:07:04.834Z = boot+16,8 s).
- Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile chỉ giữ boot hiện tại).
- Nhịp reboot: #78→#79 2h01m15s; #79→#80 1h59m07s.

## §3. Gate-check (trước MỖI lần ghi, `|| exit 1` thật sự)

- Trước append GAP (08:37:38Z): lệnh ghi kèm `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
  — gate CLEAR, append chạy. DECODE-275 CHƯA CHẠY lúc T01-275 nộp.
- Trước khi viết LIMITS này + paths + .done: kiểm lại cùng gate-check `|| exit 1` trong từng lệnh ghi.

## §4. Đối chiếu neo 274 (đếm lại độc lập)

- Chạy mới đúng script đếm của chính parent `rr274-count.py`
  (`round274-parent-close-REAL-PARENT/`) — output IDENTICAL với `rr274-count.out` của parent
  (diff rỗng): r274 = 13/28/28/27; 204–274 = 902/3.535/3.292/3.245;
  111–274 = 1.839/5.463/4.871/4.652 — KHỚP parent (c)-274/(q)-274 từng số; (q) parent-274 = 81.

## §5. Kiểm cuối trên đĩa (kiểm read-only sau lần sửa LIMITS cuối; .done tạo sau lần sửa này)

- GAP: 2.630.619 B / `30abd2233cc3f41cf2857d25a9243cf8` / 3.766 dòng; §201 header dòng 3744;
  17 bullet verbatim khớp aggregate-274 dòng 138–154 (diff VERBATIM-MATCH-17/17).
- Paths `phase9-round275-t01.txt`: 2 entry NUL-delimited (GAP + LIMITS này), chỉ file text.
- .done 0 B, tạo SAU lần sửa LIMITS cuối (xem mtime trong báo cáo T01-275).
- LIMITS này: size/mtime/md5 cuối kiểm trên đĩa — xem báo cáo T01-275 (không ghi md5 của chính file này
  trong file để tránh vòng tự tham chiếu; mọi số khác trong §5 đã kiểm trên đĩa sau lần sửa cuối).
