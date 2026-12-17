# PHASE9 ROUND288 P4 LIMITS — N2a #89 / PAIRS (arm AC BÁC + B-288 trong dải) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-288-P4-n`. Đợt 288 mở 23:35:51Z 12/12/2026; FREEZE 01:35Z 13/12; hạn cứng 02:35Z.

Neo: aggregate 287 `docs/PHASE9_ROUND287_LIMITS.md` §10+§14.2 ((i) tone max 0,049473 bundle CsOB1g06 chuỗi 40→41, vid head 3/4 chuỗi GIỮ 0, đồng hồ 4/44 trigger (f)-266 đợt 13, kfvol hai thước cùng 4/4 max 0,0291 chuỗi 3→4; (j) arm AB BÁC pooled 16,60, Q 15,62 tốt nhất, tập rep B HỢP chính GIỮ 24 run/18,73 loại B-287; (q) parent-287 = 107, bàn giao P4-288: N2a #89 + PAIRS HỢP chính 24 run/18,73 + recon P2) + `docs/PHASE9_ROUND287_P4_LIMITS.md`. Boot đầu đợt: uptime -s 23:34:27Z 12/12, boot_id `2111f9e5-5dac-460f-86ab-2495887b8207` (kiểm trực tiếp 23:37Z và 00:15Z — không reboot giữa đợt tới lúc nộp; đánh số boot do T01/T2). Bundle P2 đợt này `index-DkcwVePQ.js` 1.863.593 B (clock288-results.txt ghi từng pass — KHÁC CsOB1g06 đợt 287); cuối đợt mọi cờ arm gồm `STABILIZE_MART_Q` + `STABILIZE_BIDIR_AB` + `STABILIZE_SSD_AC` = false (kiểm trực tiếp ~00:47Z).

**Kết quả chính:** (1) N2a #89 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#88. (2) **Arm AC (Q + SSD metric, trục metric khớp block, P1 PREREG-288 §1) BÁC theo preregister: pooled OLD stab10 18,61 (n=6, rep1 18,53 / rep2 18,69, lệch rep 0,16), stab9v 17,57 — pooled ≥ Q 15,62 tới +2,99; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** INVALID chính: **0** (shaky1080/bal tracked như tiền lệ, validity rep1 15/16, rep2 15/15). Khớp P1-288 từng số. (3) **B-288 rep1 stab10 16,95 — TRONG dải rep B 16,69–19,46 (static 2,04 ĐẠT neo; P1 static chính xác 2,0371) → đủ điều kiện cộng vào HỢP chính: tập HỢP chính đề xuất 24 → 25 run, n=75, stab10 pooled 18,66, stab9v 18,12 (loại B-283/B-287 như parent (j)-283/(j)-287) — parent quyết.** FPS sạch: đợt 288 **1 run sạch** (B off 20,31 tỉ lệ 0,43; AC rep1 off 8,10 / rep2 off 6,86 đều loại) → script 23 run/0,60; cộng S rep1 sạch 0,54 từ probe JSON đợt 278 → **HỢP 24 run ≈ 0,60**. (4) Recon P2 bundle DkcwVePQ: tone 0/56 max **0,051786 dB** ĐẠT (biên 0,003214); VID 0/28 max 0,078468 dB ĐẠT, **vid head 2/4** (a −0,004, b +0,025, c −0,132, d −0,088) — chuỗi vid-head GIỮ 0; đồng hồ **0/44** → trigger (f)-266 vẫn kích hoạt (≤5/44, đợt 14); volkey 8/8 max 0,1507 dB (thước P4) / 0,161 (thước P2); **kfvol W1' 4/4 theo CẢ HAI thước** (P4 max 0,0300, P2 max 0,0283, đều ≤ 0,0315) — **chuỗi kfvol 4→5 không phụ thuộc thước**. (5) **P4 không tự báo F nào đợt này** — N2a/guards/scripts xong trước marker DECODE, watchdog sẵn sàng không phải dùng; trong cửa DECODE chỉ poll đọc; W1 chưa thấy marker tới lúc nộp.

## §0. Kit + gate

- Kit `hidden_files/round288-p4/{scratch,snap-p1}`; `gate288.sh`/`check-gate288.sh` (sed từ 287, 18 đường marker DECODE/W1 gồm `/tmp/W1-ACTIVE` + `/tmp/DECODE-MEASURING`); gate CLEAR lần đầu 23:37:25Z. Mọi ghi/chạy đo đều gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` trong cùng lệnh ghi (kèm gate288.sh đầy đủ khi chạy đo); N2a có watchdog poll marker 0,2 s, kill process-group ngay nếu marker lên giữa run — watchdog không kích hoạt lần nào.
- Scripts/tone/volkey/kfvol/wide/failstop 288 ghi xong **23:37Z, trước marker DECODE** (sed có kiểm soát từ 287). Means script sửa tay từ bản 287 gốc (không sed mù): giữ nguyên lịch sử 287 AB, loại B-287 khỏi RUNS/HỢP chính theo parent (j)-287, thêm H288/SNAP288/arm AC/RUNS AC+B-288/clean288/per_arm AC; py_compile OK 23:41:20Z.
- Cửa DECODE-288: marker `hidden_files/DECODE-MEASURING` + `/tmp/DECODE-MEASURING` mtime 23:41:50Z (smoke), driver P3 đặt lại 23:44:55Z, **GO 00:14:59Z** (driver-288.log). P4 không ghi file nào trong cửa [23:41:50Z, 00:14:59Z] — ghi cuối trước cửa là means script 23:41:20Z; trong cửa chỉ poll đọc.
- Không reboot giữa đợt tới lúc nộp (boot 23:34:27Z nguyên vẹn 00:15Z). W1-288/yên: chưa thấy marker W1 tới lúc nộp; verdict yên/W1 thuộc T4.

## §1. N2a #89 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity288-run.mjs`, `scripts/parity288-run-test.mjs`, `scripts/playfalse288-run.mjs`, `scripts/playfalse-trigger288.test.ts` (sed có kiểm soát từ 287).
- Run1 23:37:28–23:38:36Z, run2 23:38:37–23:39:39Z, run3 23:39:39–23:40:42Z — **cả 3 run xong trước marker DECODE 23:41:50Z**, watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round288-p4/parity288-report-run{1,2,3}.json` (101.918/101.919/101.919 B); md5 `8dfd47c31418a30774d79faa3fb85466` / `4deeb4873a5dbf8a62f4e71e79eb0b65` / `e49ad16f73d2724e33dd3b62095f1a49`. N2a #89 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0; playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0; fail-stop rc=3 đúng kỳ vọng marker giả; wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–287. Tất cả xong trước marker DECODE (~23:41:06Z).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 log 0 B lúc 00:47Z (gate CLEAR trong cùng lệnh).

## §3. Yên / W1-288

- Chưa thấy marker W1 tới lúc nộp; P4 nộp đủ 3 cờ trước FREEZE; verdict yên/W1 thuộc T4.

## §4. PAIRS / arm AC / B HỢP / FPS / H1

### 4.1 Arm AC — BÁC theo preregister

- P1 PREREG-288 §2 (viết trước run đầu): AC ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe/seek AC rep1 (headed-parity-runAC-retry1), AC rep2 (main-only) + B rep1 (main-only) vào `snap-p1/` (11 file, 00:24–00:34Z gate CLEAR), tính lại độc lập `means-288-p4.py` (chạy 00:34Z gate CLEAR rc=0, OLD khi có file -OLD).
- **AC rep1 stab10 18,53** (stab15 15,55, stab21 18,34, stab9v 17,47, bal 16,21, none 1,86; validity 15/16 played — shaky1080/bal tiền lệ, settle exact 1/stable 15, overshoot 0,188; FPS off 8,10/stab10 5,92 — KHÔNG sạch). **AC rep2 stab10 18,69** (stab15 17,96, stab21 16,35, stab9v 17,67, bal 16,41, none 16,81; validity 15/15 main-only; settle 2/13, overshoot 0,147; FPS off 6,86/stab10 8,16 — KHÔNG sạch). Lệch rep **0,16**.
- **Pooled AC: stab10 18,61 (sd 1,64, khoảng 16,96–21,10, n=6), stab9v 17,57 (sd 2,46), bal 16,31, none 9,34.** AC−Q = +2,99 stab10 / +2,03 stab9v (so R 15,68 / S 16,10 / T 17,00 / U 16,71 / V 17,71 / W 16,31 / X 16,73 / Y 15,77 / Z 18,40 / AA 17,42 / AB 16,60 / AC 18,61 — tệ nhất từ R, chỉ hơn Z); AC−B(HỢP chính 25 run) = −0,05/−0,55. **Theo §2: AC BÁC** (18,61 ≥ 15,62) — SSD offline cải thiện gap1 (snap 11,63→9,01) không chuyển thành MAE browser, cùng mẫu P/W/X/Y/Z/AA/AB; trục metric khớp block đóng. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Khớp P1-288 từng số (rep1 18,53 / rep2 18,69 / pooled 18,61). Static AC 2,04/2,04. INVALID chính = **0**.

### 4.2 B-verify 288 + tập rep B HỢP chính

- B-verify 288 (main-only, mọi cờ arm false gồm SSD_AC=false): **stab10 16,95** (stab15 16,95, stab21 15,48, stab9v 16,46, bal 19,33, none 13,59; validity 15/15; settle 2/13, overshoot 0,133; **off 20,31/stab10 8,83 SẠCH**, tỉ lệ 0,43). Static B **2,04** (neo 2,037±0,001 ĐẠT làm tròn 2 chữ số của means script; P1 chính xác 2,0371). Stab10 **TRONG dải rep B 16,69–19,46** — khác B-283 (20,02 trên trần) và B-287 (16,30 dưới sàn) đều đã bị loại.
- **Đề xuất P4: CỘNG B-288 vào tập HỢP chính theo cùng tiêu chí trong-dải → tập HỢP chính 25 run, n=75, stab10 pooled 18,66 (sd 3,18, khoảng 12,20–26,04), stab9v 18,12, bal 18,50, none 9,51** (parent quyết; neo trước đợt 24 run/18,73 theo (j)-287).
- FPS sạch gộp: đợt 288 **1 run sạch** (B 0,43; AC cả hai rep off <18 loại) → means script **23 run/0,60**; cộng S rep1 sạch 0,54 từ probe JSON 278 → **HỢP 24 run ≈ 0,60**; verdict KHÔNG ĐẠT 1,00× không đổi.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–287: P1 đã đo trọn AC rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **Không có ứng viên F nào đợt 288.** N2a 3 run + guards (trừ tsc) + mọi script xong ~23:41Z, trước marker DECODE 23:41:50Z; watchdog sẵn sàng nhưng marker không lên giữa run nào của P4. Trong cửa DECODE [23:41:50Z, 00:14:59Z] P4 chỉ poll đọc, 0 ghi. Sau GO mọi ghi qua gate CLEAR trong cùng lệnh (tone 00:22Z, snapshot 00:24–00:34Z, means 00:34Z, volkey 00:45Z, kfvol 00:47Z, tsc 00:47Z). W1 chưa thấy marker tới lúc nộp. Parent/T3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle DkcwVePQ (đổi từ CsOB1g06)

P2-288 đo trên bundle `index-DkcwVePQ.js` (clock288-results.txt ghi bundle từng pass). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–287, phán (i)-282/(i)-283: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone288-p4.py`, 00:22:06Z gate CLEAR rc=0; `pan288{a-d}-results.json` + `render288-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,051786 dB** (lần b, stereo-mp3-steps, pan −0,5) → ĐẠT (287: 0,049473 — chuỗi tone 41→42 nếu parent tính qua flip bundle; biên còn 0,003214 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,078468 dB** (lần b, vid-mp4-steps-long, pan −0,5) → ĐẠT (287: 0,064256). **VID cửa sổ đầu: a −0,003600, b +0,024848, c −0,131675, d −0,087983 — 2/4 ĐẠT** (chuỗi vid-head 4/4 GIỮ 0; c/d vượt ngưỡng 0,05). SWEEP dropout thực [0,0,0,0]. Khớp `max288-results.txt` của P2 từng số (tone 0,051786 / vid 0,078468).
- **Đồng hồ** (`clock288-results.txt` P2, P4 đọc đối chiếu): **0/44 case ≥0,90×** (diff trung bình +0,050, bundle DkcwVePQ ghi từng pass) → KHÔNG ĐẠT chuẩn (ii); **trigger (f)-266 vẫn KÍCH HOẠT đợt 14** (0/44 ≤ 5/44; 287: 4/44). P2 là thẩm quyền đồng hồ.
- **Volkey** (`volkey288-p4.py`, 00:45Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1452 / 0,1457 / 0,1379 / 0,1392 / 0,1507 / 0,1497 / 0,1498 / 0,1501 dB → **8/8 ĐẠT, max 0,1507 dB** (run5) theo thước P4. P2 analyze báo max từng run 0,149–0,161 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol288-p4.py`, 00:47Z gate CLEAR rc=0; 4 run `kfvol288-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0290 / 0,0292 / 0,0279 / 0,0300 → **4/4 ≤ 0,0315, max 0,0300**; P2 analyze W1' v2 max 0,0236 / 0,0256 / 0,0283 / 0,0259 → **4/4 ≤ 0,0315, max 0,0283**. **Hai thước cùng verdict đợt này** (chuỗi kfvol ≤0,0315: **4→5 theo cả hai thước**). W1-head v2 max (P4): run1 0,0060, run2 0,1582, run3 0,0118, run4 0,1130 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0330 / 0,0674 / 0,0353 / 0,0400.

## §8. Push #12 — không đổi, chờ user

- Theo (q)-287: đợt 264–287 = 322 batch / 764 entry / 691 distinct / 680 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm AC). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND288_P4_LIMITS.md` (+ `.done`), `scripts/parity288-run.mjs`, `scripts/parity288-run-test.mjs`, `scripts/playfalse288-run.mjs`, `scripts/playfalse-trigger288.test.ts`.
- Kit `hidden_files/round288-p4/`: parity288-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 11 file snapshot AC/B; `scratch/` gồm gate288.sh, check-gate288.sh, run-n2a288.sh, means-288-p4.py + means288-p4-out.txt, tone/volkey/kfvol288-p4.py + out, wide-rederive-288.mjs + out, failstop288-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm AC BÁC theo preregister (pooled 18,61 ≥ Q 15,62, stab9v 17,57; lệch rep 0,16; INVALID chính 0) — trục metric khớp block đóng; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-288 stab10 16,95 TRONG dải, static 2,04; đề xuất CỘNG vào HỢP chính → **tập rep B HỢP chính 25 run/18,66** (trước đợt 24 run/18,73); FPS sạch đợt 288 1 run (B 0,43), script 23 run/0,60, HỢP 24 run ≈0,60.
3. N2a #89 HOLD UNMET 55/56; DECODE GO 00:14:59Z, không reboot giữa đợt, W1 chưa thấy tới lúc nộp, P4 0 ghi trong cửa DECODE, không ứng viên F (T4 phán FINAL yên/W1).
4. Recon P2 bundle DkcwVePQ: tone 0/56 max 0,051786 ĐẠT (biên 0,003214); VID 0/28 max 0,078468, **vid head 2/4 — chuỗi GIỮ 0**; đồng hồ 0/44 trigger (f)-266 đợt 14; volkey 8/8 max 0,1507 (P4)/0,161 (P2); **kfvol W1' 4/4 cả hai thước max 0,0300 (P4)/0,0283 (P2) — chuỗi kfvol 4→5**.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-13T00:48:26Z, trước FREEZE): thân file trước dòng footer này 14380 B / md5 7d127aabf95b6d75c6a9d4b734fa9efe — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
