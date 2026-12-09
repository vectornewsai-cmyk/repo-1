# PHASE9_ROUND244_P1_LIMITS.md — Đợt 244, luồng P1 (sản phẩm — Editing Core: enhance lên preview)

**Đợt 244 mở 11:35:51Z 06/12/2026 (18:35:51 +07), hạn cứng 14:35:51Z. P1-244.**
**Repo `~/workspace/repo-1`. Không push GitHub. Không release/tag. Không code giả/mock.**

## §0. Kết luận trước (đọc 30 giây)

**Tiền đề brief đã cũ — enhance ĐÃ có trên preview từ các đợt 60–206 (chủ yếu P2).**
Đợt này KHÔNG implement thêm enhance nào lên preview (không còn gì để implement ở
mức này) mà làm 3 việc thật: **(1)** sửa text panel cho đúng sự thật (bob + cổng
`drawScaleY >= 0.9`); **(2)** đo parity preview↔render THẬT lần đầu cho enhance
(13 variant render thật + 14 snapshot preview thật, frame @2.0s); **(3)** chạy lại
click-test enhance-preview (8/8) + hồi quy (tsc 0 lỗi, build pass, 34 file test
xanh). Hai nợ đo lường còn lại của GAP E3 nay ĐÃ ĐO: preset-combo render MP4
(bal/strong) và enhance ở 1080p.

**Parity (BT.709, xem §3):** denoise preview ≈ render (MAE 4.5–6.4, sàn pipeline
4.9); deinterlace bob ≈ yadif (MAE 2.4–5.9, sàn 1.4–4.7); **stabilize preview
KHÁC render (MAE 11.4–19.7)** — preview chỉ zoom, render vidstab thật (nợ đã
biết, ghi rõ ở §8). Preview ở trạng thái pause là **xác định tuyệt đối**
(D1 repeat MAE 0).

## §1. Sửa text panel EnhancePanel (đã làm xong, 5 chỗ)

Text cũ nói "khử răng cưa là bob giữ 1 field" mà không nói điều kiện — sai ở cửa
sổ nhỏ. Text mới (trung thực về bob + cổng `drawScaleY >= 0.9`):

- VI: "Bản xem trước chỉ là xấp xỉ — khử nhiễu là mờ nhẹ, chống rung là
  crop/scale gợi ý, khử răng cưa là bob giữ 1 field (chỉ hiện khi xem gần
  full-res, mềm hơn yadif); bản render mới chính xác."
- EN: "Preview is only an approximation — denoise is a light blur, stabilize
  is a suggested crop/scale, deinterlace is bob keeping one field (only near
  full-res, softer than yadif); the render is exact."

Đổi tại: `apps/web/src/i18n/vi.json:1981`
(md5 `66f34076653ed0641720fb95a3ca6acc`),
`apps/web/src/i18n/en.json:1981` (md5 `89e1880089b05be51c37d8f1488adce4`),
`apps/web/src/components/enhance/EnhancePanel.tsx` fallback + comment đầu file
(md5 `410813cf6b8196095afae179cb9be242`),
`apps/web/src/components/enhance/enhancePreview60Q1.test.ts` EXPECTED_VI/EN +
assertion sau merge (md5 `ef14033c182abb81770e9faa30351141`),
`hidden_files/round60-q1-fragment.json` (goals-side, không thuộc batch repo-1).
Grep còn 1 hit text cũ duy nhất: comment giải thích trong EnhancePanel.tsx
(cố ý giữ).

**Kiểm chứng cổng `>= 0.9` bằng 2 cửa sổ thật:** ở 1440×900, S ≈ 0.69 →
`deinterlaceTap=false`, pixel E→F mean 0 (click-test B5); ở 2560×1440,
drawScaleY ≈ 1.51 → `deinterlaceTap=true`, `deintBobField=0` (top field),
`deintVerticalBlend=0.8` khi σ̂ ≥ 2.7 (comb σ̂=6.94), `=0` khi σ̂ thấp
(interlaced σ̂=1.22).

## §2. Phương pháp đo parity (đo thật, không mock)

- **Fixture** (`hidden_files/round244-p1/media/`, sinh bằng ffmpeg 8.1.2,
  không đưa vào batch): `noisy720.mp4`, `flatnoisy720.mp4`, `interlaced720.mp4`,
  `comb720.mp4` (1280×720, 30fps, 5s, testsrc2 + noise alls=15 / tinterlace),
  `noisy1080.mp4` (1920×1080, 30fps, 5s). ffprobe-verified.
- **Render** (`round244-p1/render-244-p1.mjs`, qua `server/render render.js`,
  veryfast/crf23, `--media-dir media/`): 13 variant — noisy: none, d03, d05,
  d08, d10, bal (stab10+d05), strong (stab20+d08); interlaced: none, deint0;
  comb: none, deint0+d05; noisy1080: none, d05. Mỗi render probe `start_time`
  (luật (k)-242, đều = 0) rồi trích frame @2.0s. Kết quả xem `round244-p1/out/`.
- **Preview** (`round244-p1/probe-244-p1-parity.mjs`, headed Chromium 1254,
  vite dev + Xvfb + CDP, cửa sổ 2560×1440): seed project 1280×720 30fps
  (1920×1080 cho spot 1080p), import fixture bằng `DOM.setFileInputFiles`,
  patch enhance qua store, playhead 2.0 (frame 60, warmup hqdn3d xong),
  snapshot vùng video trong canvas (lấy mẫu mỗi 2px, 725×408 = 295.800 px).
  Hook `window.__vcutPreviewEnhance` ghi lại mỗi snapshot để kiểm cơ chế.
- **So sánh** (`round244-p1/compare-244-p1.mjs`): render PNG scale lanczos về
  đúng rect snapshot rồi sample step-2 cùng lưới; tính MAE/RMSE/max/%pixel
  lệch >8/>16. D1: snapshot lại noisy-none từ seed mới.
- **Bẫy đo đã gặp và sửa (xem diag-244-p1*.mjs):**
  - Lượt chạy probe 1: patch "none" dùng `{enhance: undefined}` — JSON bỏ key
    `undefined` → patch `{}` rỗng, enhance cũ còn nguyên → inter-none/comb-none
    nhiễm enhance cũ. Đã sửa thành `{enhance: null}` + kiểm hook khớp variant
    trước khi lưu rgb. Lượt 2: 16/16 pass, mọi snapshot sạch.
  - Sàn MAE ~11 ban đầu là **lệch mặc định decoder, không phải lỗi preview**
    (xem §3.1): fixture/render đều `color_space=unknown`; ffmpeg mặc định
    BT.601, Chromium đoán BT.709 cho HD. Decode fixture frame 60 bằng BT.709
    khớp preview MAE 2.99 (maeG 21.6 → 2.4), chứng minh xong.

## §3. Số parity (BT.709 — số đúng; frame @2.0s cả hai)

Sàn pipeline = variant `none` (re-encode + scale canvas vs lanczos + nhiễu
nguồn). Denoise/deinterlace đánh giá theo **Δ so với sàn cùng fixture**.

| variant | MAE | RMSE | max | px>8% | px>16% | Δ vs sàn |
|---|---|---|---|---|---|---|
| noisy720/none (sàn) | 4.90 | 7.88 | 134 | 48.87 | 15.56 | — |
| noisy720/d03 | 4.54 | 7.07 | 127 | 41.26 | 10.58 | −0.36 |
| noisy720/d05 | 5.23 | 8.65 | 116 | 39.15 | 11.47 | +0.33 |
| noisy720/d08 | 6.02 | 11.50 | 157 | 35.51 | 10.35 | +1.12 |
| noisy720/d10 | 6.43 | 13.14 | 176 | 33.60 | 10.83 | +1.53 |
| noisy720/bal | 11.42 | 33.44 | 255 | 43.21 | 16.40 | +6.52 |
| noisy720/strong | 19.74 | 53.89 | 255 | 42.53 | 20.86 | +14.84 |
| interlaced720/none (sàn, nguồn sạch) | 1.44 | 3.25 | 80 | 5.33 | 2.08 | — |
| interlaced720/deint0 | 2.40 | 11.62 | 255 | 6.28 | 3.91 | +0.96 |
| comb720/none (sàn) | 4.74 | 7.57 | 85 | 47.49 | 14.32 | — |
| comb720/deint-d05 | 5.92 | 12.50 | 228 | 39.91 | 12.42 | +1.19 |
| noisy1080/none (sàn) | 4.52 | 7.31 | 91 | 44.38 | 13.16 | — |
| noisy1080/d05 | 4.76 | 7.78 | 102 | 36.55 | 8.75 | +0.24 |
| **D1 repeat preview-vs-preview** | **0** | **0** | **0** | **0** | **0** | xác định tuyệt đối |

Đọc số:

- **Denoise: preview ≈ render.** Δ chỉ +0.3 → +1.5 MAE từ 0.5 lên 1.0 (d03
  còn thấp hơn sàn — khử nhiễu làm nhỏ cả lệch resample). Hook: blur 3.0 cố
  định; alpha thực đo ở σ̂=6.80: d03 0.195, d05 0.485028, d08 0.805194,
  d10 0.970209 (warmup=1 ở frame 60).
- **Deinterlace: bob ≈ yadif.** Δ +0.96 (inter) / +1.19 (comb). RMSE 11.6–12.5
  với max 255 nhưng px>16 chỉ ~4–12% — lệch lớn tập trung ở ít pixel mép
  răng cưa, nơi yadif nội suy còn bob giữ nguyên 1 field (đúng thiết kế).
- **Stabilize: preview ≠ render (nợ đã biết).** bal +6.5, strong +14.8 MAE;
  RMSE 33–54 cho thấy lệch lớn theo vùng (vidstab dịch nội dung thật, preview
  chỉ zoom 1.023/1.026). Xem §8.
- **1080p giống 720p:** sàn 4.52, d05 +0.24 — enhance 1080p parity như 720p.
- **Sàn phụ thuộc nội dung:** nguồn sạch không nhiễu (interlaced) sàn chỉ 1.44;
  nguồn nhiễu sàn ~4.5–4.9 (nhiễu từng-pixel bị resample khác nhau giữa canvas
  và lanczos + re-encode).

### §3.1 Số naive BT.601 (để lại làm hồ sơ — KHÔNG dùng làm kết luận)

So sánh render PNG trích mặc định (601) vs preview (Chromium 709): none 11.07,
d03 10.81, d05 11.76, d08 12.86, d10 13.38, bal 18.00, strong 26.43,
inter-none 9.17, inter-deint0 10.11, comb-none 10.93, comb-deint-d05 12.43,
n1080-none 10.79, n1080-d05 11.34. Chẩn đoán: lệch kênh G (maeG 21.6 vs maeR
4.6/maeB 3.4, bias ≈ 0) — đúng chữ ký đổi ma trận 601↔709. Decode lại fixture
frame 60 bằng `in_color_matrix=bt709`: MAE vs preview 9.86 → **2.99**
(maeG 2.44). **Bài học: mọi so sánh preview↔render sau này trên nguồn
`color_space=unknown` phải trích render bằng BT.709, nếu không sàn giả ~11.**

## §4. Click-test browser thật — 8/8 PASS

`apps/web/scripts/clicktest-enhance-preview244-pipe.mjs` (chạy lại click-test
đợt 60 Q1 + thêm B6; vite dev + Chromium 1254 headed qua Xvfb :197, cửa sổ
1440×900, dev :5550, debug :9650). 12:52:20–12:52:45Z:

- **B0** setup: mẫu load 3 clip, clip `c_ee21xlu` enhance=null, hook sạch,
  pause; playhead đặt 2.0 (frame 60, warmup xong).
- **B1** denoise (click chuột thật): store `denoise:true`; hook blur 3.0,
  alpha **0.485028** (trong [0.48, 0.52] — không còn === 0.486 tuyệt đối từ
  đợt 191), applied `["denoise"]`, offscreen true; pixel A→B mean 1.1486,
  43.67% channel đổi.
- **B2** stabilize: store smoothing 10; hook zoom 1.023, applied
  `["stabilize","denoise"]`; pixel B→C mean 1.7723.
- **B3** tắt toggle xem trước: hook enabled=false, applied `[]`,
  notApproximated `["stabilize","denoise"]`; pixel A→D mean **0** — trả đúng
  khung gốc từng pixel.
- **B4** bật lại: hook blur 3.0, alpha 0.485028, zoom 1.023 (σ̂=0.818 trên
  footage mẫu sạch).
- **B5** deinterlace: store true; hook notApproximated chứa `deinterlace`,
  **`deinterlaceTap=false`** (cổng drawScaleY>=0.9 chưa mở ở 1440×900,
  S≈0.69); pixel E→F mean **0**.
- **B6** preset Cân bằng (change event thật qua select): store
  `{stabilize:{smoothing:10}, denoise:{strength:0.5}, deinterlace:true}`
  (preset giữ deinterlace cũ — đúng `applyEnhancePreset`); hook zoom 1.023,
  alpha 0.485028, applied `["stabilize","denoise"]`; pixel F→G mean **0**
  (preset trùng hiệu lực với B1+B2+B5).
- **H9** 0 lỗi trang trong cả phiên.

## §5. Hồi quy

- `tsc --noEmit` (apps/web): **0 lỗi** (exit 0).
- `vite build`: **pass** 7.16s, `dist/assets/index-DX-Ro3-k.js` 1.789 MB
  (cảnh báo chunk >500kB có từ trước).
- 34 file test qua esbuild bundle + chạy node
  (`round244-p1/run-244-p1-tests.sh`): **34/34 PASS, 0 fail** — 11 test enhance
  (59P8 21 pass, 60Q1 16, 61R2 9, 61R3 7, 62R3 10, 63R3 8, 64R2 14, 75C8 14,
  76D4 10, 77E1 11, 91P2 58), 7 test media, 8 parity harness 198–205,
  8 test preview/nested (previewEngine, 51H6 15 passed, previewLoop50F2 20
  passed, nestedPreview, nestedPreviewR3, nestedDemo 8, nestedUnify, nestUtils
  41 passed, nestedCurveG2 18).

## §6. Hiệu năng (đo trên VM này — CPU-only, --disable-gpu, 2 vCPU)

- **Render** (150 frame/variant, rất nhanh/crf23; các luồng đợt 244 khác chạy
  song song nên số chỉ mang tính tham chiếu): noisy-none 6.2fps, d03 7.0,
  d05 8.3, d08 11.4, d10 9.4, bal 4.4, strong 9.9, inter-none 46.2,
  inter-deint0 41.2, comb-none 10.0, comb-deint-d05 11.4, n1080-none 3.9,
  n1080-d05 3.9. (Khử nhiễu render NHANH hơn none vì output ít nhiễu → encode
  nhẹ hơn, không phải vì filter rẻ hơn.)
- **Preview — độ trễ vẽ 1 frame khi pause:** 720p ~0.6–1.0s/khung; 1080p
  khung đầu ~18s (lượt 2) / ~49s (lượt 1, gồm seek), khung sau ~2.3s.
  Đây là chi phí raster phần mềm trên VM, không phải chi phí enhance riêng.
- **Preview fps khi phát ở 1080p: KHÔNG ĐO ĐƯỢC ỔN ĐỊNH — không báo số.**
  Đếm `__vcutPreviewIdle.ticks` cho 2 lượt: off 1.2 / on 1.4 fps (lượt 1) vs
  off 6.05 / on 22.8 fps (lượt 2). Ticks đếm cả vòng loop chưa vẽ (early
  return) nên không phải số khung vẽ thật; độ lệch giữa 2 lượt quá lớn để
  kết luận. Nợ: cần đếm khung vẽ thật (qua `__vcutPreviewRaf` hoặc đếm
  draw) mới báo fps preview được.

## §7. Cửa đo + tự báo vi phạm (parent gán số F)

- **P3-244 DECODE smoke, marker lên 11:46:01.633Z** (driver GO ~12:21Z, cửa
  ~35 phút). 3 sự kiện ghi lọt cửa (đều tự phát hiện, KHÔNG giấu):
  1. `hidden_files/round244-p1/render-244-p1.mjs` **11:46:09.664Z** (+8.0s).
  2. Media gen 1 lần gọi: noisy720 11:46:39.972Z, flatnoisy720 11:47:05.466Z,
     interlaced720 11:47:12.242Z, comb720 11:47:38.366Z, noisy1080 11:48:39.160Z.
  3. **Repo-1:** `apps/web/scripts/clicktest-enhance-preview244-pipe.mjs`
     **11:48:37.371Z** (cp từ 60q1 — nghiêm trọng nhất, như F-243-P1-1).
  Nguyên nhân: (a) pipe bug — `bash gate244.sh | tail -1 && ...` (tail exit 0
  nên lệnh sau vẫn chạy dù gate BLOCKED), dùng 2 lần; (b) check gate 11:45:29Z
  rồi 4 lệnh write dàn trải ~40s, lệnh cuối lọt sau khi marker lên; (c)
  `watch-flag244.sh`/`run-heavy244.sh` không có quyền +x nên watcher chạy
  nền chết lặng, không có log FLAG-HIEN trong lúc gen. Đã sửa sau GO:
  không bao giờ pipe gate qua tail, `chmod +x` watcher, gate-check ngay
  trước MỖI lần ghi. **File giữ nguyên dùng tiếp** (tiền lệ F-243-P1-1/
  F-243-P1-2) — không regenerate. Chuỗi DECODE đợt 243 là 54; parent quyết
  số mới cho 3 sự kiện này.
- **T4-244 W1, marker lên 12:46:58Z, xuống ~12:50:21Z (~5 phút). KHÔNG có
  lần ghi nào của P1 trong cửa này.** Edit B5 đáp 12:46:43.178Z (15s trước
  marker); gate-check ~12:47:3x BLOCKED đúng → không chèn B6; waiter (90s
  clear liên tục) báo GO 12:51:51Z; gate-check lại CLEAR 12:52:01Z mới tiếp
  tục. Mọi lần chạy nặng sau GO đều dưới watcher, log 0 flag
  (render244, probe244b, click244, tests244, build244).
- **Boot mới:** reboot #197→#198 lúc **11:33:27Z** (~2 phút trước khi đợt mở):
  btime 1796556807, boot_id `3ac284a3-…`, `uptime -s` 2026-12-06 11:33:27.
  T01-244 khảo sát. (Reboot trước: #196→#197 08:06:39Z trong lúc T10-243 đóng.)

## §8. Giới hạn thật + nợ đứng

- **Stabilize preview chỉ là xấp xỉ zoom** (zoom 1.023/1.026 theo smoothing),
  không phải vidstab 2-pass như render → parity MAE 11.4 (bal) / 19.7 (strong).
  Không có cách zoom nào khớp vidstab khi camera rung thật; ghi rõ trong panel
  text ("crop/scale gợi ý").
- **Deinterlace preview là bob giữ 1 field** (field trên, mode 0), chỉ áp khi
  `drawScaleY >= 0.9` (cửa sổ gần full-res trở lên); ở 1440×900 trở xuống tap
  không áp và panel vẫn hiện checkbox — người dùng có thể tưởng đã bật.
  Bob mềm hơn yadif; lệch lớn chỉ ở ít pixel mép răng cưa (§3).
- **Denoise preview là blur+blend xấp xỉ**, không phải hqdn3d thật; alpha
  thích nghi theo σ̂ + warmup + motion nên không còn hằng số 0.486.
- **1080p trên VM CPU-only:** khung đầu ~18–49s, vẽ 1 khung ~2.3s — xem trước
  1080p gần như không dùng được theo thời gian thực trong môi trường này;
  máy có GPU sẽ khác (chưa đo).
- **fps preview khi phát chưa đo được** (§6) — nợ phương pháp đo.
- **Không đo:** stabilize ở 1080p (chỉ đo denoise 1080p); flatnoisy720 đã sinh
  nhưng chưa dùng (không cần sau khi chẩn đoán 601/709 xong).
- Tiền lệ đợt 243 còn nguyên: chuỗi DECODE 54 (chờ parent gán số mới cho §7);
  GAP E3 nay chỉ còn nợ stabilize-1080p + fps-preview (2 nợ đo lường trên đã
  đóng bằng số đợt này).

## §9. Batch stage (7 file — xem paths-loop/phase9-round244-p1.txt)

- `apps/web/src/i18n/vi.json` (panel text)
- `apps/web/src/i18n/en.json` (panel text)
- `apps/web/src/components/enhance/EnhancePanel.tsx` (fallback + comment)
- `apps/web/src/components/enhance/enhancePreview60Q1.test.ts` (EXPECTED mới)
- `apps/web/scripts/clicktest-enhance-preview244-pipe.mjs` (mới; md5
  `2adb62e5ced7a0276a937b661773df6a`)
- `docs/PHASE9_ROUND244_P1_LIMITS.md` (file này)
- `docs/PHASE9_ROUND244_P1_LIMITS.md.done` (0 byte)

Không có binary trong batch. Script/probe/diag/log chỉ nằm ở
`hidden_files/round244-p1/` (không stage). `dist/` build ra không stage.
