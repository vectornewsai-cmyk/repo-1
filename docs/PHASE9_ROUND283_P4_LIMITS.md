# PHASE9 ROUND283 P4 LIMITS — N2a #84 / PAIRS (arm X BÁC + B HỢP 22 run) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-283-P4-n`. Đợt 283 mở 08:35:51Z 12/12/2026; FREEZE ~10:35:51Z; hạn cứng 11:35:51Z.

Neo: aggregate 282 `docs/PHASE9_ROUND282_LIMITS.md` §14.2 (i)(j)(q) ((i) tone max 0,049028 bundle DXaPSjKo chuỗi 35→36, vid head 1/4 chuỗi GIỮ 0, đồng hồ 0/44 trigger (f)-266 kích hoạt, kfvol chuỗi ≤0,0315 GÃY 3→0 theo thước chặt P4; (j) arm W BÁC pooled 16,31, Q 15,62 tốt nhất, tập rep B HỢP 21 run/18,81; (q) parent-282 = 97, bàn giao P4-283: N2a #84 + PAIRS HỢP 21 run + recon P2) + `docs/PHASE9_ROUND282_P4_LIMITS.md`. Boot mở đợt 08:34:59Z boot_id `fbb07eeb-e9ab-4a32-a2ce-990f4c2b60b8`; **reboot giữa đợt 09:01:13Z boot_id `0fdc00b1-e4ce-4088-a870-7e18e816632d`** (kiểm trực tiếp; đánh số do T01/T2). Bundle P2/B giữ `index-DXaPSjKo.js`; cuối đợt mọi cờ arm gồm `STABILIZE_BIGBLOCK_X` (dòng 969) + `STABILIZE_MART_Q` (778) + `STABILIZE_AGGMEAN_W` (923) = false (kiểm trực tiếp 09:58Z).

**Kết quả chính:** (1) N2a #84 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#83. (2) **Arm X (Q + block 26×20, trục hình học block estimator, P1) BÁC theo preregister PREREG-283 §1.3: pooled OLD stab10 16,73 (n=6, rep1 16,00 / rep2 17,46, lệch rep 1,45), stab9v 16,28 — pooled ≥ Q 15,62; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** INVALID: **1** (shaky1080/bal seek rep1, tracked 7 < 8 — P1; P4 main validity rep1 15/16, rep2 15/15). Khớp P1-283 từng số. (3) **B-283 rep1 stab10 20,02 — NGOÀI dải rep B 16,69–19,46 phía trên (static 2,0373 ĐẠT neo, load cao); tập rep B HỢP nếu cộng B-283: 22 run, n=66, stab10 pooled 18,86 (sd 3,23, khoảng 12,20–26,04), stab9v 18,39, bal 18,64 — parent quyết có cộng rep ngoài dải hay giữ 21 run/18,81.** FPS sạch: X rep1 0,53 → script 17 run/0,62; cộng S rep1 sạch 0,54 từ probe JSON đợt 278 → **HỢP 18 run ≈ 0,61**. (4) Recon P2 bundle DXaPSjKo: tone 0/56 max **0,047589 dB** ĐẠT (biên 0,007411); VID 0/28 max 0,044882 dB ĐẠT, **vid head 4/4** (a +0,039, b +0,018, c −0,003, d +0,007 — lần đầu 4/4 sau 4 đợt 1/4); đồng hồ **1/44** → trigger (f)-266 vẫn kích hoạt (≤5/44); volkey 8/8 max 0,1516 dB (thước P4) / ~0,162 (thước P2); kfvol W1' 4/4 theo thước P2 max 0,0293 ≤ 0,0315, nhưng thước P4 run3 0,0317 > 0,0315 — **lệch thước lại quyết định (chuỗi kfvol: 0→1 theo P2, GIỮ 0 theo thước chặt P4 — tiền lệ (i)-282, parent phán)**. (5) **P4 không tự báo F nào đợt này** — N2a/guards/scripts xong trước marker DECODE, watchdog sẵn sàng không phải dùng; trong cửa DECODE chỉ poll đọc (kể cả qua reboot 09:01:13Z).

## §0. Kit + gate

- Kit `hidden_files/round283-p4/{scratch,snap-p1}`; `gate283.sh`/`check-gate283.sh` (sed từ 282, 18 đường marker DECODE/W1 gồm `/tmp/W1-ACTIVE` + `/tmp/DECODE-MEASURING`); gate CLEAR lần đầu 08:36:40Z. Mọi ghi/chạy đo đều gate-check `bash gate283.sh || exit 1` trong cùng lệnh; N2a có watchdog poll marker 0,2 s, kill process-group ngay nếu marker lên giữa run — watchdog không kích hoạt lần nào.
- Scripts/means/tone/volkey/kfvol/wide/failstop 283 ghi xong **08:36–08:43Z, trước marker DECODE**. Means script sửa tay từ bản 282 gốc: giữ nguyên lịch sử (W/B-282, SNAP282, clean282), thêm H283/SNAP283/arm X/RUNS X+B-283/clean283/per_arm X; B HỢP = 22 run nếu cộng B-283. (Sed tone/volkey/kfvol 282→283 không đụng hằng 32808 — đã kiểm grep.)
- Cửa DECODE-283: marker `hidden_files/DECODE-MEASURING` birth 08:44:02Z; driver P3 bắt đầu 08:47:14Z, long OK 08:52:55Z, **reboot 09:01:13Z giữa cửa**, resume 09:02:20Z, normal-a OK 09:11:10Z, b OK 09:17:27Z, c/d xong sau đó, **GO quan sát ~09:28:20–09:28:49Z** (P4 poll thấy marker vắng 09:28:49Z, gate CLEAR 09:32:40Z lúc chạy tone). P4 không ghi file nào trong cửa [08:44:02Z, ~09:28Z] — chỉ poll đọc.
- W1-283/yên #147: chưa mở tới lúc P4 nộp (marker vắng kiểm trực tiếp 09:58Z) (T4 là thẩm quyền FINAL yên/W1).

## §1. N2a #84 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity283-run.mjs`, `scripts/parity283-run-test.mjs`, `scripts/playfalse283-run.mjs`, `scripts/playfalse-trigger283.test.ts` (sed có kiểm soát từ 282).
- Run1 08:36:42–08:38:48Z, run2 08:38:48–08:40:19Z, run3 08:40:19–08:42:19Z — **cả 3 run xong trước marker DECODE 08:44:02Z**, watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`** (worst_err_st 0,398; worst_AM_depth 0,534 — giống hệt #70–#83), rc=1 đúng kỳ vọng.
- Reports `round283-p4/parity283-report-run{1,2,3}.json` (101.919 B mỗi file); md5 `94bd527cf70c2806c2e43b3df8db19e0` / `b22937403a209c968606d340bc007ec1` / `f74324549660c645f7dd8e7547f9ba08`. N2a #84 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0; playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0; fail-stop rc=3 đúng kỳ vọng marker giả; wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–282. Tất cả xong trước marker DECODE (~08:42:44Z).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 log 0 B lúc 09:58Z sau GO (gate CLEAR trong cùng lệnh).

## §3. Yên #147 / W1-283

- W1 chưa mở tới lúc P4 nộp (marker vắng kiểm trực tiếp suốt sau GO). P4 nộp đủ 3 cờ trước W1/FREEZE, không ghi gì sau đó; verdict yên/W1 thuộc T4.

## §4. PAIRS / arm X / B HỢP / FPS / H1

### 4.1 Arm X — BÁC theo preregister

- P1 PREREG-283 §1.3 (viết trước run đầu): X ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe/seek X rep1 (từ `headed-parity-runX-retry1` — rep1 đầu bị DECODE chặn 08:44:02Z, chạy lại trọn sau GO), X rep2 + B rep1 vào `snap-p1/` (12 file, 09:49Z gate CLEAR), tính lại độc lập `means-283-p4.py` (chạy 09:49Z gate CLEAR rc=0 sau khi sửa per_arm X, 69 run, OLD khi có file -OLD).
- **X rep1 stab10 16,00** (15,4397/14,3116/18,2546; stab15 15,90, stab21 19,87, stab9v 17,26, bal 16,97, none 2,07; validity main 15/16, settle exact 7/stable 9, overshoot 0,073; **FPS off 20,24/stab10 10,74 SẠCH tỉ lệ 0,53**). **X rep2 stab10 17,46** (20,0967/19,0020/13,2681; stab15 15,36, stab21 13,12, stab9v 15,31, bal 14,67, none 2,07; validity 15/15 main-only; settle 3/12, overshoot 0,120; FPS off 15,99/stab10 8,09, tỉ lệ thô 0,51 — off <18 loại khỏi pooled sạch). Lệch rep **1,45** (cả hai rep đều ≥ Q pooled nên verdict không phụ thuộc chọn rep).
- **Pooled X: stab10 16,73 (sd 2,77, khoảng 13,27–20,10, n=6), stab9v 16,28 (sd 2,78), bal 15,82, none 2,07.** X−Q = +1,11 stab10 / +0,74 stab9v; X−W = +0,42; X−U = +0,02; X−B(HỢP 22 run) = −2,13/−2,11. **Theo §1.3: X BÁC** (16,73 ≥ 15,62) — block 26×20 không chuyển cải thiện offline (meanEuclid −9%, chain drift 14,7→6,5) thành MAE browser, cùng mẫu P-275/W-282. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Khớp P1-283 từng số (pooled X 16,73, stab9v 16,28). Static X 2,0371/2,0369 — không dịch khung tĩnh. INVALID = **1** (shaky1080/bal seek rep1 tracked 7 < 8, P1 đếm; P4 main 15/16 rep1 + 15/15 rep2) — ≤1 nhưng verdict BÁC do pooled.

### 4.2 B-verify 283 + tập rep B HỢP

- B-verify 283 (main-only, mọi cờ arm false gồm BIGBLOCK_X=false, bundle DXaPSjKo trùng 282): **stab10 20,02** (20,6319/22,1674/17,2644; stab15 18,37, stab21 20,09, stab9v 19,50, bal 20,98, none 13,59; validity 15/15; settle 2/13, overshoot 0,202; off 12,49/stab10 7,68, tỉ lệ thô 0,61 — off <18 loại khỏi pooled sạch). Static B **2,0373** (neo 2,037±0,001 ĐẠT). Stab10 **NGOÀI dải rep B 16,69–19,46 phía trên** (loadavg mở đầu B 7,84/5,50/3,83 theo P1).
- **Tập HỢP của P4 nếu cộng B-283 (union mọi run B đã đo): 22 run, n=66, stab10 pooled 18,86 (sd 3,23, khoảng 12,20–26,04), stab9v 18,39, bal 18,64, none 9,48.** Nếu parent loại rep ngoài dải: giữ **21 run/18,81** như (j)-282 — parent quyết, P4 báo cả hai.
- FPS sạch gộp: X rep1 0,53 → means script **17 run/0,62** (script thiếu S rep1 do log đè đợt 278); cộng S rep1 sạch 0,54 từ probe JSON 278 → **HỢP 18 run ≈ 0,61**; verdict KHÔNG ĐẠT 1,00× không đổi. FPS sạch đợt 283: 1 run (X rep1 0,53), mean đợt 0,53.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–282: P1 đã đo trọn X rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **Không có ứng viên F nào đợt 283.** N2a 3 run + guards (trừ tsc) + mọi script xong ~08:43Z, trước marker DECODE 08:44:02Z; watchdog sẵn sàng nhưng marker không lên giữa run nào của P4. Trong cửa DECODE [08:44:02Z, ~09:28Z] P4 chỉ poll đọc, 0 ghi — kể cả qua reboot 09:01:13Z (poll process chết theo reboot, P4 nối lại poll đọc sau reboot, vẫn 0 ghi). Sau GO mọi ghi qua gate CLEAR trong cùng lệnh (tone 09:32Z, snapshot/means 09:49Z, volkey ~09:54Z, kfvol ~09:57Z, tsc 09:58Z). Parent/T3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle DXaPSjKo (giữ nguyên)

P2-283 đo trên bundle `index-DXaPSjKo.js` (clock283-results.txt ghi bundle từng pass). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–282, phán (i)-282: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone283-p4.py`, 09:32Z gate CLEAR rc=0; `pan283{a-d}-results.json` + `render283-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,047589 dB** (lần a, stereo-mp3-steps, pan −0,5) → ĐẠT (282: 0,049028 — chuỗi tone 36→37 nếu parent tính; biên còn 0,007411 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,044882 dB** (lần c, pan +0,5) → ĐẠT (282: 0,054430). **VID cửa sổ đầu: a +0,039407, b +0,017696, c −0,003057, d +0,007490 — 4/4 ĐẠT** (282: 1/4 lần thứ tư liên tiếp; chuỗi vid-head 0→1 nếu parent tính — lần đầu 4/4 sau 4 đợt). SWEEP dropout thực [0,0,0,0]. Khớp `max283-results.txt` của P2 từng số (tone 0,047589 / vid 0,044882).
- **Đồng hồ** (`clock283-results.txt` P2, P4 đọc đối chiếu): **1/44 case ≥0,90×** (diff trung bình +0,028, bundle DXaPSjKo ghi từng pass; case đạt: pass a stereo-wav-sweep 0,92×) → KHÔNG ĐẠT chuẩn (ii); **trigger (f)-266 vẫn KÍCH HOẠT** (1/44 ≤ 5/44; 282: 0/44). P2 là thẩm quyền đồng hồ.
- **Volkey** (`volkey283-p4.py`, ~09:54Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1496 / 0,1357 / 0,1471 / 0,1399 / 0,1515 / 0,1516 / 0,1332 / 0,1516 dB → **8/8 ĐẠT, max 0,1516 dB** (run6/run8) theo thước P4. P2 analyze báo max từng run ~0,144–0,162 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol283-p4.py`, ~09:57Z gate CLEAR rc=0; 4 run `kfvol283-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0274 / 0,0300 / 0,0317 / 0,0278 → **run3 0,0317 > 0,0315, 3/4 ≤ 0,0315**; P2 analyze W1' v2 max 0,0293 / 0,0267 / 0,0214 / 0,0283 → **4/4 ≤ 0,0315, max 0,0293**. **Hai thước cho verdict chuỗi khác nhau đợt này** (chuỗi kfvol ≤0,0315 đã gãy 3→0 ở 282 theo thước chặt: 0→1 theo thước P2, GIỮ 0 theo thước P4 — tiền lệ (i)-282 là thước chặt quyết, parent phán; lệch run3 0,0103 dB nằm trong dải lệch thước lịch sử). W1-head v2 max (P4): run1 0,0445, run2 0,0063, run3 0,1045, run4 0,0975 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0337 / 0,0359 / 0,0428 / 0,0345.

## §8. Push #12 — không đổi, chờ user

- Theo (q)-282: đợt 264–282 = 252 batch / 602 entry / 541 distinct / 530 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm X). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND283_P4_LIMITS.md` (+ `.done`), `scripts/parity283-run.mjs`, `scripts/parity283-run-test.mjs`, `scripts/playfalse283-run.mjs`, `scripts/playfalse-trigger283.test.ts`.
- Kit `hidden_files/round283-p4/`: parity283-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 12 file snapshot X/B; `scratch/` gồm gate283.sh, check-gate283.sh, run-n2a283.sh, means-283-p4.py + means283-p4-out.txt, tone/volkey/kfvol283-p4.py + out, wide-rederive-283.mjs + out, failstop283-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm X BÁC theo preregister (pooled 16,73 ≥ Q 15,62, stab9v 16,28; lệch rep 1,45; INVALID 1) — trục hình học block đóng ở dạng này; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-283 stab10 20,02 NGOÀI dải trên, static 2,0373; tập rep B HỢP = **22 run/18,86 nếu cộng, 21 run/18,81 nếu loại** — parent quyết; FPS sạch HỢP 18 run ≈0,61 (script 17/0,62 + S rep1 0,54 probe).
3. N2a #84 HOLD UNMET 55/56; DECODE GO ~09:28Z (reboot 09:01:13Z giữa cửa), P4 0 ghi trong cửa, không ứng viên F; W1/yên #147 chưa mở tới lúc P4 nộp (T4 phán FINAL).
4. Recon P2 bundle DXaPSjKo: tone 0/56 max 0,047589 ĐẠT (biên 0,0074); VID 0/28 max 0,044882, **vid head 4/4**; đồng hồ 1/44 trigger (f)-266 vẫn kích hoạt; volkey 8/8 max 0,1516 (P4)/~0,162 (P2); kfvol W1' max 0,0317 (P4, run3 >0,0315) vs 0,0293 (P2, 4/4 ≤0,0315) — **chuỗi kfvol phụ thuộc thước, tiền lệ thước chặt (i)-282, parent phán**.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-12T09:58:36Z, trước FREEZE): thân file trước dòng footer này 15052 B / md5 2bc8b16302cb1f6ce720b49828507b34 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
