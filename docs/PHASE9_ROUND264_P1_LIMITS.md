# PHASE9_ROUND264_P1_LIMITS — P1-264 (Editing Core — stabilization / MAE, CHỦ ĐỀ CHÍNH)

Đợt 264 — đợt thứ 72 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT).
Mở đợt: 05:35:51Z 09/12/2026 (12:35:51 +07). Hạn nộp sớm ~07:35:51Z; hạn cứng 08:35:51Z.
Boot lúc mở: #236 (btime 1796793832 = 05:23:52Z, boot_id 93a78179-24fb-4e81-b172-28d6d37c8005).
Boot lúc nộp: #237 (btime 1796795384 = 05:49:44Z, boot_id 992b3191-8f8b-4345-87d9-e8898dd6fe56) — xem §6 (reboot #56 giữa đợt).

## §0. Verdict

- **ARM G BỊ BÁC BỎ.** Pooled stab10 **G = 17,9915** (sd 2,30, n=6, khoảng 16,09–21,40) so với **B = 17,4114** (sd 2,11, n=6): G tệ hơn B đúng **+0,58**, và xa bar ≤ 15. G tốt hơn F 19,0596 (−1,07) nhưng B vẫn tốt nhất. **H1 VẪN MỞ** — không arm nào ≤ 15 (tốt nhất B 17,41 pooled).
- **FPS KHÔNG ĐẠT.** Cả 2 rep G đều SẬP (off < 18 paints/s): rep1 off 5,98 / stab 4,23 / bal 1,67; rep2 off 12,36 / stab 8,18 / bal 3,47. Gộp 261–264 vẫn chỉ **1 clean run** (261-B rep3, tỉ lệ stab/off 0,85×) — **KHÔNG ĐẠT 1,00×**. Máy không lúc nào yên (xem §4).
- **GIỮ REVERT frame-2 + tracked=1 + −3 (dung sai 4), MODE cuối `frame`.** Không flip bundle vì G thua B.
- **BUNDLE CUỐI ĐÃ ĐỔI HASH TRONG ĐỢT — KHÔNG PHẢI DO P1.** `apps/web/dist/` hiện là `index-BxpVwgFl.js` (1.814.120 B, md5 `d02b0425fcdd21253de025f71e6c4e8c`, mtime 05:43:51Z); bundle cũ `index-kGV2iAMw.js` md5 `ca7c2bf1` **không còn tồn tại ở đâu trên đĩa** (find toàn `~/workspace` = 0 hit). Bundle mới chứa code G (flag mặc định false → hành vi = baseline B); build verify cuối của P1 (`/tmp/dist264-final-verify`, 07:23:58Z) **byte-identical** với dist (cùng md5) — dist = đúng source hiện tại, không lệch. P1 KHÔNG flip dist (COPY_DIST=0 cả 2 run; bundle thử nghiệm G chỉ ở `/tmp/dist264-runG-rep*`, md5 `fb3b6004…`). Tiến trình rebuild/copy dist lúc 05:43:51Z chưa rõ (cùng mẫu "copy đầu đợt" 261/262). Parent quyết giữ hay rebuild lại — xem §9(d).
- **Reboot #55** (#235→#236, 05:23:52Z) trước khi mở đợt; **reboot #56** (#236→#237, ~05:49:44Z) giữa cửa DECODE, giết waiter DECODE đầu của P1 + wipe /tmp (xem §6). Mọi đo G/FPS đều trên #237 (sau #56) — trừ code + test viết trước S1 trên #236.
- **Disk quota EDQUOT** giết lần chạy G rep1 đầu (06:11:52Z) và giết D1b của P3; P3 dọn ~11 GB (103G→93G), P1 dọn 730 thư mục `chrome-userdata` stale (~21,3 GiB) → 83G used / 68G avail (xem §6).
- **W1-264: KHÔNG xuất hiện** (waiter P1 chạy tới 08:00Z; không marker nào tới lúc nộp 07:2xZ). T4-264 chưa nộp — cửa chính xác chờ T4.
- **Kiểm cuối xanh:** tsc exit 0; tests 245–264 PASS, FAIL=0 (202 dòng ok; test 264: 15/15); vite build exit 0 (byte-identical với dist); click-test enhance-preview **8/8 PASS**.
- **CA #96 CHƯA PHÁN** (T2-264; run 4cc87e3e bị requeue lên #237). P1 không phán CA.
- Các luồng đã nộp lúc P1 nộp: T01, T1, T7 (05:40Z), T9 (07:09Z), P3 (07:20Z + .done), T2 (07:21Z + .done). Chưa nộp: P2, P4, T4, T5, T56, T8.

## §1. Arm G — giả thuyết, thiết kế, cài đặt

### §1.1 Vì sao là Gaussian
- A (time-33), B (frame-2, nhân quả, hộp đều), C (off), D (frame-1), E (frame-3) đã đo 261–262; **F (frame-2-centered, 263) bị bác bỏ**: pooled stab10 19,0596 tệ hơn B 17,4114 đúng +1,65. F chứng minh **vị trí cửa sổ (nhân quả → có tâm) KHÔNG phải gốc**.
- Khác biệt cấu trúc còn lại giữa preview và vidstabtransform mặc định (optalgo=gauss): **trọng số kernel** — preview dùng trung bình hộp đều (box), vidstab dùng Gaussian. G kiểm đúng 1 biến này: giữ nguyên W = smoothing/fps = 1/3 s, cùng estimator, stride-2, MODE frame; chỉ đổi kernel box → Gaussian, σ = W/4, cửa sổ ±W/2 = ±2σ (~95% khối lượng Gaussian giữ lại).
- Kỳ vọng: trọng số trung tâm cao hơn → ít kéo bởi outlier ở biên cửa sổ → MAE giảm về ≤ 15 hoặc tốt hơn B có ý nghĩa. **Kết quả: không đạt** (xem §2–§3).

### §1.2 Cài đặt (source đã đổi trong đợt — 3 file)
- `apps/web/src/lib/stabilizePreview.ts`:
  - `STABILIZE_GAUSSIAN_SMOOTHING = false` (mặc định; dòng 625), `STABILIZE_GAUSSIAN_SIGMA_RATIO = 4`.
  - `StabilizeTrajectory.averageRawWeightedOver()` — tích phân hình thang của raw·w và w trên polyline nội suy.
  - `smoothedGaussianCenteredAtTime()` — chuẩn hoá bằng ∫w trên đúng cửa sổ; σ ratio không hợp lệ → về 4; W ≤ 0 / lịch sử rỗng / ∫w ≤ 0 → {0, 0, frames 0}.
- `apps/web/src/preview.tsx` (nhánh delay, ~dòng 5740): nếu G bật → Gaussian có tâm + `observeCorrection` (maxCorr cho fix-zoom); else nếu CENTER bật → F; else nhân quả B. G ưu tiên hơn F.
- `apps/web/src/lib/stabilizePreview264P1.test.ts` (mới, 15 kiểm): cờ mặc định false, σ ratio 4; quỹ đạo tuyến tính Gaussian có tâm tại frame 20 ≈ 20,0 (eps 0,05); bước tại tâm ∈ (5,5; 6,0) > box 5,5; bước tại frame 16: Gaussian > 9,6 > box 9,5; bước tại frame 24: 0,5 < Gaussian < 1,0 < box 1,5; σ ratio không hợp lệ → về 4; W 0/âm/NaN → 0; lịch sử rỗng → 0; hồi quy centered/causal/observeCorrection/stride-2/stride-3/backstep 4/trạng thái cuối (MODE frame, STRIDE 2, MIN_INTERVAL_MS 33, BLUR_HALF_RES true, CENTER false, GAUSSIAN false).
  - **15/15 PASS lúc 05:41:10Z** (chạy qua esbuild bundle ra /tmp). Lưu ý: kỳ vọng bước ban đầu sai — quỹ đạo nội suy tuyến tính giữa các mẫu nên "bước" tại frame k là đoạn dốc [k−1, k]; đã sửa kỳ vọng về box 5,5/9,5/1,5 và Gaussian ≈ 5,81/9,83/0,65.
- `npx tsc --noEmit` (từ `apps/web`) **exit 0 lúc 05:44:10Z** (trước S1).

### §1.3 Kit (copy 263→264, `hidden_files/round264-p1/`)
- Copy script + `tmp-data/` (gt-offsets + .trf, 2,0M — cần thiết; bài học 263: không xoá). Đổi tên 263→264 + sed nội dung.
- Sửa: `merge-264-p1.mjs` copy `center` + `gaussian` vào JSON gộp (sửa lỗi §9(f)(1) của 263); `probe-264-p1-parity.mjs` có env `P1_264_GAUSSIAN` + trường manifest `gaussian` + dòng log; `run264.sh` có case `G)` (MODE frame, STRIDE 2, CENTER false, GAUSSIAN true), flip + verify const GAUSSIAN, truyền `P1_264_GAUSSIAN` cho probe, dùng `compare-264-p1-seek-runG.mjs` (tạo từ bản runF); `means-264-p1.py` đọc round 261/262/263/264, arm A–G (`G: frame-2-gauss-center`), RUNS thêm `("264","G",1)`, `("264","G",2)`, rep1 = quy ước `-retry1` (D/E/F/G); `run-tests264.sh` danh sách năm gồm 264, T=/tmp/round264-p1.
- 1 lệnh sed trong đợt copy lỗi (`unknown option to 's'` — `||` trong pattern const đụng delimiter `|`) — dòng `const GAUSSIAN` thiếu đã thêm lại bằng `muse.edit`, đã verify có mặt.
- Vết nhỏ: `run264.sh` thừa 1 dòng `GAUSSIAN="${GAUSSIAN:-false}"` (sau cả 2 `esac`) — vô hại.
- Script waiter: `wait-decode264b.sh` timeout sửa 05:35Z → 07:00Z; `wait-w1-264.sh` timeout sửa → 08:00Z (cả 2 đều là timeout cũ copy sang).
- **Sửa trong lúc đo (kit bug, không ảnh hưởng số đo):** `skip-264-p1.py` + `reseed-scan264.py` còn RUNS cũ `[("F",1),("F",2)]` của 263 → lỗi FileNotFound `headed-parity-runF-retry1`; đã sửa thành `[("G",1),("G",2)]` + `run_dir` nhận G rep1 → `-retry1` + ARMS thêm G (xem §5). `run-tests264.sh` còn `LOG=$HF/tests263.log` (đường dẫn cũ sang round263-p1) — kết quả vẫn đúng (18/18 PASS, 202 dòng ok), chỉ log chi tiết nằm ở `round263-p1/tests263.log`.

## §2. Đo arm G — 2 rep (protocol giữ nguyên)

Cùng estimator, stride-2, pooled stab10 n=6 (2 rep × 3 thời điểm 1,0/2,0/3,0 s), blur-half=true, tracked=1 + RESEED=4 + raw-wait settle. So sánh trực tiếp với B 17,4114. Main 17/17 pass, seek 9/9 pass cả 2 rep; merge main+seek, snaps=23 (main 15 + seek 8), cases 26/26, rgb copy 23, thiếu 0.

### §2.1 Rep1 — `headed-parity-runG-retry1`, 07:00:02–07:07:04Z, exit 0
- Gate CLEAR 07:00:02Z; consts MODE frame / STRIDE 2 / CENTER false / GAUSSIAN true; build exit 0; staging bundle `index-DD7FUU9B.js` 1.814.246 B, md5 `fb3b6004c469bee33811ebec309b1c9a`; COPY_DIST=0 (probe dùng vite dev; dist chung không động tới).
- FPS (xem §4): off 5,98 / stab10 4,23 / bal 1,67 — SẬP.
- MAE stab10: t1 16,9091 / t2 16,1404 / t3 21,4004 → **mean 18,1500**. stab15: 17,3162 / 11,6963 / 13,7278 → 14,2468. stab21: 20,4723 / 14,1183 / 19,7638 → 18,1181. bal: 19,4882 / 16,0778 / 17,4694 → 17,6785. stab6 (@2s): 18,4372. none: 2,2566. stab15-vs-stab20: 14,9565; stab21-vs-stab20: 15,5658. shaky1080/bal: 16,2974.
- Đối chứng nhiễu (khớp 263): static720/stab10 2,2926 (263: 2,29); noisy720/d05 5,2495 (5,25); noisy1080/d05 4,8134 (4,81); interlaced720/deint0 2,4000 (2,40); comb720/deint-d05 5,9985 (6,00). Seek comb @1/2/3 s: 5,7087 / 5,9985 / 6,2161.

### §2.2 Rep2 — `headed-parity-runG`, 07:08:12–07:14:44Z, exit 0
- Gate CLEAR (không marker DECODE/W1); consts như rep1; build exit 0; staging bundle `index-DD7FUU9B.js` 1.814.246 B, md5 `fb3b6004…` — **giống hệt rep1** (cùng source → build xác định). COPY_DIST=0.
- FPS (xem §4): off 12,36 / stab10 8,18 / bal 3,47 — SẬP.
- MAE stab10: t1 16,0885 / t2 17,0168 / t3 20,3935 → **mean 17,8329**. stab15: 15,0199 / 20,9898 / 20,0847 → 18,6981. stab21: 19,5155 / 15,6964 / 18,0077 → 17,7399. bal: 18,3343 / 14,9435 / 19,1452 → 17,4743. stab6 (@2s): 20,7703. none: **20,4488** (bất thường — xem §2.3). stab15-vs-stab20: 21,2562; stab21-vs-stab20: 16,5617. shaky1080/bal: xem exp-traj (§5).
- Đối chứng nhiễu (khớp 263): static720/stab10 2,2931; noisy720/d05 5,2495; noisy1080/d05 4,8134; interlaced720/deint0 2,4000; comb720/deint-d05 5,9985. Seek comb @1/2/3 s: 5,7087 / 5,9985 / 6,2161 — **byte-identical với rep1** (seek denoise/deint không qua stabilize; RGB giống hệt là đúng kỳ vọng).

### §2.3 Bất thường slot `none` rep2 (20,4488 vs rep1 2,2566)
- Cùng mẫu với F rep2 ở 263 (22,46): snapshot `none` (không stabilize) bắt khung raw trong lúc transient — rawCt 2,167 vs GT @2,167s nhưng MAE 20,45 cho thấy khung chụp không phải khung GT (playhead drift trong lúc máy bận). Slot `none` **đã bị LOẠI làm đối chứng nhiễu** từ các đợt trước — không ảnh hưởng pooled stab10. Ghi nhận để P4 đối chiếu; không dùng `none` để kết luận gì thêm.
- Ngược lại, mọi slot đối chứng nhiễu thật (static/noisy/interlaced/comb) đều khớp 263 tới 2 chữ số thập phân ở cả 2 rep — pipeline đo ổn định.

## §3. Pooled A–G (means-264-p1.py, đọc compare JSON các đợt 261–264)

| Arm | Định nghĩa | stab10 pooled | sd | n | khoảng | stab9v | bal |
|-----|-----------|---------------|----|---|--------|--------|-----|
| A | time-33 | 20,8142 | 1,18 | 3 | 19,56–21,90 | 18,14 | 16,10 |
| **B** | **frame-2 (baseline)** | **17,4114** | **2,11** | **6** | **14,95–19,99** | 17,79 | 20,75 |
| C | off | 20,7572 | 1,41 | 6 | 18,67–23,01 | 20,16 | 18,72 |
| D | frame-1 | 20,5541 | 3,66 | 6 | 15,99–24,97 | 20,72 | 19,02 |
| E | frame-3 | 20,2561 | 1,43 | 6 | 17,87–21,61 | 19,45 | 19,28 |
| F | frame-2-center | 19,0596 | 2,95 | 6 | 14,87–23,96 | 19,21 | 16,03 |
| **G** | **frame-2-gauss-center (MỚI 264)** | **17,9915** | **2,30** | **6** | **16,09–21,40** | **17,46** | **17,58** |

- Chênh lệch stab10 pooled: G−B = **+0,58** (17,99 − 17,41); G−F = −1,07; G−A = −2,82; G−C = −2,77; G−D = −2,56; G−E = −2,26.
- Per-rep G: rep1 18,15 (stab9v 16,84), rep2 17,83 (stab9v 18,09). Cả 2 rep đều tệ hơn B pooled; không rep nào ≤ 15 (rep tốt nhất 17,83).
- **Verdict arm G: BỊ BÁC BỎ.** Không ĐẠT ≤ 15, không tốt hơn B. Kernel Gaussian không phải gốc — cùng kết luận với F: cả vị trí cửa sổ (F) lẫn trọng số kernel (G) đều không cứu được MAE. Gốc nhiều khả năng nằm ở estimator / khâu chọn khung hiển thị (delay), không phải kernel làm mượt — xem §9(e).
- Ghi chú: stab9v của G (17,46) nhỉnh hơn B (17,79) đúng −0,33, nhưng metric chính của H1 là stab10 pooled — G thua ở đó nên vẫn bác bỏ; không cherry-pick metric phụ.

## §4. FPS — đo lại khi máy yên (theo (j)-263): KHÔNG ĐẠT

Máy **không lúc nào yên** trong cả 2 rep (loadavg cao, các luồng khác đo nặng; paints/s snapshot chỉ 0,67–7,60/s). Cả 2 rep đều SẬP theo chuẩn off ≥ 18 paints/s.

### §4.1 Rep1 (07:02:31–07:02:49Z)
- loadavg trước mục FPS 0,64/1,98/2,46 (mở đầu 1,22/2,58/2,69).
- **off 5,98** paints/s (25 paints, 25 t phân biệt/4,18 s, playhead-fps 5,98) vs **stab10 4,23** (3,79) vs **bal 1,67** (1,43) — tỉ lệ stab/off 0,71×, bal/off 0,28×.
- PROFILE renderFrame ms/tick: off mean 60,51 (median 73,2, n=30) vs stab mean 93,06 (median 102,1, n=20) vs bal mean 102,95 (median 102,9, n=8). Tracking stab 25,93 ms/lần (n=18) vs bal 7,75 ms/lần (n=6). TÁCH 253 stab10: capture 13,69 ms/lần (n=18; readback 13,51 + luma 0,17) + search 12,76 ms/lần (n=17) + ring 31,78 ms/lần (n=20) + offscreen 0 + draw 6,24 ms/lần (n=20) + held 30,89 ms/lần (n=20) + folded 20. TÁCH bal: capture 3,47 + search 5,1 + ring 41,27 + offscreen 0 + draw 25,77 + held 19,02 + folded 8. TÁCH off: draw 0,08 ms/lần (n=30) + held 37,66 ms/lần (n=30).

### §4.2 Rep2 (07:10:50–07:11:07Z)
- loadavg trước mục FPS 0,82/3,35/3,44 (mở đầu 2,64/4,49/3,78).
- **off 12,36** paints/s (51 paints, 51 t phân biệt/4,12 s, playhead-fps 12,36) vs **stab10 8,18** (8,18) vs **bal 3,47** (3,22) — tỉ lệ stab/off 0,66×, bal/off 0,28×.
- PROFILE renderFrame ms/tick: off mean 22,91 (median 12,8, n=65) vs stab mean 60,39 (median 52,3, n=41) vs bal mean 103,27 (median 90,1, n=16). Tracking stab 18,24 ms/lần (n=38) vs bal 25,65 ms/lần (n=14). TÁCH 253 stab10: capture 8,02 ms/lần (n=38; readback 7,96 + luma 0,05) + search 10,43 ms/lần (n=37) + ring 17,54 ms/lần (n=40) + offscreen 0 + draw 1,73 ms/lần (n=41) + held 23,14 ms/lần (n=41) + folded 41. TÁCH bal: capture 14,51 + search 11,76 + ring 24,5 + offscreen 0 + draw 27 + held 23,08 + folded 16. TÁCH off: draw 0,06 ms/lần (n=65) + held 18,02 ms/lần (n=65).

### §4.3 Pooled FPS 261–264 (means-264-p1.py, chỉ tỉ lệ SẠCH)
- SẬP (off < 18) nên LOẠI khỏi tỉ lệ sạch: 261-A rep3 (6,64), 262-B rep4 (8,72), 261-C rep2 (4,98), 262-C rep3 (5,75), 261-D rep1 (3,66), 261-D rep2 (8,27), 262-E rep1 (6,79), 262-E rep2 (10,41), 263-F rep1 (9,97), 263-F rep2 (15,16), **264-G rep1 (5,98), 264-G rep2 (12,36)**.
- SẠCH duy nhất: 261-B rep3 (off 26,70, tỉ lệ 0,85×). **FPS SẠCH TỔNG (261–264): mean tỉ lệ trên 1 run sạch = 0,85 — KHÔNG ĐẠT 1,00×.** Đợt 264 không có run sạch nào nên không kết luận được tỉ lệ FPS mới; đề xuất đo lại khi máy yên (xem §9(c)).

## §5. Validity / settle / reseed / est_err

### §5.1 Validity + skip (skip-264-p1.py)
- Rep1: validity **23/23** (invalid: []), attempts histogram {1: 23}. SNAPSHOT: nPlayed=16, nStabBal=15, skipDeltaPlayed=12, skipDeltaStabBal=12, trackDeltaStabBal=226, paints/s mean 4,14 (min 1,40, max 7,60). FPS window: off 5,98; stab10 skippedDelta=0, trackCalls=18, rfN=20; bal skippedDelta=1, trackCalls=6; off trackCalls=0.
- Rep2: validity **23/23**, attempts {1: 22, 2: 1}. SNAPSHOT: nPlayed=16, nStabBal=15, skipDeltaPlayed=5, skipDeltaStabBal=5, trackDeltaStabBal=185, paints/s mean 3,28 (min 0,67, max 5,67). FPS window: off 12,36; stab10 skippedDelta=1, trackCalls=38, rfN=41; bal skippedDelta=0, trackCalls=14; off trackCalls=0.
- Raw-wait settle (16 snapshot played mỗi rep): rep1 exact=3 / stable=13 / budget=0 / unknown=0; rawCt==targetT 3/16; overshoot |rawCt−targetT| mean 0,165. Rep2: exact=3 / stable=13; rawCt==targetT 3/16; overshoot mean 0,183. (Cùng mẫu 261–263: settle ổn định, overshoot ~0,1–0,2 s.)

### §5.2 Reseed scan (reseed-scan264.py)
- Rep1: 16 played; **26 drops trong attempt được chọn — GIỮA LUỢT PHÁT: 0; BIÊN playId: 26**. tailFull bước lùi CÙNG playId (df<0): tổng 0.
- Rep2: 16 played; **36 drops — GIỮA LUỢT PHÁT: 0; BIÊN playId: 36**. tailFull cùng playId: tổng 0.
- Ghi chú: static720/stab10 rep1 có trajDiag reseeds=4 gồm 1 gap −73 (frameIdx 37 ← 110) nhưng playId đổi 14→15 — biên playId, không phải giữa lượt phát; scan chính thức xác nhận 0 giữa lượt phát. **0 bước lùi cùng playId cả 2 rep** — RESEED=4 + tracked=1 vẫn giữ.

### §5.3 est_err (exp-traj264)
- Rep1 (used, px est): stab21-t2 mean 0,625 (max 2,983); stab21-t3 0,935 (max 2,202); bal-t1 1,159 (max 2,371); bal-t2 0,887 (max 1,838); bal-t3 1,149 (max 2,010); shaky1080/bal 1,188 (max 1,573).
- Rep2 (used, px est): các slot mean ~0,44–1,22 px (0,435 / 0,737 / 0,745 / 0,879 / 0,881 / 1,080 / 1,086 / 1,223).
- **Estimator vẫn không phải gốc**: est_err ~0,4–1,2 px như mọi đợt (261–263 cùng khoảng), trong khi MAE stab10 ~18 — sai số ước lượng nhỏ hơn MAE hơn 1 bậc độ lớn. Gốc MAE nằm ở nơi khác (drift quỹ đạo / chọn khung hiển thị), không phải nhiễu estimator — xem §9(e).

## §6. DECODE + W1 + reboot + disk quota — timeline đợt 264

### §6.1 Reboot
- **#55 (#235→#236, 05:23:52Z, btime 1796793832, boot_id 93a78179-24fb-4e81-b172-28d6d37c8005)** — TRƯỚC khi đợt mở 11m59s; #235 sống 5.405 s (03:53:47Z → 05:23:52Z). Xác minh độc lập bởi T1/T01/T7 + parent (/proc/stat). Brief gốc viết trên giả định #235 còn sống — đã điều chỉnh: mọi đo đợt 264 trên #236/#237.
- **#56 (#236→#237, ~05:49:44Z, btime 1796795384, boot_id 992b3191-8f8b-4345-87d9-e8898dd6fe56)** — GIỮA cửa DECODE (S1a); #236 sống 1.552 s. Giết waiter DECODE đầu của P1 (session chết theo runtime restart + recovery handoff) và **wipe /tmp** (T9: 3 file phân tích 05:43–05:44Z đã mất). Lệch đồng hồ ~33 s giữa 2 boot (mẫu cuối #236 timestamped 05:50:17Z old-clock = ~05:49:44Z new-clock — T9). Boot hiện tại #237 (`uptime -s` 05:49:44, verify nhiều lần, lần cuối 07:22:44Z). P1 KHÔNG phán #55/#56 (T2-264 phán (m); parent phán cuối).
- Không có `round-in-progress.md` lúc mở đợt (kiểm 05:38Z) — đợt chạy tiếp.

### §6.2 Cửa DECODE-264 (P3-264 là thẩm quyền; T9 marker-watch đối chiếu)
- **S1 [05:47:35Z, 05:49:32Z]** (marker DECODE-MEASURING born 05:47:35.848Z — T9; P1 waiter thấy HIEN lần đầu 05:47:50Z). S1 trễ ~1m54s so với ước tính 05:45:23Z của T01 (P3: marker = +11m44s sau mở đợt, trễ 1m53s so với mốc 10 phút).
- **G1 [05:49:32Z, 05:51:25Z]** 113 s. **D1a [05:51:25Z, 05:52:09Z]** — sau #56, không JSON nào ra. **D1b [05:53:01Z, ~06:10Z]** — chết vì disk quota (xem §6.4). **D1c [06:14:38Z, 06:58:58Z]** — rerun sạch (long + a/b/c/d, 5/5 OK att1). **GO 06:58:58Z** (P3).
- Quan sát waiter của P1 (debounce 60 s): **GO GIẢ 05:52:54Z** (marker vắng 60 s — khoảng trống giữa D1a chết và D1b khởi động lại); P1 verify gate BLOCKED trước khi hành động rồi khởi động lại waiter. Marker tạo lại **05:53:01.783Z** (D1b, ls trực tiếp; poll T9 05:53:14Z). **GO GIẢ thứ 2 lúc 06:11:33Z** (marker vắng 60 s — khoảng trống D1b chết vì quota → D1c); P1 KHÔNG hành động theo GO này (không đo gì lúc đó). Marker tạo lại **06:14:38Z** (D1c); **GO 06:59:53Z** (debounce 60 s; driver gate-clear 06:59:18Z — T9; poll PRESENT cuối 06:58:57Z). Gate CLEAR verify lại **06:59:59Z** trước khi chạy G rep1.
- Code + test của P1 viết xong trước S1 (ghi repo-1 cuối 05:41:10Z). **Không ghi gì vào repo-1/hidden_files trong bất kỳ cửa DECODE nào.** Lần chạy G đầu (06:11:52Z) chết vì quota (xem §6.4), không phải vì DECODE — lúc đó D1b đã chết, D1c chưa mở; nhưng P1 vẫn kiểm gate trước mỗi run.

### §6.3 W1-264
- Waiter `wait-w1-264.sh` chạy từ 06:11:50Z, timeout 08:00Z. **W1 KHÔNG xuất hiện tới lúc P1 nộp (~07:27Z)** — không marker `W1-ACTIVE` nào ở repo-1, hidden_files, hay các thư mục round264-*. T4-264 chưa nộp nên cửa W1 chính xác (nếu có sau 07:27Z) chờ T4/parent.

### §6.4 Disk quota EDQUOT (sự cố môi trường lớn nhất đợt — chung với P3)
- **06:09:44Z:** P3 tìm ra nguyên nhân probe D1b chết lặng — ghi vào /home lỗi `Disk quota exceeded` (EDQUOT) trên btrfs `/home/hatch` (df vẫn báo 48G free — quota, không phải hết đĩa). P3 kill driver 06:10:36Z rồi dọn 27 thư mục profile Chrome stale `~/workspace/tmp-round195–263-p3-profiles` (~11 GB) — đĩa 103G → 93G used / 58G avail; ghi OK lại từ 06:14:20Z.
- **06:11:52Z:** lần chạy `run264.sh G all 1` đầu của P1 **chết**: `sed: couldn't open temporary file... Disk quota exceeded` (cả 3 lần flip const đều lỗi) + `tee: run-G-rep1.log: Disk quota exceeded`. Run abort ở bước verify GAUSSIAN. Lib verify **không đổi** sau đó (MODE frame, CENTER false, GAUSSIAN false — baseline B nguyên vẹn).
- Nguyên nhân: `hidden_files/` ở 73G so với quota 75G của goals (bài học đợt 256); filesystem còn 48G free (`/dev/mapper/rv` 150G).
- Dọn dẹp của P1 (được brief cho phép "dọn disk quota nếu đầy" + quy ước kit xoá chrome-userdata): 731 thư mục `chrome-userdata` cũ (các đợt ≤263, trừ mọi đường `*round264*`) tổng ~21,3 GiB; đã xoá 730 (giữ lại `round263-p1/headed/chrome-userdata` — mtime sau 03:00Z 09/12, giữ đề phòng). Sau xoá: đĩa 83G used / 68G avail; test ghi vào cả hidden_files lẫn thư mục lib repo-1 đều OK. Chrome profile tái tạo được; bằng chứng đo (manifest/json/rgb/log) nằm ngoài profile nên không động tới.
- Lưu ý: ~10G được giải phóng bởi người khác giữa các lần kiểm của P1 (df 103G → 93G used trước khi P1 xoá) — chính là đợt dọn của P3 (§6.4 trên). **Nợ đứng "Dọn/tăng disk quota" vẫn còn** — quota btrfs là trần cứng, dọn profile chỉ mua thời gian (P3).

## §7. Trạng thái cuối — source + dist

### §7.1 Source (đã khôi phục baseline, verify 07:16:19Z)
- `apps/web/src/lib/stabilizePreview.ts`: MODE `frame` (dòng 283), STRIDE 2, MIN_INTERVAL_MS 33, BLUR_HALF_RES true, CENTER false (dòng 605), **GAUSSIAN false** (dòng 625, đã khôi phục sau rep2 lúc 07:16:19Z), RESEED_MAX_BACKSTEP_FRAMES 4.
- `apps/web/src/preview.tsx`: nhánh delay giữ nguyên 3 tầng (G → F → B); G tắt nên đường chạy = B (nhân quả, hộp đều) — đúng baseline.
- Code G giữ lại trong source (flag off) để đợt sau đối chiếu / thử tiếp; không xoá — xoá code đo sẽ mất khả năng tái hiện.

### §7.2 Dist — BUNDLE CUỐI ĐÃ ĐỔI (không phải do P1)
- `apps/web/dist/` hiện tại: `index-BxpVwgFl.js` **1.814.120 B, md5 `d02b0425fcdd21253de025f71e6c4e8c`, mtime 05:43:51Z**; `index.html` trỏ đúng bundle này; css `index-Cx8dFzfR.css`.
- Bundle mới **chứa code G** (`smoothedGaussianCenteredAtTime` ×1, `averageRawWeightedOver` ×2 trong bundle) với flag mặc định false → hành vi = baseline B. Kích thước 1.814.120 B vs kGV2iAMw 1.812.403 B (chênh do thêm code G).
- Bundle cũ `index-kGV2iAMw.js` md5 `ca7c2bf1` **không còn tồn tại ở đâu trên đĩa**: `find ~/workspace -name "*kGV2iAMw*"` = 0 hit (07:18:13Z); `apps/web/dist/assets/` chỉ còn BxpVwgFl + css + worker.
- Build verify cuối của P1: `npm run build -- --outDir /tmp/dist264-final-verify` **exit 0** (25,07 s, 07:23:58Z) → `index-BxpVwgFl.js` md5 `d02b0425…` — **byte-identical với dist đang live**. Nghĩa là: dist hiện tại được build từ đúng source hiện tại (có code G, flag off); không có lệch source↔dist. P1 KHÔNG copy dist trong đợt này (COPY_DIST=0 cả 2 run).
- Rebuild/copy dist lúc 05:43:51Z (2 phút sau khi P1 chạy xong test G 05:41:10Z, trước tsc 05:44:10Z) do **tiến trình chưa rõ** — cùng mẫu "copy đầu đợt, luồng nào chưa rõ" của 261 (mtime 20:41:59Z, byte-identical) và 262 (mtime 23:42:35Z). Khác 261/262: lần này source đã đổi (thêm code G) nên hash đổi theo. P1 không xác định được actor; ghi nhận để parent/T10 đối chiếu.
- Hệ quả cho parent: hash "bundle cuối" đứng (kGV2iAMw ca7c2bf1, dùng từ 260) **đã gãy trong đợt 264**. Giữ BxpVwgFl (đúng source hiện tại, hành vi = B) hay rebuild lại là quyết của parent — xem §9(d). O8-264 đo trên bundle nào cần ghi rõ (T8 chưa nộp lúc P1 nộp).

## §8. Kiểm cuối (trên trạng thái source cuối — baseline đã khôi phục)

- `npx tsc --noEmit` (từ `apps/web`) **exit 0** (07:19:24Z).
- `run-tests264.sh`: tests **245–264 PASS; FAIL=0**, 202 dòng ok (log chi tiết `round263-p1/tests263.log` do đường LOG cũ trong script — xem §1.3; tóm tắt `round264-p1/run-tests264.log`). Test 264: **15/15 PASS** (ok 1–15, dòng 256–270 trong tests263.log). Các file 257/258 không tồn tại nên script bỏ qua (danh sách năm: 245–256, 259–264).
- `npm run build` (vite, outDir `/tmp/dist264-final-verify`) **exit 0** (07:23:58Z, built 25,07 s) — byte-identical với dist live (xem §7.2).
- Click-test enhance-preview cuối (`clicktest-enhance-preview264-pipe.mjs`, P1_REPO=/home/hatch/workspace/repo-1): **8/8 PASS** (B0–B6 + H9 0 lỗi trang), 07:24:52Z. B2 chống rung: hook zoom(plan)=1,023, zoomApplied=1, pixel không đổi trên khung pause (bỏ zoom giả — đúng kỳ vọng 246/250); B4 bật lại: alpha 0,485028; B6 preset Cân bằng: pixel không đổi (trùng hiệu lực B1+B2+B5).
- Validity 23/23 cả 2 rep G; 0 bước lùi cùng playId; est_err ~0,4–1,2 px (xem §5).

## §9. Quyết chờ parent

(a) **H1 VẪN MỞ** — không arm nào ≤ 15 (tốt nhất B 17,41 pooled; G mới bị bác bỏ: G 17,99 tệ hơn B đúng +0,58). Cả 2 trục đã thử đều đóng lại: vị trí cửa sổ (F, 263) và trọng số kernel (G, 264) đều không phải gốc.
(b) **GIỮ REVERT frame-2 + tracked=1 + −3 (dung sai 4), MODE cuối `frame`.** Không flip bundle vì G thua B. Code G giữ lại (flag off) để tái hiện/đối chiếu.
(c) **FPS KHÔNG ĐẠT 1,00×** — gộp 261–264 vẫn chỉ 1 clean run (261-B rep3, 0,85×); đợt 264: 0/2 clean (rep1 off 5,98; rep2 off 12,36). Đề xuất đo lại khi máy yên (tránh cửa DECODE/W1 và lúc các luồng khác đo nặng) — máy đợt 264 không lúc nào yên.
(d) **BUNDLE CUỐI ĐÃ ĐỔI HASH — parent quyết:** dist hiện `index-BxpVwgFl.js` md5 `d02b0425…` (chứa code G, flag off, hành vi = B; build verify của P1 byte-identical với dist). Bundle cũ kGV2iAMw ca7c2bf1 đã mất khỏi đĩa. Đề xuất của P1: **GIỮ BxpVwgFl** (đúng source hiện tại, không lệch) và cập nhật hash đứng từ đợt 264; chỉ rebuild lại nếu parent muốn bundle không chứa code G chết. O8-264 cần ghi rõ đo trên bundle nào.
(e) **Hướng cho 265 (đề xuất, parent quyết):** vì cả F (vị trí) lẫn G (kernel) đều fail, trục làm mượt xem như cạn. Các hướng còn lại theo thứ tự P1 đề xuất: (1) **cửa sổ W** — thử smoothing khác 10 (W = 1/3 s) vì mọi arm đều giữ W=10; (2) **khâu chọn khung hiển thị / delay** — MAE ~18 trong khi est_err chỉ ~1 px, drift quỹ đạo lớn (drift mean 3–17 px, max 20–26 px — exp-traj §5.3) gợi ý khung hiển thị lệch khỏi GT nhiều hơn sai số ước lượng; (3) **estimator** — thử lại sau khi (1)/(2) loại trừ. Không tự ý đổi hướng khi chưa có quyết parent.
(f) **Bất thường ghi nhận (để parent/T10 đối chiếu):**
  (1) Slot `none` rep2 MAE 20,4488 (rep1 2,2566) — cùng mẫu F rep2 263 (22,46); slot đã loại làm đối chứng, không ảnh hưởng pooled.
  (2) 2 lần GO GIẢ của waiter DECODE (05:52:54Z, 06:11:33Z) — khoảng trống giữa các lần D1 chết/khởi động lại; P1 không hành động theo, chỉ đo sau gate CLEAR 06:59:59Z.
  (3) Disk quota EDQUOT giết G rep1 đầu (06:11:52Z) + D1b của P3; đã dọn (P3 ~11 GB + P1 ~21,3 GiB) → 83G/68G avail. Nợ đứng "Dọn/tăng quota" vẫn còn.
  (4) File đáng ngờ `/tmp/count-264-draft.py` (8.108 B, mtime 05:38Z) tự xưng "T10-264 count" với neo SAI (agg-263 ghi 58.449 B/b89f5c74 = của agg-262; r263 ghi 14/30/30/29 = của r262; (q) parent-263 = 59, clean #43 — đúng là 61/#44) — xuất hiện trước khi T10 đếm; KHÔNG phải của T10; P1 không dùng, ghi nhận để parent/T10 xử lý (đã có trong build-loop-log).
  (5) `run-tests264.sh` còn đường LOG cũ sang `round263-p1/tests263.log` + `skip/reseed-264-p1.py` còn RUNS F cũ (đã sửa trong đợt, xem §1.3); `run264.sh` thừa 1 dòng GAUSSIAN — dọn ở 265.
  (6) Reboot #55/#56 + W1 chưa xuất hiện (tới 07:27Z) + CA #96 CHƯA PHÁN — chờ T2/T4/parent; P1 không phán.
(g) **Nộp đợt 264 của P1:** 2 file source đổi (stabilizePreview.ts + preview.tsx — đã có từ các đợt trước, đổi tiếp trong đợt), 1 file test mới (stabilizePreview264P1.test.ts), LIMITS + .done này. Xem paths file.
