# PHASE9 ROUND313 P4 LIMITS — N2a #113 / PAIRS (arm BA BÁC pooled 17,63 n=5, INVALID chính 1; B-313 20,78 NGOÀI dải → HỢP chính GIỮ 35 run/≈18,57) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-313-P4-n`. Đợt 313 mở sched 11:35:51Z 16/12/2026; FREEZE 13:35Z; hạn cứng 14:35Z. **P4 nộp TRƯỚC FREEZE.** Neo 312: aggregate 39.725 B / `7f88227a`, N2a #112 HOLD UNMET 55/56, arm AZ BÁC 15,98, HỢP chính 35 run/≈18,57, FPS pooled 42 run/0,56, tone chuỗi 2, postfix chuỗi 0. Boot mở 186daf4c (uptime -s 11:23:24Z); **REBOOT giữa lane 12:51:57Z → boot 1ad079bb** (kiểm 11:37Z, 12:21Z, 12:53Z, 12:59Z — sau khi N2a/guards/tsc/tone/clock/means xong, giữa volkey/kfvol của P2). Bundle dist khi đo **ĐÃ FLIP: `index-Y0EnfW16.js` 1.863.809 B / md5 `59198dc7`** (mtime 11:41Z, kiểm 12:21Z, 12:59Z; không còn DsQD9ZZ3 của neo 312 — P1/P2 cũng ghi bundle này).

**Kết quả chính:** (1) N2a #113 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440`; đo SAU DECODE GO (guards 12:21:54–12:22:47Z, run1–3 12:23:18–12:29:58Z, tsc rc=0 12:30:53–12:33:23Z). (2) **Arm BA (Q + guided filter tự dẫn r=2 eps=100, P1 PREREG-313) BÁC theo preregister: pooled OLD stab10 17,63 (n=5, sd 1,69, khoảng 15,33–19,37; rep1 18,53, rep2 17,03, lệch rep 1,50), stab9v 16,29, bal 17,30, INVALID chính 1 (rep1 stab10-t1 tracked 7), validity rep1 12/15 rep2 15/15 — pooled ≥ Q 15,62 tới +2,01; Q vẫn tốt nhất, H1 VẪN MỞ.** Khớp P1 LIMITS-313 từng số. (3) **B-313 rep1 stab10 20,78 NGOÀI dải 16,69–19,46** (vượt trần +1,32; stab15 18,82, stab21 17,68, stab9v 19,09, bal 19,06, none 13,59, validity 15/15, FPS off 33,34 SẠCH tỉ lệ 0,65; static 2,0369) → **đề xuất KHÔNG CỘNG: HỢP chính GIỮ 35 run/≈18,57 (stab9v ≈17,74)**. FPS sạch mới: 2 (BA rep2 off 28,66 tỉ lệ 0,83; B 0,65; BA rep1 off 10,18 không sạch) → đề xuất **42→44 run/0,57** ((42×0,56+0,83+0,65)/44≈0,57); KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Y0EnfW16: **tone 0/56 vượt, max 0,046220 dB (lần a stereo-mp3-steps pan −0,5, loop-wrap 0, n=56 đủ) — ĐẠT, chuỗi tone đề xuất 2→3, khớp P2 max313 từng số; P1 tone a/b riêng ĐẠT 0/28 max 0,045759**; VID 0/28 max 0,062799 ĐẠT, **vid head 1/4** (c +0,000 đạt; a −0,147, b −0,165, d −0,069 vượt) — chuỗi GIỮ 0; **đồng hồ 0/44 ≥0,90×** (diff mean +0,058, min −0,039, max +0,172) — khớp P2 clock313 từng số, parent phán trigger (f)-266/chuẩn (ii); volkey **8/8** (P4 max 0,1516, P2 max 0,162, hai thước cùng đạt); **kfvol W1' v2 P4 max 0,0281/0,0294/0,0272/0,0286 — cả 4 đạt 0,0315, P2 max 0,0262/0,0268/0,0299/0,0291 cả 4 đạt — hai thước cùng đạt W1'; parity max P4 0,0670/0,0508/0,0735/0,0721, P2 0,0776/0,0614/0,0841/0,0827 vượt; W1-head spike cả 4 run cả hai thước (P4 v2 −0,155/−0,153/−0,152/−0,153, P2 v2 −0,166/−0,163/−0,163/−0,164) — chuỗi kfvol đề xuất parent phán (chuỗi đang 0; P4 nghiêng GIỮ 0 vì parity vượt)**; postfix **8/8 SẠCH — flat==nested md5 cả 8 run, start_time 0,978/0,978, s 0/0 — chuỗi postfix đề xuất 0→1**. (5) **0 F tự báo**: mọi ghi gate 88 marker `|| exit 1`, trong DECODE P4 chỉ poll đọc; tới lúc ghi LIMITS này chưa quan sát cửa W1 nào.

## §0. Kit + gate

- Kit `hidden_files/round313-p4/{scratch,snap-p1}` tạo 11:39:31Z gate CLEAR (88 đường: round313+round312 × t4/p3/p1/p2/t2/t56/t8/t9/p4 + 16 gốc, kiểm đếm 88); `gate313.sh` mọi ghi/chạy đo `bash gate313.sh || exit 1` cùng lệnh; N2a/guards watchdog poll 0,2 s kill process-group nếu marker lên. Scripts parity/playfalse/tone/clock/volkey/kfvol/wide/failstop/run-n2a/run-guard 313 ghi 11:39Z trước marker; means-313 sửa tay 12:39:52Z (arm BA theo PREREG-313, py_compile ok).
- DECODE quan sát: marker /tmp/DECODE-MEASURING birth **11:44:07Z** (smoke; biến mất quan sát 11:47:33Z), marker driver birth **11:47:56Z**, **GO/gate CLEAR quan sát 12:21:35Z** (poll 5 s; driver-313.log ghi GO 12:21:34Z; P1 quan sát biến mất 12:21:51Z — ghi cả hai). Trong các cửa P4 chỉ poll đọc, 0 ghi, đúng brief chờ GO trước đo nặng.
- Reboot 12:51:57Z (boot 186daf4c → 1ad079bb, uptime -s 12:51:57Z) sau means, giữa volkey/kfvol P2; gate CLEAR kiểm lại 12:53:39Z trước mọi ghi tiếp. Kfvol run1 startedZ 12:51:42Z (trước reboot), run2–4 sau reboot — số đo ghi nguyên, parent phán.
- W1: chưa quan sát marker /tmp/W1-ACTIVE nào tới 12:59Z (poll đọc suốt lane); verdict yên/W1 thuộc T4/parent.

## §1. N2a #113 — HOLD UNMET 55/56

- Run1 12:23:18–12:24:18Z, run2 12:24:45–12:26:41Z, run3 12:27:09–12:29:58Z — gate CLEAR, watchdog không kích hoạt. Cả 3 **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round313-p4/parity313-report-run{1,2,3}.json` (101.918/101.919/101.919 B); md5 `7da196298c9ca39599fac2357ae1e0c4` / `df088b6b4532c9456ff0d8ba10f719b7` / `1eb7f2cc31ebe2d0c591796ba057d3d6`.

## §2. Guards

- parity-test **40 PASS** rc=0 (12:21:54–12:21:57Z); playfalse **FIX (A) kiểm chứng** rc=0 (12:22:32–12:22:46Z); wide-rederive **20/20** round206 (−12 maxAM=0,240, max|errSt|=0,030) 12:22:46–12:22:47Z; fail-stop rc=3 đúng kỳ vọng marker giả 12:22:47Z (check-gate313.sh viết mới thật). tsc (`apps/web`, `npx tsc --noEmit`) rc=0 12:30:53–12:33:23Z gate CLEAR + watchdog.

## §3. Yên / W1-313

- Chưa quan sát cửa W1 nào tới lúc ghi (12:59Z) qua gate 88 marker; 0 ghi trong DECODE, mọi ghi ngoài cửa gate CLEAR cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm BA / B HỢP / FPS / H1

### 4.1 Arm BA — BÁC theo preregister

- P1 PREREG-313: BA ĐẠT bar nếu pooled ≤15 + INVALID chính ≤1; TỐT HƠN Q nếu pooled <15,62 + stab9v ≤15,54; **BÁC nếu pooled ≥15,62**. P4 snapshot BA rep1 (headed-parity-runBA-retry1) + rep2 (runBA) + B rep1 (runB) 12:48:03Z (9 file snap-p1, gate CLEAR từng copy), means độc lập chạy 12:48:20Z rc=0 — khớp P1 LIMITS-313 từng số.
- **BA rep1 stab10 18,53** (stab15 15,17, stab21 14,29, stab9v 15,88, bal 18,26, none 1,79; validity 12/15, INVALID stab10-t1 tracked 7; FPS off 10,18 không sạch). **BA rep2 stab10 17,03** (stab15 16,05, stab21 16,77, stab9v 16,61, bal 16,65, none 13,69; validity 15/15; FPS off 28,66 sạch tỉ lệ 0,83). INVALID chính stab10 = 1.
- **Pooled BA: stab10 17,63 (sd 1,69, khoảng 15,33–19,37, n=5), stab9v 16,29, bal 17,30.** BA−Q = +2,01/+0,75; BA−AZ = +1,65/−0,49. **Theo preregister: BA BÁC** (17,63 ≥ 15,62) — trục guided r2/eps100 đóng ở dạng này; lệch rep 1,50 ghi nguyên, không chọn rep. **H1 VẪN MỞ; Q vẫn tốt nhất, cách bar 0,62.**

### 4.2 B-313 + tập rep B HỢP chính

- **B-313 rep1 stab10 20,78 NGOÀI dải 16,69–19,46** (snapshot 12:48:03Z; stab15 18,82, stab21 17,68, stab9v 19,09, bal 19,06, none 13,59, validity 15/15, FPS off 33,34 SẠCH tỉ lệ 0,65; static 2,0369).
- Đề xuất KHÔNG CỘNG: **HỢP chính GIỮ 35 run/≈18,57 (stab9v ≈17,74)** — parent phán. (Means script pooled thô arm B 18,83 n=114 — không phải HỢP chính.)
- FPS sạch mới: 2 (BA rep2 0,83 + B 0,65; BA rep1 10,18 không sạch) → đề xuất **44 run/0,57** ((42×0,56+0,83+0,65)/44≈0,57); KHÔNG ĐẠT 1,00× không đổi, parent phán pooled chính.

## §5. Headed-parity riêng của P4 — KHÔNG chạy

- Như các đợt trước: P1 đã đo BA rep1+rep2 + B rep1 headed; P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F

- **P4 tự báo 0 F, 0 ứng viên ghi-trong-cửa.** Kit/scripts 11:39Z trước DECODE marker smoke (birth 11:44:07Z); DECODE [11:44:07Z, GO quan sát 12:21:35Z] chỉ poll đọc; sau GO mọi ghi (guards/N2a 12:21–12:29Z, tsc 12:30Z, tone 12:33Z, clock 12:36Z, means sửa 12:39Z, snapshot P1 12:48Z, means chạy 12:48Z, volkey 12:53Z, kfvol 12:56Z, postfix recon 12:58Z) gate CLEAR 88 marker `|| exit 1` cùng lệnh. Chưa quan sát cửa W1 tới lúc ghi. Reboot 12:51:57Z không phải ghi của P4; gate kiểm lại CLEAR 12:53:39Z trước ghi tiếp.

## §7. Recon P2 — bundle Y0EnfW16 (đã flip khỏi DsQD9ZZ3)

Thước P4 như 312 (RMS trực tiếp WAV thô; P2 v2 lưới ct 10 ms). Pan313 a–d + q1–q7 xong 12:24–12:35Z; tone P4 12:33:41Z rc=0, clock P4 12:36:25Z rc=0.

- **Tone** (`tone313-p4.py`): **0/56 vượt 0,055, max 0,046220 dB** (a, stereo-mp3-steps, pan −0,5, delta +0,046220; loop-wrap 0, n=56 đủ) → **ĐẠT, chuỗi tone đề xuất 2→3**. Khớp P2 max313-results từng số (0/56, 0,046220, loop-wrap 0). P1 tone a/b riêng ĐẠT 0/28 max 0,045759. VID **0/28 vượt 0,12, max 0,062799** ĐẠT. **Vid head a −0,147, b −0,165, c +0,000, d −0,069 — 1/4**, chuỗi GIỮ 0. SWEEP dropout [0,0,0,0].
- **Đồng hồ** (`clock313-p4.py`): **0/44 ≥0,90×** (diff mean +0,058, min −0,039, max +0,172) — khớp P2 clock313 từng số; parent phán trigger (f)-266 / chuẩn (ii).
- **Volkey** (`volkey313-p4.py` 12:53:39Z rc=0): run1–8 v2 max ngoài cửa đầu P4 = 0,1474/0,1425/0,1397/0,1383/0,1454/0,1516/0,1490/0,1510 → **8/8**; thước P2 max tương ứng 0,158/0,153/0,150/0,149/0,156/0,162/0,160/0,162 cũng 8/8 — hai thước cùng đạt.
- **Kfvol** (`kfvol313-p4.py` 12:56:02Z rc=0): W1' v2 max P4 = 0,0281/0,0294/0,0272/0,0286 → cả 4 đạt 0,0315; P2 W1' v2 max = 0,0262/0,0268/0,0299/0,0291 → cả 4 đạt. Parity max P4 0,0670/0,0508/0,0735/0,0721 / P2 0,0776/0,0614/0,0841/0,0827 vượt và **W1-head spike cả 4 run** (P4 v2 −0,155/−0,153/−0,152/−0,153, P2 v2 −0,166/−0,163/−0,163/−0,164) — **chuỗi kfvol đề xuất parent phán (P4 nghiêng GIỮ 0: parity vượt cả hai thước)**. Kfvol run1 startedZ 12:51:42Z trước reboot 12:51:57Z, run2–4 sau reboot.
- **Postfix** (8 run startedZ 12:54:48–12:56:23Z, `round313-p2-postfix/measure313pf-ab-results-run{1..8}.json`): cả 8 run 4 case status 0; **8/8 flat==nested md5** (wav `9247185e…`, mp4 `6318429b…`, s-variants `63f9fad3…`/`999499c0…`), start_time flat/nested 0,978/0,978, s 0/0. **8/8 sạch, chuỗi postfix đề xuất 0→1, parent phán**.

## §8. Push #12 — không đổi, chờ user

- Theo (q)-312: 264–312 = 668 batch / 1.536 entry / 1.374 distinct / 1.363 file mới + oversize 6,4 MB + 3 file. P4 chỉ stage file lane mình. KHÔNG push.

## §9. File lane

- Repo: `docs/PHASE9_ROUND313_P4_LIMITS.md` (+ `.done`), `scripts/parity313-run.mjs`, `scripts/parity313-run-test.mjs`, `scripts/playfalse313-run.mjs`, `scripts/playfalse-trigger313.test.ts`. Bản chính `hidden_files/round313-p4/P4_LIMITS.md` (+ `.done`) trùng nội dung.
- Kit `hidden_files/round313-p4/`: parity313-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 9 file BA/B; `scratch/` gate/run-n2a/run-guard/means/tone/volkey/kfvol/clock/postfix/wide/failstop/check-gate + out/log.

## §10. Đề xuất cho parent / T10

1. Arm BA BÁC (pooled n=5 stab10 17,63 ≥ Q 15,62 tới +2,01, stab9v 16,29, INVALID chính 1, lệch rep 1,50) — trục guided r2/eps100 đóng ở dạng này; Q tốt nhất, H1 mở cách bar 0,62; cờ false giữ.
2. B-313 20,78 NGOÀI dải → **HỢP chính đề xuất GIỮ 35 run/≈18,57 (stab9v ≈17,74)**; FPS đề xuất 44/0,57 (2 sạch mới BA rep2 0,83 + B 0,65).
3. N2a #113 HOLD UNMET 55/56 (3 run + tsc sau DECODE GO 12:21:35Z quan sát); boot 186daf4c → reboot 12:51:57Z → 1ad079bb; bundle flip Y0EnfW16 1.863.809 B/`59198dc7`; chưa quan sát cửa W1 tới lúc ghi; P4 0 F, nộp trước FREEZE.
4. Recon P2: **tone 0/56 max 0,046220 ĐẠT, chuỗi đề xuất 2→3 (P1 tone riêng ĐẠT)**; VID 0/28 max 0,062799, **vid head 1/4 GIỮ 0**; **đồng hồ 0/44 parent phán trigger**; volkey **8/8 hai thước**; **kfvol W1' cả 4 đạt hai thước, parity vượt, W1-head spike cả 4 run — chuỗi parent phán (P4 nghiêng GIỮ 0)**; postfix **8/8 sạch — chuỗi đề xuất 0→1**.
5. Push #12 giữ nguyên chờ user.
