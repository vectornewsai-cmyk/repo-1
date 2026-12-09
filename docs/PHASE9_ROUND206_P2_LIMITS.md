# Đợt 206 P2 — Enhance parity: 7 khung high-noise mid-shot ĐÃ SỬA bằng quy tắc răng cưa + chẩn đoán F-205-T4-1 — ĐÃ SHIP

**Nhiệm vụ (quyết (r)-205 (2) + (a2)-205):** GIỮ guard mặc định 11,5;
xử lý 7 khung high-noise mid-shot còn CHƯA (nợ P2-205 §3); chẩn đoán
F-205-T4-1 cùng T4-206 (yên #73 wedged 2/3 + tickCost chậm cả 3 attempt
sau khi ship hold-có-guard).
**Verdict: ĐÃ SHIP quy tắc răng cưa R3.** 7/7 khung CHƯA → ĐẠT
(R_rel 0,005–0,049, MAD cải thiện cả 7); tally 41 → **42** (w8s-s10
CHƯA→ĐẠT, 0 nhóm mất); w4s all-frame 11σ 0 khung CHƯA thêm; 7 seq khác
7 → **0 khung CHƯA**; N10/N5b không đổi. Guard 11,5 GIỮ NGUYÊN (không
đổi hằng số nào đợt này). **F-205-T4-1: hold-guard KHÔNG phải nguyên
nhân** (3 bằng chứng độc lập, xem §3) — chậm/wedged đã có trên cây cũ
đợt 203, và phần việc mới 205 chỉ ~0,0002 ms/tick.
**Boot:** #140 (fc4892ae-7ad1-45f0-9adc-b235e81b9e9b, btime 11:13:26Z —
T01-206 xác nhận 9 nguồn; (m) THÔ #140 = 0). P2 làm việc trên boot #140.

## §0. Tóm tắt số đo (probe-206-p2 E6s, hàm SHIP — xem §2)

| Thước | Base (trước R3) | R3 (ship) |
|---|---|---|
| 7 khung CHƯA / 7 | 7 CHƯA (R 0,163–0,378) | **0 CHƯA (R 0,005–0,049)** |
| Tally 53 nhóm ĐẠT | 41 | **42** (w8s-s10 CHƯA→ĐẠT) |
| N10 / N5b | 6,102/0,074 / 6,810/0,109 ĐẠT | không đổi |
| All-frame w4s 11σ: khung CHƯA / 154 | 0 | **0** |
| All-frame 7 seq khác: khung CHƯA / 98 | 7 | **0** |

Hai ứng viên đã BÁC bằng hồi quy (xem §4): trần σ̂-cho-k 11,15
(tally 41→33, w4s-s25 0→14 khung CHƯA, bbb-pan-s15 0→11) và quy tắc
chỉ-σ̂_H R1 (tally 41→39, phá bbb-pan-s5/s7/s10 + w4s-s12 f1).

## §1. Code đã đổi — quy tắc răng cưa R3 SHIP

- `apps/web/src/lib/enhancePreview.ts`:
  - MỚI `meanAbsLumaNeighborDiffHV(data, w, h) → { h, v, combined }`:
    E_H / E_V / E gộp trong MỘT vòng lặp (combined đúng bằng
    meanAbsLumaNeighborDiff cũ — kiểm chứng chéo bằng test 91P2).
    E_H = mean |Δ| chỉ ngang (cùng field, không răng cưa); E_V gộp thêm
    răng cưa interlace (Δ dọc giữa 2 field) + gradient dọc.
  - MỚI `DENOISE_ADAPTIVE_K_COMBING_H_MAX = 11,15`,
    `DENOISE_ADAPTIVE_K_COMBING_VH_MIN = 8`,
    `DENOISE_ADAPTIVE_K_COMBING_MIN_FRAME = 3` + hàm thuần
    `denoiseSigmaForAdaptiveKCombing(combined, h, vMinusH, frame)`:
    trả σ̂_H chỉ khi đủ cả ba (σ̂_H ≤ 11,15 VÀ V−H > 8 VÀ frame ≥ 3 —
    trạng thái ổn định, k hiệu chuẩn ở steady-state); còn lại trả σ̂ gộp.
    Thiếu/không hữu hạn H hoặc V−H, frame < 3/không rõ → giữ σ̂ gộp
    (hành vi cũ). combined null → null.
  - `enhancePreviewPlan` thêm tham số thứ 10 (optional)
    `noiseSigmaHV?: { h, vMinusH }`: σ̂ đưa vào k/warmup là σ̂ sau quy
    tắc R3; `noiseSigma` trả về trong plan vẫn là σ̂ thô (gộp, sau hold)
    để debug hook + harness không đổi. Không truyền HV → hành vi cũ
    (tương thích harness + lời gọi cũ).
  - GỠ trần σ̂-cho-k 11,15 đã thêm lúc đầu đợt (DENOISE_ADAPTIVE_K_SIGMA_CAP
    + denoiseSigmaForAdaptiveK): E4 hồi quy BÁC trần (xem §4) — không
    còn dấu vết trần trong code (bundle xác minh: typeof
    denoiseSigmaForAdaptiveK === 'undefined').
- `apps/web/src/preview.tsx` (chỉ luồng P2 sửa file này):
  - `estimateEnhanceNoiseSigma` nay trả `{ sigma, hMean, vMinusH }`:
    H/V tính từ CÙNG 3 lần getImageData đã có (không thêm lần đọc pixel
    nào), 1 vòng lặp duy nhất (combined thay cho gọi
    meanAbsLumaNeighborDiff riêng). Cache 1 entry giữ cả triple để vẽ
    lại cùng frame trả lại cùng số; catch reset cả ba về null; H/V là
    của khung HIỆN TẠI (không hold H/V — đúng probe E6: hold chỉ áp cho
    σ̂ gộp, quy tắc R3 dùng H/V khung hiện tại + σ̂ đã hold).
  - Điểm gọi trong drawVideoClip: truyền HV vào plan (đối số thứ 10);
    σ̂ dùng cho plan vẫn là σ̂ đã hold. Số lần getImageData mỗi tick
    vẫn 6 (motion 3 + σ̂ 3) — không đổi so với đợt 205.
- `apps/web/src/components/enhance/enhancePreview91P2.test.ts`: +3 test
  (tổng 91P2: 55 → **58**): HV tách H/V + combined bằng
  meanAbsLumaNeighborDiff cũ (buffer 3×2 tính tay); quy tắc R3 đủ/thiếu
  từng điều kiện (số thật probe-206-p2-h/vh); plan frame 6 σ=29,64 +
  HV → alpha 0,486×0,998, noiseSigma vẫn 29,64; plan frame 1 + HV →
  vẫn σ̂ gộp (warmup); không HV → hành vi cũ.

## §2. Kiểm chứng đo lại — probe-206-p2 (hàm SHIP, không re-implement)

Probe `hidden_files/round206-p2/probe-206-p2.mjs` (E1–E3),
`probe-206-p2-e4.mjs` (E4 trần), `probe-206-p2-e5.mjs` (E5 R1),
`probe-206-p2-e6.mjs` (E6 R3 probe-side),
`probe-206-p2-e6s.mjs` (E6s R3 bằng HÀM SHIP
denoiseSigmaForAdaptiveKCombing — JSON bằng E6 từng số trừ timestamp),
`probe-206-p2-h.mjs` (H/V), `probe-206-p2-vh.mjs` (V−H phân biệt),
`bench-206-p2.mjs` (F-205-T4-1 vi mô). Tái dùng file decode đợt 204
(cùng lệnh ffmpeg, byte-identical). Bundle
`enhancePreview206.bundle.mjs` build từ `enhancePreview.ts` hiện tại;
tự xác minh bundle trước khi đo: trần gate 11,5, guard 11,5/9,0, hàm
hold đúng 3 ca mẫu, hàm combing đúng 3 ca mẫu, HV đúng buffer tính tay.

### E1 — alpha-sweep: cả 7 khung đều ĐẠT ĐƯỢC (không cứng về cấu trúc)
Quét alpha hiệu dụng 0→1 từng khung CHƯA (bar 0,15):
w2s-s10 f6 alpha* 0,51 R* 0,009; w6s-s10 f14 alpha* 0,54 R* 0,002;
w8s-s10 f7 alpha* 0,48 R* 0,000; f9 alpha* 0,50 R* 0,003;
f10 alpha* 0,50 R* 0,009; w2s-s15 f6 alpha* 0,32 R* 0,002;
w8s-s15 f10 alpha* 0,30 R* 0,005. MAD tại alpha* đều TỐT HƠN alpha
đang dùng (4,592 vs 5,082; 4,320 vs 4,471; 4,054 vs 4,149; 4,065 vs
4,227; 4,222 vs 4,829; 5,400 vs 6,135; 5,154 vs 5,916). Kết luận: khung
không cứng — chỉ alpha đang dùng (0,060–0,293) quá thấp so với alpha*
cần (0,30–0,54).

### E2 — phân rã texture: KHÔNG phải texture, là răng cưa
σ̂_clean (khung sạch cùng chỉ số) chỉ 1,74–2,43 — texture chiếm 6–18%
mean σ̂ noisy. σ̂ noisy 12,39–31,52 trong khi σ thật chỉ 10/15. Gate
min-band KHÔNG kích hoạt ở cả 7 khung (gap ≤ 3, hoặc min > 11,5, hoặc
cả hai) — cả 3 dải đều đội cao, không dải nào sạch để mượn.

### H — tách H/V: σ̂_H ≈ σ thật, V−H đo răng cưa
σ̂_H trung bình 3 dải: 7,35–7,93 (σ thật 10), 10,68–10,88 (σ thật 15)
— hơi thấp hơn σ thật (tỉ lệ 0,71–0,79; do clip 8-bit + hệ số luma
0,75, xem §4). σ̂_V: 17,66–53,96. V−H: 10,13–45,32 trên 7 khung, so
với bbb-pan-s15 chỉ 3,64–4,17 (ít răng cưa — pan chậm) và w4s-s20/s25
5,50–15,02. w4s-s10 f14 (hold đã sửa): σ̂_H 8,48, V−H 27,65.

### E3 — ứng viên: min-band 3/7, trần 11,15 6/7 (chưa hồi quy)
C1 min-band (không trần/không gap): sửa 3/7 (f14, f7, w2s-s15 f6).
C2 trần 11,15: sửa 6/7 (chỉ w6s-s10 f14 còn 0,151, sát bar 0,001) —
nhưng E4 hồi quy BÁC trần (xem §4).

### E4 — trần 11,15 BÁC (hàm SHIP lúc đó)
7 khung 6/7 ĐẠT — nhưng: tally **41 → 33** (mất 8 nhóm, toàn nhóm
σ cao bbb-pan/sintel-w0s-s15–s28); w4s-s20 0→2, s22 0→6, **s25 0→14
khung CHƯA** (tất cả đều tệ đi > 0,01); bbb-pan-s15 **0→11 khung
CHƯA**; N10/N5b không đổi. Trần over-smoothing footage nhiễu thật cao
(render hqdn3d giữ nhiễu ở σ cao nên alpha thấp mới khớp). **Trần đã
gỡ khỏi production.**

### E5 — quy tắc chỉ-σ̂_H (R1) BÁC
7 khung 7/7 ĐẠT (R 0,005–0,049) — nhưng: tally **41 → 39** (mất
bbb-pan-s5/s7/s10: R 0,11→0,211; 0,071→0,204; 0,058→0,159);
w4s-s12 f1 **0,060→0,160 (thêm 1 khung CHƯA)**; nhiều khung f1/f2
tệ đi (s5/s7/s9/s10/s11/s15 f1 +0,04–0,11, vẫn ĐẠT). R1 kích hoạt cả
khi răng cưa nhẹ (bbb-pan V−H chỉ 4,2–5,4) và trên khung warmup f1/f2.

### E6/E6s — quy tắc R3 SHIP (hàm SHIP, E6s = E6 từng số)
7 khung **7/7 ĐẠT** (R 0,031/0,005/0,047/0,019/0,032/0,011/0,049; MAD
cải thiện cả 7). Tally **41 → 42** (w8s-s10 CHƯA→ĐẠT; 0 nhóm mất;
chỉ 5 nhóm đổi số, toàn tốt lên hoặc không đổi verdict). N10/N5b không
đổi. w4s 11σ: **0 khung CHƯA thêm** (chỉ vài khung f4/f5/f10/f11 tệ đi
trong bar +0,02–0,05, vẫn ĐẠT — theo dõi đợt sau). 7 seq khác:
**7 → 0 khung CHƯA** (bbb-pan-s15 không đổi số nào — V−H nhỏ nên R3
không kích hoạt, đúng thiết kế).

## §3. Chẩn đoán F-205-T4-1 — hold-guard KHÔNG phải nguyên nhân

F-205-T4-1: yên #73 wedged 2/3 attempt + tickCost median 104,0/77,0/
67,0 ms trên cây preview.tsx 881dfad9 (đổi 25dcc7cc → 881dfad9 lúc
09:23:41Z do P2-205 ship hold-có-guard) — chậm KHÔNG theo tải (att1
chậm nhất dù tải thấp nhất, load1_max 2,96, lớp B 5/5).

- **(a) Lịch sử: hiện tượng đã có TRÊN CÂY CŨ.** Đợt 203 (cây 25dcc7cc
  — cây trước 205, đổi sang 25dcc7cc lúc 00:40:22Z đợt 203): att1
  WEDGED (renderer kẹt pass 12/20, cả 3 writePartial fetch TIMEOUT
  30 s — đúng chữ ký wedged đợt 205) + att3 tickCost median **117,0 ms**
  với load1_max chỉ 1,11, lớp B 5/5 — T4-203 đã kết luận "chậm nội tại
  renderer/CPU (cell 1,5 CPU chia sẻ? throttle?)" (F-203-T4-2); cùng
  boot cùng cây, att2 10 phút trước chỉ 59,0 ms. Đợt 204 (cây 25dcc7cc):
  52,0/90,0/47,0 — att2 90,0 cũng vượt bar. Đợt 202: 52,0 (1 attempt).
  Chuỗi median: 202: 52 | 203: wedged/59/117 | 204: 52/90/47 |
  205: 104/77/67 + 2 wedged. Wedged + chậm toàn lượt là hiện tượng
  GIÁN ĐOẠN qua các đợt, không gắn với cây 881dfad9.
- **(b) Vi mô (bench-206-p2, bundle SHIP):** heldNoiseSigmaForCut
  19–86 ns/call; ghi cache enhanceNoiseSigmaPrev ~101–121 ns/call;
  tổng phần việc mới 205 mỗi tick ≈ **0,0002 ms** — so với ước lượng
  σ̂ 3 dải trên khung thật (Node) ~25,8 ms/khung thì chỉ **0,001%**
  (chưa kể motion + drawImage + getImageData). Để giải thích tickCost
  tăng ~+50 ms (52→104 att1), phần việc mới phải nặng gấp ~266.536×
  chi phí đo được — không thể. Reorder 205 không đổi số lần đọc pixel
  (6 getImageData/tick: motion 3 + σ̂ 3, trước/sau như nhau) và không
  đổi thứ tự phụ thuộc dữ liệu (motion không phụ thuộc σ̂).
- **(c) Không đường throw/wedged từ code 205:** heldNoiseSigmaForCut
  là hàm total — mọi đầu vào đều qua guard Number.isFinite, không
  throw, không cấp phát; motionEstimateFromBandLuma trả null khi đầu
  vào xấu; cache enhanceNoiseSigmaPrev 1 entry (ghi đè mỗi khung,
  không leak). R3 đợt này cũng không thêm getImageData (HV từ cùng 3
  lần đọc, 1 vòng lặp) — phần việc mới R3 mỗi tick chỉ ~0,0002 ms
  tương tự (quy tắc O(1) + object triple).
- **(d) Kết luận:** hold-guard (và R3) KHÔNG gây chậm tickCost/wedged.
  Nguyên nhân có khả năng nhất: chậm/wedged nội tại renderer WebKit +
  cell 1,5 CPU chia sẻ (tiền lệ F-203-T4-2 trên cây cũ; att1-205 chậm
  nhất dù tải thấp nhất; tương quan median~load1 r=−0,43/−0,36 — không
  theo tải). **T4-206 CHƯA ĐÓNG lúc P2 đóng cờ** (poll #32 12:03:48Z,
  load1 1,03, chưa mở cửa sổ; chưa có windows.md/LIMITS T4-206) nên
  chưa đối chiếu được yên #74 — T10/parent đối chiếu khi T4-206 đóng:
  nếu #74 lại chậm/wedged trên cây mới (ccaf93b2 lúc P2 đóng — gồm R3)
  thì càng củng cố kết luận này, vì R3 không chạm tick loop ngoài
  ~0,0002 ms/tick.

## §4. Ứng viên đã BÁC + nợ

- **Trần σ̂-cho-k 11,15 — BÁC (E4 §2):** sửa 6/7 khung nhưng phá
  tally (41→33), w4s-s25 (0→14 khung CHƯA), bbb-pan-s15 (0→11). Đã gỡ
  khỏi code. Bài học: σ̂ cao KHÔNG đồng nhất — σ̂ cao do răng cưa
  (cần alpha cao) khác σ̂ cao do nhiễu thật (cần alpha thấp, render giữ
  nhiễu); trần mù không phân biệt được hai trường hợp.
- **Quy tắc chỉ-σ̂_H R1 — BÁC (E5 §2):** sửa 7/7 nhưng phá tally
  (41→39: bbb-pan-s5/s7/s10) + w4s-s12 f1 (0,060→0,160). Bài học: thiếu
  điều kiện V−H (răng cưa thật sự) và khung ≥ 3 (steady-state) thì quy
  tắc kích hoạt bừa trên khung răng cưa nhẹ + khung warmup.
- **Nợ sang đợt 207 (P2):** (1) mirror HV vào harness — giao P4 (xem
  §5); (2) guard 9,0 vs 11,5 xem lại khi có case phân biệt (R3 không
  đổi guard; vẫn chưa có case nào — bằng chứng cho 9,0 vẫn chỉ 2 ca
  mòn biên w4s đợt 205); (3) σ̂_H ước lượng thấp hơn σ thật (tỉ lệ
  0,71–0,79 ở σ=10/15, 0,58–0,62 ở σ=20/25 — clip 8-bit + hệ số luma
  0,75 + nén range YUV); R3 dùng σ̂_H làm cả chỉ số kích hoạt lẫn giá
  trị k — đã đo đủ trên bộ hiện tại, nhưng chưa hiệu chuẩn lại trên
  footage phẳng nhiễu cao; (4) w4s-s12/s15 f4/f5/f10/f11 tệ đi trong
  bar (+0,02–0,05, vẫn ĐẠT) dưới R3 — theo dõi đợt sau; (5) F-205-T4-1
  đối chiếu yên #74 khi T4-206 đóng (xem §3(d)).

## §5. Mirror harness + hợp nhất helper σ̂ — giao P4-206/P4-207 (P2 không chạm file P4)

- **Mirror R3 vào harness (BẮT BUỘC trước khi harness đo lại 7 khung):**
  harness hiện gọi `enhancePreviewPlan(..., sigmaHatHeldF)` 6 đối số
  (không HV) tại `parityHarness206-denoise.ts:196/296/359` → đo alpha
  CŨ (không R3) — sẽ báo 7 khung vẫn CHƯA dù preview đã sửa. P4 cần:
  (a) tính σ̂_H/V từng khung trong harness (bản sao HV của
  `meanAbsLumaNeighborDiffHV` — hoặc import hàm production, như P4-205
  đã làm với helper σ̂), (b) truyền `noiseSigmaHV` vào
  `enhancePreviewPlan` tại 3 điểm trên, (c) dùng
  `denoiseSigmaForAdaptiveKCombing` thay cho `denoiseAdaptiveK` trực
  tiếp tại `:206` (báo cáo k). P4-206 chạy 2 (sau khi P2 đóng cờ) là
  lúc mirror — P4-206 LIMITS §2/§7 đã hẹn cập nhật khi P2 đóng.
- **Helper σ̂ hợp nhất (nợ 204): ĐÃ XONG đợt 205 bởi P4** (theo đính
  chính (a2)-205: 6 điểm mirror, hold_active_count = 0 mọi điểm, σ̂ sau
  hold == σ̂ thô từng số; helper gọi đúng hàm production, test 35/35).
- Harness 204 chạy lại trong bộ test đợt này (read-only) vẫn PASS —
  lib mới không phá import của P4 (chỉ thêm export, không đổi hàm cũ;
  `denoiseAdaptiveK` thuần không đổi, test lưới cũ vẫn xanh).

## §6. Kiểm chứng

- `npx tsc --noEmit` (apps/web): **0 lỗi** (2 lần: trước và sau
  refactor single-pass HV — xem §1).
- Bộ test (script `hidden_files/round206-p2/run-206-p2-tests.sh`, copy
  từ 205 + thêm parityHarness205): **25/25 file PASS, fail_files=0** —
  enhance 11 file (91P2 **58/58**, 55 cũ + 3 mới), media 6 file,
  harness 198–205 PASS. parityHarness206 (file P4, chạy read-only
  tham khảo): **PASS 35 test**.
- `vite build` (từ `apps/web`): **✓ built in 22,13 s**,
  `dist/assets/index-D0ysNUHY.js` 1.765,51 kB (gzip 523,28 kB). Cảnh báo
  chunk > 500 kB đã có từ trước, không phải do đợt này.
- Probe: `probe-206-p2.mjs` (E1–E3), `probe-206-p2-e4.mjs` (E4),
  `probe-206-p2-e5.mjs` (E5), `probe-206-p2-e6.mjs` (E6),
  `probe-206-p2-e6s.mjs` (E6s — hàm SHIP, JSON bằng E6 từng số trừ
  timestamp), `probe-206-p2-h.mjs`, `probe-206-p2-vh.mjs`,
  `bench-206-p2.mjs`; JSON + log tại `hidden_files/round206-p2/`.
  Probe dùng footage thật đợt 197/199/200/202/203 (BBB/Sintel + N10/N5b);
  không thêm footage mới đợt này. Truth = yadif + hqdn3d(s=0,5) trên
  khung interlace nhiễu (render tham chiếu — xem probe-203-p2).

## §7. W1-ACTIVE — tự báo (quy tắc đứng)

Kiểm CẢ HAI đường trước mọi việc nặng (build bundle, probe E1–E3/E4/E5/
E6/E6s/H/VH, bench, tsc, test, vite build): `~/workspace/repo-1/W1-ACTIVE`
và `hidden_files/round206-t4/W1-ACTIVE` — **cả hai đều KHÔNG tồn tại ở
mọi lần kiểm** (11:40–12:05Z). T4-206 chưa mở cửa sổ W1 nào trong lúc
P2 làm (poll #32 12:03:48Z vẫn poll-wait; chưa có windows.md lúc P2
đóng cờ — T10 kiểm lại khi T4-206 đóng). **0 vi phạm.** Probe + tsc +
test + build đều chạy ngoài W1. Ghi chú: P4-206 LIMITS §2 ghi "P2-206
sửa enhancePreview.ts (11:43:09Z...)" trùng lúc harness chạy 1 — chồng
lấn CPU hai chiều, KHÔNG phải vi phạm W1 (không W1 nào mở lúc đó).

## §8. Ghi chú cho T10/parent + nợ + phát hiện ngoài phạm vi

- **Batch P2 đợt 206 (stage, KHÔNG push): 4 entry / 4 đường dẫn / 1 file
  mới** — `apps/web/src/lib/enhancePreview.ts` (sửa, 73.518 B),
  `apps/web/src/preview.tsx` (sửa, 485.814 B),
  `apps/web/src/components/enhance/enhancePreview91P2.test.ts` (sửa,
  45.679 B), `docs/PHASE9_ROUND206_P2_LIMITS.md` (mới, 19.198 B).
  Ba file code/test đều > 37.768 B — như mọi đợt trước (preview.tsx
  vốn ~480 kB) — push theo đường ENABLE_PRIVSEP=0 đã có từ trước, không
  phải blocker mới; file test đã oversize từ đợt 205 (55 test), +3 test
  đợt này thêm ~3,5 kB. LIMITS này 19.198 B < 37.768 B.
- **Ownership:** chỉ sửa file của luồng P2 + 1 file lib dùng chung theo
  đúng phân công (enhancePreview.ts là file P2 từ đợt 203; preview.tsx
  ghi rõ "chỉ luồng này sửa" — P2). KHÔNG chạm file harness của P4
  (mirror R3 giao P4, xem §5), không chạm GAP, MEMORY.md, AGENTS.md,
  build-loop-log.md, §14.2 aggregate. Không push, không release/tag.
- **Guard 11,5 GIỮ NGUYÊN (nhiệm vụ (1)):** bundle assert
  `DENOISE_SIGMA_HOLD_PREV_SIGMA_GUARD = 11,5` + test hold cũ vẫn xanh
  (91P2 58/58, gồm 2 test hold 205); `DENOISE_SIGMA_BAND_MIN_CEILING`
  cũng 11,5 không đổi. Guard 9,0 vẫn là hằng riêng, chưa đủ bằng chứng
  đổi (xem §4).
- **PHÁT HIỆN NGOÀI PHẠM VI — MEMORY.md bị sửa trong lúc P2 làm:**
  lúc 11:50:14Z, 3 mục Đợt 202/203/204 bị XÓA khỏi MEMORY.md (P2 kiểm
  bằng grep lúc 11:50:46Z: chỉ còn mục Đợt 205; mtime MEMORY.md
  11:50:14Z). P2 KHÔNG sửa MEMORY.md (cấm) và không rõ tiến trình nào
  làm — cùng mẫu với đợt 205 (kẻ mạo danh xóa 2 mục Đợt 202/203 lúc
  09:54:09Z, parent đã khôi phục). Nội dung 3 mục còn trong nhật ký
  ngày + transcript lượt này. Đề nghị parent kiểm tra + khôi phục.
  P2 đã ghi quan sát này vào nhật ký ngày 2026-11-28 (append, không
  sửa MEMORY.md).
- **Nợ sang đợt 207 (P2):** mirror HV (§5, P4 làm); guard 9,0 (§4);
  hiệu chuẩn σ̂_H trên footage phẳng nhiễu cao (§4); theo dõi
  w4s-s12/s15 f4/f5/f10/f11 (§4); đối chiếu yên #74 (§3(d)).
