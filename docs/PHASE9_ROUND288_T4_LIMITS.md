# T4-288 — Yên #152 + W1 + DECODE — LIMITS

Đợt 288 mở 23:35:51Z 12/12/2026; FREEZE 01:35Z 13/12; hạn cứng 02:35Z. Poller deadline tự đặt 01:12:00Z.
Boot mở đợt khả năng **#285** (btime 23:34:27Z 12/12, boot_id `2111f9e5-5dac-460f-86ab-2495887b8207`, kiểm trực tiếp lúc mở, trong DECODE qua checkpoint, sau GO và lúc nộp; khả năng reboot #104, #284→#285, 84 s trước đợt mở). **Không reboot giữa đợt, không reboot trong cửa DECODE.** Parent/T01 phán số thứ tự.
Neo: aggregate đợt 287 §11+§14.2 (l)/(n)/(o)/(q); T4-287 LIMITS; P3-288 §13 cho cửa DECODE; T9-288 §2/§7 cho suppressed; T56-288 §2 cho POSTBOOT.

## §0. Verdict (parent phán FINAL)

- **Yên #152: 0 ATTEMPT, 0 LƯỢT HỢP LỆ — cửa yên KHÔNG MỞ lần nào; gate0 không đạt ở bất kỳ poll nào (124/124).** Khác 287 (gate0 đạt 17 poll trên #283): trên #285 khả năng cờ POSTBOOT_PASS không xuất hiện 124/124 poll, check-only bỏ qua trong khe tách-pha + DECODE (49 poll postboot_exit=chua-chay), chạy sau GO cho exit=1 ở mọi poll còn lại (75 poll) tới deadline. Replay tiến triển thật (dpkg_lines 2 → 709 lúc GO → 1.750 từ poll #82 00:39:36Z, apt về 0) nhưng không qua gate0 — khớp T56-288: POSTBOOT #285 CHƯA PASS/replay thiếu `gstreamer1.0-plugins-bad` (REPLAY_DONE 00:40:04Z dpkg 1.750, poll0 exit=1); #284 FAIL/STALL FINAL. Poller thoát có verdict 01:12Z: `HET HAN CHO 01:12Z 13/12 — GATE DO LUC HET HAN (poll cuoi #124): gate0(co-T5=chua-co,postboot_exit=1) gateA-RAM(384MB<1024)` + `0 attempt`. Bar tickCost GIỮ 60 ms (quyết (l)-287). P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 21 → 22** (parent quyết — 0 attempt do gate0 không đạt, không phải tickCost); sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN.
- **W1-288: 0 CỬA THẬT (0 attempt nên marker W1-ACTIVE không từng đặt), 0 VI PHẠM, suppressed GIỮ 152.** Khớp T9-288 §2/§7 (marker-watch 0 poll W1-ACTIVE, 0 dòng GATE-SUPPRESSED mới, tổng 152). **Chuỗi 0-vi-phạm: đề xuất GIỮ 1** (đợt không có cửa thật thì chuỗi không tăng — tiền lệ 282/285/286/287; parent quyết FINAL). Vá race-284 (ngủ 15 s + wait_markers_clear sau analyzer) giữ nguyên trong kit 288 nhưng không được thực thi vì 0 attempt — analyzer không chạy lần nào, không race.
- **DECODE-288: S1 [23:41:50, 23:43:51]Z theo marker, G1 [23:43:51, 23:44:55]Z (64 s), D1 [23:44:55, 00:14:59]Z (30m04s, GO 00:14:59Z, 5/5 att1, không reboot trong cửa) — mốc P3-288 §13.** Quét độc lập của T4 (336.619 file mtime+birth, rc=0, stderr rỗng, chạy 01:13:30–01:14:41Z gate CLEAR): repo-1 **0 file** mọi cửa; S1 hidden mtime=1 (P1 gate-wait log), birth=2 (P1 log + P3 smoke log); G1 mtime=2, birth=1 (toàn P3); D1 mtime=14 (13 P3 gồm `SAMPLER288-ON` + T9 `early-rate288.log`), birth=15 (toàn P3). Không file T4 nào trong S1/G1/D1. **Đề xuất T4 khớp P3: DECODE GIỮ 303 (0 F; caveat P1 gate-wait ở S1 + daemon T9 ở D1) — parent quyết FINAL.** Lưu ý bài học 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác.
- **tree-md5: preview.tsx 412344ed không đổi suốt đợt** (khớp tree-md5.txt từ check-files setup 23:37Z tới poll cuối #124; không cập nhật tree-md5 giữa đợt).

## §1. Boot

- **#285 khả năng (duy nhất cả đợt):** btime 23:34:27Z, boot_id `2111f9e5…`, poll #1–#124. Replay tiến triển thật: dpkg_lines 2 (poll #1–#15) → tăng dần trong DECODE (53 poll #16, 292 poll #26, 709 poll #45) → 1.750 từ poll #82 (00:39:36Z) đứng yên tới cuối, apt về 0 từ poll #82; check-only không chạy trong khe tách-pha + DECODE (49 poll postboot_exit=chua-chay), chạy đầu tiên sau GO cho exit=1 và giữ 1 tới poll #124. T56-288 phán POSTBOOT #285 CHƯA PASS (thiếu `gstreamer1.0-plugins-bad`), #284 FAIL/STALL FINAL.
- Không reboot giữa đợt: boot_id/btime không đổi ở mọi poll và lúc nộp (01:14Z). Nguyên nhân replay thiếu 1 package: CHƯA XÁC MINH ĐƯỢC từ phía T4.

## §2. Poller

- Poller khởi 23:38:03Z (gate CLEAR `|| exit 1` cùng lệnh clone kit + khởi poller; monitor khởi riêng ~23:38Z sau gate CLEAR), deadline 01:12Z, phase-split 23:45:51Z. Tổng **124 poll** (#1–#124 trên #285 khả năng, không resume), thoát có verdict ở deadline (0 attempt); monitor nhận verdict và dừng 01:12:10Z, không khởi lại.
- RAMavail 284–2.559 MB toàn đợt; decode-flag=1 ở 43 poll (#7–#49); t5flag chưa có suốt 124/124; blockers=0 ở 80/124 poll, lock trống 58/124, nhưng gate0 không đạt poll nào nên gate A không bao giờ được xét mở cửa.
- Checkpoint: `~/.cache/vcut-t4-checkpoints/round288-t4-log-checkpoint.log` 53.074 B, md5 `d42b293c…`; poll-t4.log 52.630 B / `ab22bda8…`; chain-t4.log 833 B; phase-gate-288.log 8.247 B.
- Kit clone từ round287-t4 (sed 287→288, fallback T56 286→287; deadline 01:12Z 13/12, phase-split 23:45:51Z, monitor END 01:22Z; check-files setup ĐẠT 23:37Z trước khi chạy poller, preview.tsx 412344ed khớp tree-md5.txt). **Vá race-284 giữ nguyên (sau run-analyzers ngủ 15 s + wait_markers_clear trước eval/retry) — không thực thi vì 0 attempt.** Gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` (kèm gate288.sh 6 marker lúc setup) trước clone kit + khởi poller/monitor + quét DECODE + viết LIMITS này (CLEAR mọi lần).

## §3. Attempt — 0/3, không lượt hợp lệ

- Không attempt nào chạy: gate0 không đạt ở 124/124 poll (cờ POSTBOOT_PASS vắng, check-only exit=1 mọi lần chạy sau GO) trước deadline, dù replay tiến tới dpkg 1.750. Ngân sách 3 attempt còn nguyên, poller thoát có verdict ở deadline.
- Đề xuất: chuỗi 0-valid 21 → 22 (parent quyết); bar tickCost GIỮ 60 ms. Không số tickCost đợt này — không kết luận hồi quy/cải thiện.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 0 cửa thật

- 0 attempt → marker W1-ACTIVE không từng đặt; không cửa W1 nào để quét. T9-288 marker-watch 0 poll W1-ACTIVE, 0 GATE-SUPPRESSED mới, tổng suppressed GIỮ 152 — khớp phía T4 (không attempt, không suppressed phát sinh từ cửa T4).
- **T4 phán: 0 cửa thật, 0 vi phạm; đề xuất chuỗi 0-vi-phạm GIỮ 1 (tiền lệ 282/285/286/287: 0 cửa chuỗi giữ nguyên) — parent quyết FINAL.**

## §6. DECODE — quét độc lập của T4

- Cửa DECODE (S1 theo marker, mốc P3-288 §13): S1 [23:41:50Z, 23:43:51Z]; G1 [23:43:51Z, 23:44:55Z] (64 s); D1 [23:44:55Z, 00:14:59Z] (30m04s, GO 00:14:59Z, 5/5 att1, không reboot trong cửa). Khung poll của T4 khớp: DECODE-WINDOW-MO giữa poll #6 23:41:49Z flag=0 và #7 23:42:34Z flag=1; DONG giữa #49 00:14:16Z flag=1 và #50 00:15:01Z flag=0.
- Quét `scan-windows-288-run.py` chạy 01:13:30–01:14:41Z (gate CLEAR `|| exit 1` trước khi ghi cửa sổ + output, sau GO và sau khi poller thoát): 336.619 file mtime+birth, rc=0, stderr rỗng. S1: repo-1=0, hidden mtime=1 (P1 `probe-runAC-rep1-main-stdout.log` gate-wait), birth=2 (P1 log + P3 smoke log). G1: repo-1=0, hidden mtime=2 (P3 smoke log + json), birth=1 (P3 smoke json). D1: repo-1=0, hidden mtime=14 (13 P3 gồm `SAMPLER288-ON` + T9 `early-rate288.log`), birth=15 (toàn P3).
- Đối chiếu P3: khớp kết luận repo-1 0 file và tập ứng viên/caveat (P3 đếm hợp mtime+birth S1=3/G1=5/D1=17, T4 báo riêng mtime/birth với birth cắt giây — cùng tập ứng viên, chênh lệch chỉ ở cách đếm hợp/riêng, không mâu thuẫn kết luận).
- **Đề xuất: DECODE GIỮ 303 (0 F, caveat P1 gate-wait S1 + daemon T9 D1) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc ~01:14Z)

Đã có LIMITS + .done: P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T8, T9 (12 lane). Chưa có: T4 (file này), T10. Số DECODE/boot trích từ P3-288 đã nộp; boot kiểm trực tiếp (`uptime -s` + boot_id lúc mở và lúc đóng); suppressed trích T9-288 §2/§7; POSTBOOT trích T56-288 §2.

## §8. Chuỗi / neo

Yên #152: 0 attempt (gate0 không đạt 124/124 poll trên #285 khả năng dù replay tới dpkg 1.750; không reboot giữa đợt), 0 lượt hợp lệ, P3' GIỮ 82, 0-valid đề xuất 21 → 22; bar tickCost GIỮ 60. W1 0 cửa thật, 0 vi phạm, suppressed GIỮ 152 → chuỗi 0-vi-phạm đề xuất GIỮ 1 (parent quyết). DECODE đề xuất GIỮ 303 (0 F, khớp P3; caveat P1 gate-wait S1 + daemon T9 D1). Preview.tsx 412344ed không đổi.

## §9. F tự báo

Không ứng viên F-288-T4 nào: kit tạo 23:37Z trước mọi marker (gate CLEAR `|| exit 1` trước mọi lần ghi của agent, gồm clone kit, khởi poller/monitor, quét DECODE 01:13:30Z, viết LIMITS này trong cùng lệnh sau gate-check); trong cửa DECODE poller không lưu snapshot blocker và log qua checkpoint ngoài cây quét — quét §6 xác nhận hidden trong cửa chỉ có P3 + P1 gate-wait (S1) + T9 (D1), không file T4 nào trong S1/G1/D1; check-only không chạy trong cửa DECODE (bỏ qua đúng quy trình, lần đầu chạy sau GO cho exit=1).

---
Batch stage: phase9-round288-t4.txt (LIMITS này + .done).
