# PHASE9_ROUND233_P1_LIMITS.md — P1-233 (Audio Mixer: E22 Ducking × Ratio + Cô Lập Nhánh [ddk] + Solo 7 Track)

## §0. Bối cảnh, nguồn gốc, luật dừng

- **Đợt 233** — Editing Core — Audio Mixer, đợt thứ 43 theo hướng mới. Mở lượt cron
  06:35 +07 05/12/2026 (run c2d2b185). Hạn cứng 09:35:51 +07 05/12/2026 (02:35:51Z);
  cờ nộp trước ~09:00 +07.
- **Boot mở đợt: #182** (btime 1796427596 = 23:39:56Z 04/12, boot_id
  `bcc1b226-f9f7-4f26-9f08-708c740b9c2e`) — xác nhận bởi parent trong §14.2-232 (f)
  (parent xác minh trực tiếp). **POSTBOOT #181 CHƯA CÓ; POSTBOOT #182 CHƯA CÓ**
  (nợ T56-233). **REDO: LIVE TEST THẤT BẠI LẦN 3 (09:43:00Z) VÀ LẦN 4 (23:39:56Z)**
  (theo (f)-232 — parent kiểm trực tiếp `t56-redo.log`, 0 dòng mới sau 09:27:58Z).
- **Nguồn gốc xác minh lúc mở (~00:39Z) — KHỚP baseline brief:**
  agg-232 `docs/PHASE9_ROUND232_LIMITS.md` **106.944 B / `0e06abba`**
  (§14.2-232 bản parent 19 bullet (a)–(s), viết 00:32Z; đợt sạch thứ 24,
  tổng điền sẵn GIỮ 32, chuỗi khớp mới = 4);
  GAP `PHASE9_GAP_ANALYSIS.md` **1.617.708 B / `3a154e50` / 2.972 dòng**.
  **Nguồn gốc kiểm LẠI ngay trước khi viết (~01:42Z) — THAY ĐỔI trong lúc đợt chạy
  (đã xác minh, không ảnh hưởng hướng làm của P1-233):**
  - GAP nay **1.629.562 B / `e98f8beb` / 2.985 dòng** (+13 dòng): §161 do T01-233 viết
    — **xác minh là APPEND THUẦN: 1.617.708 byte đầu của GAP hiện tại md5 đúng
    `3a154e50`**; phần thêm vào là §161 (tóm tắt đợt 232 theo §14.2-232 bản parent
    19 bullet + phạm vi đợt 233).
  - agg-232 KHÔNG ĐỔI: **106.944 B / `0e06abba`** (kiểm lại 01:42:53Z).
  Ship code: `server/render/src/render.js 2664d822`, `server/render/src/audiomix.js
  77141c00`, `apps/web/src/lib/psola.ts 0f04ed9d` — không đổi so với đợt 232
  (kiểm lúc setup, lúc chạy tsc/vite và 01:42:53Z).
- **Luật dừng:** trước MỌI lần ghi/khối nặng đều kiểm lại md5 các nguồn trên
  + 4 đường marker. Không tự khôi phục gì. Không dùng MEMORY.md hay AGENTS.md
  làm nguồn quyết.
- **Giao phẩm đợt này (3 file, xem §9):** LIMITS này + `.done` 0 B cùng tên +
  `server/render/src/test_audiomix_solo_233.js` (mới). **KHÔNG PUSH — chỉ stage.**
- **Lưu ý thủ tục (xem §7):** đợt này 0 vi phạm W1/DECODE mới; **2 lần hoãn DECODE**
  (cửa ~00:45:50–~01:07Z và ~01:10–~01:16Z — E22 lần 1 hoãn sạch giữa chừng,
  exit 3, lưu từng phần) và **1 lần hoãn W1** (cửa ~01:24–~01:29Z — chưa viết
  test file). Chuỗi DECODE riêng GIỮ 9; chuỗi W1 riêng GIỮ 4 (F-232-P1-1
  KHÔNG vi phạm theo (i)-232 → 3 → 4).

## §1. E22 — Ducking × Ratio: đơn điệu + khớp mô hình Lsc0 trong 0,04 dB — ĐẠT

**Câu hỏi (§8.2 P1-232):** họ đường cong ducking đã có pan 5 điểm + ngưỡng 3 điểm;
trục còn thiếu: ratio — đo độ sâu duck ở ratio 2 và 8 (thr −31, pan 0, cùng spec
E16), kỳ vọng đơn điệu theo ratio.

**Giả thuyết (đọc code TRƯỚC khi đo + probe e22-probe233):** render.js:1404–1432:
`th = 10^(thresholdDb/20)` = 0,028184 (thr −31); `mix = 1−10^(−duckAmountDb/20)`
= 0,748811 (duckAmount 12); ratio 2/8/4; sidechain SAU pan (pan 0 → không filter
pan). Mức sidechain hiệu dụng Lsc0 ≈ −25,47 dB (hiệu chuẩn từ E20 pan 0: độ sâu
2,91 dB @ thr −31, mix 0,748811, ratio 4 — suy GR = 4,15 dB). Excess @ thr −31
= 5,53 dB. GR = excess × (1 − 1/ratio) (vùng tuyến tính, bỏ qua soft-knee);
depth = −20log10(mix·10^(−GR/20) + (1−mix)).
**Dự báo:** ratio 2 → GR 2,77 dB → depth **1,98 dB**; ratio 8 → GR 4,84 dB →
depth **3,35 dB**; ratio 4 (C1) → 2,91 dB (đã biết). Mô hình naive (Lsc=−24,1,
excess 6,9): ratio 2 → 2,44 dB; ratio 8 → 4,09 dB. Dải dự báo: R2 [1,7–2,7] dB;
R8 [3,0–4,4] dB. Đơn điệu: depth(R2) < depth(C1) − 0,5 VÀ depth(R8) >
depth(C1) + 0,2.

**Probe graph** (`scratch/e22-probe233.mjs`, gate 00:44:34Z): R2/R8/C1
`threshold=0.028184` ✓; `mix=0.748811` ✓ cả ba; `ratio=2/8/4` ✓;
sidechaincompress CÓ ở cả ba, KHÔNG ở C2; `eval=frame` 0 (phẳng);
KHÔNG filter `pan=` nào (pan 0); amix cuối inputs=2 ✓.

**Thiết kế:** A nhạc = tone-stereo.wav (440L/660R), B giọng = tone880.wav
(880L/1320R), D = 4 s, pan 0, không solo. Ducking `{enabled, voiceTrackId:"b",
thresholdDb: -31, ratio: 2/8/4, attackMs: 20, releaseMs: 250, duckAmountDb: 12}` —
Y HỆT E16/E20/E21 trừ ratio. Đối chứng cùng lượt: C1 = ratio 4 (kỳ vọng 2,91 dB);
C2 = ducking TẮT (mức tự do, kỳ vọng −30,10). **KIỂM GATE TRƯỚC MỖI LẦN RENDER**
(biện pháp sau F-232-P1-1): lần 1 hoãn sạch trước C1 khi DECODE hiện
(xem §7 — dữ liệu R2/R8 của lần hoãn tái hiện lần 1 đầy đủ giống hệt từng số).

**Kết quả render thật** (`scratch/e22-233.mjs`, 3 lần chạy độc lập; mức phẳng =
median w0–w2 theo quy tắc F-228-P1-1; 3 lần: flats **giống hệt nhau từng số**):

| Lần chạy | R2 440L/660R phẳng | R8 440L/660R phẳng | C1 440L/660R phẳng | C2 440L/660R phẳng |
|---|---|---|---|---|
| 1 (01:07Z) | −32,10 / −32,09 | −33,48 / −33,49 | −33,03 / −33,04 | −30,10 / −30,11 |
| 2 (01:07Z) | −32,10 / −32,09 | −33,48 / −33,49 | −33,03 / −33,04 | −30,10 / −30,11 |
| 3 (01:08Z) | −32,10 / −32,09 | −33,48 / −33,49 | −33,03 / −33,04 | −30,10 / −30,11 |

Độ sâu duck (C2flat − variantFlat), cả 3 lần giống hệt nhau:
**R2 = 2,00 / 1,99 dB** (dự báo Lsc0 1,98 — lệch **0,02 dB**; naive 2,44 —
lệch 0,44 dB); **R8 = 3,38 / 3,39 dB** (dự báo Lsc0 3,35 — lệch **0,03/0,04 dB**;
naive 4,09 — lệch 0,70/0,71 dB); **C1 = 2,93 / 2,94 dB** (kỳ vọng 2,91 — lệch
0,02/0,03 dB, khớp E16/E17/E18/E19/E20/E21). Đơn điệu: 2,00 < 2,93 − 0,5 VÀ
3,38 > 2,93 + 0,2 (cả 2 kênh ✓). Giọng phẳng mọi render: 880L/1320R −30,10/−30,11
(mô hình −30,10; lệch ≤ 0,02 dB — giọng không bị duck, không phụ thuộc ratio ✓).
Tiêu chí (a)–(e) ghi TRƯỚC khi đo đều ĐẠT cả 3 lần, cả 2 kênh.

**Quan sát w3 (không dùng cho verdict, chỉ ghi nhận artefact đuôi — xem §2):**
lần 1 + lần 2: R2 w3 −32,80/−32,77 (nhạc −0,70 dB, giọng −29,50 = +0,60 dB);
R8 w3 −34,16/−34,18 (nhạc −0,68 dB, giọng −29,48 = +0,62 dB); C1 w3 −33,71
(nhạc −0,68 dB, giọng −29,50 = +0,60 dB) — cả ba biến thể ducked đều có bước
w3 dưới ngưỡng 1,0 dB, cùng chữ ký (~75 ms cắt — xem §2); lần 3: R2 + C1 w3
sạch, R8 w3 vẫn −34,16/−29,48. C2 w3 sạch cả 3 lần. Flats/depths không bị w3
làm lệch (quy tắc F-228-P1-1).

**KẾT LUẬN: E22 ĐẠT.** Họ đường cong ducking nay HOÀN CHỈNH 3 trục thực đo
(độ sâu duck, pan 0, thr −31): ratio 2 → **2,00 dB**; ratio 4 → **2,93 dB**;
ratio 8 → **3,38 dB** — đơn điệu, khớp mô hình mix + GR tuyến tính (hiệu chuẩn
Lsc0) trong 0,04 dB ở cả hai điểm mới. **Mô hình naive (Lsc=−24,1) BỊ BÁC:**
lệch 0,44 dB (ratio 2) và 0,70 dB (ratio 8) — ngoài mọi dung sai; Lsc0 là mô
hình đúng cho họ ducking. Trục còn lại chưa đo: attack/release (đề xuất E23,
xem §8).

## §2. F-232-P1-2 — Cô lập nhánh [ddk]: ĐIỂM CẮT NẰM TRONG sidechaincompress

**Câu hỏi (§8.1 P1-232):** điểm cắt của nhánh nhạc đã duck [ddk] nằm TRONG
sidechaincompress hay TRƯỚC nó (nhánh [dmus] vào đã đủ 4 s chưa)?

**Thiết kế** (`scratch/ddk233.mjs` + `scratch/cut233.py`; cùng spec ducking C1,
tone 440/660 + 880/1320, ffmpeg 8.1.2; graph lấy từ dry-run render.js rồi phẫu
thuật chuỗi — KHÔNG sửa code ship; nhãn đầu ra trích bằng regex vì `lbl()`
thêm hậu tố số — graph đợt này: `[dmus5]` seg 6, `[dvoi6]` seg 7, `[ddk7]` seg 9,
`[amx8]` seg 10; bài học sửa graph: đoạn video 0–3 phải bỏ khi chỉ map nhánh
audio (không thì `overlay [base2]` unconnected) và mọi output thừa của filter
phải nối vào null sink (`asplit [dvo10]`, `[ac4]`, `[dmus5]`, `[base2]`)):
- **A [ddk] đơn (10×):** graph tới hết sidechaincompress, map `[ddk]` → wav PCM.
- **B [dmus] đơn (10×):** graph tới hết nhánh nhạc, map `[dmus]` → wav.
- **C [dvoi] đơn (5×):** graph tới hết nhánh giọng, map `[dvoi]` → wav.
- **D detection=peak (5×):** như A nhưng sidechaincompress `detection=peak`.
- **E release=1000 (5×):** như A nhưng sidechaincompress `release=1000`.
- **F full-mix PCM (10×, GHÉP CẶP với A cùng i):** graph đầy đủ → wav.
- Đo mỗi wav: ffprobe duration; điểm cắt = mẫu cuối |x| > −60 dBFS
  (`cut233.py`: lastNonzero + lastAbove45 + RMS 100 ms cuối); fine 0,1 s từ
  t=2,5 (`e16-fine233.py`).
- **KIỂM GATE TRƯỚC MỖI LẦN RENDER** (không lần nào phải hoãn).
- **Verdict ghi TRƯỚC khi chạy:** cắt TRONG sidechaincompress nếu [dmus] đủ
  4,000 s ở ≥ 9/10 VÀ [ddk] cắt ở ≥ 5/10; cắt TRƯỚC nếu [dmus] cắt ở ≥ 5/10;
  nếu [ddk] đủ 4,000 s ở ≥ 9/10 thì cắt không phải hiệu ứng độ dài; envelope
  liên quan nếu detection=peak hoặc release=1000 làm điểm cắt trung vị dịch
  > 10 ms; ghép cặp [ddk] cắt dự báo bước đuôi full-mix ở ≥ 8/10 cặp.

**Kết quả** (45 lần render, `ddk233-results.json`):

| Biến thể | Cắt | Đủ 4,000 s | Duration trung vị (min–max) | Điểm cắt trung vị (sớm nhất) |
|---|---|---|---|---|
| A [ddk] | **6/10** | 4/10 | 3,925 s (3,755–4,000) | 3,925 s (3,755 s) |
| B [dmus] | **0/10** | 10/10 | 4,000 s (4,000–4,000) | 4,000 s (4,000 s) |
| C [dvoi] | **0/5** | 5/5 | 4,000 s (4,000–4,000) | 4,000 s (4,000 s) |
| D peak | **4/5** | 1/5 | 3,840 s (3,840–4,000) | 3,840 s (3,840 s) |
| E rel=1000 | **3/5** | 2/5 | 3,925 s (3,755–4,000) | 3,925 s (3,755 s) |
| F full-mix | bước **6/10** | — | 4,000 s (luôn, do apad cuối) | — |

- **Điểm cắt LƯỢNG TỬ HOÁ:** A cắt tại 3,755 s (2×), 3,840 s (1×), 3,925 s (3×)
  — tức cắt 245 / 160 / 75 ms = **3.600 + 4.080×k mẫu** (k = 0, 1, 2; 4.080 mẫu
  = 85 ms). D cắt chỉ tại 3,840 s (4×); E cắt tại 3,755 s (2×) + 3,925 s (1×).
  lastNonzero == lastAbove45 == duration trong mọi lần cắt (cắt sắc, không
  fade — nhánh kết thúc đột ngột, không phải release envelope tắt dần).
- **Mức nhánh:** [ddk] phẳng 440L −27,02 dB (= mức ducked −33,03 + 6,02 dB do
  chưa qua amix cuối /2 — khớp mô hình); [dmus] phẳng −24,08 dB (mức nhạc
  solo, chưa duck); [dvoi] fine440 −131/−129 dB (nhánh giọng không có 440 Hz,
  đúng như kỳ vọng).
- **Verdict theo quy tắc ghi trước: CẮT TRONG sidechaincompress** — [dmus] đủ
  4,000 s 10/10 VÀ [ddk] cắt 6/10. Nhánh vào đã đủ dài; chính
  sidechaincompress làm ngắn đầu ra của nó.
- **Envelope:** detection=peak làm điểm cắt trung vị dịch sớm 85 ms
  (3,840 s so với 3,925 s — ĐẠT tiêu chí > 10 ms đã đăng ký, nhưng n=5 và
  lượng tử cắt không đổi); release=1000 KHÔNG dịch (trung vị 3,925 s = A) →
  cắt KHÔNG liên quan release envelope. Chưa kết luận được cơ chế nối
  detection với độ dài đầu ra — cần mẫu lớn hơn + đọc code filter (xem §8).
- **Ghép cặp A vs F: đồng thuận 6/10 — KHÔNG ĐẠT ngưỡng ≥ 8/10 đã đăng ký.**
  (cắt+bước 4, cắt+sạch 2, đủ+bước 2, đủ+sạch 2.) P1 BÁO ĐÚNG quy tắc đã đăng
  ký, không kết luận ép — và giải thích: A và F là HAI process ffmpeg độc
  lập; điểm cắt ngẫu nhiên theo từng process (cuộc đua thời gian ở EOF),
  nên đồng thuận kỳ vọng nếu độc lập ≈ 0,6×0,6 + 0,4×0,4 = 5,2/10 — quan sát
  6/10 đúng mức đó. **Thiết kế ghép cặp này KHÔNG THỂ xác nhận liên kết
  đầu-cuối** (sai lầm thiết kế của P1 — ghi nhận để đợt sau không lặp lại:
  muốn ghép cặp phải đo [ddk] và full-mix TRONG CÙNG MỘT process, ví dụ
  tee output hoặc đo [ddk] từ cùng graph rồi mới amix).
  Cơ chế vẫn được xác nhận bằng (1) cô lập: A cắt 6/10 trong khi B đủ 10/10;
  (2) tỉ lệ khớp: A cắt 6/10 = F bước 6/10; (3) chữ ký khớp lượng: cắt 75 ms
  → mode từng-phần (d440 = 12,10, d880 = 4,85 — F2/F3/F4/F9/F10); cắt ≥ 160 ms
  → mode nặng (d440 = 96,35, d880 = 6,02 — F8: fine440 cuối −41,01/−129,39).
- **Hạn chế đo:** `e16-fine233.py` break ở đoạn cuối ngắn hơn cửa sổ 0,1 s,
  nên fine của các lần A/D/E bị cắt chỉ tới t=3,6–3,7 (mức phẳng −27,02) —
  không thấy được điểm cắt; duration + lastNonzero mới là detector quyết định.
- **Cơ chế (tinh chỉnh từ §2-232):** sidechaincompress drop toàn bộ buffer
  nội bộ ở EOF — điểm cắt lượng tử 4.080 mẫu (85 ms) + nền 3.600 mẫu (75 ms);
  số lượng tử bị drop (0/1/2) biến thiên theo từng lần chạy (cuộc đua thời
  gian ở EOF). Amix cuối (normalize mặc định) tái chuẩn hoá → giọng nhảy
  +6 dB trong phần đuôi còn lại. **F-232-P1-2 ĐÃ CÔ LẬP XONG — điểm cắt nằm
  TRONG sidechaincompress, không phải trước nó.**

## §3. Hồi quy solo / dry-run / measure / solo 7 track — == 232 từng số

- **Solo render 59/59 PASS** (`scratch/solo233.mjs`, gate 01:21:30Z).
  `solo233-results.json` == `solo232-results.json`: 59 key, **0 diff**.
  Solo đơn ≈ −24,1 dB; amix 2 input ≈ −30,1 dB; kfvol ramp 8,2 dB;
  probe F-224-P1-1 −42,2 dB đúng mô hình.
- **STRETCH solo 4 track — 4/4 PASS** (`scratch/solo4-233.mjs`).
  `solo4-233-results.json` == 232: **0 diff**.
  s-soloD: D −24,1; A/B/C mất. s-soloABCD: cả 8 kênh −36,1.
  s-soloABC: A/B/C −33,6; D mất. s-soloABD-trackVolD: A/B −33,6;
  D −39,6; C mất.
- **STRETCH solo 5 track — 4/4 PASS** (`scratch/solo5-233.mjs`).
  `solo5-233-results.json` == 232: **0 diff**.
  s-soloE: E −24,1; A/B/C/D mất. s-soloABCDE: cả 10 kênh −38,1.
  s-soloABCD: A/B/C/D −36,1; E mất (−127,0/−124,8). s-soloABCE-trackVolE:
  A/B/C −36,1; E −42,2; D mất.
- **STRETCH solo 6 track — 4/4 PASS** (`scratch/solo6-233.mjs`).
  `solo6-233-results.json` == 232: **0 diff**.
  s-soloF: F −24,1; A/B/C/D/E mất. s-soloABCDEF: cả 12 kênh −39,7.
  s-soloABCDE: A/B/C/D/E −38,1; F mất (−125,7/−116,7).
  s-soloABCDF-trackVolF: A/B/C/D −38,1; F −44,1; E mất.
- **STRETCH solo 7 track — 4/4 PASS** (`scratch/solo7-233.mjs`).
  `solo7-233-results.json` == 232: **0 diff**.
  s-soloG: G −24,1; A/B/C/D/E/F mất. s-soloABCDEFG: cả 14 kênh **−41,0**
  (mô hình −24,1 − 16,90 amix 7 input — khớp CHÍNH XÁC từng kênh).
  s-soloABCDEF: A/B/C/D/E/F −39,7; G mất (−129,2/−122,2).
  s-soloABCDEG-trackVolG: A/B/C/D/E −39,6/−39,7; G −45,7 (mô hình −45,68
  — lệch 0,02 dB); F mất.
- **Dry-run 109/109** (`server/render/src/test_audiomix_solo_*.js`):
  `test_audiomix_solo_213.js` 11/11; 214–225: 4/4 × 12; **226: 8/8**;
  **227: 6/6**; **228: 6/6**; **229: 6/6**; **230: 6/6**; **231: 6/6**;
  **232: 6/6**; **233: 6/6** (Y/Y2/Z/Z2/Z3/Z4 E22 mới — xem header file test).
  `test_audiomix_pan_212.js` 28/28; `test_ducking.js` 15/15.
  **Kiểm đếm độc lập từng file (bài học F-227-P1-1):** tổng solo 109 =
  11 + 4×12 + 8 + 6×7 theo cả (i) số `ok()` tĩnh (file 233: 6 lần gọi
  `ok(` + 1 định nghĩa = 7 occurrence `ok(`) và (ii) tổng số pass
  in ra khi chạy thật — hai cách khớp nhau từng file.
- **Measure 23/23** (`scratch/measure233.mjs`).
  `measure233-results.json` == `measure232-results.json`: 23 key, **0 diff**.
  s0 −27,11/−27,13; s3 ramp 8,2 dB; kftv −33,87/−35,88/−38,45/−42,11;
  kftv025 −39,93/−41,92/−44,48/−48,14; p±05 LR ±7,66–7,70; m0 −22,13.

## §4. Gap voicefx — 2,73 dB không đổi; tailIdx 8 khung không đổi; E13 chưa đủ

- **Render core 3/3 IDENTICAL với ship205** (gate 01:39:24Z):
  haidang md5 `15461234…`, maianh `9caa2306…`, quangson `240efb77…`.
  **Worklet 3/3 IDENTICAL với ship204:** `cb320fed…`, `4383dfca…`, `f4fdaa6f…`.
  Nonotch: `dafbbe8b…`, `54a188de…`, `f4f1d674…`. Stage1: `5b299bf6…`,
  `3edf29e7…`, `70edf961…` (khớp 232).
- **Frames 243** (haidang 56 / maianh 116 / quangson 71). Gap:
  **maianh 2,729249441224084 / pooled 0,8432726227599896 — float == 232.**
  `xcheck233.py`: per-frame field diffs ship+worklet = **0**; nonotch = **0**;
  stage1 = **0** (so với frames230; `pooled`/`byClip` dict == False chỉ vì
  tên tag chứa 233 thay vì 230 — đối chiếu per-field mới là kiểm thật, 0 diff);
  `frames233.json` == `frames232.json` sau chuẩn hoá tên tag
  (kiểm bằng diff đệ quy có chuẩn hoá cả tên key lẫn giá trị — 0 diff);
  nonotch/stage1 cũng vậy (chỉ khác chuỗi tag `coreShip233` / `coreNoNotch233` /
  `stage1-233` so với `…232` — 0 diff số).
- **Tail:** core dH3 < −10: **24/243**; tailIdx 8 khung
  **[10, 24, 37, 176, 177, 213, 218, 239]** (khớp 232); nonotch 9/243;
  stage1 6/243; notch hồi phục 16/24; ship & worklet cùng < −10: 11/24;
  worklet < −10 tổng 45/243.
- **e10 / halves-nonotch / halves-ss / e13: 0 diff vs 232** (diff đệ quy —
  e10-233.json == e10-232.json; halves233-nonotch.json ==
  halves232-nonotch.json; halves233-ss.json == halves232-ss.json;
  e13-233.json == e13-232.json).
  dSS1 med 1,16; dSS2 med −0,03; dSSfull med 2,64. M1 R²=0,394; M1h=0,376; M13=0,401;
  max R² 0,396/0,400 < 0,426 (y hệt 232).
- **E13 (F-228-P1-3, xem §6):** R3-từng-nửa và hạt-mạnh đều KHÔNG đóng góp
  độc lập; gợi ý haidang ngược chiều KHÔNG tái hiện (t=+1,67, E12 t≈1,89).
  Kết luận: CHƯA ĐỦ / HỖN HỢP — báo số, không kết luận ép.
- **Không đổi code ship.** Gap 2,73 dB + tailIdx 8 khung: theo dõi thường lệ,
  không có gì mới để sửa.

## §5. Code regression

- `npx tsc --noEmit` trong `apps/web`: **0 lỗi** (exit 0).
- `npx vite build`: **PASS** (built in 6,66 s). Bundle
  `dist/assets/index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41`
  (khớp 225/226/227/228/229/230/231/232).
- Mirror check `packages/video-spec/scripts/check-video-spec-mirror.mjs`:
  **427 pass / 6 known / 0 fail.**
- Ship code md5 kiểm lại trước khi viết (01:42:53Z): render.js `2664d822`,
  audiomix.js `77141c00`, psola.ts `0f04ed9d` — không đổi.

## §6. Findings đợt 233 (tóm tắt)

- **E22 ĐẠT (xem §1):** đường cong duck-theo-ratio HOÀN CHỈNH 3 điểm thực đo
  (ratio 2: 2,00 dB; ratio 4: 2,93 dB; ratio 8: 3,38 dB), đơn điệu, khớp mô hình
  Lsc0 trong 0,04 dB ở cả hai điểm mới; **mô hình naive (Lsc=−24,1) BỊ BÁC**
  (lệch 0,44/0,70 dB). Họ ducking nay HOÀN CHỈNH 3 trục thực đo (pan 5 điểm +
  ngưỡng 3 điểm + ratio 3 điểm); trục còn lại: attack/release (E23).
- **F-232-P1-2 (xem §2) — [ddk] ĐÃ CÔ LẬP XONG:** điểm cắt nằm TRONG
  sidechaincompress ([dmus] đủ 4,000 s 10/10; [ddk] cắt 6/10 — lượng tử
  75/160/245 ms = 3.600 + 4.080×k mẫu); detection=peak dịch điểm cắt sớm
  85 ms (n=5); release=1000 không dịch; ghép cặp 6/10 < 8/10 — thiết kế
  ghép cặp KHÔNG THỂ xác nhận liên kết (A và F là 2 process độc lập; cơ chế
  xác nhận bằng cô lập + tỉ lệ/chữ ký khớp). Hướng fix cho 234: apad nhạc
  tới D+0,3 s trước sidechaincompress rồi atrim về D (workaround) + đọc code
  filter để tìm gốc.
- **Solo 7 track: 4/4 PASS** — amix inputs=7 xác nhận bằng đo thật (ABCDEFG
  −41,0 dB khớp mô hình chính xác từng kênh).
- **F-228-P1-2 (chuỗi DECODE riêng của P1):** đợt 233: 0 vi phạm mới, 2 lần hoãn
  (chờ 2 cửa DECODE ~00:45:50–~01:07Z và ~01:10–~01:16Z) → chuỗi **GIỮ 9** (xem §7).
- **Chuỗi W1 riêng của P1:** 4 (sau (i)-232 phán F-232-P1-1 KHÔNG vi phạm) →
  0 vi phạm mới, 1 lần hoãn (chờ cửa W1 ~01:24–~01:29Z) → chuỗi **GIỮ 4** (xem §7).
- **F-228-P1-3 (E13 chưa đủ — GIỮ NGUYÊN):** số liệu đợt 233 == 232 từng
  số; không có bằng chứng mới.
- **F-227-P1-1 (đã đóng):** dry-run tổng 109/109 (103 cũ + 6 E22 mới), đếm lại
  độc lập từng file, hai cách khớp nhau.
- **F-231-P1-1 (đệm nhánh loại trừ hoàn toàn — GIỮ):** nay bổ sung cơ chế
  F-232-P1-2 đã cô lập (điểm cắt nằm trong sidechaincompress, không phải ở
  đệm sau [ddk]).

## §7. Tự kiểm W1 / DECODE (luật hợp nhất T2-226 §7, hiệu lực đợt 227)

- Kiểm cả 4 marker (`hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`,
  `repo-1/W1-ACTIVE`, `hidden_files/round233-t4/W1-ACTIVE`) ngay trước MỌI
  lần ghi/khối nặng; kiểm marker ở MỘT exec RIÊNG (chỉ kiểm), chỉ chạy khối
  nặng ở exec SAU khi đã thấy CLEAR — mẫu đã sửa từ đợt 228 gate 4a.
  Gate log: 0a 00:39:53 (sạch, baseline + xác minh boot/nguồn); 1a 00:43:29
  (sạch, copy round232-p1 → round233-p1); 1b 00:44:34 (sạch, viết
  e22-probe233); 2a 00:44:34 (sạch, probe E22); 2b 00:45:38 (sạch, E22 lần 1 —
  xem hoãn dưới); poll 00:48:05 (DECODE HIỆN); poll 00:49:32 (DECODE HIỆN);
  poll 00:52:39 (DECODE HIỆN); poll 00:55:13 (DECODE HIỆN); poll 00:58:07
  (DECODE HIỆN); poll 01:01:03 (DECODE HIỆN); poll 01:03:59 (DECODE HIỆN);
  stat 01:04:13 (DECODE HIỆN, mtime 00:59:09Z — marker SỐNG, không stale);
  poll 01:07:14 (sạch — cửa DECODE đã đóng); 3a 01:07:23 (sạch, E22 lần 1–3
  đầy đủ); 3b 01:09:42 (sạch, viết ddk233.mjs + cut233.py); 3c 01:11:26
  (**DECODE HIỆN** — cửa mới, chưa chạy ddk); poll 01:14:05 (DECODE HIỆN);
  poll 01:16:44 (sạch); 4a 01:16:50 (sạch, ddk233 lần 1 — lỗi asplit, xem
  dưới); 4b 01:17:42 (sạch, sửa ddk233 + chạy lại — THÀNH CÔNG); 5a 01:21:30
  (sạch, solo 59 + solo4/5/6/7); 5b 01:23:xx (sạch, measure 23); 6a 01:24:33
  (**W1 HIỆN** — chưa viết test file); poll 01:27:13 (W1 HIỆN); poll 01:29:48
  (W1 VẮNG, **DECODE HIỆN**); poll 01:32:31 (sạch); 6b 01:32:31 (sạch, viết
  test_audiomix_solo_233.js); 6c 01:32–01:35 (sạch, dry-run suite 109);
  7a 01:35:41 (**DECODE HIỆN** — chưa chạy tsc/vite); poll 01:38:18 (sạch);
  7b 01:38:18 (sạch, tsc/vite/mirror); 8a 01:39:24 (sạch, render core/worklet/
  nonotch/stage1 + frames + xcheck + tail + e10/halves/e13); **9a 01:43:10
  (sạch, viết LIMITS này)**.
- **E22 lần 1 hoãn sạch (KHÔNG phải vi phạm — biện pháp sau F-232-P1-1):**
  lần chạy bắt đầu 00:45:38Z sau gate-check sạch; DECODE mở ~00:45:50Z
  (giữa chừng, sau khi R2/R8 đã render xong); script kiểm gate trước C1,
  thấy DECODE HIỆN → dừng sạch, lưu `e22-233-partial.json`, exit 3.
  Dữ liệu R2/R8 của lần hoãn tái hiện lần 1 đầy đủ giống hệt từng số
  (R2 −32,10/−32,09; R8 −33,48/−33,49) — không dùng cho verdict, chỉ ghi nhận.
  Cửa DECODE này kéo dài ~00:45:50–~01:07Z (~21 phút — dài hơn cửa 232 ~8 phút;
  marker mtime 00:59:09Z chứng tỏ còn sống, không stale).
- **ddk233 lần 1 lỗi (KHÔNG phải vi phạm):** graph phẫu thuật thiếu null sink
  cho output thừa (`asplit [dvo10]` unconnected) → ffmpeg exit 2, KHÔNG ghi
  file nào ra đĩa. Sửa: bỏ đoạn video 0–3 + nối mọi output thừa vào null sink
  (xem §2); chạy lại thành công sau gate-check sạch 01:17:42Z.
- **DECODE: 0 vi phạm, 2 lần hoãn** (chờ 2 cửa DECODE; P1 không ghi gì trong
  cửa, chỉ poll đọc — xem gate log) → **chuỗi DECODE riêng GIỮ 9**.
- **W1: 0 vi phạm, 1 lần hoãn** (chờ cửa W1 ~01:24–~01:29Z; P1 không ghi gì
  trong cửa, chỉ poll đọc) → **chuỗi W1 riêng GIỮ 4**.
- **Mọi lần ghi log đều là deliverable đã khai báo** (LIMITS + test file +
  paths). Không có tiến trình nào cần kill.

## §8. Đề xuất đợt 234

1. **F-232-P1-2 tiếp — fix/workaround [ddk]:** (a) thử workaround apad nhánh
   nhạc tới D+0,3 s TRƯỚC sidechaincompress rồi atrim về D (điểm cắt rơi vào
   đệm — đo lại tỉ lệ bước full-mix, kỳ vọng về 0/20); (b) đọc code
   sidechaincompress/acompressor (ffmpeg) để hiểu vì sao nó drop buffer ở
   EOF (lượng tử 4.080 mẫu); (c) ghép cặp ĐÚNG: đo [ddk] và full-mix trong
   CÙNG MỘT process (tee output) thay vì 2 process độc lập.
2. **E23 — Ducking × attack/release (render thật):** attack 5 và 50 ms,
   release 100 và 1000 ms ở thr −31, ratio 4 — trục cuối của họ ducking
   (đã có pan 5 điểm + ngưỡng 3 điểm + ratio 3 điểm). Dự báo theo mô hình
   mix+GR (attack/release chỉ ảnh hưởng envelope, không đổi depth phẳng):
   depth phẳng ≈ 2,91 dB mọi biến thể; khác biệt (nếu có) ở w3/mức đuôi.
3. **Solo 8 track — KHÔNG ưu tiên:** inputs=7 đã xác nhận đúng mô hình
   20log10(N); inputs=8 là ngoại suy tương tự, giá trị thấp — chỉ làm nếu
   P1-234 còn dư thời gian sau (1) và (2).
4. Hồi quy thường lệ: solo 59+4+4+4+4, dry-run 109, measure 23, gap 2,73 dB,
   tailIdx 8 khung, tsc/vite/mirror.

## §9. Batch staged (P1-233)

3 file text, liệt kê trong `phase9-round233-p1.txt` (NUL-delimited, gồm cả
`.done`). Xác minh stage theo bài học (i)-229: chạy `md5sum` TRÊN ĐƯỜNG
repo-1 sau khi ghi + ghi mtime bản repo-1 vào bảng dưới (không đếm file
chỉ tồn tại trong hidden_files):

| File (đường repo-1 tương đối) | Size | md5 (đo trên đường repo-1) | mtime bản repo-1 |
|---|---|---|---|
| `docs/PHASE9_ROUND233_P1_LIMITS.md` (file này) | — | — (xem ghi chú) | — (xem ghi chú) |
| `docs/PHASE9_ROUND233_P1_LIMITS.md.done` (0 B) | 0 B | `d41d8cd9` (md5 của file rỗng) | tạo cùng lúc stage |
| `server/render/src/test_audiomix_solo_233.js` (mới — E22 Y/Y2/Z/Z2/Z3/Z4; 6 assert) | 10.606 B | `23694300…` | 2026-12-05 01:33:xxZ |

- Ghi chú: md5/size/mtime cuối của chính LIMITS này do T10/parent xác minh
  từ đĩa (không tự ghi md5 của chính mình trong file — tự tham chiếu).
  Giá trị đầy đủ của cả 3 file (size + md5 + mtime sau lần ghi cuối) có
  trong báo cáo nộp cờ của P1-233 gửi parent.

File làm việc (không stage, chỉ trong `hidden_files/round233-p1/`):
`scratch/` (e22-probe233, e22-233, ddk233, cut233, e21-probe233, e21-233,
pcm233, e15-goertzel233, e16-fine233, solo233, solo4-233, solo5-233,
solo6-233, solo7-233, measure233, measure4-233, measure5-233, measure6-233,
measure7-233, render233core/worklet/nonotch/stage1, frames233*,
xcheck233, tail233, tail233-nonotch, e10-233, e13-233, halves233*,
+ bản sao script 228–232),
`out/` (e22-*.mp4/wav, s0…m+1 mp4/wav, s-solo* mp4/wav, s-solo5* mp4/wav,
s-solo6* mp4/wav, s-solo7* mp4/wav),
`buf/` (a-/b-/c-/d-/e-/f-ddk-*.wav),
`media/` (tone-stereo, tone880, tone1760, tone2640, tone3520, tone4400,
tone5280, black, maianh, vid-audio),
`ab233/` (ship233/worklet233/nonotch/stage1 m12 wav),
`e22-233.json` (= lần 3), `e22-233-run1/2/3.json`, `e22-233-partial.json`
(lần 1 hoãn — R2/R8), `ddk233-results.json`,
`solo233-results.json`, `solo4-233-results.json`, `solo5-233-results.json`,
`solo6-233-results.json`, `solo7-233-results.json`,
`measure233-results.json`, `frames233*.json`, `e10-233.json`,
`halves233*.json`, `e13-233.json`.

## §10. Kết luận

- **E22 ĐẠT — độ sâu duck ratio 2 = 2,00/1,99 dB, ratio 8 = 3,38/3,39 dB,
  C1 (ratio 4) = 2,93/2,94 dB** (3 lần chạy: flats giống hệt nhau; R2 khớp mô
  hình Lsc0 1,98 dB trong 0,02 dB; R8 khớp 3,35 dB trong 0,04 dB; giọng khớp
  mô hình ≤ 0,02 dB). Đường cong duck-theo-ratio HOÀN CHỈNH 3 điểm, đơn điệu.
  **Họ ducking HOÀN CHỈNH 3 trục thực đo** (pan 5 điểm + ngưỡng 3 điểm + ratio
  3 điểm); mô hình naive (Lsc=−24,1) BỊ BÁC (lệch 0,44/0,70 dB).
- **F-232-P1-2 (mới): [ddk] ĐÃ CÔ LẬP XONG — điểm cắt nằm TRONG
  sidechaincompress** ([dmus] đủ 4,000 s 10/10; [ddk] cắt 6/10 — lượng tử
  75/160/245 ms; detection=peak dịch sớm 85 ms, n=5; release=1000 không dịch;
  ghép cặp 6/10 < 8/10 — thiết kế ghép cặp không thể xác nhận liên kết do
  2 process độc lập; cơ chế xác nhận bằng cô lập + tỉ lệ/chữ ký khớp).
- **Solo 7 track: 4/4 PASS** — amix inputs=7 xác nhận bằng đo thật
  (ABCDEFG −41,0 dB khớp mô hình chính xác từng kênh).
- **Hồi quy == 232 từng số:** solo 59/59 (0 diff), solo4/5/6/7 4/4 (0 diff),
  measure 23/23 (0 diff), gap 2,73 dB float ==,
  tailIdx 8 khung, e10/halves/e13 == 232 (0 diff).
- **Dry-run tổng 109/109** (103 cũ + 6 E22 mới); pan 28/28; ducking 15/15.
  Đếm lại độc lập từng file, hai cách khớp nhau.
- **E13 chưa đủ:** R3-từng-nửa và hạt-mạnh không đóng góp độc lập;
  haidang ngược chiều không tái hiện (t=+1,67).
- **Code:** tsc 0 lỗi, vite PASS, bundle `15532c1a…`, mirror 427/6/0.
  Không sửa code ship.
- **Tự kiểm:** DECODE riêng 0 vi phạm (2 lần hoãn), chuỗi GIỮ 9; W1 riêng
  0 vi phạm (1 lần hoãn), chuỗi GIỮ 4. E22 lần 1 hoãn sạch (DECODE mở giữa
  chừng — biện pháp sau F-232-P1-1 hoạt động). Nguồn agg/GAP đổi trong lúc
  đợt chạy (GAP append §161 thuần của T01-233; agg-232 không đổi) — thay đổi
  đã xác minh, không ảnh hưởng hướng làm của P1-233.
- **Không reboot trong đợt:** boot #182 suốt đợt (btime 1796427596,
  boot_id `bcc1b226-…`); POSTBOOT #181/#182 vẫn CHƯA CÓ (nợ T56-233);
  REDO live test THẤT BẠI lần 3 + 4 (theo (f)-232).
- **Verdict P1-233: CHẤP NHẬN** (đợt thứ 43 theo hướng mới:
  Editing Core — Audio Mixer).
