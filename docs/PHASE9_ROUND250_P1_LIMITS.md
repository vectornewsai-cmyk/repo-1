# PHASE 9 — ROUND 250 — P1 LIMITS (Editing Core: stabilize preview↔render parity phase 6)

> Đợt 250 · P1-250 · 07/12/2026 · Mở 11:35:51Z · Nộp 13:04Z (trước hạn cứng 14:35:51Z).
> Bối cảnh: §14.2-249 ADOPTED (agg `42713c97`, đợt sạch #32). Đợt 249 P1:
> delay preview ~7 frame đã triển khai (stab21 MAE 14,05 ĐẠT ≤15,00 lần
> đầu); MAE pooled stab10 16,93 / stab15 18,37 / stab21 14,05 / bal 19,26;
> MAE tĩnh 2,29; FPS stab/off 0,58×/0,67× — KHÔNG ĐẠT ≥1,00×; tracking
> 128×72 KHÔNG cải thiện FPS (chi phí ở canvas/drawImage/getImageData).
> Phát hiện gốc rễ (§6a): nhãn frameIdx (floor(currentTime) đọc đầu tick)
> lệch ngẫu nhiên ±1 frame so với khung thật sự được vẽ → sai số
> estimator live ~2× offline, drift 5–35px720, correction lệch vidstab
> có tâm ~10px720.
> Nợ P1-250 (quyết (k)-249 của parent, ƯU TIÊN CAO): (1) sửa nhãn frameIdx
> theo rVFC của đúng khung đã vẽ, đo lại trajectory + MAE; (2) GIỮ delay
> ~7 frame + thêm run xác định bal MAE tệ hơn +2,4 là hệ thống hay
> outlier (cân nhắc delay theo W); (3) FPS ≥1,00× — giảm chi phí cố định
> canvas; (4) đo lại đầy đủ MAE/FPS, tsc/build/test/click-test.

## 1. Verdict đề xuất (parent quyết FINAL ở §14.2-250 — P1 chỉ đề xuất)

- **Nhãn rVFC: GIỮ làm chính.** Sai số estimator live pooled 0,885
  (249) → **0,535 px est (250), −40%**; trọng tài cùng quỹ đạo: rVFC
  0,535 vs tick 0,661 (−19% chỉ nhờ nhãn); thắng 19/29 snapshot,
  thua 9, hòa 1. Live còn ~1,5× offline (0,33–0,40) thay vì ~2,5×.
- **MAE pooled 2 run (nhãn ĐÚNG — xem §4 về tính so sánh): stab10
  18,25 / stab15 12,94 / stab21 17,50 / bal 16,89.** Chỉ stab15 ≤15,00.
  stab21 KHÔNG tái lập 14,05 của 249 — 249 so ở khung SAI ±1 nên số đó
  không còn tin được (xem §4).
- **MAE tĩnh 2,29 — GIỮ** (2,2925 / 2,2926).
- **bal KHÔNG còn tệ hệ thống**: pooled 16,89 (249: 19,26); bal-t2
  25,41 của 249-run2 là outlier — 250 bal-t2 = 20,20 / 19,98.
- **FPS: stab/off 0,45× (run 1, tải nặng) / 0,74× (run 2); bal/off
  0,53× / 0,57× — VẪN KHÔNG ĐẠT ≥1,00×.** Run 2 tốt nhất từ trước
  (249 tốt nhất 0,67×) nhưng chưa đủ. Bucket tách (§7) chỉ rõ phần còn
  lại nằm ở draw chính + tracking, không phải ring.
- **Test đơn vị 17/17 mới + hồi quy 51/51; `tsc --noEmit` 0 lỗi;
  `vite build` PASS; click-test 8/8.**
- **Gate: P1-250 KHÔNG vi phạm** — xem §10 (cửa DECODE của P3 chặn
  11:44Z–12:28:42Z; mọi lần ghi đều kiểm gate trong cùng exec).

## 2. Thay đổi (code thật, đã test — không mock/placeholder)

### 2.1 Nhãn frame theo rVFC của đúng khung đã vẽ (sửa gốc rễ 249 §6a)

- `apps/web/src/lib/stabilizePreview.ts`: `stabilizePickDrawLabel`
  (thuần — thứ tự ưu tiên rVFC > ct-fresh > tick; ứng viên âm/NaN bị
  bỏ qua; rvfc=0 hợp lệ) + `StabilizeLabelSource`.
- `apps/web/src/preview.tsx`: pump nhãn rVFC (`stabilizeRvfcLabelEnsure` /
  `stabilizeRvfcLabelFor` / `stabilizeRvfcLabelStop` — CHỈ ghi nhãn,
  không capture snapshot/ring/blend; 1 callback / frame trình chiếu;
  phơi qua `window.__vcutStabilizeRvfcLabel`); `estimateStabilizeCorrection`
  nhận thêm `rvfcFrameIdx` + tự đọc currentTime SÁT TRƯỚC drawImage
  của estimator (chỉ khi drawSrc chính là video element) → nhãn hiệu
  dụng `labeledFrameIdx` dùng cho cache key, seed/push quỹ đạo, log,
  delay ring + hook displayedFrameIdx; log quỹ đạo ghi cả 3 nhãn
  (labelTick/labelRvfc/labelCtFresh) + nguồn đã dùng để exp-traj250 đối
  chiếu offline.

### 2.2 FPS — ring push theo kích thước thật của nguồn + tách profile

- `stabilizeRingSlotSize`: slot ring theo kích thước THẬT của nguồn
  (video 1280×720 → copy 1:1 native thay vì upscale 1449×815; canvas đã
  xử lý giữ dw×dh như cũ) — offscreen enhance đã scale về dw×dh khi vẽ.
- `StabilizeProfile` thêm 4 bucket: capture (drawImage+getImageData+luma)
  / search (block-matching) / ring (delay push) / offscreen (enhance khi
  stabilize); total/count/avgMs cũ GIỮ NGUYÊN.
- Scratch canvas estimator chỉ resize khi khổ đổi (tránh clear/realloc
  mỗi tick).
- KHÔNG tắt imageSmoothing ở drawImage estimator (xem §3 — thí nghiệm
  offline BÁC nearest).

### 2.3 Harness — `hidden_files/round250-p1/` (không stage)

- `probe-250-p1-parity.mjs`: như 249 + (a) PROFILE_FN đọc 4 bucket tách;
  (b) mỗi snapshot ghi kèm `rvfcLabel` (callbacks + frameIdx lúc snapshot);
  (c) gate markers 250.
- `compare-250-p1.mjs`: như 249 (render trích tại khung HIỂN THỊ).
- `exp-traj250.py`: như 249 + (a) sai số estimator dùng rawDx/rawDy trực
  tiếp (bỏ qua entry seed — seed-safe; phương pháp rawX-diff của 249 đã
  bị phồng bởi seed reset giữa quỹ đạo); (b) TRỌNG TÀI NHÃN: sai số +
  drift dưới 4 nhãn (used/tick/rvfc/ctFresh); (c) histogram nguồn nhãn +
  callbacks rVFC.
- `gate250.sh`, `run-heavy250.sh`, `watch-flag250.sh` (copy từ 249, đổi round).
- `clicktest-enhance-preview250-pipe.mjs` trong repo (`apps/web/scripts/`):
  copy từ 249 (B2 giữ assert delayMs=0 trên khung pause).

## 3. Thí nghiệm estimator offline — downscale bilinear vs nearest (frame thật shaky720)

- Harness: `exp-estimator250.mjs` (bundle `stabilizePreview.ts` + node;
  GT tái sinh đúng logic gen-245 — Random(7), step ±10, clamp ±40, 150
  frame; `.trf` vidstab tái sinh từ shaky720.mp4; cross-check GT+.trf:
  mean|GT+trf| dx=0,000 dy=0,000 — khớp tuyệt đối như 249).
- Estimator (dấu: est ≈ +GT delta, đã xác lập đợt 249) trên frame
  128×72, gap = khoảng frame giữa 2 lần ước lượng:
  - **Bilinear (hiện tại, smoothing BẬT)**: gap 1: mean|err| 0,335 max
    0,64; gap 7: 0,351; gap 20: 0,373; gap 24: 0,347 — tái lập 249
    (0,29–0,40).
  - **Nearest (smoothing TẮT — đề xuất cắt chi phí FPS)**: gap 1: 3,077
    max 12,28; gap 7: 3,230; gap 20: 4,112; gap 24: 3,589 — độ chính
    xác bị phá hủy (texture lưới tuần hoàn alias nặng ở sampling nearest
    10×).
- **KẾT LUẬN: BÁC nearest — GIỮ bilinear (imageSmoothing BẬT) ở
  drawImage estimator.** Ghi chú trong code (`preview.tsx`) + §2.2.

## 4. Số đo MAE — 2 run probe (so render tại KHUNG HIỂN THỊ sau delay)

MAE pooled (trung bình cộng các snapshot; stab15 n=5 vì run 1 t1 INVALID):

| biến thể | run 1 | run 2 | **pooled 250** | pooled 249 | Δ |
|---|---|---|---|---|---|
| stab10 | 19,60 (16,23/21,52/21,05) | 16,89 (21,81/10,45/18,43) | **18,25** | 16,93 | +1,32 |
| stab15 | 16,12 (—/15,47/16,77) | 10,82 (9,04/5,40/18,01) | **12,94** | 18,37 | −5,43 |
| stab21 | 16,74 (17,14/17,65/15,42) | 18,26 (16,24/18,10/20,46) | **17,50** | 14,05 | +3,45 |
| bal | 16,26 (14,29/20,20/14,30) | 17,51 (17,97/19,98/14,58) | **16,89** | 19,26 | −2,37 |
| static720/stab10 | 2,29 | 2,29 | **2,29** | 2,29 | 0 |
| shaky1080/bal | 12,40 | 15,30 | **13,85** | 21,53 | −7,68 |
| stab6 (tham chiếu) | 15,85 | 20,63 | 18,24 | — | — |
| none (tham chiếu) | 2,26 | 2,32 | 2,29 | — | — |
| stab15-vs-stab20 | 16,82 | 12,71 | 14,77 | — | — |
| stab21-vs-stab20 | 16,47 | 19,32 | 17,89 | — | — |

- **CẢNH BÁO SO SÁNH (đọc kỹ): MAE 249 và MAE 250 KHÔNG so trực tiếp
  được.** Compare trích render tại `displayedFrameIdx`. Ở 249 nhãn đó
  lệch ±1 frame so với khung thật sự được vẽ, nên 249 so render ở khung
  SAI — một khung lệch đổi MAE vài điểm (bước GT giữa 2 frame liền kề
  tới ±10px). Mọi chênh lệch pooled (±1,3 đến ±5,4) đều nằm trong tầm
  nhiễu của artifact này. **MAE 250 là baseline mới đo bằng nhãn đúng;
  stab21 14,05 của 249 KHÔNG còn đứng được** (có thể thấp nhờ so nhầm
  khung khớp hơn). Bằng chứng sạch cho hiệu quả nhãn là sai số estimator
  (§6), không phải MAE.
- **bal: outlier đã xác nhận.** 249 bal-t2 run 2 = 25,41 kéo pooled 249
  lên 19,26; 250 bal-t2 = 20,20 / 19,98 và pooled bal 16,89 ngang các
  biến thể khác — tệ hơn +2,4 ở 249 là outlier, không hệ thống.
- **1080/bal cải thiện mạnh** (21,53 → 13,85): đúng nơi drift lớn nhất
  (drift mean 42–50px720, §6) — nhãn đúng giúp nhiều nhất ở 1080p.
- **Độ nhiễu snapshot lớn:** trong cùng 1 run, stab15-t2 = 5,40 nhưng
  stab15-t3 = 18,01 (run 2); stab10-t2 run 2 = 10,45 vs t1 = 21,81.
  MAE từng snapshot phụ thuộc khung cụ thể (GT tại cực trị / residual
  của render vidstab) — 3 snapshot/biến thể/run là ít; pooled 6 mẫu
  vẫn có khoảng tin ±3–4 điểm. Đừng đọc MAE pooled như số tuyệt đối.

## 5. Test đơn vị + hồi quy + build

- Test đơn vị MỚI `stabilizePreview250P1.test.ts` — **17/17 PASS**
  (trọng tài nhãn 9 ca: rVFC > ct-fresh > tick, ứng viên âm/NaN bỏ qua,
  rvfc=0 hợp lệ; `stabilizeRingSlotSize` 4 ca; bucket profile 3 ca;
  sanity estimator 1 ca). Chạy qua esbuild bundle + node, alias
  `@repo-1/video-spec` → `packages/video-spec/src/index.ts`.
- Hồi quy trên lib ĐÃ STAGE (repo, sau copy 12:28:46Z): 245: 15/15,
  246: 10/10, 247: 14/14, 248: 5/5, 249: 7/7 — **tổng 68/68 xanh**
  (bao gồm 17 mới).
- `tsc --noEmit` (apps/web): **0 lỗi** (12:29:57Z).
- `vite build`: **PASS** — built 17,39 s, `index-B76dzOzd.js`
  1.804,71 kB (gzip 535,09 kB); cảnh báo chunk >500 kB như mọi đợt
  (12:30:18Z).
- Click-test 250 (`clicktest-enhance-preview250-pipe.mjs`): **8/8 PASS**
  (12:30:57Z) — B0 setup, B1 denoise (pixel đổi thật), B2 stabilize
  (pixel KHÔNG đổi, delayMs=0, displayedFrame=60 đúng khung pause đã
  seek), B3 tắt xem trước (pixel về đúng gốc), B4 bật lại, B5 deint
  (tap chưa mở), B6 preset balanced, H9 0 lỗi trang. B2 xác nhận nhãn
  hiệu dụng chạy đúng trên đường pause.

## 6. (1) Nhãn frame — trọng tài offline + trajectory sau sửa

- **Trọng tài nhãn (exp-traj250.py, cùng quỹ đạo, 4 nhãn):**
  - Pooled shaky720 (n-weighted): **rVFC 0,535 vs tick 0,661 vs
    ctFresh 0,661 px est** — rVFC thắng 19/29 snapshot, tick thắng 9,
    hòa 1 (tính cả static + 1080; riêng shaky720: 17/7/1 trên 25).
    Các ca tick thắng đều nhỏ (≤0,20: stab6 run 2 0,566 vs 0,766;
    stab10-t1 run 2 0,529 vs 0,637; bal-t3 run 2 0,461 vs 0,629;
    static 0,806 vs 0,847) — phù hợp cửa race của rVFC (callback chưa
    kịp bắn khi tick lấy mẫu → nhãn trễ 1 khung, hiếm). Các ca rVFC
    thắng có ca lớn (stab21-t2 run 2: 0,466 vs 0,860; bal-t2 run 2:
    0,526 vs 0,794; stab15-t2 run 2: 0,464 vs 0,692).
  - **Pump rVFC bắn 99,7%**: histogram nguồn nhãn run 1 rvfc 219 /
    ct-fresh 1; run 2 rvfc 471 / ct-fresh 1. 2 entry ct-fresh đều là entry
    đầu của stab6 (pump chưa kịp bắn khi tick đầu chạy). callbacks rVFC
    tăng đều theo snapshot (13 → 314 run 1; 20 → 591 run 2) — pump sống
    suốt phiên dưới Xvfb.
  - tick ≈ ctFresh trên mọi snapshot (chênh ≤0,002) — ct-fresh không
    khác tick khi đọc trong cùng tick; rVFC là nguồn duy nhất khác biệt.
- **Sai số estimator live (seed-safe, rawDx/rawDy trực tiếp):**
  - 249 pooled (tính lại bằng exp-traj250 trên manifest 249):
    run 1 0,924 (n=263), run 2b 0,852 (n=315) → **0,885**.
  - 250 pooled: run 1 0,637 (n=208), run 2 0,489 (n=459) → **0,535**
    (−40% so với 249). Offline 0,33–0,40 → live còn ~1,5× offline
    (249: ~2,5×).
  - Phần cải thiện do NHÃN (cùng quỹ đạo 250): 0,661 (tick) → 0,535
    (rVFC), −19%. Phần còn lại (0,885 → 0,661) là biến thiên run + quỹ
    đạo tự nó tốt hơn khi seed/push dùng nhãn đúng.
  - Theo biến thể (pooled 2 run, used): stab6 0,92; stab10 0,55;
    stab15 0,47; stab21 0,50; bal 0,55; static 0,98 (khung tĩnh: GT=0
    nên mọi delta đo được đều là nhiễu estimator — xem §9); 1080/bal
    1,99 (n=28, drift lớn nhất).
- **Drift (raw vs GT, px720):** shaky720 drift mean 1–22px720/trục
  (max từng trục tới 44); 1080/bal mean (42–50, 14–15), max 90 — vẫn
  lớn nhất. Correction lệch vidstab có tâm: corr-vs-box21 7–16px720;
  applied-vs-centered (khung đã delay) box21 3–14px720 — không đổi
  nhiều so với 249 — nhãn sửa estimator, nhưng correction còn lệch do
  cửa sổ smoothing (boxcar nhân quả vs có tâm) + zoom, không phải do
  nhãn. Đó là lý do MAE (§4) không cải thiện theo estimator.
- **Giới hạn pump đã biết:** pump không tự dừng khi stabilize tắt
  (callback trở nên inert khi element pause/bị gỡ; lần stabilize sau
  re-key). Không ảnh hưởng số đo đợt này.

## 7. (2)/(3) Delay + FPS — 2 run

- **Delay GIỮ ~7 frame (233 ms mục tiêu), không đổi sang per-W.**
  delayMs thực đo (hook tại snapshot, 15 snapshot played/run): run 1
  233–400 ms (mean 284; có 1 lần 0 ở snapshot đầu — ring chưa có khung
  trễ); run 2 **233–333 ms (mean 260, mọi snapshot ≥233)**. Vượt 233 ms
  là do tick thưa dưới tải (paints 4–11/s thay vì 30/s): khung mới nhất
  ≤ mục tiêu có thể đã cũ 7–10 frame. Cơ chế này giải thích run 1 tệ
  hơn run 2 (tải nặng hơn). Nợ pick nearest-to-target (249 §11.2) vẫn
  mở — xem §11.
- **FPS — paints thật trong cửa sổ 4 s phát (shaky720 720p):**
  - Run 1 (tải nặng — các luồng khác chạy probe cùng lúc; off rfN 51
    so với 91–98 ở 249): **tỉ lệ rfN stab/off 23/51 = 0,45×, bal/off
    27/51 = 0,53×**. paintsPerSec chính xác của run 1 BỊ MẤT (stdout
    probe pipe qua `tail -30` — xem §9); tỉ lệ rfN là ước lượng cùng
    cửa sổ, không thay thế được số chính xác.
  - Run 2 (chính xác, từ log probe): **off 15,13 paints/s (62 paints,
    62 t phân biệt/4,1 s) vs stab10 11,21 (playhead-fps 10,72) vs bal
    8,59 — tỉ lệ stab/off 0,74×, bal/off 0,57×.** Tốt nhất từ trước
    (249: run 1 0,58×/0,14×, run 2 0,67×/0,53×) nhưng **VẪN < 1,00×**.
  - bal/off ổn định 0,53–0,57× cả 2 run (249-run1 0,14× là outlier tải
    — bal rfMean 140,9 ms lúc đó).
- **Tách chi phí (renderFrame ms/tick, run 2 — máy yên hơn):**
  - off: rfMean 12,47 (median 6,7, n=74).
  - stab10: rfMean 35,95 (median 17,1, n=47) = tracking 9,70
    (capture 1,46 + search 8,40) + ring 2,98 + offscreen 1,29 +
    **~21 ms chưa tách** (draw chính: video→display + delay-pick draw
    + chờ decode). Run 1 (tải nặng): rfMean 69,99 = tracking 24,69
    (capture 5,88 + search 19,67) + ring 8,31 + offscreen 3,70 +
    ~32 ms chưa tách.
  - bal: rfMean 63,41 (run 2) = tracking 8,99 (capture 2,86 + search
    6,22) + ring 2,60 + offscreen 3,97 + ~45 ms chưa tách (denoise
    offscreen nặng hơn).
  - **Kết luận: ring chỉ 2,6–3,0 ms (run 2) — đổi slot native-size
    KHÔNG phải đòn bẩy FPS.** Phần lớn chi phí còn lại: search
    block-matching (6–8 ms) + draw chính full-res (~10–20 ms) + chờ
    decode video dưới Xvfb. Đòn bẩy 251: gộp draw chính (fold-in
    offscreen → display, bỏ 1 pass full-res) — xem §11. (Tính pixel:
    push 1:1 + pick upscale ≈ push upscale + pick 1:1 như cũ — đổi slot
    vốn chỉ trung hòa về drawImage; số đo xác nhận.)
- **Tracking 128×72 vẫn đúng hướng** (search 6–8 ms, không phải nút
  thắt chính) — chi phí đã dồn về canvas/draw như 249 kết luận.

## 8. Tái kiểm denoise/deinterlace — 2 run (seek @2,0s, xác định)

- noisy720/d05: **5,2311** cả 2 run (249 cũng 5,2311) — xác định tuyệt đối.
- interlaced720/deint0: **2,4** cả 2 run (249 cũng 2,4).
- comb720/deint-d05: **5,9243** cả 2 run (249 cũng 5,9243).
- noisy1080/d05: **4,7582** cả 2 run (249 cũng 4,7582).
- Bốn số này giống hệt nhau qua 4 run (249-r1, 249-r2b, 250-r1,
  250-r2): tái kiểm seek-based không bị ảnh hưởng bởi nhãn (đúng kỳ
  vọng — nhãn chỉ đổi đường played). Không hồi quy denoise/deint.

## 9. Độ nhiễu của harness — 2 run

- **Validity:** run 1: 19/20 valid (stab15-t1 INVALID — tracked=1 sau
  3 lần phát lại; video hầu như không tiến: rawCt 1,5/1,367/1,467,
  displayedFrame 45/40/43 — trục trặc phát lại, không phải lỗi code);
  run 2: **20/20 valid** (3 lần validity-gate phát lại rồi hồi phục:
  stab10@3, stab15@2, 1080/bal@2). 249: run 1 19/20 (static INVALID),
  run 2b 20/20 — tương đương.
- **Probe 22/22 pass cả 2 run** (12:44:44Z, 12:59:30Z); H9 0 lỗi trang.
- **Nhiễu run-to-run lớn** (xem §4): MAE từng snapshot dao động tới
  ±6 điểm giữa run; pooled 6 mẫu vẫn ±3–4 điểm. FPS run 1 bị tải máy
  đè (off rfN 51 vs 74 run 2, 91–98 ở 249) — tỉ lệ mới là số so sánh
  được, giá trị tuyệt đối paints/s không so được giữa run tải khác nhau.
- **Mất log run 1:** stdout probe run 1 pipe qua `tail -30` nên dòng
  `fps 720p preview paints` (paintsPerSec chính xác) bị mất; chỉ còn
  rfN/rfMean trong manifest. Run 2 đã chụp toàn bộ stdout vào
  `/tmp/round250-p1/probe-run2-stdout.log` — từ nay probe luôn redirect
  stdout ra file, không pipe qua tail (xem §11).
- **Static720/stab10 là thước nhiễu estimator:** GT=0 nhưng est_err
  0,847–1,368 (run 2: 0,847; run 1: 1,368) và drift mean (21–23, 15)
  px720 — estimator vẫn "thấy" chuyển động trên khung tĩnh (nhiễu nén
  + lấy mẫu). Đây là sàn nhiễu, không phải lỗi nhãn.

## 10. Tự báo gate DECODE/W1

- **P1-250 KHÔNG vi phạm.** Mọi lần ghi vào repo / hidden_files đều
  kiểm `gate250.sh` trong cùng exec, gate CLEAR mới ghi (exit 1 khi
  marker PRESENT — không pipe qua tail/head).
- **Cửa DECODE của P3-250 chặn 11:44Z–12:28:42Z (~45 phút):** marker
  `hidden_files/DECODE-MEASURING` (driver-250, bắt đầu 11:47:45Z) —
  4 pass long/normal-a/b/c (long xong 11:52:51Z, normal-a ~12:05Z,
  normal-b ~12:10Z, normal-c xong 12:18:02Z, phân tích xong ~12:27Z).
  P1-250 làm mọi việc có thể trong `/tmp` trong lúc chờ (code stage,
  test, thí nghiệm offline, baseline seed-safe 249, nháp LIMITS); copy
  vào repo lần đầu 12:28:46Z (gate CLEAR 12:28:42Z). T4-250 không đặt
  marker W1 (chỉ poll/blockers 11:44Z).
- **Không có marker W1-ACTIVE nào trong lúc P1 ghi.** Không kit giả mạo
  nào xuất hiện trong phiên P1-250.
- Ghi chú: lần kiểm gate 11:53:29Z và 11:56:35Z, 11:59:14Z, 12:04:25Z,
  12:09:29Z, 12:14:32Z, 12:19:36Z, 12:23:39Z đều BLOCKED — đúng luật
  (không ghi gì trong cửa).

## 11. Nợ còn lại + hướng tiếp (đề xuất — parent quyết)

1. **FPS ≥1,00× (nợ lớn nhất):** gộp draw chính — fold-in offscreen
   enhance vào display (bỏ 1 pass full-res 1449×815/tick); cân nhắc
   giảm search (block-matching 6–8 ms còn lớn thứ hai sau draw chính).
   Ring native-size đã chứng minh không phải đòn bẩy — không đụng nữa.
2. **Delay pick nearest-to-target** (nợ 249 §11.2, chưa làm để giữ
   thí nghiệm nhãn sạch): delay thực 233–400 ms, vượt mục tiêu khi tick
   thưa; pick khung GẦN mục tiêu nhất thay vì mới nhất ≤ mục tiêu.
3. **Delay theo W** (cân nhắc ở (k)-249): chưa có bằng chứng cần — bal
   đã về ngang các biến thể; delay cố định 7f GIỮ.
4. **`estimateEnhanceNoiseSigma` / `estimateEnhanceMotionEstimate` vẫn
   dùng nhãn tick** cho cache 1-entry (ngoài phạm vi 250 — nhãn chỉ
   ảnh hưởng cache hit, không đổi giá trị tính từ pixel hiện tại).
5. **Probe luôn redirect stdout ra file** (không pipe qua tail) để không
   mất dòng FPS như run 1 đợt này.
6. **MAE cần thêm mẫu:** 3 snapshot/biến thể/run là ít trước nhiễu
   ±6 điểm; cân nhắc tăng lên 5 snapshot hoặc pooled 3 run khi verdict
   MAE là quyết định chính.
7. **Pump rVFC:** tự dừng khi stabilize tắt (hiện callback inert nhưng
   còn đăng ký); rVFC race ~0–2 ms còn gây thua nhỏ 9/29 ca trọng tài —
   cân nhắc fallback ct-fresh khi callback quá cũ (>1 frame).

## 12. File stage (6 entry — xem paths file)

- `apps/web/src/lib/stabilizePreview.ts` (md5 `cd7f599b86e42935e5e51461cf4698c1`)
- `apps/web/src/preview.tsx` (md5 `c5cdaa6e67083e240e0fb9a29b9b8424`)
- `apps/web/src/lib/stabilizePreview250P1.test.ts` (md5 `43646c9285a8602c942d44b9e48a6d7d`)
- `apps/web/scripts/clicktest-enhance-preview250-pipe.mjs` (md5 `57eb41b8f0ae3d8e3886a53ac0f87b87`)
- `docs/PHASE9_ROUND250_P1_LIMITS.md` + `.done` (0 B)
- Harness KHÔNG stage (nằm ở `hidden_files/round250-p1/`): probe /
  compare / exp-traj / gate / run-heavy / watch-flag + headed-parity-run1
  (run 1) + headed-parity (run 2); probe-run2-stdout.log ở /tmp.
