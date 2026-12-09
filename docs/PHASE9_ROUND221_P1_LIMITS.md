# PHASE9 — Đợt 221 — P1: Audio Mixer phía RENDER (solo tiếp + nợ đuôi 8/24 PSOLA: thí nghiệm E10 phân rã delta tầng 2 theo hạt)

- **Luồng:** P1 — Editing Core / Audio Mixer, phía render (đợt thứ 31 theo hướng mới, lệnh user 15:03 25/11).
- **Verdict đề xuất: CHẤP NHẬN.** Solo render thật **39/39 PASS** (35 hồi quy 220 khớp từng số + 4 mới) + dry-run **43/43** (11/11 của 213 + 4/4 × 8 đợt 214–221); gap voicefx **2,73 dB KHÔNG ĐỔI** (float == float với 220, 0 field diff trên 243 khung × 4 đường × 12 trường); **thí nghiệm E10 (CHÍNH): luật hồi quy TỒN TẠI ở thang tầng-2-riêng nhưng YẾU HƠN và KHÔNG ĐẶC THÙ tầng 2 — XÁC NHẬN MỘT PHẦN giả thuyết (a)-220** (r(hIn, delta2) đuôi −0,455 / pooled −0,415, slope < 0 mọi nhóm; tầng 1 riêng đã hồi quy mạnh hơn, r = −0,83 đuôi; delta2 biên độ thang hạt chỉ ~−2,4 dB trong ~−12,1 dB mất thang khung — phần còn lại là xáo pha liên-hạt; pha từng hạt φrel không điều tiết delta2, |r| ≤ 0,06) — xem §3. **KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG tắt notch**; nợ đuôi GIỮ sang 222 với chẩn đoán mới (xem §3.5). **F-221-P1-1 (MỚI, tự báo): P1 chạy tsc + vite build TRONG W1b** (gate 9a/9b nhìn thấy marker CÓ mà lệnh vẫn chạy nối tiếp — cùng lỗi cấu trúc như F-220-P4-1) — xem §6, chờ T10 phán; kết quả tsc/vite vẫn đứng (xác định, bundle byte-identical). **GHI NHẬN CHO T10/PARENT XÁC NHẬN: (i) boot đo là #164, KHÔNG phải #163** — (p)-220 ghi đợt 221 mở trên #163 (đúng lúc mở 14:35:51Z) nhưng #163 chết ~15:11:30Z, TRƯỚC khi P1 chạy việc nặng; mọi phép đo của P1 đều trên #164 (xem §6); **(ii) 1 lần hoãn đúng luật DECODE-MEASURING 15:26–15:32Z + 1 lần hoãn ghi 16:04–16:09Z** (chờ cờ gỡ mới viết LIMITS); **(iii) (q) của P1-220 SAI** (dùng số lượt cron — xem §8).
- **Boot đo:** **#164** (`btime 1796051490` = 15:11:30Z 30/11; boot_id `372a7f0b-96a2-44f1-9f19-7dfe789e7b8d`; kiểm lúc 15:34Z và trước mỗi bước đo — vẫn #164 tới lần kiểm cuối 16:09Z; uptime 22 phút lúc 15:34Z). **#163 chết ~15:11:30Z** (sống 7.202 s, 13:11:28Z → 15:11:30Z — khớp T4-221 windows.md). **Không reboot nào trong lúc P1 làm việc nặng** (15:21–15:54Z đều trên #164; lần reboot duy nhất của đợt rơi vào lúc P1 đang setup nhẹ 15:08–15:15Z — file trên đĩa không ảnh hưởng, nội dung đã kiểm lại bằng các lần chạy sau).
- **NGUỒN QUYẾT:** aggregate-220 `docs/PHASE9_ROUND220_LIMITS.md` — **40.370 B, md5 `82e10b4b83ce67520082c4e96dee68c3`** (bản PARENT viết trực tiếp, kiểm lúc mở đợt 15:00Z: KHỚP — đúng bản brief dặn). Quyết liên quan P1: **(d)/(r)-220 nợ đuôi 8/24 PSOLA GIỮ sang 221 — hướng kiểm: E10 phân rã delta tầng 2 theo từng HẠT** (đo dH3(stage2) ở thang hạt, tương quan với h3in của hạt và độ kết-hợp pha của hạt). P1 KHÔNG viết §14.2, KHÔNG mạo nhận parent, không chạm aggregate/GAP/MEMORY.md/AGENTS.md/build-loop-log, không khôi phục gì.
- **CỜ GHI NHẬN (không phán tác giả):** (p)-220 ghi "đợt 221 ... trên boot #163" — ĐÃ LỖI THỜI lúc P1 đo: đợt này mở lượt cron **21:35 +07 30/11, run 234**, trên #163 lúc mở (14:35:51Z), nhưng #163 chết 15:11:30Z; T4-221 (windows.md 15:20Z) + P1 tự kiểm độc lập (15:34Z) đều xác nhận #164 là boot hiện tại. P1 chỉ ghi cờ, không tự phán tác giả.
- **KIỂM VAI TRÒ:** brief khớp vai trò P1 (solo render + nợ đuôi 8/24 + E10 — §14.2 (d)/(r)-220, bản parent); không có dấu hiệu hoán đổi ID.

## 0. Phạm vi

- Nhiệm vụ theo brief: (1) solo render tiếp — đo thật render + dry-run (hồi quy 35/35 + dry-run 39/39 đợt 220 làm nền, mở rộng thêm 4 case mới); (2) nợ đuôi 8/24 PSOLA — thí nghiệm **E10 phân rã delta tầng 2 theo từng HẠT** (chính), KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG tắt notch; (3) gap voicefx 2,73 dB — kiểm lại (phải float==float với 220); (4) tsc 0, vite build PASS, mirror; (5) kiểm gate DECODE-MEASURING trước việc nặng (chỉ chạy khi cờ vắng 2 lần kiểm liên tiếp — bài học F-220-P4-1) + kiểm gate W1 đủ đường trước mọi lần ghi/chạy nặng; việc nặng xong TRƯỚC khi cửa W1 mở; ghi nhẹ CHỈ khi kiểm gate tươi trong cùng lệnh exec (bài học F-220-P1-1).
- Code ship render **KHÔNG ĐỔI** đợt này (`render.js`/`validate.js`/`audiomix.js`/`psola.ts`/`psolaWorkletSource.ts` md5 y hệt 220 — xem §5). File repo duy nhất P1 thêm là **test dry-run mới** `server/render/src/test_audiomix_solo_221.js` (4 assert). Solo đã SHIP từ 213, không còn nợ solo.

## 1. Solo render tiếp — đo thật 39/39 render

- **Phương pháp:** y hệt 220 (`solo221.mjs`, render thật qua `render.js`, video đen 320×240 4 s + track audio chồng nhau, đo Goertzel bằng `measure221.py`). 35 case hồi quy 220 + 4 case MỚI (xem bảng). Ngưỡng như 220: hiện diện ≥ −35 dB, vắng mặt ≤ −60 dB (AAC leakage), null = kênh câm tuyệt đối.
- **Media:** dùng lại media 220 (`tone-stereo.wav`, `tone880.wav`, `tone1760.wav`, `vid-audio.mp4`, `black.mp4` — copy sang `hidden_files/round221-p1/media/`, không stage). Check `vid-audio.mp4`: RMS L=−27,10 / R=−27,11 (khớp 220: −27,10/−27,11).
- **Hồi quy 35/35: mọi số KHỚP 220 từng số** (đối chiếu bằng python trên `solo221-results.json` vs `solo220-results.json`: 35/35 key chung == nhau, 0 diff — xem §5). Bảng dưới chỉ ghi 4 case MỚI (đều PASS ngay lần chạy đầu, không đính chính ngưỡng).

| spec | ý nghĩa | đo Goertzel (dB) | verdict |
|---|---|---|---|
| s-base → s-soloC-panvol (35 case hồi quy 220) | như 220 | khớp 220 từng số (python ==, 0 diff) | ✓ PASS ×35 |
| **s-soloB-panvol (MỚI)** | B solo + pan +1 + clip volume 0,5 | 1320R −30,1; 880L câm; A −126,4; RMS R −33,12 | ✓ PASS — chỉ R 1320 (gương s-soloA-panvol, đổi track/cánh) |
| **s-soloAB-panvolB (MỚI)** | A solo + B solo + B pan +1 + B clip volume 0,5 | A 440L −30,1 / 660R −30,1; B 1320R −36,1; 880L câm; C −133,8/−130,3; RMS −33,14/−32,15 | ✓ PASS — B −36,1 = −24,1 (pan +1) − 6,02 (vol) − 6,02 (amix 2 input), đúng mô hình từng 0,1 dB (gương s-soloAB-panvol, đổi A↔B) |
| **s-soloV-panvol (MỚI)** | Video solo + pan −1 + clip volume 0,5 | 440L −30,1; 660R câm; B −122,5; RMS L −33,13 | ✓ PASS — video inherit qua chung buildAudioChain: pan + clip volume cùng có tác dụng (gương s-soloA-panvol trên video track) |
| **s-soloC-trackVol (MỚI)** | C solo + TRACK volume 0,5 | 1760L −30,1 / 2200R −30,1; A −120,6/−124,7; B −128,6/−123,5; RMS −33,13/−33,16 | ✓ PASS — track volume ≡ clip volume trên track C (gương s-solo3-trackVol, đổi sang track C) |

- **Tổng: render thật 39/39 PASS** (`solo221-results.json`).

## 2. Dry-run mở rộng — 4/4 mới + 39/39 hồi quy

- **File mới:** `server/render/src/test_audiomix_solo_221.js` (4 assert — bổ sung cho `test_audiomix_solo_213.js` + `214` + `215` + `216` + `217` + `218` + `219` + `220`, chạy lại nguyên vẹn, không sửa).

| case | ý nghĩa | kết quả |
|---|---|---|
| W | B solo + pan +1 + clip volume 0.5 → chỉ B, giữ pan + vol | ✅ PASS — inputs=1, count vol=0.5=1 (của B), count pan+1=1 (của B), count pan−1=0 (gương X2-220, đổi sang track B) |
| W2 | A solo + B solo + B pan +1 + B clip volume 0.5 → cả A lẫn B | ✅ PASS — inputs=2, count vol=0.5=2 (A mặc định 0.5 + B 0.5), count pan+1=1 (của B), count pan−1=0 (gương W2-220, đổi A↔B) |
| X | Video solo + pan −1 + clip volume 0.5 → chỉ video | ✅ PASS — inputs=1, count pan−1=1 (của video track), count vol=0.5=1 (clip volume video), B=false (gương X-220, thêm clip volume cho video) |
| X2 | C solo + TRACK volume 0.5 → chỉ C | ✅ PASS — inputs=1, count vol=0.5=1 (track volume của C), count pan+1=0, count pan−1=0 (clip C thường không pan; A/B bị mask) |

- **Tổng dry-run: 43/43 PASS** (11/11 của 213 + 4/4 × 8 đợt 214–221).
- **Lưu ý marker (bài học F-216-P1-2/F-217-P1-2):** chuỗi pan +1 dùng chung cho B hoặc C nên test 221 ĐẾM số lần xuất hiện thay vì dùng hasB mù — W/W2 đếm ==1 (của B); chuỗi pan −1 dùng chung cho A/C/video nên X đếm ==1.

## 3. Nợ đuôi 8/24 PSOLA — THÍ NGHIỆM MỚI E10 (phân rã delta tầng 2 theo từng HẠT) + TÁI HIỆN E8b/E9a/E9b

### 3.1. Xác nhận lại đuôi dư trên dữ liệu 221 (tái hiện y hệt 220)

- **Số liệu gốc (frames221, y hệt 220):** coreShip dH3 < −10: **24/243**; dH3 > 10: 35/243. Pooled coreShip: dH3 med −0,64; maianh −0,35.
- **Đối chứng notch (frames221-nonotch):** tắt notch → **16/24 hồi phục**, pooled dH3 med −0,64 → **+11,86 dB**; dH3 > 10: 35 → 142/243; H3>H1 ở đầu ra: 9 → 52/243. **8 khung VẪN < −10 khi tắt notch** — cùng 8 khung, cùng giá trị như 220 (xem bảng §3.1 220: #10/#24/#37 haidang, #176/#177/#213/#218/#239 quangson).
- **Tái hiện E8b trên dữ liệu 221 (WAV bit-identical — đối chiếu JSON + frames221-stage1):** stage1 dH3 med pooled **+11,60 dB**; dH3 < −10: **6/243**; delta tầng 2 (nonotch − stage1) đuôi dư med **−12,14 dB** vs rest **−0,07 dB** — y hệt 220 từng số. Phân loại 6/8 mất ở tầng 2, #37 mất ở tầng 1, #218 mất ở cả hai tầng — GIỮ NGUYÊN.
- E9a/E9b không chạy lại (WAV bit-identical; halves220/marks220 đã đủ): mất tập trung nửa đầu khung; lưới mark tầng 2 đã bị bác.

### 3.2. Thí nghiệm E10 (CHÍNH) — delta tầng 2 theo từng HẠT: LUẬT HỒI QUY TỒN TẠI NHƯNG YẾU HƠN VÀ KHÔNG ĐẶC THÙ TẦNG 2

- **Phương pháp (`e10-221.mjs`):** lưới hạt y hệt grains/phase (tâm cách nhau T0, cửa sổ Hann 2·T0, f0 cố định của khung); mỗi hạt đo trên 3 đường: input, nonotch (two-stage tắt notch), stage1 (tầng 1 riêng): hIn = H3mH1(input); dN = H3mH1(nonotch) − hIn; dS1 = H3mH1(stage1) − hIn; **delta2 = dN − dS1** (delta tầng-2-riêng, thang hạt). Pha từng hạt (mới — phase220 chỉ đo R3 thang khung): **φrel = wrap(φ3 − 3·φ1)** trong cùng một hạt — bất biến với dịch thời gian, đo quan hệ pha hài H3-vs-H1 của chính hạt đó, không phụ thuộc lag; Δφrel_out = wrap(φrel_out − φrel_in); cộng thêm δ_j liên-hạt kiểu phase220 (phần dư tiến pha H3, gán cho hạt j). Tổng **4.432 hạt** (đuôi 123 / còn lại 4.309). Tiêu chí kết luận ghi TRƯỚC khi chạy (xem đầu file e10-221.mjs): XÁC NHẬN nếu r(hIn,delta2) đuôi ≤ −0,5 VÀ pooled ≤ −0,4 VÀ slope < 0 VÀ rest cùng dấu VÀ mọi tương quan pha |r| ≤ 0,3; BỊ BÁC nếu |r| pooled < 0,2 hoặc slope ≥ 0; còn lại CHƯA ĐỦ / BỊ NHIỄU.
- **(0) Sanity — thang hạt vs thang khung:** Pearson(delta2 thang khung, delta2 hạt-trung-vị/khung) r = **0,628** (n=243); med |chênh| **4,76 dB**. Chênh này KHÔNG phải lỗi đo: dH3 thang khung là **kết-hợp** (nhạy pha — cộng hưởng 100 ms), còn delta2 hạt-trung-vị là **không-kết-hợp** (chỉ biên độ từng hạt). Khoảng chênh giữa hai thang ĐO CHÍNH là phần mất do xáo pha — xem (0').
- **(0') Delta2 từng khung: đuôi vs còn lại (trung vị hạt trong khung):** đuôi med **−3,13 dB** (8 khung: −6,77…+3,19) vs còn lại med **+1,38 dB**; số hạt mất tầng-2 (delta2 < −10)/khung: đuôi med 1,50 vs còn lại 1,00 — gần như không phân biệt. **Đối chiếu E8b thang khung: delta tầng 2 đuôi med −12,14 dB vs rest −0,07 dB.** Delta2 biên độ thang hạt (đuôi med −2,37 dB trên 123 hạt) chỉ bằng ~1/5 mất thang khung — **phần lớn mất tầng 2 ở thang khung KHÔNG nằm ở biên độ từng hạt mà ở sự kết-hợp pha giữa các hạt** (nhất quán E7: ship không-kết-hợp −4,24 dB vs kết-hợp −17,22 dB).
- **(1) LUẬT HỒI QUY Ở THANG TẦNG-2-RIÊNG — Pearson(hIn hạt, delta2 hạt):**

| nhóm | n hạt | r | slope (dB/dB) | intercept (dB) |
|---|---|---|---|---|
| đuôi dư | 123 | **−0,455** | −0,247 | −2,37 |
| còn lại | 4.309 | **−0,407** | −0,318 | −2,38 |
| pooled | 4.432 | **−0,415** | −0,316 | −2,35 |

- **(1') Đối chứng — luật hồi quy có sẵn ở tầng 1 / toàn bộ nonotch?:** r(hIn, dN nonotch) = **−0,901** đuôi / −0,852 còn lại / **−0,858** pooled; r(hIn, dS1 stage1) = **−0,830** đuôi / −0,650 còn lại / **−0,663** pooled. **Luật hồi quy ĐÃ CÓ MẠNH ở tầng 1 riêng** (đuôi −0,83) và ở toàn bộ đường nonotch (−0,90 đuôi) — mạnh hơn hẳn delta2-riêng (−0,46 đuôi). Tầng 2 chỉ kéo thêm một phần, cùng hướng, yếu hơn.
- **(1'') Delta2 theo khoảng hIn (binned medians, pooled):** [−40,−20): +6,88 (n=1.603); [−20,−10): +0,88 (n=1.321); [−10,0): −1,24 (n=918); [0,5): −2,52 (n=207); [5,10): −2,00 (n=165); [10,40): −5,52 (n=55). **Đơn điệu giảm** theo hIn (chỉ gợn nhẹ ở [5,10): −2,00 so với −2,52 ở [0,5)) — luật hồi quy thấy được bằng mắt thường trên bins, không chỉ qua r. Trong đuôi dư cùng mẫu: +6,69 / +3,11 / −3,58 / −4,91 / −3,16 / −5,19.
- **(2) PHA CÓ ĐIỀU TIẾT DELTA2 KHÔNG? Pearson(|xoay pha|, delta2):** r(|Δφrel nonotch|, delta2) = **0,003** đuôi / −0,059 còn lại / −0,062 pooled; r(cos ΔφrelN, delta2) = 0,011 / 0,054 / 0,058; r(|Δφrel stage1|, delta2) = −0,062 / −0,036 / −0,041. **Pha từng hạt (φrel) KHÔNG điều tiết delta2** (|r| ≤ 0,06 mọi nhóm). r(|δ3 nonotch|, delta2) = −0,341 đuôi / −0,192 còn lại / −0,201 pooled (yếu); r(|δ3 stage1|, delta2) = +0,141 / +0,299 / +0,298 (yếu, DẤU NGƯỢC với nonotch) — dấu lộn xộn giữa hai tầng, không phải cơ chế nhất quán.
- **(2') |Xoay pha| trung vị (rad):** |Δφrel| nonotch med từng khung: đuôi 1,89 vs còn lại 1,53; stage1: đuôi 2,15 vs còn lại 1,63. Đuôi xoay pha nhiều hơn một chút nhưng chồng lấn lớn (đuôi trải 1,18–2,75 rad; còn lại 0,26–2,70) — không phân biệt được.
- **(3) PHẦN DƯ SAU KHI TRỪ LUẬT HỒI QUY — pha có giải thích phần dư?:** r(|ΔφrelN|, phần-dư-delta2) = −0,055 đuôi / −0,047 pooled; r(|δ3N|, phần-dư) = −0,154 / −0,116. **Sau khi trừ luật hồi quy, pha giải thích ≤ ~2,5% phương sai phần dư** — không phải cơ chế chính.
- **(4) PHÂN PHỐI delta2 từng hạt:** đuôi med −2,37 (p10 −9,86 / p90 +6,79; min −25,16 / max +14,54); còn lại med +2,13 (p10 −8,25 / p90 +15,95); tỉ lệ hạt delta2 < −10 dB: đuôi **12/123 (9,8%)** vs còn lại **316/4.309 (7,3%)** — gần như không phân biệt (khác E7 ở thang dS-ship, nơi hạt mất tập trung rõ ở đuôi).
- **Chi tiết 8 khung đuôi (dFrameDelta2 thang khung vs delta2Med thang hạt):** #10 −19,91 vs −1,33 (mất khung gần như toàn do pha); #24 −5,42 vs −0,06; #37 +5,99 vs +3,19 (tầng 2 TRẢ LẠI — khung mất ở tầng 1, nhất quán E8b); #176 −15,32 vs −6,77 (biên độ đóng góp nhiều nhất); #177 −19,46 vs −4,07; #213 −8,96 vs −6,00; #218 −3,43 vs −2,19; #239 −20,38 vs −5,62. **Không khung nào có delta2 hạt-trung-vị < −7 dB** — mất thang khung luôn lớn hơn mất biên độ thang hạt từ ~2× tới ~15×.
- **Mẫu đối chứng (4 khung rest h3in khung > 0):** #1 dFrameDelta2 −16,39 vs delta2Med −0,46; #2 −2,33 vs −5,25; #25 −3,64 vs −3,75; #26 +5,46 vs −5,54 — khung rest cũng có frame-delta2 âm mạnh mà hạt-trung-vị gần 0 (pha!), và có khung hạt-trung-vị âm mà frame-delta2 dương (#26) — hai thang đo hai thứ khác nhau, đúng như thiết kế E10.

### 3.3. Kết luận E10 — XÁC NHẬN MỘT PHẦN giả thuyết (a)-220, KHÔNG kết luận vội

- Đối chiếu tiêu chí ghi trước: r đuôi **−0,455** (ngưỡng ≤ −0,5: THIẾU 0,045 — với n=123, SE(r) ≈ 0,09 nên −0,455 không khác −0,5 có ý nghĩa thống kê, nhưng ngưỡng đặt trước vẫn không đạt); r pooled **−0,415** (ngưỡng ≤ −0,4: ĐẠT); slope < 0 mọi nhóm ✓; rest cùng dấu ✓; tương quan pha: φrel |r| ≤ 0,06 ✓ NHƯNG |δ3 nonotch| đuôi = **−0,341** (vượt ngưỡng 0,3) — tiêu chí "mọi tương quan pha |r| ≤ 0,3" KHÔNG đạt trọn vẹn. **Kết luận: XÁC NHẬN MỘT PHẦN, không phải xác nhận trọn vẹn.**
- **Ba điểm mới E10 mang lại (đều có số):**
  1. **Luật hồi quy tồn tại ở thang tầng-2-riêng** (r −0,41…−0,46, slope −0,25…−0,32 dB/dB, intercept ≈ −2,4 dB, bins đơn điệu giảm) — cùng hướng với E7 (r ≈ −0,77 ở thang hạt toàn đường ship) nhưng **yếu hơn hẳn**. E7 đo dS (ship, cả hai tầng + notch); E10 tách riêng tầng 2 nên con số nhỏ hơn là đúng bản chất, không phải mâu thuẫn.
  2. **Luật hồi quy KHÔNG đặc thù tầng 2 — tầng 1 riêng đã hồi quy mạnh hơn** (r(hIn,dS1) = −0,83 đuôi vs r(hIn,delta2) = −0,46 đuôi). Chẩn đoán (a)-220 phải sửa: **mỗi tầng PSOLA kéo H3 về chữ ký riêng của nó**; tầng 2 kéo thêm cùng hướng, yếu hơn. Không còn "tầng 2 là nơi duy nhất hồi quy".
  3. **Delta2 biên độ thang hạt chỉ giải thích ~1/5 mất thang khung** (đuôi: hạt med −2,37 dB vs khung med −12,14 dB). Phần còn lại (~−10 dB) là **xáo pha liên-hạt ở thang 100 ms do tầng 2** — đã biết từ E7/E8a, nay định lượng RIÊNG cho delta tầng 2. Pha TỪNG HẠT (φrel) không điều tiết delta2 (|r| ≤ 0,06; phần dư ≤ 0,16) — cơ chế pha nằm ở thang liên-hạt, không phải trong-hạt.
- **Caveat (ghi rõ, không giấu):** n đuôi chỉ 123 hạt / 8 khung — r đuôi có SE ~0,09; |δ3| tương quan yếu và dấu lộn xộn giữa tầng 1 (+0,30) và nonotch (−0,20) có thể là artefact couplage đo (hạt H3 yếu → pha nhiễu + dS1 nhiễu), không dùng để kết luận cơ chế; thước δ3 gán cho hạt j là phần dư của BƯỚC từ j (không phải thuộc tính riêng của hạt j) — chỉ φrel mới là thuộc tính trong-hạt thật sự, và φrel cho kết quả sạch ≈ 0.

### 3.4. Kết luận nợ đuôi — GIỮ sang 222 với chẩn đoán MỚI, KHÔNG sửa code

- **24/243 = 16 khung do notch H3 (CÓ CHỦ Ý — giữ nguyên, xem 214) + 8 khung đuôi dư do two-stage PSOLA (3,3% số khung).**
- **Mười hai thí nghiệm đến nay:** (E1-215) không phải artefact đo; (E4-215) không phải do f0 thấp; (E2-215) single-stage không phải lối thoát (lock 238/243 — NHƯNG E7b cho thấy single-stage giữ H3 cả biên độ lẫn pha, chỉ lock mới là vấn đề); (E3-215) đổi split không phải lối thoát (lock 52/243 và 174/243); (E5-216) không phải do f0 glide / biến thiên phổ GIỮA các khung; (E6-217) biến thiên H3 TRONG khung chỉ tương quan yếu; (E7-218) mất H3 chủ yếu là lệch pha theo thời gian trong đầu ra two-stage (biên độ hạt chỉ −4,24 dB; kết-hợp 100 ms −17,22 dB); **(E8a-219) xáo pha có thật nhưng không phân biệt đuôi/rest (Pearson ≈ 0; #176 mất H3 mà pha giữ nguyên)**; **(E8b-219) TẦNG 2 LÀ NƠI MẤT H3 (tầng 1 riêng +11,60 dB; tầng 2 lấy đi của đuôi −12,14 dB vs rest −0,07 dB)**; **(E9a-220) mất KHÔNG tích lũy trong tầng 2 — tập trung nửa đầu khung (dNN1 −14,39 vs dNN2 −5,58; Δ +9,51 dB) và không xấu dần xuyên clip (r ≈ 0)**; **(E9b-220) LƯỚI MARK TẦNG 2 KHÔNG PHẢI NGUYÊN NHÂN (lưới đúng ở 6/8 đuôi; lỗi lưới phổ biến ở rest; mọi tương quan ≈ 0; snap không chạm biên)**; **(E10-221) LUẬT HỒI QUY TỒN TẠI Ở THANG TẦNG-2-RIÊNG NHƯNG YẾU HƠN VÀ KHÔNG ĐẶC THÙ TẦNG 2 (r −0,41…−0,46, slope −0,25…−0,32; tầng 1 riêng r −0,83 đuôi; delta2 biên độ thang hạt chỉ ~−2,4 dB trong ~−12,1 dB mất thang khung; pha từng hạt φrel không điều tiết delta2, |r| ≤ 0,06)**.
- **Chẩn đoán tinh chỉnh cho 222:** đuôi dư = khung H3 đầu vào mạnh (8/8 h3in > 0 dB) mà (a) **mỗi tầng PSOLA kéo biên độ H3 về chữ ký riêng** theo luật hồi quy (tầng 1: r ≈ −0,83 đuôi ở thang hạt; tầng 2 kéo thêm: r ≈ −0,46, slope ≈ −0,25…−0,32, intercept ≈ −2,4 dB) — hiệu ứng chính về BIÊN ĐỘ, phân biệt đuôi/rest, nhưng chỉ giải thích ~1/5 mất thang khung; (b) **tầng 2 xáo pha H3 liên-hạt ở thang 100 ms** (~−10 dB còn lại của mất thang khung; pha trong-hạt φrel không liên quan — cơ chế nằm ở thang liên-hạt); (c) notch cắt phần dư +12 dB theo thiết kế; (d) lưới mark tầng 2 LOẠI KHỎI danh sách nghi phạm (E9b). Cao độ vẫn đúng (|errSt| med pooled 0,146; đuôi đo được ≤ 0,004 st). **Hướng kiểm 222 (đề xuất): (E11) phân rã delta2 thang khung thành phần BIÊN ĐỘ + phần PHA theo từng khung — hồi quy đa biến dFrameDelta2 theo (delta2 hạt-trung-vị, R3 stage1, R3 nonotch) trên 243 khung, xem mỗi thành phần giải thích bao nhiêu phương sai; đồng thời ước lượng chữ ký H3 riêng theo từng clip (hồi quy delta2 theo hIn riêng từng clip).** KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG tắt notch, KHÔNG kẹp depth — mọi hướng sửa đã thử bằng đo đều tệ hơn.
- Cả hai đường vẫn DƯỚI bar 3 (dH3 med maianh −0,35 / pooled −0,64 core; worklet 2,38 / 0,20) → **KHÔNG xử lý, không ép bằng nhau**.
- Worklet tail 45/243 (y hệt 220) ghi nhận làm bối cảnh, không phải nợ của P1 (đường preview — P4).

## 4. Gap voicefx — KHÔNG ĐỔI (float == float với 220)

- Đo lại bằng đúng script 220 đổi tag 221 (`render221core.mjs` / `render221worklet.mjs` / `frames221.mjs`, 243 khung y hệt): coreShip221 dH3 med maianh **−0,35** / pooled **−0,64**; worklet221 maianh **2,38** / pooled **0,20**; gap maianh **2,729249441224084** / pooled **0,8432726227599896** — **float == float với đợt 220** (xcheck trực tiếp 221 vs 220: gap == True cả hai; **0 field diff** trên 243 khung × 4 đường × 12 trường — ship + worklet + nonotch + stage1).
- **Đính chính xcheck (ghi rõ, không giấu):** `xcheck221.py` in `pooled == : False` / `byClip == : False` — KHÔNG phải sai số đo: hai dict chỉ khác chuỗi `tag` do đổi tên key theo tag đợt (`"POOLED coreShip221"` vs `"POOLED coreShip220"`); đối chiếu theo key ánh xạ (`coreShip221↔coreShip220`, `worklet221↔worklet220`, `coreNoNotch221↔coreNoNotch220`, `stage1-221↔stage1-220`) thì **mọi trường số bằng nhau từng số** (errMed 0,1457803217108313, dH3med −0,6421540683056506, v.v. — xem log kiểm). Lần sau xcheck phải so theo key ánh xạ, không so dict thô.
- WAV bit-identical: ship221 = ship205 cả 3 clip (md5 `15461234…` / `9caa2306…` / `240efb77…`); worklet221 = ship204 cả 3 clip (`cb320fed…` / `4383dfca…` / `f4fdaa6f…`). `psola.ts` md5 `0f04ed9d`, `psolaWorkletSource.ts` `c31e0b52` (không đổi — không ai sửa voicefx đợt này).
- WAV đối chứng không-notch (chỉ đo, không ship): haidang `dafbbe8b…`, maianh `54a188de…`, quangson `f4f1d674…` (y hệt 220 — đối chứng xác định).
- WAV tầng 1 riêng (chỉ đo, không ship): haidang `5b299bf6…`, maianh `3edf29e7…`, quangson `70edf961…` (y hệt 220).
- Cả hai đường vẫn DƯỚI bar 3 → **KHÔNG xử lý, không ép bằng nhau** (đúng quyết (d1)-210/211/212/213/214/215/216/217/218/219/220).
- `frames221.json` + `frames221-nonotch.json` + `frames221-stage1.json` + `e10-221.json` (nằm trong `hidden_files/round221-p1/`, không stage — file đo, không phải file repo).

## 5. Hồi quy volume/pan/keyframes + test / build

- `measure221.mjs` (21 spec): **mọi số khớp đợt 220 trong 0,00 dB** — python đối chiếu `measure221-results.json` == `measure220-results.json`: **True, 21/21 key** (solo không làm đổi mix khi không có solo nào bật; filtergraph y hệt cũ).

| spec | đo 221 (dBFS L/R) | đợt 220 | verdict |
|---|---|---|---|
| s0 | −27,11 / −27,13 | −27,11 / −27,13 | ✓ y hệt |
| s1 (clip vol 0,5) | −33,13 / −33,15 | −33,13 / −33,15 | ✓ −6,02 dB |
| s2 (trackVol 0,5) | −33,13 / −33,15 | −33,13 / −33,15 | ✓ −6,02 dB |
| s3 (keyframes 1→0,25) | cửa sổ −27,9 / −29,9 / −32,4 / −36,1 | y hệt | ✓ khớp ramp |
| p−1 | L −27,11 / R câm | y hệt | ✓ |
| p+1 | L câm / R −27,12 | y hệt | ✓ |
| p−05 | −27,82 / −35,48 (LR −7,66) | y hệt | ✓ |
| p+05 | −35,48 / −27,78 (LR +7,70) | y hệt | ✓ |
| m0 (mono pan 0) | −22,13 / −22,13 | y hệt | ✓ upmix −3,01 |
| m−05 (mono pan −0,5) | −22,83 / −30,46 (LR −7,63) | y hệt | ✓ ≤0,04 |
| m+1 (mono pan +1) | L câm / R −22,14 | y hệt | ✓ ≤0,03 |

- `test_audiomix_solo_213.js` (hồi quy): **11/11 PASS**.
- `test_audiomix_solo_214.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_215.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_216.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_217.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_218.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_219.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_220.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_221.js` (mới): **4/4 PASS** (lần đầu 4/4, không lỗi assert).
- `test_audiomix_pan_212.js` (hồi quy): **28/28 PASS**.
- `test_ducking.js` (hồi quy chain audio): **15/15 PASS**.
- `node server/render/src/audiomix.js` self-test: PASS (đủ 8 dòng như đợt 220; `audiomix.js` không đổi, md5 `77141c00`).
- `npx tsc --noEmit` (chạy trong `apps/web`, đúng cách đợt 212–221): **0 lỗi** (NHƯNG chạy trong W1b — xem F-221-P1-1, §6).
- `npx vite build` (apps/web): **PASS 19,82 s** → bundle `index-B1Jbdgz2.js` (md5 `15532c1a` — Y HỆT 214/215/216/217/218/219/220; P1 không chạm `apps/web/src/*`) (NHƯNG chạy trong W1b — xem F-221-P1-1, §6).
- `check-video-spec-mirror.mjs` (`packages/video-spec/scripts/`): **427 pass, 6 known, 0 fail** (video-spec không đổi đợt này).
- Code md5 lúc đo: `render.js 2664d822`, `validate.js 766cec1f`, `audiomix.js 77141c00` (cả ba = 220, không đổi), `psola.ts 0f04ed9d` (= 220), `psolaWorkletSource.ts c31e0b52` (= 220), `test_audiomix_pan_212.js b161617f` (= 220), `test_audiomix_solo_213.js 4968797f` (= 220), `test_audiomix_solo_214.js 0cf7501d` (= 220), `test_audiomix_solo_215.js a44dee7b` (= 220), `test_audiomix_solo_216.js bce1e01f` (= 220), `test_audiomix_solo_217.js 6d06721a` (= 220), `test_audiomix_solo_218.js bf2548f2` (= 220), `test_audiomix_solo_219.js 16c767e9` (= 220), `test_audiomix_solo_220.js 8d1e2a2f` (= 220), `test_audiomix_solo_221.js 216b0759` (mới), `test_ducking.js 7f80d0b4`, `audio-probe-219.mjs 9817ed25` (= 220, đã sửa ở 220, P1 không chạm đợt này), `audio-probe-220.mjs 5dd1ecf1` (của P3-220, P1 không chạm).

## 6. Kỷ luật cửa sổ yên W1 + cờ DECODE-MEASURING + boot — 1 VI PHẠM NẶNG (tự báo F-221-P1-1)

- **Cửa W1 đợt 221 (theo `round221-t4/windows.md`, boot #164): W1a 15:37:05–15:41:06Z; W1b 15:52:18–15:56:03Z; W1c 15:56:33–16:00:19Z.** Ngân sách T4 3/3 đã dùng hết lúc P1 viết LIMITS — không còn cửa nào mở được nữa.
- **F-221-P1-1 — VI PHẠM (tự báo, chờ T10 phán): P1 chạy tsc + vite build TRONG W1b.** Diễn biến: gate 9a 15:53:18Z và 9b 15:53:23Z đều nhìn thấy marker `round221-t4/W1-ACTIVE` CÓ (W1b mở 15:52:18Z) — nhưng lệnh exec đã nối gate-check với tsc/vite vô điều kiện nên việc nặng vẫn chạy (~15:53:23–~15:54:50Z: tsc ~60 s + vite 19,82 s, tải CPU cao) HOÀN TOÀN trong W1b. Cùng lỗi cấu trúc như **F-220-P4-1** (kiểm gate, thấy cờ, vẫn chạy — lệnh không dừng). P1 nhận lỗi: từ nay gate-check và việc nặng phải tách lệnh — kiểm gate trước, CHỈ chạy khi cả hai lần kiểm đều VẮNG, không nối chung một lệnh. **Hậu quả:** kết quả tsc/vite vẫn đứng (xác định — tsc 0 lỗi, bundle byte-identical `15532c1a` với 7 đợt trước) nên P1 KHÔNG chạy lại (chạy lại chỉ thêm tải, số không đổi được); thiệt hại nếu có nằm ở phép đo yên attempt2 của T4 (nhiễu CPU trong cửa), không nằm ở số của P1. P1 ghi rõ để T10 phán (không tự kết luận mức độ).
- **Việc nặng KHÁC: 0 vi phạm.** Solo221 (gate 2a 15:21:35Z + 2b 15:21:40Z đều VẮNG, #164; chạy 15:21:40–~15:24:44Z); dry-run 213–221 (gate 4a 15:33:03Z + 4b 15:33:08Z VẮNG; chạy ~15:33:10–15:34:00Z — TRƯỚC W1a mở 15:37:05Z); measure221 + render 4 đường + frames ×3 (gate 6a 15:43:52Z + 6b 15:43:57Z VẮNG; chạy ~15:44–~15:46:50Z — sau W1a đóng 15:41:06Z, trước W1b mở 15:52:18Z); E10 (gate 8a 15:51:03Z + 8b 15:51:08Z VẮNG; chạy ~15:51:10–15:51:18Z — trước W1b mở 15:52:18Z ~1 phút).
- **Hoãn theo luật DECODE-MEASURING (o2)-218 — bằng chứng luật hoạt động (lần 3):** cờ `DECODE-MEASURING` (goal hidden_files) CÓ lúc kiểm 15:26:32Z (P3-221 đang đo decode) — P1 **HOÃN toàn bộ việc nặng** (chỉ làm việc nhẹ: đối chiếu python solo221 vs solo220 + đọc md5 — không render, không đo nặng) tới khi cờ gỡ (kiểm lại: vắng 15:32:00Z). **Hoãn ghi lần 2:** cờ CÓ lại lúc 16:04:43Z (P3-221 pass tiếp) đúng lúc P1 chuẩn bị viết LIMITS — P1 **HOÃN ghi**, chờ tới 16:09:39Z (kiểm: W1 vắng + DECODE vắng) mới viết. Cả hai lần hoãn đều không ảnh hưởng hạn cờ (hạn cờ ~17:00Z).
- **Ghi nhẹ: 0 lần trong W1.** MỌI lần ghi LIMITS/.done/paths đều sau khi W1c đóng (16:00:19Z) + kiểm gate tươi 16:09:39Z (W1 vắng + DECODE vắng) — không lặp lại F-220-P1-1 (ghi nhẹ trong W1a đợt 220).
- **Chỉ đọc trong W1 (không vi phạm — tiền lệ F-220-T2-7):** đọc windows.md + md5 bundle/code lúc 15:55:43Z (trong W1b) và kiểm marker lúc 15:59:34Z (trong W1c) — chỉ đọc, không ghi, không tải đo.
- Không nhận "THÔNG BÁO KHẨN TỪ PARENT" trực tiếp nào trong đợt này.
- **Boot:** #163 chết ~15:11:30Z (trước khi P1 chạy việc nặng); #164 sống từ đó (btime 1796051490 ổn định từ 15:34Z tới 16:09Z). Setup nhẹ 15:08–15:15Z đi qua reboot (solo221.mjs mtime 15:15:17Z, test file 15:16:33Z — đều sau reboot; nội dung đã kiểm bằng các lần chạy sau).

## 7. File đổi (stage)

- `docs/PHASE9_ROUND221_P1_LIMITS.md` — file này.
- `server/render/src/test_audiomix_solo_221.js` — test dry-run mới (4 assert: W/W2/X/X2).
- Tổng batch P1: **2 entry / 2 đường dẫn / 2 file mới.** Không binary. Script đo + WAV đo + WAV đối chứng + WAV tầng 1 nằm trong `hidden_files/round221-p1/` (không stage): `scratch/{measure221.py, measure221.mjs, solo221.mjs, render221core.mjs, render221worklet.mjs, render221core-nonotch.mjs, render221stage1.mjs, frames221.mjs, frames221nonotch.mjs, frames221-stage1.mjs, xcheck221.py, e10-221.mjs, grains221.mjs, phase221.mjs, halves221-nonotch.mjs, marks221.mjs}` (+ bản copy đổi tag không chạy: `f0jitter221.mjs`, `halves221-ss.mjs`, `glide221.py`, `tail221.py`, `tail221-nonotch.py`), `measure221-results.json`, `solo221-results.json`, `frames221.json`, `frames221-nonotch.json`, `frames221-stage1.json`, `e10-221.json`, `e10-221.log`, `ab221/*.wav` (12 file: ship/worklet/nonotch/stage1 × 3 clip), `media/*`, `out/*.mp4|*.wav`. (`grains221.mjs`/`phase221.mjs`/`halves221-nonotch.mjs`/`marks221.mjs` chỉ là bản copy đổi tag từ 220, KHÔNG chạy lại đợt này — WAV bit-identical nên E7/E8a/E9a/E9b không cần chạy lại; E10 chạy mới đã đủ.)

## 8. Nợ / theo dõi / giao parent

- **Solo render ĐÃ XONG từ 213, 214–221 đo tiếp + mở rộng xong** (39/39 render, 43/43 dry-run) — không còn nợ solo. Mute thắng solo-OR cả hai chiều + track-volume ≡ clip-volume cả audio lẫn video track (A-217, B-219, C-220 clip; B-220 track, V-217 track, C-221 track) + solo giữ ramp keyframe cả 3 track audio (A-217, B-220, C-220) + video track (V-kfvol-218) + solo + pan + clip volume cùng lúc cả 3 track (A-219/220, B-221, C-220) + A+B solo + pan + clip volume (A-220, B-221) + pan trên video track (s-soloV-pan-220, s-soloV-panvol-221 — video inherit qua chung buildAudioChain) + C solo + pan +1 + clip volume (s-soloC-panvol-220).
- **Gap voicefx 2,73 dB GIỮ NGUYÊN** (float == float với 220); cả hai đường dưới bar 3.
- **Nợ đuôi 8/24 GIỮ sang 222 với chẩn đoán MỚI (§3.4):** 16/24 do notch H3 có chủ ý (by design — không sửa); 8/24 đuôi dư do two-stage PSOLA, nay biết thêm: **(E10) luật hồi quy tồn tại ở thang tầng-2-riêng nhưng yếu hơn (r −0,41…−0,46) và không đặc thù tầng 2 (tầng 1 riêng r −0,83 đuôi); delta2 biên độ thang hạt chỉ ~−2,4 dB trong ~−12,1 dB mất thang khung — phần còn lại là xáo pha liên-hạt; pha từng hạt φrel không điều tiết delta2.** Hướng kiểm 222: **(E11) phân rã delta2 thang khung thành phần BIÊN ĐỘ + phần PHA theo từng khung** (hồi quy đa biến dFrameDelta2 theo delta2 hạt-trung-vị + R3 stage1/nonotch trên 243 khung) + ước lượng chữ ký H3 riêng theo từng clip. **KHÔNG kẹp depth** — đã chứng minh mọi hướng sửa đều tệ hơn.
- **F-221-P1-1: P1 tự báo 1 VI PHẠM (tsc + vite trong W1b — xem §6, chờ T10 phán).** Bài học rút ra: tách lệnh gate-check khỏi việc nặng (không nối chung một lệnh exec). Ghi nhẹ: 0 lần trong W1 (đã sửa được lỗi đợt 220). Hoãn DECODE đúng luật 2 lần (15:26–15:32Z việc nặng; 16:04–16:09Z ghi nhẹ).
- Keyframe pan: chưa hỗ trợ (pan tĩnh theo clip — tính năng mới, không phải sửa lỗi; giữ như 220).
- Preview capture trực tiếp (A/B bằng trình duyệt thật) vẫn mở như 220.
- **(q) đợt 221 (tính từ aggregate-220 BẢN PARENT, theo đính chính của parent ở §14.2-220 — KHÔNG dùng số lượt cron): parent-220 = 239; T10-221 trước 240 → sau 241; điều phối-221 = 242; parent-221 trước 242 → sau 243.** Đính chính: (q) của P1-220 ghi "T10-220 trước 233 → sau 234; điều phối-220 = 235; parent-220 trước 235 → sau 236" là SAI — lấy T10-219-after làm mốc + nhầm số lượt cron với chuỗi (q); chuỗi đúng theo parent là T10-220 236 → 237 / điều phối 238 / parent 238 → 239. P1-221 đã tính lại từ mốc parent-220 = 239.

## Verdict

**CHẤP NHẬN.** Solo 39/39 render + dry-run 43/43 (mở rộng thật — 4 case render mới + 4 assert dry-run mới, gồm B solo + pan +1 + clip volume, A+B solo + B pan +1 + clip volume, video solo + pan −1 + clip volume, C solo + track volume — đều đúng dự đoán từng 0,1 dB ngay lần chạy đầu, không đính chính ngưỡng); gap 2,73 dB không đổi (float == float với 220, 0 field diff trên 4 đường); nợ đuôi 8/24 đo lại y hệt 220 + thí nghiệm mới E10 cho kết luận PHÂN BIỆT RÕ NHƯNG CÓ GIỚI HẠN: **luật hồi quy tồn tại ở thang tầng-2-riêng (r −0,41…−0,46, slope < 0, bins đơn điệu) nhưng yếu hơn r ≈ −0,77 toàn đường và không đặc thù tầng 2 (tầng 1 riêng đã hồi quy r −0,83); delta2 biên độ thang hạt chỉ ~−2,4 dB trong ~−12,1 dB mất thang khung — phần còn lại là xáo pha liên-hạt, pha từng hạt không liên quan (|r| ≤ 0,06)** — giữ nợ sang 222 với chẩn đoán tinh chỉnh thay vì sửa mò; không đổi code ship; tsc 0 lỗi, vite build PASS, mirror 427/6/0. **GHI NHẬN CHO T10/PARENT XÁC NHẬN: F-221-P1-1 — P1 tự báo 1 VI PHẠM (tsc + vite trong W1b, gate nhìn thấy marker mà lệnh vẫn chạy — chờ T10 phán) + boot đo là #164 (không phải #163 như (p)-220 ghi lúc mở) + (q) của P1-220 sai (dùng số lượt cron) đã đính chính ở §8.**
