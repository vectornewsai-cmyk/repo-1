# PHASE9 ROUND280 P4 LIMITS — N2a #81 / PAIRS (arm U BÁC + B HỢP 19 run) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-280-P4-n`. Đợt 280 mở 23:35:51Z 11/12/2026; FREEZE ~01:35:51Z 12/12; hạn cứng 02:35:51Z.

Neo: aggregate 279 `docs/PHASE9_ROUND279_LIMITS.md` §14.2 (j)(q) (KHÔNG SẠCH; (j) arm T BÁC pooled 17,00, Q 15,62 tốt nhất, **tập rep B HỢP GỒM B-279 = 18 run/18,95**; (q) parent-279 = 91; bàn giao P4-280: N2a #81 + PAIRS HỢP 18 run + recon P2) + `docs/PHASE9_ROUND279_P4_LIMITS.md`. Boot mở đợt 23:35:05Z boot_id `5621a351-a246-4e1f-8f0a-1a7bbb9f6239` (brief parent: khả năng #271/reboot #90); kiểm lại 00:14Z/00:46Z boot không đổi giữa đợt. Bundle P2/B `index-DtJ4oPfW.js`; bundle staging U `index-2E2sTswr.js` (P1); cuối đợt mọi cờ arm (`STABILIZE_MART_Q`/`STABILIZE_MARTGAUSS_R`/`STABILIZE_MARTDELAY_S`/`STABILIZE_MARTZOOM_T`/`STABILIZE_MARTSHRINK_U`) = false (kiểm trực tiếp `stabilizePreview.ts`).

**Kết quả chính:** (1) N2a #81 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#80. (2) **Arm U (Q + correction shrinkage α=0,85, trục biên độ correction, P1) BÁC theo preregister PREREG-280 §1.3: pooled OLD stab10 16,71 (n=6, rep1 17,33 / rep2 16,09, lệch rep 1,24), stab9v 15,83 — pooled ≥ Q 15,62; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** INVALID: **0/30 snapshot main** (phạm vi P1); P4 đếm gồm slot seek played: **1/31** (rep1 shaky1080/bal, tracked 6) — cả hai phạm vi ≤ 1, verdict BÁC do pooled. Khớp P1-280 từng số. (3) **B-280 rep1 stab10 16,83 — TRONG dải rep B 16,69–19,46 (static 2,0377 ĐẠT neo); tập rep B HỢP gồm B-279 (phán (j)-279) + B-280: 19 run, n=57, stab10 pooled 18,84 (sd 3,36, khoảng 12,20–26,04), stab9v 18,33, bal 18,72.** FPS sạch: U rep2 0,70 + B 0,47 (2 run sạch đợt 280) → script 13 run/0,60; cộng S rep1 sạch 0,54 từ probe JSON đợt 278 (log bị đè) → **HỢP 14 run ≈ 0,59**. (4) Recon P2 bundle DtJ4oPfW: tone 0/56 max **0,049230 dB** ĐẠT; VID 0/28 max 0,070024 dB ĐẠT, **vid head 1/4** (a −0,212, b −0,004, c −0,119, d −0,128); đồng hồ **2/44** → trigger (f)-266 vẫn kích hoạt (≤5/44); volkey 8/8 max 0,1548 dB (thước P4) / 0,165 (thước P2); kfvol W1' 4/4 max v2 0,0300 (P4) / 0,0312 (P2) — cả hai thước ≤ 0,0315, chuỗi kfvol 1 → 2 theo cả hai thước (parent phán). (5) **P4 không tự báo F nào đợt này** — N2a/guards xong trước marker DECODE, watchdog sẵn sàng không phải dùng; trong cửa DECODE chỉ poll đọc.

## §0. Kit + gate

- Kit `hidden_files/round280-p4/{scratch,snap-p1}`; `gate280.sh`/`check-gate280.sh` (sed từ 279, 18 đường marker DECODE/W1 gồm `/tmp/W1-ACTIVE` + `/tmp/DECODE-MEASURING`); gate CLEAR lần đầu 23:37:41Z. Mọi ghi/chạy đo đều gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` + gate280.sh trong cùng lệnh; N2a có watchdog poll marker 0,2 s, kill process-group ngay nếu marker lên giữa run — watchdog không kích hoạt lần nào.
- Scripts/means/tone/volkey/kfvol/wide/failstop 280 ghi xong **23:37–23:42Z, trước marker DECODE**. Means script sửa tay: giữ nguyên lịch sử 279 (T/B-279, SNAP279, clean279 — không sed mù), thêm H280/SNAP280/arm U/RUNS U+B-280; B HỢP = 19 run.
- Cửa DECODE-280: marker `hidden_files/DECODE-MEASURING` birth 23:44:14Z; driver P3 bắt đầu 23:47:14Z, long OK 23:52:10Z, normal-a OK 23:58:49Z, b OK 00:03:40Z, c OK 00:09:18Z, d OK 00:15:40Z, **GO 00:15:40Z** (driver-280.log; P4 kiểm trực tiếp marker vắng 00:15:41Z). P4 không ghi file nào trong cửa [23:44:14Z, 00:15:40Z] — chỉ poll đọc. (P1 probe U rep1 lần đầu bị marker chặn ghi 23:44:17Z và dừng ngay — việc của P1, P4 không liên quan.)
- W1-280/yên #144: chưa mở tới lúc P4 nộp (marker vắng kiểm trực tiếp 00:46Z) (T4 là thẩm quyền FINAL yên/W1).

## §1. N2a #81 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity280-run.mjs`, `scripts/parity280-run-test.mjs`, `scripts/playfalse280-run.mjs`, `scripts/playfalse-trigger280.test.ts` (sed có kiểm soát từ 279).
- Run1 23:37:41–23:39:37Z, run2 23:39:41–23:40:31Z, run3 23:40:31–23:41:16Z — **cả 3 run xong trước marker DECODE 23:44:14Z**, watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`** (worst_err_st 0,398; worst_AM_depth 0,534 — giống hệt #70–#80), rc=1 đúng kỳ vọng.
- Reports `round280-p4/parity280-report-run{1,2,3}.json` (101.917/101.919/101.919 B); md5 `d327ca8366ad3c4e066c7ec1b7c68f49` / `a1bf323bd831eb021429b475b35b0d6b` / `45e37b56a52cf8cdaf5b2df1fd63a970`. N2a #81 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0; playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0; fail-stop rc=3 đúng kỳ vọng marker giả; wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–279. Tất cả xong trước marker DECODE (~23:41:43Z).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 log 0 B lúc 00:46:34Z sau GO (gate CLEAR trong cùng lệnh; lần chạy từ root repo 00:45:50Z rc=1 vì không có tsconfig ở root — không phải lỗi code, chạy lại đúng thư mục rc=0).

## §3. Yên #144 / W1-280

- W1 chưa mở tới lúc P4 nộp (marker vắng kiểm trực tiếp suốt sau GO). P4 nộp đủ 3 cờ trước W1/FREEZE, không ghi gì sau đó; verdict yên/W1 thuộc T4.

## §4. PAIRS / arm U / B HỢP / FPS / H1

### 4.1 Arm U — BÁC theo preregister

- P1 PREREG-280 §1.3 (viết 23:41Z, trước run đầu): U ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe/seek U rep1 (từ `headed-parity-runU-retry1`, chạy lại sau GO), U rep2 + B rep1 vào `snap-p1/` (12 file, 00:34Z + 00:42Z gate CLEAR), tính lại độc lập `means-280-p4.py` (chạy 00:42Z gate CLEAR rc=0, 60 run, OLD khi có file -OLD).
- **U rep1 stab10 17,33** (stab15 14,36, stab21 16,80, stab9v 16,16, bal 16,28, none 13,59; validity played 15/16 gồm seek shaky1080/bal INVALID tracked 6 → main 15/15; settle exact 4/stable 12, overshoot 0,150; off 12,23 dưới ngưỡng sạch 18, loại). **U rep2 stab10 16,09** (stab15 16,40, stab21 14,03, stab9v 15,51, bal 16,46, none 20,74; validity 15/15 main-only; settle 4/11, overshoot 0,122; **FPS off 30,65/stab10 21,31 SẠCH tỉ lệ 0,70**). Lệch rep **1,24** (cả hai rep đều ≥ Q pooled nên verdict không phụ thuộc chọn rep).
- **Pooled U: stab10 16,71 (sd 1,09, khoảng 15,40–18,68, n=6), stab9v 15,83 (sd 2,38), bal 16,37, none 17,17.** U−Q = +1,09 stab10 / +0,29 stab9v; U−T = −0,29; U−S = +0,61; U−B(HỢP 19 run) = −2,13/−2,50. **Theo §1.3: U BÁC** (16,71 ≥ 15,62) — co correction 15% không hơn Q ở browser dù bench GT snap ủng hộ (P1: bench snapshot bị nhiễu resampling, đã caveat trước). **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Khớp P1-280 từng số (pooled U 16,71, rep1 17,33, rep2 16,09, stab9v 15,83, bal 16,37). Static U 2,0371/2,0376 — không dịch khung tĩnh. INVALID phạm vi: P1 đếm **0/30 main**, P4 đếm gồm seek **1/31** — khác phạm vi như R/S/T, cả hai ≤1, verdict không đổi.

### 4.2 B-verify 280 + tập rep B HỢP 19 run

- B-verify 280 (main-only, mọi cờ arm false gồm MARTSHRINK_U=false, bundle DtJ4oPfW): **stab10 16,83** (19,3344/15,2796/15,8803; stab15 18,41, stab21 16,24, stab9v 17,16, bal 18,18, none 13,69; validity 15/15; settle 3/12, overshoot 0,093; **off 35,84/stab10 16,88 SẠCH, tỉ lệ 0,47**). Static B **2,0377** (neo 2,037±0,001 ĐẠT). Stab10 **trong dải rep B 16,69–19,46** (khác B-279 22,65 ngoài dải tải nặng — rep đó vẫn trong tập HỢP theo phán (j)-279, caveat giữ nguyên).
- **Tập HỢP của P4 (union mọi run B đã đo, tiền lệ 274 + phán (j)-279 gồm B-279): 19 run, n=57, stab10 pooled 18,84 (sd 3,36, khoảng 12,20–26,04), stab9v 18,33, bal 18,72, none 8,82.** (Pooled B theo means script của P1 = 18,80, n=51 — tập của P1 khác tập HỢP của P4/parent, ghi cả hai.)
- FPS sạch gộp: U rep2 0,70 + B-280 0,47 → means script **13 run/0,60** (script thiếu S rep1 do log đè đợt 278); cộng S rep1 sạch 0,54 từ probe JSON 278 → **HỢP 14 run ≈ 0,59**; verdict KHÔNG ĐẠT 1,00× không đổi. FPS sạch đợt 280: 2 run (U rep2 0,70, B 0,47), mean đợt 0,58.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–279: P1 đã đo trọn U rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **Không có ứng viên F nào đợt 280.** N2a 3 run + guards (trừ tsc) xong ~23:41:43Z, trước marker DECODE 23:44:14Z; watchdog sẵn sàng nhưng marker không lên giữa run nào của P4. Trong cửa DECODE [23:44:14Z, 00:15:40Z] P4 chỉ poll đọc, 0 ghi. Sau GO mọi ghi qua gate CLEAR trong cùng lệnh (snapshot 00:34/00:42Z, means/tone 00:42Z, volkey/kfvol 00:45Z, tsc 00:46Z). Parent/T3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle DtJ4oPfW (mới, sau patch arm U)

P2-280 đo trên bundle `index-DtJ4oPfW.js` (khác CALLX-R9 của 279 vì source thêm cờ MARTSHRINK_U; bundle B trùng DtJ4oPfW vì cờ U false bị loại — P1). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278/279): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone280-p4.py`, 00:42Z gate CLEAR rc=0; `pan280{a-d}-results.json` + `render280-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,049230 dB** (lần d, stereo-wav-steps, pan −0,5) → ĐẠT (279: 0,047896 trên CALLX-R9 — bundle khác, parent quyết chuỗi tone 33→34 hay tính lại; biên còn 0,005770 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,070024 dB** (lần a, pan +0,5) → ĐẠT (279: 0,073826). **VID cửa sổ đầu: a −0,211876, b −0,003666, c −0,119049, d −0,128403 — 1/4 ĐẠT** (279: 1/4; chuỗi vid-head GIỮ 0 nếu parent tính). SWEEP dropout thực [0,0,0,0]. Khớp `max280-results.txt` của P2 từng số (tone 0,049230 / vid 0,070024).
- **Đồng hồ** (`clock280-results.txt` P2, P4 đọc đối chiếu): **2/44 case ≥0,90×** (q5 sweep 0,93× + vid 0,99×; diff trung bình +0,036, bundle DtJ4oPfW ghi từng pass) → KHÔNG ĐẠT chuẩn (ii); **trigger (f)-266 vẫn KÍCH HOẠT** (2/44 ≤ 5/44; 279: 4/44). P2 là thẩm quyền đồng hồ.
- **Volkey** (`volkey280-p4.py`, 00:45Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1396 / 0,1359 / 0,1515 / 0,1514 / 0,1548 / 0,1482 / 0,1499 / 0,1511 dB → **8/8 ĐẠT, max 0,1548 dB** (run5) theo thước P4. P2 analyze báo max từng run 0,150 / 0,147 / 0,162 / 0,162 / 0,165 / 0,159 / 0,160 / 0,162 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol280-p4.py`, 00:45Z gate CLEAR rc=0; 4 run `kfvol280-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run 0,0286 / 0,0300 / 0,0299 / 0,0300 → **4/4 ≤ 0,0315 ĐẠT, max 0,0300 dB** theo thước P4; P2 analyze W1' v2 max 0,0245 / 0,0312 / 0,0261 / 0,0230 — **cả hai thước đều ≤ 0,0315** (chuỗi kfvol ≤0,0315: 1 → 2 theo cả hai thước, parent phán). W1-head v2 max: run1 0,1561, run2 0,0594, run3 0,0462, run4 0,1150 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0642 / 0,0348 / 0,0354 / 0,0459.

## §8. Push #12 — không đổi, chờ user

- Theo (c)/(q)-279: đợt 264–279 = 210 batch / 504 entry / 451 distinct / 440 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts/preview.tsx nay thêm patch arm U). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND280_P4_LIMITS.md` (+ `.done`), `scripts/parity280-run.mjs`, `scripts/parity280-run-test.mjs`, `scripts/playfalse280-run.mjs`, `scripts/playfalse-trigger280.test.ts`.
- Kit `hidden_files/round280-p4/`: parity280-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 12 file snapshot U/B; `scratch/` gồm gate280.sh, check-gate280.sh, run-n2a280.sh, means-280-p4.py + means280-p4-out.txt, tone/volkey/kfvol280-p4.py + out, wide-rederive-280.mjs + out, failstop280-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm U BÁC theo preregister (pooled 16,71 ≥ Q 15,62, stab9v 15,83; lệch rep 1,24; INVALID 0/30 main, 1/31 gồm seek) — trục biên độ correction/shrinkage đóng ở dạng này; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-280 stab10 16,83 trong dải, static 2,0377; tập rep B HỢP = **19 run/18,95→18,84** (gồm B-279 theo (j)-279 + B-280); FPS sạch HỢP 14 run ≈0,59 (script 13/0,60 + S rep1 0,54 probe).
3. N2a #81 HOLD UNMET 55/56; DECODE GO 00:15:40Z, P4 0 ghi trong cửa, không ứng viên F; W1/yên #144 chưa mở tới lúc P4 nộp (T4 phán FINAL); boot không đổi giữa đợt.
4. Recon P2 bundle DtJ4oPfW: tone 0/56 max 0,049230 ĐẠT (biên 0,0058); VID 0/28 max 0,070024, **vid head 1/4**; đồng hồ 2/44 trigger (f)-266 vẫn kích hoạt; volkey 8/8 max 0,1548 (P4)/0,165 (P2); kfvol W1' 4/4 max 0,0300 (P4)/0,0312 (P2), cả hai thước ≤0,0315 (chuỗi 1→2).
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-12T00:47:28Z, trước FREEZE): thân file trước dòng footer này 14575 B / md5 b7356436acff862539c8e23e2c6547d4 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
