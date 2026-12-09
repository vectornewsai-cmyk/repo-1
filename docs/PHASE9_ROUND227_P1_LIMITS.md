# PHASE9_ROUND227_P1_LIMITS.md — P1-227 (Audio Mixer: E16 Ducking × Keyframe Vol)

## §0. Bối cảnh, nguồn gốc, luật dừng

- **Đợt 227** — Editing Core — Audio Mixer, đợt thứ 37 theo hướng mới. Mở lượt cron
  15:35 +07 01/12/2026 (run 240), boot **#172** (btime 1796109936, `uptime -s`
  = 2026-12-01 07:25:36Z, boot_id `11d65114-e662-4d31-9e15-8bab439d8480`).
  Hạn cứng 11:35:51Z; cờ nộp trước ~11:00Z.
- **Nguồn gốc xác minh lúc mở (~08:37Z) và kiểm LẠI ngay trước khi viết
  (09:06:17Z) — KHÔNG ĐỔI:**
  agg-220 `708fef18`, agg-221 `0258e7a2`, agg-222 `7044a2ed`, agg-223 `82964e95`,
  agg-224 `306a214b`, agg-225 `bc290ee2`, agg-226 `0af70ac3` (bản parent,
  54.459 B). GAP `PHASE9_GAP_ANALYSIS.md` **1.541.235 B / `79c8fa63` / 2.911 dòng**
  (§154 ở dòng 2905 — append HỢP PHÁP của T01-227 lúc 08:39Z, xác minh độc lập
  08:46Z: kích thước + md5 + dòng + nội dung khớp từng chữ với
  `round227-t01/section154.md`).
  Ship code: `server/render/src/render.js 2664d822`, `server/render/src/audiomix.js
  77141c00`, `apps/web/src/lib/psola.ts 0f04ed9d` — không đổi so với đợt 226.
- **Chuỗi đếm đúng (theo brief, KHÔNG dùng "257→258/259/259→260" của T10-226
  — SAI −3):** T10-227 trước 263 → sau 264; điều phối-227 = 265;
  parent-227 trước 265 → sau 266.
- **Luật dừng:** trước MỌI lần ghi đều kiểm lại md5 các nguồn trên; không nguồn
  nào đổi ngoài append GAP §154 hợp pháp. Không tự khôi phục gì.
- **Giao phẩm đợt này (3 file, xem §9):** LIMITS này + `.done` 0 B cùng tên +
  `server/render/src/test_audiomix_solo_227.js` (mới). **KHÔNG PUSH — chỉ stage.**

## §1. E16 — Ducking × Keyframe Vol: sidechain nhận mức giọng SAU keyframe — ĐẠT

**Câu hỏi:** ducking + keyframe vol trên track giọng — sidechain nhận mức giọng
SAU keyframe hay TRƯỚC keyframe?

**Giả thuyết (đọc code TRƯỚC khi đo): SAU keyframe.** Bằng chứng code:
`render.js:1323` `buildGainFilter` (biểu thức kfvol, gồm cả gộp track-vol) được
áp trong `buildAudioChain` TRƯỚC khi clip label được đẩy vào `voiceSeg`;
nhánh giọng `amix` → `asplit=2 [dvs][dvo]` → `[dvs]` nuôi `sidechaincompress`
(`render.js:1424–1432`).

**Thiết kế:** A nhạc = tone-stereo.wav (440L/660R), B giọng = tone880.wav
(880L/1320R), D = 4 s, không solo. Ducking `{enabled, voiceTrackId:"b",
thresholdDb:-31, ratio:4, attackMs:20, releaseMs:250, duckAmountDb:12}`.
Giọng nền ≈ −24,1 dB peak / −27,1 dB RMS; kfvol 1→0,25 tuyến tính trong 4 s
kéo giọng qua ngưỡng giữa clip.
**Đối chứng:** C1 = B vol 1 phẳng (giọng luôn trên ngưỡng → nhạc duck phẳng);
C2 = B vol 0,25 phẳng (giọng −36,1 dB < ngưỡng → nhạc tự do phẳng ≈ −30,1).

**Probe graph** (`scratch/e16-probe227.mjs`, 08:40Z): graph E16 có biểu thức
kfvol `volume='max(0,(if(lt(t,0),1,if(gt(t,4),0.25,if(lt(t,4),(1+(-0.75)*(((t-0)/4))),0.25)))))':eval=frame`
TRƯỚC `asplit`; `sidechaincompress=threshold=0.028184:ratio=4:attack=20:release=250:mix=0.748811`
(threshold = 10^(−31/20) ✓, mix = 1−10^(−12/20) ✓). C1: không filter
`volume=`, eval=frame 0. C2: `volume=0.25` count 1, eval=frame 0.

**Kết quả render thật** (`scratch/e16-227.mjs`, 3 lần chạy độc lập; xem §2 về
artefact đuôi AAC ảnh hưởng w3):

| Lần chạy | E16 440L (w0–w3) | E16 880L (giọng, w0–w3) | C1 440L | C2 440L |
|---|---|---|---|---|
| 1 (08:41Z) | −32,64 / −31,74 / −30,84 / **−30,21** | −30,92 / −32,86 / −35,48 / −39,21 | −33,00 / −33,03 / −33,03 / −40,70* | −30,12 / −30,12 / −30,11 / −30,78* |
| 2 (09:00Z) | −32,64 / −31,74 / −30,84 / −30,90† | −30,92 / −32,86 / −35,48 / −38,72† | −33,00 / −33,03 / −33,03 / −33,04 | −30,12 / −30,12 / −30,11 / −42,34* |
| 3 (09:02Z) | −32,64 / −31,74 / −30,84 / −30,90† | −30,92 / −32,86 / −35,48 / −38,72† | −33,00 / −33,03 / −33,03 / −33,04 | −30,12 / −30,12 / −30,11 / −30,12 |

\* w3 nhiễm bước nhảy đuôi AAC (F-227-P1-2, xem §2). † E16 w3 nhiễm nhẹ
(440L −30,90 thay vì −30,21 sạch; 880L −38,72 thay vì −39,21).
Mức phẳng (median w0–w2): C1flat = −33,03; C2flat = −30,12.
Độ sâu duck (C2flat − C1flat) = **2,91 dB** (lần 1: 2,88 dB).

**Verdict (logic SỬA 09:05Z — so với mức PHẲNG w0–w2, không so w3 cùng lượt,
vì w3 có thể nhiễm artefact):** |E16.w0 − C1.w0| = **0,36 dB** (≤ 1,0 ✓).
Lần 1 (E16 sạch): |E16.w3 − C2flat| = **0,09 dB**; lần 3 (E16 nhiễm nhẹ):
|E16.w3 − C2flat| = **0,78 dB** (≤ 1,0 ✓), |E16.w3 − C1flat| = **2,13 dB**
(≥ 2,0 ✓). Ramp giọng 880L w0→w3: lần 1 **8,29 dB**, lần 3 7,81 dB
(kỳ vọng ~8,4; lần 3 giảm do w3 giọng bị boost nhẹ bởi artefact).
Giọng dự đoán −31,0 / −33,0 / −35,6 / −39,4 — lần 1 khớp trong 0,2 dB.

**KẾT LUẬN: sidechain = SAU keyframe (giả thuyết ĐÚNG). E16 ĐẠT.**
Lưu ý: lần chạy 2 với logic verdict CŨ (so w3 cùng lượt) cho FAIL
"KHÔNG PHÂN BIỆT ĐƯỢC" — do C2.w3 lần đó nhiễm nặng (−42,34), KHÔNG phải
lỗi sản phẩm; logic đã sửa và lần 3 PASS. File `e16-227.json` cuối = lần 3.

## §2. F-227-P1-2 (MỚI) — Artefact đuôi AAC không xác định trong render ducking

**Phát hiện:** trong render ducking (AAC mp4 → decode wav), cửa sổ cuối clip
có thể xuất hiện BƯỚC NHẢY: nhạc cắt gần hết (−33 → −95 dB) + giọng tăng
đúng +6,02 dB (= amix ÷2 biến mất). Bước nhảy KHÔNG xác định: thời điểm và
mức độ thay đổi theo từng lần encode.

**Bằng chứng (chuỗi thí nghiệm, 08:42–09:02Z):**

1. **Fine-grained 0,1 s** (`e16-fine227.py` + `e16-tail227.mjs`, lần 1):
   C1 phẳng tới t=3,3 s, bước tại t≈3,4 s (440L −32,98 → −50,31 → −99,5;
   880L −30,13 → −24,60 → −24,04). C2 bước tại t≈3,9 s (440L −30,10 →
   −41,99). E16 mượt tới t=3,9 s. Đối chứng không-duck (cùng A+B): phẳng
   hoàn toàn tới t=3,9 s. Media `tone880.wav` phẳng cả 4 cửa sổ
   (880L −24,084) — artefact do render, không do media.
2. **Cô lập nhánh** (`e16-branch227.mjs`, graph C1 thật, bỏ amix cuối):
   `[ddk7]` (nhạc sau sidechaincompress) PHẲNG −27,02 tới t=3,9 s;
   `[dvo10]` (giọng) PHẲNG −24,08 tới t=3,9 s. Không nhánh nào kết thúc sớm.
3. **PCM vs AAC** (`e16-amix227.mjs`, graph đầy đủ C1, 3 lần lặp):
   - W — `[amx8]` → PCM wav trực tiếp: **PHẲNG 3/3 lần**
     (440L −33,04 / 880L −30,10 tới t=3,9 s, ổn định 0,01 dB).
     → Graph filter (gồm amix cuối) ĐÚNG và XÁC ĐỊNH.
   - A — `[amx8]` → AAC mp4 rồi decode: **bước 2/3 lần** tại t≈3,8 s
     (440L −41,09 / −94,96; 880L −26,21 / −24,07); 1/3 lần phẳng.
     → Bước nhảy chỉ xuất hiện SAU vòng AAC mp4.
4. **ffprobe mp4** (lần A bước nhảy): audio stream ĐẦY ĐỦ — 189 frame,
   duration 4,000000 s, frame cuối pts 3,989333 + 1024 mẫu. KHÔNG phải cắt
   ngắn stream.
5. **Không xác định giữa các lần encode render.js:** C1 bước tại ~3,4 s
   (lần 1) rồi SẠCH (lần 2, 3); C2 bước ~3,9 s (lần 1) rồi ~3,25 s (lần 2,
   w3 −42,34) rồi SẠCH (lần 3); E16 sạch (lần 1) rồi nhiễm nhẹ ~3,85 s
   (lần 2, 3). Đối chứng không-duck phẳng (lần 1) — artefact cần đường
   ducking (sidechaincompress + amix cuối) mới biểu hiện.

**Kết luận:** artefact đuôi AAC, không phải bug code ship (graph PCM phẳng
xác định 3/3). Cơ chế trong (framesync sidechaincompress + amix + pull-pattern
của encoder AAC) CHƯA chứng minh được — không đoán. **Quy tắc đo từ đợt này:
không bao giờ tin cửa sổ cuối (~1 s) của render ducking qua AAC; mọi so
sánh dùng mức phẳng w0–w2.** Nợ: điều tra gốc (lặp encode + ffprobe từng
frame AAC + decode hai lần) — đề xuất luồng riêng đợt 228, xem §8.
Ảnh hưởng E16: KHÔNG đổi verdict (lần 1 sạch: −0,09 dB; lần 3: 0,78 dB).

## §3. Hồi quy solo / dry-run / measure — == 226 từng số

- **Solo render 59/59 PASS** (`scratch/solo227.mjs`, gate 6b 08:51:48Z, ~207 s).
  `solo227-results.json` == `solo226-results.json`: 59 key, **0 diff**
  (JSON ==). Solo đơn ≈ −24,1 dB; amix 2 input ≈ −30,1 dB; kfvol ramp 8,2 dB;
  probe F-224-P1-1 −42,2 dB đúng mô hình.
- **STRETCH solo 4 track — 4/4 PASS** (`scratch/solo4-227.mjs` + media mới
  `media/tone2640.wav`, L 2640 / R 3960 Hz, kiểm media 2640L −24,08 /
  3960R −24,08 phẳng 4,0 s):
  - s-soloD: D −24,1; A/B/C mất.
  - s-soloABCD: cả 8 kênh −36,1 (= −24,1 − 12,04 amix inputs=4) ✓.
  - s-soloABC: A/B/C −33,6 (= −24,1 − 9,54 amix inputs=3); D mất.
  - s-soloABD-trackVolD: A/B −33,6; D −39,6 (= −24,1 − 6,02 trackVol
    − 9,54 amix); C mất.
  ĐÍNH CHÍNH assert: lần chạy đầu case ABD-trackVolD FAIL do cửa sổ assert
  SAI (dùng −12,04 của inputs=4 — quên C bị mask nên amix chỉ inputs=3);
  đo thật −33,6/−39,6 đúng mô hình inputs=3; đã sửa cửa sổ, chạy lại 4/4.
- **Dry-run 73/73** (gate 19b 09:04:19Z): `test_audiomix_solo_213.js` 11/11;
  214–225: 4/4 × 12; **226: 8/8**; **227: 6/6** (Y/Y2/Z/Z2 E16 + Z3/Z4
  stretch mới: Z3 ABCD → amix cuối inputs=4; Z4 ABC → inputs=3).
  `test_audiomix_pan_212.js` 28/28; `test_ducking.js` 15/15.
  Self-test `audiomix.js` in **9 dòng** (không phải 8 — F-226-P1-1, giữ).
- **F-227-P1-1 (MỚI — đính chính đếm, không phải lỗi sản phẩm):** tổng
  dry-run đợt 226 là **67/67, không phải 63/63** như LIMITS 226 ghi.
  File `test_audiomix_solo_226.js` có 8 assert (Y/Y2/Z/Z2 sao chép từ file
  225 + W/W2/X/X2 mới E15), mtime 05:57:36Z (trước lúc P1-226 chạy dry-run
  06:09Z); P1-226 đếm theo công thức 11+4×13 mà không cộng 4 assert sao
  chép. Đợt 227: **73/73** (67 + 6 mới). Mọi assert đều PASS cả hai cách đếm.
- **Measure 23/23** (`scratch/measure227.mjs`, gate 8b 08:57:56Z).
  `measure227-results.json` == `measure226-results.json`: 23 key, **0 diff**.
  s0 −27,11/−27,13; s3 ramp 8,2 dB; kftv −33,87/−35,88/−38,45/−42,11;
  kftv025 −39,93/−41,92/−44,48/−48,14; p±05 LR ±7,66–7,70; m0 −22,13.

## §4. Gap voicefx — 2,73 dB không đổi; tailIdx 8 khung không đổi

- **Render core 3/3 IDENTICAL với ship205** (gate 9b 08:58:40Z):
  haidang md5 `15461234…`, maianh `9caa2306…`, quangson `240efb77…`.
  **Worklet 3/3 IDENTICAL với ship204:** `cb320fed…`, `4383dfca…`, `f4fdaa6f…`.
  Nonotch: `dafbbe8b…`, `54a188de…`, `f4f1d674…`. Stage1: `5b299bf6…`,
  `3edf29e7…`, `70edf961…` (khớp 226).
- **Frames 243** (haidang 56 / maianh 116 / quangson 71). Gap:
  **maianh 2,729249441224084 / pooled 0,8432726227599896 — float == 220/226.**
  `xcheck227.py`: per-frame field diffs ship+worklet = **0**; nonotch = **0**;
  stage1 = **0**; pooled/byClip == sau chuẩn hoá tên tag (chỉ khác
  "coreShip227/worklet227" vs "coreShip220/worklet220" trong chuỗi tag).
- **Tail:** core dH3 < −10: **24/243**; tailIdx 8 khung
  **[10, 24, 37, 176, 177, 213, 218, 239]** (khớp 226 — các khung vẫn
  < −10 khi tắt notch); nonotch 9/243; stage1 6/243; notch hồi phục 16/24.
- **e10 / halves-nonotch / halves-ss / e13: JSON == 226** (gate 10b 09:00:02Z).
  dSS1 med 18,58; dSS2 med 18,40; dSSfull med 20,05; đuôi dư dSS1 med 1,16;
  dSS2 med −0,03; dSSfull med 2,64. M1 R²=0,394; M1h=0,376; M13=0,401;
  max R² 0,396/0,400 < 0,426 (y hệt 225/226).
- **Không đổi code ship.** Gap 2,73 dB + tailIdx 8 khung: theo dõi thường lệ,
  không có gì mới để sửa.

## §5. Code regression

- `npx tsc --noEmit` trong `apps/web`: **0 lỗi** (exit 0).
- `npx vite build`: **PASS** (built in 8,56 s). Bundle
  `dist/assets/index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41`
  (khớp 225/226 — tiền tố `15532c1a`).
- Mirror check `packages/video-spec/scripts/check-video-spec-mirror.mjs`:
  **427 pass / 6 known / 0 fail.**
- Ship code md5 kiểm lại trước khi viết (09:06:17Z): render.js `2664d822`,
  audiomix.js `77141c00`, psola.ts `0f04ed9d` — không đổi.

## §6. Findings đợt 227 (tóm tắt)

- **F-227-P1-1 — Đính chính đếm dry-run 226:** tổng thật 67/67, không phải
  63/63 (xem §3). Không ảnh hưởng sản phẩm; P1-226 chỉ đếm thiếu 4 assert
  sao chép. Đợt 227: 73/73.
- **F-227-P1-2 — Artefact đuôi AAC không xác định (MỚI, xem §2):** render
  ducking qua AAC có thể bước nhảy ở ~0–0,75 s cuối (nhạc cắt + giọng
  +6,02 dB), không xác định theo lần encode; graph PCM phẳng xác định 3/3;
  mp4 audio đầy đủ 189 frame/4,0 s. Quy tắc đo: chỉ dùng mức phẳng w0–w2
  cho render ducking. Nợ điều tra gốc (đợt 228).
- **F-227-P1-3 — Đính chính assert stretch (không phải lỗi sản phẩm):**
  cửa sổ assert s-soloABD-trackVolD lần đầu dùng nhầm −12,04 (inputs=4);
  đo thật đúng mô hình inputs=3 (−33,6/−39,6). Đã sửa, chạy lại 4/4.
- **Quan sát provenance (ngoài phạm vi nguồn trích của P1):** file watcher
  báo `~/MEMORY.md` mất 1 dòng (mục Đợt 225) lúc ~08:51Z trong lúc P1 làm
  việc. P1 không viết MEMORY.md; agg + GAP đã kiểm lại ngay sau đó, không
  đổi. Ghi nhận để parent/T10 đối chiếu; không dừng việc theo luật đứng
  (MEMORY.md không nằm trong baseline nguồn trích).

## §7. Tự kiểm W1 / DECODE (luật hợp nhất T2-226 §7, hiệu lực đợt 227)

- Kiểm cả 4 marker (`hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`,
  `repo-1/W1-ACTIVE`, `hidden_files/round227-t4/W1-ACTIVE`) trong CÙNG lệnh
  ngay trước MỌI lần ghi/khối nặng; kiểm 2 lần liên tiếp trước mỗi khối nặng.
  Gate log: 0a/0b 08:38; 1a/1b 08:40; 2a/2b 08:40; 3a/3b 08:41; 4a/4b 08:42;
  **5a 08:43:14Z — `DECODE-MEASURING` HIỆN (P2-227 đang đo) → HOÃN thí
  nghiệm nhánh E16, không chạy**; poll nền kiểm mỗi 20 s, 5b/5c sạch
  08:51:03Z sau 23 lần chờ rồi mới chạy; 6a/6b 08:51; 7a/7b 08:55; 8a/8b
  08:57; 9a/9b 08:58; 10a/10b 09:00; 11a/11b/11c 09:00; 12a/12b 09:00;
  13a/13b 09:01; 14a/14b 09:02; 15a/15b 09:02; 16a/16b 09:02; 17a/17b/17c
  09:03; 18a/18b 09:04; 19a/19b 09:04; 20a/20b 09:05; 21a/21b 09:06.
- **W1: 0 vi phạm. DECODE: 1 lần hoãn (gate 5a), 0 vi phạm.**
  Mọi lần ghi log đều là deliverable đã khai báo (LIMITS + test file +
  paths). Kill theo process group (không có tiến trình nào cần kill đợt này).
  Boot #172 xác minh lại ở gate 6a (`uptime -s` = 2026-12-01 07:25:36).

## §8. Đề xuất đợt 228

1. **E17 — Ducking × trackVol trên track giọng** (hướng (b) còn thiếu trong ma
   trận tổ hợp: kfvol×trackVol ✓ E15, ducking×solo ✓ E15, ducking×kfvol ✓
   E16; còn ducking×trackVol giọng và ducking×pan). Đo render thật, đối
   chiếu mô hình tới 0,1 dB như E15/E16; lưu ý dùng mức phẳng w0–w2 vì
   artefact đuôi AAC (§2).
2. **Điều tra gốc artefact đuôi AAC (F-227-P1-2)** — luồng riêng: lặp encode
   AAC 10× cùng graph + ffprobe từng frame AAC (pts/nb_samples) + decode
   hai lần so sánh + thử `-t`/`-shortest`/bỏ `-movflags +faststart` để
   khoanh vùng (encoder vs mux vs decode). Chỉ khi có bằng chứng render
   mới chạm code ship.
3. **Solo 5 track** (thêm track E) nếu cần đo amix inputs=5 — thấp ưu tiên
   (inputs=3/4 đã xác nhận đúng mô hình; inputs=5 là ngoại suy).
4. Hồi quy thường lệ: solo 59+4, dry-run 73, measure 23, gap 2,73 dB,
   tailIdx 8 khung, tsc/vite/mirror.

## §9. Batch staged (P1-227)

3 file text, liệt kê trong `phase9-round227-p1.txt` (NUL-delimited, gồm cả
`.done` — trả nợ đợt 226 khi `.done` của P1 không có trong paths file):

- `docs/PHASE9_ROUND227_P1_LIMITS.md` (file này)
- `docs/PHASE9_ROUND227_P1_LIMITS.md.done` (0 B)
- `server/render/src/test_audiomix_solo_227.js` (mới — E16 Y/Y2/Z/Z2 +
  stretch Z3/Z4; 6 assert)

File làm việc (không stage, chỉ trong `hidden_files/round227-p1/`):
`scratch/` (e16-probe227, e16-227, e16-fine227, e16-tail227, e16-branch227,
e16-amix227, solo227, solo4-227, measure227, measure4-227, e15-goertzel227,
probe-graph227, render227core*, render227worklet, render227stage1,
frames227*, xcheck227, tail227*, e10-227, e13-227, halves227*, e11/e12/e14
chưa chạy), `out/` (e16-*.mp4/wav, solo227/solo4 wavs, e16-branch-*.wav,
e16-full-pcm.wav, e16-full-aac.wav, ab227/*-ship227-m12.wav), `media/`
(tone-stereo, tone880, tone1760, tone2640 mới, black), `e16-227.json`,
`solo227-results.json`, `solo4-227-results.json`, `measure227-results.json`,
`frames227*.json`, `e10-227.json`, `halves227*.json`, `e13-227.json`.

## §10. Kết luận

- **E16 ĐẠT — sidechain ducking nhận mức giọng SAU keyframe** (3 lần chạy:
  lần 1 sạch −0,09 dB so với mức tự do; lần 3 0,78 dB; lần 2 FAIL giả do
  logic verdict cũ so w3 nhiễm artefact — đã sửa).
- **F-227-P1-2 (mới): artefact đuôi AAC không xác định** — graph PCM phẳng
  xác định; chỉ xuất hiện sau vòng AAC mp4; quy tắc đo mới: dùng mức phẳng
  w0–w2 cho render ducking.
- **Hồi quy == 226 từng số:** solo 59/59 (0 diff), measure 23/23 (0 diff),
  gap 2,73 dB float ==, tailIdx 8 khung, e10/halves/e13 == 226.
- **Stretch hoàn thành:** solo 4 track 4/4 + dry-run inputs=3/4 (Z3/Z4);
  dry-run tổng **73/73** (đính chính 226: 67/67, không phải 63/63).
- **Code:** tsc 0 lỗi, vite PASS, bundle `15532c1a…`, mirror 427/6/0.
  Không sửa code ship.
- **W1 0 vi phạm; DECODE 1 lần hoãn, 0 vi phạm.** Nguồn agg/GAP/ship kiểm
  lại 09:06:17Z, không đổi (GAP = append §154 hợp pháp).
- **Verdict P1-227: CHẤP NHẬN** (đợt thứ 37 theo hướng mới: Editing Core —
  Audio Mixer).
