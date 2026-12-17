# PHASE9 ROUND303 P4 LIMITS — N2a #104 / PAIRS (arm AR BÁC, B-303 TRONG dải → đề xuất HỢP chính 30→31 run/18,56) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-303-P4-n`. Đợt 303 mở 23:35:51Z 14/12/2026 (06:35:51 +07 15/12); FREEZE 01:35Z; hạn cứng 02:35Z.

Neo: aggregate 302 `docs/PHASE9_ROUND302_LIMITS.md` §14.2(j)(q) (P4-303: N2a #104 + PAIRS HỢP chính 30 run/18,55 + recon P2 độc lập tone/vid/kfvol/postfix/đồng hồ + FPS pooled; watchdog N2a tránh attempt sát GO/W1; gate mọi marker `|| exit 1`) + mẫu `round302-p4/P4_LIMITS.md`. Boot mở đợt 23:28:55Z / `b1fccf62-1889-4fd0-983e-2637c601f4b3` (kiểm trực tiếp 23:36:40Z — boot mới sau #312 `22cd3e57`, parent đánh số/phán reboot); không reboot trong lúc P4 đo (boot kiểm lại cuối đợt cùng id). Bundle vẫn `index-Dv4FYc5Y.js` 1.863.604 B / md5 `42d07fbf` (kiểm 23:37Z + 01:12Z); cuối đợt `STABILIZE_COHER_AR` + `STABILIZE_MORPHGRAD_AQ` = false.

**Kết quả chính:** (1) N2a #104 = HOLD UNMET 55/56 cả 3 run chính thức, chỉ fail `N2a-pitch-artifact-440` như #70–#103; đo sau DECODE GO (00:33:36Z driver-303 P3) + gate sạch bền >180 s (run1 00:36:53Z), trước mọi cửa W1 quan sát được — watchdog không kích hoạt, không attempt sát GO/W1. (2) **Arm AR (Q + structure-tensor coherence aux r=2 scale=32 w=1, P1 PREREG-303) BÁC theo preregister: pooled stab10 18,18 (n=5, sd 0,84, khoảng 17,39–19,58; rep1 18,93 n=2, rep2 17,69, lệch rep 1,24), stab9v 17,56, INVALID chính 1 (rep1 stab10-t1) — pooled ≥ Q 15,62 tới +2,56; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** (3) **B-303 rep1 stab10 18,97 — TRONG dải rep B 16,69–19,46, static 2,0369 ĐẠT neo → đề xuất CỘNG: tập HỢP chính 30→31 run, n=93, stab10 pooled 18,56, stab9v 17,86** (parent quyết; brief neo HỢP 30 run/18,55 là trước khi biết B-303 trong dải). FPS sạch: đợt 303 **0 run sạch mới** (AR rep1 off 5,44 theo P1, AR rep2 off 10,77 tỉ lệ 0,48, B off 9,46 tỉ lệ 0,53 — đều <18) → script P4 giữ 34 run/0,58, HỢP 39 run ≈0,55; verdict KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Dv4FYc5Y: **tone 0/56 vượt, max 0,047127 dB — ĐẠT, chuỗi tone đề xuất 7→8**; VID 0/28 max 0,074327 dB ĐẠT, **vid head 2/4** (a −0,005, b −0,010 đạt; c −0,051, d −0,225 vượt 0,05) — chuỗi vid-head GIỮ 0; **đồng hồ 1/44** → trigger (f)-266 TIẾP TỤC kích hoạt (≤5/44); volkey 8/8 max 0,1473 dB (thước P4); **kfvol thước P4 run2 0,0320 VƯỢT ngưỡng 0,0315 (3/4 đạt) — chuỗi kfvol đề xuất GIỮ 0 theo thước chặt hơn (phán (i)-282/(i)-283), parent quyết**; postfix **7/8 sạch, run7 tái phát start_time=0 phía nested** (md5 flat≠nested wav/mp4, s-variants khớp) — chuỗi postfix đề xuất GIỮ 0. (5) **0 F tự báo đợt này**: mọi ghi gate 88 marker `|| exit 1`, trong cửa DECODE P4 chỉ poll đọc, watchdog N2a/guards không kích hoạt.

## §0. Kit + gate

- Kit `hidden_files/round303-p4/{scratch,snap-p1}` tạo 23:37:10Z khi gate CLEAR (kiểm inline 88 đường trước khi tạo kit); `gate303.sh` (88 đường marker DECODE/W1 × ACTIVE/MEASURING: /tmp, repo-1, repo-1/hidden_files, hidden_files gốc, round303-{t4,p3,p1,p2,t2,t56,t8,t9,p4}, stale round302 cùng lane). Mọi ghi/chạy đo đều `bash gate303.sh || exit 1` trong cùng lệnh ghi; N2a + guards có watchdog poll marker 0,2 s trên cả 88 đường, kill process-group ngay nếu marker lên giữa run — watchdog KHÔNG kích hoạt đợt này. **Bài học F-299-P4-1 áp dụng: không attempt N2a sát GO — chờ gate sạch bền >180 s sau GO (GO 00:33:36Z theo driver-303.log P3, run1 bắt đầu 00:36:53Z); tới lúc viết LIMITS này chưa quan sát cửa W1 nào, mọi số đo P4 xong trước đó nên không có attempt nào sát W1.**
- Scripts tone/volkey/kfvol/clock 303 + repo parity/playfalse 303 ghi 23:37:15–23:37:22Z, trước marker DECODE (sed có kiểm soát từ 302; playfalse giữ nguyên DUR 300,64 + offset 29970/30040). Means-303 sửa tay 00:49–01:05Z (thêm H303/SNAP303/arm AR/RUNS AR rep1+rep2 + B-303 trong dải, clean303; py_compile OK, tự bắt lệch số phần tử clean list trước khi chạy).
- Cửa DECODE-303 quan sát được (poll của P4 15 s, /tmp/DECODE-MEASURING): smoke 23:41:24–23:41:40Z; marker 00:02:41–00:05:41Z (T4 poll ghi cửa mở giữa 00:02:20–00:03:12Z, đóng giữa 00:33:23–00:34:08Z — P3/T4 là thẩm quyền cửa); driver-303 đặt marker birth 00:05:41,488Z, GO 00:33:36Z (driver-303.log). Trong mọi cửa P4 chỉ poll đọc, 0 ghi, 0 process đo.
- Cửa W1: chưa quan sát marker W1-ACTIVE nào tới lúc viết (poll liên tục từ mở đợt); T4-303 là thẩm quyền yên #167/W1/suppressed.

## §1. N2a #104 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity303-run.mjs`, `scripts/parity303-run-test.mjs`, `scripts/playfalse303-run.mjs`, `scripts/playfalse-trigger303.test.ts` (sed có kiểm soát từ 302, offset playfalse giữ nguyên 29970/30040).
- Run1 00:36:53–00:40:25Z, run2 00:40:32–00:44:44Z, run3 00:44:52–00:48:36Z — cả 3 sau DECODE GO + gate sạch bền >180 s + trước W1, watchdog không kích hoạt, 0 attempt bị kill. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round303-p4/parity303-report-run{1,2,3}.json` (101.919 / 101.921 / 101.919 B); md5 `2bca6ae6c7686f2f4c370755f67b453d` / `e1c60e738b92e9db035dcb228ad8edd3` / `ca33d3fe7e3b311b8abc1bf2ecb09ed5`. N2a #104 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0 (00:48:42–00:48:55Z); playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0 (00:48:59–00:49:16Z) — cả hai với watchdog kill process-group nếu marker lên (không kích hoạt). wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–302, chạy 00:49:17Z. Fail-stop rc=3 đúng kỳ vọng marker giả (00:49:23Z, gate CLEAR).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 lúc 01:11:44–01:12:17Z (gate CLEAR trong cùng lệnh, watchdog guard; log 0 lỗi type).

## §3. Yên / W1-303

- P4 không quan sát cửa W1-ACTIVE nào tới lúc viết LIMITS; 0 ghi trong mọi cửa DECODE, mọi ghi ngoài cửa qua gate CLEAR 88 marker trong cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm AR / B HỢP / FPS / H1

### 4.1 Arm AR — BÁC theo preregister

- P1 PREREG-303 (viết trước browser run đầu, sau bench offline): AR ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe AR rep1 (headed-parity-runAR-retry1), AR rep2 (headed-parity-runAR) + B rep1 (headed-parity-runB) vào `snap-p1/` (9 file gồm OLD cả ba + seek B, 01:01–01:05Z gate CLEAR), tính lại độc lập `means-303-p4.py` (chạy 01:05:25Z + 01:05:54Z gate CLEAR rc=0) — khớp P1-303 từng số.
- **AR rep1 stab10 18,93** (n=2, stab10-t1 INVALID; stab15 17,16, stab21 17,93, stab9v 18,01, bal 15,45, none 1,87; FPS off 5,44 theo P1 — KHÔNG sạch). **AR rep2 stab10 17,69** (stab15 16,95, stab21 17,16, stab9v 17,27, bal 16,76, none 13,59; 0 INVALID; FPS off 10,77/stab10 5,14 — KHÔNG sạch tỉ lệ 0,48). Lệch rep **1,24**.
- **Pooled AR: stab10 18,18 (sd 0,84, khoảng 17,39–19,58, n=5), stab9v 17,56 (sd 1,71), bal 16,11.** AR−Q = +2,56 stab10 / +2,02 stab9v (so R 15,68 / S 16,10 / T 17,00 / U 16,71 / V 17,71 / W 16,31 / X 16,73 / Y 15,77 / Z 18,40 / AA 17,42 / AB 16,60 / AC 18,61 / AD 16,27 / AE 16,90 / AF 16,52 / AG 16,69 / AH 16,43 / AI 17,70 / AJ 17,04 / AK 17,13 / AL 16,55 / AM 17,92 / AN 16,52 / AO 16,87 / AP 17,42 / AQ 19,09 / AR 18,18); AR−B(script 31 run) = −0,38/−0,30. **Theo preregister: AR BÁC** (18,18 ≥ 15,62; INVALID chính 1 trong trần) — coherence aux r2/s32/w1 offline không chuyển thành MAE browser (đúng caveat tiền lệ AD–AQ); trục structure-tensor coherence đóng ở dạng này. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Static AR rep1 2,0374 / rep2 2,0368 (OLD compare P1).

### 4.2 B-verify 303 + tập rep B HỢP chính

- B-verify 303 (main-only, mọi cờ arm false gồm COHER_AR=false): **stab10 18,97** (stab15 17,79, stab21 14,88, stab9v 17,21, bal 17,75, none 13,59; 0 INVALID; **off 9,46/stab10 5,02 KHÔNG sạch tỉ lệ 0,53**). Static B **2,0369** (neo 2,037±0,001 ĐẠT). Stab10 **TRONG dải rep B 16,69–19,46** — đủ điều kiện cộng theo tiêu chí trong-dải đã đăng ký (lần thứ hai liên tiếp trong dải sau B-302).
- **Đề xuất P4: CỘNG B-303 → tập HỢP chính 30→31 run, n=93, stab10 pooled 18,56, stab9v 17,86** (parent quyết; loại B-283/B-287/B-289/B-290/B-292/B-294/B-295/B-297/B-299/B-300/B-301 giữ nguyên). Means script đợt này gồm B-303 trong RUNS nên arm B script = đúng 31 run/18,56 (stab9v 17,86) — khớp đề xuất, không chênh. Brief neo "HỢP chính 30 run/18,55" là neo trước đo.
- FPS sạch gộp: đợt 303 **0 run sạch mới** (AR rep1/rep2 + B đều off <18) → means script P4 giữ **34 run/0,58**; cộng S rep1 sạch 0,54 từ probe JSON 278 + B-294 sạch 0,56 + B-295 sạch 0,51 + B-297 sạch 0,13 + B-299 sạch 0,29 (loại khỏi RUNS) → **HỢP 39 run ≈ 0,55** không đổi; verdict KHÔNG ĐẠT 1,00× không đổi.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–302: P1 đã đo trọn AR rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **P4 tự báo 0 F đợt này.** Mọi ghi đều `bash gate303.sh || exit 1` kiểm 88 đường marker (DECODE/W1 × ACTIVE/MEASURING: /tmp, hidden_files, repo-1, repo-1/hidden_files, round303-t4/p3/p1/p2/t2/t56/t8/t9/p4, stale round302 cùng lane) trong cùng lệnh. Kit/scripts ghi 23:37Z trước marker; trong cửa DECODE smoke [23:41:24Z, 23:41:40Z] và cửa chính [00:02:41Z, GO 00:33:36Z] P4 chỉ poll đọc, không process đo nào sống. Sau GO chờ gate sạch bền >180 s mới chạy N2a (watchdog tránh attempt sát GO/W1 theo bàn giao (q)-302) — watchdog không kích hoạt lần nào; chưa quan sát cửa W1 nào tới lúc viết. Mọi ghi (N2a 00:36–00:48Z, guards 00:48–00:49Z, tone/clock 00:49Z, means 00:49–01:05Z, snapshot AR/B 01:01–01:05Z, volkey 01:05Z, kfvol 01:07Z, postfix recon 01:11Z, tsc 01:11Z, LIMITS này) đều gate CLEAR trong cùng lệnh. Parent/P3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle Dv4FYc5Y (không đổi)

P2-303 đo trên bundle `index-Dv4FYc5Y.js` (pan a–d + q1–q7 00:34–00:45Z, volkey 8 run tới 01:04Z, kfvol 4 run 01:04–01:06Z, postfix 8 run 01:08–01:10Z). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–302, phán (i)-282/(i)-283: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện; verdict xét theo cả hai thước khi P2 analyze có trên đĩa (lúc P4 recon, file analyze P2 chưa xuất hiện — số P4 dưới đây là thước P4, parent đối chiếu thước P2).**

- **Tone** (`tone303-p4.py`, 00:49Z gate CLEAR rc=0; `pan303{a-d}-results.json` + `render303-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,047127 dB** (lần a, stereo-wav-steps, pan −0,5, delta +0,047127) → **ĐẠT** (302: 0/56 max 0,049290 — chuỗi tone đề xuất **7→8**). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,074327 dB** (lần c, vid-mp4-steps-long, pan 0,5) → ĐẠT (302: 0,062606). **VID cửa sổ đầu: a −0,005, b −0,010, c −0,051, d −0,225 — 2/4 ĐẠT** (chuỗi vid-head GIỮ 0). SWEEP dropout thực [0,0,0,0].
- **Đồng hồ** (`clock303-p4.py`, đếm lại độc lập từ pan303{a-d,q1-q7}): **1/44 case ≥0,90×** (diff trung bình +0,048, min −0,019, max +0,103; chỉ pass a vid 1/4) → KHÔNG ĐẠT chuẩn (ii) đợt này; **trigger (f)-266 TIẾP TỤC kích hoạt** (1/44 ≤ 5/44; 302: 4/44, 301: 5/44).
- **Volkey** (`volkey303-p4.py`, 01:05Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1376 / 0,1312 / 0,1159 / 0,1379 / 0,1153 / 0,1404 / 0,1455 / 0,1473 dB → **8/8 ĐẠT, max 0,1473 dB** (run8) theo thước P4. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol303-p4.py`, 01:07Z gate CLEAR rc=0; 4 run `kfvol303-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0254 / **0,0320** / 0,0272 / 0,0279 → **3/4 ≤ 0,0315, run2 VƯỢT**. Theo phán (i)-282/(i)-283 chuỗi đếm theo thước chặt hơn: **chuỗi kfvol ≤0,0315 đề xuất GIỮ 0, parent quyết** (dù thước P2 đạt hay vượt, chuỗi vẫn GIỮ 0 vì thước P4 đã vượt). W1-head v2 max (P4): run1 0,0968, run2 0,0653, run3 0,0641, run4 0,1547 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0437 / 0,0331 / 0,0339 / 0,0676.
- **Postfix:** 8 run JSON `round303-p2-postfix/measure303pf-ab-results-run{1-8}.json` (startedZ 01:08:52–01:10:37Z): **7/8 sạch** flat==nested md5 cả wav/mp4/s-variants + start_time 0,978 cả hai; **run7 bẩn phía nested** (nested240.wav `5fc2ecd2…` ≠ flat `9247185e…`, nested240.mp4 `af1e35a4…` ≠ flat `6318429b…`, start_time flat=0,978 / nested=0); s-variants khớp cả 8 run. Bất thường start_time=0 **tái phát** sau đợt 302 bẩn 7/8 — verdict/chuỗi postfix (đề xuất GIỮ 0) thuộc P2-303/parent.

## §8. Push #12 — không đổi, chờ user

- Theo (c)-302: đợt 264–302 = 532 batch / 1.245 entry / 1.117 distinct / 1.106 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm AR). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND303_P4_LIMITS.md` (+ `.done`), `scripts/parity303-run.mjs`, `scripts/parity303-run-test.mjs`, `scripts/playfalse303-run.mjs`, `scripts/playfalse-trigger303.test.ts`. Bản LIMITS nộp chính tại `hidden_files/round303-p4/P4_LIMITS.md` (+ `.done`) theo brief, trùng nội dung bản repo.
- Kit `hidden_files/round303-p4/`: parity303-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 9 file snapshot AR/B; `scratch/` gồm gate303.sh, check-gate303.sh, run-n2a303.sh, run-guard303.sh, means-303-p4.py + means303-p4-out.txt, tone/volkey/kfvol/clock303-p4.py + out, postfix303-p4-out.txt, wide-rederive-303.mjs + out, failstop303-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm AR BÁC theo preregister (pooled n=5 stab10 18,18 ≥ Q 15,62, stab9v 17,56, INVALID chính 1) — trục structure-tensor coherence aux đóng ở dạng này; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-303 stab10 18,97 TRONG dải, static 2,0369; đề xuất CỘNG → **tập rep B HỢP chính 30→31 run/18,56** (stab9v 17,86, n=93); FPS sạch đợt 303 0 run mới, script P4 giữ 34 run/0,58, HỢP 39 run ≈0,55.
3. N2a #104 HOLD UNMET 55/56 (3 run chính thức sau DECODE GO + gate sạch bền >180 s + trước W1, watchdog không kích hoạt, 0 attempt sát GO/W1); boot mở đợt b1fccf62 sau #312 parent phán; P4 tự báo 0 F, gate 88 marker `|| exit 1` mọi lần ghi.
4. Recon P2 bundle Dv4FYc5Y: **tone 0/56 max 0,047127 ĐẠT — chuỗi đề xuất 7→8**; VID 0/28 max 0,074327, **vid head 2/4 — chuỗi GIỮ 0**; **đồng hồ 1/44, trigger (f)-266 tiếp tục kích hoạt**; volkey 8/8 max 0,1473 (P4); **kfvol thước P4 run2 0,0320 vượt 0,0315 — chuỗi kfvol đề xuất GIỮ 0 theo thước chặt hơn**; postfix **7/8 sạch, run7 start_time=0 tái phát — chuỗi đề xuất GIỮ 0**.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-15T01:19:01Z, trước FREEZE): thân file trước dòng footer này 16906 B / md5 689aa49b7cd70e6aeac07f04e44ac05f — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
