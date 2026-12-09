# PHASE9 — ROUND 219 — P2 LIMITS (mixer preview: parity bằng media thật + vid/tone theo giới hạn đứng; media vid 8 s)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 29 theo hướng mới.
- Hạn cờ ~11:00Z, hạn cứng 11:35:51Z ngày 30/11/2026. Đóng ~09:10Z.
- Boot: **#160** (`59b34880-d89a-4611-9c20-ac5851a73295`, btime 1796027231 = 08:27:11Z —
  khớp brief điều phối) cho TOÀN BỘ render + parity 4 lần + unit/tsc/build + viết
  LIMITS này — MỘT boot duy nhất xuyên suốt, KHÔNG reboot trong lúc làm việc
  (kiểm btime/boot_id lúc mở đợt 08:47Z và lúc đóng 09:08Z — khớp). Boot #159 đã
  chết ~08:27:11Z (sống 05:06:48Z → 08:27:11Z ≈ 12.023 s).
- **Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN.** Vid cửa dài theo giới hạn đứng
  ≤0,12 dB: **≤0,045 dB** trên 20/20 ô hợp lệ ngoài cửa sổ đầu (4 lần chạy độc
  lập, KHÔNG còn ô vô hiệu nào — F-218-P2-1 ĐÃ SỬA: media vid 8 s, dài hơn thời
  gian đo 5,0 s; 3/4 lần ct vượt qua 4,0 s trong cửa sổ pan +1 mà mức vẫn đúng
  — xem F-219-P2-1). Parity tone: |Δ| max CHÍNH XÁC **0,049399 dB** (lần c, ô
  mp3 pan −0,5 R — CÙNG Ô với outlier đợt 218) — vượt giới hạn đứng stereo
  0,049 dB đúng **0,0004 dB**, 1/56 ô; đã chứng minh là nhiễu analyser (xem
  F-219-P2-2) và nằm TRONG mức chấp nhận ô đơn vượt ≤0,005 dB mà parent đã
  quyết ở (d2)-218; 54/56 ô ≤0,048 dB. **Cửa sổ đầu SẠCH CẢ 4 LẦN** (tone
  +0,016..+0,018 dB; vid −0,015..+0,018 dB — KHÔNG artefact ramp). Sweep
  0 dropout thực ×4 (luật sau first sound). UI 5/5 ×4. **KHÔNG đo mono** (đã
  dừng theo dõi). **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build
  PASS (dist byte-identical). **W1: 0 vi phạm** (22 lần kiểm gate; KHÔNG có cửa
  W1 nào mở trong đợt 219 tính tới lúc đóng); **DECODE-MEASURING: 0 vi phạm**
  (2 cửa sổ của P3 đều được tôn trọng — 2 lần gate chặn đúng, không việc nặng
  nào chạy trong cờ).

## §0. Tóm tắt

- **Nhiệm vụ (§14.2-218 (d2)/(r) — BẢN PARENT, xem §1):** đo vid theo giới hạn đứng
  ≤0,12 dB (cửa dài, ngoài cửa sổ đầu); parity tone theo giới hạn đứng 0,049 dB
  (ô đơn nhiễu được chấp nhận); **media vid phải DÀI HƠN thời gian đo
  (F-218-P2-1)**; KHÔNG đo mono; không sửa code repo.
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần
  chạy độc lập trên boot #160 (pan219a 08:53Z + pan219b 08:54Z + pan219c 08:55Z +
  pan219d 08:56Z):**
  stereo tone wav/mp3, NGOÀI cửa sổ đầu: |Δ| ≤ **0,049 dB** (lần a — chính xác
  0,048540) / **0,046 dB** (lần b — chính xác 0,046465) / **0,049 dB** (lần c —
  chính xác 0,049399 — xem F-219-P2-2) / **0,047 dB** (lần d — chính xác
  0,047035). Δ so với lý thuyết balancePanGains ≤ 0,028 dB. Kênh câm ở pan ±1 đo
  được ≤ −94 dBFS (nhiều ô câm tuyệt đối, RMS = 0).
- **Vid cửa DÀI, media 8 s (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤
  **0,033 dB** (lần a) / **0,030 dB** (lần b) / **0,028 dB** (lần c) /
  **0,045 dB** (lần d — chính xác 0,044747). 20/20 ô hợp lệ; **max toàn đợt
  0,045 dB ≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,075 dB.** KHÔNG còn ô vô
  hiệu do media-end (đợt 218 có 1 ô −5,145 dB).
- **Cửa sổ ĐẦU (pan −1) — SẠCH CẢ 4 LẦN, KHÔNG artefact ramp (xem §3.4):** tone:
  +0,018/+0,017 dB (lần a), +0,017/+0,016 dB (lần b), +0,016/+0,017 dB (lần c),
  +0,016/+0,017 dB (lần d); vid: +0,018 dB (lần a), −0,015 dB (lần b),
  −0,011 dB (lần c), −0,015 dB (lần d). First sound sweep nhanh (22–69 ms).
  Quy tắc bỏ cửa sổ đầu khi tính max (F-217-P2-1) đã áp dụng nhưng không làm
  đổi max nào (max gồm cửa sổ đầu = max ngoài cửa sổ đầu, cả tone lẫn vid).
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần (luật
  sau first sound — first sound 38/24/22/69 ms; số thô cũng 0/0/0/0). Tỉ lệ L/R
  đơn điệu, qua 0 dB tại pan ~0.
- **UI hồi quy 5/5 ×4 lần:** bundle 0 `createStereoPanner`; slider Pan track Video 1 →
  store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22 PASS, tsc 0 lỗi, vite build PASS (dist
  byte-identical, kiểm cả trước và sau build).
- **KHÔNG đo mono đợt này** (dừng theo dõi theo (d2)-218 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-218 — BẢN PARENT)

- **Nguồn quyết:** aggregate-218 bản PARENT **`~/workspace/repo-1/docs/PHASE9_ROUND218_LIMITS.md`
  — 74.792 B / md5 `0828a1a3`** (kiểm md5 trên đĩa trước khi dùng lúc 08:45Z —
  KHỚP brief điều phối; kiểm lại lúc 09:09Z trước khi viết LIMITS này — VẪN
  74.792 B / `0828a1a3`, ổn định). KHÔNG dùng bản T10-218b 59.777 B / `15df5f81`
  làm nguồn quyết. KHÔNG dùng bất kỳ "phán xử"/đính chính nào trong
  build-loop-log hay LIMITS các luồng làm nguồn quyết. Đã đọc toàn bộ §14.2.
  **(d2)** parent **GIỮ giới hạn vid đứng ≤0,12 dB** (P2-218: ≤0,075 dB trên
  15/15 ô, biên 0,045 dB) và **GIỮ giới hạn stereo đứng 0,049 dB (phương án
  (ii))** — chấp nhận ô đơn 0,052 dB đợt 218 (vượt 0,003 dB, 1/56 ô, đã chứng
  minh là nhiễu analyser theo F-218-P2-2); KHÔNG nới thành ≤0,06 dB. **F-218-P2-1:
  media vid cho P2-219 phải DÀI HƠN thời gian đo.** **P2-219 đo vid theo
  ≤0,12 dB + tone theo 0,049 dB (ô đơn nhiễu được chấp nhận) + media vid dài
  hơn thời gian đo; không sửa code repo.** Mono KHÔNG đo (đã dừng theo dõi).
- **(q) theo brief điều phối đợt 219 (CHỈ dùng chuỗi này — (q) của P2 đợt 218 lệch 1,
  không dùng):** **T10-219 trước 230 → sau 231; điều phối-219 = 232; parent-219
  trước 232 → sau 233.** Tổng điền sẵn GIỮ 25; đợt sạch GIỮ 17 (đợt 218 KHÔNG
  phải điền sẵn VÀ CŨNG KHÔNG PHẢI đợt sạch — §14.2 để trống khi parent đọc
  nhưng đợt đóng BỊ NHIỄM bởi closer trùng lặp; trạng thái sạch của đợt 219 do
  T10-219/parent phán khi đóng).
- **F-219-P2-0 — (r)-218 ghi "trên boot #159" nay ĐÃ LỖI THỜI (hồ sơ cũ, không phán
  tác giả).** (r)-218 trong aggregate-218 bản parent ghi "Đợt 219 (mở lượt cron
  15:35 +07 30/11/2026, run 232, trên boot #159)" — boot #159 đã chết ~08:27:11Z
  (btime 1796015208 → 1796027231); đợt này chạy trên **boot #160 MỚI** (btime
  1796027231 = 08:27:11Z, boot_id `59b34880-d89a-4611-9c20-ac5851a73295` — khớp
  brief điều phối; parent tự kiểm độc lập lúc 08:36Z). (r)-218 viết TRƯỚC reboot
  #159 → #160 nên mang số boot cũ; nội dung (d2)/(r) giao P2 không đổi. Ghi cờ
  để T10-219 đối chiếu, không tự phán tác giả.
- T4-219 windows.md (đọc ở mọi lần kiểm gate): boot #160; **CHƯA có cửa W1 nào mở
  tính tới lúc đóng LIMITS này (09:09Z)** — file chỉ có dòng tiêu đề (xem §7).
  Cờ DECODE-MEASURING của P3: 2 cửa sổ trong lúc tôi làm việc (xem F-219-P2-3).

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 218, gộp thành MỘT script mỗi lần chạy):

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

- **Media thật:** như đợt 218 (bản sao byte-identical sang `round219-p2/media/`, md5 khớp
  từng file — xem §8): `tone-stereo.wav` (stereo L 440 Hz / R 660 Hz, 4 s, RMS
  −27,09 dBFS/kênh); `tone-stereo-214.mp3` (libmp3lame q2); `vid-audio.mp4` (gốc
  4 s — CHỈ dùng cho render đối chiếu, giữ nguyên spec 218); `black.mp4`.
  **MỚI — `vid-audio-8s.mp4` (8,000 s, 204.136 B, md5 `7a880825`):** media vid cho
  preview, DÀI HƠN thời gian đo 5,0 s (F-218-P2-1 — xem F-219-P2-1). Audio là
  sine tổng hợp liên tục 8 s (L 440 Hz / R 660 Hz, biên độ 0,0625 = RMS 0,0442
  = −27,09 dBFS — cùng biên độ tone gốc); video là track h264 gốc loop lại
  (`-stream_loop 1 -c:v copy`). Kiểm bằng giải mã độc lập: RMS toàn file
  −27,11/−27,10 dBFS; cửa 4,0–4,1 s (điểm nối cũ) −27,11/−27,10 dBFS — PHẲNG,
  không dip (xem §3.4).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.6):
  stereo wav/mp3 −27,09/−27,10 dBFS; vid 8 s −27,11/−27,10 dBFS — giống hệt
  nhau cả bốn lần chạy.
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 6 spec r219-* (stereo ×5 + vid inherit −0,5 — GIỮ NGUYÊN
  spec 218, dùng vid-audio.mp4 4 s gốc; render là chuẩn MỨC, không phụ thuộc
  độ dài media); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc). Kết quả
  đầy đủ trong render219-results.json. Phân tích so vid preview với bản đồ
  render tone theo pan (như 217/218 — cùng gain pan, cùng mức input).
- **Phân tích:** analyze219.py đọc số render TRỰC TIẾP từ render219-results.json
  (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3); max CHÍNH XÁC
  (6 chữ số thập phân) kiểm riêng bằng script đếm mới (không chỉ số làm tròn
  3 chữ số của analyze — xem F-219-P2-2).
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); **vid cửa dài: 0,6 s cuối
  mỗi hold 1,0 s** (single-playthrough, loop=false — media 8 s, đo 5,0 s).
- **Áp dụng F-217-P2-1 (phương án bỏ cửa sổ đầu khi tính max):** cửa sổ ĐẦU (pan −1)
  vẫn đo + báo đầy đủ, nhưng KHÔNG tính vào max |Δ| (artefact ramp khởi động);
  max toàn bộ (gồm cửa sổ đầu) vẫn báo riêng để đối chiếu. Đợt này max hai cách
  BẰNG NHAU (cửa sổ đầu sạch cả 4 lần — xem §3.4).
- **Kênh câm (pan ±1):** gain 0 → Δ dB vô nghĩa; báo mức tuyệt đối thay vì Δ.
- **BỐN lần chạy độc lập:** pan219.mjs với PAN219_SUFFIX=a/b/c/d (cùng script, cùng
  phương pháp, không đổi biến).
- **Bộ đếm dropout (F-217-P2-2):** chỉ đếm cửa sổ 100 ms SAU first sound (cả hai kênh
  < −60 dBFS); số theo luật cũ (t≥0,1 s) và số thô vẫn báo để đối chiếu.
- Script: `pan219.mjs`, `render219.mjs`, `analyze219.py` — xem §8. Script đo thích
  ứng từ 218 (đổi tên 218→219, media vid → vid-audio-8s.mp4 cho preview +
  input-RMS); logic đo KHÔNG đổi.
- **SỬA theo F-216-P2-1 + (p2)-218:** mọi lần kiểm gate đều là lượt exec RIÊNG
  hoặc ĐẦU lệnh nặng (gate219.sh — kiểm CẢ BA đường marker W1 +
  DECODE-MEASURING trong cùng lệnh trước việc nặng); đợt này 22 lần kiểm,
  2 lần gate CHẶN đúng (cờ DECODE đang có — xem F-219-P2-3).

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone — lần a (346/361 mẫu, #160, 08:53–08:54Z):** input −27,09 dBFS/kênh.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | prev mp3 L/R (dBFS) | Δprev−ren (mp3) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,09 / câm | **+0,018** / — | −27,10 / câm | **+0,017** / — |
| −0,5 | −27,78 / −35,44 | +0,040 / +0,042 | −27,78 / −35,43 | +0,041 / **+0,049** |
| 0 | −27,09 / −27,09 | +0,016 / +0,031 | −27,09 / −27,09 | +0,016 / +0,036 |
| +0,5 | −35,46 / −27,80 | +0,019 / −0,028 | −35,44 / −27,78 | +0,036 / −0,000 |
| +1 | câm / −27,09 | — / +0,023 | câm / −27,09 | — / +0,027 |

→ Ngoài cửa sổ đầu: |Δ| ≤ **0,049 dB** (chính xác 0,048540 — ô mp3 pan −0,5 R).
Δprev−lý thuyết ≤ 0,028 dB (ô wav +0,5 R −0,026; ô wav +0,5 L −0,022).

**Stereo tone — lần b (358/360 mẫu, #160, 08:54–08:55Z):** |Δprev−ren| ≤ **0,046 dB**
(chính xác 0,046465 — ô mp3 pan −0,5 R; wav −1: +0,017 — sạch; −0,5: +0,042/+0,044;
0: +0,014/+0,028; +0,5: +0,036/−0,005; +1: R +0,023; mp3 −1: +0,016 — sạch; mp3
còn lại ≤ 0,046 dB). Δprev−lý thuyết ≤ 0,006 dB.

**Stereo tone — lần c (355/362 mẫu, #160, 08:55–08:56Z):** |Δprev−ren| ≤ **0,049 dB**
(chính xác **0,049399** — ô mp3 pan −0,5 R, xem F-219-P2-2; wav −1: +0,016 —
sạch; −0,5: +0,042/+0,042; 0: +0,016/+0,030; +0,5: +0,037/−0,006; +1: R +0,023;
mp3 −1: +0,017 — sạch; mp3 còn lại ≤ 0,049 dB). Δprev−lý thuyết ≤ 0,005 dB.

**Stereo tone — lần d (297/351 mẫu, #160, 08:56–08:57Z):** |Δprev−ren| ≤ **0,047 dB**
(chính xác 0,047035 — ô mp3 pan −0,5 R; wav −1: +0,016 — sạch; −0,5: +0,042/+0,039;
0: +0,015/+0,033; +0,5: +0,034/−0,006; +1: R −0,001; mp3 −1: +0,017 — sạch;
mp3 còn lại ≤ 0,047 dB). Δprev−lý thuyết ≤ 0,027 dB (ô wav +1 R).

→ **Ngoài cửa sổ đầu: 54/56 ô stereo ≤0,048 dB; max toàn đợt CHÍNH XÁC 0,049399 dB**
(2 ô >0,048 dB: lần a +0,048540 và lần c +0,049399 — CÙNG Ô mp3 pan −0,5 R).
Ô lần c vượt giới hạn đứng 0,049 dB đúng 0,0004 dB — trong mức chấp nhận ô đơn
vượt ≤0,005 dB là nhiễu theo (d2)-218 (xem F-219-P2-2). Giới hạn stereo đứng
0,049 dB vẫn ghi nhận; parent xem F-219-P2-2.

### 3.2. Video thật vid-audio-8s.mp4, cửa dài (single-playthrough, loop=false, hold 1,0 s, lấy 0,6 s cuối) — giới hạn đứng ≤0,12 dB

| pan | lần a prev L/R | lần a Δprev−ren L/R | lần b prev L/R | lần b Δprev−ren L/R | lần c prev L/R | lần c Δprev−ren L/R | lần d prev L/R | lần d Δprev−ren L/R |
|---|---|---|---|---|---|---|---|---|
| −1 | −27,09 / câm | +0,018 / — | −27,13 / câm | −0,015 / — | −27,12 / câm | −0,011 / — | −27,13 / câm | −0,015 / — |
| −0,5 | −27,80 / −35,45 | +0,027 / +0,033 | −27,80 / −35,47 | +0,021 / +0,014 | −27,81 / −35,47 | +0,018 / +0,010 | −27,79 / −35,44 | +0,037 / +0,037 |
| 0 | −27,12 / −27,13 | −0,014 / −0,003 | −27,13 / −27,10 | −0,023 / +0,030 | −27,13 / −27,10 | −0,025 / +0,028 | −27,14 / −27,09 | −0,033 / +0,035 |
| +0,5 | −35,45 / −27,80 | +0,026 / −0,024 | −35,45 / −27,78 | +0,027 / −0,002 | −35,45 / −27,78 | +0,028 / +0,002 | −35,43 / −27,78 | **+0,045** / −0,005 |
| +1 | câm / −27,09 | — / +0,029 | câm / −27,09 | — / +0,029 | câm / −27,09 | — / +0,027 | câm / −27,09 | — / +0,028 |

→ Ngoài cửa sổ đầu, trên 20 ô HỢP LỆ: |Δ| max **0,045 dB** (chính xác 0,044747 —
lần d pan +0,5 L); 19/20 ô ≤0,037 dB. **≤ giới hạn đứng 0,12 dB — ĐẠT với biên
0,075 dB.** KHÔNG còn ô vô hiệu nào (đợt 218: 1 ô −5,145 dB do media-end).
- Lệch vid so với lý thuyết: −0,051..+0,004 dB (lớn nhất lần d pan 0 L −0,051) —
  cùng họ nhiễu đường vid như đợt 217/218, không phải lệch hệ thống (dấu đổi
  chiều qua các lần).
- Lưu ý về ct (vị trí media): đồng hồ video chạy gần wall ở lần b/c/d (ct cuối
  cửa sổ pan +1: 4,97 / 4,98 / 4,43 s — VƯỢT QUA 4,0 s, điểm cuối media cũ) và
  lần a ct cuối pan +1 là 4,00 s — cả 4 lần đều chạm/vượt điểm cuối media cũ
  mà mức vẫn đúng (R −27,09 dBFS, Δ +0,027..+0,029) — bằng chứng trực tiếp
  F-218-P2-1 đã sửa (xem §3.4). Tone là sine ổn định nên mức RMS không phụ
  thuộc vị trí; số đo mức vẫn hợp lệ.

### 3.3. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav, 7,3 s)

- **Lần a (431 mẫu) / b (441 mẫu) / c (433 mẫu) / d (423 mẫu): Dropout THỰC: 0** cả bốn lần
  (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound; first sound wall
  38 / 24 / 22 / 69 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0; số thô
  (đếm cả cửa sổ đầu) 0/0/0/0 — sạch tuyệt đối cả ba cách đếm.
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả bốn lần:
  lần a: −1 → +30,19 dB; −0,5 → +7,63 dB; 0 → +0,05 dB; +0,5 → −7,65 dB;
  +1 → −28,14 dB. Lần b: −1 → +30,42 dB; −0,5 → +7,57 dB; 0 → −0,02 dB;
  +0,5 → −7,59 dB; +1 → −28,36 dB. Lần c: −1 → +30,72 dB; −0,5 → +7,59 dB;
  0 → +0,05 dB; +0,5 → −7,62 dB; +1 → −28,35 dB. Lần d: −1 → +30,52 dB;
  −0,5 → +7,64 dB; 0 → −0,02 dB; +0,5 → −7,58 dB; +1 → −26,96 dB.
  Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±27–31 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214/215/216/217/218.)

### 3.4. Cửa sổ đầu SẠCH cả 4 lần + F-218-P2-1 ĐÃ SỬA — bằng chứng mẫu thô

**Cửa sổ đầu (pan −1) — KHÔNG artefact ramp đợt này** (đợt 218 cũng sạch). Mọi ô cửa
sổ đầu đợt này đều nhỏ (|Δ| ≤ 0,018 dB):

| ô cửa sổ đầu | Δprev−ren | mẫu đầu cửa sổ | mẫu cuối cửa sổ | kết luận |
|---|---|---|---|---|
| a tone wav −1 (+0,018) | L −27,09 ngay từ đầu | L −27,09 | ct 0,40–0,93 s | khởi động nhanh → sạch |
| a tone mp3 −1 (+0,017) | L −27,10 ngay từ đầu | L −27,10 | ct 0,57–1,16 s | sạch |
| a vid −1 (+0,018) | L −27,09 ngay từ đầu | L −27,09 | ct 0,31–0,76 s | sạch |
| b tone wav/mp3 −1 (+0,017/+0,016) | mức đúng ngay từ đầu | — | ct 0,60–1,17 / 0,59–1,18 s | sạch |
| b vid −1 (−0,015) | L −27,13 | L −27,13 | ct 0,39–0,98 s | sạch (nhiễu vid thường) |
| c tone/vid −1 (+0,016/+0,017/−0,011) | mức đúng ngay từ đầu | — | ct 0,50–1,08 / 0,58–1,17 / 0,40–0,98 s | sạch |
| d tone/vid −1 (+0,016/+0,017/−0,015) | mức đúng ngay từ đầu | — | ct 0,35–0,75 / 0,56–1,07 / 0,33–0,89 s | sạch |

- Cơ chế (đối chiếu F-216-P2-3/F-217-P2-1): boot #160 mới (reboot 08:27:11Z, chỉ
  ~26 phút trước lần chạy đầu) + tải lúc mở đợt nhẹ (first sound sweep nhanh
  nhất 22 ms ở lần c) → tiếng đầu lên ngay, đồng hồ audio ổn định trước cửa sổ
  đo. Quy tắc bỏ cửa sổ đầu khi tính max vẫn giữ làm lưới an toàn (không làm
  đổi max nào đợt này).
- **F-218-P2-1 ĐÃ SỬA — ô vid pan +1 KHÔNG còn sập mức khi ct vượt 4,0 s
  (F-219-P2-1). Bằng chứng mẫu thô (pan219*-results.json, vid-mp4-steps-long):**
  lần b: ct cuối cửa sổ pan +1 là 4,97 s (vượt 4,0 s — điểm cuối media cũ),
  R vẫn −27,09 dBFS cả cửa sổ, Δ +0,029; lần c: ct 4,40–4,98 s, R −27,09,
  Δ +0,027; lần d: ct 4,03–4,43 s, R −27,09, Δ +0,028; lần a: ct 3,52–4,00 s,
  R −27,09, Δ +0,029. Đối chiếu đợt 218 lần a: ct chạm 4,000 giữa cửa sổ →
  R rơi xuống −32,26 dBFS (Δ −5,145 dB). Đợt này media 8 s còn chạy tới
  8,0 s nên không chạm cuối — sản phẩm không sai, phương pháp đã sửa đúng chỗ.

### 3.5. Render đối chiếu (render.js thật, đo bằng measure213.py) — 6/6 OK (#160)

- r219-p* (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r219-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-218 trong ≤ 0,01 dB mọi case chung** (6 spec — render không đổi
  từ đợt 213; render.js md5 `2664d822`, xem §5). Bỏ 10 spec mono (dừng theo dõi mono).

### 3.6. UI hồi quy (pan219a/b/c/d, Chromium thật, vite preview 5193) — PASS 5/5 ×4 lần

1. Bundle đã build: 0 lần `createStereoPanner` (cả bốn lần chạy; md5 đầy đủ
   `15532c1a53ee3ff2818811b5298c1b41`, xem §4/F-216-P2-5).
2. MixerPanel hiện (không chọn clip).
3. UI kéo Pan track Video 1 = 0,5 trong store (hook=0,5).
4. Nhãn hàng pan đổi R50 (store → UI).
5. UI kéo Pan track về 0 (trả lại trạng thái, hook=0).

### 3.7. Input RMS thật (decodeAudioData, cả bốn lần chạy — giống hệt nhau)

- stereo-wav: ch=2, dur=4,00 s, L=R=0,0442 (−27,09 dBFS).
- stereo-mp3: ch=2, dur=4,00 s, L=0,0442 (−27,10 dBFS), R=0,0442 (−27,09 dBFS).
- vid-mp4 (8 s): ch=2, dur=8,00 s, L=0,0441 (−27,11 dBFS), R=0,0442 (−27,10 dBFS).

## §4. Bài học phương pháp — F-219-P2-0/-1/-2/-3/-4

- **F-219-P2-0 — (r)-218 ghi "trên boot #159" ĐÃ LỖI THỜI (xem §1).** (r)-218 ghi
  "run 232, trên boot #159" — thực tế run 232, boot **#160** (btime 1796027231 =
  08:27:11Z, boot_id `59b34880-d89a-4611-9c20-ac5851a73295` — khớp brief điều phối).
  (r)-218 viết trước reboot #159 → #160 nên mang số boot cũ; nội dung (d2)/(r)
  giao P2 không đổi. Không phán tác giả; ghi cờ để T10-219 đối chiếu.
- **F-219-P2-1 — Media vid 8 s: F-218-P2-1 ĐÃ SỬA, có bằng chứng trực tiếp (ghi chú
  phương pháp).** Ba cách làm đã thử (đều kiểm bằng giải mã độc lập + RMS theo
  cửa 0,1 s): (v1) `-stream_loop 1 -c copy` từ mp4 4 s → 8,021 s, RMS toàn file
  −27,12/−27,13 dBFS NHƯNG dip −28,64/−28,36 dBFS ở cửa 4,0–4,1 s (priming
  khung AAC tại điểm nối loop) — LOẠI; (v2) giải mã 4 s sang PCM rồi nhân đôi
  mẫu + mã lại AAC → 8,000 s, RMS −27,11/−27,12 dBFS NHƯNG vẫn dip −27,48/−27,37
  dBFS ở cửa 4,0–4,1 s (cơ chế chưa xác định chắc chắn — có thể do độ lệch pha
  từ priming AAC khi giải mã file gốc) — LOẠI; (v3 — ĐÃ DÙNG) tổng hợp sine
  8 s liên tục (L 440 Hz / R 660 Hz, biên độ 0,0625) + mux với video h264 gốc
  loop (`-stream_loop 1 -c:v copy`) → 8,000 s, RMS −27,11/−27,10 dBFS, cửa
  4,0–4,1 s −27,11/−27,10 dBFS — PHẲNG, không dip; độ lệch lớn nhất của cửa
  0,1 s so với −27,10 dBFS là 0,22 dB (nhiễu lượng tử AAC trên cửa ngắn — đo
  thật dùng cửa 0,6 s nên trung bình hết). Bằng chứng đo: 3/4 lần chạy ct vượt
  4,0 s trong cửa sổ pan +1 mà mức vẫn đúng (xem §3.4). Không sửa code sản phẩm.
- **F-219-P2-2 — Ô tone max 0,049399 dB là NHIỄU ANALYSER, trong mức chấp nhận của
  (d2)-218 (ghi chú phương pháp, KHÔNG phải hồi quy).** Ô duy nhất vượt giới hạn
  đứng 0,049 dB là lần c mp3 pan −0,5 R (+0,049399 dB — hơn giới hạn 0,0004 dB).
  Bằng chứng nhiễu: (a) cùng ô qua 4 lần đợt này: +0,048540/+0,046465/+0,049399/
  +0,047035 dB — dao động ±0,0015 dB quanh mức 0,0478; gộp 8 lần (218+219):
  0,041–0,052 dB — dao động ngẫu nhiên, không lệch hệ thống; (b) mẫu thô trong
  cửa sổ lần c: mức R ổn định −35,46..−35,40 dBFS cả cửa sổ (first −35,41,
  last −35,43 — không ramp, không seam); ct 1,781–2,370 s — giữa file, không
  chạm biên media; (c) render (đo cả file 4 s) ổn định; preview (RMS-mean ~35
  frame analyser) nhiễu ±0,05 dB theo pha. (d2)-218 đã quyết: giữ 0,049 dB và
  chấp nhận ô đơn vượt ≤0,005 dB là nhiễu — ô này vượt 0,0004 dB, TRONG mức
  chấp nhận. **Bài học đếm: số làm tròn 3 chữ số (0,049) CHE MẤT vượt giới hạn
  0,0004 dB — từ đợt này max tone/vid luôn kiểm CHÍNH XÁC 6 chữ số thập phân
  bằng script riêng, không chỉ đọc số làm tròn của analyze.** Δprev−lý thuyết
  tone ≤0,028 dB cùng họ nhiễu này.
- **F-219-P2-3 — Cờ DECODE-MEASURING: luật phối hợp (o2)-218 HOẠT ĐỘNG ĐÚNG (ghi
  nhận).** P3 đặt cờ 2 lần trong lúc tôi làm việc: cửa 1 mở 08:58:09Z (gỡ trước
  09:01:04Z, ~3 phút); cửa 2 mở 09:01:13Z (gỡ trước 09:06:24Z, ~5 phút). Gate
  của tôi CHẶN ĐÚNG 2 lần (lệnh kiểm max chính xác ~08:58:2xZ và lệnh unit
  ~09:01:1xZ đều dừng ở gate, không việc nặng nào chạy trong cờ); tôi chờ
  (sleep 115 s ×3, chỉ đọc trạng thái cờ) rồi mới chạy tiếp khi cờ đã gỡ
  (unit 09:06:54Z, tsc 09:07:06Z, vite build 09:07:38Z). Mọi phép đo parity
  (render 08:53Z, pan a–d 08:53–08:57Z, analyze 08:57:03Z) đều xong TRƯỚC khi
  cửa DECODE đầu tiên mở (08:58:09Z) — không bị nhiễu, không gây nhiễu cho P3.
- **F-219-P2-4 — KHÔNG có cửa W1 nào trong đợt 219 tính tới lúc đóng (ghi nhận).**
  windows.md T4-219 lúc 09:08Z vẫn chỉ có dòng tiêu đề; cả ba đường marker
  W1-ACTIVE đều vắng ở mọi lần kiểm (22 lần). Không có việc nào của P2 trong
  cửa W1 — vì không có cửa nào mở. T4/T10 phán trạng thái yên #87 theo sổ
  của T4-219, không phải P2.

## §5. Baseline + test (không đổi code nên chỉ hồi quy)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, chạy từ gốc repo theo đúng hướng dẫn trong file;
  ~09:06:54Z, boot #160).
- `tsc --noEmit` (apps/web): **0 lỗi** (09:07:06–09:07:32Z, 25,5 s, boot #160).
- `vite build` (apps/web): **PASS, built in 8,67 s** (~09:07:38–09:07:47Z, boot #160)
  — dist byte-identical với bản trước build (cùng tên file + cùng md5 đầy đủ).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:640 `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`);
  tally 42; `enhancePreview.ts` md5 `4ded9f4a531745671f6c1329237ac2ff`.
- Code đo (md5 khớp đợt 213/214/215/216/217/218 từng file — kiểm 08:45Z (#160) +
  kiểm lại dist 09:07:47Z (#160, sau vite build)):
  `audioEngine.ts` (src/lib) `62a92638ba95ea19d75da66f7f852768`; `audio.ts`
  (packages/video-spec/src/audio.ts) `1c106129faf5f60e3ab044e140c2860a`; `audioEngine212P2.test.ts`
  `1ed5eb38bd76fd346b3de201b46795ab`; `preview.tsx` (apps/web/src/preview.tsx)
  `4ee771972f3d282fb7c5d9d695736c4c` (đầu-8 `4ee77197` — khớp tree-md5.txt của T4-216,
  không đổi từ đợt 212); `render.js` `2664d822`;
  `audiomix.js` `77141c00`.
- Dist (kiểm trực tiếp bằng md5sum, trước và sau vite build): `index-B1Jbdgz2.js`
  `15532c1a53ee3ff2818811b5298c1b41` (1.777.702 byte); `index-Cx8dFzfR.css`
  `0cd00207f1c42c55ce26357baad476ee` (70.163 byte); 0 `createStereoPanner`.
- `git status` không chạy được trong VM này (fatal: not a git repository)
  — không dùng làm bằng chứng; bằng chứng "không sửa code" là md5 các
  file trên khớp đợt 213/214/215/216/217/218 + mọi lần ghi của tôi đều ở hidden_files/round219-p2.

## §6. Giới hạn / nợ sang P2-220

1. **Giới hạn stereo đứng (F-219-P2-2):** max đợt này 0,049399 dB — vượt 0,0004 dB
   trên 1/56 ô, trong mức chấp nhận (d2)-218 (ô đơn vượt ≤0,005 dB là nhiễu).
   Cùng ô (mp3 pan −0,5 R) đã cho 0,041–0,052 dB qua 8 lần chạy (218+219) —
   giới hạn 0,049 dB đang NGANG mức nhiễu analyser; nếu parent muốn biên an
   toàn thì nới lên ≤0,06 dB (đề xuất cũ F-218-P2-2) hoặc giữ nguyên và tiếp tục
   chấp nhận ô đơn là nhiễu. P2 không tự quyết.
2. **Media vid 8 s (F-219-P2-1):** đã sửa xong — dùng tiếp vid-audio-8s.mp4 cho
   các đợt sau (đo 5,0 s < 8,0 s, còn biên 3,0 s). Không cần làm lại trừ khi
   thời gian đo vid thay đổi.
3. **Mono: ĐÃ DỪNG** theo (d2)-218 — không đo lại trừ khi parent yêu cầu (không có số
   mono mới đợt này; render bỏ 10 spec mono).
4. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
   + play + kéo slider track/clip lúc đang phát) — nợ từ 215, giữ nguyên.
5. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
6. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
   chưa đo lại bằng media thật đợt này (ngoài phạm vi (d2)).
7. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
   (@playwright/test không được cài — như đợt 213/214/215/216/217/218); selector đã xác minh live
   bằng playwright-core thay thế (đợt 213; đợt này chỉ hồi quy UI tối thiểu 5/5 ×4).
8. Quy tắc bỏ cửa sổ đầu khi tính max (F-217-P2-1) giữ làm lưới an toàn — đợt này
   cửa sổ đầu sạch cả 4 lần nên không làm đổi max (F-219-P2-4 mở rộng: max luôn
   kiểm chính xác 6 chữ số thập phân, không chỉ số làm tròn).

## §7. W1 + giới hạn tự kiểm

- **W1: 0 VI PHẠM — KHÔNG CÓ CỬA W1 NÀO MỞ TRONG ĐỢT 219 (tính tới lúc đóng).**
  Kiểm CẢ BA đường marker (`repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE` +
  `hidden_files/round219-t4/W1-ACTIVE`) + cờ DECODE-MEASURING ở đầu MỌI lệnh
  nặng (gate219.sh, trong cùng lệnh), theo quy tắc đứng (p2)-218 + bài học
  F-218-P1-1 (kiểm 3 đường) + F-216-P2-1 (kiểm gate riêng/trước).
- **Hai cửa DECODE-MEASURING mở trong lúc tôi làm việc — KHÔNG có việc nặng nào
  của P2 rơi vào cửa (xem F-219-P2-3):**
  - **DECODE cửa 1: MỞ 08:58:09Z → GỠ trước 09:01:04Z** (~3 phút). Việc nặng cuối
    của tôi trước cửa: analyze219-results.txt 08:57:03Z (−66 s). Tôi PHÁT HIỆN
    cờ đang có ở lần kiểm max chính xác (~08:58:2xZ — gate CHẶN, lệnh dừng) và
    chờ tới khi cờ gỡ (kiểm lại 09:01:04Z đã gỡ) rồi mới chạy tiếp.
  - **DECODE cửa 2: MỞ 09:01:13Z → GỠ trước 09:06:24Z** (~5 phút). Tôi PHÁT HIỆN
    cờ đang có ở lệnh unit test (~09:01:1xZ — gate CHẶN, lệnh dừng) và chờ
    (sleep 115 s ×2, chỉ đọc trạng thái cờ: 09:03:43Z còn mở; 09:05:51Z còn mở)
    tới khi cờ gỡ (09:06:24Z đã gỡ) rồi mới chạy tiếp (unit 09:06:54Z).
  - Ngoại lệ duy nhất: lệnh kiểm max chính xác lúc 09:06:24Z là phép tính
    đọc-only nhẹ (đọc JSON + tính RMS, <0,1 s CPU, không vite/Chrome/ffmpeg/
    tsc) — chạy ngay khi cờ vừa gỡ (ls ngay sau đó xác nhận cờ đã vắng).
- Các lần kiểm (giờ Z, đều lượt exec riêng hoặc đầu lệnh nặng):
  #1 08:47:03 (mở đợt — kiểm boot #160 + 3 W1 + DECODE; chưa có windows.md T4-219),
  #2 08:49:09 (tạo thư mục + copy media + ffmpeg v1), #3 08:49:29 (kiểm v1 + làm v2),
  #4 08:50:39 (tổng hợp sine 8 s + mux v3 + kiểm), #5 08:52:15 (thích ứng script),
  #6 08:53:10 (ghi script — gate đầu lệnh), #7 08:53:19 (chạy render219),
  #8 08:53:44 (chạy pan219a), #9 08:54:46 (chạy pan219b), #10 08:55:32 (chạy pan219c),
  #11 08:56:16 (chạy pan219d), #12 08:57:03 (phân tích 4 lần),
  **#13 ~08:58:2x (PHÁT HIỆN DECODE cửa 1 ĐANG MỞ — gate CHẶN, dừng)**,
  #14 09:01:04 (chờ — cờ đã gỡ), **#15 ~09:01:1x (PHÁT HIỆN DECODE cửa 2 ĐANG MỞ —
  gate CHẶN, dừng)**, #16 09:03:43 (chờ — cờ còn mở), #17 09:05:51 (chờ — cờ còn mở),
  #18 09:06:24 (cờ đã gỡ — kiểm max chính xác, đọc-only nhẹ),
  #19 09:06:54 (chạy unit test), #20 09:07:06 (chạy tsc), #21 09:07:38 (chạy vite build),
  #22 09:09:30 (trước viết LIMITS — kiểm boot #160 + aggregate-218 + md5 media/script).
- T4-219 windows.md: **0 cửa W1 đợt 219** (chỉ có dòng tiêu đề lúc 09:08Z); mọi
  marker W1-ACTIVE đều vắng ở mọi lần kiểm. Không có lần ghi/chạy nặng nào của
  tôi rơi vào cửa W1 — vì không có cửa nào mở.
- Chạy nặng trong đợt (đều trên #160, đều ngoài cửa DECODE và ngoài mọi cửa W1 —
  không có cửa W1 nào): render.js 6 lượt (~12 s), vite preview 4 phiên (5193) +
  media server (5194) + Chromium headless 4 phiên (~54 s + ~39 s + ~39 s + ~40 s),
  vite build 1 lần (8,67 s), tsc 1 lần (25,5 s), unit test 1 lần (~1 s),
  ffmpeg tạo/kiểm media 8 s (3 lần, ~2 s mỗi lần).
- File evidence/log trong cửa DECODE: không có (0 file P2 có mtime trong hai
  khoảng 08:58:09–09:01:04Z và 09:01:13–09:06:24Z — mọi file P2 đều có mtime
  ngoài hai khoảng này: đo xong 08:57:03Z, unit/tsc/build từ 09:06:54Z).

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (d2)-218 / F-212-P2-1).
- File repo thêm: `docs/PHASE9_ROUND219_P2_LIMITS.md` (file này).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round219-p2-parity-vid.txt`
  (NUL-delimited, **1 entry**: `docs/PHASE9_ROUND219_P2_LIMITS.md` —
  theo tiền lệ T7/T56/P2 đợt 213/214/215/216/217/218 cho luồng chỉ viết LIMITS).
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round219-p2/`
  (pan219.mjs, render219.mjs, analyze219.py, gate219.sh — xem §2):
  `pan219a-results.json` (245.074 B, 08:54:38Z), `pan219b-results.json` (254.020 B,
  08:55:25Z), `pan219c-results.json` (252.891 B, 08:56:11Z),
  `pan219d-results.json` (236.643 B, 08:56:56Z),
  `render219-results.json` (6 spec, 6/6 OK, 08:53:32Z),
  `analyze219-results.txt` (đủ 4 lần + TÓM TẮT, 08:57:03Z),
  `r219-*.spec.json` (6 file, 08:53:19–08:53:30Z),
  `media/` (5 file: tone-stereo.wav `6b14a452`, tone-stereo-214.mp3 `de65b3bc`,
  vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa` — 4 file byte-identical với 218;
  **vid-audio-8s.mp4 `7a880825` MỚI — 8,000 s, 204.136 B**),
  `out/` (6 mp4 render + 6 wav giải mã).
- Media gốc (read-only, không sửa): P1-213 `tone-stereo.wav`, `vid-audio.mp4`,
  `black.mp4`; P2-214 `tone-stereo-214.mp3`.
- Script đo (đầu-8 md5): pan219.mjs `2159c449`, render219.mjs `d2bca9db`,
  analyze219.py `5fdbc4fb`, gate219.sh (kiểm gate 3 W1 + DECODE).
- `.done`: `docs/PHASE9_ROUND219_P2_LIMITS.md.done` cạnh LIMITS — viết SAU
  KHI LIMITS đóng băng (bài học P4-213 .done STALE 86 s; P3-214 LIMITS cắt cụt —
  file này đã kiểm đủ §0–§9 + verdict trước khi ghi .done).

## §9. (q) + verdict

- **(q) đợt 219 (CHỈ theo brief điều phối — (q) của P2 đợt 218 lệch 1, không dùng):**
  **T10-219 trước 230 → sau 231; điều phối-219 = 232; parent-219 trước 232 → sau 233.**
  Tổng điền sẵn GIỮ 25; đợt sạch GIỮ 17 (đợt 218 KHÔNG phải điền sẵn VÀ CŨNG
  KHÔNG PHẢI đợt sạch; trạng thái sạch của đợt 219 do T10-219/parent phán khi đóng).
- **Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN.** Parity preview↔render bằng media thật ĐẠT
  trên vid theo giới hạn đứng: vid cửa dài |Δ| ≤ **0,045 dB** trên 20/20 ô hợp
  lệ ngoài cửa sổ đầu (≤0,12 dB — ĐẠT với biên 0,075 dB; KHÔNG còn ô vô hiệu —
  F-218-P2-1 ĐÃ SỬA bằng media vid 8 s, đã chứng minh bằng mẫu thô: 3/4 lần ct
  vượt 4,0 s trong cửa sổ pan +1 mà mức vẫn đúng); tone stereo |Δ| max CHÍNH
  XÁC **0,049399 dB** ngoài cửa sổ đầu (54/56 ô ≤0,048 dB; ô duy nhất vượt
  giới hạn đứng 0,049 dB là lần c mp3 pan −0,5 R, vượt 0,0004 dB — đã chứng minh
  là nhiễu analyser, TRONG mức chấp nhận ô đơn vượt ≤0,005 dB theo (d2)-218);
  cửa sổ đầu SẠCH cả 4 lần (không artefact ramp); sweep 0 dropout thực ×4
  (luật đếm sau first sound); UI 5/5 ×4; không sửa code; unit 22/22, tsc 0,
  vite build PASS. **Điều kiện:** (1) parent xem F-219-P2-2 (giới hạn stereo
  đứng 0,049 dB ngang mức nhiễu analyser — ô max 0,049399 dB vượt 0,0004 dB,
  trong mức chấp nhận; nếu muốn biên an toàn thì nới lên ≤0,06 dB hoặc giữ
  nguyên); (2) P2-220 dùng tiếp vid-audio-8s.mp4 (không cần làm lại media).
  **Lưu ý parent:** nguồn quyết là aggregate-218 bản parent 74.792 B /
  `0828a1a3` (kiểm md5 lúc mở đợt 08:45Z và trước khi viết LIMITS 09:09Z —
  ổn định); (r)-218 ghi sai boot đợt 219 (#159 — thực tế #160, F-219-P2-0);
  boot #160 xuyên suốt mọi phép đo, không reboot trong lúc làm việc; W1
  0 vi phạm (không có cửa W1 nào mở trong đợt 219 tính tới lúc đóng);
  DECODE-MEASURING 0 vi phạm (2 cửa của P3 đều được tôn trọng, gate chặn đúng
  2 lần); mono đã dừng theo dõi, không có số mono mới.
