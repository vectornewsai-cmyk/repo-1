# PHASE9_ROUND312_P1_LIMITS — P1-312 (Editing Core — H1 arm AZ / B-verify / tone / FPS)

Đợt 312 mở sched 08:35:51Z 16/12/2026; FREEZE 10:35Z; hạn cứng
11:35Z. P1-312 (§14.2(q)-311): H1 arm khác mọi trục đã đóng;
Q 15,62 tốt nhất; cờ false giữ nguyên + B-verify/tone/FPS;
nộp đủ 3 cờ trước FREEZE. Boot worker 8be502ea (uptime -s
08:35:01Z); REBOOT 09:37:57Z → boot fa341ec0 (ngay sau DECODE GO,
trước patch — không run nào bị giết). Kit clone + proto312 ghi
08:38–08:39Z khi gate CLEAR; DECODE-MEASURING birth 08:44:26Z,
BLOCKED quan sát 08:44:32Z, CLEAR quan sát 09:36:23Z.
PREREGISTRATION round312-p1/PREREG-312.md TRƯỚC run browser đầu
tiên (sau bench offline tươi).

## §0. Verdict
- **Arm AZ (Q + gamma photometric toàn cục γ=2,0, LUT 256) —
  BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn tốt nhất.** Trục trọng
  số sáng/tối đơn điệu toàn cục không nằm trong danh sách đã
  đóng (q)-311, khác CLAHE AX (CDF cục bộ tile) và NLM AY.
  Pooled OLD stab10 **15,98** (sd 2,70, khoảng 12,13–20,09,
  n=6; rep1 18,00, rep2 13,95 — lệch rep 4,06) vs bar ≤15,
  vs Q 15,62 (**+0,36**); stab9v pooled **16,78** tệ hơn Q
  15,54; bal 15,01. **INVALID chính stab10 = 0** (probe MAIN
  exit 0 cả 2 rep, 0 mae null). Gần Q nhất trong các arm gần
  đây nhưng vẫn bác; phương sai rep lớn. Search 13,53/4,84
  ms/lần (load), không sập paints kiểu NLM. Trục gamma γ=2
  đóng ở dạng này. Cờ `STABILIZE_GAMMA_AZ=false`; mọi cờ arm
  khác false (chỉ BLUR_HALF_RES=true); stabilizePreview.ts
  md5 31b3840f.
- **B-verify — HOÀN THÀNH nhưng stab10 NGOÀI DẢI.** B main rep1
  exit 0, probe MAIN exit 0: static OLD **2,0368** (trong
  2,037±0,001), stab10 mean **21,66** (23,955/20,186/20,851 —
  **ngoài dải 16,69–19,46**, vượt trần +2,20), stab9v 18,70,
  bal 18,33. Bundle staging B `index-Y0EnfW16.js` 1.863.809 B.
  **Đề xuất KHÔNG cộng HỢP chính** (giữ 35) vì ngoài dải —
  parent/P4 quyết.
- **Tone — ĐẠT (a/b trên dist index-DsQD9ZZ3.js, cổng
  5393/5394; dist không còn Dv4FYc5Y khi lane đo — tự khai §6).**
  Stereo max ngoài cửa sổ đầu **0,046480 dB** ≤ 0,055 (0/28
  vượt); vid max **0,043994 dB** ≤ 0,12 (0/14); UI 5/5 cả hai.
- **FPS — 2 run sạch mới.** AZ rep1 off 8,05 không sạch; **AZ
  rep2 off 19,60 sạch, tỉ lệ stab/off 0,76; B off 22,22 sạch,
  tỉ lệ 0,43** (means-312 exit 0). Pooled chính parent/P4
  quyết. Vẫn KHÔNG ĐẠT 1,00×.

## §1. PREREGISTRATION arm AZ (tóm tắt, PREREG-312.md)
Nền Q nguyên vẹn; chỉ đổi estimateTranslation:
stabilizeGammaTranslation (γ=2,0 LUT 256 kẹp 0..255, rồi block
SAD bàn cờ 20×18 ±12 trung vị nguyên vẹn; texture luma gốc
<1,0 → (0,0) confidence 0, null → fallback block cũ). γ khóa
trước browser (proto312 gate CLEAR 08:39:38Z: gamma2 gap1
13,23/22,13, gap2 13,42/16,10, gap5 11,71/17,69 — cân bằng
nhất họ bilateral/guided/Perona-Malik/gamma/log/grad-aux;
baseQ proto 18,96/18,35/11,71; proto timeout 240 s sau grad
s2, s4/Retinex/unsharp chưa chạy). Bench tươi 312 (hàm source
thật, gate CLEAR 09:42:57Z, exit 0): baseQ gap1 11,63/20,56,
gap2 18,44/21,38, gap5 11,71/17,69 total 2.088 ms; AZ gap1
17,66/29,70, gap2 9,92/10,11, gap5 11,71/17,69 total 3.019 ms
— caveat gap1 bench tệ hơn base, giữ nguyên tiêu chí.
Tiêu chí: ĐẠT ≤15 INVALID≤1; TỐT HƠN Q <15,62 stab9v≤15,54;
BÁC ≥15,62; pooled rep1+rep2 main-only (DECODE ăn giờ), n=6,
không chọn rep/γ.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts`: thêm
   STABILIZE_GAMMA_AZ=false + GAMMA=2 + LUT 256 +
   stabilizeGammaFrame + stabilizeGammaTranslation + nhánh
   estimateTranslation trước NLM_AY (texture<1,0 → (0,0)
   conf 0; null → fallback block). md5 31b3840f.
2. `apps/web/src/lib/stabilizePreview312P1.test.ts` mới, 4
   check: cờ GAMMA_AZ + mọi cờ arm cũ false, γ/LUT đơn điệu;
   khung gamma hữu hạn + giống hệt dịch 0, hỏng null, phẳng
   128 → LUT[128]; khôi phục dịch (2,−1) trong 1px, cờ tắt
   estimate nguyên; dịch ngược đổi dấu + kẹp ±maxShift.

## §3. Số đo arm AZ
Bundle AZ staging `index-Cy6DyxJo.js` 1.864.134 B (build exit
0 cả 2 rep, COPY_DIST=0).
- AZ rep1 main-only 09:44:52–09:51:53Z exit 0, probe MAIN
  exit 0: stab10 mean 18,00 (20,086/16,600/17,325), stab15
  16,42, stab21 17,54, bal 15,30, none 20,74; static OLD
  2,0371; FPS off 8,05 không sạch, stab 7,77 tỉ lệ 0,97,
  search 13,53 ms/lần.
- AZ rep2 main-only 09:52:05–09:56:24Z exit 0, probe MAIN
  exit 0: stab10 mean 13,95 (12,134/15,130/14,578), stab15
  16,32, stab21 18,46, bal 14,72, none 2,07; static OLD
  2,0375; FPS off 19,60 **sạch**, stab 14,99 tỉ lệ **0,76**,
  search 4,84 ms/lần.
- Pooled (means-312-p1.py exit 0): stab10 **15,98** (sd
  2,70, n=6), stab9v **16,78**, bal 15,01. INVALID chính 0.

## §4. B-verify / tone / FPS
- B main-only 09:56:38–10:02:12Z exit 0, probe MAIN exit 0:
  static 2,0368, stab10 21,66 **NGOÀI dải 16,69–19,46**,
  stab9v 18,70, bal 18,33; bundle Y0EnfW16 1.863.809 B. FPS
  off 22,22 **sạch**, stab 9,58 tỉ lệ **0,43**, search 9,34
  ms/lần.
- Tone a 10:03:17–10:04:03Z, b 10:04:12–10:04:56Z,
  analyze/max exit 0 (sau bổ sung render271-results.json):
  stereo max 0,046480 dB 0/28, vid max 0,043994 dB 0/14,
  UI 5/5+5/5.
- FPS 2 run sạch mới (AZ rep2 0,76; B 0,43).

## §5. Kiểm chứng độc lập
- Unit tests run-tests312.sh 09:43:27–09:44:11Z exit 0: test
  312 4 PASS, hồi quy PASS toàn bộ; tổng 389 ok-lines.
- Build exit 0 cả AZ rep1/rep2/B staging; tsc không chạy
  riêng đợt này (build vite + esbuild tests PASS) — không
  khẳng định tsc xanh.
- merge/compare/exp-traj/compare-OLD exit 0 AZ rep1/rep2/B
  (main-only, không seek; compare-seek exit 1 như tiền lệ
  main-only); means exit 0 (sau sửa means: thêm 311-AY/B +
  312-AZ/B vào RUNS/H311 — bản clone sed 311→312 đã nuốt mất
  hàng 311, means lần đầu exit 1 FileNotFound runAY).

## §6. Lỗi kit / ứng viên (tự báo)
- **Ứng viên ghi-trong-cửa tự khai: 0.** Clone kit + proto312
  ghi 08:38–08:39Z khi gate CLEAR quan sát trực tiếp (trước
  marker birth 08:44:26Z); proto312 chạy 08:39:38Z CLEAR,
  timeout 240 s exit 124 sau grad s2 (không ghi file). Kit
  adapt thử 08:44:32Z bị gate chặn `|| exit 1`, không ghi
  được. Trong cửa DECODE chỉ poll gate read-only. Mọi ghi
  sau GO gate-check `|| exit 1` cùng lệnh.
- Reboot 09:37:57Z (8be502ea → fa341ec0) ngay sau GO
  09:36:23Z, trước kit adapt/patch — không run bị giết.
- Dist khi đo tone là index-DsQD9ZZ3.js (bundle B-311), không
  phải Dv4FYc5Y của neo 311 — lane không copy dist
  (COPY_DIST=0 mọi run); ghi nguyên.
- Tone a chạy thiếu PAN294_SUFFIX (env đúng PAN294_SUFFIX,
  không phải PAN271_SUFFIX trong comment) → kết quả ghi
  pan312-results.json, đã đổi tên pan312a-results.json sau
  gate-check; b chạy đúng suffix. Analyze/max lần đầu exit 1
  thiếu render271-results.json, bổ sung từ kit 311 rồi exit 0.
- B stab10 ngoài dải + AZ lệch rep 4,06 — ghi nguyên, không
  chọn lại rep/run.

## §7. Gate / boot / process redirect
Clone kit 08:38:51Z, proto 08:39:33–08:43:38Z (gate CLEAR,
timeout 124), DECODE birth 08:44:26Z BLOCKED quan sát
08:44:32Z, poll read-only, CLEAR quan sát 09:36:23Z, reboot
09:37:57Z, kit adapt 09:38:07Z, patch 09:40:29Z, test+prereg
09:41:09Z, bench 09:42:57Z, tests 09:43:27–09:44:11Z, AZ
rep1 09:44:52–09:51:53Z, AZ rep2 09:52:05–09:56:24Z, B
09:56:38–10:02:12Z, tone 10:03–10:04Z, means 10:06:16Z.
Không marker W1 hiện theo gate-check của lane. Redirect đều
foreground gate-check cùng lệnh; không tee/process-
substitution. Boot đóng lane: fa341ec0 (uptime -s 09:37:57Z).

## §8. File đổi / stage
Paths `phase9-round312-p1.txt` (NUL-delimited, 4 entry text):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview312P1.test.ts
- docs/PHASE9_ROUND312_P1_LIMITS.md
- docs/PHASE9_ROUND312_P1_LIMITS.md.done
LIMITS cũng nộp hidden_files/round312-p1/P1_LIMITS.md (+.done);
kit đo hidden_files/round312-p1/ không vào paths. KHÔNG push.

## §9. Bàn giao
H1 VẪN MỞ, Q 15,62 tốt nhất cách bar 0,62. Arm AZ gamma γ=2
BÁC (pooled 15,98 n=6, +0,36 vs Q, INVALID chính 0, lệch rep
4,06 — trục gamma đóng ở dạng này). B-312 hoàn thành nhưng
stab10 21,66 NGOÀI dải (static 2,0368) — đề xuất KHÔNG cộng
HỢP chính (giữ 35), parent/P4 quyết; FPS 2 run sạch mới AZ
0,76 + B 0,43. Tone ĐẠT 0,046480/0,043994 dB. Nộp trước
FREEZE 10:35Z.
