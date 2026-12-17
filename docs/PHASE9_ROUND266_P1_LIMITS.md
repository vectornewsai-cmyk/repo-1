# PHASE9_ROUND266_P1_LIMITS — P1-266 (Editing Core — stabilization / MAE, CHỦ ĐỀ CHÍNH)

Đợt 266 — đợt thứ 74 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT).
Mở đợt: 11:35:51Z 09/12/2026 (18:35:51 +07). Hạn cứng 14:35:51Z (21:35:51 +07).
Boot lúc mở: #239 (btime 1796809845 = 09:50:45Z, boot_id 41c46b4e-6863-486c-8105-88e578ea3a4c).
Boot lúc nộp: #240 (btime 1796817232 = 11:53:52Z, boot_id 09416c60-d2ad-48d9-bf85-4e96d0104f2d) — xem §7 (reboot #59 giữa đợt, TRONG cửa S1).

## §0. Verdict

- **ARM I BỊ BÁC BỎ.** Pooled stab10 **I = 19,6458** (sd 1,17, n=6, khoảng 18,72–21,84) so với **B pooled = 19,6813** (sd 2,97, n=12): I−B pooled = **−0,04** (ngang nhau); cùng đợt 266: I 19,65 vs B 21,95 → I tốt hơn B **2,30**, cả 2 rep I (19,02 / 20,28) đều tốt hơn cả 2 rep B (21,82 / 22,08) — nhưng I vẫn xa bar ≤ 15. **H1 VẪN MỞ** — không arm nào ≤ 15 (tốt nhất vẫn G 17,99 pooled).
- **delayMs = 0 MỌI snapshot ở cả 2 rep I** (28/28 mẫu rep2; displayedFrame = khung hiện tại) — arm I live đúng thiết kế; B cùng đợt delayMs 333–600 ms (lớn hơn nhiều so với 233 ms danh nghĩa 7f — xem §2.5). Delay chỉ đóng góp ~2,3 trong tổng MAE ~19,7 — **không phải gốc chính**: bỏ hẳn delay mà MAE vẫn ~19,65, nên giả thuyết "khung hiển thị lệch" bị LOẠI TRỪ ở vai trò gốc chính (xem §3). Trục tiếp theo: (2) estimator.
- **3/4 run main-only (seek bị bỏ qua)** vì probe MAIN exit 1 ở B rep1, I rep1 (16/17 pass — snapshot `bal-t1` invalid, tracked < 5 sau 3 attempt) và B rep2 (16/17 pass — cửa sổ FPS stab10 "không playing", validity snapshot 15/15); chỉ I rep2 main 17/17 exit 0 nên mới chạy seek (9/9 pass). Xem §2.
- **FPS KHÔNG ĐẠT.** Cả 4 run đều SẬP (off 0,98 / 3,99 / 1,88 / 3,97 paints/s — máy chưa lúc nào yên, loadavg 8–16); B rep2 còn KHÔNG ĐO ĐƯỢC cửa sổ stab10 ("không playing"). Gộp 261–266 vẫn chỉ **1 clean run** (261-B rep3, 0,85×) — **KHÔNG ĐẠT 1,00×**. Xem §4.
- **B trong 266 tệ hơn B pooled cũ (21,8–22,1 vs 17,41):** máy bận sau reboot làm MAE tăng toàn cục, KHÔNG phải code B đổi (staging bundle B = `index-BxpVwgFl.js` 1.814.120 B, đúng bundle dist live; static720/stab10 đối chứng 2,2931 khớp 263–265). Xem §2.5/§5.3.
- **GIỮ REVERT frame-2 + tracked=1 + −3 (dung sai 4), MODE cuối `frame`.** Không flip bundle khi I chưa chứng minh ≤ 15.
- **Reboot #59** (#239→#240, 11:53:52Z) xảy ra TRONG cửa S1 (sau khi P1 kiểm chứng tiền đo xong, trước GO): giết waiter DECODE v1 của P1 + wipe /tmp (log waiter v1 mất; đã khởi động lại waiter v2 11:55:53Z). Mọi bằng chứng tiền đo nằm ở hidden_files/repo-1, nguyên vẹn. P1 không phán số reboot — T2-266 phán (m), parent phán cuối.
- **Đính chính §5.2-265 (reseed):** `reseed-scan265.py` thiếu "H" trong `run_dir` nên đã đọc nhầm file rep2 cho cả 2 rep H — số "rep1: 21 drops / rep2: 21 drops" trong LIMITS 265 thực ra là rep2 đọc 2 lần. Số thật của H rep1 (tính lại, đọc đúng file retry1): **35 drops** (GIỮA LUỢT PHÁT: 0; BIÊN playId: 35), 0 bước lùi cùng playId (rep2: 21 drops, 0/0) — kết luận "0 bước lùi cùng playId" của 265 vẫn đứng.
- **Kiểm chứng tiền đo xong TRƯỚC S1** (bài học 265 đã sửa): tsc exit 0 11:41:37Z; test 266 12/12 PASS 11:41:44Z; suite 245–266 20/20 PASS, FAIL=0, 226 dòng ok, 11:42:17Z — tất cả trước S1 mở ~11:46:28Z.
- **W1-266: CHƯA XUẤT HIỆN tới lúc nộp** — waiter v2 (khởi động lại 13:06:01Z sau lỗi timeout của v1) poll mỗi 20 s, không thấy marker `W1-ACTIVE` nào tới 13:20:25Z (cũng không có marker ở repo-1, hidden_files hay round266-t4). Xem §7.3.
- **Kiểm cuối xanh:** tsc exit 0 (13:17:04Z); tests 245–266 PASS, FAIL=0 (226 dòng ok); vite build exit 0 (byte-identical với dist); click-test enhance-preview **8/8 PASS** (13:20:15Z). Xem §9.
- **CA #98 CHƯA PHÁN** (T7-266 phán; CA #97 parent đã phán KHÔNG TÍNH ở §14.2-265). P1 không phán CA.
- Các luồng đã nộp lúc P1 nộp: T01, T1, T2, T7, P4 (đều có .done), T56 (LIMITS có, chưa .done). Chưa nộp: P2, P3, T4, T5, T8, T9, T10.

## §1. Arm I — giả thuyết, thiết kế, cài đặt

### §1.1 Vì sao là delay 0

- A (time-33), B (frame-2, nhân quả, hộp đều), C (off), D (frame-1), E (frame-3) đã đo 261–262; **F (frame-2-centered, 263) bị bác bỏ** (19,0596, +1,65 vs B), **G (frame-2-gauss-center, 264) bị bác bỏ** (17,9915, +0,58 vs B), **H (frame-2-W5, 265) bị bác bỏ** (19,9425, +2,53 vs B). Cả vị trí cửa sổ, trọng số kernel, độ rộng cửa sổ thu hẹp đều không phải gốc.
- Mọi arm A–H đều giữ **delay 7f (233 ms)**: khung hiển thị = khung trễ trong ring, shift = smoothed(nhân quả, tại nay) − raw(khung trễ). Tâm nhân quả tại nay−5f, khung hiển thị tại nay−7f → còn lệch ~2f; F/G sửa lệch này bằng làm mượt có tâm nhưng đều fail — gợi ý vấn đề nằm ở CHÍNH khâu chọn khung/delay, không phải ở cách tính shift.
- Bằng chứng: est_err chỉ ~0,4–1,3 px trong khi MAE ~18–20 và drift không thu nhỏ khi W halving (265 §5.3) — lỗi trội là **khung nào được hiển thị so với GT**, không phải độ mượt. Arm I là phép falsify TRỰC TIẾP: bỏ hẳn delay/ring, hiển thị khung HIỆN TẠI, shift tính ĐÚNG tại khung đang hiển thị. Nếu MAE rơi mạnh → gốc ở khâu chọn khung/delay; nếu MAE vẫn ~18–20 → giả thuyết bị LOẠI TRỪ, trục tiếp theo là (2) estimator.
- Thiết kế đối chứng: chạy lại **B 2 rep trong cùng đợt 266** (đối chứng cùng-đợt, tránh drift liên-đợt) + **I 2 rep**, xen kẽ B1 → I1 → B2 → I2 để cân bằng drift theo thời gian. Cùng estimator, stride-2, pooled stab10 n=6 mỗi arm (2 rep × 3 thời điểm 1,0/2,0/3,0 s), blur-half=true, tracked=1 + RESEED=4 + raw-wait settle. So sánh trực tiếp với B pooled cũ 17,4114 (n=6, 261+262) và B mới trong đợt.

### §1.2 Cài đặt (source đã đổi trong đợt — 2 file)

- `apps/web/src/lib/stabilizePreview.ts`:
  - `STABILIZE_NO_DELAY_I = false` (mặc định; dòng 676), kèm comment ghi đầy đủ lý do + falsify.
  - Không đổi hàm làm mượt nào khác — I chỉ là 1 nhánh chọn khung hiển thị trong preview.tsx.
- `apps/web/src/preview.tsx` (nhánh delay): import `STABILIZE_NO_DELAY_I`; khi I bật → `delayed = { frameIdx: labeledFrameIdx, canvas: drawSrc, timeSec: labeledFrameIdx / stabFps }` (khung hiện tại, delayMs = 0), else `stabilizeDelayPick(...)` như B; điều kiện vào nhánh nới thành `(STABILIZE_NO_DELAY_I || delayed.frameIdx !== labeledFrameIdx)`. Shift = `sm − rawD` với `sm = smoothedTime(winSec, stabFps)` (tại nay) và `rawD = rawAtTime(delayed.frameIdx / stabFps)` (tại nay khi I bật) — hiệu chỉnh tính đúng tại khung đang hiển thị. Mọi thứ khác giữ nguyên (W = 10, causal, hộp đều, stride-2).
- `apps/web/src/lib/stabilizePreview266P1.test.ts` (mới, 12 kiểm): cờ mặc định false; delay B = 7f; **shift I = −5 vs shift B = +2** trên quỹ đạo tuyến tính (tNow = 30f, slope 1/frame: sm W=1/3 = 25,0; raw(nay=30) = 30 → I = −5; raw(trễ=23) = 23 → B = +2; chênh nhau đúng 7 = 1 lần delay); delay 0 → delayMs = 0, B → 233 ms; arm I giữ W = 10; hồi quy smoothedTime W=1/3 = 25,0 / có tâm tại 20 = 20,0 / Gaussian ≈ 20,0 / observeCorrection / trạng thái cuối (MODE frame, STRIDE 2, MIN 33, BLUR true, CENTER/GAUSSIAN/WINDOW_H false, RESEED 4) / lịch sử rỗng / W không hợp lệ.
  - **12/12 PASS lúc 11:41:44Z** (trước S1 — xem §7.2).
- `npx tsc --noEmit` (từ `apps/web`) **exit 0 lúc 11:41:37Z** (trước S1).
- Live-verify arm I: manifest probe I rep1 `noDelay = true` (B reps `false`); **delayMs = 0 ở mọi snapshot I rep1** (8 mẫu đầu: displayedFrame 78/39/79/94, delayMs=0); bundle staging I `index-BP6vlGBc.js` 1.813.744 B khác bundle B `index-BxpVwgFl.js` 1.814.120 B — đúng 2 build khác nhau từ 2 trạng thái cờ.

### §1.3 Kit (copy 265→266, `hidden_files/round266-p1/`)

- Copy script + `tmp-data/` (gt-offsets + .trf). Đổi tên 265→266 + sed nội dung (trừ means/skip/reseed sửa tay).
- Sửa theo bài học 265 + nhiệm vụ (4): grep TOÀN BỘ kit tìm hardcode — kết quả quét sau khi sửa: **không còn `"ABCDEFGH"`** (chỉ `"ABCDEFGHI"` ở 6 chỗ trong means-266), **không còn tuple `("E", "F", "G")`**, **không còn `P1_265`**, `round265-p1` chỉ còn là đường dẫn dữ liệu H265 trong means. Cụ thể:
  - `run266.sh`: thêm case `I` (NO_DELAY=true), B/H thêm NO_DELAY=false; flip + verify `STABILIZE_NO_DELAY_I`; truyền `P1_266_NO_DELAY` cho probe (main + seek); dispatch compare-seek runI.
  - `probe-266-p1-parity.mjs`: thêm `NO_DELAY` (env `P1_266_NO_DELAY`) → log + manifest `noDelay`; `merge-266-p1.mjs` copy `noDelay` qua manifest gộp.
  - `compare-266-p1-seek-runI.mjs` (mới, copy từ runH): SCRATCH `headed-parity-runI`, ghi `compare-266-p1-seek-runI-results.json`.
  - `means-266-p1.py`: thêm H266, ARMS `"I": "frame-2-no-delay"`, RUNS + (266,B,1/2) + (266,I,1/2); `run_dir` + H266 và tuple retry1 thêm "I"; mọi vòng lặp `"ABCDEFGH"` → `"ABCDEFGHI"`; cặp so sánh + (I,B), (I,A), (I,G), (I,H); FPS sạch theo đợt 266 (`clean266`, round_=="266"); in thêm `noDelay` manifest.
  - `skip-266-p1.py`: RUNS [B1, B2, I1, I2]; ARMS + I; `run_dir` tuple + I; probe-266; in thêm `noDelay`/`windowH` manifest.
  - `reseed-scan266.py`: RUNS [B1, B2, I1, I2]; `run_dir` tuple ("E","F","G") → **("E","F","G","H","I") — FIX BUG 265** (bản 265 thiếu "H" nên đã đọc nhầm file rep2 cho cả 2 rep H; xem §5.2).
  - `exp-traj266.py`: sed đường `tmp-data` về round266-p1. `run-heavy266.sh` / `watch-flag266.sh` / `gate266.sh` / `run-tests266.sh`: sed 265→266.
  - `run-tests266.sh`: danh sách test 245–266 (thêm 264 đã tồn tại nhưng 265 bỏ sót + 266 mới).
- **Bug waiter W1 (sửa trong đợt):** `wait-w1-266.sh` sed `11:35Z`→`14:35Z` KHÔNG khớp chuỗi ngày `'2026-12-09 11:35:00Z'` nên timeout vẫn là 11:35:00Z — waiter v1 khởi động 12:34:56Z chết ngay vì đã quá hạn (log `TIMEOUT 14:35Z`). Đã sửa ngày thành `2026-12-09 14:35:00Z` và khởi động lại waiter v2 lúc 13:06:01Z (PID 60866). Bài học: khi sed timeout, kiểm cả chuỗi `date -d` chứ không chỉ chuỗi hiển thị.
- KHÔNG copy chrome-userdata; đĩa lúc mở đợt: 84G used / 67G avail (`/dev/mapper/rv` 150G).

## §2. Đo arm I + đối chứng B — 2 rep mỗi arm (protocol giữ nguyên)

Cùng estimator, stride-2, pooled stab10 n=6 mỗi arm, blur-half=true, tracked=1 + RESEED=4 + raw-wait settle. **Cả 3 run đầu đều main-only** (probe MAIN exit 1, 16/17 pass → seek bị bỏ qua theo thiết kế); chỉ I rep2 main 17/17 exit 0 nên chạy seek. Merge main-only: snaps=15 (main=15 seek=0), cases=16/17.

### §2.1 B rep1 — `headed-parity-runB-retry1`, 12:38:17–12:47:48Z, main exit 1

- Gate CLEAR 12:38:08Z; consts MODE frame / STRIDE 2 / CENTER false / GAUSSIAN false / WINDOW_H false / NO_DELAY false; build exit 0; staging bundle `index-BxpVwgFl.js` 1.814.120 B — **đúng bundle dist live** (md5 `d02b0425…` theo §8.2-265; verify lại §8 dưới). COPY_DIST=0.
- Probe MAIN: **16/17 pass, exit 1** — snapshot `shaky720/bal-t1` invalid sau 3 attempt (tracked=4 < 5; rect 1449x815 mean 126,75 shift=(7,9, 0,0) zoomA=1,007 delayMs=800 trajN=4). H9 0 lỗi trang. Seek bị bỏ qua.
- FPS (xem §4): off 0,98 / stab10 0,71 / bal 0,95 — SẬP nặng (loadavg trước FPS 12,98).
- MAE stab10: t1 20,8169 / t2 20,7266 / t3 23,9302 → **mean 21,8246**. stab15: 20,2566 / 18,6911 / 19,0892 → 19,3456. stab21: 18,7156 / 23,4381 / 21,2472 → 21,1336. bal: t1 None (invalid) / t2 21,4152 / t3 22,7539. stab6 (@2s): 24,9661. none: 18,5914 (bất thường — slot đã loại làm đối chứng). stab15-vs-stab20: 20,1403; stab21-vs-stab20: 24,4347. static720/stab10: 2,2931 (khớp 263–265: 2,2932 — pipeline đo ổn định).
- Raw-wait settle: static720/stab10 rawCt=2,7 vs target 2,0 (overshoot 0,7 s — máy chậm; xem §5.1).

### §2.2 B rep2 — `headed-parity-runB`, 12:57:22–13:02:23Z, main exit 1

- Gate CLEAR; consts như rep1; build exit 0; staging bundle `index-BxpVwgFl.js` 1.814.120 B — **giống hệt rep1** (cùng source → build xác định). COPY_DIST=0.
- Probe MAIN: **16/17 pass, exit 1** — validity snapshot 15/15 (không snapshot invalid); case thứ 17 là cửa sổ FPS stab10 bị lỗi "không playing" (xem §4.2) nên probe exit 1 → seek bị bỏ qua theo thiết kế.
- FPS (xem §4): cửa sổ stab10 **KHÔNG ĐO ĐƯỢC** (`paints shaky stab10: ok=false, reason="không playing"` — video không playing khi chạy cửa sổ stab10; rfN=2); off paints 3,99 (18 paints/4,51 s).
- MAE stab10: t1 22,1085 / t2 23,8281 / t3 20,2973 → **mean 22,0780**. stab15: 21,8821 / 17,8348 / 17,9073 → 19,2081. stab21: 20,9936 / 18,9584 / 24,1856 → 21,3792. bal: 21,0729 / 21,4675 / 22,5052 → 21,6819. stab6 (@2s): 21,0979. none: 2,7021. stab15-vs-stab20: 18,3772; stab21-vs-stab20: 18,5523. static720/stab10: 2,2930 (khớp 263–265).

### §2.3 I rep1 — `headed-parity-runI` (sẽ đổi tên thành -retry1 khi rep2 xong), 12:47:48–12:57:22Z, main exit 1

- Gate CLEAR; consts MODE frame / STRIDE 2 / CENTER false / GAUSSIAN false / WINDOW_H false / **NO_DELAY true** (verify dòng 676); build exit 0; staging bundle `index-BP6vlGBc.js` 1.813.744 B, md5 `cf8f119a5f35f7ab07dce295cc0cb252`; COPY_DIST=0.
- Probe MAIN: **16/17 pass, exit 1** — snapshot `shaky720/bal-t1` invalid sau 3 attempt (tracked=3 < 5; rect 1449x815 mean 125,12 shift=(−1,8, 0,4) zoomA=1,006 delayMs=0 trajN=3). H9 0 lỗi trang. Seek bị bỏ qua.
- FPS (xem §4): off 1,88 / stab10 0,25 / bal 1,88 — SẬP nặng (loadavg mở đầu 15,93).
- MAE stab10: t1 18,7156 / t2 18,9914 / t3 19,3418 → **mean 19,0163**. stab15: 24,3733 / 17,7901 / 16,8663 → 19,6766. stab21: 21,6488 / 19,6049 / 16,6254 → 19,2930. bal: t1 None (invalid) / t2 15,3158 / t3 16,0995. stab6 (@2s): 19,1627. none: 2,4461. stab15-vs-stab20: 16,7074; stab21-vs-stab20: 20,1970. static720/stab10: 2,4942 (lệch +0,20 so với 2,2931 của B — dưới ngưỡng spread 0,5; xem §3).
- **Live-verify arm I: delayMs = 0 mọi snapshot** (8 mẫu đầu: displayedFrame 78/39/79/94); manifest `noDelay = true`. Khung hiển thị = khung hiện tại, đúng thiết kế.

### §2.4 I rep2 — `headed-parity-runI`, 13:02:23–13:11:39Z, main exit 0 + seek exit 0 (run ĐẦY ĐỦ duy nhất của đợt)

- Gate CLEAR; consts MODE frame / STRIDE 2 / CENTER false / GAUSSIAN false / WINDOW_H false / **NO_DELAY true**; build exit 0; staging bundle `index-BP6vlGBc.js` 1.813.744 B, md5 `cf8f119a…` — **giống hệt rep1** (cùng source → build xác định). COPY_DIST=0.
- Probe MAIN: **17/17 pass, exit 0**; probe SEEK: **9/9 pass, exit 0**. Merge main+seek: snaps=23 (main=15 seek=8), cases=26/26, rgb copy=23, thiếu=0.
- FPS (xem §4): off 3,97 / stab10 2,77 / bal 2,41 — SẬP (loadavg trước FPS 1,39).
- MAE stab10: t1 20,0517 / t2 21,8357 / t3 18,9385 → **mean 20,2753**. stab15: 18,9083 / 19,2615 / 16,8939 → 18,3546. stab21: 20,4928 / 19,9490 / 14,2465 → 18,2294. bal: 17,1385 / 18,7705 / 19,3598 → 18,4229. stab6 (@2s): 17,0114. none: 12,4315 (bất thường — slot đã loại làm đối chứng). stab15-vs-stab20: 19,0118; stab21-vs-stab20: 20,2887. static720/stab10: 2,4946.
- Đối chứng nhiễu (chỉ rep này có seek — khớp 263–265): noisy720/d05 5,2495; noisy1080/d05 4,8134; interlaced720/deint0 2,4000; comb720/deint-d05 5,9985. Seek comb @1/2/3 s: 5,7087 / 5,9985 / 6,2161 — **byte-identical với 263/264/265** (seek denoise/deint không qua stabilize).
- **Live-verify arm I: delayMs = 0 ở 28/28 mẫu** trong log rep2; manifest `noDelay = true`.

### §2.5 Vì sao B trong 266 tệ hơn B pooled cũ (21,8–22,1 vs 17,41)

- Code B KHÔNG đổi: staging bundle B 2 rep đều `index-BxpVwgFl.js` 1.814.120 B (đúng bundle dist live từ 265); source B = baseline đã khôi phục (MODE frame, STRIDE 2, CENTER/GAUSSIAN/WINDOW_H/NO_DELAY false).
- Đối chứng pipeline ổn định: static720/stab10 B rep1 = 2,2931 (khớp 2,2932 của 263–265 tới 4 chữ số); est_err ~0,8–1,1 px (xem §5.3) cùng khoảng mọi đợt.
- Khác biệt duy nhất: **máy bận chưa từng có** — loadavg mở đầu 7,44 (B1) / 8,08 (B2) / 15,93 (I1); paints/s snapshot 0,75–1,25/s (265: 2,62–5,93/s); raw-wait overshoot tới 0,7 s (265: mean 0,15–0,18 s); FPS off 0,98–3,99 (265: 5,98–15,43). Sau reboot #240, 8–10 luồng cùng đo nặng → tick chậm, khung chụp lệch thời gian, MAE tăng toàn cục ở CẢ 2 arm.
- Hệ quả phương pháp: so sánh I vs B **trong cùng đợt 266** vẫn hợp lệ (cùng điều kiện bận), nhưng so sánh tuyệt đối với B pooled 17,41 (đo lúc máy yên hơn) thì KHÔNG — B 266 không phải B "xấu đi", mà là B đo trong điều kiện xấu đi. Verdict arm I dựa trên I−B cùng đợt + bar ≤ 15 tuyệt đối (I vẫn xa bar).

## §3. Pooled A–I (means-266-p1.py, đọc compare JSON các đợt 261–266; bản đã sửa run_dir B, xem §1.3)

| Arm | Định nghĩa | stab10 pooled | sd | n | khoảng | stab9v | bal |
|-----|-----------|---------------|----|---|--------|--------|-----|
| A | time-33 | 20,8142 | 1,18 | 3 | 19,56–21,90 | 18,14 | 16,10 |
| **B** | **frame-2 (baseline)** | **19,6813** | **2,97** | **12** | **14,95–23,93** | **19,31** | **21,25** |
| C | off | 20,7572 | 1,41 | 6 | 18,67–23,01 | 20,16 | 18,72 |
| D | frame-1 | 20,5541 | 3,66 | 6 | 15,99–24,97 | 20,72 | 19,02 |
| E | frame-3 | 20,2561 | 1,43 | 6 | 17,87–21,61 | 19,45 | 19,28 |
| F | frame-2-center | 19,0596 | 2,95 | 6 | 14,87–23,96 | 19,21 | 16,03 |
| G | frame-2-gauss-center | 17,9915 | 2,30 | 6 | 16,09–21,40 | 17,46 | 17,58 |
| H | frame-2-W5 | 19,9425 | 4,47 | 6 | 15,24–28,38 | 20,29 | 19,50 |
| **I** | **frame-2-no-delay (MỚI 266)** | **19,6458** | **1,17** | **6** | **18,72–21,84** | **19,14** | **17,34** |

- Chênh lệch stab10 pooled: I−B = **−0,04** (19,65 − 19,68); I−G = +1,65; I−A = −1,17; I−H = −0,30; G−B = −1,69 (G vẫn tốt nhất pooled).
- **Cùng đợt 266:** B 266-only = (21,82 + 22,08)/2 = **21,95**; I 266-only = (19,02 + 20,28)/2 = **19,65** → I−B cùng đợt = **−2,30**. Cả 2 rep I đều tốt hơn cả 2 rep B cùng đợt (19,02/20,28 vs 21,82/22,08) — hiệu ứng nhất quán, không phải 1 rep may mắn.
- Per-rep I: rep1 19,02 (stab9v 19,33), rep2 20,28 (stab9v 18,95). Chênh lệch max giữa 2 rep = **1,26** (nhỏ thứ 2 mọi arm, sau G 0,32). I có **sd nhỏ nhất mọi arm (1,17)** — bỏ delay làm đo ổn định hơn.
- Per-rep B: 261 rep3 18,05 / 262 rep4 16,77 / 266 rep1 21,82 / 266 rep2 22,08 — chênh lệch max **5,31, lớn nhất mọi arm**, hoàn toàn do điều kiện máy (261/262 yên hơn vs 266 bận sau reboot). B pooled vì thế tăng từ 17,41 (n=6) lên 19,68 (n=12) — pooled B không còn là baseline "sạch" để so tuyệt đối; so sánh I vs B **cùng đợt** mới là phép so đúng.
- **Verdict arm I: BỊ BÁC BỎ.** Không ĐẠT ≤ 15 (19,65), pooled ngang B (−0,04). Delay 7f chỉ đóng góp ~2,3 MAE (hiệu cùng đợt) trong tổng ~19,7 — bỏ hẳn delay mà MAE vẫn ~19,65, nên khâu chọn khung/delay **không phải gốc chính**. Giả thuyết "khung hiển thị lệch" bị LOẠI TRỪ ở vai trò gốc chính theo đúng tiêu chí falsify đã đặt ở §1.1 (MAE vẫn ~18–20 sau khi bỏ delay). Trục (1) display-frame/delay đóng lại cùng với F/G/H — bốn trục làm mượt + hiển thị đều đóng; trục tiếp theo là (2) estimator.
- Ghi chú: stab9v của I (19,14) tốt hơn B pooled (19,31) 0,17 và tốt hơn H (20,29) 1,15 — nhưng không metric phụ nào đưa I tới ≤ 15; không cherry-pick.

## §4. FPS — đo lại khi máy yên: KHÔNG ĐẠT

Máy **không lúc nào yên** trong cả 4 rep (loadavg mở đầu 7,44–15,93; paints/s snapshot 0,75–1,25/s). Cả 4 run đều SẬP theo chuẩn off ≥ 18 paints/s.

### §4.1 B rep1 (12:45:31–12:45:51Z)

- loadavg trước mục FPS 12,98/9,37/5,24 (mở đầu 7,44/3,53/2,67).
- **off 0,98** paints/s (4 paints, 4 t phân biệt/4,07 s, playhead-fps 0,98) vs **stab10 0,71** (0,47) vs **bal 0,95** (0,76) — tỉ lệ stab/off 0,72×, bal/off 0,97×.
- PROFILE renderFrame ms/tick: off mean 89,2 (median 84,9, n=7) vs stab mean 264,71 (median 132,9, n=7) vs bal mean 341,3 (median 134,9, n=5). Tracking stab 99,9 ms/lần (n=4) vs bal 89,53 ms/lần (n=3). TÁCH 253 stab10: capture 68,97 ms/lần (n=4; readback 68,88 + luma 0,1) + search 41,1 ms/lần (n=3) + ring 95,84 ms/lần (n=7) + offscreen 0 + draw 38,37 ms/lần (n=7) + held 73,06 ms/lần (n=7) + folded 7. (Các con số ms/tick phình to vì máy bận — không dùng để kết luận hiệu năng product.)

### §4.2 B rep2 (13:01:29Z)

- loadavg trước mục FPS 10,03/8,98/8,11 (mở đầu 8,08/7,38/7,49).
- **off 3,99** paints/s (18 paints, 18 t phân biệt/4,51 s, playhead-fps 3,99). Cửa sổ **stab10 KHÔNG ĐO ĐƯỢC**: `paints shaky stab10: ok=false, reason="không playing"` (rfN=2, trackCalls=1) — video không playing khi chạy cửa sổ stab10. Không có dòng tóm tắt "PASS fps" nên means-266 ghi off=? cho run này (không tính tỉ lệ). Đây là **lỗi đo** (measurement failure), không phải kết quả FPS.

### §4.3 I rep1 (12:56:08–12:56:26Z)

- loadavg trước mục FPS 2,02/8,77/7,99 (mở đầu 15,93/13,48/8,74).
- **off 1,88** paints/s (8 paints, 8 t phân biệt/4,25 s, playhead-fps 1,88) vs **stab10 0,25** (0,25) vs **bal 1,88** (1,88) — tỉ lệ stab/off 0,13×, bal/off 1,00×.
- PROFILE renderFrame ms/tick: off mean 147,77 (median 125,1, n=11) vs stab mean 105,57 (median 105,5, n=3) vs bal mean 339,4 (median 390,4, n=11). Tracking stab 20,33 ms/lần (n=3) vs bal 69,13 ms/lần (n=10). TÁCH 253 stab10: capture 20,33 ms/lần (n=3) + search 0 ms/lần (n=0) + ring 8,7 ms/lần (n=3) + offscreen 0 + draw 11,43 ms/lần (n=3) + held 64,77 ms/lần (n=3) + folded 3.

### §4.4 I rep2 (13:05:27–13:05:47Z)

- loadavg trước mục FPS 1,39/5,19/6,79 (mở đầu 3,77/6,99/7,49).
- **off 3,97** paints/s (18 paints, 18 t phân biệt/4,53 s, playhead-fps 3,97) vs **stab10 2,77** (2,08) vs **bal 2,41** (2,19) — tỉ lệ stab/off 0,70×, bal/off 0,61×.
- PROFILE renderFrame ms/tick: off mean 64,24 (median 40,9, n=22) vs stab mean 151,38 (median 106,5, n=13) vs bal mean 166,68 (median 157,3, n=13). Tracking stab 36,08 ms/lần (n=11) vs bal 27,77 ms/lần (n=12). TÁCH 253 stab10: capture 19,08 ms/lần (n=11; readback 19,01 + luma 0,07) + search 18,03 ms/lần (n=10) + ring 47,35 ms/lần (n=12) + offscreen 0 + draw 41,92 ms/lần (n=13) + held 34,82 ms/lần (n=13) + folded 13. TÁCH bal: capture 15,78 + search 15,91 + ring 33,67 + offscreen 0 + draw 68,25 + held 26,61 + folded 13. TÁCH off: draw 0,08 ms/lần (n=22) + held 46 ms/lần (n=22).

### §4.5 Pooled FPS 261–266 (means-266-p1.py, chỉ tỉ lệ SẠCH)

- SẬP (off < 18) nên LOẠI khỏi tỉ lệ sạch: 261-A rep3 (6,64), 262-B rep4 (8,72), 261-C rep2 (4,98), 262-C rep3 (5,75), 261-D rep1 (3,66), 261-D rep2 (8,27), 262-E rep1 (6,79), 262-E rep2 (10,41), 263-F rep1 (9,97), 263-F rep2 (15,16), 264-G rep1 (5,98), 264-G rep2 (12,36), 265-H rep1 (5,98), 265-H rep2 (15,43), **266-B rep1 (0,98), 266-B rep2 (? — không đo được cửa sổ stab10), 266-I rep1 (1,88), 266-I rep2 (3,97)**.
- SẠCH duy nhất: 261-B rep3 (off 26,70, tỉ lệ 0,85×). **FPS SẠCH TỔNG (261–266): mean tỉ lệ trên 1 run sạch = 0,85 — KHÔNG ĐẠT 1,00×.** Đợt 266 không có run sạch nào nên không kết luận được tỉ lệ FPS mới; đề xuất đo lại khi máy yên (xem §10(c)).

## §5. Validity / settle / reseed / est_err

### §5.1 Validity + skip (skip-266-p1.py, bản đã sửa run_dir B — xem §1.3)

- B rep1: validity **14/15** (invalid: [shaky720/bal-t1], attempts {1: 14, 3: 1}); SNAPSHOT: nPlayed=15, nStabBal=14, skipDeltaPlayed=1, skipDeltaStabBal=1, trackDeltaStabBal=95, paints/s mean 1,10 (min 0,75, max 1,63). FPS window: off 0,98; stab10 skippedDelta=0, trackCalls=1, rfN=2; bal skippedDelta=0, trackCalls=4; off trackCalls=0.
- B rep2: validity **15/15**, attempts {1: 15}; SNAPSHOT: nPlayed=15, nStabBal=14, skipDeltaPlayed=3, skipDeltaStabBal=3, trackDeltaStabBal=127, paints/s mean 1,79 (min 0,75, max 2,95). FPS window: off paints/s=? (không đo được stab10 — xem §4.2); stab10 skippedDelta=0, trackCalls=1, rfN=2; bal trackCalls=4.
- I rep1: validity **14/15** (invalid: [shaky720/bal-t1], attempts {1: 12, 2: 2, 3: 1}); SNAPSHOT: nPlayed=15, nStabBal=14, skipDeltaPlayed=0, skipDeltaStabBal=0, trackDeltaStabBal=88, paints/s mean 1,08 (min 0,59, max 1,85). FPS window: off 1,88; stab10 skippedDelta=0, trackCalls=3, rfN=3; bal trackCalls=10.
- I rep2: validity **23/23**, attempts {1: 21, 2: 2}; SNAPSHOT: nPlayed=16, nStabBal=15, skipDeltaPlayed=27, skipDeltaStabBal=27, trackDeltaStabBal=183, paints/s mean 3,52 (min 0,65, max 10,28). FPS window: off 3,97; stab10 skippedDelta=1, trackCalls=11, rfN=13; bal trackCalls=12.
- Raw-wait settle (15–16 snapshot played mỗi rep): B rep1 exact=0 / stable=15; rawCt==targetT 0/15; overshoot |rawCt−targetT| mean **0,420**. B rep2: exact=3 / stable=12; rawCt==targetT 3/15; overshoot mean **0,391**. I rep1: exact=1 / stable=14; rawCt==targetT 1/15; overshoot mean **0,409**. I rep2: exact=4 / stable=12; rawCt==targetT 4/16; overshoot mean **0,219**. (Overshoot 266: 0,22–0,42 s — gấp ~2× các đợt 261–265 (0,09–0,22 s): máy bận sau reboot làm khung chụp trễ hơn; đây là 1 phần nguyên nhân MAE 266 cao toàn cục — xem §2.5.)

### §5.2 Reseed scan (reseed-scan266.py, bản đã sửa run_dir B + H/I — xem §1.3)

- B rep1: 15 played; **48 drops trong attempt được chọn — GIỮA LUỢT PHÁT: 0; BIÊN playId: 48**. tailFull bước lùi CÙNG playId (df<0): tổng 0.
- B rep2: 15 played; **48 drops — GIỮA LUỢT PHÁT: 0; BIÊN playId: 48**. tailFull cùng playId: tổng 0.
- I rep1: 15 played; **77 drops — GIỮA LUỢT PHÁT: 0; BIÊN playId: 77**. tailFull cùng playId: tổng 0.
- I rep2: 16 played; **38 drops — GIỮA LUỢT PHÁT: 0; BIÊN playId: 38**. tailFull cùng playId: tổng 0.
- **0 bước lùi cùng playId cả 4 rep** — RESEED=4 + tracked=1 vẫn giữ. (Số drops 38–77 cao hơn 265 vì mỗi lần reseed biên playId đếm theo attempt được chọn; mọi drop đều là biên playId do probe phát lại, không phải gãy quỹ đạo thật.)
- **ĐÍNH CHÍNH §5.2-265 (tính lại bằng logic đã sửa, đọc đúng file):** H rep1 THẬT (file `headed-parity-runH-retry1`): 16 played; **35 drops** (GIỮA LUỢT PHÁT: 0; BIÊN playId: 35); tailFull bước lùi cùng playId: 0. H rep2 (file `headed-parity-runH`): 16 played; **21 drops** (0; 21); tailFull: 0. Số "rep1: 21 drops" trong LIMITS 265 §5.2 là SAI (rep2 đọc 2 lần) — số đúng là **35**. Kết luận "0 bước lùi cùng playId cả 2 rep" của 265 **vẫn đứng**.
- **Bug cùng họ trong means-266 (phát hiện + sửa trong đợt):** `run_dir` của means/skip/reseed-266 ban đầu chỉ map retry1 cho D/E/F/G/H/I — thiếu "B" — nên B rep1 đọc nhầm file rep2 (means in 2 lần cùng số 22,08; skip/reseed cũng vậy). Đã thêm "B" vào tuple cả 3 script và **chạy lại toàn bộ** — mọi số trong LIMITS này là bản đã sửa (B rep1 đúng: stab10 21,82, settle overshoot 0,420, reseed 48 drops). Bài học cập nhật: khi 1 arm chạy 2 rep TRONG CÙNG đợt, tuple retry1 phải gồm arm đó — quy ước cũ (chỉ D/E/F/G/H) ngầm giả định mỗi arm chỉ 1 rep/đợt, sai khi B chạy lại 2 rep trong 266.

### §5.3 est_err (exp-traj266)

- est_err (used, px est) — slot stab10: B rep1 t1 mean 0,698 (max 1,526), t2 0,903 (max 1,769), t3 1,058 (max 2,193); B rep2 t1 0,880 (max 1,552), t2 0,676 (max 1,628), t3 1,239 (max 2,126); I rep1 t1 1,086 (max 2,119), t2 1,306 (max 1,844), t3 0,427 (max 0,707); I rep2 t1 0,643 (max 1,273), t2 0,525 (max 1,421), t3 0,851 (max 2,309).
- **Estimator vẫn không phải gốc theo số đo trực tiếp**: est_err ~0,4–1,3 px như mọi đợt (261–265 cùng khoảng), trong khi MAE stab10 ~19–22 — sai số ước lượng nhỏ hơn MAE hơn 1 bậc độ lớn. Nhưng sau khi cả 4 trục (F/G/H/I) đều đóng, estimator là trục còn lại chưa thử trực tiếp (hướng (2) P1 §9(e)-265) — 267 nên thử đổi estimator (ví dụ: stride-1 estimate, hoặc ước lượng trên khung full-res thay vì half-res) thay vì tiếp tục xoay quanh tham số làm mượt/khung hiển thị.

## §6. (Không có điều tra postfix đợt này)

Gãy postfix 263 đã kết luận ở 265 §6 (không tái hiện, 4/4 render 0,978, không đổi render.js). Đợt 266 không đụng render pipeline, không chạy lại postfix.

## §7. DECODE + W1 + reboot + disk quota — timeline đợt 266

### §7.1 Reboot #59

- **Boot lúc mở: #239** (btime 1796809845 = 09:50:45Z, boot_id 41c46b4e-6863-486c-8105-88e578ea3a4c) — vẫn #239 ở lần kiểm 11:38:49Z và 11:42:38Z.
- **Reboot #59** (#239→#240, **btime 1796817232 = 11:53:52Z**, boot_id 09416c60-d2ad-48d9-bf85-4e96d0104f2d) — TRONG cửa S1: sau khi P1 kiểm chứng tiền đo xong (11:42:17Z), trước GO (12:31:36Z). Giết waiter DECODE v1 của P1 (PID 459341, bắt đầu 11:42:41Z) + **wipe /tmp** (log waiter v1, các bundle test `.cjs` trong `/tmp/round266-p1` — tái tạo được từ source + test file). Uptime lúc kiểm lại 11:55:23Z: 1 phút.
- P1 phát hiện reboot lúc 11:55:23Z (boot_id đổi, uptime 1 min), khởi động lại waiter DECODE v2 lúc 11:55:53Z (PID 2766) — waiter v2 thấy marker HIỆN ngay và quan sát được GO sau đó. Mọi bằng chứng tiền đo nằm ở hidden_files/repo-1, nguyên vẹn (tests266.log còn TOTAL-OK-LINES: 226).
- Số thứ tự #59 theo chuỗi liên tục (#58 ở 265). P1 KHÔNG phán số reboot — T2-266 phán (m); parent phán cuối.

### §7.2 Cửa DECODE-266 (P3-266 là thẩm quyền; waiter P1 đối chiếu)

- **S1 mở ~11:46:28Z** (dự kiến theo lịch; marker `DECODE-MEASURING` mtime 11:49:20Z ở cả 2 vị trí hidden_files + repo-1 — tạo lại sau lần mở đầu, cùng mẫu 265). Waiter v1 bắt đầu 11:42:41Z (trước S1); chết theo reboot ~11:53:52Z (log v1 mất theo wipe /tmp — không khôi phục được mốc S1 quan sát bởi v1; mốc mở S1 lấy theo dự kiến + mtime marker).
- Waiter v2 bắt đầu 11:55:53Z, thấy marker HIỆN ngay; **GO 12:31:36Z** (marker vắng 3 lần kiểm liên tiếp: 12:30:56Z, 12:31:16Z, 12:31:36Z — debounce 60 s); gate CLEAR verify lại **12:34:15Z** trước khi chạy B rep1.
- Kiểm chứng tiền đo (tsc + test 266 + suite 245–266) xong **11:42:17Z — trước S1 mở ~11:46:28Z** (bài học 265 đã sửa: không còn log nào ghi trong S1). Mọi lần ghi khác vào repo-1/hidden_files (4 rep, kiểm cuối) đều SAU GO 12:31:36Z — sạch.
- P1 kiểm gate trước mỗi run (12:38:08Z, 12:47:48Z, 12:57:22Z, 13:02:23Z — đều CLEAR; run266.sh tự gate-check đầu mỗi run).

### §7.3 W1-266

- Waiter `wait-w1-266.sh` v1 chạy từ 12:34:56Z nhưng chết ngay vì lỗi timeout (chuỗi ngày `11:35:00Z` chưa được sed — xem §1.3). Waiter v2 khởi động lại 13:06:01Z (PID 60866, timeout 14:35:00Z), poll mỗi 20 s.
- **W1 KHÔNG xuất hiện tới lúc nộp** — không marker `W1-ACTIVE` nào ở repo-1, hidden_files, hay các thư mục round266-* tới 13:20:25Z (log waiter v2: "W1 chua tung hien" lặp lại mỗi 20 s từ 13:06:01Z). Cửa chính xác vẫn chờ T4 xác nhận — như tiền lệ 264/265 (W1-264/265 đều xuất hiện sau khi P1 nộp; P1 bổ sung sau nộp nếu waiter quan sát được).

### §7.4 Disk quota

- Không EDQUOT đợt này. Đĩa lúc 12:34:56Z: 84G used / 67G avail (`/dev/mapper/rv` 150G). `run266.sh` xoá `chrome-userdata` sau mỗi rep (tiết kiệm quota, theo quy ước kit).

## §8. Trạng thái cuối — source + dist

### §8.1 Source (đã khôi phục baseline, verify 13:17:04Z)

- `apps/web/src/lib/stabilizePreview.ts`: MODE `frame`, STRIDE 2, MIN_INTERVAL_MS 33, BLUR_HALF_RES true, CENTER false (dòng 605), **GAUSSIAN false** (dòng 625), **WINDOW_H false** (dòng 652, đã khôi phục sau 265), **NO_DELAY_I false** (dòng 676, đã khôi phục sau rep2 lúc ~13:12Z), RESEED_MAX_BACKSTEP_FRAMES 4.
- `apps/web/src/preview.tsx`: nhánh delay giữ nguyên 4 tầng (I → H → F → B); I tắt nên đường chạy = B (nhân quả, hộp đều, delay 7f) — đúng baseline.
- Code I giữ lại trong source (flag off) để đợt sau đối chiếu / thử tiếp; không xoá — xoá code đo sẽ mất khả năng tái hiện. (Cùng quy ước với code F/G/H.)

### §8.2 Dist — BUNDLE KHÔNG ĐỔI, ĐÚNG SOURCE HIỆN TẠI

- `apps/web/dist/` hiện tại: `index-BxpVwgFl.js` **1.814.120 B, md5 `d02b0425fcdd21253de025f71e6c4e8c`**; `index.html` trỏ đúng bundle này.
- Build verify cuối của P1: `npm run build -- --outDir /tmp/dist266-final-verify` **exit 0** (13:19:18Z) → `index-BxpVwgFl.js` md5 `d02b0425…` — **byte-identical với dist đang live**. Nghĩa là: dist hiện tại được build từ đúng source hiện tại (có code I, flag off); không có lệch source↔dist. Parent đã quyết GIỮ BxpVwgFl ở (j)-264 — không cần quyết lại.
- P1 KHÔNG flip dist (COPY_DIST=0 cả 4 run; bundle thử nghiệm I `index-BP6vlGBc.js` md5 `cf8f119a…` chỉ ở `/tmp/dist266-runI-rep*` — đã mất theo wipe /tmp của reboot #59 nếu chưa kịp ghi; chỉ còn hash trong log run kit + LIMITS này).

## §9. Kiểm cuối (trên trạng thái source cuối — baseline đã khôi phục)

- `npx tsc --noEmit` (từ `apps/web`) **exit 0** (13:17:04Z).
- `run-tests266.sh`: tests **245–266 PASS; FAIL=0**, 226 dòng ok (log chi tiết `round266-p1/tests266.log`). Test 266: **12/12 PASS**.
- `npm run build` (vite, outDir `/tmp/dist266-final-verify`) **exit 0** (13:19:18Z) — byte-identical với dist live (xem §8.2).
- Click-test enhance-preview cuối (`clicktest-enhance-preview266-pipe.mjs`, P1_REPO=/home/hatch/workspace/repo-1): **8/8 PASS** (B0–B6 + H9 0 lỗi trang), 13:20:15Z — báo cáo `round266-p1/headed/p1-headed-report.json`. B2 chống rung: hook zoom(plan)=1,023, zoomApplied=1, pixel không đổi trên khung pause (bỏ zoom giả — đúng kỳ vọng 246/250); B4 bật lại: alpha 0,485028; B6 preset Cân bằng: pixel không đổi (trùng hiệu lực B1+B2+B5). Lưu ý: B2/B4 ghi `delayMs=0 displayedFrame=60` trên khung pause (chưa có khung cũ trong ring — đúng kỳ vọng, không phải arm I còn bật: source đã khôi phục NO_DELAY=false, verify §8.1).
- Validity 14–15/15 ở 3 run main-only + 23/23 ở I rep2; 0 bước lùi cùng playId; est_err ~0,4–1,3 px (xem §5).

## §10. Quyết chờ parent

(a) **H1 VẪN MỞ** — không arm nào ≤ 15 (tốt nhất G 17,99 pooled; I mới bị bác bỏ: I 19,65, pooled ngang B −0,04, cùng đợt tốt hơn B 2,30 nhưng vẫn xa bar). Bốn trục đã thử đều đóng lại: vị trí cửa sổ (F, 263), trọng số kernel (G, 264), kích thước cửa sổ thu hẹp W=5 (H, 265), khâu chọn khung hiển thị / delay 0 (I, 266) đều không phải gốc chính.
(b) **GIỮ REVERT frame-2 + tracked=1 + −3 (dung sai 4), MODE cuối `frame`.** Không flip bundle khi I chưa chứng minh ≤ 15.
(c) **FPS KHÔNG ĐẠT 1,00×** — gộp 261–266 vẫn chỉ 1 clean run (261-B rep3, 0,85×); đợt 266: 0/4 clean (off 0,98 / 3,99 / 1,88 / 3,97), B rep2 còn không đo được cửa sổ stab10. Máy đợt 266 chưa lúc nào yên (loadavg 8–16, hậu reboot #240). Đề xuất đo lại khi máy yên — nhưng với 8–10 luồng cùng đo nặng mỗi đợt, "máy yên" gần như không xảy ra; parent cân nhắc có cần 1 run FPS riêng ngoài giờ cao điểm của vòng lặp hay không.
(d) **BUNDLE: KHÔNG CẦN QUYẾT LẠI.** Dist `index-BxpVwgFl.js` md5 `d02b0425…` đã được parent quyết GIỮ ở (j)-264; build verify của P1 byte-identical với dist (đúng source hiện tại, hành vi = B). O8-266 cần ghi rõ đo trên bundle nào.
(e) **Hướng cho 267 (đề xuất, parent quyết):** vì cả F (vị trí), G (kernel), H (W thu hẹp), I (delay 0) đều fail, trục làm mượt + hiển thị xem như cạn. Hướng còn lại là **(2) estimator** — thử đổi cách ước lượng chuyển động (ví dụ: estimate stride-1 thay vì stride-2, hoặc ước lượng trên khung full-res thay vì half-res blur, hoặc tăng MIN_TRACKED) rồi đo lại MAE stab10 pooled so với B. Không tự ý đổi hướng khi chưa có quyết parent. Lưu ý: I tốt hơn B cùng đợt 2,30 với sd nhỏ nhất (1,17) — nếu parent muốn, 267 có thể giữ delay-0 làm nền cho arm estimator (đo estimator trên nền I thay vì nền B) để tách 2 hiệu ứng; P1 không khuyến nghị tốn 1 arm riêng cho delay-matched 5f (hiệu delay chỉ ~2,3, không đủ đưa MAE về ≤ 15).
(f) **Postfix: KHÔNG ĐỔI render.js.** (Không chạy lại đợt này; kết luận 265 §6 vẫn đứng.)
(g) **Bất thường ghi nhận (để parent/T10 đối chiếu):**
  (1) Reboot #59 (#239→#240, 11:53:52Z) trong cửa S1, giết waiter DECODE v1 + wipe /tmp; bằng chứng ở hidden_files nguyên vẹn. P1 không phán số reboot.
  (2) Cả 3 run đầu main exit 1 (16/17 pass) vì 1 snapshot invalid (tracked < 5 sau 3 attempt) → seek bị bỏ qua theo thiết kế; chỉ I rep2 main 17/17. Máy bận là nguyên nhân khả dĩ (loadavg 7–16).
  (3) B rep2 FPS stab10 không đo được ("không playing") — lỗi đo, không phải kết quả FPS.
  (4) Slot `none` B rep1 MAE 18,5914 (rep2 2,7021) — cùng mẫu các đợt trước (F rep2 263, G rep2 264, H rep2 265); slot đã loại làm đối chứng, không ảnh hưởng pooled.
  (5) B trong 266 (21,8–22,1) tệ hơn B pooled cũ (17,41) do máy bận, không phải code B đổi (bundle trùng dist; static đối chứng khớp).
  (6) Đính chính §5.2-265: reseed-scan265 thiếu "H" trong `run_dir` — số rep1 trong LIMITS 265 là rep2 đọc 2 lần (xem §5.2).
  (7) Waiter W1 v1 chết ngay vì lỗi sed timeout (`11:35:00Z` chưa sửa); đã khởi động lại v2 13:06:01Z.
  (8) MEMORY.md bị sửa ngoài trong lúc P1 làm việc (mục đợt 243/244 bị xóa, mockup VCut v2 cập nhật — tiến trình nền, theo mẫu các đợt trước); P1 không sửa MEMORY.md/AGENTS.md, chỉ ghi nhận.
  (9) CA #98 CHƯA PHÁN — chờ T7-266.
(h) **Nộp đợt 266 của P1:** 2 file source đổi (stabilizePreview.ts + preview.tsx), 1 file test mới (stabilizePreview266P1.test.ts), LIMITS + .done này. Xem paths file.
