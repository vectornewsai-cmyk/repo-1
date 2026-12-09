# PHASE9 — ROUND 215 — P2 LIMITS (mixer preview: parity bằng media thật tiếp + theo dõi mono)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 25 theo hướng mới.
- Hạn cờ ~17:00Z, hạn cứng 17:35:51Z ngày 29/11/2026. Đóng ~15:30Z.
- Boot: **#152** (`e8612c45-b147-4f22-9ee3-f426cbdfb785`, btime 14:30:32Z — theo
  windows.md T4-215, đọc 15:27Z; khớp `/proc/sys/kernel/random/boot_id` lúc mở đợt).
- **Verdict đề xuất: CHẤP NHẬN.** Không đổi code pan (balance + cộng-kẹp giữ nguyên);
  parity preview↔render bằng media thật ĐẠT trên mọi media, đo HAI lần độc lập;
  transient mono xác nhận lại (vọt tối đa +1,84 dB, 1 bin; khóa xong trong ~250–400 ms);
  khóa mono KHÔNG phụ thuộc pan (mới: pan −0,5).

## §0. Tóm tắt

- **Nhiệm vụ (§14.2-214 (d2)):** parity preview↔render bằng media thật tiếp + theo dõi mono.
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), HAI lần chạy
  độc lập trên boot #152 (pan215 15:18Z + pan215b 15:22Z):**
  stereo tone wav/mp3: |Δ| ≤ **0,049 dB** (lần 1) / **0,045 dB** (lần 2);
  mono tone wav/mp3: |Δ| ≤ **0,067 dB** (lần 1) / **0,068 dB** (lần 2);
  video thật vid-audio.mp4 (AAC stereo, single-playthrough): |Δ| ≤ **0,149 dB** (lần 1)
  / **0,066 dB** (lần 2) — xem F-215-P2-2: 0,149 dB KHÔNG tái hiện, là nhiễu đo 1 cửa sổ.
  Δ so với lý thuyết balancePanGains ≤ 0,01 dB (tone, lần 1) / ≤ 0,02 dB (tone, lần 2)
  và ≤ 0,07 dB (vid, lần 2). Kênh câm ở pan ±1 đo được ≤ −92 dBFS (render: câm tuyệt đối).
- **Transient mono (theo dõi F-214-P2-1):** mức +3,01 dB tiếp tục KHÔNG tái hiện khi phát
  thật — vọt cao nhất trên mức khóa chỉ **+1,84 dB** (pan −0,5, kênh R, 1 bin, lần 1)
  và **+1,78 dB** ở pan 0 (mp3, lần 1); lần 2: +1,35 dB (pan 0), +0,31 dB (pan −0,5).
  Khóa mono xong trong ct ~250–400 ms ở MỌI lần chạy (8/8 lần transient mono), chính xác
  0,7066–0,7073 từ ct 400 ms. **MỚI: khóa mono không phụ thuộc pan** — pan −0,5 khóa về
  đúng 0,6530/0,2705 (lý thuyết 0,6533/0,2706), cùng thời gian khóa như pan 0.
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout CẢ HAI lần; tỉ lệ L/R đơn điệu
  theo pan, qua 0 dB đúng tại pan ~0.
- **UI hồi quy 5/5 ×2 lần:** bundle 0 `createStereoPanner`; slider Pan track Video 1 →
  store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22 PASS, tsc 0 lỗi, vite build PASS (dist byte-identical
  với bản build 15:16:59Z của đợt — xem F-215-P2-1).
- **Bài học phương pháp đợt này (F-215-P2-2/-3):** vid single-playthrough có 1 cửa sổ 0,4 s
  nhiễu ±0,15 dB — chạy lại lần 2 để phân biệt nhiễu với hồi quy; hàm gains() trong script
  phân tích phải coi gain ≤1e-6 là câm (không thì sinh Δ lý thuyết ảo +198 dB).

## §1. Nguồn quyết + provenance (§14.2-214)

- Nguồn quyết duy nhất: aggregate-214
  `~/workspace/repo-1/docs/PHASE9_ROUND214_LIMITS.md` — tôi đọc toàn bộ,
  **73.859 B, md5 `de6942e7`** (khớp brief điều phối — SAU đính chính của parent lượt
  cron 21:35 +07 run 226; §14.2 do lượt handoff run 225 viết + parent run 226 đính chính
  (q) 214→215 và boot #151→#152).
- §14.2-214 SẠCH — lần sạch thứ mười sáu; tổng điền sẵn GIỮ 23;
  **parent-214 = 215** (đếm khớp T10-214 từng số, lần thứ 214 liên tiếp).
- Quyết dùng: **(d2)** parity preview↔render bằng media thật tiếp + theo dõi mono
  (F-214-P2-1: mono +3,01 dB là artefact phép đo tổng hợp, phát thật max +1,97 dB, 1 bin);
  **F-212-P2-1 cộng-kẹp XÁC NHẬN** (`clamp(clip+track, −1, +1)`) — giữ;
  **(r)** P2-215 như trên.
- T4-215 windows.md (đọc 15:27Z): boot #152, btime 14:30:32Z; #151 chết ~14:30:32Z,
  sống 2h03m07s (7.387 s); **CHƯA CÓ CỬA W1 nào mở** trong suốt thời gian tôi làm việc
  (mục "Cửa W1 đợt 215" vẫn trống lúc 15:27Z); marker W1 đợt 215 ở
  `hidden_files/round215-t4/W1-ACTIVE` (KHÔNG phải `repo-1/W1-ACTIVE`) —
  kiểm CẢ HAI đường trước mọi lần ghi/chạy nặng (xem §7).

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 214, gộp thành MỘT script):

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

- **Media thật:** `tone-stereo.wav` (stereo L 440 Hz / R 660 Hz, 4 s, RMS
  −27,09 dBFS/kênh — của P1-213, dùng lại read-only); `maianh.wav` (mono,
  voice thật 8,88 s — chỉ dùng cho render đối chiếu, KHÔNG đo parity tuyệt đối
  bằng voice — bài học F-214-P2-2); `vid-audio.mp4` (video thật, audio AAC stereo
  L 440 / R 660, 4 s); `mono-tone-214.wav`/`mono-tone-214.mp3` (ffmpeg sine 440 Hz
  mono 4 s — DỪNG: −21,07 dBFS mọi lát 0,5 s; 440×4 = 1760 chu kỳ nguyên nên loop
  liền mạch); `tone-stereo-214.mp3` / `tone-mono-214.mp3` (libmp3lame q2).
  Đợt này media được SAO SANG `round215-p2/media/` (bản sao byte-identical,
  md5 khớp từng file — xem §8) để evidence đợt 215 tự chứa, không phụ thuộc
  thư mục đợt cũ; render dùng `--media-dir` trỏ thẳng vào đó.
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.6):
  stereo wav/mp3/vid −27,09/−27,10/−27,10 dBFS; mono tone −21,07 dBFS cả wav lẫn mp3.
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 16 spec r215-* (stereo ×5 + mono maianh ×5 + mono tone ×5
  + vid inherit −0,5); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc).
  **KHÁC 214: 5 spec r215t-* (mono tone) nằm TRONG render215.mjs** — đợt 214 render
  r214t ngoài script, kết quả không có trong render214-results.json (chỉ còn shell log);
  đợt này kết quả đầy đủ trong render215-results.json.
- **Phân tích:** analyze215.py/analyze215b.py đọc số render TRỰC TIẾP từ
  render215-results.json (không hardcode số render như analyze214c.py — tránh lệch
  khi render.js đổi); xem §4/F-215-P2-3 về sửa gains().
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone; đã ổn định sau
  setTargetAtTime TC 0,03 s + cửa sổ analyser 2048 mẫu ~42,7 ms); vid: 0,4 s cuối
  mỗi hold 0,8 s (single-playthrough).
- **Kênh câm (pan ±1):** gain 0 → Δ dB vô nghĩa; báo mức tuyệt đối thay vì Δ.
- **HAI lần chạy độc lập:** pan215.mjs (lần 1) + pan215b.mjs (lần 2, cùng script, chỉ đổi
  tên file kết quả) — để kiểm tái hiện, đặc biệt cho vid (F-215-P2-2).
- Script: `pan215.mjs`, `pan215b.mjs`, `render215.mjs`, `analyze215.py`,
  `analyze215b.py` — xem §8.

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone — lần 1 (221/250 mẫu):** input −27,09 dBFS/kênh; upmix 1,0.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | Δprev−lý thuyết (wav) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,10 / −105,89 (câm) | +0,016 / — | −0,004 / — |
| −0,5 | −27,78 / −35,44 | +0,046 / +0,035 | +0,001 / −0,010 |
| 0 | −27,10 / −27,10 | +0,014 / +0,028 | −0,004 / −0,006 |
| +0,5 | −35,44 / −27,78 | +0,035 / −0,002 | −0,005 / −0,000 |
| +1 | −135,23 (câm) / −27,10 | — / +0,021 | — / −0,005 |

**Stereo mp3 — lần 1 (250 mẫu):** giống hệt wav trong sai số đo — |Δprev−ren| ≤ 0,049 dB
(mp3 −1: L −27,09; −0,5: −27,78/−35,43; 0: −27,10/−27,09; +0,5: −35,44/−27,78;
+1: R −27,10), |Δprev−lý thuyết| ≤ 0,008 dB mọi pan.

**Stereo — lần 2 (211/224 mẫu):** |Δprev−ren| ≤ **0,045 dB**, |Δprev−lý thuyết| ≤ 0,018 dB
(wav −1: L −27,11, Δren +0,002; −0,5: −27,78/−35,44; 0: −27,10/−27,09;
+0,5: −35,44/−27,78; +1: R −27,10).

**Mono tone (wav + mp3, DỪNG) — lần 1 (250/262 mẫu):** input −21,07 dBFS; upmix 0,7071;
render r215t-* (pan −1: L −24,11; −0,5: −24,84/−32,43; 0: −24,11/−24,11;
+0,5: −32,43/−24,82; +1: R −24,11).

| pan | prev wav L/R | prev mp3 L/R | Δprev−ren (wav) L/R | Δprev−ren (mp3) L/R |
|---|---|---|---|---|
| −1 | −24,08 / câm | −24,08 / câm | +0,027 / — | +0,022 / — |
| −0,5 | −24,77 / −32,43 | −24,77 / −32,43 | +0,064 / +0,006 | +0,067 / +0,008 |
| 0 | −24,08 / −24,08 | −24,09 / −24,09 | +0,028 / +0,028 | +0,024 / +0,024 |
| +0,5 | −32,43 / −24,77 | −32,43 / −24,77 | −0,003 / +0,043 | +0,001 / +0,047 |
| +1 | −117,11 (câm) / −24,11 | −154,07 (câm) / −24,10 | — / +0,001 | — / +0,008 |

**Mono tone — lần 2 (238/249 mẫu):** |Δprev−ren| ≤ **0,068 dB** (wav −0,5: −24,77/−32,43,
Δren +0,067/+0,008; mp3 −0,5: Δren +0,068/+0,009; pan 0: −24,08/−24,08 cả hai).
Δprev−lý thuyết ≤ 0,007 dB (lần 1) / ≤ 0,004 dB (lần 2) mọi kênh có tiếng.

→ **Probe khóa mono ĐÚNG, tái hiện cả hai lần:** mức ổn định = input × 0,7071 chính xác
(Δ lý thuyết ≤ 0,01 dB) trên cả wav lẫn mp3, cả 5 pan, cả 2 lần chạy. Nếu probe không
khóa (upmix 1,0) thì mức sẽ cao hơn 3,01 dB — không xảy ra ở bất kỳ lần nào.

**Video thật vid-audio.mp4 (single-playthrough, loop=false, hold 0,8 s,
lấy 0,4 s cuối):**

| pan | lần 1 prev L/R | lần 1 Δprev−ren L/R | lần 2 prev L/R | lần 2 Δprev−ren L/R |
|---|---|---|---|---|
| −1 | −27,06 / −109,07 (câm) | +0,048 / — | −27,11 / −92,62 (câm) | +0,002 / — |
| −0,5 | −27,84 / −35,47 | −0,017 / +0,005 | −27,82 / −35,48 | +0,000 / +0,001 |
| 0 | −27,04 / −27,10 | +0,065 / +0,022 | −27,08 / −27,07 | +0,033 / +0,060 |
| +0,5 | −35,41 / −27,93 | +0,070 / **−0,149** | −35,44 / −27,84 | +0,031 / −0,066 |
| +1 | −94,24 (câm) / −27,14 | — / −0,026 | −112,60 (câm) / −27,10 | — / +0,013 |

→ Lần 1 |Δ| max **0,149 dB** (chỉ 1 ô: pan +0,5 kênh R); lần 2 |Δ| max **0,066 dB**
(cùng ô chỉ −0,066 dB). Xem F-215-P2-2: 0,149 dB là nhiễu đo 1 cửa sổ, KHÔNG phải hồi quy.

### 3.2. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav, 7,3 s)

- **Lần 1 (343 mẫu) + lần 2 (299 mẫu): Dropout: 0** cả hai lần (0 cửa sổ 100 ms
  cả hai kênh < −60 dBFS).
- Tỉ lệ L−R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả hai lần:
  lần 1: −1 → +30,07 dB; −0,5 → +7,79 dB; 0 → −0,22 dB; +0,5 → −7,24 dB;
  +1 → −25,45 dB. Lần 2: −1 → +31,43 dB; −0,5 → +8,04 dB; 0 → −0,11 dB;
  +0,5 → −7,11 dB; +1 → −24,16 dB. Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±25–31 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214.)

### 3.3. Transient mono — theo dõi F-214-P2-1 (8 lần transient mono đợt này)

Đợt 213 (OfflineAudioContext): "mono phát +3,01 dB so với render trong ~10 frame
đầu (~170 ms) rồi về đúng". Đợt 214 đính chính: phát thật max +1,97 dB, 1 bin.
Đo lại đợt 215 bằng media thật (tone mono dừng, bin theo vị trí media `ct` chính xác;
tỉ lệ prev/in: 1,0 = chưa upmix, 0,7071 = đã khóa). Pan 0: 3 lần/lượt chạy × 2 lượt
= 6 lần; pan −0,5 (MỚI): 1 lần/lượt chạy × 2 lượt = 2 lần.

| bin theo ct | wav pan 0 lần 1a | wav pan 0 lần 1b | mp3 pan 0 lần 1 | wav pan 0 lần 2a | wav pan 0 lần 2b | mp3 pan 0 lần 2 |
|---|---|---|---|---|---|---|
| 0–50 ms | 0,000 | 0,174 | 0,175 | 0,000 | 0,000 | 0,077 |
| 50–100 ms | 0,287 | 0,590 | 0,229 | 0,236 | 0,214 | 0,368 |
| 100–170 ms | 0,691 | 0,842 | 0,619 | 0,617 | 0,608 | 0,719 |
| 170–250 ms | **0,863** | **0,814** | **0,868** | **0,824** | **0,791** | **0,826** |
| 250–400 ms | 0,730 | 0,713 | 0,741 | 0,716 | 0,715 | 0,715 |
| 400 ms trở đi | **0,7069–0,7070** | 0,7069 | 0,7073 | 0,7069 | 0,7068 | 0,7071 |

- **Vọt cao nhất trên mức khóa (pan 0):** +1,78 dB (mp3 lần 1: 0,8682/0,7071),
  +1,73 dB (wav lần 1a), +1,35 dB (lần 2) — tất cả CHỈ trong 1 bin (170–250 ms) mỗi lần.
- **Khóa xong trong ct ~250–400 ms ở MỌI lần** (bin 250–400 ms chỉ còn +0,08..+0,40 dB
  trên mức khóa); **chính xác 0,7066–0,7073 từ ct 400 ms** suốt phần còn lại (tới 3,0 s).
- **MỚI — pan −0,5 (khóa mono có phụ thuộc pan không?): KHÔNG.** Mức ổn định:
  L 0,6530 / R 0,2705 (lý thuyết 0,7071×cos22,5° = 0,6533 / 0,7071×sin22,5° = 0,2706).
  Vọt bin 170–250 ms: lần 1 L 0,7924 (+1,68 dB trên mức khóa của nó) / R 0,3346
  (+1,84 dB); lần 2 L 0,6725 (+0,26 dB) / R 0,2804 (+0,31 dB) — dao động giữa các lần
  chạy nhưng LUÔN < +2 dB và chỉ 1 bin. Khóa xong cùng thời gian như pan 0
  (bin 250–400 ms: L 0,6756/0,6546, R 0,2801/0,2712; chính xác từ 400 ms).
- **Stereo đối chứng:** tỉ lệ prev/in 0,9993–0,9998 từ ct 400 ms (lần 1), 0,9997 (lần 2)
  — stereo đúng ngay từ đầu, không có upmix.
- **Kết luận theo dõi mono:** F-214-P2-1 ĐỨNG VỮNG trên 8/8 lần transient đợt 215 —
  không có mức dư +3,01 dB ổn định nào khi phát thật; giới hạn đợt 213 là artefact
  phép đo tổng hợp. Không cần sửa probe hay thêm fade-in.

### 3.4. Render đối chiếu (render.js thật, đo bằng measure213.py) — 16/16 OK

- r215-p* (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r215-m* (mono maianh): m0 −22,13/−22,13; m−0,5 −22,83/−30,46; m+1 R −22,14.
- r215t-* (mono tone — LẦN ĐẦU có trong JSON kết quả): t−1 L −24,11/R câm;
  t−0,5 −24,84/−32,43; t0 −24,11/−24,11; t+0,5 −32,43/−24,82; t+1 R −24,11.
- r215-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-214 trong ≤ 0,01 dB mọi case chung** (11 spec r214-*: so trên số đầy đủ
  trong JSON — ví dụ r215-p0 L −27,10951028969746 = r214-p0 L y hệt từng chữ số) —
  render không đổi từ đợt 213 (render.js md5 `2664d822`, xem §5).

### 3.5. UI hồi quy (pan215.mjs + pan215b.mjs, Chromium thật, vite preview 5193) — PASS 5/5 ×2 lần

1. Bundle đã build: 0 lần `createStereoPanner` (cả hai lần chạy).
2. MixerPanel hiện (không chọn clip).
3. UI kéo Pan track Video 1 = 0,5 trong store (hook=0,5).
4. Nhãn hàng pan đổi R50 (store → UI).
5. UI kéo Pan track về 0 (trả lại trạng thái, hook=0).

### 3.6. Input RMS thật (decodeAudioData, cả hai lần chạy — giống hệt nhau)

- stereo-wav: ch=2, dur=4,00 s, L=R=0,0442 (−27,09 dBFS).
- mono-tone-wav: ch=1, dur=4,00 s, 0,0884 (−21,07 dBFS).
- mono-tone-mp3: ch=1, dur=4,00 s, 0,0884 (−21,07 dBFS).
- stereo-mp3: ch=2, dur=4,00 s, L=0,0442 (−27,10 dBFS), R=0,0442 (−27,09 dBFS).
- vid-mp4: ch=2, dur=4,00 s, L=0,0442 (−27,10 dBFS), R=0,0441 (−27,11 dBFS).

## §4. Bài học phương pháp — F-215-P2-1/-2/-3

- **F-215-P2-1 — "index md5 52d5ac7c" của đợt 214 KHÔNG khớp file dist nào (ghi chú
  phương pháp, KHÔNG phải lỗi sản phẩm):** đoạn kiểm bundle trong pan214.mjs/pan215.mjs
  lấy md5 của file `index-*` CUỐI CÙNG trong thứ tự readdir (không sắp xếp) — có thể là
  .js hoặc .css tùy thứ tự thư mục. Đợt 214 báo `52d5ac7c` nhưng không file dist nào
  hiện tại có md5 đầu-8 đó (JS `15532c1a…`, CSS `0cd00207…`); khả năng cao đó là md5
  của một file `index-*.js` thừa cũ trong dist lúc đó, đã bị dọn khi vite build lại
  (emptyOutDir) — dist được build lại 15:16:59Z trong đợt 215 (trước khi tôi đo) và
  build lại 15:26:41Z bởi chính tôi, cả hai lần đều cho CÙNG tên file VÀ CÙNG md5 đầy đủ
  (JS `15532c1a53ee3ff2818811b5298c1b41`, CSS `0cd00207f1c42c55ce26357baad476ee`).
  Kết luận: bundle JS ổn định, nội dung không đổi; số 52d5ac7c của 214 không so được.
  Các luồng sau: báo md5 ĐẦY ĐỦ + tên file khi kiểm bundle, đừng dùng 8 ký tự đầu
  của "file index-* cuối cùng theo readdir".
- **F-215-P2-2 — vid 0,149 dB lần 1 KHÔNG tái hiện (nhiễu đo, không phải hồi quy):**
  lần 1 pan +0,5 kênh R = −27,93 dBFS (thấp hơn render/lý thuyết 0,15 dB) trong khi
  4 pan còn lại khớp ≤ 0,07 dB; lần 2 cùng ô chỉ −27,84 (Δ −0,066 dB) và toàn bộ
  vid ≤ 0,066 dB. Cơ chế có thể: cửa sổ đo vid chỉ 0,4 s trên 1 lượt phát duy nhất
  (AAC + video clock + jitter rAF headless ~30–40 fps) nên 1 cửa sổ có thể lệch;
  tone (hold 1,2 s, lấy 0,6 s cuối, loop) không gặp. Quy tắc: số vid lệch > 0,1 dB
  thì CHẠY LẠI lần 2 trước khi kết luận hồi quy — đợt này đã làm và lần 2 phủ định.
  Giới hạn parity vid đứng: **≤ 0,07 dB trên lần chạy tái hiện** (0,149 dB lần 1 ghi
  lại trung thực nhưng không dùng làm giới hạn).
- **F-215-P2-3 — gains() trong script phân tích: gain ≤1e-6 phải coi là câm:**
  bản đầu analyze215.py tính lý thuyết cho kênh câm ở pan ±1 bằng cos(pi/2)=6e-17
  → lý thuyết −351 dBFS → Δprev−lý thuyết ảo +198 dB (đã sửa trước khi chốt số:
  gains() trả 0 khi gain ≤1e-6, bảng ghi "—"). Chỉ ảnh hưởng cột lý thuyết của kênh
  câm; Δprev−ren của kênh câm vốn đã là "—" (render câm tuyệt đối). Đợt 214 không gặp
  vì analyze214c.py không in cột này cho kênh câm theo cách đó.
- **Bài học phụ (suýt mất evidence):** chạy `python3 analyze215.py | tee file | head -30`
  làm SIGPIPE giết python giữa chừng → file kết quả bị cắt cụt (thiếu §4–§6). Đã chạy
  lại đầy đủ không pipe-cắt (129 dòng, đủ §1–§6 + TÓM TẮT). Quy tắc: không pipe kết quả
  phân tích qua `head` khi tee vào file evidence; ghi file trước, xem sau.

## §5. Baseline + test (không đổi code nên chỉ hồi quy)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (node
  --experimental-strip-types, từ gốc repo; 15:24Z).
- `tsc --noEmit` (apps/web): **0 lỗi** (15:24Z).
- `vite build` (apps/web): **PASS, built in 24,34 s** (15:26:41Z) — dist byte-identical
  với bản build 15:16:59Z (cùng tên file + cùng md5 đầy đủ — xem §4/F-215-P2-1).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:741); tally 42;
  `enhancePreview.ts` md5 `4ded9f4a531745671f6c1329237ac2ff`.
- Code đo (md5 khớp đợt 213/214 từng file — kiểm 15:20Z + kiểm lại 15:28Z trước khi
  đóng LIMITS này): `audioEngine.ts` `62a92638ba95ea19d75da66f7f852768`;
  `audio.ts` (packages/video-spec/src/audio.ts) `1c106129faf5f60e3ab044e140c2860a`;
  `audioEngine212P2.test.ts` `1ed5eb38bd76fd346b3de201b46795ab`;
  `preview.tsx` `4ee771972f3d282fb7c5d9d695736c4c` (đầu-8 `4ee77197` — khớp
  tree-md5.txt của T4-215, không đổi từ đợt 212); `render.js` `2664d822`;
  `audiomix.js` `77141c00`; `reverseAudioWiring.ts` `4ef19ee74757f9c18fbc2b0cd6172ef2`
  (file P3 — ghi để đối chiếu, P2 không sửa).
- Dist (kiểm trực tiếp bằng md5sum, xem §4): `index-B1Jbdgz2.js`
  `15532c1a53ee3ff2818811b5298c1b41` (1.777.702 byte); `index-Cx8dFzfR.css`
  `0cd00207f1c42c55ce26357baad476ee` (70.163 byte); 0 `createStereoPanner`.
- `git status` không chạy được trong VM này (fatal: not a git repository)
  — không dùng làm bằng chứng; bằng chứng "không sửa code" là md5 các
  file trên khớp đợt 213/214 + mọi lần ghi của tôi đều ở hidden_files/round215-p2.

## §6. Giới hạn / nợ sang P2-216

1. Transient mono: theo dõi xong (§3.3) — không còn nợ đo; F-214-P2-1 đứng vững trên
   8/8 lần transient đợt 215. Chỉ cần T01b ghi đính chính này vào GAP §142 nếu parent
   chấp nhận (đã ghi cho 214 ở §141 — T01-216 kiểm lại).
2. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
   + play + kéo slider track/clip lúc đang phát): chuỗi engine đã đo kín
   (§2) + preview.tsx dùng đúng `effectivePan` (dòng 5590–5608, đã đọc đợt 214) +
   UI slider đã hồi quy (§3.5) — 3 mắt xích đều đã kiểm, chỉ chưa nối liền
   trong một lần chạy duy nhất. P2-216 có thể làm khi app có clip audio
   mẫu trong project mặc định.
3. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
4. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
   chưa đo lại bằng media thật đợt này (ngoài phạm vi (d2)).
5. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
   (@playwright/test không được cài — như đợt 213/214); selector đã xác minh live
   bằng playwright-core thay thế (đợt 213; đợt này chỉ hồi quy UI tối thiểu 5/5 ×2).
6. Vid single-playthrough còn 1 cửa sổ nhiễu ±0,15 dB (F-215-P2-2) — nếu P2-216 vẫn
   thấy lệch vid > 0,1 dB thì cân nhắc tăng cửa sổ đo vid lên 0,6 s cuối hold 1,0 s
   (đổi 1 biến một lúc, ghi rõ khi đổi).

## §7. W1 + giới hạn tự kiểm

- **W1: 0 vi phạm.** Kiểm CẢ HAI đường marker
  (`repo-1/W1-ACTIVE` + `hidden_files/round215-t4/W1-ACTIVE`) ngay trước
  MỌI lần ghi file/chạy nặng, theo quy tắc đứng (p)-204 + windows.md T4-215.
- Các lần kiểm (giờ Z, đều sạch): 15:15:22 (tạo thư mục + copy media),
  15:15:39 (ghi pan215.mjs/render215.mjs/analyze215.py), 15:17:36 (chạy render215),
  15:18:28 (chạy pan215), 15:20:06 (chạy analyze215), 15:22:36 (ghi + chạy pan215b),
  15:24:24 (tsc + unit), 15:26:13 (vite build), 15:28:31 (kiểm md5 + viết LIMITS này).
- T4-215 windows.md (đọc 15:27Z): **CHƯA CÓ CỬA NÀO MỞ** trong suốt thời gian tôi làm
  việc (mục "Cửa W1 đợt 215" vẫn trống; T4 còn đang chờ gate — poller chưa mở cửa đầu);
  marker cũ đợt 214 đã chết theo reboot #151→#152; không còn marker stale.
  Kiểm lại sau vite build (15:26:56Z): cả hai marker vẫn vắng.
- Chạy nặng trong đợt: render.js 16 lượt (~47 s), vite preview 2 phiên (5193)
  + media server (5194) + Chromium headless 2 phiên (~87 s + ~73 s), vite build 1 lần
  (24 s) — tất cả ngoài cửa W1 (không có cửa nào mở).
- Không suýt vi phạm lần nào.

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (d2)-214 / F-212-P2-1).
- File repo thêm: `docs/PHASE9_ROUND215_P2_LIMITS.md` (file này).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round215-p2-mixer-preview.txt`
  (NUL-delimited, **1 entry**: `docs/PHASE9_ROUND215_P2_LIMITS.md` —
  theo tiền lệ T7/T56/P2 đợt 213/214 cho luồng chỉ viết LIMITS).
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round215-p2/`
  (16M): `pan215.mjs`, `pan215b.mjs`, `render215.mjs`, `analyze215.py`,
  `analyze215b.py`, `pan215-results.json` (391.287 B), `pan215b-results.json`
  (349.288 B), `render215-results.json` (22.085 B),
  `analyze215-results.txt` (129 dòng, đủ §1–§6 + TÓM TẮT),
  `analyze215b-results.txt`, `r215-*.spec.json` (11 file), `r215t-*.spec.json`
  (5 file), `media/` (8 file — bản sao byte-identical: tone-stereo.wav
  `6b14a452`, maianh.wav `4908dee0`, vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa`,
  mono-tone-214.wav `8c53286e`, mono-tone-214.mp3 `f4a50f79`, tone-stereo-214.mp3
  `de65b3bc`, tone-mono-214.mp3 `13116bbb`), `out/` (16 mp4 render + 16 wav giải mã).
- Media gốc (read-only, không sửa): P1-213 `tone-stereo.wav`, `maianh.wav`,
  `vid-audio.mp4`, `black.mp4`; P2-214 `mono-tone-214.wav/mp3`, `tone-*-214.mp3`.
- `.done`: `docs/PHASE9_ROUND215_P2_LIMITS.md.done` cạnh LIMITS — viết SAU
  KHI LIMITS đóng băng (bài học P4-213 .done STALE 86 s; P3-214 LIMITS cắt cụt —
  file này đã kiểm đủ §0–§9 + verdict trước khi ghi .done).

## §9. (q) + verdict

- **(q) đợt 215:** parent-214 = 215 (lần thứ 215 liên tiếp — theo (q)-214:
  T10-214 trước 212 → sau 213; điều phối-214 = 214; parent-214 trước 213 → sau 214);
  **T10-215 trước 216 → sau 217; điều phối-215 = 218; parent-215 trước 218 → sau 219.**
- **Verdict đề xuất: CHẤP NHẬN.** Parity preview↔render bằng media thật ĐẠT trên mọi
  media, hai lần chạy độc lập: stereo |Δ| ≤ 0,049 dB, mono |Δ| ≤ 0,068 dB,
  vid |Δ| ≤ 0,066 dB trên lần chạy tái hiện (0,149 dB lần 1 là nhiễu đo, không tái hiện —
  F-215-P2-2); transient mono xác nhận lại (vọt tối đa +1,84 dB, 1 bin; khóa xong
  ~250–400 ms, không phụ thuộc pan); sweep 0 dropout ×2; UI 5/5 ×2; không sửa code;
  unit 22/22, tsc 0, vite build PASS.
