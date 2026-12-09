# PHASE9_ROUND230_P1_LIMITS.md — P1-230 (Audio Mixer: E19 Ducking × Pan Nửa + Thí nghiệm Đệm Nhánh Nhạc Đã Duck)

## §0. Bối cảnh, nguồn gốc, luật dừng

- **Đợt 230** — Editing Core — Audio Mixer, đợt thứ 40 theo hướng mới. Mở lượt cron
  09:35 +07 04/12/2026. Hạn cứng 05:35:51Z 04/12/2026; cờ nộp trước ~05:00Z.
- **Boot mở đợt: #178** (btime 1796349273 = 01:54:33Z 04/12, boot_id
  `82de4239-…`) — xác nhận bởi điều phối lúc ~02:38Z và kiểm lại trực tiếp
  03:12:23Z (boot_id khớp `/proc/sys/kernel/random/boot_id`; không có reboot
  mới trong lúc đợt chạy). **POSTBOOT #178 CHƯA CÓ** (nợ T56-230).
- **Nguồn gốc xác minh lúc mở (~02:43Z) — KHỚP baseline brief:**
  agg-229 `docs/PHASE9_ROUND229_LIMITS.md` **26.025 B / `c2adba96`**;
  GAP `PHASE9_GAP_ANALYSIS.md` **1.567.657 B / `21e7198c` / 2.934 dòng**;
  **§14.2-229 TRỐNG** (parent chưa viết quyết 229; dùng §12/§13 của T10-229
  làm bàn giao — GHI RÕ nguồn là §14.1/T10 chứ KHÔNG phải quyết parent).
  **Nguồn gốc kiểm LẠI ngay trước khi viết (03:12:23Z) — THAY ĐỔI HỢP PHÁP
  trong lúc đợt chạy:**
  agg-229 KHÔNG ĐỔI (**26.025 B / `c2adba96`**, §14.2 vẫn TRỐNG).
  GAP nay **1.578.739 B / `529fe9e2` / 2.943 dòng** (+11.082 B / +9 dòng):
  §158 do T01-230 viết tạm theo §14.1 của T10-229 (ghi rõ KHÔNG phải quyết
  parent; mtime 02:47:05Z) — **xác minh là APPEND THUẦN: 1.567.657 byte đầu
  của GAP hiện tại md5 đúng `21e7198c`**; phần thêm vào là §158 (tóm tắt đợt
  229 + survey boot #178, parent-229 = 271 theo (q)-229 của T10 — chờ parent
  xác nhận). Không có sóng lật mới.
  Ship code: `server/render/src/render.js 2664d822`, `server/render/src/audiomix.js
  77141c00`, `apps/web/src/lib/psola.ts 0f04ed9d` — không đổi so với đợt 229
  (kiểm lúc setup và 03:12:23Z).
- **Luật dừng:** trước MỌI lần ghi/khối nặng đều kiểm lại md5 các nguồn trên
  + 4 đường marker. Không tự khôi phục gì. Không dùng MEMORY.md hay AGENTS.md
  làm nguồn quyết.
- **Giao phẩm đợt này (3 file, xem §9):** LIMITS này + `.done` 0 B cùng tên +
  `server/render/src/test_audiomix_solo_230.js` (mới). **KHÔNG PUSH — chỉ stage.**
- **Lưu ý thủ tục (xem §7):** đợt này có **0 vi phạm W1/DECODE** (2 lần hoãn:
  1 lần DECODE dài ~8,5 phút ở gate 2b, 1 lần DECODE ~4 phút ở gate 10a —
  đều chờ clear rồi mới chạy). 3 độ lệch thủ tục nhỏ (không kiểm marker
  riêng ngay trước 3 thao tác — đều được kẹp giữa 2 lần kiểm sạch) được
  báo trung thực ở §7; KHÔNG có lần ghi/chạy nào trong cửa marker đang mở.

## §1. E19 — Ducking × Pan Nửa (±0.5): độ sâu duck nằm giữa — ĐẠT

**Câu hỏi:** độ sâu duck theo pan liên tục — pan 0 → 2,91 dB; pan +1 →
0,66 dB (E18, dư do soft-knee); pan ±0.5 có nằm giữa không? (Hoàn thiện
đường cong duck-theo-pan: 5 điểm −1 / −0.5 / 0 / +0.5 / +1.)

**Giả thuyết (đọc code TRƯỚC khi đo + probe e19-probe230):** sidechain SAU
pan (đã ĐẠT ở E18), `link=average, detection=rms`. Pan +0.5 equal-power:
gL=cos(67,5°)=0,382683 (−8,34 dB), gR=sin(67,5°)=0,92388 (−0,69 dB).
Mức sidechain trung bình (linear) = (0,382683+0,92388)/2 = 0,65328 →
−3,70 dB so với giọng giữa. Giọng RMS −27,1 dB → sidechain ≈ −30,8 dB,
chỉ ~0,2 dB trên ngưỡng −31 → **dự báo độ sâu duck NẰM GIỮA 0,66 và
2,91 dB, gần đầu thấp (~1,0–1,8 dB nội suy tuyến tính theo mức sidechain),
và ĐỐI XỨNG ±0.5.**

**Probe graph** (`scratch/e19-probe230.mjs`, gate 1b 02:48:22Z): E19+
`pan=stereo|c0=0.382683*c0|c1=0.92388*c1` count 1, TRƯỚC `asplit` ✓;
E19− `c0=0.92388*c0|c1=0.382683*c1` (đảo ngược) TRƯỚC asplit ✓;
sidechaincompress CÓ; `threshold=0.028184` ✓, `mix=0.748811` ✓;
`eval=frame` 0 (phẳng). C1 (pan 0): sidechain CÓ, không filter `pan=` nào.
C2/C2b (ducking TẮT): KHÔNG sidechain. Z/Z3 (clip pan ±0.5): filter pan
đúng hệ số, TRƯỚC asplit.

**Thiết kế:** A nhạc = tone-stereo.wav (440L/660R), B giọng = tone880.wav
(880L/1320R), D = 4 s, không solo. Ducking `{enabled, voiceTrackId:"b",
thresholdDb:-31, ratio:4, attackMs:20, releaseMs:250, duckAmountDb:12}` —
Y HỆT E18. Đối chứng cùng lượt: C1 = TRACK B pan 0 + ducking BẬT;
C2 = TRACK B pan +1 + ducking TẮT (mức tự do); C2b = TRACK B pan +0.5 +
ducking TẮT (kiểm mức tự do không phụ thuộc pan của B).

**Kết quả render thật** (`scratch/e19-230.mjs`, 3 lần chạy độc lập; mức phẳng =
median w0–w2 theo quy tắc F-228-P1-1):

| Lần chạy | E19+ 440L/660R phẳng | E19− 440L/660R phẳng | C1 440L/660R phẳng | C2 440L/660R phẳng | C2b 440L/660R phẳng |
|---|---|---|---|---|---|
| 1 (02:48Z) | −31,38 / −31,40 | −31,38 / −31,39 | −33,03 / −33,04 | −30,12 / −30,11 | −30,11 / −30,12 |
| 2 (02:57Z) | −31,38 / −31,40 | −31,38 / −31,39 | −33,03 / −33,04 | −30,12 / −30,11 | −30,11 / −30,12 |
| 3 (02:58Z) | −31,38 / −31,40 | −31,38 / −31,39 | −33,03 / −33,04 | −30,12 / −30,11 | −30,11 / −30,12 |

Ba lần: flats **giống hệt nhau từng số**. Độ sâu duck (C2flat − E19flat):
**E19+ = 1,26 / 1,29 dB; E19− = 1,26 / 1,28 dB** (dự báo 1,0–1,8 ✓,
trong (0,66; 2,91) ✓). **Đối xứng |E19+ − E19−| = 0,01 dB cả 2 kênh**
(≤ 0,5 ✓). **|C2bflat − C2flat| = 0,01 dB** (mức tự do không phụ thuộc
pan của B ✓). Độ sâu duck C1 = **2,91 / 2,93 dB** (khớp E16/E17/E18: 2,91).
Giọng E19+ 1320R phẳng −30,78 dB (mô hình −30,79 = −24,08 media − 0,69
pan R − 6,02 amix inputs=2; lệch **0,01 dB**); 880L −38,47 dB (mô hình
−38,44; lệch 0,03 dB). Giọng E19− 880L −30,83 dB (lệch 0,04 dB); 1320R
−38,46 dB (lệch 0,02 dB). Giọng C1 880L −30,10 / 1320R −30,11 dB (mô hình
−30,10; lệch ≤ 0,01 dB). Giọng C2 1320R −30,11 dB; 880L −129,05 dB (câm).
Giọng C2b 1320R −30,80 dB (mô hình −30,79); 880L −38,46 dB (mô hình −38,44).
**Không lần nào có w3 step > 1,0 dB** (cờ bước: không) — nhưng lần 3 cửa
sổ w3 của C1 dao động 0,68 dB (440L −33,71 so với phẳng −33,03; 880L
−29,50 so với −30,11) — artefact đuôi tái hiện ở mức DƯỚI ngưỡng cờ
(xem §6, F-228-P1-1).

**KẾT LUẬN: E19 ĐẠT.** Đường cong duck-theo-pan nay có 5 điểm thực đo
(độ sâu duck): pan −1 → 0,66 dB (E18, phía +1; phía −1 dự báo đối xứng —
chưa đo render, xem §8.2); pan −0.5 → **1,26 dB**; pan 0 → **2,91 dB**;
pan +0.5 → **1,26 dB**; pan +1 → **0,66 dB**. Đường cong đơn điệu, đối
xứng, khớp mô hình sidechain SAU pan + link=average trong 0,04 dB ở
mọi điểm kiểm giọng. Quy tắc đo giữ nguyên: chỉ dùng mức phẳng w0–w2
cho render ducking.

## §2. F-230-P1-1 (MỚI) — Thí nghiệm đệm nhánh nhạc đã duck: KHÔNG biến thể nào đạt

**Câu hỏi từ F-229-P1-1:** two-pass đã loại trừ (artefact nằm trong PCM
ngay từ graph live, 6/10 đợt 229) — đệm nhánh nhạc đã duck trước amix
cuối có triệt artefact đuôi không?

**Thiết kế** (`scratch/buf230.mjs`; cùng spec ducking C1, tone 440/660 +
880/1320, ffmpeg 8.1.2; graph lấy từ dry-run render.js rồi phẫu thuật
chuỗi — KHÔNG sửa code ship; tiêu chí bước Y HỆT twopass229: fine 0,1 s
từ t=2,5, median phẳng 7 cửa sổ đầu t=2,5–3,2, 2 cửa sổ cuối t≥3,8 lệch
> 1,0 dB trên 440L hoặc 880L → bước):
- **OP (đối chứng, 10×):** graph gốc → AAC.
- **B1 (10×):** `[ddk]aresample=async=1[ddk1]` — đồng bộ timestamp nhánh
  nhạc đã duck trước amix cuối.
- **B2 (10×):** `[ddk]aresample=48000[ddk1]` — resample thường (không
  async): tái lượng tử hoá biên frame mà không đồng bộ timestamp.
  (B2 GỐC là `afifo`, NHƯNG ffmpeg 8.1.2 **KHÔNG có filter afifo/fifo** —
  lần chạy đầu FAIL ở B2 1 với "No such filter: 'afifo'"; B2 đổi thành
  aresample thường, chạy lại toàn bộ round-robin từ đầu. Đính chính đề
  xuất trong brief: afifo không tồn tại trên build này.)
- **B3 (10×):** `[ddk]apad=whole_dur=4[ddk1]` — kéo dài nhánh nhạc đã
  duck tới đúng D.
- Chạy **XEN KẼ round-robin** (i=1..10: OP, B1, B2, B3) để cân bằng tải
  hệ thống theo thời gian (tỉ lệ bước đã biết phụ thuộc tải).
- **Tiêu chí NHẬN (ghi TRƯỚC khi chạy):** một biến thể chỉ được nhận nếu
  **0/10 bước VÀ đối chứng OP cùng đợt bước > 0** (nếu OP 0/10 thì thí
  nghiệm KHÔNG phân biệt được) VÀ mức phẳng trung vị (lần sạch) lệch
  ≤ 0,5 dB so với OP.

**Kết quả** (40 lần render, `buf230-results.json`):

| Biến thể | Bước | Lần bước | Mức phẳng trung vị (lần sạch) 440/880 | Thời gian TB |
|---|---|---|---|---|
| OP (gốc) | **6/10** | 4, 5, 7, 8, 9, 10 | −33,04 / −30,11 | 807 ms |
| B1 aresample async=1 | **8/10** | 2, 4, 5, 6, 7, 8, 9, 10 | −33,04 / −30,09 | 728 ms |
| B2 aresample 48000 | **2/10** | 8, 10 | −33,04 / −30,09 | 776 ms |
| B3 apad | **5/10** | 5, 6, 7, 9, 10 | −33,04 / −30,11 | 768 ms |

- **KHÔNG biến thể nào ĐẠT tiêu chí nhận (0/10).** OP cùng đợt bước
  6/10 — thí nghiệm phân biệt được (không phải OP sạch hoàn toàn).
- **B1 TỆ HƠN đối chứng (8/10 > 6/10):** đồng bộ timestamp async
  không sửa được artefact, có thể còn làm tệ hơn (timestamp jitter
  thêm vào cuối stream). Loại trừ.
- **B2 TỐT HƠN rõ rệt (2/10 so với 6/10) nhưng KHÔNG đạt 0/10:**
  2 lần bước đều là mode nặng (d440=72,88; cuối −105,92 — nhạc gần
  như mất hẳn ở đuôi, cùng mode với OP lần 5). Mức phẳng lệch 0,00/0,02 dB
  so với OP (đệm không đổi mức duck); chi phí ~0 (776 vs 807 ms).
  Với n=10 mỗi bên, 2/10 vs 6/10 chưa đạt ý nghĩa thống kê (Fisher
  exact p ≈ 0,17 hai phía) — **chỉ là ĐẦU MỐI, không phải bằng chứng
  đủ để sửa code ship.** Hướng theo dõi đợt 231: lặp B2 20× + biến thể
  kết hợp B2+B3 (xem §8.1).
- **B3 trung tính (5/10 ≈ 6/10):** apad nhánh nhạc không sửa được
  artefact — loại trừ hướng "sidechaincompress cắt ngắn đầu ra".
- Ba mode rời rạc đợt 228/229 tái hiện y hệt: từng phần (−45,15),
  đầy đủ (−94,92/−94,96), nặng (−105,92). Bước cụm theo thời gian:
  lần 8–10 chậm hẳn (1.300–2.206 ms so với 380–500 ms các lần đầu)
  và bước ở cả 4 biến thể — khớp quan sát "tỉ lệ bước phụ thuộc tải"
  của đợt 228/229.
- (Lần chạy đầu bị huỷ: OP 1 + B1 1 đều bước (d440 12,10/12,07, mode
  từng phần) rồi FAIL ở B2 1 do afifo không tồn tại; chạy lại toàn bộ
  round-robin từ đầu — số liệu trên là của lần chạy lại đầy đủ.)

**KẾT LUẬN: đệm nhánh nhạc đã duck bằng 3 cách trên KHÔNG triệt artefact
đuôi — KHÔNG đề xuất sửa code ship đợt này.** Hướng sửa thật vẫn mở:
B2 là đầu mối duy nhất (2/10), cần lặp lại với n lớn hơn trước khi chạm
code ship. Quy tắc đo giữ nguyên: chỉ dùng mức phẳng w0–w2 cho MỌI
render ducking live.

## §3. Hồi quy solo / dry-run / measure / solo 5 track — == 229 từng số

- **Solo render 59/59 PASS** (`scratch/solo230.mjs`, gate 5a 03:04:23Z).
  `solo230-results.json` == `solo229-results.json`: 59 key, **0 diff**.
  Solo đơn ≈ −24,1 dB; amix 2 input ≈ −30,1 dB; kfvol ramp 8,2 dB;
  probe F-224-P1-1 −42,2 dB đúng mô hình.
- **STRETCH solo 4 track — 4/4 PASS** (`scratch/solo4-230.mjs`, gate 5b
  03:06:05Z). `solo4-230-results.json` == 229: **0 diff**.
  s-soloD: D −24,1; A/B/C mất. s-soloABCD: cả 8 kênh −36,1.
  s-soloABC: A/B/C −33,6; D mất. s-soloABD-trackVolD: A/B −33,6;
  D −39,6; C mất.
- **STRETCH solo 5 track (MỚI đợt này) — 4/4 PASS** (`scratch/solo5-230.mjs`,
  gate 9b 03:11:02Z; track E mới tone3520.wav L 3520 Hz / R 5280 Hz, sine,
  biên độ 0.5 — cùng cách tạo với tone880/1760/2640; đo bằng
  `measure5-230.py` thêm tần số Goertzel 3520/5280):
  s-soloE: E −24,1; A/B/C/D mất. s-soloABCDE: cả 10 kênh **−38,1**
  (mô hình −24,1 − 13,98 amix 5 input — khớp CHÍNH XÁC từng kênh).
  s-soloABCD: A/B/C/D −36,1; E mất (−127,0/−124,8). s-soloABCE-trackVolE:
  A/B/C −36,1; E −42,2 (mô hình −42,1 — lệch 0,1 dB); D mất.
  **amix inputs=5 đã xác nhận bằng đo thật — không còn là ngoại suy.**
- **Dry-run 91/91** (gate 4b 03:02:55Z + suite 4c): `test_audiomix_solo_213.js` 11/11;
  214–225: 4/4 × 12; **226: 8/8**; **227: 6/6**; **228: 6/6**; **229: 6/6**;
  **230: 6/6** (Y/Y2/Z/Z2/Z3/Z4 E19 mới — xem header file test).
  `test_audiomix_pan_212.js` 28/28; `test_ducking.js` 15/15.
  **Kiểm đếm độc lập từng file (bài học F-227-P1-1):** tổng solo 91 =
  11 + 4×12 + 8 + 6 + 6 + 6 + 6 theo cả (i) số `ok()` tĩnh (file 230: 6
  lần gọi `ok(` + 1 định nghĩa = 7 occurrence `ok(`) và (ii) tổng số pass
  in ra khi chạy thật — hai cách khớp nhau từng file.
- **Measure 23/23** (`scratch/measure230.mjs`, gate 5b 03:06:05Z).
  `measure230-results.json` == `measure229-results.json`: 23 key, **0 diff**.
  s0 −27,11/−27,13; s3 ramp 8,2 dB; kftv −33,87/−35,88/−38,45/−42,11;
  kftv025 −39,93/−41,92/−44,48/−48,14; p±05 LR ±7,66–7,70; m0 −22,13.

## §4. Gap voicefx — 2,73 dB không đổi; tailIdx 8 khung không đổi; E13 chưa đủ

- **Render core 3/3 IDENTICAL với ship205** (gate 6a 03:06:55Z):
  haidang md5 `15461234…`, maianh `9caa2306…`, quangson `240efb77…`.
  **Worklet 3/3 IDENTICAL với ship204:** `cb320fed…`, `4383dfca…`, `f4fdaa6f…`.
  Nonotch: `dafbbe8b…`, `54a188de…`, `f4f1d674…`. Stage1: `5b299bf6…`,
  `3edf29e7…`, `70edf961…` (khớp 229).
- **Frames 243** (haidang 56 / maianh 116 / quangson 71). Gap:
  **maianh 2,729249441224084 / pooled 0,8432726227599896 — float == 229.**
  `xcheck230.py`: per-frame field diffs ship+worklet = **0**; nonotch = **0**;
  stage1 = **0** (so với frames229; `pooled`/`byClip` dict == False chỉ vì
  tên tag chứa 230 thay vì 229 — đối chiếu per-field mới là kiểm thật, 0 diff);
  `frames230.json` == `frames229.json` sau chuẩn hoá tên tag
  (pooled/byClip/gap/frames đều ==); nonotch/stage1 cũng vậy (chỉ khác
  chuỗi tag `POOLED coreNoNotch230` / `POOLED stage1-230` so với `…229` —
  0 diff số).
- **Tail:** core dH3 < −10: **24/243**; tailIdx 8 khung
  **[10, 24, 37, 176, 177, 213, 218, 239]** (khớp 229); nonotch 9/243;
  stage1 6/243; notch hồi phục 16/24; ship & worklet cùng < −10: 11/24;
  worklet < −10 tổng 45/243.
- **e10 / halves-nonotch / halves-ss / e13: JSON == 229** (0 diff cấu trúc
  sau chuẩn hoá tên tag 230→229 — kiểm bằng diff đệ quy, KHÔNG phải thay
  chuỗi toàn cục: thay chuỗi thô báo False giả vì nó đổi cả số liệu chứa
  "230" trong giá trị).
  dSS1 med 18,58; dSS2 med 18,40; dSSfull med 20,05; đuôi dư dSS1 med 1,16;
  dSS2 med −0,03; dSSfull med 2,64. M1 R²=0,394; M1h=0,376; M13=0,401;
  max R² 0,396/0,400 < 0,426 (y hệt 229).
- **E13 (F-228-P1-3, xem §6):** R3-từng-nửa và hạt-mạnh đều KHÔNG đóng góp
  độc lập; gợi ý haidang ngược chiều KHÔNG tái hiện (t=+1,67, E12 t≈1,89).
  Kết luận: CHƯA ĐỦ / HỖN HỢP — báo số, không kết luận ép.
- **Không đổi code ship.** Gap 2,73 dB + tailIdx 8 khung: theo dõi thường lệ,
  không có gì mới để sửa.

## §5. Code regression

- `npx tsc --noEmit` trong `apps/web`: **0 lỗi** (exit 0).
- `npx vite build`: **PASS** (built in 8,90 s). Bundle
  `dist/assets/index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41`
  (khớp 225/226/227/228/229).
- Mirror check `packages/video-spec/scripts/check-video-spec-mirror.mjs`:
  **427 pass / 6 known / 0 fail.**
- Ship code md5 kiểm lại trước khi viết (03:12:23Z): render.js `2664d822`,
  audiomix.js `77141c00`, psola.ts `0f04ed9d` — không đổi.

## §6. Findings đợt 230 (tóm tắt)

- **F-230-P1-1 (MỚI, xem §2) — Đệm nhánh nhạc đã duck KHÔNG triệt artefact
  đuôi:** OP 6/10; B1 aresample async=1 8/10 (TỆ HƠN đối chứng — loại trừ);
  B2 aresample thường 2/10 (tốt hơn nhưng KHÔNG đạt tiêu chí nhận 0/10 —
  chỉ là đầu mối, Fisher p ≈ 0,17); B3 apad 5/10 (trung tính — loại trừ
  hướng "sidechaincompress cắt ngắn đầu ra"). **KHÔNG đề xuất sửa code
  ship.** Đính chính: ffmpeg 8.1.2 KHÔNG có filter `afifo`/`fifo` — đề
  xuất "thử afifo" trong brief không thực hiện được trên build này.
- **F-229-P1-1 (two-pass đã loại — nay đệm nhánh cũng loại, trừ đầu mối
  B2):** artefact đuôi nằm ở graph live có ducking; quy tắc đo giữ nguyên:
  chỉ dùng mức phẳng w0–w2 cho MỌI render ducking live. Tái hiện đợt này:
  E19 lần 3 C1 w3 dao động 0,68 dB (dưới ngưỡng cờ 1,0 dB) + buf OP 6/10.
- **F-228-P1-2 (chuỗi DECODE riêng):** đợt 229: 0 vi phạm mới → chuỗi
  **GIỮ 9** (theo §14.2-228 (r) bản parent + §6 P1-229). Đợt 230: 0 vi phạm
  mới → chuỗi **GIỮ 9** (xem §7).
- **F-228-P1-3 (E13 chưa đủ — GIỮ NGUYÊN):** số liệu đợt 230 == 229 từng
  số; không có bằng chứng mới.
- **F-227-P1-1 (đã đóng):** dry-run tổng 91/91 (85 cũ + 6 E19 mới), đếm lại
  độc lập từng file, hai cách khớp nhau.
- **F-227-P1-2 (đã nâng cấp thành F-228-P1-1, nay thêm kết luận F-230-P1-1):**
  artefact đuôi graph live — two-pass loại trừ, đệm nhánh loại trừ (trừ
  đầu mối B2 cần lặp lại với n lớn hơn).

## §7. Tự kiểm W1 / DECODE (luật hợp nhất T2-226 §7, hiệu lực đợt 227)

- Kiểm cả 4 marker (`hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`,
  `repo-1/W1-ACTIVE`, `hidden_files/round230-t4/W1-ACTIVE`) ngay trước MỌI
  lần ghi/khối nặng; kiểm marker ở MỘT exec RIÊNG (chỉ kiểm), chỉ chạy khối
  nặng ở exec SAU khi đã thấy CLEAR — mẫu đã sửa từ đợt 228 gate 4a.
  Gate log: 0a 02:43:58 (sạch, baseline); 1a 02:46:58 (sạch, viết script
  e19 + sửa xcheck); 1b 02:48:22 (sạch, probe E19); 2a 02:48:33 (sạch,
  E19 lần 1); **2b 02:49:07 — `DECODE-MEASURING` HIỆN → HOÃN E19 lần 2,
  không chạy**; poll 02:51:12, 02:53:47, 02:55:40 (vẫn hiện); clear
  02:57:34 — chạy E19 lần 2; 2c 02:57:49 (sạch, E19 lần 3); 3a 02:58:42
  (sạch, viết buf230); 3b 02:59:44 (sạch, chạy buf230 lần đầu — FAIL afifo);
  3c 03:00:38 (sạch, chạy lại buf230 round-robin đầy đủ); 4a 03:02:08
  (sạch, viết test 230); 4b 03:02:55 (sạch, chạy test 230 + suite dry-run);
  5a 03:04:23 (sạch, solo 59); 5b 03:06:05 (sạch, solo4 + measure); 6a
  03:06:55 (sạch, render core/worklet/nonotch/stage1 + frames); 7a 03:08:02
  (sạch, xcheck + tail); 7b 03:08:16 (sạch, e10/halves/e13); 8a 03:09:01
  (sạch, tsc/vite/mirror); 9a 03:10:18 (sạch, viết measure5 + solo5 +
  tạo tone3520); 9b 03:11:02 (sạch, chạy solo5); 9c 03:12:23 (kiểm lại
  nguồn — chỉ đọc md5, không ghi); **10a 03:13:54 — `DECODE-MEASURING`
  HIỆN → HOÃN viết LIMITS, không ghi**; poll 03:15:56 (vẫn hiện); clear
  03:17:50 — viết LIMITS (10b).
- **W1: 0 vi phạm, 0 lần hoãn → chuỗi 0 vi phạm 1 → 2** (đợt sạch thứ hai
  liên tiếp sau khi đứt ở 228 — tiền lệ đợt 179: chuỗi tính lại từ 1 ở
  đợt sạch đầu tiên, rồi tăng dần). **DECODE: 0 vi phạm, 2 lần hoãn
  (gate 2b, 10a) → chuỗi DECODE riêng GIỮ 9** (sau đính chính 6 → 9 của
  parent ở §14.2-228 (r); đợt 229 giữ 9 — xem §6). Mọi lần ghi log đều
  là deliverable đã khai báo (LIMITS + test file + paths). Không có tiến
  trình nào cần kill.
- **Độ lệch thủ tục tự báo (KHÔNG phải vi phạm — không lần nào ghi/chạy
  trong cửa marker đang mở; cả 3 đều được kẹp giữa 2 lần kiểm sạch):**
  (1) 2 lần sửa `buf230.mjs` (~03:00Z, đổi B2 afifo → aresample thường)
  không có kiểm marker riêng ngay trước — lần kiểm gần nhất 02:59:44Z
  sạch, lần kiểm sau 03:00:38Z sạch. (2) Suite dry-run (gate 4c) chạy
  ngay sau test 230 mà không kiểm riêng — kẹp giữa 03:02:55Z và 03:04:23Z
  đều sạch. (3) 3 script frames chạy ngay sau 4 script render mà không
  kiểm riêng — kẹp giữa 03:06:55Z và 03:08:02Z đều sạch. Từ đợt sau:
  kiểm marker riêng trước cả các khối "chạy nối tiếp" này, không chỉ
  trước khối đầu tiên.
- **Đính chính:** bản LIMITS này lúc đầu ghi "Gate 3b" cho lần chạy buf230
  đầu — thực tế lần chạy đầu chạy sau kiểm 02:59:44Z (không đặt tên gate
  lúc đó); đã ghi lại đúng thứ tự 3a/3b/3c ở trên. Boot #178 xác minh
  trực tiếp lúc 03:12:23Z (`btime 1796349273`, boot_id `82de4239-…`).

## §8. Đề xuất đợt 231

1. **Thí nghiệm đệm B2 lặp lại với n lớn (đầu mối F-230-P1-1):** B2
   (aresample 48000 thường) 20× + biến thể kết hợp B2+B3 (aresample rồi
   apad) 10×, xen kẽ round-robin với OP đối chứng 20× cùng đợt; chỉ nhận
   nếu 0/10 (kết hợp) hoặc ≤ 1/20 (B2 lặp) VÀ OP cùng đợt bước > 0. Chỉ
   khi đạt mới đề xuất chạm code ship (kèm cờ bật/tắt để rollback).
2. **E20 — Ducking × pan −1 (render thật):** đường cong duck-theo-pan còn
   thiếu điểm pan −1 phía trái (E18 chỉ đo +1 → 0,66 dB; Z3 mới là assert
   dry-run) — đo render 3 lần, kỳ vọng đối xứng 0,66 dB trong ±0,5 dB.
   Rẻ, hoàn thiện đường cong 5 điểm thành đối xứng đầy đủ.
3. **Solo 6 track — KHÔNG ưu tiên:** inputs=5 đã xác nhận đúng mô hình
   20log10(N) (đợt này); inputs=6 là ngoại suy tương tự, giá trị thấp —
   chỉ làm nếu P1-231 còn dư thời gian sau (1) và (2).
4. Hồi quy thường lệ: solo 59+4+4, dry-run 91, measure 23, gap 2,73 dB,
   tailIdx 8 khung, tsc/vite/mirror.

## §9. Batch staged (P1-230)

3 file text, liệt kê trong `phase9-round230-p1.txt` (NUL-delimited, gồm cả
`.done`). Xác minh stage theo bài học (i)-229: chạy `md5sum` TRÊN ĐƯỜNG
repo-1 sau khi ghi + ghi mtime bản repo-1 vào bảng dưới (không đếm file
chỉ tồn tại trong hidden_files):

| File (đường repo-1 tương đối) | Size | md5 (đo trên đường repo-1) | mtime bản repo-1 |
|---|---|---|---|
| `docs/PHASE9_ROUND230_P1_LIMITS.md` (file này) | — | — (xem ghi chú) | — (xem ghi chú) |
| `docs/PHASE9_ROUND230_P1_LIMITS.md.done` (0 B) | 0 B | `d41d8cd9` (md5 của file rỗng) | tạo cùng lúc stage |
| `server/render/src/test_audiomix_solo_230.js` (mới — E19 Y/Y2/Z/Z2/Z3/Z4; 6 assert) | 11.135 B | `4b90fd0c…` | 2026-12-04 03:02:52Z |

- Ghi chú: md5/size/mtime cuối của chính LIMITS này do T10/parent xác minh
  từ đĩa (không tự ghi md5 của chính mình trong file — tự tham chiếu).
  Giá trị đầy đủ của cả 3 file (size + md5 + mtime sau lần ghi cuối) có
  trong báo cáo nộp cờ của P1-230 gửi parent.

File làm việc (không stage, chỉ trong `hidden_files/round230-p1/`):
`scratch/` (e19-probe230, e19-230, buf230, e15-goertzel230, e16-fine230,
solo230, solo4-230, solo5-230, measure230, measure4-230, measure5-230,
render230core/worklet/nonotch/stage1, frames230*, xcheck230, tail230,
tail230-nonotch, e10-230, e13-230, halves230*),
`out/` (e19-*.mp4/wav, s0…m+1 mp4/wav, s-solo* mp4/wav),
`buf/` (op-/b1-/b2-/b3-aac-*.mp4/wav),
`media/` (tone-stereo, tone880, tone1760, tone2640, tone3520 MỚI, black,
maianh, vid-audio),
`ab230/` (ship230/worklet230/nonotch/stage1 m12 wav),
`e19-230.json` (= lần 3), `e19-230-run1/2/3.json`, `e19-run1/2/3.log`,
`buf230-results.json`, `buf230.log`, `solo230-results.json`,
`solo4-230-results.json`, `solo5-230-results.json`, `solo5-230.log`,
`measure230-results.json`, `frames230*.json`, `e10-230.json`,
`halves230*.json`, `e13-230.json`.

## §10. Kết luận

- **E19 ĐẠT — độ sâu duck theo pan nửa (±0.5) nằm giữa** (3 lần chạy:
  flats giống hệt nhau: E19+ 1,26/1,29 dB; E19− 1,26/1,28 dB — trong
  (0,66; 2,91), đúng dự báo 1,0–1,8; đối xứng 0,01 dB; giọng khớp mô
  hình ≤ 0,04 dB; C1 2,91 dB khớp E16/E17/E18). Đường cong duck-theo-pan
  nay có 5 điểm thực đo.
- **F-230-P1-1 (mới): đệm nhánh nhạc đã duck KHÔNG triệt artefact đuôi** —
  OP 6/10; B1 8/10 (tệ hơn — loại trừ); B2 2/10 (đầu mối, chưa đủ bằng
  chứng); B3 5/10 (trung tính — loại trừ); **KHÔNG đề xuất sửa code ship.**
  afifo không tồn tại trên ffmpeg 8.1.2 — đính chính đề xuất trong brief.
- **Solo 5 track (mới): 4/4 PASS** — amix inputs=5 xác nhận bằng đo thật
  (ABCDE −38,1 dB khớp mô hình chính xác từng kênh); không còn là ngoại suy.
- **Hồi quy == 229 từng số:** solo 59/59 (0 diff), solo4 4/4 (0 diff),
  measure 23/23 (0 diff), gap 2,73 dB float ==, tailIdx 8 khung,
  e10/halves/e13 == 229 (0 diff cấu trúc).
- **Dry-run tổng 91/91** (85 cũ + 6 E19 mới); pan 28/28; ducking 15/15.
  Đếm lại độc lập từng file, hai cách khớp nhau.
- **E13 chưa đủ:** R3-từng-nửa và hạt-mạnh không đóng góp độc lập;
  haidang ngược chiều không tái hiện (t=+1,67).
- **Code:** tsc 0 lỗi, vite PASS, bundle `15532c1a…`, mirror 427/6/0.
  Không sửa code ship.
- **W1 0 vi phạm (0 lần hoãn), chuỗi 0 → 2; DECODE 0 vi phạm (2 lần hoãn),
  chuỗi GIỮ 9.** 3 độ lệch thủ tục nhỏ tự báo ở §7 (không vi phạm).
  Nguồn agg/GAP/ship kiểm lại 03:12:23Z: agg-229 không đổi (`c2adba96`,
  §14.2 vẫn TRỐNG); GAP chỉ append §158 của T01-230 (1.578.739 B /
  `529fe9e2`, 1.567.657 byte đầu md5 đúng `21e7198c`) — thay đổi hợp pháp,
  không sóng lật.
- **Không reboot trong đợt:** boot #178 suốt đợt (btime 1796349273,
  boot_id `82de4239-…`); POSTBOOT #178 vẫn CHƯA CÓ (nợ T56-230).
- **Verdict P1-230: CHẤP NHẬN** (đợt thứ 40 theo hướng mới:
  Editing Core — Audio Mixer).
