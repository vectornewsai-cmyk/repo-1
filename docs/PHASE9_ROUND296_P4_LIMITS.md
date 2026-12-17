# PHASE9 ROUND296 P4 LIMITS — N2a #97 / PAIRS (arm AK BÁC, B-296 TRONG dải → đề xuất HỢP chính 27→28 run/18,60) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-296-P4-n`. Đợt 296 mở 23:35:51Z 13/12/2026 (06:35:51 +07 14/12); FREEZE 01:35Z 14/12; hạn cứng 02:35Z.

Neo: aggregate 295 `docs/PHASE9_ROUND295_LIMITS.md` §14.2(j)(q) (N2a #96 HOLD UNMET 55/56; arm AJ BÁC pooled n=4 17,04, Q 15,62 tốt nhất, H1 mở; B-295 20,76 ngoài dải KHÔNG cộng, tập rep B HỢP chính GIỮ 27 run/18,61; tone 3/56 vượt max 5,880613 chuỗi 48→0, vid head 1/4 chuỗi GIỮ 0, đồng hồ 0/44 trigger kích hoạt, kfvol hai thước cùng không đạt chuỗi 1→0; (q) bàn giao P4-296: N2a #97 + PAIRS HỢP chính GIỮ 27 run/18,61 + recon P2) + `docs/PHASE9_ROUND295_P4_LIMITS.md`. Boot mở đợt 23:35:08Z 13/12 / `1e9f2640-91b8-4579-b140-72df87a49d6c` (kiểm trực tiếp 23:36Z); **reboot tại GO 00:13:17Z 14/12** sang boot `056eaa41-7eae-42a8-8e18-42232f0e93e5` (kiểm trực tiếp 00:14Z; driver P3 ghi GO 00:13:17Z, marker hết cùng giây boot mới — P1/P2 chạy AK/B/pan trên boot mới). Bundle P2 đợt này vẫn `index-Dv4FYc5Y.js` (clock296 ghi bundle từng pass a–d/q1–q7); cuối đợt `STABILIZE_MART_Q` + `STABILIZE_HARRIS_AI` + `STABILIZE_CENSUS_AJ` + `STABILIZE_HAAR_AK` = false (kiểm trực tiếp trong stabilizePreview.ts 00:48Z).

**Kết quả chính:** (1) N2a #97 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#96; cả 3 run + guards xong trọn TRƯỚC marker DECODE (23:37–23:40Z). (2) **Arm AK (Q + Haar wavelet detail ký dấu LH/HL, trục subband wavelet, P1 PREREG-296) BÁC theo preregister: pooled OLD stab10 17,13 (n=6, rep1 17,44, rep2 16,83), stab9v 17,00 — pooled ≥ Q 15,62 tới +1,51; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** (3) **B-296 rep1 stab10 18,21 — TRONG dải rep B 16,69–19,46, static 2,0368 ĐẠT neo → ĐỦ điều kiện cộng: đề xuất tập HỢP chính 27→28 run, stab10 pooled 18,60, stab9v 17,97** (parent quyết; means script gồm B-296, loại B-295 nên arm B script = đúng 28 run/18,60 — khớp đề xuất). FPS sạch: đợt 296 **1 run sạch mới** (B off 18,04 tỉ lệ 0,34; AK rep1 off 8,99 / rep2 off 9,54 loại) → script 29 run/0,58; cộng S rep1 sạch 0,54 (probe JSON đợt 278) + B-294 sạch 0,56 + B-295 sạch 0,51 (loại khỏi RUNS) → **HỢP 32 run ≈ 0,58**; verdict KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Dv4FYc5Y: **tone 0/56 vượt, max 0,047456 dB — ĐẠT, chuỗi tone đề xuất 0→1**; VID 0/28 max 0,054871 dB ĐẠT, **vid head 1/4** (a −0,085, b −0,176, c −0,131 vượt 0,05; d −0,043 đạt) — chuỗi vid-head GIỮ 0; **đồng hồ 0/44** → trigger (f)-266 TIẾP TỤC kích hoạt; volkey 8/8 max 0,1524 dB (thước P4) / ~0,161 (thước P2); **kfvol W1' hai thước CÙNG ĐẠT 4/4: P4 max 0,0293, P2 max 0,0292 (ngưỡng 0,0315) — chuỗi kfvol đề xuất 0→1**. (5) **P4 tự báo 0 F đợt này** — gate kiểm mọi đường marker (88 đường, gồm -ACTIVE/-MEASURING và stale 295) `|| exit 1` trước mọi lần ghi; mọi process đo tiền-DECODE xong trước marker, watchdog không kích hoạt; trong cửa DECODE P4 chỉ poll đọc, 0 ghi; tới lúc viết chưa quan sát cửa W1 nào (marker W1 vắng mọi lần kiểm).

## §0. Kit + gate

- Kit `hidden_files/round296-p4/{scratch,snap-p1}`; `gate296.sh` (88 đường marker DECODE/W1 × ACTIVE/MEASURING: /tmp, repo-1, repo-1/hidden_files, hidden_files gốc, round296-{t4,p3,p1,p2,t2,t56,t8,t9,p4}, stale round295 cùng lane) + `check-gate296.sh` (sed có kiểm soát từ 295); gate CLEAR lần đầu 23:37:11Z (kiểm inline mọi đường trước khi tạo kit). Mọi ghi/chạy đo đều `bash gate296.sh || exit 1` trong cùng lệnh ghi; N2a + guards có watchdog poll marker 0,2 s trên cả 88 đường, kill process-group ngay nếu marker lên giữa run — watchdog KHÔNG kích hoạt đợt này.
- Scripts/tone/volkey/kfvol/wide/failstop/means 296 ghi xong **23:37–23:41Z, trước marker DECODE** (sed có kiểm soát từ 295; means sửa tay: thêm H296/SNAP296/arm AK/RUNS AK+B-296/clean296, loại B-295 khỏi RUNS theo (j)-295; py_compile OK).
- Cửa DECODE-296 (P3 driver-296.log): marker file đầu tiên quan sát `repo-1/DECODE-MEASURING` birth **23:41:24Z**, driver đặt marker 23:44:50Z, long OK 23:50:02Z, normal-a OK 23:55:34Z, b OK 00:00:37Z, c OK 00:06:55Z, d OK + **GO 00:13:17Z** (cùng giây reboot sang boot 056eaa41). Mọi ghi P4 trước marker xong 23:41:09Z. W1: chưa quan sát marker W1 nào tới 00:49Z — T4-296 là thẩm quyền yên #160/W1/suppressed.

## §1. N2a #97 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity296-run.mjs`, `scripts/parity296-run-test.mjs`, `scripts/playfalse296-run.mjs`, `scripts/playfalse-trigger296.test.ts` (sed có kiểm soát từ 295).
- Run1 23:37:15–23:38:56Z, run2 23:38:59–23:39:40Z, run3 23:39:42–23:40:17Z — cả 3 xong trọn trước marker DECODE 23:41:24Z, watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round296-p4/parity296-report-run{1,2,3}.json` (101.919/101.916/101.919 B); md5 `da9acebb9e213ad2a0c7c8dcb37b627b` / `68c0abd7a01d037c4e70ef9da8bd2678` / `56a9f7b9540a773db649da66f6e5b478`. N2a #97 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0 (23:40:20–23:40:23Z); playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0 (23:40:23–23:40:37Z) — cả hai với watchdog kill process-group nếu marker lên (không kích hoạt), xong trước marker. wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–295, chạy 23:40:40Z. Fail-stop rc=3 đúng kỳ vọng marker giả (23:40:44Z, gate CLEAR).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 log 0 B lúc 00:47–00:48Z (gate CLEAR trong cùng lệnh).

## §3. Yên / W1-296

- Tới lúc viết (00:49Z) chưa quan sát marker W1 nào; P4 0 ghi trong cửa DECODE, mọi ghi sau GO qua gate CLEAR 88 marker trong cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm AK / B HỢP / FPS / H1

### 4.1 Arm AK — BÁC theo preregister

- P1 PREREG-296 (viết trước run browser đầu, sau bench offline 23:37–23:39Z): AK ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe AK rep1, AK rep2 + B rep1 vào `snap-p1/` (10 file gồm OLD cả ba + seek B, 00:36Z gate CLEAR), tính lại độc lập `means-296-p4.py` (chạy 00:36Z gate CLEAR rc=0, OLD khi có file -OLD) — khớp P1-296 từng số.
- **AK rep1 stab10 17,44** (17,6903/17,2002/17,4235; stab15 16,84, stab21 17,92, stab9v 17,40, bal 16,20 với bal-t1 + shaky1080/bal INVALID, none 2,07; FPS off 8,99/stab10 3,09 — KHÔNG sạch). **AK rep2 stab10 16,83** (17,7583/16,3289/16,3949; stab15 14,97, stab21 17,99, stab9v 16,60, bal 17,30, none 20,74; 0 INVALID main; FPS off 9,54/stab10 7,40 — KHÔNG sạch). Lệch rep **0,61**.
- **Pooled AK: stab10 17,13 (sd 0,63, khoảng 16,33–17,76, n=6), stab9v 17,00 (sd 2,35), bal 16,86.** AK−Q = +1,51 stab10 / +1,46 stab9v (so R 15,68 / S 16,10 / T 17,00 / U 16,71 / V 17,71 / W 16,31 / X 16,73 / Y 15,77 / Z 18,40 / AA 17,42 / AB 16,60 / AC 18,61 / AD 16,27 / AE 16,90 / AF 16,52 / AG 16,69 / AH 16,43 / AI 17,70 / AJ 17,04 / AK 17,13); AK−B(script 28 run) = −1,47/−0,97. **Theo preregister: AK BÁC** (17,13 ≥ 15,62) — bench offline Haar gap1 tốt hơn base rõ (snap 11,63 → 9,10, m20140 20,56 → 13,44) không chuyển thành MAE browser (đúng caveat tiền lệ AD/AH/AI/AJ; chi phí search Haar 59,02/35,73 ms/lần theo P1); trục subband wavelet đóng ở dạng Haar LH/HL ký dấu này. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Static AK rep1 2,0376 / rep2 2,0375 (OLD compare P1).

### 4.2 B-verify 296 + tập rep B HỢP chính

- B-verify 296 (main-only, mọi cờ arm false gồm HAAR_AK=false): **stab10 18,21** (stab15 16,76, stab21 16,85, stab9v 17,27, bal 17,66, none 13,69; 0 INVALID; **off 18,04/stab10 6,15 SẠCH tỉ lệ 0,34**). Static B **2,0368** (neo 2,037±0,001 ĐẠT). Stab10 **TRONG dải rep B 16,69–19,46** — đủ điều kiện cộng theo tiêu chí trong-dải đã đăng ký (lần đầu trong dải kể từ B-293).
- **Đề xuất P4: CỘNG B-296 → tập HỢP chính 27→28 run, n=84, stab10 pooled 18,60, stab9v 17,97** (parent quyết; loại B-283/B-287/B-289/B-290/B-292/B-294/B-295). Means script đợt này gồm B-296, đã loại B-295, nên arm B script = đúng 28 run/18,60 (stab9v 17,97) — khớp đề xuất, không chênh.
- FPS sạch gộp: đợt 296 **1 run sạch mới** (B 0,34; AK rep1 off 8,99 + rep2 off 9,54 loại) → means script **29 run/0,58**; cộng S rep1 sạch 0,54 từ probe JSON 278 + B-294 sạch 0,56 + B-295 sạch 0,51 (loại khỏi RUNS) → **HỢP 32 run ≈ 0,58**; verdict KHÔNG ĐẠT 1,00× không đổi.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–295: P1 đã đo trọn AK rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **P4 tự báo 0 F đợt 296:** mọi ghi đều `bash gate296.sh || exit 1` kiểm 88 đường marker (DECODE/W1 × ACTIVE/MEASURING: /tmp, hidden_files, repo-1, repo-1/hidden_files, round296-t4/p3/p1/p2/t2/t56/t8/t9/p4, stale round295 cùng lane) trong cùng lệnh. N2a cả 3 run + guards + wide + failstop xong trọn trước marker DECODE 23:41:24Z, watchdog không kích hoạt, không process P4 nào còn sống khi marker lên. Trong cửa DECODE [23:41:24Z, 00:13:17Z] P4 chỉ poll đọc, 0 ghi; sau GO mọi ghi (tone 00:22Z, snapshot AK/B + means 00:36Z, volkey 00:43Z, kfvol 00:46Z, tsc 00:47Z, LIMITS này) đều gate CLEAR trong cùng lệnh. Chưa quan sát cửa W1 tới lúc viết. Parent/P3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle Dv4FYc5Y (không đổi)

P2-296 đo trên bundle `index-Dv4FYc5Y.js` (clock296 ghi bundle từng pass a–d/q1–q7; pan 00:17–00:21Z sau DECODE GO, volkey tới 00:43Z, kfvol 00:43–00:45Z). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–295, phán (i)-282/(i)-283: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone296-p4.py`, 00:22Z gate CLEAR rc=0; `pan296{a-d}-results.json` + `render296-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,047456 dB** (lần d, stereo-mp3-steps, pan −0,5, delta +0,047456) → **ĐẠT** (295: 3/56 vượt max 5,880613 — chuỗi tone đề xuất **0→1**). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,054871 dB** (lần d, vid-mp4-steps-long, pan 0) → ĐẠT (295: 0,071975). **VID cửa sổ đầu: a −0,085, b −0,176, c −0,131, d −0,043 — 1/4 ĐẠT** (a/b/c vượt ngưỡng chuỗi 0,05; chuỗi vid-head GIỮ 0). SWEEP dropout thực [0,0,0,0]. Khớp P2 max296-results từng số.
- **Đồng hồ** (đọc đối chiếu `clock296-results.txt` của P2, P2 là thẩm quyền): **0/44 case ≥0,90×** (diff trung bình +0,038, bundle Dv4FYc5Y ghi từng pass) → KHÔNG ĐẠT chuẩn (ii) đợt này; **trigger (f)-266 TIẾP TỤC kích hoạt** (0/44 ≤ 5/44; 295: 0/44, 294: 0/44).
- **Volkey** (`volkey296-p4.py`, 00:43Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1377 / 0,1337 / 0,1395 / 0,1480 / 0,1506 / 0,1499 / 0,1524 / 0,1519 dB → **8/8 ĐẠT, max 0,1524 dB** (run7) theo thước P4. P2 analyze báo max từng run tới ~0,161 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol296-p4.py`, 00:46Z gate CLEAR rc=0; 4 run `kfvol296-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0290 / 0,0293 / 0,0287 / 0,0286 → **4/4 ≤ 0,0315, max 0,0293**; P2 analyze W1' v2 max 0,0292 / 0,0211 / 0,0245 / 0,0216 → **4/4 ≤ 0,0315, max 0,0292**. **Hai thước CÙNG ĐẠT đợt này** (chuỗi kfvol ≤0,0315 đề xuất **0→1**). W1-head v2 max (P4): run1 0,1546, run2 0,1558, run3 0,1413, run4 0,1605 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0475 / 0,0595 / 0,0591 / 0,0623.
- **Postfix:** P2 postfix measure xong 8 run lúc 00:48Z, analyze chưa xong lúc P4 viết — P4 không tự phán postfix, parent/T10 lấy verdict từ P2-296. Chuỗi postfix sạch đang 0 sau 295 (6/8).

## §8. Push #12 — không đổi, chờ user

- Theo (c)-295: đợt 264–295 = 434 batch / 1.021 entry / 931 distinct / 920 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm AK). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND296_P4_LIMITS.md` (+ `.done`), `scripts/parity296-run.mjs`, `scripts/parity296-run-test.mjs`, `scripts/playfalse296-run.mjs`, `scripts/playfalse-trigger296.test.ts`.
- Kit `hidden_files/round296-p4/`: parity296-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 10 file snapshot AK/B; `scratch/` gồm gate296.sh, check-gate296.sh, markers296.txt, run-n2a296.sh, run-guard296.sh, means-296-p4.py + means296-p4-out.txt, tone/volkey/kfvol296-p4.py + out, wide-rederive-296.mjs + out, failstop296-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm AK BÁC theo preregister (pooled n=6 stab10 17,13 ≥ Q 15,62, stab9v 17,00) — trục subband wavelet đóng ở dạng Haar LH/HL ký dấu này; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-296 stab10 18,21 TRONG dải, static 2,0368; đề xuất CỘNG → **tập rep B HỢP chính 27→28 run/18,60** (stab9v 17,97); FPS sạch đợt 296 1 run mới 0,34, script 29 run/0,58, HỢP 32 run ≈0,58.
3. N2a #97 HOLD UNMET 55/56 (cả 3 run + guards xong trước DECODE, watchdog không kích hoạt); reboot tại GO 00:13:17Z; P4 0 F tự báo (gate 88 marker `|| exit 1` mọi lần ghi); chưa quan sát cửa W1 tới lúc viết.
4. Recon P2 bundle Dv4FYc5Y: **tone 0/56 max 0,047456 ĐẠT — chuỗi đề xuất 0→1**; VID 0/28 max 0,054871, **vid head 1/4 — chuỗi GIỮ 0**; **đồng hồ 0/44, trigger (f)-266 tiếp tục kích hoạt**; volkey 8/8 max 0,1524 (P4)/~0,161 (P2); **kfvol W1' hai thước cùng đạt 4/4 max 0,0293/0,0292 — chuỗi kfvol đề xuất 0→1**; postfix chờ P2-296.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-14T00:50:38Z, trước FREEZE): thân file trước dòng footer này 15745 B / md5 5859e2a9b6229cd8c1c976b9c2d0b8c5 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
