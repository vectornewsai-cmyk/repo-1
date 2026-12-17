# T4-279 — Yên #143 + W1 + DECODE — LIMITS

Đợt 279 mở 20:35:51Z 11/12/2026; FREEZE ~22:35:51Z; hạn cứng 23:35:51Z. Poller deadline tự đặt 22:12:00Z.
Boot mở đợt **#269** (btime 20:31:53Z, boot_id `1fec3d06-4dcc-441b-87ed-747bb9e39aec`, kiểm trực tiếp). **Reboot giữa đợt 21:34:57Z** sang boot_id `991811fd-7902-4bea-9a2d-07643f51ebdc` (kiểm trực tiếp; số thứ tự boot parent/T2 phán) — giết poller i1 + monitor sau poll #76; T4 resume poller i2 `POLL_RESUME=76` lúc 21:38:18Z + monitor mới, chạy tới hết deadline.

## §0. Verdict (parent phán FINAL)

- **Yên #143: 0 ATTEMPT — 0 LƯỢT HỢP LỆ, gate không mở lần nào trong 121 poll.** Khác 278: trên boot #269 replay CÓ chạy (dpkg_lines 2 → 305 → 1.238 → 1.569) và gate0 ĐẠT qua T4 check-only ở 20 poll (#57–#76, 21:20:19–21:34:56Z, postboot_exit=0), nhưng cửa yên vẫn không mở vì: khe tách pha tới 20:45:51Z + DECODE 20:44:26–21:20:02Z chiếm đầu đợt; preview.tsx đổi 91146d94 → 27b6205a lúc 20:40:34Z (trước S1) nên tree=MD5-KHAC ở 57 poll tới khi T4 cập nhật tree-md5.txt=27b6205a lúc 21:23:46Z (gate CLEAR, sau GO); sau đó blockers/lock T8 + load/RAM chặn (gateA+gate0 cùng đạt: 0 poll) và reboot 21:34:57Z cắt đúng lúc gate0 đang đạt. Trên boot mới replay KHÔNG chạy (dpkg_lines=2 suốt poll #77–#121, postboot_exit=1 ở 45 poll toàn đợt, t5flag chưa có 121/121) nên gate0 không đạt lại; poller hết deadline 22:12Z, thoát lúc 22:12:41Z, ngân sách 3/3 attempt còn nguyên. P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 12 → 13**; sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN. Bar tickCost GIỮ 60 ms (quyết (l)-278), không số tickCost mới.
- **W1-279: 0 cửa thật (không attempt nên marker W1-ACTIVE không mở), 0 vi phạm.** b2-spikes.log (round265-t9 dùng chung) có SPIKE trong đợt (cuối 21:58:27Z) nhưng ngoài mọi cửa W1 (không có cửa) nên không tính; tổng suppressed GIỮ 143 (tổng count= trên toàn log = 143, kiểm trực tiếp). **Chuỗi 0-vi-phạm đề xuất GIỮ 1** (0 cửa = giữ nguyên, tiền lệ 276/278) — parent quyết FINAL.
- **DECODE-279: S1 [20:44:26, 20:46:25]Z theo marker, G1 [20:46:25, 20:47:31]Z (66 s), D1a [20:47:31, 21:20:02]Z (32m31s, GO 21:20:02Z, không reboot trong cửa) — mốc P3-279 §13.** Quét độc lập của T4 (310.283 file mtime+birth, rc=0, stderr rỗng, chạy 22:13:34–22:14:18Z gate CLEAR) khớp kết luận P3: repo-1 **0 file** mọi cửa; S1 hidden mtime=1 (P1 probe-runT-rep1-seek-stdout.log — caveat MARKER-HOLD/waiter), birth=2 (P3 smoke log + P1 log đó); G1 mtime=2, birth=1 (toàn P3); D1a mtime=14 (13 P3 + T9 early-rate279.log — caveat daemon), birth=15 (toàn P3). **Đề xuất T4 khớp P3: DECODE GIỮ 302 (0 F; 2 caveat P1+T9) — parent quyết FINAL.** T4: 0 file mtime và 0 file birth trong S1/G1/D1a (log poller đệm bộ nhớ + checkpoint ngoài cây quét trong suốt cửa).
- **tree-md5: preview.tsx 27b6205a** (đổi lúc 20:40:34Z trước S1; T4 cập nhật tree-md5.txt 21:23:46Z sau GO, gate CLEAR; tree=YES 64/121 poll, MD5-KHAC 57 poll trước khi cập nhật; kiểm lại 22:14Z vẫn 27b6205a).

## §1. Boot

- **#269:** btime 20:31:53Z, boot_id `1fec3d06-4dcc-441b-87ed-747bb9e39aec`. Replay chạy: dpkg_lines 2 (poll #1) → 305 (#12) → 1.238 (#13) → 1.569 (từ #24); gate0 đạt qua T4 check-only #57–#76. Chết theo reboot 21:34:57Z.
- **Boot mới:** btime 21:34:57Z, boot_id `991811fd-7902-4bea-9a2d-07643f51ebdc`, đang sống lúc chốt (22:14Z). Replay không chạy: dpkg_lines=2 suốt #77–#121, postboot_exit=1, gate0 không đạt — cùng mẫu #267 đợt 278.

## §2. Poller

- i1: poll #1–#76 (20:38:05–21:34:56Z, boot #269), chết theo reboot. i2 resume `POLL_RESUME=76` 21:38:18Z: poll #77–#121 trên boot mới; monitor canh cả hai instance (monitor i1 chết theo reboot, monitor i2 báo poller hết hạn 22:12Z, không khởi động lại). Poller thoát 22:12:41Z: hết hạn, 0 attempt, gate đỏ lúc hết hạn = gate0 (cờ T5 chưa có, postboot_exit=1) + RAM 309 MB + lock T56.
- 121 poll: RAMavail 309–2.262 MB; tree=YES 64/121; decode-flag=1 ở 47 poll (#10–#56, khớp khung S1+G1+D1a của P3); gate0 đạt 20 poll (#57–#76, chỉ trên #269 sau GO), không đạt 101 poll; t5flag chưa có suốt đợt. Gate A + gate0 cùng đạt: 0 poll (khe tách pha/DECODE/tree-MD5-KHAC/blockers-lock-load-RAM, rồi reboot + gate0 boot mới).
- Checkpoint: `~/.cache/vcut-t4-checkpoints/round279-t4-log-checkpoint.log` 53.503 B, md5 `8464248fa338a43b250e11bafdec9129`; poll-t4.log 53.049 B. decode-windows-279.txt trích đúng 1 cửa DECODE theo poll (mở giữa poll #9/#10, đóng giữa #56/#57).
- Kit clone từ round278-t4 (sed 278→279, 277→278 cho fallback; deadline 22:12Z, phase-split 20:45:51Z, monitor END 22:22Z; check-files setup ĐẠT trước khi chạy poller, gồm probe/b.json/vite config + 10 analyzer md5 khớp).

## §3. Attempt — 0/3, 0 hợp lệ

Không attempt nào chạy: gate không mở (§0/§2) nên cửa yên không mở; ngân sách 3 attempt còn nguyên trên đĩa (0 file attempt-done-*). Không có số tickCost/lớp B đợt này; bar tickCost GIỮ 60 ms, chuỗi 14 attempt vượt bar 272–277 không đổi. Đề xuất: chuỗi 0-valid 12 → 13. Điểm cần parent/T56 xử lý vẫn là replay/POSTBOOT trên boot mới (boot #269 replay chạy + gate0 đạt nhưng bị DECODE/tree/blockers/reboot ăn hết cửa; boot mới replay không chạy) — không phải bar hay deadline của T4.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 0 cửa, 0 vi phạm

- Marker W1-ACTIVE không mở lần nào (0 attempt). Không có cửa để quét ghi-trong-cửa của lane khác.
- b2-spikes.log: SPIKE cuối trong đợt 21:58:27Z nhưng không cửa W1 nào đang mở nên không phải vi phạm; 0 GATE-SUPPRESSED mới — tổng suppressed GIỮ 143 (tổng count= = 143).
- **T4 phán FINAL: 0 vi phạm W1 đợt 279; đề xuất chuỗi 0-vi-phạm GIỮ 1 (0 cửa) — parent quyết.**

## §6. DECODE — quét độc lập của T4

- Cửa DECODE (S1 theo marker, mốc P3-279 §13): S1 [20:44:26, 20:46:25]Z; G1 [20:46:25, 20:47:31]Z; D1a [20:47:31, 21:20:02]Z (GO 21:20:02Z, không reboot trong cửa). Không cửa W1.
- Quét `scan-windows-279-run.py` chạy 22:13:34–22:14:18Z (gate CLEAR bằng `gate279.sh || exit 1` trước khi ghi output, sau GO): 310.283 file mtime+birth, rc=0, stderr rỗng. S1: repo-1=0, hidden mtime=1 (P1 seek-stdout log), birth=2 (P3 smoke + P1 log). G1: repo-1=0, hidden mtime=2 (P3 smoke + JSON), birth=1 (P3 JSON). D1a: repo-1=0, hidden mtime=14 (13 P3 + T9 early-rate279.log), birth=15 (toàn P3).
- Đối chiếu P3: khớp kết luận repo-1 0 file và tập ứng viên/caveat (P1 MARKER-HOLD ở S1, T9 early-rate ở D1a; P3 đếm hợp mtime+birth S1=3/G1=5/D1a=17, T4 báo riêng mtime/birth — cùng tập ứng viên, không mâu thuẫn kết luận). T4 0 file trong cả 3 cửa.
- **Đề xuất: DECODE GIỮ 302 (0 F, 2 caveat P1+T9) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc 22:14Z)

Đã có LIMITS: P1, P2, P3, P4, T01, T1, T2, T5, T7, T8 (10 lane). Chưa có: T4 (file này), T56, T9, T10. Số DECODE/boot mở đợt trích từ P3-279 đã nộp; reboot 21:34:57Z kiểm trực tiếp.

## §8. Chuỗi / neo

Yên #143 0 attempt (gate0 đạt 20 poll trên #269 sau GO nhưng tree/blockers/lock/RAM chặn, reboot cắt, boot mới gate0 không đạt) → P3' GIỮ 82, 0-valid đề xuất 12 → 13; bar tickCost GIỮ 60, không số mới. W1 0 cửa, suppressed GIỮ 143, chuỗi 0-vi-phạm đề xuất GIỮ 1. DECODE đề xuất GIỮ 302 (0 F, khớp P3). Reboot giữa đợt 21:34:57Z (#269 → boot 991811fd); preview.tsx 27b6205a.

## §9. F tự báo

Không ứng viên F-279-T4 nào: kit tạo 20:37Z trước mọi marker (gate CLEAR kiểm bằng `gate279.sh || exit 1` trước mọi lần ghi, gồm clone kit, khởi/resume poller, cập nhật tree-md5 21:23:46Z, quét DECODE 22:13:34Z, viết LIMITS này); poller log qua log_write đệm bộ nhớ + checkpoint ngoài cây quét; T4 0 file mtime/birth trong DECODE; không cửa W1 nên không ghi trong cửa W1. Tự ghi: tree-md5 cập nhật muộn 21:23:46Z (preview đổi 20:40:34Z nhưng DECODE chiếm 20:44–21:20Z nên không ghi được trong cửa; cập nhật ngay sau khi kiểm gate CLEAR sau GO — 57 poll tree=MD5-KHAC là hệ quả, gồm cả 20 poll gate0 đạt).

---
Batch stage: phase9-round279-t4.txt (LIMITS này + .done).
