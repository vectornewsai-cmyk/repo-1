# PHASE9_ROUND207_P4_LIMITS.md — P4 đợt 207 (kiểm chứng độc lập: parity harness + chủ N2a)

**Đợt:** 207. **Luồng:** P4 — kiểm chứng độc lập: parity harness — N2a giữ CHƯA + N12a-wide + longA + mirror R3.
**Trạng thái:** ĐÃ ĐÓNG. **Verdict: CHẤP NHẬN CÓ ĐIỀU KIỆN** — harness 54/55 cả hai lần chạy (chỉ N2a, lần CHƯA thứ 11, bit-identical đợt 206); N12a-wide 20/20; longA-207 CẢ BA PASS CHƯA theo luật cụm (normal 13 + normal-long 23 + hog 24 cụm); N11b CHƯA cả hai pass normal (5.740 ms / 10.278 ms); mirror R3 đã vào harness, xác minh là no-op trên fixture (r3_active_count = 0 mọi case).
**Nguồn quyết DUY NHẤT:** aggregate 206 THẬT `docs/PHASE9_ROUND206_LIMITS.md` (76.523 B, md5 843864a9, §14.2 parent 25 quyết (a)–(s), ĐIỀN SẴN lần 21); aggregate 205 THẬT 74.724 B, md5 ba445baa; aggregate 204 THẬT 53.362 B, md5 9e93a3cc, §14.2 SẠCH (lần sạch thứ mười). KHÔNG trích bản giả aggregate 204 (57.310 B, md5 140c0a53).
**Đợt thứ 17 theo hướng mới** (lệnh user 15:03 25/11): Editing Core — parity preview/render. Nhiệm vụ theo (r)-206 (4): (1) N2a GIỮ CHƯA (A) — P4 là owner; (2) N12a-wide trên headed JSON P1-206; (3) phán longA theo luật cụm (a5)-206; (4) mirror R3 (quy tắc răng cưa P2-206) vào harness.

## §1. N2a — GIỮ CHƯA lần thứ 11 liên tiếp (quyết (A) (a4)-205/(a4)-206; owner: P4)

- **Verdict: CHƯA ĐẠT — GIỮ NGUYÊN, không nới bar, không hạ RECORD, không sửa code để ép N2a.**
- Số đo (cả hai lần chạy harness 207, **bit-identical đợt 206 chạy 2** — float == float):
  | Thước | Bar | Đo được | Kết quả |
  |---|---|---|---|
  | worstErr | ≤ 0,5 st | **0,39800236722239146 st** | ĐẠT |
  | worstAM | ≤ 0,35 | **0,533859756390392** | **RỚT** |
  | worstSB | ≤ 0,25 | **0,16009137668798298** | ĐẠT |
- Chi tiết: +12 domFreq 889 Hz err +0,176 st AM 0,453; −12 domFreq 215 Hz err −0,398 st AM 0,525. W = 0,08; SAW_GAIN_COMP = 1,1627906976744187 (không đổi).
- Chuỗi CHƯA: đợt 197–206 là 10 lần, đợt 207 là **lần thứ 11**. Không có thay đổi nào ở code pitch (P1-207 KHÔNG SỬA CODE — xem §6) nên N2a đứng yên là đúng kỳ vọng, không phải hồi quy.

## §2. Harness parity 207 — CHẠY 1 + CHẠY 2: CẢ HAI 54/55 ĐẠT (chỉ N2a)

- **Chạy 1:** 15:16:49.855Z, report `hidden_files/parity207/parity207-report.json` (bản sao `round207-p4/parity207-report-run1.json`). **Chạy 2:** 15:46:38.878Z (bản sao `parity207-report-run2.json`). Cả hai: **54/55 ĐẠT, 11 GHI NHẬN, CHƯA ĐẠT duy nhất N2a-pitch-artifact-440** (log `round207-p4/scratch/parity207-run1.log` / `parity207-run2.log`).
- Runner exit = 1 cả hai lần — hành vi thiết kế khi có case CHƯA (không phải lỗi chạy); report JSON ghi đủ 66 result (xem F-207-P4-2).
- **Diff chạy 2 vs chạy 1 (66/66 result, 0 verdict đổi):** chỉ (a) `generatedAt`; (b) N13 note + khóa mới `limits_has_fps_claim: 0` (P2-207 đã đóng — xem §7); (c) 4 timing ffmpeg wall-clock ở N11b (0,38→0,319; 1,579→1,442; 1,584→1,522; 1,643→1,331 s — timing, không verdict). Mọi số verdict khác bit-identical.
- Các case chính (cả hai lần chạy, bit-identical đợt 206):
  | Case | Verdict | Số chính |
  |---|---|---|
  | N2a-pitch-artifact-440 | CHƯA | worstAM 0,534 > bar 0,35 (§1) |
  | N12a-psola-sim | ĐẠT | worst_err_acorr_m12_st 0,05419; worst_AM 0,322 |
  | N10-deint-motion | ĐẠT | MAD199avg 6,101483410493827; R_rel worst 0,07355428585727576 |
  | N5b-deint-vertical-blend | ĐẠT | MAD199avg 6,810356867283951; R_rel worst 0,10869459260398334 |
  | N7-reverse-audio-longclip | ĐẠT | `wiring_counters_mentions` 42 (cả hai lần — trạng thái cuối; P3 sửa `reverseAudioWiring.ts` 15:03Z, TRƯỚC chạy 1 bắt đầu 15:13:10Z) |
  | N13-fps-source-media | GHI NHẬN | `fps_field_in_media_ts` = 1; `limits_has_fps_claim` = 0 (LIMITS P2-207 không có dòng claim fps — xem §7) |
- **Rollover 206→207:** 10 file `parityHarness206*.ts` + test + 2 runner → 207 (script `round207-p4/scratch/rename206to207.py` + `patch207.py`); header "đợt 206 P4" → "đợt 207 P4"; `tsconfig.json` exclude thêm `parityHarness207.test.ts`. Lưu ý: `seekFile206` chứa "File206" hoa nên rename không đổi — patch207 xử lý riêng (`seekFile206`→`seekFile207`).
- **Test harness: 39/39 PASS** (35 cũ + 4 mới R3 — xem §2.1). **`npx tsc --noEmit` (apps/web): 0 lỗi** — chạy trước harness chạy 1 và chạy cuối 15:47:43Z trên đúng cây chạy 2 đã đo; W1 vắng cả trước lẫn sau (xem §9).

### §2.1 Mirror R3 (quy tắc răng cưa P2-206) vào harness — XONG, xác minh là no-op trên fixture

- Quy tắc R3 (P2-206, đã ship): σ̂ đưa vào k = σ̂_H khi σ̂_H ≤ 11,15 VÀ V−H > 8 VÀ frame ≥ 3; hằng số `DENOISE_ADAPTIVE_K_COMBING_H_MAX = 11,15`, `DENOISE_ADAPTIVE_K_COMBING_VH_MIN = 8`, `DENOISE_ADAPTIVE_K_COMBING_MIN_FRAME = 3`; hàm `denoiseSigmaForAdaptiveKCombing` trong `enhancePreview.ts`.
- Việc làm (script `round207-p4/scratch/mirror-r3-207.py`): helper mới `sigmaHatHVBandFromRgba(data, w, h)` trong `parityHarness207-core.ts` — đúng estimator production (3 dải y ≈ 0,2/0,5/0,8 chiều cao, mỗi dải 12 dòng, `meanAbsLumaNeighborDiffHV` + /1,3); khung w<4 hoặc h<36 → {null, null}; re-export từ entry `parityHarness207.ts`. Áp dụng tại 3 điểm plan trong `parityHarness207-denoise.ts` (warmup f=0/1/2, flat15 f=0..3, P2-flat15 f=2) + k báo cáo dùng σ̂ sau R3; deint.ts N5b, deint-motion.ts N10, psola.ts R_rel σ: k + warmup dùng sigmaForK, vbW GIỮ σ̂ đã hold (đúng production — `enhancePreview.ts:1220`). Thêm khóa số mới vào report: `sigma_for_k_f*`, `sigma_h_f*`, `v_minus_h_f*`, `r3_active_count` / `r3_active_f*`.
- **Kết quả xác minh: `r3_active_count` = 0 ở MỌI case cả hai lần chạy** (max = 0); V−H lớn nhất trên fixture harness là 3,26 (N10 f3), xa dưới ngưỡng 8. Mirror đúng luật nhưng fixture harness không có răng cưa đủ mạnh để kích hoạt — bằng chứng kích hoạt R3 nằm ở probe P2-207 (phẳng + răng cưa, xem §7), không phải harness (xem F-207-P4-4).
- **4 test mới** trong `parityHarness207.test.ts` (fixture `checkerFrame` bàn cờ ±8 và `combingFrame` răng cưa thuần ±20): HV bằng tính tay từ hàm production từng dải; 9 trường hợp biên của `denoiseSigmaForAdaptiveKCombing` (đủ 3 điều kiện → σ̂_H; H>11,15 / V−H=8 / frame<3 / frame undefined / thiếu H / thiếu V−H → σ̂ gộp; combined null → null; răng cưa thuần → 0).

## §3. N12a-wide — 20/20 trên headed JSON P1-206; bằng chứng độc lập thực chất 40 điểm

- Nguồn: `hidden_files/round206-p1/chrome-2026-11-28T11-49-11-642Z.json` (46.141 B, md5 `26cf9787…`) — P1-207 KHÔNG publish JSON mới (xem §6), P4 dùng JSON P1-206 theo giao (r)-206 (4). Script `round207-p4/scratch/wide-rederive-207.mjs`, log `wide-rederive-207.log`.
- **Kết quả: run1 + run2 đều 10/10 kết hợp | band 10/10 | WIDE 10/10 — tổng 20/20.** maxAM 0,240; max|errSt| 0,03; max|errStWide| 0,03; minus12Fallback = false; non-m12 band-only 70/70. **Số y hệt đợt 206 từng số.**
- Caveat đứng (như đợt 206): file 206 run2 == run1 từng số cả 2 curve → thực chất **40 điểm độc lập** (4 file × 10), không phải 70. Đối chiếu thêm bằng python: 4 file P1-204, mỗi run 10/10, tổng **70/70 trên 7 run**.

## §4. longA-207 — normal 13 cụm + normal-long 23 cụm + hog 24 cụm, CẢ BA CHƯA theo luật cụm (a5)-206

- Luật phán (a5)-206 GIỮ NGUYÊN: verdict chính theo góc đầy đủ (dense); góc thưa 100 ms chỉ đối chiếu; luật cũ 201 cũng ghi để so sánh. Nguồn: 3 JSON headed của P3-207 (`hidden_files/round207-p3/audio-probe-207-longA-300s-gop300-720p-{normal,normal-long,hog}.json`); phân tích độc lập bằng `round207-p4/scratch/probe207-n11.mjs` (kết quả tổng hợp `round207-p4/probe207-n11.json`, log `probe207-n11-all2.log`) + dive `longA207-dive-207.mjs` (JSON cụm `round207-p4/longA207-clusters.json` + `longA207-hog-clusters.json`).
- **Bảng verdict:**

  | Pass | Records / in-pass | S2 med / p90 / max | Vượt bar (dense) | Cụm dense / thưa | Verdict |
  |---|---|---|---|---|---|
  | normal (90 s) | 2286 / 2021 | 0,148 / 0,381 / **0,663** | 65 mẫu | **13 / 11** | **CHƯA** |
  | normal-long (150 s) | 3729 / 3452 | 0,200 / 0,415 / **0,715** | 85 mẫu | **23 / 17** | **CHƯA** |
  | hog (150 s) | 1616 / 1281 | 0,263 / 0,496 / **3,485** | 98 mẫu | **24 / 22** | **CHƯA** (số riêng xác minh R2) |

- **Mẫu cụm — cùng mẫu "1 lần đóng băng vật lý bị tách thành nhiều cụm" như 204/205/206:** normal gom ở playhead đóng băng 290,4/290,3 (cụm 1–5), 280,6 (cụm 7–9), 259,9 (cụm 10), 250,4 (cụm 11–13); normal-long gom ở 290,4, 280,5, 270,5, 260,4/260,3, 250,4, 240,4, 220,4 (cụm 15–22, 8 cụm tại cùng một playhead 220,4), 217,3; hog gom ở 288,5 (cụm 2–8), 279,5/279,4 (cụm 9–18), 270,2 (cụm 20–22) + 4 cụm đơn lẻ (293,6 drift 1,396; 275,5 drift 3,485; 264,8 drift 0,707; 258,3 drift 0,911). Hầu hết drift vượt bar chỉ nhỉnh trên bar (−0,50..−0,63), trừ hog (max 3,485).
- **Im lặng RMS=0 — TIẾN BỘ LỚN so với đợt 206:** normal-long **0 lần RMS=0 trong pass**; normal dài nhất trong pass chỉ n=1 (dài nhất toàn file 264 record, 9,53 s, ph=None — là im lặng chờ decode ĐẦU pass, trước mẫu sounding đầu tiên, không phải đóng băng giữa pass); hog trong pass tối đa 2 record. Đợt 206 còn 6,5 s + 4,2 s im lặng giữa pass (normal) — đợt 207 không còn im lặng giữa pass nào. Các cụm đợt 207 là dao động drift tại playhead đóng băng (bin FFT), không phải im lặng.
- **holdBranchRestart = 0 ở CẢ BA pass** (đợt 206: 1/pass). Đây là hệ quả đúng của R2 (xem §8): preload đã bao phủ rebuild nên không còn đóng băng sau rebuild để hold-branch restart phải sửa; `holdLoopRestart` normal 47, normal-long 75, hog 84; `windowRebuilds` normal 2, normal-long 5, hog 4.
- **Đuôi pass 206-P2 (rebuild thứ hai cắt cụt ở ph < 250,5) — ĐÃ ĐÓNG:** pass normal-long 150 s đi qua vùng ph 250,5 với 0 record RMS=0 (P3-207 §3.3; P4 tái tính độc lập: 0 lần RMS=0 trong pass trên toàn bộ normal-long).
- Verdict longA-207: **CHƯA ĐẠT** (normal là pass verdict chính; normal-long là pass dài xác minh đuôi 206-P2; hog là số riêng xác minh R2 dưới tải vọt, không phải verdict chính).

## §5. N11b decode — normal CHƯA (5.740 ms), normal-long CHƯA (10.278 ms); điểm tải ~1 VẪN CHƯA CÓ

- Bar: decode cửa sổ đầu ≤ 5.000 ms (theo `lastWindowDecodeMs` đầu tiên trong JSON probe headed, thước P4 dùng từ đợt 200).
  | Pass | Decode đầu (lastWindowDecodeMs) | Các giá trị khác nhau | Load mở → giữa/cuối | Verdict |
  |---|---|---|---|---|
  | normal | **5.740 ms** | [4939, 5740, 8815] | 1,52 → 7,63–7,90 | **CHƯA** (+740 ms) |
  | normal-long | **10.278 ms** | [3916, 4926, 7120, 7917, 10278, 11796] | 5,58 → 1,64 | **CHƯA** |
  | hog | 13.903 ms | [110, 284, 578, 13903, 57413] | — (tải vọt cố ý) | CHƯA (số hog, không phải bar chính) |
- **Điểm tải ~1 VẪN CHƯA CÓ (caveat (a6)-206 đứng):** P3 chờ load1 < 1,5 rồi mới chạy pass normal (load mở 1,52) nhưng tải vọt lên 7,63–7,90 giữa/cuối pass (các luồng khác chạy song song); normal-long mở đã 5,58. Chưa có điểm decode nào đo ở điều kiện tải ~1 suốt pass.
- **Hai thước "load cửa sổ đầu" khác nhau — ghi rõ để khỏi nhầm:** log P3-207 ghi "load cửa sổ đầu 8278 ms" (normal) / "11895 ms" (normal-long) là thời gian ctxT từ click tới `loaded=1`; số P4 dùng (5.740 / 10.278 ms) là `lastWindowDecodeMs` đầu tiên trong JSON probe. Cả hai đều > bar 5.000 ms trên pass normal — kết luận CHƯA không phụ thuộc thước nào.
- `holdMaxSec`: normal 2,972 s; normal-long 3,701 s; hog 5,010 s. `preloadSecUsed`: normal 18,63; normal-long 10,852; hog 20 (xem §8).

## §6. P1-207 đối chiếu — gap parity đảo chiều KHÔNG ĐỔI (2,73 dB exact); KHÔNG SỬA CODE

- P1-207 (`docs/PHASE9_ROUND207_P1_VOICEFX_LIMITS.md`): **ĐẠT — KHÔNG SỬA CODE.** Đo lại trên cùng 243 khung giọng thật: render maianh **−0,35** / pooled **−0,64**; preview maianh **2,38** / pooled **0,20**; gap maianh **2,73 dB** (pooled 0,84) — giống hệt đợt 206 từng số, cả hai đường vẫn DƯỚI bar 3 (preview biên 0,62; render biên 3,35). Test **90/90**, tsc 0 lỗi, vite build PASS, render-server self-test PASS.
- **P4-207 CHƯA báo artefact thật** nên P1 không kẹp depth lượt 2 (đúng giao (r)-206 (1)). P1 không publish headed JSON mới — P4 dùng JSON P1-206 theo giao (xem §3). P1 kiểm W1 9 lần, mọi lần đều vắng cả hai đường (ghi nhận, không phải phán của P4).

## §7. P2-207 đối chiếu — KHÔNG ĐỔI HẰNG SỐ NÀO; guard 11,5 GIỮ; σ̂_H KHÔNG CHỆCH

- P2-207 (`docs/PHASE9_ROUND207_P2_LIMITS.md`, 16.388 B): **Verdict: KHÔNG ĐỔI HẰNG SỐ NÀO.** Guard mặc định GIỮ 11,5; R3 GIỮ NGUYÊN (không sửa trigger, không sửa hằng số).
- Hiệu chuẩn C1: σ̂_H/σ_Y ≈ **0,99–1,00** trên footage phẳng — σ̂_H là ước lượng không chệch của nhiễu Y, không có hiệu chuẩn nào cần áp vào k. σ̂_H/alls ≈ 0,50–0,56 chỉ là thang của alls (σ_Y/alls cũng chỉ ≈ 0,50–0,56). Trên 7 khung texture, σ̂_H/alls 0,71–0,79 → σ̂_H/σ_Y ≈ 1,29–1,44 (texture làm σ̂_H đánh giá cao — không sửa, vì "sửa" về alls sẽ làm k lớn gấp ~1,8×).
- Tái lập R3: tally 53 nhóm **41 → 42, tái lập từng số**; 7 khung CHƯA → ĐẠT **7/7** (R 0,005–0,049, không đổi); w4s-s12/s15 f4/f5/f10/f11 delta **+0,000 cả 8 khung**.
- Ứng viên C2 (đánh giá probe-side, KHÔNG đổi code): V1 (k = σ̂_H/0,55) **BÁC** (tally 35, 7 khung 1/7); V2 (VH_MIN 8→7) trung lập (tally 42, không ship); V3 (V1+V2) **BÁC** (tally 33).
- An toàn R3: V−H trên phẳng ≈ 0 (0,04–0,20, R3 cần > 8) — footage phẳng nhiễu cao không bao giờ kích hoạt R3. Phẳng + răng cưa: s10 d=1 V−H 10,09 KÍCH; s15 d=2 V−H 7,84 không kích (dưới 8 — ca biên); s25 d=2 V−H 10,72 nhưng σ̂_H > 11,15 → không kích.
- Hệ quả cho harness: P2 không đổi hằng số nào nên mirror R3 trong harness (§2.1) dùng đúng hằng số đã ship; N10/N5b bit-identical đợt 206 là đúng kỳ vọng. N13: LIMITS P2-207 **không có dòng claim fps** (`limits_has_fps_claim` = 0) — fps headed là probe riêng của P2, P4 chỉ kiểm file/code + LIMITS, không đo lại độc lập.

## §8. P3-207 đối chiếu — ADAPTIVE PRELOAD R2 ĐÃ SHIP; 0 im lặng rebuild; N11b KHÔNG ĐẠT

- P3-207 (`docs/PHASE9_ROUND207_P3_LIMITS.md`, 23.161 B): **Verdict: ADAPTIVE PRELOAD R2 ĐÃ TRIỂN KHAI VÀ ĐO ĐƯỢC.** Code: hàm thuần `adaptivePreloadSec(lastDecodeMs)` (preload = 2×decode + 1 s, sàn 5 s, trần 25 s); trigger rebuild dùng preload thích ứng theo slot (`slot.preloadFallback20 ? 20 : adaptivePreloadSec(slot.lastDecodeMs)`); leo thang sang dự phòng cố định 20 s nếu decode wall > preload đã trigger; counter mới `preloadSecUsed` / `preloadR2Triggers` / `preloadFallbackTriggers` / `preloadEscalations`; snapshot `windows[]` thêm `preloadSec` + `preloadFallback20`. File đổi: `apps/web/src/lib/reverseAudioWiring.ts` (mtime 15:03Z — TRƯỚC harness chạy 1, nên cả hai lần chạy harness đều đo đúng code R2).
- Bao phủ R2: **11 rebuild trên 3 pass headed, 0 lần im lặng rebuild ≥ 0,1 s** (đối chiếu 3,94 s + 2,97 s ctxT ở đợt 206); R2 bao phủ **10/11 lần decode hoàn tất theo wall**, 1 lần trượt (decode 57,413 s dưới hog — vượt cả trần 25 s) đã leo thang đúng luật sang dự phòng 20 s. P4 tái tính độc lập từ JSON thô: normal-long + normal 0 lần RMS=0 trong pass; hog trong pass tối đa 2 record — **khớp claim 0 im lặng của P3**.
- Counter P4 đọc từ JSON (khớp P3): normal `preloadR2Triggers` 3, `preloadFallbackTriggers` 0, `preloadEscalations` 0, `preloadSecUsed` 18,63; normal-long 6 / 0 / 0 / 10,852; hog 1 / 3 / 1 / 20. `holdBranchRestart` = 0 cả ba pass (xem §4).
- **N11b: KHÔNG ĐẠT** — decode cửa sổ đầu 5.740 ms (bar 5.000 ms, vượt 740 ms); tải ~1 KHÔNG giữ được suốt 90 s ghi (mở 1,52 → cuối 7,90) — caveat (a6)-206 vẫn đứng. P4 tái tính độc lập: 5.740 ms (khớp từng số — xem §5).
- Test: 5 test mới + reverse cũ 123/123 = **128/128 PASS**; `npx tsc --noEmit` 0 lỗi; `npx vite build` PASS. Schedule-ahead GIỮ nợ tùy chọn, ưu tiên thấp (không triển khai đợt này).

## §9. W1-ACTIVE — P4: 0 chồng lấn quan sát được; PHÁN CUỐI CHỜ T4-207 CÔNG BỐ windows.md (T10 đối chiếu lại)

- P4 kiểm CẢ HAI đường (`~/workspace/repo-1/W1-ACTIVE` VÀ `~/workspace/goals/capcut-clone-video-editor/hidden_files/round207-t4/W1-ACTIVE`) trước mọi việc nặng, tổng cộng **11 lần kiểm** (14:55Z, 15:01:42Z, trước rename harness, trước test harness, trước wide-rederive, trước harness chạy 1 lúc 15:13:10Z, trước probe/dive longA, trước harness chạy 2 lúc 15:45:43Z, trước tsc cuối, sau tsc cuối 15:47:43Z): **mọi lần đều KHÔNG TỒN TẠI cả hai đường**. Job nặng cuối của P4 (tsc cuối) chạy SAU khi W1 đóng — đúng tiền lệ P4-206.
- **T4-207 chưa công bố `windows.md` lúc P4 đóng cờ (kiểm lần cuối 15:48Z — chỉ có `round206-t4/windows.md`).** P4 KHÔNG tự kết luận "0 vi phạm": phán cuối về vi phạm thuộc **T10-207 sau khi đối chiếu windows.md T4-207**. Ghi nhận: T2-207 tự báo 0 vi phạm (§6 T2, kiểm lần cuối ~15:35Z) và P1-207 tự báo không chồng lấn (9 lần kiểm) — đó là tự báo của các luồng, không phải phán của P4.
- Không có MEMORY.md "mất" mục nào được P4 phát hiện trong đợt này; P4 không sửa MEMORY.md (đúng quyết (s)-206: không khôi phục các mục đã demote hợp lệ).

## §10. Flag P4 đợt 207

- **F-207-P4-1 (probe script — đã sửa trong đợt):** `probe207-n11.mjs` mặc định (3 file normal/normal2/hog) **crash khi thiếu file normal2** — P3-207 không publish `normal2` mà publish `normal-long`; script `readFileSync` file không tồn tại → throw trước khi ghi JSON tổng hợp (lần chạy đầu chỉ xong pass normal, không ghi `probe207-n11.json`). Đã sửa bằng cách truyền đủ 3 file tường minh (normal, normal-long, hog); JSON tổng hợp đã ghi đầy đủ sau đó. Bài học: DEFAULTS nên lọc file tồn tại trước khi đọc (giao P4-208).
- **F-207-P4-2 (runner exit code — không phải lỗi):** `parity207-run.mjs` exit = 1 cả hai lần chạy vì có 1 case CHƯA (N2a) — hành vi thiết kế; report JSON vẫn ghi đủ 66 result. T10 đọc report, không đọc exit code.
- **F-207-P4-3 (dive log SIGPIPE — đã sửa trong đợt):** log dive hog đợt này (lần chạy trước) bị cắt ở dòng 72 do `tee | head -60` gây SIGPIPE — JSON cụm vẫn đầy đủ. Các lần dive sau đã redirect thẳng ra file, không pipe qua head.
- **F-207-P4-4 (mirror R3 no-op trên fixture — ghi nhận, không phải lỗi):** `r3_active_count` = 0 mọi case cả hai lần chạy; V−H lớn nhất trên fixture harness 3,26 < ngưỡng 8. Mirror đúng luật nhưng fixture harness không có răng cưa đủ mạnh để kích hoạt R3; bằng chứng kích hoạt nằm ở probe P2-207 (§7). Nếu muốn harness bắt được R3, cần fixture răng cưa thật (giao P4-208 cân nhắc, không bắt buộc).
- **Không có flag vi phạm W1 nào từ P4** (xem §9 — phán cuối chờ T4 windows.md).

## §11. Giao việc / nợ sang đợt 208

- **N2a (owner: P4):** GIỮ CHƯA lần 12 ở đợt 208 trừ khi P1 đổi code pitch. Không nới bar, không hạ RECORD, không sửa code để ép N2a (quyết (A) đứng).
- **longA:** phán theo luật cụm (a5)-206; normal vẫn là pass verdict chính. Nợ mở: drift vượt bar nhỏ (−0,50..−0,63) tại playhead đóng băng ở biên keyframe (290,4 / 280,6 / 260,4 / 250,4 / 220,4) — R2 đã hết im lặng nhưng chưa hết dao động drift; P3-208 cân nhắc có xử lý dao động này không (không phải im lặng, không phải đóng băng dài).
- **N11b:** cần điểm decode ở điều kiện tải ~1 suốt pass (caveat (a6)-206 vẫn đứng sau 2 đợt). P3-208: đo lại khi cửa slot yên thật sự rảnh, hoặc ghi rõ không đo được.
- **Mirror R3:** đã xong, không làm lại trừ khi P2 đổi hằng số R3/guard. Fixture răng cưa thật cho harness (F-207-P4-4) là nợ tùy chọn.
- **N13:** P2-207 không có claim fps — nếu P2-208 đo fps headed thì đối chiếu lại `limits_has_fps_claim`.
- **F-207-P4-1:** P4-208 sửa `probe207-n11.mjs` DEFAULTS lọc file tồn tại (hoặc đổi tên normal-long thành normal2 trong giao P3-208 để script mặc định chạy được).
- **T10-208:** đối chiếu windows.md T4-207 (phán vi phạm đợt 207) trước khi đóng aggregate 207; kiểm lại số đếm chờ push (xem §12).
- **Chờ push (tính đến lúc P4 đóng):** đợt 204+205+206 = 39 batch / 116 entry / 105 đường dẫn / 94 file mới (theo aggregate 206 THẬT) + đợt 207 (P4: 15 entry — xem §12; tổng đợt 207 do T10-207 tính sau khi đủ cờ).

## §12. Xác minh trích dẫn aggregate-206 của các luồng khác + batch P4-207

- **Trích dẫn aggregate:** P3/T2/T01/T5/T56-207 đều trích đúng aggregate 206 THẬT (76.523 B, md5 843864a9) + 205 THẬT (74.724 B, md5 ba445baa) + 204 THẬT (53.362 B, md5 9e93a3cc); mọi lần nhắc md5 `140c0a53` đều là cảnh báo KHÔNG trích bản giả aggregate 204 (57.310 B) — đúng. P1/P2-207 không trích số aggregate nào bằng md5 (không có gì sai để sửa).
- **(m) #140 (đối chiếu phụ từ T2-207):** FINAL = 1 (DƯƠNG) — đảo so với THÔ 0; n 64/70 → **65/71**; FULL180/B-#135 PENDING (chưa có boot #141 lúc T2 đóng 15:42Z).
- **Batch P4-207 (stage, KHÔNG push):** 15 entry — 11 file harness 207 (`apps/web/src/lib/parityHarness207*.ts` + `.test.ts`), `apps/web/tsconfig.json`, LIMITS này, 2 runner (`scripts/parity207-run.mjs`, `scripts/parity207-run-test.mjs`). Paths file NUL-delimited: `~/workspace/repo-1-push/paths-loop/phase9-round207-p4-parity.txt`. KHÔNG đưa binary vào batch (report JSON, log, probe JSON chỉ nằm ở hidden_files, không stage).
- **File đo / bằng chứng (hidden_files, không stage):** `round207-p4/parity207-report-run1.json` (100.708 B) + `parity207-report-run2.json` (100.698 B); `round207-p4/probe207-n11.json` + `probe207-n11-{normal,normal-long,hog}-only.json`; `round207-p4/longA207-clusters.json` + `longA207-hog-clusters.json`; scratch `round207-p4/scratch/` (rename206to207.py, patch207.py, mirror-r3-207.py, wide-rederive-207.mjs + .log, probe207-n11.mjs, longA207-dive-207.mjs, parity207-run{1,2}.log, probe207-n11-*.log, longA207-*-dive-207.log).
