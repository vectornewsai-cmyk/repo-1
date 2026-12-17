# PHASE9 ROUND304 P4 LIMITS — N2a #105 / PAIRS (arm AS BÁC, B-304 TRONG dải → đề xuất HỢP chính 31→32 run/18,55) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-304-P4-n`. Đợt 304 mở 02:35:51Z 15/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z.

Neo: aggregate 303 `docs/PHASE9_ROUND303_LIMITS.md` §14.2(a)(i)(j)(q) (P4-304: N2a #105 + PAIRS HỢP chính 31 run/18,56 + recon P2 tone/kfvol/postfix + watchdog N2a tránh attempt sát GO/W1; gate mọi marker `|| exit 1`) + mẫu `round303-p4/P4_LIMITS.md`. Boot đợt: uptime -s 00:12:28Z / `9657dc45-e658-4513-a30d-6e7c653c7850` (kiểm 02:36Z + 03:48Z cùng id, không reboot trong lúc P4 đo; khác boot b1fccf62 đợt 303 — reboot giữa hai đợt, parent phán). Bundle vẫn `index-Dv4FYc5Y.js` 1.863.604 B / md5 `42d07fbf` (kiểm 02:37Z + 03:48Z); cuối đợt `STABILIZE_CHAMF_AS` + `STABILIZE_COHER_AR` + `STABILIZE_MORPHGRAD_AQ` = false.

**Kết quả chính:** (1) N2a #105 = HOLD UNMET 55/56 cả 3 run chính thức, chỉ fail `N2a-pitch-artifact-440` như #70–#104; đo sau DECODE GO (03:13:11Z driver-304 P3) + gate sạch bền >180 s (run1 03:16:27Z), xong 03:26:50Z trước cửa W1 quan sát được (~03:48:5x–03:52:4xZ) — watchdog không kích hoạt, không attempt sát GO/W1. (2) **Arm AS (Q + chamfer distance-transform aux thr=40 cap=8 scale=4 w=1, P1 PREREG-304) BÁC theo preregister: pooled stab10 16,80 (n=6, sd 2,89, khoảng 12,56–21,46; rep1 18,18, rep2 15,43, lệch rep 2,76), stab9v 16,44, INVALID chính 0 — pooled ≥ Q 15,62 tới +1,18; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** Khớp P1-304 từng số. (3) **B-304 rep1 stab10 18,27 — TRONG dải rep B 16,69–19,46, static 2,0373 ĐẠT neo → đề xuất CỘNG: tập HỢP chính 31→32 run, n=96, stab10 pooled 18,55, stab9v 17,79** (parent quyết). FPS sạch: đợt 304 **2 run sạch mới** (AS rep1 off 7,13 không sạch; AS rep2 off 25,35 tỉ lệ 0,49 sạch; B off 36,96 tỉ lệ 0,47 sạch) → script P4 **36 run/0,57**, HỢP 41 run ≈0,55; verdict KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Dv4FYc5Y: **tone 0/56 vượt, max 0,052237 dB — ĐẠT, chuỗi tone đề xuất 8→9**; VID 0/28 max 0,060383 dB ĐẠT, **vid head 2/4** (a +0,023, b −0,014 đạt; c −0,149, d −0,174 vượt 0,05) — chuỗi vid-head GIỮ 0; **đồng hồ 1/44** → trigger (f)-266 TIẾP TỤC kích hoạt (≤5/44); volkey 8/8 max 0,1528 dB (thước P4); **kfvol thước P4 4/4 ≤0,0315 (max run3 0,0293) và thước P2 cũng 4/4 (max run2 0,0314) — chuỗi kfvol đề xuất 0→1, parent quyết**; postfix **md5 flat==nested khớp 8/8 cả wav/mp4/s-variants, nhưng run8 start_time=0 ở CẢ HAI phía** (run1–7: 0,978 cả hai) — bất thường start_time=0 tái phát dạng mới, **chuỗi postfix đề xuất GIỮ 0**. (5) **0 F tự báo đợt này**: mọi ghi gate 88 marker `|| exit 1`, trong cửa DECODE và W1 P4 chỉ poll đọc, watchdog N2a/guards không kích hoạt.

## §0. Kit + gate

- Kit `hidden_files/round304-p4/{scratch,snap-p1}` tạo 02:37:04Z khi gate CLEAR (kiểm inline 88 đường trước khi tạo kit); `gate304.sh` (88 đường marker DECODE/W1 × ACTIVE/MEASURING: /tmp, repo-1, repo-1/hidden_files, hidden_files gốc, round304-{t4,p3,p1,p2,t2,t56,t8,t9,p4}, stale round303 cùng lane — kiểm đếm 88 đường duy nhất, 36 round304 + 36 round303 + 16 gốc). Mọi ghi/chạy đo đều `bash gate304.sh || exit 1` trong cùng lệnh ghi; N2a + guards có watchdog poll marker 0,2 s trên cả 88 đường, kill process-group ngay nếu marker lên giữa run — watchdog KHÔNG kích hoạt đợt này. **Bài học F-299-P4-1 áp dụng: không attempt N2a sát GO — chờ gate sạch bền >180 s sau GO (GO 03:13:11Z theo driver-304.log P3, run1 bắt đầu 03:16:27Z); mọi số đo P4 xong 03:48:50Z (tsc) trước cửa W1 ~03:48:5xZ nên không có attempt nào sát W1; LIMITS này viết sau khi W1 đóng (~03:52:4xZ) + gate CLEAR.**
- Scripts tone/volkey/kfvol/clock 304 + repo parity/playfalse 304 ghi 02:37:04Z, trước marker DECODE (sed có kiểm soát từ 303; playfalse giữ nguyên DUR 300,64 + offset 29970/30040). Means-304 sửa tay 03:37:09Z (thêm H304/SNAP304/arm AS/RUNS AS rep1+rep2 + B-304 trong dải, clean304; py_compile OK, kiểm đếm phần tử clean list 33=33 trước khi chạy).
- Cửa DECODE-304 quan sát được (poll của P4 10–15 s): marker lên giữa 02:40:53–02:41:08Z (4 đường DECODE-MEASURING), driver-304 đặt marker 02:44:15Z, GO 03:13:11Z (driver-304.log; P3/T4 là thẩm quyền cửa). Trong cửa P4 chỉ poll đọc, 0 ghi, 0 process đo.
- Cửa W1 quan sát được: marker W1-ACTIVE lên giữa 03:48:50–03:48:53Z (5 đường), đóng giữa 03:52:37–03:52:47Z (poll 10 s). Trong cửa P4 chỉ poll đọc, 0 ghi. T4-304 là thẩm quyền yên #168/W1/suppressed.

## §1. N2a #105 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity304-run.mjs`, `scripts/parity304-run-test.mjs`, `scripts/playfalse304-run.mjs`, `scripts/playfalse-trigger304.test.ts` (sed có kiểm soát từ 303, offset playfalse giữ nguyên 29970/30040).
- Run1 03:16:27–03:19:51Z, run2 03:19:54–03:23:15Z, run3 03:23:18–03:26:50Z — cả 3 sau DECODE GO + gate sạch bền >180 s + trước W1, watchdog không kích hoạt, 0 attempt bị kill. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round304-p4/parity304-report-run{1,2,3}.json` (101.919 B mỗi file); md5 `73a074432300820957fa4487a22511a8` / `71981dbcbbe89d66d84a9ba2178cce44` / `d86150c1bfc0ccbea6d094de03ef118f`. N2a #105 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- parity-test **40 PASS** rc=0 (03:26:54–03:27:03Z); playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0 (03:27:03–03:27:19Z) — cả hai với watchdog kill process-group nếu marker lên (không kích hoạt). wide-rederive **20/20** chỉ từ file round206 (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–303, chạy 03:27:19–03:27:21Z. Fail-stop rc=3 đúng kỳ vọng marker giả (03:27:23Z, gate CLEAR).
- tsc (`apps/web`, `npx tsc --noEmit`) rc=0 lúc 03:48:15–03:48:50Z (gate CLEAR trong cùng lệnh, watchdog guard; log 0 lỗi type). Một lần gọi tsc sai thư mục gốc 03:48:10Z rc=1 (in help, không ghi file nguồn) — chạy lại đúng `apps/web` ngay sau, ghi rõ để không giấu.

## §3. Yên / W1-304

- P4 quan sát một cửa W1-ACTIVE ~03:48:5x–03:52:4xZ; 0 ghi trong cửa DECODE lẫn W1, mọi ghi ngoài cửa qua gate CLEAR 88 marker trong cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm AS / B HỢP / FPS / H1

### 4.1 Arm AS — BÁC theo preregister

- P1 PREREG-304 (viết trước browser run đầu, sau bench offline): AS ĐẠT bar nếu pooled ≤15 + INVALID chính ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID chính ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe AS rep1 (03:31:13Z, trước khi rep2 ghi đè headed-parity-runAS), AS rep2 (03:33:08Z) + B rep1 kèm seek B (03:36:55Z) vào `snap-p1/` (10 file gồm OLD cả ba, gate CLEAR từng lần copy), tính lại độc lập `means-304-p4.py` (chạy 03:37:12Z gate CLEAR rc=0) — khớp P1-304 từng số.
- **AS rep1 stab10 18,18** (stab15 15,64, stab21 15,47, stab9v 16,43, bal 14,93, none 20,74; INVALID chính 0 — 1 invalid ngoài slot chính theo P1; FPS off 7,13/stab10 5,49 — KHÔNG sạch). **AS rep2 stab10 15,43** (stab15 18,09, stab21 15,80, stab9v 16,44, bal 16,08, none 13,59; 0 INVALID; FPS off 25,35/stab10 12,50 — sạch tỉ lệ 0,49). Lệch rep **2,76**.
- **Pooled AS: stab10 16,80 (sd 2,89, khoảng 12,56–21,46, n=6), stab9v 16,44 (sd 2,76), bal 15,51.** AS−Q = +1,18 stab10 / +0,90 stab9v (so R 15,68 / S 16,10 / T 17,00 / U 16,71 / V 17,71 / W 16,31 / X 16,73 / Y 15,77 / Z 18,40 / AA 17,42 / AB 16,60 / AC 18,61 / AD 16,27 / AE 16,90 / AF 16,52 / AG 16,69 / AH 16,43 / AI 17,70 / AJ 17,04 / AK 17,13 / AL 16,55 / AM 17,92 / AN 16,52 / AO 16,87 / AP 17,42 / AQ 19,09 / AR 18,18 / AS 16,80); AS−B(script 32 run) = −1,75/−1,36. **Theo preregister: AS BÁC** (16,80 ≥ 15,62; INVALID chính 0 trong trần) — chamfer DT aux offline không chuyển thành MAE browser (đúng caveat tiền lệ AD–AR); trục chamfer distance-transform đóng ở dạng này. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v, cách bar 0,62.** Static AS rep1 2,0376 / rep2 2,0375 (OLD compare P1).

### 4.2 B-verify 304 + tập rep B HỢP chính

- B-verify 304 (main-only, mọi cờ arm false gồm CHAMF_AS=false): **stab10 18,27** (stab15 14,79, stab21 14,10, stab9v 15,72, bal 17,42, none 13,59; 0 INVALID; **off 36,96/stab10 17,28 sạch tỉ lệ 0,47**). Static B **2,0373** (neo 2,037±0,001 ĐẠT). Stab10 **TRONG dải rep B 16,69–19,46** — đủ điều kiện cộng theo tiêu chí trong-dải đã đăng ký (lần thứ ba liên tiếp trong dải sau B-302/B-303).
- **Đề xuất P4: CỘNG B-304 → tập HỢP chính 31→32 run, n=96, stab10 pooled 18,55, stab9v 17,79** (parent quyết; loại B-283/B-287/B-289/B-290/B-292/B-294/B-295/B-297/B-299/B-300/B-301 giữ nguyên). Means script đợt này gồm B-304 trong RUNS nên arm B script = đúng 32 run/18,55 (stab9v 17,79) — khớp đề xuất, không chênh.
- FPS sạch gộp: đợt 304 **2 run sạch mới** (AS rep2 0,49 + B 0,47; AS rep1 off <18) → means script P4 **36 run/0,57**; cộng S rep1 sạch 0,54 từ probe JSON 278 + B-294 sạch 0,56 + B-295 sạch 0,51 + B-297 sạch 0,13 + B-299 sạch 0,29 (loại khỏi RUNS) → **HỢP 41 run ≈ 0,55**; verdict KHÔNG ĐẠT 1,00× không đổi.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275–303: P1 đã đo trọn AS rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **P4 tự báo 0 F đợt này.** Mọi ghi đều `bash gate304.sh || exit 1` kiểm 88 đường marker (DECODE/W1 × ACTIVE/MEASURING: /tmp, hidden_files, repo-1, repo-1/hidden_files, round304-t4/p3/p1/p2/t2/t56/t8/t9/p4, stale round303 cùng lane) trong cùng lệnh. Kit/scripts ghi 02:37Z trước marker; trong cửa DECODE [~02:41Z, GO 03:13:11Z] và cửa W1 [~03:48:5xZ, ~03:52:4xZ] P4 chỉ poll đọc, không process đo nào sống. Sau GO chờ gate sạch bền >180 s mới chạy N2a (watchdog tránh attempt sát GO/W1 theo bàn giao (q)-303) — watchdog không kích hoạt lần nào; mọi đo xong trước W1. Mọi ghi (N2a 03:16–03:26Z, guards 03:26–03:27Z, tone/clock 03:27Z, snapshot AS/B 03:31–03:36Z, means 03:37Z, volkey 03:42Z, kfvol 03:44Z, postfix recon 03:48Z, tsc 03:48Z, LIMITS này sau W1 đóng) đều gate CLEAR trong cùng lệnh. Parent/P3/T4 scan là thẩm quyền đếm DECODE/W1.

## §7. Recon P2 — bundle Dv4FYc5Y (không đổi)

P2-304 đo trên bundle `index-Dv4FYc5Y.js` (pan a–d + q1–q7 03:13–03:24Z, volkey 8 run tới 03:41Z, kfvol 4 run 03:41–03:44Z, postfix 8 run 03:45–03:47Z). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2); lúc P4 recon xong P2_LIMITS chưa xuất hiện trên đĩa nên đối chiếu thước P2 qua file analyze của P2. **Thước render của P4 ghi rõ (tiền lệ lệch thước 278–303, phán (i)-282/(i)-283: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict): volkey/kfvol P4 tính RMS trực tiếp từ WAV render thô theo cửa sổ, P2 analyze dùng measure làm tròn/nội suy lưới ct 10 ms (v2) — lệch ~0,005–0,011 dB mỗi run là lệch thước, không phải lệch dữ kiện.**

- **Tone** (`tone304-p4.py`, 03:27Z gate CLEAR rc=0; `pan304{a-d}-results.json` + `render304-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,052237 dB** (lần d, stereo-wav-steps, pan −0,5, delta +0,052237) → **ĐẠT** (303: 0/56 max 0,047127 — chuỗi tone đề xuất **8→9**). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,060383 dB** (lần d, vid-mp4-steps-long, pan 0) → ĐẠT (303: 0,074327). **VID cửa sổ đầu: a +0,023, b −0,014, c −0,149, d −0,174 — 2/4 ĐẠT** (chuỗi vid-head GIỮ 0). SWEEP dropout thực [0,0,0,0].
- **Đồng hồ** (`clock304-p4.py`, đếm lại độc lập từ pan304{a-d,q1-q7}): **1/44 case ≥0,90×** (diff trung bình +0,045, min −0,036, max +0,136; chỉ pass a stereo-wav 1/4) → KHÔNG ĐẠT chuẩn (ii) đợt này; **trigger (f)-266 TIẾP TỤC kích hoạt** (1/44 ≤ 5/44; 303: 1/44, 302: 4/44).
- **Volkey** (`volkey304-p4.py`, 03:42Z gate CLEAR rc=0; 8 preview JSON + render WAV): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1302 / 0,1306 / 0,1393 / 0,1432 / 0,1284 / 0,1450 / 0,1498 / 0,1528 dB → **8/8 ĐẠT, max 0,1528 dB** (run8) theo thước P4. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol304-p4.py`, 03:44Z gate CLEAR rc=0; 4 run `kfvol304-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v2 max từng run theo thước P4 = 0,0271 / 0,0286 / 0,0293 / 0,0284 → **4/4 ≤ 0,0315**. Thước P2 analyze W1' v2 max = 0,0292 / 0,0314 / 0,0269 / 0,0218 → cũng 4/4. Hai thước cùng verdict đạt: **chuỗi kfvol ≤0,0315 đề xuất 0→1, parent quyết**. W1-head v2 max (P4): run1 0,0272, run2 0,0117, run3 0,1545, run4 0,0492 — không spike ≥0,4. MAX 5 cửa sổ v1: 0,0352 / 0,0333 / 0,0802 / 0,0339.
- **Postfix:** 8 run JSON `round304-p2-postfix/measure304pf-ab-results-run{1-8}.json` (startedZ 03:45:12–03:47:40Z): **md5 flat==nested khớp 8/8** cả wav/mp4/s-variants; **start_time run1–7 = 0,978 cả hai phía, run8 = 0 ở CẢ flat lẫn nested** (flat240.wav=nested240.wav `5fc2ecd2…`, flat240.mp4=nested240.mp4 `af1e35a4…` — cùng hash từng là phía bẩn nested run7 đợt 303). Bất thường start_time=0 **tái phát dạng cả-hai-phía** — không gọi 8/8 sạch tuyệt đối; verdict/chuỗi postfix (đề xuất GIỮ 0) thuộc P2-304/parent.

## §8. Push #12 — không đổi, chờ user

- Theo (c)-303: đợt 264–303 = 546 batch / 1.277 entry / 1.139 distinct / 1.128 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm AS). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND304_P4_LIMITS.md` (+ `.done`), `scripts/parity304-run.mjs`, `scripts/parity304-run-test.mjs`, `scripts/playfalse304-run.mjs`, `scripts/playfalse-trigger304.test.ts`. Bản LIMITS nộp chính tại `hidden_files/round304-p4/P4_LIMITS.md` (+ `.done`) theo brief, trùng nội dung bản repo.
- Kit `hidden_files/round304-p4/`: parity304-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 10 file snapshot AS/B; `scratch/` gồm gate304.sh, check-gate304.sh, run-n2a304.sh, run-guard304.sh, means-304-p4.py + means304-p4-out.txt, tone/volkey/kfvol/clock304-p4.py + out, postfix304-p4-out.txt, wide-rederive-304.mjs + out, failstop304-test.sh + log, log N2a/guards/tsc.

## §10. Đề xuất cho parent / T10

1. Arm AS BÁC theo preregister (pooled n=6 stab10 16,80 ≥ Q 15,62, stab9v 16,44, INVALID chính 0) — trục chamfer distance-transform aux đóng ở dạng này; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục (quyết định parent; mọi cờ hiện false).
2. B-304 stab10 18,27 TRONG dải, static 2,0373; đề xuất CỘNG → **tập rep B HỢP chính 31→32 run/18,55** (stab9v 17,79, n=96); FPS sạch đợt 304 thêm 2 run, script P4 36 run/0,57, HỢP 41 run ≈0,55.
3. N2a #105 HOLD UNMET 55/56 (3 run chính thức sau DECODE GO + gate sạch bền >180 s + trước W1, watchdog không kích hoạt, 0 attempt sát GO/W1); boot đợt 9657dc45 (00:12:28Z) khác boot 303 — parent phán reboot; P4 tự báo 0 F, gate 88 marker `|| exit 1` mọi lần ghi, 0 ghi trong DECODE lẫn W1.
4. Recon P2 bundle Dv4FYc5Y: **tone 0/56 max 0,052237 ĐẠT — chuỗi đề xuất 8→9**; VID 0/28 max 0,060383, **vid head 2/4 — chuỗi GIỮ 0**; **đồng hồ 1/44, trigger (f)-266 tiếp tục kích hoạt**; volkey 8/8 max 0,1528 (P4); **kfvol cả hai thước 4/4 ≤0,0315 (P4 max 0,0293, P2 max 0,0314) — chuỗi kfvol đề xuất 0→1**; postfix **md5 khớp 8/8 nhưng run8 start_time=0 cả hai phía — chuỗi đề xuất GIỮ 0**.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-15T03:53:27Z, trước FREEZE): thân file trước dòng footer này 17030 B / md5 00e075fb8d3385f879700d0ee4c20192 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
