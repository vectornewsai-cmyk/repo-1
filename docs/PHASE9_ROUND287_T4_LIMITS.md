# T4-287 — Yên #151 + W1 + DECODE — LIMITS

Đợt 287 mở 20:35:51Z 12/12/2026; FREEZE 22:35Z; hạn cứng 23:35Z. Poller deadline tự đặt 22:12:00Z.
Boot mở đợt khả năng **#283** (btime 20:35:07Z, boot_id `63cc1f8f-d52a-4889-b51f-37b4a5075ba1`, kiểm trực tiếp lúc mở; khả năng reboot #102, #282→#283, 44 s trước đợt mở). **Reboot giữa đợt khả năng #103** (#283→#284 khả năng, btime 21:29:25Z, boot_id `2e3fa8ba-2b54-4baa-b8fe-942d0ffdd938`) — SAU DECODE GO, không reboot trong cửa DECODE. Parent/T01 phán số thứ tự.
Neo: aggregate đợt 286 §11+§14.2 (l)/(n)/(o)/(q); T4-286 LIMITS; P3-287 §13 cho cửa DECODE; T9-287 §2/§7 cho suppressed; T56-287 §2 cho POSTBOOT.

## §0. Verdict (parent phán FINAL)

- **Yên #151: 0 ATTEMPT, 0 LƯỢT HỢP LỆ — cửa yên KHÔNG MỞ lần nào, nhưng khác đợt 285/286: gate0 ĐÃ ĐẠT 17 poll trên #283.** Sau DECODE GO, poll #54–#70 (21:17:07–21:29:31Z) gate0=T4-check-only (postboot_exit=0; cờ POSTBOOT_PASS của T56 không xuất hiện cả 116/116 poll, dpkg_lines=1.569, apt=0) — khớp T56-287: POSTBOOT #283 PASS FINAL, replay hoàn tất trong cửa DECODE. Nhưng gate A không đạt ở bất kỳ poll nào trong 17 poll đó: blockers 1–7 ở 16/17 poll (poll #67 blockers=0 nhưng lock t8-round287 giữ + load1=3,57/load5=3,25), lock t8 giữ #56–#70, load/RAM nhiều poll vượt ngưỡng. Reboot khả năng #103 cắt khung gate0-đạt; trên #284 khả năng gate0 không đạt lại (postboot_exit=1 cả 46/46 poll, dpkg_lines đứng 419). Poller thoát có verdict 22:12Z: `HET HAN CHO 22:12Z — GATE DO LUC HET HAN (poll cuoi #116): gate0(co-T5=chua-co,postboot_exit=1) gateA-RAM(405MB<1024)` + `0 attempt`. Bar tickCost GIỮ 60 ms (quyết (l)-286). P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 20 → 21** (parent quyết — 0 attempt do gate A + reboot, không phải tickCost); sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN.
- **W1-287: 0 CỬA THẬT (0 attempt nên marker W1-ACTIVE không từng đặt), 0 VI PHẠM, suppressed GIỮ 152.** Khớp T9-287 §2/§7 (marker-watch 0 poll W1-ACTIVE, 0 dòng GATE-SUPPRESSED mới, tổng 152). **Chuỗi 0-vi-phạm: đề xuất GIỮ 1** (đợt không có cửa thật thì chuỗi không tăng — tiền lệ 282/285/286; parent quyết FINAL). Vá race-284 (ngủ 15 s + wait_markers_clear sau analyzer) giữ nguyên trong kit 287 nhưng không được thực thi vì 0 attempt — analyzer không chạy lần nào, không race.
- **DECODE-287: S1 [20:41:13, 20:43:31]Z theo marker, G1 [20:43:31, 20:44:34]Z (63 s), D1 [20:44:34, 21:16:31]Z (31m57s, GO 21:16:31Z, 5/5 att1, không reboot trong cửa) — mốc P3-287 §13.** Quét độc lập của T4 (333.844 file mtime+birth, rc=0, stderr rỗng, chạy 22:13:08–22:14:12Z gate CLEAR): repo-1 **0 file** mọi cửa; S1 hidden mtime=0, birth=1 (P3 smoke log); G1 mtime=2, birth=1 (toàn P3); D1 mtime=14 (13 P3 gồm `SAMPLER287-ON` + T9 `early-rate287.log`), birth=15 (toàn P3). Không file T4 nào trong S1/G1/D1. **Đề xuất T4 khớp P3: DECODE GIỮ 303 (0 F; chỉ caveat daemon T9 ở D1, không caveat P1 đợt này) — parent quyết FINAL.** Lưu ý bài học 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác.
- **tree-md5: preview.tsx 412344ed không đổi suốt đợt** (khớp tree-md5.txt từ check-files setup 20:37Z tới poll cuối; không cập nhật tree-md5 giữa đợt).

## §1. Boot

- **#283 khả năng:** btime 20:35:07Z, boot_id `63cc1f8f…`, poll #1–#70. Replay tiến triển thật: dpkg_lines 2 (18 poll đầu) → tăng dần → 1.569 từ poll #25, apt về 0; check-only không chạy trong khe tách-pha + DECODE (53 poll postboot_exit=chua-chay), chạy đầu tiên poll #54 sau GO cho exit=0 và giữ 0 tới poll #70. T56-287 phán POSTBOOT #283 PASS FINAL (REPLAY_DONE + poll0).
- **Reboot giữa đợt khả năng #103:** btime boot mới 21:29:25Z; poll cuối trên #283 là #70 lúc 21:29:31Z (lệch 6 s so với btime — khung chết chỉ khoanh được [21:29:31Z, 21:37:36Z] theo poll/resume, parent phán); poller + monitor chết theo reboot, T4 resume thủ công 21:37:36Z (`POLL_RESUME=70 POLL_INST=i2`, gate CLEAR `|| exit 1` trước khi khởi lại cả hai) — dòng `BOOT-DOI RESUME poll #70` trong log.
- **#284 khả năng (hiện tại lúc nộp):** btime 21:29:25Z, boot_id `2e3fa8ba…`, poll #71–#116 (46 poll), postboot_exit=1 cả 46, dpkg_lines đứng 419 từ poll #80 tới cuối, cờ POSTBOOT_PASS không xuất hiện. T56-287: #284 CHƯA PASS / replay dở dang. Nguyên nhân replay dở dang: CHƯA XÁC MINH ĐƯỢC từ phía T4.

## §2. Poller

- Poller khởi 20:37:09Z (gate CLEAR `|| exit 1` cùng lệnh clone kit + khởi poller; monitor khởi riêng 20:37:12Z sau gate CLEAR), deadline 22:12Z, phase-split 20:45:51Z. Tổng **116 poll** (#1–#70 trên #283 khả năng, #71–#116 trên #284 khả năng sau resume), thoát có verdict ở deadline (0 attempt); monitor nhận verdict và dừng 22:12:38Z, không khởi lại.
- RAMavail 272–2.716 MB toàn đợt (#283: 272–2.663; #284: 405–2.716); decode-flag=1 ở 47 poll (#7–#53); t5flag chưa có suốt 116/116; blockers=0 ở 73/116 poll nhưng không poll nào gate0 + gate A cùng đạt (17 poll gate0 đạt đều vướng blockers/lock/load/RAM như §0).
- Checkpoint: `~/.cache/vcut-t4-checkpoints/round287-t4-log-checkpoint.log` 50.140 B, md5 `b3ec3636…`; poll-t4.log 49.702 B / `d3873624…`; chain-t4.log 1.318 B; phase-gate-287.log 7.257 B.
- Kit clone từ round286-t4 (sed 286→287, fallback T56 285→286; deadline 22:12Z, phase-split 20:45:51Z, monitor END 22:22Z; check-files setup ĐẠT 20:37Z trước khi chạy poller, preview.tsx 412344ed khớp tree-md5.txt). **Sửa lỗi tiềm ẩn khi clone: `t4-attempt-inner.sh` + `check-classb-t4.sh` còn trỏ `round285-t4` trong kit 286 (lệch 1 đợt, không lộ vì 0 attempt nhiều đợt) — đã sửa về `round287-t4` (kèm `round285-*` → `round287-*` trong inner); nếu attempt chạy, artifact sẽ ghi đúng thư mục đợt.** **Vá race-284 giữ nguyên (sau run-analyzers ngủ 15 s + wait_markers_clear trước eval/retry) — không thực thi vì 0 attempt.** Gate-check `gate287.sh || exit 1` trước clone kit + khởi poller/monitor + resume sau reboot + quét DECODE + viết LIMITS này (CLEAR mọi lần).

## §3. Attempt — 0/3, không lượt hợp lệ

- Không attempt nào chạy: khung gate0 đạt duy nhất (#54–#70 trên #283) bị gate A chặn suốt (blockers/lock t8/load/RAM), rồi reboot khả năng #103 cắt khung; trên #284 gate0 không đạt lại trước deadline. Ngân sách 3 attempt còn nguyên, poller thoát có verdict ở deadline.
- Đề xuất: chuỗi 0-valid 20 → 21 (parent quyết); bar tickCost GIỮ 60 ms. Không số tickCost đợt này — không kết luận hồi quy/cải thiện.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 0 cửa thật

- 0 attempt → marker W1-ACTIVE không từng đặt; không cửa W1 nào để quét. T9-287 marker-watch 0 poll W1-ACTIVE, 0 GATE-SUPPRESSED mới, tổng suppressed GIỮ 152 — khớp phía T4 (không attempt, không suppressed phát sinh từ cửa T4).
- **T4 phán: 0 cửa thật, 0 vi phạm; đề xuất chuỗi 0-vi-phạm GIỮ 1 (tiền lệ 282/285/286: 0 cửa chuỗi giữ nguyên) — parent quyết FINAL.**

## §6. DECODE — quét độc lập của T4

- Cửa DECODE (S1 theo marker, mốc P3-287 §13): S1 [20:41:13Z, 20:43:31Z]; G1 [20:43:31Z, 20:44:34Z] (63 s); D1 [20:44:34Z, 21:16:31Z] (31m57s, GO 21:16:31Z, 5/5 att1, không reboot trong cửa; reboot khả năng #103 lúc 21:29:25Z sau GO). Khung poll của T4 khớp: DECODE-WINDOW-MO giữa poll #6 20:40:56Z flag=0 và #7 20:41:42Z flag=1; DONG giữa #53 21:16:22Z flag=1 và #54 21:17:07Z flag=0.
- Quét `scan-windows-287-run.py` chạy 22:13:08–22:14:12Z (gate CLEAR bằng `gate287.sh || exit 1` trước khi ghi cửa sổ + output, sau GO và sau khi poller thoát): 333.844 file mtime+birth, rc=0, stderr rỗng. S1: repo-1=0, hidden mtime=0, birth=1 (P3 smoke log). G1: repo-1=0, hidden mtime=2 (P3 smoke log + json), birth=1 (P3 smoke json). D1: repo-1=0, hidden mtime=14 (13 P3 gồm `SAMPLER287-ON` + T9 `early-rate287.log`), birth=15 (toàn P3).
- Đối chiếu P3: khớp kết luận repo-1 0 file và tập ứng viên/caveat (P3 đếm hợp mtime+birth S1=2/G1=5/D1=17, T4 báo riêng mtime/birth với birth cắt giây — cùng tập ứng viên, chênh lệch chỉ ở cách đếm hợp/riêng, không mâu thuẫn kết luận).
- **Đề xuất: DECODE GIỮ 303 (0 F, chỉ caveat daemon T9 ở D1) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc ~22:14Z)

Đã có LIMITS + .done: P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T8, T9 (12 lane). Chưa có: T4 (file này), T10. Số DECODE/boot trích từ P3-287 đã nộp; boot kiểm trực tiếp (`uptime -s` + boot_id lúc mở, lúc resume và lúc đóng); suppressed trích T9-287 §2/§7; POSTBOOT trích T56-287 §2.

## §8. Chuỗi / neo

Yên #151: 0 attempt (gate0 đạt 17 poll #54–#70 trên #283 nhưng gate A chặn suốt; reboot khả năng #103 cắt khung; #284 gate0 không đạt lại), 0 lượt hợp lệ, P3' GIỮ 82, 0-valid đề xuất 20 → 21; bar tickCost GIỮ 60. W1 0 cửa thật, 0 vi phạm, suppressed GIỮ 152 → chuỗi 0-vi-phạm đề xuất GIỮ 1 (parent quyết). DECODE đề xuất GIỮ 303 (0 F, khớp P3; chỉ caveat daemon T9 D1). Preview.tsx 412344ed không đổi.

## §9. F tự báo

Không ứng viên F-287-T4 nào: kit tạo 20:37Z trước mọi marker (gate CLEAR `|| exit 1` trước mọi lần ghi của agent, gồm clone kit, khởi poller/monitor, resume sau reboot 21:37Z, quét DECODE 22:13:08Z, viết LIMITS này trong cùng lệnh sau gate-check); trong cửa DECODE poller không lưu snapshot blocker và log qua checkpoint ngoài cây quét — quét §6 xác nhận hidden trong cửa chỉ có P3 + T9 (D1), không file T4 nào trong S1/G1/D1; check-only không chạy trong cửa DECODE (bỏ qua đúng quy trình, lần đầu chạy poll #54 sau GO).

---
Batch stage: phase9-round287-t4.txt (LIMITS này + .done).
