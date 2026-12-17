# T4-295 — Yên #159 + W1 + DECODE — LIMITS

Đợt 295 mở 20:35:51Z 13/12/2026; FREEZE 22:35Z; hạn cứng 23:35Z. Poller deadline tự đặt 22:12Z.
Boot mở đợt khả năng **#297** (btime 20:35:01Z, 50 s trước đợt mở, boot_id `affda28f-930b-458b-aa1e-c78c310f5299` — kiểm trực tiếp `uptime -s` + boot_id); **reboot cuối đợt 22:09:39Z** sang boot `865e7e35-9019-4b5b-bb02-093885132c26` (khả năng #298; parent/T01 phán số thứ tự) giết poller/monitor sau poll #122, agent resume POLL_RESUME=122 POLL_INST=i2 lúc 22:11:00Z (gate CLEAR) để đóng sổ tới deadline.
Neo: aggregate đợt 294 §14.2(o)(q); T4-294 LIMITS; T56-295 (POSTBOOT/GST); khung DECODE theo poll T4 (P3-295 chưa nộp lúc chốt).

## §0. Verdict (parent phán FINAL)

- **Yên #159: 0 ATTEMPT, 0 LƯỢT HỢP LỆ — gate0 không đạt suốt 124 poll.** Khe tách-pha tới 20:45:51Z (poll #1–#8 check-only bỏ qua), DECODE-MEASURING bật poll #9–#96 (20:43:29Z–21:49:15Z theo poll, đóng giữa poll #96/#97 21:50:00Z) nên check-only tiếp tục bỏ qua; sau GO, check-only chạy poll #97/101/105/109/113/117/121 (i1) + #123 (i2) đều **postboot_exit=1**: FAIL GST (thư mục gstreamer-1.0 hệ thống không tồn tại, plugin hệ thống=0, debroot=269, thiếu isomp4/libav) + thiếu 13 gói apt (gstreamer1.0-plugins-base/-good/-bad/-ugly/-gl/-libav/-x, libgstreamer1.0-0, libwebkitgtk-6.0-4, libgtk-4-media-gstreamer, libevent-2.1-7t64, libavif16, libevdev2); dpkg_lines=2 không đổi suốt đợt, t5flag=chua-co 124/124 poll, gate0=khong-dat 124/124. Khớp T56-295: gen60 init dpkg 2/gst_sys 0, replay stall tới lúc chốt. Poller hết hạn 22:12Z exit 5, 0 attempt. Bar tickCost GIỮ 60 ms; P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 28 → 29** (parent quyết); sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0.
- **W1-295: 0 CỬA** (0 attempt nên marker W1 không đặt lần nào); suppressed không quan sát được từ T4, **tổng đề xuất GIỮ 179** (T9-295 chưa nộp lúc chốt — parent/T9 phán); **chuỗi 0-vi-phạm đề xuất GIỮ 2** (0 cửa, tiền lệ giữ chuỗi khi 0 cửa; parent quyết). Vá marker 5 đường giữ nguyên trong kit (round295-t4/ + hidden_files/ + repo-1/ + /tmp/W1-ACTIVE + repo-1/hidden_files/); gate295 kiểm **20 marker** (5 base × {DECODE,W1} × {ACTIVE,MEASURING}) `|| exit 1` trước mọi lần ghi của agent; **monitor pgrep đường-dẫn-đầy-đủ giữ nguyên — 1 poller duy nhất, 0 instance trùng** (kể cả resume i2 sau reboot, monitor đã chết theo reboot nên không đua).
- **DECODE-295 (khung poll T4, P3-295 chưa nộp lúc chốt): mở giữa poll #8 20:42:43Z (flag=0) và poll #9 20:43:29Z (flag=1); đóng giữa poll #96 21:49:15Z (flag=1) và poll #97 21:50:00Z (flag=0); dài ~3.991 s theo poll.** Quét độc lập của T4 trên khung [20:43:29Z, 21:50:00Z] (360.255 file mtime / 360.317 birth, rc=0, stderr rỗng, chạy 22:12:49Z gate CLEAR, sau GO): repo-1 **0 file**; hidden_files (trừ round295-t4) mtime=22 = 21 file round295-p3 + **1 daemon T9** `round295-t9/early-rate295.log` (họ daemon-append, tiền lệ 0 F); birth=21 toàn P3. File round295-t4 mtime trong cửa = 0 theo thiết kế poller (log đệm bộ nhớ, checkpoint ngoài cây quét). **Đề xuất T4: DECODE GIỮ 303 (0 F) — parent quyết FINAL theo khung P3-295 §13 khi có.** Bài học 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (check-files setup + mọi poll tree=YES; kiểm lại trực tiếp lúc chốt).

## §1. Boot / reboot

- **#297 khả năng:** btime 20:35:01Z (50 s trước đợt mở), boot_id `affda28f…`, poll #1–#122. Replay không tiến: dpkg_lines=2 từ poll #1 tới #122, gst_sys=0 (T56-295 khớp), apt=0 suốt poll trên boot này.
- **Reboot 22:09:39Z** sang `865e7e35…` (khả năng #298) giết poller+monitor sau poll #122 (22:10:02Z theo đồng hồ poll — lệch ~23 s so btime, ghi nhận nguyên trạng). Agent resume poller POLL_RESUME=122 POLL_INST=i2 22:11:00Z (gate CLEAR 20/20 `|| exit 1` cùng lệnh, không khởi monitor mới vì deadline 22:12Z sát), poll #123–#124 trên boot mới (postboot_exit=1, apt=1 đang replay, lock stale-boot của t8), hết hạn 22:12Z exit 5 lúc 22:12:34Z, decode-windows-295.txt đã ghi.

## §2. Poller

- Poller khởi 20:37:23Z bằng đường-dẫn-đầy-đủ (gate CLEAR 20/20 `|| exit 1` cùng lệnh clone kit + khởi; check-files setup ĐẠT trước khởi — quy tắc đợt 158), deadline 22:12Z, phase-split 20:45:51Z. Monitor khởi 20:37:25Z pgrep full-path — 1 poller duy nhất, 0 poll trùng; monitor chết theo reboot 22:09:39Z. Tổng **124 poll** (#1–#124), RAMavail 261–2.688 MB, decode-flag=1 ở 88 poll (#9–#96), gate0=khong-dat 124/124, t5flag=chua-co 124/124, postboot_exit=1 ở 29 dòng poll (check-only chạy 8 lần, đều FAIL GST/apt như §0).
- Kit clone từ round294-t4 (sed 294→295, fallback POSTBOOT round294-t56, deadline 22:12Z, phase-split 20:45:51Z, monitor END 22:22Z, #158→#159; grep kiểm chỉ còn 294 ở fallback POSTBOOT đúng thiết kế). Check-files setup ĐẠT ngay (md5 analyzer không chứa chuỗi 294 nên không lệch). Marker 5 đường/monitor full-path/race giữ nguyên. Gate-check 20 marker `|| exit 1` trước clone kit, khởi/resume poller, quét DECODE, viết LIMITS này (CLEAR mọi lần).
- Tự khai process redirect stdout: poller nohup stdout /dev/null, stderr poll-t4.err.log; monitor stdout/stderr monitor-295.out/err.log — cả hai khởi trước marker DECODE (20:37Z); resume i2 chạy foreground sau GO. Không process redirect nào khác của T4 còn sống khi marker DECODE lên; trong DECODE poller chỉ đệm log bộ nhớ + checkpoint ngoài cây quét.

## §3. Attempt — 0/3, gate0 chặn suốt đợt

Không attempt nào mở: gate0 không đạt vì POSTBOOT GST thiếu (replay stall dpkg=2/gst_sys=0 trên boot affda28f, khớp T56-295 gen60) — đúng phụ thuộc gate0/POSTBOOT GST trong brief (q)-294. Sau GO 21:50Z, gateA cũng không sạch (blockers/lock t8/load/RAM dao động) nhưng gate0 đã đủ chặn. Ngân sách 3 attempt còn nguyên trên đĩa (0 attempt-done). Đề xuất: chuỗi 0-valid 28 → 29 (parent quyết); bar tickCost GIỮ 60 ms.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0. Không chạy build-median-chain/distinct-seq (0 attempt).

## §5. W1 — 0 cửa, suppressed GIỮ 179 đề xuất

Marker W1 không đặt lần nào (0 attempt); gate CLEAR kiểm trực tiếp trước quét/viết LIMITS. Suppressed: T9-295 chưa nộp lúc chốt, T4 không quan sát được — đề xuất tổng GIỮ 179, chuỗi 0-vi-phạm GIỮ 2 (parent/T9 quyết). Vá 5 đường + monitor full-path giữ nguyên trong kit, chưa được kiểm chứng bằng cửa thật đợt này.

## §6. DECODE — quét độc lập của T4

- Khung poll: mở (20:42:43Z, 20:43:29Z], đóng (21:49:15Z, 21:50:00Z], dài ~3.991 s theo poll (decode-windows-295.txt). P3-295 chưa nộp lúc chốt nên chưa có S1/G1/D1 chính thức để đối chiếu.
- Quét `scan-windows-295-run.py` từ 22:12:49Z (gate CLEAR `|| exit 1` trước ghi cửa sổ + output, sau GO): 360.255/360.317 file, rc=0, stderr rỗng. Khung [20:43:29Z, 21:50:00Z]: repo-1 mtime=0; hidden_files (trừ round295-t4) mtime=22 (21 P3 + 1 daemon T9 early-rate295.log); birth=21 toàn P3.
- **Đề xuất: DECODE GIỮ 303 (0 F) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc ~22:17Z)

Đã có LIMITS: T01, T1, T2, T5, T56, T7 (6 lane). Chưa thấy: P1, P2, P3, P4, T4 (file này), T8, T9, T10. Số POSTBOOT/GST trích T56-295; boot/reboot kiểm trực tiếp; DECODE khung poll T4.

## §8. Chuỗi / neo

Yên #159: 0 attempt, 0 lượt hợp lệ (gate0 POSTBOOT GST không đạt suốt 124 poll), P3' GIỮ 82, 0-valid đề xuất 28 → 29; bar tickCost GIỮ 60. W1 0 cửa, suppressed đề xuất GIỮ 179, chuỗi 0-vi-phạm đề xuất GIỮ 2. DECODE đề xuất GIỮ 303. Preview.tsx GIỮ 0160a9e2. Reboot trước đợt mở 20:35:01Z (#296→#297 khả năng) + reboot cuối đợt 22:09:39Z (khả năng #298).

## §9. F tự báo

Không ứng viên F tự báo đợt này: monitor full-path giữ (0 instance trùng); mọi ghi của agent qua gate 20 marker `|| exit 1` cùng lệnh (clone kit, khởi/resume poller, quét, LIMITS này); trong DECODE poller không ghi snapshot blocker/check-only, log qua đệm bộ nhớ + checkpoint ngoài cây quét; 0 file round295-t4 mtime trong cửa DECODE theo thiết kế/scan. Resume i2 sau reboot không khởi monitor mới (deadline sát) — ghi rõ §1, không instance đua.

---
Batch stage: phase9-round295-t4.txt (LIMITS này + .done).
