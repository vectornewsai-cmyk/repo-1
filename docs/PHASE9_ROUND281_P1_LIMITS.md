# PHASE9_ROUND281_P1_LIMITS — P1-281 (Editing Core — H1 arm V / B-verify / tone / FPS)

Đợt 281 mở 02:35:51Z 12/12/2026; FREEZE ~04:35:51Z; hạn cứng
05:35:51Z. P1-281 (bàn giao (j)(q)-280): (1) H1 arm kế tiếp KHÁC
trục shrinkage (U bác pooled 16,71), zoom/crop (T bác 17,00),
timing (S bác 16,10), kernel (R bác 15,68); Q 15,62 tốt nhất cách
bar 0,62; mọi cờ mặc định false, KHÔNG bật MART_Q mặc định;
(2) B-verify; (3) tone + FPS, tránh cửa DECODE/W1.
PREREGISTRATION viết trong kit (round281-p1/PREREG-281.md) TRƯỚC
run đầu tiên (gate CLEAR 02:40:03Z, sau bench offline). Mọi ghi
qua `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; }
|| exit 1` + gate281.sh thật trong cùng lệnh; gate-check ngay
trước lần ghi LIMITS này (CLEAR 03:45:40Z, bài học F-280-P2-1).
Boot: đầu đợt uptime -s 02:35:06Z, boot_id
af33f0dc-9e15-49fc-b835-2fa70720de9f (brief parent khả năng
#273/reboot #92, #272 chết — đánh số do T01/T2 xác minh).
**REBOOT GIỮA ĐỢT:** trong lúc chờ DECODE GO, máy reboot —
kiểm 03:12:37Z: uptime -s 03:11:46Z, boot_id mới
7b3f9312-19cc-42e9-8785-934d0c16a00c; kiểm lại 03:45:29Z boot
không đổi nữa. Phần bị ảnh hưởng (seek V rep1) đã chạy lại trọn
sau GO trên boot mới; main V rep1 (trước reboot) giữ nguyên vì
snapshot đã ghi xong trước cửa DECODE — không rerun main.

## §0. Verdict (ĐÓNG ~03:46Z — P1-281, trước FREEZE)

- **Arm V (Q + span scale 0,8, trục độ rộng cửa sổ martingale)
  — BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn là arm tốt nhất.**
  Pooled OLD stab10 **17,71** (sd 1,69, khoảng 15,44–19,45,
  n=6; rep1 18,29, rep2 17,13 — lệch rep 1,16) vs bar ≤15
  (cách 2,71), vs Q 15,62 (**+2,09**), vs U 16,71 (+1,00), vs
  T 17,00 (+0,71). stab9v **15,87** (sd 2,99) — tệ hơn Q 15,54
  (+0,33); bal 15,59; stab15 rep 16,29/14,87; stab21 rep
  15,31/13,34. Validity **0 INVALID / 30 snapshot main**
  (rep1 main+seek 23 snap, 1 INVALID seek shaky1080/bal tracked
  6 < 8 sau 3 attempt; rep2 main 15/15). Theo prereg pooled
  ≥ Q → **BÁC**: thu hẹp span 20% tệ hơn Q rõ trên browser dù
  bench GT snap ủng hộ — trục độ rộng cửa sổ (phía thu hẹp)
  đóng. Cờ `STABILIZE_MARTSPAN_V` giữ trong source, mặc định
  **false**; MART_Q/MARTGAUSS_R/MARTDELAY_S/MARTZOOM_T/
  MARTSHRINK_U vẫn false (kiểm trực tiếp sau B).
- **B-verify — ĐẠT neo + TRONG dải.** B main-only 17/17: static
  **2,0369** (neo 2,037 ± 0,001 ✓), stab10
  21,369/18,3227/16,0111 (mean **18,57 — trong dải rep B
  16,69–19,46**), stab9v 17,89, bal 16,79, none 13,6863.
  Bundle staging B `index-DtJ4oPfW.js` 1.863.147 byte, md5
  9f3ebdd67c10a3b3dff20269aeecd1ca — trùng bundle B đợt 280
  (cờ V false bị loại khỏi bundle). Pooled B theo means script
  = 18,78 (sd 3,37, n=54); tập HỢP P4/parent quyết rep 281.
- **Tone — ĐẠT (2 lần a/b trên staging B DtJ4oPfW, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,047 dB**
  (a 0,047 / b 0,043) ≤ ngưỡng 0,055; vid cửa dài max
  **0,069 dB** (a 0,069 / b 0,047) ≤ 0,12; dropout thực
  [0,0]; UI 5/5 cả hai lần.
- **FPS — V rep2 + B sạch.** V rep1 off 15,91/stab10 9,77 =
  0,61× thô (off < 18, loại khỏi pooled sạch); V rep2 off
  26,75/stab10 25,13 = **0,94× SẠCH**; B off 37,50/stab10
  20,12 = **0,54× SẠCH**. Vẫn KHÔNG ĐẠT 1,00×.
- **Gate:** DECODE mở giữa seek V rep1 (probe từ chối ghi
  comb720__deint-d05-seek2.rgb 02:44:35.416Z, exit 2) — run
  script **DỪNG NGAY, không merge/compare/hậu xử lý** trong
  cửa. P1 chỉ đọc marker chờ GO; reboot 03:11:46Z trong lúc
  chờ, marker còn sau reboot; marker biến mất quan sát
  03:20:05Z, gate CLEAR 03:20:14Z, seek chạy lại trọn sau GO.
  Không thấy W1 marker lần nào. Chi tiết §7 — P3/T4 quét độc
  lập quyết cuối.

## §1. PREREGISTRATION arm V — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm V = Q + SPAN SCALE 0,8 (trục độ rộng cửa sổ)
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72.
- Chỉ đổi: `smoothedMartingaleCentered(0,8·W)` thay vì `(W)`,
  W = smoothing/fps. Stab10: nửa-span 10f → 8f, span 20f → 16f;
  stab15/21 scale tương tự.
- Kernel vẫn hộp đều, nửa tương lai dự đoán raw(t) như Q —
  không đổi kernel shape (R), không co biên độ correction (U),
  không zoom (T), không delay/timing (S).
- Bench GT shaky720 (target gauss-centered span21 σ5) trước
  prereg: Q martHalf10 snapMean 4,43 / mean20–140 3,97 px720;
  half=8 snapMean 4,06 / mean 3,99; half=6: 4,24/4,43;
  half=12: 4,98/4,14; half=14/16 tệ hơn. Ứng viên loại: past
  median/trim25 (snap 5,16/4,97), correction cap 6px720 (snap
  3,86 nhưng mean 4,15 tệ hơn Q), snapshot cap (lẫn, gần trục
  biên độ), deadband/quantization/slew/damped-velocity (tệ
  hơn hoặc lẫn nặng). Caveat ghi trước: bench frame dày,
  estimator hoàn hảo, chỉ target stab10; browser tick thưa/
  drift có thể làm mất lợi thế — và đúng vậy đã xảy ra.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled n=6: rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP 19 run 18,84; K 16,69; O 16,57; Q 15,62
  (stab9v 15,54); R 15,68; S 16,10; T 17,00; U 16,71.
- B-verify kỳ vọng static 2,037 ± 0,001, stab10 trong dải
  16,69–19,46. Tone ngưỡng 0,055 dB, vid 0,12 dB. FPS chỉ run
  sạch off ≥ 18 vào pooled sạch.

## §2. Patch source

1. `apps/web/src/lib/stabilizePreview.ts` (md5 trước
   a93b65074d18ea12a38d31136e9f56c0 → sau, cờ V false,
   14a0cc02fc95a42570da2debb29f8611): thêm
   `STABILIZE_MARTSPAN_V = false`,
   `STABILIZE_MARTSPAN_V_SCALE = 0.8`,
   `stabilizeMartSpanWindow(winSec, scale=0.8)` thuần (scale
   không hợp lệ → 1, winSec không hợp lệ giữ nguyên).
2. `apps/web/src/preview.tsx` (md5 3bff56a0bdf8324b35b46f274808885f
   → e6ebd44bc287449f743b692c61adc632): import cờ/helper V;
   nhánh V sau S/R/U/T, trước Q:
   `smoothedMartingaleCentered(stabilizeMartSpanWindow(winSec),
   stabFps)`, `observeCorrection(sm.x-rawD.x, sm.y-rawD.y)`,
   cập nhật maxCorr.
3. `apps/web/src/lib/stabilizePreview281P1.test.ts` mới, 5
   check: cờ V/Q/R/S/T/U false + scale 0,8; scale cửa sổ; đầu
   vào không hợp lệ; quỹ đạo tĩnh không phá static; span ngắn
   bám sát hơn sau bước nhảy.

Trong các run V script flip `STABILIZE_MARTSPAN_V=true`; run B
flip về false cùng các cờ arm khác. Source cuối đã kiểm: mọi
cờ MART_* false, MODE=frame, STRIDE=2, md5 như trên.

## §3. Số đo arm V

Bundle V staging `index-aUEHlAk_.js` 1.863.022 byte, md5
738635418ddfd5636c39369b8081f309 (cả hai rep, build exit 0,
COPY_DIST=0 — không copy dist chung).

- **V rep1 main** (gate CLEAR 02:40:36Z, loadavg mở đầu
  3,77/4,09/2,00): 17/17 pass. Static OLD **2,0368**. Stab10
  19,1339/19,4532/16,2682 (mean 18,29); stab15 mean 16,29;
  stab21 mean 15,31; bal mean 15,94; none 13,6863. FPS off
  15,91/stab10 9,77 = 0,61× thô (không sạch). Seek bị DECODE
  chặn giữa chừng (xem §7), chạy lại sau GO: seek 9/9, merge
  23 snapshot (main 15 + seek 8), cases 26/26, 1 INVALID seek
  shaky1080/bal (tracked 6 < 8 sau 3 attempt).
- **V rep2 main-only** (03:29:58–03:36:06Z, loadavg mở đầu
  1,02/3,46/2,96): 17/17 pass, merge 15 snapshot. Static OLD
  **2,0376**. Stab10 18,9433/15,4434/16,9898 (mean 17,13);
  stab15 mean 14,87; stab21 mean 13,34; bal mean 15,24. FPS
  off 26,75/stab10 25,13 = **0,94× SẠCH**.
- **Pooled (means-281-p1.py, exit 0):** stab10 **17,71**
  (sd 1,69, khoảng 15,44–19,45, n=6), stab9v **15,87**
  (sd 2,99), bal 15,59, lệch rep 1,16. Đối chiếu tay:
  (54,87 + 51,38)/6 = 17,71 ✓.

## §4. B-verify / tone / FPS

- B main-only (03:36:50–03:40:03Z, loadavg mở đầu
  2,79/4,63/3,82): build exit 0, 17/17 pass, merge 15
  snapshot. Static 2,0369; stab10 mean 18,57; stab15 mean
  16,90; stab21 mean 18,20; bal mean 16,79; stab9v 17,89;
  none 13,6863. FPS off 37,50/stab10 20,12 = 0,54× SẠCH.
- Tone a (03:41:37Z) + b (03:42:38Z) trên staging B, analyze
  exit 0: stereo max 0,047 dB ≤ 0,055; vid max 0,069 dB
  ≤ 0,12; dropout [0,0]; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập

- Unit tests `run-tests281.sh`: lần 1 FAIL=1 duy nhất test
  246 (tỉ lệ tăng tốc 0,97× < 2× — flake hiệu năng dưới tải);
  chạy lại FAIL=0, TOTAL-OK-LINES 266, test 281 5/5 PASS.
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (V rep1/rep2, B); COPY_DIST=0.

## §6. Lỗi kit (tự báo)

- `compare-281-p1-seek-runV.mjs` ban đầu copy từ runU còn trỏ
  `headed-parity-runU` → compare-seek exit 1 sau V rep1; sửa
  thành `headed-parity-runV`, chạy lại exit 0.
- `run-V-rep1.log` hiện là log seek chạy lại (ghi đè log main)
  nên means đọc FPS V rep1 = None; FPS thật (off 15,91, không
  sạch) nằm trong `run-V-rep1-decode-blocked.log`. Không ảnh
  hưởng pooled FPS sạch; không sửa log để giả lập.

## §7. Gate / reboot (chi tiết để P3/T4 quét độc lập)

- 02:44:35.416Z: DECODE marker xuất hiện giữa seek V rep1;
  probe từ chối ghi comb720__deint-d05-seek2.rgb, exit 2; run
  dừng ngay, không merge/compare/hậu xử lý trong cửa. Log bị
  chặn giữ nguyên, copy thành run-V-rep1-decode-blocked.log
  sau GO.
- Trong lúc chờ GO: reboot 03:11:46Z (boot_id
  7b3f9312-19cc-42e9-8785-934d0c16a00c), marker DECODE vẫn còn
  sau reboot. Lane chỉ đọc marker, không ghi file khi chờ.
- 03:20:05Z marker biến mất (quan sát), gate CLEAR 03:20:14Z;
  seek V rep1 chạy lại trọn, merge với main scratch có sẵn.
- Không thấy W1 marker trong mọi lần kiểm của lane. Mọi lệnh
  ghi đều có gate-check `|| exit 1` thật đứng trước.

## §8. File đổi / stage

Paths `phase9-round281-p1.txt` (NUL-delimited, 5 entry text,
không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/preview.tsx
- apps/web/src/lib/stabilizePreview281P1.test.ts
- docs/PHASE9_ROUND281_P1_LIMITS.md
- docs/PHASE9_ROUND281_P1_LIMITS.md.done

Kit đo ở hidden_files/round281-p1/ (prereg, bench, log, means,
tone) — không vào paths. KHÔNG push, không release/tag.

## §9. Bàn giao

- H1 VẪN MỞ. Q 15,62 vẫn tốt nhất, cách bar ≤15 là 0,62. Arm
  đã bác: R (kernel), S (timing), T (zoom), U (shrinkage),
  V (span thu hẹp). Cờ V giữ false; không bật Q mặc định —
  parent/P4 quyết.
- Pooled B tập HỢP: parent/P4 quyết có cộng rep B-281
  (stab10 18,57) hay không.
- FPS sạch đợt này: V rep2 0,94×, B 0,54× — vẫn dưới 1,00×.
