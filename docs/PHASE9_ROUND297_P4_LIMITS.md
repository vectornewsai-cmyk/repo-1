# PHASE9 ROUND297 P4 LIMITS — N2a #98 / PAIRS (arm AL BÁC, B-297 NGOÀI dải → HỢP chính GIỮ 28 run/18,60) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-297-P4-n`. Đợt 297 mở 02:35:51Z 14/12/2026 (09:35:51 +07); FREEZE 04:35Z; hạn cứng 05:35Z.

Neo: aggregate 296 `docs/PHASE9_ROUND296_LIMITS.md` §14.2(j)(q) (N2a #97 HOLD UNMET 55/56; arm AK BÁC pooled 17,13, Q 15,62 tốt nhất, H1 mở; B-296 18,21 trong dải đã cộng, tập rep B HỢP chính 28 run/18,60; tone ĐẠT 0/56 max 0,047456 chuỗi 0→1, vid head 1/4 chuỗi GIỮ 0, đồng hồ 0/44 trigger kích hoạt, kfvol hai thước cùng đạt chuỗi 0→1, postfix 8/8 chuỗi 0→1; (q) bàn giao P4-297: N2a #98 + PAIRS HỢP chính 28 run + recon P2) + `docs/PHASE9_ROUND296_P4_LIMITS.md`. Boot mở đợt 02:34:56Z / `428fff07-6846-4a84-8cb0-b5ad27c3e683` (kiểm trực tiếp 02:36Z và 04:02Z — không reboot trong đợt tới lúc viết). Bundle vẫn `index-Dv4FYc5Y.js`; cuối đợt `STABILIZE_MART_Q` + `STABILIZE_HAAR_AK` + `STABILIZE_FGMASK_AL` = false (kiểm trực tiếp trong stabilizePreview.ts 04:02Z).

**Kết quả chính:** (1) N2a #98 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#97; đo sau DECODE GO theo brief (03:13–03:20Z). (2) **Arm AL (Q + residual foreground masking 1,1, trục mặt nạ tiền cảnh/occlusion theo residual, P1 PREREG-297) BÁC theo preregister: pooled OLD stab10 16,55 (n=6, rep1 16,63, rep2 16,47), stab9v 16,89, INVALID chính 2 vượt trần 1 — pooled ≥ Q 15,62 tới +0,93; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** AL là arm bác sát Q nhất kể từ Y (15,77) theo P1, nhưng vẫn bác cả hai tiêu chí. (3) **B-297 rep1 stab10 19,97 — NGOÀI dải rep B 16,69–19,46 (trên), static 2,0377 ĐẠT neo → KHÔNG cộng: tập HỢP chính GIỮ 28 run, stab10 pooled 18,60, stab9v 17,97** (means script đã loại B-297 khỏi RUNS nên arm B script = đúng 28 run/18,60 — khớp). FPS sạch: đợt 297 **2 run sạch mới** (AL rep2 off 29,61 tỉ lệ 0,66 trong RUNS; B off 24,41 tỉ lệ 0,13 loại khỏi RUNS; AL rep1 off 7,39 loại) → script 30 run/0,59; cộng S rep1 sạch 0,54 (probe JSON đợt 278) + B-294 sạch 0,56 + B-295 sạch 0,51 + B-297 sạch 0,13 (đều loại khỏi RUNS) → **HỢP 34 run ≈ 0,57**; verdict KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Dv4FYc5Y: **tone 0/56 vượt, max 0,048589 dB — ĐẠT, chuỗi tone đề xuất 1→2**; VID 0/28 max 0,076592 dB ĐẠT, **vid head 0/4** (a −0,386, b −0,246, c −0,480, d −0,114 đều vượt 0,05) — chuỗi vid-head GIỮ 0; **đồng hồ 1/44** → trigger (f)-266 TIẾP TỤC kích hoạt (≤5/44); volkey 8/8 max 0,1511 dB (thước P4) / ~0,162 (thước P2); **kfvol W1' hai thước CÙNG ĐẠT 4/4: P4 max 0,0309, P2 max 0,0297 (ngưỡng 0,0315) — chuỗi kfvol đề xuất 1→2**; postfix P2 8/8 sạch chuỗi đề xuất 1→2 (P4 không tự phán, lấy từ P2-297). (5) **P4 tự báo 0 F đợt này** — gate kiểm mọi đường marker (88 đường, gồm -ACTIVE/-MEASURING và stale 296) `|| exit 1` trước mọi lần ghi; trong cửa DECODE P4 chỉ poll đọc, 0 ghi; tới lúc viết chưa quan sát cửa W1 nào (marker W1 vắng mọi lần kiểm).

## §0. Kit + gate

- Kit `hidden_files/round297-p4/{scratch,snap-p1}` clone từ kit 296; `gate297.sh` (88 đường marker DECODE/W1 × ACTIVE/MEASURING: /tmp, repo-1, repo-1/hidden_files, hidden_files gốc, round297-{t4,p3,p1,p2,t2,t56,t8,t9,p4}, stale round296 cùng lane) + `check-gate297.sh`; gate CLEAR lần đầu 02:37:10Z (kiểm inline mọi đường trước khi tạo kit). Mọi ghi/chạy đo đều `bash gate297.sh || exit 1` trong cùng lệnh ghi; N2a + guards có watchdog poll marker 0,2 s trên cả 88 đường, kill process-group ngay nếu marker lên giữa run — watchdog KHÔNG kích hoạt đợt này.
- Scripts/tone/volkey/kfvol/wide/failstop 297 ghi xong 02:37Z, trước marker DECODE (sed có kiểm soát từ 296); means-297 sửa tay 03:21Z + 04:02Z (thêm H297/SNAP297/arm AL/RUNS AL, loại B-297 khỏi RUNS sau khi biết ngoài dải; py_compile OK).
- Cửa DECODE-297: marker quan sát lần đầu 02:40:30Z (poll 10 s của P4: /tmp + repo-1 + repo-1/hidden_files + hidden_files gốc DECODE-MEASURING), driver P3 ghi GO 03:13:23Z (trap), marker hết quan sát 03:13:31Z; P1 ghi GO/gate CLEAR 03:13:44Z — lệch giây giữa các lane là lệch quan sát, P3 là thẩm quyền cửa. Trong cửa [02:40:30Z, 03:13:23Z] P4 chỉ poll đọc, 0 ghi, 0 process đo. W1: chưa quan sát marker W1 nào tới 04:02Z — T4-297 là thẩm quyền yên #161/W1/suppressed.

## §1. N2a #98 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity297-run.mjs`, `scripts/parity297-run-test.mjs`, `scripts/playfalse297-run.mjs`, `scripts/playfalse-trigger297.test.ts` (sed có kiểm soát từ 296).
- Run1 03:13:37–03:14:30Z, run2 03:14:32–03:16:41Z, run3 03:16:42–03:20:16Z — cả 3 sau DECODE GO theo brief, watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round297-p4/parity297-report-run{1,2,3}.json` (101.919 B mỗi file); md5 `f63c328e128de14f755c53988307f92d` / `68e5d927a995853132857fce561ca1b1` / `18fbab607dec5ed1f9b9c5e30747be1c`. N2a #98 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0 (03:20:23–03:20:36Z); playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0 (03:20:41–03:20:58Z) — cả hai với watchdog kill process-group nếu marker lên (không kích hoạt). wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–296, chạy 03:20:58–03:21:01Z. Fail-stop rc=3 đúng kỳ vọng marker giả (03:21:04Z, gate CLEAR).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 lúc 04:02Z (gate CLEAR trong cùng lệnh; log chỉ có npm notice 208 B, 0 lỗi type).

## §3. Yên / W1-297

- Tới lúc viết (04:02Z) chưa quan sát marker W1 nào; P4 0 ghi trong cửa DECODE, mọi ghi sau GO qua gate CLEAR 88 marker trong cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm AL / B HỢP / FPS / H1

### 4.1 Arm AL — BÁC theo preregister

- P1 PREREG-297 (viết trước run browser đầu, sau bench offline 02:38Z): AL ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe AL rep1, AL rep2 + B rep1 vào `snap-p1/` (10 file gồm OLD cả ba + seek B, 04:01Z gate CLEAR), tính lại độc lập `means-297-p4.py` (chạy 04:02Z gate CLEAR rc=0, OLD khi có file -OLD) — khớp P1-297 từng số.
- **AL rep1 stab10 16,63** (17,5669/15,8824/16,4341; stab15 17,08, stab21 15,68, stab9v 16,56, bal 15,26, none 1,95; validity 13/16, INVALID chính 2 theo P1; FPS off 7,39/stab10 2,75 — KHÔNG sạch). **AL rep2 stab10 16,47** (18,2335/15,5740/15,6159; stab15 14,95, stab21 20,12, stab9v 17,18, bal 15,53, none 13,59; 15/15, 0 INVALID; FPS off 29,61/stab10 19,60 — SẠCH tỉ lệ 0,66). Lệch rep **0,15**.
- **Pooled AL: stab10 16,55 (sd 1,11, khoảng 15,57–18,23, n=6), stab9v 16,89 (sd 2,31), bal 15,42.** AL−Q = +0,93 stab10 / +1,35 stab9v (so R 15,68 / S 16,10 / T 17,00 / U 16,71 / V 17,71 / W 16,31 / X 16,73 / Y 15,77 / Z 18,40 / AA 17,42 / AB 16,60 / AC 18,61 / AD 16,27 / AE 16,90 / AF 16,52 / AG 16,69 / AH 16,43 / AI 17,70 / AJ 17,04 / AK 17,13 / AL 16,55); AL−B(script 28 run) = −2,05/−1,08. **Theo preregister: AL BÁC** (16,55 ≥ 15,62 và INVALID chính 2 > 1) — bench offline fgMask1.1 gap1 tốt hơn base rõ (snap 11,63 → 6,85, m20140 20,56 → 15,77) không chuyển thành MAE browser (đúng caveat tiền lệ AD/AH/AI/AJ/AK); trục mặt nạ tiền cảnh theo residual đóng ở dạng ngưỡng 1,1 này. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Static AL rep1 2,0368 / rep2 2,0376 (OLD compare P1).

### 4.2 B-verify 297 + tập rep B HỢP chính

- B-verify 297 (main-only, mọi cờ arm false gồm FGMASK_AL=false): **stab10 19,97** (25,0322/19,8440/15,0487; stab15 18,26, stab21 15,91, stab9v 18,05, bal 16,44, none 2,07; 0 INVALID; **off 24,41/stab10 3,17 SẠCH tỉ lệ 0,13**). Static B **2,0377** (neo 2,037±0,001 ĐẠT). Stab10 **NGOÀI dải rep B 16,69–19,46** (vượt trần 0,51) — không đủ điều kiện cộng theo tiêu chí trong-dải đã đăng ký.
- **Đề xuất P4: KHÔNG CỘNG B-297 → tập HỢP chính GIỮ 28 run, n=84, stab10 pooled 18,60, stab9v 17,97** (parent quyết; loại B-283/B-287/B-289/B-290/B-292/B-294/B-295/B-297). Means script đợt này đã loại B-297 khỏi RUNS nên arm B script = đúng 28 run/18,60 (stab9v 17,97) — khớp đề xuất, không chênh.
- FPS sạch gộp: đợt 297 **2 run sạch mới** (AL rep2 0,66 trong RUNS + B 0,13 loại khỏi RUNS; AL rep1 off 7,39 loại) → means script **30 run/0,59**; cộng S rep1 sạch 0,54 từ probe JSON 278 + B-294 sạch 0,56 + B-295 sạch 0,51 + B-297 sạch 0,13 (loại khỏi RUNS) → **HỢP 34 run ≈ 0,57**; verdict KHÔNG ĐẠT 1,00× không đổi.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–296: P1 đã đo trọn AL rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **P4 tự báo 0 F đợt 297:** mọi ghi đều `bash gate297.sh || exit 1` kiểm 88 đường marker (DECODE/W1 × ACTIVE/MEASURING: /tmp, hidden_files, repo-1, repo-1/hidden_files, round297-t4/p3/p1/p2/t2/t56/t8/t9/p4, stale round296 cùng lane) trong cùng lệnh. Kit/scripts ghi 02:37Z trước marker; trong cửa DECODE [02:40:30Z, 03:13:23Z] P4 chỉ poll đọc 10 s/lần, 0 ghi, không process đo nào sống. Sau GO mọi ghi (N2a 03:13–03:20Z, guards 03:20–03:21Z, tone 03:21Z, means 03:21Z/04:02Z, snapshot AL/B + volkey/kfvol 04:01Z, tsc 04:02Z, LIMITS này) đều gate CLEAR trong cùng lệnh, watchdog không kích hoạt. Chưa quan sát cửa W1 tới lúc viết. Parent/P3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle Dv4FYc5Y (không đổi)

P2-297 đo trên bundle `index-Dv4FYc5Y.js` (pan 03:16–03:21Z sau DECODE GO, clock/max 03:27Z, volkey 03:29–03:44Z, kfvol 03:44–03:46Z, postfix 03:46–03:49Z). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–296, phán (i)-282/(i)-283: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone297-p4.py`, 03:21Z gate CLEAR rc=0; `pan297{a-d}-results.json` + `render297-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,048589 dB** (lần b, stereo-mp3-steps, pan −0,5, delta +0,048589) → **ĐẠT** (296: 0/56 max 0,047456 — chuỗi tone đề xuất **1→2**). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,076592 dB** (lần a, vid-mp4-steps-long, pan 0,5) → ĐẠT (296: 0,054871). **VID cửa sổ đầu: a −0,386, b −0,246, c −0,480, d −0,114 — 0/4 ĐẠT** (cả 4 vượt ngưỡng chuỗi 0,05; chuỗi vid-head GIỮ 0). SWEEP dropout thực [0,0,0,0]. Khớp P2 max297-results từng số.
- **Đồng hồ** (đọc đối chiếu `clock297-results.txt` của P2, P2 là thẩm quyền): **1/44 case ≥0,90×** (diff trung bình +0,048) → KHÔNG ĐẠT chuẩn (ii) đợt này; **trigger (f)-266 TIẾP TỤC kích hoạt** (1/44 ≤ 5/44; 296: 0/44, 295: 0/44).
- **Volkey** (`volkey297-p4.py`, 04:01Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1426 / 0,1368 / 0,1453 / 0,1380 / 0,1511 / 0,1491 / 0,1209 / 0,1487 dB → **8/8 ĐẠT, max 0,1511 dB** (run5) theo thước P4. P2 analyze báo max từng run tới ~0,162 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol297-p4.py`, 04:01Z gate CLEAR rc=0; 4 run `kfvol297-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0287 / 0,0281 / 0,0309 / 0,0292 → **4/4 ≤ 0,0315, max 0,0309**; P2 analyze W1' v2 max 0,0245 / 0,0294 / 0,0297 / 0,0264 → **4/4 ≤ 0,0315, max 0,0297**. **Hai thước CÙNG ĐẠT đợt này** (chuỗi kfvol ≤0,0315 đề xuất **1→2**). W1-head v2 max (P4): run1 0,0256, run2 0,0119, run3 0,1441, run4 0,1097 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0357 / 0,0341 / 0,0616 / 0,0397.
- **Postfix:** P2-297 postfix 8/8 SẠCH flat==nested byte-identical (03:46–03:49Z) — P4 không tự phán postfix, parent/T10 lấy verdict từ P2-297. Chuỗi postfix sạch đề xuất 1→2.

## §8. Push #12 — không đổi, chờ user

- Theo (c)-296: đợt 264–296 = 448 batch / 1.053 entry / 961 distinct / 950 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm AL). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND297_P4_LIMITS.md` (+ `.done`), `scripts/parity297-run.mjs`, `scripts/parity297-run-test.mjs`, `scripts/playfalse297-run.mjs`, `scripts/playfalse-trigger297.test.ts`.
- Kit `hidden_files/round297-p4/`: parity297-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 10 file snapshot AL/B; `scratch/` gồm gate297.sh, check-gate297.sh, markers297.txt, run-n2a297.sh, run-guard297.sh, means-297-p4.py + means297-p4-out.txt, tone/volkey/kfvol297-p4.py + out, wide-rederive-297.mjs + out, failstop297-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm AL BÁC theo preregister (pooled n=6 stab10 16,55 ≥ Q 15,62, stab9v 16,89, INVALID chính 2 > 1) — trục mặt nạ tiền cảnh theo residual đóng ở dạng ngưỡng 1,1 này; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-297 stab10 19,97 NGOÀI dải, static 2,0377; đề xuất KHÔNG CỘNG → **tập rep B HỢP chính GIỮ 28 run/18,60** (stab9v 17,97); FPS sạch đợt 297 2 run mới (0,66 + 0,13), script 30 run/0,59, HỢP 34 run ≈0,57.
3. N2a #98 HOLD UNMET 55/56 (cả 3 run + guards sau DECODE GO theo brief, watchdog không kích hoạt); không reboot trong đợt tới lúc viết; P4 0 F tự báo (gate 88 marker `|| exit 1` mọi lần ghi); chưa quan sát cửa W1 tới lúc viết.
4. Recon P2 bundle Dv4FYc5Y: **tone 0/56 max 0,048589 ĐẠT — chuỗi đề xuất 1→2**; VID 0/28 max 0,076592, **vid head 0/4 — chuỗi GIỮ 0**; **đồng hồ 1/44, trigger (f)-266 tiếp tục kích hoạt**; volkey 8/8 max 0,1511 (P4)/~0,162 (P2); **kfvol W1' hai thước cùng đạt 4/4 max 0,0309/0,0297 — chuỗi kfvol đề xuất 1→2**; postfix 8/8 chuỗi đề xuất 1→2 theo P2-297.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-14T04:03:05Z, trước FREEZE): thân file trước dòng footer này 15848 B / md5 e75ac31ef7b9cedb896d7c97c374c650 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
