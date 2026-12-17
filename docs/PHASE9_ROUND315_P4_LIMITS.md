# PHASE9 ROUND315 P4 LIMITS — N2a #115 / PAIRS (arm BC BÁC pooled 17,52 n=6, INVALID chính 0; B-315 18,59 TRONG dải → đề xuất HỢP chính 36 → 37 run/≈18,56) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-315-P4-n`. Đợt 315 mở sched 17:35:51Z 16/12/2026; FREEZE 19:35Z; hạn cứng 20:35Z. **P4 nộp TRƯỚC FREEZE.** Neo 314: aggregate 39.026 B / `86c2d65b`, N2a #114 HOLD UNMET 55/56, arm BB BÁC 17,09, HỢP chính 36 run/≈18,56, FPS pooled 45 run/0,57, tone chuỗi 4, postfix chuỗi 0 (parent-314), kfvol chuỗi 0, vid head chuỗi 0. Boot 54ee29a0-2f49-45cc-993f-fd5ec29f3704 (uptime -s 17:34:16Z) suốt đợt phía P4 quan sát, không reboot. Bundle dist khi đo **GIỮ `index-Y0EnfW16.js` 1.863.809 B / md5 `59198dc7`** (kiểm 17:37Z, 18:29Z, 19:07Z).

**Kết quả chính:** (1) N2a #115 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440`; đo SAU DECODE GO (guards 18:18:30–18:19:03Z, run1–3 18:19:15–18:27:09Z, tsc rc=0 18:27:15–18:29:14Z). (2) **Arm BC (Q + domain-transform recursive filter Gastal–Oliveira sigmaS=60, sigmaR=25, 3 iter, P1 PREREG-315) BÁC theo preregister: pooled OLD stab10 17,52 (n=6, sd 1,79, khoảng 15,85–21,00; rep1 17,91, rep2 17,13, lệch rep 0,78), stab9v 16,54, bal 16,45, INVALID chính 0, validity 15/15 cả hai rep — pooled ≥ Q 15,62 tới +1,90; Q vẫn tốt nhất, H1 VẪN MỞ.** Khớp P1 LIMITS-315 từng số chính. (3) **B-315 rep1 stab10 18,59 TRONG dải 16,69–19,46** (stab15 15,37, stab21 16,68, stab9v 16,88, bal 18,33, none 1,85, validity 15/15, FPS off 19,56 SẠCH tỉ lệ 0,42; static 2,0369 phía P1) → **đề xuất CỘNG: HỢP chính 36 → 37 run/≈18,56 (stab9v ≈17,72), parent phán**. FPS sạch mới: 2 (BC rep2 off 24,34 tỉ lệ 0,48; B 0,42; BC rep1 off 7,44 không sạch) → đề xuất **45 → 47 run/≈0,56** ((45×0,57+0,48+0,42)/47≈0,56); KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Y0EnfW16: **tone 0/56 vượt, max 0,048356 dB (lần a stereo-mp3-steps pan −0,5, n=56 đủ) — ĐẠT, chuỗi tone đề xuất 4 → 5; P1 tone a/b riêng ĐẠT 0/28 max 0,049017**; VID 0/28 max 0,073547 ĐẠT, **vid head 0/4** (a −0,231, b −0,142, c −0,297, d −0,131) — chuỗi GIỮ 0; **đồng hồ 0/44 ≥0,90×** (diff mean +0,045, min −0,037, max +0,134) — parent phán trigger (f)-266/chuẩn (ii); volkey **8/8** (P4 max 0,1519, P2 max 0,162, hai thước cùng đạt); **kfvol W1' v2 P4 max 0,0276/0,0282/0,0276/0,0294 — cả 4 đạt 0,0315, P2 max 0,0240/0,0231/0,0285/0,0272 cả 4 đạt — hai thước cùng đạt W1'; parity max P4 0,0548/0,0434/0,0705/0,0342, P2 0,0654/0,0540/0,0811/0,0448 vượt cả 4 run hai thước; W1-head spike run1/3 cả hai thước (P4 v2 −0,153/−0,153, P2 v2 −0,163/−0,164; run2/4 −0,10/−0,11) — chuỗi kfvol đề xuất GIỮ 0**; postfix **file cuối 8/8 sạch sau rerun — flat==nested md5 cả 8 run, start_time 0,978/0,978, s 0/0; NHƯNG attempt1 run8 BẨN (flat wav `5fc2ecd2…` ≠ nested `9247185e…`, start_time flat 0,0) + run1rerun BẨN cùng md5, run8rerun/run1rerun2 sạch — chuỗi postfix P4 nghiêng GIỮ 0 nếu attempt bẩn tính (tiền lệ parent-314), 0 → 1 nếu rerun thay thế; parent phán**. (5) **0 F tự báo**: mọi ghi gate 88 marker `|| exit 1`, trong DECODE + W1 P4 chỉ poll đọc.

## §0. Kit + gate

- Kit `hidden_files/round315-p4/{scratch,snap-p1}` tạo 17:37:48Z gate CLEAR (88 đường: round315+round314 × t4/p3/p1/p2/t2/t56/t8/t9/p4 + 16 gốc); `gate315.sh` mọi ghi/chạy đo `bash gate315.sh || exit 1` cùng lệnh; N2a/guards watchdog poll 0,2 s kill process-group nếu marker lên. Scripts parity/playfalse/tone/clock/volkey/kfvol/wide/failstop/run-n2a/run-guard 315 ghi 17:37Z trước marker; means-315 sửa tay 18:29:37Z (arm BC theo PREREG-315) + sửa ARMS 18:40:30Z sau KeyError BC lần chạy đầu (means chạy lại rc=0 18:40:31–18:40:40Z), py_compile ok.
- DECODE quan sát: marker DECODE-MEASURING hiện trước 17:42:06Z (smoke; biến mất quan sát 17:45:22Z), marker driver hiện lại quan sát 17:45:26Z (driver-315.log đặt 17:45:25Z), **GO driver-315.log 18:18:12Z, gate CLEAR quan sát 18:18:19Z**. Trong cửa P4 chỉ poll đọc, 0 ghi, đúng brief chờ GO trước đo nặng.
- W1: marker W1-ACTIVE birth **18:45:53Z** (cửa 1, CLEAR quan sát ≤18:50:44Z, gate CLEAR 18:50:51Z), birth **18:56:47Z** (cửa 2; kfvol recon 18:56:55Z bị gate BLOCKED đúng luật, 0 ghi), birth **19:01:33Z** (cửa 3, CLEAR quan sát ≤19:06:22Z, gate CLEAR 19:06:29Z); P4 0 ghi trong các cửa, chỉ poll đọc. Verdict yên/W1 thuộc T4/parent.

## §1. N2a #115 — HOLD UNMET 55/56

- Run1 18:19:15–18:21:03Z, run2 18:21:10–18:24:10Z, run3 18:24:18–18:27:09Z — gate CLEAR, watchdog không kích hoạt. Cả 3 **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round315-p4/parity315-report-run{1,2,3}.json` (101.919/101.916/101.918 B); md5 `a6a1bb755d7421858e94699872ec2599` / `ebe5a72988849caeb352d2663d6ea9ed` / `9e302e9920eff3f88b7e4c15ebfc32ce`.

## §2. Guards

- parity-test **40 PASS** rc=0 (18:18:30–18:18:34Z); playfalse **FIX (A) kiểm chứng** rc=0 (18:18:45–18:18:59Z); wide-rederive **20/20** round206 (−12 maxAM=0,240, max|errSt|=0,030) 18:18:59–18:19:00Z; fail-stop rc=3 đúng kỳ vọng marker giả 18:19:03Z (check-gate315.sh viết mới thật). tsc (`apps/web`, `npx tsc --noEmit`) rc=0 18:27:15–18:29:14Z gate CLEAR + watchdog.

## §3. Yên / W1-315

- Cửa W1 quan sát phía P4: [18:45:53Z, CLEAR ≤18:50:44Z], [18:56:47Z, ~19:01Z], [19:01:33Z, CLEAR ≤19:06:22Z]; 0 ghi của P4 trong DECODE lẫn W1, mọi ghi ngoài cửa gate CLEAR 88 marker `|| exit 1` cùng lệnh (kfvol attempt 18:56:55Z BLOCKED, không ghi). Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm BC / B HỢP / FPS / H1

### 4.1 Arm BC — BÁC theo preregister

- P1 PREREG-315: BC ĐẠT bar nếu pooled ≤15 + INVALID chính ≤1; TỐT HƠN Q nếu pooled <15,62 + stab9v ≤15,54; **BÁC nếu pooled ≥15,62**; pooled rep1+rep2 main-only n=6 kỳ vọng. P4 snapshot BC rep1 (headed-parity-runBC-retry1) + rep2 (runBC) 18:35:53Z + B rep1 (runB) 18:39:52Z (9 file snap-p1, gate CLEAR từng copy), means độc lập chạy 18:40:31Z rc=0 — khớp P1 LIMITS-315 từng số chính.
- **BC rep1 stab10 17,91** (stab15 16,25, stab21 14,98, stab9v 16,38, bal 17,48, none 20,74; validity 15/15; FPS off 7,44 không sạch). **BC rep2 stab10 17,13** (stab15 16,20, stab21 16,74, stab9v 16,69, bal 15,43, none 2,07; validity 15/15; FPS off 24,34 SẠCH tỉ lệ 0,48). INVALID chính stab10 = 0 → pooled n=6.
- **Pooled BC: stab10 17,52 (sd 1,79, khoảng 15,85–21,00, n=6), stab9v 16,54, bal 16,45.** BC−Q = +1,90/+1,00; BC−BB = +0,43/−0,11. **Theo preregister: BC BÁC** (17,52 ≥ 15,62) — trục domain-transform sigmaS60/sigmaR25/iter3 đóng ở dạng này; lệch rep 0,78 ghi nguyên, không chọn rep. **H1 VẪN MỞ; Q vẫn tốt nhất, cách bar 0,62.**

### 4.2 B-315 + tập rep B HỢP chính

- **B-315 rep1 stab10 18,59 TRONG dải 16,69–19,46** (snapshot 18:39:52Z; stab15 15,37, stab21 16,68, stab9v 16,88, bal 18,33, none 1,85, validity 15/15, FPS off 19,56 SẠCH tỉ lệ 0,42; static 2,0369 phía P1).
- Đề xuất CỘNG: **HỢP chính 36 → 37 run/≈18,56 (stab9v ≈17,72)** — parent phán. (Means script pooled thô arm B 18,81 n=120 — không phải HỢP chính.)
- FPS sạch mới: 2 (BC rep2 0,48 + B 0,42; BC rep1 off sập) → đề xuất **47 run/≈0,56** ((45×0,57+0,48+0,42)/47≈0,56); KHÔNG ĐẠT 1,00× không đổi, parent phán pooled chính.

## §5. Headed-parity riêng của P4 — KHÔNG chạy

- Như các đợt trước: P1 đã đo BC rep1+rep2 + B rep1 headed; P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F

- **P4 tự báo 0 F, 0 ứng viên ghi-trong-cửa.** Kit/scripts 17:37Z trước DECODE marker (hiện trước 17:42:06Z); DECODE [trước 17:42:06Z, GO 18:18:12Z] + W1 [18:45:53Z, ≤18:50:44Z] + [18:56:47Z, ~19:01Z] + [19:01:33Z, ≤19:06:22Z] chỉ poll đọc; sau GO mọi ghi (guards/N2a 18:18–18:27Z, tsc 18:27Z, tone 18:29Z, means sửa 18:29/18:40Z, snapshot P1 18:35/18:39Z, means chạy 18:40Z, clock 18:33Z, volkey 18:54Z, kfvol 19:06Z sau BLOCKED 18:56Z, postfix recon 19:07/19:10Z) gate CLEAR 88 marker `|| exit 1` cùng lệnh.

## §7. Recon P2 — bundle Y0EnfW16 (giữ nguyên)

Thước P4 như 314 (RMS trực tiếp WAV thô; P2 v2 lưới ct 10 ms). Pan315 a–d + q1–q7 xong 18:20–18:31Z; tone P4 18:29:20Z rc=0, clock P4 18:33:40Z rc=0.

- **Tone** (`tone315-p4.py`): **0/56 vượt 0,055, max 0,048356 dB** (a, stereo-mp3-steps, pan −0,5, delta +0,048356; n=56 đủ) → **ĐẠT, chuỗi tone đề xuất 4 → 5**. P1 tone a/b riêng ĐẠT 0/28 max 0,049017. VID **0/28 vượt 0,12, max 0,073547** ĐẠT. **Vid head a −0,231, b −0,142, c −0,297, d −0,131 — 0/4**, chuỗi GIỮ 0. SWEEP dropout thực [0,0,0,0].
- **Đồng hồ** (`clock315-p4.py`): **0/44 ≥0,90×** (diff mean +0,045, min −0,037, max +0,134) — parent phán trigger (f)-266 / chuẩn (ii).
- **Volkey** (`volkey315-p4.py` 18:54:50Z rc=0): run1–8 v2 max ngoài cửa đầu P4 = 0,1373/0,1391/0,1470/0,1147/0,1487/0,1519/0,1487/0,1504 → **8/8**; thước P2 max tương ứng 0,148/0,150/0,158/0,125/0,159/0,162/0,159/0,161 cũng 8/8 — hai thước cùng đạt.
- **Kfvol** (`kfvol315-p4.py` 19:06:29Z rc=0, sau BLOCKED trong W1 18:56:55Z): W1' v2 max P4 = 0,0276/0,0282/0,0276/0,0294 → cả 4 đạt 0,0315; P2 W1' v2 max = 0,0240/0,0231/0,0285/0,0272 → cả 4 đạt. Parity max P4 0,0548/0,0434/0,0705/0,0342 / P2 0,0654/0,0540/0,0811/0,0448 vượt cả 4 run và **W1-head spike run1/3 cả hai thước** (P4 v2 run1 −0,153, run3 −0,153; P2 v2 −0,163/−0,164; run2/4 ≈−0,10/−0,11 cả hai thước) — **chuỗi kfvol đề xuất GIỮ 0, parent phán**.
- **Postfix** (file cuối `round315-p2-postfix/measure315pf-ab-results{,-run2..8}.json`, recon 19:10:43Z): cả 8 run 4 case status 0; **8/8 flat==nested md5** (wav `9247185e…`, mp4 `6318429b…`, s-variants `63f9fad3…`/`999499c0…`), start_time flat/nested 0,978/0,978, s 0/0. **Nhưng summary attempt1 run8 BẨN (flat wav `5fc2ecd2…` ≠ nested, start_time flat 0,0) + run1rerun BẨN cùng md5; run8rerun + run1rerun2 sạch thay vào file cuối. Chuỗi postfix P4 nghiêng GIỮ 0 nếu attempt bẩn tính, 0 → 1 nếu rerun thay thế — parent phán.**

## §8. Push #12 — không đổi, chờ user

- Theo (q)-314: 264–314 = 696 batch / 1.596 entry / 1.430 distinct / 1.419 file mới + oversize 6,4 MB + 3 file. P4 chỉ stage file lane mình. KHÔNG push.

## §9. File lane

- Repo: `docs/PHASE9_ROUND315_P4_LIMITS.md` (+ `.done`), `scripts/parity315-run.mjs`, `scripts/parity315-run-test.mjs`, `scripts/playfalse315-run.mjs`, `scripts/playfalse-trigger315.test.ts`. Bản chính `hidden_files/round315-p4/P4_LIMITS.md` (+ `.done`) trùng nội dung.
- Kit `hidden_files/round315-p4/`: parity315-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 9 file BC/B; `scratch/` gate/run-n2a/run-guard/means/tone/volkey/kfvol/clock/postfix/wide/failstop/check-gate + out/log.

## §10. Đề xuất cho parent / T10

1. Arm BC BÁC (pooled n=6 stab10 17,52 ≥ Q 15,62 tới +1,90, stab9v 16,54, INVALID chính 0, lệch rep 0,78) — trục domain-transform sigmaS60/sigmaR25/iter3 đóng ở dạng này; Q tốt nhất, H1 mở cách bar 0,62; cờ false giữ.
2. B-315 18,59 TRONG dải → **HỢP chính đề xuất 36 → 37 run/≈18,56 (stab9v ≈17,72)**; FPS đề xuất 47/≈0,56 (2 sạch mới BC rep2 0,48 + B 0,42).
3. N2a #115 HOLD UNMET 55/56 (3 run + tsc sau DECODE GO 18:18:12Z); boot 54ee29a0 suốt đợt, không reboot phía P4; bundle GIỮ Y0EnfW16 1.863.809 B/`59198dc7`; W1 ba cửa quan sát [18:45:53Z, ≤18:50:44Z] + [18:56:47Z, ~19:01Z] + [19:01:33Z, ≤19:06:22Z]; P4 0 F, nộp trước FREEZE.
4. Recon P2: **tone 0/56 max 0,048356 ĐẠT, chuỗi đề xuất 4 → 5 (P1 tone riêng ĐẠT)**; VID 0/28 max 0,073547, **vid head 0/4 GIỮ 0**; **đồng hồ 0/44 parent phán trigger**; volkey **8/8 hai thước**; **kfvol W1' cả 4 đạt hai thước, parity vượt cả 4, W1-head spike run1/3 — chuỗi đề xuất GIỮ 0**; postfix **file cuối 8/8 sạch sau rerun, attempt1 run8 + run1rerun bẩn — chuỗi nghiêng GIỮ 0, parent phán**.
5. Push #12 giữ nguyên chờ user.
