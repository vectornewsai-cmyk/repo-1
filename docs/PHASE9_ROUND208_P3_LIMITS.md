# PHASE9_ROUND208_P3_LIMITS.md — P3 đợt 208: N11b ĐẠT tải ~1 thật sự + R2 trượt 1 lần (im lặng 0,91 s) + hog kéo dài R2 bao phủ 6/6 + drift đóng băng là artefact + suite 130/130 sau khi sửa 2 test lỗi thời

**Verdict: N11b ĐẠT TRÊN THƯỚC ĐỨNG — decode cửa sổ đầu 3.747 ms (bar 5.000 ms, biên 25,3%) dưới tải ~1 GIỮ ĐƯỢC SUỐT PASS (load1 1,24 → 1,19 → 1,19) — lần đầu tiên sau 3 đợt; thước click→loaded=1 là 5.060 ms (vượt bar 60 ms = 1,2% — xem §3, đề nghị parent phán). R2 TRƯỢT 1 LẦN trong pass normal (decode rebuild 9.528 ms > preload 8,494 ms → im lặng rebuild 0,91 s ctxT — im lặng rebuild đầu tiên kể từ đợt 206), leo thang ngay sau đó và dự phòng 20 s bao phủ 2/2 rebuild còn lại. Dưới HOG KÉO DÀI (load1 ~8,16 suốt 150 s), R2 bao phủ 6/6 rebuild hoàn tất, 0 leo thang, 0 im lặng ≥ 0,1 s — dự phòng 20 s không cần dùng tới. Drift vượt bar CHỈ xảy ra khi playhead đóng băng hoặc đúng lúc playhead nhảy sau hold (artefact đo — xem §6): KHÔNG đổi hành vi phát, chỉ xử lý phía đo (recorder gắn cờ frozen + tách thống kê). partialFailReason VẪN CHƯA XÁC ĐỊNH ĐƯỢC (0 partial fail trong cả 2 pass — không tái hiện được case hog #1 đợt 207). Suite test: 130/130 sau khi sửa 2 test lỗi thời (F-208-P3-1 — số "128/128" đợt 207 đếm theo footer, bỏ sót 2 test ✗). Schedule-ahead GIỮ nợ tùy chọn, ưu tiên thấp.**

Đợt 208 mở lượt cron 00:35 +07 29/11/2026 (= 17:35:51Z 28/11, run 219).
Nhiệm vụ theo (r)-207 (3): (1) đo lại N11b tải ~1 thật sự; (2) recorder
đọc `partialFailReason`; (3) theo dõi decode cửa sổ đầu biến thiên (cả
hai thước); (4) R2 dưới tải vọt kéo dài; (5) xem xét xử lý dao động
drift tại playhead đóng băng. Nguồn quyết duy nhất: aggregate 207 THẬT
(99.166 B, md5 ff28ed36ab97a8ecde3233acc1b870b1, §14.2 parent 25 quyết
(a)–(s), SẠCH lần thứ mười một). Boot lúc mở đợt: #141 (77a13500,
btime 16:21:32Z); GIỮA LÚC P3 LÀM CÓ REBOOT MỚI (xem §9 — T01-208
xác nhận số hiệu; P3 không tự gán). Video đo: longA-300s-gop300-720p
như 203–207. Bundle lúc đo: `index-CHaHF_Ou.js` (cả 2 pass — bundle
đợt 207, không rebuild giữa pass); sau khi sửa code đợt này rebuild
thành `index-vfLD4pS7.js` (xem §8).

## §1. Code đã đổi — recorder pfr + frozen; sửa 2 test lỗi thời (F-208-P3-1)

`benchmarks/reverse208/audio-probe-208.mjs` (mới, bản sao probe 207,
port 4358/9382, recorder `__vcutRec208`):

- **Recorder ghi thêm `pfr`** = `snapshot.partialFailReason` từng mẫu
  (sticky ở wiring — chỉ đổi khi có lần partial fail mới; xem §7).
- **Recorder ghi thêm `frozen`** = ph bằng đúng mẫu trước (playhead
  đóng băng). Xác minh trên cả 2 JSON đợt này: cờ frozen khớp phép
  ph-bằng-mẫu-trước trên 100% record (0 lệch / 5.186 record), `pfr`
  có mặt 100% record.
- **KET LUAN in thêm** `pfr: N rec, firstIdx, last` + `frozen rec`.
- Không đổi: cửa sổ 30 s, R2, hold-branch restart, schedule-ahead
  (vẫn nợ), decode partial/cache/full, cooldown 2 s, W1-guard kiểm
  cả hai đường + poll 1 s/lần trong lúc ghi.

`apps/web/src/lib/reverseAudio.ts` — sửa F-208-P3-1 (xem §8):

- `reversedSampleOffset`: `Math.floor((D − local) × sr + 1e-9)` —
  (4 − 3,999) × 1000 ra 0,9999999999994458 ở dạng float nên floor về
  0, sai 1 mẫu ở đúng biên (test kỳ vọng 1 — giá trị đúng theo toán).
  Epsilon chỉ lật giá trị cách số nguyên < 1e-9 mẫu.
- `reversedSampleOffsetFromSourceTime`: cùng epsilon — cùng mẫu
  float ở ĐƯỜNG LIVE (wiring dùng hàm này tính offset đoạn, xem §8);
  `reversedSampleOffset` chỉ còn harness dùng (đã tree-shake khỏi
  bundle) nên epsilon ở đó không đổi bundle, epsilon ở đây đổi
  bundle thành `index-vfLD4pS7.js`.

`apps/web/src/lib/reverseAudio193P3.test.ts` — sửa F-208-P3-1:

- Test "tới gần mép cửa sổ…" bỏ khẳng định lỗi thời
  `decodeCalls() == 2`, thay bằng kiểm rebuild qua snapshot
  (`windowRebuilds == 1`, cửa sổ mới [29, 59]) + khẳng định
  `decodeCalls() == 1` (rebuild dùng cache decode-once đợt 197 nên
  không gọi lại decodeAudioData — hành vi đúng, xem §8).

## §2. Kiểm chứng unit — 130/130 (đính chính số 128/128 đợt 207)

15 file suite reverse (`node --experimental-strip-types`, kiểm exit
code từng file — xem F-208-P3-1 §8): **130/130 PASS, 0 ✗, 15/15
file exit 0** (`reverseAudio.test` 8; P3 192: 12, 193: 16, 194: 7,
195: 3, 196: 5, 197: 6, 198: 14, 199: 11, 201: 10, 202: 7, 203: 12,
206: 4, 207: 5; `reversePlayback.test` 10). Không có test mới đợt
này (không đổi công thức R2; probe + phân tích là bằng chứng
headed, xem §3–§7).
- `npx tsc --noEmit` (apps/web): **0 lỗi** (chạy 2 lần: trước và
  sau sửa code).
- `npx vite build`: **PASS** (9,76 s trước sửa — bundle
  `index-CHaHF_Ou.js` không đổi; 20,00 s sau sửa — bundle mới
  `index-vfLD4pS7.js`, md5 cdc5a4cb0e34c1968b6eb68742e8b510).

## §3. N11b — ĐẠT 3.747 ms trên thước đứng; click→loaded 5.060 ms (+60 ms)

Pass normal 90 s chạy 19:02:48Z (sau 2 lần watcher bắt được cửa sổ
yên nhưng probe từ chối đúng luật vì W1 — xem §9). **Tải GIỮ ĐƯỢC
~1 SUỐT PASS: load1 1,24 → 1,19 → 1,19** (load5 1,37 → 1,36) —
lần đầu tiên trong 3 đợt (206: 3,70 → 6,97; 207: 1,52 → 7,90).

| Thước | Đợt 208 normal | Bar 5.000 ms | Kết luận |
|---|---|---|---|
| (1) ctxT click→loaded=1 (probe: record đầu loaded≥1 trừ clickPerfT) | **5.060 ms** | vượt **60 ms (1,2%)** | KHÔNG ĐẠT (sát bar) |
| (2) lastWindowDecodeMs tại record loaded đầu tiên (thước N11b đứng) | **3.747 ms** | biên **1.253 ms (25,3%)** | **ĐẠT** |

- Chênh 2 thước = 1.313 ms: fetch + setup + độ phân giải lấy mẫu
  (median 20 ms, max 707 ms) — phần ngoài decode. Chênh này nằm
  trong dải đã thấy mọi đợt (1.102–2.538 ms; 205 là 4.106 ms dưới
  tải 11). Không có bằng chứng R2 làm chậm decode đầu (R2 chỉ đổi
  thời điểm trigger rebuild — loadSlot không đổi).
- Bối cảnh biến thiên (cả hai thước, pass normal longA):

| Pass | click→loaded | decode | Load mở → giữa → cuối |
|---|---|---|---|
| 204 | 6.086 | 4.984 ĐẠT | 2,59 → 1,71 |
| 205 | 15.281 | 11.175 | 11,00 → 9,84 |
| 206-P1 | 8.436 | 7.035 | 7,29 → 9,00 |
| 206-P2 | 6.600 | 4.804 ĐẠT | 3,70 → 6,97 |
| 207 | 8.278 | 5.740 | 1,52 → 7,90 |
| 207-long | 11.894 | 10.278 | 5,58 → 1,64 |
| **208** | **5.060** | **3.747 ĐẠT** | **1,24 → 1,19 → 1,19** |

- **Phán:** N11b **ĐẠT trên thước đứng** (decode 3.747 ms) dưới tải
  ~1 thật sự giữ suốt pass — điểm tải ~1 đầu tiên đúng nghĩa kể từ
  203 (2.798 ms; 206-P2 4.804 ms đo dưới tải leo lên 6,97 nên chỉ
  là điểm "tốt nhất có caveat"). Thước (1) 5.060 ms ghi làm caveat:
  vượt bar 60 ms, trong độ phân giải lấy mẫu — **đề nghị parent
  (a6)-208: công nhận N11b ĐẠT theo thước đứng, giữ cả hai thước
  trong bảng từ đợt sau**. Decode biến thiên lớn cùng tải (2,8–
  11,2 s trên longA) — 3.747 ms là điểm tốt thứ hai từ trước tới
  nay, sau 2.798 ms đợt 203.

## §4. Pass normal 90 s — R2 trượt 1 lần, im lặng rebuild 0,91 s ctxT

Records 2.403 (median sample 20,0 ms, max 707,4 ms), sounding
2.133, ph 300,43 → 241,53 (59 s ctxT trong 90 s wall — hold).
`abortedW1=false`, `wroteDuringW1=false`. Tiếng đầu idx 216.
`playFalse` Δ=3, `holdBranchRestart` Δ=1, `holdMaxSec` 2,659 s.
Drift THO med 0,137 / p90 0,448 / max 0,619 (xem §6).

| Rebuild | Trigger (ph / ctxT) | Preload dùng | Decode | Hoàn tất (ph / ctxT) | Im lặng |
|---|---|---|---|---|---|
| #1 (R2) | 279,03 / 30,743 | 8,494 (= 2×3,747+1) | **9.528 ms** | 270,53 / 37,149 | **0,911 s ctxT (54 rec RMS=0)** |
| #2 (dự phòng) | 269,00 / 40,481 | 20,00 | 10.298 ms | 260,50 / 46,750 | 0 |
| #3 (dự phòng) | 258,97 / 50,271 | 20,00 | 9.313 ms | 250,47 / 56,224 | 0 (1 rec rms<0,1 — dropout 1 mẫu) |
| #4 (dự phòng) | 248,93 / 60,000 | 20,00 | (đang chạy lúc hết pass) | — | 0 |

- **R2 trượt ở rebuild #1 — cơ chế đã xác định từng bước:**
  decode cửa sổ đầu 3.747 ms là điểm NHANH bất thường (các decode
  sau: 9.528 / 10.298 / 9.313 ms) → R2 = 2×3,747+1 = 8,494 s
  DỰ ĐOÁN THIẾU. Decode thật 9,528 s, vượt preload 1,034 s.
  Playhead đi 279,03 → 270,53 (8,5 s) trong 9,4 s wall, chạm
  mép cửa sổ cũ [270,43, 300,43] trước khi cửa sổ mới về: đoạn cuối
  cửa sổ cũ cạn (loop restart cuối idx 1265 ctxT 36,383, chỉ còn
  đoạn đuôi ~0,15 s) → **im lặng idx 1269..1322: 54 record RMS=0
  liên tiếp, wall 1.385 ms, ctxT 36,531..37,442 (0,911 s), ph đóng
  băng đúng 270,533333**; record trước (idx 1268) rms 0,1277 còn
  tiếng, record sau (idx 1323) rms 0,1371 tiếng lại. Đây là im lặng
  rebuild đầu tiên kể từ đợt 206 (3,94 s / 2,97 s ctxT) — đợt 207
  là 0 trên cả 3 pass.
- **Leo thang làm đúng việc:** `preloadEscalations` 0 → 1 đúng tại
  record hoàn tất rebuild #1 (idx 1302); mọi trigger sau dùng cố
  định 20 s (`preloadR2Triggers` Δ=1, `preloadFallbackTriggers`
  Δ=3, `preloadSecUsed` cuối = 20). Rebuild #2/#3 có biên lớn
  (decode 10,298 / 9,313 < 20 s) — 0 im lặng. Rebuild #4 đang chạy
  lúc hết pass (runway tới mép 218,93 còn ~22,6 s) — cùng mẫu như
  207, không cần pass nữa để kết luận.
- **Bài học R2:** điểm yếu không phải tải vọt mà là PHƯƠNG SAI
  decode: decode trước nhanh bất thường → 2×+1 dự đoán thiếu.
  Đề xuất cho parent (KHÔNG tự đổi công thức đợt này): R2' dùng
  max của vài decode gần nhất (vd 2×max(last, median 3 lần gần
  nhất)+1) hoặc sàn theo max decode đã thấy trong phiên; phương án
  giữ nguyên + dựa vào leo thang cũng đã chứng minh cứu được
  (chỉ tốn 0,91 s một lần). Giao parent quyết ở (a3)-208.
- Oddity không chặn: log probe ghi `fftSize dat: no-analyser` lúc
  set fftSize (như đợt 207) nhưng mẫu sau đó có peakHz/rms thật
  và recorder ghi đủ 2.403 record — không ảnh hưởng số đo.

## §5. Pass hog 150 s — R2 bao phủ 6/6 dưới tải vọt kéo dài, 0 leo thang

HOG: 2 vòng lặp bận node, bật NGAY từ lúc bấm ngược (delay 0 ms —
khác 207: bật 15 s sau click), chạy xuyên 150 s ghi. Tải: mở
0,75 → giữa 8,16 → cuối 8,16 (load1 ~8 suốt pass — tải vọt kéo
dài thật sự). Records 2.783 (median sample 22,7 ms, max
1.980,4 ms — recorder đói dưới hog, xem caveat cuối §5), sounding
2.534, ph 300,40 → 230,40 (70 s ctxT trong 150 s wall).
`abortedW1=false`, `wroteDuringW1=false`.

| Rebuild | Preload dùng | Decode | Biên | Im lặng |
|---|---|---|---|---|
| #1 | 15,976 (= 2×7,488+1) | 9.029 ms | +6,95 s ✓ | 0 |
| #2 | 19,058 (= 2×9,029+1) | 8.066 ms | +10,99 s ✓ | 0 |
| #3 | 17,132 (= 2×8,066+1) | 12.977 ms | +4,16 s ✓ | 0 |
| #4 | 25,00 (trần; 2×12,977+1=26,95) | 11.484 ms | +13,51 s ✓ | 0 |
| #5 | 23,968 (= 2×11,484+1) | 14.609 ms | +9,36 s ✓ | 0 |
| #6 | 25,00 (trần; 2×14,609+1=30,22) | 8.902 ms | +16,10 s ✓ | 0 |
| #7 | 18,804 (đang chạy lúc hết pass) | — | — | 0 |

- **R2 dưới tải vọt kéo dài: ĐỦ.** 6/6 rebuild hoàn tất được R2
  bao phủ theo wall (cả 6 trigger khớp đúng công thức 2×decode+1
  từng số, kể cả 2 lần chạm trần 25 s); `preloadEscalations` Δ=0,
  `preloadFallbackTriggers` Δ=0 — **dự phòng cố định 20 s KHÔNG
  CẦN DÙNG TỚI**. Lý do R2 đứng vững dưới hog: decode dưới hog
  đều chậm (8–14,6 s) nên 2×decode trước + 1 luôn đi trước decode
  sau; ngược với pass normal (decode đầu nhanh → dự đoán thiếu).
  Kết luận đối chiếu §4: rủi ro R2 là phương sai, không phải mức
  tải tuyệt đối.
- **Im lặng: 0 đoạn ≥ 0,1 s.** Chỉ 4 record RMS=0 rời rạc thành 2
  cặp dropout (idx 617–618: 2 rec / 54 ms wall, ph 290,03; idx
  2142–2143: 2 rec / 60 ms wall, ph 250,20 — cặp sau nằm trong
  ctxT±3 s quanh rebuild #5 hoàn tất nhưng chỉ 9 ms ctxT).
  `playFalse` Δ=0, `holdBranchRestart` Δ=0, `holdLoopRestart`
  Δ=85 (C3-loop làm việc nặng dưới hog), `holdMaxSec` 3,779 s.
- Decode cửa sổ đầu dưới hog từ lúc click: 7.488 ms (thước 2),
  click→loaded 8.862 ms — KHÔNG phải điểm N11b (pass hog theo
  thiết kế).
- **Caveat lấy mẫu:** recorder đói dưới hog (median 22,7 ms, max
  1.980,4 ms giữa 2 mẫu) nên im lặng ngắn < ~23 ms có thể lọt
  khỏi mẫu; counter củng cố kết luận (playFalse Δ=0, segment bắt
  đầu ΔplayOk=272 liên tục xuyên các rebuild). Không claim độ phân
  giải 10 ms cho pass này.
- **partialFailReason: 0 rec có pfr** (xem §7).

## §6. Drift tại playhead đóng băng — artefact đo, KHÔNG đổi hành vi phát

(a5)-207: cụm drift đợt 207 là dao động tại playhead đóng băng,
không phải im lặng; nợ P3-208 cân nhắc xử lý. Kết quả đợt này
(tách frozen/moving trên cả 2 pass 208 + kiểm lại 3 JSON 207):

| Pass | FROZEN (ph đóng băng) | MOVING (ph đang chạy) |
|---|---|---|
| 208-normal | n=1.243 med 0,256 p90 0,463 max 0,619; **vượt bar 65** | n=890 med 0,074 p90 0,148 max 0,619; **vượt bar 3** |
| 208-hog | n=1.997 med 0,226 p90 0,452 max 1,489; **vượt bar 149** | n=537 med 0,078 p90 0,215 max 1,589; **vượt bar 18** |
| 207-normal (kiểm lại) | n=1.428 med 0,189 p90 0,430 max 0,630; vượt bar 62 | n=593 med 0,074 p90 0,163 max 0,663; vượt bar 4 |
| 207-normal-long (kiểm lại) | n=2.523 med 0,256 p90 0,430 max 0,619; vượt bar 83 | n=929 med 0,067 p90 0,163 max 1,000; vượt bar 6 |
| 207-hog (kiểm lại) | n=1.114 med 0,267 p90 0,496 max 3,485; vượt bar 96 | n=167 med 0,148 p90 0,704 max 3,904; vượt bar 27 |

- **Cơ chế (đã xác minh):** khi playhead đóng băng (hold — video
  chờ frame, ph đứng yên), C3-loop lặp lại đoạn 0,5 s nên peakHz
  chạy vòng trong đoạn trong khi ph đứng yên → drift dao động hình
  răng cưa, biên ≈ 0,5 s (đoạn) + 1 bin FFT (21,5 Hz / 270 ≈
  0,08 s) + jitter lấy mẫu ≈ 0,62 s. Đúng số đo: max frozen
  0,619–0,630 trên cả 3 pass normal (207-normal, 207-long,
  208-normal); các điểm vượt bar tập trung đúng ph biên keyframe
  (208-normal: 300,43 / 290,50 / 280,47; 207-long: 250,43 /
  220,40 — trùng (a5)-207: 290,4 / 280,6 / 260,4 / 250,4 / 220,4).
  Frozen chiếm ĐA SỐ mẫu sounding (normal 58%, hog 79%) vì hold
  xảy ra thường xuyên — thước drift gộp cũ (tính cả frozen) vì vậy
  luôn gần/vượt bar dù audio đúng.
- **Mẫu moving vượt bar: 3 (normal) / 18 (hog) — toàn bộ là spike
  1–2 mẫu tại điểm chuyển tiếp, không phải cụm:** mỗi spike đi kèm
  ph nhảy vọt giữa 2 mẫu kề (hog: Δph −0,43..−1,77 s — playhead
  "dịch chuyển tức thời" khi hold nhả / cửa sổ đổi, trong khi
  peakHz còn phản ánh audio trước nhảy 1 mẫu). Vd hog idx 1082–
  1085 (Δph −1,77 s, drift +1,489/+1,589), idx 707–708 (Δph
  −0,93 s, drift +0,911/+0,978); normal idx 228–229 (ngay sau
  đoạn frozen ở ph 300,43) và idx 1064 (ph 280,43). Không có cụm
  vượt bar nào kéo dài khi ph đang chạy đều.
- **Xử lý (quyết P3 đợt này): KHÔNG đổi hành vi phát.** Dừng loop
  khi đóng băng sẽ tái tạo im lặng (đúng lỗi C3-loop đã sửa đợt
  202); audio đang đúng — loop lặp đoạn là thiết kế. Xử lý ở phía
  ĐO, đã ship đợt này: (1) recorder gắn cờ `frozen` từng mẫu (§1,
  xác minh 0 lệch); (2) phân tích tách frozen/moving (analyze208.py)
  — **đề nghị parent (a5)-208: verdict drift-bar đọc trên mẫu
  MOVING, loại spike chuyển tiếp (±1 mẫu quanh Δph > 0,3 s giữa 2
  mẫu kề); mẫu frozen báo riêng làm chỉ số hold-loop, không tính
  vào bar.** Theo chuẩn đó, drift moving đợt này: normal med
  0,074 / p90 0,148 (đạt thoải mái), hog med 0,078 / p90 0,215.

## §7. partialFailReason — VẪN CHƯA XÁC ĐỊNH ĐƯỢC (không tái hiện)

- Recorder đã đọc `partialFailReason` từ snapshot vào từng mẫu
  (§1): cả 2 pass 208 đều **0 record có pfr** (pfr=null xuyên
  suốt) — **11 lần load cửa sổ (4 normal + 7 hog), toàn bộ
  partial thành công, 0 full decode, `partialFail` Δ=0 cả 2 pass.**
  Case partial fail của rebuild hog #1 đợt 207 (dẫn tới full
  decode 57,4 s) KHÔNG tái hiện được dưới hog kéo dài bật từ
  click — partial fail không phải hệ quả tất yếu của hog; có thể
  phụ thuộc thời điểm (hog bật giữa pass 207, đúng lúc decode)
  hoặc cửa sổ cụ thể. Lý do đợt 207 do đó VẪN CHƯA XÁC ĐỊNH.
- **Instrumentation đã sẵn sàng cho lần sau:** trường `pfr` đã
  có mặt 100% record; khi partial fail xảy ra, record đầu tiên có
  pfr sẽ ghi đúng lý do (`slice null: …` / `partial fail: …` /
  `partial ok nhưng durationSec …` — xem `reverseAudio.ts`
  `loadReversedWindow`) + `partialFail` Δ và thời điểm. Không cần
  thêm code — nợ chuyển thành "chờ lần partial fail tiếp theo",
  không phải nợ instrumentation nữa.
- Bằng chứng phụ (test 199 — chạy lại đợt này trong suite 130):
  snapshot `partialFailReason` chứa "demux…" khi partial fail
  trên fake decoder — đường đọc đã được kiểm chứng ở tầng unit.

## §8. F-208-P3-1 — Suite 128/128 đợt 207 đếm sai: thật ra 128/130, 2 test ✗

- Phát hiện khi chạy lại suite liên quan đợt này (15 file, kiểm
  exit code từng file): **2 file exit 1, mỗi file 1 test ✗, dù
  footer vẫn in "PASS"** — harness `ok()` chỉ đếm ✓ vào footer
  (`7 test PASS` = 7 ✓ trong 8 test), còn ✗ chỉ đặt exitCode=1.
  Đếm đúng trước khi sửa: **128 ✓ / 2 ✗ (130 test)**.
- (i) `reverseAudio.test.ts` — `reversedSampleOffset` ở biên:
  kỳ vọng 1, được 0 — float (4 − 3,999) × 1000 =
  0,9999999999994458 → floor 0 (xác định, không phải flaky).
- (ii) `reverseAudio193P3.test.ts` — "tới gần mép cửa sổ…":
  kỳ vọng `decodeCalls() == 2`, được 1 — CHẨN ĐOÁN BẰNG DEBUG
  (bản sao test trong /tmp, in snapshot): trigger R2 ĐÃ CHẠY
  (cửa sổ [55,85] → [29,59], `windowRebuilds` 0 → 1,
  `preloadR2Triggers` 0 → 1) nhưng rebuild trúng cache
  decode-once (đợt 197) nên `decodeAudioData` không gọi lại —
  khẳng định đếm decode đã lỗi thời từ đợt 197, không phải lỗi
  sản phẩm. (Lưu ý: `partialFailReason` trong snapshot debug là
  `"partial fail: demux audio lỗi: không tìm thấy moov"` — fake
  decoder không có moov nên lần load đầu đi đường full decode;
  đúng hành vi.)
- Cả 2 lỗi đều **có từ trước đợt 207** (file test + `reverseAudio.ts`
  sửa lần cuối 25–27/11, trước lượt chạy test của 207; P3-208
  không đổi code app trước khi chạy suite) và **xác định**
  (193 chạy lại 3/3 lần cùng 1 ✗) — nên số 128/128 của 207 là đếm
  theo footer, bỏ sót exit code. **Đã sửa cả 2 đợt này (§1) —
  suite sau sửa: 130/130, 15/15 file exit 0.** Đề nghị T10/các
  luồng sau: đếm suite bằng exit code + số ✗, không đếm footer.
- Hệ quả bundle: epsilon trong `reversedSampleOffset` không đổi
  bundle (hàm chỉ còn harness dùng — tree-shake); epsilon trong
  `reversedSampleOffsetFromSourceTime` (đường live) đổi bundle
  thành `index-vfLD4pS7.js`. Cả 2 pass headed chạy trên bundle cũ
  `index-CHaHF_Ou.js` — fix chỉ đổi offset ≤ 1 mẫu ở đúng biên
  (≤ 0,023 ms @44,1 kHz), không ảnh hưởng số đo decode/tải/drift
  (bar 500 ms); không cần chạy lại pass headed vì fix này.

## §9. Reboot giữa đợt + W1 + kiểm chứng độc lập

- **REBOOT 18:27:55Z (btime theo poller T4-208; journal entry đầu
  boot mới 18:28:14Z, boot_id `dca512b6-453d-4afb-9fa0-53e056e2bd01`,
  uptime 1 phút lúc 18:29:25Z).** Watcher N11b lần 1 (pid 262549)
  chết theo reboot trước khi chạy pass nào — KHÔNG MẤT DỮ LIỆU
  (chưa có pass nào chạy; file trong `~/workspace` còn nguyên,
  chỉ `/tmp` bị xóa). P3 KHÔNG tự gán số hiệu boot — T01-208 xác
  nhận (207 quyết boot hiện tại là #141; boot mới này là ứng viên
  tiếp theo). Cả 2 pass headed chạy trên boot mới.
- **W1 — 0 vi phạm:** kiểm CẢ HAI đường
  (`~/workspace/repo-1/W1-ACTIVE` và
  `hidden_files/round208-t4/W1-ACTIVE`) trước mọi việc nặng (tsc,
  suite test, vite build, 2 pass headed — probe tự thoát mã 3 nếu
  W1 có lúc mở đầu + poll 1 s/lần trong lúc ghi). Watcher bắt
  được cửa sổ yên 2 lần nhưng probe từ chối đúng luật vì W1 của
  T4 vừa mở: lần 1 lúc 18:49:30 (load1 1,16 / load5 1,86 — W1
  attempt2 mở 18:49:03Z), lần 2 lúc 18:55:57 (load1 0,94 / load5
  1,84 — W1 attempt2 vẫn mở; T4 attempt2 sau đó bị phán vi phạm
  class-B, retry attempt3; cửa yên mở lại theo poll #23
  18:55:44Z). Lần 3 chạy được 19:02:48Z (W1 đã đóng). Cả 2 pass:
  `abortedW1=false`, `wroteDuringW1=false`. `.done` ghi NGOÀI W1
  (W1 đóng lúc kiểm cuối). T4 `windows.md` đã đọc (W1a attempt1
  18:42:14–18:45:23Z trên boot mới — không hợp lệ, wedged 17/20;
  W1b/W1c chưa mở lúc P3 kiểm tra lần đầu; xem windows.md để đối
  chiếu — P3 không ghi thêm vào đó).
- **Schedule-ahead — GIỮ nợ tùy chọn:** tick drought 0 khoảng
  ≥ 300 ms ctxT cả 2 pass (normal max 70 ms wall; hog max 93 ms
  wall) — dưới ngưỡng đề xuất 300 ms; im lặng rebuild duy nhất
  đợt này (0,91 s) là do R2 trượt, không phải gap nối đoạn thuần
  (xem §4) — schedule-ahead không cứu được case đó (cần preload
  đủ, không phải trigger sớm hơn khi decode đã chạy).
- **MEMORY.md:** P3 KHÔNG sửa MEMORY.md (cấm). Không chạm file
  của luồng khác, GAP, aggregate, build-loop-log.md, §14.2.

## §10. Nợ + phát hiện ngoài phạm vi + file & bằng chứng

- **Nợ sang đợt 209 (P3):** (1) parent phán (a6) N11b theo §3 +
  (a3) chọn hướng sửa R2 theo §4 (R2' dùng max/median hay giữ
  nguyên + leo thang); (2) `partialFailReason` của case 207-hog-#1
  vẫn chưa xác định — chờ lần partial fail tiếp theo (recorder đã
  sẵn, §7); (3) drift-bar theo chuẩn moving (§6) — P4 áp dụng khi
  phán longA-208; (4) R2 dưới footage không cache được (file >
  trần cache 160 MB): rebuild dày hơn dưới fallback 20 s sẽ tốn
  decode đầy đủ lặp lại — chưa có dữ liệu (longA cache được).
- **Phát hiện ngoài phạm vi:** F-208-P3-1 (suite đếm sai, §8).
  Không push, không release/tag.
- **Batch P3 đợt 208 (stage, KHÔNG push): 4 entry / 4 đường dẫn /
  2 file mới** — `benchmarks/reverse208/audio-probe-208.mjs`
  (mới), `docs/PHASE9_ROUND208_P3_LIMITS.md` (mới),
  `apps/web/src/lib/reverseAudio.ts` (sửa — đã stage 6 lần trước),
  `apps/web/src/lib/reverseAudio193P3.test.ts` (sửa — đã stage 2
  lần trước).
  `reverseAudio.ts` + test 193 đều < trần 37.768 B
  (31.482 B / 18.845 B); LIMITS này 25.122 B (< 37.768 B ✓). Scratch (không stage):
  `hidden_files/round208-p3/` — `analyze208.py`,
  `audio-probe-208-longA-300s-gop300-720p-{normal,hog}.json`
  (2.403 / 2.783 records),
  `probe-208-longA-{normal,hog}.log`,
  `wait-load1-run-normal.sh`, `run-normal-after-w1.sh`,
  `run-hog.sh`, `watcher2.out`, `driver2.out`, `driver3.out`,
  `hog-launch.out`.
- Dữ liệu gốc đối chiếu: `hidden_files/round207-p3/` (probe + JSON
  + analyze207.py), LIMITS P3-207 §3–§10, aggregate 207 thật
  (md5 ff28ed36…), aggregate 206 thật (md5 843864a9), aggregate
  205 thật (md5 ba445baa), aggregate 204 thật (md5 9e93a3cc).
