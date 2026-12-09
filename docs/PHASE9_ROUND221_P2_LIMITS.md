# PHASE9 — ROUND 221 — P2 LIMITS (mixer preview: parity bằng media thật + media tone 8 s MỚI, khử loop-seam)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 31 theo hướng mới.
- Hạn cờ ~17:00Z, hạn cứng 17:35:51Z ngày 30/11/2026. Đóng ~16:10Z.
- Boot: **#164** (`372a7f0b-96a2-44f1-9f19-7dfe789e7b8d`, btime 1796051490 = 15:11:30Z —
  khớp T4-221 windows.md) cho TOÀN BỘ render + parity 4 lần + unit/tsc/build + viết
  LIMITS này — MỘT boot duy nhất xuyên suốt mọi phép đo, KHÔNG reboot trong lúc đo
  (kiểm btime/boot_id lúc mở đợt 15:07Z là #163, lúc render 15:17Z đã là #164, lúc
  đóng 16:02Z vẫn #164 — xem F-221-P2-0). Boot #163 đã chết ~15:11:30Z (sống 7.202 s).
- **Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN.** Vid cửa dài theo giới hạn đứng
  ≤0,12 dB: **≤0,044 dB** trên 20/20 ô ngoài cửa sổ đầu (4 lần chạy độc lập — ĐẠT,
  biên 0,076 dB; êm hơn đợt 220 (0,078 dB)). Parity tone: |Δ| max CHÍNH XÁC
  **0,048915 dB** (lần b, ô mp3 pan −0,5 R — CÙNG Ô outlier của đợt 218/219/220)
  trên 56/56 ô — **0/56 ô vượt giới hạn đứng 0,049 dB: LẦN ĐẦU TIÊN tone sạch hoàn
  toàn kể từ đợt 217** (218: 0,052 dB; 219: 0,049399 dB; 220: 0,050027 dB — đều có
  1–2 ô vượt). **Nợ F-220-P2-1 ĐÃ TRẢ: media tone 8 s tổng hợp xong + kiểm chứng
  phẳng tuyệt đối (cửa 4,0–4,1 s −27,09 dBFS, không dip); loop-wrap = 0 trên
  16/16 case** — max tone không còn phụ thuộc may mắn drift đồng hồ. **Cửa sổ đầu
  SẠCH CẢ 4 LẦN cả tone lẫn vid** (vid lần a không còn ramp như F-220-P2-2).
  Sweep 0 dropout thực ×4 (luật sau first sound; luật thô đếm 1 ở lần b — im lặng
  TRƯỚC first sound 107 ms, đúng luật loại). UI 5/5 ×4. **Không sửa code repo.**
  Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical). **W1: 0 vi phạm
  của P2** (3 cửa W1a/b/c đều được gate chặn đúng — KHÔNG có lần ghi/chạy nặng nào
  của P2 rơi vào cửa W1); **DECODE-MEASURING: gate CHẶN ĐÚNG 3 lần** (pan-a,
  pan-b, script-md5) + cờ mở 1 lần trong lúc pan-a đang teardown (≤4,6 s, KHÔNG
  chạm mẫu đo nào — xem F-221-P2-3; P2 KHÔNG tự kết luận 0 vi phạm cho mục này,
  để T10 phán).

## §0. Tóm tắt

- **Nhiệm vụ (§14.2-220 (m)/(d2) — BẢN PARENT, xem §1):** tổng hợp media tone 8 s
  (khử loop-seam — kiểm chứng bằng đo); dùng media tone 8 s cho đo tone đợt này;
  đo vid theo giới hạn đứng ≤0,12 dB (cửa dài, ngoài cửa sổ đầu); parity tone theo
  giới hạn đứng 0,049 dB (parent GIỮ 0,049 dB, KHÔNG nới 0,06 dB); dùng tiếp
  vid-audio-8s.mp4; KHÔNG đo mono; không sửa code repo.
- **Media tone 8 s MỚI — nợ F-220-P2-1 ĐÃ TRẢ (xem §3.4):** `tone-stereo-8s.wav`
  (8,000 s, 1.536.044 B, md5 `71809604`) + `tone-stereo-8s.mp3` (8,000 s, 68.181 B,
  md5 `b9b63282`) — sine liên tục 8 s (L 440 Hz / R 660 Hz, biên độ 0,0625 = RMS
  0,0442 = −27,09 dBFS, 48 kHz, cùng biên độ tone gốc). Kiểm độc lập bằng giải mã +
  RMS theo cửa 0,1 s: wav PHẲNG tuyệt đối mọi cửa (−27,09 dBFS, lệch max 0,00 dB);
  mp3 giải mã −27,09/−27,09 dBFS, cửa lệch max 0,01 dB; **cửa 4,0–4,1 s (điểm nối
  cũ) −27,09/−27,09 dBFS cả hai file — KHÔNG dip, không seam** (v1/v2 của vid
  đợt 219 từng dip −28,64/−27,48 dBFS ở đúng cửa này — đã tránh bằng tổng hợp liên
  tục, không nối file).
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần
  chạy độc lập trên boot #164 (pan221a 15:22Z + pan221b 15:30Z + pan221c 15:31Z +
  pan221d 15:33Z):**
  stereo tone 8 s wav/mp3, NGOÀI cửa sổ đầu: |Δ| ≤ **0,045 dB** (lần a — chính xác
  0,044551) / **0,049 dB** (lần b — chính xác 0,048915) / **0,046 dB** (lần c — chính
  xác 0,045970) / **0,045 dB** (lần d — chính xác 0,045080). **0/56 ô vượt 0,049 dB.**
  Δ so với lý thuyết balancePanGains ≤ 0,004 dB. Kênh câm ở pan ±1: R tại pan −1 là
  RMS = 0 tuyệt đối; L tại pan +1 là −154..−215 dBFS.
- **Vid cửa DÀI, media 8 s (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤
  **0,044 dB** (lần a — chính xác 0,044119) / **0,032 dB** (lần b — chính xác
  0,031719) / **0,033 dB** (lần c — chính xác 0,032517) / **0,030 dB** (lần d —
  chính xác 0,029724). 20/20 ô hợp lệ (quy ước 20 ô = 4 lần × 5 bước pan, mỗi ô =
  max |Δ| trên 2 kênh); **max toàn đợt 0,044 dB ≤ giới hạn đứng 0,12 dB — ĐẠT với
  biên 0,076 dB.** 28/28 ô kênh ≤0,044 dB; 20/20 ô bước-pan ≤0,063 dB.
- **Cửa sổ ĐẦU (pan −1) SẠCH CẢ 4 LẦN cả tone lẫn vid** (tone +0,019..+0,023 dB;
  vid −0,014..−0,006 dB — KHÔNG còn ramp vid như lần a đợt 220, xem F-221-P2-2).
  Max gồm cửa sổ đầu = max ngoài cửa sổ đầu, cả tone lẫn vid.
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần (luật
  sau first sound — first sound 30/107/85/36 ms; luật cũ/thô đếm 1 ở lần b —
  im lặng trước first sound 107 ms, đúng luật loại, xem §3.3). Tỉ lệ L/R đơn điệu,
  qua 0 dB tại pan ~0.
- **UI hồi quy 5/5 ×4 lần:** bundle 0 `createStereoPanner`; slider Pan track Video 1 →
  store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical).
- **KHÔNG đo mono đợt này** (dừng theo dõi theo (d2)-219 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-220 — BẢN PARENT)

- **Nguồn quyết:** aggregate-220 bản PARENT **`~/workspace/repo-1/docs/PHASE9_ROUND220_LIMITS.md`
  — 40.370 B / md5 `82e10b4b83ce67520082c4e96dee68c3`** (kiểm md5 trên đĩa trước khi
  dùng lúc 15:07Z — KHỚP brief điều phối; kiểm lại lúc 16:02Z trước khi viết LIMITS
  này — VẪN 40.370 B / `82e10b4b`, ổn định). Đã đọc toàn bộ §14.2. **(d2)** parent
  **GIỮ giới hạn vid đứng ≤0,12 dB** và **GIỮ giới hạn stereo đứng 0,049 dB** —
  ô đơn vượt ≤0,005 dB được chấp nhận là nhiễu; **KHÔNG nới thành ≤0,06 dB**.
  **(m) P2 nợ media tone 8 s sang 221** (artefact loop-seam của media tone 4 s —
  F-220-P2-1; dùng media tone 8 s như vid). **P2-221: tổng hợp media tone 8 s +
  đo vid theo ≤0,12 dB + tone theo 0,049 dB + dùng tiếp vid-audio-8s.mp4; không
  sửa code repo.** Mono KHÔNG đo (đã dừng theo dõi).
- **(q) theo chuỗi (q) ĐÃ ĐÍNH CHÍNH của aggregate-220 bản parent (parent-220 =
  lần thứ 239 liên tiếp; xem §14.2 (o)/(q)):** **T10-221 trước 239 → sau 240;
  điều phối-221 = 241; parent-221 trước 241 → sau 242.** Tổng điền sẵn GIỮ 26;
  đợt sạch GIỮ 17 (đợt 220 KHÔNG phải đợt sạch — T8 mất cờ + 3 vi phạm nhẹ W1 +
  1 vi phạm cờ DECODE + T56 đóng muộn; trạng thái sạch của đợt 221 do T10-221/
  parent phán khi đóng).
- **F-221-P2-0 — (r)-220/(p)-220 ghi boot đợt 221 là #163 ĐÃ LỖI THỜI (hồ sơ cũ,
  không phán tác giả; cùng mẫu F-220-P2-0).** (p)-220 trong aggregate-220 bản
  parent ghi "Đợt 221 mở lượt cron 21:35 +07 30/11/2026, run 234, trên boot #163
  (parent kiểm boot lúc mở: boot_id `8219530e…`, `uptime -s` 13:11:28 — #163 còn
  sống)" — ĐÚNG lúc mở (14:35:51Z), NHƯNG #163 CHẾT ~15:11:30Z (sống 7.202 s),
  TRƯỚC khi P2 bắt đầu đo (render 15:17:17Z). Toàn bộ phép đo đợt này chạy trên
  **boot #164 MỚI** (btime 1796051490 = 15:11:30Z, boot_id
  `372a7f0b-96a2-44f1-9f19-7dfe789e7b8d` — khớp T4-221 windows.md, đọc 15:20Z;
  P2 tự kiểm trên đĩa lúc 15:42Z: /proc/stat btime 1796051490, boot_id khớp).
  Gate #1 của P2 lúc 15:07:54Z vẫn thấy #163 (btime 1796044302 = 13:11:42Z,
  boot_id `8219530e-4781-4feb-88f4-c27f9e887380`); tổng hợp media tone 8 s
  15:08–15:10Z chạy trên #163; render + 4 lần pan + analyze + unit + tsc + build
  15:17–15:51Z chạy trên #164; KHÔNG reboot nào trong lúc đo. Nội dung (d2)/(m)
  giao P2 không đổi. Ghi cờ để T10-221 đối chiếu, không tự phán tác giả.
- T4-221 windows.md (đọc ở mọi lần kiểm gate từ khi có file): boot #164; **3 cửa
  W1 trong lúc tôi làm việc: W1a 15:37:05–15:41:06Z, W1b 15:52:18–15:56:03Z, W1c
  15:56:33–16:00:19Z** (xem §7). Cờ DECODE-MEASURING của P3: 3 cửa sổ trong lúc
  tôi làm việc (xem F-221-P2-3).

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 220, gộp thành MỘT script mỗi lần chạy):

```
file media thật (wav/mp3/mp4 trên đĩa)
  → Chromium media decode (decodeAudioData kiểm input + <audio>/<video> phát thật)
  → HTMLMediaElement → MediaElementAudioSourceNode
  → AudioEngine THẬT của app (window.__vcutAudioEngine, cùng instance
    preview dùng; ensure() trong app, vite preview cổng 5193, headless Chromium)
  → chuỗi FX/gain/balance đợt 213 (upmix → splitter → gainL/R → merger → bus → master)
  → getStereoAnalysers() L/R (post-master — đúng cái user nghe)
  → update() mỗi frame rAF với pan đổi dần (như preview.tsx:5590-5608 làm:
    effectivePan(clip.pan, track.pan) → engine.update())
```

- **Media thật:** bản sao byte-identical sang `round221-p2/media/` (md5 khớp từng
  file với 220 — xem §8): `tone-stereo.wav` (4 s, giữ lại CHỈ cho render đối chiếu
  + đối chiếu kiểm media 8 s); `tone-stereo-214.mp3` (4 s, giữ lại đối chiếu);
  `vid-audio.mp4` (gốc 4 s — CHỈ dùng cho render đối chiếu); `black.mp4`;
  `vid-audio-8s.mp4` (8,000 s, 204.136 B, md5 `7a880825` — media vid cho preview,
  dùng tiếp). **MỚI — media tone 8 s cho preview** (xem §3.4): `tone-stereo-8s.wav`
  (8,000 s, 1.536.044 B, md5 `71809604`) + `tone-stereo-8s.mp3` (8,000 s, 68.181 B,
  md5 `b9b63282`).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.7):
  stereo wav/mp3 8 s −27,09/−27,09 dBFS; vid 8 s −27,11/−27,10 dBFS — giống hệt
  nhau cả bốn lần chạy.
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 6 spec r221-* (stereo ×5 + vid inherit −0,5 — GIỮ NGUYÊN
  spec 220, dùng tone-stereo.wav 4 s gốc + vid-audio.mp4 4 s gốc; render là chuẩn
  MỨC, không phụ thuộc độ dài media — input RMS 8 s = 4 s = −27,09 dBFS nên chuẩn
  render không đổi); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc). Kết quả
  đầy đủ trong render221-results.json. Phân tích so vid preview với bản đồ
  render tone theo pan (như 218/219/220 — cùng gain pan, cùng mức input).
- **Phân tích:** analyze221.py đọc số render TRỰC TIẾP từ render221-results.json
  (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3); max CHÍNH XÁC
  (6 chữ số thập phân) kiểm riêng bằng max221.py mới (không chỉ số làm tròn
  3 chữ số của analyze — bài học F-219-P2-2); max221.py còn đếm loop-wrap
  (ct giảm đột ngột >0,5 s) từng case + đếm ô vượt ngưỡng từng loại.
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); **vid cửa dài: 0,6 s cuối
  mỗi hold 1,0 s** (single-playthrough, loop=false — media 8 s, đo 5,0 s).
  Tone 8 s đo steps 6,0 s / sweep 7,3 s < 8,0 s nên KHÔNG BAO GIỜ chạm seam
  (loop=true vẫn giữ như 220 — file không bao giờ chạy tới cuối).
- **Quy ước đếm ô (kế thừa 218/219/220, GHI RÕ để T10 kiểm lại — bài học từ việc
  đếm 20 ô của 219/220 không ghi rõ):** tone: 56 ô kênh = 4 lần × 2 media × 7 ô
  kênh (mỗi lần/media: −1 L; −0,5 L/R; 0 L/R; +0,5 L/R; +1 R). Vid: 20 ô bước-pan
  = 4 lần × 5 bước pan (mỗi ô = max |Δ| trên 2 kênh của bước đó) — đồng thời báo
  28 ô kênh ngoài cửa sổ đầu để đối chiếu. Cửa sổ đầu vẫn tính max riêng, không
  tính vào max verdict.
- **Áp dụng F-217-P2-1 (phương án bỏ cửa sổ đầu khi tính max):** cửa sổ ĐẦU (pan −1)
  vẫn đo + báo đầy đủ, nhưng KHÔNG tính vào max |Δ| (artefact ramp khởi động);
  max toàn bộ (gồm cửa sổ đầu) vẫn báo riêng để đối chiếu. Đợt này max hai cách
  BẰNG NHAU cả tone lẫn vid (cửa sổ đầu sạch cả 4 lần — xem §3.4).
- **Kênh câm (pan ±1):** gain 0 → Δ dB vô nghĩa; báo mức tuyệt đối thay vì Δ.
- **BỐN lần chạy độc lập:** pan221.mjs với PAN221_SUFFIX=a/b/c/d (cùng script, cùng
  phương pháp, không đổi biến).
- **Bộ đếm dropout (F-217-P2-2):** chỉ đếm cửa sổ 100 ms SAU first sound (cả hai kênh
  < −60 dBFS); số theo luật cũ (t≥0,1 s) và số thô vẫn báo để đối chiếu.
- Script: `pan221.mjs`, `render221.mjs`, `analyze221.py`, `max221.py` (MỚI),
  `synth_tone8s.py` (MỚI), `gate221.sh` — xem §8. Script đo thích ứng từ 220
  (đổi tên 220→221, media tone → bản 8 s); logic đo KHÔNG đổi.
- **SỬA theo F-216-P2-1 + (p2)-218:** mọi lần kiểm gate đều là lượt exec RIÊNG
  hoặc ĐẦU lệnh nặng (gate221.sh — kiểm CẢ BA đường marker W1 +
  DECODE-MEASURING trong cùng lệnh trước việc nặng); đợt này 17 lần kiểm,
  5 lần gate CHẶN đúng (3 DECODE + 2 W1 — xem §7/F-221-P2-3).

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone 8 s — lần a (344/347 mẫu, #164, 15:22–15:23Z):** input −27,09 dBFS/kênh.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | prev mp3 L/R (dBFS) | Δprev−ren (mp3) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,09 / câm | **+0,019** / — | −27,09 / câm | **+0,023** / — |
| −0,5 | −27,78 / −35,44 | +0,043 / +0,043 | −27,78 / −35,44 | +0,042 / +0,045 |
| 0 | −27,09 / −27,09 | +0,017 / +0,032 | −27,09 / −27,09 | +0,017 / +0,034 |
| +0,5 | −35,44 / −27,78 | +0,039 / −0,003 | −35,43 / −27,78 | +0,041 / −0,000 |
| +1 | câm / −27,09 | — / +0,025 | câm / −27,09 | — / +0,026 |

→ Ngoài cửa sổ đầu: |Δ| ≤ **0,045 dB** (chính xác 0,044551 — ô mp3 pan −0,5 R).
Δprev−lý thuyết ≤ 0,003 dB.

**Stereo tone 8 s — lần b (359/301 mẫu, #164, 15:30–15:31Z):** |Δprev−ren| ≤ **0,049 dB**
(chính xác 0,048915 — ô mp3 pan −0,5 R; wav −1: +0,019 — sạch; −0,5: +0,043/+0,045;
0: +0,018/+0,034; +0,5: +0,040/−0,005; +1: R +0,023; mp3 −1: +0,021 — sạch; mp3
−0,5 L +0,045; 0: +0,018/+0,030; +0,5: +0,042/−0,006; +1: R +0,026).
Δprev−lý thuyết ≤ 0,004 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần c (359/360 mẫu, #164, 15:31–15:32Z):** |Δprev−ren| ≤ **0,046 dB**
(chính xác 0,045970 — ô mp3 pan −0,5 R; wav −1: +0,019 — sạch; −0,5: +0,043/+0,043;
0: +0,018/+0,032; +0,5: +0,039/−0,004; +1: R +0,026; mp3 −1: +0,021 — sạch; mp3
−0,5 L +0,046; 0: +0,017/+0,033; +0,5: +0,041/−0,003; +1: R +0,026).
Δprev−lý thuyết ≤ 0,001 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần d (356/360 mẫu, #164, 15:33–15:34Z):** |Δprev−ren| ≤ **0,045 dB**
(chính xác 0,045080 — ô mp3 pan −0,5 L; wav −1: +0,020 — sạch; −0,5: +0,043/+0,044;
0: +0,017/+0,035; +0,5: +0,039/−0,003; +1: R +0,023; mp3 −1: +0,021 — sạch; mp3
−0,5 R +0,042; 0: +0,018/+0,034; +0,5: +0,042/−0,003; +1: R +0,025).
Δprev−lý thuyết ≤ 0,003 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

→ **Ngoài cửa sổ đầu: 56/56 ô stereo ≤0,049 dB; max toàn đợt CHÍNH XÁC 0,048915 dB**
(lần b, ô mp3 pan −0,5 R — CÙNG Ô outlier của cả 218/219/220, nhưng lần này NẰM
TRONG giới hạn). **0/56 ô vượt 0,049 dB** — lần đầu tiên kể từ đợt 217. Top 5 ô
|Δ|: b mp3 −0,5 R +0,048915; c mp3 −0,5 R +0,045970; c mp3 −0,5 L +0,045796;
d mp3 −0,5 L +0,045080; b mp3 −0,5 L +0,044709. Ô outlier 12 lần chạy 218–221:
0,041–0,052 dB — dao động ngẫu nhiên, không lệch hệ thống (đợt này 0,045–0,049 dB).

### 3.2. Video thật vid-audio-8s.mp4, cửa dài (single-playthrough, loop=false, hold 1,0 s, lấy 0,6 s cuối) — giới hạn đứng ≤0,12 dB

| pan | lần a prev L/R | lần a Δprev−ren L/R | lần b prev L/R | lần b Δprev−ren L/R | lần c prev L/R | lần c Δprev−ren L/R | lần d prev L/R | lần d Δprev−ren L/R |
|---|---|---|---|---|---|---|---|---|
| −1 | −27,13 / câm | **−0,014** | −27,13 / câm | −0,013 / — | −27,12 / câm | −0,006 / — | −27,12 / câm | −0,008 / — |
| −0,5 | −27,79 / −35,45 | +0,032 / +0,026 | −27,80 / −35,47 | +0,020 / +0,011 | −27,80 / −35,47 | +0,023 / +0,013 | −27,81 / −35,46 | +0,018 / +0,015 |
| 0 | −27,14 / −27,08 | −0,035 / **+0,044** | −27,13 / −27,09 | −0,022 / +0,032 | −27,13 / −27,09 | −0,022 / +0,033 | −27,13 / −27,10 | −0,022 / +0,030 |
| +0,5 | −35,44 / −27,81 | +0,034 / −0,030 | −35,45 / −27,78 | +0,022 / −0,000 | −35,45 / −27,78 | +0,026 / +0,001 | −35,45 / −27,78 | +0,025 / −0,001 |
| +1 | câm / −27,09 | — / +0,028 | câm / −27,09 | — / +0,030 | câm / −27,09 | — / +0,024 | câm / −27,09 | — / +0,024 |

→ Ngoài cửa sổ đầu, trên 20 ô bước-pan (28 ô kênh): |Δ| max **0,044 dB** (chính xác
0,044119 — lần a pan 0 R); 20/20 ô bước-pan ≤0,044 dB (tất cả ≤0,063 dB).
**≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,076 dB.** KHÔNG còn ô vô hiệu nào.
Top 5 ô kênh: a 0 R +0,044119; a 0 L −0,034971; a +0,5 L +0,033501; c 0 R +0,032517;
a −0,5 L +0,032196.
- Vid êm hơn đợt 220 (max 0,078 → 0,044 dB): ô pan −0,5 L đợt 220 lệch âm
  −0,044/−0,055/−0,078 nay chỉ +0,032/+0,020/+0,023/+0,018 — cùng họ nhiễu đường
  vid, biên độ dao động theo đợt. Lệch vid so với lý thuyết (ngoài cửa sổ đầu):
  −0,053..+0,010 dB (lớn nhất lần a pan 0 L −0,053) — cùng họ nhiễu, không phải
  lệch hệ thống (dấu đổi chiều qua các lần và các ô).
- Lưu ý về ct (vị trí media): lần a vid ct cuối cửa sổ pan +1 là 4,02 s, các lần
  b/c/d 4,95/4,97/4,98 s — F-218-P2-1 vẫn sửa đúng (media vid 8 s không chạm cuối).

### 3.3. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav 8 s, 7,3 s)

- **Lần a (425 mẫu) / b (391 mẫu) / c (434 mẫu) / d (439 mẫu): Dropout THỰC: 0** cả bốn lần
  (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound; first sound wall
  30 / 107 / 85 / 36 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0; số thô
  (đếm cả cửa sổ đầu) 0/**1**/0/0 — lần b đếm 1 theo luật thô vì cửa sổ 0,0–0,1 s
  im lặng TRƯỚC first sound 107 ms — đúng luật loại, KHÔNG phải dropout thật
  (cùng mẫu như lần b đợt 220, first sound 291 ms).
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả bốn lần:
  lần a: −1 → +32,50 dB; −0,5 → +7,65 dB; 0 → +0,06 dB; +0,5 → −7,61 dB;
  +1 → −28,34 dB. Lần b: −1 → +30,83 dB; −0,5 → +7,83 dB; 0 → +0,06 dB;
  +0,5 → −7,67 dB; +1 → −27,30 dB. Lần c: −1 → +30,49 dB; −0,5 → +7,64 dB;
  0 → −0,06 dB; +0,5 → −7,58 dB; +1 → −27,77 dB. Lần d: −1 → +31,57 dB;
  −0,5 → +7,61 dB; 0 → +0,05 dB; +0,5 → −7,60 dB; +1 → −27,74 dB.
  Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±27–33 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214/215/216/217/218/219/220.)

### 3.4. Cửa sổ đầu + F-221-P2-1 (media tone 8 s — nợ đã trả) + F-221-P2-2 (không còn ramp vid)

**Cửa sổ đầu (pan −1) — tone + vid SẠCH CẢ 4 LẦN:**

| ô cửa sổ đầu | Δprev−ren | mẫu đầu cửa sổ | kết luận |
|---|---|---|---|
| a/b/c/d tone wav −1 | +0,019/+0,019/+0,019/+0,020 | L −27,09 ngay từ đầu | sạch |
| a/b/c/d tone mp3 −1 | +0,023/+0,021/+0,021/+0,021 | L −27,09 ngay từ đầu | sạch |
| a/b/c/d vid −1 | −0,014/−0,013/−0,006/−0,008 | L −27,13/−27,13/−27,12/−27,12 | sạch — KHÔNG ramp (F-221-P2-2) |

- **F-221-P2-1 — Media tone 8 s: nợ F-220-P2-1 ĐÃ TRẢ, có bằng chứng đo đầy đủ
  (ghi chú phương pháp).** Tổng hợp sine liên tục 8 s bằng python+numpy (48 kHz,
  L 440 Hz / R 660 Hz, biên độ 0,0625, 16-bit PCM — `synth_tone8s.py`); mp3 mã
  libmp3lame q2 từ wav 8 s (cùng lệnh như tone-stereo-214.mp3). Kiểm độc lập bằng
  giải mã + RMS theo cửa 0,1 s (script `/tmp/winrms221.py`, 3 file):
  - tone-8s WAV: dur 8,000 s; RMS toàn file −27,09/−27,09 dBFS; **mọi cửa 0,1 s
    đều −27,09 dBFS (lệch max 0,00 dB)**; cửa 4,0–4,1 s (điểm nối cũ) −27,09/−27,09.
  - tone-8s MP3 (giải mã): dur 8,000 s; RMS toàn file −27,09/−27,09 dBFS; cửa
    0,1 s −27,09..−27,10 dBFS (lệch max 0,01 dB); cửa 4,0–4,1 s −27,09/−27,09.
  - Đối chiếu tone-4s WAV gốc: RMS −27,09/−27,09, mọi cửa −27,09 — cùng độ phẳng.
  - Bằng chứng trong lúc đo: **loop-wrap = 0 trên 16/16 case** (4 lần × wav-steps,
    mp3-steps, sweep, vid-steps — đếm bằng max221.py: ct không bao giờ giảm đột
    ngột >0,5 s); ct-max: tone steps 5,75–5,99 s, sweep 6,18–7,28 s, vid 4,04–4,98 s
    — tất cả < 8,0 s, không bao giờ chạm cuối file. Khác với 220 (3 cửa sổ dính
    seam, max thô 0,190 dB), đợt này **KHÔNG còn ô outlier seam nào** — max tone
    0,048915 dB là nhiễu analyser thuần túy. Từ đợt 222, max tone không còn phụ
    thuộc may mắn drift đồng hồ. Render đối chiếu vẫn dùng tone 4 s gốc (chuẩn
    mức, không phụ thuộc độ dài — input RMS 8 s = 4 s).
- **F-221-P2-2 — Ramp cửa sổ đầu vid (F-220-P2-2) KHÔNG lặp lại.** Cả 4 lần vid
  pan −1 đều sạch (−0,014/−0,013/−0,006/−0,008 dB — mức đúng ngay từ đầu, không
  leo dần). Ramp lần a đợt 220 (−0,138 dB) là sự cố khởi động một lần, không phải
  hồi quy; KHÔNG cần warm-up `<video>` trước khi đo. Tiếp tục theo dõi ở 222.

### 3.5. Render đối chiếu (render.js thật, đo bằng measure213.py) — 6/6 OK (#164)

- r221-p* (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r221-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-220 từng số (≤ 0,01 dB mọi case chung)** (6 spec — render không đổi
  từ đợt 213; render.js md5 `2664d822`, xem §5). Bỏ 10 spec mono (dừng theo dõi mono).

### 3.6. UI hồi quy (pan221a/b/c/d, Chromium thật, vite preview 5193) — PASS 5/5 ×4 lần

1. Bundle đã build: 0 lần `createStereoPanner` (cả bốn lần chạy; md5 đầy đủ
   `15532c1a53ee3ff2818811b5298c1b41`, xem §4/F-216-P2-5).
2. MixerPanel hiện (không chọn clip).
3. UI kéo Pan track Video 1 = 0,5 trong store (hook=0,5).
4. Nhãn hàng pan đổi R50 (store → UI).
5. UI kéo Pan track về 0 (trả lại trạng thái, hook=0).

### 3.7. Input RMS thật (decodeAudioData, cả bốn lần chạy — giống hệt nhau)

- stereo-wav 8 s: ch=2, dur=8,00 s, L=R=0,0442 (−27,09 dBFS).
- stereo-mp3 8 s: ch=2, dur=8,00 s, L=0,0442 (−27,09 dBFS), R=0,0442 (−27,09 dBFS).
- vid-mp4 (8 s): ch=2, dur=8,00 s, L=0,0441 (−27,11 dBFS), R=0,0442 (−27,10 dBFS).

## §4. Bài học phương pháp — F-221-P2-0/-1/-2/-3

- **F-221-P2-0 — (r)-220/(p)-220 ghi boot đợt 221 là #163 ĐÃ LỖI THỜI (xem §1).**
  (p)-220 viết trước reboot #163 → #164 lúc 15:11:30Z nên mang số boot cũ; mọi phép
  đo đợt này chạy trên **boot #164** (btime 1796051490 = 15:11:30Z, boot_id
  `372a7f0b-96a2-44f1-9f19-7dfe789e7b8d` — khớp T4-221 windows.md; P2 tự kiểm trên
  đĩa lúc 15:42Z và 16:02Z). Không phán tác giả; ghi cờ để T10-221 đối chiếu.
- **F-221-P2-1 — Media tone 8 s: nợ F-220-P2-1 ĐÃ TRẢ (xem §3.4).** Tổng hợp sine
  liên tục 8 s (không nối file) → phẳng tuyệt đối, cửa 4,0–4,1 s không dip;
  loop-wrap = 0 trên 16/16 case; không còn ô outlier seam; max tone 0,048915 dB
  là nhiễu analyser thuần túy, 0/56 ô vượt giới hạn. Từ 222 dùng tiếp media tone
  8 s này (không cần làm lại trừ khi thời gian đo tone thay đổi).
- **F-221-P2-2 — Ramp cửa sổ đầu vid (F-220-P2-2) KHÔNG lặp lại (xem §3.4).** 4/4
  lần vid pan −1 sạch (−0,014..−0,006 dB). Ramp đợt 220 là sự cố một lần; không
  cần warm-up `<video>`. Theo dõi tiếp ở 222.
- **F-221-P2-3 — Cờ DECODE-MEASURING: gate CHẶN ĐÚNG 3 lần + cờ mở 1 lần trong lúc
  pan-a đang teardown (ghi nhận trung thực, KHÔNG tự kết luận 0 vi phạm cho mục
  này).** Ba cửa DECODE trong lúc tôi làm việc (xem §7): #1 MỞ trong (15:17:28,
  15:18:21] → GỠ trước 15:21:06Z (P3 smoke log: đã đặt lúc 15:18:21Z, đã gỡ lúc
  15:21:06Z); #2 MỞ ~15:22:55Z (P3 driver-221 bắt đầu pass normal-long) → GỠ
  trước 15:29:17Z; #3 MỞ trong (16:02:08, ~16:03] → GỠ trước 16:08:51Z. Gate của
  tôi CHẶN ĐÚNG ở cả 3 lần thử chạy việc nặng khi cờ đang đặt (pan-a lần 1, pan-b
  lần 1, script-md5 lần 1 — dừng, không việc nặng nào chạy). RIÊNG cửa #2: cờ mở
  ~15:22:55Z, tức ~4,6 s TRƯỚC khi pan-a kết thúc (finishedZ 15:22:59.567Z) —
  NHƯNG pan-a lúc đó chỉ còn teardown (đóng browser, kill vite, ghi file): mẫu đo
  cuối cùng (vid-steps-long, 5,01 s) kết thúc trước đó, và P3 lúc 15:22:55Z mới
  bắt đầu driver (app ready 15:23:02Z, decode thật từ 15:23:08Z — SAU khi pan-a
  đã thoát hẳn). **Chồng lấn cờ–mẫu đo = 0 s; chồng lấn cờ–tiến trình pan-a ≤4,6 s
  chỉ ở teardown; chồng lấn với tải decode thật của P3 = 0 s.** Mọi phép đo parity
  khác (render, pan b/c/d, analyze) đều chạy khi cờ vắng. P2 ghi rõ để T10-221
  phán xem cửa #2 có tính là vi phạm DECODE-MEASURING hay không (gate đã kiểm
  đúng trước khi bắt đầu; luật hiện tại không quy định việc cờ mở giữa lúc lệnh
  đang chạy — cùng câu hỏi như F-220-P2-3, nhưng lần này bằng chứng chồng lấn
  0 s với mẫu đo).

## §5. Baseline + test (không đổi code nên chỉ hồi quy)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, chạy từ gốc repo theo đúng hướng dẫn trong file;
  ~15:48:14Z, boot #164).
- `tsc --noEmit` (apps/web): **0 lỗi** (15:49:20–15:49:54Z, 33,5 s, boot #164).
- `vite build` (apps/web): **PASS, built in 10,46 s** (~15:51:03–15:51:16Z, boot #164)
  — dist byte-identical với bản trước build (cùng tên file + cùng md5 đầy đủ).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:640 `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`);
  tally 42; `enhancePreview.ts` md5 `4ded9f4a531745671f6c1329237ac2ff`.
- Code đo (md5 khớp đợt 213/214/215/216/217/218/219/220 từng file — kiểm 15:17Z (#164) +
  kiểm lại dist 15:51:16Z (#164, sau vite build)):
  `audioEngine.ts` (src/lib) `62a92638ba95ea19d75da66f7f852768`; `audio.ts`
  (packages/video-spec/src/audio.ts) `1c106129faf5f60e3ab044e140c2860a`; `audioEngine212P2.test.ts`
  `1ed5eb38bd76fd346b3de201b46795ab`; `preview.tsx` (apps/web/src/preview.tsx)
  `4ee771972f3d282fb7c5d9d695736c4c` (đầu-8 `4ee77197` — khớp tree-md5.txt của T4-216,
  không đổi từ đợt 212); `render.js` `2664d822`;
  `audiomix.js` (server/render/src) `77141c00e800813df727d8dde24f3cc9`.
- Dist (kiểm trực tiếp bằng md5sum, trước và sau vite build): `index-B1Jbdgz2.js`
  `15532c1a53ee3ff2818811b5298c1b41` (1.777.702 byte); `index-Cx8dFzfR.css`
  `0cd00207f1c42c55ce26357baad476ee` (70.163 byte); 0 `createStereoPanner`.
- `git status` không chạy được trong VM này (fatal: not a git repository)
  — không dùng làm bằng chứng; bằng chứng "không sửa code" là md5 các
  file trên khớp đợt 213/214/215/216/217/218/219/220 + mọi lần ghi của tôi đều ở hidden_files/round221-p2.

## §6. Giới hạn / nợ sang P2-222

1. **Giới hạn stereo đứng 0,049 dB:** max đợt này 0,048915 dB — **0/56 ô vượt**,
   lần đầu tiên kể từ đợt 217. Ô mp3 pan −0,5 R vẫn là max 3/4 lần (0,045–0,049 dB
   đợt này; 12 lần 218–221: 0,041–0,052 dB) — dao động ngẫu nhiên quanh ~0,047 dB,
   không lệch hệ thống. Giới hạn 0,049 dB đang NGANG mức nhiễu analyser (max đợt
   này chỉ thấp hơn giới hạn 0,0001 dB); nếu parent muốn biên an toàn thì nới lên
   ≤0,06 dB (đề xuất cũ F-218-P2-2) hoặc giữ nguyên và tiếp tục chấp nhận ô đơn
   là nhiễu. P2 không tự quyết. Đợt này KHÔNG cần dùng tới mức chấp nhận ô đơn
   vượt ≤0,005 dB.
2. **Media tone 8 s (F-221-P2-1):** đã sửa xong — dùng tiếp tone-stereo-8s.wav/mp3
   cho các đợt sau (đo steps 6,0 s / sweep 7,3 s < 8,0 s, còn biên ≥0,7 s). Không
   cần làm lại trừ khi thời gian đo tone thay đổi.
3. **Media vid 8 s (F-219-P2-1):** đã sửa xong — dùng tiếp vid-audio-8s.mp4 cho
   các đợt sau (đo 5,0 s < 8,0 s, còn biên 3,0 s). Không cần làm lại trừ khi
   thời gian đo vid thay đổi.
4. **Cửa sổ đầu vid có ramp (F-220-P2-2):** KHÔNG lặp lại đợt này (F-221-P2-2) —
   theo dõi tiếp ở 222; nếu lặp lại thì xem xét warm-up `<video>` trước khi đo.
5. **Mono: ĐÃ DỪNG** theo (d2)-219 — không đo lại trừ khi parent yêu cầu (không có số
   mono mới đợt này; render bỏ 10 spec mono).
6. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
   + play + kéo slider track/clip lúc đang phát) — nợ từ 215, giữ nguyên.
7. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
8. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
   chưa đo lại bằng media thật đợt này (ngoài phạm vi (d2)).
9. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
   (@playwright/test không được cài — như đợt 213/214/215/216/217/218/219/220);
   selector đã xác minh live bằng playwright-core thay thế (đợt 213; đợt này chỉ
   hồi quy UI tối thiểu 5/5 ×4).
10. Quy tắc bỏ cửa sổ đầu khi tính max (F-217-P2-1) giữ làm lưới an toàn + max luôn
    kiểm chính xác 6 chữ số thập phân, không chỉ số làm tròn (F-219-P2-2) + quy
    ước đếm ô ghi rõ ở §2 (bài học đợt này: đếm 20 ô của 219/220 không ghi rõ
    cách đếm).

## §7. W1 + giới hạn tự kiểm

- **W1: 0 VI PHẠM CỦA P2 — BA CỬA W1 ĐỀU ĐƯỢC GATE CHẶN ĐÚNG, KHÔNG CÓ LẦN
  GHI/CHẠY NẶNG NÀO CỦA P2 RƠI VÀO CỬA W1.** Kiểm CẢ BA đường marker
  (`repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE` +
  `hidden_files/round221-t4/W1-ACTIVE`) + cờ DECODE-MEASURING ở đầu MỌI lệnh
  nặng (gate221.sh, trong cùng lệnh), theo quy tắc đứng (p2)-218 + bài học
  F-218-P1-1 (kiểm 3 đường) + F-216-P2-1 (kiểm gate riêng/trước).
- **Ba cửa W1 trong lúc tôi làm việc (theo T4-221 windows.md, đọc 15:41Z/15:51Z/
  16:01Z):**
  - **W1a: MỞ 15:37:05Z → ĐÓNG 15:41:06Z** (4m01s). Gate #10 của tôi CHẶN ĐÚNG ở
    lệnh unit test (~15:38Z — dừng, unit test KHÔNG chạy). Trong lúc chờ, tôi chỉ
    chạy các lệnh đọc-only (ls/md5sum/find — KHÔNG ghi file nào). KHÔNG có file P2
    nào có mtime trong khoảng này (lần ghi P2 cuối trước cửa: analyze/max-results
    15:35:30Z; lần ghi tiếp theo: LIMITS này, sau khi W1c đóng + gate #17 sạch).
  - **W1b: MỞ 15:52:18Z → ĐÓNG 15:56:03Z** (3m45s). Gate #14 của tôi CHẶN ĐÚNG ở
    lệnh kiểm cuối (~15:52Z — dừng, chuỗi md5sum KHÔNG chạy; chỉ ls đọc-only chạy).
    KHÔNG có file P2 nào có mtime trong khoảng này.
  - **W1c: MỞ 15:56:33Z → ĐÓNG 16:00:19Z** (3m46s). Tôi đang chờ (sleep + chỉ đọc
    trạng thái cờ) — KHÔNG chạy việc nặng nào, KHÔNG ghi file nào.
  - Ghi chú trung thực: trong lúc chờ W1a, lệnh `find .` đọc-only của tôi (lượt
    exec gate #10, ~15:38–15:41Z) đã duyệt cây thư mục home — chỉ đọc, không ghi,
    không vite/Chrome/ffmpeg/tsc; ghi lại đây để T10 phán nếu cần.
- **Ba cửa DECODE-MEASURING trong lúc tôi làm việc (xem F-221-P2-3):**
  - **DECODE cửa 1: MỞ trong (15:17:28, 15:18:21] → GỠ trước 15:21:06Z.** Việc nặng
    cuối của tôi trước cửa: render221 15:17:17–15:17:28Z (xong TRƯỚC khi cửa mở).
    Tôi PHÁT HIỆN cờ đang có ở lệnh pan-a lần 1 (gate #3 — gate CHẶN, lệnh dừng)
    và chờ (sleep 115 s, chỉ đọc trạng thái cờ: 15:21:25Z đã gỡ) rồi mới chạy
    tiếp (pan-a 15:22:16Z).
  - **DECODE cửa 2: MỞ ~15:22:55Z → GỠ trước 15:29:17Z** (~6,4 phút). Gate #5 của
    tôi CHẶN ĐÚNG ở lệnh pan-b lần 1 (~15:23Z — dừng); tôi chờ (sleep 115 s ×2,
    chỉ đọc trạng thái cờ: 15:26:33Z còn mở; 15:29:17Z đã gỡ) rồi mới chạy tiếp
    (pan-b 15:30:22Z). **Chồng lấn ngoài ý muốn: cờ mở ~15:22:55Z trong lúc pan-a
    đang teardown (finishedZ 15:22:59.567Z) — chồng lấn cờ–mẫu đo = 0 s, chồng
    lấn với tải decode thật của P3 = 0 s (xem F-221-P2-3).** P2 KHÔNG tự kết luận
    0 vi phạm cho mục DECODE — để T10-221 phán.
  - **DECODE cửa 3: MỞ trong (16:02:08, ~16:03] → GỠ trước 16:08:51Z** (~6 phút).
    Gate #16 của tôi CHẶN ĐÚNG ở lệnh script-md5 (~16:03Z — dừng); tôi chờ
    (sleep 115 s ×2, chỉ đọc trạng thái cờ: 16:06:15Z còn mở; 16:08:51Z đã gỡ)
    rồi mới chạy tiếp (script-md5 16:09:41Z + viết LIMITS này).
  - Ngoại lệ duy nhất: các lệnh kiểm max/analyze lúc 15:35:29Z là phép tính
    đọc-only nhẹ (đọc JSON + tính RMS, <0,1 s CPU, không vite/Chrome/ffmpeg/
    tsc) — chạy khi cờ vắng, không liên quan.
- Các lần kiểm (giờ Z, đều lượt exec riêng hoặc đầu lệnh nặng):
  #1 15:07:54 (mở đợt — kiểm boot #163 + 3 W1 + DECODE + aggregate-220),
  #2 15:17:17 (chạy render221),
  **#3 ~15:18 (PHÁT HIỆN DECODE ĐANG MỞ — gate CHẶN pan-a lần 1, dừng)**,
  #4 15:22:16 (chạy pan221a),
  **#5 ~15:23 (PHÁT HIỆN DECODE ĐANG MỞ — gate CHẶN pan-b lần 1, dừng)**,
  #6 15:30:22 (chạy pan221b), #7 15:31:58 (chạy pan221c), #8 15:33:42 (chạy pan221d),
  #9 15:35:29 (phân tích 4 lần),
  **#10 ~15:38 (PHÁT HIỆN W1a ĐANG MỞ — gate CHẶN unit test, dừng)**,
  #11 15:48:14 (chạy unit test), #12 15:49:20 (chạy tsc),
  #13 15:51:03 (chạy vite build),
  **#14 ~15:52 (PHÁT HIỆN W1b ĐANG MỞ — gate CHẶN kiểm cuối, dừng)**,
  #15 16:02:08 (kiểm cuối — boot #164 + aggregate-220 + md5 code),
  **#16 ~16:03 (PHÁT HIỆN DECODE ĐANG MỞ — gate CHẶN script-md5, dừng)**,
  #17 16:09:41 (script-md5 + viết LIMITS — kiểm boot #164 + aggregate-220).
- T4-221 windows.md: **3 cửa W1 đợt 221 tính tới lúc đóng** (W1a/b/c trên đây);
  mọi marker W1-ACTIVE đều vắng ở mọi lần kiểm gate sạch. Không có lần ghi/chạy
  nặng nào của tôi rơi vào cửa W1.
- Chạy nặng trong đợt (đều trên #164; đều ngoài mọi cửa W1; mọi phép đo parity
  xong TRƯỚC cửa DECODE #2 mở ~15:22:55Z ngoại trừ teardown pan-a — xem
  F-221-P2-3; tsc/vite build chạy khi cờ DECODE vắng): render.js 6 lượt (~10 s),
  vite preview 4 phiên (5193) + media server (5194) + Chromium headless 4 phiên
  (~44 s + ~47 s + ~41 s + ~41 s), vite build 1 lần (10,46 s), tsc 1 lần (33,5 s),
  unit test 1 lần (~0,5 s).
- File evidence/log trong cửa DECODE: không có (0 file P2 có mtime trong khoảng
  15:22:55–15:29:17Z — mọi file P2 đều có mtime ngoài khoảng này: đo xong
  15:35:29Z là SAU cửa; pan-a results 15:22:59Z — ghi TRƯỚC khi P3 decode thật
  bắt đầu 15:23:08Z; script-md5 + LIMITS này từ 16:09:41Z, sau cửa #3).
  File evidence/log trong cửa W1: không có (0 file P2 có mtime trong
  15:37:05–15:41:06Z / 15:52:18–15:56:03Z / 15:56:33–16:00:19Z — xem §7 trên).

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (d2)-220 / F-212-P2-1).
- File repo thêm: `docs/PHASE9_ROUND221_P2_LIMITS.md` (file này).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round221-p2-parity-vid.txt`
  (NUL-delimited, **1 entry**: `docs/PHASE9_ROUND221_P2_LIMITS.md` —
  theo tiền lệ T7/T56/P2 đợt 213/214/215/216/217/218/219/220 cho luồng chỉ viết LIMITS).
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round221-p2/`
  (pan221.mjs, render221.mjs, analyze221.py, max221.py, synth_tone8s.py, gate221.sh — xem §2):
  `pan221a-results.json` (239.697 B, 15:22:59Z), `pan221b-results.json` (235.556 B,
  15:31:09Z), `pan221c-results.json` (252.810 B, 15:32:39Z),
  `pan221d-results.json` (253.648 B, 15:34:23Z),
  `render221-results.json` (8.334 B, 6 spec, 6/6 OK, 15:17:28Z),
  `analyze221-results.txt` (18.025 B, đủ 4 lần + TÓM TẮT, 15:35:30Z),
  `max221-results.txt` (2.988 B, max chính xác 6 chữ số + đếm ô vượt + loop-wrap,
  15:35:30Z),
  `r221-*.spec.json` (6 file, 15:17:18–15:17:26Z),
  `media/` (7 file: tone-stereo.wav `6b14a452`, tone-stereo-214.mp3 `de65b3bc`,
  vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa` — 4 file byte-identical với 220;
  vid-audio-8s.mp4 `7a880825` — 8,000 s, 204.136 B, byte-identical với 220;
  **tone-stereo-8s.wav `71809604` — MỚI, 8,000 s, 1.536.044 B**;
  **tone-stereo-8s.mp3 `b9b63282` — MỚI, 8,000 s, 68.181 B**),
  `out/` (6 mp4 render + 6 wav giải mã).
- Media gốc (read-only, không sửa): P1-213 `tone-stereo.wav`, `vid-audio.mp4`,
  `black.mp4`; P2-214 `tone-stereo-214.mp3`.
- Script đo (đầu-8 md5): pan221.mjs `03578335`, render221.mjs `686bd2e5`,
  analyze221.py `2d98e0e6`, max221.py `a6f2ee20`, gate221.sh `a030ec4c`,
  synth_tone8s.py `bf9c142d` (kiểm gate 3 W1 + DECODE).
- `.done`: `docs/PHASE9_ROUND221_P2_LIMITS.md.done` cạnh LIMITS — viết SAU
  KHI LIMITS đóng băng (bài học P4-213 .done STALE 86 s; P3-214 LIMITS cắt cụt —
  file này đã kiểm đủ §0–§9 + verdict trước khi ghi .done).

## §9. (q) + verdict

- **(q) đợt 221 (CHỈ theo chuỗi (q) đã đính chính của aggregate-220 bản parent —
  parent-220 = lần thứ 239 liên tiếp):**
  **T10-221 trước 239 → sau 240; điều phối-221 = 241; parent-221 trước 241 → sau 242.**
  Tổng điền sẵn GIỮ 26; đợt sạch GIỮ 17 (đợt 220 KHÔNG phải đợt sạch; trạng
  thái sạch của đợt 221 do T10-221/parent phán khi đóng).
- **Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN.** Parity preview↔render bằng media thật ĐẠT
  trên vid theo giới hạn đứng: vid cửa dài |Δ| ≤ **0,044 dB** trên 20/20 ô hợp
  lệ ngoài cửa sổ đầu (≤0,12 dB — ĐẠT với biên 0,076 dB; êm hơn đợt 220); tone
  stereo |Δ| max CHÍNH XÁC **0,048915 dB** trên 56/56 ô ngoài cửa sổ đầu
  (**0/56 ô vượt giới hạn đứng 0,049 dB — lần đầu tiên kể từ đợt 217**; cùng ô
  mp3 pan −0,5 R vẫn là max 3/4 lần nhưng nay nằm trong giới hạn); **nợ
  F-220-P2-1 ĐÃ TRẢ** (media tone 8 s tổng hợp + kiểm chứng phẳng tuyệt đối;
  loop-wrap = 0 trên 16/16 case — max tone không còn phụ thuộc may mắn drift
  đồng hồ); cửa sổ đầu SẠCH cả 4 lần cả tone lẫn vid (ramp vid F-220-P2-2 không
  lặp lại); sweep 0 dropout thực ×4 (luật đếm sau first sound); UI 5/5 ×4; không
  sửa code; unit 22/22, tsc 0, vite build PASS. **Điều kiện:** (1) parent/T10 phán
  F-221-P2-3 (cờ DECODE #2 mở ~15:22:55Z trong lúc pan-a đang teardown — chồng
  lấn cờ–mẫu đo = 0 s, chồng lấn với tải decode thật của P3 = 0 s; P2 không tự
  kết luận 0 vi phạm cho mục DECODE); (2) parent xem F-221-P2-0 (boot đợt 221 là
  #164, không phải #163 như (p)-220 ghi — reboot 15:11:30Z trước khi đo); (3)
  P2-222 dùng tiếp media tone 8 s + vid-audio-8s.mp4 (không cần làm lại media).
  **Lưu ý parent:** nguồn quyết là aggregate-220 bản parent 40.370 B /
  `82e10b4b` (kiểm md5 lúc mở đợt 15:07Z và trước khi viết LIMITS 16:02Z/16:09Z —
  ổn định); boot #164 xuyên suốt mọi phép đo, không reboot trong lúc đo; W1
  0 vi phạm của P2 (3 cửa W1a/b/c đều được gate chặn đúng); DECODE gate chặn đúng
  3 lần + cờ mở 1 lần trong teardown pan-a (F-221-P2-3); mono đã dừng theo dõi,
  không có số mono mới.
