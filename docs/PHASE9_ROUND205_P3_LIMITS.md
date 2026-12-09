# PHASE9_ROUND205_P3_LIMITS.md — P3 đợt 205: survey im lặng do rebuild + QUYẾT schedule-ahead

**Verdict: KHÔNG TRIỂN KHAI schedule-ahead — số đo mới cho thấy nó chỉ sửa được tối đa ~12% im lặng (lạc quan), 0% cơ chế chính. Im lặng do rebuild TÁI HIỆN MẠNH HƠN đợt 204: 3,92 s ctxT (pass A, không hog — tải nền ~10) + 7,07 s ctxT (pass B, 2 hog) + 0 s (pass C, 1 hog); tổng 10,99 s ctxT. Im lặng nối đoạn (sim) chỉ ~1,0 s ctxT cả 3 pass — rebuild lớn hơn ~10×. Ngưỡng rebuild: decode wall ≳ ~5 s (bằng đúng preload 5 s tính theo wall, không theo ctxT — đính chính framing đợt 204 §7.1). N11b KHÔNG đo sạch được đợt này (tải nền không xuống ~1 trong cả 3 pass — chỉ có 3 điểm gắn tải).**
3 pass headed longA-300s 90 s (cùng video, wiring 203 không đổi) + sim replay tick thật qua wiring thật (phương pháp sim203/204). Pass A normal 0 hog; pass B starved2 2 hog delay 25 s; pass C moderate 1 hog delay 25 s (ngưỡng). Quy tắc quyết ĐĂNG KÝ TRƯỚC: chỉ triển khai schedule-ahead nếu số đo cho thấy nó sửa được PHẦN LỚN (>50%) gap/im lặng; nếu không thì ghi lý do bằng số đo + giữ nợ.

Đợt 205 mở lượt cron 15:35:51 +07 28/11/2026 (= 08:35:51Z). Nhiệm vụ theo (r)-204 (7) + (a6)-204: (1) survey im lặng do rebuild bằng số đo thật mới — đo lại dưới tải thường + tải hog: rebuild nào gây im lặng, tần suất, độ dài, ngưỡng tải; N11b decode dưới tải thường (đợt 204: 4.984 ms, margin chỉ 16 ms — đo lại). (2) QUYẾT có triển khai schedule-ahead không — dựa trên số đo mới.

## §1. Thiết kế đo — 3 pass + sim + ngưỡng tải

- **Pass headed** (`benchmarks/reverse205/audio-probe-205.mjs`, bản sao probe 204 + sửa): W1-guard kiểm **CẢ HAI** đường `hidden_files/round205-t4/W1-ACTIVE` và `~/workspace/repo-1/W1-ACTIVE` trước mỗi pass, poll 1 s/lần trong lúc ghi, chờ tối đa 600 s trước khi ghi JSON (sửa lỗi probe 204 chỉ kiểm đường repo-root — đường đó chưa bao giờ là vị trí của T4, xem (p)-204). Thêm `P201_HOG_COUNT` (1 vs 2 hog) để survey ngưỡng. Port 4346/9370 + profile riêng. Mỗi pass 90 s wall (~40–48 s ctxT, ph đi ~40–48 s → qua 1 biên cửa sổ).
- **Sim replay** (`sim205.ts`, phương pháp sim203/204): replay mẫu tick thật qua class `ReverseAudioWiring` THẬT, render WAV tone tuần hoàn, đo gap ≥2 ms (|out|<0,0039), 2 thứ tự tick. Sim KHÔNG mô hình decode (decode giả tức thì) nên sim chỉ đo gap NỐI ĐOẠN, không đo im lặng rebuild — im lặng rebuild đo TRỰC TIẾP từ record headed RMS=0 (như 204 §5).
- **Phân tích mới** (`analyze205.py`): sự kiện rebuild (windowRebuilds tăng → decode ms tại record đó) + im lặng quanh rebuild + drought tick (khoảng 2 record kề mà tick=0) + decode cửa sổ đầu tại record loaded 0→1.
- **Caveat thước (đứng từ 204, nhắc lại):** recorder và tick CHUNG main thread — recorder mù đúng khoảng im lặng cần đo; sim là thước thấy gap nối đoạn. Sim đặt tick đều trong khoảng ghi nên cỡ gap có sai số ±~1 khoảng ghi (±~50 ms với gap lớn — đã đối chiếu headed cho gap 562 ms, §4.3). Drift max là artifact hold-loop (ph đứng yên trong hold dài), không dùng phán.

## §2. Bảng tổng hợp — 3 pass 205 + đối chiếu 203/204

| | 203 chạy lại (tải ~1) | 204-A (tải ~2) | 204-C starved2 (2 hog) | **205-A normal (0 hog)** | **205-B starved2 (2 hog)** | **205-C moderate (1 hog)** |
|---|---|---|---|---|---|---|
| load lúc mở → cuối | 1,06 → 1,11 | 2,59 → 1,71 | 1,86 → 1,32 | **11,00 → 9,84** | **3,43 → 10,55** | **5,27 → 1,34** |
| records / sounding | 1402 / 1228 | 1133 / 925 | 1208 / — | **1772 / 1297** | **1796 / 1378** | **1800 / 1585** |
| decode cửa sổ đầu (N11b) | 2.798 ms | 4.984 ms | 3.119 ms rebuild | **11.175 ms** | **3.331 ms** | **4.548 ms** |
| decode rebuild | 3.119 ms | — (0 rebuild) | 9.403 ms | **6.726 ms** | **18.622 ms** | **4.226 ms** |
| im lặng rebuild (headed RMS=0) | 0 | 0 | 2,05 s ctxT | **3,92 s ctxT** | **7,07 s ctxT** | **0** |
| sim gap nối đoạn (giữ lại) | 0 | 0 | 274–387 ms | **42–58 ms** | **562–597 ms** | **416–446 ms** |
| bundle | By2X_OPP | DRK8soQ6 | DRK8soQ6 | **fkFS3NqZ** | **fkFS3NqZ** | **--a3DtPzk (mới, P2-205)** |

- **Tần suất rebuild gây im lặng: 2/3 pass (A, B) — và cả 2 lần rebuild trong A+B đều gây im lặng (2/2 sự kiện rebuild).** Pass C rebuild về kịp nên 0 im lặng. So với 204: 1/1 rebuild gây im lặng (2,05 s). Tổng 3 đợt: 3/3 rebuild chậm gây im lặng, 0 rebuild nhanh nào gây im lặng.
- **Tổng im lặng 3 pass 205: rebuild 10,99 s ctxT vs nối đoạn (sim) ~1,0–1,1 s ctxT — rebuild lớn hơn ~10×.** Đây là số quyết định cho §7.

## §3. Pass A — normal 0 hog mà vẫn im lặng 3,92 s (tải nền ~10)

| | **205-A** |
|---|---|
| records / sounding | 1772 / 1297; ph 300,13 → 260,17 (~40 s ctxT / 90 s wall, ctxT/wall ≈ 0,44) |
| load mở → giữa → cuối | 11,00 → 9,84 → 9,84 (tải nền đợt 205 rất cao lúc mở — KHÔNG phải tải thường sạch) |
| decode cửa sổ đầu (N11b) | **11.175 ms** (load 11,00 — bar 5.000 ms KHÔNG áp; xem §8) |
| decode rebuild | **6.726 ms** (wall, `lastWindowDecodeMs` tại record rebuild) |
| RMS=0 sau tiếng đầu | **194 rec liên tiếp idx 1196..1389** (+2 rec rms<0,1 → 196 rec, wall 7.468 ms, **ctxT 36,641..40,562 = 3,921 s**) |
| sim gap nối đoạn | adv 2 gap 42,3 ms (36,4 @300,2 + 5,9 @290,57); hold 3 gap 57,6 ms (+15,3 @300,33 — transient khởi động) |
| restart Δ / restartExact Δ / playOk Δ / playFalse Δ | 115 / 2 / 151 / 3; holdLoopRestart Δ=33; holdMaxSec 3,939 s |
| drift med/p90/max | 0,115 / 0,330 / 1,089 (max artifact hold-loop) |

### 3.1 Diễn biến im lặng — HAI thành phần (đo trực tiếp, từng record)

- **Trigger rebuild:** ph < 275,6 lần đầu idx 1124 (t=71008, ctxT 33,823, ph 275,57, rms 0,38) — đúng preload 5 s trước mép dưới cửa sổ [270,6; 300,16].
- **Mép cửa sổ:** ph tới 270,6 idx 1190 (t=75996, ctxT 36,563, rms 0,38) → đoạn cuối tắt dần (idx 1192 rms 0,2254, playFalse 1; idx 1194 rms 0,0794, playFalse 2) → im lặng từ idx 1196 (rms 0, playFalse 3). **Trigger→mép = 4,99 s wall** (t 71008→75996) — đúng 5 s preload tính theo wall (xem §6).
- **Thành phần 1 — chờ decode (0,91 s ctxT):** rebuild xong idx 1241 (t=77880, ctxT 37,552, wReb 0→1, decode 6.726 ms). Im lặng 36,641→37,552 = **0,911 s ctxT** là do decode (6.726 ms wall) về sau khi ph đã chạm mép (4,99 s wall < 6,726 ms wall).
- **Thành phần 2 — playhead ĐÓNG BĂNG sau khi rebuild xong (3,03 s ctxT — phần lớn):** sau idx 1241, ph ĐỨNG YÊN 270,3667 tới idx 1390 (t=83665, ctxT 40,583) trong khi tick vẫn chạy (839→930, ~16/s) và wReb=1, playOk đứng 105, playFalse đứng 3. Tiếng chỉ lên lại khi ph nhích (idx 1390, ph 270,27, playOk 106, rms 0,21). **37,552→40,583 = 3,031 s ctxT im lặng SAU KHI cửa sổ mới đã về.**
- **Cơ chế thành phần 2 (đọc code, đã xác minh):** (a) `shouldHoldReversePlayhead` (`reversePlayback.ts:493-500`) giữ playhead khi tick trước KHÔNG vẽ được frame ngược (`!drewFramePrevTick`) — dưới tải nền ~10, frame ngược đói (decoder/draw đói CPU) nên playhead đóng băng; (b) nhánh hold của `tickInner` (`reverseAudioWiring.ts:444-524`): tick hold mà `segActive=false` thì `return` luôn — KHÔNG BAO GIỜ bắt đầu đoạn mới trong hold. Đoạn cũ đã chết ở mép cửa sổ (playFalse ×3) nên hold tick không có gì để lặp (khác C3-loop: C3 chỉ lặp khi đoạn còn active). Kết quả: im lặng kéo dài tới khi frame tới và playhead nhích lại.
- **Bài học:** im lặng rebuild không chỉ là "decode chậm" — dưới tải cao, phần đóng băng playhead sau rebuild (3,03 s) lớn gấp 3× phần chờ decode (0,91 s). Sửa chỉ decode mà không sửa hold-restart thì pass A vẫn còn ~3 s im lặng.

## §4. Pass B — starved2 (2 hog): im lặng rebuild 7,07 s + gap nối đoạn 562 ms

| | **205-B** |
|---|---|
| records / sounding | 1796 / 1378; ph 300,37 → 260,33; ctxT/wall ≈ 0,44 |
| load mở → hog ON → cuối | 3,43 → 5,60 (hog ON 09:30:17) → 10,55 |
| decode cửa sổ đầu (N11b) | **3.331 ms** (load 3,43 — ĐẠT bar 5.000 ms, nhưng tải lúc đo 3,43 không phải tải thường ~1; xem §8) |
| decode rebuild | **18.622 ms** (wall — lớn nhất từng đo; 204: 9.403 ms) |
| RMS=0 sau tiếng đầu | **248 rec liên tiếp idx 1187..1434, wall 14.778 ms, ctxT 31,983..39,050 = 7,067 s** |
| sim gap nối đoạn | adv 1 gap **561,7 ms** @275,47; hold 2 gap 596,6 ms (+34,9 @269,37 — chỉ 1 thứ tự) |
| restart Δ / restartExact Δ / playOk Δ / playFalse Δ | 117 / 2 / 153 / 4; holdLoopRestart Δ=33; holdMaxSec 2,630 s |

### 4.1 Diễn biến im lặng rebuild — decode-wait chiếm đa số lần này

- Trigger ph<275,6 idx 1137 (ctxT 30,415, ph 275,47); mép ph 270,53 idx 1185 (ctxT 31,881); im lặng từ idx 1187 (ctxT 31,983, ph 270,43, playFalse 2).
- Rebuild xong idx 1416 (t=78625, ctxT 38,322, decode 18.622 ms); tiếng lên lại ~idx 1435 (ctxT 39,05).
- **Thành phần 1 — chờ decode: 31,983→38,322 = 6,339 s ctxT. Thành phần 2 — đóng băng sau rebuild: 38,322→39,050 = 0,728 s ctxT.** Ngược với pass A: dưới 2 hog, decode chậm tới mức chờ decode chiếm ~90% im lặng.
- Sample interval max 2.197,7 ms wall — main thread block tới ~2,2 s wall trong pass này (recorder cũng mù — xem §4.3).

### 4.2 Sim gap 561,7 ms @275,47 — gap nối đoạn LỚN NHẤT từng đo (vượt 204: 181 ms)

- Sim adv: 1 gap duy nhất 561,7 ms (startMs 27.210 relCtxT, phAt 275,47). Sim hold: cùng gap + 34,9 ms @269,37 (chỉ 1 thứ tự — theo tiền lệ 204 §4.2: có thể, chưa khẳng định; không dùng phán).
- **Đây là gap nối đoạn do tick đói thật, không phải artifact sim:** nguồn phát trước đó (t0 26,710 simT, dur 0,5 s) hết ở simT 27,210; khoảng ghi idx 1136→1137 dài **dCtx 1.004 ms với Δtick=1** — main thread block ~1 s ctxT (~2 s wall), chỉ 1 tick trong khoảng đó, đặt ở giữa khoảng (simT ~27,25) — sau khi đoạn đã hết (27,21) nên không cứu được; tick tiếp theo (ph nhảy 275,47→273,47, restart re-sync) tới simT 27,77 mới bắt đoạn mới.

### 4.3 Đối chiếu headed — recorder mù đúng chỗ gap (như 204 §1/§4.3)

- Headed: record idx 1136 (ctxT 29,411, rms 0,3154) → idx 1137 (ctxT 30,415, rms 0,3414) — cả hai đều KÊU; khoảng ctxT 29,87→~30,40 (gap sim) rơi gọn GIỮA 2 mẫu nên recorder không thấy. **Khoảng ghi dài 1.004 ms ctxT ôm trọn gap — bằng chứng trực tiếp cho cơ chế mù thước.**
- Cỡ thật: tiếng đã lên lại ở record ctxT 30,415 (rms 0,34) nên gap thật kết thúc ≲30,40, tức **≲530 ms** (sim ghi 561,7 ms — lệch ~30 ms do đặt tick ở giữa khoảng). Báo cáo: **gap ~530–562 ms** (caveat ±~50 ms). Sự tồn tại của gap thì robust (cả 2 thứ tự sim + khoảng ghi dài + 1 tick duy nhất trong block).

## §5. Pass C — moderate (1 hog): 0 im lặng, rebuild về kịp; sim gap 364 ms

| | **205-C** |
|---|---|
| records / sounding | 1800 / 1585; ph 300,27 → 252,83 (đi xa nhất — 47,4 s ctxT) |
| load mở → hog ON → cuối | 5,27 → 3,47 (hog ON 09:34:25) → 1,34 (tải nền GIẢM trong lúc hog chạy) |
| decode cửa sổ đầu (N11b) | **4.548 ms** (load 5,27 — ĐẠT bar, nhưng tải 5,27; xem §8) |
| decode rebuild | **4.226 ms** — xong idx 1059 (ctxT 33,222, ph 271,37 — còn 0,77 s trên mép 270,6) nên **0 im lặng** |
| RMS=0 / rms<0,1 sau tiếng đầu | **0 / 0** (duy nhất trong 3 pass 205; playFalse Δ=0) |
| sim gap nối đoạn | adv 3 gap 446,3 ms (**364,2 @275,5** + 51,6 @268,1 + 30,5 @289,27 adv-only); hold 2 gap 415,8 ms (364,2 + 51,6) |
| drift med/p90/max (LOC-S2) | 0,126 / 0,363 / 0,552 — max LOC-S2 0,552 hơi vượt bar 0,5 s (ghi lại; N11a thuộc P4/parent) |
| restart Δ / restartExact Δ / playOk Δ | 138 / 0 / 183; holdLoopRestart Δ=44; holdMaxSec 4,110 s (hold dài vẫn có — nhưng C3-loop giữ tiếng vì đoạn còn active) |

- **Gap 364,2 ms @275,5 (cả 2 thứ tự):** khoảng ghi idx 980→981 dài dCtx 598 ms, Δtick=1; gap simT [28,727; 29,091]; tick trigger rebuild (ph 275,5, idx 981, simT 29,098) bắt đoạn mới, kết thúc gap. **Cả 2 gap nối đoạn lớn nhất đợt này (562 ms pass B, 364 ms pass C) đều ở ph ≈275,5 — đúng vùng trigger rebuild (275,6).** Chưa xác minh được cơ chế gây cụm (giả thuyết: chi phí CPU khởi động decode / frame stall quanh trigger — xem §9); ghi là quan sát, không khẳng định nguyên nhân.
- **Ngưỡng:** 1 hog + tải nền giảm (load cuối 1,34) → decode rebuild 4,226 ms < ~5 s wall → không im lặng. Nhưng 1 hog KHÔNG đồng nghĩa an toàn: nếu tải nền giữ ~10 như pass A thì decode vẫn vượt ngưỡng (xem §6).

## §6. Ngưỡng tải — decode wall ≳ ~5 s thì im lặng (đính chính framing 204 §7.1)

### 6.1 Playhead chạy theo WALL, không theo ctxT — preload 5 s = ~5 s wall

- Đo trực tiếp pass C: trigger→rebuild-xong: ph đi 275,5→271,37 = **4,13 s ph trong 4.226 ms wall** (≈1:1 wall); cùng khoảng đó ctxT chỉ tiến 1,84 s (ctxT/wall ≈ 0,44). Pass A: trigger→mép = **4,99 s wall** (t 71008→75996) cho 4,97 s ph.
- **Đính chính framing 204 §7.1:** 204 viết "đoạn 0,5 s ctxT kéo dài ~0,8–0,95 s wall → tick đói có NHIỀU wall-time hơn để rơi vào cửa sổ overlap" — đúng cho cửa sổ overlap 0,1 s ctxT (thời gian ÂM THANH), nhưng **preload rebuild 5 s là 5 s PH — playhead chạy theo wall — nên thời gian còn lại cho decode là ~5 s WALL, không phải ~8–10 s wall.** Decode phải xong trong ~5 s wall kể từ trigger, bất kể ctxT chạy chậm cỡ nào.
- Hệ quả: ngưỡng im lặng rebuild là **decode wall ≳ ~5 s**, gọn và kiểm chứng được (xem §6.2). Không cần đo thêm để khẳng định ngưỡng này — 5/5 điểm tách sạch ở 5 s.

### 6.2 Đường cong decode theo tải (decode cửa sổ đầu + rebuild, ms wall)

| Tải lúc đo (load1) | decode | pass | im lặng? |
|---|---|---|---|
| ~1,1 (chirp 203) | 380 | 203 chirp | không |
| ~1,1 (longA 203 chạy lại) | 2.798 | 203 longA | không |
| ~1 (rebuild 203) | 3.119 | 203 rebuild | không |
| 3,43 | 3.331 | **205-B đầu** | — |
| ~3,5–5 (rebuild C) | 4.226 | **205-C rebuild** | **không** |
| 5,27 | 4.548 | **205-C đầu** | — |
| 2,59 (204-A) | 4.984 | 204-A đầu | không |
| ~10 (rebuild A) | 6.726 | **205-A rebuild** | **CÓ 3,92 s** |
| 7–9 (rebuild 204) | 9.403 | 204 rebuild | **CÓ 2,05 s** |
| 11,00 | 11.175 | **205-A đầu** | — |
| 7,4–9,5 (204-B) | 14.770 | 204-B đầu | — |
| 10,55 (rebuild B) | 18.622 | **205-B rebuild** | **CÓ 7,07 s** |

- **Tách sạch tại ~5 s wall:** mọi decode ≤4.984 ms đều không im lặng; mọi decode ≥6.726 ms đều im lặng. Ngưỡng tải tương ứng: load1 ≳ ~6–7 duy trì trong lúc rebuild (nhiễu lớn vì load1 là trung bình 1 phút; decode A 6,7 s ở load ~10, decode B 18,6 s ở load ~10,5 — cùng load nhưng khác 3×: tải nền của đợt + hog + GC dồn vào lúc decode).
- **Hog count KHÔNG phải ngưỡng:** pass A 0 hog vẫn im lặng (tải nền ~10); pass C 1 hog không im lặng (tải nền giảm). Ngưỡng là TỔNG tải máy lúc rebuild, không phải số hog.

## §7. QUYẾT schedule-ahead — KHÔNG TRIỂN KHAI (lý do bằng số đo)

### 7.1 Tính toán phần sửa được (best-case, lạc quan)

Tổng im lặng 3 pass 205 (ctxT): rebuild **10,988 s** (A 3,921 + B 7,067 + C 0) + nối đoạn sim **~1,02–1,07 s** (adv 0,042+0,562+0,416=1,020; hold 0,058+0,597+0,416=1,071). Tổng ≈ **12,0 s**.

Schedule-ahead (chân trời 300 ms, như đề xuất 204 §6) sửa được gì:
- **(a) Gap nối đoạn — tối đa ~0,5 s trong ~1,0 s:** gap 364 ms (pass C) CÓ tick trong chân trời trước segEnd nên sửa được; gap 562 ms (pass B) KHÔNG — tick trước đó cách segEnd ~500 ms (ngoài chân trời 300 ms), tick trong block tới sau khi đoạn đã hết. Các gap nhỏ (≤52 ms) có thể sửa được nhưng tổng chỉ ~0,1 s. Muốn sửa cả gap 562 ms cần chân trời ~500 ms — lập lịch nửa giây trước cho audio là phi lý (đụng pause/seek/scrub).
- **(b) Im lặng rebuild — tối đa 1 đoạn 0,5 s mỗi sự kiện (~1,0 s trong 11,0 s):** schedule-ahead chỉ đặt ĐOẠN KẾ trước khi đoạn hiện tại hết; nó không làm decode nhanh hơn (thành phần chờ decode: A 0,91 s + B 6,34 s = 7,25 s — 0% sửa được) và không làm playhead hết đóng băng (thành phần freeze: A 3,03 s + B 0,73 s = 3,76 s — hold tick không schedule thêm; đoạn đã schedule chỉ kêu 0,5 s rồi lại im cho tới khi ph nhích). Tối đa: A 3,92→~3,42 s; B 7,07→~6,57 s.
- **Tổng best-case: ~1,5 s / 12,0 s ≈ 12%** — DƯỚI xa ngưỡng >50% đã đăng ký trước (§1). Thực tế còn thấp hơn (giả định mọi tick lập lịch đều rơi vào chân trời — không đúng khi thread block).

### 7.2 Cái giá (đứng từ 204 §6 — code không đổi nên vẫn đúng)

Player hỗ trợ `start(when)` tương lai + bookkeeping pending segment (tránh schedule trùng, hủy/thay khi re-sync, tương tác C3-loop hold + crossfade stop ở segEnd+0,08) + test mới + đo lại headed 2–3 pass. Thay đổi cỡ 1 đợt vào lõi wiring/player, rủi ro hồi quy thật (logic exact-tol/drift/hold vừa ổn định ở 203).

### 7.3 Quyết

**KHÔNG triển khai schedule-ahead; GIỮ LÀ NỢ (tùy chọn, như §7.1 đợt 203 + §6 đợt 204).** Lý do bằng số đo: (i) nó chỉ chạm tới ~12% im lặng (lạc quan); (ii) 0% cơ chế chính (decode rebuild chậm + playhead đóng băng chờ frame); (iii) 2 gap nối đoạn lớn nhất (364/562 ms) đều cụm ở vùng trigger rebuild — ngay cả phần nối đoạn cũng dính tới rebuild, không phải đường nối đoạn thuần mà schedule-ahead thiết kế để sửa. Triển khai lúc này là sửa sai chỗ.
- **Hướng sửa đúng (theo thứ tự, xem §9):** (1) rebuild decode nhanh hơn / trigger sớm hơn khi decode chậm (adaptive preload theo decode ms đã đo — cần survey trước khi quyết); (2) hold-branch restart khi `segActive=false` (sửa phần đóng băng 3,03 s của pass A — thay đổi nhỏ, cùng lớp artifact với C3-loop đã chấp nhận).

## §8. N11b — KHÔNG đo sạch được đợt này (ghi rõ, không claimed)

- 3 điểm đo đều gắn tải cao, KHÔNG điểm nào ở tải thường ~1: A **11.175 ms @ load 11,00** (bar không áp); B **3.331 ms @ load 3,43** (ĐẠT bar nhưng tải 3,43); C **4.548 ms @ load 5,27** (ĐẠT bar nhưng tải 5,27).
- Lý do: tải nền đợt 205 không xuống ~1 trong cả 3 pass (luồng khác bận — load lúc mở 11,00 / 3,43 / 5,27). Số 4.984 ms đợt 204 (margin 16 ms) VẪN là số tải thường gần nhất; **không có số N11b tải thường mới đợt này — P3-206 đo lại khi tải nền thấp, hoặc P4 quyết trên số 204.**
- Đường cong §6.2 cho thấy decode tăng theo tải và nhiễu lớn (cùng load ~10: 6,7 s vs 18,6 s) — lần đo sau cần ghi load TRONG LÚC decode, không chỉ load lúc mở.

## §9. Nợ còn lại

- (r)-204 giao: survey im lặng do rebuild → **XONG (§2–§6 — 3 pass, 3 rebuild, 2 im lặng 3,92 s + 7,07 s, ngưỡng ~5 s wall)**; quyết schedule-ahead → **XONG (§7 — KHÔNG triển khai, lý do bằng số đo)**; đo lại N11b tải thường → **KHÔNG XONG SẠCH (§8 — chỉ 3 điểm gắn tải; nợ sang P3-206)**.
- **Schedule-ahead: GIỮ NỢ (tùy chọn)** — chỉ xem lại khi im lặng nối đoạn thuần (không dính rebuild) trở thành phần lớn im lặng đo được.
- Nợ mới/chuyển tiếp:
  1. Im lặng rebuild — 2 hướng sửa theo thứ tự: (a) **adaptive preload**: trigger rebuild sớm hơn khi decode ms đo được lớn (decode 6,7–18,6 s thì preload 5 s không đủ; cần survey: preload bao nhiêu thì đủ mà không tốn bộ nhớ/latency — P3-206 survey trước khi quyết); (b) **hold-branch restart khi segActive=false** (sửa phần đóng băng sau rebuild — thay đổi nhỏ: trong nhánh hold, nếu không có đoạn active và ph trong cửa sổ thì bắt đoạn mới; cùng lớp artifact lặp đoạn như C3-loop — ứng viên code P3-206, kèm test + đo lại headed).
  2. Cụm gap lớn ở vùng trigger rebuild (364/562 ms @275,5): cơ chế chưa xác minh — survey P3-206 (chi phí CPU đồng bộ lúc trigger decode? frame stall?) trước khi kết luận.
  3. Thước drift cấp waveform thay peakHz (nợ §7.2 đợt 203, chưa làm) — max drift artifact hold-loop lặp lại cả 3 pass; LOC-S2 pass C max 0,552 hơi vượt bar (ghi lại, N11a thuộc P4/parent).
  4. Giả thuyết beat crossfade (201 §6) vẫn chưa chứng minh — không ảnh hưởng verdict.

## §10. Kiểm chứng độc lập + test + W1

- `npx tsc --noEmit` (apps/web): **0 lỗi** — chạy 2 lần: 09:21Z (trước pass) và 09:42Z (sau khi P2-205 đổi `enhancePreview.ts`, kiểm lại trên cây hiện tại).
- `npx vite build`: **PASS 17,79 s** (09:22Z), bundle `index-fkFS3NqZ.js` tái tạo giống hệt — dist khớp source lúc đó. P2-205 rebuild dist lúc 09:33:17Z → bundle mới `index--a3DtPzk.js` (pass C chạy đúng bundle này, trước→sau一致; wiring không đổi — `reverseAudioWiring.ts` mtime 00:02:35Z, md5 af79866757dd1040625736a0b4b8c2af).
- **Không đổi code đợt này** (chỉ đo + probe/sim/analyze scratch) → không chạy lại suite reverseAudio\* (không có gì để hồi quy); test 203 (12/12) + suite 109 PASS vẫn đứng nguyên trên cùng wiring.
- **Pass C lần 1 CHẾT sau ~10 s (09:33:14Z) do race dist rebuild:** server tĩnh của probe đọc `dist/stickers/noto-1f37f.png` đúng lúc P2-205 rebuild dist (file biến mất giữa chừng) → `ENOENT` unhandled → probe exit 1, chưa ghi JSON. Chạy lại sạch ngay sau đó (09:33:59Z) trên bundle mới, exit 0. Ghi lại: probe phục vụ dist live nên dễ vỡ khi luồng khác rebuild dist giữa pass — đợt sau nên snapshot dist hoặc chạy lại khi gặp ENOENT (không phải lỗi đo).
- **W1 — 0 vi phạm:** kiểm CẢ HAI đường W1-ACTIVE trước mọi việc nặng (tsc ×2, vite build, 3 pass headed, 3 sim) — cả hai đều vắng mọi lần; probe guard `hasW1()` trong cả 3 pass: `abortedW1=false`, `wroteDuringW1=false`. `.done` ghi NGOÀI W1 (không W1 nào mở lúc ghi). **Đính chính so với P3-204:** probe 204 chỉ kiểm đường repo-root (sai theo (p)-204); probe 205 kiểm cả hai — đã sửa.
- Boot đo: cả 3 pass chạy trên boot bắt đầu 09:14:10Z (sau #138 07:13:16Z) — số boot thuộc T01-205, P3 không tự gán.

## §11. File & bằng chứng

- LIMITS này: `docs/PHASE9_ROUND205_P3_LIMITS.md`
- Probe headed 205 (mới): `benchmarks/reverse205/audio-probe-205.mjs` (bản sao probe 204 + W1-guard 2 đường + `P201_HOG_COUNT` + port 4346/9370 + recorder `__vcutRec205`)
- **Không đổi code** đợt này: `reverseAudioWiring.ts` + test giữ nguyên bản 203.
- Scratch (không stage): `hidden_files/round205-p3/` — `sim205.ts`, `sim205-{normal,starved2,moderate}-summary.json` + `sim205-*-C3-real-{adv,hold}.{wav,sources.json}`, `analyze205.py`, `audio-probe-205-longA-300s-gop300-720p-{normal,starved2,moderate}.json` (1772 / 1796 / 1800 records), `probe-205-longA-{starved2,moderate}.log` (log pass A in ra stdout, không lưu file riêng — KET LUAN đã trích §3).
- Dữ liệu gốc đối chiếu: `hidden_files/round204-p3/` (sim204 + probe 204), LIMITS P3-204 §1/§4–§6, LIMITS P3-203 §3/§4/§6.1/§7, aggregate 204 §14.2 thật (md5 140c0a53c3f8bc222c98c7ceeb72ab97).
