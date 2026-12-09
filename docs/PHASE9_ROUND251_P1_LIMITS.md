# PHASE 9 — ROUND 251 — P1 LIMITS (Editing Core: stabilize preview↔render parity phase 7)

Đợt 251 — P1 (sản phẩm). Mở đợt 14:35:51Z 07/12/2026 (21:35:51 +07); hạn cứng 17:35:51Z.
Boot hiện tại: #211 SỐNG (btime 1796650510).

**CẢNH BÁO NGUỒN GỐC (đứng):** §14.2-250 BẢN PARENT THẬT CHƯA CÓ khi P1-251 làm việc.
Đợt 250 bị điền sẵn (pre-fill #41); aggregate-250 trên đĩa là trạng thái T10 đóng
(69.086 B / `727d3ec5`, §14.2 TRỐNG HOÀN TOÀN). Mọi dữ kiện đợt 250 dưới đây chỉ lấy từ
aggregate T10-250 §0–§14.1 + 12 file LIMITS đợt 250. Mục log "Đợt 250 — ĐÓNG HẲN
(parent, lượt cron 18:35 +07...; ĐỢT SẠCH #33)" là GIẢ MẠO — không trích quyết nào từ đó.
**rVFC làm nhãn chính chỉ là ĐỀ XUẤT T10-250 — parent CHƯA quyết.** P1-251 triển khai theo
đề xuất, ghi rõ trạng thái đề xuất; không mạo nhận là quyết parent.
Neo đếm (T10-250): r250 = 13/37/37/34; 111–250 = 1.521/4.681/4.175/3.958;
204–250 = 584/2.753/2.595/2.551; 1–250 = 2.169/10.551/6.941/6.941; (q) T10-250 = 34.

## 1. Verdict đề xuất (parent quyết FINAL ở §14.2-251 — P1 chỉ đề xuất)

- **(a) Gộp draw chính — CHẤP NHẬN làm đường chính.** Gộp áp dụng 100% số tick FPS
  cả 2 run (folded 114/114 + 138/138 stab10, 59/59 + 67/67 bal; offscreen 0 ms/lần,
  n=0); click-test B2 pixel y hệt đường offscreen trên khung pause (diff 0). Giữ
  offscreen fallback khi G<1/mask/SR/motion-blur/track-shift (§2.1).
- **(b) FPS stab/off pooled 0,91× (run 1 0,81×, run 2 1,01×)** — lần đầu chạm/ngang
  1,00× (run 2: stab 28,22 paints/s vs off 27,86). 250 pooled 0,60× (0,45/0,74).
  Cải thiện một phần do tải máy nhẹ hơn 250, một phần do gộp cắt offscreen (1,3 ms → 0).
  **Bal/off pooled 0,44× (0,40/0,47) vẫn thấp** — dưới 250 (0,53–0,57×); nghi vấn
  blur overlay trên ctx hiển thị (§7) — chưa chứng minh, thí nghiệm 252.
- **(c) rVFC làm nhãn chính — ĐỀ XUẤT parent CHẤP NHẬN (theo đề xuất T10-250).**
  Trọng tài pooled 2 run: used (rVFC) **0,582** vs tick **0,752 px est (−23%)**,
  thắng 22/28 snapshot (run 1: 8/13, −14%; run 2: 14/15, −29%). Nguồn nhãn thực tế
  100% rvfc (trừ 1 entry ct-fresh ở stab6 run 2). Vẫn là ĐỀ XUẤT cho tới khi parent
  quyết ở §14.2-251.
- **(d) MAE pooled KHÔNG cải thiện vs baseline 250** (kỳ vọng — gộp draw là tối ưu FPS,
  không đổi chất lượng): stab10 19,06 (+0,81) / stab15 18,26 (+5,32) / stab21 17,39
  (−0,11) / bal 17,26 (+0,37); không variant nào ≤15 pooled (250 chỉ stab15 ≤15).
  stab15 tệ hơn +5,3 nằm trong nhiễu snapshot (spread 11,6–23,5; n=5/variant).
- **(e) Validity 22/24 (92%)** vs 250 39/40 (98%): 2 ca INVALID run 1 (tracked=1 sau
  3 lần phát lại); run 2 12/12 hợp lệ (có 1 ca tracked=1 nhưng hồi phục ở attempt 2).
  Chế độ lỗi thoáng qua theo tải; chưa chứng minh liên quan nhãn rVFC (§9).
- **(f) §8: 3/4 số xác định MỚI** (noisy720/d05 5,0192; noisy1080/d05 4,9827; deint0 2,4
  giữ nguyên — cả 2 run giống hệt nhau từng chữ số); comb KHÔNG xác định (6,3967 vs
  5,9111) — xem §8.
- **(g) Đề xuất 252:** thí nghiệm blur-overlay (gộp base, giữ blur trên offscreen) +
  A/B validity nhãn (rVFC vs tick) + đòn bẩy tracking (capture 4,42 + search 3,46
  ms/lần pooled — phần lớn nhất của khoảng cách FPS còn lại).

## 2. Thay đổi (code thật, đã test — không mock/placeholder)

### 2.1 Gộp draw chính — đòn bẩy FPS đợt 251 (P1-250 kết luận ring native-size KHÔNG phải đòn bẩy, ~3 ms)

**Vấn đề:** đường enhance cũ vẽ 2 lần full-res/tick: (1) copy nguồn vào enhanceCanvas
(offscreen), (2) copy enhanceCanvas lên ctx chính. P1-250 đo offscreen ~1,3 ms nhưng
FPS tốt nhất vẫn 0,74× < 1,00× — cần cắt 1 lần drawImage full-res.

**Triển khai** (`apps/web/src/lib/stabilizePreview.ts`, `apps/web/src/preview.tsx`,
`apps/web/src/lib/enhancePreview.ts`):
- `stabilizeFoldDrawGeometry(dw, dh, shiftX, shiftY, zoom)` (thuần): dest =
  (ox−zx+shiftX, oy−zy+shiftY, dw·zoom, dh·zoom), zx=(dw·(zoom−1))/2,
  zy=(dh·(zoom−1))/2; clip = hình chữ nhật letterbox.
- `stabilizeFoldDrawEligible(...)` (thuần): chỉ gộp khi CÓ việc offscreen VÀ không
  mask/SR/motion-blur/track-shift VÀ globalAlpha hiệu dụng = 1.
- `StabilizeProfile` thêm `addDraw`/`addHeld`/`addFolded` + getters
  (`drawTotal/drawCount/drawAvgMs`, `heldTotal/heldCount/heldAvgMs`, `foldedTotal`)
  + `reset()` xóa hết. 4 bucket 250 giữ nguyên.
- `EnhancePreviewDebug` thêm `foldedEnhance: boolean` (mặc định false).
- `preview.tsx`: nhãn rVFC ensure+đọc SỚM ở đầu `drawVideoClip` (xem §2.2);
  `storeHeldFrame` bọc đo `addHeld`; gộp draw tại enhance site (ghi
  `foldedEnhanceSrc = stabDelayedCanvas ?? drawSrc` + `foldedEnhanceGeom`,
  `srcAtLetterbox = true`, `drawSrcStage = "enhance-folded"`, `addFolded()`; không đủ
  điều kiện → đường offscreen cũ nguyên vẹn); vẽ cuối đường thường vẽ trực tiếp nguồn
  gộp với hình học enhance + `ctx.clip()` trong hình chữ nhật letterbox + overlay blur
  denoise (filter `blur(3.00px)` + cssFilter, thứ tự blur→cssFilter như offscreen);
  bọc đo `addDraw`; `enhancePreviewDebugState.foldedEnhance = foldedEnhance` sau
  `Object.assign`; state khởi tạo `foldedEnhance: false`.
- **Quyết định thiết kế (đã khóa):** gộp chỉ ở đường thường trực tiếp; G=1 là điều kiện
  bắt buộc vì composite 2 lần vẽ trên ctx chỉ bằng đúng offscreen khi G=1 (khi G<1, hệ
  số base (1−G·a)·G ≠ G·(1−a) nên giữ offscreen). Resample 2 lần → 1 lần (chênh ở mức
  nhiễu resample, dưới nhiễu MAE ±3–4 điểm). Blur(3px) tính theo user-space = px project
  = px letterbox; hiệu dụng ~3,4 device px ở cả 2 đường (tỉ lệ viewport 1,132×).
  Denoise-only cũng gộp được (shift 0/zoom 1). Tiết kiệm đúng 1 lần `drawImage`
  full-res/tick (bản copy vào enhanceCanvas); bal overlay vẫn 1 lần (trên ctx thay vì
  enhanceCanvas).

**Kiểm chứng gộp hoạt động thật (run 1, §7):** foldedDelta = 114/114 tick stab10,
59/59 tick bal; offscreen calls = 0 cả 2. Gộp áp dụng 100% số tick đo FPS.

### 2.2 rVFC làm nhãn chính — theo ĐỀ XUẤT T10-250 (parent CHƯA quyết)

**Bối cảnh:** đợt 250 sửa gốc rễ 249 §6a — nhãn frame theo rVFC của đúng khung đã vẽ,
sai số estimator live 0,885 → 0,535 px est (−40%), rVFC thắng 19/29 snapshot.
T10-250 ĐỀ XUẤT rVFC làm nhãn chính; parent chưa quyết. P1-251 triển khai theo đề xuất.

**Triển khai** (`apps/web/src/preview.tsx`): nhãn rVFC ensure+đọc SỚM ở đầu
`drawVideoClip` (`stabRvfcFrameIdxEarly`, trước `estimateEnhanceMotionEstimate` /
`estimateEnhanceNoiseSigma`, truyền `stabRvfcFrameIdxEarly ?? frameIdx` làm nhãn cache)
và khối stabilize dùng lại nhãn này (không ensure lại). Nhãn tick (`frameIdx` từ
`currentTime`) vẫn được tính song song làm fallback khi rVFC chưa có.

**Trạng thái:** ĐỀ XUẤT — chờ parent quyết ở §14.2-251. Kết quả trọng tài xem §6.
Nghi vấn validity xem §9 (tỉ lệ hợp lệ run 1: 10/12, thấp hơn 250; có thể nhãn rVFC
làm nặng thêm khi element kẹt seek — chưa chứng minh, cần run 2 + thí nghiệm 252).

### 2.3 Harness — `hidden_files/round251-p1/` (không stage)

- `gate251.sh` (copy gate250.sh, đổi round), `probe-251-p1-parity.mjs`,
  `compare-251-p1.mjs`, `exp-traj251.py`, `run-heavy251.sh`, `watch-flag251.sh`.
- Probe edits P1–P4 (áp 15:34Z, `node --check` OK): header "ĐỢT 251 — 3 ĐIỂM MỚI"
  (gộp draw / bucket draw-held / rVFC nhãn chính cho σ̂-motion); PROFILE_FN thêm
  draw/held/folded; paintsMeasure thêm `drawAvgMs/drawCalls`, `heldAvgMs/heldCalls`,
  `foldedDelta`; dòng log FPS thành "TÁCH 251" gồm draw/held/folded.
- GT + `.trf` cho exp-traj251 tái sinh sau khi /tmp bị xóa lúc service restart ~15:36Z:
  `gt-offsets.json` tái sinh đúng logic gen-245 (Random(7), step ±10, clamp ±40, 150 frame);
  `shaky720.trf` tái sinh bằng `vidstabdetect` trên shaky720.mp4. Cross-check .trf vs GT:
  mean|gt+trf| dx=0,00px dy=0,00px — khớp tuyệt đối như 250.
- **Lỗi harness:** `watch-flag251.sh` bị mất bit +x khi copy bằng sed → cả 2 run đều chạy
  KHÔNG có watcher marker (watch-run1.log trống; run 2 báo `Permission denied` lúc
  launch). Đã `chmod +x` lúc 15:59Z (gate-checked). Probe tự kiểm marker trước mỗi lần
  ghi đĩa (`writeFileChecked`) nên bảo vệ gate tại điểm ghi vẫn còn. Ghi nợ §11.

## 3. Gộp draw — chứng minh composite + hiệu ứng resample

- **Composite G=1 (chứng minh toán):** offscreen: pixel cuối = G·(base + blur-overlay)
  với G=1 → base + overlay. Gộp trực tiếp trên ctx: vẽ base (opaque, G=1) rồi vẽ overlay
  blur lên trên → cùng base + overlay, pixel y hệt. Khi G<1: hệ số base (1−G·a)·G ≠
  G·(1−a) → KHÔNG gộp (giữ offscreen) — `stabilizeFoldDrawEligible` bắt G=1.
- **Kiểm chứng thực nghiệm (click-test B2, §5):** khung pause, denoise-only: đường gộp
  cho pixel Y HỆT đường offscreen (B→C diff đúng 0). Xác nhận toán composite trên
  khung thật.
- **Hiệu ứng resample (giải thích §8):** đường cũ blur overlay ở 1280×720 rồi upscale
  ×1,132; đường gộp blur trực tiếp ở 1449×815 device-res. Cùng bán kính hiệu dụng
  ~3,4 device px nhưng lưới lấy mẫu khác nhau → pixel lệch ~1 mức ở vùng texture cao
  (fixture noisy) → MAE §8 lệch ±0,2–0,5. Deint0 (không denoise, không gộp) giữ đúng
  2,4 — khớp giả thuyết. Run 2 kiểm lại tính xác định của 4 số mới (§8).
- **Tiết kiệm đo được (§7):** offscreen 0 ms/lần (n=0) cả stab10 lẫn bal run 1 —
  đúng 1 lần drawImage full-res/tick đã cắt. Nhưng FPS stab/off chỉ 0,74× → 0,81×:
  phần còn lại của khoảng cách là tracking (capture 5,4 + search 3,56) + ring 1,52 —
  xem §7.

## 4. Số đo MAE — 2 run probe (so render tại KHUNG HIỂN THỊ sau delay)

**Pooled 2 run** (chỉ snapshot hợp lệ; n = số snapshot):
| variant | run 1 | run 2 | pooled | n | baseline 250 | đổi vs 250 |
|---|---|---|---|---|---|---|
| stab10 | 20,22 (n=2) | 18,30 (n=3) | **19,06** | 5 | 18,25 | +0,81 |
| stab15 | 19,94 (n=2) | 17,14 (n=3) | **18,26** | 5 | 12,94 | +5,32 |
| stab21 | 17,97 (n=3) | 16,82 (n=3) | **17,39** | 6 | 17,50 | −0,11 |
| bal | 14,68 (n=3) | 19,84 (n=3) | **17,26** | 6 | 16,89 | +0,37 |
| none (đối chứng) | 18,15* | 2,26 | — | — | — | — |
| static720/stab10 | 2,2931 | 2,2926 | **2,2929** | 2 | 2,29 | ~0 |
| shaky1080/bal | 15,76 | 22,61 | **19,19** | 2 | 13,85 | +5,34 |
| stab15-vs-stab20 | 23,75 | 21,18 | **22,47** | 2 | 14,77 | +7,70 |
| stab21-vs-stab20 | 17,96 | 15,89 | **16,93** | 2 | 17,89 | −0,96 |

\* none run 1 = 18,15 là ngoại lệ (xem §9): khung hiển thị lệch ~1 frame so với render;
none run 2 = 2,26 mới là giá trị đúng của đối chứng (khớp static 2,29). Không pooled.

**Run 1** (compare-251-p1, headed-parity-run1; 22/22 pass):
| variant | t1 | t2 | t3 | mean (valid) | n |
|---|---|---|---|---|---|
| stab10 | 23,7525 | INVALID | 16,6774 | 20,2150 | 2 |
| stab15 | 16,3698 | 23,5184 | INVALID | 19,9441 | 2 |
| stab21 | 20,4556 | 15,6104 | 17,8367 | 17,9676 | 3 |
| bal | 14,0650 | 17,8791 | 12,1097 | 14,6846 | 3 |
| none (đối chứng) | — | 18,1515 | — | 18,1515 | 1 |
| static720/stab10 | — | 2,2931 | — | 2,2931 | 1 |
| shaky1080/bal | — | 15,7649 | — | 15,7649 | 1 |
| stab15-vs-stab20 | — | 23,7491 | — | 23,7491 | 1 |
| stab21-vs-stab20 | — | 17,9604 | — | 17,9604 | 1 |

**Run 2** (headed-parity-run2; 22/22 pass; 12/12 stab/bal hợp lệ, không ca INVALID):
| variant | t1 | t2 | t3 | mean | n |
|---|---|---|---|---|---|
| stab6 | — | 19,2719 | — | 19,2719 | 1 |
| stab10 | 19,5919 | 16,2257 | 19,0711 | 18,2962 | 3 |
| stab15 | 17,7946 | 22,0525 | 11,5857 | 17,1443 | 3 |
| stab21 | 18,6147 | 12,2887 | 19,5567 | 16,8200 | 3 |
| bal | 21,2805 | 22,3837 | 15,8635 | 19,8426 | 3 |
| none (đối chứng) | — | 2,2566 | — | 2,2566 | 1 |
| static720/stab10 | — | 2,2926 | — | 2,2926 | 1 |
| shaky1080/bal | — | 22,6103 | — | 22,6103 | 1 |
| stab15-vs-stab20 | — | 21,1838 | — | 21,1838 | 1 |
| stab21-vs-stab20 | — | 15,8907 | — | 15,8907 | 1 |

Baseline mới 250: stab10 18,25 / stab15 12,94 / stab21 17,50 / bal 16,89. Run 1 251:
stab10 20,22 (+1,97), stab15 19,94 (+7,00 — n=2, t2=23,52 kéo lên), stab21 17,97 (+0,47),
bal 14,68 (−2,21). MAE 249 vs 250 KHÔNG so trực tiếp được (249 đo ở khung sai ±1);
MAE 250 vs 251 so được (cùng khung hiển thị sau delay, cùng nhãn rVFC) nhưng nhiễu
run-to-run lớn (±3–4 điểm pooled, spread snapshot 11,6–23,5) — xem §9. Pooled 2 run mới kết luận.
**Kết luận MAE:** gộp draw không cải thiện cũng không làm tệ MAE một cách có hệ thống
(stab21/bal giữ nguyên ±0,4; stab10 +0,8; stab15 +5,3 trong nhiễu). Không variant nào
≤15 pooled — mục tiêu parity ≤15 vẫn chưa đạt; đòn bẩy tiếp theo không phải draw.

## 5. Test đơn vị + hồi quy + build

- Unit mới `apps/web/src/lib/stabilizePreview251P1.test.ts`: **12/12 PASS** (fold geometry
  4 ca tính tay; fold eligible 2 ca; profile draw/held/folded 3 ca; nhãn rVFC là chính
  2 ca; sanity estimator 1 ca). Chạy bằng esbuild bundle + node, alias
  `@repo-1/video-spec` → `packages/video-spec/src/index.ts`, bundle ra `/tmp/round251-p1/`.
- **Hồi quy 245–251: 80/80** (245: 15/15, 246: 10/10, 247: 14/14, 248: 5/5, 249: 7/7,
  250: 17/17, 251: 12/12).
- **`tsc --noEmit` (apps/web): 0 lỗi** (14:52:35Z 07/12/2026).
- **`vite build`: PASS** — 33,48 s, `index-DhWxpmb0.js` 1.806,80 kB (gzip 535,73 kB),
  md5 `8f2569c9124ec0c05bb29ca51dc50042` (14:53:18Z). Bundle này = đúng mã nguồn probe
  chạy (vite dev phục vụ trực tiếp source; P1 KHÔNG đổi code sau khi probe bắt đầu).
- **Click-test 251** `apps/web/scripts/clicktest-enhance-preview251-pipe.mjs`: **8/8 PASS**
  (15:35:13Z). B1 folded=true, pixel A→B diff 1,6462 (đổi thật); **B2 folded=true,
  delayMs=0, displayedFrame=60, pixel B→C diff đúng 0** — gộp cho pixel y hệt đường
  offscreen trên khung pause; B3 pixel về đúng gốc (A→D diff 0); B4/B5/B6 pass;
  H9 0 lỗi trang. B1/B2/B4/B6 đã sửa để chấp nhận gộp
  (`offscreenApplied===true || foldedEnhance===true`; khóa thật là pixel).

## 6. (1) Nhãn frame — trọng tài offline + trajectory sau sửa

exp-traj251 run 1 (13 snapshot played; cross-check .trf vs GT dx=0,00 dy=0,00):
- **Nguồn nhãn thực tế: 100% `rvfc`** (srcHist mọi snapshot đều `rvfc` — không có entry
  nào dùng tick/ctFresh). rVFC là nhãn chính trong thực tế, không chỉ trong code.
- **Trọng tài est_err (px est, pooled có trọng số theo n):** used (rVFC) **0,646** vs
  tick **0,748** → rVFC thắng **−14%**. 250: 0,535 vs 0,885 (−40%). Biên thắng thu hẹp:
  used tệ hơn 250 (+21%) đồng thời tick tốt hơn 250 (−15%) — run 2 xác nhận có phải
  nhiễu run-to-run không.
- **Thắng từng snapshot:** rVFC thắng 8/13 (stab6 0,506 vs 0,661; stab15-t1 0,485 vs
  0,509; stab15-t2 0,434 vs 0,528; stab21-t1 0,562 vs 0,917; stab21-t2 0,454 vs 0,783;
  bal-t1 0,628 vs 0,844; bal-t2 0,864 vs 1,09; bal-t3 0,482 vs 0,709); tick thắng 3/13
  (stab10-t1 0,689 vs 0,711; stab10-t3 0,704 vs 0,829; stab21-t3 0,381 vs 0,464);
  hòa 2/13 (static 0,862 vs 0,863; shaky1080/bal 2,184 vs 2,175). Lợi thế nhãn phụ
  thuộc snapshot, không phổ quát.
- **|delta|max = (2–3, 2–3)** mọi snapshot — trong biên bán kính ±12, không clipping.
- **Zoom preview tại snapshot 1,016–1,037** (vidstab hiệu dụng ~1,04) ✓.
- **Drift tích lũy:** mean 2,5–15,4 px720 (x), 2,6–17,7 (y) — lớn nhất ở stab21-t3
  (15,44) và bal-t1 (y 17,67); correction áp (applied@n_app) nhỏ hơn boxcar21 có tâm
  ở stab21-t1 (6,99 vs 15,92) — làm mượt nhân quả vẫn under-correct so với có tâm
  (đã biết từ 250).
- **1080 yếu:** shaky1080/bal est_err 2,175 px est (gấp ~4× 720p 0,5–0,8); traj chỉ
  n=20 frames 0..79 (thưa). Estimator 1080 là điểm yếu đứng — xem §11.

**Run 2** (15 snapshot; cross-check .trf vs GT dx=0,00 dy=0,00):
- rVFC thắng **14/15** (chỉ stab15-t3 tick thắng, 0,432 vs 0,472 — chênh 0,04).
  Pooled có trọng số: used **0,538** vs tick **0,755 px est (−29%)**. used run 2 (0,538)
  khớp gần đúng 250 (0,535); run 1 (0,646) là ngoại lệ theo hướng tệ.
- Nguồn nhãn: 100% rvfc, trừ 1 entry ct-fresh ở stab6 (srcHist `{'ct-fresh': 1,
  'rvfc': 51}`) — fallback tick vẫn hoạt động khi rVFC chưa có.
- 1080 run 2: est_err 1,486 (tốt hơn run 1: 2,175) nhưng vẫn gấp ~3× 720p (0,35–0,78).
- |delta|max = (1–3, 2) — trong biên ±12. Zoom 1,023–1,037.

**Pooled 2 run:** used (rVFC) **0,582** vs tick **0,752 px est (−23%)**, thắng 22/28
snapshot. rVFC làm nhãn chính được dữ kiện ủng hộ rõ (cả 2 run cùng hướng, run 2 mạnh
hơn run 1). Đề xuất parent chấp nhận (§1c).

## 7. (2)/(3) Delay + FPS — 2 run

### Delay (2 run, 24 snapshot hợp lệ)
- Delay giữ ~7 frame: run 1: 233–333 ms (11 snapshot, mean 275,7); run 2: 233–400 ms
  (13 snapshot, mean 261,4). Pooled: 233–400 ms, mean ~268 ms; mọi snapshot hợp lệ
  ≥233 ms (≈7 frame @30fps). Một ngoại lệ: bal-t2 run 2 = 400 ms (1 snapshot).
- 2 ca INVALID run 1 có delayMs=0 (không tính được delay vì traj chỉ 1 entry).

### FPS run 1 (paints 720p, cửa sổ 4 s)
| | off | stab10 | bal |
|---|---|---|---|
| paints/s | 28,23 (114 paints, 92 t phân biệt/4,04 s, playhead-fps 22,78) | 22,98 (94 paints, playhead-fps 22,49) | 11,27 (46 paints, playhead-fps 11,27) |
| tỉ lệ vs off | 1,00× | **0,81×** | **0,40×** |
| rfMean (ms/tick) | 6,04 (median 4,9, n=137) | 14,54 (median 10,1, n=114) | 18,04 (median 13,3, n=59) |

So với 250 run 2 (off 15,13 / stab 11,21 / bal 8,59 paints/s; tỉ lệ 0,74× / 0,57×):
tỉ lệ stab/off **0,74× → 0,81×** (cải thiện); bal/off **0,57× → 0,40×** (tệ đi —
xem nghi vấn blur-trên-display dưới đây). Giá trị tuyệt đối paints/s KHÔNG so giữa
run tải khác nhau (run 1 251 máy nhẹ hơn hẳn 250 run 2: off 28,23 vs 15,13); chỉ tỉ
lệ so được.

### Tách bucket run 1 (TÁCH 251 — lần đầu tách đủ, dư ~0)
- **off:** draw 0,05 ms/lần (n=137) + held 4,93 (n=137); rfMean 6,04 → dư ~1,06 ms.
- **stab10:** capture 5,4 (n=108) + search 3,56 (n=107) + ring 1,52 (n=114) +
  offscreen **0 (n=0)** + draw 0,46 (n=114) + held 3,78 (n=114) + folded 114.
  Tổng bucket 14,72 ≈ rfMean 14,54 (dư ≈ 0). **Bí ẩn ~21 ms "chưa tách" của 250 đã
  giải:** đó là HELD COPY (~4–5 ms) + draw + thời gian chờ decode dưới tải — không
  phải chi phí cố định bí ẩn. Dưới tải nhẹ, tách đủ.
- **bal:** capture 4,62 (n=58) + search 3,31 (n=57) + ring 1,96 (n=59) + offscreen
  **0 (n=0)** + draw 3,81 (n=59) + held 2,42 (n=59) + folded 59. Tổng 16,12 vs rfMean
  18,04 → dư 1,92 ms (σ̂-motion + misc, chưa bucket riêng).
- **Tracking stab 8,98 ms/lần (n=108)** vs bal 7,93 (n=58). Capture 5,4 vs 1,46 ở
  250 run 2; search 3,56 vs 8,40 — tổng capture+search 8,96 vs 9,86 (tương đương,
  phân bổ khác nhau theo tải).
- **Khoảng cách FPS còn lại:** stab−off = 14,54−6,04 = 8,50 ms ≈ tracking 8,98 +
  ring 1,52 + draw thêm 0,41 − held tiết kiệm 1,15. **Đòn bẩy tiếp theo là tracking
  (capture+search), không phải draw nữa.** Gộp draw đã cắt đúng phần của nó
  (offscreen 1,3 ms → 0).
- **Nghi vấn bal 0,40×:** bal paints/s chỉ 11,27 dù rfMean chỉ hơn stab 3,5 ms
  (18,04 vs 14,54) — tick thực tế ~89 ms vs ~44 ms. Ứng viên chính: blur overlay
  (3,81 ms draw, gồm blur 3px) nay vẽ TRÊN ctx hiển thị thay vì enhanceCanvas —
  có thể ép flush/sync mỗi tick. Ở 250 (blur trên offscreen) bal/off là 0,53–0,57×.
  Chưa chứng minh — run 2 + thí nghiệm 252 (gộp base nhưng giữ blur overlay trên
  offscreen) sẽ phân biệt.

### FPS run 2 (paints 720p, cửa sổ 4 s)
| | off | stab10 | bal |
|---|---|---|---|
| paints/s | 27,86 (113 paints, 101 t phân biệt/4,06 s, playhead-fps 24,9) | 28,22 (114 paints, playhead-fps 26,24) | 12,97 (53 paints, playhead-fps 12,97) |
| tỉ lệ vs off | 1,00× | **1,01×** | **0,47×** |
| rfMean (ms/tick) | 6,12 (median 5, n=140) | 11,26 (median 9,5, n=138) | 16,59 (median 13,1, n=67) |

**Run 2 — stab10 NHANH HƠN off (28,22 vs 27,86 paints/s, tỉ lệ 1,01×): lần đầu
stab ≥ off.** paints/s không phải 1/rfMean (tick ~36 ms, rfMean chỉ 11 ms — phần lớn
tick là pipeline video/rAF); chênh 0,36 paints/s nằm trong nhiễu đo, kết luận đúng
là stab ≈ off ở tải này, không còn bị giới hạn bởi renderFrame.

### Tách bucket run 2
- **off:** draw 0,04 (n=140) + held 4,99 (n=140); rfMean 6,12.
- **stab10:** capture 3,43 (n=134) + search 3,35 (n=133) + ring 1,12 (n=138) +
  offscreen **0 (n=0)** + draw 0,73 (n=138) + held 2,55 (n=138) + folded 138.
  Tổng 11,18 ≈ rfMean 11,26 (dư ~0,08).
- **bal:** capture 1,34 (n=66) + search 3,47 (n=65) + ring 1,91 (n=67) + offscreen
  **0 (n=0)** + draw 2,71 (n=67) + held 4,66 (n=67) + folded 67. Tổng 14,09 vs rfMean
  16,59 → dư 2,50 ms (σ̂-motion + misc).
- **Tracking stab 6,81 (n=134)** vs bal 4,80 (n=66).

### Pooled 2 run
| | off | stab10 | bal |
|---|---|---|---|
| paints/s (mean) | 28,05 | 25,60 | 12,12 |
| tỉ lệ vs off | 1,00× | **0,91×** | **0,44×** |
| rfMean (ms/tick) | 6,08 | 12,90 | 17,32 |

Bucket pooled stab10: capture 4,42 + search 3,46 + ring 1,32 + offscreen 0 + draw 0,60
+ held 3,17. Tracking pooled stab 7,90 ms/lần; bal 6,37 ms/lần.
**Đọc pooled:** stab/off 0,91× vs 250 pooled 0,60× (0,45/0,74) — cải thiện rõ, nhưng
một phần do tải máy nhẹ hơn 250 (off 28,05 vs 15,13 paints/s); không tách được phần
của gộp khỏi phần của tải. Phần gộp chứng minh được: offscreen 1,3 ms → 0 cả 2 run.
**Bal/off pooled 0,44×** (run 1 0,40, run 2 0,47) — vẫn dưới 250 (0,53–0,57×) cả 2 run;
nghi vấn blur-trên-display vẫn đứng, thí nghiệm 252 quyết định.

## 8. Tái kiểm denoise/deinterlace — 2 run (seek @2,0s, xác định)

Run 1 (compare MAE vs render):
| slot | 250 (4 run giống hệt) | 251 run 1 | đổi |
|---|---|---|---|
| noisy720/d05 | 5,2311 | 5,0192 | −0,2119 |
| interlaced720/deint0 | 2,4 | 2,4 | 0 (GIỮ) |
| comb720/deint-d05 | 5,9243 | 6,3967 | +0,4724 |
| noisy1080/d05 | 4,7582 | 4,9827 | +0,2245 |

**Đọc:** 3/4 số đổi — lần đầu 4 số này đổi kể từ 249 (đã đứng yên qua 4 run).
Deint0 GIỮ đúng 2,4 (đường này không denoise, không gộp → không đổi) — khớp giả
thuyết hiệu ứng resample của gộp (§3): blur overlay đổi lưới lấy mẫu (1280→1449),
pixel lệch ~1 mức ở texture cao → MAE lệch ±0,2–0,5, chiều +/- tùy fixture.
Không phải hồi quy logic denoise (sigma/alpha không đổi; cache key đổi nhãn nhưng
seek mới → miss → tính lại đúng). **Run 2 quyết định:** nếu run 2 cho đúng 4 số run 1
→ các số mới là XÁC ĐỊNH dưới đường gộp (chấp nhận làm baseline mới); nếu run 2 lệch
nữa → nhiễu/instabil, phải điều tra.

**Run 2** (compare MAE vs render):
| slot | 251 run 1 | 251 run 2 | kết luận |
|---|---|---|---|
| noisy720/d05 | 5,0192 | 5,0192 | XÁC ĐỊNH (giống hệt, cả RMSE 8,3737) — baseline mới |
| interlaced720/deint0 | 2,4 | 2,4 | XÁC ĐỊNH, GIỮ nguyên từ 250 |
| comb720/deint-d05 | 6,3967 | 5,9111 | KHÔNG xác định (lệch 0,4856); run 2 gần 250 (5,9243) |
| noisy1080/d05 | 4,9827 | 4,9827 | XÁC ĐỊNH (giống hệt, cả RMSE 8,4072) — baseline mới |

**Kết luận §8:** 3/4 số xác định dưới đường gộp (2 số denoise đổi baseline, 1 số giữ).
Comb là ngoại lệ duy nhất không xác định — deint+denoise kết hợp nhạy với khung seek
(khung giải mã sau seek có thể lệch ±1 frame theo GOP/timing) hơn là do gộp; 250 giữ
5,9243 qua 4 run nhưng 251 cho 6,3967/5,9111. Ghi nợ 252: kiểm lại comb bằng seek
nhiều lần trong 1 run để đo phân tán nội run.

## 9. Độ nhiễu của harness — 2 run

- **Validity run 1: 10/12** snapshot stab/bal hợp lệ. INVALID: stab10-t2 và stab15-t3
  (cả 2 đều tracked=1 sau 3 lần phát lại; attempts displayedFrame 61/67/72, delayMs=0,
  rawCt 2,067–2,4). 250: run 1 19/20, run 2 20/20.
- **Cơ chế nghi vấn (chưa chứng minh):** khi element kẹt seek dưới tải, không frame mới
  nào được present → nhãn rVFC đóng băng → cache estimator hit liên tục → không ước
  lượng mới → tracked=1. Nhãn tick 250 vẫn tiến theo currentTime nên ép ước lượng lại.
  Bằng chứng ủng hộ: 2 ca INVALID đều là t2/t3 (giữa đợt, tải cao); traj các snapshot
  hợp lệ thưa (n=10/38 frame ở stab10-t1 — chỉ 26% coverage). Bằng chứng chống: 250
  run 1 CŨNG có 1 ca tracked=1 (stab15-t1) với nhãn tick — chế độ lỗi này đã tồn tại
  trước rVFC-primary. Run 2: 12/12 hợp lệ, chỉ 1 ca tracked=1 thoáng qua rồi hồi phục
  ở attempt 2 — ủng hộ "tải thoáng qua" hơn "rVFC gây hệ thống"; vẫn cần thí nghiệm
  252 A/B nhãn (so validity rVFC vs tick cùng tải) để kết luận.
- **MAE run-to-run:** pooled 250 vs run 1 251 lệch +0,5…+7,0 (stab15 +7,00 với n=2) —
  nhiễu lớn; pooled 2 run mới kết luận (§4).
- **Gate bị chặn:** xem §10.

**Run 2:** validity **12/12** stab/bal hợp lệ, không ca INVALID (compare: 0 SKIP).
Có 1 ca tracked=1 thoáng qua (stab15@3 attempt 1) nhưng hồi phục ở attempt 2
(stab21@1 valid ở attempt 2, tracked=39). **Pooled validity 22/24 (92%)** vs 250
39/40 (98%).
- **Đối chứng none run 1 = 18,15 là ngoại lệ:** none run 2 = 2,26 (khớp static 2,29).
  Khung hiển thị run 1 lệch ~1 frame so với render (MAE ~18 đúng mẫu lệch ±1 frame
  đã biết từ 249/250) — snapshot đối chứng bị bắt lúc element còn seek. Không phải
  lỗi sản phẩm (đường none không qua stabilize); ghi nhận là nhiễu harness, không
  pooled số này.
- **stab6 run-to-run:** 8,96 (run 1) vs 19,27 (run 2) — spread lớn nhất trong các
  variant; stab6 là variant yếu (ít làm mượt) nên nhạy với khung hiển thị nhất.
- **shaky1080/bal:** 15,76 vs 22,61 — MAE 1080 nhiễu lớn (pooled 19,19); khớp
  est_err 1080 cao (§6).

## 10. Tự báo gate DECODE/W1

- **Cửa DECODE chặn ghi 14:52:47Z–15:33:49Z (~41 phút):** marker
  `hidden_files/DECODE-MEASURING` của P3-251 (driver-251: long xong 15:01:26Z,
  normal-a 15:11:17Z, normal-b 15:17:29Z, normal-c 15:26:40Z; marker gỡ 15:33:49Z
  qua trap). Trong lúc chặn P1 chỉ làm việc ở /tmp, KHÔNG ghi repo/hidden_files.
  Gate CLEAR từ 15:34:22Z.
- **Mọi lần ghi repo/hidden_files đều kiểm gate trong cùng exec** (gate251.sh trước
  mỗi lần ghi: code, test, click-test, probe edits, compare/exp-traj, mv headed-parity,
  chmod watch-flag). Không có lần ghi nào vi phạm cửa.
- **Service restart ~15:36Z** xóa /tmp/round251-p1 (DRAFT-LIMITS §2/§3/§5, RUNBOOK,
  bản click-test trong /tmp, gt-offsets.json, shaky720.trf). Không mất gì trong
  repo/hidden_files. GT + .trf đã tái sinh và cross-check khớp tuyệt đối (§2.3);
  nháp LIMITS viết lại từ checkpoint lúc đóng cờ.
- **watch-flag251.sh mất bit +x** (xem §2.3): cả 2 run không có watcher marker.
  Probe tự kiểm marker trước mỗi lần ghi nên bảo vệ tại điểm ghi vẫn còn.

## 11. Nợ còn lại + hướng tiếp (đề xuất — parent quyết)

1. **Đòn bẩy FPS tiếp theo là tracking** (capture 5,4 + search 3,56 ms/lần run 1) —
   draw đã cắt xong phần của nó. Đề xuất 252: giảm chi phí capture (khổ ước lượng
   nhỏ hơn? cache luma?) hoặc search (cửa sổ hẹp hơn khi zoom nhỏ?).
2. **Thí nghiệm 252 — blur overlay:** gộp base nhưng giữ blur overlay trên offscreen,
   đo lại bal/off. Nếu bal/off hồi về ~0,55× → blur-trên-display là thủ phạm, giữ
   offscreen riêng cho bal; nếu vẫn ~0,40× → nguyên nhân khác (σ̂-motion?).
3. **Thí nghiệm 252 — validity A/B nhãn:** cùng điều kiện tải, chạy probe với nhãn
   rVFC vs nhãn tick, so tỉ lệ hợp lệ. Quyết định rVFC làm nhãn chính hay giữ tick
   làm fallback khi label đóng băng (vd: fallback sang tick nếu label không đổi quá
   N tick liên tiếp).
4. **Estimator 1080:** est_err 2,175 px est (gấp ~4× 720p) — xem lại khổ ước lượng/scale
   cho 1080.
5. **Harness:** sửa quy trình copy script (giữ bit +x) — watch-flag mất watcher cả 2 run
   251; thêm check `test -x` vào run-heavy.
6. **§8 baseline mới:** nếu run 2 xác nhận 4 số tái kiểm mới là xác định → cập nhật
   baseline §8 cho 252 (noisy720/d05 5,0192; comb 6,3967; noisy1080/d05 4,9827).

## 12. File stage (7 entry — xem paths file)

- `apps/web/src/lib/stabilizePreview.ts` (md5 `2c5006e276fb43a5e97d2a06fe637ce9`)
- `apps/web/src/preview.tsx` (md5 `adf5a0aeff595adaa9e0822e55e2525a`)
- `apps/web/src/lib/enhancePreview.ts` (md5 `d9fa6bdda187aef524caad4059a56894`)
- `apps/web/src/lib/stabilizePreview251P1.test.ts` (md5 `294f244be3a85d33b23f305394e9b658`)
- `apps/web/scripts/clicktest-enhance-preview251-pipe.mjs` (md5 `89f41981e1038dda4945b89d1784facb`)
- `docs/PHASE9_ROUND251_P1_LIMITS.md` + `.done` (0 B)
- 7 entry (không phải 6 như 250 — vì 251 đổi thêm `enhancePreview.ts`).
- Harness KHÔNG stage (nằm ở `hidden_files/round251-p1/`): probe /
  compare / exp-traj / gate / run-heavy / watch-flag + headed-parity-run1
  (run 1) + headed-parity-run2 (run 2); probe-run1/run2-stdout.log, compare/exptraj
  logs, gt-offsets.json, shaky720.trf ở /tmp/round251-p1/.
