# PHASE9_ROUND311_P1_LIMITS — P1-311 (Editing Core — H1 arm AY / B-verify / tone / FPS)

Đợt 311 mở sched 05:35:51Z 16/12/2026; FREEZE 07:35Z; hạn cứng
08:35Z. P1-311 (§14.2(q)-310): H1 arm khác mọi trục đã đóng;
Q 15,62 tốt nhất; cờ false giữ nguyên + B-verify/tone/FPS;
nộp đủ 3 cờ trước FREEZE. Boot đầu lane a3cc344b (uptime -s
05:14:59Z); REBOOT giữa lane 06:41:02Z → boot 9fa6ae32 (AY rep1
attempt1 bị giết giữa probe, retry attempt2). Kit clone + proto311
ghi 05:41–05:42Z khi gate CLEAR quan sát trực tiếp; DECODE marker
BLOCKED quan sát 05:45:51Z (birth 05:46:24Z), CLEAR quan sát
06:33:11Z. PREREGISTRATION round311-p1/PREREG-311.md TRƯỚC run
browser đầu tiên (sau bench offline tươi).

## §0. Verdict
- **Arm AY (Q + non-local means h=16, search r=2, patch 3×3,
  σ=5) — BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn tốt nhất.**
  Trục khử nhiễu tự tương đồng phi cục bộ không nằm trong danh
  sách đã đóng (q)-310. Pooled OLD stab10 **18,23** (sd 1,20,
  khoảng 16,00–19,20, n=6; rep1 19,05, rep2 17,40) vs bar ≤15,
  vs Q 15,62 (**+2,61**); stab9v pooled **17,62** tệ hơn Q
  15,54; bal 16,19. **INVALID chính stab10 = 0** (cổng ≤1 đạt;
  INVALID phụ: bal-t1 cả 2 rep, stab21-t1 rep1). Offline tốt
  mọi gap (10,88/13,10/11,31) không chuyển thành MAE browser —
  caveat đăng ký trước (chi phí NLM + tiền lệ offline tốt
  browser bác) nhất quán: search **116,37 ms/lần** rep1 /
  **65,41 ms/lần** rep2 (vs B 5,70) làm paints stab10 sập
  1,44/4,64, tracking thưa. Trục NLM h16 đóng ở dạng này.
  Cờ `STABILIZE_NLM_AY=false`; mọi cờ arm khác false (kiểm trực
  tiếp: chỉ BLUR_HALF_RES=true như cũ); stabilizePreview.ts
  md5 1c187e1f.
- **B-verify — HOÀN THÀNH, stab10 TRONG DẢI.** B main rep1 exit
  0, probe MAIN exit 0: static OLD **2,0369** (trong
  2,037±0,001), stab10 mean **17,91** (21,289/17,085/15,347 —
  **trong dải 16,69–19,46**), stab9v 16,03, bal 17,01. Bundle
  staging B `index-DsQD9ZZ3.js` 1.863.699 B (khác Dv4FYc5Y
  +95 B do LUT const NLM còn lại khi cờ false — tự khai §6).
  **Đề xuất cộng HỢP chính** 34 → 35 run (parent/P4 quyết số
  chính xác).
- **Tone — ĐẠT (a/b trên dist Dv4FYc5Y, cổng 5393/5394).**
  Stereo max ngoài cửa sổ đầu **0,046796 dB** ≤ 0,055 (0/28
  vượt); vid max **0,058782 dB** ≤ 0,12 (0/14); UI 5/5 cả hai.
- **FPS — 1 run sạch mới (B).** AY rep1 off 7,89 / rep2 off
  8,65 không sạch; **B off 30,91 sạch, tỉ lệ stab/off 0,58**
  (means-311 exit 0). Pooled chính parent/P4 quyết. Vẫn KHÔNG
  ĐẠT 1,00×.

## §1. PREREGISTRATION arm AY (tóm tắt, PREREG-311.md)
Nền Q nguyên vẹn; chỉ đổi estimateTranslation:
stabilizeNlmTranslation (NLM h=16 search r=2 patch 3×3 σ=5,
LUT exp bước 0,01, rồi block SAD bàn cờ 20×18 ±12 trung vị
nguyên vẹn; texture luma gốc <1,0 → (0,0) confidence 0, null →
fallback block cũ). h/r/σ khóa trước browser (proto311: NLM
h16 cân bằng nhất họ NLM h6/h10/TV/Retinex/TKEO/unsharp/
shape-index/Frangi/monogenic/entropy). Bench offline tươi 311
(bench-311.mjs, hàm source thật, gate CLEAR 06:35:54Z): baseQ
gap1 11,63/20,56, gap2 18,44/21,38, gap5 11,71/17,69; **AY
gap1 10,88/15,67 drift 12,4, gap2 13,10/13,13, gap5
11,31/17,37**; chi phí 6.537 ms vs baseQ 553 ms/255 cặp.
Caveat chi phí + tiền lệ offline tốt browser bác. Tiêu chí:
ĐẠT ≤15 INVALID≤1; TỐT HƠN Q <15,62 stab9v≤15,54; BÁC ≥15,62;
pooled rep1+rep2 main-only (DECODE ăn giờ), không chọn rep/h.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts`: thêm
   STABILIZE_NLM_AY=false + H=16/SEARCH_R=2/SIGMA=5 + WLUT +
   stabilizeNlmFrame (integral-image patch 3×3) +
   stabilizeNlmTranslation + nhánh estimateTranslation trước
   CLAHE_AX (texture<1,0 → (0,0) conf 0; null → fallback
   block). md5 1c187e1f. Lưu ý biên: patch divisor theo diện
   tích thật ở biên (proto chia 9 kèm pad) — nội thất giống hệt.
2. `apps/web/src/lib/stabilizePreview311P1.test.ts` mới, 4
   check: cờ NLM_AY + mọi cờ arm cũ false, h/r/σ; khung NLM
   hữu hạn + giống hệt dịch 0, hỏng null, phẳng giữ nguyên;
   khôi phục dịch (2,−1) trong 1px, cờ tắt estimate nguyên;
   dịch ngược đổi dấu + kẹp ±maxShift.

## §3. Số đo arm AY
Bundle AY staging `index-DAZRdN6b.js` 1.864.782 B (build exit
0, COPY_DIST=0).
- AY rep1 attempt1 06:38:53Z bị reboot 06:41:02Z giết giữa
  probe (log giữ run-AY-rep1-attempt1-reboot.log, không merge);
  attempt2 main-only 06:42:40–06:50:20Z exit 0 (probe MAIN
  exit 1 INVALID phụ): stab10 mean 19,05
  (19,075/19,198/18,888), stab15 16,90, stab21 17,94, bal
  16,35, none 20,74; static OLD 2,0369; FPS off 7,89 không
  sạch, stab 1,44 tỉ lệ 0,18, search 116,37 ms/lần (loadavg
  trước FPS 10,49).
- AY rep2 main-only 06:50:36–06:56:57Z exit 0 (probe MAIN
  exit 1 INVALID phụ bal-t1): stab10 mean 17,40
  (18,378/17,829/16,001), stab15 17,28, stab21 17,10, bal
  16,03, none 20,74; static OLD 2,0368; FPS off 8,65 không
  sạch, stab 4,64 tỉ lệ 0,54, search 65,41 ms/lần.
- Pooled (means-311-p1.py exit 0 sau khi bổ sung .log):
  stab10 **18,23** (sd 1,20, n=6), stab9v **17,62**, bal
  16,19. INVALID chính 0.

## §4. B-verify / tone / FPS
- B main-only 06:57:05–07:02:00Z exit 0, probe MAIN exit 0:
  static 2,0369, stab10 17,91 **TRONG dải**, stab9v 16,03,
  bal 17,01; bundle DsQD9ZZ3 1.863.699 B. FPS off 30,91
  **sạch**, stab 17,93 tỉ lệ **0,58**, search 5,70 ms/lần.
- Tone a 07:02:27–07:03:20Z, b 07:03:33–07:04:24Z,
  analyze/max exit 0: stereo max 0,046796 dB 0/28, vid max
  0,058782 dB 0/14, UI 5/5+5/5.
- FPS 1 run sạch mới (B 0,58); AY 0 run sạch.

## §5. Kiểm chứng độc lập
- Unit tests run-tests311.sh 06:37:31–06:38:12Z: test 311
  4 PASS, hồi quy PASS trừ 246 timing flaky (rerun riêng
  06:38:38Z PASS); tổng 382 ok-lines.
- Build exit 0 cả AY rep1/rep2/B staging; tsc không chạy riêng
  đợt này (build vite + esbuild tests PASS) — không khẳng định
  tsc xanh.
- merge/compare/exp-traj/compare-OLD exit 0 AY rep1/rep2/B
  (main-only, không seek; compare-seek exit 1 như tiền lệ
  main-only); means exit 0.

## §6. Lỗi kit / ứng viên (tự báo)
- **Ứng viên ghi-trong-cửa tự khai: 0.** Clone kit + proto311.py
  ghi 05:41–05:42Z khi gate CLEAR quan sát trực tiếp (trước
  marker BLOCKED quan sát 05:45:51Z). Trong cửa DECODE chỉ
  poll gate read-only; proto311b (biến thể h) bị gate chặn
  05:45:51Z, không ghi được — h=16 khóa từ proto311. Mọi ghi
  sau GO gate-check `|| exit 1` cùng lệnh.
- Reboot 06:41:02Z giữa AY rep1 attempt1 (boot a3cc344b →
  9fa6ae32); attempt1 không merge, retry attempt2 là rep1
  chính thức. Bundle B DsQD9ZZ3 khác Dv4FYc5Y (+95 B LUT const
  không tree-shake hết) — tone vẫn trên dist Dv4FYc5Y. Means
  lần đầu exit 1 thiếu run-*.log (chỉ có -stdout.log); bổ
  sung bản sao .log rồi exit 0. Nhãn arm trong means còn chữ
  "CLAHE tile16x12" (chuỗi mô tả cũ, số đo AY thật qua log
  consts nlmAY=true). Load nặng làm AY search 65–116 ms/lần +
  FPS AY không sạch — ghi nguyên, không chọn lại rep/run.

## §7. Gate / boot / process redirect
Clone kit 05:41:20Z, proto 05:42:17Z (gate CLEAR), DECODE
BLOCKED quan sát 05:45:51Z, poll read-only, CLEAR quan sát
06:33:11Z, patch 06:34:40Z, test+kit 06:35:27Z, bench
06:35:54–06:36:53Z, prereg+tests 06:37:31–06:38:12Z, AY rep1
attempt1 06:38:53Z (reboot 06:41:02Z), attempt2
06:42:40–06:50:20Z, AY rep2 06:50:36–06:56:57Z, B
06:57:05–07:02:00Z, tone 07:02–07:04Z, means 07:04:56Z.
Không marker W1 hiện theo gate-check của lane. Redirect đều
foreground gate-check cùng lệnh; không tee/process-substitution.
Boot đóng lane: 9fa6ae32 (uptime -s 06:41:02Z).

## §8. File đổi / stage
Paths `phase9-round311-p1.txt` (NUL-delimited, 4 entry text):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview311P1.test.ts
- docs/PHASE9_ROUND311_P1_LIMITS.md
- docs/PHASE9_ROUND311_P1_LIMITS.md.done
LIMITS cũng nộp hidden_files/round311-p1/P1_LIMITS.md (+.done);
kit đo hidden_files/round311-p1/ không vào paths. KHÔNG push.

## §9. Bàn giao
H1 VẪN MỞ, Q 15,62 tốt nhất cách bar 0,62. Arm AY NLM h16 BÁC
(pooled 18,23 n=6, +2,61 vs Q, INVALID chính 0, search
65–116 ms/lần sập paints — trục NLM đóng ở dạng này). B-311
hoàn thành stab10 17,91 TRONG dải (static 2,0369) — đề xuất
cộng HỢP chính 34 → 35, parent/P4 quyết; FPS 1 run sạch mới
B 0,58. Tone ĐẠT 0,046796/0,058782 dB. Nộp trước FREEZE
07:35Z.
