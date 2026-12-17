# T4-282 — Yên #146 + W1 + DECODE — LIMITS

Đợt 282 mở 05:35:51Z 12/12/2026; FREEZE ~07:35:51Z; hạn cứng 08:35:51Z. Poller deadline tự đặt 07:12:00Z.
Boot mở đợt khả năng **#275** (btime 05:30:43Z, boot_id `7b13ed33-1a54-44d1-8d40-53171bbbfcc9`, kiểm trực tiếp; khả năng reboot #94 ngay trước khi đợt mở). **Reboot giữa đợt 07:02:22Z** sang boot_id `a2b16c9f-2e48-4875-851f-0de3c0677af5` (khả năng **#276**/reboot #95, parent phán) — sau DECODE GO, trong lúc chờ gate; giết poller i1 + monitor i1 (không attempt nào đang chạy; ngân sách 0/3 lúc đó). T4 resume poller i2 `POLL_RESUME=113` 07:03:39Z + monitor i2 (stderr ra `/dev/null`, không ghi file mới trong hidden ngoài log poller/checkpoint ngoài cây quét), chạy tới deadline.
Neo: aggregate đợt 281 §14.1 (l)/(n)/(o)/(q) (§14.2 còn trống khi T4 đọc lúc mở đợt và lúc chốt); T4-281 LIMITS; P3-282 §13 cho cửa DECODE.

## §0. Verdict (parent phán FINAL)

- **Yên #146: 0/3 ATTEMPT — 0 LƯỢT HỢP LỆ, CỬA KHÔNG BAO GIỜ MỞ.** 125 poll (05:37:37–07:11:57Z), gate0 **không đạt ở cả 125/125 poll** (postboot_exit=1 mọi lần kiểm; cờ POSTBOOT_PASS của T56 không xuất hiện trong suốt đợt). Poller thoát đúng deadline 07:12:43Z: `HET HAN CHO 07:12Z — 0 attempt` (poll cuối #125: gate0 đỏ + RAM 974 MB < 1.024). Khác đợt 281 (3/3 attempt tính ngân sách, tickCost 70/67/68 > bar 60): đợt này **không attempt nào tính ngân sách**, nên không có số tickCost mới; bar tickCost GIỮ 60 ms (quyết (l)-280/281). P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 15 → 16** (nền 15 là đề xuất (l)-281, §14.2-281 còn trống — parent quyết cả hai); sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN.
- **Nguyên nhân gate0 không đạt (kiểm trực tiếp):** trên #275 replay apt chạy thật nhưng không trọn gói gate: dpkg_lines 2 → 663 (kẹt ~06:08–06:35Z trong/sau DECODE) → 767 → 955 → 1.303 → 1.473 → 1.528 → 1.631 → 1.751 (poll #109 06:59:36Z, apt=0); postboot check-only lúc đó vẫn FAIL apt: thiếu `gstreamer1.0-plugins-bad` + `gstreamer1.0-plugins-ugly` (GST isomp4/libav đã PASS, plugin hệ thống 110). Apt dừng hẳn (apt=0 từ poll #109) mà 2 gói vẫn thiếu, nên gate0 dự phòng T4 không bao giờ xanh; reboot 07:02:22Z cắt nốt cơ hội còn lại (boot mới dpkg_lines=2, replay bắt đầu lại, không kịp trước deadline 07:12Z). Ngoài gate0, các điều kiện khác từng thỏa riêng lẻ (tree=YES 125/125 e6ebd44b; blockers=0 ở nhiều poll; lock trống ở poll #100–#102; load5 <2 từ ~06:49Z) nhưng không bao giờ cùng lúc với gate0.
- **W1-282: 0 CỬA THẬT (không attempt), 0 VI PHẠM.** Không có cửa W1 nào để quét; không lặp lại F-280-P2-1. **Đề xuất chuỗi 0-vi-phạm GIỮ nguyên giá trị sau 281** (đề xuất (o)-281: 0 → 1; đợt không cửa thật không tăng chuỗi — tiền lệ đợt 272: chuỗi chỉ tính ở đợt đầu có cửa thật) — parent quyết FINAL. b2-spikes.log (round265-t9 dùng chung): 0 GATE-SUPPRESSED mới trong đợt (dòng suppressed cuối 00:53:00Z 12/12, trước đợt) — tổng suppressed GIỮ 144 (tổng `count=` toàn log = 144, kiểm trực tiếp).
- **DECODE-282: S1 [05:42:32, 05:44:42]Z theo marker, G1 [05:44:42, 05:45:45]Z (63 s), D1 [05:45:45, 06:22:33]Z (36m48s, GO 06:22:33Z) — mốc P3-282 §13, không reboot giữa cửa.** Quét độc lập của T4 (319.514 file mtime+birth, rc=0, stderr rỗng, chạy 07:12:57–07:13:44Z gate CLEAR): repo-1 **0 file** mọi cửa; S1 hidden mtime=1, birth=2 (P1 `probe-runW-rep1-seek-stdout.log` + P3 smoke log — ứng viên poller P1 như P3 báo); G1 hidden mtime=2, birth=1 (toàn P3); D1 hidden mtime=14, birth=15 (toàn P3 trừ T9 `early-rate282.log` mtime + cờ `SAMPLER282-ON` trong thư mục P3 — caveat daemon). **Đề xuất T4 khớp P3: DECODE GIỮ 302 (0 F; 1 ứng viên poller P1 ở S1 + caveat T9) — parent quyết FINAL.**
- **tree-md5: preview.tsx e6ebd44b** không đổi suốt đợt (tree=YES 125/125 poll; kiểm lại 07:13Z vẫn e6ebd44b; không cần cập nhật tree-md5.txt).

## §1. Boot

- **#275 (khả năng):** btime 05:30:43Z, boot_id `7b13ed33-1a54-44d1-8d40-53171bbbfcc9`. Replay apt chạy thật: dpkg_lines 2 (poll #1–#13, DECODE chiếm từ poll #8) → 53 → 73 → 133 → 225 → 238 → 326 → 353 → 439 → 465 → 564 → 663 (kẹt dài) → 767 → 850 → 955 → 1.132 → 1.303 → 1.473 → 1.528 → 1.587 → 1.631 → 1.657 → 1.709 → 1.751 rồi apt dừng; postboot_exit=1 ở mọi lần kiểm (thiếu plugins-bad/ugly tới cuối). Chết theo reboot 07:02:22Z (sống ~5.499 s), poll cuối trên boot này #113 07:02:37Z theo checkpoint (mốc poll ghi trước khi process chết hẳn; btime boot mới 07:02:22Z kiểm trực tiếp `uptime -s`).
- **#276 (khả năng):** btime 07:02:22Z, boot_id `a2b16c9f-2e48-4875-851f-0de3c0677af5`, đang sống lúc chốt (07:14Z). Poller i2 resume POLL_RESUME=113: poll #114–#125, dpkg_lines=2 suốt, postboot_exit=1, lock stale-boot của t56-round282, blockers=0, RAM 974–1.683 MB — gate0 không kịp đạt trước deadline 07:12Z.

## §2. Poller

- i1: poll #1–#113 (05:37:37–07:02:37Z, boot #275); chết theo reboot 07:02:22Z. i2 resume `POLL_RESUME=113` 07:03:39Z: poll #114–#125 trên #276; monitor i2 canh (monitor i1 chết theo reboot; monitor i2 không khởi động lại poller sau verdict hết hạn). Poller thoát 07:12:43Z: hết hạn chờ, 0 attempt. Lane chờ gate đã tiếp tục sau DECODE GO 06:22:33Z và sau reboot (bài học đợt 274) — cửa vẫn không mở vì gate0, không phải vì lane dừng.
- 125 poll (theo checkpoint): RAMavail 249–2.678 MB; tree=YES 125/125; decode-flag=1 ở 53 poll (poll #8–#60, khớp khung S1+G1+D1 theo poll; mốc S1 lấy theo marker/P3); gate0 đạt 0/125 (T4-check-only; t5flag chưa có 125/125); khe tách-pha tới 05:45:51Z chồng cửa DECODE nên check-only chỉ bắt đầu chạy thật sau GO (poll #61).
- Checkpoint: `~/.cache/vcut-t4-checkpoints/round282-t4-log-checkpoint.log` 56.066 B, md5 `303bf8c580fbfbfbd1b2091bf5673ea7`; poll-t4.log 55.574 B; chain-t4.log 1.319 B; phase-gate-282.log 7.352 B; decode-windows-282.txt trích cửa DECODE theo poll (mở giữa poll #7/#8, đóng giữa poll #60/#61) — khung đầy đủ theo P3 ở §6.
- Kit clone từ round281-t4 (sed 281→282, 280→281 cho fallback T5; deadline 07:12Z, phase-split 05:45:51Z, monitor END 07:22Z; check-files setup ĐẠT trước khi chạy poller 05:37:33Z — analyzer md5 khớp nguyên vẹn vì baseline 279 trong analyze-t4-p1p3p7.py không bị sed đụng; preview.tsx e6ebd44b khớp tree-md5.txt).

## §3. Attempt — 0/3, không lượt hợp lệ

Không attempt nào chạy: gate0 không đạt ở bất kỳ poll nào nên cửa yên không mở lần nào; ngân sách 3 attempt còn nguyên 0/3, không số tickCost/lớp B mới. Đề xuất: chuỗi 0-valid 15 → 16 (parent quyết, nền 15 từ đề xuất (l)-281); bar tickCost GIỮ 60 ms. Điểm khác đợt 281: nút thắt không còn là tickCost thật (67–70 ms) mà là replay apt không trọn gói gate trên boot mở đợt (thiếu plugins-bad/ugly) cộng reboot 07:02:22Z cắt cửa chờ cuối.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 0 cửa, 0 vi phạm

- Không attempt nên không cửa W1 nào mở trong đợt 282; không có mốc marker attempt để quét. Bài học F-280-P2-1 không tái diễn (không lane nào ghi LIMITS/.done trong cửa W1 vì không có cửa).
- b2-spikes.log: 0 GATE-SUPPRESSED mới trong đợt — tổng suppressed GIỮ 144.
- **T4 phán: 0 vi phạm W1 đợt 282 (0 cửa thật); đề xuất chuỗi 0-vi-phạm GIỮ nguyên giá trị sau 281 — parent quyết FINAL.**

## §6. DECODE — quét độc lập của T4

- Cửa DECODE (S1 theo marker, mốc P3-282 §13): S1 [05:42:32, 05:44:42]Z; G1 [05:44:42, 05:45:45]Z (63 s); D1 [05:45:45, 06:22:33]Z (36m48s, GO 06:22:33Z). Không reboot giữa cửa (boot #275 giữ nguyên; reboot 07:02:22Z sau GO ~40 phút).
- Quét `scan-windows-282-run.py` chạy 07:12:57–07:13:44Z (gate CLEAR bằng `gate282.sh || exit 1` trước khi ghi script + output, sau GO và sau deadline poller): 319.514 file mtime+birth, rc=0, stderr rỗng. S1: repo-1=0, hidden mtime=1 (P1 `round282-p1/probe-runW-rep1-seek-stdout.log`), birth=2 (P1 log đó + P3 smoke log). G1: repo-1=0, hidden mtime=2, birth=1 (toàn P3). D1: repo-1=0, hidden mtime=14 (13 P3 + T9 `early-rate282.log`), birth=15 (toàn P3, gồm `SAMPLER282-ON` trong thư mục P3).
- Đối chiếu P3: khớp kết luận repo-1 0 file và tập ứng viên/caveat (ứng viên poller P1 ở S1; T9 early-rate + SAMPLER282-ON ở D1; P3 đếm hợp mtime+birth S1=3/G1=5/D1=17, T4 báo riêng mtime/birth với birth cắt giây — cùng tập ứng viên, chênh lệch chỉ ở file biên cửa, không mâu thuẫn kết luận).
- **Đề xuất: DECODE GIỮ 302 (0 F, 1 ứng viên poller P1 + caveat T9) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc 07:14Z)

Đã có LIMITS + .done: P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T8 (11 lane). Chưa có: T4 (file này), T9, T10. Số DECODE/boot trích từ P3-282 đã nộp; reboot 07:02:22Z kiểm trực tiếp (`uptime -s` + boot_id).

## §8. Chuỗi / neo

Yên #146: 0 attempt (gate0 không đạt 125/125 poll; thiếu plugins-bad/ugly trên #275 + reboot 07:02:22Z) → 0 lượt hợp lệ, P3' GIỮ 82, 0-valid đề xuất 15 → 16; bar tickCost GIỮ 60. W1 0 cửa, 0 vi phạm, suppressed GIỮ 144, chuỗi 0-vi-phạm đề xuất GIỮ nguyên sau 281. DECODE đề xuất GIỮ 302 (0 F, khớp P3; 1 ứng viên poller P1 + caveat T9). Preview.tsx e6ebd44b không đổi.

## §9. F tự báo

Không ứng viên F-282-T4 nào trong DECODE/W1 của lane khác: kit tạo 05:37:25Z trước mọi marker (gate CLEAR kiểm bằng `gate282.sh || exit 1` trước mọi lần ghi, gồm clone kit, khởi poller/monitor, resume sau reboot 07:03:39Z, quét DECODE 07:12:57Z, viết LIMITS này); trong cửa DECODE poller không lưu snapshot blocker (poll #8 ghi rõ "KHONG luu snapshot file") và log qua checkpoint ngoài cây quét — quét §6 xác nhận hidden trong cửa chỉ có P3 + P1 poller log + T9, không file T4 nào. Tự ghi 1 điểm: lần khởi monitor đầu tiên 05:37:42Z trượt thư mục (monitor-282.sh không tìm thấy, 2 file log rỗng ghi ở `~` ngoài cây quét, đã xóa ngay và khởi lại đúng thư mục 05:37:48Z, gate CLEAR cả hai lần) — không file nào trong repo-1/hidden bị ghi sai chỗ.

---
Batch stage: phase9-round282-t4.txt (LIMITS này + .done).
