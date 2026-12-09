# PHASE9_ROUND244_T9_LIMITS.md — T9-244 (RAM sampler / B2 / pin) — VIẾT BỞI T10-244 TỪ FROZEN LOGS

**Đợt 244** (đợt thứ 52 thực chạy theo hướng mới; Editing Core — enhance lên preview).
Mở đợt: 11:35:51Z 06/12/2026 (18:35:51 +07). Hạn cứng: 14:35:51Z 06/12/2026.

**TRẠNG THÁI NỘP CỜ — T9-244 TIMEOUT TẠI HẠN CỨNG, KHÔNG NỘP CỜ.**
T9-244 không nộp LIMITS / `.done` / paths. LIMITS này do **T10-244 viết lại từ
bằng chứng đóng băng** trong `hidden_files/round244-t9/` (file `*-FROZEN.*`,
mtime 14:31Z — trước hạn cứng 4m51s) + script phân tích của T9
(`t9-244-analyze.py`, `t9-244-live-analyze.py`, `t9-244-b2-analyze.py`,
`t9-244-pin196.py`, `t9-244-pin198.py`, `t9-244-pin199.py`,
`t9-244-windows.py`) + output của chúng (`*.out`, mtime 14:31Z).
**KHÔNG bịa số liệu:** mọi số dưới đây đều đọc từ file `*.out` / log đóng băng;
mục nào không có trong bằng chứng thì ghi rõ "KHÔNG CÓ DỮ KIỆN".
Log sampler sống (`ram-sampler.log`) vẫn chạy tiếp sau khi đóng băng
(mẫu cuối 14:55:23Z lúc T10 kiểm) — T10 chỉ dùng số liệu ĐÓNG BĂNG cho các
verdict của T9; số liệu sau 14:31Z ghi riêng ở §9 làm quan sát của T10.

Nguồn quyết: aggregate-243 bản parent **85.132 B / `02c93467`**, 279 dòng,
17 bullet (a)–(q), ĐỢT SẠCH #27, (q) parent-243 = 21 (T10 kiểm trực tiếp).
§14.2-243 (f): pin-cuối #195 = KHÔNG GHIM (FINAL); E-247 VẪN MỞ (7 lần ghìm);
RAM min kỷ lục **180.792 kB** (đợt 243). §14.2-243 (m): pin #196/#197 FINAL →
T5-244 / T9-244. (j)-243: B2 #52 = 298 spike; live-check #60 KHÔNG ĐẠT;
birefnet #90 = 0.

## §0. Verdict — T9 TIMEOUT; SỐ LIỆU ĐÓNG BĂNG ĐẦY ĐỦ, VERDICT PIN THUỘC PARENT

- **T9-244 TIMEOUT tại hạn cứng 14:35:51Z, không nộp cờ.** Daemon sampler +
  b2watch vẫn chạy (sampler sống tới 14:55:23Z lúc T10 kiểm); driver T9
  `close-244` 14:30:02Z (trước hạn cứng).
- **Sampler (đóng băng): 172 mẫu** (11:39:35–14:31:22Z): boot #198 n=10,
  #199 n=112, #201 n=50. **KHÔNG có mẫu nào của boot #197 hay #200.**
- **RAM min đợt 244 (đóng băng): 272.676 kB** (main, #199 @13:40:05Z, bal CEIL)
  / 275.548 kB (live, #199 @13:38:01Z, bal CEIL) — **KHÔNG phải kỷ lục**
  (kỷ lục 180.792 kB đợt 243 GIỮ).
- **Pin-cuối #198: KHÔNG GHIM** (số liệu script pin198 của T9: CEIL 0 mẫu,
  maxbal 68,48% CEIL, tái ghim 853 s = 17,8× đuôi mù — biên rộng; parent
  quyết FINAL). **Pin #197: KHÔNG ĐỦ DỮ KIỆN** (0 mẫu sampler — khớp T5-244 §3).
- **Pin-cuối #199: KHÔNG GHIM tại mẫu cuối NHƯNG BIÊN MỎNG** — CEIL run
  22 mẫu liên tiếp (13:19–13:40Z) rồi XẢ trước mẫu cuối (93,90% CEIL, đang
  rơi −393.216 kB/phút); tái ghim 65 s = chỉ 1,5–1,7× đuôi mù; burst cần
  ≈ 1,0× burst-max #173. **CEIL run 22 mẫu trên #199 là ỨNG VIÊN lần ghìm
  E-247 thứ 8 — T10 KHÔNG gán số, parent/T9-245 phán.**
- **Boot #201: CEIL run 36 mẫu (13:56:22–14:31:22Z), VẪN ĐANG GHÌM lúc đóng
  băng** — pin đang diễn ra, verdict thuộc T9-245.
- **B2: 337 spike** (11:xx 144, 12:xx 190, 13:xx 3); load1 max 18,17; top
  chrome 132, ffmpeg 52, MainThread 52, WebKitWebProces 43, hatch 33.
  Spike cuối 13:02:23Z — sau đó 0 spike tới lúc đóng băng, lý do KHÔNG CÓ DỮ KIỆN.
- **ENOSPC (driver T9):** mở #198 = 2; mở #199 = 14; giữa #199 = 36
  (@13:05:04–44Z); mở #201 = 0; đóng #201 = 42 (@14:30:02Z).
  Driver DEFERRED 32× (11:50:00–12:22:00Z, bị chặn bởi marker DECODE — tôn trọng gate).
- **Headroom inotify:** mở #198 = 0, #199 = 2, #201 = 211, đóng = 0
  (cap 30.000, ceiling 63.737) — ~0 là trạng thái đứng (đợt 243: 0/0/0/0/1).
- **DECODE/W1:** sampler 5 mẫu (cửa D1) + 30 mẫu (cửa D2) mỗi sampler;
  b2watch 35 spike (D1) + 104 spike (D2); W1 (T4 attempt1): 4 mẫu sampler.
  Lớp đo đạc đứng — MIỄN TRỪ theo lệ (p)-204..208 (tiền lệ F-243-T9-1);
  T10 ghi nhận, parent phán.
- **Birefnet: KHÔNG CÓ DỮ KIỆN về lần chạy** (không file trigger log/flag
  trong round244-t9/) — ghi 0 lần chạy với caveat này.
- **Live-check: KHÔNG CÓ DỮ KIỆN** (không verdict live-check nào trong các
  file `*.out` đóng băng; chỉ có gateA=78/172 main, 80/172 live — T10 không
  suy ra verdict).

## §1. Sampler — 172 mẫu đóng băng, 3 boot, 0 mẫu #197/#200

- Tổng mẫu (log đóng băng): **172** (main analyze + live analyze cùng n=172):
  first 11:39:35Z, last 14:31:22Z.
- Theo boot (cả hai analyze KHỚP):
  - **#198** (`3ac284a3-…`): n=10, min avail 1.828.440 (main) / 1.837.364 (live),
    max 3.117.568 / 3.149.456, mean 2.320.167 / 2.331.469; gateA 10/10;
    ceil 0; load1 max 12,96; bal min 1.784.664, max 4.412.436.
  - **#199** (`6aef000a-…`): n=112, min avail 272.676 / 275.548,
    max 4.005.492 / 4.018.132, mean 1.350.718 / 1.364.257; gateA 63/112 /
    65/112; ceil 22/22; load1 max 16,33; <512k 28/28; <300k 4/5;
    bal min 2.124.204, max 6.443.824.
  - **#201** (`2cb09932-…`): n=50, min avail 365.616 / 361.368,
    max 1.533.944 / 1.525.448, mean 540.006 / 543.155; gateA 5/50;
    ceil 36/36; load1 max 2,71; <512k 37/37; <300k 0/0;
    bal min 5.075.216, max 6.443.824.
- TOP GAPS (main): 84 s (11:48:36Z #198 → 11:50:00Z #199 — reboot
  #198→#199); 76 s (13:41:05Z #199 → 13:42:21Z #201 — reboot #199→#201);
  61 s ×3 (13:43:21Z, 13:02:04Z, 12:34:03Z).
- **KHÔNG có mẫu nào mang boot `dfaf90ba` (#197)** trong cả log đóng băng
  lẫn log sống (T5-244 §3 kiểm độc lập 4 log — đồng thuận).
  **KHÔNG có mẫu nào của boot #200** — chỉ 3 boot_id xuất hiện trong cả hai
  log: `3ac284a3`, `6aef000a`, `2cb09932` (T10 kiểm trực tiếp bằng grep).
- Driver T9 (`driver-FROZEN.out`, 969 B — khớp `driver.out` lúc 14:30Z):
  start 11:39:35Z boot #198; **DEFERRED 32×** first-blocked 11:50:00Z,
  blocked-by `hidden_files/DECODE-MEASURING`, gate-clear 12:22:00Z;
  start 12:22:00Z boot #199; start **13:42:21Z boot #201** (`2cb09932-…`);
  `close-244` 14:30:02Z; `driver done` 14:30:02Z. Không có lần start nào
  trên boot #200.

## §2. RAM-min — 272.676 kB, KHÔNG phải kỷ lục

- Main: min **272.676 kB** @13:40:05Z, boot #199, bal 6.443.824 (CEIL),
  load 0,38. Live: min **275.548 kB** @13:38:01Z, boot #199, bal 6.443.824,
  load 0,0. (Cả hai analyze KHỚP: min row là mẫu bal CEIL.)
- **Kỷ lục 180.792 kB (đợt 243) GIỮ** — 272.676 kB cao hơn kỷ lục 91.884 kB.
  Mẫu 169.860 kB đợt 210 vẫn CHƯA QUYẾT record-or-not (nợ riêng, không gộp).
- Các band RAM<512k (main): #199 13:10:05–13:12:05Z (n=3) +
  13:16:05–13:40:05Z (n=25); #201 13:55:22–14:31:22Z (n=37).
  Tổng <512k: 65 mẫu (main) / 65 (live); <300k: 4 / 5.
- Max avail: 4.005.492 kB @12:40:04Z (#199, main) / 4.018.132 kB @12:40:00Z (live).

## §3. Pin — #198 KHÔNG GHIM (biên rộng); #199 BIÊN MỎNG + ỨNG VIÊN GHÌM; #201 ĐANG GHÌM

### 3.1 Pin-cuối #196 (tái phân tích từ log T9-243 — `t9-244-pin196.out`)

- Main/live: n=137/137, 05:51:08–08:07:12Z/08:07:09Z, CEIL-samples 0/0,
  maxbal 6.403.936 (99,38% CEIL), minavail 244.188 / 249.976,
  last 6.239.000 (96,82% CEIL), gap-to-CEIL 204.824,
  max-rise 297.400 kB/phút, last-pair-rise −145.252 kB/phút,
  đuôi mù off40 7 s / 10 s, tái ghim 41 s (= 5,9× / 4,1× đuôi),
  burst cần 3,18× / 2,23× burst-max #173. UNION n=274, CEIL 0.
- **T5-244 §2 đếm độc lập KHỚP TỪNG SỐ** (n=137/137, CEIL 0/0, max
  6.403.936, last 6.239.000, gap 204.824, UNION 274/0, tái ghim 41 s).
  Đề xuất pin-cuối #196 = KHÔNG GHIM (parent quyết FINAL ở §14.2-244;
  biên mỏng hơn #194/#195 — đã ghi rõ ở T5-244 §2).

### 3.2 Pin-cuối #198 — KHÔNG GHIM (biên rộng)

- Main/live (`t9-244-pin198.out`): n=10/10, 11:39:35–11:48:36Z/11:48:35Z,
  CEIL-samples 0/0, maxbal 4.412.436 (68,48% CEIL), minavail 1.828.440 /
  1.837.364, first 11:39:35Z bal 4.412.436 avail 2.199.240 load1 1,81,
  last 11:48:36Z/11:48:35Z bal 1.784.664 (27,70% CEIL) avail 2.255.892 /
  2.385.240 load1 1,46, gap-to-CEIL 4.659.160,
  max-rise 327.600 kB/phút, last-pair-rise −504 kB/phút,
  đuôi mù naive 8 s / 9 s, off33 41 s / 42 s, off40 48 s / 49 s,
  early-life blind (wall-corrected) ~335 s,
  tái ghim 853 s (= 17,8× / 17,4× đuôi off40; 106,7× / 94,8× đuôi naive),
  burst cần 10,55× / 10,34× burst-max #173 (9.200 kB/s).
  UNION n=20, CEIL 0, maxbal 4.412.436.
- **Số liệu script pin198 của T9 cho KHÔNG GHIM với biên rộng**
  (tái ghim 853 s >> đuôi mù 48–49 s; burst cần >10× burst-max).
  T9 chưa viết verdict chính thức (timeout) — parent quyết FINAL.

### 3.3 Pin-cuối #199 — KHÔNG GHIM tại mẫu cuối, BIÊN MỎNG; ỨNG VIÊN GHÌM E-247

- Main/live (`t9-244-pin199.out`): n=112/112, 11:50:00–13:41:05Z/13:41:01Z,
  **CEIL-samples 22/22**, maxbal 6.443.824 (**100,00% CEIL**),
  minavail 272.676 / 275.548,
  first 11:50:00Z bal 4.969.628 avail 1.604.980 / 1.605.120 load1 4,97,
  last 13:41:05Z/13:41:01Z bal 6.050.608 (93,90% CEIL) avail 715.096 /
  710.652 load1 1,12, gap-to-CEIL 393.216,
  max-rise 362.936 kB/phút (12:35:04→12:36:04Z / 12:35:00→12:36:00Z),
  last-pair-rise −393.216 kB/phút,
  đuôi mù naive −1 s / 3 s, off33 32 s / 36 s, off40 39 s / 43 s,
  early-life blind (wall-corrected) ~43 s,
  tái ghim 65 s (= 1,7× / 1,5× đuôi off40; 65,0× / 21,7× đuôi naive),
  burst cần 1,10× / 0,99× burst-max #173. UNION n=224, CEIL 44,
  maxbal 6.443.824.
- **CEIL RUNS (cả hai analyze KHỚP): #199 13:19:05–13:40:05Z n=22 (main) /
  13:19:01–13:40:01Z n=22 (live)** — balloon ở đúng CEIL 21 phút liên tiếp,
  rồi XẢ trước mẫu cuối (13:41:05Z còn 93,90%, đang rơi mạnh).
- **Pin-cuối #199: KHÔNG GHIM tại mẫu cuối** (mẫu cuối 93,90% + đang rơi
  −393.216 kB/phút) **NHƯNG BIÊN MỎNG:** tái ghim chỉ 65 s = 1,5–1,7× đuôi
  mù (so #196: 41 s / 4,1–5,9×; #194: 596 s / 17,5×; #195: 418 s / 83,6×);
  burst cần ≈ 1,0× burst-max #173 (so #196: 2,23–3,18×) — tức một burst
  bằng đúng burst lớn nhất từng quan sát là đủ tái ghim trong đuôi mù.
  Parent cân khi quyết FINAL (T10 KHÔNG tự chốt).
- **ỨNG VIÊN lần ghìm E-247 thứ 8:** CEIL run 22 mẫu trên #199 (run dài
  + xả hẳn — cùng mẫu lần ghìm thứ 7 trên #195: run + dip + run + xả).
  E-247 hiện VẪN MỞ với 7 lần ghìm (#176, #177, #178, #180, #187, #194,
  #195). T10 ghi nhận ứng viên, **KHÔNG gán số pin mới** — parent/T9-245 phán.

### 3.4 Pin #197 — KHÔNG ĐỦ DỮ KIỆN (0 mẫu)

- 0 dòng `boot=dfaf90ba` trong cả log đóng băng lẫn log sống (T10 kiểm trực
  tiếp; T5-244 §3 kiểm độc lập 4 log — đồng thuận). Không n, không max,
  không mẫu cuối, không đuôi để tính — **KHÔNG ĐỦ DỮ KIỆN** (như T5-244 §3).

### 3.5 Pin #201 — ĐANG GHÌM lúc đóng băng, verdict thuộc T9-245

- **CEIL RUN (cả hai analyze KHỚP): #201 13:56:22–14:31:22Z n=36
  (STILL PINNING at log end)** — balloon ở đúng CEIL 35 phút liên tiếp tới
  lúc đóng băng. Bal≥6M rows: 43 mẫu (13:49:22Z trở đi).
- Log sống (T10 quan sát sau đóng băng): balloon VẪN 6.443.824 (CEIL) ở mọi
  mẫu 14:31:22–14:55:23Z (n=74 tổng trên #201 lúc 14:55:23Z); avail min
  sau đóng băng 235.116 kB @14:52:23Z (ngoài cửa sổ đợt — xem §9).
- **Pin #201 chưa có verdict** — T9 timeout trước khi phân tích; T9-245
  theo dõi (đây cũng là ứng viên lần ghìm E-247 tiếp theo nếu run kéo dài
  qua reboot; T10 KHÔNG gán số).

## §4. B2 — 337 spike; spike cuối 13:02:23Z

- Tổng spike (`t9-244-b2-analyze.out`): **337**; first 11:40:27Z,
  last **13:02:23Z**; load1 max (watcher) **18,17**.
- Theo giờ: 11:xx **144**, 12:xx **190**, 13:xx **3**.
- Theo top comm (ps đã lọc lúc ghi): chrome **132**, ffmpeg **52**,
  MainThread **52**, WebKitWebProces **43**, hatch **33**, find 8,
  python3 6, apt-get 6, grep 1, npm 1, ffprobe 1, dpkg 1,
  privsep-test-fu 1. `ps still top` = 0.
- Theo boot (từ spike header boot=): **#199 252**, **#198 85**
  (tổng 337 — KHỚP).
- **Sau 13:02:23Z: 0 spike tới lúc đóng băng 14:31Z** (log sống
  `b2-spikes.log` mtime 13:02, cùng size 153.222 B với bản FROZEN).
  Lý do b2watch ngừng ghi sau 13:02:23Z: **KHÔNG CÓ DỮ KIỆN**
  (T9 chưa viết phân tích; không reboot nào trong khoảng 13:02–13:41Z
  để giải thích; load1 sau 13:02Z vẫn có lúc cao theo sampler).
- So đợt 243: B2 #52 = 298 spike (T9-243). Đợt 244: 337 spike (+39).

## §5. ENOSPC — driver T9 (cho T2-245)

- `driver-FROZEN.out`:
  - open-244 11:39:35Z (#198): enospc **2** (enospc-inotify 2, enospc-failed 2).
  - open-244 12:22:00Z (#199): enospc **14**.
  - mid-244 13:05:04Z / 13:05:24Z / 13:05:44Z (#199): enospc **36** (cả 3 lần).
  - open-244 13:42:22Z (#201): enospc **0**.
  - close-244 14:30:02Z (#201): enospc **42**.
- Driver DEFERRED 32× (first-blocked 11:50:00Z, blocked-by marker DECODE,
  gate-clear 12:22:00Z) — T9 tôn trọng gate, không ghi driver trong cửa.
- Đối chiếu T2-244 §3: ENOSPC #199 thô 27 @12:42:04Z (journal, T2 đếm trực
  tiếp) vs driver T9 14 @12:22:00Z → 36 @13:05:04Z — cùng chiều tăng,
  khác mốc đo (driver đếm từ journal lúc mở; T2 đếm trực tiếp) — T10 ghi
  nhận cả hai, không phán mâu thuẫn. **ENOSPC #199/#201 FINAL thuộc T2-245.**

## §6. Headroom inotify — mở #201 = 211, còn lại ~0 (trạng thái đứng)

- `headroom-log-FROZEN.txt` (455 B — khớp `headroom-log.txt` lúc 14:30Z):
  open-244 11:39:35Z (#198) headroom **0**; open-244 12:22:00Z (#199)
  headroom **2**; mid-244 13:05:04/24/44Z headroom **2**; open-244
  13:42:22Z (#201) headroom **211**; close-244 14:30:02Z headroom **0**.
  (cap 30.000, ceiling 63.737.)
- Headroom ~0 là **trạng thái đứng**: đợt 243 cũng 0/0/0/0/1
  (T9-243 headroom-log). Nguyên nhân đứng: ~61k watch giữ ngoài cell
  (1 vite = 1.578 watch). **211 lúc mở #201** là khoảng trống nhất thời
  ngay sau reboot (trước khi các process ngoài cell giành lại watch) —
  ghi nhận, không phán là cải thiện.

## §7. DECODE / W1 — mẫu đo trong cửa (miễn trừ theo lệ đứng)

- Cửa DECODE của P3-244 (marker): D1 (smoke) 11:46:01–11:51:17Z;
  D2 (driver) 11:51:41–12:21:32Z. Từ `t9-244-windows.py` + hai analyze:
  - Sampler: D1-outer/inner **n=5, gateA 5, ceil 0**, load1 1,46–8,36
    (cả main lẫn live — KHỚP); D2-outer/inner **n=30, gateA 19, ceil 0**,
    load1 0,43–8,06 (main) / 0,46–8,06 (live).
  - B2watch: D1 **n=35**, load1 max 10,04, top ffmpeg 15 / chrome 10 /
    WebKitWebProces 4; D2 **n=104**, load1 max 9,33, top chrome 83 /
    hatch 19 / apt-get 2.
- Cửa W1 của T4-244 (attempt1, 12:46:57–12:50:28Z): **4 mẫu sampler**
  trong log đóng băng (12:47:04Z avail 1.869.640 bal 4.241.256 load1 0,68;
  12:48:04Z avail 1.437.328 bal 4.174.792 load1 2,19; 12:49:04Z avail
  1.823.352 bal 4.324.236 load1 1,49; 12:50:04Z avail 1.922.600
  bal 4.537.864 load1 0,78 — đều boot #199).
- **Lớp đo đạc đứng (sampler/b2watch append theo cadence) được MIỄN TRỪ
  theo lệ (p)-204..208** — tiền lệ F-243-T9-1 (T9-243 tự báo 76 mẫu +
  161 spike trong cửa DECODE, parent MIỄN TRỪ ở (h)-243). T9-244 chưa
  viết tự báo (timeout) — T10 ghi nhận số mẫu/spike trong cửa như trên,
  **parent phán miễn trừ** (T10 không tự gán F-number cho T9).

## §8. Boot #200 / #201 — KHÔNG có bằng chứng boot #200; (m) thô boot hiện tại

- Boot hiện tại lúc T10 kiểm (trực tiếp từ /proc): btime **1796564464 =
  13:41:04Z**, boot_id **`2cb09932-f4ae-4ef6-b05d-567102ed8ac6`**,
  `uptime -s` 2026-12-06 13:41:04, `last reboot` chỉ 1 dòng (boot này,
  still running), journal chỉ idx 0 = boot này. **KHỚP brief parent
  gọi boot này là #201.**
- **KHÔNG có bằng chứng nào về boot #200:** 0 mẫu sampler, 0 lần driver
  start, 0 lần nhắc trong LIMITS của 11 luồng đã nộp (T10 grep toàn bộ
  `PHASE9_ROUND244_*_LIMITS.md`: không kết quả cho `#200`/`#201`).
  Chuỗi reboot đã chốt: #197→#198 lần 17, #198→#199 lần 18
  (T01/T56/P3/T2/T4/T8 đồng thuận). Nếu boot hiện tại là #201 thì đã có
  HAI reboot sau #199 (lần 19 + 20) — nhưng chỉ có MỘT sự kiện requeue
  (eid 13727, xem dưới) và MỘT btime quan sát được; một boot #200 (nếu có)
  phải sống trọn trong khe sampler 76 s (wall 13:41:05→13:42:21Z) và không
  để lại dấu vết nào khác. **T10 ghi CHƯA XÁC MINH cho số hiệu #200/#201
  — parent quyết ở §14.2-244.**
- **(m) thô boot hiện tại (T10 tính độc lập từ muse.db — KHÔNG qua T2/T7):**
  requeue eid 13727 @13:41:46.007883Z, dispatched eid 13728
  @13:41:46.071476Z, reattached eid 13729 @13:41:46.127162Z,
  run `8ca661ca` (run mở đợt 244) → legs **42,008 / 42,071 / 42,127 ms**
  (btime 1796564464; làm tròn — round). Run này còn có requeue thứ nhất
  eid 13712 @11:49:33.732541Z cho reboot #198→#199 ((m) #199 thô
  49,733/49,805/49,897 ms — T2-244/T7-244 KHỚP). **CHỈ 2 event requeue
  cho run 8ca661ca trong toàn bộ đời run** (ledger T7-244 §8 liệt kê 8
  event requeue tới eid 13712; eid 13727 là event thứ 9).
  FINAL-eligible thuộc T2-245 (run đã TIMEOUT — xem §9).
- Reboot #199→#201 (theo cách gọi của parent): btime 13:41:04Z; #199 sống
  6.740 s (1796564464 − 1796557724; 11:48:44Z → 13:41:04Z).

## §9. Quan sát của T10 sau đóng băng (KHÔNG phải số liệu T9)

- Log sampler sống tiếp tục sau 14:31:22Z (daemon không chết cùng T9):
  tới 14:55:23Z lúc T10 kiểm (n=74 trên boot #201). Balloon VẪN
  6.443.824 (CEIL) ở mọi mẫu 14:31:22–14:55:23Z — CEIL run #201 kéo dài
  qua thời điểm đóng băng. Avail min sau đóng băng: **235.116 kB**
  @14:52:23Z (ngoài cửa sổ đợt — hạn cứng 14:35:51Z; KHÔNG tính vào
  RAM-min đợt 244; vẫn cao hơn kỷ lục 180.792 kB).
- Trong cửa sổ đợt tới hạn cứng (14:31:22–14:35:51Z): 5 mẫu, min avail
  370.124 kB @14:34:22Z — không đổi RAM-min đợt 244 (272.676 kB, §2).
- Run mở đợt 244 `8ca661ca`: job_runs — scheduled 1796556951,
  finished **1796568050 (14:40:50Z), status TIMEOUT**,
  worker_execution_timed_out=true, worker_claimed_at_utc 1796567862
  (14:37:42Z) → cf-cuối 188 s. CA #76 thuộc T7-245 (T10 chỉ ghi số,
  không phán CA). Run cron 21:35 +07 `3568b51d` đang running
  (claimed 1796568050) — có thể mở đợt 245.

## §10. Giao phẩm + provenance

- LIMITS này: `docs/PHASE9_ROUND244_T9_LIMITS.md` (viết bởi T10-244 —
  T9 timeout, xem đầu file) + `.done` (0 byte) +
  `phase9-round244-t9.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Bằng chứng (`hidden_files/round244-t9/`): `ram-sampler-FROZEN.log`
  (172 dòng, 22.105 B), `ram-sampler.log` (sống, 203 dòng lúc T10 kiểm),
  `b2-spikes-FROZEN.log` (153.222 B) / `b2-spikes.log` (cùng size, mtime
  13:02), `driver-FROZEN.out` (969 B) / `driver.out` (969 B),
  `headroom-log-FROZEN.txt` (455 B) / `headroom-log.txt` (455 B),
  `t9-244-analyze.out` (9.216 B) + `t9-244-live-analyze.out` (9.149 B) +
  `t9-244-b2-analyze.out` (4.371 B) + `t9-244-pin196.out` (1.207 B) +
  `t9-244-pin198.out` (1.212 B) + `t9-244-pin199.out` (1.211 B),
  script `t9-244-analyze.py` / `t9-244-live-analyze.py` /
  `t9-244-b2-analyze.py` / `t9-244-pin196.py` / `t9-244-pin198.py` /
  `t9-244-pin199.py` / `t9-244-windows.py` / `t9-244-driver.sh` /
  `probe-once.py` / `sampler-autotrigger.py` / `sampler.sh` / `b2watch.sh`.
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt khác.**
- T9-244 không tự báo F-number nào (timeout trước khi viết LIMITS).
  Mọi số trong file này đều có nguồn `*.out`/log đóng băng như trích dẫn;
  mục "KHÔNG CÓ DỮ KIỆN" là mục T9 chưa kịp phân tích, không phải số 0.
