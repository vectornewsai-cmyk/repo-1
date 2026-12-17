# T4-296 — Yên #160 + W1 + DECODE — LIMITS

Đợt 296 mở 23:35:51Z 13/12/2026; FREEZE 01:35Z 14/12; hạn cứng 02:35Z. Poller deadline tự đặt 01:12Z 14/12.
Boot mở đợt khả năng **#299** (btime 23:35:08Z 13/12, 43 s trước đợt mở, boot_id `1e9f2640-91b8-4579-b140-72df87a49d6c` — kiểm trực tiếp `uptime -s` + boot_id; T56-296 khớp khả năng #299); **reboot giữa đợt 00:13:17Z** sang boot `056eaa41-7eae-42a8-8e18-42232f0e93e5` (khả năng #300 theo T56-296; parent phán số thứ tự) giết poller/monitor sau poll #49, agent resume POLL_RESUME=49 POLL_INST=i2 lúc 00:14:11Z (gate CLEAR) + monitor mới, đóng sổ tới deadline.
Neo: aggregate đợt 295 §14.2(l)(o)(q); T4-295 LIMITS; T56-296 (POSTBOOT/boot), P3-296 §13 (DECODE), T9-296 (W1/suppressed).

## §0. Verdict (parent phán FINAL)

- **Yên #160: 0 ATTEMPT, 0 LƯỢT HỢP LỆ — gate0 không đạt suốt 126 poll.** Khe tách-pha tới 23:45:51Z (poll #1–#6 check-only bỏ qua, DECODE bật từ poll #7), DECODE-MEASURING bật poll #7–#48 (23:41:59Z–00:12:57Z theo poll, đóng giữa poll #48/#49 00:13:42Z, trùng giây reboot/GO 00:13:17Z theo P3-296) nên check-only bỏ qua trong cửa; sau GO check-only chạy đều **postboot_exit=1** (78 dòng poll mang postboot_exit=1, 48 dòng chua-chay trong khe/DECODE): boot 1e9f2640 replay stall dpkg_lines=2 suốt 67 poll đầu (khớp T56-296 gen61 dpkg 2/gst_sys 0); boot 056eaa41 replay tiến thật (dpkg_lines 37→406) nhưng đóng băng ở 406 từ ~poll #85 tới hết hạn, GST hệ thống mới 2 plugin (debroot=269), thiếu isomp4/libav, thiếu libEGL/libavif/libevdev + 11 gói apt (gstreamer1.0-plugins-base/-good/-bad/-ugly/-gl/-libav/-x, libavif16, libevdev2, libwebkitgtk-6.0-4, libgtk-4-media-gstreamer — log postboot i2-125); t5flag=chua-co 126/126 poll, gate0=khong-dat 126/126. Poller hết hạn 01:12Z exit theo hạn (log HET HAN CHO 01:12Z, poll cuối #126, gate0 + gateA-RAM 471 MB<1024), 0 attempt, ngân sách 3 attempt còn nguyên. Bar tickCost GIỮ 60 ms; P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 29 → 30** (parent quyết); sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0.
- **W1-296: 0 CỬA** (0 attempt nên marker W1 không đặt lần nào); suppressed không quan sát được từ T4, **tổng đề xuất GIỮ 179** (khớp T9-296: W1 chưa mở lúc nộp ~00:56Z, 0 suppressed mới, b2watch sống trên boot 056eaa41); **chuỗi 0-vi-phạm đề xuất GIỮ 2** (0 cửa, tiền lệ giữ chuỗi khi 0 cửa; parent quyết). Vá marker 5 đường giữ nguyên trong kit (round296-t4/ + hidden_files/ + repo-1/ + /tmp/W1-ACTIVE + repo-1/hidden_files/); gate296 kiểm **20 marker** (5 base × {DECODE,W1} × {ACTIVE,MEASURING}) `|| exit 1` trước mọi lần ghi của agent; **monitor pgrep đường-dẫn-đầy-đủ giữ nguyên — 1 poller duy nhất, 0 instance trùng** (kể cả resume i2 + monitor mới sau reboot, monitor cũ đã chết theo reboot nên không đua).
- **DECODE-296 (khung poll T4, khớp P3-296 §13): mở giữa poll #6 23:41:14Z (flag=0) và poll #7 23:41:59Z (flag=1); đóng giữa poll #48 00:12:57Z (flag=1) và poll #49 00:13:42Z (flag=0); dài ~1.903 s theo poll.** Quét độc lập của T4 trên khung [23:41:59Z, 00:13:42Z] (364.482 file mtime/birth, rc=0, stderr rỗng, chạy 01:13:49Z gate CLEAR, sau GO): repo-1 **0 file**; hidden_files (trừ round296-t4) mtime=20 = 18 file round296-p3 + **1 daemon T56** `round296-t56/replay-watch-296-gen61.log` + **1 daemon T9** `round296-t9/early-rate296.log` (họ daemon-append, tiền lệ 0 F); birth=17 toàn P3. Khớp P3-296 §13: 0 ứng viên ngoài P3/daemon T9 (T4 thấy thêm daemon T56 replay-watch, cùng họ daemon-append). **Đề xuất T4: DECODE GIỮ 303 (0 F) — parent quyết FINAL.** Bài học 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (check-files setup + mọi poll tree=YES; kiểm lại trực tiếp lúc chốt).

## §1. Boot / reboot

- **#299 khả năng:** btime 23:35:08Z 13/12 (43 s trước đợt mở), boot_id `1e9f2640…`, poll #1–#49. Replay stall: dpkg_lines=2 từ poll #1 tới #49, gst_sys=0 (T56-296 gen61 khớp), apt=0 suốt poll trên boot này. Boot sống 2.289 s theo T56-296.
- **Reboot 00:13:17Z** sang `056eaa41…` (khả năng #300) giết poller+monitor sau poll #49 (00:13:42Z theo đồng hồ poll/checkpoint — lệch ~25 s so btime, ghi nhận nguyên trạng; DECODE GO của P3 cũng 00:13:17Z). Agent resume poller POLL_RESUME=49 POLL_INST=i2 00:14:11Z (gate CLEAR 20/20 `|| exit 1` cùng lệnh) + monitor mới, poll #50–#126 trên boot mới (apt=1 lúc đầu, dpkg_lines tiến 37→406 rồi đóng băng 406, postboot_exit=1, lock t56-round296 một đoạn rồi khong), hết hạn 01:12Z, decode-windows-296.txt đã ghi (poller thoát 01:12:39Z).

## §2. Poller

- Poller khởi 23:37:27Z bằng đường-dẫn-đầy-đủ (gate CLEAR 20/20 `|| exit 1` cùng lệnh clone kit + khởi; check-files setup ĐẠT trước khởi — quy tắc đợt 158), deadline 01:12Z 14/12, phase-split 23:45:51Z. Monitor khởi ngay sau, pgrep full-path — 1 poller duy nhất, 0 poll trùng; monitor chết theo reboot 00:13:17Z, monitor mới khởi cùng resume i2. Tổng **126 poll** (#1–#126), RAMavail 298–2.817 MB, decode-flag=1 ở 42 poll (#7–#48), gate0=khong-dat 126/126, t5flag=chua-co 126/126, postboot_exit=1 ở 78 dòng poll.
- Kit clone từ round295-t4 (sed 295→296, fallback POSTBOOT round295-t56, deadline 01:12Z 14/12, phase-split 23:45:51Z, monitor END 01:22Z, #159→#160; grep kiểm chỉ còn 295 ở fallback POSTBOOT đúng thiết kế). Check-files setup ĐẠT ngay (analyzer copy nguyên, md5 không đổi). Marker 5 đường/monitor full-path/race giữ nguyên. Gate-check 20 marker `|| exit 1` trước clone kit, khởi/resume poller, quét DECODE, viết LIMITS này (CLEAR mọi lần). Lưu ý hiển thị: dòng start của poller in deadline=2026-12-13T22:12:00Z (chuỗi hiển thị sót từ kit 295, không sed vì định dạng T22:12) — DEADLINE_S thật là 2026-12-14 01:12 UTC (kiểm trực tiếp trong script + poller hết hạn đúng 01:12Z), chỉ sai nhãn log.
- Tự khai process redirect stdout: poller nohup stdout /dev/null, stderr poll-t4.err.log (i2: poll-t4-i2.err.log); monitor stdout/stderr monitor-296.out/err.log (i2 tương tự) — cả hai khởi trước marker DECODE (23:37Z); resume i2 sau GO. Không process redirect nào khác của T4 còn sống khi marker DECODE lên; trong DECODE poller chỉ đệm log bộ nhớ + checkpoint ngoài cây quét.

## §3. Attempt — 0/3, gate0 chặn suốt đợt

Không attempt nào mở: gate0 không đạt vì POSTBOOT GST thiếu trên cả hai boot — boot 1e9f2640 replay stall dpkg=2/gst_sys=0 (khớp T56-296), boot 056eaa41 replay tiến tới dpkg_lines=406 rồi đóng băng, GST hệ thống 2 plugin, thiếu isomp4/libav + 11 gói apt + 3 lib (log postboot i2-125) — đúng phụ thuộc gate0/POSTBOOT GST trong brief (q)-295. Ngân sách 3 attempt còn nguyên trên đĩa (0 attempt-done). Đề xuất: chuỗi 0-valid 29 → 30 (parent quyết); bar tickCost GIỮ 60 ms.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0. Không chạy build-median-chain/distinct-seq (0 attempt).

## §5. W1 — 0 cửa, suppressed GIỮ 179 đề xuất

Marker W1 không đặt lần nào (0 attempt); gate CLEAR kiểm trực tiếp trước quét/viết LIMITS. Suppressed: khớp T9-296 (W1 chưa mở lúc nộp ~00:56Z, 0 suppressed mới, tổng GIỮ 179, b2watch sống trên boot 056eaa41) — đề xuất tổng GIỮ 179, chuỗi 0-vi-phạm GIỮ 2 (parent quyết). Vá 5 đường + monitor full-path giữ nguyên trong kit, chưa được kiểm chứng bằng cửa thật đợt này.

## §6. DECODE — quét độc lập của T4

- Khung poll: mở (23:41:14Z, 23:41:59Z], đóng (00:12:57Z, 00:13:42Z], dài ~1.903 s theo poll (decode-windows-296.txt). P3-296 §13: GO 00:13:17Z, 0 ứng viên ngoài P3/daemon T9, GIỮ 303 đề xuất.
- Quét `scan-windows-296-run.py` từ 01:13:49Z (gate CLEAR `|| exit 1` trước sửa cửa sổ + ghi output, sau GO): 364.482/364.482 file, rc=0, stderr rỗng. Khung [23:41:59Z, 00:13:42Z]: repo-1 mtime=0; hidden_files (trừ round296-t4) mtime=20 (18 P3 + 1 daemon T56 replay-watch gen61 + 1 daemon T9 early-rate296); birth=17 toàn P3.
- **Đề xuất: DECODE GIỮ 303 (0 F) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc ~01:15Z)

Đã có LIMITS: P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T8, T9 (12 lane). Chưa thấy: T4 (file này), T10. Số POSTBOOT/boot trích T56-296; DECODE khớp P3-296 §13; W1/suppressed khớp T9-296; boot/reboot kiểm trực tiếp.

## §8. Chuỗi / neo

Yên #160: 0 attempt, 0 lượt hợp lệ (gate0 POSTBOOT GST không đạt suốt 126 poll, hai boot), P3' GIỮ 82, 0-valid đề xuất 29 → 30; bar tickCost GIỮ 60. W1 0 cửa, suppressed đề xuất GIỮ 179, chuỗi 0-vi-phạm đề xuất GIỮ 2. DECODE đề xuất GIỮ 303. Preview.tsx GIỮ 0160a9e2. Reboot trước đợt mở 23:35:08Z (khả năng #299) + reboot giữa đợt 00:13:17Z (khả năng #300).

## §9. F tự báo

Không ứng viên F tự báo đợt này: monitor full-path giữ (0 instance trùng); mọi ghi của agent qua gate 20 marker `|| exit 1` cùng lệnh (clone kit, khởi/resume poller, quét, LIMITS này); trong DECODE poller không ghi snapshot blocker/check-only, log qua đệm bộ nhớ + checkpoint ngoài cây quét; 0 file round296-t4 trong scan DECODE theo thiết kế. Nhãn deadline hiển thị sót của kit 295 đã khai §2 (không ảnh hưởng DEADLINE_S thật).

---
Batch stage: phase9-round296-t4.txt (LIMITS này + .done).
