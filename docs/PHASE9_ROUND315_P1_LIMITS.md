# PHASE9_ROUND315_P1_LIMITS — P1-315 (Editing Core — H1 arm BC / B-verify / tone / FPS)

Đợt 315 mở sched 17:35:51Z 16/12/2026; FREEZE 19:35Z; hạn cứng
20:35Z. P1-315 (§14.2(q)-314): H1 arm khác mọi trục đã đóng
(gồm guided r2/eps100 + Perona–Malik K40/iter5); Q 15,62 tốt nhất;
cờ false giữ nguyên + B-verify/tone/FPS; nộp đủ 3 cờ trước FREEZE,
gate-check mọi ghi kể cả proto. Boot 54ee29a0-2f49-45cc-993f-
fd5ec29f3704 (uptime -s 17:34:16Z) suốt đợt, không reboot phía
lane quan sát. Clone kit + proto315 ghi/chạy khi gate CLEAR
17:38:09–17:38:48Z; DECODE-MEASURING đã hiện trước 17:42:06Z,
marker biến mất quan sát 18:18:25Z, gate CLEAR 18:18:25Z. Patch
source + test + PREREG-315 ghi sau GO 18:19:03Z, vẫn TRƯỚC run
browser đầu tiên (bench tươi 18:19:10–18:19:19Z).

## §0. Verdict (ĐỀ XUẤT, parent FINAL)
- **Arm BC (Q + domain-transform recursive filter Gastal–Oliveira
  sigmaS=60, sigmaR=25, 3 iter) — BÁC theo prereg. H1 VẪN MỞ, Q
  15,62 vẫn tốt nhất.** Trục lọc đệ quy IIR biến đổi miền theo
  gradient guide không nằm trong danh sách đã đóng (q)-314, khác
  guided BA (mô hình tuyến tính cục bộ), PM BB (PDE khuếch tán),
  NLM AY (tự tương đồng patch). Pooled OLD stab10 **17,52** (sd
  1,79, khoảng 15,85–21,00, **n=6**; rep1 17,91, rep2 17,13 —
  lệch rep 0,78) vs bar ≤15, vs Q 15,62 (**+1,90**); stab9v pooled
  **16,54** tệ hơn Q 15,54; bal 16,45. **INVALID chính stab10 =
  0** (probe MAIN exit 0 cả 2 rep). Trục domain-transform
  ss60/sr25/iter3 đóng ở dạng này. Cờ `STABILIZE_DT_BC=false`;
  mọi cờ arm khác false (chỉ BLUR_HALF_RES=true);
  stabilizePreview.ts md5 14821705.
- **B-verify — HOÀN THÀNH, stab10 TRONG DẢI.** B main rep1 exit
  0, probe MAIN exit 0: static OLD **2,0369** (trong
  2,037±0,001), stab10 mean **18,59** (18,476/17,368/19,934 —
  **trong dải 16,69–19,46**), stab9v 16,88, bal 18,33. Bundle
  staging B `index-Y0EnfW16.js` 1.863.809 B (trùng bundle neo
  314). **Đề xuất cộng HỢP chính** (36 → 37) — parent/P4 quyết.
- **Tone — ĐẠT (a/b trên dist index-Y0EnfW16.js, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,049017 dB** ≤
  0,055 (0/28 vượt); vid max **0,044085 dB** ≤ 0,12 (0/14); UI
  5/5 cả hai.
- **FPS — 2 run sạch mới.** BC rep1 off 7,44 không sạch; **BC
  rep2 off 24,34 sạch, tỉ lệ stab/off 0,48**; **B off 19,56
  sạch, tỉ lệ 0,42** (means-315 exit 0). Pooled chính parent/P4
  quyết. Vẫn KHÔNG ĐẠT 1,00×.

## §1. PREREGISTRATION arm BC (tóm tắt, PREREG-315.md)
Nền Q nguyên vẹn; chỉ đổi estimateTranslation:
stabilizeDomainTransformTranslation (lọc đệ quy IIR 1D ngang/dọc,
a=exp(-sqrt(2)*(1+sigmaS/sigmaR*|dI|)/sigmaH),
sigmaH=sigmaS*sqrt(3)*2^(N-1-i)/sqrt(4^N-1), sigmaS=60,
sigmaR=25, N=3, guide=luma gốc, rồi block SAD bàn cờ 20×18 ±12
trung vị nguyên vẹn; texture luma gốc <1,0 → (0,0) confidence 0,
null → fallback block cũ). Tham số khóa trước browser (proto315
gate CLEAR 17:38:48Z, exit 0): baseQ gap1 18,96/28,21 gap2
18,35/20,96 gap5 11,71/17,69; domainT ss60/sr25 gap1 8,95/12,55
gap2 18,44/21,96 gap5 10,15/12,11 — cân bằng nhất họ TV-
Chambolle(lam8/16/32)/domainT(ss30sr15,ss30sr40)/DCT8
(thr40/100/200)/SLIC(S8m20,S8m40,S6m30)/mean-shift(hr15/25)/ASF
open-close r1r2/Retinex(r8,r4). Bench tươi 315 (hàm source thật,
gate CLEAR 18:19:10Z, exit 0 18:19:19Z): baseQ gap1 11,63/20,56,
gap2 18,44/21,38, gap5 11,71/17,69 total 1.075 ms; BC gap1
8,73/18,94, gap2 18,44/24,62, gap5 10,15/16,17 total 6.833 ms —
caveat m bench tệ hơn proto, giữ nguyên tiêu chí. Tiêu chí: ĐẠT
≤15 INVALID≤1; TỐT HƠN Q <15,62 stab9v≤15,54; BÁC ≥15,62;
pooled rep1+rep2 main-only (DECODE ăn giờ), không chọn
rep/tham số.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts`: thêm
   STABILIZE_DT_BC=false + SIGMA_S=60 + SIGMA_R=25 + ITER=3 +
   stabilizeDomainTransformFrame +
   stabilizeDomainTransformTranslation + nhánh
   estimateTranslation trước PM_BB (texture<1,0 → (0,0) conf 0;
   null → fallback block). md5 14821705.
2. `apps/web/src/lib/stabilizePreview315P1.test.ts` mới, 4
   check: cờ DT_BC + mọi cờ arm cũ false, ss/sr/iter; khung DT
   hữu hạn + giống hệt dịch 0, hỏng null, phẳng 128 → 128; khôi
   phục dịch (2,−1) trong 1px, cờ tắt estimate nguyên; dịch
   ngược đổi dấu + kẹp ±maxShift.

## §3. Số đo arm BC
Bundle BC staging `index-CWlSTFaT.js` 1.864.990 B (build exit 0
cả 2 rep, COPY_DIST=0).
- BC rep1 main-only 18:20:50–18:28:31Z exit 0, probe MAIN exit
  0: stab10 mean 17,91 (16,881/20,998/15,851), stab15 16,25,
  stab21 14,98, bal 17,48, none 20,74; static OLD 2,0376; FPS
  off 7,44 không sạch, stab 2,09 tỉ lệ 0,28, rfMean stab
  173,87 ms.
- BC rep2 main-only 18:28:41–18:35:05Z exit 0, probe MAIN exit
  0: stab10 mean 17,13 (17,072/16,788/17,517), stab15 16,20,
  stab21 16,74, bal 15,43, none 2,07; static OLD 2,0369; FPS
  off 24,34 **sạch**, stab 11,68 tỉ lệ **0,48**, rfMean 47,71
  ms.
- Pooled (means-315-p1.py exit 0): stab10 **17,52** (sd 1,79,
  n=6), stab9v **16,54**, bal 16,45. INVALID chính 0.

## §4. B-verify / tone / FPS
- B main-only 18:35:13–18:39:24Z exit 0, probe MAIN exit 0:
  static 2,0369, stab10 18,59 **TRONG dải 16,69–19,46**, stab9v
  16,88, bal 18,33; bundle Y0EnfW16 1.863.809 B. FPS off 19,56
  **sạch**, stab 8,16 tỉ lệ **0,42**, rfMean 43,91 ms.
- Tone a 18:39:57–~18:40:52Z, b tới 18:41:40Z, analyze/max
  exit 0: stereo max 0,049017 dB 0/28, vid max 0,044085 dB
  0/14, UI 5/5+5/5.
- FPS 2 run sạch mới (BC rep2 0,48; B 0,42; BC rep1 không
  sạch).

## §5. Kiểm chứng độc lập
- Unit tests run-tests315.sh exit 1 tới 18:20:18Z: test 315 4
  PASS; tổng 398 ok-lines; **test 246 FAIL timing** (tỉ lệ tăng
  tốc 1,46× < 2× dưới tải) — chạy lại riêng test246 exit 0
  18:42:35Z (10 PASS), flake tải, ghi nguyên cả hai.
- Build exit 0 cả BC rep1/rep2/B staging; tsc không chạy riêng
  đợt này (build vite + esbuild tests) — không khẳng định tsc
  xanh.
- merge/compare/exp-traj exit 0 BC rep1/rep2/B (main-only,
  không seek; compare-seek exit 1 như tiền lệ main-only);
  means exit 0 sau khi copy log stdout sang tên run-*.log means
  kỳ vọng.

## §6. Lỗi kit / ứng viên (tự báo)
- **Ứng viên ghi-trong-cửa tự khai: 0.** Clone kit + proto315
  ghi/chạy 17:38:09–17:38:48Z khi gate CLEAR quan sát trực
  tiếp (trước DECODE marker hiện trước 17:42:06Z). Trong cửa
  DECODE chỉ poll marker read-only (marker biến mất quan sát
  18:18:25Z); patch/test/PREREG ghi sau GO 18:19:03Z. Mọi ghi
  gate-check `|| exit 1` cùng lệnh (gate315 20 marker). Không
  marker W1 hiện theo gate-check của lane tới lúc nộp.
- BC rep1 FPS off sập (7,44 <18) do tải máy — không run FPS
  sạch phía rep1, ghi nguyên, không chọn lại rep/run.
- Means FPS tổng in nhãn cũ "261-273/52 run" (script clone) —
  lane chỉ khẳng định 2 run sạch mới, pooled chính parent/P4.
- Test 246 FAIL timing lần đầu, PASS khi chạy lại riêng — xem
  §5, không giấu.

## §7. Gate / boot / process redirect
Clone kit 17:38:09Z, proto gate CLEAR 17:38:48Z exit 0, DECODE
marker hiện trước 17:42:06Z, poll read-only, marker biến mất
quan sát 18:18:25Z gate CLEAR, patch/prereg 18:19:03Z, bench
18:19:10–18:19:19Z, tests tới 18:20:18Z, BC rep1
18:20:50–18:28:31Z, BC rep2 18:28:41–18:35:05Z, B
18:35:13–18:39:24Z, tone 18:39:57–18:41:40Z, means/analyze/max
exit 0 18:41:47–18:41:50Z, test246 rerun exit 0 18:42:35Z.
Không marker W1 hiện theo gate-check của lane. Redirect đều
foreground gate-check cùng lệnh; không tee/process-
substitution. Boot đóng lane: 54ee29a0 (uptime -s 17:34:16Z).

## §8. File đổi / stage
Paths `phase9-round315-p1.txt` (NUL-delimited, 4 entry text):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview315P1.test.ts
- docs/PHASE9_ROUND315_P1_LIMITS.md
- docs/PHASE9_ROUND315_P1_LIMITS.md.done
LIMITS cũng nộp hidden_files/round315-p1/P1_LIMITS.md (+.done);
kit đo hidden_files/round315-p1/ không vào paths. KHÔNG push.

## §9. Bàn giao
H1 VẪN MỞ, Q 15,62 tốt nhất cách bar 0,62. Arm BC domain-
transform ss60/sr25/iter3 BÁC (pooled 17,52 n=6, +1,90 vs Q,
INVALID chính 0 — trục DT đóng ở dạng này). B-315 hoàn thành
stab10 18,59 TRONG dải (static 2,0369) — đề xuất cộng HỢP chính
36 → 37, parent/P4 quyết; FPS 2 run sạch mới BC rep2 0,48 + B
0,42. Tone ĐẠT 0,049017/0,044085 dB. Nộp trước FREEZE 19:35Z.
