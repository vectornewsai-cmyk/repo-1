# PHASE 9 — ROUND 241 — P2 POST-FIX LIMITS
## Đo lại toàn bộ baseline audio SAU khi fix R-240-1/R-240-2

**Ngày đo:** 06/12/2026 (01:11–01:21Z). **Luồng:** P2-241 (tone/vid parity + volkey + đồng hồ media).
**Chứng từ gốc:** `PHASE9_ROUND241_P2_LIMITS.md` (74.972 B / `fe90be28`, đã nộp 01:07Z — KHÔNG sửa).
**Lệ đứng:** (m) §14.2-240 — fix R-240-1/R-240-2 làm ở đợt riêng 241 + "đo lại toàn bộ baseline
audio (ducking, volkey, audiomix)". (k) §14.2-240 — volkey case B ĐẠT dưới cùng giới hạn đứng
≤0,30 dB ngoài cửa sổ đầu; case A và case B KHÁC NHAU, không gộp số.

## VERDICT — FIX ĐÃ LÀM VIỆC (post-fix, render.js fac778ec)

- **R-240-2 (amix normalize) — ĐÃ FIX, ĐÃ XÁC MINH.** Mức render đa-lá tăng đúng +6,02 dB
  (từ /2 về đúng tổng thật): flat240 W1 −25,784 → −19,761; duck M0 −33,118 → −27,092
  (= đúng mức input nhạc −27,095 dBFS); M1-off −30,103 → −24,079 (= đúng tổng thật
  nhạc+voice −24,08 dBFS). Render byte-identical cho mọi spec 1-lá.
- **Parity preview↔render đa-lá (CĂN CHỈNH) — ĐẠT, max |Δ| = 0,0138 dB** (≤0,1 dB).
  Pre-fix lỗi căn chỉnh là −6,04/−6,02/−0,00 dB (xem §4 — con số 4,72 dB của P1-240
  là sai lệch cửa sổ, không phải lỗi render).
- **R-240-1 (atrim shift) — ĐÃ FIX; KHÔNG ảnh hưởng timing flat240.** 1-clip repro post-fix:
  audio [1,0; 6,5) đúng mp4 time (start_time 0,978 s). Trong render đa-lá, `amix` đã đệm
  silence từ t=0 nên atrim là no-op — bằng chứng: first/last sample + first packet pts
  giống hệt pre/post fix.
- **Ducking — attenuation GIỮ NGUYÊN:** ΔM1 = −1,2185/−1,2381 dB (pre-fix −1,2249/−1,2272 dB).
- **Volkey case A — ĐẠT, max 0,192 dB** (pre-fix 0,297/0,101 dB) — trong khoảng pre-fix.
- **Volkey case B — ĐẠT, max 0,0622 dB** (pre-fix 0,0512/0,0642 dB) — trong khoảng pre-fix.
- **Audiomix 6-spec + rvk + kfvol renders — byte-identical với pre-fix** (fix không đổi
  đường 1-lá).

## §1. Provenance — fix được đo LÀ fix nào

- **render.js:** `fac778ec5806f667280953e119c1607a`, ổn định từ 00:54:55Z (kiểm trước/sau mỗi
  lần chạy post-fix — không đổi suốt 01:11–01:21Z). Fix kiểm trực tiếp trên đĩa:
  - `:normalize=0` ở cả 3 lệnh `amix` (dòng 1431, 1463, 1476) — sửa R-240-2.
  - `atrim=0:` đếm = 0; `aselect='gte(t,0)*lte(t,${D})'` ở 4 vị trí (1432, 1460, 1464,
    1477) — sửa R-240-1 (bản fix thật dùng `gte(t,0)*lte(t,D)`, chặt hơn đề xuất
    `lte(t,D)` của P1-240). `atrim=start=...:end=...` ở dòng 1317 còn lại — đó là
    trim clip theo clip (hợp lệ, khác use-case).
  - `audiomix.js` không đổi (77141c00).
- **Pre-fix baseline:** render.js `2e5b46b2` (đợt 240, P1-240) — mọi số pre-fix dưới đây
  lấy từ kết quả P1-240 trên đĩa, KHÔNG đo lại.
- **Web (preview):** P1-241 vẫn đang sửa file web trong lúc đo (nestedPreview.ts
  851511a6, sửa lần cuối 01:09:17Z; preview.tsx không đổi từ 00:35:53Z). Dist lúc chạy
  preview/volkey post-fix: `index-B_3AVWYo.js` (f6a6b509, build 01:17:10Z) — KHÁC dist
  của P2-241 (`index-ybuJUXAO.js`, md5 53f34cc5). Audio engine `audioEngine.ts` không
  đổi (fb510482) nên số preview so sánh được; bundle được ghi rõ trong mỗi JSON.
- **Workdir postfix:** `goals/capcut-clone-video-editor/hidden_files/round241-p2-postfix/`
  (scripts render241pf-*, measure241pf.mjs, volkey241pf.mjs, kfvol241pf-xcheck.mjs,
  preview241pf.mjs + media + out/ + JSON kết quả).

## §2. Phương pháp — LỆCH GIẢI MÃ 0,978 s (phát hiện quan trọng nhất đợt này)

**ffprobe trên CẢ mp4 pre-fix và post-fix:** audio `start_time = 0.978000`, first audio
packet pts = 0.978000. Khi ffmpeg giải mã mp4→wav, offset này bị bỏ: wav dài 7,04 s
(337.920 sample) thay vì 8 s. **Thời gian trong wav = thời gian mp4/preview − 0,978 s.**

P1-240 so sánh cửa sổ preview (timeline/mp4 time) với cửa sổ render (wav time) MÀ KHÔNG
hiệu chỉnh — hai cửa sổ lệch nhau ~1 s. Con số "4,72 dB" của P1-240 (§3.3 LIMITS-240-P1)
là **sai lệch cửa sổ trộn với lỗi /2 thật**, không phải lỗi render thuần.

**Cách đo đúng (dùng trong file này):** với cửa sổ timeline [t0,t1), lấy RMS render từ wav
ở [t0−0,978, t1−0,978). Mọi bảng "CĂN CHỈNH" dưới đây dùng cách này. Các số "không căn
chỉnh" (wav time) chỉ ghi để đối chiếu với P1-240, KHÔNG dùng làm verdict.

**Mức input (đo thật, full-file RMS, postfix media):**

| file | L / R (dBFS) |
|---|---|
| tone-stereo.wav (nhạc, ducking) | −27,095 / −27,095 |
| tone880.wav (voice, ducking) | −27,094 / −27,095 |
| toneA-6s.wav (880 Hz) | −21,074 / −21,074 |
| toneB-2s.wav (1320 Hz) | −24,084 / −24,084 |
| tone-stereo-8s.wav | −27,093 / −27,093 |

Kiểm tra số học: tổng thật toneA+toneB = −19,31 dBFS; nhạc+voice = −24,08 dBFS.
## §3. Kết quả post-fix (render.js fac778ec)

### §3.1. flat240 / nested240 — 2 lá (toneA [1,0;6,5) in 0,5 + toneB [2,5;4,5) in 0)

Render 01:12:03–01:12:15Z (`render241pf-mix.mjs`). flat240.wav md5 `9247185e` (pre-fix
`95f06217` — ĐÃ ĐỔI); nested240.wav md5 giống hệt flat240.wav post-fix. PSNR inf cả 2 cặp.
Frame đúng (t=0,5 đen, t=2 R253, t=4 B254, t=6,2 B254, t=7,5 đen).

**RMS render, cửa sổ wav-time (KHÔNG căn chỉnh — đối chiếu P1-240):**

| cửa sổ | pre-fix L/R | post-fix L/R | thay đổi L |
|---|---|---|---|
| W1 [1,2;2,3) | −25,784/−25,793 | −19,761/−19,764 | **+6,023 dB** |
| W2 [2,7;4,3) | −22,733/−22,758 | −20,078/−20,089 | +2,655 dB |
| W3 [4,7;6,3) | −23,973/−23,975 | −23,990/−23,981 | −0,017 dB |

(W2 thay đổi chỉ +2,66 dB vì cửa sổ wav-time lệch: nó chứa cả toneA đơn (W1-miền) và
tổng toneA+toneB — xem bảng căn chỉnh dưới đây mới là số thật.)

**RMS render CĂN CHỈNH (wav [t0−0,978, t1−0,978)) vs preview:**

| cửa sổ | preview L/R (post-fix, = pre-fix) | render CĂN CHỈNH pre-fix L/R | render CĂN CHỈNH post-fix L/R | Δ pre-fix | Δ post-fix |
|---|---|---|---|---|---|
| W1 [1,2;2,3) | −21,074/−21,074 | −27,118/−27,147 | −21,080/−21,064 | −6,044/−6,073 | **+0,0065/−0,0102** |
| W2 [2,7;4,3) | −19,315/−19,310 | −25,344/−25,338 | −19,324/−19,321 | −6,018/−6,015 | **+0,0086/+0,0115** |
| W3 [4,7;6,3) | −21,074/−21,074 | −21,079/−21,075 | −21,088/−21,084 | −0,004/0,000 | **+0,0138/+0,0096** |

Preview post-fix = preview pre-fix từng số (W1 −21,074; W2 −19,315/−19,310; W3 −21,074) —
phía preview không đổi. Render post-fix căn chỉnh = tổng thật: W1 = toneA đơn −21,07;
W2 = toneA+toneB −19,31; W3 = toneA đơn −21,07. **Max |Δ| post-fix = 0,0138 dB — ĐẠT.**
Pre-fix lỗi căn chỉnh là −6,04/−6,02/−0,00 dB = đúng lỗi /2 của R-240-2, KHÔNG có
thành phần timing nào (W3 pre-fix đã đúng 0,00 dB).

**flat↔nested:** dL/dR = 0,0000 ở cả 3 cửa sổ, cả pre- và post-fix; PSNR inf.
**S1/S2 (1 lá tại 0):** S1 −21,092/−21,081; S2 −21,071/−21,077 — giống hệt pre-fix (đúng
kỳ vọng: 1 lá tại 0 không bị ảnh hưởng bởi cả 2 bug).

### §3.2. Repro tối thiểu R-240-1 — 1 clip toneA [1,0;6,5) trong 0,5 s

Render 01:15:53–01:15:59Z (`render241pf-1clip.mjs`). Post-fix: first audio packet pts
**0.978000** (giống pre-fix — start_time là của mp4 mux, không phải của atrim);
wav grid audio [0,022; 5,522) = mp4 time [1,0; 6,5) — **TIMING ĐÚNG**. Lưu ý: chỉ nhìn
hình dạng wav grid thì pre/post fix trông tương tự (wav đều bỏ start_time) — bằng chứng
quyết định là start_time 0,978 s + ánh xạ mp4 [1,0; 6,5). Pre-fix, P1-240 chứng minh
atrim làm audio chạy sớm đúng min(start) trên filter chain 1-input (bài test cô lập của
P1-240, không có file render 1-clip pre-fix lưu trên đĩa để đối chiếu trực tiếp);
post-fix, render 1-clip có timing đúng. **R-240-1 đã fix cho trường hợp 1-input.**

### §3.3. Ducking — nhạc + voice, sidechain (render 01:15:50–01:15:53Z)

| cửa sổ | pre-fix on / off L/R | post-fix on / off L/R | Δ pre-fix | Δ post-fix |
|---|---|---|---|---|
| M0 [0,2;0,8) nhạc đơn | −33,118/−33,142 | −27,092/−27,139 | 0,0000/0,0000 | **0,0000/0,0000** |
| M1 [1,5;2,5) nhạc+voice | on −31,328/−31,331; off −30,103/−30,103 | on −25,297/−25,320; off −24,079/−24,082 | −1,2249/−1,2272 | **−1,2185/−1,2381** |

Mức tuyệt đối tăng +6,02–6,03 dB ở mọi ô (R-240-2 đã bỏ). M0 post-fix = −27,092 ≈ mức
input nhạc −27,095 (đúng). M1-off post-fix = −24,079 = đúng tổng thật nhạc+voice −24,08.
**Ducking attenuation giữ nguyên (−1,22 dB)** — fix không làm hỏng sidechain.
Ghi chú: logTail lưu lại (1200 ký tự cuối) không chứa cảnh báo remap voiceTrackId "v"→"N__v"
(vì bị cắt); nhưng ΔM1 = −1,22 dB tự nó chứng minh remap hoạt động (không remap thì
ducking không kích, Δ = 0).

### §3.4. Audiomix 6-spec — render lại 01:16:58–01:17:04Z (sau khi bổ sung vid-audio.mp4)

Tất cả 6 wav **byte-identical với pre-fix** (render.js 2e5b46b2):

| spec | md5 post-fix (= pre-fix) | RMS L/R |
|---|---|---|
| p−1 | 921be1f1 | −27,11 / — |
| p−0,5 | 02f78807 | −27,82 / −35,48 |
| p0 | 450a043c | −27,11 / −27,13 |
| p+0,5 | 42f8927e | −35,48 / −27,78 |
| p+1 | c9943822 | — / −27,12 |
| vid-p−0,5 | d646d1db5 | −33,84 / −41,56 |

(Lần chạy đầu 01:16:32Z chỉ lỗi spec vid — thiếu vid-audio.mp4 trong thư mục media postfix;
đã copy thêm, chạy lại đầy đủ. Các spec tone đã render tốt từ lần đầu.)
**rvk241.wav** post-fix = pre-fix byte-identical (`e332aa90`). **kfvol237.wav** post-fix =
pre-fix byte-identical (`ded03b96`) — đường render volkey không đổi.
### §3.5. Volkey case A — preview đo lại post-fix (1 lần, 5.401 frame, 90,04 s)

Chạy 01:17:10–01:19:03Z (`volkey241pf.mjs`), bundle `index-B_3AVWYo.js` (f6a6b509).
Render `rvk241.wav` byte-identical pre-fix (`e332aa90`) nên cột render = số P2-241.

| cửa sổ | preview L/R | render L/R | ΔL / ΔR |
|---|---|---|---|
| [0,1) cửa sổ đầu | −29,533/−29,535 | −28,67/−28,66 | −0,860/−0,872 |
| [1,2) | −33,543/−33,543 | −33,73/−33,60 | +0,192/+0,054 |
| [2,3) | −34,486/−34,487 | −34,30/−34,31 | −0,184/−0,177 |
| [3,4) | −29,096/−29,096 | −28,99/−29,00 | −0,105/−0,098 |
| [4,5) | −28,075/−28,074 | −28,14/−28,13 | +0,068/+0,055 |
| [5,6) | −30,884/−30,883 | −30,97/−30,97 | +0,084/+0,086 |
| [6,7) | −33,101/−33,100 | −33,12/−33,12 | +0,020/+0,021 |
| [7,8) | −33,164/−33,163 | −33,12/−33,12 | −0,040/−0,039 |

**Max |Δ| ngoài cửa sổ đầu = 0,192 dB** ([1,2) L) — **ĐẠT** (≤0,30 dB). Pre-fix P2-241:
run 2 = 0,297 dB, run 3 = 0,101 dB, run 1 = 0,140 dB (nowatch). Post-fix 0,192 dB nằm
trong khoảng pre-fix — fix không thay đổi case A (đúng kỳ vọng: 1 clip tại 0).
3/14 ô ngoài cửa sổ đầu vượt 0,12 dB (tham chiếu vid) — cùng mức với pre-fix.

### §3.6. Volkey case B (kfvol237 của P1) — preview đo lại post-fix (1 lần)

Chạy 01:19:03–01:19:32Z (`kfvol241pf-xcheck.mjs`), bundle `index-B_3AVWYo.js` (f6a6b509).
Render `kfvol237.wav` byte-identical pre-fix (`ded03b96`). Clock kfvol: 476 sample,
endCt 7,95, 7.927 ms (~1,00×).

| cửa sổ | render L/R | preview L/R | ΔL / ΔR | P1-postfix ΔL/ΔR | P1-confirm ΔL/ΔR |
|---|---|---|---|---|---|
| W1 [0,2;0,8) | −23,597/−23,569 | −23,632/−23,631 | −0,0349/−0,0622 | −0,0711/−0,0983 | +0,0252/−0,0016 |
| W2 [1,7;2,3) | −35,636/−35,622 | −35,611/−35,611 | +0,0247/+0,0108 | +0,0240/+0,0089 | +0,0250/+0,0111 |
| W3 [3,2;3,8) | −23,573/−23,573 | −23,571/−23,572 | +0,0011/+0,0016 | +0,0005/+0,0015 | +0,0001/+0,0036 |
| W4 [4,7;5,3) | −29,597/−29,595 | −29,592/−29,592 | +0,0054/+0,0036 | +0,0056/+0,0045 | +0,0057/+0,0043 |
| W5 [6,2;7,8) | −23,576/−23,573 | −23,571/−23,571 | +0,0049/+0,0022 | +0,0046/+0,0026 | +0,0040/+0,0027 |

**Max |Δ| = 0,0622 dB** (W1 R) — **ĐẠT** (≤0,30 dB, quyết (k) §14.2-240). Pre-fix P2-241:
run 1 = 0,0512 dB, run 2 = 0,0642 dB — post-fix nằm trong khoảng. W2–W5 khớp P1 trong
0,003 dB. (Theo tiêu chí riêng ≤0,049 dB của P1 thì W1 R vẫn vượt — ghi nhận, không
verdict theo tiêu chí đó; quyết (k) dùng ≤0,30 dB.)
Ramp chẩn đoán R1 [1,15;1,35): Δ +0,3934/+0,1994 (pre-fix +0,441/+0,244 và +0,434/+0,238)
— cùng mức, không phải verdict.
### §3.7. Parity preview↔render đa-lá — đo lại post-fix (`preview241pf.mjs`)

Chạy 01:20:17–01:20:42Z, bundle `index-B_3AVWYo.js` (f6a6b509), nestedPreview.ts 851511a6
(ổn định từ 01:09:17Z). Warm-up 327 frame (bỏ), nested-audio 326 frame, 5,42 s, endT 6,42,
released=true. Flatten trả về đúng 2 lá như đợt 240 (toneA [1,0;6,5) in 0,5 +
toneB [2,5;4,5) in 0, trackId `__nested-audio`).

| cửa sổ | preview L/R | render CĂN CHỈNH L/R | ΔL / ΔR | Δ KHÔNG căn chỉnh (đối chiếu) |
|---|---|---|---|---|
| W1 [1,2;2,3) | −21,074/−21,074 | −21,080/−21,064 | +0,0065/−0,0102 | −1,3122/−1,3095 |
| W2 [2,7;4,3) | −19,315/−19,310 | −19,324/−19,321 | +0,0086/+0,0115 | +0,7622/+0,7793 |
| W3 [4,7;6,3) | −21,074/−21,074 | −21,088/−21,084 | +0,0138/+0,0096 | +2,9164/+2,9069 |

**PASS — max |Δ| CĂN CHỈNH = 0,0138 dB (≤0,1 dB).** Cột "không căn chỉnh" cho thấy đúng
cơ chế sai số của P1-240: cùng một phép so sánh lệch cửa sổ cho max 2,92 dB post-fix
(4,72 dB pre-fix) trong khi số căn chỉnh là 0,01 dB.

## §4. Đính chính hồ sơ đợt 240 (P1-240 §3.3) — gửi T10-241 / parent

1. **Con số 4,72 dB KHÔNG phải lỗi render thuần.** Nó là sai lệch cửa sổ (~1 s) trộn với
   lỗi /2 thật. Lỗi render thật pre-fix, căn chỉnh đúng: W1 −6,044/−6,073 dB,
   W2 −6,018/−6,015 dB, W3 −0,004/0,000 dB — tức **chỉ R-240-2**, đúng −6,02 dB ở
   mọi cửa sổ có ≥2 input mở. W3 (chỉ toneA đơn) pre-fix đã đúng 0,00 dB.
2. **R-240-1 KHÔNG ảnh hưởng timing flat240.** First/last non-silent sample wav-time
   giống hệt pre/post fix (đầu ~0,014–0,022 s, cuối 5,521 s); first packet pts giống
   hệt 0,978000. Lý do: trong render đa-lá, `amix` đệm silence từ t=0 nên `atrim`
   là no-op. R-240-1 chỉ có tác dụng trong filter chain 1-input (bài test cô lập
   của P1-240 + repro §3.2). Việc thay bằng `aselect` vẫn đúng và vô hại.
3. **R-240-2 ĐÃ XÁC NHẬN LÀ THẬT VÀ ĐÃ FIX.** Mức render đa-lá tăng đúng +6,02 dB;
   ducking M0/M1-off về đúng tổng thật; parity căn chỉnh 0,01 dB.
4. **Quy tắc đo đứng (đề xuất):** mọi so sánh preview↔render dùng wav giải mã từ mp4
   PHẢI trừ start_time audio (ffprobe) khỏi cửa sổ render — nếu không, sai lệch ~1 s
   sẽ quay lại ở mọi đợt sau.
## §5. Baseline / điều kiện đo

- **render.js** fac778ec (ổn định 00:54:55Z → hết đợt đo); **audiomix.js** 77141c00
  (không đổi); **audioEngine.ts** fb510482 (không đổi).
- **Dist preview:** `index-B_3AVWYo.js` (f6a6b509) cho mọi lần chạy preview post-fix
  (volkey A, volkey B, parity) — P1 rebuild lúc 01:17:10Z. Dist của P2-241 là
  `index-ybuJUXAO.js` (53f34cc5); số preview post-fix so sánh được vì audio engine
  không đổi, nhưng bundle được ghi rõ để đối chiếu.
- **Web files lúc đo:** nestedPreview.ts 851511a6 (sửa lần cuối 01:09:17Z, ổn định
  trong suốt các lần chạy preview); preview.tsx 4ee77197→db710dee từ 00:35:53Z.
  P1-241 vẫn đang làm việc (nested phase 2) — xem §6.
- **Boot:** #193 (btime 1796513794), không reboot trong lúc đo post-fix.
- **JSON kết quả (postfix workdir):** `measure241pf-ab-results.json`,
  `render241pf-duck-results.json`, `render241pf-1clip-results.json`,
  `render241pf-results.json` (6-spec), `render241pf-vk-results.json`,
  `render241pf-kfvol-results.json`, `volkey241pf-preview.json`,
  `volkey241pf-analyze.txt`, `kfvol241pf-xcheck-results.json`,
  `kfvol241pf-xcheck-analyze.txt`, `preview241pf-results.json`.
  Log chạy: `/tmp/render241pf-*-run.log`, `/tmp/volkey241pf-run.log`,
  `/tmp/kfvol241pf-run.log`, `/tmp/preview241pf-run.log`.

## §6. Giới hạn / nợ

- **Volkey A post-fix chỉ 1 lần** (0,192 dB) thay vì 2 lần như P2-241 — trong khoảng
  pre-fix (0,101–0,297 dB) nên đủ kết luận "không đổi"; nếu parent muốn 2 lần thì
  đo thêm ở đợt sau.
- **P1-241 vẫn đang sửa web** (nestedPreview.ts sửa lần cuối 01:09:17Z; nested phase 2
  chưa xong). Parity §3.7 đo trên code tại thời điểm đó (md5 851511a6) — P1 sửa tiếp
  sau 01:20Z thì cần đo lại.
- **Không có file render 1-clip pre-fix** lưu trên đĩa — đối chiếu R-240-1 pre-fix dựa
  vào bài test cô lập của P1-240, không phải file render.
- **logTail ducking bị cắt** (1200 ký tự cuối) nên cảnh báo remap không nằm trong file
  lưu — ΔM1 −1,22 dB là bằng chứng remap hoạt động (xem §3.3).
- **F-241-P2-1 (watcher mất +x, LIMITS-241-P2 §6):** mọi lần chạy post-fix đều có
  watcher (run-heavy241.sh) — 0 flag. File run-1 nowatch của P2-241 chỉ dùng đối
  chiếu, không dùng ở đây.
- **(A) §14.2-240:** slot DECODE của P3-241 đã gỡ 00:26:51Z; các lần chạy post-fix
  (01:11–01:21Z) chạy sau khi cửa gỡ, không trong slot — không vi phạm.

## §7. Gate log (post-fix)

- 1 cửa DECODE (P3-241 smoke+driver, 23:47:42–00:26:51Z) — 0 lần chạy/ghi nặng
  trong cửa. 0 W1 quan sát được trong suốt đợt đo. Watcher log
  `/tmp/round241-p2/` trống. P2: 0 vi phạm W1, 0 vi phạm DECODE.
- Gate check trước mỗi lần chạy nặng và mỗi lần ghi file (xem log trong
  `/tmp/*-run.log`): sạch ở mọi điểm kiểm tra (3 W1 + 4 DECODE vang — marker cũ,
  không phải cửa đang mở).

## §8. File nộp (postfix — stage riêng, parent/T10 quyết tính vào đợt 241 hay 242)

- `docs/PHASE9_ROUND241_P2_POSTFIX_LIMITS.md` + `.done` (0 B)
- Paths: `phase9-round241-p2-postfix.txt` (NUL-delimited, 2 entry, đường dẫn tương đối
  từ repo-1, không header, không binary):
  - `docs/PHASE9_ROUND241_P2_POSTFIX_LIMITS.md`
  - `docs/PHASE9_ROUND241_P2_POSTFIX_LIMITS.md.done`

— Hết —
