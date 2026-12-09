# PHASE9 — Đợt 216 — P1: Audio Mixer phía RENDER (solo tiếp + nợ đuôi 8/24 PSOLA: thí nghiệm E5 glide)

- **Luồng:** P1 — Editing Core / Audio Mixer, phía render (đợt thứ 26 theo hướng mới, lệnh user 15:03 25/11).
- **Verdict đề xuất: CHẤP NHẬN.** Solo render tiếp: đo thật **19/19 render** (15 hồi quy 215 khớp từng số + 4 mới) + dry-run **23/23** (11 của 213 + 4 của 214 + 4 của 215 + 4 mới của 216); gap voicefx **2,73 dB KHÔNG ĐỔI** (float == float với 213/214/215, 0 field diff trên 243 khung × 2 đường × 12 trường); **nợ đuôi 8/24 PSOLA ĐO LẠI Y HỆT 215** (cùng 8 khung, cùng giá trị) + **thí nghiệm mới E5: giả thuyết "f0 glide / biến thiên phổ theo thời gian" BỊ BÁC Ở MỨC KHUNG** (glide chạm đuôi med 77,31 cent ≈ rest 81,19; dh3in/dcent cũng không phân biệt) — chẩn đoán còn lại: h3in mạnh (> 0 dB, 8/8 khung) là dấu hiệu duy nhất phân biệt đuôi dư; **KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG kẹp depth**; nợ đuôi GIỮ sang 217 với hướng kiểm mới (xem §3).
- **Boot đo:** **#153** (`4b695790-bf88-4da7-b919-c7f72fada588`, btime 16:29:44Z; `/proc/1` 16:29:55Z — kiểm lại lúc chốt LIMITS vẫn #153, không reboot giữa đợt).
- **NGUỒN QUYẾT:** aggregate-215 `docs/PHASE9_ROUND215_LIMITS.md` — **83.105 B, md5 `b6424fc1`** (bản parent viết trực tiếp, lượt handoff 00:39 +07 30/11/2026, run 226 — THAY THẾ bản điền sẵn run 227; xem F-216-P1-1 dưới). **§14.2-215 BỊ ĐIỀN SẴN (lần thứ 24); tổng điền sẵn 23 → 24; đợt sạch GIỮ 16** (179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 206, 210, 211, 212, 213, 214) — **đợt 215 KHÔNG sạch**. Nguồn gốc 206–209 ĐÃ NGÃ NGŨ (Chuỗi B THẬT, phán §14.2-211 (q)); bản A (`c188812b`) là giả mạo. Quyết liên quan P1: **(d1) gap 2,73 dB KHÔNG ĐỔI; nợ đuôi 8/24 PSOLA GIỮ sang 216**; **(r) P1-216: solo render tiếp + nợ đuôi 8/24 PSOLA**; **(q) parent-215 = 219; T10-215 = 217; điều phối-215 = 218** (bản điền sẵn ghi parent-215 = 218 là SAI — parent bác ở (q)-215). P1 KHÔNG viết §14.2, KHÔNG mạo nhận parent, không chạm aggregate/GAP/MEMORY.md, không khôi phục gì.
- **KIỂM VAI TRÒ:** brief khớp vai trò P1 (solo render + nợ đuôi 8/24 — §14.2 (d1)/(r)-215, bản parent thay thế); không có dấu hiệu hoán đổi ID.

## 0. Phạm vi

- Nhiệm vụ theo brief: (1) solo render tiếp — đo thật render + dry-run (hồi quy 15/15 + dry-run 19/19 đợt 215 làm nền, mở rộng thêm ≥3 case mới); (2) nợ đuôi 8/24 PSOLA — đo lại, KHÔNG sửa code ship, KHÔNG kẹp depth, KHÔNG đổi split (đã chứng minh không có cách sửa an toàn — chỉ đo + ghi nhận); (3) gap voicefx 2,73 dB — kiểm lại (phải float==float với 213/214/215); (4) tsc 0, vite build PASS, mirror; (5) rút kinh nghiệm F-215-T2-2/P1 — kiểm gate TƯƠI trong CÙNG câu lệnh trước mọi lần ghi/chạy nặng.
- Code ship render **KHÔNG ĐỔI** đợt này (`render.js`/`validate.js`/`audiomix.js` md5 y hệt 215 — xem §5); `psola.ts`/`psolaWorkletSource.ts` cũng không đổi. Việc mới là đo + test mở rộng + thí nghiệm E5 chẩn đoán đuôi dư. Solo đã SHIP từ 213, không còn nợ solo.

## 1. Solo render tiếp — đo thật 19/19 render

- **Phương pháp:** y hệt 215 (`solo216.mjs`, render thật qua `render.js`, video đen 320×240 4 s + track audio chồng nhau, đo Goertzel bằng `measure216.py`). 15 case hồi quy 215 + 4 case MỚI (xem bảng). Ngưỡng như 215: hiện diện ≥ −35 dB, vắng mặt ≤ −60 dB (AAC leakage), null = kênh câm tuyệt đối.
- **Media:** dùng lại media 215 (`tone-stereo.wav`, `tone880.wav`, `tone1760.wav`, `vid-audio.mp4`, `black.mp4` — copy sang `hidden_files/round216-p1/media/`, không stage). Check `vid-audio.mp4`: RMS L=−27,10 / R=−27,11 (khớp 215: −27,10/−27,11).

| spec | ý nghĩa | đo Goertzel (dB) | verdict |
|---|---|---|---|
| s-base | không solo/mute | 440L −30,1 / 660R −30,1 / 880L −30,1 / 1320R −30,1 | ✓ PASS — khớp 215 từng số |
| s-soloA | A solo | 440L −24,1 / 660R −24,1 / 880L −116,6 / 1320R −121,6 | ✓ PASS — khớp 215 |
| s-soloB | B solo | 440L −116,9 / 660R −124,4 / 880L −24,1 / 1320R −24,1 | ✓ PASS — khớp 215 |
| s-soloAB | cả hai solo (OR) | cả 4 vạch −30,1/−30,2 | ✓ PASS — khớp 215 |
| s-soloA-muteA | A solo + muted | im lặng tuyệt đối cả 2 kênh | ✓ PASS — khớp 215 |
| s-muteB | B muted, không solo | = s-soloA từng số | ✓ PASS — khớp 215 |
| s-soloV | video solo, B không solo | 440L −24,1 / 660R −24,1 / 880L −118,2 / 1320R −119,3 | ✓ PASS — khớp 215 |
| s-soloV-soloB | video solo + B solo | cả 4 vạch −30,1/−30,2 | ✓ PASS — khớp 215 |
| s-soloA-pan | A solo + pan −1 | 440L −24,1 / 660R câm / 880L −126,7 | ✓ PASS — khớp 215 |
| s-soloA-vol | A solo + clip volume 0,5 | 440L −30,1 / 660R −30,1 / 880L −129,5 / 1320R −127,4; RMS −33,13/−33,15 | ✓ PASS — khớp 215 |
| s-solo3 | 3 track, chỉ B solo | 880L −24,1 / 1320R −24,1; A −116,9/−124,4; C −116,5/−128,8 | ✓ PASS — khớp 215 |
| s-soloB-vol | B solo + clip volume 0,5, C hiện diện | 880L −30,1 / 1320R −30,1; A −122,3/−115,5; C −127,5/−120,3; RMS −33,13/−33,12 | ✓ PASS — khớp 215 |
| s-soloC | 3 track, chỉ C solo | 1760L −24,2 / 2200R −24,1; A −124,0/−121,7; B −114,1/−107,0; RMS −27,13/−27,15 | ✓ PASS — khớp 215 |
| s-soloV3 | video solo + B solo + C hiện diện | 440L −30,1 / 660R −30,2 / 880L −30,1 / 1320R −30,1; C −126,1/−130,7; RMS −30,11/−30,13 | ✓ PASS — khớp 215 |
| s-soloV-muteV | video solo + muted | im lặng tuyệt đối cả 2 kênh | ✓ PASS — khớp 215 |
| **s-soloC-vol (MỚI)** | C solo + clip volume 0,5 | 1760L −30,1 / 2200R −30,1; A −120,6/−124,7; B −128,6/−123,5; RMS −33,13/−33,16 | ✓ PASS — C hiện ở đúng mức −6,02 dB so S0 (−27,11), A/B mất |
| **s-soloV-vol (MỚI)** | video solo + clip volume 0,5 | 440L −30,1 / 660R −30,2; B −121,2/−123,2; RMS −33,14/−33,13 | ✓ PASS — V hiện ở đúng mức −6,02 dB, B mất |
| **s-soloAB-muteA (MỚI)** | A solo + muted, B solo | 440L −116,9 / 660R −124,4 / 880L −24,1 / 1320R −24,1 | ✓ PASS — chỉ B; mute thắng solo-OR trên chính track A (= s-soloB từng số) |
| **s-solo3-trackVol (MỚI)** | 3 track, B solo + track volume 0,5 | 880L −30,1 / 1320R −30,1; A −122,3/−115,5; C −127,5/−120,3; RMS −33,13/−33,12 | ✓ PASS — y hệt s-soloB-vol từng số: track volume nhân gain đúng như clip volume |

- **Tổng: render thật 19/19 PASS** (`solo216-results.json`), lần chạy đầu đã 19/19 (không lỗi script đợt này). Hành vi `amix` chuẩn hóa theo số đầu vào (solo làm track còn lại to hơn 3,01 dB so lúc chưa solo) vẫn y hệt 215 — không phải lỗi solo.
- **Ghi chú đo (không phải lỗi):** s-solo3-trackVol y hệt s-soloB-vol từng số — ĐÚNG thiết kế (`track.volume` nhân vào gain trong `buildAudioChain`, xem §5): track volume 0,5 ≡ clip volume 0,5 khi chỉ còn 1 track trong mix.

## 2. Dry-run mở rộng — 4/4 mới + 19/19 hồi quy

- **File mới:** `server/render/src/test_audiomix_solo_216.js` (4 assert — bổ sung cho `test_audiomix_solo_213.js` + `test_audiomix_solo_214.js` + `test_audiomix_solo_215.js`, chạy lại nguyên vẹn, không sửa).

| case | ý nghĩa | kết quả |
|---|---|---|
| O | Solo C + clip vol 0,5 trong 3 track → chỉ C | ✅ PASS — inputs=1, C=true, B=false, count(volume=0.5)=1 (A bị mask) |
| O2 | Video solo, B hiện diện (không solo) → chỉ video | ✅ PASS — inputs=1, video (vol 0.5)=true, B=false, C=false |
| P | A solo + muted, B solo → chỉ B | ✅ PASS — inputs=1, A=false, B=true, C=false (mute thắng solo-OR) |
| P2 | B solo + clip vol 0,5 → chỉ B | ✅ PASS — inputs=1, B=true, C=false, count(volume=0.5)=1 (A bị mask) |

- **F-216-P1-2 (lỗi logic test của chính P1, đã sửa — KHÔNG phải lỗi sản phẩm):** lần chạy đầu `test_audiomix_solo_216.js` 2/4 (O và P2 FAIL): assert dùng `!hasA(g)` trong đó `A_MARK = "volume=0.5"` — marker này khớp BẤT KỲ track nào mang clip volume 0,5, không riêng track A; ở O/P2 chính track được solo (C/B) mang volume 0,5 nên `hasA` true dù A đã bị mask. Chứng minh đúng A bị mask là `count(volume=0.5)==1` (nếu A còn trong mix thì count==2: A 0,5 + C/B 0,5) + inputs==1 + marker pan của track solo. Đã sửa assert O/P2 (bỏ `!hasA`, ghi rõ lý do trong comment) và chạy lại: **4/4 PASS**. Bài học: marker nhận diện track phải duy nhất theo track (pan), không dùng marker volume chung cho nhiều track.
- **Tổng dry-run: 23/23 PASS** (11/11 của 213 + 4/4 của 214 + 4/4 của 215 + 4/4 mới của 216).

## 3. Nợ đuôi 8/24 PSOLA — ĐO LẠI Y HỆT 215 + THÍ NGHIỆM MỚI E5 (glide)

### 3.1. Xác nhận lại đuôi dư trên dữ liệu 216 (tái hiện y hệt 215)

- **Số liệu gốc (frames216, y hệt 215):** coreShip dH3 < −10: **24/243** (haidang 7 / maianh 6 / quangson 11); dH3 > 10: 35/243. Pooled coreShip: dH3 med −0,64; maianh −0,35.
- **Đối chứng notch (frames216-nonotch):** tắt notch → **16/24 hồi phục**, pooled dH3 med −0,64 → **+11,86 dB** (chênh +12,50 dB); maianh −0,35 → +16,03; dH3 > 10: 35 → 142/243; H3>H1 ở đầu ra: 9 → 52/243; |errSt| med không đổi (0,146 → 0,149); H2−H1 out med −5,65 → −5,07 (không vượt bar). **8 khung VẪN < −10 khi tắt notch** — cùng 8 khung, cùng giá trị như 215 (xem bảng dưới; nonotch < −10 tổng cộng 9 khung — khung thứ 9 không thuộc tail ship, không tính vào nợ).
- **8 khung đuôi dư (ship < −10 VÀ nonotch < −10, y hệt 215):**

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

- f0in đuôi dư: **128,6–212,0 Hz** (med 159,6 Hz, so với rest med 184,5 Hz — hơi thấp hơn nhưng chồng lấn rộng); **8/8 có h3in > 0 dB** (H3 đầu vào mạnh hơn cả H1; 6/8 có h3in > +5 dB). 3/8 nằm ở biên đoạn voiced (#10, #177, #218) so với rest 46/219 (21%) — chênh lệch yếu, n=8 quá nhỏ để kết luận. #24 vẫn là khung cứng đầu nhất (xem 215 §3.5).

### 3.2. Thí nghiệm E5 — f0 glide / biến thiên phổ quanh khung đuôi dư: GIẢ THUYẾT BỊ BÁC Ở MỨC KHUNG

- **Phương pháp (`glide216.py`):** trên đúng 243 khung frames216 (bước khung 50 ms), đo |Δf0in| (cent), |Δh3mH1in| (dB), |ΔcentIn| (Hz) giữa các khung liên tiếp cùng clip; so sánh 15 delta CHẠM vào/ra 8 khung đuôi dư với 225 delta còn lại. Chỉ đo trên dữ liệu sẵn có, không render thêm, không sửa code.
- **Kết quả:**

| thước | delta chạm đuôi dư (n=15) | delta còn lại (n=225) |
|---|---|---|
| \|Δf0in\| (glide, cent) | med 77,31 / p90 216,24 / max 436,27 | med 81,19 / p90 477,26 / max 2324,37 |
| \|Δh3mH1in\| (dB) | med 7,69 / p90 20,24 / max 60,91 | med 6,25 / p90 23,31 / max 41,35 |
| \|ΔcentIn\| (Hz) | med 424,76 / p90 1005,11 / max 3010,54 | med 482,27 / p90 2119,29 / max 4738,00 |

- **Kết luận E5:** glide quanh khung đuôi dư KHÔNG lớn hơn khung thường (med 77,31 ≈ 81,19 cent; p90/max đều THẤP hơn) — **giả thuyết 215 "f0 glide / phổ dịch trong khung gây phần mất thêm" BỊ BÁC Ở MỨC KHUNG (độ phân giải 50 ms)**. Biến thiên h3in/cent cũng không phân biệt (med chênh < 1,5 dB / < 60 Hz, p90 đều thấp hơn rest). **Giới hạn:** delta khung-liên-tiếp chỉ đo biến thiên GIỮA các khung, không đo biến thiên TRONG khung 100 ms — giả thuyết chưa chết hẳn ở mức trong-khung; hướng kiểm 217: chẻ khung 100 ms thành 2 nửa 50 ms, đo H3 từng nửa quanh khung dư (xem §8).
- **Dấu hiệu phân biệt duy nhất còn lại: h3in mạnh.** Đuôi dư 8/8 có h3in > 0 dB (med +6,74) vs rest med −16,28, chỉ 20/235 khung rest có h3in > 0. Nói cách khác: đuôi dư = đúng các khung H3 đầu vào đã mạnh (vượt H1) mà two-stage làm mất thêm −10..−25 dB; các khung h3in yếu không bao giờ rơi vào đuôi dư dù f0/glides tương tự. Cơ chế mất H3 của two-stage trên H3-đầu-vào-mạnh vẫn chưa có lời giải — ghi nhận, không suy đoán thêm.
- **Phụ (tail216.py so sánh tail vs rest, đường core):** confOut med đuôi 0,388 vs rest 0,558; |errSt| med 0,038 vs 0,154 (cao độ đuôi dư vẫn ĐÚNG — lỗi không nằm ở ước lượng f0); domK med 4,014 vs rest 1,361 (hài trội ở đầu ra của khung đuôi nằm ở bậc cao — hệ quả của việc H3 bị mất, không phải nguyên nhân); lagMs med 1,25 vs 0,94 ms (không lệch).
- Cả hai đường vẫn DƯỚI bar 3 (dH3 med maianh −0,35 / pooled −0,64 core; worklet 2,38 / 0,20) → **KHÔNG xử lý, không ép bằng nhau**.
- Worklet tail 45/243 (y hệt 215) ghi nhận làm bối cảnh, không phải nợ của P1 (đường preview — P4).

### 3.3. Kết luận nợ đuôi — GIỮ sang 217, KHÔNG sửa code

- **24/243 = 16 khung do notch H3 (CÓ CHỦ Ý — giữ nguyên, xem 214) + 8 khung đuôi dư do two-stage PSOLA (3,3% số khung).**
- **Năm thí nghiệm đến nay đã loại trừ / khóa chặt:** (E1-215) không phải artefact đo; (E4-215) không phải do f0 thấp; (E2-215) single-stage không phải lối thoát (lock 238/243); (E3-215) đổi split không phải lối thoát (lock 52/243 và 174/243); **(E5-216) không phải do f0 glide / biến thiên phổ Ở MỨC KHUNG** (glide med 77,31 ≈ 81,19 cent).
- **Chẩn đoán tinh chỉnh cho 217:** đuôi dư là các khung H3 đầu vào mạnh (8/8 h3in > 0 dB, med +6,74) mà two-stage làm mất thêm −10..−25 dB trên nền sàn mất tĩnh ≈ 5,5 dB; cao độ vẫn đúng (|errSt| med 0,038); glide/biến thiên giữa các khung không giải thích được phần mất thêm. Hướng kiểm 217: đo H3 theo từng nửa khung 50 ms quanh khung dư (biến thiên TRONG khung), hoặc đo H3 theo từng hạt (grain) quanh khung dư. **KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG tắt notch, KHÔNG kẹp depth** — mọi hướng sửa đã thử bằng đo đều tệ hơn (median vọt +11,86 dB nếu tắt notch; cao độ sai hàng chục khung nếu đổi split/single-stage).

## 4. Gap voicefx — KHÔNG ĐỔI (float == float với 213/214/215)

- Đo lại bằng đúng script 215 đổi tag 216 (`render216core.mjs` / `render216worklet.mjs` / `frames216.mjs`, 243 khung y hệt): coreShip216 dH3 med maianh **−0,35** / pooled **−0,64**; worklet216 maianh **2,38** / pooled **0,20**; gap maianh **2,729249441224084** / pooled **0,8432726227599896** — **float == float với đợt 213, 214 và 215** (xcheck216.py: gap == True cả hai; **0 field diff** trên 243 khung × 2 đường × 12 trường; pooled/byClip == False chỉ vì chuỗi tag đổi tên 215→216, như đợt 215).
- WAV bit-identical: ship216 = ship205 cả 3 clip (md5 `15461234…` / `9caa2306…` / `240efb77…`); worklet216 = ship204 cả 3 clip (`cb320fed…` / `4383dfca…` / `f4fdaa6f…`). `psola.ts` md5 `0f04ed9d`, `psolaWorkletSource.ts` `c31e0b52` (không đổi — không ai sửa voicefx đợt này).
- WAV đối chứng không-notch (chỉ đo, không ship): haidang `dafbbe8b…`, maianh `54a188de…`, quangson `f4f1d674…` (y hệt 215 — đối chứng xác định).
- Cả hai đường vẫn DƯỚI bar 3 → **KHÔNG xử lý, không ép bằng nhau** (đúng quyết (d1)-210/211/212/213/214/215).
- `frames216.json` 307.117 B + `frames216-nonotch.json` + `glide216.py` (nằm trong `hidden_files/round216-p1/`, không stage — file đo, không phải file repo).

## 5. Hồi quy volume/pan/keyframes + test / build

- `measure216.mjs` (21 spec): **mọi số khớp đợt 215 trong 0,04 dB** — solo không làm đổi mix khi không có solo nào bật (filtergraph y hệt cũ).

| spec | đo 216 (dBFS L/R) | đợt 215 | verdict |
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
- `test_audiomix_solo_215.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_216.js` (mới): **4/4 PASS** (lần đầu 2/4 do lỗi logic test F-216-P1-2, đã sửa — xem §2).
- `test_audiomix_pan_212.js` (hồi quy): **28/28 PASS**.
- `test_ducking.js` (hồi quy chain audio): **15/15 PASS**.
- `node server/render/src/audiomix.js` self-test: PASS (đủ 8 dòng như đợt 215; `audiomix.js` không đổi, md5 `77141c00`).
- `npx tsc --noEmit` (chạy trong `apps/web`, đúng cách đợt 212/213/214/215): **0 lỗi**.
- `npx vite build` (apps/web): **PASS 8,35 s** → bundle `index-B1Jbdgz2.js` (md5 `15532c1a` — Y HỆT 215; P1 không chạm `apps/web/src/*`).
- `check-video-spec-mirror.mjs` (`packages/video-spec/scripts/`): **427 pass, 6 known, 0 fail** (video-spec không đổi đợt này).
- **Lưu ý (không phải do P1, nhắc lại từ 215):** chạy `npx tsc --noEmit --project apps/web/tsconfig.json` TỪ GỐC repo vẫn báo 1 lỗi `TS6133: 'lastWindowPhaseValue'` ở `apps/web/src/lib/reverseAudioWiring.ts:317` (file của P3, J triển khai đợt 212); cách chạy chuẩn (`cd apps/web && npx tsc --noEmit`) cho 0 lỗi. P1 không chạm file `.ts` nào.
- Code md5 lúc đo: `render.js 2664d822`, `validate.js 766cec1f`, `audiomix.js 77141c00` (cả ba = 215, không đổi), `psola.ts 0f04ed9d` (= 215), `psolaWorkletSource.ts c31e0b52` (= 215), `test_audiomix_pan_212.js b161617f` (= 215), `test_audiomix_solo_213.js 4968797f` (= 215), `test_audiomix_solo_214.js 0cf7501d` (= 215), `test_audiomix_solo_215.js a44dee7b` (= 215), `test_audiomix_solo_216.js bce1e01f` (mới).

## 6. Kỷ luật cửa sổ yên W1 — 0 VI PHẠM (tự kiểm đầy đủ, kiểm gate tươi trong CÙNG câu lệnh)

- **0 vi phạm W1 đợt này.** Cả hai marker (`~/workspace/repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE`) đều VẮNG ở mọi lần kiểm. Không có lần ghi nào trong cửa W1 đang mở, không chạy tải nặng nào trong cửa. Bài học F-215-T2-2/P1 đã áp dụng: mọi lần kiểm gate đều nằm trong CÙNG câu lệnh với lần ghi/chạy nặng ngay sau đó (không còn kiểm cách lúc ghi 1–2 phút như 2 sơ sót đợt 215).
- **Nhật ký kiểm gate (giờ UTC, kiểm cả 2 đường trong cùng câu lệnh trước mỗi lần ghi/chạy nặng):** 18:15:06 (trước mkdir + copy khu làm việc) — VẮNG; 18:15:32 (trước sed đổi tag 215→216) — VẮNG; 18:16:23 (trước đọc/sửa script solo216) — VẮNG; 18:16:52 (trước viết `test_audiomix_solo_216.js` vào repo) — VẮNG; ~18:17:40 (trước chạy solo216, 19 render) — VẮNG; 18:19:xx (trước chạy dry-run 213/214/215/216 + pan + ducking) — VẮNG; 18:19:40 (trước sửa assert O/P2) — VẮNG; 18:20:xx (trước chạy lại test 216) — VẮNG; 18:20:xx (trước render core/worklet/nonotch) — VẮNG; 18:21:xx (trước frames216 + xcheck + tail) — VẮNG; 18:23:xx (trước glide216 + tail216) — VẮNG; 18:24:xx (trước hồi quy 21 spec) — VẮNG; 18:25:xx (trước tsc + vite build + mirror) — VẮNG; 18:25:26 (trước md5 code) — VẮNG; 18:27:01 (trước viết LIMITS này) — VẮNG.
- **F-216-P1-1 — aggregate-215 BỊ VIẾT LẠI GIỮA ĐỢT (không phải do P1):** brief giao nguồn quyết 81.656 B / `f8928869` (bản §14.2 bị điền sẵn của tiến trình run 227). P1 đọc bản đó lúc ~18:14Z. Lúc 18:15:12Z (trong lúc P1 làm việc) parent THAY THẾ §14.2 bằng quyết của mình — aggregate lên **83.105 B / `b6424fc1`**, tiêu đề §14.2 mới: "parent viết trực tiếp, lượt handoff 00:39 +07 30/11/2026, run 226 — thay thế bản điền sẵn của tiến trình run 227". P1 phát hiện lúc kiểm md5 18:25:26Z, đã đọc lại toàn bộ §14.2 mới và đối chiếu: các quyết liên quan P1 ((d1)/(r)) Y HỆT bản điền sẵn; chỉ (q) khác (parent-215 = 219, không phải 218 như bản điền sẵn ghi) và (n) khác (run 226 TIMEOUT sau 10.800 s, không phải RUNNING). Bản điền sẵn được giữ làm bằng chứng tại `hidden_files/round215-parent-verify/aggregate-215-prefilled-run227.md`. P1 dùng bản parent thay thế làm nguồn quyết duy nhất và ghi (q) theo bản đó. **P1 KHÔNG ghi gì vào aggregate-215.**
- Không nhận "THÔNG BÁO KHẨN TỪ PARENT" trực tiếp nào trong đợt này. Boot đo #153 xuyên suốt (kiểm lại lúc chốt LIMITS: `/proc/1` 16:29:55Z, không đổi). Aggregate-215 sau lần viết của parent 18:15:12Z không đổi nữa (kiểm 18:25:26Z và 18:27:01Z: vẫn 83.105 B / `b6424fc1`).

## 7. File đổi (stage)

- `docs/PHASE9_ROUND216_P1_LIMITS.md` — file này.
- `server/render/src/test_audiomix_solo_216.js` — test dry-run mới (4 assert: O/O2/P/P2).
- Tổng batch P1: **2 entry / 2 đường dẫn / 2 file mới + 0 file sửa.** Không binary. Script đo + WAV đo + WAV đối chứng nằm trong `hidden_files/round216-p1/` (không stage): `scratch/{measure216.py, measure216.mjs, solo216.mjs, render216core.mjs, render216worklet.mjs, render216core-nonotch.mjs, frames216.mjs, frames216nonotch.mjs, xcheck216.py, tail216.py, tail216-nonotch.py, glide216.py, exp216-*.mjs, synth216.mjs}`, `measure216-results.json`, `solo216-results.json`, `frames216.json`, `frames216-nonotch.json`, `ab216/*.wav` (6 file: ship/worklet/nonotch × 3 clip), `media/*`, `out/*.mp4|*.wav`.

## 8. Nợ / theo dõi / giao parent

- **Solo render ĐÃ XONG từ 213, 214–216 đo tiếp + mở rộng xong** (19/19 render, 23/23 dry-run) — không còn nợ solo. Ducking × solo cả hai chiều nay đã có test cả hai chiều (L-214 giọng A solo, M2-215 giọng B solo) + video solo kết hợp B solo (N-215, O2-216 video solo một mình) + mute thắng solo-OR (P-216, cả render thật s-soloAB-muteA lẫn dry-run).
- **Gap voicefx 2,73 dB GIỮ NGUYÊN** (float == float với 213/214/215); cả hai đường dưới bar 3.
- **Nợ đuôi 8/24 GIỮ sang 217 với chẩn đoán tinh chỉnh (§3):** 16/24 do notch H3 có chủ ý (by design — không sửa); 8/24 đuôi dư do two-stage PSOLA trên các khung H3 đầu vào mạnh (8/8 h3in > 0 dB, med +6,74); glide/biến thiên GIỮA các khung KHÔNG giải thích được (E5 — glide med 77,31 ≈ 81,19 cent). Hướng kiểm 217: chẻ khung 100 ms thành 2 nửa 50 ms, đo H3 từng nửa quanh khung dư (biến thiên TRONG khung), hoặc đo H3 theo từng hạt (grain) quanh khung dư. **KHÔNG kẹp depth** — đã chứng minh mọi hướng sửa đều tệ hơn.
- Keyframe pan: chưa hỗ trợ (pan tĩnh theo clip — tính năng mới, không phải sửa lỗi; giữ như 215).
- Preview capture trực tiếp (A/B bằng trình duyệt thật) vẫn mở như 215.
- **(q) đợt 216: parent-215 = 219; T10-215 = 217; điều phối-215 = 218; parent-216 trước 219 → sau 220 (theo mẫu (q)-215 đã đính chính: parent-before = T10-after + 1).**

## Verdict

**CHẤP NHẬN.** Solo 19/19 render + dry-run 23/23 (mở rộng thật, không chỉ hồi quy — 4 case render mới + 4 assert dry-run mới, gồm mute-thắng-solo-OR và track-volume); gap 2,73 dB không đổi (float == float với 213/214/215); nợ đuôi 8/24 đo lại y hệt 215 + thí nghiệm E5 mới bác bỏ giả thuyết glide ở mức khung — giữ nợ sang 217 với chẩn đoán tinh chỉnh thay vì sửa mò; không đổi code ship; tsc 0 lỗi, vite build PASS, mirror 427/6/0; W1 0 vi phạm (kiểm gate tươi trong cùng câu lệnh mọi lần); nguồn quyết dùng bản aggregate-215 do parent thay thế (83.105 B / `b6424fc1`), đã ghi rõ sự kiện viết lại giữa đợt ở §6 (F-216-P1-1).
