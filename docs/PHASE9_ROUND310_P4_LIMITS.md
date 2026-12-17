# PHASE9 ROUND310 P4 LIMITS — N2a #110 / PAIRS (arm AX BÁC pooled 17,21 n=3, INVALID chính 3; B-310 20,58 NGOÀI dải → HỢP chính GIỮ 34 run/≈18,59) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-310-P4-n`. Đợt 310 mở sched 02:35:51Z 16/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z. **P4 nộp TRƯỚC FREEZE.** Neo: aggregate 309 `docs/PHASE9_ROUND309_LIMITS.md` §14.2(i)(j)(q) + §10 P4-309 và `docs/PHASE9_ROUND309_P4_LIMITS.md`. Boot đầu lane 11f004e3-7921-444b-8888-b805e0310888 uptime -s 01:53:24Z, **không đổi suốt lane** (kiểm 02:36Z, 03:14Z, 03:37Z, 04:16Z). Bundle vẫn `index-Dv4FYc5Y.js` 1.863.604 B / md5 `42d07fbf` (kiểm 02:41Z; mtime dist 02:38Z do rebuild cùng nội dung).

**Kết quả chính:** (1) N2a #110 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440`; đo TRƯỚC DECODE marker (02:38–02:41Z, gate CLEAR, watchdog không kích hoạt). (2) **Arm AX (Q + CLAHE tile 16×12 clip 2,0, P1 PREREG-310) BÁC theo preregister: pooled OLD stab10 17,21 (n=3, sd 1,11, khoảng 16,18–18,39; rep1 stab10 cả 3 INVALID, rep2 17,21), stab9v 16,71, bal 16,00, INVALID chính 3 — pooled ≥ Q 15,62 tới +1,59 và INVALID >1; Q vẫn tốt nhất, H1 VẪN MỞ.** Khớp P1 means310 từng số. (3) **B-310 rep1 stab10 20,58 NGOÀI dải 16,69–19,46** (stab15 17,07, stab21 18,08, stab9v 18,58, bal 22,67, validity 15/15, FPS off 9,34 không sạch) → **đề xuất KHÔNG cộng, HỢP chính GIỮ 34 run, stab10 pooled ≈18,59, stab9v ≈17,79** (parent phán). FPS: AX rep1 off 1,25 / rep2 off 11,21 / B-310 off 9,34 — 0 run sạch mới → script P4 **39 run/0,56 GIỮ**; KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Dv4FYc5Y: **tone 1/50 vượt, max 0,719292 dB (lần a stereo-mp3-steps pan −0,5, loop-wrap=1, n=50<56) — KHÔNG ĐẠT theo thước P4/P2-max310 khớp từng số, chuỗi tone 14 đề xuất parent phán (P4 nghiêng 14→0); P1 tone a/b riêng ĐẠT 0/28 max 0,047765**; VID 0/28 max 0,078151 ĐẠT, **vid head 2/4** (a −0,011, c −0,025 đạt; b −0,197, d −0,228 vượt) — chuỗi GIỮ 0; **đồng hồ 2/44 ≥0,90×** (diff mean +0,047, min −0,449, max +0,170) — parent phán trigger (f)-266; volkey **8/8** (P4 max 0,1524, P2 max 0,163, hai thước cùng đạt); **kfvol W1' v2 P4 max 0,0284/0,0292/0,0290/0,0284 cả 4 ≤0,0315, P2 max 0,0288/0,0232/0,0289/0,0292 cả 4 đạt — hai thước cùng đạt, nhưng W1-head spike run4 (P4 v2 −0,1580, P2 v2 −0,1686) và parity max P4 0,0731/P2 0,0837 — chuỗi kfvol đề xuất parent phán (P4 nghiêng GIỮ 1 vì chuẩn W1' đạt cả hai thước)**; postfix **7/8 run flat==nested md5 + start_time 0,978/0,978; run5 nested start_time=0 (flat 0,978), md5 nested≠flat, aligned dL/dR −0,001/+0,012 — KHÔNG sạch 8/8, chuỗi postfix GIỮ 0 đề xuất**. (5) **0 F tự báo**: mọi ghi gate 88 marker `|| exit 1`, trong DECODE P4 chỉ poll đọc, watchdog giết tsc đúng lúc marker lên 02:41:41Z.

## §0. Kit + gate

- Kit `hidden_files/round310-p4/{scratch,snap-p1}` tạo 02:37:34Z gate CLEAR (88 đường: round310+round309 × t4/p3/p1/p2/t2/t56/t8/t9/p4 + 16 gốc, kiểm đếm 88); `gate310.sh` mọi ghi/chạy đo `bash gate310.sh || exit 1` cùng lệnh; N2a/guards watchdog poll 0,2 s kill process-group nếu marker lên. Scripts parity/playfalse/tone/clock/volkey/kfvol/wide 310 ghi 02:37:42Z trước marker; means-310 sửa tay 04:02:46Z (H310/SNAP310/arm AX/RUNS AX rep1+2 + B-310, py_compile OK).
- DECODE quan sát: marker 02:41:41Z (watchdog giết tsc310 đang chạy, rc killed=1 — không ghi trong cửa), gate CLEAR thoáng 02:45:35Z (giữa smoke/driver, P4 không ghi), driver marker có mặt 02:46:59Z, **GO/gate CLEAR 03:37:33Z**. Trong cửa P4 chỉ poll đọc, 0 ghi.
- tsc chạy lại sau GO 03:37:46–03:38:17Z rc=0 gate CLEAR + watchdog.

## §1. N2a #110 — HOLD UNMET 55/56

- Run1 02:38:14–02:39:19Z, run2 02:39:19–02:40:13Z, run3 02:40:13–02:41:13Z — cả 3 trước DECODE marker 02:41:41Z, gate CLEAR, watchdog không kích hoạt. Cả 3 **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round310-p4/parity310-report-run{1,2,3}.json` (101.919 B ×3); md5 `93366256f1d0d5785124f3b846166321` / `2c7c68b8b582d90cca918d685a870656` / `e597ca904a813286df2cb20890ec5e49`.

## §2. Guards

- parity-test **40 PASS** rc=0 (02:37:46–02:37:52Z); playfalse **FIX (A) kiểm chứng** rc=0 (02:37:52–02:38:06Z); wide-rederive **20/20** round206 (−12 maxAM=0,240, max|errSt|=0,030) 02:38:09Z; fail-stop rc=3 đúng kỳ vọng marker giả 02:38:09Z (check-gate310.sh viết mới thật). tsc (`apps/web`, `npx tsc --noEmit`) attempt1 bị watchdog giết 02:41:41Z khi DECODE marker lên; chạy lại rc=0 03:37:46–03:38:17Z gate CLEAR + watchdog.

## §3. Yên / W1-310

- 0 cửa W1 quan sát được qua gate 88 marker tới lúc nộp; 0 ghi trong DECODE, mọi ghi ngoài cửa gate CLEAR cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm AX / B HỢP / FPS / H1

### 4.1 Arm AX — BÁC theo preregister

- P1 PREREG-310: AX ĐẠT bar nếu pooled ≤15 + INVALID chính ≤1; TỐT HƠN Q nếu pooled <15,62 + stab9v ≤15,54 + INVALID ≤1; **BÁC nếu pooled ≥15,62**. P4 snapshot AX rep1 (headed-parity-runAX-retry1) + rep2 + B rep1 04:02:36Z (9 file snap-p1, gate CLEAR từng copy), means độc lập chạy 04:02:47Z rc=0 — khớp P1 means310 từng số.
- **AX rep1 stab10 INVALID cả 3** (stab15 20,42, stab21 18,56, stab9v 19,49, bal 16,86, none 16,81; validity 4/15, INVALID chính 3 theo P1; FPS off 1,25 không sạch). **AX rep2 stab10 17,21** (stab15 15,85, stab21 15,23, stab9v 16,10, bal 15,71, none 13,59; validity 15/15; FPS off 11,21 không sạch).
- **Pooled AX: stab10 17,21 (sd 1,11, khoảng 16,18–18,39, n=3), stab9v 16,71, bal 16,00.** AX−Q = +1,59/+1,18 (script làm tròn; P1 ghi +1,59); AX−AW = −2,36. **Theo preregister: AX BÁC** (17,21 ≥ 15,62, INVALID chính 3 > 1) — trục CLAHE tile16×12 clip2 đóng ở dạng này. **H1 VẪN MỞ; Q vẫn tốt nhất, cách bar 0,62.**

### 4.2 B-310 + tập rep B HỢP chính

- **B-310 rep1 stab10 20,58 NGOÀI dải 16,69–19,46** (snapshot 04:02:36Z; stab15 17,07, stab21 18,08, stab9v 18,58, bal 22,67, validity 15/15, FPS off 9,34 không sạch).
- Đề xuất KHÔNG cộng: **HỢP chính GIỮ 34 run, stab10 pooled ≈18,59, stab9v ≈17,79** — parent phán. (Means script pooled thô arm B 18,77 n=108 gồm cả B-308/B-310 ngoài dải — không phải HỢP chính.)
- FPS sạch mới: 0 (AX 1,25/11,21 + B-310 9,34 đều <18) → script P4 **39 run/0,56 GIỮ**; KHÔNG ĐẠT 1,00× không đổi, parent phán pooled chính.

## §5. Headed-parity riêng của P4 — KHÔNG chạy

- Như các đợt trước: P1 đã đo AX rep1+rep2 + B rep1 headed; P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F

- **P4 tự báo 0 F.** Kit/scripts 02:37Z trước marker; guards/N2a 02:37–02:41Z trước DECODE marker 02:41:41Z (watchdog giết tsc đúng lúc marker lên, không ghi trong cửa); DECODE [02:41:41Z, GO 03:37:33Z] chỉ poll đọc (gate CLEAR thoáng 02:45:35Z giữa smoke/driver cũng không ghi); sau GO mọi ghi (tsc 03:37Z, tone 03:49Z, clock 03:49Z lần đầu thiếu q6 rc=1 rồi chạy lại 03:53Z rc=0, snapshot P1 04:02Z, means sửa+chạy 04:02Z, volkey 04:11Z, kfvol 04:15Z, postfix recon 04:16Z, LIMITS này) gate CLEAR 88 marker `|| exit 1` cùng lệnh.

## §7. Recon P2 — bundle Dv4FYc5Y (không đổi)

Thước P4 như 309 (RMS trực tiếp WAV thô; P2 v2 lưới ct 10 ms). Pan310 a–d + q1–q7 xong 03:41–03:52Z; tone P4 03:49:00Z rc=0, clock P4 chạy lại 03:53:28Z rc=0 (lần đầu 03:49Z thiếu q6, rc=1, ghi rõ §6).

- **Tone** (`tone310-p4.py`): **1/50 vượt 0,055, max 0,719292 dB** (a, stereo-mp3-steps, pan −0,5, delta +0,719292; loop-wrap=1 ở case đó, n=50<56 kỳ vọng; top còn lại ≤0,046536) → **KHÔNG ĐẠT theo thước này, chuỗi tone 14 đề xuất parent phán (P4 nghiêng 14→0)**. Khớp P2 max310-results từng số (1/50, 0,719292, loop-wrap 1). P1 tone a/b riêng ĐẠT 0/28 max 0,047765 — hai bộ pass khác nhau, parent phán. VID **0/28 vượt 0,12, max 0,078151** ĐẠT. **Vid head a −0,011, b −0,197, c −0,025, d −0,228 — 2/4**, chuỗi GIỮ 0. SWEEP dropout [0,0,0,0].
- **Đồng hồ** (`clock310-p4.py`): **2/44 ≥0,90×** (q5 2/4, còn lại 0/4; diff mean +0,047, min −0,449, max +0,170) — khớp P2 clock310 từng số; parent phán trigger (f)-266 / chuẩn (ii).
- **Volkey** (`volkey310-p4.py` 04:11:38Z rc=0): run1–8 v2 max ngoài cửa đầu P4 = 0,1401/0,1391/0,1230/0,1368/0,1514/0,1313/0,1524/0,1484 → **8/8**; thước P2 max tương ứng 0,151/0,150/0,134/0,147/0,162/0,142/0,163/0,159 cũng 8/8 — hai thước cùng đạt.
- **Kfvol** (`kfvol310-p4.py` 04:15:54Z rc=0): W1' v2 max P4 = 0,0284/0,0292/0,0290/0,0284 → cả 4 ≤0,0315; P2 W1' v2 max = 0,0288/0,0232/0,0289/0,0292 → cả 4 đạt. Hai thước cùng đạt chuẩn W1', nhưng parity max P4 0,0346/0,0400/0,0337/0,0731 / P2 0,0377/0,0506/0,0231/0,0837 và **W1-head spike run4** (P4 v2 dL −0,1580/dR −0,1443, P2 v2 −0,1686/−0,1549) — **chuỗi kfvol đề xuất parent phán (P4 nghiêng GIỮ 1 vì W1' đạt cả hai thước; luận điểm ngược: spike head)**.
- **Postfix** (8 run startedZ 04:13:59–04:15:44Z, `round310-p2-postfix/measure310pf-ab-results-run{1..8}.json`): cả 8 run 4 case status 0; **run1–4,6–8 flat==nested md5** (wav `9247185e…`, mp4 `6318429b…`, s-variants `63f9fad3…`/`999499c0…`), start_time flat/nested 0,978/0,978, s 0/0; **run5 nested start_time=0, flat 0,978, md5 nested wav `5fc2ecd2…` ≠ flat `9247185e…`, nested mp4 `af1e35a4…` ≠ flat `6318429b…`, aligned dL/dR −0,001/+0,012** — start_time=0 tái phát phía nested. **KHÔNG sạch 8/8 (7/8), chuỗi postfix GIỮ 0 đề xuất, parent phán**.

## §8. Push #12 — không đổi, chờ user

- Theo (q)-309: 264–309 = 626 batch / 1.446 entry / 1.290 distinct / 1.279 file mới + oversize 6,4 MB + 3 file. P4 chỉ stage file lane mình. KHÔNG push.

## §9. File lane

- Repo: `docs/PHASE9_ROUND310_P4_LIMITS.md` (+ `.done`), `scripts/parity310-run.mjs`, `scripts/parity310-run-test.mjs`, `scripts/playfalse310-run.mjs`, `scripts/playfalse-trigger310.test.ts`. Bản chính `hidden_files/round310-p4/P4_LIMITS.md` (+ `.done`) trùng nội dung.
- Kit `hidden_files/round310-p4/`: parity310-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 9 file AX/B; `scratch/` gate/run-n2a/run-guard/means/tone/volkey/kfvol/clock/postfix/wide/failstop/check-gate + out/log.

## §10. Đề xuất cho parent / T10

1. Arm AX BÁC (pooled n=3 stab10 17,21 ≥ Q 15,62, stab9v 16,71, INVALID chính 3) — trục CLAHE tile16×12 clip2 đóng ở dạng này; Q tốt nhất, H1 mở cách bar 0,62; cờ false giữ.
2. B-310 20,58 ngoài dải → **HỢP chính đề xuất GIỮ 34 run/≈18,59 (stab9v ≈17,79)**; FPS script 39/0,56 GIỮ (0 sạch mới).
3. N2a #110 HOLD UNMET 55/56 (3 run trước DECODE marker, watchdog không kích hoạt; tsc bị watchdog giết đúng lúc marker lên rồi chạy lại rc=0 sau GO); boot 11f004e3 không đổi suốt lane; P4 0 F, nộp trước FREEZE.
4. Recon P2: **tone 1/50 max 0,719292 loop-wrap KHÔNG ĐẠT thước P4/P2-max310, chuỗi 14 parent phán (P4 nghiêng 14→0; P1 tone riêng ĐẠT)**; VID 0/28 max 0,078151, **vid head 2/4 GIỮ 0**; **đồng hồ 2/44 parent phán trigger**; volkey **8/8 hai thước**; **kfvol W1' hai thước cùng đạt 4/4 nhưng W1-head spike run4 — chuỗi parent phán (P4 nghiêng GIỮ 1)**; postfix **7/8 sạch, run5 nested start_time=0 md5 lệch — chuỗi GIỮ 0**.
5. Push #12 giữ nguyên chờ user.
