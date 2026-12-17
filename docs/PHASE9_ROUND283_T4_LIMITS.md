# T4-283 — Yên #147 + W1 + DECODE — LIMITS

Đợt 283 mở 08:35:51Z 12/12/2026; FREEZE ~10:35:51Z; hạn cứng 11:35:51Z. Poller deadline tự đặt 10:12:00Z.
Boot mở đợt khả năng **#277** (btime 08:34:59Z, boot_id `fbb07eeb-e9ab-4a32-a2ce-990f4c2b60b8`, kiểm trực tiếp; khả năng reboot #96 ngay trước khi đợt mở). **Reboot giữa đợt 09:01:13Z** sang boot_id `0fdc00b1-e4ce-4088-a870-7e18e816632d` (khả năng **#278**/reboot #97, parent phán) — GIỮA cửa DECODE, giết poller i1 + monitor i1 (không attempt nào đang chạy; ngân sách 0/3 lúc đó). T4 resume poller i2 `POLL_RESUME=33` ~09:02:15Z + monitor i2 (stderr/stdout ra `/dev/null` vì marker DECODE đang bật — không ghi file mới trong hidden), chạy tới hết ngân sách attempt.
Neo: aggregate đợt 282 §14.2 (l)/(n)/(o)/(q); T4-282 LIMITS; P3-283 §13 cho cửa DECODE; P2-283 §0/§7 tự khai ứng viên W1.

## §0. Verdict (parent phán FINAL)

- **Yên #147: 3/3 ATTEMPT, 0 LƯỢT HỢP LỆ — tickCost median 70/68/66 ms đều > bar 60** (cả 3 attempt 20/20 + lớp B ĐẠT 5/5; cổng F-146-T4-1). Khác đợt 282 (0/3, gate0 không bao giờ xanh): đợt này gate0 ĐẠT qua T4-check-only (postboot_exit=0 trên #278, dpkg_lines 1.569, apt=0; cờ POSTBOOT_PASS của T56 không xuất hiện) và cửa mở 3 lần liên tiếp poll #112–#114 (10:01:31/10:05:42/10:09:51Z). tickCost giảm dần 70 → 68 → 66 nhưng vẫn trên bar — cùng dải 67–70 của đợt 281, nút thắt là tickCost thật chứ không còn gate0. Bar tickCost GIỮ 60 ms (quyết (l)-282). P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 16 → 17**; sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN.
- **W1-283: 3 CỬA THẬT, 1 ỨNG VIÊN VI PHẠM TỰ KHAI (P2) + 1 ỨNG VIÊN RACE CỦA CHÍNH T4.** Cửa: W1a1 [10:01:32, 10:05:16]Z, W1a2 [10:05:42, 10:09:25]Z, W1a3 [10:09:51, 10:13:32]Z. Quét độc lập (321.386 file mtime+birth): repo-1 mtime 0 file mọi cửa, hidden (trừ round283-t4) mtime 0 mọi cửa; birth trong W1a2 có `docs/PHASE9_ROUND283_P2_LIMITS.md` birth 10:05:46,81Z — 4 s sau khi W1a2 mở, khớp tự khai P2-283 (gate-check 10:05:20Z CLEAR nhưng ghi qua file-tool không cùng lệnh nên marker kịp lên; mtime cuối 10:09:48Z nằm giữa hai cửa). Birth trong W1a3 có 4 file analyzer/coverage của chính T4 (attempt2) birth 10:09:51,18–10:09:51,32Z — analyzer attempt2 chạy nốt đúng giây marker attempt3 lên (race cùng giây, T4 tự khai §9). **Đề xuất: tính F-283-P2-1 (ghi tay trong cửa W1, tiền lệ F-280-P2-1) → chuỗi 0-vi-phạm 1 → 0; ứng viên race T4 parent cân caveat/F — parent quyết FINAL.** b2-spikes.log: 0 GATE-SUPPRESSED mới trong đợt (dòng cuối 00:53:00Z 12/12, trước đợt) — tổng suppressed GIỮ 144 (tổng `count=` toàn log = 144, kiểm trực tiếp).
- **DECODE-283: S1 [08:44:02, 08:46:13]Z theo marker, G1 [08:46:13, 08:47:14]Z (61 s), D1a [08:47:14, 09:01:40]Z, G2 [09:01:40, 09:02:20]Z (40 s, reboot/resume), D1b [09:02:20, 09:28:07]Z (GO 09:28:07Z) — mốc P3-283 §13, reboot 09:01:13Z GIỮA cửa.** Quét độc lập của T4 (321.386 file mtime+birth, rc=0, stderr rỗng, chạy 10:20:40–10:21:13Z gate CLEAR): repo-1 **0 file** mọi cửa; S1 hidden mtime=0, birth=1 (P3 smoke log); G1 mtime=2, birth=1 (toàn P3); D1a mtime=3, birth=5 (toàn P3); G2 mtime=0, birth=0; D1b mtime=14 (13 P3 + T9 `early-rate283.log`), birth=12 (toàn P3 gồm `SAMPLER283-ON` — caveat daemon). **Đề xuất T4 khớp P3: DECODE GIỮ 303 (0 F; caveat daemon T9 ở D1b) — parent quyết FINAL.** Lưu ý bài học 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác.
- **tree-md5: preview.tsx e6ebd44b** không đổi suốt đợt (tree=YES 114/114 poll; không cần cập nhật tree-md5.txt).

## §1. Boot

- **#277 (khả năng):** btime 08:34:59Z, boot_id `fbb07eeb-e9ab-4a32-a2ce-990f4c2b60b8`. Poll #1–#33 (08:37:06–09:01:23Z); dpkg_lines=2, apt=0 suốt (replay chưa chạy/DECODE chiếm từ ~08:44Z); gate0 không đạt (check-only bỏ qua khe tách-pha tới 08:45:51Z rồi DECODE). Chết theo reboot 09:01:13Z (sống ~1.574 s).
- **#278 (khả năng):** btime 09:01:13Z, boot_id `0fdc00b1-e4ce-4088-a870-7e18e816632d`, đang sống lúc chốt (~10:21Z). Poller i2 resume POLL_RESUME=33: poll #34–#114; replay apt chạy thật dpkg_lines 163 → 720 → 1.204 → 1.388 → 1.549 → 1.569 (apt=0 sau đó); postboot check-only PASS (exit=0) sau DECODE GO, gate0=T4-check-only giữ tới hết; 3 attempt chạy trên boot này.

## §2. Poller

- i1: poll #1–#33 (08:37:06–09:01:23Z, boot #277); chết theo reboot 09:01:13Z. i2 resume `POLL_RESUME=33` ~09:02:15Z (poll #34 đầu tiên trên #278, decode-flag=1): poll #34–#114; monitor i2 canh. Poller thoát sau attempt3 không hợp lệ: `DA HET 3 ATTEMPT/DT, khong co luot hop le` (verdict ~10:13:56Z, trước deadline 10:12Z theo nghĩa ngân sách hết — attempt3 mở 10:09:51Z trước deadline). Lane chờ gate đã tiếp tục sau DECODE GO 09:28:07Z và sau reboot (bài học đợt 274) — cửa mở thật ở poll #112.
- 114 poll (theo checkpoint): RAMavail 240–2.966 MB; tree=YES 114/114; decode-flag=1 ở 58 poll; gate0 không đạt 68 poll đầu (khe tách-pha + DECODE + chờ replay), đạt T4-check-only từ sau GO; t5flag chưa có 114/114.
- Checkpoint: `~/.cache/vcut-t4-checkpoints/round283-t4-log-checkpoint.log` 210.156 B, md5 `a9fb59c0881e0c8d586e1cc1f43a9740`; poll-t4.log 54.622 B; chain-t4.log 152.574 B; phase-gate-283.log 6.344 B; decode-windows-283.txt trích cửa DECODE theo poll (đóng giữa poll #68/#69, 09:27:56–09:28:41Z — khung đầy đủ theo P3 ở §6; dòng MỞ trong file trích bị nhiễu bởi resume sau reboot, mốc S1 lấy theo marker/P3).
- Kit clone từ round282-t4 (sed 282→283, 281→282 cho fallback T5; deadline 10:12Z, phase-split 08:45:51Z, monitor END 10:22Z; check-files setup ĐẠT trước khi chạy poller 08:37:06Z, preview.tsx e6ebd44b khớp tree-md5.txt; dòng start-log còn ghi deadline cũ 07:12Z — chỉ là chuỗi log, DEADLINE_S đúng 10:12Z). Gate-check `gate283.sh || exit 1` trước clone kit + khởi poller/monitor (08:36:59–08:37:06Z, CLEAR).

## §3. Attempt — 3/3, không lượt hợp lệ

- attempt1-0fdc00b1: cửa poll #112 10:01:31Z (RAM 1.187 MB), W1 [10:01:32, 10:05:16]Z, 20/20 + lớp B 5/5, **tickCost median 70,0 ms > 60** — không hợp lệ.
- attempt2-0fdc00b1: cửa poll #113 10:05:42Z (RAM 1.952 MB), W1 [10:05:42, 10:09:25]Z, 20/20 + lớp B 5/5, **tickCost median 68,0 ms > 60** — không hợp lệ.
- attempt3-0fdc00b1: cửa poll #114 10:09:51Z (RAM 2.901 MB), W1 [10:09:51, 10:13:32]Z, 20/20 + lớp B 5/5, **tickCost median 66,0 ms > 60** — không hợp lệ. Ngân sách 3/3 hết, poller thoát có verdict.
- Đề xuất: chuỗi 0-valid 16 → 17 (parent quyết); bar tickCost GIỮ 60 ms. tickCost 70/68/66 cùng dải 281 (70/67/68) — không hồi quy mới, vẫn trên bar ~6–10 ms.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 3 cửa thật, 1 ứng viên P2 tự khai + 1 race T4

- Cửa W1a1 [10:01:32, 10:05:16]Z: repo-1 mtime 0, hidden (trừ round283-t4) mtime 0, birth 10 file toàn T4 attempt1. Sạch.
- Cửa W1a2 [10:05:42, 10:09:25]Z: repo-1 mtime 0, hidden mtime 0; birth 11 file = 10 T4 attempt2 + `docs/PHASE9_ROUND283_P2_LIMITS.md` birth 10:05:46,81Z (4 s sau mở cửa). Khớp tự khai P2-283 §0/§7: gate-check 10:05:20Z CLEAR nhưng lần ghi qua file-tool không cùng lệnh với gate-check, marker kịp lên giữa chừng — đúng bài học gate-check + ghi cùng một lệnh `|| exit 1`. **T4 đề xuất tính F-283-P2-1, chuỗi 0-vi-phạm 1 → 0 — parent quyết FINAL** (tiền lệ F-280-P2-1: ghi LIMITS trong cửa W1 tính vi phạm; ở đây là birth trong cửa, mtime cuối sau khi đóng).
- Cửa W1a3 [10:09:51, 10:13:32]Z: repo-1 mtime 0, hidden mtime 0; birth 14 file toàn T4, gồm 4 file analyzer/coverage attempt2 birth 10:09:51,18–10:09:51,32Z (race cùng giây marker attempt3 lên — xem §9).
- b2-spikes.log: 0 GATE-SUPPRESSED mới trong đợt — tổng suppressed GIỮ 144.
- **T4 phán: 3 cửa thật; đề xuất 1 vi phạm (F-283-P2-1) → chuỗi 0-vi-phạm 1 → 0, cộng ứng viên race T4 để parent cân — parent quyết FINAL.**

## §6. DECODE — quét độc lập của T4

- Cửa DECODE (S1 theo marker, mốc P3-283 §13): S1 [08:44:02, 08:46:13]Z; G1 [08:46:13, 08:47:14]Z (61 s); D1a [08:47:14, 09:01:40]Z (14m26s); G2 [09:01:40, 09:02:20]Z (40 s, reboot/resume, marker stale trên đĩa); D1b [09:02:20, 09:28:07]Z (25m47s, GO 09:28:07Z). Reboot 09:01:13Z giữa cửa (D1a/G2).
- Quét `scan-windows-283-run.py` chạy 10:20:40–10:21:13Z (gate CLEAR bằng `gate283.sh || exit 1` trước khi ghi cửa sổ + output, sau GO và sau khi poller thoát): 321.386 file mtime+birth, rc=0, stderr rỗng. S1: repo-1=0, hidden mtime=0, birth=1 (P3 smoke log). G1: repo-1=0, hidden mtime=2, birth=1 (toàn P3). D1a: repo-1=0, hidden mtime=3, birth=5 (toàn P3). G2: 0/0. D1b: repo-1=0, hidden mtime=14 (13 P3 + T9 `early-rate283.log`), birth=12 (toàn P3, gồm `SAMPLER283-ON` trong thư mục P3).
- Đối chiếu P3: khớp kết luận repo-1 0 file và tập ứng viên/caveat (caveat daemon T9 ở D1b; P3 đếm hợp mtime+birth S1=2/G1=5/D1a=5/G2=1/D1b=15, T4 báo riêng mtime/birth với birth cắt giây — cùng tập ứng viên, chênh lệch chỉ ở file biên cửa, không mâu thuẫn kết luận).
- **Đề xuất: DECODE GIỮ 303 (0 F, caveat daemon T9) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc ~10:21Z)

Đã có LIMITS + .done: P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T8, T9 (12 lane). Chưa có: T4 (file này), T10. Số DECODE/boot trích từ P3-283 đã nộp; reboot 09:01:13Z kiểm trực tiếp (`uptime -s` + boot_id); ứng viên W1 P2 kiểm trực tiếp bằng stat birth/mtime + tự khai P2-283.

## §8. Chuỗi / neo

Yên #147: 3/3 attempt, tickCost 70/68/66 > 60 → 0 lượt hợp lệ, P3' GIỮ 82, 0-valid đề xuất 16 → 17; bar tickCost GIỮ 60; gate0 đạt T4-check-only trên #278. W1 3 cửa thật, đề xuất F-283-P2-1 → chuỗi 0-vi-phạm 1 → 0 (parent quyết), suppressed GIỮ 144. DECODE đề xuất GIỮ 303 (0 F, khớp P3; caveat daemon T9). Preview.tsx e6ebd44b không đổi.

## §9. F tự báo

Ứng viên race của chính T4: 4 file analyzer/coverage attempt2 (`analyze-t4-attempt2-0fdc00b1-c2coverage.txt`, `-p1p3p7.txt`, `-stall.txt`, `coverage-check-attempt2-0fdc00b1.txt`) birth 10:09:51,18–10:09:51,32Z, ngay sau khi marker W1 attempt3 lên 10:09:51Z — analyzer attempt2 chạy nốt trong lúc poller mở attempt3, không chờ marker sạch giữa hai attempt liên tiếp. T4 tự khai để parent cân caveat/F (ghi trong thư mục T4, cùng giây mở cửa, không lane nào khác). Ngoài ra không ứng viên F-283-T4 nào trong DECODE: kit tạo 08:36:59Z trước mọi marker (gate CLEAR `|| exit 1` trước mọi lần ghi của agent, gồm clone kit, khởi poller/monitor, quét DECODE/W1 10:20:40Z, viết LIMITS này trong cùng lệnh sau gate-check); resume poller i2 sau reboot chạy với stderr/stdout ra `/dev/null` khi marker DECODE đang bật; trong cửa DECODE poller không lưu snapshot blocker và log qua checkpoint ngoài cây quét — quét §6 xác nhận hidden trong cửa chỉ có P3 + T9, không file T4 nào.

---
Batch stage: phase9-round283-t4.txt (LIMITS này + .done).
