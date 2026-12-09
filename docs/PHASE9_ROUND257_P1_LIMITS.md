# PHASE9_ROUND257_P1_LIMITS.md — P1-257 (Editing Core: kiểm lại time-33 trên máy yên + đo skip từng snapshot)

> Đợt 257 P1 — kiểm lại time-33 trên máy yên (paints ≥25/s) + đo skip từng
> snapshot (nợ §8.1-256) để kết luận dứt điểm H1 (time-stride có phải nguyên
> nhân hồi quy 255 không). **KẾT QUẢ: A/B KHÔNG HOÀN THÀNH — 5 attempt run A
> đều chết ở phase seek/denoise trước khi ghi manifest; không có run B/C;
> MAE không tính được; H1 VẪN MỞ.** Bù lại: chẩn đoán skip đã xong dứt điểm
> (cơ chế đúng, không phải bug — xem §3) + FPS đã có 2 run sạch (§4).
> Boot #221 → #222 (reboot #41 giữa đợt, xem §7). Hạn cứng 11:35:51Z.
> Neo: parent-256 (agg `730ab427`, ĐỢT SẠCH #37, (q) parent-256 = 47;
> r256 = 14/38/38/35; 204–256 = 663/2.979/2.796/2.752).

## §1. Kết quả chính (đọc trước)

| Nhiệm vụ 257 | Kết quả |
|---|---|
| (1) Kiểm lại time-33 trên máy yên: A/B time-33 vs frame-2, MAE stab10 + FPS sạch từng arm, kết luận H1 dứt điểm | **KHÔNG HOÀN THÀNH — A/B không chạy xong:** 5 attempt run A (time) đều chết ở phase seek/denoise trước khi ghi manifest (xem §7); **không có run B (frame), không có run C (off); không có manifest nào; MAE stab10 không tính được.** H1 VẪN MỞ — xem §6 |
| (2) Đo skip từng snapshot; chẩn đoán TẠI SAO nhánh skip không chạy ở 256 | **LÀM — CHẨN ĐOÁN XONG (§3):** skip CHẠY, không phải bug. Gate time-33 khóa trên **wall dt (`performance.now()`, đã xác minh trong code)** + gap 1–2 + tracked≥3; tỉ lệ skip tăng theo mật độ paints: ~3,5% (paints 5–9/s, att1) → ~30% (paints ~20/s, att3) → ~41% (paints ~31/s, att5). 256 skippedDelta=0 vì paints chỉ 7–16/s (dt 60–140 ms > 33 ms) nên gate hợp lệ không kích hoạt |
| (3) FPS đo lại khi máy yên — đích FPS sạch ≥1,00× | **GẦN ĐẠT — 2 run sạch, tỉ lệ chia đôi:** att3 off 19,81 / stab10 20,39 = **1,03×**; att5 off 32,75 / stab10 31,01 = **0,95×** (trung bình 0,99×). Đích ≥1,00×: 1/2 run đạt — FPS time-33 ≈ off trong biên độ nhiễu, không chứng minh được ≥1,00× |
| (4) MAE stab10 ≤15 | **KHÔNG ĐÁNH GIÁ ĐƯỢC — không có MAE nào đợt này** (không manifest). Tốt nhất 256 vẫn là B frame-2 = 16,99 (> 15) |
| (5) GIỮ rVFC auto; BLUR_HALF_RES=true FINAL; seek-compare 5,71/6,00/6,22 | **rVFC + BLUR_HALF_RES GIỮ** (không đổi code). **Seek-compare KHÔNG ĐO LẠI ĐƯỢC** (không manifest; chỉ có rgb seek1 ở att3/att4) |
| (6) Rebuild bundle nếu đổi code; md5; click-test 8/8; unit tests | **LÀM — BUNDLE CUỐI = frame-2:** MODE flip về frame + rebuild ra lại `index-CRvYlVlt.js` 1.811.983 B, md5 `5f134995b367bd5c2fdd30239df4fc2e` (**byte-identical với bundle cuối 256**). **Unit 145/145 PASS; tsc exit 0** (trong `npm run build`); **click-test 8/8 PASS** (attempt 2, 10:51:37Z, trên bundle cuối frame) |

- **Bundle run A (time-33, KHÔNG phải bundle cuối):** `index-DADCQ5Ks.js` 1.812.256 B, md5 `6d3aec53dc0e029341b848e8377afc7c` (khớp bundle time-33 đợt 256). **T8 chạy O8 FULL PASS trên bundle này lúc 10:36–10:38Z — nhưng đây KHÔNG phải bundle cuối; O8 trên bundle cuối frame-2 chưa chạy đợt này → chuỗi O8 7 → 8 KHÔNG mang sang bundle cuối (T8/parent quyết: giữ 7 chờ chạy lại O8 trên frame-2, hoặc tính lần pass trên bundle time).**
- **Cờ cuối:** `STABILIZE_LABEL_FORCE=null` (auto), `STABILIZE_BLUR_HALF_RES=true` (FINAL — GIỮ), `STABILIZE_FOLD_BLUR_OFFSCREEN=false` (giữ), `STABILIZE_ESTIMATE_MODE="frame"` (GIỮ — revert từ (j)-256 đứng nguyên vì A/B 257 không hoàn thành, không có bằng chứng mới đảo ngược).
- **Đợt này P1 stage 0 batch sản phẩm** (không run nào hoàn thành để stage; chỉ nộp LIMITS + .done — xem §9). Hạn nộp sớm ~10:35:51Z bị trễ do 5 attempt + reboot #41 + 2 lần sửa kit giữa đợt; hạn cứng 11:35:51Z vẫn kịp.

## §2. Thay đổi code (đợt 257 P1)

### §2.1. `apps/web/src/lib/stabilizePreview.ts` — KHÔNG ĐỔI (net)
- MODE flip `frame` → `time` lúc mở run A, rồi flip ngược `time` → `frame` lúc chốt (§7). **Nội dung cuối byte-identical với trạng thái cuối 256** (MODE="frame" dòng 283; grep "257" trong file = 0; `preview.tsx` cũng 0). Không thêm/sửa helper nào: `STABILIZE_ESTIMATE_MODE`, `STABILIZE_ESTIMATE_MIN_INTERVAL_MS = 33`, `STABILIZE_ESTIMATE_MAX_SKIP_GAP_FRAMES = 2`, `stabilizeShouldSkipEstimateByTime`, `stabilizeShouldSkipEstimateTimeWindow`, `STABILIZE_BLUR_HALF_RES = true`, `STABILIZE_LABEL_FORCE = null` đều giữ nguyên.

### §2.2. `apps/web/src/preview.tsx` — KHÔNG ĐỔI
- Hot path giữ nguyên (đã đọc lại để xác minh ngữ nghĩa dt cho §3: `nowMs = performance.now()` dòng ~1470; `estimatedAtMs = performance.now()` lúc ước lượng thật hoàn tất).

### §2.3. Kit đợt 257 (hidden_files/round257-p1/)
- `probe-257-p1-parity.mjs`: **MỚI — đo skip từng snapshot** (`SKIP_FN` đọc `estimateSkippedTotal` + trackCount + paintsLen + wallMs TRƯỚC và SAU mỗi lượt phát/seek; ghi vào từng attempt + manifest `rec.skip` + `skipSummary`). **Sửa bug ~09:24Z:** bản đầu trả `skipTotal: null` khi profile chưa phơi → mất skipDelta snapshot stabilize đầu tiên; sửa thành 0 (profile null = chưa từng estimate = 0 skip).
- `probe-257-p1-parity.mjs` (tiếp): **waitIdle CHỊU LỖI** (attempt 4+: timeout 90 s thì log cảnh báo và tiếp tục — vòng raw-wait sau đó tự kiểm ct≈targetT; snapshot sai khung bị loại bởi validity-gate hoặc rawCt). **Lưu MANIFEST DỞ (partial=true) trong catch** (attempt 4+: probe chết giữa chừng vẫn giữ snapshot đã chụp để compare/means chạy trên slot có sẵn) — **chưa bao giờ kích hoạt: cả 2 lần probe chết sau đó đều là kill lặng / treo CDP (bypass catch), không phải exception.**
- `skip-257-p1.py` (MỚI — tóm tắt skip từng snapshot + cửa sổ FPS): sửa phòng thủ `p.get("skipSummary") or {}` cho manifest dở (skipSummary null).
- `eperm-retry.mjs` (KHÔI PHỤC — clicktest import nhưng file không có trong kit 257 và đã mất khỏi round256-p1): copy bản gốc từ `round173-t0/eperm-retry.mjs` (helper chuẩn đợt 83: writeFileSync + verify đủ byte + retry 5 lần × 20 s chỉ khi EPERM). Bản khôi phục đầu tay của P1 (async, retry ngắn) đã thay bằng bản gốc.
- `clicktest-enhance-preview257-pipe.mjs`: **sửa kit — ROOT qua env `P1_REPO`** (dòng 71 cũ `"../../.."` từ round257-p1 ra `~/workspace/goals`, không phải repo-1 → `VITE_BIN` không thấy → "không thấy vite"; bản 256 có cùng dòng nhưng không rõ chạy bằng cách nào — không sửa file 256). Chạy với `P1_REPO=/home/hatch/workspace/repo-1`.
- `run257.sh` (thêm: xóa `chrome-userdata` ngay sau mỗi run — bài học EDQUOT 256), `run-heavy257.sh`, `run-tests257.sh` (245–256), `gate257.sh`, `watch-flag257.sh`, `wait-decode257.sh` (v1) + `wait-decode257b.sh` (v2), `compare-257-p1.mjs`, `compare-257-p1-seek.mjs`, `exp-traj257.py`, `means-257-p1.py` (đều copy từ 256, đổi tên 256→257; `node --check` / `py_compile` / `bash -n` OK).

## §3. Chẩn đoán skip — TẠI SAO 256 skippedDelta = 0 (nhiệm vụ 2 — XONG)

**Kết luận: nhánh skip CHẠY ĐÚNG, không phải lỗi code. 256 skippedDelta = 0 vì paints quá thưa để gate kích hoạt — cơ chế phụ thuộc mật độ paints theo thiết kế.**

- **Ngữ nghĩa gate (đã xác minh trong code, không đoán):** hot path `preview.tsx` (~dòng 1470): `nowMs = performance.now()` — **đồng hồ TƯỜNG, không phải thời gian video**. `estimatedAtMs` cũng là `performance.now()` lúc ước lượng thật hoàn tất. `stabilizeShouldSkipEstimateTimeWindow` (lib, dòng ~258): bỏ qua khi CẢ hai đúng — (a) wall dt kể từ ước lượng thật trước < 33 ms, (b) gap frame 1–2 (gap ≤ 0 là vẽ lại/seek lùi, gap > 2 là nhảy xa — đều ước lượng thật), và tracked ≥ 3.
- **Bằng chứng theo mật độ paints (run A, MODE=time, snapshot đã chọn — skip/trackDelta):**
  - **Attempt 1 (máy tải, paints lúc phát ~5–9/s):** skip ≈ 8 trên ~220 estimate thật (**~3,5%**). Cửa sổ FPS: stab10 skippedDelta=2 (trackCalls 32).
  - **Attempt 3 (paints ~20/s):** stab10 7/18, 14/32, 7/40; stab15 9/17, 8/28, 23/48; stab21 6/18, 22/38, 27/53; stab6 11/33; bal 0/16, 0/36, 0/28; static 11/32. Tổng stab: skip 123 / track 292 (**29,6%**). Cửa sổ FPS: stab10 skippedDelta=31 (trackCalls 65 → 32,3%).
  - **Attempt 5 (máy yên nhất, paints ~31/s):** stab10 12/26, 21/36, 41/53; stab15 16/29, 26/36, 44/54; stab21 12/19, 29/38, 42/57; stab6 (att2) 19/39; bal 0/27, 0/34, 0/58; static 19/41. Tổng stab: skip 243 / track 348 (**41,1%**). Cửa sổ FPS: stab10 skippedDelta=63 (trackCalls 84 → 42,9%).
  - **bal luôn 0 skip cả 3 attempt** (bal tick chậm — rfMean 20–23 ms + draw ~5 ms → khoảng tick thực > 33 ms → gate không kích hoạt; khớp 256: bal skippedDelta=5 vs stab=50 khi paints đủ dày).
- **Giải thích 256:** paints 7–16/s → wall dt giữa các tick 60–140 ms > 33 ms → điều kiện (a) gần như không bao giờ đúng → skippedDelta = 0 là **hành vi đúng**, không phải bug. Khi paints ≥ ~20/s, dt rơi xuống < 33 ms thường xuyên và gate kích hoạt.
- **Hệ quả cho time-33 (quan sát, chưa chứng minh gây hồi quy):** khi paints ~31/s, wall dt ≈ 32 ms < 33 ms nên gate bỏ gần như mọi tick thứ hai — quỹ đạo chỉ nhận ~1 ước lượng thật / ~64 ms trong lúc phát (mật độ bằng ~nửa so với frame/off). Tick bị bỏ dùng lại correction cũ (lệch ~1 frame). Đây là ứng viên cơ chế cho MAE time tệ hơn frame ở 256 (20,70 vs 16,99), **nhưng chưa chứng minh được vì A/B 257 không hoàn thành (không có MAE)** — xem §6.
- **Dị thường `tracked=1` (nợ, xem §8):** nhiều attempt có trackDelta lớn (19–31 estimate thật) nhưng tracked=1 (quỹ đạo reset muộn, chưa rõ nguyên nhân); validity-gate (MIN_TRACKED=5, MAX_ATTEMPTS=3) retry thì thường đạt (att2/att3 tracked 10–57). Ví dụ att5 stab6 att1 tracked=1/34 → att2 tracked=39; att3 stab15-t2 att1/att2 tracked=1 → att3 tracked=28.

## §4. FPS — 2 run sạch, tỉ lệ chia đôi (nhiệm vụ 3)

| Attempt | Máy / load | off (paints/s) | stab10 (paints/s) | stab/off | bal (paints/s) | bal/off | Kết luận |
|---|---|---|---|---|---|---|---|
| 1 (09:36Z) | tải, loadavg mở đầu 2,81 | 12,7 — **SẬP (< 18)** | 8,3 | 0,65× | 5,86 | 0,46× | loại khỏi đánh giá (run sập) |
| 3 (09:51Z) | loadavg 1,21 trước FPS | 19,81 — **SẠCH** | 20,39 | **1,03×** | 14,61 | 0,74× | ĐẠT ≥1,00× |
| 5 (10:23Z) | yên nhất, loadavg 0,23 trước FPS | 32,75 — **SẠCH** | 31,01 | **0,95×** | 16,07 | 0,49× | KHÔNG ĐẠT ≥1,00× (sát nút) |

- **2 run sạch, stab/off = 1,03× / 0,95× (trung bình 0,99×): đích FPS sạch ≥1,00× KHÔNG chứng minh được (1/2 run đạt).** FPS time-33 ≈ off trong biên độ nhiễu liên-run — không phải hồi quy rõ, cũng không phải đạt đích.
- Profile renderFrame (att5, ms/tick): off mean 5,4 (median 4,9, n=160) vs stab mean 8,85 (median 8,8, n=154) vs bal mean 20,44 (median 20, n=82). Tách stab10 att5: capture 1,05 + search 4,58 + ring 1,22 + draw 0,73 + held 4,05 ms/lần (track 5,56 ms/lần, n=84). Att3: off 8,75 / stab 14,65 / bal 23,33 ms.
- `paintsSnap` (paints/wallMs cả attempt) bị pha loãng bởi vòng raw-wait 30 s (poll 500 ms chờ raw ct ≈ target, thường overshoot nên cháy đủ 30 s) — chỉ attempt có rawCt đúng mới cho paints/s thật lúc phát: att3 stab10-t1 28 paints/2,01 s = 13,91/s; stab21-t2 att3 63/2,98 s = 21,13/s; att5 stab15-t2 66/3,01 s = 21,94/s; stab21-t2 69/3,02 s = 22,83/s. Playhead chỉ tiến 0,55–0,71× realtime (att1) — phát chậm dưới Xvfb.
- Ghi chú: att1 off 12,7/s SẬP dù loadavg đã hạ 2,81 → 1,26 — gợi ý vòng tick bị chặn ở ~13–18/s dưới Xvfb khi có tải (cổ chai harness/VM, không phải tải cạnh tranh); att3/att5 trên máy yên cho 20–33/s.

## §5. MAE — KHÔNG TÍNH ĐƯỢC (nhiệm vụ 4 — không đánh giá được)

- **Không có manifest nào trong cả 5 attempt** (probe chết ở phase seek/denoise trước khi ghi manifest — xem §7) → `compare-257-p1.mjs` / `exp-traj257.py` / `means-257-p1.py` không chạy được (đều cần manifest). **Không có MAE stab10 nào đợt 257; không có run B/C để so sánh.**
- Dữ liệu thay thế (trung thực, không phải MAE): per-snapshot shift/zoom/tracked/skipDelta trong log run-A-attempt1/3/5 (xem §3) + 15–20 file `.rgb` mỗi attempt trong `headed-parity-runA-*` (đủ snapshot shaky + static; thiếu denoise/comb-seek/1080p). T1/T10 có thể tính MAE sau nếu cần bằng cách tái tạo manifest từ log — P1 không làm vì không kịp hạn cứng và rủi ro sai schema.
- Số đo 256 vẫn là mới nhất: MAE stab10 A time 20,70 / B frame 16,99 / C off 17,14 (không arm nào ≤ 15).

## §6. H1 — KẾT LUẬN: VẪN MỞ (không kết luận được từ 257)

- **H1 (time-stride có phải nguyên nhân hồi quy 255 không): KHÔNG KẾT LUẬN ĐƯỢC từ đợt 257** — A/B không hoàn thành, không có MAE, không có run B. Phán quyết 256 đứng nguyên: **hồi quy 255 KHÔNG được chứng minh là do time-stride — nhưng time-stride cũng KHÔNG được minh oan.**
- Bằng chứng mới 257 (ủng hộ, không chứng minh): (a) cơ chế skip hoạt động đúng và phụ thuộc mật độ paints (§3) — dưới paints dày, time-33 bỏ ~30–41% ước lượng thật, quỹ đạo thưa còn ~1 mẫu/64 ms; (b) FPS time-33 ≈ off (0,95–1,03×) — FPS không phải nơi hồi quy xảy ra; (c) MAE time tệ hơn frame ở 256 (20,70 vs 16,99) vẫn là bằng chứng tốt nhất còn lại.
- **Quyết cuối: GIỮ REVERT về frame-2** (quyết (j)-256). Không có bằng chứng mới nào đảo ngược nó; A/B 257 không hoàn thành nên không thay đổi quyết.

## §7. Cửa đo + build (gate) + sự cố

- **DECODE đợt 257:** S1 marker lên 08:48:40Z tại `hidden_files/DECODE-MEASURING`. Driver-257 lần đầu bị kill 08:49:35Z vì **W1-ACTIVE của T4** (mở 08:47:15Z, đóng ~08:50:56Z). Recovery của P3 chờ W1 đóng, smoke exit=0 08:53:53Z, driver RELAUNCHED 08:54:08Z (marker DAT lại). Tiến độ driver: long att1 xong 08:59:07Z, normal-a 09:04:16Z, normal-b 09:09:10Z. Marker GO 09:19:34Z; waiter v2 báo GO 09:20:18Z; GATE CLEAR 09:20:18Z và 09:22:09Z. **Bẫy đã gặp:** waiter v1 báo GO GIẢ 08:50:20Z (khoảng trống S1→D1 dài >60 s do driver bị kill + chờ W1) — phát hiện nhờ gate vẫn BLOCKED (W1) và log driver-257.log của P3; waiter v2 khởi động lại với timeout nới tới 10:00Z mới cho GO thật. **P1 ghi 0 lần vào repo-1 trong cửa DECODE.**
- **REBOOT #41 (#221 → #222, ~09:41:08Z — bổ sung theo yêu cầu worker, đã xác minh):** boot #221 (btime 1796715626 = 07:40:26Z, boot_id f881ee35-0a9c-43a0-89a6-27e500ad62c3) CHẾT ~09:41:08Z (btime #222 = 1796722868; journal FIRST ENTRY 09:41:25Z); boot mới #222, boot_id `3cd0cb61-0e3c-49c0-b450-638e5da2077b`. #221 sống **7.242 s**. Journal #221 ĐÃ MẤT (chỉ còn idx 0 = #222). Bằng chứng reboot THẬT (không phải di chuyển phiên như #38): triple requeue @09:41:53Z cho run d617361b (T2-257) — worker xác minh độc lập trên đĩa lúc 09:45:20Z. **Đợt 257 nay chạy trên boot #222.** Giết run A attempt 2 giữa chừng (đang ở stab15-t1). Trạng thái P1 sau reboot đã xác minh còn nguyên (kit, log, evidence attempt 1/2).
- **5 attempt run A — TẤT CẢ chết ở phase seek/denoise (hệ thống, không phải ngẫu nhiên):**
  1. **Attempt 1 (09:22:13–09:36:28Z, #221):** probe FAIL — `HARNESS LỖI: timeout chờ vòng preview ngủ (snapshot comb720/deint-d05 @1)` 09:36:27Z (waitIdle 90 s timeout ở seek1 đầu tiên; 3 seek trước đó qua được). Probe exit=2; compare/exptraj/compare-seek exit=1 (không manifest). Evidence: `headed-parity-runA-failed` (19 rgb) + `run-A-attempt1.log`.
  2. **Attempt 2 (09:37:08Z–~09:41:5xZ, #221):** **chết cùng reboot #41** giữa stab15-t1. Evidence: `headed-parity-runA-retry2-partial` (5 rgb) + `run-A-attempt2.log`.
  3. **Attempt 3 (09:43:01–09:55:00Z, #222):** probe FAIL — waitIdle timeout comb-seek2 09:54:57Z + **renderer crash 09:52:56Z** (crashpad `.dmp` ghi lỗi `Disk quota exceeded` — EDQUOT thoáng qua, xem dưới; không mất bằng chứng). Probe exit=2. Evidence: `headed-parity-runA-attempt3` (20 rgb) + `run-A-attempt3.log`.
  4. **Attempt 4 (09:59:58–10:09:15Z, #222):** chạy bằng `bash run257.sh A &` (**DETACHED — sai lầm**): cả cây tiến trình (run257.sh + probe + vite + Chrome) bị giết lặng ~10:09:15Z, **không log HARNESS, không exit code** (log dừng ở seek1 raw 10:09:14Z; crashpad "ptrace: No such process" 10:09:16Z). **Bài học đứng mới: KHÔNG bao giờ chạy run bằng `&` detached — chỉ chạy qua exec có runtime theo dõi (attempt 3/5 chạy kiểu đó đều hoàn thành/chết có log đầy đủ).** Evidence: `headed-parity-runA-attempt4` (19 rgb) + `run-A-attempt4.log`.
  5. **Attempt 5 (10:15:49–10:43:26Z, #222):** **TREO — node sống, Chrome chết, CDP treo:** waitIdle TIMEOUT ở noisy720/d05 (denoise tái kiểm, seek-based) 10:25:36Z → wrapper chịu lỗi log cảnh báo và tiếp tục → treo trong raw-wait/CDP (`evalJs` không timeout — bare await treo vô hạn khi Chrome chết) — **17 phút im lặng, load 0,07**; worker kiểm kẹt 10:42Z; P1 kill 10:43:26Z (**exit=143**). Dữ liệu attempt 5 vẫn dùng được (§3/§4 — đầy đủ snapshot shaky + FPS sạch nhất). Evidence: `headed-parity-runA-attempt5` (15 rgb) + `run-A-attempt5.log`. Orphan sau kill (tee, watch-flag, vite :5560, Xvfb :196) đã kill sạch 10:44:01Z (port 5560/9660 FREE).
- **Mẫu chung (quan trọng cho 258):** cả 5 attempt đều chết ở **phase seek (snapshot không-phát: comb-seek, noisy/d05)** — snapshot phát (shaky/static) luôn qua. Nghi ngờ: seek trên clip comb/noisy + deinterlace làm renderer/Chrome chết hoặc preview không bao giờ ngủ; CDP `evalJs` không timeout nên treo vô hạn thay vì fail nhanh. Xem §8.1.
- **Build:** run A (time) `index-DADCQ5Ks.js` 1.812.256 B md5 `6d3aec53dc0e029341b848e8377afc7c` (khớp 256; build exit=0 cả 5 attempt — build không phải vấn đề). **Build cuối (sau khi chốt MODE=frame, 10:44:59Z): `index-CRvYlVlt.js` 1.811.983 B, md5 `5f134995b367bd5c2fdd30239df4fc2e` — byte-identical với bundle cuối 256.** Gate CLEAR 10:44:20Z trước flip.
- **tsc:** exit 0 (chạy trong `npm run build` = `tsc && vite build`, build exit=0; log `build257-final.log` không lỗi).
- **Unit tests: 145/145 PASS** (245–256: 15+10+14+5+7+17+12+7+14+11+17+16; FAIL=0; `tests257.log`). 0 "not ok".
- **Click-test (trên bundle cuối frame):** attempt 1 FAIL — `HARNESS LỖI: timeout chờ app mount` 10:50:53Z (vite lên 10:46:46Z, chờ ~4 phút, last=null — CDP/app-mount không phản hồi; cùng họ lỗi với probe attempt 5). **Attempt 2: 8/8 PASS (10:51:37Z, exit 0)** — B0 setup / B1 khử nhiễu (pixel diff 0,6058, 15,97% đổi; alpha 0,485028) / B2 chống rung (pixel diff 0; zoom plan 1,023, Applied 1) / B3 tắt xem trước (pixel về khung gốc, diff 0) / B4 bật lại / B5 khử răng cưa / B6 preset Cân bằng / H9 0 lỗi trang.
- **EDQUOT thoáng qua:** 09:52:56Z crashpad không ghi được `.dmp` (`Disk quota exceeded`) trong lúc renderer crash (att3); kiểm ghi 09:57Z OK (cả hidden_files lẫn /tmp). `df` còn 48G; `workspace/goals` ~74,3G. **Đã giải phóng:** 3 profile Chrome đợt 256 (667M) lúc 08:41:24Z; `chrome-userdata` (~222M) xóa sau mỗi attempt 257. Không mất bằng chứng nào do quota đợt này.
- **Timeline (Z 08/12):** mở đợt 08:35:51 → DECODE 08:48:40–09:20:18 (GO giả v1 08:50:20) → run A att1 09:22–09:36 (fail seek1) → att2 09:37–09:41 (reboot #41 giết) → att3 09:43–09:55 (fail seek2 + crash) → att4 09:59–10:09 (detached, giết lặng) → att5 10:15–10:43 (treo seek, kill exit 143) → worker kiểm kẹt 10:42 → flip frame + rebuild 10:44–10:45 (md5 khớp) → tests 145/145 10:45 → click-test att1 fail 10:50, att2 8/8 PASS 10:51 → LIMITS viết 10:52Z, .done + paths ngay sau.
- **Probe:** 0/5 attempt hoàn thành manifest (att1/3/5 chết có log exit=2/143; att2 chết theo reboot; att4 giết lặng). Snapshot shaky/static 25/25 pass trong att3/att5 (mọi snapshot phát đều PASS validity-gate sau ≤3 attempt).

## §8. Nợ + đề xuất cho 258

1. **Probe chết hệ thống ở phase seek/denoise (5/5 attempt run A) — sửa gốc trước khi chạy lại A/B:** (a) timeout cho MỌI `await cdp.evalJs` (hiện bare await treo vô hạn khi Chrome chết — att5 treo 17 phút); (b) ghi manifest TĂNG DẦN (sau mỗi snapshot) để kill lặng không mất dữ liệu (partial-manifest trong catch không cứu được SIGKILL); (c) điều tra vì sao Chrome/renderer chết ở seek comb/noisy + deinterlace (nghi GPU/Vulkan — log có `vkCreateInstance failed` — hoặc OOM); (d) tách phase seek/denoise ra khỏi probe chính nếu cần.
2. **A/B time vs frame + MAE stab10 vẫn chưa xong — chạy lại khi probe đã sửa gốc (mục 1); H1 vẫn mở.** Không chạy lại attempt kiểu cũ (đã chứng minh 5/5 fail ở cùng phase).
3. Seek-compare 5,71/6,00/6,22 chưa đo lại được đợt này (chỉ có rgb seek1 ở att3/att4, không manifest).
4. **O8 trên bundle cuối frame-2 chưa chạy đợt này** (T8 chạy FULL PASS trên bundle time 6d3aec53 lúc 10:36–10:38Z) — T8/parent quyết chuỗi O8 7 → 8 (giữ 7 chờ chạy lại trên frame-2, hoặc tính lần pass trên bundle time).
5. **Disk quota sát trần** (`workspace/goals` ~74G; EDQUOT thoáng qua 09:52:56Z) — dọn profile Chrome cũ các đợt 250–255 (~4–5G) hoặc tăng quota trước đợt 258; mỗi run headed ~222M profile + ~250M dữ liệu.
6. **Dị thường `tracked=1`** (trajectory reset muộn — trackDelta 19–31 nhưng tracked=1; validity-gate retry thường cứu được) — điều tra gốc ở 258.
7. Nợ đứng: backfill claimed bị revert (T1-255 quyết cơ chế); file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` chưa quyết số phận; RAW_FN snapshot phát vẫn overshoot rawCt (8–11/23 đúng ở 256; att5: nhiều snapshot rawCt lệch 0,1–0,5 s) — cần settle-wait hoặc đọc frame trực tiếp nếu cần ct chính xác tuyệt đối.

## §9. Stage (3 cờ + dữ liệu)

- `docs/PHASE9_ROUND257_P1_LIMITS.md` — file này.
- `docs/PHASE9_ROUND257_P1_LIMITS.md.done` — 0 B.
- `~/workspace/repo-1-push/paths-loop/phase9-round257-p1.txt` — NUL-delimited, trailing NUL.
- Nguồn đổi (2 entry): `docs/PHASE9_ROUND257_P1_LIMITS.md`, `docs/PHASE9_ROUND257_P1_LIMITS.md.done`. **Source sản phẩm net-zero so với 256** (`stabilizePreview.ts` / `preview.tsx` không đổi nội dung — MODE flip round-trip; bundle cuối byte-identical 256) nên không đưa thêm file repo-1 nào.
- Dữ liệu (hidden_files/round257-p1/): probe-257-p1-parity.mjs (skip-per-snapshot + waitIdle chịu lỗi + partial manifest), compare-257-p1.mjs, compare-257-p1-seek.mjs, exp-traj257.py, means-257-p1.py, skip-257-p1.py, eperm-retry.mjs (bản gốc round173-t0), clicktest-enhance-preview257-pipe.mjs (sửa ROOT qua P1_REPO), run257.sh, run-heavy257.sh, run-tests257.sh, gate257.sh, watch-flag257.sh, wait-decode257.sh + wait-decode257b.sh, run-A-attempt1.log / -attempt2.log / -attempt3.log / -attempt4.log / -attempt5.log, build257-runA-attempt1..5.log, build257-final.log, tests257.log, clicktest257-attempt1.log (FAIL app-mount timeout) + clicktest257-attempt2.log (8/8 PASS), headed-parity-runA-failed / -retry2-partial / -attempt3 / -attempt4 / -attempt5 (rgb + p1-chrome.log + p1-vite.log; chrome-userdata đã xóa để giải phóng quota).
- KHÔNG PUSH. Chờ user nhắn "push đi" từ main chat.
