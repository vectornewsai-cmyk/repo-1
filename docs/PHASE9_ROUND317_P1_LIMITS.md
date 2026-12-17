# PHASE9_ROUND317_P1_LIMITS — P1-317 (Editing Core — H1 arm BE / B-verify / tone / FPS)

Đợt 317 mở sched 23:35:51Z 16/12/2026; FREEZE 01:35Z 17/12; hạn
cứng 02:35Z. P1-317 (§14.2(q)-316): H1 arm khác mọi trục đã đóng
(gồm HOG 4-bin); Q 15,62 tốt nhất; cờ false giữ nguyên +
B-verify/tone/FPS; nộp đủ 3 cờ trước FREEZE, gate-check mọi ghi
kể cả proto. Boot 0fda70d7-4802-487c-bba8-96b691f10c86 (uptime -s
23:34:48Z) suốt lane, không reboot quan sát. Clone kit gate CLEAR
23:39:33Z; proto lần đầu gate CLEAR 23:40:43Z, DECODE-MEASURING
lên giữa proto (quan sát 23:45:47Z), proto dừng, gate chặn patch
23:45Z; poll read-only, GO quan sát 00:22:30Z; proto chạy lại
00:22:47–00:30:26Z; patch/test/PREREG ghi 00:31:41Z, TRƯỚC run
browser đầu tiên (bench 00:32:08–00:32:31Z).

## §0. Verdict (ĐỀ XUẤT, parent FINAL)
- **Arm BE (Q + shock filter Osher–Rudin dt0,1 iter5) — BÁC theo
  prereg. H1 VẪN MỞ, Q 15,62 vẫn tốt nhất.** Trục PDE shock/
  sharpening không nằm trong danh sách đã đóng (q)-316, khác
  Perona–Malik BB (khuếch tán làm mờ chọn lọc): shock đẩy pixel
  ra xa điểm uốn theo sign(laplacian)*|grad|. Pooled OLD stab10
  **17,09** (sd 0,26, khoảng 16,72–17,33, **n=5**; rep1 17,17,
  rep2 16,98 — lệch rep 0,19) vs bar ≤15, vs Q 15,62 (**+1,47**);
  stab9v pooled **17,22** tệ hơn Q 15,54; bal 17,58. **INVALID
  chính stab10 = 1** (rep2 stab10-t1 tracked 7; probe MAIN exit 1
  cả 2 rep do INVALID bal/stab10/stab15). Trục shock dt0,1/iter5
  đóng ở dạng này. Cờ `STABILIZE_SHOCK_BE=false`; mọi cờ arm khác
  false (chỉ BLUR_HALF_RES=true); stabilizePreview.ts md5
  8ce775c6.
- **B-verify — HOÀN THÀNH nhưng stab10 NGOÀI DẢI (sát trần).** B
  main rep1 exit 0, probe MAIN exit 0: static OLD **2,0375**
  (trong 2,037±0,001), stab10 mean **19,49**
  (22,7819/19,3599/16,3406 — **NGOÀI dải 16,69–19,46**, cao hơn
  trần +0,03), stab9v 16,89, bal 17,33. Bundle staging B
  `index-Y0EnfW16.js` 1.863.809 B (trùng bundle neo 316, BE chết
  theo cờ false bị tree-shake). **Đề xuất KHÔNG cộng HỢP chính**
  (giữ 37) — parent/P4 quyết, ghi rõ sát trần +0,03.
- **Tone — ĐẠT (a/b trên dist index-Y0EnfW16.js md5 59198dc7,
  cổng 5393/5394).** Stereo max ngoài cửa sổ đầu **0,047175 dB**
  ≤ 0,055 (0/28 vượt); vid max **0,040740 dB** ≤ 0,12 (0/14);
  UI 5/5 cả hai; analyze/max exit 0.
- **FPS — 0 run sạch mới.** BE rep1 off 7,82 sập (tỉ lệ 0,38),
  BE rep2 off 7,32 sập (0,45), B off 14,38 sập (0,78) — means
  exit 0. Pooled chính parent/P4 quyết. Vẫn KHÔNG ĐẠT 1,00×.

## §1. PREREGISTRATION arm BE (tóm tắt, PREREG-317.md)
Nền Q nguyên vẹn; chỉ đổi estimateTranslation:
stabilizeShockTranslation (shock cả hai khung, laplacian
4-neighbor, gradient trung tâm, biên kẹp, dt=0,1, 5 iter, rồi
estimateTranslationOnce nguyên vẹn bàn cờ 20×18 ±12 trung vị;
texture luma gốc <1,0 → (0,0) confidence 0, null → fallback
block cũ). Tham số khóa trước browser (proto317 chạy lại gate
CLEAR 00:22:47Z, exit 0 00:30:26Z): baseQ gap1 18,96/28,21 gap2
18,35/20,96 gap5 11,71/17,69; shock dt0.1 it5 gap1 11,20/19,62
gap2 17,69/22,26 gap5 9,98/16,35 — cân bằng nhất họ
TV-ROF(lam.05/.1/.2)/Retinex((5,15,30),(3,9))/mean-shift
(hr15/25/40)/shock(dt0.2)/Weber(s40/80 lệch hẳn)/Frangi(w32/64).
Bench tươi 317 (hàm source thật, gate CLEAR 00:32:08Z, exit 0
00:32:31Z): baseQ gap1 11,63/20,56, gap2 18,44/21,38, gap5
11,71/17,69 total 5.271 ms; BE gap1 11,83/20,61, gap2
17,69/22,26, gap5 9,98/16,35 total 15.008 ms — caveat gap1
bench lệch proto, giữ nguyên tiêu chí. Tiêu chí: ĐẠT ≤15
INVALID≤1; TỐT HƠN Q <15,62 stab9v≤15,54; BÁC ≥15,62; pooled
rep1+rep2 main-only, không chọn rep/tham số.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts`: thêm
   STABILIZE_SHOCK_BE=false + DT=0,1 + ITER=5 +
   stabilizeShockFrame + stabilizeShockTranslation + nhánh
   estimateTranslation trước HOG_BD (texture<1,0 → (0,0) conf 0;
   null → fallback block). md5 8ce775c6.
2. `apps/web/src/lib/stabilizePreview317P1.test.ts` mới, 4 check:
   cờ SHOCK_BE + mọi cờ arm cũ false, dt/iter; frame shock hữu
   hạn đúng khổ, giống hệt dịch 0, hỏng null, phẳng nguyên;
   khôi phục dịch (2,−1) trong 1px, cờ tắt estimate nguyên;
   dịch ngược đổi dấu + kẹp ±maxShift.

## §3. Số đo arm BE
Bundle BE staging `index-Cx0V6X3R.js` 1.864.461 B (build exit 0
cả 2 rep, COPY_DIST=0).
- BE rep1 main-only 00:35:11–00:42:37Z exit 0, probe MAIN exit 1
  (INVALID bal-t1 tracked 7): stab10 mean 17,17
  (17,2373/17,3269/16,9447), stab15 18,09, stab21 17,93, bal
  18,71 (n=2), none 13,59; static OLD 2,0371; FPS off 7,82 sập,
  stab 2,97 tỉ lệ 0,38, rfMean stab 155,13 ms.
- BE rep2 main-only 00:43:27–00:50:31Z exit 0, probe MAIN exit 1
  (INVALID stab10-t1 tracked 7 + stab15-t1 tracked 6 + bal-t1
  tracked 7): stab10 mean 16,98 (n=2: 17,2404/16,7177), stab15
  18,47 (n=2), stab21 15,03, bal 16,45 (n=2), none 1,79;
  static OLD 2,0368; FPS off 7,32 sập, stab 3,26 tỉ lệ 0,45,
  rfMean 174,69 ms.
- Pooled (means-317-p1.py exit 0): stab10 **17,09** (sd 0,26,
  n=5), stab9v **17,22**, bal 17,58. INVALID chính 1.

## §4. B-verify / tone / FPS
- B main-only 00:50:40–00:54:28Z exit 0, probe MAIN exit 0:
  static 2,0375, stab10 19,49 **NGOÀI dải 16,69–19,46 (+0,03)**,
  stab9v 16,89, bal 17,33; bundle Y0EnfW16 1.863.809 B. FPS off
  14,38 sập, stab 11,18 tỉ lệ 0,78, rfMean 31,11 ms.
- Tone a/b exit 0, analyze/max exit 0 00:57:12Z: stereo max
  0,047175 dB 0/28, vid max 0,040740 dB 0/14, UI 5/5+5/5.
- FPS 0 run sạch mới (off sập cả 3 run: 7,82/7,32/14,38).

## §5. Kiểm chứng độc lập
- Unit tests run-tests317.sh exit 0 00:34:11Z: test 317 4 PASS;
  tổng 409 ok-lines, FAIL=0.
- Build exit 0 cả BE rep1/rep2/B staging; tsc không chạy riêng
  đợt này (build vite + esbuild tests) — không khẳng định tsc
  xanh.
- merge/compare-OLD exit 0 BE rep1/rep2/B (main-only, không
  seek; compare-seek exit 1 như tiền lệ main-only); means exit
  0 sau khi copy log stdout sang tên run-*.log means kỳ vọng.

## §6. Lỗi kit / ứng viên (tự báo)
- **Ứng viên ghi-trong-cửa tự khai: 1.** Proto lần đầu chạy gate
  CLEAR 23:40:43Z, DECODE-MEASURING lên giữa run (quan sát
  23:45:47Z) — proto317-out.txt (hidden_files, không phải repo)
  tiếp tục append trong cửa tới khi lane dừng proto ~23:45Z;
  gate chặn patch ngay sau đó, không ghi repo trong cửa. Trong
  cửa chỉ poll marker read-only; GO quan sát 00:22:30Z; proto
  chạy lại + patch/test/PREREG sau GO. Mọi ghi khác gate-check
  `|| exit 1` cùng lệnh (gate317 20 marker). Không marker W1
  hiện theo gate-check của lane tới lúc nộp.
- Proto lần đầu TV sai dấu gradient + Retinex sigma30 chậm —
  sửa separable blur + dấu Chambolle sau GO, chạy lại trọn, ghi
  nguyên cả hai (proto317-out-predecode.txt giữ).
- B-317 stab10 19,49 NGOÀI dải sát trần +0,03 + FPS 0 run sạch
  (off sập cả 3) — ghi nguyên, không chọn lại rep/run; đề xuất
  không cộng HỢP, parent/P4 quyết.
- BE rep1 none 13,59 vs rep2 1,79 (snapshot none lệch) — ghi
  nguyên trong means, không loại.
- Means FPS tổng in nhãn cũ "261-273/52 run" (script clone) —
  lane chỉ khẳng định 0 run sạch mới, pooled chính parent/P4.

## §7. Gate / boot / process redirect
Clone kit gate CLEAR 23:39:33Z, proto gate CLEAR 23:40:43Z,
DECODE marker lên giữa proto quan sát 23:45:47Z, gate chặn
patch, poll read-only, GO quan sát 00:22:30Z, proto chạy lại
00:22:47–00:30:26Z exit 0, patch/prereg 00:31:41Z, bench
00:32:08–00:32:31Z, tests exit 0 00:34:11Z, BE rep1
00:35:11–00:42:37Z, BE rep2 00:43:27–00:50:31Z, B
00:50:40–00:54:28Z, tone a/b + analyze/max exit 0 00:57:12Z.
Không marker W1 hiện theo gate-check của lane. Redirect đều
foreground gate-check cùng lệnh; không tee/process-substitution.
Boot đóng lane: 0fda70d7 (uptime -s 23:34:48Z), không reboot.

## §8. File đổi / stage
Paths `phase9-round317-p1.txt` (NUL-delimited, 4 entry text):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview317P1.test.ts
- docs/PHASE9_ROUND317_P1_LIMITS.md
- docs/PHASE9_ROUND317_P1_LIMITS.md.done
LIMITS cũng nộp hidden_files/round317-p1/P1_LIMITS.md (+.done);
kit đo hidden_files/round317-p1/ không vào paths. KHÔNG push.

## §9. Bàn giao
H1 VẪN MỞ, Q 15,62 tốt nhất cách bar 0,62. Arm BE shock
dt0,1/iter5 BÁC (pooled 17,09 n=5, +1,47 vs Q, INVALID chính 1
— trục shock đóng ở dạng này). B-317 hoàn thành nhưng stab10
19,49 NGOÀI dải sát trần +0,03 (static 2,0375) — đề xuất KHÔNG
cộng HỢP chính (giữ 37), parent/P4 quyết; FPS 0 run sạch mới.
Tone ĐẠT 0,047175/0,040740 dB. Nộp trước FREEZE 01:35Z.
