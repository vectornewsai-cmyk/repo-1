# PHASE9 — Đợt 217 — P1: Audio Mixer phía RENDER (solo tiếp + nợ đuôi 8/24 PSOLA: thí nghiệm E6 chẻ nửa khung)

- **Luồng:** P1 — Editing Core / Audio Mixer, phía render (đợt thứ 27 theo hướng mới, lệnh user 15:03 25/11).
- **Verdict đề xuất: CHẤP NHẬN.** Solo render tiếp: đo thật **23/23 render** (19 hồi quy 216 khớp từng số + 4 mới) + dry-run **27/27** (11 của 213 + 4 của 214 + 4 của 215 + 4 của 216 + 4 mới của 217); gap voicefx **2,73 dB KHÔNG ĐỔI** (float == float với 216, 0 field diff trên 243 khung × 2 đường × 12 trường); **nợ đuôi 8/24 PSOLA ĐO LẠI Y HỆT 216** (cùng 8 khung, cùng giá trị) + **thí nghiệm mới E6: chẻ khung 100 ms thành 2 nửa 50 ms — giả thuyết "biến thiên TRONG khung" KHÔNG ĐƯỢC XÁC NHẬN RÕ RÀNG** (tương quan yếu: |Δh3in| nửa-khung đuôi med 11,74 vs rest 6,88 dB nhưng phân phối chồng lấn, #177/#213 cả hai nửa đều mạnh mà vẫn mất; f0 dịch trong khung BỊ BÁC — đuôi nhỏ hơn rest mọi thước; phần mất thêm KHÔNG tập trung một nửa) — chẩn đoán còn lại: h3in mạnh (> 0 dB, 8/8 khung) vẫn là dấu hiệu duy nhất phân biệt đuôi dư; **KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG kẹp depth**; nợ đuôi GIỮ sang 218 với hướng kiểm mới (xem §3).
- **Boot đo:** **#155** (`btime 1795984327` = 20:32:07Z; `/proc/1` 20:32:25Z — kiểm lại lúc chốt LIMITS vẫn #155, không reboot giữa đợt; boot #154 chết ~20:32:07Z).
- **NGUỒN QUYẾT:** aggregate-216 `docs/PHASE9_ROUND216_LIMITS.md` — **93.286 B, md5 `0f2bec64`** (bản PARENT viết trực tiếp, lượt handoff 03:35 +07 30/11/2026, run 228 — THAY THẾ bản điền sẵn của tiến trình run 229; xem F-217-P1-1 dưới). **§14.2-216 BỊ ĐIỀN SẴN lần thứ 25; tổng điền sẵn 24 → 25; đợt sạch GIỮ 16** (179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 206, 210, 211, 212, 213, 214) — **đợt 216 KHÔNG sạch** (bị điền sẵn trong lúc parent làm việc, không phải vì W1 — đính chính (q) của parent). Quyết liên quan P1: **(d1) gap 2,73 dB KHÔNG ĐỔI; nợ đuôi 8/24 PSOLA GIỮ sang 217**; **(r) P1-217: solo render tiếp + nợ đuôi 8/24 PSOLA (hướng kiểm mới: chẻ khung 100 ms thành 2 nửa 50 ms) + kiểm gate tươi TRONG CÙNG câu lệnh trước mọi lần ghi/chạy nặng (bài học E3)**; **(p1) E3: P1-216 VI PHẠM NHẸ W1a — P1-217 phải đối chiếu phương pháp tự kiểm với quét mtime** (bài học đứng đợt 213 — quét mtime thắng khi mâu thuẫn); **(q) parent-216 = 223; T10-216 = 221; điều phối-216 = 222**; **(n1) CA HỦY định nghĩa claimed-gốc của (n1)-215, VỀ LẠI claimed-cuối (luật (n)-211) từ CA #47** — thuộc T7, P1 chỉ ghi nhận. P1 KHÔNG viết §14.2, KHÔNG mạo nhận parent, không chạm aggregate/GAP/MEMORY.md, không khôi phục gì.
- **KIỂM VAI TRÒ:** brief khớp vai trò P1 (solo render + nợ đuôi 8/24 — §14.2 (d1)/(r)-216, bản parent thay thế); không có dấu hiệu hoán đổi ID.

## 0. Phạm vi

- Nhiệm vụ theo brief: (1) solo render tiếp — đo thật render + dry-run (hồi quy 19/19 + dry-run 23/23 đợt 216 làm nền, mở rộng thêm ≥3 case mới); (2) nợ đuôi 8/24 PSOLA — đo lại + thí nghiệm E6 chẻ khung 100 ms thành 2 nửa 50 ms, KHÔNG sửa code ship, KHÔNG kẹp depth, KHÔNG đổi split; (3) gap voicefx 2,73 dB — kiểm lại (phải float==float với 216); (4) tsc 0, vite build PASS, mirror; (5) bài học E3 — kiểm gate TƯƠI trong CÙNG câu lệnh trước mọi lần ghi/chạy nặng + đối chiếu với quét mtime.
- Code ship render **KHÔNG ĐỔI** đợt này (`render.js`/`validate.js`/`audiomix.js` md5 y hệt 216 — xem §5); `psola.ts`/`psolaWorkletSource.ts` cũng không đổi. Việc mới là đo + test mở rộng + thí nghiệm E6 chẩn đoán đuôi dư. Solo đã SHIP từ 213, không còn nợ solo.

## 1. Solo render tiếp — đo thật 23/23 render

- **Phương pháp:** y hệt 216 (`solo217.mjs`, render thật qua `render.js`, video đen 320×240 4 s + track audio chồng nhau, đo Goertzel bằng `measure217.py`). 19 case hồi quy 216 + 4 case MỚI (xem bảng). Ngưỡng như 216: hiện diện ≥ −35 dB, vắng mặt ≤ −60 dB (AAC leakage), null = kênh câm tuyệt đối.
- **Media:** dùng lại media 216 (`tone-stereo.wav`, `tone880.wav`, `tone1760.wav`, `vid-audio.mp4`, `black.mp4` — copy sang `hidden_files/round217-p1/media/`, không stage). Check `vid-audio.mp4`: RMS L=−27,10 / R=−27,11 (khớp 216: −27,10/−27,11).

| spec | ý nghĩa | đo Goertzel (dB) | verdict |
|---|---|---|---|
| s-base | không solo/mute | 440L −30,1 / 660R −30,1 / 880L −30,1 / 1320R −30,1 | ✓ PASS — khớp 216 từng số |
| s-soloA | A solo | 440L −24,1 / 660R −24,1 / 880L −116,6 / 1320R −121,6 | ✓ PASS — khớp 216 |
| s-soloB | B solo | 440L −116,9 / 660R −124,4 / 880L −24,1 / 1320R −24,1 | ✓ PASS — khớp 216 |
| s-soloAB | cả hai solo (OR) | cả 4 vạch −30,1/−30,2 | ✓ PASS — khớp 216 |
| s-soloA-muteA | A solo + muted | im lặng tuyệt đối cả 2 kênh | ✓ PASS — khớp 216 |
| s-muteB | B muted, không solo | = s-soloA từng số | ✓ PASS — khớp 216 |
| s-soloV | video solo, B không solo | 440L −24,1 / 660R −24,1 / 880L −118,2 / 1320R −119,3 | ✓ PASS — khớp 216 |
| s-soloV-soloB | video solo + B solo | cả 4 vạch −30,1/−30,2 | ✓ PASS — khớp 216 |
| s-soloA-pan | A solo + pan −1 | 440L −24,1 / 660R câm / 880L −126,7 | ✓ PASS — khớp 216 |
| s-soloA-vol | A solo + clip volume 0,5 | 440L −30,1 / 660R −30,1 / 880L −129,5 / 1320R −127,4; RMS −33,13/−33,15 | ✓ PASS — khớp 216 |
| s-solo3 | 3 track, chỉ B solo | 880L −24,1 / 1320R −24,1; A −116,9/−124,4; C −116,5/−128,8 | ✓ PASS — khớp 216 |
| s-soloB-vol | B solo + clip volume 0,5, C hiện diện | 880L −30,1 / 1320R −30,1; A −122,3/−115,5; C −127,5/−120,3; RMS −33,13/−33,12 | ✓ PASS — khớp 216 |
| s-soloC | 3 track, chỉ C solo | 1760L −24,2 / 2200R −24,1; A −124,0/−121,7; B −114,1/−107,0; RMS −27,13/−27,15 | ✓ PASS — khớp 216 |
| s-soloV3 | video solo + B solo + C hiện diện | 440L −30,1 / 660R −30,2 / 880L −30,1 / 1320R −30,1; C −126,1/−130,7; RMS −30,11/−30,13 | ✓ PASS — khớp 216 |
| s-soloV-muteV | video solo + muted | im lặng tuyệt đối cả 2 kênh | ✓ PASS — khớp 216 |
| s-soloC-vol | C solo + clip volume 0,5 | 1760L −30,1 / 2200R −30,1; A −120,6/−124,7; B −128,6/−123,5; RMS −33,13/−33,16 | ✓ PASS — khớp 216 |
| s-soloV-vol | video solo + clip volume 0,5 | 440L −30,1 / 660R −30,2; B −121,2/−123,2; RMS −33,14/−33,13 | ✓ PASS — khớp 216 |
| s-soloAB-muteA | A solo + muted, B solo | 440L −116,9 / 660R −124,4 / 880L −24,1 / 1320R −24,1 | ✓ PASS — khớp 216 |
| s-solo3-trackVol | 3 track, B solo + track volume 0,5 | 880L −30,1 / 1320R −30,1; A −122,3/−115,5; C −127,5/−120,3; RMS −33,13/−33,12 | ✓ PASS — khớp 216 |
| **s-soloA-kfvol (MỚI)** | A solo + clip volume keyframes 1→0,25 | 440L −29,5 / 660R −29,4; B −109,2/−111,8; RMS −30,60/−30,59; cửa sổ L −27,9/−29,9/−32,4/−36,1 (ramp 8,2 dB) | ✓ PASS — solo giữ nguyên ramp keyframe; cửa sổ = s3 y hệt (xem ghi chú dưới) |
| **s-soloAB-muteB (MỚI)** | A solo + B solo + B muted | 440L −24,1 / 660R −24,1 / 880L −116,6 / 1320R −121,6 | ✓ PASS — chỉ A; mute thắng solo-OR trên chính track B (= s-soloA từng số, đối xứng s-soloAB-muteA) |
| **s-soloV-trackVol (MỚI)** | video solo + TRACK volume 0,5 | 440L −30,1 / 660R −30,2; B −121,2/−123,2; RMS −33,14/−33,13 | ✓ PASS — y hệt s-soloV-vol từng số: track volume ≡ clip volume cả với video track |
| **s-solo3-muteC (MỚI)** | 3 track, B solo + C muted | 880L −24,1 / 1320R −24,1; A −116,9/−124,4; C −116,5/−128,8 | ✓ PASS — chỉ B; mute trên track KHÔNG solo không ảnh hưởng solo của B (= s-solo3 từng số) |

- **Tổng: render thật 23/23 PASS** (`solo217-results.json`), lần chạy đầu đã 23/23 (không lỗi script đợt này).
- **Ghi chú đo — cửa sổ kfvol = s3 y hệt là ĐÚNG, không phải bất thường:** P1 lúc đầu ngờ solo phải làm track còn lại to hơn (ghi chú "amix +3,01 dB" ở 216) — kiểm lại bằng dry-run graph: cả hai spec đều `volume → adelay → amix inputs=1`, cấu trúc y hệt nhau. Con số +3,01 dB ở 216 là chênh RMS giữa solo-1-input (−27,11) và mix-2-input (−30,11) do `amix` chuẩn hóa chia theo số đầu vào (inputs=2 → mỗi đầu vào −6,02 dB; inputs=1 → không đổi) — so với baseline 1-track (s3) thì solo không thêm gain nào. Kfvol (1 input sau mask) = s3 (1 input) từng số là hệ quả đúng của cùng cấu trúc, không phải lỗi solo/keyframe. Không ghi F cho điểm này.

## 2. Dry-run mở rộng — 4/4 mới + 23/23 hồi quy

- **File mới:** `server/render/src/test_audiomix_solo_217.js` (4 assert — bổ sung cho `test_audiomix_solo_213.js` + `test_audiomix_solo_214.js` + `test_audiomix_solo_215.js` + `test_audiomix_solo_216.js`, chạy lại nguyên vẹn, không sửa).

| case | ý nghĩa | kết quả |
|---|---|---|
| Q | A solo + B solo + B muted → chỉ A | ✅ PASS — inputs=1, A=true, B=false, C=false (mute thắng solo-OR trên B, đối xứng P-216) |
| Q2 | Video solo + track volume 0,5 → chỉ video, track volume được áp | ✅ PASS — inputs=1, `volume=0.25` (clip×track) có mặt, B=false, C=false (xem F-217-P1-2) |
| R | B solo + C muted → chỉ B | ✅ PASS — inputs=1, B=true, C=false, count(volume=0.5)=0 (A bị mask) |
| R2 | A solo + clip volumeKeyframes 1→0,25 → chỉ A, giữ biểu thức keyframe | ✅ PASS — inputs=1, expr keyframe (`:eval=frame` + `if(lt(t,4)`) có mặt, B=false, C=false |

- **F-217-P1-2 (lỗi logic test của chính P1, đã sửa — KHÔNG phải lỗi sản phẩm):** lần chạy đầu `test_audiomix_solo_217.js` 3/4 (Q2 FAIL): assert tưởng track volume thêm một lần `volume=0.5` nữa (count==2), nhưng `buildAudioChain` NHÂN clip×track thành MỘT filter `volume=0.25` (0,5×0,5) — probe dry-run xác nhận graph chỉ có `volume=0.25`, không còn chuỗi `volume=0.5` nào. Đã sửa assert Q2 (kiểm `volume=0.25` có mặt) và chạy lại: **4/4 PASS**. Bài học nối tiếp F-216-P1-2: marker nhận diện phải theo đúng cách builder gộp hệ số, không đoán số lần xuất hiện.
- **Tổng dry-run: 27/27 PASS** (11/11 của 213 + 4/4 của 214 + 4/4 của 215 + 4/4 của 216 + 4/4 mới của 217).

## 3. Nợ đuôi 8/24 PSOLA — ĐO LẠI Y HỆT 216 + THÍ NGHIỆM MỚI E6 (chẻ nửa khung)

### 3.1. Xác nhận lại đuôi dư trên dữ liệu 217 (tái hiện y hệt 216)

- **Số liệu gốc (frames217, y hệt 216):** coreShip dH3 < −10: **24/243** (haidang 7 / maianh 6 / quangson 11); dH3 > 10: 35/243. Pooled coreShip: dH3 med −0,64; maianh −0,35.
- **Đối chứng notch (frames217-nonotch):** tắt notch → **16/24 hồi phục**, pooled dH3 med −0,64 → **+11,86 dB** (chênh +12,50 dB); maianh −0,35 → +16,03; dH3 > 10: 35 → 142/243; H3>H1 ở đầu ra: 9 → 52/243; |errSt| med không đổi (0,146 → 0,149); H2−H1 out med −5,65 → −5,07 (không vượt bar). **8 khung VẪN < −10 khi tắt notch** — cùng 8 khung, cùng giá trị như 216 (xem bảng dưới; nonotch < −10 tổng cộng 9 khung — khung thứ 9 không thuộc tail ship, không tính vào nợ).
- **8 khung đuôi dư (ship < −10 VÀ nonotch < −10, y hệt 216):**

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

- f0in đuôi dư: **128,6–212,0 Hz** (med 159,6 Hz, so với rest med 184,5 Hz); **8/8 có h3in > 0 dB** (6/8 có h3in > +5 dB). E5 (glide GIỮA các khung) chạy lại trên dữ liệu 217 cho cùng số: glide chạm đuôi med 77,31 cent ≈ rest 81,19; dh3in/dcent cũng không phân biệt — tái khẳng định kết luận 216.

### 3.2. Thí nghiệm E6 — chẻ khung 100 ms thành 2 nửa 50 ms: GIẢ THUYẾT "BIẾN THIÊN TRONG KHUNG" KHÔNG ĐƯỢC XÁC NHẬN RÕ RÀNG

- **Phương pháp (`halves217.mjs`):** trên đúng 243 khung frames217 (cùng vị trí, cùng f0in), đo trên INPUT gốc: h3mH1in từng nửa 50 ms (Goertzel tại k·f0in cố định — f0 của khung đầy đủ) + f0 từng nửa qua `estimatePeriodFrame`; đo trên OUTPUT: dH3 từng nửa trên đường ship (lag của khung đầy đủ) + worklet (đối chứng). So sánh 8 khung đuôi dư với 235 khung còn lại. Chỉ đo, không render thêm, không sửa code.
- **Kết quả:**

| thước | đuôi dư (n=8) | còn lại (n=235, df0 n=202*) |
|---|---|---|
| \|Δh3in\| giữa 2 nửa (dB) | med **11,74** / p90 25,12 / max 41,31 | med **6,88** / p90 20,24 / max 43,31 |
| \|Δf0\| giữa 2 nửa (cent) | med **76,31** / p90 189,95 / max 210,44 | med **106,69** / p90 315,20 / max 3011,74 |
| \|ΔdH3 ship\| giữa 2 nửa (dB) | med **11,27** / p90 17,45 / max 21,79 | med **7,20** / p90 21,81 / max 48,34 |
| \|ΔdH3 worklet\| giữa 2 nửa (dB) | med **9,01** / p90 26,26 / max 50,56 | med **8,88** / p90 23,06 / max 53,76 |

  \* df0 rest n=202 (33 khung rest có một nửa không voiced, không ước được f0 nửa đó); đuôi dư cả 8 khung đều ước được cả hai nửa.
- **Chi tiết 8 khung đuôi dư (nửa 1 / nửa 2):**

| # | hIn1 | hIn2 | \|Δh3in\| | f01→f02 (cent) | dH3s1 | dH3s2 | \|ΔdH3s\| |
|---|---|---|---|---|---|---|---|
| 10 | +10,76 | −6,78 | 17,54 | 189,7→214,2 (210,4) | −7,71 | +0,25 | 7,96 |
| 24 | −5,28 | +6,60 | 11,88 | 145,1→161,9 (189,9) | −11,90 | −12,27 | 0,37 |
| 37 | +1,22 | −40,09 | 41,31 | 212,1→202,9 (76,8) | −5,81 | +15,98 | 21,79 |
| 176 | −0,49 | +5,04 | 5,53 | 143,3→142,8 (6,5) | −5,56 | −19,98 | 14,43 |
| 177 | +4,97 | +14,19 | 9,22 | 142,8→140,9 (22,6) | −20,08 | −14,10 | 5,98 |
| 213 | +8,10 | +5,84 | 2,26 | 141,8→136,5 (66,5) | −17,38 | −7,50 | 9,87 |
| 218 | +8,00 | −17,12 | 25,12 | 156,7→172,7 (168,9) | −18,56 | −1,11 | 17,45 |
| 239 | +5,40 | −6,19 | 11,59 | 129,6→124,0 (75,9) | −16,34 | −3,68 | 12,66 |

- **Kết luận E6 — KHÔNG XÁC NHẬN RÕ RÀNG, bốn điểm:**
  1. **Biến thiên H3 trong khung chỉ là tương quan yếu, không phải cơ chế.** |Δh3in| đuôi med 11,74 cao hơn rest 6,88 (~1,7×), 5/8 khung đuôi có một nửa yếu (< 0 dB) trong khi khung đầy đủ > 0 dB (#10, #24, #37, #218, #239) — nhưng phân phối chồng lấn mạnh (rest max 43,31 > đuôi max 41,31; p90 20,24 ≈ 25,12), và hai phản ví dụ trực tiếp: **#177 (+4,97/+14,19) và #213 (+8,10/+5,84) cả hai nửa đều mạnh mà vẫn mất −19,45/−11,44 dB**.
  2. **f0 dịch TRONG khung BỊ BÁC.** |Δf0| nửa-khung của đuôi NHỎ HƠN rest ở mọi thước (med 76,31 < 106,69; p90 189,95 < 315,20; max 210,44 << 3011,74) — cùng hướng với E5 ở mức khung, nay cả ở mức trong-khung.
  3. **Phần mất thêm KHÔNG tập trung một nửa.** #24 mất ~−12 dB CẢ hai nửa (−11,90/−12,27); #177 mất cả hai (−20,08/−14,10); #213 mất cả hai (−17,38/−7,50). Chỉ #37 (+15,98 ở nửa 2 — nửa 2 TĂNG H3) và #176 (−19,98 tập trung nửa 2) cho thấy tập trung; |ΔdH3 ship| đuôi med 11,27 vs rest 7,20 nhưng p90/max đều thấp hơn rest.
  4. **Đường worklet (preview) không phân biệt gì** (|ΔdH3| med 9,01 ≈ 8,88) — hiện tượng tập trung ở đường core ship.
- **Dấu hiệu phân biệt duy nhất còn lại: h3in mạnh.** Đuôi dư 8/8 có h3in > 0 dB (med +6,74) vs rest med −16,28, chỉ 20/235 khung rest có h3in > 0. Cơ chế mất H3 của two-stage trên H3-đầu-vào-mạnh vẫn chưa có lời giải — ghi nhận, không suy đoán thêm.
- Cả hai đường vẫn DƯỚI bar 3 (dH3 med maianh −0,35 / pooled −0,64 core; worklet 2,38 / 0,20) → **KHÔNG xử lý, không ép bằng nhau**.
- Worklet tail 45/243 (y hệt 216) ghi nhận làm bối cảnh, không phải nợ của P1 (đường preview — P4).

### 3.3. Kết luận nợ đuôi — GIỮ sang 218, KHÔNG sửa code

- **24/243 = 16 khung do notch H3 (CÓ CHỦ Ý — giữ nguyên, xem 214) + 8 khung đuôi dư do two-stage PSOLA (3,3% số khung).**
- **Sáu thí nghiệm đến nay đã loại trừ / khóa chặt:** (E1-215) không phải artefact đo; (E4-215) không phải do f0 thấp; (E2-215) single-stage không phải lối thoát (lock 238/243); (E3-215) đổi split không phải lối thoát (lock 52/243 và 174/243); **(E5-216) không phải do f0 glide / biến thiên phổ GIỮA các khung** (glide med 77,31 ≈ 81,19 cent); **(E6-217) biến thiên H3 TRONG khung chỉ tương quan yếu, không phải cơ chế (phản ví dụ #177/#213); f0 dịch TRONG khung BỊ BÁC.**
- **Chẩn đoán tinh chỉnh cho 218:** đuôi dư là các khung H3 đầu vào mạnh (8/8 h3in > 0 dB, med +6,74) mà two-stage làm mất thêm −10..−25 dB trên nền sàn mất tĩnh ≈ 5,5 dB; cao độ vẫn đúng (|errSt| med 0,038 — xem 216 §3.2, dữ liệu 217 y hệt); glide/biến thiên không giải thích được phần mất thêm ở cả hai mức (giữa khung E5, trong khung E6). Hướng kiểm 218: đo H3 theo từng hạt (grain ~5–8 ms, đúng độ phân giải PSOLA) quanh khung dư, hoặc đo dH3 từng nửa trên đường single-stage (fallback) — xem hồi phục 7/8 của E2-215 tập trung ở nửa nào. **KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG tắt notch, KHÔNG kẹp depth** — mọi hướng sửa đã thử bằng đo đều tệ hơn (median vọt +11,86 dB nếu tắt notch; cao độ sai hàng chục khung nếu đổi split/single-stage).

## 4. Gap voicefx — KHÔNG ĐỔI (float == float với 216)

- Đo lại bằng đúng script 216 đổi tag 217 (`render217core.mjs` / `render217worklet.mjs` / `frames217.mjs`, 243 khung y hệt): coreShip217 dH3 med maianh **−0,35** / pooled **−0,64**; worklet217 maianh **2,38** / pooled **0,20**; gap maianh **2,729249441224084** / pooled **0,8432726227599896** — **float == float với đợt 216** (xcheck217.py: gap == True cả hai; **0 field diff** trên 243 khung × 2 đường × 12 trường; pooled/byClip == False chỉ vì chuỗi tag đổi tên 216→217, như đợt 216).
- WAV bit-identical: ship217 = ship205 cả 3 clip (md5 `15461234…` / `9caa2306…` / `240efb77…`); worklet217 = ship204 cả 3 clip (`cb320fed…` / `4383dfca…` / `f4fdaa6f…`). `psola.ts` md5 `0f04ed9d`, `psolaWorkletSource.ts` `c31e0b52` (không đổi — không ai sửa voicefx đợt này).
- WAV đối chứng không-notch (chỉ đo, không ship): haidang `dafbbe8b…`, maianh `54a188de…`, quangson `f4f1d674…` (y hệt 216 — đối chứng xác định).
- Cả hai đường vẫn DƯỚI bar 3 → **KHÔNG xử lý, không ép bằng nhau** (đúng quyết (d1)-210/211/212/213/214/215/216).
- `frames217.json` + `frames217-nonotch.json` + `halves217.json` + `glide217.py` (nằm trong `hidden_files/round217-p1/`, không stage — file đo, không phải file repo).

## 5. Hồi quy volume/pan/keyframes + test / build

- `measure217.mjs` (21 spec): **mọi số khớp đợt 216 trong 0,04 dB** — solo không làm đổi mix khi không có solo nào bật (filtergraph y hệt cũ).

| spec | đo 217 (dBFS L/R) | đợt 216 | verdict |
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
- `test_audiomix_solo_216.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_217.js` (mới): **4/4 PASS** (lần đầu 3/4 do lỗi logic test F-217-P1-2, đã sửa — xem §2).
- `test_audiomix_pan_212.js` (hồi quy): **28/28 PASS**.
- `test_ducking.js` (hồi quy chain audio): **15/15 PASS**.
- `node server/render/src/audiomix.js` self-test: PASS (đủ 8 dòng như đợt 216; `audiomix.js` không đổi, md5 `77141c00`).
- `npx tsc --noEmit` (chạy trong `apps/web`, đúng cách đợt 212/213/214/215/216): **0 lỗi**.
- `npx vite build` (apps/web): **PASS 12,25 s** → bundle `index-B1Jbdgz2.js` (md5 `15532c1a` — Y HỆT 216; P1 không chạm `apps/web/src/*`).
- `check-video-spec-mirror.mjs` (`packages/video-spec/scripts/`): **427 pass, 6 known, 0 fail** (video-spec không đổi đợt này).
- **Lưu ý (không phải do P1, nhắc lại từ 216):** chạy `npx tsc --noEmit --project apps/web/tsconfig.json` TỪ GỐC repo vẫn báo 1 lỗi `TS6133: 'lastWindowPhaseValue'` ở `apps/web/src/lib/reverseAudioWiring.ts:317` (file của P3, J triển khai đợt 212); cách chạy chuẩn (`cd apps/web && npx tsc --noEmit`) cho 0 lỗi. P1 không chạm file `.ts` nào.
- Code md5 lúc đo: `render.js 2664d822`, `validate.js 766cec1f`, `audiomix.js 77141c00` (cả ba = 216, không đổi), `psola.ts 0f04ed9d` (= 216), `psolaWorkletSource.ts c31e0b52` (= 216), `test_audiomix_pan_212.js b161617f` (= 216), `test_audiomix_solo_213.js 4968797f` (= 216), `test_audiomix_solo_214.js 0cf7501d` (= 216), `test_audiomix_solo_215.js a44dee7b` (= 216), `test_audiomix_solo_216.js bce1e01f` (= 216), `test_audiomix_solo_217.js 6d06721a` (mới).

## 6. Kỷ luật cửa sổ yên W1 — 0 VI PHẠM (tự kiểm đầy đủ, kiểm gate tươi trong CÙNG câu lệnh + đối chiếu mtime)

- **0 vi phạm W1 đợt này.** Cả hai marker (`~/workspace/repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE`) đều VẮNG ở mọi lần kiểm. Không có lần ghi nào trong cửa W1 đang mở, không chạy tải nặng nào trong cửa. Bài học E3 đã áp dụng: mọi lần kiểm gate đều nằm trong CÙNG câu lệnh với lần ghi/chạy nặng ngay sau đó (không còn kiểm cách lúc ghi 1–2 phút như 2 sơ sót đợt 215 và như chính P1-216 đã làm — P1-216 kiểm gate tươi nhưng vẫn ghi 70 file trong W1a vì W1a mở SAU lần kiểm cuối; đợt này P1 kiểm lại ngay trước MỖI bước nặng, không gộp nhiều bước sau một lần kiểm).
- **Nhật ký kiểm gate (giờ UTC, kiểm cả 2 đường trong cùng câu lệnh trước mỗi lần ghi/chạy nặng):** 20:54:08 (trước mkdir + copy khu làm việc) — VẮNG; 20:54:57 (trước sửa solo217.mjs + xcheck217.py) — VẮNG; 20:55:13 (trước chạy solo217, 23 render) — VẮNG; 20:59:52 (trước viết `test_audiomix_solo_217.js` vào repo) — VẮNG; 21:00:10 (trước chạy dry-run 213/214/215/216/217 + pan + ducking) — VẮNG; 21:02:49 (trước chạy lại test 217) — VẮNG; 21:03:40 (trước probe dry-run Q2) — VẮNG; 21:04:50 (trước sửa assert Q2 + chạy lại test 217) — VẮNG; 21:05:01 (trước render core/worklet/nonotch) — VẮNG; 21:05:19 (trước frames217 + xcheck + tail + glide) — VẮNG; 21:08:06 (trước viết + chạy halves217) — VẮNG; 21:09:00 (trước probe dry-run kfvol) — VẮNG; 21:09:17 (trước probe graph kfvol/vol) — VẮNG; 21:10:18 (trước hồi quy 21 spec + md5 code) — VẮNG; 21:12:12 (trước tsc) — VẮNG; 21:12:58 (trước vite build + mirror) — VẮNG; 21:13:xx (trước viết LIMITS này) — VẮNG.
- **Đối chiếu quét mtime (bài học (p1)-E3):** trong suốt đợt P1 KHÔNG thấy file `W1-ACTIVE` hay `windows.md` nào của đợt 217 (kiểm lúc chốt LIMITS: không có file W1/window nào trong `hidden_files/`, cả hai marker đều vắng) — tức không có cửa W1 nào của đợt 217 mở trong lúc P1 làm việc để mà vi phạm; tự kiểm gate + quét mtime KHÔNG mâu thuẫn đợt này (khác 216: P1-216 tự báo 0 vi phạm nhưng quét mtime của T4/T9 thấy 70 file trong W1a). Nếu T4-217 công bố cửa W1 sau khi P1 đóng cờ, T10 đối chiếu lại mtime các file P1 (khu làm việc `round217-p1/`, LIMITS, test 217) với cửa đó.
- **F-217-P1-1 — aggregate-216 BỊ THAY THẾ GIỮA ĐỢT (không phải do P1):** brief giao nguồn quyết 79.635 B / `0f37a21d` (bản §14.2 bị điền sẵn của tiến trình lượt cron 03:35 +07 — lần điền sẵn thứ 25). P1 đọc bản đó lúc ~20:50Z. Parent đã KHÔI PHỤC aggregate-216 về bản gốc đã đóng (68.200 B / `14b7e2c2`, khớp từng byte với `.done` của T10-216) rồi THAY THẾ §14.2 bằng quyết của mình — aggregate lên **93.286 B / `0f2bec64`**, tiêu đề §14.2 mới: "parent viết trực tiếp, lượt handoff 03:35 +07 30/11/2026, run 228 — thay thế bản điền sẵn của tiến trình run 229 trong lúc parent làm việc". P1 phát hiện lúc kiểm md5 21:04:04Z (sau khi viết test 217, trước khi chạy lại test), đã đọc lại toàn bộ §14.2 mới và đối chiếu: các quyết liên quan P1 ((d1)/(r)) Y HỆT bản điền sẵn; chỉ khác (n1) (bản điền sẵn giới hạn CA theo cách bị parent bác vì mâu thuẫn nội tại — parent HỦY (n1)-215, về lại claimed-cuối, thuộc T7) và (q) (parent-216 = 223 — bản điền sẵn ghi đúng chuỗi này). Bản điền sẵn được giữ làm bằng chứng tại `hidden_files/round216-parent-verify/aggregate-216-prefilled-run228.md`. P1 dùng bản parent thay thế làm nguồn quyết duy nhất và ghi (q) theo bản đó. **P1 KHÔNG ghi gì vào aggregate-216.** Aggregate-216 sau lần viết của parent không đổi nữa (kiểm 21:04:04Z và lúc chốt LIMITS: vẫn 93.286 B / `0f2bec64`).
- Không nhận "THÔNG BÁO KHẨN TỪ PARENT" trực tiếp nào trong đợt này. Boot đo #155 xuyên suốt (kiểm lại lúc chốt LIMITS: `btime 1795984327`, không đổi).

## 7. File đổi (stage)

- `docs/PHASE9_ROUND217_P1_LIMITS.md` — file này.
- `server/render/src/test_audiomix_solo_217.js` — test dry-run mới (4 assert: Q/Q2/R/R2).
- Tổng batch P1: **2 entry / 2 đường dẫn / 2 file mới + 0 file sửa.** Không binary. Script đo + WAV đo + WAV đối chứng nằm trong `hidden_files/round217-p1/` (không stage): `scratch/{measure217.py, measure217.mjs, solo217.mjs, render217core.mjs, render217worklet.mjs, render217core-nonotch.mjs, frames217.mjs, frames217nonotch.mjs, xcheck217.py, tail217.py, tail217-nonotch.py, glide217.py, halves217.mjs, exp217-*.mjs, synth217.mjs}`, `measure217-results.json`, `solo217-results.json`, `frames217.json`, `frames217-nonotch.json`, `halves217.json`, `ab217/*.wav` (9 file: ship/worklet/nonotch × 3 clip), `media/*`, `out/*.mp4|*.wav`.

## 8. Nợ / theo dõi / giao parent

- **Solo render ĐÃ XONG từ 213, 214–217 đo tiếp + mở rộng xong** (23/23 render, 27/27 dry-run) — không còn nợ solo. Ducking × solo cả hai chiều đã có test cả hai chiều (L-214 giọng A solo, M2-215 giọng B solo) + video solo kết hợp B solo (N-215, O2-216 video solo một mình) + mute thắng solo-OR cả hai chiều (P-216 mute A, Q-217 mute B) + track-volume ≡ clip-volume cả audio lẫn video track (s-solo3-trackVol-216, s-soloV-trackVol-217) + solo giữ ramp keyframe (s-soloA-kfvol-217).
- **Gap voicefx 2,73 dB GIỮ NGUYÊN** (float == float với 216); cả hai đường dưới bar 3.
- **Nợ đuôi 8/24 GIỮ sang 218 với chẩn đoán tinh chỉnh (§3):** 16/24 do notch H3 có chủ ý (by design — không sửa); 8/24 đuôi dư do two-stage PSOLA trên các khung H3 đầu vào mạnh (8/8 h3in > 0 dB, med +6,74); biến thiên H3 TRONG khung chỉ tương quan yếu (E6 — phản ví dụ #177/#213); f0 dịch trong khung BỊ BÁC. Hướng kiểm 218: đo H3 theo từng hạt (grain ~5–8 ms) quanh khung dư, hoặc đo dH3 từng nửa trên đường single-stage (fallback) — xem hồi phục 7/8 của E2-215 tập trung ở nửa nào. **KHÔNG kẹp depth** — đã chứng minh mọi hướng sửa đều tệ hơn.
- Keyframe pan: chưa hỗ trợ (pan tĩnh theo clip — tính năng mới, không phải sửa lỗi; giữ như 216).
- Preview capture trực tiếp (A/B bằng trình duyệt thật) vẫn mở như 216.
- **(q) đợt 217: parent-216 = 223; T10-216 = 221; điều phối-216 = 222; parent-217 trước 223 → sau 224 (theo mẫu (q)-216 đã đính chính: parent-before = T10-after + 1).**

## Verdict

**CHẤP NHẬN.** Solo 23/23 render + dry-run 27/27 (mở rộng thật, không chỉ hồi quy — 4 case render mới + 4 assert dry-run mới, gồm mute-thắng-solo-OR chiều B, track-volume trên video track, solo giữ ramp keyframe); gap 2,73 dB không đổi (float == float với 216); nợ đuôi 8/24 đo lại y hệt 216 + thí nghiệm E6 mới (chẻ nửa khung) cho kết quả phân biệt rõ ràng: biến thiên H3 trong khung chỉ tương quan yếu, f0 dịch trong khung bị bác — giữ nợ sang 218 với chẩn đoán tinh chỉnh thay vì sửa mò; không đổi code ship; tsc 0 lỗi, vite build PASS, mirror 427/6/0; W1 0 vi phạm (kiểm gate tươi trong cùng câu lệnh mọi lần + đối chiếu quét mtime, không thấy cửa W1 nào mở trong lúc làm việc); nguồn quyết dùng bản aggregate-216 do parent thay thế (93.286 B / `0f2bec64`), đã ghi rõ sự kiện thay thế giữa đợt ở §6 (F-217-P1-1).
