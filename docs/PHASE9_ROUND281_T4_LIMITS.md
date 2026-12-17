# T4-281 — Yên #145 + W1 + DECODE — LIMITS

Đợt 281 mở 02:35:51Z 12/12/2026; FREEZE ~04:35:51Z; hạn cứng 05:35:51Z. Poller deadline tự đặt 04:12:00Z.
Boot mở đợt **#273** (btime 02:35:06Z, boot_id `af33f0dc-9e15-49fc-b835-2fa70720de9f`, kiểm trực tiếp; khả năng reboot #92 ngay trước khi đợt mở). **Reboot giữa đợt 03:11:46Z** sang boot_id `7b3f9312-19cc-42e9-8785-934d0c16a00c` (**#274** theo P3-281, khả năng reboot #93) — **giữa cửa DECODE D1a**, giết poller i1 + monitor i1 (không attempt nào đang chạy; ngân sách 0/3 lúc đó). T4 resume poller i2 `POLL_RESUME=47` 03:12:56Z + monitor i2 (stderr/monitor output ra ngoài cây quét, không ghi file mới trong hidden khi marker DECODE còn lên), chạy tới hết ngân sách attempt. Marker DECODE stale của P3 còn trên đĩa suốt khe reboot tới GO 03:19:57Z — T4 không gỡ marker của lane khác.

## §0. Verdict (parent phán FINAL)

- **Yên #145: 3/3 ATTEMPT TÍNH NGÂN SÁCH — 0 LƯỢT HỢP LỆ.** Cả 3 attempt trên #274 chạy trọn 20/20 + lớp B ĐẠT 5/5 nhưng **tickCost median 70,0 / 67,0 / 68,0 ms đều > bar 60 ms** (cổng F-146-T4-1) nên không lượt nào hợp lệ; poller thoát 04:08:09Z hết 3/3 attempt, trước deadline 04:12Z và FREEZE. Cửa mở lần đầu poll #104 03:55:44Z (gate0 T4-check-only pb_age=3, RAM 1.325 MB, blockers 0, tree YES e6ebd44b) sau khi load5 <2 là điều kiện cuối cùng thỏa. P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 14 → 15**; sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN. Bar tickCost GIỮ 60 ms (quyết (l)-280) — số mới 67–70 ms thấp hơn hẳn 86–89 ms đợt 280, quay về dải 70–77 ms các đợt 274–279 nhưng vẫn trên bar.
- **W1-281: 3 cửa thật trọn, 0 VI PHẠM.** Quét độc lập của T4 (316.593 file mtime+birth): W1-a1/a2/a3 repo-1 mtime=0, hidden (trừ round281-t4)=0, birth toàn file của chính T4 (10 file/cửa). Không lặp lại F-280-P2-1. **Đề xuất chuỗi 0-vi-phạm 0 → 1** (đợt đầu sạch sau khi đứt, tiền lệ đợt 179). b2-spikes.log (round265-t9 dùng chung): 0 GATE-SUPPRESSED mới — tổng suppressed GIỮ 144 (tổng count= trên toàn log = 144, kiểm trực tiếp).
- **DECODE-281: S1 [02:44:34, 02:46:36]Z theo marker, G1 [02:46:36, 02:47:41]Z (65 s), D1a [02:47:41, 03:12:05]Z (24m24s, reboot #274 cắt lúc 03:11:46Z), G2 [03:12:05, 03:13:05]Z (60 s khe reboot/resume), D1b [03:13:05, 03:19:57]Z (6m52s, GO 03:19:57Z) — mốc P3-281 §13.** Quét độc lập của T4 (316.593 file, rc=0, stderr rỗng, chạy 04:08:33–04:08:55Z gate CLEAR): repo-1 **0 file** mọi cửa; S1 hidden mtime=0, birth=1 (P3 smoke log); G1 hidden mtime=2, birth=1 (toàn P3); D1a hidden mtime=13 (12 P3 + T9 early-rate281.log — caveat daemon), birth=13 (toàn P3, gồm SAMPLER281-ON trong thư mục P3); G2 hidden mtime=0, birth=1 (P3 probe d log); D1b hidden mtime=2, birth=2 (toàn P3). **Đề xuất T4 khớp P3: DECODE GIỮ 302 (0 F; 1 caveat T9) — parent quyết FINAL.**
- **tree-md5: preview.tsx e6ebd44b** (đổi trước poll #9 02:43:29Z, trước S1; T4 cập nhật tree-md5.txt 03:20:35Z ngay sau GO, gate CLEAR; tree=YES 52/106 poll, MD5-KHAC 54 poll trước khi cập nhật; kiểm lại 04:08Z vẫn e6ebd44b).

## §1. Boot

- **#273:** btime 02:35:06Z, boot_id `af33f0dc-9e15-49fc-b835-2fa70720de9f`. Replay chạy: dpkg_lines 488 (poll #2) → 1.569 (từ poll #15, trong cửa DECODE); gate0 không đạt trên #273 (check-only bỏ qua khe tách-pha tới 02:45:51Z rồi DECODE chiếm tới reboot; tree MD5-KHAC từ poll #9). Chết theo reboot 03:11:46Z giữa D1a, poll cuối #47.
- **#274:** btime 03:11:46Z, boot_id `7b3f9312-19cc-42e9-8785-934d0c16a00c`, đang sống lúc chốt (04:09Z). Replay chạy thật nhưng chậm: dpkg_lines 2 (poll #48–#58, marker DECODE còn lên) → 133 → 292 → 488 → 787 → 1.171 → 1.449 → 1.549 → 1.569 (poll #76 03:34:26Z); postboot_exit=1 ở poll #58–#76, =0 từ #77 03:35:13Z; gate0 đạt #77 và giữ suốt 3 attempt. Nút thắt sau gate0 là lock T8/T56 + blockers + load5/RAM tới poll #104.

## §2. Poller

- i1: poll #1–#47 (02:37–03:12:10Z, boot #273); chết theo reboot giữa DECODE (log đệm trong RAM mất — checkpoint ngoài cây quét giữ đủ; poll-t4.log thiếu đoạn đệm DECODE #11–#47, checkpoint là nguồn đầy đủ). i2 resume `POLL_RESUME=47` 03:12:56Z: poll #48–#106 trên #274 + 3 attempt; monitor i2 canh (monitor i1 chết theo reboot, monitor i2 không khởi động lại poller sau verdict hết attempt). Poller thoát 04:08:09Z: hết 3/3 attempt, 0 lượt hợp lệ.
- 106 poll (theo checkpoint): RAMavail 376–2.657 MB; tree=YES 52/106; decode-flag=1 ở 47 poll (khớp khung D1a+G2+D1b theo poll; S1/G1 trước khe tách-pha nên poller không thấy marker smoke — mốc S1 lấy theo P3); gate0 đạt 30 poll (T4-check-only; t5flag chưa có 106/106); blockers=0 ở 63 poll. Gate A + gate0 cùng đạt lần đầu poll #104 (load5 <2 là điều kiện cuối cùng thỏa — poll #101/#103 đều kẹt load5 2,60/2,10).
- Checkpoint: `~/.cache/vcut-t4-checkpoints/round281-t4-log-checkpoint.log` 213.517 B, md5 `fa62e904001617eb9f5963d3015fb2f7`; poll-t4.log 42.543 B (thiếu đoạn đệm mất theo reboot, xem trên); chain-t4.log 163.352 B. decode-windows-281.txt trích cửa DECODE theo poll của i2 (03:12:56–03:20:28Z) — khung đầy đủ theo P3 ở §6.
- Kit clone từ round280-t4 (sed 280→281, 279→280 cho fallback; deadline 04:12Z, phase-split 02:45:51Z, monitor END 04:22Z; check-files setup ĐẠT trước khi chạy poller sau khi hoàn nguyên 1 dòng comment analyzer bị sed đổi số baseline 279→280 — md5 analyzer khớp lại 7affe3f2; check-files cũng ĐẠT trước từng attempt).

## §3. Attempt — 3/3 tính ngân sách, 0 hợp lệ

| attempt | cửa W1 | kết quả | tickCost median (n) | lớp B |
|---|---|---|---|---|
| attempt1-7b3f9312 | 03:55:44–03:59:30Z | 20/20 | **70,0 ms** (n=493, p90 95,0, max 156) | 5/5 |
| attempt2-7b3f9312 | 03:59:58–04:03:40Z | 20/20 | **67,0 ms** (n=507, p90 93,4, max 140) | 5/5 |
| attempt3-7b3f9312 | 04:04:02–04:07:43Z | 20/20 | **68,0 ms** (n=510, p90 94,1, max 182) | 5/5 |

Cả 3 attempt đều vượt bar 60 ms (70/67/68) dù lớp B sạch 5/5 (load1_max 1,03/1,70/1,38; RAM_min 568/1.643/1.676 MB, 0 mẫu <500 MB; dpkg delta 0). Đề xuất: chuỗi 0-valid 14 → 15; bar tickCost GIỮ 60 ms theo (l)-280 (parent quyết nếu đổi). Điểm khác đợt 280: tickCost hạ từ 86–89 xuống 67–70 ms trên boot mới sau replay trọn; nút thắt vẫn là tickCost thật, cộng thêm lock/load5 trì hoãn cửa mở tới 03:55Z.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 3 cửa, 0 vi phạm

- Cửa: W1-a1 [03:55:44, 03:59:30)Z; W1-a2 [03:59:58, 04:03:40)Z; W1-a3 [04:04:02, 04:07:43)Z (mốc tạo/xóa marker trong chain-t4.log).
- Quét mtime+birth 316.593 file (04:08:33–04:08:55Z, gate CLEAR): cả 3 cửa repo-1=0, hidden (trừ round281-t4)=0, birth toàn file T4 (10 file/cửa, gồm ps-before/dpkg/apt-history/marker/vite/load-mid/run-webkit/JSON/stop-sampler/ps-after của chính chủ cửa). Bài học F-280-P2-1 không tái diễn: không lane nào ghi LIMITS/.done trong cửa W1.
- b2-spikes.log: 0 GATE-SUPPRESSED mới trong đợt — tổng suppressed GIỮ 144.
- **T4 phán: 0 vi phạm W1 đợt 281; đề xuất chuỗi 0-vi-phạm 0 → 1 — parent quyết FINAL.**

## §6. DECODE — quét độc lập của T4

- Cửa DECODE (S1 theo marker, mốc P3-281 §13): S1 [02:44:34, 02:46:36]Z; G1 [02:46:36, 02:47:41]Z (65 s); D1a [02:47:41, 03:12:05]Z (24m24s, reboot #274 cắt 03:11:46Z); G2 [03:12:05, 03:13:05]Z (60 s); D1b [03:13:05, 03:19:57]Z (6m52s, GO 03:19:57Z).
- Quét `scan-windows-281-run.py` chạy 04:08:33–04:08:55Z (gate CLEAR bằng `gate281.sh || exit 1` trước khi ghi script + output, sau GO): 316.593 file mtime+birth, rc=0, stderr rỗng. S1: repo-1=0, hidden mtime=0, birth=1 (P3 smoke log). G1: repo-1=0, hidden mtime=2, birth=1 (toàn P3). D1a: repo-1=0, hidden mtime=13 (12 P3 + T9 early-rate281.log), birth=13 (toàn P3). G2: repo-1=0, hidden mtime=0, birth=1 (P3 probe d log). D1b: repo-1=0, hidden mtime=2, birth=2 (toàn P3).
- Đối chiếu P3: khớp kết luận repo-1 0 file và tập ứng viên/caveat (T9 early-rate + SAMPLER281-ON ở D1a; P3 đếm hợp mtime+birth S1=2/G1=5/D1a=15/G2=2/D1b=5, T4 báo riêng mtime/birth với birth cắt giây — cùng tập ứng viên, chênh lệch chỉ ở file biên cửa, không mâu thuẫn kết luận).
- **Đề xuất: DECODE GIỮ 302 (0 F, 1 caveat T9) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc 04:09Z)

Đã có LIMITS + .done: P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T8 (11 lane). Chưa có: T4 (file này), T9, T10. Số DECODE/boot trích từ P3-281 đã nộp; reboot 03:11:46Z kiểm trực tiếp.

## §8. Chuỗi / neo

Yên #145: 3 attempt tính ngân sách (tickCost 70/67/68 > 60) → 0 lượt hợp lệ, P3' GIỮ 82, 0-valid đề xuất 14 → 15; bar tickCost GIỮ 60. W1 3 cửa, 0 vi phạm, suppressed GIỮ 144, chuỗi 0-vi-phạm đề xuất 0 → 1. DECODE đề xuất GIỮ 302 (0 F, khớp P3). Reboot giữa DECODE 03:11:46Z (#273 → #274, poller resume POLL_RESUME=47, replay boot mới chạy trọn); preview.tsx e6ebd44b.

## §9. F tự báo

Không ứng viên F-281-T4 nào trong DECODE/W1 của lane khác: kit tạo 02:37Z trước mọi marker (gate CLEAR kiểm bằng `gate281.sh || exit 1` trước mọi lần ghi, gồm clone kit, khởi poller, cập nhật tree-md5 03:20:35Z, quét DECODE/W1 04:08:33Z, viết LIMITS này); resume poller/monitor sau reboot 03:12:56Z khi marker DECODE còn lên — stderr/monitor output hướng ra ngoài cây quét (`/dev/null` + `~/.cache/vcut-t4-checkpoints/`), poller log qua log_write đệm bộ nhớ + checkpoint ngoài cây quét, không file mới nào trong hidden/repo-1 do T4 ghi trong cửa DECODE (quét §6 xác nhận: hidden trong cửa chỉ có P3 + T9). Tự ghi 1 điểm: tree-md5 cập nhật muộn 03:20:35Z (preview đổi trước 02:43:29Z nhưng DECODE chiếm 02:44–03:19Z nên không ghi được trong cửa; cập nhật ngay khi kiểm gate CLEAR sau GO — 54 poll tree=MD5-KHAC là hệ quả).

---
Batch stage: phase9-round281-t4.txt (LIMITS này + .done).
