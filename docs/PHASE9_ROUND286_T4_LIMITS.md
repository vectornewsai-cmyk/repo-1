# T4-286 — Yên #150 + W1 + DECODE — LIMITS

Đợt 286 mở 17:35:51Z 12/12/2026; FREEZE 19:35Z; hạn cứng 20:35Z. Poller deadline tự đặt 19:12:00Z.
Boot mở đợt khả năng **#282** (btime 17:33:51Z, boot_id `192c7eb0-a3a7-4c87-9c7a-da60deec0860`, kiểm trực tiếp lúc mở + lúc đóng; khả năng reboot #101, #281→#282, ~2 phút trước đợt mở). **Không reboot giữa đợt/cửa DECODE** — boot giữ nguyên tới lúc nộp.
Neo: aggregate đợt 285 §11+§14.2 (l)/(n)/(o)/(q); T4-285 LIMITS; P3-286 §13 cho cửa DECODE; T9-286 §2/§7 cho suppressed.

## §0. Verdict (parent phán FINAL)

- **Yên #150: 0 ATTEMPT, 0 LƯỢT HỢP LỆ — cửa yên KHÔNG MỞ lần nào trong cả đợt.** Gate0 KHÔNG ĐẠT suốt 125 poll: cờ POSTBOOT_PASS của T56 không xuất hiện, check-only của T4 postboot_exit=1 mọi lần chạy sau DECODE GO (71 poll ghi postboot_exit=1; trước GO check-only bị bỏ qua do khe tách-pha rồi DECODE), dpkg_lines=2 + apt=1 cả 125/125 poll (replay không chạy/không hoàn tất trên #282 — cùng dạng stall #281 đợt 285). Poller thoát có verdict 19:12Z: `HET HAN CHO 19:12Z — GATE DO LUC HET HAN (poll cuoi #125): gate0(co-T5=chua-co,postboot_exit=1) gateA-RAM(322MB<1024)` + `0 attempt`. Bar tickCost GIỮ 60 ms (quyết (l)-285). P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 19 → 20** (parent quyết — 0 attempt do gate0 đỏ, không phải tickCost); sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN.
- **W1-286: 0 CỬA THẬT (0 attempt nên marker W1-ACTIVE không từng đặt), 0 VI PHẠM, suppressed GIỮ 152.** Khớp T9-286 §2/§7 (marker-watch 0 poll W1-ACTIVE, 0 dòng GATE-SUPPRESSED mới, tổng 152). **Chuỗi 0-vi-phạm: đề xuất GIỮ 1** (đợt không có cửa thật thì chuỗi không tăng — tiền lệ 282/285; parent quyết FINAL). Vá race-284 (ngủ 15 s + wait_markers_clear sau analyzer) giữ nguyên trong kit 286 nhưng không được thực thi vì 0 attempt — analyzer không chạy lần nào, không race.
- **DECODE-286: S1 [17:43:49, 17:45:52]Z theo marker, G1 [17:45:52, 17:46:55]Z (63 s), D1 [17:46:55, 18:18:44]Z (31m49s, GO 18:18:44Z, 5/5 att1, không reboot trong cửa) — mốc P3-286 §13.** Quét độc lập của T4 (330.634 file mtime+birth, rc=0, stderr rỗng, chạy 19:14:45–19:15:52Z gate CLEAR): repo-1 **0 file** mọi cửa; S1 hidden mtime=1 (P1 seek log bị marker chặn), birth=2 (P1 + P3 smoke log); G1 mtime=2, birth=1 (toàn P3); D1 mtime=14 (13 P3 gồm SAMPLER286-ON + T9 early-rate log), birth=15 (toàn P3). **Đề xuất T4 khớp P3: DECODE GIỮ 303 (0 F; caveat P1 gate-wait ở S1 + daemon T9 ở D1) — parent quyết FINAL.** Lưu ý bài học 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác.
- **tree-md5: preview.tsx 412344ed không đổi suốt đợt** (khớp tree-md5.txt từ check-files setup 17:37Z tới poll cuối; không cập nhật tree-md5 giữa đợt).

## §1. Boot

- **#282 (khả năng):** btime 17:33:51Z, boot_id `192c7eb0-a3a7-4c87-9c7a-da60deec0860`, kiểm trực tiếp lúc mở (17:37Z) và lúc đóng (19:14Z) — cùng boot, không reboot giữa đợt. dpkg_lines=2, apt=1 cả 125 poll; postboot check-only FAIL mọi lần (thiếu libevent/libEGL/libavif/libdw/libevdev — replay chưa hoàn tất); cờ POSTBOOT_PASS T56 không xuất hiện. Nguyên nhân replay stall: CHƯA XÁC MINH ĐƯỢC từ phía T4 (giống #281 đợt 285).

## §2. Poller

- Poller khởi 17:37:44Z (gate CLEAR `|| exit 1` cùng lệnh clone kit + khởi poller; monitor khởi riêng 17:37:46Z sau gate CLEAR), monitor canh tới 19:22Z. Poll #1–#125 trên #282, thoát có verdict ở deadline 19:12Z (0 attempt). Lane chờ gate đã tiếp tục sau DECODE GO 18:18:44Z (bài học đợt 274) — cửa không mở do gate0 đỏ suốt (postboot_exit=1/dpkg_lines=2/apt=1), cuối đợt thêm RAMavail 322 MB < gate A 1.024.
- RAMavail 147–2.290 MB (theo poll log); decode-flag=1 ở 46 poll; t5flag chưa có suốt; blockers/lock t8/t56 có lúc hiện nhưng không phải nguyên nhân quyết định (gate0 đỏ mọi poll).
- Checkpoint: `~/.cache/vcut-t4-checkpoints/round286-t4-log-checkpoint.log` 53.256 B, md5 `1ed4ce0808329aa68917fea1a608b51c`; poll-t4.log 52.786 B; chain-t4.log 834 B; phase-gate-286.log 8.045 B.
- Kit clone từ round285-t4 (sed 285→286, 284→285 cho fallback T56; deadline 19:12Z, phase-split 17:45:51Z, monitor END 19:22Z; check-files setup ĐẠT 17:37Z trước khi chạy poller, preview.tsx 412344ed khớp tree-md5.txt). **Vá race-284 giữ nguyên (sau run-analyzers ngủ 15 s + wait_markers_clear trước eval/retry) — không thực thi vì 0 attempt.** Gate-check `gate286.sh || exit 1` trước clone kit + khởi poller/monitor + quét DECODE + viết LIMITS này (CLEAR mọi lần).

## §3. Attempt — 0/3, không lượt hợp lệ

- Không attempt nào chạy: gate0 không đạt lần nào (replay stall trên #282), nên cửa yên không mở dù DECODE GO 18:18:44Z và nhiều poll blockers=0/lock trống/RAM đủ. Ngân sách 3 attempt còn nguyên, poller thoát có verdict ở deadline.
- Đề xuất: chuỗi 0-valid 19 → 20 (parent quyết); bar tickCost GIỮ 60 ms. Không số tickCost đợt này — không kết luận hồi quy/cải thiện.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 0 cửa thật

- 0 attempt → marker W1-ACTIVE không từng đặt; không cửa W1 nào để quét. T9-286 marker-watch 0 poll W1-ACTIVE, 0 GATE-SUPPRESSED mới, tổng suppressed GIỮ 152 — khớp phía T4 (không attempt, không suppressed phát sinh từ cửa T4).
- **T4 phán: 0 cửa thật, 0 vi phạm; đề xuất chuỗi 0-vi-phạm GIỮ 1 (tiền lệ 282/285: 0 cửa chuỗi giữ nguyên) — parent quyết FINAL.**

## §6. DECODE — quét độc lập của T4

- Cửa DECODE (S1 theo marker, mốc P3-286 §13): S1 [17:43:49Z, 17:45:52Z]; G1 [17:45:52Z, 17:46:55Z] (63 s); D1 [17:46:55Z, 18:18:44Z] (31m49s, GO 18:18:44Z, 5/5 att1, không reboot trong cửa). Khung poll của T4 khớp: DECODE-WINDOW-MO giữa poll #9 17:43:47Z flag=0 và #10 17:44:34Z flag=1; DONG giữa #55 18:18:30Z flag=1 và #56 18:19:15Z flag=0.
- Quét `scan-windows-286-run.py` chạy 19:14:45–19:15:52Z (gate CLEAR bằng `gate286.sh || exit 1` trước khi ghi cửa sổ + output, sau GO và sau khi poller thoát): 330.634 file mtime+birth, rc=0, stderr rỗng. S1: repo-1=0, hidden mtime=1 (P1 `probe-runAA-rep1-seek-stdout.log` — gate-wait bị marker chặn), birth=2 (P1 + P3 smoke log). G1: repo-1=0, hidden mtime=2 (P3 smoke log + json), birth=1 (P3 smoke json) — không file T4 nào ở khe G1 đợt này. D1: repo-1=0, hidden mtime=14 (13 P3 gồm `SAMPLER286-ON` + T9 `early-rate286.log`), birth=15 (toàn P3).
- Đối chiếu P3: khớp kết luận repo-1 0 file và tập ứng viên/caveat (P3 đếm hợp mtime+birth S1=3/G1=5/D1=17, T4 báo riêng mtime/birth với birth cắt giây — cùng tập ứng viên, chênh lệch chỉ ở cách đếm hợp/riêng, không mâu thuẫn kết luận).
- **Đề xuất: DECODE GIỮ 303 (0 F, caveat P1 gate-wait S1 + daemon T9 D1) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc ~19:14Z)

Đã có LIMITS + .done: P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T8, T9 (12 lane). Chưa có: T4 (file này), T10. Số DECODE/boot trích từ P3-286 đã nộp; boot kiểm trực tiếp (`uptime -s` + boot_id lúc mở và đóng); suppressed trích T9-286 §2/§7.

## §8. Chuỗi / neo

Yên #150: 0 attempt (gate0 đỏ suốt: replay stall #282, postboot_exit=1/dpkg_lines=2/apt=1), 0 lượt hợp lệ, P3' GIỮ 82, 0-valid đề xuất 19 → 20; bar tickCost GIỮ 60. W1 0 cửa thật, 0 vi phạm, suppressed GIỮ 152 → chuỗi 0-vi-phạm đề xuất GIỮ 1 (parent quyết). DECODE đề xuất GIỮ 303 (0 F, khớp P3; caveat P1 S1 + daemon T9 D1). Preview.tsx 412344ed không đổi.

## §9. F tự báo

Không ứng viên F-286-T4 nào: kit tạo 17:37Z trước mọi marker (gate CLEAR `|| exit 1` trước mọi lần ghi của agent, gồm clone kit, khởi poller/monitor, quét DECODE 19:14:45Z, viết LIMITS này trong cùng lệnh sau gate-check); trong cửa DECODE poller không lưu snapshot blocker và log qua checkpoint ngoài cây quét — quét §6 xác nhận hidden trong cửa chỉ có P3 + P1 (S1) + T9 (D1), không file T4 nào trong S1/G1/D1; check-only không chạy trong cửa DECODE (bỏ qua đúng quy trình, lần đầu chạy poll #56 sau GO).

---
Batch stage: phase9-round286-t4.txt (LIMITS này + .done).
