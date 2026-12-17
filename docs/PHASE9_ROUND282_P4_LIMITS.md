# PHASE9 ROUND282 P4 LIMITS — N2a #83 / PAIRS (arm W BÁC + B HỢP 21 run) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-282-P4-n`. Đợt 282 mở 05:35:51Z 12/12/2026; FREEZE ~07:35:51Z; hạn cứng 08:35:51Z.

Neo: aggregate 281 `docs/PHASE9_ROUND281_LIMITS.md` §14.1 (i)(j)(q) (§14.2 còn trống khi P4 đọc — chỉ có tiêu đề; (i) tone max 0,052710 bundle DtJ4oPfW, vid head 1/4, đồng hồ 0/44 trigger (f)-266 kích hoạt, kfvol chuỗi ≤0,0315 2→3; (j) arm V BÁC pooled 17,71, Q 15,62 tốt nhất, **tập rep B HỢP = 20 run/18,83**; (q) T10-281 = 94 → parent-281 đề xuất 95; bàn giao P4-282: N2a #83 + PAIRS (tập rep B HỢP 20 run) + recon P2) + `docs/PHASE9_ROUND281_P4_LIMITS.md`. Boot mở đợt 05:30:43Z boot_id `7b13ed33-1a54-44d1-8d40-53171bbbfcc9` (brief parent: khả năng #275/reboot #94; đánh số do T01/T2 xác minh); không reboot giữa đợt tới lúc P4 nộp (boot_id kiểm trực tiếp không đổi). Bundle P2/B mới `index-DXaPSjKo.js` (đổi từ DtJ4oPfW do patch arm W); cuối đợt mọi cờ arm (`STABILIZE_MART_Q`/`STABILIZE_MARTGAUSS_R`/`STABILIZE_MARTDELAY_S`/`STABILIZE_MARTZOOM_T`/`STABILIZE_MARTSHRINK_U`/`STABILIZE_MARTSPAN_V`/`STABILIZE_AGGMEAN_W`) = false (kiểm trực tiếp `stabilizePreview.ts` 06:49Z; AGGMEAN_W dòng 923 = false).

**Kết quả chính:** (1) N2a #83 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#82. (2) **Arm W (Q + inlier-mean aggregation, trục gộp block estimator, P1) BÁC theo preregister PREREG-282 §1.3: pooled OLD stab10 16,31 (n=6, rep1 16,38 / rep2 16,23, lệch rep 0,15), stab9v 15,78 — pooled ≥ Q 15,62; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** INVALID: **0/38 snapshot theo phạm vi P1**; P4 đếm main **0/31**, gồm seek played **0/34** — mọi phạm vi ≤ 1, verdict BÁC do pooled. Khớp P1-282 từng số. (3) **B-282 rep1 stab10 18,44 — TRONG dải rep B 16,69–19,46 (static 2,0369 ĐẠT neo); tập rep B HỢP gồm B-279+B-280+B-281+B-282: 21 run, n=63, stab10 pooled 18,81 (sd 3,27, khoảng 12,20–26,04), stab9v 18,34, bal 18,53.** FPS sạch: W rep2 0,76 (run sạch duy nhất đợt 282) → script 16 run/0,62; cộng S rep1 sạch 0,54 từ probe JSON đợt 278 (log bị đè) → **HỢP 17 run ≈ 0,62**. (4) Recon P2 bundle DXaPSjKo: tone 0/56 max **0,049028 dB** ĐẠT (biên 0,005972); VID 0/28 max 0,054430 dB ĐẠT, **vid head 1/4** (a −0,005, b −0,132, c −0,329, d −0,053); đồng hồ **0/44** → trigger (f)-266 vẫn kích hoạt (≤5/44); volkey 8/8 max 0,1513 dB (thước P4) / ~0,162 (thước P2); kfvol W1' 4/4 theo thước P2 max 0,0260 ≤ 0,0315, nhưng thước P4 run1 0,0341 > 0,0315 — **lệch thước quyết định chuỗi kfvol (3 → 4 theo P2, đứt theo P4), parent phán**. (5) **P4 không tự báo F nào đợt này** — N2a/guards/scripts xong trước marker DECODE, watchdog sẵn sàng không phải dùng; trong cửa DECODE chỉ poll đọc.

## §0. Kit + gate

- Kit `hidden_files/round282-p4/{scratch,snap-p1}`; `gate282.sh`/`check-gate282.sh` (sed từ 281, 18 đường marker DECODE/W1 gồm `/tmp/W1-ACTIVE` + `/tmp/DECODE-MEASURING`); gate CLEAR lần đầu 05:36:49Z. Mọi ghi/chạy đo đều gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` + gate282.sh trong cùng lệnh; N2a có watchdog poll marker 0,2 s, kill process-group ngay nếu marker lên giữa run — watchdog không kích hoạt lần nào.
- Scripts/means/tone/volkey/kfvol/wide/failstop 282 ghi xong **05:36–05:41Z, trước marker DECODE**. Means script sửa tay: giữ nguyên lịch sử 281 (V/B-281, SNAP281, clean281 — không sed mù), thêm H282/SNAP282/arm W/RUNS W+B-282/clean282; B HỢP = 21 run. (Sed tone/volkey/kfvol 281→282 không đụng hằng 32808 — đã kiểm grep, hằng giữ nguyên.)
- Cửa DECODE-282: marker `hidden_files/DECODE-MEASURING` birth 05:42:32Z; driver P3 bắt đầu 05:45:45Z, long OK 05:51:00Z, normal-a OK 05:58:36Z, b OK 06:06:43Z, c/d xong ~06:16/06:21Z, **GO 06:22:33Z** (driver-282.log; P4 kiểm trực tiếp marker vắng sau GO, gate CLEAR 06:23:50Z). P4 không ghi file nào trong cửa [05:42:32Z, 06:22:33Z] — chỉ poll đọc.
- W1-282/yên #146: chưa mở tới lúc P4 nộp (marker vắng kiểm trực tiếp 06:54Z) (T4 là thẩm quyền FINAL yên/W1).

## §1. N2a #83 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity282-run.mjs`, `scripts/parity282-run-test.mjs`, `scripts/playfalse282-run.mjs`, `scripts/playfalse-trigger282.test.ts` (sed có kiểm soát từ 281).
- Run1 05:36:52–05:37:55Z, run2 05:37:57–05:38:58Z, run3 05:38:58–05:39:59Z — **cả 3 run xong trước marker DECODE 05:42:32Z**, watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`** (worst_err_st 0,398; worst_AM_depth 0,534 — giống hệt #70–#82), rc=1 đúng kỳ vọng.
- Reports `round282-p4/parity282-report-run{1,2,3}.json` (101.919 B mỗi file); md5 `531f8929c03bd18d8296412962dfa4f5` / `9cb5f14f9c4e44ace9db35a5dea06e30` / `31f9ebc0f0a860e3bdbd92635b34427f`. N2a #83 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0; playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0; fail-stop rc=3 đúng kỳ vọng marker giả; wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–281. Tất cả xong trước marker DECODE (~05:40:27Z).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 log 0 B lúc 06:53Z sau GO (gate CLEAR trong cùng lệnh).

## §3. Yên #146 / W1-282

- W1 chưa mở tới lúc P4 nộp (marker vắng kiểm trực tiếp suốt sau GO). P4 nộp đủ 3 cờ trước W1/FREEZE, không ghi gì sau đó; verdict yên/W1 thuộc T4.

## §4. PAIRS / arm W / B HỢP / FPS / H1

### 4.1 Arm W — BÁC theo preregister

- P1 PREREG-282 §1.3 (viết trước run đầu): W ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe/seek W rep1 (từ `headed-parity-runW-retry1` — rep1 đầu bị DECODE chặn, chạy lại sau GO), W rep2 + B rep1 vào `snap-p1/` (12 file, 06:40–06:41Z gate CLEAR), tính lại độc lập `means-282-p4.py` (chạy 06:41Z gate CLEAR rc=0, 66 run, OLD khi có file -OLD).
- **W rep1 stab10 16,38** (15,2423/16,4293/17,4795; stab15 15,34, stab21 17,42, stab9v 16,38, bal 14,19, none 13,59; validity played 16/16; settle exact 8/stable 8, overshoot 0,079; FPS không parse được từ log rep1 — script off=?). **W rep2 stab10 16,23** (17,6861/15,7286/15,2831; stab15 15,34, stab21 13,96, stab9v 15,18, bal 14,86, none 13,59; validity 15/15 main-only; settle 2/13, overshoot 0,159; **FPS off 30,35/stab10 23,21 SẠCH tỉ lệ 0,76**). Lệch rep **0,15** (cả hai rep đều ≥ Q pooled nên verdict không phụ thuộc chọn rep).
- **Pooled W: stab10 16,31 (sd 1,08, khoảng 15,24–17,69, n=6), stab9v 15,78 (sd 2,44), bal 14,52, none 13,59.** W−Q = +0,69 stab10 / +0,24 stab9v; W−V = −1,40; W−U = −0,40; W−B(HỢP 21 run) = −2,50/−2,56. **Theo §1.3: W BÁC** (16,31 ≥ 15,62) — inlier-mean gộp block tốt hơn V/U nhưng vẫn tệ hơn Q ở browser dù bench GT ủng hộ (caveat P1 ghi trước: chain drift snap tệ hơn median). **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Khớp P1-282 từng số (pooled W 16,31, stab9v 15,78). Static W 2,0371/2,0371 — không dịch khung tĩnh. INVALID phạm vi: P1 đếm **0/38 snapshot** (rep1 main+seek 23, rep2 main 15), P4 đếm main **0/31**, gồm seek played **0/34** — khác phạm vi như R/S/T/U/V, mọi phạm vi ≤1, verdict không đổi.

### 4.2 B-verify 282 + tập rep B HỢP 21 run

- B-verify 282 (main-only, mọi cờ arm false gồm AGGMEAN_W=false, bundle DXaPSjKo): **stab10 18,44** (18,5795/15,5530/21,1733; stab15 20,65, stab21 17,88, stab9v 18,99, bal 16,70, none 13,59; validity 15/15; settle 3/12, overshoot 0,189; off 15,98/stab10 9,20, tỉ lệ thô 0,58 — off <18 loại khỏi pooled sạch). Static B **2,0369** (neo 2,037±0,001 ĐẠT). Stab10 **trong dải rep B 16,69–19,46**.
- **Tập HỢP của P4 (union mọi run B đã đo, tiền lệ 274 + phán (j)-281 gồm B-279+B-280+B-281): 21 run, n=63, stab10 pooled 18,81 (sd 3,27, khoảng 12,20–26,04), stab9v 18,34, bal 18,53, none 9,28.**
- FPS sạch gộp: W rep2 0,76 → means script **16 run/0,62** (script thiếu S rep1 do log đè đợt 278); cộng S rep1 sạch 0,54 từ probe JSON 278 → **HỢP 17 run ≈ 0,62**; verdict KHÔNG ĐẠT 1,00× không đổi. FPS sạch đợt 282: 1 run (W rep2 0,76), mean đợt 0,76.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–281: P1 đã đo trọn W rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **Không có ứng viên F nào đợt 282.** N2a 3 run + guards (trừ tsc) + mọi script xong ~05:40:56Z, trước marker DECODE 05:42:32Z; watchdog sẵn sàng nhưng marker không lên giữa run nào của P4. Trong cửa DECODE [05:42:32Z, 06:22:33Z] P4 chỉ poll đọc, 0 ghi. Sau GO mọi ghi qua gate CLEAR trong cùng lệnh (tone 06:29Z, snapshot/means 06:40–06:41Z, volkey 06:51Z, kfvol 06:53Z, tsc 06:53Z). Parent/T3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle DXaPSjKo (mới)

P2-282 đo trên bundle `index-DXaPSjKo.js` (bundle mới do patch arm W; clock282-results.txt ghi bundle từng pass). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–281): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone282-p4.py`, 06:29Z gate CLEAR rc=0; `pan282{a-d}-results.json` + `render282-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,049028 dB** (lần d, stereo-mp3-steps, pan −0,5) → ĐẠT (281: 0,052710 bundle cũ — chuỗi tone 35→36 nếu parent tính; biên còn 0,005972 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,054430 dB** (lần d, pan 0) → ĐẠT (281: 0,084784). **VID cửa sổ đầu: a −0,005202, b −0,131898, c −0,328853, d −0,052952 — 1/4 ĐẠT** (281: 1/4; chuỗi vid-head GIỮ 0 nếu parent tính). SWEEP dropout thực [0,0,0,0]. Khớp `max282-results.txt` của P2 từng số (tone 0,049028 / vid 0,054430).
- **Đồng hồ** (`clock282-results.txt` P2, P4 đọc đối chiếu): **0/44 case ≥0,90×** (diff trung bình +0,042, bundle DXaPSjKo ghi từng pass) → KHÔNG ĐẠT chuẩn (ii); **trigger (f)-266 vẫn KÍCH HOẠT** (0/44 ≤ 5/44; 281: 0/44). P2 là thẩm quyền đồng hồ.
- **Volkey** (`volkey282-p4.py`, 06:51Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1436 / 0,1387 / 0,1483 / 0,1511 / 0,1489 / 0,1509 / 0,1480 / 0,1513 dB → **8/8 ĐẠT, max 0,1513 dB** (run8) theo thước P4. P2 analyze báo max từng run ~0,149–0,162 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol282-p4.py`, 06:53Z gate CLEAR rc=0; 4 run `kfvol282-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0341 / 0,0284 / 0,0295 / 0,0293 → **run1 0,0341 > 0,0315, 3/4 ≤ 0,0315**; P2 analyze W1' v2 max 0,0258 / 0,0257 / 0,0243 / 0,0260 → **4/4 ≤ 0,0315, max 0,0260**. **Hai thước cho verdict chuỗi khác nhau đợt này** (chuỗi kfvol ≤0,0315: 3 → 4 theo thước P2, đứt theo thước P4 — parent phán; lệch run1 0,0083 dB nằm trong dải lệch thước lịch sử 0,005–0,011). W1-head v2 max (P4): run1 0,0102, run2 0,0038, run3 0,1566, run4 0,1205 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0366 / 0,0334 / 0,0627 / 0,0515.

## §8. Push #12 — không đổi, chờ user

- Theo §14.1 (c)/(q)-281: đợt 264–281 = 238 batch / 570 entry / 511 distinct / 500 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm W). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND282_P4_LIMITS.md` (+ `.done`), `scripts/parity282-run.mjs`, `scripts/parity282-run-test.mjs`, `scripts/playfalse282-run.mjs`, `scripts/playfalse-trigger282.test.ts`.
- Kit `hidden_files/round282-p4/`: parity282-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 12 file snapshot W/B; `scratch/` gồm gate282.sh, check-gate282.sh, run-n2a282.sh, means-282-p4.py + means282-p4-out.txt, tone/volkey/kfvol282-p4.py + out, wide-rederive-282.mjs + out, failstop282-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm W BÁC theo preregister (pooled 16,31 ≥ Q 15,62, stab9v 15,78; lệch rep 0,15; INVALID 0/38 phạm vi P1, 0/31 main / 0/34 gồm seek phạm vi P4) — trục gộp block đóng ở dạng này; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-282 stab10 18,44 trong dải, static 2,0369; tập rep B HỢP = **21 run/18,81** (gồm B-279+B-280+B-281 theo (j)-281 + B-282); FPS sạch HỢP 17 run ≈0,62 (script 16/0,62 + S rep1 0,54 probe).
3. N2a #83 HOLD UNMET 55/56; DECODE GO 06:22:33Z, P4 0 ghi trong cửa, không ứng viên F; W1/yên #146 chưa mở tới lúc P4 nộp (T4 phán FINAL).
4. Recon P2 bundle DXaPSjKo (mới): tone 0/56 max 0,049028 ĐẠT (biên 0,0060); VID 0/28 max 0,054430, **vid head 1/4**; đồng hồ 0/44 trigger (f)-266 vẫn kích hoạt; volkey 8/8 max 0,1513 (P4)/~0,162 (P2); kfvol W1' max 0,0341 (P4, run1 >0,0315) vs 0,0260 (P2, 4/4 ≤0,0315) — **chuỗi kfvol phụ thuộc thước, parent phán**.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-12T06:54:57Z, trước FREEZE): thân file trước dòng footer này 14727 B / md5 4845cd20ccad2679ef441a98950be785 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
