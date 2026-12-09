# PHASE9_ROUND206_P3_LIMITS.md — P3 đợt 206: hold-branch restart ĐÃ SHIP + đo lại N11b + khảo sát adaptive preload

**Verdict: HOLD-BRANCH RESTART ĐÃ TRIỂN KHAI VÀ ĐO ĐƯỢC CẢI THIỆN RÕ — im lặng sau rebuild (đóng băng playhead) về ~0 trong cả 2 pass headed 206 (đối chiếu 3,03 s ở pass A-205); sim A/B trên tick thật 205-A: 3.960 ms → 1.084 ms (−73%). N11b: ĐẠT bar 5.000 ms trên điểm đo tốt nhất (4.804 ms @ load ~3,7) — nhưng số tải thường ~1 vẫn chưa đo được đợt này (cả 2 pass đều nhiễm tải; số tải ~1 gần nhất vẫn 2.798 ms đợt 203). Adaptive preload: KHẢO SÁT XONG, KHÔNG triển khai đợt này — đề xuất quy tắc R2 (2×decode trước + 1 s, sàn 5 s, trần 25 s) cho P3-207, bao phủ 6/7 lần rebuild đã đo. Schedule-ahead GIỮ nợ tùy chọn, ưu tiên thấp.**

Đợt 206 mở lượt cron 18:35:51 +07 28/11/2026 (= 11:35:51Z). Nhiệm vụ theo (r)-205 (3) + (a3)/(a6)-205: (1) đo lại N11b normal dưới tải thường; (2) khảo sát adaptive preload / hold-branch restart khi segActive=false + cơ chế cụm gap ở vùng trigger rebuild (ph ≈275,5); schedule-ahead giữ nợ tùy chọn. Nguồn quyết duy nhất: aggregate 205 THẬT (74.724 B, md5 ba445baa); aggregate 204 THẬT (53.362 B, md5 9e93a3cc) — xem F-206-P3-1 (§10) về trích dẫn sai md5 trong LIMITS P3-205 §11.

Boot đo: máy reboot lúc ~11:13Z 28/11 (boot_id fc4892ae-7ad1-45f0-9adc-b235e81b9e9b, uptime 24 phút lúc 11:37Z) — sau khi đợt 205 đóng 11:12Z. Đây có thể là boot #140; số boot thuộc T01/T56-206, P3 không tự gán.

## §1. Thiết kế đo — 2 pass headed + sim có mô hình trễ decode

- **Pass headed** (`benchmarks/reverse206/audio-probe-206.mjs`, bản sao probe 205): W1-guard kiểm CẢ HAI đường `hidden_files/round206-t4/W1-ACTIVE` và `~/workspace/repo-1/W1-ACTIVE` trước mỗi pass + poll 1 s/lần trong lúc ghi; port 4347/9371 + profile riêng; recorder `__vcutRec206`; 90 s wall/pass, video longA-300s-gop300-720p như 203–205. Pass 1 chạy trên bundle P3-206 (`index-DiPdwp_f.js`); pass 2 chạy trên bundle `index-Cd4Z9yff.js` (luồng khác rebuild dist giữa chừng — xem §9; bundle này vẫn chứa holdBranchRestart, đã kiểm bằng grep).
- **Sim** (`sim206.ts`, phương pháp sim203/205 + MỚI: mô hình trễ decode — xem §4): replay tick thật qua `ReverseAudioWiring` THẬT, render WAV, đo gap ≥2 ms. Chạy sim trên cả 3 pass 205 (A/B/C) + pass 1 đợt 206.
- **Quy tắc quyết ĐĂNG KÝ TRƯỚC:** chỉ triển khai sửa code nếu (i) nhỏ, an toàn (cùng lớp artifact đã chấp nhận), (ii) đo được cải thiện rõ trên số đo thật; nếu không thì giữ nguyên code, ghi nợ có căn cứ.

## §2. N11b — ĐẠT trên điểm đo tốt nhất, nhưng chưa có điểm tải ~1

| Pass | load mở → giữa → cuối | decode cửa sổ đầu (N11b) | bar 5.000 ms |
|---|---|---|---|
| 206-P1 normal (bundle DiPdwp_f) | 7,29 → 9,00 → 9,00 | **7.035 ms** | KHÔNG áp (tải 7–9) |
| 206-P2 normal2 (bundle Cd4Z9yff) | 3,70 → 6,97 → 6,97 | **4.804 ms** | **ĐẠT, margin 196 ms** |
| 205-A (đối chiếu) | 11,00 → 9,84 | 11.175 ms | KHÔNG áp |
| 204-A (đối chiếu) | 2,59 → 1,71 | 4.984 ms | ĐẠT, margin 16 ms |
| 203 longA (đối chiếu) | ~1,1 | 2.798 ms | ĐẠT (số tải ~1 gần nhất) |

- **Cả 2 pass 206 đều nhiễm tải:** P1 mở lúc load 1-min đã 7,29 (máy đang bận — các luồng đợt 206 khác chạy vite/headed); P2 mở lúc load 1,03 (đã canh nhịp thấp) nhưng load vọt lên 3,70 lúc app-ready và 6,97 giữa pass (luồng khác vào việc nặng + chính Chromium/decode của probe). Tải nền ~1 KHÔNG giữ được suốt 90 s ghi — pass 2 lần 1 còn chết vì dist đang rebuild (xem §9).
- **Phán:** N11b **ĐẠT** theo bar trên điểm đo tốt nhất đợt này (4.804 ms @ load ~3,7–5). Nhưng **điều kiện "tải thường ~1" của (a6)-205 CHƯA đạt được** — không claim "đo sạch tải ~1". Số tải ~1 gần nhất vẫn là 2.798 ms đợt 203 (@ ~1,1). Đường cong decode/load (§6.2 đợt 205) vẫn đứng: 4.804 ms @ load ~4 nằm đúng trên đường cong (3.331 ms @ 3,43; 4.548 ms @ 5,27; 4.984 ms @ 2,59 — nhiễu lớn, cùng load có thể chênh 3×).
- **Hệ quả cho (a6):** parent quyết xem (a6) đã đóng chưa (có điểm ĐẠT mới + số 203 đứng) hay vẫn nợ một điểm tải ~1 thật sự (cần một lượt máy rảnh hơn — khó trong giờ cao điểm của vòng lặp).

## §3. Hold-branch restart — ĐÃ SHIP + đo được cải thiện rõ

### 3.1 Code change (1 file, ~70 dòng + test)

`apps/web/src/lib/reverseAudioWiring.ts` — nhánh hold của `tickInner` trước đây `return` luôn khi không còn đoạn active; nay, khi không đoạn nào active mà playhead vẫn giữ, bắt ĐOẠN MỚI tại playhead đang giữ:

- Dùng `slot.lastGain` / `slot.segRate` lần phát gần nhất (không đoán gain) — chỉ slot đã phát 1 lần (`hasPlayedOnce`, set ở `tickEntry` playOk) mới được restart; slot chưa từng phát vẫn chờ tickEntry như cũ.
- Clamp về mép cửa sổ mới đúng luật tickEntry đợt 198/199 (cờ `windowJustRebuiltAtCtxSec` còn tươi ≤3 s, ngoài cửa sổ ≤1 s mới clamp; xa hơn thì để false).
- Thử tối đa 1 lần/giây ctxT mỗi slot (`lastHoldRestartAttemptCtxSec`) — tránh spam playFalse khi rebuild chưa xong / playhead ngoài cửa sổ. Rebuild đang chạy vẫn thử được (cửa sổ cũ còn phủ playhead thì phát luôn trong lúc decode nền — `playSegment` tự false khi ngoài cửa sổ).
- Counter mới `holdBranchRestart` (đếm lần restart thành công trong hold); thất bại đếm vào `playFalse` có sẵn. Cùng lớp artifact lặp đoạn như C3-loop (đợt 202): playhead đứng yên nên drift không tăng; đoạn restart được C3-loop lặp tiếp cho tới khi hết giữ, tickEntry re-sync như cũ.
- Không đổi: preload 5 s, cửa sổ 30 s, decode, C3-loop, schedule-ahead (vẫn nợ).

### 3.2 Bằng chứng 1 — unit test mới 4/4 PASS

`apps/web/src/lib/reverseAudio206P3.test.ts` (fake ctx như sim206):
1. Đoạn chết + playhead giữ → bắt đoạn mới (`holdBranchRestart` = 1 đúng 1 lần, `playOk` tăng, `isPlaying` true, C3-loop lặp tiếp ≥1).
2. Slot chưa từng phát → KHÔNG restart (không đoán gain=1).
3. Playhead ngoài cửa sổ + rebuild treo → `playFalse` tăng ≤1 trong 20 tick hold dồn 1,0 s ctxT (chặn 1/giây đứng). Lưu ý khi viết test: cache decode-once đợt 197 cứu rebuild ngay cả khi `decodeAudioData` bị chặn — phải dùng buffer 4 kênh 44,1 kHz (pcmBytes ≈213 MB > trần cache 160 MB) thì rebuild mới thật sự treo.
4. Counter `holdBranchRestart` có trong `debugSnapshot`.

Suite liên quan: test mới 4/4 + reverse cũ **119/119 PASS** (`reverseAudio.test` 7; P3 192: 12, 193: 15, 194: 7, 195: 3, 196: 5, 197: 6, 198: 14, 199: 11, 201: 10, 202: 7, 203: 12; `reversePlayback.test` 10/10). `npx tsc --noEmit` 0 lỗi; `npx vite build` PASS 29,20 s (bundle `index-DiPdwp_f.js`).

### 3.3 Bằng chứng 2 — sim A/B trên tick thật 205-A (cùng sim, chỉ đổi code)

| | code cũ (sim206, trễ đo thật) | code mới (sim206, cùng trễ) |
|---|---|---|
| kept silence (2 thứ tự tick) | **3.960,3 ms** (max 3.954,4 ms @270,4) | **1.084,0 ms** (max 1.078,1 ms @270,4) |
| `holdBranchRestart` / `playFalse` | 0 / 4 | 1 / 5 |

**−2.876 ms (−73%), cả 2 thứ tự tick đồng nhất.** Phần còn lại 1.078 ms ≈ thành phần chờ decode (headed 205-A đo 0,91 s ctxT — lệch ~170 ms do đặt tick ở giữa khoảng ghi). Trên tick 205-B: kept 6.360,4 ms (headed 7.067 s — phần còn lại ≈ thành phần chờ decode 6,34 s; freeze 0,73 s đã hết); trên tick 205-C: kept 95–126 ms, max 51,6 ms, `holdBranchRestart` = 0 (không im lặng nào để sửa, không thêm im lặng mới). Đối chứng: sim205 cũ + code mới trên tick 205-C cho đúng 446,3/415,8 ms như sim205 + code cũ — code mới KHÔNG làm đổi pass C (xem §5 về pha).

### 3.4 Bằng chứng 3 — headed 206: đóng băng sau rebuild về ~0 trong CẢ 2 pass

| | 206-P1 (load 7–9) | 206-P2 (load 3,7–7) | 205-A cũ (đối chiếu) |
|---|---|---|---|
| im lặng rebuild (RMS=0) | **3,942 s ctxT** (idx 1224..1432) | **2,969 s ctxT** (idx 1233..1383) | 3,921 s ctxT |
| decode rebuild (wall) | 11.917 ms | 9.230 ms | 6.726 ms |
| chết đoạn → rebuild xong | ctxT 35,193 → 39,442 (4,249 s) | ctxT ~37,34 → 40,440 (3,10 s) | 36,641 → 37,552 (0,911 s) + freeze 3,031 s |
| **đóng băng SAU rebuild** | **≈0** — `holdBranchRestart` 0→1 đúng record rebuild xong (idx 1433, rms 0→0,207 cùng khoảng mẫu) | **≈0** — hBR 0→1 ở record ngay sau rebuild xong (idx 1382, ctxT 40,452 vs rebuild 40,440) | **3,031 s** (rebuild xong idx 1241, tiếng lên lại idx ~1390) |
| thử hold-restart trong im lặng | 5 playFalse (throttle: 178 hold tick → ~3–4 lần thử, còn lại là tickEntry fail ở micro-step) | 3 playFalse trong im lặng | — (code cũ không thử) |

**Kết luận:** hold-restart xóa đúng thành phần nó thiết kế để sửa (đóng băng sau rebuild), trong cả 2 pass headed, trên 2 bundle khác nhau. Im lặng còn lại (P1 3,94 s; P2 2,97 s) toàn bộ là thành phần chờ decode — đó là việc của adaptive preload (§6), không phải hold-restart. Ước tính ngược (ghi rõ là ước tính, không phải số đo): không có hold-restart, P1 sẽ im lặng thêm ~3 s đóng băng như 205-A (playhead vẫn giữ sau idx 1433 — hold còn tiếp diễn, ph đứng 270,43 qua nhiều record sau).

## §4. Sim decode-delay model — mới, đã kiểm chứng + giới hạn

- **Mô hình:** fake `decodeAudioData` chờ theo đồng hồ sim (ctxT): trễ cửa sổ đầu = ctxT(first loaded) − ctxT(click); trễ rebuild = ctxT(rebuild done) − ctxT(trigger, ph < 275,6). Ghi đè bằng env `SIM206_FIRST_DELAY_CTX` / `SIM206_REBUILD_DELAY_CTX` (giây; =0 về hành vi sim205). Buffer decode giả khai 4 kênh để pcmBytes > trần cache 160 MB → mọi lần đổi cửa sổ đều qua `decodeAudioData` có trễ (headed dùng đường partial, KHÔNG cache — sim không có partial nên đường full + cache sẽ bỏ qua trễ nếu để mặc định).
- **Kiểm chứng mô hình:** trễ 0 tái hiện sim205-normal đúng từng ms (adv 42,3 ms / hold 57,6 ms); trễ đo thật tái hiện im lặng 205-A: sim 3.954,4 ms vs headed 3.921 s ctxT (lệch ~33 ms, trong sai số đặt tick ±~50 ms) — mô hình đủ tốt để làm A/B.
- **Giới hạn mô hình (ghi rõ):** trên tick 206-P1, sim cho kept 5.061,7 ms vs headed 3.942 s (lệch ~1,1 s) và `holdBranchRestart` = 0 (sim không tái hiện được restart ngay sau rebuild — pha throttle trong tái tạo tick: lần thử hold thất bại cuối rơi sát lúc đổi cửa sổ nên chặn 1/giây lùi restart ~0,8 s). Số headed (§3.4) là bằng chứng chính; sim chỉ dùng cho A/B trên cùng tick (205-A), không dùng thay số headed.

## §5. Khảo sát cụm gap ở vùng trigger rebuild (ph ≈275,5)

### 5.1 Drought — bằng chứng robust, đo trực tiếp từ recorder (không qua sim)

Khoảng dài nhất giữa 2 record kề (dCtx, dt_wall) trong mỗi pass — lần dài nhất (trừ khởi động) luôn ở/tiếp sau tick trigger rebuild:

| Pass | drought lớn nhất (trừ startup) | vị trí |
|---|---|---|
| 205-B starved2 | **1.004 ms ctxT / 2.198 ms wall**, Δtick=1 | idx 1136→1137, ph 275,63→275,47 (trigger) |
| 205-C moderate | **598 ms ctxT / 916 ms wall**, Δtick=1 | idx 980→981, ph 275,67→275,5 (trigger) |
| 205-A normal | **589 ms ctxT / 1.084 ms wall**, Δtick=2 | idx 1124→1125, ngay sau trigger (ph 275,57) |
| 206-P1 | **319 ms ctxT / 573 ms wall**, Δtick=2 | idx 1143→1144, ph 275,63→275,53 (trigger) |
| 206-P2 | **430 ms ctxT / 650 ms wall**, Δtick=1 | idx 2260→2261, ph 250,5→250,47 (trigger rebuild THỨ HAI, wStart+5 = 250,5); trigger đầu 308 ms @275,5 |

- Drought = main thread đói (recorder setInterval 10 ms cũng không chạy trong 0,9–2,2 s wall). Các khoảng >150 ms wall xảy ra 86–97 lần/pass khắp nơi (tải nền) — nhưng lần LỚN NHẤT mỗi pass luôn ở trigger. Tương quan với decode: B decode 18,6 s wall → drought 2.198 ms; C 4,2 s → 916 ms; A 6,7 s → 1.084 ms (tỉ lệ drought/decode ≈ 12–22%).
- Stall thứ hai: lúc rebuild xong (callback `.then` đảo PCM 30 s đồng bộ trên main thread): B 684 ms wall (idx 1415→1416), A-206 250 ms ctxT (idx 1432→1433), C 204 ms wall.
- **Cơ chế khả thi nhất (tương quan 5/5 pass + 2 điểm neo trigger/rebuild-done, chưa chứng minh nhân quả tuyệt đối):** tick trigger khởi động decode partial (WebCodecs AudioDecoder + đảo PCM) → decode tranh CPU với renderer trên VM 1,5 CPU → main thread đói 0,9–2,2 s wall → đoạn nào hết trong drought thì tick restart tới muộn → gap. Tất cả decode đều đường partial (partial=2, cached=0, full=0 cả 3 pass 205 + 2 pass 206).

### 5.2 Cỡ gap — NHẠY PHA, báo cáo dạng khoảng (không phải điểm)

Cùng tick thật, chỉ đổi đường decode trong sim (cache tức thì → full có trễ) thì cỡ gap ở trigger đổi hẳn:

| Pass | sim205 (cache, code cũ) | sim206 (trễ đo thật, code mới) |
|---|---|---|
| B starved2 @275,47 | 561,7 ms | 42,2 ms (+20,3 ms @273,47) |
| C moderate @275,5 | 364,2 ms | 43,6 ms |

Nguyên nhân: drought dài hơn chu kỳ đoạn 0,5 s ctxT nên CHẮC CHẮN có đoạn hết trong drought, nhưng gap = (tick restart − lúc đoạn hết) phụ thuộc pha chuỗi restart — lệch ~1 tick ở lúc đổi cửa sổ (sim205 playFalse=1 vs sim206 playFalse=0 ở C) làm lệch điểm hết đoạn ~300 ms. Đối chứng quyết định: sim205 cũ + code mới trên tick C cho đúng 446,3/415,8 ms như sim205 + code cũ — code mới không làm đổi gap này; khác biệt là do đường decode trong sim. **Báo cáo: gap trigger B 42–562 ms, C 44–364 ms (khoảng pha); drought (mục 5.1) mới là bằng chứng robust.** Schedule-ahead càng không sửa được phần này (tick tự nó tới muộn — xem §7).

## §6. Adaptive preload — khảo sát xong, KHÔNG triển khai đợt này

### 6.1 Bao phủ trên 7 lần rebuild đã đo (preload cần > decode wall)

| Rebuild | decode (s) | decode trước (s) | R1: 1,5×+1 s | R2: 2×+1 s | cố định 20 s | cố định 25 s |
|---|---|---|---|---|---|---|
| 203 | 3,12 | 2,80 | 5,20 ✓ | 6,60 ✓ | ✓ | ✓ |
| 204 | 9,40 | 4,98 | 8,48 ✗ | 10,97 ✓ | ✓ | ✓ |
| 205-A | 6,73 | 11,18 | 17,76 ✓ | 23,35 ✓ | ✓ | ✓ |
| 205-B | 18,62 | 3,33 | 6,00 ✗ | 7,66 ✗ | ✓ | ✓ |
| 205-C | 4,23 | 4,55 | 7,82 ✓ | 10,10 ✓ | ✓ | ✓ |
| 206-P1 | 11,92 | 7,04 | 11,55 ✗ | 15,07 ✓ | ✓ | ✓ |
| 206-P2 | 9,23 | 4,80 | 8,21 ✗ | 10,61 ✓ | ✓ | ✓ |
| **Tổng** | | | **3/7** | **6/7** | **7/7** | **7/7** |

- **R2 (2×decode trước + 1 s, sàn 5 s, trần 25 s): 6/7.** Chỉ trượt case 205-B — tải vọt giữa pass (load 3,43→10,55; decode trước 3,33 s không dự báo được decode sau 18,62 s). Mọi quy tắc phản ứng (dựa trên decode đã đo) đều trượt case này về nguyên tắc; chỉ preload cố định lớn hoặc decode nhanh hơn mới cứu được. Dự báo tải theo loadavg cũng yếu (cùng load ~10: decode 6,7 s và 18,6 s — chênh 3×).
- **Chi phí:** RAM ~0 (cửa sổ vẫn 30 s; 2 cửa sổ chỉ cùng tồn tại lúc đổi — như hiện tại). CPU: tổng decode không đổi, chỉ dời sớm hơn (decode bắt đầu khi playhead còn cách mép P giây thay vì 5 s); phí chỉ khi user pause/seek đi giữa chừng (decode đã chạy uổng — nền, không chặn phát). Trần 25 s < cửa sổ 30 s (còn 5 s sau khi vào cửa sổ mới trước khi trigger — decode dài nhất đã đo 18,6 s vẫn lọt).
- **Lợi ích nếu triển khai R2 (cộng với hold-restart đã ship):** im lặng rebuild sẽ còn ~0 ở 6/7 case (203, 204, 205-A, 205-C, 206-P1, 206-P2 đều đủ preload); chỉ 205-B còn ~6,3 s chờ decode (cần decode nhanh hơn hoặc preload cố định 25 s).
- **Quyết:** KHÔNG triển khai đợt này. Lý do: (i) cần 1 pass hog xác minh riêng (đo lại dưới tải vọt kiểu 205-B — R2 có cứu được không, preload lớn có gây decode chồng chéo không); (ii) tách attribution: hold-restart đã đo xong đợt này, preload cần số đo riêng của nó. **Đề xuất P3-207: triển khai R2 + pass hog xác minh** (kèm phương án dự phòng cố định 20 s nếu R2 trượt dưới tải vọt).

## §7. Schedule-ahead — GIỮ nợ tùy chọn, ưu tiên thấp (không đổi)

Không có số đo mới làm đổi quyết (a3)-205: im lặng rebuild vẫn lớn gấp ~10× gap nối đoạn (206: rebuild 3,94 + 2,97 = 6,91 s ctxT vs gap nối đoạn sim ≤0,13 s ngoài rebuild); hold-restart + adaptive preload là hướng sửa đúng cho cả 2 thành phần (chờ decode + đóng băng). Schedule-ahead chỉ chạm tối đa ~12% im lặng (tính 205 §7.1) và 0% cơ chế chính (tick đói — §5.2). Chỉ xem lại khi im lặng nối đoạn thuần (không dính rebuild) trở thành phần lớn im lặng đo được.

## §8. Nợ còn lại

1. **Adaptive preload R2** → P3-207 triển khai + pass hog xác minh (xem §6.1). Tàn dư: case tải vọt kiểu 205-B (chỉ cố định 25 s hoặc decode nhanh hơn mới cứu).
2. **N11b tải ~1** → parent quyết (a6) có đóng không (§2): điểm ĐẠT mới 4.804 ms @ load ~3,7 + số 203 2.798 ms @ ~1,1; chưa có điểm tải ~1 mới đợt này.
3. **Đuôi pass 206-P2 (dữ liệu cắt cụt, không phán):** im lặng 0,95 s ctxT ở mép cửa sổ thứ hai (idx 2384..2408, ph 245,37→244,03, playFalse 9→33) — rebuild thứ hai kích hoạt ở ph < 250,5 nhưng chưa xong khi hết 90 s ghi (windowRebuilds vẫn 1, lastWindowDecodeMs vẫn 9.230). Đây là im lặng chờ decode của rebuild thứ hai, chưa đo trọn — P3-207 đo nốt bằng pass dài hơn hoặc hog pass (xem §6.1).
4. Thước drift cấp waveform thay peakHz (nợ §7.2 đợt 203, chưa làm) — drift max 0,604–0,704 s cả 2 pass 206 vẫn là artifact hold-loop như các đợt trước (med 0,133–0,189 / p90 0,381–0,470 dưới bar 0,5 s).
5. Giả thuyết beat crossfade (201 §6) vẫn chưa chứng minh — không ảnh hưởng verdict.

## §9. Kiểm chứng độc lập + test + W1

- `npx tsc --noEmit` (apps/web): **0 lỗi**.
- `npx vite build`: **PASS 29,20 s** (bundle `index-DiPdwp_f.js`); P1/P2 luồng khác rebuild dist lúc 12:04Z → bundle mới `index-Cd4Z9yff.js` (đã kiểm chứa holdBranchRestart; P2 chạy đúng bundle này; wiring trong cây nguồn không đổi sau build của P3).
- Test: mới 4/4 + cũ 119/119 (xem §3.2) — tổng **123/123 PASS**.
- Sim: A/B 205-A (§3.3) + kiểm chứng mô hình (§4) + 2 pass 205-B/C + 1 pass 206-P1 (§4 giới hạn).
- Headed: 2 pass normal 90 s (P1 2.153 records / P2 2.409 records), cả 2 exit 0, `abortedW1=false`, `wroteDuringW1=false`.
- **W1 — 0 vi phạm:** kiểm CẢ HAI đường trước mọi việc nặng (tsc, vite build, test suite, 2 pass headed, 4 lần sim) — cả hai đều vắng mọi lần; probe guard `hasW1()` trong cả 2 pass: `abortedW1=false`, `wroteDuringW1=false`. `.done` ghi NGOÀI W1. `windows.md` của T4-206 chưa xuất hiện lúc P3 kiểm tra (chỉ có tới round205-t4) — không có cửa sổ W1 nào để đối chiếu; nếu T4-206 công bố windows.md sau, T10 đối chiếu lại.
- **Pass 2 lần 1 CHẾT sau ~7 s (12:04Z) do race dist rebuild:** probe phục vụ `dist/index.html` đúng lúc luồng khác rebuild dist (file biến mất giữa chừng) → `ENOENT` unhandled → exit 1, chưa ghi JSON. Chạy lại sạch ngay sau đó trên bundle mới (exit 0). Cùng tiền lệ P3-205 pass C (§10 đợt 205) — probe phục vụ dist live nên dễ vỡ khi luồng khác rebuild dist giữa pass; đợt sau nên snapshot dist hoặc chạy lại khi gặp ENOENT (không phải lỗi đo).
- **Drift:** P1 med 0,189 / p90 0,470 / max 0,704; P2 med 0,133 / p90 0,381 / max 0,604 (bar 0,5 s — max là artifact hold-loop như mọi đợt, N11a thuộc P4/parent). `restartExact` P2 Δ=38 (P1: 9; 205: 0–2) — tỉ lệ restart-exact cao hơn khi tick đều hơn (tải thấp giữa pass 2); tổng restart 129 (P2: 91+38) tương đương P1 (129+9) — ghi lại, không phải hồi quy.

## §10. Sự cố ghi nhận trong lúc làm

- **F-206-P3-1 (sai trích dẫn trong LIMITS P3-205 §11):** P3-205 §11 ghi "aggregate 204 §14.2 thật (md5 140c0a53…)" — SAI. md5 140c0a53 là bản GIẢ (57.310 B, đã cách ly tại `hidden_files/round204-fabricated-0904Z/`). Aggregate 204 THẬT: 53.362 B, md5 **9e93a3cc**, §14.2 SẠCH (lần sạch thứ mười). P3-206 không trích bản giả ở bất cứ đâu; T01-206 sửa trích dẫn trong GAP theo (r)-205 (5).
- **MEMORY.md mất 3 mục Đợt 202/203/204 lúc ~11:50Z 28/11 (trong lúc P3-206 đang làm):** file watcher báo thay đổi; kiểm trên đĩa lúc 11:50Z — chỉ còn mục Đợt 205, 3 mục 202/203/204 đã mất (mtime 11:50). P3 KHÔNG sửa MEMORY.md (cấm) và không khôi phục (việc của parent/main agent). Nội dung 3 mục còn nguyên trong nhật ký ngày `~/memory/2026-11-28.md` + aggregate các đợt + bản sao trong transcript — parent khôi phục được. Cùng mẫu với vụ xóa 09:54:09Z đợt 205 (parent đã khôi phục 202/203). Ghi nhận để parent xử lý; không ảnh hưởng số đo đợt 206.
- **Dist rebuild giữa pass** (xem §9) — 1 lần, chạy lại sạch.

## §11. File & bằng chứng

- LIMITS này: `docs/PHASE9_ROUND206_P3_LIMITS.md`
- Code đổi: `apps/web/src/lib/reverseAudioWiring.ts` (hold-branch restart + counter `holdBranchRestart` + 2 field slot + `hasPlayedOnce` ở `tickEntry` playOk)
- Test mới: `apps/web/src/lib/reverseAudio206P3.test.ts` (4 test, chạy `node --experimental-strip-types`)
- Probe headed 206 (mới): `benchmarks/reverse206/audio-probe-206.mjs` (bản sao probe 205 + port 4347/9371 + recorder `__vcutRec206`)
- Scratch (không stage): `hidden_files/round206-p3/` — `sim206.ts` (+ `sim206-{normal-zerodelay,normal,starved2,moderate,moderate-zerodelay,normal206}-summary.json` + WAV/sources), `analyze206.py`, `audio-probe-206-longA-300s-gop300-720p-{normal,normal2}.json` (2.153 / 2.409 records), `probe-206-longA-{normal,normal2}.log`; `hidden_files/round205-p3/sim205-moderate-newcode-summary.json` (đối chứng §5.2 — sim205 cũ + code mới).
- Dữ liệu gốc đối chiếu: `hidden_files/round205-p3/` (sim205 + probe 205 + analyze205), LIMITS P3-205 §3–§9, aggregate 205 thật (md5 ba445baa), aggregate 204 thật (md5 9e93a3cc).
- Boot đo: boot_id fc4892ae-7ad1-45f0-9adc-b235e81b9e9b, btime ~11:13Z 28/11/2026 (số boot #140 chờ T01/T56-206 xác nhận).
