# PHASE9_ROUND207_P3_LIMITS.md — P3 đợt 207: adaptive preload R2 ĐÃ SHIP + xác minh dưới tải vọt + đuôi 206-P2 ĐÃ ĐÓNG + N11b KHÔNG ĐẠT

**Verdict: ADAPTIVE PRELOAD R2 ĐÃ TRIỂN KHAI VÀ ĐO ĐƯỢC — 11 lần rebuild hoàn tất trên 3 pass headed, 0 lần im lặng rebuild ≥ 0,1 s (đối chiếu 3,94 s + 2,97 s ctxT ở đợt 206); R2 bao phủ 10/11 lần decode hoàn tất theo thời gian wall, 1 lần trượt (decode 57,4 s dưới hog — vượt cả trần 25 s) đã leo thang đúng luật sang dự phòng cố định 20 s. Đuôi pass 206-P2 (rebuild thứ hai cắt cụt ở ph < 250,5): ĐÃ ĐÓNG — pass normal-long 150 s đi qua vùng ph 250,5 với 0 record RMS=0, rebuild quanh vùng hoàn tất có biên 5,0–14,4 s. N11b: KHÔNG ĐẠT — decode cửa sổ đầu 5.740 ms (bar 5.000 ms, vượt 740 ms); tải ~1 KHÔNG giữ được suốt 90 s ghi (mở 1,52 → cuối 7,90) — caveat (a6)-206 vẫn đứng, chưa có điểm tải ~1 mới. Schedule-ahead GIỮ nợ tùy chọn, ưu tiên thấp.**

Đợt 207 mở lượt cron 21:35:51 +07 28/11/2026 (= 14:35:51Z, run 218).
Nhiệm vụ theo (r)-206 (3): (1) triển khai adaptive preload R2
(2×decode trước + 1 s, sàn 5 s, trần 25 s) + pass hog xác minh (kèm
dự phòng cố định 20 s nếu R2 trượt dưới tải vọt); (2) đo nốt đuôi
pass 206-P2 cắt cụt (rebuild thứ hai ở ph < 250,5); (3) đo lại N11b
tải ~1 theo quyết (a6)-206. Nguồn quyết duy nhất: aggregate 206
THẬT (76.523 B, md5 843864a9, §14.2 parent 25 quyết (a)–(s), ĐIỀN
SẴN lần 21); aggregate 205 THẬT (74.724 B, md5 ba445baa); aggregate
204 THẬT (53.362 B, md5 9e93a3cc). KHÔNG trích bản giả aggregate 204
(57.310 B, md5 140c0a53).

Boot đo: không có reboot mới trong lúc P3 làm (boot #140,
fc4892ae-7ad1-45f0-9adc-b235e81b9e9b, từ ~11:13Z 28/11 — số boot
thuộc T01/T56-207, P3 không tự gán). Video đo: longA-300s-gop300-720p
như 203–206. Bundle đo: `index-CHaHF_Ou.js` (vite build đợt này,
cả 3 pass — bundle trước/sau giống nhau, không rebuild giữa pass).

## §1. Code đã đổi — adaptive preload R2 + dự phòng cố định 20 s

`apps/web/src/lib/reverseAudioWiring.ts` (1 file, ~90 dòng thêm):

- **Hàm thuần `adaptivePreloadSec(lastDecodeMs)`:** preload = 2×decode
  trước + 1 s, sàn 5 s (= hằng cố định cũ), trần 25 s (< cửa sổ 30 s —
  còn 5 s sau khi vào cửa sổ mới trước khi trigger). Chưa có số đo
  (≤ 0 / không hữu hạn) → sàn 5 s (hành vi cũ).
- **Trigger rebuild nay dùng preload thích ứng theo slot:**
  `slot.preloadFallback20 ? 20 : adaptivePreloadSec(slot.lastDecodeMs)`
  thay cho hằng 5 s. Decode cửa sổ đầu (loadSlot) đã ghi
  `lastDecodeMs` nên lần rebuild đầu cũng có số đo thật để tính.
- **Leo thang dự phòng (escalation):** trong `.then` hoàn tất rebuild,
  nếu decode wall > preload đã trigger (đổi ra giây playhead theo tốc
  độ lúc trigger — playhead đi preloadSec giây thì tới mép cửa sổ;
  decode chưa xong lúc đó nghĩa là R2 đã trượt) thì slot leo lên cố
  định 20 s cho mọi lần trigger sau, DÍNH tới hết phiên (chỉ leo 1
  lần). Decode HỎNG (`.catch`) KHÔNG leo thang — đó là lỗi decode,
  không phải tải vọt; giữ cửa sổ cũ + cooldown 2 s thử lại như cũ.
  Quy tắc so sánh theo thời gian wall nên bảo thủ: dưới hold, playhead
  đi chậm hơn wall (xem §4 — decode 57,4 s wall nhưng playhead chỉ đi
  15,66 s ctxT nên không im lặng dù R2 "trượt" theo wall). Leo thang
  thừa chỉ tốn decode sớm hơn — hướng an toàn.
- **Counter mới (probe headed đọc):** `preloadSecUsed` (preload dùng
  ở lần trigger gần nhất), `preloadR2Triggers`, `preloadFallbackTriggers`,
  `preloadEscalations`. **Snapshot `windows[]` thêm** `preloadSec`
  (hiệu dụng hiện tại của slot) + `preloadFallback20`.
- **Không đổi:** cửa sổ 30 s, C3-loop, hold-branch restart (206),
  schedule-ahead (vẫn nợ), decode partial/cache/full, cooldown 2 s.
  `REVERSED_AUDIO_WINDOW_PRELOAD_SEC = 5` giữ lại làm sàn (legacy).

## §2. Kiểm chứng unit — 5 test mới, 128/128 PASS

`apps/web/src/lib/reverseAudio207P3.test.ts` (fake ctx như test 206;
decodeAudioData trễ thật bằng setTimeout để `lastDecodeMs` đo được
bằng `Date.now()` như code thật; buffer 4 kênh 44,1 kHz để pcmBytes
> trần cache 160 MB nên mọi lần load cửa sổ đều qua decodeAudioData):

- R2 thuần: sàn 5 s (0 / âm / NaN / Infinity / 1.000 ms / 2.000 ms);
  2×decode+1 trong khoảng (3.330 → 7,66; 4.800 → 10,6; 9.230 →
  19,46; 2.800 → 6,6 — đúng số khảo sát 206 §6.1); trần 25 s
  (12.000 → 25; 18.620 → 25 — case 205-B; 60.000 → 25).
- R2 wiring (1 test, 3 pha, ~11 s trễ thật): decode cửa sổ đầu 3 s
  → R2 lần 1 ≈ 7 s (trigger ở ph < 277, không trigger ở ph = 278);
  decode lần 1 tức thì → R2 lần 2 = 5 s; decode lần 2 = 8 s > 5 s →
  leo thang 1 lần (`preloadEscalations` = 1, snapshot
  `preloadFallback20` = true, `preloadSec` = 20); trigger lần 3 dùng
  cố định 20 s (`preloadFallbackTriggers` = 1, `preloadSecUsed` = 20),
  không leo thang lần nữa. Driver dừng tick trong lúc rebuilding để
  ph/ctxT đứng yên (như headed: hold làm chậm playhead).
- Suite liên quan: test mới **5/5** + reverse cũ **123/123 PASS**
  (`reverseAudio.test` 7; P3 192: 12, 193: 15, 194: 7, 195: 3, 196: 5,
  197: 6, 198: 14, 199: 11, 201: 10, 202: 7, 203: 12, 206: 4;
  `reversePlayback.test` 10/10) — tổng **128/128**.
- `npx tsc --noEmit` (apps/web): **0 lỗi**. `npx vite build`:
  **PASS 13,97 s**, bundle `index-CHaHF_Ou.js` (chứa counter
  `preloadEscalations` — kiểm bằng grep; tên hàm R2 bị minify).

## §3. Bao phủ R2 — 7 rebuild khảo sát + 11 rebuild mới

### 3.1 Bảng khảo sát 206 §6.1 (tính lại bằng R2 — không đổi: 6/7)

| Rebuild | decode (s) | decode trước (s) | R2: 2×+1 s | Kết luận |
|---|---|---|---|---|
| 203 | 3,12 | 2,80 | 6,60 ✓ | đủ |
| 204 | 9,40 | 4,98 | 10,97 ✓ | đủ |
| 205-A | 6,73 | 11,18 | 23,35 ✓ | đủ |
| 205-B | 18,62 | 3,33 | 7,66 ✗ | trượt (tải vọt) |
| 205-C | 4,23 | 4,55 | 10,10 ✓ | đủ |
| 206-P1 | 11,92 | 7,04 | 15,07 ✓ | đủ |
| 206-P2 | 9,23 | 4,80 | 10,61 ✓ | đủ |

### 3.2 Mười một rebuild mới đợt này (wall — xem §4–§6)

| Pass / rebuild | decode trước (s) | preload dùng (s) | decode (s) | R2? |
|---|---|---|---|---|
| hog #1 | 13,903 | 25,00 (trần) | 57,413 ✗ | TRƯỢT wall (xem §4) |
| hog #2 | 57,413 | 20,00 (dự phòng) | 0,110 (cache) | ✓ |
| hog #3 | 0,110 | 20,00 (dự phòng) | 0,284 (cache) | ✓ |
| hog #4 | 0,284 | 20,00 (dự phòng) | 0,578 (cache) | ✓ |
| normal #1 | 5,740 | 12,48 | 4,939 | ✓ (biên 7,54 s) |
| normal #2 | 4,939 | 10,878 | 8,815 | ✓ (biên 2,06 s) |
| normal #3 | 8,815 | 18,63 | (đang chạy lúc hết pass) | — |
| normal-long #1 | 10,278 | 21,556 | 7,120 | ✓ (biên 14,44 s) |
| normal-long #2 | 7,120 | 15,24 | 7,917 | ✓ (biên 7,32 s) |
| normal-long #3 | 7,917 | 16,834 | 11,796 | ✓ (biên 5,04 s) |
| normal-long #4 | 11,796 | 24,592 | 3,916 | ✓ (biên 20,68 s) |
| normal-long #5 | 3,916 | 8,832 | 4,926 | ✓ (biên 3,91 s) |
| normal-long #6 | 4,926 | 10,852 | (đang chạy lúc hết pass) | — |

**Tổng: 10/11 lần decode hoàn tất được R2/dự phòng bao phủ theo
wall** (cả 6 trigger R2 của normal-long đều khớp đúng công thức
2×decode+1 từng số — kiểm chứng live: 21,556 / 15,24 / 16,834 /
24,592 / 8,832 / 10,852). Lần trượt duy nhất là hog #1 — đúng mẫu
205-B (decode vọt sau khi preload đã cố định). **Không lần nào trong
11 lần gây im lặng rebuild ≥ 0,1 s** (xem §4–§6) — kể cả lần trượt,
nhờ playhead đi chậm dưới hold + leo thang kịp thời.

**Chi phí của preload lớn:** trigger sớm hơn → rebuild dày hơn:
hog pass 4 rebuild/47 s ctxT (fallback 20 s → cách nhau ~10 s
playhead, thay vì ~25 s với preload 5 s). Sau lần decode đầy đủ đầu
tiên, cache làm các rebuild sau rẻ (0,1–0,6 s) nên phí thêm không
đáng kể; lần decode đầy đủ dưới tải vọt mới là phần đắt (57,4 s).

## §4. Pass hog 150 s — R2 trượt 1 lần, leo thang đúng luật, 0 im lặng dài

`benchmarks/reverse207/audio-probe-207.mjs` (bản sao probe 206:
port 4348/9372, recorder `__vcutRec207`, thư mục round207-p3).
HOG: 2 vòng lặp bận node, bật 15 s sau khi bấm ngược (sau decode cửa
sổ đầu, trước trigger rebuild — mô phỏng tải vọt kiểu 205-B);
REC_MS = 150.000. Tải: mở 5,55 → giữa 2,40 → cuối 2,40 (luồng khác
xong việc giữa pass; 2 hog đóng góp ~2,0 vào load1). Hog bật lúc
load trước hog 4,40. Records 1.616 (median sample 64,2 ms — recorder
đói dưới hog, xem caveat cuối §4), sounding 1.281, ph 299,87 →
253,07 (chỉ 47 s ctxT trong 150 s wall — hold làm chậm playhead).
`abortedW1=false`, `wroteDuringW1=false`.

| Rebuild | Trigger (ph / ctxT) | Preload | Decode | Hoàn tất (ph / ctxT) | Im lặng |
|---|---|---|---|---|---|
| #1 (R2) | 295,23 / 16,051 | 25,00 (trần; 2×13,903+1=28,81) | **57.413 ms** partial FAIL → full | 279,57 / 43,311 | 0 RMS=0 trong ctxT±3 s |
| #2 (dự phòng) | ngay sau #1 (ph 279,47) | 20,00 | 110 ms (cache) | 279,47 / 43,511 | 0 |
| #3 (dự phòng) | ≈ 269,4 | 20,00 | 284 ms (cache) | 269,37 / 59,341 | 0 |
| #4 (dự phòng) | ≈ 259,3 | 20,00 | 578 ms (cache) | 258,97 / 72,081 | 2 rec RMS=0 (6 ms wall) |

- **Rebuild #1 — R2 trượt theo wall, leo thang đúng luật:**
  decode cửa sổ đầu 13.903 ms → R2 = 25 s (trần). Decode rebuild
  57,413 ms (partial FAIL → decode toàn file dưới hog — lý do
  partial fail KHÔNG ghi lại được: recorder chỉ đọc `counters`,
  không đọc `partialFailReason` trong snapshot — nợ instrumentation,
  xem §10). 57,4 > 25 → `preloadEscalations` 0 → 1 đúng tại record
  hoàn tất (idx 789); mọi trigger sau dùng 20 s
  (`preloadR2Triggers` Δ=1, `preloadFallbackTriggers` Δ=3,
  `preloadSecUsed` cuối = 20). **Vì sao không im lặng dù trượt:**
  playhead chỉ đi 295,23 → 279,57 = 15,66 s ctxT trong 57,4 s wall
  (hold dài nhất 5,01 s; 81 hold run, dài nhất 5,079 s ctxT) — chưa
  tới mép cửa sổ 270,6. Quy tắc leo thang so wall là bảo thủ và đã
  cứu đúng hướng: nếu không có hold, playhead đã qua mép sau 25 s
  và im lặng ~32 s.
- **Rebuild #2 kích ngay sau #1:** cửa sổ mới [265,23, 295,23] →
  trigger ở ph < 285,23 mà ph đã 279,47 → trigger ngay tick sau
  (decode cache 110 ms). Đây là hệ quả của preload lớn: cửa sổ mới
  neo ở ph-lúc-trigger − 30 nên đường trigger của nó đã bị vượt qua.
  Không gây hại (decode cache rẻ), chỉ làm rebuild dày hơn.
- **Im lặng sau tiếng đầu: 6 record RMS=0** (idx 381; 634; 707–708
  2 rec / 11 ms wall; 1588–1589 2 rec / 6 ms wall, đúng lúc rebuild
  #4 hoàn tất) — toàn bộ là dropout 1–2 mẫu, không có đoạn im lặng
  nào ≥ ~0,1 s. Đối chiếu 206: P1 3,94 s / P2 2,97 s ctxT im lặng
  rebuild. `playFalse` Δ=2, `holdBranchRestart` Δ=0 (đoạn không chết
  sau rebuild — C3-loop + hold-restart giữ tiếng xuyên hold).
- **Drift:** med 0,263 / p90 0,496 / max 3,904 (bar 0,5 s — p90 sát
  bar; max là artifact hold-loop như mọi đợt: holdMaxSec 5,01 s,
  ph đứng yên mà đoạn lặp khiến peakHz chạy — N11a thuộc P4/parent).
  Mute event p_zcr 50 — như các đợt trước, phần lớn là dương tính
  giả trong hold (C3-loop lặp đoạn nên không có RMS=0 thật).
- **Caveat lấy mẫu:** recorder đói dưới hog (median 64,2 ms, max
  2.481,4 ms giữa 2 mẫu) nên im lặng ngắn < ~64 ms có thể lọt khỏi
  mẫu; nhưng counter củng cố kết luận (playFalse Δ=2, segment bắt
  đầu ΔplayOk=195 liên tục xuyên các rebuild, tick drought max
  94 ms wall, 0 drought ≥ 300 ms ctxT). Không claim độ phân giải
  10 ms cho pass này.
- **N11b-like trong pass hog:** decode cửa sổ đầu 13.903 ms (load
  mở 5,55) — KHÔNG phải điểm N11b (pass hog, tải cao từ đầu).

## §5. Pass normal 90 s — N11b + đuôi 206-P2 (rebuild #3 đang chạy)

Watcher đợi load1 < 1,5 rồi chạy ngay (load mở 1,52; REC_MS =
90.000, HOG=0). Records 2.286 (median sample 18,8 ms), sounding
2.021, ph 300,20 → 250,43. `abortedW1=false`, `wroteDuringW1=false`.
Tải: mở 1,52 → giữa 7,63 → cuối 7,90 (luồng khác vào việc nặng giữa
pass — xem §7).

| Rebuild | Trigger (ph / ctxT) | Preload | Decode | Hoàn tất (ph / ctxT) | Im lặng |
|---|---|---|---|---|---|
| #1 (R2) | 283,00 / 25,150 | 12,48 (= 2×5,740+1) | 4.939 ms (partial) | 280,57 / 27,942 | 0 RMS=0 trong ctxT±3 s |
| #2 (R2) | 263,83 / 45,842 | 10,878 (= 2×4,939+1) | 8.815 ms (partial) | 260,40 / 50,985 | 0 |
| #3 (R2) | 251,90 / 57,882 | 18,63 (= 2×8,815+1) | (đang chạy lúc hết 90 s) | — | 0 RMS=0 trong lúc chạy |

- **N11b: decode cửa sổ đầu 5.740 ms** (xem §7 — KHÔNG ĐẠT bar).
- **Đuôi 206-P2:** rebuild #3 trigger ở ph 251,9 (vùng 206-P2:
  rebuild #2 trigger ở ph < 250,5 với preload 5 s, chưa xong khi
  hết 90 s, đã im lặng 0,95 s ctxT). Đợt này rebuild #3 cũng chưa
  xong khi hết 90 s — NHƯNG: 0 record RMS=0 trong suốt thời gian
  nó chạy (idx 2070→2285, ctxT 57,88→62,04); cửa sổ cũ [233,83,
  263,83] còn 16,6 s runway (ph cuối 250,43 − mép 233,83) trong khi
  decode trước đó dài nhất 8,8 s < preload 18,63 s. Im lặng 0,95 s
  của 206-P2 không tái hiện. Chốt phần im lặng; phần hoàn tất của
  đúng rebuild này do pass normal-long đo tiếp (§6).
- **Im lặng sau tiếng đầu: 1 record RMS=0** (idx 341, ph 294,93 —
  dropout 1 mẫu, trước mọi rebuild). `playFalse` Δ=0,
  `holdBranchRestart` Δ=0, `holdMaxSec` 2,972 s. Drift med 0,144 /
  p90 0,381 / max 0,663 (bar 0,5 s — max artifact hold-loop).
- Oddity không chặn: log probe ghi `fftSize dat: no-analyser` lúc
  set fftSize (analyser chưa có lúc đó) nhưng mẫu xuôi sau đó có
  peakHz/rms thật và recorder ghi đủ 2.286 record — không ảnh hưởng
  số đo.

## §6. Pass normal-long 150 s — đuôi 206-P2 ĐÃ ĐÓNG

REC_MS = 150.000, HOG=0 (chạy ngay, không đợi tải — mục đích là
hoàn tất rebuild, không phải N11b). Records 3.729 (median sample
19,2 ms), sounding 3.452, ph 299,13 → 215,97. Tải: mở 5,58 → giữa
1,64 → cuối 1,64. `abortedW1=false`, `wroteDuringW1=false`.

| Rebuild | Trigger (ph) | Preload | Decode | Hoàn tất (ph) | Im lặng |
|---|---|---|---|---|---|
| #1 | 292,03 | 21,556 (= 2×10,278+1) | 7.120 ms | 290,47 | 0 |
| #2 | 277,27 | 15,24 (= 2×7,120+1) | 7.917 ms | 270,50 | 0 |
| #3 | 264,10 | 16,834 (= 2×7,917+1) | 11.796 ms | 260,30 | 0 |
| #4 | 258,63 | 24,592 (= 2×11,796+1) | 3.916 ms | 254,80 | 0 |
| #5 | 237,37 | 8,832 (= 2×3,916+1) | 4.926 ms | 232,57 | 0 |
| #6 | 218,20 | 10,852 (= 2×4,926+1) | (đang chạy lúc hết pass) | — | 0 |

- **Đuôi 206-P2 ĐÃ ĐÓNG:** **0 record RMS=0 sau tiếng đầu**
  (0/3.452 sounding) trong cả 150 s; 5/5 rebuild hoàn tất, toàn bộ
  partial, 0 fail; ph đi qua vùng 250,5 (giữa rebuild #4 hoàn tất
  ở 254,8 và rebuild #5 trigger ở 237,37) với tiếng liền mạch.
  Rebuild quanh vùng có biên nhỏ nhất 5,04 s (#3: decode 11,796 s
  < preload 16,834 s) và lớn nhất 20,68 s (#4). `playFalse` Δ=0.
- **R2 khớp công thức từng số trên 6 trigger liên tiếp** (bảng
  trên) — bằng chứng live mạnh nhất cho tính đúng đắn của hàm
  `adaptivePreloadSec` (không chỉ unit test).
- Decode cửa sổ đầu 10.278 ms (load mở 5,58) — KHÔNG phải điểm
  N11b (tải cao lúc mở). Drift med 0,189 / p90 0,415 / max THO
  1,000, LOC-S2 max 0,715 (max artifact hold-loop, holdMaxSec
  3,701 s). Tick drought max 68 ms wall, 0 ≥ 300 ms ctxT.
- Rebuild #6 đang chạy lúc hết pass (trigger ph 218,2, runway tới
  mép 188,2 còn ~27,8 s) — cùng mẫu như normal #3, không im lặng,
  không cần pass nữa để kết luận.

## §7. N11b — KHÔNG ĐẠT 5.740 ms; tải ~1 vẫn chưa giữ được

| Pass | Decode cửa sổ đầu | Bar 5.000 ms | Load mở → giữa → cuối |
|---|---|---|---|
| 207-normal (điểm N11b đợt này) | **5.740 ms** | **KHÔNG ĐẠT (+740 ms)** | 1,52 → 7,63 → 7,90 |
| 207-hog (không phải N11b) | 13.903 ms | — (pass hog) | 5,55 → 2,40 → 2,40 |
| 207-normal-long (không phải N11b) | 10.278 ms | — (load mở cao) | 5,58 → 1,64 → 1,64 |
| 206-P2 (đối chiếu) | 4.804 ms | ĐẠT (margin 196 ms) | 3,70 → 6,97 → 6,97 |
| 206-P1 (đối chiếu) | 7.035 ms | KHÔNG áp (tải 7–9) | 7,29 → 9,00 → 9,00 |
| 204-A (đối chiếu) | 4.984 ms | ĐẠT (margin 16 ms) | 2,59 → 1,71 |
| 203 longA (số tải ~1 gần nhất) | 2.798 ms | ĐẠT | ~1,1 |

- **Phán:** N11b **KHÔNG ĐẠT** trên điểm đo đợt này (5.740 ms,
  vượt bar 740 ms = 14,8%). **Điều kiện "tải thường ~1" của
  (a6)-206 CHƯA đạt được — lần thứ hai liên tiếp** (đợt 206 cũng
  không giữ được): watcher bắt được load1 < 1,5 rồi chạy pass
  ngay, nhưng lúc probe ghi loadStart thì load1 đã là 1,52, và
  tải vọt lên 7,63 giữa pass (luồng khác vào việc nặng) rồi ở
  7,90 cuối pass. Decode 5.740 ms diễn ra trong ~8 s đầu sau
  click (load1 lúc click 1,52, đang tăng) — không phải số tải cao
  thuần, cũng không phải số tải ~1 sạch. Số tải ~1 gần nhất vẫn
  2.798 ms đợt 203.
- **Bối cảnh:** decode cửa sổ đầu biến thiên lớn cùng tải (đường
  cong 205 §6.2: cùng load có thể chênh 3×); 5.740 ms nằm trong
  dải đã thấy (2,8–11,2 s). Không có bằng chứng R2 làm chậm decode
  cửa sổ đầu (R2 chỉ đổi thời điểm trigger rebuild, không chạm
  đường decode đầu — loadSlot không đổi).
- **Hệ quả cho parent:** (a6) vẫn ĐẠT có caveat theo quyết
  (a6)-206 (điểm tốt nhất 4.804 ms đợt 206 + số 203 đứng); nợ một
  điểm tải ~1 thật sự CHUYỂN sang P3-208. Ghi nhận mẫu: 2 đợt liền
  không giữ được tải ~1 suốt 90 s trong giờ cao điểm vòng lặp —
  điểm tải ~1 có thể cần một lượt máy rảnh hẳn (ngoài giờ cao điểm
  hoặc khi các luồng khác đã xong việc nặng).

## §8. Schedule-ahead — GIỮ nợ tùy chọn, ưu tiên thấp (không đổi)

Không có số đo mới làm đổi quyết (a3)-205/(a3)-206: im lặng rebuild
nay về ~0 trên cả 3 pass (tổng 11 rebuild hoàn tất + 2 đang chạy,
0 im lặng ≥ 0,1 s) nhờ R2 + hold-restart; gap nối đoạn thuần vẫn
nhỏ (drift p90 0,381–0,496; tick drought 0 khoảng ≥ 300 ms ctxT
cả 3 pass — dưới ngưỡng schedule-ahead đề xuất 300 ms). Chỉ xem
lại khi im lặng nối đoạn thuần (không dính rebuild) trở thành phần
lớn im lặng đo được.

## §9. Kiểm chứng độc lập + test + W1

- `npx tsc --noEmit` (apps/web): **0 lỗi**.
- `npx vite build`: **PASS 13,97 s** (bundle `index-CHaHF_Ou.js`);
  cả 3 pass chạy đúng bundle này (trước/sau giống nhau — không có
  rebuild dist giữa pass; không gặp ENOENT như P3-206 pass 2 lần 1).
- Test: mới 5/5 + cũ 123/123 = **128/128 PASS** (xem §2).
- Headed: 3 pass (hog 150 s + normal 90 s + normal-long 150 s),
  cả 3 exit 0, `abortedW1=false`, `wroteDuringW1=false`; JSON +
  log tại `hidden_files/round207-p3/`.
- **W1 — 0 vi phạm:** kiểm CẢ HAI đường
  (`~/workspace/repo-1/W1-ACTIVE` và
  `hidden_files/round207-t4/W1-ACTIVE`) trước mọi việc nặng (tsc,
  test suite, vite build, 3 pass headed — probe tự thoát mã 3 nếu
  W1 có lúc mở đầu + poll 1 s/lần trong lúc ghi) — cả hai đều vắng
  mọi lần kiểm. `.done` ghi NGOÀI W1. `windows.md` của T4-207 chưa
  xuất hiện lúc P3 kiểm tra — không có cửa sổ W1 nào để đối chiếu;
  nếu T4-207 công bố windows.md sau, T10 đối chiếu lại.
- **MEMORY.md:** P3 KHÔNG sửa MEMORY.md (cấm). Kiểm lúc 15:35Z:
  mục Đợt 205 + Đợt 206 vẫn đủ (grep 2 kết quả) — không có mục nào
  mất trong lúc P3 làm; không cần tra demotion.

## §10. Nợ + phát hiện ngoài phạm vi + file & bằng chứng

- **Nợ sang đợt 208 (P3):** (1) N11b tải ~1 thật sự (xem §7 —
  2 đợt liền chưa giữ được; cân nhắc chạy pass vào lúc máy rảnh
  hẳn); (2) instrumentation: recorder headed chưa đọc
  `partialFailReason` từ snapshot — lý do partial fail của rebuild
  hog #1 (dẫn tới full decode 57,4 s) không xác định được (thêm 1
  trường vào recorder); (3) theo dõi decode cửa sổ đầu biến thiên
  (5.740 ms đợt này vs 4.804 ms đợt 206 vs 2.798 ms đợt 203 —
  cùng video, cùng máy); (4) R2 dưới tải vọt: chỉ có 1 lần trượt
  quan sát được (hog #1) — leo thang đã cứu; nếu tải vọt kéo dài
  nhiều rebuild, preload 20 s cố định có đủ không (trần 25 s) —
  theo dõi đợt sau; (5) rebuild dày hơn dưới fallback 20 s (cách
  nhau ~10 s playhead) — đã rẻ nhờ cache, nhưng trên footage không
  cache được (file > trần cache) thì phí decode tăng — theo dõi.
- **Phát hiện ngoài phạm vi:** không có. Không push, không
  release/tag. Không chạm file của luồng khác, GAP, MEMORY.md,
  AGENTS.md, build-loop-log.md, §14.2 aggregate.
- **Batch P3 đợt 207 (stage, KHÔNG push): 4 entry / 4 đường dẫn /
  3 file mới** — `apps/web/src/lib/reverseAudioWiring.ts` (sửa),
  `apps/web/src/lib/reverseAudio207P3.test.ts` (mới),
  `benchmarks/reverse207/audio-probe-207.mjs` (mới),
  `docs/PHASE9_ROUND207_P3_LIMITS.md` (mới). Scratch (không stage):
  `hidden_files/round207-p3/` — `analyze207.py`,
  `audio-probe-207-longA-300s-gop300-720p-{hog,normal,normal-long}.json`
  (1.616 / 2.286 / 3.729 records),
  `probe-207-longA-{hog,normal,normal-long}.log`,
  `wait-load1-run-normal.sh` (watcher đợi tải < 1,5).
- Dữ liệu gốc đối chiếu: `hidden_files/round206-p3/` (probe + sim
  206), LIMITS P3-206 §3–§9, aggregate 206 thật (md5 843864a9),
  aggregate 205 thật (md5 ba445baa), aggregate 204 thật
  (md5 9e93a3cc).
