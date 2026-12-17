# PHASE9 ROUND316 P4 LIMITS — N2a #116 / PAIRS (arm BD BÁC pooled 16,79 n=5, INVALID chính 1; B-316 23,82 NGOÀI dải → đề xuất HỢP chính GIỮ 37 run/≈18,56) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-316-P4-n`. Đợt 316 mở sched 20:35:51Z 16/12/2026; FREEZE 22:35Z; hạn cứng 23:35Z. **P4 nộp TRƯỚC FREEZE.** Neo 315: aggregate 41.789 B / `4f7fefd2`, N2a #115 HOLD UNMET 55/56, arm BC BÁC 17,52, HỢP chính 37 run/≈18,56, FPS pooled 47 run/≈0,56, tone chuỗi 5, postfix chuỗi 0 (parent-315), kfvol chuỗi 0, vid head chuỗi 0. Boot mở đợt 740a2fac-081b-453c-b4db-f4429f5b23aa (uptime -s 20:34:29Z); **reboot giữa đợt 21:22:40Z sang boot 8374009b-73c9-40d2-94d0-f78325967aee** (P4 quan sát boot_id/uptime -s 21:24:19Z). Bundle dist khi đo **GIỮ `index-Y0EnfW16.js` 1.863.809 B / md5 `59198dc7`** (kiểm 20:51Z, 21:36Z, 22:23Z; mtime đổi do rebuild cùng hash).

**Kết quả chính:** (1) N2a #116 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440`; đo SAU DECODE GO (guards 21:36:42–21:37:11Z, run1–3 21:37:18–21:44:27Z, tsc rc=0 21:45:45–21:47:17Z). (2) **Arm BD (Q + HOG 4-bin orientation magnitude, P1 PREREG-316) BÁC theo preregister: pooled OLD stab10 16,79 (n=5, sd 2,38, khoảng 14,19–19,52; rep1 16,46 n=2, rep2 17,00, lệch rep 0,54), stab9v 17,44, bal 18,22, INVALID chính stab10 = 1 (rep1 stab10-t1), validity 13/15 + 14/15 — pooled ≥ Q 15,62 tới +1,17; Q vẫn tốt nhất, H1 VẪN MỞ.** Khớp P1 LIMITS-316 từng số chính. (3) **B-316 rep1 stab10 23,82 NGOÀI dải 16,69–19,46** (stab15 18,51, stab21 17,56, stab9v 19,96, bal 19,47, none 1,91, validity 15/15, FPS off 16,92 không sạch; static 2,0372 phía P1) → **đề xuất KHÔNG cộng: HỢP chính GIỮ 37 run/≈18,56, parent phán**. FPS sạch mới: **0** (BD rep1 off 6,98 sập, BD rep2 off 13,21 tỉ lệ 0,33, B off 16,92 <18) → đề xuất **GIỮ 47 run/≈0,56**; KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Y0EnfW16: **tone 0/56 vượt, max 0,049694 dB (lần d stereo-mp3-steps pan −0,5, n=56 đủ) — ĐẠT, chuỗi tone đề xuất 5 → 6; P1 tone a/b riêng ĐẠT 0/28 max 0,045232**; VID 0/28 max 0,065811 ĐẠT, **vid head 1/4** (a +0,007, b −0,113, c −0,239, d −0,558) — chuỗi GIỮ 0; **đồng hồ 0/44 ≥0,90×** (diff mean +0,053, min −0,017, max +0,126) — parent phán trigger (f)-266/chuẩn (ii); volkey **8/8** (P4 max 0,1512, P2 max 0,162, hai thước cùng đạt); **kfvol W1' v2 P4 max 0,0272/0,0285/0,0282/0,0281 — cả 4 đạt 0,0315, P2 max 0,0235/0,0285/0,0279/0,0248 cả 4 đạt — hai thước cùng đạt W1'; parity max P4 0,0443/0,0483/0,0497/0,0400, P2 0,0549/0,0589/0,0603/0,0506 vượt cả 4 run hai thước; W1-head spike cả 4 run hai thước (P4 v2 −0,104/−0,155/−0,154/−0,114, P2 v2 −0,114/−0,166/−0,164/−0,125) — chuỗi kfvol đề xuất GIỮ 0**; postfix **file cuối 8/8 sạch — flat==nested md5 cả 8 run, start_time 0,978/0,978, s 0/0; summary ghi run2rerun (attempt trước run2 chưa rõ bẩn hay trùng cửa — P4 không tự kết luận) — chuỗi postfix đề xuất 0 → 1 nếu attempt1 run2 không bẩn, GIỮ 0 nếu attempt bẩn tính (tiền lệ parent-315); parent phán**. (5) **0 F tự báo**: mọi ghi gate 88 marker `|| exit 1`, trong DECODE + W1 P4 chỉ poll đọc.

## §0. Kit + gate

- Kit `hidden_files/round316-p4/{scratch,snap-p1}` tạo 20:51:05Z gate CLEAR (88 đường: round316+round315 × t4/p3/p1/p2/t2/t56/t8/t9/p4 + 16 gốc); `gate316.sh` mọi ghi/chạy đo `bash gate316.sh || exit 1` cùng lệnh; N2a/guards watchdog poll 0,2 s kill process-group nếu marker lên. Scripts parity/playfalse/tone/clock/volkey/kfvol/wide/failstop/run-n2a/run-guard 316 ghi 20:51Z trước marker; means-316 sửa tay 22:02:46Z (arm BD theo PREREG-316), py_compile ok, means chạy rc=0 22:02:47Z.
- DECODE quan sát: marker DECODE-MEASURING hiện 20:55:46–20:56:01Z (smoke), driver-316.log đặt 20:59:08Z, **reboot 21:22:40Z giữa pass c, driver RESUME 21:24:38Z đặt lại marker, GO driver-316.log 21:35:40Z, gate CLEAR quan sát 21:36:31Z**. Trong cửa P4 chỉ poll đọc, 0 ghi, đúng brief chờ GO trước đo nặng.
- W1: marker W1-ACTIVE birth **22:10:23Z** (CLEAR quan sát ≤22:14:33Z, gate CLEAR 22:15:29Z khi kfvol recon); P4 0 ghi trong cửa, chỉ poll đọc. Verdict yên/W1 thuộc T4/parent.

## §1. N2a #116 — HOLD UNMET 55/56

- Run1 21:37:18–21:38:31Z, run2 21:38:36–21:41:14Z, run3 21:41:24–21:44:27Z — gate CLEAR, watchdog không kích hoạt. Cả 3 **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round316-p4/parity316-report-run{1,2,3}.json` (101.919 B cả 3); md5 `67d59d15929f55510352baea92e3f610` / `85153088a2b0992239ec044c73ada1ad` / `3f18d1e3e7ecc024c8a40f3aa7c29a83`.

## §2. Guards

- parity-test **40 PASS** rc=0 (21:36:42–21:36:45Z); playfalse **FIX (A) kiểm chứng** rc=0 (21:36:49–21:37:04Z); wide-rederive **20/20** round206 (−12 maxAM=0,240, max|errSt|=0,030) 21:37:11Z; fail-stop rc=3 đúng kỳ vọng marker giả 21:37:11Z (check-gate316.sh viết mới thật). tsc (`apps/web`, `npx tsc --noEmit`) rc=0 21:45:45–21:47:17Z gate CLEAR + watchdog.

## §3. Yên / W1-316

- Cửa W1 quan sát phía P4: [22:10:23Z, CLEAR ≤22:14:33Z]; 0 ghi của P4 trong DECODE lẫn W1, mọi ghi ngoài cửa gate CLEAR 88 marker `|| exit 1` cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm BD / B HỢP / FPS / H1

### 4.1 Arm BD — BÁC theo preregister

- P1 PREREG-316: BD ĐẠT bar nếu pooled ≤15 + INVALID chính ≤1; TỐT HƠN Q nếu pooled <15,62 + stab9v ≤15,54; **BÁC nếu pooled ≥15,62**; pooled rep1+rep2 main-only n=6 kỳ vọng. P4 snapshot BD rep1 (headed-parity-runBD-retry1) + rep2 (runBD) + B rep1 (runB) 22:01:14Z (9 file snap-p1, gate CLEAR từng copy), means độc lập chạy 22:02:47Z rc=0 — khớp P1 LIMITS-316 từng số chính.
- **BD rep1 stab10 16,46** (n=2, stab10-t1 INVALID; stab15 18,74, stab21 18,17, stab9v 17,95, bal 18,25 n=2, none 1,81; validity 13/15; FPS off 6,98 không sạch). **BD rep2 stab10 17,00** (stab15 17,40, stab21 16,53, stab9v 16,98, bal 18,20 n=2, none 16,81; validity 14/15; FPS off 13,21 không sạch tỉ lệ 0,33). INVALID chính stab10 = 1 → pooled n=5.
- **Pooled BD: stab10 16,79 (sd 2,38, khoảng 14,19–19,52, n=5), stab9v 17,44, bal 18,22.** BD−Q = +1,17/+1,90; BD−BC = −0,73/+0,90. **Theo preregister: BD BÁC** (16,79 ≥ 15,62) — trục HOG 4-bin orientation đóng ở dạng này; lệch rep 0,54 ghi nguyên, không chọn rep. **H1 VẪN MỞ; Q vẫn tốt nhất, cách bar 0,62.**

### 4.2 B-316 + tập rep B HỢP chính

- **B-316 rep1 stab10 23,82 NGOÀI dải 16,69–19,46** (cao hơn trần +4,36; snapshot 22:01:14Z; stab15 18,51, stab21 17,56, stab9v 19,96, bal 19,47, none 1,91, validity 15/15, FPS off 16,92 không sạch; static 2,0372 phía P1).
- Đề xuất KHÔNG cộng: **HỢP chính GIỮ 37 run/≈18,56 (stab9v ≈17,72)** — parent phán. (Means script pooled thô arm B 18,93 n=123 — không phải HỢP chính.)
- FPS sạch mới: **0** (BD rep1 off 6,98 + BD rep2 off 13,21 + B off 16,92 đều <18/sập) → đề xuất **GIỮ 47 run/≈0,56**; KHÔNG ĐẠT 1,00× không đổi, parent phán pooled chính.

## §5. Headed-parity riêng của P4 — KHÔNG chạy

- Như các đợt trước: P1 đã đo BD rep1+rep2 + B rep1 headed; P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F

- **P4 tự báo 0 F, 0 ứng viên ghi-trong-cửa.** Kit/scripts 20:51Z trước DECODE marker (hiện 20:55:46–20:56:01Z); DECODE [~20:56Z, GO 21:35:40Z, reboot 21:22:40Z + resume 21:24:38Z] + W1 [22:10:23Z, ≤22:14:33Z] chỉ poll đọc; sau GO mọi ghi (guards/N2a 21:36–21:44Z, tsc 21:45Z, tone/clock 21:50Z, snapshot P1 22:01Z, means sửa/chạy 22:02Z, volkey 22:09Z, kfvol 22:15Z sau W1 CLEAR, postfix recon 22:19Z) gate CLEAR 88 marker `|| exit 1` cùng lệnh.

## §7. Recon P2 — bundle Y0EnfW16 (giữ nguyên)

Thước P4 như 315 (RMS trực tiếp WAV thô; P2 v2 lưới ct 10 ms). Pan316 a–d + q1–q7 xong trước 21:50Z; tone P4 21:50:13Z rc=0, clock P4 21:50:14Z rc=0.

- **Tone** (`tone316-p4.py`): **0/56 vượt 0,055, max 0,049694 dB** (d, stereo-mp3-steps, pan −0,5, delta +0,049694; n=56 đủ) → **ĐẠT, chuỗi tone đề xuất 5 → 6**. P1 tone a/b riêng ĐẠT 0/28 max 0,045232. VID **0/28 vượt 0,12, max 0,065811** ĐẠT. **Vid head a +0,007, b −0,113, c −0,239, d −0,558 — 1/4**, chuỗi GIỮ 0. SWEEP dropout thực [0,0,0,0]. Khớp P2 max316-results từng số.
- **Đồng hồ** (`clock316-p4.py`): **0/44 ≥0,90×** (diff mean +0,053, min −0,017, max +0,126) — parent phán trigger (f)-266 / chuẩn (ii).
- **Volkey** (`volkey316-p4.py` 22:09:44Z rc=0): run1–8 v2 max ngoài cửa đầu P4 = 0,1457/0,1414/0,1512/0,1338/0,1387/0,1437/0,1445/0,1508 → **8/8**; thước P2 max tương ứng 0,156/0,152/0,162/0,144/0,149/0,154/0,155/0,161 cũng 8/8 — hai thước cùng đạt.
- **Kfvol** (`kfvol316-p4.py` 22:15:29Z rc=0, sau W1 CLEAR): W1' v2 max P4 = 0,0272/0,0285/0,0282/0,0281 → cả 4 đạt 0,0315; P2 W1' v2 max = 0,0235/0,0285/0,0279/0,0248 → cả 4 đạt. Parity max P4 0,0443/0,0483/0,0497/0,0400 / P2 0,0549/0,0589/0,0603/0,0506 vượt cả 4 run và **W1-head spike cả 4 run hai thước** (P4 v2 −0,104/−0,155/−0,154/−0,114; P2 v2 −0,114/−0,166/−0,164/−0,125) — **chuỗi kfvol đề xuất GIỮ 0, parent phán**.
- **Postfix** (file cuối `round316-p2-postfix/measure316pf-ab-results{,-run2..8}.json` + `postfix316-summary.txt`, recon 22:19:59Z): cả 8 run 4 case status 0; **8/8 flat==nested md5** (wav `9247185e…`, mp4 `6318429b…`, s-variants `63f9fad3…`/`999499c0…`), start_time flat/nested 0,978/0,978, s 0/0. **Summary ghi run2rerun thay run2 — attempt trước đó P4 chưa rõ bẩn hay trùng cửa W1, không tự kết luận. Chuỗi postfix đề xuất 0 → 1 nếu attempt1 run2 không bẩn, GIỮ 0 nếu attempt bẩn tính (tiền lệ parent-315) — parent phán.**

## §8. Push #12 — không đổi, chờ user

- Theo (q)-315: 264–315 = 710 batch / 1.626 entry / 1.458 distinct / 1.447 file mới + oversize 6,4 MB + 3 file. P4 chỉ stage file lane mình. KHÔNG push.

## §9. File lane

- Repo: `docs/PHASE9_ROUND316_P4_LIMITS.md` (+ `.done`), `scripts/parity316-run.mjs`, `scripts/parity316-run-test.mjs`, `scripts/playfalse316-run.mjs`, `scripts/playfalse-trigger316.test.ts`. Bản chính `hidden_files/round316-p4/P4_LIMITS.md` (+ `.done`) trùng nội dung.
- Kit `hidden_files/round316-p4/`: parity316-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 9 file BD/B; `scratch/` gate/run-n2a/run-guard/means/tone/volkey/kfvol/clock/postfix/wide/failstop/check-gate + out/log.

## §10. Đề xuất cho parent / T10

1. Arm BD BÁC (pooled n=5 stab10 16,79 ≥ Q 15,62 tới +1,17, stab9v 17,44, INVALID chính 1, lệch rep 0,54) — trục HOG 4-bin orientation đóng ở dạng này; Q tốt nhất, H1 mở cách bar 0,62; cờ false giữ.
2. B-316 23,82 NGOÀI dải → **HỢP chính đề xuất GIỮ 37 run/≈18,56 (stab9v ≈17,72)**; FPS đề xuất GIỮ 47/≈0,56 (0 sạch mới).
3. N2a #116 HOLD UNMET 55/56 (3 run + tsc sau DECODE GO 21:35:40Z); reboot giữa đợt 21:22:40Z sang boot 8374009b; bundle GIỮ Y0EnfW16 1.863.809 B/`59198dc7`; W1 một cửa quan sát [22:10:23Z, ≤22:14:33Z]; P4 0 F, nộp trước FREEZE.
4. Recon P2: **tone 0/56 max 0,049694 ĐẠT, chuỗi đề xuất 5 → 6 (P1 tone riêng ĐẠT)**; VID 0/28 max 0,065811, **vid head 1/4 GIỮ 0**; **đồng hồ 0/44 parent phán trigger**; volkey **8/8 hai thước**; **kfvol W1' cả 4 đạt hai thước, parity vượt cả 4, W1-head spike cả 4 — chuỗi đề xuất GIỮ 0**; postfix **file cuối 8/8 sạch, summary run2rerun — chuỗi 0 → 1 hay GIỮ 0 parent phán**.
5. Push #12 giữ nguyên chờ user.
