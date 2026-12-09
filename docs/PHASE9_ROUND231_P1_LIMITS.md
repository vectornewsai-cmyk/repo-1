# PHASE9_ROUND231_P1_LIMITS.md — P1-231 (Audio Mixer: E20 Ducking × Pan −1 + B2 Lặp 20× + Biến Thể Kết Hợp B2+B3)

## §0. Bối cảnh, nguồn gốc, luật dừng

- **Đợt 231** — Editing Core — Audio Mixer, đợt thứ 41 theo hướng mới. Mở lượt cron
  12:35 +07 04/12/2026 (run 263). Hạn cứng 08:35:51Z 04/12/2026; cờ nộp trước ~08:00Z.
- **Boot mở đợt: #179** (btime 1796361145 = 05:12:25Z 04/12, boot_id
  `2da672dd-…`) — xác nhận bởi parent trong §14.2-230 (b) (parent xác minh trực
  tiếp qua /proc/stat + boot_id + uptime) và kiểm lại trực tiếp lúc mở
  05:45:37Z (boot_id khớp `/proc/sys/kernel/random/boot_id`; btime khớp) và
  lúc 06:10:29Z (không đổi — không có reboot mới trong lúc đợt chạy).
  **POSTBOOT #179 CHƯA CÓ** (nợ T56-231, theo (s)-230).
- **Nguồn gốc xác minh lúc mở (~05:45Z) — KHỚP baseline brief:**
  agg-230 `docs/PHASE9_ROUND230_LIMITS.md` **51.546 B / `55da3b3e`**;
  GAP `PHASE9_GAP_ANALYSIS.md` **1.582.651 B / `94fcb746` / 2.945 dòng**;
  **§14.2-230 TRỐNG** (parent chưa viết quyết 230; dùng §12/§13 của T10-230
  + §8.1 P1-230 làm bàn giao — GHI RÕ nguồn là §14.1/T10 chứ KHÔNG phải
  quyết parent).
  **Nguồn gốc kiểm LẠI ngay trước khi viết (06:10:29Z) — THAY ĐỔI HỢP PHÁP
  trong lúc đợt chạy:**
  - agg-230 nay **75.937 B / `0cfd825b`** (mtime 05:59:54Z): **§14.2-230 ĐÃ
    ĐƯỢC VIẾT trong lúc đợt 231 chạy** — lúc mở đợt (05:45:37Z) còn TRỐNG
    (md5 `55da3b3e`); T01-231 kiểm ~05:49Z vẫn TRỐNG (ghi trong GAP §159).
    Nội dung §14.2 đọc đầy đủ lúc 06:10:29Z (19 bullet (a)–(s)): verdict
    CHẤP NHẬN CÓ ĐIỀU KIỆN, đợt sạch thứ 22, tổng điền sẵn GIỮ 32,
    parent-230 = lần thứ 274; (k)/(s) xác nhận phạm vi P1-231 (B2 lặp 20×
    + B2+B3 10× + E20 ducking × pan −1). Nội dung khớp brief điều phối —
    không mâu thuẫn với hướng làm của P1-231. **Nguồn gốc của §14.2-230 do
    parent xác nhận lúc đóng 231; P1 chỉ ghi sự kiện trên đĩa, KHÔNG tự
    phán tác giả.**
  - GAP nay **ba4da3b6 / 2.957 dòng** (+12 dòng): §159 do T01-231 viết
    (theo (s)-230) — **xác minh là APPEND THUẦN: 1.582.651 byte đầu của
    GAP hiện tại md5 đúng `94fcb746`**; phần thêm vào là §159 (tóm tắt đợt
    230 + survey boot #179, ghi rõ §14.2-230 TRỐNG khi T01 kiểm ~05:49Z).
    Không có sóng lật mới.
  - Quan sát ghi lại cho T10/parent (KHÔNG tự phán verdict): agg-230 mtime
    05:59:54.27Z rơi vào lúc marker DECODE-MEASURING đang hiện trên đĩa
    (P1 thấy HIỆN lúc 05:58:02Z, thấy VẮNG lúc 05:59:55Z — cửa đóng trong
    khoảng ~1 giây quanh thời điểm ghi). P1 không ghi gì trong cửa đó
    (chỉ poll đọc); việc phán xét lần ghi này thuộc T10/parent theo quy
    tắc mới (i)-230 (quy trình đóng sổ của parent kiểm gate trước mỗi lần ghi).
  Ship code: `server/render/src/render.js 2664d822`, `server/render/src/audiomix.js
  77141c00`, `apps/web/src/lib/psola.ts 0f04ed9d` — không đổi so với đợt 230
  (kiểm lúc setup và 06:10:29Z).
- **Luật dừng:** trước MỌI lần ghi/khối nặng đều kiểm lại md5 các nguồn trên
  + 4 đường marker. Không tự khôi phục gì. Không dùng MEMORY.md hay AGENTS.md
  làm nguồn quyết.
- **Giao phẩm đợt này (3 file, xem §9):** LIMITS này + `.done` 0 B cùng tên +
  `server/render/src/test_audiomix_solo_231.js` (mới). **KHÔNG PUSH — chỉ stage.**
- **Lưu ý thủ tục (xem §7):** đợt này có **0 vi phạm W1/DECODE** (1 lần hoãn
  DECODE ~7 phút ở gate 4a — chờ clear rồi mới viết test file). Không có độ
  lệch thủ tục nào: mọi khối (kể cả khối chạy nối tiếp và khối frames) đều
  có kiểm marker riêng ngay trước — đã sửa theo bài học đợt 230.

## §1. E20 — Ducking × Pan −1: đối xứng +1 trong 0,00 dB — ĐẠT

**Câu hỏi:** đường cong duck-theo-pan còn thiếu điểm pan −1 phía trái (E18 chỉ
đo +1 → 0,66 dB; E19 đo pan ±0,5 = 1,26–1,29 dB). Pan −1 có đối xứng +1 không?
(Hoàn thiện đường cong duck-theo-pan: 5 điểm −1 / −0,5 / 0 / +0,5 / +1, nay
đủ cả hai phía.)

**Giả thuyết (đọc code TRƯỚC khi đo + probe e20-probe231):** sidechain SAU
pan (đã ĐẠT ở E18/E19), `link=average, detection=rms`. Pan −1 equal-power:
gL=cos(0°)=1, gR=sin(0°)=0. Mức sidechain trung bình (linear) = (1+0)/2 =
0,5 → −6,02 dB so với giọng giữa. Giọng RMS −27,1 dB → sidechain ≈ −33,1 dB,
~2,1 dB DƯỚI ngưỡng −31. Theo mô hình tuyến tính độ sâu duck ≈ 0 — NHƯNG
E18 đo pan +1 = 0,66 dB (dư do soft-knee) → **dự báo độ sâu duck pan −1
≈ 0,66 dB, đối xứng pan +1 trong ±0,5 dB.**

**Probe graph** (`scratch/e20-probe231.mjs`, gate 2a 05:48:48Z): E20−
`pan=stereo|c0=1*c0|c1=0*c1` count 1, TRƯỚC `asplit` ✓; E20+
`pan=stereo|c0=0*c0|c1=1*c1` count 1, TRƯỚC asplit ✓;
sidechaincompress CÓ; `threshold=0.028184` ✓, `mix=0.748811` ✓;
`eval=frame` 0 (phẳng). C1 (pan 0): sidechain CÓ, không filter `pan=` nào.
C2 (ducking TẮT): KHÔNG sidechain. Z (clip pan −1) / Z3 (clip pan +1):
filter pan đúng hệ số, TRƯỚC asplit.

**Thiết kế:** A nhạc = tone-stereo.wav (440L/660R), B giọng = tone880.wav
(880L/1320R), D = 4 s, không solo. Ducking `{enabled, voiceTrackId:"b",
thresholdDb:-31, ratio:4, attackMs:20, releaseMs:250, duckAmountDb:12}` —
Y HỆT E18/E19. Đối chứng cùng lượt: C1 = TRACK B pan 0 + ducking BẬT;
C2 = TRACK B pan +1 + ducking TẮT (mức tự do); E20+ = TRACK B pan +1 +
ducking BẬT (đối chứng đối xứng trong cùng lượt).

**Kết quả render thật** (`scratch/e20-231.mjs`, 3 lần chạy độc lập; mức phẳng =
median w0–w2 theo quy tắc F-228-P1-1):

| Lần chạy | E20− 440L/660R phẳng | E20+ 440L/660R phẳng | C1 440L/660R phẳng | C2 440L/660R phẳng |
|---|---|---|---|---|
| 1 (05:49Z) | −30,78 / −30,77 | −30,78 / −30,77 | −33,03 / −33,04 | −30,12 / −30,11 |
| 2 (05:49Z) | −30,78 / −30,77 | −30,78 / −30,77 | −33,03 / −33,04 | −30,12 / −30,11 |
| 3 (05:50Z) | −30,78 / −30,77 | −30,78 / −30,77 | −33,03 / −33,04 | −30,12 / −30,11 |

Ba lần: flats **giống hệt nhau từng số**. Độ sâu duck (C2flat − E20flat):
**E20− = 0,66 / 0,66 dB; E20+ = 0,66 / 0,66 dB** (dự báo 0,66 ✓, đúng
từng số sau làm tròn). **Đối xứng |E20− − E20+| = 0,00 dB cả 2 kênh**
(≤ 0,5 ✓). Độ sâu duck C1 = **2,91 / 2,93 dB** (khớp E16/E17/E18/E19: 2,91).
Giọng E20− 880L phẳng −30,10 dB (mô hình −30,10 — lệch **0,00 dB**);
1320R −129,22 dB (câm). Giọng E20+ 1320R −30,10 dB (lệch 0,00 dB);
880L −127,81 dB (câm). Giọng C1 880L −30,10 / 1320R −30,11 dB (mô hình
−30,10; lệch ≤ 0,01 dB). Giọng C2 1320R −30,11 dB; 880L −129,05 dB (câm).
Cửa sổ w3 (không dùng cho verdict, chỉ ghi nhận artefact đuôi): lần 1
không lần nào bước > 1,0 dB (dao động lớn nhất 0,71 dB, E20−); lần 2
E20+ w3 bước (440L −32,30 so với phẳng −30,78 = 1,52 dB); lần 3 C1 w3
bước mạnh (cả 2 kênh −40,70 so với phẳng −33,03 = 7,67 dB — mode từng
phần, xem §2).

**KẾT LUẬN: E20 ĐẠT.** Đường cong duck-theo-pan nay HOÀN CHỈNH 5 điểm thực đo
(độ sâu duck): pan −1 → **0,66 dB**; pan −0,5 → **1,26 dB**; pan 0 →
**2,91 dB**; pan +0,5 → **1,26 dB**; pan +1 → **0,66 dB**. Đường cong đơn
điệu, đối xứng hoàn toàn, khớp mô hình sidechain SAU pan + link=average
trong 0,01 dB ở mọi điểm kiểm giọng. Quy tắc đo giữ nguyên: chỉ dùng mức
phẳng w0–w2 cho render ducking.

## §2. F-231-P1-1 (MỚI) — B2 KHÔNG tái hiện với n=20: đệm nhánh nhạc đã duck LOẠI TRỪ HOÀN TOÀN

**Câu hỏi từ F-230-P1-1:** B2 2/10 đợt 230 (đầu mối duy nhất, Fisher p ≈ 0,17
— chưa đủ bằng chứng) có tái hiện với n lớn không? Và biến thể kết hợp
B2+B3 có triệt artefact đuôi không?

**Thiết kế** (`scratch/buf231.mjs`; cùng spec ducking C1, tone 440/660 +
880/1320, ffmpeg 8.1.2; graph lấy từ dry-run render.js rồi phẫu thuật
chuỗi — KHÔNG sửa code ship; tiêu chí bước Y HỆT twopass229/buf230):
- **OP (đối chứng, 20×):** graph gốc → AAC.
- **B2 (20×):** `[ddk]aresample=48000[ddk1]` — resample thường nhánh nhạc
  đã duck trước amix cuối (đầu mối đợt 230).
- **BC (10×, MỚI):** `[ddk]aresample=48000,apad=whole_dur=4[ddk1]` — KẾT
  HỢP B2+B3: resample thường rồi kéo dài nhánh nhạc đã duck tới đúng D=4 s
  (cả hai cơ chế cùng lúc: tái lượng tử hoá biên frame + chống
  sidechaincompress cắt ngắn đầu ra).
- Chạy **XEN KẼ round-robin** (i=1..20: OP, B2; thêm BC khi i≤10) để cân bằng
  tải hệ thống theo thời gian.
- **Tiêu chí NHẬN (ghi TRƯỚC khi chạy, theo §8.1 P1-230):** một biến thể chỉ
  được nhận nếu **BC 0/10 HOẶC B2 ≤ 1/20** VÀ đối chứng OP cùng đợt bước > 0
  (nếu OP 0/20 thì thí nghiệm KHÔNG phân biệt được) VÀ mức phẳng trung vị
  (lần sạch) lệch ≤ 0,5 dB so với OP.

**Kết quả** (50 lần render, `buf231-results.json`):

| Biến thể | Bước | Lần bước | Mức phẳng trung vị (lần sạch) 440/880 | Thời gian TB (min–max) |
|---|---|---|---|---|
| OP (gốc) | **11/20** | 1, 2, 3, 6, 8, 10, 12, 13, 15, 17, 20 | −33,04 / −30,11 | 1.515 ms (1.060–2.100) |
| B2 aresample 48000 | **12/20** | 1, 2, 3, 5, 6, 10, 11, 14, 15, 16, 17, 20 | −33,04 / −30,09 | 1.645 ms (831–2.374) |
| BC aresample+apad | **5/10** | 1, 2, 5, 6, 9 | −33,04 / −30,09 | 1.918 ms (1.072–2.689) |

- **KHÔNG biến thể nào ĐẠT tiêu chí nhận.** OP cùng đợt bước 11/20 — thí
  nghiệm phân biệt được.
- **B2 KHÔNG tái hiện (12/20 so với OP 11/20, Fisher exact p = 1,0):** đầu
  mối 2/10 đợt 230 là nhiễu cỡ mẫu nhỏ, không phải hiệu ứng thật. Gộp hai
  đợt: B2 14/30 vs OP 17/30, Fisher p = 0,61 — vẫn không hiệu ứng.
- **BC trung tính (5/10 so với OP 6/10 trong cùng cửa sổ i=1..10, Fisher
  p = 1,0):** kết hợp hai cơ chế cũng không sửa được artefact. Chữ ký bước
  của BC KHÁC OP/B2: cả 5 lần bước của BC chỉ lệch 440L (d440 = 11,53 /
  78,65) mà 880L gần như phẳng (d880 = 0,02–0,09) — trong khi OP/B2 bước
  cả hai kênh (d880 = 4,76 / 6,04) — apad đổi hình dạng artefact ở nhánh
  nhạc nhưng không giảm tỉ lệ bước.
- Tải hệ thống đợt này nặng suốt đợt (mọi lần render 831–2.689 ms, trung bình
  OP 1.515 ms so với 807 ms đợt 230 — nhiều luồng đợt 231 chạy song song);
  tỉ lệ bước OP 11/20 = 55% khớp 6/10 = 60% đợt 230 — nhất quán.
- Bước trùng lặp cao theo thời gian (lần 1, 2, 3, 6, 10, 15, 17, 20 bước ở
  cả OP và B2) — bước do thời điểm/tải, không do biến thể. Ba mode rời rạc
  đợt 228/229/230 tái hiện y hệt: từng phần (−45,15), đầy đủ (−94,96),
  nặng (−105,92 / −111,70).

**KẾT LUẬN: đệm nhánh nhạc đã duck LOẠI TRỪ HOÀN TOÀN — B1, B2, B3, BC
(4/4 biến thể) + two-pass đều không triệt artefact đuôi; F-230-P1-1 (đầu
mối B2) ĐÓNG với kết luận BÁC BỎ. KHÔNG đề xuất sửa code ship.** Hướng sửa
thật phải đổi: artefact không nằm ở đệm nhánh nhạc đã duck — ứng viên cho
232: tách encoder khỏi graph live (render PCM thô vs AAC cùng graph), hoặc
`amix dropout_transition`, hoặc chính sidechaincompress (xem §8).

## §3. Hồi quy solo / dry-run / measure / solo 5+6 track — == 230 từng số, solo 6 MỚI 4/4 PASS

- **Solo render 59/59 PASS** (`scratch/solo231.mjs`, gate 5a 06:02:21Z).
  `solo231-results.json` == `solo230-results.json`: 59 key, **0 diff**.
  Solo đơn ≈ −24,1 dB; amix 2 input ≈ −30,1 dB; kfvol ramp 8,2 dB;
  probe F-224-P1-1 −42,2 dB đúng mô hình.
- **STRETCH solo 4 track — 4/4 PASS** (`scratch/solo4-231.mjs`, gate 5b
  06:05:12Z). `solo4-231-results.json` == 230: **0 diff**.
  s-soloD: D −24,1; A/B/C mất. s-soloABCD: cả 8 kênh −36,1.
  s-soloABC: A/B/C −33,6; D mất. s-soloABD-trackVolD: A/B −33,6;
  D −39,6; C mất.
- **STRETCH solo 5 track — 4/4 PASS** (`scratch/solo5-231.mjs`, gate 9a
  06:09:01Z). `solo5-231-results.json` == 230: **0 diff**.
  s-soloE: E −24,1; A/B/C/D mất. s-soloABCDE: cả 10 kênh −38,1.
  s-soloABCD: A/B/C/D −36,1; E mất (−127,0/−124,8). s-soloABCE-trackVolE:
  A/B/C −36,1; E −42,2; D mất.
- **STRETCH solo 6 track (MỚI đợt này) — 4/4 PASS** (`scratch/solo6-231.mjs`,
  gate 9b 06:10:15Z; track F mới tone4400.wav L 4400 Hz / R 6600 Hz, sine,
  biên độ 0.5 — cùng cách tạo với tone880/1760/2640/3520; đo bằng
  `measure6-231.py` thêm tần số Goertzel 4400/6600):
  s-soloF: F −24,1; A/B/C/D/E mất. s-soloABCDEF: cả 12 kênh **−39,7**
  (mô hình −24,1 − 15,56 amix 6 input — khớp CHÍNH XÁC từng kênh).
  s-soloABCDE: A/B/C/D/E −38,1; F mất (−125,7/−116,7).
  s-soloABCDF-trackVolF: A/B/C/D −38,1; F −44,1 (mô hình −44,1 — lệch
  0,0 dB); E mất.
  **amix inputs=6 đã xác nhận bằng đo thật — không còn là ngoại suy.**
- **Dry-run 97/97** (gate 4b 06:00:23Z + suite): `test_audiomix_solo_213.js` 11/11;
  214–225: 4/4 × 12; **226: 8/8**; **227: 6/6**; **228: 6/6**; **229: 6/6**;
  **230: 6/6**; **231: 6/6** (Y/Y2/Z/Z2/Z3/Z4 E20 mới — xem header file test).
  `test_audiomix_pan_212.js` 28/28; `test_ducking.js` 15/15.
  **Kiểm đếm độc lập từng file (bài học F-227-P1-1):** tổng solo 97 =
  11 + 4×12 + 8 + 6 + 6 + 6 + 6 theo cả (i) số `ok()` tĩnh (file 231: 6
  lần gọi `ok(` + 1 định nghĩa = 7 occurrence `ok(`) và (ii) tổng số pass
  in ra khi chạy thật — hai cách khớp nhau từng file.
- **Measure 23/23** (`scratch/measure231.mjs`, gate 5b 06:05:12Z).
  `measure231-results.json` == `measure230-results.json`: 23 key, **0 diff**.
  s0 −27,11/−27,13; s3 ramp 8,2 dB; kftv −33,87/−35,88/−38,45/−42,11;
  kftv025 −39,93/−41,92/−44,48/−48,14; p±05 LR ±7,66–7,70; m0 −22,13.

## §4. Gap voicefx — 2,73 dB không đổi; tailIdx 8 khung không đổi; E13 chưa đủ

- **Render core 3/3 IDENTICAL với ship205** (gate 6a 06:06:17Z):
  haidang md5 `15461234…`, maianh `9caa2306…`, quangson `240efb77…`.
  **Worklet 3/3 IDENTICAL với ship204:** `cb320fed…`, `4383dfca…`, `f4fdaa6f…`.
  Nonotch: `dafbbe8b…`, `54a188de…`, `f4f1d674…`. Stage1: `5b299bf6…`,
  `3edf29e7…`, `70edf961…` (khớp 230).
- **Frames 243** (haidang 56 / maianh 116 / quangson 71). Gap:
  **maianh 2,729249441224084 / pooled 0,8432726227599896 — float == 230.**
  `xcheck231.py`: per-frame field diffs ship+worklet = **0**; nonotch = **0**;
  stage1 = **0** (so với frames230; `pooled`/`byClip` dict == False chỉ vì
  tên tag chứa 231 thay vì 230 — đối chiếu per-field mới là kiểm thật, 0 diff);
  `frames231.json` == `frames230.json` sau chuẩn hoá tên tag
  (pooled/byClip/gap/frames đều == — kiểm bằng diff đệ quy có chuẩn hoá cả
  tên key, không chỉ giá trị); nonotch/stage1 cũng vậy (chỉ khác chuỗi tag
  `POOLED coreNoNotch231` / `POOLED stage1-231` so với `…230` — 0 diff số).
- **Tail:** core dH3 < −10: **24/243**; tailIdx 8 khung
  **[10, 24, 37, 176, 177, 213, 218, 239]** (khớp 230); nonotch 9/243;
  stage1 6/243; notch hồi phục 16/24; ship & worklet cùng < −10: 11/24;
  worklet < −10 tổng 45/243.
- **e10 / halves-nonotch / halves-ss / e13: JSON == 230** (0 diff cấu trúc
  sau chuẩn hoá tên tag 231→230 — kiểm bằng diff đệ quy, KHÔNG phải thay
  chuỗi toàn cục).
  dSS1 med 18,58; dSS2 med 18,40; dSSfull med 20,05; đuôi dư dSS1 med 1,16;
  dSS2 med −0,03; dSSfull med 2,64. M1 R²=0,394; M1h=0,376; M13=0,401;
  max R² 0,396/0,400 < 0,426 (y hệt 230).
- **E13 (F-228-P1-3, xem §6):** R3-từng-nửa và hạt-mạnh đều KHÔNG đóng góp
  độc lập; gợi ý haidang ngược chiều KHÔNG tái hiện (t=+1,67, E12 t≈1,89).
  Kết luận: CHƯA ĐỦ / HỖN HỢP — báo số, không kết luận ép.
- **Không đổi code ship.** Gap 2,73 dB + tailIdx 8 khung: theo dõi thường lệ,
  không có gì mới để sửa.

## §5. Code regression

- `npx tsc --noEmit` trong `apps/web`: **0 lỗi** (exit 0).
- `npx vite build`: **PASS** (built in 6,58 s). Bundle
  `dist/assets/index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41`
  (khớp 225/226/227/228/229/230).
- Mirror check `packages/video-spec/scripts/check-video-spec-mirror.mjs`:
  **427 pass / 6 known / 0 fail.**
- Ship code md5 kiểm lại trước khi viết (06:10:29Z): render.js `2664d822`,
  audiomix.js `77141c00`, psola.ts `0f04ed9d` — không đổi.

## §6. Findings đợt 231 (tóm tắt)

- **F-231-P1-1 (MỚI, xem §2) — B2 KHÔNG tái hiện; đệm nhánh nhạc đã duck
  LOẠI TRỪ HOÀN TOÀN:** OP 11/20; B2 12/20 (Fisher p = 1,0 — đầu mối 2/10
  đợt 230 là nhiễu cỡ mẫu nhỏ); BC 5/10 (trung tính, Fisher p = 1,0 so với
  OP cùng cửa sổ; chữ ký bước chỉ 440L, khác OP/B2). Gộp 230+231: B2 14/30
  vs OP 17/30, p = 0,61. **F-230-P1-1 ĐÓNG (bác bỏ). KHÔNG đề xuất sửa code
  ship.** Hướng sửa thật phải đổi (§8).
- **E20 ĐẠT (xem §1):** đường cong duck-theo-pan HOÀN CHỈNH 5 điểm thực đo,
  đối xứng hoàn toàn (−1: 0,66; −0,5: 1,26; 0: 2,91; +0,5: 1,26; +1: 0,66 dB).
- **Solo 6 track (MỚI, xem §3): 4/4 PASS** — amix inputs=6 xác nhận bằng đo
  thật (ABCDEF −39,7 dB khớp mô hình chính xác từng kênh); không còn là ngoại suy.
- **F-228-P1-2 (chuỗi DECODE riêng của P1):** đợt 231: 0 vi phạm mới, 1 lần
  hoãn (gate 4a) → chuỗi **GIỮ 9** (xem §7). **Phân biệt rõ:** chuỗi DECODE
  riêng này CHỈ đếm vi phạm của chính P1 — khác chuỗi DECODE toàn đợt mà
  parent quyết ở (j)-230 (10 → 13 sau ba vi phạm của T01/T56/T4).
- **F-228-P1-3 (E13 chưa đủ — GIỮ NGUYÊN):** số liệu đợt 231 == 230 từng
  số; không có bằng chứng mới.
- **F-227-P1-1 (đã đóng):** dry-run tổng 97/97 (91 cũ + 6 E20 mới), đếm lại
  độc lập từng file, hai cách khớp nhau.
- **F-227-P1-2 (đã nâng cấp thành F-228-P1-1, nay thêm kết luận F-231-P1-1):**
  artefact đuôi graph live — two-pass loại trừ, đệm nhánh loại trừ hoàn
  toàn (B1/B2/B3/BC). Tái hiện đợt này: E20 lần 2 E20+ w3 bước 1,52 dB +
  lần 3 C1 w3 bước 7,67 dB + buf OP 11/20.

## §7. Tự kiểm W1 / DECODE (luật hợp nhất T2-226 §7, hiệu lực đợt 227)

- Kiểm cả 4 marker (`hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`,
  `repo-1/W1-ACTIVE`, `hidden_files/round231-t4/W1-ACTIVE`) ngay trước MỌI
  lần ghi/khối nặng; kiểm marker ở MỘT exec RIÊNG (chỉ kiểm), chỉ chạy khối
  nặng ở exec SAU khi đã thấy CLEAR — mẫu đã sửa từ đợt 228 gate 4a.
  Gate log: 0a 05:45:37 (sạch, baseline + xác minh boot/nguồn); 1a 05:46:39
  (sạch, tạo thư mục làm việc + copy script 230→231); 1b 05:47:18 (sạch,
  viết script e20 + sửa xcheck); 2a 05:48:48 (sạch, probe E20); 2b 05:49:04
  (sạch, E20 lần 1); 2c 05:49:26 (sạch, E20 lần 2); 2d 05:49:51 (sạch,
  E20 lần 3); 3a 05:50:23 (sạch, chạy buf231 50 render); **4a 05:52:58 —
  `DECODE-MEASURING` HIỆN → HOÃN viết test file 231, không ghi**; poll
  05:55:00, 05:58:02 (vẫn hiện); clear ~05:59:55 — kiểm lại 06:00:01 sạch,
  viết test 231 (06:00:22Z); 4b 06:00:23 (sạch, chạy suite dry-run);
  5a 06:02:21 (sạch, solo 59); 5b 06:05:12 (sạch, solo4 + measure);
  6a 06:06:17 (sạch, render core/worklet/nonotch/stage1); 6b 06:06:31
  (sạch, frames — kiểm riêng trước khối frames, theo bài học đợt 230);
  7a 06:07:56 (sạch, xcheck + tail); 7b 06:08:02 (sạch, e10/halves/e13);
  8a 06:08:23 (sạch, tsc/vite/mirror); 9a 06:09:01 (sạch, solo5);
  9b 06:10:15 (sạch, tạo tone4400 + viết solo6, chạy solo6); 9c 06:10:29
  (kiểm lại nguồn — chỉ đọc md5, không ghi); **10a 06:10:57 (sạch, viết
  LIMITS này)**.
- **W1: 0 vi phạm, 0 lần hoãn → chuỗi 0 vi phạm 2 → 3** (đợt sạch thứ ba
  liên tiếp sau khi đứt ở 228 — tiền lệ đợt 179: chuỗi tính lại từ 1 ở
  đợt sạch đầu tiên, rồi tăng dần). **DECODE: 0 vi phạm, 1 lần hoãn
  (gate 4a) → chuỗi DECODE riêng GIỮ 9** (chuỗi riêng của P1, xem §6).
  Mọi lần ghi log đều là deliverable đã khai báo (LIMITS + test file +
  paths). Không có tiến trình nào cần kill.
- **Độ lệch thủ tục: KHÔNG CÓ** — đợt này mọi khối đều có kiểm marker riêng
  ngay trước, kể cả khối frames (6b) và suite dry-run (4b); bài học đợt 230
  đã thực hiện đầy đủ.
- **Ghi chú nguồn (xem §0):** agg-230 đổi trong lúc đợt chạy do §14.2-230
  được viết (mtime 05:59:54Z); P1 không ghi gì trong cửa DECODE đó và chỉ
  ghi nhận sự kiện + thời điểm cho T10/parent phán xét.

## §8. Đề xuất đợt 232

1. **Artefact đuôi — đổi hướng điều tra (F-231-P1-1):** đệm nhánh nhạc đã
   duck + two-pass đều loại trừ. Thí nghiệm tách biệt tiếp theo (rẻ, phân
   biệt được): render CÙNG graph ducking ra PCM thô (wav, không qua AAC)
   vs AAC — nếu wav sạch mà AAC bước thì artefact nằm ở encoder/padding
   cuối stream; nếu wav cũng bước thì artefact nằm trong graph live trước
   encoder. Song song: thử `amix dropout_transition` > 0 ở amix cuối
   (nghi ngờ dropout_transition=0 cắt mẫu đuôi khi một nhánh kết thúc
   sớm hơn nhánh còn lại).
2. **E21 — Ducking × ngưỡng (render thật):** đường cong duck-theo-pan đã
   hoàn chỉnh 5 điểm; họ đường cong còn thiếu trục ngưỡng — đo độ sâu duck
   ở threshold −25 dB và −37 dB (pan 0, cùng spec E16), kỳ vọng đơn điệu
   theo ngưỡng; hoàn thiện họ ducking trước khi đóng chủ đề ducking.
3. **Solo 7 track — KHÔNG ưu tiên:** inputs=6 đã xác nhận đúng mô hình
   20log10(N); inputs=7 là ngoại suy tương tự, giá trị thấp — chỉ làm nếu
   P1-232 còn dư thời gian sau (1) và (2).
4. Hồi quy thường lệ: solo 59+4+4+4, dry-run 97, measure 23, gap 2,73 dB,
   tailIdx 8 khung, tsc/vite/mirror.

## §9. Batch staged (P1-231)

3 file text, liệt kê trong `phase9-round231-p1.txt` (NUL-delimited, gồm cả
`.done`). Xác minh stage theo bài học (i)-229: chạy `md5sum` TRÊN ĐƯỜNG
repo-1 sau khi ghi + ghi mtime bản repo-1 vào bảng dưới (không đếm file
chỉ tồn tại trong hidden_files):

| File (đường repo-1 tương đối) | Size | md5 (đo trên đường repo-1) | mtime bản repo-1 |
|---|---|---|---|
| `docs/PHASE9_ROUND231_P1_LIMITS.md` (file này) | — | — (xem ghi chú) | — (xem ghi chú) |
| `docs/PHASE9_ROUND231_P1_LIMITS.md.done` (0 B) | 0 B | `d41d8cd9` (md5 của file rỗng) | tạo cùng lúc stage |
| `server/render/src/test_audiomix_solo_231.js` (mới — E20 Y/Y2/Z/Z2/Z3/Z4; 6 assert) | 11.006 B | `178cdeb2…` | 2026-12-04 06:00:22Z |

- Ghi chú: md5/size/mtime cuối của chính LIMITS này do T10/parent xác minh
  từ đĩa (không tự ghi md5 của chính mình trong file — tự tham chiếu).
  Giá trị đầy đủ của cả 3 file (size + md5 + mtime sau lần ghi cuối) có
  trong báo cáo nộp cờ của P1-231 gửi parent.

File làm việc (không stage, chỉ trong `hidden_files/round231-p1/`):
`scratch/` (e20-probe231, e20-231, buf231, e15-goertzel231, e16-fine231,
solo231, solo4-231, solo5-231, solo6-231, measure231, measure4-231,
measure5-231, measure6-231, render231core/worklet/nonotch/stage1, frames231*,
xcheck231, tail231, tail231-nonotch, e10-231, e13-231, halves231*),
`out/` (e20-*.mp4/wav, s0…m+1 mp4/wav, s-solo* mp4/wav, s-solo5* mp4/wav,
s-solo6* mp4/wav),
`buf/` (op-/b2-/bc-aac-*.mp4/wav),
`media/` (tone-stereo, tone880, tone1760, tone2640, tone3520, tone4400 MỚI,
black, maianh, vid-audio),
`ab231/` (ship231/worklet231/nonotch/stage1 m12 wav),
`e20-231.json` (= lần 3), `e20-231-run1/2/3.json`, `buf231-results.json`, `buf231.log`, `solo231-results.json`,
`solo4-231-results.json`, `solo5-231-results.json`, `solo6-231-results.json`,
`measure231-results.json`, `frames231*.json`, `e10-231.json`,
`halves231*.json`, `e13-231.json`.

## §10. Kết luận

- **E20 ĐẠT — độ sâu duck pan −1 = 0,66/0,66 dB, đối xứng +1 trong 0,00 dB**
  (3 lần chạy: flats giống hệt nhau; C1 2,91/2,93 dB khớp E16/E17/E18/E19;
  giọng khớp mô hình ≤ 0,01 dB). Đường cong duck-theo-pan HOÀN CHỈNH 5 điểm,
  đối xứng hoàn toàn.
- **F-231-P1-1 (mới): B2 KHÔNG tái hiện (12/20 vs OP 11/20, Fisher p = 1,0);
  BC trung tính (5/10 vs OP 6/10, p = 1,0); đệm nhánh nhạc đã duck LOẠI
  TRỪ HOÀN TOÀN — KHÔNG đề xuất sửa code ship.** F-230-P1-1 ĐÓNG (bác bỏ).
- **Solo 6 track (mới): 4/4 PASS** — amix inputs=6 xác nhận bằng đo thật
  (ABCDEF −39,7 dB khớp mô hình chính xác từng kênh); không còn là ngoại suy.
- **Hồi quy == 230 từng số:** solo 59/59 (0 diff), solo4 4/4 (0 diff),
  solo5 4/4 (0 diff), measure 23/23 (0 diff), gap 2,73 dB float ==,
  tailIdx 8 khung, e10/halves/e13 == 230 (0 diff cấu trúc).
- **Dry-run tổng 97/97** (91 cũ + 6 E20 mới); pan 28/28; ducking 15/15.
  Đếm lại độc lập từng file, hai cách khớp nhau.
- **E13 chưa đủ:** R3-từng-nửa và hạt-mạnh không đóng góp độc lập;
  haidang ngược chiều không tái hiện (t=+1,67).
- **Code:** tsc 0 lỗi, vite PASS, bundle `15532c1a…`, mirror 427/6/0.
  Không sửa code ship.
- **W1 0 vi phạm (0 lần hoãn), chuỗi 0 → 3; DECODE riêng 0 vi phạm (1 lần
  hoãn), chuỗi GIỮ 9.** Không có độ lệch thủ tục.
  Nguồn agg/GAP/ship kiểm lại 06:10:29Z: agg-230 đổi hợp pháp do §14.2-230
  được viết trong lúc đợt chạy (75.937 B / `0cfd825b`, mtime 05:59:54Z —
  lúc mở còn TRỐNG); GAP chỉ append §159 của T01-231 (ba4da3b6, 1.582.651
  byte đầu md5 đúng `94fcb746`) — thay đổi hợp pháp, không sóng lật.
- **Không reboot trong đợt:** boot #179 suốt đợt (btime 1796361145,
  boot_id `2da672dd-…`); POSTBOOT #179 vẫn CHƯA CÓ (nợ T56-231).
- **Verdict P1-231: CHẤP NHẬN** (đợt thứ 41 theo hướng mới:
  Editing Core — Audio Mixer).
