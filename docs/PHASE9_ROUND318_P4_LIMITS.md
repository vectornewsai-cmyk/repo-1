# PHASE9 ROUND318 P4 LIMITS — N2a #118 / PAIRS (arm BF BÁC pooled 18,77 n=5, INVALID chính 1; B-318 20,65 NGOÀI dải +1,19 → đề xuất HỢP chính GIỮ 37 run/≈18,56) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-318-P4-n`. Đợt 318 mở sched 02:35:51Z 17/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z. **P4 nộp TRƯỚC FREEZE.** Neo 317: aggregate 40.558 B / `dc11947a`, N2a #117 HOLD UNMET 55/56, arm BE BÁC 17,09, HỢP chính 37 run/≈18,56, FPS pooled 47 run/≈0,56, tone chuỗi 7, postfix chuỗi 0 (parent-317), kfvol chuỗi 0, vid head chuỗi 0, đồng hồ 0/44 trigger kích hoạt. Boot mở đợt `96442d6f-563f-4777-9c6f-134b5e2c1318` (uptime -s 02:30:51Z, kiểm 02:37Z, 03:13Z); **reboot giữa đợt sang `06009125-8309-4163-aca1-a1bde15ff1ed` (uptime -s 03:25:24Z, kiểm 03:35Z, 03:52Z — khớp P1-318)**. Bundle dist khi đo **GIỮ `index-Y0EnfW16.js` 1.863.809 B / md5 `59198dc7`** (kiểm 02:37Z, 03:13Z, 03:52Z).

**Kết quả chính:** (1) N2a #118 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440`; đo SAU DECODE GO (guards 02:40–02:41Z trước marker, run1–3 03:13:02–03:16:41Z, tsc rc=0 03:16:50–03:18:41Z). (2) **Arm BF (Q + SLIC superpixel-mean step8/compact20/iter5, P1 PREREG-318) BÁC theo preregister: pooled OLD stab10 18,77 (n=5, sd 2,31, khoảng 16,81–21,91; rep1 18,68, rep2 18,83 n=3, lệch rep 0,15), stab9v 16,27, bal 16,38, INVALID chính stab10 = 1 (rep1 stab10-t1 tracked 7), validity 14/15 + 15/15 — pooled ≥ Q 15,62 tới +3,15; Q vẫn tốt nhất, H1 VẪN MỞ.** Khớp P1 LIMITS-318 từng số chính. (3) **B-318 rep1 stab10 20,65 NGOÀI dải 16,69–19,46, cao hơn trần +1,19** (stab15 11,43, stab21 17,15, stab9v 16,41, bal 19,11, none 2,07, validity 15/15, FPS off 15,38 không sạch tỉ lệ 0,57; static 2,0376 phía P1) → **đề xuất KHÔNG cộng: HỢP chính GIỮ 37 run/≈18,56, parent phán**. FPS sạch mới: **2** (BF rep1 off 22,22 tỉ lệ 0,21, BF rep2 off 31,13 tỉ lệ 0,31; B off 15,38 sập) → đề xuất **pooled 47 → 49 run/≈0,55**; KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Y0EnfW16: **tone 0/56 vượt, max 0,049361 dB (lần c stereo-mp3-steps pan −0,5, n=56 đủ) — ĐẠT, chuỗi tone đề xuất 7 → 8; P1 tone a/b riêng ĐẠT 0/28 max 0,045630**; VID 0/28 max 0,071855 ĐẠT, **vid head thước P4 ngưỡng chuỗi 0,05: 2/4 (a −0,150, b −0,013, c +0,021, d −0,133); thước P2 giới hạn 0,12: 2/4 — chuỗi GIỮ 0 cả hai thước**; **đồng hồ 1/44 ≥0,90×** (q7 vid 0,91×; diff mean +0,030, min −0,040, max +0,084) — parent phán trigger (f)-266/chuẩn (ii); volkey **8/8** (P4 max 0,1525, P2 max 0,163, hai thước cùng đạt); **kfvol W1' v2 P4 max 0,0284/0,0310/0,0266/0,0285 — cả 4 đạt 0,0315, P2 max 0,0292/0,0270/0,0282/0,0251 cả 4 đạt — hai thước cùng đạt W1'; parity max P4 0,0353/0,0537/0,0470/0,0751 vượt cả 4 run, P2 0,0362/0,0643/0,0576/0,0856 vượt cả 4; W1-head v2 P4 −0,0590/−0,1574/−0,0946/−0,1538, P2 −0,0696/−0,1680/−0,1052/−0,1644 (P2 ngưỡng spike 0,4: không spike) — chuỗi kfvol đề xuất GIỮ 0**; postfix **file cuối 8/8 sạch sau rerun — flat==nested md5 cả 8 run, start_time 0,978/0,978, s 0/0; attempt1 run2/run3/run5 bẩn nested + run7 bẩn flat (md5 bẩn `5fc2ecd2`/`af1e35a4`, start_time phía bẩn 0) — chuỗi postfix đề xuất GIỮ 0 theo tiền lệ parent-315/316/317 attempt bẩn tính, parent phán**. (5) **0 F tự báo**: mọi ghi gate 88 marker `|| exit 1`, trong DECODE P4 chỉ poll đọc.

## §0. Kit + gate

- Kit `hidden_files/round318-p4/{scratch,snap-p1}` tạo 02:38:06Z gate CLEAR (88 đường: round318+round317 × t4/p3/p1/p2/t2/t56/t8/t9/p4 + 16 gốc); `gate318.sh` mọi ghi/chạy đo `bash gate318.sh || exit 1` cùng lệnh; N2a/guards watchdog poll 0,2 s kill process-group nếu marker lên. Scripts parity/playfalse/tone/clock/volkey/kfvol/wide/failstop/run-n2a/run-guard 318 ghi 02:38Z trước marker; means-318 sửa tay 03:19:18Z (arm BF theo PREREG-318) + 03:21:58Z (tuple snap 318), py_compile ok, means chạy rc=0 03:32:22Z.
- DECODE quan sát: marker DECODE-MEASURING hiện lúc poll 02:41:46Z (smoke), CLEAR quan sát 02:45:01Z, marker lên lại quan sát 02:45:16Z (driver), **GO quan sát 03:12:57Z, gate CLEAR 03:13:02Z**. Trong cửa P4 chỉ poll đọc, 0 ghi, đúng brief chờ GO trước đo nặng. Guards chạy trước marker 02:40:58–02:41:30Z gate CLEAR.
- W1: marker chưa quan sát tới lúc P4 nộp (gate chưa từng chặn P4); P4 0 ghi trong DECODE, chỉ poll đọc. Verdict yên/W1 thuộc T4/parent.

## §1. N2a #118 — HOLD UNMET 55/56

- Run1 03:13:02–03:13:36Z, run2 03:13:40–03:14:49Z, run3 03:14:49–03:16:41Z — gate CLEAR, watchdog không kích hoạt. Cả 3 **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round318-p4/parity318-report-run{1,2,3}.json` (101.917/101.918/101.919 B); md5 `87ca485e88e759302606ccec53592281` / `68e2aea0a2882f5f3da439a02ae75dea` / `96bb677838b2b539de88c511b288e675`.

## §2. Guards

- parity-test **40 PASS** rc=0 (02:40:58–02:41:05Z); playfalse **FIX (A) kiểm chứng** rc=0 (02:41:10–02:41:24Z); wide-rederive **20/20** round206 (−12 maxAM=0,240, max|errSt|=0,030) 02:41:24–02:41:25Z; fail-stop rc=3 đúng kỳ vọng marker giả 02:41:30Z (check-gate318.sh viết mới thật). tsc (`apps/web`, `npx tsc --noEmit`) rc=0 03:16:50–03:18:41Z gate CLEAR + watchdog.

## §3. Yên / W1-318

- Marker W1 chưa quan sát phía P4 tới lúc nộp; 0 ghi của P4 trong DECODE, mọi ghi ngoài cửa gate CLEAR 88 marker `|| exit 1` cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm BF / B HỢP / FPS / H1

### 4.1 Arm BF — BÁC theo preregister

- P1 PREREG-318: BF ĐẠT bar nếu pooled ≤15 + INVALID chính ≤1; TỐT HƠN Q nếu pooled <15,62 + stab9v ≤15,54; **BÁC nếu pooled ≥15,62**; pooled rep1+rep2 main-only n=6 kỳ vọng. P4 snapshot BF rep1 03:21:58Z + rep2 03:26:02Z + B rep1 03:32:21Z (9 file snap-p1, gate CLEAR từng copy), means độc lập chạy 03:32:22Z rc=0 — khớp P1 LIMITS-318 từng số chính.
- **BF rep1 stab10 18,68** (n=2, stab10-t1 INVALID tracked 7; stab15 15,32, stab21 15,17, stab9v 16,10, bal 17,33, none 16,81; validity 14/15; FPS off 22,22 sạch tỉ lệ 0,21). **BF rep2 stab10 18,83** (stab15 15,58, stab21 14,83, stab9v 16,42, bal 15,44, none 1,85; validity 15/15; FPS off 31,13 sạch tỉ lệ 0,31). INVALID chính stab10 = 1 → pooled n=5.
- **Pooled BF: stab10 18,77 (sd 2,31, khoảng 16,81–21,91, n=5), stab9v 16,27, bal 16,38.** BF−Q = +3,15/+0,73; BF−BE = +1,68/−0,96. **Theo preregister: BF BÁC** (18,77 ≥ 15,62) — trục SLIC superpixel-mean step8/compact20/iter5 đóng ở dạng này; lệch rep 0,15 ghi nguyên, không chọn rep. **H1 VẪN MỞ; Q vẫn tốt nhất, cách bar 0,62.** Reboot 03:25:24Z giữa BF rep2/B theo P1 (BF rep2 log hoàn chỉnh exit 0 03:25:31Z, B chạy lại trọn) — ghi nguyên, parent phán tính hợp lệ.

### 4.2 B-318 + tập rep B HỢP chính

- **B-318 rep1 stab10 20,65 NGOÀI dải 16,69–19,46, cao hơn trần +1,19** (snapshot 03:32:21Z; stab15 11,43, stab21 17,15, stab9v 16,41, bal 19,11, none 2,07, validity 15/15, FPS off 15,38 không sạch tỉ lệ 0,57; static 2,0376 phía P1).
- Đề xuất KHÔNG cộng: **HỢP chính GIỮ 37 run/≈18,56 (stab9v ≈17,72)** — parent phán. (Means script pooled thô arm B 18,98 n=129 — không phải HỢP chính.)
- FPS sạch mới: **2** (BF rep1 off 22,22 tỉ lệ 0,21 + BF rep2 off 31,13 tỉ lệ 0,31; B off 15,38 sập) → đề xuất **pooled 49 run/≈0,55**; KHÔNG ĐẠT 1,00× không đổi, parent phán pooled chính.

## §5. Headed-parity riêng của P4 — KHÔNG chạy

- Như các đợt trước: P1 đã đo BF rep1+rep2 + B rep1 headed; P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F

- **P4 tự báo 0 F, 0 ứng viên ghi-trong-cửa.** Kit/scripts 02:38Z + guards 02:40–02:41Z trước DECODE marker (quan sát 02:41:46Z); DECODE [02:41:46Z, GO quan sát 03:12:57Z] chỉ poll đọc; sau GO mọi ghi (N2a 03:13–03:16Z, tsc 03:16Z, means sửa 03:19Z/03:21Z, snapshot P1 03:21Z/03:26Z/03:32Z, means chạy 03:32Z, tone/clock 03:25Z, volkey 03:45Z, kfvol 03:46Z, postfix recon 03:51Z) gate CLEAR 88 marker `|| exit 1` cùng lệnh. W1 marker chưa quan sát tới lúc P4 nộp (gate chưa từng chặn P4).

## §7. Recon P2 — bundle Y0EnfW16 (giữ nguyên)

Thước P4 như 317 (RMS trực tiếp WAV thô; P2 v2 lưới ct 10 ms). Pan318 a–d + q1–q7 xong trước 03:25Z; tone P4 03:25:19Z rc=0, clock P4 03:25:20Z rc=0.

- **Tone** (`tone318-p4.py`): **0/56 vượt 0,055, max 0,049361 dB** (c, stereo-mp3-steps, pan −0,5, delta +0,049361; n=56 đủ) → **ĐẠT, chuỗi tone đề xuất 7 → 8**. P1 tone a/b riêng ĐẠT 0/28 max 0,045630. VID **0/28 vượt 0,12, max 0,071855** ĐẠT. **Vid head a −0,150, b −0,013, c +0,021, d −0,133 — thước P4 ngưỡng chuỗi 0,05: 2/4; thước P2 giới hạn 0,12: 2/4**, chuỗi GIỮ 0 cả hai thước. SWEEP dropout thực [0,0,0,0]. Khớp P2 max318-results từng số.
- **Đồng hồ** (`clock318-p4.py`): **1/44 ≥0,90×** (q7 vid-mp4-steps-long 0,9089×; diff mean +0,030, min −0,040, max +0,084) — parent phán trigger (f)-266 / chuẩn (ii). Khớp P2 clock318-results từng số.
- **Volkey** (`volkey318-p4.py` 03:45:00Z rc=0): run1–8 v2 max ngoài cửa đầu P4 = 0,1291/0,1467/0,1504/0,1510/0,1518/0,1525/0,1476/0,1495 → **8/8**; thước P2 max tương ứng 0,140/0,157/0,161/0,162/0,162/0,163/0,158/0,160 cũng 8/8 — hai thước cùng đạt.
- **Kfvol** (`kfvol318-p4.py` 03:46:23Z rc=0): W1' v2 max P4 = 0,0284/0,0310/0,0266/0,0285 → cả 4 đạt 0,0315; P2 W1' v2 max = 0,0292/0,0270/0,0282/0,0251 → cả 4 đạt. Parity max P4 0,0353/0,0537/0,0470/0,0751 vượt cả 4 run, P2 0,0362/0,0643/0,0576/0,0856 vượt cả 4 run và **W1-head v2 P4 −0,0590/−0,1574/−0,0946/−0,1538, P2 −0,0696/−0,1680/−0,1052/−0,1644 (P2 ngưỡng spike 0,4: không spike; ghi cả hai thước)** — **chuỗi kfvol đề xuất GIỮ 0, parent phán**.
- **Postfix** (file cuối `round318-p2-postfix/measure318pf-ab-results-run{1..8}.json`, recon 03:51:32Z): cả 8 run cuối 4 case status 0; **8/8 flat==nested md5** (wav `9247185e…`, mp4 `6318429b…`, s-variants `63f9fad3…`/`999499c0…`), start_time flat/nested 0,978/0,978, s 0/0. **Attempt1 run2/run3/run5 bẩn nested + run7 bẩn flat (md5 bẩn wav `5fc2ecd2…`/mp4 `af1e35a4…`, start_time phía bẩn 0, phía sạch 0,978), rerun cả bốn sạch. Chuỗi postfix đề xuất GIỮ 0 theo tiền lệ parent-315/316/317 attempt bẩn tính — parent phán.**

## §8. Push #12 — không đổi, chờ user

- Theo (q)-317: 264–317 = 738 batch / 1.686 entry / 1.516 distinct / 1.503 file mới + oversize 6,4 MB + 3 file. P4 chỉ stage file lane mình. KHÔNG push.

## §9. File lane

- Repo: `docs/PHASE9_ROUND318_P4_LIMITS.md` (+ `.done`), `scripts/parity318-run.mjs`, `scripts/parity318-run-test.mjs`, `scripts/playfalse318-run.mjs`, `scripts/playfalse-trigger318.test.ts`. Bản chính `hidden_files/round318-p4/P4_LIMITS.md` (+ `.done`) trùng nội dung.
- Kit `hidden_files/round318-p4/`: parity318-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 9 file BF/B; `scratch/` gate/run-n2a/run-guard/means/tone/volkey/kfvol/clock/postfix/wide/failstop/check-gate + out/log.

## §10. Đề xuất cho parent / T10

1. Arm BF BÁC (pooled n=5 stab10 18,77 ≥ Q 15,62 tới +3,15, stab9v 16,27, INVALID chính 1, lệch rep 0,15) — trục SLIC superpixel-mean đóng ở dạng này; Q tốt nhất, H1 mở cách bar 0,62; cờ false giữ.
2. B-318 20,65 NGOÀI dải +1,19 → **HỢP chính đề xuất GIỮ 37 run/≈18,56 (stab9v ≈17,72)**; FPS đề xuất 49/≈0,55 (2 sạch mới tỉ lệ 0,21/0,31).
3. N2a #118 HOLD UNMET 55/56 (3 run + tsc sau DECODE GO quan sát 03:12:57Z); boot 96442d6f → reboot giữa đợt 06009125 uptime -s 03:25:24Z; bundle GIỮ Y0EnfW16 1.863.809 B/`59198dc7`; W1 marker chưa quan sát tới lúc P4 nộp; P4 0 F, nộp trước FREEZE.
4. Recon P2: **tone 0/56 max 0,049361 ĐẠT, chuỗi đề xuất 7 → 8 (P1 tone riêng ĐẠT)**; VID 0/28 max 0,071855, **vid head P4 2/4 (ngưỡng 0,05) / P2 2/4 (giới hạn 0,12) GIỮ 0**; **đồng hồ 1/44 parent phán trigger**; volkey **8/8 hai thước**; **kfvol W1' cả 4 đạt hai thước, parity vượt P4 4/4 P2 4/4, W1-head ghi cả hai thước — chuỗi đề xuất GIỮ 0**; postfix **file cuối 8/8 sạch sau rerun, attempt1 run2/run3/run5/run7 bẩn — chuỗi đề xuất GIỮ 0**.
5. Push #12 giữ nguyên chờ user.
