# PHASE9 — Đợt 219 — P1: Audio Mixer phía RENDER (solo tiếp + nợ đuôi 8/24 PSOLA: thí nghiệm E8a pha trực tiếp + E8b tầng 1 riêng)

- **Luồng:** P1 — Editing Core / Audio Mixer, phía render (đợt thứ 29 theo hướng mới, lệnh user 15:03 25/11).
- **Verdict đề xuất: CHẤP NHẬN.** Solo render thật **31/31 PASS** (27 hồi quy 218 khớp từng số + 4 mới) + dry-run **35/35** (11/11 của 213 + 4/4 × 6 đợt 214–219); gap voicefx **2,73 dB KHÔNG ĐỔI** (float == float với 218, 0 field diff trên 243 khung × 2 đường × 12 trường); **thí nghiệm E8b (CHÍNH) ĐỊNH VỊ ĐƯỢC NƠI MẤT H3: TẦNG 2** — tầng 1 riêng giữ dH3 med **+11,60 dB** (chỉ 6/243 khung < −10; 6/8 khung đuôi dư hồi phục sau tầng 1 riêng), tầng 2 lấy đi của đuôi dư **−12,14 dB** (trung vị) trong khi rest chỉ −0,07 dB; **thí nghiệm E8a (CHÍNH) đo PHA H3 TRỰC TIẾP: xáo pha có thật nhưng KHÔNG phân biệt đuôi dư với rest** (Pearson R3 vs dH3 ≈ 0; khung #176 giữ pha hoàn hảo R3=0,97 mà vẫn mất −11,12 dB) — xem §3. **KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG kẹp depth, KHÔNG tắt notch**; nợ đuôi GIỮ sang 220 với chẩn đoán mới (xem §3.5). **GHI NHẬN CHO T10/PARENT XÁC NHẬN: (i) windows.md của T4-219 TRỐNG lúc P1 chốt (09:17Z) — không có cửa W1 nào mở trong lúc P1 làm việc, P1 tự báo 0 vi phạm; (ii) reboot ~09:13:45Z xảy ra SAU khi mọi phép đo xong, file trên đĩa đã kiểm lại còn nguyên.**
- **Boot đo:** **#160** (`btime 1796027231` = 08:27:11Z 30/11; boot_id `59b34880-d89a-4611-9c20-ac5851a73295`; kiểm lúc mở đợt 08:45Z và trước mỗi bước đo — vẫn #160 tới lần kiểm cuối 09:12Z). **REBOOT ~09:13:45Z SAU KHI ĐO XONG** (xem §6 đính chính): boot mới btime `1796030025` = 09:13:45Z, boot_id `c40214ca-b37a-4ff1-a82c-7b526b843ea4`, uptime 198,62 s lúc kiểm 09:17:03Z (khớp btime trong 1 s); **#160 sống 08:27:11Z → 09:13:45Z ≈ 2.794 s**; số thứ tự boot mới thuộc T01-219 (P1 không tự đánh số). Mọi phép đo của P1 đều chạy trên #160; LIMITS/.done/paths viết + kiểm sau reboot.
- **NGUỒN QUYẾT:** aggregate-218 `docs/PHASE9_ROUND218_LIMITS.md` — **74.792 B, md5 `0828a1a3`** (bản PARENT viết trực tiếp, kiểm lúc mở đợt 08:45Z: KHÔNG ĐỔI — đúng bản brief dặn, không phải bản T10-218b 59.777 B / 15df5f81). **Đợt 218 KHÔNG phải điền sẵn VÀ CŨNG KHÔNG PHẢI đợt sạch; tổng điền sẵn GIỮ 25; đợt sạch GIỮ 17; parent-218 = lần thứ 231 liên tiếp đếm khớp T10.** Quyết liên quan P1: **(d1)/(r)-218 nợ đuôi 8/24 PSOLA GIỮ sang 219 — hướng kiểm: đo pha H3 TRỰC TIẾP theo từng hạt (unwrapped phase / inter-grain phase coherence) + đo coherent dH3 sau stage 1 ĐƠN ĐỘC (xác định stage nào xáo pha)**; **(r) P1-219 solo + nợ đuôi theo (d1)**. P1 KHÔNG viết §14.2, KHÔNG mạo nhận parent, không chạm aggregate/GAP/MEMORY.md/AGENTS.md/build-loop-log, không khôi phục gì.
- **CỜ GHI NHẬN (không phán tác giả):** (r)-218 ghi "đợt 219 ... trên boot #159" — ĐÃ LỖI THỜI lúc mở đợt: đợt này mở lượt cron **15:35 +07 30/11, run 232, trên boot #160** (sau reboot 08:27:11Z giết #159; brief điều phối + btime tự kiểm đều ghi như vậy). P1 chỉ ghi cờ, không tự phán tác giả.
- **KIỂM VAI TRÒ:** brief khớp vai trò P1 (solo render + nợ đuôi 8/24 — §14.2 (d1)/(r)-218, bản parent); không có dấu hiệu hoán đổi ID.

## 0. Phạm vi

- Nhiệm vụ theo brief: (1) solo render tiếp — đo thật render + dry-run (hồi quy 27/27 + dry-run 31/31 đợt 218 làm nền, mở rộng thêm 4 case mới); (2) nợ đuôi 8/24 PSOLA — thí nghiệm E8a đo PHA H3 trực tiếp theo từng hạt (chính) + E8b đo coherent dH3 sau stage 1 ĐƠN ĐỘC (chính), KHÔNG sửa code ship, KHÔNG kẹp depth, KHÔNG đổi split, KHÔNG tắt notch; (3) gap voicefx 2,73 dB — kiểm lại (phải float==float với 218); (4) tsc 0, vite build PASS, mirror; (5) kiểm gate W1 đủ 3 đường + cờ DECODE-MEASURING tươi trước mọi lần ghi/chạy nặng + đối chiếu với quét mtime (bài học F-218-P1-1 + luật (o2)-218).
- Code ship render **KHÔNG ĐỔI** đợt này (`render.js`/`validate.js`/`audiomix.js`/`psola.ts`/`psolaWorkletSource.ts` md5 y hệt 218 — xem §5). Việc mới là đo + test mở rộng + thí nghiệm E8a/E8b chẩn đoán đuôi dư. Solo đã SHIP từ 213, không còn nợ solo.

## 1. Solo render tiếp — đo thật 31/31 render

- **Phương pháp:** y hệt 218 (`solo219.mjs`, render thật qua `render.js`, video đen 320×240 4 s + track audio chồng nhau, đo Goertzel bằng `measure219.py`). 27 case hồi quy 218 + 4 case MỚI (xem bảng). Ngưỡng như 218: hiện diện ≥ −35 dB, vắng mặt ≤ −60 dB (AAC leakage), null = kênh câm tuyệt đối.
- **Media:** dùng lại media 218 (`tone-stereo.wav`, `tone880.wav`, `tone1760.wav`, `vid-audio.mp4`, `black.mp4` — copy sang `hidden_files/round219-p1/media/`, không stage). Check `vid-audio.mp4`: RMS L=−27,10 / R=−27,11 (khớp 218: −27,10/−27,11).
- **Hồi quy 27/27: mọi số KHỚP 218 từng số** (đối chiếu bằng python trên `solo219-results.json` vs `solo218-results.json`: 27/27 measure == nhau, 0 diff — xem §5). Bảng dưới chỉ ghi 4 case MỚI + các case hồi quy tiêu biểu đã khớp.

| spec | ý nghĩa | đo Goertzel (dB) | verdict |
|---|---|---|---|
| s-base → s-soloAB-vol (27 case hồi quy 218) | như 218 | khớp 218 từng số (python ==, 0 diff) | ✓ PASS ×27 |
| **s-soloA-panvol (MỚI)** | A solo + pan −1 + clip volume 0,5 | 440L −30,1; 660R câm; B −129,1/−135,6; RMS L −33,14 | ✓ PASS — chỉ L 440 ở −30,1 (= −24,1 pan −1 trừ 6,02; khớp dự đoán từng 0,01 dB) |
| **s-soloB-kfvol (MỚI)** | B solo + clip volume keyframes 1→0,25 | 880L −29,5 / 1320R −29,4; A −105,1/−105,7; RMS −30,59/−30,60; cửa sổ L −27,9/−29,8/−32,4/−36,1 (ramp 8,2 dB) | ✓ PASS — solo giữ ramp keyframe trên track B (gương s-soloA-kfvol) |
| **s-soloAB-pan (MỚI)** | A solo + B solo + B pan +1 | 440L −30,1 / 660R −30,1; 880L câm / 1320R −30,1; C −135,8/−127,9 | ✓ PASS — A giữ cả hai cánh, B chỉ R |
| **s-soloC-pan (MỚI)** | C solo + pan −1 | 1760L −24,1; 2200R câm; A −132,1; B −126,1 | ✓ PASS — chỉ L 1760 (gương s-soloB-pan, đổi track/cánh) |

- **Tổng: render thật 31/31 PASS** (`solo219-results.json`), lần chạy đầu đã 31/31 (không lỗi script đợt này).

## 2. Dry-run mở rộng — 4/4 mới + 31/31 hồi quy

- **File mới:** `server/render/src/test_audiomix_solo_219.js` (4 assert — bổ sung cho `test_audiomix_solo_213.js` + `214` + `215` + `216` + `217` + `218`, chạy lại nguyên vẹn, không sửa).

| case | ý nghĩa | kết quả |
|---|---|---|
| U | A solo + pan −1 + clip volume 0,5 → chỉ A | ✅ PASS — inputs=1, count volume=0.5=1, count pan−1=1 (của A), B=false |
| U2 | B solo + clip volumeKeyframes 1→0,25 → chỉ B, giữ biểu thức keyframe | ✅ PASS — inputs=1, expr keyframe (`:eval=frame` + `if(lt(t,4)`) có mặt, count vol=0.5=0, B-pan=false, count pan−1=0 (gương S-218, đổi sang track B) |
| V | A solo + B solo + A pan −1 → cả A lẫn B | ✅ PASS — inputs=2, count vol=0.5=1, count pan−1=1 (của A), B=true |
| V2 | C solo + pan −1 → chỉ C | ✅ PASS — inputs=1, count pan−1=1 (của C), count vol=0.5=0, B=false (gương S2-218, đổi track/cánh) |

- **Tổng dry-run: 35/35 PASS** (11/11 của 213 + 4/4 × 6 đợt 214–219).
- **Lưu ý marker (bài học F-216-P1-2/F-217-P1-2):** chuỗi pan −1 (`pan=stereo|c0=1*c0|c1=0*c1`) dùng chung cho A hoặc C nên test 219 ĐẾM số lần xuất hiện thay vì dùng hasC mù — U đếm ==1 (của A), V2 đếm ==1 (của C), U2 đếm ==0.

## 3. Nợ đuôi 8/24 PSOLA — THÍ NGHIỆM MỚI E8a (pha trực tiếp) + E8b (tầng 1 riêng) + TÁI HIỆN E7

### 3.1. Xác nhận lại đuôi dư trên dữ liệu 219 (tái hiện y hệt 218)

- **Số liệu gốc (frames219, y hệt 218):** coreShip dH3 < −10: **24/243** (haidang 7 / maianh 6 / quangson 11); dH3 > 10: 35/243. Pooled coreShip: dH3 med −0,64; maianh −0,35.
- **Đối chứng notch (frames219-nonotch):** tắt notch → **16/24 hồi phục**, pooled dH3 med −0,64 → **+11,86 dB** (chênh +12,50 dB); maianh −0,35 → +16,03; dH3 > 10: 35 → 142/243; H3>H1 ở đầu ra: 9 → 52/243; |errSt| med không đổi (0,146 → 0,149); H2−H1 out med −5,65 → −5,07 (không vượt bar). **8 khung VẪN < −10 khi tắt notch** — cùng 8 khung, cùng giá trị như 218 (xem bảng dưới; nonotch < −10 tổng cộng 9 khung — khung thứ 9 không thuộc tail ship, không tính vào nợ).
- **8 khung đuôi dư (ship < −10 VÀ nonotch < −10, y hệt 218):**

| # | clip | t (s) | f0in (Hz) | h3in (dB) | ship dH3 | nonotch dH3 | stage1 dH3 (E8b) |
|---|---|---|---|---|---|---|---|
| 10 | haidang | 1,80 | 189,9 | +9,51 | −15,15 | −10,48 | +9,43 |
| 24 | haidang | 2,50 | 161,7 | +5,98 | −14,03 | −12,68 | −7,26 |
| 37 | haidang | 4,45 | 212,0 | +8,24 | −19,29 | −14,49 | −20,48 |
| 176 | quangson | 0,95 | 142,8 | +0,84 | −11,12 | −10,98 | +4,34 |
| 177 | quangson | 1,00 | 142,4 | +6,57 | −19,45 | −19,42 | +0,04 |
| 213 | quangson | 4,35 | 138,8 | +6,74 | −11,44 | −12,01 | −3,05 |
| 218 | quangson | 6,00 | 159,6 | +0,96 | −24,96 | −15,32 | −11,89 |
| 239 | quangson | 9,55 | 128,6 | +6,98 | −24,90 | −25,33 | −4,95 |

- f0in đuôi dư: **128,6–212,0 Hz** (med 159,6 Hz, so với rest med 184,5 Hz); **8/8 có h3in > 0 dB** (6/8 có h3in > +5 dB).

### 3.2. Thí nghiệm E8b (CHÍNH) — coherent dH3 sau TẦNG 1 riêng: TẦNG 2 LÀ NƠI MẤT H3

- **Phương pháp (`render219stage1.mjs` + `frames219-stage1.mjs`):** render y1 trung gian đúng của ship — `psolaPitchShift(x, SR, √0.5, {integerRatioMode: "none"})` (chính xác phép gọi đệ quy tầng 1 trong nhánh twostage của `psola.ts`; không notch vì notch chỉ áp trong nhánh twostage) — trên đúng 3 clip, rồi đo frames y hệt `frames219.mjs` với f0 đích f0t1 = f0in·√0.5, lag qua xcorr tâm 0 ±6 ms (lag med −0,125 ms). Chỉ đo, không sửa code ship.
- **Kết quả pooled (243 khung):** stage1 dH3 med **+11,60 dB** (haidang +11,97 / maianh +11,10 / quangson +13,69) — gần bằng nonotch hai tầng (+11,86) và TRÁI NGƯỢC hẳn ship (−0,64). dH3 < −10: chỉ **6/243** (haidang 3 / maianh 2 / quangson 1; so ship 24/243). H3>H1 ở đầu ra: 99/243 (so ship 9/243, nonotch 52/243). |errSt| med **0,119** (ship 0,146 — tầng 1 giữ cao độ tốt hơn); confOut med **0,723** (ship 0,549). H2−H1 out med −5,54 (trong bar −6).
- **6/8 khung đuôi dư HỒI PHỤC sau tầng 1 riêng** (#10 +9,43; #24 −7,26; #176 +4,34; #177 +0,04; #213 −3,05; #239 −4,95 — đều > −10). Chỉ **#37 (−20,48) và #218 (−11,89) vẫn < −10 sau tầng 1**.
- **Hiệu ứng tầng 2 (delta = nonotch − stage1, từng khung):** đuôi dư med **−12,14 dB** (min −20,38) vs còn lại med **−0,07 dB**. Tầng 2 lấy đi của đuôi dư ~12 dB trong khi gần như không động tới rest — **tầng 2 là nơi mất H3 của đuôi dư, không phải tầng 1, không phải notch** (notch chỉ cắt phần dư +12 dB mà hai tầng tạo ra, theo thiết kế).
- **Phân loại lại 8 khung theo tầng gây mất:** #10/#24/#176/#177/#213/#239 = **mất ở tầng 2** (tầng 1 giữ, tầng 2 lấy đi); **#37 = mất ở tầng 1** (tầng 1 đã −20,48; tầng 2 không lấy thêm: ship −19,29); **#218 = mất ở cả hai tầng** (tầng 1 −11,89, tầng 2 lấy thêm xuống −24,96).
- **Lưu ý:** rest cũng có khung mất nhiều ở tầng 2 (delta min −31,83) — tầng 2 không "chỉ" đánh đuôi dư; nhưng trung vị đuôi (−12,14) vs rest (−0,07) tách bạch rõ. Tầng 2 là phép PSOLA thứ hai trên tín hiệu ĐÃ dịch (f0 0,7071×) — lưới mark/tổng hợp của nó chạy trên tín hiệu trung gian, không phải giọng gốc.

### 3.3. Thí nghiệm E8a (CHÍNH) — đo PHA H3 TRỰC TIẾP theo từng hạt: xáo pha CÓ THẬT nhưng KHÔNG phân biệt đuôi dư với rest

- **Phương pháp (`phase219.mjs`):** lưới hạt y hệt grains218 (tâm cách nhau T0, cửa sổ Hann 2·T0, f0 cố định của khung); mỗi hạt đo pha phức DFT có trọng số Hann tại H3 (3·f0t) và H1 (1·f0t, đối chứng) trên 5 đường: input, ship, nonotch, worklet, stage1 (f0t/f0in: input 1; ship/nonotch/worklet 0,5; stage1 √0,5). Pha kỳ vọng tiến giữa hai hạt liên tiếp Δφ = 2π·3·(f0t/f0in) (input 6π ≡ 0; ship 3π ≡ π; stage1 3π√0,5 ≈ 6,664 rad); phần dư δ_j = wrap(φ_{j+1} − φ_j − Δφ) về [−π, π]. Mỗi khung mỗi đường: R = |mean exp(iδ)| (độ kết-hợp pha liên-hạt), Rw = R có trọng số |H3|, circStd = √(−2 ln R), totalDrift = |Σδ_j|. H1 làm đối chứng (cao độ đúng → R1 phải ≈ 1).
- **Kết quả — độ kết-hợp pha H3 R3 (trung vị, đuôi dư / còn lại):**

| đường | R3 đuôi / rest | Rw3 đuôi / rest | drift3 (rad) đuôi / rest | R1 đối chứng đuôi / rest |
|---|---|---|---|---|
| input | **0,842 / 0,612** | 0,919 / 0,759 | 3,80 / 5,24 | 0,959 / 0,933 |
| stage1 | **0,721 / 0,658** | 0,801 / 0,835 | 2,27 / 3,27 | 0,918 / 0,878 |
| nonotch | **0,639 / 0,411** | 0,750 / 0,490 | 4,00 / 4,13 | 0,805 / 0,673 |
| ship | **0,472 / 0,518** | 0,605 / 0,659 | 4,79 / 6,13 | 0,817 / 0,693 |
| worklet | **0,484 / 0,475** | 0,699 / 0,572 | 4,01 / 6,01 | 0,624 / 0,658 |

- **(a) Xáo pha CÓ THẬT — xác nhận trực tiếp giả thuyết E7.** Mọi đường ra đều có R3 thấp hơn input trên cả hai nhóm (input 0,842/0,612 → stage1 0,721/0,658 → nonotch 0,639/0,411 → ship 0,472/0,518). Thứ tự giữ pha: **input > stage1 > nonotch ≈ ship ≈ worklet** — tầng 1 giữ pha tốt nhất (drift nhỏ nhất: 2,27/3,27 rad), tầng 2 làm xấu thêm, notch làm xấu thêm ở đuôi (ship 0,472 < nonotch 0,639). H1 cũng mất kết-hợp dần qua các tầng (R1 input 0,959/0,933 → stage1 0,918/0,878 → ship 0,817/0,693) nhưng ít hơn H3.
- **(b) Pha KHÔNG phân biệt đuôi dư với rest — kết quả PHỦ ĐỊNH cho hướng "pha là nguyên nhân đuôi".** R3 đuôi ≈ R3 rest trên MỌI đường (ship 0,472 vs 0,518; stage1 0,721 vs 0,658; nonotch 0,639 vs 0,411 — đuôi thậm chí CAO hơn rest). Pearson giữa R3(ship) từng khung và dH3 khung = **−0,056**; Rw3 vs dH3 = **+0,079** — gần như bằng 0 trên 243 khung. Độ kết-hợp pha của một khung không dự đoán được khung đó mất bao nhiêu H3.
- **(c) Phản ví dụ quyết định — khung mất H3 mà pha giữ nguyên:** **#176: ship R3 = 0,97, Rw3 = 0,97, drift 2,8 rad** (gần như giữ pha hoàn hảo, ngang input 0,97) **nhưng dH3 = −11,12 dB**; nonotch R3 = 0,95, stage1 R3 = 0,97 — giữ pha qua CẢ HAI tầng mà vẫn mất. **#239: ship R3 = 0,74, Rw3 = 0,77** mà dH3 = −24,90 dB. **#213: ship R3 = 0,80** mà dH3 = −11,44 dB. Ba khung này mất H3 HOÀN TOÀN bằng biên độ, không có đóng góp pha. Ngược lại #10/#24/#37/#218 có R3 ship thấp (0,39/0,38/0,20/0,34) — pha xáo trộn có đóng góp ở ĐÓ. Cơ chế là HỖN HỢP, không thuần pha.
- **(d) dH3 không-kết-hợp (phương pháp trung vị hạt, phase219) — đối chứng chéo E7:** stage1 đuôi −0,25 / rest +13,96; ship −4,62 / +10,98; nonotch −4,32 / +16,28; worklet −10,15 / +9,55. Cùng hướng với E7 (phương pháp trung bình tuyến tính, §3.4): tầng 1 gần như giữ biên độ H3 ở đuôi (−0,25 dB), tầng 2 + notch lấy đi thêm ~−4 dB ở thang hạt.
- **Giới hạn của phép đo:** (i) ngay cả input cũng chỉ R3 med 0,612 ở rest — H3 giọng thật vốn đã dao động pha giữa các hạt (f0 dịch trong khung, H3 yếu ở nhiều hạt làm nhiễu ước lượng pha); R3 là thước tương đối input→output, không phải tuyệt đối; (ii) bước kỳ vọng dùng f0 cố định của khung — f0 dịch trong khung làm δ trôi đều, một phần drift là do đó (nhưng cùng ảnh hưởng input và output nên so sánh giữa các đường vẫn hợp lệ); (iii) cửa sổ hạt 2·T0 là xấp xỉ chẩn đoán như E7, dùng NHẤT QUÁN cho cả 5 đường.

### 3.4. Tái hiện E7 trên dữ liệu 219 — y hệt 218 (WAV bit-identical nên kỳ vọng như vậy, chạy lại để xác nhận)

- **Phương pháp:** `grains219.mjs` y hệt grains218 (243 khung, 3 đường ship/nonotch/worklet).
- **(a)** Spread h3in từng hạt: đuôi med 26,08 dB vs rest 23,45 dB; hạt yếu (h3in < 0): đuôi med 6,0 vs rest 17,0; hạt yếu nhất: đuôi med −12,84 vs rest −28,62; hạt mạnh nhất: đuôi med +11,92 vs rest −3,55 — y hệt 218. **Không có hạt yếu ẩn.**
- **(b)** Số hạt mất nặng (dH3 < −10) đường ship: đuôi med 2,5 vs rest 0,0; dH3 hạt trung vị: đuôi −1,22 vs rest +11,34; spread dH3: đuôi med 27,00 vs rest 30,32 — y hệt 218. **Phần mất không tập trung vài hạt.**
- **(c)** Pearson h3in hạt vs dH3 hạt: đuôi (ship) **r = −0,776** (n=123); rest (ship) **r = −0,773** (n=4.309); đuôi (nonotch) **r = −0,901** — y hệt 218. **Luật hồi-quy-về-trung-bình ở thang hạt đứng vững.**
- **(d)** dH3 không-kết-hợp (trung bình tuyến tính độ lớn hạt, phương pháp E7) vs kết-hợp (khung 100 ms), trung vị:

| nhóm / đường | dH3 không-kết-hợp (hạt) | dH3 kết-hợp (khung 100 ms) | phần do lệch pha |
|---|---|---|---|
| đuôi dư / ship | **−4,24 dB** | **−17,22 dB** | **~−13 dB** |
| đuôi dư / nonotch | −3,31 dB | −13,59 dB | ~−10 dB |
| đuôi dư / worklet | −6,17 dB | −15,21 dB | ~−9 dB |
| còn lại / ship | +9,29 dB | −0,24 dB | ~−9,5 dB |
| còn lại / nonotch | +14,15 dB | +12,21 dB | ~−2 dB |
| còn lại / worklet | +7,59 dB | +0,66 dB | ~−7 dB |

  Y hệt 218 từng số (tính lại từ `grains219.json` bằng đúng phương pháp E7). Chi tiết 8 khung đuôi (ship, gap dH3 kết-hợp − không-kết-hợp): #10 −10,84; #24 −11,67; #37 −14,78; #176 −6,95; #177 −13,66; #213 −6,21; #218 −23,07; #239 −22,29 (trung vị −12,7 dB). Lưu ý: gap này tính trên dH3 (đã trừ đầu vào); bảng (d) của 218 tính gap trên H3mH1 đầu ra thuần — hai cách cho cùng kết luận, số khác nhau đôi chút do đầu vào cũng có gap nhỏ (−0,55 dB trung vị).

### 3.5. Kết luận nợ đuôi — GIỮ sang 220 với chẩn đoán MỚI, KHÔNG sửa code

- **24/243 = 16 khung do notch H3 (CÓ CHỦ Ý — giữ nguyên, xem 214) + 8 khung đuôi dư do two-stage PSOLA (3,3% số khung).**
- **Chín thí nghiệm đến nay:** (E1-215) không phải artefact đo; (E4-215) không phải do f0 thấp; (E2-215) single-stage không phải lối thoát (lock 238/243 — NHƯNG E7b cho thấy single-stage giữ H3 cả biên độ lẫn pha, chỉ lock mới là vấn đề); (E3-215) đổi split không phải lối thoát (lock 52/243 và 174/243); (E5-216) không phải do f0 glide / biến thiên phổ GIỮA các khung; (E6-217) biến thiên H3 TRONG khung chỉ tương quan yếu; (E7-218) mất H3 chủ yếu là lệch pha theo thời gian trong đầu ra two-stage (biên độ hạt chỉ −4,24 dB; kết-hợp 100 ms −17,22 dB); **(E8a-219) XÁO PHA ĐO TRỰC TIẾP ĐƯỢC và có thật (R3 ra < R3 vào mọi đường; tầng 1 giữ pha tốt nhất) NHƯNG không phân biệt đuôi/rest (Pearson ≈ 0; #176/#239/#213 mất H3 mà pha giữ nguyên) — pha là hiệu ứng toàn cục của two-stage, không phải nguyên nhân riêng của đuôi**; **(E8b-219) TẦNG 2 LÀ NƠI MẤT H3 (tầng 1 riêng +11,60 dB, 6/8 đuôi hồi phục; tầng 2 lấy đi của đuôi −12,14 dB vs rest −0,07 dB; #37 mất ở tầng 1, #218 mất ở cả hai)**.
- **Chẩn đoán tinh chỉnh cho 220:** đuôi dư = khung H3 đầu vào mạnh (8/8 h3in > 0 dB) mà (a) tầng 2 PSOLA kéo biên độ H3 về chữ ký riêng theo luật hồi quy r ≈ −0,77 (hạt mạnh mất, hạt yếu được) — hiệu ứng chính, phân biệt đuôi/rest; (b) cả hai tầng xáo pha H3 theo thời gian (hiệu ứng toàn cục, ~−9–13 dB ở thang 100 ms, không phân biệt đuôi/rest); (c) notch cắt phần dư +12 dB mà hai tầng tạo ra (theo thiết kế, giữ nguyên). Cao độ vẫn đúng (|errSt| med 0,038 ở đuôi). **Hướng kiểm 220 (đề xuất): (i) đo dH3 + R3 theo từng NỬA tầng 2 — tầng 2 xáo pha/biên độ NGAY TỪ ĐẦU hay TÍCH LŨY dần trong tầng 2 (chia tầng 2 thành hai nửa thời gian qua cửa sổ 50 ms như E7b, nhưng trên đường nonotch thay vì single-stage); (ii) kiểm giả thuyết "lưới mark tầng 2": so sánh vị trí mark phân tích tầng 2 với chu kỳ thật của y1 — mark lệch có thể là nguồn gốc cả hai hiệu ứng. KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG tắt notch, KHÔNG kẹp depth** — mọi hướng sửa đã thử bằng đo đều tệ hơn (median vọt +11,86 dB nếu tắt notch; cao độ sai hàng chục khung nếu đổi split/single-stage).
- Cả hai đường vẫn DƯỚI bar 3 (dH3 med maianh −0,35 / pooled −0,64 core; worklet 2,38 / 0,20) → **KHÔNG xử lý, không ép bằng nhau**.
- Worklet tail 45/243 (y hệt 218) ghi nhận làm bối cảnh, không phải nợ của P1 (đường preview — P4).

## 4. Gap voicefx — KHÔNG ĐỔI (float == float với 218)

- Đo lại bằng đúng script 218 đổi tag 219 (`render219core.mjs` / `render219worklet.mjs` / `frames219.mjs`, 243 khung y hệt): coreShip219 dH3 med maianh **−0,35** / pooled **−0,64**; worklet219 maianh **2,38** / pooled **0,20**; gap maianh **2,729249441224084** / pooled **0,8432726227599896** — **float == float với đợt 218** (xcheck219.py: gap == True cả hai; **0 field diff** trên 243 khung × 2 đường × 12 trường; pooled/byClip == False chỉ vì chuỗi tag đổi tên 218→219, như đợt 218).
- WAV bit-identical: ship219 = ship205 cả 3 clip (md5 `15461234…` / `9caa2306…` / `240efb77…`); worklet219 = ship204 cả 3 clip (`cb320fed…` / `4383dfca…` / `f4fdaa6f…`). `psola.ts` md5 `0f04ed9d`, `psolaWorkletSource.ts` `c31e0b52` (không đổi — không ai sửa voicefx đợt này).
- WAV đối chứng không-notch (chỉ đo, không ship): haidang `dafbbe8b…`, maianh `54a188de…`, quangson `f4f1d674…` (y hệt 218 — đối chứng xác định).
- WAV tầng 1 riêng (chỉ đo, không ship — mới đợt này): haidang `5b299bf6…`, maianh `3edf29e7…`, quangson `70edf961…`.
- Cả hai đường vẫn DƯỚI bar 3 → **KHÔNG xử lý, không ép bằng nhau** (đúng quyết (d1)-210/211/212/213/214/215/216/217/218).
- `frames219.json` + `frames219-nonotch.json` + `frames219-stage1.json` + `grains219.json` + `phase219.json` + `tail219.py` (nằm trong `hidden_files/round219-p1/`, không stage — file đo, không phải file repo).

## 5. Hồi quy volume/pan/keyframes + test / build

- `measure219.mjs` (21 spec): **mọi số khớp đợt 218 trong 0,00 dB** — python đối chiếu `measure219-results.json` == `measure218-results.json`: **True, 21/21 key** (solo không làm đổi mix khi không có solo nào bật; filtergraph y hệt cũ).

| spec | đo 219 (dBFS L/R) | đợt 218 | verdict |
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
- `test_audiomix_solo_218.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_219.js` (mới): **4/4 PASS** (lần đầu 4/4, không lỗi assert).
- `test_audiomix_pan_212.js` (hồi quy): **28/28 PASS**.
- `test_ducking.js` (hồi quy chain audio): **15/15 PASS**.
- `node server/render/src/audiomix.js` self-test: PASS (đủ 8 dòng như đợt 218; `audiomix.js` không đổi, md5 `77141c00`).
- `npx tsc --noEmit` (chạy trong `apps/web`, đúng cách đợt 212–218): **0 lỗi**.
- `npx vite build` (apps/web): **PASS 9,76 s** → bundle `index-B1Jbdgz2.js` (md5 `15532c1a` — Y HỆT 214/215/216/217/218; P1 không chạm `apps/web/src/*`).
- `check-video-spec-mirror.mjs` (`packages/video-spec/scripts/`): **427 pass, 6 known, 0 fail** (video-spec không đổi đợt này).
- **ĐÍNH CHÍNH SO VỚI 218 (không phải do P1):** chạy `npx tsc --noEmit --project apps/web/tsconfig.json` TỪ GỐC repo đợt 218 báo 1 lỗi `TS6133: 'lastWindowPhaseValue'` ở `apps/web/src/lib/reverseAudioWiring.ts:317` — đợt này chạy lại cho **0 lỗi** (cả hai cách). File vẫn chứa `lastWindowPhaseValue` (dòng 327 khai báo; nay ĐƯỢC DÙNG ở dòng 424 và 523) — một luồng khác (chủ file, P3/J) đã sửa trong đợt 219; P1 không chạm file `.ts` nào. Ghi nhận để T10 khỏi trích lại lỗi cũ.
- Code md5 lúc đo: `render.js 2664d822`, `validate.js 766cec1f`, `audiomix.js 77141c00` (cả ba = 218, không đổi), `psola.ts 0f04ed9d` (= 218), `psolaWorkletSource.ts c31e0b52` (= 218), `test_audiomix_pan_212.js b161617f` (= 218), `test_audiomix_solo_213.js 4968797f` (= 218), `test_audiomix_solo_214.js 0cf7501d` (= 218), `test_audiomix_solo_215.js a44dee7b` (= 218), `test_audiomix_solo_216.js bce1e01f` (= 218), `test_audiomix_solo_217.js 6d06721a` (= 218), `test_audiomix_solo_218.js bf2548f2` (= 218), `test_audiomix_solo_219.js 16c767e9` (mới).

## 6. Kỷ luật cửa sổ yên W1 + cờ DECODE-MEASURING + reboot — 0 VI PHẠM (tự báo)

- **W1: 0 vi phạm.** P1 kiểm gate đủ **CẢ BA đường marker** (`~/workspace/repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round219-t4/W1-ACTIVE`) + cờ `hidden_files/DECODE-MEASURING` **TRONG CÙNG lệnh trước mọi lần ghi/chạy nặng** (bài học F-218-P1-1 + luật (o2)-218 — đã sửa đúng lỗi đợt 218). Đường marker thứ ba xác minh từ `round219-t4/run-attempt-219.sh` dòng 24/43 (`W=.../round219-t4`, `W1-ACTIVE` tạo trong `$W`).
- **Cửa W1 đợt 219 (theo `round219-t4/windows.md`, đọc lúc chốt LIMITS 09:17Z): KHÔNG CÓ CỬA NÀO** — file chỉ có tiêu đề ("yên #87, boot #160"), chưa ghi cửa nào. T4-219 chưa mở cửa nào trong lúc P1 làm việc (08:45–09:17Z).
- **Hoãn theo luật DECODE-MEASURING (o2)-218 — bằng chứng luật hoạt động:** cờ `DECODE-MEASURING` xuất hiện 09:01Z (P3 đo decode) đúng lúc P1 chuẩn bị chạy grains219 + phase219 — gate chain đứt ngay, P1 **HOÃN toàn bộ việc nặng, không chạy gì nặng trong lúc cờ có** (chỉ làm phân tích python chỉ-đọc nhẹ trên JSON đã có, ~0,1 s CPU). Cờ gỡ lúc 09:07:48Z (kiểm lại: vắng); P1 chạy tiếp grains219 09:07:56Z + phase219 09:08:14Z sau khi kiểm gate sạch lại. Thời gian hoãn ~6 phút, không ảnh hưởng hạn cờ (hạn cờ ~11:00Z).
- **Nhật ký kiểm gate (giờ UTC 30/11, đủ 3 đường + DECODE — SẠCH trừ 1 lần hoãn đúng luật):** 08:45 (mở đợt + setup) — VẮNG; 08:52:19 (solo219) — VẮNG; 08:53:22 (dry-run) — VẮNG; 08:54:30 (render219 core/worklet/nonotch) — VẮNG; 08:54:55 (viết render219stage1) — VẮNG; 08:55:24 (đọc windows.md) — VẮNG; 08:56:24 (frames219) — VẮNG; 08:57:59 (stage1 render + frames-stage1) — VẮNG; ~09:01 (grains219 + phase219 — **CỜ DECODE CÓ → HOÃN**, không chạy); 09:05:46 (kiểm lại — cờ vẫn có, tiếp tục hoãn); 09:07:48 (kiểm lại — cờ đã gỡ, VẮNG); 09:07:56 (grains219) — VẮNG; 09:08:14 (phase219) — VẮNG; 09:10:26 (measure219) — VẮNG; 09:11:06 (tsc + vite build) — VẮNG; 09:12:04 (mirror + md5) — VẮNG; 09:14:57+ (kiểm sau reboot — VẮNG, windows.md vẫn trống).
- **Đối chiếu mtime (bài học E3 + (p1)-218):** mọi file P1 viết (solo219-results.json 08:52, test 219 08:5x, ab219 WAV 08:54–08:58, frames219*.json 08:56–08:58, grains219/phase219 09:07–09:08, measure219 09:10, LIMITS sau reboot) đều rơi ngoài mọi cửa W1 — vì **không có cửa nào mở** trong cả đợt làm việc của P1. Không có gì để đối chiếu ngược; T10 đối chiếu lại với windows.md lúc đóng (nếu T4 mở cửa muộn sau 09:17Z thì P1 đã xong việc nặng từ 09:12Z, chỉ còn viết LIMITS/.done/paths — T10 phán).
- **Lưu ý nhỏ (không phải vi phạm):** `phase219-stdout.txt` bị cắt ở dòng 101 (do lệnh chạy dùng `| head -100` — head đóng pipe sớm, tee ngừng ghi; file JSON `phase219.json` vẫn đầy đủ 64.502 dòng vì ghi ở cuối script). Toàn bộ số E8a trong LIMITS này tính lại từ `phase219.json` bằng python (đối chiếu độc lập), không dùng stdout cắt.
- Không nhận "THÔNG BÁO KHẨN TỪ PARENT" trực tiếp nào trong đợt này.
- **ĐÍNH CHÍNH BOOT (ghi lúc viết LIMITS, 09:17Z): reboot ~09:13:45Z, SAU khi mọi phép đo của P1 đã xong** (lần đo nặng cuối: vite build kết thúc ~09:11:48Z trong lệnh bắt đầu 09:11:06Z; lần kiểm nhẹ cuối trước reboot: mirror + md5 09:12:04Z; lần chạy tsc-từ-gốc 28 s kết thúc ~09:12:33Z — kết quả 0 lỗi là thuộc tính code, không phụ thuộc reboot). Boot mới btime `1796030025` = 09:13:45Z (`/proc/stat btime` — chuẩn theo F-218-T4-14; `/proc/1` mtime 09:14:02Z chạy sau btime 17 s, KHÔNG dùng làm btime), boot_id `c40214ca-b37a-4ff1-a82c-7b526b843ea4`, uptime 198,62 s lúc 09:17:03Z (khớp btime trong 1 s). Mọi số đo trong LIMITS này đều đo trên **#160**; reboot không ảnh hưởng số đo (file trên đĩa đã kiểm lại sau reboot: md5 12 WAV ab219 y hệt trước reboot, 7 JSON đo đọc lại được). T4/T01 ghi sự kiện reboot này (P1 chỉ ghi lại làm bối cảnh).

## 7. File đổi (stage)

- `docs/PHASE9_ROUND219_P1_LIMITS.md` — file này.
- `server/render/src/test_audiomix_solo_219.js` — test dry-run mới (4 assert: U/U2/V/V2).
- Tổng batch P1: **2 entry / 2 đường dẫn / 2 file mới + 0 file sửa.** Không binary. Script đo + WAV đo + WAV đối chứng + WAV tầng 1 nằm trong `hidden_files/round219-p1/` (không stage): `scratch/{measure219.py, measure219.mjs, solo219.mjs, render219core.mjs, render219worklet.mjs, render219core-nonotch.mjs, render219stage1.mjs, frames219.mjs, frames219nonotch.mjs, frames219-stage1.mjs, xcheck219.py, tail219.py, tail219-nonotch.py, grains219.mjs, phase219.mjs}`, `measure219-results.json`, `solo219-results.json`, `frames219.json`, `frames219-nonotch.json`, `frames219-stage1.json`, `grains219.json`, `grains219-stdout.txt`, `phase219.json`, `phase219-stdout.txt` (bị cắt ở dòng 101 — xem §6, JSON đầy đủ), `ab219/*.wav` (12 file: ship/worklet/nonotch/stage1 × 3 clip), `media/*`, `out/*.mp4|*.wav`. (`halves219-ss.mjs`, `f0jitter219.mjs`, `glide219.py` chỉ là bản copy đổi tag từ 218, KHÔNG chạy lại đợt này — WAV bit-identical nên E7b/E7c/E5 không cần chạy lại; E7 chạy lại đã đủ.)

## 8. Nợ / theo dõi / giao parent

- **Solo render ĐÃ XONG từ 213, 214–219 đo tiếp + mở rộng xong** (31/31 render, 35/35 dry-run) — không còn nợ solo. Mute thắng solo-OR cả hai chiều + track-volume ≡ clip-volume cả audio lẫn video track + solo giữ ramp keyframe cả audio lẫn video track lẫn track B (s-soloA-kfvol-217, s-soloV-kfvol-218, s-soloB-kfvol-219) + solo + pan + clip volume cùng lúc (s-soloA-panvol-219: 440L −30,1 đúng dự đoán) + solo hai track + pan trên một track (s-soloAB-pan-219).
- **Gap voicefx 2,73 dB GIỮ NGUYÊN** (float == float với 218); cả hai đường dưới bar 3.
- **Nợ đuôi 8/24 GIỮ sang 220 với chẩn đoán MỚI (§3.5):** 16/24 do notch H3 có chủ ý (by design — không sửa); 8/24 đuôi dư do two-stage PSOLA, nay định vị được: **tầng 2 là nơi mất** (tầng 1 riêng +11,60 dB; tầng 2 lấy đi của đuôi −12,14 dB vs rest −0,07 dB) + **xáo pha là hiệu ứng toàn cục, không phân biệt đuôi/rest** (Pearson ≈ 0; #176 mất H3 mà pha giữ nguyên). Hướng kiểm 220: (i) dH3 + R3 theo từng nửa tầng 2 trên đường nonotch (mất tích lũy dần hay ngay từ đầu tầng 2); (ii) vị trí mark phân tích tầng 2 so với chu kỳ thật của y1. **KHÔNG kẹp depth** — đã chứng minh mọi hướng sửa đều tệ hơn.
- Keyframe pan: chưa hỗ trợ (pan tĩnh theo clip — tính năng mới, không phải sửa lỗi; giữ như 218).
- Preview capture trực tiếp (A/B bằng trình duyệt thật) vẫn mở như 218.
- **W1: P1 tự báo 0 vi phạm** (không có cửa nào mở trong lúc làm việc; 1 lần hoãn đúng luật DECODE-MEASURING 09:01–09:07Z). T10 xác nhận lại với windows.md lúc đóng + phán về reboot 09:13:45Z sau khi đo xong.
- **Reboot sau khi đo xong:** boot mới btime 1796030025 = 09:13:45Z, boot_id `c40214ca…` — số thứ tự thuộc T01-219; #160 sống 2.794 s (08:27:11Z → 09:13:45Z).
- **(q) đợt 219: parent-218 = 231; T10-218 = 229; điều phối-218 = 230; T10-219 trước 230 → sau 231; điều phối-219 = 232; parent-219 trước 232 → sau 233** (theo chuỗi (q)-218 bản parent: T10-sau + 1 = điều phối = parent-trước; parent-sau = parent-trước + 1).

## Verdict

**CHẤP NHẬN.** Solo 31/31 render + dry-run 35/35 (mở rộng thật — 4 case render mới + 4 assert dry-run mới, gồm A solo + pan −1 + clip volume, B solo + ramp keyframe, A+B solo + B pan, C solo + pan −1 — đều đúng dự đoán từng 0,1 dB); gap 2,73 dB không đổi (float == float với 218); nợ đuôi 8/24 đo lại y hệt 218 + hai thí nghiệm mới E8a/E8b cho kết luận PHÂN BIỆT RÕ: **tầng 2 là nơi mất H3** (tầng 1 riêng +11,60 dB, 6/8 đuôi hồi phục; tầng 2 lấy đi của đuôi −12,14 dB vs rest −0,07 dB) và **xáo pha có thật nhưng không phải nguyên nhân riêng của đuôi** (Pearson ≈ 0; #176 giữ pha hoàn hảo mà vẫn mất −11,12 dB) — giữ nợ sang 220 với chẩn đoán tinh chỉnh thay vì sửa mò; không đổi code ship; tsc 0 lỗi (cả hai cách chạy — lỗi TS6133 đã biết từ 218 đã được luồng khác sửa), vite build PASS, mirror 427/6/0. **GHI NHẬN CHO T10/PARENT XÁC NHẬN: W1 0 vi phạm (windows.md trống lúc chốt; 1 lần hoãn đúng luật DECODE-MEASURING) + reboot 09:13:45Z sau khi đo xong, file đã kiểm lại còn nguyên.**
