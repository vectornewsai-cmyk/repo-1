# T4-280 — Yên #144 + W1 + DECODE — LIMITS

Đợt 280 mở 23:35:51Z 11/12/2026; FREEZE ~01:35:51Z 12/12; hạn cứng 02:35:51Z. Poller deadline tự đặt 01:12:00Z.
Boot mở đợt **#271** (btime 23:35:05Z 11/12, boot_id `5621a351-a246-4e1f-8f0a-1a7bbb9f6239`, kiểm trực tiếp; reboot #90 ngay trước khi đợt mở theo P3-280). **Reboot giữa đợt 00:51:41Z** sang boot_id `75f3a05a-3cde-419f-9dab-52b74b9ce455` (kiểm trực tiếp; số thứ tự boot parent/T2 phán) — giết poller i1 + monitor + attempt đang chạy trong cửa W1; T4 gỡ 3 marker W1 stale của chính attempt đó 00:53:12Z (gate-check 5 marker còn lại CLEAR trước khi gỡ, nội dung marker ghi rõ boot cũ/tag attempt1-5621a351), resume poller i2 `POLL_RESUME=95` + monitor mới, chạy tới hết ngân sách attempt.

## §0. Verdict (parent phán FINAL)

- **Yên #144: 3 ATTEMPT TÍNH NGÂN SÁCH + 1 ATTEMPT BỊ REBOOT GIẾT (không tính) — 0 LƯỢT HỢP LỆ.** Cửa mở lần đầu poll #95 00:49:30Z trên #271 (gate0 T4-check-only pb_age=2, RAM 1.267 MB, load1/load5 1,04/1,80, blockers 0, tree YES) nhưng reboot 00:51:41Z giết attempt giữa chừng (JSON partial mtime cuối 00:51:17Z, 0 attempt-done — không tính ngân sách theo luật poller). Trên boot mới replay chạy thật (dpkg_lines 2 → 340 → 880 → 1.397 → 1.569, poll #96–#100), gate0 đạt lại poll #101 00:57:00Z và cả 3 attempt chạy trọn 20/20 + lớp B ĐẠT 5/5 nhưng **tickCost median 86,0 / 86,0 / 89,0 ms đều > bar 60 ms** (cổng F-146-T4-1) nên không lượt nào hợp lệ; poller thoát 01:10:41Z hết 3/3 attempt, trước deadline 01:12Z và FREEZE. P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 13 → 14**; sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN. Bar tickCost GIỮ 60 ms (quyết (l)-279) — số mới 86/86/89 cao hơn hẳn dải 70–77 ms các đợt 274–279, không phải sát bar.
- **W1-280: 4 cửa thật (1 bị reboot cắt + 3 trọn), 1 VI PHẠM — P2 ghi LIMITS + .done trong cửa W1-killed.** Quét độc lập của T4 (313.432 file mtime+birth): W1-killed [00:49:30, 00:51:41)Z repo-1 mtime=2 (`PHASE9_ROUND280_P2_LIMITS.md` birth=mtime 00:50:06,925Z + `.done` 00:50:06,997Z — 36 s sau khi marker W1 lên, cùng một hành vi nộp cờ), hidden (trừ round280-t4)=0; W1-a1/a2/a3 repo-1=0, hidden=0 (birth toàn file của chính T4). **T4 phán: 1 vi phạm W1 (F-280-P2-1 ứng viên, parent đặt tên FINAL); đề xuất chuỗi 0-vi-phạm 1 → 0.** b2-spikes.log (round265-t9 dùng chung): 1 GATE-SUPPRESSED mới 00:53:00Z (marker stale sau reboot, trước khi T4 gỡ 00:53:12Z) — tổng suppressed 143 → 144 (tổng count= trên toàn log = 144, kiểm trực tiếp); SPIKE ngoài cửa không tính.
- **DECODE-280: S1 [23:44:14, 23:46:07]Z theo marker, G1 [23:46:07, 23:47:14]Z (67 s), D1a [23:47:14, 00:15:40]Z (28m26s, GO 00:15:40Z, không reboot trong cửa) — mốc P3-280 §13.** Quét độc lập của T4 (313.432 file, rc=0, stderr rỗng, chạy 01:13:04–01:14:02Z gate CLEAR): repo-1 **0 file** mọi cửa; S1 hidden mtime=1 (P1 probe-runU log — caveat MARKER-HOLD/waiter), birth=2 (P3 smoke + P1 log); G1 hidden mtime=2 (P3 smoke + JSON), birth=2 (JSON P3 + **postboot log của chính T4** 23:47:09Z trong khe G1 — tự báo §9, P3 không tính F); D1a hidden mtime=14 (13 P3 + T9 early-rate280.log — caveat daemon), birth=15 (toàn P3, gồm SAMPLER280-ON trong thư mục P3). **Đề xuất T4 khớp P3: DECODE GIỮ 302 (0 F; caveat P1+T9, + postboot T4 ở G1) — parent quyết FINAL.**
- **tree-md5: preview.tsx 3bff56a0** (đổi 23:41:58Z trước S1; T4 cập nhật tree-md5.txt 00:22:04Z sau GO, gate CLEAR; tree=YES 50/103 poll, MD5-KHAC 53 poll trước khi cập nhật; kiểm lại 01:14Z vẫn 3bff56a0).

## §1. Boot

- **#271:** btime 23:35:05Z 11/12, boot_id `5621a351-a246-4e1f-8f0a-1a7bbb9f6239`. Replay chạy: dpkg_lines 521 (poll #1) → 1.569 (từ poll #11); gate0 đạt qua T4 check-only từ poll #13 (sau khe DECODE) nhưng tree MD5-KHAC tới 00:22:04Z, sau đó blockers/lock/load5/RAM chặn tới poll #95. Chết theo reboot 00:51:41Z giữa attempt.
- **Boot mới:** btime 00:51:41Z, boot_id `75f3a05a-3cde-419f-9dab-52b74b9ce455`, đang sống lúc chốt (01:14Z). Replay chạy thật: dpkg_lines 2 (#96) → 340 → 880 → 1.397 → 1.569 (#100); postboot_exit=1 ở poll #96–#100, =0 từ #101; gate0 đạt #101 và giữ suốt 3 attempt. Khác mẫu 278/279 (boot mới replay không chạy) — đợt này replay boot mới chạy trọn trong ~5 phút.

## §2. Poller

- i1: poll #1–#95 (23:38:05–00:49:30Z, boot #271) + attempt bị reboot giết; chết theo reboot. i2 resume `POLL_RESUME=95` 00:53:12Z: poll #96–#103 trên boot mới + 3 attempt; monitor canh cả hai instance (monitor i1 chết theo reboot, monitor i2 không khởi động lại poller sau verdict hết attempt). Poller thoát 01:10:41Z: hết 3/3 attempt, 0 lượt hợp lệ.
- 103 poll: RAMavail 506–2.363 MB; tree=YES 50/103; decode-flag=1 ở 40 poll (khớp khung S1+G1+D1a của P3, 2 cửa theo poll); gate0 đạt 50 poll (T4-check-only; t5flag chưa có 103/103, postboot_exit=0 ở 86 poll, =1 ở 5 poll đầu boot mới); blockers=0 ở 62 poll. Gate A + gate0 cùng đạt lần đầu poll #95 (load5 <2 là điều kiện cuối cùng thỏa — poll #90/#92/#94 đều kẹt load5 2,13/2,33/2,00 hoặc load1/RAM).
- Checkpoint: `~/.cache/vcut-t4-checkpoints/round280-t4-log-checkpoint.log` 217.276 B, md5 `60271f54f06cddf15bc27e16bcc266de`; poll-t4.log 59.569 B; chain-t4.log 168.800 B. decode-windows-280.txt trích đúng 2 cửa DECODE theo poll.
- Kit clone từ round279-t4 (sed 279→280, 278→279 cho fallback; deadline 01:12Z, phase-split 23:45:51Z, monitor END 01:22Z; check-files setup ĐẠT trước khi chạy poller, gồm probe/b.json/vite config + 10 analyzer md5 khớp; check-files cũng ĐẠT trước từng attempt, kể cả attempt bị giết).

## §3. Attempt — 3/3 tính ngân sách (+1 bị giết), 0 hợp lệ

| attempt | cửa W1 | kết quả | tickCost median (n) | lớp B |
|---|---|---|---|---|
| attempt1-5621a351 (#271) | 00:49:30–00:51:41Z (reboot cắt) | bị giết giữa chừng, JSON partial, không tính ngân sách | — | — |
| attempt1-75f3a05a | 00:57:01–01:01:01Z | 20/20 | **86,0 ms** (n=404, p90 117,7, max 259) | 5/5 |
| attempt2-75f3a05a | 01:01:33–01:05:37Z | 20/20 | **86,0 ms** (n=427, p90 114,0, max 200) | 5/5 |
| attempt3-75f3a05a | 01:06:08–01:10:08Z | 20/20 | **89,0 ms** (n=434, p90 120,0, max 209) | 5/5 |

Cả 3 attempt tính ngân sách đều vượt bar 60 ms rõ rệt (86/86/89) dù lớp B sạch 5/5 (load1_max 2,91/2,72/2,50; RAM_min 723/994/982 MB, 0 mẫu <500 MB; dpkg delta 0). Đề xuất: chuỗi 0-valid 13 → 14; bar tickCost GIỮ 60 ms theo (l)-279 (parent quyết nếu đổi). Điểm khác các đợt trước: gate0/replay không còn là nút thắt đợt này (cửa mở 4 lần) — nút thắt là tickCost thật trên boot mới.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 4 cửa, 1 vi phạm (P2)

- Cửa: W1-killed [00:49:30, 00:51:41)Z (marker 3 đường, reboot cắt, T4 gỡ marker stale 00:53:12Z); W1-a1 [00:57:01, 01:01:01)Z; W1-a2 [01:01:33, 01:05:37)Z; W1-a3 [01:06:08, 01:10:08)Z (mốc tạo/xóa marker trong chain-t4.log).
- Quét mtime+birth 313.432 file (01:13:04–01:14:02Z, gate CLEAR): W1-killed repo-1 mtime=2 — `docs/PHASE9_ROUND280_P2_LIMITS.md` (birth=mtime 00:50:06,925Z) + `.done` (00:50:06,997Z), tức P2 nộp cờ 36 s sau khi cửa W1 mở; hidden (trừ round280-t4)=0; birth còn lại toàn file T4. W1-a1/a2/a3: repo-1=0, hidden=0, birth toàn file T4 (gồm analyzer của attempt trước ghi đầu cửa a2 — của chính chủ cửa).
- b2-spikes.log: 1 GATE-SUPPRESSED mới 00:53:00Z count=1 (marker stale sau reboot) — tổng suppressed 143 → 144. SPIKE trong đợt đều ngoài cửa W1 (cuối trước cửa: 00:38:55Z; sau reboot 00:53:42Z trở đi ngoài mọi cửa) nên không tính thêm.
- **T4 phán: 1 vi phạm W1 đợt 280 (P2, 2 file cùng hành vi nộp cờ trong W1-killed); đề xuất chuỗi 0-vi-phạm 1 → 0 — parent quyết FINAL + đặt tên F.**

## §6. DECODE — quét độc lập của T4

- Cửa DECODE (S1 theo marker, mốc P3-280 §13): S1 [23:44:14, 23:46:07]Z; G1 [23:46:07, 23:47:14]Z (67 s); D1a [23:47:14, 00:15:40]Z (28m26s, GO 00:15:40Z, không reboot trong cửa).
- Quét `scan-windows-280-run.py` chạy 01:13:04–01:14:02Z (gate CLEAR bằng `gate280.sh || exit 1` trước khi ghi script + output, sau GO): 313.432 file mtime+birth, rc=0, stderr rỗng. S1: repo-1=0, hidden mtime=1 (P1 probe-runU log), birth=2 (P3 smoke + P1 log). G1: repo-1=0, hidden mtime=2 (P3 smoke + JSON), birth=2 (P3 JSON + postboot log T4). D1a: repo-1=0, hidden mtime=14 (13 P3 + T9 early-rate280.log), birth=15 (toàn P3).
- Đối chiếu P3: khớp kết luận repo-1 0 file và tập ứng viên/caveat (P1 MARKER-HOLD ở S1, T9 early-rate + SAMPLER280-ON ở D1a, postboot T4 ở G1; P3 đếm hợp mtime+birth S1=3/G1=6/D1a=17, T4 báo riêng mtime/birth — cùng tập ứng viên, không mâu thuẫn kết luận).
- **Đề xuất: DECODE GIỮ 302 (0 F, caveat P1+T9 + postboot T4 ở G1) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc 01:14Z)

Đã có LIMITS + .done: P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T8 (11 lane). Chưa có: T4 (file này), T9, T10. Số DECODE/boot mở đợt trích từ P3-280 đã nộp; reboot 00:51:41Z kiểm trực tiếp; P2 LIMITS trong cửa W1 kiểm trực tiếp bằng stat birth/mtime.

## §8. Chuỗi / neo

Yên #144: 3 attempt tính ngân sách (tickCost 86/86/89 > 60) + 1 attempt bị reboot giết → 0 lượt hợp lệ, P3' GIỮ 82, 0-valid đề xuất 13 → 14; bar tickCost GIỮ 60. W1 4 cửa, 1 vi phạm P2, suppressed 143 → 144, chuỗi 0-vi-phạm đề xuất 1 → 0. DECODE đề xuất GIỮ 302 (0 F, khớp P3). Reboot giữa đợt 00:51:41Z (#271 → boot 75f3a05a, replay boot mới chạy trọn); preview.tsx 3bff56a0.

## §9. F tự báo

Không ứng viên F-280-T4 nào trong DECODE/W1 của lane khác: kit tạo 23:37Z trước mọi marker (gate CLEAR kiểm bằng `gate280.sh || exit 1` trước mọi lần ghi, gồm clone kit, khởi/resume poller, cập nhật tree-md5 00:22:04Z, gỡ marker stale 00:53:12Z, quét DECODE/W1 01:13:04Z, viết LIMITS này); poller log qua log_write đệm bộ nhớ + checkpoint ngoài cây quét. Tự ghi 2 điểm: (1) postboot log của T4 (`postboot-t4-280-gate0wait-i1-13.log`, birth 23:47:09Z) nằm trong khe G1 — poller chạy check-only ở poll #13 khi marker smoke đã gỡ nhưng marker driver chưa đặt; ngoài S1/D1a, P3 không tính F, parent phán. (2) tree-md5 cập nhật muộn 00:22:04Z (preview đổi 23:41:58Z nhưng DECODE chiếm 23:44–00:15Z nên không ghi được trong cửa; cập nhật ngay khi kiểm gate CLEAR sau GO — 53 poll tree=MD5-KHAC là hệ quả).

---
Batch stage: phase9-round280-t4.txt (LIMITS này + .done).
