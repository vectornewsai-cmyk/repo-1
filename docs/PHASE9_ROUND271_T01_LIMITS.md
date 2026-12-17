# PHASE9_ROUND271_T01_LIMITS.md — T01-271 (boot survey + GAP §197 + neo 270)

Đợt 271 — lượt cron 21:35:51 +07 10/12/2026 (mở 14:35:51Z 10/12/2026). Hạn cứng 17:35:51Z (00:35:51 +07 11/12). FREEZE ~16:35:51Z. Nộp trước FREEZE. 0 TBD.

## §0. Tóm tắt

- **Boot #253: survey 12/12 ĐẦY ĐỦ, đo trực tiếp 14:41:19–14:42:00Z.** Btime 1796913106 = 14:31:46Z, boot_id `ce8080be-2d4a-4c26-98f1-917a37bf4c2a`, kernel GIỮ 7.0.0-56-generic — KHỚP dự kiến trong brief từng số + khớp mục mở đợt trong build-loop-log (nguồn độc lập thứ hai, xem §1). Cell ĐANG REPLAY lúc đo (dpkg.log 1.527 dòng / `24b703a5`, entry đầu 14:35:48Z = boot+4m02s, vẫn ghi tới 14:41:57Z — CHƯA xong; GST 269 .so + gst-inspect CÓ; lib 6/6; cache 176 .deb). Cờ POSTBOOT #253: CHƯA CÓ (T56-271 phán; #253 còn sống lúc kiểm cuối 14:42:00Z → CHƯA FINAL).
- **Boot #252: survey 12/12 từ HỒ SƠ (đã chết theo #72 → FINAL-eligible).** Btime 1796898592 = 10:29:52Z, boot_id `0a46ad2b-dcb0-413c-8074-895c13b77000`, kernel GIỮ 7.0.0-56-generic (parent (b)-270), sống 14.514 s (10:29:52Z → 14:31:46Z). POSTBOOT #252: PASS theo check-only T4 (poll #145 10:47:04Z, postboot_exit=0) — KHÔNG CÓ cờ file trên đĩa; T56-271/T5-271 phán FINAL.
- **Reboot #72 — T01-271 chỉ BÁO CÁO SỰ KIỆN, KHÔNG phán THẬT/KHÔNG** (parent quyết ở §14.2-271); #70/#71 = THẬT theo parent (b)-270 (T01 chỉ ghi nhận). #72 (#252→#253, 14:31:46Z, ~4 phút TRƯỚC khi đợt mở, #252 sống 14.514 s; /tmp WIPE #19; nguyên nhân CHƯA XÁC MINH ĐƯỢC trên đĩa).
- **GAP §197: ĐÃ APPEND 14:46:13Z** (TRƯỚC S1 DECODE-271, gate CLEAR; GAP 2.483.802 B / `6b59f869` → 2.511.919 B / `9c1b884d`; 3.651 → 3.674 dòng; §197 header dòng 3653). Trích CHỈ từ §14.2-270 bản parent thật (md5 kiểm TRƯỚC khi trích, 17 bullet (a)–(q) diff verbatim OK); KHÔNG trích kit prep; KHÔNG tự phán đợt sạch/pre-fill.
- **Neo 270 tái hiện KHỚP TỪNG SỐ** bằng đúng script đếm của chính parent (`rr270-count.py`, chạy mới — output IDENTICAL với `rr270-count.out` của parent): r270 = 15/35/35/31; 111–270 = 1.784/5.323/4.759/4.540; 204–270 = 847/3.395/3.180/3.133; 1–270 = 2.432/11.193/7.523/7.523; (q) parent-270 = 73.
- **Không có kit mạo danh parent đợt 271** (kiểm 14:42Z — xem §7). Chốt chặn `round-in-progress.md`: KHÔNG tồn tại lúc mở đợt (kiểm 14:41Z).

## §1. Survey boot #253 (đang sống lúc đo — đo trực tiếp 14:41:19–14:42:00Z)

Đọc trực tiếp, KHÔNG qua trung gian. 12/12 nguồn khớp nhau:

| # | Nguồn | Giá trị |
|---|---|---|
| 1 | `/proc/stat` btime | 1796913106 = 14:31:46Z (kiểm 14:41:19Z) |
| 2 | `/proc/sys/kernel/random/boot_id` | ce8080be-2d4a-4c26-98f1-917a37bf4c2a |
| 3 | `uptime -s` | 2026-12-10 14:31:46 |
| 4 | `uptime` | up 9 min @14:41:19Z (khớp 14:31:46Z) |
| 5 | `/proc/uptime` | 573,21 s @14:41:19Z → 14:31:45,8Z |
| 6 | `stat /proc/1` | Modify 2026-12-10 14:32:09.789771972 +0000 (+23,8 s sau btime) |
| 6b | `/proc/1/stat` starttime | 2311 tick, CLK_TCK=100 → 23,11 s sau boot → 14:32:09,1Z (≈ stat 14:32:09,8Z, lệch 0,7 s) |
| 7 | `uname -r` | 7.0.0-56-generic (GIỮ) |
| 8 | `journalctl --list-boots` | chỉ idx 0 = ce8080be… (#253); `journalctl -b -1` trống ("No journal boot entry found") |
| 9 | Journal entry sớm nhất #253 | 14:32:10Z "Journal started" |
| 10 | `last reboot` | 1 dòng: system boot 7.0.0-56-generic Thu Dec 10 14:32 still running |
| 11 | wtmp begins | Thu Dec 10 14:32:09 2026 (`who -b`: system boot Dec 10 14:32) |
| 12 | Cờ POSTBOOT #253 | CHƯA CÓ — find toàn hidden_files 14:42Z: không có `POSTBOOT_PASS-ce8080be*` nào; T56-271 phán PASS/FINAL; #253 còn sống lúc kiểm cuối 14:42:00Z → CHƯA FINAL |

- Đối chiếu dự kiến trong brief: btime 1796913106, boot_id ce8080be… — KHỚP TỪNG SỐ (kiểm chứng độc lập).
- **Nguồn độc lập thứ hai:** mục mở đợt 271 trong `build-loop-log.md` (dòng 14626, cron worker ghi lúc mở đợt, TRƯỚC khi T01 đo): "Boot lúc mở đợt: #253 (btime 1796913106 = 14:31:46Z, boot_id ce8080be-2d4a-4c26-98f1-917a37bf4c2a; reboot #72 #252→#253 ~4 phút TRƯỚC khi đợt mở; #252 sống 14.514 s)" — KHỚP từng số với đo trực tiếp của T01. T10-271 poller bắt đầu 14:40:55Z trên #253 (log `round271-t10-poll.log`) — bằng chứng phụ: poller chạy trên boot này, không bị giết bởi reboot nào sau 14:31:46Z.
- Cell-health #253 (đo ~14:42Z, boot+10m): **cell ĐANG REPLAY — CHƯA XONG** — dpkg.log 1.527 dòng / md5 `24b703a5`, entry đầu 14:35:48Z = boot+4m02s, entry cuối 14:41:57Z vẫn đang ghi (fontconfig configure) lúc đo; `/var/log/apt/history.log` TỒN TẠI (35.089 B, mtime 14:41Z); GST 269 .so + `gst-inspect-1.0` CÓ; lib 6/6 (libavcodec.so.60, libavformat.so.60, libavutil.so.58, libswscale.so.7, libswresample.so.4, libavfilter.so.11); cache 176 .deb (thấp hơn 180 của #251 — replay chưa xong, cache đang tăng); MemAvailable 1.227.780 kB @~14:42Z. Lưu ý: dpkg.log #253 chỉ chứa entry từ 14:35:48Z trở đi (log reset theo boot khi replay — cùng mẫu #251: entry đầu 08:35:47Z = boot+7m26s); số dòng cuối đợt sẽ cao hơn 1.527 khi replay xong — T56-271/T5-271 đếm lại.
- Watcher: KHÔNG có kit `round271-t56/` lúc đo 14:42Z (T56-271 chưa spawn); `replay-watch-270.log` dừng ở poll 10:30:14Z trên #251 (gen 21 chết theo #71 — parent (g)-270); không có watcher nào chạy trên #252/#253 lúc đo — T56-271 spawn + đánh số gen.
- #253 vẫn sống lúc kiểm cuối 14:42:00Z (btime/boot_id xác nhận lại qua journal last-entry 14:40:42Z, KHÔNG có reboot #73).

## §2. Survey boot #252 (đã chết — chỉ còn hồ sơ) + #251/#250 (tóm tắt)

### #252 — hồ sơ, KHÔNG survey live được (12/12 nguồn từ hồ sơ đĩa + lane 270)
- Btime 1796898592 = 10:29:52Z, boot_id `0a46ad2b-dcb0-413c-8074-895c13b77000` — bằng chứng đĩa: T4 `chain-t4.log` BOOT-DOI RESUME poll #124 10:32:00Z ("boot-hien-tai=0a46ad2b btime=2026-12-10T10:29:52Z boot-trong-log-cuoi=39eb89b3"); T4 `poll-t4.log` poll #145 10:47:04Z ghi btime=2026-12-10T10:29:52Z; parent (b)-270: "btime 1796898592 + boot_id 0a46ad2b xác nhận độc lập bởi T4/T8/T9".
- **Kernel #252 GIỮ 7.0.0-56-generic** (parent (b)-270: "Kernel 7.0.0-56-generic trên #251/#252").
- Cell ĐÃ REPLAY: T4 poll #145 10:47:04Z ghi dpkg_lines=1569 (bằng #251); postboot check-only i2-145: GST 269 .so, apt đủ 13 package.
- POSTBOOT #252: **PASS theo check-only T4** (poll #145 10:47:04Z: postboot_exit=0, gate0=T4-check-only, RAM 708 MB, load1 0,51; log `postboot-t4-270-gate0wait-i2-145.log`: PASS wrapper/libs/GST/apt, KET LUAN "DU DIEU KIEN chay WebKit (boot 2026-12-10 10:29:52)") — **KHÔNG CÓ cờ file `POSTBOOT_PASS-0a46ad2b` nào trên đĩa** (find toàn hidden_files 14:42Z; cờ T56 duy nhất của đợt 270 là `POSTBOOT_PASS-39eb89b3` cho #251). T56-271/T5-271 phán FINAL khi #252 chết (theo giao (g)-270).
- T9 driver-252: start 10:32:15Z, mid 10:57:18Z (boot 0a46ad2b, enospc 0/0/0), close 11:12:19Z (enospc 0/0/0) — ENOSPC #252 = 0 tại cả 3 điểm (T9-271 phán FINAL).
- T4 polls trên #252: #124 (10:32:00Z, BOOT-DOI RESUME) → #162 (10:59:52Z, RAM 454 MB); gate0 lật ở poll #145 (10:47:04Z) sau khi RAM rơi 708 MB; poller tới hạn 11:00Z theo (l)-270.
- #252 chết 14:31:46Z theo #72, sống 14.514 s (10:29:52Z → 14:31:46Z = 4h01m54s). Trong đời #252 sau 11:12Z (driver T9 đóng) tới 14:31:46Z không có lane nào chạy (đợt 270 đã đóng 11:45Z) — không có log nào ghi hoạt động trong khoảng này.

### #251/#250 — tóm tắt (T01-271 KHÔNG đo lại boot đã chết)
- #251: survey 12/12 ĐẦY ĐỦ đợt 270 (T01-270 đo trực tiếp 08:45:11–09:41:19Z): btime 1796891301 = 08:28:21Z, boot_id `39eb89b3-501f-4915-9adc-a7b80b27f974`, kernel GIỮ; cell ĐÃ REPLAY (dpkg 1.569 dòng / `bf701102`, GST 269 .so, lib 6/6, cache 180 .deb); POSTBOOT #251: PASS FINAL theo parent (g)-270 (cờ 1.397 B / `0a305971`, mtime 09:34:01Z); chết 10:29:52Z theo #71, sống 7.291 s.
- #250: btime 1796878357 = 04:52:37Z, boot_id `398d5f2e-2fea-4e66-9713-6397291b0a0c`; kernel KHÔNG XÁC MINH ĐƯỢC (xem LIMITS T01-270 §2); POSTBOOT #250: KHÔNG CÓ cờ — parent (g)-270 phán KHÔNG PASS; chết 08:28:21Z theo #70, sống 12.944 s.

## §3. Reboot #70–#72 — báo cáo (parent phán cuối)

### #70/#71 — THẬT theo parent (b)-270 (T01-271 báo lại, KHÔNG phán lại)
- #70 (#250→#251, 08:28:21Z, ~7m30s TRƯỚC khi đợt 270 mở, #250 sống 12.944 s, btime #251 1796891301, boot_id 39eb89b3; kernel #251 GIỮ; /tmp WIPE #17); #71 (#251→#252, 10:29:52Z, GIỮA đợt 270, #251 sống 7.291 s, btime #252 1796898592, boot_id 0a46ad2b; giết session T4/T8/T9 + poller i1; /tmp WIPE #18); kernel GIỮ 7.0.0-56-generic xuyên suốt #251/#252.

### #72 (#252→#253, 14:31:46Z) — T01-271 BÁO CÁO SỰ KIỆN, KHÔNG PHÁN THẬT/KHÔNG (parent quyết ở §14.2-271)
- Btime #253 1796913106, boot_id `ce8080be-2d4a-4c26-98f1-917a37bf4c2a` (T01-271 kiểm trực tiếp 14:41:19Z + khớp mục mở đợt build-loop-log); #252 sống 14.514 s (10:29:52Z → 14:31:46Z = 4h01m54s); kernel #253 GIỮ 7.0.0-56-generic (kiểm trực tiếp 14:41:19Z); xảy ra ~4 phút TRƯỚC khi đợt 271 mở (14:35:51Z); /tmp WIPE #19 (bằng chứng trực tiếp: birth /tmp 14:32:09.784103590Z = boot+23,8 s, cùng mẫu birth /proc/1 +23,8 s; /tmp chỉ còn file sinh sau boot — `t10-271-poll.sh` + file đếm của T01-271); **nguyên nhân reboot CHƯA XÁC MINH ĐƯỢC** (không có lane nào chạy lúc 14:31:46Z; journal volatile chỉ giữ boot hiện tại; không có kit nào ghi trigger reboot); không ghi nhận tiến trình nào bị giết có tên (không có luồng nào chạy trong lúc #72 xảy ra — đợt 270 đã đóng, đợt 271 chưa mở).

## §4. GAP §197 — ĐÃ APPEND 14:46:13Z (TRƯỚC S1 DECODE-271)

- Điều kiện append (theo brief): §14.2-270 BẢN PARENT THẬT đã có trên đĩa lúc trích (md5 kiểm TRƯỚC khi trích, KHÔNG trích kit prep).
  - Aggregate-270: `docs/PHASE9_ROUND270_LIMITS.md` **98.333 B / md5 `d200b925`, 239 dòng (wc -l), §14.2 header dòng 219, 17 bullet (a)–(q) dòng 221–237** (định dạng `- (a) **…**`; dòng 220 là dòng trống sau header — GAP không lấy dòng trống này, theo đúng định dạng §196: header xong tới ngay bullet (a)). T10-270 KHÔNG TIMEOUT (đóng xong 11:26Z); parent ĐÓNG lượt main-chat 18:45 +07 10/12 → aggregate-270 98.333 B / `d200b925`, 239 dòng, 17 bullet (a)–(q); KHÔNG SẠCH; đợt sạch GIỮ 48; tổng điền sẵn GIỮ 41; (q) parent-270 = 73.
- Script append (`hidden_files/round271-t01/build-gap-271.py`, viết 14:45Z — TRƯỚC S1, gate CLEAR) tự kiểm trong code trước khi ghi: gate marker vắng + aggregate đúng 98.333 B / md5 `d200b925` / 239 dòng + header dòng 219 + đủ 17 bullet (a)–(q) đúng thứ tự; script dừng (exit 2) nếu gate bị chặn.
- Append 14:46:13Z (TRƯỚC S1 DECODE-271 — S1 đợt 270 mở ~16 phút sau khi đợt mở; gate CLEAR lúc append: không có marker DECODE-MEASURING/W1-ACTIVE live — kiểm 14:45:07Z + 14:46:24Z): GAP 2.483.802 B / `6b59f869`, 3.651 dòng → **2.511.919 B / `9c1b884d`**, 3.674 dòng (+23 dòng). §197 header dòng 3653 (3653–3674, 22 dòng); mỗi §197 = 17 bullet (a)–(q) + 4 bullet T01; §196 (dòng 3630) nguyên vẹn; 17 bullet (a)–(q) diff verbatim OK với aggregate (kiểm bằng code: GAP dòng 3654–3670 == aggregate dòng 221–237 từng chữ).
- §197 T01 bullets: Reboot #70–#72 (báo lại verdict parent cho #70/#71, báo cáo sự kiện #72) + Survey #252/#253 + Đối chiếu neo 270 + Nguồn. DECODE-271 CHƯA CHẠY lúc append nên §197 KHÔNG ghi tóm tắt DECODE-271 (khác §196 — append sau GO).
- T01-271 viết file: (1) build-gap-271.py 14:45Z — TRƯỚC S1 (SẠCH, gate CLEAR); (2) GAP append 14:46:13Z — TRƯỚC S1 (SẠCH); (3) LIMITS/.done/paths sau đó, TRƯỚC S1 (SẠCH — xem §8). **0 F cho T01 qua mọi cửa DECODE-271** (chưa có cửa nào mở lúc nộp cờ; T01 KHÔNG viết file nào sau khi S1 mở — xem §6).

## §5. Đối chiếu neo 270 (cho T10-271)

- Neo 270 tái hiện KHỚP TỪNG SỐ bằng đúng script đếm của chính parent (`hidden_files/round270-parent-close-REAL-PARENT/rr270-count.py`, chạy mới 14:40:5xZ trên đĩa; output `/tmp/rr270-count-fresh.out` IDENTICAL với `rr270-count.out` của parent từng số — diff rỗng):
  - **r270 = 15/35/35/31** (thread-only 13/27; per-file: closing 2, P1 2, P2 1, P3 3, P4 5, polish 6, T01 2, T1 1, T2 2, T4 2, T5 2, T56 2, T7 2, T8 1, T9 2 — tổng 35; không-mới 4: GAP, `Timeline.tsx`, `NestedClipPanel.tsx`, `i18n/index.ts`).
  - **111–270 = 1.784/5.323/4.759/4.540; 204–270 = 847/3.395/3.180/3.133; 1–270 = 2.432/11.193/7.523/7.523.**
  - **(q) parent-270 = 73** (T10-270 = 72 → parent-270 = 73).
- T10-270 kiểm độc lập (python + shell xcheck) cũng KHỚP từng số trên.
- Chờ push #12: đợt 264+265+266+268+269+270 = 85 batch / 201 entry / 189 distinct / 179 file mới (parent (c)-270 tính gộp) + 1 file oversize 6,4 MB chưa quyết + 3 file (GAP + `stabilizePreview.ts` + `preview.tsx` BẢN HIỆN TẠI) + 6 file polish ĐÃ stage trong đợt 270 (xem (q)-270).

## §6. DECODE-271 (ghi nhận; P3 phán chính thức)

- **CHƯA CHẠY lúc T01-271 nộp cờ (14:46Z).** S1 đợt 270 mở 08:51:37Z (~16 phút sau khi đợt mở 08:35:51Z); S1-271 dự kiến ~14:51Z. T01-271 KHÔNG viết file nào sau khi S1 mở — mọi file của T01 (script append, GAP, LIMITS, .done, paths) đều xong TRƯỚC S1. W1-ACTIVE vắng suốt (kiểm 14:42:00Z, 14:45:07Z, 14:46:24Z — không có marker ở repo-1, hidden_files).
- Caveat: quét F chính thức thuộc về P3-271; T01 không quét DECODE-271 (chưa mở lúc nộp).

## §7. Ghi chú khác + Cờ nộp

- **Marker stale DECODE-MEASURING từ đợt 269:** `hidden_files/round269-t4/ckpt-test-269/kit/DECODE-MEASURING`, 0 B, mtime 03:32:54Z 10/12 (trong kit checkpoint-test của T4-269) — STALE, không phải marker live của 271; mọi kiểm gate của T01 đều loại trừ đúng file này theo đường dẫn.
- **Không có kit mạo danh parent đợt 271 (kiểm 14:42Z):** không có thư mục `round271-parent*` nào trong `hidden_files/` (chỉ có các kit parent của đợt cũ tới `round270-parent-close-REAL-PARENT/`); `build-loop-log.md`: mục mở đợt 271 của cron worker hợp lệ — KHÔNG có mục mạo danh "Đợt 271 — ĐÓNG"; T01-271 KHÔNG đụng nhật ký ngày. T01-271 KHÔNG đụng `hidden_files/round270-parent-close-REAL-PARENT/` (chỉ đọc script đếm + output).
- **Runtime restart ×0 trong đợt 271** (không có reboot nào sau #72 tính tới lúc nộp cờ; session T01 không bị giết).
- T01-271 KHÔNG viết §14.2, không sửa MEMORY.md/AGENTS.md, không push, không release/tag, không code giả/mock, không dùng `pkill -f`.
- Lưu ý cho T10-271/parent: (1) #72 nguyên nhân CHƯA XÁC MINH ĐƯỢC — parent phán THẬT/KHÔNG ở §14.2-271 trên bằng chứng btime/boot_id + /tmp wipe #19; (2) POSTBOOT #252 PASS check-only T4 nhưng KHÔNG CÓ cờ file — T56-271/T5-271 phán FINAL; (3) cell #253 ĐANG REPLAY lúc T01 đo (1.527 dòng, chưa xong) — số dpkg cuối đợt sẽ khác, T56-271 đếm lại; (4) T01-271 append §197 TRƯỚC S1 nên §197 không có tóm tắt DECODE-271 (khác §196) — không phải thiếu sót, là lựa chọn tránh F kiểu F-270-T01-1.
- **F mới của T01 đợt này: KHÔNG CÓ (0 F).** T01-271 tự kiểm: mọi lần ghi đều có gate-check NGAY TRƯỚC (14:42:00Z, 14:45:07Z, 14:46:24Z) và đều TRƯỚC khi S1-271 mở.

## §8. Cờ nộp

1. `docs/PHASE9_ROUND271_T01_LIMITS.md` (file này).
2. `docs/PHASE9_ROUND271_T01_LIMITS.md.done` — 0 byte, tạo SAU lần sửa LIMITS cuối cùng.
3. `~/workspace/repo-1-push/paths-loop/phase9-round271-t01.txt` — NUL-delimited, trailing NUL, 2 entry text: `PHASE9_GAP_ANALYSIS.md`, `docs/PHASE9_ROUND271_T01_LIMITS.md` (GAP + LIMITS; KHÔNG binary, KHÔNG dist/, KHÔNG chrome-userdata).
