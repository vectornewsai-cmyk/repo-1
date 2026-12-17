# PHASE9_ROUND306_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 306.**
Đợt mở sched 08:35:51Z 15/12/2026 (FREEZE 10:35Z, hạn cứng 11:35Z). **Nộp sau FREEZE, sát/sau hạn cứng** — nguyên nhân: reboot giữa driver + load-wait dài mọi pass + b att1 CDP fail (chi tiết §0); ghi trung thực, parent phán.
Boot: đầu đợt `5f6c474f-f653-4572-99e8-cb144952544f`, btime 1797323700 = **08:35:00Z** (khả năng #317, parent phán); **reboot giữa driver** → `86e9300e-f19e-49e9-8e88-bf482dca3e82`, btime 1797327283 = **09:34:43Z** (khả năng #318; poll b cuối trước chết 09:35:14Z — btime lệch suspend, parent phán giờ chết/số thứ tự). Smoke/long/a trên boot 5f6c474f (boot.num=317), b/c/d trên 86e9300e (boot.num=318).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round306-p3/`.
Neo: aggregate 305 §14.2(k)(n)(q); P3-305 LIMITS. DECODE neo **304** (parent §14.2(n)-305 GIỮ 304, ứng viên P1/T56 caveat), (A) chuỗi **0** (không đạt 25 lần), clamp (i)=1 chuỗi 0-(i) **0**, drift S2 305 = 120/1.102/829 (xấu cả 3, chuỗi cải thiện 0), sampler BẬT 39.
Tất cả giờ UTC. F tự báo dạng `F-306-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate306.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round306-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver/resume đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi GO; log driver ghi mốc đặt/gỡ; marker stale sau reboot được resume đặt lại 09:37:50Z). `has_w1` trong mọi script đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver/resume nohup (`driver-306-nohup.out`), các probe log/JSON/conc của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3.

## §0. Nền

- **Quota trước smoke (bàn giao (q)-305): EDQUOT THẬT lúc 08:41:41Z** — mkdir `benchmarks/reverse306` + ghi test file + quota-test đều `Disk quota exceeded` (kit clone 27 script 08:41:19Z đã ghi được trước đó). Nguyên nhân: 38 thư mục `~/workspace/tmp-round*-p3-profiles` tổng **16G** (~416M/thư mục, du đo trực tiếp). P3 **prune 21 thư mục profile tmp cũ nhất 264–285** (08:44:08–08:44:22Z, gate CLEAR; profile Chrome tmp, JSON/bằng chứng nằm ở hidden_files — không mất số đo; còn 17 thư mục). Sau prune: quota-test306 **08:44:31Z OK**, kiểm lại ngay trước smoke **08:48:20Z OK**. Parent/T9 đối chiếu việc prune (T9-306 cũng được giao theo dõi quota 38 thư mục).
- **Kit:** copy 27 script `round305-p3` → `round306-p3`, đổi token 305→306 rồi sửa tay: (1) `flush-pool306.py` tuple thêm 305, 306; (2) `r2p306.py` thêm glob `round305-p3`; (3) `final306.py` base N11b n=146 qua đợt 305 (+2 điểm b 10,165, d 4,932; median 2,470, mean 3,181, ĐẠT 133/146 — kiểm lại bằng script, khớp); (4) gate/has_w1 20/10 đường (round306-t4); (5) `decode-scan306.py` cửa 306 (§13, epoch từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK (sau prune).
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse306/audio-probe-306.mjs` (W1 guard 10 đường, W1_BASES gồm `round306-t4`), `apps/web/src/lib/reverseAudio306P3.test.ts`.
- **Build:** exit=0 08:45:42Z, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291–305). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio306P3` 9/9), 08:45:45–08:48:10Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241), exit=0 08:48:20Z.
- **Smoke exit=0 (attempt 1):** marker 08:48:25Z, JSON done 08:51:29Z, exit 08:52:28Z. First decode **13.617 ms** (flush 12.731, path partial, framesFed 1387) dưới loadPreClick 7,83; records 2.226, `boot.num=317`.
  **S1 = [08:48:25Z, 08:51:29Z] — THEO MARKER.**
- **Driver:** bắt đầu 08:53:22Z (`setsid nohup`, BOOT_NUM=317), marker DECODE đặt 1 lần ở cả 4 đường: long att1 **CDP timeout Runtime.evaluate** (exit=1 08:54:44Z, không JSON), long OK **att2** 09:00:53Z; a OK att1 09:30:59Z (chờ load 900 s + GOOD2, launch 09:24:09Z); b đang poll load-wait thì **reboot giết driver** (poll cuối 09:35:14Z, marker stale còn ở 3 đường đĩa, /tmp mất). **Resume** 09:37:50Z (BOOT_NUM=318, W1 CLEAR kiểm trước, marker đặt lại cả 4 đường): b att1 **CDP targets fail** (launch 10:05:11Z, exit=1 10:05:57Z), b OK **att2** 10:26:24Z (trip 10:21:00Z); c OK att1 10:42:38Z (trip 10:35:26Z — sau FREEZE); d OK att1 10:56:50Z, **GO 10:56:50Z**, gỡ cả 4 marker. Tổng 5/5 pass (long/b att2, còn lại att1), không supersede/ghi đè JSON nào. Không chờ W1 (chưa cửa W1 nào mở trước/trong driver+resume theo gate-check của lane).
  **G1 = [08:51:29Z, 08:53:22Z] (1m53s). D1 = [08:53:22Z, 09:37:50Z]. D2 = [09:37:50Z, 10:56:50Z].** (D1 gồm khe reboot/marker stale tới lúc resume đặt lại — quét liên tục, không bỏ khe.)
- **Sampler v2 — MỘT watcher duy nhất thuộc T9** (restart 08:41:27Z): early-rate long+a **8/19 = 42,1% → SAMPLER306-ON 09:31:00Z** (log T9 `round306-t9/early-rate306.log`, đối chiếu trực tiếp); sampler bao b/c/d (conc n=59/60/56). P3 không chạy watcher riêng.
- **Phân tích:** 10:58:09–11:29:07Z, jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0, attempt 1 mọi bước (không W1 mở giữa bước).
- **DECODE scan:** 11:30:43–11:32:01Z, 371.165 file, epoch từ ISO bằng `datetime`; stderr file trống, nhưng header scan ghi stat không statx được 2 file bị xóa giữa quét (`round306-p2/volkey306-preview.json`, `repo-1/a…` cắt ngắn) — ghi trung thực.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 305 | Đợt 306 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 7, b 5, c 4, d 7, smoke 3); 0 chuỗi ≥3; playFalse Δ≠0 (long ph1 Δ=2, a ph2 Δ=3) | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 11, a 9, b 8, c 6, d 7, smoke 2); 0 chuỗi ≥3; playFalse Δ=0 cả hai pha mọi pass** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 76,5%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 42,1%; 1 watcher T9; bao b/c/d) | ON 39 → **40 đề xuất** |
| Drift S2 (clusters/raw/kept) | 120/1.102/829 | **145/1.322/975 — xấu cả 3 (clusters +25, raw +220, kept +146)** | cải thiện 0 → **0 GIỮ đề xuất** |
| N11b | n 146 (median 2,470, mean 3,181, ĐẠT 133/146) | **n 146 GIỮ** (0 điểm mới — loadPreClick a 4,55/b 1,32/c 2,88/d 3,02 đều ≥1,2) | — |
| J live ph1 | 32 rebuild, 1 trượt | **35 rebuild, 0 trượt** (biên hẹp nhất c 6,346 s) | — |
| J15 | 1.673, phân-biệt-thật 41 | **J15>15 s: 1.698, phân-biệt-thật 46**; J12 1.892/293 | — |
| Clamp (i) | (i)=1 (5 clamp: 4 MEP + 1 KHAC c ph2; replay ph≤270,6 = 13) | **(i)=1 đề xuất** (2 clamp: 1 MEP-TREN-300 c ph1 + **1 KHAC a ph1 idx 515 ph=284,967**; replay ph≤270,6 = 18) | 0 → **0 GIỮ đề xuất** |
| Re-decode [270,300] | 5/5 nhanh hơn | **3/5 nhanh hơn** (long −1.260, a −2.839, d −3.366; b +7.189, c +2.985 ms) | — |
| partialFail Δ | 0 | **1** (a Δ=1; còn lại 0) | — |
| Demux >900 ms (pool) | 95 | **95 GIỮ** (0 mới đợt 306) | — |
| Flush ≥6 s ph1 / mọi pha | 30/37 / 44/58 | **22/40 / 38/59** | — |
| DECODE | ứng viên P1/T56 caveat, GIỮ 304 (parent) | **ứng viên T4 phase-gate mtime trong G1 + T9 daemon-append (early-rate/lan-guard) trong D1; 0 ứng viên lane khác trong S1/D2 — đề xuất GIỮ 304, parent quyết** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (mọi cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (không cửa W1 nào mở tới lúc phân tích xong; §0) | parent/T4 phán |
| Quota | kiểm trước smoke OK | **EDQUOT thật 08:41:41Z → prune profile 264–285 → OK 08:44:31Z + recheck 08:48:20Z** | — |
| Nộp | trước FREEZE | **sau FREEZE (GO 10:56:50Z, phân tích tới 11:29:07Z, scan 11:32:01Z)** | parent ghi |

## §10.1 (A) — KHÔNG ĐẠT lần thứ hai mươi sáu liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 0 chuỗi ≥3, playFalse Δ=0

- **RMS=0 sau tiếng đầu: long 11, a 9, b 8, c 6, d 7, smoke 2** (extract + final + analyze khớp; tổng driver 41 mẫu, 305: 35). First-sound idx: long 330, a 241, b 157, c 205, d 194, smoke 549. (B) chuỗi ≥3: **0 chuỗi** (cặp đôi ở a 2296–2297, b 1753–1754 + 2070–2071, d 1106–1107). `playFalse` Δ: **0 mọi pass cả hai pha**; `holdBranchRestart` Δ: 0 mọi pass; `partialFail` Δ: **a = 1, còn lại 0**.
- Decode đầu ph1: long 17.688, a 12.384, b 3.918, c 5.672, d 7.478 ms (smoke 13.617); rebuild max ph1: long 16.659, a 161 (rebuild cached, flush=0), b 15.143, c 16.157, d 14.146 ms. loadPreClick long 11,18, a 4,55, b 1,32, c 2,88, d 3,02, smoke 7,83 (load cao suốt đợt, hai boot). **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`); suite/AB xanh. RMS=0 rời rạc vẫn còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù playFalse Δ về 0.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 39 → 40 đề xuất

Early-rate 8/19 = 42,1%, cờ 09:31:00Z bởi watcher T9 duy nhất (restart 08:41:27Z, log đối chiếu trực tiếp khớp driver P3: pass a OK 09:30:59Z); conc b/c/d n=59/60/56, decode có sampler n=33. Tương quan flush~chromeCpu **r=+0,188 (n=33)** (305: +0,063 n=32); flush~busy +0,035, flush~steal +0,229, flush~iowait +0,047, flush~dstate +0,387, flush~disk-await −0,208 (n=33).

## §10.3 N11b — n 146 GIỮ (0 điểm mới)

a KHÔNG (4,55; 12.384), b KHÔNG (1,32; 3.918 — sát ngưỡng 1,2 nhất), c KHÔNG (2,88; 5.672), d KHÔNG (3,02; 7.478); long không eligible (11,18; 17.688). **n=146, median 2,470, mean 3,181, ĐẠT 133/146** (giống hệt 305).

## §10.4 J live / J15

J live ph1 **35 rebuild, 0 trượt** — biên hẹp nhất: c 6,346 s, b 6,603 s, long 8,341 s, d 9,215 s, a 19,839 s. Max decode ph1: long 17.688, a 12.384, b 15.143, c 16.157, d 14.146 ms. **J15>15 s: 1.698 (từ 1.673), phân-biệt-thật 46; J12>12 s: 1.892, phân-biệt-thật 293.** Vọt >2×: 403 cặp (5 mới đợt 306: b#1, c#1/#6, d#7, long#2).

## §10.5 Drift S2 — 145/1.322/975 (305: 120/1.102/829) — XẤU CẢ 3

Raw ph1 (FROZEN+MOVING vượt bar): long 335 (314+21), a 173 (162+11), b 285 (275+10), c 293 (284+9), d 236 (226+10). Kept (overBar S2): long 231, a 129, b 210, c 218, d 187. Clusters: long 35, a 23, b 36, c 29, d 22. Raw−kept = 347 mẫu bị lọc lag/stale khỏi over-bar (305: 273). Drift med/max trong khung dive: long 0,256/1,756, a 0,181/1,952, b 0,319/0,730, c 0,319/1,330, d 0,256/0,644. Clusters +25, raw +220, kept +146 — xấu cả ba, chuỗi cải thiện GIỮ 0 là đề xuất, parent phán (load cao + hai boot ghi nhận ở §0/§10.1, không đo lại chọn lọc).

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **22/40**, mọi pha **38/59**. Pool: 465 file (+5); cold n=447 med 2.232 mean 3.202; rebuild n=2.928 med 5.775 mean 5.694; re-decode n=441 med 1.751 mean 2.447; Pearson flush~load1 +0,150, flush~cpu +0,105 (n=4.935). Demux >900: **0 mới, pool GIỮ 95**. Clamp **(i)=1 đề xuất** (2 clamp: long 0, a 1, b 0, c 1, d 0, smoke 0 — 1 MEP-TREN-300.x(iii) c ph1 idx 204 ph=300,367 + **1 KHAC a ph1 idx 515 ph=284,967**; replay ph≤270,6 = 18; chuỗi 0-(i) GIỮ 0 đề xuất theo tiền lệ KHAC = (i), parent phán). Re-decode **3/5 nhanh hơn** (long −1.260, a −2.839, d −3.366, b +7.189, c +2.985 ms). partialFail Δ tổng **1** (a).

## §10.9 Records / intervals

Records: long 4.748, a 3.809, b 3.665, c 3.402, d 3.441, smoke 2.226. ph1: long 3.645, a 2.633, b 2.159, c 2.203, d 2.286, smoke 1.018. playOk ph1 Δ driver 885 (long 264, a 157, b 159, c 157, d 148), smoke 49.

## §11. Đối chiếu / nợ cũ

- (q)-305 giao P3-306 "(A) chuỗi 0/clamp (i)=1/drift xấu cả 3/DECODE, gate-check `|| exit 1` mọi marker + theo dõi quota trước smoke": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần hai mươi sáu, chuỗi GIỮ 0 (§10.1, 0 chuỗi ≥3, playFalse Δ=0); clamp (i)=1 đề xuất (1 KHAC a ph1), chuỗi 0-(i) GIỮ 0 đề xuất (§10.6); drift 145/1.322/975 xấu cả 3, chuỗi cải thiện GIỮ 0 đề xuất (§10.5); DECODE §13 đề xuất GIỮ 304 kèm ứng viên T4/T9; mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định (kể cả resume sau reboot). Quota: EDQUOT thật → prune profile cũ → kiểm trước smoke OK (§0). Sampler early-rate đối chiếu T9 trực tiếp (§10.2).
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=317 (smoke/long/a) + 318 (b/c/d) — kiểm lại boot_id/btime trong JSON khớp boot đo từng pass; parent phán số thứ tự boot/reboot.
- **Nộp muộn:** GO 10:56:50Z sau FREEZE 10:35Z (reboot giữa driver 09:34:43Z btime + load-wait 900 s + GOOD2 ở a/b + b att1 CDP fail); phân tích/scan/LIMITS sau đó — parent/T10 ghi giờ nộp thật theo .done.

## §12. Smoke

Marker 08:48:25Z, JSON 08:51:29Z, exit 08:52:28Z (attempt 1). First decode 13.617 ms (flush 12.731/13.617, path partial) dưới loadPreClick 7,83. Records 2.226, ph1 1.018, first-sound idx 549, (A) smoke 2 RMS=0 sau tiếng đầu.

## §13. DECODE — ứng viên T4 (G1) + T9 daemon-append (D1); đề xuất GIỮ 304

- **Cửa:** S1 [08:48:25Z, 08:51:29Z] theo marker, G1 [08:51:29Z, 08:53:22Z] 1m53s, D1 [08:53:22Z, 09:37:50Z] (gồm khe reboot/marker stale), D2 [09:37:50Z, 10:56:50Z], GO 10:56:50Z. Scan 11:30:43Z, 371.165 file; 2 file bị xóa giữa quét không statx được (header scan).
- **S1: 2 file, toàn P3** (smoke log birth 08:48:25Z, smoke JSON). **G1: 6 file** = 5 P3 (smoke JSON/log biên, driver log/nohup, long log) + **1 T4 `round306-t4/phase-gate-306.log` birth 08:41:36Z trước S1, mtime 08:52:58Z trong G1** (khe smoke→driver; họ daemon-append/biên, parent/T4 đối chiếu). **D1: 10 file** = 8 P3 (driver log/nohup, long/a/b log, long/a JSON, SAMPLER306-ON) + **2 daemon-append T9**: `early-rate306.log` birth 08:41:27Z trước S1 mtime 09:31:00Z trong D1 + `lan-guard.log` birth 08:41:30Z mtime 09:37:45Z (5 s trước resume đặt lại marker, trong khe reboot) — họ daemon-append, tiền lệ 0 F, parent quyết. **D2: 10 file, toàn P3** (b/c/d log + JSON, conc b/c/d, driver/b-log biên). Repo-1 đổi trong mọi cửa: **0 file**. dist: 0. **DECODE: đề xuất GIỮ 304.**
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Boot:** khả năng #317 (`5f6c474f…`, btime 08:35:00Z) smoke/long/a; reboot giữa driver → khả năng #318 (`86e9300e…`, btime 09:34:43Z) b/c/d + phân tích/scan; parent/T01 phán số thứ tự. Mọi số đo nộp trên hai boot này, ghi rõ từng pass.
- **Quota:** EDQUOT thật 08:41:41Z (38 thư mục profile P3 = 16G); prune 264–285 (21 thư mục, gate CLEAR, trước S1); quota-test OK 08:44:31Z + recheck trước smoke 08:48:20Z. Tự báo để parent/T9 đối chiếu — không có F tự gán, parent phán.
- **Incidents:** long att1 CDP timeout (08:54:44Z), reboot giết driver khi b đang poll, b att1 CDP targets fail (10:05:57Z) — cả hai att2 thành công trong cùng driver/resume, không ghi đè JSON.
- **Tự kiểm mtime file P3 so với W1:** không cửa W1 nào mở từ smoke tới hết phân tích (gate CLEAR mọi lần kiểm); driver/resume khởi ngay khi gate sạch; phân tích attempt 1 mọi bước. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình; prune profile + clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). **Ứng viên tự báo: không có.** Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round306-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND306_P3_LIMITS.md`, `benchmarks/reverse306/audio-probe-306.mjs`, `apps/web/src/lib/reverseAudio306P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round306-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND306_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
