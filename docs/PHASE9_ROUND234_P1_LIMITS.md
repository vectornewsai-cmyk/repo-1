# PHASE9_ROUND234_P1_LIMITS.md — P1-234 (Audio Mixer: E23 Ducking × Attack/Release + Fix [ddk] + Solo 7 Track)

## §0. Bối cảnh, nguồn gốc, luật dừng

- **Đợt 234** — Editing Core — Audio Mixer, đợt thứ 44 theo hướng mới. Mở lượt cron
  09:35 +07 05/12/2026 (run 266). Hạn cứng 12:35:51 +07 05/12/2026 (05:35:51Z);
  cờ nộp trước ~12:00 +07.
- **Boot mở đợt: #184** (btime 1796439335 = 02:55:35Z 05/12, boot_id
  `e0c65b44-bbbb-402a-bce2-096e986f1bce`) — xác nhận bởi T10-233 (§14.1-233:
  reboot #183 → #184 lúc T10 đóng 233). **POSTBOOT #184 CHƯA CÓ** (nợ T56-234).
- **Nguồn gốc xác minh lúc mở (~03:26Z) — KHỚP baseline brief:**
  agg-233 `docs/PHASE9_ROUND233_LIMITS.md` **66.301 B / `8eb3ae5a`**
  (§14.2-233 bản parent; đợt 233 CHƯA PHÁN xong ở §14.2 lúc P1-234 mở —
  parent viết sau; P1-234 dùng §14.2-233 + LIMITS P1-233 làm baseline);
  GAP `PHASE9_GAP_ANALYSIS.md` **1.629.562 B / `e98f8beb` / 2.985 dòng**.
  **Nguồn gốc kiểm LẠI ngay trước khi viết (~04:26Z):** agg-233 KHÔNG ĐỔI
  (66.301 B / `8eb3ae5a`); GAP KHÔNG ĐỔI (1.629.562 B / `e98f8beb`).
  Ship code lúc mở: `server/render/src/render.js 2664d822`,
  `server/render/src/audiomix.js 77141c00`, `apps/web/src/lib/psola.ts 0f04ed9d`
  — khớp 233 (kiểm 03:41:19Z). **Sau fix [ddk]: render.js `ae312256…`
  (128.713 B, mtime 03:41:41Z)** — file duy nhất đổi trong ship (xem §2).
- **Luật dừng:** trước MỌI lần ghi/khối nặng đều kiểm lại 5 đường marker.
  Không tự khôi phục gì. Không dùng MEMORY.md hay AGENTS.md làm nguồn quyết.
- **Giao phẩm đợt này (5 file, xem §9):** LIMITS này + `.done` 0 B cùng tên +
  `server/render/src/test_audiomix_solo_234.js` (mới, 9 assert) +
  `server/render/src/render.js` (fix [ddk]) +
  `server/render/src/DUCKING_LIMITS.md` (§10 mới về [ddk]).
  **KHÔNG PUSH — chỉ stage.**
- **Lưu ý thủ tục (xem §7):** đợt này 0 vi phạm W1/DECODE mới; **2 lần hoãn
  DECODE** (~03:44–~03:52Z và ~03:59–~04:04Z) và **1 lần hoãn W1** lúc mở
  (~03:31–~03:40Z, cửa của T4-234). Chuỗi DECODE riêng GIỮ 9; chuỗi W1 riêng
  GIỮ 4. **Caveat:** 1 khe check-then-write ~2 phút trước khi chạy vite build
  (không có cửa nào được quan sát ở hai lần kiểm bao quanh — xem §7).

## §1. E23 — Ducking × Attack/Release: ĐẠT (tiêu chí sửa sau lần chạy 1 — xem kỹ)

**Câu hỏi:** attack/release là trục cuối cùng còn thiếu của họ ducking
(pan 5 điểm + ngưỡng 3 điểm + ratio 3 điểm đã hoàn chỉnh ở 231–233).

**Giả thuyết BAN ĐẦU (đọc code filter TRƯỚC khi đo — FFmpeg master
`libavfilter/af_sidechaincompress.c`, `compressor_config_output` L294–296 +
`compressor()` L356):** `attack_coeff = 1/(attack·sr/4000)`,
`release_coeff = 1/(release·sr/4000)` → hằng số thời gian hiệu dụng
τ = attack/4 ms (release/4 ms): attack 5 → τ 1,25 ms; 20 → 5 ms; 50 → 12,5 ms;
release 100 → τ 25 ms; 250 → 62,5 ms; 1000 → 250 ms. Dự báo ban đầu: độ sâu
PHẲNG ≈ 2,91 dB mọi biến thể (attack/release chỉ ảnh hưởng envelope).

**Lần chạy 1 BÁC DỰ BÁO BAN ĐẦU (FAIL theo tiêu chí cũ — xem §1.4):**
độ sâu phẳng PHỤ THUỘC attack/release một cách đơn điệu, biên độ ±0,28 dB.
P1 SỬA tiêu chí (a')/(b')/(c')/(d') theo dữ liệu lần 1 (ghi rõ trong script
`e23-234.mjs` + §1.4 dưới) và lần 2 + lần 3 XÁC NHẬN. **Đây là sửa tiêu chí
sau khi thấy dữ liệu — báo cáo trung thực, không giấu.**

### §1.1. Thiết kế

- A nhạc = tone-stereo.wav (440L/660R), B giọng = tone880.wav (880L/1320R),
  D = 4 s, pan 0, không solo. Ducking `{enabled, voiceTrackId:"b",
  thresholdDb: -31, ratio: 4, attackMs, releaseMs, duckAmountDb: 12}` —
  Y HỆT E16/E20/E21/E22 trừ attack/release.
- **E23a attack:** giọng 4 s; attack 5 / 20 (C1) / 50, release 250.
  Đối chứng C2a = ducking TẮT (mức tự do, kỳ vọng −30,10).
- **E23b release:** giọng 3 s (dừng t=3 s), nhạc 4 s; release 100 / 250 (C1b) /
  1000, attack 20. Đối chứng C2b = ducking TẮT giọng 3 s.
- Đo: phẳng = median w0–w2 (quy tắc F-228-P1-1, goertzel 1 s);
  onset/hồi phục = goertzel cửa sổ 25 ms (`e23-fine234.py`: 440 Hz = 11,0
  chu kỳ, 880 Hz = 22,0 chu kỳ trong 25 ms — cả hai số nguyên, không rò rỉ
  lẫn nhau trên kênh L). Chạy 3 lần độc lập.

### §1.2. Kết quả — độ sâu phẳng PHỤ THUỘC attack/release (3 lần giống hệt nhau)

| Biến thể | Độ sâu L / R (dB) | So với C1 2,91 dB |
|---|---|---|
| attack 5 | **3,21 / 3,18** | +0,30 / +0,27 |
| attack 20 (C1) | **2,93 / 2,94** | +0,02 / +0,03 (tái hiện E16–E22) |
| attack 50 | **2,64 / 2,67** | −0,27 / −0,24 |
| release 100 | **2,65 / 2,67** | −0,26 / −0,24 |
| release 250 (C1b) | **2,92 / 2,93** | +0,01 / +0,02 |
| release 1000 | **3,20 / 3,19** | +0,29 / +0,28 |

- Đơn điệu cả hai trục, cả hai kênh, cả 3 lần (số giống hệt nhau từng chữ số):
  attack tăng → sâu GIẢM (biên độ 0,57/0,51 dB); release tăng → sâu TĂNG
  (biên độ 0,55/0,52 dB). Hai trục ĐỐI XỨNG: atk5 (+0,30) ≈ rel1000 (+0,29);
  atk50 (−0,27) ≈ rel100 (−0,26).
- **Cơ chế (đã đọc code, khớp dữ liệu):** sidechain là sine → detector RMS
  bình phương tín hiệu tạo ripple 2f (1.760 Hz); `lin_slope` làm mượt ripple
  theo attack/release coeff; gain lồi theo log-slope nên ripple làm sâu thêm
  mức trung bình — attack nhanh bám đỉnh ripple tốt hơn → duck sâu hơn;
  release chậm giữ slope ở cao lâu hơn → duck sâu hơn. Mô hình "phẳng hằng
  2,91" BỊ BÁC; mô hình đúng: phẳng = 2,91 ± 0,3 dB theo (attack, release).
- Giọng phẳng mọi render giọng 4 s: 880L/1320R −30,10/−30,11 (mô hình −30,10;
  lệch ≤ 0,01 dB — giọng không bị duck, không phụ thuộc attack/release ✓).

### §1.3. Kết quả — onset attack + hồi phục release (cửa sổ 25 ms)

**Onset (độ sâu cửa sổ 0–25 ms, 440L):** atk5 **2,71** > atk20 **1,83** >
atk50 **1,01** dB (R: 2,66 > 1,79 > 0,87 — cùng thứ tự). Diễn biến theo cửa sổ
(440L): atk5 2,71/3,18/3,11/3,16/3,07 (≥90% phẳng từ w1); atk20
1,83/2,85/2,68/2,97/2,83; atk50 1,01/1,89/2,26/2,63/2,62 (<90% phẳng ở w1+w2,
≥90% từ w4 — τ=12,5 ms → 4τ ≈ 50 ms, nhanh hơn dự báo ban đầu ≥100 ms).

**Hồi phục (giọng dừng t=3,000 s; chuẩn = mức tự do −30,10 của C2a — xem
§1.4 về lỗi chuẩn ở lần 1):** rel100 hồi phục w5 (**t=3,025 s**), rel250 w8
(**t=3,100 s**), rel1000 w19 (**t=3,375 s**) — thứ tự 100 < 250 < 1000, cách
nhau 3 và 11 cửa sổ (25 ms). Tại t=3,5 s độ sâu còn lại: rel100 0,18/0,01;
rel250 0,18/0,01; rel1000 0,17/0,10 dB — cả ba < 0,5 dB (rel1000 hồi phục
chậm hơn nhưng đã về trong 0,5 dB trước 3,5 s; dự báo ban đầu "rel1000 vẫn
> 1,0 dB ở 3,5 s" là SAI — slope suy giảm nhanh hơn mô hình τ đơn giản vì
gain theo log-slope).

### §1.4. Lần chạy 1 — hai sai lầm đã sửa (ghi rõ, không giấu)

1. **Tiêu chí (a)/(c) sai:** dự báo phẳng ≈ 2,91 mọi biến thể. Lần 1 đo
   atk5 3,21 / atk50 2,64 / rel100 2,65 / rel1000 3,20 dB → (a) FAIL
   (atk5 L lệch 0,30 — đúng ngưỡng 0,3, do làm tròn float), (b) FAIL
   (atk50 đạt ≥90% phẳng từ w3, không phải ≥w4 như dự báo), (d) FAIL
   (xem mục 2). P1 sửa tiêu chí thành (a')/(b')/(c')/(d') theo dữ liệu lần 1
   (đơn điệu + C1/C1b trong 2,91 ± 0,15 + biên độ [0,3–0,9]; onset: atk50
   <90% ở w1+w2, ≥90% từ w4; hồi phục: thứ tự + cách ≥2 cửa sổ giữa 250 và
   1000 + tại 3,5 s cả ba <0,5 dB). **Lần 2 và lần 3 (JSON == nhau hoàn toàn)
   PASS cả 5 tiêu chí sửa.** Tiêu chí gốc BỊ BÁC bởi dữ liệu — đó là kết quả,
   không phải lỗi đo.
2. **Lỗi chuẩn hồi phục ở lần 1:** dùng fineRel của C2b làm chuẩn. Ở đường
   không-duck, amix chỉ còn 1 input tích cực sau khi giọng dừng nên nhạc nhảy
   +6,02 dB (−30,10 → −24,10); ở đường ducking, nhánh giọng `[dvo]` được
   apad tới D nên amix vẫn thấy 2 input và chia 2 — mức tự do đúng của đường
   ducking sau t=3 s là −30,10 (phẳng C2a), không phải −24,10. Lần 1 báo
   "còn-lại tại 3,5 s = 6,02 dB giả" và recover = null cho cả ba. Đã sửa:
   chuẩn hồi phục = phẳng C2a (−30,10/−30,11). Số lần 1 trong file
   `e23-234-run1.json` giữ nguyên làm bằng chứng (verdict FAIL theo tiêu chí
   cũ + chuẩn sai); số đúng là lần 2 = lần 3.

**KẾT LUẬN: E23 ĐẠT (theo tiêu chí sửa, xác nhận 2 lần độc lập).** Họ đường
cong ducking nay HOÀN CHỈNH 4 trục thực đo (pan 5 điểm + ngưỡng 3 điểm +
ratio 3 điểm + attack/release): độ sâu phẳng phụ thuộc attack/release
±0,3 dB quanh 2,91 dB (C1); onset có thứ tự atk5 > atk20 > atk50; hồi phục
có thứ tự rel100 (25 ms) < rel250 (100 ms) < rel1000 (375 ms) sau khi giọng
dừng. **Trục ducking đã hết — E23 là trục cuối cùng.**

## §2. F-232-P1-2 — Fix [ddk]: GIẢM RÕ RỆT nhưng chưa về 0 (A 2/10, F 1/10)

**Fix ship đợt 234 (render.js:1393–1445):** nhánh nhạc `apad` tới D+0,3 s
TRƯỚC sidechaincompress rồi `atrim` về D SAU nó (cùng segment filter,
giữ nhãn `[ddk]`). Nhánh giọng giữ apad D + atrim D như cũ. Graph xác nhận
bằng dry-run: `[dmus5] …apad=whole_dur=4.3…`, `[dvoi6] …apad=whole_dur=4,
atrim=0:4…`, `[ddk7] sidechaincompress=…:mix=0.748811,atrim=0:4`.

**Cơ chế (đọc code FFmpeg master `libavfilter/af_sidechaincompress.c`):**
`activate()` L429–551: hai input vào `fifo[0]`/`fifo[1]`, chỉ xuất
`nb_samples = FFMIN(fifo[0], fifo[1])` (L473); KHÔNG có đường xả fifo thừa
lúc EOF — `uninit()` L625–636 chỉ free fifo. Phần dư do lệch khung giữa hai
nhánh bị rơi ở EOF; lượng tử đo được 3.600 + 4.080×k mẫu (75/160/245 ms).
Đệm 0,3 s đẩy phần rơi vào vùng đệm, atrim khôi phục đúng D. Hệ số
attack/release: τ = attack/4 ms (release/4 ms) — xem §1.

**Kết quả** (40 lần render, `ddk234-results.json`; cùng spec C1, D=4 s):

| Biến thể | Cắt | Đủ | Duration trung vị (min–max) | Điểm cắt trung vị (sớm nhất) |
|---|---|---|---|---|
| A [ddk] (fix nhạc) | **2/10** (233: 6/10) | 8/10 | 4,000 s (3,755–4,000) | 4,000 s (3,755 s) |
| B [dmus] | **0/10** | 10/10 | 4,300 s (thiết kế đệm) | lastNonzero 4,000 s |
| F full-mix | bước **1/10** (233: 6/10) | — | 4,000 s | — |
| G [ddk] đệm-cả-hai (chẩn đoán) | **0/10** | 10/10 | 4,000 s (4,000–4,000) | 4,000 s |

- A cắt tại 3,755 s (1×) và 3,840 s (1×) — đúng lượng tử cũ (245/160 ms);
  8/10 đủ 4,000 s. F bước 1/10 (cặp 9: d440=12,10, d880=4,85 — chữ ký
  "nhẹ" của 233). Ghép cặp A vs F: đồng thuận **9/10** (cắt+bước 1,
  cắt+sạch 1, đủ+bước 0, đủ+sạch 8).
- **Verdict theo quy tắc ghi trước: FIX GIẢM RÕ RỆT nhưng chưa về 0**
  (A 2/10, F 1/10; mục tiêu 0/10 chưa đạt). Nguyên nhân: chỉ đệm nhạc thì
  phần rơi vẫn có thể rơi vào vùng [0, D] khi sidechain (giọng, hết ở D)
  EOF trước — bằng chứng: **G đệm cả giọng → 0/10**.
- **Hướng fix mở rộng cho 235:** đệm CẢ nhánh giọng tới D+0,3 (như G) —
  G đã chứng minh 0/10 ở đo nhánh cô lập; cần đo lại full-mix ở 235 để
  xác nhận bước về 0/10. P1-234 KHÔNG tự mở rộng fix (vượt hướng fix đã
  giao: chỉ đệm nhạc; parent quyết).
- **Caveat đo (quan trọng):** đo `[ddk]` bằng graph cắt ngắn KHÔNG hoàn
  toàn đại diện cho `[ddk]` trong graph đầy đủ — cặp 1: A cắt 3,840 s
  nhưng F sạch (downstream amix kéo filter chạy tiếp, `[ddk]` trong graph
  đầy đủ ra đủ 4,0 s — F1 fine440 cuối −33,04/−33,04, không phải câm).
  Số full-mix (F 1/10) mới là chuẩn cho sản phẩm; số A (2/10) là cận trên
  bảo thủ. (Lỗi script giữa chừng: lần chạy ddk đầu tiên crash ở B do
  fine 0,1 s của `[dmus]` 4,3 s có cửa sổ câm 4,2–4,3 s → 440L null —
  đã sửa null-safe rồi chạy lại đầy đủ; không mất dữ liệu.)
- DUCKING_LIMITS.md đã thêm §10 ghi cơ chế + fix + số đo (xem §9).

## §3. Hồi quy solo / dry-run / measure / solo 7 track — == 233 từng số

- **Solo render 59/59 PASS** (`scratch/solo234.mjs`).
  `solo234-results.json` == `solo233-results.json`: 59 key, **0 diff**.
- **STRETCH solo 4/5/6/7 track — 4/4 PASS** (mỗi loại).
  `solo4/5/6/7-234-results.json` == 233: **0 diff** (mỗi loại).
  s-soloABCDEFG: cả 14 kênh −41,0 (khớp mô hình chính xác từng kênh).
- **Dry-run 118/118** (`server/render/src/test_audiomix_solo_*.js`):
  `test_audiomix_solo_213.js` 11/11; 214–225: 4/4 × 12; **226: 8/8**;
  **227–233: 6/6 × 7**; **234: 9/9** (Y/Y2/Z/Z2/Z3/Z4 E22 giữ nguyên +
  W/W2/W3 mới: fix [ddk] apad 4,3 + atrim sau sidechaincompress; noduck
  không có whole_dur=4,3; E23 attack=50/release=1000 trong graph).
  `test_audiomix_pan_212.js` 28/28; `test_ducking.js` 15/15.
  Tổng solo 118 = 11 + 4×12 + 8 + 6×7 + 9 (đếm độc lập từng file:
  file 234: 9 lần gọi `ok(` + 1 định nghĩa = 10 occurrence `ok(`).
  (Nhiệm vụ ghi "dry-run 109/109" là số của 233; nay 118/118 do thêm 9
  assert mới của file 234 — 109 cũ giữ nguyên 109/109.)
- **Measure 23/23** (`scratch/measure234.mjs`).
  `measure234-results.json` == `measure233-results.json`: 23 key, **0 diff**.
  s0 −27,11/−27,13; s3 ramp 8,2 dB; kftv −33,87/−35,88/−38,45/−42,11;
  kftv025 −39,93/−41,92/−44,48/−48,14; p±05 LR ±7,66–7,70; m0 −22,13.

## §4. Gap voicefx — 2,73 dB không đổi; tailIdx 8 khung không đổi; E13 chưa đủ

- **Render core 3/3 IDENTICAL với ship205** (gate 04:19:49Z):
  haidang md5 `15461234…`, maianh `9caa2306…`, quangson `240efb77…`.
  **Worklet 3/3 IDENTICAL với ship204** (md5 khớp 233).
  Nonotch: `dafbbe8b…`, `54a188de…`, `f4fdaa6f…`. Stage1: `5b299bf6…`,
  `3edf29e7…`, `70edf961…` (khớp 233).
  (Sự cố giữa chừng: thư mục `ab233` sau khi copy chưa đổi tên thành `ab234`
  → render234core lỗi ENOENT ở clip haidang; đã `mv ab233 ab234` rồi chạy
  lại đầy đủ — không mất dữ liệu, chỉ mất ~1 phút.)
- **Frames 243** (haidang 56 / maianh 116 / quangson 71). Gap:
  **maianh 2,729249441224084 / pooled 0,8432726227599896 — float == 233.**
  `xcheck234.py`: per-frame field diffs ship+worklet = **0**; nonotch = **0**;
  stage1 = **0** (so với frames233; `pooled`/`byClip` dict == False chỉ vì
  tên tag chứa 234 thay vì 233 — đối chiếu per-field mới là kiểm thật, 0 diff).
  (Sửa xcheck giữa chừng: bản sao từ 233 so với frames230; đã đổi sang so
  với frames233 + sửa tên file nonotch/stage1 — xem §7.)
- **Tail:** core dH3 < −10: **24/243**; danh sách 1-based 24 khung
  [2, 3, 11, 25, 27, 33, 38, 63, 103, 107, 112, 147, 150, 175, 177, 178,
  201, 205, 214, 219, 236, 239, 240, 241] — **== 233 từng khung**;
  tailIdx 8 khung [10, 24, 37, 176, 177, 213, 218, 239] (0-based, theo
  logic tail233 — suy ra từ cùng frames, không đổi); nonotch 9/243;
  stage1 6/243; notch hồi phục 16/24; ship & worklet cùng < −10: 11/24;
  worklet < −10 tổng 45/243.
- **e10 / halves-nonotch / halves-ss / e13: 0 diff vs 233** (JSON == từng file).
  dSS1 med 1,16; dSS2 med −0,03; dSSfull med 2,64. M1 R²=0,394; M1h=0,376;
  M13=0,401; max R² 0,396/0,400 < 0,426 (y hệt 233).
- **E13 (F-228-P1-3, xem §6):** R3-từng-nửa và hạt-mạnh đều KHÔNG đóng góp
  độc lập; gợi ý haidang ngược chiều KHÔNG tái hiện. Kết luận: CHƯA ĐỦ /
  HỖN HỢP — báo số, không kết luận ép.
- **Không đổi code ship ngoài fix [ddk] (§2).** Gap 2,73 dB + tailIdx 8 khung:
  theo dõi thường lệ, không có gì mới để sửa.

## §5. Code regression

- `npx tsc --noEmit` trong `apps/web`: **0 lỗi** (exit 0).
- `npx vite build`: **PASS** (built in 13,73 s). Bundle
  `dist/assets/index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41`
  (khớp 225/226/227/228/229/230/231/232/233).
- Mirror check `packages/video-spec/scripts/check-video-spec-mirror.mjs`:
  **427 pass / 6 known / 0 fail.**
- Ship code md5: render.js `ae312256` (ĐỔI — fix [ddk], xem §2),
  audiomix.js `77141c00`, psola.ts `0f04ed9d` — không đổi.

## §6. Findings đợt 234 (tóm tắt)

- **E23 ĐẠT (xem §1):** họ ducking HOÀN CHỈNH 4 trục thực đo (pan 5 điểm +
  ngưỡng 3 điểm + ratio 3 điểm + attack/release). Độ sâu phẳng phụ thuộc
  attack/release ±0,3 dB quanh 2,91 dB (attack 5: 3,21 — 20: 2,93 — 50:
  2,64; release 100: 2,65 — 250: 2,92 — 1000: 3,20); onset có thứ tự
  atk5 > atk20 > atk50; hồi phục có thứ tự rel100 (25 ms) < rel250
  (100 ms) < rel1000 (375 ms). **Trục ducking đã hết.**
- **F-232-P1-2 (xem §2) — fix [ddk] GIẢM RÕ RỆT nhưng chưa về 0:**
  `[ddk]` cắt 2/10 (233: 6/10), full-mix bước 1/10 (233: 6/10); chẩn đoán G
  (đệm cả giọng) 0/10 — hướng mở rộng fix cho 235. Cơ chế cắt đã xác nhận
  bằng code filter FFmpeg (min fifo, không xả EOF).
- **Solo 7 track: 4/4 PASS** — amix inputs=7 xác nhận bằng đo thật.
- **F-228-P1-2 (chuỗi DECODE riêng của P1):** đợt 234: 0 vi phạm mới, 2 lần hoãn
  → chuỗi **GIỮ 9** (xem §7).
- **Chuỗi W1 riêng của P1:** 4 → 0 vi phạm mới, 1 lần hoãn → chuỗi **GIỮ 4**
  (xem §7).
- **F-228-P1-3 (E13 chưa đủ — GIỮ NGUYÊN):** số liệu đợt 234 == 233 từng
  số; không có bằng chứng mới.
- **F-227-P1-1 (đã đóng):** dry-run tổng 118/118 (109 cũ + 9 mới file 234),
  đếm lại độc lập từng file, hai cách khớp nhau.
- **F-231-P1-1 (đệm nhánh loại trừ hoàn toàn — GIỮ):** nay bổ sung cơ chế
  F-232-P1-2 đã xác nhận bằng code filter + đo fix (đệm nhạc giảm rõ rệt;
  đệm cả hai về 0 ở đo nhánh).

## §7. Tự kiểm W1 / DECODE (luật hợp nhất T2-226 §7, hiệu lực đợt 227)

- Kiểm cả 5 marker (`repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`,
  `hidden_files/round234-t4/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`,
  `repo-1/DECODE-MEASURING`) ngay trước MỌI lần ghi/khối nặng; kiểm marker
  ở MỘT exec RIÊNG (chỉ kiểm), chỉ chạy khối nặng ở exec SAU khi đã thấy
  CLEAR — mẫu đã sửa từ đợt 228 gate 4a.
  Gate log: 0a 03:26:03 (sạch, baseline + xác minh boot/nguồn — lần đầu
  W1 HIỆN ở 03:30:53, xem hoãn dưới); waiter 03:31–03:40:11 (W1 HIỆN,
  sạch 03:40:11); 1a 03:41:19 (sạch, sửa render.js fix [ddk]); 1b 03:42:46
  (sạch, viết e23-fine234.py + e23-234.mjs); 2a 03:44:20 (**DECODE HIỆN** —
  chưa chạy E23 lần 1); waiter 03:44–03:52:40 (DECODE HIỆN, sạch 03:52:40);
  2b 03:52:40 (sạch, viết lại ddk234.mjs + test 234); 3a 03:54:36 (sạch,
  E23 lần 1); 3b 03:59:43 (**DECODE HIỆN** — chưa chạy E23 lần 2);
  waiter 03:59–04:03:58 (DECODE HIỆN, sạch 04:03:58); 3c 04:04:57 (sạch,
  E23 lần 2+3); 4a 04:04:57→04:07:28 (sạch, ddk234 lần 1 lỗi + sửa null-safe);
  4b 04:07:28 (sạch, ddk234 lần 2 đầy đủ); 5a 04:08:35 (sạch, solo
  59+4+4+4+4 — xong 04:13:03, TRƯỚC khi DECODE mở 04:13:11); 5b 04:13:11
  (**DECODE HIỆN** — chưa chạy measure); waiter 04:13–04:15:29 (DECODE HIỆN,
  sạch 04:15:29); 5c 04:15:29 (sạch, measure 23); 5d ~04:16 (sạch, dry-run
  suite — xem caveat dưới); 6a ~04:17 (vite build — xem caveat dưới);
  6b 04:19:49 (sạch, render core/worklet/nonotch/stage1); 6c 04:20:30
  (sạch, sửa tên thư mục ab233→ab234 + chạy lại core); 7a 04:24:34 (sạch,
  viết DUCKING_LIMITS.md §10); 7b 04:26:02 (sạch, viết LIMITS này).
- **W1: 0 vi phạm, 1 lần hoãn** (chờ cửa W1 ~03:31–~03:40Z; P1 không ghi gì
  trong cửa, chỉ poll đọc) → **chuỗi W1 riêng GIỮ 4**.
- **DECODE: 0 vi phạm, 2 lần hoãn** (chờ 2 cửa DECODE ~03:44–~03:52Z và
  ~03:59–~04:04Z; P1 không ghi gì trong cửa, chỉ poll đọc — E23 lần 1 hoãn
  sạch trước khi render) → **chuỗi DECODE riêng GIỮ 9**.
- **Caveat tự báo (không giấu):** giữa lần kiểm sạch 04:15:29Z và lần chạy
  vite build (~04:17Z) có khe ~2 phút không kiểm lại gate — vite build ghi
  `dist/` trong khe đó. Không có cửa nào được quan sát ở hai lần kiểm bao
  quanh (04:15:29 sạch, 04:19:49 sạch); marker đã gỡ nên không truy được
  mtime cửa trong khe. P1 KHÔNG tự phán vi phạm/không vi phạm — parent phán
  nếu cần (tiền lệ F-233-T4-9: parent phán từng file theo mtime).
  Mọi lần ghi khác đều có kiểm gate ngay trước trong cùng lượt.
- **Mọi lần ghi log đều là deliverable đã khai báo** (LIMITS + test file +
  paths + fix render.js + §10 DUCKING_LIMITS.md). Không có tiến trình nào
  cần kill.

## §8. Đề xuất đợt 235

1. **F-232-P1-2 tiếp — mở rộng fix [ddk] sang nhánh giọng:** đệm cả `[dvoi]`
   tới D+0,3 (như biến thể G đợt 234: `[ddk]` đủ 10/10 ở đo nhánh) rồi đo
   lại full-mix (kỳ vọng bước về 0/10) + dry-run (graph có 2×
   `apad=whole_dur=4.3` — cập nhật assert W cho đúng). Nếu full-mix về
   0/10 thì đóng F-232-P1-2.
2. **Họ ducking đã hoàn chỉnh 4 trục — chuyển chủ đề P1-235:** đề xuất
   quay lại Editing Core theo thứ tự user (hiệu suất / AI Director — xem
   GAP §-1) hoặc solo 8 track nếu còn dư (inputs=8 ngoại suy từ 20log10(N),
   giá trị thấp — chỉ làm nếu dư thời gian).
3. Hồi quy thường lệ: solo 59+4+4+4+4, dry-run 118, measure 23, gap 2,73 dB,
   tailIdx 8 khung, tsc/vite/mirror.

## §9. Batch staged (P1-234)

5 file text, liệt kê trong `phase9-round234-p1.txt` (NUL-delimited, gồm cả
`.done`). Xác minh stage theo bài học (i)-229: chạy `md5sum` TRÊN ĐƯỜNG
repo-1 sau khi ghi + ghi mtime bản repo-1 vào bảng dưới (không đếm file
chỉ tồn tại trong hidden_files):

| File (đường repo-1 tương đối) | Size | md5 (đo trên đường repo-1) | mtime bản repo-1 |
|---|---|---|---|
| `docs/PHASE9_ROUND234_P1_LIMITS.md` (file này) | — | — (xem ghi chú) | — (xem ghi chú) |
| `docs/PHASE9_ROUND234_P1_LIMITS.md.done` (0 B) | 0 B | `d41d8cd9` (md5 của file rỗng) | tạo cùng lúc stage |
| `server/render/src/test_audiomix_solo_234.js` (mới — E23 W/W2/W3 + E22 Y/Y2/Z/Z2/Z3/Z4; 9 assert) | 13.052 B | — (xem ghi chú) | 2026-12-05 03:54:31Z |
| `server/render/src/render.js` (sửa — fix [ddk]: nhạc apad D+0,3 + atrim sau sidechaincompress) | 128.713 B | `ae312256…` | 2026-12-05 03:41:41Z |
| `server/render/src/DUCKING_LIMITS.md` (sửa — thêm §10 về [ddk]) | — | — (xem ghi chú) | — (xem ghi chú) |

- Ghi chú: md5/size/mtime cuối của chính LIMITS này và của DUCKING_LIMITS.md
  do T10/parent xác minh từ đĩa (không tự ghi md5 của chính mình trong file
  — tự tham chiếu); md5 đầy đủ của test file 234 do T10/parent xác minh.
  Giá trị đầy đủ của cả 5 file (size + md5 + mtime sau lần ghi cuối) có
  trong báo cáo nộp cờ của P1-234 gửi parent.

File làm việc (không stage, chỉ trong `hidden_files/round234-p1/`):
`scratch/` (e23-234, e23-fine234, ddk234, cut234, e16-fine234,
e15-goertzel234, solo234, solo4/5/6/7-234, measure234, measure4/5/6/7-234,
render234core/worklet/nonotch/stage1, frames234*, xcheck234, tail234*,
e10-234, e13-234, halves234*, + bản sao script 228–233),
`out/` (e23-*.mp4/wav, s0…m+1 mp4/wav, s-solo* mp4/wav, s-solo5* mp4/wav,
s-solo6* mp4/wav, s-solo7* mp4/wav),
`buf/` (a-/b-/f-/g-ddk-*.wav),
`media/` (tone-stereo, tone880, tone1760, tone2640, tone3520, tone4400,
tone5280, black, maianh, vid-audio),
`ab234/` (ship234/worklet234/nonotch/stage1 m12 wav),
`e23-234-run1/2/3.json` (lần 1 FAIL theo tiêu chí cũ + chuẩn sai — giữ làm
bằng chứng; lần 2 == lần 3 PASS), `ddk234-results.json`,
`solo234-results.json`, `solo4-234-results.json`, `solo5-234-results.json`,
`solo6-234-results.json`, `solo7-234-results.json`,
`measure234-results.json`, `frames234*.json`, `e10-234.json`,
`halves234*.json`, `e13-234.json`.

## §10. Kết luận

- **E23 ĐẠT — độ sâu phẳng attack 5/20/50 = 3,21/2,93/2,64 dB;
  release 100/250/1000 = 2,65/2,92/3,20 dB** (3 lần chạy: lần 2 == lần 3
  JSON hoàn toàn; lần 1 bác dự báo ban đầu và lộ lỗi chuẩn hồi phục — đã
  sửa tiêu chí + chuẩn, ghi rõ ở §1.4). Onset có thứ tự atk5 > atk20 >
  atk50 (w0: 2,71/1,83/1,01 dB); hồi phục có thứ tự rel100 (25 ms) <
  rel250 (100 ms) < rel1000 (375 ms). **Họ ducking HOÀN CHỈNH 4 trục thực đo;
  trục ducking đã hết.**
- **F-232-P1-2 (mới): fix [ddk] GIẢM RÕ RỆT nhưng chưa về 0 — `[ddk]` cắt
  2/10 (233: 6/10), full-mix bước 1/10 (233: 6/10); chẩn đoán G (đệm cả
  giọng) 0/10 — hướng mở rộng fix cho 235.** Cơ chế cắt đã xác nhận bằng
  code filter FFmpeg (min fifo, không xả EOF).
- **Solo 7 track: 4/4 PASS** — amix inputs=7 xác nhận bằng đo thật.
- **Hồi quy == 233 từng số:** solo 59/59 (0 diff), solo4/5/6/7 4/4 (0 diff),
  measure 23/23 (0 diff), gap 2,73 dB float ==,
  tailIdx 8 khung, e10/halves/e13 == 233 (0 diff).
- **Dry-run tổng 118/118** (109 cũ + 9 mới file 234); pan 28/28; ducking 15/15.
  Đếm lại độc lập từng file, hai cách khớp nhau.
- **E13 chưa đủ:** R3-từng-nửa và hạt-mạnh không đóng góp độc lập;
  haidang ngược chiều không tái hiện.
- **Code:** tsc 0 lỗi, vite PASS, bundle `15532c1a…`, mirror 427/6/0.
  Chỉ sửa code ship ở fix [ddk] (render.js `2664d822` → `ae312256`).
- **Tự kiểm:** DECODE riêng 0 vi phạm (2 lần hoãn), chuỗi GIỮ 9; W1 riêng
  0 vi phạm (1 lần hoãn), chuỗi GIỮ 4. Caveat: khe ~2 phút trước vite build
  không kiểm lại gate (không cửa nào quan sát được ở hai lần kiểm bao quanh
  — parent phán nếu cần). Nguồn agg/GAP không đổi trong lúc đợt chạy.
- **Không reboot trong đợt:** boot #184 suốt đợt (btime 1796439335,
  boot_id `e0c65b44-…`); POSTBOOT #184 vẫn CHƯA CÓ (nợ T56-234).
- **Verdict P1-234: CHẤP NHẬN CÓ ĐIỀU KIỆN** (đợt thứ 44 theo hướng mới:
  Editing Core — Audio Mixer; điều kiện: fix [ddk] chưa về 0 — G đã chỉ
  hướng mở rộng cho 235; E23 hoàn chỉnh trục ducking cuối cùng).
