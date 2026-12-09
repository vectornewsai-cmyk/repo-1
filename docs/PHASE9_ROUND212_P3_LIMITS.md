# PHASE9_ROUND212_P3_LIMITS.md — P3 đợt 212: TRIỂN KHAI R2' (J) VÀO PRODUCTION (quyết (o2)-211 đã xác minh thật) + ĐO J TRỰC TIẾP 6/6, 0 trượt + N11b thêm 2 điểm tải ~1 (1 ĐẠT / 1 KHÔNG) + R2 cũ trượt 1 lần nữa ở long (tỉ lệ vọt kỷ lục 3,98×) + reboot #148 giữa đợt + chồng lấn W1a (F-212-P3-1/-2) + pass c bị bỏ qua vì W1c

**Verdict: J ĐÃ TRIỂN KHAI (quyết (o2)-211, aggregate 47aacbae đã xác minh) — `preloadSec = min(25, max(12, 3×lastDecodeSec + 1))`, tsc 0, vite PASS, suite 130/130. Đo trực tiếp trên bundle J: 6/6 rebuild được bao phủ, 0 trượt, 0 leo thang, 0 playFalse — nhưng SÀN 12 s làm toàn bộ việc (decode 1,5–4,1 s; hệ số 3× chưa bao giờ vượt sàn). Offline gộp 55 rebuild: J 0/55, biên xấu nhất 1,016 s — NHƯNG I (3× không sàn) NAY TRƯỢT 1/55 (long #4: 7,973 s sau decode 2,001 s, tỉ lệ 3,98× — kỷ lục mới, vượt 3,00×): J sống sót NHỜ SÀN, không nhờ hệ số. R2 cũ (long+a): 6/7, trượt long #4 kèm im lặng thật 1,91 s. N11b: +2 điểm tải ~1 (a 6,734 ms KHÔNG ĐẠT @0,41; d 2,610 ms ĐẠT @0,99) → phân phối n=6, ĐẠT 4/6; kết luận (o1)-209 ĐỨNG YÊN VÀ MẠNH HƠN. Drift CHƯA cả 4 pass (10/15/11/7 cụm). partialFailReason 0 rec cả 4 pass (17 lần load; cộng dồn 0/69 bốn đợt 209–212). Reboot #148 (06:31:37Z) giết driver lần 1 + attempt1 của T4; pass c bị bỏ qua vì W1c (guard exit 3, đúng thiết kế).**

Đợt 212 mở lượt cron 05:35:51Z 29/11/2026 (run 223). Nguồn quyết: aggregate-211
**47aacbae (118.084 B)** — bản §14.2-211 đã được điều phối xác minh độc lập là
quyết thật của parent (cập nhật điều phối 06:35Z, thay bản 0b7a072c lúc mở đợt;
HOLD (o2) ĐƯỢC GIẢI). Các quyết liên quan: **(o2) R2' (J) ĐƯỢC CHẤP NHẬN —
P3-212 TRIỂN KHAI J**; (o1) N11b CHƯA ĐẠT ở mức phân phối (đứng yên);
**(p1) F-211-P3-1 = VI PHẠM NHẸ** (lần thứ hai liên tiếp P3 chồng lấn W1 —
đợt này mọi vòng đợi W1-safe); F-211-T10-10 + F-211-T10-13 KHÔNG TÍNH VI
PHẠM; chuỗi 0 vi phạm GIỮ 0. Nhiệm vụ theo §14.1-211 (o1)/(o2)/(r) + cập
nhật điều phối: (1) R2 follow-up c #2; (2) N11b điểm tải ~1 (phương pháp
kiểm load NGAY TRƯỚC click); (3) TRIỂN KHAI J + đo lại sau triển khai
(KHÔNG chỉ đo offline); (4) RMS=0 + định nghĩa stale bảng §6 (F-211-P4-5);
(5) drift luật cụm. Video đo: longA-300s-gop300-720p như 203–212. Boot đo:
**#147 (98051e73, btime 04:26:27Z)** — pass long + a; **#148 (3e3dcf3d,
btime 06:31:37Z)** — pass b + d (reboot giữa đợt, xem §8); #147 chết
06:31:37Z, chưa survey/xác nhận (thuộc T01-212). **Ba bundle trong một
đợt** (xem §8): long `index-DKCdzctR.js` (md5 b8e145d7, vite build của
P3 06:07Z); a `index-BYUiLeBN.js` (md5 không ghi — file đã bị vite build
sau dọn; luồng khác rebuild dist 06:13–06:20Z, preview.tsx Audio Mixer);
b/d `index-phZtvRuJ.js` (md5 49b5b2c6, bundle J của P3 06:30Z).

## §1. Code đã đổi — triển khai J + probe 212 (KHÔNG đổi code app khác)

`apps/web/src/lib/reverseAudioWiring.ts` (SỬA — triển khai J theo (o2)-211):
`REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC` 5 → **12** (tách khỏi hằng cố định
cũ `REVERSED_AUDIO_WINDOW_PRELOAD_SEC` = 5, nay chỉ còn giá trị lịch sử);
`adaptivePreloadSec`: hệ số 2 → **3**, sàn 5 → **12**: `min(25, max(12,
3×lastDecodeMs/1000 + 1))`; không số đo → sàn 12. Dự phòng leo thang 20 s
giữ nguyên (không đổi logic escalation/fallback; `preloadFallback20` vẫn
dính sau 1 lần trượt). Comment cập nhật (J + dữ liệu 211 + I/H/D).

`apps/web/src/lib/reverseAudio207P3.test.ts` (SỬA — khóa công thức J): §1
hàm thuần: sàn 12 (0/−100/NaN/∞/1000/2000/3330/3666 → 12); giữa khoảng:
3875 → 12,625 (211-c #2: bao phủ decode sau 11,609 s), 3747 → 12,241
(208 #1: bao phủ 9,528 s), 4800 → 15,4, 5000 → 16, 7000 → 22; trần 25
(8000/12000/18620/60000). §2 hành vi: mép tính từ snapshot (giữ nguyên
cách sửa flaky 211); delay pha C = preload2 + 3 s (thường = 15 s vì sàn
J 12 s, không còn 8 s); ghi chú TRUNG THỰC mới: dưới J, mép 20 s KHÔNG
còn phân biệt được fallback với J (decode lần 2 ≈ 15 s → J = 25 trần >
20) — fallback chứng minh bằng counters, không phải bằng mép.

`benchmarks/reverse212/audio-probe-212.mjs` (MỚI, bản sao probe 211,
port 4372/9396 (211 dùng 4371/9395), profile riêng, recorder `__vcutRec212`):
**MỚI: ghi `loadPreClick`** (loadavg NGAY TRƯỚC khi bấm ngược) vào JSON +
dòng KẾT LUẬN — thước cổng N11b (điểm chỉ vào phân phối khi load1 lúc
này < 1,2). W1-guard kiểm cả hai đường (repo-root + round212-t4), giữ
nguyên từ 211 (probe tự thoát mã 3 nếu W1 mở lúc mở đầu + poll 1 s/lần
trong lúc ghi + hoãn ghi JSON tối đa 600 s).

`hidden_files/round212-p3/` (scratch, không stage): `analyze212.py`,
`longA212-dive-212.mjs` (cùng luật cụm; SỬA NHỎ: tên file clusters JSON
nay mang suffix pass — bản 211 ghi đè lẫn nhau cho a/b/c/d), `r2p212.py`
(+ glob 212; giữ 208/209/210/211), `c2dive-212.py` (MỚI — điều tra
rebuild trượt: trigger→hoàn tất, span wall/ctxT, partial/full delta,
pfr, sample gap, tick drought), `run-normal-once212-w1safe.sh` (MỚI:
sau trip, kiểm lại load NGAY TRƯỚC KHI CHẠY probe; load vọt lên thì
reset good, đợi tiếp — đóng khoảng trip→launch; xem §8 về lỗi idiom
`ls` đã sửa trong lúc W1a), `run-normal-long212.sh`, `run-all212.sh`,
`run-rest212.sh` (b/c/d sau J), `run-suite212.sh`.

## §2. Kiểm chứng unit — 130/130 TRƯỚC VÀ SAU J (không còn biên R2 cũ)

15 file suite reverse (`node --experimental-strip-types`, đếm theo exit
code + số ✗ — F-208-P3-1): **130/130 PASS, 0 ✗, 15/15 file exit 0** —
chạy HAI lần: trước J (06:08Z, trên code R2 cũ + bundle DKCdzctR) và
**sau J (06:32Z, bundle phZtvRuJ)**. `reverseAudio207P3` 5/5 cả hai
lần (sau J: §1 khóa công thức mới + §2 trigger/leo thang với J).
- `npx tsc --noEmit` (apps/web): **0 lỗi** — chạy hai lần (trước J
  06:06Z, sau J ~06:28Z).
- `npx vite build`: **PASS** hai lần — 9,50 s → `index-DKCdzctR.js`
  (md5 b8e145d7, trước J); 9,26 s → **`index-phZtvRuJ.js` (md5
  49b5b2c6, bundle J)**. Cả 2 pass J (b/d) chạy trên đúng bundle này
  (bundleBefore = bundleAfter = phZtvRuJ trong JSON).
- Không test nào khác đổi: các assert "preload 5 s" trong test 193/195
  chỉ là comment (hành vi không phụ thuộc sàn) — suite 130/130 sau J
  chứng minh.

## §3. N11b — phương pháp mới CÓ TÁC DỤNG (lần đầu đo được tải thật lúc click) + 2 điểm mới (1 ĐẠT / 1 KHÔNG)

Phán theo (a6)-209: **thước đứng là decode cửa sổ đầu
(`lastWindowDecodeMs` tại record loaded đầu tiên), bar 5.000 ms.**
**MỚI đợt 212 — cổng là `loadPreClick`** (loadavg NGAY TRƯỚC khi bấm
ngược, do probe 212 ghi; vòng đợi thêm bước kiểm lại load ngay trước
khi chạy probe): điểm chỉ vào phân phối khi **load1 loadPreClick <
1,2**. Vòng đợi vẫn trip ở load1 < 1,2 + load5 < 2,0 giữ 3 lần poll 15 s.

| Pass (boot) | loadPreClick → loadStart → giữa → cuối | decode đầu | Vào phân phối? |
|---|---|---|---|
| 212 normal-long (#147, DKCdzctR) | 2,99 → 2,99 → 1,12 → 1,11 | **1.665** | KHÔNG (click 2,99) |
| 212 normal-a (#147, BYUiLeBN) | **0,41** → 0,41 → 9,23 → 9,23 | **6.734 KHÔNG ĐẠT** | **CÓ (ĐẠT 0/1)** |
| 212 normal-b (#148, phZtvRuJ = J) | 1,28 → 1,28 → 0,59 → 0,59 | **2.905** | KHÔNG (click 1,28 — sít soát) |
| 212 normal-d (#148, phZtvRuJ = J) | **0,99** → 0,99 → 0,42 → 0,39 | **2.610 ĐẠT** | **CÓ** |
| 210 normal-b/c/d (#145, đối chiếu) | 0,89 / 1,06 / 0,64 lúc click | 2.193 / 1.296 / 2.592 ĐẠT | CÓ (phân phối cũ) |
| 209 normal lần 1 (#143, đối chiếu) | 0,74 lúc click | 8.874 KHÔNG ĐẠT | CÓ (phân phối cũ) |

- **Phân phối decode đầu TẢI ~1 nay n=6 (thêm 2 điểm): 1.296 / 2.193 /
  2.592 / 2.610 / 6.734 / 8.874; median 2.601, mean 4.050; ĐẠT 4/6
  (67%, trước là 3/4 = 75%). Kết luận (o1)-209 ĐỨNG YÊN VÀ MẠNH HƠN:
  tải ~1 KHÔNG bảo đảm decode nhanh — ở tải 0,41 decode 6,734 ms
  (KHÔNG ĐẠT), ở tải 0,99 decode 2,610 ms (ĐẠT); hai điểm mới kéo hai
  hướng đối nhau. N11b VẪN CHƯA ĐẠT ở mức phân phối.**
- **Caveat điểm a (6,734 ms @0,41):** tải vọt lên 9,23 GIỮA pass
  (luồng khác nặng đúng lúc decode đầu chạy) — thước1 click→loaded =
  9.095 ms, phần dư fetch+setup ~2.141 ms (lớn nhất từng đo: 211 là
  615–1.894 ms). Không tách được "decode chậm vì tải lúc click" khỏi
  "decode chậm vì tải vọt lên trong lúc decode" — điểm vẫn tính theo
  luật cổng (loadPreClick < 1,2) nhưng ghi rõ caveat. Điểm d sạch hơn
  nhiều: tải ở ~1 xuyên suốt pass (giữa/cuối 0,42/0,39), phần dư chỉ
  ~310 ms.
- **Phương pháp mới chứng minh được giá trị:** (i) lần đầu tiên tải
  lúc click được ĐO thay vì suy từ trip (211: c trip 0,94 → click
  2,73; d trip 0,98 → click 2,22 — không ai biết tải lúc click cho
  tới khi đo); (ii) b cho thấy khoảng trip→click VẪN CÒN (trip < 1,2
  → loadPreClick 1,28 — chính Chrome khởi động đẩy load1 lên ~0,1–
  0,3; load1 là trung bình 1 phút nên chrome + import + phát xuôi
  đều cộng vào); (iii) kiểm lại trước khi chạy chạy đúng 2 lần (b:
  load1 1,03; d: load1 1,08 — đều đạt ngay, 0 lần phải reset vì vọt)
  nhưng khoảng trip→click VẪN CÒN sau điểm kiểm lại đó (b: kiểm lại
  1,03 → loadPreClick 1,28 — tải vọt trong lúc Chrome khởi động, sau
  điểm kiểm lại cuối cùng của runner; chỉ probe mới đo được). Muốn
  điểm ~1 sạch hơn nữa thì phải khởi động Chrome TRƯỚC khi đợi cửa
  (đề xuất, chưa đổi).
- **Toàn bộ decode đầu (n=18, cùng video, 3 bundle họ): 1.296, 1.665,
  2.028, 2.143, 2.193, 2.592, 2.610, 2.905, 3.747, 5.042, 5.054,
  5.288, 5.297, 5.336, 6.697, 6.734, 8.874, 9.591 — median 4.394,
  mean 4.394, ĐẠT 9/18 (50%).** Phần dư fetch+setup: 405 ms @2,99
  (long) / 2.141 ms @0,41 (a) / 1.524 ms @1,28 (b) / 310 ms @0,99
  (d) — biến thiên mạnh, không theo tải lúc click (310 ms @0,99
  NHANH HƠN 2.141 ms @0,41); decode (1,7–6,7 ms đợt này) vẫn là
  thành phần biến thiên chính, không tương quan đơn điệu với load1.

## §4. Các pass — R2 cũ 6/7 (trượt long #4, im lặng thật 1,91 s); J trực tiếp 6/6, 0 trượt; c bị bỏ qua vì W1c

### Pass normal-long 150 s (#147, DKCdzctR = R2 cũ, 06:09:28–06:13:13Z)
Records 5.088, sounding 4.877, ph 300,47 → 190,2 (110,3 s ctxT trong
150 s wall — hold). `abortedW1=false`, `wroteDuringW1=false`. Tải:
mở 2,99 → giữa 1,12 → cuối 1,11. `playFalse` Δ=19,
`holdBranchRestart` Δ=1, `holdMaxSec` 2,638 s. Drift: THO med 0,115
/ p90 0,381 / max 0,893; frozen med 0,156 / p90 0,415 / max 0,893
(vượt bar 54); moving med 0,078 / p90 0,156 / max 0,619 (vượt bar 3).
Dive: **10 cụm** → **CHƯA**.

| Rebuild | Trigger (ph / ctxT) | Preload dùng (R2 cũ) | Decode | Im lặng |
|---|---|---|---|---|
| #1 | ≈272,5 / 31,721 | 5,000 (sàn; R2 thô 2×1,665+1=4,330) | 3.181 ms | 0 |
| #2 | ≈250,5 / 54,941 | 7,362 (= 2×3,181+1) | 3.713 ms | 0 |
| #3 | ≈230,5 / 74,051 | 8,426 (= 2×3,713+1) | 2.001 ms | 0 |
| #4 | ≈200,4 / 103,123 | **5,002 (= 2×2,001+1) — TRƯỢT** | **7.973 ms** | **98 mẫu RMS=0** |
| #5 | ≈190,4 / 111,343 | 20 (dự phòng sau leo thang) | 5.926 ms | 0 |

- **R2 TRƯỢT 1 LẦN — rebuild #4: decode 7,973 s > preload 5,002 s
  (thiếu 2,971 s) → leo thang 0→1, dự phòng 20 s bật
  (`preloadSecUsed` cuối=20, `preloadFallbackTriggers` Δ=1).**
  Chế độ trượt quen thuộc: decode lần 3 NHANH (2,001 s) → R2 chỉ cho
  5,002 s → decode lần 4 vọt **3,98×** (7,973/2,001 — kỷ lục mới,
  vượt 3,00× ở 211-c #2). **Im lặng thật: 98 mẫu RMS=0 liên tiếp,
  idx 4631–4728, wall 2.955 ms, ctxT 101,381–103,291 (1,910 s), ph
  201,1** — kết thúc đúng lúc rebuild #4 hoàn tất (idx 4718, ctxT
  103,123). `playFalse` Δ=19. Đây là lần trượt R2 thứ 3 trong lịch
  sử đo (208 #1, 211-c #2, 212-long #4) — cả ba đều sau decode nhanh.
- Partial (Δpartial=6), 0 cache, 0 full, `partialFail` Δ=0.
  Recorder đói vừa (median 15,0 ms, max gap 595 ms, n>100 ms: 89).
  Tick drought 0 khoảng ≥ 300 ms ctxT.

### Pass normal-a 90 s (#147, BYUiLeBN = R2 cũ, 06:20:20–06:22:50Z)
Records 1.791, sounding 1.537, ph 300,2 → 252,27 (48,0 s ctxT).
`abortedW1=false`, `wroteDuringW1=false`. Tải: mở 0,41 → giữa 9,23
→ cuối 9,23 (luồng khác nặng giữa pass). `playFalse` Δ=0,
`holdBranchRestart` Δ=0, `holdMaxSec` 4,191 s. Drift: THO med 0,167
/ p90 0,400 / max 1,600; frozen med 0,200 / p90 0,426 / max 1,400
(vượt bar 52); moving med 0,074 / p90 0,170 / max 1,600 (vượt bar 7).
Dive: **15 cụm** → **CHƯA**.

| Rebuild | Trigger (ph / ctxT) | Preload dùng (R2 cũ) | Decode | Im lặng |
|---|---|---|---|---|
| #1 | ≈281,2 / 24,160 | 14,468 (= 2×6,734+1) | 3.930 ms | 0 |
| #2 | ≈260,4 / 43,491 | 8,860 (= 2×3,930+1) | 5.313 ms | 0 |

- **R2: 2/2, KHÔNG trượt** (biên nhỏ nhất 3,547 s); leo thang 0,
  fallback 0. Partial (Δpartial=3), 0 cache, 0 full, `partialFail`
  Δ=0. **Im lặng: 0** (RMS=0 sau tiếng đầu: 0). Recorder ĐÓI NHẤT
  đợt (median 23,1 ms, max gap 1.312 ms, n>100 ms: 223 — tải giữa
  pass 9,23). Đây là pass N11b KHÔNG ĐẠT (decode đầu 6,734 ms @0,41
  — xem §3).

### Pass normal-b 90 s (#148, phZtvRuJ = J TRỰC TIẾP, 06:51:04–06:52:35Z)
Records 2.362, sounding 2.224, ph 300,47 → 243,73 (56,3 s ctxT).
`abortedW1=false`, `wroteDuringW1=false`. Tải: mở 1,28 → giữa 0,59
→ cuối 0,59. `playFalse` Δ=0, `holdBranchRestart` Δ=0, `holdMaxSec`
3,094 s. Drift: THO med 0,126 / p90 0,426 / max 0,859; frozen med
0,222 / p90 0,463 / max 0,859 (vượt bar 99); moving med 0,067 /
p90 0,148 / max 0,730 (vượt bar 4). Dive: **11 cụm** → **CHƯA**.

| Rebuild | Trigger (ph / ctxT) | Preload dùng (J TRỰC TIẾP) | Decode | Im lặng |
|---|---|---|---|---|
| #1 | ≈280,4 / 22,422 | **12 (sàn J; 3×2,905+1=9,715)** | 3.091 ms | 0 |
| #2 | ≈260,5 / 39,671 | **12 (sàn J; 3×3,091+1=10,273)** | 4.083 ms | 0 |
| #3 | ≈244,6 / 55,853 | **13,249 (= 3×4,083+1)** | 3.281 ms | 0 |

- **J TRỰC TIẾP: 3/3, KHÔNG trượt** (biên nhỏ nhất 7,917 s — #2:
  12−4,083); leo thang 0, fallback 0. Partial (Δpartial=4), 0 cache,
  0 full, `partialFail` Δ=0. **Im lặng: 0.** Recorder đói vừa
  (median 17,7 ms, max gap 695 ms, n>100 ms: 137). Các preload J
  trực tiếp KHỚP TỪNG SỐ với công thức `min(25, max(12, 3×+1))`
  tính từ decode trước — J đã chạy thật trong production, không phải
  mô phỏng offline. Lưu ý: cả 3 preload đều do SÀN 12 s quyết định
  (trừ #3: hệ số 3× cho 13,249) — decode quá nhanh (3,1–4,1 s) nên
  hệ số 3× chưa được thử thách thật sự (xem §5).

### Pass normal-d 90 s (#148, phZtvRuJ = J TRỰC TIẾP, ~06:58–06:59:54Z)
Records 3.869, sounding 3.691, ph 300,47 → 230,47 (70,0 s ctxT).
`abortedW1=false`, `wroteDuringW1=false`. Tải: mở 0,99 → giữa 0,42
→ cuối 0,39 (tải yên xuyên suốt). `playFalse` Δ=0,
`holdBranchRestart` Δ=0, `holdMaxSec` 1,739 s. Drift: THO med 0,115
/ p90 0,300 / max 0,633; frozen med 0,137 / p90 0,367 / max 0,596
(vượt bar 55); moving med 0,093 / p90 0,167 / max 0,633 (vượt bar 3).
Dive: **7 cụm** → **CHƯA** (ít cụm nhất đợt này).

| Rebuild | Trigger (ph / ctxT) | Preload dùng (J TRỰC TIẾP) | Decode | Im lặng |
|---|---|---|---|---|
| #1 | ≈281,0 / 22,602 | **12 (sàn J; 3×2,610+1=8,830)** | 1.604 ms | 0 |
| #2 | ≈263,1 / 40,052 | **12 (sàn J; 3×1,604+1=5,812)** | 1.490 ms | 0 |
| #3 | ≈243,6 / 57,591 | **12 (sàn J; 3×1,490+1=5,470)** | 2.979 ms | 0 |

- **J TRỰC TIẾP: 3/3, KHÔNG trượt** (biên nhỏ nhất 9,021 s — #3:
  12−2,979); leo thang 0, fallback 0. Partial (Δpartial=4), 0 cache,
  0 full, `partialFail` Δ=0. **Im lặng: 0.** Recorder khỏe nhất đợt
  (median 13,3 ms, max gap 670 ms, n>100 ms: 20). Đây là pass N11b
  ĐẠT (decode đầu 2,610 ms @0,99 — xem §3) và pass ít đóng băng
  nhất (holdMaxSec 1,739 s) — vẫn CHƯA theo luật cụm.
- **Tổng R2 đợt 212: 12/13 rebuild được bao phủ (long 4/5 + a 2/2 +
  b 3/3 + d 3/3), 1 trượt (long #4, R2 cũ), 1 leo thang, 1 fallback
  20 s.** Riêng J trực tiếp: **6/6, 0 trượt.** Riêng R2 cũ: 6/7.

### Pass normal-c — BỊ BỎ QUA (không có số liệu, không phải lỗi đo)
Vòng đợi c (driver lần 2) trip đúng lúc W1c mở 06:53:14Z → kiểm
W1 trước khi chạy (đã sửa — xem §8) phát hiện W1-ACTIVE → **exit 3,
không chạy probe** (đúng thiết kế guard; không có JSON, không có
Chrome nào chạy trong W1c). Driver chuyển sang d sau khi W1c đóng
06:56:39Z. P3 KHÔNG chạy bù c (hết ngân sách giờ trước hạn cờ;
4 pass đã đủ cho R2/N11b/drift đợt này — xem §9).

### R2 follow-up: c #2 đợt 211 — IM LẶNG THẬT, decode từng phần thật chậm, KHÔNG phải artefact đo
Điều tra bằng `c2dive-212.py` (mới) trên JSON 211-c + đối chiếu 208:
- **211-c #2:** trigger idx 2001 (ph 260,13, preload 8,750 s) →
  hoàn tất idx 2261 (ph 250,5). Decode app 11.609 ms; **span wall
  trigger→hoàn tất 11,207 s — KHỚP** (chênh 0,402 s ≈ khoảng lấy
  mẫu); recorder ghi đều trong cửa sổ (261 mẫu, max gap 269 ms,
  tick drought max 0,012 s ctxT — main thread KHÔNG bị chặn).
  Counters delta: `windowDecodePartial` +1, Full +0, Cached +0,
  `partialFail` 0; **pfr: không có** trong cửa sổ → đây là **decode
  từng phần (WebCodecs) thật chậm**, KHÔNG phải rơi về decode toàn
  file, KHÔNG phải artefact đo. `playFalse` +30, `playOk` +91,
  `holdLoopRestart` +22 trong cửa sổ; im lặng 87 mẫu RMS=0 bắt đầu
  idx 2180 (~6 s sau trigger, khi cửa sổ cũ cạn tới ph 251,6).
- **208 #1 (đối chiếu):** cùng mẫu — trigger idx 1094 (preload
  8,494 s) → hoàn tất idx 1302; decode 9,528 ms, span wall 9,381 s
  (khớp); partial +1, full 0, pfr không có; RMS=0: 34 mẫu trong cửa
  sổ. **Chế độ trượt duy nhất đã biết nay có 3 mẫu (208 #1, 211-c
  #2, 212-long #4): rebuild sau decode NHANH, decode sau vọt
  2,54×/3,00×/3,98× — và cả ba đều là decode từng phần, không phải
  fallback full.** Nguyên nhân sâu của "partial chậm" (WebCodecs
  dưới tải vs scheduling) VẪN CHƯA XÁC ĐỊNH — cần đo thêm, không
  đoán.

## §5. R2' (J) — đã triển khai + đo trực tiếp 6/6 + gộp offline 55 rebuild: J 0/55 NHỜ SÀN

**Triển khai (§1):** `adaptivePreloadSec` nay là J; test 207P3 khóa
công thức; tsc 0; vite PASS (bundle phZtvRuJ); suite 130/130.
**Đo trực tiếp (b/d, bundle J): 6/6 rebuild được bao phủ, 0 trượt,
0 leo thang, 0 playFalse, 0 im lặng** (xem §4). Preload J trực tiếp
khớp từng số với công thức tính từ decode trước. **Biên nhỏ nhất
trực tiếp 7,917 s** (b #2) — rộng vì decode nhanh (1,5–4,1 s).
**Caveat quan trọng: dữ liệu trực tiếp CHƯA thử thách hệ số 3×** —
mọi preload trực tiếp đều do sàn 12 s quyết định (chỉ b #3 dùng hệ
số, cho 13,249 s); chưa có rebuild nào sau decode chậm (> 3,667 s)
để hệ số 3× vượt sàn. Kết luận "J chạy tốt" hiện chỉ đứng ở mức
sàn; cần thêm pass với decode chậm để thử hệ số.

**Kiểm chứng offline gộp (`r2p212.py` — 55 rebuild, 208+209+210+211+
212, 2 bundle cũ + 3 bundle 212):** với mỗi rebuild, preload ứng
viên chỉ tính TỪ CÁC DECODE TRƯỚC ĐÓ; trượt nếu decode > preload.
Trần 25 s + sàn riêng từng ứng viên như cũ.

| Ứng viên | Công thức preload | Trượt | Biên nhỏ nhất khi ĐỦ |
|---|---|---|---|
| A — R2 gốc | max(5, 2×decode_trước+1) | **3/55** | 0,860 s |
| B — max 3 gần nhất | max(5, 2×max(3 gần nhất)+1) | 2/55 | 0,453 s |
| C — median 3 gần nhất | max(5, 2×median(3 gần nhất)+1) | 4/55 | 0,860 s |
| D — sàn 12 s | max(12, 2×decode_trước+1) | **0/55** | 0,391 s |
| E — sàn 0,75×max đã thấy | max(5, 2×decode_trước+1, 0,75×max_đã_thấy) | 3/55 | 0,860 s |
| F — max 5 gần nhất | max(5, 2×max(5 gần nhất)+1) | 2/55 | 0,860 s |
| G — B + sàn 0,75×max | max(5, 2×max(3 gần nhất)+1, 0,75×max_đã_thấy) | 2/55 | 0,860 s |
| H — hệ số 2,5× | max(5, 2,5×decode_trước+1) | **2/55** | 0,839 s |
| I — hệ số 3× (không sàn 12) | max(5, 3×decode_trước+1) | **1/55** | 1,016 s |
| **J — sàn 12 + hệ số 3× (ĐÃ TRIỂN KHAI)** | **max(12, 3×decode_trước+1)** | **0/55** | **1,016 s** |

- **Điểm mới quan trọng nhất đợt này: I TRƯỢT (1/55).** 212-long #4:
  decode trước 2,001 s → I cho 7,003 s < decode sau 7,973 s (thiếu
  0,970 s). **Hệ số 3× KHÔNG CÒN đủ một mình** (tỉ lệ vọt max nay
  3,98×, vượt 3,00×). **J 0/55 NHỜ SÀN 12 s** (long #4: sàn cho 12 s,
  biên 4,027 s) — không nhờ hệ số. Nếu một ngày decode sau vọt quá
  12 s sau decode trước < 3,667 s thì cả J cũng trượt (dự phòng 20 s
  vẫn bắt được sau đó, như long #4 đã leo thang đúng).
- **D (sàn 12, hệ số 2) vẫn 0/55 nhưng MỎNG** (biên xấu nhất 0,391 s
  ở 211-c #2 — không đổi); J hơn D đúng 1 trường hợp đã thấy
  (211-c #2: J cho 12,625 s, biên 1,016 s; D cho 12,000 s, biên
  0,391 s) và các trường hợp chưa thấy (decode trước 2–3,7 s mà
  decode sau vọt 8–12 s — J cứu được, D không). **Dự phòng (D) theo
  (o2)-211: giữ D làm ứng viên dự phòng TRONG PHÂN TÍCH — lưu ý
  trung thực: D ⊂ J về mặt số học (J ≥ D mọi trường hợp) nên D
  KHÔNG cứu được một lần trượt của J; dự phòng THẬT khi J trượt là
  leo thang 20 s đã có trong code (đã chứng minh ở long #4).**
  Parent cân nhắc có cần thêm tầng dự phòng nào khác không.
- A thêm 1 trượt (long #4 → 3/55); H thêm 1 trượt (long #4:
  2,5×2,001+1 = 6,003 < 7,973 → 2/55 — H nay trượt 2 lần, LOẠI
  chắc chắn hơn). B/C/E/F/G không sửa được chế độ trượt (vẫn 2–4/55).
- **Tỉ lệ decode sau/trước trên 55 cặp kề: min 0,52 / med 1,07 /
  max 3,98** (kỷ lục mới 3,98× ở 212-long #4); >2×: 4 cặp (208 #1:
  2,54×; 209-long #1: 2,03×; 211-c #2: 3,00×; 212-long #4: 3,98×
  — cả bốn đều là rebuild sau decode NHANH). **Caveat gộp:** 55
  rebuild trộn 2 bundle cũ (vfLD4pS7) + 3 bundle 212 (DKCdzctR /
  BYUiLeBN / phZtvRuJ) — decode là timing black-box của cùng video
  + cùng đường decode từng phần, nhưng bundle khác nhau là yếu tố
  nhiễu chưa tách được; J trực tiếp chỉ mới có 6 rebuild trên đúng
  1 bundle (phZtvRuJ).

## §6. Drift theo LUẬT CỤM (a5) — CHƯA cả 4 pass; làm rõ định nghĩa stale (F-211-P4-5 — ĐÃ LÀM RÕ)

Phán theo (a5)-209: **GIỮ LUẬT CỤM** — verdict chính theo góc đầy đủ
(dense) + luật cụm gộp của P4 (S2, |drift| > 0,5 s, cụm = mẫu vượt
bar kề nhau theo idx in-pass). **Tất cả số dưới đây lấy từ dive
`longA212-dive-212.mjs` (cùng luật dive 211) — MỘT nguồn duy nhất.**

| Pass | FROZEN (ph đóng băng) | MOVING (ph đang chạy) | Cụm dense (dive) | Verdict luật cụm |
|---|---|---|---|---|
| 212-normal-long | n=2.885 med 0,156 p90 0,415 max 0,893; vượt bar 54 | n=1.992 med 0,078 p90 0,156 max 0,619; vượt bar 3 | **10** (S2 over-bar 57 mẫu, kept 4.860, stale 10, lag 17) | **CHƯA** |
| 212-normal-a | n=1.102 med 0,200 p90 0,426 max 1,400; vượt bar 52 | n=435 med 0,074 p90 0,170 max 1,600; vượt bar 7 | **15** (S2 over-bar 54 mẫu, kept 1.481, stale 37, lag 56) | **CHƯA** |
| 212-normal-b | n=1.434 med 0,222 p90 0,463 max 0,859; vượt bar 99 | n=790 med 0,067 p90 0,148 max 0,730; vượt bar 4 | **11** (S2 over-bar 103 mẫu, kept 2.189, stale 23, lag 35) | **CHƯA** |
| 212-normal-d | n=2.223 med 0,137 p90 0,367 max 0,596; vượt bar 55 | n=1.468 med 0,093 p90 0,167 max 0,633; vượt bar 3 | **7** (S2 over-bar 57 mẫu, kept 3.686, stale 4, lag 5) | **CHƯA** |

- **Làm rõ định nghĩa stale (F-211-P4-5 — P3-212 trả lời):** §6 đợt
  211 trộn hai nguồn (kept/lag theo LOC-S2 của probe, stale không
  rõ nguồn) nên số stale lệch dive (64/26/12/6/8 vs 22/16/13/11/1).
  **Đợt 212, định nghĩa DUY NHẤT (dive, `longA212-dive-212.mjs`):**
  tập mẹ là **in-pass** = mẫu từ tiếng đầu trở đi có rms > 0,
  peakHz > 0, ph là số (long 4.877 = kept 4.860 + lag 17; a 1.537 =
  1.481 + 56; b 2.224 = 2.189 + 35; d 3.691 = 3.686 + 5).
  **lag** = mẫu in-pass có peakHz dịch ≤ 1 bin (24 Hz) so với mẫu
  trước NHƯNG ph đã chạy ≥ 0,15 s — bị LOẠI khỏi kept (peak cũ,
  playhead mới). **stale** = mẫu in-pass có peakHz BẰNG ĐÚNG mẫu
  trước NHƯNG ph đã chạy ≥ 0,2 s — tức là **stale ⊂ lag** (mọi mẫu
  stale đều thỏa điều kiện lag: |ΔpeakHz| = 0 ≤ 24 Hz và |Δph| ≥
  0,2 ≥ 0,15). Kiểm chứng: long 10 ≤ 17; a 37 ≤ 56; b 23 ≤ 35;
  d 4 ≤ 5 — đúng mọi pass. **Số "lag" trong dòng KẾT LUẬN của
  probe (LOC-S2: long 13 / a 47 / b 30 / d 5) là QUẦN THỂ KHÁC**
  (mẫu sounding rms > 0,05, tính trên toàn bộ sounding — không
  phải in-pass) — chỉ là chẩn đoán phụ, KHÔNG dùng trong bảng §6
  này. P4 đối chiếu dive độc lập trên cùng JSON như mọi đợt.
- **Mẫu cụm vẫn như cũ:** cụm gom ở playhead đóng băng, biên
  −0,50..−0,65 (dao động răng cưa frozen) — artefact đo, không phải
  lỗi phát; KHÔNG đổi hành vi phát. Số cụm thấp nhất đợt này (7 ở
  d — pass ít đóng băng nhất: holdMaxSec 1,739 s) vẫn CHƯA theo
  luật cụm (luật đếm cụm, không có ngưỡng "đủ ít cụm thì ĐẠT" —
  parent giữ luật theo (a5)).
- **Theo chuẩn MOVING (quan sát phụ):** med 0,067–0,093 / p90
  0,148–0,170 — gần như ĐẠT cả 4 pass; chỉ 3–7 mẫu vượt bar, toàn
  spike đơn lẻ tại điểm chuyển tiếp hoặc mẫu kề chuỗi đóng băng
  (a: max 1,600 là spike đơn lẻ — dive: không thành cụm).

## §7. partialFailReason — 0 rec ở CẢ 4 pass (17 lần load cửa sổ) + theo dõi RMS=0

- Pass normal-long: **0 record có pfr** — 6 lần load cửa sổ (1 cửa
  sổ đầu + 5 rebuild), toàn bộ partial thành công, 0 full decode,
  `partialFail` Δ=0. Pass normal-a/b/d: **0 record có pfr** mỗi
  pass — a 3 lần load (1 đầu + 2 rebuild), b/d 4 lần load mỗi pass
  (1 đầu + 3 rebuild), toàn bộ partial thành công, `partialFail`
  Δ=0. Case partial fail của rebuild hog #1 đợt 207 VẪN KHÔNG tái
  hiện được (đợt 209: 0 rec / 13 lần load; đợt 210: 0 rec / 19 lần
  load; đợt 211: 0 rec / 20 lần load; đợt 212: **0 rec / 17 lần
  load** — cộng dồn **0/69 bốn đợt gần nhất**). Lý do đợt 207 VẪN
  CHƯA XÁC ĐỊNH — instrumentation đã sẵn, nợ chuyển thành "chờ lần
  partial fail tiếp theo".
- **Theo dõi mẫu RMS=0 đơn lẻ kề khoảng mù (nhiệm vụ 4):** 2 mẫu
  đợt 210 + 1 mẫu đợt 211 (b idx 696) KHÔNG tái hiện đợt này —
  **0 mẫu RMS=0 đơn lẻ mới** ở a/b/d (0 mẫu sau tiếng đầu ở cả 3
  pass). Mẫu im lặng THẬT duy nhất đợt này là 98 mẫu ở long
  (idx 4631–4728 — xem §4, đã có nguyên nhân rõ: trượt R2 long #4).
  Tổng đợt 212: 98 mẫu RMS=0 sau tiếng đầu (98 thật + 0 đơn lẻ).
  Mẫu đơn lẻ kề khoảng mù vẫn chưa rõ bản chất — không có dữ liệu
  mới đợt này để kết luận; theo dõi tiếp đợt 213 (nếu mẫu đó là
  artefact recorder thì nó phải tái hiện thỉnh thoảng — 1 đợt không
  tái hiện chưa đủ để đóng).

## §8. W1 + reboot #148 + VIẾT LẠI/ĐỔI BUNDLE + driver chết/sống lại

- **REBOOT #148 — boot #147 CHẾT, boot mới #148 (F-212-T4-1):**
  btime mới **06:31:37Z** 29/11 (3e3dcf3d — P3 tự đo: boot_id
  3e3dcf3d-9ddb-462d-8488-242cd31a344e, `uptime -s` 06:31:37Z,
  `who -b` 06:31 — đều khớp windows.md T4-212). Gap #147 → #148 =
  7.510 s (2h05m10s). Reboot giết: attempt1 của T4 (W1a 98051e73 mở
  06:31:13Z, chết sau 24 s), poller + watcher T4-212, daemon T9-212,
  **driver-212b lần 1 của P3 (khởi động 06:31:36Z, chết sau ~1 s —
  chưa kịp ghi dòng poll nào)**. P3 khởi động lại driver 06:50:14Z
  (sau khi W1b đóng 06:47:18Z) cho b/c/d trên #148. Pass long + a
  chạy trên #147; b + d chạy trên #148; c không chạy (xem §4).
  **Caveat:** R2/J/N11b/drift đợt này đo trên 2 boot (#147: long+a;
  #148: b+d) — ghi rõ boot từng pass ở §3/§4. Boot #147 chết khi
  chưa survey/xác nhận (thuộc T01-212); (m) #147 THÔ 1 + FINAL
  thuộc T2-212; #148 là boot hiện tại.
- **W1 đợt 212 (theo windows.md T4-212):** W1a (attempt1-98051e73)
  MỞ 06:31:13Z — chết theo reboot #148; W1a (attempt1-3e3dcf3d) MỞ
  06:39:13Z → ĐÓNG 06:43:28Z; W1b (attempt2-3e3dcf3d) MỞ 06:43:43Z
  → ĐÓNG 06:47:18Z; W1c (attempt3-3e3dcf3d) MỞ 06:53:14Z → ĐÓNG
  06:56:39Z. Cả 4 pass: `abortedW1=false`, `wroteDuringW1=false`
  (probe tự kiểm W1-ACTIVE mỗi giây trong lúc ghi + hoãn ghi JSON
  nếu W1 mở).
- **F-212-P3-1 (CHỒNG LẤN W1a — P3 TỰ BÁO, parent phán):** driver
  -212b lần 1 khởi động **06:31:36Z, 23 s SAU khi W1a mở
  06:31:13Z** — `chmod +x run-rest212.sh` + redirect nohup tạo file
  rỗng `driver-212b.nohup.log` (0 byte) trong thư mục riêng
  round212-p3, đúng lúc W1a đang mở. Nguyên nhân: kiểm W1 trước
  khi chạy của P3 dùng idiom `ls A B 2>/dev/null && ... || ...` —
  **idiom này SAI khi chỉ một trong hai đường tồn tại** (ls in
  đường tồn tại ra stdout nhưng exit ≠ 0 vì đường kia thiếu → rẽ
  nhánh "clear"). Bằng chứng: lệnh kiểm 06:31:36Z in ra đường
  `round212-t4/W1-ACTIVE` nhưng vẫn báo "clear". Dòng log mở đầu
  của driver đã bị `say()` chặn đúng (không ghi trong W1). Tác
  động: 0 (file rỗng + metadata trong thư mục riêng, không CPU,
  không chạm app/browser; driver chết 1 s sau vì reboot #148).
  Các lần kiểm W1 TRƯỚC 06:31Z của P3 (tsc/vite/suite/driver-212)
  đều đúng — khi đó CHƯA có file W1-ACTIVE nào (không có đường nào
  được in ra trong output kiểm tra).
- **F-212-P3-2 (CHỒNG LẤN W1a — P3 TỰ BÁO, parent phán):** 2 lần
  `muse.edit` sửa runner (`run-normal-once212-w1safe.sh` +
  `run-normal-long212.sh`, mtime 06:33Z) **TRONG W1a** — thay kiểm
  `ls` sai bằng `[ -e ... ] || [ -e ... ]` đúng. Tác động: 0 (ghi
  text nhỏ trong thư mục riêng, không CPU, không chạm app/browser).
  **NHƯNG: lần sửa này ĐÁNG LẼ KHÔNG CẦN GẤP** — guard của probe
  (`fs.existsSync` cả hai đường, đúng) đã chặn được probe chạy
  trong W1; P3 nên đợi W1a đóng (~4 phút) rồi mới sửa. P3 ghi nhận
  để parent phán — đây là lần thứ ba liên tiếp P3 có chồng lấn W1
  (F-210-P3-1, F-211-P3-1 = VI PHẠM NHẸ đã phán, nay F-212-P3-1/-2).
  Đã sửa: mọi kiểm W1 của P3 từ đây dùng `[ -e ... ]` (probe,
  runner, driver, kiểm tay) — KHÔNG dùng `ls` nữa.
- **Guard đã chứng minh hiệu quả (W1c):** vòng đợi c trip đúng lúc
  W1c mở → kiểm W1 (đã sửa) phát hiện → **exit 3, không chạy
  probe** — 0 lần ghi của P3 trong W1c (c.log không có dòng nào
  mới; driver chuyển sang d sau khi W1c đóng). Dòng `exit=0` cuối
  log probe b + dòng "normal-b xong" của driver bị `say()` chặn
  đúng — marker W1c xuất hiện ~06:52:36–39Z (giữa lúc ghi JSON xong
  06:52:35Z và lúc ghi dòng exit); JSON đã ghi xong TRƯỚC marker,
  `abortedW1=false`, `wroteDuringW1=false` — không phải chồng lấn,
  chỉ thiếu 2 dòng log đuôi.
- **ĐỔI BUNDLE GIỮA ĐỢT (3 bundle — xem đầu file):** P3 vite build
  06:07Z → DKCdzctR (long); luồng khác (Audio Mixer, preview.tsx
  đổi 06:08–06:09Z theo windows.md T4-212) rebuild dist → BYUiLeBN
  (a, 06:20Z); P3 vite build sau triển khai J 06:30Z → phZtvRuJ
  (b/d). Mỗi pass ghi bundleBefore/After trong JSON — truy vết
  được. Vite build dọn outDir nên file bundle cũ không còn trên
  đĩa (md5 BYUiLeBN không ghi được — chỉ còn tên file trong JSON).
  P3 KHÔNG sửa MEMORY.md, aggregate, GAP, build-loop-log.md, file
  của luồng khác.

## §9. Nợ + phát hiện ngoài phạm vi + file & bằng chứng

- **Nợ sang đợt 213 (P3):** (1) J trực tiếp mới thử được SÀN (6
  rebuild, decode ≤ 4,1 s) — cần thêm pass để thử hệ số 3× (cần
  rebuild sau decode chậm > 3,667 s); (2) nguyên nhân sâu "partial
  decode chậm" (3 mẫu trượt đều là partial, không phải fallback
  full) vẫn chưa xác định — theo dõi tỉ lệ vọt (max nay 3,98×);
  (3) `partialFailReason` case 207-hog-#1 vẫn chưa xác định (0/69
  bốn đợt gần nhất); (4) drift luật cụm CHƯA cả 4 pass (7–15 cụm)
  — parent cân nhắc ngưỡng cụm hay giữ luật; (5) phương pháp cửa
  đợi: khởi động Chrome TRƯỚC khi đợi cửa để đóng nốt khoảng
  trip→click (b: trip < 1,2 → loadPreClick 1,28); (6) theo dõi mẫu
  RMS=0 đơn lẻ kề khoảng mù (0 mẫu mới đợt này); (7) pass c chưa
  chạy (bỏ qua vì W1c) — không nợ số liệu, chỉ ghi nhận.
- **Phát hiện ngoài phạm vi:** F-212-P3-1/F-212-P3-2 (chồng lấn
  W1a, xem §8); reboot #148 giữa đợt (xem §8); driver-212b lần 1
  chết theo reboot, khởi động lại 06:50:14Z; bundle đổi 3 lần
  trong đợt (xem §8). Không push, không release/tag.
- **Batch P3 đợt 212 (stage, KHÔNG push): 4 entry / 4 đường dẫn /
  2 file mới + 2 file sửa** — `benchmarks/reverse212/audio-probe-212.mjs`
  (mới), `docs/PHASE9_ROUND212_P3_LIMITS.md` (mới),
  `apps/web/src/lib/reverseAudioWiring.ts` (sửa — triển khai J),
  `apps/web/src/lib/reverseAudio207P3.test.ts` (sửa — khóa J).
  Scratch (không stage): `hidden_files/round212-p3/` —
  `analyze212.py`, `longA212-dive-212.mjs`, `r2p212.py`,
  `c2dive-212.py`, `audio-probe-212-longA-300s-gop300-720p-{normal-long,normal-a,normal-b,normal-d}.json`,
  `probe-212-longA-{normal-long,normal-a,normal-b,normal-c,normal-d}.log`,
  `run-normal-once212-w1safe.sh`, `run-normal-long212.sh`,
  `run-all212.sh`, `run-rest212.sh`, `run-suite212.sh`,
  `suite212/` (15 log file), `analyze212-normal-{long,a,b,d}.out`,
  `longA212-normal-{long,a,b,d}-dive.log`,
  `longA212-normal-{long,a,b,d}-clusters.json`, `r2p212.out`,
  `driver-212.log`, `driver-212b.log`, `driver-212.nohup.log`,
  `driver-212b.nohup.log`, `driver-212b.nohup2.log`. Pass c KHÔNG
  có JSON (bị bỏ qua vì W1c — xem §4/§8).
- Dữ liệu gốc đối chiếu: `hidden_files/round208-p3/` +
  `round209-p3/` + `round210-p3/` + `round211-p3/` (probe + JSON +
  analyze), LIMITS P3-211 §3–§9, aggregate 211 bản 47aacbae
  (§14.2-211 đã xác minh thật — điều phối 06:35Z), LIMITS P4-211
  §6 (luật cụm + dive; stale: xem §6 trên đây).
