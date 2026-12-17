# PHASE9 ROUND285 P4 LIMITS — N2a #86 / PAIRS (arm Z BÁC + B HỢP chính 23 run/18,70) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-285-P4-n`. Đợt 285 mở 14:35:51Z 12/12/2026; FREEZE ~16:35:51Z; hạn cứng 17:35:51Z.

Neo: aggregate 284 `docs/PHASE9_ROUND284_LIMITS.md` §14.2 (i)(j)(q) ((i) tone max 0,049347 bundle DXaPSjKo chuỗi 37→38, vid head 4/4 lần hai chuỗi 1→2, đồng hồ 0/44 trigger (f)-266 đợt 10, kfvol hai thước cùng 4/4 chuỗi 0→1; (j) arm Y BÁC pooled 15,77, Q 15,62 tốt nhất, tập rep B HỢP chính 22 run/18,75 loại B-283; (q) parent-284 = 101, bàn giao P4-285: N2a #86 + PAIRS HỢP chính 22 run + recon P2) + `docs/PHASE9_ROUND284_P4_LIMITS.md`. Boot mở đợt 14:35:07Z boot_id `c5dd0fcf-b62f-4b89-b09b-fba0da6ea22f` (khả năng #280/reboot #99); **reboot giữa đợt 15:36:29Z boot_id `8f7fdd54-5585-4ae5-a80b-2292bd30a20b`** (khả năng #281/reboot #100 — đánh số do T01/T2; kiểm trực tiếp 15:37Z). Bundle P2 đợt này `index-81gEgalN.js` (clock285-results.txt ghi từng pass — KHÁC DXaPSjKo đợt 284); cuối đợt mọi cờ arm gồm `STABILIZE_MART_Q` (dòng 778) + `STABILIZE_BIGBLOCK_X` (969) + `STABILIZE_ANCHOR_Y` (1003) + `STABILIZE_MULTIBASE_Z` (1046) = false (kiểm trực tiếp 15:49Z).

**Kết quả chính:** (1) N2a #86 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#85. (2) **Arm Z (Q + đa-baseline w=0,25, trục trộn delta hai baseline, P1 PREREG-285 §2) BÁC rõ theo preregister: pooled OLD stab10 18,40 (n=6, rep1 18,22 / rep2 18,58, lệch rep 0,36), stab9v 17,94 — pooled ≥ Q 15,62 tới +2,78 (tệ nhất từ R, ngược dấu mạnh nhất); Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** INVALID: **1** (rep1 bal-t1 tracked 7 < 8; ngoài ra shaky1080/bal tracked 6 như tiền lệ; rep2 15/15). Khớp P1-285 từng số. (3) **B-285 rep1 stab10 17,57 — TRONG dải rep B 16,69–19,46 (static 2,0373 ĐẠT neo); tập rep B HỢP chính (22 run cũ + B-285, LOẠI B-283 20,02 theo parent (j)-283): 23 run, n=69, stab10 pooled 18,70 (sd 3,20, khoảng 12,20–26,04), stab9v 18,24, bal 18,50, none 9,66.** FPS sạch: B-285 0,59 (Z cả hai rep không sạch) → script 20 run/0,62; cộng S rep1 sạch 0,54 từ probe JSON đợt 278 → **HỢP 21 run ≈ 0,62**. (4) Recon P2 bundle 81gEgalN: tone 0/56 max **0,049800 dB** ĐẠT (biên 0,005200); VID 0/28 max 0,064855 dB ĐẠT, nhưng **vid head chỉ 2/4** (a +0,011, b −0,384, c +0,015, d −0,166) — **chuỗi vid-head 2→0**; đồng hồ **0/44** → trigger (f)-266 vẫn kích hoạt (≤5/44, đợt 11); volkey 8/8 max 0,1537 dB (thước P4) / 0,164 (thước P2); **kfvol W1' 4/4 theo CẢ HAI thước** (P4 max 0,0298, P2 max 0,0302, đều ≤ 0,0315) — **chuỗi kfvol 1→2 không phụ thuộc thước**. (5) **P4 không tự báo F nào đợt này** — N2a/guards/scripts xong trước marker DECODE, watchdog sẵn sàng không phải dùng; trong cửa DECODE chỉ poll đọc; W1 chưa thấy marker tới lúc nộp (~15:50Z).

## §0. Kit + gate

- Kit `hidden_files/round285-p4/{scratch,snap-p1}`; `gate285.sh`/`check-gate285.sh` (sed từ 284, 18 đường marker DECODE/W1 gồm `/tmp/W1-ACTIVE` + `/tmp/DECODE-MEASURING`); gate CLEAR lần đầu 14:36:38Z. Mọi ghi/chạy đo đều gate-check `bash gate285.sh || exit 1` trong cùng lệnh; N2a có watchdog poll marker 0,2 s, kill process-group ngay nếu marker lên giữa run — watchdog không kích hoạt lần nào.
- Scripts/means/tone/volkey/kfvol/wide/failstop 285 ghi xong **14:36–14:40Z, trước marker DECODE**. Means script sửa tay từ bản 284 gốc (không sed mù): giữ nguyên lịch sử + LOẠI B-283, thêm H285/SNAP285/arm Z/RUNS Z+B-285/clean285/per_arm Z. (Sed tone/volkey/kfvol 284→285 không đụng hằng 32808 — đã kiểm grep.)
- Cửa DECODE-285: marker `hidden_files/DECODE-MEASURING` mtime 14:43:35Z (smoke), driver P3 đặt lại 14:46Z, **GO 15:18:21Z** (driver-285.log; gate CLEAR kiểm 15:18:29Z). P4 không ghi file nào trong cửa [14:43:35Z, 15:18:21Z] — chỉ poll đọc.
- W1-285/yên #149: chưa thấy marker W1 tới lúc nộp (~15:50Z, sau reboot 15:36:29Z); verdict yên/W1 thuộc T4. Mọi ghi sau DECODE GO đều qua gate CLEAR trong cùng lệnh.

## §1. N2a #86 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity285-run.mjs`, `scripts/parity285-run-test.mjs`, `scripts/playfalse285-run.mjs`, `scripts/playfalse-trigger285.test.ts` (sed có kiểm soát từ 284).
- Run1 14:36:41–14:37:47Z, run2 14:37:49–14:38:47Z, run3 14:38:47–14:39:57Z — **cả 3 run xong trước marker DECODE 14:43:35Z**, watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`** (worst_err_st 0,398; worst_AM_depth 0,534 — giống hệt #70–#85), rc=1 đúng kỳ vọng.
- Reports `round285-p4/parity285-report-run{1,2,3}.json` (101.917/101.919/101.918 B); md5 `f1a4f88b9d2e4f3005c081619215342f` / `85fd94d3453802e7846e5b776c972a9c` / `3bec7178979083a18f8729655448f728`. N2a #86 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0; playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0; fail-stop rc=3 đúng kỳ vọng marker giả; wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–284. Tất cả xong trước marker DECODE (~14:40:31Z).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 log 0 B lúc ~15:50Z (gate CLEAR trong cùng lệnh, sau reboot).

## §3. Yên #149 / W1-285

- Chưa thấy marker W1 tới ~15:50Z; P4 nộp đủ 3 cờ trước FREEZE; verdict yên/W1 thuộc T4.

## §4. PAIRS / arm Z / B HỢP / FPS / H1

### 4.1 Arm Z — BÁC rõ theo preregister

- P1 PREREG-285 §2 (viết trước run đầu): Z ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe/seek Z rep1 (từ `headed-parity-runZ-retry1` — rep1 đầu bị DECODE chặn ở seek, chạy lại trọn sau GO), Z rep2 (`headed-parity-runZ`) + B rep1 (`headed-parity-runB`) vào `snap-p1/` (11 file, 15:39Z gate CLEAR), tính lại độc lập `means-285-p4.py` (chạy 15:39Z gate CLEAR rc=0, OLD khi có file -OLD).
- **Z rep1 stab10 18,22** (18,1567/18,7771/17,7339; stab15 17,14, stab21 18,23, stab9v 17,86, bal 16,79, none 20,74; validity main 14/16, settle exact 2/stable 14, overshoot 0,154; FPS off 14,67/stab10 7,80 — off <18 loại khỏi pooled sạch). **Z rep2 stab10 18,58** (21,0311/17,3330/17,3652; stab15 18,29, stab21 17,20, stab9v 18,02, bal 17,50, none 13,59; validity 15/15 main-only; settle 2/13, overshoot 0,178; FPS off 12,15/stab10 5,56 — loại). Lệch rep **0,36** — cả hai rep đều tệ rõ, không phải nhiễu rep.
- **Pooled Z: stab10 18,40 (sd 1,40, khoảng 17,33–21,03, n=6), stab9v 17,94 (sd 2,05), bal 17,22, none 17,17.** Z−Q = +2,78 stab10 / +2,40 stab9v (tệ nhất trong R 15,68 / S 16,10 / T 17,00 / U 16,71 / V 17,71 / W 16,31 / X 16,73 / Y 15,77 / Z 18,40); Z−B(HỢP chính 23 run) = −0,30/−0,30. **Theo §2: Z BÁC** (18,40 ≥ 15,62) — đa-baseline không chuyển cải thiện offline (bench gap1 snap 11,63→7,68) thành MAE browser, cùng mẫu P-275/W-282/X-283/Y-284 nhưng ngược dấu mạnh nhất. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Khớp P1-285 từng số (rep1 18,22 / rep2 18,58 / pooled 18,40). Static Z 2,0371/2,0371 — không dịch khung tĩnh. INVALID = **1** (rep1 bal-t1 tracked 7 < 8; shaky1080/bal tracked 6 như tiền lệ) — ≤1 nhưng verdict BÁC do pooled.

### 4.2 B-verify 285 + tập rep B HỢP chính

- B-verify 285 (main-only, mọi cờ arm false gồm MULTIBASE_Z=false): **stab10 17,57** (21,3366/14,9521/16,4299; stab15 14,44, stab21 16,72, stab9v 16,24, bal 18,00, none 13,59; validity 15/15; settle 3/12, overshoot 0,113; **off 32,35/stab10 19,17 SẠCH tỉ lệ 0,59**). Static B **2,0373** (neo 2,037±0,001 ĐẠT). Stab10 **TRONG dải rep B 16,69–19,46**.
- **Tập HỢP chính của P4 (22 run cũ + B-285, LOẠI B-283 20,02 theo parent (j)-283): 23 run, n=69, stab10 pooled 18,70 (sd 3,20, khoảng 12,20–26,04), stab9v 18,24, bal 18,50, none 9,66.** (P1 means script pooled B n=66/18,71 với thành phần khác — gồm B-283; HỢP chính theo parent loại B-283 như trên.)
- FPS sạch gộp: B-285 0,59 → means script **20 run/0,62** (script thiếu S rep1 do log đè đợt 278); cộng S rep1 sạch 0,54 từ probe JSON 278 → **HỢP 21 run ≈ 0,62**; verdict KHÔNG ĐẠT 1,00× không đổi. FPS sạch đợt 285: 1 run (B), 0,59; Z không sạch cả hai rep.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–284: P1 đã đo trọn Z rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **Không có ứng viên F nào đợt 285.** N2a 3 run + guards (trừ tsc) + mọi script xong ~14:40Z, trước marker DECODE 14:43:35Z; watchdog sẵn sàng nhưng marker không lên giữa run nào của P4. Trong cửa DECODE [14:43:35Z, 15:18:21Z] P4 chỉ poll đọc, 0 ghi. Sau GO mọi ghi qua gate CLEAR trong cùng lệnh (tone 15:23Z, snapshot/means 15:39Z, volkey 15:47Z, kfvol 15:49Z, tsc ~15:50Z). W1 chưa thấy marker tới lúc nộp. Parent/T3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle 81gEgalN (đổi từ DXaPSjKo)

P2-285 đo trên bundle `index-81gEgalN.js` (clock285-results.txt ghi bundle từng pass). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–284, phán (i)-282/(i)-283: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone285-p4.py`, 15:23Z gate CLEAR rc=0; `pan285{a-d}-results.json` + `render285-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,049800 dB** (lần b, stereo-mp3-steps, pan −0,5) → ĐẠT (284: 0,049347 — chuỗi tone 38→39 nếu parent tính; biên còn 0,005200 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,064855 dB** (lần d, vid-mp4-steps-long, pan +0,5) → ĐẠT (284: 0,067627). **VID cửa sổ đầu: a +0,010706, b −0,383912, c +0,014934, d −0,166042 — chỉ 2/4 ĐẠT** (chuỗi vid-head 2→0 nếu parent tính; b/d vượt rõ ngưỡng 0,05, load1 đầu pass b/d cao 7,06/5,34 theo head285-analysis của P2 — nguyên nhân thuộc P2/parent phán). SWEEP dropout thực [0,0,0,0]. Khớp `max285-results.txt` của P2 từng số (tone 0,049800 / vid 0,064855).
- **Đồng hồ** (`clock285-results.txt` P2, P4 đọc đối chiếu): **0/44 case ≥0,90×** (diff trung bình +0,066, bundle 81gEgalN ghi từng pass) → KHÔNG ĐẠT chuẩn (ii); **trigger (f)-266 vẫn KÍCH HOẠT đợt 11** (0/44 ≤ 5/44; 284: 0/44). P2 là thẩm quyền đồng hồ.
- **Volkey** (`volkey285-p4.py`, 15:47Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1301 / 0,1278 / 0,1414 / 0,1514 / 0,1515 / 0,1537 / 0,1493 / 0,1488 dB → **8/8 ĐẠT, max 0,1537 dB** (run6) theo thước P4. P2 analyze báo max từng run 0,138–0,164 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol285-p4.py`, 15:49Z gate CLEAR rc=0; 4 run `kfvol285-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0288 / 0,0289 / 0,0296 / 0,0298 → **4/4 ≤ 0,0315, max 0,0298**; P2 analyze W1' v2 max 0,0293 / 0,0300 / 0,0286 / 0,0302 → **4/4 ≤ 0,0315, max 0,0302**. **Hai thước cùng verdict đợt này** (chuỗi kfvol ≤0,0315: **1→2 theo cả hai thước**). W1-head v2 max (P4): run1 0,1556, run2 0,1592, run3 0,0200, run4 0,0105 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0724 / 0,0742 / 0,0336 / 0,0337.

## §8. Push #12 — không đổi, chờ user

- Theo (q)-284: đợt 264–284 = 280 batch / 667 entry / 601 distinct / 590 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm Z). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND285_P4_LIMITS.md` (+ `.done`), `scripts/parity285-run.mjs`, `scripts/parity285-run-test.mjs`, `scripts/playfalse285-run.mjs`, `scripts/playfalse-trigger285.test.ts`.
- Kit `hidden_files/round285-p4/`: parity285-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 11 file snapshot Z/B; `scratch/` gồm gate285.sh, check-gate285.sh, run-n2a285.sh, means-285-p4.py + means285-p4-out.txt, tone/volkey/kfvol285-p4.py + out, wide-rederive-285.mjs + out, failstop285-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm Z BÁC rõ theo preregister (pooled 18,40 ≥ Q 15,62, stab9v 17,94; lệch rep 0,36; INVALID 1) — trục đa-baseline đóng ở dạng này, tệ nhất từ R (+2,78); Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-285 stab10 17,57 TRONG dải, static 2,0373; tập rep B HỢP chính = **23 run/18,70** (loại B-283 theo parent); FPS sạch HỢP 21 run ≈0,62 (script 20/0,62 + S rep1 0,54 probe).
3. N2a #86 HOLD UNMET 55/56; DECODE GO 15:18:21Z, reboot giữa đợt 15:36:29Z, W1 chưa thấy tới lúc nộp, P4 0 ghi trong cửa DECODE, không ứng viên F (T4 phán FINAL yên/W1).
4. Recon P2 bundle 81gEgalN: tone 0/56 max 0,049800 ĐẠT (biên 0,0052); VID 0/28 max 0,064855, **vid head 2/4 — chuỗi 2→0**; đồng hồ 0/44 trigger (f)-266 đợt 11; volkey 8/8 max 0,1537 (P4)/0,164 (P2); **kfvol W1' 4/4 cả hai thước max 0,0298 (P4)/0,0302 (P2) — chuỗi kfvol 1→2**.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-12T15:50:36Z, trước FREEZE): thân file trước dòng footer này 14753 B / md5 d4a1db0e4ae3481e8c7a257485369582 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
