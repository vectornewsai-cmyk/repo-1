# PHASE9 ROUND275 P4 LIMITS — N2a #76 / PAIRS (B HỢP) / arm P / recon P2

Tất cả giờ trong file này là UTC, trừ khi ghi rõ +07. Số đo thật, có nguồn; F tự báo dạng `F-275-P4-n`. Đợt 275 mở 08:35:51Z 11/12/2026; FREEZE ~10:35:51Z; hạn cứng 11:35:51Z.

Neo: aggregate đợt 274 `docs/PHASE9_ROUND274_LIMITS.md` (78.178 B, md5 `f7f587fd`, §14.2 parent, ĐỢT SẠCH #52; (q) parent-274 = 81). Boot mở đợt #261 (btime 07:06:48Z, boot_id `eab773e5…`); **reboot giữa đợt lúc 09:07:30Z** (boot mới `8dabb4a4-c1ea-4f1c-9c21-fe72376ac974`, kiểm trực tiếp `uptime -s` 09:08:34Z) — trong cửa DECODE, driver P3 relaunch 09:08:50Z. Bundle: mở đợt `index-DA3R7cKv.js` (md5 `2ae285d9…`); P1 áp patch `STABILIZE_SUBPX_P` + build, dist đổi sang `index-C8GarxbG.js` (1.861.705 B, md5 `748c70b480895a605de6b97a09fb2c82`, mtime 08:43Z) — P2 đo tone/clock trên bundle mới này; cuối đợt `STABILIZE_SUBPX_P = false` (P1 flip về cho B-verify, kiểm 10:03Z).

**Kết quả chính của lane:** (1) N2a #76 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#75. (2) **Arm P ĐÃ ĐO (P1): pooled stab10 17,94 (n=6, rep1 18,83 / rep2 17,05), stab9v 18,11 — TỆ HƠN K 16,69 (+1,25) và O 16,57 (+1,37) → theo tiêu chí preregister P1 §1.3, P BÁC** (pooled ≥ K); H1 vẫn mở, arm tốt nhất vẫn O 16,57. Validity P: 16/16 + 15/15 valid. (3) **Tập rep B HỢP: thêm 275-B rep1 (stab10 19,12) → 14 run, n=42, stab10 pooled 18,49** (sd 3,16, khoảng 12,20–25,26), stab9v 18,49, bal 18,69. FPS sạch gộp GIỮ 8 run / 0,64 (cả 3 run 275 đều SẬP off <18). (4) Headed-parity riêng của P4 KHÔNG chạy (lý do §5 — patch đã áp nhưng P1 đã đo đủ 2 rep P; P2 đang headed volkey; sát FREEZE; flip source chung). (5) Recon P2 trên bundle C8GarxbG: tone 0/56 max **0,045834 dB**, VID 0/28 max 0,067828 dB, vid head 2/4 vượt; đồng hồ **1/44** → trigger (f)-266 KÍCH HOẠT (≤5/44); volkey 8/8 max 0,1623 dB; kfvol W1' 4/4 ≤0,0315 max 0,0263 dB (kit đủ probe). (6) Yên #139 = 0 lượt hợp lệ (tickCost 70,0/70,0/73,0 ms). (7) P4 không ghi file nào trong cửa DECODE/W1 đợt này — mọi ghi qua `gate275.sh || exit 1` thật sự (không lặp F-274-P4-1).

## §0. Kit + gate

- Kit `hidden_files/round275-p4/{scratch,snap-p1}`; `check-gate275.sh`/`gate275.sh` (sed từ 274, kiểm 4 đường DECODE + 3 đường W1); gate CLEAN lần đầu 08:36:44Z.
- Mọi lần ghi/chạy đo của lane đều có gate-check `|| exit 1` trong cùng lệnh, gồm lần tạo `means-275-p4.py` 08:46:12Z (gate CLEAR cùng giây — marker DECODE lên 08:46:12,41Z, ngay sau khi lệnh ghi xong; P4 dừng ghi từ đó, không ghi gì trong cửa). Khác đợt 274 (F-274-P4-1 ghi trong S1a không gate-check): đợt này 0 lần ghi trong cửa theo kiểm của lane (parent/T3/T4 scan đối chiếu).
- Cửa DECODE-275 (marker + log driver P3): marker birth 08:46:12Z (cả 2 đường HF + repo-1); driver bắt đầu 08:49:09Z; long OK 08:54:06Z, normal-a OK 08:59:40Z, normal-b OK 09:04:32Z; **reboot 09:07:30Z giết driver giữa normal-c**; driver relaunch 09:08:50Z (marker stale, đặt lại), long OK 09:14:01Z, a OK 09:19:55Z, b OK 09:26:34Z, c/d xong, **GO 09:38:36Z** (trap log driver). Gate CLEAR kiểm trực tiếp 09:38:45Z.
- W1-275: attempt1 09:38:53–09:42:37Z, attempt2 09:43:06–09:46:53Z, attempt3 tới 09:51:37Z (poller thoát, hết 3 attempt); gate CLEAR 09:51:11Z. P4 không ghi trong các cửa W1 (chỉ poll đọc).

## §1. N2a #76 — HOLD UNMET 55/56

- Scripts mới trong repo (sed từ 274, gate CLEAN 08:36:44Z): `scripts/parity275-run.mjs`, `scripts/parity275-run-test.mjs`, `scripts/playfalse275-run.mjs`, `scripts/playfalse-trigger275.test.ts`.
- 3 run: tất cả **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`** (worst_err_st 0,398; worst_AM_depth 0,534 — giống hệt #70–#75), rc=1 đúng kỳ vọng. Run3 attempt đầu bị timeout 110 s của chính P4 cắt (rc=124, 08:42:04Z, tranh chấp máy) — chạy lại trọn, rc=1, 55/56; log attempt cắt đã bị ghi đè bởi lần chạy lại (ghi rõ ở đây thay vì giữ file).
- Reports `round275-p4/parity275-report-run{1,2,3}.json` (101.919/101.919/101.918 B); md5 run1 `a8ec2b76a585c2c174e520350e3c3a71`, run2 `00e622cf29fd71cea13d69a6733bd6f6`, run3 `feae76776026886511f666e6a409d2fc`; generatedAt 08:37:43/08:40:08/08:44:04Z. N2a #76 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- tsc rc=0 từ `apps/web`, log 0 B (gate 08:44:10Z; lưu ý: tsc chạy khi `STABILIZE_SUBPX_P` đã áp — patch P1 qua typecheck).
- parity-test **40 PASS** (rc=0). playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ (rc=0). fail-stop rc=3 đúng kỳ vọng với marker giả. wide-rederive **20/20** nhưng chỉ từ file round206 `chrome-2026-11-28T11-49-11-642Z.json` (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–274.
- Headed-parity scripts (run275-p4.sh, run275-p4-norestore.sh, probe-275-p4-parity.mjs, compare-275-p4-seek-runP.mjs) syntax OK 08:46:00Z.

## §3. Yên #139 / W1-275 — 0 lượt hợp lệ

- 3 attempt đều KHÔNG hợp lệ: tickCost median att1 70,0 ms, att2 70,0 ms, att3 73,0 ms (đều > 60, cổng F-146-T4-1; log poller T4); poller thoát 09:51:37Z "DA HET 3 ATTEMPT/DT, khong co luot hop le". **Yên #139 = 0 lượt hợp lệ** (T4 phán FINAL). Chuỗi tickCost vượt bar: 9/9 attempt ở 272–274 + 3/3 ở 275.

## §4. PAIRS / arm P / B HỢP / FPS / H1

### 4.1 Arm P — ĐÃ ĐO, BÁC theo preregister

- P1 áp patch `STABILIZE_SUBPX_P` (count 0 lúc 08:37Z → `= true` dòng 758 khi chạy P; PREREG-275 viết mới, tiêu chí §1.3: P BÁC nếu pooled stab10 ≥ K 16,69). P4 snapshot compare/probe/seek cả 2 rep vào `snap-p1/` (rep1 08:45Z + OLD rep1 09:59Z từ headed-parity-runP-retry1; rep2 09:59Z) và tính lại độc lập bằng `means-275-p4.py` (chạy 10:06:10Z, gate CLEAN, rc=0, 45 run, phương pháp OLD khi có file -OLD).
- **P rep1 stab10 18,83** (stab15 17,23, stab21 17,46, stab9v 17,84, bal 18,24, none 16,81; validity 16/16; settle exact 4/stable 12, overshoot 0,152; FPS off 13,18 SẬP, stab/off 0,41). **P rep2 stab10 17,05** (stab15 18,56, stab21 19,51, stab9v 18,37, bal 15,38, none 13,59; validity 15/15; settle 2/13, overshoot 0,131; off 14,74 SẬP, 0,39). Lệch rep 1,78.
- **Pooled P: stab10 17,94 (sd 2,06, khoảng 15,02–21,02, n=6), stab9v 18,11 (sd 2,85), bal 16,81, none 15,20.** P−K = +1,25 stab10 (stab9v −0,09); P−O = +1,37; P−B(HỢP) = −0,55. **Theo §1.3 preregister: P BÁC** — sub-pixel parabolic (−68% meanEuclid offline) không chuyển thành MAE browser tốt hơn; đúng caveat P1 ghi trước (est_err browser lớn hơn offline nhiều). Không đạt bar ≤15. **H1 VẪN MỞ**; arm tốt nhất stab10 vẫn O 16,57 (cách bar 1,57), stab9v tốt nhất N 16,45. P1 là thẩm quyền phán arm P; P4 đối chiếu khớp số liệu thô.
- Caveat none: P none 16,81/13,59 vs B-275 none 1,95 (spread 14,86) — slot none lệch do khung lấy mẫu (script đã flag dạng này từ trước, không phải nhiễu pipeline); static P 2,30/2,36 vs B 2,04 (spread 0,26 ≤0,5). Noise-control slot seek/deint/comb của B-275 thiếu (main-only) nên không đối chiếu được các slot đó đợt này.

### 4.2 Tập rep B HỢP — 14 run, stab10 18,49

- B-verify 275 (main-only, SUBPX_P=false): **stab10 19,12** (stab15 19,39, stab21 15,98, stab9v 18,16, bal 14,86, none 1,95; validity 15/15; settle 3/12, overshoot 0,125; off 14,39 SẬP, stab/off 0,52). Static B-275 = 2,04 (khớp kỳ vọng preregister 2,037±0,001 ở mức làm tròn 2 số — số chính xác parent/P1 kiểm).
- Thêm vào tập HỢP (luật 274 §4.2, parent (j)-274): **14 run, n=42, stab10 pooled 18,49 (sd 3,16, khoảng 12,20–25,26), stab9v 18,49, bal 18,69, none 8,27** (274: 13 run/18,45). Lệch rep B max 3,02.
- FPS sạch gộp: cả 3 run 275 SẬP (off 13,18/14,74/14,39 <18) → **GIỮ 8 run, mean 0,64**; FPS sạch đợt 275: không run sạch nào.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Script sẵn sàng cho arm P (sed 274→275, syntax OK §2). **Quyết KHÔNG CHẠY** đợt này: (a) patch ĐÃ áp và P1 đã đo trọn 2 rep P headed (rep1 all + rep2 main) — headed-parity của P4 sẽ trùng số đo, không thêm bằng chứng độc lập đáng kể; (b) script flip const trong `stabilizePreview.ts` dùng chung — chạy song song với P1 (đang flip P→B) / P2 (headed volkey/kfvol từ 10:02Z) gây tranh chấp source + Chrome, làm bẩn số đo của lane khác; (c) cửa sạch sau W1 chỉ từ 09:51Z, sát FREEZE 10:35:51Z, không đủ khung yên cho build+probe trọn mà không chen P2. Khác 273/274 (patch chưa áp nên không chạy được): đợt này patch đã áp, lý do là trùng lặp + tranh chấp, không phải thiếu patch.

## §6. DECODE/W1 — tự kiểm của lane

- P4 không tự báo F nào đợt này: mọi ghi đều gate-check `|| exit 1` trước, 0 ghi trong cửa DECODE [08:46:12Z, 09:38:36Z] và các cửa W1 [09:38:53Z, 09:51:37Z] theo lịch ghi của lane (kit/scripts/N2a/guards xong trước 08:46:12Z; snapshot/means/recon sau 09:51Z; giữa cửa chỉ poll đọc). Reboot 09:07:30Z trong cửa DECODE — driver P3 relaunch, GO 09:38:36Z. Parent/T3/T4 scan là thẩm quyền đếm DECODE; P4 không đề xuất số F thay.

## §7. Recon P2 — bundle C8GarxbG (mới, sau patch P1)

P2-275 đo trên bundle `index-C8GarxbG.js` (md5 `748c70b4…`, khác DA3R7cKv của 272–274 vì source thêm cờ SUBPX_P). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng trong `scratch/`, không import script P2). **Kit kfvol đợt này ĐỦ**: `probe275-kfvol.json` có mặt (start_time=0,0 — kiểm trực tiếp), khắc phục thiếu probe của 274 gây lệch kfvol 0,0006 dB.

- **Tone** (`tone275-p4.py`, chạy 10:02:38Z, gate CLEAN, rc=0; đọc `pan275{a-d,q1-q7}-results.json` + `render275-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,045834 dB** (pass b, stereo-wav-steps, pan −0,5) → ĐẠT (274: 0,048203 trên DA3R7cKv — bundle khác, parent quyết chuỗi tone 28→29 hay tính lại). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,067828 dB** (pass c, vid-mp4-steps-long, pan +0,5) → ĐẠT (274: 0,054342). VID cửa sổ đầu: a +0,029391, b −0,003340, c −0,175888, d −0,067738 — **2/4 ĐẠT** (274: 4/4; chuỗi vid-head 4/4 gãy nếu parent tính). SWEEP dropout thực [0,0,0,0].
- **Đồng hồ** (`clock275-results.txt` của P2, P4 đọc đối chiếu): **1/44 case ≥0,90×** (chỉ q7 vid 0,94×; diff trung bình +0,056) → KHÔNG ĐẠT chuẩn (ii); **trigger (f)-266 KÍCH HOẠT** (1/44 ≤ 5/44; 274: 10/44 không kích hoạt). P2 là thẩm quyền đồng hồ.
- **Volkey** (`volkey275-p4.py`, chạy 10:18:56Z, gate CLEAN, rc=0; 8 preview JSON + `out/rvk275.wav`): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1249 / 0,1582 / 0,1605 / 0,1616 / 0,1483 / 0,1623 / 0,1577 / 0,1538 dB → **8/8 ĐẠT, max 0,1623 dB** (run6; 274 max 0,1632). Max luôn ở window [1,2) kênh R, cùng dạng.
- **Kfvol** (`kfvol275-p4.py`, chạy 10:20:55Z, gate CLEAN, rc=0; 4 run `kfvol275-xcheck-results-run{1-4}.json` + `probe275-kfvol.json` start_time=0,0 đọc trực tiếp — kit đủ, không phải giả định st=0 như 274): W1' v1 max từng run 0,0242 / 0,0248 / 0,0263 / 0,0244 → **4/4 ≤ 0,0315 ĐẠT, max 0,0263 dB**; chuỗi W1' ≤0,0315: 7 → 8 nếu parent chấp nhận. W1-head: run1/2 nông (−0,036 tới −0,008), run3/4 sâu (−0,104/−0,094) — cùng dạng 274. MAX 5 cửa sổ v1: 0,0256 / 0,0242 / 0,0484 / 0,0437.

## §8. Push #12 — không đổi, chờ user

- Theo (c)-274: đợt 264–274 = 140 batch / 341 entry / 302 distinct / 291 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — lưu ý stabilizePreview.ts nay đã thêm patch SUBPX_P, bản hiện tại khác bản 274). P4 chỉ stage file lane mình (paths file §9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND275_P4_LIMITS.md` (+ `.done`), `scripts/parity275-run.mjs`, `scripts/parity275-run-test.mjs`, `scripts/playfalse275-run.mjs`, `scripts/playfalse-trigger275.test.ts`.
- Kit `hidden_files/round275-p4/`: parity275-report-run{1,2,3}.json; `snap-p1/` 12 file snapshot P/B; `scratch/` gồm gate275.sh, check-gate275.sh, means-275-p4.py + means275-p4-out.txt, tone275-p4.py + tone275-p4-out.txt, volkey275-p4.py + volkey275-p4-out.txt, kfvol275-p4.py + kfvol275-p4-out.txt, log N2a/guards; headed-parity scripts run275-p4.sh, run275-p4-norestore.sh, probe-275-p4-parity.mjs, compare-275-p4-seek-runP.mjs (chưa chạy, §5).

## §10. Đề xuất cho parent / T10

1. Arm P BÁC theo preregister (pooled 17,94 ≥ K 16,69); H1 vẫn mở, O 16,57 tốt nhất; trục sub-pixel đóng như gaussian/resolution.
2. Tập rep B HỢP = 14 run, stab10 18,49; FPS sạch gộp giữ 8 run/0,64.
3. N2a #76 HOLD UNMET 55/56; yên #139 = 0 lượt hợp lệ (tickCost 70/70/73); reboot trong cửa DECODE (09:07:30Z), GO 09:38:36Z; P4 0 ghi trong cửa, không tự báo F.
4. Recon P2 bundle C8GarxbG: tone 0/56 max 0,045834; VID 0/28 max 0,067828, vid head 2/4; đồng hồ 1/44 trigger (f)-266 kích hoạt; volkey 8/8 max 0,1623; kfvol W1' 4/4 max 0,0263 (kit kfvol đủ probe đợt này).
5. Push #12 giữ nguyên chờ user (lưu ý stabilizePreview.ts bản hiện tại đã có patch SUBPX_P); P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-11T10:21:14Z, trước FREEZE): thân file trước dòng footer này 13924 B / md5 0660665b929e0aac4fcd0a710e3ec071 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
