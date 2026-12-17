# PHASE9 ROUND292 P4 LIMITS — N2a #93 / PAIRS (arm AG BÁC + B-292 ngoài dải) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-292-P4-n`. Đợt 292 mở 11:35:51Z 13/12/2026; FREEZE 13:35Z; hạn cứng 14:35Z.

Neo: aggregate 291 `docs/PHASE9_ROUND291_LIMITS.md` §10+§14.2(q) (N2a #92 HOLD UNMET 55/56; arm AF BÁC pooled 16,52, Q 15,62 tốt nhất, H1 mở; B-291 17,88 trong dải, tập rep B HỢP chính 26 run/18,63; tone max 0,047291 chuỗi 44→45, vid head 3/4 chuỗi 1→0, đồng hồ 2/44 trigger kích hoạt, kfvol hai thước 4/4 chuỗi 7→8; (q) bàn giao P4-292: N2a #93 + PAIRS HỢP chính 26 run + recon P2) + `docs/PHASE9_ROUND291_P4_LIMITS.md`. Boot mở đợt 11:33:42Z / `33648f3b-0c5e-43fe-9449-fb08ae65fc72` (kiểm trực tiếp 11:36Z và 13:04Z, reboot ngay trước đợt mở, không reboot giữa đợt tới lúc viết). Bundle P2 đợt này vẫn `index-Dv4FYc5Y.js` (clock292 ghi bundle từng pass a–d/q1–q7); cuối đợt `STABILIZE_MART_Q` + `STABILIZE_PHASE_AF` + `STABILIZE_DOG_AG` = false (kiểm trực tiếp trong stabilizePreview.ts 13:02Z).

**Kết quả chính:** (1) N2a #93 = HOLD UNMET 55/56 cả 3 run, xong trọn TRƯỚC marker DECODE, chỉ fail `N2a-pitch-artifact-440` như #70–#92. (2) **Arm AG (Q + DoG high-pass representation, trục biểu diễn ảnh, P1 PREREG-292) BÁC theo preregister: pooled OLD stab10 16,69 (n=6, rep1 16,82 / rep2 16,57, lệch rep 0,26), stab9v 16,79 — pooled ≥ Q 15,62 tới +1,07; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** INVALID: rep1 3 ngoài stab10 (stab21-t1/bal-t1/bal-t2 theo P1; validity P4 13/16 played), rep2 0 (15/15) — khớp P1-292 từng số. (3) **B-292 rep1 stab10 20,07 — NGOÀI dải rep B 16,69–19,46 phía trên, static 2,0374 ĐẠT neo (P1) → đề xuất KHÔNG cộng vào HỢP chính: tập HỢP chính GIỮ 26 run/18,63** (parent quyết; cùng họ loại B-283/B-287/B-289/B-290). Means script đợt này gồm B-292 trong RUNS nên arm B script = 27 run/18,68 — khác số HỢP chính đề xuất đúng bằng B-292 chưa loại; đợt sau loại B-292 khỏi RUNS nếu parent chấp nhận. FPS sạch: đợt 292 **0 run sạch** (AG rep1 off 5,13, AG rep2 off 15,37, B off 8,82 — cả ba <18 loại, máy rất bận) → script 26 run/0,60 GIỮ; cộng S rep1 sạch 0,54 từ probe JSON đợt 278 → **HỢP 27 run ≈ 0,60 GIỮ**. (4) Recon P2 bundle Dv4FYc5Y: tone 0/56 max **0,047310 dB** ĐẠT (biên 0,007690, chuỗi đề xuất 45→46); VID 0/28 max 0,096510 dB ĐẠT, **vid head 1/4** (a −0,108, c −0,341, d −0,117 vượt 0,05; b −0,041 đạt) — chuỗi vid-head GIỮ 0; **đồng hồ 0/44** → trigger (f)-266 TIẾP TỤC kích hoạt (291: 2/44); volkey 8/8 max 0,1515 dB (thước P4) / 0,162 (thước P2); **kfvol W1' 4/4 theo CẢ HAI thước** (P4 max 0,0311, P2 max 0,0291, đều ≤ 0,0315) — **chuỗi kfvol đề xuất 8→9 không phụ thuộc thước**. (5) **P4 tự báo 0 F đợt này** — gate kiểm mọi đường marker (40 đường, gồm stale 291) `|| exit 1` trước mọi lần ghi; 0 ghi trong cửa DECODE, W1 0 cửa thật tới lúc viết.

## §0. Kit + gate

- Kit `hidden_files/round292-p4/{scratch,snap-p1}`; `gate292.sh` (40 đường marker DECODE/W1: /tmp, repo-1, repo-1/hidden_files, hidden_files gốc, round292-{t4,p3,p1,p2,t2,t56,t8,t9}, stale round291 cùng lane) + `check-gate292.sh` (sed có kiểm soát từ 291); gate CLEAR lần đầu 11:37:11Z. Mọi ghi/chạy đo đều `bash gate292.sh || exit 1` trong cùng lệnh ghi; N2a có watchdog poll marker 0,2 s, kill process-group ngay nếu marker lên giữa run — watchdog không kích hoạt đợt này.
- Scripts/tone/volkey/kfvol/wide/failstop 292 ghi xong **11:37Z, trước marker DECODE** (sed có kiểm soát từ 291). Means script sửa tay từ bản 291 gốc (không sed mù, ghi sau GO 12:28Z): giữ nguyên lịch sử AF, thêm H292/SNAP292/arm AG/RUNS AG+B-292/clean292/per_arm AG; py_compile OK.
- Cửa DECODE-292 (P3 driver-292.log): smoke marker ~11:42Z, driver đặt marker 11:45:49Z, **GO 12:25:58Z** (5/5 att1: long/a/b/c/d). W1: **0 cửa thật** tới lúc viết (không marker W1 nào hiện trong mọi lần gate kiểm; T4-292 là thẩm quyền yên #156). Ngoài cửa DECODE P4 chỉ poll đọc.

## §1. N2a #93 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity292-run.mjs`, `scripts/parity292-run-test.mjs`, `scripts/playfalse292-run.mjs`, `scripts/playfalse-trigger292.test.ts` (sed có kiểm soát từ 291).
- Run1 11:37:23–11:39:13Z, run2 11:39:17–11:40:41Z, run3 11:40:51–11:42:00Z — cả 3 xong trọn trước marker DECODE (~11:42Z), watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round292-p4/parity292-report-run{1,2,3}.json` (101.919/101.919/101.918 B); md5 `5f1244386060a61cf59cfbff4d279b54` / `51b7363e21ae58d9b22a6397d893ee10` / `1e18b38d2ff513c88e21803b5bc2a400`. N2a #93 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0; playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0 — cả hai chạy trước marker DECODE (~11:42Z, gate CLEAR trong cùng lệnh; lần gate trước wide bị chặn đúng khi marker lên, 0 ghi lọt). wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–291, chạy sau GO 12:28Z. Fail-stop rc=3 đúng kỳ vọng marker giả (12:28Z, gate CLEAR).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 log 0 B lúc 13:02–13:04Z (gate CLEAR trong cùng lệnh).

## §3. Yên / W1-292

- W1 0 cửa thật tới lúc viết (không marker W1 hiện; T4-292 là thẩm quyền yên #156/suppressed). P4 0 ghi trong DECODE; sau GO mọi ghi qua gate CLEAR 40 marker trong cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm AG / B HỢP / FPS / H1

### 4.1 Arm AG — BÁC theo preregister

- P1 PREREG-292 (viết trước run browser đầu): AG ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe AG rep1 (headed-parity-runAG-retry1), AG rep2 (headed-parity-runAG) + B rep1 (headed-parity-runB) vào `snap-p1/` (12 file gồm seek cả ba, 12:54Z gate CLEAR), tính lại độc lập `means-292-p4.py` (chạy 12:54Z gate CLEAR rc=0, OLD khi có file -OLD).
- **AG rep1 stab10 16,82** (stab15 17,43, stab21 16,27, stab9v 16,91, bal 17,47, none 20,74; validity 13/16 played — 3 INVALID ngoài stab10 theo P1: stab21-t1, bal-t1, bal-t2; settle exact 1/stable 15, overshoot 0,371; FPS off 5,13/stab10 1,09 — KHÔNG sạch, máy rất bận loadAvgStart 10,15 theo P1). **AG rep2 stab10 16,57** (stab15 16,53, stab21 16,97, stab9v 16,69, bal 15,76, none 13,59; validity 15/15; settle 3/12, overshoot 0,074; FPS off 15,37/stab10 10,56 — KHÔNG sạch vì off <18). Lệch rep **0,26**. None rep1 20,74 = B rep1 none 20,74, rep2 13,59 (spread khung lấy mẫu, không phải nhiễu pipeline).
- **Pooled AG: stab10 16,69 (sd 2,97, khoảng 11,72–20,90, n=6), stab9v 16,79 (sd 2,14), bal 16,44, none 17,17.** AG−Q = +1,07 stab10 / +1,25 stab9v (so R 15,68 / S 16,10 / T 17,00 / U 16,71 / V 17,71 / W 16,31 / X 16,73 / Y 15,77 / Z 18,40 / AA 17,42 / AB 16,60 / AC 18,61 / AD 16,27 / AE 16,90 / AF 16,52 / AG 16,69); AG−B(script 27 run) = −1,99/−1,29. **Theo preregister: AG BÁC** (16,69 ≥ 15,62; INVALID rep1 3 cũng vượt trần ≤1 của nhánh ĐẠT/TỐT HƠN) — bench offline DoG tốt hơn mạnh (gap1 snap 11,63 → 9,61) không chuyển thành MAE browser, cùng mẫu P/W/X/Y/Z/AA/AB/AC/AD/AE/AF và đúng caveat overfit r=4 P1 đăng ký trước; trục biểu diễn DoG đóng ở dạng boxblur 9×9 này. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Khớp P1-292 từng số (rep1 16,82 / rep2 16,57 / pooled 16,69). Static AG/B 2,04 (P1 chính xác B 2,0374).

### 4.2 B-verify 292 + tập rep B HỢP chính

- B-verify 292 (main-only, mọi cờ arm false gồm DOG_AG=false): **stab10 20,07** (stab15 19,88, stab21 15,39, stab9v 18,45, bal 19,85, none 20,74; validity 15/15; settle 3/12, overshoot 0,143; **off 8,82/stab10 7,55 KHÔNG sạch**). Static B **2,0374** (neo 2,037±0,001 ĐẠT, P1 chính xác). Stab10 **NGOÀI dải rep B 16,69–19,46 phía trên** — cùng họ B-283/B-289 ngoài dải trên đã bị loại (B-287/B-290 ngoài phía dưới).
- **Đề xuất P4: KHÔNG cộng B-292 vào tập HỢP chính theo cùng tiêu chí trong-dải → tập HỢP chính GIỮ 26 run, n=78, stab10 pooled 18,63, stab9v 18,06** (parent quyết; neo vào đợt 26 run/18,63 theo (j)-291). Means script đợt này gồm B-292 trong RUNS nên arm B script = 27 run/18,68 (stab9v 18,08) — chênh đúng B-292; nếu parent chấp nhận loại, đợt 293 loại B-292 khỏi RUNS như đã làm với B-290 đợt 291.
- FPS sạch gộp: đợt 292 **0 run sạch** (AG cả hai rep + B đều off <18 loại) → means script **26 run/0,60 GIỮ**; cộng S rep1 sạch 0,54 từ probe JSON 278 → **HỢP 27 run ≈ 0,60 GIỮ**; verdict KHÔNG ĐẠT 1,00× không đổi.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–291: P1 đã đo trọn AG rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **P4 tự báo 0 F đợt 292.** Mọi ghi đều `bash gate292.sh || exit 1` kiểm 40 đường marker (gồm /tmp, hidden_files, repo-1, repo-1/hidden_files, round292-t4/p3/p1/p2/t2/t56/t8/t9, stale round291 cùng lane) trong cùng lệnh. N2a 3/3 + parity-test + playfalse xong trước marker DECODE; trong cửa DECODE [~11:42Z, 12:25:58Z] P4 chỉ poll đọc, 0 ghi (lần gate trước wide bị chặn đúng, không ghi lọt); W1 0 cửa thật tới lúc viết nên không có cửa W1 để vi phạm; sau GO mọi ghi (means 12:28Z, wide/fail-stop 12:28Z, tone 12:33Z, snapshot/means-run 12:54Z, volkey 12:59Z, kfvol 13:02Z, tsc 13:04Z, LIMITS này) đều gate CLEAR trong cùng lệnh. Parent/P3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle Dv4FYc5Y (không đổi)

P2-292 đo trên bundle `index-Dv4FYc5Y.js` (clock292 ghi bundle từng pass a–d/q1–q7; pan 12:27–12:37Z sau DECODE GO, volkey tới 12:58Z, kfvol 12:58–13:00Z). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–291, phán (i)-282/(i)-283: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone292-p4.py`, 12:33Z gate CLEAR rc=0; `pan292{a-d}-results.json` + `render292-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,047310 dB** (lần b, stereo-wav-steps, pan −0,5) → ĐẠT (291: 0,047291 — chuỗi tone đề xuất 45→46; biên còn 0,007690 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,096510 dB** (lần d, vid-mp4-steps-long, pan −0,5) → ĐẠT (291: 0,072160). **VID cửa sổ đầu: a −0,108, b −0,041, c −0,341, d −0,117 — 1/4 ĐẠT** (a/c/d vượt ngưỡng chuỗi 0,05; chuỗi vid-head GIỮ 0). SWEEP dropout thực [0,0,0,0]. Khớp P2 max292-results từng số.
- **Đồng hồ** (đọc đối chiếu `clock292-results.txt` của P2, P2 là thẩm quyền): **0/44 case ≥0,90×** (diff trung bình +0,048, bundle Dv4FYc5Y ghi từng pass) → KHÔNG ĐẠT chuẩn (ii) đợt này; **trigger (f)-266 TIẾP TỤC kích hoạt** (0/44 ≤ 5/44; 291: 2/44, 290: 44/44 không kích hoạt).
- **Volkey** (`volkey292-p4.py`, 12:59Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1441 / 0,1479 / 0,1442 / 0,1510 / 0,1440 / 0,1439 / 0,1515 / 0,1427 dB → **8/8 ĐẠT, max 0,1515 dB** (run7) theo thước P4. P2 analyze báo max từng run 0,153–0,162 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol292-p4.py`, 13:02Z gate CLEAR rc=0; 4 run `kfvol292-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0311 / 0,0283 / 0,0284 / 0,0284 → **4/4 ≤ 0,0315, max 0,0311**; P2 analyze W1' v2 max 0,0291 / 0,0254 / 0,0287 / 0,0256 → **4/4 ≤ 0,0315, max 0,0291**. **Hai thước cùng verdict đợt này** (chuỗi kfvol ≤0,0315 đề xuất: **8→9 theo cả hai thước**; biên thước P4 mỏng 0,0004). W1-head v2 max (P4): run1 0,2151, run2 0,1251, run3 0,0302, run4 0,1148 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0791 / 0,0536 / 0,0348 / 0,0504.
- **Postfix:** P2 postfix measure chưa xong lúc P4 viết (round292-p2-postfix mới có spec) — P4 không tự phán postfix, parent/T10 lấy verdict từ P2-292. Chuỗi postfix sạch đang 0 sau 291 (1/8 bất thường).

## §8. Push #12 — không đổi, chờ user

- Theo (q)-291: đợt 264–291 = 378 batch / 893 entry / 811 distinct / 800 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm AG). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND292_P4_LIMITS.md` (+ `.done`), `scripts/parity292-run.mjs`, `scripts/parity292-run-test.mjs`, `scripts/playfalse292-run.mjs`, `scripts/playfalse-trigger292.test.ts`.
- Kit `hidden_files/round292-p4/`: parity292-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 12 file snapshot AG/B; `scratch/` gồm gate292.sh, check-gate292.sh, run-n2a292.sh, means-292-p4.py + means292-p4-out.txt, tone/volkey/kfvol292-p4.py + out, wide-rederive-292.mjs + out, failstop292-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm AG BÁC theo preregister (pooled 16,69 ≥ Q 15,62, stab9v 16,79; lệch rep 0,26; INVALID rep1 3 ngoài stab10) — trục biểu diễn DoG đóng ở dạng boxblur 9×9 này; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-292 stab10 20,07 NGOÀI dải phía trên, static 2,0374; đề xuất KHÔNG cộng → **tập rep B HỢP chính GIỮ 26 run/18,63** (loại B-283/B-287/B-289/B-290/B-292); FPS sạch đợt 292 0 run, script 26 run/0,60, HỢP 27 run ≈0,60.
3. N2a #93 HOLD UNMET 55/56 (3/3 trước DECODE); DECODE GO 12:25:58Z, W1 0 cửa thật tới lúc viết, P4 0 F (gate 40 marker `|| exit 1` mọi lần ghi); boot mở đợt 11:33:42Z.
4. Recon P2 bundle Dv4FYc5Y: tone 0/56 max 0,047310 ĐẠT (biên 0,007690, chuỗi đề xuất 45→46); VID 0/28 max 0,096510, **vid head 1/4 — chuỗi GIỮ 0**; **đồng hồ 0/44, trigger (f)-266 tiếp tục kích hoạt**; volkey 8/8 max 0,1515 (P4)/0,162 (P2); **kfvol W1' 4/4 cả hai thước max 0,0311 (P4)/0,0291 (P2) — chuỗi kfvol đề xuất 8→9**; postfix chờ P2-292.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-13T13:05:01Z, trước FREEZE): thân file trước dòng footer này 15870 B / md5 95b448de1483335a69e6696862201be1 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
