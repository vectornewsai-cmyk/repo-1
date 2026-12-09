# PHASE9_ROUND229_P1_LIMITS.md — P1-229 (Audio Mixer: E18 Ducking × Pan + Thí nghiệm Two-Pass Audio)

## §0. Bối cảnh, nguồn gốc, luật dừng

- **Đợt 229** — Editing Core — Audio Mixer, đợt thứ 39 theo hướng mới. Mở lượt cron
  06:35 +07 04/12/2026 (run 261). Hạn cứng 02:35:51Z 04/12/2026; cờ nộp
  trước ~02:00Z.
- **Boot mở đợt: #176** (btime 1796333938 = 21:38:58Z 03/12, boot_id
  `ff7da2af-…`) — xác nhận bởi parent lúc đóng đợt 228 (§14.2-228 (m)).
- **REBOOT GIỮA ĐỢT — boot #177 MỚI lúc 23:50:43Z** (btime 1796341843,
  boot_id `e67a2f23-…`); #176 sống 7.905 s. Reboot xảy ra trong lúc P1
  đang HOÃN chờ DECODE-MEASURING clear (gate 3a) — exec poll sleep 180 s
  của P1 bị giết theo reboot (báo "service restarted"), đó là nạn nhân duy
  nhất: **không pass đo nào bị gián đoạn giữa chừng.** E18 3 lần chạy
  (23:46:38–23:47:51Z) hoàn tất TRÊN #176 TRƯỚC reboot; thí nghiệm
  two-pass (23:58:58Z) + toàn bộ hồi quy/gap/code chạy TRÊN #177 SAU
  reboot. Kiểm lại sau reboot (00:45:23Z): boot hiện tại #177
  (btime 1796341843, boot_id `e67a2f23-…`); không còn tiến trình ffmpeg/
  node nào của P1 chạy dở; e18-229-run1/2/3.json + twopass229-results.json
  nguyên vẹn (3/3 PASS, flats giống hệt; TP 10/10 + OP 10/10 đủ mục) —
  **KHÔNG cần chạy lại pass nào.**
- **Nguồn gốc xác minh lúc mở (~23:41Z) — KHỚP baseline brief:**
  agg-228 `7d049c85` (46.426 B); GAP `PHASE9_GAP_ANALYSIS.md`
  **1.555.669 B / `6eb7fcdf` / 2.926 dòng**.
  **Nguồn gốc kiểm LẠI ngay trước khi viết (00:35:04Z) — THAY ĐỔI HỢP PHÁP
  trong lúc đợt chạy:**
  agg-228 nay **70.124 B / `3bac7015`** — parent đã viết §14.2-228 lúc
  23:53:58Z trong lúc đợt 229 chạy (19 bullet (a)–(s), 552 dòng; quyết then chốt: §14.2-228
  TRỐNG khi parent đọc — **ĐỢT SẠCH THỨ 20**, tổng điền sẵn GIỮ 32;
  parent-228 = **270**; chuỗi DECODE riêng **6 → 9** (đính chính T10:
  thêm F-228-T56-1(1)); W1 chuỗi 1 → 0 (F-228-T7-1 + F-228-T56-1(2)
  VI PHẠM); E-247 ĐÓNG; CA #58 TÍNH, CA #59 KHÔNG TÍNH; OUTAGE mới gap
  max 8.403,727 s, slot-lành 8 → 0; đợt 228 = 13/106/103/102).
  GAP nay **1.567.657 B / `21e7198c` / 2.934 dòng** (+11.988 B / +8 dòng):
  §157 do T01-229 viết tạm theo §14.1 của T10-228 (ghi rõ KHÔNG phải quyết
  parent) + ghi chú đính chính của parent append cuối §157 — parent CHẤP
  NHẬN §157 làm tóm tắt đợt 228 (xem §14.2-228 (r)). Cả hai thay đổi đều
  là append ở cuối file, không phải lật/xoá — KHÔNG có sóng lật mới.
  Ship code: `server/render/src/render.js 2664d822`, `server/render/src/audiomix.js
  77141c00`, `apps/web/src/lib/psola.ts 0f04ed9d` — không đổi so với đợt 228.
- **Luật dừng:** trước MỌI lần ghi/khối nặng đều kiểm lại md5 các nguồn trên
  (GAP: khớp 6eb7fcdf lúc mở, khớp 21e7198c sau §157 + đính chính parent).
  Không tự khôi phục gì. Không dùng MEMORY.md hay AGENTS.md làm nguồn quyết.
- **Giao phẩm đợt này (3 file, xem §9):** LIMITS này + `.done` 0 B cùng tên +
  `server/render/src/test_audiomix_solo_229.js` (mới). **KHÔNG PUSH — chỉ stage.**
- **Lưu ý thủ tục (xem §7):** đợt này có **0 vi phạm W1/DECODE** (4 lần hoãn:
  2 lần W1, 2 lần DECODE — đều chờ clear rồi mới chạy). Một exec poll bị
  gián đoạn do service restart giữa chừng (23:5xZ) — chỉ là lệnh chờ, không
  mất việc, đã kiểm lại marker bằng lệnh mới trước khi chạy tiếp.

## §1. E18 — Ducking × Pan: sidechain nhận mức giọng SAU pan — ĐẠT

**Câu hỏi:** ducking + pan trên track giọng — sidechain nhận mức giọng SAU
pan hay TRƯỚC pan? (Tổ hợp cuối cùng chưa đo trong ma trận: E15 kfvol×
trackVol ✓, E15 ducking×solo ✓, E16 ducking×kfvol ✓, E17 ducking×trackVol
✓, còn lại ducking×pan.)

**Giả thuyết (đọc code TRƯỚC khi đo): SAU pan.** Bằng chứng code:
`render.js:1334–1337` pan áp SAU gain, TRƯỚC adelay trong `buildAudioChain`;
label clip đẩy vào `voiceSeg`; nhánh giọng `amix` → `asplit=2 [dvs][dvo]`
→ `[dvs]` nuôi `sidechaincompress` (`render.js:1424–1432`).
`sidechaincompress` mặc định `link=average, detection=rms` (ffmpeg 8.1.2).

**Probe graph** (`scratch/e18-probe229.mjs`, gate 1a 23:45:21Z): E18
`pan=stereo|c0=0*c0|c1=1*c1` count 1, TRƯỚC `asplit` ✓; `sidechaincompress`
CÓ; `threshold=0.028184` (= 10^(−31/20)) ✓, `mix=0.748811` (= 1−10^(−12/20))
✓; `eval=frame` 0 (phẳng, không keyframe). C1 (pan 0): sidechain CÓ, không
filter `pan=` nào. C2 (pan +1, ducking TẮT): KHÔNG sidechain,
`pan=stereo|c0=0*c0|c1=1*c1` count 1. Z (clip pan +1): pan filter CÓ,
TRƯỚC asplit. Z3 (track pan −1): `c0=1*c0|c1=0*c1`. Z4 (track pan +0.5):
`c0=0.382683*c0|c1=0.92388*c1` (equal-power cos/sin 67,5° — đúng luật).

**Thiết kế:** A nhạc = tone-stereo.wav (440L/660R), B giọng = tone880.wav
(880L/1320R), D = 4 s, không solo. Ducking `{enabled, voiceTrackId:"b",
thresholdDb:-31, ratio:4, attackMs:20, releaseMs:250, duckAmountDb:12}`.
Giọng nền ≈ −24,1 dB peak / −27,1 dB RMS; pan +1 kéo giọng L về 0, R giữ
nguyên.
**Đối chứng:** C1 = TRACK B pan 0 + ducking BẬT (giọng giữa trên ngưỡng →
nhạc duck phẳng ≈ −33,03 cả 2 kênh); C2 = TRACK B pan +1 + ducking TẮT
(nhạc tự do phẳng ≈ −30,12 cả 2 kênh; nhạc không bị ảnh hưởng bởi pan của
B, chỉ bởi ducking).
**Ba kết cục phân biệt được:** (a) SAU pan + link=average: mức sidechain
trung bình giảm 6,02 dB so với giọng giữa → gần như dưới ngưỡng → nhạc
phẳng ≈ C2 cả 2 kênh; (b) TRƯỚC pan: nhạc phẳng ≈ C1 cả 2 kênh;
(c) SAU pan + phát hiện từng kênh: 440L ≈ C2, 660R ≈ C1.

**Kết quả render thật** (`scratch/e18-229.mjs`, 3 lần chạy độc lập; mức phẳng =
median w0–w2 theo quy tắc F-228-P1-1):

| Lần chạy | E18 440L phẳng | E18 660R phẳng | C1 440L/660R phẳng | C2 440L/660R phẳng | E18 w3 440L/660R | C1 w3 440L/660R |
|---|---|---|---|---|---|---|
| 1 (23:46Z) | −30,78 | −30,77 | −33,03 / −33,04 | −30,12 / −30,11 | −31,47 / −31,46 (0,69 dB, không cờ) | −34,55 / −34,56 (BƯỚC, 1,52 dB) |
| 2 (23:47Z) | −30,78 | −30,77 | −33,03 / −33,04 | −30,12 / −30,11 | −31,47 / −31,46 (0,69 dB, không cờ) | −33,71 / −33,71 (0,68 dB, không cờ) |
| 3 (23:47Z) | −30,78 | −30,77 | −33,03 / −33,04 | −30,12 / −30,11 | −30,79 / −30,78 (sạch) | −33,04 / −33,04 (sạch) |

Cả 3 lần: |E18flat − C2flat| = **0,66 dB** cả 2 kênh (≤ 1,0 ✓);
|E18flat − C1flat| = **2,25 / 2,27 dB** (≥ 2,0 ✓). Độ sâu duck
(C2flat−C1flat) = **2,91 / 2,93 dB** (khớp E16/E17: 2,91). Giọng E18
1320R phẳng −30,10 dB (mô hình −30,10 = −24,08 media − 6,02 amix
inputs=2; lệch **0,00 dB**); giọng E18 880L phẳng −127,81 dB (câm — pan +1
triệt L hoàn toàn); giọng C1 880L phẳng −30,10 dB (mô hình −30,10; lệch
**0,00 dB**).

**KẾT LUẬN: sidechain = SAU pan (giả thuyết ĐÚNG). E18 ĐẠT.**
Ma trận tổ hợp ducking nay ĐẦY ĐỦ 4/4: kfvol×trackVol (E15), ducking×solo
(E15), ducking×kfvol (E16), ducking×trackVol (E17), ducking×pan (E18).
**Đính chính tinh tế (ghi rõ, không giấu):** E18 KHÔNG về đúng mức tự do
−30,12 mà còn dư **0,66 dB duck** (cả 2 kênh, giống hệt nhau) — tức sidechain
sau pan vẫn hơi trên ngưỡng (soft-knee 2,83 dB của sidechaincompress +
detector RMS trung bình), không phải "KHÔNG duck hoàn toàn" như dự báo thô.
Duck sụp từ 2,91 dB xuống 0,66 dB (−77%) khi giọng pan cứng sang một bên —
đủ phân biệt dứt khoát với TRƯỚC pan, và loại trừ phát hiện từng kênh
(L/R đối xứng nhau, không tách). Quy tắc đo giữ nguyên: chỉ dùng mức phẳng
w0–w2 cho render ducking (w3 lần 1 của C1 lại bước 1,52 dB — artefact đuôi
tái hiện).

## §2. F-229-P1-1 (MỚI, QUAN TRỌNG) — Two-pass audio KHÔNG triệt artefact đuôi

**Câu hỏi từ F-228-P1-1:** tách encode khỏi graph live (graph → PCM → AAC)
có triệt bước nhảy đuôi không, chi phí bao nhiêu, có nên đưa vào pipeline
render chuẩn không?

**Thiết kế** (`scratch/twopass229.mjs`; cùng spec ducking C1 của E16/E17/E18,
tone 440/660 + 880/1320, ffmpeg 8.1.2; tiêu chí bước Y HỆT đợt 228: fine
0,1 s từ t=2,5, cửa sổ cuối lệch > 1,0 dB so với median phẳng t=2,5–3,2):
- **TP (two-pass, 10 lần):** pass 1 = graph live → PCM wav TƯƠI mỗi lần
  (video → null; đo T2a + kiểm bước TRÊN PCM TRƯỚC khi encode); pass 2 =
  PCM → AAC mp4 (đúng args audio render.js; đo T2b); decode → fine → bước?
- **OP (one-pass đối chứng CÙNG ĐỢT, 10 lần):** graph live → AAC mp4
  (video → null cho T1a so được; + 1 lần full có video libx264 làm tham
  chiếu thời gian render thật); decode → fine → bước?

**Kết quả:**

| Nhánh | Bước | Chi tiết |
|---|---|---|
| TP pass-1 PCM | **6/10** (lần 1, 3, 4, 5, 7, 9) | bước đã nằm trong PCM tươi |
| TP pass-2 AAC cuối | **6/10** (lần 1, 3, 4, 5, 7, 9 — Y HỆT pass 1) | pass 2 giữ nguyên bước, không thêm/không bớt |
| OP one-pass AAC | **6/10** (lần 3, 5, 6, 7, 8, 9) | đối chứng cùng đợt |

- **Mọi lần TP-AAC bước đều đã bước sẵn trong PCM pass 1 (6/6); mọi PCM
  sạch đều ra AAC sạch (4/4).** Pass 2 (PCM tĩnh → AAC) xác định tuyệt đối
  — đúng như pha B đợt 228 (0/10) — nhưng nó chỉ BẢO TOÀN đầu vào, không
  sửa được bước đã có trong PCM.
- **Ba mode rời rạc đợt 228 tái hiện y hệt qua cả hai nhánh:** từng phần
  (−45,15/−25,25; TP-1/5/9 = OP-3), đầy đủ (−94,92/−24,08; TP-3/4 =
  OP-6/7/8/9), nặng (−129,39 PCM → −94,92 AAC; TP-7: PCM −131,04/−129,39).
- **Mức phẳng trung vị (chỉ lần sạch):** TP 440 = −33,04 / 880 = −30,11;
  OP 440 = −33,04 / 880 = −30,11; **lệch TP−OP = 0,00 dB cả hai tần số.**
- **Chi phí:** T2a trung bình 292 ms, T2b 474 ms, tổng two-pass 766 ms;
  T1a one-pass audio-only 655 ms; **thêm +111 ms/lần (+17% audio-only,
  +10% so với render full 1.153 ms)**. OP lần 9 chậm bất thường 1.387 ms
  (tải hệ thống dao động — 12 luồng đợt 229 chạy song song).
- **Tỉ lệ bước đợt này (6/10 cả hai nhánh) cao hơn pha A đợt 228 (2/10):**
  tỉ lệ bước phụ thuộc tải hệ thống theo thời gian (đợt 228 đã ghi nhận
  cụm theo thời gian ở pha I/J) — đối chứng OP cùng đợt mới là so sánh
  hợp lệ, và nó cho **6/10 = 6/10, không cải thiện**.

**KẾT LUẬN: two-pass KHÔNG triệt artefact đuôi — KHÔNG đề xuất đưa vào
pipeline render chuẩn.** Artefact đã nằm trong PCM ngay từ pass 1 (graph
live → PCM bước 6/10 đợt này, 1/5 đợt 228); encode lại từ PCM tĩnh chỉ
tránh được bước do encoder/mux gây ra — mà bước đó vốn đã không tồn tại
(pha B/C đợt 228: 0/10). Chi phí +111 ms/lần đổi lấy 0 cải thiện là không
đáng. **Hướng sửa thật vẫn phải ở graph live:** đệm nhánh nhạc đã duck
trước amix cuối (`aresample`/`apad`/`afifo`) hoặc bù delay
sidechaincompress — chỉ nhận nếu lặp 10× live sạch. Đề xuất thí nghiệm
đợt 230 (xem §8.2). **KHÔNG sửa code ship đợt này.**

## §3. Hồi quy solo / dry-run / measure — == 228 từng số

- **Solo render 59/59 PASS** (`scratch/solo229.mjs`, gate 5a 00:04:26Z).
  `solo229-results.json` == `solo228-results.json`: 59 key, **0 diff**.
  Solo đơn ≈ −24,1 dB; amix 2 input ≈ −30,1 dB; kfvol ramp 8,2 dB;
  probe F-224-P1-1 −42,2 dB đúng mô hình.
- **STRETCH solo 4 track — 4/4 PASS** (`scratch/solo4-229.mjs`, gate 5b
  00:09:35Z). `solo4-229-results.json` == 228: **0 diff**.
  s-soloD: D −24,1; A/B/C mất. s-soloABCD: cả 8 kênh −36,1.
  s-soloABC: A/B/C −33,6; D mất. s-soloABD-trackVolD: A/B −33,6;
  D −39,6; C mất.
  (Lưu ý thủ tục: lần chạy đầu báo thiếu `measure4-229.py` — file này có
  trong scratch 228 nhưng không nằm trong danh sách copy ban đầu của đợt
  này; đã copy từ 228 sang (sed 228→229) rồi chạy lại, 4/4 PASS. Không
  ảnh hưởng số liệu.)
- **Dry-run 85/85** (gate 4c 00:01:31Z): `test_audiomix_solo_213.js` 11/11;
  214–225: 4/4 × 12; **226: 8/8**; **227: 6/6**; **228: 6/6**; **229: 6/6**
  (Y/Y2/Z/Z2/Z3/Z4 E18 mới — xem header file test).
  `test_audiomix_pan_212.js` 28/28; `test_ducking.js` 15/15.
  **Kiểm đếm độc lập từng file (bài học F-227-P1-1):** tổng solo 85 =
  11 + 4×12 + 8 + 6 + 6 + 6 theo cả (i) số `ok()` tĩnh trừ định nghĩa cộng
  vòng lặp (pan: 22 site, 1 site trong vòng 7 lần → 28; ducking: 13 site,
  2 site trong vòng 2 lần → 15) và (ii) tổng số pass in ra khi chạy thật —
  hai cách khớp nhau từng file.
  (Lưu ý thủ tục: lần chạy đầu của test 229 có Z2 FAIL — assert kiểm
  pan-trước-asplit trong khi ducking TẮT thì graph không có asplit; đó là
  lỗi assert của test, không phải lỗi code ship — đã sửa assert (bỏ điều
  kiện asplit ở Z2, như mẫu Z2 của 228), chạy lại **6/6**.)
- **Measure 23/23** (`scratch/measure229.mjs`, gate 5b 00:09:35Z).
  `measure229-results.json` == `measure228-results.json`: 23 key, **0 diff**.
  s0 −27,11/−27,13; s3 ramp 8,2 dB; kftv −33,87/−35,88/−38,45/−42,11;
  kftv025 −39,93/−41,92/−44,48/−48,14; p±05 LR ±7,66–7,70; m0 −22,13.

## §4. Gap voicefx — 2,73 dB không đổi; tailIdx 8 khung không đổi; E13 chưa đủ

- **Render core 3/3 IDENTICAL với ship205** (gate 6a 00:12:38Z):
  haidang md5 `15461234…`, maianh `9caa2306…`, quangson `240efb77…`.
  **Worklet 3/3 IDENTICAL với ship204:** `cb320fed…`, `4383dfca…`, `f4fdaa6f…`.
  Nonotch: `dafbbe8b…`, `54a188de…`, `f4f1d674…`. Stage1: `5b299bf6…`,
  `3edf29e7…`, `70edf961…` (khớp 228).
- **Frames 243** (haidang 56 / maianh 116 / quangson 71). Gap:
  **maianh 2,729249441224084 / pooled 0,8432726227599896 — float == 228.**
  `xcheck229.py`: per-frame field diffs ship+worklet = **0**; nonotch = **0**;
  stage1 = **0**; `frames229.json` == `frames228.json` sau chuẩn hoá tên tag
  (pooled/byClip/gap/frames đều ==); nonotch/stage1 cũng vậy (chỉ khác
  chuỗi tag `POOLED coreNoNotch229` / `POOLED stage1-229` so với `…228` —
  0 diff số).
- **Tail:** core dH3 < −10: **24/243**; tailIdx 8 khung
  **[10, 24, 37, 176, 177, 213, 218, 239]** (khớp 228); nonotch 9/243;
  stage1 6/243; notch hồi phục 16/24; ship & worklet cùng < −10: 11/24;
  worklet < −10 tổng 45/243.
- **e10 / halves-nonotch / halves-ss / e13: JSON == 228** (0 diff cấu trúc
  sau chuẩn hoá tên tag 229→228).
  dSS1 med 18,58; dSS2 med 18,40; dSSfull med 20,05; đuôi dư dSS1 med 1,16;
  dSS2 med −0,03; dSSfull med 2,64. M1 R²=0,394; M1h=0,376; M13=0,401;
  max R² 0,396/0,400 < 0,426 (y hệt 228).
- **E13 (F-228-P1-3, xem §6):** R3-từng-nửa và hạt-mạnh đều KHÔNG đóng góp
  độc lập; gợi ý haidang ngược chiều KHÔNG tái hiện (t=+1,67, E12 t≈1,89).
  Kết luận: CHƯA ĐỦ / HỖN HỢP — báo số, không kết luận ép.
- **Không đổi code ship.** Gap 2,73 dB + tailIdx 8 khung: theo dõi thường lệ,
  không có gì mới để sửa.

## §5. Code regression

- `npx tsc --noEmit` trong `apps/web`: **0 lỗi** (exit 0).
- `npx vite build`: **PASS** (built in 9,97 s). Bundle
  `dist/assets/index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41`
  (khớp 225/226/227/228).
- Mirror check `packages/video-spec/scripts/check-video-spec-mirror.mjs`:
  **427 pass / 6 known / 0 fail.**
- Ship code md5 kiểm lại trước khi viết (00:35:04Z): render.js `2664d822`,
  audiomix.js `77141c00`, psola.ts `0f04ed9d` — không đổi.

## §6. Findings đợt 229 (tóm tắt)

- **F-229-P1-1 — Two-pass audio KHÔNG triệt artefact đuôi (MỚI, xem §2):**
  graph live → PCM bước 6/10; PCM → AAC giữ nguyên bước 6/6, sạch giữ
  sạch 4/4; one-pass đối chứng cùng đợt cũng 6/10 — không cải thiện; chi
  phí +111 ms/lần (+17% audio-only) đổi lấy 0 cải thiện; mức phẳng hai
  nhánh lệch 0,00 dB. **KHÔNG đề xuất đưa two-pass vào pipeline.** Hướng
  sửa thật: đệm nhánh nhạc đã duck trước amix cuối (thí nghiệm 230).
- **F-228-P1-1 (đã có hướng sửa, nay có kết luận):** artefact đuôi nằm ở
  graph live có ducking — two-pass không phải đáp án; quy tắc đo giữ
  nguyên: chỉ dùng mức phẳng w0–w2 cho MỌI render ducking live.
- **F-228-P1-2 (đính chính chuỗi — theo §14.2-228 (r) bản parent):** chuỗi
  DECODE riêng đợt 228 là **6 → 9** (không phải 6 → 8 — thêm F-228-T56-1(1)).
  Đợt 229: 0 vi phạm mới → chuỗi **GIỮ 9** (xem §7).
- **F-228-P1-3 (E13 chưa đủ — GIỮ NGUYÊN):** số liệu đợt 229 == 228 từng
  số; không có bằng chứng mới.
- **F-227-P1-1 (đã đóng):** dry-run tổng 85/85 (79 cũ + 6 E18 mới), đếm lại
  độc lập từng file, hai cách khớp nhau.
- **F-227-P1-2 (đã nâng cấp thành F-228-P1-1, nay có kết luận F-229-P1-1):**
  artefact đuôi graph live — two-pass loại trừ, còn lại hướng đệm nhánh.

## §7. Tự kiểm W1 / DECODE (luật hợp nhất T2-226 §7, hiệu lực đợt 227)

- Kiểm cả 4 marker (`hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`,
  `repo-1/W1-ACTIVE`, `hidden_files/round229-t4/W1-ACTIVE`) ngay trước MỌI
  lần ghi/khối nặng; kiểm marker ở MỘT exec RIÊNG (chỉ kiểm), chỉ chạy khối
  nặng ở exec SAU khi đã thấy CLEAR — mẫu đã sửa từ đợt 228 gate 4a.
  Gate log: 0a ~23:41 (sạch, baseline); 1a 23:44:27 (sạch, probe E18);
  2a 23:46:38, 2b 23:47:16, 2c 23:47:51 (sạch, E18 lần 1/2/3);
  **3a 23:49:19 — `DECODE-MEASURING` HIỆN (P2-229 đang đo) → HOÃN thí
  nghiệm two-pass, không chạy**; poll 23:52:00, 23:54:09, 23:56:43,
  23:58:39 (vẫn hiện); clear 23:58:51; **3b 23:58:58 (sạch)** — chạy
  twopass229; 4a 23:59:47 (sạch, viết test 229); 4b 00:00:49 (sạch, chạy
  test 229); 4c 00:01:31 (sạch, dry-run suite); 5a 00:04:26 (sạch, solo 59);
  5b 00:09:35 (sạch, solo4 + measure); 6a 00:12:38 (sạch, render core/
  worklet/nonotch/stage1 + frames); **7a 00:16:10 — `W1-ACTIVE` HIỆN
  (T4-229 đo yên) → HOÃN xcheck/tail/e10, không chạy**; poll 00:18:12
  (vẫn hiện); clear 00:20:18 — chạy xcheck + tail; **7b 00:21:26 —
  `W1-ACTIVE` HIỆN LẠI → HOÃN e10/halves/e13**; poll 00:23:29, 00:25:30,
  00:27:30 (vẫn hiện); clear ~00:29:32 nhưng `DECODE-MEASURING` HIỆN
  (P2-229 đo tiếp) → HOÃN tiếp; poll 00:31:33 (vẫn hiện); clear 00:33:30;
  **7c 00:33:30 (sạch)** — chạy e10/halves/e13; 8a 00:34:02 (sạch,
  tsc/vite/mirror); 9a 00:35:04 (sạch, kiểm nguồn trước khi viết).
  (Một exec poll sleep 180 s bị gián đoạn do service restart ~23:5xZ —
  chỉ là lệnh chờ, không mất việc; đã kiểm lại marker bằng lệnh mới.)
- **W1: 0 vi phạm, 2 lần hoãn (gate 7a, 7b) → chuỗi 0 vi phạm 0 → 1**
  (đợt sạch đầu tiên sau khi đứt ở 228 — tiền lệ đợt 179; chuỗi W1 về 0
  ở 228 theo §14.2-228 (r) bản parent). **DECODE: 0 vi phạm, 2 lần hoãn
  (gate 3a, 7b) → chuỗi DECODE riêng GIỮ 9** (sau đính chính 6 → 9 của
  parent — xem §6). Mọi lần ghi log đều là deliverable đã khai báo
  (LIMITS + test file + paths). Không có tiến trình nào cần kill.
  **Đính chính:** bản LIMITS này trước đây ghi "Boot #176 xác minh lại ở
  gate 9a" — SAI: gate 9a (00:35:04Z) chỉ kiểm md5, không kiểm boot; lúc
  đó boot đã là #177 (reboot 23:50:43Z). Boot #177 xác minh trực tiếp lúc
  00:45:23Z (`btime 1796341843`, boot_id `e67a2f23-…`).

## §8. Đề xuất đợt 230

1. **Thí nghiệm đệm nhánh nhạc đã duck** (hướng sửa F-229-P1-1, thay
   two-pass đã loại trừ): thử `aresample`/`apad`/`afifo` đệm nhánh nhạc
   trước amix cuối, hoặc bù delay sidechaincompress — trên cùng spec
   ducking C1, lặp 10× live; chỉ nhận nếu 0/10 bước. Chỉ khi có bằng
   chứng mới chạm code ship.
2. **Solo 5 track** (thêm track E) nếu cần đo amix inputs=5 — thấp ưu tiên
   (inputs=3/4 đã xác nhận đúng mô hình; inputs=5 là ngoại suy).
3. **E19 — Ducking × pan nửa (±0.5):** đo độ sâu duck theo pan liên tục
   (pan 0 → 2,91 dB; pan +1 → 0,66 dB; kiểm pan +0.5 có nằm giữa không) —
   hoàn thiện đường cong duck-theo-pan, nếu P1-230 còn trong mảng mixer.
4. Hồi quy thường lệ: solo 59+4, dry-run 85, measure 23, gap 2,73 dB,
   tailIdx 8 khung, tsc/vite/mirror.

## §9. Batch staged (P1-229)

3 file text, liệt kê trong `phase9-round229-p1.txt` (NUL-delimited, gồm cả
`.done`):

- `docs/PHASE9_ROUND229_P1_LIMITS.md` (file này)
- `docs/PHASE9_ROUND229_P1_LIMITS.md.done` (0 B)
- `server/render/src/test_audiomix_solo_229.js` (mới — E18 Y/Y2/Z/Z2/Z3/Z4;
  6 assert)

File làm việc (không stage, chỉ trong `hidden_files/round229-p1/`):
`scratch/` (e18-probe229, e18-229, twopass229, measure229, e15-goertzel229,
e16-fine229, solo229, solo4-229, measure229.py, measure4-229.py,
render229core/worklet/nonotch/stage1, frames229*, xcheck229, tail229,
tail229-nonotch, e10-229, e13-229, halves229*),
`out/` (e18-*.mp4/wav, s0…m+1 mp4/wav), `twopass/` (tp-/op- pcm/mp4/wav),
`media/` (tone-stereo, tone880, tone1760, tone2640, black, maianh, vid-audio),
`ab229/` (ship229/worklet229/nonotch/stage1 m12 wav),
`e18-229.json` (= lần 3 sạch), `e18-229-run1/2/3.json`,
`twopass229-results.json`, `solo229-results.json`, `solo4-229-results.json`,
`measure229-results.json`, `frames229*.json`, `e10-229.json`,
`halves229*.json`, `e13-229.json`.

## §10. Kết luận

- **E18 ĐẠT — sidechain ducking nhận mức giọng SAU pan** (3 lần chạy:
  flats giống hệt nhau: |E18flat−C2flat| = 0,66 dB cả 2 kênh;
  |E18flat−C1flat| = 2,25/2,27 dB; giọng 1320R −30,10 dB khớp mô hình
  0,00 dB; 880L câm −127,81 dB). Ma trận tổ hợp ducking nay ĐẦY ĐỦ 4/4.
  Còn dư 0,66 dB duck do soft-knee — ghi rõ, không giấu.
- **F-229-P1-1 (mới): two-pass audio KHÔNG triệt artefact đuôi** —
  PCM pass 1 bước 6/10, AAC cuối 6/10 y hệt, one-pass đối chứng 6/10;
  chi phí +111 ms/lần vô ích; **KHÔNG đề xuất đưa vào pipeline.**
  Hướng sửa thật: đệm nhánh nhạc đã duck (thí nghiệm 230).
- **Hồi quy == 228 từng số:** solo 59/59 (0 diff), solo4 4/4 (0 diff),
  measure 23/23 (0 diff), gap 2,73 dB float ==, tailIdx 8 khung,
  e10/halves/e13 == 228 (0 diff cấu trúc).
- **Dry-run tổng 85/85** (79 cũ + 6 E18 mới); pan 28/28; ducking 15/15.
  Đếm lại độc lập từng file, hai cách khớp nhau.
- **E13 chưa đủ:** R3-từng-nửa và hạt-mạnh không đóng góp độc lập;
  haidang ngược chiều không tái hiện (t=+1,67).
- **Code:** tsc 0 lỗi, vite PASS, bundle `15532c1a…`, mirror 427/6/0.
  Không sửa code ship.
- **W1 0 vi phạm (2 lần hoãn), chuỗi 0 → 1; DECODE 0 vi phạm (2 lần hoãn),
  chuỗi GIỮ 9** (sau đính chính 6 → 9 của parent ở §14.2-228 (r)).
  Nguồn agg/GAP/ship kiểm lại 00:35:04Z: agg-228 = bản parent §14.2
  (70.124 B / `3bac7015`), GAP = §157 + đính chính parent
  (1.567.657 B / `21e7198c`) — thay đổi hợp pháp, không sóng lật.
- **Reboot giữa đợt:** #176 → #177 lúc 23:50:43Z (trong lúc P1 hoãn chờ
  DECODE); E18 xong trên #176 trước reboot, two-pass + hồi quy trên #177
  sau reboot; không pass nào bị gián đoạn, không cần chạy lại (xem §0).
- **Verdict P1-229: CHẤP NHẬN** (đợt thứ 39 theo hướng mới:
  Editing Core — Audio Mixer).
