# PHASE9 ROUND291 P4 LIMITS — N2a #92 / PAIRS (arm AF BÁC + B-291 trong dải) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-291-P4-n`. Đợt 291 mở 08:35:51Z 13/12/2026; FREEZE 10:35Z; hạn cứng 11:35Z.

Neo: aggregate 290 `docs/PHASE9_ROUND290_LIMITS.md` §10+§14.2(q) (N2a #91 HOLD UNMET 55/56; arm AE BÁC pooled 16,90, Q 15,62 tốt nhất, H1 mở; B-290 16,64 ngoài dải phía dưới, tập rep B HỢP chính GIỮ 25 run/18,66 loại B-283/B-287/B-289/B-290; tone max 0,046009 chuỗi 43→44, vid head 4/4 chuỗi 0→1, đồng hồ 44/44, kfvol hai thước 4/4 chuỗi 6→7; (q) bàn giao P4-291: N2a #92 + PAIRS HỢP chính GIỮ 25 run + recon P2) + `docs/PHASE9_ROUND290_P4_LIMITS.md`. Boot mở đợt 08:35:06Z / `0fb50db0-77ee-47e0-ba54-75d1565067ac` (kiểm trực tiếp 08:36Z, reboot ngay trước đợt mở). Bundle P2 đợt này vẫn `index-Dv4FYc5Y.js` (clock291 ghi bundle từng pass a–d/q1–q7); cuối đợt `STABILIZE_MART_Q` + `STABILIZE_PHASE_AF` = false (kiểm trực tiếp trong stabilizePreview.ts 09:47Z).

**Kết quả chính:** (1) N2a #92 = HOLD UNMET 55/56 cả 3 run, xong trọn TRƯỚC marker DECODE, chỉ fail `N2a-pitch-artifact-440` như #70–#91. (2) **Arm AF (Q + phase correlation FFT toàn khung, trục estimator toàn cục tần số, P1 PREREG-291) BÁC theo preregister: pooled OLD stab10 16,52 (n=6, rep1 18,15 / rep2 14,88, lệch rep 3,27), stab9v 17,32 — pooled ≥ Q 15,62 tới +0,90; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** INVALID: rep1 2 ngoài stab10 (stab21-t1/bal-t1; stab10 3/3 valid, validity P4 14/16 played), rep2 0 (15/15) — khớp P1-291 từng số. (3) **B-291 rep1 stab10 17,88 — TRONG dải rep B 16,69–19,46, static 2,0376 ĐẠT neo (P1) → đề xuất CỘNG vào HỢP chính: tập HỢP chính 25 → 26 run, n=78, stab10 pooled 18,63, stab9v 18,06** (parent quyết; B-290 đã loại khỏi RUNS đợt này đúng bàn giao, cùng B-283/B-287/B-289). FPS sạch: đợt 291 **1 run sạch** (B off 36,75 tỉ lệ 0,31; AF rep1 off 11,01 và rep2 off 16,42 đều <18 loại) → script 26 run/0,60; cộng S rep1 sạch 0,54 từ probe JSON đợt 278 → **HỢP 27 run ≈ 0,60**. (4) Recon P2 bundle Dv4FYc5Y: tone 0/56 max **0,047291 dB** ĐẠT (biên 0,007709, chuỗi đề xuất 44→45); VID 0/28 max 0,072160 dB ĐẠT, **vid head 3/4** (b −0,060 vượt 0,05) — chuỗi vid-head đề xuất 1→0; **đồng hồ 2/44** → trigger (f)-266 KÍCH HOẠT lại (290: 44/44); volkey 8/8 max 0,1525 dB (thước P4) / 0,163 (thước P2); **kfvol W1' 4/4 theo CẢ HAI thước** (P4 max 0,0298, P2 max 0,0293, đều ≤ 0,0315) — **chuỗi kfvol đề xuất 7→8 không phụ thuộc thước**. (5) **P4 tự báo 0 F đợt này** — gate kiểm mọi đường marker (40 đường, gồm stale 290) `|| exit 1` trước mọi lần ghi; 0 ghi trong cửa DECODE, W1 0 cửa thật tới lúc viết.

## §0. Kit + gate

- Kit `hidden_files/round291-p4/{scratch,snap-p1}`; `gate291.sh` (40 đường marker DECODE/W1: /tmp, repo-1, repo-1/hidden_files, hidden_files gốc, round291-{t4,p3,p1,p2,t2,t56,t8,t9}, stale round290 cùng lane) + `check-gate291.sh` (sed từ 290, env override cho fail-stop); gate CLEAR lần đầu 08:36:59Z. Mọi ghi/chạy đo đều `bash gate291.sh || exit 1` trong cùng lệnh ghi; N2a có watchdog poll marker 0,2 s, kill process-group ngay nếu marker lên giữa run — watchdog không kích hoạt đợt này.
- Scripts/tone/volkey/kfvol/wide/failstop 291 ghi xong **08:36–08:37Z, trước marker DECODE** (sed có kiểm soát từ 290). Means script sửa tay từ bản 290 gốc (không sed mù): giữ nguyên lịch sử AE, **loại B-290 khỏi RUNS** theo (j)-290, thêm H291/SNAP291/arm AF/RUNS AF+B-291/clean291/per_arm AF; py_compile OK (ghi sau GO 09:18Z vì lần ghi đầu 08:41Z bị gate chặn đúng — marker DECODE đã lên, 0 ghi lọt).
- Cửa DECODE-291 (P3 driver-291.log): smoke marker ~08:41Z, driver đặt marker 08:44:01Z, **GO 09:13:57Z** (5/5 att1: long/a/b/c/d). W1: **0 cửa thật** tới lúc viết (không marker W1 nào hiện trong mọi lần gate kiểm; T4-291 là thẩm quyền yên #155). Ngoài cửa DECODE P4 chỉ poll đọc.

## §1. N2a #92 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity291-run.mjs`, `scripts/parity291-run-test.mjs`, `scripts/playfalse291-run.mjs`, `scripts/playfalse-trigger291.test.ts` (sed có kiểm soát từ 290).
- Run1 08:37:02–08:38:27Z, run2 08:38:29–08:39:26Z, run3 08:39:27–08:40:23Z — cả 3 xong trọn trước marker DECODE (~08:41Z), watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round291-p4/parity291-report-run{1,2,3}.json` (101.919/101.919/101.918 B); md5 `e600ad7c93344eb0cb63ec14c1e4288b` / `f83d230b45c5eb1b62bf38aaa2373774` / `65ae9d9c6baf0671ca828f6b40289960`. N2a #92 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0; playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0; wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–290. Tất cả chạy trước marker DECODE (~08:40Z, gate CLEAR trong cùng lệnh). Fail-stop rc=3 đúng kỳ vọng marker giả (09:18Z, gate CLEAR).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 log 0 B lúc 09:46–09:47Z (gate CLEAR trong cùng lệnh).

## §3. Yên / W1-291

- W1 0 cửa thật tới lúc viết (không marker W1 hiện; T4-291 là thẩm quyền yên #155/suppressed). P4 0 ghi trong DECODE; sau GO mọi ghi qua gate CLEAR 40 marker trong cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm AF / B HỢP / FPS / H1

### 4.1 Arm AF — BÁC theo preregister

- P1 PREREG-291 (viết trước run browser đầu): AF ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe AF rep1 (headed-parity-runAF-retry1), AF rep2 (headed-parity-runAF) + B rep1 (headed-parity-runB) vào `snap-p1/` (11 file gồm seek AF rep2 + seek B, 09:39Z gate CLEAR), tính lại độc lập `means-291-p4.py` (chạy 09:39Z gate CLEAR rc=0, OLD khi có file -OLD).
- **AF rep1 stab10 18,15** (stab15 18,40, stab21 18,38, stab9v 18,30, bal 17,64, none 13,59; validity 14/16 played — 2 INVALID ngoài stab10 theo P1: stab21-t1 tracked 7, bal-t1 tracked 5; settle exact 2/stable 14, overshoot 0,323; FPS off 11,01/stab10 2,57 — KHÔNG sạch, chi phí FFT searchAvgMs 132,78 ms/lần theo P1). **AF rep2 stab10 14,88** (stab15 17,30, stab21 17,14, stab9v 16,44, bal 15,63, none 13,59; validity 15/15; settle 5/10, overshoot 0,093; FPS off 16,42/stab10 11,90 — KHÔNG sạch vì off <18). Lệch rep **3,27** — lớn bất thường. None cả hai rep 13,59, B rep1 none 1,85 (spread khung lấy mẫu, không phải nhiễu pipeline).
- **Pooled AF: stab10 16,52 (sd 2,68, khoảng 11,82–19,71, n=6), stab9v 17,32 (sd 2,07), bal 16,44, none 13,59.** AF−Q = +0,90 stab10 / +1,78 stab9v (so R 15,68 / S 16,10 / T 17,00 / U 16,71 / V 17,71 / W 16,31 / X 16,73 / Y 15,77 / Z 18,40 / AA 17,42 / AB 16,60 / AC 18,61 / AD 16,27 / AE 16,90 / AF 16,52); AF−B(script 26 run) = −2,11/−0,75. **Theo preregister: AF BÁC** (16,52 ≥ 15,62; INVALID rep1 2 cũng vượt trần ≤1 của nhánh ĐẠT/TỐT HƠN) — m20140 offline tốt hơn mạnh không chuyển thành MAE browser, cùng mẫu P/W/X/Y/Z/AA/AB/AC/AD/AE; trục phase-correlation đóng ở dạng FFT 128×128 nguyên px này. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Khớp P1-291 từng số (rep1 18,15 / rep2 14,88 / pooled 16,52). Static AF 2,0368/2,0371 (P1).

### 4.2 B-verify 291 + tập rep B HỢP chính

- B-verify 291 (main-only, mọi cờ arm false gồm PHASE_AF=false): **stab10 17,88** (stab15 16,51, stab21 15,87, stab9v 16,75, bal 17,41, none 1,85; validity 15/15; settle 4/11, overshoot 0,078; **off 36,75/stab10 11,44 SẠCH**, tỉ lệ 0,31). Static B **2,0376** (neo 2,037±0,001 ĐẠT, P1 chính xác). Stab10 **TRONG dải rep B 16,69–19,46** — khác B-283/B-287/B-289/B-290 đều ngoài dải đã bị loại.
- **Đề xuất P4: CỘNG B-291 vào tập HỢP chính theo cùng tiêu chí trong-dải → tập HỢP chính 25 → 26 run, n=78, stab10 pooled 18,63, stab9v 18,06, bal 18,45** (parent quyết; neo vào đợt 25 run/18,66 theo (j)-290). Means script đợt này đã loại B-290 khỏi RUNS và gồm B-291 nên arm B script = 26 run/18,63 — trùng số HỢP chính đề xuất.
- FPS sạch gộp: đợt 291 **1 run sạch** (B 0,31; AF cả hai rep off <18 loại) → means script **26 run/0,60** (clean290 chỉ còn AE rep2 0,64 sau khi loại B-290 khỏi RUNS); cộng S rep1 sạch 0,54 từ probe JSON 278 → **HỢP 27 run ≈ 0,60**; verdict KHÔNG ĐẠT 1,00× không đổi. (P1-291 ghi pooled sạch script 28 run/0,60 theo nhãn cũ 261-273 — cùng verdict, khác tập đếm.)

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–290: P1 đã đo trọn AF rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **P4 tự báo 0 F đợt 291.** Mọi ghi đều `bash gate291.sh || exit 1` kiểm 40 đường marker (gồm /tmp, hidden_files, repo-1, repo-1/hidden_files, round291-t4/p3/p1/p2/t2/t56/t8/t9, stale round290 cùng lane) trong cùng lệnh. N2a 3/3 + guards xong trước marker DECODE; trong cửa DECODE [~08:41Z, 09:13:57Z] P4 chỉ poll đọc, 0 ghi (lần ghi means đầu 08:41Z bị gate chặn, không ghi lọt); W1 0 cửa thật tới lúc viết nên không có cửa W1 để vi phạm; sau GO mọi ghi (means 09:18Z, fail-stop 09:18Z, snapshot/means-run 09:39Z, tone 09:39Z, volkey/kfvol 09:46Z, tsc 09:47Z, LIMITS này) đều gate CLEAR trong cùng lệnh. Parent/P3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle Dv4FYc5Y (không đổi)

P2-291 đo trên bundle `index-Dv4FYc5Y.js` (clock291 ghi bundle từng pass a–d/q1–q7; pan 09:14–09:24Z sau DECODE GO, volkey 09:25–09:41Z, kfvol 09:41–09:42Z). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–290, phán (i)-282/(i)-283: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone291-p4.py`, 09:39Z gate CLEAR rc=0; `pan291{a-d}-results.json` + `render291-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,047291 dB** (lần b, stereo-mp3-steps, pan −0,5) → ĐẠT (290: 0,046009 — chuỗi tone đề xuất 44→45; biên còn 0,007709 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,072160 dB** (lần d, vid-mp4-steps-long, pan −0,5) → ĐẠT (290: 0,030162). **VID cửa sổ đầu: a −0,007, b −0,060, c +0,033, d +0,021 — 3/4 ĐẠT** (b vượt ngưỡng chuỗi 0,05; chuỗi vid-head đề xuất 1→0). SWEEP dropout thực [0,0,0,0]. Khớp P2 max291-results từng số.
- **Đồng hồ** (đọc đối chiếu `clock291-results.txt` của P2, P2 là thẩm quyền): **2/44 case ≥0,90×** (diff trung bình +0,050, bundle Dv4FYc5Y ghi từng pass) → KHÔNG ĐẠT chuẩn (ii) đợt này; **trigger (f)-266 KÍCH HOẠT lại** (2/44 ≤ 5/44; 290: 44/44 không kích hoạt).
- **Volkey** (`volkey291-p4.py`, 09:46Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1470 / 0,1391 / 0,1469 / 0,1494 / 0,1190 / 0,1525 / 0,1326 / 0,1446 dB → **8/8 ĐẠT, max 0,1525 dB** (run6) theo thước P4. P2 analyze báo max từng run 0,130–0,163 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol291-p4.py`, 09:46Z gate CLEAR rc=0; 4 run `kfvol291-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0288 / 0,0288 / 0,0298 / 0,0277 → **4/4 ≤ 0,0315, max 0,0298**; P2 analyze W1' v2 max 0,0286 / 0,0275 / 0,0293 / 0,0286 → **4/4 ≤ 0,0315, max 0,0293**. **Hai thước cùng verdict đợt này** (chuỗi kfvol ≤0,0315 đề xuất: **7→8 theo cả hai thước**). W1-head v2 max (P4): run1 0,1376, run2 0,1526, run3 0,0298, run4 0,1512 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0664 / 0,0681 / 0,0334 / 0,0702.
- **Postfix:** P2 postfix measure run1–8 xong 09:45Z, duck/P2 LIMITS chưa nộp lúc P4 viết — P4 không tự phán postfix, parent/T10 lấy verdict từ P2-291. Chuỗi postfix sạch đang 0 sau 290 (2/8 bất thường).

## §8. Push #12 — không đổi, chờ user

- Theo (q)-290: đợt 264–290 = 364 batch / 861 entry / 781 distinct / 770 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm AF). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND291_P4_LIMITS.md` (+ `.done`), `scripts/parity291-run.mjs`, `scripts/parity291-run-test.mjs`, `scripts/playfalse291-run.mjs`, `scripts/playfalse-trigger291.test.ts`.
- Kit `hidden_files/round291-p4/`: parity291-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 11 file snapshot AF/B; `scratch/` gồm gate291.sh, check-gate291.sh, run-n2a291.sh, means-291-p4.py + means291-p4-out.txt, tone/volkey/kfvol291-p4.py + out, wide-rederive-291.mjs + out, failstop291-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm AF BÁC theo preregister (pooled 16,52 ≥ Q 15,62, stab9v 17,32; lệch rep 3,27; INVALID rep1 2 ngoài stab10) — trục phase-correlation FFT đóng ở dạng này; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-291 stab10 17,88 TRONG dải, static 2,0376; đề xuất CỘNG vào HỢP chính → **tập rep B HỢP chính 25 → 26 run/18,63** (loại B-283/B-287/B-289/B-290); FPS sạch đợt 291 1 run (B 0,31), script 26 run/0,60, HỢP 27 run ≈0,60.
3. N2a #92 HOLD UNMET 55/56 (3/3 trước DECODE); DECODE GO 09:13:57Z, W1 0 cửa thật tới lúc viết, P4 0 F (gate 40 marker `|| exit 1` mọi lần ghi); boot mở đợt 08:35:06Z.
4. Recon P2 bundle Dv4FYc5Y: tone 0/56 max 0,047291 ĐẠT (biên 0,007709, chuỗi đề xuất 44→45); VID 0/28 max 0,072160, **vid head 3/4 — chuỗi đề xuất 1→0**; **đồng hồ 2/44, trigger (f)-266 kích hoạt lại**; volkey 8/8 max 0,1525 (P4)/0,163 (P2); **kfvol W1' 4/4 cả hai thước max 0,0298 (P4)/0,0293 (P2) — chuỗi kfvol đề xuất 7→8**; postfix chờ P2-291.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-13T09:48:03Z, trước FREEZE): thân file trước dòng footer này 15616 B / md5 d02458e6b95455aca20fc8a34d686b58 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
