# PHASE9 ROUND289 P4 LIMITS — N2a #90 / PAIRS (arm AD BÁC + B-289 ngoài dải) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-289-P4-n`. Đợt 289 mở 02:35:51Z 13/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z.

Neo: aggregate 288 `docs/PHASE9_ROUND288_LIMITS.md` §10+§14.2 ((i) tone max 0,051786 bundle DkcwVePQ chuỗi 41→42, vid head 2/4 chuỗi GIỮ 0, đồng hồ 0/44 trigger (f)-266 đợt 14, kfvol hai thước cùng 4/4 max 0,0300/0,0283 chuỗi 4→5; (j) arm AC BÁC pooled 18,61, Q 15,62 tốt nhất, tập rep B HỢP chính 25 run/18,66 đã cộng B-288; (q) parent-288 = 109, bàn giao P4-289: N2a #90 + PAIRS HỢP chính 25 run + recon P2) + `docs/PHASE9_ROUND288_P4_LIMITS.md`. Boot mở đợt 02:34:52Z / `7af61380-9d95-448a-a6ae-2663c1148d9c`; **REBOOT GIỮA CỬA DECODE 03:25:31Z** → boot hiện tại `f2190a67-2e7b-4a26-a46e-33a72198d70c` (kiểm trực tiếp 04:25Z; đánh số boot do T01/T2/P3). Bundle P2 đợt này `index-Dv4FYc5Y.js` 1.863.604 B (pan289 ghi bundle từng pass — KHÁC DkcwVePQ đợt 288); cuối đợt mọi cờ arm gồm `STABILIZE_MART_Q` + `STABILIZE_SSD_AC` + `STABILIZE_LK_AD` = false (kiểm trực tiếp ~04:11Z).

**Kết quả chính:** (1) N2a #90 = HOLD UNMET 55/56 cả 3 run (run3 chạy lại sau GO/W1 vì bị watchdog kill khi marker DECODE lên giữa run), chỉ fail `N2a-pitch-artifact-440` như #70–#89. (2) **Arm AD (Q + Lucas–Kanade pyramidal, trục estimator dense optical flow, P1 PREREG-289 §1) BÁC theo preregister: pooled OLD stab10 16,27 (n=6, rep1 16,81 / rep2 15,73, lệch rep 1,08), stab9v 16,85 — pooled ≥ Q 15,62 tới +0,65; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** INVALID chính: **0** (shaky1080/bal tracked như tiền lệ, validity rep1 15/16, rep2 15/15). Khớp P1-289 từng số. (3) **B-289 rep1 stab10 21,52 — NGOÀI dải rep B 16,69–19,46 phía trên (static 2,04 ĐẠT neo; P1 static chính xác 2,0377) → KHÔNG cộng vào HỢP chính: tập HỢP chính GIỮ 25 run/18,66** (loại B-283/B-287/B-289; parent quyết). FPS sạch: đợt 289 **2 run sạch** (AD rep2 off 28,82 tỉ lệ 0,74; B off 34,21 tỉ lệ 0,61; AD rep1 off 7,80 loại) → script 25 run/0,61; cộng S rep1 sạch 0,54 từ probe JSON đợt 278 → **HỢP 26 run ≈ 0,61**. (4) Recon P2 bundle Dv4FYc5Y: tone 0/56 max **0,048245 dB** ĐẠT (biên 0,006755); VID 0/28 max 0,060334 dB ĐẠT, **vid head 2/4** (a −0,087, b −0,005, c −0,019, d −0,288) — chuỗi vid-head GIỮ 0; đồng hồ **3/44** → trigger (f)-266 vẫn kích hoạt (≤5/44, đợt 15); volkey 8/8 max 0,1538 dB (thước P4) / 0,164 (thước P2); **kfvol W1' 4/4 theo CẢ HAI thước** (P4 max 0,0299, P2 max 0,0302, đều ≤ 0,0315) — **chuỗi kfvol 5→6 không phụ thuộc thước**. (5) **P4 tự báo 1 ứng viên F: F-289-P4-1** — ghi means script 03:26:29Z trong khoảng reboot-gap R1 [03:25:31Z, 03:31:16Z] khi marker /tmp đã bị wipe bởi reboot nhưng marker hidden_files + repo-1 còn stale (chi tiết §6; P3 đề xuất DECODE GIỮ 303, R1 parent quyết).

## §0. Kit + gate

- Kit `hidden_files/round289-p4/{scratch,snap-p1}`; `gate289.sh`/`check-gate289.sh` (sed từ 288, 18 đường marker DECODE/W1 gồm `/tmp/W1-ACTIVE` + `/tmp/DECODE-MEASURING`); gate CLEAR lần đầu 02:36:53Z. Mọi ghi/chạy đo đều gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` trong cùng lệnh ghi (kèm gate289.sh đầy đủ khi chạy đo, trừ lần F-289-P4-1 ở §6); N2a có watchdog poll marker 0,2 s, kill process-group ngay nếu marker lên giữa run — watchdog kích hoạt 1 lần (run3 lần đầu, §1).
- Scripts/tone/volkey/kfvol/wide/failstop 289 ghi xong **02:36Z, trước marker DECODE** (sed có kiểm soát từ 288). Means script sửa tay từ bản 288 gốc (không sed mù): giữ nguyên lịch sử 288 AC + B-288 đã cộng theo (j)-288, thêm H289/SNAP289/arm AD/RUNS AD+B-289/clean289/per_arm AD; py_compile OK (bản cuối 03:26Z — xem F-289-P4-1).
- Cửa DECODE-289 (P3 driver-289.log): smoke marker 02:42:12Z, driver đặt marker 02:45:42Z, **reboot 03:25:31Z giữa cửa**, resume 03:31:16Z đặt lại marker /tmp, **GO 03:47:33Z**. W1 mở ngay sau GO (marker repo-1/hidden_files/round289-t4 03:47:37Z), **W1 CLEAR 03:51:32Z** (gate289.sh). Ngoài F-289-P4-1, P4 không ghi file nào trong cửa DECODE/W1 — trong cửa chỉ poll đọc.

## §1. N2a #90 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity289-run.mjs`, `scripts/parity289-run-test.mjs`, `scripts/playfalse289-run.mjs`, `scripts/playfalse-trigger289.test.ts` (sed có kiểm soát từ 288).
- Run1 02:36:56–02:39:38Z, run2 02:39:41–02:41:16Z — cả hai xong trước marker DECODE 02:42:12Z. Run3 lần đầu 02:41:16Z, **watchdog kill 02:42:12Z khi marker /tmp/DECODE-MEASURING lên giữa run (rc=143, killed=1 — đúng thiết kế fail-stop, không ghi report)**; chạy lại trọn sau GO+W1 CLEAR: 03:51:36–03:54:34Z. Cả 3 run hoàn chỉnh **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round289-p4/parity289-report-run{1,2,3}.json` (101.919 B mỗi file); md5 `4e1c840ff44ec8d04f91ef72179418a7` / `8b7ffd2339636e98ec47fc1e8e1a6e01` / `32850dfe4fa4d009572d4e5b030d8ec6`. N2a #90 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0; playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0; fail-stop rc=3 đúng kỳ vọng marker giả; wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–288. Tất cả chạy sau W1 CLEAR (~03:54–03:55Z, gate CLEAR trong cùng lệnh).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 log 0 B lúc 04:19Z (gate CLEAR trong cùng lệnh).

## §3. Yên / W1-289

- W1 mở 03:47:37Z ngay sau DECODE GO, CLEAR 03:51:32Z theo gate289.sh; P4 0 ghi trong W1 (N2a run3 chạy lại bắt đầu 03:51:36Z sau CLEAR). Verdict yên/W1 thuộc T4.

## §4. PAIRS / arm AD / B HỢP / FPS / H1

### 4.1 Arm AD — BÁC theo preregister

- P1 PREREG-289 §2 (viết trước run đầu): AD ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe/seek AD rep1 (headed-parity-runAD-retry1), AD rep2 (main-only) + B rep1 (main-only) vào `snap-p1/` (11 file, 04:14Z gate CLEAR), tính lại độc lập `means-289-p4.py` (chạy 04:14Z gate CLEAR rc=0, OLD khi có file -OLD).
- **AD rep1 stab10 16,81** (stab15 16,19, stab21 15,76, stab9v 16,25, bal 17,72, none 1,95; validity 15/16 played — shaky1080/bal tiền lệ, settle exact 3/stable 13, overshoot 0,202; FPS off 7,80/stab10 5,39 — KHÔNG sạch). **AD rep2 stab10 15,73** (stab15 17,94, stab21 18,64, stab9v 17,44, bal 16,23, none 2,07; validity 15/15 main-only; settle 5/10, overshoot 0,091; FPS off 28,82/stab10 21,21 — SẠCH, tỉ lệ 0,74). Lệch rep **1,08**.
- **Pooled AD: stab10 16,27 (sd 1,93, khoảng 14,37–19,67, n=6), stab9v 16,85 (sd 2,61), bal 16,82, none 2,01.** AD−Q = +0,65 stab10 / +1,31 stab9v (so R 15,68 / S 16,10 / T 17,00 / U 16,71 / V 17,71 / W 16,31 / X 16,73 / Y 15,77 / Z 18,40 / AA 17,42 / AB 16,60 / AC 18,61 / AD 16,27 — gần Q nhất từ sau Y/R nhưng vẫn bác); AD−B(HỢP chính 25 run) = −2,39/−1,27. **Theo §2: AD BÁC** (16,27 ≥ 15,62) — LK offline gap1 snap 4,57 không chuyển thành MAE browser, cùng mẫu P/W/X/Y/Z/AA/AB/AC; trục estimator dense optical flow đóng ở dạng LK toàn cục này. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Khớp P1-289 từng số (rep1 16,81 / rep2 15,73 / pooled 16,27). Static AD 2,04/2,04. INVALID chính = **0**.

### 4.2 B-verify 289 + tập rep B HỢP chính

- B-verify 289 (main-only, mọi cờ arm false gồm LK_AD=false): **stab10 21,52** (stab15 20,05, stab21 17,21, stab9v 19,59, bal 18,31, none 20,74; validity 15/15; settle 5/10, overshoot 0,133; **off 34,21/stab10 20,75 SẠCH**, tỉ lệ 0,61). Static B **2,04** (neo 2,037±0,001 ĐẠT làm tròn 2 chữ số của means script; P1 chính xác 2,0377). Stab10 **NGOÀI dải rep B 16,69–19,46 phía trên** — cùng phía B-283 (20,02) đã bị loại; khác B-287 (16,30 dưới sàn).
- **Đề xuất P4: KHÔNG cộng B-289 vào tập HỢP chính theo cùng tiêu chí trong-dải → tập HỢP chính GIỮ 25 run, n=75, stab10 pooled 18,66, stab9v 18,12** (parent quyết; neo 25 run/18,66 theo (j)-288). Means script đợt này còn gồm B-289 trong RUNS nên arm B script = 26 run/18,77 — đó là số script thô, KHÔNG phải HỢP chính đề xuất; đợt sau loại B-289 khỏi RUNS như B-283/B-287.
- FPS sạch gộp: đợt 289 **2 run sạch** (AD rep2 0,74; B 0,61; AD rep1 off <18 loại) → means script **25 run/0,61**; cộng S rep1 sạch 0,54 từ probe JSON 278 → **HỢP 26 run ≈ 0,61**; verdict KHÔNG ĐẠT 1,00× không đổi.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–288: P1 đã đo trọn AD rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **F-289-P4-1 (ứng viên, parent/T4 phán):** 03:26:29Z P4 ghi sửa `means-289-p4.py` (thêm clean289, py_compile) trong khoảng reboot-gap R1 [03:25:31Z, 03:31:16Z]. Gate-check trong lệnh chỉ kiểm `/tmp/W1-ACTIVE` + `/tmp/DECODE-MEASURING` — cả hai vắng vì /tmp bị wipe bởi reboot 03:25:31Z — nhưng marker `hidden_files/DECODE-MEASURING` + `repo-1/DECODE-MEASURING` (mtime 02:45:42Z) còn stale trên đĩa; P4 không chạy gate289.sh đầy đủ trong lệnh đó nên không thấy. File ghi là kit scratch của chính lane, không phải repo-1; không có đo DECODE nào đang chạy tại thời điểm đó (driver chết theo reboot, resume 03:31:16Z; P3 đề xuất DECODE GIỮ 303 với R1 parent quyết, repo-1 đổi trong cửa = 0 file). P4 tự báo để parent/T4 phán F hay caveat reboot-gap — không tự kết luận sạch.
- Ngoài lần trên: N2a run1/run2 + mọi script (trừ means bản cuối) xong trước marker DECODE 02:42:12Z; watchdog kill run3 đúng lúc marker lên; trong cửa DECODE [02:42:12Z, 03:47:33Z] và W1 [03:47:37Z, 03:51:32Z] P4 chỉ poll đọc, 0 ghi khác. Sau W1 CLEAR mọi ghi qua gate CLEAR trong cùng lệnh (N2a run3 03:51Z, guards 03:54Z, tone 03:58Z, snapshot/means 04:14Z, tsc 04:19Z, volkey 04:21Z, kfvol 04:23Z). Parent/T3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle Dv4FYc5Y (đổi từ DkcwVePQ)

P2-289 đo trên bundle `index-Dv4FYc5Y.js` (pan289 ghi bundle từng pass). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–288, phán (i)-282/(i)-283: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone289-p4.py`, 03:58:26Z gate CLEAR rc=0; `pan289{a-d}-results.json` + `render289-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,048245 dB** (lần b, stereo-mp3-steps, pan −0,5) → ĐẠT (288: 0,051786 — chuỗi tone 42→43 nếu parent tính qua flip bundle; biên còn 0,006755 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,060334 dB** (lần a, vid-mp4-steps-long, pan 1) → ĐẠT (288: 0,078468). **VID cửa sổ đầu: a −0,086953, b −0,004642, c −0,018774, d −0,288211 — 2/4 ĐẠT** (chuỗi vid-head 4/4 GIỮ 0; a/d vượt ngưỡng 0,05). SWEEP dropout thực [0,0,0,0].
- **Đồng hồ** (P4 chạy lại `clock289.py` của P2 trên pan a–d + q1–q7, đọc đối chiếu; P2 là thẩm quyền): **3/44 case ≥0,90×** (diff trung bình +0,043, bundle Dv4FYc5Y ghi từng pass; 3 case đạt đều ở pass q6) → KHÔNG ĐẠT chuẩn (ii); **trigger (f)-266 vẫn KÍCH HOẠT đợt 15** (3/44 ≤ 5/44; 288: 0/44).
- **Volkey** (`volkey289-p4.py`, 04:21Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1046 / 0,0858 / 0,1381 / 0,1424 / 0,1538 / 0,1436 / 0,1131 / 0,1508 dB → **8/8 ĐẠT, max 0,1538 dB** (run5) theo thước P4. P2 analyze báo max từng run 0,096–0,164 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol289-p4.py`, 04:23Z gate CLEAR rc=0; 4 run `kfvol289-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0287 / 0,0290 / 0,0275 / 0,0299 → **4/4 ≤ 0,0315, max 0,0299**; P2 analyze W1' v2 max 0,0277 / 0,0292 / 0,0302 / 0,0229 → **4/4 ≤ 0,0315, max 0,0302**. **Hai thước cùng verdict đợt này** (chuỗi kfvol ≤0,0315: **5→6 theo cả hai thước**). W1-head v2 max (P4): run1 0,1518, run2 0,1557, run3 0,1110, run4 0,1585 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0531 / 0,0475 / 0,0575 / 0,0600.

## §8. Push #12 — không đổi, chờ user

- Theo (q)-288: đợt 264–288 = 336 batch / 796 entry / 721 distinct / 710 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm AD). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND289_P4_LIMITS.md` (+ `.done`), `scripts/parity289-run.mjs`, `scripts/parity289-run-test.mjs`, `scripts/playfalse289-run.mjs`, `scripts/playfalse-trigger289.test.ts`.
- Kit `hidden_files/round289-p4/`: parity289-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 11 file snapshot AD/B; `scratch/` gồm gate289.sh, check-gate289.sh, run-n2a289.sh, means-289-p4.py + means289-p4-out.txt, tone/volkey/kfvol289-p4.py + out, wide-rederive-289.mjs + out, failstop289-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm AD BÁC theo preregister (pooled 16,27 ≥ Q 15,62, stab9v 16,85; lệch rep 1,08; INVALID chính 0) — trục estimator dense optical flow đóng ở dạng LK toàn cục; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-289 stab10 21,52 NGOÀI dải phía trên, static 2,04; đề xuất KHÔNG cộng vào HỢP chính → **tập rep B HỢP chính GIỮ 25 run/18,66** (loại B-283/B-287/B-289); FPS sạch đợt 289 2 run (AD rep2 0,74 + B 0,61), script 25 run/0,61, HỢP 26 run ≈0,61.
3. N2a #90 HOLD UNMET 55/56; DECODE GO 03:47:33Z sau reboot giữa cửa 03:25:31Z + resume, W1 03:47:37–03:51:32Z, P4 0 ghi trong DECODE/W1 ngoài **F-289-P4-1** tự báo ở §6 (ghi means script trong reboot-gap R1 khi marker /tmp bị wipe, marker hidden_files/repo-1 còn stale — parent/T4 phán).
4. Recon P2 bundle Dv4FYc5Y: tone 0/56 max 0,048245 ĐẠT (biên 0,006755); VID 0/28 max 0,060334, **vid head 2/4 — chuỗi GIỮ 0**; đồng hồ 3/44 trigger (f)-266 đợt 15; volkey 8/8 max 0,1538 (P4)/0,164 (P2); **kfvol W1' 4/4 cả hai thước max 0,0299 (P4)/0,0302 (P2) — chuỗi kfvol 5→6**.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-13T04:26:23Z, trước FREEZE): thân file trước dòng footer này 15944 B / md5 acca721b211f8f1226b728d4165a9829 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
