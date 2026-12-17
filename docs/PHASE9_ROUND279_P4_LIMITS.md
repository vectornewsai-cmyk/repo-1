# PHASE9 ROUND279 P4 LIMITS — N2a #80 / PAIRS (arm T BÁC + B HỢP) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-279-P4-n`. Đợt 279 mở 20:35:51Z 11/12/2026; FREEZE ~22:35:51Z; hạn cứng 23:35:51Z.

Neo: aggregate 278 `docs/PHASE9_ROUND278_LIMITS.md` (46.261 B, §14.2 parent, KHÔNG SẠCH; (j) arm S BÁC pooled 16,10, Q 15,62 tốt nhất, tập rep B HỢP 17 run stab10 18,73; (q) parent-278 = 89; bàn giao P4-279: N2a #80 + PAIRS tập rep B HỢP 17 run + recon P2). Boot mở đợt 20:31:53Z boot_id `1fec3d06-4dcc-441b-87ed-747bb9e39aec`; reboot nữa 21:34:57Z boot_id `991811fd-7902-4bea-9a2d-07643f51ebdc` giữa B-verify của P1 (kiểm trực tiếp `uptime -s`/boot_id 21:36Z). Bundle đo P1/P2 `index-CALLX-R9.js` (md5 `036751f14ba9ece8dc9a7db633b68522` lúc P4 kiểm 21:54Z; P2 pan ghi bundle này cả 11 pass); cuối đợt cả bốn cờ `STABILIZE_MART_Q`/`STABILIZE_MARTGAUSS_R`/`STABILIZE_MARTDELAY_S`/`STABILIZE_MARTZOOM_T` = false.

**Kết quả chính:** (1) N2a #80 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#79. (2) **Arm T (Q + zoom gain 1,5, trục zoom/crop, P1) BÁC theo preregister PREREG-279 §1.3: pooled OLD stab10 17,00 (n=6, rep1 17,05 / rep2 16,94, lệch rep 0,11), stab9v 16,97 — pooled ≥ Q 15,62; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** INVALID: **0/30 snapshot main** (phạm vi P1); P4 đếm gồm slot seek played: **1/31** (rep1 shaky1080/bal, tracked 7) — cả hai phạm vi ≤ 1, verdict BÁC do pooled. Khớp P1-279 từng số. (3) **B-279 rep1 stab10 22,65 — NGOÀI dải rep B 16,69–19,46 (rep tải nặng sau reboot, P1 ghi rõ); tập rep B HỢP nếu gồm B-279: 18 run, n=54, stab10 pooled 18,95 (sd 3,39, khoảng 12,20–26,04), stab9v 18,39, bal 18,75; nếu loại B-279: giữ nguyên 17 run/18,73 của 278 — parent quyết.** FPS sạch: T rep1 sạch off 41,44/stab10 29,07 tỉ lệ 0,70 → script 11 run/0,60; cộng S rep1 sạch 0,54 từ probe JSON đợt 278 (log bị đè) → **HỢP 12 run ≈ 0,59**. (4) Recon P2 bundle CALLX-R9: tone 0/56 max **0,047896 dB** ĐẠT; VID 0/28 max 0,073826 dB ĐẠT, **vid head 1/4** (a −0,274, b −0,068, c −0,471, d +0,025 — gãy lại sau 4/4 của 278); đồng hồ **4/44** → trigger (f)-266 vẫn kích hoạt (≤5/44); volkey 8/8 max 0,154 dB (thước P4) / 0,162 (thước P2); kfvol W1' 4/4 max 0,0275 (P4) / 0,0308 (P2) — cả hai thước ≤ 0,0315. (5) **P4 không tự báo F nào đợt này** — N2a/guards xong trước marker DECODE, watchdog sẵn sàng không phải dùng; trong cửa DECODE chỉ poll đọc.

## §0. Kit + gate

- Kit `hidden_files/round279-p4/{scratch,snap-p1}`; `gate279.sh`/`check-gate279.sh` (sed từ 278, 16 đường marker DECODE/W1 + `/tmp/W1-ACTIVE` + `/tmp/DECODE-MEASURING`); gate CLEAR lần đầu 20:37:59Z. Mọi ghi/chạy đo đều gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` + gate279.sh trong cùng lệnh; N2a có watchdog poll marker 0,2 s, kill process-group ngay nếu marker lên giữa run — watchdog không kích hoạt lần nào.
- Scripts/means/tone/volkey/kfvol/wide/failstop 279 ghi xong **20:37:59–20:38:03Z, trước marker DECODE**. Means script sửa tay: giữ nguyên lịch sử 278 (không sed mù), thêm H279/SNAP279/arm T/RUNS T+B-279.
- Cửa DECODE-279: marker `hidden_files/DECODE-MEASURING` birth 20:44:26Z; driver P3 bắt đầu 20:47:31Z, long OK 20:52:32Z, normal-a OK 21:01:25Z, b OK 21:07:34Z, c OK 21:14:42Z, **GO 21:20:02Z** (driver-279.log; P4 kiểm trực tiếp marker vắng 21:20:19Z). P4 không ghi file nào trong cửa [20:44:26Z, 21:20:02Z] — chỉ poll đọc.
- W1-279/yên #143: chưa mở tới lúc P4 nộp (marker vắng kiểm trực tiếp; T4 phase-gate poll gate0 chưa đạt) (T4 là thẩm quyền FINAL yên/W1).
- Reboot 21:34:57Z (boot `991811fd…`) xảy ra sau DECODE GO, giữa B-verify lượt đầu của P1; số đo P4 trước reboot (N2a, T rep1/rep2 snapshot) không đổi; B-279 đo trên boot mới.

## §1. N2a #80 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity279-run.mjs`, `scripts/parity279-run-test.mjs`, `scripts/playfalse279-run.mjs`, `scripts/playfalse-trigger279.test.ts` (sed có kiểm soát từ 278).
- Run1 20:38:03–20:38:47Z, run2 20:38:49–20:40:04Z, run3 20:40:04–20:41:01Z — **cả 3 run xong trước marker DECODE 20:44:26Z**, watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`** (worst_err_st 0,398; worst_AM_depth 0,534 — giống hệt #70–#79), rc=1 đúng kỳ vọng.
- Reports `round279-p4/parity279-report-run{1,2,3}.json` (101.919/101.917/101.919 B); md5 `6de865020b28428c58d0c66c4d17d434` / `37609d513307c320e3eec43187d38d8e` / `0e96d3b9bd60b47d6e8f3bb2eded34f2`. N2a #80 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0; playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0; fail-stop rc=3 đúng kỳ vọng marker giả; wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–278. Tất cả xong trước marker DECODE (~20:41–20:42Z).
- tsc rc=0 log 0 B lúc 21:55:49Z sau GO (gate CLEAR trong cùng lệnh).

## §3. Yên #143 / W1-279

- W1 chưa mở tới lúc P4 nộp (marker vắng kiểm trực tiếp suốt sau GO; T4 phase-gate-279.log còn poll gate0). P4 nộp đủ 3 cờ trước W1/FREEZE, không ghi gì sau đó; verdict yên/W1 thuộc T4.

## §4. PAIRS / arm T / B HỢP / FPS / H1

### 4.1 Arm T — BÁC theo preregister

- P1 PREREG-279 §1.3 (viết 20:41Z, trước run đầu): T ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe/seek T rep1 (21:31:06Z, từ `headed-parity-runT` trước khi rep2 ghi đè — rep1 đầy đủ sau đó nằm ở `headed-parity-runT-retry1`, số khớp), T rep2 (21:33Z, main-only) + B rep1 (21:44:00Z) vào `snap-p1/` (12 file), tính lại độc lập `means-279-p4.py` (chạy 21:44:45Z gate CLEAR rc=0, 57 run, OLD khi có file -OLD).
- **T rep1 stab10 17,05** (stab15 15,62, stab21 17,39, stab9v 16,69, bal 13,80, none 13,59; validity main 15/15 + seek shaky1080/bal INVALID tracked 7 → played 15/16; settle exact 2/stable 14, overshoot 0,156; **FPS off 41,44/stab10 29,07 SẠCH tỉ lệ 0,70**). **T rep2 stab10 16,94** (stab15 16,57, stab21 18,26, stab9v 17,26, bal 14,33, none 13,59; validity 15/15 main-only; settle 2/13, overshoot 0,093; off 17,97 dưới ngưỡng sạch 18, loại). Lệch rep **0,11**.
- **Pooled T: stab10 17,00 (sd 0,77, khoảng 15,92–17,88, n=6), stab9v 16,97 (sd 1,39), bal 14,06, none 13,59.** T−Q = +1,37 stab10 / +1,43 stab9v; T−S = +0,90; T−R = +1,32; T−B(HỢP gồm B-279) = −1,95/−1,42. **Theo §1.3: T BÁC** (17,00 ≥ 15,62) — zoom gain 1,5 không hơn Q ở browser dù bench offline hứa 14,03–14,49 (P1: zoom_T thực đo 1,039–1,062 cao hơn giả định bench). **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Khớp P1-279 từng số (pooled T 17,00, rep1 17,05, rep2 16,94, stab9v 16,97, bal 14,06). Static T 2,0373/2,0368 — không dịch khung tĩnh. INVALID phạm vi: P1 đếm **0/30 main**, P4 đếm gồm seek **1/31** — khác phạm vi như R/S, cả hai ≤1, verdict không đổi.

### 4.2 B-verify 279 + tập rep B HỢP — parent quyết gồm/loại

- B-verify 279 (main-only, mọi cờ arm false, đo trên boot mới sau reboot 21:34:57Z, lượt đầu bị reboot giết): **stab10 22,65** (21,8247/23,5657/22,5635; stab15 19,91, stab21 19,19, stab9v 20,58, bal 20,16, none 20,74; validity 15/15; settle 1/14, overshoot 0,256; off 9,07 SẬP, stab/off 0,40). Static B **2,0374** (neo 2,037±0,001 ĐẠT). P1 ghi rõ: rep tải nặng (loadavg mở đầu 10,31/4,76/1,84, tracked thưa 8/11/18), stab10 **ngoài dải rep B 16,69–19,46**, parent/P4 quyết có vào tập HỢP hay không; pooled B theo means script của P1 = 18,92 (n=48, tập của P1).
- **Tập HỢP của P4 (union mọi run B đã đo, tiền lệ 274): nếu gồm B-279 → 18 run, n=54, stab10 pooled 18,95 (sd 3,39, khoảng 12,20–26,04), stab9v 18,39, bal 18,75, none 8,55; nếu loại B-279 vì tải nặng/ngoài dải → giữ 17 run, 18,73 (278).** P4 đề xuất ghi cả hai số và để parent phán — loại một rep vì xấu sẽ phá tiền lệ union, nhưng rep này có nguyên nhân tải/reboot ghi rõ nên parent có thể loại có lý do.
- FPS sạch gộp: T rep1 sạch 0,70 → means script **11 run/0,60** (script thiếu S rep1 do log đè đợt 278); cộng S rep1 sạch 0,54 từ probe JSON 278 → **HỢP 12 run ≈ 0,59**; verdict KHÔNG ĐẠT 1,00× không đổi. FPS sạch đợt 279: 1 run (T rep1 0,70).

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–278: P1 đã đo trọn T rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **Không có ứng viên F nào đợt 279.** N2a 3 run + guards (trừ tsc) xong ~20:42Z, trước marker DECODE 20:44:26Z; watchdog sẵn sàng nhưng marker không lên giữa run nào của P4. Trong cửa DECODE [20:44:26Z, 21:20:02Z] P4 chỉ poll đọc, 0 ghi. Sau GO mọi ghi qua gate CLEAR trong cùng lệnh (snapshot 21:31–21:44Z, means 21:44:45Z, tone/volkey/kfvol 21:54Z, tsc 21:55:49Z). Parent/T3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle CALLX-R9 (mới, sau patch arm T)

P2-279 đo trên bundle `index-CALLX-R9.js` (khác Bi4c_brg của 278 vì source thêm cờ MARTZOOM_T). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,008 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone279-p4.py`, 21:54Z gate CLEAR rc=0; `pan279{a-d}-results.json` + `render279-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,047896 dB** (lần a, stereo-wav-steps, pan −0,5) → ĐẠT (278: 0,049706 trên Bi4c_brg — bundle khác, parent quyết chuỗi tone 32→33 hay tính lại; biên còn 0,007104 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,073826 dB** (lần c, pan +0,5) → ĐẠT (278: 0,080440). **VID cửa sổ đầu: a −0,274241, b −0,068068, c −0,471251, d +0,024731 — 1/4 ĐẠT** (278: 4/4; chuỗi vid-head 1 → 0 nếu parent tính; cơ chế lag-ct của P2-278 §2.3 vẫn là giải thích ứng viên). SWEEP dropout thực [0,0,0,0]. Khớp `max279-results.txt` của P2 từng số (tone 0,047896 / vid 0,073826).
- **Đồng hồ** (`clock279-results.txt` P2, P4 đọc đối chiếu): **4/44 case ≥0,90×** (q3 sweep 0,95×, q5 mp3 0,92×, q7 mp3 0,94× + sweep 0,91×; diff trung bình +0,037, bundle CALLX-R9 ghi từng pass) → KHÔNG ĐẠT chuẩn (ii); **trigger (f)-266 vẫn KÍCH HOẠT** (4/44 ≤ 5/44; 278: 2/44). P2 là thẩm quyền đồng hồ.
- **Volkey** (`volkey279-p4.py`, 21:54Z gate CLEAR rc=0; 8 preview JSON + `out/rvk279.wav`): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1539 / 0,1411 / 0,1445 / 0,1512 / 0,1474 / 0,1467 / 0,1434 / 0,1454 dB → **8/8 ĐẠT, max 0,1539 dB** (run1) theo thước P4. P2 analyze báo max từng run 0,162 / 0,149 / 0,152 / 0,159 / 0,155 / 0,155 / 0,151 / 0,153 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol279-p4.py`, 21:54Z gate CLEAR rc=0; 4 run `kfvol279-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v1/v2 max từng run 0,0246 / 0,0275 / 0,0264 / 0,0257 → **4/4 ≤ 0,0315 ĐẠT, max 0,0275 dB** theo thước P4; P2 analyze W1' v2 max 0,0289 / 0,0230 / 0,0285 / 0,0308 — **cả hai thước đều ≤ 0,0315** (khác 278: thước P2 vượt 0,0326 làm gãy chuỗi 10→0; đợt này chuỗi ≤0,0315 có thể tính lại 0→1 theo cả hai thước, parent phán). W1-head v2 max: run1 0,0083, run2 0,1611, run3 0,1433, run4 0,1596 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0323 / 0,0602 / 0,0728 / 0,0767.

## §8. Push #12 — không đổi, chờ user

- Theo (c)/(q)-278: đợt 264–278 = 196 batch / 471 entry / 421 distinct / 410 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts/preview.tsx nay thêm patch arm T). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND279_P4_LIMITS.md` (+ `.done`), `scripts/parity279-run.mjs`, `scripts/parity279-run-test.mjs`, `scripts/playfalse279-run.mjs`, `scripts/playfalse-trigger279.test.ts`.
- Kit `hidden_files/round279-p4/`: parity279-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 12 file snapshot T/B; `scratch/` gồm gate279.sh, check-gate279.sh, run-n2a279.sh, means-279-p4.py + means279-p4-out.txt, tone/volkey/kfvol279-p4.py + out, wide-rederive-279.mjs + out, failstop279-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm T BÁC theo preregister (pooled 17,00 ≥ Q 15,62, stab9v 16,97; lệch rep 0,11; INVALID 0/30 main, 1/31 gồm seek) — trục zoom gain đóng ở dạng này; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; cả bốn cờ hiện false).
2. B-279 stab10 22,65 ngoài dải (tải nặng sau reboot): tập rep B HỢP = 18 run/18,95 nếu gồm, 17 run/18,73 nếu loại — parent phán; FPS sạch HỢP 12 run ≈0,59 (script 11/0,60 + S rep1 0,54 probe).
3. N2a #80 HOLD UNMET 55/56; DECODE GO 21:20:02Z, P4 0 ghi trong cửa, không ứng viên F; W1/yên #143 chưa mở tới lúc P4 nộp (T4 phán FINAL); reboot 21:34:57Z giữa B-verify P1.
4. Recon P2 bundle CALLX-R9: tone 0/56 max 0,047896 ĐẠT (biên 0,0071); VID 0/28 max 0,073826, **vid head 1/4 gãy lại**; đồng hồ 4/44 trigger (f)-266 vẫn kích hoạt; volkey 8/8 max 0,154 (P4)/0,162 (P2); kfvol W1' 4/4 max 0,0275 (P4)/0,0308 (P2), cả hai thước ≤0,0315.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-11T21:56:56Z, trước FREEZE): thân file trước dòng footer này 14926 B / md5 beed8e2b216de9c3ea48f4572ff5de8c — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
