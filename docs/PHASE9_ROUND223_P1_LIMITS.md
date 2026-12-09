# PHASE9 — Đợt 223 — P1: Audio Mixer phía RENDER (solo tiếp + nợ đuôi 8/24 PSOLA: thí nghiệm E12 phân rã delta2 thang khung theo NỬA KHUNG + tương tác)

- **Luồng:** P1 — Editing Core / Audio Mixer, phía render (đợt thứ 33 theo hướng mới, lệnh user 15/03 25/11).
- **Verdict đề xuất: CHẤP NHẬN.** Solo render thật **47/47 PASS** (43 hồi quy 222 khớp từng số + 4 mới) + dry-run **51/51** (11/11 của 213 + 4/4 × 10 đợt 214–223); gap voicefx **2,73 dB KHÔNG ĐỔI** (float == float với 220/221/222, 0 field diff trên 243 khung × 4 đường × 12 trường); **thí nghiệm E12 (CHÍNH): HỖN HỢP, PHẦN LỚN ÂM TÍNH — tách delta2 theo nửa khung KHÔNG thêm khả năng giải thích nào (R² 0,376 < 0,394 của trung vị toàn khung; beta nửa 1 − beta nửa 2 = −0,016 ± 0,163, t = −0,10); tương tác hInMed × R3s1 bằng 0 (ΔR² +0,000, t = +0,22); chữ ký H3 riêng theo clip tái hiện Y HỆT ở cả hai nửa (slope nửa 1 vs nửa 2 cùng clip |t| ≤ 1,10) — không có chữ ký nửa-khung mới** — xem §3. **KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG tắt notch**; nợ đuôi GIỮ sang 224 với chẩn đoán mới (xem §3.5). **W1: 0 VI PHẠM** (xem §6 — windows.md của T4-223 CHƯA TỪNG xuất hiện trong suốt lượt P1; 1 lần hoãn đúng luật DECODE-MEASURING ~9 phút). **GHI NHẬN CHO T10/PARENT XÁC NHẬN: (i) REBOOT GIỮA LƯỢT MỞ — boot #166 CHẾT ~21:17:46Z (sống 7.345 s); boot đo là #167 (btime 1796073466, boot_id `dfdcee41…`) — P1 spawn SAU reboot nên không phép đo nào bị cắt ngang; (ii) GAP đổi trên đĩa lúc 21:28Z do T01-223 viết §150 (hợp lệ — xem §0.1); ba aggregate KHÔNG ĐỔI từ đầu tới cuối lượt; (iii) MEMORY.md BỊ XÓA 3 mục Đợt 219 + Đợt 220 + Đợt 221 lúc ~21:50:55Z — P1 chỉ ghi nhận, KHÔNG sửa MEMORY.md (xem §0.3).**
- **Boot đo:** **#167** (`btime 1796073466` = 21:17:46Z 30/11; boot_id `dfdcee41-39db-468f-be0a-752b4c070a38`; kiểm trước mỗi khối việc nặng — vẫn #167 tới lần kiểm cuối 21:49:02Z; uptime ~31 phút lúc 21:49Z). **#166 chết ~21:17:46Z** (sống 7.345 s, btime 1796066121 → 1796073466). **Không reboot nào trong lúc P1 làm việc** (21:22–21:49Z đều trên #167).
- **NGUỒN QUYẾT:** aggregate-222 `docs/PHASE9_ROUND222_LIMITS.md` — **47.705 B, md5 `1f78e6ba2bd8463933c2fd6495759e66`** (bản parent theo brief; kiểm lúc mở đợt 21:22Z: KHỚP; kiểm lại 21:48:18Z + 21:49:02Z: KHÔNG ĐỔI — xem §0). aggregate-221 49.381 B / `4e2d74e6` ✓; aggregate-220 40.370 B / `82e10b4b` ✓; GAP lúc mở đợt 1.494.938 B / `3ea14bb0` ✓ (đổi 21:28Z do T01-223 viết §150 — xem §0.1). Quyết liên quan P1: **(s)-222 P1-223: solo + dry-run; nợ đuôi 8/24 PSOLA (E11, phân rã delta tầng-2 theo từng hạt)**; **(b)-222 chuỗi (q): T10-223 trước 248 → sau 249; điều phối-223 = 250; parent-223 = 251.** P1 KHÔNG viết §14.2, KHÔNG mạo nhận parent, không chạm aggregate/GAP/MEMORY.md/AGENTS.md/build-loop-log, không khôi phục gì.
- **KIỂM VAI TRÒ:** brief khớp vai trò P1 (solo render + nợ đuôi 8/24 + E12 — §14.2 (s)-222); không có dấu hiệu hoán đổi ID.

## 0. Phạm vi + CỜ NGUỒN GỐC (provenance — đọc kỹ, T10/parent phán)

- Nhiệm vụ theo brief: (1) solo render tiếp — đo thật render + dry-run (hồi quy 43/43 + dry-run 47/47 đợt 222 làm nền, mở rộng thêm 4 case mới); (2) nợ đuôi 8/24 PSOLA — thí nghiệm **E12 phân rã delta2 thang khung theo NỬA KHUNG + kiểm tương tác hInMed × R3s1** (chính), KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG tắt notch; (3) gap voicefx 2,73 dB — kiểm lại (phải float==float với 222); (4) tsc 0, vite build PASS, mirror; (5) kiểm gate W1 + DECODE trước mọi khối việc nặng (2 lần kiểm liên tiếp đều VẮNG, tách lệnh — bài học F-221-P1-1/F-222-P1-1); việc nặng xong TRƯỚC khi cửa W1 mở; ghi nhẹ CHỈ khi kiểm gate tươi trong cùng đợt kiểm.
- Code ship render **KHÔNG ĐỔI** đợt này (`render.js`/`validate.js`/`audiomix.js`/`psola.ts`/`psolaWorkletSource.ts` md5 y hệt 222 — xem §5). File repo duy nhất P1 thêm là **test dry-run mới** `server/render/src/test_audiomix_solo_223.js` (4 assert). Solo đã SHIP từ 213, không còn nợ solo.

### 0.1. GAP đổi trên đĩa lúc 21:28Z — T01-223 viết §150 (HỢP LỆ, không phải viết lại lạ)

- **Dòng thời gian P1 tự kiểm trên đĩa (md5 + size + mtime):**
  - 21:22:15Z: GAP **1.494.938 B / `3ea14bb0`** — khớp brief.
  - 21:48:18Z: GAP **1.509.298 B / `fd26d473`** (mtime 21:28Z) — ĐÃ ĐỔI so với brief.
  - Ba aggregate ở cả hai thời điểm: **222 47.705 B / `1f78e6ba`; 221 49.381 B / `4e2d74e6`; 220 40.370 B / `82e10b4b`** — KHÔNG ĐỔI (kiểm lại lần cuối 21:49:02Z).
- **Nội dung thay đổi là §150 mới (2.867 dòng, xem cuối file):** "## §150. Đợt 222 (01/12/2026...)" — verdict CHẤP NHẬN CÓ ĐIỀU KIỆN, số đếm 13/30/30/29, P1 solo 43/43 + dry-run 47/47, E11 HỖN HỢP, boot #165 XÁC NHẬN / #166 MỚI, ENOSPC 68 → 69, (q) T10-222 244→245 / điều phối 246 / parent-222 247, §14.2-222 BỊ ĐIỀN SẴN (parent xác nhận trực tiếp), tranh chấp tác giả CHƯA NGÃ NGŨ, **giao đợt 223 "trên boot #167"** — mọi điểm KHỚP §14.2-222 bản parent mà P1 đọc lúc mở đợt. Đây là công việc BÌNH THƯỜNG của T01-223 (brief (s)-222 giao "T01-223: survey boot #167 + GAP §150"), không phải viết lại lạ: không có dấu hiệu đảo ngược provenance, không sửa §148/§149, số đếm khớp aggregate parent.
- **Ảnh hưởng tới P1: KHÔNG CÓ.** P1 trích nguồn theo trạng thái trên đĩa: aggregate-222/221/220 khớp brief ở mọi thời điểm kiểm; GAP trích theo bản sau §150 (1.509.298 B / `fd26d473`, T01-223 viết 21:28Z). P1 KHÔNG khẳng định narrative nào trong tranh chấp tác giả §14.2-221/220 + ngưỡng OUTAGE + chuỗi ENOSPC + tổng điền sẵn (CHƯA NGÃ NGŨ theo (r)-222) — chỉ làm theo quyết vận hành ở §14.2-222.

### 0.2. Reboot giữa lượt mở — boot #166 chết, #167 mới (parent đính chính khẩn, run 236)

- Parent đính chính trong lúc P1 làm việc: **#166 CHẾT ~21:17:46Z (sống 7.345 s); boot MỚI #167 (btime 1796073466)**; boot hiện tại là #167, KHÔNG phải #166 như trong brief gốc; §14.2-222 vẫn đứng; công việc P1 không đổi.
- P1 xác minh độc lập trên đĩa: `btime 1796073466` (đọc `/proc/stat` lúc 21:22Z, 21:36:53Z, 21:48:18Z, 21:49:02Z — KHÔNG ĐỔI); `boot_id dfdcee41-39db-468f-be0a-752b4c070a38` (khác #166 `23cb1391…` và #165 `0c135246…`); 1796073466 − 1796066121 (#166) = **7.345 s** — khớp con số parent đính chính. P1 được spawn 21:22Z, SAU reboot 21:17:46Z — **không phép đo nào bị reboot cắt ngang**; mọi phép đo thời gian/hiệu năng đợt này chạy trên #167.

### 0.3. MEMORY.md bị xóa 3 mục Đợt 219 + Đợt 220 + Đợt 221 lúc ~21:50:55Z (phát hiện trong lúc P1 viết LIMITS)

- **Diễn biến P1 tự kiểm trên đĩa:** hệ thống báo MEMORY.md đổi trong lúc P1 đang viết LIMITS này; P1 kiểm lúc 21:51:35Z: file **15.228 B / md5 `48bae838`, 28 dòng, mtime 21:50:55Z**; `grep -c` cho thấy **Đợt 219 = 0, Đợt 220 = 0, Đợt 221 = 0, Đợt 222 = 1** — ba mục đã bị xóa; chỉ còn mục Đợt 222 (bản 42.847 B / `dee4a5d6`, "đợt sạch thứ 18" — bản thân mục này cũng thuộc diện tranh chấp tác giả theo (r)-222, xem §0.1). Lúc P1 mở đợt (bản MEMORY.md trong context lúc spawn), cả 4 mục 219–222 đều còn.
- **P1 KHÔNG sửa MEMORY.md, KHÔNG khôi phục** (cấm theo luật đứng — việc khôi phục là của parent; tiền lệ đợt 222: MEMORY.md bị xóa 2 mục Đợt 219 + Đợt 220 lúc 18:54:23Z và parent đã KHÔI PHỤC trong lượt đóng 222 — lần này xóa 3 mục, nặng hơn). P1 chỉ ghi nhận sự kiện + bằng chứng (size/md5/mtime/dòng) để parent/T10 xử lý.
- **Nguồn khôi phục gợi ý (parent kiểm):** nhật ký ngày `~/memory/2026-11-30.md` (173.116 B — có Đợt 219) + `~/memory/2026-12-01.md` (51.332 B — có Đợt 221) + transcript các lượt đóng 219/220/221 + bản MEMORY.md trong context lúc spawn của các luồng đợt 223 (P1-223 có toàn văn 3 mục trong context mở đợt). Khi khôi phục, chia nhỏ edit ≤ ~1.100 ký tự (bài học đợt 222).
- **Ảnh hưởng tới P1: KHÔNG CÓ.** P1 không dùng MEMORY.md làm nguồn quyết (nguồn quyết là aggregate-222/221/220 + GAP — đã kiểm không đổi ở 21:49:02Z và kiểm lại sau sự kiện, xem §6).

## 1. Solo render tiếp — đo thật 47/47 render

- **Phương pháp:** y hệt 222 (`solo223.mjs`, render thật qua `render.js`, video đen 320×240 4 s + track audio chồng nhau, đo Goertzel bằng `measure223.py`). 43 case hồi quy 222 + 4 case MỚI (xem bảng). Ngưỡng như 222: hiện diện ≥ −35 dB, vắng mặt ≤ −60 dB (AAC leakage), null = kênh câm tuyệt đối.
- **Media:** dùng lại media 222 (`tone-stereo.wav`, `tone880.wav`, `tone1760.wav`, `vid-audio.mp4`, `black.mp4` — copy sang `hidden_files/round223-p1/media/`, không stage). Check `vid-audio.mp4`: RMS L=−27,10 / R=−27,11 (khớp 222: −27,10/−27,11).
- **Hồi quy 43/43: mọi số KHỚP 222 từng số** (đối chiếu bằng python trên `solo223-results.json` vs `solo222-results.json`: 43/43 key chung == nhau, 0 diff — xem §5). Bảng dưới chỉ ghi 4 case MỚI (đều PASS ngay lần chạy đầu, không đính chính ngưỡng).

| spec | ý nghĩa | đo Goertzel (dB) | verdict |
|---|---|---|---|
| s-base → s-soloB-panvol-1 (43 case hồi quy 222) | như 222 | khớp 222 từng số (python ==, 0 diff) | ✓ PASS ×43 |
| **s-soloAB-trackVolB (MỚI)** | A+B solo + TRACK B volume 0,5 | A 440L −30,1 / 660R −30,1; B 880L −36,1 / 1320R −36,1; RMS −32,16/−32,15 | ✓ PASS — track volume áp dụng theo track dưới multi-solo (B −36,1 = −24,1 − 6,02 trackVol − 6,02 amix 2 input; A giữ −30,1) |
| **s-soloAC-panC (MỚI)** | A+C solo + C pan +1 | A 440L −30,1 / 660R −30,1; C 2200R −30,2, 1760L −129,6 (câm); B ≤ −123,5; RMS −33,12/−30,13 | ✓ PASS — cặp A+C lần đầu đo với pan (gương s-soloAB-panA-222, đổi cặp/cánh) |
| **s-soloC-panvol-1 (MỚI)** | C solo + pan −1 + clip volume 0,5 | 1760L −30,1; 2200R câm; A/B ≤ −135,5; RMS L −33,13 | ✓ PASS — chỉ L 1760 (gương s-soloB-panvol-1-222, đổi track/cánh) |
| **s-soloA-panvol+1 (MỚI)** | A solo + pan +1 + clip volume 0,5 | 660R −30,1; 440L câm; B/C ≤ −136,5; RMS R −33,14 | ✓ PASS — chỉ R 660 (gương s-soloA-panvol-220, đổi cánh) |

- **Tổng: render thật 47/47 PASS** (`solo223-results.json`).

## 2. Dry-run mở rộng — 4/4 mới + 47/47 hồi quy

- **File mới:** `server/render/src/test_audiomix_solo_223.js` (4 assert — bổ sung cho `test_audiomix_solo_213.js` + `214` + `215` + `216` + `217` + `218` + `219` + `220` + `221` + `222`, chạy lại nguyên vẹn, không sửa).

| case | ý nghĩa | kết quả |
|---|---|---|
| Y | A solo + B solo + TRACK B volume 0.5 → cả A lẫn B | ✅ PASS — inputs=2, count vol=0.5=2 (clip vol mặc định của A + track vol của B), count pan+1=1 (của B), count pan−1=0 (C bị mask) |
| Y2 | A solo + C solo + C pan +1 → cả A lẫn C | ✅ PASS — inputs=2, count vol=0.5=1 (clip vol mặc định của A), count pan+1=1 (của C), count pan−1=0 (B bị mask) |
| Z | C solo + pan −1 + clip volume 0.5 → chỉ C | ✅ PASS — inputs=1, count vol=0.5=1 (của C), count pan−1=1 (của C), count pan+1=0 (A/B bị mask) |
| Z2 | A solo + pan +1 + clip volume 0.5 → chỉ A | ✅ PASS — inputs=1, count vol=0.5=1 (của A), count pan+1=1 (của A), count pan−1=0 (B/C bị mask) |

- **Tổng dry-run: 51/51 PASS** (11/11 của 213 + 4/4 × 10 đợt 214–223).
- **Lưu ý count vol=0.5=2 ở Y:** track volume và clip volume là hai filter `volume=0.5` riêng biệt trong graph (không gộp) — đếm 2 là đúng, có tiền lệ W2-221 (count vol=0.5=2: clip vol A + clip vol B).

## 3. Nợ đuôi 8/24 PSOLA — THÍ NGHIỆM MỚI E12 (phân rã delta2 thang khung theo NỬA KHUNG + tương tác) + TÁI HIỆN E10/E11

### 3.1. Xác nhận lại đuôi dư trên dữ liệu 223 (tái hiện y hệt 222)

- **Số liệu gốc (frames223, y hệt 222):** coreShip dH3 < −10: **24/243**; dH3 > 10: 35/243. Pooled coreShip: dH3 med −0,64; maianh −0,35.
- **Đối chứng notch (frames223-nonotch):** tắt notch → **16/24 hồi phục**, pooled dH3 med −0,64 → **+11,86 dB**; dH3 > 10: 35 → 142/243; H3>H1 ở đầu ra: 9 → 52/243. **8 khung VẪN < −10 khi tắt notch** — cùng 8 khung, cùng giá trị như 222 (#10/#24/#37 haidang, #176/#177/#213/#218/#239 quangson). (Ghi chú: nonotch < −10 pooled là 9/243 — khung thứ 9 là #46 haidang, ship −7,03 / nonotch −11,50; y hệt 222.)
- **Tái hiện E10 trên dữ liệu 223: `e10-223.json == e10-222.json` (JSON ==, True)** — toàn bộ 4.432 hạt + 243 khung giống hệt 222 từng số (xem §3.2). WAV bit-identical nên E8b/E9a/E9b/E11 không cần chạy lại.
- **Tái hiện halves trên dữ liệu 223 (`halves223-nonotch.mjs` chạy mới):** dNN1−dNN2 đuôi med **−9,51 dB** vs rest −1,24 dB — bất đối xứng nửa khung của E9a tái hiện (đuôi mất nhiều hơn ở nửa đầu).

### 3.2. Thí nghiệm E12 (CHÍNH) — HỒI QUY dFrameDelta2 THEO (DELTA2 NỬA 1 + DELTA2 NỬA 2 + PHA + TƯƠNG TÁC): HỖN HỢP, PHẦN LỚN ÂM TÍNH

- **Phương pháp (`e12-223.py`, numpy OLS):** Y = dFrameDelta2 (từ e10-223.json); H1 = delta2Med của các hạt có tâm trong nửa đầu khung (< 50 ms); H2 = delta2Med của các hạt có tâm trong nửa sau khung (≥ 50 ms); X1 = delta2Med toàn khung (đối chứng E11-M1); R3s1/R3nn từ `phase219.json` (WAV bit-identical; nối 243/243 khớp i/clip/t/f0in); INT = hInMed_c × R3s1_c (cả hai đã trừ trung bình pooled). Số hạt/nửa: med 9/9 (min 5/4, max 23/22); 0 khung thiếu nửa. Mô hình: M0 chặn; M1 Y~X1 (tái hiện E11-M1); M1h Y~H1+H2; M2h Y~H1+H2+R3s1+R3nn; M3h Y~H1+H2+R3s1+R3nn+INT; M4h Y~H1; M5h Y~H2; M6h Y~H1+H2+INT. Tiêu chí kết luận ghi TRƯỚC khi chạy (xem đầu file e12-223.py): (a) NỬA ĐẦU CHI PHỐI nếu R²(M1h) ≥ R²(M1) + 0,10 VÀ beta(H1) − beta(H2) > 2×SE(hiệu); (b) TƯƠNG TÁC CÓ Ý NGHĨA nếu ΔR²(M3h−M2h) ≥ 0,05 VÀ |t(INT)| > 2; (c) CHỮ KÝ NỬA KHUNG RIÊNG THEO CLIP nếu slope nửa 1 vs nửa 2 cùng clip lệch > 2× SE(slope) pooled-của-nửa-đó HOẶC slope giữa các clip trong cùng một nửa lệch > 2× SE(slope) pooled.
- **Mô tả (pooled n=243):** Y med −0,58 (đuôi −12,14 / rest −0,07). H1 med 1,24 (đuôi −5,74 / rest 1,28); H2 med 1,32 (đuôi −1,67 / rest 1,79). **H1−H2: pooled med −0,94; đuôi med −4,51 vs rest −0,82** — ở thang hạt-trung-vị, đuôi dư ĐÚNG là mất nhiều hơn ở nửa đầu (cùng hướng E9a), nhưng xem dưới đây: điều đó KHÔNG chuyển thành khả năng dự báo Y.
- **(0) Tương quan đơn (pooled):** r(Y,X1) = **+0,628** (tái hiện E11); r(Y,H1) = **+0,530**; r(Y,H2) = **+0,533** (hai nửa GẦN NHƯ BẰNG NHAU); r(Y,H1−H2) = **+0,002 (≈ 0!)**; r(Y,R3s1) = −0,445; r(Y,R3nn) = +0,014; r(Y,INT) = +0,156; r(H1,H2) = +0,501.
- **(1) Hồi quy đa biến (pooled n=243):**

| mô hình | R² | adj R² | hệ số (± SE, t) |
|---|---|---|---|
| M0 chặn | −0,000 | −0,000 | chặn −0,18 ± 0,63 |
| **M1 Y~X1 (E11-M1, tái hiện)** | **0,394** | 0,392 | chặn −2,77 ± 0,53; X1 +1,170 ± 0,093 (t=+12,53) |
| M1h Y~H1+H2 | 0,376 | 0,371 | chặn −2,83 ± 0,55; H1 +0,559 ± 0,094 (t=+5,95); H2 +0,574 ± 0,095 (t=+6,06) |
| M2h Y~H1+H2+R3s1+R3nn | 0,389 | 0,379 | chặn +1,21 ± 1,92; H1 +0,482 ± 0,101; H2 +0,538 ± 0,105; R3s1 −4,697 ± 2,746 (t=−1,71); R3nn −1,815 ± 2,469 (t=−0,74) |
| M3h Y~H1+H2+R3s1+R3nn+INT | 0,389 | 0,376 | như M2h + INT +0,047 ± 0,212 (t=+0,22) |
| M4h Y~H1 | 0,281 | 0,278 | chặn −1,94 ± 0,56; H1 +0,843 ± 0,087 (t=+9,70) |
| M5h Y~H2 | 0,284 | 0,281 | chặn −2,39 ± 0,58; H2 +0,857 ± 0,088 (t=+9,78) |
| M6h Y~H1+H2+INT | 0,376 | 0,368 | như M1h + INT −0,003 ± 0,211 (t=−0,02) |

- **ΔR²:** M1h−M1 = **−0,018** (tách nửa LÀM GIẢM R²); M2h−M1h = +0,013; M3h−M2h = **+0,000**; M6h−M1h = +0,000.
- **Hiệu beta nửa 1 − nửa 2:** M1h −0,016 ± 0,163 (t=−0,10); M2h −0,055 ± 0,165 (t=−0,33); M3h −0,058 ± 0,166 (t=−0,35) — **không khác 0 ở bất kỳ mô hình nào**.
- **(2) Theo nhóm:** rest (n=235): M1 R² = 0,377, M1h R² = 0,362, M2h R² = 0,378 — cùng mẫu như pooled. tail (n=8): r(Y,H1) = **+0,587**; r(Y,H2) = **+0,484** — nửa 1 theo sát Y hơn trong đuôi, nhưng n=8 quá nhỏ (SE r ~0,25) và không đổi được kết luận pooled.
- **(3) CHỮ KÝ H3 theo clip × nửa khung (thang hạt: delta2 ~ hIn) — ĐIỂM MỚI QUAN TRỌNG:**

| clip | nửa | n hạt | r | slope (± SE) | intercept (± SE) | R² |
|---|---|---|---|---|---|---|
| haidang | 1 | 522 | −0,210 | −0,149 ± 0,031 | −0,22 ± 0,60 | 0,044 |
| haidang | 2 | 500 | −0,195 | −0,150 ± 0,034 | +0,11 ± 0,63 | 0,038 |
| maianh | 1 | 1.205 | −0,398 | −0,313 ± 0,021 | −1,67 ± 0,49 | 0,158 |
| maianh | 2 | 1.144 | −0,405 | −0,329 ± 0,022 | −1,50 ± 0,53 | 0,164 |
| quangson | 1 | 549 | −0,458 | −0,390 ± 0,032 | −5,12 ± 0,53 | 0,210 |
| quangson | 2 | 512 | −0,468 | −0,343 ± 0,029 | −4,38 ± 0,47 | 0,219 |
| POOLED | 1 | 2.276 | −0,406 | −0,311 ± 0,015 | −2,45 ± 0,31 | 0,165 |
| POOLED | 2 | 2.156 | −0,424 | −0,322 ± 0,015 | −2,24 ± 0,31 | 0,180 |

  So sánh nửa 1 vs nửa 2 CÙNG clip (hiệu slope ± SE hiệu): haidang +0,001 ± 0,046 (t=+0,02); maianh +0,015 ± 0,030 (t=+0,51); quangson −0,048 ± 0,043 (t=−1,10); POOLED +0,011 ± 0,021 (t=+0,52) — **tất cả |t| < 1,2: chữ ký hạt KHÔNG khác nhau giữa hai nửa khung**. Ngược lại, GIỮA các clip trong CÙNG một nửa, slope vẫn lệch lớn như E11 (haidang −0,149/−0,150 vs maianh −0,313/−0,329 vs quangson −0,390/−0,343) — **chữ ký riêng theo clip tái hiện y hệt ở cả hai nửa, không có chữ ký nửa-khung mới**.
- **(4) Hồi quy thang khung theo clip (Y ~ H1+H2):** haidang n=56 R²=0,203, beta H1 +0,181 ± 0,252 (KHÔNG có ý nghĩa) vs H2 +0,878 ± 0,269; maianh n=116 R²=0,403, H1 +0,679 ± 0,119 vs H2 +0,458 ± 0,119; quangson n=71 R²=0,240, H1 +0,571 ± 0,183 vs H2 +0,363 ± 0,212. **Gợi ý yếu, chưa đủ ngưỡng:** haidang đi NGƯỢC hai clip kia (nửa 2 chi phối), nhưng hiệu H2−H1 ở haidang = 0,697 ± ~0,369 (t ≈ 1,89 < 2) — KHÔNG có ý nghĩa; không kết luận.
- **(5) Đối chứng chéo với halves223-nonotch.json:** Pearson(H1−H2, dNN1−dNN2) = **+0,205** (yếu); dNN1−dNN2 đuôi med −9,51 vs rest −1,24 (E9a tái hiện). **Nghịch lý đáng ghi:** bất đối xứng nửa khung CÓ THẬT ở thang dH3-từng-nửa (nonotch) nhưng hiệu delta2-hạt-trung-vị giữa hai nửa gần như KHÔNG tương quan với mất mát thang khung (r(Y, H1−H2) = +0,002) — tức bất đối xứng E9a KHÔNG nằm trong trung vị hạt delta2 theo nửa; ứng viên còn lại: kết-hợp pha TRONG nửa (R3 từng nửa — E9a đo R3nn1/R3nn2 nhưng chưa hồi quy) hoặc trọng số Goertzel thang khung (tỉ số H3/H1 bị chi phối bởi hạt mạnh nhất, không phải hạt trung vị).
- **(6) Chi tiết 8 khung đuôi (Y thực vs Ŷ):** đuôi Y med −12,14; M1 Ŷ med −6,43; M1h Ŷ med −7,27; M3h Ŷ med −6,17 — mô hình nửa khung dự báo được NHIỀU HƠN một chút so với M1 (dư med −4,87 vs −5,71) nhưng vẫn để lại ~40% mất mát. #10 Y −19,91 (M1h Ŷ −3,35, dư −16,55; H1 −4,70, H2 +3,66 — nửa 2 DƯƠNG mà khung vẫn mất −19,91: mất mát không nằm trong biên độ hạt nửa nào); #177 Y −19,46 (M1h dư −12,55); #239 Y −20,38 (M1h dư −12,11). Ba khung #10/#177/#239 vẫn mất thêm ~−12…−17 dB ngoài mọi dự báo.

### 3.3. Kết luận E12 — HỖN HỢP, PHẦN LỚN ÂM TÍNH (theo tiêu chí ghi trước, không kết luận ép)

- Đối chiếu tiêu chí: (a) NỬA ĐẦU CHI PHỐI — **KHÔNG ĐẠT** (R²(M1h) = 0,376 < R²(M1) + 0,10 = 0,494 — thậm chí THẤP HƠN M1; beta(H1)−beta(H2) t = −0,10); (b) TƯƠNG TÁC CÓ Ý NGHĨA — **KHÔNG ĐẠT** (ΔR² M3h−M2h = +0,000; t(INT) = +0,22; r(Y,INT) = +0,156 đơn lẻ cũng yếu); (c) CHỮ KÝ NỬA KHUNG RIÊNG THEO CLIP — **ĐẠT THEO NGHĨA HẸP, KHÔNG CÓ PHÁT HIỆN MỚI** (nhánh 1: slope nửa 1 vs nửa 2 cùng clip |t| ≤ 1,10 — KHÔNG ĐẠT; nhánh 2: slope giữa các clip trong cùng một nửa vẫn lệch lớn như E11 — ĐẠT, nhưng đó chỉ là tái hiện chữ ký E11 ở từng nửa, không phải chữ ký nửa-khung mới). **Kết luận: HỖN HỢP, phần lớn âm tính.**
- **Ba điểm mới E12 mang lại (đều có số):**
  1. **Tách delta2 theo nửa khung không thêm gì ngoài trung vị toàn khung** (R² 0,376 vs 0,394; hai nửa có hệ số gần như bằng nhau +0,559/+0,574; r(Y,H1) ≈ r(Y,H2) ≈ 0,53). Trung vị toàn khung đã chứa gần như toàn bộ thông tin biên độ mà hai nửa mang — tách ra chỉ thêm nhiễu (mỗi nửa ~9 hạt thay vì ~18).
  2. **Chữ ký H3 riêng theo clip ỔN ĐỊNH THEO NỬA KHUNG** (slope nửa 1 vs nửa 2 cùng clip lệch ≤ 0,048, |t| ≤ 1,10) — luật hồi quy thang hạt của tầng 2 không đổi trong khung; bất đối xứng nửa khung của E9a không phải do luật hồi quy đổi theo nửa.
  3. **Nghịch lý E9a–E12:** bất đối xứng nửa khung CÓ THẬT ở thang dH3-từng-nửa (dNN1−dNN2 đuôi med −9,51) nhưng KHÔNG có trong hiệu delta2-hạt-trung-vị (r(Y, H1−H2) = +0,002; đối chứng chéo chỉ +0,205). Hướng kiểm tiếp theo phải rời khỏi trung vị hạt: hoặc R3 từng nửa (pha trong-nửa), hoặc trọng số hạt mạnh (max/quantile thay vì median).
- **Caveat (ghi rõ, không giấu):** R3 lấy từ phase219.json (WAV bit-identical — render 223 md5-khớp 219/222; nối khung kiểm 243/243 khớp i/clip/t/f0in) — là dùng lại số đo cũ trên cùng dữ liệu, KHÔNG phải đo mới; n đuôi chỉ 8 khung — r đuôi có SE lớn (~0,25); gợi ý haidang ngược chiều (H2 chi phối) có t ≈ 1,89, DƯỚI ngưỡng 2 — chưa phải phát hiện.

### 3.4. Kết luận nợ đuôi — GIỮ sang 224 với chẩn đoán MỚI, KHÔNG sửa code

- **24/243 = 16 khung do notch H3 (CÓ CHỦ Ý — giữ nguyên, xem 214) + 8 khung đuôi dư do two-stage PSOLA (3,3% số khung).**
- **Mười bốn thí nghiệm đến nay:** (E1-215) không phải artefact đo; (E4-215) không phải do f0 thấp; (E2-215) single-stage không phải lối thoát (lock 238/243 — NHƯNG E7b cho thấy single-stage giữ H3 cả biên độ lẫn pha, chỉ lock mới là vấn đề); (E3-215) đổi split không phải lối thoát (lock 52/243 và 174/243); (E5-216) không phải do f0 glide / biến thiên phổ GIỮA các khung; (E6-217) biến thiên H3 TRONG khung chỉ tương quan yếu; (E7-218) mất H3 chủ yếu là lệch pha theo thời gian trong đầu ra two-stage (biên độ hạt chỉ −4,24 dB; kết-hợp 100 ms −17,22 dB); **(E8a-219) xáo pha có thật nhưng không phân biệt đuôi/rest (Pearson ≈ 0; #176 mất H3 mà pha giữ nguyên)**; **(E8b-219) TẦNG 2 LÀ NƠI MẤT H3 (tầng 1 riêng +11,60 dB; tầng 2 lấy đi của đuôi −12,14 dB vs rest −0,07 dB)**; **(E9a-220) mất KHÔNG tích lũy trong tầng 2 — tập trung nửa đầu khung (dNN1 −14,39 vs dNN2 −5,58; Δ +9,51 dB) và không xấu dần xuyên clip (r ≈ 0)**; **(E9b-220) LƯỚI MARK TẦNG 2 KHÔNG PHẢI NGUYÊN NHÂN (lưới đúng ở 6/8 đuôi; lỗi lưới phổ biến ở rest; mọi tương quan ≈ 0; snap không chạm biên)**; **(E10-221) LUẬT HỒI QUY TỒN TẠI Ở THANG TẦNG-2-RIÊNG NHƯNG YẾU HƠN VÀ KHÔNG ĐẶC THÙ TẦNG 2 (r −0,41…−0,46, slope −0,25…−0,32; tầng 1 riêng r −0,83 đuôi; delta2 biên độ thang hạt chỉ ~−2,4 dB trong ~−12,1 dB mất thang khung; pha từng hạt φrel không điều tiết delta2, |r| ≤ 0,06)**; **(E11-222) PHÂN RÃ BIÊN ĐỘ + PHA Ở THANG KHUNG: HỖN HỢP (biên độ đơn lẻ mạnh nhất r +0,628 / R² 0,394 nhưng chỉ ~40% phương sai; pha thêm +0,015 R² — hiệu ứng pha là luật hồi quy nhìn qua lăng kính pha, không phải cơ chế độc lập; CHỮ KÝ H3 RIÊNG THEO CLIP: slope hạt −0,150/−0,321/−0,366, intercept −0,06/−1,59/−4,73; ~một nửa mất đuôi không giải thích được tuyến tính)**; **(E12-223) PHÂN RÃ THEO NỬA KHUNG + TƯƠNG TÁC: HỖN HỢP, PHẦN LỚN ÂM TÍNH (tách nửa KHÔNG thêm gì: R² 0,376 < 0,394; beta hai nửa +0,559/+0,574, hiệu t = −0,10; tương tác ΔR² +0,000, t = +0,22; chữ ký theo clip ổn định theo nửa, |t| ≤ 1,10; nghịch lý: bất đối xứng nửa khung có thật ở dH3-từng-nửa nhưng không có trong hiệu delta2-hạt-trung-vị, r = +0,002)**.
- **Chẩn đoán tinh chỉnh cho 224:** đuôi dư = khung H3 đầu vào mạnh (8/8 h3in > 0 dB) mà (a) **mỗi tầng PSOLA kéo biên độ H3 về chữ ký RIÊNG THEO CLIP của nó** (tầng 2: slope hạt −0,150 haidang / −0,321 maianh / −0,366 quangson — ổn định trong cả hai nửa khung, E12); (b) **tầng 2 xáo pha H3 liên-hạt** nhưng ở thang khung, hiệu ứng pha đo được chủ yếu trùng lấn với biên độ (thêm +0,015 R², E11) — pha không phải thành phần độc lập thứ hai; (c) **~một nửa mất đuôi nằm ngoài mọi mô hình tuyến tính biên độ + pha + nửa khung + tương tác** — ứng viên hàng đầu giờ là cấu trúc TRONG nửa khung (pha liên-hạt từng nửa R3n1/R3n2, E9a đã đo nhưng chưa hồi quy) hoặc trọng số hạt mạnh (max/quantile thay vì median); (d) notch cắt phần dư +12 dB theo thiết kế; (e) lưới mark tầng 2 LOẠI KHỎI danh sách nghi phạm (E9b); (f) luật hồi quy thang hạt KHÔNG đổi theo nửa khung (E12). Cao độ vẫn đúng (|errSt| med pooled 0,146; đuôi đo được ≤ 0,004 st). **Hướng kiểm 224 (đề xuất): (E13) hồi quy dFrameDelta2 theo (R3 từng nửa: R3nn1, R3nn2, R3s11, R3s12 — từ halves223-nonotch.json, chạy mới) + delta2 hạt-mạnh (p90/ max từng nửa thay vì median); đồng thời kiểm gợi ý haidang ngược chiều (H2 chi phối) trên dữ liệu mới nếu có.** KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG tắt notch, KHÔNG kẹp depth — mọi hướng sửa đã thử bằng đo đều tệ hơn.
- Cả hai đường vẫn DƯỚI bar 3 (dH3 med maianh −0,35 / pooled −0,64 core; worklet 2,38 / 0,20) → **KHÔNG xử lý, không ép bằng nhau**.
- Worklet tail 45/243 (y hệt 222) ghi nhận làm bối cảnh, không phải nợ của P1 (đường preview — P4).

## 4. Gap voicefx — KHÔNG ĐỔI (float == float với 220/221/222)

- Đo lại bằng đúng script 222 đổi tag 223 (`render223core.mjs` / `render223worklet.mjs` / `frames223.mjs`, 243 khung y hệt): coreShip223 dH3 med maianh **−0,35** / pooled **−0,64**; worklet223 maianh **2,38** / pooled **0,20**; gap maianh **2,729249441224084** / pooled **0,8432726227599896** — **float == float với đợt 220, 221 và 222** (xcheck trực tiếp 223 vs 220: gap == True cả hai; **0 field diff** trên 243 khung × 4 đường × 12 trường — ship + worklet + nonotch + stage1).
- **Đính chính xcheck (ghi rõ, không giấu):** `xcheck223.py` in `pooled == : False` / `byClip == : False` — KHÔNG phải sai số đo: hai dict chỉ khác chuỗi `tag` do đổi tên key theo tag đợt (`"POOLED coreShip223"` vs `"POOLED coreShip220"`) — cùng artefact như xcheck221/222; đối chiếu theo key ánh xạ (`coreShip223↔coreShip220`, `worklet223↔worklet220`, `coreNoNotch223↔coreNoNotch220`, `stage1-223↔stage1-220`) thì **mọi trường số bằng nhau từng số** (0 field diff — xem log kiểm).
- WAV bit-identical: ship223 = ship205 cả 3 clip (md5 `15461234…` / `9caa2306…` / `240efb77…`); worklet223 = ship204 cả 3 clip (`cb320fed…` / `4383dfca…` / `f4fdaa6f…`). `psola.ts` md5 `0f04ed9d`, `psolaWorkletSource.ts` `c31e0b52` (không đổi — không ai sửa voicefx đợt này).
- WAV đối chứng không-notch (chỉ đo, không ship): haidang `dafbbe8b…`, maianh `54a188de…`, quangson `f4f1d674…` (y hệt 222 — đối chứng xác định).
- WAV tầng 1 riêng (chỉ đo, không ship): haidang `5b299bf6…`, maianh `3edf29e7…`, quangson `70edf961…` (y hệt 222).
- Cả hai đường vẫn DƯỚI bar 3 → **KHÔNG xử lý, không ép bằng nhau** (đúng quyết (d1)-210/211/212/213/214/215/216/217/218/219/220/221/222).
- `frames223.json` + `frames223-nonotch.json` + `frames223-stage1.json` + `e10-223.json` + `e12-223.json` + `halves223-nonotch.json` (nằm trong `hidden_files/round223-p1/`, không stage — file đo, không phải file repo).

## 5. Hồi quy volume/pan/keyframes + test / build

- `measure223.mjs` (21 spec): **mọi số khớp đợt 222 trong 0,00 dB** — python đối chiếu `measure223-results.json` == `measure222-results.json`: **True, 21/21 key** (solo không làm đổi mix khi không có solo nào bật; filtergraph y hệt cũ).

| spec | đo 223 (dBFS L/R) | đợt 222 | verdict |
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
- `test_audiomix_solo_221.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_222.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_223.js` (mới): **4/4 PASS** (lần đầu 4/4, không lỗi assert).
- `test_audiomix_pan_212.js` (hồi quy): **28/28 PASS**.
- `test_ducking.js` (hồi quy chain audio): **15/15 PASS**.
- `node server/render/src/audiomix.js` self-test: PASS (đủ 8 dòng như đợt 222; `audiomix.js` không đổi, md5 `77141c00`).
- `npx tsc --noEmit` (chạy trong `apps/web`, đúng cách đợt 212–223): **0 lỗi** (gate 6a/6b đều VẮNG — xem §6; KHÔNG lặp F-221-P1-1).
- `npx vite build` (apps/web): **PASS 16,98 s** → bundle `index-B1Jbdgz2.js` (md5 `15532c1a` — Y HỆT 214/215/216/217/218/219/220/221/222; P1 không chạm `apps/web/src/*`) (gate 6a/6b đều VẮNG — xem §6).
- `check-video-spec-mirror.mjs` (`packages/video-spec/scripts/`): **427 pass, 6 known, 0 fail** (video-spec không đổi đợt này).
- Code md5 lúc đo: `render.js 2664d822`, `validate.js 766cec1f`, `audiomix.js 77141c00` (cả ba = 222, không đổi), `psola.ts 0f04ed9d` (= 222), `psolaWorkletSource.ts c31e0b52` (= 222), `test_audiomix_pan_212.js b161617f` (= 222), `test_audiomix_solo_213.js 4968797f` (= 222), `test_audiomix_solo_214.js 0cf7501d` (= 222), `test_audiomix_solo_215.js a44dee7b` (= 222), `test_audiomix_solo_216.js bce1e01f` (= 222), `test_audiomix_solo_217.js 6d06721a` (= 222), `test_audiomix_solo_218.js bf2548f2` (= 222), `test_audiomix_solo_219.js 16c767e9` (= 222), `test_audiomix_solo_220.js 8d1e2a2f` (= 222), `test_audiomix_solo_221.js 216b0759` (= 222), `test_audiomix_solo_222.js a973f2c4` (= 222), `test_audiomix_solo_223.js 17e18af5` (mới), `test_ducking.js 7f80d0b4`, `audio-probe-219.mjs 9817ed25` (= 222, đã sửa ở 220, P1 không chạm đợt này), `audio-probe-220.mjs 5dd1ecf1` (của P3-220, P1 không chạm).

## 6. Kỷ luật cửa sổ yên W1 + cờ DECODE-MEASURING + boot — 0 VI PHẠM (lần đầu kể từ đợt 221 không có vi phạm P1)

- **Cửa W1 đợt 223 (theo `round223-t4/windows.md`): CHƯA CÓ CỬA NÀO ĐƯỢC CÔNG BỐ trong suốt lượt P1 (kiểm lúc 21:23Z, 21:27Z, 21:36Z, 21:39Z, 21:41Z, 21:43Z, 21:45Z, 21:46Z, 21:49Z — file `windows.md` KHÔNG TỒN TẠI ở mọi lần kiểm; T4-223 chưa đăng cửa nào trước khi P1 đóng cờ).** Không có marker `W1-ACTIVE` nào ở cả 3 đường (`repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round223-t4/W1-ACTIVE`) trong suốt lượt. P1 ghi nhận để T10/T4 đối chiếu: nếu T4-223 mở cửa SAU khi P1 đóng cờ thì không liên quan tới P1; nếu T4-223 đã mở cửa mà không đăng windows.md/marker thì đó là finding quy trình của T4, không phải lỗi P1 (P1 kiểm đủ 3 đường + DECODE trước mọi khối).
- **0 VI PHẠM.** Mọi khối việc nặng đều có gate 2 lần cách nhau 5 s, tách lệnh riêng: gate 0a 21:23:18Z + 0b 21:23:38Z (chuẩn bị nhẹ: copy/retag script); gate 1a 21:36:53Z + 1b 21:37:01Z (solo render 21:37:05–21:38:52Z); gate 2a 21:39:02Z + 2b 21:39:09Z (dry-run 213–223 + pan + ducking + self-test 21:39:14–21:41:01Z); gate 3a 21:41:06Z + 3b 21:41:13Z (measure223 21:41:18–21:42:53Z); gate 4a 21:42:57Z + 4b 21:43:04Z (render 4 đường 21:43:12–21:43:29Z) + 4c 21:45:44Z + 4d 21:45:52Z (e10 + xcheck + halves 21:45:57–21:46:02Z); gate 5a 21:46:07Z + 5b 21:46:14Z (e12, nhẹ); gate 6a 21:46:37Z + 6b 21:46:48Z (tsc + vite 21:46:52–21:48:10Z); gate 7a 21:49:02Z + 7b 21:49:10Z (ghi LIMITS/.done/paths này). **Không lặp F-222-P1-1** (không có cửa nào mở giữa chừng — windows.md chưa từng tồn tại); **không lặp F-222-P1-2** (không ghi gì trong W1 — không có W1 nào để lọt vào).
- **Hoãn theo luật DECODE-MEASURING (o2)-218 — bằng chứng luật hoạt động (lần 5):** cờ `DECODE-MEASURING` (goal hidden_files) CÓ lúc kiểm gate 1a 21:27:38Z (P3-223 đang đo decode) — P1 **HOÃN toàn bộ việc nặng và ghi** (chỉ làm việc nhẹ: đọc kiểm §14.2-222 + measure223.mjs + render223core.mjs + md5 code/media — không render, không đo nặng, không ghi file) tới khi cờ gỡ (kiểm lại: vẫn CÓ 21:30:49Z, 21:32:49Z, 21:34:49Z; vắng 21:36:47Z). Tổng thời gian hoãn ~9 phút; không ảnh hưởng hạn cờ (hạn cờ ~23:00Z).
- **Ghi nhẹ: 0 lần trong W1, 0 lần khi DECODE CÓ.** MỌI lần ghi (copy scratch 21:24:20Z, sed retag 21:25:06Z, sửa solo223.mjs, test_223.js, e12-223.py, LIMITS/.done/paths này) đều sau khi kiểm gate tươi trong cùng đợt kiểm và khi cả W1-ACTIVE lẫn DECODE đều vắng.
- **Chỉ đọc trong lúc DECODE CÓ (không vi phạm — tiền lệ F-220-T2-7):** đọc §14.2-222 + script + md5 lúc 21:27–21:36Z trong lúc cờ DECODE hiện — chỉ đọc, không ghi, không tải đo. (Việc kiểm md5 aggregate/GAP lúc 21:48:18Z đã giúp phát hiện GAP §150 của T01-223 — xem §0.1.)
- Không nhận "THÔNG BÁO KHẨN TỪ PARENT" trực tiếp nào trong đợt này, NGOẠI TRỪ đính chính reboot qua handoff hệ thống (xem §0.2 — parent báo #166 chết, #167 mới; P1 đã xác minh độc lập trên đĩa).
- **Boot:** #166 chết ~21:17:46Z (trước khi P1 mở đợt); #167 sống từ đó (btime 1796073466 ổn định từ 21:22Z tới 21:49:02Z). Không reboot nào trong lúc P1 làm việc nặng. **Kiểm ổn định sau sự kiện MEMORY.md (§0.3): aggregate-222 vẫn 47.705 B / `1f78e6ba` lúc 21:52:05Z (gate 7c); LIMITS P1-223 lúc đó 42.155 B / `c56d4876` (trước khi thêm §0.3).**

## 7. File đổi (stage)

- `docs/PHASE9_ROUND223_P1_LIMITS.md` — file này.
- `server/render/src/test_audiomix_solo_223.js` — test dry-run mới (4 assert: Y/Y2/Z/Z2).
- Tổng batch P1: **2 entry / 2 đường dẫn / 2 file mới.** Không binary. Script đo + WAV đo + WAV đối chứng + WAV tầng 1 + log E10/E12 nằm trong `hidden_files/round223-p1/` (không stage): `scratch/{measure223.py, measure223.mjs, solo223.mjs, render223core.mjs, render223worklet.mjs, render223core-nonotch.mjs, render223stage1.mjs, frames223.mjs, frames223nonotch.mjs, frames223-stage1.mjs, xcheck223.py, e10-223.mjs, e11-223.py, e12-223.py, grains223.mjs, phase223.mjs, halves223-nonotch.mjs, halves223-ss.mjs, marks223.mjs}` (+ bản copy đổi tag không chạy: `f0jitter223.mjs`, `glide223.py`, `tail223.py`, `tail223-nonotch.py`), `measure223-results.json`, `solo223-results.json`, `frames223.json`, `frames223-nonotch.json`, `frames223-stage1.json`, `e10-223.json`, `e10-223.log`, `e11-223.json`, `e11-223.log`, `e12-223.json`, `e12-223.log`, `halves223-nonotch.json`, `ab223/*.wav` (12 file: ship/worklet/nonotch/stage1 × 3 clip), `media/*`, `out/*.mp4|*.wav`. (`grains223.mjs`/`phase223.mjs`/`halves223-ss.mjs`/`marks223.mjs` chỉ là bản copy đổi tag từ 222, KHÔNG chạy lại đợt này — WAV bit-identical nên E7/E8a/E9a/E9b không cần chạy lại; E10 chạy mới đã đủ + E12 chạy mới. R3 dùng từ `phase219.json` — WAV bit-identical, nối khung kiểm 243/243 khớp. `e11-223.py` là bản copy đổi tag, KHÔNG chạy lại — M1 trong E12 tái hiện đúng R² 0,394 của E11-M1.)

## 8. Nợ / theo dõi / giao parent

- **Solo render ĐÃ XONG từ 213, 214–223 đo tiếp + mở rộng xong** (47/47 render, 51/51 dry-run) — không còn nợ solo. Mute thắng solo-OR cả hai chiều + track-volume ≡ clip-volume cả audio lẫn video track (A-217 clip, B-219 clip, C-220 clip; B-220 track, V-217 track, C-221 track, **A-222 track**) + track volume theo track dưới multi-solo (**A+B solo + track B vol — s-soloAB-trackVolB-223**, mới) + solo giữ ramp keyframe cả 3 track audio (A-217, B-220, C-220) + video track (V-kfvol-218) + solo + pan + clip volume cùng lúc cả 3 track (A-219/220, B-221, C-220) + A+B solo + pan + clip volume (A-220, B-221) + pan trên video track (s-soloV-pan-220, s-soloV-panvol-221 — video inherit qua chung buildAudioChain) + C solo + pan +1 + clip volume (s-soloC-panvol-220) + **A+C solo + C pan +1 (s-soloAC-panC-223), C solo + pan −1 + clip volume (s-soloC-panvol-1-223), A solo + pan +1 + clip volume (s-soloA-panvol+1-223)**.
- **Gap voicefx 2,73 dB GIỮ NGUYÊN** (float == float với 220/221/222); cả hai đường dưới bar 3.
- **Nợ đuôi 8/24 GIỮ sang 224 với chẩn đoán MỚI (§3.4):** 16/24 do notch H3 có chủ ý (by design — không sửa); 8/24 đuôi dư do two-stage PSOLA, nay biết thêm: **(E12) tách delta2 theo nửa khung KHÔNG thêm khả năng giải thích (R² 0,376 < 0,394; beta hai nửa +0,559/+0,574, hiệu t = −0,10); tương tác hInMed × R3s1 bằng 0 (ΔR² +0,000, t = +0,22); chữ ký H3 riêng theo clip ỔN ĐỊNH THEO NỬA KHUNG (|t| ≤ 1,10); nghịch lý E9a–E12: bất đối xứng nửa khung có thật ở dH3-từng-nửa (dNN1−dNN2 đuôi med −9,51) nhưng không có trong hiệu delta2-hạt-trung-vị (r = +0,002).** Hướng kiểm 224: **(E13) hồi quy dFrameDelta2 theo R3 từng nửa (R3nn1/R3nn2/R3s11/R3s12, từ halves223-nonotch.json) + delta2 hạt-mạnh (p90/max từng nửa thay vì median); kiểm gợi ý haidang ngược chiều (H2 chi phối, t ≈ 1,89 — dưới ngưỡng).** **KHÔNG kẹp depth** — đã chứng minh mọi hướng sửa đều tệ hơn.
- **W1: 0 VI PHẠM (lần đầu kể từ đợt 221 P1 không có vi phạm).** T4-223 chưa công bố cửa W1 nào trong suốt lượt P1 (windows.md không tồn tại 21:23–21:49Z) — T10/T4 đối chiếu. Hoãn DECODE đúng luật 1 lần (~9 phút, 21:27:38–21:36:47Z). Ghi nhẹ: 0 lần trong W1, 0 lần khi DECODE CÓ.
- **CỜ NGUỒN GỐC (§0.1/§0.2/§0.3): (i) REBOOT giữa lượt mở — #166 chết ~21:17:46Z, #167 mới (btime 1796073466, boot_id `dfdcee41…`); P1 spawn sau reboot, không phép đo nào bị cắt ngang; mọi đo đạc đợt này trên #167. (ii) GAP đổi 21:28Z do T01-223 viết §150 (hợp lệ, khớp §14.2-222 bản parent); ba aggregate KHÔNG ĐỔI từ đầu tới cuối lượt (kiểm cuối 21:49:02Z; kiểm lại sau sự kiện MEMORY.md — vẫn khớp, xem §6). (iii) MEMORY.md BỊ XÓA 3 mục Đợt 219 + Đợt 220 + Đợt 221 lúc ~21:50:55Z (còn 15.228 B / `48bae838`, chỉ còn mục Đợt 222) — P1 chỉ ghi nhận, KHÔNG sửa; parent khôi phục (tiền lệ đợt 222). Tranh chấp tác giả §14.2-221/220 + ngưỡng + chuỗi ENOSPC + tổng điền sẵn CHƯA NGÃ NGŨ — P1 không khẳng định narrative nào, giao T10/parent phán.**
- Keyframe pan: chưa hỗ trợ (pan tĩnh theo clip — tính năng mới, không phải sửa lỗi; giữ như 222).
- Preview capture trực tiếp (A/B bằng trình duyệt thật) vẫn mở như 222.
- **(q) đợt 223 (tính từ aggregate-222 BẢN PARENT 47.705 B / `1f78e6ba`, theo §14.2 (b)-222 — KHÔNG dùng số lượt cron): T10-223 trước 248 → sau 249; điều phối-223 = 250; parent-223 trước 250 → sau 251.**

## Verdict

**CHẤP NHẬN.** Solo 47/47 render + dry-run 51/51 (mở rộng thật — 4 case render mới + 4 assert dry-run mới, gồm A+B solo + track B volume, A+C solo + C pan +1, C solo + pan −1 + clip volume, A solo + pan +1 + clip volume — đều đúng dự đoán từng 0,1 dB ngay lần chạy đầu, không đính chính ngưỡng); gap 2,73 dB không đổi (float == float với 220/221/222, 0 field diff trên 4 đường); nợ đuôi 8/24 đo lại y hệt 222 + thí nghiệm mới E12 cho kết luận HỖN HỢP, PHẦN LỚN ÂM TÍNH NHƯNG PHÂN BIỆT RÕ: **tách delta2 theo nửa khung không thêm gì (R² 0,376 < 0,394; beta hai nửa gần như bằng nhau; hiệu t = −0,10); tương tác hInMed × R3s1 bằng 0 (ΔR² +0,000, t = +0,22); chữ ký H3 riêng theo clip ỔN ĐỊNH THEO NỬA KHUNG (|t| ≤ 1,10) — không có chữ ký nửa-khung mới; nghịch lý E9a–E12 (bất đối xứng nửa khung có thật ở dH3-từng-nửa nhưng không có trong hiệu delta2-hạt-trung-vị, r = +0,002)** — giữ nợ sang 224 với chẩn đoán tinh chỉnh thay vì sửa mò; không đổi code ship; tsc 0 lỗi, vite build PASS, mirror 427/6/0. **GHI NHẬN CHO T10/PARENT XÁC NHẬN: W1 0 vi phạm (T4-223 chưa công bố cửa nào trong suốt lượt P1) + reboot #166→#167 giữa lượt mở (mọi đo đạc trên #167, không phép đo nào bị cắt ngang) + GAP đổi 21:28Z do T01-223 viết §150 (hợp lệ) + MEMORY.md bị xóa 3 mục Đợt 219/220/221 lúc ~21:50:55Z (P1 chỉ ghi nhận, không sửa — xem §0.3) + (q) P1-223: T10-223 248→249 / điều phối 250 / parent-223 250→251.**
