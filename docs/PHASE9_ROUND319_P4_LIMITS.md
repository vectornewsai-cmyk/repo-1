# PHASE9 ROUND319 P4 LIMITS — N2a #119 / PAIRS (arm BG BÁC pooled 17,37 n=5, INVALID chính 1; B-319 19,38 TRONG dải → đề xuất cộng HỢP chính 37 → 38) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-319-P4-n`. Đợt 319 mở sched 05:35:51Z 17/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z. **P4 nộp TRƯỚC FREEZE.** Neo 318: aggregate 43.518 B / `ee63ef1b`, N2a #118 HOLD UNMET 55/56, arm BF BÁC 18,77, HỢP chính 37 run/≈18,56, FPS pooled 49 run/≈0,55, tone chuỗi 8, postfix chuỗi 0, kfvol chuỗi 0, vid head chuỗi 0, đồng hồ 1/44 trigger kích hoạt. Boot mở đợt `19478f6c-c7d4-4865-a21f-6e2bf09584f2` (uptime -s 05:09:51Z, kiểm 05:37Z, 06:06Z, 06:35Z, 07:05Z — không reboot trong lane). Bundle dist khi đo **GIỮ `index-Y0EnfW16.js` 1.863.809 B / md5 `59198dc7`** (kiểm 05:38Z, 06:35Z, 07:05Z).

**Kết quả chính:** (1) N2a #119 = HOLD UNMET 55/56 cả 3 run chính thức, chỉ fail `N2a-pitch-artifact-440`; đo SAU DECODE GO (guards 05:39Z trước marker, run1–3 06:25:48–06:34:17Z, tsc rc=0 06:34:26–06:35:46Z). (2) **Arm BG (Q + bilateral r2/sigmaS2/sigmaR25, P1 PREREG-319) BÁC theo preregister: pooled OLD stab10 17,37 (n=5, sd 2,18, khoảng 14,86–19,52; rep1 17,71, rep2 16,87, lệch rep 0,84), stab9v 17,06, bal 15,55, INVALID chính stab10 = 1 (rep2 stab10-t1 tracked 6 phía P1), validity 13/15 + 11/15 — pooled ≥ Q 15,62 tới +1,75; Q vẫn tốt nhất, H1 VẪN MỞ.** Khớp P1 LIMITS-319 từng số chính. (3) **B-319 rep1 stab10 19,38 TRONG dải 16,69–19,46** (stab15 17,60, stab21 19,41, stab9v 18,80, bal 16,90, none 13,69, validity 15/15, FPS off 8,56 không sạch tỉ lệ 0,85; static 2,0373 phía P1) → **đề xuất CỘNG: HỢP chính 37 → 38 run (pooled ≈18,58 từ neo làm tròn 18,56, parent tính chính xác), parent phán**. FPS sạch mới: **0** (BG rep1 off 13,19 tỉ lệ 0,37, BG rep2 off 14,33 tỉ lệ 0,34, B off 8,56 — cả ba sập <18) → **pooled GIỮ 49 run/≈0,55**; KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Y0EnfW16: **tone 0/56 vượt, max 0,049496 dB (lần a stereo-wav-steps pan −0,5, n=56 đủ) — ĐẠT, chuỗi tone đề xuất 8 → 9; P1 tone a/b riêng ĐẠT 0/28 max 0,047099**; VID 0/28 max 0,061643 ĐẠT, **vid head thước P4 ngưỡng chuỗi 0,05: 0/4 (a −0,113, b −0,059, c −0,079, d −0,201); thước P2 giới hạn 0,12: 3/4 — chuỗi GIỮ 0 cả hai thước**; **đồng hồ 0/44 ≥0,90×** (diff mean +0,045, min −0,045, max +0,141) — trigger (f)-266 không kích hoạt đợt này, chuỗi chuẩn (ii) đề xuất 0 → 1, parent phán; volkey **8/8** (P4 max 0,1524, P2 max 0,163, hai thước cùng đạt); **kfvol W1' v2 P4 max 0,0295/0,0279/0,0278/0,0279 — cả 4 đạt 0,0315, P2 max 0,0256/0,0295/0,0281/0,0295 cả 4 đạt — hai thước cùng đạt W1'; parity max P4 0,0337/0,0349/0,0338/0,0462 vượt cả 4 run, P2 0,0231/0,0446/0,0232/0,0568 vượt 2/4 run; W1-head v2 P4 +0,0158/−0,1093/+0,0223/−0,1522, P2 +0,0052/−0,1199/+0,0117/−0,1628 (ngưỡng spike 0,4: không spike) — chuỗi kfvol đề xuất GIỮ 0**; postfix **8/8 sạch attempt1 — flat==nested md5 cả 8 run, start_time 0,978/0,978, s 0/0, không rerun — chuỗi postfix đề xuất 0 → 1, parent phán**. (5) **0 F tự báo**: mọi ghi gate 88 marker `|| exit 1`, trong DECODE/W1 P4 chỉ poll đọc (gate chặn 1 lần thử volkey 06:48Z, không ghi). Ứng viên tự khai không-phải-F: lỗi sed copy report N2a (§1) + sửa means AX (§4).

## §0. Kit + gate

- Kit `hidden_files/round319-p4/{scratch,snap-p1}` tạo 05:38:44Z gate CLEAR (88 đường: round319+round318 × t4/p3/p1/p2/t2/t56/t8/t9/p4 + 16 gốc); `gate319.sh` mọi ghi/chạy đo `bash gate319.sh || exit 1` cùng lệnh; N2a/guards watchdog poll 0,2 s kill process-group nếu marker lên. Scripts parity/playfalse/tone/clock/volkey/kfvol/wide/failstop/run-n2a/run-guard 319 ghi 05:38Z trước marker; means-319 sửa tay 06:36:45Z (arm BG theo PREREG-319) + 06:42:15Z (bỏ AX khỏi ARMS — AX không có run trong RUNS, means attempt1 rc=1 KeyError, attempt2 rc=0 06:42:16Z), py_compile ok.
- DECODE quan sát: marker DECODE-MEASURING hiện lúc poll 05:44:04Z (smoke), driver P3 đặt marker 05:47:43Z, **GO 06:17:40Z (driver log), CLEAR quan sát 06:18:43Z, gate CLEAR 06:19:43Z**. Trong cửa P4 chỉ poll đọc, 0 ghi. Guards chạy trước marker 05:39:01–05:39:19Z gate CLEAR.
- W1 quan sát: W1-ACTIVE hiện 06:48:25Z (gate chặn thử volkey, không ghi), CLEAR quan sát 06:52:25Z; hiện lại 06:53:41–06:55:38Z, CLEAR 06:56:33Z; hiện 06:57:38–07:00:29Z, CLEAR 07:01:32Z. P4 0 ghi trong mọi cửa W1, chỉ poll đọc. Verdict yên/W1 thuộc T4/parent.

## §1. N2a #119 — HOLD UNMET 55/56

- Run chính thức (sau sửa lỗi copy, xem dưới): run1 06:25:48–06:28:50Z, run2 06:28:56–06:31:37Z, run3 06:31:37–06:34:17Z — gate CLEAR, watchdog không kích hoạt. Cả 3 **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round319-p4/parity319-report-run{1,2,3}.json` (101.917/101.919/101.919 B); md5 `d71b2e1ec452dc4262affbc25c26e0b8` / `8c022423ec4a4a976d9a5b2fe3dd25de` / `8a3d7d4f242a1660b1d2f48c54f16025`.
- **Ứng viên tự khai (không F):** run-n2a319.sh clone sed hỏng đường copy (`round318-p4/parity209-report.json` → copy report cũ 318, md5 `96bb6778`); hai run đầu 06:19:43–06:25:36Z cũng 55/56 nhưng report bị ghi đè/không lưu đúng — P4 sửa script 06:25:48Z, xóa 2 file copy sai ở round318-p4, chạy lại trọn 3 run chính thức ở trên. Không ghi trong cửa nào.

## §2. Guards

- parity-test **40 PASS** rc=0 (05:39:01–05:39:04Z); playfalse **FIX (A) kiểm chứng** rc=0 (05:39:04–05:39:19Z); wide-rederive **20/20** round206 (−12 maxAM=0,240, max|errSt|=0,030) 05:39:19Z; fail-stop rc=3 đúng kỳ vọng marker giả 05:39:19Z. tsc (`apps/web`, `npx tsc --noEmit`) rc=0 06:34:26–06:35:46Z gate CLEAR + watchdog.

## §3. Yên / W1-319

- W1-ACTIVE quan sát ba khoảng (06:48–06:52Z, 06:53–06:56Z, 06:57–07:01Z, chi tiết §0); gate chặn 1 lần thử ghi volkey 06:48:25Z — không ghi xảy ra; mọi ghi ngoài cửa gate CLEAR 88 marker `|| exit 1` cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm BG / B HỢP / FPS / H1

### 4.1 Arm BG — BÁC theo preregister

- P1 PREREG-319: BG ĐẠT bar nếu pooled ≤15 + INVALID chính ≤1; TỐT HƠN Q nếu pooled <15,62 + stab9v ≤15,54; **BÁC nếu pooled ≥15,62**; pooled rep1+rep2 main-only n=6 kỳ vọng. P4 snapshot BG rep1+rep2 06:36:45Z + B rep1 06:41:54Z (9 file snap-p1, gate CLEAR từng copy), means độc lập chạy rc=0 06:42:16Z (attempt1 rc=1 do AX trong ARMS không có run — sửa bỏ AX, ghi nguyên) — khớp P1 LIMITS-319 từng số chính.
- **BG rep1 stab10 17,71** (stab15 17,04, stab21 15,99, stab9v 16,90, bal 15,95, none 20,74; validity 13/15; FPS off 13,19 sập tỉ lệ 0,37). **BG rep2 stab10 16,87** (n=2, stab10-t1 INVALID tracked 6 phía P1; stab15 18,45, stab21 16,48, stab9v 17,27, bal 15,14, none 1,86; validity 11/15; FPS off 14,33 sập tỉ lệ 0,34). INVALID chính stab10 = 1 → pooled n=5.
- **Pooled BG: stab10 17,37 (sd 2,18, khoảng 14,86–19,52, n=5), stab9v 17,06, bal 15,55.** BG−Q = +1,75/+1,52; BG−BF = −1,40/+0,79. **Theo preregister: BG BÁC** (17,37 ≥ 15,62) — trục bilateral r2/sigmaS2/sigmaR25 đóng ở dạng này; lệch rep 0,84 ghi nguyên, không chọn rep. **H1 VẪN MỞ; Q vẫn tốt nhất, cách bar 0,62.**

### 4.2 B-319 + tập rep B HỢP chính

- **B-319 rep1 stab10 19,38 TRONG dải 16,69–19,46** (snapshot 06:41:54Z; stab15 17,60, stab21 19,41, stab9v 18,80, bal 16,90, none 13,69, validity 15/15, FPS off 8,56 không sạch tỉ lệ 0,85; static 2,0373 phía P1).
- Đề xuất CỘNG: **HỢP chính 37 → 38 run, pooled ≈18,58 (từ neo làm tròn ≈18,56; parent tính chính xác)** — parent phán. (Means script pooled thô arm B 18,99 n=132 — không phải HỢP chính.)
- FPS sạch mới: **0** (BG off 13,19/14,33 + B off 8,56 đều sập) → **pooled GIỮ 49 run/≈0,55**; KHÔNG ĐẠT 1,00× không đổi, parent phán pooled chính.

## §5. Headed-parity riêng của P4 — KHÔNG chạy

- Như các đợt trước: P1 đã đo BG rep1+rep2 + B rep1 headed; P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F

- **P4 tự báo 0 F, 0 ứng viên ghi-trong-cửa.** Kit/scripts 05:38Z + guards 05:39Z trước DECODE marker (quan sát 05:44:04Z); DECODE [05:44:04Z, GO 06:17:40Z] chỉ poll đọc; sau GO mọi ghi (N2a 06:19–06:34Z, tsc 06:34Z, tone/clock 06:35Z, snapshot P1 06:36Z/06:41Z, means sửa/chạy 06:36Z/06:42Z, volkey 06:52Z, kfvol 07:03Z, postfix recon 07:05Z) gate CLEAR 88 marker `|| exit 1` cùng lệnh. W1 ba khoảng quan sát §0/§3 — gate chặn 1 lần thử 06:48:25Z, 0 ghi trong cửa. Ứng viên không-F: lỗi sed copy N2a + means AX (§1/§4).

## §7. Recon P2 — bundle Y0EnfW16 (giữ nguyên)

Thước P4 như 318 (RMS trực tiếp WAV thô; P2 v2 lưới ct 10 ms). Pan319 a–d + q1–q7 xong trước 06:31Z; tone P4 06:35:46Z rc=0, clock P4 06:35:46Z rc=0.

- **Tone** (`tone319-p4.py`): **0/56 vượt 0,055, max 0,049496 dB** (a, stereo-wav-steps, pan −0,5, delta +0,049496; n=56 đủ) → **ĐẠT, chuỗi tone đề xuất 8 → 9**. P1 tone a/b riêng ĐẠT 0/28 max 0,047099. VID **0/28 vượt 0,12, max 0,061643** ĐẠT. **Vid head a −0,113, b −0,059, c −0,079, d −0,201 — thước P4 ngưỡng chuỗi 0,05: 0/4; thước P2 giới hạn 0,12: 3/4**, chuỗi GIỮ 0 cả hai thước. SWEEP dropout thực [0,0,0,0]. Khớp P2 max319-results từng số.
- **Đồng hồ** (`clock319-p4.py`): **0/44 ≥0,90×** (diff mean +0,045, min −0,045, max +0,141) — trigger (f)-266 không kích hoạt đợt này; chuỗi chuẩn (ii) đề xuất 0 → 1, parent phán. Khớp P2 clock319-results từng số.
- **Volkey** (`volkey319-p4.py` 06:52:35Z rc=0, sau W1 CLEAR): run1–8 v2 max ngoài cửa đầu P4 = 0,1392/0,1349/0,1406/0,1415/0,1234/0,1497/0,1524/0,1515 → **8/8**; thước P2 max tương ứng 0,150/0,146/0,151/0,152/0,134/0,160/0,163/0,162 cũng 8/8 — hai thước cùng đạt.
- **Kfvol** (`kfvol319-p4.py` 07:03:38Z rc=0): W1' v2 max P4 = 0,0295/0,0279/0,0278/0,0279 → cả 4 đạt 0,0315; P2 W1' v2 max = 0,0256/0,0295/0,0281/0,0295 → cả 4 đạt. Parity max P4 0,0337/0,0349/0,0338/0,0462 vượt cả 4 run, P2 0,0231/0,0446/0,0232/0,0568 vượt 2/4 run và **W1-head v2 P4 +0,0158/−0,1093/+0,0223/−0,1522, P2 +0,0052/−0,1199/+0,0117/−0,1628 (ngưỡng spike 0,4: không spike; ghi cả hai thước)** — **chuỗi kfvol đề xuất GIỮ 0, parent phán**.
- **Postfix** (file cuối `round319-p2-postfix/measure319pf-ab-results-run{1..8}.json` + `postfix319-summary.txt`, recon 07:05:50Z): cả 8 run 4 case status 0; **8/8 flat==nested md5 attempt1** (wav `9247185e…`, mp4 `6318429b…`, s-variants `63f9fad3…`/`999499c0…`), start_time flat/nested 0,978/0,978, s 0/0, không rerun. **Chuỗi postfix đề xuất 0 → 1 — parent phán.**

## §8. Push #12 — không đổi, chờ user

- Theo (c)-318: 264–318 = 752 batch / 1.716 entry / 1.544 distinct / 1.531 file mới + oversize 6,4 MB + 3 file. P4 chỉ stage file lane mình. KHÔNG push.

## §9. File lane

- Repo: `docs/PHASE9_ROUND319_P4_LIMITS.md` (+ `.done`), `scripts/parity319-run.mjs`, `scripts/parity319-run-test.mjs`, `scripts/playfalse319-run.mjs`, `scripts/playfalse-trigger319.test.ts`. Bản chính `hidden_files/round319-p4/P4_LIMITS.md` (+ `.done`) trùng nội dung.
- Kit `hidden_files/round319-p4/`: parity319-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 9 file BG/B; `scratch/` gate/run-n2a/run-guard/means/tone/volkey/kfvol/clock/postfix/wide/failstop/check-gate + out/log.

## §10. Đề xuất cho parent / T10

1. Arm BG BÁC (pooled n=5 stab10 17,37 ≥ Q 15,62 tới +1,75, stab9v 17,06, INVALID chính 1, lệch rep 0,84) — trục bilateral r2/ss2/sr25 đóng ở dạng này; Q tốt nhất, H1 mở cách bar 0,62; cờ false giữ.
2. B-319 19,38 TRONG dải → **HỢP chính đề xuất 37 → 38 run, pooled ≈18,58**; FPS 0 sạch mới, pooled đề xuất GIỮ 49/≈0,55.
3. N2a #119 HOLD UNMET 55/56 (3 run chính thức + tsc sau DECODE GO 06:17:40Z; ứng viên tự khai lỗi sed copy, chạy lại trọn); boot 19478f6c không reboot; bundle GIỮ Y0EnfW16 1.863.809 B/`59198dc7`; W1 ba khoảng quan sát, gate chặn 1 lần thử, P4 0 F, nộp trước FREEZE.
4. Recon P2: **tone 0/56 max 0,049496 ĐẠT, chuỗi đề xuất 8 → 9 (P1 tone riêng ĐẠT)**; VID 0/28 max 0,061643, **vid head P4 0/4 (ngưỡng 0,05) / P2 3/4 (giới hạn 0,12) GIỮ 0**; **đồng hồ 0/44, trigger không kích hoạt, chuỗi chuẩn (ii) đề xuất 0 → 1**; volkey **8/8 hai thước**; **kfvol W1' cả 4 đạt hai thước, parity vượt P4 4/4 P2 2/4, W1-head ghi cả hai thước — chuỗi đề xuất GIỮ 0**; postfix **8/8 sạch attempt1 — chuỗi đề xuất 0 → 1**.
5. Push #12 giữ nguyên chờ user.
