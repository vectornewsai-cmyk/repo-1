# PHASE9_ROUND308_P1_LIMITS — P1-308 (Editing Core — H1 arm AV / B-verify / tone / FPS)

Đợt 308 mở sched 17:35:51Z 15/12/2026; FREEZE 19:35Z; hạn cứng
20:35Z. P1-308 (§14.2(q) + §7-307): H1 arm khác mọi trục đã đóng
(q)-307; Q 15,62 tốt nhất; cờ false giữ nguyên + B-verify/tone/FPS;
nộp đủ 3 cờ. Boot bc0490d0-a2c8-4653-b068-a3a74516fc37 (uptime -s
17:43:11Z, parent phán số thứ tự; boot không đổi suốt lane).
DECODE marker quan sát ~18:04Z, khe CLEAR ngắn 18:06:46Z rồi marker
lại, CLEAR/GO quan sát 19:07:37Z. PREREGISTRATION
round308-p1/PREREG-308.md TRƯỚC run browser đầu tiên (sau bench
offline tươi). Nộp sau FREEZE, trước hạn cứng (DECODE ăn ~1 giờ).

## §0. Verdict
- **Arm AV (Q + PROJECTION-PROFILE marginal bands=8) — BÁC theo
  prereg. H1 VẪN MỞ, Q 15,62 vẫn tốt nhất.** Trục hồ sơ chiếu biên
  row/col không nằm trong danh sách đã đóng (q)-307. Pooled OLD
  stab10 **17,27** (sd 1,08, khoảng 15,28–18,00, n=6; rep1 mean
  17,54, rep2 mean 17,01) vs bar ≤15, vs Q 15,62 (**+1,65**);
  stab9v **16,74** tệ hơn Q 15,54; bal 16,22 (n=4, bal-t1 INVALID
  cả hai rep). **INVALID chính = 0** (stab10 6/6 hợp lệ).
  Offline gap1 snap 7,64/m 10,82 không chuyển đủ thành MAE
  browser; caveat hồ sơ biên mất thông tin 2D đã đăng ký trước là
  lời giải thích nhất quán (tiền lệ AD/AH/AT/AU). Trục
  projection-profile bands=8 đóng ở dạng này. Cờ
  `STABILIZE_PROJ_AV=false`; mọi cờ arm khác false (kiểm trực
  tiếp: chỉ BLUR_HALF_RES=true như cũ); preview.tsx md5 0160a9e2
  giữ nguyên; stabilizePreview.ts md5 1257d65e (code AV mới, cờ tắt).
- **B-verify — HOÀN THÀNH nhưng stab10 NGOÀI DẢI.** B main rep1
  exit 0: static OLD **2,0372** (trong 2,037±0,001), stab10 mean
  **23,00** (23,976/22,090/22,920 — ngoài dải 16,69–19,46),
  stab9v 19,36, bal 18,81. Bundle staging B `index-Dv4FYc5Y.js`
  1.863.604 B (trùng bundle B 288–307, code AV tree-shake khi cờ
  false). FPS off 12,98 không sạch (load cao) — cộng HỢP chính
  33 run/18,57 hay không parent/P4 quyết, không tự cộng, không
  chạy lại chọn số.
- **Tone — ĐẠT (a/b trên dist Dv4FYc5Y, cổng 5393/5394).**
  Stereo max ngoài cửa sổ đầu **0,047153 dB** ≤ 0,055 (0/28
  vượt); vid max **0,061486 dB** ≤ 0,12 (0/14); UI 5/5 cả hai.
- **FPS — 0 run sạch mới.** AV rep1 off 5,58 / rep2 off 6,82,
  B off 12,98 — cả ba không sạch (<18). Pooled sạch script
  42 run/0,56 (nhãn cũ), parent/P4 quyết pooled chính. Vẫn
  KHÔNG ĐẠT 1,00×.

## §1. PREREGISTRATION arm AV (tóm tắt, PREREG-308.md)
Nền Q nguyên vẹn; chỉ đổi estimateTranslation:
stabilizeProjTranslation (dx từ hồ sơ cột luma 8 dải ngang, dy từ
hồ sơ hàng 8 dải dọc, SAD 1D ±12 + nội suy parabol, trung vị dải),
texture luma gốc <1,0 → (0,0) confidence 0, null → fallback
block cũ. Bench offline tươi 308 (bench-308.mjs, hàm source
thật, stdout gate CLEAR 19:08:15Z): baseQ gap1 11,63/20,56,
gap2 18,44/21,38, gap5 11,71/17,69; **AV gap1 7,64/10,82
drift 8,8, gap2 8,87/8,58, gap5 5,20/5,87**. bands=8 khóa
trước browser (proto b8 gap1 tốt nhất trong {2,3,4,6,8,12,16,24};
gmag/lap profile sụp, raw thắng). Caveat mất thông tin 2D +
tiền lệ offline tốt browser bác. Tiêu chí: ĐẠT ≤15 INVALID≤1;
TỐT HƠN Q <15,62 stab9v≤15,54; BÁC ≥15,62; pooled rep1+rep2
main-only (DECODE ăn giờ), không chọn rep/bands lại.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts`: thêm
   STABILIZE_PROJ_AV=false + BANDS=8 + stabilizeProjTranslation
   + nhánh estimateTranslation trước FARNE_AU (texture<1,0 →
   (0,0) conf 0; null → fallback block). md5 1257d65e.
2. `apps/web/src/lib/stabilizePreview308P1.test.ts` mới, 4 check:
   cờ PROJ_AV + mọi cờ arm cũ false, bands=8; khung giống hệt
   dịch ~0, hỏng null; khôi phục dịch (2,−1) trong 1px, cờ tắt
   estimate nguyên; dịch ngược đổi dấu + kẹp ±maxShift.

## §3. Số đo arm AV
Bundle AV staging `index-DzSCW6Ib.js` 1.864.909 B (build exit 0,
COPY_DIST=0).
- AV rep1 main-only 19:09:52–19:23:38Z exit 0 (probe MAIN
  exit 1 INVALID phụ): stab10 mean 17,54 (17,950/16,764/17,902),
  stab15 16,01, stab21 16,66, bal 16,74 (bal-t1 INVALID
  tracked 4; stab15-t1/stab21-t1 INVALID phụ), none 16,81;
  static OLD 2,1287; FPS off 5,58 không sạch.
- AV rep2 main-only 19:23:48–19:33:25Z exit 0 (probe MAIN
  exit 1, bal-t1 INVALID tracked 6): stab10 mean 17,01
  (15,276/17,748/17,996), stab15 16,38, stab21 16,58, bal
  15,71, none 1,91; static OLD 2,1360; FPS off 6,82 không sạch.
- Pooled (means-308-p1.py exit 0): stab10 **17,27** (sd 1,08,
  n=6), stab9v **16,74** (sd 1,09), bal 16,22.

## §4. B-verify / tone / FPS
- B main rep1 19:34:24–19:39:53Z exit 0: static 2,0372,
  stab10 23,00 ngoài dải, stab9v 19,36, bal 18,81; bundle
  Dv4FYc5Y 1.863.604 B. FPS off 12,98 không sạch, tỉ lệ 0,61.
- Tone a 19:39:59–19:40:57Z, b 19:41:01–19:41:59Z,
  analyze/max exit 0: stereo max 0,047153 dB 0/28, vid max
  0,061486 dB 0/14, UI 5/5+5/5.
- FPS 0 run sạch mới (cả ba run off <18).

## §5. Kiểm chứng độc lập
- Unit tests run-tests308.sh exit 0 sau GO (19:08:30–19:09:43Z),
  hồi quy 245–308 PASS, TOTAL-OK-LINES 381.
- Build exit 0 cả AV rep1/rep2/B staging; tsc không chạy riêng
  đợt này (build vite + esbuild tests PASS) — không khẳng định
  tsc xanh.
- merge/compare/exp-traj/compare-OLD exit 0 AV rep1/rep2/B
  (compare-seek không chạy main-only); means exit 0.

## §6. Lỗi kit / ứng viên (tự báo)
- Mọi ghi gate-check `|| exit 1` cùng lệnh (clone kit, proto
  bench, patch, prereg, tests, run, tone, means, LIMITS). Bench
  foreground stdout, KHÔNG redirect. Poll DECODE read-only,
  không ghi/run nặng trong cửa.
- **Ứng viên ghi-trong-cửa tự khai:** clone kit + bench-proto
  ghi 17:55–18:00Z khi gate CLEAR quan sát trực tiếp (trước
  marker quan sát ~18:04Z) — nếu S1/G1 mở sớm hơn thời điểm
  marker quan sát, các file kit hidden_files/round308-p1/ đó
  là ứng viên, parent/P3 đối chiếu scan. Repo-1 không ghi gì
  trước GO 19:07Z (patch thử 18:04Z + 18:08Z đều bị gate chặn
  exit 1, không ghi). Khe CLEAR 18:06:46Z không ghi.
- Kit clone 307→308 chọn lọc (không dist/headed cũ); gate label
  GATE-307 sót tới patch sau GO (chỉ nhãn, marker paths đúng
  round308-t4); means H308/AV vá trước khi chạy, exit 0 lần
  đầu; tone render271-results.json copy từ kit 307 (như tiền lệ).
- Manifest probe không ghi projAV — cờ run xác minh qua log
  consts run308.sh grep verify (projAV=true AV, false B).

## §7. Gate / boot / process redirect
Clone kit 17:55:33Z, proto bench 17:58–18:00Z (gate CLEAR),
DECODE marker ~18:04Z BLOCKED, khe CLEAR 18:06:46Z không ghi,
poll read-only, CLEAR 19:07:37Z, patch/test/kit 19:08:08Z,
bench 19:08:15Z, prereg+tests 19:08:30–19:09:43Z, AV rep1
19:09:52–19:23:38Z, AV rep2 19:23:48–19:33:25Z, B
19:34:24–19:39:53Z, tone 19:39–19:42Z, means 19:42:11Z.
Không marker W1 hiện theo gate-check của lane. Redirect đều
foreground gate-check cùng lệnh; không tee/process-substitution.
Boot đóng lane: bc0490d0 (uptime -s 17:43:11Z).

## §8. File đổi / stage
Paths `phase9-round308-p1.txt` (NUL-delimited, 4 entry text):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview308P1.test.ts
- docs/PHASE9_ROUND308_P1_LIMITS.md
- docs/PHASE9_ROUND308_P1_LIMITS.md.done
LIMITS cũng nộp hidden_files/round308-p1/P1_LIMITS.md (+.done);
kit đo hidden_files/round308-p1/ không vào paths. KHÔNG push.

## §9. Bàn giao
H1 VẪN MỞ, Q 15,62 tốt nhất cách bar 0,62. Arm AV
projection-profile bands=8 BÁC (pooled 17,27 n=6, +1,65 vs Q,
INVALID chính 0 — trục hồ sơ chiếu biên đóng ở dạng này).
B-308 hoàn thành nhưng stab10 23,00 ngoài dải + FPS không sạch
— HỢP chính parent/P4 quyết. FPS 0 run sạch mới. Tone ĐẠT
0,047153/0,061486 dB. Nộp sau FREEZE trước hạn cứng do DECODE
GO muộn ~19:07Z.
