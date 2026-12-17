# PHASE9_ROUND277_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / sampler v2 / DECODE. Đợt 277.**
Đợt mở 14:35:51Z = 21:35:51 +07 11/12/2026; FREEZE ~16:35:51Z; hạn cứng 17:35:51Z.
Boot mở đợt **#265** (uptime -s 14:34:59Z, boot_id `04d6cb04-1ded-4095-b59a-3db2c07b84c9`, btime 1796999699). **Reboot giữa D1a 15:10:56Z → boot #266** (boot_id `79f32260-32b3-4ff2-966d-f67166648a1d`, btime 1797001856; #265 sống 2.157 s) — xem §14, F-277-P3-1.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round277-p3/`.
Neo: aggregate đợt 276 `docs/PHASE9_ROUND276_LIMITS.md` §14.2 (k)/(n)/(q); P3-276 LIMITS. DECODE neo **300**, (A) chuỗi **0**, drift S2 276 = 76/644/537.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-277-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check `|| exit 1` thật sự; analysis output giữ trong biến, chỉ ghi khi gate sạch sau bước (không output ghi trong W1 — bài học F-275-P3-1).

## §0. Nền

- **Kit:** copy 25 script `round276-p3` → `round277-p3`, sed 276→277; sửa 3 bẫy: `flush-pool277.py` tuple thêm lại 276, `r2p277.py` thêm lại glob `round276-p3`, `final277.py` N11b base n=100 qua đợt 276 (+2: a 2,288, c 2,479; kiểm python: median 2,3875, mean 2,9448, ĐẠT 91/100 — khớp §10.3-276). **Pool pre-check: 315 file / cold 297 / rebuild 1.881 / re-decode 292 / demux>900 = 89 — khớp pool cuối 276 từng số.**
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse277/audio-probe-277.mjs`, `apps/web/src/lib/reverseAudio277P3.test.ts` (chỉ đổi ref đợt). `node --check` OK.
- **Build:** `npm run build` exit=0, 14:38:28–14:42:56Z; bundle **MỚI `index-Hc_mF8-U.js`**, md5 `ec41680ed970c9fe7257f3068af10cda`, 1.862.418 B. Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio277P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 14:43:54Z, JSON done 14:46:12Z, exit 14:47:11Z. First decode **25.180 ms** (flush 24.097, demux 783) dưới loadPreClick 3,77/2,84/1,69, load vọt 10,24 giữa smoke; records 1.728, `boot.num=265` đúng.
  **S1 = [14:43:54Z, 14:46:12Z] = [1797000234, 1797000372] — THEO MARKER.**
- **Driver — HAI ĐOẠN do reboot:** đoạn 1 bắt đầu 14:47:16Z trên #265 (`setsid nohup`, BOOT_NUM=265): long OK 14:52:37, a OK 14:58:54, pass b đang chờ tải thì **reboot 15:10:56Z** cắt (poll log b tới 15:11:25Z đồng hồ cũ — cùng mẫu 275). Marker stale còn nguyên. Đoạn 2 khởi động lại 15:12:10Z trên #266, BOOT_NUM=266 (tiền lệ F-275-P3-1: chạy lại toàn bộ driver): long OK 15:17:11, a OK 15:24:21, b OK 15:29:50, c OK 15:34:42, d OK 15:41:48, **GO 15:41:48Z**, **5/5 OK att1 ở đoạn 2**. JSON long/a đoạn 1 bị ghi đè — số đo cuối đợt toàn bộ trên #266, smoke trên #265.
  **G1 = [14:46:12Z, 14:47:16Z] = [1797000372, 1797000436] (64 s).**
  **D1a = [14:47:16Z, 15:41:48Z] = [1797000436, 1797003708] (54m32s, gồm reboot + chạy lại driver).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate đoạn 1 long 10/11 + a 4/6 = **14/17 = 82,4% → SAMPLER277-ON 14:58:56Z** (log T9); cờ còn nguyên qua reboot nên sampler bao cả 5 pass đoạn 2 (conc n=61/47/48/46/46). P3 không chạy watcher riêng.
- **Phân tích:** 15:44:21–15:54:13Z, mọi bước exit=0 attempt 1, **W1 chưa mở trong suốt phân tích**; output chỉ ghi khi gate sạch sau bước.
- **DECODE scan:** chạy lại 15:58:22Z, 280.486 file, stderr rỗng; epoch tính từ ISO bằng `datetime`. (Lần quét đầu 15:55:22Z cho cùng tập S1=6/G1=5/D1a=21 nhưng file out bị `printf` của chính P3 ghi đè phần tóm tắt — đã quét lại nguyên vẹn, xem §14.)

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 276 | Đợt 277 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — b 2 mẫu + d 1 mẫu | **ĐẠT — 0 mẫu RMS=0 mọi pass** | 0 → **1** |
| Sampler v2 | CHẠY (57,9%; bao b/c/d) | **CHẠY** (early-rate 82,4% đoạn 1; 1 watcher T9; bao 5/5 đoạn 2) | ON 10 → **11** |
| Drift S2 (clusters/raw/kept) | 76/644/537 | **72/633/543 — clusters/raw tốt hơn, kept xấu đi 6** | cải thiện GIỮ **0** (không tốt cả 3) |
| N11b | n 100 (median 2,388, mean 2,945, ĐẠT 91/100) | **n 102** (+2: a 1,996, c 2,511; median 2,388, mean 2,931, ĐẠT 93/102) | — |
| J live ph1 | 33/33 | **33/33, 0 trượt** | — |
| J15 | 1/1.965, biên 0,318 s lần 40 | **1/1.998, biên 0,318 s KHÔNG ĐỔI lần 41** | — |
| Clamp (i) | 0, chuỗi 10 | **0** (35 bước, 0 KHAC, replay 0) | 0-(i) 10 → **11** |
| Re-decode [270,300] | 214/285 | **217/290** (3/5 nhanh hơn) | — |
| PFR | 0 | **0** (6/6 file; 21.795 records) | — |
| Demux >900 ms (pool) | 89 | **90** (1 mới: b rebuild 924 ms) | — |
| Flush ≥6 s ph1 / mọi pha | 19/38 / 29/58 | **11/38 / 20/55** | — |
| DECODE | 300 (1 F theo nguyên nhân) | **đề xuất 302 (2 nguyên nhân P1+P4 trong S1)** — alternatives 300/301 ở §13, parent quyết | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | — |
| W1 (góc P3) | 0 cửa | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở khi phân tích xong 15:54:13Z; tự kiểm mtime §14) | parent/T4 phán |

## §10.1 (A) — ĐẠT, chuỗi 0 → 1; cơ chế khoảng trống tick KHÔNG tái hiện

- **0 mẫu RMS=0 sau tiếng đầu ở cả 5 pass + smoke** (extract + final + analyze khớp). First-sound: long 162, a 144, b 119, c 171, d 144, smoke 510. (B) chuỗi ≥3: 0. `playFalse`/`holdBranchRestart`/`partialFail` Δ=0 mọi pass.
- Khoảng trống mẫu lớn nhất ph1: b 1.026 ms, long 753 ms, d 479 ms, c 474 ms, a 465 ms, smoke 1.093 ms — không khoảng nào sinh RMS=0 đợt này (276: 1.575/1.137 ms ở ph~290,5 → RMS=0). Tick drought ctxT ≥100 ms: 0 mọi pass. Cơ chế khoảng trống tick không bị bác — chỉ không kích hoạt/không gây im lặng ở các khoảng đợt này; parent phán verdict.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 10 → 11

Early-rate 14/17 = 82,4% (long 10/11, a 4/6, dữ liệu đoạn 1), cờ 14:58:56Z bởi watcher T9 duy nhất; conc đoạn 2 long/a/b/c/d n=61/47/48/46/46, decode có sampler n=55. Tương quan flush~chromeCpu **r=+0,020 (n=55)** — gần 0 (276: +0,492 n=31); flush~busy +0,028, flush~steal −0,160, flush~disk-await +0,100 (n=55).

## §10.3 N11b — n 100 → 102

a TINH (loadPreClick 0,77; 1,996 ms), c TINH (0,97; 2,511 ms); b KHÔNG (3,53; 3,382), d KHÔNG (2,35; 2,177), long KHÔNG eligible (4,26; 2,402). **n=102, median 2,388 GIỮ, mean 2,931, ĐẠT 93/102.**

## §10.4 J live / J15

J live ph1 **33/33, 0 trượt**; biên hẹp nhất d 5,074 s, long 5,451 s, a 5,996 s, c 6,038 s, b 7,105 s. Max decode ph1: long 11,643, b 11,601, d 10,524, c 9,182, a 9,004 (s). **J15: 1/1.998 — cùng trượt 270-long #9, biên 0,318 s không đổi lần 41.** J15>15 s: 936 (từ 911), true-distinct 13 GIỮ; J12>12 s: 1.110, true-distinct 98 GIỮ. Vọt >2×: 178 cặp (9 mới). D12 5/1.998, D15 3/1.998, D18 1/1.998 GIỮ; K8 47/1.998 (+5).

## §10.5 Drift S2 — HỖN HỢP: 72/633/543 (276: 76/644/537)

Raw ph1 (FROZEN+MOVING): long 168 (167+1), a 121 (119+2), b 124 (119+5), c 138 (135+3), d 82 (78+4); smoke 38. Kept (overBar S2): long 126, a 116, b 98, c 135, d 68. Clusters: long 22, a 12, b 10, c 16, d 12. Lag filter loại 90 mẫu over-bar (276: 107). Drift med/p90/max FROZEN: long 0,253/0,463/0,640, a 0,278/0,482/0,688, b 0,223/0,440/0,761, c 0,256/0,529/0,732, d 0,275/0,496/0,688. Clusters −4 và raw −11 tốt hơn, kept +6 xấu đi — không gọi là cải thiện cả 3, chuỗi cải thiện GIỮ 0.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **11/38**, mọi pha **20/55**. Pool: 320 file (+5); cold n=302 med 2.292 mean 3.066; rebuild n=1.914 med 4.045 mean 4.803; re-decode n=297 med 1.920; ph1 n=2.216 med 3.514. Pearson flush~load1 +0,202, flush~cpu +0,281 (n=3.241). Demux >900: **1 mới (b rebuild 924 ms), pool 89 → 90**. Clamp **(i)=0, chuỗi 10→11** (35 bước, tất cả MEP-TREN-300.x(iii), replay ph≤270,6 = 0). Re-decode **3/5 nhanh hơn → 217/290** (a chậm hơn +404 ms, d +565; long −58, b −79, c −1.149). PFR 0 ở 6/6 file, tổng 21.795 records (driver 20.067 + smoke 1.728).

## §10.9 Records / intervals / tick drought

Records: long 5.338, a 3.881, b 3.347, c 3.747, d 3.754, smoke 1.728. ph1: 4.001/2.513/2.199/2.474/2.439/827. Sample interval ph1 med/max/n>100ms: long 25,0/752,8/336; a 25,1/464,7/145; b 20,0/1.026,0/309; c 22,7/473,6/183; d 24,0/478,6/167; smoke 24,9/1.093,1/135. Tick drought ctxT ≥100 ms: 0 mọi pass. Median RMS sounding ~0,316 mọi pass. playOk ph1 Δ driver 1.027 (long 303, a 176, b 185, c 179, d 184), smoke 29.

## §11. Đối chiếu / nợ cũ

- (q)-276 giao P3-277 "N11b/(A) (chuỗi 0, cơ chế khoảng trống tick lặp lần 2)/drift/DECODE; gate-check `|| exit 1`": **ĐÃ LÀM** — (A) ĐẠT 0 mẫu, chuỗi đề xuất 0→1 (§10.1); drift hỗn hợp 72/633/543; DECODE §13.
- F-275-P3-1 (output ghi trong W1): không lặp lại theo tự kiểm mtime §14.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=265 smoke / 266 driver đoạn 2 đều đúng.
- Lane đã nộp lúc P3 đóng (~15:59Z): T01, T1, T2, T5, T7 có LIMITS+.done; P1/P4/T8/T56 chưa nộp (liên quan ứng viên DECODE §13).

## §12. Smoke (S1, att1)

Marker 14:43:54Z, JSON 14:46:12Z, exit 14:47:11Z. First decode 25.180 ms (flush 24.097/25.180) dưới load vọt 10,24 — chậm do load. Records 1.728, ph1 827, first-sound idx 510, (A) smoke 0 RMS=0 sau tiếng đầu. Re-decode: 24.825 ms.

## §13. DECODE — đề xuất: 300 → 302 (2 nguyên nhân P1+P4 trong S1); parent quyết FINAL

- **Cửa:** S1 [14:43:54Z, 14:46:12Z], G1 [14:46:12Z, 14:47:16Z] (64 s), D1a [14:47:16Z, 15:41:48Z] (54m32s, gồm reboot 15:10:56Z + driver chạy lại, GO 15:41:48Z). Scan 280.486 file, stderr rỗng.
- **S1: 6 file = 2 P3 (smoke log + JSON, biên) + 4 lane khác:**
  - P1 `probe-runR-rep1-main-stdout.log` birth+mtime 14:43:55–14:44:01 — log gate-check ghi 6 dòng `FLAG-HIEN DECODE-MEASURING` SAU khi marker lên (biết marker vẫn ghi log trong cửa).
  - P4 `scratch/n2a-run3-stdout.log` birth 14:43:15 (39 s trước marker), mtime 14:45:31 — harness N2a đang bay tiếp tục ghi ~97 s trong S1.
  - T56 `smoke/test-o8gate-glob-277t56.log` birth 14:44:07, mtime 15:43:46 (nội dung ghi sau GO) và T8 `smoke/test-waiter-glob-277t8.log` birth 14:41:51, mtime 14:44:54 (dòng MARKER-HOLD/SKIP) — mẫu waiter/test-glob, P3 đề xuất caveat daemon 0 F theo tiền lệ waiter.
  P3 đề xuất tính **2 F theo nguyên nhân (P1 + P4) → DECODE 302**, nhất quán đếm theo nguyên nhân của parent (273/274/276); P1/P4 chưa nộp LIMITS/tự báo lúc P3 đóng.
- **Alternatives cho parent:** caveat lệnh-đang-bay cho P4 (khởi động trước marker) và/hoặc gate-log cho P1 → **301** hoặc **300**. P3 nghiêng 302 vì cả hai đều ghi kéo dài/biết-marker trong cửa, không phải một lần ghi biên-giây.
- **G1: 5 file, toàn P3. D1a: 21 file = 19 P3 + T4 `poll-t4-i2.err.log` rỗng birth 15:11:58 (poller daemon sau reboot, caveat) + T9 early-rate append daemon (caveat).** Repo-1 đổi trong cửa: **0 file**. dist: 0.

## §14. Kit / batch / incidents / tự kiểm mtime

- **F-277-P3-1 (tự báo) — reboot giữa D1a, driver đoạn 1 chết.** Reboot 15:10:56Z (#265→#266, btime 1797001856, boot_id `79f32260-32b3-4ff2-966d-f67166648a1d`; #265 sống 2.157 s). Driver đoạn 1 + pass b đang chờ tải chết theo reboot; marker stale còn nguyên (trap không chạy). Khởi động lại driver 15:12:10Z trên #266 bằng `setsid nohup` đường dẫn tuyệt đối, BOOT_NUM=266 kiểm lại sau reboot; driver cảnh báo marker stale, đặt lại, chạy lại đủ long/a/b/c/d att1, GO 15:41:48Z (tiền lệ F-275-P3-1). Watcher T9 đã xong trước reboot (cờ SAMPLER277-ON 14:58:56Z) nên sampler bao cả 5 pass đoạn 2. Hậu quả: D1a kéo dài 54m32s; số đo cuối đợt đầy đủ trên #266; early-rate tính trên dữ liệu đoạn 1 (long/a) — ghi rõ để parent xét.
- **Sự cố scan (tự báo, không phải F DECODE):** lần quét đầu 15:55:22Z script ghi file out đúng, nhưng lệnh shell của P3 sau đó `printf` tóm tắt stdout đè lên chính file out; đã quét lại 15:58:22Z nguyên vẹn (cùng tập S1=6/G1=5/D1a=21, tổng file 280.172 → 280.486 do file mới ngoài cửa). Không ghi trong cửa nào (GO 15:41:48Z, W1 chưa mở).
- **Tự kiểm mtime file P3 so với W1:** phân tích xong 15:54:13Z, scan xong 15:58:46Z; W1-ACTIVE không tồn tại ở bất kỳ vị trí nào trong suốt 15:41:48Z (GO) → lúc nộp (kiểm trực tiếp). Mọi output P3 có mtime ngoài mọi cửa W1 (chưa có cửa nào) và ngoài DECODE (GO 15:41:48Z). **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round277-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND277_P3_LIMITS.md`, `benchmarks/reverse277/audio-probe-277.mjs`, `apps/web/src/lib/reverseAudio277P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND277_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
