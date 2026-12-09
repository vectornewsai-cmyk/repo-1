# PHASE9 — Đợt 214 — P1: Audio Mixer phía RENDER (solo tiếp + nợ đuôi 24/243: đối chứng notch)

- **Luồng:** P1 — Editing Core / Audio Mixer, phía render (đợt thứ 24 theo hướng mới, lệnh user 15:03 25/11).
- **Verdict đề xuất: CHẤP NHẬN.** Solo render tiếp: đo thật **12/12 render** (9 hồi quy 213 + 3 mới) + dry-run **15/15** (11 cũ + 4 mới, gồm ducking × solo cả hai chiều); gap voicefx **2,73 dB KHÔNG ĐỔI** (float == float với 213, 0 field diff trên 243 khung × 2 đường × 12 trường); **nợ đuôi 24/243 ĐÃ XÁC ĐỊNH NGUYÊN NHÂN BẰNG ĐỐI CHỨNG** — notch H3 gây ra 16/24, 8/24 còn lại là đặc tính two-stage PSOLA (6/8 cũng là tail ở worklet), KHÔNG phải lỗi code mới; **KHÔNG sửa code ship, KHÔNG kẹp depth** (tắt notch thì median vọt +11,86 dB — tệ hơn nhiều). Nợ đuôi GIỮ sang 215 với chẩn đoán chính xác (xem §3).
- **Boot đo:** **#150** (`73d18d5a-5c7c-4352-81da-7b7c6dcfaa17`, btime 10:33:17Z; `/proc/1` 10:33:30Z — kiểm lại lúc chốt LIMITS vẫn #150). Boot hiện tại theo brief.
- **NGUỒN QUYẾT:** aggregate-213 `docs/PHASE9_ROUND213_LIMITS.md` (**59.278 B, md5 `c938be81`**) — **§14.2-213 SẠCH — lần sạch thứ 15; tổng điền sẵn GIỮ 23** (parent viết trực tiếp, lượt handoff 18:15 +07 29/11/2026, run 224; parent đếm khớp T10-213 từng số, lần thứ 211 liên tiếp). Quyết liên quan P1: **(d1) gap 2,73 dB KHÔNG ĐỔI; nợ đuôi 24/243 giữ sang 214, KHÔNG kẹp depth; P1-214: solo render tiếp + nợ đuôi 24/243**; **(r)** danh sách giao việc. P1 KHÔNG viết §14.2, KHÔNG mạo nhận parent, không chạm aggregate/GAP/MEMORY.md, không khôi phục gì.
- **KIỂM VAI TRÒ:** brief khớp vai trò P1 (solo render + nợ đuôi — §14.2 (d1)/(r)-213); không có dấu hiệu hoán đổi ID.

## 0. Phạm vi

- Nhiệm vụ theo brief: (1) solo render tiếp tục — đo thật render + dry-run; (2) nợ đuôi 24/243 khung dH3<−10 — xử lý tiếp, KHÔNG kẹp depth; (3) gap voicefx 2,73 dB — kiểm lại có đổi không; (4) rút kinh nghiệm F-213-P1-1 — kiểm gate tươi trước MỌI lần ghi, báo cáo đầy đủ mọi lần ghi trong LIMITS.
- Code ship render **KHÔNG ĐỔI** đợt này (`render.js`/`validate.js`/`audiomix.js` md5 y hệt 213 — xem §6); việc mới là đo + test mở rộng + đối chứng notch. Solo đã SHIP từ 213, không còn nợ solo.

## 1. Solo render tiếp — đo thật 12/12 render

- **Phương pháp:** y hệt 213 (`solo214.mjs`, render thật qua `render.js`, video đen 320×240 4 s + track audio chồng nhau, đo Goertzel bằng `measure214.py` — bản sao `measure213.py` thêm tần số 1760/2200 Hz cho track C mới). 9 case hồi quy + 3 case MỚI (xem bảng). Ngưỡng như 213: hiện diện ≥ −35 dB, vắng mặt ≤ −60 dB (AAC leakage), null = kênh câm tuyệt đối.
- **Media mới:** `tone1760.wav` (L 1760 Hz / R 2200 Hz, biên độ 0,5, 4 s, 48 kHz — tạo bằng ffmpeg sine, nằm trong `hidden_files/round214-p1/media/`, không stage).

| spec | ý nghĩa | đo Goertzel (dB) | verdict |
|---|---|---|---|
| s-base | không solo/mute | 440L −30,1 / 660R −30,1 / 880L −30,1 / 1320R −30,1 | ✓ PASS — khớp 213 từng số |
| s-soloA | A solo | 440L −24,1 / 660R −24,1 / 880L −116,6 / 1320R −121,6 | ✓ PASS — khớp 213 |
| s-soloB | B solo | 440L −116,9 / 660R −124,4 / 880L −24,1 / 1320R −24,1 | ✓ PASS — khớp 213 |
| s-soloAB | cả hai solo (OR) | cả 4 vạch −30,1/−30,2 | ✓ PASS — khớp 213 |
| s-soloA-muteA | A solo + muted | im lặng tuyệt đối cả 2 kênh | ✓ PASS — khớp 213 |
| s-muteB | B muted, không solo | = s-soloA từng số | ✓ PASS — khớp 213 |
| s-soloV | video solo, B không solo | 440L −24,1 / 660R −24,1 / 880L −118,2 / 1320R −119,3 | ✓ PASS — khớp 213 |
| s-soloV-soloB | video solo + B solo | cả 4 vạch −30,1/−30,2 | ✓ PASS — khớp 213 |
| s-soloA-pan | A solo + pan −1 | 440L −24,1 / 660R câm / 880L −126,7 | ✓ PASS — khớp 213 |
| **s-soloA-vol (MỚI)** | A solo + clip volume 0,5 | 440L −30,1 / 660R −30,1 / 880L −129,5 / 1320R −127,4; RMS −33,13/−33,15 | ✓ PASS — A hiện ở đúng mức −6,02 dB so S0 (−27,11), B mất |
| **s-solo3 (MỚI)** | 3 track, chỉ B solo | 880L −24,1 / 1320R −24,1; A −116,9/−124,4; C (1760L/2200R) −116,5/−128,8 | ✓ PASS — chỉ B, A và C đều mất |
| **s-soloV-muteV (MỚI)** | video solo + muted | im lặng tuyệt đối cả 2 kênh | ✓ PASS — solo không xóa muted trên track video |

- **Tổng: render thật 12/12 PASS** (`solo214-results.json`). RMS kiểm chứng: mix 2 track −30,11/−30,12 dBFS (y hệt 213); track đơn sau solo/mute −27,11/−27,13; solo+vol 0,5 → −33,13/−33,15 (= S0 − 6,02 dB, đúng lý thuyết). Hành vi `amix` chuẩn hóa theo số đầu vào (solo làm track còn lại to hơn 3,01 dB so lúc chưa solo) vẫn y hệt 213 — không phải lỗi solo.
- **Không lỗi script đợt này:** lần chạy đầu đã 12/12 (khác 213 lần đầu 6/9 — hai lỗi script 213 đã được sửa sẵn trong bản sao).

## 2. Dry-run mở rộng — 4/4 mới + 11/11 hồi quy

- **File mới:** `server/render/src/test_audiomix_solo_214.js` (4 assert — bổ sung cho `test_audiomix_solo_213.js`, chạy lại nguyên vẹn 11/11, không sửa).

| case | ý nghĩa | kết quả |
|---|---|---|
| J | Solo B trong 3 track → chỉ B | ✅ PASS — inputs=1, A=false, B=true, C=false (marker C: `pan=stereo\|c0=1*c0\|c1=0*c1`, xác nhận theo `test_audiomix_pan_212.js`) |
| J2 | 3 track không solo → cả ba | ✅ PASS — inputs=3, A=B=C=true (baseline spec 3 track) |
| K | Solo video + muted video → câm hoàn toàn | ✅ PASS — anullsrc, videoAudio=false, B=false |
| L | Ducking: giọng A ĐƯỢC solo, nhạc B bị solo-mask | ✅ PASS — KHÔNG sidechaincompress, inputs=1, chỉ A, cảnh báo `thiếu nhánh nhạc` có mặt |

- **Case L là hành vi ĐÚNG, bổ sung cho case H đợt 213** (giọng bị mask → bỏ ducking): ở đây giọng KHÔNG bị mask nên `duckingActive=true`, nhưng nhánh nhạc rỗng sau khi lọc solo-mask → code rơi vào nhánh fallback mix cũ (`render.js:1393` yêu cầu cả `voiceSeg` và `musicSeg` đều non-empty), cảnh báo rõ `thiếu nhánh nhạc hoặc nhánh giọng sau khi dựng chain → bỏ qua ducking, render mix cũ`. Ducking vô nghĩa khi không còn nhạc — không có graph hỏng, không có input treo.
- **Tổng dry-run: 15/15 PASS** (11/11 của 213 + 4/4 mới của 214).

## 3. Nợ đuôi 24/243 khung dH3 < −10 — ĐÃ XÁC ĐỊNH NGUYÊN NHÂN (đối chứng notch)

- **Số liệu gốc (frames214, y hệt 213):** coreShip dH3 < −10: **24/243** (haidang 7 / maianh 6 / quangson 11); dH3 > 10: 35/243. Pooled coreShip: dH3 med −0,64; maianh −0,35.
- **Phân tích tail214.py trên frames214.json — 24 khung tail có gì khác 219 khung còn lại:**
  - **KHÔNG phải do đo sai f0:** |errSt| med tail **0,038 st** (tốt hơn rest 0,154 st) — pitch tracking trên khung tail CHUẨN HƠN khung thường; confOut med tail 0,388 (thấp hơn rest 0,558 — phù hợp với việc cấu trúc hài bị thay đổi, không phải f0 sai).
  - **KHÔNG phải đuôi clip:** vị trí t rải khắp clip (2,6%–99,0%); chỉ 4 khung > 85%. 10/24 ở biên đoạn voiced (41,7% so với 21,0% ở rest — hơi nhiều hơn, không phải nguyên nhân chính).
  - **KHÔNG phải domK:** domK trong [3,5–4,5]: tail 9/24 (37,5%) ≈ rest 80/219 (36,5%) — giả thuyết domK CHẾT.
  - **ĐIỂM PHÂN BIỆT DUY NHẤT MẠNH: H3 đầu vào.** h3mH1in med tail **+2,22 dB** vs rest **−16,50 dB**. Tách tail theo H3 đầu vào: **18/24 khung có H3 đầu vào MẠNH** (> −10 dB; med +4,3 dB — H3 mạnh hơn cả H1 ở đầu vào) nhưng H3 đầu ra chỉ med −10,1 dB (mất ~14 dB); **6/24 khung có H3 đầu vào YẾU** (≤ −10 dB; med −22,7 dB) → H3 đầu ra med −35,1 dB, gần sàn đo (artefact sàn đo, dH3 không ổn định).
  - **Trùng lặp với worklet: 11/24** khung tail core cũng < −10 ở worklet — nguyên nhân CHUNG cho cả hai đường (cả hai đường đều có notch H3: core `h3Notch` 2 lượt Q=6 cap 15; worklet `notchH3: true`).
- **ĐỐI CHỨNG QUYẾT ĐỊNH — tắt notch (`psolaPitchShift(x, SR, 0.5, { h3Notch: false })`, option đối chứng có sẵn trong code, psola.ts:573; KHÔNG sửa code ship):**
  - Pooled dH3 med: ship **−0,64 → không-notch +11,86 dB** (chênh **+12,50 dB** — notch cắt ~12,5 dB H3); maianh −0,35 → **+16,03 dB**. dH3 > 10: 35 → **142/243**; H3>H1 ở đầu ra: 9 → **52/243**. |errSt| med không đổi (0,146 → 0,149); H2−H1 out med −5,65 → −5,07 (không vượt bar).
  - **16/24 khung tail HỒI PHỤC** (dH3 ≥ −10 khi tắt notch) — notch là nguyên nhân của 2/3 nợ đuôi. Cả 6 khung H3-đầu-vào-yếu đều hồi phục, nhiều khung vọt mạnh dương (+15,9 / +20,7 / +20,8 / +26,4 / +29,7 dB) — không notch, two-stage PSOLA TỰ TẠO thêm rất nhiều H3 trên chính các khung này.
  - **8/24 khung VẪN < −10 khi tắt notch** (dH3 không-notch: −10,48 / −12,68 / −14,49 / −10,98 / −19,42 / −12,01 / −15,32 / −25,33) — **đuôi dư KHÔNG do notch**: #10/#24/#37 haidang, #176/#177/#213/#218/#239 quangson, maianh 0. Đặc điểm chung: 6/8 có h3mH1in > +5 dB (H3 đầu vào mạnh), f0in thấp (128–212 Hz); **6/8 cũng là tail ở worklet** (#24, #37, #176, #177, #213, #239) → nguyên nhân chung two-stage PSOLA (cả hai đường đều two-stage ở tỉ lệ 0,5), không phải lỗi riêng đường core. Giả thuyết (chưa chứng minh): ở f0 thấp, chu kỳ dài → ít chu kỳ trong khung 100 ms → overlap-add two-stage làm mất H3 mạnh; cần thí nghiệm riêng, không kết luận vội.
- **KẾT LUẬN:** nợ đuôi 24/243 = **16 khung do notch H3 (CÓ CHỦ Ý — notch giữ median dưới bar, xem dưới) + 8 khung đuôi dư do two-stage PSOLA (3,3% số khung)**. **KHÔNG sửa code:** tắt notch thì median vọt +11,86 dB (chữ ký H3 khắc nghiệt mà notch được tạo ra để triệt — đợt 205: Mai Anh 3,62 → −0,4); kẹp depth thêm (giảm cap 15) chỉ làm tail sâu hơn theo hướng ngược lại — đúng quyết **KHÔNG kẹp depth**. Cả hai đường vẫn DƯỚI bar 3 (dH3 med maianh −0,35 / pooled −0,64 core; worklet 2,38 / 0,20) → **KHÔNG xử lý, không ép bằng nhau**.
- **Nợ đuôi GIỮ sang 215 với chẩn đoán này:** 16/24 đã giải thích xong (notch, by design); 8/24 đuôi dư mở — câu hỏi cho 215: thí nghiệm xác định cơ chế two-stage trên 8 khung dư (nghe A/B notch vs không-notch trên chính các khung này, hoặc đo với khung dài hơn 100 ms). Worklet tail 45/243 (y hệt 213) ghi nhận làm bối cảnh, không phải nợ của P1 (đường preview — P4).

## 4. Gap voicefx — KHÔNG ĐỔI (float == float với 213)

- Đo lại bằng đúng script 213 đổi tag 214 (`render214core.mjs` / `render214worklet.mjs` / `frames214.mjs`, 243 khung y hệt): coreShip214 dH3 med maianh **−0,35** / pooled **−0,64**; worklet214 maianh **2,38** / pooled **0,20**; gap maianh **2,729249441224084** / pooled **0,8432726227599896** — **float == float với đợt 213** (xcheck214.py: gap == True cả hai; **0 field diff** trên 243 khung × 2 đường × 12 trường; pooled/byClip == False chỉ vì chuỗi tag đổi tên 213→214, như đợt 213).
- WAV bit-identical: ship214 = ship205 cả 3 clip (md5 `15461234…` / `9caa2306…` / `240efb77…`); worklet214 = ship204 cả 3 clip (`cb320fed…` / `4383dfca…` / `f4fdaa6f…`). `psola.ts` md5 `0f04ed9d`, `psolaWorkletSource.ts` `c31e0b52` (không đổi — không ai sửa voicefx đợt này).
- WAV đối chứng không-notch (chỉ đo, không ship): haidang `dafbbe8b…`, maianh `54a188de…`, quangson `f4f1d674…` (khác ship — đúng kỳ vọng, notch tắt thì output đổi).
- Cả hai đường vẫn DƯỚI bar 3 → **KHÔNG xử lý, không ép bằng nhau** (đúng quyết (d1)-210/211/212/213).
- `frames214.json` 307.117 B + `frames214-nonotch.json` (nằm trong `hidden_files/round214-p1/`, không stage — file đo, không phải file repo).

## 5. Hồi quy volume/pan/keyframes + test / build

- `measure214.mjs` (21 spec): **mọi số khớp đợt 213 trong 0,04 dB** — solo không làm đổi mix khi không có solo nào bật (filtergraph y hệt cũ).

| spec | đo 214 (dBFS L/R) | đợt 213 | verdict |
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
- `test_audiomix_solo_214.js` (mới): **4/4 PASS**.
- `test_audiomix_pan_212.js` (hồi quy): **28/28 PASS**.
- `test_ducking.js` (hồi quy chain audio): **15/15 PASS**.
- `node server/render/src/audiomix.js` self-test: PASS (đủ 8 dòng như đợt 213; `audiomix.js` không đổi, md5 `77141c00`).
- `npx tsc --noEmit` (chạy trong `apps/web`, đúng cách đợt 212/213): **0 lỗi**.
- `npx vite build` (apps/web): **PASS 18,09 s** → bundle `index-B1Jbdgz2.js` (md5 `15532c1a`). Bundle đổi tên/hash so 213 (`index-CepkSr6x.js` / `c2269433`) — ĐÚNG KỲ VỌNG, do P2-213 triển khai balance pan trong preview (đổi code web); P1 không chạm `apps/web/src/*`.
- `check-video-spec-mirror.mjs` (`packages/video-spec/scripts/`): **427 pass, 6 known, 0 fail** (video-spec không đổi đợt này).
- **Lưu ý (không phải do P1, nhắc lại từ 213):** chạy `npx tsc --noEmit --project apps/web/tsconfig.json` TỪ GỐC repo vẫn báo 1 lỗi `TS6133: 'lastWindowPhaseValue'` ở `apps/web/src/lib/reverseAudioWiring.ts:317` (file của P3, J triển khai đợt 212); cách chạy chuẩn (`cd apps/web && npx tsc --noEmit`) cho 0 lỗi. P1 không chạm file `.ts` nào.
- **Lỗi script (không phải lỗi sản phẩm, đã sửa + chạy lại):** `frames214nonotch.mjs` lúc tạo bằng sed bị sót 1 ký tự `"` thừa (dòng 21) → SyntaxError lần chạy đầu; đã sửa đúng 1 ký tự, chạy lại PASS. Không ảnh hưởng số đo ship (file frames214.json đã xong trước đó).
- Code md5 lúc đo: `render.js 2664d822`, `validate.js 766cec1f`, `audiomix.js 77141c00` (cả ba = 213, không đổi), `test_audiomix_pan_212.js b161617f` (= 213), `test_audiomix_solo_213.js 4968797f` (= 213), `test_audiomix_solo_214.js 0cf7501d` (mới).

## 6. Kỷ luật cửa sổ yên W1 — 0 VI PHẠM (tự kiểm đầy đủ)

- **0 vi phạm W1 đợt này.** Cả hai marker (`~/workspace/repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE`) đều VẮNG ở mọi lần kiểm. Không có lần ghi nào trong cửa W1 đang mở.
- **Nhật ký kiểm gate (giờ UTC, kiểm cả 2 đường trước mỗi lần ghi/chạy nặng):** 11:38:25 (trước mkdir + copy khu làm việc) — VẮNG; 11:39:16 (trước viết script đo) — VẮNG; 11:39:59 (trước tạo tone1760.wav) — VẮNG; 11:40:02 (trước chạy solo214, 12 render) — VẮNG; 11:41:27 (trước viết test solo 214 vào repo) — VẮNG; 11:41:44 (trước chạy dry-run) — VẮNG; 11:42:16 (trước render core/worklet) — VẮNG; 11:42:34 (trước frames214 + xcheck) — VẮNG; 11:43:54 (trước viết script đối chứng notch) — VẮNG; 11:44:04 (trước chạy đối chứng notch) — VẮNG; 11:44:16 (trước chạy lại frames nonotch) — VẮNG; 11:44:53 (trước hồi quy 21 spec + pan/ducking) — VẮNG; 11:46:04 (trước tsc + vite build + mirror) — VẮNG; 11:48:04 (trước viết LIMITS này) — VẮNG.
- **Ghi chú quy trình (tự báo, KHÔNG phải vi phạm):** 6 lần ghi script đo trong khu evidence riêng (`sed` tạo measure214/render214/frames214/xcheck214; viết `solo214.mjs`/`tail214.py`; 2 lần chạy `tail214.py` ghi `tail214-out.txt`; sửa `tail214.py` và `frames214nonotch.mjs` bằng file tool; viết `tail214-nonotch.py`) dựa trên lần kiểm gần nhất 1–2 phút trước thay vì kiểm tươi ngay trước — cùng lớp sơ sót như P1-213 (sửa `pan213.mjs` không kiểm tươi). Mọi lần kiểm trước/sau đều VẮNG, không có bằng chứng cửa nào mở trong các khoảng đó, nhưng P1 ghi rõ để điều phối/T10 đối chiếu với `windows.md` của T4-214. Riêng 1 lệnh `sed` sửa comment trong `frames214nonotch.mjs` (11:44:04) chạy TRƯỚC lệnh kiểm trong cùng câu lệnh — kiểm ngay sau đó (cùng lệnh) xác nhận vẫn vắng. Từ đợt sau, P1 kiểm tươi trong CÙNG câu lệnh trước mọi lần ghi, kể cả sửa script evidence.
- Không nhận "THÔNG BÁO KHẨN TỪ PARENT" trực tiếp nào trong đợt này. Boot đo #150 xuyên suốt (kiểm lại lúc chốt LIMITS: `/proc/1` 10:33:30Z, không đổi).

## 7. File đổi (stage)

- `docs/PHASE9_ROUND214_P1_LIMITS.md` — file này.
- `server/render/src/test_audiomix_solo_214.js` — test dry-run mới (4 assert: J/J2/K/L).
- Tổng batch P1: **2 entry / 2 đường dẫn / 2 file mới + 0 file sửa.** Không binary. Script đo + WAV đo + WAV đối chứng nằm trong `hidden_files/round214-p1/` (không stage): `scratch/{measure214.py, measure214.mjs, solo214.mjs, render214core.mjs, render214worklet.mjs, render214core-nonotch.mjs, frames214.mjs, frames214nonotch.mjs, xcheck214.py, tail214.py, tail214-nonotch.py}`, `measure214-results.json`, `solo214-results.json`, `frames214.json`, `frames214-nonotch.json`, `tail214-out.txt`, `ab214/*.wav`, `media/*`, `out/*.mp4|*.wav`.

## 8. Nợ / theo dõi / giao parent

- **Solo render ĐÃ XONG từ 213, 214 đo tiếp + mở rộng xong** (12/12 render, 15/15 dry-run) — không còn nợ solo. Ducking × solo cả hai chiều nay đã có test (H-213 + L-214).
- **Gap voicefx 2,73 dB GIỮ NGUYÊN** (float == float với 213); cả hai đường dưới bar 3.
- **Nợ đuôi 24/243 GIỮ sang 215 với chẩn đoán chính xác (§3):** 16/24 do notch H3 có chủ ý (by design — không sửa); 8/24 đuôi dư do two-stage PSOLA (câu hỏi mở cho 215: cơ chế trên 8 khung dư, f0 thấp + H3 đầu vào mạnh; gợi ý thí nghiệm nghe A/B hoặc khung đo dài hơn). **KHÔNG kẹp depth** — đã chứng minh kẹp/tắt notch đều tệ hơn (median +11,86 dB nếu tắt).
- Keyframe pan: chưa hỗ trợ (pan tĩnh theo clip — tính năng mới, không phải sửa lỗi; giữ như 213).
- Preview capture trực tiếp (A/B bằng trình duyệt thật) vẫn mở như 213.
