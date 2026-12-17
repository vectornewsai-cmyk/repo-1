# PHASE9 ROUND312 P4 LIMITS — N2a #112 / PAIRS (arm AZ BÁC pooled 15,98 n=6, INVALID chính 0; B-312 21,66 NGOÀI dải → HỢP chính GIỮ 35 run/≈18,57) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-312-P4-n`. Đợt 312 mở sched 08:35:51Z 16/12/2026; FREEZE 10:35Z; hạn cứng 11:35Z. **P4 nộp TRƯỚC FREEZE.** Neo 311: aggregate 40.211 B / `ca666ad5`, N2a #111 HOLD UNMET 55/56, P4 recon khớp P2 từng số, B-311 stab9v 17,62/17,59 ghi cả hai. Boot worker mở 8be502ea (uptime -s 08:35:01Z); **REBOOT giữa lane 09:37:57Z → boot fa341ec0** (kiểm 08:38Z, 09:01Z, 09:17Z, 09:36Z, 09:39Z, 10:10Z; reboot ngay sau DECODE GO, giết N2a run1 attempt1 — xem §1). Bundle dist khi đo **ĐÃ FLIP: `index-DsQD9ZZ3.js` 1.863.699 B / md5 `6e67c686`** (mtime 08:41:54Z, kiểm 09:47Z, 10:10Z; không còn Dv4FYc5Y của neo 311 — P1 tone cũng ghi bundle này).

**Kết quả chính:** (1) N2a #112 = HOLD UNMET 55/56 cả 3 run chính thức, chỉ fail `N2a-pitch-artifact-440`; đo SAU DECODE GO theo brief (guards 09:36:27–09:36:55Z, run1 attempt1 bị reboot 09:37:57Z giết, run1–3 chính thức 09:39:20–09:44:34Z, tsc rc=0 09:45:25–09:47:47Z). (2) **Arm AZ (Q + gamma photometric γ=2,0 LUT 256, P1 PREREG-312) BÁC theo preregister: pooled OLD stab10 15,98 (n=6, sd 2,70, khoảng 12,13–20,09; rep1 18,00, rep2 13,95, lệch rep 4,06), stab9v 16,78, bal 15,01, INVALID chính 0, validity 15/15 cả 2 rep — pooled ≥ Q 15,62 tới +0,36; Q vẫn tốt nhất, H1 VẪN MỞ.** Khớp P1 means312/LIMITS từng số. (3) **B-312 rep1 stab10 21,66 NGOÀI dải 16,69–19,46** (vượt trần +2,20; stab15 16,33, stab21 18,12, stab9v 18,70, bal 18,33, none 16,81, validity 15/15, FPS off 22,22 SẠCH tỉ lệ 0,43; static 2,0368 theo P1) → **đề xuất KHÔNG CỘNG: HỢP chính GIỮ 35 run/≈18,57 (stab9v ≈17,74)**. FPS sạch mới: 2 (AZ rep2 off 19,60 tỉ lệ 0,76; B 0,43; AZ rep1 off 8,05 không sạch) → đề xuất **40→42 run/0,56** ((40×0,56+0,76+0,43)/42≈0,56); KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle DsQD9ZZ3: **tone 0/56 vượt, max 0,050386 dB (lần a stereo-mp3-steps pan −0,5, loop-wrap 0, n=56 đủ) — ĐẠT, chuỗi tone đề xuất 1→2, khớp P2 max312 từng số; P1 tone a/b riêng ĐẠT 0/28 max 0,046480**; VID 0/28 max 0,080335 ĐẠT, **vid head 2/4** (c +0,017, d −0,004 đạt; a −0,127, b −0,072 vượt) — chuỗi GIỮ 0; **đồng hồ 0/44 ≥0,90×** (diff mean +0,052, min −0,051, max +0,169) — khớp P2 clock312 từng số, parent phán trigger (f)-266/chuẩn (ii); volkey **8/8** (P4 max 0,1507, P2 max 0,161, hai thước cùng đạt); **kfvol W1' v2 P4 max 0,0283/0,0270/0,0296/0,0307 — cả 4 đạt 0,0315, P2 max 0,0293/0,0304/0,0295/0,0223 cả 4 đạt — hai thước cùng đạt W1'; parity max P4 0,0731/0,0342/0,0492/0,0618, P2 0,0837/0,0246/0,0598/0,0723 vượt; W1-head spike run1/run3/run4 cả hai thước (P4 v2 −0,156/−0,154/−0,156, P2 v2 −0,167/−0,164/−0,167), run2 sạch — chuỗi kfvol đề xuất parent phán (chuỗi đang 0; P4 nghiêng GIỮ 0 vì parity vượt)**; postfix **7/8 SẠCH — run4 bẩn: nested240 start_time=0 tái phát, flat≠nested md5; 7 run còn lại flat==nested md5 + start_time 0,978/0,978, s 0/0 — chuỗi postfix đề xuất 1→0**. (5) **0 F tự báo**: mọi ghi gate 88 marker `|| exit 1`, trong DECODE và W1 P4 chỉ poll đọc (lần ghi LIMITS đầu bị gate W1 chặn, không ghi được).

## §0. Kit + gate

- Kit `hidden_files/round312-p4/{scratch,snap-p1}` tạo 08:38:42Z gate CLEAR (88 đường: round312+round311 × t4/p3/p1/p2/t2/t56/t8/t9/p4 + 16 gốc, kiểm đếm 88); `gate312.sh` mọi ghi/chạy đo `bash gate312.sh || exit 1` cùng lệnh; N2a/guards watchdog poll 0,2 s kill process-group nếu marker lên. Scripts parity/playfalse/tone/clock/volkey/kfvol/wide/failstop/run-n2a/run-guard 312 ghi 08:39:05Z trước marker; means-312 sửa tay 09:52:12Z (arm AZ theo PREREG-312, py_compile ok).
- DECODE quan sát: marker birth /tmp/DECODE-MEASURING **08:44:26Z**, **GO/gate CLEAR quan sát 09:36:15Z** (poll 10 s; P1 quan sát CLEAR 09:36:23Z — hai quan sát khác nhau, ghi cả hai). Trong cửa [08:44:26Z, GO] P4 chỉ poll đọc, 0 ghi, đúng brief chờ GO trước đo nặng.
- Reboot 09:37:57Z (boot 8be502ea → fa341ec0, uptime -s 09:37:57Z) ngay sau GO; gate CLEAR kiểm lại 09:39:15Z trước mọi ghi tiếp.
- W1 quan sát: marker /tmp/W1-ACTIVE birth **10:10:45Z**, CLEAR quan sát **10:14:41Z** (poll 10 s); lần ghi LIMITS lúc ~10:11Z bị gate chặn `|| exit 1`, 0 ghi trong cửa, chỉ poll đọc.

## §1. N2a #112 — HOLD UNMET 55/56

- Run1 attempt1 bắt đầu sau GO, bị reboot 09:37:57Z giết giữa chừng (log dở 153 dòng, không report — giữ `n2a-run1-attempt1-reboot-aborted-stdout.log`, không tính). Run chính thức: run1 09:39:20–09:40:17Z, run2 09:40:29–09:42:22Z, run3 09:42:30–09:44:34Z — gate CLEAR, watchdog không kích hoạt. Cả 3 **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round312-p4/parity312-report-run{1,2,3}.json` (101.918/101.919/101.919 B); md5 `ad0411e913f991cba8c353aa790482b3` / `a1ecb29afdb9cca5a56cfaea0edde827` / `1af21d2676e359a82e516ca0738cfa03`.

## §2. Guards

- parity-test **40 PASS** rc=0 (09:36:27–09:36:31Z); playfalse **FIX (A) kiểm chứng** rc=0 (09:36:40–09:36:54Z); wide-rederive **20/20** round206 (−12 maxAM=0,240, max|errSt|=0,030) 09:36:54–09:36:55Z; fail-stop rc=3 đúng kỳ vọng marker giả 09:36:55Z (check-gate312.sh viết mới thật). tsc (`apps/web`, `npx tsc --noEmit`) rc=0 09:45:25–09:47:47Z gate CLEAR + watchdog.

## §3. Yên / W1-312

- 1 cửa W1 quan sát được [10:10:45Z, CLEAR quan sát 10:14:41Z] qua gate 88 marker; 0 ghi trong DECODE và W1, mọi ghi ngoài cửa gate CLEAR cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm AZ / B HỢP / FPS / H1

### 4.1 Arm AZ — BÁC theo preregister

- P1 PREREG-312: AZ ĐẠT bar nếu pooled ≤15 + INVALID chính ≤1; TỐT HƠN Q nếu pooled <15,62 + stab9v ≤15,54; **BÁC nếu pooled ≥15,62**. P4 snapshot AZ rep1 (headed-parity-runAZ-retry1) + rep2 (runAZ) + B rep1 (runB) 10:02:33Z (9 file snap-p1, gate CLEAR từng copy), means độc lập chạy 10:02:49Z rc=0 — khớp P1 means312/LIMITS từng số.
- **AZ rep1 stab10 18,00** (stab15 16,42, stab21 17,54, stab9v 17,32, bal 15,30, none 20,74; validity 15/15; FPS off 8,05 không sạch). **AZ rep2 stab10 13,95** (stab15 16,32, stab21 18,46, stab9v 16,24, bal 14,72, none 2,07; validity 15/15; FPS off 19,60 sạch tỉ lệ 0,76). INVALID chính stab10 = 0 theo P1 (0 mae null).
- **Pooled AZ: stab10 15,98 (sd 2,70, khoảng 12,13–20,09, n=6), stab9v 16,78, bal 15,01.** AZ−Q = +0,36/+1,24; AZ−AY = −2,25. **Theo preregister: AZ BÁC** (15,98 ≥ 15,62) — trục gamma γ=2 đóng ở dạng này; lệch rep 4,06 ghi nguyên, không chọn rep. **H1 VẪN MỞ; Q vẫn tốt nhất, cách bar 0,62.**

### 4.2 B-312 + tập rep B HỢP chính

- **B-312 rep1 stab10 21,66 NGOÀI dải 16,69–19,46** (snapshot 10:02:33Z; stab15 16,33, stab21 18,12, stab9v 18,70, bal 18,33, none 16,81, validity 15/15, FPS off 22,22 SẠCH tỉ lệ 0,43; static 2,0368 theo P1).
- Đề xuất KHÔNG CỘNG: **HỢP chính GIỮ 35 run/≈18,57 (stab9v ≈17,74)** — parent phán. (Means script pooled thô arm B 18,78 n=111 — không phải HỢP chính.)
- FPS sạch mới: 2 (AZ rep2 0,76 + B 0,43; AZ rep1 8,05 không sạch) → đề xuất **42 run/0,56** ((40×0,56+0,76+0,43)/42≈0,56); KHÔNG ĐẠT 1,00× không đổi, parent phán pooled chính.

## §5. Headed-parity riêng của P4 — KHÔNG chạy

- Như các đợt trước: P1 đã đo AZ rep1+rep2 + B rep1 headed; P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F

- **P4 tự báo 0 F, 0 ứng viên ghi-trong-cửa.** Kit/scripts 08:38–08:39Z trước DECODE marker (birth 08:44:26Z); DECODE [08:44:26Z, GO quan sát 09:36:15Z] chỉ poll đọc; sau GO mọi ghi (guards/N2a 09:36–09:44Z, tsc 09:45Z, tone 09:45Z, clock 09:51Z, means sửa 09:52Z, snapshot P1 10:02Z, means chạy 10:02Z, volkey 10:06Z, kfvol 10:08Z, postfix recon 10:10:27Z gate CLEAR) gate CLEAR 88 marker `|| exit 1` cùng lệnh. W1 [10:10:45Z, CLEAR quan sát 10:14:41Z]: lần ghi LIMITS bị gate chặn, 0 ghi, chỉ poll; LIMITS này ghi sau CLEAR gate-check cùng lệnh. Reboot 09:37:57Z không phải ghi của P4; gate kiểm lại CLEAR 09:39:15Z trước ghi tiếp.

## §7. Recon P2 — bundle DsQD9ZZ3 (đã flip khỏi Dv4FYc5Y)

Thước P4 như 311 (RMS trực tiếp WAV thô; P2 v2 lưới ct 10 ms). Pan312 a–d + q1–q7 xong 09:40–09:49Z; tone P4 09:45:05Z rc=0, clock P4 09:51:29Z rc=0.

- **Tone** (`tone312-p4.py`): **0/56 vượt 0,055, max 0,050386 dB** (a, stereo-mp3-steps, pan −0,5, delta +0,050386; loop-wrap 0, n=56 đủ) → **ĐẠT, chuỗi tone đề xuất 1→2**. Khớp P2 max312-results từng số (0/56, 0,050386, loop-wrap 0). P1 tone a/b riêng ĐẠT 0/28 max 0,046480. VID **0/28 vượt 0,12, max 0,080335** ĐẠT. **Vid head a −0,127, b −0,072, c +0,017, d −0,004 — 2/4**, chuỗi GIỮ 0. SWEEP dropout [0,0,0,0].
- **Đồng hồ** (`clock312-p4.py`): **0/44 ≥0,90×** (diff mean +0,052, min −0,051, max +0,169) — khớp P2 clock312 từng số; parent phán trigger (f)-266 / chuẩn (ii).
- **Volkey** (`volkey312-p4.py` 10:06:50Z rc=0): run1–8 v2 max ngoài cửa đầu P4 = 0,1274/0,1454/0,1345/0,1129/0,1298/0,1493/0,1416/0,1507 → **8/8**; thước P2 max tương ứng 0,138/0,156/0,145/0,124/0,140/0,160/0,152/0,161 cũng 8/8 — hai thước cùng đạt.
- **Kfvol** (`kfvol312-p4.py` 10:08:29Z rc=0): W1' v2 max P4 = 0,0283/0,0270/0,0296/0,0307 → cả 4 đạt 0,0315; P2 W1' v2 max = 0,0293/0,0304/0,0295/0,0223 → cả 4 đạt. Parity max P4 0,0731/0,0342/0,0492/0,0618 / P2 0,0837/0,0246/0,0598/0,0723 vượt và **W1-head spike run1/run3/run4** (P4 v2 −0,156/−0,154/−0,156, P2 v2 −0,167/−0,164/−0,167; run2 sạch cả hai) — **chuỗi kfvol đề xuất parent phán (P4 nghiêng GIỮ 0: parity vượt cả hai thước)**.
- **Postfix** (8 run startedZ 10:08:18–10:09:55Z, `round312-p2-postfix/measure312pf-ab-results-run{1..8}.json`): cả 8 run 4 case status 0; **7/8 flat==nested md5** (wav `9247185e…`, mp4 `6318429b…`, s-variants `63f9fad3…`/`999499c0…`), start_time flat/nested 0,978/0,978, s 0/0; **run4 BẨN: nested240 start_time=0 (tái phát), nested wav `5fc2ecd2…` ≠ flat, nested mp4 `af1e35a4…` ≠ flat** (s-variants vẫn khớp). **7/8 sạch, chuỗi postfix đề xuất 1→0, parent phán**.

## §8. Push #12 — không đổi, chờ user

- Theo (q)-311: 264–311 = 654 batch / 1.506 entry / 1.346 distinct / 1.335 file mới + oversize 6,4 MB + 3 file. P4 chỉ stage file lane mình. KHÔNG push.

## §9. File lane

- Repo: `docs/PHASE9_ROUND312_P4_LIMITS.md` (+ `.done`), `scripts/parity312-run.mjs`, `scripts/parity312-run-test.mjs`, `scripts/playfalse312-run.mjs`, `scripts/playfalse-trigger312.test.ts`. Bản chính `hidden_files/round312-p4/P4_LIMITS.md` (+ `.done`) trùng nội dung.
- Kit `hidden_files/round312-p4/`: parity312-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 9 file AZ/B; `scratch/` gate/run-n2a/run-guard/means/tone/volkey/kfvol/clock/postfix/wide/failstop/check-gate + out/log (gồm log N2a attempt1 reboot-aborted).

## §10. Đề xuất cho parent / T10

1. Arm AZ BÁC (pooled n=6 stab10 15,98 ≥ Q 15,62 tới +0,36, stab9v 16,78, INVALID chính 0, lệch rep 4,06) — trục gamma γ=2 đóng ở dạng này; Q tốt nhất, H1 mở cách bar 0,62; cờ false giữ.
2. B-312 21,66 NGOÀI dải → **HỢP chính đề xuất GIỮ 35 run/≈18,57 (stab9v ≈17,74)**; FPS đề xuất 42/0,56 (2 sạch mới AZ rep2 0,76 + B 0,43).
3. N2a #112 HOLD UNMET 55/56 (3 run chính thức + tsc sau DECODE GO; run1 attempt1 reboot-aborted 09:37:57Z không tính); boot 8be502ea → reboot 09:37:57Z → fa341ec0; bundle flip DsQD9ZZ3 1.863.699 B/`6e67c686`; W1 cửa [10:10:45Z, CLEAR 10:14:41Z] 0 ghi; P4 0 F, nộp trước FREEZE.
4. Recon P2: **tone 0/56 max 0,050386 ĐẠT, chuỗi đề xuất 1→2 (P1 tone riêng ĐẠT)**; VID 0/28 max 0,080335, **vid head 2/4 GIỮ 0**; **đồng hồ 0/44 parent phán trigger**; volkey **8/8 hai thước**; **kfvol W1' cả 4 đạt hai thước, parity vượt, W1-head spike run1/run3/run4 — chuỗi parent phán (P4 nghiêng GIỮ 0)**; postfix **7/8 sạch, run4 start_time=0 tái phát — chuỗi đề xuất 1→0**.
5. Push #12 giữ nguyên chờ user.
