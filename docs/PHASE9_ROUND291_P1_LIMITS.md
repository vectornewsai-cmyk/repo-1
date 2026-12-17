# PHASE9_ROUND291_P1_LIMITS — P1-291 (Editing Core — H1 arm AF / B-verify / tone / FPS)

Đợt 291 mở 08:35:51Z 13/12/2026; FREEZE 10:35Z; hạn cứng
11:35Z. P1-291 (aggregate 290 §7 + §14.2 (j),(q)): (1) H1 arm kế
tiếp KHÁC trục aggregation (W 16,31), span (V 17,71), shrinkage
(U 16,71), zoom/crop (T 17,00), timing (S 16,10), kernel
(R 15,68), block-geometry (X 16,73), anchor (Y 15,77),
multi-baseline (Z 18,40), sub-pixel (AA 17,42), đối xứng
estimator (AB 16,60), metric khớp block (AC 18,61), dense
optical flow LK (AD 16,27), deadband shaping (AE 16,90);
Q 15,62 tốt nhất cách bar 0,62; mọi cờ mặc định false, KHÔNG
bật Q; (2) B-verify (HỢP chính GIỮ 25 run/18,66, loại
B-283/B-287/B-289/B-290); (3) tone + FPS, tránh cửa DECODE/W1.
PREREGISTRATION viết trong kit (round291-p1/PREREG-291.md)
TRƯỚC run browser đầu tiên (sau bench offline). Mọi ghi
gate-check mọi đường marker (gate291.sh: /tmp + repo-1 +
hidden_files + find maxdepth 2) `|| exit 1` cùng lệnh ghi, kể cả
lần ghi LIMITS này. Boot đợt: uptime -s 08:35:06Z, boot_id
0fb50db0-77ee-47e0-ba54-75d1565067ac (kiểm trực tiếp lúc mở +
lúc đóng lane, không đổi trong đợt theo quan sát của lane).

## §0. Verdict (ĐÓNG ~09:38Z — P1-291, trước FREEZE)

- **Arm AF (Q + phase correlation FFT toàn khung, trục
  estimator toàn cục tần số) — BÁC theo prereg. H1 VẪN MỞ,
  Q 15,62 vẫn là arm tốt nhất.** Pooled OLD stab10 **16,52**
  (16,5164; sd 2,68, khoảng 11,82–19,71, n=6; rep1 18,15,
  rep2 14,88 — lệch rep 3,27, lớn bất thường) vs bar ≤15
  (cách 1,52), vs Q 15,62 (**+0,90**). stab9v **17,32**
  (sd 2,07) — tệ hơn Q 15,54 (+1,78); bal 16,44; stab15 rep
  18,40/17,30; stab21 rep 18,38/17,14. Validity: rep1 all
  merge 23 snapshot (main 15 + seek 8), **2 INVALID ngoài
  stab10** (stab21-t1 tracked 7, bal-t1 tracked 5; stab10
  3/3 valid); rep2 main-only 17/17, 0 INVALID. Theo prereg
  pooled ≥ Q → **BÁC**: m20140 offline tốt hơn mạnh (20,56 →
  16,28) không chuyển thành MAE browser — cùng mẫu
  P/W/X/Y/Z/AA/AB/AC/AD/AE; thêm chi phí FFT làm tracked/FPS
  tụt ở rep1 (searchAvgMs 132,78 ms/lần, paints stab10
  2,57/s). Trục phase-correlation đóng ở dạng FFT 128×128
  nguyên px này. Cờ `STABILIZE_PHASE_AF` giữ trong source,
  mặc định **false**; DEADBAND_AE/LK_AD/SSD_AC/BIDIR_AB/
  SUBPXQ_AA/P/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/
  MART_Q/R/S/T/U/V vẫn false (kiểm trực tiếp sau B — chỉ
  BLUR_HALF_RES=true như cũ).
- **B-verify — ĐẠT neo static; stab10 TRONG dải rep B.** B
  main-only 17/17, 0 INVALID: static **2,0376** (neo
  2,037 ± 0,001 ✓), stab10 20,6433/18,9037/14,1055 (mean
  **17,88 — trong dải rep B 16,69–19,46**), stab9v 16,75,
  bal 17,41, none 1,85. Bundle staging B `index-Dv4FYc5Y.js`
  1.863.604 byte, md5 42d07fbf09c5054e2bd685b06d8590fe
  (trùng tên/md5 bundle B đợt 288/289/290 — code AF bị
  tree-shake khi cờ false). Tập HỢP chính parent/P4 quyết
  (rep B-291 17,88 trong dải — đủ điều kiện cộng theo tiêu
  chí đã đăng ký; HỢP chính hiện GIỮ 25 run/18,66).
- **Tone — ĐẠT (2 lần a/b trên staging B Dv4FYc5Y, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,045275 dB**
  ≤ ngưỡng 0,055 (0/28 vượt); vid cửa dài max **0,034548
  dB** ≤ 0,12 (0/14 vượt); dropout/loop-wrap 0; UI 5/5 cả
  hai lần.
- **FPS — AF cả hai rep không sạch, B sạch nhưng thấp.** AF
  rep1 off 11,01/stab10 2,57 (loại, off < 18); AF rep2 off
  16,42/stab10 11,90 = 0,72× (loại, off < 18); B off
  36,75/stab10 11,44 = **0,31× SẠCH**. Vẫn KHÔNG ĐẠT 1,00×;
  pooled sạch script 28 run/0,60 (nhãn cũ 261-273 trong
  script; 1 run sạch mới đợt này — parent/P4 quyết cộng vào
  pooled chính).
- **Gate:** DECODE marker lên ~08:40Z (sau bench/prereg,
  trước patch source — lần patch đầu bị gate chặn 08:41Z,
  không ghi); marker mất 09:13:59Z, gate CLEAR ổn định
  09:14:05Z + 09:14:50Z, patch/kit 09:15Z, AF rep1 chạy
  trọn 09:15:42–09:25:56Z; không marker W1/DECODE nào hiện
  trong các run AF rep2/B/tone theo kiểm của lane. Chi tiết
  §7 — P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm AF — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AF = Q + PHASE CORRELATION FFT
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  smoothed martingale-centered span 2W (MART_Q=true trong
  run AF như W/X/Y/Z/AA/AB/AC/AD), mọi cờ arm khác false.
  Chỉ đổi estimateTranslation: block-matching SAD 5 block/
  trung vị nguyên → phase correlation toàn khung (Hann,
  FFT 2D 128×128 pad từ 128×72, cross-power chuẩn hoá pha,
  IFFT, đỉnh trong ±maxShift; texture < 1,0 → (0,0)
  confidence 0; null → fallback block cũ). Cờ mới
  STABILIZE_PHASE_AF mặc định false. Khác mọi trục đã đóng:
  estimator toàn cục miền tần số, không block/metric/flow/
  shaping nào.
- Bench offline trước prereg (frame thật shaky720 128×72,
  GT; bench-291): baseQ gap1 snap 11,63 m20140 20,56 drift
  14,7, sparse7 snap 8,42 m 9,03; **phaseCorr gap1 snap
  12,08 (tệ hơn 0,45) m20140 16,28 (tốt hơn 4,28), sparse7
  snap 8,42 (=) m 8,97** (gap5 snap tệ hơn — caveat trong
  prereg). Ứng viên loại: pyramid = baseQ nguyên, coarseOnly
  24,06, iterRef 16,49, quant2 snap 11,20 (trục shaping kề
  AE vừa đóng), histEq 27,19, gamma05 18,96, kalman tốt nhất
  12,75, medTraj21 22,61, ema02 snap 11,10 sparse7 tệ hơn,
  rotFit gap1 13,16, census 20,47, fbCons = baseQ, overlap
  19,60, ms8 15,96, ms16 24,80. Caveat: tiền lệ estimator
  offline không chuyển thành MAE browser; snap gap1 tệ hơn
  base là điểm yếu đã đăng ký trước.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled n=6: rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP chính 25 run 18,66; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77; Z 18,40; AA 17,42; AB 16,60; AC 18,61;
  AD 16,27; AE 16,90. B-verify kỳ vọng static 2,037 ± 0,001,
  stab10 trong dải 16,69–19,46. Tone ngưỡng 0,055 dB, vid
  0,12 dB. FPS chỉ run sạch off ≥ 18 vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   arm false, 9f580d2ec949d45c67d478ab73aa4fcc): thêm
   `STABILIZE_PHASE_AF = false`, helper thuần
   `stabilizeFft1d` + `stabilizePhaseTranslation`, nhánh AF
   trước LK_AD trong wrapper estimateTranslation; cờ tắt =
   hành vi cũ. Preview.tsx KHÔNG đổi đợt này.
2. `apps/web/src/lib/stabilizePreview291P1.test.ts` mới, 4
   check: cờ AF + mọi cờ arm cũ false; phase khôi phục dịch
   (3,-2)/(-5,4)/(0,0) đúng dấu; đầu vào hỏng → null +
   FFT/IFFT khứ hồi; cờ tắt estimate nguyên (3,-2).
Trong các run AF script flip `STABILIZE_PHASE_AF=true`
(MART_Q=true); run B flip về false cùng các cờ arm khác.
Source cuối đã kiểm: mọi cờ arm false, MODE=frame, STRIDE=2,
md5 như trên.

## §3. Số đo arm AF
Bundle AF staging `index-DL1_IGYL.js` 1.865.314 byte, md5
4783babc706b4802a1310e43addcac92 (cả hai rep, build exit 0,
COPY_DIST=0 — không copy dist chung).
- **AF rep1 all** (09:15:42–09:25:56Z, loadavg mở đầu main
  7,85/4,02/2,59, seek 2,84/3,97/2,89): main exit 1 (2
  INVALID ngoài stab10), seek exit 0, merge 23 snapshot
  (main 15 + seek 8), 2 INVALID. Static OLD **2,0368**.
  Stab10 16,8282/19,7117/17,9123 (mean 18,15); stab15 mean
  18,40; stab21 mean 18,38 (t1 INVALID); bal mean 17,64
  (t1 INVALID); none 13,59. FPS off 11,01/stab10 2,57
  (không sạch; searchAvgMs 132,78).
- **AF rep2 main-only** (09:27:02–09:31:03Z, loadavg mở đầu
  3,13/4,32/3,47): 17/17, 0 INVALID, merge 15 snapshot.
  Static OLD **2,0371**. Stab10 11,8203/15,5017/17,3244
  (mean 14,88); stab15 mean 17,30; stab21 mean 17,14; bal
  mean 15,63; none 13,59. FPS off 16,42/stab10 11,90 =
  0,72× (không sạch, off < 18; searchAvgMs 42,98).
- **Pooled (means-291-p1.py, exit 0):** stab10 **16,52**
  (16,5164, sd 2,68, khoảng 11,82–19,71, n=6), stab9v
  **17,32** (sd 2,07), bal 16,44, lệch rep 3,27. Đối chiếu
  tay: (54,4522 + 44,6464)/6 = 16,52 ✓.

## §4. B-verify / tone / FPS
- B main-only (09:31:07–09:34:22Z): build exit 0, probe
  17/17, 0 INVALID, merge 15 snapshot. Static 2,0376 (ĐẠT
  neo); stab10 mean 17,88 (TRONG dải 16,69–19,46); stab15
  mean 16,51; stab21 mean 15,87; bal mean 17,41; stab9v
  16,75; none 1,85. FPS off 36,75/stab10 11,44 = 0,31×
  SẠCH.
- Tone a + b trên staging B (analyze/max exit 0): stereo
  max 0,045275 dB ≤ 0,055; vid max 0,034548 dB ≤ 0,12;
  loop-wrap 0; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests291.sh`: test 291 4/4 PASS, hồi quy
  245–291, TOTAL-OK-LINES 316, FAIL=0 (log tests291.log).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AF rep1/rep2, B); COPY_DIST=0.
  exp-traj291 exit 0 cả 3 run.

## §6. Lỗi kit (tự báo)
- compare-seek AF rep1 exit 1: script seek chép từ AE còn
  đường headed-parity-runAD (sed AE→AF không bắt AD) — sửa
  trước rep2, compare-seek rep2/B exit 0; không ảnh hưởng
  số MAE main/OLD.
- watch-flag291.sh mất quyền +x khi chép kit (Permission
  denied ở AF rep1 main+seek) — chmod trước rep2; gate
  chính của run script/probe vẫn chạy, không ghi nào lọt
  cửa theo kiểm của lane.
- Tone lần đầu exit 1 (tone/web thiếu dist/ — cấu trúc
  staging chép sai), sửa cấu trúc rồi a/b exit 0; không số
  đo nào lấy từ lần lỗi.
- Manifest probe không ghi phaseAF (chỉ ghi một số cờ cũ) —
  cờ run xác minh qua log consts của run291.sh (grep verify
  từng cờ trước build, exit 1 nếu sai), không qua manifest.
- Nhãn FPS sạch trong means script còn ghi "(261-273)"
  (chuỗi cũ trong kit) — số run sạch script in 28 gồm 1 run
  sạch mới đợt này (B 0,31×); báo riêng ở §0/§4.

## §7. Gate / boot (chi tiết để P3/T4 quét độc lập)
- Bench offline + prereg 08:36–08:40Z khi gate CLEAR (mọi
  ghi gate-check `|| exit 1`); lần patch source lúc 08:41Z
  bị gate chặn (DECODE marker lên ~08:40Z ở /tmp + repo-1 +
  hidden_files, mtime marker 08:44Z), không ghi. Marker mất
  09:13:59Z; gate CLEAR ổn định hai lần (09:14:05Z,
  09:14:50Z) rồi mới patch/kit 09:15Z và chạy AF rep1
  09:15:42Z. Không marker W1 nào hiện trong các run AF/B/
  tone theo kiểm của lane; mọi gate-check trong run CLEAR.
- Boot lúc đóng lane: uptime -s 08:35:06Z
  0fb50db0-77ee-47e0-ba54-75d1565067ac. Mọi lệnh ghi đều có
  gate-check `|| exit 1` thật đứng trước.

## §8. File đổi / stage
Paths `phase9-round291-p1.txt` (NUL-delimited, 4 entry text,
không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview291P1.test.ts
- docs/PHASE9_ROUND291_P1_LIMITS.md
- docs/PHASE9_ROUND291_P1_LIMITS.md.done
Kit đo ở hidden_files/round291-p1/ (prereg, bench, log,
means, tone) — không vào paths. KHÔNG push, không
release/tag.

## §9. Bàn giao
- H1 VẪN MỞ. Q 15,62 vẫn tốt nhất, cách bar ≤15 là 0,62.
  Arm đã bác: R (kernel), S (timing), T (zoom), U
  (shrinkage), V (span thu hẹp), W (gộp block inlier-mean),
  X (hình học block 26×20), Y (anchor re-anchoring — sát
  nhất, +0,15), Z (đa-baseline, +2,78), AA (sub-pixel trên
  Q, +1,80), AB (đối xứng fwd/bwd, +0,98), AC (metric SSD,
  +2,99), AD (Lucas–Kanade toàn cục, +0,65), AE (correction
  deadband 0,2px, +1,28), AF (phase correlation FFT,
  +0,90 — trục estimator toàn cục tần số đóng ở dạng này;
  chi phí FFT + lệch rep 3,27 là điểm yếu kèm theo). Cờ AF
  giữ false; không bật Q/AF mặc định — parent/P4 quyết.
- Pooled B tập HỢP: rep B-291 17,88 TRONG dải
  16,69–19,46 — parent/P4 quyết cộng (HỢP chính hiện GIỮ
  25 run/18,66; B-283/B-287/B-289/B-290 đã loại).
- FPS sạch đợt này: B 0,31× (1 run sạch mới); AF rep1/rep2
  không sạch (off < 18).
