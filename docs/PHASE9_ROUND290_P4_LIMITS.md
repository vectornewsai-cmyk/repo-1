# PHASE9 ROUND290 P4 LIMITS — N2a #91 / PAIRS (arm AE BÁC + B-290 dưới dải) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-290-P4-n`. Đợt 290 mở 05:35:51Z 13/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z.

Neo: aggregate 289 `docs/PHASE9_ROUND289_LIMITS.md` §10+§14.2 ((i) tone max 0,048245 bundle Dv4FYc5Y chuỗi 42→43, vid head 2/4 chuỗi GIỮ 0, đồng hồ 3/44 trigger (f)-266 đợt 15, kfvol hai thước cùng 4/4 max 0,0299/0,0302 chuỗi 5→6; (j) arm AD BÁC pooled 16,27, Q 15,62 tốt nhất, tập rep B HỢP chính GIỮ 25 run/18,66 loại B-283/B-287/B-289; (q) parent-289 = 111, bàn giao P4-290: N2a #91 + PAIRS HỢP chính GIỮ 25 run/18,66 loại B-289 khỏi RUNS + kfvol thước P4 + recon P2) + `docs/PHASE9_ROUND289_P4_LIMITS.md`. Boot mở đợt 05:32:39Z / `8342a40f-2f18-4727-a2e5-d5da3771fc1c` (reboot ~3 phút trước đợt mở); **reboot cuối đợt 07:11:12Z** → boot hiện tại `60392758-ac92-4867-b7c0-26ea4b55e695` (kiểm trực tiếp 07:11:57Z; đánh số boot do T01/T2/T4). Bundle P2 đợt này vẫn `index-Dv4FYc5Y.js` (clock290 ghi bundle từng pass); cuối đợt `STABILIZE_MART_Q` + `STABILIZE_DEADBAND_AE` = false (kiểm trực tiếp trong stabilizePreview.ts ~07:18Z).

**Kết quả chính:** (1) N2a #91 = HOLD UNMET 55/56 cả 3 run, xong trọn TRƯỚC marker DECODE, chỉ fail `N2a-pitch-artifact-440` như #70–#90. (2) **Arm AE (Q + correction deadband 0,2 px, trục shaping phi tuyến, P1 PREREG-290) BÁC theo preregister: pooled OLD stab10 16,90 (n=6, rep1 16,34 / rep2 17,46, lệch rep 1,12), stab9v 16,58 — pooled ≥ Q 15,62 tới +1,28; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** INVALID chính: **0** (validity rep1 16/16, rep2 15/15). Khớp P1-290 từng số. (3) **B-290 rep1 stab10 16,64 — NGOÀI dải rep B 16,69–19,46 phía dưới, sát biên (thiếu 0,05; static 2,04 ĐẠT neo, P1 chính xác 2,0372) → đề xuất KHÔNG cộng vào HỢP chính: tập HỢP chính GIỮ 25 run/18,66** (loại B-283/B-287/B-289/B-290; parent quyết). FPS sạch: đợt 290 **2 run sạch** (AE rep2 off 43,46 tỉ lệ 0,64; B off 32,89 tỉ lệ 0,73; AE rep1 off 16,66 loại) → script 26 run/0,61; cộng S rep1 sạch 0,54 từ probe JSON đợt 278 → **HỢP 27 run ≈ 0,61**. (4) Recon P2 bundle Dv4FYc5Y: tone 0/56 max **0,046009 dB** ĐẠT (biên 0,008991, chuỗi đề xuất 43→44); VID 0/28 max 0,030162 dB ĐẠT, **vid head 4/4** (a −0,014, b −0,014, c −0,010, d −0,012) — chuỗi vid-head đề xuất 0→1; **đồng hồ 44/44** → trigger (f)-266 KHÔNG kích hoạt đợt này (289: 3/44); volkey 8/8 max 0,1530 dB (thước P4) / 0,164 (thước P2); **kfvol W1' 4/4 theo CẢ HAI thước** (P4 max 0,0300, P2 max 0,0291, đều ≤ 0,0315) — **chuỗi kfvol đề xuất 6→7 không phụ thuộc thước**. (5) **P4 tự báo 0 F đợt này** — gate kiểm mọi đường marker (28 đường, gồm stale 289) `|| exit 1` trước mọi lần ghi; 0 ghi trong cửa DECODE, W1 0 cửa thật.

## §0. Kit + gate

- Kit `hidden_files/round290-p4/{scratch,snap-p1}`; `gate290.sh`/`check-gate290.sh` (sed từ 289 + bổ sung marker stale round289-t4/p3, repo-1/hidden_files/W1-ACTIVE, round290-p2/t8/t9 — tổng 28 đường marker DECODE/W1 gồm `/tmp/W1-ACTIVE` + `/tmp/DECODE-MEASURING`); gate CLEAR lần đầu 05:36:48Z. Mọi ghi/chạy đo đều `bash gate290.sh || exit 1` trong cùng lệnh ghi (bài học F-289-P4-1 ứng viên R1: gate chỉ kiểm /tmp là chưa đủ); N2a có watchdog poll mọi marker 0,2 s, kill process-group ngay nếu marker lên giữa run — watchdog không kích hoạt đợt này.
- Scripts/tone/volkey/kfvol/wide/failstop 290 ghi xong **05:36–05:37Z, trước marker DECODE** (sed có kiểm soát từ 289). Means script sửa tay từ bản 289 gốc (không sed mù): giữ nguyên lịch sử 289 AD, **loại B-289 khỏi RUNS** theo (j)-289, thêm H290/SNAP290/arm AE/RUNS AE+B-290/clean290/per_arm AE; py_compile OK.
- Cửa DECODE-290 (P3 driver-290.log): smoke marker ~05:41Z, driver đặt marker 05:43:58Z, **GO 06:17:30Z** (5/5 att1: long/a/b/c/d). W1: **0 cửa thật** cả đợt (T4-290: yên #154 0 attempt, marker W1 không từng đặt; gate290 CLEAR mọi lần kiểm sau GO). Ngoài cửa DECODE P4 chỉ poll đọc. Reboot 07:11:12Z giữa volkey P2 (run7) — gate290 kiểm lại sau reboot vẫn CLEAR trên mọi đường (marker không stale), P2 resume run7/run8 + kfvol trên boot mới.

## §1. N2a #91 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity290-run.mjs`, `scripts/parity290-run-test.mjs`, `scripts/playfalse290-run.mjs`, `scripts/playfalse-trigger290.test.ts` (sed có kiểm soát từ 289).
- Run1 05:37:02–05:38:35Z, run2 05:38:36–05:39:18Z, run3 05:39:20–05:40:00Z — cả 3 xong trọn trước marker DECODE (~05:41Z), watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round290-p4/parity290-report-run{1,2,3}.json` (101.919 B mỗi file); md5 `5ec0b4ae08bf38abacfb2e3bbbfe36b1` / `3164bb31e26563de73ff7a072e3d33e3` / `0f3662527bf00dc6f48f51bd9d425a4f`. N2a #91 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0; playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0; wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–289. Tất cả chạy trước marker DECODE (~05:40Z, gate CLEAR trong cùng lệnh). Fail-stop rc=3 đúng kỳ vọng marker giả (06:20Z, gate CLEAR).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 log 0 B lúc 06:38–06:39Z (gate CLEAR trong cùng lệnh).

## §3. Yên / W1-290

- W1 0 cửa thật cả đợt (T4-290 là thẩm quyền: yên #154 0 attempt/0 lượt hợp lệ, suppressed GIỮ 179). P4 0 ghi trong DECODE; sau GO mọi ghi qua gate CLEAR 28 marker trong cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm AE / B HỢP / FPS / H1

### 4.1 Arm AE — BÁC theo preregister

- P1 PREREG-290 (viết 05:40Z trước run browser đầu): AE ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe AE rep1 (headed-parity-runAE-retry1), AE rep2 (main-only) + B rep1 (main-only) vào `snap-p1/` (10 file, 06:37Z gate CLEAR; seek AE thiếu do script seek P1 trỏ nhầm headed-parity-runAD — seek-compare AE = None trong means, không ảnh hưởng pooled), tính lại độc lập `means-290-p4.py` (chạy 06:37Z gate CLEAR rc=0, OLD khi có file -OLD).
- **AE rep1 stab10 16,34** (stab15 17,83, stab21 16,53, stab9v 16,90, bal 15,16, none 13,59; validity 16/16; settle exact 4/stable 12, overshoot 0,096; FPS off 16,66/stab10 7,08 — KHÔNG sạch). **AE rep2 stab10 17,46** (stab15 15,19, stab21 16,14, stab9v 16,26, bal 15,02, none 1,85; validity 15/15 main-only; settle 4/11, overshoot 0,111; FPS off 43,46/stab10 27,75 — SẠCH, tỉ lệ 0,64). Lệch rep **1,12**. None rep1 13,59 cao nhưng B rep1 none 13,69 tương đương (spread noise-control 0,10) — không phải AE riêng.
- **Pooled AE: stab10 16,90 (sd 1,21, khoảng 15,75–18,78, n=6), stab9v 16,58 (sd 2,21), bal 15,09, none 7,72.** AE−Q = +1,28 stab10 / +1,04 stab9v (so R 15,68 / S 16,10 / T 17,00 / U 16,71 / V 17,71 / W 16,31 / X 16,73 / Y 15,77 / Z 18,40 / AA 17,42 / AB 16,60 / AC 18,61 / AD 16,27 / AE 16,90); AE−B(HỢP chính 25 run) = −1,76/−1,54. **Theo preregister: AE BÁC** (16,90 ≥ 15,62) — deadband offline snap tốt nhẹ không chuyển thành MAE browser, cùng mẫu P/W/X/Y/Z/AA/AB/AC/AD; trục shaping deadband đóng ở dạng này. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Khớp P1-290 từng số (rep1 16,34 / rep2 17,46 / pooled 16,90). Static AE 2,04/2,04. INVALID chính = **0**.

### 4.2 B-verify 290 + tập rep B HỢP chính

- B-verify 290 (main-only, mọi cờ arm false gồm DEADBAND_AE=false): **stab10 16,64** (stab15 14,97, stab21 17,22, stab9v 16,28, bal 17,64, none 13,69; validity 15/15; settle 9/6, overshoot 0,060; **off 32,89/stab10 24,07 SẠCH**, tỉ lệ 0,73). Static B **2,04** (neo 2,037±0,001 ĐẠT làm tròn 2 chữ số của means script; P1 chính xác 2,0372). Stab10 **NGOÀI dải rep B 16,69–19,46 phía dưới, sát biên** (thiếu 0,05) — cùng phía B-287 (16,30 dưới sàn) đã bị loại; khác B-289 (21,52 trên trần).
- **Đề xuất P4: KHÔNG cộng B-290 vào tập HỢP chính theo cùng tiêu chí trong-dải → tập HỢP chính GIỮ 25 run, n=75, stab10 pooled 18,66, stab9v 18,12** (parent quyết; neo 25 run/18,66 theo (j)-289). Means script đợt này còn gồm B-290 trong RUNS nên arm B script = 26 run/18,58 — đó là số script thô, KHÔNG phải HỢP chính đề xuất; đợt sau loại B-290 khỏi RUNS như B-283/B-287/B-289. B-289 đã loại khỏi RUNS đợt này đúng bàn giao.
- FPS sạch gộp: đợt 290 **2 run sạch** (AE rep2 0,64; B 0,73; AE rep1 off <18 loại) → means script **26 run/0,61** (clean289 chỉ còn AD rep2 sau khi loại B-289 khỏi RUNS); cộng S rep1 sạch 0,54 từ probe JSON 278 → **HỢP 27 run ≈ 0,61**; verdict KHÔNG ĐẠT 1,00× không đổi. (P1-290 ghi pooled sạch script 27 run/0,61 theo nhãn gồm S — cùng tập, khác nhãn.)

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–289: P1 đã đo trọn AE rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **P4 tự báo 0 F đợt 290.** Mọi ghi đều `bash gate290.sh || exit 1` kiểm 28 đường marker (gồm /tmp, hidden_files, repo-1, repo-1/hidden_files, round290-t4/p3/p1/p2/t2/t56/t8/t9, stale round289-t4/p3) trong cùng lệnh — vá trực tiếp lỗ hổng F-289-P4-1. N2a 3/3 + guards xong trước marker DECODE; trong cửa DECODE [~05:41Z, 06:17:30Z] P4 chỉ poll đọc, 0 ghi; W1 0 cửa thật nên không có cửa W1 để vi phạm; sau GO mọi ghi (means/snapshot 06:37Z, tsc 06:38Z, tone ~07:00Z, volkey/kfvol 07:18Z, LIMITS này) đều gate CLEAR trong cùng lệnh. Reboot 07:11:12Z không tạo ghi nào của P4 trong khoảng reboot-gap (P4 đang poll đọc; gate kiểm lại sau reboot CLEAR mọi đường). Parent/P3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle Dv4FYc5Y (không đổi)

P2-290 đo trên bundle `index-Dv4FYc5Y.js` (clock290 ghi bundle từng pass a–d/q1–q7; pan 06:50–06:58Z sau DECODE GO, volkey 06:59–07:14Z qua reboot 07:11:12Z, kfvol 07:16–07:17Z). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–289, phán (i)-282/(i)-283: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone290-p4.py`, ~07:00Z gate CLEAR rc=0; `pan290{a-d}-results.json` + `render290-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,046009 dB** (lần d, stereo-mp3-steps, pan −0,5) → ĐẠT (289: 0,048245 — chuỗi tone đề xuất 43→44; biên còn 0,008991 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,030162 dB** (lần b, vid-mp4-steps-long, pan 1) → ĐẠT (289: 0,060334). **VID cửa sổ đầu: a −0,014138, b −0,013698, c −0,010385, d −0,011823 — 4/4 ĐẠT** (chuỗi vid-head đề xuất 0→1; mean ct đầu ~0,69 s cả 4 lần theo head290-analysis — sạch dù ct cao, cơ chế lag-ct không dự đoán bẩn đợt này). SWEEP dropout thực [0,0,0,0]. Khớp P2 max290-results từng số.
- **Đồng hồ** (đọc đối chiếu `clock290-results.txt` của P2, P2 là thẩm quyền): **44/44 case ≥0,90×** (diff trung bình −0,000, bundle Dv4FYc5Y ghi từng pass) → ĐẠT chuẩn (ii) đợt này; **trigger (f)-266 KHÔNG kích hoạt** (44/44 > 5/44; 289: 3/44 đợt 15).
- **Volkey** (`volkey290-p4.py`, 07:18Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1507 / 0,1505 / 0,1491 / 0,1502 / 0,1508 / 0,1477 / 0,1530 / 0,1499 dB → **8/8 ĐẠT, max 0,1530 dB** (run7) theo thước P4. P2 analyze báo max từng run 0,158–0,164 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R. (Run7/run8 đo sau reboot 07:11:12Z trên boot mới.)
- **Kfvol** (`kfvol290-p4.py`, 07:18Z gate CLEAR rc=0; 4 run `kfvol290-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0274 / 0,0262 / 0,0288 / 0,0300 → **4/4 ≤ 0,0315, max 0,0300**; P2 analyze W1' v2 max 0,0288 / 0,0291 / 0,0247 / 0,0241 → **4/4 ≤ 0,0315, max 0,0291**. **Hai thước cùng verdict đợt này** (chuỗi kfvol ≤0,0315 đề xuất: **6→7 theo cả hai thước**). W1-head v2 max (P4): run1 0,1551, run2 0,0058, run3 0,1070, run4 0,0042 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0730 / 0,0352 / 0,0385 / 0,0330.
- **Postfix:** P2 postfix đang chạy lúc P4 viết (measure run1–8 xong 07:18–07:19Z, duck đang chạy 07:20Z; P2 LIMITS chưa nộp) — P4 không tự phán postfix, parent/T10 lấy verdict từ P2-290. Chuỗi postfix sạch đang 0 sau 289 (7/8).

## §8. Push #12 — không đổi, chờ user

- Theo (q)-289: đợt 264–289 = 350 batch / 828 entry / 751 distinct / 740 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm AE). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND290_P4_LIMITS.md` (+ `.done`), `scripts/parity290-run.mjs`, `scripts/parity290-run-test.mjs`, `scripts/playfalse290-run.mjs`, `scripts/playfalse-trigger290.test.ts`.
- Kit `hidden_files/round290-p4/`: parity290-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 10 file snapshot AE/B; `scratch/` gồm gate290.sh, check-gate290.sh, run-n2a290.sh, means-290-p4.py + means290-p4-out.txt, tone/volkey/kfvol290-p4.py + out, wide-rederive-290.mjs + out, failstop290-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm AE BÁC theo preregister (pooled 16,90 ≥ Q 15,62, stab9v 16,58; lệch rep 1,12; INVALID chính 0) — trục shaping deadband đóng; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-290 stab10 16,64 NGOÀI dải phía dưới sát biên, static 2,04; đề xuất KHÔNG cộng vào HỢP chính → **tập rep B HỢP chính GIỮ 25 run/18,66** (loại B-283/B-287/B-289/B-290); FPS sạch đợt 290 2 run (AE rep2 0,64 + B 0,73), script 26 run/0,61, HỢP 27 run ≈0,61.
3. N2a #91 HOLD UNMET 55/56 (3/3 trước DECODE); DECODE GO 06:17:30Z, W1 0 cửa thật, P4 0 F (gate 28 marker `|| exit 1` mọi lần ghi); reboot trước đợt mở 05:32:39Z + reboot cuối đợt 07:11:12Z.
4. Recon P2 bundle Dv4FYc5Y: tone 0/56 max 0,046009 ĐẠT (biên 0,008991, chuỗi đề xuất 43→44); VID 0/28 max 0,030162, **vid head 4/4 — chuỗi đề xuất 0→1**; **đồng hồ 44/44, trigger (f)-266 không kích hoạt**; volkey 8/8 max 0,1530 (P4)/0,164 (P2); **kfvol W1' 4/4 cả hai thước max 0,0300 (P4)/0,0291 (P2) — chuỗi kfvol đề xuất 6→7**; postfix chờ P2-290.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-13T07:21:38Z, trước FREEZE): thân file trước dòng footer này 16289 B / md5 d0e10c54087bfdd7a87a4c134b28614a — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
