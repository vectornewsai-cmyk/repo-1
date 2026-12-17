# PHASE9_ROUND309_P1_LIMITS — P1-309 (Editing Core — H1 arm AW / B-verify / tone / FPS)

Đợt 309 mở sched 20:35:51Z 15/12/2026; FREEZE 22:35Z; hạn cứng
23:35Z. P1-309 (§14.2(j)(q)-308): H1 arm khác mọi trục đã đóng;
Q 15,62 tốt nhất; cờ false giữ nguyên + B-verify/tone/FPS;
nộp đủ 3 cờ trước FREEZE. Boot đầu lane
4c389910-0d7c-46a3-9169-79290fef5c4e (uptime -s 20:34:59Z);
DECODE marker 20:50:50Z, CLEAR quan sát 21:56:24Z; reboot
21:57:00Z boot 045ef44a-4982-4e85-897f-82c21b6484ce (parent
phán số thứ tự; boot không đổi từ đó tới cuối lane).
PREREGISTRATION round309-p1/PREREG-309.md TRƯỚC run browser đầu
tiên (sau bench offline tươi).

## §0. Verdict
- **Arm AW (Q + GABOR FILTER-BANK MAGNITUDE λ=6 σ=2,5 r=4,
  4 hướng) — BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn tốt nhất.**
  Trục biểu diễn bandpass định hướng Gabor không nằm trong danh
  sách đã đóng (q)-308. Pooled OLD stab10 **19,56** (sd 1,27,
  khoảng 18,41–21,53, n=5; rep1 mean 18,90, rep2 mean 20,00)
  vs bar ≤15, vs Q 15,62 (**+3,94**); stab9v **18,53** tệ hơn
  Q 15,54; bal 17,43. **INVALID chính = 1** (rep1 stab10-t1
  tracked 4; rep2 17/17). Offline gap1 snap 9,00/m 15,39 không
  chuyển thành MAE browser; caveat đăng ký trước (gap2 xấu
  25,01 + chi phí Gabor ~421–610 ms/search trong browser, FPS
  stab 1,57–4,00) là lời giải thích nhất quán (tiền lệ
  AD/AH/AT/AU/AV). Trục Gabor-magnitude λ6 đóng ở dạng này.
  Cờ `STABILIZE_GABOR_AW=false`; mọi cờ arm khác false (kiểm
  trực tiếp: chỉ BLUR_HALF_RES=true như cũ); stabilizePreview.ts
  md5 0cbb3e60 (code AW mới, cờ tắt).
- **B-verify — HOÀN THÀNH, stab10 TRONG DẢI.** B main rep1
  exit 0, 17/17: static OLD **2,0368** (trong 2,037±0,001),
  stab10 mean **19,27** (21,716/15,818/20,281 — trong dải
  16,69–19,46), stab9v 17,91, bal 16,61. Bundle staging B
  `index-Dv4FYc5Y.js` 1.863.604 B (trùng bundle B 288–308, code
  AW tree-shake khi cờ false). Cộng HỢP chính 33 run/18,57 hay
  không parent/P4 quyết, không tự cộng.
- **Tone — ĐẠT (a/b trên dist Dv4FYc5Y, cổng 5393/5394).**
  Stereo max ngoài cửa sổ đầu **0,045455 dB** ≤ 0,055 (0/28
  vượt); vid max **0,047890 dB** ≤ 0,12 (0/14); UI 5/5 cả hai.
- **FPS — 1 run B sạch mới.** B off **36,48** sạch (≥18), tỉ lệ
  stab/off **0,56** — parent/P4 quyết pooled chính, không tự
  cộng. AW rep1 off 16,56 không sạch, AW rep2 off 29,85 sạch
  nhưng tỉ lệ arm 0,13 (chi phí Gabor). Vẫn KHÔNG ĐẠT 1,00×.

## §1. PREREGISTRATION arm AW (tóm tắt, PREREG-309.md)
Nền Q nguyên vẹn; chỉ đổi estimateTranslation:
stabilizeGaborTranslation (4 kênh độ lớn Gabor 0/45/90/135°,
block SAD bàn cờ 20×18 ±12, trung vị; texture luma gốc <1,0 →
(0,0) confidence 0, null → fallback block cũ). λ=6 khóa trước
browser (proto309b: GaborMag λ6 gap1 tốt nhất trong họ λ5/6/8
+ luma+Gabor). Bench offline tươi 309 (bench-309.mjs, hàm
source thật, stdout gate CLEAR 22:04:56Z): baseQ gap1
11,63/20,56, gap2 18,44/21,38, gap5 11,71/17,69; **AW gap1
9,00/15,39 drift 11,3, gap2 25,01/21,65, gap5 9,75/12,10**.
Caveat gap2 xấu + chi phí Gabor + tiền lệ offline tốt browser
bác. Tiêu chí: ĐẠT ≤15 INVALID≤1; TỐT HƠN Q <15,62
stab9v≤15,54; BÁC ≥15,62; pooled rep1+rep2 main-only
(DECODE ăn giờ), không chọn rep/λ lại.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts`: thêm
   STABILIZE_GABOR_AW=false + LAMBDA=6/SIGMA=2,5/RADIUS=4/
   ORIENT=4 + stabilizeGaborMagnitude +
   stabilizeGaborTranslation + nhánh estimateTranslation trước
   PROJ_AV (texture<1,0 → (0,0) conf 0; null → fallback block).
   md5 0cbb3e60.
2. `apps/web/src/lib/stabilizePreview309P1.test.ts` mới, 4 check:
   cờ GABOR_AW + mọi cờ arm cũ false, λ=6/4 hướng; 4 kênh độ
   lớn không âm + khung giống hệt dịch 0, hỏng null; khôi phục
   dịch (2,−1) trong 1px, cờ tắt estimate nguyên; dịch ngược
   đổi dấu + kẹp ±maxShift.

## §3. Số đo arm AW
Bundle AW staging `index-RwBUXHxU.js` 1.865.050 B (build exit 0,
COPY_DIST=0).
- AW rep1 main-only 22:07:49–22:13:16Z exit 0 (probe MAIN
  exit 1, 11/17): stab10 mean 18,90 (t1 INVALID tracked 4;
  t2 19,093/t3 18,712), stab15 17,00, stab21 19,46, bal 19,16
  (bal-t1 INVALID tracked 7; stab15-t1/t2, stab21-t1/t2
  INVALID phụ), none 13,59; static OLD 2,038; FPS off 16,56
  không sạch, stab 1,57, search 609,58 ms/lần.
- AW rep2 main-only 22:13:40–22:17:42Z exit 0 (probe MAIN
  exit 0, 17/17): stab10 mean 20,00 (18,407/21,535/20,071),
  stab15 17,49, stab21 18,04, bal 16,27, none 13,59; static
  OLD 2,0369; FPS off 29,85 sạch, stab 4,00 tỉ lệ 0,13.
- Pooled (means-309-p1.py exit 0): stab10 **19,56** (sd 1,27,
  n=5), stab9v **18,53**, bal 17,43.

## §4. B-verify / tone / FPS
- B main rep1 22:17:55–22:24:51Z exit 0, 17/17: static 2,0368,
  stab10 19,27 trong dải, stab9v 17,91, bal 16,61; bundle
  Dv4FYc5Y 1.863.604 B. FPS off 36,48 sạch, tỉ lệ 0,56.
- Tone a 22:25:25–22:26:19Z, b 22:26:25–22:27:15Z,
  analyze/max exit 0: stereo max 0,045455 dB 0/28, vid max
  0,047890 dB 0/14, UI 5/5+5/5.
- FPS 1 run B sạch mới (off 36,48, tỉ lệ 0,56); AW rep2 off
  sạch nhưng tỉ lệ arm 0,13 không vào pooled B.

## §5. Kiểm chứng độc lập
- Unit tests run-tests309.sh exit 0 sau GO (22:07:28–22:07:46Z),
  hồi quy 245–309 PASS, test 309 4 PASS.
- Build exit 0 cả AW rep1/rep2/B staging; tsc không chạy riêng
  đợt này (build vite + esbuild tests PASS) — không khẳng định
  tsc xanh.
- merge/compare/exp-traj/compare-OLD exit 0 AW rep1/rep2/B
  (compare-seek exit 1 kit, xem §6; main-only); means exit 0.

## §6. Lỗi kit / ứng viên (tự báo)
- **Ứng viên ghi-trong-cửa tự khai:** proto309b.mjs birth
  20:52:35Z trong cửa DECODE (marker 20:50:50Z) — muse.write
  không gate-check cùng lệnh; parent/P3 đối chiếu scan phán.
  Clone kit + proto309.py ghi 20:45–20:48Z khi gate CLEAR quan
  sát trực tiếp (trước marker). Repo-1 không ghi gì trước GO
  21:56:24Z. Mọi ghi sau GO gate-check `|| exit 1` cùng lệnh.
- watch-flag309.sh mất +x khi clone (rep1 stderr permission
  denied; đã chmod +x trước rep2). compare-seek exit 1 cả
  AW/B (seek file trỏ headed-parity-runAT không tồn tại —
  main-only, không ảnh hưởng số chính). run-AW-rep1.log khôi
  phục 1 dòng FPS verbatim từ stdout probe (means cần file;
  rep1 không redirect stdout). Manifest probe không ghi
  gaborAW — cờ run xác minh qua log consts run309.sh grep
  verify (gaborAW=true AW, false B). tone render271-results.json
  copy từ kit 308 (như tiền lệ).

## §7. Gate / boot / process redirect
Clone kit 20:45:03Z, proto 20:47–20:48Z (gate CLEAR), DECODE
marker 20:50:50Z BLOCKED, poll read-only, CLEAR 21:56:24Z,
reboot 21:57:00Z, adapt kit+proto 21:56–22:02Z, patch
22:04:07Z, bench 22:04:56–22:07:07Z, prereg 22:07:21Z, tests
22:07:28–22:07:46Z, AW rep1 22:07:49–22:13:16Z, AW rep2
22:13:40–22:17:42Z, B 22:17:55–22:24:51Z, tone
22:25–22:27Z, means 22:27:39Z. Không marker W1 hiện theo
gate-check của lane. Redirect đều foreground gate-check cùng
lệnh; không tee/process-substitution. Boot đóng lane:
045ef44a (uptime -s 21:57:00Z).

## §8. File đổi / stage
Paths `phase9-round309-p1.txt` (NUL-delimited, 4 entry text):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview309P1.test.ts
- docs/PHASE9_ROUND309_P1_LIMITS.md
- docs/PHASE9_ROUND309_P1_LIMITS.md.done
LIMITS cũng nộp hidden_files/round309-p1/P1_LIMITS.md (+.done);
kit đo hidden_files/round309-p1/ không vào paths. KHÔNG push.

## §9. Bàn giao
H1 VẪN MỞ, Q 15,62 tốt nhất cách bar 0,62. Arm AW
Gabor-magnitude λ6 BÁC (pooled 19,56 n=5, +3,94 vs Q, INVALID
chính 1 — trục Gabor đóng ở dạng này, chi phí search
421–610 ms/lần). B-309 hoàn thành trong dải (stab10 19,27,
static 2,0368) + FPS B sạch 36,48 tỉ lệ 0,56 — HỢP chính/
pooled FPS parent/P4 quyết. Tone ĐẠT 0,045455/0,047890 dB.
Nộp trước FREEZE 22:35Z.
