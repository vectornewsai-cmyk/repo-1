# PHASE9_ROUND235_P1_LIMITS.md — P1-235 (Audio Mixer: MỞ RỘNG fix [ddk] theo chẩn đoán G + E23 kiểm lại)

## §0. Bối cảnh, nguồn gốc, luật dừng

- **Đợt 235** — Editing Core — Audio Mixer, đợt thứ 45 theo hướng mới. Mở lượt cron
  12:35 +07 05/12/2026 (run c1d8e8b8). Hạn cứng 15:35:51 +07 05/12/2026 (08:35:51Z);
  cờ nộp trước ~15:00 +07.
- **Boot mở đợt: #185** (btime 1796447914 = 05:18:34Z 05/12, boot_id
  `ec88db68-…`) — xác nhận bởi parent (f)-234; **không reboot trong đợt**
  (btime KHÔNG ĐỔI từ lúc mở 06:41Z tới lúc viết LIMITS này 07:17Z).
- **Nguồn gốc xác minh lúc mở (~06:41Z) — KHỚP baseline brief:**
  agg-234 `docs/PHASE9_ROUND234_LIMITS.md` **61.380 B / `3ecd4bd9`**
  (§14.2-234 bản parent THẬT, viết trực tiếp lượt cron 12:35 +07 run c1d8e8b8);
  GAP `PHASE9_GAP_ANALYSIS.md` **1.645.807 B / `9d54ac36` / 3.007 dòng**.
  **Nguồn gốc kiểm LẠI lúc đóng (~07:14Z):** agg-234 KHÔNG ĐỔI
  (61.380 B / `3ecd4bd9`); GAP ĐÃ ĐỔI → **1.662.337 B / `917a7a44…`**
  (T01-235 append §163 — xem §0.1, không phải flip lạ).
  Ship code lúc mở: `server/render/src/render.js ae312256`,
  `server/render/src/audiomix.js 77141c00`, `apps/web/src/lib/psola.ts 0f04ed9d`
  — khớp 234. **Sau fix mở rộng: render.js `4cab2d07…`
  (129.471 B, mtime 06:45:39Z)** — file duy nhất đổi trong ship (xem §1).
- **Luật dừng:** kiểm 6 marker VẮNG ngay trước MỌI lần ghi/khối nặng; kiểm lại
  marker theo từng pha/lần chạy, không chỉ lúc khởi động (quy tắc mới từ 235).
  Không tự khôi phục gì. Không dùng MEMORY.md hay AGENTS.md làm nguồn quyết.
  Không sửa MEMORY.md (ghi nhận: MEMORY.md đổi 2 dòng trong lúc đợt chạy —
  tiến trình ngoài, không phải P1; P1 không đụng tới).
- **Giao phẩm đợt này (5 file, xem §9):** LIMITS này + `.done` 0 B cùng tên +
  `server/render/src/test_audiomix_solo_235.js` (mới, 12 assert) +
  `server/render/src/render.js` (fix [ddk] mở rộng) +
  `server/render/src/DUCKING_LIMITS.md` (§11 mới về fix mở rộng).
  **KHÔNG PUSH — chỉ stage.**
- **Lưu ý thủ tục (xem §7):** đợt này **1 ứng viên vi phạm DECODE tự báo
  F-235-P1-1** (ghi file summary trong cửa DECODE #1) + **1 ứng viên vi phạm
  W1 tự báo F-235-P1-2** (ghi LIMITS này trong cửa W1 #2 — check-then-write
  race do file tool trễ ~73 s sau khi kiểm gate; parent phán cả hai);
  2 lần hoãn DECODE + 2 lần hoãn W1 (đã chờ đúng, 0 lần ghi nào khác trong
  cửa). Chuỗi DECODE riêng của P1: 9 → parent phán; chuỗi W1 riêng: 4 →
  parent phán (xem §7).

### §0.1. GAP đổi trong lúc đợt chạy — T01-235 append §163 (không phải flip)

GAP 1.645.807 B / `9d54ac36` (lúc mở) → 1.662.337 B / `917a7a44…` (lúc đóng).
P1 kiểm trên đĩa lúc 07:14Z: §163 ở dòng 3009, nội dung là tóm tắt đợt 234
theo §14.2-234 bản parent THẬT + giao đợt 235 (theo (s)-234 + §13 agg-234) —
đúng nhiệm vụ T01-235. Ghi nhận thêm: §163 gọi nhiệm vụ P1-235 là "E24
(ducking × attack/release mở rộng) + chẩn đoán G"; brief giao cho P1-235
KHÔNG đặt tên E24 (E23 đã hoàn chỉnh trục ducking cuối ở 234) — P1-235 làm
đúng brief: fix mở rộng + E23 kiểm lại (xem §2), không tự đặt tên E24.
Tên gọi này để parent quyết khi đóng (không ảnh hưởng số đo).

## §1. F-232-P1-2 — Fix [ddk] MỞ RỘNG: ĐẠT (0/10, cặp 10/10) — ĐÓNG

**Fix ship đợt 235 (render.js:1397–1445):** nhánh GIỌNG cũng `apad` tới D+0,3 s
TRƯỚC sidechaincompress (như nhánh nhạc từ đợt 234), `atrim` về D SAU nó
(cùng segment filter, giữ nhãn `[ddk]`); amix cuối atrim riêng về D.
Graph xác nhận bằng dry-run: `[dmus5] …apad=whole_dur=4.3…`,
`[dvoi6] …apad=whole_dur=4.3…` (KHÔNG atrim),
`[ddk7] sidechaincompress=…:mix=0.748811,atrim=0:4`,
`[amx8] …apad=whole_dur=4,atrim=0:4`.

**Cơ chế (đã xác nhận từ 234, code FFmpeg `af_sidechaincompress.c`):**
`activate()` chỉ xuất `nb_samples = min(fifo[0], fifo[1])`, KHÔNG xả fifo thừa
lúc EOF. Chỉ đệm nhạc thì phần rơi vẫn có thể rơi vào vùng [0, D] khi
sidechain (giọng, hết ở D) EOF trước — bằng chứng đợt 234: G đệm cả giọng
→ 0/10 ở đo nhánh, trong khi A chỉ-đệm-nhạc cắt 2/10.

**Tiêu chí verdict — GHI TRƯỚC khi chạy** (trong `ddk235.mjs`, baseline 234:
A cắt 2/10, F bước 1/10, ghép cặp 9/10; G chẩn đoán 0/10 ở đo nhánh):
- FIX MỞ RỘNG ĐẠT nếu A cắt 0/10 VÀ F bước 0/10 VÀ ghép cặp A/F 10/10.
- GIẢM RÕ RỆT nếu A cắt 1–2/10 HOẶC F bước 1–2/10.
- KHÔNG ĐẠT nếu A cắt ≥ 3/10 HOẶC F bước ≥ 3/10.
- Đối chứng A0 (kiểu 234): kỳ vọng cắt ≥ 1/10 (tái hiện lỗi 234). Nếu A0 =
  0/10 thì ghi caveat: không phân biệt được nhân quả.
- B đủ 10/10, V dur 4,300 ± 0,005 + lastNonzero 4,000 ± 0,01.

**Kết quả** (50 lần render, `ddk235-results.json`; cùng spec C1, D=4 s):

| Biến thể | Cắt | Đủ | Duration trung vị (min–max) | Điểm cắt trung vị (sớm nhất) |
|---|---|---|---|---|
| A0 [ddk] đối chứng kiểu 234 | **6/10** | 4/10 | 3,925 s (3,755–4,000) | 3,925 s (3,755 s) |
| A [ddk] fix mở rộng | **0/10** | 10/10 | 4,000 s (4,000–4,000) | 4,000 s |
| B [dmus] | **0/10** | 10/10 | 4,300 s (thiết kế đệm) | lastNonzero 4,000 s |
| F full-mix | bước **0/10** | — | 4,000 s | d440 = d880 = 0,00 cả 10 lần |
| V [dvoi] | **0/10** | 10/10 | 4,300 s (4,300–4,300) | lastNonzero 4,000 s |

- A0 cắt tại 3,755 s (×3), 3,840 s (×2), 3,925 s (×1) — đúng lượng tử cũ
  (75/160/245 ms); 4/10 đủ 4,000 s. A0 cắt NHIỀU HƠN cả A đợt 234 (2/10) —
  cùng graph phẫu thuật như A-234; tỉ lệ cắt dao động theo lượt (233: 6/10,
  234: 2/10, 235-đối-chứng: 6/10). So sánh CÙNG LƯỢT mới là bằng chứng:
  A0 6/10 vs A 0/10, từng cặp i giống nhau.
- Ghép cặp A vs F: đồng thuận **10/10** (đủ+sạch 10, cắt+bước 0, cắt+sạch 0,
  đủ+bước 0). F fine440-cuối −33,04/−33,04 cả 10 lần (y hệt F1 đợt 234).
- **Verdict theo tiêu chí ghi trước: FIX MỞ RỘNG ĐẠT — F-232-P1-2 ĐÓNG.**
  (234: cắt 2/10, bước 1/10, cặp 9/10 → 235: cắt 0/10, bước 0/10, cặp 10/10.)
- **Caveat đo (giữ nguyên từ 234):** đo `[ddk]` bằng graph cắt ngắn KHÔNG hoàn
  toàn đại diện cho `[ddk]` trong graph đầy đủ — số full-mix (F 0/10) mới là
  chuẩn cho sản phẩm; số A (0/10) là cận trên bảo thủ. Lần này A và F đồng
  thuận 10/10 nên caveat không làm thay đổi verdict.
- **Lần chạy 1 HOÃN giữa chừng (xem §7):** ddk235 lần 1 dừng ở F 3 do cửa
  DECODE #1 của P3 mở 06:47:48Z (A0 0/3, A 0/3, F bước 0/2, B 0/2, V 0/2 —
  giữ trong `ddk235-results-partial1.json`); lần 2 chạy lại ĐẦY ĐỦ 50 lần
  sau khi cửa đóng. Số verdict lấy từ lần 2 đầy đủ, KHÔNG gộp lần 1.
- DUCKING_LIMITS.md đã thêm §11 ghi fix mở rộng + số đo (xem §9).

## §2. E23 kiểm lại — PASS, số Y HỆT 234 (fix không đổi độ sâu ducking)

**Dự báo TRƯỚC khi chạy (ghi trong comment render.js):** trong [0, D] tín hiệu
sidechain không đổi (đệm chỉ thêm câm sau D) nên độ sâu phẳng không đổi.

**Kết quả — 1 lần chạy (`e23-235-run1.json`):** PASS cả 5 tiêu chí (a')–(e)
(theo tiêu chí sửa đợt 234, không sửa thêm).
`e23-235-run1.json` **== `e23-234-run2.json` == `e23-234-run3.json`** (JSON
hoàn toàn — kiểm bằng python `==` trên toàn bộ dict).
- Phẳng attack: atk5 **3,21/3,18** — atk20 **2,93/2,94** — atk50 **2,64/2,67** dB.
- Phẳng release: rel100 **2,65/2,67** — rel250 **2,92/2,93** — rel1000 **3,20/3,19** dB.
- Onset w0: atk5 2,71 > atk20 1,83 > atk50 1,01 dB; diễn biến w0–w4 y hệt 234.
- Hồi phục: rel100 w5 (t=3,025 s), rel250 w8 (t=3,100 s), rel1000 w19
  (t=3,375 s); tại t=3,5 s còn lại 0,18/0,18/0,17 dB.
- Giọng phẳng −30,10/−30,11 mọi render giọng 4 s (mô hình −30,10).
- **Kết luận: fix mở rộng TRỰC GIAO với ducking — họ ducking 4 trục vẫn hoàn
  chỉnh như E23 đợt 234; không cần E24.**

## §3. Hồi quy solo / dry-run / measure / solo 7 track — == 234 từng số

- **Solo render 59/59 PASS** (`scratch/solo235.mjs`).
  `solo235-results.json` == `solo234-results.json`: 59 key, **0 diff**.
- **STRETCH solo 4/5/6/7 track — 4/4 PASS** (mỗi loại).
  `solo4/5/6/7-235-results.json` == 234: **0 diff** (mỗi loại).
  s-soloABCDEFG: cả 14 kênh −41,0 (khớp mô hình chính xác từng kênh).
- **Dry-run 130/130** (`server/render/src/test_audiomix_solo_*.js`):
  `test_audiomix_solo_213.js` 11/11; 214–225: 4/4 × 12; **226: 8/8**;
  **227–234: 6/6 × 7 + 9/9 (234)**; **235: 12/12** (9 assert cũ Y/Y2/Z/Z2/Z3/Z4
  + W/W2/W3 chạy lại nguyên vẹn + X/X2/X3 mới: fix mở rộng 2× apad 4.3,
  giọng 3 s vẫn 2× apad 4.3, atk5/rel1000 vẫn 2× apad 4.3).
  `test_audiomix_pan_212.js` 28/28; `test_ducking.js` 15/15.
  Tổng solo 130 = 118 (234) + 12 (235) (đếm độc lập từng file:
  file 235: 12 lần gọi `ok(` — grep xác nhận).
- **Measure 23/23** (`scratch/measure235.mjs`).
  `measure235-results.json` == `measure234-results.json`: 23 key, **0 diff**.
  s0 −27,11/−27,13; s3 ramp 8,2 dB; kftv −33,87/−35,88/−38,45/−42,11;
  kftv025 −39,93/−41,92/−44,48/−48,14; p±05 LR ±7,66–7,70; m0 −22,13.

## §4. Gap voicefx — 2,73 dB không đổi; tailIdx 8 khung không đổi; E13 chưa đủ

- **Render core 3/3 IDENTICAL với ship205** (gate 6a 07:10:34Z):
  haidang md5 `15461234…`, maianh `9caa2306…`, quangson `240efb77…`.
  **Worklet 3/3 IDENTICAL với ship204** (md5 khớp 234).
  Nonotch: `dafbbe8b…`, `54a188de…`, `f4fdaa6f…`. Stage1: `5b299bf6…`,
  `3edf29e7…`, `70edf961…` (khớp 234).
- **Frames 243** (haidang 56 / maianh 116 / quangson 71). Gap:
  **maianh 2,729249441224084 / pooled 0,8432726227599896 — float == 234.**
  `xcheck235.py` (đã sửa baseline: so 235 vs **234**, không phải vs 233 như
  bản sao từ 234 — xem §7): per-frame field diffs ship+worklet = **0**;
  nonotch = **0**; stage1 = **0** (so với frames234; `pooled`/`byClip` dict
  == False chỉ vì tên tag chứa 235 thay vì 234 — đối chiếu per-field mới là
  kiểm thật, 0 diff).
- **Tail:** core dH3 < −10: **24/243**; danh sách 1-based 24 khung
  [2, 3, 11, 25, 27, 33, 38, 63, 103, 107, 112, 147, 150, 175, 177, 178,
  201, 205, 214, 219, 236, 239, 240, 241] — **== 234 từng khung**;
  tailIdx 8 khung [10, 24, 37, 176, 177, 213, 218, 239] (0-based, theo
  logic tail234 — suy ra từ cùng frames, không đổi); nonotch 9/243;
  stage1 6/243; notch hồi phục 16/24; ship & worklet cùng < −10: 11/24;
  worklet < −10 tổng 45/243.
- **e10 / halves-nonotch / halves-ss / e13: 0 diff vs 234** (JSON == từng file).
  dSS1 med 1,16; dSS2 med −0,03; dSSfull med 2,64. M1 R²=0,394; M1h=0,376;
  M13=0,401; max R² 0,396/0,400 < 0,426 (y hệt 234).
- **E13 (F-228-P1-3, xem §6):** R3-từng-nửa và hạt-mạnh đều KHÔNG đóng góp
  độc lập; gợi ý haidang ngược chiều KHÔNG tái hiện. Kết luận: CHƯA ĐỦ /
  HỖN HỢP — báo số, không kết luận ép.
- **Không đổi code ship ngoài fix [ddk] mở rộng (§1).** Gap 2,73 dB + tailIdx
  8 khung: theo dõi thường lệ, không có gì mới để sửa.

## §5. Code regression

- `npx tsc --noEmit` trong `apps/web`: **0 lỗi** (exit 0).
- `npx vite build`: **PASS** (built in 7,08 s). Bundle
  `dist/assets/index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41`
  (khớp 225/226/227/228/229/230/231/232/233/234).
- Mirror check `packages/video-spec/scripts/check-video-spec-mirror.mjs`:
  **427 pass / 6 known / 0 fail.**
- Ship code md5: render.js `4cab2d07` (ĐỔI — fix [ddk] mở rộng, xem §1),
  audiomix.js `77141c00`, psola.ts `0f04ed9d` — không đổi.

## §6. Findings đợt 235 (tóm tắt)

- **F-232-P1-2 ĐÓNG (xem §1): fix [ddk] MỞ RỘNG ĐẠT** — `[ddk]` cắt 0/10
  (234: 2/10), full-mix bước 0/10 (234: 1/10), ghép cặp 10/10 (234: 9/10);
  đối chứng cùng lượt kiểu 234 cắt 6/10 — fix mở rộng là nguyên nhân của 0/10.
- **E23 kiểm lại PASS, số y hệt 234** — fix trực giao với ducking; họ ducking
  4 trục vẫn hoàn chỉnh; không cần E24 (xem §0.1).
- **Solo 7 track: 4/4 PASS** — amix inputs=7 xác nhận bằng đo thật.
- **F-235-P1-1 (mới, tự báo — parent phán):** ghi `ddk235-results.json`
  trong cửa DECODE #1 của P3 (xem §7). Chuỗi DECODE riêng của P1: 9 → parent
  phán. **F-235-P1-2 (mới, tự báo — parent phán):** ghi LIMITS này
  (mtime 07:19:00.468Z) trong cửa W1 #2 của T4 (xem §7) — check-then-write
  race do file tool trễ ~73 s sau khi kiểm gate. Chuỗi W1 riêng: 4 → parent
  phán. W1: 2 lần hoãn (W1 #1 + W1 #2).
- **F-228-P1-3 (E13 chưa đủ — GIỮ NGUYÊN):** số liệu đợt 235 == 234 từng
  số; không có bằng chứng mới.
- **F-228-P1-2 (chuỗi DECODE riêng của P1):** đợt 235: 1 ứng viên mới
  F-235-P1-1, 2 lần hoãn DECODE + 1 lần hoãn W1 → chuỗi **parent phán**
  (xem §7).
- **F-227-P1-1 (đã đóng):** dry-run tổng 130/130 (118 cũ + 12 mới file 235),
  đếm lại độc lập từng file, hai cách khớp nhau.
- **F-231-P1-1 (đệm nhánh loại trừ hoàn toàn — GIỮ):** nay ĐÃ ĐÓNG bằng chứng
  cuối — đệm cả hai nhánh về 0/10 ở cả đo nhánh lẫn full-mix (F-232-P1-2 ĐÓNG).

## §7. Tự kiểm W1 / DECODE (luật hợp nhất T2-226 §7, hiệu lực đợt 227 + quy tắc mới từ 235)

Quy tắc mới từ 235 (parent (h)-234, chấp nhận đề xuất T8-234): kiểm marker
theo từng pha/lần chạy, không chỉ lúc khởi động. P1-235 triển khai:
- `renderSpec` (measure235.mjs + solo4/5/6/7-235.mjs): kiểm gate TRƯỚC mỗi
  lần render VÀ SAU mỗi lần render (cửa mở giữa render → status 3, dừng
  sạch); mọi loop đều abort + lưu từng phần khi status 3.
- `ddk235.mjs` / `e23-235.mjs`: kiểm gate trước MỖI lần render.
- Mọi lần ghi file kết quả đều qua `saveJsonGuarded` (kiểm gate trước khi ghi;
  nếu marker HIỆN thì in JSON ra stdout thay cho ghi file).
- Mọi lần ghi bằng file tool / exec đều có kiểm gate riêng ngay trước trong
  cùng lượt (trừ 2 khe ghi rõ dưới đây).
- Gate log: 0a 06:41:30 (sạch, baseline + boot/nguồn); SETUP 06:43:28 (sạch,
  copy/sed setup); PATCH 06:44:56 (sạch — lần patch đầu KHÔNG ghi gì do
  heredoc nuốt stdin, đã chạy lại ở PATCH2); PATCH2 06:45:16 (sạch,
  gate-abort patches); 1a 06:45:23 (sạch, sửa render.js fix mở rộng);
  1b 06:45:45 (sạch, md5 render.js + dry-run graph — dry-run lỗi do thiếu
  spec, không ghi gì); 1c 06:46:02 (sạch, copy spec + dry-run graph);
  2a 06:46:15 (sạch, viết ddk235.mjs); **ddk235 lần 1 hoãn ở F 3 — cửa
  DECODE #1 mở 06:47:48Z** (xem F-235-P1-1 dưới); poll chờ cửa #1
  06:48–06:55:55 (chỉ đọc); 2b 06:56:22 (sạch, preserve partial1 + guard
  patches); **khe ~1 phút sau 2b** (sửa syntax e23/ddk, ghi 2 file .mjs +
  xcheck — xem caveat dưới); ddk235 lần 2 đầy đủ 06:56:5x–06:57:23Z (ghi
  `ddk235-results.json` 06:57:23.744Z — 14 s TRƯỚC khi cửa DECODE #2 mở
  06:57:38Z); 3a ~06:58:11 (**DECODE #2 HIỆN** — abort, không ghi gì);
  poll chờ cửa #2 06:58–07:01:41 (chỉ đọc); 3b 07:02:03 (sạch, tạo
  test_235.js — lần 1 python fail, không ghi); 3c 07:02:31 (sạch, tạo
  test_235.js thành công); 4a 07:02:39 (sạch, dry-run suite — ghi /tmp only);
  E23/solo/solo4-7/measure 07:04–07:08 (không gate exec riêng — kiểm gate
  nằm trong script: renderSpec trước + sau mỗi render, saveJsonGuarded trước
  mỗi lần ghi file kết quả; KHÔNG lần nào abort → không cửa nào mở trong lúc
  chạy); 5a 07:09:25 (sạch, guard patches gap scripts — 7 file .mjs đã ghi,
  xcheck chưa ghi do python fail ở assert); 5b 07:09:38 (sạch, sửa recursion
  — python fail ở assert đầu, KHÔNG ghi gì); **khe ~1 phút sau 5b** (sửa
  recursion + xcheck baseline, ghi 7 file .mjs + xcheck — xem caveat dưới);
  5c 07:10:23 (sạch, sed xcheck); 6a 07:10:34 (sạch, gap renders);
  6b 07:10:44 (sạch, frames); 6c 07:11:42 (sạch, xcheck + compare — chỉ đọc);
  6d 07:11:47 (sạch, tail + e10); 6e 07:11:53 (sạch, halves + e13 + compare);
  6f 07:12:07 (sạch, tail full — chỉ đọc); 7a 07:12:16 (sạch, tsc);
  7b 07:12:44 (sạch, vite build — ghi dist/); 8a 07:13:03 (sạch, trước viết
  DUCKING §11); **9a 07:14:04 (W1 HIỆN — chờ, không ghi gì)**; poll chờ W1
  #1 07:14–07:17:40 (chỉ đọc); 9b 07:17:47 (sạch — NHƯNG cửa W1 #2 mở
  07:17:56.677Z, 9 s sau khi kiểm, và LIMITS này ghi xong 07:19:00.468Z —
  TRONG cửa #2 → F-235-P1-2, xem dưới); poll chờ W1 #2 07:19:21–07:21:51
  (chỉ đọc); 9c 07:22:01 (sạch, đính chính LIMITS này thêm F-235-P1-2).
- **Cửa DECODE của P3 trong đợt (quan sát bởi P1):** #1 mở 06:47:48Z, đóng
  ~06:55:55Z (~8 phút); #2 mở 06:57:38Z, đóng ~07:01:41Z (~4 phút).
  **Cửa W1 của T4:** #1 mở ~07:14:0xZ, đóng ~07:17:40Z (~3,5 phút);
  #2 mở 07:17:56.677Z, đóng ~07:21:51Z (~4 phút — mở chỉ 16 s sau khi #1 đóng).
- **F-235-P1-1 (DECODE — P1 TỰ BÁO, parent phán):** `ddk235-results.json`
  (bản partial lần 1) ghi lúc **06:47:49.783Z**, tức **1,4 s SAU khi marker
  DECODE-MEASURING xuất hiện (06:47:48.345Z)**. Nguyên nhân: ddk235 lần 1
  phát hiện marker TRƯỚC lần render F 3 và dừng render đúng, NHƯNG khối
  tổng kết cuối script vẫn ghi file `ddk235-results.json` mà không kiểm lại
  gate (lỗi thiết kế — cùng mẫu F-234-T4-10: kiểm mà không cưỡng chế tới
  cùng). Bằng chứng: mtime file 06:47:49.782967856Z (ghi nhận 06:48:16Z);
  wav cuối cùng trước đó `a0-ddk-3.wav` 06:47:46.966Z (TRƯỚC khi cửa mở —
  không render nào chạy trong cửa). File này sau đó đã bị ghi đè bởi lần 2
  đầy đủ lúc 06:57:23.744Z (sạch); nội dung partial được bảo toàn trong
  `ddk235-results-partial1.json` (copy 06:56:22Z, sạch, 9.319 B — cùng size
  với bản ghi trong cửa). Đã sửa ngay: mọi script nay ghi qua
  `saveJsonGuarded` (kiểm gate trước khi ghi, in stdout nếu chặn) — lần 2
  ddk235 + toàn bộ E23/solo/measure/gap sau đó đều dùng cơ chế này, 0 lần
  ghi trong cửa kể từ đó. **Quét mtime cuối đợt (07:13:47Z): KHÔNG file nào
  trong round235-p1 hay 3 file repo-1 có mtime rơi vào cửa #1 hay cửa #2**
  (quét `find -newermt` trên cả hai khoảng cửa).
- **Caveat tự báo (không giấu) — 2 khe ~1 phút không kiểm gate riêng:**
  (i) sau gate 2b 06:56:22Z, exec sửa syntax e23/ddk (~06:57Z) ghi 2 file
  .mjs + xcheck235.py mà không kiểm gate riêng trước; (ii) sau gate 5b
  07:09:38Z, exec sửa recursion + xcheck baseline (~07:10Z) ghi 7 file .mjs
  + xcheck235.py mà không kiểm gate riêng trước. Cả hai khe đều nằm giữa hai
  lần kiểm sạch bao quanh (2b sạch → 3a thấy DECODE #2 HIỆN lúc ~06:58:11Z
  — lưu ý: cửa #2 mở 06:57:38Z, tức TRONG khe (i) hoặc ngay sau nó; 5b sạch
  → 5c sạch 07:10:23Z); quét mtime cuối đợt xác nhận KHÔNG file nào trong
  round235-p1 có mtime trong cửa #2 (06:57:38–07:01:41Z) — các file sửa ở
  khe (i) đều có mtime TRƯỚC 06:57:38Z (ddk235-results.json 06:57:23.744Z
  là muộn nhất). P1 KHÔNG tự phán vi phạm/không vi phạm cho 2 khe này —
  parent phán nếu cần (tiền lệ F-234-P1-1).
- **F-235-P1-2 (W1 — P1 TỰ BÁO, parent phán):** LIMITS này
  (`docs/PHASE9_ROUND235_P1_LIMITS.md`, 26.180 B) có mtime
  **07:19:00.467953444Z**, tức **63,8 s SAU khi marker W1-ACTIVE (repo-1)
  xuất hiện (07:17:56.677347506Z)** — lần ghi rơi TRONG cửa W1 #2 của T4
  (07:17:56Z–~07:21:51Z). Nguyên nhân: kiểm gate 9b 07:17:47Z sạch, nhưng
  lệnh ghi bằng file tool trễ ~73 s mới hạ xuống đĩa (cùng mẫu
  F-234-T7-1/T7-2: check-then-write race do file tool trễ ~2 phút; P1-234
  cũng từng báo khe ~2 phút trước vite build). Nội dung LIMITS không sai —
  chỉ thời điểm ghi vi phạm. P1 phát hiện bằng cách quét mtime sau khi
  stage thử abort (~07:19:21Z thấy W1 HIỆN) và đối chiếu marker mtime.
  Đính chính: LIMITS này đã được sửa lại (thêm mục này + F-235-P1-2 ở §0/§6/
  §10) sau khi cửa #2 đóng, kiểm gate 9c 07:22:01Z sạch — bản đính chính
  KHÔNG thay đổi số đo hay verdict nào, chỉ thêm tự báo vi phạm.
- **W1: 1 ứng viên tự báo (F-235-P1-2), 2 lần hoãn** (chờ cửa W1 #1
  ~07:14–~07:17:40Z và W1 #2 07:17:56–~07:21:51Z; P1 không ghi gì trong cửa
  ngoài lần ghi LIMITS này — xem F-235-P1-2) → **chuỗi W1 riêng parent phán**
  (nền 4 sau 234 — parent đã phán F-234-P2-1/F-234-T9-1 là VI PHẠM ở (i)-234).
- **DECODE: 1 ứng viên tự báo (F-235-P1-1), 2 lần hoãn** (chờ 2 cửa DECODE
  ~06:47–~06:55Z và ~06:57–~07:01Z; P1 không render/ghi gì trong cửa sau khi
  sửa saveJsonGuarded, chỉ poll đọc) → **chuỗi DECODE riêng parent phán**
  (nền 9 sau 234 — parent đã phán F-234-P1-1 là VI PHẠM ở (h)-234).
- **Mọi lần ghi log đều là deliverable đã khai báo** (LIMITS + test file +
  paths + fix render.js + §11 DUCKING_LIMITS.md). Không có tiến trình nào
  cần kill. Không reboot trong đợt.

## §8. Đề xuất đợt 236

1. **Họ ducking đã hoàn chỉnh + [ddk] đã về 0 — chuyển chủ đề P1-236:**
   theo thứ tự user (hiệu suất / AI Director — xem GAP §-1) hoặc solo 8 track
   nếu còn dư (inputs=8 ngoại suy từ 20log10(N), giá trị thấp — chỉ làm nếu dư
   thời gian). F-232-P1-2 ĐÃ ĐÓNG, không còn nợ ducking.
2. **Caveat chưa đo:** fix [ddk] mới chứng minh ở spec C1 (D=4 s, giọng 4 s
   và 3 s ở assert X2 dry-run — chưa đo render thật giọng ngắn/D khác);
   nếu 236 còn ở Audio Mixer thì đo thêm giọng 2 s + D=8 s (đệm tính theo D
   nên kỳ vọng vẫn 0/10, cần đo thật).
3. Hồi quy thường lệ: solo 59+4+4+4+4, dry-run 130, measure 23, gap 2,73 dB,
   tailIdx 8 khung, tsc/vite/mirror. **Giữ cơ chế saveJsonGuarded + kiểm gate
   theo từng pha/lần chạy** (đã chứng minh chặn được 2 cửa DECODE ở 235).

## §9. Batch staged (P1-235)

5 file text, liệt kê trong `phase9-round235-p1.txt` (NUL-delimited, gồm cả
`.done`). Xác minh stage theo bài học (i)-229: chạy `md5sum` TRÊN ĐƯỜNG
repo-1 sau khi ghi + ghi mtime bản repo-1 vào bảng dưới (không đếm file
chỉ tồn tại trong hidden_files):

| File (đường repo-1 tương đối) | Size | md5 (đo trên đường repo-1) | mtime bản repo-1 |
|---|---|---|---|
| `docs/PHASE9_ROUND235_P1_LIMITS.md` (file này) | — | — (xem ghi chú) | — (xem ghi chú) |
| `docs/PHASE9_ROUND235_P1_LIMITS.md.done` (0 B) | 0 B | `d41d8cd9` (md5 của file rỗng) | tạo cùng lúc stage |
| `server/render/src/test_audiomix_solo_235.js` (mới — X/X2/X3 fix mở rộng + 9 assert cũ; 12 assert) | 17.047 B | `6cbb1767…` | 2026-12-05 07:02:31Z |
| `server/render/src/render.js` (sửa — fix [ddk] mở rộng: giọng apad D+0,3) | 129.471 B | `4cab2d07…` | 2026-12-05 06:45:39Z |
| `server/render/src/DUCKING_LIMITS.md` (sửa — thêm §11 về fix mở rộng) | 9.736 B | `a0e8fde7…` | 2026-12-05 07:13:17Z |

- Ghi chú: md5/size/mtime cuối của chính LIMITS này do T10/parent xác minh
  từ đĩa (không tự ghi md5 của chính mình trong file — tự tham chiếu).
  Giá trị đầy đủ của cả 5 file (size + md5 + mtime sau lần ghi cuối) có
  trong báo cáo nộp cờ của P1-235 gửi parent.

File làm việc (không stage, chỉ trong `hidden_files/round235-p1/`):
`scratch/` (ddk235, e23-235, e23-fine235, cut235, e16-fine235,
e15-goertzel235, solo235, solo4/5/6/7-235, measure235, measure4/5/6/7-235,
render235core/worklet/nonotch/stage1, frames235*, xcheck235, tail235*,
e10-235, e13-235, halves235*, + bản sao script 228–234),
`out/` (e23-*.mp4/wav, s0…m+1 mp4/wav, s-solo* mp4/wav, s-solo5* mp4/wav,
s-solo6* mp4/wav, s-solo7* mp4/wav, ddk235-c1.mp4),
`buf/` (a0-/a-/b-/f-/v-ddk-*.wav),
`media/` (tone-stereo, tone880, tone1760, tone2640, tone3520, tone4400,
tone5280, black, maianh, vid-audio),
`ab235/` (ship235/worklet235/nonotch/stage1 m12 wav),
`e23-235-run1.json` (PASS, == e23-234-run2 == e23-234-run3),
`ddk235-results.json` (lần 2 đầy đủ — verdict ĐẠT),
`ddk235-results-partial1.json` (lần 1 hoãn giữa chừng — bằng chứng
F-235-P1-1), `solo235-results.json`, `solo4-235-results.json`,
`solo5-235-results.json`, `solo6-235-results.json`,
`solo7-235-results.json`, `measure235-results.json`, `frames235*.json`,
`e10-235.json`, `halves235*.json`, `e13-235.json`.

## §10. Kết luận

- **F-232-P1-2 ĐÓNG — fix [ddk] MỞ RỘNG ĐẠT (tiêu chí ghi trước khi chạy):
  `[ddk]` cắt 0/10 (234: 2/10), full-mix bước 0/10 (234: 1/10), ghép cặp
  10/10 (234: 9/10); đối chứng cùng lượt kiểu 234 cắt 6/10.** Cơ chế cắt đã
  xác nhận bằng code filter FFmpeg (min fifo, không xả EOF); đệm cả hai
  nhánh đẩy phần rơi vào vùng đệm.
- **E23 kiểm lại PASS, số y hệt 234** (JSON run1 == run2 == run3 đợt 234) —
  fix trực giao với ducking; họ ducking HOÀN CHỈNH 4 trục thực đo.
- **Solo 7 track: 4/4 PASS** — amix inputs=7 xác nhận bằng đo thật.
- **Hồi quy == 234 từng số:** solo 59/59 (0 diff), solo4/5/6/7 4/4 (0 diff),
  measure 23/23 (0 diff), gap 2,73 dB float ==,
  tailIdx 8 khung, e10/halves/e13 == 234 (0 diff).
- **Dry-run tổng 130/130** (118 cũ + 12 mới file 235); pan 28/28; ducking 15/15.
  Đếm lại độc lập từng file, hai cách khớp nhau.
- **E13 chưa đủ:** R3-từng-nửa và hạt-mạnh không đóng góp độc lập;
  haidang ngược chiều không tái hiện.
- **Code:** tsc 0 lỗi, vite PASS, bundle `15532c1a…`, mirror 427/6/0.
  Chỉ sửa code ship ở fix [ddk] mở rộng (render.js `ae312256` → `4cab2d07`).
- **Tự kiểm:** W1 riêng 1 ứng viên tự báo F-235-P1-2 (ghi LIMITS 07:19:00Z
  trong cửa W1 #2 — check-then-write race do file tool trễ ~73 s), 2 lần
  hoãn, chuỗi parent phán; DECODE riêng 1 ứng viên tự báo F-235-P1-1 (ghi
  summary 06:47:49.783Z trong cửa DECODE #1 — đã sửa bằng saveJsonGuarded
  ngay trong đợt), chuỗi parent phán. 2 khe ~1 phút không kiểm gate riêng
  trước khi ghi (ghi rõ ở §7 — parent phán nếu cần; quét mtime 07:13:47Z:
  0 file trong 2 cửa DECODE; nhưng quét lại sau đó phát hiện LIMITS trong
  cửa W1 #2 — xem F-235-P1-2). Nguồn agg-234 không
  đổi trong lúc đợt chạy; GAP đổi do T01-235 append §163 (đã xác minh).
- **Không reboot trong đợt:** boot #185 suốt đợt (btime 1796447914).
- **Verdict P1-235: CHẤP NHẬN CÓ ĐIỀU KIỆN** (đợt thứ 45 theo hướng mới:
  Editing Core — Audio Mixer; F-232-P1-2 ĐÓNG, E23 giữ nguyên, hồi quy
  == 234 từng số; điều kiện: 2 ứng viên gate tự báo F-235-P1-1 (DECODE) +
  F-235-P1-2 (W1) chờ parent phán).
