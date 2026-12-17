# PHASE9 ROUND278 P4 LIMITS — N2a #79 / PAIRS (arm S BÁC + B HỢP 17 run) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-278-P4-n`. Đợt 278 mở 17:35:51Z 11/12/2026; FREEZE ~19:35:51Z; hạn cứng 20:35:51Z.

Neo: aggregate 277 `docs/PHASE9_ROUND277_LIMITS.md` (45.347 B, §14.2 parent, KHÔNG SẠCH; (q) parent-277 = 87; bàn giao P4-278: N2a #79 + PAIRS tập rep B HỢP 16 run stab10 18,75 + recon P2). Boot mở đợt 17:32:23Z boot_id `e5d35a51-1acd-4b96-956c-f88ba71f604b`, không đổi tới lúc nộp (kiểm trực tiếp). Bundle đo `index-Bi4c_brg.js` (md5 `0afdb30f8108ed35dc6ae6fe16d342a0`, P1/P2 cùng bundle); cuối đợt `STABILIZE_MART_Q = false`, `STABILIZE_MARTGAUSS_R = false`, `STABILIZE_MARTDELAY_S = false`.

**Kết quả chính:** (1) N2a #79 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#78. (2) **Arm S (Q + delay 7f tương lai thật, trục timing, P1) BÁC theo preregister PREREG-278 §1.3: pooled OLD stab10 16,10 (n=6, rep1 14,15 / rep2 18,06, lệch rep 3,91), stab9v 17,83 — pooled ≥ Q 15,62; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** INVALID: **0/30 snapshot main** (phạm vi P1); P4 đếm gồm slot seek played: **1/31** (shaky1080/bal rep1, tracked 5) — cả hai phạm vi ≤ 1, verdict BÁC do pooled, không do INVALID. (3) **Tập rep B HỢP: thêm 278-B rep1 (stab10 18,41) → 17 run, n=51, stab10 pooled 18,73** (sd 3,36, khoảng 12,20–26,04), stab9v 18,26, bal 18,66. FPS sạch: B-278 sạch off 24,51 tỉ lệ 0,56 + S rep1 sạch off 44,33/stab10 23,89 tỉ lệ 0,54 (từ probe JSON, log bị seek-retry ghi đè) → **gộp 11 run ≈ 0,58** (means script theo log: 10 run/0,59, chưa gồm S rep1). (4) Recon P2 bundle Bi4c_brg: tone 0/56 max **0,049706 dB** ĐẠT; VID 0/28 max 0,080440 dB ĐẠT, **vid head 4/4** (a 0,031, b 0,030, c 0,018, d 0,036 — phục hồi sau 1/4 của 277); đồng hồ **2/44** → trigger (f)-266 vẫn kích hoạt; volkey 8/8 max 0,157 dB (P4) / ~0,162 (P2); kfvol W1' 4/4 ≤0,0315 max 0,0270 (P4) / 0,0323 (P2). (5) **P4 không tự báo F nào đợt này** — N2a/guards xong trước marker DECODE, watchdog kill sẵn sàng nhưng không phải dùng; tsc chạy sau GO với watchdog, không chồng W1.

## §0. Kit + gate

- Kit `hidden_files/round278-p4/{scratch,snap-p1}`; `gate278.sh`/`check-gate278.sh` (sed từ 277, 16 đường marker DECODE/W1); gate CLEAR lần đầu 17:37:31Z. Mọi ghi/chạy đo đều gate-check `|| exit 1` trong cùng lệnh; N2a + tsc có watchdog poll marker 0,2 s, kill process-group ngay nếu marker lên giữa run (bài học F-277-P4-1/2) — watchdog không phải kích hoạt lần nào.
- Scripts/means/tone/volkey/kfvol/wide/failstop 278 ghi xong **17:37:31–17:37:34Z, trước marker DECODE** (marker birth 17:44:08Z). Means script sửa tay: giữ 277 R/B trong tập (sed 277→278 ban đầu làm mất 277 — đã sửa + kiểm), thêm 278 S/B, arm S, INVALID/FPS như §4.
- Cửa DECODE-278: marker birth 17:44:08Z (HF + repo-1); driver P3 bắt đầu 17:47:07Z, long OK 17:52:04Z, normal-a OK 17:56:54Z, b OK 18:04:16Z, c OK 18:10:38Z, d xong 18:15Z, **GO 18:16:13Z** (kiểm trực tiếp marker vắng; driver-278.log). P4 không ghi file nào trong cửa [17:44:08Z, 18:16:13Z] — chỉ poll đọc.
- W1-278/yên #142: chưa mở tới lúc P4 nộp (kiểm trực tiếp marker vắng suốt 18:16–18:57Z; T4 phase-gate poll gate0=khong-dat, RAM thấp) (T4 là thẩm quyền FINAL yên/W1).

## §1. N2a #79 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity278-run.mjs`, `scripts/parity278-run-test.mjs`, `scripts/playfalse278-run.mjs`, `scripts/playfalse-trigger278.test.ts` (sed có kiểm soát từ 277; hình học ép trigger 275,6 giữ nguyên, kiểm 12 lần xuất hiện).
- Run1 17:37:45–17:38:31Z, run2 17:38:35–17:39:33Z, run3 17:39:33–17:41:04Z — **cả 3 run xong trước marker DECODE 17:44:08Z**, watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`** (worst_err_st 0,398; worst_AM_depth 0,534 — giống hệt #70–#78), rc=1 đúng kỳ vọng.
- Reports `round278-p4/parity278-report-run{1,2,3}.json` (101.918/101.919/101.919 B); md5 `2f0405c2bcd8bccd74dda5cb4713736f` / `fd22e4ec44411bbcb1e4751151f82389` / `e351f20a1381fe10d88f70986b0efa1e`. N2a #79 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- tsc rc=0 log 0 B: 18:16:28–18:17:59Z sau GO (cờ S=true lúc đó, watchdog sẵn sàng, gate CLEAR suốt); tsc-final rc=0 log 0 B 18:41:19–18:41:56Z (cờ S=false, watchdog sẵn sàng).
- parity-test **40 PASS** rc=0 (17:41:17Z); playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0 (17:41:32Z); fail-stop rc=3 đúng kỳ vọng marker giả (17:41:37Z); wide-rederive **20/20** chỉ từ file round206 `chrome-2026-11-28T11-49-11-642Z.json` (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–277. Tất cả guards (trừ tsc) xong trước marker DECODE.

## §3. Yên #142 / W1-278

- W1 chưa mở tới lúc P4 nộp (~18:58Z, marker vắng kiểm trực tiếp; T4 phase-gate-278.log poll #103 18:55:16Z gate0=khong-dat RAM=653MB). P4 nộp đủ 3 cờ trước W1/FREEZE, không ghi gì sau đó; verdict yên/W1 thuộc T4.

## §4. PAIRS / arm S / B HỢP / FPS / H1

### 4.1 Arm S — BÁC theo preregister

- P1 PREREG-278 §1.3 (viết 17:39Z, trước run đầu): S ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe/seek S rep1 (18:22Z, sửa nhãn 18:34:48Z — xem dưới), S rep2 + B rep1 (18:29–18:34Z) vào `snap-p1/` (12 file), tính lại độc lập `means-278-p4.py` (chạy 18:34:49Z gate CLEAR rc=0, 54 run, OLD khi có file -OLD).
- **Caveat snapshot (ghi rõ):** rep1 đầy đủ (main+seek) nằm ở `headed-parity-runS-retry1` (seek chạy lại sau GO), rep2 main-only ghi đè `headed-parity-runS`. Lần snapshot đầu P4 lấy nhầm retry1 cho rep2 (số trùng rep1) — phát hiện qua trùng số + timestamp/md5, snapshot lại đúng nhãn trước khi tính pooled; số dưới đây là bản đúng, khớp P1 từng số.
- **S rep1 stab10 14,15** (stab15 18,02, stab21 18,30, stab9v 16,82, bal 15,97, none 13,59; validity main 15/15 + seek shaky1080/bal INVALID tracked 5 → played 15/16; settle exact 5/stable 11, overshoot 0,110; **FPS off 44,33/stab10 23,89 SẠCH tỉ lệ 0,54** — từ case fps trong probe JSON snapshot, log run-S-rep1 bị seek-retry ghi đè nên means script báo off=?). **S rep2 stab10 18,06** (stab15 16,53, stab21 21,92, stab9v 18,83, bal 17,69, none 13,59; validity 15/15 main-only; settle 1/14, overshoot 0,125; off 7,25 SẬP, stab/off 0,49). Lệch rep **3,91**.
- **Pooled S: stab10 16,10 (sd 4,75, khoảng 8,42–21,16, n=6), stab9v 17,83 (sd 3,68), bal 16,83, none 13,59.** S−Q = +0,48 stab10 / +2,29 stab9v; S−R = +0,43/+1,98; S−K = −0,59/−0,36; S−O = −0,46/+0,85; S−B(HỢP) = −2,63/−0,44. **Theo §1.3: S BÁC** (16,10 ≥ 15,62) — tương lai thật 7f không hơn martingale delay-0 ở pooled, dù rep1 (load nhẹ) 14,15 dưới bar. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v.** Khớp P1-278 từng số (pooled S 16,10, Q 15,62, B P1 18,67 tập 15 run của P1 vs HỢP 18,73 — khác tập). Static S 2,04 = B 2,04 spread 0,00 — không dịch khung tĩnh. INVALID phạm vi: P1 đếm **0/30 main**, P4 đếm gồm seek **1/31** — khác phạm vi như R đợt 277, cả hai ≤1, verdict không đổi.

### 4.2 Tập rep B HỢP — 17 run, stab10 18,73

- B-verify 278 (main-only, mọi cờ arm false): **stab10 18,41** (stab15 17,18, stab21 16,39, stab9v 17,33, bal 21,66, none 1,85; validity 15/15; settle 3/12, overshoot 0,160; **off 24,51 SẠCH, stab/off 0,56**). Static B 2,04 (neo 2,037±0,001 ĐẠT theo means static 2,04).
- Thêm vào tập HỢP: **17 run, n=51, stab10 pooled 18,73 (sd 3,36, khoảng 12,20–26,04), stab9v 18,26, bal 18,66, none 7,84** (277: 16 run/18,75). Lệch rep B max giữ 6,18.
- FPS sạch gộp: B-278 sạch 0,56 + S rep1 sạch 0,54 (probe JSON) → **11 run ≈ 0,58**; means script theo log (thiếu S rep1 do log đè) báo 10 run/0,59 — P1 ghi cộng tay ≈0,59, P4 tính lại từ tỉ lệ làm tròn ≈0,58, chênh do làm tròn, verdict KHÔNG ĐẠT 1,00× không đổi. FPS sạch đợt 278: 2 run (S rep1 0,54, B 0,56).

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–277: P1 đã đo trọn S rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO (18:16Z) sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **Không có ứng viên F nào đợt 278.** N2a 3 run + guards (trừ tsc) xong 17:41:37Z, trước marker DECODE 17:44:08Z; watchdog kill sẵn sàng cả N2a lẫn tsc nhưng marker không lên giữa run nào của P4. Trong cửa DECODE [17:44:08Z, 18:16:13Z] P4 chỉ poll đọc, 0 ghi. Sau GO mọi ghi qua gate CLEAR trong cùng lệnh (snapshot 18:22–18:34Z, tone 18:22:25Z, means 18:34:49Z, volkey 18:46:24Z, kfvol 18:48:26Z, tsc-final 18:41:56Z, nháp LIMITS 18:40Z). Parent/T3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle Bi4c_brg (mới, sau patch arm S)

P2-278 đo trên bundle `index-Bi4c_brg.js` (md5 `0afdb30f…`, khác Hc_mF8-U của 277 vì source thêm cờ MARTDELAY_S). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). Kit kfvol ĐỦ: `probe278-kfvol.json` có mặt.

- **Tone** (`tone278-p4.py`, 18:22:25Z gate CLEAR rc=0; `pan278{a-d}-results.json` + `render278-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,049706 dB** (lần d, stereo-wav-steps, pan −0,5) → ĐẠT (277: 0,049553 trên Hc_mF8-U — bundle khác, parent quyết chuỗi tone 31→32 hay tính lại; biên còn 0,005294 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,080440 dB** (lần b, pan −0,5) → ĐẠT (277: 0,082630). **VID cửa sổ đầu: a 0,031314, b 0,029662, c 0,018046, d 0,035943 — 4/4 ĐẠT** (277: 1/4; chuỗi vid-head phục hồi 0→1 nếu parent tính). SWEEP dropout thực [0,0,0,0]. Khớp `max278-results.txt` của P2 từng số (tone 0,049706 / vid 0,080440).
- **Đồng hồ** (`clock278-results.txt` P2, P4 đọc đối chiếu): **2/44 case ≥0,90×** (cả 2 ở pass q7: sweep 0,92× + vid 0,94×; diff trung bình +0,043, bundle Bi4c_brg ghi từng pass) → KHÔNG ĐẠT chuẩn (ii); **trigger (f)-266 vẫn KÍCH HOẠT** (2/44 ≤ 5/44; 277: 0/44). P2 là thẩm quyền đồng hồ.
- **Volkey** (`volkey278-p4.py`, 18:46:24Z gate CLEAR rc=0; 8 preview JSON + `out/rvk278.wav`): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1318 / 0,1533 / 0,1571 / 0,1556 / 0,1558 / 0,1543 / 0,1501 / 0,1554 dB → **8/8 ĐẠT, max 0,1571 dB** (run3). P2 analyze báo max từng run ~0,137–0,162 — lệch ~0,002–0,005 mỗi run do render RMS từ WAV thô (P4) vs measure làm tròn (P2); verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol278-p4.py`, 18:48:26Z gate CLEAR rc=0; 4 run `kfvol278-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v1 max từng run 0,0270 / 0,0229 / 0,0208 / 0,0247 → **4/4 ≤ 0,0315 ĐẠT, max 0,0270 dB**; chuỗi W1' ≤0,0315: 10 → 11 nếu parent chấp nhận theo thước P4 (P2 analyze v1 max 0,0323/0,0275/0,0261/0,0217 — run1 P2 0,0323 vượt nhẹ 0,0315, cùng lệch thước render như volkey; parent phán chuỗi). W1-head sâu run1 (−0,14), giữa run2 (−0,08), nông run3/4 (−0,01/−0,02). MAX 5 cửa sổ v1: 0,0588 / 0,0384 / 0,0289 / 0,0263.

## §8. Push #12 — không đổi, chờ user

- Theo (c)/(q)-277: đợt 264–277 = 182 batch / 438 entry / 391 distinct / 380 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm S). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND278_P4_LIMITS.md` (+ `.done`), `scripts/parity278-run.mjs`, `scripts/parity278-run-test.mjs`, `scripts/playfalse278-run.mjs`, `scripts/playfalse-trigger278.test.ts`.
- Kit `hidden_files/round278-p4/`: parity278-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 12 file snapshot S/B; `scratch/` gồm gate278.sh, check-gate278.sh, run-n2a278.sh, means-278-p4.py + means278-p4-out.txt, tone/volkey/kfvol278-p4.py + out, wide-rederive-278.mjs + out, failstop278-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm S BÁC theo preregister (pooled 16,10 ≥ Q 15,62, stab9v 17,83; lệch rep 3,91; INVALID 0/30 main, 1/31 gồm seek) — trục delay/tương lai thật đóng ở dạng này; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; cả ba cờ hiện false).
2. Tập rep B HỢP = 17 run, stab10 18,73; FPS sạch gộp 11 run ≈0,58 (script theo log 10/0,59 + S rep1 sạch 0,54 từ probe JSON).
3. N2a #79 HOLD UNMET 55/56; DECODE GO 18:16:13Z, P4 0 ghi trong cửa, không ứng viên F; W1/yên #142 chưa mở tới lúc P4 nộp (T4 phán FINAL).
4. Recon P2 bundle Bi4c_brg: tone 0/56 max 0,049706 ĐẠT (biên 0,0053); VID 0/28 max 0,080440, **vid head 4/4 phục hồi**; đồng hồ 2/44 trigger (f)-266 vẫn kích hoạt; volkey 8/8 max 0,157 (P4)/~0,162 (P2); kfvol W1' 4/4 max 0,0270 (P4)/0,0323 (P2 run1), kit đủ probe.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-11T18:57:53Z, trước FREEZE): thân file trước dòng footer này 14030 B / md5 4511b791bebb5ea7c56feb07d11a65e3 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
