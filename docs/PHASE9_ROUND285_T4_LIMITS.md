# T4-285 — Yên #149 + W1 + DECODE — LIMITS

Đợt 285 mở 14:35:51Z 12/12/2026; FREEZE ~16:35:51Z; hạn cứng 17:35:51Z. Poller deadline tự đặt 16:12:00Z.
Boot mở đợt khả năng **#280** (btime 14:35:07Z, boot_id `c5dd0fcf-b62f-4b89-b09b-fba0da6ea22f`, kiểm trực tiếp; khả năng reboot #99 ngay trước đợt mở). **Reboot giữa đợt 15:36:29Z** — boot mới `8f7fdd54-5585-4ae5-a80b-2292bd30a20b` (khả năng #281/reboot #100, kiểm trực tiếp `uptime -s` + boot_id lúc 15:37:34Z), SAU DECODE GO 15:18:20Z, poller i1 chết theo reboot, khởi lại i2 POLL_RESUME=80 lúc 15:37:37Z.
Neo: aggregate đợt 284 §14.2 (l)/(n)/(o)/(q); T4-284 LIMITS; P3-285 §13 cho cửa DECODE; T9-285 §2/§7 cho suppressed.

## §0. Verdict (parent phán FINAL)

- **Yên #149: 0 ATTEMPT, 0 LƯỢT HỢP LỆ — cửa yên KHÔNG MỞ lần nào trong cả đợt.** Trên #280: DECODE tới GO 15:18:20Z, gate0 đạt T4-check-only (postboot_exit=0, dpkg_lines 1.569, apt=0; cờ POSTBOOT_PASS của T56 không xuất hiện) nhưng blockers/lock t8-round285 chặn tới reboot 15:36:29Z. Trên boot mới 8f7fdd54: gate0 KHÔNG ĐẠT suốt (postboot_exit=1 mọi lần check-only, dpkg_lines=2, apt=0 — replay không chạy/không hoàn tất trên boot mới), RAMavail cuối đợt 386–434 MB < gate A 1.024. Poller thoát có verdict 16:12Z: `HET HAN CHO 16:12Z — GATE DO LUC HET HAN (poll cuoi #126): gate0(co-T5=chua-co,postboot_exit=1) gateA-RAM(424MB<1024)` + `0 attempt`. Bar tickCost GIỮ 60 ms (quyết (l)-284). P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 18 → 19** (parent quyết — 0 attempt do gate đỏ/reboot, không phải tickCost); sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN.
- **W1-285: 0 CỬA THẬT (0 attempt nên marker W1-ACTIVE không từng đặt), 0 VI PHẠM, suppressed GIỮ 152.** Khớp T9-285 §2/§7 (marker-watch 0 poll W1-ACTIVE, 0 dòng GATE-SUPPRESSED mới, tổng 152). **Chuỗi 0-vi-phạm: đề xuất GIỮ 1** (đợt không có cửa thật thì chuỗi không tăng — tiền lệ 282 W1 0 cửa chuỗi GIỮ 1; parent quyết FINAL). Vá race-284 (ngủ 15 s + wait_markers_clear sau analyzer) giữ nguyên trong kit 285 nhưng không được thực thi vì 0 attempt — analyzer không chạy lần nào, không race.
- **DECODE-285: S1 [14:43:35, 14:45:45]Z theo marker, G1 [14:45:45, 14:46:51]Z (66 s), D1 [14:46:51, 15:18:20]Z (31m29s, GO 15:18:20Z, 5/5 att1, không reboot trong cửa) — mốc P3-285 §13.** Quét độc lập của T4 (327.453 file mtime+birth, rc=0, stderr rỗng, chạy 16:13:25–16:13:36Z gate CLEAR): repo-1 **0 file** mọi cửa; S1 hidden mtime=0, birth=1 (P3 smoke log); G1 mtime=2, birth=2 (P3 smoke log/json + T4 postboot log — xem §6); D1 mtime=15 (13 P3 + P1 decode-blocked log + T9 early-rate log), birth=16 (15 P3 + P1). **Đề xuất T4 khớp P3: DECODE GIỮ 303 (0 F; caveat P1 bị marker chặn + daemon T9 + T4 postboot ở khe G1) — parent quyết FINAL.** Lưu ý bài học 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác.
- **tree-md5: preview.tsx đổi 8cba2399 → 65b2f0a9 (poll #4 14:39:17Z đầu tiên thấy) → 412344ed (mtime 14:41:05Z, trước DECODE S1)**. T4 cập nhật tree-md5.txt = 412344ed lúc 15:28:28Z sau DECODE GO (gate CLEAR `|| exit 1` cùng lệnh); tree=YES từ đó tới hết đợt.

## §1. Boot

- **#280 (khả năng):** btime 14:35:07Z, boot_id `c5dd0fcf-b62f-4b89-b09b-fba0da6ea22f`, sống qua DECODE (GO 15:18:20Z), chết 15:36:29Z. dpkg_lines 2 (apt=1 replay) → 1.569 (apt=0); postboot check-only lần đầu FAIL lúc replay chưa xong (log i1-14, birth trong khe G1 — §6), sau GO PASS (postboot_exit=0, gate0=T4-check-only từ poll ~15:25Z).
- **Boot mới 8f7fdd54 (khả năng #281/reboot #100):** btime 15:36:29Z, kiểm trực tiếp. dpkg_lines=2, apt=0, postboot_exit=1 mọi lần check-only (i2-89/93/97...) — replay không hoàn tất, gate0 không đạt tới deadline. Nguyên nhân reboot + replay không chạy: CHƯA XÁC MINH ĐƯỢC từ phía T4.

## §2. Poller

- Poller i1 khởi 14:37:01Z (gate CLEAR `|| exit 1` cùng lệnh clone kit + khởi poller; monitor khởi riêng 14:37:10Z sau gate CLEAR), monitor canh tới 16:22Z. Poll #1–#80 trên #280 (poll #80 15:37:01Z là dòng cuối trước khi reboot giết poller); i2 resume POLL_RESUME=80 khởi 15:37:37Z (gate CLEAR cùng lệnh), poll #81–#126 trên boot mới, thoát có verdict ở deadline 16:12Z (0 attempt). Lane chờ gate đã tiếp tục sau DECODE GO (bài học đợt 274) — cửa không mở do blockers/lock (#280) rồi gate0/RAM (boot mới).
- RAMavail 386–2.489 MB (theo poll log); decode-flag=1 ở 45 poll; t5flag chưa có suốt.
- Checkpoint: `~/.cache/vcut-t4-checkpoints/round285-t4-log-checkpoint.log` 52.611 B, md5 `b7970f2f696405cde7eb5443456c9e9d`; poll-t4.log 52.151 B; chain-t4.log 1.616 B; phase-gate-285.log 8.574 B.
- Kit clone từ round284-t4 (sed 284→285, 283→284 cho fallback T56; deadline 16:12Z, phase-split 14:45:51Z, monitor END 16:22Z; check-files setup ĐẠT 14:36:59Z trước khi chạy poller, preview.tsx 8cba2399 khớp tree-md5.txt lúc đó). **Vá race-284 giữ nguyên (sau run-analyzers ngủ 15 s + wait_markers_clear trước eval/retry) — không thực thi vì 0 attempt.** Gate-check `gate285.sh || exit 1` trước clone kit + khởi poller/monitor + khởi lại i2 + cập nhật tree-md5 + quét DECODE (CLEAR mọi lần).

## §3. Attempt — 0/3, không lượt hợp lệ

- Không attempt nào chạy: trên #280 cửa bị blockers (2–4) + lock t8-round285 chặn sau DECODE GO tới reboot; trên boot mới gate0 đỏ (postboot_exit=1, dpkg_lines=2) + RAM < 1.024 MB cuối đợt. Ngân sách 3 attempt còn nguyên, poller thoát có verdict ở deadline.
- Đề xuất: chuỗi 0-valid 18 → 19 (parent quyết); bar tickCost GIỮ 60 ms. Không số tickCost đợt này — không kết luận hồi quy/cải thiện.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 0 cửa thật

- 0 attempt → marker W1-ACTIVE không từng đặt; không cửa W1 nào để quét. T9-285 marker-watch 0 poll W1-ACTIVE, 0 GATE-SUPPRESSED mới, tổng suppressed GIỮ 152 — khớp phía T4 (không attempt, không suppressed phát sinh từ cửa T4).
- **T4 phán: 0 cửa thật, 0 vi phạm; đề xuất chuỗi 0-vi-phạm GIỮ 1 (tiền lệ 282: 0 cửa chuỗi giữ nguyên) — parent quyết FINAL.**

## §6. DECODE — quét độc lập của T4

- Cửa DECODE (S1 theo marker, mốc P3-285 §13): S1 [14:43:35, 14:45:45]Z; G1 [14:45:45, 14:46:51]Z (66 s); D1 [14:46:51, 15:18:20]Z (31m29s, GO 15:18:20Z, 5/5 att1, không reboot trong cửa; reboot 15:36:29Z sau GO).
- Quét `scan-windows-285-run.py` chạy 16:13:25–16:13:36Z (gate CLEAR bằng `gate285.sh || exit 1` trước khi ghi cửa sổ + output, sau GO và sau khi poller thoát): 327.453 file mtime+birth, rc=0, stderr rỗng. S1: repo-1=0, hidden mtime=0, birth=1 (P3 smoke log). G1: repo-1=0, hidden mtime=2 (P3 smoke log + json), birth=2 (P3 smoke json + T4 `postboot-t4-285-gate0wait-i1-14.log` birth 14:46:50Z — poller ghi output check-only trong khe G1 sau khi marker smoke gỡ, trước marker driver; tự khai, để parent phán caveat). D1: repo-1=0, hidden mtime=15 (13 P3 gồm `SAMPLER285-ON` + P1 `run-Z-rep1-decode-blocked.log` + T9 `early-rate285.log`), birth=16 (15 P3 + P1).
- Đối chiếu P3: khớp kết luận repo-1 0 file và tập ứng viên/caveat (P3 đếm hợp mtime+birth S1=2/G1=6/D1=18, T4 báo riêng mtime/birth với birth cắt giây — cùng tập ứng viên, chênh lệch chỉ ở cách đếm hợp/riêng, không mâu thuẫn kết luận).
- **Đề xuất: DECODE GIỮ 303 (0 F, caveat P1 + daemon T9 + T4 postboot khe G1) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc ~16:13Z)

Đã có LIMITS + .done: P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T8, T9 (12 lane). Chưa có: T4 (file này), T10. Số DECODE/boot trích từ P3-285 đã nộp; boot kiểm trực tiếp (`uptime -s` + boot_id cả hai boot); suppressed trích T9-285 §2/§7.

## §8. Chuỗi / neo

Yên #149: 0 attempt (gate đỏ: blockers/lock trên #280, gate0/RAM trên boot mới sau reboot 15:36:29Z), 0 lượt hợp lệ, P3' GIỮ 82, 0-valid đề xuất 18 → 19; bar tickCost GIỮ 60. W1 0 cửa thật, 0 vi phạm, suppressed GIỮ 152 → chuỗi 0-vi-phạm đề xuất GIỮ 1 (parent quyết). DECODE đề xuất GIỮ 303 (0 F, khớp P3; caveat P1 + daemon T9 + T4 khe G1). Preview.tsx 8cba2399 → 412344ed (đổi 14:41:05Z trước DECODE, tree-md5 cập nhật sau GO).

## §9. F tự báo

Ứng viên tự khai duy nhất: `postboot-t4-285-gate0wait-i1-14.log` birth 14:46:50Z trong khe G1 (poller tự ghi output check-only khi phase-split qua và marker DECODE đang gỡ giữa smoke/driver — không phải ghi tay của agent, không nằm trong cửa S1/D1 đang mở; P3-285 §13 đã ghi nhận, parent phán caveat/F). Ngoài ra không ứng viên F-285-T4 nào: kit tạo 14:36:55Z trước mọi marker (gate CLEAR `|| exit 1` trước mọi lần ghi của agent, gồm clone kit, khởi poller/monitor, khởi lại i2 sau reboot, cập nhật tree-md5 15:28:28Z sau GO, quét DECODE 16:13:25Z, viết LIMITS này trong cùng lệnh sau gate-check); trong cửa DECODE poller không lưu snapshot blocker và log qua checkpoint ngoài cây quét — quét §6 xác nhận hidden trong cửa chỉ có P3 + P1 + T9 (+ T4 khe G1), không file T4 nào trong S1/D1. Lưu ý tự báo: tree-md5 cập nhật giữa đợt là thay đổi kit của T4 (preview.tsx do lane khác đổi trước DECODE) — ghi rõ §0/§2 để parent phán.

---
Batch stage: phase9-round285-t4.txt (LIMITS này + .done).
