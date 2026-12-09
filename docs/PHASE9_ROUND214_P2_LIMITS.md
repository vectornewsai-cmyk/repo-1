# PHASE9 — ROUND 214 — P2 LIMITS (mixer preview: đo end-to-end kéo pan bằng media thật)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 24 theo hướng mới.
- Hạn cờ ~14:00Z, hạn cứng 14:35:51Z ngày 29/11/2026. Đóng ~11:52Z.
- Boot: **#150** (`73d18d5a-5c7c-4352-81da-7b7c6dcfaa17`, btime 10:33:17Z — theo
  windows.md T4-214; replay #150 ĐÃ CHẠY THẬT 10:35:01–10:37:32Z).
- **Verdict đề xuất: CHẤP NHẬN.** Không đổi code pan (balance giữ nguyên);
  parity preview↔render end-to-end bằng media thật ĐẠT trên mọi media dừng;
  transient mono +3,01 dB đợt 213 được đính chính (xem §3.3/F-214-P2-1).

## §0. Tóm tắt

- **Nhiệm vụ (§14.2-213 (d2)/(r)):** đo end-to-end kéo pan bằng MEDIA THẬT
  + theo dõi giới hạn mono +3,01 dB ~170 ms đầu đợt 213.
- **Parity preview↔render end-to-end (media thật, engine thật, render thật):**
  stereo tone wav/mp3: |Δ| ≤ **0,047 dB** (mọi pan, mọi kênh có tiếng);
  mono tone wav/mp3: |Δ| ≤ **0,068 dB**; video thật vid-audio.mp4 (AAC stereo,
  single-playthrough): |Δ| ≤ **0,056 dB**. Δ so với lý thuyết balancePanGains
  ≤ 0,01 dB (mono/stereo tone) và ≤ 0,07 dB (vid-mp4). Kênh câm ở pan ±1 đo
  được ≤ −95 dBFS (render: câm tuyệt đối).
- **Transient mono (F-214-P2-1 — ĐÍNH CHÍNH giới hạn đợt 213):** mức +3,01 dB
  KHÔNG tái hiện được như một mức dư ổn định khi phát thật — mức cao nhất
  đo được chỉ +1,97 dB trên mức khóa (mp3, 1 bin 170–250 ms) và +0,39 dB
  (wav lần 1); từ ct ~250–400 ms mức khóa chính xác 0,7071 (ổn định tới
  0,7067–0,7070 suốt phần còn lại). Nguyên nhân: 10 frame probe trùng với
  đoạn ramp khởi động (decode priming + gain slew TC 30 ms + cửa sổ analyser
  43 ms) nên tai người nghe không nhận được cú vọt +3 dB.
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout (0 cửa sổ 100 ms
  < −60 dBFS); tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0.
- **UI hồi quy 5/5:** bundle 0 `createStereoPanner`; slider Pan track
  Video 1 → store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22 PASS, tsc 0 lỗi, baseline không đổi.
- **Bài học phương pháp đợt này (F-214-P2-2/-3):** voice thật không dừng
  KHÔNG đo được parity dB tuyệt đối theo lát wall-clock (đo lần 1 sai,
  đã đo lại bằng tone dừng); `<video loop=true>` gây seek-gap làm lệch
  1 hold (đã đo lại single-playthrough).

## §1. Nguồn quyết + provenance (§14.2-213)

- Nguồn quyết duy nhất: aggregate-213
  `~/workspace/repo-1/docs/PHASE9_ROUND213_LIMITS.md` — tôi đọc toàn bộ,
  **59.278 B, md5 `c938be81`** (khớp brief điều phối).
- §14.2-213 do parent viết trực tiếp, lượt handoff 18:15 +07 29/11/2026,
  run 224. **§14.2-213 SẠCH — lần sạch thứ 15; tổng điền sẵn GIỮ 23;
  parent-213 = 211** (đếm khớp T10-213 từng số, lần thứ 211 liên tiếp).
- Quyết dùng: **(d2)** balance pan đã triển khai (parity 10/10, 0,000 dB
  offline) — P2-214 đo end-to-end bằng media thật + theo dõi mono +3,01 dB;
  **F-212-P2-1 cộng-kẹp XÁC NHẬN** (`clamp(clip+track, −1, +1)`) — giữ;
  **(o2)** sàn J 12 s → 15 s (việc P3-214, không thuộc P2); **(r)** P2-214
  như trên.
- T4-214 windows.md (đọc 11:48Z): boot #150, poller CHƯA CHẠY, CHƯA CÓ CỬA
  W1 nào mở lúc mở file; marker W1 đợt 214 ở
  `hidden_files/round214-t4/W1-ACTIVE` (KHÔNG phải `repo-1/W1-ACTIVE`) —
  kiểm CẢ HAI đường trước mọi lần ghi/chạy nặng (xem §7).

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật:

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
  voice thật 8,88 s — chỉ dùng cho chẩn đoán phương pháp, xem §4);
  `vid-audio.mp4` (video thật, audio AAC stereo L 440 / R 660, 4 s);
  `mono-tone-214.wav`/`mono-tone-214.mp3` (tự tạo bằng ffmpeg sine 440 Hz
  mono 4 s — DỪNG: −21,07 dBFS mọi lát 0,5 s; 440×4 = 1760 chu kỳ nguyên
  nên loop liền mạch); `tone-stereo-214.mp3` / `tone-mono-214.mp3`
  (libmp3lame q2, joint_stereo 0 cho stereo).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt:
  stereo wav/mp3/vid −27,09/−27,10/−27,10 dBFS; mono tone −21,07 dBFS;
  maianh whole-file −19,56 dBFS; mp3 khớp wav ≤ 0,01 dB.
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 11 spec r214-* (stereo/mono maianh, pan
  −1/−0,5/0/+0,5/+1) + 5 spec r214t-* (mono tone) + vid inherit −0,5;
  đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc).
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (đã ổn định sau
  setTargetAtTime TC 0,03 s + cửa sổ analyser 2048 mẫu ~42,7 ms).
- **Kênh câm (pan ±1):** gain 0 → Δ dB vô nghĩa; báo mức tuyệt đối thay vì Δ.
- Script: `pan214.mjs` (đo lần 1), `pan214b.mjs` (đo lại, ghi thêm
  `el.currentTime` mỗi mẫu = vị trí media chính xác),
  `render214.mjs`, `analyze214.py` (bản đầu), `analyze214b.py`,
  `analyze214c.py` — xem §9.

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone (wav):** input −27,09 dBFS/kênh; upmix 1,0.

| pan | prev L/R (dBFS) | render L/R | Δprev−ren L/R (dB) | Δprev−lý thuyết L/R (dB) |
|---|---|---|---|---|
| −1 | −27,10 / −105,52 (câm) | −27,11 / câm | +0,014 / — | −0,003 / — |
| −0,5 | −27,78 / −35,44 | −27,82 / −35,48 | +0,047 / +0,044 | +0,006 / +0,002 |
| 0 | −27,10 / −27,10 | −27,11 / −27,13 | +0,014 / +0,028 | −0,001 / −0,003 |
| +0,5 | −35,44 / −27,78 | −35,48 / −27,78 | +0,037 / −0,005 | −0,000 / +0,000 |
| +1 | −138,02 (câm) / −27,10 | câm / −27,12 | — / +0,021 | — / −0,002 |

**Stereo mp3:** giống hệt wav trong sai số đo — |Δprev−ren| ≤ 0,047 dB,
|Δprev−lý thuyết| ≤ 0,003 dB mọi pan (mp3 −1: L −27,09; −0,5: −27,78/−35,43;
0: −27,09/−27,09; +0,5: −35,44/−27,77; +1: R −27,10).

**Mono tone (wav + mp3, DỪNG):** input −21,07 dBFS; upmix 0,7071; render
r214t-* (pan −1: L −24,11; −0,5: −24,84/−32,43; 0: −24,11/−24,11;
+0,5: −32,43/−24,82; +1: R −24,11).

| pan | prev wav L/R | prev mp3 L/R | Δprev−ren (wav) L/R | Δprev−lý thuyết (wav) L/R |
|---|---|---|---|---|
| −1 | −24,09 / câm | −24,07 / −118,62 (câm) | +0,024 / — | −0,004 / — |
| −0,5 | −24,77 / −32,43 | −24,77 / −32,43 | +0,068 / +0,002 | −0,003 / −0,003 |
| 0 | −24,08 / −24,08 | −24,08 / −24,08 | +0,029 / +0,030 | +0,000 / +0,001 |
| +0,5 | −32,43 / −24,77 | −32,42 / −24,77 | +0,003 / +0,048 | −0,003 / −0,003 |
| +1 | −131,26 (câm) / −24,08 | −128,11 (câm) / −24,08 | — / +0,029 | — / +0,001 |

→ **Probe khóa mono ĐÚNG:** mức ổn định = input × 0,7071 chính xác
(Δ lý thuyết ≤ 0,01 dB) trên cả wav lẫn mp3, cả 5 pan. Nếu probe không
khóa (upmix 1,0) thì mức sẽ cao hơn 3,01 dB — không xảy ra.

**Video thật vid-audio.mp4 (single-playthrough, loop=false, hold 0,8 s,
lấy 0,4 s cuối):** |Δprev−ren| ≤ 0,056 dB; |Δprev−lý thuyết| ≤ 0,068 dB
mọi pan (−1: −27,07; −0,5: −27,82/−35,42; 0: −27,11/−27,13;
+0,5: −35,50/−27,80; +1: R −27,10).

### 3.2. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav, 7,3 s, 328 mẫu)

- **Dropout: 0** cửa sổ 100 ms nào cả hai kênh < −60 dBFS.
- Tỉ lệ L−R đơn điệu theo pan: −1 → +15..+86 dB (R≈0, tỉ lệ phình là đúng);
  qua 0 dB tại pan ≈ +0,05 (bin t=2,25 s: +0,29 dB); +1 → −27 dB;
  quay về −1 → +79,5 dB. Không có bước nhảy/khựng nào ngoài đơn điệu.
- Bin cuối t=7,25 s: L−R = None (R = 0 tuyệt đối ở pan −1 — đúng luật).

### 3.3. Transient mono — F-214-P2-1 (ĐÍNH CHÍNH giới hạn đợt 213)

Đợt 213 (OfflineAudioContext, bước frame xác định): "mono phát +3,01 dB
so với render trong ~10 frame đầu (~170 ms) rồi về đúng".
Đo lại end-to-end bằng media thật (tone mono dừng, bin theo vị trí media
`ct` chính xác từ element; tỉ lệ prev/in: 1,0 = chưa upmix, 0,7071 = đã khóa):

| bin theo ct | wav lần 1 | wav lần 2 | mp3 |
|---|---|---|---|
| 0–50 ms | 0,167 (−15,6 dB) | 0,150 (−16,5 dB) | 0,183 (−14,8 dB) |
| 50–100 ms | 0,513 (−5,8 dB) | 0,502 (−6,0 dB) | 0,590 (−4,6 dB) |
| 100–170 ms | 0,739 (−2,6 dB) | 0,780 (−2,2 dB) | 0,836 (−1,6 dB) |
| 170–250 ms | 0,718 (−2,9 dB) | 0,787 (−2,1 dB) | 0,887 (−1,0 dB) |
| 250–400 ms | 0,709 (−3,0 dB) | 0,710 (−3,0 dB) | 0,716 (−2,9 dB) |
| 400 ms trở đi | **0,7067–0,7070 (−3,01 dB, ổn định)** | 0,7070 | 0,7070 |

- **Không có mức dư +3,01 dB ổn định nào:** mức cao nhất trên mức khóa
  chỉ +0,39 dB (wav lần 1, bin 100–170 ms), +0,93 dB (wav lần 2,
  bin 170–250 ms), +1,97 dB (mp3, bin 170–250 ms) — và chỉ trong 1 bin mỗi lần.
- **Khóa mono xong trong ct ~170–400 ms** (wav lần 1: xong từ bin 170–250 ms;
  lần 2 + mp3: xong từ bin 250–400 ms — jitter do rAF headless chỉ ~33–35 fps
  nên 10 frame probe ≈ 250–300 ms; ở 60 fps sẽ là ~170 ms như mô hình 213).
- **Giải thích (cơ chế, đã kiểm bằng số):** 10 frame probe trùng với đoạn
  ramp khởi động — (a) decode priming: tiếng đầu tiên tới analyser ở
  wall ~25–104 ms sau play, ct chỉ 0,011–0,032 s; (b) gain slew:
  gainL/R xuất phát 1,0 rồi setTargetAtTime về 0,7071 (TC 30 ms) ngay từ
  frame update đầu, tức đã slew xong ~93% trước khi tiếng tới analyser;
  (c) cửa sổ analyser 2048 mẫu (~43 ms) làm mờ thêm. Kết quả: người nghe
  nhận được một đoạn fade-in, không phải cú vọt +3 dB.
- **Đính chính giới hạn 213:** mức +3,01 dB chỉ tồn tại trong logic probe
  (10 frame trước khi khóa), không phải mức nghe được khi phát thật.
  Stereo đúng ngay từ đầu: tỉ lệ prev/in stereo 1,0001–1,0009 từ ct 400 ms
  (bin đầu cũng chỉ là ramp khởi động 0,17→0,98, cùng cơ chế).
- Chốt cho P2-215: KHÔNG cần sửa probe hay thêm fade-in — hành vi phát thật
  đã tự triệt transient; chỉ ghi đính chính này vào LIMITS/GAP.

### 3.4. Render đối chiếu (render.js thật, đo bằng measure213.py)

- r214-* (stereo tone + mono maianh): 11/11 OK. Stereo: p−1 L −27,11/R câm;
  p−0,5 −27,82/−35,48 (LR −7,66); p0 −27,11/−27,13; p+0,5 −35,48/−27,78;
  p+1 R −27,12. Mono maianh: m0 −22,13/−22,13; m−0,5 −22,83/−30,46;
  m+1 R −22,14. vid inherit −0,5: −33,84/−41,56 (LR −7,72; mức −6,02 dB
  so với S0 do volume 0,5 — khớp kỳ vọng).
- r214t-* (mono tone, render.js thật): 5/5 OK — khớp lý thuyết trong
  0,03 dB (pan 0: −24,11 = −21,07 −3,01 −0,03 AAC).
- Khớp P1-213 trong ≤ 0,04 dB mọi case chung (pan213-results.json) —
  render không đổi từ đợt 213 (render.js md5 `2664d822`).

### 3.5. UI hồi quy (pan214.mjs, Chromium thật, vite preview 5193) — PASS 5/5

1. Bundle đã build: 0 lần `createStereoPanner` (index md5 `52d5ac7c`).
2. MixerPanel hiện (không chọn clip).
3. UI kéo Pan track Video 1 = 0,5 trong store (hook=0,5).
4. Nhãn hàng pan đổi R50 (store → UI).
5. UI kéo Pan track về 0 (trả lại trạng thái, hook=0).

## §4. Bài học phương pháp — đo lần 1 sai, đã đo lại (ghi trung thực)

- **F-214-P2-2 — voice thật không dừng không đo được parity dB tuyệt đối:**
  đo lần 1 dùng `maianh.wav` (voice thật) so slice-wall-clock với whole-file
  input cho Δprev−lý thuyết lung tung (+4,74 / −1,16 / +2,31 / +2,15 dB
  mono-wav; tương tự mp3) và transient tỉ lệ 709× ở bin đầu. Nguyên nhân:
  voice nhảy −93 dB (0–50 ms, gần như im) → −14,8 dB (150–200 ms) →
  −44,7 dB (650 ms) trong 1 s đầu; căn lát bằng wall-clock lệch ~100–200 ms
  (decode priming) là đủ phá mọi so sánh dB. **Kết luận lần 1 về mono bị
  HỦY, không dùng làm kết quả** — chỉ giữ làm bằng chứng phương pháp
  (pan214-results.json + analyze214.py/analyze214b.py). Đo lại bằng tone
  mono DỪNG + vị trí media `ct` chính xác → kết quả §3.1/§3.3 (sạch).
- **F-214-P2-3 — `<video loop=true>` gây seek-gap:** đo lần 1 vid-mp4 hold
  +0,5 lệch −1,72 dB so với render/lý thuyết trong khi 4 pan còn lại khớp
  ≤ 0,03 dB; mẫu thô cho thấy mức rơi từ wall ~4,59 s (loop-seek của video
  4,0 s sau độ trễ khởi động) rồi hồi. Đo lại single-playthrough
  (loop=false, hold 0,8 s) → khớp ≤ 0,056 dB. Quy tắc: đo bằng media thật
  có loop thì tránh vùng loop-seek, hoặc dùng single-playthrough.
- Cả hai bài học không ảnh hưởng kết luận cuối (đã đo lại sạch).

## §5. Baseline + test (không đổi code nên chỉ hồi quy)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (node
  --experimental-strip-types, từ gốc repo).
- `tsc --noEmit` (apps/web): **0 lỗi.**
- Baseline không đổi: guard 11,5 (enhancePreview.ts:741); tally 42;
  `enhancePreview.ts` md5 `4ded9f4a531745671f6c1329237ac2ff`.
- Code đo (md5 khớp đợt 213 từng file): `audioEngine.ts`
  `62a92638ba95ea19d75da66f7f852768`; `audio.ts`
  `1c106129faf5f60e3ab044e140c2860a`; `audio.js`
  `c28b49e5f4cdeaf703673cd603ed5721`; `audioEngine212P2.test.ts`
  `1ed5eb38bd76fd346b3de201b46795ab`; `preview.tsx` `4ee77197` (T4-214
  xác nhận không đổi từ đợt 212); `render.js` `2664d822`;
  `audiomix.js` `77141c00`.
- `git status` không chạy được trong VM này (fatal: not a git repository)
  — không dùng làm bằng chứng; bằng chứng "không sửa code" là md5 các
  file trên khớp đợt 213 + mọi lần ghi của tôi đều ở hidden_files/round214-p2.

## §6. Giới hạn / nợ sang P2-215

1. Transient mono: đính chính xong (§3.3) — không còn nợ đo; chỉ cần T01b
   ghi đính chính này vào GAP §141 nếu parent chấp nhận.
2. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
   + play + kéo slider track/clip lúc đang phát): chuỗi engine đã đo kín
   (§2) + preview.tsx dùng đúng `effectivePan` (dòng 5590–5608, đã đọc) +
   UI slider đã hồi quy (§3.5) — 3 mắt xích đều đã kiểm, chỉ chưa nối liền
   trong một lần chạy duy nhất. P2-215 có thể làm khi app có clip audio
   mẫu trong project mặc định.
3. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
4. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
   chưa đo lại bằng media thật đợt này (ngoài phạm vi (d2)/(r)).
5. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
   (@playwright/test không được cài — như đợt 213); selector đã xác minh live
   bằng playwright-core thay thế (đợt 213; đợt này chỉ hồi quy UI tối thiểu).

## §7. W1 + giới hạn tự kiểm

- **W1: 0 vi phạm.** Kiểm CẢ HAI đường marker
  (`repo-1/W1-ACTIVE` + `hidden_files/round214-t4/W1-ACTIVE`) ngay trước
  MỖI lần ghi file/chạy nặng, theo quy tắc đứng (p)-204 + windows.md T4-214.
- Các lần kiểm (giờ Z, đều sạch): 11:39:44 (tạo thư mục + encode mp3),
  11:40:25 (ghi pan214.mjs), 11:40:31 (ghi render214.mjs), 11:41 (chạy
  render214), 11:41:35 (chạy pan214), 11:43 (ghi analyze214.py),
  11:44:00 (giải mã wav + xem mẫu vid), 11:45:29 (tạo mono tone),
  11:45:37 (ghi pan214b.mjs), 11:46:43 (chạy pan214b), 11:47:17 (render
  mono tone), 11:48:10 (đọc windows.md + kiểm test runner),
  11:48:18 (chạy unit + tsc), 11:48:59 (md5 code), 11:49:06 + 11:49:17
  (soát convention paths), trước khi ghi LIMITS này.
- T4-214 windows.md (đọc 11:48Z): poller CHƯA CHẠY, **CHƯA CÓ CỬA NÀO MỞ**
  trong suốt thời gian tôi làm việc (11:39–11:52Z); marker cũ đợt 213 đã
  chết theo reboot #150; không còn marker stale.
- Chạy nặng trong đợt: render.js 16 lượt (~53 s + ~23 s), vite preview
  2 phiên (5193) + media server (5194) + Chromium headless 2 phiên
  (~87 s + ~47 s) — tất cả ngoài cửa W1 (không có cửa nào mở).
- Không suýt vi phạm lần nào (khác đợt 213: lần ghi audio.js cách W1b 8 s).

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file** (chỉ đo, không sửa — balance pan giữ nguyên
  theo (d2)-213).
- File repo thêm: `docs/PHASE9_ROUND214_P2_LIMITS.md` (file này).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round214-p2-mixer-preview.txt`
  (NUL-delimited, **1 entry**: `docs/PHASE9_ROUND214_P2_LIMITS.md` —
  theo tiền lệ T7/T56 đợt 213 cho luồng chỉ viết LIMITS).
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round214-p2/`
  (`pan214.mjs`, `pan214b.mjs`, `render214.mjs`, `analyze214.py`,
  `analyze214b.py`, `analyze214c.py`, `pan214-results.json`,
  `pan214b-results.json`, `render214-results.json`,
  `analyze214-results.json`, `analyze214b-results.json`,
  `r214-*.spec.json`, `r214t-*.spec.json`, `media/` (mono-tone wav/mp3,
  tone mp3, wav đã giải mã, black.mp4), `out/` (mp4/wav render)).
- Media dùng lại (read-only, không copy vào repo): P1-213
  `tone-stereo.wav`, `maianh.wav`, `vid-audio.mp4`, `black.mp4`.
- `.done`: `docs/PHASE9_ROUND214_P2_LIMITS.md.done` cạnh LIMITS — viết SAU
  KHI LIMITS đóng băng (bài học P4-213 .done STALE 86 s).
