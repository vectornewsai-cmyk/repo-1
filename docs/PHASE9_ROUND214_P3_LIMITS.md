# PHASE 9 — ROUND 214 — P3 (DECODE / R2) LIMITS

- Đợt: 214 (mở lượt cron 18:35 +07 29/11/2026, run 225). Editing Core, đợt thứ 24 theo hướng mới — Audio Mixer.
- Luồng: P3 — DECODE/R2: triển khai sàn J 15 s + nguyên nhân partial-decode chậm.
- Quyết nguồn duy nhất: aggregate-213 `docs/PHASE9_ROUND213_LIMITS.md` (59.278 B, md5 `c938be81`), §14.2 do parent viết trực tiếp, lượt handoff 18:15 +07 29/11/2026, run 224. §14.2-213 SẠCH, lần sạch thứ 15; tổng điền sẵn GIỮ 23.
- Quyết áp dụng: **(o2)** TĂNG sàn J 12 s → 15 s (`preloadSec = min(25, max(15, 3×lastDecodeSec + 1))`), hệ số 3× GIỮ NGUYÊN; vạch cảnh báo: vọt >7,5× thì cả sàn 15 s cũng mỏng sau decode 2 s. **(j3)** luật cụm drift thử ngưỡng ≤15 cụm/pass = ĐẠT trong 3 đợt (214–216), luật cũ (≥1 cụm = CHƯA) giữ làm dự phòng; P3-214 phải nêu rõ ngưỡng RMS=0 trong LIMITS. **(r)** P3-214: triển khai sàn J 15 s + nguyên nhân partial-decode chậm + nêu rõ ngưỡng RMS=0.
- Bundle đo live: `index-B1Jbdgz2.js` (vite build PASS 18,11 s). Video đo: `tmp-round195-p3/longA-300s-gop300-720p.mp4` (300 s, GOP 300, 720p).
- Boot: **#150** (btime 10:33:17Z, boot_id `73d18d5a-5c7c-4352-81da-7b7c6dcfaa17`) cho pass long/a/b; **REBOOT giữa đợt 12:27:25Z** → **#151** (boot_id `24427582-62ec-4be4-8cdb-7c208897f4f9`) cho pass c/d (xem §10).
- Cờ: 12:53Z. Hạn cứng 14:35:51Z 29/11/2026.

## 1. Việc làm

### 1.1 Code — sàn J 15 s (production)

- `apps/web/src/lib/reverseAudioWiring.ts`: `REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC` **12 → 15**. Công thức giữ nguyên: `preloadSec = min(25, max(15, 3×lastDecodeSec + 1))`. Comment/docstring cập nhật: ghi rõ quyết (o2)-213, lý do (J12 offline 0/78 trượt nhưng biên nhỏ nhất chỉ 1,016 s; vọt max 6,61× lần đầu vượt ngưỡng 4×), và vạch cảnh báo >7,5×.
- `apps/web/src/lib/reverseAudio207P3.test.ts`: cập nhật sang sàn 15 (thêm biên 4666 → 15, 4667 → 15,001; 3875/3747 nay về sàn 15).
- `apps/web/src/lib/reverseAudio214P3.test.ts` (mới, 5 test): hằng sàn = 15; biên sàn (14,999 → 15; 15,001 → 16,003); bao phủ các ca vọt xấu nhất đã quan sát (decode-trước 2 s + vọt 7,5× = 15 s → đúng sàn; decode-trước 6,691 s → 21,073 s); 3× + trần 25 s không đổi; wiring trigger đúng mép 15 s.

### 1.2 Kiểm chứng

- Suite đầy đủ **17 file, 139/139 PASS trong một lần chạy** (12:52:11Z, `run-suite214.sh`): reverseAudio 192–207P3 + 213P3 (4/4) + 214P3 (5/5) + reversePlayback (10/10) + các file còn lại. (Nợ đã trả: lần chạy đầu suite bị sed làm mất file 213P3 khỏi danh sách — đã sửa lại đủ 17 file và chạy lại toàn bộ trong một lần.)
- `tsc --noEmit`: **0 lỗi** (12:52:51Z).
- vite build PASS 18,11 s; đã xác minh trong bundle: `Gw=15, l$=25` và `adaptivePreloadSec = min(25, max(15, 3×(e/1e3)+1))`.

### 1.3 Probe 214 — pha 2 "re-decode" (mới)

- `benchmarks/reverse214/audio-probe-214.mjs` (port 4374/9398, recorder `__vcutRec214`, env `P214_*`, W1 path round214-t4). Sau pha 1, dừng ngược → phím End (playhead về 300 s) → bấm ngược lại, ghi thêm 45 s; cửa sổ [270,300] được decode lần 2 trong cùng trang (stopAll xóa slot nên loadSlot decode lại, không phải cache; mỗi lần decode đều tạo AudioDecoder mới nên không có "ấm máy" ở tầng decoder). Records gắn `ph2` (1/2), decodeEnds gắn `phase`, JSON ghi `reDecodeStartWallT`, `reDecodeRan`.
- Smoke test 11:48:57–11:49:52Z xác nhận hoạt động: first 3390 ms (flush 2799) vs redecode 2675 ms (flush 2203).
- **Bug phát hiện + sửa (probe/phân tích):** các mẫu trong khoảng dừng/End/bấm lại giữa hai pha là im lặng có chủ đích, đã nhiễm vào thước RMS=0 pha 1 (smoke: 91 mẫu rms==0 ở đuôi pha 1). Sửa probe: đặt cờ pha 2 NGAY khi vòng pha 1 kết thúc (trước khi dừng ngược). Sửa `analyze214.py`: cắt chuỗi mẫu rms==0 liên tiếp ở đuôi pha 1 (không cắt theo thời gian — vòng pha 1 chạy dài hơn recMs danh nghĩa do mỗi bước poll 250 ms còn tốn thêm thời gian evaluate CDP, vd smoke 20 s danh nghĩa → 24,6 s wall; long 150 s → ~182 s wall). Sau sửa, smoke: pha 1 = 828 records, RMS=0 (A)=0, (B)=0.

### 1.4 Script phân tích

Trong `~/workspace/goals/capcut-clone-video-editor/hidden_files/round214-p3/`: `analyze214.py` (tách pha 1/2; RMS=0 nêu rõ CẢ HAI ngưỡng — xem §6; NHANH J theo sàn 15 s; mục RE-DECODE so flush lần 1 vs lần 2), `r2p214.py` (thêm ứng viên J15 = max(15, 3×+1); chuỗi decode chỉ lấy pha 1; tỉ lệ vọt thêm mốc >7,5×), `longA214-dive-214.mjs` (chỉ phân tích pha 1), `flush-pool214.py`, `run-suite214.sh`, `run-all214.sh`, `run-normal-long214.sh`, `run-normal-once214-w1safe.sh`, `run-rest214.sh`, `run-rest214c.sh`.

## 2. Số đo live — J sau sàn 15 s (bundle B1Jbdgz2)

| pass | boot | records pha 1 | rebuild pha 1 | trượt | leo thang | RMS=0 (A)/(B) | PFR | drift cụm | N11b loadPreClick / decode |
|---|---|---|---|---|---|---|---|---|---|
| long | #150 | 6413 | 8 | 0 | 0 | 0 / 0 | 0 | 30 | 1,99 (KHÔNG tính, ≥1,2) / 2727 ms |
| a | #150 | 3978 | 5 | 0 | 0 | 0 / 0 | 0 | 13 | 0,64 ✓ / 2473 ms |
| b | #150→#151* | 4474 | 5 | 0 | 0 | 0 / 0 | 0 | 16 | 0,43 ✓ / 2475 ms |
| c | #151 | 3098 | 6 | 0 | 0 | 0 / 0 | 0 | 17 | 0,78 ✓ / 4621 ms |
| d | #151 | 2684 | 6 | 0 | 0 | **1 / 0** | 0 | 27 | 1,89 (KHÔNG tính) / 4480 ms |
| **tổng** | | **20.647** | **30** | **0** | **0** | **1 / 0** | **0** | — | **3 điểm mới** |

\* Pass b chạy trên boot #150, hoàn tất đúng lúc cell restart (xem §10).

- **J live: 30/30 rebuild pha 1 được sàn 15 s bao phủ (preload ≥ decode trong mọi trường hợp).** Biên hẹp nhất: **6,372 s** (pass d rebuild #1: decode 8,628 s vs preload 15 s). Các biên hẹp khác: c #4 (decode 8,491 s vs preload 15 s → 6,509 s), d #3 (decode 10,812 s vs preload 19,264 s → 8,452 s). Hệ số 3× đẩy preload lên trần 25 s: pass c 3 lần, pass d 4 lần; pass c #2 preload 22,924 s (3×7,308+1). **Không có trường hợp phân biệt nào trong đợt 214** (không decode-sau nào > 15 s; decode-sau lớn nhất 12,301 s).
- Decode dài nhất đợt 214: **12,301 ms** (pass d rebuild #5, flush 10,723 ms, demux 1230 ms, load1 9,69). Flush dài nhất: **10,723 ms** (cùng decode đó). Pass c có decode 9,280 ms (flush 8,521 ms) và 9,162 ms (flush 8,411 ms, pha 2).
- playFalse: 0 ở long/a/b/c; **1 ở pass d** (counters Δ, cùng pass với RMS=0 (A)=1 — xem §6). holdMaxSec: long 2,290 s; a 2,371 s; b 1,971 s; c 3,030 s; d **4,110 s** (lớn nhất đợt).
- Pha 2 (re-decode, xem §9): mỗi pass có thêm 1 redecode [270,300] + 2–3 rebuild pha 2; tất cả đều được preload bao phủ (15 / 22,648 / 25 s), 0 trượt, 0 leo thang.

## 3. J offline — r2p214 trên 108 rebuild (đợt 208–214, chỉ pha 1)

| ứng viên | trượt | biên nhỏ nhất khi đủ |
|---|---|---|
| A — R2 gốc (2×decode+1) | 6/108 | 0,302 s |
| B — 2max3+1 | 3/108 | 0,453 s |
| C — 2med3+1 | 5/108 | 0,703 s |
| D — sàn 12 | 0/108 | 0,391 s |
| E — sàn 75% max | 6/108 | 0,302 s |
| F — 2max5+1 | 3/108 | 0,453 s |
| G — B + sàn 75% | 3/108 | 0,453 s |
| H — 2,5×+1 | 4/108 | 0,762 s |
| I — 3×+1 (không sàn) | 2/108 | 0,226 s |
| J — max(12, 3×+1) | 0/108 | 1,016 s |
| **J15 — max(15, 3×+1)** | **0/108** | **3,391 s** |

- J15 0/108 trượt, biên nhỏ nhất 3,391 s — KHÔNG ĐỔI so với trước đợt 214 (ca xấu nhất vẫn là một ca đợt 213). 4 trường hợp phân biệt thật (decode-sau > 15 s) vẫn chỉ là 4 ca đợt 209-long (17,804 / 15,879 / 15,164 / 15,659 s); đợt 214 đóng góp 0.
- So với J12: biên 1,016 s → 3,391 s (gấp ~3,3×). J15 là ứng viên an toàn nhất trong bảng, với chi phí là preload lớn hơn (trung bình cao hơn J12 đúng 3 s ở các ca sàn).

## 4. Tỉ lệ vọt (decode sau / decode trước, 108 cặp kề, đợt 208–214)

- Max: **6,61×** (213-a #2: 1,013 s → 6,691 s) — KHÔNG ĐỔI, vẫn là kỷ lục.
- >2×: 8 cặp; >3×: 3 cặp; >4×: 1 cặp; **>7,5×: 0 cặp** — vạch cảnh báo (o2)-213 **CHƯA chạm**.
- Vọt max riêng đợt 214: **2,63×** (long #2: 1,784 s → 4,698 s). Các pass a/b/c/d: 1,87× / 1,38× / 2,41× / 1,93×.
- 5 vọt lớn nhất toàn chuỗi: 6,61× (213-a), 3,98× (212-long), 3,42× (213-long), 3,00× (211-c), 2,63× (214-long).

## 5. N11b — phân phối decode cửa sổ đầu

- Quy tắc đứng (từ đợt 213): chỉ tính điểm khi `loadPreClick < 1,2`; điểm có loadPreClick ≥ 1,2 KHÔNG phải điểm phân phối.
- Điểm mới đợt 214 (3 điểm hợp lệ): a 2473 ms (loadPreClick 0,64; click→loaded 3287 ms; phần dư fetch+setup ~716 ms), b 2475 ms (0,43; 3092 ms; ~487 ms), c 4621 ms (0,78; 6293 ms; ~1485 ms). long 2727 ms (1,99) và d 4480 ms (1,89) KHÔNG tính.
- Phân phối nay **n=9**: 1.296 / 2.193 / 2.473 / 2.475 / 2.592 / 2.610 / 4.621 / 6.734 / 8.874 ms. **Median 2,592 ms; mean 3,430 ms; ĐẠT (≤5000 ms) 7/9** (trước đợt 214: n=6, median 2,601, mean 4,050, ĐẠT 4/6).
- Lưu ý: điểm 4621 ms của pass c là điểm ĐẠT chậm nhất từ trước tới nay (điểm ĐẠT chậm nhất trước đó là 2,610 ms); pass c chạy trong chế độ tải kéo dài (load1 3–7 trong suốt pass) — xem §9.

## 6. RMS=0 — ngưỡng nêu rõ (theo quyết (j3)-213)

**Ngưỡng P3-214 dùng (không còn ngưỡng ngầm):**
- **(A) — thước CHÍNH: bất kỳ mẫu nào có rms==0** sau tiếng đầu (sau khi tiếng đã bắt đầu, không tính khoảng im lặng có chủ đích giữa hai pha — đã cắt đuôi pha 1, xem §1.3).
- **(B) — thước cũ P3-213 giữ để đối chiếu: chuỗi ≥3 mẫu rms==0 liên tiếp** (mẫu liên tiếp theo thứ tự record, không theo thời gian wall).

**Kết quả đợt 214 (5 pass đo + smoke):**

| pass | (A) bất kỳ mẫu | (B) chuỗi ≥3 | ghi chú |
|---|---|---|---|
| smoke | 0 | 0 | sau khi sửa cắt đuôi pha 1 |
| long | 0 | 0 | |
| a | 0 | 0 | |
| b | 0 | 0 | |
| c | 0 | 0 | |
| d | **1** [idx 1648] | 0 | 1 mẫu đơn, wall 0 ms, đúng tại rebuild #3 (decode 10,812 s, ctxT 48,402, ph 260,4) |

- **Đối chiếu với P4:** đợt 213, P4 báo 2 mẫu RMS=0 ở pass d (micro-dropout ~0,44 s trong hold freeze — im lặng thật, KHÔNG phải do trượt R2); P3-213 báo "0" vì dùng ngưỡng (B) không nêu — đó là artefact ngưỡng, parent đã phán. Đợt 214, theo thước (A) của P3: **1 mẫu duy nhất, ở pass d, đúng tại thời điểm rebuild** (record idx 1648 chính là record của sự kiện rebuild #3; trong cửa sổ ctxT±3 s quanh rebuild đó chỉ có đúng 1 mẫu rms==0). Đây là **1 mẫu đơn lẻ (wall 0 ms), không phải chuỗi** — khác hẳn micro-dropout ~0,44 s của P4-213 (2 mẫu trong hold freeze). Khả năng cao là artefact đo tại thời điểm flip cửa sổ (analyser đọc đúng lúc window swap), không phải im lặng nghe được; nhưng P3 ghi đúng như đo được theo thước (A), không loại bỏ.
- playFalse Δ=1 ở pass d đi cùng mẫu này (counters Δ: playFalse 0→1; holdBranchRestart 0→1) — cùng pass d, pass chậm nhất đợt (xem §9). Không có partial fail nào (PFR 0, xem §7).
- **Kết luận RMS=0 đợt 214: (A)=1 mẫu đơn tại rebuild, (B)=0.** Không có chuỗi im lặng nào ≥3 mẫu trong bất kỳ pass nào.

## 7. PFR (partial-fail records)

- **0 rec / 79 lần load** (cộng dồn sau đợt 213: 0/74; +5 lần load đợt 214: long, a, b, c, d). Không có partial fail nào trong bất kỳ pass nào đợt 214 (pfr=null xuyên suốt cả 5 pass; `windowDecodePartial` 6–7/pass, `windowDecodeCached` 0, `windowDecodeFull` 0, `partialFail` 0).
- Smoke không tính vào số lần load (quy ước đứng: smoke là kiểm chức năng, không phải pass đo).

## 8. Drift cụm (luật cũ + ngưỡng thử ≤15)

- Luật cũ (≥1 cụm = CHƯA): cả 5 pass đều CHƯA (long 30, a 13, b 16, c 17, d 27 cụm).
- **Ngưỡng thử ≤15 cụm/pass = ĐẠT (thử 3 đợt 214–216, quyết (j3)-213): 1/5 ĐẠT — chỉ pass a (13 cụm).** b 16 (rớt sát nút, +1), c 17, long 30, d 27.
- Chi tiết (dive, chỉ pha 1): a S2 kept 3850 / stale 7 / lag 11, overBar 151; b kept 4347 / stale 5 / lag 8, overBar 166; c kept 2867 / stale 10 / lag 27, overBar 151; d kept 2419 / stale 42 / lag 78, overBar 165; long kept 6206 / stale 9 / lag 19, overBar 232.
- Nhận xét: số cụm tăng theo độ chậm/jank của pass (a nhanh nhất → 13 cụm; d chậm nhất, sample interval max 1784 ms, n>100 ms: 275 → 27 cụm). Drift cụm đi cùng chế độ chậm của pass, không phải lỗi riêng của R2/J (0 trượt ở mọi pass). Đợt 215 xem lại ngưỡng thử sau khi đủ 3 đợt.

## 9. Nguyên nhân partial-decode chậm (nợ từ 213 — tiếp tục)

### 9.1 Flush vẫn là thủ phạm chính
- Pool gộp **n=81 decode có trace tải/cpu (đợt 208–214)**: flush lần đầu mean 2694 ms (n=10), rebuild mean 3526 ms (n=53), re-decode mean 2634 ms (n=5); **flush/tổng decode median 0,84 (0,61–0,94)**. Flush dài nhất: **10,723 ms** (pass d #5). Demux thường 150–600 ms, nhưng **>900 ms nay có 4 lần** (213-d #3: 935 ms; 214-d #3: 1117 ms, #5: 1230 ms, #10: 1122 ms) — cả 3 lần mới đều ở pass d, pass chậm nhất đợt: khi cả hệ thống chậm thì cả demux (parseMp4AudioTrack) cũng chậm 2–3×, không chỉ flush.
- Không có hiệu ứng ấm/lạnh: flush lần đầu (2694 ms) vs rebuild (3526 ms) — rebuild còn chậm hơn lần đầu (do pass c/d chậm kéo mean lên); mỗi lần decode đều tạo AudioDecoder mới.

### 9.2 Tương quan với tải — lần đầu xuất hiện, nhưng có mâu thuẫn trực tiếp
- **Pearson flush~load1 (mean trong cửa sổ decode): r=+0,408 (n=81)** — tăng từ r=−0,070 (n=37, đợt 213) lên r=+0,408 sau khi thêm pass c/d đợt 214. flush~cpu: r=+0,328 (từ +0,182).
- Trung vị flush theo dải load1: [0,1) 2012 ms (n=19); [1,2) 2292 (n=9); [2,5) 2447 (n=19); [5,8) 3416 (n=18); [8,100) 5074 (n=16) — **tăng đơn điệu theo dải tải**.
- **NHƯNG mâu thuẫn trực tiếp:** pass 213-c chạy ở load1 7,2–10,2 mà flush trung vị chỉ ~1598 ms (5 decode: 1018–2605 ms); pass 214-d chạy ở load1 2,5–11,1 mà flush trung vị ~6–7 s. Cùng dải tải, chênh lệch ~4×. Số `running` (tiến trình runnable) cũng không phân biệt được: 213-c med 10 / max 24; 214-c med 9 / max 26; 214-d tương tự.
- **Kết luận tạm thời: tải là MỘT yếu tố (tương quan vừa, lần đầu xuất hiện), không phải yếu tố duy nhất và không phải điều kiện đủ.** Có một "chế độ chậm" theo từng pass (xem §9.3) mà tải tức thời không giải thích được. Chưa kết luận nguyên nhân gốc; cần thêm dữ liệu (đặc biệt là pass chạy ở tải cao mà vẫn nhanh, và pass chạy ở tải thấp mà vẫn chậm).

### 9.3 Chế độ chậm theo pass (regime) — bằng chứng mới
- Pass c: **mọi decode đều chậm** (pha 1: 4,621 / 7,308 / 9,280 / 3,524 / 8,491 / 8,421 / 5,102 ms; pha 2: 2,773 / 7,216 / 9,162 / 6,126 ms) trong khi load1 tăng dần 0,7 → 7,4. Pass d: mọi decode pha 1 đều ≥6 s (6,070–12,301 ms) ở load1 2,5–10,5. Ngược lại pass b: mọi decode ≤3,423 ms ở load1 0,2–3,8.
- **Cùng cửa sổ decode 2 lần (pha 2) — khi chậm thì lặp lại gần như giống hệt:** pass c: [240,270] 7,308 → 7,216 ms (−1,3%); [210,240] 9,280 → 9,162 ms (−1,3%). Trong khi ở pass long (tải thấp): [240,270] 1,784 → 5,001 ms (+180%); [270,300] 2,727 → 2,057 ms (−25%). Gợi ý: khi hệ thống rơi vào chế độ chậm, flush chậm một cách NHẤT QUÁN theo cửa sổ; khi nhanh, dao động là nhiễu lập lịch. Nhưng n nhỏ (2 cặp/pass c) — chỉ là gợi ý, chưa phải kết luận.
- **Re-decode [270,300] (5 pass đo + smoke) — chênh FLUSH lần 2 − lần 1:** long 2292→1572 (−720 ms), smoke 2799→2203 (−596 ms), a 2023→1461 (−562 ms), b 1980→1447 (−533 ms), c 3942→2422 (−1520 ms), **d 3733→6269 (+2536 ms — ngoại lệ duy nhất)**. Trung vị chênh flush (5 pass đo): −562 ms. 5/6 lần re-decode nhanh hơn lần đầu; ngoại lệ d chạy ở load1 10,65 lúc re-decode (cao nhất đợt). Giả thuyết: lần decode đầu còn tranh chấp với setup ban đầu của reverse playback (fetchImpl + segment scheduling + analyser warm-up); lần 2 trang đã ổn định nên nhanh hơn — trừ khi tải lúc đó quá cao (d).

### 9.4 Chưa giải thích được
- Vì sao pass c/d rơi vào chế độ chậm trong khi pass a/b (cùng máy, cùng ngày, cùng video) nhanh — tải tức thời, cpu, số tiến trình runnable đều không phân biệt được (xem §9.2). Có thể liên quan tới công việc đồng thời của các luồng khác (harness WebKit của T8, harness parity của P4, …) tại đúng thời điểm pass chạy — P3 không đo được từ trong probe. Nợ sang đợt 215: ghi lại tiến trình Chrome/concurrency lúc pass chạy, hoặc chạy pass c/d kiểu "cô lập" để đối chiếu.

## 10. Reboot giữa đợt (12:27:25Z) — boot #150 → #151

- **Máy (cell) restart lúc 12:27:25Z** (btime `/proc/stat` = 1795955245; `uptime -s` = 2026-11-29 12:27:25; `uptime` 21 phút lúc 12:48:34Z). boot_id đổi: `73d18d5a-5c7c-4352-81da-7b7c6dcfaa17` (#150) → `24427582-62ec-4be4-8cdb-7c208897f4f9` (#151).
- Pass b (bắt đầu 12:25:09 trên boot #150) hoàn tất ghi JSON/log lúc 12:27:53 (trước khi cell chết — file đã ghi xong, mtime 12:27:53.459; các dòng log cuối 12:27:53 là theo đồng hồ cell cũ, lệch ~28 s so với đồng hồ cell mới); driver-b chết theo restart (không kịp ghi dòng "normal-b xong"); pass c/d chạy lại trên boot mới (driver-c 12:30:12, boot_id mới), cả hai exit=0. Dữ liệu pass b đầy đủ, hợp lệ (6844 records, pha 1 + pha 2, KET LUAN đầy đủ, analyze chạy sạch).
- Pass a/long chạy hoàn toàn trên #150; pass c/d chạy hoàn toàn trên #151; pass b chạy trên #150 (dữ liệu đã ghi xong trước restart). Reboot không làm mất dữ liệu đo nào; chỉ làm chết driver-b (xem §11).
- Boot #151 hiện tại (kiểm lại 12:48Z): boot_id `24427582-62ec-4be4-8cdb-7c208897f4f9`, btime 12:27:25Z. P3 không đánh số boot — số #151 theo quy ước đếm của điều phối/T5.
- **Bổ sung sau xác minh điều phối (kiểm lại 12:57–13:03Z, theo nhiệm vụ cập nhật của điều phối):**
  - Boot #150 sống **1h54m08s** (btime 10:33:17Z → chết ~12:27:25Z) — ngắn nhất kể từ #148 (theo điều phối).
  - **POSTBOOT #151 CÓ cờ** (poll0 12:32:55Z, md5 `22b7ec00`) — điều phối xác minh độc lập trên đĩa lúc ~12:47Z. P3 không tự tìm lại file cờ này (thư mục round214-t5 chỉ có file tới 11:43Z, trước reboot; tìm theo tên `*postboot*151*` chỉ trúng file đợt 151 cũ do trùng tên) — ghi theo xác minh của điều phối.
  - **Ảnh hưởng thực tế tới công việc P3 — kiểm trạng thái thật lúc 12:57–13:03Z, KHÔNG giả định:**
    - File trên đĩa còn nguyên: `reverseAudioWiring.ts` vẫn `REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC = 15` (dòng 123); `reverseAudio214P3.test.ts` + `reverseAudio207P3.test.ts` nguyên (mtime 11:42Z, trước reboot); probe `benchmarks/reverse214/audio-probe-214.mjs` nguyên (11:52Z); cả 6 JSON đo + log phân tích nguyên vẹn, đúng kích thước; LIMITS/.done/paths nguyên vẹn.
    - Tiến trình: **không còn tiến trình nào của P3 đang chạy** (driver-c đã kết thúc 12:47:22, cả c/d exit=0; `ps` lúc 12:57:40Z không còn probe/driver nào của đợt 214). Không có tiến trình nào bị reboot giết giữa chừng mà chưa hoàn tất — trừ driver-b (đã xử lý ở §11).
    - Đo đạc: **không mất, không sai lệch**. Pass b đã ghi xong toàn bộ dữ liệu trước khi cell chết; pass c/d chạy trọn vẹn trên boot mới; đánh giá J15 không phụ thuộc boot (logic preload chỉ dùng decode-ms). Reboot không làm thay đổi bất kỳ con số nào trong §2–§9.
    - Yếu tố nhiễu cần ghi nhận: pass c chạy 7 phút sau reboot, pass d 16 phút sau — **page cache của OS còn lạnh sau reboot** là một yếu tố có thể góp phần làm c/d chậm (file video 60 MB đọc lần đầu sau reboot phải đọc từ đĩa). Nhưng nó KHÔNG giải thích được sự chậm kéo dài suốt cả pass (sau lần đọc đầu, file đã nằm trong cache) — vẫn giữ là nợ mở ở §9.4, không kết luận.
  - **Sự cố file LIMITS bị cắt khi ghi (phát hiện trong lúc bổ sung này, 13:01Z):** file LIMITS đã đóng băng lúc 12:55Z (18.272 B, md5 `aea4a065d3e4cec7ba0b63fda6a85764`) thực ra **bị cắt mất ~3.881 ký tự cuối** — nội dung ghi vào file dừng giữa chừng ở §10 ("hoàn tất ghi JSON/l") kèm dòng chữ `...[truncated 3881 chars]` (dấu vết của việc cắt khi truyền nội dung). Hậu quả: §10 thiếu đuôi + thiếu toàn bộ §11–§14. Đã sửa trong lần bổ sung này: nối lại §10, thêm §11–§14 đầy đủ, và đóng băng lại với md5 mới (xem `.done`). Bài học: sau khi viết file dài, luôn kiểm tra đuôi file (số dòng + dòng cuối) trước khi ghi `.done`.

## 11. Sự cố driver (2 lần) + cách khắc phục

- **Lần 1 — driver đầu mất cả 4 pass a/b/c/d (11:56–12:09Z):** `run-all214.sh` chạy long xong (11:51–11:55), nhưng cả 4 pass a/b/c/d đều exit 3 và bị bỏ: pass a trip đúng lúc T4 mở cửa W1 attempt2 (12:07:29Z); các pass sau trip nhanh trên tải thấp rồi cũng gặp W1 đang mở ở điểm trip → exit 3. Nguyên nhân gốc: thiết kế cũ của `run-normal-once214-w1safe.sh` bỏ pass ngay khi gặp W1 ở điểm trip. **KHÔNG phải vi phạm W1 của P3** (không có lần ghi nào trong cửa W1; vòng đợi `say` tự ẩn khi có W1 — đúng luật).
- **Khắc phục:** `run-normal-once214-w1safe.sh` nay CHỜ W1 xóa tối đa 600 s thay vì exit 3 ngay. Chạy lại bằng `run-rest214.sh` (driver-b, 12:17:25Z): pass a xong exit=0 (12:21:54), pass b xong (JSON 12:27, dòng exit chưa kịp ghi do restart — xem §10).
- **Lần 2 — driver-b chết do cell restart ~12:28Z** (sau khi pass b xong, trước khi ghi "normal-b xong"): service restart giết driver + wait script; pass b đã hoàn tất dữ liệu nên không mất gì. Chạy lại c/d bằng `run-rest214c.sh` (driver-c, 12:30:12Z): c xong exit=0 (12:38:25), d xong exit=0 (12:47:22).
- **Bài học:** driver phải chịu được cả W1 lẫn restart của cell: chờ W1 thay vì bỏ pass; mỗi pass ghi JSON/log độc lập ngay khi xong (đã có — nhờ đó pass b sống sót qua restart); driver ghi log tiến độ sau mỗi pass (đã có — nhờ đó biết chính xác pass nào xong).

## 12. W1 tự kiểm (cửa yên của T4)

- **SẠCH — 0 lần ghi trong cửa W1.** Kiểm marker tươi (`~/workspace/repo-1/W1-ACTIVE` và `~/workspace/goals/capcut-clone-video-editor/hidden_files/round214-t4/W1-ACTIVE`) ngay trước MỖI lần ghi (code, probe, script, LIMITS, .done, paths, và cả lần sửa LIMITS này); mọi lần ghi đều thực hiện khi cả hai đường đều không có marker.
- Cửa W1 T4-214: attempt1 12:01:54Z–~12:05/06Z; attempt2 12:07:29Z–~12:12Z; attempt3 12:12:54Z–~12:17Z. Ngân sách 3/3 đã dùng hết — dự kiến không còn cửa W1 nào nữa trong đợt này. W1 đã xóa, xác minh cả hai đường đều sạch lúc 12:17:14Z và trước mỗi lần ghi sau đó (12:53:33Z, 12:55:44Z, 13:00:03Z, 13:03:31Z).
- P3-213 SẠCH W1 lần đầu sau 3 đợt vi phạm; đợt 214 giữ được kỷ luật này. Mọi vòng đợi pass đều W1-safe (chờ W1 xóa tối đa 600 s).

## 13. Giới hạn / nợ

- **Nguyên nhân partial-decode chậm: CHƯA kết luận** (xem §9). Tải tương quan vừa (r=+0,408) nhưng có mâu thuẫn trực tiếp (213-c vs 214-d). Nợ sang 215: ghi lại tiến trình Chrome/concurrency lúc pass chạy, hoặc chạy pass kiểu "cô lập".
- **Ngưỡng drift ≤15 cụm/pass chỉ mới thử 1/3 đợt** (214: 1/5 ĐẠT). Xem lại sau đợt 216; luật cũ (≥1 cụm = CHƯA) giữ làm dự phòng.
- **RMS=0 pass d: 1 mẫu đơn tại rebuild** — ghi đúng như đo được; chưa xác định được có phải im lặng nghe được hay artefact đo. Nợ 215: nếu lặp lại, soi kỹ record tại thời điểm rebuild (analyser state ngay trước/sau flip).
- **Vạch cảnh báo >7,5× chưa chạm** (max 6,61×) — tiếp tục theo dõi; nếu chạm, cả sàn 15 s cũng mỏng sau decode 2 s (cần xem lại sàn/hệ số).
- **File oversize 6,4 MB** `benchmarks/results/webkit-blob-flaky-96x3.json` vẫn chưa quyết số phận (nợ chung của vòng lặp, không phải của P3).
- **Suite 17 file đã chạy lại đầy đủ trong một lần** (139/139) — nợ chạy lại toàn bộ đã trả.
- W1: T4 đã hết ngân sách attempt trong đợt này; không còn cửa nào để kiểm thêm.

## 14. Verdict

**CHẤP NHẬN CÓ ĐIỀU KIỆN.**

- Sàn J 15 s đã triển khai đúng quyết (o2)-213, kiểm chứng đầy đủ (suite 139/139, tsc 0 lỗi, bundle đã xác minh), đo live 30/30 rebuild bao phủ, offline 0/108 trượt với biên 3,391 s. Sàn 15 s ĐẠT mục đích: biên an toàn gấp ~3,3× so với sàn 12 s.
- Điều kiện: (1) nguyên nhân partial-decode chậm vẫn mở — theo dõi tiếp ở 215 với dữ liệu concurrency; (2) ngưỡng drift thử ≤15 mới có 1/3 đợt — chưa kết luận; (3) RMS=0 pass d (1 mẫu đơn tại rebuild) cần soi thêm nếu lặp lại.
- Không có gì trong đợt này đòi hỏi rollback sàn 15 s về 12 s. Giữ sàn 15 s cho đợt 215.
