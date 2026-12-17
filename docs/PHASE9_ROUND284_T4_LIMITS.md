# T4-284 — Yên #148 + W1 + DECODE — LIMITS

Đợt 284 mở 11:35:51Z 12/12/2026; FREEZE ~13:35:51Z; hạn cứng 14:35:51Z. Poller deadline tự đặt 13:12:00Z.
Boot mở đợt khả năng **#279** (btime 11:33:29Z, boot_id `397c96f1-ff17-4079-bb4c-c9fa08d296e1`, kiểm trực tiếp; khả năng reboot #98 ngay trước đợt mở). **Không reboot giữa đợt** — boot giữ nguyên tới lúc chốt (~13:14Z, kiểm trực tiếp).
Neo: aggregate đợt 283 §14.2 (l)/(n)/(o)/(q); T4-283 LIMITS; P3-284 §13 cho cửa DECODE; P2-284 §7 tự khai ứng viên W1.

## §0. Verdict (parent phán FINAL)

- **Yên #148: 3/3 ATTEMPT, 0 LƯỢT HỢP LỆ — tickCost median 70/69/68 ms đều > bar 60** (cả 3 attempt 20/20 + lớp B ĐẠT 5/5; cổng F-146-T4-1). Cửa mở 3 lần liên tiếp poll #97/#99/#100 (12:50:19/12:55:43/13:00:10Z), gate0 T4-check-only (postboot_exit=0, dpkg_lines 1.569, apt=0; cờ POSTBOOT_PASS của T56 không xuất hiện). tickCost cùng dải 66–70 của đợt 281/283 — nút thắt là tickCost thật. Bar tickCost GIỮ 60 ms (quyết (l)-283). P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 17 → 18**; sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN.
- **W1-284: 3 CỬA THẬT, 0 ỨNG VI PHẠM GHI TAY; 3 ỨNG VIÊN BIÊN CÙNG GIÂY + 1 ỨNG VIÊN CHỒNG ĐUÔI P2 TỰ KHAI.** Cửa: W1a1 [12:50:19, 12:54:11]Z, W1a2 [12:55:43, 12:59:30]Z, W1a3 [13:00:11, 13:03:53]Z. Quét độc lập (324.585 file mtime+birth): W1a3 repo-1 0, hidden (trừ round284-t4) 0, birth 10 toàn T4 — sạch tuyệt đối. W1a1: T8 `.done` birth 12:50:19,268Z — **5 ms TRƯỚC marker** 12:50:19,273Z (quét cắt giây nên hiện trong cửa; stat phân giải cao xác nhận trước marker). W1a2: P4 LIMITS mtime 12:55:43,293Z + `.done` birth 12:55:43,368Z — cả hai **trước marker** 12:55:43,958Z (~0,6 s). Cả hai là caveat biên cùng giây, không phải ghi trong cửa — **đề xuất 0 F cho T8/P4**. P2 postfix: render mix3 (bắt đầu 12:50:12Z gate CLEAR, log mtime 12:50:34Z trong W1a1) + mix7 (bắt đầu 12:55:36Z gate CLEAR, log mtime 12:55:56Z trong W1a2) chồng đuôi vào cửa — P2 tự khai §7, gate CLEAR lúc bắt đầu, copy kết quả bị gate chặn hoãn sau cửa; **parent cân caveat/F — parent quyết FINAL**. **Đề xuất: chuỗi 0-vi-phạm 0 → 1 nếu parent phán caveat toàn bộ (đợt đầu có cửa thật kể từ khi đứt ở 283, tiền lệ 179/272); nếu tính P2 thì GIỮ 0.** b2-spikes.log: GATE-SUPPRESSED mới count=8 (13:01:31–13:01:45Z trong W1a3) — tổng suppressed 144 → **152** (tổng `count=` toàn log = 152, kiểm trực tiếp).
- **DECODE-284: S1 [11:43:33, 11:45:34]Z theo marker, G1 [11:45:34, 11:46:39]Z (65 s), D1 [11:46:39, 12:20:31]Z (33m52s, GO 12:20:31Z, 5/5 att1, không reboot) — mốc P3-284 §13.** Quét độc lập của T4 (324.585 file mtime+birth, rc=0, stderr rỗng, chạy 13:13:13–13:14:05Z gate CLEAR): repo-1 **0 file** mọi cửa; S1 hidden mtime=1 (P1 probe log bị marker chặn), birth=2 (P3 smoke + P1); G1 mtime=2, birth=1 (toàn P3); D1 mtime=14 (13 P3 + T9 `early-rate284.log`), birth=15 (toàn P3 gồm `SAMPLER284-ON` — caveat daemon). **Đề xuất T4 khớp P3: DECODE GIỮ 303 (0 F; caveat P1 bị marker chặn ở S1 + daemon T9 ở D1) — parent quyết FINAL.** Lưu ý bài học 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác.
- **tree-md5: preview.tsx đổi e6ebd44b → 8cba2399 giữa đợt** (mtime 11:39:35Z, trước DECODE; poll #9 11:43:30Z đầu tiên thấy MD5-KHAC). T4 cập nhật tree-md5.txt = 8cba2399 lúc 12:22:55Z sau DECODE GO (gate CLEAR `|| exit 1` cùng lệnh); tree=YES từ đó tới hết (42 poll YES theo log, gồm 3 attempt check-files khớp 8cba2399).

## §1. Boot

- **#279 (khả năng):** btime 11:33:29Z, boot_id `397c96f1-ff17-4079-bb4c-c9fa08d296e1`, sống suốt đợt, không reboot giữa đợt/DECODE. dpkg_lines 367 (poll #1, apt=1 replay đang chạy) → 1.569 (từ poll #9, apt=0); postboot check-only PASS sau DECODE GO, gate0=T4-check-only giữ tới hết; 3 attempt chạy trên boot này.

## §2. Poller

- Poller i1 khởi 11:37:26Z (gate CLEAR `|| exit 1` cùng lệnh clone kit + khởi poller/monitor), monitor canh tới 13:22Z. Poll #1–#100; thoát có verdict 13:04:38Z sau attempt3 không hợp lệ: `DA HET 3 ATTEMPT/DT, khong co luot hop le` (trước deadline 13:12Z). Lane chờ gate đã tiếp tục sau DECODE GO 12:20:31Z (bài học đợt 274) — cửa mở thật ở poll #97 12:50:19Z (chậm do load/blockers/lock t56 + tree-md5 đổi, xem §0).
- RAMavail 352–2.633 MB (theo poll log); decode-flag=1 ở 49 poll; gate0 đạt T4-check-only từ sau GO; t5flag chưa có suốt.
- Checkpoint: `~/.cache/vcut-t4-checkpoints/round284-t4-log-checkpoint.log` 221.177 B, md5 `6fc0ff009467591278d0b7f8a9526d17`; poll-t4.log 55.702 B; chain-t4.log 172.782 B; phase-gate-284.log 5.772 B; decode-windows-284.txt trích cửa DECODE theo poll (mở giữa poll #9/#10, đóng giữa poll #58/#59 — khung đầy đủ theo P3 ở §6).
- Kit clone từ round283-t4 (sed 283→284, 282→283 cho fallback T5; deadline 13:12Z, phase-split 11:45:51Z, monitor END 13:22Z; check-files setup ĐẠT 11:37:23Z trước khi chạy poller, preview.tsx e6ebd44b khớp tree-md5.txt lúc đó; dòng start-log còn ghi deadline cũ 07:12Z — chỉ là chuỗi log, DEADLINE_S đúng 13:12Z). **Vá race-284 (bài học 283): sau run-analyzers, poller ngủ 15 s + wait_markers_clear trước eval/retry — analyzer không chạy nốt qua marker attempt kế; đợt này birth analyzer attempt1/2 cách marker attempt kế >15 s, không lặp race 283.** Gate-check `gate284.sh || exit 1` trước clone kit + khởi poller/monitor + cập nhật tree-md5 + quét DECODE/W1 (CLEAR mọi lần).

## §3. Attempt — 3/3, không lượt hợp lệ

- attempt1-397c96f1: cửa poll #97 12:50:19Z (RAM 1.601 MB), W1 [12:50:19, 12:54:11]Z, 20/20 + lớp B 5/5, **tickCost median 70,0 ms > 60** (n=500, p90 96,0) — không hợp lệ.
- attempt2-397c96f1: cửa poll #99 12:55:43Z (RAM 2.035 MB), W1 [12:55:43, 12:59:30]Z, 20/20 + lớp B 5/5, **tickCost median 69,0 ms > 60** (n=496, p90 98,0) — không hợp lệ.
- attempt3-397c96f1: cửa poll #100 13:00:10Z (RAM 2.417 MB), W1 [13:00:11, 13:03:53]Z, 20/20 + lớp B 5/5, **tickCost median 68,0 ms > 60** (n=493, p90 93,8) — không hợp lệ. Ngân sách 3/3 hết, poller thoát có verdict.
- Đề xuất: chuỗi 0-valid 17 → 18 (parent quyết); bar tickCost GIỮ 60 ms. tickCost 70/69/68 cùng dải 281 (70/67/68) và 283 (70/68/66) — không hồi quy mới, vẫn trên bar ~8–10 ms.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 3 cửa thật, 0 ghi tay trong cửa; ứng viên biên + chồng đuôi P2

- Cửa W1a1 [12:50:19, 12:54:11]Z: repo-1 mtime 1 (`PHASE9_ROUND284_T8_LIMITS.md.done` birth 12:50:19,268Z, 5 ms trước marker 12:50:19,273Z — caveat biên), hidden (trừ round284-t4) mtime 1 (P2-postfix `render284pf-mix-run3.log`, render bắt đầu 12:50:12Z gate CLEAR, mtime 12:50:34Z), birth 11 = 10 T4 attempt1 + T8 `.done`.
- Cửa W1a2 [12:55:43, 12:59:30]Z: repo-1 mtime 2 (P4 LIMITS mtime 12:55:43,293Z + `.done` birth 12:55:43,368Z, cả hai trước marker 12:55:43,958Z — caveat biên), hidden mtime 1 (P2-postfix `render284pf-mix-run7.log`, bắt đầu 12:55:36Z gate CLEAR, mtime 12:55:56Z), birth 11 = 10 T4 attempt2 + P4 `.done`.
- Cửa W1a3 [13:00:11, 13:03:53]Z: repo-1 mtime 0, hidden mtime 0, birth 10 toàn T4 attempt3. Sạch tuyệt đối; race analyzer 283 không lặp lại (vá race-284 §2).
- P2 tự khai §7 cả hai render chồng đuôi + mix8 gate CLEAR 13:00:10Z bị guarded exit 2 không render (không file birth trong W1a3 ngoài T4 — khớp quét). T8/P4 tự khai 0 ghi trong cửa — khớp stat phân giải cao (ghi xong trước marker cùng giây).
- b2-spikes.log: GATE-SUPPRESSED mới count=8 trong W1a3 (13:01:31–13:01:45Z) — tổng suppressed 144 → 152.
- **T4 phán: 3 cửa thật; đề xuất 0 F ghi tay (T8/P4 caveat biên trước marker), ứng viên chồng đuôi P2 để parent cân caveat/F; chuỗi 0-vi-phạm 0 → 1 nếu caveat toàn bộ, GIỮ 0 nếu tính P2 — parent quyết FINAL.**

## §6. DECODE — quét độc lập của T4

- Cửa DECODE (S1 theo marker, mốc P3-284 §13): S1 [11:43:33, 11:45:34]Z; G1 [11:45:34, 11:46:39]Z (65 s); D1 [11:46:39, 12:20:31]Z (33m52s, GO 12:20:31Z, 5/5 att1, không reboot).
- Quét `scan-windows-284-run.py` chạy 13:13:13–13:14:05Z (gate CLEAR bằng `gate284.sh || exit 1` trước khi ghi cửa sổ + output, sau GO và sau khi poller thoát): 324.585 file mtime+birth, rc=0, stderr rỗng. S1: repo-1=0, hidden mtime=1 (P1 `probe-runY-rep1-main-stdout.log` — probe bị marker chặn, nội dung FLAG-HIEN theo P3), birth=2 (P3 smoke log + P1). G1: repo-1=0, hidden mtime=2, birth=1 (toàn P3). D1: repo-1=0, hidden mtime=14 (13 P3 + T9 `early-rate284.log`), birth=15 (toàn P3, gồm `SAMPLER284-ON` trong thư mục P3).
- Đối chiếu P3: khớp kết luận repo-1 0 file và tập ứng viên/caveat (caveat P1 ở S1 + daemon T9 ở D1; P3 đếm hợp mtime+birth S1=3/G1=5/D1=17, T4 báo riêng mtime/birth với birth cắt giây — cùng tập ứng viên, chênh lệch chỉ ở cách đếm hợp/riêng và file biên cửa, không mâu thuẫn kết luận).
- **Đề xuất: DECODE GIỮ 303 (0 F, caveat P1 + daemon T9) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc ~13:14Z)

Đã có LIMITS + .done: P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T8, T9 (12 lane). Chưa có: T4 (file này), T10. Số DECODE/boot trích từ P3-284 đã nộp; boot kiểm trực tiếp (`uptime -s` + boot_id); ứng viên W1 kiểm trực tiếp bằng stat birth/mtime phân giải cao + tự khai P2-284 §7 / T8 §11 / P4 §6.

## §8. Chuỗi / neo

Yên #148: 3/3 attempt, tickCost 70/69/68 > 60 → 0 lượt hợp lệ, P3' GIỮ 82, 0-valid đề xuất 17 → 18; bar tickCost GIỮ 60; gate0 đạt T4-check-only trên #279. W1 3 cửa thật, đề xuất 0 F ghi tay (caveat biên T8/P4 trước marker; chồng đuôi P2 parent cân) → chuỗi 0-vi-phạm 0 → 1 hoặc GIỮ 0 tùy phán P2 (parent quyết), suppressed 144 → 152. DECODE đề xuất GIỮ 303 (0 F, khớp P3; caveat P1 + daemon T9). Preview.tsx e6ebd44b → 8cba2399 (đổi 11:39:35Z trước DECODE, tree-md5 cập nhật sau GO).

## §9. F tự báo

Không ứng viên F-284-T4 nào: kit tạo 11:36:57Z trước mọi marker (gate CLEAR `|| exit 1` trước mọi lần ghi của agent, gồm clone kit, khởi poller/monitor, cập nhật tree-md5 12:22:55Z sau GO, quét DECODE/W1 13:13:13Z, viết LIMITS này trong cùng lệnh sau gate-check); vá race-284 (ngủ 15 s + wait_markers_clear sau analyzer) đã áp dụng và race analyzer 283 không lặp lại — birth trong W1a2/W1a3 chỉ có file attempt tương ứng của T4, không file analyzer attempt trước; trong cửa DECODE poller không lưu snapshot blocker và log qua checkpoint ngoài cây quét — quét §6 xác nhận hidden trong cửa chỉ có P3 + P1 + T9, không file T4 nào. Lưu ý tự báo: tree-md5 cập nhật giữa đợt là thay đổi kit của T4 (preview.tsx do lane khác đổi trước DECODE) — ghi rõ §0/§2 để parent phán tính hợp lệ của attempt trên md5 mới.

---
Batch stage: phase9-round284-t4.txt (LIMITS này + .done).
