# PHASE9_ROUND314_P1_LIMITS — P1-314 (Editing Core — H1 arm BB / B-verify / tone / FPS)

Đợt 314 mở sched 14:35:51Z 16/12/2026; FREEZE 16:35Z; hạn cứng
17:35Z. P1-314 (§14.2(q)-313): H1 arm khác mọi trục đã đóng
(gồm guided r2/eps100); Q 15,62 tốt nhất; cờ false giữ nguyên +
B-verify/tone/FPS; nộp đủ 3 cờ trước FREEZE, gate-check mọi ghi
kể cả proto. Boot mở đợt 041842c6-b9e0-41b7-9e31-7d8c3ce1eec2
(uptime -s 14:35:08Z); reboot giữa cửa DECODE → boot
1e5edbca-ff51-4713-946b-27596ff1679a (uptime -s 15:10:27Z) suốt
phần đo. Kit clone + proto314 + patch source ghi 14:38–14:43:06Z
khi gate CLEAR; DECODE-MEASURING birth 14:43:27Z, marker biến mất
quan sát 15:17:39Z, gate CLEAR 15:17:45Z. PREREGISTRATION
round314-p1/PREREG-314.md TRƯỚC run browser đầu tiên (sau bench
offline tươi).

## §0. Verdict
- **Arm BB (Q + Perona–Malik anisotropic diffusion K=40, 5 iter,
  dt=0,15) — BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn tốt nhất.**
  Trục PDE khuếch tán dị hướng theo gradient không nằm trong danh
  sách đã đóng (q)-313, khác guided BA (mô hình tuyến tính cục
  bộ), NLM AY (tự tương đồng patch), Horn–Schunck AT (flow biến
  phân). Pooled OLD stab10 **17,09** (sd 1,46, khoảng
  15,05–18,53, **n=5**; rep1 17,23, rep2 16,99 — lệch rep 0,25)
  vs bar ≤15, vs Q 15,62 (**+1,47**); stab9v pooled **16,65** tệ
  hơn Q 15,54; bal 16,91. **INVALID chính stab10 = 1** (rep1
  stab10-t1 tracked 7 <8; probe MAIN exit 1 cả 2 rep do INVALID
  phụ stab21-t1/bal-t1 rep1, stab15-t1 rep2). Trục Perona–Malik
  K40/iter5 đóng ở dạng này. Cờ `STABILIZE_PM_BB=false`; mọi cờ
  arm khác false (chỉ BLUR_HALF_RES=true); stabilizePreview.ts
  md5 9cd11a08.
- **B-verify — HOÀN THÀNH, stab10 TRONG DẢI.** B main rep1 exit
  0, probe MAIN exit 0: static OLD **2,0368** (trong
  2,037±0,001), stab10 mean **18,15** (16,823/21,241/16,386 —
  **trong dải 16,69–19,46**), stab9v 17,75, bal 21,02. Bundle
  staging B `index-Y0EnfW16.js` 1.863.809 B (trùng bundle neo
  313). **Đề xuất cộng HỢP chính** (35 → 36) — parent/P4 quyết.
- **Tone — ĐẠT (a/b trên dist index-Y0EnfW16.js, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,046033 dB** ≤
  0,055 (0/28 vượt); vid max **0,045772 dB** ≤ 0,12 (0/14); UI
  5/5 cả hai.
- **FPS — 1 run sạch mới.** BB rep1 off 6,03 + rep2 off 5,47 đều
  không sạch (máy tải nặng); **B off 18,64 sạch, tỉ lệ stab/off
  0,53** (means-314 exit 0). Pooled chính parent/P4 quyết. Vẫn
  KHÔNG ĐẠT 1,00×.

## §1. PREREGISTRATION arm BB (tóm tắt, PREREG-314.md)
Nền Q nguyên vẹn; chỉ đổi estimateTranslation:
stabilizePeronaMalikTranslation (u += dt·Σ exp(-(g/K)²)·g,
K=40, 5 iter, dt=0,15, biên Neumann kẹp, rồi block SAD bàn cờ
20×18 ±12 trung vị nguyên vẹn; texture luma gốc <1,0 → (0,0)
confidence 0, null → fallback block cũ). Tham số khóa trước
browser (proto314 gate CLEAR 14:39:47Z, exit 0 14:41:29Z):
baseQ gap1 18,96/28,21 gap2 18,35/20,96 gap5 11,71/17,69; PM
K40 gap1 17,23/26,98 gap2 15,43/15,59 gap5 14,43/20,02 — cân
bằng nhất họ bilateral(sr15/25/40)/posterize(8/16)/Kuwahara
(r2/r3)/PM(K20)/global-HE/Wiener(nv100/400). Bench tươi 314
(hàm source thật, gate CLEAR, exit 0 15:18:11Z): baseQ gap1
11,63/20,56, gap2 18,44/21,38, gap5 11,71/17,69 total 544 ms;
BB gap1 20,89/27,80, gap2 10,69/12,48, gap5 9,58/16,49 total
1.617 ms — caveat gap1 bench tệ hơn base, giữ nguyên tiêu chí.
Tiêu chí: ĐẠT ≤15 INVALID≤1; TỐT HƠN Q <15,62 stab9v≤15,54;
BÁC ≥15,62; pooled rep1+rep2 main-only (DECODE ăn giờ), không
chọn rep/tham số.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts`: thêm
   STABILIZE_PM_BB=false + K=40 + ITER=5 + DT=0,15 +
   stabilizePeronaMalikFrame + stabilizePeronaMalikTranslation +
   nhánh estimateTranslation trước GUIDED_BA (texture<1,0 →
   (0,0) conf 0; null → fallback block). md5 9cd11a08.
2. `apps/web/src/lib/stabilizePreview314P1.test.ts` mới, 4
   check: cờ PM_BB + mọi cờ arm cũ false, K/iter/dt; khung PM
   hữu hạn + giống hệt dịch 0, hỏng null, phẳng 128 → 128; khôi
   phục dịch (2,−1) trong 1px, cờ tắt estimate nguyên; dịch
   ngược đổi dấu + kẹp ±maxShift.

## §3. Số đo arm BB
Bundle BB staging `index-Bvl1REK6.js` 1.864.459 B (build exit 0
cả 2 rep, COPY_DIST=0).
- BB rep1 main-only 15:19:15–15:28:07Z exit 0, probe MAIN exit
  1 (INVALID stab10-t1 tracked 7, stab21-t1 tracked 6, bal-t1
  tracked 7): stab10 mean 17,23 (t2 18,274, t3 16,196), stab15
  17,06, stab21 14,86, bal 18,27, none 18,30; static OLD
  2,0368; FPS off 6,03 không sạch, stab 2,16 tỉ lệ 0,36,
  rfMean stab 135,62 ms.
- BB rep2 main-only 15:28:28–15:35:42Z exit 0, probe MAIN exit
  1 (INVALID stab15-t1 tracked 7): stab10 mean 16,99
  (17,376/15,052/18,534), stab15 16,54, stab21 16,75, bal
  16,00, none 1,85; static OLD 2,0371; FPS off 5,47 không sạch,
  stab 2,14 tỉ lệ 0,39, rfMean 104,45 ms.
- Pooled (means-314-p1.py exit 0): stab10 **17,09** (sd 1,46,
  n=5), stab9v **16,65**, bal 16,91. INVALID chính 1.

## §4. B-verify / tone / FPS
- B main-only tới 15:39:43Z exit 0, probe MAIN exit 0: static
  2,0368, stab10 18,15 **TRONG dải 16,69–19,46**, stab9v 17,75,
  bal 21,02; bundle Y0EnfW16 1.863.809 B. FPS off 18,64
  **sạch**, stab 9,82 tỉ lệ **0,53**, rfMean 40,01 ms.
- Tone a tới 15:40:39Z, b + analyze/max exit 0 tới 15:41:31Z:
  stereo max 0,046033 dB 0/28, vid max 0,045772 dB 0/14, UI
  5/5+5/5.
- FPS 1 run sạch mới (B 0,53; BB 0 run sạch).

## §5. Kiểm chứng độc lập
- Unit tests run-tests314.sh exit 0 tới 15:18:50Z: test 314 4
  PASS, hồi quy PASS toàn bộ; tổng 397 ok-lines.
- Build exit 0 cả BB rep1/rep2/B staging; tsc không chạy riêng
  đợt này (build vite + esbuild tests PASS) — không khẳng định
  tsc xanh.
- merge/compare/exp-traj/compare-OLD exit 0 BB rep1/rep2/B
  (main-only, không seek; compare-seek exit 1 như tiền lệ
  main-only); means exit 0 sau khi copy log stdout sang tên
  run-*.log means kỳ vọng.

## §6. Lỗi kit / ứng viên (tự báo)
- **Ứng viên ghi-trong-cửa tự khai: 0.** Clone kit + proto314 +
  patch source ghi/chạy 14:38–14:43:06Z khi gate CLEAR quan sát
  trực tiếp (trước marker birth 14:43:27Z — patch xong 21 s
  trước birth, khai rõ). Lệnh ghi test314 + PREREG lúc ~14:43Z
  bị gate-check `|| exit 1` chặn thật (exit 1, 0 file ghi) khi
  marker vừa lên; hai file ghi lại sau GO 15:18:00Z. Trong cửa
  DECODE chỉ poll marker read-only (reboot 15:10:27Z giữa cửa,
  marker còn nguyên sau reboot). Mọi ghi sau GO gate-check
  `|| exit 1` cùng lệnh (gate314 20 marker).
- BB cả 2 rep FPS off sập (<18) do tải máy — không run FPS sạch
  phía BB, ghi nguyên, không chọn lại rep/run.
- Means FPS tổng in nhãn cũ "261-273/50 run" (script clone) —
  lane chỉ khẳng định 1 run sạch mới, pooled chính parent/P4.

## §7. Gate / boot / process redirect
Clone kit 14:38:43Z, proto 14:39:47–14:41:29Z (gate CLEAR,
exit 0), patch source 14:43:06Z, DECODE birth 14:43:27Z, gate
chặn ghi test/prereg, poll read-only, reboot 15:10:27Z (boot
1e5edbca), marker biến mất quan sát 15:17:39Z, gate CLEAR
15:17:45Z, test/prereg 15:18:00Z, bench 15:18:11Z, tests tới
15:18:50Z, BB rep1 15:19:15–15:28:07Z, BB rep2
15:28:28–15:35:42Z, B tới 15:39:43Z, tone 15:39:49–15:41:31Z,
means exit 0 15:41:50Z. Không marker W1 hiện theo gate-check
của lane. Redirect đều foreground gate-check cùng lệnh; không
tee/process-substitution. Boot đóng lane: 1e5edbca (uptime -s
15:10:27Z).

## §8. File đổi / stage
Paths `phase9-round314-p1.txt` (NUL-delimited, 4 entry text):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview314P1.test.ts
- docs/PHASE9_ROUND314_P1_LIMITS.md
- docs/PHASE9_ROUND314_P1_LIMITS.md.done
LIMITS cũng nộp hidden_files/round314-p1/P1_LIMITS.md (+.done);
kit đo hidden_files/round314-p1/ không vào paths. KHÔNG push.

## §9. Bàn giao
H1 VẪN MỞ, Q 15,62 tốt nhất cách bar 0,62. Arm BB Perona–Malik
K40/iter5 BÁC (pooled 17,09 n=5, +1,47 vs Q, INVALID chính 1 —
trục PM đóng ở dạng này). B-314 hoàn thành stab10 18,15 TRONG
dải (static 2,0368) — đề xuất cộng HỢP chính 35 → 36, parent/P4
quyết; FPS 1 run sạch mới B 0,53. Tone ĐẠT
0,046033/0,045772 dB. Nộp trước FREEZE 16:35Z.
