# PHASE9 ROUND298 P4 LIMITS — N2a #99 / PAIRS (arm AM BÁC, B-298 TRONG dải → đề xuất HỢP chính 28→29 run/18,55) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-298-P4-n`. Đợt 298 mở 08:35:51Z 14/12/2026 (15:35:51 +07); FREEZE 10:35Z; hạn cứng 11:35Z.

Neo: aggregate 297 `docs/PHASE9_ROUND297_LIMITS.md` §14.2(j)(q) (N2a #98 HOLD UNMET 55/56; arm AL BÁC pooled 16,55, Q 15,62 tốt nhất, H1 mở; B-297 19,97 ngoài dải KHÔNG cộng, tập rep B HỢP chính GIỮ 28 run/18,60; tone ĐẠT 0/56 max 0,048589 chuỗi 1→2, vid head 0/4 chuỗi GIỮ 0, đồng hồ 1/44 trigger kích hoạt, kfvol hai thước cùng đạt chuỗi 1→2, postfix 8/8 chuỗi 1→2; (q) bàn giao P4-298: N2a #99 + PAIRS HỢP chính GIỮ 28 run + recon P2) + `docs/PHASE9_ROUND297_P4_LIMITS.md`. Boot mở đợt 08:35:08Z / `a9b2b1fe-e5a0-4c53-ad95-ecc8b39d8883` (kiểm trực tiếp 08:36Z và 09:53Z — không reboot trong đợt tới lúc viết). Bundle vẫn `index-Dv4FYc5Y.js`; cuối đợt `STABILIZE_MART_Q` + `STABILIZE_HAAR_AK` + `STABILIZE_FGMASK_AL` + `STABILIZE_MEDFILT_AM` = false (kiểm trực tiếp trong stabilizePreview.ts 09:58Z).

**Kết quả chính:** (1) N2a #99 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#98; đo sau DECODE GO theo brief (09:15–09:19Z). (2) **Arm AM (Q + median-prefilter auxiliary channel, trục bộ lọc trung vị phi tuyến, P1 PREREG-298) BÁC theo preregister: pooled OLD stab10 17,92 (n=6, rep1 17,32, rep2 18,53), stab9v 17,21, INVALID chính 1 trong trần — pooled ≥ Q 15,62 tới +2,30; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** (3) **B-298 rep1 stab10 17,25 — TRONG dải rep B 16,69–19,46, static 2,0369 ĐẠT neo → đề xuất CỘNG: tập HỢP chính 28→29 run, n=87, stab10 pooled 18,55, stab9v 17,94** (means script đã gồm B-298 trong RUNS nên arm B script = đúng 29 run/18,55 — khớp; parent quyết cuối). FPS sạch: đợt 298 **0 run sạch mới** (AM rep1 off 13,99, AM rep2 off 13,15, B off 15,29 — cả 3 <18 loại) → script giữ 30 run/0,59, HỢP 34 run ≈ 0,57; verdict KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Dv4FYc5Y: **tone 0/56 vượt, max 0,047100 dB — ĐẠT, chuỗi tone đề xuất 2→3**; VID 0/28 max 0,062806 dB ĐẠT, **vid head 1/4** (b +0,016 đạt; a −0,121, c −0,119, d −0,104 vượt 0,05) — chuỗi vid-head GIỮ 0; **đồng hồ 0/44** → trigger (f)-266 TIẾP TỤC kích hoạt (≤5/44); volkey 8/8 max 0,1521 dB (thước P4) / ~0,163 (thước P2); **kfvol W1' hai thước CÙNG ĐẠT 4/4: P4 max 0,0299, P2 max 0,0298 (ngưỡng 0,0315) — chuỗi kfvol đề xuất 2→3**; postfix: 8 run JSON của P2 (10:05–10:07Z) run1–7 flat==nested md5, **run8 flat240 wav/mp4 md5 KHÁC nested** — P4 không tự phán postfix, chờ verdict P2-298/parent (không đề xuất chuỗi từ P4). (5) **P4 tự báo 0 F đợt này** — gate kiểm mọi đường marker (88 đường, gồm -ACTIVE/-MEASURING và stale 297) `|| exit 1` trước mọi lần ghi; trong cửa DECODE và 3 cửa W1 quan sát được P4 chỉ poll đọc, 0 ghi (2 lần gate BLOCKED chặn ghi kfvol/tsc đúng thiết kế).

## §0. Kit + gate

- Kit `hidden_files/round298-p4/{scratch,snap-p1}` clone từ kit 297; `gate298.sh` (88 đường marker DECODE/W1 × ACTIVE/MEASURING: /tmp, repo-1, repo-1/hidden_files, hidden_files gốc, round298-{t4,p3,p1,p2,t2,t56,t8,t9,p4}, stale round297 cùng lane) + `check-gate298.sh`; gate CLEAR lần đầu 08:37:24Z (kiểm inline mọi đường trước khi tạo kit). Mọi ghi/chạy đo đều `bash gate298.sh || exit 1` trong cùng lệnh ghi; N2a + guards có watchdog poll marker 0,2 s trên cả 88 đường, kill process-group ngay nếu marker lên giữa run — watchdog KHÔNG kích hoạt đợt này.
- Scripts/tone/volkey/kfvol/wide/failstop 298 ghi xong 08:37Z, trước marker DECODE (sed có kiểm soát từ 297, stale 296→297); means-298 sửa tay 09:44Z (thêm H298/SNAP298/arm AM/RUNS AM rep1+rep2 + B-298 trong dải; py_compile OK).
- Cửa DECODE-298: marker quan sát lần đầu 08:41:34Z (poll 10 s của P4: /tmp + repo-1 + repo-1/hidden_files + hidden_files gốc DECODE-MEASURING), marker hết quan sát 09:15:35Z; P1 ghi GO bền vững 09:15:46–09:18:03Z — lệch giây giữa các lane là lệch quan sát, P3 là thẩm quyền cửa. Trong cửa [08:41:34Z, 09:15:35Z] P4 chỉ poll đọc, 0 ghi, 0 process đo.
- Cửa W1 quan sát được (poll của P4, 5 đường W1-ACTIVE mỗi cửa: /tmp, repo-1, repo-1/hidden_files, hidden_files gốc, round298-t4): #1 ~09:49:34–09:52:49Z, #2 ~09:53:38–09:57:18Z, #3 ~09:59:21–10:01:51Z. Gate BLOCKED chặn lần ghi kfvol (~09:49Z) và tsc (~09:53Z) — cả hai chạy lại sau khi marker hết (kfvol 09:53:23Z, tsc 09:57:36Z, gate CLEAR trong cùng lệnh). T4-298 là thẩm quyền yên #162/W1/suppressed.

## §1. N2a #99 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity298-run.mjs`, `scripts/parity298-run-test.mjs`, `scripts/playfalse298-run.mjs`, `scripts/playfalse-trigger298.test.ts` (sed có kiểm soát từ 297).
- Run1 09:15:38–09:16:12Z, run2 09:16:16–09:17:08Z, run3 09:17:08–09:18:59Z — cả 3 sau DECODE GO theo brief, watchdog không kích hoạt. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round298-p4/parity298-report-run{1,2,3}.json` (101.917 / 101.918 / 101.918 B); md5 `62c79e33000675eef1c248a627232878` / `5b5a0172d8046f9ebe52c416a5e020fc` / `ba5e5f0f3729329d95249f56a87afb52`. N2a #99 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0 (09:19:03–09:19:12Z); playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0 (09:19:13–09:19:29Z) — cả hai với watchdog kill process-group nếu marker lên (không kích hoạt). wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–297, chạy 09:19:32–09:19:33Z. Fail-stop rc=3 đúng kỳ vọng marker giả (09:19:36Z, gate CLEAR).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 lúc 09:57:36Z (gate CLEAR trong cùng lệnh sau cửa W1 #2; log 0 B, 0 lỗi type).

## §3. Yên / W1-298

- P4 quan sát 3 cửa W1-ACTIVE (§0); 0 ghi trong cửa DECODE và mọi cửa W1, mọi ghi ngoài cửa qua gate CLEAR 88 marker trong cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm AM / B HỢP / FPS / H1

### 4.1 Arm AM — BÁC theo preregister

- P1 PREREG-298 (viết trước run browser đầu, sau bench offline): AM ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe AM rep1, AM rep2 + B rep1 vào `snap-p1/` (10 file gồm OLD cả ba + seek B, 09:44Z gate CLEAR), tính lại độc lập `means-298-p4.py` (chạy 09:44Z gate CLEAR rc=0, OLD khi có file -OLD) — khớp P1-298 từng số.
- **AM rep1 stab10 17,32** (16,2684/18,0704/17,6092; stab15 16,85, stab21 15,55, stab9v 16,57, bal 19,62, none 1,85; validity 15/16, INVALID chính 1 bal-t1; FPS off 13,99/stab10 5,63 — KHÔNG sạch). **AM rep2 stab10 18,53** (21,1911/16,1741/18,2337; stab15 17,66, stab21 17,37, stab9v 17,85, bal 14,55, none 2,07; 15/15, 0 INVALID; FPS off 13,15/stab10 5,95 — KHÔNG sạch). Lệch rep **1,22**.
- **Pooled AM: stab10 17,92 (sd 1,83, khoảng 16,17–21,19, n=6), stab9v 17,21 (sd 1,83), bal 16,58.** AM−Q = +2,30 stab10 / +1,67 stab9v (so R 15,68 / S 16,10 / T 17,00 / U 16,71 / V 17,71 / W 16,31 / X 16,73 / Y 15,77 / Z 18,40 / AA 17,42 / AB 16,60 / AC 18,61 / AD 16,27 / AE 16,90 / AF 16,52 / AG 16,69 / AH 16,43 / AI 17,70 / AJ 17,04 / AK 17,13 / AL 16,55 / AM 17,92); AM−B(script 29 run) = −0,63/−0,73. **Theo preregister: AM BÁC** (17,92 ≥ 15,62; INVALID chính 1 trong trần) — bench offline med3+luma w1 gap1 tốt hơn base rõ (snap 11,63 → 9,10, m20140 20,56 → 15,70) không chuyển thành MAE browser (đúng caveat tiền lệ AD/AH/AI/AJ/AK/AL); trục kênh phụ median đóng ở dạng trọng số 1 này. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Static AM rep1 2,0376 / rep2 2,0368 (OLD compare P1).

### 4.2 B-verify 298 + tập rep B HỢP chính

- B-verify 298 (main-only, mọi cờ arm false gồm MEDFILT_AM=false): **stab10 17,25** (19,8823/17,4095/14,4554; stab15 19,60, stab21 14,33, stab9v 17,06, bal 14,98, none 2,07; 0 INVALID; **off 15,29/stab10 9,27 KHÔNG sạch**). Static B **2,0369** (neo 2,037±0,001 ĐẠT). Stab10 **TRONG dải rep B 16,69–19,46** — đủ điều kiện cộng theo tiêu chí trong-dải đã đăng ký.
- **Đề xuất P4: CỘNG B-298 → tập HỢP chính 28→29 run, n=87, stab10 pooled 18,55 (18,5532), stab9v 17,94** (parent quyết; loại B-283/B-287/B-289/B-290/B-292/B-294/B-295/B-297). Means script đợt này đã gồm B-298 trong RUNS nên arm B script = đúng 29 run/18,55 (stab9v 17,94) — khớp đề xuất, không chênh.
- FPS sạch gộp: đợt 298 **0 run sạch mới** (AM rep1/rep2 + B đều off <18) → means script giữ **30 run/0,59**; cộng S rep1 sạch 0,54 từ probe JSON 278 + B-294 sạch 0,56 + B-295 sạch 0,51 + B-297 sạch 0,13 (loại khỏi RUNS) → **HỢP 34 run ≈ 0,57**; verdict KHÔNG ĐẠT 1,00× không đổi.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–297: P1 đã đo trọn AM rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **P4 tự báo 0 F đợt 298:** mọi ghi đều `bash gate298.sh || exit 1` kiểm 88 đường marker (DECODE/W1 × ACTIVE/MEASURING: /tmp, hidden_files, repo-1, repo-1/hidden_files, round298-t4/p3/p1/p2/t2/t56/t8/t9/p4, stale round297 cùng lane) trong cùng lệnh. Kit/scripts ghi 08:37Z trước marker; trong cửa DECODE [08:41:34Z, 09:15:35Z] và 3 cửa W1 (§0) P4 chỉ poll đọc, 0 ghi, không process đo nào sống; 2 lần gate BLOCKED (kfvol ~09:49Z, tsc ~09:53Z) chặn ghi đúng thiết kế, chạy lại sau khi marker hết. Sau GO mọi ghi (N2a 09:15–09:19Z, guards 09:19Z, tone 09:21Z, snapshot AM/B + means 09:44Z, volkey 09:47Z, kfvol 09:53Z, tsc 09:57Z, LIMITS này) đều gate CLEAR trong cùng lệnh, watchdog không kích hoạt. Parent/P3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle Dv4FYc5Y (không đổi)

P2-298 đo trên bundle `index-Dv4FYc5Y.js` (pan a–d + q1–q7, clock/max/analyze xong ~09:28Z, volkey 8 run xong ~09:45Z, kfvol 4 run 09:46–09:48Z, postfix 8 run 10:05–10:07Z). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–297, phán (i)-282/(i)-283: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước.**

- **Tone** (`tone298-p4.py`, 09:21Z gate CLEAR rc=0; `pan298{a-d}-results.json` + `render298-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,047100 dB** (lần c, stereo-mp3-steps, pan −0,5, delta +0,047100) → **ĐẠT** (297: 0/56 max 0,048589 — chuỗi tone đề xuất **2→3**). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,062806 dB** (lần c, vid-mp4-steps-long, pan 0) → ĐẠT (297: 0,076592). **VID cửa sổ đầu: a −0,121, b +0,016, c −0,119, d −0,104 — 1/4 ĐẠT** (chuỗi vid-head GIỮ 0). SWEEP dropout thực [0,0,0,0]. Khớp P2 max298-results từng số.
- **Đồng hồ** (đọc đối chiếu `clock298-results.txt` của P2, P2 là thẩm quyền): **0/44 case ≥0,90×** (diff trung bình +0,053) → KHÔNG ĐẠT chuẩn (ii) đợt này; **trigger (f)-266 TIẾP TỤC kích hoạt** (0/44 ≤ 5/44; 297: 1/44, 296: 0/44).
- **Volkey** (`volkey298-p4.py`, 09:47Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1423 / 0,1505 / 0,1464 / 0,1338 / 0,1473 / 0,1419 / 0,1484 / 0,1521 dB → **8/8 ĐẠT, max 0,1521 dB** (run8) theo thước P4. P2 analyze báo max từng run tới ~0,163 — lệch thước render như trên; verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol298-p4.py`, 09:53Z gate CLEAR rc=0 sau cửa W1 #1; 4 run `kfvol298-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0299 / 0,0281 / 0,0274 / 0,0286 → **4/4 ≤ 0,0315, max 0,0299**; P2 analyze W1' v2 max 0,0229 / 0,0293 / 0,0271 / 0,0298 → **4/4 ≤ 0,0315, max 0,0298**. **Hai thước CÙNG ĐẠT đợt này** (chuỗi kfvol ≤0,0315 đề xuất **2→3**). W1-head v2 max (P4): run1 0,1573, run2 0,1107, run3 0,1273, run4 0,0272 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0600 / 0,0352 / 0,0666 / 0,0342.
- **Postfix:** 8 run JSON `measure298pf-ab-results-run{1-8}.json` (startedZ 10:05:39–10:07:20Z): run1–7 flat==nested md5 cả wav/mp4/s-variants; **run8 flat240.wav md5 `5fc2ecd2…` ≠ nested240.wav `9247185e…` và flat240.mp4 `af1e35a4…` ≠ nested240.mp4 `6318429b…`** (s-variants vẫn bằng). P4 không tự phán postfix — parent/T10 lấy verdict từ P2-298; P4 không đề xuất chuỗi postfix đợt này.

## §8. Push #12 — không đổi, chờ user

- Theo (c)-297: đợt 264–297 = 462 batch / 1.085 entry / 991 distinct / 980 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm AM). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND298_P4_LIMITS.md` (+ `.done`), `scripts/parity298-run.mjs`, `scripts/parity298-run-test.mjs`, `scripts/playfalse298-run.mjs`, `scripts/playfalse-trigger298.test.ts`.
- Kit `hidden_files/round298-p4/`: parity298-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 10 file snapshot AM/B; `scratch/` gồm gate298.sh, check-gate298.sh, markers298.txt, run-n2a298.sh, run-guard298.sh, means-298-p4.py + means298-p4-out.txt, tone/volkey/kfvol298-p4.py + out, wide-rederive-298.mjs + out, failstop298-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm AM BÁC theo preregister (pooled n=6 stab10 17,92 ≥ Q 15,62, stab9v 17,21, INVALID chính 1 trong trần) — trục kênh phụ median đóng ở dạng trọng số 1; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-298 stab10 17,25 TRONG dải, static 2,0369; đề xuất CỘNG → **tập rep B HỢP chính 28→29 run/18,55** (stab9v 17,94); FPS sạch đợt 298 0 run mới, script 30 run/0,59, HỢP 34 run ≈0,57.
3. N2a #99 HOLD UNMET 55/56 (cả 3 run + guards sau DECODE GO theo brief, watchdog không kích hoạt); không reboot trong đợt tới lúc viết; P4 0 F tự báo (gate 88 marker `|| exit 1` mọi lần ghi; 3 cửa W1 quan sát được, 0 ghi trong cửa, 2 lần BLOCKED chặn đúng).
4. Recon P2 bundle Dv4FYc5Y: **tone 0/56 max 0,047100 ĐẠT — chuỗi đề xuất 2→3**; VID 0/28 max 0,062806, **vid head 1/4 — chuỗi GIỮ 0**; **đồng hồ 0/44, trigger (f)-266 tiếp tục kích hoạt**; volkey 8/8 max 0,1521 (P4)/~0,163 (P2); **kfvol W1' hai thước cùng đạt 4/4 max 0,0299/0,0298 — chuỗi kfvol đề xuất 2→3**; postfix run1–7 flat==nested, run8 flat240 md5 khác nested — chờ verdict P2-298, P4 không đề xuất chuỗi.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-14T10:09:13Z, trước FREEZE): thân file trước dòng footer này 16352 B / md5 3398b391dac80e426589269144becc73 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
