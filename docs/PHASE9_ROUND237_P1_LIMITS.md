# PHASE9 ROUND 237 — P1 LIMITS (Editing Core — Audio Mixer)

Đợt 237 = đợt thứ 47 theo hướng mới (lệnh user 25/11). Cron run
`8bdc2bf4-4576-4476-899f-70087e82053e`, mở 18:35 +07 05/12/2026, boot #188.
Hạn cứng 14:35:51Z; cờ nộp trước ~14:00Z. Nền: agg-236 = 93.820 B /
`414df610` (parent ĐÓNG LẠI, 17 bullet (a)–(q)). P1-236: sidechain EQ ĐẠT
3/3 (`ducking.sidechainHpHz`); [ddk] 0/10; không số E mới.

## §0. Tóm tắt verdict P1-237

| # | Hạng mục brief | Kết quả |
|---|---|---|
| 1 | Sửa F-236-P1-1 artefact `stepOf` | **ĐẠT** — fix mở rộng 0/10 cả 2 script (§1) |
| 2 | Meter mixer khớp mức render thật (≥3 case) | **ĐẠT** — max \|Δ\| 0,232 dB ≤ 0,5 dB (§4) |
| 3 | Volume keyframe parity preview↔render | **ĐẠT có điều kiện** — bug clamp thật đã tìm + sửa; xem §2 |
| 4 | Nested clips phase 1 (nếu (2)+(3) xong sớm) | **KHÔNG LÀM** — (2)+(3) chiếm hết đợt (§5) |
| 5 | Không gán số E mới | **GIỮ** — không phải họ thí nghiệm đầy đủ |

**Verdict P1: CHẤP NHẬN CÓ ĐIỀU KIỆN.** (3) cần đọc kỹ §2: pre-fix parity
KHÔNG ĐẠT 3,55 dB (bug clamp đã chứng minh); post-fix max 0,0983 dB —
chỉ cửa sổ đầu W1 vượt 0,049 dB; chạy xác nhận (gain đặt trước play)
W1 về 0,0252 dB → **max 0,0252 dB trên cả 5 cửa sổ, ĐẠT**. W1 là
artefact khởi động (gain slew từ 1,0 — chứng minh bằng frame data §2.4),
cùng họ với tiền lệ (k)-229 (cửa sổ đầu loại khỏi max verdict). Parent
quyết có áp (k)-229 cho W1 hay giữ verdict theo tiêu chí ghi trước.

## §1. Sửa F-236-P1-1 — artefact đo `stepOf` (ĐẠT)

Artefact đợt 236: khi giọng vắng, `flat880 < −100 dB` (880 Hz chỉ còn
noise floor) nhưng `d880` vẫn tính vào quyết định `stepped` → đếm sai.

**Fix** (cả `scratch/ddk237.mjs` + `scratch/ddk237-v2s.mjs`): khi
`flat880 < −100 dB`, `d880` bị bỏ qua (đặt 0) cho quyết định `stepped`;
giá trị thô giữ lại `d880raw` + cờ `d880Ignored` làm bằng chứng. Log ghi
cả raw + flat880 khi bỏ qua. Thêm self-test `--test-stepof` (6 case:
artefact-236, giọng thật, d440 step + d880 bị bỏ, biên −99,9/−100,1,
sạch): **PASS 6/6 cả 2 script**. Thêm kiểm gate ở đầu script trước khi
`graphOf()` ghi spec (lỗ hổng tiềm ẩn: graphOf ghi trước mọi kiểm gate —
chính là nguyên nhân F-237-P1-1, §7).

**Chạy lại chứng minh (full run, exit 0):**

| Script | A0 (control) | A | B | F step | V | Verdict |
|---|---|---|---|---|---|---|
| ddk237-v2s (12:33–12:35Z) | 0/10 | 0/10 | 0/10 | 0/10 | 0/10 | FIX MỞ RỘNG ĐẠT |
| ddk237 4 s giọng (12:40:59–12:43:03Z) | 5/10 | 0/10 | 0/10 | 0/10 | 0/10 | FIX MỞ RỘNG ĐẠT |

- v2s: artefact tái hiện rồi bị bỏ qua đúng thiết kế:
  `d880=0.00 (raw 1.37, flat880 -141.4 dB — BỎ QUA)`.
- ddk237: control A0 **5/10 tái hiện mạnh bug 234** (cut_min 3,7546 s);
  F-step `d880Ignored` toàn False — fix KHÔNG triệt tiêu stepOf khi
  giọng có thật. Chạy nửa chừng trước đó (A0 2/6, A 0/6, F 0/5) bị W1
  abort giữa chừng; số liệu nhất quán, full run thay thế.
- Caveat đứng: v2s A0 cũng 0/10 nên nhân quả vs 2/10 của 234 không phân
  biệt được trong v2s; ddk237 (giọng 4 s) A0 5/10 bù lại phần đó.
- Kết quả: `ddk237-results.json` (35.450 B), `ddk237-v2s-results.json`
  (35.069 B) trong `hidden_files/round237-p1/`.

## §2. Volume keyframe parity preview↔render (ĐẠT có điều kiện)

### §2.1 Bug tìm được bằng đọc code (trước khi đo)

`apps/web/src/lib/audioEngine.ts:805`, `update()`:
`const g = clamp(s.gain, 0, 1);` — **trái hợp đồng của chính nó**:
- `ActiveAudioSource.gain` ghi "Gain mục tiêu 0..2" (dòng 231);
- `computeClipGain` kẹp [0, 2] với comment "render cũng không clamp
  trên 1" (dòng 136);
- render `server/render/src/audiomix.js` `buildGainFilter` dùng
  `volume='max(0,EXPR)':eval=frame` (chỉ chặn dưới, không kẹp trên);
- MixerPanel slider volume 0–200% (track.volume tới 2).
→ Track volume > 100% (vd 150%) + keyframe 1,0: preview phát ở 1,0,
render phát ở 1,5 — lệch ≈ −3,52 dB. Không test nào trước đây phủ
gain > 1 trong `update()`.

**Phát hiện phụ khi thiết kế đo:** validator render TỪ CHỐI volume
keyframe v > 1 (`volumeKeyframes.keyframes[4].v phải trong 0..1 (nhận
được: 1.5)`, code `KEYFRAME_V_0_1`, 2 lỗi) — keyframe v bị chặn 0..1 ở
tầng load/validate. Vì vậy gain > 1 chỉ tới được qua **trackVolume**
(clip.volume bị keyframe ghi đè — `audiomix.js`: "volumeKeyframes GHI
ĐÈ volume tĩnh"). Thiết kế đo đổi theo: keyframe v ≤ 1,0 + track
volume 1,5 (hợp lệ 0..2). Đây là kịch bản user thật (kéo slider track
150% + keyframe ở 1,0).

### §2.2 Thiết kế đo (ghi trước khi chạy)

- Render thật qua `renderSpec` (3 spec, xem §2.3): kfvol237 =
  tone-stereo-8s.wav + volumeKeyframes 10 điểm (plateau keyframe
  1,0 / 0,25 / 1,0 / 0,5 / 1,0) × track volume 1,5 → gain hiệu dụng
  **1,5 / 0,375 / 1,5 / 0,75 / 1,5**, D = 8 s, không ducking.
  Keyframe: (0,1,0),(1,1,0),(1,5,0,25),(2,5,0,25),(3,1,0),(4,1,0),
  (4,5,0,5),(5,5,0,5),(6,1,0),(8,1,0), linear.
- Preview: Chromium thật → `window.__vcutAudioEngine` → analyser
  Float32 RMS post-master theo `el.currentTime` (phương pháp P2-236);
  gain mỗi rAF = keyframe nội suy × 1,5 (khớp `computeClipGain` ở
  `preview.tsx`).
- Cửa sổ plateau: W1 [0,2,0,8] g=1,5; W2 [1,7,2,3] g=0,375;
  W3 [3,2,3,8] g=1,5; W4 [4,7,5,3] g=0,75; W5 [6,2,7,8] g=1,5.
  Ramp R1 [1,15,1,35] chỉ chẩn đoán (gain smoothing 30 ms).
- Tiêu chí ghi trước: parity max |Δ| ≤ **0,049 dB** (giới hạn tone
  đứng) trên 5 cửa sổ × 2 kênh; meter |meter − render| ≤ 0,5 dB.
- Tone đầu vào −27,09 dBFS → render kỳ vọng: W1/W3/W5 −23,57;
  W2 −35,61; W4 −29,59 dBFS.

### §2.3 Render tham chiếu (đã verify)

| Spec | D | RMS toàn file | Ghi chú |
|---|---|---|---|
| kfvol237.wav | 8 s | L −25,33 / R −25,34 dBFS | plateau: W1 −23,60/−23,57; W2 −35,64/−35,62; W3 −23,57/−23,57; W4 −29,60/−29,60; W5 −23,58/−23,57 — khớp lý thuyết ±0,03 dB |
| duck237.wav | 4,01 s | −31,32 / −31,34 dBFS | C1 ducking: thr −31, ratio 4, attack 20, release 250, duck 12 |
| voice237.wav | 4,01 s | −27,09 / −27,11 dBFS | tone880 solo, giọng phẳng |

R1 render L −26,865 / R −26,664 dBFS — chênh L/R 0,20 dB là artefact
cửa sổ đo (0,2 s không phải số nguyên chu kỳ của cả 440 Hz lẫn 660 Hz),
không phải lỗi render; R1 chỉ chẩn đoán.

### §2.4 Kết quả parity — 3 lần chạy browser

**PRE-FIX** (dist 236, bundle `index-Be6dw1tm.js` md5
`741a2b93f309a4d6904336a908ededae`, 12:52:05–12:52:52Z):

| Cửa sổ | Render L/R | Preview L/R | ΔL / ΔR (dB) |
|---|---|---|---|
| W1 | −23,597 / −23,569 | −27,119 / −27,120 | **−3,5220 / −3,5509** |
| W2 | −35,636 / −35,622 | −35,612 / −35,611 | +0,0241 / +0,0107 |
| W3 | −23,573 / −23,573 | −27,094 / −27,092 | **−3,5212 / −3,5186** |
| W4 | −29,597 / −29,595 | −29,593 / −29,593 | +0,0049 / +0,0026 |
| W5 | −23,576 / −23,573 | −27,093 / −27,093 | **−3,5172 / −3,5192** |

Max |Δ| = **3,5509 dB → KHÔNG ĐẠT**. Mẫu vi phân đúng chữ ký clamp:
cửa sổ gain > 1 (W1/W3/W5) lệch đúng −3,52 dB = 20·log10(1/1,5);
cửa sổ gain ≤ 1 (W2/W4) khớp ~0,00–0,02 dB. R1 (chẩn đoán):
ΔL −0,4095 / ΔR −0,6047 (dấu âm do clamp chi phối, không phải smoothing).

**POST-FIX** (bundle mới `index-ybuJUXAO.js` md5
`53f34cc505acf1661a8f1cb7fb64d15f`, 12:56:22–12:57:07Z):

| Cửa sổ | Preview L/R | ΔL / ΔR (dB) |
|---|---|---|
| W1 | −23,668 / −23,667 | **−0,0711 / −0,0983** |
| W2 | −35,612 / −35,613 | +0,0240 / +0,0089 |
| W3 | −23,572 / −23,572 | +0,0005 / +0,0015 |
| W4 | −29,592 / −29,591 | +0,0056 / +0,0045 |
| W5 | −23,571 / −23,571 | +0,0046 / +0,0026 |

Max |Δ| = **0,0983 dB → KHÔNG ĐẠT theo tiêu chí ghi trước** — chỉ W1
vượt 0,049 dB; W2–W5 đều ≤ 0,024 dB. R1: ΔL +0,3634 / ΔR +0,1628
(dấu đổi chiều so với pre-fix — đúng như dự đoán khi bỏ clamp;
độ lớn khớp lag smoothing 30 ms trên ramp 0,5 s).

**W1 là artefact khởi động — chứng minh bằng frame data post-fix:**
frame đầu ct=0,001/0,012 RMS 0 (silence); ct=0,083 −45 dB, tăng dần
−40 → −34 → −30,6 → −27,4 → −26,1 → −25,6 → −24,9 → −24,3 →
−23,78 → −23,62 → ổn định −23,57/−23,58 từ ct≈0,33. GainNode khởi
tạo ở 1,0; `update()` đầu tiên chạy trễ sau `play()` nên
`setTargetAtTime(1,5)` slew muộn, cửa sổ [0,2,0,8] bắt trúng đuôi
slew. Từ ct≥0,33 preview khớp render ~0,005 dB (W3/W5 cùng gain 1,5
chứng minh). Chênh L/R 0,027 dB của Δ W1 trùng y hệt chênh L/R của
chính render W1 (−23,597 vs −23,569) — phía render, không phải preview.

**CONFIRM** (gain đặt TRƯỚC `play()` + chờ 150 ms cho TC 30 ms ổn
định; script `kfvol237-confirm.mjs`, 13:04:52–13:05:22Z):

| Cửa sổ | ΔL / ΔR (dB) |
|---|---|
| W1 | **+0,0252 / −0,0016** |
| W2 | +0,0250 / +0,0111 |
| W3 | +0,0001 / +0,0036 |
| W4 | +0,0057 / +0,0042 |
| W5 | +0,0040 / +0,0027 |

Max |Δ| = **0,0252 dB → ĐẠT trên cả 5 cửa sổ × 2 kênh**. Cơ chế W1
được xác nhận: đặt gain trước play thì W1 qua. Frame đầu confirm vẫn
tăng nhanh (−38,9 @ct 0,011 → −23,65 @ct 0,09) — đó là buffer analyser
2048 mẫu (~43 ms) đang đầy, không phải gain; W1 bắt đầu ở 0,2 s nên
không ảnh hưởng.

**Đồng hồ media:** ct/wall 0,997–1,010 mọi case cả 3 lần chạy — khỏe,
không tái hiện chậm F-227-P2-2.

**Hàm ý cho app thật:** trong preview thật, ~0,3 s đầu sau khi bấm
play gain cũng slew từ giá trị cũ (cùng cơ chế `update()` đầu tiên
chạy trễ) — transient khởi động ~0,1 dB ở cửa sổ đầu, không phải lỗi
parity trạng thái ổn định. Tiền lệ đứng (k)-229 loại cửa sổ đầu khỏi
max verdict — parent quyết có áp cho W1 không.

## §3. Fix clamp gain [0,1] → [0,2] + test

**Thay đổi code** — `apps/web/src/lib/audioEngine.ts:805` (`update()`):
`const g = clamp(s.gain, 0, 1);` → `const g = clamp(s.gain, 0, 2);` + comment
ghi rõ căn cứ (hợp đồng `ActiveAudioSource.gain` 0..2; `computeClipGain`
[0,2]; render `max(0,EXPR)` không kẹp trên; slider 0–200%; GainNode Web
Audio nhận > 1 bình thường — float, chỉ clip ở destination khi tổng
vượt 0 dBFS). Một dòng code + comment; không đổi hành vi nào khác.

**Test mới** — `apps/web/src/lib/audioEngine237P1.test.ts` (8 nhóm
assert, mock AudioContext theo mẫu `audioEngine212P2.test.ts`, chạy
bằng `node --experimental-strip-types` từ gốc repo):
- `update()` gain 1,5 → GainNode nhận đúng 1,5; 2,0 → 2,0;
  0,5/1,0 không đổi; 3 → 2, −0,5 → 0 (kẹp đúng trần [0,2]).
- `computeClipGain`: plateau 1,0 × 1,5 = 1,5; 0,25 × 1,5 = 0,375;
  0,5 × 1,5 = 0,75; giữa ramp t=1,25 → 0,9375; muted → 0.
- **PRE-FIX: FAIL 3/8, exit 1** (gain 1,5→[1], 2,0→[1], 3→[1]) —
  bằng chứng bug ở tầng code, trước khi sửa.
- **POST-FIX: PASS 8/8, exit 0.**
- Hồi quy `audioEngine212P2.test.ts`: **22/22 PASS, exit 0**.
- `npx tsc --noEmit`: **exit 0, 0 lỗi**. `npx vite build`: **exit 0,
  built 8,70 s** (bundle mới `index-ybuJUXAO.js`).

## §4. Meter mixer khớp mức render thật (ĐẠT)

MixerMeter (master stereo L/R từ đợt 212) + TrackMeter đã mount trong
preview (`preview.tsx` ~9022, `getAnalyser`/`getAnalyserL`/`getAnalyserR`
từ engine chung, `window.__vcutAudioEngine`). Chưa từng có đợt nào đo
mức meter hiển thị so với render thật — đợt này làm lần đầu, bằng media
thật: phát lại WAV render (gain 1), đọc chữ dBFS mà MixerMeter HIỂN THỊ
(DOM `.mixer-meter-db`; meter ngủ khi `isPlaying=false` nên mỗi 200 ms
dispatch 1 `PointerEvent("pointerdown")` để nó vẽ lại 1 mẫu — mẫu T5).
Tiêu chí ghi trước: |meter − render| ≤ 0,5 dB mỗi kênh mỗi case.

| Case | Cửa sổ | Render L/R | Meter med L/R | ΔL / ΔR (dB) |
|---|---|---|---|---|
| (a) giọng phẳng (voice237.wav) | [0,5,3,5] | −27,090 / −27,100 | −27,1 / −27,1 (n=15) | −0,010 / −0,000 |
| (b) nhạc ducked (duck237.wav) | [0,3,1,8] | −31,326 / −31,332 | −31,1 / −31,1 (n=8) | +0,226 / +0,232 |
| (c) mix đầy đủ (kfvol237.wav) W1 | [0,2,0,8] | −23,597 / −23,569 | −23,6 / −23,6 (n=3) | −0,003 / −0,031 |
| (c) W2 | [1,7,2,3] | −35,636 / −35,622 | −35,9 / −35,9 (n=3) | −0,264 / −0,278 |
| (c) W3 | [3,2,3,8] | −23,573 / −23,573 | −23,6 / −23,6 (n=3) | −0,027 / −0,027 |
| (c) W4 | [4,7,5,3] | −29,597 / −29,595 | −29,7 / −29,7 (n=3) | −0,103 / −0,105 |
| (c) W5 | [6,2,7,8] | −23,576 / −23,573 | −23,6 / −23,6 (n=8) | −0,024 / −0,027 |

**Max |Δ| = 0,278 dB (pre-fix) / 0,232 dB (post-fix) → ĐẠT (≤ 0,5 dB),
cả 3 case.** Meter đọc wav render nên không bị ảnh hưởng bởi fix clamp
— đúng như kỳ vọng. Lưu ý: Δ lớn nhất ở cửa sổ yên (W2 −35,6 dBFS,
case (b) −31,3 dBFS) — lượng tử hóa 0,1 dB của meter (toFixed(1)) +
byte time-domain 8-bit lộ rõ ở mức thấp, vẫn trong dung sai. Cửa sổ
0,6 s của case (c) chỉ có n=3 mẫu meter (lấy mẫu 200 ms) — mỏng nhưng
median ổn định (giá trị lượng tử 0,1 dB). Hook meter xác nhận
`{ticks:0, sleeping:true, stereo:true}` cả 3 lần chạy.

## §5. Nested clips phase 1 — KHÔNG LÀM

Brief cho phép chỉ khi (2)+(3) xong sớm và còn thời gian. (2)+(3) chiếm
hết đợt: 3 lần chạy browser (pre-fix / post-fix / confirm) + phân tích
+ fix + test + build. Không làm nửa vời để lấy số lượng. Còn nợ cho
đợt sau: spec nested clip + render support cơ bản + test (theo GAP §-1).

## §6. Vi phạm tự báo (F-237-P1-N)

- **F-237-P1-1 (DECODE):** ghi lúc 11:50:41Z (`ddk237.mjs` +
  `ddk237-v2s.mjs`, block self-test) và 11:51:05Z
  (`ddk237-c1.spec.json` qua `graphOf`) trong cửa DECODE mở
  11:50:36.738Z (P3 driver-237). Nguyên nhân: kiểm gate 1 lần lúc bắt
  đầu setup rồi ghi dồn dập + chạy node không kiểm lại; `graphOf` ghi
  spec trước mọi kiểm gate. Đã sửa: thêm kiểm gate đầu script cho cả 2
  script ddk. Ghi setup trước đó (mtime 11:50:01) nằm trước cửa — sạch.
- **F-237-P1-2 (W1):** `ddk237-run.log` (shell redirect vào
  hidden_files) nhận ghi lúc 12:36:37Z trong cửa W1 mở 12:36:35.65Z
  (tóm tắt abort + dump JSON); `buf/a-ddk-6.wav` xong 12:36:36, bắt
  ngang lúc W1 mở (render bắt đầu trước, kiểm gate đã qua). Nguyên
  nhân: shell redirect không có kiểm gate; save có guard của script
  đã từ chối đúng. Biện pháp: log chạy ra `/tmp`, copy vào hidden_files
  chỉ sau khi gate sạch (đã áp cho full run ddk237).
- Marker: DECODE lên 11:50:36Z, xuống 12:29:15Z; W1 lên/xuống
  12:29:25–12:33:17, 12:36:35–12:40:47, ~12:47–12:48:35. Mọi lần ghi/
  chạy sau đó đều kiểm gate sát từng lệnh; script ddk/render abort
  sạch (exit 3) khi marker hiện. Không vi phạm nào khác.

## §7. File đổi + batch stage

**File repo đổi (stage, 1 batch):**

| File | Đổi |
|---|---|
| `apps/web/src/lib/audioEngine.ts` | Fix clamp [0,1]→[0,2] dòng 805 + comment (1 dòng code) |
| `apps/web/src/lib/audioEngine237P1.test.ts` | MỚI — 8 nhóm assert (pre-fix FAIL 3/8, post-fix 8/8) |
| `docs/PHASE9_ROUND237_P1_LIMITS.md` | MỚI — file này |

Batch: **1 batch / 3 entry / 3 đường dẫn / 2 file mới**. `.done`:
`docs/PHASE9_ROUND237_P1_LIMITS.md.done` (0 byte, cờ — không tính
vào paths theo mẫu P1-236). KHÔNG PUSH (chờ user).

**Scratch (không stage — bằng chứng trong hidden_files/round237-p1/):**
`scratch/ddk237.mjs`, `ddk237-v2s.mjs` (+ self-test `--test-stepof`),
`render237-kfvol.mjs`, `rms237.py`, `kfvol237.mjs`,
`kfvol237-confirm.mjs`, `analyze237.py`, `measure237*.mjs/py`,
`ddk237-results.json` / `ddk237-v2s-results.json`,
`kfvol237-results-{prefix,postfix}.json`,
`kfvol237-analysis-{prefix,postfix,confirm}.json`,
`kfvol237-confirm-results.json`, `test237-{prefix,postfix}.log`,
`test212-237.log`, `kfvol237-{prefix,postfix,confirm}-run.log`.
Media test trong `media/` + `out/` (wav/mp4 render) chỉ là bằng chứng
đo, không stage (binary). Chạy lại: `node scratch/render237-kfvol.mjs`
(render 3 spec), `node scratch/kfvol237.mjs` (browser, cần vite +
media server tự mở), `python3 scratch/analyze237.py`,
`node --experimental-strip-types apps/web/src/lib/audioEngine237P1.test.ts`
(từ gốc repo).

## §8. Ghi chú + giới hạn còn lại

- **Không số E mới** — công việc đợt này là fix + đo xác minh, không
  phải họ thí nghiệm đầy đủ (tiền lệ 236).
- `MARKERS_LIMITS.md` §2/§3 đã lỗi thời (nói meter mono, chưa có L/R,
  chưa có per-track — cả ba đã xong từ đợt 212). Ghi nhận ở đây, chưa
  sửa trong đợt này (doc chung, để parent quyết).
- Meter case (c) cửa sổ 0,6 s chỉ n=3 mẫu — xem §4; lần sau nên lấy mẫu
  meter dày hơn (100 ms) hoặc cửa sổ dài hơn.
- R1 ramp: lệch chẩn đoán +0,36/+0,16 dB post-fix (smoothing 30 ms) —
  không tính verdict; nếu muốn ramp khớp hơn, cần giảm TC của
  `setTargetAtTime` hoặc bù lag — ngoài phạm vi đợt này.
- W1 post-fix theo tiêu chí ghi trước là KHÔNG ĐẠT (0,0983 dB); confirm
  run ĐẠT (0,0252 dB). Parent quyết áp (k)-229 hay không — P1 không tự
  đổi tiêu chí sau khi thấy số liệu.
- KHÔNG sửa aggregate / GAP / MEMORY.md / build-loop-log trong đợt này.
