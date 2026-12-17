# PHASE9 ROUND281 P4 LIMITS — N2a #82 / PAIRS (arm V BÁC + B HỢP 20 run) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-281-P4-n`. Đợt 281 mở 02:35:51Z 12/12/2026; FREEZE ~04:35:51Z; hạn cứng 05:35:51Z.

Neo: aggregate 280 `docs/PHASE9_ROUND280_LIMITS.md` §14.2 (i)(j)(q) (KHÔNG SẠCH; (i) tone 33→34 max 0,049230 bundle DtJ4oPfW, vid head 1/4 chuỗi GIỮ 0, đồng hồ 2/44 trigger (f)-266 kích hoạt, kfvol chuỗi 1→2; (j) arm U BÁC pooled 16,71, Q 15,62 tốt nhất, **tập rep B HỢP gồm B-279+B-280 = 19 run/18,84**; (q) parent-280 = 93; bàn giao P4-281: N2a #82 + PAIRS HỢP 19 run + recon P2) + `docs/PHASE9_ROUND280_P4_LIMITS.md`. Boot mở đợt 02:35:06Z boot_id `af33f0dc-9e15-49fc-b835-2fa70720de9f` (brief parent: khả năng #273/reboot #92); **reboot giữa đợt 03:11:46Z boot_id `7b3f9312-19cc-42e9-8785-934d0c16a00c`** (khả năng #274/reboot #93, trong cửa DECODE pass c/d — P3 driver resume pass d, GO 03:19:57Z; đánh số do T01/T2 xác minh). Bundle P2/B `index-DtJ4oPfW.js` (không đổi); cuối đợt mọi cờ arm (`STABILIZE_MART_Q`/`STABILIZE_MARTGAUSS_R`/`STABILIZE_MARTDELAY_S`/`STABILIZE_MARTZOOM_T`/`STABILIZE_MARTSHRINK_U`/`STABILIZE_MARTSPAN_V`) = false (kiểm trực tiếp `stabilizePreview.ts` 03:46Z; V=true lúc staging rep1/rep2, đã trả false).

**Kết quả chính:** (1) N2a #82 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#81. (2) **Arm V (Q + span scale 0,8, trục độ rộng cửa sổ martingale, P1) BÁC theo preregister PREREG-281 §1.3: pooled OLD stab10 17,71 (n=6, rep1 18,29 / rep2 17,13, lệch rep 1,16), stab9v 15,87 — pooled ≥ Q 15,62; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** INVALID: **0/30 snapshot main** (phạm vi P1); P4 đếm gồm slot seek played: **1/31** (rep1 shaky1080/bal) — cả hai phạm vi ≤ 1, verdict BÁC do pooled. Khớp P1-281 từng số. (3) **B-281 rep1 stab10 18,57 — TRONG dải rep B 16,69–19,46 (static 2,0369 ĐẠT neo); tập rep B HỢP gồm B-279+B-280+B-281: 20 run, n=60, stab10 pooled 18,83 (sd 3,31, khoảng 12,20–26,04), stab9v 18,31, bal 18,62.** FPS sạch: V rep2 0,94 + B 0,54 (2 run sạch đợt 281, mean đợt 0,74) → script 15 run/0,61; cộng S rep1 sạch 0,54 từ probe JSON đợt 278 (log bị đè) → **HỢP 16 run ≈ 0,61**. (4) Recon P2 bundle DtJ4oPfW: tone 0/56 max **0,052710 dB** ĐẠT (biên 0,002290); VID 0/28 max 0,084784 dB ĐẠT, **vid head 1/4** (a +0,030, b −0,187, c −0,226, d −0,087); đồng hồ **0/44** → trigger (f)-266 vẫn kích hoạt (≤5/44); volkey 8/8 max 0,1484 dB (thước P4) / 0,159 (thước P2); kfvol W1' 4/4 max v2 0,0300 (P4) / 0,0304 (P2) — cả hai thước ≤ 0,0315, chuỗi kfvol 2 → 3 theo cả hai thước (parent phán). (5) **P4 không tự báo F nào đợt này** — N2a/guards xong trước marker DECODE, watchdog sẵn sàng không phải dùng; trong cửa DECODE chỉ poll đọc.

## §0. Kit + gate

- Kit `hidden_files/round281-p4/{scratch,snap-p1}`; `gate281.sh`/`check-gate281.sh` (sed từ 280, 18 đường marker DECODE/W1 gồm `/tmp/W1-ACTIVE` + `/tmp/DECODE-MEASURING`); gate CLEAR lần đầu 02:37:00Z. Mọi ghi/chạy đo đều gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` + gate281.sh trong cùng lệnh; N2a có watchdog poll marker 0,2 s, kill process-group ngay nếu marker lên giữa run — watchdog không kích hoạt lần nào.
- Scripts/means/tone/volkey/kfvol/wide/failstop 281 ghi xong **02:37–02:43Z, trước marker DECODE**. Means script sửa tay: giữ nguyên lịch sử 280 (U/B-280, SNAP280, clean280 — không sed mù), thêm H281/SNAP281/arm V/RUNS V+B-281/clean281; B HỢP = 20 run. (Sed tone/volkey/kfvol 280→281 làm hỏng hằng 32808→32818, đã sửa lại và kiểm grep sạch trước khi chạy.)
- Cửa DECODE-281: marker `hidden_files/DECODE-MEASURING` birth 02:44:34Z; driver P3 bắt đầu 02:47:41Z, long OK 02:52:56Z, normal-a OK 03:00:01Z, b OK 03:05:33Z, c OK 03:12:05Z (sau reboot 03:11:46Z), marker đặt lại 03:13:05Z resume pass d, **GO 03:19:57Z** (driver-281.log; P4 kiểm trực tiếp marker vắng sau GO, gate CLEAR 03:20:28Z). P4 không ghi file nào trong cửa [02:44:34Z, 03:19:57Z] — chỉ poll đọc.
- W1-281/yên #145: chưa mở tới lúc P4 nộp (marker vắng kiểm trực tiếp 03:51Z) (T4 là thẩm quyền FINAL yên/W1).

## §1. N2a #82 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity281-run.mjs`, `scripts/parity281-run-test.mjs`, `scripts/playfalse281-run.mjs`, `scripts/playfalse-trigger281.test.ts` (sed có kiểm soát từ 280).
- Run1 02:37:03–02:38:52Z, run2 02:38:52–02:39:55Z, run3 02:39:55–02:40:50Z — **cả 3 run xong trước marker DECODE 02:44:34Z**, watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`** (worst_err_st 0,398; worst_AM_depth 0,534 — giống hệt #70–#81), rc=1 đúng kỳ vọng.
- Reports `round281-p4/parity281-report-run{1,2,3}.json` (101.919/101.919/101.918 B); md5 `54f096e0f07f76dcfc807a82554abc8c` / `4595eacbb6fd4e45844fc59590886938` / `7d47dfb93120dfe45918665191530b6b`. N2a #82 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0; playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0; fail-stop rc=3 đúng kỳ vọng marker giả; wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–280. Tất cả xong trước marker DECODE (~02:41:21Z).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 log 0 B lúc 03:51Z sau GO (gate CLEAR trong cùng lệnh).

## §3. Yên #145 / W1-281

- W1 chưa mở tới lúc P4 nộp (marker vắng kiểm trực tiếp suốt sau GO). P4 nộp đủ 3 cờ trước W1/FREEZE, không ghi gì sau đó; verdict yên/W1 thuộc T4.

## §4. PAIRS / arm V / B HỢP / FPS / H1

### 4.1 Arm V — BÁC theo preregister

- P1 PREREG-281 §1.3 (viết trước run đầu): V ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe/seek V rep1 (từ `headed-parity-runV-retry1`, main trước DECODE + seek chạy lại sau GO), V rep2 + B rep1 vào `snap-p1/` (12 file, 03:42Z gate CLEAR), tính lại độc lập `means-281-p4.py` (chạy 03:42Z gate CLEAR rc=0, 63 run, OLD khi có file -OLD).
- **V rep1 stab10 18,29** (19,1339/19,4532/16,2682; stab15 16,29, stab21 15,31, stab9v 16,63, bal 15,94, none 13,69; validity played 15/16 gồm seek shaky1080/bal INVALID → main 15/15; settle exact 4/stable 12, overshoot 0,096; FPS off 15,91/stab10 9,77 = 0,61 thô theo P1, off <18 loại khỏi pooled sạch — dòng FPS không còn trong log rep1 trên đĩa, P4 không tự parse được, ghi theo P1). **V rep2 stab10 17,13** (18,9433/15,4434/16,9898; stab15 14,87, stab21 13,34, stab9v 15,11, bal 15,24, none 1,85; validity 15/15 main-only; settle 2/13, overshoot 0,124; **FPS off 26,75/stab10 25,13 SẠCH tỉ lệ 0,94**). Lệch rep **1,16** (cả hai rep đều ≥ Q pooled nên verdict không phụ thuộc chọn rep).
- **Pooled V: stab10 17,71 (sd 1,69, khoảng 15,44–19,45, n=6), stab9v 15,87 (sd 2,99), bal 15,59, none 7,77.** V−Q = +2,09 stab10 / +0,33 stab9v; V−U = +1,00; V−T = +0,71; V−B(HỢP 20 run) = −1,12/−2,44. **Theo §1.3: V BÁC** (17,71 ≥ 15,62) — thu hẹp span martingale 20% tệ hơn Q rõ ở browser dù bench GT snap ủng hộ (caveat P1 ghi trước). **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Khớp P1-281 từng số (pooled V 17,71, rep1 18,29, rep2 17,13). Static V 2,0368/2,0376 — không dịch khung tĩnh. INVALID phạm vi: P1 đếm **0/30 main**, P4 đếm gồm seek **1/31** — khác phạm vi như R/S/T/U, cả hai ≤1, verdict không đổi.

### 4.2 B-verify 281 + tập rep B HỢP 20 run

- B-verify 281 (main-only, mọi cờ arm false gồm MARTSPAN_V=false, bundle DtJ4oPfW): **stab10 18,57** (21,3690/18,3227/16,0111; stab15 16,90, stab21 18,20, stab9v 17,89, bal 16,79, none 13,69; validity 15/15; settle 4/11, overshoot 0,104; **off 37,50/stab10 20,12 SẠCH, tỉ lệ 0,54**). Static B **2,0369** (neo 2,037±0,001 ĐẠT). Stab10 **trong dải rep B 16,69–19,46**.
- **Tập HỢP của P4 (union mọi run B đã đo, tiền lệ 274 + phán (j)-280 gồm B-279+B-280): 20 run, n=60, stab10 pooled 18,83 (sd 3,31, khoảng 12,20–26,04), stab9v 18,31, bal 18,62, none 9,07.** (Pooled B theo means script của P1 = 18,78, n=54 — tập của P1 khác tập HỢP của P4/parent, ghi cả hai.)
- FPS sạch gộp: V rep2 0,94 + B-281 0,54 → means script **15 run/0,61** (script thiếu S rep1 do log đè đợt 278); cộng S rep1 sạch 0,54 từ probe JSON 278 → **HỢP 16 run ≈ 0,61**; verdict KHÔNG ĐẠT 1,00× không đổi. FPS sạch đợt 281: 2 run (V rep2 0,94, B 0,54), mean đợt 0,74.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–280: P1 đã đo trọn V rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **Không có ứng viên F nào đợt 281.** N2a 3 run + guards (trừ tsc) xong ~02:41:21Z, trước marker DECODE 02:44:34Z; watchdog sẵn sàng nhưng marker không lên giữa run nào của P4. Trong cửa DECODE [02:44:34Z, 03:19:57Z] P4 chỉ poll đọc, 0 ghi (kể cả qua reboot 03:11:46Z). Sau GO mọi ghi qua gate CLEAR trong cùng lệnh (tone 03:26Z, snapshot/means 03:42Z, volkey 03:48Z, kfvol 03:50Z, tsc 03:51Z). Parent/T3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle DtJ4oPfW (không đổi)

P2-281 đo trên bundle `index-DtJ4oPfW.js` (cùng bundle 280; clock281-results.txt ghi bundle từng pass). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–280): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone281-p4.py`, 03:26Z gate CLEAR rc=0; `pan281{a-d}-results.json` + `render281-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,052710 dB** (lần a, stereo-mp3-steps, pan −0,5) → ĐẠT (280: 0,049230 cùng bundle — chuỗi tone 34→35 nếu parent tính; biên còn 0,002290 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,084784 dB** (lần b, pan +0,5) → ĐẠT (280: 0,070024). **VID cửa sổ đầu: a +0,029728, b −0,186670, c −0,225754, d −0,087062 — 1/4 ĐẠT** (280: 1/4; chuỗi vid-head GIỮ 0 nếu parent tính). SWEEP dropout thực [0,0,0,0]. Khớp `max281-results.txt` của P2 từng số (tone 0,052710 / vid 0,084784).
- **Đồng hồ** (`clock281-results.txt` P2, P4 đọc đối chiếu): **0/44 case ≥0,90×** (diff trung bình +0,067, bundle DtJ4oPfW ghi từng pass) → KHÔNG ĐẠT chuẩn (ii); **trigger (f)-266 vẫn KÍCH HOẠT** (0/44 ≤ 5/44; 280: 2/44). P2 là thẩm quyền đồng hồ.
- **Volkey** (`volkey281-p4.py`, 03:48Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1376 / 0,1316 / 0,1463 / 0,1434 / 0,1368 / 0,1413 / 0,1456 / 0,1484 dB → **8/8 ĐẠT, max 0,1484 dB** (run8) theo thước P4. P2 analyze báo max từng run 0,148 / 0,142 / 0,157 / 0,154 / 0,147 / 0,152 / 0,156 / 0,159 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol281-p4.py`, 03:50Z gate CLEAR rc=0; 4 run `kfvol281-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run 0,0284 / 0,0300 / 0,0282 / 0,0283 → **4/4 ≤ 0,0315 ĐẠT, max 0,0300 dB** theo thước P4; P2 analyze W1' v2 max 0,0304 / 0,0260 / 0,0296 / 0,0294 — **cả hai thước đều ≤ 0,0315** (chuỗi kfvol ≤0,0315: 2 → 3 theo cả hai thước, parent phán). W1-head v2 max: run1 0,1569, run2 0,1577, run3 0,0276, run4 0,1529 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0738 / 0,0531 / 0,0350 / 0,0456.

## §8. Push #12 — không đổi, chờ user

- Theo (c)/(q)-280: đợt 264–280 = 224 batch / 537 entry / 481 distinct / 470 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts/preview.tsx nay thêm patch arm V). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND281_P4_LIMITS.md` (+ `.done`), `scripts/parity281-run.mjs`, `scripts/parity281-run-test.mjs`, `scripts/playfalse281-run.mjs`, `scripts/playfalse-trigger281.test.ts`.
- Kit `hidden_files/round281-p4/`: parity281-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 12 file snapshot V/B; `scratch/` gồm gate281.sh, check-gate281.sh, run-n2a281.sh, means-281-p4.py + means281-p4-out.txt, tone/volkey/kfvol281-p4.py + out, wide-rederive-281.mjs + out, failstop281-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm V BÁC theo preregister (pooled 17,71 ≥ Q 15,62, stab9v 15,87; lệch rep 1,16; INVALID 0/30 main, 1/31 gồm seek) — trục độ rộng span đóng ở dạng này; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-281 stab10 18,57 trong dải, static 2,0369; tập rep B HỢP = **20 run/18,84→18,83** (gồm B-279+B-280 theo (j)-280 + B-281); FPS sạch HỢP 16 run ≈0,61 (script 15/0,61 + S rep1 0,54 probe).
3. N2a #82 HOLD UNMET 55/56; DECODE GO 03:19:57Z (reboot 03:11:46Z giữa cửa, khả năng #274/#93), P4 0 ghi trong cửa, không ứng viên F; W1/yên #145 chưa mở tới lúc P4 nộp (T4 phán FINAL).
4. Recon P2 bundle DtJ4oPfW: tone 0/56 max 0,052710 ĐẠT (biên 0,0023); VID 0/28 max 0,084784, **vid head 1/4**; đồng hồ 0/44 trigger (f)-266 vẫn kích hoạt; volkey 8/8 max 0,1484 (P4)/0,159 (P2); kfvol W1' 4/4 max 0,0300 (P4)/0,0304 (P2), cả hai thước ≤0,0315 (chuỗi 2→3).
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-12T03:51:59Z, trước FREEZE): thân file trước dòng footer này 14809 B / md5 4fdd788292f9341f2572084cab78471e — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
