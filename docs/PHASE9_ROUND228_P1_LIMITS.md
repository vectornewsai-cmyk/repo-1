# PHASE9_ROUND228_P1_LIMITS.md — P1-228 (Audio Mixer: E17 Ducking × TrackVol + Gốc artefact đuôi AAC)

## §0. Bối cảnh, nguồn gốc, luật dừng

- **Đợt 228** — Editing Core — Audio Mixer, đợt thứ 38 theo hướng mới. Mở lượt cron
  03:35 +07 04/12/2026 (run d7b65d91). Hạn cứng 23:35:51Z 03/12/2026; cờ nộp
  trước ~23:00Z.
- **Boot mở đợt: #175** (btime 1796330077 = 20:34:37Z 03/12, boot_id
  `19114ccf-6283-4c84-9e4b-0c588eb6c2c6`) — reboot ~1 phút trước giờ mở,
  xác nhận bởi GAP §156 (T01-228). Boot #174 (btime 1796319143) chỉ sống
  10.934 s.
- **Nguồn gốc xác minh lúc mở (~20:39Z) và kiểm LẠI ngay trước khi viết
  (21:11:58Z) — KHÔNG ĐỔI ngoài append GAP §156 hợp pháp:**
  agg-227 BẢN PARENT `c2ec0f08` (105.561 B); GAP `PHASE9_GAP_ANALYSIS.md`
  lúc mở **1.549.162 B / `48ef7da2` / 2.919 dòng** (trước §156), sau append
  §156 của T01-228: **1.555.669 B / `6eb7fcd...` / 2.926 dòng** (§156 ở dòng
  2920, +6.507 B / +7 dòng, chỉ thêm ở cuối; nội dung: survey boot
  #174/#175 + đính chính dòng cuối §155 + trạng thái mở đợt 228 — kiểm
  độc lập 20:56Z, khớp từng chữ với brief mở đợt).
  Ship code: `server/render/src/render.js 2664d822`, `server/render/src/audiomix.js
  77141c00`, `apps/web/src/lib/psola.ts 0f04ed9d` — không đổi so với đợt 227.
- **Luật dừng:** trước MỌI lần ghi/khối nặng đều kiểm lại md5 các nguồn trên
  (riêng GAP: khớp 48ef7da2 trước §156, khớp 6eb7fcd... sau §156). Không tự
  khôi phục gì. Không dùng MEMORY.md hay AGENTS.md làm nguồn quyết.
- **Giao phẩm đợt này (3 file, xem §9):** LIMITS này + `.done` 0 B cùng tên +
  `server/render/src/test_audiomix_solo_228.js` (mới). **KHÔNG PUSH — chỉ stage.**
- **Lưu ý thủ tục (xem §7):** đợt này có **2 vi phạm DECODE** (gate 3d, 3e —
  chạy pha L khi `DECODE-MEASURING` đang hiện, do lỗi gộp lệnh kiểm + chạy
  trong cùng một shell command) và **1 lần hoãn W1** (gate 7b). Dữ liệu pha L
  giữ nguyên (0/10 giống hệt cả hai lần chạy) nhưng vi phạm được ghi nhận
  đầy đủ, không giấu.

## §1. E17 — Ducking × TrackVol: sidechain nhận mức giọng SAU trackVol — ĐẠT

**Câu hỏi:** ducking + trackVol trên track giọng — sidechain nhận mức giọng
SAU trackVol hay TRƯỚC trackVol? (Tổ hợp duy nhất còn lại sau E15, E16 ĐẠT.)

**Giả thuyết (đọc code TRƯỚC khi đo): SAU trackVol.** Bằng chứng code:
`render.js:1323` `buildGainFilter` gộp track-vol VÀO biểu thức kfvol, áp trong
`buildAudioChain` TRƯỚC khi clip label được đẩy vào `voiceSeg`; nhánh giọng
`amix` → `asplit=2 [dvs][dvo]` → `[dvs]` nuôi `sidechaincompress`
(`render.js:1424–1432`).

**Probe graph** (`scratch/e17-probe228.mjs`, gate 1a 20:41:25Z): E17
`volume=0.25` count 1, TRƯỚC `asplit` ✓; `sidechaincompress` CÓ;
`threshold=0.028184` (= 10^(−31/20)) ✓, `mix=0.748811` (= 1−10^(−12/20)) ✓;
`eval=frame` 0 (phẳng, không keyframe). C1 (trackVol 1): sidechain CÓ,
không filter `volume=` nào. C2 (trackVol 0.25, ducking TẮT): KHÔNG
sidechain, `volume=0.25` count 1. Z (trackVol 0.25 + kfvol 1→0.25): biểu thức
gộp `...*0.25)':eval=frame` count 1, `eval=frame` 1, TRƯỚC asplit. Z3
(trackVol 0.5): `volume=0.5` count 1.

**Thiết kế:** A nhạc = tone-stereo.wav (440L/660R), B giọng = tone880.wav
(880L/1320R), D = 4 s, không solo. Ducking `{enabled, voiceTrackId:"b",
thresholdDb:-31, ratio:4, attackMs:20, releaseMs:250, duckAmountDb:12}`.
Giọng nền ≈ −24,1 dB peak / −27,1 dB RMS; trackVol 0.25 (−12,04 dB) kéo
giọng xuống −36,1 dB < ngưỡng.
**Đối chứng:** C1 = TRACK B vol 1 + ducking BẬT (giọng luôn trên ngưỡng →
nhạc duck phẳng ≈ −33,03); C2 = TRACK B vol 0.25 + ducking TẮT (nhạc tự do
phẳng ≈ −30,12; nhạc không bị ảnh hưởng bởi trackVol của B, chỉ bởi ducking).

**Kết quả render thật** (`scratch/e17-228.mjs`, 3 lần chạy độc lập; mức phẳng =
median w0–w2 theo quy tắc F-227-P1-2):

| Lần chạy | E17 440L phẳng (w0–w2) | E17 880L phẳng | C1 440L phẳng | C2 440L phẳng | E17 w3 440L / 880L |
|---|---|---|---|---|---|
| 1 (20:42Z) | −30,12 | −42,15 | −33,03 | −30,12 | −30,78 / −41,50 (nhiễm nhẹ 0,66 dB) |
| 2 (20:42Z) | −30,12 | −42,15 | −33,03 | −30,12 | −31,64 / −40,84 (BƯỚC, 1,52 dB) |
| 3 (20:42Z) | −30,12 | −42,15 | −33,03 | −30,12 | −30,12 / −42,14 (sạch) |

Cả 3 lần: |E17flat − C2flat| = **0,00 dB** (≤ 1,0 ✓);
|E17flat − C1flat| = **2,91 dB** (≥ 2,0 ✓). Độ sâu duck (C2flat−C1flat) =
**2,91 dB** (khớp E16: 2,91). Giọng E17 phẳng −42,15 dB (mô hình −42,14 =
−24,08 media − 12,04 trackVol − 6,02 amix inputs=2; lệch **0,01 dB**);
giọng C1 phẳng −30,10 dB (mô hình −30,10; lệch **0,00 dB**).
File `e17-228.json` cuối = lần 3 (sạch); `e17-228-run1/2.json` giữ lại làm
bằng chứng w3 nhiễm.

**KẾT LUẬN: sidechain = SAU trackVol (giả thuyết ĐÚNG). E17 ĐẠT.**
Ma trận tổ hợp ducking nay ĐẦY ĐỦ: kfvol×trackVol ✓ E15, ducking×solo ✓ E15,
ducking×kfvol ✓ E16, ducking×trackVol ✓ E17. Còn lại ducking×pan (chưa đo).
Lưu ý: w3 lần 2 bước nhảy đúng chữ ký F-227-P1-2 (nhạc −1,52 dB, giọng
+1,31 dB) — artefact đuôi xuất hiện cả ở render E17, nhưng verdict dùng mức
phẳng nên không ảnh hưởng.

## §2. F-228-P1-1 (MỚI, QUAN TRỌNG) — Gốc artefact đuôi: graph live, KHÔNG phải AAC

**Câu hỏi từ F-227-P1-2:** bước nhảy đuôi (~0–0,75 s cuối, nhạc cắt + giọng
+6,02 dB) nằm ở encoder AAC, mux mp4, decode, hay pull-pattern của
filtergraph live?

**Thiết kế** (`scratch/aac228.mjs` + `aac228-phaseI/J/L.mjs`; cùng graph C1
ducking đầy đủ, tone 440/660 + 880/1320, ffmpeg 8.1.2, encoder AAC native —
không có libfdk_aac; tiêu chí bước: fine 0,1 s từ t=2,5, cửa sổ cuối lệch
> 1,0 dB so với median phẳng t=2,5–3,2):

| Pha | Điều kiện | Kết quả bước |
|---|---|---|
| W | graph live → PCM trực tiếp (đối chứng) | 0/1 (phẳng, d=0,00) — 227: 0/3 |
| A | graph live → AAC mp4 (y hệt render.js, CÓ `-t 4`) | **2/10** (lần 5, 10) |
| B | PCM tĩnh (file W) → AAC mp4 (đúng args audio render.js) | **0/10** (mức giống hệt mọi lần) |
| C | PCM tĩnh → Opus (libopus 128k) | **0/10** (d=0,00) |
| D | PCM tĩnh → WAV | 0/1 (phẳng) |
| H | PCM tĩnh KHÔNG-duck → AAC mp4 | **0/10** |
| I | graph live → AAC mp4, **BỎ `-t 4`** | **4/10** (lần 3, 4, 5, 6) |
| J | graph live → Opus (audio-only) | **8/10** (lần 1, 2, 3, 5, 6, 7, 8, 10) |
| K | graph live → PCM trực tiếp | **1/5** (lần 3) |
| L | graph live KHÔNG-duck → AAC mp4 (CÓ `-t 4`) | **0/10 × 2 lần chạy** (xem §7 về thủ tục) |
| E | decode-hai-lần 1 mp4 bước (a-live-5) | md5 dec1 = dec2 = `a8cf9b98…` — decode xác định |
| F | ffprobe 1 mp4 bước vs 1 mp4 sạch | giống hệt nhau (xem dưới) |
| G | biến thể trên PCM tĩnh (mỗi 1 lần) | bỏ +faststart: sạch; ADTS (không mux): sạch; 192k: sạch |

**Bằng chứng chi tiết:**

1. **KHÔNG phải encoder AAC:** PCM tĩnh → AAC 0/10, mức giống hệt từng lần
   (encoder xác định trên đầu vào tĩnh); nhưng graph live → Opus bước 8/10
   — artefact KHÔNG đặc thù AAC.
2. **KHÔNG phải mux mp4/faststart:** G sạch cả 3 biến thể (bỏ faststart,
   ADTS không mux, 192k); F: mp4 bước vs sạch giống hệt cấu trúc — 189
   frame (ffprobe `-show_entries frame` liệt kê 188 mục — quirk ffprobe,
   giống hệt cả hai file nên không phải dấu hiệu), duration 4,000000 s,
   start 0, initial_padding 0, 3 frame cuối pts/nb_samples giống hệt
   (3,946667/1024, 3,968000/1024, 3,989333/1024).
3. **KHÔNG phải decode:** E decode cùng mp4 hai lần → md5 wav giống hệt,
   bước tái hiện chính xác từng số.
4. **Graph live TỰ NÓ cũng bước (kể cả ra PCM):** K 1/5 — lần 3 bước đúng
   chữ ký (−45,15/−25,25). Kết luận "PCM phẳng xác định 3/3" của 227 là
   tai nạn mẫu nhỏ (tỉ lệ thật ~20% trên PCM, 3 lần sạch liên tiếp có xác
   suất ~51% — không đủ kết luận).
5. **`-t 4` KHÔNG phải nguyên nhân:** bỏ `-t` còn tệ hơn (I 4/10 > A 2/10).
6. **Đường ducking là điều kiện CẦN:** L (live không-duck → AAC) 0/10 cả
   hai lần chạy; H (PCM tĩnh không-duck → AAC) 0/10; E17 C2 (render.js,
   không-duck) sạch 3/3; đối chứng không-duck đợt 227 sạch. Chưa có lần
   nào không-duck bước (tổng 0/23 + 3/3 render).
7. **Dấu vết thời gian (onset):** Goertzel trượt 512 mẫu trên a-live-5.wav:
   440L bắt đầu rơi tại **t≈3,832 s** (−37,13 @3,832 → −48,76 @3,843),
   880L đồng thời tăng về −24,35 (giọng đơn, +6,02 dB); chuyển đổi sắc
   < 1 khung AAC (21,3 ms). Nhạc 440 Hz **mất tính kết hợp**: Goertzel cửa
   sổ dài 0,1 s đọc −94,96 dB, cửa sổ ngắn 512 mẫu đọc ~−49 dB — dư lượng
   không kết hợp, không còn sine.
8. **Mức độ rời rạc (3 mode tái hiện y hệt qua các pha):** đầy đủ
   (−41,09/−94,96; A-5 = I-3 = J-2), từng phần (−33,03/−45,15;
   A-10 = I-5 = I-6 = J-1/3/5/6/7/8/10), nặng (−107,04/−103,59; I-4 —
   nhạc mất cả 2 cửa sổ cuối, giọng +6,02 cả hai). Phù hợp với nhánh nhạc
   rớt khỏi amix tại một biên khung rời rạc — rớt càng sớm, càng nhiều cửa
   sổ cuối bị ảnh hưởng.
9. **Nhiễu yếu tố thời gian:** các lần bước cụm liên tiếp theo thời gian
   (I: 3–6; J: 1–3, 5–8) — gợi ý yếu tố hệ thống thay đổi theo thời gian
   (tải CPU do các luồng đợt 228 khác chạy song song). Tỉ lệ từng pha là
   mẫu nhỏ, thứ tự Opus > AAC > PCM chỉ là gợi ý, chưa phải luật.

**KẾT LUẬN:** artefact nằm ở **đuôi filtergraph live — nhánh nhạc qua
sidechaincompress → amix cuối** (khi ducking BẬT), KHÔNG ở encoder, mux hay
decode. Cơ chế chính xác (framesync EOF race giữa 2 input của amix cuối,
hay sidechaincompress giao khung cuối muộn) CHƯA chứng minh — không đoán
quá bằng chứng. **KHÔNG sửa code ship đợt này.**

**Quy tắc đo CẬP NHẬT (thay thế quy tắc 227 — artefact KHÔNG chỉ của AAC):**
mọi render live có ducking BẬT — dù ra AAC, Opus hay PCM — đều có thể bước
nhảy ở ~0,16 s cuối; **chỉ dùng mức phẳng w0–w2 cho render ducking**; encode
lại từ PCM tĩnh (hai-pass) là sạch và xác định (B/C 0/10).

**Hướng sửa đề xuất (thí nghiệm đợt 229, KHÔNG sửa mù):**
(1) **Two-pass audio** (graph → PCM → AAC, như pha B — đã chứng minh sạch
0/10 trên cùng nội dung): tách encode khỏi graph live; đo chi phí thêm
1 pass trước khi nhận làm phương pháp chuẩn.
(2) Thử `aresample`/`apad`/`afifo` đệm nhánh nhạc đã duck trước amix cuối,
hoặc bù delay sidechaincompress — chỉ nhận nếu lặp 10× live sạch.
(3) So sánh pull-pattern: đo tỉ lệ bước theo output (PCM/AAC/Opus) trên
cùng graph để khoanh vùng framesync — dữ liệu đợt này đã có sẵn (K 1/5,
A+I 6/20, J 8/10).

## §3. Hồi quy solo / dry-run / measure — == 227 từng số

- **Solo render 59/59 PASS** (`scratch/solo228.mjs`, gate 5a 20:58:03Z).
  `solo228-results.json` == `solo227-results.json`: 59 key, **0 diff**.
  Solo đơn ≈ −24,1 dB; amix 2 input ≈ −30,1 dB; kfvol ramp 8,2 dB;
  probe F-224-P1-1 −42,2 dB đúng mô hình.
- **STRETCH solo 4 track — 4/4 PASS** (`scratch/solo4-228.mjs`, gate 5b
  20:59:54Z). `solo4-228-results.json` == 227: **0 diff**.
  s-soloD: D −24,1; A/B/C mất. s-soloABCD: cả 8 kênh −36,1.
  s-soloABC: A/B/C −33,6; D mất. s-soloABD-trackVolD: A/B −33,6;
  D −39,6; C mất.
- **Dry-run 79/79** (gate 4b 20:57:00Z): `test_audiomix_solo_213.js` 11/11;
  214–225: 4/4 × 12; **226: 8/8**; **227: 6/6**; **228: 6/6** (Y/Y2/Z/Z2/Z3/Z4
  E17 mới — xem header file test).
  `test_audiomix_pan_212.js` 28/28; `test_ducking.js` 15/15.
  **Kiểm đếm độc lập từng file (bài học F-227-P1-1):** tổng solo 79 =
  11 + 4×12 + 8 + 6 + 6 theo cả (i) số `ok()` tĩnh trừ định nghĩa cộng vòng
  lặp (pan: 22 site, 1 site trong vòng 7 lần → 28; ducking: 13 site,
  2 site trong vòng 2 lần → 15) và (ii) tổng số pass in ra khi chạy thật —
  hai cách khớp nhau từng file.
- **Measure 23/23** (`scratch/measure228.mjs`, gate 6a 21:00:10Z).
  `measure228-results.json` == `measure227-results.json`: 23 key, **0 diff**.
  s0 −27,11/−27,13; s3 ramp 8,2 dB; kftv −33,87/−35,88/−38,45/−42,11;
  kftv025 −39,93/−41,92/−44,48/−48,14; p±05 LR ±7,66–7,70; m0 −22,13.

## §4. Gap voicefx — 2,73 dB không đổi; tailIdx 8 khung không đổi; E13 chưa đủ

- **Render core 3/3 IDENTICAL với ship205** (gate 7a 21:00:48Z):
  haidang md5 `15461234…`, maianh `9caa2306…`, quangson `240efb77…`.
  **Worklet 3/3 IDENTICAL với ship204:** `cb320fed…`, `4383dfca…`, `f4fdaa6f…`.
  Nonotch: `dafbbe8b…`, `54a188de…`, `f4f1d674…`. Stage1: `5b299bf6…`,
  `3edf29e7…`, `70edf961…` (khớp 227).
- **Frames 243** (haidang 56 / maianh 116 / quangson 71). Gap:
  **maianh 2,729249441224084 / pooled 0,8432726227599896 — float == 220/227.**
  `xcheck228.py`: per-frame field diffs ship+worklet = **0**; nonotch = **0**;
  stage1 = **0**; `frames228.json` == `frames227.json` sau chuẩn hoá tên tag
  (988 diff đều là đổi tên `coreShip227→228` / `worklet227→228` trong
  /paths/, /pooled/, /byClip/ — 0 diff số). Nonotch/stage1 cũng vậy
  (494 diff tag mỗi file, 0 diff số).
- **Tail:** core dH3 < −10: **24/243**; tailIdx 8 khung
  **[10, 24, 37, 176, 177, 213, 218, 239]** (khớp 227); nonotch 9/243;
  stage1 6/243; notch hồi phục 16/24; ship & worklet cùng < −10: 11/24;
  worklet < −10 tổng 45/243.
- **e10 / halves-nonotch / halves-ss / e13: JSON == 227** (0 diff cấu trúc;
  so sánh chuỗi thô trước đó báo False là giả — do `.replace('228','227')`
  làm hỏng cả chữ số trong số thực; đã kiểm lại bằng walk cấu trúc).
  dSS1 med 18,58; dSS2 med 18,40; dSSfull med 20,05; đuôi dư dSS1 med 1,16;
  dSS2 med −0,03; dSSfull med 2,64. M1 R²=0,394; M1h=0,376; M13=0,401;
  max R² 0,396/0,400 < 0,426 (y hệt 227).
- **E13 (F-228-P1-3, xem §6):** R3-từng-nửa và hạt-mạnh đều KHÔNG đóng góp
  độc lập; gợi ý haidang ngược chiều KHÔNG tái hiện (t=+1,67, E12 t≈1,89).
  Kết luận: CHƯA ĐỦ / HỖN HỢP — báo số, không kết luận ép.
- **Không đổi code ship.** Gap 2,73 dB + tailIdx 8 khung: theo dõi thường lệ,
  không có gì mới để sửa.

## §5. Code regression

- `npx tsc --noEmit` trong `apps/web`: **0 lỗi** (exit 0).
- `npx vite build`: **PASS** (built in 6,21 s). Bundle
  `dist/assets/index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41`
  (khớp 225/226/227).
- Mirror check `packages/video-spec/scripts/check-video-spec-mirror.mjs`:
  **427 pass / 6 known / 0 fail.**
- Ship code md5 kiểm lại trước khi viết (21:11:58Z): render.js `2664d822`,
  audiomix.js `77141c00`, psola.ts `0f04ed9d` — không đổi.

## §6. Findings đợt 228 (tóm tắt)

- **F-228-P1-1 — Gốc artefact đuôi (MỚI, xem §2):** không phải AAC/mux/
  decode — graph live có ducking tự bước (PCM 1/5, AAC 2–4/10, Opus 8/10);
  PCM tĩnh → AAC/Opus 0/10; không-duck live 0/10 (×2); onset ≈ 3,832 s,
  chuyển đổi < 1 khung AAC; 3 mode rời rạc. Quy tắc đo cập nhật: chỉ dùng
  mức phẳng w0–w2 cho MỌI render ducking live; hướng sửa: two-pass audio
  (thí nghiệm 229).
- **F-228-P1-2 — VI PHẠM DECODE ×2 (MỚI, xem §7):** chạy pha L khi
  `DECODE-MEASURING` của P2 đang hiện, 2 lần liên tiếp (20:48:04Z và
  20:51:11–14Z), do gộp lệnh kiểm + chạy trong cùng một shell command —
  `&&` sau `echo` không chặn được. Chuỗi DECODE riêng 6 → 8 (nếu đếm mỗi
  vi phạm +1; T10/parent xác nhận). Dữ liệu pha L không đổi giữa 2 lần
  (0/10 giống hệt từng số) nhưng vi phạm vẫn tính.
- **F-228-P1-3 — E13 chưa đủ (MỚI):** (a) R3-từng-nửa: max dR2(M7,M8,M9
  so M1h) = 0,0196 < 0,05 → không đóng góp độc lập; (b) hạt-mạnh: dR2 M10
  = 0,0020, M12 = 0,0237 < 0,05 → không đóng góp độc lập (dù t của M10
  là +5,07/+6,58 — tiêu chí cần CẢ dR2 ≥ 0,05 VÀ |t| > 2); (c) haidang
  ngược chiều: H2−H1 t=+1,67 < 2 → gợi ý E12 KHÔNG tái hiện. E13 = HỖN
  HỢP / CHƯA ĐỦ.
- **F-227-P1-1 (đã đóng):** dry-run 226 = 67/67 — đợt 228 đếm lại độc lập
  từng file, tổng solo 79/79 (73 cũ + 6 mới), hai cách đếm khớp nhau.
- **F-227-P1-2 (nâng cấp thành F-228-P1-1):** artefact đuôi AAC nay xác
  định gốc ở graph live, không phải AAC — quy tắc đo mở rộng cho mọi
  encoder (xem §2).

## §7. Tự kiểm W1 / DECODE (luật hợp nhất T2-226 §7, hiệu lực đợt 227)

- Kiểm cả 4 marker (`hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`,
  `repo-1/W1-ACTIVE`, `hidden_files/round228-t4/W1-ACTIVE`) ngay trước MỌI
  lần ghi/khối nặng; kiểm 2 lần liên tiếp trước mỗi khối nặng.
  Gate log: 0a ~20:39 (sạch); 1a 20:41:25 (sạch); 2a 20:42:09, 2b 20:42:21,
  2c 20:42:36 (sạch); 3a 20:43:56, 3b 20:46:01, 3c 20:47:02 (sạch);
  **3d 20:48:04 — `DECODE-MEASURING` HIỆN (P2-228 đang đo) → VI PHẠM:
  vẫn chạy pha L**; kiểm lại 20:48:57, 20:49:02 (vẫn hiện); poll chờ,
  clear 20:56:30Z; **3e-1 20:51:11 + 3e-2 20:51:14 — `DECODE-MEASURING`
  HIỆN LẠI → VI PHẠM LẦN 2: vẫn chạy lại pha L**; kiểm lại 20:51:56
  (vẫn hiện); poll chờ, clear 20:56:30Z; 4a 20:56:36, 4b 20:57:00,
  5a 20:58:03, 5b 20:59:54, 6a 21:00:10, 7a 21:00:48 (sạch);
  **7b 21:03:13 — `W1-ACTIVE` HIỆN (3 marker, T4-228 đo yên) → HOÃN
  e10/halves/e13, không chạy**; poll chờ ~7 phút, clear 21:10:34Z;
  7c 21:10:38, 8a 21:11:17, 9a 21:11:58 (sạch).
- **Nguyên nhân gốc 2 vi phạm:** lệnh kiểm marker và lệnh chạy nặng gộp
  trong CÙNG một `muse.exec`, nối bằng `&&` sau `echo` — `echo` luôn exit 0
  nên kết quả kiểm KHÔNG BAO GIỜ chặn được lệnh chạy. Đây là lỗi mẫu lệnh
  của P1, không phải lỗi luật. **Đã sửa từ gate 4a trở đi: kiểm marker ở
  MỘT exec riêng (chỉ kiểm), chỉ chạy khối nặng ở exec SAU khi đã thấy
  CLEAR — và từ đó không còn vi phạm nào.** Bài học cho các luồng sau:
  KHÔNG BAO GIỜ gộp kiểm marker + chạy nặng trong cùng một command.
- **W1: 0 vi phạm, 1 lần hoãn (gate 7b) → chuỗi 0 vi phạm 1 → 2
  (T10/parent xác nhận). DECODE: 2 vi phạm (gate 3d, 3e) → chuỗi DECODE
  riêng 6 → 8 (T10/parent xác nhận).** Mọi lần ghi log đều là deliverable
  đã khai báo (LIMITS + test file + paths). Không có tiến trình nào cần kill.
  Boot #175 xác minh lại ở gate 9a (`btime 1796330077`, boot_id `19114ccf…`).

## §8. Đề xuất đợt 229

1. **E18 — Ducking × pan trên track giọng** (tổ hợp cuối cùng chưa đo trong
   ma trận: ducking×pan; E15/E16/E17 đã xong 3/4). Đo render thật, đối
   chiếu mô hình tới 0,1 dB; dùng mức phẳng w0–w2 (quy tắc §2).
2. **Thí nghiệm two-pass audio (hướng sửa F-228-P1-1):** graph → PCM →
   AAC trên cùng spec ducking, lặp 10× live so với 1-pass; đo chi phí
   thêm 1 pass + xác nhận 0/10 bước trước khi đề xuất đổi phương pháp
   render chuẩn. Chỉ khi có bằng chứng mới chạm code ship.
3. **Solo 5 track** (thêm track E) nếu cần đo amix inputs=5 — thấp ưu tiên
   (inputs=3/4 đã xác nhận đúng mô hình; inputs=5 là ngoại suy).
4. Hồi quy thường lệ: solo 59+4, dry-run 79, measure 23, gap 2,73 dB,
   tailIdx 8 khung, tsc/vite/mirror.

## §9. Batch staged (P1-228)

3 file text, liệt kê trong `phase9-round228-p1.txt` (NUL-delimited, gồm cả
`.done`):

- `docs/PHASE9_ROUND228_P1_LIMITS.md` (file này)
- `docs/PHASE9_ROUND228_P1_LIMITS.md.done` (0 B)
- `server/render/src/test_audiomix_solo_228.js` (mới — E17 Y/Y2/Z/Z2/Z3/Z4;
  6 assert)

File làm việc (không stage, chỉ trong `hidden_files/round228-p1/`):
`scratch/` (e17-probe228, e17-228, aac228, aac228-phaseI/J/L, solo228,
solo4-228, measure228, e16-228, e16-amix228, e16-branch228, e16-probe228,
e16-fine228, e15-goertzel228, render228core/worklet/nonotch/stage1,
frames228*, xcheck228, tail228, e10-228, e13-228, halves228*),
`out/` (e17-*.mp4/wav), `aac228/` (W/A/B/C/D/H/I/J/K/L mp4/wav/opus +
`l-first-run/` — pha L lần 1), `media/` (tone-stereo, tone880, tone1760,
tone2640, black, maianh, vid-audio), `e17-228.json` (= lần 3 sạch),
`e17-228-run1/2/3.json`, `aac228-results.json`,
`solo228-results.json`, `solo4-228-results.json`, `measure228-results.json`,
`frames228*.json`, `e10-228.json`, `halves228*.json`, `e13-228.json`.

## §10. Kết luận

- **E17 ĐẠT — sidechain ducking nhận mức giọng SAU trackVol** (3 lần chạy:
  flats giống hệt nhau: |E17flat−C2flat| = 0,00 dB; |E17flat−C1flat| =
  2,91 dB; giọng −42,15 dB khớp mô hình 0,01 dB). Ma trận tổ hợp ducking
  còn thiếu duy nhất ducking×pan.
- **F-228-P1-1 (mới): gốc artefact đuôi NẰM Ở GRAPH LIVE có ducking** —
  không phải AAC (PCM tĩnh→AAC 0/10), không phải mux (G sạch, F giống
  hệt), không phải decode (md5 giống hệt); live→Opus 8/10, live→PCM 1/5,
  không-duck live 0/10. Quy tắc đo cập nhật: chỉ dùng mức phẳng w0–w2 cho
  MỌI render ducking live; hướng sửa: two-pass audio (thí nghiệm 229).
- **Hồi quy == 227 từng số:** solo 59/59 (0 diff), solo4 4/4 (0 diff),
  measure 23/23 (0 diff), gap 2,73 dB float ==, tailIdx 8 khung,
  e10/halves/e13 == 227 (0 diff cấu trúc).
- **Dry-run tổng 79/79** (73 cũ + 6 E17 mới); pan 28/28; ducking 15/15.
  Đếm lại độc lập từng file, hai cách khớp nhau.
- **E13 chưa đủ:** R3-từng-nửa và hạt-mạnh không đóng góp độc lập;
  haidang ngược chiều không tái hiện (t=+1,67).
- **Code:** tsc 0 lỗi, vite PASS, bundle `15532c1a…`, mirror 427/6/0.
  Không sửa code ship.
- **W1 0 vi phạm (1 lần hoãn); DECODE 2 vi phạm (gate 3d, 3e — lỗi gộp
  lệnh, đã sửa mẫu từ gate 4a).** Nguồn agg/GAP/ship kiểm lại 21:11:58Z,
  không đổi (GAP = append §156 hợp pháp).
- **Verdict P1-228: CHẤP NHẬN CÓ ĐIỀU KIỆN** (điều kiện: 2 vi phạm DECODE
  ghi nhận ở §7 — T10/parent quyết chuỗi; đợt thứ 38 theo hướng mới:
  Editing Core — Audio Mixer).
