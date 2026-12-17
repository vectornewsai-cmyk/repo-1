# PHASE9_ROUND271_P4_LIMITS — P4-271 (N2a / PAIRS / headed-parity / DECODE-đối-chiếu / recon P2)

**Lane P4 — N2a #72, PAIRS, headed-parity riêng, DECODE hợp 3 lần quét, recon P2. Đợt 271.**
Tất cả giờ trong file này là UTC, trừ khi ghi rõ +07. Số đo thật, có nguồn; F tự báo dạng `F-271-P4-n`.

## §0. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Neo 270 (parent §14.2-270) | Kết quả 271 (P4 đo / đối chiếu độc lập) | Verdict |
|---|---|---|---|
| N2a #72 (boot #253) | #71 HOLD UNMET 55/56 | **55/56 cả 3 run** (chỉ pitch-artifact-440 fail) | **HOLD UNMET** |
| Arm M pooled (NEW, 2 rep P1) | K tốt nhất 16,69 / 18,19 | **stab10 15,41 / stab9v 15,52** | Tốt nhất 2 chỉ số; **bar ≤15 KHÔNG ĐẠT**; H1 VẪN MỞ |
| Arm M vs K (§1.3 P1) | — | 15,41 ≤ 16,69 ✓; 15,52 ≤ 17,88 ✓; 0 INVALID ✓ | **ĐẠT "tốt hơn K"** (pooled n=2 rep) |
| Headed-parity riêng P4 (M rep1, main-only) | P4-270 KHÔNG CHẠY được (P1 xong muộn) | **CHẠY ĐƯỢC 16:05–16:13Z**; stab10 17,50 / stab9v 17,02 | Chạy được; số dưới tải cao |
| Rect-fix (a) | (b) THẤT BẠI 270; (a) chờ verify | static 2,04 (rect 1280×720) vs 4,78 (rect 924×520) | **Rect dịch MAE ~2,7 — V1/V2 vẫn chờ P1** |
| Tone (recon P2, dữ liệu tươi) | 0/56, max 0,054786 (vượt cảnh báo) | **0/56, max 0,047333 dB** | **ĐẠT**; khớp P2-271 từng số |
| VID (recon P2) | 0/28, max 0,076108 | **0/28, max 0,107909 dB** | ĐẠT, tiến sát giới hạn 0,12 |
| Vid head (recon P2) | 1/4 sạch, chuỗi 4/4 → 0 | **2/4 sạch** (a, d); max 0,700022 dB | KHÔNG ĐẠT 4/4; chuỗi GIỮ 0 |
| Đồng hồ (recon P2) | 1/44 ≥0,90× | **0/44 ≥0,90×** (cao nhất q6 vid 0,87×) | **KHÔNG ĐẠT** chuẩn (ii) |
| Volkey v2 (recon P2) | 8/8, max 0,166 dB | **8/8, max 0,1658 dB** (run6) | **ĐẠT**; khớp P2 từng run |
| W1' kfvol (recon P2) | 4/4, max 0,0267 dB | **4/4, max 0,0276 dB** (run3 R) | **ĐẠT**; khớp P2 từng run |
| DECODE (hợp 3 lần quét) | 219 → 270 (51 F), khớp 3 quét | **270 → 291 (21 F)** = S1 19 + G1 1 + D1a 1 | **KHỚP P3** (P3 §13 đề xuất y hệt) |
| F mới tự báo | — | **F-271-P4-1** (14 file S1) + **F-271-P4-2** (lỗi kit, bắt trước khi chạy) | Xem §7 |

- **Neo parent-270 (agg `docs/PHASE9_ROUND270_LIMITS.md` 98.333 B / `d200b925`, KHÔNG SẠCH):** r270 = 15/35/35/31; 204–270 = 847/3.395/3.180/3.133; (q) parent-270 = 73; đợt sạch GIỮ 48; tổng điền sẵn GIỮ 41.
- **Đợt 271:** mở 14:35:51Z = 21:35:51 +07 10/12/2026; hạn cứng 17:35:51Z; FREEZE ~16:35:51Z. P4 nộp LIMITS này 16:24Z (trước FREEZE).
- **Boot #253:** btime 1796913106 = 14:31:46Z; reboot #72 (#252→#253, ~4 phút trước khi đợt mở); kernel 7.0.0-56-generic (tự kiểm 14:53Z); /tmp WIPE #19 (theo T01-271). **Không reboot trong cửa DECODE** (boot #253 xuyên suốt).
- **Guard bundle:** `index-DSS_eF7i.js`, 1.861.653 B, md5 `2fd52e1706bd350bf65c1642c08ed715`, mtime 08:48:21Z (kiểm 14:50Z, khớp 270). Source consts baseline: `stabilizePreview.ts` md5 `fd553a3261bc9e0b71eaa608ab8b8b75`, MODE="frame", STRIDE=2, mọi cờ false; `audioEngine.ts` md5 `4cc961dd…` không đổi.
- **Kit P4:** `hidden_files/round271-p4/` (scratch/ + snap-p1/); scripts repo: `scripts/parity271-run.mjs`, `parity271-run-test.mjs`, `playfalse271-run.mjs`, `playfalse-trigger271.test.ts`.
- **Kỷ luật gate:** gate-check (`scratch/check-gate271.sh`) ngay trước MỖI lần ghi/chạy — N2a, guards, DECODE, snapshot, means, recon, LIMITS này (CLEAR 16:24:25Z). Marker DECODE/W1 vắng ở mọi lần kiểm.

## §1. N2a #72 (boot #253) — HOLD UNMET 55/56

- Đo 14:42–14:46Z, 3 run bằng `scripts/parity271-run.mjs` (kit dựng từ 270, sed 270→271).
- Reports `parity271-report-run{1,2,3}.json` trong kit; generatedAt 14:43:36.865Z / 14:45:07.089Z / 14:46:30.049Z; **passed 55/56, noted 11, cả 3 run**.
- Chỉ fail duy nhất **N2a-pitch-artifact-440** (giống hệt #70/#71): worst_err_440_st 0.39800236722239146, worst_AM_440 0.533859756390392 (trong result N9a-pitch-curve-sim).
- Đính chính so với 270: 3 report KHÔNG bit-identical — chỉ khác generatedAt + 4 giá trị `ffmpeg_audio_only_decode_s` (timing noise: run1 0.331/1.375/0.915/0.857; run2 0.249/1.044/0.976/1.256; run3 0.613/2.021/2.72/4.071); mọi số verdict giống hệt.
- **Phán: N2a #72 = HOLD UNMET 55/56.**

## §2. Guards (chạy 14:47–14:50Z)

- **tsc rc=0** (14:47:40–14:48:54Z, log `scratch/tsc271.log`).
- **parity-test 40 PASS** (14:49:00–14:49:08Z).
- **Playfalse FIX (A) đã kiểm chứng ngay attempt 1** (14:49:14–14:49:35Z): fingerprint CÓ tại ctxT 15.38, triggerCtxT 15.13 / source 270.6 / segStart 29870 / baseMoi 30040 / outsideBy 170 — giống hệt 269/270.
- **Fail-stop rc=3** như kỳ vọng (14:49:58Z).
- **Wide-rederive 20/20** NHƯNG từ file round206 duy nhất (`chrome-2026-11-28T11-49-11-642Z.json`, run1+run2, −12 maxAM=0.240, max|errSt|=0.030) — KHÔNG phải dữ liệu 271 (caveat như 270).

## §3. PAIRS / arm M — P1 rep1 + rep2 (snapshot P4) + pooled độc lập

### §3.1 Dữ liệu P1-271 (P4 snapshot, md5 khớp bản gốc P1)

- P1-271 LIMITS lúc P4 đóng (16:04:44Z, 10.085 B) vẫn là **khung xương — §0 CHƯA PHÁN**; preregister §1: arm M = J + GAUSSIAN, MIN_TRACKED=5, FULLRES=false; tiêu chí §1.3: ĐẠT bar nếu pooled stab10 ≤15 VÀ validity không tệ hơn J; TỐT HƠN K nếu stab10 ≤16,69 VÀ stab9v ≤17,88 VÀ 0 INVALID.
- **M rep1** (probe 15:42:09Z, snapshot `snap-p1/*-M-rep1.json`, md5 khớp gốc):
  - NEW: stab10 **16,2661**, stab15 15,8445, stab21 15,7990, **stab9v 15,9698**, bal 14,1327, none 4,6067, static 4,7831, **0 INVALID**. FPS off 17,36 paints/s (<18 → SAP; tỉ lệ stab/off 0,78×, bal/off 0,47×). Settle: exact 7 / stable 9 / budget 0 / unknown 0 (16 played); rawCt==targetT 7/16; overshoot mean 0,113; attempt-2: không; reseed 0 trajReseeds / 0 drops / 0 backsteps (P4 quét lại từ probe JSON).
  - OLD: stab10 **16,9203**, stab15 16,3371, stab21 16,4744, **stab9v 16,5773**, bal 14,2432, none 3,1221, static 3,0384, 0 INVALID.
  - rectRaw M rep1 = **924×520** ở CẢ hai phương pháp (rect canvas 1280×720), không phải 1280×720 như P1-271 §3.2 kỳ vọng.
- **M rep2** (probe 16:19:45Z, compare 16:19:58Z, OLD 16:20:30Z; snapshot `snap-p1/*-M-rep2.json` 16:21:32Z, md5: NEW `03eeed79…`, OLD `25b74d7f…`, probe `83dadb49…`):
  - **NEW = OLD y hệt** (rectRaw đã 1280×720 — xem §3.3): stab10 **14,5562**, stab15 16,06, stab21 14,5865, **stab9v 15,0676**, bal 15,0105, none 13,5879, static 2,0369, **0 INVALID**. FPS off **30,97 paints/s SẠCH**, tỉ lệ stab/off 0,67.
  - Seek rep2: file `compare-271-p1-seek-runM-results-M-rep2.json` (when 16:20:30Z) có **rows []** — seek probe chưa chạy lúc P4 snapshot; seek-compare rep2 TRỐNG, không dùng được.
- **B reps đợt 271: KHÔNG CÓ.** P1 bắt đầu B rep1 lúc ~16:23Z (run-B-rep1.log), sau khi P4 đã chốt số để nộp trước FREEZE. PAIRS 271 thiếu đối chứng B cùng đợt — pooled B dùng dữ liệu 261–270 làm đối chứng (xem §3.2).

### §3.2 Pooled độc lập (P4, `scratch/means-271-p4.py`, out `scratch/means271-p4-out.txt`, rc=0)

- Script đã sửa trong đợt để bỏ qua file snap thiếu (B rep1/2 + M rep2 lúc đầu) thay vì crash — 3 lần vá: `load_run` trả None khi thiếu file, main loop skip, noise-control/FPS skip run thiếu (xem §7, F-271-P4-2 không liên quan — đây là vá script phân tích, không phải kit đo).
- **Pooled M (2 rep, NEW): stab10 15,41 (sd 2,03, khoảng 13,66–19,29, n=6); stab9v 15,52 (sd 2,12); bal 14,57; none 9,10.** M là arm tốt nhất CẢ stab10 VÀ stab9v (K 16,69/18,19; J 16,93/17,88; B 18,63/19,19; L 18,25/18,38).
- Chênh lệch pooled: M−B −2,36 / −3,22; M−J −0,67 / −1,91; M−K −0,42 / −2,22; M−I −3,38 / −3,17; M−L −1,99 / −2,41 (stab10 / stab9v).
- **Bar H1 (pooled stab10 ≤15): 15,41 > 15 → KHÔNG ĐẠT** (rep2 riêng 14,56 thì ĐẠT, rep1 16,27 thì không). **H1 VẪN MỞ.**
- **Tiêu chí "tốt hơn K" (§1.3): ĐẠT** — 15,41 ≤ 16,69 ✓; 15,52 ≤ 17,88 ✓; 0 INVALID cả 2 rep ✓. Lưu ý: pooled M n=2 rep (tối thiểu); kết luận "tốt hơn K" là trên pooled 2 rep, chưa có B cùng đợt để loại trừ nhiễu liên-đợt.
- FPS sạch đợt 271: chỉ rep2 sạch (off 30,97, tỉ lệ 0,67) → **mean 0,67 KHÔNG ĐẠT <1,00×**. FPS sạch tổng (261–270+271): 3 run, mean 0,85 (270: 2 run, 0,93).
- Noise-control 271 rep1: chỉ có M (không có B) — spread 0,00 là tầm thường, không kết luận được. Slot `none` dao động mạnh liên-rep (M rep1 4,61 → rep2 13,59) — đã biết là slot nhiễu do khung lấy mẫu, không phải nhiễu pipeline.
- OLD-method pooled M (1 rep duy nhất có OLD khác NEW — rep1; rep2 NEW=OLD): stab10 16,92 / stab9v 16,58 — cả hai phương pháp đều xếp M tốt nhất, nhưng OLD kém NEW 0,65/0,61 ở rep1.

### §3.3 Rect-fix (a) — bằng chứng mới, V1/V2 vẫn chờ P1

- **Static MAE phụ thuộc rect:** rep1 (rectRaw 924×520) static NEW 4,78; rep2 (rectRaw 1280×720) static NEW 2,04; **P4-run (§4) static 2,04** (rect 1280×720) — khớp rep2 tới 0,0004. Rect dịch static MAE **~2,7** — cùng hướng với phát hiện (b)-270 (rect dịch MAE).
- **NEW = OLD chính xác ở rep2** (mọi slot, 4 chữ số) vì rectRaw đã 1280×720 — xác nhận phương pháp NEW chỉ là chuẩn hoá rect về 1280×720, không đổi gì khác khi rect đã đúng.
- **Rect thay đổi giữa các run cùng arm, cùng script:** rep1 924×520 vs rep2 1280×720 — rect phụ thuộc trạng thái layout/cửa sổ lúc probe, không ổn định theo arm. Đây là lý do verify V1/V2 (so |Δ| cross-rect từng slot, tiêu chí static |ΔMAE-cũ| < 0,1) vẫn cần P1 chạy — P4 chưa có V1/V2 để phán (a) ĐẠT/KHÔNG.
- P1 chưa nộp số V1/V2 lúc P4 đóng (LIMITS P1 mtime 16:04:44Z, chưa cập nhật rep2).

## §4. Headed-parity riêng của P4 — CHẠY ĐƯỢC (M rep1, main-only)

- **Lần đầu P4 chạy được headed-parity trong đợt** (270 không chạy được vì P1 xong quá muộn). Chạy 16:05:09–16:13:38Z bằng `run271-p4.sh M main 1` (log `run-M-rep1.log`, build `build271-p4-runM-rep1.log`).
- Điều kiện chạy: source đang ở arm M (P1 để lại sau rep1: GAUSSIAN=true, NO_DELAY=true, STRIDE1=true); P1 idle 20+ phút; gate CLEAR. Script flip consts về M (cùng giá trị, không đổi), probe main, rồi **khôi phục baseline 16:13:37Z** (md5 `fd553a32…` trở lại). P1 bắt đầu rep2 ~16:14Z và tự flip lại M — log rep2 xác nhận probe thấy đúng consts M (GAUSSIAN=true, NO_DELAY=true, STRIDE1=true, 16:17:51Z) — **không xung đột, không làm hỏng dữ liệu P1**.
- Kết quả P4 M rep1 (main-only, `headed-parity-runM/`, compare when 16:13:33Z):
  - NEW: stab10 **17,5017**, stab15 16,3413, stab21 17,2156, **stab9v 17,0195**, bal 17,2453, none 20,7446, static **2,0373**, **0 INVALID**; rect/rectRaw **1280×720**.
  - FPS: off **2,06 paints/s** (loadavg 11,95 lúc bắt đầu FPS — máy tải rất cao do P2 volkey + T8 chạy cùng lúc) — SAP, **số FPS bị nhiễm tải, không dùng để phán**; tỉ lệ stab/off 0,24×, bal/off 0,47×.
  - Settle: 15/15 played (main-only: 15 slot), reseed 0 trajReseeds / 0 drops / 0 backsteps (P4 quét lại từ probe JSON); exp-traj: cross-check .trf vs GT dx=0,00/dy=0,00 cả 2 fixture; est_err mean 0,33–1,25 px.
  - So với P1 M rep1 (16,27/15,97): P4-run kém hơn 1,23/1,05 — cùng arm M nhưng rect khác (1280×720 vs 924×520) và tải máy khác (loadavg 11,95 vs ~3–5). **Không dùng P4-run để pooled** (khác điều kiện đo); giá trị của nó là bằng chứng độc lập cho rect (§3.3) + xác nhận pipeline P4 chạy được.
- Lỗi kit gặp trong lúc chạy (xem F-271-P4-2 §7): probe invocation sai file + đường dẫn exp-traj sai — đã sửa trước/sau khi chạy, không mất dữ liệu; seek không chạy (main-only, compare-seek exit=1 như kỳ vọng).

## §5. Recon P2 (độc lập, dữ liệu TƯƠI — đã bắt 3 bẫy stale)

- **Bẫy stale đã bắt:** (1) `analyze271-results.txt` + `clock271-results.txt` mtime 14:41:35Z vẫn là BẢN SAO 270 (startedZ 09:35–09:40Z, pan270a, bundle DSS_eF7i) — không dùng; đã tái sinh tươi 15:47:51Z. (2) `kfvol271-xcheck-results-run{1..4}.json` + `volkey271-analyze-run*.txt` stale tới 16:04–16:05Z (bản sao 270) — recon chỉ chạy sau khi P2 tái sinh (volkey analyze 16:04:15Z, kfvol xcheck run1 16:05:33Z). (3) `render271-results.json` tươi 15:35:08Z — dùng được. Mọi recon dưới đây dùng file tươi, kiểm startedZ/mtime từng file.
- **Tone** (`scratch/tone271-p4.py` trên pan271a–d tươi, startedZ 15:35:14–15:39:28Z + render271 tươi): **0/56 vượt 0,055 dB; max CHÍNH XÁC 0,047333 dB** (lan b, mp3, pan −0,5 R); top-5 toàn pan −0,5: b R +0,047333; a R +0,046782; c L +0,046544; b L +0,045448; d L +0,045141. Gồm cửa sổ đầu: 0/64, max 0,047333. **ĐẠT; trở lại dưới ngưỡng cảnh báo 0,053 dB** (270: 0,054786 vượt). P2-271 LIMITS (35.038 B, 16:22Z) ghi y hệt: max 0,047333, 0/56, chuỗi đề xuất 24→25 — **KHỚP TỪNG SỐ**.
- **VID:** **0/28 vượt 0,12 dB; max 0,107909 dB** (lan b, pan 0) — ĐẠT nhưng tệ hơn 270 (0,076108), tiến sát giới hạn. Gồm cửa sổ đầu: 2/32 vượt, max 0,700022 (chỉ ở cửa sổ đầu). P2 ghi y hệt — **KHỚP**.
- **Vid head (cửa sổ đầu, ngưỡng sạch 0,05 dB): 2/4 SẠCH** — a −0,037725, d −0,032184 sạch; b −0,661794, c −0,700022 nổ. Chuỗi 4/4 GIỮ 0 (không trọn 4/4). P2 ghi y hệt (a −0,037725 / b −0,661794 / c −0,700022 / d −0,032184) — **KHỚP**. (Lưu ý: P2 §2.3 dòng 67 tự viết "0/4 SẠCH" rồi đính chính ngay trong câu là "2/4 pass sạch" — P4 đếm 2/4 theo ngưỡng đứng.)
- **Sweep dropout thực: [0, 0, 0, 0]** (thô [0, 1, 0, 0]) — P2 analyze ghi y hệt.
- **Đồng hồ** (`clock271-results.txt` tươi 15:47:51Z, 11 pass, startedZ 15:35–15:46Z, bundle DSS_eF7i): **0/44 case ≥0,90×; 0/11 pass trọn 4/4; cao nhất q6 vid 0,87× — KHÔNG ĐẠT chuẩn (ii)** (270: 1/44). Warmup 187–312: pass a warmup **312 (≥300, lần đầu kể từ 269) NHƯNG vẫn chỉ 0,76–0,86×** — warmup ≥300 KHÔNG khôi phục đồng hồ (P2 §4 kết luận y hệt). Spot-check P4 từ pan271a JSON thô: stereo-wav-steps 316 samples, t 0,087→5,995, ctMax/wall/frames khớp clock txt (5,13/5,99/316 = 0,86×) — **số học P2 đúng**. Chuẩn (ii) GIỮ NGUYÊN theo quyết parent (i)-270.
- **Volkey v2** (`scratch/volkey271-p4.py`, 8 run tươi): max ngoài cửa sổ đầu **0,1324–0,1658 dB** (run1 0,1631; run2 0,1592; run3 0,1475; run4 0,1324; run5 0,1419; run6 **0,1658**; run7 0,1615; run8 0,1623); gom cửa sổ đầu 0,6896–1,0925. **8/8 ĐẠT (≤0,30 dB)**. Đối chiếu P2 `volkey271-analyze-runN.txt`: run1 0,163/1,090; run2 0,159/1,086; run6 0,166/0,730; run8 0,162/1,093 — **KHỚP TỪNG RUN** (sai số làm tròn 0,001).
- **Kfvol / W1'** (`scratch/kfvol271-p4.py`, 4 run tươi, startedZ 16:04:54–16:07:33Z, warmup 335–399): W1' (v1/v2) run1 +0,0203/−0,0218; run2 +0,0164/−0,0249; run3 +0,0157/−0,0281; run4 +0,0181/−0,0236 — **4/4 ĐẠT, max 0,0276 dB** (run3 R). Max 5 cửa sổ (v1): run1 0,1150; run2 0,0262; run3 0,0254; run4 0,0235. W1-head: run1 −0,3011/−0,3026 (v1/v2), các run khác ≤0,08 — **spike ≥0,4 dB KHÔNG tái phát (đợt thứ 8)**. Đối chiếu P2 `kfvol271-analyze-runN.txt`: run1 W1 dL −0,0864/dR −0,1150, W1-head −0,3011/−0,3026, W1' +0,0203/−0,0218, max 0,1150; run4 y hệt số P4 — **KHỚP TỪNG RUN**.
- **Kết luận recon P2: P2-271 ĐÚNG TOÀN BỘ số P4 kiểm lại được** (tone/VID/head/clock/volkey/kfvol). P2 đề xuất: tone chuỗi 24→25; (A) ĐẠT (P3-271) chuỗi 0→1; sampler v2 BẬT 4→5 — P4 không kiểm độc lập (A)/sampler, ghi theo P2/P3.

## §6. DECODE — đối chiếu hợp 3 lần quét (P3 + T4 + P4)

- **Cửa (nửa-mở [a,b), giờ UTC):** S1 [14:51:12, 14:53:28) epochs (1796914272, 1796914408); G1 [14:53:28, 14:55:44) (1796914408, 1796914544); D1 [14:55:44, 15:32:33) (1796914544, 1796916753). S1 mở 14:51:12Z (marker birth, cả 2 đường HF + R1); smoke JSON mtime 14:53:28Z; driver bắt đầu 14:55:44Z; **GO THẬT 15:32:33Z** (driver 5/5 OK att1: long 15:01:03, a 15:11:46, b 15:17:15, c 15:25:02, d 15:32:33; dòng "ket thuc binh thuong" có trong driver-271.log).
- **P3 quét 15:33:13Z** (262.541 file, windows đã sửa đúng 271): S1 21 + G1 6 + D1a 20, **42 file unique**.
- **T4 quét xong ~15:53Z** (285.783 mtime / 285.785 birth file; `round271-t4/scan-windows-271-out.txt` 8.754 B): S1 mtime repo-1 1 + hid 17, birth 19; G1 mtime 1 + hid 2, birth 2; D1a mtime 0 + hid 15, birth 17.
- **P4 quét 15:36–15:39Z** (`scratch/decode-scan271.py` + `decode-scan271-out.txt` + dump `birth-scan271-all.txt` 285.547 dòng): S1 whole-phase mtime hid 3 (T56) + repo-1 2 (preview.tsx 14:51:55, P1 LIMITS 14:55:27), birth 2 (T1 LIMITS 14:52:36, P1 LIMITS); S1a mtime hid 3 + repo-1 1 (preview.tsx); G1 P1 LIMITS; D1 T9 live271.out; dist 0 file.
- **Hợp 3 lần quét** (`scratch/decode-union271.py` + `decode-union271.txt`, chạy 15:56:57Z): **42 file unique; P3-only 3, T4-only 0, P4-only 0.** Breakdown owner: P3 19, T56 3, P4 14, repo-1 3, T9 1, round265-t9 1, other 1 (round271-t10-poll.log).
- **Đề xuất DECODE: 270 → 291 (21 F)** = 42 − 19 file P3 − 2 caveat daemon (b2-spikes.log, t10-poll.log; mtime trôi khỏi cửa trước khi quét muộn — cùng mẫu 270). Theo cửa: S1 19 (T56 3, P4 14, preview.tsx, T1 LIMITS), G1 1 (P1 LIMITS), D1a 1 (T9 live271.out).
- **P3-only 3 đều đã giải thích:** 2 daemon mtime-drift + conc271-d.log (birth/mtime 15:32:33 = giây biên; P3 khoảng đóng [a,b] tính, P4/T4 nửa-mở [a,b) loại).
- **Đối chiếu với P3-271 LIMITS (22.592 B, 16:06:52Z) §13: P3 đề xuất Y HỆT 270 → 291 (21 F) = S1 19 + G1 1 + D1a 1; 42 unique; 19 P3; 23 lane khác − 2 caveat = 21 F — KHỚP HOÀN TOÀN với hợp 3 quét của P4.** T4 chưa nộp LIMITS lúc P4 đóng — T10/parent đối chiếu T4 sau.
- Repo-1 đổi trong cửa DECODE: **3 file** (preview.tsx S1 — rect-fix (a) implement 14:51Z; T1 LIMITS S1; P1 LIMITS G1) — so với 0 ở 270. dist KHÔNG copy trong đợt (probe qua vite dev).

## §7. F tự báo

- **F-271-P4-1 (mới): 14 file kit P4 trong S1** (14:51:29–14:52:14Z: run-heavy271.sh, compare-271-p4*.mjs ×4, exp-traj271-p4.py, merge-271-p4.mjs, probe-271-p1/p4-parity.mjs, reseed-scan271.py, skip-271-p4.py, run271-p4.sh mtime 14:52:09, scratch/gate271.sh 14:51:45, scratch/wide-rederive-271.mjs 14:52:14) — copy bằng lệnh `cp` thuần sau khi DECODE mở 14:51:12Z mà KHÔNG gate-check lại (lần gate-check gần nhất 14:42:30Z còn sạch). Cùng mẫu F-270-T4-1 / F-270-T8-1. Đã xác minh từ dump P4 (14 file) và quét P3 (14 file — khớp). Ghi lần wide-rederive 15:34:17Z bị gate chặn đúng (marker hiện) rồi chạy lại sau GO 15:34:17Z.
- **F-271-P4-2 (mới, kit script — bắt TRƯỚC khi gây hại):** (a) `run271-p4.sh` gọi `node probe-271-p1-parity.mjs` — script P1 có HF hardcode `round271-p1`, sẽ ghi headed-parity-main/seek ĐÈ lên thư mục của P1 (và `rm -rf headed-parity-main` trong $H không chạm tới thư mục P1 nên dữ liệu P1 bị ghi đè/trộn). Phát hiện 16:04Z khi rà soát trước khi chạy; đã sửa thành `probe-271-p4-parity.mjs` (HF=round271-p4) bằng sed + kiểm `bash -n` trước khi chạy — **không file P1 nào bị chạm**. (b) `exp-traj271-p4.py` trong run script trỏ `headed-parity/probe-271-p4-parity-results.json` (sai — manifest ở `headed-parity-main/`, tên file thực là `probe-271-p1-parity-results.json`) → exit=1 lúc chạy; đã chạy lại thủ công đúng đường dẫn, rc=0, kết quả ở §4. Bài học: kit P4 sao từ 270 chưa từng được chạy thực tế (270 không chạy headed-parity) nên lỗi đường dẫn tồn tại qua 1 đợt — đợt sau rà soát đường dẫn kit bằng dry-run trước khi P1 xong.
- **Không F nào khác.** P4: 0 file trong cửa W1 (gate-check trước mọi lần ghi).

## §8. Ghi chú cho parent / T10

1. **M là arm tốt nhất hiện tại (pooled 15,41/15,52, n=2 rep) và ĐẠT "tốt hơn K"** — nhưng bar H1 (≤15) KHÔNG ĐẠT (15,41) nên **H1 VẪN MỞ**. Rep2 riêng ĐẠT bar (14,56) nhưng rep1 không (16,27) — cần thêm rep để pooled ổn định; B cùng đợt thiếu (P1 chạy B rep1 từ 16:23Z, sau FREEZE của P4) — parent/T10 có thể bổ sung B khi P1 nộp.
2. **Rect-fix (a): bằng chứng mạnh nhưng chưa phán được.** Static MAE 2,04 vs 4,78 theo rect là tín hiệu rõ rect dịch MAE; nhưng rect thay đổi giữa các run cùng arm (924×520 vs 1280×720) — cần V1/V2 của P1 để phán (a) theo tiêu chí static |ΔMAE-cũ| < 0,1.
3. **P4-run riêng không pooled** (tải cao + rect khác P1-rep1); chỉ dùng làm bằng chứng rect + xác nhận pipeline.
4. **Recon P2: khớp hoàn toàn.** Không có xung đột P2↔P4. P2 LIMITS 16:22Z đã có; P3 LIMITS 16:06:52Z đã có (DECODE khớp); T4 LIMITS chưa có lúc P4 đóng.
5. **P1 LIMITS chưa cập nhật rep2** (mtime 16:04:44Z) — số rep2 trong LIMITS này là P4 snapshot độc lập từ file P1 (md5 đã ghi §3.1), T10 đối chiếu lại khi P1 nộp FINAL.
6. **Push #12:** P4 không đổi gì thêm ngoài file staged ở §9. Số đếm push (85 batch / 201 entry / 189 distinct / 179 file mới, chưa tính oversize 6,4 MB + 3 file GAP + stabilizePreview.ts + preview.tsx bản hiện tại + 6 file polish đã stage đợt 270) là neo 270 — parent cập nhật sau khi T10 đóng 271.
7. **N2a #72 HOLD** — giống hệt #70/#71 (chỉ pitch-artifact-440).

## §9. File đã đổi / stage (paths-loop)

- `docs/PHASE9_ROUND271_P4_LIMITS.md` (file này).
- Scripts repo (đổi trong đợt, sed 270→271 + fix F-271-P4-2): `scripts/parity271-run.mjs`, `scripts/parity271-run-test.mjs`, `scripts/playfalse271-run.mjs`, `scripts/playfalse-trigger271.test.ts`.
- Kit P4 (mới/sửa trong đợt, text-only): `hidden_files/round271-p4/run271-p4.sh` (fix probe invocation), `hidden_files/round271-p4/probe-271-p4-parity.mjs`, `hidden_files/round271-p4/compare-271-p4.mjs`, `hidden_files/round271-p4/merge-271-p4.mjs`, `hidden_files/round271-p4/exp-traj271-p4.py`, `hidden_files/round271-p4/run-heavy271.sh`, `hidden_files/round271-p4/reseed-scan271.py`, `hidden_files/round271-p4/skip-271-p4.py`, `hidden_files/round271-p4/scratch/means-271-p4.py` (vá skip file thiếu), `hidden_files/round271-p4/scratch/tone271-p4.py`, `hidden_files/round271-p4/scratch/volkey271-p4.py`, `hidden_files/round271-p4/scratch/kfvol271-p4.py`, `hidden_files/round271-p4/scratch/decode-scan271.py`, `hidden_files/round271-p4/scratch/decode-union271.py`.
- Snapshot P1 (chỉ đọc, đã có trong kit): `hidden_files/round271-p4/snap-p1/*-M-rep{1,2}.json` (không stage — dữ liệu P1, T10 đọc từ kit P1 gốc).
- KHÔNG stage file binary (.rgb, .wav, chrome-userdata đã xóa theo tiết kiệm quota).
