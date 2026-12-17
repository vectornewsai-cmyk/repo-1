# PHASE9_ROUND319_P1_LIMITS — P1-319 (Editing Core — H1 arm BG / B-verify / tone / FPS)

Đợt 319 mở sched 05:35:51Z 17/12/2026; FREEZE 07:35Z; hạn
cứng 08:35Z. P1-319 (§14.2(q)-318): H1 arm khác mọi trục đã đóng
(gồm SLIC step8/c20/iter5); Q 15,62 tốt nhất, bar cách 0,62; cờ
false giữ nguyên + B-verify/tone/FPS; nộp đủ 3 cờ trước FREEZE,
gate-check mọi ghi kể cả proto. Boot mở lane
19478f6c-c7d4-4865-a21f-6e2bf09584f2 (uptime -s 05:09:51Z),
không reboot trong lane. Clone kit gate CLEAR 05:38:27Z; proto
gate CLEAR 05:39:03Z exit 0 05:40:31Z; patch 05:41:21Z; bench
05:42:10–05:42:15Z; tests 05:42:23–05:42:50Z. BG rep1 attempt1
gate CLEAR 05:43:10Z nhưng DECODE-MEASURING lên 05:43:45Z giữa
build, script tự chặn sau build 05:45:17Z (ứng viên tự khai §6);
poll read-only, GO thoáng 05:47:35Z rồi marker lên lại, GO ổn
định vắng ≥60 s quan sát 06:18:32Z; chạy lại trọn sau GO.

## §0. Verdict (ĐỀ XUẤT, parent FINAL)
- **Arm BG (Q + bilateral r2/sigmaS2/sigmaR25) — BÁC theo
  prereg. H1 VẪN MỞ, Q 15,62 vẫn tốt nhất.** Trục kernel không
  gian × khoảng luma không nằm trong danh sách đã đóng
  (q)-318. Pooled OLD stab10 **17,37** (sd 2,18, khoảng
  14,86–19,52, **n=5**; rep1 17,71, rep2 16,87 — lệch rep
  0,84) vs bar ≤15, vs Q 15,62 (**+1,75**); stab9v pooled
  **17,06** tệ hơn Q 15,54; bal 15,55. **INVALID chính stab10
  = 1** (rep2 stab10-t1 tracked 6; probe MAIN exit 1 cả hai
  rep, phụ rep1 stab15-t1/bal-t1, rep2 stab15/stab21/bal-t1).
  Trục bilateral r2/ss2/sr25 đóng ở dạng này. Cờ
  `STABILIZE_BILAT_BG=false`; mọi cờ arm khác false (chỉ
  BLUR_HALF_RES=true); stabilizePreview.ts md5 ba610bf0.
- **B-verify — HOÀN THÀNH, stab10 TRONG DẢI.** B main exit 0,
  probe MAIN exit 0: static OLD **2,0373** (trong 2,037±0,001),
  stab10 mean **19,38** (**TRONG dải 16,69–19,46**), stab9v
  18,80, bal 16,90, none 13,69. Bundle staging B
  `index-Y0EnfW16.js` 1.863.809 B md5 59198dc7 (trùng bundle
  neo 318, BG chết theo cờ false bị tree-shake). **Đề xuất
  cộng HỢP chính 37 → 38** — parent/P4 quyết.
- **Tone — ĐẠT (a/b trên dist index-Y0EnfW16.js md5 59198dc7,
  cổng 5393/5394).** Stereo max ngoài cửa sổ đầu **0,047099 dB**
  ≤ 0,055 (0/28 vượt); vid max **0,038680 dB** ≤ 0,12 (0/14);
  UI 5/5 cả hai; analyze/max exit 0.
- **FPS — 0 run sạch mới.** BG rep1 off 13,19 SẬP (<18), stab
  4,86 tỉ lệ 0,37; BG rep2 off 14,33 SẬP, stab 4,88 tỉ lệ
  0,34; B off 8,56 sập, stab 7,30 tỉ lệ 0,85 — means exit 0,
  cả hai BG bị loại khỏi tỉ lệ sạch. Pooled chính parent/P4
  quyết. Vẫn KHÔNG ĐẠT 1,00×.

## §1. PREREGISTRATION arm BG (tóm tắt, PREREG-319.md)
Nền Q nguyên vẹn; chỉ đổi estimateTranslation:
stabilizeBilatTranslation (bilateral cả hai khung r=2,
sigmaS=2, sigmaR=25, trọng số exp không gian × exp khoảng
luma, biên kẹp, một lượt, rồi estimateTranslationOnce nguyên
vẹn bàn cờ 20×18 ±12 trung vị; texture luma gốc <1,0 → (0,0)
confidence 0, null → fallback block cũ). Tham số khóa trước
browser (proto319 gate CLEAR 05:39:03Z, exit 0 05:40:31Z):
baseQ gap1 18,96/28,21 gap2 18,35/20,96 gap5 11,71/17,69;
bilateral ss2/sr25 gap1 20,47/37,12 gap2 10,82/9,52 gap5
11,31/17,37 — cân bằng nhất họ Kuwahara r2/r3, bilateral
ss1,5/sr15, mean-shift h15/h25 (TV-Chambolle proto hỏng số
snap 24,68–359,32, loại khỏi họ chọn, ghi nguyên). Bench tươi
319 (hàm source thật, gate CLEAR 05:42:10Z, exit 0 05:42:15Z):
baseQ gap1 11,63/20,56, gap2 18,44/21,38, gap5 11,71/17,69
total 533 ms; BG gap1 23,48/39,17, gap2 9,92/8,85, gap5
11,31/17,37 total 4.126 ms — giữ nguyên tiêu chí. Tiêu chí:
ĐẠT ≤15 INVALID≤1; TỐT HƠN Q <15,62 stab9v≤15,54; BÁC ≥15,62;
pooled rep1+rep2 main-only, không chọn rep/tham số.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts`: thêm
   STABILIZE_BILAT_BG=false + RADIUS=2 + SIGMA_S=2 + SIGMA_R=25
   + stabilizeBilatFrame + stabilizeBilatTranslation + nhánh
   estimateTranslation trước SLIC_BF (texture<1,0 → (0,0)
   conf 0; null → fallback block). md5 ba610bf0.
2. `apps/web/src/lib/stabilizePreview319P1.test.ts` mới, 4
   check: cờ BILAT_BG + mọi cờ arm cũ false, r/sigmaS/sigmaR;
   frame bilateral hữu hạn đúng khổ, giống hệt dịch 0, hỏng
   null, phẳng nguyên; khôi phục dịch (2,−1) trong 1px, cờ tắt
   estimate nguyên; dịch ngược đổi dấu + kẹp ±maxShift.

## §3. Số đo arm BG
Bundle BG staging `index-CgkFn34L.js` 1.864.455 B (build exit
0 cả 2 rep).
- BG rep1 main-only 06:18:40–06:26:18Z exit 0, probe MAIN
  exit 1 (INVALID phụ stab15-t1 tracked 6, bal-t1 tracked 5):
  stab10 mean 17,71, stab15 17,04, stab21 15,99, bal 15,95,
  none 20,74; FPS off 13,19 SẬP, stab 4,86 tỉ lệ 0,37,
  rfMean stab 102,32 ms.
- BG rep2 main-only 06:26:24–06:34:33Z exit 0, probe MAIN
  exit 1 (INVALID chính stab10-t1 tracked 6; phụ
  stab15/stab21/bal-t1): stab10 mean 16,87 (n=2), stab15
  18,45, stab21 16,48, bal 15,14, none 1,86; FPS off 14,33
  SẬP, stab 4,88 tỉ lệ 0,34, rfMean 110,18 ms.
- Pooled (means-319-p1.py exit 0 06:42:48Z): stab10 **17,37**
  (sd 2,18, n=5), stab9v **17,06**, bal 15,55. INVALID chính 1.

## §4. B-verify / tone / FPS
- B main-only 06:34:46–06:39:24Z exit 0, probe MAIN exit 0:
  static 2,0373, stab10 19,38 **TRONG dải 16,69–19,46**,
  stab9v 18,80, bal 16,90, none 13,69; bundle Y0EnfW16
  1.863.809 B md5 59198dc7. FPS off 8,56 sập, stab 7,30 tỉ lệ
  0,85, rfMean 47,26 ms.
- Tone a/b exit 0 06:40:13–06:41:54Z, analyze/max exit 0
  06:42:02Z: stereo max 0,047099 dB 0/28, vid max 0,038680 dB
  0/14, UI 5/5+5/5.
- FPS 0 run sạch mới (BG rep1/rep2 off 13,19/14,33 đều sập,
  tỉ lệ 0,37/0,34 bị loại; B off sập).

## §5. Kiểm chứng độc lập
- Unit tests run-tests319.sh 05:42:23–05:42:50Z: test 319
  4 PASS; tổng 414 ok-lines; test 246 FAIL timing (tăng tốc
  1,47× < 2×) trong suite, rerun riêng exit 0 05:43:03Z
  10 PASS — flake timing dưới tải, ghi nguyên.
- Build exit 0 cả BG rep1/rep2/B staging; tsc không chạy
  riêng đợt này (build vite + esbuild tests) — không khẳng
  định tsc xanh.
- merge/compare-OLD exit 0 BG rep1/rep2/B (main-only, không
  seek); means exit 0 sau sửa mapping lịch sử kit clone
  (H317/H318 + run 318 BF/B — lỗi sed clone của lane, §6).

## §6. Lỗi kit / ứng viên (tự báo)
- **Ứng viên ghi-trong-cửa tự khai: 1.** BG rep1 attempt1 gate
  CLEAR 05:43:10Z, DECODE-MEASURING lên 05:43:45Z giữa build;
  build staging dist319-runBG-rep1 (hidden_files, không phải
  repo) ghi tới 05:45:15Z trong cửa, script gate-chặn sau
  build 05:45:17Z, không copy dist, không probe. Flag flip
  source xảy ra trước marker (05:43:10Z). Poll read-only; GO
  thoáng 05:47:35Z rồi marker lên lại; GO ổn định vắng ≥60 s
  06:18:32Z; chạy lại trọn. Mọi ghi khác gate-check
  `|| exit 1` cùng lệnh (gate319 20 marker). Không marker W1
  hiện theo gate-check của lane tới lúc nộp.
- Means kit clone: sed 318→319 + round317→round318 làm hỏng
  mapping lịch sử (H317 trỏ round318, thiếu H318/run 318) +
  thiếu dấu ngoặc ARMS BG — lane sửa kit, means exit 0; số
  318 BF/B tái hiện khớp LIMITS 318 (18,68/18,83/20,65).
- TV-Chambolle proto hỏng số (snap tới 359,32) — loại khỏi họ
  chọn, không dùng; ghi nguyên trong proto319-out.txt.
- BG rep1 none 20,74 vs rep2 1,86; B none 13,69 (snapshot
  none lệch) — ghi nguyên trong means, không loại.
- Means FPS tổng in nhãn cũ "261-273/54 run" (script clone) —
  lane chỉ khẳng định 0 run sạch mới, pooled chính parent/P4.

## §7. Gate / boot / process redirect
Clone kit gate CLEAR 05:38:27Z, proto gate CLEAR 05:39:03Z
exit 0 05:40:31Z, patch 05:41:21Z, bench 05:42:10–05:42:15Z,
tests 05:42:50Z (+246 rerun 05:43:03Z), BG rep1 attempt1
05:43:10Z bị DECODE chặn 05:45:17Z, poll read-only, GO ổn
định 06:18:32Z, BG rep1 06:18:40–06:26:18Z, BG rep2
06:26:24–06:34:33Z, B 06:34:46–06:39:24Z, tone a/b +
analyze/max exit 0 06:42:02Z, means exit 0 06:42:48Z. Không
marker W1 hiện theo gate-check của lane. Redirect đều
foreground gate-check cùng lệnh; không tee/process-
substitution. Boot đóng lane: 19478f6c (uptime -s 05:09:51Z).

## §8. File đổi / stage
Paths `phase9-round319-p1.txt` (NUL-delimited, 4 entry text):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview319P1.test.ts
- docs/PHASE9_ROUND319_P1_LIMITS.md
- docs/PHASE9_ROUND319_P1_LIMITS.md.done
LIMITS cũng nộp hidden_files/round319-p1/P1_LIMITS.md (+.done);
kit đo hidden_files/round319-p1/ không vào paths. KHÔNG push.

## §9. Bàn giao
H1 VẪN MỞ, Q 15,62 tốt nhất cách bar 0,62. Arm BG bilateral
r2/ss2/sr25 BÁC (pooled 17,37 n=5, +1,75 vs Q, INVALID chính
1 — trục bilateral đóng ở dạng này). B-319 hoàn thành stab10
19,38 TRONG dải (static 2,0373) — đề xuất cộng HỢP chính
37 → 38, parent/P4 quyết; FPS 0 run sạch mới. Tone ĐẠT
0,047099/0,038680 dB. Ứng viên DECODE tự khai 1 (build staging
trong cửa, gate CLEAR lúc bắt đầu). Nộp trước FREEZE 07:35Z.
