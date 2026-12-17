# PHASE9 ROUND274 P4 LIMITS — N2a #75 / PAIRS / headed-parity / DECODE-đối-chiếu / recon

Tất cả giờ trong file này là UTC, trừ khi ghi rõ +07. Số đo thật, có nguồn; F tự báo dạng `F-274-P4-n`. Đợt 274 mở 05:35:51Z 11/12/2026; FREEZE ~07:35:51Z; hạn cứng 08:35:51Z.

Neo: aggregate đợt 273 `docs/PHASE9_ROUND273_LIMITS.md` (91.204 B, md5 `2785ec8d`, §14.2 parent, ĐỢT SẠCH #51; (q) parent-273 = 79). Boot hiện tại #260 (btime 05:07:41Z, reboot #79, boot_id `f4abdf9b…`); không reboot nào trong đợt 274 tính tới lúc viết (~07:16Z). Bundle đang chạy `index-DA3R7cKv.js` (1.861.794 B, md5 `2ae285d9c9916a07b478cbd5914fb3ab`) — cùng bundle object-fit-fix của 272/273, chưa đổi.

**Kết quả chính của lane:** (1) N2a #75 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#74. (2) Lệch FPS sạch gộp 273 ĐÃ XÁC ĐỊNH: 2 run chênh là **271-B rep1/rep2** — P4-273 thiếu 2 run này trong script; số đúng là **8 run, mean 0,64** (P1 đúng, P4-273 ghi 6 run/0,67 là sai). (3) Đề xuất tập rep B chuẩn = **HỢP (union) mọi run B đã đo** (13 run, n=39, stab10 pooled **18,45**); mỗi đợt chỉ THÊM rep B của đợt đó, không loại run nào. (4) **Arm P của P1 chưa có số đo đợt này** — P1-274 đình trệ: patch chưa áp (`STABILIZE_SUBPX_P` đếm = 0 trong `stabilizePreview.ts` lúc 07:16Z), không rep headed nào, không file P1 mới từ 06:27Z; H1 vẫn mở, arm tốt nhất vẫn O (16,57). (5) DECODE đối chiếu: hợp 3 scan (P3/P4/T4) = **50 file unique, 3 scan khớp tập file** (P3-only/T4-only/P4-only đều 0); P4 đề xuất **DECODE 294 → 299 (5 F)**, khớp đề xuất độc lập của P3 — gồm **F-274-P4-1 tự báo** (P4 ghi `means-274-p4.py` trong S1a không gate-check trước). (6) Recon P2 trên dữ kiện tươi (bundle DA3R7cKv): tone 0/56 max **0,048203 dB**, VID 0/28 max 0,054342 dB, vid cửa sổ đầu 4/4 đạt; volkey 8/8 max 0,1632 dB; kfvol W1' 4/4 ≤ 0,0315 (max 0,0287 dB); đồng hồ P2 chưa có kết quả lúc P4 đóng (P2 là thẩm quyền đồng hồ — luật trigger ≤5/44, đính chính (p)(3)-273 đã ghi nhận).

## §0. Kit + gate

- Kit `hidden_files/round274-p4/{scratch,snap-p1}`; `check-gate274.sh`/`gate274.sh` (sed từ 273, kiểm 4 đường DECODE + 3 đường W1); gate CLEAN lần đầu 05:40:57Z.
- Gate-check trước mỗi lần ghi/chạy đo trong lane, TRỪ một lần tự vi phạm ghi ở §6 (F-274-P4-1): lần check cuối trước marker là 05:52:19Z CLEAN (23 s trước marker), rồi P4 ghi file lúc 05:54:03Z trong S1a mà không check lại.
- Cửa DECODE-274 (xác định từ log P3 + stat marker trực tiếp, S1 theo MARKER theo quyết parent §14.2-273 (n)): marker birth 05:52:42Z (cả 2 đường HF + repo-1); smoke JSON 05:54:47Z; driver bắt đầu 05:56:13Z; **GO thật 06:27:08Z**. S1 [05:52:42, 05:56:13); S1a [05:52:42, 05:54:47); G1 [05:54:47, 05:56:13); D1 [05:56:13, 06:27:08). Không GO-giả (marker không tắt giữa chừng). Driver 5/5 OK att1; GO xác nhận marker vắng 06:28:46Z + 06:30:15Z.
- W1-274: W1-ACTIVE lên 06:28:40Z; poller T4 thoát ~06:41:38Z; gate CLEAN lại 06:41:44Z (xem §3).

## §1. N2a #75 — HOLD UNMET 55/56

- Scripts mới trong repo (sed từ 273, gate CLEAN 05:43:18Z, syntax OK): `scripts/parity274-run.mjs`, `scripts/parity274-run-test.mjs`, `scripts/playfalse274-run.mjs`, `scripts/playfalse-trigger274.test.ts`.
- 3 run (+ 3 run lại để chụp report từng run vì harness ghi đè 1 file `parity209-report.json`): tất cả **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`** (worst_err_st 0,398; worst_AM_depth 0,534 — giống hệt #70–#74), rc=1 đúng kỳ vọng.
- Reports `round274-p4/parity274-report-run{1,2,3}.json`, mỗi file 101.919 B; md5 run1 `08835f41a899fb36988ac96e70b55aa2`, run2 `004722cb1fee91ac759423f097e7bb1a`, run3 `5fbf184128d89220fa40f1b4a052013b`; generatedAt 05:47:56/05:49:11/05:50:16Z; 3 report chỉ khác generatedAt + giá trị timing ffmpeg trong notes. N2a #75 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- tsc rc=0 từ `apps/web`, log 0 B (gate 05:50:49Z).
- parity-test **40 PASS** (05:51:44Z).
- playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ (05:51:59Z).
- fail-stop rc=3 đúng kỳ vọng với marker giả (05:52:13Z).
- wide-rederive **20/20** nhưng chỉ từ file round206 `chrome-2026-11-28T11-49-11-642Z.json` (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–273: chỉ chứng minh script chạy được, không phải số đo tươi.

## §3. Yên #138 / W1-274 — 0 lượt hợp lệ

- W1-ACTIVE lên 06:28:40Z; 3 attempt đều KHÔNG hợp lệ: tickCost median att1 70,0 ms, att2 71,0 ms, att3 73,0 ms (đều > 60, cổng F-146-T4-1); poller T4 thoát ~06:41:38Z "DA HET 3 ATTEMPT/DT, khong co luot hop le". **Yên #138 = 0 lượt hợp lệ** (T4 phán FINAL).
- T9: 18 poll bị chặn trong W1 (GATE-SUPPRESSED lần 6, tổng suppressed 135), 0 spike trong W1. Sampler v2 CHẠY (`SAMPLER274-ON` tạo 06:10:52Z, chuỗi ON 7→8 theo P3; early-rate 10/19 = 52,6%).

## §4. PAIRS / pooled B / FPS / arm P / H1

### 4.1 Lệch FPS sạch gộp 273 — ĐÃ XÁC ĐỊNH 2 run chênh

- 2 run chênh giữa P1 (8 run/0,64) và P4-273 (6 run/0,67) là **271-B rep1 (off 26,57, stab 16,03, tỉ lệ 0,60) và 271-B rep2 (off 36,93, stab 18,57, tỉ lệ 0,50)** — kiểm trực tiếp dòng PASS trong `round271-p1/run-B-rep1.log` (16:23:35Z 10/12) và `run-B-rep2.log` (16:26:57Z). Nguyên nhân: `means-273-p4.py` RUNS thiếu `("271","B",1/2)`; comment ghi "B KHÔNG CÓ cùng đợt" — SAI, P1-271 có chạy B-verify rep1/rep2.
- Số đúng: pooled FPS sạch 261–273 = **8 run, mean 0,64** (từng run: 0,85; 1,01; 0,60; 0,50; 0,67; 0,66; 0,39; 0,41). P1 đúng; P4-273 ghi 6 run/0,67 là sai (thiếu 2 run B-271). Script đợt này đã sửa (`scratch/means-274-p4.py`, thêm `("271","B",1/2)`).

### 4.2 Tập rep B chuẩn — đề xuất HỢP (union)

- 9 run B chung P1/P4 khớp từng số: 261-B3 18,05; 262-B4 16,77; 268-B1/2 19,72/19,30; 269-B1/2 18,95/18,66; 272-B1/2 17,66/16,69; 273-B1 16,76. Khác nhau duy nhất: P4 gồm 270-B1/2 (18,88/19,55), P1 gồm 271-B1/2 (19,34/19,46) — pooled B vì thế lệch 18,27 (P4) vs 18,31 (P1) ở 273.
- **Đề xuất: tập rep chuẩn = HỢP mọi run B đã đo — không loại run B nào; mỗi đợt chỉ THÊM B rep của đợt đó.** Union hiện tại 13 run, n=39, **stab10 pooled 18,4453** (sd 3,25, khoảng 12,20–25,26), stab9v 18,52, bal 18,98, none 8,76 — đo bằng `means-274-p4.py` chạy 06:41:52Z (gate CLEAN, rc=0, 42 run), không tính tay. 271-B rep1 stab10 19,34 (validity 15/15, settle 6 exact/9 stable, overshoot 0,084); rep2 19,46 (15/15, 6/9, 0,076) — khớp số P1 từng số.

### 4.3 Arm P của P1 — chưa có số đo (P1 đình trệ)

- Arm P theo `round274-p1/apply-patch274.py` (đọc 06:16:43Z): **P = K + tinh chỉnh sub-pixel parabolic**, cờ `STABILIZE_SUBPX_P` trong `stabilizePreview.ts`; bench offline `bench-274-p` (149 cặp gap 1–7): base meanEuclid 0,374 px → subpx 0,118 px (−68%, max 0,71→0,19), chi phí median 1,3 ms/call = base. Manifest probe có `subpxP`, env `P1_274_SUBPX_P`.
- **P1-274 đình trệ tính tới 07:16Z:** `STABILIZE_SUBPX_P` trong `stabilizePreview.ts` đếm = 0 (patch chưa áp), không file P1 mới từ `wait-decode274b.log` 06:27Z, chưa run headed nào, chưa nộp LIMITS. Waiter P1 xác nhận GO-thật 06:27:56Z rồi không hoạt động thêm. `PREREG-274.md` trên đĩa khi đọc vẫn là bản copy nội dung PREREG-273 (birth 05:49:13Z, mtime 05:56:15Z) — tiêu chí phán arm P thuộc P1, chưa thấy bản cuối.
- Hệ quả: chưa có rep P-274/B-274; PAIRS đứng ở means v1 (261–273 đã sửa) + ghi rõ P-274 chưa chạy. **H1 VẪN MỞ**: arm tốt nhất stab10 vẫn O 16,57 (cách bar ≤15 là 1,57; K 16,69); stab9v tốt nhất N 16,45. Arm P (sub-pixel) là hướng chưa đo — chuyển đợt 275 hoặc chờ P1 nộp muộn.

## §5. Headed-parity — script sẵn, KHÔNG chạy (lý do ghi rõ)

- Script sẵn sàng cho arm P: `round274-p4/run274-p4.sh`, `run274-p4-norestore.sh` (case P: MODE=frame, STRIDE=2, CENTER=false, GAUSSIAN=false, WINDOW_H=false, NO_DELAY=true, STRIDE1=true, FULLRES=false, MIN_TRACKED=8, MIDRES_O=false, SUBPX_P=true; flip + verify `STABILIZE_SUBPX_P`; env `P1_274_SUBPX_P` ở cả 2 lần gọi probe; nhánh compare-seek runP; restore loop gồm `STABILIZE_SUBPX_P`), `probe-274-p4-parity.mjs` (const SUBPX_P + `subpxP` trong manifest), `compare-274-p4-seek-runP.mjs` (5 ref runO→runP). Tất cả syntax OK 06:45:25Z.
- **Quyết KHÔNG CHẠY** như 273 §5: (a) patch P1 chưa áp nên flip-verify sẽ tự dừng an toàn exit 1 — chạy chỉ để fail; (b) P2 đang chạy headed Chrome (volkey/kfvol) trong cùng khung giờ; (c) sát FREEZE. Parity arm P chuyển đợt sau khi patch đã áp.

## §6. DECODE-đối-chiếu — hợp 50 file, đề xuất 294 → 299 (5 F)

- Scan P4 chạy 06:42:38Z (gate CLEAN, rc=0, 294.182 file): dump `scratch/birth-scan274-all.txt` 43.920.558 B; out `scratch/decode-scan274-out.txt`. Hợp 3 lane chạy 06:57:04Z (gate CLEAN, rc=0, `scratch/decode-union274.txt`): P3 scan 39 unique, P4 scan 50, T4 scan 50; **HỢP 50 file unique; P3-only 0, T4-only 0, P4-only 0** — 3 scan khớp tập file. Owner: round274-p3 20, round274-p1 24, round274-t9 2, repo-1 2, round274-t7 1, round274-p4 1. Theo cửa: S1 6, G1 7, D1 44 (file có thể ở 2 cửa kề). File ngoài P3 = 30 (P1 24 + T7 1 + T9 2 + T5 2 + P4-self 1).
- **Lỗi P3 (đính chính):** `round274-p3/decode-scan274.py` D1a = (1796968573, 1796969228) — đầu cuối là 06:07:08Z, không phải GO 06:27:08Z (1796970428), comment vẫn ghi GO 06:27:08Z (lỗi epoch/gõ). Mục D1a của P3 bị cắt [05:56:13, 06:07:08); hợp không mất file nào (dump P4 + T4 phủ đủ cửa, cả 50 file đều có ở P4+T4). P3 vì thế đếm 40 unique (11 P3 + 29 lane khác) — thiếu 10 file (9 file P3 của chính mình sau 06:07:08Z + T9 `early-rate274.log` mtime 06:10:52Z). Số F đề xuất của P3 không bị ảnh hưởng.
- **Đề xuất DECODE của P4 (parent quyết FINAL, đếm theo nguyên nhân như 273): 294 → 299 (5 F)** — khớp đề xuất độc lập của P3 (§13 LIMITS P3):
  1. **F-274-T9-1 candidate:** T9 `t9-274-full273.out` birth 05:52:45Z mtime 05:52:46Z trong S1a. T9 tự báo trong LIMITS của mình: gate-check đã báo BLOCKED nhưng lệnh ghi vẫn chạy (lỗi thiết kế lệnh); dữ kiện kết thúc 05:07:24Z (phân tích chỉ-đọc log 273). Nặng hơn dạng T2-273 (lệnh đang bay, gate CLEAR lúc bắt đầu) vì đã biết gate đỏ mà ghi vẫn chạy — P4 đề xuất TÍNH 1 F như P3, parent quyết.
  2. **F-274-P4-1 self candidate (TỰ BÁO):** `round274-p4/scratch/means-274-p4.py` birth=mtime **05:54:03Z, trong S1a** — P4 tạo/sửa file này (cp + python edit) KHÔNG gate-check trước (lần check cuối 05:52:19Z CLEAN, 23 s trước marker; ghi 81 s sau marker). Bị P3 scan + T4 scan bắt. Đây là lần ghi duy nhất của P4 trong cửa; mọi lần ghi khác trước marker hoặc sau GO. Lần chạy means v1 lúc 05:54:20Z bị gate BLOCKED đúng, không file nào được tạo. P4 đề xuất TÍNH 1 F (ghi tay của lane trong cửa), parent quyết F hay đính chính thủ tục.
  3. **F-274-P1-1 candidate:** P1 dựng kit trong D1 — 21 file script/config birth/mtime 05:56:50–05:59:55Z (16 file @05:56:50Z gồm compare×7, tone×3, gate274.sh, watch-flag274.sh, run-heavy274.sh, run-tests274.sh, exp-traj274.py, probe-274-p1-parity.mjs, merge-274-p1.mjs; run274.sh/wait-decode274b.sh/wait-w1-274.sh @05:59:02Z; apply-patch274.py @05:59:55Z) + `PREREG-274.md` mtime 05:56:15Z (2 s sau khi D1a mở — P1 cần giải trình như P3 ghi; gộp vào F này, không thêm F). Waiter P1 chỉ bắt đầu 05:59:55Z — dựng kit trước waiter, không gate-check; cùng dạng F-273-P1-1.
  4. **F-274-P1-2 candidate:** 2 log waiter P1 (`wait-decode274b.log` + `wait-decode274b-stdout.log`, birth 05:59:55Z, mtime 06:27:56Z) — tách riêng khỏi F setup theo tiền lệ parent (n)-273 (F2-273 = wait-decode273b.log).
  5. **F-274-T5-1 candidate:** T5 LIMITS birth 05:58:02Z, mtime 06:06:12Z, 50.044 B; `.done` birth=mtime 06:06:32Z — viết toàn bộ LIMITS trong D1, tạo file 5m20s sau marker. T5 §6a khai gate-check 05:40Z + 05:51:33Z và "DECODE-274 chưa mở lúc T5 nộp" + "kit tạo 05:44Z, 0 file T5 trong cửa" — trái đĩa (kit T5 05:44–05:49Z trước marker, nhưng LIMITS tạo trong D1).
- **Caveat / 0 F đề xuất:** T7 `waiter274.log` birth 05:52:55Z trong S1a, append daemon tới 06:40:57Z (tiền lệ 273 caveat 0 F; ghi rõ phân biệt: đợt này birth TRONG cửa, 273 birth trước cửa — parent quyết); T9 `early-rate274.log` birth 05:49:21Z trước cửa, mtime 06:10:52Z trong D1, append daemon = caveat; `SAMPLER274-ON` tạo 06:10:52Z trong round274-p3/ (watcher T9; sampler v2 CHẠY) = thiết bị đo 0 F; 20 file P3 = thiết bị đo 0 F.
- Repo-1 đổi trong cửa: 2 file (T5 LIMITS + .done) — khác 273 (0 file). dist/ trong cửa: 0.

## §7. Recon P2 — dữ kiện tươi, bundle DA3R7cKv

P2-274 đo trên bundle hiện tại DA3R7cKv (P1 chưa flip). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng trong `scratch/`, không import script P2):

- **Tone** (`tone274-p4.py`, chạy 06:59:39Z, gate CLEAN, rc=0; đọc `pan274{a-d,q1-q7}-results.json` + `render274-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,048203 dB** (pass b, stereo-mp3-steps, pan −0,5) → ĐẠT (273: 0,048223 — chênh 0,00002). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,054342 dB** (pass c, vid-mp4-steps-long, pan +0,5) → ĐẠT (273: 0,074323). VID cửa sổ đầu từng pass: a −0,014882; b −0,021446; c −0,010109; d +0,002387 — **4/4 ĐẠT** (273: 1/4 vượt). SWEEP dropout thực [0,0,0,0]. Chuỗi tone 27 → 28 nếu parent chấp nhận (cùng bundle).
- **Volkey** (`volkey274-p4.py`, chạy 07:15:13Z, gate CLEAN, rc=0; 8 preview JSON + `out/rvk274.wav`): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1618 / 0,1632 / 0,1577 / 0,1569 / 0,1619 / 0,1407 / 0,1615 / 0,1612 dB → **8/8 ĐẠT, max 0,1632 dB** (run2; 273 max 0,1617). Max luôn ở window [1,2) kênh R, cùng dạng.
- **Kfvol** (`kfvol274-p4.py`, chạy 07:15:28Z, gate CLEAN, rc=0; 4 run `kfvol274-xcheck-results-run{1-4}.json`): W1' v1 max từng run 0,0248 / 0,0287 / 0,0279 / 0,0269 → **4/4 ≤ 0,0315 ĐẠT, max 0,0287 dB**; chuỗi W1' ≤0,0315: 6 → 7 nếu parent chấp nhận. W1-head: run4 sạch (+0,0047/+0,0095), run1–3 sâu (−0,14 tới −0,20) — cùng dạng. MAX 5 cửa sổ v1: 0,0639 / 0,0830 / 0,0808 / 0,0244. Ghi chú: `probe274-kfvol.json` thiếu trong kit P2-274 (cả P2 analyze lẫn script P4 đều gặp); dùng st=0,0 — đúng vì cùng render kfvol237 mọi đợt, `probe273-kfvol.json` ghi start_time=0,0; P2 analyze cũng dùng st=0,0.
- **Đồng hồ:** chưa có `clock274-results.txt` lúc P4 đóng (07:16Z) — P2 là thẩm quyền đồng hồ, P4 không phán thay. Luật trigger (f)-266: ≤5/44 thì kích hoạt (273: 4/44, đã kích hoạt lần đầu từ 266); đính chính (p)(3)-273 (P4 đọc sai trigger) đã ghi nhận, không lặp lại.

## §8. Push #12 — không đổi, chờ user

- Theo (c)-273: đợt 264–273 = 127 batch / 313 entry / 275 distinct / 264 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại). T10-274 không stage thêm gì chờ push #12; P4 chỉ stage file lane mình (paths file §9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND274_P4_LIMITS.md` (+ `.done`), `scripts/parity274-run.mjs`, `scripts/parity274-run-test.mjs`, `scripts/playfalse274-run.mjs`, `scripts/playfalse-trigger274.test.ts`.
- Kit `hidden_files/round274-p4/`: parity274-report-run{1,2,3}.json; `scratch/` gồm check-gate274.sh, gate274.sh, means-274-p4.py, means274-p4-out-v1.txt, birth-scan274-all.txt, decode-scan274-out.txt, decode-union274.txt, tone274-p4.py + tone274-p4-out.txt, volkey274-p4.py + volkey274-p4-out.txt, kfvol274-p4.py + kfvol274-p4-out.txt; headed-parity scripts run274-p4.sh, run274-p4-norestore.sh, probe-274-p4-parity.mjs, compare-274-p4-seek-runP.mjs (chưa chạy, §5).

## §10. Đề xuất cho parent / T10

1. DECODE 294 → 299 (5 F: F-274-T9-1, F-274-P4-1 tự báo, F-274-P1-1, F-274-P1-2, F-274-T5-1) — khớp P3; caveat T7 waiter (birth trong cửa) parent quyết riêng.
2. Tập rep B chuẩn = HỢP mọi run B (13 run, stab10 18,45); FPS sạch gộp đúng = 8 run/0,64 (sửa số P4-273).
3. Arm P chưa đo do P1 đình trệ (patch chưa áp, không file mới từ 06:27Z, PREREG-274 vẫn là copy 273) — T10/parent kiểm P1 còn sống không; arm P + headed-parity chuyển đợt 275.
4. H1 vẫn mở (O 16,57 tốt nhất); N2a #75 HOLD UNMET 55/56; yên #138 = 0 lượt hợp lệ; tone/volkey/kfvol recon đạt trên DA3R7cKv; đồng hồ chờ P2.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ sau khi nộp (2026-12-11T07:17:40Z, trước FREEZE): LIMITS 17789 B / md5 ec5ab97609211dcd4825a08d433e2be2 / mtime 2026-12-11T07:17:40Z*
