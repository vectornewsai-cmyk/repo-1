# PHASE9 ROUND317 P4 LIMITS — N2a #117 / PAIRS (arm BE BÁC pooled 17,09 n=5, INVALID chính 1; B-317 19,49 NGOÀI dải sát trần +0,03 → đề xuất HỢP chính GIỮ 37 run/≈18,56) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-317-P4-n`. Đợt 317 mở sched 23:35:51Z 16/12/2026; FREEZE 01:35Z 17/12; hạn cứng 02:35Z. **P4 nộp TRƯỚC FREEZE.** Neo 316: aggregate 40.612 B / `a07c71a0`, N2a #116 HOLD UNMET 55/56, arm BD BÁC 16,79, HỢP chính 37 run/≈18,56, FPS pooled 47 run/≈0,56, tone chuỗi 6, postfix chuỗi 0 (parent-316), kfvol chuỗi 0, vid head chuỗi 0. Boot suốt đợt `0fda70d7-4802-487c-bba8-96b691f10c86` (uptime -s 23:34:48Z, kiểm 23:37Z, 00:22Z, 01:08Z; không reboot quan sát). Bundle dist khi đo **GIỮ `index-Y0EnfW16.js` 1.863.809 B / md5 `59198dc7`** (kiểm 23:37Z, 00:22Z, 01:08Z).

**Kết quả chính:** (1) N2a #117 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440`; đo SAU DECODE GO (guards 00:22:48–00:23:22Z, run1–3 00:23:39–00:35:19Z, tsc rc=0 00:35:55–00:39:03Z). (2) **Arm BE (Q + shock filter Osher–Rudin dt0,1 iter5, P1 PREREG-317) BÁC theo preregister: pooled OLD stab10 17,09 (n=5, sd 0,26, khoảng 16,72–17,33; rep1 17,17, rep2 16,98 n=2, lệch rep 0,19), stab9v 17,22, bal 17,58, INVALID chính stab10 = 1 (rep2 stab10-t1), validity 14/15 + 12/15 — pooled ≥ Q 15,62 tới +1,47; Q vẫn tốt nhất, H1 VẪN MỞ.** Khớp P1 LIMITS-317 từng số chính. (3) **B-317 rep1 stab10 19,49 NGOÀI dải 16,69–19,46 sát trần +0,03** (stab15 13,97, stab21 17,19, stab9v 16,89, bal 17,33, none 13,69, validity 15/15, FPS off 14,38 không sạch; static 2,0375 phía P1) → **đề xuất KHÔNG cộng: HỢP chính GIỮ 37 run/≈18,56, parent phán**. FPS sạch mới: **0** (BE rep1 off 7,82 sập tỉ lệ 0,38, BE rep2 off 7,32 sập 0,45, B off 14,38 sập 0,78) → đề xuất **GIỮ 47 run/≈0,56**; KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Y0EnfW16: **tone 0/56 vượt, max 0,049116 dB (lần c stereo-mp3-steps pan −0,5, n=56 đủ) — ĐẠT, chuỗi tone đề xuất 6 → 7; P1 tone a/b riêng ĐẠT 0/28 max 0,047175**; VID 0/28 max 0,073695 ĐẠT, **vid head thước P4 ngưỡng chuỗi 0,05: 1/4 (a −0,139, b −0,261, c +0,019, d −0,060); thước P2 giới hạn 0,12: 2/4 — chuỗi GIỮ 0 cả hai thước**; **đồng hồ 0/44 ≥0,90×** (diff mean +0,042, min −0,020, max +0,139) — parent phán trigger (f)-266/chuẩn (ii); volkey **8/8** (P4 max 0,1533, P2 max 0,164, hai thước cùng đạt); **kfvol W1' v2 P4 max 0,0292/0,0284/0,0262/0,0282 — cả 4 đạt 0,0315, P2 max 0,0259/0,0232/0,0273/0,0227 cả 4 đạt — hai thước cùng đạt W1'; parity max P4 0,0343/0,0385/0,0672/0,0349 vượt cả 4 run, P2 0,0356/0,0491/0,0778/0,0243 vượt 3/4; W1-head v2 P4 −0,0615/−0,0613/−0,1527/−0,0028, P2 −0,0721/−0,0719/−0,1633/−0,0133 (P2 ngưỡng spike 0,4: không spike) — chuỗi kfvol đề xuất GIỮ 0**; postfix **file cuối 8/8 sạch sau rerun — flat==nested md5 cả 8 run, start_time 0,978/0,978, s 0/0; attempt1 run6 bẩn flat + run8 bẩn nested (md5 bẩn `5fc2ecd2`/`af1e35a4`, start_time phía bẩn 0) — chuỗi postfix đề xuất GIỮ 0 theo tiền lệ parent-315/316 attempt bẩn tính, parent phán**. (5) **0 F tự báo**: mọi ghi gate 88 marker `|| exit 1`, trong DECODE P4 chỉ poll đọc.

## §0. Kit + gate

- Kit `hidden_files/round317-p4/{scratch,snap-p1}` tạo 23:38:12Z gate CLEAR (88 đường: round317+round316 × t4/p3/p1/p2/t2/t56/t8/t9/p4 + 16 gốc); `gate317.sh` mọi ghi/chạy đo `bash gate317.sh || exit 1` cùng lệnh; N2a/guards watchdog poll 0,2 s kill process-group nếu marker lên. Scripts parity/playfalse/tone/clock/volkey/kfvol/wide/failstop/run-n2a/run-guard 317 ghi 23:38Z trước marker; means-317 sửa tay 00:51:03Z (arm BE theo PREREG-317), py_compile ok, means chạy rc=0 00:58:54–00:59:00Z.
- DECODE quan sát: marker DECODE-MEASURING hiện 23:44:39Z (smoke), CLEAR 23:48:40Z, driver-317 đặt lại marker 23:48:44Z (quan sát 23:49:01Z), **GO driver-317.log 00:22:08Z, gate CLEAR quan sát 00:22:22Z**. Trong cửa P4 chỉ poll đọc, 0 ghi, đúng brief chờ GO trước đo nặng.
- W1: marker chưa quan sát tới lúc P4 nộp (poll 20 s tới 01:21Z, gate chưa từng chặn P4); P4 0 ghi trong DECODE, chỉ poll đọc. Verdict yên/W1 thuộc T4/parent.

## §1. N2a #117 — HOLD UNMET 55/56

- Run1 00:23:39–00:27:50Z, run2 00:28:03–00:31:31Z, run3 00:31:38–00:35:19Z — gate CLEAR, watchdog không kích hoạt. Cả 3 **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round317-p4/parity317-report-run{1,2,3}.json` (101.920/101.918/101.918 B); md5 `8edc8e298741fabb5d1ac293f7e857ed` / `c9dbb77d11bd4aa780a33b076b7498a8` / `1e57482b4955db97aeaef2920048968d`.

## §2. Guards

- parity-test **40 PASS** rc=0 (00:22:48–00:22:56Z); playfalse **FIX (A) kiểm chứng** rc=0 (00:22:56–00:23:12Z); wide-rederive **20/20** round206 (−12 maxAM=0,240, max|errSt|=0,030) 00:23:20–00:23:21Z; fail-stop rc=3 đúng kỳ vọng marker giả 00:23:22Z (check-gate317.sh viết mới thật). tsc (`apps/web`, `npx tsc --noEmit`) rc=0 00:35:55–00:39:03Z gate CLEAR + watchdog.

## §3. Yên / W1-317

- Marker W1 chưa quan sát phía P4 tới lúc nộp (poll tới 01:21Z); 0 ghi của P4 trong DECODE, mọi ghi ngoài cửa gate CLEAR 88 marker `|| exit 1` cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm BE / B HỢP / FPS / H1

### 4.1 Arm BE — BÁC theo preregister

- P1 PREREG-317: BE ĐẠT bar nếu pooled ≤15 + INVALID chính ≤1; TỐT HƠN Q nếu pooled <15,62 + stab9v ≤15,54; **BÁC nếu pooled ≥15,62**; pooled rep1+rep2 main-only n=6 kỳ vọng. P4 snapshot BE rep1 (headed-parity-runBE-retry1) + rep2 (runBE) + B rep1 (runB) 00:58:46Z (9 file snap-p1, gate CLEAR từng copy), means độc lập chạy 00:58:54Z rc=0 — khớp P1 LIMITS-317 từng số chính.
- **BE rep1 stab10 17,17** (stab15 18,09, stab21 17,93, stab9v 17,73, bal 18,71, none 13,59; validity 14/15; FPS off 7,82 không sạch tỉ lệ 0,38). **BE rep2 stab10 16,98** (n=2, stab10-t1 INVALID; stab15 18,47, stab21 15,03, stab9v 16,57, bal 16,45, none 1,79; validity 12/15; FPS off 7,32 không sạch tỉ lệ 0,45). INVALID chính stab10 = 1 → pooled n=5.
- **Pooled BE: stab10 17,09 (sd 0,26, khoảng 16,72–17,33, n=5), stab9v 17,22, bal 17,58.** BE−Q = +1,47/+1,68; BE−BD = +0,31/−0,21. **Theo preregister: BE BÁC** (17,09 ≥ 15,62) — trục shock filter Osher–Rudin dt0,1/iter5 đóng ở dạng này; lệch rep 0,19 ghi nguyên, không chọn rep. **H1 VẪN MỞ; Q vẫn tốt nhất, cách bar 0,62.**

### 4.2 B-317 + tập rep B HỢP chính

- **B-317 rep1 stab10 19,49 NGOÀI dải 16,69–19,46 sát trần +0,03** (snapshot 00:58:46Z; stab15 13,97, stab21 17,19, stab9v 16,89, bal 17,33, none 13,69, validity 15/15, FPS off 14,38 không sạch tỉ lệ 0,78; static 2,0375 phía P1).
- Đề xuất KHÔNG cộng: **HỢP chính GIỮ 37 run/≈18,56 (stab9v ≈17,72)** — parent phán. (Means script pooled thô arm B 18,94 n=126 — không phải HỢP chính.)
- FPS sạch mới: **0** (BE rep1 off 7,82 + BE rep2 off 7,32 + B off 14,38 đều <18/sập) → đề xuất **GIỮ 47 run/≈0,56**; KHÔNG ĐẠT 1,00× không đổi, parent phán pooled chính.

## §5. Headed-parity riêng của P4 — KHÔNG chạy

- Như các đợt trước: P1 đã đo BE rep1+rep2 + B rep1 headed; P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F

- **P4 tự báo 0 F, 0 ứng viên ghi-trong-cửa.** Kit/scripts 23:38Z trước DECODE marker (hiện 23:44:39Z); DECODE [23:44:39Z, GO 00:22:08Z] chỉ poll đọc; sau GO mọi ghi (guards/N2a 00:22–00:35Z, tsc 00:35Z, tone/clock 00:41Z, means sửa 00:51Z, snapshot P1 00:58Z, means chạy 00:58Z, volkey 00:59Z, kfvol 01:01Z, postfix recon 01:05Z + 01:08Z) gate CLEAR 88 marker `|| exit 1` cùng lệnh. W1 marker chưa quan sát tới lúc P4 nộp (poll 20 s tới 01:21Z, gate chưa từng chặn P4).

## §7. Recon P2 — bundle Y0EnfW16 (giữ nguyên)

Thước P4 như 316 (RMS trực tiếp WAV thô; P2 v2 lưới ct 10 ms). Pan317 a–d + q1–q7 xong trước 00:41Z; tone P4 00:41:44Z rc=0, clock P4 00:41:45Z rc=0.

- **Tone** (`tone317-p4.py`): **0/56 vượt 0,055, max 0,049116 dB** (c, stereo-mp3-steps, pan −0,5, delta +0,049116; n=56 đủ) → **ĐẠT, chuỗi tone đề xuất 6 → 7**. P1 tone a/b riêng ĐẠT 0/28 max 0,047175. VID **0/28 vượt 0,12, max 0,073695** ĐẠT. **Vid head a −0,139, b −0,261, c +0,019, d −0,060 — thước P4 ngưỡng chuỗi 0,05: 1/4; thước P2 giới hạn 0,12: 2/4**, chuỗi GIỮ 0 cả hai thước. SWEEP dropout thực [0,0,0,0]. Khớp P2 max317-results từng số.
- **Đồng hồ** (`clock317-p4.py`): **0/44 ≥0,90×** (diff mean +0,042, min −0,020, max +0,139) — parent phán trigger (f)-266 / chuẩn (ii). Khớp P2 clock317-results từng số.
- **Volkey** (`volkey317-p4.py` 00:59:45Z rc=0): run1–8 v2 max ngoài cửa đầu P4 = 0,1518/0,1431/0,1311/0,1408/0,1463/0,1492/0,1533/0,1514 → **8/8**; thước P2 max tương ứng 0,162/0,154/0,142/0,151/0,157/0,160/0,164/0,162 cũng 8/8 — hai thước cùng đạt.
- **Kfvol** (`kfvol317-p4.py` 01:01:51Z rc=0): W1' v2 max P4 = 0,0292/0,0284/0,0262/0,0282 → cả 4 đạt 0,0315; P2 W1' v2 max = 0,0259/0,0232/0,0273/0,0227 → cả 4 đạt. Parity max P4 0,0343/0,0385/0,0672/0,0349 vượt cả 4 run, P2 0,0356/0,0491/0,0778/0,0243 vượt 3/4 run và **W1-head v2 P4 −0,0615/−0,0613/−0,1527/−0,0028, P2 −0,0721/−0,0719/−0,1633/−0,0133 (P2 ngưỡng spike 0,4: không spike; ghi cả hai thước)** — **chuỗi kfvol đề xuất GIỮ 0, parent phán**.
- **Postfix** (file cuối `round317-p2-postfix/measure317pf-ab-results-run{1..8}.json` + `postfix317-summary.txt`, recon 01:05:21Z + 01:08:39Z): cả 8 run cuối 4 case status 0; **8/8 flat==nested md5** (wav `9247185e…`, mp4 `6318429b…`, s-variants `63f9fad3…`/`999499c0…`), start_time flat/nested 0,978/0,978, s 0/0. **Attempt1 run6 bẩn flat + run8 bẩn nested (md5 bẩn wav `5fc2ecd2…`/mp4 `af1e35a4…`, start_time phía bẩn 0, phía sạch 0,978), rerun cả hai sạch. Chuỗi postfix đề xuất GIỮ 0 theo tiền lệ parent-315/316 attempt bẩn tính — parent phán.**

## §8. Push #12 — không đổi, chờ user

- Theo (q)-316: 264–316 = 724 batch / 1.656 entry / 1.486 distinct / 1.475 file mới + oversize 6,4 MB + 3 file. P4 chỉ stage file lane mình. KHÔNG push.

## §9. File lane

- Repo: `docs/PHASE9_ROUND317_P4_LIMITS.md` (+ `.done`), `scripts/parity317-run.mjs`, `scripts/parity317-run-test.mjs`, `scripts/playfalse317-run.mjs`, `scripts/playfalse-trigger317.test.ts`. Bản chính `hidden_files/round317-p4/P4_LIMITS.md` (+ `.done`) trùng nội dung.
- Kit `hidden_files/round317-p4/`: parity317-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 9 file BE/B; `scratch/` gate/run-n2a/run-guard/means/tone/volkey/kfvol/clock/postfix/wide/failstop/check-gate + out/log.

## §10. Đề xuất cho parent / T10

1. Arm BE BÁC (pooled n=5 stab10 17,09 ≥ Q 15,62 tới +1,47, stab9v 17,22, INVALID chính 1, lệch rep 0,19) — trục shock filter đóng ở dạng này; Q tốt nhất, H1 mở cách bar 0,62; cờ false giữ.
2. B-317 19,49 NGOÀI dải sát trần +0,03 → **HỢP chính đề xuất GIỮ 37 run/≈18,56 (stab9v ≈17,72)**; FPS đề xuất GIỮ 47/≈0,56 (0 sạch mới).
3. N2a #117 HOLD UNMET 55/56 (3 run + tsc sau DECODE GO 00:22:08Z); boot 0fda70d7 suốt đợt; bundle GIỮ Y0EnfW16 1.863.809 B/`59198dc7`; W1 marker chưa quan sát tới lúc P4 nộp (poll tới 01:21Z); P4 0 F, nộp trước FREEZE.
4. Recon P2: **tone 0/56 max 0,049116 ĐẠT, chuỗi đề xuất 6 → 7 (P1 tone riêng ĐẠT)**; VID 0/28 max 0,073695, **vid head P4 1/4 (ngưỡng 0,05) / P2 2/4 (giới hạn 0,12) GIỮ 0**; **đồng hồ 0/44 parent phán trigger**; volkey **8/8 hai thước**; **kfvol W1' cả 4 đạt hai thước, parity vượt P4 4/4 P2 3/4, W1-head ghi cả hai thước — chuỗi đề xuất GIỮ 0**; postfix **file cuối 8/8 sạch sau rerun, attempt1 run6/run8 bẩn — chuỗi đề xuất GIỮ 0**.
5. Push #12 giữ nguyên chờ user.
