# PHASE9_ROUND269_P1_LIMITS — P1-269 (Editing Core — stabilization / MAE + sửa gốc TrackPanel F-268-T8-4)

Đợt 269 mở 02:35:51Z 10/12/2026 (09:35:51 +07); hạn cứng 05:35:51Z; FREEZE ~04:35:51Z.
P1-269: (1) sửa gốc F-268-T8-4 (TrackPanel vắng, O8 0/3 đợt 268); (2) H1 arm K;
(3) FPS đo lại; (4) số đo static/seek qua biên v4 cho T1-269.

## §0. Verdict

- **F-268-T8-4 — SỬA GỐC XONG, VERIFY BẰNG O8 THẬT: 21/21 PASS.** Hai nguyên nhân
  gốc: (a) TrackPanel chỉ mount ở tab Animation, không có ở tab Video (đã sửa
  trước đợt, 01:53:54Z — tác giả chưa xác minh); (b) xung đột class `.mask-panel`
  giữa MotionPanel/EnhancePanel và MaskPanel thật (P1-269 tìm ra + sửa 03:14:56Z).
  O8 verify attempt 2 (webkit, vite dev, 03:17:28Z): **21/21 pass, exit=0** —
  S2/S3/S4/S5/S6/S7/E0 đều pass. Bundle tham chiếu mới: `index-DSS_eF7i.js`
  (1.861.653 B, md5 `2fd52e1706bd350bf65c1642c08ed715`), dist cập nhật 04:03:12Z.
  **Nhờ T8/T56 CHẠY LẠI O8 trên bundle/source hiện tại.**
- **H1 arm K — VẪN MỞ.** K-269 chỉ chạy được thành phần (c) MIN_TRACKED 5 → 8
  trên nền J; thành phần (b) full-res **bench-chứng-minh KHÔNG KHẢ THI**
  (18.000 ms/ước lượng ở 1280×720). K pooled stab10 = **16,6881** (sd 3,16,
  n=6) — tốt nhất từ trước tới nay (−0,25 so với J 16,9342; −1,89 so với B
  18,5748) nhưng **vẫn cách bar ≤15 là 1,69**. K stab9v = 18,19 TỆ HƠN J
  (17,88). K rep1 làm INVALID 1 snapshot bal-t1 (tracked=6 < 8 sau 3 attempt)
  → gate 8 có chi phí validity thật.
- **FPS — ĐỢT 269: 1 CLEAN RUN, TỈ LỆ 1,01× (ĐẠT ≥1,00×).** B1: off 20,07
  paints/s SẠCH, stab/off **1,01×** — clean run đầu tiên kể từ 261-B rep3.
  B2/K1/K2 đều SAP (7,63 / 6,64 / 8,24). Pooled 261–269: **2 clean run,
  mean 0,93×** ((0,85 + 1,01)/2).
- **Static/seek qua biên v4 (cho T1): HỒI QUY ỔN ĐỊNH, XÁC ĐỊNH (deterministic),
  KHÔNG PHẢI NHIỄU.** static720/stab10: B=4,20 / K=4,38 — giống hệt đợt 268
  (B=4,20 / J=4,38) ở cả 2 rep; frozen 261–265 là 2,29. Seek comb720
  6,05/6,33/6,55 giống hệt ở B và K, rep1 và rep2.
- **Không có reboot nào khác trong đợt ngoài 1 lần lúc 02:52:04Z** (boot #248 →
  #249, xem §7). Source đã khôi phục baseline (mọi cờ arm = false) 03:59:01Z;
  tsc pass, suite 245–266+269 pass (FAIL=0, 232 ok-lines), vite build pass.

## §1. F-268-T8-4 — nguyên nhân gốc, sửa, verify

### §1.1 Nguyên nhân 1 — TrackPanel không có ở tab Video (sửa trước đợt)

- V4 Inspector có 6 tab: video (mặc định) / audio / speed / animation / adjust / ai;
  `defaultTabForKind` trả "video" cho clip video. MaskPanel render ở tab Video,
  nhưng TrackPanel chỉ tồn tại ở tab Animation (`Inspector.tsx` dòng ~1028–1030).
  O8-268 S2 chọn clip video → tab Video → không có TrackPanel → 0/3.
- Sửa trước đợt: `Inspector.tsx` mtime **01:53:54Z 10/12/2026** (trước khi đợt 269
  mở 02:35:51Z, không có log entry, **tác giả chưa xác minh**), md5 hiện tại
  `cfa30cda9dcbd944b19ebc2468bd3875`, thêm `<TrackPanel />` ở dòng 639 trong tab
  Video cho clip video, kèm comment trích "Đợt 269" + lỗi O8-268 S2; mount ở tab
  Animation (dòng ~1029) giữ nguyên. Cả hai mount đều tab-gated nên chỉ một mount
  tại một thời điểm (không duplicate).
- P1-269 verify: O8 attempt 1 (03:10:30Z, source y nguyên trước sửa class):
  **S2 PASSED** (`{"maskPanel":true,"trackPanel":true}`) — nguyên nhân 1 đã đúng.

### §1.2 Nguyên nhân 2 — xung đột class `.mask-panel` (P1-269 tìm ra + sửa)

- `MotionPanel.tsx` và `EnhancePanel.tsx` đều render `<div className="mask-panel">`
  làm root (4 chỗ mỗi file, mọi nhánh return). Ở tab Video, MotionPanel mount
  TRƯỚC MaskPanel → `document.querySelector(".mask-panel")` trả về div của
  MotionPanel. Giải thích đúng từng dòng S3-268: trong div MotionPanel không có
  nút "Bật mask" → "không đo được rect"; `SET_SHAPE_FN` tìm thấy `<select>`
  interpolation của MotionPanel → `shape=true` (bất thường đã giải thích);
  `SET_RANGE_FN` không thấy span "Tâm ngang/Rộng/Cao" (MaskPanel thật ở nhánh
  chưa-bật-mask chưa có `.field` span). Script 59p8 enhance-presets thậm chí
  phụ thuộc vào xung đột này (`.closest(".mask-panel")`).
- **Sửa 03:14:56Z, bởi P1-269:** root MotionPanel → `motion-panel` (4×),
  root EnhancePanel → `enhance-panel` (4×), mỗi file kèm comment trích
  F-268-T8-4; `scripts/clicktest-59p8-enhance-presets.mjs` 5×
  `.closest(".mask-panel")` → `.closest(".enhance-panel")` + cập nhật comment.
  An toàn vì: không có rule CSS root `.mask-panel {` nào (mask.css chỉ có
  `.mask-panel.mask-check` + `.mask-preview*`, chỉ MaskPanel thật dùng); không
  có unit test nào assert class đó trên 2 panel; script enhance-preview pipe
  không query `.mask-panel`.
- md5 SAU sửa: MotionPanel `88149cb7e18f6f4e06ef22c1241d2372`,
  EnhancePanel `025123ffbacaace63bbcd20380f3a01b`
  (file ở `components/enhance/EnhancePanel.tsx`),
  59p8 script `11b3b3ca51d290c728c2b144e0129145`.
  **md5 TRƯỚC sửa không được ghi lại** (thiếu sót ghi chép — chỉ có md5 sau sửa
  + giờ sửa làm bằng chứng). `TrackPanel.tsx` không đổi từ 2026-11-11
  (md5 `b7219ddc…`).

### §1.3 Verify bằng O8 thật (webkit, vite dev, display :188)

- Attempt 1 — 03:10:30Z, source trước sửa class: **9/12 pass, 3 fail, exit=1**.
  S2 PASSED (TrackPanel hiện); S3 vẫn FAIL đúng như đợt 268 (không bấm được
  "Bật mask", không đặt được hình học mask); S7 setup clip B FAIL (mask=null,
  trackN=13 — track gắn được, mask không bật). Report:
  `o8w-clicktest-report-2026-12-10T03-10-30-bb895581-attempt1-pid14670.json`.
- Attempt 2 — 03:17:28Z, source sau sửa class: **21/21 PASS, 0 fail, exit=0.**
  S2 MaskPanel+TrackPanel; S3 bấm "Bật mask" (mask mặc định
  `{"shape":"rect","x":0.5,"y":0.5,"w":1,"h":1,"feather":0}`) + đặt hình học
  qua UI (ellipse 0.35/0.5/0.3/0.3); S4 mask tĩnh đúng vị trí 2 thời điểm;
  S5 gắn quỹ đạo 13 điểm, mask bám track (Δx=0,194 đúng kỳ vọng; cả lúc đang
  phát); S6 gợi ý O5 đủ 4 nhánh (b1/b2a/b2b/b3/b4); S7 bóng nằm giữa mask 2 thời
  điểm; E0 không lỗi JS/pageerror/crash. Report:
  `o8w-clicktest-report-2026-12-10T03-17-28-bb895581-attempt2-pid17960.json`
  (+ `o8w-clicktest-report.json` cùng nội dung). Ảnh chụp S3/S5 trong `o8-verify/`.
- **Caveat chồng chéo:** cả 2 attempt chạy trong lúc DECODE-269 đang measuring
  (marker từ 02:54Z tới GO 03:30:36Z) — vite-dev, không ghi repo, không chạm
  dist; nhưng máy không yên tuyệt đối trong lúc verify. Ghi rõ để T8/T56 đối
  chiếu khi chạy lại.
- **Nhờ T8/T56:** chạy lại O8 đầy đủ trên source/bundle hiện tại (bundle tham
  chiếu `index-DSS_eF7i.js`, §7.3). O8-269 của T8/T56 là phán quyết cuối —
  verify của P1 chỉ là bằng chứng sửa gốc đã đúng.

## §2. H1 arm K — thiết kế, bench (b) không khả thi, cài đặt

### §2.1 Bench (b) full-res: KHÔNG KHẢ THI (bench-k269.mjs)

- Bench: `estimateTranslation` thật trên frame shaky720, gap 7 frame,
  t=1,0/1,2333, bundle bằng esbuild, chạy Node
  (`hidden_files/round269-p1/bench-k269.mjs`, gray fixture cùng thư mục).
- Kết quả mỗi lần ước lượng: **128×72 ≈ 8 ms; 640×360 ≈ 1.350 ms;
  1280×720 ≈ 18.000 ms**. Chi phí tăng ~s⁴; cửa sổ probe là 2560×1440 nên
  dw/dh live còn lớn hơn. Với timeout CDP 15 s + settle 120 s + deadline
  freeze, vòng live không chịu nổi full-res.
- Bất thường phụ: cùng cặp frame, dx/dy theo độ phân giải là −1/−3/−6 (x)
  — không theo đúng tỉ lệ ×5/×10 kỳ vọng. Ghi nhận, chưa điều tra (ngoài
  phạm vi K-269).
- **Quyết định đợt 269: K = (c)-only** — nền J (NO_DELAY=true + STRIDE1=true)
  + MIN_TRACKED 5 → 8, FULLRES=false. KHÔNG chạy thử live full-res (bench là
  bằng chứng đủ; chạy live chỉ đốt đợt). Mọi số K dưới đây đều là (c)-only;
  đừng đọc thành "full-res đã thử".

### §2.2 Cài đặt (source đổi trong đợt — 2 file + test)

- `apps/web/src/lib/stabilizePreview.ts`: sửa **03:00:09Z**,
  md5 `0592855a…` → `fd553a32…`. Thêm cờ `STABILIZE_FULLRES_K = false` +
  helper `stabilizeEstimateSize(dw,dh)`, `stabilizeEstimateMaxShift(estW)`,
  `stabilizeEstimateBlock(estW,estH)`; `blockSad`/`estimateTranslation` nhận
  thêm blockW/blockH tùy chọn (mặc định = hành vi cũ); `stabilizeShiftScale`
  nhận estimateW tùy chọn; `stabilizeShiftZoomFor` nhận estimateW/estimateH
  tùy chọn.
- `apps/web/src/preview.tsx`: sửa **03:01:30Z**, md5 `6b1aec47…` →
  `fde1482c…`. `estimateStabilizeCorrection` tính estW/estH từ helper và dùng
  cho scratch canvas/drawImage/getImageData/luma/search/shift-zoom; nhánh
  delay `stabilizeShiftZoomFor` (~dòng 5768) cũng dùng kích thước estimate
  hiệu dụng (nếu không, shift hiển thị sẽ lớn gấp 10× khi K bật).
- Test mới `apps/web/src/lib/stabilizePreview269P1.test.ts`: **6/6 PASS**
  (cờ mặc định; helper trả giá trị B khi cờ tắt; estimateTranslation khôi
  phục (3,−2) ở 128×72 và (15,−10) ở 640×360 với param đã scale; nhất quán
  tỉ lệ shift-zoom B vs K = 50 px cả hai; frame K quá nhỏ → null). tsc pass
  (sau khi gỡ import thừa khỏi file test).
- **Khôi phục baseline 03:59:01Z:** mọi cờ arm về false (MODE=frame, STRIDE=2,
  CENTER/GAUSSIAN/WINDOW_H/NO_DELAY/STRIDE1/FULLRES=false). md5
  stabilizePreview.ts sau khôi phục = `fd553a32…` (không đổi — các lần flip
  cờ triệt tiêu nhau). preview.tsx `fde1482c…` không đổi.

## §3. Đo arm K + đối chứng B — 2 rep mỗi arm (protocol giữ nguyên)

Chạy bằng `run269.sh` (đã sửa: case K, flip + verify `STABILIZE_FULLRES_K`,
truyền `P1_269_FULLRES`/`P1_269_MIN_TRACKED` cho probe; xem §8). Thứ tự:
B1 → K1 → B2 → K2. Gate DECODE GO 03:30:36Z; không có marker W1 trong đợt.
Mỗi run: gate-check → flip consts → verify consts → vite build ra
`/tmp/dist269-run$RUN-rep$REP` → gate re-check → probe main → probe seek
(bỏ qua nếu main fail; merge main-only) → merge → compare → exp-traj →
đổi tên run dir → compare-seek → xóa chrome-userdata.

### §3.1 B rep1 — `headed-parity-runB-retry1`, 03:30:45–03:35:12Z, main 17/17 + seek 9/9 (run ĐẦY ĐỦ)

- stab10: t1 25,26 / t2 19,39 / t3 12,20 → **mean 18,95**. stab15 18,20;
  stab21 16,01; stab9v 17,72; bal 18,70; none 3,80. static720/stab10 **4,20**.
- FPS: off **20,07 SẠCH**, stab10 20,32, bal 12,43 → **stab/off 1,01×**.
- Validity 23/23, toàn bộ attempt-1. LoadAvg mở đầu 1,88/2,57/2,59;
  trước FPS 5,16/3,37/2,87.

### §3.2 K rep1 — `headed-parity-runK-retry1`, 03:36:58–03:41:33Z, main 16/17, seek BỊ BỎ QUA (main fail → merge main-only)

- stab10: t1 13,58 / t2 19,70 / t3 15,11 → **mean 16,13**. stab15 19,65;
  stab21 18,72; stab9v 18,17; bal 17,26 (chỉ bal-t2/t3 — bal-t1 INVALID nên
  không có MAE); none 4,23. static720/stab10 **4,38**.
- **1 FAIL duy nhất: `shaky720/bal@1-t1` FAIL-INVALID** — valid=false sau 3
  attempt, tracked=6, trajN=6, shift=(−4,0; 1,6), zoomA=1,020 — gate
  MIN_TRACKED=8 không đạt. Đây là chi phí validity thật của (c): cùng slot
  này ở B (gate 5) luôn valid. Vì main exit=1, probe seek bị bỏ qua theo
  protocol → không có số seek/interlaced/comb cho K rep1 (các ô "?" trong
  means §4 — không phải lỗi đọc file).
- FPS: off 6,64 SAP → LOẠI khỏi tỉ lệ sạch (stab/off 0,73× không tính).
- Validity 14/15 (invalid: shaky720/bal-t1); attemptsHistogram {'1': 14,
  '3': 1}. LoadAvg mở đầu 0,93/2,91/2,97; trước FPS 4,34/2,94/2,94.

### §3.3 B rep2 — `headed-parity-runB`, 03:45:10–03:51:25Z, main 17/17 + seek 9/9 (run ĐẦY ĐỦ)

- stab10: t1 18,92 / t2 18,33 / t3 18,74 → **mean 18,66**. stab15 22,42;
  stab21 18,55; stab9v 19,88; bal 21,94; none 20,69 (none là hàm bậc thang
  của khung lấy mẫu — xem chú thích means; không phải nhiễu pipeline).
  static720/stab10 **4,20** (giống hệt rep1).
- FPS: off 7,63 SAP → LOẠI. Validity 23/23. LoadAvg mở đầu 1,30/3,49/3,42;
  trước FPS 0,52/2,57/3,09.
- Seek comb720/deint-d05: seek1 6,05 / seek2 6,33 / seek3 6,55 — giống hệt B1.

### §3.4 K rep2 — `headed-parity-runK`, 03:51:42–03:57:22Z, main 17/17 + seek 9/9 (run ĐẦY ĐỦ)

- stab10: t1 18,81 / t2 19,92 / t3 13,00 → **mean 17,24**. stab15 17,73;
  stab21 19,68; stab9v 18,22; bal 16,46; none 4,23. static720/stab10 **4,38**
  (giống hệt rep1).
- FPS: off 8,24 SAP → LOẠI. Validity 23/23. LoadAvg mở đầu 4,91/5,10/4,09;
  trước FPS 4,00/4,92/4,12.
- Seek comb720/deint-d05: seek1 6,05 / seek2 6,33 / seek3 6,55 — giống hệt B.

### §3.5 Ghi chú về run dir

- rep1 chạy sạch ngay lần đầu → dir giữ tên gốc, sau đó run rep2 đổi tên
  thành `-retry1` (logic giữ run cũ của run269.sh). means/skip/reseed đợt này
  đọc rep1 qua `-retry1` nếu tồn tại, ngược lại qua tên gốc (đã sửa — xem §8).

## §4. Pooled A–K (means-269-p1.py, đọc compare JSON các đợt 261–266 + 268 + 269)

| arm | stab10 pooled | sd | khoảng | n | stab9v | bal | none |
|-----|--------------|----|--------|---|--------|-----|------|
| A time-33 | 20,8142 | 1,18 | 19,56–21,90 | 3 | 18,14 | 16,10 | 2,32 |
| B frame-2 | 18,5748 | 3,24 | 12,20–25,26 | 18 | 18,68 | 19,26 | 6,27 |
| C off | 20,7572 | 1,41 | 18,67–23,01 | 6 | 20,16 | 18,72 | 2,10 |
| D frame-1 | 20,5541 | 3,66 | 15,99–24,97 | 6 | 20,72 | 19,02 | 7,60 |
| E frame-3 | 20,2561 | 1,43 | 17,87–21,61 | 6 | 19,45 | 19,28 | 2,44 |
| F frame-2-center | 19,0596 | 2,95 | 14,87–23,96 | 6 | 19,21 | 16,03 | 12,58 |
| G frame-2-gauss-center | 17,9915 | 2,30 | 16,09–21,40 | 6 | 17,46 | 17,58 | 11,35 |
| H frame-2-W5 | 19,9425 | 4,47 | 15,24–28,38 | 6 | 20,29 | 19,50 | 8,54 |
| I frame-2-no-delay | 19,6458 | 1,17 | 18,72–21,84 | 6 | 19,14 | 17,34 | 7,44 |
| J frame-2-no-delay-stride1 | 16,9342 | 1,30 | 14,66–18,42 | 6 | 17,88 | 18,19 | 4,18 |
| **K J+MIN_TRACKED 8 (c-only)** | **16,6881** | **3,16** | **13,00–19,92** | **6** | **18,19** | **16,78** | **4,23** |

- Chênh lệch stab10: **K−B = −1,89** (16,69 − 18,57); **K−J = −0,25**
  (16,69 − 16,93); K−I = −2,96. Chênh lệch stab9v: K−B = −0,49; **K−J =
  +0,31 (K tệ hơn J)**; K−I = −0,95.
- Arm tốt nhất stab10: **K = 16,69**; arm tốt nhất stab9v: G = 17,46.
  Mục tiêu stab10 ≤ 15: **mọi arm KHÔNG ĐẠT** — K cách bar 1,69; J cách 1,93.
- Độ lặp lại rep (stab10 từng rep): K rep1 16,13 / rep2 17,24, lệch max 1,11
  (J: 0,14; B: max 2,95 trên 6 rep). K sd 3,16 lớn hơn J sd 1,30 — K ít ổn
  định hơn J dù mean thấp hơn.
- **H1 VẪN MỞ.** K là arm tốt nhất về stab10 nhưng: (i) chưa đạt bar;
  (ii) stab9v tệ hơn J; (iii) gate 8 làm INVALID snapshot (K rep1 bal-t1).
  Không có cơ sở duyệt K làm đáp án H1. Hướng tiếp theo do parent/T1 quyết
  (K kết hợp gì, hay arm mới) — P1 không tự đề xuất arm L trong đợt này.

## §5. FPS — đo lại khi máy yên: ĐỢT ĐẠT (1 clean run 1,01×), POOLED VẪN DƯỚI 1,00×

### §5.1 Từng run (off ≥ 18 paints/s = sạch, loại SAP)

| run | off | stab10 | bal | stab/off | kết luận |
|-----|-----|--------|-----|----------|----------|
| B1 | 20,07 | 20,32 | 12,43 | **1,01×** | **SẠCH — tính** |
| B2 | 7,63 | 7,34 | 2,96 | 0,96× | SAP — loại |
| K1 | 6,64 | 4,85 | 3,01 | 0,73× | SAP — loại |
| K2 | 8,24 | 6,84 | 1,52 | 0,83× | SAP — loại |

- B1 là clean run đầu tiên kể từ 261-B rep3 (off 26,70, tỉ lệ 0,85×).
  rfMean stab B1 = 13,18 ms (trackCalls 53, skippedDelta 33, rfN 87) —
  skippedDelta 33 cao bất thường so với B2/K (0); ghi nhận, chưa giải thích.
- K1/K2 off thấp (6,64/8,24) dù loadAvg trước FPS không cao nhất đợt
  (K2: 4,00/4,92/4,12) — FPS vẫn load-sensitive và biến động lớn giữa các
  run cùng ngày; 1 clean run không đủ kết luận FPS đã sửa.

### §5.2 Pooled FPS 261–269 (means-269-p1.py, chỉ tỉ lệ SẠCH)

- **Đợt 269: 1 run sạch, mean tỉ lệ stab/off = 1,01 (ĐẠT ≥ 1,00×).**
- **Tổng 261–269: 2 run sạch, mean = 0,93×** ((0,85 + 1,01)/2 — 261-B rep3
  0,85× + 269-B rep1 1,01×). Pooled vẫn dưới 1,00×; đừng đọc "đợt đạt"
  thành "FPS đã đạt" — cần thêm clean run.
- Mọi run khác 261–269 đều SAP (off 1,88–15,43) và bị loại theo quy tắc đứng.

## §6. Validity / settle / reseed / est_err

### §6.1 Validity + skip (skip-269-p1.py, đã sửa J→K — xem §9)

- B1: 23/23 valid, toàn bộ attempt-1. B2: 23/23 valid (attempt-1: 22,
  attempt-2: 1). K2: 23/23 valid (attempt-1: 22, attempt-2: 1).
- K1: 15 total (main-only), 14 valid, **1 invalid: shaky720/bal-t1**
  (attemptsHistogram {'1': 14, '3': 1} — bal-t1 thử 3 lần vẫn tracked=6 < 8).
- Snapshot phase skipDelta: B1 nStabBal skipDeltaStabBal chưa ghi chi tiết
  trong log tóm tắt (xem skip269.log); K2: nPlayed=16, skipDeltaPlayed=4,
  skipDeltaStabBal=4, trackDeltaStabBal=404. FPS window: B1 stab10
  skippedDelta=33 (xem §5.1); B2/K1/K2 stab10 skippedDelta=0.

### §6.2 Reseed scan (reseed-scan269.py, đã sửa J→K + gate theo minTracked từng run)

- B1: 16 played, trajReseeds n>0: không có; drops 18, **GIỮA LUỒT PHÁT: 0**,
  BIÊN playId: 18. tailFull bước lùi CÙNG playId: **0**.
- B2: 16 played, drops 33, GIỮA LUỒT PHÁT: 0, BIÊN: 33. tailFull: 0.
- K1: 15 played, drops 36, GIỮA LUỒT PHÁT: 0, BIÊN: 36. tailFull: 0.
- K2: 16 played, drops 17, GIỮA LUỒT PHÁT: 0, BIÊN: 17. tailFull: 0.
- **Kết luận: không có reseed giữa lượt phát, không có bước lùi trong dung
  sai ở đợt 269** (mọi drop đều là biên clip/play mới — hành vi bình thường).

### §6.3 raw-wait settle (means-269-p1.py, attempt được chọn theo gate từng run)

- B1: exact=2 stable=14, rawCt==targetT 2/16, overshoot mean 0,135.
- B2: exact=1 stable=15, 1/16, overshoot 0,167.
- K1: exact=2 stable=13 (15 played), 2/15, overshoot 0,180.
- K2: exact=6 stable=10, 6/16, overshoot 0,094.

### §6.4 est_err (exp-traj269.py — CHẠY LẠI SAU KHI KHÔI PHỤC tmp-data, xem §9)

- est_err(used) mean-of-means: B1 **0,534** (max mean 0,82, n=14);
  K1 **0,846** (max 1,696, n=13); B2 **0,680** (max 1,614, n=14);
  K2 **0,659** (max 1,134, n=14). GT cross-check .trf vs GT: dx=0,00 / dy=0,00
  cả 720p và 1080p. static720/stab10 SKIP (không có GT cho fixture static).
- K1 cao hơn hẳn (0,846) — trùng với rep có snapshot INVALID; K2 (0,659)
  ngang B. Chưa kết luận est_err của K tệ hơn — cần thêm rep.

## §7. Static/seek qua biên v4 — số đo cho T1-269 (T1 là owner điều tra)

- **static720/stab10 — HỒI QUY ỔN ĐỊNH, XÁC ĐỊNH:**
  269: B=4,20 / K=4,38 ở CẢ 2 rep (spread B–K 0,18 mỗi rep).
  268: B=4,20 / J=4,38 ở cả 2 rep (spread 0,18). Frozen 261–265: 2,29.
  → Giá trị không đổi tuyệt đối giữa 268 và 269, không đổi giữa rep1/rep2,
  chỉ khác theo arm (B 4,20 vs J/K 4,38). Đây là **dịch chuyển hệ thống của
  tầng đo qua biên v4**, không phải nhiễu lấy mẫu.
- **Seek comb720/deint-d05 — XÁC ĐỊNH TUYỆT ĐỐI:** seek1 6,05 / seek2 6,33 /
  seek3 6,55 — giống hệt ở B rep1, B rep2, K rep2 (K rep1 không có seek).
  Frozen 261–266: 6,00 (slot comb720/deint-d05 chính). interlaced720/deint0:
  2,67 ở 268+269 (frozen 2,40). noisy720/d05: 5,67 (B cả 2 rep; K rep2 5,67).
- **shaky720/none:** B1 3,80 / K1 4,23 / B2 20,69 / K2 4,23 — spread lớn
  (rep2 spread 16,45) nhưng theo quy tắc đứng, 'none' là hàm bậc thang của
  khung lấy mẫu, KHÔNG phải nhiễu pipeline; chỉ các slot xác định (static/
  noisy/deint/comb/seek) mới dùng làm chứng.
- P1 không phán nguyên nhân hồi quy (T1-269 owner). Số đo trên là toàn bộ
  đóng góp của P1 cho điều tra này + build/bundle info ở §8.

## §8. DECODE + W1 + reboot + dist — timeline đợt 269

### §8.1 Reboot — ĐẦY ĐỦ (theo (p)-268: liệt kê mọi boot)

- **Boot #248** (boot lúc mở đợt): boot_id
  `be72c7f7-f8fc-4e1b-89f4-3b987929946e`, btime 1796870107 = 02:35:07Z,
  sống 02:35:07Z → 02:52:04Z (~16m57s). Trên boot này: build-verify 02:50Z
  của P1 + lần rebuild dist 02:47:17Z bởi tiến trình chưa xác minh (xem §8.3).
- **Boot #249** (boot hiện tại, vẫn chạy lúc chốt): boot_id
  `bb895581e9fb434cbca7c4625ccea1d0`, btime 1796871124 = 02:52:04Z.
  Mọi việc từ 03:00Z trở đi (sửa source arm K + class fix, bench, O8 verify,
  kit, 4 run parity, final checks) đều trên boot này. Đánh số #249 theo
  thứ tự sau #248 (reboot #68 — T5/parent xác nhận số reboot cuối).
- **Bất thường chưa ngã ngũ:** boot_id `bb895581…` cũng xuất hiện trong
  `round269-t56/replay-watch-269.sh` với chú thích là boot #245 (mở 19:26:23Z
  09/12/2026, btime 1796871124). Chú thích đó SAI về ngày theo epoch
  (`date -d @1796871124` = 2026-12-10T02:52:04Z, không phải 19:26:23Z
  09/12). Khả năng: T56 chép nhầm btime hiện tại vào chú thích boot cũ, hoặc
  boot_id tái sử dụng qua snapshot VM. P1 ghi nhận mâu thuẫn, KHÔNG dùng làm
  bằng chứng định danh; số #249 là suy luận thứ tự, cần T5 đối chiếu.

### §8.2 Cửa DECODE-269 + W1

- DECODE-269 measuring từ 02:54Z (marker ở cả `hidden_files/` và `repo-1/`);
  **GO 03:30:36Z** (waiter P1 debounce 60 s — marker vắng 60 s liên tục).
  Mọi run parity bắt đầu sau GO. Không thấy marker W1-ACTIVE trong cả đợt;
  gate269.sh pass ở đầu mỗi run.
- O8 verify attempt 1+2 (03:10–03:18Z) chạy TRONG lúc DECODE measuring —
  xem caveat §1.3.

### §8.3 Dist / bundle — timeline + tác nhân

- Bundle lúc mở đợt (theo brief): `index-QY2RDq0S.js`, 1.859.263 B,
  md5 `7e086c23…` — **ĐÃ LỖI THỜI** khi đợt mở.
- Dist thực tế lúc mở: `index-a5iXP8B5.js`, **1.861.463 B**,
  md5 `7e02af2ef8c601a2cc8308550f1ce9f9`, mtime 01:54:25Z — build từ source
  ĐÃ CÓ sửa TrackPanel (01:53:54Z), CHƯA CÓ sửa class `.mask-panel`.
- Build-verify của P1 **02:50Z** (vite build ra `/tmp/dist269-base-verify`,
  30,27 s): byte-identical `index-a5iXP8B5.js` (cùng tên/size/md5) — build
  xác định (deterministic); dist build đúng từ source hiện tại lúc đó.
- **Rebuild dist ~02:47:17Z bởi tiến trình CHƯA XÁC MINH** (không phải P1 —
  build của P1 dùng outDir /tmp); nội dung không đổi (md5 vẫn khớp).
  Cùng lúc xuất hiện file harness `__c5-headed-47c5-*` trong dist/ (02:47:10Z).
- Các run B/K build ra `/tmp/dist269-run$RUN-rep$REP` và KHÔNG copy vào
  dist/ (dist giữ nguyên a5iXP8B5 suốt các run).
- **Cập nhật dist bởi P1 04:03:12Z** (gate CLEAR, không marker DECODE/W1):
  build final-verify baseline-flags 04:01Z (82,8 s, exit=0) →
  `index-DSS_eF7i.js`, **1.861.653 B**, md5
  `2fd52e1706bd350bf65c1642c08ed715`, + `index-BecjykzA.css`; index.html
  đã trỏ bundle mới (đã verify bằng grep + md5 sau copy). Đây là bundle
  tham chiếu của đợt (cả 2 sửa TrackPanel + code arm K, cờ baseline).
  File harness `__c5-headed-47c5-*` trong dist/ giữ nguyên, không đụng tới.

### §8.4 Sửa source trước đợt (chưa xác minh tác giả)

- 01:50:56–01:53:54Z 10/12/2026 (trước khi đợt mở, không log entry):
  `phase1-layout.css`, `phase1-inspector.css`, `phase1-timeline.css`,
  `i18n/index.ts`, `NestedClipPanel.tsx`, `Timeline.tsx`, `Inspector.tsx`.
  Chỉ `Inspector.tsx` (01:53:54Z) liên quan F-268-T8-4 (§1.1). Tác giả và
  mục đích các sửa còn lại ngoài phạm vi P1 — ghi nhận để T10/T1 đối chiếu.

## §9. Kit, kiểm chứng cuối, bàn giao

### §9.1 Kit `hidden_files/round269-p1/` — thay đổi trong đợt

- Copy từ round268-p1; xóa dir run 268 + log 268; đổi tên 268→269 + sed nội
  dung (đã verify không còn "268" trong script kit).
- `run269.sh`: thêm case K (MODE=frame, STRIDE=2, NO_DELAY=true,
  STRIDE1=true, FULLRES=false, MIN_TRACKED=8), B MIN_TRACKED=5; flip +
  verify `STABILIZE_FULLRES_K`; truyền `P1_269_FULLRES`/`P1_269_MIN_TRACKED`
  cho probe; mapping compare-seek K → `compare-269-p1-seek-runK.mjs`.
- `probe-269-p1-parity.mjs`: `MIN_TRACKED` từ env (K=8, B=5 — gate validity
  thật trong probe); `FULLRES` từ env; manifest thêm `fullres`/`minTracked`.
  (Lưu ý: `fullres` bị `merge-269-p1.mjs` làm rơi khỏi JSON gộp ở B1/K1 —
  đã sửa merge, B2/K2 đã có `fullres: false`. B1/K1 đối chiếu bằng log run
  `fullres=false`.)
- `means-269-p1.py`: khôi phục RUNS 268 (B/J) bị sed đổi nhầm thành 269;
  thêm RUNS 269 (B/K); ARMS thêm K; `run_dir` đọc `-retry1` nếu tồn tại
  ngược lại tên gốc; `settle_stats` dùng `minTracked` từng run (K=8).
- `skip-269-p1.py` / `reseed-scan269.py`: RUNS J→K (lỗi sed sót — ban đầu
  chạy fail `FileNotFoundError headed-parity-runJ-retry1`, đã sửa + chạy lại
  exit=0); reseed `chosen()` dùng gate minTracked từng run.
- `compare-269-p1-seek-runK.mjs`: tạo từ bản runJ (runJ→runK).
- `wait-decode269b.sh` / `wait-w1-269.sh`: timeout sửa sang 05:30Z/05:35Z
  ngày 10/12.
- **Lỗi cleanup của P1:** lúc dọn kit đã xóa `tmp-data/` (tưởng là dir run
  268) — trong đó có GT cho exp-traj (`gt-offsets-*.json`, `shaky*.trf`)
  → exp-traj fail cả 4 run trong lúc chạy. Đã khôi phục toàn bộ từ
  `round268-p1/tmp-data/` + chạy lại exp-traj 4/4 exit=0 (§6.4).
  Bài học: `tmp-data/` là dữ liệu GT dùng chung, không phải dir run theo đợt.

### §9.2 Kiểm chứng cuối (source baseline đã khôi phục, 03:59:01Z)

- `run-tests269.sh`: **FAIL=0, TOTAL-OK-LINES 232** — suite
  stabilizePreview 245–266 + 269 (test 269: 6/6 PASS).
- `npx tsc --noEmit`: **exit=0**.
- Vite build final-verify 04:01Z: **exit=0, 82,8 s** → bundle
  `index-DSS_eF7i.js` (xem §8.3).
- Cờ arm cuối cùng: MODE=frame, STRIDE=2, mọi cờ smoothing/delay/stride1/
  fullres = false (đã verify bằng grep §2.2).

### §9.3 Bàn giao

- **T8/T56:** chạy lại O8 đầy đủ trên source/bundle hiện tại (bundle tham
  chiếu DSS_eF7i; O8 chạy vite dev từ source). Verify của P1 là 21/21
  (attempt 2, §1.3) — phán quyết O8-269 thuộc về T8/T56.
- **T1-269:** số đo static/seek ở §7 (static B 4,20/K 4,38; seek 6,05/6,33/
  6,55; interlaced 2,67; noisy 5,67) + bundle/build info §8.3/§8.4.
- **T10:** push #12 merge gồm 264+265+266+268+269. File stage đợt này: LIMITS
  này + source đã đổi (stabilizePreview.ts, preview.tsx, MotionPanel.tsx,
  EnhancePanel.tsx, Inspector.tsx (trước đợt), 59p8 script, test 269).
  Chú ý: dist/ đã được P1 cập nhật tay 04:03:12Z (không phải qua run build).
- **H1:** vẫn mở. K (c)-only tốt nhất về stab10 (16,6881) nhưng chưa đạt bar,
  stab9v tệ hơn J, gate 8 tốn validity. (b) full-res đã bench-chứng-minh
  không khả thi — không đề xuất chạy lại (b) ở dạng hiện tại.
