# PHASE 9 — ĐỢT 259 — P1 (Editing Core) — LIMITS

**Luồng:** P1-259 — A/B/C MAE + sửa gốc tracked=1 (nợ 258 → 259).
**Mở đợt:** 14:35:51Z 08/12/2026 (21:35:51 +07). **Hạn cứng:** 17:35:51Z. **Đóng P1:** ~15:59Z + bổ sung xác minh #45 tới ~16:01Z (trước hạn nộp sớm ~16:35:51Z).
**Boot:** #225 (btime 1796740064 = 14:27:44Z) lúc mở đợt; **reboot #45** (#225→#226, 15:52:22Z) giữa đợt — sau 5 run probe + sau copy dist cuối, xem §7.
**Neo parent-258:** agg `docs/PHASE9_ROUND258_LIMITS.md` 85.174 B / `3bc31f43`, ĐỢT SẠCH #39, (q) parent-258 = 51; r258 = 14/31/31/30; 204–258 = 692/3.044/2.859/2.815.
**KHÔNG PUSH.** Chỉ stage. Bundle cuối = frame-2 + sửa tracked=1 (md5 MỚI — xem §1).

## §1 — Kết quả (tóm tắt)

| Hạng mục | Kết quả |
|---|---|
| Sửa gốc tracked=1 (nhiệm vụ 2) | **LÀM — dung sai bước lùi ±1–2 frame** (`stabilizeShouldReseed`, test 259 12/12). **0 reseed trong lượt phát được chọn ở cả 5 run** (258: reseed ở cả 3 run); **0 hàng INVALID ở cả 5 run** (25/25 rows valid mỗi run); shaky1080/bal valid cả 5 run (tracked 5–8 — 258 run B INVALID cả 3 attempt). Xem §3.1. |
| Ổn định currentTime-settling/raw-wait (nhiệm vụ 1) | **LÀM — raw-wait theo độ ổn định (settle).** **0 lần cạn ngân sách 25 s trong 80 snapshot played** (258: run C hầu hết snapshot cạn); settle exact 4 / stable 76 / budget 0; overshoot trung bình 0,146–0,275 s. PLAY_TO poll 100 ms (thay 500 ms). Thời gian mỗi run 5m13s–7m09s (258: 12–14 phút). Xem §3.4. |
| A/B/C MAE stab10 gộp 2 lần lặp | **A time-33 = 19,02 (sd 3,13, n=6); B frame-2 = 19,74 (sd 2,84, n=6); C off = 20,22 (sd 4,01, n=3) — KHÔNG arm nào ≤ 15.** Đích MAE ≤ 15 KHÔNG ĐẠT ở cả 3 arm. |
| H1 (nhiệm vụ 1) | **VẪN MỞ — KHÔNG kết luận được.** Chênh lệch arm (B−A +0,72; C−A +1,20) NHỎ HƠN dao động lặp-lại trong cùng arm (A Δrep 2,86; B Δrep 1,56) và nhỏ hơn sd trong-arm (~3); thứ tự arm đảo ngược lần nữa so với 258 (258: C tốt nhất; 259: A tốt nhất). Xem §6. |
| FPS sạch (nhiệm vụ 3) | **KHÔNG ĐO ĐƯỢC — 0/5 run sạch.** Cả 5 run off paints/s đều < 18 (8,63–11,98) → SẬP theo quy tắc, loại khỏi tỉ lệ sạch. Máy tải nặng suốt đợt (loadavg trước FPS tới 7,67). Cần đo lại khi máy yên. Xem §4. |
| `none` làm noise-control | **BÁC BỎ — `none` KHÔNG còn là cổng ổn định.** Giá trị `none` là hàm bậc thang của khung được lấy mẫu (rep1: A/C rawCt=2,067 → 14,75 byte-identical; B rawCt=2,1 → 2,26; spread 12,49). Cổng ổn định đúng là các slot xác định (spread 0,00 tất cả). Xem §3.3. |
| Seek-compare | **TÁI HIỆN CHÍNH XÁC ở cả 5 run: 5,7087 / 5,9985 / 6,2161** (byte-identical giữa các arm và các lần lặp). |
| Quyết cuối | **GIỮ REVERT frame-2 (MODE="frame") + GIỮ SỬA tracked=1.** Không có bằng chứng mới đảo ngược quyết định đợt 256; sửa tracked=1 có hiệu lực đo được (0 reseed/0 INVALID). Bundle cuối `index-DJQzwyP8.js` 1.812.403 B, md5 `2fbf16769a70091d0abe4c77212cfc2f` — KHÁC `5f134995` của 256–258 (đúng kỳ vọng: có sửa code sản phẩm); build xác định (B rep1/rep2/final cùng md5). |
| Kiểm chứng cuối | **tsc exit 0** (3 lần: sau sửa, sau final build, sau reboot #45); **unit tests 157/157** khi xanh (138 ok + 19 PASS; suite FAIL=0 một lần — test 246 timing-flaky FAIL trong-suite 2/3 lần, qua 10/10 khi chạy riêng cả 2 lần); **click-test 8/8 PASS** trên source cuối frame (15:53:39–15:54:10Z, sau reboot #45). H9 0 lỗi trang. |
| Vi phạm gate | **0 lần.** DECODE-259 chặn mở đầu (~31 phút, P1 chờ 32 phút); 0 FLAG-HIEN trong log các run; kiểm gate trước MỌI lần ghi dist (flip/build/copy). Xem §7. |

**Bundle từng arm (staging build, `npm run build -- --outDir /tmp/dist259-runX`):**

| Run | MODE | Bundle | Kích thước | md5 |
|---|---|---|---|---|
| A rep1+rep2 | time-33 | `index-s0LG67dr.js` | 1.812.680 B (vite: 1.812,68 kB) | `36e8513466e2fae1039114017e22a1fb` |
| B rep1+rep2 | frame-2 | `index-DJQzwyP8.js` | 1.812.403 B (vite: 1.812,40 kB) | `2fbf16769a70091d0abe4c77212cfc2f` |
| C rep1 | off | `index-O7daPllU.js` | 1.812,22 kB (vite — staging đã mất sau wipe /tmp, không còn số byte chính xác) | `0c9659c1277c1c5898f49308ba7ac694` |
| **Cuối** | **frame-2** | `index-DJQzwyP8.js` | 1.812.403 B | `2fbf16769a70091d0abe4c77212cfc2f` (build xác định: B rep1 = B rep2 = final) |

**MAE stab10 gộp (6 giá trị t A/B, 3 giá trị C; xem §5 đầy đủ):** A 19,02 (rep1 17,59 / rep2 20,45); B 19,74 (rep1 20,52 / rep2 18,96); C 20,22 (rep1 duy nhất).
**FPS sạch:** 0/5 run sạch (off < 18 paints/s) — không kết luận được tỉ lệ. **Seek-compare:** 5,7087/5,9985/6,2161 (cả 5 run giống hệt).

## §2 — Code đổi

**Đổi code sản phẩm: 2 file sửa + 1 file test mới** (lần đầu kể từ 256 P1 đổi code sản phẩm ngoài dòng MODE — vì nhiệm vụ đợt này LÀ sửa gốc tracked=1). Mọi sửa kit đo nằm ở `hidden_files/round259-p1/` (không stage).

### 2.1 Sửa gốc tracked=1 — `apps/web/src/lib/stabilizePreview.ts` + `apps/web/src/preview.tsx` (nhiệm vụ 2)

- **Helper thuần mới `stabilizeShouldReseed(hasPrevLuma, prevFrameIdx, effFrameIdx, maxForwardGap=60, maxBackstep=2)`** trong `stabilizePreview.ts` + hằng `STABILIZE_RESEED_MAX_BACKSTEP_FRAMES = 2`. Quy tắc: chưa có luma trước → reseed; bước lùi 0..2 frame → KHÔNG reseed (jitter sau pause); lùi > 2 → reseed (seek lùi thật); tiến > 60 frame → reseed (seek xa); còn lại → không reseed.
- **`preview.tsx` — nhánh giữ (jitter-hold) mới trước nhánh reseed:** tick giật lùi 0..2 frame (có cache) trả sớm `{...stabilizeCache.result, labeledFrameIdx: effFrameIdx, estimateSkipped: true}` — dùng lại correction cũ như tick bỏ qua, **không push, không đổi watermark** (prevLuma/prevFrameIdx giữ nguyên), không log thêm entry quỹ đạo. Nhánh reseed cũ thay bằng `stabilizePrevLuma === null || stabilizeShouldReseed(true, ...)` — giữ `=== null` ở điều kiện để TypeScript thu hẹp kiểu cho nhánh else (gọi helper trực tiếp làm mất narrowing → tsc lỗi `Uint8Array | null` ở `estimateTranslation`, đã sửa bằng cách này — xem §7).
- **`push()` trong `StabilizeTrajectory` KHÔNG đổi** — vẫn trả false khi `frameIdx <= last` (lưới an toàn cuối; với sửa trên, push không bao giờ nhận frame lùi từ đường này nữa). Không đổi `seed()`/`reset()`/correction.
- **Test mới `apps/web/src/lib/stabilizePreview259P1.test.ts` (12 check, PASS 12/12):** cờ mặc định = 2; chưa có luma → reseed; lùi 1 frame (97←98, ca 258) → không reseed; lùi 2 frame (67←69, 43←45, ca 258) → không reseed; trùng frame → không reseed; lùi 3 → reseed; lùi sâu → reseed; tiến 1/60 → không reseed; tiến 61 → reseed; lùi 1 hai lần liên tiếp (67←68 ×2, ca 258) → không reseed; đầu vào NaN/prev âm → reseed; maxBackstep=0 khôi phục hành vi cũ.

### 2.2 Ổn định currentTime-settling/raw-wait — `probe-259-p1-parity.mjs` (nhiệm vụ 1)

- **Raw-wait theo độ ổn định (settle):** dừng khi (i) `|ct−target|<0,05` (`exact`), hoặc (ii) ct ỔN ĐỊNH: `paused && !seeking && 3 lần đọc liên tiếp chênh nhau ≤0,02` (`stable` — snapshot lấy đúng khung ct đã dừng; compare dùng rawCt nên MAE vẫn đúng khung). Ngân sách tổng vẫn 25 s (`budget` — ghi rõ, không giấu). Ghi `settle` vào từng attempt + manifest; log khi settle-stable kèm độ lệch so với target.
- **PLAY_TO poll 100 ms (thay 500 ms):** cắt overshoot sau pause (258: 0,1–0,8 s ≈ 1 chu kỳ poll + độ trễ toggle) còn ~0,1–0,3 s (overshoot trung bình đo được 0,146–0,275 s).
- **Lý do gốc (chẩn đoán 258 §3.3 nay xác nhận):** sau pause, video overshoot qua targetT rồi DỪNG HẲN ở đó — currentTime không bao giờ quay về target nên vòng cũ chờ đủ 25 s. Settle là sửa đúng chỗ, không phải tăng ngân sách.

### 2.3 Sửa kit khác

- **Kit round259-p1:** copy từ round258-p1, đổi `258→259` toàn cục trong script (đã kiểm: 0 lần `258` còn sót trong script, trừ tham chiếu lịch sử trong comment); `wait-decode259b.sh` timeout 14:30Z → 17:35Z (hạn cứng đợt); `run-tests259.sh` chạy test 245–256 + 259 (257/258 không có file test stabilize — không thêm).
- **`means-259-p1.py` (viết mới từ means-258):** gộp 2 lần lặp A/B (6 giá trị t/arm) + sd + khoảng; in mean từng lần lặp + độ lệch rep; thống kê settle (exact/stable/budget) + overshoot trung bình từ attempt được chọn; FPS theo từng lần lặp; **noise-control: `none` không còn là cổng** (chỉ ghi nhận + chú thích — xem §3.3), các slot xác định giữ cổng spread ≤ 0,5 (thực tế = 0,00).
- **`run259.sh`:** giữ nguyên kỷ luật gate của `run258.sh` (kiểm gate trước flip, sau verify, sau build — TRƯỚC khi copy dist; staging build ngoài repo-1; không `rm -rf dist`; xóa `chrome-userdata` sau mỗi run). Đổi tên thư mục run cũ thành `headed-parity-runX-retryN` khi lặp lại (rep1 giữ lại làm bằng chứng); xoay log run (`run-X.log` → `run-X-rep1.log` trước rep2) để means đọc FPS đúng từng lần lặp.
- **Click-test lần đầu lỗi `không thấy vite` (15:53:20Z):** script tính `ROOT` từ vị trí file (`../../..` = `~/workspace`, không phải repo-1) nên không thấy `node_modules/.bin/vite`. Không phải lỗi code — chạy lại với `P1_REPO=/home/hatch/workspace/repo-1` thì chạy ngay (8/8). Ghi lại để đợt sau truyền env ngay từ đầu.

### 2.4 Không đổi

- Không sửa `stabilizePreview.ts` ngoài helper + hằng reseed; không sửa `preview.tsx` ngoài import + nhánh giữ + điều kiện reseed; không sửa hook, render pipeline, hay bất kỳ code sản phẩm nào khác. Không sửa aggregate §14.2, MEMORY.md, HEARTBEAT.md. Không push. MODE đầu/cuối đợt đều `frame` (đã flip qua time/off trong các run rồi flip về).

## §3 — Chẩn đoán

### 3.1 tracked=1 — SỬA GỐC CÓ HIỆU LỰC (nhiệm vụ 2)

Bằng chứng đo (5/5 run, 23 snaps/run, 16 played/run):

- **trajReseeds trong lượt phát được chọn = 0 ở TẤT CẢ 80 snapshot played** (16×5); tổng reseed = 0, max/snap = 0. Đợt 258: reseed ở cả 3 run (B stab10@3, C stab6, C bal@2, ...).
- **0 hàng INVALID ở cả 5 run** (25/25 rows valid mỗi run). Đợt 258: shaky1080/bal run B INVALID (3 attempt đều dính).
- **shaky1080/bal valid cả 5 run:** tracked 7/6/8/6/5 (A1/A2/B1/B2/C1) — ca xấu nhất của 258 nay qua ngay attempt 1 ở 4/5 run (B rep1 cần 2 attempt, xem dưới).
- Validity-gate retry vẫn hoạt động khi cần: A rep1 stab10-t2 attempt 1 tracked=1 → attempt 2 tracked=24; B rep1 stab10-t2 và stab21-t2 attempt 1 tracked=1 → attempt 2 qua (18/17); B rep1 shaky1080/bal attempt 1 tracked=3 → attempt 2 tracked=8; A rep2 stab15-t2 cần tới 3 attempt ([1,1,24] — bước −3 đánh 2 lần). Tổng cộng chỉ **6/80 snapshot played cần >1 attempt** (A1 1, A2 1, B1 3, B2 0, C1 1) — retry còn là lưới an toàn, không còn là đường cứu chính.
- **Cơ chế được giữ:** dung sai chỉ áp cho bước lùi 0..2 frame; lùi sâu/seek xa vẫn reseed như cũ; không đổi toán học correction/smoothing/zoom.

### 3.2 Tồn dư: bước lùi −3 frame HỆ THỐNG ở ~2,0–2,2 s (chưa sửa — nợ §8)

- **13 bản ghi drop gap −3 trong trajDiag mọi attempt** (~7 sự kiện riêng biệt sau khi trừ trùng lặp do cửa sổ 40 entry chồng nhau giữa các attempt): luôn ở frame **64←67 hoặc 60←63** — tức ~2,0–2,2 s sau khi bắt đầu phát, ở MỌI arm và MỌI lần lặp (A1 stab10-t2; A2 stab15-t2 ×2 khung; B1 stab10-t2/stab21-t2/stab21-t3; C1 stab21-t2; B2: 0).
- Tất cả đều ở snapshot t2 (targetT=2,0) hoặc lượt phát đi qua khung 60–67 — **hệ thống, không phải jitter ngẫu nhiên**: có thể là nhãn rVFC/ct-fresh lệch nhau 3 frame khi pipeline media chuyển trạng thái ~2 s sau play, hoặc currentTime snap ở biên GOP/keyframe. Cần chẩn đoán riêng (đọc label source tại thời điểm nhảy: rVFC vs ct-fresh).
- **Dung sai ±2 KHÔNG bao được −3** nên mỗi sự kiện vẫn reseed 1 lần — nhưng validity-gate retry cứu được mọi ca (0 INVALID). Đề xuất đợt sau: xác nhận −3 có phải jitter (cùng khung, lặp lại, không phải seek) thì **cân nhắc nới dung sai lên ±3** — KHÔNG đổi trong đợt này (đổi giữa A/B sẽ làm mất hiệu lực so sánh).

### 3.3 `none` KHÔNG còn là noise-control (phát hiện phương pháp — quan trọng cho H1)

- **Bằng chứng rep1:** A none = 14,7502 (rawCt=2,067, mean 122,77); C none = 14,7502 (rawCt=2,067, mean 122,77 — byte-identical với A); B none = **2,2566** (rawCt=2,1, mean 123,11). Ba run cùng cơ chế không-phụ-thuộc-arm, chỉ khác khung được lấy mẫu (frame 62 vs 63) mà MAE đổi 12,49.
- **Giải thích:** MAE `none` so preview (không enhance — vẽ đúng khung video thô) với render GT tại rawCt. Khi khung hiển thị lệch 1 frame so với khung GT (preview pipeline delay), footage rung nhanh cho MAE ~15; khi trùng khớp, MAE ~2,3 (như static). Giá trị `none` là **hàm bậc thang của khung lấy mẫu**, không phải thước đo ổn định pipeline.
- **Hệ quả:** kết luận "noise-control lệch 3,44 > 0,5" ở 258 (§6.2) là **sai phương pháp** — lệch đó cũng là artifact lấy mẫu, không phải nhiễu pipeline. Cổng ổn định đúng: các slot xác định (static/noisy/deint/comb/seek-compare) — spread **0,00 ở tất cả các lần lặp** đợt này (xem §5). `means-259` đã bỏ cờ >0,5 cho `none` (chỉ ghi nhận + chú thích).

### 3.4 Raw-wait settle — HIỆU LỰC RÕ RỆT

- **0/80 snapshot played cạn ngân sách 25 s** (settle budget=0 ở cả 5 run); settle exact 4 / stable 76. Đợt 258: run C hầu hết snapshot cạn 25 s.
- **Overshoot trung bình |rawCt−targetT|:** A1 0,165 / A2 0,158 / B1 0,275 / B2 0,161 / C1 0,146 s. rawCt==targetT chỉ 4/80 — settle-stable là trạng thái bình thường, exact là hiếm (chấp nhận được: compare dùng rawCt).
- **Thời gian run:** 5m13s–7m09s/run (A1 5m31s, B1 ~7m09s, C1 ~5m35s, A2 ~5m59s, B2 ~5m13s) so với 12–14 phút/run ở 258 — tiết kiệm ~7 phút/run nhờ không chờ 25 s × ~16 snapshot.
- **B rep1 overshoot cao nhất (0,275 s):** rawCt t1/t3 lệch tới 0,767/0,367 s (bal-t1 rawCt=1,767 vs target 1,0; shaky1080/bal rawCt=3,067 vs target 2,0) — overshoot vẫn còn và vẫn biến động theo tải máy; settle chỉ chặn chờ vô ích, chưa chặn overshoot. Nợ §8: cắt overshoot ở nguồn (pause sớm hơn theo vận tốc playhead) nếu muốn lấy mẫu đúng khung hơn nữa.

### 3.5 FPS sập do tải máy — KHÔNG phải do code stabilize

- Off paints/s cả 5 run: 9,17 / 10,19 / 8,63 / 9,76 / 11,98 — đều dưới ngưỡng sạch 18, thấp hơn hẳn 258 (11,25–28,13). Loadavg lúc mở run 1,56–6,13; trước mục FPS tới 7,67 (A rep2). Cả đợt 259 có 13+ luồng chạy song song + 1 reboot; máy không có cửa sổ yên nào đủ dài cho FPS sạch.
- **Skip gate gần như không kích hoạt ở mục FPS** (skippedDelta: A1 0, A2 0, B1 0, B2 2, C 0 — so với B 26 ở 258): phù hợp giả thuyết "skip tăng theo mật độ paint" — paints sập (8–12/s) thì không đủ dày để gate kích hoạt. SkipDelta gộp snapshot played (manifest skipSummary): A1 22, A2 27, B1 6, B2 21, C 5 — skip vẫn chạy trong lượt phát/seek dẫn tới snapshot, chỉ không chạy trong cửa sổ FPS 4 s.
- Est_err estimator vẫn chính xác: exp-traj A rep1 bal-t1/t2/t3 mean 0,781/0,69/1,125 px; shaky1080/bal 0,951 px; rvfcCb 295–336 — bác bỏ giả thuyết estimator sai là nguyên nhân MAE ~19 (MAE đến từ nơi khác: trạng thái trajectory + khung lấy mẫu, xem §6).

## §4 — FPS

| Run | Arm | off (paints/s) | stab10 (paints/s) | bal (paints/s) | stab/off | bal/off | Trạng thái |
|---|---|---|---|---|---|---|---|
| A rep1 | time-33 | 9,17 | 4,74 | 1,67 | 0,52× | 0,18× | **SẬP** (off < 18) — loại |
| A rep2 | time-33 | 10,19 | 6,41 | 8,28 | 0,63× | 0,81× | **SẬP** — loại |
| B rep1 | frame-2 | 8,63 | 5,97 | 1,25 | 0,69× | 0,14× | **SẬP** — loại |
| B rep2 | frame-2 | 9,76 | 7,92 | 4,99 | 0,81× | 0,51× | **SẬP** — loại |
| C rep1 | off | 11,98 | 15,00 | 10,19 | 1,25× | 0,85× | **SẬP** — loại |

- **Đích FPS sạch ≥ 1,00×: KHÔNG ĐO ĐƯỢC.** 0/5 run sạch → không có tỉ lệ sạch nào để báo cáo. (Tỉ lệ stab/off thô 0,52–1,25× chỉ ghi nhận, KHÔNG dùng làm kết luận vì baseline đã sập.)
- So với 258 (2/3 run sạch 0,77×/0,91×): đợt này tệ hơn về điều kiện đo, không phải về code — cùng code stabilize, paints off sụt từ 20–28/s xuống 8–12/s theo tải máy.
- Profile renderFrame (ms/tick, mục FPS): run C — off mean 24,36 (n=78); stab10 mean 44,09–48,86 (B rep2/rep1); trackCalls stab10: A1 20, A2 27, B1 23, B2 31, C 76. rfMean stab cao gấp ~2× so với 258 (C 258: 13,6 ms) — máy chậm, không phải code chậm.

## §5 — MAE

MAE stab (shaky720, 3 thời điểm t1/t2/t3), blur-half bật cả 3 arm. `means-259-p1.py` tính tự động từ compare JSON (gộp 2 lần lặp A/B).

| Slot | A time-33 rep1 | A rep2 | **A gộp (n=6)** | B frame-2 rep1 | B rep2 | **B gộp (n=6)** | C off rep1 |
|---|---|---|---|---|---|---|---|
| **stab10** (t1/t2/t3) | **17,59** (22,15/16,43/14,20) | **20,45** (21,33/19,01/21,01) | **19,02** (sd 3,13) | **20,52** (20,82/16,28/24,45) | **18,96** (20,29/17,74/18,85) | **19,74** (sd 2,84) | **20,22** (24,85/17,89/17,93) |
| stab15 (t1/t2/t3) | 17,08 (21,21/14,46/15,56) | 18,45 (20,42/14,52/20,42) | 17,76 | 16,44 (16,98/17,40/14,95) | 19,01 (23,55/18,99/14,48) | 17,72 | 17,11 (15,82/16,99/18,50) |
| stab21 (t1/t2/t3) | 16,48 (20,30/15,29/13,86) | 14,49 (9,10/17,65/16,71) | 15,48 | 19,23 (19,06/18,02/20,61) | 18,83 (18,39/18,25/19,86) | 19,03 | 15,92 (12,12/14,99/20,65) |
| stab9v (gộp 9 giá trị) | 17,05 | 17,80 | **17,42** (sd 3,54) | 18,73 | 18,93 | **18,83** (sd 2,57) | 17,75 (sd 3,59) |
| bal (t1/t2/t3) | 18,02 (23,48/16,85/13,72) | 16,34 (16,83/18,23/13,96) | 17,18 | 17,56 (17,18/18,96/16,52) | 20,38 (22,24/20,55/18,36) | 18,97 | 17,55 (15,38/15,44/21,84) |
| none | 14,75 | 14,75 | 14,75 | **2,26** | 14,75 | 8,50 | 14,75 |
| stab6 | 21,09 | 21,90 | 21,49 | 22,17 | 19,30 | 20,74 | 23,31 |
| static720/stab10 | 2,29 | 2,29 | 2,29 | 2,29 | 2,29 | 2,29 | 2,29 |
| noisy720/d05 | 5,25 | 5,25 | 5,25 | 5,25 | 5,25 | 5,25 | 5,25 |
| noisy1080/d05 | 4,81 | 4,81 | 4,81 | 4,81 | 4,81 | 4,81 | 4,81 |
| interlaced720/deint0 | 2,40 | 2,40 | 2,40 | 2,40 | 2,40 | 2,40 | 2,40 |
| comb720/deint-d05 | 6,00 | 6,00 | 6,00 | 6,00 | 6,00 | 6,00 | 6,00 |
| shaky1080/bal | 23,94 | 23,39 | 23,67 | 25,14 | 17,06 | 21,10 | 22,83 |
| stab15-vs-stab20 (alias) | 15,88 | 16,22 | 16,05 | 14,96 | 17,59 | 16,27 | 17,16 |
| stab21-vs-stab20 (alias) | 16,72 | 17,64 | 17,18 | 18,56 | 18,49 | 18,53 | 12,86 |

- **Chênh lệch arm gộp (stab10):** B−A = +0,72 (19,74−19,02); C−A = +1,20; C−B = +0,49. Stab9v: B−A = +1,41; C−A = +0,33; C−B = −1,08.
- **Dao động lặp-lại trong-arm (stab10):** A rep1→rep2 +2,86 (17,59→20,45); B rep1→rep2 −1,56 (20,52→18,96). Dao động này LỚN HƠN mọi chênh lệch arm gộp.
- **Cảnh báo outlier:** A rep2 stab21-t1 = **9,10** (rep1 20,30; B 19,06/18,39; C 12,12); B rep1 stab10-t3 = **24,45**; C rep1 stab10-t1 = **24,85** — dao động ±7–9 giữa các lần lặp trên cùng slot/thời điểm, trong khi slot xác định giống hệt nhau. Đây là nhiễu lấy mẫu (overshoot + trạng thái trajectory), không phải hiệu ứng arm.
- **Seek-compare (cả 5 run giống hệt):** comb720/deint-d05 seek1/2/3 = **5,7087 / 5,9985 / 6,2161** (RMSE 10,98/12,48/13,35; interior 6,12/6,51/6,74). Tái hiện lần thứ 4 liên tiếp (256/257/258/259).
- **So với đợt 258:** MAE stab10 A 17,89 / B 18,86 / C 15,85. Đợt 259: A 19,02 / B 19,74 / C 20,22 — **cả 3 arm đều tệ hơn** (máy tải nặng hơn + overshoot lớn hơn), thứ tự arm đảo ngược lần nữa (258: C tốt nhất; 259: A tốt nhất).

## §6 — H1: time-stride có phải nguyên nhân hồi quy 255 không?

**KẾT LUẬN: H1 VẪN MỞ — không kết luận được theo cả hai hướng.**

1. **Thứ tự arm không nhất quán qua 3 đợt:** 256 frame tốt hơn time 3,71; 258 time tốt hơn frame 0,97; 259 (gộp 2 lần lặp) time tốt hơn frame 0,72 — nhưng rep1 259 frame tệ hơn time 2,93 còn rep2 frame tốt hơn time 1,49. Dấu của chênh lệch đảo ngay trong cùng một đợt giữa 2 lần lặp. Một hiệu ứng thật phải giữ dấu qua các lần lặp độc lập.
2. **Chênh lệch arm nhỏ hơn nhiễu đo:** |Δ| arm lớn nhất (C−A = 1,20) < dao động lặp-lại trong-arm (A 2,86; B 1,56) và < sd trong-arm (~3). Không có arm nào ≤ 15; arm tốt nhất (A, 19,02) vẫn trên đích 4,02.
3. **Cổng noise-control cũ (`none`) đã bị bác bỏ** (xem §3.3) — không còn bằng chứng "pipeline không ổn định" từ `none`; ngược lại, các slot xác định spread 0,00 cho thấy phần xác định của pipeline ổn định tuyệt đối, và nhiễu tập trung ở slot played (overshoot + trạng thái trajectory) — đúng nơi MAE arm được đo.
4. **Bằng chứng phụ không ủng hộ time-stride là thủ phạm duy nhất:** B (frame) có stab9v tệ nhất (18,83) nhưng alias stab15 tốt (16,27 vs A 16,05 — gần bằng); A (time) có stab10 tốt nhất nhưng stab6 tệ nhất gộp (21,49 vs B 20,74). Không có mẫu nhất quán nào cho thấy time-stride làm tệ MAE.

**Quyết cuối: GIỮ REVERT frame-2 (MODE="frame") + GIỮ SỬA tracked=1.** Quyết định đợt 256 đứng nguyên vì không có bằng chứng mới đảo ngược nó; sửa tracked=1 đứng vì có hiệu lực đo được. **H1 chỉ đóng được khi nhiễu lấy mẫu được cắt ở nguồn** — xem nợ §8: cắt overshoot (pause sớm theo vận tốc playhead) + đo trên máy yên (FPS sập cho thấy đợt này máy quá tải) rồi chạy lại A/B.

## §7 — Cửa đo / sự cố

**Timeline P1-259 (Z 08/12):** mở đợt 14:35:51 → kiểm gate CLEAR 14:39:15 → **DECODE-259 lên 14:49Z** → chờ gate 32 phút → GATE CLEAR 15:20:36 → run A rep1 15:20:42–15:26:13 **THÀNH CÔNG** → run B rep1 15:26–15:33:22 **THÀNH CÔNG** → run C rep1 15:33–15:38:57 **THÀNH CÔNG** → run A rep2 15:39–15:45:05 **THÀNH CÔNG** → run B rep2 15:45–15:50:18 **THÀNH CÔNG** → flip về frame + rebuild final 15:51:28–15:52:11 (md5 khớp B) → **reboot #45 15:52:22** → tsc + unit + click-test 8/8 trên boot mới 15:53:39–15:54:10 → LIMITS viết ~15:59Z.

- **DECODE-259 (~31 phút, 14:49–15:20:36Z):** marker `hidden_files/DECODE-MEASURING` lên lúc 14:49Z (P3-259); P1 kiểm gate 14:49:20Z thấy BLOCKED, chờ bằng vòng poll 60 s (không đụng code, không ghi repo-1 trong lúc chờ). GATE CLEAR 15:20:36Z sau 32 phút chờ. **0 FLAG-HIEN** trong log của cả 5 run (watch-flag ghi mỗi 2 s khi marker hiện — không dòng nào).
- **Reboot #45 (#225→#226, 15:52:22Z; boot mới btime 1796745142, boot_id `86e54f40-e21d-45a5-a8e8-a037757c5afb`):** xảy ra SAU khi 5 run probe xong (15:50:18Z) và SAU khi copy dist cuối + verify md5 (15:52:11Z). **Không measurement nào bị ảnh hưởng.** /tmp bị wipe (staging `/tmp/dist259-*` mất — không còn cần). tsc + unit + click-test chạy lại/chạy xong trên boot mới (tsc exit 0 lúc ~15:55Z sau reboot; click-test 15:53:39Z). Uptime lúc kiểm 15:54:39Z = 2 phút, loadavg 3,56.
- **Vi phạm gate: 0 lần.** Kiểm gate trước MỌI lần ghi dist: 5 run × (flip + verify + build + copy) + 1 lần final build — tất cả đều CLEAR. Không lần nào marker lên giữa build (khác 258: 2 vi phạm) — một phần nhờ DECODE đã đóng trước khi P1 bắt đầu, một phần nhờ cửa sổ race < 1 s sau kiểm gate sau-build.
- **Click-test lần đầu lỗi `không thấy vite` (15:53:20Z):** script tính `ROOT` từ vị trí file (`../../..` = `~/workspace`) nên không thấy vite. Không phải lỗi code sản phẩm — chạy lại với `P1_REPO=/home/hatch/workspace/repo-1` thì chạy ngay, 8/8 PASS (15:53:39–15:54:10Z).
- **Unit test 246 timing-flaky (không phải hồi quy):** assert "estimator tối ưu ≥ 2× nhanh hơn full-search" đo được 1,96× trong-suite lúc máy tải nặng (lần 1) → FAIL; chạy riêng qua 10/10 (2,16×). Lặp lại sau reboot: FAIL trong-suite → qua 10/10 khi chạy riêng. File 246 không động tới `estimateTranslation` (sửa 259 chỉ chạm reseed) — kết luận: flaky do tải, không phải hồi quy. Suite xanh trọn vẹn 1/3 lần chạy (FAIL=0, 138 ok + 19 PASS = 157 check).
- **tsc lỗi trung gian (đã sửa trong đợt):** lần chạy tsc đầu sau sửa báo `preview.tsx(1576): Uint8Array | null` — do gọi helper làm mất narrowing của `stabilizePrevLuma`. Sửa bằng cách giữ `stabilizePrevLuma === null ||` ở điều kiện (xem §2.1); tsc exit 0 sau đó (3 lần kiểm lại).
- **Máy tải nặng suốt đợt:** loadavg trước FPS tới 7,67; disk 50G trống lúc 15:54Z (67%); không có EDQUOT/ENOSPC mới. `chrome-userdata` đã xóa sau mỗi run; `chrome-tmp-259` chỉ còn 4,0K (socket đã dọn).

## §8 — Nợ

1. **H1 VẪN MỞ (nợ lớn nhất):** cần cắt nhiễu lấy mẫu ở nguồn trước khi kết luận: (i) cắt overshoot sau pause (pause sớm theo vận tốc playhead, hoặc seek về targetT sau khi settle — cẩn thận không chạm trajectory); (ii) đo lại A/B trên máy yên (đợt này FPS sập 0/5 run sạch cho thấy máy quá tải); (iii) giữ nguyên cổng slot xác định (spread phải = 0,00) và BỎ `none` khỏi cổng ổn định.
2. **Bước lùi −3 frame hệ thống ở ~2,0–2,2 s (xem §3.2):** chẩn đoán label source tại thời điểm nhảy (rVFC vs ct-fresh); nếu xác nhận là jitter thì cân nhắc nới dung sai lên ±3. Không đổi giữa A/B.
3. **FPS sạch 0/5 run (off 8,63–11,98 paints/s):** đích FPS chưa đo được; cần đo lại khi máy yên + xem lại chi phí renderFrame stab (rfMean 44–49 ms/tick đợt này vs 13,6 ms ở 258 — máy chậm, cần tách yếu tố tải).
4. **Overshoot vẫn 0,15–0,28 s trung bình** (settle chỉ chặn chờ vô ích): rawCt==targetT chỉ 4/80 snapshot — muốn lấy mẫu đúng khung cần pause sớm hơn.
5. **Test 246 timing-flaky dưới tải:** ngưỡng 2× quá sát khi máy tải nặng (1,96× lúc FAIL) — cân nhắc nới ngưỡng hoặc đo thời gian bằng median nhiều lần chạy.
6. **Click-test cần `P1_REPO` env:** script tính ROOT từ vị trí file nên chạy trực tiếp sẽ lỗi `không thấy vite` — đợt sau truyền env ngay từ đầu (hoặc sửa script tự tìm repo-1).
7. **EDQUOT/quota đĩa 75G/76G (từ đợt 257):** dọn/tăng trước đợt sau.

## §9 — Stage

**5 cờ nộp (đợt này — LẦN ĐẦU P1 stage cả code sản phẩm, vì nhiệm vụ là sửa gốc):**

1. `apps/web/src/lib/stabilizePreview.ts` — helper `stabilizeShouldReseed` + hằng dung sai 2 frame.
2. `apps/web/src/preview.tsx` — nhánh giữ jitter-hold + điều kiện reseed qua helper.
3. `apps/web/src/lib/stabilizePreview259P1.test.ts` — test mới 12 check.
4. `docs/PHASE9_ROUND259_P1_LIMITS.md` — file này.
5. `docs/PHASE9_ROUND259_P1_LIMITS.md.done` — 0 B.

`~/workspace/repo-1-push/paths-loop/phase9-round259-p1.txt` — NUL-delimited, trailing NUL, 5 entry trên.

**Kit/bằng chứng (không stage, chỉ tham chiếu):** `hidden_files/round259-p1/` — `probe-259-p1-parity.mjs`, `run259.sh`, `merge-259-p1.mjs`, `compare-259-p1.mjs`, `compare-259-p1-seek-run{A,B,C}.mjs`, `exp-traj259.py`, `means-259-p1.py` (+ `means-259-output.txt`), `skip-259-p1.py`, `gate259.sh`, `wait-decode259b.sh`, `run-tests259.sh`, `clicktest-enhance-preview259-pipe.mjs`, `tmp-data/` (copy từ round258-p1), `headed-parity-run{A,B,C}/` + `headed-parity-run{A,B}-retry1/` (manifest, compare JSON, exp-traj, 23 `.rgb` mỗi run), `run-{A,B,C}.log` + `run-{A,B}-rep1.log`, `build259-run{A,B,C}.log`, `build259-final.log`, `tests259.log`, `headed/p1-headed-report.json` + 6 PNG snapshot click-test, `means` output đầy đủ trong log chạy.

**Trạng thái cuối đợt:** source `MODE="frame"` (dòng 283 `stabilizePreview.ts`); `MIN_INTERVAL_MS=33`; `BLUR_HALF_RES=true`; `LABEL_FORCE=null`; dung sai reseed `STABILIZE_RESEED_MAX_BACKSTEP_FRAMES=2`; dist bundle cuối `index-DJQzwyP8.js` 1.812.403 B md5 `2fbf16769a70091d0abe4c77212cfc2f`; tsc exit 0; unit 157/157 (khi xanh — xem §7 về 246 flaky); click-test 8/8. **KHÔNG PUSH.**

## §10 — Bổ sung: xác minh reboot #45 trực tiếp trên đĩa, trên boot #226 (sau khi đóng, 15:59–16:01Z)

Nhiệm vụ bổ sung của parent (worker xác minh trực tiếp, không chạy lại run đã xong):

1. **Boot hiện tại vẫn #226, không có #46:** kiểm 15:59:33Z — btime **1796745142** (= 15:52:22Z), boot_id **`86e54f40-e21d-45a5-a8e8-a037757c5afb`**, up 7 phút, loadavg 0,70. #225 sống **5.078 s** (14:27:44Z → 15:52:22Z). Đợt 259 nay chạy trên #226.
2. **Dist cuối xác minh lại trên #226:** chỉ còn `index-DJQzwyP8.js` (1.812.403 B) + `index-Cx8dFzfR.css` (70.163 B); bundle ghi lúc **15:52:11Z** (copy từ final build, 11 s trước #45); md5 **`2fbf16769a70091d0abe4c77212cfc2f`** — khớp cả 3 lần build (B rep1 / B rep2 / final). MODE="frame", sửa tracked=1 còn nguyên trong source (3 tham chiếu `stabilizeShouldReseed` trong `preview.tsx`). **Không copy dist thêm** trong lượt xác minh này (không cần — bundle đã cuối và đã verify); gate CLEAR 15:59:51Z, không marker nào còn.
3. **Run A/B: KHÔNG run nào chết dở theo #45 — KHÔNG chạy lại run nào.** Cả 5 run xong trước #45, đều `probe main=0 seek=0`, `partial=false`, đủ manifest/compare JSON trên đĩa: A rep1 XONG 15:26:13Z; B rep1 15:33:22Z; C rep1 15:38:57Z; A rep2 15:45:05Z; B rep2 15:50:18Z (chạy cuối, xong 2m04s trước #45).
4. **Kit kiểm lại bằng `comm` sau reboot:** danh sách file `round259-p1` (51) so với `round258-p1` đã map `258→259` (48) — chỉ lệch đúng như kỳ vọng: 259 thêm `headed-parity-run{A,B}-retry1`, `run-{A,B}-rep1.log`, `means-259-output.txt`; 259 thiếu `probe-runA-main-stdout.log` + `wait-decode259b.log` (đúng: 0 FLAG-HIEN trong các run nên watch-flag không ghi file; `wait-decode259b.sh` chưa từng chạy). Kiểm lại cú pháp sau reboot: JS `node --check` 7 file OK; Python `py_compile` 3 file OK; shell `bash -n` 6 file OK.
5. **Chrome trước smoke:** `chromium-1255` VẮNG (như brief); `chromium-1254/chrome-linux64/chrome` TỒN TẠI — `findChrome` của probe chọn 1254 (cao nhất trong 1187/1248/1254). Không cần smoke lại (không run nào chạy lại).
6. **/tmp sau wipe #45:** `/tmp/dist259-*` ĐÃ MẤT (staging build 4 run + final — không còn cần, dist đã copy xong trước #45); `/tmp/round259-p1` TỒN TẠI (tạo lại sau reboot bởi các lần chạy test 15:53–15:55Z); `chrome-tmp-259` (ngoài /tmp) còn nguyên 4,0K. Không file quan trọng nào của P1 nằm trong /tmp bị mất (manifest/rgb/json/log đều ở `hidden_files/round259-p1/` trên đĩa).
7. **Ghi chú đính chính:** brief bổ sung nói dist rebuild "15:28:13Z" — mốc đó là build staging của run B rep1; file dist HIỆN TẠI trên đĩa ghi lúc **15:52:11Z** (final build copy). Nội dung bundle không đổi (cùng md5 `2fbf1676` cả 3 lần build).

**Bản ghi song song trong kit:** `hidden_files/round259-p1/REBOOT45-VERIFY.md` (cùng nội dung §10 này, để đối chiếu).
