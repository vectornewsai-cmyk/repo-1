# PHASE9_ROUND272_T01_LIMITS.md — T01-272 (boot survey + GAP §198 + neo 271)

Đợt 272 — lượt cron 03:35:51 +07 11/12/2026 (mở 20:35:51Z 10/12/2026). Hạn cứng 23:35:51Z (06:35:51 +07 11/12). FREEZE ~22:35:51Z. Nộp trước FREEZE. 0 TBD.

## §0. Tóm tắt

- **Boot #255: survey 12/12 ĐẦY ĐỦ, đo trực tiếp 20:41:19–20:42:24Z.** Btime 1796934908 = 20:35:08Z, boot_id `a8df2a27-3538-45aa-bc52-d8f29e7a55f3`, kernel GIỮ 7.0.0-56-generic — KHỚP dự kiến trong brief từng số. Cell ĐÃ REPLAY XONG (dpkg.log 1.569 dòng / `e59b15fa`, entry đầu 20:35:41Z = boot+33s, entry cuối 20:37:44Z, không ghi thêm tới 20:42:24Z; GST 269 .so + gst-inspect CÓ; lib 6/6; cache 182 .deb). Cờ POSTBOOT #255: CHƯA CÓ (T56-272 phán; #255 còn sống lúc kiểm cuối 20:42:24Z → CHƯA FINAL).
- **Boot #254: survey từ HỒ SƠ (đã chết theo #74 → FINAL-eligible).** Btime 1796920434 = 16:33:54Z, boot_id `563108a1-e929-4e3e-a4d8-e218566caf9d`, kernel GIỮ 7.0.0-56-generic (T4 kiểm trực tiếp 16:36:24Z), sống 14.474 s (16:33:54Z → 20:35:08Z). POSTBOOT #254: PASS theo check-only T4 (poll #149 16:39:32Z, postboot_exit=0) — KHÔNG CÓ cờ file trên đĩa; T56-272 phán FINAL.
- **Reboot #74 — T01-272 chỉ BÁO CÁO SỰ KIỆN, KHÔNG phán THẬT/KHÔNG** (parent quyết ở §14.2-272); #72/#73 = THẬT theo parent (b)-271 (T01 chỉ ghi nhận). #74 (#254→#255, 20:35:08Z, ~43 giây TRƯỚC khi đợt mở, #254 sống 14.474 s; /tmp WIPE #21; nguyên nhân CHƯA XÁC MINH ĐƯỢC trên đĩa).
- **GAP §198: ĐÃ APPEND 20:45:20Z** (TRƯỚC S1 DECODE-272, gate CLEAR; GAP 2.511.919 B / `9c1b884d` → 2.546.553 B / `c09e8e34`; 3.674 → 3.696 dòng; §198 header dòng 3675). Trích CHỈ từ §14.2-271 bản parent thật (md5 kiểm TRƯỚC khi trích, 17 bullet (a)–(q) diff verbatim OK); KHÔNG trích kit prep; KHÔNG tự phán đợt sạch/pre-fill.
- **Neo 271 tái hiện KHỚP TỪNG SỐ** bằng đúng script đếm của chính parent (`rr271-count.py`, chạy mới — output IDENTICAL với `rr271-count.out` của parent): r271 = 14/50/30/28; 111–271 = 1.798/5.373/4.787/4.568; 204–271 = 861/3.445/3.208/3.161; 1–271 = 2.446/11.243/7.551/7.551; (q) parent-271 = 75.
- **Không có kit mạo danh parent đợt 272** (kiểm 20:43Z — xem §7). Chốt chặn `round-in-progress.md`: KHÔNG tồn tại lúc mở đợt (kiểm 20:40Z).

## §1. Survey boot #255 (đang sống lúc đo — đo trực tiếp 20:41:19–20:42:24Z)

Đọc trực tiếp, KHÔNG qua trung gian. 12/12 nguồn khớp nhau:

| # | Nguồn | Giá trị |
|---|---|---|
| 1 | `/proc/stat` btime | 1796934908 = 20:35:08Z (kiểm 20:41:24Z) |
| 2 | `/proc/sys/kernel/random/boot_id` | a8df2a27-3538-45aa-bc52-d8f29e7a55f3 |
| 3 | `uptime -s` | 2026-12-10 20:35:08 |
| 4 | `uptime` | up 6 min 16 s @20:41:24Z (375,96 s → 20:35:08Z) |
| 5 | `/proc/uptime` | 375,96 s @20:41:24Z → 20:35:08Z |
| 6 | `stat /proc/1` | Modify 2026-12-10 20:35:25.794936771 +0000 (+17,8 s sau btime) |
| 6b | `/proc/1/stat` starttime | 1724 tick, CLK_TCK=100 → 17,24 s sau boot → 20:35:25,2Z (≈ stat 20:35:25,8Z, lệch 0,6 s) |
| 7 | `uname -r` | 7.0.0-56-generic (GIỮ) |
| 8 | `journalctl --list-boots` | chỉ idx 0 = a8df2a27… (#255); `journalctl -b -1` trống ("No journal boot entry found") |
| 9 | Journal entry sớm nhất #255 | 20:35:26Z "Journal started" |
| 10 | `last reboot` | 1 dòng: system boot 7.0.0-56-generic Thu Dec 10 20:35 still running |
| 11 | wtmp begins | Thu Dec 10 20:35:25 2026 (`who -b`: system boot Dec 10 20:35) |
| 12 | Cờ POSTBOOT #255 | CHƯA CÓ — find toàn hidden_files 20:42Z: không có `POSTBOOT_PASS-a8df2a27*` nào; T56-272 phán PASS/FINAL; #255 còn sống lúc kiểm cuối 20:42:24Z → CHƯA FINAL |

- Đối chiếu dự kiến trong brief: btime 1796934908, boot_id a8df2a27… — KHỚP TỪNG SỐ (kiểm chứng độc lập).
- Cell-health #255 (đo ~20:41–20:42Z, boot+6–7m): **cell ĐÃ REPLAY XONG** — dpkg.log 1.569 dòng / md5 `e59b15fa`, entry đầu 20:35:41Z = boot+33s, entry cuối 20:37:44Z (trigproc libc-bin), mtime 20:37:44 không đổi khi kiểm lại 20:42:24Z (~4m40s yên) + 0 tiến trình apt/dpkg đang chạy; `/var/log/apt/history.log` TỒN TẠI (39.457 B, mtime 20:37, 52 Start-Date, entry đầu 20:36:03Z); GST 269 .so (`/usr/lib/x86_64-linux-gnu/gstreamer-1.0/`) + `gst-inspect-1.0` CÓ (1.24.2); lib 6/6 (libavcodec.so.60, libavformat.so.60, libavutil.so.58, libswscale.so.7, libswresample.so.4, libavfilter.so.11); cache 182 .deb; MemAvailable 977.096 kB @20:41:24Z. Lưu ý: dpkg.log #255 chỉ chứa entry từ 20:35:41Z trở đi (log reset theo boot khi replay — cùng mẫu #251/#253); 1.569 dòng = đúng số dòng cuối của #251/#252/#253 (cùng replay baseline).
- Watcher: gen 22 (pid 23264, spawn 14:50:37Z trên #253) chết theo #73; không có watcher nào chạy trên #255 lúc đo — T56-272 spawn + đánh số gen.
- #255 vẫn sống lúc kiểm cuối 20:42:24Z (btime/boot_id xác nhận lại, KHÔNG có reboot #75).

## §2. Survey boot #254 (đã chết — chỉ còn hồ sơ) + #253 (tóm tắt)

### #254 — hồ sơ, KHÔNG survey live được (nguồn từ hồ sơ đĩa + lane 271)
- Btime 1796920434 = 16:33:54Z, boot_id `563108a1-e929-4e3e-a4d8-e218566caf9d` — bằng chứng đĩa: T4 `poll-t4.log` BOOT-DOI RESUME poll #144 16:36:31Z ("boot-hien-tai=563108a1 btime=2026-12-10T16:33:54Z boot-trong-log-cuoi=ce8080be"); T4-271 LIMITS §2.7: kiểm trực tiếp `/proc/stat` + `boot_id` lúc 16:36:24Z.
- **Kernel #254 GIỮ 7.0.0-56-generic** (T4 kiểm trực tiếp 16:36:24Z; parent (b)-271: "Kernel 7.0.0-56-generic trên #254").
- Cell ĐÃ REPLAY: T4 poll #145 16:36:31Z ghi dpkg_lines=1.379 (apt=2, replay đang chạy) → poll #146 16:37:16Z dpkg_lines=1.569, apt=0 — replay XONG trong ~45 s (nhanh hơn nhiều so với #252 ~14 phút và #253 ~6m40s).
- POSTBOOT #254: **PASS theo check-only T4** (poll #149 16:39:32Z: postboot_exit=0, gate0=T4-check-only, RAM 1.241 MB, load1 0,57; log `postboot-t4-271-gate0wait-i2-149.log`; gate0=T4-check-only ở 28 poll #149–#176) — **KHÔNG CÓ cờ file `POSTBOOT_PASS-563108a1` nào trên đĩa** (find toàn hidden_files 20:42Z; cờ T56 duy nhất của đợt 271 là `POSTBOOT_PASS-ce8080be` cho #253). T56-272 phán FINAL khi #254 chết (theo giao (g)-271/(q)-271).
- T4 polls trên #254: #145–#176 (32 poll liên tục; poll cuối #176 16:59:52Z, RAM 496 MB, load1 0,19/load5 0,24, blockers=0, tree=30fe95fd); t5flag=chua-co suốt 32 poll (T56-271 chưa viết cờ cho #254 lúc poller thoát 17:00Z).
- T9 driver-253 đã done 15:33:01Z; không còn driver nào chạy trên #253; T9-271 ghi "T9-272 chỉ cần driver-254 khi có reboot mới" — T9-272 theo dõi.
- #254 chết 20:35:08Z theo #74, sống 14.474 s (16:33:54Z → 20:35:08Z = 4h01m14s). Trong đời #254 sau 17:00Z (poller T4 thoát) tới 20:35:08Z không có lane nào chạy (đợt 271 đã đóng 17:31:43Z) — không có log nào ghi hoạt động trong khoảng này ngoài cron worker mở đợt 272 lúc 20:35:51Z (sau #74).

### #253 — tóm tắt (hồ sơ T01-271 + parent (b)/(g)-271; T01-272 KHÔNG đo lại boot đã chết)
- #253: btime 1796913106 = 14:31:46Z, boot_id `ce8080be-2d4a-4c26-98f1-917a37bf4c2a`, kernel GIỮ; cell ĐÃ REPLAY (dpkg 1.569 dòng / `bf23f424`, cache 180, lists 37, GST 269 .so, REPLAY_DONE 14:50:37Z watcher gen 22, postboot check-only poll0 exit 0 14:50:38Z log 816 B / `5eb27311`); POSTBOOT #253: cờ `POSTBOOT_PASS-ce8080be` 1.379 B / `f4461fdc`, mtime 15:35Z (T56-271) — parent (g)-271: PASS (chưa FINAL — còn sống lúc đóng); T56-272/T5-272 phán FINAL khi #253 chết (theo giao (g)-271). T9 driver-253 done 15:33:01Z; ENOSPC #253 = 0 (3/3 điểm, T9-271 phán). #253 chết 16:33:54Z theo #73, sống 7.328 s.

## §3. Reboot #72–#74 — báo cáo (parent phán cuối)

### #72/#73 — THẬT theo parent (b)-271 (T01-272 báo lại, KHÔNG phán lại)
- #72 (#252→#253, 14:31:46Z, ~4 phút TRƯỚC khi đợt 271 mở, #252 sống 14.514 s, btime #253 1796913106, boot_id ce8080be; kernel #253 GIỮ; /tmp WIPE #19); #73 (#253→#254, 16:33:54Z, SAU FREEZE, GIỮA đợt 271, #253 sống 7.328 s, btime #254 1796920434, boot_id 563108a1; giết sleep process của T10 + poller T10 đầu tiên + poller T4 i1 + monitor + session T4; T4 resume i2 16:36:31Z từ checkpoint persistent, 0 poll mất trừ khe ~2 phút; /tmp WIPE #20); kernel GIỮ 7.0.0-56-generic xuyên suốt #253/#254.

### #74 (#254→#255, 20:35:08Z) — T01-272 BÁO CÁO SỰ KIỆN, KHÔNG PHÁN THẬT/KHÔNG (parent quyết ở §14.2-272)
- Btime #255 1796934908, boot_id `a8df2a27-3538-45aa-bc52-d8f29e7a55f3` (T01-272 kiểm trực tiếp 20:41:19Z + khớp brief mở đợt); #254 sống 14.474 s (16:33:54Z → 20:35:08Z = 4h01m14s); kernel #255 GIỮ 7.0.0-56-generic (kiểm trực tiếp 20:41:19Z); xảy ra ~43 giây TRƯỚC khi đợt 272 mở (20:35:51Z); /tmp WIPE #21 (bằng chứng trực tiếp: birth /tmp 20:35:25.791905094Z = boot+17,8 s, cùng mẫu birth /proc/1 +17,8 s; /tmp chỉ còn 4 thư mục socket X sinh sau boot — `.ICE-unix`, `.X11-unix`, `.XIM-unix`, `.font-unix` — 0 file thực); **nguyên nhân reboot CHƯA XÁC MINH ĐƯỢC** (không có lane nào chạy lúc 20:35:08Z; journal volatile chỉ giữ boot hiện tại; không có kit nào ghi trigger reboot); không ghi nhận tiến trình nào bị giết có tên (không có luồng nào chạy trong lúc #74 xảy ra — đợt 271 đã đóng, đợt 272 chưa mở).

## §4. GAP §198 — ĐÃ APPEND 20:45:20Z (TRƯỚC S1 DECODE-272)

- Điều kiện append (theo brief): §14.2-271 BẢN PARENT THẬT đã có trên đĩa lúc trích (md5 kiểm TRƯỚC khi trích, KHÔNG trích kit prep).
  - Aggregate-271: `docs/PHASE9_ROUND271_LIMITS.md` **97.514 B / md5 `42193142`, 195 dòng (wc -l), §14.2 header dòng 175, 17 bullet (a)–(q) dòng 177–193** (định dạng `- (a) **…**`; dòng 176 là dòng trống sau header — GAP không lấy dòng trống này, theo đúng định dạng §197: header xong tới ngay bullet (a)). T10-271 KHÔNG TIMEOUT (đóng xong 17:31:43Z); parent ĐÓNG lượt main-chat 00:52 +07 11/12 → aggregate-271 97.514 B / `42193142`, 195 dòng, 17 bullet (a)–(q); ĐỢT SẠCH #49, KHÔNG phải điền sẵn; đợt sạch 48 → 49; tổng điền sẵn GIỮ 41; (q) parent-271 = 75.
- Script append (`hidden_files/round272-t01/build-gap-272.py`, viết 20:44Z — TRƯỚC S1, gate CLEAR) tự kiểm trong code trước khi ghi: gate marker vắng + aggregate đúng 97.514 B / md5 `42193142` / 195 dòng + header dòng 175 + đủ 17 bullet (a)–(q) đúng thứ tự; script dừng (exit 2) nếu gate bị chặn.
- Append 20:45:20Z (TRƯỚC S1 DECODE-272 — S1 đợt 271 mở ~14:51Z, ~16 phút sau khi đợt mở; gate CLEAR lúc append: không có marker DECODE-MEASURING/W1-ACTIVE live — kiểm 20:43:28Z + 20:45:28Z; marker duy nhất là file stale đợt 269 trong kit checkpoint-test, mtime 03:32:54Z 10/12 — xem §7): GAP 2.511.919 B / `9c1b884d`, 3.674 dòng → **2.546.553 B / `c09e8e34`**, 3.696 dòng (+22 dòng). §198 header dòng 3675 (3675–3696, 22 dòng); mỗi §198 = 17 bullet (a)–(q) + 4 bullet T01; §197 (dòng 3653) nguyên vẹn; 17 bullet (a)–(q) diff verbatim OK với aggregate (kiểm bằng code: GAP dòng 3676–3692 == aggregate dòng 177–193 từng chữ).
- §198 T01 bullets: Reboot #72–#74 (báo lại verdict parent cho #72/#73, báo cáo sự kiện #74) + Survey #255/#254/#253 + Đối chiếu neo 271 + Nguồn. DECODE-272 CHƯA CHẠY lúc append nên §198 KHÔNG ghi tóm tắt DECODE-272 (khác §196 — append sau GO).
- T01-272 viết file: (1) build-gap-272.py 20:44Z — TRƯỚC S1 (SẠCH, gate CLEAR); (2) GAP append 20:45:20Z — TRƯỚC S1 (SẠCH); (3) LIMITS/.done/paths sau đó, TRƯỚC S1 (SẠCH — xem §8). **0 F cho T01 qua mọi cửa DECODE-272** (chưa có cửa nào mở lúc nộp cờ; T01 KHÔNG viết file nào sau khi S1 mở — xem §6).

## §5. Đối chiếu neo 271 (cho T10-272)

- Neo 271 tái hiện KHỚP TỪNG SỐ bằng đúng script đếm của chính parent (`hidden_files/round271-parent-close-REAL-PARENT/rr271-count.py`, chạy mới 20:42:09Z trên đĩa; output `/tmp/rr271-count-fresh.out` IDENTICAL với `rr271-count.out` của parent từng số — diff rỗng):
  - **r271 = 14/50/30/28** (thread-only 13/48; per-file: closing 2, P1 3, P2 1, P3 3, P4 25, T01 2, T1 1, T2 2, T4 2, T5 2, T56 2, T7 2, T8 1, T9 2 — tổng 50; không-mới 2: GAP, `apps/web/src/preview.tsx`).
  - **111–271 = 1.798/5.373/4.787/4.568; 204–271 = 861/3.445/3.208/3.161; 1–271 = 2.446/11.243/7.551/7.551.**
  - **(q) parent-271 = 75** (T10-271 = 74 → parent-271 = 75).
- T10-271 kiểm độc lập (python + shell xcheck) cũng KHỚP từng số trên.
- Chờ push #12: đợt 264+265+266+268+269+270+271 = 99 batch / 251 entry / 217 distinct / 207 file mới (parent (c)-271 tính gộp) + 1 file oversize 6,4 MB chưa quyết + 3 file (GAP + `stabilizePreview.ts` + `preview.tsx` BẢN HIỆN TẠI) — T10-272: KHÔNG stage thêm gì chờ push #12.

## §6. DECODE-272 (ghi nhận; P3 phán chính thức)

- **CHƯA CHẠY lúc T01-272 nộp cờ (20:45–20:46Z).** S1 đợt 271 mở ~14:51Z (~16 phút sau khi đợt mở 14:35:51Z); S1-272 dự kiến ~20:51Z. T01-272 KHÔNG viết file nào sau khi S1 mở — mọi file của T01 (script append, GAP, LIMITS, .done, paths) đều xong TRƯỚC S1. W1-ACTIVE vắng suốt (kiểm 20:43:28Z, 20:45:28Z — không có marker ở repo-1, hidden_files, ngoại trừ file stale đợt 269).
- Caveat: quét F chính thức thuộc về P3-272; T01 không quét DECODE-272 (chưa mở lúc nộp).

## §7. Ghi chú khác + Cờ nộp

- **Marker stale DECODE-MEASURING từ đợt 269:** `hidden_files/round269-t4/ckpt-test-269/kit/DECODE-MEASURING`, 0 B, mtime 03:32:54Z 10/12 (trong kit checkpoint-test của T4-269) — STALE, không phải marker live của 272; mọi kiểm gate của T01 đều loại trừ đúng file này theo đường dẫn.
- **Không có kit mạo danh parent đợt 272 (kiểm 20:43Z):** không có thư mục `round272-parent*` nào trong `hidden_files/` (chỉ có các kit lane đợt 272: round272-p2, round272-p2-postfix, round272-p3, round272-t10, round272-t4); `build-loop-log.md`: mục mở đợt 272 của cron worker hợp lệ ("Đợt 272 — ĐANG CHẠY", dòng 14665) — KHÔNG có mục mạo danh "Đợt 272 — ĐÓNG"; T01-272 KHÔNG đụng nhật ký ngày. T01-272 KHÔNG đụng `hidden_files/round271-parent-close-REAL-PARENT/` (chỉ đọc script đếm + output).
- **Runtime restart ×0 trong đợt 272** (không có reboot nào sau #74 tính tới lúc nộp cờ; session T01 không bị giết).
- T01-272 KHÔNG viết §14.2, không sửa MEMORY.md/AGENTS.md, không push, không release/tag, không code giả/mock, không dùng `pkill -f`.
- Lưu ý cho T10-272/parent: (1) #74 nguyên nhân CHƯA XÁC MINH ĐƯỢC — parent phán THẬT/KHÔNG ở §14.2-272 trên bằng chứng btime/boot_id + /tmp wipe #21; (2) POSTBOOT #254 PASS check-only T4 nhưng KHÔNG CÓ cờ file — T56-272 phán FINAL; (3) cell #255 ĐÃ REPLAY XONG lúc T01 đo (1.569 dòng, yên từ 20:37:44Z) — khác #253 lúc T01-271 đo (đang replay); (4) T01-272 append §198 TRƯỚC S1 nên §198 không có tóm tắt DECODE-272 (khác §196) — không phải thiếu sót, là lựa chọn tránh F kiểu F-270-T01-1.
- **F mới của T01 đợt này: KHÔNG CÓ (0 F).** T01-272 tự kiểm: mọi lần ghi đều có gate-check NGAY TRƯỚC (20:43:28Z, 20:45:28Z) và đều TRƯỚC khi S1-272 mở.

## §8. Cờ nộp

1. `docs/PHASE9_ROUND272_T01_LIMITS.md` (file này).
2. `docs/PHASE9_ROUND272_T01_LIMITS.md.done` — 0 byte, tạo SAU lần sửa LIMITS cuối cùng.
3. `~/workspace/repo-1-push/paths-loop/phase9-round272-t01.txt` — NUL-delimited, trailing NUL, 2 entry text: `PHASE9_GAP_ANALYSIS.md`, `docs/PHASE9_ROUND272_T01_LIMITS.md` (GAP + LIMITS; KHÔNG binary, KHÔNG dist/, KHÔNG chrome-userdata).
