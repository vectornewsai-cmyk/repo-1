# PHASE9_ROUND307_P1_LIMITS — P1-307 (Editing Core — H1 arm AU / B-verify / tone / FPS)

Đợt 307 mở sched 14:35:51Z 15/12/2026; FREEZE 16:35Z; hạn cứng
17:35Z. P1-307 (aggregate 306 §14.2 (j)(q) + §7 P1-306 thiếu cờ):
H1 arm khác mọi trục đã đóng (q)-306; Q 15,62 tốt nhất; cờ false
giữ nguyên + B-verify/tone/FPS; nộp đủ 3 cờ. Boot đầu đợt
9d3ee1eb-e967-463f-bba9-25ac317702d7 (uptime -s 12:57:39Z);
reboot giữa DECODE 15:41:19Z boot 796822de-8975-4ca2-8c89-
70a87a16e152 (parent phán số thứ tự). DECODE marker lên giữa
AU rep1 attempt1 14:47:40Z, BLOCKED (poll read-only) tới CLEAR
15:57:57Z. PREREGISTRATION round307-p1/PREREG-307.md TRƯỚC run
browser đầu tiên (sau bench offline tươi). Nộp trước FREEZE.

## §0. Verdict
- **Arm AU (Q + FARNEBÄCK polynomial-expansion r=3 iter=2
  eps=0,05 preblur1) — BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn
  tốt nhất.** Code AU patch đợt 306 nhưng P1-306 thiếu cờ, chưa
  từng đo browser (§7/§14.2(j)-306: không dữ kiện arm trên đĩa);
  trục khai triển đa thức không nằm trong danh sách đã đóng
  (q)-306 — đợt 307 đo lần đầu với prereg tươi. Pooled OLD
  stab10 **20,35** (sd 1,03, khoảng 18,87–21,25, n=4 — rep1
  mean 21,25 chỉ t3 hợp lệ, rep2 mean 20,05) vs bar ≤15, vs
  Q 15,62 (**+4,73**); stab9v **20,36** tệ hơn Q 15,54; bal
  19,67 (chỉ rep2). **INVALID chính = 2** (stab10@1-t1 tracked
  5 + stab10@2-t2 tracked 6, cả hai rep1) — vượt trần 1 đã đăng
  ký. Offline gap1 snap 3,93/m 6,44 không chuyển thành MAE
  browser: Farnebäck quá chậm live (search 47,7–126,5 ms/lần,
  tracked thấp rep1, paints stab10 0,49–2,42/s) + gap5 sụp/eps
  nhạy đúng caveat PREREG-307. Trục Farnebäck r3/iter2/eps0,05
  đóng ở dạng này. Cờ `STABILIZE_FARNE_AU=false`; mọi cờ arm
  khác false (kiểm trực tiếp: chỉ BLUR_HALF_RES=true như cũ);
  preview.tsx md5 0160a9e2 giữ nguyên; stabilizePreview.ts md5
  ecf00fab (net không đổi đợt này — flip AU/B khôi phục false).
- **B-verify — HOÀN THÀNH.** B main rep1 exit 0: static OLD
  **2,0375**, stab10 mean **19,22** (22,411/18,891/16,366),
  stab9v 17,40, bal 15,55. Bundle staging B `index-Dv4FYc5Y.js`
  1.863.604 B (trùng bundle B 288–306, code AU tree-shake khi
  cờ false). Cộng HỢP chính 32 run/18,55 hay không parent/P4
  quyết, không tự cộng.
- **Tone — ĐẠT (a/b trên dist Dv4FYc5Y, cổng 5393/5394).**
  Stereo max ngoài cửa sổ đầu **0,048116 dB** ≤ 0,055 (0/28
  vượt); vid max **0,039414 dB** ≤ 0,12 (0/14); UI 5/5 cả hai.
- **FPS — 1 run sạch mới (B rep1).** B off 30,67 sạch, tỉ lệ
  stab/off 0,58; AU rep1 off 0,50 / rep2 off 7,17 không sạch.
  Pooled sạch script 42 run/0,56 (nhãn cũ), parent/P4 quyết
  pooled chính. Vẫn KHÔNG ĐẠT 1,00×.

## §1. PREREGISTRATION arm AU (tóm tắt, PREREG-307.md)
Nền Q nguyên vẹn; chỉ đổi estimateTranslation:
stabilizeFarneTranslation (khai triển đa thức bậc hai cục bộ,
boxBlur hệ số r=3, 2 vòng warp, eps=0,05, preblur box r=1),
texture luma gốc <1,0 → (0,0) confidence 0, null → fallback
block cũ. Bench offline tươi 307 (bench-307.mjs, hàm source
thật, stdout gate CLEAR 14:44:53Z): baseQ gap1 11,63/20,56,
gap2 18,44/21,38, gap5 11,71/17,69; **AU gap1 3,93/6,44
drift 4,0 (~8,9 ms/call), gap2 7,34/5,75, gap5 34,76/35,99**
— khớp bench-306c từng số. Caveat gap5 sụp + eps nhạy + tiền
lệ AD/AH/AT. Tiêu chí: ĐẠT ≤15 INVALID≤1; TỐT HƠN Q <15,62
stab9v≤15,54; BÁC ≥15,62; pooled rep1+rep2 main-only (DECODE
ăn giờ), không chọn rep/tham số lại.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview307P1.test.ts` mới (từ
   test 306, AU patch 306 đo lần đầu), 4 check: cờ FARNE_AU +
   mọi cờ arm cũ false, r/iter/eps/preblur; khung giống hệt
   dịch ~0, hỏng null; khôi phục dịch trong 1px, cờ tắt
   estimate nguyên; dịch ngược đổi dấu + kẹp ±maxShift.
2. `stabilizePreview.ts` KHÔNG sửa net đợt này (AU code từ
   306; run AU flip FARNE_AU=true + MART_Q=true, mọi cờ arm
   khác false cưỡng chế + grep verify từng cờ; run B flip về
   false; md5 cuối ecf00fab).

## §3. Số đo arm AU
Bundle AU staging `index-OwK_9DK5.js` 1.865.908 B md5
99967d3b (build exit 0, COPY_DIST=0).
- AU rep1 main-only: attempt1 gate DECODE chặn 14:47:40Z
  (exit 2, log giữ run-AU-rep1-decodegate.log); attempt2 gate
  chặn sau build 14:53:15Z; poll tới CLEAR 15:57:57Z (reboot
  15:41:19Z giữa cửa); attempt3 CDP timeout ở FPS 16:02:25Z
  (log run-AU-rep1-cdpfail.log); retry 16:03:33–16:12:20Z
  exit 0: stab10 mean 21,25 (chỉ t3 21,2462; t1 tracked 5 +
  t2 tracked 6 INVALID), stab15 20,79, stab21 21,35, bal ?
  (cả 3 INVALID tracked 3/4/5), none 1,79; static OLD 2,038;
  FPS off 0,50 không sạch, search 107–127 ms/lần.
- AU rep2 main-only (16:12:27–16:20:33Z exit 0): stab10 mean
  20,05 (18,8746/20,4988/20,7835), stab15 20,73, stab21
  19,37, bal 19,67, none 16,81; static OLD 2,0376; INVALID
  chính 0; FPS off 7,17 không sạch, search 47,7–61,8 ms/lần.
- Pooled (means-307-p1.py exit 0): stab10 **20,35** (sd
  1,03, n=4), stab9v **20,36** (sd 1,22), bal 19,67.

## §4. B-verify / tone / FPS
- B main rep1 16:20:40–16:24:17Z exit 0: static 2,0375,
  stab10 19,22, stab9v 17,40, bal 15,55; bundle Dv4FYc5Y
  1.863.604 B. FPS off 30,67 sạch tỉ lệ 0,58.
- Tone a 16:25:00–16:25:45Z, b 16:25:52–16:26:37Z,
  analyze/max exit 0: stereo max 0,048116 dB, vid max
  0,039414 dB, UI 5/5+5/5. (Tone attempt đầu fail ENOENT
  tone/web — clone thiếu symlink; vá symlink → apps/web,
  tự khai §6.)
- FPS 1 run sạch mới (B); AU off không sạch cả hai rep.

## §5. Kiểm chứng độc lập
- Unit tests run-tests307.sh exit 0 trước DECODE (14:45:30–
  14:45:40Z, gate CLEAR), hồi quy 245–307 PASS,
  TOTAL-OK-LINES 377.
- Build exit 0 cả AU rep1/rep2/B staging; tsc không chạy
  riêng đợt này (build vite + esbuild tests PASS) — không
  khẳng định tsc xanh.
- merge/compare/exp-traj/compare-OLD exit 0 AU rep1/rep2/B
  (compare-seek exit 1 main-only, như tiền lệ); means exit 0
  sau vá kit (§6).

## §6. Lỗi kit / ứng viên (tự báo)
- Mọi ghi gate-check `|| exit 1` cùng lệnh (clone kit, bench,
  prereg, test, tests, run, tone, means, LIMITS). Bench
  foreground stdout, KHÔNG redirect. Poll DECODE read-only,
  không ghi/run nặng trong cửa.
- Kit clone 305→307 sed toàn cục làm hỏng: watch-flag307
  thiếu (vá sau GO đầu), means H305/reps AT/ARMS AU (vá
  16:27Z, means exit 0 sau vá), tone/web symlink + render271
  (vá 16:24–16:26Z). Không số đo nào bị ảnh hưởng.
- AU rep1 tốn 4 attempt (DECODE ×2, CDP timeout, retry dùng
  làm rep1 — log fail giữ riêng). Means nhãn FPS "(261-273)"
  42 run/0,56 legacy. Manifest probe không ghi farneAU — cờ
  run xác minh qua log consts run307.sh grep verify.

## §7. Gate / boot / process redirect
Clone kit 14:43:45Z, bench 14:44:53–14:44:56Z, prereg/test
14:45:23Z, tests 14:45:30Z, AU rep1 attempt1 14:45:53Z
DECODE chặn 14:47:40Z, attempt2 gate chặn sau build
14:53:15Z, poll read-only, CLEAR ngắn 14:50:51Z rồi marker
lại, reboot 15:41:19Z boot 796822de, CLEAR 15:57:57Z, AU
rep1 attempt3 CDP fail 16:02:25Z, retry tới 16:12:20Z, AU
rep2 tới 16:20:33Z, B tới 16:24:17Z, tone 16:25–16:26Z,
means 16:27:46Z. Không marker W1 hiện theo gate-check của
lane. Redirect đều foreground gate-check cùng lệnh; không
tee/process-substitution. Boot đóng lane: 796822de
(uptime -s 15:41:19Z).

## §8. File đổi / stage
Paths `phase9-round307-p1.txt` (NUL-delimited, 3 entry text):
- apps/web/src/lib/stabilizePreview307P1.test.ts
- docs/PHASE9_ROUND307_P1_LIMITS.md
- docs/PHASE9_ROUND307_P1_LIMITS.md.done
LIMITS cũng nộp hidden_files/round307-p1/P1_LIMITS.md (+.done);
kit đo hidden_files/round307-p1/ không vào paths. KHÔNG push.

## §9. Bàn giao
H1 VẪN MỞ, Q 15,62 tốt nhất cách bar 0,62. Arm AU Farnebäck
r3/iter2/eps0,05 BÁC (pooled 20,35 n=4, +4,73 vs Q, INVALID
chính 2, search 47,7–126,5 ms/lần — trục polynomial-expansion
đóng ở dạng này; caveat gap5/eps đã đăng ký trước là lời giải
thích nhất quán). B-307 hoàn thành (static 2,0375, stab10
19,22) — HỢP chính parent/P4 quyết. FPS 1 run sạch mới (B
0,58). Tone ĐẠT 0,048116/0,039414 dB.
