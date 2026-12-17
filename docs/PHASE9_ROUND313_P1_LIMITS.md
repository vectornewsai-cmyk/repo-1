# PHASE9_ROUND313_P1_LIMITS — P1-313 (Editing Core — H1 arm BA / B-verify / tone / FPS)

Đợt 313 mở sched 11:35:51Z 16/12/2026; FREEZE 13:35Z; hạn cứng
14:35Z. P1-313 (§14.2(q)-312): H1 arm khác mọi trục đã đóng
(gồm gamma γ=2); Q 15,62 tốt nhất; cờ false giữ nguyên +
B-verify/tone/FPS; nộp đủ 3 cờ trước FREEZE, gate-check mọi ghi
kể cả proto. Boot 186daf4c-3b63-4a1e-8c56-174db0c7865a
(uptime -s 11:23:24Z) suốt lane, không reboot. Kit clone +
proto313 ghi 11:41–11:45Z khi gate CLEAR; DECODE-MEASURING
birth 11:47:56Z, marker biến mất quan sát 12:21:51Z, gate CLEAR
12:22:02Z. PREREGISTRATION round313-p1/PREREG-313.md TRƯỚC run
browser đầu tiên (sau bench offline tươi).

## §0. Verdict
- **Arm BA (Q + guided filter tự dẫn r=2, eps=100) — BÁC theo
  prereg. H1 VẪN MỞ, Q 15,62 vẫn tốt nhất.** Trục mô hình tuyến
  tính cục bộ (q=mean(a)·I+mean(b)) không nằm trong danh sách đã
  đóng (q)-312, khác NLM AY (tự tương đồng patch), median AM,
  CLAHE AX/gamma AZ (photometric). Pooled OLD stab10 **17,63**
  (sd 1,69, khoảng 15,33–19,37, **n=5**; rep1 18,53, rep2 17,03
  — lệch rep 1,50) vs bar ≤15, vs Q 15,62 (**+2,01**); stab9v
  pooled **16,29** tệ hơn Q 15,54; bal 17,30. **INVALID chính
  stab10 = 1** (rep1 stab10-t1 tracked 7 <8, probe MAIN exit 0
  cả 2 rep). Trục guided r2/eps100 đóng ở dạng này. Cờ
  `STABILIZE_GUIDED_BA=false`; mọi cờ arm khác false (chỉ
  BLUR_HALF_RES=true); stabilizePreview.ts md5 37818042.
- **B-verify — HOÀN THÀNH nhưng stab10 NGOÀI DẢI.** B main rep1
  exit 0, probe MAIN exit 0: static OLD **2,0369** (trong
  2,037±0,001), stab10 mean **20,78** (21,094/24,037/17,202 —
  **ngoài dải 16,69–19,46**, vượt trần +1,32), stab9v 19,09,
  bal 19,06. Bundle staging B `index-Y0EnfW16.js` 1.863.809 B.
  **Đề xuất KHÔNG cộng HỢP chính** (giữ 35) vì ngoài dải —
  parent/P4 quyết.
- **Tone — ĐẠT (a/b trên dist index-Y0EnfW16.js, cổng
  5393/5394; dist không còn DsQD9ZZ3 khi lane đo — tự khai §6).**
  Stereo max ngoài cửa sổ đầu **0,045759 dB** ≤ 0,055 (0/28
  vượt); vid max **0,032228 dB** ≤ 0,12 (0/14); UI 5/5 cả hai.
- **FPS — 2 run sạch mới.** BA rep1 off 10,18 không sạch; **BA
  rep2 off 28,66 sạch, tỉ lệ stab/off 0,83; B off 33,34 sạch,
  tỉ lệ 0,65** (means-313 exit 0). Pooled chính parent/P4
  quyết. Vẫn KHÔNG ĐẠT 1,00×.

## §1. PREREGISTRATION arm BA (tóm tắt, PREREG-313.md)
Nền Q nguyên vẹn; chỉ đổi estimateTranslation:
stabilizeGuidedTranslation (guided tự dẫn r=2 eps=100, box biên
kẹp qua integral image, rồi block SAD bàn cờ 20×18 ±12 trung vị
nguyên vẹn; texture luma gốc <1,0 → (0,0) confidence 0, null →
fallback block cũ). Tham số khóa trước browser (proto313 gate
CLEAR 11:41:58Z + 11:42:46Z, exit 0 11:45:16Z): baseQ gap1
18,96/28,21 gap2 18,35/20,96 gap5 11,71/17,69; pyramid refine
r2/r3/r4/r6 trùng hệt baseQ mọi gap (coarse-only x2 snap
28,17/11,92/8,78); guided r2 e100 gap1 19,23/32,98 gap2
12,20/13,52 gap5 11,31/17,37 — cân bằng nhất họ
guided/bilateral/posterize. Bench tươi 313 (hàm source thật,
gate CLEAR, exit 0 12:26:43Z): baseQ gap1 11,63/20,56, gap2
18,44/21,38, gap5 11,71/17,69 total 2.098 ms; BA gap1
27,19/42,66, gap2 9,92/12,78, gap5 11,31/17,37 total 2.700 ms
— caveat gap1 bench tệ hơn base/proto, giữ nguyên tiêu chí.
Tiêu chí: ĐẠT ≤15 INVALID≤1; TỐT HƠN Q <15,62 stab9v≤15,54;
BÁC ≥15,62; pooled rep1+rep2 main-only (DECODE ăn giờ), không
chọn rep/tham số.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts`: thêm
   STABILIZE_GUIDED_BA=false + RADIUS=2 + EPS=100 +
   stabilizeBoxMeanEdge + stabilizeGuidedFrame +
   stabilizeGuidedTranslation + nhánh estimateTranslation trước
   GAMMA_AZ (texture<1,0 → (0,0) conf 0; null → fallback
   block). md5 37818042.
2. `apps/web/src/lib/stabilizePreview313P1.test.ts` mới, 4
   check: cờ GUIDED_BA + mọi cờ arm cũ false, r/eps; khung
   guided hữu hạn + giống hệt dịch 0, hỏng null, phẳng 128 →
   128; khôi phục dịch (2,−1) trong 1px, cờ tắt estimate
   nguyên; dịch ngược đổi dấu + kẹp ±maxShift.

## §3. Số đo arm BA
Bundle BA staging `index-CE1rft5j.js` 1.864.854 B (build exit 0
cả 2 rep, COPY_DIST=0).
- BA rep1 main-only 12:28:24–12:35:32Z exit 0, probe MAIN exit
  0: stab10 mean 18,53 (t1 INVALID tracked 7; t2 18,560, t3
  18,500), stab15 15,17, stab21 14,29, bal 18,26, none 1,79;
  static OLD 2,0375; FPS off 10,18 không sạch, stab 3,91 tỉ lệ
  0,38, rfMean stab 85,41 ms.
- BA rep2 main-only tới 12:40:50Z exit 0, probe MAIN exit 0:
  stab10 mean 17,03 (19,372/16,387/15,332), stab15 16,05,
  stab21 16,77, bal 16,65, none 13,69; static OLD 2,0377; FPS
  off 28,66 **sạch**, stab 23,73 tỉ lệ **0,83**, rfMean 26,14
  ms.
- Pooled (means-313-p1.py exit 0): stab10 **17,63** (sd 1,69,
  n=5), stab9v **16,29**, bal 17,30. INVALID chính 1.

## §4. B-verify / tone / FPS
- B main-only tới 12:45:37Z exit 0, probe MAIN exit 0: static
  2,0369, stab10 20,78 **NGOÀI dải 16,69–19,46**, stab9v 19,09,
  bal 19,06; bundle Y0EnfW16 1.863.809 B. FPS off 33,34
  **sạch**, stab 21,56 tỉ lệ **0,65**, rfMean 15,61 ms.
- Tone a tới 12:48:38Z, b + analyze/max exit 0 tới 12:49:50Z:
  stereo max 0,045759 dB 0/28, vid max 0,032228 dB 0/14, UI
  5/5+5/5.
- FPS 2 run sạch mới (BA rep2 0,83; B 0,65).

## §5. Kiểm chứng độc lập
- Unit tests run-tests313.sh exit 0 tới 12:28:02Z: test 313 4
  PASS, hồi quy PASS toàn bộ; tổng 393 ok-lines.
- Build exit 0 cả BA rep1/rep2/B staging; tsc không chạy riêng
  đợt này (build vite + esbuild tests PASS) — không khẳng định
  tsc xanh.
- merge/compare/exp-traj/compare-OLD exit 0 BA rep1/rep2/B
  (main-only, không seek; compare-seek exit 1 như tiền lệ
  main-only); means lần đầu exit 1 thiếu run-BA-rep1.log (log
  stdout tên -stdout), copy sang tên means kỳ vọng rồi exit 0.

## §6. Lỗi kit / ứng viên (tự báo)
- **Ứng viên ghi-trong-cửa tự khai: 0.** Clone kit + proto313
  ghi/chạy 11:41–11:45Z khi gate CLEAR quan sát trực tiếp
  (trước marker birth 11:47:56Z; proto exit 0 11:45:16Z, không
  ghi file khi chạy). Trong cửa DECODE chỉ poll marker
  read-only. Mọi ghi sau GO gate-check `|| exit 1` cùng lệnh
  (gate313 20 marker).
- Dist khi đo tone là index-Y0EnfW16.js (bundle B, mtime
  11:41Z — trước lane đo, lane không copy dist COPY_DIST=0 mọi
  run), không phải DsQD9ZZ3 của neo 312 — ghi nguyên.
- BA rep1 INVALID stab10-t1 + B stab10 ngoài dải — ghi nguyên,
  không chọn lại rep/run.
- Means FPS tổng in nhãn cũ "261-273/49 run" (script clone) —
  lane chỉ khẳng định 2 run sạch mới, pooled chính parent/P4.

## §7. Gate / boot / process redirect
Clone kit 11:41:33Z, proto 11:41:58–11:45:16Z (gate CLEAR,
exit 0), DECODE birth 11:47:56Z, poll read-only, marker biến
mất quan sát 12:21:51Z, gate CLEAR 12:22:02Z, kit adapt +
patch + test/prereg 12:22–12:26Z, bench 12:26:43Z, tests tới
12:28:02Z, BA rep1 12:28:24–12:35:32Z, BA rep2 tới 12:40:50Z,
B tới 12:45:37Z, tone 12:46–12:49:50Z, means exit 0 sau đó.
Không marker W1 hiện theo gate-check của lane. Redirect đều
foreground gate-check cùng lệnh; không tee/process-
substitution. Boot đóng lane: 186daf4c (uptime -s 11:23:24Z).

## §8. File đổi / stage
Paths `phase9-round313-p1.txt` (NUL-delimited, 4 entry text):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview313P1.test.ts
- docs/PHASE9_ROUND313_P1_LIMITS.md
- docs/PHASE9_ROUND313_P1_LIMITS.md.done
LIMITS cũng nộp hidden_files/round313-p1/P1_LIMITS.md (+.done);
kit đo hidden_files/round313-p1/ không vào paths. KHÔNG push.

## §9. Bàn giao
H1 VẪN MỞ, Q 15,62 tốt nhất cách bar 0,62. Arm BA guided
r2/eps100 BÁC (pooled 17,63 n=5, +2,01 vs Q, INVALID chính 1 —
trục guided đóng ở dạng này). B-313 hoàn thành nhưng stab10
20,78 NGOÀI dải (static 2,0369) — đề xuất KHÔNG cộng HỢP chính
(giữ 35), parent/P4 quyết; FPS 2 run sạch mới BA 0,83 + B
0,65. Tone ĐẠT 0,045759/0,032228 dB. Nộp trước FREEZE 13:35Z.
