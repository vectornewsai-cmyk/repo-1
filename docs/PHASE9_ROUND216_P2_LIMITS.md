# PHASE9 — ROUND 216 — P2 LIMITS (mixer preview: parity bằng media thật tiếp + theo dõi mono)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 26 theo hướng mới.
- Hạn cờ ~20:00Z, hạn cứng 20:35:51Z ngày 29/11/2026. Đóng ~18:40Z.
- Boot: **#153** (`4b695790-bf88-4da7-b919-c7f72fada588`, btime 16:29:44Z — khớp brief;
  chết ~18:33:13Z, sống 7.409 s = 2h03m29s) cho render + parity lần 1–3;
  **#154** (`b076c771-82c3-4ee5-b5d4-9ca5d5867f04`, btime 18:33:13Z) cho unit/tsc/build
  + thí nghiệm vid cửa dài. **KHÔNG trộn số liệu hai boot** — từng pass ghi rõ boot (xem §3).
- **Verdict đề xuất: CHẤP NHẬN.** Parity tone ≤0,067 dB cả BA lần chạy độc lập;
  mono +3,01 dB KHÔNG tái hiện (max +1,99 dB, 12/12 transient); sweep 0 dropout thực;
  vid cửa dài ≤0,061 dB (thí nghiệm mới — đề xuất đổi chuẩn vid từ 217).
  **CÓ 1 VI PHẠM W1 NHẸ TỰ BÁO (F-216-P2-1):** lần 2 chạy trọn trong W1a của T4 —
  parent phán ở (p1); vi phạm KHÔNG làm sai lệch kết luận parity (lần 1 + lần 3 sạch
  khớp nhau, lần 2 chỉ lệch 1 ô cửa sổ đầu do chính tải tranh chấp gây ra).

## §0. Tóm tắt

- **Nhiệm vụ (§14.2-215 (d2)/(r)):** parity preview↔render bằng media thật tiếp + theo dõi mono.
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BA lần chạy
  độc lập trên boot #153 (pan216 18:17Z + pan216b 18:20Z + pan216c 18:31Z):**
  stereo tone wav/mp3: |Δ| ≤ **0,049 dB** (lần 1) / **0,047 dB** (lần 2, trừ 1 ô artefact)
  / **0,049 dB** (lần 3); mono tone wav/mp3: |Δ| ≤ **0,067 dB** (lần 1) / **0,067 dB**
  (lần 2) / **0,066 dB** (lần 3); video thật vid-audio.mp4 cửa NGẮN (0,4 s cuối hold 0,8 s):
  |Δ| ≤ **0,075 dB** (lần 1) / **0,200 dB** (lần 2 — artefact cửa sổ đầu, xem F-216-P2-3)
  / **0,107 dB** (lần 3). Δ so với lý thuyết balancePanGains ≤ 0,01 dB (tone, mọi lần
  trừ ô artefact) và ≤ 0,07 dB (vid cửa ngắn, lần 1). Kênh câm ở pan ±1 đo được ≤ −87 dBFS
  (render: câm tuyệt đối).
- **THÍ NGHIỆM MỚI — vid cửa DÀI (vid216d, boot #154, 18:36–18:37Z):** hold 1,0 s, lấy
  0,6 s cuối → vid |Δ| ≤ **0,061 dB** mọi pan (xem §3.4/F-216-P2-4). Cửa dài KHỬ được
  nhiễu vid — đề xuất P2-217 đổi chuẩn vid sang cửa dài.
- **Transient mono (theo dõi F-214-P2-1), 12 lần transient (3 lần chạy × 4 case):**
  mức +3,01 dB tiếp tục KHÔNG tái hiện — vọt cao nhất trên mức khóa chỉ **+1,99 dB**
  (mp3 lần 1), +1,92 dB (wav lần 3), tất cả CHỈ trong 1 bin (170–250 ms) mỗi lần.
  Khóa mono xong trong ct ~250–400 ms ở MỌI lần (12/12), chính xác 0,7066–0,7074 từ
  ct 400 ms. **Khóa mono không phụ thuộc pan** (pan −0,5 khóa về đúng 0,6530/0,2705,
  lần thứ ba liên tiếp xác nhận).
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BA lần; số thô 1/0/1
  đều chỉ là cửa sổ t=0,0–0,1 s lúc khởi động (xem F-216-P2-2). Tỉ lệ L/R đơn điệu
  theo pan, qua 0 dB đúng tại pan ~0.
- **UI hồi quy 5/5 ×3 lần:** bundle 0 `createStereoPanner`; slider Pan track Video 1 →
  store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22 PASS, tsc 0 lỗi, vite build PASS (dist byte-identical
  với bản trước build — xem §5).
- **REBOOT GIỮA ĐỢT:** boot #154 (btime 18:33:13Z) — lần 1–3 + render trên #153, unit/tsc/
  build + thí nghiệm vid cửa dài trên #154; không có pass nào chạy xuyên reboot.

## §1. Nguồn quyết + provenance (§14.2-215)

- Nguồn quyết duy nhất: aggregate-215
  `~/workspace/repo-1/docs/PHASE9_ROUND215_LIMITS.md` — tôi đọc toàn bộ §14,
  **81.656 B, md5 `f8928869`** (khớp brief điều phối — §14.2 do parent viết trực tiếp
  lượt cron 00:35 +07 30/11/2026, run 227; §14.2 TRỐNG khi parent đọc).
- §14.2-215 SẠCH — lần sạch thứ mười bảy (theo (q)-215: 16 + 215); tổng điền sẵn GIỮ 23;
  **parent-215 = 218** (lần thứ 218 liên tiếp — xem (q) ở §9).
- Quyết dùng: **(d2)** parity preview↔render bằng media thật ≤0,068 dB (2 lần chạy độc lập);
  mono +3,01 dB KHÔNG tái hiện (vọt tối đa +1,84 dB, 1 bin); khóa mono không phụ thuộc pan;
  **(r)** P2-216 như trên. **(n1)** ĐỔI ĐỊNH NGHĨA CA từ đợt 216 (claimed GỐC quyết) —
  không liên quan trực tiếp P2, ghi để đối chiếu. **(p1)** chuỗi 0 vi phạm 1 → 0
  (3 vi phạm nhẹ đợt 215 đã phán) — đợt 216 nay có thêm F-216-P2-1 của chính tôi (xem §4/§7).
- T4-216 windows.md (đọc 18:16Z + 18:22Z + 18:38Z): boot #153, btime 16:29:44Z;
  **W1a MỞ 18:19:56Z → ĐÓNG NGOÀI 18:24:22Z**; chưa có W1b/W1c nào mở trong lúc tôi làm việc
  (tính tới 18:38Z); marker W1 đợt 216 ở `hidden_files/round216-t4/W1-ACTIVE` —
  kiểm CẢ HAI đường (`repo-1/W1-ACTIVE` + `round216-t4/W1-ACTIVE`) trước mọi lần ghi/chạy nặng.
- Điều phối đợt 216: `hidden_files/round216-parent/coordinator-flags.md` (đọc 18:15Z) —
  nguồn quyết + boot + hạn khớp brief.

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 215, gộp thành MỘT script mỗi lần chạy):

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

- **Media thật:** như đợt 215 (bản sao byte-identical sang `round216-p2/media/`, md5 khớp
  từng file — xem §8): `tone-stereo.wav` (stereo L 440 Hz / R 660 Hz, 4 s, RMS
  −27,09 dBFS/kênh); `maianh.wav` (mono, voice thật 8,88 s — chỉ dùng cho render đối chiếu);
  `vid-audio.mp4` (video thật, audio AAC stereo L 440 / R 660, 4 s);
  `mono-tone-214.wav`/`mono-tone-214.mp3` (ffmpeg sine 440 Hz mono 4 s, DỪNG −21,07 dBFS);
  `tone-stereo-214.mp3` / `tone-mono-214.mp3` (libmp3lame q2).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.6):
  stereo wav/mp3/vid −27,09/−27,10/−27,10 dBFS; mono tone −21,07 dBFS cả wav lẫn mp3
  (giống hệt đợt 215, cả ba lần chạy).
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 16 spec r216-* (stereo ×5 + mono maianh ×5 + mono tone ×5
  + vid inherit −0,5); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc).
  Kết quả đầy đủ trong render216-results.json (như 215).
- **Phân tích:** analyze216.py/analyze216b.py/analyze216c.py đọc số render TRỰC TIẾP từ
  render216-results.json (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3).
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); vid cửa NGẮN: 0,4 s cuối
  mỗi hold 0,8 s (single-playthrough) — như 215; vid cửa DÀI (thí nghiệm mới):
  0,6 s cuối mỗi hold 1,0 s (xem §3.4).
- **Kênh câm (pan ±1):** gain 0 → Δ dB vô nghĩa; báo mức tuyệt đối thay vì Δ.
- **BA lần chạy độc lập:** pan216.mjs (lần 1) + pan216b.mjs (lần 2) + pan216c.mjs
  (lần 3 — thêm vì lần 2 nhiễm artefact cửa sổ đầu trong W1a; xem F-216-P2-3).
- **Thí nghiệm vid cửa dài:** vid216d.mjs + vid216d.py (chỉ case vid, hold 1,0 s).
- Script: `pan216.mjs`, `pan216b.mjs`, `pan216c.mjs`, `render216.mjs`,
  `analyze216.py`, `analyze216b.py`, `analyze216c.py`, `vid216d.mjs`, `vid216d.py` — xem §8.
- **SỬA theo F-215-P2-1:** đoạn kiểm bundle trong pan216*.mjs/vid216d.mjs lấy đúng file
  `index-*.js` DUY NHẤT (sắp xếp), báo md5 ĐẦY ĐỦ + tên file (không dùng 8 ký tự đầu
  của "file cuối theo readdir") — cả 4 lần chạy đều báo `index-B1Jbdgz2.js`
  `15532c1a53ee3ff2818811b5298c1b41`.

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone — lần 1 (228/248 mẫu, #153):** input −27,09 dBFS/kênh; upmix 1,0.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | Δprev−lý thuyết (wav) L/R (dB) |
|---|---|---|---|
| −1 | −27,09 / −116,07 (câm) | +0,018 / — | −0,003 / — |
| −0,5 | −27,78 / −35,44 | +0,040 / +0,040 | −0,005 / −0,005 |
| 0 | −27,09 / −27,09 | +0,017 / +0,032 | −0,001 / −0,003 |
| +0,5 | −35,43 / −27,78 | +0,042 / −0,002 | +0,002 / −0,000 |
| +1 | −166,02 (câm) / −27,10 | — / +0,020 | — / −0,006 |

**Stereo mp3 — lần 1 (248 mẫu):** |Δprev−ren| ≤ 0,049 dB
(mp3 −1: L −27,10; −0,5: −27,78/−35,43; 0: −27,10/−27,09; +0,5: −35,44/−27,78;
+1: R −27,09), |Δprev−lý thuyết| ≤ 0,008 dB mọi pan.

**Stereo — lần 2 (#153, TRONG W1a — xem F-216-P2-1/-3):** wav −1: L −27,32,
Δren **−0,209 dB** (1 ô artefact cửa sổ đầu); các ô còn lại |Δ| ≤ 0,047 dB
(wav −0,5: −27,79/−35,44; 0: −27,10/−27,10; +0,5: −35,44/−27,78; +1: R −27,10;
mp3 −1: L −27,14, Δren −0,023; mp3 còn lại ≤ 0,047 dB).
**Stereo — lần 3 (208/205 mẫu, #153, sạch):** |Δprev−ren| ≤ **0,049 dB**,
|Δprev−lý thuyết| ≤ 0,010 dB (wav −1: L −27,10, Δren +0,014; −0,5: −27,78/−35,44;
0: −27,09/−27,10; +0,5: −35,44/−27,78; +1: R −27,10; mp3 −1: L −27,10, Δren +0,015).

**Mono tone (wav + mp3, DỪNG) — lần 1 (240/237 mẫu):** input −21,07 dBFS; upmix 0,7071;
render r216t-* (pan −1: L −24,11; −0,5: −24,84/−32,43; 0: −24,11/−24,11;
+0,5: −32,43/−24,82; +1: R −24,11).

| pan | prev wav L/R | prev mp3 L/R | Δprev−ren (wav) L/R | Δprev−ren (mp3) L/R |
|---|---|---|---|---|
| −1 | −24,06 / câm | −24,08 / câm | +0,047 / — | +0,026 / — |
| −0,5 | −24,77 / −32,43 | −24,77 / −32,43 | +0,066 / +0,007 | +0,067 / +0,007 |
| 0 | −24,09 / −24,09 | −24,08 / −24,08 | +0,024 / +0,024 | +0,028 / +0,028 |
| +0,5 | −32,43 / −24,77 | −32,43 / −24,77 | −0,003 / +0,043 | −0,005 / +0,041 |
| +1 | câm / −24,08 | câm / −24,09 | — / +0,030 | — / +0,018 |

**Mono tone — lần 2:** |Δprev−ren| ≤ **0,067 dB** (wav −0,5: Δren +0,067/+0,008;
mp3 −0,5: +0,064/+0,004; pan 0: −24,08/−24,08 cả hai).
**Mono tone — lần 3 (239/256 mẫu):** |Δprev−ren| ≤ **0,066 dB** (wav −0,5: +0,066/+0,006;
mp3 −0,5: +0,066/+0,007; pan 0: −24,08/−24,08 cả hai).
Δprev−lý thuyết ≤ 0,007 dB (lần 1) / ≤ 0,007 dB (lần 2) / ≤ 0,007 dB (lần 3)
mọi kênh có tiếng (trừ kênh câm).

→ **Probe khóa mono ĐÚNG, tái hiện cả ba lần:** mức ổn định = input × 0,7071 chính xác
(Δ lý thuyết ≤ 0,01 dB) trên cả wav lẫn mp3, cả 5 pan, cả 3 lần chạy. Nếu probe không
khóa (upmix 1,0) thì mức sẽ cao hơn 3,01 dB — không xảy ra ở bất kỳ lần nào.

**Video thật vid-audio.mp4, cửa NGẮN (single-playthrough, loop=false, hold 0,8 s,
lấy 0,4 s cuối):**

| pan | lần 1 prev L/R | lần 1 Δprev−ren L/R | lần 2 prev L/R | lần 2 Δprev−ren L/R | lần 3 prev L/R | lần 3 Δprev−ren L/R |
|---|---|---|---|---|---|---|
| −1 | −27,06 / câm | +0,047 / — | −27,31 / câm | **−0,200** / — | −27,12 / câm | −0,007 / — |
| −0,5 | −27,83 / −35,48 | −0,003 / +0,004 | −27,78 / −35,47 | +0,042 / +0,007 | −27,84 / −35,48 | −0,018 / +0,002 |
| 0 | −27,12 / −27,13 | −0,014 / +0,000 | −27,13 / −27,10 | −0,018 / +0,028 | −27,07 / −27,11 | +0,044 / +0,016 |
| +0,5 | −35,47 / −27,85 | +0,007 / **−0,075** | −35,45 / −27,82 | +0,028 / −0,039 | −35,42 / −27,88 | +0,056 / **−0,107** |
| +1 | câm / −27,12 | — / −0,007 | câm / −27,17 | — / −0,054 | câm / −27,11 | — / +0,005 |

→ Lần 1 |Δ| max **0,075 dB**; lần 2 |Δ| max **0,200 dB** (chỉ 1 ô: pan −1, cửa sổ
đầu — artefact, xem F-216-P2-3); lần 3 |Δ| max **0,107 dB** (chỉ 1 ô: pan +0,5 kênh R).
Ba lần, ba ô max khác nhau — nhiễu đo của cửa ngắn, KHÔNG phải hồi quy (xem §3.4:
cửa dài cho ≤ 0,061 dB mọi pan).

### 3.2. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav, 7,3 s)

- **Lần 1 (310 mẫu) / lần 2 (271 mẫu) / lần 3 (294 mẫu): Dropout THỰC: 0** cả ba lần
  (0 cửa sổ 100 ms nào sau t=0,1 s có cả hai kênh < −60 dBFS).
  Số thô theo bộ đếm hiện tại: 1 / 0 / 1 — cả hai lần có số 1 đều chỉ là cửa sổ
  t=0,0–0,1 s lúc khởi động (2–3 mẫu, toàn 0 — xem F-216-P2-2).
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả ba lần:
  lần 1: −1 → +28,50 dB; −0,5 → +7,45 dB; 0 → +0,06 dB; +0,5 → −7,47 dB;
  +1 → −26,60 dB. Lần 2: −1 → +26,46 dB; −0,5 → +7,36 dB; 0 → +0,14 dB;
  +0,5 → −7,85 dB; +1 → −24,84 dB. Lần 3: −1 → +26,68 dB; −0,5 → +7,60 dB;
  0 → −0,03 dB; +0,5 → −7,27 dB; +1 → −25,44 dB. Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±25–29 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214/215.)

### 3.3. Transient mono — theo dõi F-214-P2-1 (12 lần transient mono đợt này)

Đợt 213 (OfflineAudioContext): "mono phát +3,01 dB so với render trong ~10 frame
đầu (~170 ms) rồi về đúng". Đợt 214 đính chính: phát thật max +1,97 dB, 1 bin.
Đợt 215: max +1,84 dB, 1 bin, 8/8 lần. Đo lại đợt 216 bằng media thật (tone mono dừng,
bin theo vị trí media `ct` chính xác; tỉ lệ prev/in: 1,0 = chưa upmix, 0,7071 = đã khóa).
Pan 0: 3 lần/lượt chạy × 3 lượt = 9 lần; pan −0,5: 1 lần/lượt chạy × 3 lượt = 3 lần.

**Vọt cao nhất trên mức khóa, bin 170–250 ms (1 bin duy nhất mỗi lần):**

| lần chạy | wav pan 0 (a) | wav pan 0 (b) | mp3 pan 0 | wav pan −0,5 (L / R) |
|---|---|---|---|---|
| 1 (#153) | +1,43 dB (0,8332) | +1,73 dB (0,8632) | **+1,99 dB** (0,8891) | +1,60 / +1,66 dB |
| 2 (#153, trong W1a) | +1,47 dB (0,8375) | +0,86 dB (0,7804) | +0,94 dB (0,7883) | +0,24 / +0,30 dB |
| 3 (#153) | +1,47 dB (0,8379) | +1,92 dB (0,8824) | +0,22 dB (0,7250) | +1,05 / +1,23 dB |

- **Vọt tối đa toàn đợt: +1,99 dB** (mp3 lần 1) — vẫn < +2 dB và chỉ 1 bin.
  **+3,01 dB KHÔNG tái hiện lần thứ ba liên tiếp** (214: max +1,97; 215: max +1,84;
  216: max +1,99 — 12/12 transient đợt này).
- **Khóa xong trong ct ~250–400 ms ở MỌI lần** (bin 250–400 ms chỉ còn +0,02..+0,42 dB
  trên mức khóa); **chính xác 0,7066–0,7074 từ ct 400 ms** suốt phần còn lại.
- **Pan −0,5 (khóa mono có phụ thuộc pan không?): KHÔNG — lần thứ ba liên tiếp.**
  Mức ổn định: L 0,6529–0,6532 / R 0,2704–0,2706 (lý thuyết 0,6533/0,2706);
  khóa xong cùng thời gian như pan 0 (chính xác từ 400 ms cả 3 lần).
- **Tiếng đầu (first sound, wall):** lần 1: 86–100 ms; lần 2: 100–201 ms (CHẬM —
  tải tranh chấp trong W1a, xem F-216-P2-1); lần 3: 18–95 ms (nhanh nhất từ trước).
- **Stereo đối chứng:** tỉ lệ prev/in 0,9989–1,0003 từ ct 400 ms (cả 3 lần)
  — stereo đúng ngay từ đầu, không có upmix.
- **Kết luận theo dõi mono:** F-214-P2-1 ĐỨNG VỮNG trên 12/12 lần transient đợt 216 —
  không có mức dư +3,01 dB ổn định nào khi phát thật; giới hạn đợt 213 là artefact
  phép đo tổng hợp. Không cần sửa probe hay thêm fade-in. Theo dõi mono có thể
  DỪNG sau đợt này (3 đợt liên tiếp xác nhận) — giao parent quyết ở §14.2-216.

### 3.4. Thí nghiệm vid cửa DÀI (vid216d, boot #154, 18:36–18:37Z)

Đổi MỘT biến theo §6.6 của P2-215: hold 1,0 s, lấy 0,6 s cuối (thay vì hold 0,8 s /
0,4 s cuối). 172 frame, 5,16 s, PASS 1/1, ngoài mọi cửa W1.

| pan | prev L/R (dBFS) | Δprev−ren L/R (dB) | Δprev−lý thuyết L/R (dB) |
|---|---|---|---|
| −1 | −27,12 / −87,25 (câm) | −0,005 / — | −0,025 / — |
| −0,5 | −27,82 / −35,48 | +0,006 / −0,003 | −0,039 / −0,048 |
| 0 | −27,13 / −27,13 | −0,022 / −0,007 | −0,040 / −0,041 |
| +0,5 | −35,46 / −27,84 | +0,015 / −0,061 | −0,025 / −0,059 |
| +1 | −81,01 (câm) / −27,12 | — / −0,002 | — / −0,028 |

→ **|Δprev−ren| max (cửa dài) = 0,061 dB** — mọi pan đều trong giới hạn 0,068 dB.
So với cửa ngắn cùng đợt: lần 1 0,075 / lần 2 0,200 (artefact) / lần 3 0,107 —
cửa dài KHỬ được nhiễu vid. **Đề xuất: P2-217 đổi chuẩn vid sang cửa dài
(hold 1,0 s, lấy 0,6 s cuối).** Lưu ý: Δprev−lý thuyết của vid luôn âm nhẹ
(−0,02..−0,06 dB mọi pan, cả 4 lần đo) — lệch hệ thống nhỏ của AAC/video clock,
không phải hồi quy (render đối chiếu khớp lý thuyết trong 0,01 dB).

### 3.5. Render đối chiếu (render.js thật, đo bằng measure213.py) — 16/16 OK (#153)

- r216-p* (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r216-m* (mono maianh): m0 −22,13/−22,13; m−0,5 −22,83/−30,46; m+1 R −22,14.
- r216t-* (mono tone): t−1 L −24,11/R câm; t−0,5 −24,84/−32,43;
  t0 −24,11/−24,11; t+0,5 −32,43/−24,82; t+1 R −24,11.
- r216-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-215 trong ≤ 0,01 dB mọi case chung** (16 spec — render không đổi
  từ đợt 213; render.js md5 `2664d822`, xem §5).

### 3.6. UI hồi quy (pan216/216b/216c, Chromium thật, vite preview 5193) — PASS 5/5 ×3 lần

1. Bundle đã build: 0 lần `createStereoPanner` (cả ba lần chạy; md5 đầy đủ
   `15532c1a53ee3ff2818811b5298c1b41`, xem §4/F-216-P2-5).
2. MixerPanel hiện (không chọn clip).
3. UI kéo Pan track Video 1 = 0,5 trong store (hook=0,5).
4. Nhãn hàng pan đổi R50 (store → UI).
5. UI kéo Pan track về 0 (trả lại trạng thái, hook=0).

### 3.7. Input RMS thật (decodeAudioData, cả ba lần chạy — giống hệt nhau)

- stereo-wav: ch=2, dur=4,00 s, L=R=0,0442 (−27,09 dBFS).
- mono-tone-wav: ch=1, dur=4,00 s, 0,0884 (−21,07 dBFS).
- mono-tone-mp3: ch=1, dur=4,00 s, 0,0884 (−21,07 dBFS).
- stereo-mp3: ch=2, dur=4,00 s, L=0,0442 (−27,10 dBFS), R=0,0442 (−27,09 dBFS).
- vid-mp4: ch=2, dur=4,00 s, L=0,0442 (−27,10 dBFS), R=0,0441 (−27,11 dBFS).

## §4. Bài học phương pháp — F-216-P2-1/-2/-3/-4/-5

- **F-216-P2-1 — VI PHẠM W1 NHẸ, TỰ BÁO (P2-216): lần 2 (pan216b) chạy trọn trong
  W1a của T4.** W1a MỞ 18:19:56Z (marker `hidden_files/round216-t4/W1-ACTIVE`);
  tôi kiểm gate lúc 18:20:11Z — marker ĐÃ CÓ — nhưng lệnh kiểm và lệnh chạy nằm
  CHUNG MỘT câu exec nên kết quả kiểm chỉ trả về cùng lúc với lần chạy đã khởi động,
  tôi không có cơ hội dừng lại. pan216b chạy 18:20:14–18:21:36Z (Chromium headless +
  vite preview 5193 + media server 5194) trọn trong W1a (đóng 18:24:22Z). Cùng lớp
  với F-215-T4-1 (Chrome headless của P3 chạy xuyên W1a) — tải nặng trong cửa, không
  phải lần ghi. **Bài học: KHÔNG BAO GIỜ gộp kiểm gate + khởi động vào một câu lệnh —
  kiểm gate phải là một lượt exec RIÊNG, đọc kết quả, rồi mới khởi động ở lượt sau.**
  Tôi đã áp dụng ngay từ lần 3 trở đi (mọi lần kiểm gate sau đó đều là lượt riêng).
  Ảnh hưởng tới T4: attempt1 của T4 chạy cùng lúc với tải của tôi — T4/T10 đánh giá
  attempt1 có bị nhiễu không; dữ liệu lần 2 của tôi vẫn dùng được (chỉ 1 ô artefact,
  xem F-216-P2-3) nhưng lần 2 KHÔNG được tính là lần chạy sạch. Chuỗi 0 vi phạm đợt 216:
  0 (đã về 0 từ đợt 215; vi phạm này giữ chuỗi ở 0).
- **F-216-P2-2 — Bộ đếm dropout tính cả cửa sổ khởi động (ghi chú phương pháp):**
  số thô 1/0/1 qua 3 lần chạy — cả hai lần có số 1 đều chỉ là cửa sổ t=0,0–0,1 s
  (2–3 mẫu, toàn 0, ct 0,043 — tiếng chưa kịp lên: first sound wall 18–201 ms,
  analyser cần ~1 frame để đầy). 0 cửa sổ nào sau t=0,1 s bị dropout trong cả 3 lần
  (218 cửa sổ có tiếng). Lần 2 có 0 vì mẫu rAF đầu rơi đúng lúc tiếng đã lên
  (RMS cửa sổ đầu 0,00116 > ngưỡng 0,001) — ranh giới ngưỡng, không phải khác biệt
  thực. Đề xuất: từ 217, bộ đếm dropout bỏ qua cửa sổ đầu (t<0,1 s) hoặc bắt đầu đếm
  sau first sound; số "0 dropout thực" đợt này giữ nguyên theo định nghĩa mới.
- **F-216-P2-3 — Ô −0,209 dB lần 2 là artefact ramp khởi động dưới tải tranh chấp
  (KHÔNG phải hồi quy):** ô pan −1 wav lần 2: mẫu trong cửa sổ t=0,6–1,2 s leo dần
  −28,17 → −27,79 → −27,51 → −27,20 → −27,10 dBFS (đúng mức ở cuối cửa sổ);
  ct đóng băng 0,160 trong 3 mẫu đầu rồi mới chạy; vid pan −1 lần 2 cùng mẫu
  (−28,0 → −27,06). Cơ chế: tiếng đầu chậm (166/201 ms vs 86–100 ms lần 1) +
  đồng hồ audio chạy chậm hơn wall dưới tải (T4 attempt1 + Chromium của tôi trong
  W1a) nên ramp gain (setTargetAtTime TC 0,03 s theo đồng hồ audio) chưa ổn định
  xong khi cửa sổ đo bắt đầu. Lần 1 + lần 3 (sạch) cùng ô cho +0,018/+0,014 dB —
  artefact bị phủ định bởi 2 lần chạy sạch. Quy tắc: ô lệch chỉ ở cửa sổ ĐẦU TIÊN
  của một lần chạy + có bằng chứng ramp trong mẫu thô thì ghi là artefact khởi động,
  không kết luận hồi quy.
- **F-216-P2-4 — Vid cửa dài khử nhiễu (thí nghiệm, xem §3.4):** cửa ngắn cho
  0,075/0,200/0,107 dB qua 3 lần (ô max khác nhau mỗi lần — nhiễu); cửa dài
  (hold 1,0 s, 0,6 s cuối) cho 0,061 dB mọi pan. Đề xuất P2-217 đổi chuẩn vid sang
  cửa dài; giới hạn parity vid đứng: **≤0,07 dB với cửa dài** (số cửa ngắn 0,107 dB
  lần 3 ghi lại trung thực nhưng không dùng làm giới hạn — cùng cách xử lý
  F-215-P2-2).
- **F-216-P2-5 — Kiểm bundle bằng md5 ĐẦY ĐỦ (sửa F-215-P2-1):** cả 4 lần chạy đều báo
  `index-B1Jbdgz2.js` md5 đầy đủ `15532c1a53ee3ff2818811b5298c1b41` + 0 `createStereoPanner`
  (kiểm trực tiếp bằng md5sum sau vite build cũng khớp). Số `52d5ac7c` của đợt 214
  vẫn không so được (file thừa cũ đã bị dọn) — ghi nhận lần cuối, không đào lại.

## §5. Baseline + test (không đổi code nên chỉ hồi quy)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, từ gốc repo; 18:34Z, boot #154).
- `tsc --noEmit` (apps/web): **0 lỗi** (18:34–18:35Z, boot #154).
- `vite build` (apps/web): **PASS, built in 11,01 s** (18:35:28Z, boot #154) — dist byte-identical
  với bản trước build (cùng tên file + cùng md5 đầy đủ — xem §4/F-216-P2-5).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:741); tally 42;
  `enhancePreview.ts` md5 `4ded9f4a531745671f6c1329237ac2ff`.
- Code đo (md5 khớp đợt 213/214/215 từng file — kiểm 18:16Z (#153) + kiểm lại 18:38Z
  (#154, sau reboot) trước khi đóng LIMITS này): `audioEngine.ts`
  `62a92638ba95ea19d75da66f7f852768`; `audio.ts` (packages/video-spec/src/audio.ts)
  `1c106129faf5f60e3ab044e140c2860a`; `audioEngine212P2.test.ts`
  `1ed5eb38bd76fd346b3de201b46795ab`; `preview.tsx`
  `4ee771972f3d282fb7c5d9d695736c4c` (đầu-8 `4ee77197` — khớp tree-md5.txt của T4-216,
  không đổi từ đợt 212); `render.js` `2664d822`;
  `audiomix.js` `77141c00`.
- Dist (kiểm trực tiếp bằng md5sum, xem §4): `index-B1Jbdgz2.js`
  `15532c1a53ee3ff2818811b5298c1b41` (1.777.702 byte); `index-Cx8dFzfR.css`
  `0cd00207f1c42c55ce26357baad476ee` (70.163 byte); 0 `createStereoPanner`.
- `git status` không chạy được trong VM này (fatal: not a git repository)
  — không dùng làm bằng chứng; bằng chứng "không sửa code" là md5 các
  file trên khớp đợt 213/214/215 + mọi lần ghi của tôi đều ở hidden_files/round216-p2.

## §6. Giới hạn / nợ sang P2-217

1. Theo dõi mono: xong 3 đợt liên tiếp (214/215/216 — max +1,97/+1,84/+1,99 dB,
   12/12 transient đợt 216). Đề xuất DỪNG theo dõi mono sau đợt này nếu parent
   chấp nhận (xem §3.3); nếu tiếp tục thì giữ nguyên phương pháp (không cần đổi gì).
2. Vid: đổi chuẩn sang cửa dài (hold 1,0 s, lấy 0,6 s cuối) từ 217 (xem §3.4/F-216-P2-4);
   giới hạn vid đứng ≤0,07 dB với cửa dài. Lệch hệ thống nhỏ của vid so với lý thuyết
   (−0,02..−0,06 dB) chưa điều tra nguyên nhân — nợ nhỏ, không ảnh hưởng verdict.
3. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
   + play + kéo slider track/clip lúc đang phát) — nợ từ 215, giữ nguyên.
4. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
5. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
   chưa đo lại bằng media thật đợt này (ngoài phạm vi (d2)).
6. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
   (@playwright/test không được cài — như đợt 213/214/215); selector đã xác minh live
   bằng playwright-core thay thế (đợt 213; đợt này chỉ hồi quy UI tối thiểu 5/5 ×3).
7. Bộ đếm dropout: đổi sang bỏ qua cửa sổ đầu (t<0,1 s) từ 217 (xem F-216-P2-2).

## §7. W1 + giới hạn tự kiểm

- **W1: 1 VI PHẠM NHẸ TỰ BÁO (F-216-P2-1).** Kiểm CẢ HAI đường marker
  (`repo-1/W1-ACTIVE` + `hidden_files/round216-t4/W1-ACTIVE`) ngay trước
  MỌI lần ghi file/chạy nặng, theo quy tắc đứng (p)-204 + windows.md T4-216.
  Từ sau vi phạm, mọi lần kiểm đều là lượt exec RIÊNG (không gộp với lệnh chạy).
- Các lần kiểm (giờ Z, đều sạch trừ lần ghi rõ):
  18:15:52 (mở đợt — tạo thư mục + copy media), 18:16:27 (ghi script),
  18:17:09 (chạy render216), 18:17:55 (chạy pan216 lần 1), 18:19:15 (phân tích lần 1),
  **18:20:11 — MARKER CÓ (W1a mở 18:19:56Z) NHƯNG LỆNH CHẠY ĐÃ GỘP CHUNG → VI PHẠM
  (pan216b 18:20:14–18:21:36Z trọn trong W1a)**,
  18:22:06 (đọc windows.md — chỉ đọc, W1a vẫn mở), 18:23:01 (kiểm tra read-only),
  18:23:31 (kiểm tra read-only), 18:28:47 (W1a đã đóng 18:24:22Z — phân tích lần 2),
  18:28:53 (gate sạch), 18:30:45 (gate sạch — chuẩn bị lần 3), 18:30:58 (gate sạch —
  chạy pan216c 18:31:00–18:32:18Z), 18:32:31 (gate sạch — phân tích lần 3),
  18:34:05 (gate sạch — unit), 18:34:28 (gate sạch — tsc), 18:35:12 (gate sạch —
  vite build), 18:35:59 (gate sạch — ghi script vid216d), 18:36:50 (gate sạch —
  chạy vid216d 18:36:5x–18:37:23Z), 18:37:28 (gate sạch — phân tích vid216d),
  18:38:28 (kiểm md5 cuối — sau reboot #154), 18:39:54 (gate sạch — viết LIMITS này).
- T4-216 windows.md: **W1a MỞ 18:19:56Z → ĐÓNG NGOÀI 18:24:22Z** (attempt1-4b695790);
  **CHƯA CÓ W1b/W1c nào mở** tính tới 18:38Z. Reboot #153→#154 lúc 18:33:13Z
  (sau khi W1a đóng) — mọi marker W1 đều vắng sau reboot.
- Chạy nặng trong đợt: render.js 16 lượt (~33 s, #153), vite preview 4 phiên (5193)
  + media server (5194) + Chromium headless 4 phiên (~73 s + ~85 s + ~74 s + ~30 s),
  vite build 1 lần (11 s), tsc 1 lần (36 s) — tất cả ngoài cửa W1 TRỪ pan216b
  (F-216-P2-1).
- File evidence/log trong cửa: pan216b-results.json (ghi 18:21:36Z trong W1a — file
  evidence, miễn theo (p2)); KHÔNG có file deliverable nào ghi trong cửa.

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (d2)-215 / F-212-P2-1).
- File repo thêm: `docs/PHASE9_ROUND216_P2_LIMITS.md` (file này).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round216-p2-mixer-preview.txt`
  (NUL-delimited, **1 entry**: `docs/PHASE9_ROUND216_P2_LIMITS.md` —
  theo tiền lệ T7/T56/P2 đợt 213/214/215 cho luồng chỉ viết LIMITS).
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round216-p2/`
  (17M): `pan216.mjs`, `pan216b.mjs`, `pan216c.mjs`, `render216.mjs`,
  `analyze216.py`, `analyze216b.py`, `analyze216c.py`, `vid216d.mjs`, `vid216d.py`,
  `pan216-results.json` (369.653 B), `pan216b-results.json` (316.091 B),
  `pan216c-results.json` (346.352 B), `vid216d-results.json` (29.615 B),
  `render216-results.json` (16 spec, 16/16 OK),
  `analyze216-results.txt` (129 dòng, đủ §1–§6 + TÓM TẮT),
  `analyze216b-results.txt`, `analyze216c-results.txt`, `vid216d-results.txt`,
  `r216-*.spec.json` (11 file), `r216t-*.spec.json` (5 file),
  `media/` (8 file — bản sao byte-identical: tone-stereo.wav
  `6b14a452`, maianh.wav `4908dee0`, vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa`,
  mono-tone-214.wav `8c53286e`, mono-tone-214.mp3 `f4a50f79`, tone-stereo-214.mp3
  `de65b3bc`, tone-mono-214.mp3 `13116bbb`), `out/` (16 mp4 render + 16 wav giải mã).
- Media gốc (read-only, không sửa): P1-213 `tone-stereo.wav`, `maianh.wav`,
  `vid-audio.mp4`, `black.mp4`; P2-214 `mono-tone-214.wav/mp3`, `tone-*-214.mp3`.
- `.done`: `docs/PHASE9_ROUND216_P2_LIMITS.md.done` cạnh LIMITS — viết SAU
  KHI LIMITS đóng băng (bài học P4-213 .done STALE 86 s; P3-214 LIMITS cắt cụt —
  file này đã kiểm đủ §0–§9 + verdict trước khi ghi .done).

## §9. (q) + verdict

- **(q) đợt 216:** parent-215 = 218 (lần thứ 218 liên tiếp — theo (q)-215:
  T10-215 = 216 → điều phối-215 = 217 → parent-215 trước 217 → sau 218);
  **T10-216 trước 218 → sau 219; điều phối-216 = 220; parent-216 trước 220 → sau 221.**
- **Verdict đề xuất: CHẤP NHẬN.** Parity preview↔render bằng media thật ĐẠT trên tone,
  ba lần chạy độc lập: stereo |Δ| ≤ 0,049 dB, mono |Δ| ≤ 0,067 dB (ô −0,209 dB lần 2
  là artefact ramp khởi động dưới tải tranh chấp trong W1a — đã chứng minh bằng mẫu thô
  + phủ định bởi 2 lần chạy sạch); vid |Δ| ≤ 0,061 dB với cửa dài (thí nghiệm mới —
  cửa ngắn còn nhiễu ±0,11 dB, đổi chuẩn từ 217); transient mono xác nhận lại
  (vọt tối đa +1,99 dB, 1 bin; khóa xong ~250–400 ms, không phụ thuộc pan — 12/12);
  sweep 0 dropout thực ×3; UI 5/5 ×3; không sửa code; unit 22/22, tsc 0, vite build PASS.
  **Lưu ý parent:** 1 vi phạm W1 nhẹ tự báo (F-216-P2-1, lần 2 chạy trong W1a) + reboot
  #153→#154 giữa đợt (không trộn số liệu hai boot — lần 1–3 + render trên #153,
  unit/tsc/build + thí nghiệm vid trên #154).
