# PHASE9_ROUND305_P1_LIMITS — P1-305 (Editing Core — H1 arm AT / B-verify / tone / FPS)

Đợt 305 mở sched 05:35:51Z 15/12/2026; FREEZE 07:35Z; hạn cứng
08:35Z. P1-305 (aggregate 304 §14.2 (q)(j)): H1 arm kế tiếp KHÁC
mọi trục đã đóng tới AS (chamfer 16,80); Q 15,62 tốt nhất; cờ
false giữ nguyên + B-verify/tone/FPS; gate-check mọi ghi kể cả
bench redirect `|| exit 1`; không khởi process redirect sát S1,
không để unit tests chạy xuyên marker DECODE. Boot đầu đợt
ac2d010b-ff5e-4c17-ac53-0d1bb59f8ce7 (uptime -s 05:27:46Z);
reboot giữa B-verify 07:41:17Z boot 1ae901f7-c731-496e-a1a4-
78fdb1062bbb (parent phán số thứ tự). DECODE marker sinh
05:44:29Z, BLOCKED tới CLEAR 07:04:43Z — lane poll read-only,
không ghi/run nặng trong cửa (ứng viên CPU §6). PREREGISTRATION
round305-p1/PREREG-305.md TRƯỚC run browser đầu tiên (sau bench
offline). Nộp SAU FREEZE (DECODE ăn ~80 phút + reboot + B fail
CDP) nhưng trước hạn cứng — tự khai §6.

## §0. Verdict
- **Arm AT (Q + HORN–SCHUNCK variational dense flow alpha=30
  iter=50) — BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn tốt nhất.**
  Pooled OLD stab10 **21,26** (sd 1,14, khoảng 20,30–22,79,
  n=4 — rep1 mean 21,55, rep2 mean 20,97; main-only cả hai rep
  vì DECODE ăn giờ) vs bar ≤15, vs Q 15,62 (**+5,64**); stab9v
  **20,80** tệ hơn Q 15,54; bal 19,36. **INVALID chính = 2**
  (stab10@1-t1 cả hai rep, tracked 4 và 5 < 8) — vượt trần 1
  đã đăng ký. Offline gap1 snap 5,87/m 4,79 không chuyển thành
  MAE browser: HS 50 vòng quá chậm live (search 60–114 ms/lần
  dưới load, tracked thấp, paints ~1/s) + alpha nhạy/gap2-5 tệ
  đúng caveat PREREG-305. Trục HS alpha30/iter50 đóng ở dạng
  này. Cờ `STABILIZE_HS_AT=false`; mọi cờ arm khác false (kiểm
  trực tiếp: chỉ BLUR_HALF_RES=true như cũ); preview.tsx md5
  0160a9e2 giữ nguyên; stabilizePreview.ts md5 370fb90a.
- **B-verify — KHÔNG HOÀN THÀNH.** B main attempt1 bị reboot
  07:41:17Z giết giữa probe; retry 2/3/4 fail CDP timeout/socket
  (07:50:38Z, 07:55:21Z, 07:58:17Z). Bundle staging B
  `index-Dv4FYc5Y.js` 1.863.604 B md5 42d07fbf (trùng bundle B
  288–304, code AT tree-shake khi cờ false) nhưng không có số
  static/stab10 rep B-305 để cộng HỢP chính 32 run/18,55 —
  parent/P4 quyết, không tự cộng.
- **Tone — ĐẠT (a/b trên staging B Dv4FYc5Y, cổng 5393/5394).**
  Stereo max ngoài cửa sổ đầu **0,046230 dB** ≤ 0,055; vid max
  **0,032805 dB** ≤ 0,12; UI 5/5 cả hai lần.
- **FPS — 0 run sạch mới.** AT rep1/rep2 off=? (FPS section
  fail "không playing", off 7,82 rep1 dưới load); B không hoàn
  thành. Pooled sạch script giữ 41 run/0,56 (nhãn cũ), parent/
  P4 quyết pooled chính 36 run/0,57. Vẫn KHÔNG ĐẠT 1,00×.

## §1. PREREGISTRATION arm AT (tóm tắt, PREREG-305.md)
Nền Q nguyên vẹn; chỉ đổi estimateTranslation: HS dense flow
(Ix,Iy trung bình prev/curr, It=curr−prev, alpha=30, 50 vòng
Jacobi), trung vị u/v lưới bước 2 margin maxShift, kẹp
±maxShift, texture luma gốc <1,0 → (0,0) confidence 0.
Bench offline (stdout, không redirect): baseQ gap1 11,63/20,56,
gap2 18,44/21,38, gap5 11,71/17,69; **HS a30 i50 gap1
5,87/4,79 drift 8,2, gap2 21,73/23,97, gap5 35,59/37,75**.
Loại: prior lambda50–1000 bất ổn gap; gabor/histeq/localstd/
gamma/CLAHE/guided/LoG/LBP/HOG/frangi/phase aux; median/bilat/
aniso/unsharp/NLM/TV repl; meansub r4 (=AG DoG 9,61/16,34);
retinex 9,01/17,08 (gần AG/AP); gaincomp; pyramid (=base);
HS a10 14,47/18,90, a100 28,40/31,24. Caveat alpha nhạy +
gap2/5 tệ + tiền lệ AD/AH. Tiêu chí: ĐẠT ≤15 INVALID≤1;
TỐT HƠN Q <15,62 stab9v≤15,54; BÁC ≥15,62; pooled rep1+rep2
main-only (DECODE ăn giờ), không chọn rep/alpha lại.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts`: thêm
   `STABILIZE_HS_AT=false`, `STABILIZE_HS_AT_ALPHA=30`,
   `STABILIZE_HS_AT_ITER=50`, `stabilizeHsTranslation` (HS
   Jacobi 50 vòng, trung vị margin, confidence tỉ lệ mẫu trong
   1px, blocksUsed=5, meanBestSad residual brightness), nhánh
   AT trước CHAMF_AS trong wrapper; cờ tắt = hành vi cũ.
2. `apps/web/src/lib/stabilizePreview305P1.test.ts` mới, 4
   check: cờ AT + mọi cờ arm cũ false, alpha/iter; khung giống
   hệt dịch ~0, hỏng null; khôi phục (2,−1) trong 1px, cờ tắt
   estimate nguyên; dịch ngược đổi dấu + kẹp ±maxShift.
Run AT flip HS_AT=true (MART_Q=true, mọi cờ arm khác false
cưỡng chế + grep verify từng cờ); run B flip về false.

## §3. Số đo arm AT
Bundle AT staging `index-CiITvtC3.js` 1.864.948 B md5 7fe9e98c
(build exit 0, COPY_DIST=0).
- AT rep1 main-only (attempt1 fail timeout media bin 07:17:28Z
  dưới load 12,46; retry1 07:17:36–07:27:34Z exit 0): stab10
  mean 21,55, stab15 21,09, stab21 21,72, bal 19,74, none
  18,07; static OLD 2,0376; INVALID chính 1 (stab10 t1
  tracked 4); FPS off 7,82 không sạch, search 60–114 ms/lần.
- AT rep2 main-only (07:27:49–07:37:05Z exit 0): stab10 mean
  20,97, stab15 21,38, stab21 18,97, bal 18,79, none 1,95;
  static OLD 2,0375; INVALID chính 1 (stab10 t1 tracked 5;
  thêm stab15/bal t1 INVALID ngoài slot chính); FPS off=?
  không sạch.
- Pooled (means-305-p1.py exit 0): stab10 **21,26** (sd 1,14,
  n=4), stab9v **20,80** (sd 1,30), bal 19,36.

## §4. B-verify / tone / FPS
- B main attempt1 07:37:13Z, reboot 07:41:17Z giết giữa probe
  (log dừng 07:41:24Z, không manifest); retry fail CDP
  07:50:38Z / 07:55:21Z / 07:58:17Z. Không số B-305.
- Tone a 07:58:28–07:59:15Z, b 07:59:17Z, analyze/max exit 0:
  stereo max 0,046230 dB, vid max 0,032805 dB, UI 5/5+5/5.
- FPS 0 run sạch mới (AT off=?/7,82, B không hoàn thành).

## §5. Kiểm chứng độc lập
- Unit tests run-tests305.sh exit 0 sau GO, hồi quy 245–305
  PASS, TOTAL-OK-LINES 377 (07:06:51–07:07:28Z, gate CLEAR —
  không xuyên marker).
- tsc --noEmit timeout 180s exit 124 dưới load (07:07:39–
  07:10:40Z) — KHÔNG khẳng định tsc xanh; build exit 0 cả AT
  rep1/rep2/B staging, esbuild tests PASS.
- merge/compare/exp-traj/compare-OLD exit 0 AT rep1/rep2;
  means exit 0 (sau sửa ARMS AT + bỏ B-305 khỏi reps vì B
  không hoàn thành — tự khai).

## §6. Lỗi kit / ứng viên (tự báo)
- Mọi ghi gate-check `|| exit 1` cùng lệnh (clone kit, bench,
  adapt, prereg, patch, test, tests, tsc, run, tone, means,
  LIMITS). Bench chạy foreground stdout, KHÔNG redirect.
- **Ứng viên CPU trong cửa DECODE:** bench-305f bắt đầu
  05:44:09Z gate CLEAR, marker sinh 05:44:29Z giữa bench,
  bench xong 05:44:37Z — không ghi file nào, nhưng CPU overlap
  ~8s đầu cửa smoke; P3/T4 quét quyết. Bench trước đó xong
  trước marker (05:43:50Z CLEAR). Sau marker lane chỉ poll
  read-only tới CLEAR 07:04:43Z.
- Nộp sau FREEZE 07:35Z (DECODE ~80 phút + AT chậm + reboot
  07:41:17Z + B fail CDP 3 lần) — trước hạn cứng 08:35Z.
- AT rep1 attempt1 fail media-bin timeout, retry1 dùng làm
  rep1 (log fail giữ run-AT-rep1-fail1.log); B log fail giữ
  run-B-rep1-reboot/fail2/fail3.log. Means nhãn FPS "(261-273)"
  41 run/0,56 legacy. Manifest probe không ghi hsAT — cờ run
  xác minh qua log consts run305.sh grep verify.

## §7. Gate / boot / process redirect
Clone kit 05:39:24Z, bench 05:39:37–05:44:37Z (bench-305
timeout gabor naive 70s không ghi; 305b–305f stdout), marker
05:44:29Z, BLOCKED poll read-only, CLEAR 07:04:43Z (2 CLEAR
07:04:51/54Z), bench-305g 07:05:12–07:05:50Z, adapt kit
07:06:12Z, prereg/patch/test 07:06:47Z, tests 07:06:51Z, tsc
timeout 07:10:40Z, AT rep1 07:10:51Z fail + retry tới
07:27:34Z, AT rep2 tới 07:37:05Z, B 07:37:13Z reboot
07:41:17Z, B retry fail 07:50/07:55/07:58Z, tone 07:58–
08:00Z, means 08:02:11Z. Không marker W1/DECODE hiện trong
các run sau GO theo gate-check của lane. Redirect đều
foreground gate-check cùng lệnh, kết thúc trước kiểm gate
tiếp theo; không tee/process-substitution. Boot đóng lane:
1ae901f7 (uptime -s 07:41:17Z).

## §8. File đổi / stage
Paths `phase9-round305-p1.txt` (NUL-delimited, 4 entry text):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview305P1.test.ts
- docs/PHASE9_ROUND305_P1_LIMITS.md
- docs/PHASE9_ROUND305_P1_LIMITS.md.done
LIMITS cũng nộp hidden_files/round305-p1/P1_LIMITS.md (+.done);
kit đo hidden_files/round305-p1/ không vào paths. KHÔNG push.

## §9. Bàn giao
H1 VẪN MỞ, Q 15,62 tốt nhất cách bar 0,62. Arm AT HS
alpha30/iter50 BÁC (pooled 21,26 n=4, +5,64 vs Q, INVALID
chính 2, search 60–114 ms/lần — trục variational HS đóng ở
dạng này; caveat alpha/gap đã đăng ký trước là lời giải thích
nhất quán). B-305 không hoàn thành (reboot + CDP fail) — HỢP
chính giữ 32 run/18,55, parent/P4 quyết. FPS 0 run sạch mới.
Ứng viên CPU bench-305f ~8s đầu DECODE (§6) P3/T4 quyết.
