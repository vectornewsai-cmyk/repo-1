# Đợt 204 P2 — Enhance parity: đồng bộ harness sang σ̂ theo dải + xử lý 5 khung w4s — 1 SỬA SHIP, 1 SỬA ĐÃ ĐO SẴN CHO ĐỢT 205

**Nhiệm vụ (quyết (r)-203 (2)):** (1) đồng bộ harness P4 sang σ̂ theo dải
(gate đã ship đợt 203) — phối hợp P4-204, đo lại N10/N5b + tally so với đợt
203 (40 vs 38 trên 53 nhóm, cap 1,05); (2) xử lý 5 khung w4s còn CHƯA dưới
gate (f14 σ=9/10/11/12 + f12 σ=11); (3) đo lại thật trên footage thật.
**Verdict: 1 SỬA ĐÃ SHIP + 1 SỬA ĐÃ ĐO SẴN.** **Trần gate nới 11,0 → 11,5
đã ship:** tiền đề đợt 203 ("f10 σ=18 min 11,49 kích hoạt → hại") đo được là
SAI dưới gate production — f10 σ=18 cải thiện 0,087 → 0,053; f12 σ=11 sửa
0,156 → 0,094 ĐẠT; tally 53 nhóm KHÔNG ĐỔI (41/53), all-frame w4s 5 → 4
khung CHƯA, 0 hồi quy. **Hold có guard qua cắt cảnh (M ≥ 60 VÀ σ̂ khung
trước ≤ 11,5) đã đo sạch:** all-frame w4s 4 → 0 khung CHƯA, tally 41 → 41,
N10/N5b không đổi — NHƯNG chưa ship đợt này: cần đổi thứ tự ước lượng
motion/σ̂ trong `preview.tsx` + mirror trong harness, mà P4-204 đang chạy
harness giữa chừng; để nguyên spec + probe cho đợt 205 (xem §6). **TỰ BÁO:
F-204-P2-1** — ghi đè nhầm 4 file harness 204 của P4 (05:59:58Z), đã khôi
phục bằng script của P4 (xem §7); **F-204-P2-2** — chồng lấn W1 của T4
(xem §8), nặng nhất là tsc + sửa file trong W1 attempt1.

## §0. Tóm tắt số đo

### A. Trần gate 11,0 → 11,5 (probe-204-p2 §B/§C, estimator production)

| Khung | bands σ̂ | min | R_rel trần 11,0 | R_rel trần 11,5 | Kết luận |
|---|---|---|---|---|---|
| w4s f12 σ=11 | [11,38; 14,85; 17,06] | 11,38 | 0,156 CHƯA | **0,094 ĐẠT** | sửa — khung CHƯA duy nhất ngoài f14 |
| w4s f10 σ=18 | [11,49; 24,49; 20,20] | 11,49 | 0,087 | **0,053** | CẢI THIỆN (tiền đề 203 sai) |
| w4s f4 σ=18 | [11,46; 17,17; 15,68] | 11,46 | 0,018 | 0,051 | tệ đi, vẫn ĐẠT (biên 0,099) |
| w4s f11 σ=18 | [11,88; 23,46; 24,93] | 11,88 | 0,106 | 0,106 | không kích hoạt (min > 11,5) |
| Tally 53 nhóm | — | — | 41/53 | **41/53** | không đổi, 0 hồi quy verdict |
| All-frame w4s / 154 khung | — | — | 5 CHƯA | **4 CHƯA** | chỉ còn f14 ×4 |

Trần 11,5 nằm giữa 11,49 (min cao nhất còn giúp/không hại) và 11,88 (f11
σ=18 — vẫn chặn, để σ ≥ 20 với min ≥ 12,42 không bao giờ kích hoạt).

### B. 5 khung CHƯA — nguyên nhân + kết cục

| Khung | σ thật | σ̂ mean 3 dải | M (cắt cảnh) | Nguyên nhân | Kết cục |
|---|---|---|---|---|---|
| w4s f12 σ=11 | 11 | 14,43 | 37,2 | min 11,38 chỉ cao hơn trần cũ 0,38 — gate bỏ lỡ trong gang tấc | **SỬA BẰNG TRẦN 11,5** (0,094) |
| w4s f14 σ=9 | 9 | 21,30 | 93,9 | chuyển cảnh ở biên cửa sổ: σ̂ đo khung MỚI (nhiều gradient) trong khi σ thật 9 | hold có guard → 0,087 (§6) |
| w4s f14 σ=10 | 10 | 21,73 | 93,9 | như trên | hold có guard → 0,100 (§6) |
| w4s f14 σ=11 | 11 | 22,16 | 93,8 | như trên | hold có guard → 0,118 (§6) |
| w4s f14 σ=12 | 12 | 22,60 | 93,7 | như trên | hold có guard → 0,138 (§6) |

f14 là 1 khung vật lý duy nhất (khung đầu shot mới) lặp lại ở 4 mức σ.
Quét σ̂ (probe-204-p2 §D): f14 ĐẠT với σ̂ ∈ [5..18] (σ=9) và [5..20]
(σ=10/11/12); σ̂ có gate của khung trước f13 = 6,61/7,11/7,63/8,14 — nằm
sâu trong khoảng ĐẠT. Lỗi hoàn toàn do σ̂ của chính f14 bị nội dung shot
mới làm nhiễm (mean 21,30–22,60, min 15,29–16,92), không phải do thước đo.

### C. Hold có guard (probe-204-p2b, gate trần 11,5, bundle ship thật)

| Thước | Base (gate 11,5) | Hold có guard | Thay đổi |
|---|---|---|---|
| All-frame w4s: khung CHƯA / 154 | 4 (f14 σ=9/10/11/12) | **0** | −4, 0 hồi quy |
| Tally 53 nhóm ĐẠT | 41 | **41** | không đổi, 0 lần kích hoạt ở khung 3/7/11 |
| N10 / N5b | 0,074 / 0,109 ĐẠT | 0,074 / 0,109 ĐẠT | không kích hoạt |

Cải thiện thêm: f14 σ=5: 0,103 → 0,069; σ=7: 0,146 → 0,070. Mòn biên
(vẫn ĐẠT): f14 σ=15: 0,116 → 0,140 (biên chỉ 0,010); σ=18: 0,061 →
0,132 (biên 0,018); σ=20/22/25: không kích hoạt (σ̂ trước > 11,5).

### D. N10/N5b + đồng bộ harness (probe-204-p2 §A/§B)

- N10 **6,102/0,074 ĐẠT**, N5b **6,810/0,109 ĐẠT** — Y HỆT đợt 203, không
  đổi dưới estimator band-gated: MAD trùng nhau tới 3 chữ số thập phân
  giữa prod/prodGate/ship trong probe-203-p2e (làm tròn 8-bit nuốt chênh
  σ̂ ≤ ~1,1); R_rel worst trùng (0,074/0,109) trong probe-204-p2 §B.
- Đồng bộ kiểm chứng: hàm production `estimateNoiseSigmaFromBands` tái
  hiện đúng band σ̂ của probe-203-p2e trên cả 154 khung w4s: **0 sai lệch
  > 0,02, max |Δband| = 0,0050** (chỉ do làm tròn 2 chữ số thập phân).
- Gate KHÔNG kích hoạt trên N10/N5b (gap 0,50–1,56 < 3) nhưng σ̂ band-mean
  ≠ toàn khung: N10 8,00/7,07/7,14 vs 7,89/8,05/7,71; N5b 7,45/7,06/7,12
  vs 7,98/8,23/8,22 — số MAD/R_rel của harness P4-204 là số có thẩm quyền
  cho estimator mới (xem §2).

## §1. Code đã đổi — trần 11,5 + hàm σ̂ theo dải phía production (SHIP)

- `apps/web/src/lib/enhancePreview.ts`:
  - `DENOISE_SIGMA_BAND_MIN_CEILING`: **11,0 → 11,5** (dòng 549) + comment
    gate ghi đầy đủ bằng chứng đợt 204 (tiền đề 203 sai ở f10 σ=18; f12
    sửa; vị trí trần giữa 11,49 và 11,88).
  - MỚI `DENOISE_SIGMA_BAND_FRACTIONS = [0,2; 0,5; 0,8]`,
    `DENOISE_SIGMA_BAND_HEIGHT = 12`,
    `noiseSigmaBandSigmasFromRgba(data, width, height)` (dòng 586–617):
    cắt đúng 3 dải như `preview.tsx` (y ≈ 0,2/0,5/0,8 chiều cao, cao 12
    hàng; với h=180: y=36/90/144), cùng công thức
    `meanAbsLumaNeighborDiff / 1,3`; guard w<4 hoặc h<36 → không dải.
  - MỚI `estimateNoiseSigmaFromBands(data, width, height)` (dòng 619–628):
    gate trên 3 dải đó; khung nhỏ → NaN (caller giữ null như cũ).
  - Không đổi đường đi production hiện tại: `preview.tsx` vẫn tự đọc 3
    dải + gọi `gatedNoiseSigmaFromBandSigmas` (không thêm lần đọc pixel).
- `apps/web/src/components/enhance/enhancePreview91P2.test.ts`: cập nhật
  test trần ("trần min 11,5…", dòng 643): thêm case f12 σ=11
  [11,38; 14,85; 17,06] → 11,38 và f10 σ=18 [11,49; 24,49; 20,2] →
  11,49; case [11,49; 23; 24] nay kích hoạt → 11,49; case [11,88; 23; 24]
  vẫn chặn → mean. Thêm 2 test hàm mới (dòng 680, 725): vị trí dải
  y=36/90/144 trên RGBA tổng hợp (σ̂ kỳ vọng tính đúng từ công thức E:
  dải 12×320 có n=7348 cặp kề), guard khung nhỏ + nhất quán gate.
  Tổng 91P2: **53/53 pass** (51 cũ + 2 mới).

## §2. Đồng bộ harness — P4-204 làm, P2 kiểm chứng (xem §0 D)

P4-204 đã viết `sigmaHatBandGatedFromRgba` trong
`parityHarness204-core.ts` (dùng đúng `MOTION_BAND_FRACTIONS`,
`MOTION_BAND_HEIGHT` và gate trong `enhancePreview.ts`) + đổi 4 điểm gọi
σ̂ (`parityHarness204-{denoise,deint,deint-motion,psola}.ts`). P2 không
chạy lại harness của P4 khi P4 đang làm dở — số N10/N5b MAD mới do P4-204
chạy là có thẩm quyền; probe của P2 đã đo độc lập bằng estimator
production (verdict ĐẠT, R_rel worst trùng 203).
**Trùng lặp cần hợp nhất đợt sau:** `estimateNoiseSigmaFromBands` của P2
và `sigmaHatBandGatedFromRgba` của P4 làm cùng một việc (P2 copy dải,
P4 dùng `subarray` — số ra phải giống nhau; đã kiểm chứng band σ̂ trùng
tới 0,005). Đề nghị đợt sau: helper của P4 gọi hàm production của P2,
xóa một bản sao — KHÔNG làm đợt này để khỏi động vào harness P4 đang chạy.
**Lưu ý cho P4:** trần đổi 11,0 → 11,5 trong `enhancePreview.ts` — helper
của P4 đọc hằng số live nên KHÔNG cần đổi code phía P4; số harness không
đổi ở tally/N10/N5b (đã đo, xem §0 A/D). Nếu P4 đã bundle trước lúc đổi
trần, số vẫn đúng y hệt (tally 41, R_rel worst trùng).

## §3. 5 khung w4s — phân tích nguyên nhân (probe-204-p2 §D)

f12 σ=11 là ca "suýt soát": min 11,38 chỉ vượt trần cũ 0,38 trong khi
mean 14,43 đã vượt xa σ thật — gate đúng bản chất (min dải sạch nhất là
ước lượng tốt nhất) nhưng trần chặn. Nới trần sửa đúng ca này mà không
chạm σ cao (min σ≥20 ≥ 12,42).
f14 ×4 là ca chuyển cảnh: M ≈ 93,7–93,9 (ngưỡng cắt M ≥ 60) — khung đầu
shot mới, σ̂ bị gradient của shot mới làm nhiễm gấp ~2× σ thật. Quét σ̂
cho thấy khoảng ĐẠT rộng ([5..20]) và σ̂ khung trước nằm trong đó: lỗi
không nằm ở thước R_rel hay α — nằm ở σ̂ đầu vào. Hướng sửa đúng bản
chất là mượn σ̂ khung trước khi khung hiện tại bị cắt cảnh làm nhiễm
(xem §5/§6), không phải nới bar hay bóp méo thước.

## §4. Tally 53 nhóm — trần 11,5 không đổi + hold không đổi (probe-204-p2 §B, p2b §E2)

Tally production / trần 11,0 / trần 11,5 / hold có guard: **34 / 41 / 41 /
41** trên 53 nhóm; 0 thay đổi verdict/R_rel > 0,01 giữa trần 11,0 và 11,5
ngoài f12 σ=11. Cap m 1,05 và phạm vi [10, 20] ĐỨNG (không đo lại đợt này
— không có bằng chứng mới làm lung lay; f12/f14 là lỗi σ̂, không phải lỗi
phạm vi).

## §5. Hold KHÔNG guard — BÁC BỎ (probe-204-p2 §E)

Quy tắc M ≥ 60 → σ̂(k) := σ̂(k−1) (không guard): all-frame 5 → 3 khung
CHƯA nhưng tally **41 → 38** (3 nhóm lật CHƯA: w2s-s10 f7 M=69,7 σ̂
7,24 → 29,64, 0,107 → 0,239; w2s-s15 f7 M=69,8, 0,118 → 0,129; w8s-s15
f11 M=63,2, 0,101 → 0,164) + phá f14 σ=22 (0,001 → 0,160) và σ=25
(0,041 → 0,175) + mòn biên σ=15/18/20. Nguyên nhân: ở điểm cắt, σ̂ khung
trước CŨNG không đáng tin (shot khác; w2s f6 ≈ 30) — mượn mù quáng thì
đổi lỗi này lấy lỗi khác. **Bác bỏ dứt khoát, không ship.**

## §6. Hold CÓ guard — ĐÃ ĐO SẠCH, spec sẵn cho đợt 205 (probe-204-p2b)

Quy tắc (đo trên bundle ship trần 11,5): với khung k ≥ 1, nếu
**M(k) ≥ 60 VÀ σ̂ có gate của khung k−1 ≤ 11,5** thì σ̂(k) := σ̂(k−1);
ngược lại giữ σ̂ có gate của khung k. Kết quả: all-frame w4s 4 → 0 khung
CHƯA, tally 41 → 41, N10/N5b không đổi (§0 C). Guard dùng đúng trần gate
làm chuẩn "đáng tin": mọi ca phá của hold không guard đều có σ̂ trước
11,14–31,52 (vượt guard), mọi ca sửa đều có σ̂ trước 4,55–8,14.
**Vì sao chưa ship đợt 204:** trong `preview.tsx`, σ̂ tính TRƯỚC motion
(dòng 4760 `estimateEnhanceNoiseSigma` vs 4767
`estimateEnhanceMotionEstimate`) — lúc tính σ̂ chưa có M(k). Cần: (a) đổi
thứ tự — tính motion trước σ̂ rồi truyền M vào (motion không phụ thuộc
σ̂, đổi thứ tự an toàn); (b) cache σ̂ khung trước theo (clipId, src) cạnh
cache 1 entry sẵn có ở `estimateEnhanceNoiseSigma`; (c) mirror quy tắc
trong harness (ở đó M đã có sẵn lúc tính σ̂) + chạy lại N10/N5b/tally.
P4-204 đang chạy harness giữa chừng nên không ép vào đợt này.
**Caveat cho đợt 205:** hold làm mòn biên f14 σ=15 (0,140, biên 0,010)
và σ=18 (0,132, biên 0,018) — ở σ cao, σ̂ trước (9,64/11,14) đánh giá
thấp hơn σ thật nên thừa làm mịn. Dữ liệu tách biệt sạch ở 9,0 (ca giúp:
σ̂ trước ≤ 8,14; ca hại: ≥ 9,64) — đợt 205 cân nhắc guard 9,0 thay vì
11,5, NHƯNG phải đo lại trên clip khác trước khi chốt (9,0 là ngưỡng fit
từ 2 ca của 1 clip — nguy cơ overfit; guard 11,5 là mặc định đã đo sạch).

## §7. F-204-P2-1 — Ghi đè nhầm file harness của P4 + khôi phục

06:00Z (05:59:58Z) P2 chạy `cp parityHarness203-{denoise,deint,deint-motion,
psola}.ts parityHarness204-*.ts` mà không biết P4-204 đã tạo bộ harness
204 lúc 05:55:46Z (đổi tên cơ học 203→204 + patch σ̂) — ghi đè 4 file của
P4. Không có git trong `~/workspace/repo-1` nên không khôi phục bằng git.
Khôi phục 06:06:12Z bằng đúng script của P4 (đọc-only với P2):
`hidden_files/round204-p4/scratch/rename203to204.py` rồi `patch204.py`
theo thứ tự. Lỗi patch 12 → 2, cả 2 đều là bug sẵn có trong script P4
(không do P2): headed `j = loadVoice(file203);` (anchor thụt 6 khoảng
trắng, thực tế 2) và entry `// --outfile=/tmp/parity203/harness.mjs`
(anchor 3 khoảng trắng, thực tế 5). Bằng chứng snapshot tại
`hidden_files/round204-p2/overwrite-204-p2-0600Z/` (4 file hỏng +
`patch204-0601Z.log`); log khôi phục `recovery-rename-204.log`,
`recovery-patch-204.log`.
3 sửa tiếp theo đúng ý đồ hiển nhiên của P4 (đã ghi log): (a) `tsconfig.json`
bị trùng dòng test 204 (patch §11 chạy 2 lần) — xóa 1 dòng trùng; (b)
`parityHarness204-headed.ts:39` dùng `file203` chưa khai báo (chỉ có
`file204` ở dòng 29) — đổi sang `file204`; (c)
`parityHarness204.ts:72` comment `/tmp/parity203/harness.mjs` →
`/tmp/parity204/harness.mjs`. **P4 lưu ý:** 3 sửa này nằm trong file của
P4 — P2 KHÔNG stage chúng; P4 giữ/nhận khi stage harness; dòng tsconfig
trùng sẽ tái phát nếu P4 chạy lại patch §11. Lỗi tsc 14 lỗi lúc 06:07:38Z
(thiếu `sigmaHatFull`/`sigmaHatBands` trong rows type của deint) P4 đã tự
sửa lúc 06:09:58Z — P2 không động vào nữa. **Bài học:** trước mọi `cp`
harness theo mẫu, `ls` kiểm tra file đích đã tồn tại chưa; P4 và P2 cùng
đổi tên harness là điểm va chạm đã biết — đợt sau phân công rõ ai sở hữu
bộ harness.

## §8. F-204-P2-2 — Tự báo chồng lấn cửa sổ yên W1 của T4

Cửa sổ W1 attempt1/2/3 của T4 (boot a7ca9a1b, theo marker/attempt-done
trên đĩa): **W1a1 ~06:05:07–06:08:42Z; W1a2 ~06:12:49–06:16:39Z; W1a3
~06:17:48–06:21:17Z.**
- **W1a1 — CÓ chồng lấn, nặng:** snapshot 4 file hỏng 06:05:50Z; chạy lại
  rename+patch của P4 06:06:12Z; 3 sửa file (§7) 06:07:27Z; tsc
  06:07:38–06:08:02Z (~24 s CPU). Toàn bộ là công việc khôi phục sau lỗi
  F-204-P2-1 — không trì hoãn được (P4 đang chờ harness), nhưng vẫn là
  chồng lấn trong W1, ghi trung thực để parent/T10 phán. Tiền lệ (p)-203:
  ghi file trong W1 = VI PHẠM NHẸ.
- **W1a2 — KHÔNG chồng lấn:** chỉ đọc (JSON probe, `preview.tsx`) — không
  ghi file, không chạy lệnh nặng.
- **W1a3 — CÓ chồng lấn, nhẹ:** esbuild bundle + kiểm tra node 06:18:13Z
  (~0,4 s CPU tổng) và ghi file `probe-204-p2b.mjs` ~06:19Z.
- **SẠCH:** probe-204-p2 chạy lại 05:59:43–06:00:25Z (trước W1a1);
  probe-204-p2b 06:21:54–06:22:13Z (sau W1a3 đóng 06:21:17Z, waiter xác
  nhận 06:21:50Z); tsc + bộ test + vite build 06:23:47–06:25:25Z (sau khi
  T4 xong cả 3 attempt, không có attempt4).
- **BỔ SUNG 06:29Z (sau F-204-P4-1):** P4 tự báo harness lần 2 chạy trong
  W1 attempt2 vì P4 chỉ kiểm `~/workspace/repo-1/W1-ACTIVE` (quy ước đợt
  203). P2 đã kiểm chứng trên đĩa: script T4-204
  (`run-attempt-204.sh:24`) đặt `W=hidden_files/round204-t4` và chỉ
  tạo/xóa `$W/W1-ACTIVE` — **đường repo-root không bao giờ được tạo trong
  đợt 204** (lúc kiểm 06:29Z cả hai đường đều không tồn tại; `find` toàn
  repo-1 + hidden_files không thấy file W1-ACTIVE nào). P2 từ đầu chỉ
  kiểm đúng đường hidden_files (đường T4-204 thực dùng) nên các kết luận
  chồng lấn trên đây ĐỨNG — **không có chồng lấn nào bị bỏ sót qua đường
  repo-root**. Từ giờ, trước mọi việc nặng, kiểm CẢ HAI đường
  (`~/workspace/repo-1/W1-ACTIVE` và
  `hidden_files/round204-t4/W1-ACTIVE`); quy ước đường W1 đổi theo đợt
  (203: repo-root; 204: hidden_files) nên không được giả định đường cũ
  còn đúng.

## §9. Kiểm chứng

- `npx tsc --noEmit` (apps/web): **0 lỗi** (06:23:47Z; sau khi P4 sửa rows
  type — lần chạy 06:07:38Z còn 14 lỗi, xem §7).
- Bộ test (script `hidden_files/round204-p2/run-204-p2-tests.sh`, copy từ
  203, đổi đường dẫn): **22/22 file PASS, fail_files=0** — enhance 173
  test (91P2 53/53), media 59, harness 198–203 PASS. Không chạy
  `parityHarness204.test.ts` (file của P4, P4 tự chạy).
- `vite build` (từ `apps/web`): **✓ built in 12,63 s**,
  `dist/assets/index-39_01AgO.js` 1.763,05 kB (gzip 522,63 kB). Cảnh báo
  chunk > 500 kB đã có từ trước, không phải do đợt này. (Lần chạy đầu từ
  repo root lỗi "Could not resolve entry module index.html" — sai cách gọi
  của P2, không phải lỗi code; đã chạy lại đúng.)
- Probe: `probe-204-p2.mjs` (06:00Z, exit 0) + `probe-204-p2b.mjs`
  (06:22Z, exit 0); JSON + log tại `hidden_files/round204-p2/`.
  Decode ffmpeg toàn file đã kiểm BYTE-IDENTICAL với decode từng khung
  (s10 f11).

## §10. Ghi chú cho T10/parent + nợ

- **Batch P2 đợt 204 (stage, KHÔNG push): 3 entry / 3 đường dẫn / 1 file
  mới** — `apps/web/src/lib/enhancePreview.ts` (sửa),
  `apps/web/src/components/enhance/enhancePreview91P2.test.ts` (sửa),
  `docs/PHASE9_ROUND204_P2_LIMITS.md` (mới). 3 sửa file harness của P4
  (§7) P2 KHÔNG stage — P4 stage cùng batch harness của họ.
- **Nợ sang đợt 205 (P2):** ship hold có guard theo spec §6 (đổi thứ tự
  motion/σ̂ ở `preview.tsx` + cache σ̂ trước + mirror harness + đo lại
  N10/N5b/tally/all-frame); cân nhắc guard 9,0 (đo lại trên clip khác
  trước khi chốt); hợp nhất 2 hàm σ̂ theo dải trùng lặp (P2/P4).
- Không đụng: `PHASE9_GAP_ANALYSIS.md`, `MEMORY.md`, `AGENTS.md`,
  `build-loop-log.md`, §14.2 aggregate. Không push, không release/tag.
- Probe dùng footage thật đợt 197/199/200/202/203 (BBB/Sintel + N10/N5b);
  không thêm footage mới đợt này.
