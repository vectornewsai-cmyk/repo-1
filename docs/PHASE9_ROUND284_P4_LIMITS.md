# PHASE9 ROUND284 P4 LIMITS — N2a #85 / PAIRS (arm Y BÁC + B HỢP chính 22 run/18,75) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-284-P4-n`. Đợt 284 mở 11:35:51Z 12/12/2026; FREEZE ~13:35:51Z; hạn cứng 14:35:51Z.

Neo: aggregate 283 `docs/PHASE9_ROUND283_LIMITS.md` §14.2 (i)(j)(q) ((i) tone max 0,047589 bundle DXaPSjKo chuỗi 36→37, vid head 4/4 chuỗi 0→1, đồng hồ 1/44 trigger (f)-266 đợt 9, kfvol chuỗi GIỮ 0 theo thước chặt P4 run3 0,0317 > 0,0315; (j) arm X BÁC pooled 16,73, Q 15,62 tốt nhất, rep B-283 20,02 ngoài dải LOẠI khỏi HỢP chính — GIỮ 21 run/18,81; (q) parent-283 = 99, bàn giao P4-284: N2a #85 + PAIRS (B HỢP theo quyết parent) + recon P2) + `docs/PHASE9_ROUND283_P4_LIMITS.md`. Boot mở đợt 11:33:29Z boot_id `397c96f1-ff17-4079-bb4c-c9fa08d296e1` (khả năng #279/reboot #98 — đánh số do T01/T2); boot không đổi tới lúc nộp (kiểm 12:55Z). Bundle P2 giữ `index-DXaPSjKo.js`; cuối đợt mọi cờ arm gồm `STABILIZE_MART_Q` (dòng 778) + `STABILIZE_BIGBLOCK_X` (969) + `STABILIZE_ANCHOR_Y` (1003) = false (kiểm trực tiếp).

**Kết quả chính:** (1) N2a #85 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#84. (2) **Arm Y (Q + anchor re-anchoring K=10 blend 0,5, trục sửa trôi quỹ đạo, P1 PREREG-284 §2) BÁC theo preregister: pooled OLD stab10 15,77 (n=6, rep1 15,05 / rep2 16,49, lệch rep 1,44), stab9v 15,67 — pooled ≥ Q 15,62 (chỉ +0,15, gần nhất trong các arm R–Y nhưng vẫn BÁC); Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** INVALID: **0** theo P4 (main validity rep1 16/16, rep2 15/15; seek rep1 3/3 valid). Khớp P1-284 từng số. (3) **B-284 rep1 stab10 17,47 — TRONG dải rep B 16,69–19,46 (static 2,0369 ĐẠT neo); tập rep B HỢP chính (21 run cũ + B-284, LOẠI B-283 20,02 theo parent (j)-283): 22 run, n=66, stab10 pooled 18,75 (sd 3,21, khoảng 12,20–26,04), stab9v 18,33, bal 18,52, none 9,48.** FPS sạch: Y rep2 0,75 + B-284 0,62 → script 19 run/0,62; cộng S rep1 sạch 0,54 từ probe JSON đợt 278 → **HỢP 20 run ≈ 0,62**. (4) Recon P2 bundle DXaPSjKo: tone 0/56 max **0,049347 dB** ĐẠT (biên 0,005653); VID 0/28 max 0,067627 dB ĐẠT, **vid head 4/4 lần hai liên tiếp** (a +0,044, b +0,021, c +0,006, d +0,023); đồng hồ **0/44** → trigger (f)-266 vẫn kích hoạt (≤5/44, đợt 10); volkey 8/8 max 0,1547 dB (thước P4) / 0,165 (thước P2); **kfvol W1' 4/4 theo CẢ HAI thước** (P4 max 0,0307, P2 max 0,0308, đều ≤ 0,0315) — **chuỗi kfvol 0→1 không phụ thuộc thước đợt này**. (5) **P4 không tự báo F nào đợt này** — N2a/guards/scripts xong trước marker DECODE, watchdog sẵn sàng không phải dùng; trong cửa DECODE và W1 chỉ poll đọc.

## §0. Kit + gate

- Kit `hidden_files/round284-p4/{scratch,snap-p1}`; `gate284.sh`/`check-gate284.sh` (sed từ 283, 18 đường marker DECODE/W1 gồm `/tmp/W1-ACTIVE` + `/tmp/DECODE-MEASURING`); gate CLEAR lần đầu 11:36:45Z. Mọi ghi/chạy đo đều gate-check `bash gate284.sh || exit 1` trong cùng lệnh; N2a có watchdog poll marker 0,2 s, kill process-group ngay nếu marker lên giữa run — watchdog không kích hoạt lần nào.
- Scripts/means/tone/volkey/kfvol/wide/failstop 284 ghi xong **11:36–11:42Z, trước marker DECODE**. Means script sửa tay từ bản 283 gốc (không sed mù): giữ nguyên lịch sử, thêm H284/SNAP284/arm Y/RUNS Y+B-284/clean284/per_arm Y, và **LOẠI ("283","B",1) khỏi RUNS** theo parent (j)-283 (B-283 20,02 ngoài dải — HỢP chính trước B-284 = 21 run/18,81). (Sed tone/volkey/kfvol 283→284 không đụng hằng 32808 — đã kiểm grep.)
- Cửa DECODE-284: marker `hidden_files/DECODE-MEASURING` birth 11:43:33Z (smoke), driver P3 đặt lại 11:46:39Z, long OK 11:51:50Z, normal-a OK 12:00:41Z, b OK 12:06:27Z, c OK 12:13:17Z, **GO 12:20:31Z** (driver log; gate CLEAR kiểm 12:20:51Z). P4 không ghi file nào trong cửa [11:43:33Z, 12:20:31Z] — chỉ poll đọc.
- W1-284/yên #148: marker `hidden_files/W1-ACTIVE` birth 12:50:19Z, GO quan sát 12:54:20Z; P4 chỉ poll đọc trong cửa, kfvol/tsc chạy sau GO qua gate CLEAR. T4 là thẩm quyền FINAL yên/W1.

## §1. N2a #85 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity284-run.mjs`, `scripts/parity284-run-test.mjs`, `scripts/playfalse284-run.mjs`, `scripts/playfalse-trigger284.test.ts` (sed có kiểm soát từ 283).
- Run1 11:36:47–11:38:41Z, run2 11:38:42–11:39:49Z, run3 11:39:49–11:41:19Z — **cả 3 run xong trước marker DECODE 11:43:33Z**, watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`** (worst_err_st 0,398; worst_AM_depth 0,534 — giống hệt #70–#84), rc=1 đúng kỳ vọng.
- Reports `round284-p4/parity284-report-run{1,2,3}.json` (101.919/101.917/101.919 B); md5 `609e134e6a500247edbb8a8d765b214e` / `a5aecbbbef0797789903009640db3904` / `bb8176f7d6cee93a1ddf0ce2c33ebaa9`. N2a #85 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0; playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0; fail-stop rc=3 đúng kỳ vọng marker giả; wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–283. Tất cả xong trước marker DECODE (~11:41:43Z).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 log 0 B lúc ~12:55Z sau W1 GO (gate CLEAR trong cùng lệnh).

## §3. Yên #148 / W1-284

- W1 mở 12:50:19Z, GO quan sát 12:54:20Z; P4 0 ghi trong cửa. P4 nộp đủ 3 cờ trước FREEZE; verdict yên/W1 thuộc T4.

## §4. PAIRS / arm Y / B HỢP / FPS / H1

### 4.1 Arm Y — BÁC theo preregister (gần nhất R–Y)

- P1 PREREG-284 §2 (viết trước run đầu): Y ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe/seek Y rep1 (từ `headed-parity-runY-retry1` — rep1 đầu bị DECODE chặn, chạy lại trọn sau GO 12:20:44Z), Y rep2 + B rep1 vào `snap-p1/` (11 file, 12:40Z gate CLEAR), tính lại độc lập `means-284-p4.py` (chạy 12:40Z gate CLEAR rc=0, OLD khi có file -OLD).
- **Y rep1 stab10 15,05** (15,9407/15,9425/13,2776; stab15 15,38, stab21 13,94, stab9v 14,79, bal 14,84, none 2,07; validity main 16/16, settle exact 3/stable 13, overshoot 0,178; FPS off 10,72/stab10 4,15 — off <18 loại khỏi pooled sạch). **Y rep2 stab10 16,49** (16,6538/17,2875/15,5342; stab15 17,03, stab21 16,13, stab9v 16,55, bal 15,10, none 13,59; validity 15/15 main-only; settle 2/13, overshoot 0,167; **FPS off 31,23/stab10 23,53 SẠCH tỉ lệ 0,75**). Lệch rep **1,44** — rep1 một mình tốt hơn Q pooled, rep2 tệ hơn; preregister cấm chọn rep nên verdict theo pooled.
- **Pooled Y: stab10 15,77 (sd 1,37, khoảng 13,28–17,29, n=6), stab9v 15,67 (sd 1,63), bal 14,97, none 7,83.** Y−Q = +0,15 stab10 / +0,13 stab9v (gần nhất trong R 15,68 / S 16,10 / T 17,00 / U 16,71 / V 17,71 / W 16,31 / X 16,73 / Y 15,77); Y−B(HỢP chính 22 run) = −2,98/−2,66. **Theo §2: Y BÁC** (15,77 ≥ 15,62) — anchor re-anchoring không chuyển cải thiện offline (bench gap1 snap 11,63→4,88) thành MAE browser vượt Q, cùng mẫu P-275/W-282/X-283 dù biên hẹp nhất. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Khớp P1-284 từng số (rep1 15,05 / rep2 16,49). Static Y 2,0376/2,0371 — không dịch khung tĩnh. INVALID = **0** (P4 main 16/16 + 15/15, seek 3/3 valid) — ≤1 nhưng verdict BÁC do pooled.

### 4.2 B-verify 284 + tập rep B HỢP chính

- B-verify 284 (main-only, mọi cờ arm false gồm ANCHOR_Y=false, bundle DXaPSjKo trùng 283): **stab10 17,47** (17,9174/18,1285/16,3562; stab15 18,80, stab21 18,15, stab9v 18,14, bal 18,39, none 13,69; validity 15/15; settle 2/13, overshoot 0,133; **off 28,12/stab10 17,57 SẠCH tỉ lệ 0,62**). Static B **2,0369** (neo 2,037±0,001 ĐẠT). Stab10 **TRONG dải rep B 16,69–19,46**.
- **Tập HỢP chính của P4 (21 run cũ + B-284, LOẠI B-283 20,02 theo parent (j)-283): 22 run, n=66, stab10 pooled 18,75 (sd 3,21, khoảng 12,20–26,04), stab9v 18,33, bal 18,52, none 9,48.** (Nếu cộng cả B-283 ngoài dải: 23 run — không tính, parent đã quyết loại.)
- FPS sạch gộp: Y rep2 0,75 + B-284 0,62 → means script **19 run/0,62** (script thiếu S rep1 do log đè đợt 278); cộng S rep1 sạch 0,54 từ probe JSON 278 → **HỢP 20 run ≈ 0,62**; verdict KHÔNG ĐẠT 1,00× không đổi. FPS sạch đợt 284: 2 run, mean đợt 0,69.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–283: P1 đã đo trọn Y rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **Không có ứng viên F nào đợt 284.** N2a 3 run + guards (trừ tsc) + mọi script xong ~11:42Z, trước marker DECODE 11:43:33Z; watchdog sẵn sàng nhưng marker không lên giữa run nào của P4. Trong cửa DECODE [11:43:33Z, 12:20:31Z] và W1 [12:50:19Z, ~12:54:20Z] P4 chỉ poll đọc, 0 ghi. Sau GO mọi ghi qua gate CLEAR trong cùng lệnh (tone 12:25Z, snapshot/means 12:40Z, volkey 12:48Z, kfvol/tsc ~12:54–12:55Z). Parent/T3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle DXaPSjKo (giữ nguyên)

P2-284 đo trên bundle `index-DXaPSjKo.js` (clock284-results.txt ghi bundle từng pass). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–283, phán (i)-282/(i)-283: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone284-p4.py`, 12:25Z gate CLEAR rc=0; `pan284{a-d}-results.json` + `render284-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,049347 dB** (lần d, stereo-wav-steps, pan −0,5) → ĐẠT (283: 0,047589 — chuỗi tone 37→38 nếu parent tính; biên còn 0,005653 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,067627 dB** (lần b, vid-mp4-steps-long, pan +0,5) → ĐẠT (283: 0,044882). **VID cửa sổ đầu: a +0,043846, b +0,021383, c +0,005973, d +0,022642 — 4/4 ĐẠT lần hai liên tiếp** (chuỗi vid-head 1→2 nếu parent tính). SWEEP dropout thực [0,0,0,0]. Khớp `max284-results.txt` của P2 từng số (tone 0,049347 / vid 0,067627).
- **Đồng hồ** (`clock284-results.txt` P2, P4 đọc đối chiếu): **0/44 case ≥0,90×** (diff trung bình +0,055, bundle DXaPSjKo ghi từng pass) → KHÔNG ĐẠT chuẩn (ii); **trigger (f)-266 vẫn KÍCH HOẠT đợt 10** (0/44 ≤ 5/44; 283: 1/44). P2 là thẩm quyền đồng hồ.
- **Volkey** (`volkey284-p4.py`, 12:48Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1470 / 0,1547 / 0,1428 / 0,1302 / 0,1501 / 0,1396 / 0,1504 / 0,1512 dB → **8/8 ĐẠT, max 0,1547 dB** (run2) theo thước P4. P2 analyze báo max từng run 0,141–0,165 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol284-p4.py`, ~12:54Z sau W1 GO gate CLEAR rc=0; 4 run `kfvol284-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0307 / 0,0291 / 0,0286 / 0,0269 → **4/4 ≤ 0,0315, max 0,0307**; P2 analyze W1' v2 max 0,0261 / 0,0294 / 0,0244 / 0,0308 → **4/4 ≤ 0,0315, max 0,0308**. **Hai thước cùng verdict đợt này** (chuỗi kfvol ≤0,0315 đã gãy 3→0 ở 282 và GIỮ 0 ở 283 theo thước chặt: **0→1 theo cả hai thước**). W1-head v2 max (P4): run1 0,0337, run2 0,1020, run3 0,1556, run4 0,0242 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0359 / 0,0533 / 0,0642 / 0,0329.

## §8. Push #12 — không đổi, chờ user

- Theo (q)-283: đợt 264–283 = 266 batch / 634 entry / 571 distinct / 560 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm Y). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND284_P4_LIMITS.md` (+ `.done`), `scripts/parity284-run.mjs`, `scripts/parity284-run-test.mjs`, `scripts/playfalse284-run.mjs`, `scripts/playfalse-trigger284.test.ts`.
- Kit `hidden_files/round284-p4/`: parity284-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 11 file snapshot Y/B; `scratch/` gồm gate284.sh, check-gate284.sh, run-n2a284.sh, means-284-p4.py + means284-p4-out.txt, tone/volkey/kfvol284-p4.py + out, wide-rederive-284.mjs + out, failstop284-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm Y BÁC theo preregister (pooled 15,77 ≥ Q 15,62, stab9v 15,67; lệch rep 1,44; INVALID 0) — trục anchor re-anchoring đóng ở dạng này dù biên hẹp nhất R–Y (+0,15); Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-284 stab10 17,47 TRONG dải, static 2,0369; tập rep B HỢP chính = **22 run/18,75** (loại B-283 theo parent); FPS sạch HỢP 20 run ≈0,62 (script 19/0,62 + S rep1 0,54 probe).
3. N2a #85 HOLD UNMET 55/56; DECODE GO 12:20:31Z, W1 12:50:19Z–~12:54:20Z, P4 0 ghi trong cả hai cửa, không ứng viên F (T4 phán FINAL yên/W1).
4. Recon P2 bundle DXaPSjKo: tone 0/56 max 0,049347 ĐẠT (biên 0,0057); VID 0/28 max 0,067627, **vid head 4/4 lần hai**; đồng hồ 0/44 trigger (f)-266 đợt 10; volkey 8/8 max 0,1547 (P4)/0,165 (P2); **kfvol W1' 4/4 cả hai thước max 0,0307 (P4)/0,0308 (P2) — chuỗi kfvol 0→1**.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-12T12:55:38Z, trước FREEZE): thân file trước dòng footer này 14608 B / md5 09889354bef41f1bd7df661f88444cfa — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
