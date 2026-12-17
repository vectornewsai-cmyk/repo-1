# PHASE9 ROUND293 P4 LIMITS — N2a #94 / PAIRS (arm AH BÁC + B-293 trong dải) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-293-P4-n`. Đợt 293 mở 14:35:51Z 13/12/2026; FREEZE 16:35Z; hạn cứng 17:35Z.

Neo: aggregate 292 `docs/PHASE9_ROUND292_LIMITS.md` §10+§14.2(q) (N2a #93 HOLD UNMET 55/56; arm AG BÁC pooled 16,69, Q 15,62 tốt nhất, H1 mở; B-292 20,07 ngoài dải không cộng, tập rep B HỢP chính GIỮ 26 run/18,63; tone max 0,047310 chuỗi 45→46, vid head 1/4 chuỗi GIỮ 0, đồng hồ 0/44 trigger kích hoạt, kfvol hai thước 4/4 chuỗi 8→9; (n)/(p)(8): ứng viên S1 đợt 292 phán caveat flush 0 F nhưng P4 không khởi process có thể flush vào S1; (q) bàn giao P4-293: N2a #94 + PAIRS HỢP chính GIỮ 26 run + recon P2) + `docs/PHASE9_ROUND292_P4_LIMITS.md`. Boot mở đợt 14:35:08Z / `002c376c-8ae0-4905-9939-3da91723111d` (kiểm trực tiếp 14:36Z và 15:44Z, reboot ngay trước đợt mở, không reboot giữa đợt tới lúc viết). Bundle P2 đợt này vẫn `index-Dv4FYc5Y.js` (clock293 ghi bundle từng pass a–d/q1–q7); cuối đợt `STABILIZE_MART_Q` + `STABILIZE_DOG_AG` + `STABILIZE_ECC_AH` = false (kiểm trực tiếp trong stabilizePreview.ts 15:34Z).

**Kết quả chính:** (1) N2a #94 = HOLD UNMET 55/56 cả 3 run, xong trọn TRƯỚC marker DECODE, chỉ fail `N2a-pitch-artifact-440` như #70–#93. (2) **Arm AH (Q + ECC similarity motion model, trục mô hình chuyển động tham số, P1 PREREG-293) BÁC theo preregister: pooled OLD stab10 16,43 (n=6, rep1 16,16 / rep2 16,71, lệch rep 0,55), stab9v 16,24 — pooled ≥ Q 15,62 tới +0,81; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** INVALID: rep1 1 ngoài stab10 (bal-t1 tracked 6 theo P1; validity P4 15/16 played), rep2 0 (15/15) — khớp P1-293 từng số. (3) **B-293 rep1 stab10 18,33 — TRONG dải rep B 16,69–19,46, static 2,0368 ĐẠT neo (P1) → đề xuất CỘNG vào HỢP chính: tập HỢP chính 26 → 27 run, stab10 pooled 18,61, stab9v 17,99** (parent quyết; B-292 đã loại khỏi RUNS theo (j)-292 nên arm B script đợt này = đúng tập HỢP đề xuất 27 run/18,61). FPS sạch: đợt 293 **2 run sạch mới** (AH rep2 off 23,89 tỉ lệ 0,52, B off 39,18 tỉ lệ 0,52; AH rep1 off 6,62 loại) → script 28 run/0,59; cộng S rep1 sạch 0,54 từ probe JSON đợt 278 → **HỢP 29 run ≈ 0,59**; verdict KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Dv4FYc5Y: tone 0/56 max **0,051440 dB** ĐẠT (biên 0,003560, chuỗi đề xuất 46→47); VID 0/28 max 0,068724 dB ĐẠT, **vid head 2/4** (a −0,205, d −0,086 vượt 0,05; b +0,019, c −0,008 đạt) — chuỗi vid-head GIỮ 0; **đồng hồ 2/44** → trigger (f)-266 TIẾP TỤC kích hoạt (292: 0/44); volkey 8/8 max 0,1491 dB (thước P4) / 0,160 (thước P2); **kfvol W1' hai thước LỆCH verdict: P4 3/4 max 0,0342 (run2 vượt 0,0315), P2 4/4 max 0,0314 — chuỗi kfvol theo thước chặt hơn đề xuất 9→0** (tiền lệ phán (i)-282/(i)-283). (5) **P4 tự báo 0 F đợt này** — mọi process đo xong trước marker DECODE 14:44:51Z (ghi cuối 14:41:10Z), không process nào còn sống để flush vào S1 theo (p)(8)-292; gate kiểm mọi đường marker (40 đường, gồm stale 292) `|| exit 1` trước mọi lần ghi; W1 0 cửa thật tới lúc viết.

## §0. Kit + gate

- Kit `hidden_files/round293-p4/{scratch,snap-p1}`; `gate293.sh` (40 đường marker DECODE/W1: /tmp, repo-1, repo-1/hidden_files, hidden_files gốc, round293-{t4,p3,p1,p2,t2,t56,t8,t9}, stale round292 cùng lane) + `check-gate293.sh` (sed có kiểm soát từ 292); gate CLEAR lần đầu 14:37:11Z (kiểm inline mọi đường trước khi tạo kit). Mọi ghi/chạy đo đều `bash gate293.sh || exit 1` trong cùng lệnh ghi; N2a + guards có watchdog poll marker 0,2 s, kill process-group ngay nếu marker lên giữa run — watchdog không kích hoạt đợt này.
- Scripts/tone/volkey/kfvol/wide/failstop 293 ghi xong **14:37–14:41Z, trước marker DECODE** (sed có kiểm soát từ 292; hình học playfalse 292,73 giữ nguyên). Means script sửa tay từ bản 292 gốc (không sed mù, ghi sau GO 15:14Z): loại B-292 khỏi RUNS theo (j)-292, thêm H293/SNAP293/arm AH/RUNS AH+B-293/clean293/per_arm AH; py_compile OK.
- Cửa DECODE-293 (P3 driver-293.log): driver đặt marker **14:44:51Z**, **GO 15:13:07Z** (5/5 att1: long/a/b/c/d, kết thúc bình thường). Mọi ghi P4 trước marker xong 14:41:10Z — không process P4 nào sống qua marker. W1: **0 cửa thật** tới lúc viết (không marker W1 nào hiện trong mọi lần gate kiểm; T4-293 là thẩm quyền yên #157). Trong cửa DECODE P4 chỉ poll đọc.

## §1. N2a #94 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity293-run.mjs`, `scripts/parity293-run-test.mjs`, `scripts/playfalse293-run.mjs`, `scripts/playfalse-trigger293.test.ts` (sed có kiểm soát từ 292).
- Run1 14:37:16–14:38:31Z, run2 14:38:31–14:39:35Z, run3 14:39:35–14:40:28Z — cả 3 xong trọn trước marker DECODE (14:44:51Z), watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round293-p4/parity293-report-run{1,2,3}.json` (101.918/101.918/101.919 B); md5 `51fec3e56c61c9c7081d0c2f71f68e16` / `e433c499634c0b1ff1d5eaf0964c9c1a` / `74d0ec4c5d11759fe7c414a4d27c1907`. N2a #94 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0 (14:40:34–14:40:38Z); playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0 (14:40:38–14:40:52Z) — cả hai chạy trước marker DECODE với watchdog kill process-group nếu marker lên (không kích hoạt; khác đợt 292 ở chỗ process kết thúc 3 phút 59 giây trước marker, không còn gì để flush vào S1). wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–292, chạy 14:41:09Z trước marker. Fail-stop rc=3 đúng kỳ vọng marker giả (14:41:10Z, gate CLEAR).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 log 0 B lúc 15:43–15:44Z (gate CLEAR trong cùng lệnh).

## §3. Yên / W1-293

- W1 0 cửa thật tới lúc viết (không marker W1 hiện; T4-293 là thẩm quyền yên #157/suppressed). P4 0 ghi trong DECODE và 0 process sống qua marker; sau GO mọi ghi qua gate CLEAR 40 marker trong cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm AH / B HỢP / FPS / H1

### 4.1 Arm AH — BÁC theo preregister

- P1 PREREG-293 (viết trước run browser đầu): AH ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe AH rep1 (headed-parity-runAH-retry1), AH rep2 (headed-parity-runAH) + B rep1 (headed-parity-runB) vào `snap-p1/` (12 file gồm seek cả ba, 15:30Z/15:34Z gate CLEAR), tính lại độc lập `means-293-p4.py` (chạy 15:34Z gate CLEAR rc=0, OLD khi có file -OLD).
- **AH rep1 stab10 16,16** (stab15 15,31, stab21 15,05, stab9v 15,51, bal 15,54, none 16,81; validity 15/16 played — 1 INVALID ngoài stab10 theo P1: bal-t1 tracked 6; settle exact 2/stable 14, overshoot 0,165; FPS off 6,62/stab10 4,86 — KHÔNG sạch). **AH rep2 stab10 16,71** (stab15 16,18, stab21 18,01, stab9v 16,97, bal 12,60, none 1,95; validity 15/15; settle 7/8, overshoot 0,076; FPS off 23,89/stab10 12,47 — SẠCH, tỉ lệ 0,52). Lệch rep **0,55**. None rep1 16,81 vs B rep1 none 13,59, rep2 1,95 (spread khung lấy mẫu, không phải nhiễu pipeline).
- **Pooled AH: stab10 16,43 (sd 1,31, khoảng 14,64–18,12, n=6), stab9v 16,24 (sd 2,02), bal 13,77, none 9,38.** AH−Q = +0,81 stab10 / +0,70 stab9v (so R 15,68 / S 16,10 / T 17,00 / U 16,71 / V 17,71 / W 16,31 / X 16,73 / Y 15,77 / Z 18,40 / AA 17,42 / AB 16,60 / AC 18,61 / AD 16,27 / AE 16,90 / AF 16,52 / AG 16,69 / AH 16,43); AH−B(script 27 run) = −2,18/−1,75. **Theo preregister: AH BÁC** (16,43 ≥ 15,62; INVALID rep1 1 trong trần nhưng pooled đã quyết) — bench offline ECC tốt hơn mạnh mọi gap (gap1 snap 11,63 → 5,18) không chuyển thành MAE browser, đúng caveat tiền lệ AD P1 đăng ký trước; trục mô hình similarity đóng ở dạng ECC 64×36 này. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Khớp P1-293 từng số (rep1 16,16 / rep2 16,71 / pooled 16,43). Static AH/B 2,04 (P1 chính xác B 2,0368, AH rep1 OLD 2,0376).

### 4.2 B-verify 293 + tập rep B HỢP chính

- B-verify 293 (main-only, mọi cờ arm false gồm ECC_AH=false): **stab10 18,33** (stab15 13,76, stab21 16,33, stab9v 16,14, bal 18,27, none 13,59; validity 15/15; settle 5/10, overshoot 0,075; **off 39,18/stab10 20,52 SẠCH tỉ lệ 0,52**). Static B **2,0368** (neo 2,037±0,001 ĐẠT, P1 chính xác). Stab10 **TRONG dải rep B 16,69–19,46** — đủ điều kiện cộng theo tiêu chí trong-dải đã đăng ký.
- **Đề xuất P4: CỘNG B-293 vào tập HỢP chính → tập HỢP chính 26 → 27 run, n=81, stab10 pooled 18,61, stab9v 17,99** (parent quyết; loại B-283/B-287/B-289/B-290/B-292 giữ nguyên). Means script đợt này đã loại B-292 khỏi RUNS và gồm B-293 nên arm B script = 27 run/18,61 (stab9v 17,99) — đúng bằng tập HỢP đề xuất, không còn chênh như đợt 292.
- FPS sạch gộp: đợt 293 **2 run sạch mới** (AH rep2 0,52 + B 0,52; AH rep1 off 6,62 loại) → means script **28 run/0,59**; cộng S rep1 sạch 0,54 từ probe JSON 278 → **HỢP 29 run ≈ 0,59**; verdict KHÔNG ĐẠT 1,00× không đổi.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–292: P1 đã đo trọn AH rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **P4 tự báo 0 F đợt 293.** Mọi ghi đều `bash gate293.sh || exit 1` kiểm 40 đường marker (gồm /tmp, hidden_files, repo-1, repo-1/hidden_files, round293-t4/p3/p1/p2/t2/t56/t8/t9, stale round292 cùng lane) trong cùng lệnh. N2a 3/3 + parity-test + playfalse + wide + fail-stop xong trước marker DECODE 14:44:51Z (ghi cuối 14:41:10Z, watchdog không kích hoạt, 0 process P4 sống qua marker — đáp ứng (p)(8)-292 không khởi process flush vào S1); trong cửa DECODE [14:44:51Z, 15:13:07Z] P4 chỉ poll đọc, 0 ghi; W1 0 cửa thật tới lúc viết nên không có cửa W1 để vi phạm; sau GO mọi ghi (means script 15:14Z, tone 15:18Z, snapshot AH 15:30Z, snapshot B + means-run 15:34Z, volkey 15:41Z, kfvol 15:43Z, tsc 15:44Z, LIMITS này) đều gate CLEAR trong cùng lệnh. Parent/P3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle Dv4FYc5Y (không đổi)

P2-293 đo trên bundle `index-Dv4FYc5Y.js` (clock293 ghi bundle từng pass a–d/q1–q7; pan 15:13–15:17Z sau DECODE GO, volkey tới 15:40Z, kfvol 15:40–15:42Z). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–292, phán (i)-282/(i)-283: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone293-p4.py`, 15:18Z gate CLEAR rc=0; `pan293{a-d}-results.json` + `render293-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,051440 dB** (lần c, stereo-wav-steps, pan −0,5) → ĐẠT (292: 0,047310 — chuỗi tone đề xuất 46→47; biên còn 0,003560 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,068724 dB** (lần c, vid-mp4-steps-long, pan −0,5) → ĐẠT (292: 0,096510). **VID cửa sổ đầu: a −0,205, b +0,019, c −0,008, d −0,086 — 2/4 ĐẠT** (a/d vượt ngưỡng chuỗi 0,05; chuỗi vid-head GIỮ 0). SWEEP dropout thực [0,0,0,0]. Khớp P2 max293-results từng số.
- **Đồng hồ** (đọc đối chiếu `clock293-results.txt` của P2, P2 là thẩm quyền): **2/44 case ≥0,90×** (diff trung bình +0,041, bundle Dv4FYc5Y ghi từng pass) → KHÔNG ĐẠT chuẩn (ii) đợt này; **trigger (f)-266 TIẾP TỤC kích hoạt** (2/44 ≤ 5/44; 292: 0/44, 291: 2/44, 290: 44/44 không kích hoạt).
- **Volkey** (`volkey293-p4.py`, 15:41Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1198 / 0,1288 / 0,1460 / 0,1487 / 0,1486 / 0,1435 / 0,1491 / 0,1482 dB → **8/8 ĐẠT, max 0,1491 dB** (run7) theo thước P4. P2 analyze báo max từng run 0,130–0,160 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol293-p4.py`, 15:43Z gate CLEAR rc=0; 4 run `kfvol293-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0273 / 0,0342 / 0,0289 / 0,0255 → **3/4 ≤ 0,0315, max 0,0342 (run2 vượt)**; P2 analyze W1' v2 max 0,0287 / 0,0274 / 0,0314 / 0,0205 → **4/4 ≤ 0,0315, max 0,0314**. **Hai thước LỆCH verdict đợt này** (chuỗi kfvol ≤0,0315 đề xuất theo thước chặt hơn: **9→0**; thước P2 riêng thì 9→10). W1-head v2 max (P4): run1 0,1040, run2 0,0082, run3 0,0630, run4 0,0618 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0507 / 0,0344 / 0,0531 / 0,0330.
- **Postfix:** P2 postfix measure chưa xong lúc P4 viết (round293-p2-postfix đang chạy) — P4 không tự phán postfix, parent/T10 lấy verdict từ P2-293. Chuỗi postfix sạch đang 0 sau 292 (6/8).

## §8. Push #12 — không đổi, chờ user

- Theo (q)-292: đợt 264–292 = 392 batch / 925 entry / 841 distinct / 830 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm AH). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND293_P4_LIMITS.md` (+ `.done`), `scripts/parity293-run.mjs`, `scripts/parity293-run-test.mjs`, `scripts/playfalse293-run.mjs`, `scripts/playfalse-trigger293.test.ts`.
- Kit `hidden_files/round293-p4/`: parity293-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 12 file snapshot AH/B; `scratch/` gồm gate293.sh, check-gate293.sh, run-n2a293.sh, run-guard293.sh, means-293-p4.py + means293-p4-out.txt, tone/volkey/kfvol293-p4.py + out, wide-rederive-293.mjs + out, failstop293-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm AH BÁC theo preregister (pooled 16,43 ≥ Q 15,62, stab9v 16,24; lệch rep 0,55; INVALID rep1 1 ngoài stab10) — trục mô hình similarity ECC đóng ở dạng 64×36 này; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-293 stab10 18,33 TRONG dải, static 2,0368; đề xuất CỘNG → **tập rep B HỢP chính 26 → 27 run/18,61** (loại B-283/B-287/B-289/B-290/B-292); FPS sạch đợt 293 2 run mới 0,52, script 28 run/0,59, HỢP 29 run ≈0,59.
3. N2a #94 HOLD UNMET 55/56 (3/3 trước DECODE); DECODE marker 14:44:51Z GO 15:13:07Z, W1 0 cửa thật tới lúc viết, P4 0 F (gate 40 marker `|| exit 1` mọi lần ghi, 0 process sống qua marker); boot mở đợt 14:35:08Z.
4. Recon P2 bundle Dv4FYc5Y: tone 0/56 max 0,051440 ĐẠT (biên 0,003560, chuỗi đề xuất 46→47); VID 0/28 max 0,068724, **vid head 2/4 — chuỗi GIỮ 0**; **đồng hồ 2/44, trigger (f)-266 tiếp tục kích hoạt**; volkey 8/8 max 0,1491 (P4)/0,160 (P2); **kfvol W1' hai thước lệch verdict: P4 3/4 max 0,0342, P2 4/4 max 0,0314 — chuỗi kfvol đề xuất 9→0 theo thước chặt**; postfix chờ P2-293.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-13T15:46:45Z, trước FREEZE): thân file trước dòng footer này 16548 B / md5 6d65b92064256425bd60732425771d23 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
