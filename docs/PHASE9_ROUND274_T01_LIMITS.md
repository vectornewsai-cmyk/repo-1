# PHASE9_ROUND274_T01_LIMITS.md — T01 đợt 274: GAP §200 + survey boot #259/#258/#260

Đợt 274 mở 05:35:51Z 11/12/2026 (12:35:51 +07); hạn cứng 08:35:51Z (15:35:51 +07); FREEZE ~07:35:51Z.
Nộp TRƯỚC FREEZE. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock.

## §1. Append GAP §200 — trích §14.2-273 bản parent THẬT, verbatim 17/17

- Aggregate-273 kiểm TRƯỚC khi trích: `docs/PHASE9_ROUND273_LIMITS.md` — 91.204 B / md5
  `2785ec8deba5be3364c72522464cce1f` / 173 dòng (khớp brief (q)-273 từng số).
- §14.2 header dòng 154; 17 bullet (a)–(q) dòng 156–172; trích bằng script đọc trực tiếp trên đĩa
  (`/tmp/append-200.py`), KHÔNG trích kit prep, KHÔNG tự phán đợt sạch/pre-fill.
- GAP sau append: 2.605.974 B / md5 `592662b7d02d301d1567ef0805acf5bb` / 3.742 dòng
  (trước: 2.576.456 B / `518fa9de` / 3.718 dòng); §200 header dòng 3719; diff trích
  VERBATIM-MATCH-17/17 (đọc lại 17 bullet từ GAP, so với aggregate từng dòng).
- Append 05:49:14Z, TRƯỚC S1 DECODE-274 (gate CLEAR lúc append — xem §3).
- Neo 272 trong §200: aggregate-272 96.674 B / `d112fe09`, 187 dòng — chỉ trích dẫn từ §199,
  không đếm lại 272 trong đợt này.

## §2. Survey boot #260 (sống, đo trực tiếp) + #259/#258 (hồ sơ)

### §2.1. #260 — đo trực tiếp 05:41–05:43Z

- btime 1796965661 = 2026-12-11 05:07:41Z; boot_id `f4abdf9b-baed-40e1-aa40-66cfa48b0f25`
  (`uptime -s` 2026-12-11 05:07:41, `/proc/sys/kernel/random/boot_id`, khớp brief);
  kernel GIỮ 7.0.0-56-generic; uptime 34 phút lúc 05:41Z.
- Replay: `/var/log/dpkg.log` 1.569 dòng / md5 `49a295b335e5846c0df0b3cf37fb0c85`,
  entry đầu 05:08:31Z (boot+50 s), entry cuối 05:21:03Z, ổn định 21+ phút tới lúc đo
  (mtime 05:21:03Z, đo 05:42:54Z); cả 1.569 entry đều dated 05:xx — số dòng khớp mức
  replay đầy đủ của #257/#258/#259 (cùng 1.569 dòng).
- cache 182 file .deb; `gst-inspect-1.0` CÓ (1.24.2).
- Cờ POSTBOOT #260: CHƯA CÓ (T56-274 phán); watcher: CHƯA CÓ trên #260
  (gen 27 chết theo #79; chưa có gen 28 lúc đo 05:43Z — không tiến trình watch/poll nào chạy).
- #260 còn sống lúc đo cuối 05:43Z.

### §2.2. #259 — hồ sơ (đã chết theo #79 → FINAL-eligible; KHÔNG phán FINAL)

- btime 1796958386 = 03:06:26Z; boot_id `efb47299-e6c6-48f7-a056-dc5761fff48d`
  (T2-273 kiểm trực tiếp 03:19:19Z); kernel GIỮ 7.0.0-56-generic; chết 05:07:41Z theo #79;
  sống 7.275 s (03:06:26Z → 05:07:41Z = 2h01m15s).
- Cell ĐÃ REPLAY: dpkg.log 1.569 dòng / `9e8c383e` 03:10:50Z (boot+4m24s);
  REPLAY_DONE 03:11:22Z theo log gen 27.
- POSTBOOT #259: PASS (chưa FINAL — còn sống lúc đóng 273; parent (g)-273) — cờ
  `POSTBOOT_PASS-efb47299` 1.941 B / md5 `560a351085c55c1761fab00129678d1e`, viết 03:44Z
  (T56-273 kiểm trên đĩa, T01-274 kiểm lại md5 khớp).
- Watcher gen 27 (pid 3282, spawn ~03:08:51Z trên #259) chết theo #79 — log
  `replay-watch-273.log` 24.589 B / 198 dòng, poll cuối 05:07:53Z (xem §2.4).
- (m) #259 = 1 QUAN SÁT (parent (d)-273; T2-274 phán FINAL).

### §2.3. #258 — hồ sơ (§199/T01-273/T56-273 + parent (b)/(g)-273)

- btime 1796956433 = 02:33:53Z; boot_id `2829eaa7-51b5-47e1-ab3e-5c26264d4920`;
  kernel GIỮ; chết 03:06:26Z theo #78; sống 1.953 s (ngắn nhất kể từ 269).
- Cell ĐÃ REPLAY: dpkg.log 1.569 dòng / `4aa6919f`, entry đầu 02:35:41Z (boot+108 s);
  REPLAY_DONE 02:48:59Z theo log gen 26.
- POSTBOOT #258: PASS FINAL — cờ `POSTBOOT_PASS-2829eaa7` 1.572 B /
  `dcaf5115879be1087205efd91bdf0157`, viết 03:03:42Z; verdict file
  `POSTBOOT_FINAL-2829eaa7-T56-273.txt` 1.564 B (T01-274 kiểm trên đĩa).
- Watcher gen 26 (pid 21055, spawn 02:48:59Z trên #258) chết theo #78.
- (m) #258 = 0 FINAL (parent (d)-273).
- Đính chính đứng (parent (p)(4)/(p)(5)-273 — KHÔNG lặp lại trong §200): gen 25 kết thúc sạch
  23:36:11Z theo END hạn cứng đợt 272 (log `replay-watch-272.log` md5 `39a23518…`, dòng cuối
  `REPLAY-WATCH-272-END`), KHÔNG chết theo #77.

### §2.4. Dị thường: poll cuối gen 27 ghi sau btime #260

- Poll cuối trong `replay-watch-273.log`: `2026-12-11T05:07:53Z boot=efb47299` — 12 s SAU
  btime #260 (05:07:41Z), trong khi tiến trình trên #259 không thể ghi sau khi máy reboot.
  Log không có dòng END (gen 27 chết do reboot, khác gen 25 kết thúc sạch có dòng END).
- Giải thích khả dĩ nhất: đồng hồ cũ chạy nhanh hơn đồng hồ boot mới (lệch bước giữa hai boot)
  — KHÔNG phải bằng chứng watcher sống sót qua reboot. T01-274 ghi nhận như dị thường chưa
  xác minh, không dùng làm bằng chứng thời gian; btime #260 (05:07:41Z) đã kiểm chéo bằng
  `uptime -s` + `date -d @1796965661 -u` + `last reboot` (05:07, still running) + journal
  (chỉ giữ boot hiện tại, first entry 05:07:59Z).

### §2.5. Reboot #79 — chỉ BÁO CÁO SỰ KIỆN, KHÔNG phán THẬT/KHÔNG

- #79 (#259→#260, btime 1796965661 = 05:07:41Z, boot_id `f4abdf9b-…`), SAU khi T10-273 đóng
  05:00:50Z, TRƯỚC khi parent swap §14.2; /tmp WIPE #26 (birth /tmp 05:07:58.956Z =
  boot+17,9 s; 0 file thực lúc mở đợt 274 — chỉ 4 thư mục socket X; `rr273-count-draft.py`
  05:19Z là file parent tạo lúc đóng 273, không phải bằng chứng wipe).
- Nguyên nhân CHƯA XÁC MINH ĐƯỢC (journal volatile chỉ giữ boot hiện tại).
- Nhịp reboot: #77→#78 32m33s; #78→#79 2h01m15s.

## §3. Gate-check (trước MỖI lần ghi)

- Trước append GAP (05:47–05:49Z): không có `/tmp/W1-ACTIVE`, không có `/tmp/DECODE-MEASURING`;
  không tiến trình DECODE/W1 nào chạy; marker duy nhất là file stale đợt 269
  `hidden_files/round269-t4/ckpt-test-269/kit/DECODE-MEASURING` (0 B, mtime 03:32:54Z 10/12)
  — leftover kit cũ, không marker live, không tiến trình sống (bài học đợt 269).
- Trước khi viết LIMITS này (05:49Z): kiểm lại `/tmp` — vẫn không có marker.
- DECODE-274 CHƯA CHẠY lúc T01-274 nộp — §200 không ghi tóm tắt DECODE-274.

## §4. Đối chiếu neo 273 (đếm lại độc lập)

- Chạy mới đúng script đếm của chính parent `rr273-count.py`
  (`round273-parent-close-REAL-PARENT/`) — output IDENTICAL với `rr273-count.out` của parent
  (diff rỗng): r273 = 14/31/31/29; 204–273 = 889/3.507/3.265/3.218;
  111–273 = 1.826/5.435/4.844/4.625; 1–273 = 2.474/11.305/7.608/7.608 — KHỚP parent
  (c)-273/(q)-273 từng số; (q) parent-273 = 79.

## §5. Kiểm cuối trên đĩa (kiểm read-only sau lần sửa LIMITS cuối; .done tạo sau lần sửa này)

- GAP: 2.605.974 B / `592662b7d02d301d1567ef0805acf5bb` / 3.742 dòng; §200 header dòng 3719;
  17 bullet verbatim khớp aggregate-273 dòng 156–172 (diff VERBATIM-MATCH-17/17).
- Paths `phase9-round274-t01.txt`: 2 entry NUL-delimited (GAP + LIMITS này), chỉ file text.
- .done 0 B, tạo SAU lần sửa LIMITS cuối (xem mtime trong báo cáo T01-274).
- LIMITS này: size/mtime/md5 cuối kiểm trên đĩa — xem báo cáo T01-274 (không ghi md5 của chính file này
  trong file để tránh vòng tự tham chiếu; mọi số khác trong §5 đã kiểm trên đĩa sau lần sửa cuối).
