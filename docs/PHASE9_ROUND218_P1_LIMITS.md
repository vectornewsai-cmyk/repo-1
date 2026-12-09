# PHASE9 — Đợt 218 — P1: Audio Mixer phía RENDER (solo tiếp + nợ đuôi 8/24 PSOLA: thí nghiệm E7 hạt + E7b single-stage nửa khung + E7c f0-jitter)

- **Luồng:** P1 — Editing Core / Audio Mixer, phía render (đợt thứ 28 theo hướng mới, lệnh user 15:03 25/11).
- **Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN.** Solo render thật **27/27 PASS** (23 hồi quy 217 khớp từng số + 4 mới) + dry-run **31/31** (27/27 qua 217 + 4 mới của 218); gap voicefx **2,73 dB KHÔNG ĐỔI** (float == float với 217, 0 field diff trên 243 khung × 2 đường × 12 trường); **thí nghiệm E7 (CHÍNH) cho cơ chế mới: mất H3 ở đuôi dư CHỦ YẾU LÀ LỆCH PHA H3 theo thời gian trong đầu ra two-stage, không phải mất biên độ** — xem §3 (dH3 không-kết-hợp ở thang hạt chỉ −4,24 dB so với −17,22 dB kết-hợp 100 ms; single-stage giữ cả hai); E7b: hồi phục single-stage KHÔNG tập trung một nửa (nửa 1: 7/8, nửa 2: 8/8); E7c: KHÔNG xác nhận trực tiếp được f0-wobble (estimator không khóa được f0 đầu ra ở cửa sổ ngắn — ghi là kết quả null, không phải bằng chứng). **KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG kẹp depth, KHÔNG tắt notch**; nợ đuôi GIỮ sang 219 với chẩn đoán tinh chỉnh (xem §3.5). **ĐIỀU KIỆN: parent phán W1 — P1 TỰ BÁO VI PHẠM W1 (F-218-P1-1): 3 lần chạy nặng + 2 lần ghi file rơi vào cửa W1a/W1b do kiểm gate sai đường marker (chỉ kiểm 2 đường, bỏ sót `round218-t4/W1-ACTIVE`); T4/T10 phán xem attempt1/attempt2 yên #86 có tính không.**
- **Boot đo:** **#157** (`btime 1796005949` = 02:32:29Z 30/11; boot_id `416632e8-6103-4a26-bf27-526dc32bf33e`; kiểm lại lúc chốt đo 03:04:36Z vẫn #157, uptime 32 phút). **RESTART RUNTIME ~03:07Z SAU KHI ĐO XONG** (xem §6 đính chính): boot mới btime 03:07:00Z, boot_id `a4d44c34-3296-4922-b739-cfd28a14d723` — mọi phép đo của P1 đều chạy trên #157, file trên đĩa còn nguyên, LIMITS/.done/paths viết + kiểm sau restart; T4 đã ghi F-218-T4-1.
- **NGUỒN QUYẾT:** aggregate-217 `docs/PHASE9_ROUND217_LIMITS.md` — **91.085 B, md5 `5110d282`** (bản PARENT viết trực tiếp, lượt handoff 06:35 +07 30/11/2026, run 229 — kiểm lúc mở đợt 02:44Z và lúc chốt LIMITS 03:04Z: KHÔNG ĐỔI). **Đợt 217 SẠCH thứ 17; tổng điền sẵn GIỮ 25; parent-217 = lần thứ 227 liên tiếp đếm khớp T10.** Quyết liên quan P1: **(d1) nợ đuôi 8/24 PSOLA GIỮ sang 218 — hướng kiểm: đo H3 theo từng hạt (~5–8 ms, đúng độ phân giải PSOLA) quanh khung dư (chính) + đo dH3 từng nửa trên đường single-stage (phụ)**; **(r) P1-218 solo render + nợ đuôi 8/24 theo (d1)-217**. P1 KHÔNG viết §14.2, KHÔNG mạo nhận parent, không chạm aggregate/GAP/MEMORY.md, không khôi phục gì.
- **CỜ GHI NHẬN (không phán tác giả):** (r)-217 ghi "đợt 218 mở lượt cron 06:35 +07, run 229, trên boot #156" — SAI so với trạng thái đĩa lúc mở đợt (đợt này mở lượt cron **09:35 +07 30/11, run 230, trên boot #157** sau reboot 02:32:29Z; brief điều phối + windows.md T4-218 cùng ghi như vậy). P1 chỉ ghi cờ, không tự phán tác giả.
- **KIỂM VAI TRÒ:** brief khớp vai trò P1 (solo render + nợ đuôi 8/24 — §14.2 (d1)/(r)-217, bản parent); không có dấu hiệu hoán đổi ID.

## 0. Phạm vi

- Nhiệm vụ theo brief: (1) solo render tiếp — đo thật render + dry-run (hồi quy 23/23 + dry-run 27/27 đợt 217 làm nền, mở rộng thêm ≥3 case mới); (2) nợ đuôi 8/24 PSOLA — thí nghiệm E7 đo H3 theo từng hạt (~5–8 ms) quanh khung dư (chính) + E7b đo dH3 từng nửa trên đường single-stage (phụ), KHÔNG sửa code ship, KHÔNG kẹp depth, KHÔNG đổi split, KHÔNG tắt notch; (3) gap voicefx 2,73 dB — kiểm lại (phải float==float với 217); (4) tsc 0, vite build PASS, mirror; (5) kiểm gate W1 tươi trước mọi lần ghi/chạy nặng + đối chiếu với quét mtime (bài học E3 + (p1)-217).
- Code ship render **KHÔNG ĐỔI** đợt này (`render.js`/`validate.js`/`audiomix.js`/`psola.ts`/`psolaWorkletSource.ts` md5 y hệt 217 — xem §5). Việc mới là đo + test mở rộng + thí nghiệm E7/E7b/E7c chẩn đoán đuôi dư. Solo đã SHIP từ 213, không còn nợ solo.

## 1. Solo render tiếp — đo thật 27/27 render

- **Phương pháp:** y hệt 217 (`solo218.mjs`, render thật qua `render.js`, video đen 320×240 4 s + track audio chồng nhau, đo Goertzel bằng `measure218.py`). 23 case hồi quy 217 + 4 case MỚI (xem bảng). Ngưỡng như 217: hiện diện ≥ −35 dB, vắng mặt ≤ −60 dB (AAC leakage), null = kênh câm tuyệt đối.
- **Media:** dùng lại media 217 (`tone-stereo.wav`, `tone880.wav`, `tone1760.wav`, `vid-audio.mp4`, `black.mp4` — copy sang `hidden_files/round218-p1/media/`, không stage). Check `vid-audio.mp4`: RMS L=−27,10 / R=−27,11 (khớp 217: −27,10/−27,11).

| spec | ý nghĩa | đo Goertzel (dB) | verdict |
|---|---|---|---|
| s-base → s-solo3-trackVol (19 case hồi quy 216) | như 217 | khớp 217 từng số | ✓ PASS ×19 |
| s-soloA-kfvol | A solo + clip volume keyframes 1→0,25 | 440L −29,5 / 660R −29,4; B −109,2/−111,8; RMS −30,60/−30,59; cửa sổ L −27,9/−29,9/−32,4/−36,1 (ramp 8,2 dB) | ✓ PASS — khớp 217 |
| s-soloAB-muteB | A solo + B solo + B muted | 440L −24,1 / 660R −24,1 / 880L −116,6 / 1320R −121,6 | ✓ PASS — khớp 217 |
| s-soloV-trackVol | video solo + TRACK volume 0,5 | 440L −30,1 / 660R −30,2; B −121,2/−123,2; RMS −33,14/−33,13 | ✓ PASS — khớp 217 |
| s-solo3-muteC | 3 track, B solo + C muted | 880L −24,1 / 1320R −24,1; A −116,9/−124,4; C −116,5/−128,8 | ✓ PASS — khớp 217 |
| **s-soloV-kfvol (MỚI)** | video solo + clip volume keyframes 1→0,25 | 440L −29,6 / 660R −29,6; B −110,0/−113,1; RMS −30,67/−30,67; cửa sổ L −27,9/−29,9/−32,5/−36,2 (ramp 8,3 dB) | ✓ PASS — solo giữ ramp keyframe trên video track (gương s-soloA-kfvol) |
| **s-soloB-pan (MỚI)** | B solo + pan +1 | 880L câm / 1320R −24,1; A câm; RMS R −27,11 | ✓ PASS — chỉ R 1320 (gương s-soloA-pan, đổi track/cánh) |
| **s-soloC-muteA (MỚI)** | C solo + A muted | 1760L −24,2 / 2200R −24,1; A −124,0/−121,7; B −114,1/−107,0; RMS −27,13/−27,15 | ✓ PASS — chỉ C; = s-soloC từng số (mute trên track không solo không ảnh hưởng solo của C) |
| **s-soloAB-vol (MỚI)** | A solo + B solo + A clip volume 0,5 | 440L −36,1 / 660R −36,1; 880L −30,1 / 1320R −30,1; RMS −32,16/−32,14 | ✓ PASS — cả hai hiện; A đúng −36,1 dB (= −30,1 amix − 6,02, khớp dự đoán từng 0,01 dB), B giữ −30,1 |

- **Tổng: render thật 27/27 PASS** (`solo218-results.json`), lần chạy đầu đã 27/27 (không lỗi script đợt này).

## 2. Dry-run mở rộng — 4/4 mới + 27/27 hồi quy

- **File mới:** `server/render/src/test_audiomix_solo_218.js` (4 assert — bổ sung cho `test_audiomix_solo_213.js` + `214` + `215` + `216` + `217`, chạy lại nguyên vẹn, không sửa).

| case | ý nghĩa | kết quả |
|---|---|---|
| S | Video solo + clip volumeKeyframes 1→0,25 → chỉ video, giữ biểu thức keyframe | ✅ PASS — inputs=1, expr keyframe (`:eval=frame` + `if(lt(t,4)`) có mặt, B=false, C=false (gương R2-217, đổi sang video track) |
| S2 | B solo + pan +1 → chỉ B | ✅ PASS — inputs=1, B=true, C=false, count(volume=0.5)=0 (A bị mask; gương s-soloA-pan) |
| T | C solo + A muted → chỉ C | ✅ PASS — inputs=1, C=true, B=false, count(volume=0.5)=0 (mute trên track không solo không ảnh hưởng solo của C; gương R-217, đổi solo track) |
| T2 | A solo + B solo + A clip volume 0,5 → cả A lẫn B | ✅ PASS — inputs=2, A=true, B=true, C=false, count(volume=0.5)=1 (A giữ volume 0,5, không nhân thêm) |

- **Tổng dry-run: 31/31 PASS** (11/11 của 213 + 4/4 của 214 + 4/4 của 215 + 4/4 của 216 + 4/4 của 217 + 4/4 mới của 218).

## 3. Nợ đuôi 8/24 PSOLA — ĐO LẠI Y HỆT 217 + THÍ NGHIỆM MỚI E7 (hạt) + E7b (single-stage nửa khung) + E7c (f0-jitter)

### 3.1. Xác nhận lại đuôi dư trên dữ liệu 218 (tái hiện y hệt 217)

- **Số liệu gốc (frames218, y hệt 217):** coreShip dH3 < −10: **24/243** (haidang 7 / maianh 6 / quangson 11); dH3 > 10: 35/243. Pooled coreShip: dH3 med −0,64; maianh −0,35.
- **Đối chứng notch (frames218-nonotch):** tắt notch → **16/24 hồi phục**, pooled dH3 med −0,64 → **+11,86 dB** (chênh +12,50 dB); maianh −0,35 → +16,03; dH3 > 10: 35 → 142/243; H3>H1 ở đầu ra: 9 → 52/243; |errSt| med không đổi (0,146 → 0,149); H2−H1 out med −5,65 → −5,07 (không vượt bar). **8 khung VẪN < −10 khi tắt notch** — cùng 8 khung, cùng giá trị như 217 (xem bảng dưới; nonotch < −10 tổng cộng 9 khung — khung thứ 9 không thuộc tail ship, không tính vào nợ).
- **8 khung đuôi dư (ship < −10 VÀ nonotch < −10, y hệt 217):**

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

- f0in đuôi dư: **128,6–212,0 Hz** (med 159,6 Hz, so với rest med 184,5 Hz); **8/8 có h3in > 0 dB** (6/8 có h3in > +5 dB). E5 (glide GIỮA các khung) chạy lại trên dữ liệu 218 cho cùng số: dcent đuôi med 424,76 ≈ rest 482,27 — tái khẳng định kết luận 216/217.

### 3.2. Thí nghiệm E7 — đo H3 theo từng hạt (grain ~5–8 ms): CƠ CHẾ MỚI — LỆCH PHA H3, KHÔNG PHẢI MẤT BIÊN ĐỘ

- **Phương pháp (`grains218.mjs`):** trên đúng 243 khung frames218 (cùng vị trí, cùng f0in): mỗi khung 100 ms chẻ thành N hạt, bước = 1 chu kỳ T0 = SR/f0in (4,72–7,77 ms ở 8 khung đuôi dư — đúng độ phân giải PSOLA = khoảng cách mark); mỗi hạt đo H3mH1 bằng DFT có trọng số Hann, cửa sổ dài 2·T0 quanh tâm hạt (đúng kiểu cửa sổ phân tích PSOLA — ship dùng T0+T_s ≈ 2,41·T0 ở tầng 1; 2·T0 là xấp xỉ chẩn đoán, ghi rõ), f0 cố định của khung đầy đủ (f0 dịch trong hạt đã bị bác ở E6). Đo 3 đường ra: ship (two-stage + notch), nonotch (two-stage, tắt notch), worklet (preview, đối chứng). So sánh 8 khung đuôi dư với 235 khung còn lại. Chỉ đo, không sửa code.
- **(a) KHÔNG có hạt yếu ẩn trong khung đuôi dư.** Spread h3in từng hạt trong khung: đuôi med 26,08 dB vs rest 23,45 dB (phân phối chồng lấn gần như hoàn toàn); số hạt yếu (h3in < 0): đuôi med 6,0 vs rest 17,0; hạt yếu nhất trong khung: đuôi med −12,84 vs rest −28,62; hạt mạnh nhất: đuôi med +11,92 vs rest −3,55. Khung đuôi dư mạnh H3 XUYÊN SUỐT các hạt — cửa sổ 50 ms của E6 không che giấu hạt yếu nào; kết luận E6 đứng vững ở độ phân giải hạt.
- **(b) Phần mất KHÔNG tập trung ở một vài hạt xấu.** Số hạt mất nặng (dH3 < −10) trên đường ship: đuôi med 2,5/13–21 hạt vs rest 0,0; dH3 hạt trung vị trong khung: đuôi −1,22 vs rest +11,34; spread dH3 giữa các hạt: đuôi med 27,00 vs rest 30,32 (tương đương). Mất mát trải đều nhiều hạt (trung vị hạt chỉ −1,22 dB) + vài hạt sâu — không có "một hạt hỏng" nào giải thích được mất khung −15..−25 dB.
- **(c) Luật hồi-quy-về-trung-bình ở thang hạt — CÙNG LUẬT cho đuôi dư và rest.** Pearson giữa h3in từng hạt và dH3 từng hạt: đuôi dư (ship) **r = −0,776** (n=123 hạt); còn lại (ship) **r = −0,773** (n=4.309 hạt); đuôi dư (nonotch) **r = −0,901**. Hạt H3-đầu-vào mạnh thì mất, hạt yếu thì được — cùng một luật cho mọi khung. Đuôi dư mất ở thang khung vì (gần như) MỌI hạt của nó đều mạnh nên đều nằm phía "mất" của luật; khung rest đa số hạt yếu nên được bù.
- **(d) PHÂN TÍCH QUYẾT ĐỊNH — kết-hợp vs không-kết-hợp: mất H3 tăng theo độ dài cửa sổ đo.** Định nghĩa dH3 không-kết-hợp = trung bình tuyến tính các |H3/H1| từng hạt (độ lớn thuần, bỏ pha) trừ đi đầu vào tương ứng; dH3 kết-hợp = dH3 khung 100 ms (Goertzel, giữ pha). Kết quả (trung vị):

| nhóm / đường | dH3 không-kết-hợp (hạt) | dH3 kết-hợp (khung 100 ms) | phần do lệch pha |
|---|---|---|---|
| đuôi dư / ship | **−4,24 dB** | **−17,22 dB** | **~−13 dB** |
| đuôi dư / nonotch | −3,31 dB | −13,59 dB | ~−10 dB |
| đuôi dư / worklet | −6,17 dB | −15,21 dB | ~−9 dB |
| còn lại / ship | +9,29 dB | −0,24 dB | ~−9,5 dB |
| còn lại / nonotch | +14,15 dB | +12,21 dB | ~−2 dB |
| còn lại / worklet | +7,59 dB | +0,66 dB | ~−7 dB |

  Chi tiết 8 khung đuôi dư (đường ship): gap kết-hợp − không-kết-hợp ở ĐẦU RA: #10 −10,31; #24 −7,10; #37 −3,73; #176 −9,31; #177 −16,49; #213 −8,92; #218 −24,71; #239 −19,96 (trung vị −9,81 dB) — trong khi ở ĐẦU VÀO gap trung vị chỉ −0,55 dB (đầu vào giữ pha tốt, đầu ra mất pha). Ví dụ cực đoan: **#218: dH3 không-kết-hợp −1,89 dB (biên độ gần như giữ nguyên) nhưng dH3 kết-hợp −24,96 dB**; **#239: −2,62 dB vs −24,90 dB**. Ở thang nửa khung (50 ms, `halves218-ss` + `halves217`): ship dH3 không-kết-hợp (trung bình 2 nửa) med **−11,96 dB** vs kết-hợp −17,22 dB. **Gradient theo độ dài cửa sổ: hạt ~5–8 ms: −4,2 dB → nửa khung 50 ms: −12,0 dB → khung 100 ms: −17,2 dB** — đúng dấu hiệu lệch pha tích lũy theo thời gian: cửa sổ càng dài, H3 đầu ra càng mất pha so với nhau, Goertzel kết-hợp càng sụp.
- **Bức tranh thống nhất (giả thuyết cơ chế, mức chẩn đoán — chưa chứng minh nhân quả):** two-stage PSOLA làm HAI việc cùng lúc: (1) kéo biên độ H3 về phía chữ ký riêng của nó (luật hồi quy r ≈ −0,77 — hạt mạnh mất, hạt yếu được; đã biết từ công việc notch: two-stage áp đặt chữ ký H3−H1 ≈ −2 dB); (2) xáo pha H3 theo thời gian (mất ~9–10 dB độ kết-hợp ở cả đuôi dư lẫn rest — đầu ra mất pha, đầu vào không). Khung đuôi dư mất ở thang khung vì cả hai hiệu ứng cùng chiều (biên độ −4 dB + lệch pha −13 dB); khung rest net ~0 vì biên độ được +9 dB bù cho lệch pha −9,5 dB. Đường nonotch cho cùng mẫu (không-kết-hợp −3,31) → lệch pha đến từ các tầng PSOLA, không phải từ notch. Worklet cũng vậy (nLostGrainsW đuôi med 5,0 > ship 2,5) — hiện tượng tập trung ở two-stage, cả hai đường.
- **Giới hạn của phép đo:** (i) cửa sổ hạt 2·T0 là xấp xỉ chẩn đoán của cửa sổ phân tích ship T0+T_s ≈ 2,41·T0 — số tuyệt đối −4,24 dB có thể lệch đôi chút nếu đổi cửa sổ, nhưng gradient theo độ dài cửa sổ và chênh lệch đuôi/rest không phụ thuộc lựa chọn này; (ii) phép đo không-kết-hợp dùng f0 cố định của khung — f0 dịch trong khung đã bị bác ở E6 nên không phải nguồn nhiễu chính; (iii) "lệch pha" ở đây là suy luận từ chênh lệch kết-hợp/không-kết-hợp, không phải đo pha trực tiếp — xem E7c.

### 3.3. Thí nghiệm E7b (PHỤ) — dH3 từng nửa trên đường single-stage: HỒI PHỤC KHÔNG TẬP TRUNG MỘT NỬA

- **Phương pháp (`halves218-ss.mjs`):** đúng phương pháp `halves217.mjs` (Goertzel nửa khung 50 ms, f0 cố định, lag từng khung qua xcorr tâm 0 ±6 ms — lag single-stage med 1,40 ms) trên WAV single-stage của E2-215 (`round215-p1/ab215/*-singlestage-m12.wav`, không render lại). Khung 215 ≡ khung 217 (cùng t/clip/f0in — đã kiểm bằng python).
- **Kết quả 8 khung đuôi dư:**

| # | dSS1 (nửa 1) | dSS2 (nửa 2) | dSSfull (khung) | ship dH3s1 | ship dH3s2 | ship khung |
|---|---|---|---|---|---|---|
| 10 | −3,09 | +1,66 | +8,02 | −7,71 | +0,25 | −15,15 |
| 24 | +12,03 | −4,30 | −17,37 | −11,90 | −12,27 | −14,03 |
| 37 | +7,94 | +36,30 | −7,17 | −5,81 | +15,98 | −19,29 |
| 176 | +0,39 | −4,83 | +2,31 | −5,56 | −19,98 | −11,12 |
| 177 | −5,84 | −9,17 | −6,37 | −20,08 | −14,10 | −19,45 |
| 213 | −13,58 | +5,58 | +3,10 | −17,38 | −7,50 | −11,44 |
| 218 | +4,78 | −1,72 | +2,98 | −18,56 | −1,11 | −24,96 |
| 239 | +1,93 | +27,96 | +3,84 | −16,34 | −3,68 | −24,90 |

- **Hồi phục single-stage: nửa 1: 7/8; nửa 2: 8/8; cả khung: 7/8** (khớp 7/8 của E2-215 theo phép đo exp215 windowMs=100). **Hồi phục KHÔNG tập trung một nửa** — cả hai nửa đều hồi phục gần như đầy đủ; câu hỏi phụ của (d1)-217 được trả lời: không có nửa "gánh" hồi phục.
- **Điểm ngoại lệ duy nhất #24:** cả hai nửa single-stage đều hồi phục (+12,03/−4,30) nhưng cả khung KHÔNG hồi phục (−17,37) — cùng hiện tượng lệch pha như E7: hai nửa riêng lẻ tốt, gộp 100 ms thì sụp. Ngay cả single-stage cũng xáo pha qua biên nửa khung ở khung này (dH3 không-kết-hợp 2 nửa +2,26 dB vs kết-hợp −17,37 dB).
- **Đối chứng:** single-stage dH3 không-kết-hợp (2 nửa) med **+0,89 dB** vs kết-hợp med **+2,64 dB** — single-stage giữ H3 cả về biên độ lẫn pha (chênh chỉ ~2 dB); ship: không-kết-hợp −11,96 dB vs kết-hợp −17,22 dB. **Hai tầng (two-stage) là thứ tạo ra cả hai hiệu ứng** (kéo biên độ + xáo pha); một tầng thì không.

### 3.4. Thí nghiệm E7c — f0-jitter trong khung: KHÔNG XÁC NHẬN TRỰC TIẾP ĐƯỢC (kết quả null)

- **Phương pháp (`f0jitter218.mjs`):** ước f0 cục bộ bằng cửa sổ trượt dài 4·T0 (~19–31 ms, 2 chu kỳ f0 đích), bước T0, qua `estimatePeriodFrame` (ngưỡng confidence ≥ 0,5), trên input và output ship; đo độ lệch chuẩn f0 trong khung (cent).
- **Kết quả:** estimator KHÔNG khóa được f0 đầu ra ở cửa sổ ngắn: **7/8 khung đuôi dư cho <3 ước lượng** (chỉ #218 cho 3 ước lượng, sdOut 14,7c vs sdIn 111,9c); rest chỉ 39/235 khung cho ≥3 ước lượng (sdOut med 24,1c). Trong khi ĐẦU VÀO khóa được 233/235 khung (đuôi sdIn med 43,2c; rest 63,0c). **E7c KHÔNG xác nhận trực tiếp được f0-wobble** — không đủ mẫu đầu ra để so sánh. Ghi là kết quả null, không dùng làm bằng chứng cho f0-wobble.
- **Đọc thêm (không chứng minh):** chính sự không-khóa-được này — đầu vào khóa được, đầu ra không, cùng estimator cùng độ dài cửa sổ — cho thấy tín hiệu đầu ra kém tuần hoàn cục bộ hơn đầu vào ở thang 20–30 ms, phù hợp với (không chứng minh) bức tranh lệch pha của E7. Có thể do estimator thiết kế cho khung 64 ms (cửa sổ 4·T0 ngắn hơn) — E7c cần cửa sổ dài hơn hoặc estimator khác nếu muốn đo trực tiếp; P1 không chạy thêm vì E7 đã đủ kết luận chẩn đoán.

### 3.5. Kết luận nợ đuôi — GIỮ sang 219 với chẩn đoán MỚI, KHÔNG sửa code

- **24/243 = 16 khung do notch H3 (CÓ CHỦ Ý — giữ nguyên, xem 214) + 8 khung đuôi dư do two-stage PSOLA (3,3% số khung).**
- **Bảy thí nghiệm đến nay:** (E1-215) không phải artefact đo; (E4-215) không phải do f0 thấp; (E2-215) single-stage không phải lối thoát (lock 238/243 — NHƯNG E7b nay cho thấy single-stage giữ H3 cả biên độ lẫn pha, chỉ lock mới là vấn đề); (E3-215) đổi split không phải lối thoát (lock 52/243 và 174/243); (E5-216) không phải do f0 glide / biến thiên phổ GIỮA các khung; (E6-217) biến thiên H3 TRONG khung chỉ tương quan yếu; **(E7-218) MẤT H3 CHỦ YẾU LÀ LỆCH PHA theo thời gian trong đầu ra two-stage (biên độ hạt chỉ −4,24 dB; kết-hợp 100 ms −17,22 dB); f0 dịch trong khung BỊ BÁC; hạt yếu ẩn KHÔNG TỒN TẠI; phần mất KHÔNG tập trung vài hạt.**
- **Chẩn đoán tinh chỉnh cho 219:** đuôi dư = khung H3 đầu vào mạnh (8/8 h3in > 0 dB, med +6,74) mà two-stage (a) kéo biên độ H3 về chữ ký riêng (~−4 dB ở thang hạt) và (b) xáo pha H3 qua các hạt (~−13 dB thêm ở thang 100 ms); cao độ vẫn đúng (|errSt| med 0,038); single-stage giữ cả hai nhưng lock tỉ lệ nguyên. **Hướng kiểm 219 (đề xuất): đo PHA H3 trực tiếp theo từng hạt (unwrapped phase của H3 qua các hạt, hoặc độ kết-hợp pha liên-hạt) để xác nhận cơ chế lệch pha bằng đo pha thay vì suy luận từ chênh lệch kết-hợp/không-kết-hợp; và/hoặc kiểm xem tầng 1 hay tầng 2 gây xáo pha (đo dH3 kết-hợp sau tầng 1 riêng). KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG tắt notch, KHÔNG kẹp depth** — mọi hướng sửa đã thử bằng đo đều tệ hơn (median vọt +11,86 dB nếu tắt notch; cao độ sai hàng chục khung nếu đổi split/single-stage).
- Cả hai đường vẫn DƯỚI bar 3 (dH3 med maianh −0,35 / pooled −0,64 core; worklet 2,38 / 0,20) → **KHÔNG xử lý, không ép bằng nhau**.
- Worklet tail 45/243 (y hệt 217) ghi nhận làm bối cảnh, không phải nợ của P1 (đường preview — P4).

## 4. Gap voicefx — KHÔNG ĐỔI (float == float với 217)

- Đo lại bằng đúng script 217 đổi tag 218 (`render218core.mjs` / `render218worklet.mjs` / `frames218.mjs`, 243 khung y hệt): coreShip218 dH3 med maianh **−0,35** / pooled **−0,64**; worklet218 maianh **2,38** / pooled **0,20**; gap maianh **2,729249441224084** / pooled **0,8432726227599896** — **float == float với đợt 217** (xcheck218.py: gap == True cả hai; **0 field diff** trên 243 khung × 2 đường × 12 trường; pooled/byClip == False chỉ vì chuỗi tag đổi tên 217→218, như đợt 217).
- WAV bit-identical: ship218 = ship205 cả 3 clip (md5 `15461234…` / `9caa2306…` / `240efb77…`); worklet218 = ship204 cả 3 clip (`cb320fed…` / `4383dfca…` / `f4fdaa6f…`). `psola.ts` md5 `0f04ed9d`, `psolaWorkletSource.ts` `c31e0b52` (không đổi — không ai sửa voicefx đợt này).
- WAV đối chứng không-notch (chỉ đo, không ship): haidang `dafbbe8b…`, maianh `54a188de…`, quangson `f4f1d674…` (y hệt 217 — đối chứng xác định).
- Cả hai đường vẫn DƯỚI bar 3 → **KHÔNG xử lý, không ép bằng nhau** (đúng quyết (d1)-210/211/212/213/214/215/216/217).
- `frames218.json` + `frames218-nonotch.json` + `grains218.json` + `halves218-ss.json` + `f0jitter218.json` + `glide218.py` (nằm trong `hidden_files/round218-p1/`, không stage — file đo, không phải file repo).

## 5. Hồi quy volume/pan/keyframes + test / build

- `measure218.mjs` (21 spec): **mọi số khớp đợt 217 trong 0,00 dB** — solo không làm đổi mix khi không có solo nào bật (filtergraph y hệt cũ).

| spec | đo 218 (dBFS L/R) | đợt 217 | verdict |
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
- `test_audiomix_solo_217.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_218.js` (mới): **4/4 PASS** (lần đầu 4/4, không lỗi assert).
- `test_audiomix_pan_212.js` (hồi quy): **28/28 PASS**.
- `test_ducking.js` (hồi quy chain audio): **15/15 PASS**.
- `node server/render/src/audiomix.js` self-test: PASS (đủ 8 dòng như đợt 217; `audiomix.js` không đổi, md5 `77141c00`).
- `npx tsc --noEmit` (chạy trong `apps/web`, đúng cách đợt 212/213/214/215/216/217): **0 lỗi**.
- `npx vite build` (apps/web): **PASS 8,62 s** → bundle `index-B1Jbdgz2.js` (md5 `15532c1a` — Y HỆT 214/215/216/217; P1 không chạm `apps/web/src/*`).
- `check-video-spec-mirror.mjs` (`packages/video-spec/scripts/`): **427 pass, 6 known, 0 fail** (video-spec không đổi đợt này).
- **Lưu ý (không phải do P1, nhắc lại từ 217):** chạy `npx tsc --noEmit --project apps/web/tsconfig.json` TỪ GỐC repo vẫn báo 1 lỗi `TS6133: 'lastWindowPhaseValue'` ở `apps/web/src/lib/reverseAudioWiring.ts:317` (file của P3, J triển khai đợt 212); cách chạy chuẩn (`cd apps/web && npx tsc --noEmit`) cho 0 lỗi. P1 không chạm file `.ts` nào.
- Code md5 lúc đo: `render.js 2664d822`, `validate.js 766cec1f`, `audiomix.js 77141c00` (cả ba = 217, không đổi), `psola.ts 0f04ed9d` (= 217), `psolaWorkletSource.ts c31e0b52` (= 217), `test_audiomix_pan_212.js b161617f` (= 217), `test_audiomix_solo_213.js 4968797f` (= 217), `test_audiomix_solo_214.js 0cf7501d` (= 217), `test_audiomix_solo_215.js a44dee7b` (= 217), `test_audiomix_solo_216.js bce1e01f` (= 217), `test_audiomix_solo_217.js 6d06721a` (= 217), `test_audiomix_solo_218.js bf2548f2` (mới).

## 6. Kỷ luật cửa sổ yên W1 — TỰ BÁO VI PHẠM (F-218-P1-1, xem chi tiết dưới)

- **F-218-P1-1 — P1 VI PHẠM W1: kiểm gate sai đường marker, 3 lần chạy nặng + 2 lần ghi file rơi vào cửa W1a/W1b.** P1 kiểm gate chỉ trên 2 đường (`~/workspace/repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE`) — đúng mẫu đợt 217 — nhưng marker của T4-218 nằm ở đường thứ ba **`hidden_files/round218-t4/W1-ACTIVE`** (`W=.../round218-t4` trong `run-attempt-218.sh` dòng 43; watcher `windows-watcher-218.sh` poll đúng đường này). Ở đợt 217 cách kiểm 2 đường không gây hậu quả vì không có cửa W1 nào mở trong lúc P1 làm việc (cửa 217 mở 21:27–21:45Z, sau khi P1 xong 21:13Z); đợt này 2 cửa mở đúng giữa lúc P1 làm việc nên lỗi đường kiểm lộ ra. **Bài học đứng đợt 213 (quét mtime thắng khi mâu thuẫn) đã cứu việc phát hiện: P1 tự đối chiếu mtime sau khi xong và phát hiện vi phạm của chính mình** — không đợi T4/T9 quét ra (khác F-217-T4-1, nơi P3 bị T4 tìm ra).
- **Cửa W1 đợt 218 (theo `round218-t4/windows.md`, đọc lúc chốt LIMITS):** W1a 02:52:57–02:56:47Z (attempt1-416632e8); W1b 03:01:43–03:04:33Z (attempt2-416632e8). Cả hai đều trên boot #157.
- **Dòng thời gian P1 đối chiếu cửa (giờ UTC 30/11, bằng chứng mtime + thời lượng exec):**

| # | hành động P1 | giờ | so với cửa | kết luận |
|---|---|---|---|---|
| 1 | setup (mkdir/cp/sed) | ~02:47:47 | trước W1a | ✓ SẠCH |
| 2 | solo218 (27 render) | 02:49:07–02:50:16 | trước W1a | ✓ SẠCH |
| 3 | viết `test_audiomix_solo_218.js` | 02:50:37 | trước W1a | ✓ SẠCH |
| 4 | dry-run 8 suite | 02:51:22–~02:52:33 | trước W1a (mở 02:52:57) | ✓ SẠCH (cách 24 s) |
| 5 | render218 core/worklet/nonotch | 02:52:41–~02:52:53 | trước W1a | ✓ SẠCH (cách 4 s) |
| 6 | **frames218 + nonotch + xcheck + tail + glide** | **02:53:00–~02:54:20** | **TRONG W1a** | **✗ VI PHẠM — chạy nặng (~80 s đo Goertzel/xcorr 243 khung × 3 đường) + ghi `frames218.json` 02:53:45 + `frames218-nonotch.json` 02:54:19** |
| 7 | **viết `grains218.mjs`** | **02:56:11** | **TRONG W1a** (đóng 02:56:47) | **✗ VI PHẠM — ghi file trong cửa** |
| 8 | viết `halves218-ss.mjs` | 02:56:58 | sau W1a | ✓ SẠCH (cách 11 s) |
| 9 | chạy E7 grains218 | 02:57:04–02:57:07 | giữa hai cửa | ✓ SẠCH |
| 10 | chạy E7b halves218-ss | 02:59:14–02:59:17 | giữa hai cửa | ✓ SẠCH |
| 11 | python đối chiếu kết-hợp/không-kết-hợp | ~02:59–03:00 | giữa hai cửa, chỉ đọc | ✓ SẠCH |
| 12 | **viết `f0jitter218.mjs`** | **03:01:45** | **TRONG W1b** (mở 03:01:43, trước 2 s) | **✗ VI PHẠM — ghi file trong cửa** |
| 13 | **chạy E7c f0jitter218** | **03:01:49–03:01:54** | **TRONG W1b** | **✗ VI PHẠM NHẸ — chạy nhẹ (~5 s) + ghi `f0jitter218.json` 03:01:54** |
| 14 | python median gap | ~03:02 | TRONG W1b, chỉ đọc, ~0,1 s CPU | ghi nhận (không ghi file) |
| 15 | **measure218 (21 spec)** | **03:03:09–03:03:37** | **TRONG W1b** | **✗ VI PHẠM — chạy nặng (21 render ffmpeg) + ghi `measure218-results.json` 03:03:37 + spec JSON + out/*.mp4/*.wav** |
| 16 | **tsc + vite build + mirror** | **03:03:45–~03:04:27** | **TRONG W1b** (đóng 03:04:33) | **✗ VI PHẠM — chạy nặng (vite build 8,62 s, đa luồng) + ghi `dist/`** |
| 17 | đọc windows.md + đối chiếu mtime | 03:04:36+ | sau W1b | ✓ SẠCH |

- **Tổng: 3 lần chạy NẶNG trong cửa (frames218 trong W1a; measure218 + tsc/vite-build trong W1b) + 2 lần ghi file trong cửa (grains218.mjs trong W1a; f0jitter218.mjs + f0jitter218.json trong W1b) + 1 lần chạy nhẹ trong cửa (f0jitter). Đề xuất: VI PHẠM NHẸ × 3 (mỗi lần chạy nặng/ghi file là một sự kiện; tiền lệ F-217-T4-1/F-217-T4-2/F-217-T4-3 đều là VI PHẠM NHẸ cho cùng lớp hành vi). Parent phán số lượng cuối.**
- **Ảnh hưởng tới attempt yên #86 (để T4/T10 phán — P1 chỉ cung cấp bằng chứng, không tự kết luận):** load-mid của T4 cho thấy attempt1 load1 1,15–1,50 trong lúc frames218 chạy (02:53:00–02:54:20 — THẤP, node đơn luồng không vọt tải) và max 6,13 lúc 02:54:31 (SAU khi frames218 xong); attempt2 load1 đã 5,28 lúc 03:03:00 và max 5,75 lúc 03:02:56 (TRƯỚC khi measure218 chạy 03:03:09) — tải đã cao sẵn trước khi P1 chạy. **Không có bằng chứng sạch rằng tải CỦA P1 làm vọt attempt nào** (cả hai attempt đều có tải nền cao từ luồng khác — ps-before attempt1 có process node của P4 đang chạy; P1 không phán về luồng khác, chỉ ghi lại để T4 đối chiếu). Nhưng chồng lấn thời gian là có thật và vi phạm luật W1 về mặt quy tắc (không chạy tải nặng + không ghi file trong cửa), bất kể tải đo được có vọt hay không. **Số đo của chính P1 KHÔNG bị ảnh hưởng** (solo/gap/grain đều là tính toán offline xác định trên file — render bit-identical, gap float==float — không phụ thuộc tải máy lúc đo).
- **Nguyên nhân gốc + sửa:** (1) kiểm gate 2 đường là mẫu cũ từ đợt 217 — đợt 218 T4 đổi vị trí marker sang `round218-t4/` (theo `run-attempt-218.sh`, W = thư mục attempt); P1 không đọc `windows.md`/`run-attempt-218.sh` của T4-218 trước khi làm việc (chỉ đọc windows.md lúc 02:44Z khi chưa có cửa nào — và không đọc lại trước mỗi bước nặng). (2) Sửa cho đợt sau (P1-219 + mọi luồng): **kiểm cả 3 đường marker** (`repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round<NNN>-t4/W1-ACTIVE`) **+ đọc lại `windows.md` tươi trước mỗi lần chạy nặng** (cửa có thể mở bất cứ lúc nào giữa hai lần kiểm — như W1b mở 03:01:43 ngay sau lần kiểm "sạch" của P1 lúc 03:01:45? — không: lần kiểm f0jitter lúc 03:01:49 đã sai đường; nếu kiểm đúng đường thì đã thấy W1b mở 6 s trước đó). (3) P1-218 đã tự đối chiếu mtime SAU khi xong (bài học E3) và tự báo — quy trình phát hiện hoạt động, quy trình phòng ngừa thì không.
- **Nhật ký kiểm gate (giờ UTC, 2 đường cũ — SAI ĐƯỜNG, ghi lại trung thực):** 02:47 (setup) — VẮNG; 02:49:07 (solo218) — VẮNG; 02:50:37 (viết test 218) — VẮNG; 02:51:22 (dry-run) — VẮNG; 02:52:41 (render218) — VẮNG; 02:53:00 (frames218 — SAI, W1a đã mở 02:52:57 ở đường thứ ba); 02:57:04 (E7 — VẮNG đúng, giữa hai cửa); 02:59:14 (E7b — VẮNG đúng); 03:01:49 (E7c — SAI, W1b đã mở 03:01:43 ở đường thứ ba); 03:03:09 (measure218 — SAI, trong W1b); 03:03:45 (tsc/build — SAI, trong W1b); 03:08:31 (chốt LIMITS — kiểm ĐỦ 3 ĐƯỜNG: đều vắng; windows.md chỉ có W1a/W1b, đều đã đóng).
- Không nhận "THÔNG BÁO KHẨN TỪ PARENT" trực tiếp nào trong đợt này. Boot đo #157 xuyên suốt lúc đo (kiểm lại lúc chốt đo 03:04:36Z: uptime 32 phút, btime 02:32:29Z, không đổi).
- **ĐÍNH CHÍNH BOOT (ghi lúc viết LIMITS, 03:12Z): runtime restart ~03:07Z, SAU khi mọi phép đo của P1 đã xong** (lần đo cuối: vite build kết thúc ~03:04:27Z; lần kiểm mtime cuối 03:04:36Z). Boot mới btime 03:07:00Z (`/proc/1` 03:07:00Z), boot_id `a4d44c34-3296-4922-b739-cfd28a14d723`, uptime 5 phút lúc 03:12:34Z — đây là boot KẾ TIẾP sau #157 (số thứ tự thuộc T01-218). Mọi số đo trong LIMITS này đều đo trên #157; restart không ảnh hưởng số đo (file trên đĩa còn nguyên — đã kiểm lại LIMITS/.done/paths sau restart). T4-218 đã ghi sự kiện này là F-218-T4-1 trong windows.md (restart giết poller pid 11810 + watcher pid 11811, respawn 03:07:59Z, không mất attempt; attempt-done 2/3 lúc đó: att1 exit 0, att2 exit 2 — exit code thuộc T4, P1 chỉ ghi lại làm bối cảnh cho phán attempt1/attempt2 ở F-218-P1-1 trên).

## 7. File đổi (stage)

- `docs/PHASE9_ROUND218_P1_LIMITS.md` — file này.
- `server/render/src/test_audiomix_solo_218.js` — test dry-run mới (4 assert: S/S2/T/T2).
- Tổng batch P1: **2 entry / 2 đường dẫn / 2 file mới + 0 file sửa.** Không binary. Script đo + WAV đo + WAV đối chứng nằm trong `hidden_files/round218-p1/` (không stage): `scratch/{measure218.py, measure218.mjs, solo218.mjs, render218core.mjs, render218worklet.mjs, render218core-nonotch.mjs, frames218.mjs, frames218nonotch.mjs, xcheck218.py, tail218.py, tail218-nonotch.py, glide218.py, grains218.mjs, halves218-ss.mjs, f0jitter218.mjs}`, `measure218-results.json`, `solo218-results.json`, `frames218.json`, `frames218-nonotch.json`, `grains218.json`, `grains218-stdout.txt`, `halves218-ss.json`, `f0jitter218.json`, `f0jitter218-stdout.txt`, `ab218/*.wav` (9 file: ship/worklet/nonotch × 3 clip), `media/*`, `out/*.mp4|*.wav`.

## 8. Nợ / theo dõi / giao parent

- **Solo render ĐÃ XONG từ 213, 214–218 đo tiếp + mở rộng xong** (27/27 render, 31/31 dry-run) — không còn nợ solo. Mute thắng solo-OR cả hai chiều + track-volume ≡ clip-volume cả audio lẫn video track + solo giữ ramp keyframe cả audio lẫn video track (s-soloA-kfvol-217, s-soloV-kfvol-218) + solo + clip volume trên cả hai solo cùng lúc (s-soloAB-vol-218: A −36,1 / B −30,1).
- **Gap voicefx 2,73 dB GIỮ NGUYÊN** (float == float với 217); cả hai đường dưới bar 3.
- **Nợ đuôi 8/24 GIỮ sang 219 với chẩn đoán MỚI (§3.5):** 16/24 do notch H3 có chủ ý (by design — không sửa); 8/24 đuôi dư do two-stage PSOLA: kéo biên độ H3 về chữ ký riêng (~−4 dB ở thang hạt) + xáo pha H3 qua các hạt (~−13 dB thêm ở thang 100 ms). Hướng kiểm 219: đo PHA H3 trực tiếp theo từng hạt (unwrapped phase / độ kết-hợp pha liên-hạt) + đo dH3 kết-hợp sau tầng 1 riêng (tầng nào gây xáo pha). **KHÔNG kẹp depth** — đã chứng minh mọi hướng sửa đều tệ hơn.
- Keyframe pan: chưa hỗ trợ (pan tĩnh theo clip — tính năng mới, không phải sửa lỗi; giữ như 217).
- Preview capture trực tiếp (A/B bằng trình duyệt thật) vẫn mở như 217.
- **F-218-P1-1 (W1): P1 tự báo vi phạm — parent phán số lượng vi phạm nhẹ + T4/T10 phán attempt1/attempt2 yên #86 có tính không. Sửa quy trình kiểm gate cho mọi luồng từ 219: kiểm đủ 3 đường marker + đọc lại windows.md tươi trước mỗi lần chạy nặng.**
- **(q) đợt 218: parent-217 = 227; T10-217 = 225; điều phối-217 = 226; T10-218 trước 228 → sau 229; điều phối-218 = 230; parent-218 trước 230 → sau 231** (theo chuỗi (q)-217 bản parent: T10-sau + 1 = điều phối = parent-trước; parent-sau = parent-trước + 1).

## Verdict

**CHẤP NHẬN CÓ ĐIỀU KIỆN.** Solo 27/27 render + dry-run 31/31 (mở rộng thật — 4 case render mới + 4 assert dry-run mới, gồm solo giữ ramp keyframe trên video track, B solo + pan +1, C solo + A muted, A+B solo + A clip volume); gap 2,73 dB không đổi (float == float với 217); nợ đuôi 8/24 đo lại y hệt 217 + thí nghiệm E7 mới cho cơ chế PHÂN BIỆT RÕ: mất H3 chủ yếu là lệch pha theo thời gian (biên độ hạt −4,24 dB vs kết-hợp 100 ms −17,22 dB; gradient theo độ dài cửa sổ −4,2 → −12,0 → −17,2 dB), E7b cho thấy hồi phục single-stage không tập trung một nửa (7/8 + 8/8), E7c ghi trung thực là kết quả null — giữ nợ sang 219 với chẩn đoán tinh chỉnh thay vì sửa mò; không đổi code ship; tsc 0 lỗi, vite build PASS, mirror 427/6/0. **ĐIỀU KIỆN DUY NHẤT: parent phán W1 (F-218-P1-1) — P1 tự báo 3 lần chạy nặng + 2 lần ghi file trong cửa W1a/W1b do kiểm gate sai đường marker; số đo của P1 không bị ảnh hưởng (tính toán offline xác định, bit-identical/float==float), nhưng T4/T10 cần phán attempt1/attempt2 yên #86 có tính không.**
