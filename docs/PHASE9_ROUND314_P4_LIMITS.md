# PHASE9 ROUND314 P4 LIMITS — N2a #114 / PAIRS (arm BB BÁC pooled 17,09 n=5, INVALID chính 1; B-314 18,15 TRONG dải → đề xuất HỢP chính 35 → 36 run/≈18,56) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-314-P4-n`. Đợt 314 mở sched 14:35:51Z 16/12/2026; FREEZE 16:35Z; hạn cứng 17:35Z. **P4 nộp TRƯỚC FREEZE.** Neo 313: aggregate 35.433 B / `d48bac39`, N2a #113 HOLD UNMET 55/56, arm BA BÁC 17,63, HỢP chính 35 run/≈18,57, FPS pooled 44 run/0,57, tone chuỗi 3, postfix chuỗi 1, kfvol chuỗi 0, vid head chuỗi 0. Boot mở 041842c6-b9e0-41b7-9e31-7d8c3ce1eec2 (uptime -s 14:35:08Z); **REBOOT giữa cửa DECODE → boot 1e5edbca-ff51-4713-946b-27596ff1679a (uptime -s 15:10:27Z)** suốt phần đo sau GO. Bundle dist khi đo **GIỮ `index-Y0EnfW16.js` 1.863.809 B / md5 `59198dc7`** (kiểm 15:30Z, 16:05Z).

**Kết quả chính:** (1) N2a #114 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440`; đo SAU DECODE GO (guards 15:17:52–15:18:18Z, run1–3 15:18:26–15:27:44Z, tsc rc=0 15:27:54–15:30:15Z). (2) **Arm BB (Q + Perona–Malik K=40, 5 iter, dt=0,15, P1 PREREG-314) BÁC theo preregister: pooled OLD stab10 17,09 (n=5, sd 1,46, khoảng 15,05–18,53; rep1 17,23, rep2 16,99, lệch rep 0,25), stab9v 16,65, bal 16,91, INVALID chính 1 (rep1 stab10-t1 tracked 7), validity rep1 12/15 rep2 14/15 — pooled ≥ Q 15,62 tới +1,46; Q vẫn tốt nhất, H1 VẪN MỞ.** Khớp P1 LIMITS-314 từng số chính. (3) **B-314 rep1 stab10 18,15 TRONG dải 16,69–19,46** (stab15 19,11, stab21 15,98, stab9v 17,75, bal 21,02, none 13,59, validity 15/15, FPS off 18,64 SẠCH tỉ lệ 0,53; static 2,0368 phía P1) → **đề xuất CỘNG: HỢP chính 35 → 36 run/≈18,56 (stab9v ≈17,74), parent phán**. FPS sạch mới: 1 (B 0,53; BB rep1 off 6,03 + rep2 off 5,47 đều sập/không sạch) → đề xuất **44 → 45 run/0,57** ((44×0,57+0,53)/45≈0,57); KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Y0EnfW16: **tone 0/56 vượt, max 0,052502 dB (lần a stereo-mp3-steps pan −0,5, n=56 đủ) — ĐẠT, chuỗi tone đề xuất 3 → 4; P1 tone a/b riêng ĐẠT 0/28 max 0,046033**; VID 0/28 max 0,053701 ĐẠT, **vid head 0/4** (a −0,187, b −0,103, c −0,194, d −0,177) — chuỗi GIỮ 0; **đồng hồ 0/44 ≥0,90×** (diff mean +0,044, min −0,048, max +0,105) — parent phán trigger (f)-266/chuẩn (ii); volkey **8/8** (P4 max 0,1518, P2 max 0,162, hai thước cùng đạt); **kfvol W1' v2 P4 max 0,0298/0,0282/0,0278/0,0282 — cả 4 đạt 0,0315, P2 max 0,0239/0,0294/0,0297/0,0263 cả 4 đạt — hai thước cùng đạt W1'; parity max P4 0,0356/0,0731/0,0734/0,0340, P2 0,0250/0,0837/0,0840/0,0234 vượt run2/3 cả hai thước; W1-head spike run2/3 cả hai thước (run1/4 sạch) — chuỗi kfvol đề xuất GIỮ 0**; postfix **8/8 sạch — flat==nested md5 cả 8 run, start_time 0,978/0,978, s 0/0 — chuỗi postfix đề xuất 1 → 2**. (5) **0 F tự báo**: mọi ghi gate 88 marker `|| exit 1`, trong DECODE + W1 P4 chỉ poll đọc.

## §0. Kit + gate

- Kit `hidden_files/round314-p4/{scratch,snap-p1}` tạo 14:38:59Z gate CLEAR (88 đường: round314+round313 × t4/p3/p1/p2/t2/t56/t8/t9/p4 + 16 gốc); `gate314.sh` mọi ghi/chạy đo `bash gate314.sh || exit 1` cùng lệnh; N2a/guards watchdog poll 0,2 s kill process-group nếu marker lên. Scripts parity/playfalse/tone/clock/volkey/kfvol/wide/failstop/run-n2a/run-guard 314 ghi 14:38Z trước marker; means-314 sửa tay 15:31:08Z (arm BB theo PREREG-314, py_compile ok).
- DECODE quan sát: marker /tmp/DECODE-MEASURING birth **14:43:27Z** (smoke; biến mất quan sát 14:46:36Z), marker driver birth **14:46:43Z**, **GO driver-314.log 15:17:34Z, gate CLEAR quan sát 15:17:44Z** (poll 20 s; P1 quan sát biến mất 15:17:39Z — ghi cả hai). Trong các cửa P4 chỉ poll đọc, 0 ghi, đúng brief chờ GO trước đo nặng.
- Reboot giữa DECODE: boot 041842c6 → 1e5edbca, uptime -s 15:10:27Z (kiểm 15:11Z, 15:17Z, 16:05Z); marker bền vững repo-1/hidden_files vẫn chặn gate sau reboot, gate CLEAR kiểm lại trước mọi ghi sau GO.
- W1: marker W1-ACTIVE birth **15:54:28Z**, gate CLEAR quan sát **15:58:40Z**; P4 0 ghi trong cửa, chỉ poll đọc. Verdict yên/W1 thuộc T4/parent.

## §1. N2a #114 — HOLD UNMET 55/56

- Run1 15:18:26–15:20:38Z, run2 15:20:45–15:24:11Z, run3 15:24:17–15:27:44Z — gate CLEAR, watchdog không kích hoạt. Cả 3 **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round314-p4/parity314-report-run{1,2,3}.json` (101.919/101.918/101.917 B); md5 `dc312dd7f1af552427fb564ce78fa1a2` / `3a172cf9487a1847ec447952871dfcb5` / `66295245f6fafcfbba0a7095f50b6a29`.

## §2. Guards

- parity-test **40 PASS** rc=0 (15:17:52–15:17:55Z); playfalse **FIX (A) kiểm chứng** rc=0 (15:18:00–15:18:14Z); wide-rederive **20/20** round206 (−12 maxAM=0,240, max|errSt|=0,030) 15:18:14–15:18:15Z; fail-stop rc=3 đúng kỳ vọng marker giả 15:18:18Z (check-gate314.sh viết mới thật). tsc (`apps/web`, `npx tsc --noEmit`) rc=0 15:27:54–15:30:15Z gate CLEAR + watchdog.

## §3. Yên / W1-314

- Cửa W1 [15:54:28Z, CLEAR quan sát 15:58:40Z]; 0 ghi của P4 trong DECODE lẫn W1, mọi ghi ngoài cửa gate CLEAR 88 marker `|| exit 1` cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm BB / B HỢP / FPS / H1

### 4.1 Arm BB — BÁC theo preregister

- P1 PREREG-314: BB ĐẠT bar nếu pooled ≤15 + INVALID chính ≤1; TỐT HƠN Q nếu pooled <15,62 + stab9v ≤15,54; **BÁC nếu pooled ≥15,62**; pooled rep1+rep2 main-only n=6 kỳ vọng. P4 snapshot BB rep1 (headed-parity-runBB-retry1) + rep2 (runBB) 15:35:28Z (+ OLD rep2 15:37:30Z) + B rep1 (runB) 15:40:40Z (9 file snap-p1, gate CLEAR từng copy), means độc lập chạy 15:40:40Z rc=0 — khớp P1 LIMITS-314 từng số chính.
- **BB rep1 stab10 17,23** (stab15 17,06, stab21 14,86, stab9v 16,48, bal 18,27, none 18,30; validity 12/15, INVALID stab10-t1 tracked 7; FPS off 6,03 không sạch). **BB rep2 stab10 16,99** (stab15 16,54, stab21 16,75, stab9v 16,79, bal 16,00, none 1,85; validity 14/15; FPS off 5,47 không sạch). INVALID chính stab10 = 1 → pooled n=5.
- **Pooled BB: stab10 17,09 (sd 1,46, khoảng 15,05–18,53, n=5), stab9v 16,65, bal 16,91.** BB−Q = +1,46/+1,11; BB−BA = −0,54/+0,35. **Theo preregister: BB BÁC** (17,09 ≥ 15,62) — trục Perona–Malik K40/iter5 đóng ở dạng này; lệch rep 0,25 ghi nguyên, không chọn rep. **H1 VẪN MỞ; Q vẫn tốt nhất, cách bar 0,62.**

### 4.2 B-314 + tập rep B HỢP chính

- **B-314 rep1 stab10 18,15 TRONG dải 16,69–19,46** (snapshot 15:40:40Z; stab15 19,11, stab21 15,98, stab9v 17,75, bal 21,02, none 13,59, validity 15/15, FPS off 18,64 SẠCH tỉ lệ 0,53; static 2,0368 phía P1).
- Đề xuất CỘNG: **HỢP chính 35 → 36 run/≈18,56 (stab9v ≈17,74)** — parent phán. (Means script pooled thô arm B 18,81 n=117 — không phải HỢP chính.)
- FPS sạch mới: 1 (B 0,53; BB cả hai rep off sập) → đề xuất **45 run/0,57** ((44×0,57+0,53)/45≈0,57); KHÔNG ĐẠT 1,00× không đổi, parent phán pooled chính.

## §5. Headed-parity riêng của P4 — KHÔNG chạy

- Như các đợt trước: P1 đã đo BB rep1+rep2 + B rep1 headed; P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F

- **P4 tự báo 0 F, 0 ứng viên ghi-trong-cửa.** Kit/scripts 14:38Z trước DECODE marker smoke (birth 14:43:27Z); DECODE [14:43:27Z, GO 15:17:34Z] + W1 [15:54:28Z, CLEAR quan sát 15:58:40Z] chỉ poll đọc; sau GO mọi ghi (guards/N2a 15:17–15:27Z, tsc 15:27Z, tone/clock 15:30Z, means sửa 15:31Z, snapshot P1 15:35/15:37/15:40Z, means chạy 15:40Z, volkey/kfvol 15:49Z, postfix recon 16:05Z + kiểm lại 16:08Z) gate CLEAR 88 marker `|| exit 1` cùng lệnh. Reboot 15:10:27Z không phải ghi của P4.

## §7. Recon P2 — bundle Y0EnfW16 (giữ nguyên)

Thước P4 như 313 (RMS trực tiếp WAV thô; P2 v2 lưới ct 10 ms). Pan314 a–d + q1–q7 xong 15:19–15:30Z; tone P4 15:30:37Z rc=0, clock P4 15:30:39Z rc=0.

- **Tone** (`tone314-p4.py`): **0/56 vượt 0,055, max 0,052502 dB** (a, stereo-mp3-steps, pan −0,5, delta +0,052502; n=56 đủ) → **ĐẠT, chuỗi tone đề xuất 3 → 4**. P1 tone a/b riêng ĐẠT 0/28 max 0,046033. VID **0/28 vượt 0,12, max 0,053701** ĐẠT. **Vid head a −0,187, b −0,103, c −0,194, d −0,177 — 0/4**, chuỗi GIỮ 0. SWEEP dropout thực [0,0,0,0].
- **Đồng hồ** (`clock314-p4.py`): **0/44 ≥0,90×** (diff mean +0,044, min −0,048, max +0,105) — parent phán trigger (f)-266 / chuẩn (ii).
- **Volkey** (`volkey314-p4.py` 15:49:31Z rc=0): run1–8 v2 max ngoài cửa đầu P4 = 0,1481/0,1269/0,1420/0,1491/0,1482/0,1485/0,1485/0,1518 → **8/8**; thước P2 max tương ứng 0,159/0,138/0,153/0,160/0,159/0,159/0,159/0,162 cũng 8/8 — hai thước cùng đạt.
- **Kfvol** (`kfvol314-p4.py` 15:49:32Z rc=0): W1' v2 max P4 = 0,0298/0,0282/0,0278/0,0282 → cả 4 đạt 0,0315; P2 W1' v2 max = 0,0239/0,0294/0,0297/0,0263 → cả 4 đạt. Parity max P4 0,0356/0,0731/0,0734/0,0340 / P2 0,0250/0,0837/0,0840/0,0234 vượt run2/3 và **W1-head spike run2/3 cả hai thước** (P4 v2 run2 −0,155, run3 −0,152; P2 v2 −0,165/−0,163; run1/4 sạch cả hai thước) — **chuỗi kfvol đề xuất GIỮ 0, parent phán**.
- **Postfix** (8 run startedZ 16:03:03–16:07:08Z, `round314-p2-postfix/measure314pf-ab-results-run{1..8}.json`): cả 8 run 4 case status 0; **8/8 flat==nested md5** (wav `9247185e…`, mp4 `6318429b…`, s-variants `63f9fad3…`/`999499c0…`), start_time flat/nested 0,978/0,978, s 0/0. **8/8 sạch, chuỗi postfix đề xuất 1 → 2, parent phán**.

## §8. Push #12 — không đổi, chờ user

- Theo (q)-313: 264–313 = 682 batch / 1.566 entry / 1.402 distinct / 1.391 file mới + oversize 6,4 MB + 3 file. P4 chỉ stage file lane mình. KHÔNG push.

## §9. File lane

- Repo: `docs/PHASE9_ROUND314_P4_LIMITS.md` (+ `.done`), `scripts/parity314-run.mjs`, `scripts/parity314-run-test.mjs`, `scripts/playfalse314-run.mjs`, `scripts/playfalse-trigger314.test.ts`. Bản chính `hidden_files/round314-p4/P4_LIMITS.md` (+ `.done`) trùng nội dung.
- Kit `hidden_files/round314-p4/`: parity314-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 9 file BB/B; `scratch/` gate/run-n2a/run-guard/means/tone/volkey/kfvol/clock/postfix/wide/failstop/check-gate + out/log.

## §10. Đề xuất cho parent / T10

1. Arm BB BÁC (pooled n=5 stab10 17,09 ≥ Q 15,62 tới +1,46, stab9v 16,65, INVALID chính 1, lệch rep 0,25) — trục Perona–Malik K40/iter5 đóng ở dạng này; Q tốt nhất, H1 mở cách bar 0,62; cờ false giữ.
2. B-314 18,15 TRONG dải → **HỢP chính đề xuất 35 → 36 run/≈18,56 (stab9v ≈17,74)**; FPS đề xuất 45/0,57 (1 sạch mới B 0,53).
3. N2a #114 HOLD UNMET 55/56 (3 run + tsc sau DECODE GO 15:17:34Z); boot 041842c6 → reboot giữa DECODE 15:10:27Z → 1e5edbca; bundle GIỮ Y0EnfW16 1.863.809 B/`59198dc7`; W1 [15:54:28Z, CLEAR quan sát 15:58:40Z]; P4 0 F, nộp trước FREEZE.
4. Recon P2: **tone 0/56 max 0,052502 ĐẠT, chuỗi đề xuất 3 → 4 (P1 tone riêng ĐẠT)**; VID 0/28 max 0,053701, **vid head 0/4 GIỮ 0**; **đồng hồ 0/44 parent phán trigger**; volkey **8/8 hai thước**; **kfvol W1' cả 4 đạt hai thước, parity vượt run2/3, W1-head spike run2/3 — chuỗi đề xuất GIỮ 0**; postfix **8/8 sạch — chuỗi đề xuất 1 → 2**.
5. Push #12 giữ nguyên chờ user.
