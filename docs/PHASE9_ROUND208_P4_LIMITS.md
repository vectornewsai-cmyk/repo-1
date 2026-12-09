# PHASE9_ROUND208_P4_LIMITS.md — P4 đợt 208 (kiểm chứng độc lập: parity harness + chủ N2a)

**Đợt:** 208. **Luồng:** P4 — kiểm chứng độc lập: parity harness — N2a giữ CHƯA + N12a-wide + longA + sửa probe N11b + fixture răng cưa N12b.
**Trạng thái:** ĐÃ ĐÓNG. **Verdict: CHẤP NHẬN CÓ ĐIỀU KIỆN** — harness 55/56 cả hai lần (chỉ N2a, lần CHƯA thứ 12, bit-identical 206/207; mẫu số 56 vì thêm case mới N12b); N12b-combing-r3 ĐẠT cả hai lần (mới — F-207-P4-4 ĐÃ ĐÓNG); N12a-wide 20/20; longA-208 normal CHƯA (15 cụm) + hog CHƯA (32 cụm) theo luật cụm đứng (a5)-207, normal-long KHÔNG CHẠY (P3 chỉ chạy normal + hog — xem §4.2: theo chuẩn MOVING do P3 đề xuất thì normal gần như ĐẠT, chờ parent phán (a5)-208); N11b normal ĐẠT theo thước đứng (3.747 ms) nhưng có caveat (thước P3 5.060 ms vượt bar 60 ms + 1 im lặng rebuild 1,385 s wall / 0,911 s ctxT — hồi quy so với 207).
**Nguồn quyết DUY NHẤT:** aggregate 207 THẬT `docs/PHASE9_ROUND207_LIMITS.md` (99.166 B, md5 ff28ed36ab97a8ecde3233acc1b870b1, §14.2 parent 25 quyết (a)–(s), SẠCH lần sạch thứ mười một). Aggregate 206 THẬT (76.523 B, md5 843864a9, §14.2 parent, ĐIỀN SẴN lần 21); aggregate 205 THẬT (74.724 B, md5 ba445baa); aggregate 204 THẬT (53.362 B, md5 9e93a3cc, §14.2 SẠCH lần sạch thứ mười). KHÔNG trích bản giả aggregate 204 (57.310 B, md5 140c0a53).
**Đợt thứ 18 theo hướng mới** (lệnh user 15:03 25/11): Editing Core — parity preview/render. Nhiệm vụ theo (r)-207 (4): (1) N2a GIỮ CHƯA (A) — P4 là owner; (2) N12a-wide trên headed JSON P1-206 (đã có — đối chiếu lại vì P1-208 không đổi hằng số, không publish JSON mới); (3) phán longA theo luật cụm (a5)-207; (4) sửa `probe207-n11.mjs` DEFAULTS lọc file tồn tại (F-207-P4-1); (5) cân nhắc fixture răng cưa thật cho harness (F-207-P4-4) — ĐÃ LÀM (case N12b mới, ĐẠT).
**Reboot giữa đợt:** 18:27:55Z, boot mới `dca512b6` (#142 ỨNG VIÊN — T01-208 xác nhận số hiệu; #141 `77a13500` ĐÃ XÁC NHẬN theo (e)-207, marker 90) — xảy ra giữa phiên P4 (sau tsc/vite baseline, trước harness chạy 1); runtime restart đi kèm làm gián đoạn 1 lệnh chờ của P4 (chỉ sleep, không có side effect — đã kiểm lại trực tiếp). Các số đo code (tsc/vite/test/N12a-wide) không phụ thuộc boot; harness chạy 1–2 + longA chạy trên boot mới.

## §1. N2a — GIỮ CHƯA lần thứ 12 liên tiếp (quyết (A) (a4)-205/(a4)-206/(a4)-207; owner: P4)

- **Verdict: CHƯA ĐẠT — GIỮ NGUYÊN, không nới bar, không hạ RECORD, không sửa code để ép N2a.**
- Số đo (cả hai lần chạy harness 208, **bit-identical đợt 206 chạy 2 và đợt 207** — float == float):
  | Thước | Bar | Đo được | Kết quả |
  |---|---|---|---|
  | worstErr | ≤ 0,5 st | **0,39800236722239146 st** | ĐẠT |
  | worstAM | ≤ 0,35 | **0,533859756390392** | **RỚT** |
  | worstSB | ≤ 0,25 | **0,16009137668798298** | ĐẠT |
- Chi tiết: +12 domFreq 889 Hz err +0,176 st AM 0,453; −12 domFreq 215 Hz err −0,398 st AM 0,525. W = 0,08; SAW_GAIN_COMP = 1,1627906976744187 (không đổi).
- Chuỗi CHƯA: đợt 197–207 là 11 lần, đợt 208 là **lần thứ 12**. Không có thay đổi nào ở code pitch (P1-208 KHÔNG SỬA CODE — xem §6; P2-208 KHÔNG ĐỔI HẰNG SỐ — xem §7) nên N2a đứng yên là đúng kỳ vọng, không phải hồi quy.
- **N2a KHÔNG phải artefact đuôi dH3:** N2a là case sim pitch (2-delay) ở 440 Hz — không liên quan tới nợ "cắt quá nhẹ ở đuôi dưới" (24/243 khung dH3 < −10) của P1. P4 KHÔNG báo artefact thật nào về đuôi dH3 đợt này (xem §6) nên P1 không kẹp depth lượt 2 — đúng giao (r)-207 (1).

## §2. Harness parity 208 — CHẠY 1 + CHẠY 2: CẢ HAI 55/56 ĐẠT (chỉ N2a)

- **Chạy 1:** 18:41:30.241Z, report `hidden_files/round208-p4/parity208-report-run1.json`. **Chạy 2:** 19:25:51.529Z (bản sao `parity208-report-run2.json`). Cả hai: **55/56 ĐẠT, 11 GHI NHẬN, CHƯA ĐẠT duy nhất N2a-pitch-artifact-440** (log `round208-p4/scratch/parity208-run1.log` / `parity208-run2.log`). Tổng 67 result (56 verdict + 11 GHI NHẬN — mẫu số 56 vì thêm case mới N12b, xem §2.1; đợt 207 là 54/55 trên 66 result).
- Runner exit = 1 cả hai lần — hành vi thiết kế khi có case CHƯA (không phải lỗi chạy); report JSON ghi đủ 67 result (xem F-207-P4-2).
- **Diff chạy 2 vs chạy 1 (67/67 result, 0 verdict đổi):** chỉ 4 timing ffmpeg wall-clock ở N11b-decode-time-* (`ffmpeg_audio_only_decode_s`: chirp-70s 0,267→0,579; longA 1,304→1,571; polluted-load44 1,533→1,341; longB 1,152→1,234 s — timing, không verdict). Mọi số verdict khác bit-identical, kể cả `generatedAt` khác nhau là đương nhiên.
- Các case chính (cả hai lần chạy, bit-identical đợt 207 trừ N12b mới):
  | Case | Verdict | Số chính |
  |---|---|---|
  | N2a-pitch-artifact-440 | CHƯA | worstAM 0,534 > bar 0,35 (§1) |
  | N12b-combing-r3 | ĐẠT (MỚI) | r3_active_count 2/2 (xem §2.1) |
  | N12a-psola-sim | ĐẠT | worst_err_acorr_m12_st 0,05419; worst_AM 0,322 |
  | N10-deint-motion | ĐẠT | MAD199avg 6,101483410493827; R_rel worst 0,07355428585727576; r3_active_count 0 (V−H max 3,257) |
  | N5b-deint-vertical-blend | ĐẠT | MAD199avg 6,810356867283951; R_rel worst 0,10869459260398334; r3_active_count 0 (V−H max 1,576) |
  | N7-reverse-audio-longclip | ĐẠT | `wiring_counters_mentions` 42 (cả hai lần; `reverseAudioWiring.ts` không đổi — mtime 15:03:49Z đợt 207, xem §8) |
  | N13-fps-source-media | GHI NHẬN | `fps_field_in_media_ts` = 1; `limits_has_fps_claim` = 0 (LIMITS P2-208 không có dòng claim fps — xem §7) |
- **Rollover 207→208:** 10 file `parityHarness207*.ts` + test + 2 runner → 208 (script `round208-p4/scratch/rename207to208.py` + `patch208.py`); header "đợt 207 P4" → "đợt 208 P4"; `tsconfig.json` exclude thêm `parityHarness208.test.ts`. Lưu ý: `seekFile207` chứa "File207" hoa nên rename không đổi — patch208 xử lý riêng (như đợt 207).
- **Test harness: 40/40 PASS** (39 cũ + 1 mới N12b — xem §2.1). **`npx tsc --noEmit` (apps/web): 0 lỗi** — chạy trước harness chạy 1, chạy cuối 19:26:50Z trên đúng cây chạy 2 đã đo; W1 vắng cả trước lẫn sau (xem §9). **`npx vite build`: PASS** (baseline 35,10 s + cuối 9,05 s — lần cuối dùng cache).

### §2.1 N12b-combing-r3 MỚI — fixture răng cưa thật cho harness (F-207-P4-4 ĐÃ ĐÓNG)

- Vấn đề đợt 207 (F-207-P4-4): mirror R3 là no-op trên fixture cũ (`r3_active_count` = 0 mọi case cả hai lần chạy; V−H lớn nhất trên fixture harness 3,26 < ngưỡng 8) — harness không bắt được R3 kích hoạt; bằng chứng kích hoạt nằm ở probe P2-207, không phải harness.
- Việc làm đợt này: case mới `N12b-combing-r3` trong `sectionCombingR3()` (`parityHarness208-denoise.ts`, gọi từ main sau `sectionDenoise()`): 2 khung răng cưa thật qua ĐÚNG estimator production (`sigmaHatHVBandFromRgba` + `denoiseSigmaForAdaptiveKCombing` ở frame 3 ≥ MIN_FRAME 3):
  - Khung A (răng cưa thuần amp 20 — như `combingFrame` trong test): σ̂_H = 0, V−H = 30,769 → σ̂ vào k = 0 (k 0,471 → 0,998).
  - Khung B (răng cưa amp 10 + nhiễu Gauss σ=5, seed cố định 20802 — gần footage thật hơn): σ̂_H = 4,328, V−H = 11,015 → σ̂ vào k = 4,328 (k 0,825 → 0,998).
  - **Kết quả: `r3_active_count` = 2/2 cả hai lần chạy, bit-identical — ĐẠT.** (Khung B V−H thực đo 11,02, không phải ~15,4 ước tính tay — nhiễu cũng góp vào |Δ| dọc; vẫn > 8, kết luận không đổi.)
- **Test mới** trong `parityHarness208.test.ts` ("N12b fixture răng cưa thật..."): dựng cả 2 khung bằng đúng generator của harness (mulberry32 + gauss, nay export từ entry để test dùng được) và khóa R3 kích hoạt cả 2 khung (σ̂ vào k = σ̂_H ≠ σ̂ gộp). Test harness 40/40 PASS (39 cũ + 1 mới).
- Hệ quả: mirror R3 nay có bằng chứng kích hoạt NGAY trong harness (không còn chỉ no-op + probe P2). F-207-P4-4 ĐÃ ĐÓNG. Không làm lại trừ khi P2 đổi hằng số R3/guard.

## §3. N12a-wide — 20/20 trên headed JSON P1-206; bằng chứng độc lập thực chất 40 điểm

- Nguồn: `hidden_files/round206-p1/chrome-2026-11-28T11-49-11-642Z.json` (46.141 B, md5 `26cf9787…`) — P1-208 KHÔNG publish JSON mới (bản nháp §4 — P1 chưa đóng cờ lúc P4 đóng; xem §6), P4 dùng JSON P1-206 theo giao (r)-207 (4). Script `round208-p4/scratch/wide-rederive-208.mjs` (quét round208-p1 TRƯỚC, fallback 207/206/…/199 — chưa có file nào ở round208-p1 lúc chạy), log `wide-rederive-208.log`.
- **Kết quả: run1 + run2 đều 10/10 kết hợp | band 10/10 | WIDE 10/10 — tổng 20/20.** maxAM 0,240; max|errSt| 0,03; max|errStWide| 0,03; minus12Fallback = false; non-m12 band-only 70/70. **Số y hệt đợt 206/207 từng số.**
- Caveat đứng (như đợt 206/207): file 206 run2 == run1 từng số cả 2 curve → thực chất **40 điểm độc lập** (4 file × 10), không phải 70. Đối chiếu thêm bằng python: 4 file P1-204, mỗi run 10/10, tổng **70/70 trên 7 run** (không đổi từ 207).

## §4. longA-208 — normal CHƯA (15 cụm) + hog CHƯA (32 cụm); normal-long KHÔNG CHẠY

- Luật phán (a5)-207 GIỮ NGUYÊN: verdict chính theo góc đầy đủ (dense); góc thưa 100 ms chỉ đối chiếu; luật cũ 201 cũng ghi để so sánh. Nguồn: 2 JSON headed của P3-208 đã publish (`hidden_files/round208-p3/audio-probe-208-longA-300s-gop300-720p-{normal,hog}.json`); phân tích độc lập bằng `round208-p4/scratch/probe208-n11.mjs` (kết quả tổng hợp `round208-p4/probe208-n11.json`, log `probe208-n11-all.log` + `probe208-n11-{normal,hog}-only.log`) + dive `longA208-dive-208.mjs` (JSON cụm `round208-p4/longA208-normal-clusters.json` + `longA208-hog-clusters.json`).
- **Bảng verdict:**

  | Pass | Records / in-pass | S2 med / p90 / max | Vượt bar (dense) | Cụm dense / thưa | Verdict |
  |---|---|---|---|---|---|
  | normal (90 s) | 2403 / 2133 | 0,137 / 0,448 / **0,619** | 68 mẫu | **15 / 9** | **CHƯA** |
  | normal-long (150 s) | — | — | — | — | **KHÔNG CHẠY đợt này** (P3 chỉ chạy normal + hog; không có JSON normal-long) |
  | hog (150 s) | 2783 / 2534 | 0,200 / 0,452 / **1,589** | 155 mẫu | **32 / 27** | **CHƯA** (số riêng xác minh R2) |

- **Mẫu cụm — cùng mẫu "1 lần đóng băng vật lý bị tách thành nhiều cụm" như 204/205/206/207:** normal gom ở playhead đóng băng 300,4/300,3 (cụm 1), 290,5 (cụm 2), 280,5/280,4 (cụm 3–7), 270,5 (cụm 8–9), 260,5 (cụm 10–13), 250,4 (cụm 14–15); hog gom ở 290,1/290,0 (cụm 1–...), 285,6, 280,3/280,2, 279,0, 273,7/273,6, 260,7, 259,9/259,7, 256,4, 250,3, 244,1, 233,1 + vài cụm đơn lẻ (drift 0,978/1,489/1,589/1,504/0,911/0,863). Hầu hết drift vượt bar chỉ nhỉnh trên bar (−0,50..−0,64), trừ hog (max 1,589).
- **Im lặng RMS=0 — HỒI QUY so với đợt 207 (xem F-208-P4-3):** normal có **54 record RMS=0 LIÊN TIẾP trong pass** (t 58.692–60.077 ms, **1,385 s wall / 0,911 s ctxT**; ph đóng băng 270,5333) — im lặng rebuild thật giữa pass; hog trong pass tối đa 2 record (như 207). Đợt 207: normal-long 0 lần RMS=0 trong pass, normal dài nhất n=1, hog tối đa 2 — đợt 208 normal PHÁ tiến bộ đó. Chi tiết im lặng xem §4.1 (số wall/ctxT đã đối chiếu với P3-208 §4 — P3 tính 1.385 ms wall [sic, = 1,385 s] và 0,911 s ctxT, khớp P4 từng số).
- **holdBranchRestart: normal 1, hog 0** (đợt 207: 0 ở CẢ BA pass — normal-208 là pass đầu tiên có holdBranchRestart = 1 kể từ khi R2 ship; `holdLoopRestart` normal 38, hog 85; `windowRebuilds` normal 3, hog 6).
- **Normal-long KHÔNG CHẠY đợt này — P3-208 ĐÃ ĐÓNG (LIMITS 25.122 B, ~19:35Z), chỉ chạy 2 pass (normal + hog).** Không có JSON normal-long, không phải "chưa publish kịp". Pass normal-long (150 s, xác minh đuôi 206-P2 + đuôi 207) chuyển thành nợ đợt 209 (xem §11).
- Verdict longA-208: **CHƯA ĐẠT** theo luật đứng (a5)-207 (normal là pass verdict chính; hog là số riêng xác minh R2 dưới tải vọt, không phải verdict chính). Xem §4.2 cho chuẩn MOVING do P3 đề xuất (parent phán ở (a5)-208).

### §4.1 Im lặng rebuild 1,385 s wall / 0,911 s ctxT ở pass normal (F-208-P4-3 — HỒI QUY)

- Vị trí chính xác (tính độc lập từ JSON thô): 54 record RMS=0 liên tiếp, idx 1269..1322, t 58.692,3–60.077,4 ms; record sounding cuối trước đó t=58.674,7 ms (ph 270,5333, rms 0,1277), record sounding đầu sau đó t=60.088,5 ms (ph 270,5333, rms 0,1371) — khoảng lặng **1,385 s wall, 0,911 s ctxT** (ctxT trừ thời gian hold), playhead đóng băng suốt. P3-208 §4 tính độc lập cùng 54 record / idx 1269..1322 / ph 270,533333 — khớp từng số.
- Cơ chế (counters trước/sau khoảng lặng): `windowRebuilds` 0 → 1; `lastWindowDecodeMs` 3.747 → 9.528 ms; `preloadEscalations` 0 → 1; `holdBranchRestart` 0 → 1; `preloadSecUsed` 8,494 s (không đổi trong khoảng lặng). Đây là rebuild #1 của pass: decode 9.528 s VƯỢT preload R2 đã trigger (8,494 s) → leo thang đúng luật sang dự phòng 20 s (như thiết kế R2) — NHƯNG hold chỉ bao phủ ~8,5 s nên vẫn lọt 1,385 s wall / 0,911 s ctxT im lặng. R2 bao phủ 10/11 decode đợt 207; đợt 208 normal: rebuild #1 KHÔNG được bao phủ đủ.
- Đối chiếu: counters cuối normal — `preloadR2Triggers` 1, `preloadFallbackTriggers` 3, `preloadEscalations` 1, `preloadSecUsed` 20, `windowRebuilds` 3, `holdMaxSec` 2,659 s; hog — `preloadR2Triggers` 7, `preloadFallbackTriggers` 0, `preloadEscalations` 0, `preloadSecUsed` 18,804, `windowRebuilds` 6, `holdMaxSec` 3,779 s, `holdBranchRestart` 0. Hog 0 im lặng rebuild ≥ 0,1 s (tối đa 2 record) — R2 vẫn bao phủ tốt dưới tải vọt; vấn đề nằm ở decode dài 9,5 s của normal (không phải tải vọt).
- P3 log normal ghi `load cua so dau 5060ms` và `frozen rec 1507/2403`; `pfr: 0 rec` (0 record có partialFailReason — xem §8). Không chồng lấn W1 (pass chạy 19:02:38–19:04:19Z, sau khi W1c đóng ~19:00Z).
- Giao P3-209: điều tra vì sao decode cửa sổ #2 của normal lên tới 9.528 ms trong khi decode đầu chỉ 3.747 ms (cùng pass, tải ~1,2) và xem preload có cần trần cao hơn / leo thang sớm hơn không (xem §11).

### §4.2 Chuẩn MOVING do P3-208 đề xuất — P4 kiểm chứng độc lập, chờ parent phán ở (a5)-208

- P3-208 §6 (cờ `frozen` mới của recorder, khớp ph-bằng-mẫu-trước 100% record): drift vượt bar tập trung ở mẫu FROZEN (playhead đóng băng, C3-loop lặp đoạn 0,5 s → drift dao động hình răng cưa, biên ≈ 0,62 s) — **artefact đo, không phải lỗi phát**; mẫu MOVING vượt bar chỉ là spike 1–2 mẫu tại điểm chuyển tiếp (ph nhảy vọt giữa 2 mẫu kề). P3 đề nghị parent (a5)-208: **verdict drift-bar đọc trên mẫu MOVING, loại spike chuyển tiếp (±1 mẫu quanh Δph > 0,3 s); mẫu frozen báo riêng làm chỉ số hold-loop.**
- **P4 kiểm chứng độc lập bằng cách chạy lại `analyze208.py` của P3 trên 2 JSON thô — khớp từng số:**

  | Pass | FROZEN (ph đóng băng) | MOVING (ph đang chạy) |
  |---|---|---|
  | 208-normal | n=1.243 med 0,256 p90 0,463 max 0,619; **vượt bar 65** | n=890 med 0,074 p90 0,148 max 0,619; **vượt bar 3** (idx 228–229 ngay sau frozen ở ph 300,43; idx 1064 ở ph 280,43 — đều là spike chuyển tiếp) |
  | 208-hog | n=1.997 med 0,226 p90 0,452 max 1,489; **vượt bar 149** | n=537 med 0,078 p90 0,215 max 1,589; **vượt bar 18** (idx 707–708 Δph −0,93 s; idx 1082–1085 Δph −1,77 s; idx 1465–1466; idx 1757; idx 1797; idx 1860 — đều kèm ph nhảy vọt) |

- **Theo chuẩn MOVING đề xuất (loại spike chuyển tiếp): normal med 0,074 / p90 0,148 — ĐẠT thoải mái; hog med 0,078 / p90 0,215 — ĐẠT.** Nếu parent chấp nhận chuẩn mới ở (a5)-208 thì longA-208 ĐỔI verdict từ CHƯA thành ĐẠT về drift (im lặng rebuild §4.1 vẫn là vấn đề riêng, không thuộc thước drift).
- **P4 KHÔNG tự đổi luật:** nhiệm vụ giao "phán longA theo luật cụm (a5)-207" — luật đứng vẫn là luật cụm gộp. Verdict P4 = **CHƯA** theo luật đứng; đồng thời trình đầy đủ số MOVING đã kiểm chứng để parent quyết ở (a5)-208. Nếu parent chấp nhận chuẩn mới, longA-208 được ghi nhận ĐẠT về drift (im lặng rebuild vẫn ghi riêng ở F-208-P4-3).

## §5. N11b decode — normal ĐẠT theo thước đứng (3.747 ms) NHƯNG caveat hai thước trái nhau; hog CHƯA

- Bar: decode cửa sổ đầu ≤ 5.000 ms (theo `lastWindowDecodeMs` đầu tiên trong JSON probe headed, thước P4 dùng từ đợt 200).
  | Pass | Decode đầu (lastWindowDecodeMs) | Các giá trị khác nhau | Load mở → cuối | Verdict |
  |---|---|---|---|---|
  | normal | **3.747 ms** | [3747, 9313, 9528, 10298] | 1,14–1,24 → 1,19 | **ĐẠT** (thước đứng; caveat xem dưới) |
  | normal-long | — (không chạy) | — | — | KHÔNG CHẠY |
  | hog | 7.488 ms | [7488, 8066, 8902, 9029, 11484, 12977, 14609] | 0,75 → 8,16 (tải vọt cố ý) | CHƯA (số hog, không phải bar chính) |
- **Điểm tải ~1 ĐẦU TIÊN đo được đúng nghĩa:** P3 chờ load1 < 1,2 rồi mới chạy pass normal (3 poll tốt liên tiếp 19:01:42–19:02:27Z, load mở 1,14); load trong pass 1,19–1,24 (load1) / 1,36–1,37 (load5) — tải ~1,2 giữ suốt pass. Decode đầu 3.747 ms là điểm decode tải ~1 tốt nhất từ trước tới nay (đợt 206: tốt nhất 4.804 ms; đợt 203 tải sạch 2.798 ms — xem (a6)-206).
- **CAVEAT — hai thước trái nhau lần đầu tiên (F-208-P4-2):** log P3-208 ghi "load cửa sổ đầu 5060 ms" (thời gian ctxT từ click tới `loaded=1`) — VƯỢT bar 60 ms; số P4 dùng (3.747 ms) là `lastWindowDecodeMs` đầu tiên trong JSON probe. Đợt 207 cả hai thước đều > bar (5.740 vs 8.278 ms) nên kết luận CHƯA không phụ thuộc thước nào; đợt 208 hai thước TRÁI NHAU (3.747 ĐẠT vs 5.060 CHƯA). **Verdict theo thước đứng (P4, từ đợt 200) = ĐẠT**, nhưng ghi rõ thước P3 vượt bar 60 ms — điểm tải ~1 này là MARGINAL, không phải pass sạch. Chênh 1.313 ms giữa hai thước là overhead click → app-ready → decode (không phải decode thuần).
- **Caveat thứ hai — decode về sau trong cùng pass phình to:** các decode sau của normal là 9.313 / 9.528 / 10.298 ms (gấp ~2,5× decode đầu) — decode #2 (9.528 ms) gây ra im lặng rebuild 1,385 s wall / 0,911 s ctxT (xem §4.1). Một pass mà decode đầu ĐẠT nhưng decode sau vượt bar 2× thì "điểm tải ~1" chưa robust — nợ N11b KHÔNG đóng hẳn đợt này (xem §11).
- `holdMaxSec`: normal 2,659 s; hog 3,779 s. `preloadSecUsed`: normal 20; hog 18,804 (xem §4.1).

## §6. P1-208 đối chiếu — gap parity đảo chiều KHÔNG ĐỔI (2,73 dB exact); KHÔNG SỬA CODE (bản nháp)

- P1-208 **chưa đóng cờ lúc P4 đóng** (chỉ có bản nháp `hidden_files/round208-p1/scratch/LIMITS208-draft.md`, 18:24Z — các số đo trong nháp đã xong, chỉ §3 còn chỗ trống HH:MMZ chờ verdict P4). Đối chiếu theo bản nháp, T10 xác minh lại khi bản cuối publish.
- P1 nháp (`docs/PHASE9_ROUND208_P1_VOICEFX_LIMITS.md` sẽ là tên cuối): **ĐẠT — KHÔNG SỬA CODE.** Đo lại trên cùng 243 khung giọng thật: render maianh **−0,35** / pooled **−0,64**; preview maianh **2,38** / pooled **0,20**; gap maianh **2,73 dB** (pooled 0,84) — giống hệt đợt 207 từng số (float == float); cả hai đường vẫn DƯỚI bar 3 (preview biên 0,62; render biên 3,35). Test **90/90**, tsc 0 lỗi, vite build PASS, render-server self-test PASS.
- **P4-208 KHÔNG báo artefact thật về đuôi dH3** (xem §1) nên P1 không kẹp depth lượt 2 (đúng giao (r)-207 (1)) — nợ đuôi dưới (24/243 khung dH3 < −10) GIỮ NGUYÊN sang đợt 209. P1 nháp §3 ghi "P4-208 đã đóng (HH:MMZ)" là chỗ trống chờ P4 — nay đã có verdict này để P1 điền.
- **Lưu ý stale trong nháp P1:** nháp ghi "không có reboot mới trong đợt 208" — SAI sau reboot 18:27:55Z (boot mới `dca512b6`, #142 ứng viên — xem đầu file). P1 đo trên boot #141 (trước reboot); bản cuối P1 phải sửa câu này. P4 ghi nhận, không sửa nháp của P1.
- P1 không publish headed JSON mới — P4 dùng JSON P1-206 theo giao (xem §3). P1 kiểm W1 8 lần, mọi lần đều vắng cả hai đường (tự báo — phán cuối thuộc T10 sau khi đối chiếu windows.md T4-208).

## §7. P2-208 đối chiếu — KHÔNG ĐỔI HẰNG SỐ NÀO; guard 11,5 GIỮ; V2 GIỮ ứng viên

- P2-208 (`docs/PHASE9_ROUND208_P2_LIMITS.md`, 16.151 B): **Verdict: KHÔNG ĐỔI HẰNG SỐ NÀO.** Guard mặc định GIỮ 11,5; R3 GIỮ NGUYÊN (H_MAX 11,15, VH_MIN 8, MIN_FRAME 3); V2 GIỮ làm ứng viên, KHÔNG SHIP; không sửa code, không sửa test.
- C1 (mới): quét toàn bộ 261 khung footage thật — 15 khung V−H ∈ (7, 8]; chỉ 1 khung R gần bar (w6s-s10 k=7, V−H 7,92, R3 R = 0,144 → V2 0,013 — ĐÃ BIẾT từ 207, không có ca MỚI).
- C2: guard 9,0 vs 11,5 — vẫn chỉ 2 ca phân biệt cũ (cùng 1 clip sintel w4s, đợt 205); biến thể guard-9.0 probe-side: tally 42 (bằng 11,5); R tốt lên nhưng MAD tệ đi cả 2 ca — tín hiệu trái chiều, KHÔNG ĐỔI guard.
- C3: tái lập E6s từng số (JSON 208 = JSON 207 trừ trường `when`); tally 42 đứng; 7 khung CHƯA → ĐẠT 7/7 (R 0,005–0,049); w4s-s12/s15 f4/f5/f10/f11 delta **+0,000 cả 8 khung**.
- An toàn R3 / hệ quả cho harness: P2 không đổi hằng số nào nên mirror R3 trong harness (§2.1) dùng đúng hằng số đã ship; N10/N5b bit-identical đợt 207 là đúng kỳ vọng. N13: LIMITS P2-208 **không có dòng claim fps** (grep 0 dòng `fps`) — `limits_has_fps_claim` = 0 (như 207).
- Test: 91P2 58/58, 25/25 file PASS; tsc 0; vite PASS. P2 kiểm W1 cả hai đường trước mọi việc nặng (18:15–18:35Z), mọi lần đều vắng — tự báo, phán cuối thuộc T10.

## §8. P3-208 đối chiếu — ĐÃ ĐÓNG (LIMITS 25.122 B, ~19:35Z); normal-long KHÔNG CHẠY; suite 207 đếm sai (F-208-P3-1)

- P3-208 **đã đóng cờ trước khi P4 đóng** (`docs/PHASE9_ROUND208_P3_LIMITS.md`, 25.122 B). P3 chỉ chạy **2 pass** (normal 90 s 19:02:48Z + hog 150 s) — **normal-long KHÔNG CHẠY đợt này** (không có JSON; P3 không giải thích vì sao bỏ pass này trong LIMITS — giao T10 hỏi lại nếu cần; pass normal-long chuyển nợ đợt 209, xem §11).
- **Code P3 đổi SAU 2 pass headed (bundle đổi sau pass):** recorder mới `benchmarks/reverse208/audio-probe-208.mjs` ghi thêm `pfr` + `frozen` (cờ frozen khớp ph-bằng-mẫu-trước 100% record); `apps/web/src/lib/reverseAudio.ts` sửa epsilon float ở `reversedSampleOffset` + `reversedSampleOffsetFromSourceTime` (≤ 1 mẫu ở đúng biên); test `reverseAudio193P3.test.ts` sửa khẳng định lỗi thời. Bundle sau sửa: `index-vfLD4pS7.js` (trước: `index-CHaHF_Ou.js` — cả 2 pass headed chạy trên bundle cũ). **Harness chạy 1–2 của P4 đo code TRƯỚC fix này** (fix chỉ đổi offset ≤ 1 mẫu, ≤ 0,023 ms @44,1 kHz — không ảnh hưởng số đo decode/tải/drift, bar 500 ms; P3 kết luận không cần chạy lại pass — P4 đồng ý). `reverseAudioWiring.ts` KHÔNG đổi (mtime 15:03:49Z đợt 207 — N7 `wiring_counters_mentions` 42 đo trên code này).
- **F-208-P3-1 (suite 207 đếm sai — phát hiện của P3, P4 ghi nhận):** số "128/128" đợt 207 đếm theo footer, bỏ sót exit code — thật ra **128/130, 2 test ✗** (1 float biên + 1 khẳng định decodeCalls lỗi thời từ đợt 197). P3 đã sửa cả 2, suite sau sửa **130/130, 15/15 file exit 0**. Bài học cho các luồng sau: đếm suite bằng exit code + số ✗, không đếm footer. Test harness của P4 (40/40) đếm bằng exit code vitest — không mắc lỗi này.
- **partialFailReason VẪN CHƯA XÁC ĐỊNH:** recorder đã đọc `pfr` (có mặt 100% record) nhưng cả 2 pass đều **0 record có pfr** (11 lần load cửa sổ, toàn bộ partial thành công, 0 full decode, `partialFail` Δ=0) — case hog #1 đợt 207 không tái hiện. Nợ chuyển thành "chờ lần partial fail tiếp theo", không còn là nợ instrumentation.
- **R2 dưới hog kéo dài: 6/6 rebuild được bao phủ, 0 leo thang, 0 im lặng ≥ 0,1 s** — dự phòng 20 s không cần dùng. Rủi ro R2 là PHƯƠNG SAI decode (decode đầu nhanh → dự đoán thiếu), không phải mức tải tuyệt đối. P3 đề xuất parent (a3)-208: R2' dùng max của vài decode gần nhất hoặc sàn theo max decode đã thấy — P4 đồng ý đây là hướng đúng, giao parent quyết (xem §11).
- **Drift frozen/moving:** xem §4.2 — P4 đã kiểm chứng độc lập, khớp P3 từng số.
- Counter P4 đọc từ JSON (khớp log P3 + LIMITS P3): normal `preloadR2Triggers` 1, `preloadFallbackTriggers` 3, `preloadEscalations` 1, `preloadSecUsed` 20, `holdBranchRestart` 1, `windowRebuilds` 3; hog 7 / 0 / 0 / 18,804 / 0 / 6. `holdLoopRestart` normal 38, hog 85.
- Load các pass (log P3): normal mở 1,14 → cuối 1,19 (load1), 1,36 → 1,36 (load5) — tải ~1,2 giữ suốt pass; hog mở 0,75/1,18/1,53 → cuối 8,16/3,74/2,40 (tải vọt cố ý, hog x2). P3 chờ tải cho normal: 3 poll tốt liên tiếp 19:01:42–19:02:27Z.
- Schedule-ahead GIỮ nợ tùy chọn (tick drought 0 khoảng ≥ 300 ms ctxT cả 2 pass; im lặng rebuild đợt này là do R2 trượt, không phải gap nối đoạn — schedule-ahead không cứu được).
- Batch P3-208: **4 entry / 4 đường dẫn / 2 file mới** (probe mới + LIMITS mới; `reverseAudio.ts` + test 193 đã stage trước).

## §9. W1-ACTIVE — P4: 0 chồng lấn quan sát được; PHÁN CUỐI CHỜ T10 ĐỐI CHIẾU windows.md T4-208

- P4 kiểm CẢ HAI đường W1-ACTIVE (`~/workspace/repo-1/W1-ACTIVE` và `hidden_files/round208-t4/W1-ACTIVE`) trước mọi việc nặng, tổng cộng **10 lần**: (1) mở đầu 18:15Z; (2) trước test 18:22:32Z; (3) trước tsc lần 1 ~18:24Z; (4) trước vite baseline ~18:25Z; (5) 18:29:06Z; (6) sau chạy 1 18:41:57Z; (7) trước chạy 2 19:24:12Z; (8) sau chạy 2 ~19:25:51Z; (9) trước tsc cuối 19:26:50Z; (10) trước vite cuối 19:27:07Z. **Cả 10 lần đều KHÔNG TỒN TẠI cả hai đường** (T4 đã xong 3 attempt, W1c đóng ~19:00Z). Harness chạy 1 (18:40:39–18:41:30Z) kết thúc **44 s TRƯỚC khi W1a mở (18:42:14Z)** — không chồng lấn.
- **T4-208 đã đóng cờ 19:17Z; windows.md cuối (T4 cập nhật sau mỗi W1):** W1a 18:42:14–18:45:23Z (attempt1 17/20 WEDGED, B1 ĐẠT, B2 VI PHẠM, tickCost 77,0 ms — KHÔNG hợp lệ); W1b 18:49:03–18:52:53Z (attempt2 20/20, B1 ĐẠT, B2 VI PHẠM, tickCost 79,0 ms — KHÔNG hợp lệ); W1c 18:55:44–~19:00Z (attempt3 — xem windows.md cuối). Yên #76 0/3 lượt hợp lệ (đợt thứ 4 liên tiếp); live-check #27 KHÔNG ĐẠT (theo LIMITS T4-208, 40.119 B — VƯỢT trần push, xem §12).
- **P4 KHÔNG tự kết luận "0 vi phạm":** phán cuối về vi phạm thuộc **T10-208 sau khi đối chiếu windows.md T4-208** (bài học (p)-207: P4-207 vi phạm NHẸ vì ghi `.done` trong W1a mà không kiểm lại windows.md — lần này P4 kiểm windows.md NGAY TRƯỚC khi ghi `.done`, xem §9.1). Ghi nhận: `round208-t2.done` viết 18:44:10Z TRONG W1a (F-208-T4-2 — T10 phán); 0 file `round208-p4` nào trong danh sách chồng lấn W1a/W1b (kiểm lúc 18:56Z + kiểm lại trước khi ghi `.done`).
- Không có MEMORY.md "mất" mục nào được P4 phát hiện trong đợt này; P4 không sửa MEMORY.md (đúng quyết (s)-206: không khôi phục các mục đã demote hợp lệ).

### §9.1 Kiểm windows.md ngay trước khi ghi `.done` (P4 điền — kiểm cuối 19:39:35Z, TRƯỚC khi ghi `.done`)

- Kiểm cuối 19:39:35Z: CẢ HAI đường W1-ACTIVE đều KHÔNG TỒN TẠI — không có cửa sổ W1 đang mở. windows.md cuối của T4 (đóng 19:17Z): W1a 18:42:14–18:45:23Z (6 file), W1b 18:49:03–18:52:53Z (7 file), W1c 18:55:45–18:59:29Z (2 file) — **0 file `round208-p4` nào trong cả ba danh sách chồng lấn** (W1a: T56 + T2.done 18:44:10Z + T10 progress + T9 daemon; W1b: T56 + P3 watcher/driver/script chờ + T9 daemon; W1c: T56 + P3 driver2.out + T9 daemon). Các file P3 trong W1b/W1c là log kiểm tra tuân thủ / script chờ W1 đóng — T10 phán, không phải P4. **P4 ghi `.done` NGOÀI mọi cửa sổ W1, sau khi đã kiểm windows.md — đúng bài học (p)-207.**

## §10. Flag P4 đợt 208

- **F-208-P4-1 (ghi đè file bằng chứng đợt 207 — ĐÃ KHÔI PHỤC, khớp từng số):** `probe208-n11.mjs` outPath mặc định còn trỏ `round207-p4/probe207-n11.json` (sót từ rollover 207 — rename chỉ đổi DEFAULTS/dir, không đổi outPath). Lần chạy preview normal 19:05:12Z đã GHI ĐÈ file aggregate 207 (chỉ còn 1 pass 208, 4.125 B). P4 phát hiện ngay qua mtime + nội dung, KHÔI PHỤC bằng cách chạy lại `probe207-n11.mjs` trên 3 JSON P3-207 — tái tạo khớp từng số LIMITS P4-207 §4 (normal 13 cụm, S2 0,148/0,381/0,663; normal-long 23 cụm, 0,200/0,415/0,715; hog 24 cụm, 0,263/0,496/3,485 — cả ba CHƯA). Đã sửa outPath → `round208-p4/probe208-n11.json` và kiểm lại (207: 13.610 B, 3 pass; 208: 9.871 B, 2 pass). Bài học: rollover phải đổi cả outPath; kiểm mtime + kích thước file đợt trước ngay sau lần chạy đầu.
- **F-208-P4-2 (N11b hai thước trái nhau — lần đầu):** thước đứng P4 (lastWindowDecodeMs đầu = 3.747 ms) ĐẠT, thước log P3 (load cửa sổ đầu = 5.060 ms) vượt bar 60 ms. Đợt 207 cả hai thước cùng CHƯA nên không lộ mâu thuẫn. Verdict theo thước đứng = ĐẠT, caveat ghi rõ (xem §5). Giao parent quyết ở (a6)-208: giữ thước đứng hay đổi thước.
- **F-208-P4-3 (im lặng rebuild 1,385 s wall / 0,911 s ctxT ở pass normal — HỒI QUY so với 207):** 54 record RMS=0 liên tiếp trong pass (xem §4.1); R2 không bao phủ rebuild #1 (decode 9.528 s > preload 8.494 s). Giao P3-209 điều tra (xem §11).
- **F-207-P4-1 ĐÃ SỬA (xác minh):** DEFAULTS lọc file tồn tại — chạy không đối số khi chưa có JSON nào → exit 2 gọn gàng, không crash (xác minh trong đợt, trước khi P3 publish); chạy khi chỉ có 2/3 file → chỉ phân tích 2 file có thật + ghi rõ file nào bị bỏ qua. Script không còn crash vì thiếu file.
- **F-207-P4-4 ĐÃ ĐÓNG:** N12b-combing-r3 ĐẠT cả hai lần chạy, bit-identical (xem §2.1).
- **F-208-P4-4 (runtime restart giữa phiên):** lệnh chờ `sleep 600` của P4 (proc_1400c70ee263) bị gián đoạn bởi runtime restart ~18:26–18:29Z — cùng thời điểm reboot host 18:27:55Z. Lệnh chỉ sleep + ls (không có side effect); P4 kiểm lại trực tiếp trạng thái đĩa sau đó, không chạy lại mù. Không mất dữ liệu (report run1 + test + tsc đã xong trước reboot vẫn còn nguyên trên đĩa).
- **Không có flag vi phạm W1 nào từ P4** (xem §9 — phán cuối chờ T10 đối chiếu windows.md).

## §11. Giao việc / nợ sang đợt 209

- **N2a (owner: P4):** GIỮ CHƯA lần 13 ở đợt 209 trừ khi P1 đổi code pitch. Không nới bar, không hạ RECORD, không sửa code để ép N2a (quyết (A) đứng).
- **longA:** normal-long-208 KHÔNG CHẠY (P3 chỉ chạy normal + hog — P3 không giải thích trong LIMITS; giao T10 hỏi lại nếu cần). Luật cụm GIỮ NGUYÊN (a5)-207 cho tới khi parent phán (a5)-208 về chuẩn MOVING do P3 đề xuất (xem §4.2 — P4 đã kiểm chứng độc lập: theo chuẩn MOVING thì normal ĐẠT). Nợ mở: drift vượt bar nhỏ (−0,50..−0,64) tại playhead đóng băng ở biên keyframe — nay đã rõ là artefact đo (frozen), không phải lỗi phát; im lặng rebuild 1,385 s wall / 0,911 s ctxT vẫn là vấn đề thật (F-208-P4-3).
- **N11b:** điểm tải ~1 đầu tiên 3.747 ms (marginal — thước P3 5.060 ms) + im lặng rebuild 1,385 s wall / 0,911 s ctxT + decode về sau 9–10 s — giao P3-209: đo lại N11b tải ~1 + điều tra decode 9.528 ms ở rebuild #1 + xem preload có cần trần cao hơn / leo thang sớm hơn không (đề xuất R2' của P3 §4 — dùng max/median vài decode gần nhất — chờ parent phán ở (a3)-208). Nợ "điểm tải ~1 thật sự" KHÔNG đóng hẳn đợt này (caveat (a6)-206 vẫn đứng theo nghĩa hẹp: chưa có điểm sạch cả hai thước).
- **R2':** chờ parent phán ở (a3)-208 (giữ nguyên + leo thang, hay R2' dùng max/median decode gần nhất) — P4 đồng ý hướng R2' là đúng (rủi ro là phương sai, không phải tải tuyệt đối; hog 6/6 bao phủ chứng minh điều đó).
- **N12b:** đã xong, giữ làm hồi quy (không làm lại trừ khi P2 đổi hằng số R3/guard).
- **Mirror R3:** đã xong, không làm lại trừ khi P2 đổi hằng số R3/guard. Fixture răng cưa thật (N12b) nay là một phần của harness.
- **N13:** P2-208 không có claim fps — nếu P2-209 đo fps headed thì đối chiếu lại `limits_has_fps_claim`.
- **T10-208:** đối chiếu windows.md T4-208 (phán vi phạm đợt 208) trước khi đóng aggregate 208; kiểm lại số đếm chờ push (xem §12).
- **Chờ push (tính đến lúc P4 đóng):** đợt 204+205+206+207 = 52 batch / 152 entry / 137 đường dẫn / 126 file mới + đợt 208 (P4: 15 entry — xem §12; tổng đợt 208 do T10-208 tính sau khi đủ cờ).

## §12. Xác minh trích dẫn aggregate-207 của các luồng khác + batch P4-208

- **Trích dẫn aggregate:** T01/T2/T5/T56-208 đều trích đúng aggregate 207 THẬT (99.166 B, md5 ff28ed36ab97a8ecde3233acc1b870b1) + 206 THẬT (76.523 B, md5 843864a9) + 205 THẬT (74.724 B, md5 ba445baa) + 204 THẬT (53.362 B, md5 9e93a3cc); mọi lần nhắc md5 `140c0a53` đều là cảnh báo KHÔNG trích bản giả aggregate 204 (57.310 B) — đúng. P1/P2-208 không trích số aggregate nào bằng md5 (không có gì sai để sửa).
- **(m) #141 (đối chiếu phụ từ T2-208):** FINAL = 0 (KHÔNG DƯƠNG) — đứng với THÔ 0; n 65/71 → **65/72**; FULL180 n=180 (mean 1h54'09", median 1h57'59", p10 1.730,25 s, p90 11.980,70 s); **B-#135 = TRUE cả hai cách đọc.** (m) #56 lần 50 (218 hướng, vẫn CONDITIONAL). EPERM sóng TẮT. Blind walk KHÔNG ĐỔI (merged 15.381; U max 9.316 s; witness #87–#140: 110 jump witness, 0 THẬT; hole-recheck lần 51 NEW=0; #100 0/6; CERT/FULL GIỮ 76/91).
- **Kích thước LIMITS đợt 208 (kiểm trên đĩa lúc P4 đóng):** T01 13.807 B; T2 19.284 B; P2 16.151 B; P3 25.122 B; T4 40.119 B (**VƯỢT trần push 37.768 B — +2.351 B — lần đầu một LIMITS luồng vượt trần; cảnh báo F-207-T10-10 đã ứng nghiệm**); T5 26.594 B; T56 37.761 B (chỉ **7 B dưới trần** — sát nhất từng đo, vượt kỷ lục 40 B đợt 206). LIMITS P4 này 37.753 B (< 37.768 B ✓, sát trần 15 B). T10 xử lý khi stage (tách file hoặc giữ nguyên theo quy tắc đứng — P4 chỉ ghi nhận, không quyết).
- **Batch P4-208 (stage, KHÔNG push):** 15 entry — 11 file harness 208 (`apps/web/src/lib/parityHarness208*.ts` + `.test.ts`), `apps/web/tsconfig.json`, LIMITS này, 2 runner (`scripts/parity208-run.mjs`, `scripts/parity208-run-test.mjs`). Paths file NUL-delimited: `~/workspace/repo-1-push/paths-loop/phase9-round208-p4-parity.txt`. KHÔNG đưa binary vào batch (report JSON, log, probe JSON chỉ nằm ở hidden_files, không stage).
- **File đo / bằng chứng (hidden_files, không stage):** `round208-p4/parity208-report-run1.json` + `parity208-report-run2.json` (101.908 B mỗi file); `round208-p4/probe208-n11.json` (9.871 B, 2 pass) + `probe208-n11-{normal,hog}-only.json`; `round208-p4/longA208-{normal,hog}-clusters.json`; scratch `round208-p4/scratch/` (rename207to208.py, patch208.py, wide-rederive-208.mjs + .log, probe208-n11.mjs, longA208-dive-208.mjs, verify-frozen-208.mjs, parity208-run{1,2}.log, probe208-n11-*.log, longA208-*-dive-208.log).
