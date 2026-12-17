# PHASE9_ROUND316_P1_LIMITS — P1-316 (Editing Core — H1 arm BD / B-verify / tone / FPS)

Đợt 316 mở sched 20:35:51Z 16/12/2026; FREEZE 22:35Z; hạn cứng
23:35Z. P1-316 (§14.2(q)-315): H1 arm khác mọi trục đã đóng
(gồm domain-transform ss60/sr25/iter3); Q 15,62 tốt nhất; cờ
false giữ nguyên + B-verify/tone/FPS; nộp đủ 3 cờ trước FREEZE,
gate-check mọi ghi kể cả proto. Boot mở đợt 740a2fac-081b-453c-
b4db-f4429f5b23aa (uptime -s 20:34:29Z); reboot giữa đợt
21:22:40Z sang boot 8374009b-73c9-40d2-94d0-f78325967aee (lane
quan sát qua boot_id/uptime -s 21:24:18Z, poll bị SIGTERM).
Clone kit + proto316 ghi/chạy khi gate CLEAR 20:50:57–20:55:04Z;
DECODE-MEASURING hiện ~20:56Z, flicker CLEAR 20:59:06Z rồi
blocked lại, gate CLEAR/GO quan sát 21:36:38Z. Patch source +
test + PREREG-316 ghi sau GO 21:37:14Z, vẫn TRƯỚC run browser
đầu tiên (bench tươi 21:37:21–21:37:29Z).

## §0. Verdict (ĐỀ XUẤT, parent FINAL)
- **Arm BD (Q + HOG 4-bin orientation magnitude) — BÁC theo
  prereg. H1 VẪN MỞ, Q 15,62 vẫn tốt nhất.** Trục descriptor
  hướng gradient 4 bin không dấu/trọng số tam giác không nằm
  trong danh sách đã đóng (q)-315, khác Gabor AW (filter-bank
  λ6), NGF AO (trường gradient chuẩn hoá), morph-grad AQ/
  coherence AR (kênh phụ cộng luma). Pooled OLD stab10
  **16,79** (sd 2,38, khoảng 14,19–19,52, **n=5**; rep1 16,46,
  rep2 17,00 — lệch rep 0,54) vs bar ≤15, vs Q 15,62
  (**+1,17**); stab9v pooled **17,44** tệ hơn Q 15,54; bal
  18,22. **INVALID chính stab10 = 1** (rep1 stab10-t1 tracked
  7; probe MAIN exit 1 cả 2 rep do INVALID bal/stab10). Trục
  HOG 4-bin đóng ở dạng này. Cờ `STABILIZE_HOG_BD=false`; mọi
  cờ arm khác false (chỉ BLUR_HALF_RES=true);
  stabilizePreview.ts md5 dfb5a2b7.
- **B-verify — HOÀN THÀNH nhưng stab10 NGOÀI DẢI.** B main rep1
  exit 0 (script), probe MAIN exit 1 (INVALID ngoài stab10):
  static OLD **2,0372** (trong 2,037±0,001), stab10 mean
  **23,82** (25,148/20,433/25,874 — **NGOÀI dải
  16,69–19,46**, cao hơn trần +4,36), stab9v 19,96, bal
  19,47. Bundle staging B `index-Y0EnfW16.js` 1.863.809 B
  (trùng bundle neo 315). **Đề xuất KHÔNG cộng HỢP chính**
  (giữ 37) — parent/P4 quyết; tải máy cao suốt run (FPS sập)
  là ứng viên giải thích, không khẳng định.
- **Tone — ĐẠT (a/b trên dist index-Y0EnfW16.js, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,045232 dB** ≤
  0,055 (0/28 vượt); vid max **0,039788 dB** ≤ 0,12 (0/14);
  UI 5/5 cả hai. Lần a đầu tiên lỗi vite preview (tone/web
  tối thiểu thiếu config, exit 1 22:01:14Z) — dựng lại
  tone/web từ kit 315 + dist B rồi chạy a/b thật, ghi nguyên.
- **FPS — 0 run sạch mới.** BD rep1 off thiếu (?) sập, BD rep2
  off 13,21 sập (tỉ lệ 0,33), B off thiếu (?) sập
  (means-316 exit 0). Pooled chính parent/P4 quyết. Vẫn
  KHÔNG ĐẠT 1,00×.

## §1. PREREGISTRATION arm BD (tóm tắt, PREREG-316.md)
Nền Q nguyên vẹn; chỉ đổi estimateTranslation:
stabilizeHogTranslation (gradient trung tâm, magnitude chia 4
bin hướng không dấu [0,π) trọng số tam giác, block SAD đa kênh
bàn cờ 20×18 ±12 trung vị nguyên vẹn; texture luma gốc <1,0 →
(0,0) confidence 0, null → fallback block cũ). Tham số khóa
trước browser (proto316 gate CLEAR 20:52:03Z, exit 0
20:55:04Z): baseQ gap1 18,96/28,21 gap2 18,35/20,96 gap5
11,71/17,69; hog4 gap1 7,99/12,09 gap2 18,68/20,90 gap5
15,99/18,95 — cân bằng nhất họ bilateral(r2ss2sr25,
r3ss3sr30, r2ss2sr15, r3ss2sr20)/Kuwahara(r2,r3)/rolling-
guidance(sig2/3,sr25)/sigma(r2,r3)/WLS(lam0.5,2)/histeq
toàn cục/Butterworth(0.15,0.25)/MIND4 (L0 proto lệch hẳn
loại, không khẳng định họ L0). Bench tươi 316 (hàm source
thật, gate CLEAR 21:37:21Z, exit 0 21:37:29Z): baseQ gap1
11,63/20,56, gap2 18,44/21,38, gap5 11,71/17,69 total
1.318 ms; BD gap1 16,06/23,14, gap2 18,68/20,90, gap5
15,99/18,95 total 5.679 ms — caveat gap1 bench tệ hơn proto,
giữ nguyên tiêu chí. Tiêu chí: ĐẠT ≤15 INVALID≤1; TỐT HƠN Q
<15,62 stab9v≤15,54; BÁC ≥15,62; pooled rep1+rep2 main-only,
không chọn rep/tham số.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts`: thêm
   STABILIZE_HOG_BD=false + BINS=4 + stabilizeHogChannels +
   stabilizeHogTranslation + nhánh estimateTranslation trước
   DT_BC (texture<1,0 → (0,0) conf 0; null → fallback block).
   md5 dfb5a2b7.
2. `apps/web/src/lib/stabilizePreview316P1.test.ts` mới, 4
   check: cờ HOG_BD + mọi cờ arm cũ false, bins=4; kênh HOG
   hữu hạn 4×W×H + giống hệt dịch 0, hỏng null, phẳng → kênh
   0; khôi phục dịch (2,−1) trong 1px, cờ tắt estimate
   nguyên; dịch ngược đổi dấu + kẹp ±maxShift.

## §3. Số đo arm BD
Bundle BD staging `index-CLHC16RF.js` 1.865.134 B (build exit
0 cả 2 rep, COPY_DIST=0).
- BD rep1 main-only 21:38:37–21:46:05Z exit 0, probe MAIN
  exit 1 (INVALID stab10-t1 tracked 7 + bal-t1 tracked 6):
  stab10 mean 16,46 (n=2: 14,459/18,461), stab15 18,74,
  stab21 18,17, bal 18,25 (n=2), none 1,81; static OLD
  2,0371; FPS off thiếu sập, rfMean stab 53,23 ms.
- BD rep2 main-only 21:48:59–21:54:14Z exit 0, probe MAIN
  exit 1 (INVALID bal-t1 tracked 4): stab10 mean 17,00
  (19,520/14,192/17,300), stab15 17,40, stab21 16,53, bal
  18,20 (n=2), none 16,81; static OLD 2,0368; FPS off 13,21
  sập, stab 4,40 tỉ lệ 0,33, rfMean 141,19 ms.
- Pooled (means-316-p1.py exit 0): stab10 **16,79** (sd
  2,38, n=5), stab9v **17,44**, bal 18,22. INVALID chính 1.

## §4. B-verify / tone / FPS
- B main-only 21:55:11–21:59:38Z exit 0, probe MAIN exit 1:
  static 2,0372, stab10 23,82 **NGOÀI dải 16,69–19,46**,
  stab9v 19,96, bal 19,47; bundle Y0EnfW16 1.863.809 B. FPS
  off thiếu sập, rfMean 31,10 ms.
- Tone a 22:02:41–22:03:37Z (sau lần a lỗi vite 22:00:52–
  22:01:14Z), b 22:03:58–22:04:43Z, analyze/max exit 0
  22:05:04Z (thiếu render271-results.json lần đầu, copy từ
  kit 315 rồi chạy lại): stereo max 0,045232 dB 0/28, vid
  max 0,039788 dB 0/14, UI 5/5+5/5.
- FPS 0 run sạch mới (BD rep1/B off thiếu, BD rep2 off
  13,21 sập).

## §5. Kiểm chứng độc lập
- Unit tests run-tests316.sh exit 1 tới 21:38:21Z: test 316
  4 PASS; tổng 402 ok-lines; **test 246 FAIL timing** (tỉ lệ
  tăng tốc 1,46× < 2× dưới tải) — chạy lại riêng test246
  exit 0 22:06:38Z (10 PASS), flake tải, ghi nguyên cả hai.
- Build exit 0 cả BD rep1/rep2/B staging; tsc không chạy
  riêng đợt này (build vite + esbuild tests) — không khẳng
  định tsc xanh.
- merge/compare-OLD exit 0 BD rep1/rep2/B (main-only, không
  seek; compare-seek exit 1 như tiền lệ main-only); means
  exit 0 sau khi copy log stdout sang tên run-*.log means kỳ
  vọng.

## §6. Lỗi kit / ứng viên (tự báo)
- **Ứng viên ghi-trong-cửa tự khai: 0.** Clone kit + proto316
  ghi/chạy 20:50:57–20:55:04Z khi gate CLEAR quan sát trực
  tiếp (trước DECODE marker hiện ~20:56Z). Patch thử 2 lần
  trong cửa đều bị gate `|| exit 1` chặn trước mọi ghi
  (20:56:54Z + 20:59:55Z, HOG_BD count=0 kiểm chứng). Trong
  cửa DECODE chỉ poll marker read-only; reboot 21:22:40Z
  giữa cửa; marker biến mất quan sát 21:36:38Z; patch/test/
  PREREG ghi sau GO 21:37:14Z. Mọi ghi gate-check `|| exit 1`
  cùng lệnh (gate316 20 marker). Không marker W1 hiện theo
  gate-check của lane tới lúc nộp.
- B-316 stab10 23,82 NGOÀI dải + FPS 0 run sạch (off sập/
  thiếu cả 3 run) — tải máy cao, ghi nguyên, không chọn lại
  rep/run; đề xuất không cộng HỢP, parent/P4 quyết.
- BD rep1 FPS off thiếu + none rep2 16,81 (snapshot none
  lệch) — ghi nguyên trong means, không loại.
- Tone lần a đầu lỗi vite preview (tone/web tối thiểu) +
  analyze/max thiếu render271 lần đầu — đã sửa kit và chạy
  lại thật, ghi nguyên cả hai lần.
- Means FPS tổng in nhãn cũ "261-273/52 run" (script clone)
  — lane chỉ khẳng định 0 run sạch mới, pooled chính
  parent/P4.
- Test 246 FAIL timing lần đầu, PASS khi chạy lại riêng —
  xem §5, không giấu.

## §7. Gate / boot / process redirect
Clone kit 20:50:57Z, proto gate CLEAR 20:52:03Z exit 0
20:55:04Z, DECODE marker hiện ~20:56Z, patch bị gate chặn
20:56:54Z + 20:59:55Z (flicker CLEAR 20:59:06Z), poll
read-only, reboot 21:22:40Z boot 8374009b, marker biến mất
quan sát 21:36:38Z gate CLEAR, patch/prereg 21:37:14Z,
bench 21:37:21–21:37:29Z, tests tới 21:38:21Z, BD rep1
21:38:37–21:46:05Z, BD rep2 21:48:59–21:54:14Z, B
21:55:11–21:59:38Z, tone lỗi 22:00:52–22:01:14Z, tone a
22:02:41–22:03:37Z, b 22:03:58–22:04:43Z, analyze/max exit
0 22:05:04Z, means exit 0 22:05:38Z, test246 rerun exit 0
22:06:38Z. Không marker W1 hiện theo gate-check của lane.
Redirect đều foreground gate-check cùng lệnh; không tee/
process-substitution. Boot đóng lane: 8374009b (uptime -s
21:22:40Z); boot mở đợt 740a2fac đã chết giữa cửa DECODE.

## §8. File đổi / stage
Paths `phase9-round316-p1.txt` (NUL-delimited, 4 entry text):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview316P1.test.ts
- docs/PHASE9_ROUND316_P1_LIMITS.md
- docs/PHASE9_ROUND316_P1_LIMITS.md.done
LIMITS cũng nộp hidden_files/round316-p1/P1_LIMITS.md (+.done);
kit đo hidden_files/round316-p1/ không vào paths. KHÔNG push.

## §9. Bàn giao
H1 VẪN MỞ, Q 15,62 tốt nhất cách bar 0,62. Arm BD HOG 4-bin
BÁC (pooled 16,79 n=5, +1,17 vs Q, INVALID chính 1 — trục
HOG đóng ở dạng này). B-316 hoàn thành nhưng stab10 23,82
NGOÀI dải (static 2,0372) — đề xuất KHÔNG cộng HỢP chính
(giữ 37), parent/P4 quyết; FPS 0 run sạch mới. Tone ĐẠT
0,045232/0,039788 dB. Nộp trước FREEZE 22:35Z.
