# PHASE9 — ROUND 218 — P2 LIMITS (mixer preview: parity bằng media thật + vid theo giới hạn đứng mới ≤0,12 dB)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 28 theo hướng mới.
- Hạn cờ ~05:00Z, hạn cứng 05:35:51Z ngày 30/11/2026. Đóng ~03:13Z.
- Boot: **#157** (`416632e8-6103-4a26-bf27-526dc32bf33e`, btime 1796005949 = 02:32:29Z —
  khớp brief điều phối) cho TOÀN BỘ render + parity 4 lần + unit/tsc/build. **Reboot
  #157 → #158 lúc ~03:06:40Z (btime 1796008000, boot_id `a4d44c34-3296-4922-b739-
  cfd28a14d723`), SAU KHI mọi phép đo xong, TRƯỚC KHI viết LIMITS này** (xem
  F-218-P2-4). Boot #157 sống 2.051 s = 34m11s. LIMITS/.done/paths viết trên #158.
- **Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN.** Vid cửa dài theo giới hạn đứng MỚI
  ≤0,12 dB: **≤0,075 dB** trên 15/15 ô hợp lệ ngoài cửa sổ đầu (1 ô vô hiệu do
  media kết thúc giữa cửa sổ — artefact phương pháp, đã chứng minh bằng mẫu thô,
  xem F-218-P2-1). Parity tone giữ vững: |Δ| ≤ **0,052 dB** ngoài cửa sổ đầu
  (56 ô, 4 lần chạy độc lập; 55/56 ô ≤0,048 dB — ô duy nhất 0,052 dB vượt giới
  hạn đứng stereo 0,049 dB chỉ 0,003 dB, đã chứng minh là nhiễu analyser, xem
  F-218-P2-2). **Cửa sổ đầu SẠCH CẢ 4 LẦN** (tone +0,002..+0,018 dB; vid
  −0,044..+0,013 dB — KHÔNG còn artefact ramp; quy tắc bỏ cửa sổ đầu khi tính
  max (F-217-P2-1) đã áp dụng nhưng không làm đổi max nào). Sweep 0 dropout thực
  ×4 (luật sau first sound). UI 5/5 ×4. **KHÔNG đo mono** (đã dừng theo dõi).
  **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist
  byte-identical, kiểm lại cả sau reboot). **W1: 0 vi phạm** (14 lần kiểm gate,
  đều lượt exec riêng; 2 cửa W1a/W1b mở trong lúc tôi làm việc — KHÔNG có file
  hay lần chạy nào của P2 rơi vào cửa, đã quét mtime đối chiếu).

## §0. Tóm tắt

- **Nhiệm vụ (§14.2-217 (d2) — BẢN PARENT, xem §1):** đo vid theo giới hạn đứng
  MỚI ≤0,12 dB (cửa dài, ngoài cửa sổ đầu); parity tone tiếp; KHÔNG đo mono;
  không sửa code repo.
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần
  chạy độc lập trên boot #157 (pan218a 02:48Z + pan218b 02:49Z + pan218c 02:50Z +
  pan218d 02:51Z):**
  stereo tone wav/mp3, NGOÀI cửa sổ đầu: |Δ| ≤ **0,047 dB** (lần a) / **0,048 dB**
  (lần b) / **0,044 dB** (lần c) / **0,052 dB** (lần d — ô mp3 pan −0,5 R, xem
  F-218-P2-2); Δ so với lý thuyết balancePanGains ≤ 0,045 dB (ô wav pan +0,5 lần a
  — nhiễu frame analyser, đã chứng minh bằng mẫu thô). Kênh câm ở pan ±1 đo được
  ≤ −94 dBFS (nhiều ô câm tuyệt đối, RMS = 0).
- **Vid cửa DÀI (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤ **0,029 dB**
  (lần a, trên các ô hợp lệ) / **0,075 dB** (lần b — ô pan +0,5 R) / **0,024 dB**
  (lần c) / **0,070 dB** (lần d — ô pan +0,5 R). 14/15 ô hợp lệ ≤0,070 dB; **max
  toàn đợt 0,075 dB ≤ giới hạn đứng mới 0,12 dB — ĐẠT với biên 0,045 dB.**
  Ô vid pan +1 lần a (Δ −5,145 dB) VÔ HIỆU: media 4 s kết thúc giữa cửa sổ đo
  (ct chạm 4,000 ở wall 4,594 s; mẫu thô R rơi từ −27,09 xuống −inf — xem
  F-218-P2-1). Không tính vào max.
- **Cửa sổ ĐẦU (pan −1) — SẠCH CẢ 4 LẦN, KHÔNG artefact ramp (xem §3.4):** tone:
  +0,017/+0,016 dB (lần a), +0,018/+0,017 dB (lần b), +0,017/+0,015 dB (lần c),
  +0,002/+0,017 dB (lần d); vid: +0,004 dB (lần a), −0,044 dB (lần b),
  +0,013 dB (lần c), −0,023 dB (lần d). First sound sweep nhanh nhất từ trước
  tới nay ở lần a (32 ms). Quy tắc F-217-P2-1 (bỏ cửa sổ đầu khi tính max) đã
  áp dụng trong analyze218.py nhưng KHÔNG làm đổi max nào đợt này (max gồm cửa
  sổ đầu = max ngoài cửa sổ đầu, cả tone lẫn vid hợp lệ).
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần (luật
  sau first sound — first sound 32/103/36/195 ms; số thô 0/1/0/0 — ô thô duy
  nhất ở lần b là cửa sổ trước khi tiếng lên). Tỉ lệ L/R đơn điệu, qua 0 dB tại
  pan ~0.
- **UI hồi quy 5/5 ×4 lần:** bundle 0 `createStereoPanner`; slider Pan track Video 1 →
  store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22 PASS, tsc 0 lỗi, vite build PASS (dist byte-identical
  với bản trước build — kiểm cả trước và sau reboot #158).
- **KHÔNG đo mono đợt này** (dừng theo dõi theo (d2)-217 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-217 — BẢN PARENT)

- **Nguồn quyết:** aggregate-217 bản PARENT **`~/workspace/repo-1/docs/PHASE9_ROUND217_LIMITS.md`
  — 91.085 B / md5 `5110d282`** (đọc lúc 02:44Z khi mở đợt; khớp brief điều phối).
  Đọc toàn bộ §14.2 của bản này. **(d2)** parent **CHẤP NHẬN giới hạn đứng mới cho
  vid ≤0,12 dB (cửa dài, ngoài cửa sổ đầu)** — bằng chứng: vid cửa dài đợt 217
  ≤0,113 dB (14/16 ô ≤0,057 dB); tone stereo ≤0,048 dB (4 lần chạy độc lập,
  31/32 ô). **P2-218 đo vid theo giới hạn mới; không sửa code repo.** Mono KHÔNG
  đo (đã dừng theo dõi theo (d2)-216).
- **(q) theo bản parent:** parent-217 = 227 (lần thứ 227 liên tiếp parent đếm độc lập
  khớp T10 — theo (q)-217 bản parent `5110d282`: T10-217 trước 224 → sau 225;
  điều phối-217 = 226; parent-217 trước 226 → sau 227). **Tổng điền sẵn GIỮ 25;
  đợt sạch GIỮ 17** (đợt 217 là đợt sạch thứ mười bảy; trạng thái sạch của đợt
  218 do T10-218/parent phán khi đóng).
- **F-218-P2-0 — (r)-217 ghi SAI run/boot của đợt 218 (hồ sơ cũ, không phán tác giả).**
  (r)-217 trong aggregate-217 bản parent ghi "Đợt 218 (mở lượt cron 09:35 +07
  30/11/2026, run 229, trên boot #156)" — SAI cả hai: đợt này mở **lượt cron
  09:35 +07 30/11, run 230**, trên **boot #157** (btime 1796005949 = 02:32:29Z,
  boot_id `416632e8-6103-4a26-bf27-526dc32bf33e` — khớp brief điều phối + T4-218
  windows.md + T5 POSTBOOT #157 lúc 02:46:39Z). (r)-217 viết TRƯỚC reboot
  #156 → #157 (02:32:29Z) nên mang số run/boot cũ; nội dung (d2)/(r) giao P2
  không đổi. Ghi cờ để T10-218 đối chiếu, không tự phán tác giả.
- T4-218 windows.md (đọc ở mọi lần kiểm gate): boot #157, btime 1796005949;
  **W1a MỞ 02:52:57Z → ĐÓNG NGOÀI 02:56:47Z; W1b MỞ 03:01:43Z → ĐÓNG NGOÀI
  03:04:33Z** (xem §7 — KHÔNG có việc nào của P2 trong cửa); cờ POSTBOOT #157
  của T5 chính xuất hiện 02:46:39Z (gate0=T5).
- **Reboot giữa đợt (F-218-P2-4):** boot #157 chết ~03:06:40Z, boot #158 mới
  (btime 1796008000, boot_id `a4d44c34-3296-4922-b739-cfd28a14d723`) — xảy ra
  SAU mọi phép đo của P2 (đo xong 03:01Z), TRƯỚC khi viết LIMITS này. Mọi số đo
  trong file này đều trên #157; LIMITS/.done/paths viết trên #158.

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 217, gộp thành MỘT script mỗi lần chạy):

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

- **Media thật:** như đợt 217 (bản sao byte-identical sang `round218-p2/media/`, md5 khớp
  từng file — xem §8): `tone-stereo.wav` (stereo L 440 Hz / R 660 Hz, 4 s, RMS
  −27,09 dBFS/kênh); `vid-audio.mp4` (video thật, audio AAC stereo L 440 / R 660, 4 s);
  `tone-stereo-214.mp3` (libmp3lame q2). **KHÔNG copy media mono đợt này** (mono-tone,
  maianh — đã dừng theo dõi mono).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.6):
  stereo wav/mp3/vid −27,09/−27,10/−27,10 dBFS — giống hệt đợt 217, cả bốn lần chạy.
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 6 spec r218-* (stereo ×5 + vid inherit −0,5); đo RMS L/R bằng
  measure213.py của P1 (chỉ gọi đọc). Kết quả đầy đủ trong render218-results.json.
- **Phân tích:** analyze218.py đọc số render TRỰC TIẾP từ render218-results.json
  (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3).
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); **vid cửa dài: 0,6 s cuối
  mỗi hold 1,0 s** (single-playthrough, loop=false — như thí nghiệm vid216d).
- **Áp dụng F-217-P2-1 (phương án bỏ cửa sổ đầu khi tính max):** cửa sổ ĐẦU (pan −1)
  vẫn đo + báo đầy đủ, nhưng KHÔNG tính vào max |Δ| (artefact ramp khởi động);
  max toàn bộ (gồm cửa sổ đầu) vẫn báo riêng để đối chiếu. Đợt này max hai cách
  BẰNG NHAU (cửa sổ đầu sạch cả 4 lần — xem §3.4).
- **Kênh câm (pan ±1):** gain 0 → Δ dB vô nghĩa; báo mức tuyệt đối thay vì Δ.
- **BỐN lần chạy độc lập:** pan218.mjs với PAN218_SUFFIX=a/b/c/d (cùng script, cùng
  phương pháp, không đổi biến).
- **Bộ đếm dropout (F-217-P2-2):** chỉ đếm cửa sổ 100 ms SAU first sound (cả hai kênh
  < −60 dBFS); số theo luật cũ (t≥0,1 s) và số thô vẫn báo để đối chiếu.
- Script: `pan218.mjs`, `render218.mjs`, `analyze218.py` — xem §8.
- **SỬA theo F-216-P2-1 (đã áp dụng từ lần 3 đợt 216):** mọi lần kiểm gate đều là lượt
  exec RIÊNG, đọc kết quả, rồi mới khởi động ở lượt sau — đợt này 14 lần kiểm, 0 lần gộp.

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone — lần a (352/357 mẫu, #157, 02:48–02:49Z):** input −27,09 dBFS/kênh.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | prev mp3 L/R (dBFS) | Δprev−ren (mp3) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,09 / câm | **+0,017** / — | −27,10 / câm | **+0,016** / — |
| −0,5 | −27,78 / −35,44 | +0,041 / +0,042 | −27,78 / −35,43 | +0,042 / +0,047 |
| 0 | −27,09 / −27,09 | +0,015 / +0,033 | −27,10 / −27,09 | +0,014 / +0,035 |
| +0,5 | −35,48 / −27,82 | −0,003 / −0,047 | −35,44 / −27,78 | +0,037 / −0,002 |
| +1 | câm / −27,09 | — / +0,023 | câm / −27,09 | — / +0,027 |

→ Ngoài cửa sổ đầu: |Δ| ≤ **0,047 dB**. Δprev−lý thuyết ≤ 0,045 dB (ô wav +0,5 —
nhiễu frame analyser, xem F-218-P2-2).

**Stereo tone — lần b (276/262 mẫu, #157, 02:49–02:50Z):** |Δprev−ren| ≤ **0,048 dB**
(wav −1: +0,018 — sạch; −0,5: +0,044/+0,040; 0: +0,013/+0,032; +0,5: +0,039/−0,006;
+1: R −0,009; mp3 −1: +0,017 — sạch; mp3 còn lại ≤ 0,048 dB).
Δprev−lý thuyết ≤ 0,035 dB (ngoài cửa sổ đầu).

**Stereo tone — lần c (194/198 mẫu, #157, 02:50–02:51Z):** |Δprev−ren| ≤ **0,044 dB**
(wav −1: +0,017 — sạch; −0,5: +0,044/+0,038; 0: +0,012/+0,029; +0,5: +0,039/−0,005;
+1: R +0,026; mp3 −1: +0,015 — sạch; mp3 còn lại ≤ 0,044 dB).
Δprev−lý thuyết ≤ 0,008 dB.

**Stereo tone — lần d (204/206 mẫu, #157, 02:51–02:52Z):** |Δprev−ren| ≤ **0,052 dB**
(wav −1: +0,002 — sạch; −0,5: +0,040/+0,042; 0: +0,018/+0,034; +0,5: +0,038/−0,006;
+1: R +0,021; mp3 −1: +0,017 — sạch; −0,5: +0,045/**+0,052**; 0: +0,014/+0,034;
+0,5: +0,033/−0,002; +1: R +0,027 — xem F-218-P2-2).
Δprev−lý thuyết ≤ 0,008 dB (ngoài cửa sổ đầu).

→ **Ngoài cửa sổ đầu: 55/56 ô stereo ≤0,048 dB; max toàn đợt 0,052 dB** (1 ô duy
nhất, lần d mp3 pan −0,5 R — vượt giới hạn đứng 0,049 dB chỉ 0,003 dB, đã chứng
minh là nhiễu analyser, xem F-218-P2-2). Giới hạn stereo đứng 0,049 dB (đợt 216)
vẫn ghi nhận; parent xem F-218-P2-2.

### 3.2. Video thật vid-audio.mp4, cửa dài (single-playthrough, loop=false, hold 1,0 s, lấy 0,6 s cuối) — giới hạn đứng MỚI ≤0,12 dB

| pan | lần a prev L/R | lần a Δprev−ren L/R | lần b prev L/R | lần b Δprev−ren L/R | lần c prev L/R | lần c Δprev−ren L/R | lần d prev L/R | lần d Δprev−ren L/R |
|---|---|---|---|---|---|---|---|---|
| −1 | −27,11 / câm | +0,004 / — | −27,16 / câm | −0,044 / — | −27,10 / câm | +0,013 / — | −27,13 / câm | −0,023 / — |
| −0,5 | −27,79 / −35,50 | +0,029 / −0,022 | −27,84 / −35,45 | −0,016 / +0,029 | −27,82 / −35,47 | +0,003 / +0,006 | −27,83 / −35,49 | −0,004 / −0,006 |
| 0 | −27,10 / −27,13 | +0,006 / +0,000 | −27,09 / −27,09 | +0,016 / +0,037 | −27,10 / −27,13 | +0,007 / +0,001 | −27,10 / −27,15 | +0,008 / −0,025 |
| +0,5 | −35,45 / −27,80 | +0,021 / −0,023 | −35,42 / −27,85 | +0,057 / **−0,075** | −35,46 / −27,80 | +0,016 / −0,024 | −35,43 / −27,85 | +0,049 / **−0,070** |
| +1 | câm / −32,26 | — / **−5,145 (VÔ HIỆU)** | câm / −27,11 | — / +0,010 | câm / −27,11 | — / +0,008 | câm / −27,16 | — / −0,047 |

→ Ngoài cửa sổ đầu, trên 15 ô HỢP LỆ: |Δ| max **0,075 dB** (lần b pan +0,5 R);
14/15 ô ≤0,070 dB. **≤ giới hạn đứng mới 0,12 dB — ĐẠT với biên 0,045 dB.**
Ô vid pan +1 lần a (Δ −5,145 dB) VÔ HIỆU — media 4 s kết thúc giữa cửa sổ đo
(xem F-218-P2-1, §3.4); không tính vào max. Ô này ở lần a — lần chạy NHANH NHẤT
(first sound 32 ms, 352 frame) — đồng hồ video kịp wall nên chạm cuối media.
- Lệch vid so với lý thuyết: −0,073..+0,017 dB (lớn nhất lần d +0,5 R −0,073) —
  cùng họ nhiễu đường vid như đợt 217 (−0,06..+0,02), không phải lệch hệ thống
  (dấu đổi chiều qua các lần).
- Lưu ý về ct (vị trí media): đồng hồ video chạy gần wall ở lần a (ct cuối cửa sổ
  pan +1 là 4,00 s ở wall 5,0 s — chạm cuối media), chậm hơn ở b/c/d (ct cuối
  pan +1: 2,84 / 3,04 / 2,67 s) — tone là sine ổn định nên mức RMS không phụ
  thuộc vị trí; số đo mức vẫn hợp lệ, chỉ ghi nhận độ trễ ct.

### 3.3. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav, 7,3 s)

- **Lần a (420 mẫu) / b (276 mẫu) / c (249 mẫu) / d (238 mẫu): Dropout THỰC: 0** cả bốn lần
  (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound; first sound wall
  32 / 103 / 36 / 195 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0; số thô
  (đếm cả cửa sổ đầu) 0/1/0/0 — ô thô duy nhất ở lần b là cửa sổ TRƯỚC khi
  tiếng lên (first sound 103 ms) — không phải dropout lúc đang phát.
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả bốn lần:
  lần a: −1 → +30,72 dB; −0,5 → +7,66 dB; 0 → +0,14 dB; +0,5 → −7,51 dB;
  +1 → −27,22 dB. Lần b: −1 → +28,73 dB; −0,5 → +7,85 dB; 0 → +0,06 dB;
  +0,5 → −7,68 dB; +1 → −24,72 dB. Lần c: −1 → +31,70 dB; −0,5 → +7,32 dB;
  0 → +0,14 dB; +0,5 → −7,52 dB; +1 → −23,63 dB. Lần d: −1 → +28,62 dB;
  −0,5 → +7,09 dB; 0 → +0,10 dB; +0,5 → −7,59 dB; +1 → −24,17 dB.
  Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±24–32 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214/215/216/217.)

### 3.4. Cửa sổ đầu SẠCH cả 4 lần + ô vid media-end (F-218-P2-1) — bằng chứng mẫu thô

**Cửa sổ đầu (pan −1) — KHÔNG artefact ramp đợt này** (đối chiếu đợt 217: 5/8 ô tone
+ 2/4 ô vid lệch). Mọi ô cửa sổ đầu đợt này đều nhỏ (|Δ| ≤ 0,044 dB):

| ô cửa sổ đầu | Δprev−ren | mẫu đầu cửa sổ | mẫu cuối cửa sổ | kết luận |
|---|---|---|---|---|
| a tone wav −1 (+0,017) | L −27,09 ngay từ đầu | L −27,09 | ct 0,53–1,07 s | khởi động nhanh → sạch |
| a tone mp3 −1 (+0,016) | L −27,10 ngay từ đầu | L −27,10 | ct 0,62–1,18 s | sạch |
| a vid −1 (+0,004) | L −27,11 ngay từ đầu | L −27,11 | ct 0,34–0,91 s | sạch |
| b tone wav/mp3 −1 (+0,018/+0,017) | mức đúng ngay từ đầu | — | ct 0,39–0,70 / 0,35–0,76 s | sạch |
| b vid −1 (−0,044) | L −27,16 | L −27,16 | ct 0,25–0,55 s | sạch (nhiễu vid thường) |
| c tone/vid −1 (+0,017/+0,015/+0,013) | mức đúng ngay từ đầu | — | ct 0,24–0,60 / 0,41–0,71 / 0,20–0,56 s | sạch |
| d tone/vid −1 (+0,002/+0,017/−0,023) | mức đúng ngay từ đầu | — | ct 0,25–0,57 / 0,32–0,66 / 0,18–0,47 s | sạch |

- Cơ chế (đối chiếu F-216-P2-3/F-217-P2-1): boot #157 mới (reboot 02:32:29Z, chỉ
  ~16 phút trước lần chạy đầu) + tải lúc mở đợt nhẹ (load1 ~0,2–0,5 lúc 02:44Z;
  first sound sweep chỉ 32 ms ở lần a — nhanh nhất từ trước tới nay) → tiếng
  đầu lên ngay, đồng hồ audio ổn định trước cửa sổ đo. Quy tắc bỏ cửa sổ đầu
  khi tính max vẫn giữ làm lưới an toàn (không làm đổi max nào đợt này).
- **Ô vid pan +1 lần a (Δ −5,145 dB) — ARTEFACT MEDIA-END, KHÔNG phải hồi quy
  (F-218-P2-1). Bằng chứng mẫu thô (pan218a-results.json, vid-mp4-steps-long):**
  ct chạm 4,000 (cuối media 4 s) ở wall t=4,594 s, GIỮA cửa sổ đo (t 4,4–5,0 s);
  mẫu R ở mức đúng −27,03..−27,13 dBFS tới t=4,576 s (ct 3,992), rồi rơi
  −27,62 (t=4,594) → −45,53 (t=4,661) → −491,31 (t=4,676) → −inf từ t=4,859 s
  (analyser ring-down rồi im hẳn); 16/43 mẫu sau t=4,0 s im tuyệt đối. RMS cửa
  sổ −32,26 dBFS hoàn toàn do 69% cửa sổ im sau khi media hết. Preview ĐÚNG
  MỨC tới đúng lúc media kết thúc — sản phẩm không sai.

### 3.5. Render đối chiếu (render.js thật, đo bằng measure213.py) — 6/6 OK (#157)

- r218-p* (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r218-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-217 trong ≤ 0,01 dB mọi case chung** (6 spec — render không đổi
  từ đợt 213; render.js md5 `2664d822`, xem §5). Bỏ 10 spec mono (dừng theo dõi mono).

### 3.6. UI hồi quy (pan218a/b/c/d, Chromium thật, vite preview 5193) — PASS 5/5 ×4 lần

1. Bundle đã build: 0 lần `createStereoPanner` (cả bốn lần chạy; md5 đầy đủ
   `15532c1a53ee3ff2818811b5298c1b41`, xem §4/F-216-P2-5).
2. MixerPanel hiện (không chọn clip).
3. UI kéo Pan track Video 1 = 0,5 trong store (hook=0,5).
4. Nhãn hàng pan đổi R50 (store → UI).
5. UI kéo Pan track về 0 (trả lại trạng thái, hook=0).

### 3.7. Input RMS thật (decodeAudioData, cả bốn lần chạy — giống hệt nhau)

- stereo-wav: ch=2, dur=4,00 s, L=R=0,0442 (−27,09 dBFS).
- stereo-mp3: ch=2, dur=4,00 s, L=0,0442 (−27,10 dBFS), R=0,0442 (−27,09 dBFS).
- vid-mp4: ch=2, dur=4,00 s, L=0,0442 (−27,10 dBFS), R=0,0441 (−27,11 dBFS).

## §4. Bài học phương pháp — F-218-P2-0/-1/-2/-3/-4/-5

- **F-218-P2-0 — (r)-217 ghi SAI run/boot đợt 218 (xem §1).** (r)-217 ghi "run 229,
  trên boot #156" — thực tế run 230, boot #157 (btime 1796005949 = 02:32:29Z).
  (r)-217 viết trước reboot #156 → #157 nên mang số cũ; nội dung (d2)/(r) giao P2
  không đổi. Không phán tác giả; ghi cờ để T10-218 đối chiếu.
- **F-218-P2-1 — Ô vid pan +1 lần a (−5,145 dB) là ARTEFACT MEDIA-END, KHÔNG phải
  hồi quy (ghi chú phương pháp).** Media vid dài 4 s, đo single-playthrough 5,0 s
  (5 hold × 1,0 s): khi máy nhanh (đồng hồ video kịp wall — lần a: first sound
  32 ms, 352 frame), video chạm cuối media giữa cửa sổ pan +1 (ct 4,000 ở wall
  4,594 s) → 69% cửa sổ im → RMS rơi −5,145 dB. Đợt 217 không gặp vì mọi lần chạy
  đều chậm (ct cuối pan +1 chỉ 2,00–3,87 s — chưa chạm cuối media). **Đề xuất
  P2-219: media vid phải DÀI HƠN thời gian đo (loop video như tone, hoặc dùng
  media >5 s, hoặc cắt cửa sổ ở cuối media).** Không sửa code sản phẩm.
- **F-218-P2-2 — Giới hạn stereo đứng 0,049 dB NGANG MỨC NHIỄU ANALYSER (ghi chú
  phương pháp, KHÔNG phải hồi quy).** Ô duy nhất vượt là lần d mp3 pan −0,5 R
  (+0,052 dB — hơn giới hạn 0,003 dB). Bằng chứng nhiễu: (a) cùng ô qua 4 lần:
  +0,047/+0,048/+0,041/+0,052 dB — dao động ±0,006 dB quanh mức 0,046; (b) mẫu
  thô trong cửa sổ: mức R ổn định −35,45..−35,41 dBFS cả cửa sổ (first −35,43,
  last −35,42 — không ramp, không seam); (c) ô wav +0,5 lần a: frame L trong cửa
  sổ dao động −35,95..−35,42 dBFS (frame đầu −35,95 — lệch pha sine 440 Hz với
  khung analyser 2048 mẫu ≈ 18,77 chu kỳ, không nguyên) trong khi lần a đợt 217
  cùng ô chỉ dao động −35,45..−35,42 — window-RMS lệch 0,05 dB chỉ vì vài frame
  thấp ở đầu cửa sổ. Render (đo cả file 4 s) ổn định; preview (RMS-mean ~20–36
  frame analyser) nhiễu ±0,05 dB theo pha. **Đề xuất parent: nới giới hạn stereo
  đứng lên ≤0,06 dB (bao nhiễu analyser), hoặc giữ 0,049 dB và chấp nhận ô lẻ
  vượt ≤0,005 dB là nhiễu.** Δprev−lý thuyết tone ≤0,045 dB cùng họ nhiễu này.
- **F-218-P2-3 — dist bị VIẾT LẠI 03:04:26Z trong cửa W1b bởi luồng khác (ghi nhận,
  không phán).** Vite build của tôi chạy ~03:00:47–03:00:58Z (ngoài cửa — xem §7);
  dist trên đĩa sau đó có mtime 03:04:26Z — TRONG cửa W1b (03:01:43–03:04:33Z).
  Nội dung byte-identical (index-B1Jbdgz2.js md5 `15532c1a` y hệt bản tôi build
  và y hệt đợt 217; kiểm lại sau reboot #158 vẫn khớp). Không ảnh hưởng số đo P2
  (mọi lần chạy parity dùng dist đã có từ trước, md5 y hệt). Việc viết lại trong
  cửa — nếu có — thuộc về luồng đã build lại (có thể T8/P4 chạy harness); T4/T10
  phán theo sổ của luồng đó, không phải P2.
- **F-218-P2-4 — Reboot #157 → #158 lúc ~03:06:40Z, SAU mọi phép đo (ghi nhận).**
  Btime 1796005949 → 1796008000; boot_id mới `a4d44c34-3296-4922-b739-cfd28a14d723`;
  /proc/1 mtime 03:07:00Z (+20 s); who -b "Nov 30 03:07". Boot #157 sống 2.051 s
  = 34m11s. Mọi phép đo P2 (render 02:48Z, pan a–d 02:48–02:52Z, unit 03:00Z,
  tsc 03:00Z, vite build ~03:01Z) đều trên #157, một boot duy nhất xuyên suốt.
  LIMITS/.done/paths viết trên #158. T10-218 lưu ý: yên #86 của T4-218 đo trên
  #157 (trước reboot) hay #158 — T4 phán; P2 chỉ ghi nhận reboot.
- **F-218-P2-5 — Cửa sổ đầu SẠCH cả 4 lần (ghi chú phương pháp).** Quy tắc bỏ cửa
  sổ đầu khi tính max (F-217-P2-1) đã áp dụng nhưng không làm đổi max nào đợt
  này (tone: max gồm cửa sổ đầu = 0,052 = max ngoài cửa sổ đầu; vid hợp lệ:
  0,075 = 0,075). Nguyên nhân sạch: boot #157 mới + tải nhẹ lúc mở đợt (first
  sound 32 ms lần a). Quy tắc giữ làm lưới an toàn cho các đợt tải nặng sau.

## §5. Baseline + test (không đổi code nên chỉ hồi quy)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, chạy từ gốc repo theo đúng hướng dẫn trong file;
  ~03:00Z, boot #157).
- `tsc --noEmit` (apps/web): **0 lỗi** (03:00:03–03:00:31Z, 27,3 s, boot #157 —
  nhanh hơn đợt 217 (~114 s) vì tải nhẹ hơn).
- `vite build` (apps/web): **PASS, built in 8,72 s** (~03:00:47–03:00:58Z, boot #157)
  — dist byte-identical với bản trước build (cùng tên file + cùng md5 đầy đủ).
  Dist sau đó bị viết lại 03:04:26Z trong cửa W1b bởi luồng khác (F-218-P2-3) —
  nội dung y hệt, kiểm lại md5 sau reboot #158 vẫn khớp.
- Baseline không đổi: guard 11,5 (enhancePreview.ts:640 `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`);
  tally 42; `enhancePreview.ts` md5 `4ded9f4a531745671f6c1329237ac2ff`.
- Code đo (md5 khớp đợt 213/214/215/216/217 từng file — kiểm 02:47Z (#157) + kiểm lại
  03:03Z (#157, sau vite build) + kiểm lại dist 03:08Z (#158, sau reboot)):
  `audioEngine.ts` (src/lib) `62a92638ba95ea19d75da66f7f852768`; `audio.ts`
  (packages/video-spec/src/audio.ts) `1c106129faf5f60e3ab044e140c2860a`; `audioEngine212P2.test.ts`
  `1ed5eb38bd76fd346b3de201b46795ab`; `preview.tsx` (apps/web/src/preview.tsx)
  `4ee771972f3d282fb7c5d9d695736c4c` (đầu-8 `4ee77197` — khớp tree-md5.txt của T4-216,
  không đổi từ đợt 212); `render.js` `2664d822`;
  `audiomix.js` `77141c00`.
- Dist (kiểm trực tiếp bằng md5sum, trước và sau reboot): `index-B1Jbdgz2.js`
  `15532c1a53ee3ff2818811b5298c1b41` (1.777.702 byte); `index-Cx8dFzfR.css`
  `0cd00207f1c42c55ce26357baad476ee` (70.163 byte); 0 `createStereoPanner`.
- `git status` không chạy được trong VM này (fatal: not a git repository)
  — không dùng làm bằng chứng; bằng chứng "không sửa code" là md5 các
  file trên khớp đợt 213/214/215/216/217 + mọi lần ghi của tôi đều ở hidden_files/round218-p2.

## §6. Giới hạn / nợ sang P2-219

1. **Vid media-end (F-218-P2-1):** media vid phải dài hơn thời gian đo — loop video
   như tone, hoặc dùng media >5 s, hoặc cắt cửa sổ ở cuối media — trước khi đo
   vid pan +1 đợt sau. Artefact sẽ tái hiện mỗi khi máy nhanh (ct kịp wall).
2. **Giới hạn stereo đứng (F-218-P2-2):** chờ parent quyết — đề xuất nới lên ≤0,06 dB
   (bao nhiễu analyser ±0,05 dB), hoặc giữ 0,049 dB và chấp nhận ô lẻ vượt
   ≤0,005 dB là nhiễu. Nếu parent giữ 0,049 dB thì ô lần d (+0,052 dB) ghi nhận
   là nhiễu đo, không phải hồi quy.
3. **Mono: ĐÃ DỪNG** theo (d2)-217 — không đo lại trừ khi parent yêu cầu (không có số
   mono mới đợt này; render bỏ 10 spec mono).
4. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
   + play + kéo slider track/clip lúc đang phát) — nợ từ 215, giữ nguyên.
5. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
6. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
   chưa đo lại bằng media thật đợt này (ngoài phạm vi (d2)).
7. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
   (@playwright/test không được cài — như đợt 213/214/215/216/217); selector đã xác minh live
   bằng playwright-core thay thế (đợt 213; đợt này chỉ hồi quy UI tối thiểu 5/5 ×4).
8. Quy tắc bỏ cửa sổ đầu khi tính max (F-217-P2-1) giữ làm lưới an toàn — đợt này
   cửa sổ đầu sạch cả 4 lần nên không làm đổi max (F-218-P2-5).

## §7. W1 + giới hạn tự kiểm

- **W1: 0 VI PHẠM.** Kiểm CẢ HAI đường marker (`repo-1/W1-ACTIVE` +
  `hidden_files/round218-t4/W1-ACTIVE`) + find maxdepth 2 + đọc tail windows.md T4-218
  ngay trước MỌI lần ghi file/chạy nặng, theo quy tắc đứng (p)-204 + bài học
  F-216-P2-1 (kiểm gate là lượt exec RIÊNG, không gộp với lệnh chạy).
- **Hai cửa W1 MỞ trong lúc tôi làm việc — KHÔNG có việc nào của P2 rơi vào cửa:**
  - **W1a (attempt1-416632e8): MỞ 02:52:57Z → ĐÓNG NGOÀI 02:56:47Z** (~3m50s).
    Lần ghi/chạy nặng cuối của tôi trước cửa: pan218d-results.json 02:52:19Z
    (−38 s), analyze218-results.txt 02:52:32Z (−25 s). Tôi PHÁT HIỆN cửa đang mở
    ở gate #8 (02:54:04Z) và DỪNG mọi việc nặng, chờ tới khi marker biến mất
    (kiểm lại 02:56:34Z còn mở; 02:59:38Z đã đóng 02:56:47Z) rồi mới chạy tiếp.
  - **W1b (attempt2-416632e8): MỞ 03:01:43Z → ĐÓNG NGOÀI 03:04:33Z** (~2m50s).
    Việc nặng cuối của tôi trước cửa: vite build xong ~03:00:58Z (−45 s). Tôi PHÁT
    HIỆN cửa đang mở ở gate #11 (03:03:34Z — lần kiểm này chỉ đọc: ls/find/md5sum,
    không ghi/chạy nặng) và chờ tới khi marker biến mất (03:06:13Z đã đóng
    03:04:33Z) rồi mới viết LIMITS. **Ngoại lệ duy nhất trong cửa W1b: dist bị
    viết lại 03:04:26Z — KHÔNG phải của tôi (xem F-218-P2-3).**
  - **Quét mtime đối chiếu (gate #14, 03:09:30Z, sau reboot):** `find round218-p2
    -newermt` trong cả hai khoảng W1a và W1b → **0 file**. Mọi file P2 đều có
    mtime ngoài cửa (xem §8).
- Các lần kiểm (giờ Z, đều lượt exec riêng):
  #1 02:45:48 (mở đợt — tạo thư mục + copy media; chưa có windows.md T4-218),
  #2 02:47:49 (chạy render218; windows.md đã có, 0 cửa),
  #3 02:48:17 (chạy pan218a), #4 02:49:19 (chạy pan218b),
  #5 02:50:13 (chạy pan218c; load1 3,88), #6 02:51:21 (chạy pan218d),
  #7 02:52:27 (phân tích 4 lần), **#8 02:54:04 (PHÁT HIỆN W1a ĐANG MỞ — dừng)**,
  #8b 02:59:48 (sau W1a đóng — chạy unit test),
  #9 03:00:03 (chạy tsc), #10 03:00:47 (chạy vite build),
  **#11 03:03:34 (PHÁT HIỆN W1b ĐANG MỞ — chỉ đọc, chờ)**,
  #12 03:06:21 (sau W1b đóng — tìm preview.tsx; btime vẫn #157),
  #13 03:07:53 (trước viết LIMITS — PHÁT HIỆN REBOOT #158, btime 1796008000),
  #14 03:09:30 (trước viết LIMITS — quét mtime đối chiếu, 0 file trong cửa).
- T4-218 windows.md: **2 cửa W1 đợt 218** (W1a + W1b, xem trên); mọi marker W1-ACTIVE
  đều vắng ở mọi lần kiểm ngoài hai lần phát hiện cửa đang mở (#8, #11). Không có
  lần ghi/chạy nặng nào của tôi rơi vào cửa W1.
- Chạy nặng trong đợt (đều trên #157, đều ngoài cửa W1): render.js 6 lượt (~12 s),
  vite preview 4 phiên (5193) + media server (5194) + Chromium headless 4 phiên
  (~48 s + ~43 s + ~50 s + ~45 s), vite build 1 lần (8,72 s), tsc 1 lần (27,3 s),
  unit test 1 lần (~1 s) — tất cả ngoài cửa W1 (W1a/W1b đều mở SAU khi việc nặng
  tương ứng đã xong).
- File evidence/log trong cửa: không có (0 file P2 trong cửa theo quét mtime).

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (d2)-217 / F-212-P2-1).
- File repo thêm: `docs/PHASE9_ROUND218_P2_LIMITS.md` (file này).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round218-p2-parity-vid.txt`
  (NUL-delimited, **1 entry**: `docs/PHASE9_ROUND218_P2_LIMITS.md` —
  theo tiền lệ T7/T56/P2 đợt 213/214/215/216/217 cho luồng chỉ viết LIMITS).
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round218-p2/`
  (pan218.mjs, render218.mjs, analyze218.py — xem §2):
  `pan218a-results.json` (242.916 B, 02:49:10Z), `pan218b-results.json` (172.937 B,
  02:50:05Z), `pan218c-results.json` (145.665 B, 02:51:14Z),
  `pan218d-results.json` (143.336 B, 02:52:19Z),
  `render218-results.json` (6 spec, 6/6 OK, 02:48:11Z),
  `analyze218-results.txt` (đủ 4 lần + TÓM TẮT, 02:52:32Z),
  `r218-*.spec.json` (6 file, 02:47:58–02:48:09Z),
  `media/` (4 file — bản sao byte-identical: tone-stereo.wav
  `6b14a452`, tone-stereo-214.mp3 `de65b3bc`, vid-audio.mp4 `590d6fac`,
  black.mp4 `f4fadbaa`), `out/` (6 mp4 render + 6 wav giải mã).
- Media gốc (read-only, không sửa): P1-213 `tone-stereo.wav`, `vid-audio.mp4`,
  `black.mp4`; P2-214 `tone-stereo-214.mp3`.
- `.done`: `docs/PHASE9_ROUND218_P2_LIMITS.md.done` cạnh LIMITS — viết SAU
  KHI LIMITS đóng băng (bài học P4-213 .done STALE 86 s; P3-214 LIMITS cắt cụt —
  file này đã kiểm đủ §0–§9 + verdict trước khi ghi .done).

## §9. (q) + verdict

- **(q) đợt 218:** parent-217 = 227 (lần thứ 227 liên tiếp — theo (q)-217 bản parent
  `5110d282`: T10-217 = 225 → điều phối-217 = 226 → parent-217 trước 226 → sau 227);
  **T10-218 trước 227 → sau 228; điều phối-218 = 229; parent-218 trước 229 → sau 230.**
  Tổng điền sẵn GIỮ 25; đợt sạch GIỮ 17 (đợt 217 là đợt sạch thứ mười bảy; trạng thái
  sạch của đợt 218 do T10-218/parent phán khi đóng).
- **Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN.** Parity preview↔render bằng media thật ĐẠT
  trên vid theo giới hạn đứng MỚI: vid cửa dài |Δ| ≤ **0,075 dB** trên 15/15 ô hợp
  lệ ngoài cửa sổ đầu (≤0,12 dB — ĐẠT với biên 0,045 dB; ô vid pan +1 lần a −5,145 dB
  là artefact media-end, đã chứng minh bằng mẫu thô — ct chạm 4,000 giữa cửa sổ);
  tone stereo |Δ| ≤ **0,052 dB** ngoài cửa sổ đầu (55/56 ô ≤0,048 dB; ô duy nhất
  0,052 dB vượt giới hạn đứng 0,049 dB chỉ 0,003 dB — đã chứng minh là nhiễu
  analyser, không phải hồi quy); cửa sổ đầu SẠCH cả 4 lần (không artefact ramp);
  sweep 0 dropout thực ×4 (luật đếm sau first sound); UI 5/5 ×4; không sửa code;
  unit 22/22, tsc 0, vite build PASS. **Điều kiện:** (1) parent xem F-218-P2-2
  (giới hạn stereo đứng 0,049 dB ngang mức nhiễu analyser — đề xuất nới lên
  ≤0,06 dB hoặc chấp nhận ô lẻ vượt ≤0,005 dB là nhiễu); (2) P2-219 sửa media vid
  (loop/media dài hơn) trước khi đo vid pan +1 (F-218-P2-1). **Lưu ý parent:**
  nguồn quyết là aggregate-217 bản parent 91.085 B / `5110d282` (đã đọc toàn bộ
  §14.2); (r)-217 ghi sai run/boot đợt 218 (run 229/#156 — thực tế run 230/#157,
  F-218-P2-0); boot #157 xuyên suốt mọi phép đo, reboot sang #158 lúc ~03:06:40Z
  sau khi đo xong (F-218-P2-4); W1 0 vi phạm (2 cửa W1a/W1b — không việc nào của
  P2 trong cửa, đã quét mtime; dist viết lại 03:04:26Z trong W1b là của luồng
  khác, F-218-P2-3); mono đã dừng theo dõi, không có số mono mới.
