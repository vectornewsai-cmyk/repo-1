# T4-277 — Yên #141 + W1 + DECODE — LIMITS

Đợt 277 mở 14:35:51Z 11/12/2026; FREEZE ~16:35:51Z; hạn cứng 17:35:51Z. Poller deadline tự đặt 16:20:00Z (trước FREEZE, để nộp cờ đúng hạn sau khi T4-276 nộp muộn sau aggregate — xem §2).
Boot lúc mở #265 (btime 14:34:59Z, boot_id `04d6cb04-1ded-4095-b59a-3db2c07b84c9`, kiểm trực tiếp). **Reboot 15:10:56Z → boot #266 (`79f32260-32b3-4ff2-966d-f67166648a1d`)**, giữa DECODE D1a (#265 sống 2.157 s, khớp P3-277).

## §0. Verdict (parent phán FINAL)

- **Yên #141: 0 LƯỢT HỢP LỆ — 2/3 attempt đã dùng, cả 2 INVALID.** Attempt1 (16:13:41–16:17:27Z) 20/20 pass exit=0 nhưng **lớp B B5 VI PHẠM** (RAM min 461 MB, 7/108 mẫu <500 MB) và tickCost median 71,0 ms >60. Attempt2 (16:18:09–16:22:03Z) 20/20 pass exit=0, lớp B ĐẠT 5/5, nhưng **tickCost median 71,5 ms > bar 60 ms** nên không hợp lệ. Attempt3 không chạy: poller hết deadline tự đặt 16:20Z trong lúc chờ gate mở lại sau attempt2 (exit 11 lúc 16:22:32Z) — ngân sách còn 1/3 nhưng T4 ưu tiên nộp cờ trước FREEZE; ghi rõ để parent xét (đợt sau có thể đặt deadline muộn hơn nếu parent muốn dùng hết 3 attempt). P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid 10 → 11** (đợt 0-valid thứ 9 liên tiếp sau #133–#140); sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ (n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN.
- **Số liệu bar tickCost (đề xuất quyết, T4 không tự đổi bar):** 14/14 attempt liên tiếp vượt bar 60 ms — 272: 75,0/69,0/70,0; 273: 77,0/73,0/71,0; 274: 70,0/71,0/73,0; 275: 70,0/70,0/73,0; 276: 0 attempt (gate không mở); 277: 71,0/71,5. Dải 69,0–77,0 ms, min 69,0 cách bar 9,0 ms, không attempt nào trong 5 đợt có attempt chạm ≤60. Đây là tính chất ổn định của webkit 27,2 + preview hiện tại, không phải nhiễu một đợt. Nếu parent giữ bar 60 thì yên sẽ tiếp tục 0-valid vô hạn bất kể gate; nếu nâng bar (vd 75/80) thì chuỗi median chain/over60 phải định nghĩa lại. Quyết thuộc parent/T10.
- **W1-277: 2 cửa thật, 0 SPIKE trong cửa, 0 file lane khác trong cửa (T4 phán FINAL theo tiêu chí spike + quét ghi-trong-cửa).** Cửa attempt1 [16:13:41, 16:17:27]Z, attempt2 [16:18:09, 16:22:03]Z (marker 3 đường). Quét độc lập: repo-1 0 file, hidden_files (trừ round277-t4) 0 file mtime cả 2 cửa; birth 10+10 toàn file của chính T4. b2-spikes.log: 0 SPIKE và 0 GATE-SUPPRESSED mới trong 2 cửa — tổng suppressed GIỮ 143 (kiểm bằng tổng count= trên toàn log). **Chuỗi 0-vi-phạm: đây là đợt đầu có cửa W1 thật kể từ khi đứt (276 0 cửa GIỮ 0) và 0 vi phạm → đề xuất chuỗi tính lại 0 → 1 theo tiền lệ 272, parent quyết FINAL.**
- **DECODE-277: S1 [14:43:54, 14:46:12]Z theo marker, G1 [14:46:12, 14:47:16]Z (64 s), D1a [14:47:16, 15:41:48]Z (54m32s, gồm reboot 15:10:56Z + driver P3 chạy lại, GO 15:41:48Z) — mốc P3-277 §13.** Quét độc lập của T4 (304.405 file, rc=0, stderr rỗng, 16:23:57Z gate CLEAR) khớp P3: repo-1 **0 file** mọi cửa; S1 hidden mtime=3 (P4 n2a-run3 log + T8 waiter-glob log + P1 probe-runR log), birth=3 (P3 smoke log + T56 o8gate-glob log + P1 log) — cùng tập ứng viên P3 đếm 6 file (2 P3 biên + 4 lane khác, khác cách đếm mtime/birth); G1 mtime=2 toàn P3, birth=1; D1a mtime=17 (16 P3 + T9 early-rate append daemon), birth=19 (18 P3 + T4 poll-t4-i2.err.log rỗng birth 15:11:58Z — poller daemon resume sau reboot, P3 xếp caveat). **Đề xuất T4 khớp P3: DECODE 300 → 302 (2 F theo nguyên nhân P1+P4 trong S1); alternatives 300/301 — parent quyết FINAL.** T4: 0 file mtime trong S1/G1/D1a; 1 file birth rỗng trong D1a (caveat daemon, tự báo §9).
- **tree-md5: preview.tsx đổi 230e9209 → ba5d29b9 lúc 14:39:12Z** (trước S1); T4 cập nhật tree-md5.txt = ba5d29b9 lúc 14:42:15Z (gate CLEAR, trước marker 14:43:54Z) và tree=YES ở 124/128 poll (4 poll MD5-KHAC đầu trước khi cập nhật). Kiểm lại 16:24Z: preview.tsx vẫn ba5d29b9.

## §1. Boot

- **#265:** btime 14:34:59Z, boot_id `04d6cb04-…`; chết theo **reboot 15:10:56Z** (sống 2.157 s), giữa DECODE D1a. Poller i1 + monitor chết theo reboot.
- **#266:** btime 15:10:56Z, boot_id `79f32260-32b3-4ff2-966d-f67166648a1d` (kiểm trực tiếp). Poller resume i2 POLL_RESUME=45 lúc 15:11:58Z (checkpoint persistent nguyên vẹn). Replay apt trên #266: dpkg_lines 2 → 381 (poll #66) → 1.149 (#69) → 1.569 (#71, apt=0). Trên #265 replay xong trước reboot (dpkg_lines 1.569 từ poll #23, apt=0).
- POSTBOOT thuộc T56-277; T4 chỉ ghi gate0 quan sát được: t5flag=chua-co suốt 128 poll, gate0 dựa check-only của T4 — check-only bị bỏ qua suốt phase-split + DECODE (poll #1–#85, postboot_exit=chua-chay), PASS ngay poll đầu sau GO (#86, 15:42:08Z) và giữ PASS tới cuối.

## §2. Poller

- i1: poll #1–#45 (14:37:41–15:11:05Z, boot #265), chết theo reboot. i2: poll #46–#128 (15:11:58–16:22:32Z, boot #266). Deadline 16:20:00Z tự đặt trước FREEZE (276 deadline 14:00→kéo 14:15, nộp 14:16 sau aggregate; đợt này T4 chốt deadline sớm để nộp trước FREEZE 16:35:51Z). Poller thoát exit 11 lúc 16:22:32Z: hết hạn chờ gate mở lại sau attempt2, 2/3 attempt đã dùng, attempt3 không chạy.
- 128 poll: RAMavail 261–2.532 MB; tree=YES 124/128; decode-flag=1 ở 76 poll; gate0=T4-check-only từ poll #86 tới cuối. Gate A chỉ mở 2 lần: poll #127 (16:13:41Z, RAM 1.522 MB) và poll #128 (16:18:08Z, RAM 2.065 MB) — trước đó chặn bởi phase-split/DECODE (tới 15:41:48Z), rồi lock/blockers/load của lane nặng sau GO (T8/T56 vite lock, load1 tới 11,08).
- Checkpoint: `~/.cache/vcut-t4-checkpoints/round277-t4-log-checkpoint.log` 166.566 B, md5 `907e3ee46b347d8cc79cee9b3d502737` (kiểm 16:24Z). decode-windows-277.txt: cửa mở giữa poll #9/#10 (marker thật 14:43:54Z theo P3), đóng giữa poll #85 (15:41:23Z flag=1) và #86 (15:42:08Z flag=0), GO thật 15:41:48Z (P3).
- Lỗi chuỗi log tự ghi: dòng check-only bỏ qua ghi "truoc 02:45:51Z" (stale từ kit cũ; PHASE_SPLIT_END_S thật = 14:45:51Z) — chỉ là chuỗi log, không ảnh hưởng hành vi. Monitor i2 không khởi động được sau reboot (không file log, không process — poller i2 chạy trực tiếp, T4 theo dõi tay); monitor i1 log rỗng.

## §3. Attempt — 2/3, 0 hợp lệ

| # | Tag | Cửa W1 | Kết quả | Verdict |
|---|---|---|---|---|
| 1 | attempt1-79f32260 | 16:13:41–16:17:27Z | 20/20, exit=0, JSON 3.435.744 B | INVALID — B5 VI PHẠM (RAM min 461 MB, 7 mẫu <500) + tickCost median 71,0 ms |
| 2 | attempt2-79f32260 | 16:18:09–16:22:03Z | 20/20, exit=0, JSON 3.236.419 B | INVALID — tickCost median 71,5 ms (lớp B ĐẠT 5/5) |

- Attempt1: tickCost n=471 median=71,0 p90=100,0 max=161 min=53; hậu flip+2000ms n=356 median=70,0. Sampler: n=108 load1_max=2,52 RAM_min=461 MB, 70/108 mẫu RAM <1.024 MB. Lớp B: B1–B4 ĐẠT, B5 VI PHẠM.
- Attempt2: tickCost n=460 median=71,5 p90=107,0 max=210 min=53; hậu flip+2000ms n=367 median=71,0. Lớp B ĐẠT 5/5 — nguyên nhân invalid duy nhất là tickCost.
- Attempt3 không chạy do deadline poller 16:20Z (§2) — không phải gate không mở được nữa (poll #128 toàn xanh lúc attempt2 chạy).

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 2 cửa, 0 SPIKE, 0 ghi-trong-cửa của lane khác

- Marker W1-ACTIVE 3 đường tạo/xoá đúng 2 cửa (§3). Quét mtime+birth trong 2 cửa (§6): repo-1 0, hidden (trừ round277-t4) 0; birth 10/cửa toàn file T4 (ps/dpkg/apt snapshot, marker, vite log, sampler, JSON).
- b2-spikes.log (dùng chung round265-t9): 0 SPIKE, 0 GATE-SUPPRESSED trong [16:13:41, 16:22:03]Z — tổng suppressed GIỮ 143. Spike gần nhất trước cửa 16:07:47Z (ngoài cửa).
- **T4 phán FINAL: 0 vi phạm spike/kỷ luật W1 đợt 277; đề xuất chuỗi 0-vi-phạm 0 → 1 (đợt đầu có cửa thật kể từ khi đứt, tiền lệ 272) — parent quyết.**

## §6. DECODE + W1 — quét độc lập của T4

- Cửa DECODE (S1 theo marker, mốc P3-277 §13): S1 [14:43:54, 14:46:12]Z; G1 [14:46:12, 14:47:16]Z; D1a [14:47:16, 15:41:48]Z (GO 15:41:48Z, reboot giữa cửa). Cửa W1: §3.
- Quét `scan-windows-277-run.py` chạy 16:23:57Z (gate CLEAR, sau GO và sau khi W1 đóng): 304.405 file mtime+birth, rc=0, stderr rỗng. S1: repo-1=0, hidden mtime=3 (P4/T8/P1), birth=3 (P3 smoke/T56/P1). G1: repo-1=0, hidden mtime=2 (P3), birth=1. D1a: repo-1=0, hidden mtime=17 (16 P3 + T9 early-rate), birth=19 (18 P3 + T4 poll-t4-i2.err.log rỗng). W1-att1/att2: repo-1=0, hidden mtime=0, birth=10/cửa toàn T4.
- Đối chiếu P3: khớp tập ứng viên S1 (P1 log ghi sau marker + P4 harness đang bay + waiter T56/T8 caveat) và kết luận repo-1 0 file; P3 đếm S1=6 theo hợp mtime+birth, T4 báo riêng mtime=3/birth=3 — cùng tập, không mâu thuẫn. G1/D1a khớp P3 (5/21 theo hợp; T4 mtime 2/17, birth 1/19).
- **Đề xuất: DECODE 300 → 302 (2 F theo nguyên nhân P1+P4, khớp P3) / 301 / 300 — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc 16:24Z)

Đã có LIMITS: P1, P3, P4, T01, T1, T2, T5, T56, T7, T8 (10 lane). Chưa có: T4 (file này), P2, T9, T10. Số DECODE/boot trích từ P3-277 đã nộp.

## §8. Chuỗi / neo

Yên #141 0 valid (2 attempt INVALID: B5+tickCost, tickCost) → P3' GIỮ 82, 0-valid 10 → 11; tickCost 14/14 attempt 272–277 vượt bar 60 (dải 69,0–77,0), quyết bar chờ parent. W1 2 cửa thật 0 spike/0 ghi-trong-cửa, suppressed GIỮ 143, đề xuất chuỗi 0-vi-phạm 0 → 1. DECODE 300 → 302/301/300 chờ parent phán P1+P4. Reboot giữa D1a; boot #266 đang sống lúc chốt; preview.tsx ba5d29b9.

## §9. F tự báo

Ứng viên tự báo: `round277-t4/poll-t4-i2.err.log` rỗng birth 15:11:58Z trong D1a — file stderr của poller daemon resume sau reboot (P3 xếp caveat daemon 0 F; T4 tự báo để parent phán, cùng mẫu monitor resume 272). Ngoài ra không F-277-T4 nào: kit tạo 14:37Z trước mọi marker (gate CLEAR kiểm bằng `gate277.sh || exit 1` trước mọi lần ghi, gồm cập nhật tree-md5 14:42:15Z, quét 16:23:57Z, viết LIMITS này); poller log qua log_write đệm bộ nhớ + checkpoint ngoài cây quét; T4 0 file mtime trong DECODE. Tự ghi: deadline poller đặt 16:20Z trước FREEZE khiến attempt3 không chạy (§2/§3); chuỗi log stale "02:45:51Z" (§2); monitor i2 không khởi động được (§2).

---
Batch stage: phase9-round277-t4.txt (LIMITS này + .done).
