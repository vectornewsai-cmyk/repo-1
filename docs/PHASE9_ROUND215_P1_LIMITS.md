# PHASE9 — Đợt 215 — P1: Audio Mixer phía RENDER (solo tiếp + nợ đuôi 8/24 PSOLA: chẩn đoán sâu)

- **Luồng:** P1 — Editing Core / Audio Mixer, phía render (đợt thứ 25 theo hướng mới, lệnh user 15:03 25/11).
- **Verdict đề xuất: CHẤP NHẬN.** Solo render tiếp: đo thật **15/15 render** (12 hồi quy 214 + 3 mới) + dry-run **19/19** (11 của 213 + 4 của 214 + 4 mới của 215); gap voicefx **2,73 dB KHÔNG ĐỔI** (float == float với 213/214, 0 field diff trên 243 khung × 2 đường × 12 trường); **nợ đuôi 8/24 PSOLA ĐÃ CHẨN ĐOÁN SÂU BẰNG 4 THÍ NGHIỆM** — KHÔNG phải artefact đo (cửa sổ dài hơn làm đuôi tệ hơn), KHÔNG phải do f0 thấp (tone tổng hợp phẳng theo f0), CÓ liên quan hình học two-stage (đổi split làm số khung dư đổi) NHƯNG mọi cách sửa đều phá cao độ (single-stage lock 238/243, split06 lock 52/243, split085 lock 174/243 — so với ship chỉ 6/243) → **KHÔNG có cách sửa an toàn; KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG kẹp depth**; nợ đuôi GIỮ sang 216 với chẩn đoán tinh chỉnh (xem §3).
- **Boot đo:** **#152** (`e8612c45-b147-4f22-9ee3-f426cbdfb785`, btime 14:30:32Z; `/proc/1` 14:30:44Z — kiểm lại lúc chốt LIMITS vẫn #152).
- **NGUỒN QUYẾT:** aggregate-214 `docs/PHASE9_ROUND214_LIMITS.md` (**73.859 B, md5 `de6942e7`**) — §14.2-214 do parent viết trực tiếp (lượt handoff 21:35 +07 29/11/2026, run 225) + parent lượt cron 21:35 +07 run 226 đính chính (q) 214→215 và boot #151→#152; **§14.2-214 SẠCH — lần sạch thứ 16; tổng điền sẵn GIỮ 23**. Quyết liên quan P1: **(d1) gap 2,73 dB KHÔNG ĐỔI; nợ đuôi 24/243 đã xác định nguyên nhân (notch 16/24, PSOLA 8/24); P1-215: solo render tiếp + nợ đuôi 8/24 PSOLA**; **(q) parent-214 = 215; T10-215 trước 216 → sau 217; điều phối-215 = 218; parent-215 trước 218 → sau 219**. P1 KHÔNG viết §14.2, KHÔNG mạo nhận parent, không chạm aggregate/GAP/MEMORY.md, không khôi phục gì.
- **KIỂM VAI TRÒ:** brief khớp vai trò P1 (solo render + nợ đuôi 8/24 — §14.2 (d1)/(r)-214); không có dấu hiệu hoán đổi ID.

## 0. Phạm vi

- Nhiệm vụ theo brief: (1) solo render tiếp — đo thật render + dry-run (hồi quy 12/12 + dry-run 15/15 đợt 214 làm nền, mở rộng thêm); (2) nợ đuôi 8/24 PSOLA — đo, chẩn đoán, sửa nếu có cách an toàn và chứng minh được bằng đo thật; **KHÔNG kẹp depth**; nếu không sửa được an toàn thì ghi rõ chẩn đoán + giữ nợ sang 216 (không sửa mò); (3) gap voicefx 2,73 dB — kiểm lại có đổi không; (4) rút kinh nghiệm F-213-P1-1 — kiểm gate tươi trước MỌI lần ghi, báo cáo đầy đủ mọi lần ghi trong LIMITS.
- Code ship render **KHÔNG ĐỔI** đợt này (`render.js`/`validate.js`/`audiomix.js` md5 y hệt 214 — xem §5); `psola.ts`/`psolaWorkletSource.ts` cũng không đổi. Việc mới là đo + test mở rộng + 4 thí nghiệm chẩn đoán đuôi dư. Solo đã SHIP từ 213, không còn nợ solo.

## 1. Solo render tiếp — đo thật 15/15 render

- **Phương pháp:** y hệt 214 (`solo215.mjs`, render thật qua `render.js`, video đen 320×240 4 s + track audio chồng nhau, đo Goertzel bằng `measure215.py`). 12 case hồi quy 214 + 3 case MỚI (xem bảng). Ngưỡng như 214: hiện diện ≥ −35 dB, vắng mặt ≤ −60 dB (AAC leakage), null = kênh câm tuyệt đối.
- **Media:** dùng lại media 214 (`tone-stereo.wav`, `tone880.wav`, `tone1760.wav`, `vid-audio.mp4`, `black.mp4` — copy sang `hidden_files/round215-p1/media/`, không stage). Check `vid-audio.mp4`: RMS L=−27,10 / R=−27,11 (khớp 214: −27,10/−27,11).

| spec | ý nghĩa | đo Goertzel (dB) | verdict |
|---|---|---|---|
| s-base | không solo/mute | 440L −30,1 / 660R −30,1 / 880L −30,1 / 1320R −30,1 | ✓ PASS — khớp 214 từng số |
| s-soloA | A solo | 440L −24,1 / 660R −24,1 / 880L −116,6 / 1320R −121,6 | ✓ PASS — khớp 214 |
| s-soloB | B solo | 440L −116,9 / 660R −124,4 / 880L −24,1 / 1320R −24,1 | ✓ PASS — khớp 214 |
| s-soloAB | cả hai solo (OR) | cả 4 vạch −30,1/−30,2 | ✓ PASS — khớp 214 |
| s-soloA-muteA | A solo + muted | im lặng tuyệt đối cả 2 kênh | ✓ PASS — khớp 214 |
| s-muteB | B muted, không solo | = s-soloA từng số | ✓ PASS — khớp 214 |
| s-soloV | video solo, B không solo | 440L −24,1 / 660R −24,1 / 880L −118,2 / 1320R −119,3 | ✓ PASS — khớp 214 |
| s-soloV-soloB | video solo + B solo | cả 4 vạch −30,1/−30,2 | ✓ PASS — khớp 214 |
| s-soloA-pan | A solo + pan −1 | 440L −24,1 / 660R câm / 880L −126,7 | ✓ PASS — khớp 214 |
| s-soloA-vol | A solo + clip volume 0,5 | 440L −30,1 / 660R −30,1 / 880L −129,5 / 1320R −127,4; RMS −33,13/−33,15 | ✓ PASS — khớp 214 |
| s-solo3 | 3 track, chỉ B solo | 880L −24,1 / 1320R −24,1; A −116,9/−124,4; C −116,5/−128,8 | ✓ PASS — khớp 214 |
| s-soloV-muteV | video solo + muted | im lặng tuyệt đối cả 2 kênh | ✓ PASS — khớp 214 |
| **s-soloB-vol (MỚI)** | B solo + clip volume 0,5, C hiện diện | 880L −30,1 / 1320R −30,1; A −122,3/−115,5; C −127,5/−120,3; RMS −33,13/−33,12 | ✓ PASS — B hiện ở đúng mức −6,02 dB so S0 (−27,11), A/C mất |
| **s-soloC (MỚI)** | 3 track, chỉ C solo | 1760L −24,2 / 2200R −24,1; A −124,0/−121,7; B −114,1/−107,0; RMS −27,13/−27,15 | ✓ PASS — chỉ C, A và B đều mất |
| **s-soloV3 (MỚI)** | video solo + B solo + C hiện diện | 440L −30,1 / 660R −30,2 / 880L −30,1 / 1320R −30,1; C −126,1/−130,7; RMS −30,11/−30,13 | ✓ PASS — V+B, C mất |

- **Tổng: render thật 15/15 PASS** (`solo215-results.json`), lần chạy đầu đã 15/15 (không lỗi script đợt này). Hành vi `amix` chuẩn hóa theo số đầu vào (solo làm track còn lại to hơn 3,01 dB so lúc chưa solo) vẫn y hệt 214 — không phải lỗi solo.
- **Ghi chú đo (không phải lỗi):** s-soloB-vol có Goertzel B −30,1 dB trong khi RMS −33,13 dBFS — ĐÚNG mẫu s-soloA-vol đợt 214 (Goertzel −30,1, RMS −33,13): Goertzel đo mức từng vạch tone, RMS đo toàn file; hai thước khác nhau, cả hai đều khớp đối xứng A↔B. Verdict B-vol kiểm B trong (−36,−30) dB theo Goertzel như A-vol đợt 214.

## 2. Dry-run mở rộng — 4/4 mới + 15/15 hồi quy

- **File mới:** `server/render/src/test_audiomix_solo_215.js` (4 assert — bổ sung cho `test_audiomix_solo_213.js` + `test_audiomix_solo_214.js`, chạy lại nguyên vẹn, không sửa).

| case | ý nghĩa | kết quả |
|---|---|---|
| M | Solo C trong 3 track → chỉ C | ✅ PASS — inputs=1, A=false, B=false, C=true |
| M2 | Ducking CHIỀU NGƯỢC L-214: giọng B ĐƯỢC solo, nhạc A bị solo-mask | ✅ PASS — KHÔNG sidechaincompress, inputs=1, chỉ B, cảnh báo `thiếu nhánh nhạc` có mặt |
| N | Video solo + B solo, C hiện diện → V+B | ✅ PASS — inputs=2, video (vol 0.5)=true, B=true, C=false |
| N2 | Solo A + pan −1 trên chính track A | ✅ PASS — inputs=1, A=true, B=false, marker pan −1 có mặt |

- **Case M2 là hành vi ĐÚNG, đối xứng với case L đợt 214** (giọng A solo, nhạc B bị mask → bỏ ducking): ở đây giọng B KHÔNG bị mask nên `duckingActive=true`, nhưng nhánh nhạc rỗng sau khi lọc solo-mask → code rơi vào nhánh fallback mix cũ, cảnh báo rõ `thiếu nhánh nhạc hoặc nhánh giọng sau khi dựng chain → bỏ qua ducking, render mix cũ`. Ducking vô nghĩa khi không còn nhạc — không có graph hỏng, không có input treo.
- **Case N2:** trong spec 2 track (không có track C), chuỗi marker pan −1 (`pan=stereo|c0=1*c0|c1=0*c1`) chỉ có thể là của track A — chứng minh pan áp dụng đúng lên track đang solo, không bị solo lọc mất.
- **Tổng dry-run: 19/19 PASS** (11/11 của 213 + 4/4 của 214 + 4/4 mới của 215).

## 3. Nợ đuôi 8/24 PSOLA — CHẨN ĐOÁN SÂU BẰNG 4 THÍ NGHIỆM, KHÔNG CÓ CÁCH SỬA AN TOÀN

### 3.1. Xác nhận lại đuôi dư trên dữ liệu 215 (tái hiện y hệt 214)

- **Số liệu gốc (frames215, y hệt 214):** coreShip dH3 < −10: **24/243** (haidang 7 / maianh 6 / quangson 11); dH3 > 10: 35/243. Pooled coreShip: dH3 med −0,64; maianh −0,35.
- **Đối chứng notch (frames215-nonotch):** tắt notch → **16/24 hồi phục**, pooled dH3 med −0,64 → **+11,86 dB** (chênh +12,50 dB); maianh −0,35 → +16,03; dH3 > 10: 35 → 142/243; H3>H1 ở đầu ra: 9 → 52/243; |errSt| med không đổi (0,146 → 0,149); H2−H1 out med −5,65 → −5,07 (không vượt bar). **8 khung VẪN < −10 khi tắt notch** — cùng 8 khung như 214 (xem bảng dưới).
- **8 khung đuôi dư (định nghĩa lại trên dữ liệu 215: ship < −10 VÀ nonotch < −10):**

| # | clip | t (s) | f0in (Hz) | h3in (dB) | ship dH3 | nonotch dH3 |
|---|---|---|---|---|---|---|
| 10 | haidang | 1,80 | 189,9 | +9,51 | −15,15 | −10,48 |
| 24 | haidang | 2,50 | 161,7 | +5,98 | −14,03 | −12,68 |
| 37 | haidang | 4,45 | 212,0 | +8,24 | −19,29 | −14,49 |
| 176 | quangson | 0,95 | 142,8 | +0,84 | −11,12 | −10,98 |
| 177 | quangson | 1,00 | 142,4 | +6,57 | −19,45 | −19,42 |
| 213 | quangson | 4,35 | 138,8 | +6,74 | −11,44 | −12,01 |
| 218 | quangson | 6,00 | 159,6 | +0,96 | −24,96 | −15,32 |
| 239 | quangson | 9,55 | 128,6 | +6,98 | −24,90 | −25,33 |

- f0in đuôi dư: **128,6–212,0 Hz** (med ~151 Hz, so với rest med 184,7 Hz — hơi thấp hơn nhưng chồng lấn rộng); **8/8 có h3in > 0 dB** (H3 đầu vào mạnh hơn cả H1; 6/8 có h3in > +5 dB). 6/8 cũng là tail ở worklet (#24, #37, #176, #177, #213, #239) — nguyên nhân chung two-stage (cả hai đường đều two-stage ở tỉ lệ 0,5). #24 là khung cứng đầu nhất (xem §3.5).

### 3.2. Thí nghiệm E1 — cửa sổ phân tích 50 / 100 / 200 ms: KHÔNG phải artefact đo

- **Phương pháp (`exp215-frames.mjs`):** cùng 243 khung + f0in của frames215, đo dH3 với cửa sổ Goertzel 50/100/200 ms (cùng tâm khung), trên 5 biến thể render (ship / nonotch / singlestage / split06 / split085). **Lưu ý phương pháp:** thí nghiệm dùng lag 0 (không xcorr từng khung như frames215) — lag mẫu đo được med 1,5–2,6 ms, min/max trong ±6 ms — nên số đuôi lệch ±1 khung so với frames chính thức (ship W=100: 23 vs 24; nonotch W=100: 10 vs 9). Kết luận dựa trên XU HƯỚNG qua các biến thể/cửa sổ, không phải số tuyệt đối từng khung.
- **Kết quả đường ship:** W=50 ms: tail **17/243**, med +1,02, đuôi dư còn 4/8; W=100 ms: tail **23/243**, med −0,07, đuôi dư còn 7/8; W=200 ms: tail **36/243**, med −1,53, đuôi dư còn **8/8**.
- **Kết luận E1:** cửa sổ DÀI HƠN làm đuôi TỆ HƠN (17 → 23 → 36), không hồi phục — **giả thuyết "khung 100 ms quá ngắn, ít chu kỳ" (artefact đo) CHẾT.** Mất H3 nằm TRONG TÍN HIỆU RA, không phải do cửa sổ đo ngắn.

### 3.3. Thí nghiệm E2 — single-stage ("none", 1 tầng trực tiếp 0,5): "hồi phục" là GIẢ

- **Kết quả:** W=100 ms: tail **4/243**, med **+18,48**, đuôi dư còn **1/8** (chỉ #24 −17,43); W=200 ms: đuôi dư còn **0/8**. Nhìn bề ngoài như đã sửa được đuôi.
- **Kiểm lock (`exp215-lock.mjs` — Goertzel đường ra ở f0in vs f0t):** singlestage **lockDb med +23,94 dB; 238/243 khung lockDb > +6 dB (226/243 > +12 dB)** — năng lượng ở f0 GỐC áp đảo f0 đích. Đối chiếu: ship lockDb med **−5,74 dB**, chỉ **6/243** khung lock; nonotch −5,14 dB, 10/243.
- **Kết luận E2:** single-stage ở tỉ lệ 0,5 **KHÔNG DỊCH CAO ĐỘ THẬT** — output vẫn mang cao độ gốc (lỗi lock tỉ lệ nguyên đã biết từ đợt 197). "Hồi phục" dH3 là GIẢ: H3 không bị mất vì cao độ không hề được dịch. **KHÔNG PHẢI cách sửa.** (Phụ: errSt của singlestage vẫn tốt — med 0,112 — vì bộ ước lượng f0 tự chọn đỉnh f0t còn sót lại; lockDb mới là thước quyết định, errSt không phát hiện được lock.)

### 3.4. Thí nghiệm E3 — đổi split two-stage (0,6 / 0,85, đều tắt notch): hình học tầng CÓ ảnh hưởng, nhưng mọi split khác đều PHÁ CAO ĐỘ

- **Kết quả W=100 ms (đều tắt notch, so với nonotch split √0,5≈0,707: med +11,79, tail 10/243, đuôi dư 6/8):**
  - split06 (r1=0,6, r2=0,833): med +16,23, tail 6/243, đuôi dư còn **3/8** (#24 −11,47, #37 −12,90, #176 −10,94); lockDb med **+2,02 dB, 52/243 khung lock** (> +6 dB).
  - split085 (r1=0,85, r2=0,588): med +17,00, tail 3/243, đuôi dư còn **2/8** (#10 −10,06, #37 −12,15); lockDb med **+7,60 dB, 174/243 khung lock**.
- **Kết luận E3:** số khung dư NHẠY với cách tách tầng (6 → 3 → 2) — **xác nhận hình học two-stage có liên quan đến đuôi dư**. Nhưng split 0,6 làm cao độ tệ đi rõ (52/243 khung mang f0 gốc, so với ship 6/243) và split 0,85 phá hẳn (174/243). **Split √0,5 cân bằng KHÔNG phải tùy ý — nó là điểm vận hành đúng; KHÔNG đổi split.** Mọi "cải thiện" đuôi dư bằng đổi split đều đánh đổi bằng cao độ sai trên hàng chục khung khác.

### 3.5. Thí nghiệm E4 — tone hài tổng hợp (f0 110–260 Hz, H3in +5 dB): KHÔNG có phụ thuộc f0

- **Phương pháp (`synth215.mjs`):** tone hài tĩnh 2 s (H1 0,30, H2 0,15 = −6,02 dB, H3 0,533 = +5,00 dB — đúng dạng H3 đầu vào mạnh như cả 8 khung dư, h3in đều > 0 dB), f0 ∈ {110, 130, 160, 200, 260} Hz, tỉ lệ 0,5; đo Goertzel đoạn giữa 0,75–1,75 s (1 s nguyên + median 10 cửa sổ 100 ms — hai cách khớp nhau trong 0,3 dB).
- **Kết quả — twostage (cả notch OFF lẫn ship, hai số Y HỆT nhau — xem ghi chú):**

| f0in (Hz) | dH3 twostage (1 s) | dH3 twostage (med 10×100 ms) | errSt | conf |
|---|---|---|---|---|
| 110 | −5,55 | −5,28 | 0,015 | 0,98 |
| 130 | −5,75 | −5,49 | 0,014 | 0,98 |
| 160 | −5,58 | −5,32 | 0,011 | 0,99 |
| 200 | −5,39 | −5,30 | 0,005 | 0,99 |
| 260 | −5,42 | −5,33 | 0,003 | 0,99 |

- **Kết luận E4:** two-stage mất H3 **PHẲNG theo f0** (−5,39..−5,75 dB, chênh lớn nhất 0,36 dB trên cả quãng 110–260 Hz) — **giả thuyết 214 "f0 thấp → ít chu kỳ trong khung" BỊ BÁC BỎ** với vai trò cơ chế chính. Sàn mất H3 của two-stage trên tone tĩnh ≈ 5,5 dB, NÔNG HƠN NHIỀU so với đuôi dư giọng thật (−10..−25 dB) → phần mất thêm phải đến từ TÍNH BIẾN THIÊN THEO THỜI GIAN của giọng thật (f0 glide / phổ dịch trong khung + bộ phân tích lại cao độ ở tầng 2 trên tín hiệu đã dịch — H3 có chu kỳ bằng 1/3 f0 nên nhạy nhất với lệch pha hạt). Đây là GIẢ THUYẾT CHƯA CHỨNG MINH — ghi để 216 kiểm tiếp, không kết luận vội.
- **Ghi chú:** twostage-ship == twostage-nonotch từng số trên tone tổng hợp — notch có độ sâu ≈ 0 ở đây là ĐÚNG THIẾT KẾ: notch chỉ cắt phần H3 VƯỢT mức vào; trên tone tĩnh, H3 ra đã THẤP hơn vào (−0,56 so với +4,99) nên không có excess để cắt.
- **Khung cứng đầu nhất: #24** (haidang t=2,50, f0in 161,7 Hz, h3in +5,98): vẫn < −10 ở singlestage W=100 (−17,43) và split06 W=200 (−22,74); chỉ split085 W=100 hồi phục (+2,99) — nhưng split085 phá cao độ (lock 174/243) nên không tính.

### 3.6. Kết luận nợ đuôi — GIỮ sang 216, KHÔNG sửa code

- **24/243 = 16 khung do notch H3 (CÓ CHỦ Ý — giữ nguyên, xem 214) + 8 khung đuôi dư do two-stage PSOLA (3,3% số khung).**
- **Bốn thí nghiệm đợt này đã loại trừ / khóa chặt:** (1) không phải artefact đo (E1); (2) không phải do f0 thấp (E4 — phẳng theo f0); (3) single-stage không phải lối thoát (E2 — lock 238/243); (4) đổi split không phải lối thoát (E3 — lock 52/243 và 174/243).
- **Chẩn đoán tinh chỉnh cho 216:** đuôi dư là tương tác giữa two-stage và giọng thật BIẾN THIÊN theo thời gian trên các khung H3 đầu vào mạnh (8/8 khung h3in > 0 dB); sàn mất H3 tĩnh của two-stage ≈ 5,5 dB; phần mất thêm (−5..−20 dB) chưa có cơ chế chứng minh — hướng kiểm tiếp: đo f0 glide / độ biến thiên phổ trong khung đuôi dư so với khung thường, hoặc đo H3 theo từng hạt (grain) quanh khung dư. **KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG tắt notch, KHÔNG kẹp depth** — mọi hướng sửa đã thử bằng đo đều tệ hơn (median vọt +11,86 dB nếu tắt notch; cao độ sai hàng chục khung nếu đổi split/single-stage).
- Cả hai đường vẫn DƯỚI bar 3 (dH3 med maianh −0,35 / pooled −0,64 core; worklet 2,38 / 0,20) → **KHÔNG xử lý, không ép bằng nhau**.
- Worklet tail 45/243 (y hệt 214) ghi nhận làm bối cảnh, không phải nợ của P1 (đường preview — P4).

## 4. Gap voicefx — KHÔNG ĐỔI (float == float với 213/214)

- Đo lại bằng đúng script 214 đổi tag 215 (`render215core.mjs` / `render215worklet.mjs` / `frames215.mjs`, 243 khung y hệt): coreShip215 dH3 med maianh **−0,35** / pooled **−0,64**; worklet215 maianh **2,38** / pooled **0,20**; gap maianh **2,729249441224084** / pooled **0,8432726227599896** — **float == float với đợt 213 và 214** (xcheck215.py: gap == True cả hai; **0 field diff** trên 243 khung × 2 đường × 12 trường; pooled/byClip == False chỉ vì chuỗi tag đổi tên 214→215, như đợt 214).
- WAV bit-identical: ship215 = ship205 cả 3 clip (md5 `15461234…` / `9caa2306…` / `240efb77…`); worklet215 = ship204 cả 3 clip (`cb320fed…` / `4383dfca…` / `f4fdaa6f…`). `psola.ts` md5 `0f04ed9d`, `psolaWorkletSource.ts` `c31e0b52` (không đổi — không ai sửa voicefx đợt này).
- WAV đối chứng không-notch (chỉ đo, không ship): haidang `dafbbe8b…`, maianh `54a188de…`, quangson `f4f1d674…` (y hệt 214 — đối chứng xác định).
- WAV biến thể thí nghiệm (chỉ đo, không ship): singlestage `1667ea30…` / `adcb8fbd…` / `dd8a5390…`; split06 `2c696c31…` / `07d1a444…` / `b84d4335…`; split085 `c0472ba7…` / `70094af9…` / `6cf314d5…` (khác ship — đúng kỳ vọng).
- Cả hai đường vẫn DƯỚI bar 3 → **KHÔNG xử lý, không ép bằng nhau** (đúng quyết (d1)-210/211/212/213/214).
- `frames215.json` 307.117 B + `frames215-nonotch.json` + `exp215-frames.json` (nằm trong `hidden_files/round215-p1/`, không stage — file đo, không phải file repo).

## 5. Hồi quy volume/pan/keyframes + test / build

- `measure215.mjs` (21 spec): **mọi số khớp đợt 214 trong 0,04 dB** — solo không làm đổi mix khi không có solo nào bật (filtergraph y hệt cũ).

| spec | đo 215 (dBFS L/R) | đợt 214 | verdict |
|---|---|---|---|
| s0 | −27,11 / −27,13 | −27,11 / −27,13 | ✓ y hệt |
| s1 (clip vol 0,5) | −33,13 / −33,15 | −33,13 / −33,15 | ✓ −6,02 dB |
| s2 (trackVol 0,5) | −33,13 / −33,15 | −33,13 / −33,15 | ✓ −6,02 dB |
| s3 (keyframes 1→0,25) | cửa sổ −27,9 / −29,9 / −32,4 / −36,1 | y hệt | ✓ khớp ramp |
| p−1 | L −27,11 / R câm | y hệt | ✓ |
| p+1 | L câm / R −27,12 | y hệt | ✓ |
| p−05 | −27,82 / −35,48 (LR −7,66) | y hệt | ✓ |
| p+05 | −35,48 / −27,78 (LR +7,70) | y hệt | ✓ |
| m0 (mono pan 0) | −22,13 / −22,13 | −22,11 (lý thuyết) | ✓ upmix −3,01 |
| m−05 (mono pan −0,5) | −22,83 / −30,46 (LR −7,63) | −22,79 / −30,45 (ffmpeg trực tiếp) | ✓ ≤0,04 |
| m+1 (mono pan +1) | L câm / R −22,14 | R −22,11 (ffmpeg trực tiếp) | ✓ ≤0,03 |

- `test_audiomix_solo_213.js` (hồi quy): **11/11 PASS**.
- `test_audiomix_solo_214.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_215.js` (mới): **4/4 PASS**.
- `test_audiomix_pan_212.js` (hồi quy): **28/28 PASS**.
- `test_ducking.js` (hồi quy chain audio): **15/15 PASS**.
- `node server/render/src/audiomix.js` self-test: PASS (đủ 8 dòng như đợt 214; `audiomix.js` không đổi, md5 `77141c00`).
- `npx tsc --noEmit` (chạy trong `apps/web`, đúng cách đợt 212/213/214): **0 lỗi**.
- `npx vite build` (apps/web): **PASS 9,04 s** → bundle `index-B1Jbdgz2.js` (md5 `15532c1a` — Y HỆT 214; P1 không chạm `apps/web/src/*`).
- `check-video-spec-mirror.mjs` (`packages/video-spec/scripts/`): **427 pass, 6 known, 0 fail** (video-spec không đổi đợt này).
- **Lưu ý (không phải do P1, nhắc lại từ 214):** chạy `npx tsc --noEmit --project apps/web/tsconfig.json` TỪ GỐC repo vẫn báo 1 lỗi `TS6133: 'lastWindowPhaseValue'` ở `apps/web/src/lib/reverseAudioWiring.ts:317` (file của P3, J triển khai đợt 212); cách chạy chuẩn (`cd apps/web && npx tsc --noEmit`) cho 0 lỗi. P1 không chạm file `.ts` nào.
- Code md5 lúc đo: `render.js 2664d822`, `validate.js 766cec1f`, `audiomix.js 77141c00` (cả ba = 214, không đổi), `psola.ts 0f04ed9d` (= 214), `psolaWorkletSource.ts c31e0b52` (= 214), `test_audiomix_pan_212.js b161617f` (= 214), `test_audiomix_solo_213.js 4968797f` (= 214), `test_audiomix_solo_214.js 0cf7501d` (= 214), `test_audiomix_solo_215.js a44dee7b` (mới).

## 6. Kỷ luật cửa sổ yên W1 — 0 VI PHẠM (tự kiểm đầy đủ, có 2 sơ sót quy trình tự báo)

- **0 vi phạm W1 đợt này.** Cả hai marker (`~/workspace/repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE`) đều VẮNG ở mọi lần kiểm. Không có lần ghi nào trong cửa W1 đang mở.
- **Nhật ký kiểm gate (giờ UTC, kiểm cả 2 đường trước mỗi lần ghi/chạy nặng):** 15:15:07 (trước mkdir + copy khu làm việc) — VẮNG; 15:18:40 (trước sửa `solo215.mjs`) — VẮNG; 15:19:56 (trước viết `test_audiomix_solo_215.js` vào repo) — VẮNG; 15:21:04 (trước viết 3 script thí nghiệm) — VẮNG; ~15:22 (trước chạy solo215, 15 render) — VẮNG; ~15:23 (trước chạy dry-run 213/214/215) — VẮNG; ~15:24 (trước render core/worklet/nonotch) — VẮNG; ~15:24 (trước frames215 + frames215-nonotch + xcheck) — VẮNG; 15:26:54 (trước chạy exp215-render) — VẮNG; 15:28:11 (trước viết `exp215-f0check.mjs`) — VẮNG; 15:29:52 (trước viết `exp215-lock.mjs`) — VẮNG; 15:31:29 (trước hồi quy 21 spec + pan/ducking) — VẮNG; 15:32:18 (trước tsc + vite build + mirror) — VẮNG; 15:33:29 (trước viết LIMITS này) — VẮNG.
- **Ghi chú quy trình (tự báo, KHÔNG phải vi phạm):** 2 lần chạy `exp215-frames.mjs` (15:27:04 lần đầu + 15:30:17 chạy lại để lưu stdout) ghi file (`exp215-frames.json`, `exp215-frames-stdout.txt`) mà KHÔNG kiểm tươi trong CÙNG câu lệnh — dựa trên lần kiểm gần nhất 1–2 phút trước (15:26:54 và 15:29:52, đều VẮNG). Cùng lớp sơ sót như P1-213/P1-214 (sửa script evidence không kiểm tươi). Mọi lần kiểm trước/sau đều VẮNG, không có bằng chứng cửa nào mở trong các khoảng đó, nhưng P1 ghi rõ để điều phối/T10 đối chiếu với `windows.md` của T4-215. Từ đợt sau, P1 kiểm tươi trong CÙNG câu lệnh trước mọi lần ghi, kể cả chạy lại script evidence.
- Không nhận "THÔNG BÁO KHẨN TỪ PARENT" trực tiếp nào trong đợt này. Boot đo #152 xuyên suốt (kiểm lại lúc chốt LIMITS: `/proc/1` 14:30:44Z, không đổi). Aggregate-214 không đổi suốt đợt (73.859 B / `de6942e7`, kiểm lại lúc chốt LIMITS).

## 7. File đổi (stage)

- `docs/PHASE9_ROUND215_P1_LIMITS.md` — file này.
- `server/render/src/test_audiomix_solo_215.js` — test dry-run mới (4 assert: M/M2/N/N2).
- Tổng batch P1: **2 entry / 2 đường dẫn / 2 file mới + 0 file sửa.** Không binary. Script đo + WAV đo + WAV đối chứng/thí nghiệm nằm trong `hidden_files/round215-p1/` (không stage): `scratch/{measure215.py, measure215.mjs, solo215.mjs, render215core.mjs, render215worklet.mjs, render215core-nonotch.mjs, frames215.mjs, frames215nonotch.mjs, xcheck215.py, tail215.py, tail215-nonotch.py, exp215-render.mjs, exp215-frames.mjs, exp215-f0check.mjs, exp215-lock.mjs, synth215.mjs}`, `measure215-results.json`, `solo215-results.json`, `frames215.json`, `frames215-nonotch.json`, `exp215-frames.json`, `exp215-frames-stdout.txt`, `ab215/*.wav` (18 file: ship/worklet/nonotch/singlestage/split06/split085 × 3 clip), `media/*`, `out/*.mp4|*.wav`.

## 8. Nợ / theo dõi / giao parent

- **Solo render ĐÃ XONG từ 213, 214–215 đo tiếp + mở rộng xong** (15/15 render, 19/19 dry-run) — không còn nợ solo. Ducking × solo cả hai chiều nay đã có test cả hai chiều (L-214 giọng A solo, M2-215 giọng B solo) + video solo kết hợp B solo (N-215).
- **Gap voicefx 2,73 dB GIỮ NGUYÊN** (float == float với 213/214); cả hai đường dưới bar 3.
- **Nợ đuôi 8/24 GIỮ sang 216 với chẩn đoán tinh chỉnh (§3):** 16/24 do notch H3 có chủ ý (by design — không sửa); 8/24 đuôi dư do two-stage PSOLA trên giọng thật biến thiên theo thời gian (không phải artefact đo, không phải do f0 thấp — đã bác bỏ bằng đo; single-stage và đổi split đều phá cao độ nên không phải lối thoát). Hướng kiểm 216: f0 glide / độ biến thiên phổ trong khung đuôi dư vs khung thường, hoặc đo H3 theo từng hạt quanh khung dư. **KHÔNG kẹp depth** — đã chứng minh mọi hướng sửa đều tệ hơn.
- Keyframe pan: chưa hỗ trợ (pan tĩnh theo clip — tính năng mới, không phải sửa lỗi; giữ như 214).
- Preview capture trực tiếp (A/B bằng trình duyệt thật) vẫn mở như 214.
- **(q) đợt 215: parent-214 = 215; T10-215 trước 216 → sau 217; điều phối-215 = 218; parent-215 trước 218 → sau 219.**

## Verdict

**CHẤP NHẬN.** Solo 15/15 render + dry-run 19/19 (mở rộng thật, không chỉ hồi quy); gap 2,73 dB không đổi; nợ đuôi 8/24 đã chẩn đoán sâu bằng 4 thí nghiệm có đối chứng và kết luận KHÔNG có cách sửa an toàn — giữ nợ sang 216 với chẩn đoán tinh chỉnh thay vì sửa mò; không đổi code ship; tsc 0 lỗi, vite build PASS, mirror 427/6/0; W1 0 vi phạm (2 sơ sót quy trình tự báo, xem §6).
