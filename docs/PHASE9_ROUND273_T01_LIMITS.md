# PHASE9_ROUND273_T01_LIMITS.md — T01 đợt 273 (GAP + survey boot)

Đợt 273 mở 02:35:51Z 11/12/2026 (09:35:51 +07); hạn cứng 05:35:51Z (12:35:51 +07); FREEZE ~04:35:51Z.
T01 nộp TRƯỚC FREEZE. Neo đợt 272: aggregate 96.674 B / `d112fe09`, 187 dòng, §14.2 đủ 17 bullet (a)–(q);
verdict SẠCH #50; (q) parent-272 = 77. Reboot #77 xảy ra 02:33:53Z, ~2 phút TRƯỚC khi đợt mở.
Không có file round-in-progress.md lúc T01 kiểm (02:40:55Z).

## §1. Survey boot #258 (trực tiếp) + #257/#256 (hồ sơ)

### #258 — survey 12/12 ĐẦY ĐỦ, đo trực tiếp 02:40:55–02:47:07Z
- btime 1796956433 = 02:33:53Z; `uptime -s` 2026-12-11 02:33:53; boot_id `2829eaa7-51b5-47e1-ab3e-5c26264d4920`
  (khớp brief); kernel 7.0.0-56-generic GIỮ (kiểm trực tiếp `uname -a`).
- Cell ĐÃ REPLAY XONG: dpkg.log 1.569 dòng / `4aa6919f`, entry đầu 02:35:41Z = boot+108 s,
  entry cuối 02:37:55Z (`status installed libc-bin:amd64 2.39-0ubuntu8.13`), không ghi thêm tới 02:42:16Z
  (md5 kiểm lại 02:42:16Z vẫn `4aa6919f`).
- GST: 269 .so dưới `/usr/lib/x86_64-linux-gnu/gstreamer-1.0/` + `gst-inspect-1.0` CÓ;
  cache 182 .deb; MemAvailable 1.208.132 kB @02:41:50Z, 1.205.548 kB @02:42:16Z, 1.828.304 kB @02:47:07Z.
- /tmp WIPE #24: birth /tmp 02:34:10.19Z = boot+17,2 s; `ls /tmp | wc -l` = 0 lúc mở đợt (02:40:55Z —
  chỉ 4 thư mục socket X ẩn); 3 item xuất hiện 02:41–02:42Z (`jarvis-tool-output-i9VLDZ.json`,
  `parity209-TMII7D/`, `parity273-run-786q73/`) là file lane đợt 273 tạo sau boot, không phải bằng chứng wipe.
- Cờ POSTBOOT #258: CHƯA CÓ (không file `POSTBOOT_PASS-2829eaa7*` nào trên đĩa lúc kiểm 02:45:33Z — T56-273 phán).
- Watcher: CHƯA CÓ trên #258 lúc kiểm 02:45:33Z (gen 26 chưa spawn; `ps` không có replay-watch/watcher nào).
- #258 còn sống lúc đo cuối 02:47:07Z (btime vẫn 1796956433, boot_id vẫn `2829eaa7…`).

### #257 — survey từ HỒ SƠ (đã chết theo #77 → FINAL-eligible; T2-273 phán (m) #257, T56-273 phán POSTBOOT FINAL)
- btime 1796943985 = 23:06:25Z, boot_id `255405e3-c3a8-4cec-8075-adcdf29b59fd` (T56-272 kiểm trực tiếp 23:08Z);
  kernel GIỮ 7.0.0-56-generic; sống 12.448 s (23:06:25Z → 02:33:53Z = 3h27m28s).
- Cell ĐÃ REPLAY: dpkg.log 2 dòng / `d768aa6d` lúc T56 kiểm 23:08Z (replay mới bắt đầu);
  REPLAY_DONE + poll0 #257 thuộc T56-273.
- POSTBOOT #257: PASS (chưa FINAL — còn sống lúc đóng 272; parent (g)-272). KHÔNG CÓ cờ file
  `POSTBOOT_PASS-255405e3` nào trên đĩa (chỉ có `t5-postboot-poll0-255405e3.log` 816 B, 23:23Z).
- Gen 25 (pid 2265, spawn 23:09:07Z trên #257) chết theo #77; chưa có watcher nào trên #258 lúc T01 đo cuối.
- (m) triple #257 ĐÃ QUAN SÁT (parent (d)-272: eids 14822/23/24 @23:07:05.675/746/783Z, run 272,
  legs 40,675/40,746/40,783 s từ btime #257) — T2-273 phán FINAL khi #257 chết.

### #256 — hồ sơ T56-272 + parent (b)/(g)-272
- btime 1796936743 = 21:05:43Z, boot_id `bc5b4d1e-bcea-40ac-8b3f-dd837aa124ad`, kernel GIỮ;
  cell ĐÃ REPLAY; sống 7.242 s (21:05:43Z → 23:06:25Z).
- POSTBOOT #256: PASS FINAL (parent (g)-272) — cờ `POSTBOOT_FINAL-bc5b4d1e-T56-272.txt` 831 B / `4cec02fa`,
  mtime 23:08Z (T56-272); cờ PASS `POSTBOOT_PASS-bc5b4d1e` 1.253 B, mtime 22:55Z.
- (m) #256 = 1 FINAL (parent (d)-272: triple eids 14804/05/06 @21:06:29.215/320/379Z, run 272).

### Nhịp reboot gần đây
- #74→#75: 30m35s (NHANH NHẤT kể từ 269); #75→#76: 2h00m42s; #76→#77: 3h27m28s.
- /tmp WIPE tổng 24 (#21 sau #74, #22 sau #75, #23 sau #76, #24 sau #77).

## §2. GAP §199 — append trích §14.2-272 bản parent thật

- Aggregate-272 kiểm TRƯỚC khi trích: 96.674 B / `d112fe09` / 187 dòng — KHỚP brief (bản parent thật
  sau đính chính (p)(20) lúc 07:08 +07 11/12; bản trước đính chính 96.106 B / `82cd045d`).
  §14.2 header dòng 168; 17 bullet (a)–(q) dòng 170–186 (kiểm bằng grep: đúng 17 bullet, đúng thứ tự (a)→(q)).
- Gate CLEAR lúc append 02:46:56Z: không có file round-in-progress.md; tìm toàn `~/workspace` chỉ thấy
  đúng 1 marker `DECODE-MEASURING` — file stale đợt 269 trong kit checkpoint-test
  (`hidden_files/round269-t4/ckpt-test-269/kit/DECODE-MEASURING`, 0 B, mtime 03:32:54Z 10/12 — leftover,
  không phải marker sống; tiền lệ (p)-272/(8)-271); KHÔNG có `W1-ACTIVE` nào; KHÔNG có tiến trình
  decode-scan nào đang chạy. DECODE-273 CHƯA CHẠY lúc append — T01 KHÔNG ghi tóm tắt DECODE-273 vào §199.
- Append bằng script `hidden_files/round273-t01/append-gap199.py` (đọc 17 bullet trực tiếp từ aggregate,
  không gõ lại tay — tránh sai chính tả): GAP 2.546.553 B / `c09e8e34` / 3.696 dòng
  → 2.576.456 B / `518fa9de` / 3.718 dòng; §199 header dòng 3697.
- Kiểm sau append: `diff` 17 bullet GAP §199 (dòng 3698–3714) với aggregate dòng 170–186 →
  VERBATIM-MATCH-17/17. Thêm 4 bullet T01-273 sau (q): Reboot #77, Survey #258/#257/#256, Đối chiếu neo 272, Nguồn.
- Đối chiếu neo 272 (đếm lại độc lập bằng đúng script đếm của chính parent `rr272-count.py`, chạy mới):
  output IDENTICAL với `rr272-count.out` của parent từng số — r272 = 14/31/31/28;
  204–272 = 875/3.476/3.236/3.189; 111–272 = 1.812/5.404/4.815/4.596; 1–272 = 2.460/11.274/7.579/7.579;
  (q) parent-272 = 77 — KHỚP parent (c)-272/(q)-272 từng số. (Output chạy mới lưu tại
  `hidden_files/round273-t01/rr272-count-t01-273.out`; script gốc ở
  `hidden_files/round272-parent-close-REAL-PARENT/rr272-count.py` — T01 chỉ CHẠY, không sửa.)

## §3. Reboot #77 — BÁO CÁO SỰ KIỆN (T01 KHÔNG phán THẬT/KHÔNG; parent quyết ở §14.2-273)
- #77: #257→#258, btime 1796956433 = 02:33:53Z, boot_id `2829eaa7-51b5-47e1-ab3e-5c26264d4920`,
  ~2 phút TRƯỚC khi đợt 273 mở 02:35:51Z; #257 sống 12.448 s.
- Kernel #258 GIỮ 7.0.0-56-generic (kiểm trực tiếp). /tmp WIPE #24 (xem §1).
- Nguyên nhân CHƯA XÁC MINH ĐƯỢC trên đĩa: không lane nào chạy lúc 02:33:53Z (đợt 272 đã đóng 23:27:06Z,
  đợt 273 chưa mở); journal volatile chỉ giữ boot hiện tại.
- Không có dữ kiện nào cho thấy #77 là giả (không can thiệp tay nào trong khoảng được ghi nhận).
- Lưu ý btime: brief ghi "~02:34:1xZ" — số đo trực tiếp là 02:33:53Z (`uptime -s` + `/proc/stat` btime
  cùng cho 1796956433; `uptime` lúc 02:40:55Z báo "up 7 min" — khớp 02:33:53Z).

## §4. Cờ đã nộp + bàn giao
- LIMITS này: `docs/PHASE9_ROUND273_T01_LIMITS.md` (xem §5 để lấy md5/size/mtime cuối).
- `.done` 0 B: `docs/PHASE9_ROUND273_T01_LIMITS.md.done` — tạo SAU lần sửa LIMITS cuối.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round273-t01.txt` (NUL-delimited, 2 entry:
  `PHASE9_GAP_ANALYSIS.md` + `docs/PHASE9_ROUND273_T01_LIMITS.md` — chỉ file text, không binary).
- KHÔNG stage thêm gì ngoài file lane của T01; KHÔNG PUSH; KHÔNG viết vào aggregate/MEMORY.md/AGENTS.md/log.
- Bàn giao: T56-273 phán POSTBOOT #258 + #257 FINAL + watcher gen 26 + REPLAY_DONE/poll0 #257;
  T2-273 phán (m) #257 FINAL + (m) #258 trở đi + ENOSPC #257 + OUTAGE cửa 272.
- Hạn chế: T01 KHÔNG phán POSTBOOT FINAL cho bất kỳ boot nào; DECODE-273 chưa chạy lúc T01 nộp —
  mọi tóm tắt DECODE thuộc P3/P4/T10-273.

## §5. Kiểm cuối trên đĩa (kiểm read-only sau lần sửa LIMITS cuối; .done tạo sau lần sửa này)
- GAP: 2.576.456 B / `518fa9de` / 3.718 dòng; §199 header dòng 3697; 17 bullet verbatim khớp aggregate-272 dòng 170–186 (diff VERBATIM-MATCH-17/17).
- Paths `phase9-round273-t01.txt`: 2 entry NUL-delimited (GAP + LIMITS này), chỉ file text.
- .done 0 B, tạo SAU lần sửa LIMITS cuối (xem mtime trong báo cáo T01-273).
- LIMITS này: size/mtime/md5 cuối kiểm trên đĩa — xem báo cáo T01-273 (không ghi md5 của chính file này
  trong file để tránh vòng tự tham chiếu; mọi số khác trong §5 đã kiểm trên đĩa sau lần sửa cuối).
