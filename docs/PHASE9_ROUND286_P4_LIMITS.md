# PHASE9 ROUND286 P4 LIMITS — N2a #87 / PAIRS (arm AA BÁC + B HỢP chính 24 run/18,73) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-286-P4-n`. Đợt 286 mở 17:35:51Z 12/12/2026; FREEZE 19:35Z; hạn cứng 20:35Z.

Neo: aggregate 285 `docs/PHASE9_ROUND285_LIMITS.md` §10+§14 ((i) tone max 0,049800 bundle 81gEgalN chuỗi 38→39, vid head 2/4 chuỗi gãy 2→0, đồng hồ 0/44 trigger (f)-266 đợt 11, kfvol hai thước cùng 4/4 chuỗi 1→2; (j) arm Z BÁC pooled 18,40, Q 15,62 tốt nhất, tập rep B HỢP chính 23 run/18,70 loại B-283; (q) parent-285 = 103, bàn giao P4-286: N2a #87 + PAIRS HỢP chính 23 run + recon P2) + `docs/PHASE9_ROUND285_P4_LIMITS.md`. Boot đợt: uptime -s 17:33:51Z, boot_id `192c7eb0-a3a7-4c87-9c7a-da60deec0860` (boot mới sau 285, đánh số do T01/T2; kiểm trực tiếp đầu lane + 18:49Z, không reboot trong lane). Bundle P2 đợt này `index-CipW6z0L.js` (clock286-results.txt ghi từng pass — KHÁC 81gEgalN đợt 285); cuối đợt mọi cờ arm gồm `STABILIZE_MART_Q` (dòng 776) + `STABILIZE_BIGBLOCK_X` (967) + `STABILIZE_ANCHOR_Y` (1001) + `STABILIZE_MULTIBASE_Z` (1044) + `STABILIZE_SUBPXQ_AA` (1093) = false (kiểm trực tiếp 18:49Z).

**Kết quả chính:** (1) N2a #87 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#86. (2) **Arm AA (Q + sub-pixel parabolic trên nền Q, trục độ phân giải delta, P1 PREREG-286 §2) BÁC theo preregister: pooled OLD stab10 17,42 (n=6, rep1 20,02 / rep2 14,82, lệch rep 5,20), stab9v 16,99 — pooled ≥ Q 15,62 tới +1,80; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** INVALID chính: **0** (shaky1080/bal tracked 6 như tiền lệ). Khớp P1-286 từng số. (3) **B-286 rep1 stab10 19,43 — TRONG dải rep B 16,69–19,46 sát trần (static 2,0368 ĐẠT neo); tập rep B HỢP chính (23 run cũ + B-286, LOẠI B-283 theo parent (j)-283): 24 run, n=72, stab10 pooled 18,73 (sd 3,21, khoảng 12,20–26,04), stab9v 18,19, bal 18,46, none 9,34.** FPS sạch: đợt 286 **0 run sạch** (AA off 10,42/9,67, B off 11,25 đều <18) → script giữ 20 run/0,62; cộng S rep1 sạch 0,54 từ probe JSON đợt 278 → **HỢP 21 run ≈ 0,62** không đổi. (4) Recon P2 bundle CipW6z0L: tone 0/56 max **0,049185 dB** ĐẠT (biên 0,005815); VID 0/28 max 0,075788 dB ĐẠT, nhưng **vid head chỉ 1/4** (a −0,045, b −0,125, c −0,115, d −0,158) — chuỗi vid-head GIỮ 0; đồng hồ **0/44** → trigger (f)-266 vẫn kích hoạt (≤5/44, đợt 12); volkey 8/8 max 0,1529 dB (thước P4) / 0,163 (thước P2); **kfvol W1' 4/4 theo CẢ HAI thước** (P4 max 0,0294, P2 max 0,0303, đều ≤ 0,0315) — **chuỗi kfvol 2→3 không phụ thuộc thước**. (5) **P4 không tự báo F nào đợt này** — N2a/guards/scripts xong trước marker DECODE, watchdog sẵn sàng không phải dùng; trong cửa DECODE chỉ poll đọc; W1 chưa thấy marker tới lúc nộp (~18:50Z).

## §0. Kit + gate

- Kit `hidden_files/round286-p4/{scratch,snap-p1}`; `gate286.sh`/`check-gate286.sh` (sed từ 285, 18 đường marker DECODE/W1 gồm `/tmp/W1-ACTIVE` + `/tmp/DECODE-MEASURING`); gate CLEAR lần đầu 17:37:23Z. Mọi ghi/chạy đo đều gate-check `bash gate286.sh || exit 1` trong cùng lệnh; N2a có watchdog poll marker 0,2 s, kill process-group ngay nếu marker lên giữa run — watchdog không kích hoạt lần nào.
- Scripts/means/tone/volkey/kfvol/wide/failstop 286 ghi xong **17:37–17:41Z, trước marker DECODE**. Means script sửa tay từ bản 285 gốc (không sed mù): giữ nguyên lịch sử + LOẠI B-283, thêm H286/SNAP286/arm AA/RUNS AA+B-286/clean286/per_arm AA. (Sed tone/volkey/kfvol 285→286 không đụng hằng 32808 — đã kiểm grep.)
- Cửa DECODE-286: marker `hidden_files/DECODE-MEASURING` mtime 17:43:49Z (smoke), driver P3 đặt lại 17:46:55Z, **GO 18:18:44Z** (driver-286.log; gate CLEAR kiểm 18:20:38Z). P4 không ghi file nào trong cửa [17:43:49Z, 18:18:44Z] — chỉ poll đọc.
- W1-286/yên #150: chưa thấy marker W1 tới lúc nộp (~18:50Z); verdict yên/W1 thuộc T4. Mọi ghi sau DECODE GO đều qua gate CLEAR trong cùng lệnh.

## §1. N2a #87 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity286-run.mjs`, `scripts/parity286-run-test.mjs`, `scripts/playfalse286-run.mjs`, `scripts/playfalse-trigger286.test.ts` (sed có kiểm soát từ 285).
- Run1 17:37:25–17:38:47Z, run2 17:38:47–17:39:46Z, run3 17:39:46–17:41:00Z — **cả 3 run xong trước marker DECODE 17:43:49Z**, watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`** (worst_err_st 0,398; worst_AM_depth 0,534 — giống hệt #70–#86), rc=1 đúng kỳ vọng.
- Reports `round286-p4/parity286-report-run{1,2,3}.json` (101.919 B mỗi file); md5 `05fdd4f239b35400dcd32611aeacffd7` / `6500aa5c013f95eedde7912229574315` / `8d707a5316e5fe44a8cb721026ba5931`. N2a #87 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0; playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0; fail-stop rc=3 đúng kỳ vọng marker giả; wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–285. Tất cả xong trước marker DECODE (~17:41:50Z).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 log 0 B lúc ~18:49Z (gate CLEAR trong cùng lệnh).

## §3. Yên #150 / W1-286

- Chưa thấy marker W1 tới ~18:50Z; P4 nộp đủ 3 cờ trước FREEZE; verdict yên/W1 thuộc T4.

## §4. PAIRS / arm AA / B HỢP / FPS / H1

### 4.1 Arm AA — BÁC theo preregister

- P1 PREREG-286 §2 (viết trước run đầu): AA ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe/seek AA rep1 (chạy lại trọn sau GO — lần đầu bị DECODE chặn giữa seek 17:44:01Z theo P1), AA rep2 (main-only) + B rep1 (main-only) vào `snap-p1/` (11 file, 18:28–18:38Z gate CLEAR), tính lại độc lập `means-286-p4.py` (chạy 18:38Z gate CLEAR rc=0, OLD khi có file -OLD).
- **AA rep1 stab10 20,02** (19,402/21,0097/19,6562; stab15 16,34, stab21 15,49, stab9v 17,29, bal 14,44, none 20,74; validity 15/16 played — shaky1080/bal tracked 6 tiền lệ, settle exact 2/stable 14, overshoot 0,134; FPS off 10,42/stab10 3,49 — off <18 loại khỏi pooled sạch). **AA rep2 stab10 14,82** (15,8319/16,4257/12,2153; stab15 16,24, stab21 19,01, stab9v 16,69, bal 16,61, none 13,59; validity 15/15 main-only; settle 4/11, overshoot 0,131; FPS off 9,67/stab10 3,45 — loại). Lệch rep **5,20** — lớn nhất trong các arm gần đây; pooled vẫn ≥ Q rõ.
- **Pooled AA: stab10 17,42 (sd 3,24, khoảng 12,22–21,01, n=6), stab9v 16,99 (sd 2,49), bal 15,52, none 17,17.** AA−Q = +1,80 stab10 / +1,45 stab9v (so R 15,68 / S 16,10 / T 17,00 / U 16,71 / V 17,71 / W 16,31 / X 16,73 / Y 15,77 / Z 18,40 / AA 17,42); AA−B(HỢP chính 24 run) = −1,30/−1,20; AA−P(17,94) = −0,52. **Theo §2: AA BÁC** (17,42 ≥ 15,62) — subpx offline cải thiện mọi gap (gap1 snap 11,63→6,70) không chuyển thành MAE browser trên nền Q, cùng mẫu P-275 nền K; trục sub-pixel đóng cả hai nền. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Khớp P1-286 từng số (rep1 20,02 / rep2 14,82 / pooled 17,42). Static AA 2,1407/2,1682. INVALID chính = **0**.

### 4.2 B-verify 286 + tập rep B HỢP chính

- B-verify 286 (main-only, mọi cờ arm false gồm SUBPXQ_AA=false): **stab10 19,43** (23,521/19,5857/15,1727; stab15 15,09, stab21 16,35, stab9v 16,95, bal 17,58, none 1,95; validity 15/15; settle 7/8, overshoot 0,078; **off 11,25/stab10 9,49 KHÔNG sạch** off <18, tỉ lệ thô 0,84). Static B **2,0368** (neo 2,037±0,001 ĐẠT). Stab10 **TRONG dải rep B 16,69–19,46, sát trần**.
- **Tập HỢP chính của P4 (23 run cũ + B-286, LOẠI B-283 20,02 theo parent (j)-283): 24 run, n=72, stab10 pooled 18,73 (sd 3,21, khoảng 12,20–26,04), stab9v 18,19, bal 18,46, none 9,34.** (P1 means script pooled B n=69/18,74 với thành phần khác — gồm B-283; HỢP chính theo parent loại B-283 như trên.)
- FPS sạch gộp: đợt 286 0 run sạch → means script **20 run/0,62** không đổi; cộng S rep1 sạch 0,54 từ probe JSON 278 → **HỢP 21 run ≈ 0,62**; verdict KHÔNG ĐẠT 1,00× không đổi.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–285: P1 đã đo trọn AA rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **Không có ứng viên F nào đợt 286.** N2a 3 run + guards (trừ tsc) + mọi script xong ~17:41Z, trước marker DECODE 17:43:49Z; watchdog sẵn sàng nhưng marker không lên giữa run nào của P4. Trong cửa DECODE [17:43:49Z, 18:18:44Z] P4 chỉ poll đọc, 0 ghi. Sau GO mọi ghi qua gate CLEAR trong cùng lệnh (tone ~18:24Z, snapshot/means 18:28–18:38Z, volkey ~18:46Z, kfvol ~18:48Z, tsc ~18:49Z). W1 chưa thấy marker tới lúc nộp. Parent/T3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle CipW6z0L (đổi từ 81gEgalN)

P2-286 đo trên bundle `index-CipW6z0L.js` (clock286-results.txt ghi bundle từng pass). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–285, phán (i)-282/(i)-283: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone286-p4.py`, ~18:24Z gate CLEAR rc=0; `pan286{a-d}-results.json` + `render286-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,049185 dB** (lần b, stereo-mp3-steps, pan −0,5) → ĐẠT (285: 0,049800 — chuỗi tone 39→40 nếu parent tính; biên còn 0,005815 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,075788 dB** (lần a, vid-mp4-steps-long, pan −0,5) → ĐẠT (285: 0,064855). **VID cửa sổ đầu: a −0,045438, b −0,125463, c −0,114502, d −0,158243 — chỉ 1/4 ĐẠT** (chuỗi vid-head GIỮ 0; b/c/d vượt rõ ngưỡng 0,05, load1 đầu pass b/c/d 7,71/8,63/4,73 theo head286-analysis của P2 — nguyên nhân thuộc P2/parent phán). SWEEP dropout thực [0,0,0,0]. Khớp `max286-results.txt` của P2 từng số (tone 0,049185 / vid 0,075788).
- **Đồng hồ** (`clock286-results.txt` P2, P4 đọc đối chiếu): **0/44 case ≥0,90×** (diff trung bình +0,045, bundle CipW6z0L ghi từng pass) → KHÔNG ĐẠT chuẩn (ii); **trigger (f)-266 vẫn KÍCH HOẠT đợt 12** (0/44 ≤ 5/44; 285: 0/44). P2 là thẩm quyền đồng hồ.
- **Volkey** (`volkey286-p4.py`, ~18:46Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1399 / 0,1289 / 0,1459 / 0,1135 / 0,1493 / 0,1529 / 0,1509 / 0,1505 dB → **8/8 ĐẠT, max 0,1529 dB** (run6) theo thước P4. P2 analyze báo max từng run 0,124–0,163 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol286-p4.py`, ~18:48Z gate CLEAR rc=0; 4 run `kfvol286-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0293 / 0,0294 / 0,0287 / 0,0269 → **4/4 ≤ 0,0315, max 0,0294**; P2 analyze W1' v2 max 0,0294 / 0,0292 / 0,0303 / 0,0299 → **4/4 ≤ 0,0315, max 0,0303**. **Hai thước cùng verdict đợt này** (chuỗi kfvol ≤0,0315: **2→3 theo cả hai thước**). W1-head v2 max (P4): run1 0,0273, run2 0,1014, run3 0,1110, run4 0,0236 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0337 / 0,0356 / 0,0352 / 0,0343.

## §8. Push #12 — không đổi, chờ user

- Theo (q)-285: đợt 264–285 = 294 batch / 700 entry / 631 distinct / 620 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm AA). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND286_P4_LIMITS.md` (+ `.done`), `scripts/parity286-run.mjs`, `scripts/parity286-run-test.mjs`, `scripts/playfalse286-run.mjs`, `scripts/playfalse-trigger286.test.ts`.
- Kit `hidden_files/round286-p4/`: parity286-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 11 file snapshot AA/B; `scratch/` gồm gate286.sh, check-gate286.sh, run-n2a286.sh, means-286-p4.py + means286-p4-out.txt, tone/volkey/kfvol286-p4.py + out, wide-rederive-286.mjs + out, failstop286-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm AA BÁC theo preregister (pooled 17,42 ≥ Q 15,62, stab9v 16,99; lệch rep 5,20; INVALID chính 0) — trục sub-pixel đóng cả hai nền K/Q; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-286 stab10 19,43 TRONG dải sát trần, static 2,0368; tập rep B HỢP chính = **24 run/18,73** (loại B-283 theo parent); FPS sạch đợt 286 0 run, HỢP 21 run ≈0,62 (script 20/0,62 + S rep1 0,54 probe).
3. N2a #87 HOLD UNMET 55/56; DECODE GO 18:18:44Z, W1 chưa thấy tới lúc nộp, P4 0 ghi trong cửa DECODE, không ứng viên F (T4 phán FINAL yên/W1).
4. Recon P2 bundle CipW6z0L: tone 0/56 max 0,049185 ĐẠT (biên 0,005815); VID 0/28 max 0,075788, **vid head 1/4 — chuỗi GIỮ 0**; đồng hồ 0/44 trigger (f)-266 đợt 12; volkey 8/8 max 0,1529 (P4)/0,163 (P2); **kfvol W1' 4/4 cả hai thước max 0,0294 (P4)/0,0303 (P2) — chuỗi kfvol 2→3**.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-12T18:49:56Z, trước FREEZE): thân file trước dòng footer này 14480 B / md5 6d9912caf61a488ef3d454fa5ea1d504 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
