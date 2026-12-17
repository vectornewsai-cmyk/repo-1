# T56-266 — Harness / STALE / POSTBOOT / watcher — ĐỢT 266

# Nộp: 13:39Z 09/12/2026 (20:39 +07). Đợt mở 11:35:51Z 09/12/2026 (18:35:51 +07); hạn cứng 14:35:51Z; hạn nộp cờ ~13:35:51Z — NỘP TRỄ ~3 phút so với hạn mềm (do chờ T8 xong + T4 W1 chặn prune; xem §5/§8).
# Boot lúc nộp: #240, btime 1796817232 = 11:53:52Z, boot_id 09416c60-d2ad-48d9-bf85-4e96d0104f2d (kiểm trực tiếp, xem §2).
# REBOOT #59 (#239→#240, 11:53:52Z) xảy ra TRONG đợt, TRONG cửa DECODE-266 D1a (không phải S1 — xem §10) — T56 KHÔNG phán #59 THẬT/KHÔNG (parent quyết ở §14.2-266).

## §1. Verdict (tóm tắt)

- **POSTBOOT #239 = PASS FINAL (xác nhận độc lập):** cờ `POSTBOOT_PASS-41c46b4e` 1.298 B / md5 `7988b1dfdfa36668cc37d7522e50c82f`, mtime 09:58:12Z (kit round265-t56); #239 chết 11:53:52Z theo #59, sống 7.387 s → FINAL-eligible. KHỚP T2-266 §5 (đề xuất FINAL) và parent (d)-265 từng số.
- **POSTBOOT #240 = PASS, CHƯA FINAL** (#240 còn sống lúc viết): cờ `POSTBOOT_PASS-09416c60` 1.288 B / `3755a24523372ed4e5361eff6022dda3`, viết 12:32Z; poll0/poll2 816 B / `95cece84` (12:02:45Z/12:02:54Z).
- **Watcher:** gen 12 kết thúc ĐÚNG HẠN 11:35:51Z (không chết theo #59); gen 13 (pid 457742, spawn 11:41:44Z) CHẾT theo #59; gen 14 (pid 4954, spawn 11:57:11Z) ĐANG CHẠY trên #240, REPLAY_DONE 12:30:59Z.
- **Harness 5 pha của T56: 0 pha trên #239** (chưa chạy pha nào trước #59); **toàn bộ 5 pha chạy trên #240, 5/5 KHÔNG FAIL** (wk 84l10, wk 85m4, cr 84l10, cr 85m4, cr 86n2 — đều exit 0; wk 86n2 bỏ qua theo thiết kế; ALL DONE 13:32:25Z; xem §5). Launch lần 1 (12:44:52Z) bị abort vì Xvfb :199 đang bị T8 giữ; chạy lại thành công 13:18:53Z sau khi T8 xong (ALL DONE 12:58:28Z).
- **O8 trên #240: FULL PASS 21/21×3** (đối chứng — chuỗi theo owner T8): WebKit att1 21/21 (13:14:00–13:15:26Z), WebKit att2 21/21 (13:15:26–13:17:20Z), Chromium 21/21; O8 DONE 13:18:40Z; bundle preview.tsx `35acf423…`, o8w `4994b4fc…` (xem §5).
- **STALE 26 → 27 (chính thức):** ACQ 1.472, REL 1.445, orphans 27 (13:38:16Z) — +1 orphan mới `t8-round266` 11:48:33Z port 5390 (lock harness T8 trước #59, chết theo #59 không REL). Prune 135 chạy xong 13:38:15Z (deleted 0) — xem §8.
- **F-265-T56-2 — CƠ CHẾ ĐÃ LÀM RÕ → ĐỀ XUẤT ĐÓNG phần cơ chế** (xem §4.3: bằng chứng định lượng đầy đủ; fix cho T56-267).
- **F mới của T56 đợt này: 0** (tính tới lúc nộp — kit dựng trước S1; spawn gen 14 stdout→/dev/null; poll0/selfcheck qua /tmp trong D1 rồi copy sau GO; suites/O8/harness sau GO; P3 quét scan-2 xác nhận T56 vắng mặt mọi cửa — xem §10).
- **Đính chính 2 điểm trong cập nhật khẩn của parent + LIMITS T2-266** (xem §4.1, §10.2): (a) gen 12 KHÔNG chết theo #59 (kết thúc đúng hạn 11:35:51Z); (b) kiếp chết theo #59 là gen 13 (pid 457742), không phải gen 11 (chết #58) hay gen 12. **Rút lại đính chính (c) trong bản nháp:** marker DECODE đặt lần đầu **11:45:10Z** (S1 theo định nghĩa đứng của P3 §13.2) rồi bị xóa 11:48:18Z và đặt lại 11:49:20Z (D1a) — quan sát "marker 11:45Z" của tôi là ĐÚNG; birth 11:49:20Z mà T2/T1/T01 stat được là bản đặt lại của D1a (P3 §13.3 đã trích bản nháp của tôi và giải thích).

## §2. POSTBOOT — #239 FINAL, #240 PASS (chưa FINAL)

### #239 — PASS FINAL (xác nhận độc lập)
- Cờ `round265-t56/POSTBOOT_PASS-41c46b4e`: **1.298 B / md5 `7988b1dfdfa36668cc37d7522e50c82f`**, mtime 09:58:12Z — kiểm trực tiếp trên đĩa 11:47:28Z (trước #59) và lại sau #59: KHỚP parent (d)-265 từng số.
- Log poll `t5-postboot-poll0-41c46b4e.log` (gen 12): 816 B / `5736831f`, `KET LUAN: DU DIEU KIEN chay WebKit (boot 2026-12-09 09:50:45)`.
- #239 chết **11:53:52Z** theo #59 (btime #240 1796817232; boot_id đổi `41c46b4e` → `09416c60`), sống **7.387 s** (09:50:45Z → 11:53:52Z = 2h03m07s) — KHỚP parent (b)-265, T01-266 §3, T1-266 §4, T2-266 §0 (4 nguồn độc lập).
- → **FINAL-eligible; T56-266 xác nhận FINAL** (đồng ý đề xuất T2-266 §5).

### #240 — PASS, CHƯA FINAL
- Boot #240: btime 1796817232 = 11:53:52Z, boot_id `09416c60-d2ad-48d9-bf85-4e96d0104f2d`; /proc/1 start 11:54:16Z (+24 s).
- poll0 (ghi ra /tmp trước vì marker DECODE stale, copy vào kit sau GO): **exit 0, 816 B / `95cece84`, 12:02:45Z** (boot+8m53s), `KET LUAN: DU DIEU KIEN chay WebKit (boot 2026-12-09 11:53:52)`.
- poll2: **exit 0, 816 B / `95cece84`, 12:02:54Z, byte-identical poll0.**
- selfcheck ra /tmp (929 B, `selfcheck-d3CxoU.txt`, 12:03:01Z): 6/6 lib, GST 269, libgst\* 79, dpkg 1569, cache 180, lists 39, MemAvailable 2.076 MB, Balloon 4.419.868 kB → copy vào kit `smoke/selfcheck-postboot-266t56-boot09416c60.txt` (929 B / `a1462dad`, chmod 644) sau GO.
- Cờ `round266-t56/POSTBOOT_PASS-09416c60`: **1.288 B / `3755a24523372ed4e5361eff6022dda3`, viết 12:32Z** (ghi "chua FINAL — #240 con song luc viet"). T01-266 §2 kiểm trực tiếp 12:34:48Z: KHỚP.
- File check-only của gen 14 `t5-postboot-poll0-09416c60.log`: 816 B / `95cece84`, byte-identical poll0.
- #240 còn sống lúc nộp → **CHƯA FINAL**; T56-267 phán FINAL khi #240 chết.

## §3. Replay — #239 (đợt 265) + #240

### #239 (đo bởi T56-265, ghi lại)
- 1.569 dòng, md5 `2db9de0b`; xong 3m22s (T5-265 phán FINAL).

### #240 (đo trực tiếp đợt này)
- dpkg: 305 dòng 11:56:08Z → 548 11:57:11Z → 1.326 12:00:32Z (apt pids 7849/7941 đang chạy) → **1.569 dòng 12:01:49Z, md5 `414c2a19`**, không apt/dpkg sau đó.
- Entry đầu 11:55:00Z (boot+68s), cuối 12:01:49Z (boot+7m57s, **6m49s**; chậm hơn #238 3m51s / #239 3m22s nhưng tăng đều, không đóng băng). Gói cuối libc-bin 2.39-0ubuntu8.13. GST 269, cache 180, lists 39. Không repair, không stall.
- Gen 14 ghi **REPLAY_DONE 12:30:59Z** (sau GO; xem §4.2) — replay đã ổn định từ 12:01:49Z, REPLAY_DONE chỉ được ghi khi gate CLEAR (đúng thiết kế MONITOR_ONLY).

## §4. Watcher — gen 12/13/14 + F-265-T56-1 + F-265-T56-2

### §4.1 Gen 12 — kết thúc ĐÚNG HẠN, không chết theo #59
- Gen 12 (pid 8377, spawn 09:56:28Z trên #239): log `replay-watch-265.log` kết `REPLAY-WATCH-265-END han cung 11:35:51Z` lúc 11:36:13Z; ps 11:39Z xác nhận pid 8377 không còn.
- **Gen 12 kết thúc đúng hạn thiết kế (END_EPOCH 11:35:51Z), KHÔNG chết theo #59** — đính chính cập nhật khẩn của parent ("gen 12 (pid 8377) CHẾT theo #59" là SAI) và T2-266 §0 ("watcher kiếp 11 của T56-265" chết theo #59 cũng SAI số hiệu — gen 11 chết theo #58, xem T01-266 §3).

### §4.2 Gen 13 + gen 14 (đợt này)
- **Gen 13: pid 457742, spawn 11:41:44Z** (`setsid nohup`, đường dẫn tuyệt đối), boot #239. START log, init 1569/`2db9de0b`, REPLAY_DONE ngay poll 1, check-only poll0 exit 0, OBSERVE-ONLY 11:41:45Z. Gate đúng trong cửa DECODE (poll cuối ghi được 11:44:46Z; W1-SKIP-SUMMARY 11:48:47Z 7 skip; poll ghi được 11:49:17Z khi cửa hé mở). **CHẾT theo #59** (log dừng 11:49:17Z).
- **Gen 14: pid 4954, spawn 11:57:11Z** (`setsid nohup`, stdout/stderr → /dev/null vì marker DECODE stale), boot #240. Header script viết lại sau GO cho đúng gen 14/#240. Poll 12:30:59Z (boot 09416c60, 1569/`414c2a19`), **REPLAY_DONE 12:30:59Z** + check-only poll0 exit 0 + OBSERVE-ONLY 12:31:00Z, **W1-SKIP-SUMMARY 125 skip** (khớp: ~11 skip poll lúc replay + ~114 skip poll+REPLAY lúc ổn định mà cửa đóng — chứng tỏ F-244-T56-17 hoạt động đúng), poll 12:31:30Z. Còn sống lúc viết nháp.
- Kit round266-t56 dựng từ round265-t56 (copy 27 file script/py/mjs, đổi tên + sed định danh; `bash -n`/`python ast`/`node --check` OK); drivers re-baseline sang #240 sau GO (sed boot_id + btime; `bash -n` OK).

### §4.3 F-265-T56-2 — CƠ CHẾ IM LẶNG CỦA GEN 10 TRÊN #237: ĐÃ LÀM RÕ → ĐỀ XUẤT ĐÓNG PHẦN CƠ CHẾ
- Neo parent §14.2-265: gen 10 im lặng trên #237 — nhánh REPLAY_DONE đã chứng minh đúng bằng gen 11/12; cơ chế im lặng VẪN chưa rõ — GIỮ MỞ phần cơ chế.
- Đối chiếu log gen 10 (`round264-t56/replay-watch-264.log`, 116 dòng: 12 poll gen 9 trên #236 + 96 poll gen 10 trên #237) với gen 11/12 và script watcher-264 (logic GIỐNG HỆT script 265, MONITOR_ONLY=1).
- Gen 10: **0 STALL-OBSERVED + 0 REPLAY_DONE cho #237**, dù: poll 06:59:03Z dpkg 2 dòng đóng băng ~4.100 s, apt=[] (đủ điều kiện STALL); 63 poll từ 07:14:48Z đều 889 dòng, apt/apt2/dpkg đều trống (đủ điều kiện REPLAY_DONE) — không kích lần nào.
- T56-264 LIMITS §13: **quota EDQUOT chặn ghi 06:12Z → dọn ~07:14Z** (btrfs quota, không phải hết đĩa; ghi cuối thành công 05:52:36Z; ghi đầu thất bại quan sát được 06:12:10Z; ENOSPC #237 journal 15 lần tới 07:32Z, đầu 05:52:45Z).
- Bằng chứng định lượng (đếm bằng python trên log):
  1. W1-SKIP-SUMMARY 06:59:03Z ghi **88 skip = đúng số poll bị nuốt 06:14:44–06:58:33Z ở mức +1/lần** → nhánh STALL KHÔNG chạy trong cửa đó → `stall_reported` đã = 1 (latched) **trước 06:14:44Z**.
  2. **0 poll ghi được trong 05:52:36Z–06:14:14Z** (cửa mute ~21m38s ≈ 43 poll) dù cửa mở (nếu bị nuốt bởi gate thì tổng skip phải ~131 chứ không phải 88) → các lần ghi đã thử và **thất bại câm do quota**.
  3. Poll STALL-đủ-điều-kiện đầu tiên ~06:05:05Z (boot+15m = 06:04:44Z; frozen ~860 s; lines=2; không apt) nằm trong cửa mute: `log()` ghi thất bại nhưng `skipped_w1` không đổi → guard F-245-T56-18 (`skipped_w1 == _s0`) đánh giá TRUE → latch `stall_reported=1, done=1`. Từ đó khối `if [ done = 0]` bị bỏ qua vĩnh viễn → không STALL 06:59:03Z, không REPLAY_DONE 07:15:19Z+.
  - Loại trừ: ALREADY-PASS không kích (không có file `POSTBOOT_PASS` trần ở round264/263/262-t56; pattern dòng đầu cũng không khớp cờ có hậu tố); REPLAY_DONE không thể latch trước (lines=2 trong cửa mute).
  - Nguyên nhân góp: W1_PATHS của gen 10 thiếu round264-t4/round264-p3 (marker S1-264 không được kiểm) → cửa mở trong lúc quota, phơi điểm mù ghi-lỗi.
- **Kết luận: đề xuất ĐÓNG phần cơ chế của F-265-T56-2.** Fix cho T56-267: (1) `log()` phải báo lỗi ghi; nhánh STALL/REPLAY chỉ latch `done` khi dòng THẬT SỰ ghi được (kiểm tra đuôi log); (2) W1_PATHS đủ đường đợt hiện tại (đã có từ 265).
- Đính chính bản ghi T56-264: claim "mọi poll bị DECODE nuốt tới 06:58:58Z" là SAI — poll 05:53–06:14Z đã thử ghi với cửa mở và thất bại (quota); ghi tiếp tục lẻ tẻ từ 06:14:14Z và liên tục từ 06:59:03Z (không phải chỉ sau ~07:14Z). Gen 9 poll cuối 05:47:10Z thuộc F-264-T56-1 (không phải nhiệm vụ của tôi).

### §4.4 F-265-T56-1 (ghi nhận, không phán lại)
- Lệch đồng hồ xuyên-boot ~16–40 s ("linger sau btime" chỉ là lệch đồng hồ) — parent (b)-265 đã ghi; T01-266 §3 ghi lệch ~40–45 s ở #58. T56-266 không phán lại.

## §5. Harness 5 pha + O8 trên #240 — XONG (toàn bộ trên #240; 0 pha trên #239)

### §5.1 Harness 5 pha — 5/5 KHÔNG FAIL (ALL DONE 13:32:25Z)
- **Launch lần 1 (ABORT): 12:44:52Z.** Driver `run-webkit-266t56-5pha.sh` chạy CHECK-FRESH-OK + BOOT-CHECK-OK (boot #240 khớp) rồi gặp `Xvfb :199 KHONG len` ("Server is already active for display 199") và thoát — **T8-266 đã khởi động lại harness của họ lúc ~12:38Z** (pid 32928, Xvfb :199 pid 32964, giữ vite lock port 5490) và đang chạy giữa chừng (cr 85m4 start 12:49:36Z). Lỗi ở tôi: launch khi chưa kiểm lại :199/lock (lần kiểm cuối 12:34:32Z thấy trống; T8 khởi động 12:38Z). Driver thoát sạch: không giữ lock, không ghi kết quả pha nào; chỉ để lại `smoke/run-webkit-summary.txt` (header abort) + `smoke/phase-gate-266t56.log` (được ghi đè khi chạy lại); RAM sampler pgid 40562 đã chết cùng driver (kiểm ps: không còn).
- **T8 xong 12:58:28Z** (ALL DONE, ec webkit 84l10=0 85m4=0 86n2=-1; chromium 84l10=0 85m4=0 86n2=0; lock nhả, :199 trống) — nhưng waiter của tôi kiểm sai điều kiện (`[ ! -d /tmp/.vite-lock-v2 ]` — thư mục lock TỒN TẠI cả khi trống) nên chờ thừa tới 13:13:26Z mới phát hiện T8 đã xong. Bài học: kiểm TRỐNG bằng lệnh status, không kiểm thư mục.
- **Launch lần 2 (THÀNH CÔNG): start 13:18:53Z, ALL DONE 13:32:25Z** (13m28s; driver pid 72707; Xvfb :199 pid 72765; PHASE-GATE-TONG-KET: kiem=17 hold=0 mid-window=0). Kết quả từng pha (đều trên #240):
  - **wk 84l10:** start 13:18:57Z, exit=0, end 13:21:02Z. W1-lần1/2/3 PASS, W2 PASS, E4 PASS. KẾT QUẢ: KHÔNG FAIL. JSON `l10-scratch/l10-webkit-loop-w1-report.json` 34.152 B / `dc41bb3e…`.
  - **wk 85m4:** start 13:21:17Z, exit=0, end 13:24:01Z. P1/P2/P3/P4×3/P5 PASS. KẾT QUẢ: KHÔNG FAIL. JSON `m4-scratch/m4-webkit-w7-report.json` 103.862 B / `80ee985d…`.
  - **cr 84l10:** start 13:24:16Z, exit=0, end 13:25:27Z. W1-lần1 PASS (delta=+2, gồm bắn lặp do ghi đè ended còn bật — artifact test, driver tự ghi chú, vẫn PASS), W1-lần2/3 PASS, W2 PASS, E4 PASS. KẾT QUẢ: KHÔNG FAIL. JSON `l10-scratch-chromium/l10-webkit-loop-w1-report.json` 47.331 B / `2fcb1e2a…`.
  - **cr 85m4:** start 13:25:42Z, exit=0, end 13:28:06Z. P1–P5 PASS. KẾT QUẢ: KHÔNG FAIL. JSON `m4-scratch-chromium/m4-webkit-w7-report.json` 182.908 B / `86533fe8…`.
  - **cr 86n2-hb128:** start 13:28:21Z, exit=0, end 13:32:25Z. P3/P4×3/P5/P6 PASS. KẾT QUẢ: KHÔNG FAIL. JSON `n2-hb128-scratch-chromium/n2-webkit-w7-report.json` 207.703 B / `e4afd069…`.
  - **ec tổng: webkit 84l10=0 85m4=0 86n2=-1; chromium 84l10=0 85m4=0 86n2=0** (86n2 webkit bỏ qua theo thiết kế — F-259-T8-1; giống hệt ec của T8-266). **5/5 KHÔNG FAIL.**
- **Đối chiếu đợt 265:** 4/5 KHÔNG FAIL (wk 84l10 FAIL timeout 124). Đợt này wk 84l10 PASS — cải thiện (chuỗi theo owner T8).
- Summary: `smoke/run-webkit-summary.txt` 24.410 B / `732a65456cd3cf28d22c9b6b8177db1c` (chứa cả header abort lần 1 + toàn bộ lần 2 — bằng chứng cả hai lần chạy).

### §5.2 O8 trên #240 — FULL PASS 21/21×3 (đối chứng; chuỗi theo owner T8)
- Driver start **13:13:59Z**, boot #240, O8 DONE **13:18:40Z** (4m42s; rc=0); log `o8-266t56.log` 20.950 B / `ce9c85012719262936fa2b15f12830b9`.
- **Gate PASS đường (a):** `O8-GATE-PASS 13:13:59Z postboot=.../round266-t56/POSTBOOT_PASS-09416c60 gst_so=269 inspect=1624 dpkg=1569` — tìm thấy cờ #240 thật trong round266-t56 (lỗ danh sách thư mục thiếu round265-t56/t5 không ảnh hưởng đợt này; vẫn đề xuất bổ sung ở đợt 267).
- **Bundle:** preview.tsx `35acf423a86338e5006915b16b8b313e` (ĐỔI so với 265 `393fb48a…` — P1/P2/P4 đã sửa), o8w `4994b4fc614e9dba7606237a09696c57` (GIỮ nguyên so với 265).
- **Kết quả:** WebKit attempt1 **21/21 pass** (13:14:00–13:15:26Z, exit 0; JSON `o8w-clicktest-report-attempt1.json` 10.282 B / `6d571cf0…`); WebKit attempt2 **21/21 pass** (13:15:26–13:17:20Z, exit 0; JSON attempt2 10.282 B / `fa1f4a27…`); Chromium **21/21 pass**; `O8 DONE 13:18:40Z webkit1=0 webkit2=0 chromium=0`. **FULL PASS 21/21×3 trên #240.**
- **Đối chiếu:** đợt 265 O8 trên #239 cũng FULL PASS 21/21×3 (10:00:27–10:03:21Z, bundle BxpVwgFl). Chuỗi O8 theo owner T8 (GIỮ 13 sau 265) — T56 chỉ trình bày phép đo đối chứng, KHÔNG tự cộng chuỗi.

## §6. Đề xuất chuỗi (nhường owner — T56 chỉ đối chiếu)

- **O8 / 84l10 / 86n2:** theo owner **T8**. Phép đo T56 (§5) chỉ là đối chứng, KHÔNG tự cộng chuỗi (bài học (m)-264). Neo: O8 GIỮ 13 sau đợt 265.
- **Marker:** theo owner **T01**. T01-266 survey #239 12/12 + #240 12/12, cả hai ĐỦ ĐIỀU KIỆN cộng — parent quyết ở §14.2-266 (155 → 157 nếu cộng cả hai).
- **DECODE:** theo owner **P3** (LIMITS P3-266, 27.230 B / `d6b6d20e…`, viết 13:26Z). Cửa chính thức §13.2: S1 [11:45:10Z, 11:48:18Z], G1 [11:48:18Z, 11:49:20Z] (62 s), D1a [11:49:20Z, 11:54:27Z], D1b [11:56:38Z, 12:30:44Z], GO 12:30:44Z. Quét scan-2 (13:14:20–13:17:38Z, 253.861 file): S1 3 file (P3 2 + T01 1 → F-266-T01-1 đề xuất), G1 11 file (0 F), D1a 7 file (T4 3 → 1 F), D1b 16 file (toàn P3, 0 F), repo-1 0 file mọi cửa; **T56 vắng mặt mọi cửa → 0 F**. Đề xuất DECODE **137 → 139** (2 F: T01 qua S1, T4 qua D1a) — parent/T10 phán FINAL. Tranh chấp S1 xem §10.
- **(m) / ENOSPC / Replay FINAL:** theo owner **T2/T5**. T2-266 đề xuất (parent quyết): (m) #238 = 1 FINAL; (m) #239 = 1 FINAL (thành FINAL nhờ #59); n (m) 124/148 → 125/149 nếu chấp nhận cả hai; (m) #240 RAW = 1 (cho T2-267). ENOSPC #238 = UNDETERMINED FINAL (chuỗi 140 → 141; set 85 → 86; liên tiếp 75 → 76); ENOSPC #239 = 0 FINAL (chuỗi 141 → 0 GÃY; liên tiếp 76 → 0 GÃY; set GIỮ 86). OUTAGE KHÔNG MỚI (tổng GIỮ 23); GAP MAX TOÀN CỤC MỚI 1.800,769 s (cửa sổ 265, eid 14461→14462).
- **POSTBOOT #239 = PASS FINAL:** T56-266 xác nhận độc lập (§2); T2-266 §5 đề xuất FINAL.
- **CA #97 = KHÔNG TÍNH** (parent (h)-265 đã phán; T2-266 §7 ghi nhận, không phán lại).

## §7. Suites — fail-loud / waiter-glob / bootcheck-waiter / o8gate-glob

### fail-loud — 29/0/0, rc=0 (PASS)
- Chạy đầu 12:34:14Z → **28/1/0, rc=1**; 1 FAIL là `T2 Xvfb:199 vẫn chạy sau khi driver dừng` — **DƯƠNG TÍNH GIẢ** (cùng chữ ký đợt 265; output T2 chỉ có dòng FAIL-LOUD-CHECK-FRESH-MISSING — driver dừng ở precheck, không khởi động Xvfb; không có Xvfb lúc 12:34:32Z/12:34:51Z; kit T8 im từ 11:41Z; holder không xác định được). Chạy lại 12:35:29Z → **29/0/0, rc=0**; log `smoke/test-fail-loud-266t56.out` 2.321 B / `41bf43f3`. Xvfb trống trước lần chạy lại. (Bài học: không chạy fail-loud khi luồng khác giữ :199.)

### waiter-glob — 21/0/0, rc=0 (PASS)
- Chạy 12:38:53–12:42:58Z (4m04s, sandbox /tmp/waiter-test-$1, không Xvfb/vite lock); log `smoke/test-waiter-glob-266t56.log` 1.351 B / `bb49f2f028ab4263e45239810d5f8946`; boot test = 09416c60 (#240).

### bootcheck-waiter — PARTIAL: 7 PASS (W0–W3, C0–C2); G1–G6 KHÔNG CHẠY (test treo, đã kill)
- Chạy 12:35:40Z; log `smoke/test-bootcheck-waiter-266t56.log` 1.654 B / `b3b7bf6e9a82f703152ca88bfe54a52f`; rc=143 (bị kill 12:52:24Z).
- 7 case PASS: W0/W1/W2/W3 (webkit bootcheck: block trích đúng, sai boot → exit 1 + BOOT-MISMATCH, đúng boot mới → exit 0 + BOOT-CHECK-OK, sai btime → exit 1), C0/C1/C2 (chromium tương tự) — đều trên boot #240 (09416c60, btime 1796817232). Đây là các case quan trọng cho harness (boot-check đúng) — đều PASS.
- **G1 treo:** case G1 chạy `wait-gate-266t56.sh` với fake gate (FAKEG=smoke/fake-g, FAKEW=smoke/fake-w, DEADLINE=23:59) — waiter (pid 25265) không bao giờ GATE-MET vì: file fake `POSTBOOT_PASS-ac4c77c3` chứa boot **ac4c77c3** (chính là boot #238, btime 1796802594 — xem T2-266 §3), trong khi `BOOT_PREFIX` mặc định lấy boot HIỆN TẠI **09416c60** (dòng 79 `grep -lq "$BOOT_PREFIX" $G/round266-t56/POSTBOOT_PASS*` không khớp) và FAKEW không có poll file nào khớp prefix → pb=0 mãi → sleep 60 lặp tới 23:59Z. Đã kill cả waiter (25265) + test (25189) lúc 12:52:24Z (15m47s sau khi bắt đầu).
- **Nguyên nhân gốc:** ở đợt 265 test chạy trên boot #238 nên fake boot ac4c77c3 TRÙNG boot hiện tại → G1 pass tình cờ; sang đợt 266 boot đổi sang #240 nhưng fake không đổi → treo. **Fix cho T56-267:** fake boot phải lấy theo boot hiện tại (hoặc set `T8_EXPECT_BOOT_PREFIX=ac4c77c3` cho các case G), và thêm timeout cứng cho waiter trong test (không để DEADLINE=23:59 không giới hạn).
- G2–G6 chưa chạy (dừng ở G1). Wait-gate trong production vẫn đúng: nó đã chờ GO đúng ở đợt này (T56 poll 12:30:59Z sau gate; T8 driver chờ xong mới chạy 12:38Z).

### o8gate-glob — 8/1, rc=1 (1 FAIL là artifact của test, gate ĐÚNG)
- Chạy 12:52:29–12:52:35Z; log `smoke/test-o8gate-glob-266t56.log` 7.266 B / `864bb6c47881a27364fb7f1e38a64eb9`.
- PASS: G5 (driver có glob POSTBOOT_PASS\* + round244/246/250/251/252/253-t56), G5b (2 danh sách dir ĐỒNG NHẤT), G1 (boot #199 tìm đúng POSTBOOT_PASS_199), G2 (boot không tồn tại → không tìm thấy), G4 (file trần POSTBOOT_PASS được tìm thấy), G6 (poll PASS được chấp nhận (iii)), G7 (poll CHƯA DU → không tìm thấy), G8 (poll PASS prefix sai → không tìm thấy).
- **FAIL G3:** "file hau to khong duoc tim thay (tim thay '.../round266-t56/POSTBOOT_PASS-09416c60')" — case G3 kỳ vọng KHÔNG tìm thấy file hậu tố, nhưng gate tìm thấy cờ **#240 THẬT** (09416c60 = boot hiện tại) trong cùng thư mục. Đây là **artifact cô lập của test** (chạy G3 trong kit live nơi cờ thật tồn tại; dòng RESULT của chính test ghi "G3/G4 thay bang G3'/G4' iso khi POSTBOOT that ton tai") — gate tìm đúng cờ thật cho boot hiện tại là HÀNH VI ĐÚNG, không phải lỗi gate. Cleanup: file giả poll đã xóa sạch (chỉ còn cờ thật POSTBOOT_PASS-09416c60).

## §8. STALE / prune — ĐẾM CHÍNH THỨC XONG; PRUNE BỊ CHẶN BỞI CỬA W1 CỦA T4

- Đếm chính thức **13:33:50Z** (`verify-prune-stale-266.py --stale-only` → `stale266-check.txt`; GATE CLEAR lúc chạy): **ACQ 1.471, REL 1.444, ACQ-REL 27, orphans 27, unmatched REL 0, possible running holds 0.** Đếm cuối sau prune (**13:38:16Z**): **ACQ 1.472, REL 1.445, orphans 27** (+1 ACQ/+1 REL là acquire/release của T4 trong cửa W1 13:33:56–13:37:42Z — đều khớp).
- **STALE 26 → 27 (+1):** orphan mới `t8-round266` **11:48:33Z port 5390** — lock harness T8-266 chạy trước #59 (bắt đầu 11:46Z), chết theo #59 không REL. T8 khởi động lại sau #59 với ticket mới (12:42:15Z, port 5490) nên lock cũ thành orphan thật. Preview 11:51:12Z (ACQ 1.459, REL 1.432, orphans 27) đã nghi đúng; đếm chính thức xác nhận: +12 ACQ/+12 REL so với preview (các acquire/release của T8 run2 + O8 + harness T56 — đều khớp REL), orphans giữ 27.
- Newest ACQ: `t56-round266` 13:28:21Z port 5490 (acquire cr 86n2 của tôi); newest REL: `t56-round266` 13:32:25Z, giữ 244 s (release cr 86n2). Danh sách 27 orphan đầy đủ trong `stale266-check.txt` (cũ nhất s3-round116 14/11, mới nhất t8-round266 11:48:33Z).
- **Prune 135: CHẠY XONG 13:38:15Z** (sau khi W1 CLEAR 13:38:05Z). Lần chạy đủ lúc 13:34:01Z bị `GATE BLOCKED` (T4 mở cửa W1 birth 13:33:56Z, attempt1-09416c60, vite port 5187, REL 13:37:42Z giữ 226 s); chờ cửa đóng (waiter nền) rồi chạy lại. Kết quả: bounds OK (open-168h 02/12 11:35:51Z, close-168h 02/12 14:35:51Z); queue 78 → 78; candidates python [] / find []; overdue (>168h) 35 nhưng không đủ điều kiện xóa; **deleted [].** `stale266-check.txt` cuối 1.521 B / `ede1e41af04b8788760f7045861acf0e` (13:38:16Z).

## §9. Marker (theo T01-266; parent quyết)

- T01-266 survey #239 12/12 đầy đủ (đo trực tiếp 11:38:57–11:41:45Z, trước #59) + #240 12/12 đầy đủ (11:55:21–11:56:07Z kiểm nhanh + 12:34:48Z đầy đủ); kernel GIỮ 7.0.0-56-generic cả hai boot; cả hai ĐỦ ĐIỀU KIỆN cộng — parent quyết ở §14.2-266 (155 → 157 nếu cộng cả hai).
- T01-266 KHÔNG phán #59 THẬT/KHÔNG (chỉ báo cáo sự kiện); parent quyết.

## §10. DECODE tự kiểm (T56: 0 F — P3 quét scan-2 xác nhận)

- **0 F:** kit dựng trước S1 (copy + sed 11:38–11:41Z); spawn gen 13 (11:41:44Z) trước S1; gen 13 poll 11:44:46Z trước S1, W1-SKIP-SUMMARY 11:48:47Z + poll 11:49:17Z trong G1 (0 F theo tiền lệ G1); spawn gen 14 stdout/stderr → /dev/null (không ghi kit lúc marker stale); poll0/poll2/selfcheck #240 ghi ra /tmp trong D1b rồi copy vào kit SAU GO (12:32Z); suites/O8/harness đều sau GO. **P3 quét scan-2 (13:14:20–13:17:38Z, 253.861 file): "T56/T10/T7/T5/T8/T1/T2/P1/P2 vắng mặt mọi cửa"** → T56 0 F được xác nhận độc lập.
- **Cửa chính thức (P3-266 §13.2):** S1 **[11:45:10Z, 11:48:18Z]** (smoke att1 exit=0 trên #239); G1 **[11:48:18Z, 11:49:20Z]** (62 s); D1a **[11:49:20Z, 11:54:27Z]**; D1b **[11:56:38Z, 12:30:44Z]** (driver restart trên #240: long rerun OK 12:02:14Z, a OK 12:11:44Z, b OK 12:19:13Z, c OK 12:25:42Z, d OK 12:30:44Z); **GO 12:30:44Z, 5/5 OK att1.** Marker gỡ ~12:31Z (marker-watch CLEAR đầu 12:31:24Z, T2; quan sát T56: poll đầu sau gate của gen 14 lúc 12:30:59Z); gate CLEAR **12:32:11Z** (T2, check-gate266.sh rc=0).
- **Tranh chấp S1 (P3 §13.3 — parent/T10 phán):** T01/T2/bản nháp T56 ghi "S1 mở 11:49:20Z" theo birth của file marker; P3 quét theo định nghĩa đứng (S1 = cửa smoke [11:45:10Z, 11:48:18Z], bằng chứng smoke log + JSON) thì file nháp của T01 (birth+mtime 11:47:34Z) NẰM TRONG S1 → đề xuất F-266-T01-1. **Vì sao birth đọc được 11:49:20Z:** marker bị XÓA ở cuối smoke (11:48:18Z) và TẠO LẠI ở đầu driver (11:49:20Z) — file marker mà T01/T2/T56 stat được trong D1a là bản đặt lại của D1a, không phải bản của S1 (touch sau rm tạo inode mới, birth mới). **T56 rút lại đính chính (c) trong bản nháp** (đã ghi "marker birth 11:49:20Z, không phải 11:45Z" — SAI; P3 §13.3 đã trích câu đó): quan sát "marker 11:45Z" của tôi là ĐÚNG (marker đặt 11:45:10Z lúc smoke bắt đầu). Mốc brief dự kiến 11:46:28Z cũng TRƯỚC 11:47:34Z nên file T01 nằm trong S1 theo cả hai cách tính (trừ cách marker-birth).
- **#59 nằm trong D1a, không phải S1** (11:53:52Z trong [11:49:20Z, 11:54:27Z]) — đính chính cách gọi lỏng của T2-266 §0 ("TRONG cửa DECODE-266 S1").
- **Kết quả quét scan-2:** S1 3 file (P3 2 + T01 1 → 1 F); G1 11 file (0 F); D1a 7 file (T4 3 → 1 F); D1b 16 file (toàn P3, 0 F); repo-1 0 file mọi cửa. **Đề xuất DECODE 137 → 139 (2 F: T01 qua S1, T4 qua D1a)** — parent/T10 phán FINAL. (A): 0 mẫu, chuỗi 1 → 2 (P3 §1).

## §11. Quan sát khác

- **Runtime restart ~11:52–11:55Z** (trùng #59): 2 waiter nền mất (không có kết quả xác nhận); /tmp bị wipe (`t56-266-run` + `round76-d8` mất, đã tạo lại). Kiểm lại đĩa trực tiếp sau restart (bài học (p)(23)-265). T01/T1/T2 đều bị gián đoạn tương tự.
- **MEMORY.md bị sửa ngoài (lần 7, ~12:34Z):** tiến trình bảo trì bộ nhớ nền cập nhật mục giao diện VCut (mockup v2 xong, còn 3 lỗi nhỏ) và **XÓA mục đợt 243 + 244** để vừa ngân sách 20.000 B — parent khôi phục theo bài học đứng; T56 KHÔNG sửa MEMORY.md, chỉ báo. **Cập nhật lúc viết nháp:** một lần sửa ngoài nữa vừa xảy ra (mockup v3 xong, 28 agent nghiên cứu, đang xây mockup v4; mục đợt 251 rút gọn; dòng "Chưa lên" được khôi phục) — nội dung đúng, không mất mục đợt; chỉ ghi nhận, không hành động.
- **ALIGNMENT_SYNTHESIS.md** đổi 2 lần do bảo trì nền (mockup v2 đã giao, chờ user duyệt). Thường lệ, không hành động.
- **Lỗ danh sách thư mục O8 driver:** `o8-driver-266t56.sh` BỎ QUA round265-t56/t5 (sed đẩy round265→round266; danh sách nhảy round266 → round256) nên glob POSTBOOT_PASS\* không thấy cờ #239. Gate đợt 265 qua bằng fallback (iii); đợt 266 qua bằng đường (a) (cờ #240 trong round266-t56). Đề xuất bổ sung round265-t56/t5 vào danh sách ở đợt 267; KHÔNG sửa driver trong lúc D1.
- **Lỗi thao tác của tôi (12:44:52Z):** launch harness khi chưa kiểm lại Xvfb :199/lock (T8 đã khởi động 12:38Z) → driver abort sạch, không mất dữ kiện (xem §5). Bài học: kiểm :199 + lock NGAY trước launch, không tin kết quả kiểm 10 phút trước.

## §12. Evidence index (kit round266-t56)

- Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round266-t56/`
- `POSTBOOT_PASS-09416c60` — 1.288 B / `3755a24523372ed4e5361eff6022dda3` (12:32Z).
- `t56-postboot-poll0-09416c60.log` + `t56-postboot-poll2-09416c60.log` — 816 B / `95cece84` (12:02:45Z / 12:02:54Z).
- `t5-postboot-poll0-09416c60.log` (gen 14 check-only) — 816 B / `95cece84`, byte-identical poll0.
- `smoke/selfcheck-postboot-266t56-boot09416c60.txt` — 929 B / `a1462dad`.
- `replay-watch-266.log` (gen 13 + gen 14; REPLAY_DONE 12:30:59Z; W1-SKIP-SUMMARY 125 skip).
- `smoke/test-fail-loud-266t56.out` — 2.321 B / `41bf43f3` (29/0/0, rc=0).
- `smoke/test-waiter-glob-266t56.log` — 1.351 B / `bb49f2f028ab4263e45239810d5f8946` (21/0/0, rc=0).
- `smoke/test-bootcheck-waiter-266t56.log` — 1.654 B / `b3b7bf6e9a82f703152ca88bfe54a52f` (7 PASS; G1–G6 chưa chạy; rc=143).
- `smoke/test-o8gate-glob-266t56.log` — 7.266 B / `864bb6c47881a27364fb7f1e38a64eb9` (8/1, rc=1; G3 artifact).
- `o8-266t56.log` — 20.950 B / `ce9c85012719262936fa2b15f12830b9` (FULL PASS 21/21×3, 13:13:59–13:18:40Z; bundle preview.tsx `35acf423…`, o8w `4994b4fc…`).
- `smoke/run-webkit-summary.txt` — 24.410 B / `732a65456cd3cf28d22c9b6b8177db1c` (abort 12:44:52Z + full run 13:18:53–13:32:25Z, ALL DONE ec 0/0/-1/0/0/0).
- Harness JSONs (trong /tmp/t56-266-run/ — sẽ mất khi reboot, số liệu đã trích vào §5/§12): l10 34.152 B / `dc41bb3e…`; m4 103.862 B / `80ee985d…`; l10-cr 47.331 B / `2fcb1e2a…`; m4-cr 182.908 B / `86533fe8…`; n2-cr 207.703 B / `e4afd069…`; o8 att1 10.282 B / `6d571cf0…`; o8 att2 10.282 B / `fa1f4a27…`.
- `stale266-check.txt` — 1.542 B / `9653ff09b1c8c4f138ddd525e8e23d46` (ACQ 1.471, REL 1.444, orphans 27; 13:33:50Z).
- LIMITS tham chiếu: `~/workspace/repo-1/docs/PHASE9_ROUND265_T56_LIMITS.md`, `PHASE9_ROUND266_T2_LIMITS.md` (22.727 B / `6138f5d5c6e8b23297bc9d993d87a8f2`), `PHASE9_ROUND266_T01_LIMITS.md`, `PHASE9_ROUND266_T1_LIMITS.md`, `PHASE9_ROUND266_P3_LIMITS.md` (27.230 B / `d6b6d20e11e43437a82d9337481c09c9`).

## §13. Nộp cờ

- LIMITS: `~/workspace/repo-1/docs/PHASE9_ROUND266_T56_LIMITS.md` (file này).
- .done: `~/workspace/repo-1/docs/PHASE9_ROUND266_T56_LIMITS.md.done` (0 byte) — tạo SAU lần sửa LIMITS cuối.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round266-t56.txt` — NUL-delimited, trailing NUL, chỉ 2 entry (LIMITS + .done), đường dẫn TƯƠNG ĐỐI.
