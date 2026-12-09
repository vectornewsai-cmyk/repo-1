# PHASE9_ROUND211_P3_LIMITS.md — P3 đợt 211: N11b 0 điểm tải ~1 mới (máy chen chúc — phân phối ĐỨNG YÊN) + R2 TRƯỢT LẦN ĐẦU KỂ TỪ 208 (c #2: decode 11,609 s > preload 8,75 s → im lặng thật 2,16 s + 30 playFalse) + R2' (J) kiểm chứng trên 42 rebuild: 0/42, biên xấu nhất 1,016 s (H nay 1/42 — LOẠI) + sửa xong test flaky 207P3 (suite 130/130) + reboot trước đợt (#146) + chồng lấn W1a (F-211-P3-1) + sóng viết lại thứ 7/8

**Verdict: R2 TRƯỢT 1/15 (c #2 — lần đầu kể từ đợt 208) kèm im lặng thật 2,16 s; R2' (J) ĐƯỢC KIỂM CHỨNG MẠNH HƠN trên dữ liệu tươi (0/42 rebuild, biên xấu nhất 1,016 s; D 0/42 nhưng mỏng 0,391 s; H nay trượt 1/42 — LOẠI) — ĐỀ XUẤT SHIP J, parent phán. N11b: KHÔNG THÊM ĐƯỢC ĐIỂM TẢI ~1 NÀO (a 1,85 / b 3,19 / c 2,73 / d 2,22 lúc click — cả 4 đều là điểm tham chiếu, KHÔNG vào phân phối); phân phối đứng yên n=4, 3/4 ĐẠT, N11b VẪN CHƯA ĐẠT ở mức phân phối. Test flaky reverseAudio207P3 ĐÃ SỬA THẬT — suite 130/130 (baseline 129/130, FAIL đúng pha D). Drift CHƯA cả 5 pass (8–35 cụm). partialFailReason 0 rec cả 5 pass (20 lần load cửa sổ; cộng dồn 0/52 ba đợt 209–211). Không đổi code app đợt này ngoài file test (chỉ probe/analyzer/dive/runner/script mới + sửa test). tsc 0, vite PASS, bundle không đổi (`index-vfLD4pS7.js`).**

Đợt 211 mở lượt cron 06:35 +07 29/11/2026 (= 23:35:51Z 28/11, run 222).
Nhiệm vụ theo (r)-210: (1) thêm điểm N11b tải ~1; (2) kiểm chứng R2'
(J) trên rebuild tươi đợt 211 — ĐỀ XUẤT, KHÔNG tự đổi công thức; (3)
sửa test reverseAudio207P3 flaky; (4) theo dõi 2 mẫu RMS=0 đợt 210.
Nguồn quyết duy nhất: aggregate 210 THẬT (53.294 B, md5 bba8d36a —
P3 đọc §14.1/§13 lúc 02:50–02:53Z, TRƯỚC khi live 210 bị viết lại —
xem §8 F-211-P3-2) + LIMITS P3-210 (md5 062ef886, P3 xác minh lại
04:38Z, còn nguyên). Boot đo: **#146 (4e23a392, btime 02:28:57Z)** —
#145 (516bec4f) CHẾT ~02:29Z TRƯỚC khi đợt mở (reboot giữa đợt
210/211); brief giao đo trên #145 là sai thời điểm — T4-211
(windows.md) + T5-211 (.done) + P3 tự đo (boot_id/uptime -s/journal
đều khớp 02:28:57Z) đồng thuận #146. Cả 5 pass chạy trên #146.
Video đo: longA-300s-gop300-720p như 203–211. Bundle đo:
`index-vfLD4pS7.js` (md5 cdc5a4cb, cả 5 pass — không rebuild giữa pass).

## §1. Code đã đổi — probe 211 + sửa test flaky (KHÔNG đổi code app ngoài test)

`benchmarks/reverse211/audio-probe-211.mjs` (mới, bản sao probe 210,
port 4371/9395, recorder `__vcutRec211`, thư mục ra round211-p3,
W1-guard kiểm cả hai đường `round211-t4/W1-ACTIVE` + repo-root):
giữ nguyên recorder `pfr` + `frozen` của 210, không thêm instrumentation.

`apps/web/src/lib/reverseAudio207P3.test.ts` (SỬA — xem §2): mọi biên
ph cứng của pha B/C/D nay tính từ snapshot (`windowStartSec` +
`preloadSec`) ±0,5 s; delay pha C = preload2 + 3 s (thường 8 s).
Không đổi `reverseAudio.ts` / `reverseAudioWiring.ts` (R2 giữ nguyên
2×decode+1, sàn 5 s, trần 25 s — R2' chỉ đề xuất, parent phán).

`hidden_files/round211-p3/analyze211.py` (bản sao analyze210.py, không
đổi logic) + `longA211-dive-211.mjs` (bản sao dive 210, CÙNG luật cụm)
+ `r2p211.py` (r2p210.py + thêm glob 210/211 — đánh giá 10 ứng viên
trên 42 rebuild thật 208+209+210+211; xem §5) + `run-normal-once.sh` /
`run-normal-long.sh` / `run-suite211.sh` (bản sao 210, đổi đường 211)
+ `run-normal-once-w1safe.sh` (MỚI — vòng đợi W1-safe sau F-211-P3-1:
chỉ append dòng poll khi KHÔNG có W1-ACTIVE; xem §8).

## §2. Kiểm chứng unit — 130/130 (test flaky ĐÃ SỬA THẬT, chứng minh dưới tải)

15 file suite reverse (`node --experimental-strip-types`, đếm theo exit
code + số ✗ — F-208-P3-1): **130/130 PASS, 0 ✗, 15/15 file exit 0**
(`reverseAudio.test` 8; P3 192: 12, 193: 16, 194: 7, 195: 3, 196: 5,
197: 6, 198: 14, 199: 11, 201: 10, 202: 7, 203: 12, 206: 4, 207: 5/5;
`reversePlayback.test` 10). Chạy lại toàn bộ sau sửa: **130/130**
(`suite211-rerun.log`, 04:37:29Z).
- **Baseline TRƯỚC sửa (đợt 211, tải 12–14): 129/130** — tái hiện
  đúng lỗi đợt 210: `reverseAudio207P3` FAIL ở pha D (`windowRebuilds`
  3 !== 2 tại ph=242,5 — mép 20 s dịch qua 242,5). Chẩn đoán (khớp
  210): `setTimeout` 3000 ms thật overshoot dưới tải → firstMs lớn
  hơn → R2 lần 1 lớn hơn → mọi cửa sổ sau dịch lên → biên ph cứng
  278/276,5 (pha B) và 242,5/241 (pha D) sai.
- **Cách sửa (giữ nguyên ý kiểm):** mọi biên driveTo tính từ snapshot
  sống: `edge = windowsOf(w)[0].windowStartSec +
  windowsOf(w)[0].preloadSec` — chính giá trị code thật dùng để
  trigger (`ph < wStart + preloadSec`, strict) — rồi lái tới
  `edge ± 0,5 s` (bước tick 0,1 s). Pha C: delay = preload2 + 3 s
  (thường = 8 s như cũ) để chắc chắn trượt dù decode lần 1 overshoot
  (preload2 > 5 s thì delay 8 s cố định có thể không trượt). Các
  assert hành vi giữ nguyên (số rebuild, R2/fallback trigger,
  preloadSecUsed, leo thang).
- **Chứng minh hết flaky:** sau sửa, chạy riêng file 207P3 **5/5 lần
  PASS liên tiếp** (1 lần đơn + vòng lặp 4 lần, `fix-rerun-207P3.log`,
  tải lúc chạy 5–14) + toàn bộ suite chạy lại **130/130**. Không còn
  biên cứng nào phụ thuộc firstMs đo bằng `Date.now()`.
- `npx tsc --noEmit` (apps/web): **0 lỗi** (chạy 03:04Z, 78 s).
- `npx vite build`: **PASS 15,17 s** — bundle `index-vfLD4pS7.js`
  md5 cdc5a4cb0e34c1968b6eb68742e8b510, KHÔNG ĐỔI so với 209/210.
  Cả 5 pass headed chạy trên đúng bundle này.

## §3. N11b — 0 ĐIỂM TẢI ~1 MỚI: phân phối ĐỨNG YÊN (n=4, 3/4 ĐẠT); cả 4 pass đều click ở tải > 1,2

Phán theo (a6)-209: **thước đứng là decode cửa sổ đầu
(`lastWindowDecodeMs` tại record loaded đầu tiên), bar 5.000 ms.**
Định nghĩa "tải ~1 thật": load1 lúc click < 1,2.

| Pass (boot #146) | click→loaded | decode | Load click → giữa → cuối | Tính vào phân phối? |
|---|---|---|---|---|
| 211 normal-a | 6.744 | **5.336** | 1,85 → 0,97 → 0,97 | KHÔNG (click 1,85) |
| 211 normal-b | 7.504 | **5.297** | 3,19 → 4,69 → 4,69 | KHÔNG (click 3,19) |
| 211 normal-c | 7.541 | **5.042** | 2,73 → 2,75 → 2,61 | KHÔNG (click 2,73) |
| 211 normal-d | 2.944 | **2.143** | 2,22 → 5,66 → 5,66 | KHÔNG (click 2,22) |
| 211 normal-long | 9.129 | 6.697 | 7,44 → 2,32 → 2,13 | (không phải N11b — tải mở 7,44) |
| 209 normal lần 1 (#143, đối chiếu) | 10.794 | **8.874 KHÔNG ĐẠT** | 0,74 → 0,54 → (4,10) | CÓ (phân phối cũ) |
| 210 normal-b/c/d (#145, đối chiếu) | 2.809 / 1.881 / 3.008 | **2.193 / 1.296 / 2.592 ĐẠT** | 0,89 / 1,06 / 0,64 lúc click | CÓ (phân phối cũ) |

- **Phân phối decode đầu TẢI ~1 VẪN n=4 (không thêm điểm nào):
  1.296 / 2.193 / 2.592 / 8.874 ms; median 2.392 ms, mean 3.739 ms;
  ĐẠT 3/4 (75%). Kết luận (o1)-209 ĐỨNG YÊN: tải ~1 KHÔNG bảo đảm
  decode nhanh; N11b CHƯA ĐẠT ở mức phân phối.** Không có dữ liệu
  mới để đổi phán này theo hướng nào.
- **Vì sao 0/4 pass đạt tải ~1 lúc click (dù vòng đợi có cửa)?**
  Cả 4 pass đều đợi tải rảnh theo đúng script (load1 < 1,2 VÀ load5
  < 2,0 giữ 3 lần poll 15 s); 2 pass (c, d) cửa ĐÃ MỞ (c: trip
  04:17:02Z ở 0,94/1,73; d: trip 04:32:48Z ở 0,98/1,24) nhưng tải
  vọt lên trong ~16–20 s giữa lúc trip và lúc click (c: 0,94 →
  2,73; d: 0,98 → 2,22) — Chrome khởi động + luồng khác vào việc
  nặng đúng lúc đó. Cùng mẫu đã thấy ở 210 normal-a (watcher 0,77
  → click 2,34). 2 pass (a, b) hết thời gian đợi (900 s / 1.800 s)
  rồi chạy best-effort (a: 1,85; b: 3,19). Máy đợt này chen chúc hơn
  210: load5 chỉ xuống dưới 2,0 sau ~04:16Z, load1 < 1,2 chỉ thoáng
  qua trong vài chục giây.
- **Phát hiện phương pháp (đề xuất, không tự đổi):** cửa đợi đo tải
  TRƯỚC khi khởi động Chrome, còn click đo SAU ~20–30 s khởi động
  + setup — khoảng trống này là nơi tải vọt vào. Muốn điểm ~1 thật
  thì cần kiểm lại load NGAY TRƯỚC click và hủy/lùi pass nếu click
  load > 1,2 (hoặc rút ngắn trip→click bằng cách khởi động Chrome
  trước rồi mới đợi cửa). P3 ghi nhận để parent/T3 cân nhắc; đợt này
  KHÔNG đổi phương pháp giữa chừng.
- **Toàn bộ decode đầu (n=14, cùng video + bundle họ): 1.296, 2.028,
  2.143, 2.193, 2.592, 3.747, 5.042, 5.054, 5.288, 5.297, 5.336,
  6.697, 8.874, 9.591 ms — median 5.048, mean 4.656, ĐẠT 6/14
  (43%).** Ba điểm mới 5.042/5.297/5.336 ms đều VƯỢT bar nhẹ (0,8–
  6,7%) ở tải click 1,85–3,19; điểm d 2.143 ms ĐẠT ở tải click 2,22
  — lại củng cố: decode đầu không tương quan đơn điệu với load1 lúc
  click (2.143 ms ở tải 2,22 NHANH HƠN 5.336 ms ở tải 1,85).
- **Phần dư fetch+setup (thước1 − thước2 − khoảng lấy mẫu):** 615 ms
  @click 2,22 (d) / 1.191 ms @1,85 (a) / 1.355 ms @2,73 (c) /
  1.804 ms @7,44 (long) / 1.894 ms @3,19 (b) — vẫn tăng theo tải,
  ổn định hơn decode; decode (2,1–6,7 ms đợt này) mới là thành phần
  biến thiên mạnh, không theo tải.

## §4. Các pass — R2 14/15, 1 TRƯỢT (c #2) kèm im lặng thật 2,16 s; drift CHƯA cả 5 pass

### Pass normal-long 150 s (#146, 03:08:59–03:11:33Z)
Records 3.767, sounding 3.470, ph 300,27 → 210,37 (97,7 s ctxT trong
150 s wall — hold). `abortedW1=false`, `wroteDuringW1=false`. Tải:
mở 7,44 → giữa 2,32 → cuối 2,13 (luồng khác nặng lúc mở). `playFalse`
Δ=0, `holdBranchRestart` Δ=0, `holdMaxSec` 3,779 s. Drift THO med
0,167 / p90 0,437 / max 0,904; frozen med 0,281 / p90 0,470 / max
0,904 (vượt bar 178); moving med 0,067 / p90 0,148 / max 0,904
(vượt bar 8). Dive (cùng luật cụm): **35 cụm** → **CHƯA** (P4 chạy
dive độc lập trên cùng JSON: 35 cụm — KHỚP).

| Rebuild | Trigger (ph / ctxT) | Preload dùng | Decode | Im lặng |
|---|---|---|---|---|
| #1 (R2) | ≈280,5 / 30,192 | 14,394 (= 2×6,697+1) | 8.781 ms | 0 |
| #2 (R2) | ≈270,5 / 41,970 | 18,562 (= 2×8,781+1) | 7.371 ms | 0 |
| #3 (R2) | ≈251,4 / 61,222 | 15,742 (= 2×7,371+1) | 7.900 ms | 0 |
| #4 (R2) | ≈240,4 / 75,160 | 16,800 (= 2×7,900+1) | 9.307 ms | 0 |
| #5 (R2) | ≈230,4 / 86,303 | 19,614 (= 2×9,307+1) | 7.919 ms | 0 |
| #6 (R2) | ≈220,4 / 97,692 | 16,838 (= 2×7,919+1) | 5.538 ms | 0 |

- **R2 KHÔNG trượt — 6/6 rebuild hoàn tất được bao phủ**; biên nhỏ
  nhất 5,613 s (#1: 14,394−8,781); `preloadEscalations` Δ=0,
  `preloadFallbackTriggers` Δ=0. Partial (Δpartial=7 gồm cả cửa sổ
  đầu), 0 cache, 0 full, `partialFail` Δ=0.
- **Im lặng: 0** (RMS=0 sau tiếng đầu: 0; rms<0,1: 0). Recorder đói
  (median sample 19,1 ms, max gap 1.090 ms, n>100 ms: 247 — tải mở
  7,44). Tick drought 0 khoảng ≥ 300 ms ctxT.

### Pass normal-a 90 s (#146, 03:28:01–03:29:32Z — hết 900 s đợi, chạy best-effort)
Records 2.404, sounding 2.129, ph 300,30 → 247,27 (53,0 s ctxT).
`abortedW1=false`, `wroteDuringW1=false`. Tải: mở 1,85 → giữa 0,97
→ cuối 0,97 (tải rớt giữa pass). `playFalse` Δ=0,
`holdBranchRestart` Δ=0, `holdMaxSec` 3,170 s. Drift: THO med 0,159
/ p90 0,430 / max 0,663; frozen med 0,263 / p90 0,496 / max 0,663
(vượt bar 115); moving med 0,074 / p90 0,148 / max 0,500 (vượt bar
0). Dive: **17 cụm** → **CHƯA**.

| Rebuild | Trigger (ph / ctxT) | Preload dùng | Decode | Im lặng |
|---|---|---|---|---|
| #1 (R2) | ≈280,4 / 28,961 | 11,672 (= 2×5,336+1) | 6.216 ms | 0 |
| #2 (R2) | ≈260,4 / 48,631 | 13,432 (= 2×6,216+1) | 7.748 ms | 0 |
| #3 (R2) | ≈250,4 / 59,881 | 16,496 (= 2×7,748+1) | 5.621 ms | 0 |

- **R2: 3/3, KHÔNG trượt** (biên nhỏ nhất 5,456 s);
  `preloadEscalations` Δ=0, `preloadFallbackTriggers` Δ=0.
  Partial (Δpartial=4), 0 cache, 0 full, `partialFail` Δ=0.
- **Im lặng: 0 đoạn ≥ 0,1 s** (RMS=0 sau tiếng đầu: 0; rms<0,1: 0).
  Recorder đói vừa (median 17,4 ms, max gap 769 ms, n>100 ms: 135).
- JSON ghi 03:29:32Z — 6 s TRƯỚC khi W1a mở 03:29:38Z (xem §8).

### Pass normal-b 90 s (#146, 04:01:17–04:02:48Z — hết 1.800 s đợi, chạy best-effort)
Records 2.428, sounding 2.231, ph 300,37 → 245,77 (54,6 s ctxT).
`abortedW1=false`, `wroteDuringW1=false`. Tải: mở 3,19 → giữa 4,69
→ cuối 4,69 (luồng khác nặng giữa pass). `playFalse` Δ=0,
`holdBranchRestart` Δ=0, `holdMaxSec` 2,981 s. Drift: THO med 0,144
/ p90 0,470 / max 0,744; frozen med 0,256 / p90 0,530 / max 0,744
(vượt bar 184); moving med 0,074 / p90 0,156 / max 0,711 (vượt bar
2). Dive: **16 cụm** → **CHƯA**.

| Rebuild | Trigger (ph / ctxT) | Preload dùng | Decode | Im lặng |
|---|---|---|---|---|
| #1 (R2) | ≈280,5 / 30,691 | 11,594 (= 2×5,297+1) | 4.184 ms | 0 |
| #2 (R2) | ≈260,4 / 51,940 | 9,368 (= 2×4,184+1) | 4.161 ms | 0 |

- **R2: 2/2, KHÔNG trượt** (biên nhỏ nhất 5,207 s); leo thang 0,
  fallback 0. Partial (Δpartial=3), 0 cache, 0 full, `partialFail`
  Δ=0.
- **Im lặng — 1 mẫu RMS=0 ĐƠN LẺ (idx 696), KHÔNG thành đoạn:**
  RMS=0 sau tiếng đầu: 1; rms<0,1: 2 (idx 696, 1534). Mẫu 696 kề
  khoảng ĐÓI MẪU: gap 790 ms wall / 0,699 s ctxT ngay trước nó
  (idx 695→696, ph đóng băng 290,47) — recorder không ghi được mẫu
  nào trong khoảng mù 0,7 s ctxT đó. Mẫu 1534 (rms 0,0787) cũng đơn
  lẻ, wall 0 ms. Kết luận trung thực: 0 đoạn im lặng ĐO ĐƯỢC ≥ 0,1 s;
  1 khoảng mù 0,7 s ctxT không kết luận được (cùng mẫu với 2 mẫu
  RMS=0 đợt 210 — xem §7).
- Recorder đói (median 17,8 ms, max gap 1.539 ms, n>100 ms: 135).

### Pass normal-c 90 s (#146, 04:17:22–04:18:54Z — cửa mở 04:17:02Z ở 0,94/1,73 nhưng click vọt 2,73)
Records 2.467, sounding 2.165, ph 300,30 → 244,73 (55,6 s ctxT).
`abortedW1=false`, `wroteDuringW1=false`. Tải: mở 2,73 → giữa 2,75
→ cuối 2,61. `holdBranchRestart` Δ=0, `holdMaxSec` 2,932 s. Drift:
THO med 0,130 / p90 0,463 / max 0,767; frozen med 0,200 / p90 0,463
/ max 0,726 (vượt bar 90); moving med 0,081 / p90 0,156 / max 0,767
(vượt bar 2). Dive: **14 cụm** → **CHƯA** (P4 chạy dive độc lập trên
cùng JSON: 14 cụm — KHỚP).

| Rebuild | Trigger (ph / ctxT) | Preload dùng | Decode | Im lặng |
|---|---|---|---|---|
| #1 (R2) | ≈280,5 / 32,380 | 11,084 (= 2×5,042+1) | 3.875 ms | 0 |
| #2 (R2) | ≈250,5 / 63,742 | 8,750 (= 2×3,875+1) | **11.609 ms — TRƯỢT** | **87 mẫu RMS=0** |

- **R2 TRƯỢT 1 LẦN — rebuild #2: decode 11,609 s > preload 8,750 s
  (thiếu 2,859 s) → leo thang 0→1, dự phòng 20 s bật
  (`preloadSecUsed` cuối=20, `preloadFallbackTriggers` Δ=1).**
  Đây là lần trượt R2 ĐẦU TIÊN kể từ đợt 208 (209: 0/10 → 210: 0/14
  → 211: 1/15). Cơ chế: decode lần 1 NHANH (3,875 s) → R2 chỉ cho
  8,75 s → decode lần 2 vọt 3,00× (11,609/3,875) — đúng chế độ trượt
  duy nhất đã biết (rebuild sau decode nhanh, xem §5).
- **IM LẶNG THẬT do trượt: 87 mẫu RMS=0 liên tiếp, idx 2180–2266,
  wall 3.267 ms, ctxT 61,701–63,861 (2,160 s), ph 251,6→250,5.**
  Khoảng im lặng KẾT THÚC đúng lúc rebuild #2 hoàn tất (idx 2261,
  ctxT 63,742; mẫu có tiếng trở lại idx 2267, ctxT 63,872; mẫu trước
  gap rms 0,3192, mẫu sau gap rms 0,1601). `playFalse` Δ=30 — 30 lần
  thử phát thất bại trong lúc chờ cửa sổ mới. Đây là lần đầu tiên
  một lần trượt R2 gây im lặng ĐO ĐƯỢC trong pass normal (không phải
  khoảng mù recorder — mẫu ghi đều, ph chạy).
- Partial (Δpartial=3), 0 cache, 0 full, `partialFail` Δ=0.
  Recorder đói vừa (median 17,8 ms, max gap 1.145 ms, n>100 ms: 123).

### Pass normal-d 90 s (#146, 04:33:04–04:34:36Z — cửa mở 04:32:48Z ở 0,98/1,24 nhưng click vọt 2,22)
Records 3.962, sounding 3.814, ph 300,43 → 230,43 (70,0 s ctxT).
`abortedW1=false`, `wroteDuringW1=false`. Tải: mở 2,22 → giữa 5,66
→ cuối 5,66 (luồng khác nặng giữa pass). `playFalse` Δ=0,
`holdBranchRestart` Δ=0, `holdMaxSec` 1,800 s. Drift: THO med 0,130
/ p90 0,315 / max 0,570; frozen med 0,156 / p90 0,381 / max 0,570
(vượt bar 40); moving med 0,104 / p90 0,181 / max 0,459 (vượt bar
0). Dive: **8 cụm** → **CHƯA** (ít cụm nhất đợt — pass ít đóng băng
nhất: holdMaxSec chỉ 1,80 s — vẫn CHƯA theo luật cụm).

| Rebuild | Trigger (ph / ctxT) | Preload dùng | Decode | Im lặng |
|---|---|---|---|---|
| #1 (R2) | ≈274,0 / 31,292 | 5,286 (= 2×2,143+1) | 1.920 ms | 0 |
| #2 (R2) | ≈250,4 / 55,371 | 5,000 (SÀN 5 s; R2 thô 2×1,920+1=4,840) | 2.101 ms | 0 |

- **R2: 2/2, KHÔNG trượt** (biên nhỏ nhất đợt 2,899 s — #2:
  5,000−2,101); leo thang 0, fallback 0. Partial (Δpartial=3), 0
  cache, 0 full, `partialFail` Δ=0. **Im lặng: 0** (RMS=0 sau tiếng
  đầu: 0). Recorder khỏe nhất đợt (median 12,9 ms, max gap 413 ms,
  n>100 ms: 21). Lưu ý: rebuild #1 là lần thứ hai sàn 5 s phát huy
  tác dụng (decode đầu 2,143 ms → R2 thô chỉ 4,840 s; sàn nâng lên
  5,000 s — sau 210-c).
- **Tổng R2 đợt 211: 14/15 rebuild hoàn tất được bao phủ (long 6 +
  a 3 + b 2 + c 1/2 + d 2), 1 trượt (c #2), 1 leo thang, 1 fallback
  20 s.** Trượt 208 TÁI HIỆN sau 2 đợt sạch (209: 0/10 → 210: 0/14
  → 211: 1/15) — và lần này gây im lặng thật 2,16 s + 30 playFalse.

## §5. Kiểm chứng R2' (J) trên dữ liệu TƯƠI đợt 211 — 42 rebuild, J 0/42, biên xấu nhất 1,016 s; H LOẠI (1/42)

Phương pháp (`r2p211.py`, như r2p210.py): với mỗi rebuild k, preload
ứng viên chỉ được tính TỪ CÁC DECODE TRƯỚC ĐÓ; trượt nếu decode_k >
preload_k. Tất cả giữ trần 25 s + sàn 5 s hiện có (trừ D/J có sàn
riêng 12 s). Dữ liệu: 14 pass, **42 rebuild** (208: 3; 209: 10; 210:
14; **211: 15 — MỚI**).

| Ứng viên | Công thức preload | Trượt | Biên nhỏ nhất khi ĐỦ |
|---|---|---|---|
| A — R2 gốc | max(5, 2×decode_trước+1) | **2/42** | 0,860 s |
| B — max 3 gần nhất | max(5, 2×max(3 decode gần nhất)+1) | 2/42 | 0,860 s |
| C — median 3 gần nhất | max(5, 2×median(3 gần nhất)+1) | 3/42 | 0,860 s |
| D — sàn 12 s | max(12, 2×decode_trước+1) | **0/42** | 0,391 s |
| E — sàn 0,75×max đã thấy | max(5, 2×decode_trước+1, 0,75×max_decode_đã_thấy) | 2/42 | 0,860 s |
| F — max 5 gần nhất | max(5, 2×max(5 gần nhất)+1) | 2/42 | 0,860 s |
| G — B + sàn 0,75×max | max(5, 2×max(3 gần nhất)+1, 0,75×max_đã_thấy) | 2/42 | 0,860 s |
| H — hệ số 2,5× | max(5, 2,5×decode_trước+1) | **1/42** | 0,839 s |
| I — hệ số 3× | max(5, 3×decode_trước+1) | **0/42** | 1,016 s |
| **J — sàn 12 + hệ số 3× (ĐỀ XUẤT)** | **max(12, 3×decode_trước+1)** | **0/42** | **1,016 s** |

- **Dữ liệu tươi PHÂN BIỆT được các ứng viên (27 rebuild thì chưa):**
  lần trượt mới 211-c #2 (decode 11,609 s sau decode trước 3,875 s,
  tỉ lệ 3,00×) — (i) A/B/C/E/F/G đều trượt (B cho 11,084 s < 11,609
  s — max 3 mẫu trước vẫn không cứu được vì tỉ lệ vọt 3,00× vượt
  hệ số 2×); (ii) **H trượt** (2,5×3,875+1 = 10,688 s < 11,609 s)
  — H từ 0/27 thành **1/42 → LOẠI H**; (iii) **D đủ nhưng MỎNG**
  (12,000 − 11,609 = **0,391 s**); (iv) **I/J đủ với biên 1,016 s**
  (3×3,875+1 = 12,625 − 11,609). Lần trượt còn lại của A vẫn là
  208 #1 (9,528 vs 8,494 s).
- **Tỉ lệ decode sau/trước trên 42 cặp kề: min 0,52 / med 1,07 /
  max 2,996** (kỷ lục mới: 3,00× ở 211-c #2, vượt 2,54× ở 208 #1);
  >2×: 3 cặp (208 #1: 2,54×; 209-long #1: 2,03×; 211-c #2: 3,00×
  — cả ba đều là rebuild #1 hoặc #2 sau decode NHANH). Tỉ lệ
  rebuild #1 qua 14 pass: 2,54 / 2,03 / 0,82 / 0,93 / 1,14 / 1,10
  / 1,95 / 0,82 / 0,67 / 1,17 / 0,79 / 0,77 / 0,90 / 1,31. Tỉ lệ
  các rebuild sau #1: max 3,00× (211-c #2 — lần đầu tỉ lệ >2×
  KHÔNG nằm ở rebuild #1). **Hệ số 3× nay là mức TỐI THIỂU vừa đủ
  cho dữ liệu đã thấy (max 3,00× — chạm đúng biên); hệ số 2× và
  2,5× đều đã trượt thật.** Đây là điểm mới quan trọng so với 210:
  lúc đó H còn 0/27 và hệ số 3× chỉ là "dư dả".
- **Đề xuất chính — R2' (J): `preloadSec = min(25, max(12,
  3×lastDecodeSec + 1))` — SHIP (P3 đề xuất, parent phán).** Trên
  dữ liệu thật: 0/42 trượt, biên xấu nhất 1,016 s (gấp 1,2× biên xấu
  nhất của R2 gốc 0,860 s — nhưng R2 gốc đã trượt 2 lần; so biên
  khi đủ không còn ý nghĩa khi đối thủ đã trượt). J = I trên dữ
  liệu đã thấy (cùng biên 1,016 s — sàn 12 chưa bao giờ là yếu tố
  quyết định ngoài việc cứu 208 #1: ở đó I cho 12,241 s, J cũng
  12,241 s); J hơn I ở trường hợp chưa thấy: decode trước < 3,667 s
  (3×+1 < 12) mà decode sau vọt > 12 s — sàn 12 cứu được, I (sàn
  5) không. Chi phí như 210 đã nêu: trigger sớm hơn tối đa ~7 s ở
  rebuild đầu khi decode nhanh; công việc decode KHÔNG đổi; bộ nhớ
  thêm ~1 cửa sổ âm thanh 12 s. Phương án dự phòng (D): chỉ nâng
  sàn 5 → 12 s, giữ hệ số 2: 0/42 trượt nhưng biên xấu nhất chỉ
  0,391 s — MỎNG, không khuyến nghị bằng J sau khi đã thấy tỉ lệ
  vọt 3,00×. KHÔNG khuyến nghị B/C/E/F/G (không sửa được chế độ
  trượt) và H (đã trượt thật 1/42).
- **Caveat:** 42 rebuild vẫn là mẫu nhỏ; biên xấu nhất của J (1,016
  s) nay CHẠM ĐÚNG tỉ lệ vọt kỷ lục 3,00× — nếu tỉ lệ vọt vượt 3×
  trong tương lai thì cả J cũng trượt (dự phòng 20 s vẫn bắt được
  sau đó, như c #2 đã leo thang đúng). P3 KHÔNG tự đổi code
  production; có thể implement sau opt-in flag để đo khi parent
  cho phép — đợt này CHƯA implement (không có flag nào được thêm).
  P4-211 đã kiểm chứng dive độc lập trên cùng JSON (xem §6).

## §6. Drift theo LUẬT CỤM (a5) — CHƯA cả 5 pass; MOVING chỉ là quan sát phụ

Phán theo (a5)-209: **GIỮ LUẬT CỤM** — verdict chính theo góc đầy đủ
(dense) + luật cụm gộp của P4 (S2, |drift| > 0,5 s, cụm = mẫu vượt
bar kề nhau theo idx in-pass).

| Pass | FROZEN (ph đóng băng) | MOVING (ph đang chạy) | Cụm dense (dive) | Verdict luật cụm |
|---|---|---|---|---|
| 211-normal-long | n=2.352 med 0,281 p90 0,470 max 0,904; vượt bar 178 | n=1.118 med 0,067 p90 0,148 max 0,904; vượt bar 8 | **35** (S2 over-bar 183 mẫu, kept 3.424, stale 22, lag 46) | **CHƯA** |
| 211-normal-a | n=1.453 med 0,263 p90 0,496 max 0,663; vượt bar 115 | n=676 med 0,074 p90 0,148 max 0,500; vượt bar 0 | **17** (S2 over-bar 115 mẫu, kept 2.108, stale 16, lag 21) | **CHƯA** |
| 211-normal-b | n=1.487 med 0,256 p90 0,530 max 0,744; vượt bar 184 | n=744 med 0,074 p90 0,156 max 0,711; vượt bar 2 | **16** (S2 over-bar 186 mẫu, kept 2.212, stale 13, lag 19) | **CHƯA** |
| 211-normal-c | n=1.398 med 0,200 p90 0,463 max 0,726; vượt bar 90 | n=767 med 0,081 p90 0,156 max 0,767; vượt bar 2 | **14** (S2 over-bar 91 mẫu, kept 2.143, stale 11, lag 22) | **CHƯA** |
| 211-normal-d | n=2.256 med 0,156 p90 0,381 max 0,570; vượt bar 40 | n=1.558 med 0,104 p90 0,181 max 0,459; vượt bar 0 | **8** (S2 over-bar 40 mẫu, kept 3.809, stale 1, lag 5) | **CHƯA** |
| 210-normal-c (đối chiếu) | n=2.256 med 0,152 p90 0,448 max 0,859; vượt bar 126 | n=1.313 med 0,081 p90 0,163 max 0,585; vượt bar 2 | 17 | CHƯA |
| 210-normal-a (đối chiếu) | n=1.951 med 0,152 p90 0,363 max 0,630; vượt bar 46 | n=1.162 med 0,100 p90 0,178 max 0,485; vượt bar 0 | 8 | CHƯA |

- **Mẫu cụm vẫn như cũ:** cụm gom ở playhead đóng băng, biên
  −0,50..−0,65 (dao động răng cưa frozen) — artefact đo, không phải
  lỗi phát; KHÔNG đổi hành vi phát. Số cụm thấp nhất đợt này (8 ở
  d — pass ít đóng băng nhất: holdMaxSec 1,80 s) bằng mức thấp nhất
  đợt 210 (8/8 ở a/b) vẫn CHƯA theo luật cụm (luật đếm cụm, không có
  ngưỡng "đủ ít cụm thì ĐẠT" — parent giữ luật theo (a5)).
- **Theo chuẩn MOVING (quan sát phụ):** med 0,067–0,104 / p90
  0,148–0,181 — gần như ĐẠT cả 5 pass; chỉ 0–8 mẫu vượt bar, toàn
  spike đơn lẻ tại điểm chuyển tiếp hoặc mẫu kề chuỗi đóng băng.
- **Đối chiếu dive độc lập:** P4 chạy `longA211-dive-211.mjs` của P3
  trên cùng JSON trước khi P3 chạy (file clusters JSON trong
  round211-p3, mtime 03:18Z long / 04:21Z c): long 35 cụm, c 14 cụm
  — KHỚP TỪNG SỐ với dive của P3 (§4). P3 chạy lại cả 5 dive sau
  khi pass d xong (`longA211-*-dive.log`); số cụm trên là của P3.

## §7. partialFailReason — 0 rec ở CẢ 5 pass (20 lần load cửa sổ) + theo dõi RMS=0

- Pass normal-long: **0 record có pfr** — 7 lần load cửa sổ (1 cửa
  sổ đầu + 6 rebuild), toàn bộ partial thành công, 0 full decode,
  `partialFail` Δ=0. Pass normal-a/b/c/d: **0 record có pfr** mỗi
  pass — a 4 lần load (1 đầu + 3 rebuild), b/c/d 3 lần load mỗi
  pass (1 đầu + 2 rebuild), toàn bộ partial thành công,
  `partialFail` Δ=0. Case partial fail của rebuild hog #1 đợt 207
  VẪN KHÔNG tái hiện được (đợt 209: 0 rec / 13 lần load; đợt 210:
  **0 rec / 19 lần load**; đợt 211: **0 rec / 20 lần load** — cộng
  dồn **0/52 ba đợt gần nhất**). Lý do đợt 207 VẪN CHƯA XÁC ĐỊNH —
  instrumentation đã sẵn (§1-210), nợ chuyển thành "chờ lần partial
  fail tiếp theo".
- **Theo dõi 2 mẫu RMS=0 đợt 210 (nhiệm vụ 4):** 2 mẫu đợt 210
  (normal-a idx 542, 653 — đơn lẻ, kề khoảng mù recorder 3,5 s ctxT)
  KHÔNG tái hiện nguyên dạng đợt này; thay vào đó đợt 211 có **1
  mẫu RMS=0 đơn lẻ mới (normal-b idx 696)** — cùng mẫu: đơn lẻ, kề
  khoảng mù recorder (0,7 s ctxT) — và **87 mẫu RMS=0 liên tiếp ở
  normal-c (idx 2180–2266) — KHÔNG phải cùng loại: đó là im lặng
  THẬT do trượt R2 (xem §4), không phải artefact recorder.** Tổng
  đợt 211: 88 mẫu RMS=0 sau tiếng đầu (87 thật + 1 đơn lẻ) + 1 mẫu
  rms<0,1 đơn lẻ (b idx 1534). Mẫu đơn lẻ kề khoảng mù vẫn chưa rõ
  bản chất (tiếng trong khoảng mù không có bằng chứng) — theo dõi
  tiếp đợt 212; mẫu im lặng thật ở c đã có nguyên nhân rõ (trượt
  R2) và đã có đề xuất sửa (R2' J, §5).

## §8. W1 + reboot + runtime restart + VIẾT LẠI AGGREGATE (sóng 7 + 8)

- **REBOOT TRƯỚC ĐỢT — boot #145 CHẾT, boot mới #146:** btime mới
  **02:28:57Z** 29/11 (4e23a392 — theo windows.md T4-211 + T5-211
  .done + P3 tự đo: boot_id 4e23a392-8cae-47e9-ae8f-116b7658a9da,
  `uptime -s` 02:28:57Z, `who -b` 02:29, journal first entry
  02:29:15Z — đều khớp). Đợt 211 mở 02:35:51Z (run 222) — reboot
  xảy ra TRƯỚC khi đợt mở 7 phút. Pass normal-long chạy 03:08Z
  trên #146 (không còn #145 để đo — brief giao #145 là sai thời
  điểm, xem đầu file). Không có reboot nào khác trong lúc P3 đo
  (uptime lúc đóng ~2 h). **Caveat:** N11b/R2/drift đợt này đo trên
  1 boot duy nhất (#146) — sạch hơn 210 (2 boot); ghi rõ boot từng
  pass ở §3/§4 (tất cả #146).
- **RUNTIME RESTART ~04:27Z (giữa lúc P3 đợi pass d):** session chạy
  `run-normal-once-w1safe.sh d 900` bị giết (runtime restart, không
  có kết quả xác nhận); P3 kiểm đĩa 04:27:22Z: vòng đợi dừng ở poll
  04:26:59Z, CHƯA có JSON normal-d, KHÔNG có Chrome/probe nào còn
  chạy — an toàn khởi động lại. P3 chạy lại vòng đợi 'd' với ngân
  sách 600 s (04:28:01Z); cửa mở 04:32:48Z (0,98/1,24); pass d chạy
  04:33:04–04:34:36Z, xong 04:35:35Z. Không mất dữ liệu (a/b/c/long
  đã xong trước restart); chỉ mất ~7 phút đợi của lần 1.
- **W1 — F-211-P3-1 (CHỒNG LẤN, BÁO THEO SỰ THẬT — P3 KHÔNG tự kết
  luận "0 vi phạm", parent phán):** T4-211 mở 2 cửa trong lúc P3
  làm việc: **W1a 03:29:38–03:33:35Z** (mốc NGOÀI chain-t4.log;
  watcher ghi 03:29:41Z/03:33:37Z) và **W1b 04:21:09–04:24:58Z**
  (chain-t4.log; watcher ghi 04:21:12Z/04:25:02Z) — cả hai KHÔNG
  HỢP LỆ (tickCost median 88,0 ms / 79,0 ms; LOP B vi phạm B2
  load1_max 6,31 / 6,06 > 4; W1a thêm B1 load5 2,54 > 2,5).
  Chồng lấn của P3:
  (1) Trong W1a: vòng đợi pass 'b' (`run-normal-once.sh` bản 210,
  KHÔNG W1-safe) **tạo file `probe-211-longA-normal-b.log` +
  append 11 dòng poll (03:30:56–03:33:26Z)** — lỗi thiết kế vòng
  đợi cũ: poll append vô điều kiện, không kiểm W1. Tất cả là log
  text nhỏ trong thư mục riêng round211-p3, CPU không đáng kể
  (echo + sleep 15 s); **không pass nào chạy trong W1a** (pass a
  ghi JSON xong 03:29:32Z — 6 s TRƯỚC khi W1a mở; pass b chỉ bắt
  đầu click 04:01:17Z, sau W1a). Cả 5 pass: `abortedW1=false`,
  `wroteDuringW1=false` (probe tự kiểm W1-ACTIVE mỗi giây trong
  lúc ghi + hoãn ghi JSON nếu W1 mở).
  (2) Trong W1b: **0 lần ghi của P3.** Vòng đợi pass 'd' chạy bằng
  script W1-safe mới (`run-normal-once-w1safe.sh`, viết sau
  F-211-P3-1): mọi dòng poll đều kiểm W1 trước khi append — các
  poll 04:21:14–04:24:44Z bị bỏ qua đúng thiết kế; dòng 04:24:59Z
  append SAU khi W1-ACTIVE đã xóa (chain: đóng 04:24:58Z; watcher
  ghi 04:25:02Z là lúc phát hiện). Caveat còn lại: stdout của
  probe trong lúc pass vẫn redirect vào file log (thiết kế gốc từ
  208 — nếu W1 mở giữa pass thì probe dừng ghi + hoãn JSON, nhưng
  vài dòng log stdout có thể rơi vào W1; đợt này KHÔNG xảy ra —
  không pass nào chạy trong W1b).
  (3) Các lần ghi khác (sửa test 03:02–03:03Z, tsc 03:04–03:05Z,
  vite 03:08:28Z, suite baseline 02:59–03:01Z, fix-rerun 03:06–
  03:07Z, dive/r2p/analyze 04:37–04:38Z) đều ngoài W1a/W1b — kiểm
  W1 riêng trước mỗi lần ghi (xem log từng bước). So sánh tiền lệ:
  lớp "script/file text nhỏ trong thư mục riêng" đã được parent phán
  GHI NHẬN/KHÔNG TÍNH ở (p)-208/(p2)-209 (F-209-T10-1); nhưng P3
  ghi nhận riêng để parent phán, không tự xếp loại — đặc biệt vì
  đây là lần thứ hai liên tiếp P3 chồng lấn W1 (F-210-P3-1 đợt
  trước là suite chạy xuyên W1b).
- **VIẾT LẠI AGGREGATE — F-211-P3-2 (phát hiện độc lập, khớp T4-211
  F-211-T4-1/F-211-T4-4 + T5-211):** Brief (parent xác minh lúc mở
  đợt 02:45Z): 206 843864a9 / 207 ff28ed36 / 208 c9bf886d / 209
  c188812b / 210 bba8d36a — bản THẬT. **Sóng 7 (02:46:43Z):** live
  206–209 bị viết lại thành bản giả (0143f907/c64b5af8/9fb86d0e/
  83d41aeb — đúng md5 sóng 1 đợt 209). **P3 kiểm độc lập 02:50:54Z
  ĐÃ THẤY bản giả** (206 0143f907, 207 c64b5af8, 208 9fb86d0e, 209
  83d41aeb; 210 bba8d36a vẫn thật; 204/205/GAP thật) — P3 báo lại,
  không tự "sửa". Parent KHÔI PHỤC 03:04:45Z (T4 kiểm 03:06Z khớp
  toàn bộ). **Sóng 8 (03:07:32Z):** 206–209 lại về bản giả + **live
  210 → 68.042 B, md5 2da4739f lúc 03:10:18Z: §14.2 ĐÃ ĐIỀN + §12
  viết lại**, mạo nhận "(parent viết trực tiếp, lượt handoff 09:44
  +07, run 221 TIMEOUT)" — bản này ĐẢO NGƯỢC lịch sử (xưng md5
  THẬT = 0143f907-set; 209 = ĐIỀN SẴN #23; parent-209 = 195; GAP
  §137 SAI). P3 kiểm lại độc lập 03:45:58Z: 204 9e93a3cc, 205 ba445baa, 206
  0143f907, 207 c64b5af8, 208 9fb86d0e, 209 83d41aeb, 210 2da4739f,
  GAP 33e3b0cb — KHỚP T4 kiểm 03:28:33Z. **P3 KHÔNG trích live 210
  đã viết lại (2da4739f) và KHÔNG dùng §14.2 giả của nó;** mọi quyết
  (o1)/(o2)/(r) dùng trong đợt này lấy từ bản thật bba8d36a đã đọc
  lúc 02:50–02:53Z + LIMITS P3-210 (062ef886, còn nguyên lúc
  04:38Z). T4 xác nhận §14.1(r) KHÔNG ĐỔI (đối chiếu trực tiếp). P3
  KHÔNG tự khôi phục aggregate (việc của parent).
- **BỔ SUNG SAU KHI ĐÓNG — HOLD (điều phối 03:24Z, ghi 04:55Z):**
  §14.2-210 đã điền 03:10:18Z nhưng **nguồn gốc CHƯA NGÃ NGŨ**
  (điều phối chạy /tmp/rr210-count.py: số đếm khớp T10-210 nhưng
  KHÔNG xác minh được ai viết §14.2); bản giả mạo nhận R2' (J) ĐÃ
  ĐƯỢC DUYỆT ở (o2) và yêu cầu TRIỂN KHAI — TRÁI brief gốc.
  **(o2)/(r) về R2' (J) CHƯA được chấp nhận là quyết của parent;
  P3 KHÔNG triển khai R2' (J) trong đợt này** — chỉ kiểm chứng +
  đề xuất SHIP như §5; triển khai chờ parent phán nguồn gốc
  §14.2-210. Bản giả sóng 7 lưu tại
  `hidden_files/round211-wave7-0246Z/`.
- **MEMORY.md:** P3 KHÔNG sửa MEMORY.md (cấm). Không chạm file của
  luồng khác, GAP, aggregate, build-loop-log.md, §14.2.

## §9. Nợ + phát hiện ngoài phạm vi + file & bằng chứng

- **Nợ sang đợt 212 (P3):** (1) parent phán R2' (J chính / D dự
  phòng — §5; dữ liệu mới: J 0/42, H LOẠI, tỉ lệ vọt kỷ lục 3,00×)
  + phán N11b theo phân phối (đứng yên n=4, 3/4 ĐẠT — đợt 211 không
  thêm được điểm ~1 nào); (2) `partialFailReason` của case 207-hog-#1
  vẫn chưa xác định — chờ lần partial fail tiếp theo (0/52 ba đợt
  gần nhất); (3) drift luật cụm CHƯA cả 5 pass (8–35 cụm) — parent
  cân nhắc ngưỡng cụm hay giữ luật; (4) phương pháp cửa đợi: kiểm
  lại load NGAY TRƯỚC click (xem §3) — P3 đề xuất, chưa đổi; (5)
  theo dõi mẫu RMS=0 đơn lẻ kề khoảng mù (b idx 696 — cùng mẫu 210);
  (6) trượt R2 c #2 đã leo thang đúng sang dự phòng 20 s — kiểm tra
  đợt 212 xem fallback có dính đúng sau leo thang không.
- **Phát hiện ngoài phạm vi:** F-211-P3-1 (chồng lấn W1a, xem §8);
  F-211-P3-2 (live aggregate 206–210 bị viết lại sóng 7 + 8 trong
  đợt, xem §8); reboot trước đợt #145→#146 (xem §8); runtime
  restart ~04:27Z giết vòng đợi pass d (xem §8). Không push, không
  release/tag.
- **Batch P3 đợt 211 (stage, KHÔNG push): 3 entry / 3 đường dẫn /
  2 file mới + 1 file sửa** — `benchmarks/reverse211/audio-probe-211.mjs`
  (mới), `docs/PHASE9_ROUND211_P3_LIMITS.md` (mới),
  `apps/web/src/lib/reverseAudio207P3.test.ts` (sửa). Scratch (không
  stage): `hidden_files/round211-p3/` — `analyze211.py`,
  `longA211-dive-211.mjs`, `r2p211.py`, `audio-probe-211-longA-
  300s-gop300-720p-{normal-long,normal-a,normal-b,normal-c,
  normal-d}.json`, `probe-211-longA-{normal-long,normal-a,normal-b,
  normal-c,normal-d}.log`, `run-normal-once.sh`,
  `run-normal-once-w1safe.sh`, `run-normal-long.sh`,
  `run-suite211.sh`, `suite211/` (15 log file),
  `suite211.log` (baseline 129/130), `suite211-rerun.log` (130/130),
  `fix-rerun-207P3.log` (4/4 lần PASS), `tsc211.log` (0 lỗi — xem
  chú thích), `vite211.log`, `analyze211-*.out`,
  `longA211-*-clusters.json`, `longA211-*-dive.log`, `r2p211.out`,
  `driver-normals.log` (xem chú thích).
- Chú thích file: `tsc211.log` + `driver-normals.log` KHÔNG được tạo
  đợt này (tsc chạy foreground không redirect file; driver log của
  probe gộp trong từng `probe-211-*.log`) — liệt kê ở trên là theo
  mẫu 210, thực tế không tồn tại; bằng chứng tsc/vite nằm trong
  LIMITS §2 + `vite211.log`. Không bịa file.
- Dữ liệu gốc đối chiếu: `hidden_files/round208-p3/` + `round209-p3/` +
  `round210-p3/` (probe + JSON + analyze), LIMITS P3-210 §3–§9,
  LIMITS P4-210 §4 (luật cụm + dive), aggregate 210 thật (md5
  bba8d36a — bản P3 đọc 02:50–02:53Z), aggregate 209 thật (md5
  c188812b — theo brief + T10-210 §12), aggregate 208 thật (md5
  c9bf886d), aggregate 207 thật (md5 ff28ed36), aggregate 206 thật
  (md5 843864a9), aggregate 205 thật (md5 ba445baa), aggregate 204
  thật (md5 9e93a3cc).
