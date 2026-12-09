# PHASE 9 — ĐỢT 258 — P1 (Editing Core) — LIMITS

**Luồng:** P1-258 — sửa gốc probe chết ở phase seek/denoise + chạy lại A/B time-33 vs frame-2, kết luận H1.
**Mở đợt:** 11:35:51Z 08/12/2026 (18:35:51 +07). **Hạn cứng:** 14:35:51Z. **Đóng P1:** ~13:20Z (trước hạn nộp sớm ~13:35:51Z).
**Boot:** #223 (btime 1796728219 = 11:10:19Z) lúc mở đợt; **reboot #43** (#223→#224, 11:42:49Z) giữa đợt — xem §7.
**Neo parent-257:** agg `docs/PHASE9_ROUND257_LIMITS.md` 95.228 B / `5c22c701`, ĐỢT SẠCH #38, (q) parent-257 = 49; r257 = 15/34/34/33; 204–257 = 678/3.013/2.829/2.785.
**KHÔNG PUSH.** Chỉ stage. Bundle cuối = frame-2 (xem §1).

## §1 — Kết quả (tóm tắt)

| Hạng mục | Kết quả |
|---|---|
| Probe sửa gốc (nhiệm vụ 1) | **LÀM — probe mới chạy xong 3/3 run, 0 lần chết ở seek/denoise.** Run A att4, B, C đều main 17/17 + seek 9/9 pass; merge 23 snaps, 26/26 cases, `partial=false` cả 3 run. Lần đầu tiên kể từ đợt 256 có A/B/C đầy đủ trong một đợt. |
| A/B/C MAE stab10 | **A time-33 = 17,89; B frame-2 = 18,86; C off = 15,85 — KHÔNG arm nào ≤ 15.** Đích MAE ≤ 15 KHÔNG ĐẠT ở cả 3 arm. |
| H1 (nhiệm vụ 2) | **VẪN MỞ — KHÔNG kết luận được.** Thứ tự arm đảo ngược so với đợt 256 (256: frame tốt hơn time 3,71; 258: time tốt hơn frame 0,97) và noise-control `none` lệch 3,44 > ngưỡng 0,5 → chênh lệch arm nhỏ hơn nhiễu đo. Xem §6. |
| FPS sạch (nhiệm vụ 2) | **KHÔNG ĐẠT ≥ 1,00×.** Run A SẬP (off 11,25 paints/s < 18, loại); B sạch 0,77×; C sạch 0,91×; trung bình sạch 0,84×. |
| `tracked=1` (nhiệm vụ 3) | **TÌM RA GỐC:** reseed muộn do nhãn frame giật lùi ±1–2 frame sau khi pause (bằng chứng trajDiag ở cả 3 run). Validity-gate retry thường cứu được; shaky1080/bal run B là ca duy nhất cả 3 attempt đều dính → INVALID. Xem §3. |
| Seek-compare (nhiệm vụ 4) | **TÁI HIỆN CHÍNH XÁC ở cả 3 arm: 5,7087 / 5,9985 / 6,2161** (so với 5,71/6,00/6,22 trước đây; Δ ≤ 0,004; byte-identical giữa các arm). |
| Quyết cuối (nhiệm vụ 5) | **GIỮ REVERT frame-2 (MODE="frame").** Không có bằng chứng mới đảo ngược quyết định đợt 256. Bundle cuối `index-CRvYlVlt.js` 1.811.983 B, md5 `5f134995b367bd5c2fdd30239df4fc2e` — **byte-identical với bundle cuối 256/257**. |
| Kiểm chứng cuối | **tsc exit 0; unit tests 145/145 PASS** (FAIL=0, 0 "not ok", `tests258.log`); **click-test 8/8 PASS** trên bundle cuối frame (13:15:33Z, `headed/p1-headed-report.json`, cả 8 case `ok=true`). H9 0 lỗi trang ở cả 3 probe + click-test. |
| Vi phạm gate | **2 lần ghi dist vào trong cửa đo (trung thực — xem §7):** att1 run A ghi dist trong DECODE (11:47:04Z); att3 run A ghi dist trong W1 (12:26:27Z). Cả 2 lần probe đều từ chối chạy nhờ gate riêng; `run258.sh` đã sửa 12:27:26Z (kiểm gate TRƯỚC khi copy dist); att4 chạy sạch. |

**Bundle từng arm (staging build, `npm run build -- --outDir /tmp/dist258-runX`):**

| Run | MODE | Bundle | Kích thước | md5 |
|---|---|---|---|---|
| A | time-33 | `index-DADCQ5Ks.js` | 1.812.256 B | `6d3aec53dc0e029341b848e8377afc7c` |
| B | frame-2 | `index-CRvYlVlt.js` | 1.811.983 B | `5f134995b367bd5c2fdd30239df4fc2e` |
| C | off | `index-CmzBH1Ly.js` | 1.811.803 B | `2aea9a2898ed21af36567662aede8cba` |
| **Cuối** | **frame-2** | `index-CRvYlVlt.js` | 1.811.983 B | `5f134995b367bd5c2fdd30239df4fc2e` (byte-identical 256/257) |

**MAE stab10 (3 thời điểm t1/t2/t3, xem §5 đầy đủ):** A 16,85/22,08/14,73 → **17,89**; B 15,82/21,96/18,80 → **18,86**; C 18,44/15,51/13,59 → **15,85**.
**FPS sạch:** B 0,77×; C 0,91×; A loại (sập). **Seek-compare:** 5,7087/5,9985/6,2161 (cả 3 arm giống hệt).

## §2 — Code đổi

**Không đổi code sản phẩm nào ngoài 1 dòng const MODE** (flip time → frame → off → frame; đầu và cuối đợt đều `MODE="frame"` nên file nguồn cuối đợt **byte-identical với đầu đợt**). Mọi sửa đợt này nằm ở **kit đo** (`hidden_files/round258-p1/`).

### 2.1 Sửa gốc probe — `probe-258-p1-parity.mjs` (nhiệm vụ 1)

(a) **Timeout cho MỌI `await cdp.evalJs`:** `CDP.send` nhận timeout theo từng lệnh (mặc định 15 s; PLAY_TO 150 s; SNAP 60 s; raw-wait 10 s/lần lặp) và reject ngay nếu WebSocket không OPEN; thêm `alive()`; `waitFor` kiểm aliveness mỗi lần lặp. Lỗi PLAY_TO/STATE_FN được bọc với thông báo rõ. **Raw-wait có ngân sách tổng 25 s** và throw sau 3 lần eval lỗi liên tiếp — trực tiếp chặn kiểu treo 17 phút của attempt 5 đợt 257 (60 lần lặp × 60 s trên CDP đã chết).
(b) **Manifest tăng dần:** helper `buildManifest`/`saveManifest`; `saveManifest(true)` sau **mỗi snapshot** và sau mục FPS; `saveManifest(false)` cuối cùng; khối catch ghi lại manifest dở dang kèm lỗi. Kill lặng (SIGKILL) không còn mất dữ liệu đã chụp.
(c) **Điều tra Chrome chết ở seek (xem §3):** crashpad `.dmp` ghi lỗi ở 09:52:56Z (att3-257) và 10:23:35Z (att5-257), cả 2 đều trong phase seek, cả 2 đều fail vì EDQUOT; `vkCreateInstance failed` chỉ là nhiễu lúc khởi động (xuất hiện cả ở attempt sống); không có bằng chứng OOM đọc được trong dmesg/journal. Áp lực bộ nhớ là yếu tố góp phần khả dĩ (máy lúc mở đợt: Mem 7.997M, dùng 6.254M, trống 215M, swap 281M/1.023M đã dùng, loadavg 4,06 — nhiều luồng đợt 258 chạy song song).
(d) **Tách phase seek/denoise ra khỏi probe chính:** env `P1_258_PHASE=main|seek|all` + `P1_258_SCRATCH`; main = shaky played + FPS + static (số MAE H1); seek = denoise/deinterlace/comb-seek/1080; **mỗi phase chạy Chrome mới tinh riêng**. Kết quả: cả 3 run đều qua seek 9/9 — phase tách đã loại được kiểu chết của đợt 257 (5/5 attempt chết ở seek khi chạy chung một Chrome).
(e) **Chẩn đoán `tracked=1`:** `trajDiag` cho **mỗi attempt** (không chỉ snapshot được chọn): đọc 40 entry cuối của trajectory-log qua các playId, đếm reseed (framesTracked tụt hoặc đổi playId), ghi frameIdx gap + playId + tail. `trajReseeds` cho snapshot được chọn giữ nguyên.

### 2.2 Sửa kit khác

- **TMPDIR — bug do chính P1-258 gây ra, đã sửa trong đợt:** lần đầu chuyển TMPDIR sang `HF/chrome-tmp` (trên đĩa, tránh /tmp tmpfs 512M) làm Chrome FATAL `Socket path too long` (giới hạn socket Unix ~107 ký tự; đường dẫn HF quá dài) → run A att2 chết ở "không lấy được page target CDP". Sửa sang đường dẫn đĩa ngắn `/home/hatch/workspace/chrome-tmp-258` (socket ~79 ký tự); đã xóa thư mục HF `chrome-tmp` cũ. Probe + click-test đều dùng TMPDIR ngắn từ đó về sau.
- **`merge-258-p1.mjs` (mới):** gộp manifest main + seek thành `headed-parity/probe-258-p1-parity-results.json`, copy `.rgb`, tính lại skipSummary/validity; merge main-only cho `partial=true`. Đã test bằng manifest giả trong `/tmp/merge-test` (main+seek gộp đúng 5 snaps; main-only gộp 3 snaps `partial=true`; đã dọn thư mục test).
- **`run258.sh` (viết lại):** `<RUN=A|B|C> [PHASES=all|main|seek]` — kiểm gate trước flip, sau verify, **và sau build**; **staging build** (`npm run build -- --outDir /tmp/dist258-run$RUN`; tsc là `noEmit` nên không ghi gì) rồi kiểm gate lại, rồi copy stage → `dist/` bằng `cp -r` overlay (cố tình **không** `rm -rf dist`, vì `dist/` chứa file `__c5-headed-47c5-*` của luồng khác); chỉ xóa `index-*.js/css` cũ khác bundle mới; retry giữ lại thư mục run cũ thành `headed-parity-run$RUN-retryN`; xóa scratch của phase sẽ chạy trước để manifest/rgb cũ không bị merge nhầm; bỏ seek nếu main lỗi; rồi merge → compare → exp-traj → đổi tên thành `headed-parity-run$RUN` → xóa `chrome-userdata` → compare-seek cho run đó. **Sửa 12:27:26Z (sau att3): chuyển kiểm gate sau-build lên TRƯỚC khi copy dist** — xem §7 vi phạm #2.
- **`means-258-p1.py` — sửa bug trong đợt:** `load_run` dùng `row["mae"]` → crash `KeyError: 'mae'` ở run B vì compare ghi hàng INVALID (`shaky1080/bal`, `valid=false`) **không có khóa `mae`**. Sửa thành `row.get("mae")` (None → `mean()` đã lọc None). Đây là lần đầu means gặp hàng INVALID (đợt 256 mọi hàng đều valid).
- **`wait-decode258b.sh`:** sửa timeout từ 10:00Z cũ (đợt 256) thành **14:30:00Z**.
- **`tmp-data/`:** `exp-traj` lần đầu lỗi vì thiếu `tmp-data/gt-offsets-720.json` (`tmp-data/` có ở round256-p1 nhưng không có ở round257-p1) → đã copy `tmp-data/` từ round256-p1 sang round258-p1 rồi chạy lại exp-traj cho run A (exit 0). GT dùng chung từ đợt 256, không đổi.

### 2.3 Không đổi

- Không sửa `stabilizePreview.ts` ngoài dòng MODE; không sửa `preview.tsx`, hook, hay bất kỳ code sản phẩm nào khác. Không sửa aggregate §14.2, MEMORY.md, HEARTBEAT.md. Không push.

## §3 — Chẩn đoán

### 3.1 `tracked=1` — TÌM RA GỐC (nhiệm vụ 3)

Cơ chế (đọc code `stabilizePreview.ts`): `framesTracked = StabilizeTrajectory.history.length`; trajectory **reseed về 1 entry** khi `effFrameIdx <= prevFrameIdx`, hoặc gap > 60 frame, hoặc đổi clip/src key, hoặc `prevLuma` null. `trajDiag` mới (mỗi attempt) cho bằng chứng quyết định: **reseed muộn do nhãn frame giật lùi ±1–2 frame sau khi pause**.

Bằng chứng (tail trajectory: `f` = frameIdx, `tr` = framesTracked, `p` = playId):

- **Run B, stab10@3 att1:** drop `frameIdx 97 ← prev 98, gap -1, playId 5`; tail `[{f:92,tr:22,p:4},{f:98,tr:23,p:4},{f:97,tr:1,p:5}]` — trajectory leo lên 23 rồi **một tick duy nhất** có effFrameIdx 97 ≤ prev 98 → reseed về 1.
- **Run B, shaky1080/bal att2/att3:** `67←69 gap -2`, `66←67 gap -1` — cả 3 attempt đều dính jitter → INVALID (tracked 4, rồi 1, rồi 1).
- **Run C, stab6 att1:** reseed `gap -1` (`f:63←64`, playId 2), tail `[{f:63,tr:50,p:1},{f:64,tr:51,p:1},{f:63,tr:1,p:2}]` — trajectory 51 bị xóa bởi 1 bước lùi.
- **Run C, stab21@1 att1:** reseed `gap -2` (`f:43←45`); **bal@2 att1+att2:** reseed `gap -1` hai lần liên tiếp (`f:67←68`), att3 mới thoát.
- **Run C, stab21@2 att1:** reseed `gap -1` ở tail (`{f:60,tr:1,p:14}` sau `{f:61,tr:23,p:13}`).
- Gap lớn −32/−43/−60/−67/−68/−83/−99/−100/−104 ở đầu play là **bình thường** (play mới từ frame 0, đổi playId) — không phải lỗi. Chỉ các gap **−1/−2 giữa play** mới là jitter gây hại.

Giải thích: sau khi PLAY_TO_FN pause, `currentTime` của video element giật ±1–2 frame giữa các tick (rVFC/label ct-fresh flip-flop) và **bất kỳ bước lùi nào cũng xóa toàn bộ trajectory**. Validity-gate retry thường cứu được (mọi snapshot `tracked=1` ở run A và hầu hết ở B/C đều được cứu ở attempt sau); trường hợp xấu nhất là shaky1080/bal run B (1080p, tick chậm) cả 3 attempt đều dính jitter → INVALID.
**Đề xuất sửa (CHO ĐỢT SAU, không làm đợt này vì sẽ làm mất hiệu lực A/B):** dung sai bước lùi ±1–2 frame thay vì reseed ngay, hoặc chỉ reseed khi bước lùi vượt ngưỡng. Xem §8.

### 3.2 Vì sao Chrome chết ở seek đợt 257 — kết luận điều tra

- Crashpad `.dmp` ghi lỗi ở 09:52:56Z (att3) và 10:23:35Z (att5), cả 2 trong phase seek, cả 2 fail vì **EDQUOT** (hết quota đĩa) nên không có dump để đọc.
- `vkCreateInstance failed` là nhiễu khởi động (xuất hiện cả ở attempt sống, cả ở phase played) — **không phải nguyên nhân**.
- Không có bằng chứng OOM đọc được (dmesg/journal). Áp lực bộ nhớ là yếu tố góp phần khả dĩ: máy mở đợt đã 6.254M/7.997M đã dùng, swap 281M/1.023M, loadavg 4,06.
- **Bằng chứng thực nghiệm đợt 258:** tách phase seek ra Chrome riêng + timeout mọi eval + manifest tăng dần → **0 lần chết ở seek trong 3/3 run** (seek 9/9 cả 3 run; main 17/17 cả 3 run). Không thể phân biệt "tách phase" hay "timeout/manifest" là yếu tố quyết định — cả 3 sửa đi cùng nhau — nhưng tổ hợp này đã chặn được kiểu chết của đợt 257. Không chạy lại attempt kiểu cũ (5/5 fail cùng phase) như đã hẹn.

### 3.3 Chất lượng đo — nhiễu chiếm ưu thế ở slot played

- **rawCt == targetT chỉ 8/23 (A), 8/23 (B), 9/23 (C):** overshoot 0,1–0,8 s do máy chậm; compare dùng displayed frame nên MAE vẫn tính đúng frame, nhưng **mỗi snapshot lấy mẫu một thời điểm khác nhau với trạng thái trajectory khác nhau** → MAE slot played biến động lớn theo thời điểm.
- **Raw-wait cạn ngân sách 25 s:** run C hầu hết snapshot đều `CẢNH BÁO raw-wait ... hết ngân sách 25s, rawCt chưa về` (vd `ct=2.067 ≠ playhead 2`, `ct=3.5 ≠ playhead 3`) — `currentTime` không settle về target trong 25 s trên máy tải nặng. Ngân sách mới chặn được treo vô hạn, nhưng **slowness gốc của currentTime-settling vẫn còn** (nợ §8).
- **Estimator chính xác, MAE ~18 đến từ nơi khác:** exp-traj est_err 720p mean 0,36–0,82 px (C: stab21-t2 0,731, t3 0,438; bal-t1 0,802, t2 0,711, t3 0,584); shaky1080/bal (A) est_err mean 2,017 max 7,685, drift lớn, delayMs 1233. **rVFC callbacks CÓ chạy** (rvfcCb 175–673 tùy slot) — bác bỏ giả thuyết đợt 257 rằng 0 callback.
- **Skip:** skipDelta mục FPS: A=2 (rfN 41, trackCalls 38), B=26 (rfN 82, trackCalls 53), C=0 (rfN 123, trackCalls 119, off nên không có gate). Tương quan với mật độ paints (A 9,70/s → ít skip; B 16,14/s → nhiều skip) — khớp phát hiện đợt 257 (skip tăng theo mật độ paint). Lưu ý: **gate skip vẫn kích hoạt ở MODE=frame khi paints dày** (B skippedDelta=26), không riêng MODE=time.
- **Slot không phụ thuộc stride byte-identical cả 3 arm** (static 2,29; noisy 5,25; deint 2,40; comb 6,00; seek-compare 5,7087/5,9985/6,2161) — pipeline seek/deterministic ổn định tuyệt đối; nhiễu chỉ nằm ở slot played.

## §4 — FPS

| Run | Arm | off (paints/s) | stab10 (paints/s) | bal (paints/s) | stab/off | bal/off | Trạng thái |
|---|---|---|---|---|---|---|---|
| A | time-33 | 11,25 | 9,70 | 3,89 | 0,86× | 0,35× | **SẬP** (off < 18) — tỉ lệ không dùng được |
| B | frame-2 | 20,84 | 16,14 | 13,95 | **0,77×** | 0,67× | SẠCH |
| C | off | 28,13 | 25,59 | 15,63 | **0,91×** | 0,56× | SẠCH |

- **Đích FPS sạch ≥ 1,00×: KHÔNG ĐẠT.** Trung bình tỉ lệ sạch (2/3 run sạch) = **0,84×**; pooled paints/s cả 3 run: off 20,07 / stab10 17,14 / bal 11,16 → stab/off 0,85× (trung bình tỉ lệ từng run 0,85×), bal/off 0,56×.
- **Yếu tố gây nhiễu load máy:** off paints/s biến động rất lớn giữa các run — 11,25 (A) → 20,84 (B) → 28,13 (C) — theo đúng loadavg trước mục FPS: A 2,74/3,10/2,57; B (không ghi, trung bình); C 0,84/1,33/1,75 (máy đã yên lúc 13:09Z). Tỉ lệ stab/off là thước đo đúng (đã chuẩn hóa theo off cùng run), và nó vẫn < 1 ở cả 2 run sạch.
- So với đợt 257 (2 run sạch 1,03×/0,95×, trung bình 0,99×): **FPS đợt 258 tệ hơn** (0,77×/0,91×). Không có run A sạch đợt này để so sánh trực tiếp time vs frame về FPS.
- Profile renderFrame (ms/tick): run C — off mean 6,31 (median 5,1, n=141); stab mean 13,6 (median 11,2, n=123); bal mean 21,46 (median 20, n=80). Tracking stab 5,95 ms/lần (n=119) vs bal 6,51 ms/lần (n=79). Tách 253 stab10 (C): capture 1,26 + search 4,73 + ring 2,04 + offscreen 0 + draw 0,58 + held 4,95 ms/lần.

## §5 — MAE

MAE stab (shaky720, 3 thời điểm t1/t2/t3), blur-half bật cả 3 arm. `means-258-p1.py` tính tự động từ compare JSON.

| Slot | A time-33 | B frame-2 | C off |
|---|---|---|---|
| **stab10** (t1/t2/t3) | **17,89** (16,85/22,08/14,73) | **18,86** (15,82/21,96/18,80) | **15,85** (18,44/15,51/13,59) |
| stab15 (t1/t2/t3) | 18,19 (15,42/19,75/19,41) | 10,98 (5,60/15,68/11,67) | 13,06 (11,19/18,05/9,93) |
| stab21 (t1/t2/t3) | 18,01 (18,99/18,13/16,93) | 15,11 (16,72/15,26/13,37) | 18,85 (24,85/11,18/20,52) |
| stab9v (gộp 9 giá trị) | 18,03 | 14,99 | 15,92 |
| bal (t1/t2/t3) | 19,53 (22,98/16,68/18,94) | 15,66 (18,39/14,29/14,31) | 19,08 (17,72/20,01/19,50) |
| none | 18,19 | 14,75 | 14,75 |
| stab6 | 17,03 | 23,92 | 19,71 |
| static720/stab10 | 2,29 | 2,29 | 2,29 |
| noisy720/d05 | 5,25 | 5,25 | 5,25 |
| noisy1080/d05 | 4,81 | 4,81 | 4,81 |
| interlaced720/deint0 | 2,40 | 2,40 | 2,40 |
| comb720/deint-d05 | 6,00 | 6,00 | 6,00 |
| shaky1080/bal | 26,77 | **INVALID** (3 attempt: tracked 4/1/1) | 18,20 |
| stab15-vs-stab20 (alias) | 17,94 | 15,77 | 18,28 |
| stab21-vs-stab20 (alias) | 17,89 | 15,59 | 17,64 |

- **Chênh lệch arm (stab10):** B−A = +0,97 (18,86−17,89); C−A = −2,04; C−B = −3,01. Chênh lệch arm lớn nhất (3,01) **nhỏ hơn** spread của noise-control `none` (3,44) — xem §6.
- **Cảnh báo outlier:** B stab15-t1 = **5,60** (A 15,42; C 11,19) và C stab21-t1 = **24,85** (A 18,99; B 16,72) — dao động ±7–9 giữa các arm trên cùng một slot/thời điểm, trong khi slot deterministic giống hệt nhau. Đây là nhiễu lấy mẫu (rawCt overshoot + trạng thái trajectory khác nhau), không phải hiệu ứng arm.
- **Seek-compare (cả 3 arm giống hệt):** comb720/deint-d05 seek1/2/3 = **5,7087 / 5,9985 / 6,2161** (RMSE 10,98/12,48/13,35; interior 6,12/6,51/6,74). Tái hiện 5,71/6,00/6,22 với Δ ≤ 0,004.
- **So với đợt 256:** MAE stab10 A 20,70 / B 16,99 / C 17,14. Đợt 258: A 17,89 / B 18,86 / C 15,85 — **thứ tự arm đảo ngược** (frame tốt nhất 256 → tệ nhất 258).
- **Kết quả theo thời điểm:** t2 luôn tệ nhất ở cả A (22,08) và B (21,96) cho stab10; t1/t3 đảo chiều giữa các arm — thêm bằng chứng rằng thời điểm lấy mẫu (trạng thái rung của frame đó) chi phối MAE nhiều hơn arm.

## §6 — H1: time-stride có phải nguyên nhân hồi quy 255 không?

**KẾT LUẬN: H1 VẪN MỞ — không kết luận được theo cả hai hướng.**

1. **Thứ tự arm không nhất quán giữa các đợt:** đợt 256 frame tốt hơn time 3,71 (20,70 → 16,99); đợt 258 time tốt hơn frame 0,97 (17,89 → 18,86). Một hiệu ứng thật phải giữ dấu qua 2 đợt độc lập.
2. **Noise-control FAIL:** slot `none` (không phụ thuộc stride) lệch giữa các arm: A 18,19 / B 14,75 / C 14,75 → **spread 3,44 > ngưỡng 0,5** (quy tắc của `means-258-p1.py`: lệch > 0,5 thì pipeline không ổn định, chênh lệch arm chưa kết luận được). Các slot control khác spread 0,00 — nhiễu tập trung ở slot played (rawCt overshoot + trajectory state), đúng nơi MAE arm được đo.
3. **Chênh lệch arm nằm trong nhiễu:** |Δ| lớn nhất giữa các arm (stab10 C−B = 3,01) nhỏ hơn spread noise-control (3,44). Không có arm nào ≤ 15; arm tốt nhất (C off, 15,85) vẫn trên đích và C không phải ứng viên sản phẩm (tắt hẳn estimator).
4. **Bằng chứng phụ không ủng hộ time-stride là thủ phạm duy nhất:** B (frame) có stab9v tốt nhất (14,99) và alias stab15/stab21 tốt nhất (15,77/15,59); A (time) có stab10 tốt hơn B nhưng stab9v tệ nhất (18,03). Không có mẫu nhất quán nào cho thấy time-stride làm tệ MAE.

**Quyết cuối: GIỮ REVERT frame-2 (MODE="frame").** Quyết định đợt 256 đứng nguyên vì không có bằng chứng mới đảo ngược nó; frame là incumbent an toàn (bundle đã byte-identical qua 3 đợt). **H1 chỉ đóng được khi pipeline đo ổn định trước** — xem nợ §8: sửa currentTime-settling/raw-wait rồi chạy lại A/B, hoặc tăng số lần lặp để trung bình hóa nhiễu lấy mẫu.

## §7 — Cửa đo / sự cố

**Timeline P1-258 (Z 08/12):** mở đợt 11:35:51 → kiểm gate CLEAR 11:42:04 → **reboot #43 11:42:49** → run A att1 11:46:05–11:47:07 (vi phạm #1 + probe từ chối) → DECODE 11:46:30–12:21:45 → att2 12:21:51–12:24:05 (bug socket-path) → att3 12:25:00–12:26:27 (vi phạm #2) → sửa `run258.sh` 12:27:26 → att4 12:29:14–12:43:09 **THÀNH CÔNG** → run B 12:44:25–12:56:46 **THÀNH CÔNG** → W1 #2 ~12:56–13:00:19 (chặn compare-seek B + lần chạy C đầu) → run C 13:00:19–13:12:15 **THÀNH CÔNG** → compare-seek B chạy lại 13:00:45 (exit 0) → flip về frame + rebuild 13:12:53–13:13:25 (md5 khớp) → tests 13:13:35 → click-test 8/8 13:15:33 → LIMITS viết ~13:18Z.

- **Reboot #42 (#222→#223, 11:10:19Z):** xảy ra SAU khi worker kiểm 11:04:50Z và TRƯỚC khi parent đóng đợt 257 lúc 11:19:02Z; §14.2-257 của parent không nhắc tới #42. Đợt 258 chạy trên boot #223 từ lúc mở.
- **Reboot #43 (#223→#224, 11:42:49Z; boot mới btime 1796730169, boot_id `246141d5-b95c-43b6-84c9-afc1d1fd7c54`):** xác minh độc lập qua `/proc/stat` (btime 1796730169 = 11:42:49Z). **Không attempt P1 nào chết theo #43:** attempt run A đầu tiên chạy 11:46:05Z (sau #43); waiter DECODE chạy 11:47:42Z (sau #43); không có tiến trình P1 dài hạn nào tồn tại lúc 11:42:49Z. Bằng chứng còn nguyên sau reboot (mtime file kit: probe 11:45:09Z, merge 11:45:16Z, run258.sh 11:47:39Z; compare script 11:39Z; run-A.log 153 dòng bao cả 2 attempt đầu; build258-runA.log 12:22:30Z). **Wipe /tmp lần 4 CHƯA XÁC NHẬN** (`/tmp/round258-p1/vite.p1.config.mjs` còn, nhưng probe viết lại file này mỗi lần chạy nên không chứng minh được). Hạn cứng không đổi 14:35:51Z.
- **DECODE window:** ~11:46:30–12:21:45Z (~35 phút; GO thật 12:21:45Z sau khi marker vắng 60 s liên tục). Waiter `wait-decode258b.sh` chạy 11:47:42Z.
- **W1 #1:** ~12:25:04–~12:29 (~4 phút). **W1 #2:** ~12:56–13:00:19Z (~4 phút; gate CLEAR 13:00:19Z sau 9×20 s chờ).
- **VI PHẠM GATE #1 (att1 run A, 11:46:05–11:47:07Z):** flip MODE lúc gate CLEAR 11:46:05Z; **DECODE-MEASURING lên lúc 11:46:30Z giữa build ~90 s**; dist được ghi lúc 11:47:04,8Z **trong cửa DECODE**. Lúc đó `run258.sh` chưa có kiểm gate sau-build nên không chặn được. Probe từ chối chạy đúng nhờ gate riêng lúc mở (11:47:05Z `HARNESS LỖI: GATE-258 BLOCKED luc mo dau`, exit 2); merge/compare lỗi vì thiếu manifest (đúng, không có dữ liệu giả). **VI PHẠM #2 (att3 run A, 12:25:00–12:26:27Z):** flip lúc gate CLEAR 12:25:00Z; **W1-ACTIVE lên lúc 12:25:04Z giữa build**; bản `run258.sh` lúc đó chạy kiểm gate sau-build **SAU khi copy dist** nên dist vẫn được ghi lúc 12:26:27Z trong W1 (kiểm gate sau đó mới chặn probe — probe không chạy). Đã sửa `run258.sh` lúc 12:27:26Z: kiểm gate sau-build chuyển lên **TRƯỚC khi copy dist**; att4 (12:29:14Z) chạy sạch với thứ tự mới. Ghi trung thực cả 2 lần; dist vi phạm đã bị ghi đè bởi bản att4 sạch (cùng bundle time, cùng md5 `6d3aec53`) rồi sau đó bởi frame/off/cuối. Bản thân thao tác flip (sed 1 dòng const) ở cả 2 attempt đều xảy ra **trước khi marker lên** nên không vi phạm; vi phạm nằm ở bước copy dist.
- **Run A att2 (12:21:51–12:24:05Z):** build OK nhưng probe main lỗi 12:24:03Z "không lấy được page target CDP" — Chrome FATAL `Socket path too long` do bug TMPDIR-trong-HF của P1 (xem §2.2); đã sửa sang `/home/hatch/workspace/chrome-tmp-258` ngay sau đó.
- **Run C lần chạy đầu (12:57:32Z):** bị chặn ngay từ đầu bởi W1 #2 (`RUN C GATE BLOCKED — DUNG`); chờ gate (9×20 s) rồi chạy lại 13:00:19Z, thành công.
- **compare-seek run B lần đầu (12:56:46Z):** exit=1 `GATE-258 BLOCKED — marker hien: .../repo-1/W1-ACTIVE` (W1 #2). MAE seek của B đã có trong `compare-258-p1-results.json` (giống hệt A) nên không mất dữ liệu; đã chạy lại 13:00:45Z sau khi gate clear, exit 0, ghi `compare-258-p1-seek-runB-results.json` (5,7087/5,9985/6,2161).
- **Máy tải nặng suốt đợt:** nhiều luồng đợt 258 chạy song song (T9 sampler, T1/T56 parity harness, tsc, npm build). Loadavg lúc mở đợt 4,06; trước FPS run A 2,74/3,10/2,57; trước FPS run C 0,84/1,33/1,75. Đây là một phần nguyên nhân overshoot rawCt và FPS sập ở run A.
- **Disk/quota:** không có EDQUOT/ENOSPC mới đợt này. `chrome-userdata` đã xóa sau mỗi run (A/B/C) và sau click-test (23M) để tiết kiệm quota.

## §8 — Nợ

1. **H1 VẪN MỞ (nợ lớn nhất):** cần pipeline đo ổn định trước khi kết luận. Ưu tiên đợt sau: (i) sửa currentTime-settling/raw-wait (vd chờ `seeked` event thay vì poll currentTime; hoặc tăng ngân sách raw-wait có chọn lọc); (ii) chạy lại A/B với nhiều lần lặp hơn để trung bình hóa nhiễu lấy mẫu; (iii) giữ nguyên noise-control `none` làm cổng (spread phải ≤ 0,5 mới kết luận được arm).
2. **`tracked=1` — sửa gốc đề xuất (chưa làm):** dung sai bước lùi ±1–2 frame thay vì reseed ngay, hoặc chỉ reseed khi bước lùi vượt ngưỡng. Cần đợt riêng vì thay đổi hành vi estimator → làm mất hiệu lực A/B nếu làm chung. Bằng chứng đầy đủ ở §3.1.
3. **FPS sạch < 1,00× ở cả 2 run sạch (0,77×/0,91×):** đích FPS chưa đạt; cần đo lại khi máy yên + xem lại chi phí renderFrame stab (13,6 ms/tick mean) và bal (21,46 ms/tick).
4. **Raw-wait cạn ngân sách 25 s thường xuyên (đặc biệt run C):** `currentTime` không settle về target — cần chẩn đoán riêng (seek event? video element bị throttle khi tab nền?).
5. **Skip gate vẫn kích hoạt ở MODE=frame khi paints dày (B: skippedDelta=26 ở mục FPS):** cần xác nhận cơ chế (gate wall-dt không phân biệt mode) trước khi dùng skipDelta làm bằng chứng phân biệt arm.
6. **Race marker lên giữa build ~90 s:** staging build + kiểm gate sau-build đã giảm thiểu (chỉ còn copy dist là bước ghi duy nhất sau kiểm gate, cửa sổ race < 1 s), nhưng 2 vi phạm đợt này cho thấy marker vẫn có thể lên đúng lúc build — đợt sau nên kiểm gate **ngay trước copy** (đã làm từ 12:27:26Z) và giữ nguyên.
7. **EDQUOT/quota đĩa 75G/76G (từ đợt 257):** dọn/tăng trước đợt sau; crashpad dump đợt 257 đã mất vì EDQUOT nên không chẩn đoán được sâu hơn.

## §9 — Stage

**3 cờ nộp (đợt này):**

1. `docs/PHASE9_ROUND258_P1_LIMITS.md` — file này.
2. `docs/PHASE9_ROUND258_P1_LIMITS.md.done` — 0 B.
3. `~/workspace/repo-1-push/paths-loop/phase9-round258-p1.txt` — NUL-delimited, trailing NUL, chỉ 2 file cờ trên (theo quy ước đợt 257: P1 không đổi file nguồn nào — MODE đầu/cuối đợt đều `frame`, bundle cuối byte-identical 256/257 — nên paths chỉ liệt kê 2 cờ).

**Kit/bằng chứng (không stage, chỉ tham chiếu):** `hidden_files/round258-p1/` — `probe-258-p1-parity.mjs`, `run258.sh`, `merge-258-p1.mjs`, `compare-258-p1.mjs`, `compare-258-p1-seek-run{A,B,C}.mjs`, `exp-traj258.py`, `means-258-p1.py`, `skip-258-p1.py`, `gate258.sh`, `wait-decode258b.sh`, `run-tests258.sh`, `clicktest-enhance-preview258-pipe.mjs`, `tmp-data/` (copy từ round256-p1), `headed-parity-run{A,B,C}/` (manifest, compare JSON, exp-traj, 23 `.rgb` mỗi run), `run-{A,B,C}.log`, `build258-run{A,B,C}.log`, `build258-final.log`, `tests258.log`, `headed/p1-headed-report.json` + 6 PNG snapshot click-test, `means` output đầy đủ trong log chạy.

**Trạng thái cuối đợt:** source `MODE="frame"` (dòng 283 `stabilizePreview.ts`); `MIN_INTERVAL_MS=33`; `BLUR_HALF_RES=true`; `LABEL_FORCE=null`; dist bundle cuối `index-CRvYlVlt.js` 1.811.983 B md5 `5f134995b367bd5c2fdd30239df4fc2e`; tsc exit 0; unit 145/145; click-test 8/8. **KHÔNG PUSH.**
