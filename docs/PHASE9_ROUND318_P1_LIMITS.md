# PHASE9_ROUND318_P1_LIMITS — P1-318 (Editing Core — H1 arm BF / B-verify / tone / FPS)

Đợt 318 mở sched 02:35:51Z 17/12/2026; FREEZE 04:35Z; hạn
cứng 05:35Z. P1-318 (§14.2(q)-317): H1 arm khác mọi trục đã đóng
(gồm shock dt0,1/iter5); Q 15,62 tốt nhất; cờ false giữ nguyên +
B-verify/tone/FPS; nộp đủ 3 cờ trước FREEZE, gate-check mọi ghi
kể cả proto. Boot mở đợt 96442d6f-563f-4777-9c6f-134b5e2c1318
(uptime -s 02:30:51Z); reboot giữa lane sang
06009125-8309-4163-aca1-a1bde15ff1ed (uptime -s 03:25:24Z) —
B attempt1 gián đoạn, chạy lại trọn; BF rep2 log hoàn chỉnh
exit 0 XONG 03:25:31Z (ghi nguyên quan sát, parent phán).
Clone kit gate CLEAR 02:38:47Z; proto gate CLEAR 02:40:47Z,
DECODE-MEASURING lên giữa proto (quan sát 02:43:03Z), gate chặn
patch 02:45:47Z; poll read-only, GO quan sát 03:12:52Z;
patch/test/PREREG ghi sau GO, TRƯỚC run browser đầu tiên
(bench 03:13:57–03:14:34Z).

## §0. Verdict (ĐỀ XUẤT, parent FINAL)
- **Arm BF (Q + SLIC superpixel-mean step8/compact20/iter5) —
  BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn tốt nhất.** Trục biểu
  diễn phân đoạn superpixel không nằm trong danh sách đã đóng
  (q)-317. Pooled OLD stab10 **18,77** (sd 2,31, khoảng
  16,81–21,91, **n=5**; rep1 18,68, rep2 18,83 — lệch rep
  0,15) vs bar ≤15, vs Q 15,62 (**+3,15**); stab9v pooled
  **16,27** tệ hơn Q 15,54; bal 16,38. **INVALID chính stab10
  = 1** (rep1 stab10-t1 tracked 7; probe MAIN exit 1 rep1,
  exit 0 rep2). Trục SLIC step8/c20/iter5 đóng ở dạng này.
  Cờ `STABILIZE_SLIC_BF=false`; mọi cờ arm khác false (chỉ
  BLUR_HALF_RES=true); stabilizePreview.ts md5 2edf4020.
- **B-verify — HOÀN THÀNH nhưng stab10 NGOÀI DẢI.** B main
  (chạy lại sau reboot) exit 0, probe MAIN exit 0: static OLD
  **2,0376** (trong 2,037±0,001), stab10 mean **20,65**
  (**NGOÀI dải 16,69–19,46**, cao hơn trần +1,19), stab9v
  16,41, bal 19,11. Bundle staging B `index-Y0EnfW16.js`
  1.863.809 B (trùng bundle neo 317, BF chết theo cờ false bị
  tree-shake). **Đề xuất KHÔNG cộng HỢP chính** (giữ 37) —
  parent/P4 quyết.
- **Tone — ĐẠT (a/b trên dist index-Y0EnfW16.js md5 59198dc7,
  cổng 5393/5394).** Stereo max ngoài cửa sổ đầu **0,045630 dB**
  ≤ 0,055 (0/28 vượt); vid max **0,051715 dB** ≤ 0,12 (0/14);
  UI 5/5 cả hai; analyze/max exit 0.
- **FPS — 2 run sạch mới nhưng tỉ lệ thấp.** BF rep1 off 22,22
  SẠCH, stab 4,64 tỉ lệ 0,21; BF rep2 off 31,13 SẠCH, stab
  9,50 tỉ lệ 0,31; B off 15,38 sập (0,57) — means exit 0.
  Pooled chính parent/P4 quyết. Vẫn KHÔNG ĐẠT 1,00×.

## §1. PREREGISTRATION arm BF (tóm tắt, PREREG-318.md)
Nền Q nguyên vẹn; chỉ đổi estimateTranslation:
stabilizeSlicTranslation (SLIC cả hai khung, tâm lưới step8,
5 iter gán argmin dy²+dx²+(20/8)²·Δluma², cập nhật tâm mean,
thay pixel bằng mean luma superpixel, rồi
estimateTranslationOnce nguyên vẹn bàn cờ 20×18 ±12 trung vị;
texture luma gốc <1,0 → (0,0) confidence 0, null → fallback
block cũ). Tham số khóa trước browser (proto318 gate CLEAR
02:40:47Z, exit 0 02:43:03Z): baseQ gap1 18,96/28,21 gap2
18,35/20,96 gap5 11,71/17,69; slic step8 c20 gap1 9,19/15,34
gap2 18,15/21,07 gap5 7,09/9,59 — cân bằng nhất họ
curvature-motion(dt0,1/0,2)/SLIC step12/FGS(lam10/50)/geomean3/
alphatrim5/tophat r2/entropy5. Bench tươi 318 (hàm source
thật, gate CLEAR 03:13:57Z, exit 0 03:14:34Z): baseQ gap1
11,63/20,56, gap2 18,44/21,38, gap5 11,71/17,69 total 823 ms;
BF gap1 15,79/17,03, gap2 18,44/20,96, gap5 10,74/12,27 total
35.627 ms — caveat gap1 bench lệch proto, giữ nguyên tiêu
chí. Tiêu chí: ĐẠT ≤15 INVALID≤1; TỐT HƠN Q <15,62
stab9v≤15,54; BÁC ≥15,62; pooled rep1+rep2 main-only, không
chọn rep/tham số.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts`: thêm
   STABILIZE_SLIC_BF=false + STEP=8 + COMPACT=20 + ITER=5 +
   stabilizeSlicFrame + stabilizeSlicTranslation + nhánh
   estimateTranslation trước SHOCK_BE (texture<1,0 → (0,0)
   conf 0; null → fallback block). md5 2edf4020.
2. `apps/web/src/lib/stabilizePreview318P1.test.ts` mới, 4
   check: cờ SLIC_BF + mọi cờ arm cũ false, step/compact/iter;
   frame SLIC hữu hạn đúng khổ, giống hệt dịch 0, hỏng null,
   phẳng nguyên; khôi phục dịch (2,−1) trong 1px, cờ tắt
   estimate nguyên; dịch ngược đổi dấu + kẹp ±maxShift.

## §3. Số đo arm BF
Bundle BF staging `index-Czuqfptb.js` 1.864.993 B (build exit
0 cả 2 rep, COPY_DIST=0).
- BF rep1 main-only 03:15:49–03:21:19Z exit 0, probe MAIN
  exit 1 (INVALID stab10-t1 tracked 7): stab10 mean 18,68
  (n=2), stab15 15,32, stab21 15,17, bal 17,33, none 16,81;
  FPS off 22,22 SẠCH, stab 4,64 tỉ lệ 0,21, rfMean stab
  122,54 ms.
- BF rep2 main-only 03:21:29–03:25:31Z exit 0, probe MAIN
  exit 0: stab10 mean 18,83, stab15 15,58, stab21 14,83, bal
  15,44, none 1,85; FPS off 31,13 SẠCH, stab 9,50 tỉ lệ
  0,31, rfMean 81,86 ms.
- Pooled (means-318-p1.py exit 0): stab10 **18,77** (sd 2,31,
  n=5), stab9v **16,27**, bal 16,38. INVALID chính 1.

## §4. B-verify / tone / FPS
- B attempt1 gián đoạn bởi reboot 03:25:24Z (log giữ
  run-B-rep1-stdout-interrupted-reboot.log); B chạy lại
  main-only 03:26:56–03:31:19Z exit 0, probe MAIN exit 0:
  static 2,0376, stab10 20,65 **NGOÀI dải 16,69–19,46
  (+1,19)**, stab9v 16,41, bal 19,11; bundle Y0EnfW16
  1.863.809 B. FPS off 15,38 sập, stab 8,71 tỉ lệ 0,57,
  rfMean 46,51 ms.
- Tone a/b exit 0 03:32:18–03:33:55Z, analyze/max exit 0:
  stereo max 0,045630 dB 0/28, vid max 0,051715 dB 0/14, UI
  5/5+5/5.
- FPS 2 run sạch mới (BF rep1/rep2 off 22,22/31,13, tỉ lệ
  0,21/0,31; B off sập).

## §5. Kiểm chứng độc lập
- Unit tests run-tests318.sh exit 0 03:14:47–03:15:31Z: test
  318 4 PASS; tổng 413 ok-lines, FAIL=0.
- Build exit 0 cả BF rep1/rep2/B staging; tsc không chạy
  riêng đợt này (build vite + esbuild tests) — không khẳng
  định tsc xanh.
- merge/compare-OLD exit 0 BF rep1/rep2/B (main-only, không
  seek; compare-seek exit 1 như tiền lệ main-only); means
  exit 0 sau khi copy log stdout sang tên run-*.log means kỳ
  vọng.

## §6. Lỗi kit / ứng viên (tự báo)
- **Ứng viên ghi-trong-cửa tự khai: 1.** Proto chạy gate CLEAR
  02:40:47Z, DECODE-MEASURING lên giữa run (quan sát
  02:43:03Z, proto kết thúc cùng lúc) — proto318-out.txt
  (hidden_files, không phải repo) append trong cửa; gate chặn
  patch 02:45:47Z, không ghi repo trong cửa. Trong cửa chỉ
  poll marker read-only (GO thoáng 02:44:59Z rồi marker lên
  lại); GO quan sát 03:12:52Z; patch/test/PREREG sau GO. Mọi
  ghi khác gate-check `|| exit 1` cùng lệnh (gate318 20
  marker). Không marker W1 hiện theo gate-check của lane tới
  lúc nộp.
- **Reboot giữa lane:** boot 96442d6f → 06009125 uptime -s
  03:25:24Z; BF rep2 log hoàn chỉnh XONG 03:25:31Z exit 0
  (ghi nguyên, parent phán tính hợp lệ); B attempt1 gián
  đoạn ở giai đoạn gate, chạy lại trọn 03:26:56Z.
- B-318 stab10 20,65 NGOÀI dải +1,19 — ghi nguyên, không chọn
  lại rep/run; đề xuất không cộng HỢP, parent/P4 quyết.
- BF rep1 none 16,81 vs rep2 1,85 (snapshot none lệch) — ghi
  nguyên trong means, không loại.
- Means FPS tổng in nhãn cũ "261-273/54 run" (script clone) —
  lane chỉ khẳng định 2 run sạch mới tỉ lệ 0,21/0,31, pooled
  chính parent/P4.
- Clone kit: dist staging mang tên dist317-runBF-* (script
  clone chưa đổi tiền tố dist/build) — chỉ tên thư mục kit,
  không ảnh hưởng số đo; ghi nguyên.

## §7. Gate / boot / process redirect
Clone kit gate CLEAR 02:38:47Z, proto gate CLEAR 02:40:47Z,
DECODE marker lên giữa proto quan sát 02:43:03Z, gate chặn
patch 02:45:47Z, poll read-only, GO quan sát 03:12:52Z,
patch/prereg sau GO, bench 03:13:57–03:14:34Z, tests exit 0
03:15:31Z, BF rep1 03:15:49–03:21:19Z, BF rep2
03:21:29–03:25:31Z, reboot 03:25:24Z sang 06009125, B chạy
lại 03:26:56–03:31:19Z, tone a/b + analyze/max exit 0
03:34:02Z. Không marker W1 hiện theo gate-check của lane.
Redirect đều foreground gate-check cùng lệnh; không
tee/process-substitution. Boot đóng lane: 06009125 (uptime -s
03:25:24Z).

## §8. File đổi / stage
Paths `phase9-round318-p1.txt` (NUL-delimited, 4 entry text):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview318P1.test.ts
- docs/PHASE9_ROUND318_P1_LIMITS.md
- docs/PHASE9_ROUND318_P1_LIMITS.md.done
LIMITS cũng nộp hidden_files/round318-p1/P1_LIMITS.md (+.done);
kit đo hidden_files/round318-p1/ không vào paths. KHÔNG push.

## §9. Bàn giao
H1 VẪN MỞ, Q 15,62 tốt nhất cách bar 0,62. Arm BF SLIC
step8/c20/iter5 BÁC (pooled 18,77 n=5, +3,15 vs Q, INVALID
chính 1 — trục SLIC đóng ở dạng này). B-318 hoàn thành nhưng
stab10 20,65 NGOÀI dải +1,19 (static 2,0376) — đề xuất KHÔNG
cộng HỢP chính (giữ 37), parent/P4 quyết; FPS 2 run sạch mới
tỉ lệ 0,21/0,31. Tone ĐẠT 0,045630/0,051715 dB. Reboot giữa
lane sang 06009125 (03:25:24Z). Nộp trước FREEZE 04:35Z.
