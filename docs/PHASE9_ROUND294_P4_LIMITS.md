# PHASE9 ROUND294 P4 LIMITS — N2a #95 / PAIRS (arm AI BÁC + B-294 ngoài dải, HỢP GIỮ 27 run) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-294-P4-n`. Đợt 294 mở 17:35:51Z 13/12/2026 (00:35:51 +07 14/12); FREEZE 19:35Z; hạn cứng 20:35Z.

Neo: aggregate 293 `docs/PHASE9_ROUND293_LIMITS.md` §14.2(a)(q) (N2a #94 HOLD UNMET 55/56; arm AH BÁC pooled 16,43, Q 15,62 tốt nhất, H1 mở; B-293 18,33 trong dải ĐÃ CỘNG, tập rep B HỢP chính 27 run/18,61; tone max 0,051440 chuỗi 46→47, vid head 2/4 chuỗi GIỮ 0, đồng hồ 2/44 trigger kích hoạt, kfvol thước chặt 3/4 chuỗi 9→0; (q) bàn giao P4-294: N2a #95 + PAIRS HỢP chính 27 run + recon P2) + `docs/PHASE9_ROUND293_P4_LIMITS.md`. Boot mở đợt 17:35:05Z / `d67b0731-22cb-4518-9e6b-0ed344bd6fcf` (kiểm trực tiếp 17:36Z, reboot ngay trước đợt mở); **reboot GIỮA cửa DECODE 18:00:21Z** sang boot `2f5e76e4-e24c-4dfe-9fa9-439bab7fa5c9` (kiểm trực tiếp 18:01Z; driver P3 resume b/c/d). Bundle P2 đợt này vẫn `index-Dv4FYc5Y.js` (clock294 ghi bundle từng pass a–d/q1–q7); cuối đợt `STABILIZE_MART_Q` + `STABILIZE_ECC_AH` + `STABILIZE_HARRIS_AI` = false (kiểm trực tiếp trong stabilizePreview.ts 19:06Z).

**Kết quả chính:** (1) N2a #95 = HOLD UNMET 55/56 cả 3 run, xong trọn TRƯỚC marker DECODE, chỉ fail `N2a-pitch-artifact-440` như #70–#94. (2) **Arm AI (Q + Harris sparse feature tracking, trục điểm đặc trưng thưa, P1 PREREG-294) BÁC theo preregister: pooled OLD stab10 17,70 (n=6, rep1 17,90 / rep2 17,51, lệch rep 0,39), stab9v 16,93 — pooled ≥ Q 15,62 tới +2,08; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** INVALID: rep1 3 ngoài stab10 (stab15-t1 tracked 5, bal-t1 tracked 7, shaky1080/bal tracked 6; validity P4 13/16 played), rep2 0 (15/15). (3) **B-294 rep1 stab10 20,86 — NGOÀI dải rep B 16,69–19,46 (trên), static 2,04 ĐẠT neo (P1) → KHÔNG cộng: tập HỢP chính GIỮ 27 run, stab10 pooled 18,61, stab9v 17,99** (parent quyết; means script gồm B-294 nên arm B script = 28 run/18,69 — chênh đúng phần B-294 chưa cộng). FPS sạch: đợt 294 **1 run sạch mới** (B off 20,45 tỉ lệ 0,56; AI rep1 off 8,83 / rep2 off 10,21 loại) → script 29 run/0,59; cộng S rep1 sạch 0,54 từ probe JSON đợt 278 → **HỢP 30 run ≈ 0,59**; verdict KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Dv4FYc5Y: tone 0/56 max **0,049566 dB** ĐẠT (biên 0,005434, chuỗi đề xuất 47→48); VID 0/28 max 0,072904 dB ĐẠT, **vid head 3/4** (d −0,093 vượt 0,05; a −0,035, b +0,031, c −0,005 đạt) — chuỗi vid-head GIỮ 0; **đồng hồ 0/44** → trigger (f)-266 TIẾP TỤC kích hoạt (293: 2/44); volkey 8/8 max 0,1506 dB (thước P4) / ~0,161 (thước P2); **kfvol W1' hai thước CÙNG ĐẠT: P4 4/4 max 0,0306, P2 4/4 max 0,0291 — chuỗi kfvol đề xuất 0→1**. (5) **P4 tự báo 0 F đợt này** — mọi process đo tiền-DECODE xong trước marker (ghi cuối 17:41:42Z, marker file 17:42:08Z / driver đặt 17:45:16Z), 0 process P4 còn sống khi marker lên; gate kiểm mọi đường marker (88 đường, gồm -ACTIVE/-MEASURING và stale 293) `|| exit 1` trước mọi lần ghi; trong cửa W1 (quan sát UP ≤18:52Z–19:05Z, attempt3 từ 19:01Z) P4 chỉ poll đọc, 0 ghi.

## §0. Kit + gate

- Kit `hidden_files/round294-p4/{scratch,snap-p1}`; `gate294.sh` (88 đường marker DECODE/W1 × ACTIVE/MEASURING: /tmp, repo-1, repo-1/hidden_files, hidden_files gốc, round294-{t4,p3,p1,p2,t2,t56,t8,t9,p4}, stale round293 cùng lane) + `check-gate294.sh` (sed có kiểm soát từ 293); gate CLEAR lần đầu 17:37:05Z (kiểm inline mọi đường trước khi tạo kit). Mọi ghi/chạy đo đều `bash gate294.sh || exit 1` trong cùng lệnh ghi; N2a + guards có watchdog poll marker 0,2 s trên cả 88 đường, kill process-group ngay nếu marker lên giữa run — watchdog không kích hoạt đợt này.
- Scripts/tone/volkey/kfvol/wide/failstop 294 ghi xong **17:37–17:41Z, trước marker DECODE** (sed có kiểm soát từ 293). Means script sửa tay từ bản 293 (ghi sau GO 18:22Z): thêm H294/SNAP294/arm AI/RUNS AI+B-294/clean294; py_compile OK.
- Cửa DECODE-294 (P3 driver-294.log): marker file 17:42:08Z, driver đặt marker **17:45:16Z**, long att1 OK 17:50:29Z, normal-a OK 17:56:35Z, **reboot 18:00:21Z giữa pass b**, driver resume b/c/d marker đặt lại 18:01:38Z, b OK 18:09:47Z, c OK 18:15:34Z, **GO 18:20:36Z**. Mọi ghi P4 trước marker xong 17:41:42Z — không process P4 nào sống qua marker (tự khai: 0 process redirect stdout còn sống khi marker lên). W1: cửa thật quan sát UP từ ≤18:52Z tới 19:05Z (T4 attempt3 marker 19:01:21Z) — P4 0 ghi trong cửa, chỉ poll đọc; T4-294 là thẩm quyền yên #158/W1/suppressed.

## §1. N2a #95 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity294-run.mjs`, `scripts/parity294-run-test.mjs`, `scripts/playfalse294-run.mjs`, `scripts/playfalse-trigger294.test.ts` (sed có kiểm soát từ 293).
- Run1 17:37:23–17:39:16Z, run2 17:39:20–17:40:24Z, run3 17:40:25–17:41:17Z — cả 3 xong trọn trước marker DECODE, watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round294-p4/parity294-report-run{1,2,3}.json` (101.918/101.919/101.919 B); md5 `3353c81483292a4021c050b6dd1f5050` / `3df778b405a861dda91c4891bc200c27` / `08ec8b418402e01235d9228a4d5a1ec0`. N2a #95 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0 (17:41:24–17:41:26Z); playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0 (17:41:26–17:41:40Z) — cả hai chạy trước marker DECODE với watchdog kill process-group nếu marker lên (không kích hoạt). wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–293, chạy 17:41:42Z trước marker. Fail-stop rc=3 đúng kỳ vọng marker giả (17:41:42Z, gate CLEAR).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 log 0 B lúc 19:05–19:06Z (gate CLEAR trong cùng lệnh, sau khi W1 đóng).

## §3. Yên / W1-294

- W1 cửa thật quan sát UP ≤18:52Z–19:05Z (attempt3 T4 từ 19:01:21Z); P4 0 ghi trong cửa DECODE và 0 ghi trong cửa W1, 0 process sống qua marker; sau GO mọi ghi qua gate CLEAR 88 marker trong cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm AI / B HỢP / FPS / H1

### 4.1 Arm AI — BÁC theo preregister

- P1 PREREG-294 (viết 18:21Z trước run browser đầu, sau bench offline 17:38–17:41Z): AI ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe AI rep1 (headed-parity-runAI-retry1), AI rep2 (headed-parity-runAI) + B rep1 (headed-parity-runB) vào `snap-p1/` (9 file gồm OLD cả ba + seek B, 18:33–19:05Z gate CLEAR), tính lại độc lập `means-294-p4.py` (chạy 18:44Z gate CLEAR rc=0, OLD khi có file -OLD).
- **AI rep1 stab10 17,90** (stab15 16,88, stab21 16,74, stab9v 17,21, bal 16,58, none 16,81; validity 13/16 played — 3 INVALID ngoài stab10: stab15-t1 tracked 5, bal-t1 tracked 7, shaky1080/bal tracked 6; settle exact 4/stable 12, overshoot 0,327; FPS off 8,83/stab10 4,17 — KHÔNG sạch). **AI rep2 stab10 17,51** (stab15 15,99, stab21 16,57, stab9v 16,69, bal 13,69, none 1,95; validity 15/15; settle 2/13, overshoot 0,133; FPS off 10,21/stab10 6,31 — KHÔNG sạch, tỉ lệ 0,62). Lệch rep **0,39**.
- **Pooled AI: stab10 17,70 (sd 1,59, khoảng 15,18–19,82, n=6), stab9v 16,93 (sd 1,96), bal 14,85, none 9,38.** AI−Q = +2,08 stab10 / +1,39 stab9v (so R 15,68 / S 16,10 / T 17,00 / U 16,71 / V 17,71 / W 16,31 / X 16,73 / Y 15,77 / Z 18,40 / AA 17,42 / AB 16,60 / AC 18,61 / AD 16,27 / AE 16,90 / AF 16,52 / AG 16,69 / AH 16,43 / AI 17,70); AI−B(script 28 run) = −0,99/−1,08. **Theo preregister: AI BÁC** (17,70 ≥ 15,62; INVALID rep1 3 cũng vượt trần 1 nhưng pooled đã quyết) — bench offline Harris tốt hơn base mọi gap (gap1 snap 11,63 → 9,51) không chuyển thành MAE browser, đúng caveat tiền lệ AD/AH P1 đăng ký trước, và chi phí tracking cao (search 84,22 ms/lần rep1) kéo FPS off xuống dưới ngưỡng sạch cả hai rep; trục điểm đặc trưng thưa đóng ở dạng Harris top-40 này. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Khớp P1-294 từng số (rep1 17,90 / rep2 17,51 / pooled 17,70). Static AI/B 2,04 (P1).

### 4.2 B-verify 294 + tập rep B HỢP chính

- B-verify 294 (main-only, mọi cờ arm false gồm HARRIS_AI=false): **stab10 20,86** (stab15 17,36, stab21 17,12, stab9v 18,44, bal 17,02, none 1,85; validity 15/15; settle 3/12, overshoot 0,133; **off 20,45/stab10 11,46 SẠCH tỉ lệ 0,56**). Static B **2,04** (neo 2,037±0,001 ĐẠT theo P1 làm tròn 2,04). Stab10 **NGOÀI dải rep B 16,69–19,46 phía trên** — không đủ điều kiện cộng theo tiêu chí trong-dải đã đăng ký (tiền lệ B-283/B-289/B-292 ngoài dải trên).
- **Đề xuất P4: KHÔNG cộng B-294 → tập HỢP chính GIỮ 27 run, n=81, stab10 pooled 18,61, stab9v 17,99** (parent quyết; loại B-283/B-287/B-289/B-290/B-292/B-294). Means script đợt này gồm B-294 trong RUNS nên arm B script = 28 run/18,69 (stab9v 18,01) — chênh đúng B-294 chưa cộng; đợt sau loại B-294 khỏi RUNS theo phán parent.
- FPS sạch gộp: đợt 294 **1 run sạch mới** (B 0,56; AI rep1 off 8,83 + rep2 off 10,21 loại) → means script **29 run/0,59**; cộng S rep1 sạch 0,54 từ probe JSON 278 → **HỢP 30 run ≈ 0,59**; verdict KHÔNG ĐẠT 1,00× không đổi.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–293: P1 đã đo trọn AI rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **P4 tự báo 0 F đợt 294.** Mọi ghi đều `bash gate294.sh || exit 1` kiểm 88 đường marker (DECODE/W1 × ACTIVE/MEASURING: /tmp, hidden_files, repo-1, repo-1/hidden_files, round294-t4/p3/p1/p2/t2/t56/t8/t9/p4, stale round293 cùng lane) trong cùng lệnh. N2a 3/3 + parity-test + playfalse + wide + fail-stop xong trước marker DECODE (ghi cuối 17:41:42Z; marker file 17:42:08Z, driver đặt 17:45:16Z, watchdog không kích hoạt, **0 process P4 redirect stdout còn sống khi marker lên** — tự khai theo (p)(8)-293); trong cửa DECODE [17:45:16Z, 18:20:36Z] gồm reboot 18:00:21Z và trong cửa W1 quan sát [≤18:52Z, 19:05Z] P4 chỉ poll đọc, 0 ghi; sau GO mọi ghi (means script 18:22Z, tone 18:27Z, snapshot AI/B 18:33–18:44Z, means-run 18:44Z, volkey 18:50Z, kfvol + tsc 19:05Z, LIMITS này) đều gate CLEAR trong cùng lệnh. Parent/P3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle Dv4FYc5Y (không đổi)

P2-294 đo trên bundle `index-Dv4FYc5Y.js` (clock294 ghi bundle từng pass a–d/q1–q7; pan 18:22–18:26Z sau DECODE GO, volkey tới 18:50Z, kfvol 18:50–18:52Z). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–293, phán (i)-282/(i)-283: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone294-p4.py`, 18:27Z gate CLEAR rc=0; `pan294{a-d}-results.json` + `render294-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,049566 dB** (lần a, stereo-mp3-steps, pan −0,5) → ĐẠT (293: 0,051440 — chuỗi tone đề xuất 47→48; biên 0,005434 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,072904 dB** (lần a, vid-mp4-steps-long, pan −0,5) → ĐẠT (293: 0,068724). **VID cửa sổ đầu: a −0,035, b +0,031, c −0,005, d −0,093 — 3/4 ĐẠT** (d vượt ngưỡng chuỗi 0,05; chuỗi vid-head GIỮ 0). SWEEP dropout thực [0,0,0,0]. Khớp P2 max294-results từng số.
- **Đồng hồ** (đọc đối chiếu `clock294-results.txt` của P2, P2 là thẩm quyền): **0/44 case ≥0,90×** (diff trung bình +0,041, bundle Dv4FYc5Y ghi từng pass) → KHÔNG ĐẠT chuẩn (ii) đợt này; **trigger (f)-266 TIẾP TỤC kích hoạt** (0/44 ≤ 5/44; 293: 2/44, 292: 0/44, 290: 44/44 không kích hoạt).
- **Volkey** (`volkey294-p4.py`, 18:50Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1129 / 0,1402 / 0,1411 / 0,1436 / 0,1505 / 0,1375 / 0,1306 / 0,1506 dB → **8/8 ĐẠT, max 0,1506 dB** (run8) theo thước P4. P2 analyze báo max từng run tới ~0,161 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol294-p4.py`, 19:05Z gate CLEAR rc=0 sau khi W1 đóng; 4 run `kfvol294-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0282 / 0,0306 / 0,0294 / 0,0271 → **4/4 ≤ 0,0315, max 0,0306**; P2 analyze W1' v2 max 0,0291 / 0,0229 / 0,0278 / 0,0278 → **4/4 ≤ 0,0315, max 0,0291**. **Hai thước CÙNG ĐẠT đợt này** (chuỗi kfvol ≤0,0315 đề xuất **0→1** sau khi đứt ở 293). W1-head v2 max (P4): run1 0,1088, run2 0,1603, run3 0,0624, run4 0,1515 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0355 / 0,0623 / 0,0356 / 0,0456.
- **Postfix:** P2 postfix measure chưa xong lúc P4 viết (round294-p2-postfix đang chạy) — P4 không tự phán postfix, parent/T10 lấy verdict từ P2-294. Chuỗi postfix sạch đang 1 sau 293 (8/8).

## §8. Push #12 — không đổi, chờ user

- Theo (c)-293: đợt 264–293 = 406 batch / 957 entry / 871 distinct / 860 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm AI). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND294_P4_LIMITS.md` (+ `.done`), `scripts/parity294-run.mjs`, `scripts/parity294-run-test.mjs`, `scripts/playfalse294-run.mjs`, `scripts/playfalse-trigger294.test.ts`.
- Kit `hidden_files/round294-p4/`: parity294-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 9 file snapshot AI/B; `scratch/` gồm gate294.sh, check-gate294.sh, run-n2a294.sh, run-guard294.sh, means-294-p4.py + means294-p4-out.txt, tone/volkey/kfvol294-p4.py + out, wide-rederive-294.mjs + out, failstop294-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm AI BÁC theo preregister (pooled 17,70 ≥ Q 15,62, stab9v 16,93; lệch rep 0,39; INVALID rep1 3 ngoài stab10) — trục điểm đặc trưng thưa Harris đóng ở dạng top-40 này; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-294 stab10 20,86 NGOÀI dải trên, static 2,04; đề xuất KHÔNG cộng → **tập rep B HỢP chính GIỮ 27 run/18,61** (loại thêm B-294); FPS sạch đợt 294 1 run mới 0,56, script 29 run/0,59, HỢP 30 run ≈0,59.
3. N2a #95 HOLD UNMET 55/56 (3/3 trước DECODE); DECODE marker 17:45:16Z, reboot giữa cửa 18:00:21Z, GO 18:20:36Z; W1 cửa thật ≤18:52–19:05Z, P4 0 F (gate 88 marker `|| exit 1` mọi lần ghi, 0 process sống qua marker); boot mở đợt 17:35:05Z.
4. Recon P2 bundle Dv4FYc5Y: tone 0/56 max 0,049566 ĐẠT (biên 0,005434, chuỗi đề xuất 47→48); VID 0/28 max 0,072904, **vid head 3/4 — chuỗi GIỮ 0**; **đồng hồ 0/44, trigger (f)-266 tiếp tục kích hoạt**; volkey 8/8 max 0,1506 (P4)/~0,161 (P2); **kfvol W1' hai thước cùng đạt 4/4 max 0,0306/0,0291 — chuỗi kfvol đề xuất 0→1**; postfix chờ P2-294.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-13T19:07:06Z, trước FREEZE): thân file trước dòng footer này 16677 B / md5 0f28b40ff7c50d3147c2bab9427d2502 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
