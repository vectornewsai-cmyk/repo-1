# PHASE9 ROUND287 P4 LIMITS — N2a #88 / PAIRS (arm AB BÁC + B-287 ngoài dải) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-287-P4-n`. Đợt 287 mở 20:35:51Z 12/12/2026; FREEZE 22:35Z; hạn cứng 23:35Z.

Neo: aggregate 286 `docs/PHASE9_ROUND286_LIMITS.md` §10+§14 ((i) tone max 0,049185 bundle CipW6z0L chuỗi 39→40, vid head 1/4 chuỗi GIỮ 0, đồng hồ 0/44 trigger (f)-266 đợt 12, kfvol hai thước cùng 4/4 chuỗi 2→3; (j) arm AA BÁC pooled 17,42, Q 15,62 tốt nhất, tập rep B HỢP chính 24 run/18,73 loại B-283; (q) parent-286 = 105, bàn giao P4-287: N2a #88 + PAIRS HỢP chính 24 run + recon P2) + `docs/PHASE9_ROUND286_P4_LIMITS.md`. Boot đầu đợt: uptime -s 20:35:07Z, boot_id `63cc1f8f-d52a-4889-b51f-37b4a5075ba1`; **reboot giữa đợt 21:29:25Z, boot_id `2e3fa8ba-2b54-4baa-b8fe-942d0ffdd938`** (kiểm trực tiếp; đánh số do T01/T2; P1 AB rep2 bị ngắt bởi reboot và chạy lại trọn, log `run-AB-rep2-reboot-interrupted.log`). Bundle P2 đợt này `index-CsOB1g06.js` (clock287-results.txt ghi từng pass — KHÁC CipW6z0L đợt 286); cuối đợt mọi cờ arm gồm `STABILIZE_MART_Q` + `STABILIZE_BIGBLOCK_X` + `STABILIZE_ANCHOR_Y` + `STABILIZE_MULTIBASE_Z` + `STABILIZE_SUBPXQ_AA` + `STABILIZE_BIDIR_AB` = false (kiểm trực tiếp ~21:50Z).

**Kết quả chính:** (1) N2a #88 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#87. (2) **Arm AB (Q + forward-backward symmetric, trục đối xứng estimator, P1 PREREG-287 §1) BÁC theo preregister: pooled OLD stab10 16,60 (n=6, rep1 17,05 / rep2 16,15, lệch rep 0,90), stab9v 16,92 — pooled ≥ Q 15,62 tới +0,97; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** INVALID chính: **0** (shaky1080/bal tracked như tiền lệ, validity rep1 15/16, rep2 15/15). Khớp P1-287 từng số. (3) **B-287 rep1 stab10 16,30 — NGOÀI dải rep B 16,69–19,46 (dưới sàn 0,39; static 2,04 ĐẠT neo); đề xuất LOẠI khỏi tập HỢP chính như tiền lệ B-283 (20,02 ngoài dải, parent (j)-283) → tập HỢP chính GIỮ 24 run/18,73; script P4 gồm B-287 cho 25 run/18,63 (n=75, sd 3,20) — parent quyết.** FPS sạch: đợt 287 **2 run sạch** (AB rep1 off 20,97 tỉ lệ 0,39; AB rep2 off 19,28 tỉ lệ 0,51; B off 12,04 loại) → script 22 run/0,61; cộng S rep1 sạch 0,54 từ probe JSON đợt 278 → **HỢP 23 run ≈ 0,61**. (4) Recon P2 bundle CsOB1g06: tone 0/56 max **0,049473 dB** ĐẠT (biên 0,005527); VID 0/28 max 0,064256 dB ĐẠT, **vid head 3/4** (a −0,014, b +0,020, c −0,535, d +0,019) — chuỗi vid-head GIỮ 0; đồng hồ **4/44** → trigger (f)-266 vẫn kích hoạt (≤5/44, đợt 13); volkey 8/8 max 0,1524 dB (thước P4) / 0,163 (thước P2); **kfvol W1' 4/4 theo CẢ HAI thước** (P4 max 0,0291, P2 max 0,0291, đều ≤ 0,0315) — **chuỗi kfvol 3→4 không phụ thuộc thước**. (5) **P4 không tự báo F nào đợt này** — N2a/guards/scripts xong trước marker DECODE, watchdog sẵn sàng không phải dùng; trong cửa DECODE chỉ poll đọc; W1 chưa thấy marker tới lúc nộp (~21:51Z).

## §0. Kit + gate

- Kit `hidden_files/round287-p4/{scratch,snap-p1}`; `gate287.sh`/`check-gate287.sh` (sed từ 286, 18 đường marker DECODE/W1 gồm `/tmp/W1-ACTIVE` + `/tmp/DECODE-MEASURING`); gate CLEAR lần đầu 20:37:02Z. Mọi ghi/chạy đo đều gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` trong cùng lệnh ghi (kèm gate287.sh đầy đủ khi chạy đo); N2a có watchdog poll marker 0,2 s, kill process-group ngay nếu marker lên giữa run — watchdog không kích hoạt lần nào.
- Scripts/tone/volkey/kfvol/wide/failstop 287 ghi xong **20:37–20:41Z, trước marker DECODE** (sed có kiểm soát từ 286, hằng 32808 không bị đụng — đã kiểm grep). Means script sửa tay từ bản 286 gốc (không sed mù): giữ nguyên lịch sử 286 AA, thêm H287/SNAP287/arm AB/RUNS AB+B-287/clean287/per_arm AB.
- Cửa DECODE-287: marker `hidden_files/DECODE-MEASURING` mtime 20:41:13Z (smoke), driver P3 đặt lại 20:44:34Z, **GO 21:16:31Z** (driver-287.log). P4 không ghi file nào trong cửa [20:41:13Z, 21:16:31Z] — chỉ poll đọc.
- Reboot giữa đợt 21:29:25Z (sau DECODE GO, ngoài cửa DECODE): P4 không ghi gì quanh thời điểm reboot (tone xong 21:20:51Z, snapshot/means 21:41Z sau reboot, gate CLEAR). W1-287/yên: chưa thấy marker W1 tới lúc nộp (~21:51Z); verdict yên/W1 thuộc T4.

## §1. N2a #88 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity287-run.mjs`, `scripts/parity287-run-test.mjs`, `scripts/playfalse287-run.mjs`, `scripts/playfalse-trigger287.test.ts` (sed có kiểm soát từ 286).
- Run1 20:37:04–20:38:41Z, run2 20:38:44–20:39:41Z, run3 20:39:41–20:40:23Z — **cả 3 run xong trước marker DECODE 20:41:13Z**, watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round287-p4/parity287-report-run{1,2,3}.json` (101.919 B mỗi file); md5 `fc65bd12aa944b40949dd8779fd29a5e` / `06279879e804cb8daae86334a2ab1966` / `c75a1e00d839b606ec0c42c881d9632a`. N2a #88 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0; playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0; fail-stop rc=3 đúng kỳ vọng marker giả; wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–286. Tất cả xong trước marker DECODE (~20:40:47Z).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 log 0 B lúc ~21:50Z (gate CLEAR trong cùng lệnh).

## §3. Yên / W1-287

- Chưa thấy marker W1 tới ~21:51Z; P4 nộp đủ 3 cờ trước FREEZE; verdict yên/W1 thuộc T4.

## §4. PAIRS / arm AB / B HỢP / FPS / H1

### 4.1 Arm AB — BÁC theo preregister

- P1 PREREG-287 §2 (viết trước run đầu): AB ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe/seek AB rep1 (headed-parity-runAB-retry1), AB rep2 (main-only, chạy lại trọn sau reboot 21:29:25Z) + B rep1 (main-only) vào `snap-p1/` (11 file, 21:41Z gate CLEAR), tính lại độc lập `means-287-p4.py` (chạy 21:41Z gate CLEAR rc=0, OLD khi có file -OLD).
- **AB rep1 stab10 17,05** (stab15 17,39, stab21 17,16, stab9v 17,20, bal 17,73, none 13,69; validity 15/16 played — shaky1080/bal tiền lệ, settle exact 3/stable 13, overshoot 0,227; FPS off 20,97/stab10 8,10 — SẠCH, tỉ lệ 0,39). **AB rep2 stab10 16,15** (stab15 17,29, stab21 16,50, stab9v 16,65, bal 15,05, none 2,07; validity 15/15 main-only; settle 1/14, overshoot 0,178; FPS off 19,28/stab10 9,76 — SẠCH, tỉ lệ 0,51). Lệch rep **0,90**.
- **Pooled AB: stab10 16,60 (sd 1,32, khoảng 14,53–18,02, n=6), stab9v 16,92 (sd 1,87), bal 16,12, none 7,88.** AB−Q = +0,97 stab10 / +1,39 stab9v (so R 15,68 / S 16,10 / T 17,00 / U 16,71 / V 17,71 / W 16,31 / X 16,73 / Y 15,77 / Z 18,40 / AA 17,42 / AB 16,60); AB−B(HỢP chính 24 run) = −2,13/−1,27. **Theo §2: AB BÁC** (16,60 ≥ 15,62) — bidir offline cải thiện gap1 (snap 11,63→9,35) không chuyển thành MAE browser, cùng mẫu P/W/X/Y/Z/AA; trục đối xứng estimator đóng. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Khớp P1-287 từng số (rep1 17,05 / rep2 16,15 / pooled 16,60). Static AB 2,04/2,04. INVALID chính = **0**.

### 4.2 B-verify 287 + tập rep B HỢP chính

- B-verify 287 (main-only, mọi cờ arm false gồm BIDIR_AB=false): **stab10 16,30** (stab15 17,58, stab21 15,93, stab9v 16,60, bal 17,74, none 13,69; validity 15/15; settle 3/12, overshoot 0,118; **off 12,04/stab10 7,04 KHÔNG sạch** off <18, tỉ lệ thô 0,58). Static B **2,04** (neo 2,037±0,001 ĐẠT làm tròn 2 chữ số của means script). Stab10 **NGOÀI dải rep B 16,69–19,46, dưới sàn 0,39** — lần đầu B-verify dưới dải (B-283 20,02 trên trần đã bị loại theo parent (j)-283).
- **Đề xuất P4: LOẠI B-287 khỏi tập HỢP chính theo cùng tiền lệ ngoài-dải → tập HỢP chính GIỮ 24 run, n=72, stab10 pooled 18,73, stab9v 18,19, bal 18,46, none 9,34** (parent quyết; nếu parent gồm B-287 thì 25 run/n=75/18,63, sd 3,20, khoảng 12,20–26,04, stab9v 18,12 — số script P4; P1 means script pooled B n=72/18,64 với thành phần khác — gồm B-283, chưa gồm B-287).
- FPS sạch gộp: đợt 287 **2 run sạch** (AB rep1 0,39 + AB rep2 0,51, mean đợt 0,45) → means script **22 run/0,61**; cộng S rep1 sạch 0,54 từ probe JSON 278 → **HỢP 23 run ≈ 0,61**; verdict KHÔNG ĐẠT 1,00× không đổi. Chi phí search gấp đôi của AB thấy rõ: tỉ lệ FPS sạch AB 0,39/0,51 thấp hơn pooled 0,61.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–286: P1 đã đo trọn AB rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **Không có ứng viên F nào đợt 287.** N2a 3 run + guards (trừ tsc) + mọi script xong ~20:41Z, trước marker DECODE 20:41:13Z; watchdog sẵn sàng nhưng marker không lên giữa run nào của P4. Trong cửa DECODE [20:41:13Z, 21:16:31Z] P4 chỉ poll đọc, 0 ghi. Sau GO mọi ghi qua gate CLEAR trong cùng lệnh (tone 21:20:51Z, snapshot/means 21:41Z, volkey 21:47Z, kfvol 21:49Z, tsc ~21:50Z). Reboot 21:29:25Z giữa đợt không chạm ghi nào của P4. W1 chưa thấy marker tới lúc nộp. Parent/T3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle CsOB1g06 (đổi từ CipW6z0L)

P2-287 đo trên bundle `index-CsOB1g06.js` (clock287-results.txt ghi bundle từng pass). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–286, phán (i)-282/(i)-283: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone287-p4.py`, 21:20:51Z gate CLEAR rc=0; `pan287{a-d}-results.json` + `render287-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,049473 dB** (lần a, stereo-mp3-steps, pan −0,5) → ĐẠT (286: 0,049185 — chuỗi tone 40→41 nếu parent tính qua flip bundle; biên còn 0,005527 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,064256 dB** (lần c, vid-mp4-steps-long, pan +0,5) → ĐẠT (286: 0,075788). **VID cửa sổ đầu: a −0,014138, b +0,020095, c −0,535171, d +0,019388 — 3/4 ĐẠT** (chuỗi vid-head 4/4 GIỮ 0; c vượt rõ ngưỡng 0,05, load1 đầu pass c 0,59 thấp nhất theo head287-analysis của P2 — cơ chế lag-ct không giải thích được c đợt này, nguyên nhân thuộc P2/parent phán). SWEEP dropout thực [0,0,0,0]. Khớp `max287-results.txt` của P2 từng số (tone 0,049473 / vid 0,064256).
- **Đồng hồ** (`clock287-results.txt` P2, P4 đọc đối chiếu): **4/44 case ≥0,90×** (cả 4 ở pass a, diff trung bình +0,044, bundle CsOB1g06 ghi từng pass) → KHÔNG ĐẠT chuẩn (ii); **trigger (f)-266 vẫn KÍCH HOẠT đợt 13** (4/44 ≤ 5/44; 286: 0/44). P2 là thẩm quyền đồng hồ.
- **Volkey** (`volkey287-p4.py`, 21:47Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1423 / 0,1012 / 0,1266 / 0,1462 / 0,1429 / 0,1510 / 0,1319 / 0,1524 dB → **8/8 ĐẠT, max 0,1524 dB** (run8) theo thước P4. P2 analyze báo max từng run 0,112–0,163 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol287-p4.py`, 21:49Z gate CLEAR rc=0; 4 run `kfvol287-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0273 / 0,0276 / 0,0291 / 0,0289 → **4/4 ≤ 0,0315, max 0,0291**; P2 analyze W1' v2 max 0,0287 / 0,0240 / 0,0291 / 0,0266 → **4/4 ≤ 0,0315, max 0,0291**. **Hai thước cùng verdict đợt này** (chuỗi kfvol ≤0,0315: **3→4 theo cả hai thước**). W1-head v2 max (P4): run1 0,1546, run2 0,0951, run3 0,1540, run4 0,0644 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0712 / 0,0373 / 0,0475 / 0,0442.

## §8. Push #12 — không đổi, chờ user

- Theo (q)-286: đợt 264–286 = 308 batch / 732 entry / 661 distinct / 650 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm AB). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND287_P4_LIMITS.md` (+ `.done`), `scripts/parity287-run.mjs`, `scripts/parity287-run-test.mjs`, `scripts/playfalse287-run.mjs`, `scripts/playfalse-trigger287.test.ts`.
- Kit `hidden_files/round287-p4/`: parity287-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 11 file snapshot AB/B; `scratch/` gồm gate287.sh, check-gate287.sh, run-n2a287.sh, means-287-p4.py + means287-p4-out.txt, tone/volkey/kfvol287-p4.py + out, wide-rederive-287.mjs + out, failstop287-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm AB BÁC theo preregister (pooled 16,60 ≥ Q 15,62, stab9v 16,92; lệch rep 0,90; INVALID chính 0) — trục đối xứng estimator đóng; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-287 stab10 16,30 NGOÀI dải dưới sàn, static 2,04; đề xuất LOẠI khỏi HỢP chính như B-283 → **tập rep B HỢP chính GIỮ 24 run/18,73** (gồm B-287: 25 run/18,63); FPS sạch đợt 287 2 run (AB 0,39/0,51), script 22 run/0,61, HỢP 23 run ≈0,61.
3. N2a #88 HOLD UNMET 55/56; DECODE GO 21:16:31Z, reboot giữa đợt 21:29:25Z, W1 chưa thấy tới lúc nộp, P4 0 ghi trong cửa DECODE, không ứng viên F (T4 phán FINAL yên/W1).
4. Recon P2 bundle CsOB1g06: tone 0/56 max 0,049473 ĐẠT (biên 0,005527); VID 0/28 max 0,064256, **vid head 3/4 — chuỗi GIỮ 0**; đồng hồ 4/44 trigger (f)-266 đợt 13; volkey 8/8 max 0,1524 (P4)/0,163 (P2); **kfvol W1' 4/4 cả hai thước max 0,0291 (P4)/0,0291 (P2) — chuỗi kfvol 3→4**.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-12T21:51:28Z, trước FREEZE): thân file trước dòng footer này 15146 B / md5 14383ece1e0fef59ac9a9be7faa64bde — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
