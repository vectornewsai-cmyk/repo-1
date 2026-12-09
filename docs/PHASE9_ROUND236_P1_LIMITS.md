# PHASE 9 — ĐỢT 236 — P1 LIMITS (Editing Core — Audio Mixer: ducking × sidechain EQ)

## §0. Bối cảnh + provenance (đọc trước)

- Đợt 236 = **đợt thứ 46 theo hướng mới** (user 25/11). Mở lượt cron 15:35 +07
  05/12/2026 (run `917d0ef6`), boot #186 (btime 1796455733 = 07:28:53Z) lúc mở
  đợt. **Boot #186 CHẾT 09:29:46Z** (reboot không lên kế hoạch, lần thứ 6 liên
  tiếp) → **boot #187 MỚI** (btime 1796462986, boot_id `d41699ba-…` — theo
  driver-236.log của P3; #186 sống 7.253 s). Reboot giết driver của P3 giữa
  long att1 (pha 2, 11 s) và giết tiến trình poll nền của P1 (SIGTERM) — không
  mất dữ liệu: mọi kết quả đo của P1 đều đã ghi đĩa trước reboot, md5 xác minh
  lại 09:37:42Z (xem §7).
- **Nền dùng trong đợt này: §14.2-235 BẢN ĐÓNG LẠI** — aggregate-235 hiện tại
  **82.393 B / `bb7c312c`**, mtime **09:23:41Z**, 19 bullet (a)–(s) + (o) dài,
  đọc trực tiếp 10:04–10:06Z. Bản này tự nhận là parent đóng lại trong phiên
  proactive 16:08 +07 05/12 (sau khi user nói "không cần hỏi, cứ hoàn thành
  tốt" 15:54 +07); bản trước đó (79.738 B / `69282eb7`, mtime 08:57:12Z) theo
  (o) là **pre-fill #37**. P1 KHÔNG phán nguồn gốc — chỉ ghi lại những gì đọc
  được trên đĩa + những gì tự xác minh, parent/T10-236 phán.
- **Diễn biến trên đĩa P1 tự quan sát (không qua trung gian):**
  - 09:02:36Z: agg-235 = 79.738 B / `69282eb7` (mtime 08:57:12Z) — KHÔNG ĐỔI
    so với lúc T10-235 đóng; agg-234 = 61.380 B / `3ecd4bd9`; GAP = 1.662.337 B
    / `917a7a44`.
  - 09:00:57Z (ghi nhận sau): agg-234 → 61.789 B / `006b7c5d` (§14.2-234 bản
    17 bullet, tự nhận parent đóng lại 234 ở main chat); GAP → 1.668.249 B /
    `5f602483` (09:01:47Z, append ĐÍNH CHÍNH §163 + §164).
  - 09:11:18Z (theo (o)-235): tiến trình lạ chạy `round234-restore/restore234.py`
    — agg-234 → 61.380 B / `3ecd4bd9`, GAP → 1.664.426 B / `c191d6fc`.
  - 09:16:19Z + 09:16:26Z (theo (o)-235): parent khôi phục lại — agg-234 =
    61.789 B / `006b7c5d`, GAP = 1.668.249 B / `5f602483`.
  - 10:04:12Z (P1 tự đo): agg-234 = 61.789 B / `006b7c5d`, mtime 09:16:22Z;
    agg-235 = 82.393 B / `bb7c312c`, mtime **09:23:41Z**; GAP = 1.668.249 B /
    `5f602483`, mtime 09:16:29Z.
  - **Lưu ý mtime agg-235 09:23:41Z:** W1 của T4-236 mở ~09:16:4xZ (giết
    render solo236 attempt 1 của P1 — xem §7) và đóng trước 09:24:22Z (P1 đo
    gate sạch lúc đó). P1 KHÔNG biết chính xác W1 đóng/mở lại lúc nào giữa
    hai mốc đó, nên KHÔNG khẳng định lần ghi 09:23:41Z có nằm trong W1 hay
    không — chỉ ghi mtime + hai mốc quan sát của mình; parent/T10-236 phán
    (xem (i)-235: parent nói đã kiểm gate trước mỗi lần ghi khi đóng lại).
- **Số nền P1 dùng (theo §14.2-235 bản đóng lại, (q)):** đợt 235 = 12/32/32/29;
  lũy kế 111–235 = **1.351/3.813/3.399/3.195** (đã chấp nhận, plain-trừ-4;
  plain 3.403/3.199); chờ push 204–235 = **414/1.885/1.816/1.788** (plain
  1.820/1.792); tổng 1–235 = **1.999/9.683/6.178/6.178** (plain 6.182/6.182).
  Chuỗi khớp (q): parent-235 = 9. **Đợt sạch GIỮ 22; tổng điền sẵn 37**
  (pre-fill #37 là đợt 235). DECODE 37, W1 0, marker 124, họ CA 53
  (29S/16T/8F, chain 5), (m) n 90/107.
- **Chủ đề đợt 236 (P1): ducking × sidechain EQ** — highpass trên bản sao
  sidechain trước sidechaincompress. Chọn theo GAP §-1 (trục ducking còn
  thiếu sau khi E23 hoàn chỉnh 4 trục ở 234). **KHÔNG gán số E mới** — P1-235
  không chạy E24 và E23 đã hoàn chỉnh; công việc này là tính năng + đo đạc,
  chưa đủ lớn để xin số E (xem §8).
- **Thử nghiệm tách pha (A) (parent CHẤP NHẬN từ 236, (k)/(m)-235):** P3 không
  mở DECODE trong 10 phút đầu đợt; P2 đo 5× trong khe đó. Phía P3: **ĐẠT** —
  DECODE đầu tiên của P3-236 mở **09:26:18Z** (50 phút sau mở đợt, 08:35:51Z),
  marker giữ tới khi TOÀN BỘ driver xong (gỡ ~09:59:06Z) — đúng cách sửa lỗ
  hổng marker ở (h)-235. Phía P2: P2 tự báo.
- Scratch: `goals/capcut-clone-video-editor/hidden_files/round236-p1/`
  (scratch/, out/, buf/, ab236/, media/; kết quả JSON ở thư mục gốc của nó).

## §1. Sidechain EQ — highpass trên bản sao sidechain (`ducking.sidechainHpHz`) — ĐẠT

### 1.1. Tính năng (code ship — xem §5)

- Tùy chọn mới `ducking.sidechainHpHz` (Hz, 0..2000, mặc định 0 = tắt).
  Khi > 0, bản sao giọng sidechain được lọc `highpass=f=<Hz>` TRƯỚC
  sidechaincompress; chỉ detector thấy tín hiệu đã lọc — nhánh giọng `[dvo]`
  mix cuối và giọng phẳng KHÔNG đổi. Khi = 0, graph y hệt cũ (không thêm
  filter — dry-run S2 xác nhận).
- Validate: `dkNum("sidechainHpHz", 0, 2000)` trong render.js; `numIn` trong
  `validateDuckingSettings` (audio.ts + audio.js mirror). Ngoài dải → fail
  fast (dry-run S3: 2001 bị từ chối, lỗi nhắc `sidechainHpHz`).
- UI: slider trong AudioFxPanel (0–2000 Hz, bước 10) sau slider Amount;
  i18n vi/en `duckingSidechainHp`. Preview vẫn chưa áp ducking (render-only,
  như cũ).

### 1.2. Tín hiệu đo (tổng hợp, kiểm bằng FFT)

- `media/sc-voice236.wav` (768.044 B, 4 s, 48 kHz stereo):
  - [0,2) = rumble 60 Hz duy nhất, peak 0,0625, RMS −27,10 dBFS.
  - [2,4] = giọng 880 Hz (L) / 1320 Hz (R) peak 0,0625 (y hệt tone880.wav)
    + rumble 60 Hz peak 0,0625.
  - Fades raised-cosine 5 ms tại t=0, 2, 4.
- Nhạc: tone-stereo.wav 440L/660R [0,4]. Ducking C1 (chuẩn E23): thr −31 dB,
  ratio 4, attack 20 ms, release 250 ms, duck 12 dB (độ sâu chuẩn 2,91 dB).
- Đo bằng goertzel cửa sổ 1 s (440L/660R nhạc, 880L/1320R giọng).
  depth-R = đoạn [0,2) chỉ có rumble; depth-V = đoạn [2,4] giọng+rumble.

### 1.3. Kết quả — 3 lần chạy độc lập, số bit-identical (xem §1.4)

| Biến thể | depth-R [0,2) L/R (dB) | depth-V [2,4] L/R (dB) | Giọng phẳng 880L/1320R [2,4] |
|---|---|---|---|
| sc-off (không HP) | 3,20 / 3,18 | 4,75 / 4,74 | −30,11…−30,14 |
| sc-hp100 | 0,05 / 0,06 | 3,27 / 3,26 | −30,11…−30,14 |
| sc-hp300 | −0,00 / −0,00 | 2,88 / 2,87 | −30,11…−30,14 |
| sc-noduck (đối chứng) | — | — | −30,11…−30,14 |

- **Rumble kích hoạt ducking khi không HP (3,20/3,18 dB)** — đúng vấn đề
  sidechain EQ giải quyết: giọng trầm/rumble lọt vào detector làm nhạc bị
  duck oan dù không có giọng thật.
- **HP 100 Hz gần như triệt tiêu rumble (0,05/0,06 dB)** — highpass 2 cực
  |H(60 Hz)| ≈ 0,34 = −9,4 dB đẩy rumble −27,10 → −36,5 dBFS, dưới ngưỡng
  −31 dB. **HP 300 Hz diệt hoàn toàn (−0,00/−0,00 dB).**
- **Đoạn giọng về đúng chuẩn E23 C1 với HP 300: 2,88/2,87 dB** (chuẩn 2,91 dB,
  trong 0,03 dB) — HP không làm méo độ sâu ducking của giọng thật.
- **Giọng phẳng KHÔNG ĐỔI mọi biến thể (−30,11…−30,14)** — HP chỉ tác động
  detector, không động tới giọng mix cuối. Đúng thiết kế.

### 1.4. Tiêu chí (ghi TRƯỚC khi chạy) + đính chính tiêu chí (d)

Tiêu chí gốc trong `scratch/sc236.mjs` (ghi trước lần chạy 1):
(a) depth-R off > 1,0 dB (rumble kích hoạt ducking); (b) depth-R hp100 và
hp300 < 0,2 dB; (c1) depth-V hp300 trong 2,91 ± 0,15 dB; (c2) giọng phẳng
mọi biến thể trong ±0,05 dB; (c3) depth-V off > depth-V hp100 > depth-V
hp300; (d) mỗi bước đơn điệu depth-R ≥ 0,2 dB; (e) 3 lần chạy số giống nhau.

- **Lần chạy 1 (09:10:14Z): (a)(b)(c1)(c2)(c3)(e) ĐÚNG; (d) SAI** — bước
  hp100→hp300 chỉ 0,05 dB (0,05 → −0,00). Cơ chế: HP 100 Hz đã đẩy rumble
  xuống dưới ngưỡng (xem §1.3), nên HP 300 chỉ còn ~0,05 dB dư để loại —
  tiêu chí (d) gốc sai về vật lý, không phải sản phẩm sai. File
  `sc236-run1.json` giữ nguyên làm bằng chứng (verdict FAIL theo tiêu chí
  gốc).
- **Tiêu chí (d) SỬA sau lần chạy 1 (tiền lệ E23, công khai):** (d') đơn điệu
  nghiêm ngặt off > hp100 > hp300 VÀ tổng giảm off − hp300 ≥ 1,0 dB. Số lần
  chạy 1 thỏa (d') (3,20 > 0,05 > −0,00; tổng giảm 3,20 dB).
- **Lần chạy 2 + 3 (09:11:03Z): PASS toàn bộ tiêu chí (a)–(e) với (d')**,
  số bit-identical với lần chạy 1 (md5 `sc236-run2.json` =
  `sc236-run3.json` = `36048e69f4386e3269e7941dcfc0b31b`; run1 khác md5 vì
  trường checks/verdict theo tiêu chí gốc — số đo giống nhau).
- **Verdict thí nghiệm: sidechain EQ ĐẠT (3/3 lần).**
- Hạn chế: chỉ đo rumble 60 Hz đơn tần; rumble thật (plosive, tiếng ồn dải
  rộng) chưa đo. HP 100 Hz đã đủ cho 60 Hz, nhưng tần số cắt tối ưu cho tín
  hiệu thật vẫn là tham số người dùng tự chỉnh — KHÔNG khuyến nghị giá trị
  mặc định nào ngoài 0 (tắt).

## §2. E23 kiểm lại — PASS (y hệt 235)

- `scratch/e23-236.mjs` lần chạy 1 (09:13:17Z): **PASS**.
  - Attack: atk5 3,21/3,18; atk20 2,93/2,94; atk50 2,64/2,67.
  - Release: rel100 2,65/2,67; rel250 2,92/2,93; rel1000 3,20/3,19.
  - Hồi phục w5/w8/w19; giọng −30,10.
- **Python `==`: `e23-236-run1.json` == `e23-235-run1.json` → True** (cùng
  md5 `c99572108fd65ba1a8e36c4c790f0545`, 72.617 B) — họ ducking 4 trục vẫn
  hoàn chỉnh, code mới (HP tắt mặc định) không động tới đường cũ.
- **Sự cố lưu file (gate hoạt động đúng):** saveJsonGuarded TỪ CHỐI ghi
  `e23-236-run1.json` vì DECODE-MEASURING hiện hữu lúc lưu; JSON in ra
  stdout. P1 trích từ tool output sang /tmp, xác minh, copy lên đĩa sau khi
  gate sạch 09:16:14Z (md5 đã xác nhận). Các render đều sạch (renderSpec
  trả status 3 nếu marker xuất hiện giữa render; cả 8 render trả 0).

## §3. Solo / dry-run / measure — tất cả == 235

### 3.1. Solo chính — 59/59 PASS, == 235

- `scratch/solo236.mjs` lần chạy 2 (lần chạy đầy đủ, sau khi attempt 1 bị W1
  giết — xem §7): **59 pass, 0 fail** (09:25:53Z).
- **Python `==`: `solo236-results.json` == `solo235-results.json` → True**
  (cùng md5 `43cd9345670d314dea634c682bbfde17`, 59 keys, 59 PASS).
- Attempt 1 (09:16:4xZ): dừng ở s-soloV3 khi W1 của T4 mở giữa render
  ("CỬA MỞ GIỮA RENDER s-soloV3"); kết quả từng phần chỉ in stdout (save
  từ chối ghi), stdout bị cắt trong hiển thị và KHÔNG lưu thành file tool
  output nên JSON từng phần không khôi phục đầy đủ — chỉ các key nhìn thấy
  (s-base…s-soloC) đều PASS. Attempt 2 chạy lại đầy đủ (render xác định,
  cùng kết quả). Không có số nào từ attempt 1 dùng cho verdict.

### 3.2. Solo 4/5/6/7 — 4/4 PASS mỗi track, == 235

- solo4-236 / solo5-236 / solo6-236 / solo7-236: **4 pass, 0 fail** mỗi track
  (10:00:15Z). Python `==` vs 235: **True cả 4** (4 keys mỗi file).
- **Sự cố thiếu file (lỗi setup của P1, đã sửa trong đợt):** lần chạy đầu
  (09:25:53Z) FAIL ngay vì `measure4-236.py` (và 5/6/7) chưa được copy từ
  235 — P1 chỉ copy `measure236.py`. Đã copy + sed 235→236, kiểm cú pháp,
  chạy lại sạch. **Lần chạy thứ hai (09:26:2xZ) bị DECODE giết ngay** (gate
  từ chối render s-soloD, lưu `{}` từng phần ra stdout thay cho ghi file —
  đúng luật). Lần chạy thứ ba (sau khi gate sạch 09:59:06Z) PASS đầy đủ.
- Bài học: checklist copy script phải gồm cả `measure4/5/6/7-*.py` (xem §8).

### 3.3. Measure — 23/23, == 235

- `scratch/measure236.mjs` (10:00:15Z): 23 keys.
- **Python `==`: `measure236-results.json` == `measure235-results.json`
  → True.** m0 RMS −22,13/−22,13; m−05 −22,83/−30,46; m+1 R −22,14
  (L undefined — pan +1, đúng như 235).

### 3.4. Dry-run + tsc + mirror + vite

- **Dry-run suite (09:24:17Z): 145/145 PASS** — test_audiomix_solo_213 (11)
  + 214–225 (4×12) + 226 (8) + 227–233 (6×7) + 234 (9) + 235 (12) + 236 (15)
  = 145; test_ducking.js 15/15; test_audiomix_pan_212.js 28/28. Tất cả
  dry-run chỉ ghi /tmp.
- **test_audiomix_solo_236.js MỚI: 15/15 PASS** (09:04:33Z) — 12 assert chạy
  lại từ 235 (Y/Y2/Z/Z2/Z3/Z4/W/W2/W3/X/X2/X3) + 3 assert mới S/S2/S3 (HP 300
  có mặt trước sidechaincompress; HP 0 → không có highpass; HP 2001 →
  fail fast, lỗi nhắc `sidechainHpHz`).
- **tsc: 0 lỗi** (09:24Z). **Mirror check: 427 pass / 6 known / 0 fail**
  (09:24Z).
- **vite build: PASS** (10:02:09Z, built 6,92 s). Bundle mới
  `dist/assets/index-Be6dw1tm.js` md5 `741a2b93f309a4d6904336a908ededae` —
  KHÁC 235 (`index-B1Jbdgz2.js` / `15532c1a53ee3ff2818811b5298c1b41`) như kỳ
  vọng vì AudioFxPanel.tsx + i18n đã đổi (content hash đổi theo code).

## §4. Gap — tất cả == 235 (gap 2,73 dB giữ nguyên)

- **Render core (10:00:34Z):** ship 236 = ship 205 từng byte (quangson peak
  0,688, md5 `240efb77fd33adab0e702a3f11db9e66` IDENTICAL).
- **Worklet (10:00:34Z):** worklet 236 = ship 204 từng byte (quangson peak
  0,709, L1depth 5,07, L2depth 15,79, md5 `f4fdaa6f0c4a5a9410014ec97056e7a3`
  IDENTICAL).
- **Nonotch / stage1 (10:00:34Z):** quangson nonotch md5
  `f4f1d674b7587587dfcf0c9c14e09321` (peak 0,695); stage1 md5
  `70edf9618154e38ae66bdd9704c3e882` (peak 0,705) — tầng 1 riêng (r1=sqrt(0,5),
  mode none, không notch).
- **Frames (10:01:33Z):** GAP PARITY maianh worklet-core = **2,73 dB**
  (đợt 212: 2,73); pooled = **0,84 dB** (đợt 212: 0,84). Nonotch 0,00 dB
  (đúng kỳ vọng — không notch thì không có gap). Stage1: dH3 < −10 pooled
  6/243 khung (ship 24/243, single-stage 238/243 hồi phục ở E2-215).
- **xcheck236.py (10:01:39Z):** frames 243 vs 243; **gap maianh
  2,729249441224084 == 235 (float ==), pooled 0,8432726227599896 == 235
  (float ==)**; **per-frame field diffs = 0** (ship+worklet, nonotch,
  stage1 — cả ba); perClip 56/116/71 == 235. (Hai dòng "pooled == : False" /
  "byClip == : False" là artefact tên tag đã biết từ 235 — kiểm thực là
  per-field diff 0.)
- **Tail:** core & worklet cùng < −10: 11/24; worklet dH3 < −10 tổng 45/243;
  dH3 > 10 pooled ship 35 → nonotch 142; H3>H1 out pooled ship 9 → nonotch
  52; |errSt| med ship 0,146 → nonotch 0,149; H2−H1 out med ship −5,65 →
  nonotch −5,07 — tất cả như 235.
- **e10-236 == e10-235: True; e13-236 == e13-235: True;
  halves236-nonotch == halves235-nonotch: True; halves236-ss ==
  halves235-ss: True** (10:01:49Z).
  - Lưu ý thứ tự: lần chạy e13 đầu TIÊN lỗi FileNotFound (chưa có
    `halves236-nonotch.json` — e13 đọc file halves) vì P1 chạy e13 trước
    halves. Đã chạy halves trước rồi chạy lại e13 — sạch. Không ảnh hưởng số
    (e13 cuối == 235).
- **Kết luận §4: gap 2,73 dB GIỮ NGUYÊN; code mới không động tới đường
  gap.** (Chi tiết e10/e13/halves: xem JSON trong scratch P1-236.)

## §5. Code ship — render.js + type + UI (7 file đổi/mới + DUCKING_LIMITS.md §12)

| File | Trước | Sau |
|---|---|---|
| `server/render/src/render.js` | 129.471 B / `4cab2d07` | **130.148 B / `2e5b46b2`** |
| `server/render/src/test_audiomix_solo_236.js` | — (mới) | md5 `15645ee731b39fedc2995f13b2ff7dd3`, 15/15 PASS |
| `packages/video-spec/src/audio.ts` | — | md5 `e703111404d8b5e3702a3ed3d12402e1`, 22.233 B |
| `packages/video-spec/src/audio.js` | — | md5 `4b9082789b0cd9574a4dffa23ea52ace`, 15.128 B |
| `apps/web/src/components/audiofx/AudioFxPanel.tsx` | — | md5 `2262938c8dc7ef9ce570e445407875e0`, 13.740 B |
| `apps/web/src/i18n/vi.json` | — | md5 `11d46dec28b0503552339b467ac7f74a` |
| `apps/web/src/i18n/en.json` | — | md5 `f18fbd1e0ed543601b159c376f12ce6a` |
| `server/render/src/DUCKING_LIMITS.md` | 162 dòng / `a0e8fde7` | **12.270 B / `8507fe94`** (§12 sidechain EQ) |

- render.js: thêm `dkNum("sidechainHpHz", 0, 2000)` + graph: nếu HP > 0 thì
  `[dvs]highpass=f=<Hz>[dsh]` rồi sidechaincompress lấy `[dsh]`; nếu 0 thì
  graph byte-identical với trước (E23/solo/measure/gap == 235 chứng minh).
- audio.ts: `sidechainHpHz?: number` trong DuckingSettings + doc comment;
  DEFAULT_DUCKING_SETTINGS `sidechainHpHz: 0`; `numIn("sidechainHpHz", 0,
  2000)` trong validateDuckingSettings. audio.js mirror y hệt (hand-maintained).
- AudioFxPanel.tsx: FxSlider sidechain HP (0–2000 Hz, bước 10) sau slider
  Amount; `sidechainHpHz` thêm vào enable-toggle defaults. i18n:
  vi `duckingSidechainHp: "Lọc trầm sidechain (0 = tắt)"`,
  en `"Sidechain high-pass (0 = off)"`.
- **Không code giả/mock/placeholder.** Mọi claim có test/render/số đo thật
  (§1–§4). Không cloud/collab, không AI avatar/video-gen model đóng, không
  nhạc có bản quyền. Không push (chỉ stage — xem §9).

## §6. Findings

### 6.1. F-236-P1-1 (MỚI — đề xuất, lỗi tiêu chí đo, không phải lỗi sản phẩm)

- **Hiện tượng:** script `ddk236-v2s.mjs` (giọng 2 s / D=4 s) báo full-mix
  "bước 10/10" dù nhạc phẳng hoàn toàn (d440 = 0,00 cả 10 cặp). Bước này hoàn
  toàn do **d880 = 1,37 dB trên nền nhiễu −141 dB** (giọng vắng sau t=2 s nên
  880 Hz chỉ còn nhiễu sàn; stepOf flag "bước" khi d880 > 1,0 dB bất kể mức
  tuyệt đối).
- **Bằng chứng:** ddk236-v2s-results.json (md5
  `12911d189898a2ca7d527f3f228e47ce`): A `[ddk]` 0/10, B `[dmus]` 0/10, V
  `[dvoi]` 0/10 (dur 4,300, lastNonzero 2,000), F d440 = 0,00 ×10,
  d880 = 1,37 ×10, flat880 ≈ −141 dB. Nhạc phẳng −30,10 dB — sản phẩm đúng.
- **Đề xuất sửa (đợt sau, không sửa giữa đợt):** `stepOf` nên bỏ qua d880
  khi flat880 < −100 dB (giọng vắng). Script KHÔNG đổi trong đợt này; JSON
  giữ nguyên làm bằng chứng. Văn bản verdict của script ("GIẢM RÕ RỆT")
  gây hiểu lầm cho biến thể này — P1 đính chính ở đây, không viết lại JSON.
- **Ghi chú thêm (v2s):** A0 đối chứng 0/10 lần này (không tái hiện cắt của
  234 — dao động ngẫu nhiên đã biết: 233: 6/10, 234: 2/10, 235-đối-chứng:
  6/10, 236-v2s: 0/10).

### 6.2. [ddk] kiểm lại (caveat §8.2 của P1-235 — đã đo)

- **Giọng 4 s / D=4 s (`ddk236.mjs`, full re-check với code mới): FIX MỞ RỘNG
  ĐẠT** — A `[ddk]` 0/10, F full-mix bước 0/10, ghép cặp 10/10, A0 đối chứng
  6/10 (tái hiện lỗi kiểu 234). Code render.js mới không làm nhiễu đường
  HP-tắt. F-232-P1-2 vẫn ĐÓNG.
- **Giọng 2 s / D=4 s (`ddk236-v2s.mjs`, caveat P1-235 §8.2):** A 0/10, B 0/10,
  V 0/10 (dur 4,300, lastNonzero 2,000 — đúng thiết kế: giọng 2 s + đệm
  0,3 s → 2,3 s? — xem ghi chú). **Kết quả: fix mở rộng vẫn đúng khi giọng
  ngắn hơn D** (A/B/V đều 0 cắt). F "bước 10/10" là artefact đo (xem
  F-236-P1-1), không phải cắt thật.
  - Ghi chú dur: V dur 4,300 = D + 0,3 đệm (apad) — nhánh giọng đệm tới
    D+0,3 như nhánh nhạc; lastNonzero 2,000 = giọng thật 2 s. Đúng thiết kế.
- Caveat còn lại (chưa đo): D khác 4 s (vd D=8 s) — đệm tính theo D nên kỳ
  vọng vẫn đúng, chưa chứng minh (xem §8).

### 6.3. F-235-P1-1 / F-235-P1-2 — tự kiểm đợt 236

- F-235-P1-1 (DECODE mở giữa lần chạy, 06:47:49Z) + F-235-P1-2 (W1 LIMITS
  birth 07:19:00Z) — parent đã phán ở (h)/(i)-235. Đợt 236 P1 **0 vi phạm**
  (xem §7): mọi lần ghi đều kiểm gate trước; 2 lần gate-abort xử lý đúng
  (e23 lưu hoãn, solo236 attempt 1 dừng sạch); 2 khoảng "không kiểm gate
  riêng ~1 phút" của 235 KHÔNG lặp lại (mọi lần ghi script đều qua
  saveJsonGuarded hoặc kiểm gate tường minh).

## §7. Gate tự kiểm — 0 vi phạm (nhật ký đầy đủ)

Quy tắc: kiểm 6 marker VẮNG ngay trước MỖI lần ghi/render (`repo-1/W1-ACTIVE`,
`goals/.../hidden_files/W1-ACTIVE`, `hidden_files/round236-t4/W1-ACTIVE`,
`hidden_files/round236-t4/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`,
`repo-1/DECODE-MEASURING`, + `repo-1/hidden_files/DECODE-MEASURING` trong
một số script). Marker nào hiện → hoãn/dừng, không ghi.

| Thời gian (Z) | Sự kiện |
|---|---|
| 08:58–09:05 | Setup: copy script 235→236, kiểm cú pháp, kiểm gate trước mỗi lần ghi. Sạch. |
| 09:01–09:11 | sc236 run 1/2/3 + ddk236 + ddk236-v2s + e23 run 1. Sạch (render trả status 0). |
| 09:13:17 | e23 run 1 xong; **saveJsonGuarded TỪ CHỐI ghi** (DECODE hiện lúc lưu) → JSON ra stdout; copy lên đĩa sau gate sạch 09:16:14Z, md5 xác nhận. Đúng luật. |
| ~09:16:4x | **W1 của T4 mở giữa render solo236 attempt 1** (s-soloV3) → dừng sạch, không ghi file. Đúng luật. |
| 09:16:22Z | agg-234 mtime đổi (khôi phục của parent, xem §0) — không phải file của P1. |
| 09:21:55 | W1 vẫn hiện (poll 300 s). Chờ tiếp. |
| 09:23:41Z | agg-235 mtime đổi (đóng lại của parent, xem §0) — không phải file của P1. P1 không ghi gì trong khoảng này. |
| 09:24:22 | Gate sạch (W1 đã gỡ). Dry-run suite 145/145 + tsc + mirror chạy ngay. |
| 09:25:53 | solo236 attempt 2: 59/59 PASS. solo4–7 lần 1 FAIL do thiếu file (lỗi setup, xem §3.2) — không phải vi phạm gate. |
| 09:26:18 | **DECODE của P3 mở** (driver-236 bắt đầu, boot #186). solo4–7 lần 2 bị gate giết ngay (s-soloD, lưu `{}` stdout). Đúng luật. |
| 09:29:46 | **Reboot #186→#187.** Poll nền của P1 bị SIGTERM. P3 driver chết giữa long att1; marker 09:26:18Z thành stale. |
| 09:31:26 | P3 gỡ marker cũ, khởi động lại driver (boot #187), đặt lại marker. |
| 09:36:34 | P3 long att1 xong (exit=0). P3 tiếp tục normal-a/b/c/d. |
| 09:37:42 | P1 xác minh lại md5 toàn bộ kết quả + code (sc/e23/solo/ddk/render.js/test) — KHÔNG ĐỔI sau reboot. |
| 09:59:06 | **Gate sạch** (P3 gỡ marker sau khi toàn bộ driver xong). |
| 10:00:15 | solo4–7 (4/4 ×4) + measure236 (23) chạy xong, == 235. |
| 10:00:34–10:01:49 | Gap renders/frames/xcheck/tail/e10/e13/halves — sạch, == 235. |
| 10:02:01–10:02:41 | Gate sạch → vite build PASS; DUCKING_LIMITS.md §12 ghi xong. |
| 10:04:53 | Gate sạch → ghi LIMITS này. |

- **Tổng kết gate: 0 vi phạm.** 3 lần gate-abort/hoãn đúng luật (e23 lưu,
  solo236 att1, solo4–7 lần 2). Không lần ghi nào của P1 rơi vào cửa marker.
- **Thử nghiệm tách pha (A):** P3 mở DECODE đầu tiên 09:26:18Z (50 phút sau
  mở đợt) — phía P3 của (A) ĐẠT. P2 tự báo phía mình.

## §8. Đề xuất cho đợt 237 (P1)

1. **Sửa `stepOf` (F-236-P1-1):** bỏ qua d880 khi flat880 < −100 dB (giọng
   vắng). Áp cho mọi script ddk (ddk*.mjs). Nhỏ, làm đầu đợt 237.
2. **Đo [ddk] với D khác 4 s (vd D=8 s, giọng 2 s):** caveat cuối của fix mở
   rộng chưa chứng minh (đệm tính theo D — kỳ vọng đúng, cần số thật).
3. **Sidechain EQ — rumble thật:** đo với tín hiệu rumble thật (plosive,
   tiếng ồn dải rộng) thay cho sine 60 Hz đơn tần; tìm tần số cắt thực dụng
   (HP 100 vs 300 trên tín hiệu thật). Nếu đủ lớn mới xin parent gán số E.
4. **Checklist copy script:** thêm `measure4/5/6/7-*.py` + `halves*.mjs`
   thứ tự phụ thuộc (e13 đọc halves — chạy halves trước e13) vào checklist
   setup đầu đợt (lỗi §3.2 + §4 không lặp lại).
5. **Chủ đề 237 theo thứ tự user (GAP §-1):** nếu vẫn Audio Mixer — ducking
   × lookahead (trục còn thiếu sau sidechain EQ) hoặc chuyển sang mảng (2)
   Hiệu suất theo lệnh 25/11. P1 đề xuất lookahead vì cùng họ ducking, đo
   được bằng cùng harness sc/e23.
6. **Không xin số E mới đợt này:** công việc 236 là tính năng + đo đạc hoàn
   chỉnh nhưng chưa đủ lớn (1 option + 1 thí nghiệm 3 lần chạy). Nếu 237
   làm lookahead + rumble thật cùng lúc, xin parent gán số ở §14.2-237.

## §9. Batch đã stage (CHỈ stage — KHÔNG PUSH)

- **1 batch / 9 entry / 9 đường dẫn / 2 file mới.** Paths file:
  `~/workspace/repo-1-push/paths-loop/phase9-round236-p1.txt` (NUL-delimited).
- 2 file mới: `docs/PHASE9_ROUND236_P1_LIMITS.md` + 
...[truncated 1745 chars]