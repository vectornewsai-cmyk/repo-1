# PHASE9_ROUND268_P1_LIMITS — P1-268 (Editing Core — stabilization / MAE, CHỦ ĐỀ CHÍNH)

Đợt 268 mở 17:35:51Z 09/12/2026 (00:35:51 +07 10/12); hạn cứng 20:35:51Z (03:35:51 +07 10/12); hạn nộp sớm ~19:35:51Z — **LỠ** (nộp ~20:2xZ, xem §7: DECODE GO thật tới 19:11:29Z + 1 lần chạy J1 bị giết giữa chừng phải chạy lại). Đợt 267 BỎ QUA vì chốt chặn round-in-progress.md (đợt main-chat triển khai giao diện v4).

## §0. Verdict

- **ARM J BỊ BÁC BỎ (bar stab10 pooled ≤ 15).** Pooled stab10 **J = 16,9342** (sd 1,30, n=6, khoảng 14,66–18,42) so với **B cùng đợt 268 = 19,5075** (n=6): J tốt hơn B cùng đợt **2,57**; so với **B pooled mọi đợt = 18,4595** (n=12): J−B = **−1,53**; so với **I pooled = 19,6458**: J−I = **−2,71**. J là **arm tốt nhất stab10 từ trước tới nay** (vượt G 17,9915), lặp lại rất chặt (rep1 17,00 / rep2 16,87, lệch max 0,14) — nhưng vẫn **cách bar 1,93**. **H1 VẪN MỞ** — không arm nào ≤ 15 (tốt nhất stab9v vẫn G 17,46; J stab9v 17,88).
- **Đề xuất arm K: (b) ước lượng trên khung full-res thay vì half-res blur** — chưa thử; (c) tăng MIN_TRACKED làm dự phòng. (a) stride-1 = J, đã thử xong. Parent quyết ở §10.
- **Bundle GIỮ BxpVwgFl (md5 d02b0425, 1.814.120 B) ĐÃ MẤT — báo ngay theo lệnh, không lặng lẽ đổi bundle.** Dist lúc 17:41:38Z còn `index-Cc5lvLA9.js` (1.859.254 B, md5 61bdfe57…); 17:48:36Z dist được build lại (bởi tiến trình khác, không phải P1) thành `index-QY2RDq0S.js` (1.859.263 B, md5 `7e086c23e9f85cb70736fa73ef5fdf9d`). Build verify của P1 từ source hiện tại (`/tmp/dist268-base-verify`, exit 0, 17:50:23Z) cho ra đúng QY2RDq0S byte-identical — build xác định. Nguyên nhân: đợt main-chat v4 đã đổi 34 file `apps/web/src` sau 13:30Z 09/12. Riêng `stabilizePreview.ts` (md5 `bd3506b5…`) và `preview.tsx` (`35acf423…`) KHÔNG ĐỔI so với 266. Hệ quả: quyết "GIỮ BxpVwgFl" ở (j)-266 không còn thực thi được; phép đo B/J đợt 268 chạy trên source hiện tại (bundle QY2RDq0S) — so sánh J vs B cùng đợt vẫn hợp lệ, so sánh tuyệt đối với B pooled cũ phải ghi caveat (xem §2.5). P1 KHÔNG flip dist (COPY_DIST=0 cả 4 run). Parent cần quyết lại bundle từ đợt 269.
- **Đối chứng tĩnh/sạch HỒI QUY MẠNH trong đợt 268 — cờ đỏ phương pháp, xem §2.5:** static720/stab10 = **4,20 (B) / 4,38 (J)** so với 2,29 (261–265) và 2,49 (266); `none` = 4,07–4,23 so với ~2,2–2,7; 4 slot seek của B đều tăng +0,27…+0,42 so với giá trị đóng băng 261–266 (5,25→5,67; 4,81→5,19; 2,40→2,67; 6,00→6,33). Cả 2 rep B cho số seek **giống hệt nhau** (xác định, không phải nhiễu lấy mẫu) → tầng đo dịch chuyển có hệ thống, nhiều khả năng do bundle v4. So sánh tuyệt đối qua biên v4 KHÔNG đáng tin; so sánh J vs B trong cùng đợt vẫn đứng.
- **FPS: KHÔNG ĐẠT, 0 clean run trong đợt 268.** off: B1 10,73 / B2 8,51 / J1-lần-1 17,96 (run bị giết, chỉ còn biên bản) / J1-lần-2 3,05 (máy bận) / J2 10,28 (stab/bal KHÔNG đo được — stab ok=false "không playing"). Pooled FPS SẠCH 261–268 vẫn **0,85× trên đúng 1 clean run duy nhất** (261-B rep3, off 26,70).
- **Reboot #62/#63/#64 trong đợt; boot hiện tại #245.** DECODE-268 hỗn loạn: 2 GO giả + GO thật 19:11:29Z. W1 chưa mở tới lúc nộp. Chi tiết §7. Số reboot / CA / (m) / ENOSPC thuộc thẩm quyền T2/T7/parent — P1 chỉ ghi nhận, không phán.
- **Nháp LIMITS đợt này đã MẤT:** bản nháp `/tmp/round268-p1/PHASE9_ROUND268_P1_LIMITS-draft.md` (viết ~18:29Z) bị reboot #64 wipe `/tmp` lần 3 (18:36:22Z). Bản LIMITS này viết lại hoàn toàn từ log/compare JSON trên đĩa — mọi số đều đọc lại từ file, không dựa vào trí nhớ.

## §1. Arm J — giả thuyết, thiết kế, cài đặt

### §1.1 Vì sao là stride-1

- Arm I (delay-0) bị bác ở 266: pooled stab10 I = 19,6458 vs B pooled 19,6813, −0,04; cùng đợt I tốt hơn B 2,30 nhưng xa bar ≤ 15; delay chỉ đóng góp ~2,3/19,7 MAE — giả thuyết "khung hiển thị lệch" bị LOẠI làm gốc chính. Parent quyết ở (j)-266: trục tiếp theo là (2) estimator, giữ delay-0 làm base.
- Arm J chọn phương án **(a) estimate stride-1 thay vì stride-2**: với stride-2, estimator bỏ qua 1/2 khung (chỉ ước lượng mỗi khung chẵn, khung lẻ dùng lại delta) — sai số ước lượng tích lũy qua các khung bị bỏ qua có thể là phần MAE còn lại. Stride-1 ước lượng mọi khung. (b) full-res và (c) MIN_TRACKED để dành arm K nếu J bị bác.
- Bar ĐẠT: pooled stab10 ≤ 15 (n=6, 2 rep × 3 thời điểm 1,0/2,0/3,0 s). Giữ REVERT frame-2 + tracked=1 + −3 (dung sai 4), MODE cuối `frame`.

### §1.2 Cài đặt (source đã đổi trong đợt — 2 file)

- `apps/web/src/lib/stabilizePreview.ts`: cờ mới `STABILIZE_STRIDE1_J = false` (dòng 688) + comment falsify; hot path truyền stride `J ? 1 : 2` vào `stabilizeShouldSkipEstimateByMode` (stride ≤ 1 → không bao giờ bỏ qua ước lượng).
- `apps/web/src/preview.tsx`: import dòng 242 + hot-path dòng 1482 truyền stride `STABILIZE_STRIDE1_J ? 1 : STABILIZE_ESTIMATE_STRIDE`.
- Test mới `apps/web/src/lib/stabilizePreview268P1.test.ts` (16 kiểm: 12 hồi quy từ 266 + 4 mới cho J) — PASS 16/16 trước S1 (17:45:33Z).
- Live-verify arm J: manifest probe J rep1/rep2 `stride1 = true`, `noDelay = true` (B reps `false`/`false`); **delayMs = 0 ở mọi snapshot J** (exp-traj §5.3); bundle staging J `index-Bl23rgpP.js` 1.858.886 B, md5 `d52a7f3d…` — khác bundle B `index-QY2RDq0S.js` 1.859.263 B, md5 `7e086c23…` — đúng 2 build khác nhau từ 2 trạng thái cờ.

### §1.3 Kit (copy 266→268, `hidden_files/round268-p1/`)

- `run268.sh` case J; `probe-268-p1-parity.mjs` thêm `P1_268_STRIDE1` → log + manifest `stride1`; `merge-268-p1.mjs` copy `stride1`; `compare-268-p1-seek-runJ.mjs` mới; `means-268-p1.py` thêm J + RUNS (266,I,1/2) để đối chiếu J vs I cùng base delay-0 + (268,B,1/2)+(268,J,1/2), `"ABCDEFGHI"`→`"ABCDEFGHIJ"`, cặp (J,B),(J,I),(J,G); skip/reseed RUNS [B1,B2,J1,J2], tuple retry1 + "B"/"J"; wait-w1 timeout sửa 14:35:00Z→20:35:00Z; wait-decode268b timeout sửa 13:30:00Z→19:30:00Z; run-tests268.sh thêm lại 266 vào danh sách.
- **Kit copy `cp -r round266-p1 round268-p1` đã copy cả các thư mục run cũ của 266** (`headed-parity-runB`, `-retry1`, `-retry2`, `runI`, `runI-retry1`) — P1 đã XÓA 4 thư mục stale (`runB-retry1`, `runB-retry2`, `runI`, `runI-retry1`) lúc 19:22:04Z TRƯỚC khi chạy J1 (bản gốc còn nguyên trong `round266-p1`, xóa bản copy không mất bằng chứng). Không xóa thì mapping `run_dir(B,1)=retry1` của means/skip/reseed sẽ đọc nhầm số 266 cho B rep1. Bài học đứng: kit copy phải dọn run dir cũ trước run đầu tiên.
- **2 lỗi means-268-p1.py đã sửa trong đợt (trước khi chạy means cuối):**
  - (1) Dòng in `stride1 manifest=...` dùng biến `j` không tồn tại trong `main()` (`NameError`, means exit 1 lần đầu) — sửa thành `probe.get("stride1", "?")` (manifest stride1 nằm trong probe results JSON). Sau sửa, J reps in `stride1 manifest=true`, B reps `false` — đúng.
  - (2) `run_dir()`: tuple `(B,D,E,F,G,H,I)` thiếu `"J"` nên (268,J,1) đọc nhầm `headed-parity-runJ` (= J rep2) thay vì `-retry1` (= J rep1) — lần chạy means đầu cho J rep1 = J rep2 y hệt (stab10 16,87 cả 2, lệch max 0,00 SAI). Sau khi thêm `"J"`, J rep1 đọc đúng `runJ-retry1` (stab10 17,00), lệch max thật 0,14; pooled J thật 16,9342 (bản lỗi cho 16,8655 — lệch 0,07, nhỏ nhưng sai). Header means cũng sửa "I moi 268" → "J moi 268".
- `clicktest-enhance-preview268-pipe.mjs`: `ROOT` mặc định `../../..` từ round268-p1 ra `~/workspace/goals` (không phải repo-1) → VITE_BIN không thấy → lần chạy verify đầu exit 2 "không thấy vite". Chạy lại với `P1_REPO=/home/hatch/workspace/repo-1` thì PASS 8/8 (xem §9).

## §2. Đo arm J + đối chứng B — 2 rep mỗi arm (protocol giữ nguyên)

Cùng estimator, stride-2 (B) / stride-1 (J), pooled stab10 n=6 mỗi arm, blur-half=true, tracked=1 + RESEED=4 + raw-wait settle. Xen kẽ B1 → J1 → B2 → J2. **Cả 2 run J đều main-only** (probe MAIN exit 1 → seek bị bỏ qua theo thiết kế); B 2 rep chạy ĐẦY ĐỦ main+seek.

### §2.1 B rep1 — `headed-parity-runB-retry1`, 19:13:27–19:21:19Z, main exit 0 + seek exit 0 (run ĐẦY ĐỦ)

- Gate CLEAR 19:13:16Z (verify lại sau GO thật); consts MODE frame / STRIDE 2 / CENTER false / GAUSSIAN false / WINDOW_H false / NO_DELAY false / STRIDE1 false; build exit 0; staging bundle `index-QY2RDq0S.js` 1.859.263 B, md5 `7e086c23…` (bundle source hiện tại, KHÔNG phải BxpVwgFl — xem §0). COPY_DIST=0.
- MAIN 17/17 exit 0, SEEK 9/9 exit 0; merge snaps=23 (main=15 seek=8), cases=26/26.
- MAE stab10: t1 23,8411 / t2 16,1447 / t3 19,1625 → **mean 19,7161**. stab15: 21,2674 / 21,4436 / 14,9172 → 19,2094. stab21: 21,2079 / 15,5842 / 17,8012 → 18,1978. stab6 (@2s): 18,1371. none: 4,069. static720/stab10: 4,2011.
- Seek đối chứng (giống hệt rep2, xác định): noisy720/d05 5,672; noisy1080/d05 5,1933; interlaced720/deint0 2,6707; comb720/deint-d05 6,3343; comb seek @1/2/3s: 6,0531 / 6,3343 / 6,5490.
- FPS: off 10,73 / stab10 10,37 / bal 3,1 paints/s — SẬP (off < 18; tỉ lệ stab/off 0,97×, bal/off 0,29×).

### §2.2 B rep2 — `headed-parity-runB`, 19:37:06–19:45:27Z, main exit 0 + seek exit 0 (run ĐẦY ĐỦ)

- Gate CLEAR 19:37:06Z; consts như rep1; build exit 0; staging bundle `index-QY2RDq0S.js` 1.859.263 B — giống hệt rep1 (cùng source → build xác định). COPY_DIST=0.
- MAIN 17/17 exit 0, SEEK 9/9 exit 0; merge snaps=23 (main=15 seek=8), cases=26/26.
- MAE stab10: t1 23,4547 / t2 17,5227 / t3 16,9194 → **mean 19,2989**. stab15: 21,7248 / 18,3023 / 17,4072 → 19,1448. stab21: 25,8060 / 15,6187 / 21,9011 → 21,1086. stab6 (@2s): 22,9721. none: 4,1956. static720/stab10: 4,2011 (giống hệt rep1 tới 4 chữ số — static gần như bất biến theo thời gian).
- Seek đối chứng: giống hệt rep1 (xem §2.1).
- FPS: off 8,51 / stab10 2,51 / bal 1,95 paints/s — SẬP; loadavg trước FPS 10,62 (máy bận, xem §4).

### §2.3 J rep1 — 2 lần chạy (lần 1 bị giết giữa seek; lần 2 = số chính thức)

- **Lần 1 (19:22:04–19:27:00Z):** gate CLEAR 19:22:04Z; consts NO_DELAY=true, STRIDE1=true; build exit 0; staging bundle `index-Bl23rgpP.js` 1.858.886 B, md5 `d52a7f3d…`; MAIN 17/17 PASS (tới 19:25:42Z). FPS: off 17,96 / stab10 18,73 / bal 4,54 paints/s (loadavg trước FPS 1,06 — cửa sổ yên nhất đợt; xem §4). **19:27:00Z exec session chứa run268.sh bị SIGTERM (không phải reboot — boot #245 vẫn sống; xem §7) đúng giữa seek phase (comb seek @1s vừa xong); run dừng, không có compare/merge.** Log lần 1 bị lần 2 ghi đè — các số lần 1 ở đây chỉ còn trong biên bản live-poll của P1, ghi rõ để phân biệt với số đã verify trên đĩa.
- **Lần 2 (chạy lại, 19:30:23–19:36:0xZ, `headed-parity-runJ-retry1`):** gate CLEAR; consts như lần 1; build exit 0; staging bundle `index-Bl23rgpP.js` như lần 1. MAIN 16/17 — **FAIL-INVALID duy nhất: shaky720/bal@1-t1, valid=false sau 3 attempts, tracked=4 (< 5)**; 14 snap còn lại valid attempt 1. Probe MAIN exit 1 → **seek bị bỏ qua theo thiết kế** (không có số seek J rep1). Merge main-only: snaps=15, cases=16/17.
- MAE (lần 2, chính thức): stab10: t1 16,9513 / t2 16,4241 / t3 17,6330 → **mean 17,0028**. stab15: 20,0027 / 13,6939 / 20,9831 → 18,2266. stab21: 15,7865 / 19,0411 / 16,0922 → 16,9733. stab6 (@2s): 18,0476. none: 4,1252. static720/stab10: 4,3769.
- FPS (lần 2): off 3,05 / stab10 1,36 / bal 1,24 paints/s — cửa sổ NHIỄM TẢI NẶNG (loadavg trước FPS 15,39; renderFrame off mean 76,88 ms vs 11,55 ms lúc yên) — số này đo tải máy, không đo được FPS thật; xem §4.

### §2.4 J rep2 — `headed-parity-runJ`, 19:45:37–19:51:41Z, main-only (FPS FAIL → seek bị bỏ qua)

- Gate CLEAR 19:45:37Z; consts NO_DELAY=true, STRIDE1=true; build exit 0; staging bundle `index-Bl23rgpP.js` như rep1. MAIN 15/15 snap valid attempt 1.
- **FPS FAIL:** off 10,28 paints/s (ok=true) nhưng stab ok=false, reason "không playing" → stab/bal KHÔNG đo được (lỗi đo, không phải kết quả 0). Probe MAIN exit 1 → **seek bị bỏ qua theo thiết kế** (không có số seek J rep2). Merge main-only: snaps=15, cases=16/17.
- MAE: stab10: t1 17,5197 / t2 18,4163 / t3 14,6606 → **mean 16,8655**. stab15: 16,8807 / 21,6804 / 18,7195 → 19,0935. stab21: 17,3474 / 20,8565 / 19,1626 → 19,1222. stab6 (@2s): 14,6639. none: 4,2318. static720/stab10: 4,3768.
- bal@1-t1 rep2 valid attempt 1 (tracked=8) — FAIL-INVALID của rep1 là flake theo lần chạy (tracked=4 vs ngưỡng 5), không phải lỗi hệ thống của arm J.

### §2.5 Vì sao đối chứng tĩnh/sạch trong 268 tệ hơn các đợt trước (cờ đỏ phương pháp)

- static720/stab10: 261–265 = 2,2931 đóng băng (mọi rep giống hệt nhau); 266 = 2,49; **268 = 4,20 (B, cả 2 rep giống hệt) / 4,38 (J, cả 2 rep giống hệt)** — tăng +1,9, vượt xa spread liên-arm 0,18 trong đợt.
- `none`: 261–266 B ~2,18–2,70; **268 = 4,07–4,23** (B1 4,07 / B2 4,20 / J1 4,13 / J2 4,23; spread B–J trong đợt chỉ 0,04–0,16 — `none` là hàm bậc thang của khung được lấy mẫu, nhưng cả 4 run 268 đều rơi vào bậc cao hơn).
- Seek B (xác định, 2 rep giống hệt): noisy720/d05 5,25→**5,67** (+0,42); noisy1080/d05 4,81→**5,19** (+0,38); interlaced720/deint0 2,40→**2,67** (+0,27); comb720/deint-d05 6,00→**6,33** (+0,33).
- Code B KHÔNG đổi theo nghĩa arm (baseline đã khôi phục, MODE frame, STRIDE 2, mọi cờ false) — nhưng **source nền đã đổi**: bundle QY2RDq0S (v4 UI: TopBar, MediaBin, Inspector, App, main, styles, LeftPanel, StatusBar, WelcomeModal + test i18n, 34 file `apps/web/src` sau 13:30Z 09/12). Mọi slot đối chứng đều dịch lên cùng chiều → tầng render/preview đổi, không phải estimator đổi.
- Hệ quả phương pháp: **so sánh J vs B trong cùng đợt 268 vẫn hợp lệ** (cùng bundle, cùng điều kiện); **so sánh tuyệt đối với B pooled cũ (17,41 / 18,46) thì KHÔNG** — B 268 không phải B "xấu đi", mà là B đo trên tầng render mới. Verdict arm J dựa trên J−B cùng đợt (−2,57) + bar ≤ 15 tuyệt đối (J 16,93 vẫn xa bar) — kết luận BÁC không phụ thuộc vào tầng render. **Cần điều tra hồi quy static/seek trước khi tin bất kỳ so sánh tuyệt đối nào qua biên v4** — giao T1-269 (hoặc parent phán).
- Lưu ý đính chính: biên bản làm việc giữa đợt của P1 từng ghi seek B rep1 là noisy720/d05 5,2495 / interlaced 2,4000 / comb 5,9985 — đó là các giá trị đóng băng 261–266 ghi nhầm; số đúng trên compare log là 5,672 / 2,6707 / 6,3343 (đã đối chiếu lại cả 2 file compare + means noise-control).

## §3. Pooled A–J (means-268-p1.py, đọc compare JSON các đợt 261–266 + 268; bản đã sửa run_dir J + lỗi `j`, xem §1.3)

| Arm | Định nghĩa | stab10 pooled | sd | n | khoảng | stab9v | bal | none |
|-----|-----------|---------------|----|---|--------|--------|-----|------|
| A | time-33 | 20,81 | 1,18 | 3 | 19,56–21,90 | 18,14 | 16,10 | 2,32 |
| B | frame-2 | 18,46 | 2,89 | 12 | 14,95–23,84 | 18,62 | 18,74 | 3,29 |
| C | off | 20,76 | 1,41 | 6 | 18,67–23,01 | 20,16 | 18,72 | 2,10 |
| D | frame-1 | 20,55 | 3,66 | 6 | 15,99–24,97 | 20,72 | 19,02 | 7,60 |
| E | frame-3 | 20,26 | 1,43 | 6 | 17,87–21,61 | 19,45 | 19,28 | 2,44 |
| F | frame-2-center | 19,06 | 2,95 | 6 | 14,87–23,96 | 19,21 | 16,03 | 12,58 |
| G | frame-2-gauss-center | 17,99 | 2,30 | 6 | 16,09–21,40 | 17,46 | 17,58 | 11,35 |
| H | frame-2-W5 | 19,94 | 4,47 | 6 | 15,24–28,38 | 20,29 | 19,50 | 8,54 |
| I | frame-2-no-delay | 19,65 | 1,17 | 6 | 18,72–21,84 | 19,14 | 17,34 | 7,44 |
| J | frame-2-no-delay-stride1 | **16,93** | 1,30 | 6 | 14,66–18,42 | 17,88 | 18,19 | 4,18 |

- stab10 4 chữ số: A 20,8142; B 18,4595; C 20,7572; D 20,5541; E 20,2561; F 19,0596; G 17,9915; H 19,9425; I 19,6458; **J 16,9342** (tính từ 6 giá trị: 16,9513 / 16,4241 / 17,6330 / 17,5197 / 18,4163 / 14,6606).
- Chênh lệch stab10: J−B = **−1,53** (16,93 − 18,46); J−I = **−2,71** (16,93 − 19,65); J−G = **−1,06** (16,93 − 17,99). stab9v: J−B −0,74; J−I −1,26; J−G +0,42 (G vẫn tốt nhất stab9v).
- Cùng đợt 268: B pooled = 19,5075 (rep 19,72 / 19,30); J pooled = 16,9342 → **J−B cùng đợt = −2,57**.
- Độ lặp lại rep (stab10 từng lần lặp, lệch max): A 0,00; B 2,95; C 1,87; D 0,72; E 1,47; F 0,96; G 0,32; H 3,18; I 1,26; **J 0,14** (rep1 17,00 / rep2 16,87 — chặt nhất trong các arm 2 rep, ngang G).
- Mục tiêu stab10 ≤ 15: A–J **KHÔNG arm nào ĐẠT**. Arm tốt nhất stab10: **J (16,93)**; tốt nhất stab9v: G (17,46).
- Noise-control liên-arm (slot không phụ thuộc stride): 268 rep1 `none` B=4,07 J=4,23 spread=0,16; rep2 B=4,20 J=4,23 spread=0,04. static720/stab10: 268 rep1 B=4,20 J=4,38 spread=0,18; rep2 giống hệt. Các slot seek của J = "?" (J không chạy seek — xem §2.3/§2.4).

## §4. FPS — đo lại khi máy yên: KHÔNG ĐẠT

### §4.1 B rep1 (19:20:4xZ, loadavg trước FPS 1,84)

- off 10,73 / stab10 10,37 / bal 3,10 paints/s; tỉ lệ stab/off 0,97×, bal/off 0,29×. Profile renderFrame ms/tick: off mean 11,55 (median 6,3, n=89) — cửa sổ này off gần yên nhưng vẫn < 18 → SẬP.

### §4.2 B rep2 (19:42:04Z, loadavg trước FPS 10,62)

- off 8,51 / stab10 2,51 / bal 1,95 paints/s; tỉ lệ stab/off 0,29×, bal/off 0,23×. Profile: off mean 28,8 ms (median 15,7, n=45); stab mean 151,19 ms (median 105,7, n=12); tracking stab 46,3 ms/lần (n=11) — máy bận nặng (loadavg 10,62), số này đo tải máy.

### §4.3 J rep1 lần 1 (19:25:1xZ, loadavg trước FPS 1,06 — cửa sổ yên nhất đợt)

- off 17,96 / stab10 18,73 / bal 4,54 paints/s; tỉ lệ stab/off 1,04×, bal/off 0,25×. Profile: off mean 11,55 ms (median 6,3, n=89); stab mean 31,14 ms (median 22,8, n=77); tracking stab 11,25 ms/lần (n=70); bal mean 103,6 ms (median 92,6, n=27). **Vẫn < 18 (17,96) — KHÔNG ĐẠT dù là cửa sổ yên nhất đợt.** Số này chỉ còn trong biên bản (log lần 1 bị ghi đè, xem §2.3).

### §4.4 J rep1 lần 2 (19:34:5xZ, loadavg trước FPS 15,39)

- off 3,05 / stab10 1,36 / bal 1,24 paints/s; tỉ lệ stab/off 0,45×, bal/off 0,41×. Profile: off mean 76,88 ms (median 38,6, n=17); stab mean 206,91 ms (median 186,7, n=7); tracking stab 69,93 ms/lần (n=6) — cửa sổ nhiễm tải nặng, số này đo tải máy, không đo được FPS thật.

### §4.5 J rep2 (19:49:17Z, loadavg trước FPS 5,43)

- **FAIL đo:** off 10,28 paints/s (ok=true) nhưng stab ok=false, reason "không playing" → stab/bal KHÔNG đo được (lỗi đo, không phải kết quả 0). Profile off: rfMean 24,94 ms (median 13,3, n=58), draw 0,08 ms/lần, held 17,89 ms/lần.

### §4.6 Pooled FPS 261–268 (means-268-p1.py, chỉ tỉ lệ SẠCH)

- Đợt 268: **KHÔNG có run sạch nào** (off < 18 ở cả 5 lần đo: 10,73 / 8,51 / 17,96 / 3,05 / 10,28) → không kết luận được tỉ lệ FPS đợt 268.
- Pooled 261–268: mean tỉ lệ trên **1 run sạch duy nhất = 0,85×** (261-B rep3, off 26,70) — KHÔNG ĐẠT 1,00×. Các run còn lại 261–268 đều SẬP (off 1,88–17,96).
- Lưu ý: off 17,96 của J1-lần-1 là lần đo gần ngưỡng nhất từ trước tới nay trong các run SẬP, nhưng vẫn dưới 18 và run đó không hoàn thành (bị giết giữa seek) — không tính là clean run.

## §5. Validity / settle / reseed / est_err

### §5.1 Validity + skip (skip-268-p1.py)

| Run | nPlayed | skipDelta (played) | trackDelta (stabBal) | paints/s mean (snapshot) | Validity |
|-----|---------|-------------------|---------------------|--------------------------|----------|
| B rep1 | 16 | 34 | 272 | 4,91 | 23/23 (attempts 22×1 + 1×2) |
| B rep2 | 16 | 8 | 181 | 2,81 | 23/23 (23×1) |
| J rep1 (lần 2) | 15 | 6 | 120 | 1,75 | 14/15, invalid: bal-t1 (attempts 14×1 + 1×3) |
| J rep2 | 15 | 3 | 293 | 5,59 | 15/15 (15×1) |

- skipDelta của J (6 / 3) thấp hơn B (34 / 8) nhưng KHÔNG về 0 — stride-1 chỉ tắt cơ chế bỏ qua ước lượng theo stride; skipDelta còn đếm cả khung bị bỏ qua do rVFC gap / settle (xem probe log: J stab10@2 skipDelta=1). B rep1 34 vs B rep2 8 cho thấy skipDelta biến động mạnh theo lần chạy — không dùng làm chỉ số arm.
- trackDelta J rep2 = 293 cao nhất đợt (B1 272 / B2 181 / J1 120) — stride-1 theo dõi được nhiều khung hơn trong cùng cửa sổ snapshot.
- FPS window 4s (từ skip): B1 off 10,73 / stab skippedDelta=3 trackCalls=40 rfN=45; B2 off 8,51 / stab skippedDelta=0 trackCalls=11 rfN=12; J1 off 3,05 / stab skippedDelta=0 trackCalls=6 rfN=7; J2 off=? (FAIL line, regex không khớp) / stab skippedDelta=0 trackCalls=7 rfN=8.

### §5.2 Reseed scan (reseed-scan268.py)

| Run | drops (reseed thật) trong attempt được chọn | GIỮA LƯỢT PHÁT | BIÊN playId | tailFull bước lùi cùng playId (df<0) |
|-----|------------------------------------------|----------------|-------------|--------------------------------------|
| B rep1 | 27 | 0 | 27 | 0 |
| B rep2 | 42 | 0 | 42 | 0 |
| J rep1 | 55 | 0 | 55 | 0 |
| J rep2 | 17 | 0 | 17 | 0 |

- Mọi drop đều là BIÊN playId (reseed khi bắt đầu lượt phát mới — hành vi thiết kế, không phải lỗi); 0 drop giữa lượt phát; 0 bước lùi cùng playId. Số drop tuyệt đối (17–55) không so sánh được trực tiếp giữa các run vì trajDiag tích lũy reseeds của các play trước trong cùng phiên (J rep1 có bal-t1 3 attempts → nhiều play hơn). RESEED_MAX_BACKSTEP=4 giữ nguyên, không vi phạm.

### §5.3 est_err (exp-traj268)

- est_err (used) mean theo slot, B rep1: bal-t1 0,392 / bal-t2 0,76 / bal-t3 0,696 px; B rep2: 0,528 / 0,861 / 0,689 px. J rep1: bal-t1 0,836 / bal-t2 1,791 / bal-t3 1,465 px (n nhỏ: 4/6/6 frame); J rep2: 1,358 / 0,691 / 0,881 px. stab21-t3: J rep1 0,639 / J rep2 0,609 px.
- **delayMs = 0 ở mọi snapshot J** (no-delay base giữ nguyên); B delayMs 233–567 ms.
- Lưu ý chưa giải thích: J `applied@n_app=0` (box21=None, gauss=None) ở mọi slot, trong khi B applied@n_app=3–24 — exp-traj đếm "applied" theo nhãn khác khi delayMs=0; est_err (used) của J không tốt hơn B (0,6–1,8 px vs 0,4–1,2 px) nhưng MAE stab10 của J tốt hơn B 2,57 — **lợi ích của J không đến từ sai số ước lượng từng khung thấp hơn, mà từ việc ước lượng mọi khung (trackDelta cao hơn, quỹ đạo liên tục hơn)**. Giả thuyết này cần kiểm chứng thêm ở arm K, không kết luận vội.
- est_err stab21 ~0,6 px ở cả 2 arm (khớp 263–265).

## §6. (Không có điều tra postfix đợt này)

## §7. DECODE + W1 + reboot + disk quota — timeline đợt 268

### §7.1 Reboot #62 / #63 / #64 (chưa phán THẬT/KHÔNG — T2-268 phán (m), parent phán cuối)

- Boot lúc mở đợt: #242 (btime 1796837706 = 17:35:06Z, boot_id b062a815-f7c5-41fe-a1a7-28f72747e7d8 — kiểm chứng KHỚP brief; reboot #61 xảy ra ~45 s TRƯỚC khi đợt mở).
- **#62 (#242→#243, btime 1796838746 = 17:52:26Z, boot_id eece0fe8-2f72-4a80-8bfe-e564ed4eb88f; #242 sống 1.040 s)** — TRƯỚC S1; giết waiter DECODE v1 (bắt đầu 17:48:59Z) + wipe /tmp lần 1.
- **#63 (#243→#244, btime 1796840714 = 18:25:14Z, boot_id e2b6becf-568f-4d09-becc-7d4a8ee65a2b; #243 sống 1.968 s)** — TRONG cửa D1b; giết driver-268 của P3 giữa chừng + waiter DECODE v2 + waiter W1 v1 + wipe /tmp lần 2.
- **#64 (#244→#245, btime 1796841382 = 18:36:22Z, boot_id b7c32f06-5bfb-4639-8caf-2b2a8c5cbb52; #244 sống 668 s)** — TRONG cửa D1b; giết driver-268 lần 2 + waiter v3/v2 + wipe /tmp lần 3 (xóa cả nháp LIMITS, xem §0). **Boot hiện tại #245.**

### §7.2 Cửa DECODE-268 (P3-268 là thẩm quyền; waiter P1 đối chiếu)

- S1 mở 17:53:54Z (marker mtime cả 2 vị trí; P3 smoke khởi động lại sau #62).
- Driver-268 chạy 1 (17:57:34Z, boot #243): long OK 18:02:50Z, normal-a OK 18:10:47Z → bị #63 giết; trap driver gỡ marker 18:25:52Z = **GO GIẢ** (chỉ 2/5 pass).
- Driver chạy 2 (18:27:55Z, boot #244): long OK 18:33:18Z → bị #64 giết; trap gỡ marker 18:36:55Z = **GO GIẢ**.
- Driver chạy 3 (18:38:03Z, boot #245): long OK 18:43:07Z, normal-a OK 18:48:47Z, normal-b OK 18:56:41Z, normal-c OK 19:04:35Z, normal-d xong ~19:10Z → **GO THẬT 19:11:29Z** (5/5 audio-probe JSON tồn tại: smoke, long, a, b, c, d); waiter v4 báo gate CLEAR 19:12:13Z (debounce 60 s). Gate CLEAR xác minh lại 19:13:16Z trước B rep1. Mọi run đo đều chạy SAU GO thật.

### §7.3 W1-268

- Chưa mở tới 19:17:28Z (waiter W1 v3 đang chạy, PID 3215; decode waiter v4 PID 3213). Kiểm lại lúc nộp (20:03–20:06Z): **không còn marker W1-ACTIVE ở cả 2 vị trí** (`~/workspace/repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`) và gate268.sh CLEAR 20:06:04Z → W1 không mở trong suốt đợt đo của P1; không run nào bị abort do W1.

### §7.4 Sự cố exec session (không phải reboot)

- 19:27:00Z exec session chạy J1 lần 1 bị SIGTERM (exitSignal 15) đúng giữa seek phase — boot #245 vẫn sống, không có reboot tại thời điểm đó. Run dừng giữa chừng; J1 phải chạy lại toàn bộ (19:30:23Z). Dữ liệu main + FPS lần 1 chỉ còn trong biên bản live-poll (xem §2.3).

### §7.5 Disk quota

- Không kiểm quota đợt này (không có cảnh báo ENOSPC trong các run; P1 không phán ENOSPC).

## §8. Trạng thái cuối — source + dist

### §8.1 Source (đã khôi phục baseline, verify 19:57:56Z)

- `stabilizePreview.ts` dòng 676: `STABILIZE_NO_DELAY_I = false`; dòng 688: `STABILIZE_STRIDE1_J = false` — cả 2 cờ đã về false sau khi đo xong. Các file đổi trong đợt (giữ lại để stage): `apps/web/src/lib/stabilizePreview.ts` (cờ J + comment), `apps/web/src/preview.tsx` (import + hot-path stride), `apps/web/src/lib/stabilizePreview268P1.test.ts` (mới). Không file nào khác bị P1 đổi.

### §8.2 Dist — BUNDLE HIỆN TẠI LÀ QY2RDq0S (BxpVwgFl ĐÃ MẤT, xem §0)

- Build verify cuối từ baseline source (`/tmp/dist268-final-verify`, exit 0, 20:00:xxZ): `index-QY2RDq0S.js` 1.859.263 B, md5 `7e086c23e9f85cb70736fa73ef5fdf9d` — khớp byte-identical với staging bundle B 2 rep → build xác định từ source hiện tại.
- P1 KHÔNG copy dist trong bất kỳ run nào (COPY_DIST=0). Dist chung `~/workspace/repo-1/dist` hiện chứa QY2RDq0S là do đợt main-chat v4 build lại 17:48:36Z, không phải do P1.

## §9. Kiểm cuối (trên trạng thái source cuối — baseline đã khôi phục)

- **tsc:** exit 0 (verify-final268.log, 19:58Z; và 17:45:12Z trước S1 cũng exit 0).
- **Suite 245–268** (`run-tests268.sh`, 19:58–20:00Z): 239 dòng ok, **FAIL=1 — chỉ test 246** (timing: estimator tối ưu 64,5 ms vs full-search 98,4 ms → tỉ lệ 1,53× < 2×; cả 7 kiểm chức năng của test 246 đều PASS — khôi phục dịch chính xác 40/40). **Chạy lại test 246 riêng lúc 20:04:38Z (loadavg 2,03): 10/10 PASS** — lỗi do máy bận lúc chạy suite, không phải hồi quy code (code estimator không đổi trong đợt; chỉ thêm cờ + hot-path stride). Các test còn lại: 245, 247–256, 259–266, 268 đều PASS; test 268: 16/16 PASS.
- **vite build:** exit 0 (24,79 s), bundle QY2RDq0S md5 khớp staging bundle B (xem §8.2).
- **Click-test enhance-preview** (`clicktest-enhance-preview268-pipe.mjs`, 20:02–20:03Z): **8/8 PASS** — B0 setup, B1 denoise (blur 3,0 alpha ~0,486), B2 stabilize (pixel KHÔNG đổi — bỏ zoom giả), B3 tắt xem trước, B4 bật lại (zoom 1,023), B5 deinterlace, B6 preset Cân bằng, H9 0 lỗi trang. Lần chạy verify đầu exit 2 do kit bug `ROOT` (xem §1.3) — chạy lại với `P1_REPO` thì pass.
- Gate CLEAR 20:06:04Z trước khi ghi LIMITS.

## §10. Quyết chờ parent

- (a) **Arm J BÁC** (pooled stab10 16,9342, cách bar 1,93) — H1 vẫn mở.
- (b) **Arm K: (b) full-res estimate** (chưa thử) là ứng viên chính; (c) tăng MIN_TRACKED dự phòng. Parent quyết.
- (c) **Bundle:** quyết "GIỮ BxpVwgFl" ở (j)-266 không còn thực thi được (bundle đã mất, dist hiện QY2RDq0S). Parent quyết lại bundle giữ từ đợt 269.
- (d) **Hồi quy đối chứng static/seek qua biên v4** (static 2,29→4,20; seek +0,27…+0,42): cần điều tra trước khi tin so sánh tuyệt đối liên-đợt — giao T1-269 hoặc parent phán.
- (e) **FPS:** 0 clean run đợt 268; pooled 261–268 vẫn 0,85× (1 clean run). Không có kết luận mới về tỉ lệ FPS.
- (f) Reboot #62/#63/#64, CA, (m), ENOSPC: thuộc T2/T7/parent — P1 chỉ ghi nhận (§7.1).
- (g) J1 lần 1 bị SIGTERM giữa seek (§7.4) — số FPS 17,96 (cửa sổ yên nhất đợt) của lần 1 chỉ còn trong biên bản, không còn log đĩa; parent lưu ý khi dùng số này.
