# PHASE9 ROUND311 P4 LIMITS — N2a #111 / PAIRS (arm AY BÁC pooled 18,23 n=6, INVALID chính 0; B-311 17,91 TRONG dải → HỢP chính đề xuất 34→35 run/≈18,57) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-311-P4-n`. Đợt 311 mở sched 05:35:51Z 16/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z. **P4 nộp TRƯỚC FREEZE.** Neo: aggregate 310 `docs/PHASE9_ROUND310_LIMITS.md` §14.2(i)(j)(q) + §10 P4-310 và `docs/PHASE9_ROUND310_P4_LIMITS.md`. Boot đầu lane a3cc344b uptime -s 05:14:59Z; **REBOOT giữa lane 06:41:02Z → boot 9fa6ae32** (kiểm 05:37Z, 05:44Z, 06:42Z, 07:01Z, 07:10Z; reboot sau DECODE GO, trong lúc P1 AY rep1 attempt1 — không đụng số đo P4 đã xong trước marker). Bundle vẫn `index-Dv4FYc5Y.js` 1.863.604 B / md5 `42d07fbf` (kiểm 06:33Z, 07:10Z; mtime dist 05:41:51Z rebuild cùng nội dung).

**Kết quả chính:** (1) N2a #111 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440`; đo TRƯỚC DECODE marker (05:40–05:44Z, gate CLEAR, watchdog không kích hoạt; tsc rc=0 05:44–05:45Z xong trước marker birth 05:45:14Z). (2) **Arm AY (Q + non-local means h=16, search r=2, patch 3×3, σ=5, P1 PREREG-311) BÁC theo preregister: pooled OLD stab10 18,23 (n=6, sd 1,20, khoảng 16,00–19,20; rep1 19,05, rep2 17,40), stab9v pooled n=6 17,59 (P1 LIMITS ghi 17,62 = trung bình hai rep-mean — ghi cả hai), bal 16,19, INVALID chính 0 — pooled ≥ Q 15,62 tới +2,61; Q vẫn tốt nhất, H1 VẪN MỞ.** Khớp P1 means311 từng số còn lại. (3) **B-311 rep1 stab10 17,91 TRONG dải 16,69–19,46** (stab15 14,32, stab21 15,87, stab9v 16,03, bal 17,01, validity 15/15, FPS off 30,91 SẠCH tỉ lệ 0,58) → **đề xuất CỘNG: HỢP chính 34→35 run, stab10 pooled ≈18,57, stab9v ≈17,74** (gia quyền từ ≈18,59/≈17,79 của 34 run; parent phán số chính xác). FPS: AY rep1 off 7,89 / rep2 off 8,65 không sạch, B-311 sạch 0,58 → script P4 đề xuất **39→40 run/0,56**; KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Dv4FYc5Y: **tone 0/56 vượt, max 0,049912 dB (lần c stereo-wav-steps pan −0,5, loop-wrap 0, n=56 đủ) — ĐẠT, chuỗi tone đề xuất 0→1 (sau 14→0 ở 310), khớp P2 max311 từng số; P1 tone a/b riêng ĐẠT 0/28 max 0,046796**; VID 0/28 max 0,071465 ĐẠT, **vid head 2/4** (b −0,031, d +0,005 đạt; a −0,064, c −0,198 vượt) — chuỗi GIỮ 0; **đồng hồ 1/44 ≥0,90×** (q7 vid 0,9503; diff mean +0,052, min −0,011, max +0,106) — khớp P2 clock311, parent phán trigger (f)-266; volkey **8/8** (P4 max 0,1445, P2 max 0,155, hai thước cùng đạt); **kfvol W1' v2 P4 max 0,0258/0,0278/0,0318/0,0271 — run3 vượt 0,0315 phía P4, P2 max 0,0267/0,0278/0,0314/0,0247 cả 4 đạt — lệch thước run3, parity max P4 0,0653/P2 0,0759, W1-head spike run2/run4 cả hai thước (P4 v2 −0,1419/−0,1586, P2 v2 −0,1525/−0,1692) — chuỗi kfvol đề xuất parent phán (chuỗi đang 0 sau 310; P4 nghiêng GIỮ 0 vì parity vượt + W1' run3 vượt phía P4)**; postfix **8/8 run flat==nested md5 + start_time 0,978/0,978, s 0/0 — SẠCH 8/8, chuỗi postfix đề xuất 0→1**. (5) **0 F tự báo**: mọi ghi gate 88 marker `|| exit 1`, trong DECODE P4 chỉ poll đọc.

## §0. Kit + gate

- Kit `hidden_files/round311-p4/{scratch,snap-p1}` tạo 05:39:40Z gate CLEAR (88 đường: round311+round310 × t4/p3/p1/p2/t2/t56/t8/t9/p4 + 16 gốc, kiểm đếm 88); `gate311.sh` mọi ghi/chạy đo `bash gate311.sh || exit 1` cùng lệnh; N2a/guards watchdog poll 0,2 s kill process-group nếu marker lên. Scripts parity/playfalse/tone/clock/volkey/kfvol/wide 311 ghi 05:39:40Z trước marker; means-311 sửa tay 06:38:30Z (arm AY theo PREREG-311) + 07:04:14Z (bỏ AX khỏi ARMS/pairs vì không còn run — lần chạy đầu 07:04:02Z rc=1 KeyError 'stab10', ghi rõ; chạy lại rc=0).
- DECODE quan sát: marker có mặt 05:45:15Z (birth /tmp/DECODE-MEASURING 05:45:14Z; P1 ghi birth 05:46:24Z — hai quan sát khác nhau, ghi cả hai), **GO/gate CLEAR 06:33:14Z** (poll 60 s; P1 quan sát 06:33:11Z). Trong cửa P4 chỉ poll đọc, 0 ghi.
- Reboot 06:41:02Z (boot a3cc344b → 9fa6ae32, uptime -s 06:41:02Z) sau GO; gate CLEAR kiểm lại 06:42:05Z trước mọi ghi tiếp.

## §1. N2a #111 — HOLD UNMET 55/56

- Run1 05:40:48–05:42:20Z, run2 05:42:24–05:43:17Z, run3 05:43:25–05:44:17Z — cả 3 trước DECODE marker, gate CLEAR, watchdog không kích hoạt. Cả 3 **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round311-p4/parity311-report-run{1,2,3}.json` (101.915/101.918/101.919 B); md5 `1be3996dc0d0b6803e9a3d5be3445cc1` / `b31eb5ffb98591f220b4e6b6449b182c` / `1c3529375dc0bae8d70e36a6a1cd6845`.

## §2. Guards

- parity-test **40 PASS** rc=0 (05:39:58–05:40:04Z); playfalse **FIX (A) kiểm chứng** rc=0 (05:40:09–05:40:26Z); wide-rederive **20/20** round206 (−12 maxAM=0,240, max|errSt|=0,030) 05:40:26–05:40:31Z; fail-stop rc=3 đúng kỳ vọng marker giả 05:40:39Z (check-gate311.sh viết mới thật). tsc (`apps/web`, `npx tsc --noEmit`) rc=0 05:44:23–05:45:09Z gate CLEAR + watchdog, xong trước marker birth 05:45:14Z.

## §3. Yên / W1-311

- 0 cửa W1 quan sát được qua gate 88 marker tới lúc nộp; 0 ghi trong DECODE, mọi ghi ngoài cửa gate CLEAR cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm AY / B HỢP / FPS / H1

### 4.1 Arm AY — BÁC theo preregister

- P1 PREREG-311: AY ĐẠT bar nếu pooled ≤15 + INVALID chính ≤1; TỐT HƠN Q nếu pooled <15,62 + stab9v ≤15,54 + INVALID ≤1; **BÁC nếu pooled ≥15,62**. P4 snapshot AY rep1 (headed-parity-runAY-retry1; attempt1 bị reboot 06:41:02Z giết, không merge theo P1) + rep2 + B rep1 07:03:49Z (9 file snap-p1, gate CLEAR từng copy), means độc lập chạy 07:04:14Z rc=0 — khớp P1 means311 từng số (trừ cách tính stab9v pooled, xem dưới).
- **AY rep1 stab10 19,05** (stab15 16,90, stab21 17,94, stab9v 17,97, bal 16,35, none 20,74; validity 13/15; FPS off 7,89 không sạch). **AY rep2 stab10 17,40** (stab15 17,28, stab21 17,10, stab9v 17,26, bal 16,03, none 20,74; validity 14/15; FPS off 8,65 không sạch). INVALID chính stab10 = 0 theo P1 (INVALID phụ bal-t1 cả 2 rep, stab21-t1 rep1).
- **Pooled AY: stab10 18,23 (sd 1,20, khoảng 16,00–19,20, n=6), stab9v 17,59 (n=6; P1 LIMITS ghi 17,62 = (17,97+17,26)/2 — hai cách tính, parent phán), bal 16,19.** AY−Q = +2,61/+2,05; AY−AW = −1,34. **Theo preregister: AY BÁC** (18,23 ≥ 15,62) — trục NLM h16 đóng ở dạng này. **H1 VẪN MỞ; Q vẫn tốt nhất, cách bar 0,62.**

### 4.2 B-311 + tập rep B HỢP chính

- **B-311 rep1 stab10 17,91 TRONG dải 16,69–19,46** (snapshot 07:03:49Z; stab15 14,32, stab21 15,87, stab9v 16,03, bal 17,01, none 13,69, validity 15/15, FPS off 30,91 SẠCH tỉ lệ 0,58; static 2,0369 theo P1).
- Đề xuất CỘNG: **HỢP chính 34→35 run, stab10 pooled ≈18,57, stab9v ≈17,74** (gia quyền (34×18,59+17,91)/35 và (34×17,79+16,03)/35 từ số ≈ của 310) — parent phán số chính xác. (Means script pooled thô arm B 18,70 n=108 — không phải HỢP chính; P1 means thô 18,93 n=132 gồm cả run ngoài dải đã loại.)
- FPS sạch mới: 1 (B-311 0,58; AY 7,89/8,65 không sạch) → script P4 đề xuất **40 run/0,56** ((39×0,56+0,58)/40≈0,56); KHÔNG ĐẠT 1,00× không đổi, parent phán pooled chính.

## §5. Headed-parity riêng của P4 — KHÔNG chạy

- Như các đợt trước: P1 đã đo AY rep1+rep2 + B rep1 headed; P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F

- **P4 tự báo 0 F.** Kit/scripts/guards/N2a/tsc 05:39–05:45Z trước DECODE marker (birth quan sát 05:45:14Z); DECODE [05:45:14Z, GO 06:33:14Z] chỉ poll đọc; sau GO mọi ghi (means sửa 06:38Z, tone 06:44Z, clock 06:51Z, snapshot P1 07:03Z, means chạy 07:04Z ×2, volkey 07:08Z, kfvol 07:10Z, postfix recon 07:10Z, LIMITS này) gate CLEAR 88 marker `|| exit 1` cùng lệnh. Reboot 06:41:02Z không phải ghi của P4; gate kiểm lại CLEAR 06:42:05Z trước ghi tiếp.

## §7. Recon P2 — bundle Dv4FYc5Y (không đổi)

Thước P4 như 310 (RMS trực tiếp WAV thô; P2 v2 lưới ct 10 ms). Pan311 a–d + q1–q7 xong 06:38–06:49Z; tone P4 06:44:18Z rc=0, clock P4 06:51:50Z rc=0.

- **Tone** (`tone311-p4.py`): **0/56 vượt 0,055, max 0,049912 dB** (c, stereo-wav-steps, pan −0,5, delta +0,049912; loop-wrap 0, n=56 đủ) → **ĐẠT, chuỗi tone đề xuất 0→1**. Khớp P2 max311-results từng số (0/56, 0,049912, loop-wrap 0). P1 tone a/b riêng ĐẠT 0/28 max 0,046796. VID **0/28 vượt 0,12, max 0,071465** ĐẠT. **Vid head a −0,064, b −0,031, c −0,198, d +0,005 — 2/4**, chuỗi GIỮ 0. SWEEP dropout [0,0,0,0].
- **Đồng hồ** (`clock311-p4.py`): **1/44 ≥0,90×** (q7 vid 0,9503, còn lại 0/4; diff mean +0,052, min −0,011, max +0,106) — khớp P2 clock311 từng số; parent phán trigger (f)-266 / chuẩn (ii).
- **Volkey** (`volkey311-p4.py` 07:08:41Z rc=0): run1–8 v2 max ngoài cửa đầu P4 = 0,1430/0,1440/0,1363/0,1445/0,1276/0,1368/0,1272/0,1288 → **8/8**; thước P2 max tương ứng 0,154/0,155/0,147/0,155/0,138/0,147/0,138/≈0,139 cũng 8/8 — hai thước cùng đạt.
- **Kfvol** (`kfvol311-p4.py` 07:10:32Z rc=0): W1' v2 max P4 = 0,0258/0,0278/0,0318/0,0271 → run3 vượt 0,0315 phía P4; P2 W1' v2 max = 0,0267/0,0278/0,0314/0,0247 → cả 4 đạt. Lệch thước run3 (0,0318 vs 0,0314); parity max P4 0,0336/0,0639/0,0342/0,0653 / P2 0,0230/0,0744/0,0283/0,0759 và **W1-head spike run2/run4** (P4 v2 −0,1419/−0,1586, P2 v2 −0,1525/−0,1692) — **chuỗi kfvol đề xuất parent phán (P4 nghiêng GIỮ 0: parity vượt cả hai thước + W1' run3 vượt phía P4)**.
- **Postfix** (8 run startedZ 07:08:44–07:10:22Z, `round311-p2-postfix/measure311pf-ab-results-run{1..8}.json`): cả 8 run 4 case status 0; **cả 8 flat==nested md5** (wav `9247185e…`, mp4 `6318429b…`, s-variants `63f9fad3…`/`999499c0…`), start_time flat/nested 0,978/0,978, s 0/0. **SẠCH 8/8, chuỗi postfix đề xuất 0→1, parent phán**.

## §8. Push #12 — không đổi, chờ user

- Theo (q)-310: 264–310 = 640 batch / 1.476 entry / 1.318 distinct / 1.307 file mới + oversize 6,4 MB + 3 file. P4 chỉ stage file lane mình. KHÔNG push.

## §9. File lane

- Repo: `docs/PHASE9_ROUND311_P4_LIMITS.md` (+ `.done`), `scripts/parity311-run.mjs`, `scripts/parity311-run-test.mjs`, `scripts/playfalse311-run.mjs`, `scripts/playfalse-trigger311.test.ts`. Bản chính `hidden_files/round311-p4/P4_LIMITS.md` (+ `.done`) trùng nội dung.
- Kit `hidden_files/round311-p4/`: parity311-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 9 file AY/B; `scratch/` gate/run-n2a/run-guard/means/tone/volkey/kfvol/clock/postfix/wide/failstop/check-gate + out/log.

## §10. Đề xuất cho parent / T10

1. Arm AY BÁC (pooled n=6 stab10 18,23 ≥ Q 15,62, stab9v 17,59 n=6 / 17,62 rep-mean phía P1, INVALID chính 0) — trục NLM h16 đóng ở dạng này; Q tốt nhất, H1 mở cách bar 0,62; cờ false giữ.
2. B-311 17,91 trong dải → **HỢP chính đề xuất 35 run/≈18,57 (stab9v ≈17,74)**; FPS script đề xuất 40/0,56 (1 sạch mới B 0,58).
3. N2a #111 HOLD UNMET 55/56 (3 run + tsc trước DECODE marker, watchdog không kích hoạt); boot a3cc344b → reboot 06:41:02Z → 9fa6ae32; P4 0 F, nộp trước FREEZE.
4. Recon P2: **tone 0/56 max 0,049912 ĐẠT, chuỗi đề xuất 0→1 (P1 tone riêng ĐẠT)**; VID 0/28 max 0,071465, **vid head 2/4 GIỮ 0**; **đồng hồ 1/44 parent phán trigger**; volkey **8/8 hai thước**; **kfvol W1' run3 lệch thước (P4 0,0318 vượt / P2 0,0314 đạt), parity vượt, W1-head spike run2/run4 — chuỗi parent phán (P4 nghiêng GIỮ 0)**; postfix **8/8 sạch — chuỗi đề xuất 0→1**.
5. Push #12 giữ nguyên chờ user.
